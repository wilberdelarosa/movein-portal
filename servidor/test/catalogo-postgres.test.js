import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import pg from 'pg';
import { listarCatalogo } from '../src/catalogo.js';

const dsn=process.env.DATABASE_URL_TEST;
test('catálogo público respeta publicación, borrado y precio oculto en PostgreSQL', {skip:!dsn && 'Definir DATABASE_URL_TEST'}, async()=>{
 const url=new URL(dsn);
 if(!['postgres:','postgresql:'].includes(url.protocol)||!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||!url.pathname.slice(1).endsWith('_test')) throw Error('Base de prueba local requerida');
 const name='movein_cat_'+randomUUID().replaceAll('-',''),admin=new pg.Pool({connectionString:dsn}); let pool,created=false;
 try {
  await admin.query(`CREATE DATABASE "${name}"`);created=true;url.pathname='/'+name;pool=new pg.Pool({connectionString:url.toString()});
  for(const file of ['002-propuesta-a1.sql','003-fixtures-solo-prueba.sql']) await pool.query(await readFile(new URL('../sql/'+file,import.meta.url),'utf8'));
  await pool.query(`INSERT INTO movein.zona(id,pais_id,tipo,slug,centro_lat,centro_lng) VALUES('40000000-0000-4000-8000-000000000001','10000000-0000-4000-8000-000000000001','zona','ejemplo',19,-99);
   UPDATE movein.propiedad SET estado_publicacion='publicada',zona_id='40000000-0000-4000-8000-000000000001',lat=19,lng=-99,precio=500,recamaras=1,banos=1,m2_construidos=60,publicada_en=now(),mostrar_precio=false,direccion='DIRECCION PRIVADA' WHERE codigo='MI-1001';
      INSERT INTO movein.propiedad(id,codigo,operacion,tipo_inmueble,pais_id,moneda,periodo_precio) VALUES('20000000-0000-4000-8000-000000000002','MI-1002','venta','casa','10000000-0000-4000-8000-000000000001','MXN','total');
   INSERT INTO movein.propiedad_traduccion(propiedad_id,idioma,titulo,slug) VALUES('20000000-0000-4000-8000-000000000002','es','Borrador','borrador');`);
  const rows=await listarCatalogo(pool,{operacion:'venta'});assert.equal(rows.length,1);assert.equal(rows[0].codigo,'MI-1001');assert.equal(rows[0].precio,null);assert.equal(rows[0].pais,'MX');assert.equal(Number(rows[0].zona_lat),19);assert.deepEqual(rows[0].amenidades,[]);assert.deepEqual(rows[0].fotos,[]);assert.ok(!JSON.stringify(rows).includes('DIRECCION PRIVADA'));assert.equal('lat' in rows[0],false);
  assert.equal((await listarCatalogo(pool,{operacion:'renta'})).length,0);
  assert.equal((await listarCatalogo(pool,{codigo:'MI-1001',pais:'MX',zona:'ejemplo',tipo:'casa',recamaras:1,banos:1,m2min:50,m2max:70})).length,1);
  assert.equal((await listarCatalogo(pool,{codigo:'MI-1002'})).length,0);
  assert.equal((await listarCatalogo(pool,{m2min:61})).length,0);
  assert.equal((await listarCatalogo(pool,{moneda:'MXN',preciomax:1000})).length,0);
  assert.equal((await listarCatalogo(pool,{q:'pública'})).length,1);
  assert.equal((await listarCatalogo(pool,{q:'%'})).length,0);
  await pool.query("UPDATE movein.propiedad SET mostrar_precio=true WHERE codigo='MI-1001'");
  assert.equal((await listarCatalogo(pool,{moneda:'MXN',preciomin:400,preciomax:600})).length,1);
  assert.equal((await listarCatalogo(pool,{moneda:'USD',preciomax:600})).length,0);
  await pool.query("UPDATE movein.propiedad SET eliminado_en=now() WHERE codigo='MI-1001'");assert.equal((await listarCatalogo(pool)).length,0);
 } finally {if(pool)await pool.end();if(created)await admin.query(`DROP DATABASE "${name}"`);await admin.end();}
});

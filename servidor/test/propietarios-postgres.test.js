import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import pg from 'pg';
import {guardarBorrador} from '../src/propietarios.js';
import {guardarBorradorAutorizado} from '../src/autorizacion-propietario.js';
const dsn=process.env.DATABASE_URL_TEST;
test('PostgreSQL: aislamiento y edición concurrente de borradores', {skip:!dsn && 'Definir DATABASE_URL_TEST'}, async()=>{
 const url=new URL(dsn);
 if(!['postgres:','postgresql:'].includes(url.protocol)||!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||!url.pathname.slice(1).endsWith('_test')) throw Error('Se requiere base local terminada en _test');
 const name='movein_owner_'+randomUUID().replaceAll('-',''), admin=new pg.Pool({connectionString:dsn}); let pool,created=false;
 try {
  await admin.query(`CREATE DATABASE "${name}"`);created=true;url.pathname='/'+name;pool=new pg.Pool({connectionString:url.toString()});
  await pool.query(await readFile(new URL('../sql/002-propuesta-a1.sql',import.meta.url),'utf8'));
  await pool.query(await readFile(new URL('../sql/003-fixtures-solo-prueba.sql',import.meta.url),'utf8'));
  const a=randomUUID(),b=randomUUID(),ua=randomUUID(),ub=randomUUID();
  await pool.query("INSERT INTO movein.usuario(id,tipo,email,nombre_mostrar,estado) VALUES($1,'propietario','a@ejemplo.com','A','activo'),($2,'propietario','b@ejemplo.com','B','activo')",[ua,ub]);
  await pool.query("INSERT INTO movein.propietario(id,usuario_id,tipo_persona) VALUES($1,$2,'dueno_particular'),($3,$4,'dueno_particular')",[a,ua,b,ub]);
  const data={titulo:'Casa de ejemplo',precio:100000,operacion:'venta',tipo:'casa',ciudad:'México',zona:'Centro'};
  const createdDraft=await guardarBorrador(pool,a,data);
  await assert.rejects(guardarBorradorAutorizado(pool,{id:ub,tipo:'propietario'},{...data,id:createdDraft.id,version:1}),{code:'CONFLICT'});
  await assert.rejects(guardarBorradorAutorizado(pool,{id:ua,tipo:'interno'},data),{code:'FORBIDDEN'});
  await assert.rejects(guardarBorrador(pool,b,{...data,id:createdDraft.id,version:1}),{code:'CONFLICT'});
  const results=await Promise.allSettled([guardarBorrador(pool,a,{...data,id:createdDraft.id,version:1,titulo:'Casa ejemplo primera'}),guardarBorrador(pool,a,{...data,id:createdDraft.id,version:1,titulo:'Casa ejemplo segunda'})]);
  assert.equal(results.filter(x=>x.status==='fulfilled').length,1);assert.equal(results.filter(x=>x.status==='rejected'&&x.reason.code==='CONFLICT').length,1);
  const row=(await pool.query('SELECT estado,version,propiedad_id FROM movein.solicitud_publicacion WHERE id=$1',[createdDraft.id])).rows[0];
  assert.deepEqual(row,{estado:'borrador',version:2,propiedad_id:null});
 } finally {if(pool)await pool.end();if(created)await admin.query(`DROP DATABASE "${name}"`);await admin.end()}
});

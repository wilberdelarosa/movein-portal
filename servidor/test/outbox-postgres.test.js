import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import pg from 'pg';
import {registrarCanonico} from '../src/canonico.js';
import {procesarUno} from '../src/outbox.js';

const dsn=process.env.DATABASE_URL_TEST;
test('outbox: concurrencia, dependencias y recuperación', {skip:!dsn&&'Definir DATABASE_URL_TEST'}, async()=>{
 const url=new URL(dsn);
 if(!['postgres:','postgresql:'].includes(url.protocol)||!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||!url.pathname.slice(1).endsWith('_test')) throw Error('Se requiere base local terminada en _test');
 const name='movein_outbox_'+randomUUID().replaceAll('-',''),admin=new pg.Pool({connectionString:dsn});let pool,created=false;
 try {
  await admin.query(`CREATE DATABASE "${name}"`);created=true;url.pathname='/'+name;pool=new pg.Pool({connectionString:url.toString()});
  for(const f of ['002-propuesta-a1.sql','003-fixtures-solo-prueba.sql'])await pool.query(await readFile(new URL('../sql/'+f,import.meta.url),'utf8'));
  await registrarCanonico(pool,{idempotencia:randomUUID(),tipo:'visita',propiedad:'MI-1001',nombre:'Persona Ejemplo',correo:'persona@ejemplo.com',telefono:'+525500000000',consentimiento:{aceptado:true,version:'dev-1'},fecha:'2027-01-15',hora:'10:00',modalidad:'presencial'});
  const delivered=[];let release;const gate=new Promise(r=>release=r);
  const first=procesarUno(pool,async e=>{delivered.push(e.tipo);await gate});
  while(!delivered.length)await new Promise(r=>setTimeout(r,10));
  assert.equal(await procesarUno(pool,async e=>delivered.push(e.tipo)),null);release();await first;
  assert.deepEqual(delivered,['contacto_upsert']);
  assert.equal((await procesarUno(pool,async()=>{throw Error('temporal')})).estado,'retry');
  assert.equal(await procesarUno(pool,async()=>{}),null);
  await pool.query("UPDATE movein.outbox_evento SET proximo_intento_en=now() WHERE estado='retry'");
  assert.equal((await procesarUno(pool,async e=>delivered.push(e.tipo))).estado,'success');
  assert.equal((await procesarUno(pool,async e=>delivered.push(e.tipo))).estado,'success');
  assert.deepEqual(delivered,['contacto_upsert','negocio_crear','reunion_crear']);
  assert.equal(await procesarUno(pool,async()=>{}),null);
  const counts=await pool.query("SELECT count(*)::int n FROM movein.outbox_evento WHERE estado='success'");assert.equal(counts.rows[0].n,3);
  assert.equal((await pool.query('SELECT count(*)::int n FROM movein.sync_intento')).rows[0].n,4);
  await registrarCanonico(pool,{idempotencia:randomUUID(),tipo:'interes',propiedad:'MI-1001',nombre:'Persona Ejemplo',correo:'persona@ejemplo.com',telefono:'+525500000000',consentimiento:{aceptado:true,version:'dev-1'}});
  await pool.query('ALTER TABLE movein.sync_intento ADD CONSTRAINT rechazo_prueba CHECK (false) NOT VALID');
  await assert.rejects(procesarUno(pool,async()=>{}));
  assert.equal((await pool.query("SELECT count(*)::int n FROM movein.outbox_evento WHERE estado='pending'")).rows[0].n,2);
 } finally {if(pool)await pool.end();if(created)await admin.query(`DROP DATABASE "${name}"`);await admin.end()}
});

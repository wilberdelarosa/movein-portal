import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import pg from 'pg';
import {registrarCanonico} from '../src/canonico.js';

const dsn = process.env.DATABASE_URL_TEST;
test('Modelo A1: concurrencia, visita y rollback', {skip: !dsn && 'Definir DATABASE_URL_TEST para ejecutar integración'}, async () => {
  const url = new URL(dsn);
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || !url.pathname.slice(1).endsWith('_test')) throw new Error('La base debe ser local y terminar en _test');
  const name = 'movein_tmp_' + randomUUID().replaceAll('-', '');
  const admin = new pg.Pool({connectionString:dsn}); let pool, created = false;
  try {
    await admin.query(`CREATE DATABASE "${name}"`); created = true;
    url.pathname = '/' + name; pool = new pg.Pool({connectionString:url.toString()});
    await pool.query(await readFile(new URL('../sql/002-propuesta-a1.sql', import.meta.url), 'utf8'));
    await pool.query(await readFile(new URL('../sql/003-fixtures-solo-prueba.sql', import.meta.url), 'utf8'));
    const raw = {idempotencia:randomUUID(), tipo:'interes', propiedad:'MI-1001', nombre:'Persona Ejemplo', correo:'persona@ejemplo.com', telefono:'+525500000000', consentimiento:{aceptado:true,version:'dev-1'}};
    await pool.query("UPDATE movein.propiedad SET estado_publicacion='borrador' WHERE codigo='MI-1001'");
    await assert.rejects(registrarCanonico(pool,raw), {code:'BAD'});
    assert.equal((await pool.query('SELECT count(*)::int n FROM movein.outbox_evento')).rows[0].n,0);
    await pool.query("UPDATE movein.propiedad SET estado_publicacion='publicada' WHERE codigo='MI-1001'");
    const concurrent = await Promise.all(Array.from({length:12}, () => registrarCanonico(pool,raw)));
    assert.equal(concurrent.filter(x => !x.repetida).length,1);
    assert.equal(new Set(concurrent.map(x => x.id)).size,1);
    await assert.rejects(registrarCanonico(pool,{...raw,nombre:'Otra Persona'}), {code:'CONFLICT'});
    await registrarCanonico(pool,{...raw,idempotencia:randomUUID(),tipo:'visita',fecha:'2027-01-15',hora:'10:00',modalidad:'presencial'});
    const counts = async () => (await pool.query('SELECT (SELECT count(*)::int FROM movein.contacto) contactos,(SELECT count(*)::int FROM movein.lead) leads,(SELECT count(*)::int FROM movein.visita) visitas,(SELECT count(*)::int FROM movein.consentimiento) consentimientos,(SELECT count(*)::int FROM movein.outbox_evento) outbox')).rows[0];
    const expected = {contactos:1,leads:2,visitas:1,consentimientos:2,outbox:5};
    assert.deepEqual(await counts(),expected);
    const dependencies = await pool.query("SELECT e.tipo, p.tipo AS previo FROM movein.outbox_evento e LEFT JOIN movein.outbox_evento p ON p.id=e.depende_de_id ORDER BY e.tipo");
    assert.deepEqual(dependencies.rows.map(x => [x.tipo,x.previo]), [['contacto_upsert',null],['contacto_upsert',null],['negocio_crear','contacto_upsert'],['negocio_crear','contacto_upsert'],['reunion_crear','negocio_crear']]);
    assert.equal((await pool.query("SELECT count(*)::int n FROM pg_tables WHERE schemaname='movein' AND tablename IN ('mensaje','conversacion')")).rows[0].n,0);
    await pool.query("ALTER TABLE movein.outbox_evento ADD CONSTRAINT rechazo_prueba CHECK (tipo <> 'negocio_crear') NOT VALID");
    await assert.rejects(registrarCanonico(pool,{...raw,idempotencia:randomUUID(),correo:'otro@ejemplo.com',telefono:'+525500000001'}),{code:'23514'});
    assert.deepEqual(await counts(),expected);
    await pool.query('ALTER TABLE movein.outbox_evento DROP CONSTRAINT rechazo_prueba');
    await pool.query("ALTER TABLE movein.outbox_evento ADD CONSTRAINT rechazo_prueba CHECK (tipo <> 'reunion_crear') NOT VALID");
    await assert.rejects(registrarCanonico(pool,{...raw,idempotencia:randomUUID(),correo:'otro@ejemplo.com',telefono:'+525500000001',tipo:'visita',fecha:'2027-01-15',hora:'10:00',modalidad:'presencial'}),{code:'23514'});
    assert.deepEqual(await counts(),expected);
  } finally {
    if (pool) await pool.end();
    if (created) await admin.query(`DROP DATABASE "${name}"`);
    await admin.end();
  }
});

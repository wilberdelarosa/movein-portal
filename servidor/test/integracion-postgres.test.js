import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import pg from 'pg';
import {crearServidor} from '../src/server.js';

const dsn = process.env.DATABASE_URL_TEST;
test('PostgreSQL: concurrencia, idempotencia y rollback', {skip: !dsn && 'Definir DATABASE_URL_TEST para ejecutar integración'}, async () => {
  const url = new URL(dsn);
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || !url.pathname.slice(1).endsWith('_test')) {
    throw new Error('DATABASE_URL_TEST debe apuntar a una base local cuyo nombre termine en _test');
  }
  const schema = 'test_' + randomUUID().replaceAll('-', '');
  const admin = new pg.Pool({connectionString: dsn});
  let pool, server, created = false;
  try {
    await admin.query(`CREATE SCHEMA "${schema}"`); created = true;
    pool = new pg.Pool({connectionString: dsn, options: `-c search_path=${schema}`});
    await pool.query(await readFile(new URL('../sql/001.sql', import.meta.url), 'utf8'));
    server = crearServidor(pool);
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
    const endpoint = `http://127.0.0.1:${server.address().port}/api/solicitudes`;
    const payload = {idempotencia: randomUUID(), tipo:'interes', propiedad:'MI-1001', nombre:'Persona Ejemplo', correo:'persona@ejemplo.com', telefono:'+52 55 0000 0000', consentimiento:{aceptado:true, version:'prueba'}};
    const post = async body => { const response = await fetch(endpoint, {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(body)}); return {status:response.status, body:await response.json()}; };
    const results = await Promise.all(Array.from({length:12}, () => post(payload)));
    assert.equal(results.filter(r => r.status === 201).length, 1);
    assert.equal(results.filter(r => r.status === 200).length, 11);
    assert.equal(new Set(results.map(r => r.body.id)).size, 1);
    assert.equal((await post({...payload, nombre:'Otro nombre'})).status, 409);
    const counts = async () => (await pool.query('SELECT (SELECT count(*)::int FROM solicitud_dev) s, (SELECT count(*)::int FROM outbox_dev) o')).rows[0];
    assert.deepEqual(await counts(), {s:1, o:1});
    await pool.query('ALTER TABLE outbox_dev ADD CONSTRAINT rechazo_prueba CHECK (false) NOT VALID');
    assert.equal((await post({...payload, idempotencia:randomUUID()})).status, 500);
    assert.deepEqual(await counts(), {s:1, o:1});
  } finally {
    if (server?.listening) await new Promise(resolve => server.close(resolve));
    if (pool) await pool.end();
    if (created) await admin.query(`DROP SCHEMA "${schema}" CASCADE`);
    await admin.end();
  }
});

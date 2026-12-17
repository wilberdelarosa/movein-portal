import test from 'node:test';
import assert from 'node:assert/strict';
import {procesarUno} from '../src/outbox.js';

function db(row) {
  const calls=[]; const c={query:async(sql,args)=>{calls.push({sql,args});return {rows:sql.includes('SELECT e.*')?(row?[row]:[]):[]}},release:()=>calls.push({sql:'release'})};
  return {pool:{connect:async()=>c},calls};
}
const event={id:'a',idempotency_key:'key',tipo:'contacto_upsert',agregado_id:'b',payload:{},intentos:0,max_intentos:3};
test('entrega la clave estable y confirma éxito en una transacción',async()=>{
  const {pool,calls}=db(event); let received;
  assert.equal((await procesarUno(pool,async e=>{received=e})).estado,'success');
  assert.equal(received.clave,'key'); assert.match(calls[1].sql,/SKIP LOCKED/);
  assert.ok(calls.some(c=>c.sql.includes("estado='success'"))); assert.equal(calls.at(-2).sql,'COMMIT');
});
test('un error temporal programa reintento sin registrar detalles sensibles',async()=>{
  const {pool,calls}=db(event); const result=await procesarUno(pool,async()=>{throw Error('dato sensible')});
  assert.equal(result.estado,'retry'); assert.ok(calls.some(c=>c.args?.includes(30)));
  assert.ok(!JSON.stringify(calls).includes('dato sensible'));
});
test('el último intento se marca fallido y una cola vacía no llama al transporte',async()=>{
  const a=db({...event,intentos:2}); assert.equal((await procesarUno(a.pool,async()=>{throw Error()})).estado,'failed');
  const b=db(null); assert.equal(await procesarUno(b.pool,async()=>{throw Error('no') }),null);
});

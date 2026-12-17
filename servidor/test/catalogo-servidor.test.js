import test from 'node:test';
import assert from 'node:assert/strict';
import {crearServidor} from '../src/server.js';

async function conServidor(canonicoDev, fn) {
 let consulta;
 const pool={query:async(sql,args)=>{consulta={sql,args};return {rows:[{codigo:'MI-1001',precio:null}]}}};
 const server=crearServidor(pool,{canonicoDev});
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
 try { await fn(`http://127.0.0.1:${server.address().port}`,()=>consulta); }
 finally { await new Promise(resolve=>server.close(resolve)); }
}

test('catálogo solo disponible en modo canónico de desarrollo',async()=>{
 await conServidor(false,async(base)=>assert.equal((await fetch(base+'/api/propiedades')).status,404));
 await conServidor(true,async(base,consulta)=>{
  const r=await fetch(base+'/api/propiedades?operacion=venta&limite=2');assert.equal(r.status,200);
  assert.equal(r.headers.get('cache-control'),'no-store');assert.deepEqual(await r.json(),{propiedades:[{codigo:'MI-1001',precio:null}],hayMas:false});
  assert.deepEqual(consulta().args.slice(0,3),['venta',3,0]);assert.doesNotMatch(consulta().sql,/direccion|propietario_id|asesor_id/);
  assert.equal((await fetch(base+'/api/propiedades?limite=-1')).status,400);
  assert.equal((await fetch(base+'/api/propiedades',{headers:{Origin:'https://externo.example'}})).status,403);
 });
});

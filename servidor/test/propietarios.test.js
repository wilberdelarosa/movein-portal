import test from 'node:test';
import assert from 'node:assert/strict';
import {guardarBorrador} from '../src/propietarios.js';
const owner='11111111-1111-4111-8111-111111111111';
const input={titulo:'Casa de ejemplo',precio:100000,operacion:'venta',tipo:'casa',ciudad:'Ciudad de México',zona:'Centro'};
test('guarda solo campos permitidos y crea borrador sin publicar',async()=>{
 let args;const pool={query:async(...a)=>{args=a;return {rows:[{estado:'borrador'}]}}};
 assert.equal((await guardarBorrador(pool,owner,{...input,estado:'aprobada',documento:'secreto'})).estado,'borrador');
 assert.match(args[0],/solicitud_publicacion/);assert.doesNotMatch(args[1][3],/secreto|aprobada/);
});
test('edición requiere propietario y versión coincidentes',async()=>{
 let args;const pool={query:async(...a)=>{args=a;return {rows:[]}}};
 await assert.rejects(guardarBorrador(pool,owner,{...input,id:owner,version:1}),{code:'CONFLICT'});
 assert.match(args[0],/propietario_id=\$3 AND estado='borrador' AND version=\$4/);
});
test('rechaza precios inválidos antes de consultar',async()=>{
 await assert.rejects(guardarBorrador({query:()=>{throw Error('no debe consultar')}},owner,{...input,precio:-1}),/inválidos/);
});
test('rechaza UUID mal formado y campos vacíos antes de consultar',async()=>{
 const pool={query:()=>{throw Error('no debe consultar')}};
 await assert.rejects(guardarBorrador(pool,'-'.repeat(36),input),/Propietario inválido/);
 await assert.rejects(guardarBorrador(pool,owner,{...input,id:'-'.repeat(36),version:1}),/Versión inválida/);
 for(const field of ['tipo','ciudad','zona']) await assert.rejects(guardarBorrador(pool,owner,{...input,[field]:'   '}),/inválidos/);
});

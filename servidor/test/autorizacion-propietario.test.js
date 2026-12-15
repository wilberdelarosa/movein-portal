import test from 'node:test';import assert from 'node:assert/strict';import {guardarBorradorAutorizado} from '../src/autorizacion-propietario.js';
const usuario='11111111-1111-4111-8111-111111111111',owner='22222222-2222-4222-8222-222222222222',datos={titulo:'Casa de ejemplo',precio:120000,operacion:'venta',tipo:'casa',ciudad:'México',zona:'Centro'};
test('niega sin sesión, rol propietario o vínculo vigente',async()=>{
 const pool={connect:async()=>({query:async()=>({rows:[]}),release(){}})};for(const identidad of [null,{id:usuario,tipo:'interno'},{id:usuario,tipo:'propietario'}])await assert.rejects(guardarBorradorAutorizado(pool,identidad,datos),{code:'FORBIDDEN'});
});
test('obtiene propietario desde el vínculo, nunca desde el formulario',async()=>{
 let params;const pool={connect:async()=>({query:async(sql,args)=>{if(sql.startsWith('SELECT p.id'))return {rows:[{id:owner}]};if(sql.startsWith('INSERT'))params=args;return {rows:[{estado:'borrador'}]}},release(){}})};await guardarBorradorAutorizado(pool,{id:usuario,tipo:'propietario'},{...datos,propietarioId:usuario});assert.equal(params[2],owner);
});

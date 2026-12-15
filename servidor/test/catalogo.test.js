import test from 'node:test';
import assert from 'node:assert/strict';
import {listarCatalogo} from '../src/catalogo.js';

test('consulta solo publicadas, excluye datos privados y parametriza filtros', async () => {
 let call;
 const pool={query:async(sql,args)=>{call={sql,args};return {rows:[{codigo:'MI-1001',titulo:'Ejemplo'}]}}};
 assert.equal((await listarCatalogo(pool,{operacion:'venta',limite:10,pagina:2}))[0].codigo,'MI-1001');
 assert.deepEqual(call.args.slice(0,3),['venta',10,20]);
 assert.match(call.sql,/estado_publicacion='publicada'/);
 assert.match(call.sql,/eliminado_en IS NULL/);
 assert.match(call.sql,/CASE WHEN p.mostrar_precio/);
 assert.doesNotMatch(call.sql,/direccion|propietario_id|asesor_id/);
});
test('rechaza filtros y paginación inválidos antes de consultar', async () => {
 const pool={query:()=>{throw Error('no debe consultar')}};
 for (const opciones of [{operacion:'otro'}, {limite:101}, {pagina:-1}, {limite:1.5}]) await assert.rejects(listarCatalogo(pool,opciones));
});

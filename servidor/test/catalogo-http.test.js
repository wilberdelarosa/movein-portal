import test from 'node:test';
import assert from 'node:assert/strict';
import {atenderCatalogo} from '../src/catalogo-http.js';

async function request(url,method='GET',pool={query:async()=>({rows:[{codigo:'MI-1001'}]})}) {
 let status,headers={},body; const res={setHeader:(k,v)=>headers[k]=v,writeHead:(s,h={})=>{status=s;Object.assign(headers,h)},end:v=>{body=JSON.parse(v)}};
 const handled=await atenderCatalogo({url,method},res,pool);return {status,headers,body,handled};
}
test('GET de catálogo devuelve resultados sin caché',async()=>{const r=await request('/api/propiedades?operacion=venta&limite=10');assert.equal(r.status,200);assert.equal(r.headers['Cache-Control'],'no-store');assert.deepEqual(r.body.propiedades,[{codigo:'MI-1001'}]);});
test('rechaza filtros inválidos o duplicados y métodos distintos',async()=>{for(const url of ['/api/propiedades?operacion=','/api/propiedades?limite=-1','/api/propiedades?pagina=2&pagina=3','/api/propiedades?extra=x']) assert.equal((await request(url)).status,400);assert.equal((await request('/api/propiedades','POST')).status,405);});
test('no revela errores de base de datos y deja pasar otras rutas',async()=>{assert.equal((await request('/otro')).handled,false);const r=await request('/api/propiedades','GET',{query:async()=>{throw Error('detalle privado')}});assert.equal(r.status,500);assert.ok(!JSON.stringify(r.body).includes('detalle privado'));});
test('detalle público por código y filtros invalidos',async()=>{const r=await request('/api/propiedades/MI-1001');assert.equal(r.status,200);assert.equal(r.body.propiedad.codigo,'MI-1001');assert.equal((await request('/api/propiedades/MI-1001','GET',{query:async()=>({rows:[]})})).status,404);assert.equal((await request('/api/propiedades?m2min=100&m2max=20')).status,400);assert.equal((await request('/api/propiedades?mascotas=x')).status,400);});
test('precio exige moneda y rechaza rangos invertidos',async()=>{assert.equal((await request('/api/propiedades?preciomin=10')).status,400);assert.equal((await request('/api/propiedades?moneda=USD&preciomin=100&preciomax=10')).status,400);assert.equal((await request('/api/propiedades?q=')).status,400);});

test('paginación distingue una página completa del final del catálogo',async()=>{
 const pool={query:async(_sql,args)=>{assert.equal(args[1],3);assert.equal(args[2],2);return {rows:[1,2,3]}}};
 const r=await request('/api/propiedades?limite=2&pagina=1','GET',pool);
 assert.deepEqual(r.body,{propiedades:[1,2],hayMas:true});
 assert.equal((await request('/api/propiedades?limite=1')).body.hayMas,false);
});

import test from 'node:test';import assert from 'node:assert/strict';import {randomBytes} from 'node:crypto';import {infraestructuraSesion} from '../src/sesion-http.js';
const origen='https://movein.example',clave=randomBytes(32),token=randomBytes(32).toString('base64url');
test('cookie segura, origen y CSRF ligados a sesión; cierre revoca',async()=>{
 let revocada=false;const pool={query:async(sql)=>sql.startsWith('SELECT')?{rows:revocada?[]:[{id:'prueba'}]}:(revocada=true,{rows:[]})};const auth=infraestructuraSesion({origen,clave}),cookie=auth.cookie(token);
 assert.match(cookie,/HttpOnly; Secure; SameSite=Strict/);const headers={cookie,origin:origen};const ses=await auth.autenticar(pool,headers);assert.ok(ses.csrf);
 assert.equal(await auth.autorizarEscritura(pool,{...headers,origin:'https://mal.example','x-csrf-token':ses.csrf}),null);
 assert.equal(await auth.autorizarEscritura(pool,{...headers,'x-csrf-token':randomBytes(32).toString('base64url')}),null);
 assert.equal(await auth.autorizarEscritura(pool,{...headers,cookie:cookie+'; '+cookie.split(';')[0],'x-csrf-token':ses.csrf}),null);
 assert.equal(await auth.cerrar(pool,{...headers,'x-csrf-token':ses.csrf}),true);assert.equal(await auth.autenticar(pool,headers),null);
});
test('rechaza origen no HTTPS y clave insuficiente',()=>{assert.throws(()=>infraestructuraSesion({origen:'http://localhost',clave}),/inválidos/);assert.throws(()=>infraestructuraSesion({origen,clave:Buffer.alloc(1)}),/inválidos/)});

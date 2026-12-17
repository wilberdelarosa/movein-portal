import test from 'node:test';
import assert from 'node:assert/strict';
import {TOTP} from 'otpauth';
import {hashPassword,iniciarSesion,verificarSesion} from '../src/autenticacion.js';
const now=Date.now(), seed='JBSWY3DPEHPK3PXP';
test('interno exige TOTP y guarda solo hash del token',async()=>{
 const hash=await hashPassword('contraseña de prueba larga'); let saved;
 const user={id:'usuario',tipo:'interno',estado:'activo',hash_contrasena:hash,totp_activo:true,totp_secreto_cifrado:Buffer.from('cifrado'),totp_ultimo_paso:null};
 const c={query:async(sql,args)=>{if(sql.startsWith('SELECT id,tipo'))return {rows:[user]};if(sql.startsWith('INSERT INTO movein.sesion'))saved=args;return {rows:[]}},release(){}};
 const pool={connect:async()=>c};
 await assert.rejects(iniciarSesion(pool,{email:'a@ejemplo.com',password:'contraseña de prueba larga'},{decryptSecret:async()=>seed,now}),/Credenciales inválidas/);
 const otp=new TOTP({secret:seed}).generate({timestamp:now});
 const s=await iniciarSesion(pool,{email:'a@ejemplo.com',password:'contraseña de prueba larga',otp},{decryptSecret:async()=>seed,now});
 assert.equal(s.token.length,43);assert.notEqual(saved[1],s.token);assert.equal(saved[1].length,64);
});
test('rechaza token de sesión malformado sin consultar la base',async()=>{
 assert.equal(await verificarSesion({query:()=>{throw Error('no consultar')}},'mal'),null);
});

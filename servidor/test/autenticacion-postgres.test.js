import test from 'node:test';import assert from 'node:assert/strict';import {randomUUID,randomBytes} from 'node:crypto';import {readFile} from 'node:fs/promises';import pg from 'pg';import {TOTP} from 'otpauth';import {hashPassword,iniciarSesion,verificarSesion} from '../src/autenticacion.js';import {infraestructuraSesion} from '../src/sesion-http.js';
const dsn=process.env.DATABASE_URL_TEST;
test('PostgreSQL: bloqueo, TOTP no reutilizable y revocación', {skip:!dsn&&'Definir DATABASE_URL_TEST'},async()=>{
 const u=new URL(dsn);if(!['postgres:','postgresql:'].includes(u.protocol)||!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||!u.pathname.slice(1).endsWith('_test'))throw Error('Base de prueba local requerida');
 const name='movein_auth_'+randomUUID().replaceAll('-',''),admin=new pg.Pool({connectionString:dsn});let pool,created=false;
 try{await admin.query(`CREATE DATABASE "${name}"`);created=true;u.pathname='/'+name;pool=new pg.Pool({connectionString:u.toString()});
 for(const f of ['002-propuesta-a1.sql','003-fixtures-solo-prueba.sql','004-auth-propuesta.sql'])await pool.query(await readFile(new URL('../sql/'+f,import.meta.url),'utf8'));
 const id=randomUUID(),hash=await hashPassword('contraseña de prueba larga');await pool.query("INSERT INTO movein.usuario(id,tipo,email,nombre_mostrar,estado,hash_contrasena,totp_activo,totp_secreto_cifrado) VALUES($1,'interno','admin@ejemplo.com','Prueba','activo',$2,true,$3)",[id,hash,Buffer.from('cifrado')]);
 const opts={decryptSecret:async()=> 'JBSWY3DPEHPK3PXP'}, base={email:'admin@ejemplo.com',password:'incorrecta',otp:'000000'};
 for(let i=0;i<5;i++)await assert.rejects(iniciarSesion(pool,base,opts),/Credenciales inválidas/);
 let row=(await pool.query('SELECT intentos_fallidos,bloqueado_hasta FROM movein.usuario WHERE id=$1',[id])).rows[0];assert.equal(row.intentos_fallidos,5);assert.ok(row.bloqueado_hasta);
 await assert.rejects(iniciarSesion(pool,base,opts),/Credenciales inválidas/);const locked=(await pool.query('SELECT intentos_fallidos,bloqueado_hasta FROM movein.usuario WHERE id=$1',[id])).rows[0];assert.deepEqual(locked,row);
 await pool.query("UPDATE movein.usuario SET intentos_fallidos=32767,bloqueado_hasta=now()-interval '1 second' WHERE id=$1",[id]);await assert.rejects(iniciarSesion(pool,base,opts),/Credenciales inválidas/);assert.equal((await pool.query('SELECT intentos_fallidos FROM movein.usuario WHERE id=$1',[id])).rows[0].intentos_fallidos,32767);
 await pool.query('UPDATE movein.usuario SET intentos_fallidos=0,bloqueado_hasta=NULL WHERE id=$1',[id]);const otp=new TOTP({secret:'JBSWY3DPEHPK3PXP'}).generate();const creds={email:base.email,password:'contraseña de prueba larga',otp};
 const ses=await iniciarSesion(pool,creds,opts);assert.equal((await verificarSesion(pool,ses.token)).id,id);await assert.rejects(iniciarSesion(pool,creds,opts),/Credenciales inválidas/);
 const http=infraestructuraSesion({origen:'https://movein.example',clave:randomBytes(32)}),headers={origin:'https://movein.example',cookie:http.cookie(ses.token)};const context=await http.autenticar(pool,headers);assert.equal(context.usuario.id,id);assert.equal(await http.autorizarEscritura(pool,{...headers,origin:'https://evil.example','x-csrf-token':context.csrf}),null);assert.equal(await http.cerrar(pool,{...headers,'x-csrf-token':context.csrf}),true);assert.equal(await verificarSesion(pool,ses.token),null);
 }finally{if(pool)await pool.end();if(created)await admin.query(`DROP DATABASE "${name}"`);await admin.end()}
});

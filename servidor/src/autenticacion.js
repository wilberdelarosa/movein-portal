// Módulo experimental: no expone HTTP ni gestiona enrolamiento o recuperación.
import {randomBytes,createHash} from 'node:crypto';
import argon2 from 'argon2';
import {TOTP,Secret} from 'otpauth';

export const hashPassword = password => {
 if(typeof password!=='string'||password.length<12||password.length>1024) throw new Error('Contraseña inválida');
 return argon2.hash(password,{type:argon2.argon2id,memoryCost:19456,timeCost:2,parallelism:1});
};
const tokenHash = token => createHash('sha256').update(token).digest('hex');
const dummyHash = hashPassword(randomBytes(32).toString('base64url'));

// decryptSecret se inyecta desde un gestor de claves; nunca se persiste una semilla en claro.
export async function iniciarSesion(pool,{email,password,otp}, {decryptSecret,now=Date.now()}={}) {
 if(typeof email!=='string'||email.length>254||typeof password!=='string'||password.length>1024) throw new Error('Credenciales inválidas');
 const c=await pool.connect();
 try {
  await c.query('BEGIN');
  const r=await c.query('SELECT id,tipo,estado,hash_contrasena,totp_activo,totp_secreto_cifrado,totp_ultimo_paso,intentos_fallidos,bloqueado_hasta FROM movein.usuario WHERE email=$1 AND eliminado_en IS NULL FOR UPDATE',[email.trim().toLowerCase()]);
  const u=r.rows[0];
  const passwordOk=await argon2.verify(u?.hash_contrasena||await dummyHash,password).catch(()=>false);
  const locked=!!(u?.bloqueado_hasta&&new Date(u.bloqueado_hasta).getTime()>now);
  const fail=async()=>{if(u&&!locked)await c.query("UPDATE movein.usuario SET intentos_fallidos=LEAST(intentos_fallidos::integer+1,32767),bloqueado_hasta=CASE WHEN intentos_fallidos::integer+1>=5 THEN now()+interval '15 minutes' ELSE NULL END WHERE id=$1",[u.id]);await c.query('COMMIT');const e=new Error('Credenciales inválidas');e.committed=true;throw e;};
  if(!u||u.estado!=='activo'||!passwordOk||locked) await fail();
  if(u.tipo==='interno') {
   if(!u.totp_activo||!u.totp_secreto_cifrado||typeof decryptSecret!=='function'||!/^\d{6}$/.test(otp||'')) await fail();
   const secret=await decryptSecret(u.totp_secreto_cifrado);
   const totp=new TOTP({secret:Secret.fromBase32(secret),digits:6,period:30});
   const delta=totp.validate({token:otp,timestamp:now,window:1});
   const step=Math.floor(now/30000)+(delta??0);
   if(delta===null||step<=Number(u.totp_ultimo_paso??-1)) await fail();
   await c.query('UPDATE movein.usuario SET totp_ultimo_paso=$1 WHERE id=$2',[step,u.id]);
  }
  await c.query('UPDATE movein.usuario SET intentos_fallidos=0,bloqueado_hasta=NULL WHERE id=$1',[u.id]);
  const token=randomBytes(32).toString('base64url');
  await c.query("INSERT INTO movein.sesion(usuario_id,token_hash,expira_en) VALUES($1,$2,now()+interval '8 hours')",[u.id,tokenHash(token)]);
  await c.query('COMMIT');return {token,usuarioId:u.id};
 } catch(e) {if(!e.committed)await c.query('ROLLBACK');throw e;} finally {c.release();}
}
export async function verificarSesion(pool,token) {
 if(typeof token!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(token))return null;
 const r=await pool.query("SELECT u.id,u.tipo FROM movein.sesion s JOIN movein.usuario u ON u.id=s.usuario_id WHERE s.token_hash=$1 AND s.revocada_en IS NULL AND s.expira_en>now() AND u.estado='activo' AND u.eliminado_en IS NULL",[tokenHash(token)]);
 return r.rows[0]||null;
}
export async function cerrarSesion(pool,token) {if(typeof token==='string'&&/^[A-Za-z0-9_-]{43}$/.test(token))await pool.query('UPDATE movein.sesion SET revocada_en=now() WHERE token_hash=$1 AND revocada_en IS NULL',[tokenHash(token)]);}

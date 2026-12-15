// Infraestructura aislada. Requiere HTTPS, origen fijo y clave aleatoria externa.
import {createHmac,timingSafeEqual} from 'node:crypto';
import {cerrarSesion,verificarSesion} from './autenticacion.js';
const COOKIE='__Host-movein-sesion';
const TOKEN=/^[A-Za-z0-9_-]{43}$/;
function cookieToken(header='') {
 const values=header.split(';').map(x=>x.trim()).filter(x=>x.startsWith(COOKIE+'='));
 if(values.length!==1)return null;
 const token=values[0].slice(COOKIE.length+1);return TOKEN.test(token)?token:null;
}
export function infraestructuraSesion({origen,clave}) {
 const parsed=new URL(origen);
 if(parsed.protocol!=='https:'||parsed.origin!==origen||!Buffer.isBuffer(clave)||clave.length<32)throw new Error('Origen HTTPS o clave CSRF inválidos');
 const firma=token=>createHmac('sha256',clave).update('movein-csrf-v1\0').update(token).digest('base64url');
 return {
  cookie(token) {if(!TOKEN.test(token))throw new Error('Token inválido');return `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800`;},
  borrarCookie() {return `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;},
  async autenticar(pool,headers) {const token=cookieToken(headers.cookie);if(!token)return null;const usuario=await verificarSesion(pool,token);return usuario?{usuario,csrf:firma(token)}:null;},
  async autorizarEscritura(pool,headers) {
   if(headers.origin!==origen)return null;
   const token=cookieToken(headers.cookie),csrf=headers['x-csrf-token'];
   if(!token||typeof csrf!=='string'||!TOKEN.test(csrf))return null;
   const esperado=Buffer.from(firma(token)),recibido=Buffer.from(csrf);
   if(esperado.length!==recibido.length||!timingSafeEqual(esperado,recibido))return null;
   return verificarSesion(pool,token);
  },
  async cerrar(pool,headers) {const usuario=await this.autorizarEscritura(pool,headers);if(!usuario)return false;await cerrarSesion(pool,cookieToken(headers.cookie));return true;}
 };
}

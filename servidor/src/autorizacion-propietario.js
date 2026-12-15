// Solo recibe identidad ya validada por verificarSesion; no consume datos de identidad del cliente.
import {guardarBorrador} from './propietarios.js';
export async function guardarBorradorAutorizado(pool, identidad, datos) {
 if(!identidad || identidad.tipo!=='propietario' || typeof identidad.id!=='string') {const e=new Error('Acceso denegado');e.code='FORBIDDEN';throw e;}
 const client=await pool.connect();
 try {
  await client.query('BEGIN');
  const r=await client.query("SELECT p.id FROM movein.propietario p JOIN movein.usuario u ON u.id=p.usuario_id WHERE u.id=$1 AND u.tipo='propietario' AND u.estado='activo' AND u.eliminado_en IS NULL AND p.eliminado_en IS NULL FOR SHARE OF p,u",[identidad.id]);
  if(r.rows.length!==1){const e=new Error('Acceso denegado');e.code='FORBIDDEN';throw e;}
  const result=await guardarBorrador(client,r.rows[0].id,datos);await client.query('COMMIT');return result;
 } catch(e){await client.query('ROLLBACK');throw e;} finally{client.release();}
}

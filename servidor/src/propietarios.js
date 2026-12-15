import {randomUUID} from 'node:crypto';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Solo el servidor autenticado debe proporcionar propietarioId. No acepta archivos ni publica propiedades.
export async function guardarBorrador(pool, propietarioId, entrada) {
  if (!UUID.test(propietarioId || '')) throw new Error('Propietario inválido');
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) throw new Error('Solicitud inválida');
  const {id, version, titulo, precio, operacion, tipo, ciudad, zona} = entrada;
  if (typeof titulo !== 'string' || titulo.trim().length < 10 || titulo.length > 160 || !Number.isFinite(precio) || precio <= 0 || precio > 1e12 || !['venta','renta'].includes(operacion) || typeof tipo !== 'string' || !tipo.trim() || tipo.length > 40 || typeof ciudad !== 'string' || !ciudad.trim() || ciudad.length > 100 || typeof zona !== 'string' || !zona.trim() || zona.length > 100) throw new Error('Datos de propiedad inválidos');
  const datos = JSON.stringify({titulo:titulo.trim(), precio, operacion, tipo:tipo.trim(), ciudad:ciudad.trim(), zona:zona.trim()});
  if (id) {
    if (!UUID.test(id) || !Number.isInteger(version) || version < 1) throw new Error('Versión inválida');
    const r = await pool.query("UPDATE movein.solicitud_publicacion SET datos_propuestos=$1::jsonb,version=version+1,actualizado_en=now() WHERE id=$2 AND propietario_id=$3 AND estado='borrador' AND version=$4 RETURNING id,folio,version,estado", [datos,id,propietarioId,version]);
    if (!r.rows.length) { const e=new Error('Borrador no disponible o modificado'); e.code='CONFLICT'; throw e; }
    return r.rows[0];
  }
  const nuevo=randomUUID();
  const r=await pool.query("INSERT INTO movein.solicitud_publicacion(id,folio,propietario_id,tipo,datos_propuestos) VALUES($1,$2,$3,'alta',$4::jsonb) RETURNING id,folio,version,estado",[nuevo,'D-'+nuevo.replaceAll('-','').slice(0,18),propietarioId,datos]);
  return r.rows[0];
}

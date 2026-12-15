import {createHash, randomUUID} from 'node:crypto';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function validar(raw) {
 if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Datos inválidos');
 const {idempotencia,tipo,propiedad,nombre,correo,telefono,mensaje='',consentimiento,fecha=null,hora=null,modalidad=null}=raw;
 const text=(x,min,max)=>typeof x==='string' && x.trim().length>=min && x.trim().length<=max;
 if (!UUID.test(idempotencia || '') || !['interes','visita'].includes(tipo) || !text(propiedad,1,80) || !text(nombre,3,120) || !text(correo,3,254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) || !text(telefono,8,32) || !/^[+\d ()-]+$/.test(telefono) || (telefono.match(/\d/g)||[]).length<8 || typeof mensaje!=='string' || mensaje.length>500) throw new Error('Revisa los datos de la solicitud');
 if (!consentimiento || consentimiento.aceptado!==true || !text(consentimiento.version,1,80)) throw new Error('Se requiere consentimiento y versión del aviso');
 if (tipo==='visita') { if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha||'') || Number.isNaN(Date.parse(fecha+'T00:00:00Z')) || new Date(fecha+'T00:00:00Z').toISOString().slice(0,10)!==fecha || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hora||'') || !['presencial','videollamada'].includes(modalidad)) throw new Error('Datos de visita inválidos'); }
 return {idempotencia:idempotencia.toLowerCase(),tipo,propiedad:propiedad.trim(),nombre:nombre.trim(),correo:correo.trim().toLowerCase(),telefono:telefono.trim(),mensaje:mensaje.trim(),consentimiento_version:consentimiento.version.trim(),fecha:tipo==='visita'?fecha:null,hora:tipo==='visita'?hora:null,modalidad:tipo==='visita'?modalidad:null};
}
export async function registrar(pool,raw) {
 const v=validar(raw), huella=createHash('sha256').update(JSON.stringify(v)).digest('hex'), client=await pool.connect();
 try { await client.query('BEGIN');
 const id=randomUUID(); const result=await client.query(`INSERT INTO solicitud_dev(id,idempotencia,huella,tipo,propiedad,nombre,correo,telefono,mensaje,fecha,hora,modalidad,consentimiento_version) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) ON CONFLICT(idempotencia) DO NOTHING RETURNING id`,[id,v.idempotencia,huella,v.tipo,v.propiedad,v.nombre,v.correo,v.telefono,v.mensaje,v.fecha,v.hora,v.modalidad,v.consentimiento_version]);
 if (!result.rows.length) { const old=await client.query('SELECT id,huella FROM solicitud_dev WHERE idempotencia=$1',[v.idempotencia]); if(old.rows[0].huella.trim()!==huella) { const e=new Error('Clave de idempotencia utilizada con otros datos'); e.code='CONFLICT'; throw e; } await client.query('COMMIT'); return {id:old.rows[0].id,repetida:true}; }
 await client.query('INSERT INTO outbox_dev(id,solicitud_id,evento) VALUES($1,$2,$3)',[randomUUID(),id,v.tipo==='visita'?'visita_solicitada':'interes_registrado']); await client.query('COMMIT'); return {id,repetida:false};
 } catch(e) { await client.query('ROLLBACK'); throw e; } finally { client.release(); }
}

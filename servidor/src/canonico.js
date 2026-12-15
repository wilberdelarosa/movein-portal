import {createHash,randomUUID} from 'node:crypto';
import {validar} from './solicitudes.js';
// Adaptador experimental; requiere la migración propuesta y fixtures de desarrollo.
export async function registrarCanonico(pool,raw) {
 const v=validar(raw);
 if(!/^[^@]+@ejemplo\.com$/i.test(v.correo) || !/^[A-Z0-9-]{3,20}$/.test(v.propiedad) || v.consentimiento_version!=='dev-1' || v.nombre.length>80 || !/^\+[1-9]\d{6,14}$/.test(v.telefono)) {const e=new Error('Solo prueba: propiedad publicada, correo @ejemplo.com, aviso dev-1 y teléfono E.164');e.code='BAD';throw e;}
 const huella=createHash('sha256').update(JSON.stringify(v)).digest('hex'); const c=await pool.connect();
 try {await c.query('BEGIN'); await c.query("SELECT pg_advisory_xact_lock(hashtextextended($1,0))",['solicitud:'+v.idempotencia]);
 const old=await c.query('SELECT id, huella_solicitud FROM movein.lead WHERE idempotency_key=$1',[v.idempotencia]);
 if(old.rows.length){if(old.rows[0].huella_solicitud?.trim()!==huella){const e=new Error('Clave de idempotencia utilizada con otros datos');e.code='CONFLICT';throw e;}await c.query('COMMIT');return {id:old.rows[0].id,repetida:true};}
 const p=await c.query("SELECT p.id FROM movein.propiedad p JOIN movein.propiedad_traduccion t ON t.propiedad_id=p.id AND t.idioma='es' JOIN movein.pais pais ON pais.id=p.pais_id AND pais.activo JOIN movein.zona z ON z.id=p.zona_id AND z.activo AND z.eliminado_en IS NULL WHERE p.codigo=$1 AND p.estado_publicacion='publicada' AND p.eliminado_en IS NULL FOR SHARE",[v.propiedad]); const d=await c.query("SELECT id FROM movein.documento_legal WHERE idioma='es' AND version='dev-1' AND tipo='aviso_privacidad_integral'");
 if(!p.rows.length||d.rows.length!==1){const e=new Error('Propiedad o aviso ficticio no disponible');e.code='BAD';throw e;}
 for(const lock of ['correo:'+v.correo,'telefono:'+v.telefono].sort()) await c.query('SELECT pg_advisory_xact_lock(hashtextextended($1,0))',[lock]);
 const contacts=await c.query('SELECT id,email::text,telefono_e164 FROM movein.contacto WHERE anonimizado_en IS NULL AND (email=$1 OR telefono_e164=$2)',[v.correo,v.telefono]);
 if(contacts.rows.length>1 || contacts.rows.some(x=>x.email?.toLowerCase()!==v.correo || x.telefono_e164!==v.telefono)){const e=new Error('Los datos de contacto requieren revisión');e.code='CONFLICT';throw e;}
 let contact=contacts.rows[0]?.id; if(!contact){contact=randomUUID();await c.query("INSERT INTO movein.contacto(id,email,telefono_e164,nombre,idioma) VALUES($1,$2,$3,$4,'es')",[contact,v.correo,v.telefono,v.nombre]);}
 const consent=randomUUID(),id=randomUUID();await c.query("INSERT INTO movein.consentimiento(id,contacto_id,documento_legal_id,finalidades,otorgado) VALUES($1,$2,$3,ARRAY['atencion_solicitud','envio_crm'],true)",[consent,contact,d.rows[0].id]);
 const seq=await c.query("SELECT nextval('movein.folio_desarrollo_seq') AS n"); const folio='DEV-'+String(seq.rows[0].n).padStart(12,'0');
 await c.query("INSERT INTO movein.lead(id,folio,contacto_id,tipo,propiedad_id,mensaje,idioma,pagina_origen,idempotency_key,consentimiento_id,huella_solicitud) VALUES($1,$2,$3,$4,$5,$6,'es','desarrollo',$7,$8,$9)",[id,folio,contact,v.tipo,p.rows[0].id,v.mensaje,v.idempotencia,consent,huella]);
 if(v.tipo==='visita'){const h=Number(v.hora.slice(0,2));const franja=h<12?'manana':h<15?'mediodia':'tarde';await c.query('INSERT INTO movein.visita(lead_id,propiedad_id,fecha_preferida,franja,hora_preferida,modalidad) VALUES($1,$2,$3,$4,$5,$6)',[id,p.rows[0].id,v.fecha,franja,v.hora,v.modalidad]);}
 const contactoEvento=randomUUID(), negocioEvento=randomUUID();
 await c.query("INSERT INTO movein.outbox_evento(id,idempotency_key,tipo,agregado_tipo,agregado_id,payload) VALUES($1,$2,'contacto_upsert','lead',$3,$4::jsonb)",[contactoEvento,'dev:contacto:'+v.idempotencia,id,JSON.stringify({lead_id:id})]);
 await c.query("INSERT INTO movein.outbox_evento(id,idempotency_key,tipo,agregado_tipo,agregado_id,depende_de_id,payload) VALUES($1,$2,'negocio_crear','lead',$3,$4,$5::jsonb)",[negocioEvento,'dev:negocio:'+v.idempotencia,id,contactoEvento,JSON.stringify({lead_id:id})]);
 if(v.tipo==='visita') await c.query("INSERT INTO movein.outbox_evento(idempotency_key,tipo,agregado_tipo,agregado_id,depende_de_id,payload) VALUES($1,'reunion_crear','lead',$2,$3,$4::jsonb)",['dev:reunion:'+v.idempotencia,id,negocioEvento,JSON.stringify({lead_id:id})]);
 await c.query('COMMIT');return {id,repetida:false};
 }catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}
}

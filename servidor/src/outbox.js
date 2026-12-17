// Procesador experimental: el transporte se inyecta y debe ser idempotente por clave.
// No crea conexiones externas ni se ejecuta automáticamente.
export async function procesarUno(pool, transporte) {
  if (typeof transporte !== 'function') throw new TypeError('Transporte requerido');
  const c = await pool.connect();
  try {
    await c.query('BEGIN');
    const {rows} = await c.query(`SELECT e.* FROM movein.outbox_evento e
      LEFT JOIN movein.outbox_evento d ON d.id=e.depende_de_id
      WHERE e.estado IN ('pending','retry') AND e.proximo_intento_en<=now()
        AND e.intentos<e.max_intentos AND (e.depende_de_id IS NULL OR d.estado='success')
      ORDER BY e.creado_en,e.id FOR UPDATE OF e SKIP LOCKED LIMIT 1`);
    if (!rows.length) { await c.query('COMMIT'); return null; }
    const evento=rows[0], numero=evento.intentos+1;
    let fallo;
    try { await transporte({id:evento.id, clave:evento.idempotency_key, tipo:evento.tipo, agregadoId:evento.agregado_id, payload:evento.payload}); }
    catch (err) { fallo=err; }
    if (fallo) {
      const permanente=fallo.permanente===true || numero>=evento.max_intentos;
      const segundos=Math.min(3600, 30 * 2 ** Math.min(numero-1, 7));
      await c.query(`UPDATE movein.outbox_evento SET estado=$2,intentos=$3,
        proximo_intento_en=now()+($4 * interval '1 second'),ultimo_error_codigo=$5,
        ultimo_error_mensaje='Error de transporte',actualizado_en=now() WHERE id=$1`,[evento.id,permanente?'failed':'retry',numero,segundos,permanente?'PERMANENTE':'TEMPORAL']);
    } else {
      await c.query(`UPDATE movein.outbox_evento SET estado='success',intentos=$2,completado_en=now(),
        ultimo_error_codigo=NULL,ultimo_error_mensaje=NULL,actualizado_en=now() WHERE id=$1`,[evento.id,numero]);
    }
    await c.query(`INSERT INTO movein.sync_intento(evento_id,numero,resultado,error_mensaje)
      VALUES($1,$2,$3,$4)`,[evento.id,numero,fallo?'failed':'success',fallo?'Error de transporte':null]);
    await c.query('COMMIT');
    return {id:evento.id,estado:fallo?(fallo.permanente===true||numero>=evento.max_intentos?'failed':'retry'):'success'};
  } catch(e) { await c.query('ROLLBACK'); throw e; } finally { c.release(); }
}

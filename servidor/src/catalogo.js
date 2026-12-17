// Lectura pública sobre el esquema A1 propuesto; nunca devuelve direcciones privadas.
export async function listarCatalogo(pool, opciones = {}) {
 const { operacion, limite = 24, pagina = 0, codigo, pais, zona, tipo, recamaras, banos, m2min, m2max, mascotas, moneda, preciomin, preciomax, q } = opciones;
 if (operacion != null && !['venta', 'renta'].includes(operacion)) throw new Error('Operación inválida');
 if (!Number.isInteger(limite) || limite < 1 || limite > 100 || !Number.isInteger(pagina) || pagina < 0 || pagina > 10000) throw new Error('Paginación inválida');
 if (codigo != null && !/^[A-Z0-9-]{3,20}$/.test(codigo)) throw new Error('Código inválido');
 if (pais != null && !/^[A-Z]{2}$/.test(pais)) throw new Error('País inválido');
 if (zona != null && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(zona)) throw new Error('Zona inválida');
 if (tipo != null && !['departamento','casa','villa','penthouse','estudio','townhouse','local_comercial','oficina','otro'].includes(tipo)) throw new Error('Tipo inválido');
 for (const n of [recamaras,banos,m2min,m2max]) if (n != null && (!Number.isFinite(n) || n < 0 || n > 1000000)) throw new Error('Filtro numérico inválido');
 if (m2min != null && m2max != null && m2min > m2max) throw new Error('Rango inválido');
 if (mascotas != null && typeof mascotas !== 'boolean') throw new Error('Mascotas inválido');
 if (moneda != null && !['MXN','USD','DOP'].includes(moneda)) throw new Error('Moneda inválida');
 for (const n of [preciomin,preciomax]) if (n != null && (!Number.isFinite(n) || n < 0 || n > 1000000000000)) throw new Error('Precio inválido');
 if ((preciomin != null || preciomax != null) && !moneda) throw new Error('Moneda inválida');
 if (preciomin != null && preciomax != null && preciomin > preciomax) throw new Error('Rango inválido');
 if (q != null && (typeof q !== 'string' || q.trim().length < 1 || q.length > 100)) throw new Error('Búsqueda inválida');
 const buscar=q == null ? null : '%'+q.trim().replace(/[\\%_]/g,'\\$&')+'%';
 const { rows } = await pool.query(`SELECT p.codigo, p.operacion, p.tipo_inmueble,
  p.estado_disponibilidad, p.moneda, p.periodo_precio,
  CASE WHEN p.mostrar_precio THEN p.precio ELSE NULL END AS precio,
  p.recamaras, p.banos, p.m2_construidos, p.admite_mascotas,
  t.titulo, t.slug, t.descripcion, pais.codigo_iso AS pais,
  zt.nombre AS zona, z.centro_lat AS zona_lat, z.centro_lng AS zona_lng,
  COALESCE((SELECT jsonb_agg(at.nombre ORDER BY at.nombre) FROM movein.propiedad_amenidad pa
   JOIN movein.amenidad_traduccion at ON at.amenidad_id=pa.amenidad_id AND at.idioma='es'
   WHERE pa.propiedad_id=p.id), '[]'::jsonb) AS amenidades,
  COALESCE((SELECT jsonb_agg(jsonb_build_object('id',m.id,'alternativo',mt.texto_alternativo) ORDER BY pm.es_portada DESC,pm.orden,m.id)
   FROM movein.propiedad_medio pm JOIN movein.medio m ON m.id=pm.medio_id
   LEFT JOIN movein.medio_traduccion mt ON mt.medio_id=m.id AND mt.idioma='es'
   WHERE pm.propiedad_id=p.id AND m.tipo='foto' AND m.estado='listo' AND m.eliminado_en IS NULL), '[]'::jsonb) AS fotos
  FROM movein.propiedad p
  JOIN movein.propiedad_traduccion t ON t.propiedad_id=p.id AND t.idioma='es'
  JOIN movein.pais pais ON pais.id=p.pais_id AND pais.activo
  JOIN movein.zona z ON z.id=p.zona_id AND z.activo AND z.eliminado_en IS NULL
  LEFT JOIN movein.zona_traduccion zt ON zt.zona_id=z.id AND zt.idioma='es'
  WHERE p.estado_publicacion='publicada' AND p.eliminado_en IS NULL
    AND ($1::text IS NULL OR p.operacion::text=$1)
    AND ($4::text IS NULL OR p.codigo=$4) AND ($5::text IS NULL OR pais.codigo_iso=$5)
    AND ($6::text IS NULL OR z.slug=$6) AND ($7::text IS NULL OR p.tipo_inmueble::text=$7)
    AND ($8::numeric IS NULL OR p.recamaras >= $8) AND ($9::numeric IS NULL OR p.banos >= $9)
    AND ($10::numeric IS NULL OR p.m2_construidos >= $10) AND ($11::numeric IS NULL OR p.m2_construidos <= $11)
    AND ($12::boolean IS NULL OR p.admite_mascotas=$12)
    AND ($13::text IS NULL OR p.moneda::text=$13)
    AND ($14::numeric IS NULL OR (p.mostrar_precio AND p.precio >= $14))
    AND ($15::numeric IS NULL OR (p.mostrar_precio AND p.precio <= $15))
    AND ($16::text IS NULL OR t.titulo ILIKE $16 ESCAPE E'\\\\' OR zt.nombre ILIKE $16 ESCAPE E'\\\\')
  ORDER BY p.publicada_en DESC, p.codigo ASC LIMIT $2 OFFSET $3`,
  [operacion ?? null, limite + (opciones.anticipar ? 1 : 0), pagina * limite,codigo??null,pais??null,zona??null,tipo??null,recamaras??null,banos??null,m2min??null,m2max??null,mascotas??null,moneda??null,preciomin??null,preciomax??null,buscar]);
 return rows;
}

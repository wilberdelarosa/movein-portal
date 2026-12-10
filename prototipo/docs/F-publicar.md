# Ronda F · Publicar (propietarios y moderación)

Archivos: `assets/js/areas/publicar.js` y `assets/css/areas/publicar.css` (prefijo `pub-`, componentes propios: shell de propietario, shell CMS, tablas responsivas, modales/drawer, asistente por pasos).
Escritorio 1440 y móvil 390 (barra lateral → pestañas inferiores en el portal; en el CMS, pestañas horizontales y tablas en tarjetas). Estados en todas: `?estado=normal|carga|vacio|error|sin-permisos|offline`.
Moneda: siempre la del listing (`MXN`, `USD`, `DOP`) con código explícito. Datos ficticios (roles, `contacto@ejemplo.com`, `+52 55 0000 0000`). Fotos libres por defecto.
Estado compartido en `localStorage` (`pub-*`): borrador del asistente, solicitud enviada, decisiones de moderación, hilo de respuestas, renovaciones.

| ID | Pantalla | Escritorio | Móvil | Estados | Acciones / destinos | Pendientes |
|---|---|---|---|---|---|---|
| MX-SCR-119 | Landing «Publica tu propiedad» | ✔ hero, 4 pasos de moderación, estados, requisitos, ejemplos, FAQ, banda CTA | ✔ | 6 | Publicar → 402; Ver mis solicitudes → 401; detalle ejemplo → 403; hablar con MOVE IN (modal) | Sin backend |
| MX-SCR-401 | Dashboard del propietario | ✔ KPIs, avisos de mandato, solicitudes, actividad | ✔ | 6 | KPI → 404 (filtro); Renovar → 405; fila → 403; Nueva → 402; avisos/cuenta/ayuda (modal) | — |
| MX-SCR-402 | Nueva solicitud (asistente 7 pasos) | ✔ stepper, formulario, vista previa sticky | ✔ barra de progreso | 6 | Validaciones por paso (inline + resumen), pin arrastrable en mapa, fotos (mín. 5), documentos privados, mandato/vigencia, revisión editable, envío → 403; `?paso=N`, `?demo=error` | Mapa requiere tiles OSM (fallback visible) |
| MX-SCR-403 | Detalle de solicitud | ✔ resumen, historial/observaciones, progreso, respuesta | ✔ | 6 | Responder (validado), adjuntar, reenviar a revisión; Renovar → 405; Ver anuncio → 107 | Dato `?id=` |
| MX-SCR-404 | Mis propiedades | ✔ tarjetas con estado, mandato, desempeño | ✔ | 6 | Pestañas/filtro `?f=`; Ver solicitud → 403; Renovar → 405; Ver anuncio → 107 | Referencia PEN-014 (desempeño) |
| MX-SCR-405 | Renovar mandato | ✔ selector, vigencia 6/12/18, comparación de fechas, confirmación | ✔ | 6 | Aceptar términos (validado), renovar → confirmación; hablar con contacto (modal) | — |
| MX-SCR-406 | Documentos privados | ✔ lista con estado de verificación | ✔ | 6 | Ver (visor protegido), subir/reemplazar | Sin carga real de archivos |
| MX-SCR-407 | Perfil del propietario | ✔ datos, avisos (switches), contacto, seguridad | ✔ | 6 | Guardar con validación (correo, teléfono), descartar, cambiar contraseña, eliminar cuenta (modales), ARCO → 125 | — |
| MX-SCR-610 | Moderación · cola | ✔ KPIs, pestañas, búsqueda, tabla con SLA | ✔ tarjetas | 6 | Revisar → 611; filtros y búsqueda en vivo | — |
| MX-SCR-611 | Moderación · revisión | ✔ comparación vs. documentos, documentos privados, historial, decisión | ✔ | 6 | Lista de verificación; Aprobar (confirma), Pedir cambios (≥10 car.), Rechazar (≥15 car.), reabrir; ficha → 613 | — |
| MX-SCR-612 | Mandatos | ✔ regla de despublicación, pestañas, tabla | ✔ tarjetas | 6 | Avisar (modal), Renovar (modal con vigencia) | Despublicación solo ilustrativa |
| MX-SCR-613 | Propietarios | ✔ lista con búsqueda y ficha en drawer | ✔ ficha como hoja inferior | 6 | Ver ficha; solicitudes → 611; mandatos → 612 | `?ficha=N` abre la ficha |

# Ronda F · Área Concierge y mensajes

Archivos: `assets/js/areas/concierge.js`, `assets/css/areas/concierge.css`. Base: referencia del cliente 5 (Mensajes).
Estados vía `?estado=normal|carga|vacio|error|sin-permisos|offline`. Datos ficticios (+52 55 0000 0000, contacto@ejemplo.com); precios en la moneda del listing; fotos libres por defecto (`window.fotoDe`).

| ID | Pantalla | Escritorio 1440 | Móvil 390 | Estados | Acciones / destinos | Pendientes |
|---|---|---|---|---|---|---|
| MX-SCR-308 | Mensajes con Concierge | 3 columnas fieles a la ref. 5: sidebar del cliente, lista de conversaciones, hilo con tarjeta de propiedad, panel del asesor | Lista a pantalla completa + barra inferior; al tocar una conversación abre 309 | los 6 (skeleton en carga; offline encola mensajes) | Cambiar conversación, buscar, filtrar (todas/no leídas), enviar (respuesta simulada), adjuntar, emoji, llamar/videollamada (modal), menú «⋯», Ver propiedad → 107, Ver perfil → 505, Agendar visita → 113 | Retratos reales (hoy iniciales) |
| MX-SCR-309 | Conversación móvil | Hilo centrado con cajón de información | Pantalla completa: cabecera fija, respuestas rápidas, compositor, hoja inferior de información del asesor | los 6 | Volver → 308, llamar, info (hoja), adjuntar, enviar | — |
| MX-SCR-504 | Bandeja del Concierge | KPI + 3 columnas: pestañas Abiertas / Sin responder / Cerradas con conteo, hilo, contexto del lead | Lista → hilo (volver) y contexto en hoja inferior | los 6 | Plantillas (modal), transferir (modal), cerrar conversación (modal; actualiza la lista), nota interna, Agendar visita → 502, Ver en Leads → 503 | SLA y KPI son estáticos |
| MX-SCR-505 | Perfil público del asesor | Pestañas Vista pública (hero, métricas, reseñas, propiedades, contacto fijo) y Editar perfil con vista previa en vivo y validación | Una columna, contacto primero | los 6 | Enviar mensaje → 308, Agendar visita → 113, WhatsApp (aviso), guardar con validación, propiedades → 107 | Reseñas ficticias |
| MX-SCR-630 | Concierge en CMS | Pestañas Asignación (regla automática, tabla con filtros, selección múltiple, reasignar), Plantillas (editor con variables y vista previa), Equipo (carga y horarios), SLA | Una columna; tabla en tarjetas | los 6 | Reasignar (modal), editar reglas, nueva/editar/duplicar plantilla, editar horario, guardar SLA, Ver chat → 504 | Persistencia real (OC/PEN-002) |

Notas: banners PEN solo con `?notas=1`. Los bugs de moneda y de tile vacío en galería no se tocaron.

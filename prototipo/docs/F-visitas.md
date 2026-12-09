# Ronda F · Área visitas e interés

Archivos: `assets/js/areas/visitas.js`, `assets/css/areas/visitas.css`. Prefijo CSS `vi-`. Se reutiliza el kit `MXK` (shell, tabs, tablas, modales) en 306, 502 y 615.
Estados en todas las pantallas: `?estado=normal|carga|vacio|error|sinpermiso|offline`. Escritorio 1440 y móvil 390 revisados con capturas.

| ID | Pantalla | Escritorio | Móvil | Estados | Acciones / destinos | Pendientes |
|---|---|---|---|---|---|---|
| MX-SCR-112 | Formulario de interés | Formulario 2 columnas + resumen sticky de la propiedad y Concierge | Una columna, resumen debajo | Todos (skeleton en carga; offline encola) | Chips comprar/rentar/invertir y medio de contacto; validación inline; consentimiento **no premarcado**; Enviar → 114 `?tipo=interes`; Agendar visita → 113; ARCO → 125; aviso → 123 | Envío real a HubSpot es simulado |
| MX-SCR-113 | Agendar visita (calendario + franjas + datos) | Pasos, calendario mensual (dic 2026–feb 2027), franjas mañana/tarde, datos, resumen sticky | Barra inferior fija con CTA | Todos | Día/hora/modalidad interactivos; días sin cupo y horas ocupadas deshabilitados con texto; Solicitar → 114 `?tipo=visita`; Escribir primero → 112 | Disponibilidad real depende del asesor (ficticia y determinista) |
| MX-SCR-114 | Confirmación | Tarjeta de éxito, resumen, «qué sigue», similares | Apilado | Todos (offline = «en cola») | Agregar al calendario (descarga .ics real), Ver mis visitas → 306, Concierge → 308, Reprogramar → 306, Explorar → 103 | — |
| MX-SCR-306 | Visitas y citas del cliente | Próxima visita destacada + pestañas Próximas/Pasadas con tarjetas | Tarjetas a una columna | Todos | Reprogramar (modal con fecha y franjas) y Cancelar (modal con motivo) actualizan la lista; Reseñar; Cómo llegar; Mensaje → 308; Agendar → 113 | PEN MX-PEN-001 (visible con `?notas=1`) |
| MX-SCR-502 | Agenda del asesor | Día (línea de horas + por confirmar + resumen) y Semana; navegación de días | Día en lista | Todos | Confirmar (actualiza estado), Reprogramar, Agendar en hueco, Bloquear horario, Mensaje → 504 | Vista Semana solo escritorio |
| MX-SCR-615 | Visitas en CMS | KPIs + tabla (filtros, orden, selección) / Semana / Por asesor | Lista en tarjetas | Todos | Asignar/Reasignar asesor (modal, actualiza fila), Detalle (drawer con historial), acciones masivas, Exportar → toast | Exportación simulada |

Datos ficticios (roles, `contacto@ejemplo.com`, `+52 55 0000 0000`). Precios con la moneda del propio listing; fotos vía `fotoDe` (libres por defecto).

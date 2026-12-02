# Estado · grupo 6 · Backoffice / CMS Studio

Ronda C (claude). Kit compartido `window.MXK` en `assets/js/grupos/g3.js` + `g3.css`.

| ID | Nombre | Escritorio | Móvil | Estados | Notas / pendientes |
|---|---|---|---|---|---|
| MX-SCR-601 | Dashboard | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | KPIs, gráfica, cola, alertas, actividad. |
| MX-SCR-602 | Propiedades · lista | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | DataTable 26 filas: búsqueda, 3 filtros, orden, paginación, acciones masivas. |
| MX-SCR-603 | Propiedad · crear/editar | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | 13 pestañas; validación con insignias «!»; Leaflet; reordenar medios; ?nuevo=1 para crear. |
| MX-SCR-604 | Biblioteca de medios | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Subida múltiple simulada, reordenar, recorte, alt por idioma, filtro por carpeta. |
| MX-SCR-605 | Disponibilidad y estados | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Tabla + calendario mensual. |
| MX-SCR-606 | Catálogo de amenidades | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | CRUD con modal y traducciones. |
| MX-SCR-607 | Zonas | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | CRUD + mapa con polígono/círculo. |
| MX-SCR-608 | Países y monedas | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Tabs países y monedas (OC). |
| MX-SCR-609 | Tipos de propiedad y catálogos | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Tabs tipos/operaciones/estados. |
| MX-SCR-610 | Moderación · cola de solicitudes de propietarios | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | KPIs y cola con SLA. |
| MX-SCR-611 | Moderación · revisión de solicitud | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Comparación con diferencias, documentos, decisiones con motivo obligatorio. |
| MX-SCR-612 | Mandatos | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Regla de despublicación automática, tabla con acciones masivas. |
| MX-SCR-613 | Propietarios | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Tabla + drawer de ficha. |
| MX-SCR-614 | Leads | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Tabla + drawer con nota de contexto y estado HubSpot. |
| MX-SCR-615 | Visitas | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Lista/calendario (?vista=), asignación. |
| MX-SCR-616 | Integración HubSpot · panel de sincronización | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Outbox con reintento por fila (cambia estado), reintentar todo, registro. |
| MX-SCR-617 | Integración HubSpot · configuración | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Token enmascarado, rotación en modal, mapeo. |
| MX-SCR-618 | Usuarios internos | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Tabla con filtros y acciones masivas. |
| MX-SCR-619 | Usuario · crear/editar | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Formulario validado con zonas. |
| MX-SCR-620 | Roles y permisos | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Matriz módulo×rol×acción con guardado. |
| MX-SCR-621 | Páginas de contenido | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Editor por bloques (añadir/mover/borrar), ES/EN/L3. |
| MX-SCR-622 | Navegación y pie | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Menús reordenables. |
| MX-SCR-623 | SEO global y redirecciones | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | SEO global + tabla de redirecciones. |
| MX-SCR-624 | Idiomas | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Activación y completitud. |
| MX-SCR-625 | Configuración general | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | 4 pestañas con logos oficiales. |
| MX-SCR-626 | Exportación de datos | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Formulario + historial. |
| MX-SCR-627 | Auditoría | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | 30 eventos, filtros, drawer de detalle. |
| MX-SCR-628 | Privacidad · solicitudes ARCO y consentimientos | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Tabs ARCO/consentimientos con SLA. |
| MX-SCR-629 | Verificación y MOVE IN SCORE | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Checklist y 10 factores con sliders (OC). |
| MX-SCR-630 | Concierge · asignación y plantillas de mensajes | ✔ | ✔ | normal, carga, vacío, error, sin-permisos, offline | Asignación y plantillas (OC). |

**Pendientes comunes:** no hubo navegador ni Node en el entorno de trabajo, así que la revisión visual 1440/390 y la ejecución real del JS quedan por verificar; solo se comprobó balance sintáctico y `tools/check_links.py`. Datos 100 % ficticios.

# Ronda F · CMS Studio (backoffice)

Archivos: `assets/js/areas/cms.js` (kit propio `window.CMSK`, sin depender de `MXK`) y `assets/css/areas/cms.css`.
Layout común: sidebar agrupada con títulos cortos, topbar con buscador global y usuario, breadcrumbs, DataTables, modales/drawers, toasts.
Escritorio 1440 y móvil 390 (sidebar como menú lateral, tablas en tarjetas). Estados: `?estado=normal|carga|vacio|error|sin-permisos|offline` en todas.

| ID | Pantalla | Escritorio · contenido | Móvil | Estados | Acciones / destinos | Pendientes |
|---|---|---|---|---|---|---|
| MX-SCR-601 | Dashboard | ✔ KPIs, gráfica de leads, cola, atención requerida, actividad | ✔ | 6 | Cada KPI → lista; Revisar → 611/616/612/624; Nueva propiedad → 603; modal exportar | Datos ficticios; sin backend |
| MX-SCR-602 | Propiedades · lista | ✔ DataTable: búsqueda, 4 filtros, orden, paginación, selección y acciones masivas | ✔ | 6 | Editar → 603; Ver → 107; menú ⋯; Exportar → 626 | Datos ficticios; sin backend |
| MX-SCR-603 | Propiedad · crear/editar | ✔ 13 pestañas, validación con insignia «!», mapa con pin arrastrable, reordenar fotos, requisitos de publicación en vivo | ✔ | 6 | Guardar borrador/Publicar; ?nuevo=1, ?id=; Vista previa → 107 | Datos ficticios; sin backend |
| MX-SCR-604 | Biblioteca de medios | ✔ Búsqueda, carpeta, selección múltiple, subida múltiple simulada, alt ES/EN/L3, recorte | ✔ | 6 | Drawer de detalle; modales subir/recortar/eliminar | Datos ficticios; sin backend |
| MX-SCR-605 | Disponibilidad y estados | ✔ Tabla filtrable + calendario mensual navegable | ✔ | 6 | Editar fecha (modal validado) y edición en lote | Datos ficticios; sin backend |
| MX-SCR-606 | Amenidades | ✔ CRUD con iconos, categoría y traducciones | ✔ | 6 | Modal crear/editar, eliminar con confirmación, acciones masivas | Datos ficticios; sin backend |
| MX-SCR-607 | Zonas | ✔ CRUD + mapa Leaflet con círculos por zona | ✔ | 6 | Clic en círculo abre editor; modal validado | Datos ficticios; sin backend |
| MX-SCR-608 | Países y monedas | ✔ Pestañas Países/Monedas, nota PEN | ✔ | 6 | CRUD con modales | Datos ficticios; sin backend |
| MX-SCR-609 | Tipos y catálogos | ✔ Pestañas Tipos/Operaciones/Estados | ✔ | 6 | CRUD con modales | Datos ficticios; sin backend |
| MX-SCR-614 | Leads | ✔ Tabla con estado de envío a HubSpot, filtros, masivas | ✔ | 6 | Drawer de detalle con nota de contexto y reintento | Datos ficticios; sin backend |
| MX-SCR-616 | HubSpot · sincronización | ✔ KPIs, cola outbox, registro, reintentos | ✔ | 6 | Reintentar fila/todo, ver payload, descartar; → 617 | Datos ficticios; sin backend |
| MX-SCR-617 | HubSpot · conexión | ✔ Estado de app privada (token oculto), pipeline/etapa, mapeo | ✔ | 6 | Probar conexión, rotar token (modal), guardar | Datos ficticios; sin backend |
| MX-SCR-618 | Usuarios internos | ✔ Tabla con rol, zonas, estado, masivas | ✔ | 6 | Invitar/Editar → 619; menú de acciones | Datos ficticios; sin backend |
| MX-SCR-619 | Usuario · crear/editar | ✔ Formulario validado, zonas, permisos del rol | ✔ | 6 | Guardar/Cancelar → 618 | Datos ficticios; sin backend |
| MX-SCR-620 | Roles y permisos | ✔ Matriz por rol con aviso de cambios sin guardar | ✔ | 6 | Guardar, nuevo rol (modal) | Datos ficticios; sin backend |
| MX-SCR-621 | Páginas de contenido | ✔ Editor por bloques, ES/EN/L3, reordenar | ✔ | 6 | Añadir/eliminar bloque, publicar, nueva página | Datos ficticios; sin backend |
| MX-SCR-622 | Navegación y pie | ✔ Menú reordenable, visibilidad, columnas de pie | ✔ | 6 | Editar enlace (modal), guardar | Datos ficticios; sin backend |
| MX-SCR-623 | SEO y redirecciones | ✔ Pestañas SEO global/Redirecciones, vista previa SERP | ✔ | 6 | CRUD de redirecciones, masivas | Datos ficticios; sin backend |
| MX-SCR-624 | Idiomas | ✔ Tarjetas con completitud y activación | ✔ | 6 | Revisar faltantes (modal) → 603#tra; L3 → pendiente | Datos ficticios; sin backend |
| MX-SCR-625 | Configuración general | ✔ Marca, contacto, WhatsApp, horario, GA4 | ✔ | 6 | Guardar validado | Datos ficticios; sin backend |
| MX-SCR-626 | Exportación de datos | ✔ Conjuntos con campos, formato, periodo; historial | ✔ | 6 | Generar (valida ≥1 campo), descargar/reintentar | Datos ficticios; sin backend |
| MX-SCR-627 | Auditoría | ✔ Tabla filtrable con detalle y diff | ✔ | 6 | Drawer de detalle, exportar | Datos ficticios; sin backend |
| MX-SCR-628 | Privacidad · ARCO | ✔ KPIs, solicitudes ARCO, consentimientos | ✔ | 6 | Atender (drawer con línea de tiempo y respuesta validada) | Datos ficticios; sin backend |
| MX-SCR-629 | Verificación y MOVE IN Score | ✔ Tabla + panel con checklist y 10 factores (score en vivo) | ✔ | 6 | Evaluar, Select, guardar | Datos ficticios; sin backend |

## Notas
- Fuera de alcance de esta área (enlazadas, no reescritas): 610–613, 615, 630.
- Moneda: cada fila usa la moneda del listing. Bug de moneda/galería en archivos compartidos no se toca.
- Mapas Leaflet usan teselas OSM; sin red se ve el fondo neutro.
- Idioma 3 y monedas/tipo de cambio: pendientes (PEN), marcados en pantalla.
- Banners PEN solo con `?notas=1`.

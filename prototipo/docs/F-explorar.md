# Ronda F · Área explorar

Archivos: `assets/js/areas/explorar.js`, `assets/css/areas/explorar.css`. Mercado por defecto: Punta Cana (USD/DOP según el listado); `?pais=MX` usa México (MXN).
El mapa es un SVG estilizado propio (sin red, sin teselas externas): pines-precio posicionados por lat/lon, arrastrar, rueda/botones de zoom, centrar, dibujar área (rectángulo). Los pines que chocan pasan a puntos. Fotos vía `fotoDe` (libres por defecto). Precios con la moneda de cada listado.
Estados en todas: `?estado=normal|carga|vacio|error|sin-permisos|offline`. Banners PEN con `?notas=1`.

| ID | Pantalla | Escritorio 1440 | Móvil 390 | Estados | Acciones / destinos | Pendientes |
|---|---|---|---|---|---|---|
| 101 | Inicio | Hero con foto, pestañas Comprar/Rentar/Invertir, buscador (zona con sugerencias, fechas, huéspedes), categorías, destacados, zonas, confianza, banda de mapa, CTA publicar | Una columna | Sí (skeleton, vacío, error, sin permisos, offline) | Buscar → 103 (o 126 en Invertir); zona → 117; categorías → 103; mapa → 102; publicar → 119; concierge | Foto del hero es la de una propiedad de ejemplo |
| 102 | Explorar en el mapa (ref. 1) | Mapa a pantalla completa, nav flotante, buscador, controles, chips (precio, tipo, habitaciones con popover; Más filtros → 105; Inversionista → 126), panel con carrusel de tarjetas, orden, cuadrícula/lista | Mapa + panel inferior con carrusel | Sí | Pin ↔ tarjeta sincronizados; tarjeta → 107; favorito; menú «···» (ficha, comparar 115, compartir); sin resultados → 106 | «Fechas/Huéspedes» (PEN-006) solo aplican en copy, no filtran |
| 103 | Lista + mapa 60/40 | Lista de 3 columnas y mapa fijo con vista previa del pin, «Buscar en esta zona», ocultar mapa | Lista y botón flotante Mapa/Lista | Sí | Filtros activos removibles, chips, orden, dibujar área, tarjeta → 107 | Dibujar área es un rectángulo (PEN-009) |
| 104 | Móvil con bottom sheet | Se muestra en marco de 430 px centrado | Mapa + sheet arrastrable (3 alturas: mínimo, medio, completo) + tabs inferiores | Sí | Arrastrar/tocar/flechas; Lista/Mapa; filtros → 105; tabs → 116, 308, 307, 312 | — |
| 105 | Más filtros (modal) | Modal sobre 102: operación, precio con histograma y doble control, tipo, habitaciones/baños, m², disponibilidad/sellos, mascotas, amenidades; contador en vivo | Hoja a pantalla completa | Sí | Mostrar N → 103 con los parámetros; Limpiar; cerrar → 102 | — |
| 106 | Sin resultados | Mensaje, filtros removibles, alternativas con conteo real, zonas cercanas, alerta, concierge, mapa con zona, similares | Una columna | Sí | Quitar filtro → 103; alerta → 305; concierge → 112 | Sin filtros vacíos usa un ejemplo (Cap Cana · Villa · 5+ hab · ≤ $300 000) |
| 117 | Zona | Hero con foto, migas, métricas (PEN-011), propiedades + mapa fijo, qué hay cerca, preguntas, otras zonas, CTA | Una columna | Sí | `?zona=`; Ver lista/mapa → 103/102; alerta → 305; concierge → 112 | Estadísticas de mercado son de ejemplo (MX-PEN-011) |
| 118 | Índice de zonas | Selector de país (DO/MX), buscador, moneda USD/DOP, rejilla de zonas | Una columna | Sí | Zona → 117 | Multi-país/moneda (MX-PEN-007) |
| 126 | Modo Inversionista | KPIs, lista con rentabilidad y mapa con pines de rentabilidad, filtros incluida rentabilidad mínima | Lista + botón Mapa | Sí (sin permisos pide cuenta → 201/202) | Salir → 102; ficha → 107 | Rentabilidad, renta y ocupación son estimaciones ficticias (MX-PEN-006) |

## Notas
- Los parámetros de filtros viajan por URL entre 102/103/105/106/126 (`q, tipo, pmin, pmax, tipoinmueble, recamaras, banos, m2, mascotas, amen, select, verificada, disp, zona, ymin`).
- No se tocaron archivos compartidos; la corrección de moneda de `money()` y de tiles vacíos de galería queda a cargo de la otra rama (aquí se usa la moneda del listado).
- Pendiente: el área se activa en `_activas.js` en un commit aparte.

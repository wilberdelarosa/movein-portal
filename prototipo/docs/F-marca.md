# Ronda F · área marca (sistema + guía de marca)

Archivos: `assets/js/areas/marca.js`, `assets/css/areas/marca.css`, `fundamentos.html`, `componentes.html`. Las pantallas se registran en `window.MXP` con la compuerta de la ronda F (visibles con `?areas=wip` hasta activar el área en `_activas.js`).

Estados vía `?estado=normal|carga|vacio|error|sin-permisos|offline`. Revisadas en 1440 y 390 con capturas; sin desborde horizontal en móvil (scrollWidth ≤ 390).

| ID | Pantalla | Escritorio | Móvil | Estados | Acciones → destino | Pendientes |
|---|---|---|---|---|---|---|
| MX-SCR-001 | Splash de carga | Logo con rebote, pines de precio flotantes, barra de progreso | Igual, centrado | normal, carga (barra indeterminada), error (reintentar / sin conexión), offline, vacío/sin permisos genéricos | Comenzar → 101 · idioma → 009 · Reintentar → 001 · sin conexión → 005 | — |
| MX-SCR-002 | Skeletons globales | Catálogo de 6 patrones en 2 columnas + reglas | 1 columna | normal, carga, vacío, error, sin permisos, offline | Pausar animación · «Ver en pantalla real» → 101/102/103/107/308/307 con `?estado=carga` · UI kit | — |
| MX-SCR-003 | Error 404 | Hero con buscador, zonas y arte 404; 4 tarjetas con fotos libres | Carrusel de tarjetas | normal, carga, vacío, error, sin permisos, offline | Buscar / chips de zona → 103?q= · tarjeta → 107?id= · favorito (toast) · Ir al inicio → 101 · Volver | — |
| MX-SCR-004 | Error 500 | Estado del servicio + datos de soporte | 1 columna | normal, carga, vacío, error, sin permisos, offline | Reintentar (carga, contador de intentos) · Copiar referencia (toast) · Contactar → 120 · Inicio → 101 | Referencia de ejemplo MI-500-7K2Q9A |
| MX-SCR-005 | Sin conexión (PWA) | Barra offline, favoritos disponibles, qué funciona sin red | Carrusel de favoritos | normal = offline, carga, vacío (sin guardadas), error, sin permisos | Reintentar conexión (online → 101) · Ver guardadas → 116 · tarjetas → 107 | — |
| MX-SCR-006 | Mantenimiento | Texto + ETA + avance 45 % + cronología + teléfono | 1 columna | normal, carga, vacío, error, sin permisos, offline | Avisarme (toast, contacto@ejemplo.com) · Comprobar de nuevo · Guardadas → 005 · +52 55 0000 0000 | Ventana de mantenimiento ficticia |
| MX-SCR-007 | Instalación PWA (banner + hoja) | Banner superior + modal centrado | Hoja inferior | normal, carga, vacío (no disponible), error, sin permisos, offline | Instalar (`beforeinstallprompt` o pasos por plataforma) · Ahora no · Cerrar banner · Seguir en el sitio → 101 | Pasos por navegador son de referencia |
| MX-SCR-008 | Cookies y preferencias | Modal de preferencias (5 categorías con detalle) o banner con `?vista=banner` | Hoja inferior / banner | normal, carga, vacío, error (no se guardó), sin permisos, offline | Aceptar todas / Rechazar opcionales / Guardar → `mi-consent*` + 101 · ARCO → 125 · Privacidad → 123 | Lista de cookies es ejemplo |
| MX-SCR-009 | Idioma, país y moneda | Modal 640 px con vista previa de precio | Hoja inferior | normal, carga, vacío, error (no guardó), sin permisos, offline (nota) | Aplicar → `movein-language/country/currency` + 101 · Cancelar / cerrar → atrás | PEN-007 (multi-país/multi-moneda, tipo de cambio 1 USD = 59 DOP de referencia); idioma 3 pendiente |

## Guía de marca y UI kit
- `fundamentos.html`: logo en 3 versiones, área de respeto (x = altura de la «m»), tamaño mínimo, 6 usos incorrectos, paleta con razones de contraste WCAG calculadas (#FF3131 solo texto grande, #D91A1A para texto pequeño), tipografía y escala, espaciado/radios/elevación, 24 iconos, movimiento, grid/breakpoints y fotos libres de ejemplo.
- `componentes.html`: se conserva la matriz de átomos/moléculas/organismos/plantillas (anclas intactas) y se añaden botones (variantes, tamaños, estados), formularios con validación, skeletons y fotos libres; enlaces a la guía.

## Notas
- Sin tocar bugs de moneda ni galería: las tarjetas usan `money(p)` con la moneda de cada propiedad.
- Fotos libres por defecto; `?fotos=reales` solo vía `fotoDe`.

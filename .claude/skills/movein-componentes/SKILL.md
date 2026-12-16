---
name: movein-componentes
description: Construir, revisar o elevar pantallas y componentes del prototipo MOVE IN con patrones de interacción tipo Airbnb adaptados a la marca MOVE IN. Úsala al crear o rediseñar cualquier pantalla MX-SCR-NNN, tarjeta, buscador, filtros, mapa, ficha, agenda de visita, favoritos, navegación inferior o estados vacíos; al «darle estilo Airbnb», «subir el nivel», «copiar un componente de las referencias» o revisar una pantalla contra el catálogo de 28 componentes.
---

# MOVE IN · componentes con patrones tipo Airbnb

Catálogo y recetas para que cualquier pantalla del prototipo (`prototipo/`) use los mismos componentes, el mismo rojo y el mismo movimiento. Fuente: `MOVE-IN-x-Airbnb-Componentes.csv` y `03-UI-UX-MOVIL.md` (carpeta de actualización en Drive, corte 15-dic-2026).

## Regla de oro: adaptar, no copiar

Las referencias de Airbnb (Drive, `03-referencias-airbnb/`) sirven para **extraer patrones de interacción**. El README del paquete lo dice: no hay derecho a reutilizar su marca, fotos, tipografía ni interfaz. Por eso:

- Nunca uses el logo, el rosa `#FF385C`, la tipografía Cereal, sus iconos ni sus textos («Guest favorite», «Superhost»…).
- Sí copia la **mecánica**: pin-píldora de precio, hoja inferior con dos alturas, barra fija de acción, foto primero, tarjeta sin caja, un solo acento por pantalla.
- Todo se viste con la marca MOVE IN: rojo `#FF3131`, negro, blanco; Montserrat (títulos) e Inter (cuerpo). Tokens en `prototipo/assets/css/tokens.css`.
- Respeta también `AGENTS.md` (fotos solo de `assets/fotos/libres/`, precios con `money()`, datos ficticios, nada a producción sin permiso).

## Dónde vive cada capa

| Capa | Archivo | Para qué |
|---|---|---|
| Tokens | `assets/css/tokens.css` | Color, tipografía, espacios, sombras base |
| Componentes base | `assets/css/components.css`, `assets/js/componentes/` | Kit original |
| Áreas (ronda F) | `assets/css/areas/*.css`, `assets/js/areas/*.js` | Pantallas por área; sobrescriben grupos |
| Experiencia | `assets/css/experiencia.css` + bloque final de `assets/js/app.js` | Rojo de acción, sombras, vidrio, grano, movimiento |
| Móvil | `assets/css/movil.css` | Ajustes ≤ 900 px; siempre se carga al final |
| Mapa real | `xMapL` en `areas/explorar.js`, `mapSvg`/`montarMapas` en `areas/ficha.js`, `mxTileLayer` en `app.js` | Leaflet + OpenStreetMap; SVG ilustrado como respaldo sin conexión |

Orden de carga en cada `pantallas/MX-SCR-NNN.html`: tokens → components → componentes → grupos → áreas → `experiencia.css` → `movil.css`. Una pantalla nueva debe copiar la carcasa de otra para conservar ese orden.

## Lenguaje visual (recetas)

**Un solo rojo fuerte por pantalla.** El rojo marca la acción que convierte: buscar, agendar visita, solicitar visita, enviar interés, publicar, comenzar. Para que un botón entre al sistema, añade su selector a la lista de la sección 1 de `experiencia.css` **y** a la constante `CTA` de `app.js` (brillo que sigue al cursor). El degradado `--mx-cta` deja el texto blanco con contraste AA (tono medio `#E3221F`). Lo secundario va en negro o contorno.

**Foto primero.** Tarjeta sin caja ni sombra, foto 4:3 con radio 14 px, insignia en píldora blanca arriba a la izquierda, corazón arriba a la derecha con sombra propia, texto debajo: título, zona, 2–3 atributos, precio con `money()`.

**Sombra solo en lo que flota.** Buscador, barras fijas, pines, hojas y tarjeta de precio usan `--mx-shadow-float` / `--mx-shadow-lift`. Cabeceras y barras inferiores: vidrio (`backdrop-filter: saturate(1.6) blur(14px)` sobre blanco 88–92 %).

**Textura.** Grano `--mx-grain` (SVG de ruido, opacidad 0,08–0,18, `mix-blend-mode: overlay`) solo en hero, secciones oscuras y splash.

**Movimiento con propósito** (todo dentro de `prefers-reduced-motion: no-preference`):
- Entrada única del hero (`mx-rise`, escalonada 80 ms).
- Aparición al hacer scroll: `app.js` añade `.mx-rv` a secciones y tarjetas que empiezan fuera de la vista; nunca dentro de mapas, carruseles, capas fijas o diálogos; desactivado con `?captura=1` y en navegadores automatizados.
- Respuesta táctil: `scale: .96` al pulsar.
- Latido al guardar (`.mx-pop`).
- Pin seleccionado: rebote corto.
- Splash 001: el logo se arma (letras, «i» roja, pin que cae, onda).

## Catálogo de 28 componentes

Estado al 15-dic-2026: ✅ cumple el criterio · 🟡 parcial · ⬜ pendiente. Actualiza la columna al cerrar cada uno.

| # | Componente | Dónde está | Criterio de aceptación (resumen) | Estado |
|---|---|---|---|---|
| 1 | Search launcher | `xSearch`/`bindSearch` (explorar.js), 101/103 | País, operación y zona visibles; recupera consulta al volver | ✅ |
| 2 | Autocomplete de zona | `bindSearch` | Agrupado por mercado; tildes y alias RD/MX; flechas/Enter/Escape | ✅ |
| 3 | Selector de intención | hero 101, 112 | Comprar/Rentar (Invertir por validar); comprar sin «/mes» | 🟡 |
| 4 | Panel de filtros | 105 (`r105`) | Borrador, Aplicar, Limpiar, contador; rango invertido no guarda | ✅ |
| 5 | Chips de filtro | `xChips`/`bindChips` | Activo/inactivo/removible; lector anuncia estado y conteo | ✅ |
| 6 | Control Lista / Mapa | `.xp-fab`, `#xp-tm`, 104 | Cambiar de vista no resetea filtros ni país (QA-09: vista y posición en la URL) | ✅ |
| 7 | Pin de precio y clúster | `xMapL` | Botón semántico; seleccionado visible; puntos en densidad alta; ubicación aproximada | ✅ |
| 8 | Hoja inferior y «Buscar zona» | 104, `#xp-area` (103) | Dos alturas; el CTA usa los límites reales del mapa (`map.inView`) | ✅ |
| 9 | Tarjeta de inmueble | `xCard`, `.cu-card` | Imagen, operación, precio/periodo, zona, 2–3 atributos; sin botón dentro de enlace | 🟡 |
| 10 | Carrusel de colección | `.xp-rail` | Sin autoplay; botones accesibles | ✅ |
| 11 | Favorito | `.xp-fav`, `.cu-fav`, `.fi-fav` | `aria-pressed`; revertir si falla; sin duplicados | 🟡 |
| 12 | Colección y compartir | 303/304 | Privada por defecto; compartir explícito y revocable | 🟡 |
| 13 | Comparador | 115 | 2–4 fichas; no inventar faltantes; moneda explícita | 🟡 (QA-11) |
| 14 | Galería, contador, tour | 107/108/109/110 | 1/N, Ver todas, anterior/siguiente sin swipe obligatorio, alt por imagen | ✅ |
| 15 | Bloque de confianza | score 107/108, 127 | Insignia solo con evidencia; detalle verificable | 🟡 |
| 16 | Datos y amenidades | 107/108, 111 | Unidades y moneda siempre visibles | ✅ |
| 17 | Barrio y puntos de interés | `.fi-lmap` (ficha.js) | Mapa real con zona aproximada; vista textual | ✅ |
| 18 | Barra fija de acción | `.fi-bottom` | Precio + Agendar (rojo) + Contactar; área segura | ✅ |
| 19 | Calendario y franja | 113 (visitas.js) | Pasado deshabilitado; zona horaria explícita | 🟡 (QA-06) |
| 20 | Formularios y consentimiento | 112, 113, 125 | Errores junto al campo; doble envío bloqueado | 🟡 (QA-12) |
| 21 | Acuse y estado de cita | 114 | Solo con registro; folio, estado y hora local | ⬜ (QA-02) |
| 22 | Navegación inferior | `.cu-tabbar`, 104 | Etiqueta visible, destino activo en rojo, regreso sin reset | ✅ |
| 23 | Panel Mi proceso | 307 | Próxima visita, pendientes, responsable | 🟡 |
| 24 | Bandeja y chat | 308/309 | Enviando/enviado/error distintos | ⬜ (chat retirado; confirmar alcance) |
| 25 | Perfil y preferencias | 312/313 | Vista pública/privada distinguidas | 🟡 |
| 26 | Estados vacíos y resiliencia | `xBlock`, 002–006 | Skeleton de iguales dimensiones; vacío ≠ error ≠ offline | ✅ |
| 27 | Notificación / correo | 311, 701–707 | Evento → destinatario → entidad → acción | 🟡 (QA-17) |
| 28 | Panel asesor / propietario | 401–407, 501–505 | Mismo folio y estado en portal, panel y mensaje | 🟡 (QA-01, QA-03) |

Los criterios completos están en el CSV de Drive; los fallos concretos, en `01-CORRECCIONES.md` (QA-01…QA-20).

## Cómo elevar una pantalla (procedimiento)

1. Abre la pantalla a 390, 834 y 1440 px (`herramientas/auditar-movil.mjs` para 360/390).
2. Identifica qué componentes del catálogo usa y compáralos con su criterio. Arregla primero lo funcional (estado, foco, datos), después lo visual.
3. Reutiliza el componente existente; si falta una variante, créala en el CSS de su área, no inline.
4. Aplica las recetas: un rojo de acción, foto primero, sombra solo en lo que flota, movimiento con propósito.
5. Verifica: `python prototipo/tools/check_links.py` → 0 errores; `node herramientas/auditar.mjs ../prototipo salida.json` → 0 errores JS, 0 recursos rotos, 0 desbordes móviles; revisa a ojo 107/108/112 con `MI-DO-026`, `MI-DO-025`, `MI-1001`.
6. Si el navegador muestra la versión vieja, recarga sin caché: el service worker y la caché HTTP guardan JS y CSS.
7. Actualiza la columna Estado de este catálogo.

## Mapa real

- Teselas: `mxTileLayer()` (OpenStreetMap estándar, sin clave). Tono suave con la clase `.mx-tiles`. CARTO pide clave de API desde 2026; para producción con tráfico alto, usar un proveedor con clave (MapTiler, Mapbox o Google).
- Coordenadas ficticias: antes de publicar, comprueba que caen en tierra (reverse geocoding de OpenStreetMap, como mucho 1 consulta por segundo). MI-DO-045 se movió a tierra el 15-dic-2026.
- La ficha muestra **zona aproximada** (círculo de 420 m), nunca la dirección exacta.

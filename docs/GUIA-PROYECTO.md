# Guía del proyecto · MOVE IN (Inmobiliaria México, expediente MX)

Guía para cualquier persona o IA que vaya a continuar el trabajo. Está en español porque el equipo y el cliente trabajan en español. Léela completa antes de tocar código; el resumen corto está en `AGENTS.md`.

> Fecha de esta guía: 2026-12-10 (America/Santo_Domingo). Estado del código: prototipo `prototipo/` en la rama de producción `prod/20261210`.

## 1. Qué es el proyecto

- **Producto:** portal inmobiliario estilo Airbnb con búsqueda en mapa (comprar y rentar propiedades terminadas; no hay preventa).
- **Cliente:** MOVE IN («Inmobiliaria México», código de expediente **MX**). **Desarrolla:** Viltrum Tek (República Dominicana). Responsable del proyecto: José Luis.
- **Mercados:** Ciudad de México (precios en MXN) y Punta Cana, República Dominicana (USD y DOP), segundo mercado.
- **Etapa actual:** diseño y prototipo navegable (HTML/CSS/JS estático, sin backend). El software real todavía no se ha construido; el diseño de software está en `docs/diseno/`.
- **Datos:** todo es ficticio (propiedades, personas, teléfonos `+52 55 0000 0000`, correos `…@ejemplo.com`). No introduzcas datos reales.
- **Confidencialidad:** este repositorio es privado y **no** contiene documentos del cliente, contratos, cotizaciones, contraseñas ni claves. Si necesitas esos documentos, pídeselos a José Luis; no los busques ni los subas.

## 2. Marca y design system

- Colores: rojo **#FF3131** (acentos y texto grande), negro y blanco. Para texto pequeño rojo se usa `--move-red-text: #D91A1A` (accesibilidad).
- Tipografías: **Montserrat** (títulos) e **Inter** (cuerpo), locales en `prototipo/assets/fonts-oficiales/`, sin CDN.
- Logos: `referencia/logos/MOVE-IN-redondeado-{color,negro,blanco}.svg` (copias en `prototipo/assets/logo/`). Guía de identidad y versiones del logotipo: PDFs en `referencia/`.
- Tokens: `prototipo/assets/css/tokens.css` y `prototipo/tokens/tokens.json` (copia en `docs/diseno/`).
- Referencias visuales del cliente: 5 pantallas de referencia (`referencia/png/ref-1..5.png` y las versiones de alta calidad `hi-1..5.png`): 1 explorar en mapa, 2 ficha de propiedad, 3 colecciones y alertas, 4 «Mi Journey», 5 mensajes con el Concierge. El prototipo las recrea y las compara en `prototipo/referencias.html`.
- Componentes y patrones: `prototipo/componentes.html` (librería con estados y variantes), `prototipo/fundamentos.html`, `prototipo/patrones.html`.

## 3. Arquitectura del prototipo (`prototipo/`)

HTML, CSS y JavaScript vanilla. **Sin build, sin npm, sin CDN.** Se sirve tal cual con cualquier servidor estático.

```
prototipo/
  index.html                hub: navegación por grupo, búsqueda por ID, estados, visor 390/834/1440
  esquema.html, flujos.html esquema de interfaz (cajas/layout/navegación) y 11 flujos de usuario
  componentes.html, fundamentos.html, patrones.html, referencias.html, wireframes.html, handoff.html
  pantallas/MX-SCR-NNN.html una página por pantalla (104 pantallas; con las 9 páginas de la raíz son 113 HTML)
  assets/
    css/tokens.css, components.css       tokens y componentes base
    css/componentes/*.css                kit de componentes (tarjeta de listing, filtros, mapa, ficha, bottom sheet)
    css/grupos/g0..g7.css                estilos por grupo de pantallas (0 Sistema … 7 Correos)
    css/areas/<area>.css                 ronda F: estilos por área
    js/app.js                            núcleo: datos, moneda, navegación, render de pantallas base
    js/data.js                           propiedades embebidas (copia de data/propiedades.json)
    js/componentes/*.js                  tarjeta, filtros, pines del mapa, mapa dividido, ficha, bottom sheet
    js/grupos/g0..g7.js                  kit MXK: pantallas por grupo (K.shell, K.reg, MXP['MX-SCR-NNN'])
    js/areas/<area>.js                   ronda F: pantallas que SOBRESCRIBEN a las de grupos/
    js/areas/_activas.js                 lista de áreas activas (compuerta)
    js/fotos.js                          selección de fotos (siempre libres en este repo)
    js/capture.js                        modo captura (?captura=1)
    fotos/libres/                        fotos de licencia libre (Pexels); créditos en fotos/LICENCIAS.md
    img/, logo/, fonts-oficiales/
  data/propiedades.json     62 propiedades ficticias: 24 MX (MXN), 35 DO (USD) y 3 DO (DOP)
  inventario.yaml           inventario de las 104 pantallas (JSON válido como YAML subconjunto)
  pendientes.yaml           requisitos NUEVO/PEN
  docs/                     ESQUEMA-INTERFAZ.md, F-<area>.md (notas de cada área), ESTADO-g*.md, FOTOS.md
  tools/check_links.py      comprobador de enlaces y recursos; generar_esquema.py regenera esquema.html
  vendor/leaflet/           Leaflet local (mapa); las teselas OpenStreetMap necesitan conexión
```

### Cómo se compone una pantalla
Cada `pantallas/MX-SCR-NNN.html` es una carcasa casi vacía (`<div id="app">`) que carga todos los scripts. `app.js` busca la pantalla por `data-screen` y la pinta con:
1. **Grupos (`grupos/gN.js`)**: implementación base registrada en el objeto `MXP['MX-SCR-NNN']` con el **kit MXK** (`K.shell`, `K.reg`, `K.money`, tablas, tabs, badges…). Es la versión «r1/r2».
2. **Áreas (`areas/<area>.js`)**: la ronda F reescribió pantallas por área y las registra después en el mismo `MXP`, **sobrescribiendo** las de grupos. Gana siempre la última cargada.
3. **Compuerta de áreas (`areas/_activas.js`)**: cada archivo de área empieza con una línea «compuerta ronda F: no borrar» que solo registra sus pantallas si el área está en `MXP_AREAS_ACTIVAS` o si la URL lleva `?areas=wip`. Hoy las 9 áreas están activas: `esquema, ficha, explorar, cuenta, visitas, concierge, cms, marca, publicar`.

Áreas y pantallas que sobrescriben: marca 001–009 (+guía de marca) · explorar 101–106, 117, 118, 126 · ficha 107–111, 115, 116, 127 · visitas 112–114, 306, 502, 615 · concierge 308, 309, 504, 505, 630 · cuenta 201–206, 301–305, 307, 310–313 · publicar 119, 401–407, 610–613 · cms 601–609, 614, 616–629 · esquema 120–125, 501, 503 (+ correos 701–707 documentados en `esquema.html`).

### Moneda (importante)
`app.js` define `money(p)`, `moneyAmt(p, v)` y `moneyCode(p)` (expuestos en `window`). Cada propiedad se muestra **en su propia moneda** con prefijo `US$`, `RD$` o `MX$`. Solo en República Dominicana el selector USD/DOP (`localStorage.movein-currency` + `movein-currency-set`) convierte (1 USD = 59 DOP, referencial). Las áreas de la ronda F (ficha, visitas, concierge) delegan en `money()`/`moneyAmt()`; **no vuelvas a formatear precios a mano** en pantallas nuevas.

### Parámetros de URL útiles
`?captura=1` oculta elementos transitorios y desactiva animaciones · `?estado=normal|carga|vacio|error|sin-permisos|offline` · `?lofi=1` baja fidelidad · `?notas=1` muestra notas PEN de alcance · `?id=MI-DO-026` propiedad en ficha/visita/contacto · `?areas=wip` activa áreas no validadas · `?tipo=renta`, `?pais=DO|MX`.

### Fotos y modos
- Todas las fotos del repo son de **licencia libre** (`assets/fotos/libres/`, Pexels; créditos en `LICENCIAS.md`). Las propiedades de Punta Cana usan fotos libres que **no se ha verificado que sean de Punta Cana**.
- Existió un modo interno `?fotos=reales` con 26 imágenes promocionales de desarrolladores. **Está retirado de este repo y de producción** (carpeta, `FUENTES.md` y campo `fotosReales` eliminados también de todo el historial). `fotos.js` tiene `REAL=false`.
- Hay un avatar genérico del Concierge (`assets/img/asesor-generico.svg`); falta una foto real **libre** de asesor.

## 4. Mapa de pantallas MX-SCR-*

Fuente de verdad: `prototipo/inventario.yaml`, `prototipo/docs/ESQUEMA-INTERFAZ.md` y `prototipo/esquema.html` (cajas de layout, de dónde se llega y a dónde lleva cada acción, para las 104 pantallas).

| Grupo | IDs | Contenido |
|---|---|---|
| 0 · Sistema | 001–009 | splash, skeletons, 404, 500, offline, mantenimiento, instalar PWA, cookies/privacidad, idioma-país-moneda |
| 1 · Público | 101–127 | inicio, explorar en mapa (102), lista+mapa (103), móvil con bottom sheet (104), filtros (105), sin resultados, ficha (107 escritorio, 108 móvil), galería/lightbox (109), tour 360, amenidades, formulario de interés (112), agendar visita (113), confirmación, comparar (115), favoritos (116), zonas, vender (119), sobre, contacto, FAQ, legales (123–125), inversionista (126), verificación (127) |
| 2 · Autenticación | 201–206 | ingreso, registro, recuperar, nueva contraseña, OTP, invitación |
| 3 · Área de cliente | 301–313 | dashboard, guardadas (302), colecciones, búsquedas y alertas, visitas, «Mi Journey» (307), mensajes con Concierge (308/309), documentos, notificaciones, perfil, configuración |
| 4 · Propietario | 401–407 | panel, nueva solicitud (402), detalle, publicadas, renovar mandato, documentos, perfil |
| 5 · Asesor / Concierge | 501–505 | panel, agenda, leads, mensajes, perfil público |
| 6 · Backoffice / CMS | 601–630 | dashboard, propiedades, ficha CMS, medios, disponibilidad, catálogos, moderación, mandatos, leads, HubSpot, usuarios y roles, páginas/SEO/idiomas, exportar, auditoría, ARCO, verificación y Score, Concierge |
| 7 · Correos | 701–707 | confirmación de interés/visita, aviso de lead, solicitud, vigencia de mandato, recuperación, alerta de búsqueda |

## 5. Cómo correrlo en local

```bash
cd prototipo
python3 -m http.server 8000      # o: npx serve .
# abrir http://localhost:8000/   (no abras index.html con doble clic: las pantallas cargan datos por fetch)
python3 tools/check_links.py     # enlaces, fragmentos, recursos, JSON, IDs (resultado en tools/check_links.txt)
```

## 6. Capturar y auditar

Requisitos: Node 18+, Google Chrome/Chromium y `puppeteer-core`.

```bash
cd herramientas && npm install        # instala puppeteer-core (usa tu Chrome: CHROME=/ruta/chrome si no es /usr/bin/google-chrome)
# Auditoría: abre TODAS las páginas en escritorio (1440) y móvil (390), recorre el scroll y mide
node auditar.mjs ../prototipo ../salida-auditoria.json
# Contra producción: BASE=https://app.viltrumtek.com/move-in-prototipo/ node auditar.mjs ../prototipo salida.json "pantallas/MX-SCR-101.html,index.html"
# Capturas PNG según una lista (ver lista-ejemplo.json)
PORT=8765 node capturas.mjs ../prototipo ../capturas-local lista-ejemplo.json
```
`auditar.mjs` imprime un resumen JSON y el detalle. **Criterio de aceptación para publicar:** 0 errores de JavaScript, 0 recursos 4xx, 0 imágenes rotas, 0 desborde horizontal en móvil, 0 fotos reales y comprobar a mano 107/108/112 (RD con `US$`/`RD$`, CDMX con `MX$`; p. ej. `?id=MI-DO-026`, `?id=MI-1001`). La pantalla 109 en móvil tiene poco texto por diseño (es un lightbox de imágenes).

Resultado de la auditoría del commit publicable (2026-12-10): 113 páginas × 2 vistas = 226 vistas, 0 errores JS, 0 imágenes rotas, 0 desbordes en móvil, 0 fotos reales; 8 vistas con un 404 de `tokens.css` en 4 guías (handoff, patrones, referencias, wireframes) que quedó corregido en el último commit y reverificado.

## 7. Despliegue (procedimiento, sin secretos)

Producción pública y **sin contraseña**: `https://app.viltrumtek.com/move-in-prototipo/`. (La presentación `/move-in` está protegida con contraseña y **no se toca**.)

- Servidor: VPS de Viltrum (acceso SSH con el alias `vt-vps`; pide las credenciales a José Luis, no están en este repo). Sirve **Caddy** (`/etc/caddy/Caddyfile`, sitio `app.viltrumtek.com`, `root * /var/www/app`, `file_server`). Al ser estático no hace falta reiniciar Caddy.
- Ruta de producción: `/var/www/app/move-in-prototipo/`, dueño `www-data`. Respaldos: `/var/www/respaldos/move-in-prototipo-<AAAAMMDDHHMMSS>/`.
- Procedimiento: (1) auditar el árbol; (2) respaldar con `cp -a /var/www/app/move-in-prototipo /var/www/respaldos/move-in-prototipo-$(date +%Y%m%d%H%M%S)`; (3) subir el contenido de `prototipo/` **sin `.git`** (rsync/tar) a un directorio temporal junto al destino y cambiarlo de nombre; (4) añadir `VERSION.txt` (rama, commit, fecha, áreas activas); (5) `chown -R www-data:www-data`; (6) verificar desde fuera (abajo). Para volver atrás: restaurar la carpeta del respaldo.
- Verificación externa: `curl -s -o /dev/null -w '%{http_code}' https://app.viltrumtek.com/move-in-prototipo/` = 200 y texto real en el HTML; `…/assets/fotos/FUENTES.md` y `…/assets/fotos/reales/arko-frontal.webp` deben dar **404**; `…/VERSION.txt` muestra el commit; abrir con Chrome sin interfaz 5 o más pantallas (101, 102, 107, 112, 402…) y 0 errores (`auditar.mjs` con `BASE=`).
- El service worker (`sw.js`) usa red primero; los cambios se ven al recargar. Si alguien ve algo viejo: recarga forzada.

## 8. Reglas del proyecto (obligatorias)

1. **Fotos reales** (de desarrolladores o terceros sin licencia): solo en el prototipo interno privado de Viltrum, **nunca** en producción, repo ni entregas al cliente. Todo lo visible para el cliente usa fotos libres.
2. **No envíes nada al cliente sin la aprobación de José Luis** (ni correos, ni enlaces, ni capturas).
3. **Confidencial:** nada de contratos, cotizaciones, bóveda de documentos del cliente, contraseñas, `.env`, tokens ni llaves en el repo (`.gitignore` ya lo bloquea; revísalo antes de cada commit).
4. Datos de ejemplo siempre ficticios.
5. Documento final vigente: se archiva en Drive «03 Documentos vigentes» solo después de que José lo apruebe.
6. Modelos/IA: usa modelos económicos en el día a día y reserva los de mayor capacidad para la revisión final.
7. Verifica antes de decir «listo»: auditoría + comprobación visual; un cambio que solo «debería funcionar» no está terminado.

## 9. Convenciones de ramas y commits

- Ramas: `main` (estable y publicado), `prod/AAAAMMDD` (candidata a producción), `fix/<tema>`, `area/<nombre>` o `ronda-X/<tema>` para trabajo grande, `review/<ronda>-<id>` para revisiones.
- Commits en español, en imperativo o descriptivos, con prefijo de alcance: `107: ubicación con lugares cercanos…`, `móvil: sin desborde en 205…`, `Ronda F · cms: …`. Un commit = un cambio revisable; menciona los IDs `MX-SCR-NNN` afectados.
- Antes de commit: `python3 tools/check_links.py` y, si tocas varias pantallas, `auditar.mjs`.
- No reescribas historia publicada. Para cambios de varias áreas a la vez, prefiere merge con resolución explícita y deja nota en el commit.
- Si añades pantallas o áreas: regístralas en `inventario.yaml`, en `_activas.js` (cuando estén validadas) y regenera `esquema.html` con `python3 tools/generar_esquema.py`.

## 10. Estado actual y pendientes priorizados

Historia reciente: ronda E (2-dic) → revisión r1 (≈7/10) → ronda F (9-dic, 9 áreas, esquema y flujos) → revisión r2 (promedio 7,97/10; 72 de 104 ≥ 8) → unión r2 + F en `prod/20261210`. Detalle en `docs/estado/ESTADO-2026-12-09.md` y `docs/revision/RESULTADOS-r2.md`.

> **Ojo:** `RESULTADOS-r2.md` se calificó sobre la rama `integracion/r2`, **antes** de unir la ronda F. Muchas pantallas ya las sobrescribe la ronda F, así que las notas son orientativas; vuelve a revisar.

Pendientes, por prioridad:
1. **Pantallas por debajo de 8 en cara al cliente** (según RESULTADOS-r2): 001 (7,0), 002, 004, 005, 006 (7,5), 007–009 (7,8), 103 (7,7), 104 (7,6; chips cortados en móvil), 105 (7,4), 106, 110 (7,4), 112, 113, 115, 119, 120, 121 (7,4), 122 (7,2), 123–126, 127, 205. Reevaluar tras la ronda F y subir las que sigan bajas, empezando por 001, 105, 110, 121, 122 y 126.
2. **Revisión completa en móvil** (scroll entero de 3xx–7xx, que no se revisó), incluida la pantalla 402 con el aviso de instalar.
3. **Foto real libre del asesor** (hoy hay avatar ilustrado).
4. **Verificar el hero de Punta Cana** (101 usa una villa con piscina libre de Pexels que no se ha comprobado que sea de Punta Cana).
5. Menores: 608, 614 (alineación/desborde), 604, 607.
6. Aprobación humana del documento de diseño (`docs/diseno/`), ejecución del DDL en PostgreSQL real y contradicciones de alcance pendientes (registradas como MX-PEN en el documento).
7. Las 5 pantallas de referencia del cliente (`hi-1..5`) siguen incluidas; confirmar con José si sus fotos son libres antes de cualquier entrega externa.

## 11. Mapa de documentos

| Ruta | Qué es |
|---|---|
| `docs/diseno/MX-DIS-R01_Diseno-software.md` | Documento de diseño de software v0.1 (≈180 páginas). Versión **depurada**: se quitaron las fuentes contractuales y comerciales; lo omitido está marcado como «detalle comercial omitido». |
| `docs/diseno/MX-DIS-R01_DDL_v0.1.sql` | Modelo de datos (65 tablas) |
| `docs/diseno/tokens.*`, `inventario-pantallas.yaml` | tokens e inventario |
| `docs/estado/ESTADO-2026-12-09.md` | bitácora de avance (histórico; contiene rutas locales de la máquina original) |
| `docs/revision/RESULTADOS-r2.md` | puntajes de la revisión r2 (ver aviso) |
| `docs/inventario-tecnico.md` | dónde vive cada pieza (repos, VPS, Drive), sin credenciales |
| `referencia/` | marca, logos y referencias visuales del cliente |
| `capturas/` | selección ligera de capturas; el conjunto completo está en Drive: https://drive.google.com/drive/folders/1qjE6OIWOnpDU-7grvfasNcEn8zBFmEam |

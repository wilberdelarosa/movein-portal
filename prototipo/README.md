# MOVE IN · Prototipo navegable y sistema de diseño

Identidad oficial MOVE IN · prototipo estático para exploración y handoff. HTML, CSS y JavaScript vanilla; sin build ni CDN. Propiedades, precios, personas y ubicaciones de muestra son ficticios.

## Abrir

Desde esta carpeta:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000/`. Las teselas OpenStreetMap requieren conexión y muestran atribución. Leaflet está incluido en `vendor/leaflet/`.

## Navegación

- `index.html`: hub, navegación por grupo, búsqueda por ID/nombre, estados, visor 390/834/1440 e inspector.
- `referencias.html`: las cinco capturas oficiales junto al prototipo de cada experiencia.
- `fundamentos.html`: identidad, paleta, logotipos oficiales, tipografía y reglas.
- `componentes.html`: librería de diseño atómico con matriz de estados, variantes, shadcn/ui y props.
- `patrones.html`, `flujos.html`, `wireframes.html`, `handoff.html`: patrones, mapa clicable de pantallas, lo-fi y handoff.
- `pantallas/MX-SCR-GNN.html`: una página para cada ID maestro.
- `inventario.yaml`: inventario JSON válido como subconjunto de YAML, alineado a `fuentes/investigacion/inventario-maestro-pantallas.md`.
- `pendientes.yaml`: requisitos NUEVO/PEN y M07 propuesto.

## Lista completa de pantallas

| ID | Pantalla | Grupo | Alcance | Ref. cliente |
|---|---|---|---|---|
| MX-SCR-001 | Splash / carga inicial PWA (logo animado, progreso) | 0 · Sistema | A1 | — |
| MX-SCR-002 | Skeletons globales (catálogo de patrones de carga) | 0 · Sistema | A1 | — |
| MX-SCR-003 | Error 404 | 0 · Sistema | A1 | — |
| MX-SCR-004 | Error 500 | 0 · Sistema | A1 | — |
| MX-SCR-005 | Sin conexión (offline PWA) | 0 · Sistema | A1 | — |
| MX-SCR-006 | Mantenimiento | 0 · Sistema | A1 | — |
| MX-SCR-007 | Banner/hoja de instalación PWA | 0 · Sistema | A1 | — |
| MX-SCR-008 | Consentimiento de cookies y preferencias | 0 · Sistema | A1 | — |
| MX-SCR-009 | Selector de idioma, país y moneda (modal) — idioma A1 (P-06); país/moneda OC | 0 · Sistema | A1|OC | — |
| MX-SCR-101 | Inicio (hero con buscador, destacados, zonas, CTA publicar propiedad) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-102 | Explorar en el mapa · mapa a pantalla completa + carrusel inferior (referencia del cliente 1/5) | 1 · Público (web + PWA) | A1|OC | 1 |
| MX-SCR-103 | Resultados lista + mapa dividido (escritorio 60/40) | 1 · Público (web + PWA) | A1|OC | — |
| MX-SCR-104 | Resultados en móvil: mapa con bottom sheet arrastrable y conmutador Mapa/Lista | 1 · Público (web + PWA) | A1|OC | — |
| MX-SCR-105 | Panel/modal «Más filtros» (precio con histograma, tipo, recámaras, baños, m², mascotas, amenidades, operación venta/renta, disponibilidad) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-106 | Sin resultados / sugerencias de ampliar zona | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-107 | Ficha de propiedad escritorio (galería, precio, verificación, tabs: Descripción, Características, Ubicación, Amenidades, Planos, Tour virtual, Documentos públicos, Vecindario; panel sticky) | 1 · Público (web + PWA) | A1|OC | 2 |
| MX-SCR-108 | Ficha de propiedad móvil (galería a ancho completo, barra inferior fija de contacto) | 1 · Público (web + PWA) | A1|OC | 2 |
| MX-SCR-109 | Galería a pantalla completa / lightbox + vista de planos | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-110 | Tour virtual 360 / video YouTube (modal) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-111 | Todas las amenidades (modal agrupado por categoría) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-112 | Formulario de interés (contacto → lead HubSpot) con consentimiento no premarcado | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-113 | Agendar visita (calendario + franjas + datos + confirmación) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-114 | Confirmación de envío / visita solicitada | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-115 | Comparar propiedades (2–4 lado a lado, diferencias resaltadas) | 1 · Público (web + PWA) | OC | — |
| MX-SCR-116 | Favoritos sin cuenta (PWA, localStorage) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-117 | Página de zona (landing SEO con mapa y propiedades) | 1 · Público (web + PWA) | A1|OC | — |
| MX-SCR-118 | Listado por país/zonas (índice) | 1 · Público (web + PWA) | A1|OC | — |
| MX-SCR-119 | Publica tu propiedad (landing para propietarios, explica el proceso de moderación) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-120 | Sobre MOVE IN | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-121 | Contacto general | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-122 | Preguntas frecuentes | 1 · Público (web + PWA) | OC | — |
| MX-SCR-123 | Aviso de privacidad (integral) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-124 | Términos y condiciones | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-125 | Derechos ARCO (formulario de solicitud) | 1 · Público (web + PWA) | A1 | — |
| MX-SCR-126 | Modo Inversionista (vista de rentabilidad/filtros de inversión) | 1 · Público (web + PWA) | OC | — |
| MX-SCR-127 | Verificación de propiedad (qué significa el check y el MOVE IN SCORE, 10 factores) | 1 · Público (web + PWA) | OC | — |
| MX-SCR-201 | Iniciar sesión (correo+contraseña / enlace mágico) | 2 · Autenticación (cuentas) | A1|OC | — |
| MX-SCR-202 | Registro de cliente | 2 · Autenticación (cuentas) | OC | — |
| MX-SCR-203 | Recuperar contraseña | 2 · Autenticación (cuentas) | A1 | — |
| MX-SCR-204 | Restablecer contraseña | 2 · Autenticación (cuentas) | A1 | — |
| MX-SCR-205 | Verificación de correo / 2FA para backoffice | 2 · Autenticación (cuentas) | OC | — |
| MX-SCR-206 | Invitación aceptada (alta de usuario interno o propietario) | 2 · Autenticación (cuentas) | A1 | — |
| MX-SCR-301 | Dashboard del cliente | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-302 | Propiedades guardadas (cuadrícula, tabs Todas/Comprar/Rentar; referencia 3/5) | 3 · Área de cliente (comprador/arrendatario con cuenta) | A1|OC | 3 |
| MX-SCR-303 | Mis colecciones (lista) | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-304 | Detalle de colección (compartir) | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-305 | Búsquedas guardadas y alertas | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-306 | Visitas y citas (próximas, pasadas, reprogramar/cancelar) | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-307 | Mi Journey (7 etapas; referencia 4/5) | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | 4 |
| MX-SCR-308 | Mensajes con Concierge (3 columnas, tarjeta de propiedad en chat; referencia 5/5) | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | 5 |
| MX-SCR-309 | Conversación móvil | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-310 | Documentos del cliente | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-311 | Notificaciones | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-312 | Mi perfil | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-313 | Configuración (idioma, moneda, notificaciones, privacidad, eliminar cuenta) | 3 · Área de cliente (comprador/arrendatario con cuenta) | OC | — |
| MX-SCR-401 | Dashboard del propietario (solicitudes, estados, avisos de mandato) | 4 · Portal del propietario (externo, limitado) | A1 | — |
| MX-SCR-402 | Nueva solicitud de publicación — asistente por pasos (datos, ubicación con pin, características, medios, documentos privados, mandato y vigencia, revisión y envío) | 4 · Portal del propietario (externo, limitado) | A1 | — |
| MX-SCR-403 | Detalle de solicitud (estado, historial, observaciones del moderador, responder) | 4 · Portal del propietario (externo, limitado) | A1 | — |
| MX-SCR-404 | Mis propiedades publicadas (estado, vigencia del mandato, desempeño básico) | 4 · Portal del propietario (externo, limitado) | A1|OC | — |
| MX-SCR-405 | Renovar mandato / mandato por vencer | 4 · Portal del propietario (externo, limitado) | A1 | — |
| MX-SCR-406 | Documentos privados | 4 · Portal del propietario (externo, limitado) | A1 | — |
| MX-SCR-407 | Perfil del propietario | 4 · Portal del propietario (externo, limitado) | A1 | — |
| MX-SCR-501 | Dashboard del asesor (leads asignados, visitas del día, pendientes) | 5 · Asesor / agente / Concierge (backoffice con rol asesor) | A1 | — |
| MX-SCR-502 | Agenda de visitas (calendario día/semana, confirmar, reprogramar) | 5 · Asesor / agente / Concierge (backoffice con rol asesor) | A1 | — |
| MX-SCR-503 | Bandeja de leads asignados (solo lectura del estado de sincronización) | 5 · Asesor / agente / Concierge (backoffice con rol asesor) | A1 | — |
| MX-SCR-504 | Bandeja de mensajes del Concierge | 5 · Asesor / agente / Concierge (backoffice con rol asesor) | OC | — |
| MX-SCR-505 | Perfil público del asesor/Concierge | 5 · Asesor / agente / Concierge (backoffice con rol asesor) | OC | — |
| MX-SCR-601 | Dashboard (KPIs: propiedades publicadas, en borrador, solicitudes pendientes, leads 7 días, errores de sincronización) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-602 | Propiedades · lista (DataTable con filtros, estado, idioma completado, acciones masivas) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-603 | Propiedad · crear/editar (pestañas: General, Precio y operación, Ubicación con mapa/pin, Características, Amenidades, Medios, Video/360, Planos, Disponibilidad con fecha, Traducciones ES/EN/L3, SEO, Publicación borrador/publicado, Historial) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-604 | Biblioteca de medios (subida múltiple, reordenar, recorte, alt por idioma) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-605 | Disponibilidad y estados (calendario/lista de fechas de disponibilidad, rentada hasta…) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-606 | Catálogo de amenidades (CRUD, icono, categoría, traducciones) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-607 | Zonas (CRUD con polígono/centro en mapa) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-608 | Países y monedas (P-05 países; monedas OC) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-609 | Tipos de propiedad y catálogos (tipos, operaciones, estados) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-610 | Moderación · cola de solicitudes de propietarios | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-611 | Moderación · revisión de solicitud (comparar con datos, documentos privados, aprobar/rechazar/pedir cambios) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-612 | Mandatos (vigencias, por vencer, vencidos → despublicación automática) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-613 | Propietarios (lista y ficha) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-614 | Leads (lista, detalle con nota de contexto, estado de envío a HubSpot) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-615 | Visitas (lista/calendario, asignación a asesor) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-616 | Integración HubSpot · panel de sincronización (cola outbox, errores, reintentar, reintentar todo, registro) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-617 | Integración HubSpot · configuración (estado de conexión app privada, pipeline/etapa, mapeo de propiedades, rotación de token — sin mostrar el token) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-618 | Usuarios internos (lista) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-619 | Usuario · crear/editar (rol, zonas asignadas) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-620 | Roles y permisos (matriz) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-621 | Páginas de contenido (Sobre, FAQ, legales) — editor por bloques multi-idioma | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-622 | Navegación y pie (menús) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-623 | SEO global y redirecciones | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-624 | Idiomas (activar, completitud) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-625 | Configuración general (marca, contacto, WhatsApp, horario, analítica GA4/Search Console) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-626 | Exportación de datos (propiedades, clientes/leads, operaciones → CSV/Excel) — continuidad acordada en contrapropuesta | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-627 | Auditoría (registro de acciones) | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-628 | Privacidad · solicitudes ARCO y consentimientos | 6 · Backoffice / CMS Studio (administrador y editor) | A1 | — |
| MX-SCR-629 | Verificación y MOVE IN SCORE (checklist de verificación, factores) | 6 · Backoffice / CMS Studio (administrador y editor) | OC | — |
| MX-SCR-630 | Concierge · asignación y plantillas de mensajes | 6 · Backoffice / CMS Studio (administrador y editor) | OC | — |
| MX-SCR-701 | Confirmación de interés al interesado | 7 · Correos y notificaciones (vista HTML, 3 idiomas) | A1 | — |
| MX-SCR-702 | Confirmación de visita | 7 · Correos y notificaciones (vista HTML, 3 idiomas) | A1 | — |
| MX-SCR-703 | Aviso interno de nuevo lead | 7 · Correos y notificaciones (vista HTML, 3 idiomas) | A1 | — |
| MX-SCR-704 | Solicitud de propietario recibida / aprobada / rechazada / cambios solicitados | 7 · Correos y notificaciones (vista HTML, 3 idiomas) | A1 | — |
| MX-SCR-705 | Mandato por vencer / vencido | 7 · Correos y notificaciones (vista HTML, 3 idiomas) | A1 | — |
| MX-SCR-706 | Recuperar contraseña / invitación | 7 · Correos y notificaciones (vista HTML, 3 idiomas) | A1 | — |
| MX-SCR-707 | Alerta de búsqueda guardada (OC) | 7 · Correos y notificaciones (vista HTML, 3 idiomas) | OC | — |

## Datos y funcionalidades

`data/propiedades.json` incluye 34 propiedades ficticias de México (MXN) y República Dominicana (USD/DOP). No se calcula tipo de cambio. Países, precio en una o ambas monedas y fuente de conversión siguen pendientes. Imágenes de propiedades: SVG ilustrados propios, sin fotos de terceros.

Favoritos y comparación guardan estado de demostración en `localStorage`. El mapa usa Leaflet, clusters JS por cuadrícula de píxeles, pines de venta/renta/precio, selección/hover/visitado, dibujo poligonal, búsqueda en esta zona y fallback a lista si fallan las teselas. En móvil el bottom sheet tiene tres alturas. Los formularios y acciones de backoffice son demostrativos; no se envían datos y HubSpot no se conecta.

Estados del hub: `normal`, `carga`, `vacio`, `error`, `sinpermiso`, `offline`; URL de estado `?estado=...`. `?lofi=1` activa la visualización sin color ni imágenes.

## Alcance y supuestos

- `A1` = cubierto por Anexo I; `OC` = fuera del Anexo I; `A1|OC` = pantalla incluida con capacidades adicionales pendientes.
- Las capturas son fuente de identidad e intención visual, no del inventario de software. Los 104 IDs salen del inventario maestro de investigación.
- Cada capacidad extra aparece como **Referencia del cliente · fuera del Anexo I · PEN** y requiere confirmación u Orden de Cambio conforme a Cláusula 4.3. No se modifica la cotización.
- M07 «Área de cliente y Concierge» se propone como supuesto, sin precio. PEN incluye cuenta/área de cliente, Concierge/chat, Journey, Score, Select/verificación, inversión/fechas-huéspedes, multi-país/moneda, comparar, dibujo de área, alertas/historial de precios y estadísticas.
- República Dominicana y multi-moneda son solo demostración de la referencia visual. El alcance contratado continúa enfocado en México.
- No se reproducen personas/contactos de las capturas. Roles ficticios genéricos; contactos usan `+52 55 0000 0000` y `concierge@ejemplo.com`.
- `--move-red-text: #D91A1A` es un supuesto para texto pequeño accesible. `#FF3131` queda para acentos/texto grande y elementos gráficos. Montserrat/Inter se declaran con `@font-face` local y fallback; no hay CDN.
- Los patrones del benchmark se traducen en módulos e interacciones; no se copian marcas, textos ni activos.

## Verificación

`python3 tools/check_links.py` verifica enlaces, fragmentos, recursos oficiales, JSON, esquema e igualdad de los IDs con el maestro. Resultado registrado en `tools/check_links.txt`.

## QA final

- Se comprobaron las 112 páginas HTML (hub, guías, referencias, wireframes y 104 pantallas): cada una carga CSS y todas las rutas relativas `href`/`src` apuntan a recursos existentes.
- `tools/check_links.py` revisa enlaces, fragmentos, recursos CSS, importaciones y balance sintáctico de CSS; última ejecución: **0 errores** (`tools/check_links.txt`).
- `assets/css/tokens.css` declara Montserrat 600/700 e Inter 400/500 con los TTF oficiales de `assets/fonts-oficiales/` y `format("truetype")`; `local()` queda como respaldo.
- `?captura=1` oculta elementos transitorios y desactiva animaciones; `?estado=normal|carga|vacio|error|sin-permisos|offline` fija el estado, y `?lofi=1` activa la vista de baja fidelidad.
- El mapa conserva pines y clusters sobre un fondo cartográfico neutro si las teselas OSM fallan; la búsqueda dividida ofrece fallback a resultados de lista.
- Inspección textual: los contactos visibles usan roles y datos de ejemplo (`+52 55 0000 0000`, `contacto@ejemplo.com` o `concierge@ejemplo.com`); no se copiaron nombres o contactos de personas de las referencias.

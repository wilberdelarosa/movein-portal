# MX-DIS-R01 · Diseño de software · Portal inmobiliario MOVE IN (v0.1)

Documento de diseño de software del cliente MOVE IN (código MX). Borrador v0.1 del 2026-12-02 para aprobación humana. Elaborado por Viltrum Tek.

# Ficha del documento

| Campo | Valor |
|---|---|
| Código | MX-DIS-R01 |
| Título | Diseño de software · Portal inmobiliario MOVE IN |
| Versión | v0.1 (borrador para aprobación humana) |
| Fecha | 2026-12-02 (America/Santo_Domingo) |
| Cliente / código | MOVE IN / MX |
| Estado del proyecto | Propuesta aceptada por el cliente; este documento es el primer borrador de diseño posterior a la aceptación |
| Alcance ancla | Alcance acordado con el cliente (códigos P-01 a P-08, H-01, S-01 a S-03, I-01 a I-04, C-01) |
| Negocio | Venta y renta de propiedades terminadas; no hay preventa |
| Elabora | Arquitecto de software y diseñador UI/UX de Viltrum Tek |
| Aprobación | Responsable del proyecto en Viltrum Tek y representante del cliente (roles; pendiente) |

> **Cómo leer este documento.** Cada afirmación de alcance lleva su trazabilidad (código del Anexo I y archivo fuente). Los estados son: **CONFIRMADO** (consta en una fuente), **SUPUESTO** (decisión propuesta por el diseño, sin fuente que la fije) y **PEN** (pendiente; se registra como MX-PEN-NNN y no se resuelve aquí). Los requisitos reutilizan los identificadores del registro; los nuevos se marcan **NUEVO (propuesto en DIS v0.1)**.

> _[Nota comercial omitida en la copia del repositorio.]_

## Fuentes consultadas

| Fuente | Versión o fecha | Uso en este diseño |
|---|---|---|
| Toma de requisitos | v2.3 y v2.4 | Requisitos del portal, módulos y reglas de negocio |
| Especificación ESM | v0.3 | Integración HubSpot y autenticación (MX-PEN-020) |
| Guía de arranque posterior al pago | 2026-12-02 | Orden de entregables y reglas de trabajo |
| Integración HubSpot (nota técnica MX) | 2026-12 | Objetos, deduplicación y estados de sincronización |
| Plan Maestro y Blueprint Viltrum | vigentes | Pila tecnológica propuesta (SUPUESTO) |
| Investigación: inventario maestro de pantallas | 2026-12-02 | 104 pantallas con identificador MX-SCR-GNN |
| Investigación: benchmark de portales | 2026-12-02 | Patrones de UX (ver sección de benchmark) |
| Addendum de referencias del cliente | 2026-12-02 | Marca oficial como sistema de diseño; funciones fuera del Anexo I |
| `referencia-visual-5-pantallas.pdf` | 2026-12-02 | Cinco pantallas de referencia de layout (Drive, carpeta MX, «07 Referencias del cliente») |
| `guia-identidad-paleta-tipografia.pdf` | 2026-12-02 | Colores y tipografías oficiales (misma carpeta) |
| `versiones-logotipo.pdf` | 2026-12-02 | Versiones del logotipo (misma carpeta) |
| `MOVE-IN-redondeado-color.svg`, `-blanco.svg`, `-negro.svg` | 2026-12-02 | Logotipo oficial en tres versiones (misma carpeta) |
| Prototipo HTML | `salida/prototipo/` | Prototipo interactivo y tokens |

## Control de versiones

| Versión | Fecha | Cambio |
|---|---|---|
| v0.1 | 2026-12-02 | Primer borrador. Incorpora la marca oficial, el inventario maestro de 104 pantallas, el benchmark y las funciones de referencia del cliente fuera del Anexo I |

> **Nota de numeración con el prototipo.** El archivo `salida/prototipo/pendientes.yaml` usa MX-PEN-001 a MX-PEN-014 con significados distintos a los de este documento. Para el diseño rige este documento; el mapeo se explica en la sección de pendientes.

# Resumen del alcance

## Alcance contratado (Anexo I)

| Código | Concepto del Anexo I | Módulo de diseño | Qué cubre este diseño |
|---|---|---|---|
| P-01 | Portal público y catálogo | M01 | Inicio, resultados, filtros, páginas de zona |
| P-02 | Ficha de propiedad | M01 | Ficha, galería, tour, formulario de interés, agendar visita |
| P-03 | Mapa interactivo tipo Airbnb | M01 | Mapa con pines de precio, clusters, buscar al mover, lista sincronizada |
| P-04 | App móvil PWA | M01 | Instalable, favoritos locales, sin conexión básica |
| P-05 | CMS Studio | M02 | Propiedades, medios, zonas, países, amenidades, contenido, usuarios |
| P-06 | Multilingüe, 3 idiomas | M01, M02 | Traducciones por entidad; idiomas administrables |
| P-07 | Solicitudes de publicación de propietarios | M04 | Registro, solicitud, moderación, mandato |
| P-08 | SEO técnico y analítica | M01, M02 | Metadatos, datos estructurados, sitemap, GA4 con consentimiento |
| H-01 | Integración HubSpot CRM | M03 | Leads y visitas del portal hacia HubSpot (un solo sentido) |
| S-01 | Diseño y adaptación de marca | Sistema de diseño | Tokens, componentes y pantallas con la marca oficial |
| S-02 | Implementación y DevOps | M05 | Despliegue, entornos, respaldos |
| S-03 | Puesta en marcha y capacitación | M05 | Capacitación y entrega |
| I-01 | Servidor de alojamiento web, 12 meses | M05 | Infraestructura |
| I-02 | Dominio .com, 1 año | M05 | Dominio |
| I-03 | Respaldo diario automático, 12 meses | M05 | Respaldos |
| I-04 | SSL y monitoreo | M05 | Certificados y monitoreo |
| C-01 | Supervisión del primer año | M05 | Soporte del primer año |

> **PEN-001.** Hay dos versiones del alcance comercial con diferencias en idiomas y fase de HubSpot. Este diseño sigue el alcance base y no resuelve la contradicción; queda pendiente de decisión humana.

## Fuera de alcance 

- Preventa y proyectos en construcción.
- Pasarela de pagos y reservas con cobro.
- Aplicaciones nativas en tiendas (la app es una PWA).
- Sincronización de HubSpot hacia el portal (la integración es de un solo sentido).
- Funciones de referencia del cliente descritas en la siguiente sección.

## Funciones de referencia del cliente fuera del Anexo I

_[Párrafo de contexto comercial omitido en la copia del repositorio.]_

> _[Nota comercial omitida en la copia del repositorio.]_

| Función | Requisito NUEVO | Pendiente | Pantallas principales |
|---|---|---|---|
| Área de cliente con cuenta | MX-RF-M07-001 a 003, 006 a 009 | MX-PEN-045 | 202, 301, 306, 310 a 313 |
| Colecciones | MX-RF-M07-004 | MX-PEN-046 | 303, 304 |
| Búsquedas guardadas y alertas | MX-RF-M07-005 | MX-PEN-047 | 305, 707 |
| Comparar propiedades | MX-RF-M07-013 | MX-PEN-048 | 115 |
| Concierge y mensajería | MX-RF-M07-010, 011, 014, 015 | MX-PEN-049 | 308, 309, 504, 505, 630 |
| Mi Journey | MX-RF-M07-012 | MX-PEN-050 | 307 |
| MOVE IN Score y Select | MX-RF-M01-037, 038 | MX-PEN-051 | 127, 629 |
| Verificación de propiedad | MX-RF-M01-039, MX-RF-M02-017 | MX-PEN-052 | 127, 629 |
| Modo Inversionista | MX-RF-M01-040 | MX-PEN-053 | 126 |
| Fechas y Huéspedes (choca con renta de largo plazo) | MX-RF-M01-042 | MX-PEN-054 | 102 |
| Dibujar área en el mapa | MX-RF-M01-041 | MX-PEN-055 | 102 |
| Multi-país (República Dominicana) y multi-moneda MXN, USD y DOP | MX-RF-M01-043, 044 | MX-PEN-056, 057 | 009, 118, 608 |

Las fuentes de las que se derivan están en la tabla de requisitos. El módulo **M07 «Área de cliente y Concierge»** es un SUPUESTO de este diseño para agrupar estas funciones.

## Hitos

_[Párrafo de contexto comercial omitido en la copia del repositorio.]_

## Soporte citado en el borrador

Atención de lunes a viernes. Portal caído: respuesta en hasta 4 horas hábiles. Leads que no llegan: 1 día hábil. Error menor: 3 días hábiles. Estos tiempos se citan del borrador; no se agrega ningún otro nivel de servicio.

## Roles

| Rol | Descripción |
|---|---|
| Visitante anónimo | Navega, busca, guarda favoritos locales y envía formularios |
| Interesado registrado | Cuenta de cliente (OC, MX-PEN-017 y 045) |
| Propietario externo | Solicita publicar propiedades (P-07) |
| Asesor | Atiende leads y visitas asignados |
| Editor de contenido | Gestiona propiedades y contenido en el CMS |
| Administrador | Gestiona usuarios, moderación, integraciones y configuración |
| Soporte Viltrum | Operación técnica durante el primer año (C-01) |
| Sistema y HubSpot | Procesos automáticos y CRM |

# Proceso de diseño

El diseño se hizo en ocho pasos. Cada paso indica qué se hizo, qué se entrega, con qué herramienta y dónde está el resultado.

> **Herramientas.** Penpot autoalojado en el VPS de Viltrum Tek, accesible solo por 127.0.0.1. Para abrirlo se crea un túnel SSH: `ssh -N -L 9001:127.0.0.1:9001 vt-vps` y luego se visita http://localhost:9001. El archivo se llama «MOVE IN · Sistema de diseño y pantallas v0.1» y está en el proyecto «MOVE IN · MX-DIS-R01». La credencial del administrador está en un archivo accesible solo para root en el VPS y no se reproduce en este documento. El prototipo HTML está en `/workspace/viltrum/movein/prototipo/` (copia de trabajo en `salida/prototipo/`).

| Paso | Qué se hizo | Entregable | Herramienta | Dónde está |
|---|---|---|---|---|
| 1. Investigación y benchmark | Revisión de seis portales y de las referencias del cliente; extracción de patrones sin copiar activos | Sección «Investigación y benchmark» | Navegador, curl, lectura de PDF | Este documento; `fuentes/investigacion/benchmark-portales_2026-12-02.md` |
| 2. Arquitectura de información y sitemap | Inventario de 104 pantallas en 8 grupos y mapa del sitio | Inventario maestro y sitemap | Markdown, Mermaid | Sección «Arquitectura de información»; `salida/inventario-pantallas.yaml` |
| 3. Flujos | Nueve flujos de usuario y de sistema | Diagramas de flujo y de estados | Mermaid | Sección «Flujos» |
| 4. Wireframes lo-fi | Esquemas en baja fidelidad de las pantallas clave | 14 wireframes | Penpot y prototipo HTML con `?lofi=1` | Carpeta `wireframes/`; Penpot, página «Wireframes»; `salida/prototipo/wireframes.html` |
| 5. Sistema de diseño y UI kit | Tokens, escala tipográfica, componentes con variantes y estados, página de identidad | Tokens, guía de estilo | Penpot, JSON y CSS de tokens | Sección «Sistema de diseño»; `salida/tokens.json`, `salida/tokens.css`; Penpot |
| 6. Mockups hi-fi escritorio y móvil | Pantallas en alta fidelidad con la marca oficial | Mockups por pantalla | Penpot y prototipo HTML | Carpeta `mockups/`; Penpot, página «Pantallas» |
| 7. Prototipo interactivo | 104 pantallas HTML navegables con estados y datos ficticios | Prototipo | HTML, CSS con tokens y JavaScript simple | `salida/prototipo/index.html` |
| 8. Handoff | Mapeo de tokens a Tailwind y a shadcn/ui, especificación por pantalla y trazabilidad | Especificación para desarrollo | Markdown, `tokens/tailwind.config.js` | Anexos del documento; `salida/prototipo/handoff.html`; `salida/prototipo/tokens/tailwind.config.js` |

## Paso 1. Investigación y benchmark

Se leyeron las fuentes contractuales y comerciales, las referencias oficiales del cliente (cinco pantallas, guía de identidad y versiones del logotipo) y seis portales de referencia. El detalle y el grado de verificación están en la sección de benchmark.

## Paso 2. Arquitectura de información y sitemap

Se tomó el inventario maestro de pantallas como fuente de identificadores y se agregó el detalle por pantalla: propósito, componentes, datos, acciones, estados, requisitos y comportamiento responsivo. El sitemap está en la sección de arquitectura de información.

## Paso 3. Flujos

Los flujos cubren búsqueda hasta lead, agendar visita, solicitud de propietario, publicación del CMS, disponibilidad, cambio de idioma, sincronización con HubSpot, alta de asesor y exportación.

## Paso 4. Wireframes lo-fi

Los wireframes de baja fidelidad validan estructura y jerarquía antes del color. Las 14 pantallas elegidas cubren el mapa, la ficha, la solicitud del propietario, la moderación, el panel de HubSpot y tres pantallas de referencia del cliente.

![MX-SCR-102 · Explorar en el mapa · wireframe](wireframes/MX-SCR-102-lofi.png)
![MX-SCR-103 · Resultados: lista y mapa divididos · wireframe](wireframes/MX-SCR-103-lofi.png)
![MX-SCR-104 · Resultados en móvil: mapa con bottom sheet · wireframe](wireframes/MX-SCR-104-lofi.png)
![MX-SCR-107 · Ficha de propiedad (escritorio) · wireframe](wireframes/MX-SCR-107-lofi.png)
![MX-SCR-108 · Ficha de propiedad (móvil) · wireframe](wireframes/MX-SCR-108-lofi.png)
![MX-SCR-113 · Agendar visita · wireframe](wireframes/MX-SCR-113-lofi.png)
![MX-SCR-115 · Comparar propiedades · wireframe](wireframes/MX-SCR-115-lofi.png)
![MX-SCR-302 · Propiedades guardadas · wireframe](wireframes/MX-SCR-302-lofi.png)
![MX-SCR-307 · Mi Journey · wireframe](wireframes/MX-SCR-307-lofi.png)
![MX-SCR-308 · Mensajes con Concierge · wireframe](wireframes/MX-SCR-308-lofi.png)
![MX-SCR-402 · Nueva solicitud de publicación · wireframe](wireframes/MX-SCR-402-lofi.png)
![MX-SCR-603 · Propiedad: crear y editar · wireframe](wireframes/MX-SCR-603-lofi.png)
![MX-SCR-611 · Moderación: revisión de solicitud · wireframe](wireframes/MX-SCR-611-lofi.png)
![MX-SCR-616 · HubSpot: panel de sincronización · wireframe](wireframes/MX-SCR-616-lofi.png)

## Paso 5. Sistema de diseño y UI kit

El sistema de diseño es la marca oficial de MOVE IN (ver la sección «Sistema de diseño y guía de estilo»). En Penpot se organizó en siete páginas.

![Penpot · Identidad de marca](penpot/penpot-01-marca.png)
![Penpot · Fundamentos: color, tipografía, espaciado](penpot/penpot-02-fundamentos.png)
![Penpot · Átomos](penpot/penpot-03-atomos.png)
![Penpot · Moléculas](penpot/penpot-04-moleculas.png)
![Penpot · Organismos](penpot/penpot-05-organismos.png)
![Penpot · Wireframes](penpot/penpot-06-wireframes.png)
![Penpot · Pantallas](penpot/penpot-07-pantallas.png)

## Paso 6. Mockups hi-fi escritorio y móvil

Las pantallas clave aparecen con su imagen en la sección donde se describen. La galería completa de las 104 pantallas está en el Anexo C.

## Paso 7. Prototipo interactivo

El prototipo HTML incluye 104 pantallas de inventario más páginas de guía (componentes, fundamentos, flujos, patrones, wireframes, handoff y referencias). Permite ver estados con el parámetro `?estado=`, la variante de baja fidelidad con `?lofi=1`, favoritos y comparación en el almacenamiento local, y datos ficticios de 34 propiedades en MXN, USD y DOP. La revisión de enlaces se hace con `tools/check_links.py`.

## Paso 8. Handoff

El handoff entrega tokens (JSON y CSS), el mapeo a Tailwind y a shadcn/ui, el detalle por pantalla del Anexo A y la matriz de trazabilidad del Anexo B.

> **Límite de verificación.** Los PNG de wireframes, mockups y Penpot los genera y revisa el equipo de diseño; este borrador de texto no los verifica. Las rutas de imagen se mantienen estables.

# Investigación y benchmark

## Método y límites

Se revisaron páginas públicas el 2026-12-02 desde el entorno de Viltrum Tek. Solo se extraen patrones de interacción y módulos; no se copian textos, marcas, imágenes ni código.

> **Verificado hoy:** quisqueyahome.com, Inmuebles24, Lamudi y Airbnb (HTML público de la búsqueda). **No verificado hoy (conocimiento general del producto):** Zillow (solo se leyó el título) e Idealista (respondió 403 y bloquea la lectura automática). Los patrones de estos dos son orientativos.

## Hallazgos por portal

| Portal | Estado de verificación | Patrones que se toman |
|---|---|---|
| quisqueyahome.com | Verificado hoy | Páginas de zona como landing SEO; ubicación con calidad declarada (confirmada, aproximada, referencia de zona); avisos honestos; fallback a lista si el mapa no responde; bilingüe por ruta |
| Inmuebles24 | Verificado hoy | Contador de resultados en el título; mantenimiento aparte del precio; amenidades como etiquetas; niveles de destaque; bloques SEO por barrio |
| Lamudi | Verificado hoy | Precio en la moneda del anuncio; bajada de precio con precio anterior; estadísticas de mercado como contenido SEO |
| Airbnb | Verificado hoy (HTML público de búsqueda) | Lista y mapa con conmutador en móvil; pines con precio; buscar al mover el mapa; chips y modal de filtros con contador; distintivo de calidad; favoritos y colecciones; panel sticky en la ficha |
| Zillow | No verificado (solo título) | Búsquedas guardadas con alertas; dibujar área; comparar; historial de precio |
| Idealista | No verificado (403) | Alertas por correo; dibujar zona; filtros avanzados; comparar |

## Qué decisiones de diseño se derivan

| Patrón | Decisión en MOVE IN | Alcance |
|---|---|---|
| Lista y mapa divididos, conmutador móvil | MX-SCR-103 y 104 | Anexo I (P-03) |
| Pines con precio y clusters | MX-SCR-102, componente «Pin de precio» | Anexo I (P-03) |
| Fallback a lista si el mapa falla | MX-RF-M01-048 | AJUSTE; MX-PEN-006 (proveedor de teselas) |
| Página de zona como landing SEO | MX-SCR-117 | Anexo I (P-05, P-08) |
| Calidad de ubicación declarada | Campo `precision_ubicacion` (exacta o aproximada) en la propiedad | SUPUESTO; MX-PEN-035 |
| Búsquedas guardadas y alertas | MX-SCR-305 | OC, MX-PEN-047 |
| Dibujar área, comparar | MX-SCR-102 y 115 | OC, MX-PEN-055 y 048 |
| Bajada de precio y estadísticas de mercado | MX-RF-M01-045 y 046 | OC, MX-PEN-058 |
| Multi-moneda | MX-SCR-009 | OC, MX-PEN-056 y 057 |
| Calculadora de pago | No se diseña en V1 | PEN |

## Referencias del cliente

Las cinco pantallas oficiales (mapa, ficha, propiedades guardadas, Mi Journey y mensajes) fijan el layout. Lo que excede el Anexo I se diseña igualmente y se marca como fuera de alcance. No se reproducen nombres, teléfonos ni correos de las imágenes; se usan roles y datos ficticios.

# Actores, permisos y arquitectura de información

## Matriz de permisos (propuesta)

C = crear, L = leer, E = editar, B = borrar lógico, A = aprobar. «Propios» significa solo los datos del propio usuario. La matriz es un SUPUESTO pendiente de MX-PEN-025.

| Entidad o función | Visitante | Interesado registrado (OC) | Propietario | Asesor | Editor | Administrador |
|---|---|---|---|---|---|---|
| Propiedades publicadas | L | L | L | L | C L E B | C L E B A |
| Propiedades en borrador | — | — | — | L asignadas | C L E | C L E B |
| Solicitudes de publicación | — | — | C L E propias | L | L | L A |
| Documentos privados | — | — | C L propios | — | — | L |
| Leads | C | C | C | L asignados | — | L E |
| Visitas | C | C L propias | — | L E asignadas | — | L E |
| Medios, zonas, amenidades | L | L | L | L | C L E B | C L E B |
| Usuarios y roles | — | L propios | L propios | L propios | — | C L E B |
| Integración HubSpot | — | — | — | L estado | — | L E |
| Auditoría y exportaciones | — | — | — | — | — | L |
| Solicitudes ARCO | C | C | C | — | — | L E |

## Sitemap

```mermaid
flowchart TD
  A["Inicio"] --> B["Buscar y mapa"]
  A --> C["Zonas"]
  A --> D["Publica tu propiedad"]
  A --> E["Nosotros y contacto"]
  B --> F["Ficha de propiedad"]
  F --> G["Formulario de interes"]
  F --> H["Agendar visita"]
  F --> I["Galeria y tour"]
  A --> J["Favoritos locales"]
  A --> K["Legales y ARCO"]
  A --> L["Acceso"]
  L --> M["Portal del propietario"]
  L --> N["Backoffice y CMS"]
  L --> O["Area de cliente OC"]
  O --> P["Guardadas y colecciones OC"]
  O --> Q["Journey OC"]
  O --> R["Mensajes con Concierge OC"]
  N --> S["Propiedades y medios"]
  N --> T["Moderacion y mandatos"]
  N --> U["Leads y HubSpot"]
  N --> V["Usuarios y configuracion"]
```

## Grupos del inventario

| Grupo | Pantallas | Contenido |
|---|---|---|
| 0 Sistema | 001 a 009 | Splash, skeletons, errores, sin conexión, mantenimiento, instalación PWA, cookies, selector de idioma |
| 1 Público | 101 a 127 | Inicio, mapa, resultados, ficha, formularios, zonas, legales y funciones de referencia |
| 2 Autenticación | 201 a 206 | Acceso, registro (OC), recuperación, 2FA, invitación |
| 3 Área de cliente (OC) | 301 a 313 | Cuenta, guardadas, colecciones, Journey, mensajes, documentos, configuración |
| 4 Propietario | 401 a 407 | Dashboard, solicitudes, mandatos, documentos |
| 5 Asesor y Concierge | 501 a 505 | Leads, agenda, mensajes (OC), perfil público (OC) |
| 6 Backoffice y CMS | 601 a 630 | CMS completo, moderación, HubSpot, usuarios, privacidad, auditoría |
| 7 Correos | 701 a 707 | Plantillas de correo |

El detalle de las 104 pantallas está en el Anexo A.

# Lineamientos de experiencia de usuario

## Búsqueda y mapa

- **Escritorio:** lista (40 %) y mapa (60 %) divididos, con resaltado cruzado entre tarjeta y pin. Los filtros viven en la URL para poder compartirse (MX-RF-M01-012).
- **Móvil:** el mapa es la vista principal y una hoja inferior arrastrable tiene tres alturas (mínima, media y completa). Un conmutador alterna entre mapa y lista.
- **Buscar al mover el mapa:** aparece el botón «Buscar en esta zona»; no se recarga automáticamente al desplazar para evitar saltos (SUPUESTO).
- **Clusters y pines de precio:** los clusters muestran el conteo y se expanden al acercar; el pin muestra el precio con la moneda y cambia de estado al pasar el cursor, enfocar o seleccionar.
- **Si el mapa no carga:** se muestra la lista con un aviso (MX-RF-M01-048).

## Ficha de propiedad

Galería en mosaico, pestañas (Descripción, Características, Ubicación, Amenidades, Planos, Tour virtual, Documentos públicos, Vecindario) y una columna derecha fija con precio, Agendar visita, WhatsApp y formulario. En móvil la columna pasa a una barra inferior fija. La verificación y el score son OC.

## Reglas generales

- **Operación venta y renta:** el precio muestra la operación; en renta se aclara la periodicidad. Los campos que no aplican a una operación no aparecen vacíos.
- **Idioma:** el selector está en el encabezado y en el pie; el idioma vive en la URL; si falta una traducción se muestra el idioma por defecto con un aviso (SUPUESTO).
- **PWA:** instalable; los favoritos y las fichas visitadas funcionan sin conexión.
- **Formularios:** etiquetas persistentes, errores junto al campo, consentimiento no premarcado y objetivos táctiles de 44 px.
- **Microinteracciones:** duraciones cortas (150 a 250 ms) y se reducen con `prefers-reduced-motion`.
- **Accesibilidad:** objetivo WCAG 2.2 nivel AA (MX-RNF-008): foco visible, contraste, navegación por teclado, textos alternativos por idioma y anuncios con `aria-live` en resultados y folios.

> **Contraste y rojo de marca.** El rojo #FF3131 sobre blanco tiene una relación de 3.66:1; solo se usa en texto grande (18.66 px en negrita o más) y elementos gráficos. Para texto rojo pequeño se propone #D91A1A (5.11:1 sobre blanco), **SUPUESTO** (MX-PEN-062).

> **Riesgo RSK-012.** El borde de campos de formulario #D8D8D8 tiene 1.43:1 sobre blanco y no cumple el mínimo de 3:1 para componentes de interfaz. Se mantiene el valor del prototipo y se propone oscurecerlo.

# Sistema de diseño y guía de estilo

> **La marca oficial es el sistema de diseño.** Las referencias oficiales del cliente (2026-12-02) prevalecen sobre cualquier propuesta neutra o dirección «estilo Airbnb» genérica. La fuente de verdad de los tokens es `salida/prototipo/tokens/tokens.json` y `salida/prototipo/assets/css/tokens.css`; `salida/tokens.json` y `salida/tokens.css` son copias alineadas. No se inventan otros valores.

## Identidad de marca

| Elemento | Valor | Estado |
|---|---|---|
| Rojo MOVE IN | #FF3131 («in» y acentos); el pin del arte final usa #FF3232 | CONFIRMADO (guía de identidad) |
| Negro | #000000 («move» y textos) | CONFIRMADO |
| Blanco | #FFFFFF (fondos y versión en negativo) | CONFIRMADO |
| Rojo accesible para texto pequeño | #D91A1A | SUPUESTO, MX-PEN-062 |
| Tipografía de titulares | Montserrat Bold 700 y Semibold 600 (en web: H1 Bold, H2 Semibold) | CONFIRMADO |
| Tipografía de texto | Inter Regular 400 y Medium 500 (texto desde 16 px; botones Inter Medium) | CONFIRMADO |
| Logotipo | «movein» con pin sobre la i, SVG en color, blanco y negro; se usa tal cual | CONFIRMADO |

Reglas de marca: negro sobre blanco para textos pequeños; el rojo se reserva para acentos; logotipo blanco sobre fondos oscuros.

## Tokens de color

| Token | Valor | Uso |
|---|---|---|
| `--background` / `--foreground` | #FFFFFF / #000000 | Fondo y texto |
| `--primary` | #000000 | Botón principal |
| `--accent` / `move-red` | #FF3131 | Acentos, íconos, subrayado de tabs, barras de score |
| `--pin` | #FF3232 | Pin del arte final |
| `--move-red-text` / `--destructive` / `--ring` | #D91A1A | Texto rojo pequeño, errores, anillo de foco |
| `--move-pink` | #FFF0F0 | Fondo del ítem activo y de burbujas salientes |
| `--muted-foreground` | #5E5E5E | Texto secundario |
| `--border` | #E7E7E7 | Divisores decorativos |
| `--input` | #D8D8D8 | Borde de campos (ver RSK-012) |
| `--venta` / `--renta` | #000000 / #555555 | Distintivo de operación |
| `--success` / `--warning` / `--info` | #236849 / #8C5C15 / #365E7A | Estados |

### Contraste calculado

| Par | Relación | Uso permitido |
|---|---|---|
| #FF3131 sobre blanco | 3.66:1 | Solo texto grande (18.66 px en negrita o más) y elementos gráficos |
| #D91A1A sobre blanco | 5.11:1 | Texto de cualquier tamaño |
| #D91A1A sobre #FFF0F0 | 4.61:1 | Texto de cualquier tamaño |
| Negro sobre #FF3131 | 5.74:1 | Texto sobre botones rojos |
| #D8D8D8 sobre blanco (borde de campo) | 1.43:1 | No cumple 3:1 para componentes de interfaz; RSK-012 |
| #E7E7E7 sobre blanco (divisor) | 1.24:1 | Solo decorativo |

## Tipografía

> La asignación de tamaños a cada estilo es un **SUPUESTO** de este diseño; los tamaños existen en los tokens y la regla de pesos viene de la guía de identidad.

| Estilo | Familia y peso | Tamaño |
|---|---|---|
| H1 | Montserrat 700 | 2rem (3xl) |
| H2 | Montserrat 600 | 1.5rem (2xl) |
| H3 | Montserrat 600 | 1.25rem (xl) |
| Texto destacado | Inter 500 | 1.125rem (lg) |
| Cuerpo | Inter 400 | 1rem (base) |
| Datos y fichas | Inter 400 y 500 | 0.875rem (sm) |
| Etiquetas y notas | Inter 400 | 0.75rem (xs) |
| Botones | Inter 500 | 0.875rem a 1rem |

Las tipografías se sirven localmente desde `assets/fonts-oficiales/` con `font-display: swap` y subconjunto latino (MX-RNF-018); no se usa CDN.

## Espaciado, radios, sombras, capas y puntos de quiebre

| Grupo | Valores |
|---|---|
| Espaciado (rejilla de 4 y 8) | 1 = 0.25rem, 2 = 0.5rem, 3 = 0.75rem, 4 = 1rem, 5 = 1.25rem, 6 = 1.5rem, 8 = 2rem, 10 = 2.5rem, 12 = 3rem |
| Radio | 0.7rem para tarjetas, campos y botones; completo para píldoras y botones circulares |
| Sombras | sm `0 2px 8px #0000000d`; md `0 8px 26px #00000018`; lg `0 18px 50px #00000025` |
| Capas (z-index) | sticky 20, popover 40, overlay 60, toast 80 |
| Puntos de quiebre de CSS | sm 640, md 768, lg 1024, xl 1280 |
| Anchos de diseño | móvil 390, tablet 834, escritorio 1440 |

Rejilla (SUPUESTO): 12 columnas en escritorio, 8 en tablet y 4 en móvil, sobre la escala de espaciado. Íconos (SUPUESTO): Lucide, trazo 1.5.

## Movimiento

Transiciones de 150 a 250 ms con curva suave; el splash y los skeletons se reducen o se detienen con `prefers-reduced-motion`. No hay animaciones que bloqueen la interacción.

## Pipeline de tokens

```mermaid
flowchart LR
  A["tokens.json (W3C)"] --> B["tokens.css (variables CSS)"]
  A --> C["tailwind.config.js (preset)"]
  B --> D["Tema shadcn/ui"]
  C --> D
  D --> E["Componentes en apps/web y apps/admin"]
```

## Mapeo a shadcn/ui

Las variables `--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring` y `--radius` siguen la convención de shadcn/ui, por lo que los componentes heredan la marca sin cambiar su código. Las variables propias (`--move-red`, `--move-red-text`, `--move-pink`, `--pin`, `--venta`, `--renta`) se exponen en el preset de Tailwind.

## Estados de interacción: definición común

| Estado | Regla visual |
|---|---|
| default | Reposo, según la variante |
| hover | Fondo o borde más marcado; nunca solo por color |
| focus-visible | Anillo de 2 px en #D91A1A (SUPUESTO); siempre visible con teclado |
| active | Presión: oscurece un nivel y reduce 1 px de elevación |
| disabled | 50 % de opacidad, sin eventos, con `aria-disabled` |
| loading | Spinner o skeleton; el control no se puede volver a enviar |
| error | Borde y texto en #D91A1A, ícono y mensaje junto al campo |
| success | Ícono de verificación y texto en #236849 |

«n/a» en las matrices significa que el estado no aplica al componente.

# Catálogo de componentes

Cada componente interactivo se documenta con sus variantes, su equivalente en shadcn/ui y su matriz de estados. Orden: átomos, moléculas y organismos.

## Átomos


**Variantes y equivalente en shadcn/ui**

| Componente | Variantes | shadcn/ui o equivalente | Notas |
|---|---|---|---|
| Button | primario (negro), secundario (contorno), acento (rojo, solo texto grande), fantasma, destructivo, icono; tamaños sm, md, lg | Button | Inter Medium; foco con anillo rojo accesible; carga reemplaza el texto por Spinner |
| IconButton | con etiqueta accesible obligatoria; circular (buscar, enviar) | Button size=icon | — |
| Link | en línea, de navegación, con subrayado | a / Next Link | Rojo accesible #D91A1A en texto pequeño |
| Input | texto, correo, teléfono E.164, número, contraseña con mostrar | Input | — |
| Textarea | con contador | Textarea | — |
| Select | nativo en móvil; Radix en escritorio | Select | — |
| Checkbox | simple; de consentimiento (nunca premarcado) | Checkbox | — |
| RadioGroup | vertical, horizontal, tarjetas | RadioGroup | — |
| Switch | con etiqueta | Switch | — |
| Slider | simple y de rango (precio con histograma) | Slider | — |
| Badge | estado, operación (venta negro, renta gris), NUEVO, MOVE IN SELECT (OC) | Badge | No interactivo; el color nunca es el único portador de significado |
| Chip de filtro | inactivo, activo, con contador, oscuro «Inversionista» (OC) | Toggle / Badge | — |
| Avatar | imagen, iniciales | Avatar | Sin foto de personas reales en el kit |
| Icono | Lucide, 16 / 20 / 24 px, trazo 1.5 | lucide-react | — |
| Spinner y Progress | indeterminado, determinado | Progress | — |
| Skeleton | línea, bloque, tarjeta, tabla | Skeleton | — |
| Tooltip | arriba, abajo | Tooltip | Nunca contiene información esencial |
| Logotipo | color, blanco, negro (SVG oficial) | Imagen SVG | Usar tal cual; área de respeto y tamaño mínimo según la guía del cliente |

**Matriz de estados (parte 1)**

| Componente | default | hover | focus-visible | active |
|---|---|---|---|---|
| Button | sí | sí | sí | sí |
| IconButton | sí | sí | sí | sí |
| Link | sí | sí | sí | sí |
| Input | sí | sí | sí | n/a |
| Textarea | sí | sí | sí | n/a |
| Select | sí | sí | sí | n/a |
| Checkbox | sí | sí | sí | sí |
| RadioGroup | sí | sí | sí | sí |
| Switch | sí | sí | sí | sí |
| Slider | sí | sí | sí | sí |
| Badge | sí | n/a | n/a | n/a |
| Chip de filtro | sí | sí | sí | sí |
| Avatar | sí | n/a | n/a | n/a |
| Icono | sí | n/a | n/a | n/a |
| Spinner y Progress | sí | n/a | n/a | n/a |
| Skeleton | sí | n/a | n/a | n/a |
| Tooltip | sí | sí | sí | n/a |
| Logotipo | sí | n/a | n/a | n/a |

**Matriz de estados (parte 2)**

| Componente | disabled | loading | error | success |
|---|---|---|---|---|
| Button | sí | sí | n/a | n/a |
| IconButton | sí | sí | n/a | n/a |
| Link | n/a | n/a | n/a | n/a |
| Input | sí | sí | sí | sí |
| Textarea | sí | n/a | sí | sí |
| Select | sí | sí | sí | sí |
| Checkbox | sí | n/a | sí | n/a |
| RadioGroup | sí | n/a | sí | n/a |
| Switch | sí | n/a | n/a | n/a |
| Slider | sí | n/a | n/a | n/a |
| Badge | n/a | n/a | n/a | n/a |
| Chip de filtro | sí | n/a | n/a | n/a |
| Avatar | n/a | n/a | n/a | n/a |
| Icono | n/a | n/a | n/a | n/a |
| Spinner y Progress | n/a | sí | n/a | n/a |
| Skeleton | n/a | sí | n/a | n/a |
| Tooltip | n/a | n/a | n/a | n/a |
| Logotipo | n/a | n/a | n/a | n/a |

## Moléculas


**Variantes y equivalente en shadcn/ui**

| Componente | Variantes | shadcn/ui o equivalente | Notas |
|---|---|---|---|
| Campo de formulario | etiqueta, ayuda, error, contador | Form / FormField | — |
| Buscador píldora | inicio (A1), mapa con Fechas y Huéspedes (OC) | Command + Popover | — |
| Barra de chips de filtro | desplazable en horizontal | ToggleGroup | — |
| Control de rango de precio | con histograma y campos mínimo y máximo | Slider + Input | — |
| Tarjeta de propiedad | cuadrícula, lista, compacta (mapa), carrusel; con favorito, menú y score (OC) | Card | — |
| Pin de precio | normal, hover, seleccionado, visitado, sin disponibilidad; con moneda | Marcador Leaflet (divIcon) | Etiqueta blanca con precio; seleccionado negro con texto blanco; no depende solo del color |
| Cluster | pequeño, medio, grande; hover | Marcador Leaflet (markercluster) | Muestra el conteo; se expande al acercar |
| Controles de mapa | acercar, alejar, ubicarme, dibujar área (OC) | Button group | — |
| Conmutador Mapa/Lista | móvil | ToggleGroup | — |
| Conmutador cuadrícula/lista | sobre resultados y guardadas | ToggleGroup | — |
| Tabs | subrayado rojo en el activo; desplazables en móvil | Tabs | — |
| Breadcrumb | con colapso en móvil | Breadcrumb | — |
| Paginación y «Cargar más» | paginada, por bloques | Pagination / Button | — |
| Alert y Toast | info, éxito, advertencia, error | Alert / Sonner | Anuncio con aria-live |
| EmptyState | sin resultados, sin conexión, sin permisos, error | Componente propio | — |
| Calendario y franjas | fecha, franja, rango de disponibilidad | Calendar | Solapes de disponibilidad se validan en servidor |
| Uploader | arrastrar y soltar, múltiple, con progreso | Input file + Progress | — |
| Selector de idioma, país y moneda | compacto en encabezado y modal | Select / Dialog | — |
| Burbuja de chat (OC) | entrante, saliente, con tarjeta de propiedad | Componente propio | — |
| Paso de Journey (OC) | completado, en progreso, pendiente | Componente propio | — |

**Matriz de estados (parte 1)**

| Componente | default | hover | focus-visible | active |
|---|---|---|---|---|
| Campo de formulario | sí | sí | sí | n/a |
| Buscador píldora | sí | sí | sí | sí |
| Barra de chips de filtro | sí | sí | sí | sí |
| Control de rango de precio | sí | sí | sí | n/a |
| Tarjeta de propiedad | sí | sí | sí | sí |
| Pin de precio | sí | sí | sí | sí |
| Cluster | sí | sí | sí | sí |
| Controles de mapa | sí | sí | sí | sí |
| Conmutador Mapa/Lista | sí | sí | sí | sí |
| Conmutador cuadrícula/lista | sí | sí | sí | sí |
| Tabs | sí | sí | sí | sí |
| Breadcrumb | sí | sí | sí | n/a |
| Paginación y «Cargar más» | sí | sí | sí | sí |
| Alert y Toast | sí | sí | sí | n/a |
| EmptyState | sí | n/a | n/a | n/a |
| Calendario y franjas | sí | sí | sí | sí |
| Uploader | sí | sí | sí | sí |
| Selector de idioma, país y moneda | sí | sí | sí | sí |
| Burbuja de chat (OC) | sí | n/a | n/a | n/a |
| Paso de Journey (OC) | sí | sí | sí | n/a |

**Matriz de estados (parte 2)**

| Componente | disabled | loading | error | success |
|---|---|---|---|---|
| Campo de formulario | sí | n/a | sí | sí |
| Buscador píldora | sí | sí | sí | n/a |
| Barra de chips de filtro | sí | n/a | n/a | n/a |
| Control de rango de precio | sí | n/a | sí | sí |
| Tarjeta de propiedad | sí | sí | n/a | n/a |
| Pin de precio | sí | n/a | n/a | n/a |
| Cluster | n/a | n/a | n/a | n/a |
| Controles de mapa | sí | sí | sí | n/a |
| Conmutador Mapa/Lista | sí | n/a | n/a | n/a |
| Conmutador cuadrícula/lista | sí | n/a | n/a | n/a |
| Tabs | sí | n/a | n/a | n/a |
| Breadcrumb | n/a | n/a | n/a | n/a |
| Paginación y «Cargar más» | sí | sí | n/a | n/a |
| Alert y Toast | n/a | n/a | n/a | n/a |
| EmptyState | n/a | n/a | n/a | n/a |
| Calendario y franjas | sí | sí | sí | n/a |
| Uploader | sí | sí | sí | sí |
| Selector de idioma, país y moneda | sí | n/a | n/a | n/a |
| Burbuja de chat (OC) | n/a | sí | sí | n/a |
| Paso de Journey (OC) | n/a | n/a | n/a | n/a |

## Organismos


**Variantes y equivalente en shadcn/ui**

| Componente | Variantes | shadcn/ui o equivalente | Notas |
|---|---|---|---|
| Navbar pública | escritorio flotante; móvil con menú | NavigationMenu + Sheet | Logotipo, Comprar, Rentar, Vender, Publicar propiedad, idioma; Guardadas y Mensajes son OC |
| Footer | con enlaces legales y selector de idioma | Componente propio | — |
| Mapa de resultados | con pines, clusters, controles, leyenda ocultable y dibujo (OC) | Leaflet con abstracción MapLibre | Fallback a lista (MX-RF-M01-048) |
| Bottom sheet de resultados | tres alturas: mínima, media, completa | Drawer (vaul) | Asa propia para no competir con el desplazamiento del mapa |
| Galería y lightbox | mosaico, carrusel, pantalla completa, planos | Carousel + Dialog | — |
| Panel sticky de contacto | escritorio lateral; móvil barra inferior | Card | — |
| Formulario de interés y de visita | pasos, consentimiento | Form + Stepper | Guarda el lead local antes de enviarlo a HubSpot (MX-RN-010) |
| Panel de filtros | modal o sheet con contador de resultados | Dialog / Sheet | — |
| Tabla de datos (CMS) | con orden, filtros, selección y acciones masivas | DataTable (TanStack) | — |
| Formulario de CMS | por pestañas, con barra de acciones fija | Tabs + Form | Bloqueo optimista por versión |
| Sidebar de backoffice y de cliente | colapsable; ítem activo con fondo rosado | Sidebar | — |
| Flujo de moderación | comparación, checklist, decisión | Componente propio | — |
| Panel de sincronización HubSpot | cola, estados, reintento | DataTable + Badge | — |
| Dashboard del asesor y del propietario | KPI, listas, agenda | Card | — |
| Concierge (OC) | lista de conversaciones, chat, perfil | Componente propio | Fuera del Anexo I |
| Verificación (OC) | check, score, checklist | Componente propio | Fuera del Anexo I |
| Splash y skeletons | logotipo con progreso; patrones por vista | Componente propio | — |

**Matriz de estados (parte 1)**

| Componente | default | hover | focus-visible | active |
|---|---|---|---|---|
| Navbar pública | sí | sí | sí | sí |
| Footer | sí | sí | sí | n/a |
| Mapa de resultados | sí | sí | sí | sí |
| Bottom sheet de resultados | sí | sí | sí | sí |
| Galería y lightbox | sí | sí | sí | sí |
| Panel sticky de contacto | sí | sí | sí | sí |
| Formulario de interés y de visita | sí | sí | sí | sí |
| Panel de filtros | sí | sí | sí | sí |
| Tabla de datos (CMS) | sí | sí | sí | sí |
| Formulario de CMS | sí | sí | sí | sí |
| Sidebar de backoffice y de cliente | sí | sí | sí | sí |
| Flujo de moderación | sí | sí | sí | sí |
| Panel de sincronización HubSpot | sí | sí | sí | sí |
| Dashboard del asesor y del propietario | sí | sí | sí | sí |
| Concierge (OC) | sí | sí | sí | sí |
| Verificación (OC) | sí | sí | sí | sí |
| Splash y skeletons | sí | n/a | n/a | n/a |

**Matriz de estados (parte 2)**

| Componente | disabled | loading | error | success |
|---|---|---|---|---|
| Navbar pública | sí | n/a | n/a | n/a |
| Footer | n/a | n/a | n/a | n/a |
| Mapa de resultados | sí | sí | sí | n/a |
| Bottom sheet de resultados | sí | sí | n/a | n/a |
| Galería y lightbox | sí | sí | sí | n/a |
| Panel sticky de contacto | sí | sí | sí | sí |
| Formulario de interés y de visita | sí | sí | sí | sí |
| Panel de filtros | sí | sí | n/a | n/a |
| Tabla de datos (CMS) | sí | sí | sí | n/a |
| Formulario de CMS | sí | sí | sí | sí |
| Sidebar de backoffice y de cliente | sí | n/a | n/a | n/a |
| Flujo de moderación | sí | sí | sí | sí |
| Panel de sincronización HubSpot | sí | sí | sí | sí |
| Dashboard del asesor y del propietario | sí | sí | sí | n/a |
| Concierge (OC) | sí | sí | sí | sí |
| Verificación (OC) | sí | sí | n/a | n/a |
| Splash y skeletons | n/a | sí | n/a | n/a |

# Patrones y pantallas especiales de la guía de estilo

## Splash y skeletons

- **Splash (MX-SCR-001):** logotipo oficial sobre fondo blanco (negro) o negro (blanco), con progreso. Dura mientras se carga el shell de la PWA; no se muestra en navegación normal.
- **Skeletons (MX-SCR-002):** uno por patrón (tarjeta, ficha, lista, tabla, formulario, mapa). Respetan las proporciones del contenido final (CLS ≤ 0.1, MX-RNF-007).

## Experiencia de mapa

| Elemento | Comportamiento |
|---|---|
| Clusters | Muestran el conteo; al tocar se acerca al grupo. Tres tamaños |
| Pines de precio | Etiqueta con precio y moneda. Estados: normal (blanco), hover, seleccionado (negro con texto blanco), visitado (gris), sin disponibilidad (tachado) |
| Filtros | Fila de chips sobre el mapa: precio, tipo, habitaciones, más filtros y, como OC, «Inversionista» |
| Conmutador mapa y lista | En móvil alterna entre las dos vistas |
| Bottom sheet de móvil | Tres alturas: mínima (solo asa y contador), media (carrusel de tarjetas) y completa (lista) |
| Dibujar área (OC) | Control del mapa; dibuja un polígono y filtra por él; MX-PEN-055 |
| Buscar en esta zona | Botón que aparece al mover el mapa |
| Fallback a lista | Si no cargan las teselas, se muestra la lista con aviso (MX-RF-M01-048) |
| Leyenda | Ocultable; explica la precisión de ubicación (exacta o aproximada) |

![MX-SCR-102 · Explorar en el mapa · escritorio](mockups/MX-SCR-102.png)
![MX-SCR-102 · Explorar en el mapa · móvil](mockups/MX-SCR-102-movil.png)
![MX-SCR-103 · Resultados: lista y mapa divididos · escritorio](mockups/MX-SCR-103.png)
![MX-SCR-104 · Resultados en móvil: mapa con bottom sheet · móvil](mockups/MX-SCR-104-movil.png)

## Búsqueda, filtros y resultados

_[Párrafo de contexto comercial omitido en la copia del repositorio.]_

![MX-SCR-101 · Inicio · escritorio](mockups/MX-SCR-101.png)
![MX-SCR-101 · Inicio · móvil](mockups/MX-SCR-101-movil.png)
![MX-SCR-105 · Más filtros · escritorio](mockups/MX-SCR-105.png)

## Ficha de propiedad y agendar visita

![MX-SCR-107 · Ficha de propiedad (escritorio) · escritorio](mockups/MX-SCR-107.png)
![MX-SCR-108 · Ficha de propiedad (móvil) · móvil](mockups/MX-SCR-108-movil.png)
![MX-SCR-112 · Formulario de interés · escritorio](mockups/MX-SCR-112.png)
![MX-SCR-112 · Formulario de interés · móvil](mockups/MX-SCR-112-movil.png)
![MX-SCR-113 · Agendar visita · escritorio](mockups/MX-SCR-113.png)
![MX-SCR-113 · Agendar visita · móvil](mockups/MX-SCR-113-movil.png)

> **Agendar visita.** El diseño asume una solicitud de visita que llega a HubSpot como reunión; si la visita se reserva directamente en el portal, el alcance cambia (MX-PEN-016).

## Comparar y favoritos

- **Favoritos sin cuenta (A1):** se guardan en el dispositivo (ADR-009) y el aviso indica que se pierden al borrar el navegador.
- **Favoritos con cuenta y colecciones (OC):** tabs Todas, Comprar y Rentar con subrayado rojo, orden, conmutador cuadrícula y lista, «Cargar más».
- **Comparar (OC):** de 2 a 4 propiedades, diferencias resaltadas.

![MX-SCR-115 · Comparar propiedades · escritorio](mockups/MX-SCR-115.png)
![MX-SCR-302 · Propiedades guardadas · escritorio](mockups/MX-SCR-302.png)

> **Referencia del cliente · fuera del Anexo I → Orden de Cambio .** Comparar (MX-PEN-048), colecciones (MX-PEN-046) y guardadas con cuenta (MX-PEN-017 y 045).

## Autenticación y perfil

Acceso con correo y contraseña; recuperación sin revelar si la cuenta existe; 2FA para administración. El registro de clientes y el perfil son OC (MX-PEN-045). El propietario se registra por invitación o por la solicitud inicial (MX-RF-M04-006).

![MX-SCR-201 · Iniciar sesión · escritorio](mockups/MX-SCR-201.png)
![MX-SCR-201 · Iniciar sesión · móvil](mockups/MX-SCR-201-movil.png)

## Paneles de propietario y asesor

El propietario ve el estado de sus solicitudes, sus propiedades y avisos de mandato. El asesor ve sus leads, su agenda y el estado de sincronización en solo lectura.

![MX-SCR-401 · Dashboard del propietario · escritorio](mockups/MX-SCR-401.png)
![MX-SCR-402 · Nueva solicitud de publicación · escritorio](mockups/MX-SCR-402.png)
![MX-SCR-402 · Nueva solicitud de publicación · móvil](mockups/MX-SCR-402-movil.png)
![MX-SCR-501 · Dashboard del asesor · escritorio](mockups/MX-SCR-501.png)

## Concierge, Journey y verificación (OC)

> **Referencia del cliente · fuera del Anexo I → Orden de Cambio .** MX-PEN-049 (Concierge), MX-PEN-050 (Journey), MX-PEN-051 y 052 (Score, Select y verificación).

- **Mi Journey:** stepper de 7 etapas (Búsqueda, Visita, Decisión, Oferta, Documentación, Closing y MOVE IN Care), tarjeta «Tu siguiente paso», resumen y actividad reciente.
- **Mensajes con Concierge:** tres columnas (conversaciones, chat con tarjeta de propiedad, perfil del Concierge). Los roles que aparecen en la referencia son Property Concierge, Showing Specialist, soporte y Closing Coordinator; no se usan nombres.
- **MOVE IN SCORE:** valor numérico y barra roja, con una explicación de los 10 factores y el descargo de que es una referencia (SUPUESTO).

![MX-SCR-307 · Mi Journey · escritorio](mockups/MX-SCR-307.png)
![MX-SCR-308 · Mensajes con Concierge · escritorio](mockups/MX-SCR-308.png)
![MX-SCR-309 · Conversación (móvil) · móvil](mockups/MX-SCR-309-movil.png)
![MX-SCR-127 · Verificación de propiedad y MOVE IN SCORE · escritorio](mockups/MX-SCR-127.png)

## CMS Studio completo

Barra lateral con las secciones: panel, propiedades, medios, disponibilidad, catálogos (amenidades, zonas, países, tipos), moderación, mandatos, propietarios, leads, visitas, HubSpot, usuarios, roles, contenido, navegación, SEO, idiomas, configuración, exportación, auditoría y privacidad. Las tablas usan orden, filtros, selección y acciones masivas; los formularios son por pestañas con una barra de acciones fija y bloqueo optimista.

![MX-SCR-602 · Propiedades: lista · escritorio](mockups/MX-SCR-602.png)
![MX-SCR-603 · Propiedad: crear y editar · escritorio](mockups/MX-SCR-603.png)
![MX-SCR-611 · Moderación: revisión de solicitud · escritorio](mockups/MX-SCR-611.png)
![MX-SCR-616 · HubSpot: panel de sincronización · escritorio](mockups/MX-SCR-616.png)

## Estados globales de pantalla

| Estado | Patrón |
|---|---|
| Carga | Skeleton con las proporciones del contenido |
| Vacío | EmptyState con una acción sugerida |
| Error | Alert con causa y botón Reintentar |
| Sin permisos | Mensaje claro y enlace a una página permitida |
| Sin conexión | Aviso y contenido guardado (PWA) |

# Flujos

## Flujo 1: búsqueda, ficha, lead y HubSpot

```mermaid
sequenceDiagram
  actor V as Visitante
  participant W as Portal web
  participant D as Base de datos
  participant O as Worker de salida
  participant H as HubSpot
  V->>W: Busca y abre la ficha
  V->>W: Envia formulario con consentimiento
  W->>D: Guarda lead y consentimiento
  W->>D: Crea evento en la cola de salida
  W-->>V: Confirma con folio
  O->>D: Toma evento pendiente
  O->>H: Crea o actualiza contacto y negocio
  H-->>O: Respuesta
  O->>D: Marca exito o programa reintento
```

El lead se guarda localmente antes de cualquier llamada a HubSpot (MX-RN-010) y el frontend nunca llama a HubSpot (MX-RN-009).

## Flujo 2: agendar visita

```mermaid
flowchart TD
  A["Ficha de propiedad"] --> B["Elegir fecha"]
  B --> C["Elegir franja"]
  C --> D["Datos de contacto y consentimiento"]
  D --> E{"Datos validos"}
  E -- "No" --> D
  E -- "Si" --> F["Guardar solicitud de visita"]
  F --> G["Evento a la cola de HubSpot"]
  F --> H["Correo de confirmacion"]
  G --> I["Asesor confirma en HubSpot"]
```

> **PEN-016.** La modalidad (solicitud o reserva directa) no está definida en las fuentes; el flujo asume solicitud.

## Flujo 3: solicitud de publicación de un propietario

```mermaid
flowchart TD
  A["Landing Publica tu propiedad"] --> B["Registro o invitacion"]
  B --> C["Borrador de solicitud"]
  C --> D["Envio"]
  D --> E["En revision"]
  E --> F{"Decision del moderador"}
  F -- "Pide cambios" --> G["Cambios solicitados"]
  G --> C
  F -- "Rechaza con motivo" --> H["Rechazada"]
  F -- "Aprueba" --> I["Propiedad en borrador con mandato"]
  I --> J["Publicacion por editor o administrador"]
```

Nada se publica sin aprobación (MX-RN-002).

## Flujo 4: CMS, de borrador a publicado

```mermaid
stateDiagram-v2
  [*] --> borrador
  borrador --> en_revision: enviar
  en_revision --> borrador: pedir cambios
  en_revision --> publicada: aprobar y publicar
  publicada --> despublicada: despublicar
  despublicada --> publicada: republicar
  publicada --> archivada: archivar
  despublicada --> archivada: archivar
```

## Flujo 5: disponibilidad, renta y reconfirmación

```mermaid
stateDiagram-v2
  [*] --> disponible
  disponible --> pausada: pausar
  pausada --> disponible: reanudar
  disponible --> reservada: reservar
  reservada --> disponible: liberar
  disponible --> rentada: marcar rentada hasta fecha
  rentada --> pendiente_reconfirmar: llega la fecha
  pendiente_reconfirmar --> disponible: reconfirmar
  disponible --> vendida: vender
```

Al llegar la fecha de fin de renta la propiedad pasa a «pendiente de reconfirmar» y no se republica sola (MX-PEN-007 sobre la reconfirmación y MX-PEN-005 sobre cómo se muestra una propiedad rentada). Un mandato vencido despublica la propiedad.

## Flujo 6: cambio de idioma

```mermaid
flowchart LR
  A["Selector de idioma"] --> B["Ruta con el nuevo idioma"]
  B --> C{"Existe traduccion"}
  C -- "Si" --> D["Mostrar contenido traducido"]
  C -- "No" --> E["Mostrar idioma por defecto con aviso"]
```

## Flujo 7: sincronización con HubSpot

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> processing: worker toma el evento
  processing --> success: respuesta correcta
  processing --> retry: error temporal o 429
  retry --> processing: backoff cumplido
  retry --> failed: intentos agotados
  failed --> pending: reintento manual
  pending --> ignored: ignorado con motivo
```

Cada evento tiene `idempotency_key`; se deduplica contacto por correo y teléfono E.164.

## Flujo 8: alta de asesor y asignación de leads

```mermaid
flowchart TD
  A["Administrador crea usuario con rol asesor"] --> B["Invitacion por correo"]
  B --> C["Asesor define contraseña"]
  C --> D["Asignacion de zonas"]
  D --> E["Nuevo lead de una zona"]
  E --> F["Asignar asesor"]
```

> **PEN-024.** Las reglas de asignación (por zona, rotación u otra) no están definidas.

## Flujo 9: exportación de datos

```mermaid
flowchart LR
  A["Administrador solicita exportacion"] --> B["Genera archivo CSV Excel o JSON"]
  B --> C["Registro en auditoria"]
  C --> D["Descarga con enlace firmado"]
```

## Flujo 10: funciones de referencia del cliente (OC)

```mermaid
flowchart TD
  A["Cliente registrado"] --> B["Guarda propiedades y crea colecciones"]
  B --> C["Agenda visita"]
  C --> D["Conversa con el Concierge"]
  D --> E["Avanza en su Journey"]
```

> **Fuera del Anexo I → Orden de Cambio .** MX-PEN-045 a 050.

# Modelo de datos

El modelo está en PostgreSQL 16, esquema `movein`. El archivo `salida/MX-DIS-R01_DDL_v0.1.sql` es la fuente de verdad: el diagrama entidad-relación y el diccionario de datos se generan a partir de él, por lo que tienen las mismas entidades y campos. Son 65 entidades: 45 base (Anexo I) y 20 de referencia del cliente (OC), agrupadas en un bloque aparte que no altera las entidades base.

> **Validación pendiente.** El DDL se revisó con un análisis estático propio (referencias, paréntesis y tipos). No se ejecutó en un PostgreSQL 16 real porque no hay uno disponible en este entorno; debe correrse en el entorno de desarrollo antes de aprobarlo.

## Convenciones

| Convención | Detalle |
|---|---|
| Identificadores | Clave primaria numérica o UUID según la tabla; nombres en español sin acentos |
| Traducciones | Tablas `*_traduccion` por entidad e idioma (ADR-004) |
| Borrado | Lógico con `eliminado_en` donde aplica; auditoría en `auditoria` |
| Concurrencia | Campo `version` para bloqueo optimista en propiedades |
| Ubicación | `lat` y `lng` con índice B-tree; PostGIS opcional (ADR-005) |
| Dinero | Importe y código de moneda (USD, DOP, MXN); nunca se mezclan sin tipo de cambio (MX-PEN-057) |
| Datos personales | Solo los mínimos; los documentos privados no son públicos (MX-RN-013) |
| Disparador | `fn_set_actualizado_en` mantiene `actualizado_en` |
| Vista pública | `v_propiedad_publica` expone solo lo publicable y redondea la ubicación aproximada |

## Máquinas de estado

| Entidad | Estados |
|---|---|
| Propiedad (publicación) | borrador, en_revision, publicada, despublicada, archivada |
| Propiedad (disponibilidad) | disponible, pausada, reservada, rentada, vendida, pendiente_reconfirmar |
| Solicitud de publicación | borrador, enviada, en_revision, cambios_solicitados y los estados finales definidos en el DDL |
| Mandato | vigente, vencido, terminado |
| Visita | solicitada, confirmada, cancelada |
| Sincronización | pending, processing, success, retry, failed, ignored |
| Correo | en_cola, enviado, rebotado, error |

## Diagrama entidad-relación 1: catálogos e identidad

```mermaid
erDiagram
  idioma {
    varchar codigo PK
    varchar nombre_nativo
    boolean activo
    boolean predeterminado
    smallint orden
  }
  pais {
    uuid id PK
    char codigo_iso UK
    moneda_codigo moneda_predeterminada
    varchar zona_horaria
    numeric centro_lat
    numeric centro_lng
    smallint zoom_inicial
    boolean activo
    smallint orden
    timestamptz creado_en
    timestamptz actualizado_en
  }
  pais_traduccion {
    uuid pais_id PK, FK
    varchar idioma PK, FK
    varchar nombre
  }
  zona {
    uuid id PK
    uuid pais_id FK
    uuid zona_padre_id FK
    tipo_zona tipo
    varchar slug
    numeric centro_lat
    numeric centro_lng
    smallint zoom_inicial
    numeric bbox_sur
    numeric bbox_oeste
    numeric bbox_norte
    numeric bbox_este
    boolean activo
    smallint orden
    timestamptz creado_en
    timestamptz actualizado_en
    timestamptz eliminado_en
  }
  zona_traduccion {
    uuid zona_id PK, FK
    varchar idioma PK, FK
    varchar nombre
    text descripcion
  }
  usuario {
    uuid id PK
    tipo_usuario tipo
    citext email UK
    timestamptz email_verificado_en
    varchar nombre_mostrar
    varchar telefono_e164
    varchar idioma_preferido FK
    text hash_contrasena
    bytea totp_secreto_cifrado
    boolean totp_activo
    estado_usuario estado
    smallint intentos_fallidos
    timestamptz bloqueado_hasta
    timestamptz ultimo_acceso_en
    timestamptz creado_en
    timestamptz actualizado_en
    timestamptz eliminado_en
  }
  rol {
    varchar codigo PK
    varchar nombre
    text descripcion
    boolean es_sistema
  }
  usuario_rol {
    uuid usuario_id PK, FK
    varchar rol_codigo PK, FK
    uuid asignado_por FK
    timestamptz asignado_en
  }
  sesion {
    uuid id PK
    uuid usuario_id FK
    char token_hash UK
    timestamptz creada_en
    timestamptz expira_en
    timestamptz ultimo_uso_en
    inet ip
    text user_agent
    timestamptz revocada_en
  }
  token_un_uso {
    uuid id PK
    uuid usuario_id FK
    proposito_token proposito
    char token_hash UK
    timestamptz expira_en
    timestamptz usado_en
    timestamptz creado_en
  }
  asesor {
    uuid id PK
    uuid usuario_id FK, UK
    varchar nombre_publico
    varchar whatsapp_e164
    varchar hubspot_owner_id UK
    boolean activo
    boolean recibe_asignaciones
    smallint peso_rotacion
    timestamptz ultimo_asignado_en
    timestamptz creado_en
    timestamptz actualizado_en
    timestamptz eliminado_en
  }
  asesor_zona {
    uuid asesor_id PK, FK
    uuid zona_id PK, FK
  }
  propietario {
    uuid id PK
    uuid usuario_id FK, UK
    tipo_persona_prop tipo_persona
    varchar razon_social
    varchar telefono_e164
    varchar idioma FK
    estado_verificacion estado_verificacion
    uuid verificado_por FK
    timestamptz verificado_en
    text notas_internas
    timestamptz creado_en
    timestamptz actualizado_en
    timestamptz eliminado_en
  }
  propiedad {
    uuid id PK
    varchar codigo UK
    origen_propiedad origen
    uuid propietario_id FK
    uuid asesor_id FK
    operacion_tipo operacion
    tipo_inmueble tipo_inmueble
    estado_publicacion estado_publicacion
    estado_disponibilidad estado_disponibilidad
    date no_disponible_hasta
    uuid pais_id FK
    uuid zona_id FK
    text direccion
    varchar codigo_postal
    numeric lat
    numeric lng
    precision_ubicacion precision_ubicacion
    numeric precio
    moneda_codigo moneda
    periodo_precio periodo_precio
    boolean mostrar_precio
    numeric cuota_mantenimiento
    numeric deposito_meses
    smallint plazo_minimo_meses
    smallint recamaras
    numeric banos
    smallint estacionamientos
    numeric m2_construidos
    numeric m2_terreno
    smallint piso
    smallint anio_construccion
    nivel_amueblado amueblado
    boolean admite_mascotas
    varchar video_youtube_id
    text tour_360_url
    boolean destacado
    timestamptz publicada_en
    timestamptz despublicada_en
    integer version
    uuid creado_por FK
    uuid actualizado_por FK
    timestamptz creado_en
    timestamptz actualizado_en
    timestamptz eliminado_en
  }
  propiedad_traduccion {
    uuid propiedad_id PK, FK
    varchar idioma PK, FK
    varchar titulo
    varchar slug
    text descripcion
    text condiciones
    varchar meta_titulo
    varchar meta_descripcion
    boolean revisada
    timestamptz actualizado_en
  }
  amenidad {
    uuid id PK
    varchar clave UK
    categoria_amenidad categoria
    varchar icono
    boolean activo
    smallint orden
    boolean filtrable
  }
  amenidad_traduccion {
    uuid amenidad_id PK, FK
    varchar idioma PK, FK
    varchar nombre
  }
  propiedad_amenidad {
    uuid propiedad_id PK, FK
    uuid amenidad_id PK, FK
  }
  medio {
    uuid id PK
    tipo_medio tipo
    estado_medio estado
    text almacenamiento_clave UK
    varchar nombre_original
    varchar mime
    bigint bytes
    integer ancho
    integer alto
    char sha256
    jsonb variantes
    char color_dominante
    uuid subido_por FK
    timestamptz creado_en
    timestamptz eliminado_en
  }
  medio_traduccion {
    uuid medio_id PK, FK
    varchar idioma PK, FK
    varchar texto_alternativo
    varchar leyenda
  }
  propiedad_medio {
    uuid propiedad_id PK, FK
    uuid medio_id PK, FK
    smallint orden
    boolean es_portada
  }
  periodo_ocupacion {
    uuid id PK
    uuid propiedad_id FK
    estado_ocupacion estado
    date desde
    date hasta
    daterange rango
    text nota
    origen_registro origen
    uuid registrado_por FK
    timestamptz creado_en
  }
  pais ||--o{ pais_traduccion : "pais_id"
  pais ||--o{ zona : "pais_id"
  zona |o--o{ zona : "zona_padre_id"
  zona ||--o{ zona_traduccion : "zona_id"
  usuario ||--o{ usuario_rol : "usuario_id"
  rol ||--o{ usuario_rol : "rol_codigo"
  usuario ||--o{ sesion : "usuario_id"
  usuario ||--o{ token_un_uso : "usuario_id"
  usuario |o--o| asesor : "usuario_id"
  asesor ||--o{ asesor_zona : "asesor_id"
  zona ||--o{ asesor_zona : "zona_id"
  usuario ||--o| propietario : "usuario_id"
  propietario |o--o{ propiedad : "propietario_id"
  asesor |o--o{ propiedad : "asesor_id"
  pais ||--o{ propiedad : "pais_id"
  zona |o--o{ propiedad : "zona_id"
  propiedad ||--o{ propiedad_traduccion : "propiedad_id"
  amenidad ||--o{ amenidad_traduccion : "amenidad_id"
  propiedad ||--o{ propiedad_amenidad : "propiedad_id"
  amenidad ||--o{ propiedad_amenidad : "amenidad_id"
  medio ||--o{ medio_traduccion : "medio_id"
  propiedad ||--o{ propiedad_medio : "propiedad_id"
  medio ||--o{ propiedad_medio : "medio_id"
  propiedad ||--o{ periodo_ocupacion : "propiedad_id"
```


## Diagrama entidad-relación 2: propietarios, privacidad, interesados, integración y operación

```mermaid
erDiagram
  solicitud_publicacion {
    uuid id PK
    varchar folio UK
    uuid propietario_id FK
    uuid propiedad_id FK
    tipo_solicitud tipo
    estado_solicitud estado
    jsonb datos_propuestos
    smallint paso_actual
    timestamptz enviada_en
    uuid revisada_por FK
    timestamptz revisada_en
    text motivo_rechazo
    integer version
    timestamptz creado_en
    timestamptz actualizado_en
  }
  solicitud_medio {
    uuid solicitud_id PK, FK
    uuid medio_id PK, FK
    smallint orden
  }
  solicitud_comentario {
    uuid id PK
    uuid solicitud_id FK
    uuid autor_id FK
    tipo_comentario tipo
    estado_solicitud estado_anterior
    estado_solicitud estado_nuevo
    text mensaje
    boolean visible_propietario
    timestamptz creado_en
  }
  documento_privado {
    uuid id PK
    uuid propietario_id FK
    uuid solicitud_id FK
    uuid propiedad_id FK
    tipo_documento_priv tipo
    text almacenamiento_clave UK
    varchar nombre_original
    varchar mime
    bigint bytes
    char sha256
    boolean cifrado
    estado_revision_doc estado_revision
    uuid subido_por FK
    timestamptz creado_en
    timestamptz eliminado_en
  }
  mandato {
    uuid id PK
    uuid propiedad_id FK
    uuid propietario_id FK
    date inicio
    date fin
    estado_mandato estado
    uuid documento_id FK
    timestamptz aviso_previo_enviado_en
    text terminado_motivo
    uuid creado_por FK
    timestamptz creado_en
    timestamptz actualizado_en
  }
  documento_legal {
    uuid id PK
    tipo_documento_legal tipo
    varchar idioma FK
    varchar version
    varchar titulo
    text contenido_md
    char sha256
    timestamptz vigente_desde
    uuid publicado_por FK
    timestamptz creado_en
  }
  contacto {
    uuid id PK
    citext email
    varchar telefono_e164
    varchar nombre
    varchar apellidos
    varchar idioma FK
    char pais_residencia
    timestamptz creado_en
    timestamptz actualizado_en
    timestamptz anonimizado_en
  }
  consentimiento {
    uuid id PK
    uuid contacto_id FK
    uuid usuario_id FK
    uuid documento_legal_id FK
    text[] finalidades
    boolean otorgado
    timestamptz otorgado_en
    timestamptz revocado_en
    char ip_hash
    text user_agent
    text url_origen
  }
  lead {
    uuid id PK
    varchar folio UK
    uuid contacto_id FK
    tipo_lead tipo
    uuid propiedad_id FK
    uuid asesor_id FK
    operacion_tipo operacion
    numeric presupuesto_min
    numeric presupuesto_max
    moneda_codigo moneda
    text mensaje
    varchar idioma FK
    text pagina_origen
    text referrer
    varchar utm_source
    varchar utm_medium
    varchar utm_campaign
    varchar utm_term
    varchar utm_content
    uuid idempotency_key UK
    uuid consentimiento_id FK
    estado_sync estado_sync
    boolean es_spam
    char ip_hash
    timestamptz creado_en
    timestamptz actualizado_en
  }
  visita {
    uuid id PK
    uuid lead_id FK, UK
    uuid propiedad_id FK
    date fecha_preferida
    franja_horaria franja
    date fecha_alternativa
    franja_horaria franja_alternativa
    text comentario
    estado_visita estado
    timestamptz creado_en
    timestamptz actualizado_en
  }
  favorito {
    uuid usuario_id PK, FK
    uuid propiedad_id PK, FK
    timestamptz creado_en
  }
  integracion_hubspot {
    smallint id PK
    varchar portal_id
    metodo_auth_hubspot metodo_auth
    bytea token_cifrado
    char token_ultimos4
    timestamptz token_rotado_en
    date token_rotar_antes
    text[] scopes
    varchar pipeline_renta_id
    varchar etapa_renta_inicial_id
    varchar pipeline_venta_id
    varchar etapa_venta_inicial_id
    boolean listings_habilitado
    jsonb mapeo_propiedades
    regla_asignacion regla_asignacion
    uuid asesor_predeterminado_id FK
    boolean activo
    timestamptz verificado_en
    uuid actualizado_por FK
    timestamptz actualizado_en
  }
  hubspot_mapeo {
    uuid id PK
    entidad_mapeable entidad_local
    uuid entidad_local_id
    objeto_hubspot objeto
    varchar hubspot_id
    timestamptz creado_en
    timestamptz actualizado_en
  }
  outbox_evento {
    uuid id PK
    varchar idempotency_key UK
    tipo_evento_sync tipo
    entidad_mapeable agregado_tipo
    uuid agregado_id
    uuid depende_de_id FK
    jsonb payload
    estado_sync estado
    smallint intentos
    smallint max_intentos
    timestamptz proximo_intento_en
    timestamptz bloqueado_hasta
    varchar ultimo_error_codigo
    text ultimo_error_mensaje
    text ignorado_motivo
    uuid reintento_manual_por FK
    timestamptz creado_en
    timestamptz actualizado_en
    timestamptz completado_en
  }
  sync_intento {
    bigint id PK
    uuid evento_id FK
    smallint numero
    timestamptz iniciado_en
    integer duracion_ms
    smallint http_status
    estado_sync resultado
    text error_mensaje
    jsonb respuesta_resumen
  }
  auditoria {
    bigint id PK
    timestamptz ocurrido_en
    actor_tipo actor_tipo
    uuid actor_usuario_id FK
    varchar accion
    varchar entidad
    uuid entidad_id
    jsonb cambios
    inet ip
    text user_agent
    uuid correlacion_id
  }
  notificacion {
    uuid id PK
    uuid usuario_id FK
    varchar tipo
    varchar titulo
    text cuerpo
    text enlace
    jsonb datos
    timestamptz leida_en
    timestamptz creado_en
  }
  plantilla_correo {
    varchar clave PK
    varchar idioma PK, FK
    varchar asunto
    text cuerpo_md
    text[] variables
    integer version
    uuid actualizado_por FK
    timestamptz actualizado_en
  }
  correo_envio {
    uuid id PK
    varchar plantilla_clave FK
    varchar idioma FK
    citext destinatario
    uuid usuario_id FK
    uuid lead_id FK
    estado_correo estado
    varchar proveedor_mensaje_id
    text error
    timestamptz creado_en
    timestamptz enviado_en
  }
  exportacion {
    uuid id PK
    uuid solicitada_por FK
    text[] entidades
    formato_exportacion formato
    jsonb filtros
    boolean incluye_datos_personales
    estado_exportacion estado
    text archivo_clave
    bigint bytes
    integer filas
    text error
    timestamptz expira_en
    timestamptz creado_en
    timestamptz completado_en
  }
  configuracion_sitio {
    varchar clave PK
    jsonb valor
    text descripcion
    boolean es_secreto
    uuid actualizado_por FK
    timestamptz actualizado_en
  }
  solicitud_arco {
    uuid id PK
    varchar folio UK
    tipo_derecho_arco tipo
    estado_arco estado
    citext email
    varchar nombre
    text descripcion
    varchar idioma FK
    uuid contacto_id FK
    timestamptz recibida_en
    date vence_en
    timestamptz respondida_en
    uuid atendida_por FK
    text respuesta
  }
  redireccion {
    uuid id PK
    text ruta_origen UK
    text ruta_destino
    smallint codigo_http
    timestamptz creado_en
  }
  propietario ||--o{ solicitud_publicacion : "propietario_id"
  propiedad |o--o{ solicitud_publicacion : "propiedad_id"
  solicitud_publicacion ||--o{ solicitud_medio : "solicitud_id"
  medio ||--o{ solicitud_medio : "medio_id"
  solicitud_publicacion ||--o{ solicitud_comentario : "solicitud_id"
  usuario |o--o{ solicitud_comentario : "autor_id"
  propietario ||--o{ documento_privado : "propietario_id"
  solicitud_publicacion |o--o{ documento_privado : "solicitud_id"
  propiedad |o--o{ documento_privado : "propiedad_id"
  propiedad ||--o{ mandato : "propiedad_id"
  propietario ||--o{ mandato : "propietario_id"
  documento_privado |o--o{ mandato : "documento_id"
  contacto |o--o{ consentimiento : "contacto_id"
  usuario |o--o{ consentimiento : "usuario_id"
  documento_legal ||--o{ consentimiento : "documento_legal_id"
  contacto ||--o{ lead : "contacto_id"
  propiedad |o--o{ lead : "propiedad_id"
  asesor |o--o{ lead : "asesor_id"
  consentimiento ||--o{ lead : "consentimiento_id"
  lead ||--o| visita : "lead_id"
  propiedad ||--o{ visita : "propiedad_id"
  usuario ||--o{ favorito : "usuario_id"
  propiedad ||--o{ favorito : "propiedad_id"
  asesor |o--o{ integracion_hubspot : "asesor_predeterminado_id"
  outbox_evento |o--o{ outbox_evento : "depende_de_id"
  outbox_evento ||--o{ sync_intento : "evento_id"
  usuario |o--o{ auditoria : "actor_usuario_id"
  usuario ||--o{ notificacion : "usuario_id"
  plantilla_correo ||--o{ correo_envio : "plantilla_clave"
  usuario |o--o{ correo_envio : "usuario_id"
  lead |o--o{ correo_envio : "lead_id"
  contacto |o--o{ solicitud_arco : "contacto_id"
```


## Diagrama entidad-relación 3: referencia del cliente (OC)

> **Fuera del Anexo I → Orden de Cambio .** Estas entidades se activan solo si el cliente aprueba la orden de cambio (MX-PEN-045 a 058).

```mermaid
erDiagram
  perfil_cliente {
    uuid usuario_id PK, FK
    uuid contacto_id FK, UK
    moneda_codigo moneda_preferida
    char pais_residencia
    boolean recibe_alertas
    uuid concierge_id FK
    timestamptz creado_en
    timestamptz actualizado_en
  }
  coleccion {
    uuid id PK
    uuid usuario_id FK
    varchar nombre
    char token_compartir UK
    timestamptz creado_en
    timestamptz actualizado_en
  }
  coleccion_propiedad {
    uuid coleccion_id PK, FK
    uuid propiedad_id PK, FK
    smallint orden
    varchar nota
    timestamptz agregada_en
  }
  busqueda_guardada {
    uuid id PK
    uuid usuario_id FK
    varchar nombre
    jsonb filtros
    jsonb area_geojson
    frecuencia_alerta frecuencia
    timestamptz ultima_alerta_en
    timestamptz creado_en
    timestamptz actualizado_en
    timestamptz eliminado_en
  }
  comparacion {
    uuid id PK
    uuid usuario_id FK
    timestamptz creado_en
  }
  comparacion_propiedad {
    uuid comparacion_id PK, FK
    uuid propiedad_id PK, FK
    smallint orden
  }
  conversacion {
    uuid id PK
    uuid cliente_id FK
    uuid asesor_id FK
    uuid propiedad_id FK
    estado_conversacion estado
    timestamptz ultimo_mensaje_en
    timestamptz creado_en
  }
  mensaje {
    uuid id PK
    uuid conversacion_id FK
    uuid autor_id FK
    tipo_mensaje tipo
    text cuerpo
    uuid propiedad_id FK
    text adjunto_clave
    timestamptz leido_en
    timestamptz creado_en
  }
  journey_etapa {
    varchar codigo PK
    smallint orden UK
    jsonb nombre_i18n
    operacion_tipo aplica_a
  }
  journey {
    uuid id PK
    uuid cliente_id FK
    uuid propiedad_id FK
    varchar etapa_codigo FK
    estado_journey estado
    varchar siguiente_paso
    timestamptz iniciado_en
    timestamptz actualizado_en
  }
  journey_evento {
    bigint id PK
    uuid journey_id FK
    tipo_evento_journey tipo
    uuid propiedad_id FK
    text detalle
    timestamptz ocurrido_en
  }
  verificacion_propiedad {
    uuid propiedad_id PK, FK
    estado_verif_propiedad estado
    jsonb checklist
    uuid verificada_por FK
    timestamptz verificada_en
    date vigente_hasta
  }
  score_factor {
    varchar clave PK
    jsonb nombre_i18n
    numeric peso
    smallint orden
    boolean activo
  }
  propiedad_score {
    uuid propiedad_id PK, FK
    smallint puntaje
    jsonb desglose
    timestamptz calculado_en
  }
  distintivo_propiedad {
    uuid id PK
    uuid propiedad_id FK
    tipo_distintivo tipo
    date desde
    date hasta
    uuid asignado_por FK
  }
  pais_moneda {
    uuid pais_id PK, FK
    moneda_codigo moneda PK
    boolean es_principal
  }
  tipo_cambio {
    uuid id PK
    moneda_codigo moneda_origen
    moneda_codigo moneda_destino
    numeric tasa
    varchar fuente
    timestamptz vigente_desde
    uuid registrado_por FK
  }
  precio_alterno {
    uuid propiedad_id PK, FK
    moneda_codigo moneda PK
    numeric precio
  }
  historial_precio {
    bigint id PK
    uuid propiedad_id FK
    numeric precio
    moneda_codigo moneda
    timestamptz cambiado_en
    uuid cambiado_por FK
  }
  documento_cliente {
    uuid id PK
    uuid usuario_id FK
    uuid journey_id FK
    tipo_documento_cliente tipo
    text almacenamiento_clave UK
    varchar nombre_original
    varchar mime
    bigint bytes
    uuid subido_por FK
    timestamptz creado_en
    timestamptz eliminado_en
  }
  usuario ||--o{ perfil_cliente : "usuario_id"
  contacto |o--o| perfil_cliente : "contacto_id"
  asesor |o--o{ perfil_cliente : "concierge_id"
  usuario ||--o{ coleccion : "usuario_id"
  coleccion ||--o{ coleccion_propiedad : "coleccion_id"
  propiedad ||--o{ coleccion_propiedad : "propiedad_id"
  usuario ||--o{ busqueda_guardada : "usuario_id"
  usuario ||--o{ comparacion : "usuario_id"
  comparacion ||--o{ comparacion_propiedad : "comparacion_id"
  propiedad ||--o{ comparacion_propiedad : "propiedad_id"
  usuario ||--o{ conversacion : "cliente_id"
  asesor ||--o{ conversacion : "asesor_id"
  propiedad |o--o{ conversacion : "propiedad_id"
  conversacion ||--o{ mensaje : "conversacion_id"
  usuario |o--o{ mensaje : "autor_id"
  propiedad |o--o{ mensaje : "propiedad_id"
  usuario ||--o{ journey : "cliente_id"
  propiedad |o--o{ journey : "propiedad_id"
  journey_etapa ||--o{ journey : "etapa_codigo"
  journey ||--o{ journey_evento : "journey_id"
  propiedad |o--o{ journey_evento : "propiedad_id"
  propiedad ||--o{ verificacion_propiedad : "propiedad_id"
  usuario |o--o{ verificacion_propiedad : "verificada_por"
  propiedad ||--o{ propiedad_score : "propiedad_id"
  propiedad ||--o{ distintivo_propiedad : "propiedad_id"
  pais ||--o{ pais_moneda : "pais_id"
  propiedad ||--o{ precio_alterno : "propiedad_id"
  propiedad ||--o{ historial_precio : "propiedad_id"
  usuario |o--o{ historial_precio : "cambiado_por"
  usuario ||--o{ documento_cliente : "usuario_id"
  journey |o--o{ documento_cliente : "journey_id"
```


## Diccionario de datos

Cada entidad lleva su identificador MX-ENT-NN, su propósito, sus campos, tipos, nulos, claves y restricciones.

### MX-ENT-01 · Idioma (`idioma`)

**Propósito:** Idiomas del portal (español + 2 adicionales, P-06); habilita traducciones por FK. **Grupo:** catalogo. **Multi-idioma:** Es el catálogo de idiomas: no se traduce.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `codigo` | `varchar(5)` | no | PK | BCP 47 corto: es, en, fr |
| `nombre_nativo` | `varchar(40)` | no |  | Nombre del idioma en su propia lengua (selector) |
| `activo` | `boolean` | no | def. `false` | Visible en el portal |
| `predeterminado` | `boolean` | no | def. `false` | Idioma por defecto y de respaldo (es) |
| `orden` | `smallint` | no | def. `0` | Orden en el selector |

**Restricciones e índices:** `ck_idioma_codigo` (CHECK) · índice único `ux_idioma_predeterminado` btree (predeterminado) WHERE predeterminado.

### MX-ENT-02 · País (`pais`)

**Propósito:** Países donde opera el catálogo (RD al inicio, México después; MX-RF-M01-011). **Grupo:** catalogo. **Multi-idioma:** Nombre en pais_traduccion.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `codigo_iso` | `char(2)` | no | único | ISO 3166-1 alfa-2 (DO, MX) |
| `moneda_predeterminada` | `moneda_codigo` | no |  | Moneda sugerida al crear inmuebles (MX-PEN-003) |
| `zona_horaria` | `varchar(40)` | no |  | IANA, p. ej. America/Santo_Domingo |
| `centro_lat` | `numeric(9,6)` | no |  | Centro del mapa al filtrar por país |
| `centro_lng` | `numeric(9,6)` | no |  |  |
| `zoom_inicial` | `smallint` | no | def. `9` |  |
| `activo` | `boolean` | no | def. `true` |  |
| `orden` | `smallint` | no | def. `0` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_pais_lat` (CHECK) · `ck_pais_lng` (CHECK).

### MX-ENT-03 · Traducción de país (`pais_traduccion`)

**Propósito:** Nombre del país por idioma. **Grupo:** catalogo. **Multi-idioma:** Patrón de tabla de traducción (MX-ADR-004).

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `pais_id` | `uuid` | no | PK; FK → `pais` |  |
| `idioma` | `varchar(5)` | no | PK; FK → `idioma` |  |
| `nombre` | `varchar(80)` | no |  |  |

**Restricciones e índices:** PK compuesta (pais_id, idioma).

### MX-ENT-04 · Zona (`zona`)

**Propósito:** Jerarquía región > ciudad > zona dentro de un país (P-05 «zonas y países»; filtro por zona P-01). **Grupo:** catalogo. **Multi-idioma:** Nombre y descripción en zona_traduccion.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `pais_id` | `uuid` | no | FK → `pais` |  |
| `zona_padre_id` | `uuid` | sí | FK → `zona` | Nulo en el primer nivel |
| `tipo` | `tipo_zona` | no |  |  |
| `slug` | `varchar(80)` | no |  | Neutro al idioma; se usa en la URL de búsqueda (?zona=) |
| `centro_lat` | `numeric(9,6)` | no |  |  |
| `centro_lng` | `numeric(9,6)` | no |  |  |
| `zoom_inicial` | `smallint` | no | def. `13` |  |
| `bbox_sur` | `numeric(9,6)` | sí |  | Caja envolvente opcional para encuadrar el mapa |
| `bbox_oeste` | `numeric(9,6)` | sí |  |  |
| `bbox_norte` | `numeric(9,6)` | sí |  |  |
| `bbox_este` | `numeric(9,6)` | sí |  |  |
| `activo` | `boolean` | no | def. `true` |  |
| `orden` | `smallint` | no | def. `0` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  | Borrado lógico |

**Restricciones e índices:** único `uq_zona_slug` (pais_id, slug) · `ck_zona_no_autopadre` (CHECK) · `ck_zona_bbox` (CHECK) · índice `ix_zona_padre` btree (zona_padre_id).

### MX-ENT-05 · Traducción de zona (`zona_traduccion`)

**Propósito:** Nombre y descripción de la zona por idioma. **Grupo:** catalogo. **Multi-idioma:** Índice trigram para el combobox de zonas.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `zona_id` | `uuid` | no | PK; FK → `zona` |  |
| `idioma` | `varchar(5)` | no | PK; FK → `idioma` |  |
| `nombre` | `varchar(120)` | no |  |  |
| `descripcion` | `text` | sí |  |  |

**Restricciones e índices:** PK compuesta (zona_id, idioma) · índice `ix_zona_traduccion_trgm` gin (nombre gin_trgm_ops).

### MX-ENT-06 · Usuario (`usuario`)

**Propósito:** Cuenta de acceso: personal interno, propietarios externos y, si se confirma MX-PEN-017, interesados. **Grupo:** identidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `tipo` | `tipo_usuario` | no |  |  |
| `email` | `citext` | no | único |  |
| `email_verificado_en` | `timestamptz` | sí |  |  |
| `nombre_mostrar` | `varchar(120)` | no |  |  |
| `telefono_e164` | `varchar(16)` | sí |  | +código país; validado en servidor |
| `idioma_preferido` | `varchar(5)` | no | FK → `idioma`; def. `'es'` |  |
| `hash_contrasena` | `text` | sí |  | Argon2id; nulo mientras la invitación no se acepta |
| `totp_secreto_cifrado` | `bytea` | sí |  | 2FA: cifrado AES-256-GCM con clave fuera de la BD |
| `totp_activo` | `boolean` | no | def. `false` |  |
| `estado` | `estado_usuario` | no | def. `'invitado'` |  |
| `intentos_fallidos` | `smallint` | no | def. `0` |  |
| `bloqueado_hasta` | `timestamptz` | sí |  |  |
| `ultimo_acceso_en` | `timestamptz` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `ck_usuario_tel` (CHECK) · `ck_usuario_2fa` (CHECK).

### MX-ENT-07 · Rol (`rol`)

**Propósito:** Catálogo de roles del backoffice y del panel externo (MX-RF-M03-007; MX-CONF-003). **Grupo:** identidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `codigo` | `varchar(40)` | no | PK | admin, editor, asesor, soporte_viltrum, propietario, interesado |
| `nombre` | `varchar(80)` | no |  |  |
| `descripcion` | `text` | sí |  |  |
| `es_sistema` | `boolean` | no | def. `true` | Los roles de sistema no se borran |

### MX-ENT-08 · Rol de usuario (`usuario_rol`)

**Propósito:** Asignación N:M de roles a usuarios. **Grupo:** identidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `usuario_id` | `uuid` | no | PK; FK → `usuario` |  |
| `rol_codigo` | `varchar(40)` | no | PK; FK → `rol` |  |
| `asignado_por` | `uuid` | sí | FK → `usuario` |  |
| `asignado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** PK compuesta (usuario_id, rol_codigo).

### MX-ENT-09 · Sesión (`sesion`)

**Propósito:** Sesiones de servidor (cookie HttpOnly) con revocación. **Grupo:** identidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | no | FK → `usuario` |  |
| `token_hash` | `char(64)` | no | único | SHA-256 del token; el token en claro solo vive en la cookie |
| `creada_en` | `timestamptz` | no | def. `now()` |  |
| `expira_en` | `timestamptz` | no |  |  |
| `ultimo_uso_en` | `timestamptz` | sí |  |  |
| `ip` | `inet` | sí |  |  |
| `user_agent` | `text` | sí |  |  |
| `revocada_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** índice `ix_sesion_usuario` btree (usuario_id) WHERE revocada_en IS NULL.

### MX-ENT-10 · Token de un uso (`token_un_uso`)

**Propósito:** Verificación de correo, restablecimiento de contraseña e invitaciones. **Grupo:** identidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | no | FK → `usuario` |  |
| `proposito` | `proposito_token` | no |  |  |
| `token_hash` | `char(64)` | no | único |  |
| `expira_en` | `timestamptz` | no |  |  |
| `usado_en` | `timestamptz` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

### MX-ENT-11 · Asesor (`asesor`)

**Propósito:** Asesor o broker interno: destino de WhatsApp y de la asignación en HubSpot (H·6). **Grupo:** identidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | sí | FK → `usuario`; único | Opcional: un asesor puede no entrar al backoffice |
| `nombre_publico` | `varchar(120)` | no |  | Como se muestra en la ficha (si se decide mostrarlo) |
| `whatsapp_e164` | `varchar(16)` | sí |  | Número comercial; nulo = se usa el general del sitio |
| `hubspot_owner_id` | `varchar(32)` | sí | único | Owner de HubSpot (lectura de owners, scope crm.objects.owners.read) |
| `activo` | `boolean` | no | def. `true` |  |
| `recibe_asignaciones` | `boolean` | no | def. `true` |  |
| `peso_rotacion` | `smallint` | no | def. `1` | Para la regla de rotación (MX-PEN-024) |
| `ultimo_asignado_en` | `timestamptz` | sí |  | Para la rotación ponderada |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `ck_asesor_wa` (CHECK) · `ck_asesor_peso` (CHECK).

### MX-ENT-12 · Zona de asesor (`asesor_zona`)

**Propósito:** Zonas que cubre cada asesor (regla «por zona», si se elige). **Grupo:** identidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `asesor_id` | `uuid` | no | PK; FK → `asesor` |  |
| `zona_id` | `uuid` | no | PK; FK → `zona` |  |

**Restricciones e índices:** PK compuesta (asesor_id, zona_id).

### MX-ENT-13 · Propietario externo (`propietario`)

**Propósito:** Perfil de dueño, broker externo o empresa que solicita publicar (P-07). **Grupo:** identidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | no | FK → `usuario`; único |  |
| `tipo_persona` | `tipo_persona_prop` | no |  |  |
| `razon_social` | `varchar(160)` | sí |  | Solo empresas o brokers |
| `telefono_e164` | `varchar(16)` | sí |  |  |
| `idioma` | `varchar(5)` | no | FK → `idioma`; def. `'es'` | Idioma de los avisos |
| `estado_verificacion` | `estado_verificacion` | no | def. `'pendiente'` |  |
| `verificado_por` | `uuid` | sí | FK → `usuario` |  |
| `verificado_en` | `timestamptz` | sí |  |  |
| `notas_internas` | `text` | sí |  | Nunca visible para el propietario |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `ck_prop_tel` (CHECK) · `ck_prop_razon` (CHECK).

### MX-ENT-14 · Propiedad (`propiedad`)

**Propósito:** Inmueble terminado en venta o renta a largo plazo (P-01, P-02, P-05; MX-RN-001). **Grupo:** catalogo. **Multi-idioma:** Textos en propiedad_traduccion.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `codigo` | `varchar(20)` | no | único | Código visible (p. ej. MI-0001): WhatsApp, HubSpot, soporte |
| `origen` | `origen_propiedad` | no | def. `'inmobiliaria'` |  |
| `propietario_id` | `uuid` | sí | FK → `propietario` | Obligatorio si el origen es propietario_externo |
| `asesor_id` | `uuid` | sí | FK → `asesor` | Asesor responsable (WhatsApp, asignación) |
| `operacion` | `operacion_tipo` | no |  |  |
| `tipo_inmueble` | `tipo_inmueble` | no |  |  |
| `estado_publicacion` | `estado_publicacion` | no | def. `'borrador'` |  |
| `estado_disponibilidad` | `estado_disponibilidad` | no | def. `'disponible'` |  |
| `no_disponible_hasta` | `date` | sí |  | «No disponible hasta» (P-05; MX-RF-M01-005) |
| `pais_id` | `uuid` | no | FK → `pais` |  |
| `zona_id` | `uuid` | sí | FK → `zona` |  |
| `direccion` | `text` | sí |  | Interna; en público solo zona si la precisión es aproximada |
| `codigo_postal` | `varchar(10)` | sí |  |  |
| `lat` | `numeric(9,6)` | sí |  |  |
| `lng` | `numeric(9,6)` | sí |  |  |
| `precision_ubicacion` | `precision_ubicacion` | no | def. `'aproximada'` | MX-PEN-035 |
| `precio` | `numeric(14,2)` | sí |  |  |
| `moneda` | `moneda_codigo` | no | def. `'USD'` | MX-PEN-003 |
| `periodo_precio` | `periodo_precio` | no |  | mensual en renta, total en venta |
| `mostrar_precio` | `boolean` | no | def. `true` | false = «Precio a consultar» |
| `cuota_mantenimiento` | `numeric(12,2)` | sí |  | Cuota de mantenimiento o HOA, si aplica |
| `deposito_meses` | `numeric(3,1)` | sí |  | Solo renta (condiciones) |
| `plazo_minimo_meses` | `smallint` | sí |  | Solo renta: 6, 12 o 24 (MX-RN-001) |
| `recamaras` | `smallint` | sí |  |  |
| `banos` | `numeric(3,1)` | sí |  | Admite medios baños (2.5) |
| `estacionamientos` | `smallint` | sí |  |  |
| `m2_construidos` | `numeric(10,2)` | sí |  |  |
| `m2_terreno` | `numeric(10,2)` | sí |  |  |
| `piso` | `smallint` | sí |  |  |
| `anio_construccion` | `smallint` | sí |  |  |
| `amueblado` | `nivel_amueblado` | sí |  |  |
| `admite_mascotas` | `boolean` | sí |  | Filtro de mascotas (P-01) |
| `video_youtube_id` | `varchar(11)` | sí |  | Solo YouTube (MX-RN-004) |
| `tour_360_url` | `text` | sí |  | Recorrido 360 del cliente (cortesía, P-02) |
| `destacado` | `boolean` | no | def. `false` | Aparece en el inicio |
| `publicada_en` | `timestamptz` | sí |  |  |
| `despublicada_en` | `timestamptz` | sí |  |  |
| `version` | `integer` | no | def. `1` | Bloqueo optimista en el editor |
| `creado_por` | `uuid` | sí | FK → `usuario` |  |
| `actualizado_por` | `uuid` | sí | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  | Borrado lógico: nunca se borra el historial (P-07) |

**Restricciones e índices:** `ck_prop_codigo` (CHECK) · `ck_prop_origen` (CHECK) · `ck_prop_lat` (CHECK) · `ck_prop_lng` (CHECK) · `ck_prop_precio` (CHECK) · `ck_prop_periodo` (CHECK) · `ck_prop_plazo` (CHECK) · `ck_prop_deposito` (CHECK) · `ck_prop_estado_venta` (CHECK) · `ck_prop_estado_renta` (CHECK) · `ck_prop_hasta` (CHECK) · `ck_prop_youtube` (CHECK) · `ck_prop_tour` (CHECK) · `ck_prop_cifras` (CHECK) · `ck_prop_publicable` (CHECK) · índice `ix_prop_busqueda` btree (operacion, zona_id, precio) · índice `ix_prop_bbox` btree (lat, lng) · índice `ix_prop_filtros` btree (tipo_inmueble, recamaras, m2_construidos, admite_mascotas) · índice `ix_prop_propietario` btree (propietario_id) · índice `ix_prop_asesor` btree (asesor_id) · índice `ix_prop_hasta` btree (no_disponible_hasta) WHERE no_disponible_hasta IS NOT NULL.

### MX-ENT-15 · Traducción de propiedad (`propiedad_traduccion`)

**Propósito:** Título, slug, descripción, condiciones y SEO por idioma (P-06, P-08). **Grupo:** catalogo. **Multi-idioma:** Una fila por idioma; slug único por idioma.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `idioma` | `varchar(5)` | no | PK; FK → `idioma` |  |
| `titulo` | `varchar(140)` | no |  |  |
| `slug` | `varchar(160)` | no |  | /{idioma}/propiedad/{slug} |
| `descripcion` | `text` | sí |  |  |
| `condiciones` | `text` | sí |  | Condiciones de renta o venta (P-02) |
| `meta_titulo` | `varchar(70)` | sí |  |  |
| `meta_descripcion` | `varchar(170)` | sí |  |  |
| `revisada` | `boolean` | no | def. `false` | Marcada como revisada por el editor (traducción de terceros) |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** PK compuesta (propiedad_id, idioma) · único `uq_prop_slug` (idioma, slug) · `ck_prop_slug` (CHECK).

### MX-ENT-16 · Amenidad (`amenidad`)

**Propósito:** Catálogo de amenidades con icono (P-02). **Grupo:** catalogo. **Multi-idioma:** Nombre en amenidad_traduccion.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `clave` | `varchar(60)` | no | único | piscina, gimnasio, seguridad_24h |
| `categoria` | `categoria_amenidad` | no |  |  |
| `icono` | `varchar(60)` | no |  | Nombre del icono Lucide |
| `activo` | `boolean` | no | def. `true` |  |
| `orden` | `smallint` | no | def. `0` |  |
| `filtrable` | `boolean` | no | def. `false` | Reservado; filtros extra se cotizan (alcance comercial) |

### MX-ENT-17 · Traducción de amenidad (`amenidad_traduccion`)

**Propósito:** Nombre de la amenidad por idioma. **Grupo:** catalogo. **Multi-idioma:** Patrón de tabla de traducción.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `amenidad_id` | `uuid` | no | PK; FK → `amenidad` |  |
| `idioma` | `varchar(5)` | no | PK; FK → `idioma` |  |
| `nombre` | `varchar(80)` | no |  |  |

**Restricciones e índices:** PK compuesta (amenidad_id, idioma).

### MX-ENT-18 · Amenidad de propiedad (`propiedad_amenidad`)

**Propósito:** Relación N:M propiedad–amenidad. **Grupo:** catalogo. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `amenidad_id` | `uuid` | no | PK; FK → `amenidad` |  |

**Restricciones e índices:** PK compuesta (propiedad_id, amenidad_id).

### MX-ENT-19 · Medio (`medio`)

**Propósito:** Foto o plano almacenado en el servidor con variantes optimizadas (P-05 «medios»). **Grupo:** catalogo. **Multi-idioma:** Texto alternativo en medio_traduccion.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `tipo` | `tipo_medio` | no | def. `'foto'` |  |
| `estado` | `estado_medio` | no | def. `'procesando'` |  |
| `almacenamiento_clave` | `text` | no | único | Ruta del original en el volumen público |
| `nombre_original` | `varchar(255)` | no |  |  |
| `mime` | `varchar(40)` | no |  |  |
| `bytes` | `bigint` | no |  |  |
| `ancho` | `integer` | sí |  |  |
| `alto` | `integer` | sí |  |  |
| `sha256` | `char(64)` | no |  | Detecta duplicados |
| `variantes` | `jsonb` | no | def. `'[]'::jsonb` | [{ancho, formato, clave}] AVIF/WebP/JPEG |
| `color_dominante` | `char(7)` | sí |  | Marcador de posición mientras carga (#RRGGBB) |
| `subido_por` | `uuid` | sí | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `ck_medio_mime` (CHECK) · `ck_medio_bytes` (CHECK) · índice `ix_medio_sha` btree (sha256).

### MX-ENT-20 · Traducción de medio (`medio_traduccion`)

**Propósito:** Texto alternativo y leyenda por idioma (accesibilidad). **Grupo:** catalogo. **Multi-idioma:** Patrón de tabla de traducción.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `medio_id` | `uuid` | no | PK; FK → `medio` |  |
| `idioma` | `varchar(5)` | no | PK; FK → `idioma` |  |
| `texto_alternativo` | `varchar(200)` | no |  |  |
| `leyenda` | `varchar(200)` | sí |  |  |

**Restricciones e índices:** PK compuesta (medio_id, idioma).

### MX-ENT-21 · Medio de propiedad (`propiedad_medio`)

**Propósito:** Galería ordenada de la propiedad con portada única. **Grupo:** catalogo. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `medio_id` | `uuid` | no | PK; FK → `medio` |  |
| `orden` | `smallint` | no | def. `0` |  |
| `es_portada` | `boolean` | no | def. `false` |  |

**Restricciones e índices:** PK compuesta (propiedad_id, medio_id) · índice único `ux_prop_medio_portada` btree (propiedad_id) WHERE es_portada · índice `ix_prop_medio_orden` btree (propiedad_id, orden).

### MX-ENT-22 · Periodo de ocupación (`periodo_ocupacion`)

**Propósito:** Fechas de ocupación o reserva (P-05 disponibilidad con fecha; P-07 «fechas de ocupación»). **Grupo:** catalogo. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `propiedad_id` | `uuid` | no | FK → `propiedad` |  |
| `estado` | `estado_ocupacion` | no |  |  |
| `desde` | `date` | no |  |  |
| `hasta` | `date` | sí |  | Nulo = sin fecha de fin conocida |
| `rango` | `daterange` | sí | generada |  |
| `nota` | `text` | sí |  |  |
| `origen` | `origen_registro` | no | def. `'backoffice'` |  |
| `registrado_por` | `uuid` | sí | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_ocup_fechas` (CHECK) · `ex_ocup_solape` (EXCLUDE).

### MX-ENT-23 · Solicitud de publicación (`solicitud_publicacion`)

**Propósito:** Alta, cambio, disponibilidad o retiro pedido por un propietario; nada se publica sin aprobación (P-07; MX-RN-002). **Grupo:** propietarios. **Multi-idioma:** Los textos propuestos viajan en datos_propuestos por idioma.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `folio` | `varchar(20)` | no | único | SOL-AAAA-NNNN |
| `propietario_id` | `uuid` | no | FK → `propietario` |  |
| `propiedad_id` | `uuid` | sí | FK → `propiedad` | Nulo en un alta hasta su aprobación |
| `tipo` | `tipo_solicitud` | no |  |  |
| `estado` | `estado_solicitud` | no | def. `'borrador'` |  |
| `datos_propuestos` | `jsonb` | no | def. `'{}'::jsonb` | Campos y traducciones propuestos (se validan con esquema) |
| `paso_actual` | `smallint` | no | def. `1` | Paso del asistente (MX-SCR-028) |
| `enviada_en` | `timestamptz` | sí |  |  |
| `revisada_por` | `uuid` | sí | FK → `usuario` |  |
| `revisada_en` | `timestamptz` | sí |  |  |
| `motivo_rechazo` | `text` | sí |  |  |
| `version` | `integer` | no | def. `1` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_sol_propiedad` (CHECK) · `ck_sol_rechazo` (CHECK) · `ck_sol_enviada` (CHECK) · índice `ix_sol_bandeja` btree (estado, enviada_en) WHERE estado IN ('enviada', 'en_revision') · índice `ix_sol_propietario` btree (propietario_id, creado_en DESC).

### MX-ENT-24 · Medio de solicitud (`solicitud_medio`)

**Propósito:** Fotos subidas por el propietario dentro de una solicitud. **Grupo:** propietarios. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `solicitud_id` | `uuid` | no | PK; FK → `solicitud_publicacion` |  |
| `medio_id` | `uuid` | no | PK; FK → `medio` |  |
| `orden` | `smallint` | no | def. `0` |  |

**Restricciones e índices:** PK compuesta (solicitud_id, medio_id).

### MX-ENT-25 · Comentario de solicitud (`solicitud_comentario`)

**Propósito:** Historial: observaciones, respuestas, cambios de estado y notas internas. **Grupo:** propietarios. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `solicitud_id` | `uuid` | no | FK → `solicitud_publicacion` |  |
| `autor_id` | `uuid` | sí | FK → `usuario` | Nulo si lo genera el sistema |
| `tipo` | `tipo_comentario` | no |  |  |
| `estado_anterior` | `estado_solicitud` | sí |  |  |
| `estado_nuevo` | `estado_solicitud` | sí |  |  |
| `mensaje` | `text` | sí |  |  |
| `visible_propietario` | `boolean` | no | def. `true` | false en notas internas |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_com_interna` (CHECK) · índice `ix_com_solicitud` btree (solicitud_id, creado_en).

### MX-ENT-26 · Documento privado (`documento_privado`)

**Propósito:** Identidad, título o mandato del propietario; nunca se muestra en el portal (alcance comercial p. 03). **Grupo:** propietarios. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `propietario_id` | `uuid` | no | FK → `propietario` |  |
| `solicitud_id` | `uuid` | sí | FK → `solicitud_publicacion` |  |
| `propiedad_id` | `uuid` | sí | FK → `propiedad` |  |
| `tipo` | `tipo_documento_priv` | no |  |  |
| `almacenamiento_clave` | `text` | no | único | Volumen privado fuera de la raíz web |
| `nombre_original` | `varchar(255)` | no |  |  |
| `mime` | `varchar(60)` | no |  |  |
| `bytes` | `bigint` | no |  |  |
| `sha256` | `char(64)` | no |  |  |
| `cifrado` | `boolean` | no | def. `true` | Cifrado en reposo a nivel de archivo |
| `estado_revision` | `estado_revision_doc` | no | def. `'pendiente'` |  |
| `subido_por` | `uuid` | sí | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `ck_doc_mime` (CHECK) · `ck_doc_bytes` (CHECK) · índice `ix_doc_propietario` btree (propietario_id) · índice `ix_doc_solicitud` btree (solicitud_id).

### MX-ENT-27 · Mandato (`mandato`)

**Propósito:** Autorización del propietario con vigencia; al vencer despublica (Anexo I P-07). **Grupo:** propietarios. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `propiedad_id` | `uuid` | no | FK → `propiedad` |  |
| `propietario_id` | `uuid` | no | FK → `propietario` |  |
| `inicio` | `date` | no |  |  |
| `fin` | `date` | no |  |  |
| `estado` | `estado_mandato` | no | def. `'vigente'` |  |
| `documento_id` | `uuid` | sí | FK → `documento_privado` |  |
| `aviso_previo_enviado_en` | `timestamptz` | sí |  | Aviso de «por vencer» (MX-PEN-011) |
| `terminado_motivo` | `text` | sí |  |  |
| `creado_por` | `uuid` | sí | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_mandato_fechas` (CHECK) · `ck_mandato_terminado` (CHECK) · índice único `ux_mandato_vigente` btree (propiedad_id) WHERE estado = 'vigente' · índice `ix_mandato_fin` btree (fin) WHERE estado = 'vigente'.

### MX-ENT-28 · Documento legal (`documento_legal`)

**Propósito:** Versiones del aviso de privacidad, términos y política de cookies por idioma (LFPDPPP; MX-PEN-026). **Grupo:** privacidad. **Multi-idioma:** Una fila por idioma y versión.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `tipo` | `tipo_documento_legal` | no |  |  |
| `idioma` | `varchar(5)` | no | FK → `idioma` |  |
| `version` | `varchar(20)` | no |  |  |
| `titulo` | `varchar(160)` | no |  |  |
| `contenido_md` | `text` | no |  |  |
| `sha256` | `char(64)` | no |  | Prueba de qué texto aceptó el titular |
| `vigente_desde` | `timestamptz` | no |  |  |
| `publicado_por` | `uuid` | sí | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** único `uq_doc_legal` (tipo, idioma, version).

### MX-ENT-29 · Contacto (`contacto`)

**Propósito:** Persona interesada (deduplicada localmente por correo y teléfono, como en HubSpot H·2). **Grupo:** interesados. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `email` | `citext` | sí |  |  |
| `telefono_e164` | `varchar(16)` | sí |  |  |
| `nombre` | `varchar(80)` | no |  |  |
| `apellidos` | `varchar(120)` | sí |  |  |
| `idioma` | `varchar(5)` | no | FK → `idioma` |  |
| `pais_residencia` | `char(2)` | sí |  | ISO alfa-2, opcional |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |
| `anonimizado_en` | `timestamptz` | sí |  | Cancelación ARCO: se anonimiza, no se borra el lead |

**Restricciones e índices:** `ck_contacto_medio` (CHECK) · `ck_contacto_tel` (CHECK) · índice único `ux_contacto_email` btree (email) WHERE email IS NOT NULL AND anonimizado_en IS NULL · índice `ix_contacto_tel` btree (telefono_e164) WHERE telefono_e164 IS NOT NULL.

### MX-ENT-30 · Consentimiento (`consentimiento`)

**Propósito:** Evidencia del consentimiento no premarcado: versión del aviso, finalidades, fecha (MX-RN-014). **Grupo:** privacidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `contacto_id` | `uuid` | sí | FK → `contacto` |  |
| `usuario_id` | `uuid` | sí | FK → `usuario` |  |
| `documento_legal_id` | `uuid` | no | FK → `documento_legal` |  |
| `finalidades` | `text[]` | no |  | p. ej. {atencion_solicitud, envio_crm, comunicaciones_comerciales} |
| `otorgado` | `boolean` | no |  |  |
| `otorgado_en` | `timestamptz` | no | def. `now()` |  |
| `revocado_en` | `timestamptz` | sí |  |  |
| `ip_hash` | `char(64)` | sí |  | SHA-256 con sal; no se guarda la IP en claro |
| `user_agent` | `text` | sí |  |  |
| `url_origen` | `text` | sí |  |  |

**Restricciones e índices:** `ck_consent_titular` (CHECK) · `ck_consent_finalidades` (CHECK) · índice `ix_consent_contacto` btree (contacto_id).

### MX-ENT-31 · Lead (interesado) (`lead`)

**Propósito:** Cada solicitud de información, visita o contacto; se guarda antes de enviarse a HubSpot (MX-RN-010). **Grupo:** interesados. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `folio` | `varchar(20)` | no | único | LEAD-AAAA-NNNNN (se muestra al interesado) |
| `contacto_id` | `uuid` | no | FK → `contacto` |  |
| `tipo` | `tipo_lead` | no |  |  |
| `propiedad_id` | `uuid` | sí | FK → `propiedad` | Nulo en contacto general |
| `asesor_id` | `uuid` | sí | FK → `asesor` | Resultado de la regla de asignación (H·6) |
| `operacion` | `operacion_tipo` | sí |  |  |
| `presupuesto_min` | `numeric(14,2)` | sí |  |  |
| `presupuesto_max` | `numeric(14,2)` | sí |  |  |
| `moneda` | `moneda_codigo` | sí |  |  |
| `mensaje` | `text` | sí |  |  |
| `idioma` | `varchar(5)` | no | FK → `idioma` |  |
| `pagina_origen` | `text` | no |  | URL de la ficha o página |
| `referrer` | `text` | sí |  |  |
| `utm_source` | `varchar(120)` | sí |  |  |
| `utm_medium` | `varchar(120)` | sí |  |  |
| `utm_campaign` | `varchar(160)` | sí |  |  |
| `utm_term` | `varchar(160)` | sí |  |  |
| `utm_content` | `varchar(160)` | sí |  |  |
| `idempotency_key` | `uuid` | no | único | Generada en el cliente; un doble envío crea un solo lead (ESM v0.3) |
| `consentimiento_id` | `uuid` | no | FK → `consentimiento` |  |
| `estado_sync` | `estado_sync` | no | def. `'pending'` | Resumen del estado hacia HubSpot |
| `es_spam` | `boolean` | no | def. `false` | Marcado por el antispam; no se sincroniza |
| `ip_hash` | `char(64)` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_lead_presupuesto` (CHECK) · `ck_lead_propiedad` (CHECK) · índice `ix_lead_creado` btree (creado_en DESC) · índice `ix_lead_sync` btree (estado_sync) WHERE estado_sync IN ('pending', 'retry', 'failed') · índice `ix_lead_propiedad` btree (propiedad_id) · índice `ix_lead_asesor` btree (asesor_id).

### MX-ENT-32 · Visita (`visita`)

**Propósito:** Solicitud de visita desde la ficha; se envía a HubSpot como reunión (H·5). **Grupo:** interesados. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `lead_id` | `uuid` | no | FK → `lead`; único |  |
| `propiedad_id` | `uuid` | no | FK → `propiedad` |  |
| `fecha_preferida` | `date` | no |  |  |
| `franja` | `franja_horaria` | no |  |  |
| `fecha_alternativa` | `date` | sí |  |  |
| `franja_alternativa` | `franja_horaria` | sí |  |  |
| `comentario` | `text` | sí |  |  |
| `estado` | `estado_visita` | no | def. `'solicitada'` | La gestión vive en HubSpot; aquí solo actualización manual opcional |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_visita_alt` (CHECK) · índice `ix_visita_fecha` btree (fecha_preferida).

### MX-ENT-33 · Favorito (`favorito`)

**Propósito:** Favoritos en servidor: SOLO si se confirman cuentas de interesado (MX-PEN-017); por defecto viven en el dispositivo. **Grupo:** interesados. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `usuario_id` | `uuid` | no | PK; FK → `usuario` |  |
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** PK compuesta (usuario_id, propiedad_id).

### MX-ENT-34 · Configuración HubSpot (`integracion_hubspot`)

**Propósito:** Conexión única a la cuenta del cliente: token cifrado, pipelines, etapas, mapeos y regla (H·1, H·6). **Grupo:** integracion. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `smallint` | no | PK; def. `1` |  |
| `portal_id` | `varchar(20)` | sí |  | Hub ID de la cuenta |
| `metodo_auth` | `metodo_auth_hubspot` | sí |  | MX-PEN-020 / MX-ADR-010 |
| `token_cifrado` | `bytea` | sí |  | AES-256-GCM; la clave vive en el gestor de secretos del servidor |
| `token_ultimos4` | `char(4)` | sí |  | Solo para mostrar en el panel |
| `token_rotado_en` | `timestamptz` | sí |  |  |
| `token_rotar_antes` | `date` | sí |  | Rotación cada 6 meses (guía de arranque §2.2; PRE v1.3) |
| `scopes` | `text[]` | no | def. `'{}'` |  |
| `pipeline_renta_id` | `varchar(40)` | sí |  |  |
| `etapa_renta_inicial_id` | `varchar(40)` | sí |  |  |
| `pipeline_venta_id` | `varchar(40)` | sí |  | Igual al de renta si hay un solo pipeline (MX-PEN-021) |
| `etapa_venta_inicial_id` | `varchar(40)` | sí |  |  |
| `listings_habilitado` | `boolean` | no | def. `false` | Si es false: la propiedad se anota en contacto y negocio (alcance comercial H·4) |
| `mapeo_propiedades` | `jsonb` | no | def. `'{}'::jsonb` | Campo local -> nombre interno HubSpot (MX-PEN-023) |
| `regla_asignacion` | `regla_asignacion` | no | def. `'asesor_fijo'` | MX-PEN-024 |
| `asesor_predeterminado_id` | `uuid` | sí | FK → `asesor` |  |
| `activo` | `boolean` | no | def. `false` | Interruptor: con false los eventos esperan en cola |
| `verificado_en` | `timestamptz` | sí |  | Última prueba de conexión correcta |
| `actualizado_por` | `uuid` | sí | FK → `usuario` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_hs_singleton` (CHECK) · `ck_hs_activo` (CHECK).

### MX-ENT-35 · Mapeo HubSpot (`hubspot_mapeo`)

**Propósito:** Relación entre registros locales y objetos de HubSpot (evita duplicados; ESM «mapeo perdido»). **Grupo:** integracion. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `entidad_local` | `entidad_mapeable` | no |  |  |
| `entidad_local_id` | `uuid` | no |  |  |
| `objeto` | `objeto_hubspot` | no |  |  |
| `hubspot_id` | `varchar(32)` | no |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** único `uq_map_local` (entidad_local, entidad_local_id, objeto) · único `uq_map_remoto` (objeto, hubspot_id).

### MX-ENT-36 · Evento de salida (outbox) (`outbox_evento`)

**Propósito:** Cola transaccional de eventos hacia HubSpot con idempotencia, dependencias y reintentos (MX-RNF-005). **Grupo:** integracion. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` | event_id |
| `idempotency_key` | `varchar(120)` | no | único |  |
| `tipo` | `tipo_evento_sync` | no |  |  |
| `agregado_tipo` | `entidad_mapeable` | no |  |  |
| `agregado_id` | `uuid` | no |  |  |
| `depende_de_id` | `uuid` | sí | FK → `outbox_evento` | p. ej. el negocio espera al contacto |
| `payload` | `jsonb` | no |  | Datos mínimos; sin documentos privados |
| `estado` | `estado_sync` | no | def. `'pending'` |  |
| `intentos` | `smallint` | no | def. `0` |  |
| `max_intentos` | `smallint` | no | def. `8` |  |
| `proximo_intento_en` | `timestamptz` | no | def. `now()` |  |
| `bloqueado_hasta` | `timestamptz` | sí |  | Lease del worker (FOR UPDATE SKIP LOCKED) |
| `ultimo_error_codigo` | `varchar(40)` | sí |  |  |
| `ultimo_error_mensaje` | `text` | sí |  |  |
| `ignorado_motivo` | `text` | sí |  |  |
| `reintento_manual_por` | `uuid` | sí | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |
| `completado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `ck_outbox_intentos` (CHECK) · `ck_outbox_ignorado` (CHECK) · `ck_outbox_completado` (CHECK) · índice `ix_outbox_pendientes` btree (proximo_intento_en) WHERE estado IN ('pending', 'retry') · índice `ix_outbox_agregado` btree (agregado_tipo, agregado_id) · índice `ix_outbox_estado` btree (estado, creado_en DESC).

### MX-ENT-37 · Intento de sincronización (`sync_intento`)

**Propósito:** Traza de cada llamada a HubSpot (estado HTTP, duración, error) para el panel. **Grupo:** integracion. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `bigint` | no | PK; generada |  |
| `evento_id` | `uuid` | no | FK → `outbox_evento` |  |
| `numero` | `smallint` | no |  |  |
| `iniciado_en` | `timestamptz` | no | def. `now()` |  |
| `duracion_ms` | `integer` | sí |  |  |
| `http_status` | `smallint` | sí |  |  |
| `resultado` | `estado_sync` | no |  |  |
| `error_mensaje` | `text` | sí |  |  |
| `respuesta_resumen` | `jsonb` | sí |  | Respuesta recortada y sin datos personales |

**Restricciones e índices:** único `uq_intento` (evento_id, numero).

### MX-ENT-38 · Auditoría (`auditoria`)

**Propósito:** Registro de quién cambió qué y cuándo (alcance comercial p. 03; P-07 historial). **Grupo:** operacion. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `bigint` | no | PK; generada |  |
| `ocurrido_en` | `timestamptz` | no | def. `now()` |  |
| `actor_tipo` | `actor_tipo` | no |  |  |
| `actor_usuario_id` | `uuid` | sí | FK → `usuario` |  |
| `accion` | `varchar(40)` | no |  | crear, actualizar, publicar, aprobar, ver_documento, exportar… |
| `entidad` | `varchar(40)` | no |  |  |
| `entidad_id` | `uuid` | sí |  |  |
| `cambios` | `jsonb` | sí |  | Diferencia antes/después (sin secretos) |
| `ip` | `inet` | sí |  |  |
| `user_agent` | `text` | sí |  |  |
| `correlacion_id` | `uuid` | sí |  | Une la acción con logs y eventos de outbox |

**Restricciones e índices:** `ck_aud_actor` (CHECK) · índice `ix_aud_entidad` btree (entidad, entidad_id, ocurrido_en DESC) · índice `ix_aud_actor` btree (actor_usuario_id, ocurrido_en DESC).

### MX-ENT-39 · Notificación (`notificacion`)

**Propósito:** Avisos dentro del panel (propietario y backoffice). **Grupo:** operacion. **Multi-idioma:** El texto se genera en el idioma del destinatario.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | no | FK → `usuario` |  |
| `tipo` | `varchar(60)` | no |  | solicitud_recibida, cambios_solicitados, mandato_por_vencer… |
| `titulo` | `varchar(160)` | no |  |  |
| `cuerpo` | `text` | sí |  |  |
| `enlace` | `text` | sí |  |  |
| `datos` | `jsonb` | no | def. `'{}'::jsonb` |  |
| `leida_en` | `timestamptz` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** índice `ix_notif_usuario` btree (usuario_id, creado_en DESC) WHERE leida_en IS NULL.

### MX-ENT-40 · Plantilla de correo (`plantilla_correo`)

**Propósito:** Correos transaccionales por clave e idioma (P-06 «correos»). **Grupo:** operacion. **Multi-idioma:** Una fila por clave e idioma.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `clave` | `varchar(60)` | no | PK | interes_confirmacion, visita_confirmacion, solicitud_recibida… |
| `idioma` | `varchar(5)` | no | PK; FK → `idioma` |  |
| `asunto` | `varchar(200)` | no |  |  |
| `cuerpo_md` | `text` | no |  | Markdown con variables {folio}, {propiedad}… |
| `variables` | `text[]` | no | def. `'{}'` |  |
| `version` | `integer` | no | def. `1` |  |
| `actualizado_por` | `uuid` | sí | FK → `usuario` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** PK compuesta (clave, idioma).

### MX-ENT-41 · Envío de correo (`correo_envio`)

**Propósito:** Registro de cada correo enviado (estado, proveedor). **Grupo:** operacion. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `plantilla_clave` | `varchar(60)` | no | FK → `plantilla_correo` |  |
| `idioma` | `varchar(5)` | no | FK → `idioma` |  |
| `destinatario` | `citext` | no |  |  |
| `usuario_id` | `uuid` | sí | FK → `usuario` |  |
| `lead_id` | `uuid` | sí | FK → `lead` |  |
| `estado` | `estado_correo` | no | def. `'en_cola'` |  |
| `proveedor_mensaje_id` | `varchar(120)` | sí |  |  |
| `error` | `text` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `enviado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `fk_correo_plantilla` (FOREIGN KEY) · índice `ix_correo_estado` btree (estado, creado_en DESC).

### MX-ENT-42 · Exportación (`exportacion`)

**Propósito:** Exportaciones de datos del portal a CSV, Excel o JSON (PRE v2.5; acuerdo marco). **Grupo:** operacion. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `solicitada_por` | `uuid` | no | FK → `usuario` |  |
| `entidades` | `text[]` | no |  | propiedades, zonas, solicitudes, leads, visitas… |
| `formato` | `formato_exportacion` | no |  |  |
| `filtros` | `jsonb` | no | def. `'{}'::jsonb` |  |
| `incluye_datos_personales` | `boolean` | no | def. `false` | Requiere rol admin y queda auditado |
| `estado` | `estado_exportacion` | no | def. `'en_cola'` |  |
| `archivo_clave` | `text` | sí |  | Volumen privado; descarga con URL firmada |
| `bytes` | `bigint` | sí |  |  |
| `filas` | `integer` | sí |  |  |
| `error` | `text` | sí |  |  |
| `expira_en` | `timestamptz` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `completado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `ck_export_entidades` (CHECK).

### MX-ENT-43 · Configuración del sitio (`configuracion_sitio`)

**Propósito:** Parámetros editables: WhatsApp general, datos de contacto, idiomas activos, GA4, modo de contacto. **Grupo:** operacion. **Multi-idioma:** Valores traducibles como objeto {es, en, fr}.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `clave` | `varchar(80)` | no | PK |  |
| `valor` | `jsonb` | no |  |  |
| `descripcion` | `text` | sí |  |  |
| `es_secreto` | `boolean` | no | def. `false` | Los secretos no se guardan aquí: solo referencias |
| `actualizado_por` | `uuid` | sí | FK → `usuario` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_config_secreto` (CHECK).

### MX-ENT-44 · Solicitud ARCO (`solicitud_arco`)

**Propósito:** Registro de solicitudes de acceso, rectificación, cancelación u oposición (LFPDPPP). **Grupo:** privacidad. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `folio` | `varchar(20)` | no | único |  |
| `tipo` | `tipo_derecho_arco` | no |  |  |
| `estado` | `estado_arco` | no | def. `'recibida'` |  |
| `email` | `citext` | no |  |  |
| `nombre` | `varchar(160)` | no |  |  |
| `descripcion` | `text` | no |  |  |
| `idioma` | `varchar(5)` | no | FK → `idioma` |  |
| `contacto_id` | `uuid` | sí | FK → `contacto` |  |
| `recibida_en` | `timestamptz` | no | def. `now()` |  |
| `vence_en` | `date` | sí |  | Plazo legal: lo fija la validación legal (MX-PEN-026) |
| `respondida_en` | `timestamptz` | sí |  |  |
| `atendida_por` | `uuid` | sí | FK → `usuario` |  |
| `respuesta` | `text` | sí |  |  |

**Restricciones e índices:** `ck_arco_respuesta` (CHECK).

### MX-ENT-45 · Redirección (`redireccion`)

**Propósito:** Redirecciones 301/410 cuando cambia un slug o se archiva una ficha (P-08). **Grupo:** operacion. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `ruta_origen` | `text` | no | único |  |
| `ruta_destino` | `text` | sí |  |  |
| `codigo_http` | `smallint` | no | def. `301` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_redir_codigo` (CHECK) · `ck_redir_destino` (CHECK).

### MX-ENT-46 · Perfil de cliente (`perfil_cliente`)

**Propósito:** OC: perfil del usuario de tipo interesado con país y moneda preferidos (M07). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `usuario_id` | `uuid` | no | PK; FK → `usuario` |  |
| `contacto_id` | `uuid` | sí | FK → `contacto`; único | Vincula con el contacto de HubSpot si hubo leads previos |
| `moneda_preferida` | `moneda_codigo` | sí |  |  |
| `pais_residencia` | `char(2)` | sí |  |  |
| `recibe_alertas` | `boolean` | no | def. `false` | Nunca premarcado |
| `concierge_id` | `uuid` | sí | FK → `asesor` | Concierge asignado |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

### MX-ENT-47 · Colección (`coleccion`)

**Propósito:** OC: lista nombrada de propiedades del cliente, compartible (MX-SCR-303/304). **Grupo:** oc. **Multi-idioma:** Nombre libre del cliente, sin traducción.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | no | FK → `usuario` |  |
| `nombre` | `varchar(80)` | no |  |  |
| `token_compartir` | `char(32)` | sí | único | Enlace de solo lectura; nulo = privada |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** único `uq_coleccion_nombre` (usuario_id, nombre).

### MX-ENT-48 · Propiedad en colección (`coleccion_propiedad`)

**Propósito:** OC: relación N:M colección–propiedad. **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `coleccion_id` | `uuid` | no | PK; FK → `coleccion` |  |
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `orden` | `smallint` | no | def. `0` |  |
| `nota` | `varchar(240)` | sí |  |  |
| `agregada_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** PK compuesta (coleccion_id, propiedad_id).

### MX-ENT-49 · Búsqueda guardada (`busqueda_guardada`)

**Propósito:** OC: filtros guardados con alerta por correo (MX-SCR-305, MX-SCR-707). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | no | FK → `usuario` |  |
| `nombre` | `varchar(80)` | no |  |  |
| `filtros` | `jsonb` | no |  | Mismo esquema que los parámetros de la URL de búsqueda |
| `area_geojson` | `jsonb` | sí |  | Área dibujada en el mapa (MX-PEN-055) |
| `frecuencia` | `frecuencia_alerta` | no | def. `'sin_alerta'` |  |
| `ultima_alerta_en` | `timestamptz` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** índice `ix_busq_usuario` btree (usuario_id) WHERE eliminado_en IS NULL · índice `ix_busq_alerta` btree (frecuencia, ultima_alerta_en) WHERE frecuencia <> 'sin_alerta' AND eliminado_en IS NULL.

### MX-ENT-50 · Comparación (`comparacion`)

**Propósito:** OC: comparación persistida de 2 a 4 propiedades (MX-SCR-115). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | no | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

### MX-ENT-51 · Propiedad en comparación (`comparacion_propiedad`)

**Propósito:** OC: propiedades de una comparación (máximo 4 por regla de la aplicación). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `comparacion_id` | `uuid` | no | PK; FK → `comparacion` |  |
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `orden` | `smallint` | no | def. `0` |  |

**Restricciones e índices:** PK compuesta (comparacion_id, propiedad_id) · `ck_comp_orden` (CHECK).

### MX-ENT-52 · Conversación (`conversacion`)

**Propósito:** OC: hilo entre un cliente y su Concierge, opcionalmente sobre una propiedad (MX-SCR-308/309). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `cliente_id` | `uuid` | no | FK → `usuario` |  |
| `asesor_id` | `uuid` | no | FK → `asesor` |  |
| `propiedad_id` | `uuid` | sí | FK → `propiedad` |  |
| `estado` | `estado_conversacion` | no | def. `'abierta'` |  |
| `ultimo_mensaje_en` | `timestamptz` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** índice `ix_conv_cliente` btree (cliente_id, ultimo_mensaje_en DESC) · índice `ix_conv_asesor` btree (asesor_id, ultimo_mensaje_en DESC).

### MX-ENT-53 · Mensaje (`mensaje`)

**Propósito:** OC: mensaje de una conversación; puede embeber una tarjeta de propiedad. **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `conversacion_id` | `uuid` | no | FK → `conversacion` |  |
| `autor_id` | `uuid` | sí | FK → `usuario` | Nulo en mensajes de sistema |
| `tipo` | `tipo_mensaje` | no | def. `'texto'` |  |
| `cuerpo` | `text` | sí |  |  |
| `propiedad_id` | `uuid` | sí | FK → `propiedad` | Tarjeta embebida |
| `adjunto_clave` | `text` | sí |  | Volumen privado |
| `leido_en` | `timestamptz` | sí |  |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_msg_contenido` (CHECK) · `ck_msg_tipo` (CHECK) · índice `ix_msg_conv` btree (conversacion_id, creado_en).

### MX-ENT-54 · Etapa de journey (`journey_etapa`)

**Propósito:** OC: catálogo de las 7 etapas de Mi Journey (Búsqueda … MOVE IN Care). **Grupo:** oc. **Multi-idioma:** Nombre en journey_etapa.nombre_i18n (jsonb {es,en,fr}).

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `codigo` | `varchar(30)` | no | PK |  |
| `orden` | `smallint` | no | único |  |
| `nombre_i18n` | `jsonb` | no |  |  |
| `aplica_a` | `operacion_tipo` | sí |  | Nulo = venta y renta (MX-PEN-050) |

**Restricciones e índices:** `ck_jetapa_orden` (CHECK).

### MX-ENT-55 · Journey (`journey`)

**Propósito:** OC: recorrido de un cliente, opcionalmente ligado a una propiedad. **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `cliente_id` | `uuid` | no | FK → `usuario` |  |
| `propiedad_id` | `uuid` | sí | FK → `propiedad` |  |
| `etapa_codigo` | `varchar(30)` | no | FK → `journey_etapa` |  |
| `estado` | `estado_journey` | no | def. `'en_progreso'` |  |
| `siguiente_paso` | `varchar(160)` | sí |  |  |
| `iniciado_en` | `timestamptz` | no | def. `now()` |  |
| `actualizado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** índice `ix_journey_cliente` btree (cliente_id, actualizado_en DESC).

### MX-ENT-56 · Evento de journey (`journey_evento`)

**Propósito:** OC: actividad reciente en línea de tiempo. **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `bigint` | no | PK; generada |  |
| `journey_id` | `uuid` | no | FK → `journey` |  |
| `tipo` | `tipo_evento_journey` | no |  |  |
| `propiedad_id` | `uuid` | sí | FK → `propiedad` |  |
| `detalle` | `text` | sí |  |  |
| `ocurrido_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** índice `ix_jevento` btree (journey_id, ocurrido_en DESC).

### MX-ENT-57 · Verificación de propiedad (`verificacion_propiedad`)

**Propósito:** OC: estado de verificación y checklist (check rojo de la ficha; MX-SCR-127/629). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `estado` | `estado_verif_propiedad` | no | def. `'sin_verificar'` |  |
| `checklist` | `jsonb` | no | def. `'{}'::jsonb` |  |
| `verificada_por` | `uuid` | sí | FK → `usuario` |  |
| `verificada_en` | `timestamptz` | sí |  |  |
| `vigente_hasta` | `date` | sí |  |  |

**Restricciones e índices:** `ck_verif_fecha` (CHECK).

### MX-ENT-58 · Factor de score (`score_factor`)

**Propósito:** OC: catálogo de los 10 factores del MOVE IN SCORE con peso. **Grupo:** oc. **Multi-idioma:** Nombre en nombre_i18n.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `clave` | `varchar(40)` | no | PK |  |
| `nombre_i18n` | `jsonb` | no |  |  |
| `peso` | `numeric(5,2)` | no |  |  |
| `orden` | `smallint` | no |  |  |
| `activo` | `boolean` | no | def. `true` |  |

**Restricciones e índices:** `ck_factor_peso` (CHECK).

### MX-ENT-59 · Score de propiedad (`propiedad_score`)

**Propósito:** OC: puntaje 0–100 calculado con su desglose por factor. **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `puntaje` | `smallint` | no |  |  |
| `desglose` | `jsonb` | no | def. `'{}'::jsonb` | {factor_clave: puntaje} |
| `calculado_en` | `timestamptz` | no | def. `now()` |  |

**Restricciones e índices:** `ck_score_rango` (CHECK).

### MX-ENT-60 · Distintivo de propiedad (`distintivo_propiedad`)

**Propósito:** OC: MOVE IN SELECT, NUEVO o destacado con vigencia. **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `propiedad_id` | `uuid` | no | FK → `propiedad` |  |
| `tipo` | `tipo_distintivo` | no |  |  |
| `desde` | `date` | no | def. `current_date` |  |
| `hasta` | `date` | sí |  |  |
| `asignado_por` | `uuid` | sí | FK → `usuario` |  |

**Restricciones e índices:** `ck_dist_fechas` (CHECK) · índice `ix_dist_propiedad` btree (propiedad_id, tipo).

### MX-ENT-61 · Moneda por país (`pais_moneda`)

**Propósito:** OC: monedas habilitadas por país con una principal (MX-SCR-608; MX-PEN-056). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `pais_id` | `uuid` | no | PK; FK → `pais` |  |
| `moneda` | `moneda_codigo` | no | PK |  |
| `es_principal` | `boolean` | no | def. `false` |  |

**Restricciones e índices:** PK compuesta (pais_id, moneda) · índice único `ux_pais_moneda_principal` btree (pais_id) WHERE es_principal.

### MX-ENT-62 · Tipo de cambio (`tipo_cambio`)

**Propósito:** OC: tasa de referencia para mostrar importes en otra moneda (MX-PEN-057). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `moneda_origen` | `moneda_codigo` | no |  |  |
| `moneda_destino` | `moneda_codigo` | no |  |  |
| `tasa` | `numeric(18,8)` | no |  |  |
| `fuente` | `varchar(80)` | no |  |  |
| `vigente_desde` | `timestamptz` | no |  |  |
| `registrado_por` | `uuid` | sí | FK → `usuario` |  |

**Restricciones e índices:** único `uq_tc` (moneda_origen, moneda_destino, vigente_desde) · `ck_tc_distintas` (CHECK) · `ck_tc_tasa` (CHECK).

### MX-ENT-63 · Precio alterno (`precio_alterno`)

**Propósito:** OC: precio capturado en una segunda moneda para el mismo inmueble (MX-PEN-057). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `propiedad_id` | `uuid` | no | PK; FK → `propiedad` |  |
| `moneda` | `moneda_codigo` | no | PK |  |
| `precio` | `numeric(14,2)` | no |  |  |

**Restricciones e índices:** PK compuesta (propiedad_id, moneda) · `ck_pa_precio` (CHECK).

### MX-ENT-64 · Historial de precio (`historial_precio`)

**Propósito:** OC: cambios de precio para «bajó de precio» y alertas (MX-PEN-058). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `bigint` | no | PK; generada |  |
| `propiedad_id` | `uuid` | no | FK → `propiedad` |  |
| `precio` | `numeric(14,2)` | no |  |  |
| `moneda` | `moneda_codigo` | no |  |  |
| `cambiado_en` | `timestamptz` | no | def. `now()` |  |
| `cambiado_por` | `uuid` | sí | FK → `usuario` |  |

**Restricciones e índices:** índice `ix_hprecio` btree (propiedad_id, cambiado_en DESC).

### MX-ENT-65 · Documento de cliente (`documento_cliente`)

**Propósito:** OC: documentos que el cliente sube o recibe en su área (MX-SCR-310). **Grupo:** oc. **Multi-idioma:** No aplica.

| Campo | Tipo PostgreSQL | Nulo | Clave / defecto | Descripción |
|---|---|---|---|---|
| `id` | `uuid` | no | PK; def. `gen_random_uuid()` |  |
| `usuario_id` | `uuid` | no | FK → `usuario` |  |
| `journey_id` | `uuid` | sí | FK → `journey` |  |
| `tipo` | `tipo_documento_cliente` | no |  |  |
| `almacenamiento_clave` | `text` | no | único | Volumen privado, cifrado |
| `nombre_original` | `varchar(255)` | no |  |  |
| `mime` | `varchar(60)` | no |  |  |
| `bytes` | `bigint` | no |  |  |
| `subido_por` | `uuid` | sí | FK → `usuario` |  |
| `creado_en` | `timestamptz` | no | def. `now()` |  |
| `eliminado_en` | `timestamptz` | sí |  |  |

**Restricciones e índices:** `ck_doccli_bytes` (CHECK) · índice `ix_doccli_usuario` btree (usuario_id).

# Arquitectura

> _[Nota comercial omitida en la copia del repositorio.]_

## Contexto

```mermaid
flowchart LR
  V["Visitante"] --> P["Portal web y PWA"]
  PR["Propietario"] --> P
  AD["Equipo de MOVE IN"] --> B["Backoffice y CMS"]
  P --> API["API del portal"]
  B --> API
  API --> DB["PostgreSQL 16"]
  API --> W["Worker de salida"]
  W --> H["HubSpot CRM"]
  API --> M["Correo transaccional"]
  P --> T["Proveedor de teselas"]
  P --> G["GA4 con consentimiento"]
```

## Contenedores

```mermaid
flowchart TD
  RP["Proxy inverso con HTTPS"] --> WEB["apps/web: Next.js"]
  RP --> ADM["apps/admin: Next.js"]
  WEB --> DB["PostgreSQL 16 en el VPS del cliente"]
  ADM --> DB
  WRK["apps/worker"] --> DB
  WRK --> HS["HubSpot"]
  WRK --> SMTP["Proveedor de correo"]
  ADM --> FS["Almacen de medios y documentos"]
  WEB --> FS
```

Monorepo con `apps/web`, `apps/admin` y `apps/worker`; despliegue con Docker Compose y proxy inverso. PostgreSQL corre en el servidor del cliente, no en un servicio administrado (ADR-003).

## Integración con HubSpot (H-01)

Un solo sentido: del portal a HubSpot. Los eventos se guardan en una cola dentro de PostgreSQL y un worker los procesa con `FOR UPDATE SKIP LOCKED` (ADR-007).

| Dato del portal | Objeto de HubSpot | Regla |
|---|---|---|
| Interesado | Contact | Deduplicación por correo y teléfono E.164 |
| Lead de interés o de visita | Deal | Pipeline y etapa inicial configurables (MX-PEN-021) |
| Propiedad | Listing | Alternativa: nota en el contacto o negocio (MX-PEN-022) |
| Visita solicitada | Reunión | La confirmación se hace en HubSpot |
| Asesor | Propietario del contacto | Según regla de asignación (MX-PEN-024) |

| Aspecto | Diseño |
|---|---|
| Estados | pending, processing, success, retry, failed, ignored |
| Idempotencia | `idempotency_key` por evento |
| Reintentos | Backoff creciente; respeta el límite de HubSpot (429) |
| Autenticación | Token cifrado en el servidor, rotación cada 6 meses; nunca llega al navegador (MX-RNF-016) |
| Método | Service Key o app de Projects, sin aplicaciones privadas heredadas (MX-RNF-006); MX-PEN-020 |
| Reglas | MX-RN-009: el frontend nunca llama a HubSpot. MX-RN-010: el lead se guarda local primero |

> **PEN-020.** La especificación ESM v0.3 (Service Key o app de Projects, sin legacy) y la presentación v1.3 («app privada») difieren; no se resuelve aquí.

## Errores y reintentos

Un fallo de HubSpot nunca pierde el lead: queda en la cola y el administrador lo ve en MX-SCR-616. Los errores permanentes pasan a `failed` y requieren acción manual; los temporales vuelven a `retry`.

## Seguridad

| Tema | Diseño |
|---|---|
| Verificación | OWASP ASVS 5.0 nivel 2 como objetivo (MX-RNF-009) |
| Sesiones | Cookie HttpOnly y SameSite; contraseñas con Argon2id; TOTP para administración (ADR-008) |
| Autorización | Por rol, validada en servidor en cada operación |
| Archivos | Documentos privados con URL firmada y acceso auditado |
| Entradas | Validación en servidor, consultas parametrizadas, límite de intentos y anti-spam en formularios |
| Secretos | Solo en el servidor y cifrados (MX-RNF-016) |

## Privacidad

> **Guía técnica, no asesoría legal.** La LFPDPPP (México) aplica al portal; la Ley 172-13 (República Dominicana) aplica al tratamiento interno de Viltrum Tek. La validación legal es pendiente (MX-PEN-026).

- Aviso de privacidad integral y simplificado, versionado por idioma; consentimiento no premarcado y registrado con versión del aviso (MX-RN-014).
- Derechos ARCO con folio y responsable (MX-PEN-027).
- El cliente es el responsable de los datos y Viltrum Tek es encargado, según el Anexo IV del borrador.
- Cookies: GA4 se carga solo con consentimiento. Retención de datos pendiente (MX-PEN-043).
- La reforma mexicana de 2025 se menciona como conocimiento general y debe validarse.

## Rendimiento y observabilidad

Objetivos SUPUESTOS (MX-RNF-007): LCP ≤ 2.5 s, INP ≤ 200 ms y CLS ≤ 0.1 en percentil 75 móvil. Imágenes en varios tamaños y formatos modernos; mapa y galería con carga diferida. Logs estructurados con correlación y sin datos personales, retención de 90 días (MX-RNF-015).

## Despliegue y respaldos

Docker Compose con proxy inverso, entornos de desarrollo y producción, respaldo diario automático por I-03 (RPO ≤ 24 h, MX-RNF-013). El respaldo fuera del servidor y el RTO están pendientes (MX-PEN-042 y 044).

## Decisiones de arquitectura (ADR)

Todas son propuestas del diseño (SUPUESTO) salvo donde la fuente las fija.

| ID | Decisión | Elegida | Alternativas |
|---|---|---|---|
| ADR-001 | Frontend web y PWA | Next.js con TypeScript, Tailwind CSS, shadcn/ui sobre Radix; el frontend consume la API por contrato documentado y no importa código de servidor. | Astro; Nuxt; WordPress con tema; SPA pura |
| ADR-002 | Backend, CMS Studio y worker | Un monorepo con apps/web (portal), apps/admin (CMS Studio y paneles), apps/worker (integración y jobs) y paquetes compartidos; CMS propio sobre las tablas del modelo, sin CMS headless de terceros. | Payload, Strapi o Directus como CMS; backend separado en otro lenguaje |
| ADR-003 | Base de datos | PostgreSQL 16 en el VPS del cliente, sin plataforma gestionada de terceros. | Supabase (nube o autoalojado); MySQL; SQLite |
| ADR-004 | Multi-idioma | Tablas *_traduccion con FK a idioma para texto largo y buscable; jsonb {es,en,fr} solo en catálogos pequeños de configuración; slug por idioma único. | Columnas por idioma (es/en/fr); un solo jsonb por entidad; servicio externo de traducción |
| ADR-005 | Geoespacial | lat/lng numéricos con índice B-tree compuesto para la caja del mapa (V1); PostGIS opcional con columna geography generada e índice GiST si se necesitan radios o polígonos (dibujar área, OC). | PostGIS desde el inicio; geohash |
| ADR-006 | Mapas y teselas | Leaflet con agrupación de pines en cliente y capa de abstracción para poder migrar a MapLibre GL; proveedor de teselas por decidir (MX-PEN-006) con atribución y caché; fallback a lista. | MapLibre GL desde el inicio; Google Maps; Mapbox |
| ADR-007 | Cola de integración | Patrón outbox en PostgreSQL y worker con FOR UPDATE SKIP LOCKED, backoff exponencial, idempotency_key y estados PENDING, PROCESSING, SUCCESS, RETRY, FAILED, IGNORED. | Redis con BullMQ; RabbitMQ; llamada directa desde la API |
| ADR-008 | Autenticación y sesiones | Sesiones de servidor con cookie HttpOnly, SameSite y Secure; contraseñas con Argon2id; TOTP obligatorio para administración y soporte; invitación para usuarios internos y propietarios. | JWT en el cliente; Auth0; Supabase Auth |
| ADR-009 | Favoritos | Favoritos en el dispositivo (IndexedDB/localStorage) sin cuenta; si se contrata M07, se sincronizan con la cuenta al iniciar sesión (tabla favorito). | Solo con cuenta; solo local para siempre |
| ADR-010 | Autenticación con HubSpot | Decidir entre Service Key (solo salida) y app de Projects (si hay webhooks); token cifrado AES-256-GCM en servidor con clave fuera de la base; sin legacy private apps hasta resolver MX-PEN-020. | App privada legacy; OAuth multicuenta |
| ADR-011 | Almacenamiento de medios y documentos | Disco del VPS con dos volúmenes: público (fotos con variantes AVIF/WebP/JPEG servidas por el proxy con caché) y privado (documentos, cifrados, URL firmadas). | S3-compatible o R2 con CDN; base de datos |
| ADR-012 | Correo transaccional | Servicio de correo por API/SMTP con dominio remitente verificado (SPF, DKIM, DMARC); plantillas por clave e idioma en la base. | Correo del VPS; HubSpot Marketing |
| ADR-013 | Despliegue y respaldos | Contenedores con Docker Compose y proxy inverso con TLS automático en el VPS; CI para pruebas y despliegue reversible; respaldo diario del servidor (I-03) más volcado lógico nocturno de PostgreSQL. | Kubernetes; PaaS |
| ADR-014 | Jobs programados | El worker ejecuta jobs periódicos: vencimiento de mandatos y despublicación, avisos previos, caducidad de exportaciones y depuración; evalúan fechas en la zona horaria del país del inmueble. | Cron del sistema; funciones en la API |
| ADR-015 | Sistema de diseño | Tokens W3C (tokens.json) a variables CSS (tokens.css) a preset de Tailwind y tema shadcn; la marca solo se aplica por tokens y los componentes no llevan valores fijos. | Tema aislado por componente; librería de terceros completa |
| ADR-016 | Moneda | El precio se guarda en la moneda declarada por inmueble, sin conversión automática en V1; el tipo de cambio y el precio alterno viven en el bloque OC. | Conversión en vivo; una sola moneda |

| ID | Consecuencias | Fuente |
|---|---|---|
| ADR-001 | Renderizado en servidor para SEO (P-08) y buenos Core Web Vitals; coincide con el stack de la fábrica y deja el frontend separable (MX-PEN-064). | Blueprint Viltrum (React/Next.js/TypeScript; shadcn-style); SUPUESTO |
| ADR-002 | Control total de borrador/publicado, mandatos y auditoría; más código propio (justificado por el flujo P-07, que un CMS genérico no cubre). | Blueprint Viltrum (monorepo apps/{web,admin,worker}); SUPUESTO |
| ADR-003 | Cumple que la base viva en infraestructura a nombre del cliente (adenda cl. 13.1 y 23.1); sin costo adicional; el equipo opera migraciones y respaldos. | _[detalle comercial omitido en la copia del repositorio]_ |
| ADR-004 | Añadir un idioma no cambia el esquema; consultas con join por idioma y respaldo al español; más tablas pero integridad referencial. | Anexo I P-06; SUPUESTO |
| ADR-005 | Sin dependencia de extensión en V1; el filtro por polígono (OC) puede resolverse en aplicación o activando PostGIS. | Anexo I P-03; SUPUESTO |
| ADR-006 | Coincide con el prototipo (Leaflet) y evita costo por vista; MapLibre se evalúa si hay mapas vectoriales. | Anexo I P-03; prototipo; SUPUESTO |
| ADR-007 | Atómico con el guardado del lead (MX-RN-010), sin servicio extra en un VPS pequeño; el rendimiento es suficiente para el volumen esperado. | MX-ESM-R01 v0.3 §04; MX-RNF-005 |
| ADR-008 | Revocación inmediata y menos superficie en el navegador; sin costo de un proveedor de identidad. | OWASP ASVS (nivel 2 objetivo); SUPUESTO |
| ADR-009 | Cumple P-04 sin cuentas ni datos personales; se pierden al borrar el navegador (se avisa). | Anexo I P-04; MX-PEN-017 |
| ADR-010 | V1 es solo de salida: Service Key basta; si llega la sincronización inversa se migra a Projects. | MX-ESM-R01 v0.3 §04; MX-RNF-006 |
| ADR-011 | Sin costo adicional y dentro de los 100 GB (MX-RNF-002); el CDN externo y la copia fuera del VPS son decisión de costo (MX-PEN-042). | Anexo I I-01; SUPUESTO |
| ADR-012 | Entregabilidad; el proveedor y su costo se deciden en MX-PEN-028. | Anexo I P-06; SUPUESTO |
| ADR-013 | Simple y operable en un VPS; el volcado lógico permite restaurar solo la base. | Anexo I S-02, I-03; SUPUESTO |
| ADR-014 | Un solo lugar de operación con registro en auditoría; los fallos aparecen en el panel. | Anexo I P-07; SUPUESTO |
| ADR-015 | Cambios de marca sin tocar componentes; coincide con el prototipo y el Blueprint (tokens, Storybook). | ADDENDUM 2-dic-2026; Blueprint Viltrum |
| ADR-016 | Evita precios incoherentes; la conversión visual depende de MX-PEN-003 y 057. | MX-PEN-003, 057; SUPUESTO |

# Requisitos

Los requisitos reutilizan los identificadores del registro. Los nuevos se marcan **NUEVO (propuesto en DIS v0.1)**. Prioridad: OBLIGATORIO, IMPORTANTE, DESEABLE o EXCLUIDO. Alcance: INCLUIDO, AJUSTE, NUEVO, POR CONFIRMAR, FUTURO.

## M01 · Portal público y PWA

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RF-M01-001 | Catálogo de propiedades con buscador por zona y tipología | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-01; TRQ v2.4 (R01 03:52) (P-01) |
| MX-RF-M01-002 | Mapa de propiedades en renta y en venta, al estilo Airbnb (patrón de interacción, no marca) | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-03; CTX01 00:22–00:35; dirección de diseño 2-dic-2026 (P-03) |
| MX-RF-M01-003 | Filtros por recámaras, metros, precio y admisión de mascotas | _[detalle comercial omitido en la copia del repositorio]_ |
| MX-RF-M01-004 | Búsqueda por presupuesto y zona | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-01; TRQ v2.4 (R01 15:25) (P-01) |
| MX-RF-M01-005 | Disponibilidad de la propiedad marcable por un lapso («no disponible hasta») | OBLIGATORIO | INCLUIDO | CONFIRMADO (visualización: MX-PEN-005) | Anexo I P-05; alcance comercial P-05 (P-05) |
| MX-RF-M01-006 | Ficha de propiedad con multimedia, datos clave, amenidades y condiciones | OBLIGATORIO | INCLUIDO | CONFIRMADO (campos: MX-PEN-031) | Anexo I P-02; TRQ v2.4 (R01 26:45) (P-02) |
| MX-RF-M01-007 | Videos de las propiedades alojados en YouTube y reproducidos en el portal | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-02; MX-RN-004; alcance comercial |
| MX-RF-M01-008 | Cuenta de usuario opcional con favoritos (la referencia del cliente muestra un área de cliente completa) | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-017, MX-PEN-045) | TRQ v2.4; Anexo I P-04 solo dice «favoritos»; referencia visual del cliente 3/5 (P-04) |
| MX-RF-M01-009 | Consulta por WhatsApp o cita desde la ficha, conectada al CRM | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-02 y H-01 (visitas); alcance comercial H·5 (P-02, H-01) |
| MX-RF-M01-010 | Formulario de contacto que registra el lead antes de dar el teléfono | IMPORTANTE | POR CONFIRMAR | PEN (MX-PEN-015; MX-CONF-002) | TRQ v2.4 (R01 31:36); MX-CONF-002 (P-02) |
| MX-RF-M01-011 | Varias zonas y países: inicio en Punta Cana, luego otras ciudades de RD y México | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-05 («zonas, países»); alcance comercial «Crecimiento previsto»; CTX01 01:38 (P-05) |
| MX-RF-M01-012 | Búsqueda al mover el mapa: la lista se filtra por el área visible, con interruptor activable **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-03 (P-03) |
| MX-RF-M01-013 | Pines con precio, agrupación de pines (clustering) y distinción venta/renta por color, forma y texto **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (agrupación: SUPUESTO) | Anexo I P-03 (P-03) |
| MX-RF-M01-014 | Lista y mapa sincronizados: resaltado cruzado tarjeta ↔ pin al pasar el cursor o enfocar **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-03 (P-03) |
| MX-RF-M01-015 | Filtro por operación (venta o renta) y por tipo de inmueble **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-01 y P-03 (P-01, P-03) |
| MX-RF-M01-016 | Ordenamiento de resultados (recomendados, precio, más recientes) y carga por bloques **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Propuesta DIS v0.1 sobre P-01 (P-01) |
| MX-RF-M01-017 | URL compartible que conserva filtros, encuadre del mapa, orden e idioma **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Propuesta DIS v0.1 sobre P-01, P-03 y P-08 (P-01, P-03, P-08) |
| MX-RF-M01-018 | Galería de fotos con lightbox (teclado, gestos, contador) y foto protagonista **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-02 (P-02) |
| MX-RF-M01-019 | Recorrido 360 aportado por el cliente (Matterport, Kuula u otro) embebido en la ficha **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | INCLUIDO | CONFIRMADO | Anexo I P-02 («recorridos 360 del cliente incluidos»); alcance comercial cortesías (P-02) |
| MX-RF-M01-020 | Formulario de interés en la ficha con consentimiento no premarcado; crea un lead local antes del envío **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-02 y H-01; alcance comercial H·8; PRE v1.3 lámina 22 (P-02, H-01) |
| MX-RF-M01-021 | Agendar visita desde la ficha con fecha y franja preferidas **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (modalidad: MX-PEN-016) | Anexo I P-02 y H-01; alcance comercial H·5 (P-02, H-01) |
| MX-RF-M01-022 | Botón de WhatsApp con mensaje prellenado (código y enlace de la propiedad) hacia el asesor responsable **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-02; TRQ v2.4 (R01 27:04) (P-02) |
| MX-RF-M01-023 | PWA instalable desde el navegador (manifest, service worker, icono), sin tiendas **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-04 (P-04) |
| MX-RF-M01-024 | Favoritos guardados en el dispositivo, sin cuenta **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | SUPUESTO (MX-ADR-009; MX-PEN-017) | Anexo I P-04 («favoritos») (P-04) |
| MX-RF-M01-025 | Modo sin conexión: fichas visitadas y favoritos disponibles; aviso offline; formularios se reintentan al volver **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Anexo I P-04 («carga rápida») (P-04) |
| MX-RF-M01-026 | Portal en 3 idiomas con selector, URL por idioma, hreflang y respaldo al español **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (idiomas: MX-PEN-002; versión: MX-PEN-001) | Anexo I P-06; alcance comercial P-06 dice 2 idiomas (P-06) |
| MX-RF-M01-027 | SEO técnico: metadatos por página, sitemap.xml, robots, tarjetas para redes y datos estructurados **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (datos estructurados: SUPUESTO) | Anexo I P-08 (P-08) |
| MX-RF-M01-028 | Google Analytics 4 y Search Console, cargados solo con consentimiento de cookies **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (consentimiento: SUPUESTO) | Anexo I P-08 (P-08) |
| MX-RF-M01-029 | Aviso de privacidad (integral y simplificado), términos y preferencias de cookies en los idiomas del portal **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (textos: MX-PEN-026) | Guía de arranque §2.2 req. 8; PRE v1.3 láminas 22–24 (H-01, P-06) |
| MX-RF-M01-030 | Canal para ejercer derechos ARCO desde el portal **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO (MX-PEN-026) | LFPDPPP (guía técnica); BPR-R03 n.º 17 |
| MX-RF-M01-031 | Ficha no disponible: rentada con fecha de regreso, vendida o retirada, con propiedades similares **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO (MX-PEN-005) | Anexo I P-05; BPR-R03 n.º 3 (P-05) |
| MX-RF-M01-032 | Precio con la moneda declarada por inmueble, sin conversión automática **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | AJUSTE | SUPUESTO (MX-PEN-003) | BPR-R03 n.º 26; PRE v2.5 pregunta 11 (P-01) |
| MX-RF-M01-033 | Página «Publica tu inmueble» que explica el proceso y lleva al registro del propietario **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Anexo I P-07; alcance comercial p. 03 (P-07) |
| MX-RF-M01-034 | Contacto general (sin propiedad) que crea un lead **NUEVO (propuesto en DIS v0.1)** | DESEABLE | AJUSTE | SUPUESTO | Propuesta DIS v0.1 sobre H-01 (H-01) |
| MX-RF-M01-035 | Inicio con buscador, accesos por zona y operación, y propiedades destacadas **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Propuesta DIS v0.1 sobre P-01 y S-01 (P-01, S-01) |
| MX-RF-M01-036 | Página institucional (nosotros) con textos aportados por el cliente **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-040) | Contrapropuesta («páginas»); PRE v2.5: lo adicional se cotiza |
| MX-RF-M01-037 | MOVE IN SCORE numérico (10 factores) en tarjetas y ficha. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-051) | Referencia visual del cliente 1/5 y 2/5; no figura en Anexo I |
| MX-RF-M01-038 | Distintivo MOVE IN SELECT y badge NUEVO en tarjetas y ficha. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-051) | Referencia visual del cliente 1/5 y 2/5; benchmark (niveles de destaque) |
| MX-RF-M01-039 | Verificación de propiedad (check rojo y página explicativa). Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-052) | Referencia visual del cliente 2/5 |
| MX-RF-M01-040 | Modo Inversionista (filtros y vista de rentabilidad). Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-053) | Referencia visual del cliente 1/5 (chip «Inversionista») |
| MX-RF-M01-041 | Dibujar área en el mapa como filtro de búsqueda. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-055) | Referencia visual del cliente 1/5; benchmark (Zillow, Idealista) |
| MX-RF-M01-042 | Buscador con Fechas y Huéspedes (choca con renta a largo plazo). Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-054; MX-CONF-006 propuesto) | Referencia visual del cliente 1/5 frente a MX-RN-001 |
| MX-RF-M01-043 | Multi-país con República Dominicana además de México en V1. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | POR CONFIRMAR | PEN (MX-PEN-056) | Referencia visual del cliente 1/5 (nota sobre USD o DOP); MX-RF-M01-011; Anexo I P-05 («países») (P-05) |
| MX-RF-M01-044 | Multi-moneda MXN/USD/DOP con tipo de cambio de referencia. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | POR CONFIRMAR | PEN (MX-PEN-003, MX-PEN-057) | Referencia visual del cliente 1/5; BPR-R03 n.º 26 |
| MX-RF-M01-045 | Historial y bajada de precio en tarjeta y ficha. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-058) | Benchmark (Lamudi, Zillow) |
| MX-RF-M01-046 | Estadísticas de mercado (precio por m², evolución) como contenido de zona. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-058) | Benchmark (Lamudi) |
| MX-RF-M01-047 | Splash de carga PWA, skeletons por patrón y estados vacío/error/offline en cada vista **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | INCLUIDO | CONFIRMADO (detalle visual: SUPUESTO) | Anexo I P-04 («carga rápida»); inventario maestro MX-SCR-001, 002, 005 (P-04) |
| MX-RF-M01-048 | Fallback a lista cuando el mapa no carga (proveedor de teselas caído) **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Benchmark (quisqueyahome.com, verificado 2-dic-2026); Anexo I P-03 (P-03) |

## M02 · CMS Studio

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RF-M02-001 | Gestión del catálogo desde el CMS | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-05; TRQ v2.4 (R01 08:56) (P-05) |
| MX-RF-M02-002 | Editor de propiedad con flujo borrador → publicado, vista previa y control de edición concurrente **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-05 («borrador y publicado») (P-05) |
| MX-RF-M02-003 | Lista de verificación de información obligatoria antes de publicar **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (lista: MX-PEN-031) | MX-RN-003; TRQ v2.4 (R01 16:57) (P-05) |
| MX-RF-M02-004 | Estados de disponibilidad (disponible, pausada, reservada, rentada, vendida, pendiente de reconfirmar) con fecha **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-05; alcance comercial p. 03 «Estados del inmueble» (P-05, P-07) |
| MX-RF-M02-005 | Zonas y países jerárquicos con centro y encuadre del mapa **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-05 (P-05) |
| MX-RF-M02-006 | Biblioteca de medios: carga múltiple, optimización, orden, portada y texto alternativo por idioma **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (formatos: SUPUESTO) | Anexo I P-05 («medios») (P-05) |
| MX-RF-M02-007 | Catálogo de amenidades traducible con iconos **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (lista: MX-PEN-032) | Anexo I P-02 (P-02, P-05) |
| MX-RF-M02-008 | Traducciones por campo en 3 idiomas con indicador de completitud **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-06 (traducción a cargo del cliente o terceros) (P-06) |
| MX-RF-M02-009 | Usuarios del backoffice sin límite, por invitación, con 2FA para administración y soporte **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (2FA: SUPUESTO) | alcance comercial cond. 01 («Usuarios del CMS sin límite») (P-05) |
| MX-RF-M02-010 | Registro de auditoría consultable: quién cambió qué y cuándo **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-07 («historial»); alcance comercial p. 03 (P-07, P-05) |
| MX-RF-M02-011 | Exportación de datos del portal a CSV, Excel o JSON **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | CONFIRMADO (alcance: MX-PEN-034) | PRE v2.5 lámina 04 y 10; acuerdo marco; alcance comercial (PROPUESTA) |
| MX-RF-M02-012 | Bandeja de interesados y solicitudes de visita con su estado de envío a HubSpot **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | MX-RN-010; alcance comercial H·8 (H-01) |
| MX-RF-M02-013 | Plantillas de correo transaccional en los idiomas del portal **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (edición en CMS: SUPUESTO) | Anexo I P-06 («correos») (P-06) |
| MX-RF-M02-014 | Configuración del sitio: WhatsApp general, datos de contacto, idiomas activos, GA4 y modo de contacto **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Propuesta DIS v0.1 sobre P-02, P-06 y P-08 (P-02, P-06, P-08) |
| MX-RF-M02-015 | Gestión de asesores: alta, baja, WhatsApp y vínculo con el usuario (owner) de HubSpot **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (regla: MX-PEN-024) | Anexo I H-01 («origen/asesor»); guía de arranque §2.2 req. 7 (H-01) |
| MX-RF-M02-016 | Registro y seguimiento de solicitudes ARCO en el backoffice **NUEVO (propuesto en DIS v0.1)** | DESEABLE | AJUSTE | SUPUESTO (MX-PEN-026) | LFPDPPP (guía técnica) |
| MX-RF-M02-017 | Verificación y MOVE IN SCORE en el backoffice (checklist y factores). Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-051, MX-PEN-052) | Referencia visual del cliente; inventario MX-SCR-629 |
| MX-RF-M02-018 | Países, monedas habilitadas y tipo de cambio en el CMS. Países: Anexo I P-05; monedas y cambio: OC **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | PEN (MX-PEN-056, MX-PEN-057) | Anexo I P-05 («zonas, países»); inventario MX-SCR-608 (P-05) |
| MX-RF-M02-019 | Páginas de contenido por bloques multi-idioma (Sobre, legales, preguntas frecuentes) **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | PEN (MX-PEN-040, MX-PEN-060) | Inventario maestro MX-SCR-621 (A1 según el inventario; el Anexo I no las lista de forma explícita) (P-05, P-06) |
| MX-RF-M02-020 | Navegación y pie editables por idioma **NUEVO (propuesto en DIS v0.1)** | DESEABLE | AJUSTE | SUPUESTO | Inventario maestro MX-SCR-622 (P-05) |
| MX-RF-M02-021 | SEO global y redirecciones 301/410 administrables **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-08 («metadatos, sitemap»); inventario MX-SCR-623 (P-08) |
| MX-RF-M02-022 | Activación de idiomas con indicador de completitud de traducciones **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-06 (P-06) |
| MX-RF-M02-023 | Catálogos de tipos de inmueble, operaciones y estados **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Inventario maestro MX-SCR-609 (P-05) |
| MX-RF-M02-024 | Mandatos: lista con vigencias, por vencer y vencidos **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-07 (P-07) |
| MX-RF-M02-025 | Agenda y asignación de visitas a asesores en el backoffice **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | INCLUIDO | CONFIRMADO (gestión: MX-PEN-016) | Anexo I P-02 y H-01 (visitas) (P-02, H-01) |

## M03 · Integración HubSpot

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RF-M03-001 | Tablero inicial con métricas y alertas del día | DESEABLE | AJUSTE | SUPUESTO | TRQ v2.4 C-04 (CRM propio). Ajuste: tablero operativo del backoffice; métricas comerciales en HubSpot (MX-CONF-004) (P-05) |
| MX-RF-M03-002 | Captación de leads con origen, interacciones y propiedad de interés | OBLIGATORIO | AJUSTE | CONFIRMADO | Anexo I H-01 (origen/asesor, nota); alcance comercial H·2, H·6, H·7. Interacciones en HubSpot (H-01) |
| MX-RF-M03-003 | Etapas del lead, historial y notas | EXCLUIDO | — | EXCLUIDO | Se gestiona en HubSpot; sin CRM propio (MX-CONF-004; alcance comercial) |
| MX-RF-M03-004 | Agenda, citas y tareas con Google Calendar | EXCLUIDO | — | EXCLUIDO | La visita queda como reunión en HubSpot (H·5); calendario en HubSpot |
| MX-RF-M03-005 | Recordatorios de seguimiento de cobros y visitas | EXCLUIDO | — | EXCLUIDO | Workflows en HubSpot fuera de alcance (alcance comercial); sin cobros en V1 |
| MX-RF-M03-006 | Inventario operativo sincronizado con el portal | OBLIGATORIO | AJUSTE | CONFIRMADO (Listings: MX-PEN-022) | alcance comercial H·4: CMS → Listings en un sentido. El retorno HubSpot → portal es FUTURO (H-01) |
| MX-RF-M03-007 | Usuarios y roles con permisos por rol | OBLIGATORIO | AJUSTE | PEN (MX-PEN-025; MX-CONF-003) | TRQ v2.4 (R01 12:43). Ajuste: roles del backoffice del portal (P-05, P-07) |
| MX-RF-M03-008 | Espacio por broker con sus leads y comisiones | EXCLUIDO | — | EXCLUIDO | Comisiones no cotizadas; los leads del asesor viven en HubSpot (alcance comercial) |
| MX-RF-M03-009 | Vistas por sede o país con historial unificado | DESEABLE | AJUSTE | SUPUESTO | Ajuste: filtro por país en listas del backoffice; equipos por sede en HubSpot = FUTURO (P-05) |
| MX-RF-M03-010 | Reparto de leads entre asesores por el gerente | IMPORTANTE | AJUSTE | PEN (MX-PEN-024) | alcance comercial H·6 «regla simple acordada»; reparto manual posterior en HubSpot (H-01) |
| MX-RF-M03-011 | Integración con el CRM HubSpot que el cliente ya usa | OBLIGATORIO | INCLUIDO | CONFIRMADO (fase: MX-PEN-001) | Anexo I H-01; alcance comercial lo pasa a Fase 2 (H-01) |
| MX-RF-M03-012 | Capa de integración CRM con contrato neutral y adapter HubSpot | OBLIGATORIO | INCLUIDO | SUPUESTO (técnico) | MX-ESM-R01 v0.3 §01–02 (H-01) |
| MX-RF-M03-013 | Envío portal → HubSpot: contacto, negocio, listing, asociaciones, nota, origen/UTM, intención, presupuesto y asignación simple | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I H-01; alcance comercial H·2–H·7 (H-01) |
| MX-RF-M03-014 | Actualización del listing en HubSpot al cambiar precio, disponibilidad o URL en el CMS | OBLIGATORIO | INCLUIDO | CONFIRMADO (MX-PEN-022) | alcance comercial H·4 (el Anexo I remite a la propuesta aceptada) (H-01) |
| MX-RF-M03-015 | Panel de sincronización con estados, errores y reintento manual | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I H-01 («reintentos con panel»); alcance comercial H·8 (H-01) |
| MX-RF-M03-016 | Conexión HubSpot autorizada por un Super Admin: token cifrado en servidor, prueba de conexión y rotación cada 6 meses **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (método: MX-PEN-020) | Anexo I H-01 («autorización administrativa»); alcance comercial H·1; guía de arranque §2.2 (H-01) |
| MX-RF-M03-017 | Deduplicación por correo y por teléfono normalizado antes de crear un contacto **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I H-01 («sin duplicados por correo/teléfono»); alcance comercial H·2 (H-01) |
| MX-RF-M03-018 | Visita registrada como reunión en HubSpot, asociada al contacto y al negocio **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I H-01 («visitas»); alcance comercial H·5 (H-01) |
| MX-RF-M03-019 | Alternativa sin Listings: la propiedad se anota en el contacto y el negocio **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | alcance comercial desglose B (nota de plan); MX-CHG-R01 v0.3 (H-01) |
| MX-RF-M03-020 | Alertas al administrador ante fallos de envío a HubSpot (panel y correo) **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | PRE v1.3 lámina 23; MX-ESM-R01 v0.3 §04 (H-01) |
| MX-RF-M03-021 | Propiedades personalizadas en HubSpot: origen, propiedad de interés, idioma, operación, asesor, página de origen y UTM **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (nombres: MX-PEN-023) | Guía de arranque §2.2 req. 6; PRE v1.3 lámina 22 (H-01) |
| MX-RF-M03-022 | Vista de solo lectura para el asesor de sus leads y visitas asignados, con estado de envío a HubSpot **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Anexo I H-01; inventario MX-SCR-501 a 503 (H-01) |

## M04 · Propietarios y moderación

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RF-M04-001 | Propietarios externos publican su propiedad (vía solicitud, nunca directo) | OBLIGATORIO | AJUSTE | CONFIRMADO (activación: MX-PEN-008) | Anexo I P-07; alcance comercial p. 03 (P-07) |
| MX-RF-M04-002 | Revisión y preautorización antes de publicar | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-07; MX-RN-002 (P-07) |
| MX-RF-M04-003 | Horarios de visita indicados por el propietario | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-038) | TRQ v2.4 (R01 16:43); no figura en alcance comercial p. 03 (P-07) |
| MX-RF-M04-004 | Seguimiento del proceso de venta hasta la firma | EXCLUIDO | — | EXCLUIDO | Pipeline de HubSpot; sin CRM propio (MX-CONF-004) |
| MX-RF-M04-005 | Solicitudes de publicación de propietarios: panel limitado, moderación, documentos privados, estados y mandato | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-07; alcance comercial p. 03; MX-CHG-R01 v0.3 (P-07) |
| MX-RF-M04-006 | Registro y acceso del propietario con verificación de correo **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | alcance comercial p. 03 («Se registra») (P-07) |
| MX-RF-M04-007 | Asistente de solicitud de alta: operación, ubicación, precio, características, fotos y documentos **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | alcance comercial p. 03 («Envía la solicitud») (P-07) |
| MX-RF-M04-008 | Documentos privados cifrados, visibles solo para revisores, nunca en el portal ni en HubSpot **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (tipos: MX-PEN-010) | Anexo I P-07; alcance comercial p. 03 (P-07) |
| MX-RF-M04-009 | Revisión con tres decisiones: aprobar, pedir cambios o rechazar con motivo **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | alcance comercial p. 03 (P-07) |
| MX-RF-M04-010 | Cambios de precio, ubicación o fotos de un inmueble publicado sujetos a aprobación **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (alcance: MX-PEN-013) | alcance comercial p. 03 (P-07) |
| MX-RF-M04-011 | Mandato con inicio y fin; al vencer se despublica sin perder el historial **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (duración: MX-PEN-011) | Anexo I P-07 (P-07) |
| MX-RF-M04-012 | Al terminar una renta el inmueble queda «pendiente de reconfirmar» y no se republica solo **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (quién/plazo: MX-PEN-007) | Anexo I P-07; alcance comercial p. 03 (P-07) |
| MX-RF-M04-013 | Retiro del inmueble pedido por el propietario, sin borrar el historial **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (modalidad: MX-PEN-012) | alcance comercial p. 03 (P-07) |
| MX-RF-M04-014 | Avisos al propietario por correo y en su panel: recibido, cambios, aprobado y vencimiento **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-07 («avisos»); alcance comercial p. 03 (P-07, P-06) |
| MX-RF-M04-015 | El propietario marca disponibilidad y fechas de ocupación de su inmueble **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (aprobación: MX-PEN-013) | alcance comercial p. 03 (P-07) |
| MX-RF-M04-016 | Desempeño básico de las propiedades del propietario (vistas, contactos) en su panel **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-061) | Inventario maestro MX-SCR-404 («SUPUESTO») |

## M05 · Infraestructura y operación

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RF-M05-001 | Reservas y pagos con intermediación, al estilo Airbnb | EXCLUIDO | FUTURO | EXCLUIDO | alcance comercial («Pagos, reservas e intermediación»: se cotiza aparte); MX-CONF-001 |
| MX-RF-M05-002 | Pasarela de pago internacional | EXCLUIDO | FUTURO | EXCLUIDO | alcance comercial; MX-INT-R01 (nota Stripe) |
| MX-RF-M05-003 | Recepción central de solicitudes o contacto directo con el propietario | IMPORTANTE | POR CONFIRMAR | PEN (MX-PEN-014) | TRQ v2.4 (R01 32:30); BPR-R04 C-08. El diseño asume recepción central (SUPUESTO) (P-07, H-01) |

## M06 · Privacidad y operación (SUPUESTO)

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RF-M06-001 | Despliegue en VPS a nombre del cliente, con dominio y certificado SSL **NUEVO (propuesto en DIS v0.1)** | _[detalle comercial omitido en la copia del repositorio]_ |
| MX-RF-M06-002 | Respaldo diario automático del servidor y volcado lógico diario de la base de datos **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (volcado lógico: SUPUESTO) | Anexo I I-03; alcance comercial I-03 (I-03) |
| MX-RF-M06-003 | Monitoreo de disponibilidad con alertas de caída **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I I-04 y C-01 (I-04, C-01) |
| MX-RF-M06-004 | Entornos de pruebas y producción con despliegue reproducible y reversible **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO (MX-PEN-042) | Anexo I S-02 («despliegue») (S-02) |
| MX-RF-M06-005 | Registro centralizado de logs y errores con alertas **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | INCLUIDO | SUPUESTO | Anexo I C-01; MX-RNF-005 (C-01, H-01) |
| MX-RF-M06-006 | Recordatorio y procedimiento de rotación del token de HubSpot **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Guía de arranque §2.2; PRE v1.3 lámina 23 (H-01) |
| MX-RF-M06-007 | Correo transaccional con dominio remitente verificado (SPF, DKIM, DMARC) **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | AJUSTE | SUPUESTO (proveedor: MX-PEN-028) | Anexo I P-06 («correos») (P-06, S-02) |
| MX-RF-M06-008 | Modo mantenimiento y despliegues sin perder formularios en curso **NUEVO (propuesto en DIS v0.1)** | DESEABLE | AJUSTE | SUPUESTO | Propuesta DIS v0.1 sobre S-02 (S-02) |
| MX-RF-M06-009 | Carga inicial de propiedades y prueba de flujos hacia HubSpot **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (cantidad: MX-PEN-036) | Anexo I S-03; alcance comercial S-03 («hasta 10 propiedades») (S-03) |
| MX-RF-M06-010 | Dos sesiones de capacitación con guía de uso del backoffice y del panel de propietarios **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I S-03 (S-03) |

## M07 · Área de cliente y Concierge (SUPUESTO, fuera del Anexo I)

> **Referencia visual del cliente · fuera del Anexo I → Orden de Cambio .** Cada requisito de este módulo lleva su MX-PEN.

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RF-M07-001 | Cuentas de cliente: registro, inicio de sesión, perfil y recuperación de contraseña. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | POR CONFIRMAR | PEN (MX-PEN-017, MX-PEN-045) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-002 | Dashboard del cliente con resumen de actividad. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-045) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-003 | Propiedades guardadas asociadas a la cuenta (tabs Todas, Comprar, Rentar) y sincronización con los favoritos locales. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | POR CONFIRMAR | PEN (MX-PEN-017) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-004 | Colecciones de propiedades, con enlace compartible. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-046) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-005 | Búsquedas guardadas y alertas por correo. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-047) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-006 | Visitas y citas del cliente: próximas, pasadas, reprogramar y cancelar. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | POR CONFIRMAR | PEN (MX-PEN-045) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-007 | Documentos del cliente (subida y descarga privadas). Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-045) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-008 | Notificaciones del cliente en el panel y por correo. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-045) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-009 | Configuración de la cuenta: idioma, moneda, notificaciones, privacidad y eliminación de cuenta. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | POR CONFIRMAR | PEN (MX-PEN-045, MX-PEN-027) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-010 | Property Concierge: asignación y mensajería interna con tarjeta de propiedad en el chat. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-049) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-011 | Llamada y video con el Concierge. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-049) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-012 | Mi Journey: 7 etapas (Búsqueda a MOVE IN Care), próximo paso y actividad reciente. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-050) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-013 | Comparar de 2 a 4 propiedades lado a lado. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-048) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-014 | Bandeja de mensajes del asesor y perfil público del Concierge. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-049) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |
| MX-RF-M07-015 | Plantillas de mensajes y asignación de Concierge en el backoffice. Referencia visual del cliente · fuera del Anexo I → Orden de Cambio  o confirmación **NUEVO (propuesto en DIS v0.1)** | DESEABLE | POR CONFIRMAR | PEN (MX-PEN-049) | Referencia visual del cliente (capturas 3/5, 4/5 y 5/5) y benchmark; no figura en Anexo I |

## Reglas de negocio

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RN-001 | Solo venta y renta a largo plazo (6 meses, 1 o 2 años) de inmuebles terminados; sin renta vacacional | OBLIGATORIO | INCLUIDO | CONFIRMADO | TRQ v2.4; CTX01 00:35; confirmación del 22-oct-2026 (P-01) |
| MX-RN-002 | Toda propiedad de un tercero se revisa y preautoriza antes de publicarse | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-07 (P-07) |
| MX-RN-003 | No se publica una propiedad a la que le falte información obligatoria | OBLIGATORIO | INCLUIDO | CONFIRMADO (lista: MX-PEN-031) | TRQ v2.4 (R01 16:57) (P-05) |
| MX-RN-004 | Los videos se alojan en YouTube, no en el servidor | OBLIGATORIO | INCLUIDO | CONFIRMADO | TRQ v2.4 (R01 27:43); alcance comercial |
| MX-RN-005 | Comisión (fee) sobre la renta o servicio completo de la inmobiliaria | EXCLUIDO | FUTURO | EXCLUIDO | Cobros o comisiones a propietarios se cotizan aparte (alcance comercial) |
| MX-RN-006 | Correcciones menores sin costo; funciones nuevas se reestiman | — | — | CONFIRMADO (regla comercial) | Contrato cambio de alcance (Orden de Cambio); Anexo I C-01 (C-01) |
| MX-RN-007 | La integración del CRM puede hacerse después (6 meses a 1 año) | EXCLUIDO | — | EXCLUIDO (superada) | Anexo I incluye H-01; ver MX-PEN-001 (alcance comercial Fase 2) |
| MX-RN-008 | El CMS es la fuente de verdad del inventario; HubSpot lleva la operación comercial | OBLIGATORIO | INCLUIDO | SUPUESTO (MX-PEN-004) | MX-ESM-R01 v0.3; BPR-R03 n.º 1 abierta (P-05, H-01) |
| MX-RN-009 | El frontend nunca llama a HubSpot directamente | OBLIGATORIO | INCLUIDO | SUPUESTO (técnico) | MX-ESM-R01 v0.3; PRE v1.3 lámina 23 (H-01) |
| MX-RN-010 | Todo lead se guarda localmente antes de enviarlo a HubSpot | OBLIGATORIO | INCLUIDO | CONFIRMADO | alcance comercial H·8 (H-01) |
| MX-RN-011 | Un mandato vencido despublica el inmueble sin perder el historial **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-07 (P-07) |
| MX-RN-012 | Al terminar una renta el inmueble queda «pendiente de reconfirmar»; no hay republicación automática **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I P-07; alcance comercial p. 03 (P-07) |
| MX-RN-013 | Los documentos privados nunca se muestran en el portal ni se envían a HubSpot **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | alcance comercial p. 03 (P-07) |
| MX-RN-014 | Sin la casilla de consentimiento marcada no se registra ni se envía nada **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | PRE v1.3 lámina 24; guía de arranque §2.2 req. 8 (H-01) |
| MX-RN-015 | Sincronización en un solo sentido: portal → HubSpot **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I H-01; alcance comercial |
| MX-RN-016 | Ningún propietario externo entra al CMS ni publica directamente **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | alcance comercial p. 03; Anexo I P-07 (P-07) |
| MX-RN-017 | Un inmueble tiene como máximo un mandato vigente **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Propuesta DIS v0.1 sobre P-07 (P-07) |
| MX-RN-018 | La ubicación de inmuebles se muestra aproximada salvo que se marque como exacta **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO (MX-PEN-035) | Propuesta DIS v0.1 (privacidad y seguridad del propietario) (P-03, P-07) |

## Requisitos no funcionales

| ID | Requisito | Prioridad | Alcance | Estado | Fuente y Anexo I |
|---|---|---|---|---|---|
| MX-RNF-001 | Usuarios del CMS sin límite ni costo por usuario | OBLIGATORIO | AJUSTE | CONFIRMADO | alcance comercial cond. 01 (antes: CRM con usuarios ilimitados, TRQ v2.4) (P-05) |
| MX-RNF-002 | Servidor con 100 GB de almacenamiento, ampliable | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I I-01; alcance comercial I-01 (KVM 2, 100 GB NVMe) (I-01) |
| MX-RNF-003 | Diseño familiar inspirado en Airbnb (patrón, no marca), amigable para quien busca y para quien publica | OBLIGATORIO | INCLUIDO | CONFIRMADO | TRQ v2.4 (R01 26:20); Anexo I P-03 y S-01; dirección de diseño 2-dic-2026 (P-03, S-01) |
| MX-RNF-004 | Confianza y seguridad en los cobros | EXCLUIDO | FUTURO | EXCLUIDO | Sin cobros en V1 (alcance comercial) |
| MX-RNF-005 | Sincronización fiable: cola, idempotencia, reintentos con backoff, estados, logs y alertas | OBLIGATORIO | INCLUIDO | CONFIRMADO | Anexo I H-01; alcance comercial H·8; MX-ESM-R01 v0.3 (H-01) |
| MX-RNF-006 | Autenticación HubSpot con Service Key o app de Projects; sin legacy private apps | OBLIGATORIO | POR CONFIRMAR | PEN (MX-PEN-020) | MX-ESM-R01 v0.3 frente a guía de arranque §2.2 y PRE v1.3 (app privada) (H-01) |
| MX-RNF-007 | Core Web Vitals en p75 móvil: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO (propuesta interna, no comprometida) | Anexo I P-04 («carga rápida») (P-04) |
| MX-RNF-008 | Accesibilidad WCAG 2.2 nivel AA en portal, panel de propietario y backoffice **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Propuesta DIS v0.1 (S-01) |
| MX-RNF-009 | Seguridad: OWASP ASVS 5.0 nivel 2 como objetivo de verificación **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Blueprint Viltrum (ref. ASVS 5.0.0) (S-02) |
| MX-RNF-010 | Privacidad por diseño: LFPDPPP en el portal; Ley 172-13 en el tratamiento interno de Viltrum Tek **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | SUPUESTO (validación legal: MX-PEN-026) | Contrato Anexo IV (cliente responsable, Viltrum encargado); guía de arranque §2.2 req. 8 (H-01) |
| MX-RNF-011 | Responsive mobile-first de 360 px a 1920 px; últimas 2 versiones de Chrome, Safari iOS, Firefox, Edge y Samsung Internet **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | AJUSTE | SUPUESTO | Anexo I P-04; alcance comercial (P-04, S-01) |
| MX-RNF-012 | Escala: ≥ 2,000 propiedades publicadas y ≥ 50 usuarios de backoffice sin rediseño **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | BPR-R04 D-11; MX-RNF-001 («más de 50») (I-01) |
| MX-RNF-013 | Recuperación: RPO ≤ 24 h por el respaldo diario; tiempos de atención según la definición de soporte vigente **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (RTO: MX-PEN-044) | Anexo I I-03 y C-01; alcance comercial (portal caído ≤ 4 h hábiles; leads que no llegan 1 día hábil; error menor 3 días hábiles) (I-03, C-01) |
| MX-RNF-014 | Internacionalización: textos externalizados; fecha, número y moneda por idioma; zona horaria del país **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | SUPUESTO | Anexo I P-06 (P-06) |
| MX-RNF-015 | Observabilidad: logs estructurados con correlación, sin datos personales, retención de 90 días **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Anexo I C-01; MX-RNF-005 (C-01) |
| MX-RNF-016 | Secretos solo en el servidor y cifrados; nunca en la PWA ni en el repositorio **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | PRE v1.3 lámina 23; MX-ESM-R01 v0.3 §07; guía de arranque §2.2 (H-01, S-02) |
| MX-RNF-017 | Identidad oficial MOVE IN aplicada solo mediante tokens (rojo #FF3131 para acentos, token accesible #D91A1A para texto rojo pequeño, negro y blanco; Montserrat 700/600 e Inter 400/500) **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO (token accesible: SUPUESTO, MX-PEN-062) | Anexo I S-01; guia-identidad-paleta-tipografia.pdf; versiones-logotipo.pdf (S-01) |
| MX-RNF-018 | Tipografías servidas localmente (sin CDN) con font-display swap y subconjunto latino **NUEVO (propuesto en DIS v0.1)** | IMPORTANTE | AJUSTE | SUPUESTO | Anexo I P-04 («carga rápida»); prototipo/assets/fonts-oficiales (P-04) |
| MX-RNF-019 | Logotipo oficial usado tal cual (SVG color, blanco y negro), sin redibujar ni deformar **NUEVO (propuesto en DIS v0.1)** | OBLIGATORIO | INCLUIDO | CONFIRMADO | versiones-logotipo.pdf; MOVE-IN-redondeado-{color,blanco,negro}.svg (S-01) |

# Backlog y criterios de aceptación

_[Párrafo de contexto comercial omitido en la copia del repositorio.]_

| Hito (SUPUESTO) | Contenido propuesto |
|---|---|
| Hito 1 | Sistema de diseño, modelo de datos, CMS base, infraestructura (S-01, S-02, I-01 a I-04) |
| Hito 2 | Portal público: catálogo, mapa, ficha, formularios, idiomas, SEO, PWA (P-01 a P-04, P-06, P-08) |
| Hito 3 | Solicitudes de propietarios, moderación, mandatos e integración HubSpot (P-07, H-01) |
| Hito 4 | Pruebas, puesta en marcha y capacitación (S-03, C-01) |

## Historias

| ID | Historia | Hito | Anexo I | Pantallas |
|---|---|---|---|---|
| ST-001 | Como visitante quiero buscar por zona y filtros para encontrar propiedades | 2 | P-01 | 101, 103, 105 |
| ST-002 | Como visitante quiero ver resultados en mapa y lista sincronizados | 2 | P-03 | 102, 103, 104 |
| ST-003 | Como visitante quiero abrir la ficha con galería, ubicación y amenidades | 2 | P-02 | 107, 108, 109 |
| ST-004 | Como interesado quiero enviar mi interés con consentimiento claro | 2 | P-02, H-01 | 112, 114 |
| ST-005 | Como interesado quiero solicitar una visita en una fecha y franja | 2 | P-02, H-01 | 113, 114 |
| ST-006 | Como visitante quiero guardar favoritos sin cuenta | 2 | P-04 | 116 |
| ST-007 | Como visitante quiero cambiar de idioma | 2 | P-06 | 009 |
| ST-008 | Como editor quiero crear y publicar una propiedad con traducciones | 1 | P-05, P-06 | 602, 603, 604 |
| ST-009 | Como editor quiero marcar una propiedad como rentada hasta una fecha | 1 | P-05 | 605 |
| ST-010 | Como propietario quiero enviar una solicitud de publicación | 3 | P-07 | 119, 402 |
| ST-011 | Como moderador quiero revisar y decidir una solicitud con motivo | 3 | P-07 | 610, 611 |
| ST-012 | Como administrador quiero ver y reintentar la sincronización con HubSpot | 3 | H-01 | 616, 617 |
| ST-013 | Como administrador quiero atender solicitudes ARCO | 2 | P-08 | 125, 628 |
| ST-014 | Como administrador quiero exportar datos con auditoría | 3 | — | 626, 627 |

## Criterios de aceptación (Dado, Cuando, Entonces)

| ID | Dado | Cuando | Entonces |
|---|---|---|---|
| ST-002 | Un visitante en la vista de mapa | Mueve el mapa y pulsa «Buscar en esta zona» | La lista muestra solo las propiedades del encuadre y la URL conserva los filtros |
| ST-004 | Un formulario sin consentimiento marcado | El visitante intenta enviar | No se envía y se indica el campo; con consentimiento, el lead se guarda localmente y se muestra un folio |
| ST-005 | Una propiedad disponible | El visitante elige fecha, franja y datos | Se crea una visita solicitada y un evento para HubSpot |
| ST-006 | Un visitante sin cuenta | Marca el corazón de una tarjeta | La propiedad aparece en Favoritos y permanece sin conexión |
| ST-009 | Una propiedad marcada rentada hasta una fecha | Llega esa fecha | Pasa a «pendiente de reconfirmar» y no se republica sola |
| ST-011 | Una solicitud en revisión | El moderador rechaza sin escribir un motivo | El sistema exige un motivo antes de guardar |
| ST-012 | Un evento en estado `failed` | El administrador pulsa Reintentar | El evento vuelve a `pending` y queda registrada la acción |
| ST-013 | Una solicitud ARCO recibida | Se responde | Queda auditada con fecha, responsable y respuesta |

> Las historias de las funciones de referencia del cliente (área de cliente, Concierge, Journey, Score, comparar, colecciones, alertas) no se programan hasta que se apruebe la Orden de Cambio; se listan en la sección de alcance y en la tabla de requisitos con alcance «POR CONFIRMAR».

# Riesgos

| ID | Riesgo | Probabilidad | Impacto |
|---|---|---|---|
| RSK-001 | Contradicción entre el Anexo I (v1.3) y la v1.4 sobre idiomas y HubSpot genera trabajo fuera de alcance o faltante | _[detalle comercial omitido en la copia del repositorio]_ |
| RSK-002 | Crecimiento de alcance por la referencia visual (área de cliente, Concierge, Journey, Score) presentada como parte de la V1 | Alta | Alto |
| RSK-003 | Listings de HubSpot no disponible en la cuenta | Media | Medio |
| RSK-004 | Insumos del cliente tardíos (textos, fotos, traducciones, Super Admin) | Alta | Alto |
| RSK-005 | Límite de API de HubSpot (429) o caída provoca demoras | Media | Medio |
| RSK-006 | Exposición o vencimiento del token de HubSpot | Baja | Alto |
| RSK-007 | Uso indebido de teselas públicas de OpenStreetMap o costo inesperado de un proveedor | Media | Medio |
| RSK-008 | Limitaciones de PWA en iOS (instalación, notificaciones, almacenamiento) afectan la experiencia | Media | Medio |
| RSK-009 | Tratamiento de datos sin validación legal de LFPDPPP (aviso, finalidades, ARCO) | Media | Alto |
| RSK-010 | Fuga de documentos privados del propietario | Baja | Alto |
| RSK-011 | Traducciones de calidad desigual o ausentes publican fichas incompletas | Alta | Medio |
| RSK-012 | Contraste insuficiente de la marca: rojo #FF3131 sobre blanco 3.66:1; bordes de campos #D8D8D8 sobre blanco 1.43:1 | Alta | Medio |
| RSK-013 | Spam y abuso de formularios contaminan HubSpot | Media | Medio |
| RSK-014 | Duplicados en HubSpot por correo vacío o teléfono con formatos distintos | Media | Medio |
| RSK-015 | Rendimiento del mapa con muchos pines en móviles de gama baja | Media | Medio |
| RSK-016 | Todo (app, base de datos, worker, medios) en un VPS de 2 vCPU y 8 GB; respaldo diario en el mismo proveedor | Media | Alto |
| RSK-017 | Reglas sin definir de mandato, reconfirmación y retiro bloquean P-07 | Alta | Medio |
| RSK-018 | Calendario del contrato (fechas estimadas ya superadas) frente a semanas relativas | _[detalle comercial omitido en la copia del repositorio]_ |
| RSK-019 | Puntaje MOVE IN SCORE o sello «verificada» sin criterio publicado expone a reclamos | Media | Alto |
| RSK-020 | Despublicación automática por mandato vencido en falso positivo (zona horaria, fecha límite) | Baja | Medio |

| ID | Mitigación | Pendiente o fuente |
|---|---|---|
| RSK-001 | Diseñar sobre el Anexo I, mantener HubSpot y el tercer idioma como módulos activables por configuración y resolver MX-PEN-001 antes del hito 1 | MX-PEN-001 |
| RSK-002 | Marcar todo como OC, bloque OC aislado en el DDL, M07 desactivado por defecto y Orden de Cambio  antes de construir | MX-PEN-045 a 058 |
| RSK-003 | Alternativa documentada: anotar la propiedad en contacto y negocio (H·4); bandera integracion_hubspot.listings_habilitado | MX-PEN-022 |
| RSK-004 | Checklist de insumos en la semana 1, indicador de completitud de traducciones y carga inicial con datos de muestra | MX-PEN-037, 039; guía §2 |
| RSK-005 | Outbox con backoff exponencial, idempotencia y panel de reintento; el lead nunca se pierde (MX-RN-010) | MX-RNF-005 |
| RSK-006 | Token cifrado en servidor, permisos mínimos, rotación cada 6 meses con recordatorio y revocación por el cliente | MX-RF-M06-006 |
| RSK-007 | Elegir proveedor antes de producción, caché de teselas, atribución visible y fallback a lista | MX-PEN-006 |
| RSK-008 | Diseñar la instalación como mejora progresiva, sin depender de notificaciones push y probar en dispositivos reales | MX-RF-M01-023 |
| RSK-009 | Textos versionados por idioma, consentimiento no premarcado con evidencia, validación del asesor legal antes de producción | MX-PEN-026 |
| RSK-010 | Volumen privado fuera de la raíz web, cifrado en reposo, URL firmadas de corta vida, acceso auditado y solo para revisores | MX-RN-013 |
| RSK-011 | Respaldo al español con aviso, bandera «revisada» por traducción y completitud visible en el CMS | MX-PEN-037 |
| RSK-012 | Rojo accesible #D91A1A para texto pequeño (SUPUESTO), anillo de foco visible y etiquetas persistentes; evaluar un borde de campo más oscuro con el cliente | MX-PEN-062 |
| RSK-013 | Honeypot, límite por IP y correo, verificación Turnstile u otro CAPTCHA accesible (SUPUESTO) y marcado es_spam sin sincronizar | MX-RNF-009 |
| RSK-014 | Normalizar teléfono a E.164, búsqueda por teléfono antes de crear y tabla hubspot_mapeo | MX-RF-M03-017 |
| RSK-015 | Agrupación en cliente, carga por área visible, límite de pines por vista y lista como alternativa | MX-RNF-007 |
| RSK-016 | Límites de recursos por contenedor, volcado lógico diario, restauración probada y copia externa (decisión de costo) | MX-PEN-042 |
| RSK-017 | Valores por defecto configurables (SUPUESTO) y activación de P-07 independiente del lanzamiento | MX-PEN-007, 011, 012 |
| RSK-018 | No fijar fechas en este documento; fijar el calendario cuando se confirme la Fecha de Inicio | MX-PEN-063 |
| RSK-019 | No construir hasta definir factores, responsable y descargo; mostrar la metodología en MX-SCR-127 | MX-PEN-051, 052 |
| RSK-020 | Evaluar el vencimiento en la zona horaria del país del inmueble, aviso previo y reversión con auditoría | MX-RF-M04-011 |

# Pendientes por confirmar (PEN)

Los pendientes no se resuelven en este documento. Prioridad: CRÍTICA, ALTA, MEDIA o BAJA.

| ID | Tema | Pregunta | A quién | Bloquea | Prioridad |
|---|---|---|---|---|---|
| MX-PEN-001 | Versión comercial vigente | _[detalle comercial omitido en la copia del repositorio]_ |
| MX-PEN-002 | Idiomas adicionales | Además del español, ¿qué dos idiomas se activan? (BPR-R03 recomienda inglés y francés). | Cliente | Plantillas de correo, textos legales, traducciones del CMS | ALTA |
| MX-PEN-003 | Monedas mostradas | ¿Qué monedas se muestran: USD, DOP y más adelante MXN? ¿Cada inmueble declara una sola moneda? | Cliente | RF-M01-032, selector de moneda, columna moneda de propiedad | ALTA |
| MX-PEN-004 | Fuente de verdad de precio y disponibilidad | ¿Manda el CMS del portal (propuesto) o HubSpot sobre precio y disponibilidad? El diseño asume el CMS (SUPUESTO, MX-RN-008). | Cliente | MX-RN-008, sincronización inversa (FUTURO) | CRÍTICA |
| MX-PEN-005 | Cómo se muestra una propiedad ya rentada | ¿Se oculta o se muestra «no disponible hasta» con fecha? El diseño propone mostrarla con aviso «Disponible desde» (SUPUESTO). | Cliente | MX-SCR-107, vista v_propiedad_publica, MX-RF-M01-031 | ALTA |
| MX-PEN-006 | Proveedor de teselas del mapa | ¿Qué proveedor de teselas se contrata o se autoaloja? OpenStreetMap tiene política de uso que restringe el uso comercial intensivo; el costo de un proveedor es de terceros y no está en el Anexo I. | Equipo Viltrum Tek | MX-ADR-006, costo recurrente, MX-RNF-007 | ALTA |
| MX-PEN-007 | Reconfirmación tras fin de renta | Al terminar una renta el inmueble queda «pendiente de reconfirmar»: ¿quién reconfirma (inmobiliaria, propietario o ambos) y en qué plazo? | Cliente | Máquina de estados de propiedad, aviso programado | ALTA |
| MX-PEN-008 | Propietarios externos en V1 | ¿P-07 arranca en V1 o después del lanzamiento (sin costo adicional, ya incluido)? | Cliente | Alcance del primer hito, MX-SCR-4xx | CRÍTICA |
| MX-PEN-009 | Quién cambia el estado al cerrar | Cuando una propiedad se renta o se vende, ¿quién cambia el estado (administrador, asesor, propietario)? | Cliente | Permisos de MX-SCR-605, flujo de cierre | ALTA |
| MX-PEN-010 | Documentos exigidos al propietario | ¿Qué documentos son obligatorios (identificación, título, mandato, poder)? | Cliente | Asistente MX-SCR-402, tipos de documento_privado | ALTA |
| MX-PEN-011 | Duración del mandato y aviso previo | ¿Qué duración típica tiene el mandato (3, 6, 12 meses o variable) y con cuántos días de aviso previo al vencimiento? Los 30 días de la semilla son SUPUESTO. | Cliente | Job de vencimiento, MX-SCR-405 y 705 | ALTA |
| MX-PEN-012 | Retiro del inmueble | ¿El propietario pide el retiro y la inmobiliaria lo ejecuta, o puede pausar/retirar directo? El diseño asume «por solicitud» (SUPUESTO). | Cliente | Tipo de solicitud «retiro», permisos del propietario | MEDIA |
| MX-PEN-013 | Ediciones del propietario que requieren aprobación | _[detalle comercial omitido en la copia del repositorio]_ |
| MX-PEN-014 | Contacto directo o recepción central | ¿El interesado siempre pasa por la inmobiliaria o puede hablar directo con el propietario? El diseño asume recepción central, con aviso opcional al propietario (SUPUESTO). | Cliente | MX-RF-M05-003, MX-RN-013, correos 704 | CRÍTICA |
| MX-PEN-015 | Formulario que retiene el teléfono o WhatsApp directo | ¿Se oculta el WhatsApp hasta dejar los datos? El diseño ofrece ambos con interruptor (configuracion_sitio contacto.modo). | Cliente | MX-CONF-002, MX-RF-M01-010, MX-SCR-107 | ALTA |
| MX-PEN-016 | Visitas: solicitud o reserva directa | ¿La visita es una solicitud que confirma un asesor o una reserva directa en una agenda? El diseño asume solicitud con confirmación (SUPUESTO). | Cliente | MX-SCR-113, estados de visita, reunión en HubSpot | ALTA |
| MX-PEN-017 | Cuentas de interesado y favoritos | ¿Hay cuentas de usuario para guardar favoritos o basta guardarlos en el dispositivo? El Anexo I P-04 dice solo «favoritos». El diseño base usa favoritos locales (MX-ADR-009); las cuentas son M07 (OC). | Cliente | MX-RF-M01-008/024, MX-SCR-116 y 2xx/3xx | ALTA |
| MX-PEN-018 | Número de WhatsApp | ¿Un número general, uno por asesor o ambos? ¿Es el mismo del bot (si lo hubiera)? | Cliente | MX-RF-M01-022, asesor.whatsapp_e164 | MEDIA |
| MX-PEN-019 | Plan de HubSpot y Super Admin | ¿Qué plan tienen y quién es el Super Admin (por rol)? Sin plan de pago no hay dos pipelines. | Cliente | H-01 completo, semana de conexión | CRÍTICA |
| MX-PEN-020 | Método de autenticación con HubSpot | MX-ESM-R01 v0.3 propone Service Key (solo salida) o app de Projects y excluye legacy private apps; PRE v1.3 y la guía de arranque recomiendan «app privada». ¿Cuál? Viltrum lo elige según haya webhooks (ESM §04). | Equipo Viltrum Tek | MX-RNF-006, MX-SCR-617, MX-ADR-010 | ALTA |
| MX-PEN-021 | Pipelines | ¿Uno o dos pipelines (renta y venta)? Dos requieren plan de pago. | Cliente | integracion_hubspot, MX-SCR-617 | ALTA |
| MX-PEN-022 | Listings en la cuenta real | ¿Se puede activar el objeto Listings? Si no, se anota la propiedad en contacto y negocio (H·4). | Cliente | MX-RF-M03-014/019 | ALTA |
| MX-PEN-023 | Propiedades personalizadas en HubSpot | Nombres internos y valores cerrados de origen, propiedad de interés, idioma, operación, asesor, página de origen y UTM. | Cliente y equipo | Mapeo (mapeo_propiedades), tabla de campos | ALTA |
| MX-PEN-024 | Regla de asignación de asesor | ¿Qué regla simple (asesor fijo, por zona, por operación, rotación)? La rotación automática en HubSpot exige plan Pro. | Cliente | integracion_hubspot.regla_asignacion, MX-RF-M03-010 | ALTA |
| MX-PEN-025 | Roles del backoffice | ¿Administrador, editor, asesor y soporte bastan? ¿«Contador» y «Revisor de solicitudes» son roles propios? BPR-R04 D-07 propone Administrador, Coordinador, Agente, Editor y Revisor. | Cliente | Matriz de permisos, MX-CONF-003 | ALTA |
| MX-PEN-026 | Validación legal LFPDPPP y Ley 172-13 | ¿Qué textos, finalidades, plazos ARCO y cláusulas de transferencia valida el asesor legal? Este documento es guía técnica, no asesoría legal. | Cliente | Textos MX-SCR-123 a 125, plazo ARCO (solicitud_arco.vence_en) | CRÍTICA |
| MX-PEN-027 | Responsable de atender derechos ARCO | ¿Quién (rol) atiende solicitudes de acceso, rectificación, cancelación y oposición? El Anexo IV deja el canal en blanco (campo de privacidad). | Cliente | MX-SCR-125/628, correos | ALTA |
| MX-PEN-028 | Proveedor de correo transaccional | ¿Qué servicio y qué dominio remitente? Su costo de terceros no figura en el Anexo I. | Equipo Viltrum Tek | MX-RF-M06-007, entregabilidad | ALTA |
| MX-PEN-029 | Dominio y nombre comercial definitivo | ¿Dominio propio existente o se registra el .com (I-02)? ¿Nombre comercial definitivo? El logotipo oficial ya fue entregado (2-dic-2026). | Cliente | DNS, SSL, correo, hreflang | ALTA |
| MX-PEN-030 | Fecha objetivo de lanzamiento | ¿Hay fecha de lanzamiento comercial? | Cliente | Calendario del backlog | MEDIA |
| MX-PEN-031 | Campos obligatorios para publicar | Lista final de campos obligatorios (MX-RN-003). El DDL exige precio, recámaras, baños, m², zona y coordenadas (SUPUESTO). | Cliente | ck_prop_publicable, MX-RF-M02-003 | ALTA |
| MX-PEN-032 | Catálogo de amenidades y condiciones | ¿Qué amenidades y qué condiciones de renta se muestran (depósito, mantenimiento, plazo mínimo, mascotas)? | Cliente | MX-SCR-606, ficha | MEDIA |
| MX-PEN-033 | Quién firma y a nombre de quién van las cuentas | _[detalle comercial omitido en la copia del repositorio]_ |
| MX-PEN-034 | Alcance de la exportación | ¿Qué se exporta (propiedades, clientes, operaciones) y en qué formato (CSV, Excel, JSON)? ¿Incluye datos de HubSpot? Se cotiza aparte lo especial. | Cliente y equipo | MX-SCR-626, MX-RF-M02-011 | MEDIA |
| MX-PEN-035 | Precisión de la ubicación | ¿Se muestra la ubicación exacta o aproximada? El diseño asume aproximada por defecto (SUPUESTO). | Cliente | precision_ubicacion, MX-RN-018 | MEDIA |
| MX-PEN-036 | Cantidad de propiedades al lanzamiento | ¿Cuántas y quién las carga? S-03 no fija cantidad; alcance comercial dice hasta 10 propiedades y PRE v2.5 Opción B 2 a 3 de muestra. | Cliente | S-03, rendimiento inicial | MEDIA |
| MX-PEN-037 | Traducciones | Las traducciones están a cargo del cliente o terceros (P-06). ¿Quién traduce y en qué plazo? ¿Se acepta traducción automática asistida con revisión humana? | Cliente | Publicación en idiomas adicionales, indicador de completitud | ALTA |
| MX-PEN-038 | Horarios de visita del propietario | _[detalle comercial omitido en la copia del repositorio]_ |
| MX-PEN-039 | Fotografía y video | ¿Quién produce fotos y videos? No están en el alcance (a cargo de terceros). | Cliente | Contenido para la carga inicial | MEDIA |
| MX-PEN-040 | Páginas institucionales | ¿Qué páginas (Sobre MOVE IN, Contacto) entran y quién aporta los textos? Lo adicional se cotiza. | Cliente | MX-SCR-120/121, MX-RF-M01-036 | MEDIA |
| MX-PEN-041 | Datos del asesor en la ficha | ¿Se muestra el nombre y la foto del asesor responsable o solo «Asesor MOVE IN»? | Cliente | Panel sticky de contacto, asesor.nombre_publico | BAJA |
| MX-PEN-042 | Entornos y respaldo fuera del servidor | ¿Se necesita entorno de pruebas aparte y copia fuera del VPS? Un segundo servidor o almacenamiento externo es costo de terceros no incluido; el Plan Maestro advierte no guardar el único respaldo en el mismo VPS. | Cliente y equipo | MX-RF-M06-004, MX-RSK-016 | ALTA |
| MX-PEN-043 | Retención de datos personales | ¿Cuánto se conservan leads, consentimientos, logs y documentos privados tras vencer el mandato o cerrar la relación? | Cliente y equipo | Jobs de depuración, aviso de privacidad | MEDIA |
| MX-PEN-044 | Objetivo de recuperación (RTO) | ¿Qué tiempo máximo de recuperación aceptan? Hoy solo hay RPO de 24 h por el respaldo diario y tiempos de atención de soporte. | Cliente | MX-RNF-013 | MEDIA |
| MX-PEN-045 | Área de cliente con cuenta | ¿Entra el área de cliente (dashboard, perfil, documentos, configuración, notificaciones)? OC: Orden de Cambio. | Cliente | Módulo M07, grupos 2 y 3 del inventario | ALTA |
| MX-PEN-046 | Colecciones | ¿Se incluyen colecciones compartibles? | Cliente | MX-SCR-303/304 | MEDIA |
| MX-PEN-047 | Búsquedas guardadas y alertas | ¿Se incluyen alertas por correo? Implica job programado y plantillas. | Cliente | MX-SCR-305/707 | MEDIA |
| MX-PEN-048 | Comparar propiedades | ¿Se incluye comparar de 2 a 4? | Cliente | MX-SCR-115 | MEDIA |
| MX-PEN-049 | Concierge y mensajería | ¿Se incluye Property Concierge con chat, llamadas y video? Llamadas y video requieren proveedor de terceros. ¿Cómo se relaciona con WhatsApp y con HubSpot? | Cliente | MX-SCR-308/309/504/505/630 | ALTA |
| MX-PEN-050 | Mi Journey | ¿Se incluye el recorrido de 7 etapas? ¿Quién avanza las etapas (cliente, asesor)? ¿Aplica a renta o solo a compra? | Cliente | MX-SCR-307 | MEDIA |
| MX-PEN-051 | MOVE IN SCORE y SELECT | ¿Qué mide cada uno de los 10 factores, quién los calcula y es público? ¿Qué criterio da el distintivo SELECT? Mostrar un puntaje sin criterio documentado es riesgo reputacional. | Cliente | MX-SCR-127/629, tarjetas y ficha | ALTA |
| MX-PEN-052 | Verificación de propiedad | ¿Qué significa «verificada», quién la hace y con qué vigencia? | Cliente | MX-SCR-127/629 | ALTA |
| MX-PEN-053 | Modo Inversionista | ¿Qué filtros y métricas de rentabilidad se muestran y con qué datos? | Cliente | MX-SCR-126 | MEDIA |
| MX-PEN-054 | Fechas y Huéspedes en el buscador | La referencia muestra Fechas y Huéspedes, propios de renta vacacional; el modelo es renta a largo plazo (MX-RN-001). ¿Se sustituyen por plazo de renta y ocupantes, o se quitan? Se propone MX-CONF-006 (NUEVO, no está en el registro). | Cliente | Barra de búsqueda MX-SCR-101/102 | ALTA |
| MX-PEN-055 | Dibujar área en el mapa | ¿Se incluye dibujar un polígono como filtro? | Cliente | MX-SCR-102/103, busqueda_guardada.area_geojson | MEDIA |
| MX-PEN-056 | Países en V1 | ¿Entra República Dominicana en V1 además de México? Las fuentes de requisitos hablan de Punta Cana primero y México después; la referencia visual muestra precios en USD o DOP para RD y MXN para México. | Cliente | Datos semilla, zonas, monedas por país | ALTA |
| MX-PEN-057 | Tipo de cambio | ¿Fuente del tipo de cambio, frecuencia, y si el precio se captura en ambas monedas? | Cliente | tipo_cambio, precio_alterno, MX-SCR-608 | MEDIA |
| MX-PEN-058 | Historial de precio y estadísticas de mercado | ¿Se incluyen bajadas de precio y estadísticas por zona? Estas últimas requieren datos de origen confiable. | Cliente | MX-RF-M01-045/046, historial_precio | BAJA |
| MX-PEN-059 | Verificación de correo y 2FA del backoffice | ¿Se activa 2FA obligatorio para administración y soporte? Se propone sí (SUPUESTO). | Cliente | MX-SCR-205 | MEDIA |
| MX-PEN-060 | Preguntas frecuentes | ¿Se publican preguntas frecuentes administrables desde el CMS? | Cliente | MX-SCR-122 | BAJA |
| MX-PEN-061 | Desempeño de propiedades del propietario | ¿Se muestran vistas y contactos al propietario? Implica analítica por propiedad. | Cliente | MX-SCR-404 | BAJA |
| MX-PEN-062 | Aprobación del rojo accesible | ¿Aprueba el cliente el token #D91A1A (5.1:1 sobre blanco) para texto rojo pequeño? #FF3131 sobre blanco da 3.66:1 y queda para acentos, íconos y texto grande. | Cliente | Aplicación de la marca en texto, enlaces y errores | MEDIA |
| MX-PEN-063 | Fecha de inicio y calendario | _[detalle comercial omitido en la copia del repositorio]_ |
| MX-PEN-064 | Entrega del frontend | _[detalle comercial omitido en la copia del repositorio]_ |

| ID | Fuentes |
|---|---|
| MX-PEN-001 | Anexo I (H-01, P-06) frente a alcance comercial y §08; guía de arranque §5.3 |
| MX-PEN-002 | Anexo I P-06; BPR-R03 n.º 27; PRE v2.5 pregunta 09 |
| MX-PEN-003 | BPR-R03 n.º 26; PRE v2.5 pregunta 11; referencia visual 1/5 |
| MX-PEN-004 | BPR-R03 n.º 1 (CRÍTICA); MX-ESM-R01 v0.3 §01 |
| MX-PEN-005 | BPR-R03 n.º 3; Anexo I P-05 |
| MX-PEN-006 | Anexo I P-03 y S-02 (sin proveedor de mapas listado); política de uso de OSM (conocimiento general, validar) |
| MX-PEN-007 | BPR-R03 n.º 4; BPR-R04 C-07; Anexo I P-07 |
| MX-PEN-008 | BPR-R03 n.º 6 (CRÍTICA); BPR-R04 C-01 |
| MX-PEN-009 | BPR-R03 n.º 2; BPR-R04 D-02 |
| MX-PEN-010 | BPR-R03 n.º 10; BPR-R04 C-03 |
| MX-PEN-011 | BPR-R03 n.º 12; BPR-R04 C-06; Anexo I P-07 |
| MX-PEN-012 | BPR-R03 n.º 11; BPR-R04 C-05 |
| MX-PEN-013 | BPR-R03 n.º 9; alcance comercial p. 03 |
| MX-PEN-014 | BPR-R03 n.º 14 (CRÍTICA); BPR-R04 C-08 |
| MX-PEN-015 | TRQ v2.4 (R01 31:36 frente a 27:04) |
| MX-PEN-016 | BPR-R03 n.º 15; BPR-R04 D-03 |
| MX-PEN-017 | BPR-R03 n.º 16; BPR-R04 D-08; TRQ v2.4 |
| MX-PEN-018 | BPR-R03 n.º 18; hubspot-integracion-MX.md §3 (conflicto de número) |
| MX-PEN-019 | BPR-R03 n.º 19 y 20 (CRÍTICAS); alcance comercial desglose B |
| MX-PEN-020 | MX-ESM-R01 v0.3 §04 frente a PRE v1.3 lámina 23 y guía §2.2 req. 3 |
| MX-PEN-021 | BPR-R03 n.º 23; BPR-R04 D-04; alcance comercial desglose B |
| MX-PEN-022 | alcance comercial H·4; MX-CHG-R01 v0.3; MX-ESM-R01 §03 |
| MX-PEN-023 | Guía de arranque §2.2 req. 6; PRE v1.3 lámina 22 |
| MX-PEN-024 | alcance comercial H·6; hubspot-integracion-MX.md §2 |
| MX-PEN-025 | MX-CONF-003; BPR-R04 D-07; TRQ v2.4 (R01 12:43) |
| MX-PEN-026 | Contrato Anexo IV; guía §2.2 req. 8; BPR-R03 n.º 17 |
| MX-PEN-027 | Contrato Anexo IV («Derechos de los titulares»); BPR-R03 n.º 17 |
| MX-PEN-028 | Anexo I P-06 («correos»); I-01 a I-04 sin proveedor de correo |
| MX-PEN-029 | Anexo I I-02; BPR-R03 n.º 28; ADDENDUM 2-dic-2026 |
| MX-PEN-030 | BPR-R03 n.º 29; guía §3.4 |
| MX-PEN-031 | TRQ v2.4 (R01 16:57); MX-RF-M01-006 |
| MX-PEN-032 | TRQ v2.4 MX-RF-M01-006; Lamudi/Inmuebles24 (benchmark) |
_[Párrafo de contexto comercial omitido en la copia del repositorio.]_
| MX-PEN-034 | PRE v2.5 láminas 04 y 10; alcance comercial (S-04 PROPUESTA); acuerdo marco |
| MX-PEN-035 | quisqueyahome.com (calidad de ubicación declarada, verificado 2-dic-2026) |
| MX-PEN-036 | Anexo I S-03; alcance comercial S-03; BPR-R03 n.º 5 |
| MX-PEN-037 | Anexo I P-06; acuerdo marco |
| MX-PEN-038 | TRQ v2.4 (R01 16:43); alcance comercial p. 03 |
| MX-PEN-039 | BPR-R03 n.º 35; alcance comercial |
| MX-PEN-040 | Contrapropuesta; PRE v2.5 lámina 03 |
| MX-PEN-041 | Referencia visual del cliente 2/5 (tarjeta del Concierge) |
| MX-PEN-042 | Anexo I I-03; Plan Maestro §09 (referencia de la fábrica) |
_[Párrafo de contexto comercial omitido en la copia del repositorio.]_
| MX-PEN-044 | Anexo I I-03 y C-01; alcance comercial |
| MX-PEN-045 | Referencia visual del cliente 3/5; no figura en Anexo I |
| MX-PEN-046 | Referencia visual del cliente 3/5; benchmark (Airbnb) |
| MX-PEN-047 | Benchmark (Zillow, Idealista); referencia 3/5 |
| MX-PEN-048 | Benchmark (Zillow, Idealista) |
| MX-PEN-049 | Referencia visual del cliente 2/5 y 5/5 |
| MX-PEN-050 | Referencia visual del cliente 4/5 |
| MX-PEN-051 | Referencia visual del cliente 1/5 y 2/5 |
| MX-PEN-052 | Referencia visual del cliente 2/5 |
| MX-PEN-053 | Referencia visual del cliente 1/5 |
| MX-PEN-054 | Referencia visual del cliente 1/5 frente a MX-RN-001 y TRQ v2.4 |
| MX-PEN-055 | Referencia visual del cliente 1/5; benchmark |
| MX-PEN-056 | MX-RF-M01-011; referencia visual 1/5; Anexo I P-05 («países») |
| MX-PEN-057 | Referencia visual del cliente 1/5 |
| MX-PEN-058 | Benchmark (Lamudi, Zillow) |
| MX-PEN-059 | Inventario maestro (SUPUESTO); ASVS |
| MX-PEN-060 | Inventario maestro (SUPUESTO) |
| MX-PEN-061 | Inventario maestro (SUPUESTO) |
| MX-PEN-062 | guia-identidad-paleta-tipografia.pdf; ADDENDUM 2-dic-2026 |
_[Párrafo de contexto comercial omitido en la copia del repositorio.]_
_[Párrafo de contexto comercial omitido en la copia del repositorio.]_

> **Numeración del prototipo.** `salida/prototipo/pendientes.yaml` usa MX-PEN-001 a MX-PEN-014 con significados distintos. Para el diseño rige este documento; al integrar, el prototipo debe renumerar o citar «PEN del prototipo» para evitar confusión.

# Glosario

| Término | Significado |
|---|---|
| ARCO | Derechos de acceso, rectificación, cancelación y oposición |
_[Párrafo de contexto comercial omitido en la copia del repositorio.]_
| CMS Studio | Panel de administración de contenido del portal |
| Lead | Contacto de un interesado que llega por un formulario |
| Mandato | Autorización del propietario para publicar su propiedad, con vigencia |
| Outbox | Cola de eventos en la base de datos para enviarlos a HubSpot |
| PEN | Pendiente por confirmar |
| PWA | Aplicación web instalable |
| SUPUESTO | Decisión del diseño sin fuente que la fije |
| OC | Fuera del Anexo I; requiere Orden de Cambio  |
| MOVE IN SCORE | Puntaje de 10 factores de la referencia del cliente (OC) |
| Concierge | Asesor asignado al cliente con mensajería (OC) |

# Anexo A: detalle de las 104 pantallas

Alcance: A1 = Anexo I; OC = fuera del Anexo I (Orden de Cambio, MX-PEN correspondiente); A1|OC = mixta. Estados de cada pantalla: normal, carga, vacío, error, sin permisos y sin conexión cuando aplica.

## Grupo 0 · Sistema

### MX-SCR-001 · Splash y carga inicial PWA

- **Ruta:** `/ (al abrir la PWA instalada)` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-04 · **Prioridad de mockup:** baja
- **Propósito:** Primer pantallazo al abrir la app instalada: logotipo, progreso y precarga del shell.
- **Componentes:** Logotipo oficial (SVG blanco o negro); Progress; Texto de estado
- **Datos:** idioma
- **Acciones:** Esperar la carga; Reintentar si falla
- **Requisitos:** MX-RF-M01-023, MX-RF-M01-047
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Pantalla completa; fondo blanco con logotipo negro, o negro con logotipo blanco; sin parpadeo si carga en menos de 1 s.

### MX-SCR-002 · Skeletons globales (catálogo de patrones de carga)

- **Ruta:** `Catálogo de UI kit (sin ruta pública)` · **Rol:** Sistema · **Alcance:** A1 · **Anexo I:** P-04 · **Prioridad de mockup:** baja
- **Propósito:** Documenta los patrones de carga: tarjeta, ficha, lista, tabla, formulario y mapa.
- **Componentes:** Skeleton; Shimmer (reducido con prefers-reduced-motion)
- **Datos:** —
- **Acciones:** Ninguna (referencia)
- **Requisitos:** MX-RF-M01-047
- **Estados:** carga (skeleton)
- **Responsive:** Las proporciones del skeleton coinciden con el contenido final para evitar saltos (CLS ≤ 0.1).

### MX-SCR-003 · Error 404

- **Ruta:** `/404` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-08 · **Prioridad de mockup:** baja
- **Propósito:** Página no encontrada con buscador y accesos a Comprar, Rentar y zonas; respuesta HTTP 404 real.
- **Componentes:** EmptyState; Input de búsqueda; Button
- **Datos:** redireccion
- **Acciones:** Buscar; Ir al inicio
- **Requisitos:** MX-RF-M01-027
- **Estados:** normal
- **Responsive:** Una columna en móvil; sin ilustraciones pesadas.

### MX-SCR-004 · Error 500

- **Ruta:** `/500` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Error del servidor con código de correlación para soporte y botón Reintentar.
- **Componentes:** EmptyState; Button; Alert
- **Datos:** auditoria
- **Acciones:** Reintentar; Ir al inicio
- **Requisitos:** MX-RNF-015
- **Estados:** normal
- **Responsive:** El código de correlación se puede copiar con un toque.

### MX-SCR-005 · Sin conexión (offline PWA)

- **Ruta:** `/offline` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-04 · **Prioridad de mockup:** baja
- **Propósito:** Aviso de falta de conexión con acceso a favoritos y fichas visitadas guardadas.
- **Componentes:** Alert; Tarjetas de propiedad guardadas; Button
- **Datos:** propiedad
- **Acciones:** Reintentar; Abrir favoritos
- **Requisitos:** MX-RF-M01-025
- **Estados:** normal, sin conexión (PWA), vacío
- **Responsive:** El service worker sirve esta ruta cuando no hay red y la ruta pedida no está en caché.

### MX-SCR-006 · Mantenimiento

- **Ruta:** `/mantenimiento` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** S-02 · **Prioridad de mockup:** baja
- **Propósito:** Página 503 durante despliegues o mantenimiento, con hora estimada y contacto.
- **Componentes:** EmptyState; Button
- **Datos:** configuracion_sitio
- **Acciones:** Reintentar
- **Requisitos:** MX-RF-M06-008
- **Estados:** normal
- **Responsive:** Una columna; el texto viene de configuración.

### MX-SCR-007 · Banner y hoja de instalación PWA

- **Ruta:** `Superposición (sin ruta)` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-04 · **Prioridad de mockup:** baja
- **Propósito:** Invita a instalar la app desde el navegador; en iOS explica Compartir y Añadir a inicio.
- **Componentes:** Sheet/Drawer; Button; Banner
- **Datos:** idioma
- **Acciones:** Instalar; Ahora no; No volver a mostrar
- **Requisitos:** MX-RF-M01-023
- **Estados:** normal
- **Responsive:** Hoja inferior en móvil; banner discreto en escritorio. Nunca bloquea la navegación.

### MX-SCR-008 · Consentimiento de cookies y preferencias

- **Ruta:** `Superposición (sin ruta)` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-08 · **Prioridad de mockup:** baja
- **Propósito:** Banner y panel de preferencias; GA4 solo se carga con consentimiento; casillas no premarcadas.
- **Componentes:** Dialog; Switch; Button; Link a aviso de privacidad
- **Datos:** documento_legal, consentimiento
- **Acciones:** Aceptar; Rechazar; Configurar; Guardar preferencias
- **Requisitos:** MX-RF-M01-028, MX-RF-M01-029, MX-RN-014
- **Estados:** normal, carga (skeleton)
- **Responsive:** Aceptar y Rechazar con el mismo peso visual; foco atrapado en el panel; no oculta el contenido.

### MX-SCR-009 · Selector de idioma, país y moneda

- **Ruta:** `Modal (sin ruta)` · **Rol:** Visitante anónimo · **Alcance:** A1|OC · **Anexo I:** P-06 · **Prioridad de mockup:** baja
- **Propósito:** Cambia el idioma (A1) y, si se confirma, país y moneda (OC).
- **Componentes:** Dialog; RadioGroup; Select; Button
- **Datos:** idioma, pais, pais_moneda
- **Acciones:** Elegir idioma; Elegir país y moneda (OC); Guardar
- **Requisitos:** MX-RF-M01-026, MX-RF-M01-044
- **Estados:** normal
- **Responsive:** Hoja inferior en móvil; el idioma se refleja en la URL.

## Grupo 1 · Público (web y PWA)

### MX-SCR-101 · Inicio

- **Ruta:** `/{idioma}` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-01, P-08 · **Prioridad de mockup:** alta
- **Propósito:** Buscador protagonista, propiedades destacadas, accesos por zona y operación, y llamada a publicar propiedad.
- **Componentes:** Navbar pública; Buscador (píldora); Tarjeta de propiedad; Carrusel; Card de zona; Footer
- **Datos:** propiedad, zona, amenidad
- **Acciones:** Buscar; Abrir una zona; Ver destacada; Publicar propiedad
- **Requisitos:** MX-RF-M01-035, MX-RF-M01-001, MX-RF-M01-033
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Buscador a ancho completo en móvil; carruseles con scroll horizontal y ajuste al siguiente elemento.

### MX-SCR-102 · Explorar en el mapa

- **Ruta:** `/{idioma}/mapa` · **Rol:** Visitante anónimo · **Alcance:** A1|OC · **Anexo I:** P-03, P-01 · **Prioridad de mockup:** alta
- **Propósito:** Mapa a pantalla completa con navbar flotante, buscador píldora, chips de filtro, controles de mapa y carrusel inferior de tarjetas (referencia del cliente 1/5). Dibujar área e Inversionista son OC.
- **Componentes:** Navbar flotante; Buscador (píldora); Chips de filtro; Mapa (Leaflet); Pin de precio; Cluster; Controles de mapa; Bottom sheet; Carrusel de tarjetas
- **Datos:** propiedad, zona, medio
- **Acciones:** Mover o acercar el mapa; Buscar en esta zona; Filtrar; Dibujar área (OC); Ubicarme; Guardar favorito; Abrir ficha
- **Requisitos:** MX-RF-M01-002, MX-RF-M01-012, MX-RF-M01-013, MX-RF-M01-014, MX-RF-M01-015, MX-RF-M01-041
- **Estados:** normal, carga (skeleton), vacío, error, sin conexión (PWA)
- **Responsive:** Escritorio: mapa total y panel inferior de 3 alturas. Móvil: ver MX-SCR-104. Si el mapa no carga, ofrece la lista (MX-RF-M01-048).

### MX-SCR-103 · Resultados: lista y mapa divididos

- **Ruta:** `/{idioma}/buscar` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-01, P-03 · **Prioridad de mockup:** alta
- **Propósito:** Lista de tarjetas (40 %) y mapa (60 %) sincronizados con resaltado cruzado, orden y contador de resultados.
- **Componentes:** Barra de búsqueda con chips; Lista de tarjetas; Mapa (Leaflet); Pin de precio; Cluster; Select de orden; Paginación o carga por bloques
- **Datos:** propiedad, zona, medio
- **Acciones:** Filtrar; Ordenar; Buscar al mover el mapa; Resaltar tarjeta o pin; Favorito; Abrir ficha
- **Requisitos:** MX-RF-M01-001, MX-RF-M01-003, MX-RF-M01-004, MX-RF-M01-012, MX-RF-M01-014, MX-RF-M01-016, MX-RF-M01-017
- **Estados:** normal, carga (skeleton), vacío, error, sin conexión (PWA)
- **Responsive:** Escritorio ≥ 1024: dos paneles con separador fijo; tablet 834: lista y mapa en pestañas. Los filtros viven en la URL.

### MX-SCR-104 · Resultados en móvil: mapa con bottom sheet y conmutador

- **Ruta:** `/{idioma}/buscar (móvil)` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-03, P-04 · **Prioridad de mockup:** alta
- **Propósito:** Mapa con hoja inferior arrastrable de tres alturas (mínima, media, completa) y conmutador Mapa/Lista.
- **Componentes:** Chips de filtro; Mapa; Bottom sheet (3 alturas); Conmutador Mapa/Lista; Tarjeta compacta
- **Datos:** propiedad, zona
- **Acciones:** Arrastrar la hoja; Alternar Mapa/Lista; Filtrar; Abrir ficha
- **Requisitos:** MX-RF-M01-012, MX-RF-M01-014, MX-RF-M01-048
- **Estados:** normal, carga (skeleton), vacío, error, sin conexión (PWA)
- **Responsive:** 390 px. La altura completa equivale a la lista; el gesto no compite con el desplazamiento del mapa (asa propia).

### MX-SCR-105 · Más filtros

- **Ruta:** `Modal /{idioma}/buscar?filtros=1` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-01 · **Prioridad de mockup:** baja
- **Propósito:** Panel con precio (histograma), operación, tipo, recámaras, baños, m², mascotas, amenidades y disponibilidad, con contador de resultados en el botón.
- **Componentes:** Dialog o Sheet; Slider de rango; Histograma; Checkbox; RadioGroup; Chips; Button
- **Datos:** propiedad, amenidad
- **Acciones:** Aplicar; Limpiar; Cerrar
- **Requisitos:** MX-RF-M01-003, MX-RF-M01-004, MX-RF-M01-015
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Hoja a pantalla completa en móvil con botón fijo «Ver N propiedades». Solo filtros de campos definidos (alcance comercial).

### MX-SCR-106 · Sin resultados

- **Ruta:** `/{idioma}/buscar (estado vacío)` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-01 · **Prioridad de mockup:** baja
- **Propósito:** Explica por qué no hay resultados y sugiere quitar filtros o ampliar la zona.
- **Componentes:** EmptyState; Chips de filtros activos; Button
- **Datos:** zona
- **Acciones:** Quitar un filtro; Ampliar zona; Guardar búsqueda (OC)
- **Requisitos:** MX-RF-M01-001
- **Estados:** vacío
- **Responsive:** Los filtros activos se pueden quitar uno a uno.

### MX-SCR-107 · Ficha de propiedad (escritorio)

- **Ruta:** `/{idioma}/propiedad/{slug}` · **Rol:** Visitante anónimo · **Alcance:** A1|OC · **Anexo I:** P-02, P-05, H-01 · **Prioridad de mockup:** alta
- **Propósito:** Galería con contador, título, ubicación, pestañas (Descripción, Características, Ubicación, Amenidades, Planos, Tour virtual, Documentos públicos, Vecindario) y columna derecha fija con precio, Agendar visita, WhatsApp y formulario. Verificación y score son OC.
- **Componentes:** Galería en mosaico; Tabs; Card de características; Fila de amenidades; Mapa de la zona; Panel sticky de contacto; Badge de estado; Breadcrumb
- **Datos:** propiedad, propiedad_traduccion, medio, amenidad, asesor, zona
- **Acciones:** Abrir galería; Agendar visita; Enviar interés; WhatsApp; Guardar; Compartir; Comparar (OC); Imprimir
- **Requisitos:** MX-RF-M01-006, MX-RF-M01-007, MX-RF-M01-018, MX-RF-M01-019, MX-RF-M01-020, MX-RF-M01-021, MX-RF-M01-022, MX-RF-M01-031
- **Estados:** normal, carga (skeleton), vacío, error, sin conexión (PWA)
- **Responsive:** 1440: contenido 8 columnas y panel sticky 4. 834: panel pasa a barra inferior. Los campos que no apliquen a la renta no aparecen vacíos.

### MX-SCR-108 · Ficha de propiedad (móvil)

- **Ruta:** `/{idioma}/propiedad/{slug} (móvil)` · **Rol:** Visitante anónimo · **Alcance:** A1|OC · **Anexo I:** P-02 · **Prioridad de mockup:** alta
- **Propósito:** Galería a ancho completo con deslizamiento y barra inferior fija con precio, WhatsApp y Agendar visita.
- **Componentes:** Galería deslizable; Barra inferior fija; Tabs desplazables; Accordion; Sheet
- **Datos:** propiedad, medio, asesor
- **Acciones:** Deslizar fotos; Agendar visita; WhatsApp; Guardar
- **Requisitos:** MX-RF-M01-006, MX-RF-M01-022, MX-RF-M01-021
- **Estados:** normal, carga (skeleton), vacío, error, sin conexión (PWA)
- **Responsive:** 390 px; la barra inferior respeta el área segura de iOS y no tapa el contenido final.

### MX-SCR-109 · Galería a pantalla completa y planos

- **Ruta:** `/{idioma}/propiedad/{slug}/galeria` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-02 · **Prioridad de mockup:** baja
- **Propósito:** Lightbox con contador, teclado, gestos de pellizco y vista de planos.
- **Componentes:** Lightbox; Botones de navegación; Contador; Tabs Fotos/Planos
- **Datos:** medio, medio_traduccion
- **Acciones:** Siguiente/anterior; Zoom; Cerrar con Esc
- **Requisitos:** MX-RF-M01-018
- **Estados:** carga (skeleton), error
- **Responsive:** Foco atrapado; el texto alternativo se anuncia al cambiar de foto.

### MX-SCR-110 · Tour virtual 360 y video

- **Ruta:** `/{idioma}/propiedad/{slug}/tour` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-02 · **Prioridad de mockup:** baja
- **Propósito:** Reproduce el video de YouTube y el recorrido 360 del cliente en un modal sin salir de la ficha.
- **Componentes:** Dialog; iframe de YouTube (modo de privacidad); iframe del tour; Tabs
- **Datos:** propiedad
- **Acciones:** Reproducir; Cambiar entre video y 360; Cerrar
- **Requisitos:** MX-RF-M01-007, MX-RF-M01-019
- **Estados:** carga (skeleton), vacío, error
- **Responsive:** Relación 16:9; carga diferida; carga el iframe solo con acción del usuario.

### MX-SCR-111 · Todas las amenidades

- **Ruta:** `Modal en la ficha` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-02 · **Prioridad de mockup:** baja
- **Propósito:** Lista agrupada por categoría con ícono.
- **Componentes:** Dialog; Lista agrupada; Iconos Lucide
- **Datos:** amenidad, amenidad_traduccion, propiedad_amenidad
- **Acciones:** Cerrar
- **Requisitos:** MX-RF-M02-007
- **Estados:** normal, vacío
- **Responsive:** Hoja inferior en móvil.

### MX-SCR-112 · Formulario de interés

- **Ruta:** `Panel en la ficha o /{idioma}/propiedad/{slug}/contacto` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-02, H-01 · **Prioridad de mockup:** alta
- **Propósito:** Captura nombre, correo, teléfono, mensaje y consentimiento no premarcado; guarda el lead localmente antes de enviarlo a HubSpot.
- **Componentes:** Form; Input; Textarea; Checkbox de consentimiento; Button; Alert
- **Datos:** lead, contacto, consentimiento, documento_legal
- **Acciones:** Enviar; Ver aviso de privacidad
- **Requisitos:** MX-RF-M01-020, MX-RF-M01-010, MX-RN-010, MX-RN-014
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Errores junto al campo y resumen al enviar; etiquetas persistentes; objetivos táctiles de 44 px.

### MX-SCR-113 · Agendar visita

- **Ruta:** `/{idioma}/propiedad/{slug}/visita` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-02, H-01 · **Prioridad de mockup:** alta
- **Propósito:** Calendario, franjas, datos de contacto, consentimiento y confirmación. Crea una solicitud de visita que llega a HubSpot como reunión.
- **Componentes:** Stepper; Calendar; Radio de franjas; Form; Checkbox de consentimiento; Button
- **Datos:** visita, lead, contacto, consentimiento, propiedad
- **Acciones:** Elegir fecha; Elegir franja; Enviar solicitud
- **Requisitos:** MX-RF-M01-021, MX-RF-M03-018, MX-RN-014
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Tres pasos con indicador; en móvil ocupa toda la pantalla. La modalidad (solicitud o reserva) depende de MX-PEN-016.

### MX-SCR-114 · Confirmación de envío o visita solicitada

- **Ruta:** `/{idioma}/propiedad/{slug}/gracias` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-02, H-01 · **Prioridad de mockup:** baja
- **Propósito:** Resumen con folio, próximos pasos y accesos para seguir explorando.
- **Componentes:** Card de confirmación; Button
- **Datos:** lead, visita
- **Acciones:** Seguir explorando; Agregar al calendario
- **Requisitos:** MX-RF-M01-020, MX-RF-M01-021
- **Estados:** normal
- **Responsive:** El folio se anuncia con aria-live.

### MX-SCR-115 · Comparar propiedades

- **Ruta:** `/{idioma}/comparar` · **Rol:** Visitante anónimo · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** media
- **Propósito:** Compara de 2 a 4 propiedades lado a lado con diferencias resaltadas.
- **Componentes:** Tabla comparativa; Tarjeta compacta; Badge de diferencia; Button
- **Datos:** propiedad, comparacion, comparacion_propiedad
- **Acciones:** Quitar; Agregar; Abrir ficha
- **Requisitos:** MX-RF-M07-013
- **Estados:** normal, vacío
- **Responsive:** Móvil: tarjetas apiladas con carrusel por atributo. Referencia del cliente · fuera del Anexo I · MX-PEN-048.

### MX-SCR-116 · Favoritos sin cuenta

- **Ruta:** `/{idioma}/favoritos` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-04 · **Prioridad de mockup:** baja
- **Propósito:** Propiedades guardadas en el dispositivo; avisa que se pierden al borrar el navegador y sugiere cuenta (OC).
- **Componentes:** Cuadrícula de tarjetas; EmptyState; Alert; Button
- **Datos:** propiedad, favorito
- **Acciones:** Quitar favorito; Abrir ficha; Compartir lista
- **Requisitos:** MX-RF-M01-024, MX-RF-M01-008
- **Estados:** normal, vacío, sin conexión (PWA)
- **Responsive:** Funciona sin conexión con los datos guardados.

### MX-SCR-117 · Página de zona

- **Ruta:** `/{idioma}/zona/{slug}` · **Rol:** Visitante anónimo · **Alcance:** A1|OC · **Anexo I:** P-05, P-08 · **Prioridad de mockup:** baja
- **Propósito:** Landing SEO de una zona con mapa, propiedades y descripción; estadísticas de mercado son OC.
- **Componentes:** Hero de zona; Mapa; Lista de tarjetas; Breadcrumb; Texto SEO
- **Datos:** zona, zona_traduccion, propiedad
- **Acciones:** Ver en mapa; Filtrar
- **Requisitos:** MX-RF-M02-005, MX-RF-M01-027, MX-RF-M01-046
- **Estados:** normal, carga (skeleton), vacío
- **Responsive:** Metadatos y datos estructurados por zona e idioma.

### MX-SCR-118 · Listado por país y zonas

- **Ruta:** `/{idioma}/zonas` · **Rol:** Visitante anónimo · **Alcance:** A1|OC · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Índice de países y zonas con conteo de propiedades; multi-país con RD es OC.
- **Componentes:** Tabs de país; Card de zona
- **Datos:** pais, zona
- **Acciones:** Abrir zona
- **Requisitos:** MX-RF-M01-011, MX-RF-M01-043
- **Estados:** normal, vacío
- **Responsive:** Una columna en móvil.

### MX-SCR-119 · Publica tu propiedad

- **Ruta:** `/{idioma}/publica-tu-propiedad` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Explica el proceso (registro, solicitud, revisión, publicación), documentos y reglas; lleva al registro del propietario.
- **Componentes:** Stepper informativo; Accordion de reglas; Button
- **Datos:** propietario
- **Acciones:** Registrarme como propietario; Iniciar sesión
- **Requisitos:** MX-RF-M01-033, MX-RF-M04-005
- **Estados:** normal
- **Responsive:** Una columna en móvil; texto claro de que nada se publica sin aprobación.

### MX-SCR-120 · Sobre MOVE IN

- **Ruta:** `/{idioma}/nosotros` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Página institucional editable en el CMS.
- **Componentes:** Bloques de contenido
- **Datos:** configuracion_sitio
- **Acciones:** Contactar
- **Requisitos:** MX-RF-M01-036, MX-RF-M02-019
- **Estados:** normal, carga (skeleton)
- **Responsive:** Textos aportados por el cliente (MX-PEN-040).

### MX-SCR-121 · Contacto general

- **Ruta:** `/{idioma}/contacto` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** H-01 · **Prioridad de mockup:** baja
- **Propósito:** Formulario general sin propiedad; crea un lead de contacto general.
- **Componentes:** Form; Input; Textarea; Checkbox de consentimiento
- **Datos:** lead, contacto, consentimiento
- **Acciones:** Enviar
- **Requisitos:** MX-RF-M01-034
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Misma lógica de consentimiento que MX-SCR-112.

### MX-SCR-122 · Preguntas frecuentes

- **Ruta:** `/{idioma}/preguntas-frecuentes` · **Rol:** Visitante anónimo · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Preguntas frecuentes administrables (SUPUESTO).
- **Componentes:** Accordion; Buscador
- **Datos:** configuracion_sitio
- **Acciones:** Expandir; Buscar
- **Requisitos:** MX-RF-M02-019
- **Estados:** normal, vacío
- **Responsive:** MX-PEN-060.

### MX-SCR-123 · Aviso de privacidad (integral)

- **Ruta:** `/{idioma}/privacidad` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-08 · **Prioridad de mockup:** baja
- **Propósito:** Aviso integral y simplificado, versionado por idioma, con finalidades y derechos ARCO. Texto sujeto a validación legal.
- **Componentes:** Documento largo con índice; Enlace a ARCO
- **Datos:** documento_legal
- **Acciones:** Ir a derechos ARCO
- **Requisitos:** MX-RF-M01-029
- **Estados:** normal, carga (skeleton)
- **Responsive:** Índice fijo en escritorio; texto a 65–75 caracteres por línea.

### MX-SCR-124 · Términos y condiciones

- **Ruta:** `/{idioma}/terminos` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-08 · **Prioridad de mockup:** baja
- **Propósito:** Términos del portal por idioma.
- **Componentes:** Documento largo
- **Datos:** documento_legal
- **Acciones:** Leer
- **Requisitos:** MX-RF-M01-029
- **Estados:** normal, carga (skeleton)
- **Responsive:** Igual que MX-SCR-123.

### MX-SCR-125 · Derechos ARCO (solicitud)

- **Ruta:** `/{idioma}/privacidad/derechos-arco` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-08 · **Prioridad de mockup:** baja
- **Propósito:** Formulario para acceso, rectificación, cancelación u oposición; devuelve un folio.
- **Componentes:** Form; Select de derecho; Textarea; Button
- **Datos:** solicitud_arco
- **Acciones:** Enviar solicitud
- **Requisitos:** MX-RF-M01-030, MX-RF-M02-016
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Verificación de identidad por correo; plazo fijado por validación legal (MX-PEN-026).

### MX-SCR-126 · Modo Inversionista

- **Ruta:** `/{idioma}/inversionistas` · **Rol:** Visitante anónimo · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Vista con filtros y métricas de rentabilidad (referencia: chip «Inversionista»).
- **Componentes:** Chips; Tarjetas con métricas; Mapa
- **Datos:** propiedad
- **Acciones:** Filtrar; Abrir ficha
- **Requisitos:** MX-RF-M01-040
- **Estados:** normal, vacío
- **Responsive:** Referencia del cliente · fuera del Anexo I · MX-PEN-053.

### MX-SCR-127 · Verificación de propiedad y MOVE IN SCORE

- **Ruta:** `/{idioma}/verificacion` · **Rol:** Visitante anónimo · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Explica el check de verificación y los 10 factores del score, con su descargo.
- **Componentes:** Lista de factores; Barra de puntaje; Accordion
- **Datos:** verificacion_propiedad, score_factor
- **Acciones:** Leer; Volver a la ficha
- **Requisitos:** MX-RF-M01-037, MX-RF-M01-039
- **Estados:** normal
- **Responsive:** Referencia del cliente · fuera del Anexo I · MX-PEN-051 y 052.

## Grupo 2 · Autenticación

### MX-SCR-201 · Iniciar sesión

- **Ruta:** `/acceso` · **Rol:** Visitante anónimo · **Alcance:** A1|OC · **Anexo I:** P-07, P-05 · **Prioridad de mockup:** alta
- **Propósito:** Acceso de personal interno y propietarios (A1) y de clientes (OC); correo y contraseña; enlace mágico es SUPUESTO.
- **Componentes:** Form; Input; Button; Alert; Enlace a recuperar
- **Datos:** usuario, sesion
- **Acciones:** Entrar; Recuperar contraseña; Crear cuenta (OC)
- **Requisitos:** MX-RF-M02-009, MX-RF-M04-006
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Tarjeta centrada; bloqueo temporal tras intentos fallidos con mensaje genérico.

### MX-SCR-202 · Registro de cliente

- **Ruta:** `/registro` · **Rol:** Visitante anónimo · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Alta de cliente con verificación de correo y consentimiento.
- **Componentes:** Form; Checkbox de consentimiento; Button
- **Datos:** usuario, perfil_cliente, consentimiento
- **Acciones:** Crear cuenta
- **Requisitos:** MX-RF-M07-001
- **Estados:** normal, carga (skeleton), error
- **Responsive:** MX-PEN-045. Registro de propietario va por MX-SCR-119 y 206.

### MX-SCR-203 · Recuperar contraseña

- **Ruta:** `/acceso/recuperar` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Solicita enlace de restablecimiento sin revelar si el correo existe.
- **Componentes:** Form; Button; Alert
- **Datos:** usuario, token_un_uso
- **Acciones:** Enviar enlace
- **Requisitos:** MX-RF-M02-009
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Respuesta idéntica exista o no la cuenta.

### MX-SCR-204 · Restablecer contraseña

- **Ruta:** `/acceso/restablecer/{token}` · **Rol:** Visitante anónimo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Define nueva contraseña con medidor y reglas visibles.
- **Componentes:** Form; Input de contraseña; Progress
- **Datos:** token_un_uso, usuario
- **Acciones:** Guardar contraseña
- **Requisitos:** MX-RF-M02-009
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Token de un solo uso con caducidad; error claro si venció.

### MX-SCR-205 · Verificación de correo y 2FA

- **Ruta:** `/acceso/verificacion` · **Rol:** Administrador · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Código TOTP para administración y soporte, y verificación de correo (SUPUESTO).
- **Componentes:** Input OTP; Button; Alert
- **Datos:** usuario
- **Acciones:** Verificar; Usar código de respaldo
- **Requisitos:** MX-RF-M02-009
- **Estados:** normal, carga (skeleton), error
- **Responsive:** MX-PEN-059.

### MX-SCR-206 · Invitación aceptada

- **Ruta:** `/invitacion/{token}` · **Rol:** Propietario externo · **Alcance:** A1 · **Anexo I:** P-07, P-05 · **Prioridad de mockup:** baja
- **Propósito:** Alta de usuario interno o propietario: define contraseña, acepta términos y activa 2FA si aplica.
- **Componentes:** Form; Checkbox; Button
- **Datos:** usuario, token_un_uso, propietario
- **Acciones:** Aceptar invitación
- **Requisitos:** MX-RF-M04-006, MX-RF-M02-009
- **Estados:** normal, carga (skeleton), error
- **Responsive:** Indica el rol que se asignará.

## Grupo 3 · Área de cliente

### MX-SCR-301 · Dashboard del cliente

- **Ruta:** `/cuenta` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Resumen de actividad, próxima visita y acceso al Concierge.
- **Componentes:** Sidebar de cliente; Cards; Lista de actividad
- **Datos:** perfil_cliente, journey, visita
- **Acciones:** Navegar
- **Requisitos:** MX-RF-M07-002
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Sidebar colapsa a menú inferior en móvil. MX-PEN-045.

### MX-SCR-302 · Propiedades guardadas

- **Ruta:** `/cuenta/guardadas` · **Rol:** Interesado registrado · **Alcance:** A1|OC · **Anexo I:** P-04 · **Prioridad de mockup:** media
- **Propósito:** Cuadrícula con tabs Todas, Comprar y Rentar, orden, conmutador cuadrícula/lista y «Cargar más» (referencia 3/5). Los favoritos locales son A1; la cuenta es OC.
- **Componentes:** Sidebar de cliente; Tabs con subrayado rojo; Cuadrícula de tarjetas; Select de orden; Button Cargar más
- **Datos:** favorito, propiedad
- **Acciones:** Quitar de guardadas; Ordenar; Cambiar vista; Cargar más
- **Requisitos:** MX-RF-M07-003, MX-RF-M01-024
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Tres columnas en escritorio, una en móvil. MX-PEN-017.

### MX-SCR-303 · Mis colecciones

- **Ruta:** `/cuenta/colecciones` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Lista de colecciones con portada y conteo.
- **Componentes:** Cuadrícula; Dialog de crear; Button
- **Datos:** coleccion, coleccion_propiedad
- **Acciones:** Crear; Renombrar; Eliminar
- **Requisitos:** MX-RF-M07-004
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** MX-PEN-046.

### MX-SCR-304 · Detalle de colección

- **Ruta:** `/cuenta/colecciones/{id}` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Propiedades de una colección con enlace de solo lectura para compartir.
- **Componentes:** Lista de tarjetas; Dialog de compartir; Toast
- **Datos:** coleccion, coleccion_propiedad
- **Acciones:** Compartir; Quitar propiedad; Reordenar
- **Requisitos:** MX-RF-M07-004
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** MX-PEN-046.

### MX-SCR-305 · Búsquedas guardadas y alertas

- **Ruta:** `/cuenta/busquedas` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Búsquedas con su frecuencia de alerta por correo.
- **Componentes:** Lista; Select de frecuencia; Switch
- **Datos:** busqueda_guardada
- **Acciones:** Abrir búsqueda; Cambiar frecuencia; Eliminar
- **Requisitos:** MX-RF-M07-005
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** MX-PEN-047.

### MX-SCR-306 · Visitas y citas

- **Ruta:** `/cuenta/visitas` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Próximas y pasadas; reprogramar o cancelar.
- **Componentes:** Tabs; Lista; Dialog; Calendar
- **Datos:** visita, lead
- **Acciones:** Reprogramar; Cancelar
- **Requisitos:** MX-RF-M07-006
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** La confirmación real vive en HubSpot (A1).

### MX-SCR-307 · Mi Journey

- **Ruta:** `/cuenta/journey` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** media
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Recorrido de 7 etapas (Búsqueda, Visita, Decisión, Oferta, Documentación, Closing, MOVE IN Care), «Tu siguiente paso», resumen y actividad reciente (referencia 4/5).
- **Componentes:** Stepper horizontal; Card de próximo paso; Resumen; Línea de tiempo
- **Datos:** journey, journey_etapa, journey_evento
- **Acciones:** Agendar visita; Hablar con Concierge
- **Requisitos:** MX-RF-M07-012
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Stepper vertical en móvil. MX-PEN-050.

### MX-SCR-308 · Mensajes con Concierge

- **Ruta:** `/cuenta/mensajes` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** media
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Tres columnas: conversaciones, chat con tarjeta de propiedad embebida y perfil del Concierge (referencia 5/5).
- **Componentes:** Lista de conversaciones; Chat; Compositor; Tarjeta de propiedad en chat; Panel de perfil; Badge de no leídos
- **Datos:** conversacion, mensaje, asesor
- **Acciones:** Enviar mensaje; Adjuntar; Ver propiedad; Escribir por WhatsApp
- **Requisitos:** MX-RF-M07-010, MX-RF-M07-011
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Escritorio: 3 columnas; tablet: 2; móvil: MX-SCR-309. MX-PEN-049.

### MX-SCR-309 · Conversación (móvil)

- **Ruta:** `/cuenta/mensajes/{id}` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Chat a pantalla completa con acceso al perfil del Concierge.
- **Componentes:** Chat; Compositor; Sheet de perfil
- **Datos:** conversacion, mensaje
- **Acciones:** Enviar; Volver
- **Requisitos:** MX-RF-M07-010
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** El compositor respeta el teclado virtual.

### MX-SCR-310 · Documentos del cliente

- **Ruta:** `/cuenta/documentos` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Documentos privados del cliente.
- **Componentes:** Tabla; Uploader; Dialog
- **Datos:** documento_cliente
- **Acciones:** Subir; Descargar; Eliminar
- **Requisitos:** MX-RF-M07-007
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Descarga con URL firmada.

### MX-SCR-311 · Notificaciones

- **Ruta:** `/cuenta/notificaciones` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Avisos de la cuenta.
- **Componentes:** Lista; Badge
- **Datos:** notificacion
- **Acciones:** Marcar como leída
- **Requisitos:** MX-RF-M07-008
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** —

### MX-SCR-312 · Mi perfil

- **Ruta:** `/cuenta/perfil` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Datos personales mínimos.
- **Componentes:** Form; Avatar
- **Datos:** usuario, perfil_cliente
- **Acciones:** Guardar
- **Requisitos:** MX-RF-M07-001
- **Estados:** normal, carga (skeleton), error
- **Responsive:** —

### MX-SCR-313 · Configuración de la cuenta

- **Ruta:** `/cuenta/configuracion` · **Rol:** Interesado registrado · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Idioma, moneda, notificaciones, privacidad y eliminación de cuenta.
- **Componentes:** Form; Switch; Select; Dialog de confirmación
- **Datos:** perfil_cliente, consentimiento, solicitud_arco
- **Acciones:** Guardar; Revocar consentimiento; Eliminar cuenta
- **Requisitos:** MX-RF-M07-009
- **Estados:** normal, carga (skeleton), error
- **Responsive:** La eliminación pide confirmación explícita y crea un registro ARCO.

## Grupo 4 · Portal del propietario

### MX-SCR-401 · Dashboard del propietario

- **Ruta:** `/propietario` · **Rol:** Propietario externo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** media
- **Propósito:** Resumen de solicitudes por estado, propiedades publicadas y avisos de mandato.
- **Componentes:** Sidebar; Cards; Badge de estado; Lista de avisos
- **Datos:** solicitud_publicacion, mandato, notificacion
- **Acciones:** Nueva solicitud; Abrir solicitud
- **Requisitos:** MX-RF-M04-005, MX-RF-M04-014
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Solo ve sus propios datos; sin permisos si el perfil no está verificado.

### MX-SCR-402 · Nueva solicitud de publicación

- **Ruta:** `/propietario/solicitudes/nueva` · **Rol:** Propietario externo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** alta
- **Propósito:** Asistente por pasos: datos, ubicación con pin, características, medios, documentos privados, mandato y vigencia, revisión y envío.
- **Componentes:** Stepper; Form; Mapa con pin; Uploader; Select; Calendar; Resumen
- **Datos:** solicitud_publicacion, medio, documento_privado, mandato
- **Acciones:** Guardar borrador; Siguiente; Enviar solicitud
- **Requisitos:** MX-RF-M04-007, MX-RF-M04-008, MX-RF-M04-011, MX-RN-003
- **Estados:** normal, carga (skeleton), error, sin conexión (PWA)
- **Responsive:** Un paso por pantalla en móvil; guardado automático del borrador.

### MX-SCR-403 · Detalle de solicitud

- **Ruta:** `/propietario/solicitudes/{folio}` · **Rol:** Propietario externo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Estado, historial, observaciones del moderador y respuesta.
- **Componentes:** Línea de tiempo; Badge de estado; Textarea; Button
- **Datos:** solicitud_publicacion, solicitud_comentario
- **Acciones:** Responder; Corregir y reenviar; Cancelar solicitud
- **Requisitos:** MX-RF-M04-009, MX-RF-M04-014
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Las notas internas no se muestran.

### MX-SCR-404 · Mis propiedades publicadas

- **Ruta:** `/propietario/propiedades` · **Rol:** Propietario externo · **Alcance:** A1|OC · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Estado, vigencia del mandato, disponibilidad y pedido de retiro; desempeño es OC.
- **Componentes:** DataTable; Badge; Dialog
- **Datos:** propiedad, mandato
- **Acciones:** Marcar disponibilidad; Pedir cambio; Pedir retiro
- **Requisitos:** MX-RF-M04-013, MX-RF-M04-015, MX-RF-M04-016
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Tabla a tarjetas en móvil. MX-PEN-061.

### MX-SCR-405 · Renovar mandato o por vencer

- **Ruta:** `/propietario/mandatos/{id}` · **Rol:** Propietario externo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Muestra vigencia y permite solicitar renovación.
- **Componentes:** Card; Calendar; Button
- **Datos:** mandato, documento_privado
- **Acciones:** Solicitar renovación
- **Requisitos:** MX-RF-M04-011, MX-RN-011
- **Estados:** normal, carga (skeleton), error
- **Responsive:** El aviso previo se envía por correo y aquí.

### MX-SCR-406 · Documentos privados

- **Ruta:** `/propietario/documentos` · **Rol:** Propietario externo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Documentos subidos, su estado de revisión y nuevos archivos.
- **Componentes:** Tabla; Uploader; Badge
- **Datos:** documento_privado
- **Acciones:** Subir; Descargar propio; Eliminar si no está en revisión
- **Requisitos:** MX-RF-M04-008, MX-RN-013
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** PDF o imagen hasta 15 MB (SUPUESTO).

### MX-SCR-407 · Perfil del propietario

- **Ruta:** `/propietario/perfil` · **Rol:** Propietario externo · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Datos de contacto y tipo de persona.
- **Componentes:** Form
- **Datos:** propietario, usuario
- **Acciones:** Guardar
- **Requisitos:** MX-RF-M04-006
- **Estados:** normal, carga (skeleton), error
- **Responsive:** —

## Grupo 5 · Asesor y Concierge

### MX-SCR-501 · Dashboard del asesor

- **Ruta:** `/admin/asesor` · **Rol:** Asesor · **Alcance:** A1 · **Anexo I:** H-01 · **Prioridad de mockup:** media
- **Propósito:** Leads asignados, visitas del día y pendientes.
- **Componentes:** Cards; Lista; Badge
- **Datos:** lead, visita, asesor
- **Acciones:** Abrir lead; Abrir agenda
- **Requisitos:** MX-RF-M03-022
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Solo lectura de sincronización.

### MX-SCR-502 · Agenda de visitas

- **Ruta:** `/admin/asesor/agenda` · **Rol:** Asesor · **Alcance:** A1 · **Anexo I:** P-02, H-01 · **Prioridad de mockup:** baja
- **Propósito:** Calendario día/semana; confirmar o reprogramar. La confirmación definitiva se gestiona en HubSpot.
- **Componentes:** Calendar; Lista; Dialog
- **Datos:** visita, lead, propiedad
- **Acciones:** Confirmar; Reprogramar
- **Requisitos:** MX-RF-M02-025, MX-RF-M03-018
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** En móvil, lista por día.

### MX-SCR-503 · Bandeja de leads asignados

- **Ruta:** `/admin/asesor/leads` · **Rol:** Asesor · **Alcance:** A1 · **Anexo I:** H-01 · **Prioridad de mockup:** baja
- **Propósito:** Leads del asesor con nota de contexto y estado de envío (solo lectura).
- **Componentes:** DataTable; Badge de sincronización
- **Datos:** lead, contacto, outbox_evento
- **Acciones:** Abrir detalle
- **Requisitos:** MX-RF-M03-022, MX-RF-M03-002
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Sin acceso a datos de otros asesores.

### MX-SCR-504 · Bandeja de mensajes del Concierge

- **Ruta:** `/admin/asesor/mensajes` · **Rol:** Asesor · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Conversaciones asignadas al asesor.
- **Componentes:** Lista; Chat
- **Datos:** conversacion, mensaje
- **Acciones:** Responder
- **Requisitos:** MX-RF-M07-014
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** MX-PEN-049.

### MX-SCR-505 · Perfil público del asesor o Concierge

- **Ruta:** `/{idioma}/asesor/{slug}` · **Rol:** Visitante anónimo · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Presentación pública del asesor, con WhatsApp y horario.
- **Componentes:** Card de perfil; Button
- **Datos:** asesor
- **Acciones:** Escribir por WhatsApp
- **Requisitos:** MX-RF-M07-014
- **Estados:** normal, carga (skeleton)
- **Responsive:** MX-PEN-041.

## Grupo 6 · Backoffice y CMS Studio

### MX-SCR-601 · Dashboard del backoffice

- **Ruta:** `/admin` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05, H-01 · **Prioridad de mockup:** media
- **Propósito:** KPI: publicadas, en borrador, solicitudes pendientes, leads de 7 días, errores de sincronización.
- **Componentes:** Cards de KPI; Lista de alertas
- **Datos:** propiedad, solicitud_publicacion, lead, outbox_evento
- **Acciones:** Abrir cada indicador
- **Requisitos:** MX-RF-M03-001, MX-RF-M03-020
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Métricas comerciales completas viven en HubSpot.

### MX-SCR-602 · Propiedades · lista

- **Ruta:** `/admin/propiedades` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** alta
- **Propósito:** DataTable con filtros, estado de publicación y disponibilidad, completitud de idiomas y acciones masivas.
- **Componentes:** DataTable; Filtros; Badge; DropdownMenu; Pagination
- **Datos:** propiedad, propiedad_traduccion
- **Acciones:** Crear; Editar; Publicar o despublicar; Exportar
- **Requisitos:** MX-RF-M02-001, MX-RF-M02-004, MX-RF-M02-011
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Escritorio. En tablet oculta columnas secundarias.

### MX-SCR-603 · Propiedad · crear y editar

- **Ruta:** `/admin/propiedades/{id}` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05, P-06, P-08 · **Prioridad de mockup:** alta
- **Propósito:** Pestañas: General, Precio y operación, Ubicación con pin, Características, Amenidades, Medios, Video y 360, Planos, Disponibilidad con fecha, Traducciones, SEO, Publicación y Historial.
- **Componentes:** Tabs; Form; Mapa con pin; Uploader; Editor de texto; Combobox; Calendar; Barra de publicación
- **Datos:** propiedad, propiedad_traduccion, propiedad_amenidad, propiedad_medio, periodo_ocupacion, auditoria
- **Acciones:** Guardar borrador; Vista previa; Publicar; Despublicar; Ver historial
- **Requisitos:** MX-RF-M02-002, MX-RF-M02-003, MX-RF-M02-004, MX-RF-M02-008, MX-RN-003
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Barra de acciones fija; bloqueo optimista por versión y aviso si otro editor cambió el registro.

### MX-SCR-604 · Biblioteca de medios

- **Ruta:** `/admin/medios` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Subida múltiple, reordenar, recorte y texto alternativo por idioma.
- **Componentes:** Uploader; Cuadrícula; Dialog de recorte; Form
- **Datos:** medio, medio_traduccion, propiedad_medio
- **Acciones:** Subir; Reordenar; Eliminar; Editar alt
- **Requisitos:** MX-RF-M02-006
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Progreso por archivo y errores por formato o peso.

### MX-SCR-605 · Disponibilidad y estados

- **Ruta:** `/admin/disponibilidad` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05, P-07 · **Prioridad de mockup:** baja
- **Propósito:** Calendario y lista de fechas de ocupación; rentada hasta una fecha.
- **Componentes:** Calendar; DataTable; Dialog
- **Datos:** periodo_ocupacion, propiedad
- **Acciones:** Marcar rentada hasta; Pausar; Reconfirmar
- **Requisitos:** MX-RF-M01-005, MX-RF-M02-004, MX-RN-012
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Valida solapes de fechas.

### MX-SCR-606 · Catálogo de amenidades

- **Ruta:** `/admin/amenidades` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** CRUD con ícono, categoría y traducciones.
- **Componentes:** DataTable; Dialog; Selector de ícono
- **Datos:** amenidad, amenidad_traduccion
- **Acciones:** Crear; Editar; Desactivar
- **Requisitos:** MX-RF-M02-007
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** —

### MX-SCR-607 · Zonas

- **Ruta:** `/admin/zonas` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** CRUD con centro y encuadre en mapa y traducciones.
- **Componentes:** DataTable; Mapa; Form
- **Datos:** zona, zona_traduccion
- **Acciones:** Crear; Editar; Desactivar
- **Requisitos:** MX-RF-M02-005
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** —

### MX-SCR-608 · Países y monedas

- **Ruta:** `/admin/paises` · **Rol:** Administrador · **Alcance:** A1|OC · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Países con centro y zona horaria (A1); monedas habilitadas y tipo de cambio (OC).
- **Componentes:** DataTable; Form
- **Datos:** pais, pais_traduccion, pais_moneda, tipo_cambio
- **Acciones:** Crear país; Editar; Registrar tipo de cambio (OC)
- **Requisitos:** MX-RF-M02-018, MX-RF-M01-043, MX-RF-M01-044
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** MX-PEN-056 y 057.

### MX-SCR-609 · Tipos de propiedad y catálogos

- **Ruta:** `/admin/catalogos` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Tipos, operaciones y estados.
- **Componentes:** DataTable; Form
- **Datos:** propiedad
- **Acciones:** Editar etiquetas
- **Requisitos:** MX-RF-M02-023
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** Los valores del enum solo cambian por migración; aquí se edita su etiqueta traducida.

### MX-SCR-610 · Moderación · cola de solicitudes

- **Ruta:** `/admin/solicitudes` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** media
- **Propósito:** Bandeja de solicitudes por estado, antigüedad y tipo.
- **Componentes:** DataTable; Tabs; Badge; Filtros
- **Datos:** solicitud_publicacion, propietario
- **Acciones:** Abrir; Asignar revisor
- **Requisitos:** MX-RF-M04-009, MX-RF-M04-002
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Contadores por estado en pestañas.

### MX-SCR-611 · Moderación · revisión de solicitud

- **Ruta:** `/admin/solicitudes/{folio}` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** alta
- **Propósito:** Compara con los datos actuales, revisa documentos privados y decide: aprobar, pedir cambios o rechazar con motivo.
- **Componentes:** Vista en dos columnas; Visor de documentos; Checklist; Textarea; Button
- **Datos:** solicitud_publicacion, documento_privado, propiedad, solicitud_comentario, auditoria
- **Acciones:** Aprobar; Pedir cambios; Rechazar con motivo; Agregar nota interna
- **Requisitos:** MX-RF-M04-002, MX-RF-M04-009, MX-RF-M04-010, MX-RN-002, MX-RN-013
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Acceso a cada documento queda auditado.

### MX-SCR-612 · Mandatos

- **Ruta:** `/admin/mandatos` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Vigencias, por vencer y vencidos (despublicación automática).
- **Componentes:** DataTable; Badge; Filtros
- **Datos:** mandato, propiedad
- **Acciones:** Renovar; Terminar
- **Requisitos:** MX-RF-M02-024, MX-RF-M04-011
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** —

### MX-SCR-613 · Propietarios

- **Ruta:** `/admin/propietarios` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Lista y ficha con estado de verificación.
- **Componentes:** DataTable; Ficha
- **Datos:** propietario, documento_privado
- **Acciones:** Verificar; Rechazar
- **Requisitos:** MX-RF-M04-006
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** —

### MX-SCR-614 · Leads

- **Ruta:** `/admin/leads` · **Rol:** Administrador, editor o asesor · **Alcance:** A1 · **Anexo I:** H-01 · **Prioridad de mockup:** media
- **Propósito:** Lista y detalle con nota de contexto y estado de envío a HubSpot.
- **Componentes:** DataTable; Badge de sincronización; Panel de detalle
- **Datos:** lead, contacto, consentimiento, outbox_evento
- **Acciones:** Abrir; Reintentar envío; Marcar spam
- **Requisitos:** MX-RF-M02-012, MX-RF-M03-002, MX-RN-010
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Asesor: solo lo asignado.

### MX-SCR-615 · Visitas

- **Ruta:** `/admin/visitas` · **Rol:** Administrador, editor o asesor · **Alcance:** A1 · **Anexo I:** P-02, H-01 · **Prioridad de mockup:** baja
- **Propósito:** Lista y calendario con asignación a asesor.
- **Componentes:** DataTable; Calendar
- **Datos:** visita, asesor
- **Acciones:** Asignar; Cambiar estado
- **Requisitos:** MX-RF-M02-025
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** —

### MX-SCR-616 · HubSpot · panel de sincronización

- **Ruta:** `/admin/integraciones/hubspot/sincronizacion` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** H-01 · **Prioridad de mockup:** alta
- **Propósito:** Cola outbox con estados, errores, intentos y reintento manual.
- **Componentes:** DataTable; Badge de estado; Dialog de detalle; Button
- **Datos:** outbox_evento, sync_intento, hubspot_mapeo
- **Acciones:** Reintentar; Reintentar todo; Ignorar con motivo
- **Requisitos:** MX-RF-M03-015, MX-RF-M03-020, MX-RNF-005
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Filtros por estado y rango de fechas.

### MX-SCR-617 · HubSpot · configuración

- **Ruta:** `/admin/integraciones/hubspot/configuracion` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** H-01 · **Prioridad de mockup:** media
- **Propósito:** Conexión, pipeline y etapa inicial, mapeo de propiedades y rotación del token; nunca muestra el token.
- **Componentes:** Form; Select; Tabla de mapeo; Alert
- **Datos:** integracion_hubspot, asesor
- **Acciones:** Conectar; Probar conexión; Rotar token; Guardar mapeo
- **Requisitos:** MX-RF-M03-016, MX-RF-M03-021, MX-RF-M06-006
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Solo administrador y soporte.

### MX-SCR-618 · Usuarios internos

- **Ruta:** `/admin/usuarios` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Lista de usuarios internos con rol y estado.
- **Componentes:** DataTable
- **Datos:** usuario, rol
- **Acciones:** Invitar; Bloquear
- **Requisitos:** MX-RF-M02-009, MX-RF-M03-007
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** —

### MX-SCR-619 · Usuario · crear y editar

- **Ruta:** `/admin/usuarios/{id}` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Rol, zonas asignadas y datos de asesor.
- **Componentes:** Form; Select; Combobox
- **Datos:** usuario, usuario_rol, asesor, asesor_zona
- **Acciones:** Guardar; Enviar invitación
- **Requisitos:** MX-RF-M02-015
- **Estados:** normal, carga (skeleton), error, sin permisos
- **Responsive:** —

### MX-SCR-620 · Roles y permisos

- **Ruta:** `/admin/roles` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Matriz de permisos por rol (lectura).
- **Componentes:** Tabla matriz
- **Datos:** rol
- **Acciones:** Consultar
- **Requisitos:** MX-RF-M03-007
- **Estados:** normal, carga (skeleton), sin permisos
- **Responsive:** MX-PEN-025.

### MX-SCR-621 · Páginas de contenido

- **Ruta:** `/admin/paginas` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05, P-06 · **Prioridad de mockup:** baja
- **Propósito:** Editor por bloques multi-idioma (Sobre, preguntas, legales).
- **Componentes:** Editor de texto; Tabs de idioma
- **Datos:** documento_legal, configuracion_sitio
- **Acciones:** Guardar; Publicar
- **Requisitos:** MX-RF-M02-019
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** —

### MX-SCR-622 · Navegación y pie

- **Ruta:** `/admin/navegacion` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-05 · **Prioridad de mockup:** baja
- **Propósito:** Menús por idioma.
- **Componentes:** Lista ordenable; Form
- **Datos:** configuracion_sitio
- **Acciones:** Guardar
- **Requisitos:** MX-RF-M02-020
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** —

### MX-SCR-623 · SEO global y redirecciones

- **Ruta:** `/admin/seo` · **Rol:** Administrador o editor · **Alcance:** A1 · **Anexo I:** P-08 · **Prioridad de mockup:** baja
- **Propósito:** Metadatos por defecto, sitemap y redirecciones.
- **Componentes:** Form; DataTable
- **Datos:** redireccion, configuracion_sitio
- **Acciones:** Crear redirección; Guardar
- **Requisitos:** MX-RF-M02-021, MX-RF-M01-027
- **Estados:** normal, carga (skeleton), vacío, error
- **Responsive:** —

### MX-SCR-624 · Idiomas

- **Ruta:** `/admin/idiomas` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-06 · **Prioridad de mockup:** baja
- **Propósito:** Activar idiomas y ver completitud.
- **Componentes:** DataTable; Progress; Switch
- **Datos:** idioma, propiedad_traduccion, plantilla_correo
- **Acciones:** Activar; Desactivar
- **Requisitos:** MX-RF-M02-022, MX-RF-M02-008
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** —

### MX-SCR-625 · Configuración general

- **Ruta:** `/admin/configuracion` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-08, P-02 · **Prioridad de mockup:** baja
- **Propósito:** Contacto, WhatsApp, horario y analítica GA4 y Search Console.
- **Componentes:** Form; Switch
- **Datos:** configuracion_sitio
- **Acciones:** Guardar
- **Requisitos:** MX-RF-M02-014
- **Estados:** normal, carga (skeleton), error, sin permisos
- **Responsive:** —

### MX-SCR-626 · Exportación de datos

- **Ruta:** `/admin/exportaciones` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** — · **Prioridad de mockup:** media
- **Propósito:** Exporta propiedades, leads y operaciones a CSV, Excel o JSON; las que incluyen datos personales quedan auditadas. Continuidad acordada en la contrapropuesta.
- **Componentes:** Form; DataTable; Button
- **Datos:** exportacion, auditoria
- **Acciones:** Generar; Descargar
- **Requisitos:** MX-RF-M02-011
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** Descarga con URL firmada y caducidad.

### MX-SCR-627 · Auditoría

- **Ruta:** `/admin/auditoria` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-07 · **Prioridad de mockup:** baja
- **Propósito:** Registro de acciones filtrable.
- **Componentes:** DataTable; Filtros
- **Datos:** auditoria
- **Acciones:** Filtrar; Exportar
- **Requisitos:** MX-RF-M02-010
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** —

### MX-SCR-628 · Privacidad · ARCO y consentimientos

- **Ruta:** `/admin/privacidad` · **Rol:** Administrador · **Alcance:** A1 · **Anexo I:** P-08 · **Prioridad de mockup:** baja
- **Propósito:** Solicitudes ARCO y registro de consentimientos.
- **Componentes:** DataTable; Dialog
- **Datos:** solicitud_arco, consentimiento, contacto
- **Acciones:** Responder; Anonimizar contacto
- **Requisitos:** MX-RF-M02-016, MX-RF-M01-030
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** MX-PEN-026 y 027.

### MX-SCR-629 · Verificación y MOVE IN SCORE

- **Ruta:** `/admin/verificacion` · **Rol:** Administrador · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Checklist de verificación y factores del score.
- **Componentes:** Checklist; Form
- **Datos:** verificacion_propiedad, score_factor, propiedad_score, distintivo_propiedad
- **Acciones:** Verificar; Asignar distintivo
- **Requisitos:** MX-RF-M02-017
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** MX-PEN-051 y 052.

### MX-SCR-630 · Concierge · asignación y plantillas

- **Ruta:** `/admin/concierge` · **Rol:** Administrador · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Referencia del cliente · fuera del Anexo I → Orden de Cambio  · Asignación de Concierge y plantillas de mensajes.
- **Componentes:** DataTable; Editor de texto
- **Datos:** asesor, perfil_cliente
- **Acciones:** Asignar; Editar plantilla
- **Requisitos:** MX-RF-M07-015
- **Estados:** normal, carga (skeleton), vacío, error, sin permisos
- **Responsive:** MX-PEN-049.

## Grupo 7 · Correos y notificaciones

### MX-SCR-701 · Confirmación de interés

- **Ruta:** `/admin/correos/701` · **Rol:** Sistema · **Alcance:** A1 · **Anexo I:** P-06 · **Prioridad de mockup:** baja
- **Propósito:** Correo al interesado con folio y resumen. Vista previa en español y en los dos idiomas adicionales (MX-PEN-002).
- **Componentes:** Plantilla HTML; Selector de idioma
- **Datos:** plantilla_correo, correo_envio
- **Acciones:** Previsualizar; Editar plantilla
- **Requisitos:** MX-RF-M02-013, MX-RF-M01-020
- **Estados:** normal, carga (skeleton)
- **Responsive:** Ancho 600 px, una columna; texto alternativo en imágenes; versión en texto plano.

### MX-SCR-702 · Confirmación de visita

- **Ruta:** `/admin/correos/702` · **Rol:** Sistema · **Alcance:** A1 · **Anexo I:** P-06 · **Prioridad de mockup:** baja
- **Propósito:** Correo con la visita solicitada y qué sigue. Vista previa en español y en los dos idiomas adicionales (MX-PEN-002).
- **Componentes:** Plantilla HTML; Selector de idioma
- **Datos:** plantilla_correo, correo_envio
- **Acciones:** Previsualizar; Editar plantilla
- **Requisitos:** MX-RF-M02-013, MX-RF-M01-021
- **Estados:** normal, carga (skeleton)
- **Responsive:** Ancho 600 px, una columna; texto alternativo en imágenes; versión en texto plano.

### MX-SCR-703 · Aviso interno de nuevo lead

- **Ruta:** `/admin/correos/703` · **Rol:** Sistema · **Alcance:** A1 · **Anexo I:** H-01, P-06 · **Prioridad de mockup:** baja
- **Propósito:** Correo al asesor o administrador con nota de contexto. Vista previa en español y en los dos idiomas adicionales (MX-PEN-002).
- **Componentes:** Plantilla HTML; Selector de idioma
- **Datos:** plantilla_correo, correo_envio
- **Acciones:** Previsualizar; Editar plantilla
- **Requisitos:** MX-RF-M02-013, MX-RF-M03-013
- **Estados:** normal, carga (skeleton)
- **Responsive:** Ancho 600 px, una columna; texto alternativo en imágenes; versión en texto plano.

### MX-SCR-704 · Solicitud de propietario: recibida, aprobada, rechazada o cambios solicitados

- **Ruta:** `/admin/correos/704` · **Rol:** Sistema · **Alcance:** A1 · **Anexo I:** P-07, P-06 · **Prioridad de mockup:** baja
- **Propósito:** Cuatro variantes al propietario. Vista previa en español y en los dos idiomas adicionales (MX-PEN-002).
- **Componentes:** Plantilla HTML; Selector de idioma
- **Datos:** plantilla_correo, correo_envio
- **Acciones:** Previsualizar; Editar plantilla
- **Requisitos:** MX-RF-M04-014
- **Estados:** normal, carga (skeleton)
- **Responsive:** Ancho 600 px, una columna; texto alternativo en imágenes; versión en texto plano.

### MX-SCR-705 · Mandato por vencer o vencido

- **Ruta:** `/admin/correos/705` · **Rol:** Sistema · **Alcance:** A1 · **Anexo I:** P-07, P-06 · **Prioridad de mockup:** baja
- **Propósito:** Aviso previo y de despublicación. Vista previa en español y en los dos idiomas adicionales (MX-PEN-002).
- **Componentes:** Plantilla HTML; Selector de idioma
- **Datos:** plantilla_correo, correo_envio
- **Acciones:** Previsualizar; Editar plantilla
- **Requisitos:** MX-RF-M04-014, MX-RF-M04-011
- **Estados:** normal, carga (skeleton)
- **Responsive:** Ancho 600 px, una columna; texto alternativo en imágenes; versión en texto plano.

### MX-SCR-706 · Recuperar contraseña e invitación

- **Ruta:** `/admin/correos/706` · **Rol:** Sistema · **Alcance:** A1 · **Anexo I:** P-06, P-07 · **Prioridad de mockup:** baja
- **Propósito:** Enlace de un solo uso. Vista previa en español y en los dos idiomas adicionales (MX-PEN-002).
- **Componentes:** Plantilla HTML; Selector de idioma
- **Datos:** plantilla_correo, correo_envio
- **Acciones:** Previsualizar; Editar plantilla
- **Requisitos:** MX-RF-M02-009
- **Estados:** normal, carga (skeleton)
- **Responsive:** Ancho 600 px, una columna; texto alternativo en imágenes; versión en texto plano.

### MX-SCR-707 · Alerta de búsqueda guardada

- **Ruta:** `/admin/correos/707` · **Rol:** Sistema · **Alcance:** OC · **Anexo I:** — · **Prioridad de mockup:** baja
- **Propósito:** Nuevas propiedades que coinciden (OC). Vista previa en español y en los dos idiomas adicionales (MX-PEN-002).
- **Componentes:** Plantilla HTML; Selector de idioma
- **Datos:** plantilla_correo, correo_envio
- **Acciones:** Previsualizar; Editar plantilla
- **Requisitos:** MX-RF-M07-005
- **Estados:** normal, carga (skeleton)
- **Responsive:** Ancho 600 px, una columna; texto alternativo en imágenes; versión en texto plano.

# Anexo B: matriz de trazabilidad

## Anexo I a requisitos y pantallas

| Código | Requisitos | Pantallas |
|---|---|---|
| P-01 | RF-M01-001, RF-M01-003, RF-M01-004, RF-M01-015, RF-M01-016, RF-M01-017, RF-M01-032, RF-M01-035, RN-001 | 101, 102, 103, 105, 106 |
| P-02 | RF-M01-006, RF-M01-007, RF-M01-009, RF-M01-010, RF-M01-018, RF-M01-019, RF-M01-020, RF-M01-021, RF-M01-022, RF-M02-007, RF-M02-014, RN-004, RF-M02-025 | 107, 108, 109, 110, 111, 112, 113, 114, 502, 615, 625 |
| P-03 | RF-M01-002, RF-M01-012, RF-M01-013, RF-M01-014, RF-M01-015, RF-M01-017, RN-018, RNF-003, RF-M01-048 | 102, 103, 104 |
| P-04 | RF-M01-008, RF-M01-023, RF-M01-024, RF-M01-025, RNF-007, RNF-011, RF-M01-047, RNF-018 | 001, 002, 005, 007, 104, 116, 302 |
| P-05 | RF-M01-005, RF-M01-011, RF-M01-031, RF-M02-001, RF-M02-002, RF-M02-003, RF-M02-004, RF-M02-005, RF-M02-006, RF-M02-007, RF-M02-009, RF-M02-010, RF-M03-001, RF-M03-007, RF-M03-009, RN-003, RN-008, RNF-001, RF-M01-043, RF-M02-018, RF-M02-019, RF-M02-020, RF-M02-023 | 107, 117, 118, 120, 201, 206, 601, 602, 603, 604, 605, 606, 607, 608, 609, 618, 619, 620, 621, 622 |
| P-06 | RF-M01-026, RF-M01-029, RF-M02-008, RF-M02-013, RF-M02-014, RF-M04-014, RF-M06-007, RNF-014, RF-M02-019, RF-M02-022 | 009, 603, 621, 624, 701, 702, 703, 704, 705, 706 |
| P-07 | RF-M01-033, RF-M02-004, RF-M02-010, RF-M03-007, RF-M04-001, RF-M04-002, RF-M04-003, RF-M04-005, RF-M04-006, RF-M04-007, RF-M04-008, RF-M04-009, RF-M04-010, RF-M04-011, RF-M04-012, RF-M04-013, RF-M04-014, RF-M04-015, RF-M05-003, RN-002, RN-011, RN-012, RN-013, RN-016, RN-017, RN-018, RF-M02-024 | 119, 201, 203, 204, 206, 401, 402, 403, 404, 405, 406, 407, 605, 610, 611, 612, 613, 627, 704, 705, 706 |
| P-08 | RF-M01-017, RF-M01-027, RF-M01-028, RF-M02-014, RF-M02-021 | 003, 008, 101, 117, 123, 124, 125, 603, 623, 625, 628 |
| H-01 | RF-M01-009, RF-M01-020, RF-M01-021, RF-M01-029, RF-M01-034, RF-M02-012, RF-M02-015, RF-M03-002, RF-M03-006, RF-M03-010, RF-M03-011, RF-M03-012, RF-M03-013, RF-M03-014, RF-M03-015, RF-M03-016, RF-M03-017, RF-M03-018, RF-M03-019, RF-M03-020, RF-M03-021, RF-M05-003, RF-M06-005, RF-M06-006, RN-008, RN-009, RN-010, RN-014, RN-015, RNF-005, RNF-006, RNF-010, RNF-016, RF-M02-025, RF-M03-022 | 107, 112, 113, 114, 121, 501, 502, 503, 601, 614, 615, 616, 617, 703 |
| S-01 | RF-M01-035, RNF-003, RNF-008, RNF-011, RNF-017, RNF-019 | — |
| S-02 | RF-M06-001, RF-M06-004, RF-M06-007, RF-M06-008, RNF-009, RNF-016 | 006 |
| S-03 | RF-M06-009, RF-M06-010 | — |
| I-01 | RF-M06-001, RNF-002, RNF-012 | — |
| I-02 | RF-M06-001 | — |
| I-03 | RF-M06-002, RNF-013 | — |
| I-04 | RF-M06-001, RF-M06-003 | — |
| C-01 | RF-M06-003, RF-M06-005, RN-006, RNF-013, RNF-015 | — |

## Requisitos fuera del Anexo I (OC)

| Requisito | Pantallas |
|---|---|
| MX-RF-M01-037 | 127 |
| MX-RF-M01-038 | — |
| MX-RF-M01-039 | 127 |
| MX-RF-M01-040 | 126 |
| MX-RF-M01-041 | 102 |
| MX-RF-M01-042 | — |
| MX-RF-M01-043 | 118, 608 |
| MX-RF-M01-044 | 009, 608 |
| MX-RF-M01-045 | — |
| MX-RF-M01-046 | 117 |
| MX-RF-M02-017 | 629 |
| MX-RF-M07-001 | 202, 312 |
| MX-RF-M07-002 | 301 |
| MX-RF-M07-003 | 302 |
| MX-RF-M07-004 | 303, 304 |
| MX-RF-M07-005 | 305, 707 |
| MX-RF-M07-006 | 306 |
| MX-RF-M07-007 | 310 |
| MX-RF-M07-008 | 311 |
| MX-RF-M07-009 | 313 |
| MX-RF-M07-010 | 308, 309 |
| MX-RF-M07-011 | 308 |
| MX-RF-M07-012 | 307 |
| MX-RF-M07-013 | 115 |
| MX-RF-M07-014 | 504, 505 |
| MX-RF-M07-015 | 630 |

# Anexo C: galería de pantallas

![MX-SCR-001 · Splash y carga inicial PWA](mockups/MX-SCR-001.png)
![MX-SCR-002 · Skeletons globales (catálogo de patrones de carga)](mockups/MX-SCR-002.png)
![MX-SCR-003 · Error 404](mockups/MX-SCR-003.png)
![MX-SCR-004 · Error 500](mockups/MX-SCR-004.png)
![MX-SCR-005 · Sin conexión (offline PWA)](mockups/MX-SCR-005.png)
![MX-SCR-006 · Mantenimiento](mockups/MX-SCR-006.png)
![MX-SCR-007 · Banner y hoja de instalación PWA](mockups/MX-SCR-007.png)
![MX-SCR-008 · Consentimiento de cookies y preferencias](mockups/MX-SCR-008.png)
![MX-SCR-009 · Selector de idioma, país y moneda](mockups/MX-SCR-009.png)
![MX-SCR-101 · Inicio](mockups/MX-SCR-101.png)
![MX-SCR-102 · Explorar en el mapa](mockups/MX-SCR-102.png)
![MX-SCR-103 · Resultados: lista y mapa divididos](mockups/MX-SCR-103.png)
![MX-SCR-104 · Resultados en móvil: mapa con bottom sheet y conmutador](mockups/MX-SCR-104.png)
![MX-SCR-105 · Más filtros](mockups/MX-SCR-105.png)
![MX-SCR-106 · Sin resultados](mockups/MX-SCR-106.png)
![MX-SCR-107 · Ficha de propiedad (escritorio)](mockups/MX-SCR-107.png)
![MX-SCR-108 · Ficha de propiedad (móvil)](mockups/MX-SCR-108.png)
![MX-SCR-109 · Galería a pantalla completa y planos](mockups/MX-SCR-109.png)
![MX-SCR-110 · Tour virtual 360 y video](mockups/MX-SCR-110.png)
![MX-SCR-111 · Todas las amenidades](mockups/MX-SCR-111.png)
![MX-SCR-112 · Formulario de interés](mockups/MX-SCR-112.png)
![MX-SCR-113 · Agendar visita](mockups/MX-SCR-113.png)
![MX-SCR-114 · Confirmación de envío o visita solicitada](mockups/MX-SCR-114.png)
![MX-SCR-115 · Comparar propiedades](mockups/MX-SCR-115.png)
![MX-SCR-116 · Favoritos sin cuenta](mockups/MX-SCR-116.png)
![MX-SCR-117 · Página de zona](mockups/MX-SCR-117.png)
![MX-SCR-118 · Listado por país y zonas](mockups/MX-SCR-118.png)
![MX-SCR-119 · Publica tu propiedad](mockups/MX-SCR-119.png)
![MX-SCR-120 · Sobre MOVE IN](mockups/MX-SCR-120.png)
![MX-SCR-121 · Contacto general](mockups/MX-SCR-121.png)
![MX-SCR-122 · Preguntas frecuentes](mockups/MX-SCR-122.png)
![MX-SCR-123 · Aviso de privacidad (integral)](mockups/MX-SCR-123.png)
![MX-SCR-124 · Términos y condiciones](mockups/MX-SCR-124.png)
![MX-SCR-125 · Derechos ARCO (solicitud)](mockups/MX-SCR-125.png)
![MX-SCR-126 · Modo Inversionista](mockups/MX-SCR-126.png)
![MX-SCR-127 · Verificación de propiedad y MOVE IN SCORE](mockups/MX-SCR-127.png)
![MX-SCR-201 · Iniciar sesión](mockups/MX-SCR-201.png)
![MX-SCR-202 · Registro de cliente](mockups/MX-SCR-202.png)
![MX-SCR-203 · Recuperar contraseña](mockups/MX-SCR-203.png)
![MX-SCR-204 · Restablecer contraseña](mockups/MX-SCR-204.png)
![MX-SCR-205 · Verificación de correo y 2FA](mockups/MX-SCR-205.png)
![MX-SCR-206 · Invitación aceptada](mockups/MX-SCR-206.png)
![MX-SCR-301 · Dashboard del cliente](mockups/MX-SCR-301.png)
![MX-SCR-302 · Propiedades guardadas](mockups/MX-SCR-302.png)
![MX-SCR-303 · Mis colecciones](mockups/MX-SCR-303.png)
![MX-SCR-304 · Detalle de colección](mockups/MX-SCR-304.png)
![MX-SCR-305 · Búsquedas guardadas y alertas](mockups/MX-SCR-305.png)
![MX-SCR-306 · Visitas y citas](mockups/MX-SCR-306.png)
![MX-SCR-307 · Mi Journey](mockups/MX-SCR-307.png)
![MX-SCR-308 · Mensajes con Concierge](mockups/MX-SCR-308.png)
![MX-SCR-309 · Conversación (móvil)](mockups/MX-SCR-309.png)
![MX-SCR-310 · Documentos del cliente](mockups/MX-SCR-310.png)
![MX-SCR-311 · Notificaciones](mockups/MX-SCR-311.png)
![MX-SCR-312 · Mi perfil](mockups/MX-SCR-312.png)
![MX-SCR-313 · Configuración de la cuenta](mockups/MX-SCR-313.png)
![MX-SCR-401 · Dashboard del propietario](mockups/MX-SCR-401.png)
![MX-SCR-402 · Nueva solicitud de publicación](mockups/MX-SCR-402.png)
![MX-SCR-403 · Detalle de solicitud](mockups/MX-SCR-403.png)
![MX-SCR-404 · Mis propiedades publicadas](mockups/MX-SCR-404.png)
![MX-SCR-405 · Renovar mandato o por vencer](mockups/MX-SCR-405.png)
![MX-SCR-406 · Documentos privados](mockups/MX-SCR-406.png)
![MX-SCR-407 · Perfil del propietario](mockups/MX-SCR-407.png)
![MX-SCR-501 · Dashboard del asesor](mockups/MX-SCR-501.png)
![MX-SCR-502 · Agenda de visitas](mockups/MX-SCR-502.png)
![MX-SCR-503 · Bandeja de leads asignados](mockups/MX-SCR-503.png)
![MX-SCR-504 · Bandeja de mensajes del Concierge](mockups/MX-SCR-504.png)
![MX-SCR-505 · Perfil público del asesor o Concierge](mockups/MX-SCR-505.png)
![MX-SCR-601 · Dashboard del backoffice](mockups/MX-SCR-601.png)
![MX-SCR-602 · Propiedades · lista](mockups/MX-SCR-602.png)
![MX-SCR-603 · Propiedad · crear y editar](mockups/MX-SCR-603.png)
![MX-SCR-604 · Biblioteca de medios](mockups/MX-SCR-604.png)
![MX-SCR-605 · Disponibilidad y estados](mockups/MX-SCR-605.png)
![MX-SCR-606 · Catálogo de amenidades](mockups/MX-SCR-606.png)
![MX-SCR-607 · Zonas](mockups/MX-SCR-607.png)
![MX-SCR-608 · Países y monedas](mockups/MX-SCR-608.png)
![MX-SCR-609 · Tipos de propiedad y catálogos](mockups/MX-SCR-609.png)
![MX-SCR-610 · Moderación · cola de solicitudes](mockups/MX-SCR-610.png)
![MX-SCR-611 · Moderación · revisión de solicitud](mockups/MX-SCR-611.png)
![MX-SCR-612 · Mandatos](mockups/MX-SCR-612.png)
![MX-SCR-613 · Propietarios](mockups/MX-SCR-613.png)
![MX-SCR-614 · Leads](mockups/MX-SCR-614.png)
![MX-SCR-615 · Visitas](mockups/MX-SCR-615.png)
![MX-SCR-616 · HubSpot · panel de sincronización](mockups/MX-SCR-616.png)
![MX-SCR-617 · HubSpot · configuración](mockups/MX-SCR-617.png)
![MX-SCR-618 · Usuarios internos](mockups/MX-SCR-618.png)
![MX-SCR-619 · Usuario · crear y editar](mockups/MX-SCR-619.png)
![MX-SCR-620 · Roles y permisos](mockups/MX-SCR-620.png)
![MX-SCR-621 · Páginas de contenido](mockups/MX-SCR-621.png)
![MX-SCR-622 · Navegación y pie](mockups/MX-SCR-622.png)
![MX-SCR-623 · SEO global y redirecciones](mockups/MX-SCR-623.png)
![MX-SCR-624 · Idiomas](mockups/MX-SCR-624.png)
![MX-SCR-625 · Configuración general](mockups/MX-SCR-625.png)
![MX-SCR-626 · Exportación de datos](mockups/MX-SCR-626.png)
![MX-SCR-627 · Auditoría](mockups/MX-SCR-627.png)
![MX-SCR-628 · Privacidad · ARCO y consentimientos](mockups/MX-SCR-628.png)
![MX-SCR-629 · Verificación y MOVE IN SCORE](mockups/MX-SCR-629.png)
![MX-SCR-630 · Concierge · asignación y plantillas](mockups/MX-SCR-630.png)
![MX-SCR-701 · Confirmación de interés](mockups/MX-SCR-701.png)
![MX-SCR-702 · Confirmación de visita](mockups/MX-SCR-702.png)
![MX-SCR-703 · Aviso interno de nuevo lead](mockups/MX-SCR-703.png)
![MX-SCR-704 · Solicitud de propietario: recibida, aprobada, rechazada o cambios solicitados](mockups/MX-SCR-704.png)
![MX-SCR-705 · Mandato por vencer o vencido](mockups/MX-SCR-705.png)
![MX-SCR-706 · Recuperar contraseña e invitación](mockups/MX-SCR-706.png)
![MX-SCR-707 · Alerta de búsqueda guardada](mockups/MX-SCR-707.png)

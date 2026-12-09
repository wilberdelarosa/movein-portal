# Esquema de interfaz · MOVE IN

Generado con `python3 tools/generar_esquema.py` sobre las 104 pantallas (DOM real a 1440 y 390 px + `inventario.yaml`).
Versión visual con diagramas de cajas y enlaces: [`esquema.html`](../esquema.html). Componentes: [`componentes.html`](../componentes.html).

> ⚠ assets/js/grupos/g3.js (compartido) tiene un `}` faltante en la línea 224; se midió con parche en memoria.

Regiones: header · sidebar · contenido · panel · footer · bottom bar. «Entra desde» = pantallas cuyo contenido enlaza aquí; «Sale a» = enlaces del contenido; «Menú» = enlaces de header/sidebar/footer.

## 0 · Sistema

### MX-SCR-001 · Splash / carga inicial PWA (logo animado, progreso)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** contenido · **móvil:** contenido
- **Entra desde:** —
- **Sale a:** 009, 101 · **menú:** —
- **Modales:** —
- **Componentes:** Button, Card, Navbar pública
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-002 · Skeletons globales (catálogo de patrones de carga)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** —
- **Sale a:** 101 · **menú:** 101, 102, 103, 107, 116, 119, 123, 124 (+3)
- **Modales:** —
- **Componentes:** Button, Card, Checkbox, Navbar pública, Switch
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-003 · Error 404

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** —
- **Sale a:** 101, 103, 107 · **menú:** 101, 103, 116, 119, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Button, Card, Chips de filtro, Input, Navbar pública, Pin precio de mapa
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-004 · Error 500

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** —
- **Sale a:** 101, 120 · **menú:** 101, 103, 116, 119, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Button, Card, Navbar pública
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-005 · Sin conexión (offline PWA)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** 006
- **Sale a:** 107, 116 · **menú:** 101, 103, 116, 119, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Button, Card, Navbar pública
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-006 · Mantenimiento

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** —
- **Sale a:** 005, 123 · **menú:** 101, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Input, Navbar pública, Sidebar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-007 · Banner/hoja de instalación PWA

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** —
- **Sale a:** 101 · **menú:** 101, 103, 116, 119, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Alert, Bottom sheet móvil, Button, Card, Modal/Dialog, Navbar pública, Tabs
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-008 · Consentimiento de cookies y preferencias

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** —
- **Sale a:** — · **menú:** 101, 103, 116, 119, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Accordion, Alert, Badge, Button, Card, Checkbox, DataTable, Modal/Dialog, Navbar pública, Switch
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-009 · Selector de idioma, país y moneda (modal) — idioma A1 (P-06); país/moneda OC

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** 001
- **Sale a:** — · **menú:** 101, 103, 116, 119, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Button, Card, Modal/Dialog, Navbar pública
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 1 · Público (web + PWA)

### MX-SCR-101 · Inicio (hero con buscador, destacados, zonas, CTA publicar propiedad)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** 001, 002, 003, 004, 007, 102, 103, 104 · menú global (95)
- **Sale a:** 103, 117, 119 · **menú:** 103, 112, 116, 119, 120, 123, 124, 125 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Chips de filtro, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-102 · Explorar en el mapa · mapa a pantalla completa + carrusel inferior (referencia del cliente 1/5)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** contenido · **móvil:** contenido + panel + bottom bar
- **Entra desde:** 305 · menú/global: 002
- **Sale a:** 101, 105 · **menú:** 103, 112, 116, 201
- **Modales:** —
- **Componentes:** Bottom sheet móvil, BottomSheet, Button, Card, Chips de filtro, CountryCurrencySelector, DrawArea, FilterChips, Input, MapCluster, MapListToggle, MapPricePin, Mapa, MoveInScore, MoveInSelectBadge, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-103 · Resultados lista + mapa dividido (escritorio 60/40)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** contenido · **móvil:** contenido + bottom bar
- **Entra desde:** 003, 101, 105, 106, 107, 108, 116, 117, 120, 703, 704, 705 (+2) · menú global (84)
- **Sale a:** 101, 105 · **menú:** 112, 116, 201
- **Modales:** —
- **Componentes:** BottomSheet, Button, Card, Chips de filtro, DrawArea, FilterChips, Input, MapCluster, MapListToggle, MapPricePin, Mapa, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-104 · Resultados en móvil: mapa con bottom sheet arrastrable y conmutador Mapa/Lista

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** contenido · **móvil:** contenido + bottom bar
- **Entra desde:** —
- **Sale a:** 101, 105 · **menú:** 103, 112, 116, 201
- **Modales:** —
- **Componentes:** Bottom sheet móvil, BottomSheet, Button, Card, Chips de filtro, DrawArea, FilterChips, Input, MapCluster, MapListToggle, MapPricePin, Mapa, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-105 · Panel/modal «Más filtros» (precio con histograma, tipo, recámaras, baños, m², mascotas, amenidades, operación venta/renta, disponibilidad)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + panel + bottom bar
- **Entra desde:** 102, 103, 104, 106
- **Sale a:** 103 · **menú:** 101, 103, 112, 116, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, FilterChips, Input, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-106 · Sin resultados / sugerencias de ampliar zona

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido · **móvil:** header + contenido + bottom bar
- **Entra desde:** —
- **Sale a:** 103, 105 · **menú:** 101, 103, 112, 116, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Chips de filtro, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-107 · Ficha de propiedad escritorio (galería, precio, verificación, tabs: Descripción, Características, Ubicación, Amenidades, Planos, Tour virtual, Documentos públicos, Vecindario; panel sticky)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + bottom bar
- **Entra desde:** 003, 005, 109, 110, 112, 113, 114, 119, 127, 308, 309, 504 (+1) · menú/global: 002, 112, 113
- **Sale a:** 103, 111, 117, 127 · **menú:** 101, 103, 112, 116, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Chips de filtro, CountryCurrencySelector, FilterChips, Galería + Lightbox, MapPricePin, Mapa, MoveInScore, MoveInSelectBadge, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select, Tabs, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-108 · Ficha de propiedad móvil (galería a ancho completo, barra inferior fija de contacto)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + bottom bar
- **Entra desde:** —
- **Sale a:** 103, 111, 117, 127 · **menú:** 101, 103, 112, 116, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Chips de filtro, CountryCurrencySelector, FilterChips, Galería + Lightbox, MapPricePin, Mapa, MoveInScore, MoveInSelectBadge, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select, Tabs, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-109 · Galería a pantalla completa / lightbox + vista de planos

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido · **móvil:** header + contenido + bottom bar
- **Entra desde:** —
- **Sale a:** 107 · **menú:** 101, 103, 112, 116, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Chips de filtro, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-110 · Tour virtual 360 / video YouTube (modal)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido · **móvil:** header + contenido + bottom bar
- **Entra desde:** —
- **Sale a:** 107 · **menú:** 101, 103, 112, 116, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-111 · Todas las amenidades (modal agrupado por categoría)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido · **móvil:** header + contenido + bottom bar
- **Entra desde:** 107, 108
- **Sale a:** — · **menú:** 101, 103, 112, 116, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-112 · Formulario de interés (contacto → lead HubSpot) con consentimiento no premarcado

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** — · menú/global: 101, 102, 103, 104, 105, 106 (+18)
- **Sale a:** 107, 113, 123, 125 · **menú:** 101, 103, 107, 116, 119, 120, 123, 124 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, Chips de filtro, FilterChips, Input, MapPricePin, Navbar pública, Panel sticky contacto, PropertyCard, SearchBar, Select, Sidebar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-113 · Agendar visita (calendario + franjas + datos + confirmación)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** 112, 307, 702 · menú/global: 308, 309, 504
- **Sale a:** 107, 123 · **menú:** 101, 103, 107, 112, 116, 119, 120, 123 (+3)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, Empty state, FilterChips, Input, MapPricePin, Navbar pública, Panel sticky contacto, PropertyCard, SearchBar, Select, Sidebar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-114 · Confirmación de envío / visita solicitada

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** —
- **Sale a:** 107, 306, 308 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-115 · Comparar propiedades (2–4 lado a lado, diferencias resaltadas)

- **Rol:** visitante · **Alcance:** OC
- **Layout escritorio:** header + contenido · **móvil:** header + contenido + bottom bar
- **Entra desde:** —
- **Sale a:** — · **menú:** 101, 103, 112, 116, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, CountryCurrencySelector, FilterChips, MapPricePin, MoveInScore, MoveInSelectBadge, Navbar pública, PropertyCard, SearchBar, Select, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-116 · Favoritos sin cuenta (PWA, localStorage)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido · **móvil:** header + contenido + bottom bar
- **Entra desde:** 005 · menú global (84)
- **Sale a:** 103 · **menú:** 101, 103, 112, 119, 120, 201, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, Chips de filtro, DataTable, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-117 · Página de zona (landing SEO con mapa y propiedades)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** 101, 107, 108, 118
- **Sale a:** 103 · **menú:** 101, 103, 112, 116, 119, 120, 123, 124 (+3)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-118 · Listado por país/zonas (índice)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** —
- **Sale a:** 117 · **menú:** 101, 103, 112, 116, 119, 120, 123, 124 (+3)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, CountryCurrencySelector, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-119 · Publica tu propiedad (landing para propietarios, explica el proceso de moderación)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** 101 · menú global (82)
- **Sale a:** 107, 401, 402, 403 · **menú:** 101, 103, 116, 120, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Accordion, Avatar de perfil, Badge, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-120 · Sobre MOVE IN

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** 004 · menú global (74)
- **Sale a:** 103, 121 · **menú:** 101, 103, 112, 116, 119, 123, 124, 125 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-121 · Contacto general

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer + bottom bar
- **Entra desde:** 120, 205, 206 · menú/global: 201, 202, 203, 204, 205, 206
- **Sale a:** — · **menú:** 101, 103, 112, 116, 119, 120, 123, 124 (+3)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, FilterChips, Input, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-122 · Preguntas frecuentes

- **Rol:** visitante · **Alcance:** OC
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** —
- **Sale a:** — · **menú:** 101, 103, 112, 116, 119, 120, 123, 124 (+3)
- **Modales:** —
- **Componentes:** Accordion, Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-123 · Aviso de privacidad (integral)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** 006, 112, 113, 202, 206, 701, 702, 703, 704, 705, 706, 707 · menú/global: 002, 003, 004, 005, 006, 007 (+22)
- **Sale a:** 125 · **menú:** 101, 103, 112, 116, 119, 120, 124, 125 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-124 · Términos y condiciones

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** 202, 206 · menú/global: 002, 003, 004, 005, 006, 007 (+20)
- **Sale a:** 125 · **menú:** 101, 103, 112, 116, 119, 120, 123, 125 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-125 · Derechos ARCO (formulario de solicitud)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** 112, 123, 124, 628 · menú/global: 002, 003, 004, 005, 006, 007 (+22)
- **Sale a:** — · **menú:** 101, 103, 112, 116, 119, 120, 123, 124 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, FilterChips, Input, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-126 · Modo Inversionista (vista de rentabilidad/filtros de inversión)

- **Rol:** visitante · **Alcance:** OC
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** —
- **Sale a:** — · **menú:** 101, 103, 112, 116, 119, 120, 123, 124 (+3)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, CountryCurrencySelector, FilterChips, Input, MapPricePin, MoveInScore, MoveInSelectBadge, Navbar pública, PropertyCard, SearchBar, Select, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-127 · Verificación de propiedad (qué significa el check y el MOVE IN SCORE, 10 factores)

- **Rol:** visitante · **Alcance:** OC
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** 107, 108
- **Sale a:** 107 · **menú:** 101, 103, 112, 116, 119, 120, 123, 124 (+3)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, CountryCurrencySelector, FilterChips, MapPricePin, MoveInScore, MoveInSelectBadge, Navbar pública, PropertyCard, SearchBar, Select, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 2 · Autenticación (cuentas)

### MX-SCR-201 · Iniciar sesión (correo+contraseña / enlace mágico)

- **Rol:** usuario · **Alcance:** A1|OC
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer + panel
- **Entra desde:** 202, 203, 204, 205 · menú/global: 101, 102, 103, 104, 105, 106 (+17)
- **Sale a:** 202, 203, 301 · **menú:** 101, 121, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Checkbox, Input, Sidebar, Tabs, Toast, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-202 · Registro de cliente

- **Rol:** usuario · **Alcance:** OC
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer + panel
- **Entra desde:** 201
- **Sale a:** 123, 124, 201 · **menú:** 101, 121, 123, 125
- **Modales:** —
- **Componentes:** Button, Card, Checkbox, Input, Sidebar, Toast, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-203 · Recuperar contraseña

- **Rol:** usuario · **Alcance:** A1
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer + panel
- **Entra desde:** 201
- **Sale a:** 201, 204 · **menú:** 101, 121, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Input, Sidebar, Toast, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-204 · Restablecer contraseña

- **Rol:** usuario · **Alcance:** A1
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer + panel
- **Entra desde:** 203
- **Sale a:** 201 · **menú:** 101, 121, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Input, Sidebar, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-205 · Verificación de correo / 2FA para backoffice

- **Rol:** usuario · **Alcance:** OC
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer + panel
- **Entra desde:** —
- **Sale a:** 121, 201 · **menú:** 101, 121, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Input, Sidebar, Toast, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-206 · Invitación aceptada (alta de usuario interno o propietario)

- **Rol:** usuario · **Alcance:** A1
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer + panel
- **Entra desde:** —
- **Sale a:** 121, 123, 124 · **menú:** 101, 121, 123, 125
- **Modales:** —
- **Componentes:** Badge, Button, Card, Checkbox, Input, Sidebar, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

## 3 · Área de cliente (comprador/arrendatario con cuenta)

### MX-SCR-301 · Dashboard del cliente

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** 201 · menú/global: 302, 303, 304, 305, 307, 308 (+6)
- **Sale a:** 302, 307, 308 · **menú:** 101, 103, 116, 119, 120, 302, 303, 304 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-302 · Propiedades guardadas (cuadrícula, tabs Todas/Comprar/Rentar; referencia 3/5)

- **Rol:** cliente · **Alcance:** A1|OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** 301 · menú/global: 301, 303, 304, 305, 307, 308 (+6)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 301, 303, 304 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Galería + Lightbox, Navbar pública, Select, Sidebar, Tabs, Tarjeta de propiedad, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-303 · Mis colecciones (lista)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 301, 302, 304, 305, 307, 308 (+6)
- **Sale a:** 304 · **menú:** 101, 103, 116, 119, 120, 301, 302, 304 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Galería + Lightbox, Navbar pública, Select, Sidebar, Tarjeta de propiedad, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-304 · Detalle de colección (compartir)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** 303 · menú/global: 301, 302, 303, 305, 307, 308 (+6)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 301, 302, 303 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Galería + Lightbox, Navbar pública, Select, Sidebar, Tarjeta de propiedad, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-305 · Búsquedas guardadas y alertas

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** 707 · menú/global: 301, 302, 303, 304, 307, 308 (+6)
- **Sale a:** 102 · **menú:** 101, 103, 116, 119, 120, 301, 302, 303 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-306 · Visitas y citas (próximas, pasadas, reprogramar/cancelar)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** contenido único · **móvil:** contenido único
- **Entra desde:** 114 · menú/global: 301, 302, 303, 304, 305, 307 (+7)
- **Sale a:** — · **menú:** —
- **Modales:** —
- **Componentes:** Button, Card, Sidebar, Topbar
- **Estados diferenciados (1/6):** normal · pendientes: carga, vacio, error, sin-permisos, offline

### MX-SCR-307 · Mi Journey (7 etapas; referencia 4/5)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** 301 · menú/global: 002, 301, 302, 303, 304, 305 (+7)
- **Sale a:** 113, 308 · **menú:** 101, 103, 116, 119, 120, 301, 302, 303 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Journey 7 etapas, Navbar pública, Select, Sidebar, Timeline actividad, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-308 · Mensajes con Concierge (3 columnas, tarjeta de propiedad en chat; referencia 5/5)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido + panel
- **Entra desde:** 114, 301, 307, 505 · menú global (81)
- **Sale a:** 107 · **menú:** 101, 103, 113, 116, 119, 120, 301, 302 (+10)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Burbujas de chat, Button, Card, Input, Navbar pública, Select, Sidebar, Tarjeta Concierge, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-309 · Conversación móvil

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 301, 302, 303, 304, 305, 307 (+6)
- **Sale a:** 107 · **menú:** 101, 103, 113, 116, 119, 120, 301, 302 (+10)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Burbujas de chat, Button, Card, Input, Navbar pública, Select, Sidebar, Tarjeta Concierge, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-310 · Documentos del cliente

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 301, 302, 303, 304, 305, 307 (+6)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 301, 302, 303 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-311 · Notificaciones

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 301, 302, 303, 304, 305, 307 (+6)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 301, 302, 303 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-312 · Mi perfil

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 301, 302, 303, 304, 305, 307 (+6)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 301, 302, 303 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Input, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-313 · Configuración (idioma, moneda, notificaciones, privacidad, eliminar cuenta)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 301, 302, 303, 304, 305, 307 (+6)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 301, 302, 303 (+9)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 4 · Portal del propietario (externo, limitado)

### MX-SCR-401 · Dashboard del propietario (solicitudes, estados, avisos de mandato)

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido + panel · **móvil:** header + panel + contenido
- **Entra desde:** 119 · menú/global: 402, 403, 404, 405, 406, 407
- **Sale a:** 403, 404, 405 · **menú:** 119, 402, 404, 405, 406, 407
- **Modales:** —
- **Componentes:** Alert, Badge, Button, Card, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-402 · Nueva solicitud de publicación — asistente por pasos (datos, ubicación con pin, características, medios, documentos privados, mandato y vigencia, revisión y envío)

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** 119 · menú/global: 401, 403, 404, 405, 406, 407
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 401, 403 (+4)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Input, Mapa, Navbar pública, Pin precio de mapa, Select, Sidebar, Stepper solicitud, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-403 · Detalle de solicitud (estado, historial, observaciones del moderador, responder)

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** 119, 401 · menú/global: 402, 404, 405, 406, 407
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 401, 402 (+4)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-404 · Mis propiedades publicadas (estado, vigencia del mandato, desempeño básico)

- **Rol:** propietario · **Alcance:** A1|OC
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** 401 · menú/global: 401, 402, 403, 405, 406, 407
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 401, 402 (+4)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-405 · Renovar mandato / mandato por vencer

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** 401 · menú/global: 401, 402, 403, 404, 406, 407
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 401, 402 (+4)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-406 · Documentos privados

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 401, 402, 403, 404, 405, 407
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 401, 402 (+4)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-407 · Perfil del propietario

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 401, 402, 403, 404, 405, 406
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 401, 402 (+4)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 5 · Asesor / agente / Concierge (backoffice con rol asesor)

### MX-SCR-501 · Dashboard del asesor (leads asignados, visitas del día, pendientes)

- **Rol:** asesor / concierge · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 503, 505
- **Sale a:** 502 · **menú:** 101, 103, 116, 119, 120, 308, 502, 503 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-502 · Agenda de visitas (calendario día/semana, confirmar, reprogramar)

- **Rol:** asesor / concierge · **Alcance:** A1
- **Layout escritorio:** contenido único · **móvil:** contenido único
- **Entra desde:** 501 · menú/global: 501, 503, 505
- **Sale a:** — · **menú:** —
- **Modales:** —
- **Componentes:** Button, Card, Sidebar, Topbar
- **Estados diferenciados (1/6):** normal · pendientes: carga, vacio, error, sin-permisos, offline

### MX-SCR-503 · Bandeja de leads asignados (solo lectura del estado de sincronización)

- **Rol:** asesor / concierge · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 501, 505
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 501, 502 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-504 · Bandeja de mensajes del Concierge

- **Rol:** asesor / concierge · **Alcance:** OC
- **Layout escritorio:** header + panel + contenido · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 501, 503, 505
- **Sale a:** 107 · **menú:** 101, 103, 113, 116, 119, 120, 301, 302 (+11)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Burbujas de chat, Button, Card, Input, Navbar pública, Select, Sidebar, Tarjeta Concierge, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-505 · Perfil público del asesor/Concierge

- **Rol:** asesor / concierge · **Alcance:** OC
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 501, 503
- **Sale a:** 308 · **menú:** 101, 103, 116, 119, 120, 308, 501, 502 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 6 · Backoffice / CMS Studio (administrador y editor)

### MX-SCR-601 · Dashboard (KPIs: propiedades publicadas, en borrador, solicitudes pendientes, leads 7 días, errores de sincronización)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 602, 603, 604, 605, 606, 607 (+22)
- **Sale a:** 616 · **menú:** 101, 103, 116, 119, 120, 308, 602, 603 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-602 · Propiedades · lista (DataTable con filtros, estado, idioma completado, acciones masivas)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 603, 604, 605, 606, 607 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 603 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-603 · Propiedad · crear/editar (pestañas: General, Precio y operación, Ubicación con mapa/pin, Características, Amenidades, Medios, Video/360, Planos, Disponibilidad con fecha, Traducciones ES/EN/L3, SEO, Publicación borrador/publicado, Historial)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 604, 605, 606, 607 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-604 · Biblioteca de medios (subida múltiple, reordenar, recorte, alt por idioma)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 605, 606, 607 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-605 · Disponibilidad y estados (calendario/lista de fechas de disponibilidad, rentada hasta…)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 606, 607 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-606 · Catálogo de amenidades (CRUD, icono, categoría, traducciones)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 607 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-607 · Zonas (CRUD con polígono/centro en mapa)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Mapa, Navbar pública, Pin precio de mapa, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-608 · Países y monedas (P-05 países; monedas OC)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, CountryCurrencySelector, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-609 · Tipos de propiedad y catálogos (tipos, operaciones, estados)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, CountryCurrencySelector, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-610 · Moderación · cola de solicitudes de propietarios

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-611 · Moderación · revisión de solicitud (comparar con datos, documentos privados, aprobar/rechazar/pedir cambios)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-612 · Mandatos (vigencias, por vencer, vencidos → despublicación automática)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-613 · Propietarios (lista y ficha)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-614 · Leads (lista, detalle con nota de contexto, estado de envío a HubSpot)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-615 · Visitas (lista/calendario, asignación a asesor)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** contenido único · **móvil:** contenido único
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** —
- **Modales:** —
- **Componentes:** Button, Card, DataTable, Dialog, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (1/6):** normal · pendientes: carga, vacio, error, sin-permisos, offline

### MX-SCR-616 · Integración HubSpot · panel de sincronización (cola outbox, errores, reintentar, reintentar todo, registro)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** 601 · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-617 · Integración HubSpot · configuración (estado de conexión app privada, pipeline/etapa, mapeo de propiedades, rotación de token — sin mostrar el token)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-618 · Usuarios internos (lista)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-619 · Usuario · crear/editar (rol, zonas asignadas)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-620 · Roles y permisos (matriz)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-621 · Páginas de contenido (Sobre, FAQ, legales) — editor por bloques multi-idioma

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-622 · Navegación y pie (menús)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-623 · SEO global y redirecciones

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-624 · Idiomas (activar, completitud)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-625 · Configuración general (marca, contacto, WhatsApp, horario, analítica GA4/Search Console)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-626 · Exportación de datos (propiedades, clientes/leads, operaciones → CSV/Excel) — continuidad acordada en contrapropuesta

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-627 · Auditoría (registro de acciones)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-628 · Privacidad · solicitudes ARCO y consentimientos

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** 125 · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-629 · Verificación y MOVE IN SCORE (checklist de verificación, factores)

- **Rol:** administrador / editor · **Alcance:** OC
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, DataTable, Dialog, Input, MoveInScore, MoveInSelectBadge, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-630 · Concierge · asignación y plantillas de mensajes

- **Rol:** administrador / editor · **Alcance:** OC
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+22)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308, 601, 602 (+27)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Navbar pública, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 7 · Correos y notificaciones (vista HTML, 3 idiomas)

### MX-SCR-701 · Confirmación de interés al interesado

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** contenido + header + panel · **móvil:** contenido + header + panel
- **Entra desde:** —
- **Sale a:** 107, 123 · **menú:** 101
- **Modales:** —
- **Componentes:** Button, Card, Chips de filtro, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-702 · Confirmación de visita

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** contenido + header + panel · **móvil:** contenido + header + panel
- **Entra desde:** —
- **Sale a:** 113, 123 · **menú:** 101
- **Modales:** —
- **Componentes:** Button, Card, Chips de filtro, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-703 · Aviso interno de nuevo lead

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** contenido + header + panel · **móvil:** contenido + header + panel
- **Entra desde:** —
- **Sale a:** 103, 123 · **menú:** 101
- **Modales:** —
- **Componentes:** Button, Card, Chips de filtro, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-704 · Solicitud de propietario recibida / aprobada / rechazada / cambios solicitados

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** contenido + header + panel · **móvil:** contenido + header + panel
- **Entra desde:** —
- **Sale a:** 103, 123 · **menú:** 101
- **Modales:** —
- **Componentes:** Button, Card, Chips de filtro, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-705 · Mandato por vencer / vencido

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** contenido + header + panel · **móvil:** contenido + header + panel
- **Entra desde:** —
- **Sale a:** 103, 123 · **menú:** 101
- **Modales:** —
- **Componentes:** Button, Card, Chips de filtro, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-706 · Recuperar contraseña / invitación

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** contenido + header + panel · **móvil:** contenido + header + panel
- **Entra desde:** —
- **Sale a:** 103, 123 · **menú:** 101
- **Modales:** —
- **Componentes:** Button, Card, Chips de filtro, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-707 · Alerta de búsqueda guardada (OC)

- **Rol:** interesado / equipo · **Alcance:** OC
- **Layout escritorio:** contenido + header + panel · **móvil:** contenido + header + panel
- **Entra desde:** —
- **Sale a:** 103, 123, 305 · **menú:** 101
- **Modales:** —
- **Componentes:** Button, Card, Chips de filtro, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

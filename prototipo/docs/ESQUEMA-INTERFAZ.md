# Esquema de interfaz · MOVE IN

Generado con `python3 tools/generar_esquema.py` sobre las 104 pantallas (DOM real a 1440 y 390 px + `inventario.yaml`).
Versión visual con diagramas de cajas y enlaces: [`esquema.html`](../esquema.html). Componentes: [`componentes.html`](../componentes.html).

Regiones: header · sidebar · contenido · panel · footer · bottom bar. «Entra desde» = pantallas cuyo contenido enlaza aquí; «Sale a» = enlaces del contenido; «Menú» = enlaces de header/sidebar/footer.

## 0 · Sistema

### MX-SCR-001 · Splash / carga inicial PWA (logo animado, progreso)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + footer · **móvil:** header + footer
- **Entra desde:** —
- **Sale a:** 101 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-002 · Skeletons globales (catálogo de patrones de carga)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** contenido · **móvil:** contenido
- **Entra desde:** —
- **Sale a:** — · **menú:** —
- **Modales:** —
- **Componentes:** Button, Card, Navbar pública, Skeleton
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-003 · Error 404

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header · **móvil:** header
- **Entra desde:** —
- **Sale a:** 101 · **menú:** 101, 103, 116, 119, 120, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-004 · Error 500

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header · **móvil:** header
- **Entra desde:** —
- **Sale a:** 101 · **menú:** 101, 103, 116, 119, 120, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-005 · Sin conexión (offline PWA)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header · **móvil:** header
- **Entra desde:** —
- **Sale a:** 116 · **menú:** 101, 103, 116, 119, 120, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-006 · Mantenimiento

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header · **móvil:** header
- **Entra desde:** —
- **Sale a:** 101 · **menú:** 101, 103, 116, 119, 120, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-007 · Banner/hoja de instalación PWA

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido · **móvil:** header + contenido
- **Entra desde:** —
- **Sale a:** 101 · **menú:** 101, 103, 116, 119, 120, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-008 · Consentimiento de cookies y preferencias

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido · **móvil:** header + contenido
- **Entra desde:** 123
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, Navbar pública, Select, Switch
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-009 · Selector de idioma, país y moneda (modal) — idioma A1 (P-06); país/moneda OC

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + contenido · **móvil:** header + contenido
- **Entra desde:** —
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Navbar pública, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 1 · Público (web + PWA)

### MX-SCR-101 · Inicio (hero con buscador, destacados, zonas, CTA publicar propiedad)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + footer · **móvil:** header + footer
- **Entra desde:** 001, 003, 004, 006, 007, 622 · menú global (97)
- **Sale a:** 102, 103, 117, 118, 119, 126 · **menú:** 103, 116, 119, 122, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Badge, Button, Card, FilterChips, Input, MapPricePin, Mapa, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Tabs
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-102 · Explorar en el mapa · mapa a pantalla completa + carrusel inferior (referencia del cliente 1/5)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + panel · **móvil:** header + panel
- **Entra desde:** 101, 126, 301, 311
- **Sale a:** — · **menú:** 101, 103, 116, 119, 308
- **Modales:** —
- **Componentes:** Badge, BottomSheet, Button, Card, Chips de filtro, CountryCurrencySelector, DrawArea, FilterChips, Input, MapCluster, MapListToggle, MapPricePin, Mapa, MoveInScore, MoveInSelectBadge, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-103 · Resultados lista + mapa dividido (escritorio 60/40)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + panel · **móvil:** header
- **Entra desde:** 101, 106, 107, 110, 111, 116, 117, 120, 121, 301, 305, 307 (+2) · menú global (42)
- **Sale a:** — · **menú:** 101, 116, 119, 308
- **Modales:** —
- **Componentes:** Badge, BottomSheet, Button, Card, Chips de filtro, DrawArea, FilterChips, Input, MapCluster, MapListToggle, MapPricePin, Mapa, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-104 · Resultados en móvil: mapa con bottom sheet arrastrable y conmutador Mapa/Lista

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** contenido único · **móvil:** contenido único
- **Entra desde:** —
- **Sale a:** 105 · **menú:** 116, 307, 308, 312
- **Modales:** —
- **Componentes:** Badge, Bottom sheet móvil, BottomSheet, Button, Card, Chips de filtro, DrawArea, FilterChips, Input, MapCluster, MapListToggle, MapPricePin, Mapa, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select, Tabs
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-105 · Panel/modal «Más filtros» (precio con histograma, tipo, recámaras, baños, m², mascotas, amenidades, operación venta/renta, disponibilidad)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + panel · **móvil:** header + panel
- **Entra desde:** 104
- **Sale a:** — · **menú:** 101, 103, 116, 119, 308
- **Modales:** —
- **Componentes:** Badge, Button, Card, Chips de filtro, FilterChips, Input, MapPricePin, Mapa, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select
- **Estados diferenciados (1/6):** normal · pendientes: carga, vacio, error, sin-permisos, offline

### MX-SCR-106 · Sin resultados / sugerencias de ampliar zona

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** 118
- **Sale a:** 103, 112, 305 · **menú:** 101, 103, 116, 119, 122, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Badge, Button, Card, FilterChips, Input, MapPricePin, Mapa, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-107 · Ficha de propiedad escritorio (galería, precio, verificación, tabs: Descripción, Características, Ubicación, Amenidades, Planos, Tour virtual, Documentos públicos, Vecindario; panel sticky)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + bottom bar
- **Entra desde:** 108, 110, 111, 112, 113, 114, 115, 116, 127, 301, 302, 304 (+15) · menú/global: 112, 113
- **Sale a:** 103, 117 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, CountryCurrencySelector, FilterChips, MapPricePin, MoveInScore, MoveInSelectBadge, Navbar pública, PropertyCard, SearchBar, Select, Tabs, Tarjeta Concierge, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-108 · Ficha de propiedad móvil (galería a ancho completo, barra inferior fija de contacto)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header · **móvil:** header + bottom bar
- **Entra desde:** —
- **Sale a:** 107 · **menú:** —
- **Modales:** —
- **Componentes:** Badge, Button, Card, Chips de filtro, CountryCurrencySelector, FilterChips, MapPricePin, MoveInScore, MoveInSelectBadge, Navbar pública, PropertyCard, SearchBar, Tabs, Tarjeta Concierge, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-109 · Galería a pantalla completa / lightbox + vista de planos

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header · **móvil:** header
- **Entra desde:** —
- **Sale a:** — · **menú:** —
- **Modales:** —
- **Componentes:** Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Tabs
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-110 · Tour virtual 360 / video YouTube (modal)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + bottom bar
- **Entra desde:** —
- **Sale a:** 103, 107, 117 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select, Tabs, Tarjeta Concierge
- **Estados diferenciados (1/6):** normal · pendientes: carga, vacio, error, sin-permisos, offline

### MX-SCR-111 · Todas las amenidades (modal agrupado por categoría)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + bottom bar
- **Entra desde:** —
- **Sale a:** 103, 107, 117 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select, Tabs, Tarjeta Concierge
- **Estados diferenciados (1/6):** normal · pendientes: carga, vacio, error, sin-permisos, offline

### MX-SCR-112 · Formulario de interés (contacto → lead HubSpot) con consentimiento no premarcado

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** 106, 117, 127 · menú/global: 113, 119
- **Sale a:** 107, 113, 123, 125 · **menú:** 101, 103, 107, 116, 119, 120, 123, 124 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, Chips de filtro, FilterChips, Input, MapPricePin, Navbar pública, Panel sticky contacto, PropertyCard, SearchBar, Select, Sidebar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-113 · Agendar visita (calendario + franjas + datos + confirmación)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + bottom bar + footer
- **Entra desde:** 112, 115, 120, 127, 301, 306, 307, 309 · menú/global: 308, 505
- **Sale a:** 107, 123 · **menú:** 101, 103, 107, 112, 116, 119, 120, 123 (+3)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, Empty state, FilterChips, Input, MapPricePin, Navbar pública, Panel sticky contacto, PropertyCard, SearchBar, Select, Sidebar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-114 · Confirmación de envío / visita solicitada

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** 702
- **Sale a:** 107, 306, 308 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-115 · Comparar propiedades (2–4 lado a lado, diferencias resaltadas)

- **Rol:** visitante · **Alcance:** OC
- **Layout escritorio:** header + contenido + bottom bar + footer · **móvil:** header + contenido + bottom bar + footer
- **Entra desde:** 304
- **Sale a:** 107, 113, 116 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, CountryCurrencySelector, DataTable, Empty state, FilterChips, MapPricePin, MoveInScore, MoveInSelectBadge, Navbar pública, PropertyCard, SearchBar, Select, Switch, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-116 · Favoritos sin cuenta (PWA, localStorage)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** 005, 115 · menú/global: 001, 003, 004, 005, 006, 007 (+27)
- **Sale a:** 103, 107 · **menú:** 101, 103, 119, 120, 123, 124, 125, 201 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select, Tabs
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-117 · Página de zona (landing SEO con mapa y propiedades)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + footer · **móvil:** header + footer
- **Entra desde:** 101, 107, 110, 111, 118
- **Sale a:** 103, 112, 118, 305 · **menú:** 101, 103, 116, 118, 119, 122, 123, 124 (+2)
- **Modales:** —
- **Componentes:** Accordion, Badge, Button, Card, FilterChips, MapPricePin, Mapa, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Tabs
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-118 · Listado por país/zonas (índice)

- **Rol:** visitante · **Alcance:** A1|OC
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** 101, 117 · menú/global: 117
- **Sale a:** 106, 117 · **menú:** 101, 103, 116, 119, 122, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Button, Card, CountryCurrencySelector, FilterChips, Input, MapPricePin, Navbar pública, PropertyCard, SearchBar, Tabs
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-119 · Publica tu propiedad (landing para propietarios, explica el proceso de moderación)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer + bottom bar
- **Entra desde:** 101 · menú global (41)
- **Sale a:** 402 · **menú:** 101, 103, 112, 116, 120, 123, 124, 125 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-120 · Sobre MOVE IN

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** — · menú/global: 001, 003, 004, 005, 006, 007 (+27)
- **Sale a:** 103, 113, 121, 122, 123, 301 · **menú:** 101, 103, 116, 119, 123, 124, 125, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-121 · Contacto general

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** 120, 122, 123, 124, 205, 206 · menú/global: 125, 201, 202, 203, 204, 205 (+1)
- **Sale a:** 103, 123 · **menú:** 101, 103, 116, 119, 120, 122, 123, 124 (+2)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, FilterChips, Input, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select, Sidebar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-122 · Preguntas frecuentes

- **Rol:** visitante · **Alcance:** OC
- **Layout escritorio:** header + contenido + footer · **móvil:** header + contenido + footer
- **Entra desde:** 120, 123, 124, 701, 702, 703, 704, 705, 706, 707 · menú/global: 101, 106, 117, 118, 121
- **Sale a:** 121 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Accordion, Avatar de perfil, Button, Card, FilterChips, Input, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select, Tabs
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-123 · Aviso de privacidad (integral)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + sidebar + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** 112, 113, 120, 121, 202, 206, 313, 701, 702, 703, 704, 705 (+2) · menú/global: 001, 101, 106, 107, 110, 111 (+20)
- **Sale a:** 008, 121, 122 · **menú:** 101, 103, 116, 119, 120, 124, 125, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-124 · Términos y condiciones

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + sidebar + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** 202, 206 · menú/global: 001, 101, 106, 107, 110, 111 (+18)
- **Sale a:** 121, 122 · **menú:** 101, 103, 116, 119, 120, 123, 125, 308
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, FilterChips, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-125 · Derechos ARCO (formulario de solicitud)

- **Rol:** visitante · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** 112, 313 · menú/global: 001, 101, 106, 107, 110, 111 (+20)
- **Sale a:** — · **menú:** 101, 103, 116, 119, 120, 121, 123, 124 (+1)
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, FilterChips, Input, MapPricePin, Navbar pública, PropertyCard, SearchBar, Select, Sidebar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-126 · Modo Inversionista (vista de rentabilidad/filtros de inversión)

- **Rol:** visitante · **Alcance:** OC
- **Layout escritorio:** header + panel · **móvil:** header
- **Entra desde:** 101
- **Sale a:** 102 · **menú:** 101, 103, 116, 119, 308
- **Modales:** —
- **Componentes:** Badge, Button, Card, Chips de filtro, CountryCurrencySelector, FilterChips, MapPricePin, Mapa, MoveInScore, MoveInSelectBadge, Navbar pública, Pin precio de mapa, PropertyCard, SearchBar, Select, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-127 · Verificación de propiedad (qué significa el check y el MOVE IN SCORE, 10 factores)

- **Rol:** visitante · **Alcance:** OC
- **Layout escritorio:** header + contenido + sidebar + footer · **móvil:** header + contenido + panel + footer
- **Entra desde:** —
- **Sale a:** 107, 112, 113, 308 · **menú:** 101, 103, 116, 119, 120, 123, 124, 125 (+1)
- **Modales:** —
- **Componentes:** Accordion, Avatar de perfil, Badge, Button, Card, CountryCurrencySelector, FilterChips, MapPricePin, MoveInScore, MoveInSelectBadge, Navbar pública, PropertyCard, SearchBar, Select, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 2 · Autenticación (cuentas)

### MX-SCR-201 · Iniciar sesión (correo+contraseña / enlace mágico)

- **Rol:** usuario · **Alcance:** A1|OC
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer
- **Entra desde:** 202, 203, 204, 205 · menú/global: 116, 119
- **Sale a:** 202, 203, 301 · **menú:** 101, 121, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Checkbox, Input, Sidebar, Tabs, Toast, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-202 · Registro de cliente

- **Rol:** usuario · **Alcance:** OC
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer
- **Entra desde:** 201 · menú/global: 116
- **Sale a:** 123, 124, 201 · **menú:** 101, 121, 123, 125
- **Modales:** —
- **Componentes:** Button, Card, Checkbox, Input, Sidebar, Toast, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-203 · Recuperar contraseña

- **Rol:** usuario · **Alcance:** A1
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer
- **Entra desde:** 201
- **Sale a:** 201, 204 · **menú:** 101, 121, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Input, Sidebar, Toast, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-204 · Restablecer contraseña

- **Rol:** usuario · **Alcance:** A1
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer
- **Entra desde:** 203, 706
- **Sale a:** 201 · **menú:** 101, 121, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Input, Sidebar, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-205 · Verificación de correo / 2FA para backoffice

- **Rol:** usuario · **Alcance:** OC
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer
- **Entra desde:** —
- **Sale a:** 121, 201 · **menú:** 101, 121, 123, 124, 125
- **Modales:** —
- **Componentes:** Button, Card, Input, Sidebar, Toast, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

### MX-SCR-206 · Invitación aceptada (alta de usuario interno o propietario)

- **Rol:** usuario · **Alcance:** A1
- **Layout escritorio:** header + footer + panel · **móvil:** header + footer
- **Entra desde:** —
- **Sale a:** 121, 123, 124 · **menú:** 101, 121, 123, 125
- **Modales:** —
- **Componentes:** Badge, Button, Card, Checkbox, Input, Sidebar, Topbar
- **Estados diferenciados (5/6):** normal, carga, error, sin-permisos, offline · pendientes: vacio

## 3 · Área de cliente (comprador/arrendatario con cuenta)

### MX-SCR-301 · Dashboard del cliente

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 120, 201 · menú/global: 302, 303, 304, 305, 306, 307 (+6)
- **Sale a:** 102, 103, 107, 113, 302, 303, 304, 305, 306, 307, 308 · **menú:** 101, 103, 119, 120, 302, 303, 305, 306 (+7)
- **Modales:** —
- **Componentes:** Badge, Button, Card, Select, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-302 · Propiedades guardadas (cuadrícula, tabs Todas/Comprar/Rentar; referencia 3/5)

- **Rol:** cliente · **Alcance:** A1|OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 301, 307 · menú/global: 301, 303, 304, 305, 306, 307 (+6)
- **Sale a:** 107 · **menú:** 101, 103, 119, 120, 301, 303, 305, 306 (+7)
- **Modales:** —
- **Componentes:** Button, Card, Select, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-303 · Mis colecciones (lista)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 301, 304 · menú/global: 301, 302, 304, 305, 306, 307 (+4)
- **Sale a:** 304 · **menú:** 101, 103, 119, 120, 301, 302, 305, 306 (+7)
- **Modales:** —
- **Componentes:** Button, Card, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-304 · Detalle de colección (compartir)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 301, 303
- **Sale a:** 107, 115, 303 · **menú:** 101, 103, 119, 120, 301, 302, 303, 305 (+8)
- **Modales:** —
- **Componentes:** Button, Card, Input, Select, Sidebar, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-305 · Búsquedas guardadas y alertas

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 106, 117, 301, 311, 707 · menú/global: 301, 302, 303, 304, 306, 307 (+4)
- **Sale a:** 103, 313 · **menú:** 101, 103, 119, 120, 301, 302, 303, 306 (+7)
- **Modales:** —
- **Componentes:** Badge, Button, Card, Checkbox, Chips de filtro, Select, Sidebar, Switch, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-306 · Visitas y citas (próximas, pasadas, reprogramar/cancelar)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 114, 301, 307, 311, 702 · menú/global: 301, 302, 303, 304, 305, 307 (+4)
- **Sale a:** 107, 113, 308 · **menú:** 101, 103, 116, 301, 302, 303, 305, 307 (+5)
- **Modales:** viRev
- **Componentes:** Avatar de perfil, Badge, Button, Card, Sidebar, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-307 · Mi Journey (7 etapas; referencia 4/5)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 301 · menú/global: 104, 301, 302, 303, 304, 305 (+7)
- **Sale a:** 103, 107, 113, 302, 306, 308 · **menú:** 101, 103, 119, 120, 301, 302, 303, 305 (+7)
- **Modales:** —
- **Componentes:** Button, Card, Journey 7 etapas, Select, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-308 · Mensajes con Concierge (3 columnas, tarjeta de propiedad en chat; referencia 5/5)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + contenido + header + panel · **móvil:** contenido + header + bottom bar
- **Entra desde:** 114, 127, 301, 306, 307, 311 · menú global (46)
- **Sale a:** 107 · **menú:** 113, 301, 302, 307, 312, 505
- **Modales:** —
- **Componentes:** Bottom sheet móvil, Button, Card, Input, Modal/Dialog, Sidebar, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-309 · Conversación móvil

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + contenido + header · **móvil:** contenido + header
- **Entra desde:** —
- **Sale a:** 107, 113, 505 · **menú:** 301, 302, 307, 308, 312
- **Modales:** —
- **Componentes:** Bottom sheet móvil, Button, Card, Input, Modal/Dialog, Sidebar, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-310 · Documentos del cliente

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 311 · menú/global: 301, 302, 303, 304, 305, 306 (+4)
- **Sale a:** — · **menú:** 101, 103, 119, 120, 301, 302, 303, 305 (+7)
- **Modales:** —
- **Componentes:** Badge, Button, Card, Input, Select, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-311 · Notificaciones

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** — · menú/global: 301, 302, 303, 304, 305, 306 (+4)
- **Sale a:** 102, 107, 305, 306, 308, 310, 313 · **menú:** 101, 103, 119, 120, 301, 302, 303, 305 (+7)
- **Modales:** —
- **Componentes:** Button, Card, Select, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-312 · Mi perfil

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** — · menú/global: 104, 301, 302, 303, 304, 305 (+7)
- **Sale a:** — · **menú:** 101, 103, 119, 120, 301, 302, 303, 305 (+7)
- **Modales:** —
- **Componentes:** Button, Card, Input, Select, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-313 · Configuración (idioma, moneda, notificaciones, privacidad, eliminar cuenta)

- **Rol:** cliente · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 305, 311 · menú/global: 301, 302, 303, 304, 305, 306 (+4)
- **Sale a:** 123, 125 · **menú:** 101, 103, 119, 120, 301, 302, 303, 305 (+7)
- **Modales:** —
- **Componentes:** Badge, Button, Card, Checkbox, Select, Sidebar, Switch, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 4 · Portal del propietario (externo, limitado)

### MX-SCR-401 · Dashboard del propietario (solicitudes, estados, avisos de mandato)

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 407 · menú/global: 301, 302, 303, 304, 305, 307 (+10)
- **Sale a:** 402, 403, 404, 405 · **menú:** 101, 402, 403, 404, 405, 406, 407
- **Modales:** —
- **Componentes:** Alert, Avatar de perfil, Badge, Button, Card, DataTable, Input, Select, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-402 · Nueva solicitud de publicación — asistente por pasos (datos, ubicación con pin, características, medios, documentos privados, mandato y vigencia, revisión y envío)

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido + bottom bar
- **Entra desde:** 119, 401, 403, 404 · menú/global: 401, 403, 404, 405, 406, 407
- **Sale a:** — · **menú:** 101, 401, 403, 404, 405, 406, 407
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Input, Select, Sidebar, Stepper solicitud, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-403 · Detalle de solicitud (estado, historial, observaciones del moderador, responder)

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 401, 704 · menú/global: 401, 402, 404, 405, 406, 407
- **Sale a:** 402, 406 · **menú:** 101, 401, 402, 404, 405, 406, 407
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Input, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-404 · Mis propiedades publicadas (estado, vigencia del mandato, desempeño básico)

- **Rol:** propietario · **Alcance:** A1|OC
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 401, 405 · menú/global: 401, 402, 403, 405, 406, 407
- **Sale a:** 107, 402, 405 · **menú:** 101, 401, 402, 403, 405, 406, 407
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Input, Select, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-405 · Renovar mandato / mandato por vencer

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido + bottom bar
- **Entra desde:** 401, 404, 705 · menú/global: 401, 402, 403, 404, 406, 407
- **Sale a:** 404 · **menú:** 101, 401, 402, 403, 404, 406, 407
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, Input, Select, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-406 · Documentos privados

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 403 · menú/global: 401, 402, 403, 404, 405, 407
- **Sale a:** — · **menú:** 101, 401, 402, 403, 404, 405, 407
- **Modales:** delo, up
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Input, Select, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-407 · Perfil del propietario

- **Rol:** propietario · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido + bottom bar
- **Entra desde:** — · menú/global: 401, 402, 403, 404, 405, 406
- **Sale a:** 401 · **menú:** 101, 401, 402, 403, 404, 405, 406
- **Modales:** —
- **Componentes:** Avatar de perfil, Button, Card, Checkbox, Input, Select, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 5 · Asesor / agente / Concierge (backoffice con rol asesor)

### MX-SCR-501 · Dashboard del asesor (leads asignados, visitas del día, pendientes)

- **Rol:** asesor / concierge · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** — · menú/global: 502, 503, 504, 505
- **Sale a:** 502, 503, 504 · **menú:** 101, 502, 503, 504, 505
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-502 · Agenda de visitas (calendario día/semana, confirmar, reprogramar)

- **Rol:** asesor / concierge · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 501 · menú/global: 501, 503, 504, 505
- **Sale a:** 504 · **menú:** 101, 501, 503, 504, 505
- **Modales:** viBlk
- **Componentes:** Avatar de perfil, Badge, Button, Card, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-503 · Bandeja de leads asignados (solo lectura del estado de sincronización)

- **Rol:** asesor / concierge · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 501, 703 · menú/global: 501, 502, 504, 505
- **Sale a:** 504 · **menú:** 101, 501, 502, 504, 505
- **Modales:** lead
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Input, Select, Sidebar, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-504 · Bandeja de mensajes del Concierge

- **Rol:** asesor / concierge · **Alcance:** OC
- **Layout escritorio:** header + sidebar + contenido + panel · **móvil:** header + panel + contenido
- **Entra desde:** 501, 502, 503, 630 · menú/global: 501, 502, 503, 505
- **Sale a:** 107 · **menú:** 101, 501, 502, 503, 505
- **Modales:** cn-tpl
- **Componentes:** Avatar de perfil, Badge, Bottom sheet móvil, Button, Card, Input, Modal/Dialog, Sidebar, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-505 · Perfil público del asesor/Concierge

- **Rol:** asesor / concierge · **Alcance:** OC
- **Layout escritorio:** header + sidebar + contenido + panel · **móvil:** header + panel + contenido
- **Entra desde:** 309 · menú/global: 308, 501, 502, 503, 504
- **Sale a:** 103, 107 · **menú:** 101, 113, 308, 501, 502, 503, 504
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, Chips de filtro, Input, Select, Sidebar, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 6 · Backoffice / CMS Studio (administrador y editor)

### MX-SCR-601 · Dashboard (KPIs: propiedades publicadas, en borrador, solicitudes pendientes, leads 7 días, errores de sincronización)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 623, 625 · menú/global: 602, 603, 604, 605, 606, 607 (+23)
- **Sale a:** 602, 603, 610, 611, 612, 614, 616, 624 · **menú:** 101, 602, 604, 605, 606, 607, 608, 609 (+19)
- **Modales:** dashexp, notifs, usermenu
- **Componentes:** Button, Card, DataTable, Dialog, Input, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-602 · Propiedades · lista (DataTable con filtros, estado, idioma completado, acciones masivas)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 601 · menú/global: 601, 603, 604, 605, 606, 607 (+23)
- **Sale a:** 107, 603, 626 · **menú:** 101, 601, 604, 605, 606, 607, 608, 609 (+19)
- **Modales:** notifs, rowmenu, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-603 · Propiedad · crear/editar (pestañas: General, Precio y operación, Ubicación con mapa/pin, Características, Amenidades, Medios, Video/360, Planos, Disponibilidad con fecha, Traducciones ES/EN/L3, SEO, Publicación borrador/publicado, Historial)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 601, 602
- **Sale a:** 107 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+20)
- **Modales:** notifs, upload, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Mapa, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-604 · Biblioteca de medios (subida múltiple, reordenar, recorte, alt por idioma)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 605, 606, 607 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 605, 606, 607, 608, 609 (+19)
- **Modales:** crop, notifs, upload, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-605 · Disponibilidad y estados (calendario/lista de fechas de disponibilidad, rentada hasta…)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 606, 607 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 606, 607, 608, 609 (+19)
- **Modales:** dispEdit, notifs, usermenu
- **Componentes:** Button, Card, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-606 · Catálogo de amenidades (CRUD, icono, categoría, traducciones)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 607 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 607, 608, 609 (+19)
- **Modales:** cms-del, ed-am, notifs, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-607 · Zonas (CRUD con polígono/centro en mapa)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 608, 609 (+19)
- **Modales:** cms-del, ed-zn, notifs, usermenu
- **Componentes:** Button, Card, DataTable, Dialog, Input, Mapa, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-608 · Países y monedas (P-05 países; monedas OC)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 609 (+19)
- **Modales:** cms-del, ed-mo, ed-pa, notifs, usermenu
- **Componentes:** Badge, Button, Card, CountryCurrencySelector, DataTable, Dialog, Input, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-609 · Tipos de propiedad y catálogos (tipos, operaciones, estados)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** cms-del, ed-es, ed-op, ed-tp, notifs, usermenu
- **Componentes:** Badge, Button, Card, CountryCurrencySelector, DataTable, Dialog, Input, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-610 · Moderación · cola de solicitudes de propietarios

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 601 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 611 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-611 · Moderación · revisión de solicitud (comparar con datos, documentos privados, aprobar/rechazar/pedir cambios)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 601, 610
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+20)
- **Modales:** chg, ok, rej
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-612 · Mandatos (vigencias, por vencer, vencidos → despublicación automática)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 601 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 613 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** ren
- **Componentes:** Alert, Avatar de perfil, Badge, Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-613 · Propietarios (lista y ficha)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** 612 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** ficha, inv
- **Componentes:** Avatar de perfil, Badge, Button, Card, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-614 · Leads (lista, detalle con nota de contexto, estado de envío a HubSpot)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 601 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 616, 626 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** lead, notifs, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-615 · Visitas (lista/calendario, asignación a asesor)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** —
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-616 · Integración HubSpot · panel de sincronización (cola outbox, errores, reintentar, reintentar todo, registro)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 601, 614, 617 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 617 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** notifs, payload, retryall, usermenu
- **Componentes:** Badge, Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-617 · Integración HubSpot · configuración (estado de conexión app privada, pipeline/etapa, mapeo de propiedades, rotación de token — sin mostrar el token)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 616 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 616 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** notifs, rot, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-618 · Usuarios internos (lista)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 619 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 619, 620 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** notifs, usermenu, usrmenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-619 · Usuario · crear/editar (rol, zonas asignadas)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** 618
- **Sale a:** 618, 620 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+20)
- **Modales:** notifs, usermenu, usrmenu
- **Componentes:** Button, Card, Checkbox, Chips de filtro, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-620 · Roles y permisos (matriz)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 618, 619 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** newrole, notifs, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-621 · Páginas de contenido (Sobre, FAQ, legales) — editor por bloques multi-idioma

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** addbl, newpg, notifs, upload, usermenu
- **Componentes:** Button, Card, Chips de filtro, DataTable, Dialog, Input, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-622 · Navegación y pie (menús)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 101 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** navedit, notifs, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-623 · SEO global y redirecciones

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido + bottom bar · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 601 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** newrd, notifs, usermenu
- **Componentes:** Badge, Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-624 · Idiomas (activar, completitud)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 601 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** faltan, notifs, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-625 · Configuración general (marca, contacto, WhatsApp, horario, analítica GA4/Search Console)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido + bottom bar · **móvil:** panel + header + contenido + bottom bar
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 601 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** notifs, upload, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-626 · Exportación de datos (propiedades, clientes/leads, operaciones → CSV/Excel) — continuidad acordada en contrapropuesta

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** 602, 614, 628 · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** notifs, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-627 · Auditoría (registro de acciones)

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** audd, audexp, notifs, usermenu
- **Componentes:** Button, Card, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-628 · Privacidad · solicitudes ARCO y consentimientos

- **Rol:** administrador / editor · **Alcance:** A1
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** 626 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** arcod, conh, notifs, usermenu
- **Componentes:** Badge, Button, Card, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-629 · Verificación y MOVE IN SCORE (checklist de verificación, factores)

- **Rol:** administrador / editor · **Alcance:** OC
- **Layout escritorio:** sidebar + header + contenido · **móvil:** panel + header + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+23)
- **Sale a:** — · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** notifs, usermenu
- **Componentes:** Button, Card, Checkbox, DataTable, Dialog, Input, MoveInScore, MoveInSelectBadge, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar, VerificationCheck
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-630 · Concierge · asignación y plantillas de mensajes

- **Rol:** administrador / editor · **Alcance:** OC
- **Layout escritorio:** header + sidebar + contenido · **móvil:** header + panel + contenido
- **Entra desde:** — · menú/global: 601, 602, 603, 604, 605, 606 (+30)
- **Sale a:** 504 · **menú:** 101, 601, 602, 604, 605, 606, 607, 608 (+19)
- **Modales:** cn-rea, cn-rules
- **Componentes:** Avatar de perfil, Badge, Button, Card, Checkbox, DataTable, Dialog, Input, Select, Sidebar, Sidebar CMS, StatusBadge, Tabs, Toast, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

## 7 · Correos y notificaciones (vista HTML, 3 idiomas)

### MX-SCR-701 · Confirmación de interés al interesado

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 702, 703, 704, 705, 706, 707
- **Sale a:** 107, 122, 123 · **menú:** 101, 630, 702, 703, 704, 705, 706, 707
- **Modales:** —
- **Componentes:** Accordion, Button, Card, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-702 · Confirmación de visita

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 701, 703, 704, 705, 706, 707
- **Sale a:** 107, 114, 122, 123, 306 · **menú:** 101, 630, 701, 703, 704, 705, 706, 707
- **Modales:** —
- **Componentes:** Accordion, Button, Card, DataTable, Select, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-703 · Aviso interno de nuevo lead

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 701, 702, 704, 705, 706, 707
- **Sale a:** 107, 122, 123, 503 · **menú:** 101, 630, 701, 702, 704, 705, 706, 707
- **Modales:** —
- **Componentes:** Accordion, Button, Card, DataTable, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-704 · Solicitud de propietario recibida / aprobada / rechazada / cambios solicitados

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 701, 702, 703, 705, 706, 707
- **Sale a:** 122, 123, 403 · **menú:** 101, 630, 701, 702, 703, 705, 706, 707
- **Modales:** —
- **Componentes:** Accordion, Button, Card, DataTable, Select, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-705 · Mandato por vencer / vencido

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 701, 702, 703, 704, 706, 707
- **Sale a:** 107, 122, 123, 405 · **menú:** 101, 630, 701, 702, 703, 704, 706, 707
- **Modales:** —
- **Componentes:** Accordion, Button, Card, DataTable, Select, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-706 · Recuperar contraseña / invitación

- **Rol:** interesado / equipo · **Alcance:** A1
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 701, 702, 703, 704, 705, 707
- **Sale a:** 122, 123, 204 · **menú:** 101, 630, 701, 702, 703, 704, 705, 707
- **Modales:** —
- **Componentes:** Accordion, Button, Card, DataTable, Select, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

### MX-SCR-707 · Alerta de búsqueda guardada (OC)

- **Rol:** interesado / equipo · **Alcance:** OC
- **Layout escritorio:** header + contenido + panel · **móvil:** header + contenido + panel
- **Entra desde:** — · menú/global: 701, 702, 703, 704, 705, 706
- **Sale a:** 103, 107, 122, 123, 305 · **menú:** 101, 630, 701, 702, 703, 704, 705, 706
- **Modales:** —
- **Componentes:** Accordion, Button, Card, Sidebar, Tabs, Topbar
- **Estados diferenciados (6/6):** normal, carga, vacio, error, sin-permisos, offline

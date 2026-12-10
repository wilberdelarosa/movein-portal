# Revisión r2 final · integracion/r2 · actualizado 2026-12-09 (America/Santo_Domingo)

## Resumen
- **Las 104 pantallas tienen puntaje visual (revisadas a ojo sobre capturas). Promedio 7.97/10 · aprobadas (≥8): 72/104.** r1: 7.0 y 10/104.
- Grupos 0xx–2xx + 302/307/308: 45 pantallas, promedio 7.76, 14 aprobadas. Grupos 3xx–7xx restantes: 59 pantallas, promedio 8.13, 58 aprobadas.
- Método: yo miré montajes de capturas (escritorio 1440 y móvil 390; en 3xx–7xx solo la primera pantalla móvil) sin modelos de revisión. Criterio del brief (marca, jerarquía, espaciado, componentes, móvil, accesibilidad básica, copy, fidelidad a ref-1..5), redondeado a 0.1; es juicio, no medición. Las pantallas 3xx–7xx (portales y CMS) son más simples y comparten un kit consistente, por eso puntúan más alto y más parejo (8.0–8.4) que las de cara al cliente (0xx–2xx); no es una escala distinta, pero conviene verlo con cautela.

## Brechas contra la referencia cerradas (commits en integracion/r2)
- 101: hero con villa con piscina de licencia libre (`piscina-06.jpg`, Pexels; **no verificado que sea Punta Cana**) · 3651bdb.
- Mapa: píldoras de precio agrupadas con «+n» en lugar de clusters numéricos y zoom inicial 12 en Punta Cana · feaa508.
- 102: panel inferior con carrusel, precio sobre la foto y flecha, mapa a pantalla completa (ref-1) · 3651bdb.
- 107/108: características con iconos, score con barra y panel «Tu Property Concierge» (ref-2) · 3651bdb.
- h1 accesible en 001, 109 y 309 · 71c9da3. Móvil: bottom sheet de 104, buscador compacto de 102, título duplicado de 205 · 58fd76b.
- 302/307/308 comparadas con ref-3/4/5 y cerradas las diferencias claras · 54f9fff (+ restauración de .mx-next y 308 móvil en 351a875). Capturas antes/después: `avance/r5_antes_*` y `avance/r5_despues_*`.
- 107: ubicación con lugares cercanos (DO y CDMX), avatar genérico del Concierge, columna lateral fija compacta con Concierge sobre el pliegue (galería 310 px, botones en fila) · bda7dfc.
- 103/104 desktop: **no se agrega carrusel inferior**: ya tienen lista lateral + mapa (60/40); un carrusel duplicaría la lista y taparía el mapa. El patrón con carrusel inferior es de 102 (mapa a pantalla completa, sin lista) y de 104 móvil (bottom sheet), ambos ya hechos.
- Controles táctiles <32 px en móvil (CMS 623/629, 403 y buscador de 308) corregidos · e3cab69. Defectos de la revisión 3xx–7xx: 303/304/629/309/403/623 · 5ee2998; 611 · 89793d2.
- Quedan: foto real (libre) de asesor (hay avatar ilustrado propio); 608 y 614 (alineación/desborde menores); el scroll completo móvil de 3xx–7xx no se revisó.

## A. Puntajes revisados visualmente (grupos 0xx, 1xx, 2xx)
| Id | Puntaje | Aprueba | Hallazgos |
|---|---:|:---:|---|
| MX-SCR-001 | 7.0 | No | splash muy pequeño y con nav/footer de sitio; mucho vacío |
| MX-SCR-002 | 7.5 | No | patrones skeleton correctos; sobrio |
| MX-SCR-003 | 8.2 | Sí | 404 clara, CTA correcto |
| MX-SCR-004 | 7.5 | No | error con logo diminuto; mucho vacío |
| MX-SCR-005 | 7.5 | No | offline correcto; ícono pequeño |
| MX-SCR-006 | 7.5 | No | mantenimiento correcto; logo diminuto |
| MX-SCR-007 | 7.8 | No | instalación PWA clara |
| MX-SCR-008 | 7.8 | No | preferencias de privacidad claras |
| MX-SCR-009 | 7.8 | No | idioma/región; selector de país muestra MXN en vez de moneda por mercado |
| MX-SCR-101 | 8.2 | Sí | hero con villa con piscina (libre), buscador píldora, chips y franja de confianza |
| MX-SCR-102 | 8.1 | Sí | mapa a pantalla completa, píldoras de precio con +n, panel inferior con carrusel, precio sobre foto y flecha (ref-1); móvil con buscador compacto; sin barra de navegación pública |
| MX-SCR-103 | 7.7 | No | lista + mapa con píldoras de precio; tarjetas sin score visual como ref |
| MX-SCR-104 | 7.6 | No | móvil: mapa con bottom sheet visible; chips cortados a la derecha |
| MX-SCR-105 | 7.4 | No | filtros: histograma y campos correctos; tarjeta lateral sin función clara |
| MX-SCR-106 | 7.6 | No | sin resultados correcto, composición vacía |
| MX-SCR-107 | 8.5 | Sí | galería compacta, ubicación con mapa y lugares cercanos, avatar del Concierge (genérico, no foto), columna lateral fija con precio + Concierge visible sobre el pliegue; falta foto real de asesor |
| MX-SCR-108 | 7.9 | No | móvil: contacto fijo y panel Concierge al final; score en columna |
| MX-SCR-109 | 7.8 | No | lightbox con miniaturas; contraste correcto |
| MX-SCR-110 | 7.4 | No | recorrido 360 como imagen con CTA; sin controles reales |
| MX-SCR-111 | 7.6 | No | amenidades en tarjetas, lectura clara |
| MX-SCR-112 | 7.6 | No | formulario correcto; panel de precio lateral desalineado |
| MX-SCR-113 | 7.6 | No | calendario y franjas; pantalla larga sin resumen fijo |
| MX-SCR-114 | 7.8 | No | confirmación clara |
| MX-SCR-115 | 7.6 | No | comparar claro; sin resaltar diferencias |
| MX-SCR-116 | 7.8 | No | favoritos con selección para comparar |
| MX-SCR-117 | 8.0 | Sí | zona con hero y propiedades |
| MX-SCR-118 | 8.0 | Sí | índice de zonas con fotos |
| MX-SCR-119 | 7.5 | No | landing propietarios; bloque rosa genérico |
| MX-SCR-120 | 7.6 | No | sobre MOVE IN; logo grande sin imagen |
| MX-SCR-121 | 7.4 | No | contacto sencillo, formulario estrecho |
| MX-SCR-122 | 7.2 | No | FAQ muy escueta y pequeña |
| MX-SCR-123 | 7.6 | No | texto legal legible |
| MX-SCR-124 | 7.6 | No | texto legal legible |
| MX-SCR-125 | 7.6 | No | formulario ARCO correcto |
| MX-SCR-126 | 7.4 | No | inversionista con KPIs básicos |
| MX-SCR-127 | 7.8 | No | checklist de verificación clara |
| MX-SCR-201 | 8.0 | Sí | login con split y foto |
| MX-SCR-202 | 8.0 | Sí | registro limpio |
| MX-SCR-203 | 8.0 | Sí | recuperación limpia |
| MX-SCR-204 | 8.0 | Sí | nueva contraseña con reglas |
| MX-SCR-205 | 7.6 | No | código OTP sin desborde y sin título duplicado; panel de foto repetido en todas las pantallas auth |
| MX-SCR-206 | 8.0 | Sí | invitación clara |
| MX-SCR-302 | 8.4 | Sí | 3 columnas, score en cada tarjeta, «Mostrando 6 de 12 · Cargar más» (ref-3); falta paginación real |
| MX-SCR-307 | 8.3 | Sí | stepper en tarjeta con estados, «Tu siguiente paso» con foto y CTA, resumen del Journey y actividad reciente (ref-4); falta mapa de ruta de la propiedad |
| MX-SCR-308 | 8.4 | Sí | perfil del Concierge (sobre mí, contacto, horario) con avatar genérico, burbujas rosa, panel de propiedad (ref-5); avatar ilustrado, no foto |

## B. Puntajes revisados visualmente · grupos 3xx–7xx (r2 final)
Revisión visual por montajes de `final/cap3/` (escritorio 1440 y primera pantalla móvil 390; no se vio el scroll completo en móvil). Puntaje con el mismo criterio de la sección A. 302/307/308 están en la sección A.

| Id | Título | Puntaje | Aprueba | Hallazgos |
|---|---|---:|:---:|---|
| MX-SCR-301 | Hola, Cliente | 8.3 | Sí | inicio claro; KPIs, Journey y visitas |
| MX-SCR-303 | Colecciones | 8.0 | Sí | collage de la 4.ª colección tapaba el título: corregido (5ee2998) |
| MX-SCR-304 | Opciones en Polanco | 8.0 | Sí | score de tarjeta chocaba con el título: ahora en línea (5ee2998) |
| MX-SCR-305 | Búsquedas y alertas | 8.1 | Sí | filtros como chips con interruptor; móvil apila bien |
| MX-SCR-306 | Visitas | 8.2 | Sí | lista de visitas con estados legibles |
| MX-SCR-309 | — | 8.0 | Sí | hilo con tarjeta de propiedad; cabecera con espacio (5ee2998); mucho vacío bajo el hilo |
| MX-SCR-310 | Documentos | 8.2 | Sí | tabla a tarjetas en móvil, aviso de privacidad visible |
| MX-SCR-311 | Notificaciones | 8.1 | Sí | no leídas destacadas en rosa |
| MX-SCR-312 | Mi perfil | 8.0 | Sí | valores de ejemplo con aspecto de placeholder |
| MX-SCR-313 | Configuración | 8.2 | Sí | interruptores y zona de peligro claros |
| MX-SCR-401 | Hola, Propietario | 8.3 | Sí | alerta prioritaria, KPIs y tabla |
| MX-SCR-402 | Nueva solicitud | 8.2 | Sí | stepper de 7 pasos; en móvil recorta etiquetas (scroll) |
| MX-SCR-403 | SOL-2037 · Casa con jardín | 8.0 | Sí | botón de archivo nativo ahora con estilo (5ee2998); input en inglés del navegador |
| MX-SCR-404 | Publicadas | 8.2 | Sí | KPIs y tabla de publicadas |
| MX-SCR-405 | Renovar mandato | 8.0 | Sí | nota y botones de renovar muy pegados |
| MX-SCR-406 | Documentos | 8.2 | Sí | tabla de documentos con acciones |
| MX-SCR-407 | Mi perfil | 8.1 | Sí | formulario simple, datos de ejemplo |
| MX-SCR-501 | Hola, Asesor | 8.3 | Sí | prioridades y agenda del día |
| MX-SCR-502 | Agenda | 8.0 | Sí | agenda semanal correcta; espacio vacío bajo el calendario |
| MX-SCR-503 | Leads asignados | 8.2 | Sí | tabla con estado HubSpot legible |
| MX-SCR-504 | Mensajes | 8.1 | Sí | hilo con contexto del lead; en móvil falta el panel de contexto |
| MX-SCR-505 | Perfil público | 8.2 | Sí | vista previa y edición de perfil |
| MX-SCR-601 | Dashboard | 8.4 | Sí | dashboard con barras, atención requerida y moderación |
| MX-SCR-602 | Propiedades | 8.3 | Sí | tabla densa con filtros y acciones |
| MX-SCR-603 | Estudio con terraza frente al campo de golf | 8.1 | Sí | pestañas con scroll horizontal; formulario correcto |
| MX-SCR-604 | Medios | 8.2 | Sí | carga con progreso y barra masiva |
| MX-SCR-605 | Disponibilidad | 8.1 | Sí | calendario con texto «Ocupado» además de color |
| MX-SCR-606 | Amenidades | 8.2 | Sí | tabla con iconos y traducciones |
| MX-SCR-607 | Zonas | 8.0 | Sí | mapa solo muestra CDMX aunque haya zona de Punta Cana |
| MX-SCR-608 | Países y monedas | 7.9 | No | interruptor desalineado respecto del botón Editar |
| MX-SCR-609 | Catálogos | 8.2 | Sí | catálogos por pestañas |
| MX-SCR-610 | Moderación | 8.3 | Sí | cola con SLA en texto |
| MX-SCR-611 | SOL-2041 · Revisión | 8.1 | Sí | tabla comparativa móvil ahora con etiquetas (89793d2) |
| MX-SCR-612 | Mandatos | 8.3 | Sí | regla automática y KPIs |
| MX-SCR-613 | Propietarios | 8.2 | Sí | tabla con avatares |
| MX-SCR-614 | Leads | 8.1 | Sí | píldoras de estado se desbordan en «Visita agendada» |
| MX-SCR-615 | Visitas | 8.2 | Sí | lista/semana con asignación |
| MX-SCR-616 | HubSpot · sincronía | 8.3 | Sí | estado de conexión y reintentos |
| MX-SCR-617 | HubSpot · config. | 8.2 | Sí | token enmascarado y mapeo |
| MX-SCR-618 | Usuarios | 8.2 | Sí | usuarios y roles |
| MX-SCR-619 | Usuario | 8.1 | Sí | zonas y permisos heredados |
| MX-SCR-620 | Roles y permisos | 8.0 | Sí | matriz densa; en móvil por rol |
| MX-SCR-621 | Páginas | 8.0 | Sí | editor por bloques; barra fija tapa contenido en móvil |
| MX-SCR-622 | Navegación y pie | 8.2 | Sí | menús con orden y visibilidad |
| MX-SCR-623 | SEO y redirecciones | 8.0 | Sí | botón de archivo con estilo (5ee2998) |
| MX-SCR-624 | Idiomas | 8.2 | Sí | progreso por idioma |
| MX-SCR-625 | Configuración | 8.1 | Sí | logos y color de acento |
| MX-SCR-626 | Exportar datos | 8.0 | Sí | formulario largo; tabla reciente recortada |
| MX-SCR-627 | Auditoría | 8.2 | Sí | registro filtrable |
| MX-SCR-628 | Privacidad y ARCO | 8.3 | Sí | estados ARCO con plazo en texto |
| MX-SCR-629 | Verificación y Score | 8.1 | Sí | score visible y sin choque tras renombrar clase (5ee2998) |
| MX-SCR-630 | Concierge | 8.2 | Sí | asignación y plantillas |
| MX-SCR-701 | Confirmación de interés | 8.1 | Sí | correo en 600 px con detalles del mensaje |
| MX-SCR-702 | Confirmación de visita | 8.0 | Sí | igual patrón; se ve solo la parte superior |
| MX-SCR-703 | Aviso interno de nuevo lead | 8.0 | Sí | ídem |
| MX-SCR-704 | Actualización de solicitud de publicación | 8.0 | Sí | ídem |
| MX-SCR-705 | Aviso de vigencia de mandato | 8.0 | Sí | ídem |
| MX-SCR-706 | Recuperación de acceso e invitación | 8.0 | Sí | ídem |
| MX-SCR-707 | Alerta de búsqueda guardada | 8.0 | Sí | ídem |

## C. Referencia histórica
Los puntajes automáticos anteriores (techo por métricas, 3xx–7xx) quedaron reemplazados; datos crudos en `auditoria.json`.

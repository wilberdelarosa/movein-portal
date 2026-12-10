# Ronda F · área «esquema»

Archivos: `assets/js/areas/esquema.js`, `assets/css/areas/esquema.css`, `tools/generar_esquema.py`, `esquema.html`, `flujos.html`, `docs/ESQUEMA-INTERFAZ.md`, `docs/esquema-data.json`.

## Entregables de documentación

| Entregable | Qué es | Cómo se regenera |
|---|---|---|
| `esquema.html` | Para cada una de las 104 pantallas: diagrama de cajas (header, sidebar, contenido, panel, footer, bottom bar) en escritorio 1440 y móvil 390, de dónde se llega, a dónde lleva cada acción, rol, componentes (con enlace a `componentes.html`) y estados. Filtros por grupo, rol y búsqueda. | `python3 tools/generar_esquema.py` |
| `docs/ESQUEMA-INTERFAZ.md` | Misma información en Markdown. | ídem |
| `flujos.html` | 11 flujos de usuario con miniaturas vivas de cada pantalla; flecha sólida = enlace directo real, tenue = paso conceptual. Cada flujo enlaza a `esquema.html#MX-SCR-NNN`. | ídem |

El generador sirve el prototipo en local, abre cada pantalla en Chromium sin cabeza con `?esquema=1` (la sonda de `esquema.js` mide el DOM real) y cruza con `inventario.yaml`. Es idempotente: volver a correrlo al final refleja las pantallas de las demás áreas. Si un archivo compartido no pasa `node --check`, se mide con un parche en memoria y se avisa en `esquema.html`.

## Pantallas

| ID | Pantalla | Escritorio 1440 | Móvil 390 | Estados | Acciones / destinos | Pendientes |
|---|---|---|---|---|---|---|
| 120 | Sobre MOVE IN | Hero + mosaico, cifras, 3 pasos, valores, equipo, banda CTA | Una columna, sin desborde | normal · carga · vacío · error · sin permiso · offline | Explorar (103), Contacto (121), Journey (301), Agendar (113), Privacidad (123), Publicar (119), FAQ (122) | Cifras y textos de muestra |
| 121 | Contacto general | Formulario + tarjetas laterales | Apilado | ídem | Envío con validación → confirmación con folio; Mensajes (308), FAQ (122), Privacidad (123) | Envío simulado |
| 122 | Preguntas frecuentes | Buscador, categorías, acordeón | Ídem | ídem + sin resultados | Filtrado en vivo; Contacto (121) | — |
| 123 | Aviso de privacidad | Índice sticky con scroll-spy + documento | Índice arriba | ídem | PDF (toast), ARCO (125), cookies (008) | Texto legal de demostración: requiere revisión jurídica |
| 124 | Términos y condiciones | Igual que 123 | Igual | ídem | PDF (toast), Aviso (123) | Ídem |
| 125 | Derechos ARCO | Formulario con 4 derechos + panel de plazos | Apilado | ídem | Validación, folio ARCO, confirmación | Envío simulado |
| 501 | Dashboard del asesor | Sidebar asesor, KPIs de acción e informativos, agenda, embudo, panel HubSpot, pendientes | 1 columna (arreglo de desborde conservado) | ídem (shell MXK) | Leads (503), Agenda (502), Mensajes (504), confirmar visita (toast) | Datos ficticios |
| 503 | Leads asignados (solo lectura de sincronización) | Embudo, resumen HubSpot, tabla con filtros y detalle | Tabla adaptada | ídem | Abrir (drawer), Mensaje (504), Agendar (502); `?etapa=` filtra | Sin edición: la sincronización la gestiona CMS |
| 701 | Correo · Confirmación de interés | Vista previa 600 px | 390 px o «Ambas» | ídem | Selector ES/EN/L3, variante, dispositivo; texto plano; enviar prueba (toast); CTA → 107 | L3 por definir (se muestra EN) |
| 702 | Correo · Confirmación de visita (Confirmada / Reprogramada) | ídem | ídem | ídem | CTA → 306 y 114 | — |
| 703 | Correo · Aviso interno de nuevo lead | ídem | ídem | ídem | CTA → 503 | — |
| 704 | Correo · Solicitud de propietario (Recibida / Aprobada / Cambios / No aprobada) | ídem | ídem | ídem | CTA → 403 / 405 | — |
| 705 | Correo · Mandato por vencer / vencido | ídem | ídem | ídem | CTA → 405 | — |
| 706 | Correo · Recuperar contraseña / invitación | ídem | ídem | ídem | CTA → 204 / 206 | — |
| 707 | Correo · Alerta de búsqueda guardada | ídem | ídem | ídem | CTA → 103; baja de alertas → 305 | Marcado OC (fuera de Anexo I) |

Estados vía `?estado=normal|carga|vacio|error|sin-permisos|offline`. Todo el contenido es ficticio (`contacto@ejemplo.com`, `+52 55 0000 0000`, roles en lugar de nombres). Fotos libres por defecto; precios con `money()` de la moneda del listing.

## Verificación

- Escritorio 1440 y móvil 390 en las 15 pantallas: `scrollWidth ≤ 390`, sin errores de consola (sondeo con Chromium sin cabeza).
- Enlaces relativos comprobados por `tools/check_links.py` vía `tools/commit.sh`.

## Pendientes / notas

- `_activas.js` no se toca: la activación la decide la revisión final.
- Los diagramas de `esquema.html` reflejan el estado de las pantallas al momento de correr el generador; volver a correrlo tras integrar las demás áreas.

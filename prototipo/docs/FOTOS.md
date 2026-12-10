> **Versión de producción y repositorio (2026-12-10):** se retiraron `assets/fotos/reales/` (26 fotos de referencia interna), `assets/fotos/FUENTES.md` y los campos `fotosInternas` de los datos. El modo `?fotos=reales` no tiene efecto. Las fotos reales solo existen en el prototipo interno (contenedor, rama `ronda-f/pantallas-esquema`).

# FOTOS · Ronda D (Claude)

## Qué hay
- `assets/fotos/libres/` · 41 fotos de licencia libre (Pexels), ≤1600 px. Es el conjunto **por defecto**, apto para cliente. Créditos en `assets/fotos/LICENCIAS.md`.
- `assets/fotos/reales/` · 26 imágenes publicadas por los desarrolladores de proyectos reales de Punta Cana. **Solo referencia interna**; créditos y URLs en `assets/fotos/FUENTES.md`.
- `assets/js/fotos.js` · cargado en todos los HTML antes de `app.js`. Expone `window.fotoDe(prop, i)`.
- `data.js` / `data/propiedades.json` · 24 propiedades MX (con fotos libres) + 28 propiedades DO de ejemplo inspiradas en proyectos de Punta Cana. Cada propiedad DO trae `fotos` (6 rutas libres), `fotosInternas` (0-2 rutas), `proyectoReferencia` (campo interno), `referenciaFuente`, `referenciaPrecioPublicado`, `precioDOP` (1 USD = 60 DOP, ilustrativo). Los títulos de listing son propios; el nombre comercial real sólo aparece en `proyectoReferencia`.

## Conmutador `?fotos=reales`
`fotoDe(p,i)` devuelve `p.fotos[i]` (libre) o, con `?fotos=reales`, `p.fotosInternas[i]` si existe, y muestra el sello «Foto de referencia interna · ver FUENTES.md».
Además, **sin tocar `app.js`**, en modo real `fotos.js` reescribe in situ `imagen` y `fotos` de `MOVEIN_PROPERTIES` (las reales primero; guarda las libres en `fotosLibres`). Así las pantallas que construyen la ruta a mano (`../${p.imagen}`) ya muestran las reales. Propiedades sin `fotosInternas` (todas las MX y 2 DO) se quedan con fotos libres.

## Pendiente para quien edita `app.js` / `grupos/*` (no se tocaron)
Sustituir la ruta armada a mano por `fotoDe` para que el modo sea explícito y soporte galerías:
- `app.js`: `propertyCard` (`<img src="../${p.imagen}">` → `../${fotoDe(p,0)}`), `messagesPage` (`properties[24].imagen`), y los demás `p.imagen`.
- `assets/js/grupos/g1.js` (`g1Card`, ficha 107/108 y lightbox 109: usar `fotoDe(p,i)` para i = 0..n), `g3.js` (fallback `K.prop` con `assets/img/property-01.svg`: cambiar a `assets/fotos/libres/fachada-01.jpg`), `g4.js`, `g5.js`, `g6.js` (grep `\.imagen|\.fotos`).
- `assets/js/componentes/listing-card.js` ya usa `window.fotoDe` si existe.
- Los textos alt dicen «Ilustración referencial…»: cambiar a «Foto referencial…».
- `sw.js` precachea `assets/img/property-01.svg` (el SVG sigue existiendo, no se borró).

## Zonas
Las propiedades DO ahora están en Cap Cana, Punta Cana, Punta Cana Village, Vista Cana, Downtown Punta Cana, Bávaro y Cana Bay. Se retiraron las de Santo Domingo y Las Terrenas; si `app.js` (landing de zona, `publicPage`) las nombra a mano, esas zonas quedarán vacías: actualizar la lista de zonas.

## Limitaciones
- No se usó Unsplash (desafío anti-bots; no se eludió). Autor de varias fotos Pexels «no verificado».
- Varias fotos libres (recámaras, algún edificio) no son tropicales; son ilustrativas.
- Imágenes de Noriega/Noval son en su mayoría renders promocionales, no obra terminada.
- Coordenadas aproximadas por zona (`calidadUbicacion: referencia de zona`); precios de listing ficticios (rango publicado sólo cuando el desarrollador lo publica; si no, «no publicado»).
- No se recomprimieron las fotos reales (sin Pillow/ImageMagick en el entorno); todas ya venían ≤1600 px.

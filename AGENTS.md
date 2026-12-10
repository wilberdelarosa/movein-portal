# AGENTS.md · MOVE IN (Inmobiliaria México, expediente MX)

Instrucciones para IAs y personas que continúen este proyecto. Detalle completo: `docs/GUIA-PROYECTO.md`. Idioma de trabajo: **español**, claro y directo.

## Qué es
Prototipo navegable (HTML/CSS/JS estático, sin build) de un portal inmobiliario estilo Airbnb con búsqueda en mapa, para el cliente MOVE IN. Mercados: Ciudad de México (MXN) y Punta Cana (USD/DOP). Lo desarrolla Viltrum Tek; responsable: José Luis. Datos 100 % ficticios.

## Dónde está todo
- `prototipo/`: el código (104 pantallas en `pantallas/MX-SCR-NNN.html`). Se abre con `cd prototipo && python3 -m http.server 8000`.
- `docs/`: guía, diseño de software (MX-DIS-R01), esquema de interfaz (`prototipo/docs/ESQUEMA-INTERFAZ.md`), estado y revisión.
- `referencia/`: marca, logos y referencias visuales del cliente. `capturas/`: selección ligera (resto en Drive, enlace en README).
- `herramientas/`: `auditar.mjs` (todas las páginas, escritorio y móvil) y `capturas.mjs`.

## Marca
Rojo `#FF3131`, negro, blanco. Montserrat (títulos) e Inter (cuerpo). Tokens en `prototipo/assets/css/tokens.css`. Texto pequeño rojo: `#D91A1A`.

## Arquitectura en 5 líneas
1. `pantallas/MX-SCR-NNN.html` es una carcasa; `assets/js/app.js` pinta la pantalla.
2. Implementación base: `assets/js/grupos/g0..g7.js` (kit MXK, `MXP['MX-SCR-NNN']`).
3. Ronda F: `assets/js/areas/<area>.js` **sobrescribe** pantallas de los grupos; se activan en `assets/js/areas/_activas.js` (o con `?areas=wip`).
4. Precios: usa siempre `money(p)` / `moneyAmt(p,v)` de `app.js` (US$, RD$, MX$). No formatees precios a mano.
5. Datos en `data/propiedades.json` (y copia en `assets/js/data.js`; si cambias uno, cambia el otro).

## Reglas duras
- **Prohibido** añadir fotos reales/de terceros sin licencia. Solo `assets/fotos/libres/` (Pexels). El modo `?fotos=reales` está retirado; no lo reactives. Nunca recrees `assets/fotos/reales/`, `FUENTES.md` ni campos `fotosReales`.
- **Prohibido** subir al repo: contratos, cotizaciones, documentos del cliente, `.env`, contraseñas, tokens, llaves (`.gitignore` los bloquea).
- **No envíes nada al cliente** (correo, mensaje, enlace, captura) sin aprobación explícita de José Luis.
- No despliegues a producción sin respaldo previo y sin permiso de José Luis. No toques `/move-in` (presentación protegida).
- Datos de ejemplo ficticios (`+52 55 0000 0000`, `…@ejemplo.com`).
- Modelos económicos para el día a día; premium solo para la revisión final.

## Antes de dar algo por terminado
1. `python3 prototipo/tools/check_links.py` → 0 errores.
2. `cd herramientas && npm install && node auditar.mjs ../prototipo ../salida-auditoria.json` → 0 errores JS, 0 recursos 4xx, 0 imágenes rotas, 0 desborde horizontal en móvil, 0 fotos reales.
3. Revisa a ojo 107/108/112 con `?id=MI-DO-026` (RD$), `?id=MI-DO-025` (US$) y `?id=MI-1001` (MX$).
4. Commit en español con prefijo de alcance (`107: …`, `móvil: …`, `Ronda F · cms: …`), ramas `fix/…`, `prod/AAAAMMDD`.

## Despliegue
Resumido en `docs/GUIA-PROYECTO.md` §7: VPS de Viltrum, Caddy sirve `/var/www/app/move-in-prototipo/` (estático); respaldo en `/var/www/respaldos/` antes de reemplazar; sin `.git` en producción; `VERSION.txt`; dueño `www-data`; verificación externa con curl y Chrome sin interfaz. Las credenciales las da José Luis; no están aquí.

## Pendientes prioritarios
Pantallas de cara al cliente por debajo de 8 (001, 105, 110, 121, 122, 126, estados 002/004–006, chips de 104 móvil) · revisión completa en móvil de 3xx–7xx · foto real **libre** del asesor · verificar el hero de Punta Cana · menores 604, 607, 608, 614. Nota: `docs/revision/RESULTADOS-r2.md` se calificó sobre r2, antes de unir la ronda F.

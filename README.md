# MOVE IN · Portal inmobiliario (expediente MX)

Prototipo navegable y documentación de diseño del portal inmobiliario estilo Airbnb con búsqueda en mapa para **MOVE IN / Inmobiliaria México**, desarrollado por Viltrum Tek. Repositorio **privado**. Datos ficticios; fotos de licencia libre.

- **Demo publicada:** https://app.viltrumtek.com/move-in-prototipo/
- **Capturas completas (Drive):** https://drive.google.com/drive/folders/1qjE6OIWOnpDU-7grvfasNcEn8zBFmEam
- **Para otra IA / nuevo integrante:** empieza por [`AGENTS.md`](AGENTS.md) y [`docs/GUIA-PROYECTO.md`](docs/GUIA-PROYECTO.md).

## Contenido

| Carpeta | Qué hay |
|---|---|
| `prototipo/` | Prototipo estático (HTML/CSS/JS): 104 pantallas MX-SCR, design system, esquema de interfaz y flujos. Historial git conservado (limpiado de fotos reales). |
| `docs/` | Guía del proyecto, diseño de software MX-DIS-R01 (depurado), DDL, estado, revisión r2, inventario técnico. |
| `referencia/` | Marca (logos SVG, guía de identidad) y las 5 referencias visuales del cliente. |
| `capturas/` | Selección ligera de capturas del estado actual (escritorio y móvil). |
| `herramientas/` | Auditoría y capturas automáticas con Chrome sin interfaz (`puppeteer-core`). |

## Ejecutar en local
```bash
cd prototipo && python3 -m http.server 8000   # http://localhost:8000/
```

## Verificar
```bash
python3 prototipo/tools/check_links.py
cd herramientas && npm install && node auditar.mjs ../prototipo ../salida-auditoria.json
```

## Reglas clave
Sin fotos reales ni documentos confidenciales en el repo; nada al cliente sin aprobación de José Luis. Detalle en la guía.

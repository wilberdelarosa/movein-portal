# Inventario técnico (resumen) · 2026-12-09/10

Resumen técnico de dónde vive cada pieza del proyecto. No incluye credenciales ni documentos comerciales del cliente.

- **Código del prototipo:** este repositorio (`prototipo/`). Antes de existir este repositorio el prototipo era un repo git local sin remoto (contenedor de trabajo de Viltrum, rama `ronda-f/pantallas-esquema`, y una copia de la ronda 2 de revisión, rama `integracion/r2`). La rama `prod/20261210` de esas copias es la unión de ambas; este repo contiene su historial **limpiado** (sin fotos reales ni sus fuentes).
- **Producción pública del prototipo:** `https://app.viltrumtek.com/move-in-prototipo/` (Caddy en el VPS de Viltrum, carpeta estática `/var/www/app/move-in-prototipo/`, respaldos en `/var/www/respaldos/`). La presentación para el cliente en `/move-in` está protegida con contraseña y no forma parte de este repo.
- **Capturas y entregables:** carpeta de Drive con 208 capturas finales y 94 de avance (zips) y un zip del prototipo sin fotos reales: https://drive.google.com/drive/folders/1qjE6OIWOnpDU-7grvfasNcEn8zBFmEam
- **Diseño:** `docs/diseno/` (documento MX-DIS-R01 depurado, DDL de 65 tablas, tokens, inventario de 104 pantallas). Diseños hi-fi en Penpot (instancia local de Viltrum; no incluida).
- **Fotos reales de referencia interna:** 26 imágenes de desarrolladores de Punta Cana. Solo existen en el prototipo interno privado de Viltrum; no están en este repo ni en producción.
- **Estado del proyecto:** documento de diseño en borrador v0.1 pendiente de aprobación humana; DDL sin ejecutar en PostgreSQL real; revisión visual r2 con promedio 7,97/10 (72 de 104 pantallas con 8 o más); ronda F cerrada con 9 áreas activas; no hay backend.
- **Pendientes técnicos conocidos:** ver `docs/GUIA-PROYECTO.md` §10.

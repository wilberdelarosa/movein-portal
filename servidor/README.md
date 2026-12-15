# Servicio local de desarrollo

Prototipo para solicitudes de interés y visita, solo para pruebas con datos ficticios. Escucha en `127.0.0.1`, no tiene conexión con HubSpot ni envía notificaciones; no está listo para producción. El frontend permanece en modo demostración salvo activación local explícita.

Requisitos: Node.js 20+ y PostgreSQL. Ejecutar `npm ci`. Para el esquema experimental independiente, aplicar `sql/001.sql` a una base vacía desechable y definir `DATABASE_URL` en el entorno sin guardar credenciales en el repositorio. Ejecutar `npm start` (puerto 3001) y `npm test` para pruebas unitarias. Los tests de integración requieren `DATABASE_URL_TEST` local y una base cuyo nombre termine en `_test`; el test canónico necesita permiso para crear una base desechable. Se han probado en PostgreSQL 15; el DDL original propone PostgreSQL 16.

`POST /api/solicitudes` requiere JSON con `idempotencia` UUID, `tipo` (`interes` o `visita`), `propiedad`, `nombre`, `correo`, `telefono`, `mensaje` opcional y `consentimiento: {aceptado:true, version:"..."}`. Para visita añadir `fecha` AAAA-MM-DD, `hora` HH:MM y `modalidad` (`presencial` o `videollamada`). Devuelve 201 y UUID; la misma clave y datos devuelven 200; la misma clave con otros datos devuelve 409. El registro y la outbox se insertan en una transacción. La outbox no tiene worker.

## Migración A1 y conexión opcional

`python sql/generar_a1.py` genera `sql/002-propuesta-a1.sql` desde el DDL v0.1: conserva tablas anteriores al bloque OC, excluye `favorito` (cuentas de interesado pendientes), y no incluye disparadores finales, vista de búsqueda ni semillas originales. Agrega columnas propuestas para huella, hora y modalidad, y una secuencia para folios de prueba. Debe aplicarse solo a una base vacía desechable, nunca junto al DDL completo. `sql/003-fixtures-solo-prueba.sql` añade propiedad MI-1001 y aviso ficticio dev-1, sin validez legal.

Para activar el adaptador canónico, aplicar 002 y 003 a esa base y definir `MOVEIN_CANONICO_DEV=1` y `DATABASE_URL` antes de `npm start`. Servir el prototipo en `http://127.0.0.1:8000` y abrir `pantallas/MX-SCR-112.html?id=MI-1001&dev-api=1` o la 113 con esos parámetros. Se acepta solo MI-1001, correo @ejemplo.com y teléfono E.164. Sin el parámetro el frontend conserva el modo de demostración. La API canónica rechaza orígenes de navegador distintos de localhost o 127.0.0.1 en el puerto 8000. El resultado queda solo en la base local: no confirma una visita ni se envía al CRM.

La franja se deriva provisionalmente de la hora (antes de 12 mañana; antes de 15 mediodía; resto tarde); esa regla y la finalidad `envio_crm` requieren revisión. La versión y texto legal definitivos, retención, autorización, deduplicación remota, disponibilidad, antispam y cifrado siguen pendientes. No exponer este servicio a red ni emplear datos reales.

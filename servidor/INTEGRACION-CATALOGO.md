# Catálogo local

Con los pasos de README.md y los datos ficticios de 002 y 003, abrir [el listado](http://127.0.0.1:8000/pantallas/MX-SCR-103.html?catalogo-dev=1). El modo conectado conserva los filtros de origen al pasar por ficha, contacto, visita y confirmación. La ubicación corresponde al centro de la zona. No se muestra la dirección privada.

La ficha usa solo datos publicados. El formulario requiere un correo ficticio de ejemplo.com y un teléfono con prefijo internacional. La visita registra una preferencia y no reserva un turno. Los eventos quedan en la base de prueba.

Desde herramientas, con CHROME y DATABASE_URL_TEST configurados para PostgreSQL local, ejecutar en serie `node e2e-catalogo.mjs` y `node e2e-visitas.mjs`. Ambas pruebas necesitan los puertos 8000 y 3001 libres. La demostración estática funciona sin esos procesos.

Seguimos sin disponibilidad real de agenda, almacenamiento productivo de imágenes ni transporte externo al CRM.

CREATE TABLE IF NOT EXISTS solicitud_dev (
 id uuid PRIMARY KEY, idempotencia uuid NOT NULL UNIQUE, huella char(64) NOT NULL,
 tipo text NOT NULL CHECK (tipo IN ('interes','visita')), propiedad text NOT NULL,
 nombre text NOT NULL, correo text NOT NULL, telefono text NOT NULL, mensaje text,
 fecha date, hora time, modalidad text, consentimiento_version text NOT NULL,
 consentimiento_en timestamptz NOT NULL DEFAULT now(), creado_en timestamptz NOT NULL DEFAULT now(),
 CHECK (tipo <> 'visita' OR (fecha IS NOT NULL AND hora IS NOT NULL AND modalidad IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS outbox_dev (
 id uuid PRIMARY KEY, solicitud_id uuid NOT NULL REFERENCES solicitud_dev(id),
 evento text NOT NULL, estado text NOT NULL DEFAULT 'pending' CHECK (estado IN ('pending','processing','success','retry','failed','ignored')),
 creado_en timestamptz NOT NULL DEFAULT now(), UNIQUE (solicitud_id,evento)
);

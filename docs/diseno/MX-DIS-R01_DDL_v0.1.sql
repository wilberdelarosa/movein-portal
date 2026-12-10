-- =====================================================================================
-- MX-DIS-R01 · Diseño de software MOVE IN · Anexo A · DDL PostgreSQL 16 · v0.1 (BORRADOR)
-- Fecha: 2026-12-02 (America/Santo_Domingo) · Estado: borrador para aprobación humana
-- Alcance: alcance acordado con el cliente (códigos P-01 a P-08, H-01, S-01 a S-03, I-01 a I-04, C-01)
-- Todo el modelo es SUPUESTO técnico (propuesta de Viltrum Tek) salvo las reglas que citan fuente.
-- Incluye el bloque OC (M07 propuesto: área de cliente y Concierge), fuera del Anexo I → Orden de Cambio.
-- Requisitos: PostgreSQL 16 con extensiones contrib citext, pg_trgm y btree_gist.
-- PostGIS es OPCIONAL (SUPUESTO MX-ADR-005): el bloque final lo activa solo si está disponible;
-- sin PostGIS la búsqueda por mapa usa lat/lng numéricos con índice B-tree compuesto.
-- Convención: snake_case en español, PK uuid (gen_random_uuid, núcleo de PG16),
-- marcas de tiempo timestamptz en UTC (se muestran en la zona horaria del país del inmueble).
-- Datos personales: solo los necesarios (minimización LFPDPPP); sin datos reales en semillas.
-- =====================================================================================

BEGIN;

CREATE SCHEMA IF NOT EXISTS movein;
SET search_path TO movein, public;

CREATE EXTENSION IF NOT EXISTS citext SCHEMA public;      -- correos sin distinción de mayúsculas
CREATE EXTENSION IF NOT EXISTS pg_trgm SCHEMA public;     -- búsqueda aproximada de zonas
CREATE EXTENSION IF NOT EXISTS btree_gist SCHEMA public;  -- exclusión de periodos de ocupación solapados

-- -------------------------------------------------------------------------------------
-- Tipos enumerados
-- -------------------------------------------------------------------------------------
CREATE TYPE operacion_tipo         AS ENUM ('venta', 'renta');
CREATE TYPE tipo_inmueble          AS ENUM ('departamento', 'casa', 'villa', 'penthouse', 'estudio',
                                            'townhouse', 'local_comercial', 'oficina', 'otro');
CREATE TYPE estado_publicacion     AS ENUM ('borrador', 'en_revision', 'publicada', 'despublicada', 'archivada');
CREATE TYPE estado_disponibilidad  AS ENUM ('disponible', 'pausada', 'reservada', 'rentada', 'vendida',
                                            'pendiente_reconfirmar');
CREATE TYPE origen_propiedad       AS ENUM ('inmobiliaria', 'propietario_externo');
CREATE TYPE precision_ubicacion    AS ENUM ('exacta', 'aproximada');
CREATE TYPE moneda_codigo          AS ENUM ('USD', 'DOP', 'MXN');
CREATE TYPE periodo_precio         AS ENUM ('total', 'mensual');
CREATE TYPE nivel_amueblado        AS ENUM ('sin_amueblar', 'semiamueblado', 'amueblado');
CREATE TYPE tipo_zona              AS ENUM ('region', 'ciudad', 'zona');
CREATE TYPE categoria_amenidad     AS ENUM ('interior', 'edificio', 'exterior', 'servicios', 'seguridad');
CREATE TYPE tipo_medio             AS ENUM ('foto', 'plano');
CREATE TYPE estado_medio           AS ENUM ('procesando', 'listo', 'error');
CREATE TYPE estado_ocupacion       AS ENUM ('pausada', 'reservada', 'rentada');
CREATE TYPE origen_registro        AS ENUM ('backoffice', 'propietario', 'sistema');
CREATE TYPE tipo_usuario           AS ENUM ('interno', 'propietario', 'interesado');
CREATE TYPE estado_usuario         AS ENUM ('invitado', 'activo', 'bloqueado', 'eliminado');
CREATE TYPE proposito_token        AS ENUM ('verificar_correo', 'restablecer_contrasena', 'invitacion');
CREATE TYPE tipo_persona_prop      AS ENUM ('dueno_particular', 'broker_externo', 'empresa');
CREATE TYPE estado_verificacion    AS ENUM ('pendiente', 'verificado', 'rechazado');
CREATE TYPE tipo_solicitud         AS ENUM ('alta', 'cambio', 'disponibilidad', 'retiro');
CREATE TYPE estado_solicitud       AS ENUM ('borrador', 'enviada', 'en_revision', 'cambios_solicitados',
                                            'aprobada', 'rechazada', 'cancelada');
CREATE TYPE tipo_comentario        AS ENUM ('observacion', 'respuesta', 'cambio_estado', 'nota_interna');
CREATE TYPE tipo_documento_priv    AS ENUM ('identificacion', 'titulo_propiedad', 'mandato_firmado', 'poder', 'otro');
CREATE TYPE estado_revision_doc    AS ENUM ('pendiente', 'aceptado', 'rechazado');
CREATE TYPE estado_mandato         AS ENUM ('vigente', 'vencido', 'terminado');
CREATE TYPE tipo_documento_legal   AS ENUM ('aviso_privacidad_integral', 'aviso_privacidad_simplificado',
                                            'terminos', 'cookies');
CREATE TYPE tipo_lead              AS ENUM ('interes', 'visita', 'contacto_general');
CREATE TYPE franja_horaria         AS ENUM ('manana', 'mediodia', 'tarde');
CREATE TYPE estado_visita          AS ENUM ('solicitada', 'confirmada', 'cancelada');
-- Estados de sincronización tal como los define MX-ESM-R01 v0.3 (PENDING · PROCESSING · SUCCESS · RETRY · FAILED · IGNORED)
CREATE TYPE estado_sync            AS ENUM ('pending', 'processing', 'success', 'retry', 'failed', 'ignored');
CREATE TYPE tipo_evento_sync       AS ENUM ('contacto_upsert', 'negocio_crear', 'listing_upsert',
                                            'reunion_crear', 'nota_crear', 'asociacion_crear');
CREATE TYPE objeto_hubspot         AS ENUM ('contact', 'deal', 'listing', 'meeting', 'note', 'owner');
CREATE TYPE entidad_mapeable       AS ENUM ('contacto', 'lead', 'propiedad', 'visita', 'asesor');
CREATE TYPE metodo_auth_hubspot    AS ENUM ('private_app_token', 'service_key', 'app_projects');
CREATE TYPE regla_asignacion       AS ENUM ('asesor_fijo', 'por_zona', 'por_operacion', 'rotacion');
CREATE TYPE actor_tipo             AS ENUM ('usuario', 'sistema', 'integracion');
CREATE TYPE estado_correo          AS ENUM ('en_cola', 'enviado', 'rebotado', 'error');
CREATE TYPE formato_exportacion    AS ENUM ('csv', 'xlsx', 'json');
CREATE TYPE estado_exportacion     AS ENUM ('en_cola', 'procesando', 'lista', 'error', 'expirada');
CREATE TYPE tipo_derecho_arco      AS ENUM ('acceso', 'rectificacion', 'cancelacion', 'oposicion',
                                            'revocacion_consentimiento', 'limitacion_uso');
CREATE TYPE estado_arco            AS ENUM ('recibida', 'en_proceso', 'respondida', 'improcedente');

-- -------------------------------------------------------------------------------------
-- Función común: marca de actualización
-- -------------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION fn_set_actualizado_en() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  NEW.actualizado_en := now();
  RETURN NEW;
END;
$$;

-- =====================================================================================
-- 1. Catálogo base: idiomas, países y zonas
-- =====================================================================================

-- @ent 01 | Idioma | catalogo | Idiomas del portal (español + 2 adicionales, P-06); habilita traducciones por FK | Es el catálogo de idiomas: no se traduce
CREATE TABLE idioma (
  codigo             varchar(5)   PRIMARY KEY,                       -- BCP 47 corto: es, en, fr
  nombre_nativo      varchar(40)  NOT NULL,                          -- Nombre del idioma en su propia lengua (selector)
  activo             boolean      NOT NULL DEFAULT false,            -- Visible en el portal
  predeterminado     boolean      NOT NULL DEFAULT false,            -- Idioma por defecto y de respaldo (es)
  orden              smallint     NOT NULL DEFAULT 0,                -- Orden en el selector
  CONSTRAINT ck_idioma_codigo CHECK (codigo ~ '^[a-z]{2}(-[A-Z]{2})?$')
);
CREATE UNIQUE INDEX ux_idioma_predeterminado ON idioma (predeterminado) WHERE predeterminado;

-- @ent 02 | País | catalogo | Países donde opera el catálogo (RD al inicio, México después; MX-RF-M01-011) | Nombre en pais_traduccion
CREATE TABLE pais (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo_iso         char(2)      NOT NULL UNIQUE,                   -- ISO 3166-1 alfa-2 (DO, MX)
  moneda_predeterminada moneda_codigo NOT NULL,                      -- Moneda sugerida al crear inmuebles (MX-PEN-003)
  zona_horaria       varchar(40)  NOT NULL,                          -- IANA, p. ej. America/Santo_Domingo
  centro_lat         numeric(9,6) NOT NULL,                          -- Centro del mapa al filtrar por país
  centro_lng         numeric(9,6) NOT NULL,
  zoom_inicial       smallint     NOT NULL DEFAULT 9,
  activo             boolean      NOT NULL DEFAULT true,
  orden              smallint     NOT NULL DEFAULT 0,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_pais_lat CHECK (centro_lat BETWEEN -90 AND 90),
  CONSTRAINT ck_pais_lng CHECK (centro_lng BETWEEN -180 AND 180)
);

-- @ent 03 | Traducción de país | catalogo | Nombre del país por idioma | Patrón de tabla de traducción (MX-ADR-004)
CREATE TABLE pais_traduccion (
  pais_id            uuid         NOT NULL REFERENCES pais (id) ON DELETE CASCADE,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  nombre             varchar(80)  NOT NULL,
  PRIMARY KEY (pais_id, idioma)
);

-- @ent 04 | Zona | catalogo | Jerarquía región > ciudad > zona dentro de un país (P-05 «zonas y países»; filtro por zona P-01) | Nombre y descripción en zona_traduccion
CREATE TABLE zona (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  pais_id            uuid         NOT NULL REFERENCES pais (id),
  zona_padre_id      uuid         REFERENCES zona (id),              -- Nulo en el primer nivel
  tipo               tipo_zona    NOT NULL,
  slug               varchar(80)  NOT NULL,                          -- Neutro al idioma; se usa en la URL de búsqueda (?zona=)
  centro_lat         numeric(9,6) NOT NULL,
  centro_lng         numeric(9,6) NOT NULL,
  zoom_inicial       smallint     NOT NULL DEFAULT 13,
  bbox_sur           numeric(9,6),                                   -- Caja envolvente opcional para encuadrar el mapa
  bbox_oeste         numeric(9,6),
  bbox_norte         numeric(9,6),
  bbox_este          numeric(9,6),
  activo             boolean      NOT NULL DEFAULT true,
  orden              smallint     NOT NULL DEFAULT 0,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz,                                    -- Borrado lógico
  CONSTRAINT uq_zona_slug UNIQUE (pais_id, slug),
  CONSTRAINT ck_zona_no_autopadre CHECK (zona_padre_id IS NULL OR zona_padre_id <> id),
  CONSTRAINT ck_zona_bbox CHECK ((bbox_sur IS NULL AND bbox_norte IS NULL AND bbox_oeste IS NULL AND bbox_este IS NULL)
                                 OR (bbox_sur < bbox_norte AND bbox_oeste < bbox_este))
);
CREATE INDEX ix_zona_padre ON zona (zona_padre_id);

-- @ent 05 | Traducción de zona | catalogo | Nombre y descripción de la zona por idioma | Índice trigram para el combobox de zonas
CREATE TABLE zona_traduccion (
  zona_id            uuid         NOT NULL REFERENCES zona (id) ON DELETE CASCADE,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  nombre             varchar(120) NOT NULL,
  descripcion        text,
  PRIMARY KEY (zona_id, idioma)
);
CREATE INDEX ix_zona_traduccion_trgm ON zona_traduccion USING gin (nombre gin_trgm_ops);

-- =====================================================================================
-- 2. Identidad y acceso
-- =====================================================================================

-- @ent 06 | Usuario | identidad | Cuenta de acceso: personal interno, propietarios externos y, si se confirma MX-PEN-017, interesados | No aplica
CREATE TABLE usuario (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo               tipo_usuario NOT NULL,
  email              citext       NOT NULL UNIQUE,
  email_verificado_en timestamptz,
  nombre_mostrar     varchar(120) NOT NULL,
  telefono_e164      varchar(16),                                    -- +código país; validado en servidor
  idioma_preferido   varchar(5)   NOT NULL DEFAULT 'es' REFERENCES idioma (codigo),
  hash_contrasena    text,                                           -- Argon2id; nulo mientras la invitación no se acepta
  totp_secreto_cifrado bytea,                                        -- 2FA: cifrado AES-256-GCM con clave fuera de la BD
  totp_activo        boolean      NOT NULL DEFAULT false,
  estado             estado_usuario NOT NULL DEFAULT 'invitado',
  intentos_fallidos  smallint     NOT NULL DEFAULT 0,
  bloqueado_hasta    timestamptz,
  ultimo_acceso_en   timestamptz,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz,
  CONSTRAINT ck_usuario_tel CHECK (telefono_e164 IS NULL OR telefono_e164 ~ '^\+[1-9][0-9]{6,14}$'),
  CONSTRAINT ck_usuario_2fa CHECK (NOT totp_activo OR totp_secreto_cifrado IS NOT NULL)
);

-- @ent 07 | Rol | identidad | Catálogo de roles del backoffice y del panel externo (MX-RF-M03-007; MX-CONF-003) | No aplica
CREATE TABLE rol (
  codigo             varchar(40)  PRIMARY KEY,                       -- admin, editor, asesor, soporte_viltrum, propietario, interesado
  nombre             varchar(80)  NOT NULL,
  descripcion        text,
  es_sistema         boolean      NOT NULL DEFAULT true              -- Los roles de sistema no se borran
);

-- @ent 08 | Rol de usuario | identidad | Asignación N:M de roles a usuarios | No aplica
CREATE TABLE usuario_rol (
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  rol_codigo         varchar(40)  NOT NULL REFERENCES rol (codigo),
  asignado_por       uuid         REFERENCES usuario (id),
  asignado_en        timestamptz  NOT NULL DEFAULT now(),
  PRIMARY KEY (usuario_id, rol_codigo)
);

-- @ent 09 | Sesión | identidad | Sesiones de servidor (cookie HttpOnly) con revocación | No aplica
CREATE TABLE sesion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  token_hash         char(64)     NOT NULL UNIQUE,                   -- SHA-256 del token; el token en claro solo vive en la cookie
  creada_en          timestamptz  NOT NULL DEFAULT now(),
  expira_en          timestamptz  NOT NULL,
  ultimo_uso_en      timestamptz,
  ip                 inet,
  user_agent         text,
  revocada_en        timestamptz
);
CREATE INDEX ix_sesion_usuario ON sesion (usuario_id) WHERE revocada_en IS NULL;

-- @ent 10 | Token de un uso | identidad | Verificación de correo, restablecimiento de contraseña e invitaciones | No aplica
CREATE TABLE token_un_uso (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  proposito          proposito_token NOT NULL,
  token_hash         char(64)     NOT NULL UNIQUE,
  expira_en          timestamptz  NOT NULL,
  usado_en           timestamptz,
  creado_en          timestamptz  NOT NULL DEFAULT now()
);

-- @ent 11 | Asesor | identidad | Asesor o broker interno: destino de WhatsApp y de la asignación en HubSpot (H·6) | No aplica
CREATE TABLE asesor (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         UNIQUE REFERENCES usuario (id),    -- Opcional: un asesor puede no entrar al backoffice
  nombre_publico     varchar(120) NOT NULL,                          -- Como se muestra en la ficha (si se decide mostrarlo)
  whatsapp_e164      varchar(16),                                    -- Número comercial; nulo = se usa el general del sitio
  hubspot_owner_id   varchar(32)  UNIQUE,                            -- Owner de HubSpot (lectura de owners, scope crm.objects.owners.read)
  activo             boolean      NOT NULL DEFAULT true,
  recibe_asignaciones boolean     NOT NULL DEFAULT true,
  peso_rotacion      smallint     NOT NULL DEFAULT 1,                -- Para la regla de rotación (MX-PEN-024)
  ultimo_asignado_en timestamptz,                                    -- Para la rotación ponderada
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz,
  CONSTRAINT ck_asesor_wa CHECK (whatsapp_e164 IS NULL OR whatsapp_e164 ~ '^\+[1-9][0-9]{6,14}$'),
  CONSTRAINT ck_asesor_peso CHECK (peso_rotacion BETWEEN 0 AND 10)
);

-- @ent 12 | Zona de asesor | identidad | Zonas que cubre cada asesor (regla «por zona», si se elige) | No aplica
CREATE TABLE asesor_zona (
  asesor_id          uuid         NOT NULL REFERENCES asesor (id) ON DELETE CASCADE,
  zona_id            uuid         NOT NULL REFERENCES zona (id) ON DELETE CASCADE,
  PRIMARY KEY (asesor_id, zona_id)
);

-- @ent 13 | Propietario externo | identidad | Perfil de dueño, broker externo o empresa que solicita publicar (P-07) | No aplica
CREATE TABLE propietario (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         NOT NULL UNIQUE REFERENCES usuario (id),
  tipo_persona       tipo_persona_prop NOT NULL,
  razon_social       varchar(160),                                   -- Solo empresas o brokers
  telefono_e164      varchar(16),
  idioma             varchar(5)   NOT NULL DEFAULT 'es' REFERENCES idioma (codigo),  -- Idioma de los avisos
  estado_verificacion estado_verificacion NOT NULL DEFAULT 'pendiente',
  verificado_por     uuid         REFERENCES usuario (id),
  verificado_en      timestamptz,
  notas_internas     text,                                           -- Nunca visible para el propietario
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz,
  CONSTRAINT ck_prop_tel CHECK (telefono_e164 IS NULL OR telefono_e164 ~ '^\+[1-9][0-9]{6,14}$'),
  CONSTRAINT ck_prop_razon CHECK (tipo_persona = 'dueno_particular' OR razon_social IS NOT NULL)
);

-- =====================================================================================
-- 3. Inmuebles y contenido
-- =====================================================================================

-- @ent 14 | Propiedad | catalogo | Inmueble terminado en venta o renta a largo plazo (P-01, P-02, P-05; MX-RN-001) | Textos en propiedad_traduccion
CREATE TABLE propiedad (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo             varchar(20)  NOT NULL UNIQUE,                   -- Código visible (p. ej. MI-0001): WhatsApp, HubSpot, soporte
  origen             origen_propiedad NOT NULL DEFAULT 'inmobiliaria',
  propietario_id     uuid         REFERENCES propietario (id),       -- Obligatorio si el origen es propietario_externo
  asesor_id          uuid         REFERENCES asesor (id),            -- Asesor responsable (WhatsApp, asignación)
  operacion          operacion_tipo NOT NULL,
  tipo_inmueble      tipo_inmueble NOT NULL,
  estado_publicacion estado_publicacion NOT NULL DEFAULT 'borrador',
  estado_disponibilidad estado_disponibilidad NOT NULL DEFAULT 'disponible',
  no_disponible_hasta date,                                          -- «No disponible hasta» (P-05; MX-RF-M01-005)
  pais_id            uuid         NOT NULL REFERENCES pais (id),
  zona_id            uuid         REFERENCES zona (id),
  direccion          text,                                           -- Interna; en público solo zona si la precisión es aproximada
  codigo_postal      varchar(10),
  lat                numeric(9,6),
  lng                numeric(9,6),
  precision_ubicacion precision_ubicacion NOT NULL DEFAULT 'aproximada',  -- MX-PEN-035
  precio             numeric(14,2),
  moneda             moneda_codigo NOT NULL DEFAULT 'USD',           -- MX-PEN-003
  periodo_precio     periodo_precio NOT NULL,                        -- mensual en renta, total en venta
  mostrar_precio     boolean      NOT NULL DEFAULT true,             -- false = «Precio a consultar»
  cuota_mantenimiento numeric(12,2),                                 -- Cuota de mantenimiento o HOA, si aplica
  deposito_meses     numeric(3,1),                                   -- Solo renta (condiciones)
  plazo_minimo_meses smallint,                                       -- Solo renta: 6, 12 o 24 (MX-RN-001)
  recamaras          smallint,
  banos              numeric(3,1),                                   -- Admite medios baños (2.5)
  estacionamientos   smallint,
  m2_construidos     numeric(10,2),
  m2_terreno         numeric(10,2),
  piso               smallint,
  anio_construccion  smallint,
  amueblado          nivel_amueblado,
  admite_mascotas    boolean,                                        -- Filtro de mascotas (P-01)
  video_youtube_id   varchar(11),                                    -- Solo YouTube (MX-RN-004)
  tour_360_url       text,                                           -- Recorrido 360 del cliente (cortesía, P-02)
  destacado          boolean      NOT NULL DEFAULT false,            -- Aparece en el inicio
  publicada_en       timestamptz,
  despublicada_en    timestamptz,
  version            integer      NOT NULL DEFAULT 1,                -- Bloqueo optimista en el editor
  creado_por         uuid         REFERENCES usuario (id),
  actualizado_por    uuid         REFERENCES usuario (id),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz,                                    -- Borrado lógico: nunca se borra el historial (P-07)
  CONSTRAINT ck_prop_codigo CHECK (codigo ~ '^[A-Z0-9-]{3,20}$'),
  CONSTRAINT ck_prop_origen CHECK (origen <> 'propietario_externo' OR propietario_id IS NOT NULL),
  CONSTRAINT ck_prop_lat CHECK (lat IS NULL OR lat BETWEEN -90 AND 90),
  CONSTRAINT ck_prop_lng CHECK (lng IS NULL OR lng BETWEEN -180 AND 180),
  CONSTRAINT ck_prop_precio CHECK (precio IS NULL OR precio >= 0),
  CONSTRAINT ck_prop_periodo CHECK ((operacion = 'renta' AND periodo_precio = 'mensual')
                                    OR (operacion = 'venta' AND periodo_precio = 'total')),
  CONSTRAINT ck_prop_plazo CHECK (plazo_minimo_meses IS NULL OR (operacion = 'renta' AND plazo_minimo_meses BETWEEN 1 AND 120)),
  CONSTRAINT ck_prop_deposito CHECK (deposito_meses IS NULL OR (operacion = 'renta' AND deposito_meses BETWEEN 0 AND 12)),
  CONSTRAINT ck_prop_estado_venta CHECK (NOT (operacion = 'venta' AND estado_disponibilidad = 'rentada')),
  CONSTRAINT ck_prop_estado_renta CHECK (NOT (operacion = 'renta' AND estado_disponibilidad = 'vendida')),
  CONSTRAINT ck_prop_hasta CHECK (no_disponible_hasta IS NULL OR estado_disponibilidad IN ('pausada', 'reservada', 'rentada')),
  CONSTRAINT ck_prop_youtube CHECK (video_youtube_id IS NULL OR video_youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  CONSTRAINT ck_prop_tour CHECK (tour_360_url IS NULL OR tour_360_url ~ '^https://'),
  CONSTRAINT ck_prop_cifras CHECK ((recamaras IS NULL OR recamaras BETWEEN 0 AND 50)
                                   AND (banos IS NULL OR banos BETWEEN 0 AND 50)
                                   AND (m2_construidos IS NULL OR m2_construidos > 0)),
  -- MX-RN-003: no se publica sin la información obligatoria (la lista final es MX-PEN-031)
  CONSTRAINT ck_prop_publicable CHECK (estado_publicacion <> 'publicada' OR (
      precio IS NOT NULL AND recamaras IS NOT NULL AND banos IS NOT NULL AND m2_construidos IS NOT NULL
      AND zona_id IS NOT NULL AND lat IS NOT NULL AND lng IS NOT NULL AND publicada_en IS NOT NULL))
);
-- Búsqueda pública: solo publicadas y no borradas (índices parciales)
CREATE INDEX ix_prop_busqueda ON propiedad (operacion, zona_id, precio)
  WHERE estado_publicacion = 'publicada' AND eliminado_en IS NULL;
CREATE INDEX ix_prop_bbox ON propiedad (lat, lng)
  WHERE estado_publicacion = 'publicada' AND eliminado_en IS NULL;
CREATE INDEX ix_prop_filtros ON propiedad (tipo_inmueble, recamaras, m2_construidos, admite_mascotas)
  WHERE estado_publicacion = 'publicada' AND eliminado_en IS NULL;
CREATE INDEX ix_prop_propietario ON propiedad (propietario_id);
CREATE INDEX ix_prop_asesor ON propiedad (asesor_id);
CREATE INDEX ix_prop_hasta ON propiedad (no_disponible_hasta) WHERE no_disponible_hasta IS NOT NULL;

-- @ent 15 | Traducción de propiedad | catalogo | Título, slug, descripción, condiciones y SEO por idioma (P-06, P-08) | Una fila por idioma; slug único por idioma
CREATE TABLE propiedad_traduccion (
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  titulo             varchar(140) NOT NULL,
  slug               varchar(160) NOT NULL,                          -- /{idioma}/propiedad/{slug}
  descripcion        text,
  condiciones        text,                                           -- Condiciones de renta o venta (P-02)
  meta_titulo        varchar(70),
  meta_descripcion   varchar(170),
  revisada           boolean      NOT NULL DEFAULT false,            -- Marcada como revisada por el editor (traducción de terceros)
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  PRIMARY KEY (propiedad_id, idioma),
  CONSTRAINT uq_prop_slug UNIQUE (idioma, slug),
  CONSTRAINT ck_prop_slug CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

-- @ent 16 | Amenidad | catalogo | Catálogo de amenidades con icono (P-02) | Nombre en amenidad_traduccion
CREATE TABLE amenidad (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  clave              varchar(60)  NOT NULL UNIQUE,                   -- piscina, gimnasio, seguridad_24h
  categoria          categoria_amenidad NOT NULL,
  icono              varchar(60)  NOT NULL,                          -- Nombre del icono Lucide
  activo             boolean      NOT NULL DEFAULT true,
  orden              smallint     NOT NULL DEFAULT 0,
  filtrable          boolean      NOT NULL DEFAULT false             -- Reservado; filtros extra se cotizan (COT v1.4 §04)
);

-- @ent 17 | Traducción de amenidad | catalogo | Nombre de la amenidad por idioma | Patrón de tabla de traducción
CREATE TABLE amenidad_traduccion (
  amenidad_id        uuid         NOT NULL REFERENCES amenidad (id) ON DELETE CASCADE,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  nombre             varchar(80)  NOT NULL,
  PRIMARY KEY (amenidad_id, idioma)
);

-- @ent 18 | Amenidad de propiedad | catalogo | Relación N:M propiedad–amenidad | No aplica
CREATE TABLE propiedad_amenidad (
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  amenidad_id        uuid         NOT NULL REFERENCES amenidad (id),
  PRIMARY KEY (propiedad_id, amenidad_id)
);

-- @ent 19 | Medio | catalogo | Foto o plano almacenado en el servidor con variantes optimizadas (P-05 «medios») | Texto alternativo en medio_traduccion
CREATE TABLE medio (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo               tipo_medio   NOT NULL DEFAULT 'foto',
  estado             estado_medio NOT NULL DEFAULT 'procesando',
  almacenamiento_clave text       NOT NULL UNIQUE,                   -- Ruta del original en el volumen público
  nombre_original    varchar(255) NOT NULL,
  mime               varchar(40)  NOT NULL,
  bytes              bigint       NOT NULL,
  ancho              integer,
  alto               integer,
  sha256             char(64)     NOT NULL,                          -- Detecta duplicados
  variantes          jsonb        NOT NULL DEFAULT '[]'::jsonb,      -- [{ancho, formato, clave}] AVIF/WebP/JPEG
  color_dominante    char(7),                                        -- Marcador de posición mientras carga (#RRGGBB)
  subido_por         uuid         REFERENCES usuario (id),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz,
  CONSTRAINT ck_medio_mime CHECK (mime IN ('image/jpeg', 'image/png', 'image/webp', 'image/avif')),
  CONSTRAINT ck_medio_bytes CHECK (bytes > 0 AND bytes <= 26214400)  -- 25 MB por archivo (SUPUESTO)
);
CREATE INDEX ix_medio_sha ON medio (sha256);

-- @ent 20 | Traducción de medio | catalogo | Texto alternativo y leyenda por idioma (accesibilidad) | Patrón de tabla de traducción
CREATE TABLE medio_traduccion (
  medio_id           uuid         NOT NULL REFERENCES medio (id) ON DELETE CASCADE,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  texto_alternativo  varchar(200) NOT NULL,
  leyenda            varchar(200),
  PRIMARY KEY (medio_id, idioma)
);

-- @ent 21 | Medio de propiedad | catalogo | Galería ordenada de la propiedad con portada única | No aplica
CREATE TABLE propiedad_medio (
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  medio_id           uuid         NOT NULL REFERENCES medio (id),
  orden              smallint     NOT NULL DEFAULT 0,
  es_portada         boolean      NOT NULL DEFAULT false,
  PRIMARY KEY (propiedad_id, medio_id)
);
CREATE UNIQUE INDEX ux_prop_medio_portada ON propiedad_medio (propiedad_id) WHERE es_portada;
CREATE INDEX ix_prop_medio_orden ON propiedad_medio (propiedad_id, orden);

-- @ent 22 | Periodo de ocupación | catalogo | Fechas de ocupación o reserva (P-05 disponibilidad con fecha; P-07 «fechas de ocupación») | No aplica
CREATE TABLE periodo_ocupacion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  estado             estado_ocupacion NOT NULL,
  desde              date         NOT NULL,
  hasta              date,                                           -- Nulo = sin fecha de fin conocida
  rango              daterange    GENERATED ALWAYS AS (daterange(desde, hasta, '[]')) STORED,
  nota               text,
  origen             origen_registro NOT NULL DEFAULT 'backoffice',
  registrado_por     uuid         REFERENCES usuario (id),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_ocup_fechas CHECK (hasta IS NULL OR hasta >= desde),
  CONSTRAINT ex_ocup_solape EXCLUDE USING gist (propiedad_id WITH =, rango WITH &&)
);

-- =====================================================================================
-- 4. Propietarios externos (P-07): solicitudes, documentos y mandatos
-- =====================================================================================

-- @ent 23 | Solicitud de publicación | propietarios | Alta, cambio, disponibilidad o retiro pedido por un propietario; nada se publica sin aprobación (P-07; MX-RN-002) | Los textos propuestos viajan en datos_propuestos por idioma
CREATE TABLE solicitud_publicacion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  folio              varchar(20)  NOT NULL UNIQUE,                   -- SOL-AAAA-NNNN
  propietario_id     uuid         NOT NULL REFERENCES propietario (id),
  propiedad_id       uuid         REFERENCES propiedad (id),         -- Nulo en un alta hasta su aprobación
  tipo               tipo_solicitud NOT NULL,
  estado             estado_solicitud NOT NULL DEFAULT 'borrador',
  datos_propuestos   jsonb        NOT NULL DEFAULT '{}'::jsonb,      -- Campos y traducciones propuestos (se validan con esquema)
  paso_actual        smallint     NOT NULL DEFAULT 1,                -- Paso del asistente (MX-SCR-028)
  enviada_en         timestamptz,
  revisada_por       uuid         REFERENCES usuario (id),
  revisada_en        timestamptz,
  motivo_rechazo     text,
  version            integer      NOT NULL DEFAULT 1,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_sol_propiedad CHECK (tipo = 'alta' OR propiedad_id IS NOT NULL),
  CONSTRAINT ck_sol_rechazo CHECK (estado <> 'rechazada' OR motivo_rechazo IS NOT NULL),
  CONSTRAINT ck_sol_enviada CHECK (estado IN ('borrador', 'cancelada') OR enviada_en IS NOT NULL)
);
CREATE INDEX ix_sol_bandeja ON solicitud_publicacion (estado, enviada_en) WHERE estado IN ('enviada', 'en_revision');
CREATE INDEX ix_sol_propietario ON solicitud_publicacion (propietario_id, creado_en DESC);

-- @ent 24 | Medio de solicitud | propietarios | Fotos subidas por el propietario dentro de una solicitud | No aplica
CREATE TABLE solicitud_medio (
  solicitud_id       uuid         NOT NULL REFERENCES solicitud_publicacion (id) ON DELETE CASCADE,
  medio_id           uuid         NOT NULL REFERENCES medio (id),
  orden              smallint     NOT NULL DEFAULT 0,
  PRIMARY KEY (solicitud_id, medio_id)
);

-- @ent 25 | Comentario de solicitud | propietarios | Historial: observaciones, respuestas, cambios de estado y notas internas | No aplica
CREATE TABLE solicitud_comentario (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  solicitud_id       uuid         NOT NULL REFERENCES solicitud_publicacion (id) ON DELETE CASCADE,
  autor_id           uuid         REFERENCES usuario (id),           -- Nulo si lo genera el sistema
  tipo               tipo_comentario NOT NULL,
  estado_anterior    estado_solicitud,
  estado_nuevo       estado_solicitud,
  mensaje            text,
  visible_propietario boolean     NOT NULL DEFAULT true,             -- false en notas internas
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_com_interna CHECK (tipo <> 'nota_interna' OR NOT visible_propietario)
);
CREATE INDEX ix_com_solicitud ON solicitud_comentario (solicitud_id, creado_en);

-- @ent 26 | Documento privado | propietarios | Identidad, título o mandato del propietario; nunca se muestra en el portal (COT v1.3 p. 03) | No aplica
CREATE TABLE documento_privado (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  propietario_id     uuid         NOT NULL REFERENCES propietario (id),
  solicitud_id       uuid         REFERENCES solicitud_publicacion (id),
  propiedad_id       uuid         REFERENCES propiedad (id),
  tipo               tipo_documento_priv NOT NULL,
  almacenamiento_clave text       NOT NULL UNIQUE,                   -- Volumen privado fuera de la raíz web
  nombre_original    varchar(255) NOT NULL,
  mime               varchar(60)  NOT NULL,
  bytes              bigint       NOT NULL,
  sha256             char(64)     NOT NULL,
  cifrado            boolean      NOT NULL DEFAULT true,             -- Cifrado en reposo a nivel de archivo
  estado_revision    estado_revision_doc NOT NULL DEFAULT 'pendiente',
  subido_por         uuid         REFERENCES usuario (id),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz,
  CONSTRAINT ck_doc_mime CHECK (mime IN ('application/pdf', 'image/jpeg', 'image/png')),
  CONSTRAINT ck_doc_bytes CHECK (bytes > 0 AND bytes <= 15728640)    -- 15 MB (SUPUESTO)
);
CREATE INDEX ix_doc_propietario ON documento_privado (propietario_id);
CREATE INDEX ix_doc_solicitud ON documento_privado (solicitud_id);

-- @ent 27 | Mandato | propietarios | Autorización del propietario con vigencia; al vencer despublica (Anexo I P-07) | No aplica
CREATE TABLE mandato (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id),
  propietario_id     uuid         NOT NULL REFERENCES propietario (id),
  inicio             date         NOT NULL,
  fin                date         NOT NULL,
  estado             estado_mandato NOT NULL DEFAULT 'vigente',
  documento_id       uuid         REFERENCES documento_privado (id),
  aviso_previo_enviado_en timestamptz,                               -- Aviso de «por vencer» (MX-PEN-011)
  terminado_motivo   text,
  creado_por         uuid         REFERENCES usuario (id),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_mandato_fechas CHECK (fin > inicio),
  CONSTRAINT ck_mandato_terminado CHECK (estado <> 'terminado' OR terminado_motivo IS NOT NULL)
);
CREATE UNIQUE INDEX ux_mandato_vigente ON mandato (propiedad_id) WHERE estado = 'vigente';
CREATE INDEX ix_mandato_fin ON mandato (fin) WHERE estado = 'vigente';

-- =====================================================================================
-- 5. Interesados, consentimiento y visitas
-- =====================================================================================

-- @ent 28 | Documento legal | privacidad | Versiones del aviso de privacidad, términos y política de cookies por idioma (LFPDPPP; MX-PEN-026) | Una fila por idioma y versión
CREATE TABLE documento_legal (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo               tipo_documento_legal NOT NULL,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  version            varchar(20)  NOT NULL,
  titulo             varchar(160) NOT NULL,
  contenido_md       text         NOT NULL,
  sha256             char(64)     NOT NULL,                          -- Prueba de qué texto aceptó el titular
  vigente_desde      timestamptz  NOT NULL,
  publicado_por      uuid         REFERENCES usuario (id),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT uq_doc_legal UNIQUE (tipo, idioma, version)
);

-- @ent 29 | Contacto | interesados | Persona interesada (deduplicada localmente por correo y teléfono, como en HubSpot H·2) | No aplica
CREATE TABLE contacto (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  email              citext,
  telefono_e164      varchar(16),
  nombre             varchar(80)  NOT NULL,
  apellidos          varchar(120),
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  pais_residencia    char(2),                                        -- ISO alfa-2, opcional
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  anonimizado_en     timestamptz,                                    -- Cancelación ARCO: se anonimiza, no se borra el lead
  CONSTRAINT ck_contacto_medio CHECK (anonimizado_en IS NOT NULL OR email IS NOT NULL OR telefono_e164 IS NOT NULL),
  CONSTRAINT ck_contacto_tel CHECK (telefono_e164 IS NULL OR telefono_e164 ~ '^\+[1-9][0-9]{6,14}$')
);
CREATE UNIQUE INDEX ux_contacto_email ON contacto (email) WHERE email IS NOT NULL AND anonimizado_en IS NULL;
CREATE INDEX ix_contacto_tel ON contacto (telefono_e164) WHERE telefono_e164 IS NOT NULL;

-- @ent 30 | Consentimiento | privacidad | Evidencia del consentimiento no premarcado: versión del aviso, finalidades, fecha (MX-RN-014) | No aplica
CREATE TABLE consentimiento (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  contacto_id        uuid         REFERENCES contacto (id),
  usuario_id         uuid         REFERENCES usuario (id),
  documento_legal_id uuid         NOT NULL REFERENCES documento_legal (id),
  finalidades        text[]       NOT NULL,                          -- p. ej. {atencion_solicitud, envio_crm, comunicaciones_comerciales}
  otorgado           boolean      NOT NULL,
  otorgado_en        timestamptz  NOT NULL DEFAULT now(),
  revocado_en        timestamptz,
  ip_hash            char(64),                                       -- SHA-256 con sal; no se guarda la IP en claro
  user_agent         text,
  url_origen         text,
  CONSTRAINT ck_consent_titular CHECK (contacto_id IS NOT NULL OR usuario_id IS NOT NULL),
  CONSTRAINT ck_consent_finalidades CHECK (cardinality(finalidades) > 0)
);
CREATE INDEX ix_consent_contacto ON consentimiento (contacto_id);

-- @ent 31 | Lead (interesado) | interesados | Cada solicitud de información, visita o contacto; se guarda antes de enviarse a HubSpot (MX-RN-010) | No aplica
CREATE TABLE lead (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  folio              varchar(20)  NOT NULL UNIQUE,                   -- LEAD-AAAA-NNNNN (se muestra al interesado)
  contacto_id        uuid         NOT NULL REFERENCES contacto (id),
  tipo               tipo_lead    NOT NULL,
  propiedad_id       uuid         REFERENCES propiedad (id),         -- Nulo en contacto general
  asesor_id          uuid         REFERENCES asesor (id),            -- Resultado de la regla de asignación (H·6)
  operacion          operacion_tipo,
  presupuesto_min    numeric(14,2),
  presupuesto_max    numeric(14,2),
  moneda             moneda_codigo,
  mensaje            text,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  pagina_origen      text         NOT NULL,                          -- URL de la ficha o página
  referrer           text,
  utm_source         varchar(120),
  utm_medium         varchar(120),
  utm_campaign       varchar(160),
  utm_term           varchar(160),
  utm_content        varchar(160),
  idempotency_key    uuid         NOT NULL UNIQUE,                   -- Generada en el cliente; un doble envío crea un solo lead (ESM v0.3)
  consentimiento_id  uuid         NOT NULL REFERENCES consentimiento (id),
  estado_sync        estado_sync  NOT NULL DEFAULT 'pending',        -- Resumen del estado hacia HubSpot
  es_spam            boolean      NOT NULL DEFAULT false,            -- Marcado por el antispam; no se sincroniza
  ip_hash            char(64),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_lead_presupuesto CHECK (presupuesto_min IS NULL OR presupuesto_max IS NULL OR presupuesto_min <= presupuesto_max),
  CONSTRAINT ck_lead_propiedad CHECK (tipo = 'contacto_general' OR propiedad_id IS NOT NULL)
);
CREATE INDEX ix_lead_creado ON lead (creado_en DESC);
CREATE INDEX ix_lead_sync ON lead (estado_sync) WHERE estado_sync IN ('pending', 'retry', 'failed');
CREATE INDEX ix_lead_propiedad ON lead (propiedad_id);
CREATE INDEX ix_lead_asesor ON lead (asesor_id);

-- @ent 32 | Visita | interesados | Solicitud de visita desde la ficha; se envía a HubSpot como reunión (H·5) | No aplica
CREATE TABLE visita (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id            uuid         NOT NULL UNIQUE REFERENCES lead (id),
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id),
  fecha_preferida    date         NOT NULL,
  franja             franja_horaria NOT NULL,
  fecha_alternativa  date,
  franja_alternativa franja_horaria,
  comentario         text,
  estado             estado_visita NOT NULL DEFAULT 'solicitada',    -- La gestión vive en HubSpot; aquí solo actualización manual opcional
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_visita_alt CHECK ((fecha_alternativa IS NULL) = (franja_alternativa IS NULL))
);
CREATE INDEX ix_visita_fecha ON visita (fecha_preferida);

-- @ent 33 | Favorito | interesados | Favoritos en servidor: SOLO si se confirman cuentas de interesado (MX-PEN-017); por defecto viven en el dispositivo | No aplica
CREATE TABLE favorito (
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  PRIMARY KEY (usuario_id, propiedad_id)
);

-- =====================================================================================
-- 6. Integración HubSpot (capa de integración, outbox y trazas) · H-01
-- =====================================================================================

-- @ent 34 | Configuración HubSpot | integracion | Conexión única a la cuenta del cliente: token cifrado, pipelines, etapas, mapeos y regla (H·1, H·6) | No aplica
CREATE TABLE integracion_hubspot (
  id                 smallint     PRIMARY KEY DEFAULT 1,
  portal_id          varchar(20),                                    -- Hub ID de la cuenta
  metodo_auth        metodo_auth_hubspot,                            -- MX-PEN-020 / MX-ADR-010
  token_cifrado      bytea,                                          -- AES-256-GCM; la clave vive en el gestor de secretos del servidor
  token_ultimos4     char(4),                                        -- Solo para mostrar en el panel
  token_rotado_en    timestamptz,
  token_rotar_antes  date,                                           -- Rotación cada 6 meses (guía de arranque §2.2; PRE v1.3)
  scopes             text[]       NOT NULL DEFAULT '{}',
  pipeline_renta_id  varchar(40),
  etapa_renta_inicial_id varchar(40),
  pipeline_venta_id  varchar(40),                                    -- Igual al de renta si hay un solo pipeline (MX-PEN-021)
  etapa_venta_inicial_id varchar(40),
  listings_habilitado boolean     NOT NULL DEFAULT false,            -- Si es false: la propiedad se anota en contacto y negocio (COT v1.3 H·4)
  mapeo_propiedades  jsonb        NOT NULL DEFAULT '{}'::jsonb,      -- Campo local -> nombre interno HubSpot (MX-PEN-023)
  regla_asignacion   regla_asignacion NOT NULL DEFAULT 'asesor_fijo',  -- MX-PEN-024
  asesor_predeterminado_id uuid   REFERENCES asesor (id),
  activo             boolean      NOT NULL DEFAULT false,            -- Interruptor: con false los eventos esperan en cola
  verificado_en      timestamptz,                                    -- Última prueba de conexión correcta
  actualizado_por    uuid         REFERENCES usuario (id),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_hs_singleton CHECK (id = 1),
  CONSTRAINT ck_hs_activo CHECK (NOT activo OR (token_cifrado IS NOT NULL AND portal_id IS NOT NULL
                                                AND pipeline_renta_id IS NOT NULL AND etapa_renta_inicial_id IS NOT NULL))
);

-- @ent 35 | Mapeo HubSpot | integracion | Relación entre registros locales y objetos de HubSpot (evita duplicados; ESM «mapeo perdido») | No aplica
CREATE TABLE hubspot_mapeo (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  entidad_local      entidad_mapeable NOT NULL,
  entidad_local_id   uuid         NOT NULL,
  objeto             objeto_hubspot NOT NULL,
  hubspot_id         varchar(32)  NOT NULL,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT uq_map_local UNIQUE (entidad_local, entidad_local_id, objeto),
  CONSTRAINT uq_map_remoto UNIQUE (objeto, hubspot_id)
);

-- @ent 36 | Evento de salida (outbox) | integracion | Cola transaccional de eventos hacia HubSpot con idempotencia, dependencias y reintentos (MX-RNF-005) | No aplica
CREATE TABLE outbox_evento (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),   -- event_id
  idempotency_key    varchar(120) NOT NULL UNIQUE,
  tipo               tipo_evento_sync NOT NULL,
  agregado_tipo      entidad_mapeable NOT NULL,
  agregado_id        uuid         NOT NULL,
  depende_de_id      uuid         REFERENCES outbox_evento (id),     -- p. ej. el negocio espera al contacto
  payload            jsonb        NOT NULL,                          -- Datos mínimos; sin documentos privados
  estado             estado_sync  NOT NULL DEFAULT 'pending',
  intentos           smallint     NOT NULL DEFAULT 0,
  max_intentos       smallint     NOT NULL DEFAULT 8,
  proximo_intento_en timestamptz  NOT NULL DEFAULT now(),
  bloqueado_hasta    timestamptz,                                    -- Lease del worker (FOR UPDATE SKIP LOCKED)
  ultimo_error_codigo varchar(40),
  ultimo_error_mensaje text,
  ignorado_motivo    text,
  reintento_manual_por uuid       REFERENCES usuario (id),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  completado_en      timestamptz,
  CONSTRAINT ck_outbox_intentos CHECK (intentos >= 0 AND intentos <= max_intentos),
  CONSTRAINT ck_outbox_ignorado CHECK (estado <> 'ignored' OR ignorado_motivo IS NOT NULL),
  CONSTRAINT ck_outbox_completado CHECK (estado <> 'success' OR completado_en IS NOT NULL)
);
CREATE INDEX ix_outbox_pendientes ON outbox_evento (proximo_intento_en) WHERE estado IN ('pending', 'retry');
CREATE INDEX ix_outbox_agregado ON outbox_evento (agregado_tipo, agregado_id);
CREATE INDEX ix_outbox_estado ON outbox_evento (estado, creado_en DESC);

-- @ent 37 | Intento de sincronización | integracion | Traza de cada llamada a HubSpot (estado HTTP, duración, error) para el panel | No aplica
CREATE TABLE sync_intento (
  id                 bigint       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  evento_id          uuid         NOT NULL REFERENCES outbox_evento (id) ON DELETE CASCADE,
  numero             smallint     NOT NULL,
  iniciado_en        timestamptz  NOT NULL DEFAULT now(),
  duracion_ms        integer,
  http_status        smallint,
  resultado          estado_sync  NOT NULL,
  error_mensaje      text,
  respuesta_resumen  jsonb,                                          -- Respuesta recortada y sin datos personales
  CONSTRAINT uq_intento UNIQUE (evento_id, numero)
);

-- =====================================================================================
-- 7. Operación: auditoría, avisos, correo, exportaciones, configuración, ARCO, SEO
-- =====================================================================================

-- @ent 38 | Auditoría | operacion | Registro de quién cambió qué y cuándo (COT v1.3 p. 03; P-07 historial) | No aplica
CREATE TABLE auditoria (
  id                 bigint       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ocurrido_en        timestamptz  NOT NULL DEFAULT now(),
  actor_tipo         actor_tipo   NOT NULL,
  actor_usuario_id   uuid         REFERENCES usuario (id),
  accion             varchar(40)  NOT NULL,                          -- crear, actualizar, publicar, aprobar, ver_documento, exportar…
  entidad            varchar(40)  NOT NULL,
  entidad_id         uuid,
  cambios            jsonb,                                          -- Diferencia antes/después (sin secretos)
  ip                 inet,
  user_agent         text,
  correlacion_id     uuid,                                           -- Une la acción con logs y eventos de outbox
  CONSTRAINT ck_aud_actor CHECK (actor_tipo <> 'usuario' OR actor_usuario_id IS NOT NULL)
);
CREATE INDEX ix_aud_entidad ON auditoria (entidad, entidad_id, ocurrido_en DESC);
CREATE INDEX ix_aud_actor ON auditoria (actor_usuario_id, ocurrido_en DESC);

-- @ent 39 | Notificación | operacion | Avisos dentro del panel (propietario y backoffice) | El texto se genera en el idioma del destinatario
CREATE TABLE notificacion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  tipo               varchar(60)  NOT NULL,                          -- solicitud_recibida, cambios_solicitados, mandato_por_vencer…
  titulo             varchar(160) NOT NULL,
  cuerpo             text,
  enlace             text,
  datos              jsonb        NOT NULL DEFAULT '{}'::jsonb,
  leida_en           timestamptz,
  creado_en          timestamptz  NOT NULL DEFAULT now()
);
CREATE INDEX ix_notif_usuario ON notificacion (usuario_id, creado_en DESC) WHERE leida_en IS NULL;

-- @ent 40 | Plantilla de correo | operacion | Correos transaccionales por clave e idioma (P-06 «correos») | Una fila por clave e idioma
CREATE TABLE plantilla_correo (
  clave              varchar(60)  NOT NULL,                          -- interes_confirmacion, visita_confirmacion, solicitud_recibida…
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  asunto             varchar(200) NOT NULL,
  cuerpo_md          text         NOT NULL,                          -- Markdown con variables {{folio}}, {{propiedad}}…
  variables          text[]       NOT NULL DEFAULT '{}',
  version            integer      NOT NULL DEFAULT 1,
  actualizado_por    uuid         REFERENCES usuario (id),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  PRIMARY KEY (clave, idioma)
);

-- @ent 41 | Envío de correo | operacion | Registro de cada correo enviado (estado, proveedor) | No aplica
CREATE TABLE correo_envio (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  plantilla_clave    varchar(60)  NOT NULL,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  destinatario       citext       NOT NULL,
  usuario_id         uuid         REFERENCES usuario (id),
  lead_id            uuid         REFERENCES lead (id),
  estado             estado_correo NOT NULL DEFAULT 'en_cola',
  proveedor_mensaje_id varchar(120),
  error              text,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  enviado_en         timestamptz,
  CONSTRAINT fk_correo_plantilla FOREIGN KEY (plantilla_clave, idioma) REFERENCES plantilla_correo (clave, idioma)
);
CREATE INDEX ix_correo_estado ON correo_envio (estado, creado_en DESC);

-- @ent 42 | Exportación | operacion | Exportaciones de datos del portal a CSV, Excel o JSON | No aplica
CREATE TABLE exportacion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  solicitada_por     uuid         NOT NULL REFERENCES usuario (id),
  entidades          text[]       NOT NULL,                          -- propiedades, zonas, solicitudes, leads, visitas…
  formato            formato_exportacion NOT NULL,
  filtros            jsonb        NOT NULL DEFAULT '{}'::jsonb,
  incluye_datos_personales boolean NOT NULL DEFAULT false,           -- Requiere rol admin y queda auditado
  estado             estado_exportacion NOT NULL DEFAULT 'en_cola',
  archivo_clave      text,                                           -- Volumen privado; descarga con URL firmada
  bytes              bigint,
  filas              integer,
  error              text,
  expira_en          timestamptz,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  completado_en      timestamptz,
  CONSTRAINT ck_export_entidades CHECK (cardinality(entidades) > 0)
);

-- @ent 43 | Configuración del sitio | operacion | Parámetros editables: WhatsApp general, datos de contacto, idiomas activos, GA4, modo de contacto | Valores traducibles como objeto {es, en, fr}
CREATE TABLE configuracion_sitio (
  clave              varchar(80)  PRIMARY KEY,
  valor              jsonb        NOT NULL,
  descripcion        text,
  es_secreto         boolean      NOT NULL DEFAULT false,            -- Los secretos no se guardan aquí: solo referencias
  actualizado_por    uuid         REFERENCES usuario (id),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_config_secreto CHECK (NOT es_secreto)
);

-- @ent 44 | Solicitud ARCO | privacidad | Registro de solicitudes de acceso, rectificación, cancelación u oposición (LFPDPPP) | No aplica
CREATE TABLE solicitud_arco (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  folio              varchar(20)  NOT NULL UNIQUE,
  tipo               tipo_derecho_arco NOT NULL,
  estado             estado_arco  NOT NULL DEFAULT 'recibida',
  email              citext       NOT NULL,
  nombre             varchar(160) NOT NULL,
  descripcion        text         NOT NULL,
  idioma             varchar(5)   NOT NULL REFERENCES idioma (codigo),
  contacto_id        uuid         REFERENCES contacto (id),
  recibida_en        timestamptz  NOT NULL DEFAULT now(),
  vence_en           date,                                           -- Plazo legal: lo fija la validación legal (MX-PEN-026)
  respondida_en      timestamptz,
  atendida_por       uuid         REFERENCES usuario (id),
  respuesta          text,
  CONSTRAINT ck_arco_respuesta CHECK (estado NOT IN ('respondida', 'improcedente') OR respondida_en IS NOT NULL)
);

-- @ent 45 | Redirección | operacion | Redirecciones 301/410 cuando cambia un slug o se archiva una ficha (P-08) | No aplica
CREATE TABLE redireccion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  ruta_origen        text         NOT NULL UNIQUE,
  ruta_destino       text,
  codigo_http        smallint     NOT NULL DEFAULT 301,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_redir_codigo CHECK (codigo_http IN (301, 302, 410)),
  CONSTRAINT ck_redir_destino CHECK (codigo_http = 410 OR ruta_destino IS NOT NULL)
);

-- =====================================================================================
-- 7b. BLOQUE OC · Área de cliente y Concierge (módulo M07 propuesto, SUPUESTO)
-- Referencia visual del cliente (2-dic-2026) · fuera del Anexo I → requiere Orden de Cambio
-- (cambio de alcance) o confirmación. Las tablas existen en el modelo para
-- que el diseño sea coherente; su activación depende de MX-PEN-045 a MX-PEN-058. No altera las
-- tablas del alcance A1 (solo añade tablas que referencian a las existentes).
-- =====================================================================================
CREATE TYPE estado_conversacion    AS ENUM ('abierta', 'cerrada', 'archivada');
CREATE TYPE tipo_mensaje           AS ENUM ('texto', 'propiedad', 'adjunto', 'sistema');
CREATE TYPE tipo_distintivo        AS ENUM ('move_in_select', 'nuevo', 'destacado');
CREATE TYPE estado_verif_propiedad AS ENUM ('sin_verificar', 'en_proceso', 'verificada', 'vencida');
CREATE TYPE frecuencia_alerta      AS ENUM ('inmediata', 'diaria', 'semanal', 'sin_alerta');
CREATE TYPE tipo_documento_cliente AS ENUM ('identificacion', 'comprobante_ingresos', 'oferta', 'contrato', 'otro');
CREATE TYPE estado_journey         AS ENUM ('en_progreso', 'pausado', 'completado', 'cancelado');
CREATE TYPE tipo_evento_journey    AS ENUM ('propiedad_vista', 'propiedad_guardada', 'visita_agendada', 'mensaje', 'cambio_etapa', 'documento');

-- @ent 46 | Perfil de cliente | oc | OC: perfil del usuario de tipo interesado con país y moneda preferidos (M07) | No aplica
CREATE TABLE perfil_cliente (
  usuario_id         uuid         PRIMARY KEY REFERENCES usuario (id) ON DELETE CASCADE,
  contacto_id        uuid         UNIQUE REFERENCES contacto (id),   -- Vincula con el contacto de HubSpot si hubo leads previos
  moneda_preferida   moneda_codigo,
  pais_residencia    char(2),
  recibe_alertas     boolean      NOT NULL DEFAULT false,            -- Nunca premarcado
  concierge_id       uuid         REFERENCES asesor (id),            -- Concierge asignado
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now()
);

-- @ent 47 | Colección | oc | OC: lista nombrada de propiedades del cliente, compartible (MX-SCR-303/304) | Nombre libre del cliente, sin traducción
CREATE TABLE coleccion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  nombre             varchar(80)  NOT NULL,
  token_compartir    char(32)     UNIQUE,                            -- Enlace de solo lectura; nulo = privada
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT uq_coleccion_nombre UNIQUE (usuario_id, nombre)
);

-- @ent 48 | Propiedad en colección | oc | OC: relación N:M colección–propiedad | No aplica
CREATE TABLE coleccion_propiedad (
  coleccion_id       uuid         NOT NULL REFERENCES coleccion (id) ON DELETE CASCADE,
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  orden              smallint     NOT NULL DEFAULT 0,
  nota               varchar(240),
  agregada_en        timestamptz  NOT NULL DEFAULT now(),
  PRIMARY KEY (coleccion_id, propiedad_id)
);

-- @ent 49 | Búsqueda guardada | oc | OC: filtros guardados con alerta por correo (MX-SCR-305, MX-SCR-707) | No aplica
CREATE TABLE busqueda_guardada (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  nombre             varchar(80)  NOT NULL,
  filtros            jsonb        NOT NULL,                          -- Mismo esquema que los parámetros de la URL de búsqueda
  area_geojson       jsonb,                                          -- Área dibujada en el mapa (MX-PEN-055)
  frecuencia         frecuencia_alerta NOT NULL DEFAULT 'sin_alerta',
  ultima_alerta_en   timestamptz,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz
);
CREATE INDEX ix_busq_usuario ON busqueda_guardada (usuario_id) WHERE eliminado_en IS NULL;
CREATE INDEX ix_busq_alerta ON busqueda_guardada (frecuencia, ultima_alerta_en) WHERE frecuencia <> 'sin_alerta' AND eliminado_en IS NULL;

-- @ent 50 | Comparación | oc | OC: comparación persistida de 2 a 4 propiedades (MX-SCR-115) | No aplica
CREATE TABLE comparacion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  creado_en          timestamptz  NOT NULL DEFAULT now()
);

-- @ent 51 | Propiedad en comparación | oc | OC: propiedades de una comparación (máximo 4 por regla de la aplicación) | No aplica
CREATE TABLE comparacion_propiedad (
  comparacion_id     uuid         NOT NULL REFERENCES comparacion (id) ON DELETE CASCADE,
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  orden              smallint     NOT NULL DEFAULT 0,
  PRIMARY KEY (comparacion_id, propiedad_id),
  CONSTRAINT ck_comp_orden CHECK (orden BETWEEN 0 AND 3)
);

-- @ent 52 | Conversación | oc | OC: hilo entre un cliente y su Concierge, opcionalmente sobre una propiedad (MX-SCR-308/309) | No aplica
CREATE TABLE conversacion (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id         uuid         NOT NULL REFERENCES usuario (id),
  asesor_id          uuid         NOT NULL REFERENCES asesor (id),
  propiedad_id       uuid         REFERENCES propiedad (id),
  estado             estado_conversacion NOT NULL DEFAULT 'abierta',
  ultimo_mensaje_en  timestamptz,
  creado_en          timestamptz  NOT NULL DEFAULT now()
);
CREATE INDEX ix_conv_cliente ON conversacion (cliente_id, ultimo_mensaje_en DESC);
CREATE INDEX ix_conv_asesor ON conversacion (asesor_id, ultimo_mensaje_en DESC);

-- @ent 53 | Mensaje | oc | OC: mensaje de una conversación; puede embeber una tarjeta de propiedad | No aplica
CREATE TABLE mensaje (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  conversacion_id    uuid         NOT NULL REFERENCES conversacion (id) ON DELETE CASCADE,
  autor_id           uuid         REFERENCES usuario (id),           -- Nulo en mensajes de sistema
  tipo               tipo_mensaje NOT NULL DEFAULT 'texto',
  cuerpo             text,
  propiedad_id       uuid         REFERENCES propiedad (id),         -- Tarjeta embebida
  adjunto_clave      text,                                           -- Volumen privado
  leido_en           timestamptz,
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_msg_contenido CHECK (cuerpo IS NOT NULL OR propiedad_id IS NOT NULL OR adjunto_clave IS NOT NULL),
  CONSTRAINT ck_msg_tipo CHECK (tipo <> 'propiedad' OR propiedad_id IS NOT NULL)
);
CREATE INDEX ix_msg_conv ON mensaje (conversacion_id, creado_en);

-- @ent 54 | Etapa de journey | oc | OC: catálogo de las 7 etapas de Mi Journey (Búsqueda … MOVE IN Care) | Nombre en journey_etapa.nombre_i18n (jsonb {es,en,fr})
CREATE TABLE journey_etapa (
  codigo             varchar(30)  PRIMARY KEY,
  orden              smallint     NOT NULL UNIQUE,
  nombre_i18n        jsonb        NOT NULL,
  aplica_a           operacion_tipo,                                 -- Nulo = venta y renta (MX-PEN-050)
  CONSTRAINT ck_jetapa_orden CHECK (orden BETWEEN 1 AND 20)
);

-- @ent 55 | Journey | oc | OC: recorrido de un cliente, opcionalmente ligado a una propiedad | No aplica
CREATE TABLE journey (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  cliente_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  propiedad_id       uuid         REFERENCES propiedad (id),
  etapa_codigo       varchar(30)  NOT NULL REFERENCES journey_etapa (codigo),
  estado             estado_journey NOT NULL DEFAULT 'en_progreso',
  siguiente_paso     varchar(160),
  iniciado_en        timestamptz  NOT NULL DEFAULT now(),
  actualizado_en     timestamptz  NOT NULL DEFAULT now()
);
CREATE INDEX ix_journey_cliente ON journey (cliente_id, actualizado_en DESC);

-- @ent 56 | Evento de journey | oc | OC: actividad reciente en línea de tiempo | No aplica
CREATE TABLE journey_evento (
  id                 bigint       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  journey_id         uuid         NOT NULL REFERENCES journey (id) ON DELETE CASCADE,
  tipo               tipo_evento_journey NOT NULL,
  propiedad_id       uuid         REFERENCES propiedad (id),
  detalle            text,
  ocurrido_en        timestamptz  NOT NULL DEFAULT now()
);
CREATE INDEX ix_jevento ON journey_evento (journey_id, ocurrido_en DESC);

-- @ent 57 | Verificación de propiedad | oc | OC: estado de verificación y checklist (check rojo de la ficha; MX-SCR-127/629) | No aplica
CREATE TABLE verificacion_propiedad (
  propiedad_id       uuid         PRIMARY KEY REFERENCES propiedad (id) ON DELETE CASCADE,
  estado             estado_verif_propiedad NOT NULL DEFAULT 'sin_verificar',
  checklist          jsonb        NOT NULL DEFAULT '{}'::jsonb,
  verificada_por     uuid         REFERENCES usuario (id),
  verificada_en      timestamptz,
  vigente_hasta      date,
  CONSTRAINT ck_verif_fecha CHECK (estado <> 'verificada' OR verificada_en IS NOT NULL)
);

-- @ent 58 | Factor de score | oc | OC: catálogo de los 10 factores del MOVE IN SCORE con peso | Nombre en nombre_i18n
CREATE TABLE score_factor (
  clave              varchar(40)  PRIMARY KEY,
  nombre_i18n        jsonb        NOT NULL,
  peso               numeric(5,2) NOT NULL,
  orden              smallint     NOT NULL,
  activo             boolean      NOT NULL DEFAULT true,
  CONSTRAINT ck_factor_peso CHECK (peso > 0 AND peso <= 100)
);

-- @ent 59 | Score de propiedad | oc | OC: puntaje 0–100 calculado con su desglose por factor | No aplica
CREATE TABLE propiedad_score (
  propiedad_id       uuid         PRIMARY KEY REFERENCES propiedad (id) ON DELETE CASCADE,
  puntaje            smallint     NOT NULL,
  desglose           jsonb        NOT NULL DEFAULT '{}'::jsonb,      -- {factor_clave: puntaje}
  calculado_en       timestamptz  NOT NULL DEFAULT now(),
  CONSTRAINT ck_score_rango CHECK (puntaje BETWEEN 0 AND 100)
);

-- @ent 60 | Distintivo de propiedad | oc | OC: MOVE IN SELECT, NUEVO o destacado con vigencia | No aplica
CREATE TABLE distintivo_propiedad (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  tipo               tipo_distintivo NOT NULL,
  desde              date         NOT NULL DEFAULT current_date,
  hasta              date,
  asignado_por       uuid         REFERENCES usuario (id),
  CONSTRAINT ck_dist_fechas CHECK (hasta IS NULL OR hasta >= desde)
);
CREATE INDEX ix_dist_propiedad ON distintivo_propiedad (propiedad_id, tipo);

-- @ent 61 | Moneda por país | oc | OC: monedas habilitadas por país con una principal (MX-SCR-608; MX-PEN-056) | No aplica
CREATE TABLE pais_moneda (
  pais_id            uuid         NOT NULL REFERENCES pais (id) ON DELETE CASCADE,
  moneda             moneda_codigo NOT NULL,
  es_principal       boolean      NOT NULL DEFAULT false,
  PRIMARY KEY (pais_id, moneda)
);
CREATE UNIQUE INDEX ux_pais_moneda_principal ON pais_moneda (pais_id) WHERE es_principal;

-- @ent 62 | Tipo de cambio | oc | OC: tasa de referencia para mostrar importes en otra moneda (MX-PEN-057) | No aplica
CREATE TABLE tipo_cambio (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  moneda_origen      moneda_codigo NOT NULL,
  moneda_destino     moneda_codigo NOT NULL,
  tasa               numeric(18,8) NOT NULL,
  fuente             varchar(80)  NOT NULL,
  vigente_desde      timestamptz  NOT NULL,
  registrado_por     uuid         REFERENCES usuario (id),
  CONSTRAINT ck_tc_distintas CHECK (moneda_origen <> moneda_destino),
  CONSTRAINT ck_tc_tasa CHECK (tasa > 0),
  CONSTRAINT uq_tc UNIQUE (moneda_origen, moneda_destino, vigente_desde)
);

-- @ent 63 | Precio alterno | oc | OC: precio capturado en una segunda moneda para el mismo inmueble (MX-PEN-057) | No aplica
CREATE TABLE precio_alterno (
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  moneda             moneda_codigo NOT NULL,
  precio             numeric(14,2) NOT NULL,
  PRIMARY KEY (propiedad_id, moneda),
  CONSTRAINT ck_pa_precio CHECK (precio >= 0)
);

-- @ent 64 | Historial de precio | oc | OC: cambios de precio para «bajó de precio» y alertas (MX-PEN-058) | No aplica
CREATE TABLE historial_precio (
  id                 bigint       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  propiedad_id       uuid         NOT NULL REFERENCES propiedad (id) ON DELETE CASCADE,
  precio             numeric(14,2) NOT NULL,
  moneda             moneda_codigo NOT NULL,
  cambiado_en        timestamptz  NOT NULL DEFAULT now(),
  cambiado_por       uuid         REFERENCES usuario (id)
);
CREATE INDEX ix_hprecio ON historial_precio (propiedad_id, cambiado_en DESC);

-- @ent 65 | Documento de cliente | oc | OC: documentos que el cliente sube o recibe en su área (MX-SCR-310) | No aplica
CREATE TABLE documento_cliente (
  id                 uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id         uuid         NOT NULL REFERENCES usuario (id) ON DELETE CASCADE,
  journey_id         uuid         REFERENCES journey (id),
  tipo               tipo_documento_cliente NOT NULL,
  almacenamiento_clave text       NOT NULL UNIQUE,                   -- Volumen privado, cifrado
  nombre_original    varchar(255) NOT NULL,
  mime               varchar(60)  NOT NULL,
  bytes              bigint       NOT NULL,
  subido_por         uuid         REFERENCES usuario (id),
  creado_en          timestamptz  NOT NULL DEFAULT now(),
  eliminado_en       timestamptz,
  CONSTRAINT ck_doccli_bytes CHECK (bytes > 0 AND bytes <= 15728640)
);
CREATE INDEX ix_doccli_usuario ON documento_cliente (usuario_id);

-- =====================================================================================
-- 8. Disparadores de actualizado_en
-- =====================================================================================
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['pais', 'zona', 'usuario', 'asesor', 'propietario', 'propiedad',
                           'propiedad_traduccion', 'solicitud_publicacion', 'mandato', 'contacto',
                           'lead', 'visita', 'integracion_hubspot', 'hubspot_mapeo', 'outbox_evento',
                           'plantilla_correo', 'configuracion_sitio', 'perfil_cliente', 'coleccion',
                           'busqueda_guardada', 'journey']
  LOOP
    EXECUTE format('CREATE TRIGGER trg_%1$s_actualizado BEFORE UPDATE ON %1$I
                    FOR EACH ROW EXECUTE FUNCTION fn_set_actualizado_en()', t);
  END LOOP;
END;
$$;

-- =====================================================================================
-- 9. Vista pública de búsqueda (la API pública solo lee de aquí)
-- =====================================================================================
-- Regla de visibilidad (SUPUESTO, MX-PEN-005): publicadas, no borradas y en estado disponible,
-- reservada o rentada con fecha de regreso; vendida, pausada y pendiente_reconfirmar no aparecen en la búsqueda.
CREATE VIEW v_propiedad_publica AS
SELECT p.id, p.codigo, p.operacion, p.tipo_inmueble, p.estado_disponibilidad, p.no_disponible_hasta,
       p.pais_id, p.zona_id,
       CASE WHEN p.precision_ubicacion = 'exacta' THEN p.lat ELSE round(p.lat, 3) END AS lat,
       CASE WHEN p.precision_ubicacion = 'exacta' THEN p.lng ELSE round(p.lng, 3) END AS lng,
       p.precision_ubicacion,
       CASE WHEN p.mostrar_precio THEN p.precio END AS precio,
       p.moneda, p.periodo_precio, p.recamaras, p.banos, p.estacionamientos, p.m2_construidos,
       p.admite_mascotas, p.amueblado, p.destacado, p.publicada_en, p.asesor_id
FROM propiedad p
WHERE p.estado_publicacion = 'publicada'
  AND p.eliminado_en IS NULL
  AND (p.estado_disponibilidad IN ('disponible', 'reservada')
       OR (p.estado_disponibilidad = 'rentada' AND p.no_disponible_hasta IS NOT NULL));

-- =====================================================================================
-- 10. Semillas mínimas (sin datos personales)
-- =====================================================================================
INSERT INTO idioma (codigo, nombre_nativo, activo, predeterminado, orden) VALUES
  ('es', 'Español', true, true, 1),
  ('en', 'English', false, false, 2),   -- SUPUESTO: idiomas adicionales por confirmar (MX-PEN-002)
  ('fr', 'Français', false, false, 3);  -- SUPUESTO: recomendado en BPR-R03 n.º 27

INSERT INTO rol (codigo, nombre, descripcion) VALUES
  ('admin',           'Administrador de la inmobiliaria', 'Control total del backoffice, aprobaciones, usuarios e integración'),
  ('editor',          'Editor de contenido',              'Propiedades, medios, zonas, amenidades y traducciones'),
  ('asesor',          'Asesor o broker',                  'Consulta del catálogo, sus interesados y la disponibilidad de sus inmuebles'),
  ('soporte_viltrum', 'Soporte técnico Viltrum Tek',      'Acceso técnico individual y revocable'),
  ('propietario',     'Propietario externo',              'Panel limitado de solicitudes (P-07)'),
  ('interesado',      'Interesado registrado',            'Solo si se confirman cuentas de interesado (MX-PEN-017)');

INSERT INTO configuracion_sitio (clave, valor, descripcion) VALUES
  ('contacto.modo', '"whatsapp_y_formulario"', 'MX-CONF-002 / MX-PEN-015: whatsapp_y_formulario | formulario_primero'),
  ('busqueda.mostrar_rentadas_con_fecha', 'true', 'MX-PEN-005: muestra rentadas con «disponible desde»'),
  ('mandato.dias_aviso_previo', '30', 'MX-PEN-011: días de aviso antes del vencimiento (SUPUESTO)'),
  ('reconfirmacion.dias_plazo', '7', 'MX-PEN-007: plazo para reconfirmar tras fin de renta (SUPUESTO)');

-- Semillas del bloque OC (SUPUESTO; las 7 etapas salen de la referencia visual del cliente 4/5)
INSERT INTO journey_etapa (codigo, orden, nombre_i18n) VALUES
  ('busqueda',      1, '{"es":"Búsqueda","en":"Search"}'),
  ('visita',        2, '{"es":"Visita","en":"Visit"}'),
  ('decision',      3, '{"es":"Decisión","en":"Decision"}'),
  ('oferta',        4, '{"es":"Oferta","en":"Offer"}'),
  ('documentacion', 5, '{"es":"Documentación","en":"Documents"}'),
  ('closing',       6, '{"es":"Closing","en":"Closing"}'),
  ('move_in_care',  7, '{"es":"MOVE IN Care","en":"MOVE IN Care"}');

COMMIT;

-- =====================================================================================
-- 11. OPCIONAL · PostGIS (SUPUESTO MX-ADR-005). Se ejecuta solo si la extensión existe.
-- Añade una columna geography generada e índice GiST para consultas por radio o polígono.
-- Sin PostGIS, la búsqueda por caja del mapa usa ix_prop_bbox (lat, lng):
--   WHERE lat BETWEEN :sur AND :norte AND lng BETWEEN :oeste AND :este
-- =====================================================================================
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_available_extensions WHERE name = 'postgis') THEN
    CREATE EXTENSION IF NOT EXISTS postgis SCHEMA public;
    EXECUTE 'ALTER TABLE movein.propiedad ADD COLUMN IF NOT EXISTS geo geography(Point, 4326)
             GENERATED ALWAYS AS (CASE WHEN lat IS NOT NULL AND lng IS NOT NULL
                                       THEN ST_SetSRID(ST_MakePoint(lng::double precision, lat::double precision), 4326)::geography
                                  END) STORED';
    EXECUTE 'CREATE INDEX IF NOT EXISTS ix_prop_geo ON movein.propiedad USING gist (geo)';
  ELSE
    RAISE NOTICE 'PostGIS no disponible: se usa el índice B-tree (lat, lng).';
  END IF;
END;
$$;

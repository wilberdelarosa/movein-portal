from pathlib import Path
source = (Path(__file__).resolve().parents[2] / 'docs/diseno/MX-DIS-R01_DDL_v0.1.sql').read_text(encoding='utf-8')
start = source.index('BEGIN;')
end = source.index('-- 7b. BLOQUE OC')
# Suprimir la tabla de favoritos del modelo base: depende de cuentas de interesado aún no aprobadas.
fav_start = source.index('-- @ent 33 | Favorito')
fav_end = source.index('-- 6. Integración HubSpot', fav_start)
base = source[start:fav_start] + source[fav_end:end]
base += '''\n-- Extensiones propuestas exclusivamente para evaluación; no son decisiones aprobadas.\nCREATE SEQUENCE folio_desarrollo_seq;\nALTER TABLE lead ADD COLUMN huella_solicitud char(64);\nALTER TABLE visita ADD COLUMN hora_preferida time;\nALTER TABLE visita ADD COLUMN modalidad text CHECK (modalidad IN ('presencial','videollamada'));\nCOMMIT;\n'''
out = Path(__file__).resolve().parents[1] / 'sql/002-propuesta-a1.sql'
out.write_text('-- GENERADO desde MX-DIS-R01 v0.1; propuesta para pruebas, NO producción.\n' + base, encoding='utf-8')
print(out)

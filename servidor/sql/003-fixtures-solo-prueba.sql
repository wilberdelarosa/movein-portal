-- Solo para una base vacía de prueba; datos y aviso ficticios sin validez legal.
INSERT INTO movein.idioma(codigo,nombre_nativo,activo,predeterminado) VALUES('es','Español',true,true);
INSERT INTO movein.pais(id,codigo_iso,moneda_predeterminada,zona_horaria,centro_lat,centro_lng) VALUES('10000000-0000-4000-8000-000000000001','MX','MXN','America/Mexico_City',19.43,-99.13);
INSERT INTO movein.propiedad(id,codigo,operacion,tipo_inmueble,pais_id,moneda,periodo_precio) VALUES('20000000-0000-4000-8000-000000000001','MI-1001','venta','casa','10000000-0000-4000-8000-000000000001','MXN','total');
INSERT INTO movein.zona(id,pais_id,tipo,slug,centro_lat,centro_lng) VALUES('40000000-0000-4000-8000-000000000099','10000000-0000-4000-8000-000000000001','zona','zona-prueba',19,-99);
UPDATE movein.propiedad SET estado_publicacion='publicada',zona_id='40000000-0000-4000-8000-000000000099',lat=19,lng=-99,precio=500,recamaras=1,banos=1,m2_construidos=60,publicada_en=now() WHERE codigo='MI-1001';
INSERT INTO movein.propiedad_traduccion(propiedad_id,idioma,titulo,slug) SELECT id,'es','Propiedad pública','propiedad-publica' FROM movein.propiedad WHERE codigo='MI-1001';
INSERT INTO movein.documento_legal(id,tipo,idioma,version,titulo,contenido_md,sha256,vigente_desde) VALUES('30000000-0000-4000-8000-000000000001','aviso_privacidad_integral','es','dev-1','Aviso ficticio de pruebas','No utilizar datos reales.',repeat('0',64),now());

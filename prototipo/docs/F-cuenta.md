# Ronda F · Área «cuenta» (autenticación y área de cliente)

Archivos: `assets/js/areas/cuenta.js`, `assets/css/areas/cuenta.css`. Prefijo de clases `.cu-`, núcleo expuesto en `window.CU`.
Todas las pantallas admiten `?estado=normal|carga|vacio|error|sin-permisos|offline` (carga = skeleton; offline = banner y acciones de escritura en cola), escritorio 1440 y móvil 390 (menú lateral → cajón + barra inferior). Datos ficticios (roles, `contacto@ejemplo.com`, `+52 55 0000 0000`); moneda según la propiedad (US$, RD$, MXN). Fotos libres por defecto (`window.fotoDe`).
Las referencias del cliente se reproducen en 302 (ref. 3/5) y 307 (ref. 4/5): sidebar con logo + ayuda de Concierge, tabs con subrayado rojo, tarjetas con score, stepper de 7 etapas, resumen y actividad.

| ID | Pantalla | Escritorio | Móvil | Estados | Acciones → destino | Pendientes |
|---|---|---|---|---|---|---|
| MX-SCR-201 | Iniciar sesión (contraseña / enlace mágico) | Pantalla partida formulario + panel de marca | Una columna | normal, carga, vacio (formulario limpio), error (credenciales), sin-permisos (bloqueo temporal), offline | Validación, mostrar contraseña, Google/Apple (toast), olvidé → 203, crear cuenta → 202, éxito → 301 | OAuth real; límite de intentos real |
| MX-SCR-202 | Registro de cliente | ídem | ídem | ídem (error = correo ya existe) | Medidor de contraseña, intención de búsqueda, términos → 124/123, éxito → 205 | Verificación de duplicados |
| MX-SCR-203 | Recuperar contraseña | ídem | ídem | ídem (error = fallo de correo) | Envío → confirmación en sitio, enlace de ejemplo → 204, volver → 201 | — |
| MX-SCR-204 | Restablecer contraseña | ídem | ídem | error = enlace vencido → 203 | Requisitos en vivo, confirmación, éxito → 201 | Caducidad real del token |
| MX-SCR-205 | Verificación de correo / 2FA | Código de 6 dígitos (pegar, autoavance, cuenta regresiva) | ídem | error = código incorrecto | Verificar → 301 (`?rol=backoffice` → 601), reenviar, otro método (toast) | PEN-013 (2FA backoffice por confirmar) |
| MX-SCR-206 | Invitación aceptada | Tarjeta de invitación + contraseña | ídem | error = invitación vencida → 121 | Aceptar → 401 (propietario) o 601 (`?rol=interno`) | Alta real de usuario interno |
| MX-SCR-301 | Dashboard del cliente | KPI, Journey, próxima visita, recomendadas, mensajes, búsquedas, colecciones | Rejilla 2×2 + tabbar | los 6 | Todo clicable → 302/306/305/308/307/113/103/107 | Datos en vivo |
| MX-SCR-302 | Propiedades guardadas (ref. 3/5) | Rejilla 3 col., tabs Todas/Comprar/Rentar, orden, cuadrícula/lista, «Cargar más» | 1 col. | los 6 | Quitar favorito (estado local `cu-saved`), agregar a colección, comparar → 115, ficha → 107 | Sincronizar con el favorito global (`mi-favs`) |
| MX-SCR-303 | Mi colección (lista) | Rejilla con collage | 1 col. | los 6 | Crear / renombrar / eliminar (diálogos), compartir, abrir → 304 | Persistencia en servidor |
| MX-SCR-304 | Detalle de colección | Resumen, rejilla, notas, comentarios | 1 col. | los 6 | Compartir (enlace + invitar), editar, quitar, comparar → 115 | Permisos reales de colaboradores |
| MX-SCR-305 | Búsquedas guardadas y alertas | Filas con criterios, interruptor, frecuencia | Tarjetas | los 6 | Activar/pausar, frecuencia, editar, eliminar, ver resultados → 103 | Criterios editables completos |
| MX-SCR-307 | Mi Journey (ref. 4/5) | Stepper 7 etapas clicable, siguiente paso, resumen, actividad expandible | Stepper con scroll | los 6 | Agendar visita → 113, Concierge → 308, filas de resumen → 103/302/306/308 | PEN-003 (alcance fuera de Anexo I) |
| MX-SCR-310 | Documentos | Checklist de requeridos, tabs privados/compartidos, búsqueda y filtro | Filas apiladas | los 6 | Subir (arrastrar/elegir), ver, descargar, eliminar | Almacenamiento y verificación reales |
| MX-SCR-311 | Notificaciones | Tabs + grupos por fecha | Lista | los 6 | Marcar leída(s) (actualiza la campana), abrir destino | Push real |
| MX-SCR-312 | Mi perfil | Tarjeta lateral + formularios + preferencias | 1 col. | los 6 | Validación, chips, barra «cambios sin guardar» | Subir foto real |
| MX-SCR-313 | Configuración | Subnavegación + 5 secciones | Pestañas con scroll | los 6 | Idioma/moneda (guarda `movein-language`/`movein-currency`), matriz de avisos, privacidad → 125/123, cambiar contraseña, sesiones, eliminar cuenta (confirmación escrita) | Exportación real de datos |

Notas: 306, 308 y 309 pertenecen a otras áreas (visitas / concierge) y solo se enlazan. Los banners PEN solo aparecen con `?notas=1`.

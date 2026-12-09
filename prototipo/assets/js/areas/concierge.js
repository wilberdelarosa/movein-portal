;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('concierge')<0)window.MXP={};})(); // compuerta ronda F: no borrar
// Área «concierge»: sobrescribe pantallas registrándolas en window.MXP['MX-SCR-NNN'] (se carga después de grupos/).
// Ronda F · 308 Mensajes (ref. 5) · 309 Conversación móvil · 504 Bandeja del Concierge · 505 Perfil público · 630 Concierge CMS
window.MXP = window.MXP || {};
(function () {
  const K = window.MXK;
  if (!K) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = () => window.MOVEIN_PROPERTIES || [];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lg = (c = 'color') => `<img class="brand-logo" src="../assets/logo/MOVE-IN-redondeado-${c}.svg" alt="MOVE IN">`;

  /* ---------- Iconos (trazo, 20 px) ---------- */
  const IC = {
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    journey: '<circle cx="7" cy="5" r="2"/><circle cx="17" cy="19" r="2"/><path d="M7 7v4a3 3 0 0 0 3 3h4a3 3 0 0 1 3 3"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-4 3.5-6 7-6s6.2 2 7 6"/>',
    phone: '<path d="M6.5 4h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 4.5 6a2 2 0 0 1 2-2z"/>',
    video: '<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3"/>',
    dots: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    clip: '<path d="M20 11.5l-7.8 7.8a5 5 0 0 1-7-7l8-8a3.4 3.4 0 0 1 4.8 4.8l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c.8 1.4 2 2 3.5 2s2.7-.6 3.5-2"/><circle cx="9" cy="10" r=".6"/><circle cx="15" cy="10" r=".6"/>',
    send: '<path d="M4 12L20 4l-5 16-3-6.5z"/><path d="M12 13.5L20 4"/>',
    wa: '<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8z"/><path d="M9 8.5c0 3 2.5 5.5 5.5 5.5l1-1.3-1.8-1-.8.7a3.6 3.6 0 0 1-1.8-1.8l.7-.8-1-1.8z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    cal: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
    bath: '<path d="M4 12h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>',
    area: '<path d="M5 5h6M5 5v6M19 19h-6M19 19v-6M5 5l14 14"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    check2: '<path d="M2.5 13l4 4L14 8M10 15l1.5 1.5L19 8"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.1"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    doc: '<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"/><path d="M14 3.5V8h4M9 13h6M9 16.5h6"/>',
    photo: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5"/>',
    home: '<path d="M4 11l8-6.5L20 11v8a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z"/>',
    archive: '<rect x="3.5" y="5" width="17" height="4" rx="1"/><path d="M5 9v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
    bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4"/>',
    edit: '<path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'
  };
  const ic = (n, s = 20, cls = '') => `<svg class="cn-ic ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`;

  /* ---------- Datos ficticios ---------- */
  const propById = id => P().find(p => p.id === id) || P()[0] || { id: 'MI-0', titulo: 'Propiedad de ejemplo', zona: 'Ciudad de México', recamaras: 3, banos: 2, m2: 120, precio: 5000000, moneda: 'MXN', tipo: 'venta', imagen: 'assets/img/property-01.svg', fotos: [] };
  const foto = (p, i = 0) => '../' + (window.fotoDe ? window.fotoDe(p, i) : p.imagen);
  const num = (n, loc) => new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }).format(n);
  /** Precio en la moneda del propio listing. */
  const mny = p => {
    const m = p.moneda || 'MXN';
    const s = m === 'USD' ? 'US$' + num(p.precio, 'en-US') : m === 'DOP' ? 'RD$' + num(p.precio, 'es-DO') : '$' + num(p.precio, 'es-MX') + ' MXN';
    return s + (p.tipo === 'renta' ? ' / mes' : '');
  };
  const PV = () => propById('MI-DO-051');          // villa Punta Cana (USD)
  const PA = () => propById('MI-DO-049');          // casa de golf Punta Cana (USD)
  const PM = () => P().find(p => p.pais === 'MX' && p.tipo === 'renta') || propById('MI-MX-001');
  const PS = () => P().find(p => p.pais === 'MX' && p.tipo === 'venta') || PM();
  const nowT = () => new Date().toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\s?([ap])\.?\s?m\.?/i, (m, a) => ' ' + a.toUpperCase() + 'M');
  const initials = n => n.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();

  const HORARIO = [['Lunes a Viernes', '9:00 AM - 6:00 PM'], ['Sábado', '10:00 AM - 2:00 PM']];
  /* Conversaciones del cliente (MX-SCR-308 / 309) */
  const CL = () => [
    {
      id: 'laura', n: 'Laura Pérez', r: 'Property Concierge', t: '11:42 AM', pv: '¡Perfecto! Agendemos la visita…', unread: 2, on: true, rating: '4.9', rev: 128,
      about: 'Especialista en propiedades de lujo en Cap Cana y Punta Cana.', phone: '+52 55 0000 0000', mail: 'contacto@ejemplo.com', wa: true,
      msgs: [
        { day: 'Hoy' },
        { f: 'in', t: '11:38 AM', x: '¡Hola, Carlos! 👋<br>¿Cómo te fue en la visita a la villa de Punta Cana? Cuéntame qué te pareció y qué dudas tienes.' },
        { f: 'out', t: '11:40 AM', x: '¡Hola Laura! La villa nos encantó. Me gustaría saber más sobre los costos de mantenimiento y los extras incluidos.', ok: 2 },
        { f: 'in', t: '11:41 AM', x: '¡Qué bueno que les gustó! 🎉<br>Claro, aquí tienes un resumen de los costos y lo que incluye la propiedad.', prop: 'MI-DO-051' },
        { f: 'out', t: '11:42 AM', x: 'Gracias, Laura. ¿Podemos agendar otra visita esta semana?', ok: 2 }
      ],
      reply: 'Con gusto. Tengo disponible el jueves a las 10:00 o el viernes a las 16:00. ¿Cuál te acomoda mejor?'
    },
    {
      id: 'miguel', n: 'Miguel Torres', r: 'Showing Specialist', t: 'Ayer', pv: 'Te comparto las opciones que…', unread: 0, on: false, rating: '4.8', rev: 94,
      about: 'Coordina visitas y recorridos guiados en Ciudad de México y Punta Cana.', phone: '+52 55 0000 0000', mail: 'contacto@ejemplo.com', wa: true,
      msgs: [
        { day: 'Ayer' },
        { f: 'in', t: '5:12 PM', x: 'Hola Carlos, soy Miguel, tu Showing Specialist. Te comparto las opciones que coinciden con tu búsqueda para el recorrido del sábado.' },
        { f: 'in', t: '5:13 PM', x: 'Esta casa de golf sale muy bien en relación con su tamaño.', prop: 'MI-DO-049' },
        { f: 'out', t: '6:05 PM', x: 'Gracias Miguel, la casa de golf me interesa. ¿Se puede ver el sábado por la mañana?', ok: 2 },
        { f: 'in', t: '6:20 PM', x: 'Sí, queda confirmado el sábado a las 10:30. Te mando el pase de acceso por aquí.' }
      ],
      reply: 'Anotado. Te aviso si hay algún cambio de último minuto en la agenda.'
    },
    {
      id: 'team', n: 'MOVE IN Team', r: 'Soporte', t: '2 días', pv: 'Gracias por contactarnos. ¿En…', unread: 0, on: false, team: true, rating: '4.7', rev: 312,
      about: 'Equipo de soporte de MOVE IN: cuenta, pagos de reserva y asistencia técnica.', phone: '+52 55 0000 0000', mail: 'contacto@ejemplo.com', wa: true,
      msgs: [
        { day: 'Hace 2 días' },
        { f: 'out', t: '9:15 AM', x: 'Hola, no me llega el correo para confirmar mi cuenta.', ok: 2 },
        { f: 'in', t: '9:32 AM', x: 'Gracias por contactarnos. ¿En qué podemos ayudarte? Ya reenviamos el correo de confirmación; revisa también la carpeta de spam.' },
        { f: 'out', t: '9:40 AM', x: 'Listo, ya me llegó. ¡Gracias!', ok: 2 }
      ],
      reply: 'Gracias por escribirnos. Un agente de soporte te responderá en horario de atención.'
    },
    {
      id: 'ana', n: 'Ana Rodríguez', r: 'Closing Coordinator', t: '5 días', pv: 'Documentos recibidos', unread: 0, on: false, docs: true, rating: '5.0', rev: 61,
      about: 'Coordina la firma, la notaría y la entrega de llaves de tu operación.', phone: '+52 55 0000 0000', mail: 'contacto@ejemplo.com', wa: true,
      msgs: [
        { day: 'Hace 5 días' },
        { f: 'out', t: '4:02 PM', x: 'Ana, te envío mi identificación y comprobante de domicilio.', ok: 2, file: { n: 'identificacion-y-domicilio.pdf', s: '2.4 MB' } },
        { f: 'in', t: '4:30 PM', x: 'Documentos recibidos ✅ Los revisa el equipo legal y te aviso si falta algo.' }
      ],
      reply: 'Recibido. Te confirmo en cuanto el equipo legal termine la revisión.'
    }
  ];
  /* Bandeja del Concierge (MX-SCR-504): in = cliente, out = asesor */
  const AG = () => [
    {
      id: 'L-1042', n: 'Cliente L-1042', r: 'Comprador · Punta Cana', t: '12 min', pv: '¿Sigue disponible la villa?', unread: 2, st: 'sin', sla: 'SLA: 1 h 20 min', prop: 'MI-DO-051', budget: 'US$3.0–3.6 M', etapa: 'Visita realizada', idioma: 'ES · EN',
      msgs: [{ day: 'Hoy' }, { f: 'in', t: '11:20 AM', x: 'Hola, ayer visitamos la villa. ¿Sigue disponible?' }, { f: 'in', t: '11:21 AM', x: 'También quisiera saber las cuotas de mantenimiento.', prop: 'MI-DO-051' }],
      reply: 'Hola, sigue disponible. Te comparto el detalle de cuotas en un momento.'
    },
    {
      id: 'L-1038', n: 'Cliente L-1038', r: 'Arrendatario · CDMX', t: '1 h', pv: 'Gracias, confirmo el jueves', unread: 0, st: 'abierta', sla: 'SLA: al día', prop: 'MX', budget: '$28,000 MXN / mes', etapa: 'Visita agendada', idioma: 'ES',
      msgs: [{ day: 'Hoy' }, { f: 'out', t: '9:40 AM', x: 'Buenos días. Tengo disponible el jueves a las 10:00 para ver el departamento.', ok: 2 }, { f: 'in', t: '10:05 AM', x: 'Gracias, confirmo el jueves.' }],
      reply: 'Perfecto, queda agendado. Te envío la ubicación exacta un día antes.'
    },
    {
      id: 'L-1031', n: 'Cliente L-1031', r: 'Comprador · CDMX', t: '3 h', pv: '¿Aceptan mascotas?', unread: 1, st: 'sin', sla: 'SLA: 2 h 05 min', prop: 'MXV', budget: '$8.0–9.5 M MXN', etapa: 'Búsqueda', idioma: 'ES',
      msgs: [{ day: 'Hoy' }, { f: 'in', t: '8:48 AM', x: 'Buen día, ¿aceptan mascotas en este edificio? Tengo un perro mediano.', prop: 'MXV' }],
      reply: 'Sí, el reglamento permite mascotas de hasta 25 kg. Te comparto el reglamento.'
    },
    {
      id: 'L-1027', n: 'Cliente L-1027', r: 'Inversionista · Punta Cana', t: 'Ayer', pv: 'Perfecto, gracias', unread: 0, st: 'abierta', sla: 'SLA: al día', prop: 'MI-DO-049', budget: 'US$1.8–2.1 M', etapa: 'Oferta', idioma: 'EN',
      msgs: [{ day: 'Ayer' }, { f: 'out', t: '4:10 PM', x: 'Te envío el resumen de rendimiento estimado por renta vacacional.', ok: 2, file: { n: 'resumen-rendimiento.pdf', s: '640 KB' } }, { f: 'in', t: '4:45 PM', x: 'Perfecto, gracias.' }],
      reply: 'Quedo atento a tus comentarios sobre la propuesta.'
    },
    {
      id: 'L-1019', n: 'Cliente L-1019', r: 'Comprador · CDMX', t: '2 días', pv: 'Escrituración confirmada', unread: 0, st: 'cerrada', sla: 'Cerrada', prop: 'MXV', budget: '$7.2 M MXN', etapa: 'Closing', idioma: 'ES',
      msgs: [{ day: 'Hace 2 días' }, { f: 'in', t: '1:12 PM', x: 'Escrituración confirmada para el día 18. ¡Gracias por todo!' }, { f: 'out', t: '1:30 PM', x: 'A ti. Te acompañamos hasta la entrega de llaves.', ok: 2 }],
      reply: 'Con gusto.'
    },
    {
      id: 'L-1015', n: 'Cliente L-1015', r: 'Arrendatario · CDMX', t: '3 días', pv: 'Ya firmé el contrato', unread: 0, st: 'cerrada', sla: 'Cerrada', prop: 'MX', budget: '$24,500 MXN / mes', etapa: 'MOVE IN Care', idioma: 'ES',
      msgs: [{ day: 'Hace 3 días' }, { f: 'in', t: '12:02 PM', x: 'Ya firmé el contrato. ¿Cuándo me entregan las llaves?' }, { f: 'out', t: '12:20 PM', x: 'Mañana a las 11:00 en la oficina del edificio.', ok: 2 }],
      reply: 'Con gusto.'
    }
  ];
  const resolveProp = k => k === 'MX' ? PM() : k === 'MXV' ? PS() : propById(k);

  /* ---------- Piezas visuales de chat ---------- */
  const avatar = (c, size = 'md') => c.team
    ? `<span class="cn-av ${size} team" aria-hidden="true"><img src="../assets/logo/MOVE-IN-redondeado-blanco.svg" alt=""></span>`
    : `<span class="cn-av ${size} ${c.cli ? 'cli' : ''}" aria-hidden="true">${initials(c.n.replace('Cliente ', 'C '))}${c.on || c.staff ? '<i class="cn-vb">' + ic('check', 8) + '</i>' : ''}</span>`;
  const propCard = (p, o = {}) => `<article class="cn-pc"><a class="cn-pc-img" href="MX-SCR-107.html?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${foto(p)}" alt="" loading="lazy"></a><div class="cn-pc-i"><h4>${esc(p.titulo)}</h4><p class="cn-muted">${ic('pin', 13)} ${esc(p.zona)}${p.paisNombre ? ', ' + esc(p.paisNombre) : ''}</p><p class="cn-facts"><span>${ic('bed', 15)}${p.recamaras || '—'}</span><span>${ic('bath', 15)}${p.banos || '—'}</span><span>${ic('area', 15)}${p.m2} m²</span></p><b class="cn-price">${mny(p)}</b>${o.actions || ''}<a class="cn-pc-go" href="MX-SCR-107.html?id=${p.id}">Ver propiedad ${ic('chev', 14)}</a></div></article>`;
  const msgHTML = m => {
    if (m.day) return `<div class="cn-day"><span>${m.day}</span></div>`;
    const tick = m.f === 'out' ? (m.ok === 'q' ? `<span class="cn-q" title="En cola">${ic('clock', 13)}</span>` : `<span class="cn-ok ${m.ok === 2 ? 'read' : ''}" title="${m.ok === 2 ? 'Leído' : 'Enviado'}">${ic('check2', 14)}</span>`) : '';
    const file = m.file ? `<div class="cn-file">${ic('doc', 20)}<span><b>${esc(m.file.n)}</b><small>${m.file.s}</small></span><button class="cn-ib sm" data-cn="dl" aria-label="Descargar ${esc(m.file.n)}">${ic('ext', 16)}</button></div>` : '';
    const prop = m.prop ? propCard(resolveProp(m.prop)) : '';
    const txt = m.x ? `<div class="cn-b">${m.x}</div>` : '';
    return `<div class="cn-m ${m.f} ${m.prop ? 'has-prop' : ''}"><div class="cn-bub ${m.prop && !m.x ? 'bare' : ''}">${txt}${file}${prop}</div><div class="cn-meta">${m.t} ${tick}</div></div>`;
  };
  const typing = c => `<div class="cn-m in cn-typing" role="status" aria-label="${esc(c.n)} está escribiendo"><div class="cn-bub"><div class="cn-b"><i></i><i></i><i></i></div></div></div>`;
  const threadHTML = c => c.msgs.map(msgHTML).join('');

  const composer = (o = {}) => `<form class="cn-comp" data-cn-form autocomplete="off"><button type="button" class="cn-ib flat" data-cn="attach" aria-label="Adjuntar archivo o propiedad">${ic('clip', 20)}</button><input class="cn-inp" name="m" placeholder="${o.ph || 'Escribe tu mensaje…'}" aria-label="Mensaje" maxlength="800">${o.tpl ? `<button type="button" class="cn-ib flat" data-cn="tpl" aria-label="Insertar plantilla">${ic('doc', 20)}</button>` : ''}<span class="cn-emw"><button type="button" class="cn-ib flat" data-cn="emoji" aria-label="Insertar emoji" aria-expanded="false">${ic('smile', 20)}</button></span><button class="cn-send" aria-label="Enviar mensaje" data-write>${ic('send', 20)}</button></form>`;
  const wa = c => `<p class="cn-wa">También puedes escribir a ${esc(c.n.split(' ')[0])} por <button class="cn-lnk" data-toast="Abriendo WhatsApp (ejemplo)"><b>WhatsApp</b> ${ic('ext', 13)}</button></p>`;

  /* ---------- Panel de contacto del asesor (cliente) ---------- */
  const panelClient = c => `<div class="cn-panel">
    <div class="cn-pp">${avatar(c, 'xl')}<h3>${esc(c.n)}</h3><p class="cn-muted">${esc(c.r)}</p><p class="cn-rate">${ic('star', 14)} <b>${c.rating}</b> <span class="cn-muted">(${c.rev} reseñas)</span></p></div>
    <section class="cn-sec"><h4>Sobre ${esc(c.n.split(' ')[0])}</h4><p class="cn-sm">${esc(c.about)}</p><a class="cn-more" href="MX-SCR-505.html">Ver perfil completo ${ic('chev', 14)}</a></section>
    <section class="cn-sec"><h4>Información de contacto</h4><ul class="cn-ct">
      <li><button data-toast="Abriendo WhatsApp (ejemplo)">${ic('wa', 18)} Escribir por WhatsApp</button></li>
      <li><button data-cn="call" data-v="${c.id}">${ic('phone', 18)} ${c.phone}</button></li>
      <li><button data-toast="Correo copiado: ${c.mail}">${ic('mail', 18)} ${c.mail}</button></li></ul></section>
    <section class="cn-sec"><h4>Horario de atención</h4><ul class="cn-hr"><li>${ic('clock', 18)}<span>${HORARIO[0][0]}<small>${HORARIO[0][1]}</small></span></li><li><i></i><span>${HORARIO[1][0]}<small>${HORARIO[1][1]}</small></span></li></ul></section>
    <a class="cn-cta" href="MX-SCR-113.html">${ic('cal', 18)} Agendar visita</a></div>`;

  /* ---------- Menús y modales ---------- */
  const CALLS = id => ({ title: 'Llamar a tu Concierge', body: `<p>Te conectamos con <b>${esc((CUR.convs.find(x => x.id === id) || CUR.convs[0]).n)}</b>. Horario de atención: lunes a viernes 9:00–18:00 y sábado 10:00–14:00 (hora de la Ciudad de México).</p><p class="cn-muted">La llamada se hace desde tu navegador o teléfono, sin costo adicional. Número de ejemplo: +52 55 0000 0000.</p>`, actions: [{ l: 'Cancelar' }, { l: 'Llamar ahora', cls: 'btn-primary', toast: 'Llamando… (ejemplo)' }] });
  const VIDEO = { title: 'Videollamada con tu Concierge', body: `${K.field('Día', K.select('d', ['Hoy', 'Mañana', 'Jueves', 'Viernes']))}${K.field('Horario', K.select('h', ['10:00 AM', '12:00 PM', '4:00 PM', '5:30 PM']))}<p class="cn-muted">Recibirás un enlace por mensaje y correo para unirte.</p>`, actions: [{ l: 'Cancelar' }, { l: 'Solicitar videollamada', cls: 'btn-primary', toast: 'Videollamada solicitada · te avisamos por mensaje' }] };
  const attachModal = (kind) => ({
    title: 'Adjuntar', body: `<div class="cn-attl">
      <button class="cn-att" data-cn="att" data-v="doc">${ic('doc', 22)}<span><b>Documento</b><small>PDF, Word o imagen · hasta 20 MB</small></span></button>
      <button class="cn-att" data-cn="att" data-v="photo">${ic('photo', 22)}<span><b>Foto o captura</b><small>Desde tu galería</small></span></button>
      ${kind === 'agent' ? '' : `<button class="cn-att" data-cn="att" data-v="prop">${ic('home', 22)}<span><b>Propiedad guardada</b><small>Comparte una de tus favoritas</small></span></button>`}</div>`, actions: [{ l: 'Cancelar' }]
  });
  const closeMenus = () => $$('.cn-pop').forEach(n => n.remove());
  const pop = (anchor, html, cls = '') => {
    closeMenus(); const r = anchor.getBoundingClientRect(); const d = document.createElement('div');
    d.className = 'cn-pop ' + cls; d.setAttribute('role', 'menu'); d.innerHTML = html; document.body.append(d);
    const w = d.offsetWidth, h = d.offsetHeight; let left = Math.min(Math.max(8, r.right - w), innerWidth - w - 8), top = r.bottom + 6;
    if (top + h > innerHeight - 8) top = Math.max(8, r.top - h - 6);
    d.style.left = left + 'px'; d.style.top = top + 'px'; const f = $('button', d); if (f) f.focus();
  };

  /* ---------- Motor de chat ---------- */
  let CUR = null;
  const E = { mode: 'client' };
  const byId = id => CUR.convs.find(c => c.id === id) || CUR.convs[0];
  const listItem = c => {
    const last = c.msgs.filter(m => !m.day).slice(-1)[0];
    const pv = last && c.sent ? (last.x ? last.x.replace(/<br>/g, ' ').replace(/&[a-z]+;/g, '') : last.file ? 'Archivo adjunto' : 'Propiedad compartida') : c.pv;
    const tail = c.unread ? `<i class="cn-cnt" aria-label="${c.unread} mensajes sin leer">${c.unread}</i>` : (c.docs ? `<i class="cn-dc" aria-label="Documentos recibidos">${ic('check', 11)}</i>` : '');
    const sla = c.sla ? `<small class="cn-sla ${c.st === 'sin' ? 'warn' : ''}">${c.sla}</small>` : `<small class="cn-role">${esc(c.r)}</small>`;
    return `<button class="cn-conv ${c.id === CUR.cur ? 'active' : ''}" data-cn="conv" data-v="${c.id}" aria-current="${c.id === CUR.cur}">${avatar(c)}<span class="cn-cbody"><span class="cn-crow"><b>${esc(c.n)}</b><time>${c.t}</time></span>${sla}${E.mode === 'agent' ? `<small class="cn-role">${esc(c.r)}</small>` : ''}<span class="cn-prev">${esc(c.n === 'x' ? '' : last && last.f === 'out' ? 'Tú: ' + pv : pv)}</span></span>${tail}</button>`;
  };
  const visibleConvs = () => CUR.convs.filter(c => {
    const q = CUR.q.trim().toLowerCase();
    if (q && !(c.n + ' ' + c.r + ' ' + c.pv).toLowerCase().includes(q)) return false;
    if (CUR.filter === 'unread') return c.unread > 0;
    if (E.mode === 'agent') {
      if (CUR.tab === 'sin') return c.st === 'sin';
      if (CUR.tab === 'cerrada') return c.st === 'cerrada';
      if (CUR.tab === 'abierta') return c.st !== 'cerrada';
    }
    return true;
  });
  const drawList = () => {
    const el = $('[data-cn-list]'); if (!el) return; const v = visibleConvs();
    el.innerHTML = v.length ? v.map(listItem).join('') : `<div class="cn-nores" role="status"><b>Sin resultados</b><p class="cn-muted">No encontramos conversaciones con ese filtro.</p><button class="btn btn-outline btn-sm" data-cn="clear">Limpiar búsqueda</button></div>`;
    const n = CUR.convs.reduce((a, c) => a + c.unread, 0);
    $$('[data-cn-unread]').forEach(b => { b.textContent = n; b.hidden = !n; });
    if (E.mode === 'agent') $$('[data-cn-tabcount]').forEach(b => { const k = b.dataset.cnTabcount; b.textContent = CUR.convs.filter(c => k === 'sin' ? c.st === 'sin' : k === 'cerrada' ? c.st === 'cerrada' : c.st !== 'cerrada').length; });
  };
  const scrollEnd = () => { const m = $('[data-cn-msgs]'); if (m) m.scrollTop = m.scrollHeight; };
  const drawThread = () => { const c = byId(CUR.cur), m = $('[data-cn-msgs]'); if (m) { m.innerHTML = threadHTML(c); scrollEnd(); } };
  const drawHead = () => { const c = byId(CUR.cur), h = $('[data-cn-head]'); if (h && CUR.head) h.innerHTML = CUR.head(c); const p = $('[data-cn-panel]'); if (p && CUR.panel) p.innerHTML = CUR.panel(c); };
  const select = id => {
    const c = byId(id); CUR.cur = c.id;
    if (c.unread) { c.unread = 0; }
    drawList(); drawHead(); drawThread();
    const root = $('.cn-3col'); if (root) { root.classList.add('is-thread'); }
    try { history.replaceState(null, '', location.pathname + (location.search ? location.search.replace(/[?&]c=[^&]*/g, '') : '') + (location.search ? '&' : '?') + 'c=' + c.id); } catch (e) {}
  };
  const addMsg = (c, m) => { c.msgs.push(m); if (m.f === 'out') c.sent = 1; const box = $('[data-cn-msgs]'); if (box && byId(CUR.cur) === c) { $$('.cn-typing', box).forEach(n => n.remove()); box.insertAdjacentHTML('beforeend', msgHTML(m)); scrollEnd(); } drawList(); };
  const send = (txt, extra = {}) => {
    const c = byId(CUR.cur), off = K.state() === 'offline';
    addMsg(c, { f: 'out', t: nowT(), x: esc(txt), ok: off ? 'q' : 1, ...extra });
    if (off) { if (window.toast) toast('Sin conexión · mensaje en cola, se enviará al reconectar'); return; }
    const box = $('[data-cn-msgs]');
    setTimeout(() => { if (box && byId(CUR.cur) === c) { box.insertAdjacentHTML('beforeend', typing(c)); scrollEnd(); } }, 500);
    setTimeout(() => {
      const last = c.msgs[c.msgs.length - 1]; if (last) last.ok = 2;
      $$('.cn-m.out:last-of-type .cn-ok').forEach(n => n.classList.add('read'));
      addMsg(c, { f: E.mode === 'agent' ? 'in' : 'in', t: nowT(), x: c.reply || 'Gracias por tu mensaje.' }); drawThread();
    }, 1900);
  };
  const emojiPop = btn => pop(btn, `<div class="cn-emj">${['🙂', '👍', '🙏', '🏡', '🎉', '📅', '🔑', '❤️'].map(e => `<button data-cn="emj" data-v="${e}" aria-label="Emoji ${e}">${e}</button>`).join('')}</div>`, 'emj');

  let bound = false;
  const bind = () => {
    if (bound) return; bound = true;
    document.addEventListener('click', e => {
      const t = e.target;
      if (!t.closest('.cn-pop') && !t.closest('[data-cn="more"],[data-cn="emoji"],[data-cn="flt"]')) closeMenus();
      const n = t.closest('[data-cn]'); if (!n || !CUR) return;
      const a = n.dataset.cn, v = n.dataset.v;
      if (a === 'conv') {
        if (innerWidth <= 820 && E.mode === 'client') { location.href = 'MX-SCR-309.html?c=' + v; return; }
        select(v);
      }
      else if (a === 'back') { if (E.mode === 'client' && E.solo) { location.href = 'MX-SCR-308.html'; return; } const r = $('.cn-3col'); if (r) r.classList.remove('is-thread'); }
      else if (a === 'call') K.modal(CALLS(v || CUR.cur));
      else if (a === 'video') K.modal(VIDEO);
      else if (a === 'attach') { closeMenus(); K.modal(attachModal(E.mode)); }
      else if (a === 'att') {
        K.close(); const c = byId(CUR.cur);
        if (v === 'doc') addMsg(c, { f: 'out', t: nowT(), ok: K.state() === 'offline' ? 'q' : 1, file: { n: 'documento-adjunto.pdf', s: '1.2 MB' } });
        if (v === 'photo') addMsg(c, { f: 'out', t: nowT(), ok: 1, file: { n: 'captura-visita.jpg', s: '860 KB' } });
        if (v === 'prop') addMsg(c, { f: 'out', t: nowT(), ok: 1, x: 'Te comparto esta propiedad que guardé, ¿me das tu opinión?', prop: 'MI-DO-049' });
        if (window.toast) toast('Archivo adjuntado (ejemplo)');
      }
      else if (a === 'emoji') { e.stopPropagation(); const w = n.closest('.cn-emw'); if ($('.cn-pop.emj')) closeMenus(); else emojiPop(n); }
      else if (a === 'emj') { const i = $('[data-cn-form] .cn-inp'); if (i) { i.value += v; i.focus(); } closeMenus(); }
      else if (a === 'more') { e.stopPropagation(); pop(n, CUR.moreMenu(byId(CUR.cur))); }
      else if (a === 'mn') { closeMenus(); CUR.onMenu(v, byId(CUR.cur)); }
      else if (a === 'flt') { e.stopPropagation(); pop(n, `<div class="cn-fm"><button data-cn="fset" data-v="all" role="menuitemradio" aria-checked="${CUR.filter === 'all'}">${CUR.filter === 'all' ? ic('check', 16) : '<i></i>'} Todas</button><button data-cn="fset" data-v="unread" role="menuitemradio" aria-checked="${CUR.filter === 'unread'}">${CUR.filter === 'unread' ? ic('check', 16) : '<i></i>'} No leídas</button></div>`); }
      else if (a === 'fset') { CUR.filter = v; closeMenus(); drawList(); }
      else if (a === 'clear') { CUR.q = ''; CUR.filter = 'all'; const s = $('[data-cn-search]'); if (s) s.value = ''; drawList(); }
      else if (a === 'tab') { CUR.tab = v; $$('[data-cn="tab"]').forEach(b => { b.classList.toggle('active', b.dataset.v === v); b.setAttribute('aria-selected', b.dataset.v === v); }); drawList(); }
      else if (a === 'info') openSheet();
      else if (a === 'closesheet') closeSheet();
      else if (a === 'dl') { if (window.toast) toast('Descargando archivo (ejemplo)'); }
      else if (a === 'quick') { const i = $('[data-cn-form] .cn-inp'); if (i) { i.value = n.dataset.t; i.focus(); } }
      else if (a === 'tpl') K.modal('cn-tpl');
      else if (a === 'tplins') { const i = $('[data-cn-form] .cn-inp'); if (i) { i.value = n.dataset.t.replace('{{nombre}}', 'Carlos').replace('{{propiedad}}', resolveProp(byId(CUR.cur).prop || 'MI-DO-051').titulo).replace('{{fecha}}', 'el jueves a las 10:00'); i.focus(); } K.close(); }
      else if (a === 'closeconv') K.modal('cn-close');
      else if (a === 'doclose') { const c = byId(CUR.cur); c.st = 'cerrada'; c.sla = 'Cerrada'; K.close(); if (window.toast) toast('Conversación cerrada · el cliente puede reabrirla escribiendo de nuevo'); drawList(); drawHead(); }
      else if (a === 'saveNote') { if (window.toast) toast('Nota interna guardada'); }
      else if (a === 'transfer') K.modal('cn-transfer');
    });
    document.addEventListener('submit', e => {
      const f = e.target.closest('[data-cn-form]'); if (!f) return; e.preventDefault();
      const i = f.querySelector('.cn-inp'), v = i.value.trim(); if (!v) { i.focus(); return; }
      if (f.closest('.cn-offline') && false) return;
      send(v); i.value = '';
    });
    document.addEventListener('input', e => { if (e.target.matches('[data-cn-search]') && CUR) { CUR.q = e.target.value; drawList(); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenus(); closeSheet(); } });
  };
  const openSheet = () => { const s = $('.cn-sheet'); if (!s) return; s.classList.add('open'); s.setAttribute('aria-hidden', 'false'); document.body.classList.add('mx-lock'); const b = $('.cn-sheet-x', s); if (b) b.focus(); };
  const closeSheet = () => { const s = $('.cn-sheet'); if (!s || !s.classList.contains('open')) return; s.classList.remove('open'); s.setAttribute('aria-hidden', 'true'); document.body.classList.remove('mx-lock'); };

  /* ---------- Estados de pantalla ---------- */
  const stateBody = (st, o) => {
    if (st === 'carga') return `<div class="cn-sk ${o.skCls || ''}" aria-busy="true" aria-label="Cargando conversaciones"><div class="cn-card"><div class="cn-sk-l">${Array(5).fill('<div class="cn-sk-r"><i class="cn-sk-c"></i><span><i></i><i class="s"></i></span></div>').join('')}</div></div><div class="cn-card cn-sk-m">${[['in', 62], ['out', 54], ['in', 70], ['out', 40]].map(a => `<i class="${a[0]}" style="width:${a[1]}%"></i>`).join('')}</div><div class="cn-card cn-sk-p"><i class="cn-sk-c lg"></i><i class="s"></i><i></i><i></i></div></div>`;
    if (st === 'vacio') return `<div class="cn-card cn-empty" role="status"><div class="cn-empty-i">${ic('chat', 34)}</div><h2>${o.vt || 'Aún no tienes conversaciones'}</h2><p>${o.vd || 'Cuando escribas a un Concierge desde una ficha de propiedad, la conversación aparecerá aquí.'}</p>${o.vc || `<a class="btn btn-primary" href="MX-SCR-103.html">Explorar propiedades</a>`}</div>`;
    if (st === 'error') return `<div class="cn-card cn-empty" role="alert"><div class="cn-empty-i err">!</div><h2>No pudimos cargar tus mensajes</h2><p>Hubo un problema de conexión con el servidor. Tus mensajes no se perdieron. Reintenta en unos segundos; si continúa, escribe a soporte con el código MX-ERR-503.</p><div class="cn-empty-a"><button class="btn btn-primary" onclick="location.search=''">↻ Reintentar</button><a class="btn btn-outline" href="${o.home || 'MX-SCR-301.html'}">Ir al inicio</a></div></div>`;
    if (st === 'sinpermiso') return `<div class="cn-card cn-empty" role="alert"><div class="cn-empty-i">${ic('lock', 34)}</div><h2>No tienes acceso a los mensajes</h2><p>${o.sd || 'Tu cuenta aún no tiene un Concierge asignado. Solicita acceso o contacta a MOVE IN.'}</p><div class="cn-empty-a"><a class="btn btn-primary" href="${o.home || 'MX-SCR-301.html'}">Volver al inicio</a><button class="btn btn-outline" data-toast="Solicitud de acceso enviada">Solicitar acceso</button></div></div>`;
    return o.body();
  };

  /* ---------- Shell del cliente (reproduce la referencia 5) ---------- */
  const NAVC = [['MX-SCR-302', 'heart', 'Propiedades guardadas'], ['MX-SCR-307', 'journey', 'Mi Journey'], ['MX-SCR-308', 'chat', 'Mensajes'], ['MX-SCR-312', 'user', 'Mi perfil']];
  const sideClient = (n) => `<aside class="cn-side" aria-label="Navegación de tu espacio"><a class="cn-logo" href="MX-SCR-301.html" aria-label="MOVE IN · inicio">${lg()}</a><nav class="cn-nav">${NAVC.map(([id, i, l]) => `<a href="${id}.html" class="${id === 'MX-SCR-308' ? 'active' : ''}" ${id === 'MX-SCR-308' ? 'aria-current="page"' : ''}>${ic(i, 20)}<span>${l}</span>${id === 'MX-SCR-308' ? `<i class="cn-cnt" data-cn-unread ${n ? '' : 'hidden'}>${n}</i>` : ''}</a>`).join('')}</nav><div class="cn-help"><div class="cn-help-t">${avatar({ n: 'Laura Pérez', on: true }, 'sm')}<span><b>¿Necesitas ayuda?</b><small>Estamos aquí para ti</small></span></div><button class="cn-help-b" data-toast="Abriendo WhatsApp (ejemplo)">${ic('wa', 16)} Escríbenos por WhatsApp</button></div></aside>`;
  const tabbar = n => `<nav class="cn-tabs" aria-label="Navegación principal">${NAVC.map(([id, i, l]) => `<a href="${id}.html" class="${id === 'MX-SCR-308' ? 'active' : ''}" ${id === 'MX-SCR-308' ? 'aria-current="page"' : ''}>${ic(i, 22)}<span>${l.replace('Propiedades ', '')}</span>${id === 'MX-SCR-308' ? `<i class="cn-cnt" data-cn-unread ${n ? '' : 'hidden'}>${n}</i>` : ''}</a>`).join('')}</nav>`;

  const clientHead = c => `${avatar(c, 'lg')}<div class="cn-hn"><h2>${esc(c.n)}${c.on ? ' <i class="cn-vdot" title="Verificado">' + ic('check', 8) + '</i>' : ''}</h2><p class="cn-muted">${esc(c.r)}${c.on ? ' · <span class="cn-onl">En línea</span>' : ''}</p></div><div class="cn-hb"><button class="cn-ib" data-cn="call" data-v="${c.id}" aria-label="Llamar a ${esc(c.n)}">${ic('phone', 20)}</button><button class="cn-ib" data-cn="video" aria-label="Videollamada">${ic('video', 20)}</button><button class="cn-ib" data-cn="more" aria-haspopup="menu" aria-label="Más opciones">${ic('dots', 20)}</button></div>`;
  const moreClient = c => `<div class="cn-fm" role="none"><button role="menuitem" data-cn="mn" data-v="mute">${ic('bell', 17)} Silenciar notificaciones</button><button role="menuitem" data-cn="mn" data-v="profile">${ic('user', 17)} Ver perfil completo</button><button role="menuitem" data-cn="mn" data-v="docs">${ic('doc', 17)} Documentos compartidos</button><button role="menuitem" data-cn="mn" data-v="archive">${ic('archive', 17)} Archivar conversación</button><button role="menuitem" data-cn="mn" data-v="report">${ic('shield', 17)} Reportar un problema</button></div>`;
  const onMenuClient = (v, c) => {
    if (v === 'mute') return toast('Notificaciones silenciadas por 8 horas');
    if (v === 'profile') return (location.href = 'MX-SCR-505.html');
    if (v === 'docs') return (location.href = 'MX-SCR-310.html');
    if (v === 'report') return K.modal({ title: 'Reportar un problema', body: K.field('¿Qué ocurrió?', K.select('m', ['Mensaje inapropiado', 'No recibo respuesta', 'Información incorrecta', 'Otro'])) + K.field('Detalle (opcional)', '<textarea rows="3" placeholder="Cuéntanos más"></textarea>'), actions: [{ l: 'Cancelar' }, { l: 'Enviar reporte', cls: 'btn-primary', toast: 'Gracias, revisaremos tu reporte' }] });
    if (v === 'archive') return K.modal({ title: '¿Archivar esta conversación?', body: `<p>Se moverá a «Archivadas». Puedes recuperarla escribiendo de nuevo a ${esc(c.n)}.</p>`, actions: [{ l: 'Cancelar' }, { l: 'Archivar', cls: 'btn-primary', toast: 'Conversación archivada' }] });
  };

  const clientPage = (solo) => {
    const st = K.state(), sc = K.sc(), off = st === 'offline', ok = st === 'normal' || off;
    const convs = CL(); const unread = convs.reduce((a, c) => a + c.unread, 0);
    const qc = new URLSearchParams(location.search).get('c');
    CUR = { convs, cur: (convs.find(c => c.id === qc) || convs[0]).id, q: '', filter: 'all', tab: 'all', head: clientHead, panel: panelClient, moreMenu: moreClient, onMenu: onMenuClient };
    E.mode = 'client'; E.solo = !!solo;
    document.title = (solo ? 'Conversación' : 'Mensajes') + ' · MOVE IN';
    const c0 = byId(CUR.cur);
    K.reg('cn-tpl', { title: 'Respuestas rápidas', body: '<p class="cn-muted">Elige una y edítala antes de enviar.</p>' });
    const notes = new URLSearchParams(location.search).get('notas') === '1' && typeof scopeNotes === 'function' ? scopeNotes(sc) : '';
    const offB = off ? `<div class="cn-offb" role="status">${ic('clock', 16)} Sin conexión · mostrando tus conversaciones guardadas. Los mensajes nuevos se enviarán al reconectar.</div>` : '';
    const sheet = `<div class="cn-sheet" aria-hidden="true"><div class="cn-sheet-bg" data-cn="closesheet"></div><div class="cn-sheet-p" role="dialog" aria-modal="true" aria-label="Información de ${esc(c0.n)}"><span class="cn-grab" aria-hidden="true"></span><button class="cn-ib sm cn-sheet-x" data-cn="closesheet" aria-label="Cerrar información">${ic('x', 18)}</button><div data-cn-panel>${panelClient(c0)}</div></div></div>`;
    const body = () => solo ? `<section class="cn-card cn-thread cn-solo ${off ? 'cn-offline' : ''}"><header class="cn-th" data-cn-head><button class="cn-ib flat cn-back" data-cn="back" aria-label="Volver a mensajes">${ic('back', 22)}</button>${clientHead(c0).replace('data-cn="call"', 'data-cn="call"')}<button class="cn-ib" data-cn="info" aria-label="Ver información de ${esc(c0.n)}" style="display:none">${ic('info', 20)}</button></header><div class="cn-msgs" data-cn-msgs tabindex="0" aria-label="Mensajes con ${esc(c0.n)}" aria-live="polite">${threadHTML(c0)}</div><div class="cn-quick" role="group" aria-label="Respuestas rápidas">${['Agendar otra visita', 'Pedir documentos', '¿Qué incluye?'].map(t => `<button data-cn="quick" data-t="${t === 'Agendar otra visita' ? '¿Podemos agendar otra visita esta semana?' : t === 'Pedir documentos' ? '¿Qué documentos necesito para avanzar?' : '¿Qué incluye el precio de la propiedad?'}">${t}</button>`).join('')}</div>${composer()}${wa(c0)}</section>`
      : `<div class="cn-3col" ${off ? 'data-off' : ''}><section class="cn-card cn-listc" aria-label="Conversaciones"><header class="cn-lh"><h2>Conversaciones</h2><button class="cn-ib flat" data-cn="flt" aria-haspopup="menu" aria-label="Filtrar conversaciones">${ic('sliders', 20)}</button></header><div class="cn-list" data-cn-list role="list">${convs.map(listItem).join('')}</div></section><section class="cn-card cn-thread ${off ? 'cn-offline' : ''}" aria-label="Conversación con ${esc(c0.n)}"><header class="cn-th" data-cn-head><button class="cn-ib flat cn-back" data-cn="back" aria-label="Volver a conversaciones">${ic('back', 22)}</button>${clientHead(c0)}</header><div class="cn-msgs" data-cn-msgs tabindex="0" aria-label="Mensajes" aria-live="polite">${threadHTML(c0)}</div>${composer()}${wa(c0)}</section><aside class="cn-card cn-side3" data-cn-panel aria-label="Información del Concierge">${panelClient(c0)}</aside></div>`;
    const head = solo ? '' : `<div class="cn-top"><div><h1>Mensajes</h1><p class="cn-muted">Conversa con tu Property Concierge y recibe asesoría personalizada.</p></div><label class="cn-search">${ic('search', 18)}<input data-cn-search type="search" placeholder="Buscar conversaciones" aria-label="Buscar conversaciones"></label></div>`;
    const main = `${offB}${head}${notes}${stateBody(st, { body, skCls: solo ? 'solo' : '', home: 'MX-SCR-301.html', vt: 'Aún no tienes conversaciones', vd: 'Escribe a tu Property Concierge desde cualquier ficha de propiedad y la conversación aparecerá aquí.', sd: 'Tu cuenta aún no tiene un Concierge asignado. Solicita acceso o contacta a MOVE IN.' })}`;
    $('#app').innerHTML = `<a class="cn-skip" href="#main">Saltar al contenido</a><div class="cn-app ${solo ? 'is-solo' : ''} ${off ? 'is-off' : ''}">${sideClient(unread)}<main class="cn-main" id="main">${main}</main>${tabbar(unread)}</div>${ok && !K.state().startsWith('x') ? sheet : ''}`;
    if (ok) { bind(); if (!solo) { const r = $('.cn-3col'); } drawList(); scrollEnd(); }
    if (ok) {
      const kk = K.defs['cn-tpl']; kk.body = '<p class="cn-muted">Elige una y edítala antes de enviar.</p>';
    }
    if (ok) {
      const rows = ['¿Podemos agendar otra visita esta semana?', '¿Qué documentos necesito para avanzar?', '¿Qué incluye el precio de la propiedad?'];
      K.defs['cn-tpl'].body = rows.map(t => `<button class="cn-att" data-cn="tplins" data-t="${t}"><span><b>${t}</b></span></button>`).join('');
      K.defs['cn-tpl'].actions = [{ l: 'Cerrar' }];
    }
    /* En escritorio el modo «solo» (309) abre info como panel lateral */
    if (ok && solo) { const ib = $('[data-cn="info"]'); if (ib) ib.style.display = ''; }
  };

  MXP['MX-SCR-308'] = () => clientPage(false);
  MXP['MX-SCR-309'] = () => clientPage(true);
  window.__cn = { ic, mny, propById, foto, K, esc, byId: () => CUR, bind, pop, closeMenus, stateBody, avatar, propCard, threadHTML, composer, listItem, drawList, drawHead, drawThread, select, openSheet, closeSheet, E, setCur: o => { CUR = o; }, AG, PV, PA, PM, PS, resolveProp, panelClient, initials };
})();

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar

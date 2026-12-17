;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('publicar')<0)window.MXP={};})(); // compuerta ronda F: no borrar
// Área «publicar»: sobrescribe pantallas registrándolas en window.MXP['MX-SCR-NNN'] (se carga después de grupos/).
window.MXP = window.MXP || {};
(function () {
  'use strict';
  /* ───────── utilidades ───────── */
  const Q = new URLSearchParams(location.search);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = (s, r) => (r || document).querySelector(s);
  const qsa = (s, r) => [...(r || document).querySelectorAll(s)];
  const ESTADO = () => { const e = Q.get('estado') || 'normal'; return e === 'sinpermiso' ? 'sin-permisos' : e; };
  const money = (n, cur) => {
    const c = cur || 'MXN';
    if (typeof window.moneyAmt === 'function') return window.moneyAmt({ moneda: c }, n);
    try {
      const sym = c === 'USD' ? 'US$' : c === 'DOP' ? 'RD$' : 'MX$';
      return sym + Math.round(+n || 0).toLocaleString('es-MX');
    } catch (e) { return c + ' ' + n; }
  };
  const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const say = m => (window.toast ? window.toast(m) : null);
  const LOGO = c => `<img class="brand-logo" src="../assets/logo/MOVE-IN-redondeado-${c || 'color'}.svg" alt="MOVE IN">`;
  const P = () => window.properties || window.MOVEIN_PROPERTIES || [];
  const foto = (p, i) => '../' + (window.fotoDe ? window.fotoDe(p, i || 0) : (p.fotos || [p.imagen])[i || 0]);
  const pick = (pais, k) => { const a = P().filter(p => p.pais === pais); return a[k % a.length] || P()[0]; };
  const ico = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h7l4 4V20a.5.5 0 01-.5.5h-10.5a.5.5 0 01-.5-.5V4a.5.5 0 01.5-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3.5V8h4M9 13h6M9 16.5h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-6.5 8 6.5v8.5a.5.5 0 01-.5.5H15v-5.5H9V20H4.5a.5.5 0 01-.5-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 2H4.5zM10 20.5a2 2 0 004 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 20c.7-3.6 3.5-5.5 7-5.5s6.3 1.9 7 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5h15a.5.5 0 01.5.5v10a.5.5 0 01-.5.5H11l-4.5 3.5V16.5h-2a.5.5 0 01-.5-.5V6a.5.5 0 01.5-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 10v4.5M12 17.4v.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11.2A7 7 0 005 9.8C5 14.8 12 21 12 21z" fill="currentColor"/><circle cx="12" cy="9.8" r="2.6" fill="#fff"/></svg>',
    img: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.6" fill="currentColor"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l7 2.8v5.4c0 4.4-3 7.4-7 8.8-4-1.4-7-4.4-7-8.8V6.3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.8 12l2.2 2.2 4.2-4.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.9-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.2 8.6c.3 2.3 2.4 4.6 5 5.4l1.2-1.4-1.8-.9-.8.7c-.9-.4-1.6-1.1-2-2l.8-.8-.8-1.8z" fill="currentColor"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'
  };
  const I = (k, c) => `<span class="pub-i ${c || ''}">${ico[k] || ''}</span>`;

  /* ───────── datos de ejemplo (ficticios) ───────── */
  const HOY = new Date(2026, 11, 9);
  const fdate = d => d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', '');
  const addDays = n => new Date(HOY.getTime() + n * 864e5);
  const ST = {
    borrador: ['Borrador', 'neutral'], revision: ['En revisión', 'info'], cambios: ['Cambios solicitados', 'warn'],
    aprobada: ['Aprobada', 'ok'], publicada: ['Publicada', 'ok'], rechazada: ['Rechazada', 'bad'], vencida: ['Mandato vencido', 'bad']
  };
  const badge = (k, txt) => `<span class="pub-badge pub-b-${(ST[k] || ['', 'neutral'])[1]}">${esc(txt || (ST[k] || [k])[0])}</span>`;
  const REQS = [
    { id: 'SOL-2041', k: 0, pais: 'MX', cur: 'MXN', op: 'Venta', precio: 18500000, zona: 'Lomas de Chapultepec', ciudad: 'Ciudad de México', rec: 4, ban: 4.5, m2: 420, estado: 'revision', enviada: -3, mandato: null, vig: 12, owner: 'Propietaria A' },
    { id: 'SOL-2037', k: 2, pais: 'MX', cur: 'MXN', op: 'Renta', precio: 28000, zona: 'Roma Norte', ciudad: 'Ciudad de México', rec: 2, ban: 2, m2: 96, estado: 'cambios', enviada: -9, mandato: null, vig: 12, owner: 'Propietaria A' },
    { id: 'SOL-2029', k: 3, pais: 'DO', cur: 'USD', op: 'Venta', precio: 1250000, zona: 'Cap Cana', ciudad: 'Punta Cana', rec: 5, ban: 5.5, m2: 610, estado: 'publicada', enviada: -150, mandato: 27, vig: 12, vistas: 1840, guard: 96, cont: 22, owner: 'Propietaria A' },
    { id: 'SOL-2018', k: 5, pais: 'MX', cur: 'MXN', op: 'Venta', precio: 12900000, zona: 'Polanco', ciudad: 'Ciudad de México', rec: 3, ban: 3.5, m2: 248, estado: 'publicada', enviada: -310, mandato: 214, vig: 12, vistas: 3260, guard: 188, cont: 41, owner: 'Propietaria A' },
    { id: 'SOL-2044', k: 6, pais: 'DO', cur: 'USD', op: 'Renta', precio: 1450, zona: 'Vista Cana', ciudad: 'Punta Cana', rec: 1, ban: 1, m2: 58, estado: 'borrador', enviada: null, mandato: null, vig: 6, owner: 'Propietaria A' },
    { id: 'SOL-1987', k: 8, pais: 'MX', cur: 'MXN', op: 'Venta', precio: 7450000, zona: 'Condesa', ciudad: 'Ciudad de México', rec: 2, ban: 2, m2: 118, estado: 'vencida', enviada: -420, mandato: -12, vig: 12, vistas: 2210, guard: 120, cont: 18, owner: 'Propietaria A' }
  ];
  const TIT = { 'SOL-2041': 'Casa con jardín en Lomas de Chapultepec', 'SOL-2037': 'Departamento con terraza en Roma Norte', 'SOL-2029': 'Villa frente al campo de golf en Cap Cana', 'SOL-2018': 'Penthouse con vista al parque en Polanco', 'SOL-2044': 'Apartamento amueblado en Vista Cana', 'SOL-1987': 'Departamento remodelado en Condesa', 'SOL-2043': 'Departamento de lujo en Polanco', 'SOL-2040': 'Casa familiar en Bávaro', 'SOL-2033': 'Casa con patio en Coyoacán', 'SOL-2030': 'Apartamento en Punta Cana Village' };
  REQS.forEach(r => { r.p = pick(r.pais, r.k); r.titulo = TIT[r.id] || r.p.titulo; });
  const decisiones = () => LS.get('pub-decisiones', {});
  const estadoDe = r => decisiones()[r.id] || r.estado;
  const mandatoTxt = r => r.mandato == null ? 'Sin mandato activo' : r.mandato < 0 ? `Venció hace ${-r.mandato} días` : r.mandato <= 30 ? `Vence en ${r.mandato} días` : `Vigente · vence ${fdate(addDays(r.mandato))}`;
  const mandatoCls = r => r.mandato == null ? 'neutral' : r.mandato < 0 ? 'bad' : r.mandato <= 30 ? 'warn' : 'ok';

  /* ───────── modal / drawer ───────── */
  function modal(html, opts) {
    opts = opts || {};
    const prev = qs('.pub-overlay'); if (prev) prev.remove();
    const ov = document.createElement('div'); ov.className = 'pub-overlay' + (opts.drawer ? ' pub-drawer' : '');
    ov.innerHTML = `<div class="pub-dialog" role="dialog" aria-modal="true" aria-label="${esc(opts.label || 'Diálogo')}" tabindex="-1"><button class="pub-x" aria-label="Cerrar" data-close>${ico.x}</button>${html}</div>`;
    document.body.append(ov);
    const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-close]')) close(); });
    const d = qs('.pub-dialog', ov); d.focus();
    return { el: ov, close, d };
  }

  /* ───────── estados (carga / vacío / error / sin permisos / offline) ───────── */
  function stateBlock(st, ctx) {
    ctx = ctx || {};
    const M = {
      vacio: ['Todavía no hay nada aquí', ctx.vacio || 'Cuando tengas actividad, aparecerá en esta pantalla.', ctx.cta || ['Crear solicitud', 'MX-SCR-402.html']],
      error: ['No pudimos cargar esta información', 'Revisa tu conexión e inténtalo de nuevo. Tus datos no se perdieron.', ['Reintentar', location.pathname.split('/').pop()]],
      'sin-permisos': ['No tienes acceso a esta sección', 'Tu perfil no incluye este módulo. Solicita acceso a tu contacto en MOVE IN.', ['Volver al inicio', ctx.home || 'MX-SCR-401.html']],
      offline: ['Estás sin conexión', 'Puedes revisar lo guardado en este dispositivo. Los cambios se enviarán cuando vuelva la señal.', ['Reintentar', location.pathname.split('/').pop()]]
    };
    if (st === 'carga') return `<div class="pub-skel" aria-busy="true" aria-label="Cargando"><div class="pub-sk" style="height:34px;width:42%"></div><div class="pub-skrow">${[1, 2, 3].map(() => '<div class="pub-sk" style="height:96px"></div>').join('')}</div><div class="pub-sk" style="height:190px"></div><div class="pub-sk" style="height:190px"></div></div>`;
    const m = M[st] || M.error;
    const icon = { vacio: 'home', error: 'alert', 'sin-permisos': 'lock', offline: 'alert' }[st] || 'alert';
    return `<div class="pub-state" role="status">${I(icon, 'pub-state-ico')}<h2>${m[0]}</h2><p>${m[1]}</p><a class="pub-btn pub-btn-dark" href="${m[2][1]}">${m[2][0]}</a></div>`;
  }

  /* ───────── shell del portal del propietario ───────── */
  const OWN = [['401', 'Resumen', 'grid'], ['402', 'Nueva solicitud', 'plus'], ['404', 'Mis propiedades', 'home'], ['405', 'Mandatos', 'cal'], ['406', 'Documentos privados', 'lock'], ['407', 'Perfil', 'user']];
  function ownerShell(id, title, sub, inner, opts) {
    opts = opts || {};
    const act = opts.active || id;
    const st = ESTADO();
    const body = st === 'normal' ? inner : stateBlock(st, opts.state);
    const nav = OWN.map(n => `<a class="pub-nav-i ${n[0] === act ? 'on' : ''}" href="MX-SCR-${n[0]}.html" ${n[0] === act ? 'aria-current="page"' : ''}>${I(n[2])}<span>${n[1]}</span></a>`).join('');
    const tab = OWN.filter(n => n[0] !== '406').map(n => `<a class="pub-tab ${n[0] === act ? 'on' : ''}" href="MX-SCR-${n[0]}.html">${I(n[2])}<span>${n[1].replace('Nueva solicitud', 'Nueva').replace('Mis propiedades', 'Propiedades')}</span></a>`).join('');
    document.body.classList.add('pub-body');
    qs('#app').innerHTML = `
    ${st === 'offline' ? '<div class="pub-offline" role="status">Sin conexión · mostrando datos guardados en este dispositivo</div>' : ''}
    <div class="pub-owner">
      <header class="pub-top"><a class="pub-logo" href="MX-SCR-401.html" aria-label="MOVE IN · Portal del propietario">${LOGO()}</a><span class="pub-portal">Portal del propietario</span><div class="pub-top-r"><a class="pub-link" href="MX-SCR-119.html">Cómo funciona</a><button class="pub-icon-btn" data-act="notif" aria-label="Avisos (2)">${I('bell')}<i class="pub-dot">2</i></button><button class="pub-avatar" data-act="menu" aria-label="Cuenta">PA</button></div></header>
      <aside class="pub-side" aria-label="Navegación del portal"><nav>${nav}</nav><div class="pub-help"><b>¿Necesitas ayuda?</b><p>Tu contacto en MOVE IN responde en horario laboral.</p><button class="pub-btn pub-btn-line pub-btn-sm" data-act="ayuda">${I('chat')} Escribir</button></div></aside>
      <main class="pub-main" id="pub-main"><div class="pub-head"><div><p class="pub-eyebrow">${opts.eyebrow || 'Portal del propietario'}</p><h1>${title}</h1>${sub ? `<p class="pub-sub">${sub}</p>` : ''}</div><div class="pub-head-r">${st === 'normal' && opts.cta ? opts.cta : ''}</div></div>${window.scopeNotes && opts.sc ? scopeSafe(opts.sc) : ''}${body}</main>
      <nav class="pub-tabbar" aria-label="Navegación móvil">${tab}</nav>
    </div>`;
    bindOwner();
  }
  function scopeSafe(id) { try { const sc = (window.MOVEIN_INVENTORY || []).find(s => s.id === id); return sc ? window.scopeNotes(sc) : ''; } catch (e) { return ''; } }
  function bindOwner() {
    document.addEventListener('click', ownerClicks, { once: false });
  }
  if (!window.__pubClicks) {
    window.__pubClicks = true;
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b || !b.closest('.pub-owner,.pub-cms,.pub-overlay,.pub-land')) return;
      const a = b.dataset.act;
      if (a === 'notif') modal(`<h2>Avisos</h2><ul class="pub-notes"><li>${I('cal')}<div><b>Mandato por vencer</b><p>Villa en Cap Cana vence en 27 días. Renuévalo para mantenerla publicada.</p><a href="MX-SCR-405.html">Renovar mandato</a></div></li><li>${I('chat')}<div><b>Observación del moderador</b><p>Solicitud SOL-2037: falta la planta arquitectónica.</p><a href="MX-SCR-403.html?id=SOL-2037">Responder</a></div></li></ul>`, { label: 'Avisos' });
      else if (a === 'menu') modal(`<h2>Propietaria A</h2><p class="pub-muted">contacto@ejemplo.com</p><div class="pub-stack"><a class="pub-btn pub-btn-line" href="MX-SCR-407.html">Mi perfil</a><a class="pub-btn pub-btn-line" href="MX-SCR-406.html">Documentos privados</a><button class="pub-btn pub-btn-dark" data-close onclick="toast('Sesión cerrada (demostración)');setTimeout(()=>location.href='MX-SCR-119.html',900)">Cerrar sesión</button></div>`, { label: 'Cuenta' });
      else if (a === 'ayuda') modal(`<h2>Contacta con MOVE IN</h2><p class="pub-muted">Completa el formulario para solicitar ayuda con tu propiedad.</p><div class="pub-stack"><a class="pub-btn pub-btn-dark" href="MX-SCR-112.html">Ir al formulario de contacto</a></div>`, { label: 'Ayuda' });
    });
  }
  function ownerClicks() {}

  /* helper de tarjeta de propiedad compacta */
  const thumb = (r, cls) => `<img class="pub-thumb ${cls || ''}" src="${(r.fotos && r.fotos[0]) || foto(r.p, 0)}" alt="${esc(r.titulo)}">`;

  /* ═════ MX-SCR-119 · Landing «Publica tu propiedad» ═════ */
  window.MXP['MX-SCR-119'] = () => {
    const st = ESTADO();
    document.body.classList.add('pub-body');
    const nav = window.publicNav ? window.publicNav() : '';
    const mxp = pick('MX', 1), dop = pick('DO', 3), mxp2 = pick('MX', 4);
    const steps = [
      ['Cuéntanos de tu propiedad', 'Completa el asistente guiado con datos, ubicación aproximada en mapa, fotos y vigencia. Guarda tu borrador en cualquier paso.', 'home'],
      ['Verificación humana MOVE IN', 'Nuestro equipo revisa los datos y documentos privados en ~2 días hábiles para asegurar un catálogo confiable y transparente.', 'shield'],
      ['Publicamos y acompañamos', 'Tu propiedad sale al mapa con tu Property Concierge asignado para filtrar consultas, coordinar visitas y mostrarte desempeño.', 'eye']
    ];
    const faq = [
      ['¿Cuánto tarda la revisión?', 'En promedio 2 días hábiles. Verás cada cambio de estado en tu portal y por correo.'],
      ['¿Quién ve mis documentos?', 'Solo el equipo autorizado de MOVE IN. Los documentos privados nunca se publican ni se comparten con compradores.'],
      ['¿Qué es el mandato?', 'Es el acuerdo que nos autoriza a promocionar tu propiedad durante una vigencia. Al vencer sin renovación, el anuncio se despublica automáticamente.'],
      ['¿Puedo publicar en México y en Punta Cana?', 'Sí. Cada propiedad se publica en la moneda del país donde se encuentra (MXN, USD o DOP).'],
      ['¿Tiene costo publicar?', 'Las condiciones comerciales se acuerdan en el mandato. El envío de la solicitud no tiene costo.']
    ];
    const sample = (p, tag) => `<a class="pub-sample" href="MX-SCR-107.html?id=${p.id}"><img src="${foto(p, 0)}" alt="${esc(p.titulo)}"><b>${money(p.precio, p.moneda)}${p.tipo === 'renta' ? ' / mes' : ''}</b><span>${esc(p.zona)} · ${esc(p.paisNombre)}</span><i>${tag}</i></a>`;
    const content = st === 'normal' ? `
      <section class="pub-hero">
        <div class="pub-hero-txt"><p class="pub-eyebrow">PARA PROPIETARIOS · MÉXICO Y PUNTA CANA</p><h1>Publica tu propiedad con respaldo de MOVE IN</h1><p class="pub-lead">Envía tu solicitud en minutos, nosotros la verificamos y la mostramos a compradores e inquilinos reales con acompañamiento de principio a fin.</p>
          <div class="pub-cta-row"><a class="pub-btn pub-btn-red pub-btn-pill pub-btn-lg" href="MX-SCR-402.html">Publica tu propiedad ${I('arrow')}</a><a class="pub-btn pub-btn-line pub-btn-pill pub-btn-lg" href="MX-SCR-401.html">Ya tengo cuenta · Ver panel</a></div>
          <ul class="pub-trust"><li>${I('shield')} Documentos privados cifrados</li><li>${I('clock')} Revisión en ~2 días hábiles</li><li>${I('check')} Sin costo por enviar</li></ul></div>
        <div class="pub-hero-vis" aria-hidden="false">${sample(dop, 'Cap Cana · publicada')}${sample(mxp, 'CDMX · publicada')}<div class="pub-float"><span class="pub-dot-ok"></span><div><b>Solicitud aprobada</b><small>Tu anuncio ya está en el mapa</small></div></div></div>
      </section>
      <section class="pub-sec" id="proceso"><div class="pub-sec-h"><p class="pub-eyebrow">CÓMO FUNCIONA</p><h2>Tres pasos claros hasta publicar</h2><p>Cada propiedad pasa por una revisión humana antes de salir publicada. Es lo que mantiene el catálogo confiable.</p></div>
        <ol class="pub-steps pub-steps-3">${steps.map((s, i) => `<li><span class="pub-step-n">0${i + 1}</span>${I(s[2], 'pub-step-i')}<h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></section>
      <section class="pub-sec pub-split"><div><p class="pub-eyebrow">ESTADOS CLAROS</p><h2>Siempre sabes en qué punto está tu solicitud</h2><p>Desde el borrador hasta la publicación, cada estado tiene un significado y una siguiente acción.</p>
          <div class="pub-flow">${['borrador', 'revision', 'cambios', 'aprobada', 'publicada'].map(k => badge(k)).join('<span class="pub-sep"></span>')}</div>
          <ul class="pub-checks"><li>${I('check')} Observaciones del moderador con respuesta directa</li><li>${I('check')} Aviso 30 días antes de que venza el mandato</li><li>${I('check')} Despublicación automática si el mandato vence</li></ul></div>
        <div class="pub-card pub-mini"><div class="pub-mini-h"><b>Solicitud SOL-2037</b>${badge('cambios')}</div><p class="pub-muted">Roma Norte · Renta</p><div class="pub-quote">${I('chat')}<p><b>Moderador:</b> Falta la planta arquitectónica y una foto de la cocina. Súbelas y reenviamos a revisión.</p></div><a class="pub-btn pub-btn-dark pub-btn-pill pub-btn-sm" href="MX-SCR-403.html?id=SOL-2037">Ver detalle de solicitud</a></div></section>
      <section class="pub-sec"><div class="pub-sec-h"><p class="pub-eyebrow">TENDRÁS A LA MANO</p><h2>Lo que necesitas para enviar tu solicitud</h2></div>
        <div class="pub-req">${[['home', 'Datos de la propiedad', 'Tipo, operación, precio en la moneda del país, superficie y amenidades.'], ['img', 'Mínimo 5 fotos', 'Luz natural, horizontales y de buena calidad. Puedes añadir video o recorrido.'], ['lock', 'Documentos privados', 'Escritura o título, identificación y comprobantes. Solo los ve el equipo autorizado.'], ['cal', 'Mandato y vigencia', 'Elige 6, 12 o 18 meses de vigencia y acepta los términos.']].map(r => `<div class="pub-card">${I(r[0], 'pub-req-i')}<h3>${r[1]}</h3><p>${r[2]}</p></div>`).join('')}</div></section>
      <section class="pub-sec"><div class="pub-sec-h"><p class="pub-eyebrow">PROPIEDADES PUBLICADAS</p><h2>Se verán así en MOVE IN</h2></div><div class="pub-samples">${sample(mxp, 'Venta')}${sample(dop, 'Venta')}${sample(mxp2, P().length ? 'Renta' : '')}</div></section>
      <section class="pub-sec pub-faq-sec"><div class="pub-sec-h"><h2>Preguntas frecuentes</h2></div><div class="pub-faq">${faq.map((f, i) => `<details ${i === 0 ? 'open' : ''}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section>
      <section class="pub-band"><div><h2>¿Listo para publicar?</h2><p>Empieza ahora y guarda tu avance. Si prefieres hablar con alguien, te acompañamos.</p></div><div class="pub-cta-row"><a class="pub-btn pub-btn-red pub-btn-pill pub-btn-lg" href="MX-SCR-402.html">Publica tu propiedad</a><button class="pub-btn pub-btn-wht pub-btn-pill pub-btn-lg" data-act="ayuda">Hablar con MOVE IN</button></div></section>`
      : `<div class="pub-narrow">${stateBlock(st, { vacio: 'No hay contenido disponible por ahora.', cta: ['Ir al inicio', 'MX-SCR-101.html'], home: 'MX-SCR-101.html' })}</div>`;
    qs('#app').innerHTML = `${st === 'offline' ? '<div class="pub-offline" role="status">Sin conexión · mostrando contenido guardado</div>' : ''}<div class="pub-land">${nav}<main>${content}</main>${window.footer ? window.footer() : ''}</div>`;
  };

  /* ═════ MX-SCR-401 · Dashboard del propietario ═════ */
  window.MXP['MX-SCR-401'] = () => {
    const renov = LS.get('pub-renov', {});
    const rs = ALL().filter(r => r.owner === 'Propietaria A').map(r => ({ ...r, e: estadoDe(r), mandato: r.mandato != null ? r.mandato + (renov[r.id] || 0) : null }));
    const cnt = k => rs.filter(r => r.e === k).length;
    const aviso = rs.filter(r => r.mandato != null && r.mandato <= 30);
    const totalVistas = rs.reduce((s, r) => s + (r.vistas || 0), 0);
    const totalCont = rs.reduce((s, r) => s + (r.cont || 0), 0);
    const stats = [['Solicitudes', rs.length, 'MX-SCR-404.html'], ['En revisión', cnt('revision'), 'MX-SCR-404.html?f=revision'], ['Cambios solicitados', cnt('cambios'), 'MX-SCR-404.html?f=cambios'], ['Publicadas', cnt('publicada'), 'MX-SCR-404.html?f=publicada']];
    const insights = [
      { ic: 'eye', tag: 'Desempeño · 30 días', title: `${totalVistas.toLocaleString('es-MX')} vistas y ${totalCont} contactos`, desc: 'Tus propiedades publicadas reciben 18% más vistas que el promedio de la zona.', cta: 'Ver propiedades', href: 'MX-SCR-404.html?f=publicada', img: rs.find(x => x.e === 'publicada') },
      { ic: 'img', tag: 'Consejo para destacar', title: 'Sube la planta arquitectónica en SOL-2037', desc: 'Los anuncios con plano y al menos 8 fotos claras reciben hasta 25% más solicitudes de visita.', cta: 'Responder', href: 'MX-SCR-403.html?id=SOL-2037', img: rs.find(x => x.id === 'SOL-2037') },
      { ic: 'cal', tag: 'Vigencia de mandatos', title: aviso.length ? `${aviso.length} mandato${aviso.length > 1 ? 's requieren' : ' requiere'} atención` : 'Todos tus mandatos están vigentes', desc: aviso.length ? 'Renueva antes del vencimiento para no perder posicionamiento en el mapa.' : 'Te avisaremos 30 días antes de cada vencimiento.', cta: 'Gestionar', href: 'MX-SCR-405.html', img: null }
    ];
    const inner = `
      <div class="pub-stats">${stats.map(s => `<a class="pub-stat" href="${s[2]}"><strong>${s[1]}</strong><span>${s[0]}</span></a>`).join('')}</div>
      <section class="pub-insights" aria-label="Desempeño y consejos">
        ${insights.map(x => `<a class="mx-insight-card pub-ins" href="${x.href}">${x.img ? `<img class="pub-ins-img" src="${(x.img.fotos && x.img.fotos[0]) || foto(x.img.p, 0)}" alt="">` : `<span class="pub-ins-ic">${I(x.ic)}</span>`}<div class="pub-ins-b"><small>${x.tag}</small><b>${x.title}</b><p>${x.desc}</p></div><span class="mx-sec-arrow" aria-hidden="true">${I('arrow')}</span></a>`).join('')}
      </section>
      ${aviso.length ? `<div class="pub-alerts">${aviso.map(r => `<div class="pub-alert pub-alert-${r.mandato < 0 ? 'bad' : 'warn'}">${I('alert')}<div><b>${r.mandato < 0 ? 'Mandato vencido' : 'Mandato por vencer'} · ${esc(r.zona)}</b><p>${esc(r.titulo)} · ${mandatoTxt(r)}${r.mandato < 0 ? '. El anuncio fue despublicado.' : '.'}</p></div><a class="pub-btn pub-btn-dark pub-btn-sm" href="MX-SCR-405.html?id=${r.id}">Renovar</a></div>`).join('')}</div>` : ''}
      <div class="pub-grid2">
        <section class="pub-card"><div class="pub-card-h"><h2>Mis solicitudes</h2><a class="pub-link" href="MX-SCR-404.html">Ver todas</a></div>
          <ul class="pub-list">${rs.slice(0, 6).map(r => `<li><a href="MX-SCR-403.html?id=${encodeURIComponent(r.id)}">${thumb(r)}<div class="pub-li-t"><b>${esc(r.titulo)}</b><span>${esc(r.id)} · ${esc(r.zona)} · ${r.op} · ${money(r.precio, r.cur)}${r.op === 'Renta' ? '/mes' : ''}</span></div>${badge(r.e)}</a></li>`).join('')}</ul></section>
        <aside class="pub-col">
          <section class="pub-card pub-cta-card"><h2>¿Otra propiedad?</h2><p>Envía una nueva solicitud en unos minutos. Guardamos tu avance automáticamente.</p><a class="pub-btn pub-btn-red pub-btn-pill" href="MX-SCR-402.html">${I('plus')} Nueva solicitud</a></section>
          <section class="pub-card"><h2>Actividad reciente</h2><ul class="pub-tl">
            ${rs[0] && rs[0].enviada === 0 ? `<li><i class="pub-tl-d info"></i><div><b>Solicitud enviada</b><p>${esc(rs[0].id)} · hoy</p></div></li>` : ''}
            <li><i class="pub-tl-d warn"></i><div><b>Cambios solicitados</b><p>SOL-2037 · hace 2 días</p></div></li>
            <li><i class="pub-tl-d info"></i><div><b>Solicitud enviada</b><p>SOL-2041 · hace 3 días</p></div></li>
            <li><i class="pub-tl-d ok"></i><div><b>Propiedad publicada</b><p>SOL-2029 · Cap Cana</p></div></li></ul></section>
        </aside>
      </div>`;
    ownerShell('401', 'Hola, Propietaria A', 'Resumen de tus solicitudes, desempeño y avisos de mandato.', inner, { cta: '<a class="pub-btn pub-btn-red pub-btn-pill" href="MX-SCR-402.html">' + I('plus') + ' Nueva solicitud</a>', state: { vacio: 'Aún no has enviado solicitudes. Publica tu primera propiedad.' } });
  };

  /* ═════ MX-SCR-402 · Asistente de nueva solicitud (7 pasos) ═════ */
  const STEPS = [['Propiedad', 'home'], ['Ubicación', 'pin'], ['Características', 'grid'], ['Medios', 'img'], ['Documentos', 'lock'], ['Mandato', 'cal'], ['Revisión', 'check']];
  const AMEN = ['Piscina', 'Seguridad 24/7', 'Elevador', 'Terraza', 'Jardín', 'Gimnasio', 'Aire acondicionado', 'Cocina equipada', 'Roof garden', 'Acceso a playa', 'Casa club', 'Pet friendly'];
  const DOCS = [['escritura', 'Escritura o título de propiedad', true], ['identificacion', 'Identificación oficial del propietario', true], ['predial', 'Comprobante de predial o impuestos', true], ['plano', 'Planta arquitectónica', false]];
  const hoyLocal = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const W0 = { paso: 1, op: 'Venta', tipo: 'Casa', pais: 'MX', cur: 'MXN', titulo: '', precio: '', ciudad: '', zona: '', dir: '', lat: 19.4326, lon: -99.1332, rec: 3, ban: 2, m2: '', terreno: '', parq: 1, ano: '', amen: [], fotos: [], video: '', docs: {}, mand: 'Exclusivo', vig: 12, ini: hoyLocal(), acepto: false, veraz: false };
  const MONEDAS = { MX: ['MXN'], DO: ['USD', 'DOP'] };
  const CIUDADES = { MX: ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Querétaro'], DO: ['Punta Cana', 'Cap Cana', 'Bávaro', 'Santo Domingo'] };
  const ZONAS = { MX: ['Polanco', 'Roma Norte', 'Condesa', 'Lomas de Chapultepec', 'Coyoacán'], DO: ['Cap Cana', 'Vista Cana', 'Bávaro', 'Punta Cana Village'] };
  const CEN = { MX: [19.4326, -99.1332], DO: [18.5601, -68.3725] };
  let W = Object.assign({}, W0, LS.get('pub-borrador', {}));
  let ERR = {};
  const FOTOS_EJ = () => { const a = P().filter(p => p.pais === W.pais); const out = []; a.slice(0, 3).forEach(p => (p.fotos || [p.imagen]).slice(0, 3).forEach((f, i) => out.push(foto(p, i)))); return out.slice(0, 8); };
  const save = () => LS.set('pub-borrador', W);
  function validar(n) {
    const e = {}; const num = v => v !== '' && v != null && !isNaN(+v) && +v > 0;
    if (n === 1) { if (!W.titulo.trim() || W.titulo.trim().length < 10) e.titulo = 'Escribe un título de al menos 10 caracteres.'; if (!num(W.precio)) e.precio = 'Indica un precio mayor a cero.'; }
    if (n === 2) { if (!W.ciudad) e.ciudad = 'Elige la ciudad.'; if (!W.zona) e.zona = 'Elige la zona o colonia.'; if (!W.dir.trim()) e.dir = 'Indica calle y número aproximado (no se publica completa).'; }
    if (n === 3) { if (!num(W.m2)) e.m2 = 'Indica los m² de construcción.'; if (W.ano && (+W.ano < 1900 || +W.ano > new Date().getFullYear() + 1)) e.ano = `Año entre 1900 y ${new Date().getFullYear() + 1}.`; if (!(+W.rec >= 0)) e.rec = 'Valor no válido.'; }
    if (n === 4) { if (W.fotos.length < 5) e.fotos = `Sube al menos 5 fotos (llevas ${W.fotos.length}).`; if (W.video && !/^https?:\/\//i.test(W.video)) e.video = 'El enlace debe empezar con https://'; }
    if (n === 5) { DOCS.filter(d => d[2]).forEach(d => { if (!W.docs[d[0]]) e['d_' + d[0]] = 'Documento requerido.'; }); }
    if (n === 6) { if (!W.ini || W.ini < hoyLocal()) e.ini = 'Elige una fecha de inicio de hoy en adelante.'; if (!W.acepto) e.acepto = 'Debes aceptar los términos del mandato.'; }
    if (n === 7) { if (!W.veraz) e.veraz = 'Confirma que la información es veraz.'; }
    return e;
  }
  const fld = (k, label, input, hint) => `<div class="pub-f ${ERR[k] ? 'err' : ''}"><label for="f_${k}">${label}</label>${input}${hint && !ERR[k] ? `<small>${hint}</small>` : ''}${ERR[k] ? `<small class="pub-err" role="alert" id="e_${k}">${I('alert')} ${ERR[k]}</small>` : ''}</div>`;
  const inp = (k, type, ph, extra) => `<input id="f_${k}" data-k="${k}" type="${type}" value="${esc(W[k])}" placeholder="${ph || ''}" ${ERR[k] ? `aria-invalid="true" aria-describedby="e_${k}"` : ''} ${extra || ''}>`;
  const sel = (k, opts) => `<select id="f_${k}" data-k="${k}" ${ERR[k] ? 'aria-invalid="true"' : ''}><option value="">Selecciona…</option>${opts.map(o => `<option ${String(W[k]) === String(o) ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
  const seg = (k, opts) => `<div class="pub-seg" role="radiogroup">${opts.map(o => `<button type="button" role="radio" aria-checked="${String(W[k]) === String(o[0])}" class="${String(W[k]) === String(o[0]) ? 'on' : ''}" data-seg="${k}" data-v="${o[0]}">${o[1] || o[0]}</button>`).join('')}</div>`;
  function paso(n) {
    if (n === 1) return `<h2>Datos de la propiedad</h2><p class="pub-muted">Empecemos por lo básico. Podrás editarlo antes de enviar.</p>
      <div class="pub-row"><div class="pub-f"><label>Operación</label>${seg('op', [['Venta'], ['Renta']])}</div><div class="pub-f"><label>País</label>${seg('pais', [['MX', 'México'], ['DO', 'Punta Cana · RD']])}</div></div>
      <div class="pub-row">${fld('tipo', 'Tipo de inmueble', sel('tipo', ['Casa', 'Departamento', 'Villa', 'Penthouse', 'Terreno']).replace('<option value="">Selecciona…</option>', ''))}
      ${fld('precio', `Precio solicitado${W.op === 'Renta' ? ' (por mes)' : ''}`, `<div class="pub-money"><select id="f_cur" data-k="cur" aria-label="Moneda">${MONEDAS[W.pais].map(c => `<option ${W.cur === c ? 'selected' : ''}>${c}</option>`).join('')}</select>${inp('precio', 'number', 'Ej. 4500000', 'min="1" inputmode="numeric"')}</div>`, 'El precio se publica en la moneda que elijas.')}</div>
      ${fld('titulo', 'Título del anuncio', inp('titulo', 'text', 'Ej. Casa con jardín cerca de parques', 'maxlength="90"'), 'Mínimo 10 caracteres. Sé específico y breve.')}`;
    if (n === 2) return `<h2>Ubicación</h2><p class="pub-muted">Coloca el pin donde está la propiedad. Al público le mostramos una zona aproximada.</p>
      <div class="pub-row">${fld('ciudad', 'Ciudad', sel('ciudad', CIUDADES[W.pais]))}${fld('zona', 'Zona o colonia', sel('zona', ZONAS[W.pais]))}</div>
      ${fld('dir', 'Calle y número', inp('dir', 'text', 'Ej. Calle Ejemplo 123'), 'Solo la ve el equipo de MOVE IN.')}
      <div class="pub-f"><label>Pin en el mapa</label><div class="pub-map" id="pub-map" role="application" aria-label="Mapa para colocar el pin"><div class="pub-map-fb">${I('pin')}<span>Arrastra el pin o toca el mapa</span></div></div><small>Coordenadas: <b id="pub-coords">${(+W.lat).toFixed(4)}, ${(+W.lon).toFixed(4)}</b> · <button type="button" class="pub-link pub-lk" data-act2="centrar">Centrar en la zona</button></small></div>`;
    if (n === 3) return `<h2>Características</h2><p class="pub-muted">Estos datos aparecen en la ficha pública.</p>
      <div class="pub-row3">${[['rec', 'Recámaras'], ['ban', 'Baños'], ['parq', 'Estacionamientos']].map(c => fld(c[0], c[1], `<div class="pub-step"><button type="button" data-st="${c[0]}" data-d="-1" aria-label="Menos ${c[1]}">–</button><output>${W[c[0]]}</output><button type="button" data-st="${c[0]}" data-d="1" aria-label="Más ${c[1]}">+</button></div>`)).join('')}</div>
      <div class="pub-row3">${fld('m2', 'Construcción (m²)', inp('m2', 'number', '120', 'min="1"'))}${fld('terreno', 'Terreno (m²)', inp('terreno', 'number', '200', 'min="0"'), 'Opcional')}${fld('ano', 'Año de construcción', inp('ano', 'number', '2020'), 'Opcional')}</div>
      <div class="pub-f"><label>Amenidades</label><div class="pub-chips">${AMEN.map(a => `<button type="button" class="pub-chip ${W.amen.includes(a) ? 'on' : ''}" aria-pressed="${W.amen.includes(a)}" data-amen="${a}">${a}</button>`).join('')}</div></div>`;
    if (n === 4) return `<h2>Fotos y video</h2><p class="pub-muted">Mínimo 5 fotos. La primera será la portada; arrastra o usa las flechas para reordenar.</p>
      ${ERR.fotos ? `<p class="pub-err pub-err-b" role="alert">${I('alert')} ${ERR.fotos}</p>` : ''}
      <div class="pub-gal">${W.fotos.map((f, i) => `<figure class="pub-ph"><img src="${f}" alt="Foto ${i + 1}">${i === 0 ? '<b class="pub-cover">Portada</b>' : ''}<div class="pub-ph-a"><button type="button" data-ph="up" data-i="${i}" aria-label="Mover antes" ${i === 0 ? 'disabled' : ''}>←</button><button type="button" data-ph="del" data-i="${i}" aria-label="Quitar foto">${ico.x}</button></div></figure>`).join('')}<button type="button" class="pub-ph pub-ph-add" data-ph="add">${I('plus')}<span>Agregar fotos de ejemplo</span></button></div>
      ${fld('video', 'Video o recorrido 360 (opcional)', inp('video', 'url', 'https://…'), 'Enlace de YouTube, Vimeo o Matterport.')}`;
    if (n === 5) return `<h2>Documentos privados</h2><p class="pub-muted">${I('lock')} Solo el equipo autorizado de MOVE IN puede verlos. Nunca se publican.</p>
      <div class="pub-docs">${DOCS.map(d => { const f = W.docs[d[0]]; return `<div class="pub-doc ${ERR['d_' + d[0]] ? 'err' : ''} ${f ? 'ok' : ''}">${I(f ? 'check' : 'doc', 'pub-doc-i')}<div><b>${d[1]}${d[2] ? '' : ' <em>(opcional)</em>'}</b><span>${f ? esc(f) : ERR['d_' + d[0]] ? `<span class="pub-err">${ERR['d_' + d[0]]}</span>` : 'PDF, JPG o PNG · máx. 10 MB'}</span></div>${f ? `<button type="button" class="pub-btn pub-btn-line pub-btn-sm" data-doc="${d[0]}" data-a="del">Quitar</button>` : `<button type="button" class="pub-btn pub-btn-dark pub-btn-sm" data-doc="${d[0]}" data-a="add">Subir</button>`}</div>`; }).join('')}</div>`;
    if (n === 6) return `<h2>Mandato y vigencia</h2><p class="pub-muted">Define el acuerdo con MOVE IN para promocionar tu propiedad.</p>
      <div class="pub-row"><div class="pub-f"><label>Tipo de mandato</label>${seg('mand', [['Exclusivo'], ['No exclusivo']])}<small>${W.mand === 'Exclusivo' ? 'Solo MOVE IN promociona la propiedad. Mejor visibilidad.' : 'Puedes trabajar con otros intermediarios.'}</small></div><div class="pub-f"><label>Vigencia</label>${seg('vig', [[6, '6 meses'], [12, '12 meses'], [18, '18 meses']])}</div></div>
      ${fld('ini', 'Fecha de inicio', inp('ini', 'date', '', `min="${hoyLocal()}"`))}
      <div class="pub-alert pub-alert-info">${I('clock')}<div><b>Vence el ${(() => { const d = new Date(W.ini + 'T00:00:00'); d.setMonth(d.getMonth() + +W.vig); return isNaN(d) ? '—' : fdate(d); })()}</b><p>Te avisamos 30 días antes. Si vence sin renovar, el anuncio se despublica automáticamente.</p></div></div>
      <label class="pub-check ${ERR.acepto ? 'err' : ''}"><input type="checkbox" data-k="acepto" ${W.acepto ? 'checked' : ''}><span>Acepto los términos del mandato y el <a href="MX-SCR-124.html" class="pub-link">aviso de privacidad</a>.</span></label>${ERR.acepto ? `<small class="pub-err" role="alert">${I('alert')} ${ERR.acepto}</small>` : ''}`;
    const row = (l, v, s) => `<div class="pub-sum-r"><span>${l}</span><b>${v || '—'}</b><button type="button" class="pub-link" data-go="${s}">Editar</button></div>`;
    return `<h2>Revisa y envía</h2><p class="pub-muted">Verifica que todo esté correcto. Tras enviar, el equipo moderará tu solicitud.</p>
      <div class="pub-sum">${row('Propiedad', `${W.tipo} en ${W.op.toLowerCase()} · ${esc(W.titulo)}`, 1)}${row('Precio', W.precio ? money(W.precio, W.cur) + (W.op === 'Renta' ? '/mes' : '') : '', 1)}${row('Ubicación', [W.zona, W.ciudad].filter(Boolean).join(', '), 2)}${row('Características', `${W.rec} rec · ${W.ban} baños · ${W.m2 || '—'} m² · ${W.amen.length} amenidades`, 3)}${row('Medios', `${W.fotos.length} fotos${W.video ? ' + video' : ''}`, 4)}${row('Documentos', `${Object.keys(W.docs).length} de ${DOCS.length} cargados`, 5)}${row('Mandato', `${W.mand} · ${W.vig} meses desde ${W.ini}`, 6)}</div>
      <label class="pub-check ${ERR.veraz ? 'err' : ''}"><input type="checkbox" data-k="veraz" ${W.veraz ? 'checked' : ''}><span>Confirmo que la información y los documentos son verídicos y que soy el propietario o cuento con facultades.</span></label>${ERR.veraz ? `<small class="pub-err" role="alert">${I('alert')} ${ERR.veraz}</small>` : ''}`;
  }
  function panelResumen() {
    const p = pick(W.pais, W.op === 'Renta' ? 5 : 1);
    const prog = Math.round(((W.paso - 1) / 7) * 100);
    return `<aside class="pub-prev"><div class="pub-card"><p class="pub-eyebrow">Vista previa</p><div class="pub-pv"><img src="${W.fotos[0] || foto(p, 0)}" alt="Vista previa"><span>${W.fotos[0] ? 'Tu portada' : 'Foto de ejemplo'}</span></div><h3>${esc(W.titulo || 'Título de tu anuncio')}</h3><p class="pub-muted">${esc([W.zona, W.ciudad].filter(Boolean).join(', ') || 'Ubicación pendiente')}</p><b class="pub-pv-p">${W.precio ? money(W.precio, W.cur) + (W.op === 'Renta' ? ' / mes' : '') : 'Precio pendiente'}</b></div>
      <div class="pub-card pub-tip"><b>${I('shield')} Consejo</b><p>${['Un buen título menciona zona y rasgo principal.', 'El pin no revela la dirección exacta al público.', 'Las amenidades mejoran tu posición en búsquedas.', 'Fotos con luz natural reciben más contactos.', 'Los documentos se revisan solo por moderación.', 'Exclusivo mejora tu visibilidad en el mapa.', 'Revisión promedio: 2 días hábiles.'][W.paso - 1]}</p></div><div class="pub-progress" aria-label="Avance"><i style="width:${prog}%"></i></div></aside>`;
  }
  function renderWizard() {
    const n = W.paso;
    const stepper = `<ol class="pub-stepper" aria-label="Pasos">${STEPS.map((s, i) => `<li class="${i + 1 === n ? 'cur' : i + 1 < n ? 'done' : ''}"><button type="button" data-go="${i + 1}" ${i + 1 > n ? 'disabled' : ''} ${i + 1 === n ? 'aria-current="step"' : ''}><span>${i + 1 < n ? ico.check : i + 1}</span><em>${s[0]}</em></button></li>`).join('')}</ol>`;
    const errs = Object.keys(ERR).length;
    const html = `<div class="pub-wiz"><div class="pub-wiz-m"><p class="pub-wiz-mt">Paso ${n} de 7 · <b>${STEPS[n - 1][0]}</b></p><div class="pub-progress"><i style="width:${(n / 7) * 100}%"></i></div></div>${stepper}
      <form class="pub-card pub-form" novalidate>${errs ? `<div class="pub-alert pub-alert-bad" role="alert">${I('alert')}<div><b>Revisa ${errs} ${errs > 1 ? 'campos' : 'campo'}</b><p>Corrige lo marcado en rojo para continuar.</p></div></div>` : ''}${paso(n)}
      <div class="pub-actions"><button type="button" class="pub-btn pub-btn-line" data-wz="back" ${n === 1 ? 'disabled' : ''}>Atrás</button><button type="button" class="pub-btn pub-btn-ghost" data-wz="draft">Guardar borrador</button><button type="button" class="pub-btn ${n === 7 ? 'pub-btn-red' : 'pub-btn-dark'}" data-wz="next">${n === 7 ? 'Enviar a revisión' : 'Continuar'} ${n < 7 ? I('arrow') : ''}</button></div></form>${panelResumen()}</div>`;
    qs('#pub-slot').innerHTML = html;
    if (n === 2) setTimeout(initPin, 0);
    const f = qs('.pub-f.err input,.pub-f.err select,.pub-check.err input'); if (f) f.focus();
  }
  let MAP = null, MK = null;
  function initPin() {
    const el = qs('#pub-map'); if (!el || !window.L) return;
    const c = [+W.lat, +W.lon];
    MAP = L.map(el, { zoomControl: true, scrollWheelZoom: false }).setView(c, 14);
    const t = mxTileLayer().addTo(MAP);
    t.on('tileload', () => { const fb = qs('.pub-map-fb', el); if (fb) fb.remove(); });
    const icon = L.divIcon({ className: 'pub-pinic', html: ico.pin, iconSize: [38, 38], iconAnchor: [19, 36] });
    MK = L.marker(c, { draggable: true, icon, keyboard: true, title: 'Pin de la propiedad' }).addTo(MAP);
    const upd = ll => { W.lat = +ll.lat.toFixed(5); W.lon = +ll.lng.toFixed(5); save(); const o = qs('#pub-coords'); if (o) o.textContent = `${W.lat.toFixed(4)}, ${W.lon.toFixed(4)}`; };
    MK.on('dragend', () => upd(MK.getLatLng()));
    MAP.on('click', e => { MK.setLatLng(e.latlng); upd(e.latlng); });
    setTimeout(() => MAP.invalidateSize(), 120);
  }
  function wizardSuccess() {
    // QA-07: persiste folio, datos y nombres de adjuntos reales en localStorage («mi-owner-sols»)
    const savedList = LS.get('mi-owner-sols', []);
    const list = Array.isArray(savedList) ? savedList : [];
    const folioId = 'SOL-' + String(2050 + list.length + (Date.now() % 40));
    const docList = Object.entries(W.docs || {}).map(([k, v]) => {
      const def = DOCS.find(d => d[0] === k);
      return { k, label: def ? def[1] : k, file: String(v) };
    });
    const rec = {
      id: folioId,
      pais: W.pais || 'MX',
      cur: W.cur || (W.pais === 'DO' ? 'USD' : 'MXN'),
      op: W.op || 'Venta',
      tipo: W.tipo || 'Casa',
      precio: +W.precio || 0,
      zona: W.zona || 'Roma Norte',
      ciudad: W.ciudad || (W.pais === 'DO' ? 'Punta Cana' : 'Ciudad de México'),
      rec: +W.rec || 0,
      ban: +W.ban || 0,
      m2: +W.m2 || 0,
      titulo: (W.titulo || '').trim() || `${W.tipo} en ${W.zona || 'tu zona'}`,
      fotos: Array.isArray(W.fotos) ? W.fotos.slice() : [],
      docs: docList,
      mand: W.mand || 'Exclusivo',
      vig: +W.vig || 12,
      ini: W.ini || hoyLocal(),
      estado: 'revision',
      enviada: 0,
      mandato: null,
      owner: 'Propietaria A'
    };
    list.unshift(rec);
    LS.set('mi-owner-sols', list);
    LS.set('pub-enviada', { id: rec.id, t: rec.titulo, z: rec.zona, op: rec.op, precio: rec.precio, cur: rec.cur });
    LS.set('pub-hilo-' + rec.id, [{ w: 'sys', t: `Solicitud ${rec.id} enviada con ${rec.fotos.length} fotos y ${docList.length} documentos`, d: 0 }]);
    W = Object.assign({}, W0);
    save();
    qs('#pub-slot').innerHTML = `<div class="pub-card pub-ok"><span class="pub-ok-i">${ico.check}</span><p class="pub-eyebrow">SOLICITUD REGISTRADA · ENTORNO DEMO</p><h2>Folio ${esc(rec.id)} en revisión</h2><p>Guardamos <b>${esc(rec.titulo)}</b> (${esc(rec.zona)} · ${esc(rec.op)} · ${money(rec.precio, rec.cur)}) junto con sus ${rec.fotos.length} fotos y ${docList.length} documentos adjuntos en este navegador.</p>
      ${docList.length ? `<ul class="pub-ok-docs">${docList.map(d => `<li>${I('doc')}<span><b>${esc(d.label)}</b> · ${esc(d.file)}</span></li>`).join('')}</ul>` : ''}
      <div class="pub-cta-row" style="justify-content:center"><a class="pub-btn pub-btn-red pub-btn-pill" href="MX-SCR-403.html?id=${encodeURIComponent(rec.id)}">Ver detalle de ${esc(rec.id)}</a><a class="pub-btn pub-btn-line pub-btn-pill" href="MX-SCR-401.html">Ir al resumen</a><a class="pub-btn pub-btn-ghost pub-btn-pill" href="MX-SCR-611.html?id=${encodeURIComponent(rec.id)}">Ver en Moderación</a></div></div>`;
    say(`Solicitud ${rec.id} guardada · visible en panel, detalle y moderación`);
    window.scrollTo(0, 0);
  }
  function bindWizard() {
    const slot = qs('#pub-slot');
    const go = n => { W.paso = Math.max(1, Math.min(7, n)); ERR = {}; save(); history.replaceState(null, '', '?paso=' + W.paso + (Q.get('estado') ? '&estado=' + Q.get('estado') : '')); renderWizard(); window.scrollTo(0, 0); };
    slot.addEventListener('input', e => { const k = e.target.dataset.k; if (!k || e.target.type === 'checkbox') return; W[k] = e.target.value; if (ERR[k]) { delete ERR[k]; } save(); });
    slot.addEventListener('change', e => {
      const k = e.target.dataset.k; if (!k) return;
      if (e.target.type === 'checkbox') { W[k] = e.target.checked; delete ERR[k]; save(); return; }
      W[k] = e.target.value; save();
      if (k === 'ciudad' || k === 'zona') { if (MAP) { const c = CEN[W.pais]; } }
    });
    slot.addEventListener('click', e => {
      const t = e.target.closest('button,[data-go]'); if (!t) return;
      if (t.dataset.seg) { const k = t.dataset.seg; W[k] = ['vig'].includes(k) ? +t.dataset.v : t.dataset.v; if (k === 'pais') { W.cur = MONEDAS[W.pais][0]; W.ciudad = ''; W.zona = ''; W.lat = CEN[W.pais][0]; W.lon = CEN[W.pais][1]; W.fotos = []; } save(); renderWizard(); return; }
      if (t.dataset.st) { const k = t.dataset.st; W[k] = Math.max(0, (+W[k] || 0) + (+t.dataset.d) * (k === 'ban' ? .5 : 1)); save(); renderWizard(); return; }
      if (t.dataset.amen) { const a = t.dataset.amen; W.amen = W.amen.includes(a) ? W.amen.filter(x => x !== a) : W.amen.concat(a); save(); renderWizard(); return; }
      if (t.dataset.ph) { const a = t.dataset.ph, i = +t.dataset.i; if (a === 'add') { const ex = FOTOS_EJ().filter(f => !W.fotos.includes(f)); W.fotos = W.fotos.concat(ex.slice(0, 6)); if (!ex.length) say('Ya agregaste todas las fotos de ejemplo'); } else if (a === 'del') W.fotos.splice(i, 1); else if (a === 'up' && i > 0) [W.fotos[i - 1], W.fotos[i]] = [W.fotos[i], W.fotos[i - 1]]; delete ERR.fotos; save(); renderWizard(); return; }
      if (t.dataset.doc) { const d = t.dataset.doc; if (t.dataset.a === 'add') W.docs[d] = d + '-ejemplo.pdf · 1.2 MB'; else delete W.docs[d]; delete ERR['d_' + d]; save(); renderWizard(); return; }
      if (t.dataset.act2 === 'centrar') { const c = CEN[W.pais]; W.lat = c[0]; W.lon = c[1]; save(); if (MAP) { MAP.setView(c, 14); MK.setLatLng(c); } const o = qs('#pub-coords'); if (o) o.textContent = c.join(', '); return; }
      if (t.dataset.go) return go(+t.dataset.go);
      if (t.dataset.wz === 'back') return go(W.paso - 1);
      if (t.dataset.wz === 'draft') { save(); return say('Borrador guardado · lo encontrarás en Mis propiedades'); }
      if (t.dataset.wz === 'next') { ERR = validar(W.paso); if (Object.keys(ERR).length) { renderWizard(); return; } if (W.paso === 7) { for (let n = 1; n < 7; n++) { const errors = validar(n); if (Object.keys(errors).length) { W.paso = n; ERR = errors; save(); renderWizard(); return; } } return wizardSuccess(); } go(W.paso + 1); }
    });
    qs('#pub-slot').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') { e.preventDefault(); qs('[data-wz=next]').click(); } });
    document.addEventListener('click', e => { const g = e.target.closest('.pub-stepper [data-go]'); });
  }
  window.MXP['MX-SCR-402'] = () => {
    const st = ESTADO(), sp = +Q.get('paso'); if (sp >= 1 && sp <= 7) W.paso = sp;
    ownerShell('402', 'Nueva solicitud de publicación', 'Completa los 7 pasos. Guardamos tu avance en este dispositivo.', '<div id="pub-slot"></div>', { state: { vacio: 'No encontramos un borrador.' }, cta: '<a class="pub-link" href="MX-SCR-404.html">Cancelar y volver</a>' });
    if (st !== 'normal') return;
    if (Q.get('demo') === 'error') { ERR = validar(W.paso); }
    renderWizard(); bindWizard();
  };

  /* ───────── datos extra y utilidades compartidas 403–407 / 610–613 ───────── */
  const EXTRA = [
    { id: 'SOL-2043', k: 9, pais: 'MX', cur: 'MXN', op: 'Renta', precio: 34000, zona: 'Polanco', ciudad: 'Ciudad de México', rec: 2, ban: 2, m2: 110, estado: 'revision', enviada: -1, mandato: null, vig: 12, owner: 'Propietario B' },
    { id: 'SOL-2040', k: 4, pais: 'DO', cur: 'USD', op: 'Venta', precio: 389000, zona: 'Bávaro', ciudad: 'Punta Cana', rec: 3, ban: 3, m2: 186, estado: 'revision', enviada: -4, mandato: null, vig: 18, owner: 'Propietario C' },
    { id: 'SOL-2033', k: 7, pais: 'MX', cur: 'MXN', op: 'Venta', precio: 9600000, zona: 'Coyoacán', ciudad: 'Ciudad de México', rec: 3, ban: 2, m2: 205, estado: 'aprobada', enviada: -14, mandato: 340, vig: 12, owner: 'Propietaria D' },
    { id: 'SOL-2030', k: 10, pais: 'DO', cur: 'DOP', op: 'Renta', precio: 85000, zona: 'Punta Cana Village', ciudad: 'Punta Cana', rec: 2, ban: 2, m2: 92, estado: 'rechazada', enviada: -21, mandato: null, vig: 6, owner: 'Propietario E' }
  ];
  EXTRA.forEach(r => { r.p = pick(r.pais, r.k); r.titulo = TIT[r.id] || r.p.titulo; });
  const ALL = () => {
    const a = REQS.concat(EXTRA);
    const saved = LS.get('mi-owner-sols', []);
    if (Array.isArray(saved) && saved.length) {
      saved.slice().reverse().forEach(s => {
        if (s && s.id && !a.find(x => x.id === s.id)) {
          a.unshift({ ...s, k: 0, p: pick(s.pais || 'MX', 0) });
        }
      });
    }
    const e = LS.get('pub-enviada', null);
    if (e && e.id && !a.find(x => x.id === e.id)) {
      const b = LS.get('pub-borrador', {});
      a.unshift({ id: e.id, k: 0, pais: b.pais || 'MX', cur: e.cur || b.cur || 'MXN', op: e.op || b.op || 'Venta', precio: +(e.precio || b.precio || 0) || 4500000, zona: e.z || b.zona || 'Roma Norte', ciudad: b.ciudad || 'Ciudad de México', rec: +b.rec || 3, ban: +b.ban || 2, m2: +b.m2 || 120, estado: 'revision', enviada: 0, mandato: null, vig: +b.vig || 12, owner: 'Propietaria A', p: pick(b.pais || 'MX', 0), titulo: e.t || b.titulo || pick('MX', 0).titulo });
    }
    return a;
  };
  const findReq = () => { const id = Q.get('id'); const a = ALL(); return a.find(r => r.id === id) || a[0]; };
  const ago = n => n == null ? '—' : n === 0 ? 'Hoy' : `Hace ${-n} ${-n === 1 ? 'día' : 'días'}`;
  const eff = r => estadoDe(r);
  const precioTxt = r => money(r.precio, r.cur) + (r.op === 'Renta' ? ' /mes' : '');
  const hilo = id => LS.get('pub-hilo-' + id, null);
  const defHilo = r => [
    { w: 'sys', t: 'Solicitud enviada', d: r.enviada == null ? null : r.enviada },
    ...(r.estado === 'cambios' ? [{ w: 'mod', t: 'Falta la planta arquitectónica y una foto de la cocina. Súbelas y reenviamos a revisión.', d: r.enviada + 3, who: 'Moderación MOVE IN' }] : []),
    ...(r.estado === 'publicada' || r.estado === 'aprobada' ? [{ w: 'sys', t: 'Solicitud aprobada', d: r.enviada + 2 }, { w: 'sys', t: 'Propiedad publicada en el sitio', d: r.enviada + 3 }] : []),
    ...(r.estado === 'rechazada' ? [{ w: 'mod', t: 'No pudimos validar la titularidad con los documentos enviados.', d: r.enviada + 2, who: 'Moderación MOVE IN' }] : [])
  ].filter(x => x.d != null);
  /* tabla responsiva: en móvil cada fila pasa a tarjeta */
  const tbl = (cols, rows, cls) => `<div class="pub-tbl ${cls || ''}" role="table"><div class="pub-tr pub-th" role="row" style="--c:${cols.map(c => c[1]).join(' ')}">${cols.map(c => `<span role="columnheader">${c[0]}</span>`).join('')}</div>${rows.map(r => `<div class="pub-tr" role="row" style="--c:${cols.map(c => c[1]).join(' ')}">${r.map((c, i) => `<span role="cell" data-l="${esc(cols[i][0])}">${c}</span>`).join('')}</div>`).join('')}</div>`;
  const tabsHtml = (items, cur, key) => `<div class="pub-tabs" role="tablist">${items.map(t => `<a role="tab" aria-selected="${t[0] === cur}" class="${t[0] === cur ? 'on' : ''}" href="?${key}=${t[0]}${Q.get('id') ? '&id=' + Q.get('id') : ''}${Q.get('estado') ? '&estado=' + Q.get('estado') : ''}">${t[1]}${t[2] != null ? `<i>${t[2]}</i>` : ''}</a>`).join('')}</div>`;
  const cfIn = (id, label, ph, type) => `<div class="pub-f"><label for="${id}">${label}</label><input id="${id}" type="${type || 'text'}" placeholder="${ph || ''}"></div>`;
  const ruta = (r, s) => `MX-SCR-${s}.html?id=${r.id}`;

  /* ═════ MX-SCR-403 · Detalle de solicitud ═════ */
  window.MXP['MX-SCR-403'] = () => {
    const r = findReq(), e = eff(r); const H = hilo(r.id) || defHilo(r);
    const obs = H.filter(x => x.w === 'mod').slice(-1)[0];
    const pasos = [['Enviada', 1], ['En revisión', e === 'borrador' ? 0 : 1], ['Decisión', ['aprobada', 'publicada', 'rechazada', 'cambios'].includes(e) ? 1 : 0], ['Publicada', e === 'publicada' ? 1 : 0]];
    const adjList = Array.isArray(r.docs) && r.docs.length ? r.docs : [{ label: 'Escritura / título', file: 'escritura.pdf' }, { label: 'Identificación oficial', file: 'identificacion.pdf' }, { label: 'Comprobante de predial', file: 'predial.pdf' }];
    const inner = `
      <a class="pub-link pub-back" href="MX-SCR-404.html">← Volver a mis propiedades</a>
      <div class="pub-det">
        <div class="pub-col">
          <section class="pub-card pub-sumcard"><img class="pub-det-img" src="${(r.fotos && r.fotos[0]) || foto(r.p, 0)}" alt="${esc(r.titulo)}"><div class="pub-det-t"><div class="pub-mini-h"><span class="pub-muted">${esc(r.id)} · ${esc(r.op)}</span>${badge(e)}</div><h2>${esc(r.titulo)}</h2><p class="pub-muted">${esc(r.zona)}, ${esc(r.ciudad)} · ${r.rec} rec · ${r.ban} baños · ${r.m2} m²</p><b class="pub-pv-p">${precioTxt(r)}</b></div></section>
          <section class="pub-card"><h2>Documentos adjuntos (${adjList.length})</h2><div class="pub-docs">${adjList.map(d => `<div class="pub-doc ok">${I('lock', 'pub-doc-i')}<div><b>${esc(d.label)}</b><span>${esc(d.file)} · privado, solo moderación</span></div></div>`).join('')}</div></section>
          <section class="pub-card"><h2>Historial y observaciones</h2><ol class="pub-hilo" id="pub-hilo">${H.map(x => `<li class="${x.w}"><i class="pub-tl-d ${x.w === 'mod' ? 'warn' : x.w === 'own' ? 'info' : 'ok'}"></i><div><b>${x.w === 'mod' ? esc(x.who || 'Moderación MOVE IN') : x.w === 'own' ? 'Tú · Propietaria A' : esc(x.t)}</b>${x.w === 'sys' ? '' : `<p class="pub-bub ${x.w}">${esc(x.t)}</p>`}<small>${ago(x.d)}</small></div></li>`).join('')}</ol></section>
        </div>
        <aside class="pub-col">
          <section class="pub-card"><h2>Estado de la solicitud</h2><ol class="pub-prog">${pasos.map(s => `<li class="${s[1] ? 'on' : ''}"><span>${s[1] ? ico.check : ''}</span>${s[0]}</li>`).join('')}</ol>
            ${e === 'cambios' ? `<div class="pub-alert pub-alert-warn">${I('alert')}<div><b>Moderación pidió cambios</b><p>${esc(obs ? obs.t : 'Revisa las observaciones.')}</p></div></div>` : e === 'revision' ? `<div class="pub-alert pub-alert-info">${I('clock')}<div><b>En revisión</b><p>Respuesta estimada: 2 días hábiles.</p></div></div>` : e === 'rechazada' ? `<div class="pub-alert pub-alert-bad">${I('alert')}<div><b>Solicitud rechazada</b><p>Puedes crear una nueva solicitud con la documentación corregida.</p></div></div>` : e === 'borrador' ? `<div class="pub-alert pub-alert-info">${I('doc')}<div><b>Borrador</b><p>Aún no se envía a revisión.</p></div></div>` : `<div class="pub-alert pub-alert-ok">${I('check')}<div><b>${mandatoTxt(r)}</b><p>Tu propiedad está visible en el sitio.</p></div></div>`}
            <div class="pub-stack">${e === 'borrador' ? '<a class="pub-btn pub-btn-red" href="MX-SCR-402.html">Continuar solicitud</a>' : e === 'rechazada' ? '<a class="pub-btn pub-btn-red" href="MX-SCR-402.html">Nueva solicitud</a>' : e === 'publicada' ? `<a class="pub-btn pub-btn-dark" href="MX-SCR-107.html?id=${r.p.id}">Ver anuncio publicado</a><a class="pub-btn pub-btn-line" href="MX-SCR-405.html?id=${r.id}">Renovar mandato</a>` : '<a class="pub-btn pub-btn-line" href="MX-SCR-406.html">Documentos privados</a>'}</div></section>
          ${['revision', 'cambios'].includes(e) ? `<section class="pub-card"><h2>Responder a moderación</h2><form id="pub-resp" novalidate><div class="pub-f"><label for="rp">Tu respuesta</label><textarea id="rp" rows="4" placeholder="Escribe tu respuesta o explica qué corregiste…"></textarea><small id="rp-e" class="pub-err" hidden role="alert">Escribe al menos 10 caracteres.</small></div><button type="button" class="pub-btn pub-btn-line pub-btn-sm" id="rp-adj">${I('doc')} Adjuntar documento</button><span id="rp-f" class="pub-muted" style="font-size:.82rem"></span><div class="pub-actions"><button type="button" class="pub-btn pub-btn-dark" id="rp-send">Enviar respuesta</button>${e === 'cambios' ? '<button type="button" class="pub-btn pub-btn-red" id="rp-re">Reenviar a revisión</button>' : ''}</div></form></section>` : ''}
        </aside>
      </div>`;
    ownerShell('403', `Solicitud ${r.id}`, 'Estado, historial y observaciones del moderador.', inner, { active: '404', state: { vacio: 'No encontramos esta solicitud.', cta: ['Ver mis propiedades', 'MX-SCR-404.html'] } });
    if (ESTADO() !== 'normal') return;
    const send = (txt, reenv) => {
      const v = (qs('#rp').value || '').trim(); if (!reenv && v.length < 10) { qs('#rp-e').hidden = false; qs('#rp').focus(); return; }
      const h = hilo(r.id) || defHilo(r); if (v) h.push({ w: 'own', t: v + (qs('#rp-f').textContent ? ' [adjunto: ' + qs('#rp-f').textContent + ']' : ''), d: 0 }); if (reenv) h.push({ w: 'sys', t: 'Reenviada a revisión', d: 0 });
      LS.set('pub-hilo-' + r.id, h); if (reenv) { const d = decisiones(); d[r.id] = 'revision'; LS.set('pub-decisiones', d); }
      say(reenv ? 'Solicitud reenviada a revisión' : 'Respuesta enviada a moderación'); window.MXP['MX-SCR-403']();
    };
    const sb = qs('#rp-send'); if (sb) { sb.onclick = () => send(); qs('#rp-adj').onclick = () => { qs('#rp-f').textContent = ' planta-arquitectonica.pdf'; say('Documento adjuntado'); }; const re = qs('#rp-re'); if (re) re.onclick = () => send(true); }
  };

  /* ═════ MX-SCR-404 · Mis propiedades ═════ */
  window.MXP['MX-SCR-404'] = () => {
    const f = Q.get('f') || 'todas', renov = LS.get('pub-renov', {});
    const all = ALL().filter(r => r.owner === 'Propietaria A').map(r => ({ ...r, e: eff(r), mandato: r.mandato != null ? r.mandato + (renov[r.id] || 0) : null }));
    const c = k => all.filter(r => r.e === k).length;
    const list = f === 'todas' ? all : all.filter(r => r.e === f);
    const card = r => `<article class="pub-pc"><a href="${ruta(r, 403)}" class="pub-pc-img"><img src="${(r.fotos && r.fotos[0]) || foto(r.p, 0)}" alt="${esc(r.titulo)}">${badge(r.e)}</a><div class="pub-pc-b"><p class="pub-muted">${esc(r.id)} · ${esc(r.zona)} · ${r.op}</p><h3><a href="${ruta(r, 403)}">${esc(r.titulo)}</a></h3><b class="pub-pv-p">${precioTxt(r)}</b>
      <div class="pub-mand pub-m-${mandatoCls(r)}">${I('cal')}<span>${mandatoTxt(r)}</span></div>
      ${r.vistas ? `<div class="pub-perf"><div><b>${r.vistas.toLocaleString('es-MX')}</b><span>Vistas</span></div><div><b>${r.guard}</b><span>Guardados</span></div><div><b>${r.cont}</b><span>Contactos</span></div></div><small class="pub-muted">Últimos 30 días</small>` : '<small class="pub-muted">El desempeño aparece al publicarse.</small>'}
      <div class="pub-pc-a"><a class="pub-btn pub-btn-line pub-btn-sm" href="${ruta(r, 403)}">Ver solicitud</a>${r.mandato != null && r.mandato <= 30 ? `<a class="pub-btn pub-btn-dark pub-btn-sm" href="${ruta(r, 405)}">Renovar</a>` : r.e === 'publicada' ? `<a class="pub-btn pub-btn-line pub-btn-sm" href="MX-SCR-107.html?id=${r.p.id}">Ver anuncio</a>` : ''}</div></div></article>`;
    const inner = `${tabsHtml([['todas', 'Todas', all.length], ['publicada', 'Publicadas', c('publicada')], ['revision', 'En revisión', c('revision')], ['cambios', 'Con cambios', c('cambios')], ['borrador', 'Borradores', c('borrador')], ['vencida', 'Vencidas', c('vencida')]], f, 'f')}
      ${list.length ? `<div class="pub-cards">${list.map(card).join('')}</div>` : `<div class="pub-state">${I('home', 'pub-state-ico')}<h2>Sin propiedades en este filtro</h2><p>Cambia de pestaña o envía una nueva solicitud.</p><a class="pub-btn pub-btn-dark" href="MX-SCR-404.html">Ver todas</a></div>`}`;
    ownerShell('404', 'Mis propiedades', 'Estado, vigencia del mandato y desempeño básico de cada propiedad.', inner, { cta: '<a class="pub-btn pub-btn-red" href="MX-SCR-402.html">' + I('plus') + ' Nueva solicitud</a>', state: { vacio: 'Aún no tienes propiedades. Envía tu primera solicitud.' } });
  };

  /* ═════ MX-SCR-405 · Renovar mandato ═════ */
  window.MXP['MX-SCR-405'] = () => {
    const pubs = ALL().filter(r => r.owner === 'Propietaria A' && r.mandato != null); let r = pubs.find(x => x.id === Q.get('id')) || pubs.find(x => x.mandato <= 30 && x.mandato >= 0) || pubs[0];
    let vig = 12, acepto = false, hecho = false;
    const fin = v => { const d = addDays(Math.max(r.mandato, 0)); d.setMonth(d.getMonth() + v); return fdate(d); };
    const draw = () => {
      const urg = r.mandato < 0 ? 'bad' : r.mandato <= 30 ? 'warn' : 'info';
      qs('#pub-slot').innerHTML = hecho ? `<div class="pub-card pub-ok"><span class="pub-ok-i">${ico.check}</span><h2>Mandato renovado</h2><p>Tu propiedad seguirá publicada hasta el <b>${fin(vig)}</b>. Enviamos la confirmación a contacto@ejemplo.com.</p><div class="pub-cta-row" style="justify-content:center"><a class="pub-btn pub-btn-dark" href="MX-SCR-404.html">Ver mis propiedades</a><a class="pub-btn pub-btn-line" href="MX-SCR-401.html">Resumen</a></div></div>` : `
      <div class="pub-det"><div class="pub-col">
        <div class="pub-alert pub-alert-${urg}">${I(urg === 'bad' ? 'alert' : 'clock')}<div><b>${r.mandato < 0 ? 'Mandato vencido: el anuncio está despublicado' : r.mandato <= 30 ? 'Tu mandato está por vencer' : 'Mandato vigente'}</b><p>${esc(r.titulo)} · ${mandatoTxt(r)}.${r.mandato >= 0 && r.mandato <= 30 ? ' Renueva antes de esa fecha para evitar la despublicación automática.' : ''}</p></div></div>
        <section class="pub-card"><h2>Elige la propiedad</h2><div class="pub-pickl">${pubs.map(x => `<button type="button" class="pub-pick ${x.id === r.id ? 'on' : ''}" data-pk="${x.id}"><img class="pub-thumb" src="${foto(x.p, 0)}" alt=""><div class="pub-li-t"><b>${esc(x.titulo)}</b><span>${esc(x.zona)} · ${mandatoTxt(x)}</span></div><span class="pub-badge pub-b-${mandatoCls(x)}">${x.mandato < 0 ? 'Vencido' : x.mandato <= 30 ? 'Por vencer' : 'Vigente'}</span></button>`).join('')}</div></section>
        <section class="pub-card"><h2>Nueva vigencia</h2><div class="pub-seg" role="radiogroup">${[6, 12, 18].map(v => `<button type="button" role="radio" aria-checked="${v === vig}" class="${v === vig ? 'on' : ''}" data-vg="${v}">${v} meses</button>`).join('')}</div>
          <div class="pub-cmp"><div><span>Vence actualmente</span><b>${r.mandato < 0 ? 'Venció ' + fdate(addDays(r.mandato)) : fdate(addDays(r.mandato))}</b></div><div class="pub-cmp-a">${I('arrow')}</div><div><span>Nueva fecha de vencimiento</span><b class="pub-red">${fin(vig)}</b></div></div></section></div>
      <aside class="pub-col"><section class="pub-card"><h2>Confirmar renovación</h2><p class="pub-muted">Mismas condiciones del mandato anterior (${r.vig} meses, exclusivo).</p>
        <label class="pub-check ${Q.get('demo') === 'error' && !acepto ? 'err' : ''}"><input type="checkbox" id="rn-ok" ${acepto ? 'checked' : ''}><span>Acepto renovar el mandato bajo los términos vigentes.</span></label><small id="rn-e" class="pub-err" hidden role="alert">${I('alert')} Debes aceptar para continuar.</small>
        <div class="pub-stack"><button type="button" class="pub-btn pub-btn-red" id="rn-go">Renovar mandato</button><button type="button" class="pub-btn pub-btn-line" id="rn-ask">Prefiero hablar con mi contacto</button></div></section></aside></div>`;
      if (hecho) return;
      qsa('[data-pk]').forEach(b => b.onclick = () => { r = pubs.find(x => x.id === b.dataset.pk); draw(); });
      qsa('[data-vg]').forEach(b => b.onclick = () => { vig = +b.dataset.vg; draw(); });
      qs('#rn-ok').onchange = e => { acepto = e.target.checked; qs('#rn-e').hidden = acepto; };
      qs('#rn-go').onclick = () => { if (!acepto) { qs('#rn-e').hidden = false; qs('#rn-ok').focus(); return; } const renov = LS.get('pub-renov', {}); renov[r.id] = (renov[r.id] || 0) + (r.mandato < 0 ? -r.mandato : 0) + vig * 30; LS.set('pub-renov', renov); r.mandato = Math.max(r.mandato, 0) + vig * 30; hecho = true; say('Mandato renovado y guardado'); draw(); window.scrollTo(0, 0); };
      qs('#rn-ask').onclick = () => qs('[data-act=ayuda]').click();
    };
    ownerShell('405', 'Renovar mandato', 'Mantén tu propiedad publicada renovando la vigencia antes de que venza.', '<div id="pub-slot"></div>', { state: { vacio: 'No tienes mandatos activos que renovar.', cta: ['Ver mis propiedades', 'MX-SCR-404.html'] } });
    if (ESTADO() === 'normal') draw();
  };

  /* ═════ MX-SCR-406 · Documentos privados ═════ */
  window.MXP['MX-SCR-406'] = () => {
    const D = LS.get('pub-docs406', [
      { n: 'Escritura pública · Lomas de Chapultepec', p: 'SOL-2041', t: 'escritura-lomas.pdf', s: 'revision', sz: '2.4 MB', f: -3 },
      { n: 'Identificación oficial', p: 'SOL-2041', t: 'identificacion-a.pdf', s: 'ok', sz: '0.8 MB', f: -3 },
      { n: 'Comprobante de predial', p: 'SOL-2037', t: 'predial-2026.pdf', s: 'ok', sz: '0.6 MB', f: -9 },
      { n: 'Planta arquitectónica', p: 'SOL-2037', t: '', s: 'falta', sz: '', f: null },
      { n: 'Título de propiedad · Cap Cana', p: 'SOL-2029', t: 'titulo-capcana.pdf', s: 'ok', sz: '3.1 MB', f: -150 }
    ]);
    const SD = { ok: ['Verificado', 'ok'], revision: ['En revisión', 'info'], falta: ['Pendiente de subir', 'warn'], rech: ['Rechazado', 'bad'] };
    const draw = () => {
      qs('#pub-slot').innerHTML = `<div class="pub-alert pub-alert-info">${I('lock')}<div><b>Solo el equipo autorizado de MOVE IN puede verlos</b><p>Los documentos se almacenan cifrados y nunca se muestran a compradores ni en el sitio público.</p></div></div>
      <section class="pub-card pub-flush">${D.map((d, i) => `<div class="pub-docrow"><span class="pub-doc-i2">${I(d.s === 'ok' ? 'check' : 'doc')}</span><div class="pub-li-t"><b>${d.n}</b><span>${d.p}${d.t ? ' · ' + d.t + ' · ' + d.sz + ' · ' + ago(d.f) : ' · sin archivo'}</span></div><span class="pub-badge pub-b-${SD[d.s][1]}">${SD[d.s][0]}</span><div class="pub-docact">${d.t ? `<button class="pub-btn pub-btn-line pub-btn-sm" data-v="${i}">Ver</button>` : ''}<button class="pub-btn ${d.t ? 'pub-btn-ghost' : 'pub-btn-dark'} pub-btn-sm" data-u="${i}">${d.t ? 'Reemplazar' : 'Subir'}</button></div></div>`).join('')}</section>
      <p class="pub-muted" style="font-size:.85rem">Formatos: PDF, JPG o PNG · máximo 10 MB por archivo. Si reemplazas un documento verificado, volverá a revisión.</p>`;
      qsa('[data-v]').forEach(b => b.onclick = () => { const d = D[+b.dataset.v]; modal(`<h2>${d.n}</h2><p class="pub-muted">${d.t} · ${d.sz}</p><div class="pub-docprev"><span>${I('lock')}</span><b>Vista protegida</b><small>Documento de ejemplo · marca de agua «Uso exclusivo MOVE IN»</small></div><button class="pub-btn pub-btn-dark" data-close>Cerrar</button>`, { label: 'Vista del documento' }); });
      qsa('[data-u]').forEach(b => b.onclick = () => { const d = D[+b.dataset.u]; d.t = d.t || 'documento-nuevo.pdf'; d.sz = '1.1 MB'; d.s = 'revision'; d.f = 0; LS.set('pub-docs406', D); say('Documento subido · quedó en revisión'); draw(); });
    };
    ownerShell('406', 'Documentos privados', 'Los documentos de tus solicitudes, con su estado de verificación.', '<div id="pub-slot"></div>', { state: { vacio: 'Aún no has subido documentos. Se piden al enviar una solicitud.' }, cta: '<a class="pub-btn pub-btn-line" href="MX-SCR-402.html">Ir al asistente</a>' });
    if (ESTADO() === 'normal') draw();
  };

  /* ═════ MX-SCR-407 · Perfil del propietario ═════ */
  window.MXP['MX-SCR-407'] = () => {
    const pf = LS.get('pub-perfil', { nombre: 'Propietaria A', correo: 'contacto@ejemplo.com', tel: '+52 55 0000 0000', pais: 'México', idioma: 'Español', fiscal: 'Persona física', rfc: 'XXXX000000XXX', n1: true, n2: true, n3: false });
    const inner = `<div class="pub-det"><form class="pub-col" id="pub-pf" novalidate>
      <section class="pub-card pub-form"><div class="pub-pf-h"><span class="pub-avatar pub-av-l">PA</span><div><h2>Datos personales</h2><p class="pub-muted">Se usan para contactarte sobre tus solicitudes.</p></div></div>
        <div class="pub-row"><div class="pub-f"><label for="pf-n">Nombre o razón social</label><input id="pf-n" value="${esc(pf.nombre)}" autocomplete="off"><small class="pub-err" id="pf-n-e" hidden role="alert">${ico.alert ? '' : ''}Indica tu nombre.</small></div><div class="pub-f"><label for="pf-c">Correo electrónico</label><input id="pf-c" type="email" value="${esc(pf.correo)}"><small class="pub-err" id="pf-c-e" hidden role="alert">Escribe un correo válido.</small></div></div>
        <div class="pub-row"><div class="pub-f"><label for="pf-t">Teléfono / WhatsApp</label><input id="pf-t" type="tel" value="${esc(pf.tel)}"><small class="pub-err" id="pf-t-e" hidden role="alert">Escribe un teléfono válido (10 a 13 dígitos).</small></div><div class="pub-f"><label for="pf-p">País de residencia</label><select id="pf-p">${['México', 'República Dominicana', 'Otro'].map(o => `<option ${o === pf.pais ? 'selected' : ''}>${o}</option>`).join('')}</select></div></div>
        <div class="pub-row"><div class="pub-f"><label for="pf-i">Idioma</label><select id="pf-i">${['Español', 'English'].map(o => `<option ${o === pf.idioma ? 'selected' : ''}>${o}</option>`).join('')}</select></div><div class="pub-f"><label for="pf-f">Tipo de persona</label><select id="pf-f">${['Persona física', 'Persona moral'].map(o => `<option ${o === pf.fiscal ? 'selected' : ''}>${o}</option>`).join('')}</select></div></div></section>
      <section class="pub-card pub-form"><h2>Avisos</h2>${[['n1', 'Cambios de estado de mis solicitudes', 'Correo y portal'], ['n2', 'Mandato por vencer (30 días antes)', 'Correo y WhatsApp'], ['n3', 'Novedades y consejos de MOVE IN', 'Solo correo']].map(n => `<label class="pub-sw"><span><b>${n[1]}</b><small>${n[2]}</small></span><input type="checkbox" id="pf-${n[0]}" ${pf[n[0]] ? 'checked' : ''} role="switch"><i></i></label>`).join('')}</section>
      <div class="pub-actions"><button type="button" class="pub-btn pub-btn-line" id="pf-x">Descartar</button><button type="button" class="pub-btn pub-btn-dark" id="pf-s">Guardar cambios</button></div></form>
      <aside class="pub-col"><section class="pub-card"><h2>Tu contacto en MOVE IN</h2><div class="pub-li-t"><b>Property Concierge asignado</b><span>Lunes a viernes · 9:00–18:00</span></div><div class="pub-stack"><button class="pub-btn pub-btn-dark" data-act="wa">${I('wa')} WhatsApp · +52 55 0000 0000</button><button class="pub-btn pub-btn-line" data-act="mail">contacto@ejemplo.com</button></div></section>
        <section class="pub-card"><h2>Seguridad</h2><p class="pub-muted">Último acceso: hoy, 9:12 · Dispositivo habitual.</p><div class="pub-stack"><button class="pub-btn pub-btn-line" id="pf-pw">Cambiar contraseña</button><button class="pub-btn pub-btn-bad" id="pf-del">Solicitar eliminación de cuenta</button></div><p class="pub-muted" style="font-size:.8rem;margin-top:12px">Ejercer derechos ARCO: <a class="pub-link" href="MX-SCR-125.html">formulario</a>.</p></section></aside></div>`;
    ownerShell('407', 'Perfil del propietario', 'Tus datos de contacto y preferencias de aviso.', inner, { state: { vacio: 'No hay perfil disponible.' } });
    if (ESTADO() !== 'normal') return;
    qs('#pf-s').onclick = () => {
      const v = { n: qs('#pf-n').value.trim(), c: qs('#pf-c').value.trim(), t: qs('#pf-t').value.replace(/[^\d]/g, '') };
      const bad = { n: !v.n, c: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.c), t: v.t.length < 10 || v.t.length > 13 };
      Object.keys(bad).forEach(k => { qs('#pf-' + k + '-e').hidden = !bad[k]; qs('#pf-' + k).setAttribute('aria-invalid', bad[k]); });
      if (Object.values(bad).some(Boolean)) return qs('[aria-invalid=true]').focus();
      LS.set('pub-perfil', { nombre: v.n, correo: v.c, tel: qs('#pf-t').value, pais: qs('#pf-p').value, idioma: qs('#pf-i').value, fiscal: qs('#pf-f').value, rfc: pf.rfc, n1: qs('#pf-n1').checked, n2: qs('#pf-n2').checked, n3: qs('#pf-n3').checked }); say('Perfil actualizado');
    };
    qs('#pf-x').onclick = () => { window.MXP['MX-SCR-407'](); say('Cambios descartados'); };
    qs('#pf-pw').onclick = () => modal(`<h2>Cambiar contraseña</h2><p class="pub-muted">Te enviaremos un enlace a contacto@ejemplo.com.</p><button class="pub-btn pub-btn-dark" data-close onclick="toast('Enlace enviado (demostración)')">Enviar enlace</button>`, { label: 'Cambiar contraseña' });
    qs('#pf-del').onclick = () => modal(`<h2>¿Solicitar eliminación de cuenta?</h2><p class="pub-muted">Tus propiedades publicadas se despublicarán y tus documentos se eliminarán según nuestro aviso de privacidad. Esta acción requiere confirmación del equipo.</p><div class="pub-stack"><button class="pub-btn pub-btn-bad" data-close onclick="toast('Solicitud registrada (demostración)')">Sí, solicitar eliminación</button><button class="pub-btn pub-btn-line" data-close>Cancelar</button></div>`, { label: 'Eliminar cuenta' });
  };

  /* ───────── shell CMS (610–613) ───────── */
  const CMSNAV = [['601', 'Panel', 'grid'], ['610', 'Moderación', 'shield'], ['612', 'Mandatos', 'cal'], ['613', 'Propietarios', 'user'], ['614', 'Leads', 'chat'], ['617', 'HubSpot', 'doc']];
  function cmsShell(id, title, sub, inner, opts) {
    opts = opts || {};
    document.body.classList.add('pub-body');
    window.CMSK.shell({id:'MX-SCR-'+id, nav:opts.active || id, title, sub,
      actions:opts.cta || '', body:()=>inner,
      empty:{i:'▦',t:(opts.state && opts.state.vacio) || 'No hay información disponible',d:''}});
  }
  const slaBadge = r => { const e = eff(r); if (e !== 'revision') return '<span class="pub-muted">—</span>'; const d = -r.enviada; return d >= 3 ? '<span class="pub-badge pub-b-bad">Fuera de SLA</span>' : d >= 2 ? '<span class="pub-badge pub-b-warn">Vence hoy</span>' : '<span class="pub-badge pub-b-ok">En tiempo</span>'; };

  /* ═════ MX-SCR-610 · Cola de moderación ═════ */
  window.MXP['MX-SCR-610'] = () => {
    const f = Q.get('f') || 'todas', qq = (Q.get('q') || '').toLowerCase();
    const all = ALL().filter(r => r.enviada != null && r.owner).map(r => ({ ...r, e: eff(r) })).filter(r => ['revision', 'cambios', 'aprobada', 'rechazada', 'publicada'].includes(r.e)).sort((a, b) => b.enviada - a.enviada);
    const c = k => all.filter(r => r.e === k).length;
    let list = all.filter(r => f === 'todas' ? true : f === 'pendientes' ? ['revision'].includes(r.e) : r.e === f);
    if (qq) list = list.filter(r => (r.id + r.titulo + r.owner + r.zona).toLowerCase().includes(qq));
    const inner = `<div class="pub-stats pub-stats-3"><div class="pub-stat"><strong>${c('revision')}</strong><span>Por revisar</span></div><div class="pub-stat"><strong>${all.filter(r => r.e === 'revision' && -r.enviada >= 3).length}</strong><span>Fuera de SLA (más de 2 días)</span></div><div class="pub-stat"><strong>${c('cambios')}</strong><span>Esperando respuesta del propietario</span></div></div>
      <div class="pub-toolbar">${tabsHtml([['todas', 'Todas', all.length], ['pendientes', 'Por revisar', c('revision')], ['cambios', 'Cambios solicitados', c('cambios')], ['aprobada', 'Aprobadas', c('aprobada')], ['rechazada', 'Rechazadas', c('rechazada')]], f, 'f')}<form class="pub-search" onsubmit="return false">${I('search')}<input id="q610" type="search" placeholder="Buscar por ID, propiedad o propietario" value="${esc(Q.get('q') || '')}" aria-label="Buscar solicitudes"></form></div>
      ${list.length ? `<section class="pub-card pub-flush">${tbl([['Solicitud', '1.9fr'], ['Propietario', '1.1fr'], ['País · operación', '1.2fr'], ['Precio', '1.2fr'], ['Enviada', '.9fr'], ['SLA', '.9fr'], ['Estado', '1.2fr'], ['', '.9fr']], list.map(r => [`<a class="pub-tcell" href="${ruta(r, 611)}"><img class="pub-thumb" src="${foto(r.p, 0)}" alt=""><span class="pub-li-t"><b>${esc(r.titulo)}</b><span>${r.id} · ${esc(r.zona)}</span></span></a>`, esc(r.owner), `${r.pais === 'MX' ? 'México' : 'Punta Cana'} · ${r.op}`, `<b>${precioTxt(r)}</b>`, ago(r.enviada), slaBadge(r), badge(r.e), `<a class="pub-btn pub-btn-dark pub-btn-sm" href="${ruta(r, 611)}">Revisar</a>`]))}</section>` : `<div class="pub-state">${I('search', 'pub-state-ico')}<h2>No hay solicitudes en este filtro</h2><p>Prueba con otra pestaña o limpia la búsqueda.</p><a class="pub-btn pub-btn-dark" href="MX-SCR-610.html">Ver todas</a></div>`}`;
    cmsShell('610', 'Cola de moderación', 'Solicitudes de propietarios pendientes de revisión.', inner, { state: { vacio: 'No hay solicitudes en la cola. Las nuevas aparecerán aquí.', cta: ['Ir al panel', 'MX-SCR-601.html'] } });
    const s = qs('#q610'); if (s) s.oninput = () => { const u = new URL(location.href); u.searchParams.set('q', s.value); history.replaceState(null, '', u); const pos = s.selectionStart; window.MXP['MX-SCR-610'](); const n = qs('#q610'); n.focus(); n.setSelectionRange(pos, pos); };
  };

  /* ═════ MX-SCR-611 · Revisión de solicitud ═════ */
  window.MXP['MX-SCR-611'] = () => {
    const r = findReq(), e = eff(r);
    const cmp = [['Tipo / operación', `${r.tipo || 'Casa'} · ${r.op}`, 'Escritura: inmueble habitacional', 1], ['Titular', r.owner || 'Propietaria A', `Escritura a nombre de ${r.owner || 'Propietaria A'}`, 1], ['Ubicación', `${r.zona}, ${r.ciudad}`, `Predial: ${r.zona}`, 1], ['Superficie construida', `${r.m2} m²`, `Escritura: ${r.m2 + (r.id.endsWith('7') ? 18 : 0)} m²`, !r.id.endsWith('7')], ['Precio solicitado', precioTxt(r), 'Dentro del rango de zona', 1], ['Fotos', `${(r.fotos && r.fotos.length) || 8} cargadas (mín. 5)`, 'Calidad aceptable', 1], ['Vigencia solicitada', `${r.vig} meses · ${(r.mand || 'exclusivo').toLowerCase()}`, 'Acorde a política', 1]];
    const diffs = cmp.filter(x => !x[3]).length;
    const docs = Array.isArray(r.docs) && r.docs.length ? r.docs.map(d => [d.label, d.file]) : [['Escritura / título', 'escritura.pdf'], ['Identificación oficial', 'identificacion.pdf'], ['Predial', 'predial.pdf']];
    const dec = LS.get('pub-chk-' + r.id, { a: false, b: false, c: false });
    const hist = (hilo(r.id) || defHilo(r)).map(x => `<li><i class="pub-tl-d ${x.w === 'mod' ? 'warn' : x.w === 'own' ? 'info' : 'ok'}"></i><div><b>${x.w === 'mod' ? 'Moderación' : x.w === 'own' ? 'Propietaria A' : x.t}</b>${x.w === 'sys' ? '' : `<p>${esc(x.t)}</p>`}<small>${ago(x.d)}</small></div></li>`).join('');
    const inner = `<a class="pub-link pub-back" href="MX-SCR-610.html">← Volver a la cola</a>
      <div class="pub-det pub-det-w"><div class="pub-col">
        <section class="pub-card pub-sumcard"><img class="pub-det-img" src="${(r.fotos && r.fotos[0]) || foto(r.p, 0)}" alt="${esc(r.titulo)}"><div class="pub-det-t"><div class="pub-mini-h"><span class="pub-muted">${esc(r.id)} · enviada ${ago(r.enviada).toLowerCase()}</span><span id="pub-st">${badge(e)}</span></div><h2>${esc(r.titulo)}</h2><p class="pub-muted">${esc(r.owner)} · ${esc(r.zona)}, ${esc(r.ciudad)}</p><b class="pub-pv-p">${precioTxt(r)}</b></div></section>
        <section class="pub-card"><div class="pub-card-h"><h2>Comparar con documentos</h2>${diffs ? `<span class="pub-badge pub-b-warn">${diffs} diferencia</span>` : '<span class="pub-badge pub-b-ok">Sin diferencias</span>'}</div>${tbl([['Campo', '1.2fr'], ['Enviado por el propietario', '1.4fr'], ['Verificación', '1.6fr'], ['', '.4fr']], cmp.map(x => [`<b>${x[0]}</b>`, esc(x[1]), esc(x[2]), x[3] ? `<span class="pub-okc">${ico.check}</span>` : `<span class="pub-warnc">${ico.alert}</span>`]), 'pub-tbl-sm')}</section>
        <section class="pub-card"><h2>Documentos privados</h2><div class="pub-docs">${docs.map((d, i) => `<div class="pub-doc ok">${I('doc', 'pub-doc-i')}<div><b>${d[0]}</b><span>${d[1]} · acceso registrado en bitácora</span></div><button class="pub-btn pub-btn-line pub-btn-sm" data-vd="${i}">Abrir</button></div>`).join('')}</div></section>
        <section class="pub-card"><h2>Historial</h2><ol class="pub-tl">${hist}</ol></section>
      </div>
      <aside class="pub-col pub-sticky"><section class="pub-card"><h2>Decisión</h2>${['revision', 'cambios'].includes(e) ? `
        <div class="pub-checklist">${[['a', 'Titularidad coincide con escritura'], ['b', 'Datos y precio verificados'], ['c', 'Fotos y medios aceptables']].map(c => `<label class="pub-check"><input type="checkbox" data-ck="${c[0]}" ${dec[c[0]] ? 'checked' : ''}><span>${c[1]}</span></label>`).join('')}</div>
        <div class="pub-stack"><button class="pub-btn pub-btn-red" id="d-ok">Aprobar y publicar</button><button class="pub-btn pub-btn-dark" id="d-ch">Pedir cambios</button><button class="pub-btn pub-btn-bad" id="d-no">Rechazar</button></div>` : `<div class="pub-alert pub-alert-${e === 'rechazada' ? 'bad' : 'ok'}">${I(e === 'rechazada' ? 'alert' : 'check')}<div><b>Decisión registrada: ${(ST[e] || [e])[0]}</b><p>Se notificó al propietario por correo y portal.</p></div></div><div class="pub-stack"><button class="pub-btn pub-btn-line" id="d-re">Reabrir revisión</button></div>`}</section>
        <section class="pub-card"><h3 style="margin-top:0">Propietario</h3><p class="pub-muted">${esc(r.owner)}<br>contacto@ejemplo.com · +52 55 0000 0000</p><a class="pub-link" href="MX-SCR-613.html?q=${encodeURIComponent(r.owner)}">Ver ficha</a></section></aside></div>`;
    cmsShell('611', `Revisión · ${r.id}`, 'Compara los datos enviados con los documentos y decide.', inner, { active: '610', state: { vacio: 'No se encontró la solicitud.', cta: ['Volver a la cola', 'MX-SCR-610.html'] } });
    if (ESTADO() !== 'normal') return;
    const setDec = (v, msg) => { const d = decisiones(); d[r.id] = v; LS.set('pub-decisiones', d); const h = hilo(r.id) || defHilo(r); h.push({ w: v === 'cambios' || v === 'rechazada' ? 'mod' : 'sys', t: msg, d: 0 }); LS.set('pub-hilo-' + r.id, h); };
    qsa('[data-ck]').forEach(c => c.onchange = () => { dec[c.dataset.ck] = c.checked; LS.set('pub-chk-' + r.id, dec); });
    qsa('[data-vd]').forEach(b => b.onclick = () => { const d = docs[+b.dataset.vd]; modal(`<h2>${d[0]}</h2><p class="pub-muted">${d[1]} · se registra el acceso del usuario</p><div class="pub-docprev"><span>${I('lock')}</span><b>Documento privado</b><small>Vista de ejemplo · uso exclusivo MOVE IN</small></div><button class="pub-btn pub-btn-dark" data-close>Cerrar</button>`, { label: 'Documento privado' }); });
    const ask = (title, lbl, btn, cls, min, cb, extra) => { const m = modal(`<h2>${title}</h2>${extra || ''}<div class="pub-f"><label for="dm">${lbl}</label><textarea id="dm" rows="4"></textarea><small class="pub-err" id="dm-e" hidden role="alert">Escribe al menos ${min} caracteres.</small></div><div class="pub-actions"><button class="pub-btn pub-btn-line" data-close>Cancelar</button><button class="pub-btn ${cls}" id="dm-go">${btn}</button></div>`, { label: title }); qs('#dm', m.el).focus(); qs('#dm-go', m.el).onclick = () => { const v = qs('#dm', m.el).value.trim(); if (v.length < min) { qs('#dm-e', m.el).hidden = false; return; } m.close(); cb(v); window.MXP['MX-SCR-611'](); }; };
    const ok = qs('#d-ok'); if (ok) {
      ok.onclick = () => { if (!(dec.a && dec.b && dec.c)) { say('Completa la lista de verificación antes de aprobar'); return; } const m = modal(`<h2>¿Aprobar y publicar?</h2><p class="pub-muted">La propiedad quedará publicada y se notificará al propietario. ${diffs ? '<b>Hay diferencias sin resolver en la comparación.</b>' : ''}</p><div class="pub-actions"><button class="pub-btn pub-btn-line" data-close>Cancelar</button><button class="pub-btn pub-btn-red" id="ap-go">Aprobar</button></div>`, { label: 'Aprobar' }); qs('#ap-go', m.el).onclick = () => { m.close(); setDec('aprobada', 'Solicitud aprobada'); say('Solicitud aprobada · enviada a publicación'); window.MXP['MX-SCR-611'](); }; };
      qs('#d-ch').onclick = () => ask('Pedir cambios', 'Observaciones para el propietario', 'Enviar observaciones', 'pub-btn-dark', 10, v => { setDec('cambios', v); say('Cambios solicitados al propietario'); });
      qs('#d-no').onclick = () => ask('Rechazar solicitud', 'Motivo (se envía al propietario)', 'Rechazar', 'pub-btn-bad', 15, v => { setDec('rechazada', v); say('Solicitud rechazada'); }, '<p class="pub-muted">Esta decisión se puede reabrir después.</p>');
    }
    const re = qs('#d-re'); if (re) re.onclick = () => { setDec('revision', 'Revisión reabierta'); say('Revisión reabierta'); window.MXP['MX-SCR-611'](); };
  };

  /* ═════ MX-SCR-612 · Mandatos ═════ */
  window.MXP['MX-SCR-612'] = () => {
    const f = Q.get('f') || 'todos';
    const rows = ALL().filter(r => r.mandato != null).map(r => ({ ...r, m: r.mandato + (LS.get('pub-renov', {})[r.id] || 0) }));
    const k = r => r.m < 0 ? 'vencido' : r.m <= 30 ? 'porvencer' : 'vigente';
    const c = x => rows.filter(r => k(r) === x).length;
    const list = rows.filter(r => f === 'todos' || k(r) === f).sort((a, b) => a.m - b.m);
    const inner = `<div class="pub-alert pub-alert-info">${I('clock')}<div><b>Regla de despublicación automática</b><p>Cuando un mandato vence sin renovación, la propiedad se despublica a las 00:00 del día siguiente y se avisa al propietario y a su asesor.</p></div></div>
      ${tabsHtml([['todos', 'Todos', rows.length], ['vigente', 'Vigentes', c('vigente')], ['porvencer', 'Por vencer (30 días)', c('porvencer')], ['vencido', 'Vencidos', c('vencido')]], f, 'f')}
      ${list.length ? `<section class="pub-card pub-flush">${tbl([['Propiedad', '2fr'], ['Propietario', '1.1fr'], ['Vigencia', '.9fr'], ['Vence', '1.2fr'], ['Estado', '1.2fr'], ['Acciones', '1.7fr']], list.map(r => [`<a class="pub-tcell" href="${ruta(r, 611)}"><img class="pub-thumb" src="${foto(r.p, 0)}" alt=""><span class="pub-li-t"><b>${esc(r.titulo)}</b><span>${r.id} · ${esc(r.zona)}</span></span></a>`, esc(r.owner), `${r.vig} meses`, `${fdate(addDays(r.m))}<br><small class="pub-muted">${r.m < 0 ? 'hace ' + (-r.m) + ' días' : 'en ' + r.m + ' días'}</small>`, `<span class="pub-badge pub-b-${r.m < 0 ? 'bad' : r.m <= 30 ? 'warn' : 'ok'}">${r.m < 0 ? 'Vencido' : r.m <= 30 ? 'Por vencer' : 'Vigente'}</span>`, `<div class="pub-rowact"><button class="pub-btn pub-btn-line pub-btn-sm" data-av="${r.id}">Avisar</button><button class="pub-btn pub-btn-dark pub-btn-sm" data-rn="${r.id}">Renovar</button></div>`]))}</section>` : `<div class="pub-state">${I('cal', 'pub-state-ico')}<h2>No hay mandatos en este filtro</h2><p>Todo al día por ahora.</p><a class="pub-btn pub-btn-dark" href="MX-SCR-612.html">Ver todos</a></div>`}`;
    cmsShell('612', 'Mandatos', 'Vigencias, mandatos por vencer y vencidos.', inner, { state: { vacio: 'No hay mandatos registrados todavía.' } });
    if (ESTADO() !== 'normal') return;
    qsa('[data-av]').forEach(b => b.onclick = () => { const r = rows.find(x => x.id === b.dataset.av); const m = modal(`<h2>Avisar al propietario</h2><p class="pub-muted">${esc(r.owner)} · ${esc(r.titulo)}</p><div class="pub-f"><label for="av">Mensaje</label><textarea id="av" rows="4">Hola, tu mandato ${r.m < 0 ? 'venció' : 'vence pronto'}. Puedes renovarlo desde tu portal en unos clics.</textarea></div><div class="pub-actions"><button class="pub-btn pub-btn-line" data-close>Cancelar</button><button class="pub-btn pub-btn-dark" id="av-go">Enviar aviso</button></div>`, { label: 'Avisar' }); qs('#av-go', m.el).onclick = () => { m.close(); say('Aviso de renovación enviado'); }; });
    qsa('[data-rn]').forEach(b => b.onclick = () => { const r = rows.find(x => x.id === b.dataset.rn); const m = modal(`<h2>Registrar renovación</h2><p class="pub-muted">${esc(r.titulo)}</p><div class="pub-f"><label for="rv">Nueva vigencia</label><select id="rv"><option value="6">6 meses</option><option value="12" selected>12 meses</option><option value="18">18 meses</option></select></div>${r.m < 0 ? '<div class="pub-alert pub-alert-warn">' + I('alert') + '<div><b>El anuncio está despublicado</b><p>Al renovar, volverá a publicarse.</p></div></div>' : ''}<div class="pub-actions"><button class="pub-btn pub-btn-line" data-close>Cancelar</button><button class="pub-btn pub-btn-red" id="rv-go">Confirmar</button></div>`, { label: 'Renovar' }); qs('#rv-go', m.el).onclick = () => { const o = LS.get('pub-renov', {}); o[r.id] = (o[r.id] || 0) + (r.m < 0 ? -r.m : 0) + (+qs('#rv', m.el).value) * 30; LS.set('pub-renov', o); m.close(); say('Mandato renovado'); window.MXP['MX-SCR-612'](); }; });
  };

  /* ═════ MX-SCR-613 · Propietarios ═════ */
  window.MXP['MX-SCR-613'] = () => {
    const OW = [['Propietaria A', 'MX · DO', 4, 2, 'Vigente'], ['Propietario B', 'MX', 1, 1, 'En revisión'], ['Propietario C', 'DO', 1, 1, 'En revisión'], ['Propietaria D', 'MX', 2, 1, 'Vigente'], ['Propietario E', 'DO', 1, 0, 'Sin mandato'], ['Propietaria F', 'MX', 3, 3, 'Por vencer']];
    const qq = (Q.get('q') || '').toLowerCase(); const list = OW.filter(o => !qq || o[0].toLowerCase().includes(qq));
    const inner = `<div class="pub-toolbar"><form class="pub-search" onsubmit="return false">${I('search')}<input id="q613" type="search" placeholder="Buscar propietario" value="${esc(Q.get('q') || '')}" aria-label="Buscar propietario"></form><span class="pub-muted">${list.length} de ${OW.length} propietarios</span></div>
      ${list.length ? `<section class="pub-card pub-flush">${tbl([['Propietario', '1.6fr'], ['Países', '.9fr'], ['Solicitudes', '.9fr'], ['Publicadas', '.9fr'], ['Mandato', '1.2fr'], ['', '.9fr']], list.map(o => [`<span class="pub-tcell"><span class="pub-avatar pub-av-s">${o[0].split(' ')[1]}</span><span class="pub-li-t"><b>${o[0]}</b><span>contacto@ejemplo.com</span></span></span>`, o[1], o[2], o[3], `<span class="pub-badge pub-b-${o[4] === 'Vigente' ? 'ok' : o[4] === 'Por vencer' ? 'warn' : o[4] === 'Sin mandato' ? 'neutral' : 'info'}">${o[4]}</span>`, `<button class="pub-btn pub-btn-line pub-btn-sm" data-fo="${OW.indexOf(o)}">Ver ficha</button>`]))}</section>` : `<div class="pub-state">${I('user', 'pub-state-ico')}<h2>Sin resultados</h2><p>No encontramos propietarios con ese nombre.</p><a class="pub-btn pub-btn-dark" href="MX-SCR-613.html">Limpiar búsqueda</a></div>`}`;
    cmsShell('613', 'Propietarios', 'Lista de propietarios y su ficha con solicitudes y mandatos.', inner, { state: { vacio: 'Todavía no hay propietarios registrados.' } });
    if (ESTADO() !== 'normal') return;
    const s = qs('#q613'); s.oninput = () => { const u = new URL(location.href); u.searchParams.set('q', s.value); history.replaceState(null, '', u); const pos = s.selectionStart; window.MXP['MX-SCR-613'](); const n = qs('#q613'); n.focus(); n.setSelectionRange(pos, pos); };
    const ficha = o => { const rs = ALL().filter(r => r.owner === o[0]).slice(0, 4); modal(`<p class="pub-eyebrow">Ficha de propietario</p><h2>${o[0]}</h2><p class="pub-muted">contacto@ejemplo.com · +52 55 0000 0000</p>
      <div class="pub-perf pub-perf-l"><div><b>${o[2]}</b><span>Solicitudes</span></div><div><b>${o[3]}</b><span>Publicadas</span></div><div><b>${o[4] === 'Por vencer' ? 1 : 0}</b><span>Por vencer</span></div></div>
      <h3>Solicitudes</h3>${rs.length ? `<ul class="pub-list">${rs.map(r => `<li><a href="${ruta(r, 611)}">${thumb(r)}<div class="pub-li-t"><b>${esc(r.titulo)}</b><span>${r.id} · ${precioTxt(r)}</span></div>${badge(eff(r))}</a></li>`).join('')}</ul>` : '<p class="pub-muted">Sin solicitudes registradas en esta demostración.</p>'}
      <div class="pub-stack"><a class="pub-btn pub-btn-line" href="MX-SCR-612.html">Ver mandatos</a></div>`, { drawer: true, label: 'Ficha de propietario' }); };
    qsa('[data-fo]').forEach(b => b.onclick = () => ficha(OW[+b.dataset.fo]));
    if (Q.get('ficha') != null) ficha(OW[+Q.get('ficha')] || OW[0]);
  };
})();

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar

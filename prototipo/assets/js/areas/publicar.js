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
  const money = (n, cur) => { try { return new Intl.NumberFormat('es-MX', { style: 'currency', currency: cur || 'MXN', maximumFractionDigits: 0 }).format(n).replace('US$', 'US$').replace(/\s/g, ' '); } catch (e) { return (cur || '') + ' ' + n; } };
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
  REQS.forEach(r => { r.p = pick(r.pais, r.k); r.titulo = r.p.titulo; });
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
      else if (a === 'ayuda') modal(`<h2>Escribe a tu contacto en MOVE IN</h2><p class="pub-muted">Respondemos en horario laboral (lunes a viernes, 9:00–18:00).</p><div class="pub-stack"><a class="pub-btn pub-btn-dark" href="#" data-act="wa">${I('wa')} WhatsApp · +52 55 0000 0000</a><a class="pub-btn pub-btn-line" href="#" data-act="mail">contacto@ejemplo.com</a></div>`, { label: 'Ayuda' });
      else if (a === 'wa' || a === 'mail') { e.preventDefault(); say(a === 'wa' ? 'Abriendo WhatsApp (demostración)' : 'Abriendo correo (demostración)'); }
    });
  }
  function ownerClicks() {}

  /* helper de tarjeta de propiedad compacta */
  const thumb = (r, cls) => `<img class="pub-thumb ${cls || ''}" src="${foto(r.p, 0)}" alt="${esc(r.titulo)}" loading="lazy">`;

  /* ═════ MX-SCR-119 · Landing «Publica tu propiedad» ═════ */
  window.MXP['MX-SCR-119'] = () => {
    const st = ESTADO();
    document.body.classList.add('pub-body');
    const nav = window.publicNav ? window.publicNav() : '';
    const mxp = pick('MX', 1), dop = pick('DO', 3), mxp2 = pick('MX', 4);
    const steps = [
      ['Cuéntanos de tu propiedad', 'Un asistente de 7 pasos: datos, ubicación con pin, características, fotos, documentos y mandato. Puedes guardar y continuar después.', 'home'],
      ['Moderación de MOVE IN', 'Nuestro equipo compara lo que envías con tus documentos privados. Si falta algo, te pedimos cambios con observaciones claras.', 'shield'],
      ['Publicamos tu anuncio', 'Al aprobarse, tu propiedad aparece en el mapa y en búsquedas, con tu Property Concierge para atender visitas.', 'eye'],
      ['Sigues el desempeño', 'Consulta vistas, guardados y contactos. Te avisamos antes de que venza tu mandato para renovarlo.', 'grid']
    ];
    const faq = [
      ['¿Cuánto tarda la revisión?', 'En promedio 2 días hábiles. Verás cada cambio de estado en tu portal y por correo.'],
      ['¿Quién ve mis documentos?', 'Solo el equipo autorizado de MOVE IN. Los documentos privados nunca se publican ni se comparten con compradores.'],
      ['¿Qué es el mandato?', 'Es el acuerdo que nos autoriza a promocionar tu propiedad durante una vigencia. Al vencer sin renovación, el anuncio se despublica automáticamente.'],
      ['¿Puedo publicar en México y en Punta Cana?', 'Sí. Cada propiedad se publica en la moneda del país donde se encuentra (MXN, USD o DOP).'],
      ['¿Tiene costo publicar?', 'Las condiciones comerciales se acuerdan en el mandato. El envío de la solicitud no tiene costo.']
    ];
    const sample = (p, tag) => `<a class="pub-sample" href="MX-SCR-107.html?id=${p.id}"><img src="${foto(p, 0)}" alt="${esc(p.titulo)}" loading="lazy"><b>${money(p.precio, p.moneda)}${p.tipo === 'renta' ? ' / mes' : ''}</b><span>${esc(p.zona)} · ${esc(p.paisNombre)}</span><i>${tag}</i></a>`;
    const content = st === 'normal' ? `
      <section class="pub-hero">
        <div class="pub-hero-txt"><p class="pub-eyebrow">PARA PROPIETARIOS</p><h1>Publica tu propiedad con respaldo de MOVE IN</h1><p class="pub-lead">Envía tu solicitud en minutos, nosotros la revisamos y la mostramos a compradores e inquilinos verificados en México y Punta Cana.</p>
          <div class="pub-cta-row"><a class="pub-btn pub-btn-red pub-btn-lg" href="MX-SCR-402.html">Publicar mi propiedad ${I('arrow')}</a><a class="pub-btn pub-btn-line pub-btn-lg" href="MX-SCR-401.html">Ya tengo cuenta · Ver mis solicitudes</a></div>
          <ul class="pub-trust"><li>${I('shield')} Documentos privados protegidos</li><li>${I('clock')} Revisión en ~2 días hábiles</li><li>${I('check')} Sin costo por enviar</li></ul></div>
        <div class="pub-hero-vis" aria-hidden="false">${sample(dop, 'Cap Cana · publicada')}${sample(mxp, 'CDMX · publicada')}<div class="pub-float"><span class="pub-dot-ok"></span><div><b>Solicitud aprobada</b><small>Tu anuncio ya está en el mapa</small></div></div></div>
      </section>
      <section class="pub-sec" id="proceso"><div class="pub-sec-h"><p class="pub-eyebrow">PROCESO</p><h2>Así funciona la moderación</h2><p>Cada propiedad pasa por una revisión humana antes de salir publicada. Es lo que mantiene el catálogo confiable.</p></div>
        <ol class="pub-steps">${steps.map((s, i) => `<li><span class="pub-step-n">${i + 1}</span>${I(s[2], 'pub-step-i')}<h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></section>
      <section class="pub-sec pub-split"><div><p class="pub-eyebrow">ESTADOS CLAROS</p><h2>Siempre sabes en qué punto está tu solicitud</h2><p>Desde el borrador hasta la publicación, cada estado tiene un significado y una siguiente acción.</p>
          <div class="pub-flow">${['borrador', 'revision', 'cambios', 'aprobada', 'publicada'].map(k => badge(k)).join('<span class="pub-sep"></span>')}</div>
          <ul class="pub-checks"><li>${I('check')} Observaciones del moderador con respuesta directa</li><li>${I('check')} Aviso 30 días antes de que venza el mandato</li><li>${I('check')} Despublicación automática si el mandato vence</li></ul></div>
        <div class="pub-card pub-mini"><div class="pub-mini-h"><b>Solicitud SOL-2037</b>${badge('cambios')}</div><p class="pub-muted">Roma Norte · Renta</p><div class="pub-quote">${I('chat')}<p><b>Moderador:</b> Falta la planta arquitectónica y una foto de la cocina. Súbelas y reenviamos a revisión.</p></div><a class="pub-btn pub-btn-dark pub-btn-sm" href="MX-SCR-403.html?id=SOL-2037">Ver detalle de solicitud</a></div></section>
      <section class="pub-sec"><div class="pub-sec-h"><p class="pub-eyebrow">TENDRÁS A LA MANO</p><h2>Lo que necesitas para enviar tu solicitud</h2></div>
        <div class="pub-req">${[['home', 'Datos de la propiedad', 'Tipo, operación, precio en la moneda del país, superficie y amenidades.'], ['img', 'Mínimo 5 fotos', 'Luz natural, horizontales y de buena calidad. Puedes añadir video o recorrido.'], ['lock', 'Documentos privados', 'Escritura o título, identificación y comprobantes. Solo los ve el equipo autorizado.'], ['cal', 'Mandato y vigencia', 'Elige 6, 12 o 18 meses de vigencia y acepta los términos.']].map(r => `<div class="pub-card">${I(r[0], 'pub-req-i')}<h3>${r[1]}</h3><p>${r[2]}</p></div>`).join('')}</div></section>
      <section class="pub-sec"><div class="pub-sec-h"><p class="pub-eyebrow">PROPIEDADES PUBLICADAS</p><h2>Se verán así en MOVE IN</h2></div><div class="pub-samples">${sample(mxp, 'Venta')}${sample(dop, 'Venta')}${sample(mxp2, P().length ? 'Renta' : '')}</div></section>
      <section class="pub-sec pub-faq-sec"><div class="pub-sec-h"><h2>Preguntas frecuentes</h2></div><div class="pub-faq">${faq.map((f, i) => `<details ${i === 0 ? 'open' : ''}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section>
      <section class="pub-band"><div><h2>¿Listo para publicar?</h2><p>Empieza ahora y guarda tu avance. Si prefieres hablar con alguien, te acompañamos.</p></div><div class="pub-cta-row"><a class="pub-btn pub-btn-red pub-btn-lg" href="MX-SCR-402.html">Empezar solicitud</a><button class="pub-btn pub-btn-wht pub-btn-lg" data-act="ayuda">Hablar con MOVE IN</button></div></section>`
      : `<div class="pub-narrow">${stateBlock(st, { vacio: 'No hay contenido disponible por ahora.', cta: ['Ir al inicio', 'MX-SCR-101.html'], home: 'MX-SCR-101.html' })}</div>`;
    qs('#app').innerHTML = `${st === 'offline' ? '<div class="pub-offline" role="status">Sin conexión · mostrando contenido guardado</div>' : ''}<div class="pub-land">${nav}<main>${content}</main>${window.footer ? window.footer() : ''}</div>`;
  };

  /* ═════ MX-SCR-401 · Dashboard del propietario ═════ */
  window.MXP['MX-SCR-401'] = () => {
    const rs = REQS.map(r => ({ ...r, e: estadoDe(r) }));
    const cnt = k => rs.filter(r => r.e === k).length;
    const aviso = rs.filter(r => r.mandato != null && r.mandato <= 30);
    const stats = [['Solicitudes', rs.length, 'MX-SCR-404.html'], ['En revisión', cnt('revision'), 'MX-SCR-404.html?f=revision'], ['Cambios solicitados', cnt('cambios'), 'MX-SCR-404.html?f=cambios'], ['Publicadas', cnt('publicada'), 'MX-SCR-404.html?f=publicada']];
    const inner = `
      <div class="pub-stats">${stats.map(s => `<a class="pub-stat" href="${s[2]}"><strong>${s[1]}</strong><span>${s[0]}</span></a>`).join('')}</div>
      ${aviso.length ? `<div class="pub-alerts">${aviso.map(r => `<div class="pub-alert pub-alert-${r.mandato < 0 ? 'bad' : 'warn'}">${I('alert')}<div><b>${r.mandato < 0 ? 'Mandato vencido' : 'Mandato por vencer'} · ${esc(r.zona)}</b><p>${esc(r.titulo)} · ${mandatoTxt(r)}${r.mandato < 0 ? '. El anuncio fue despublicado.' : '.'}</p></div><a class="pub-btn pub-btn-dark pub-btn-sm" href="MX-SCR-405.html?id=${r.id}">Renovar</a></div>`).join('')}</div>` : ''}
      <div class="pub-grid2">
        <section class="pub-card"><div class="pub-card-h"><h2>Mis solicitudes</h2><a class="pub-link" href="MX-SCR-404.html">Ver todas</a></div>
          <ul class="pub-list">${rs.slice(0, 5).map(r => `<li><a href="MX-SCR-403.html?id=${r.id}">${thumb(r)}<div class="pub-li-t"><b>${esc(r.titulo)}</b><span>${esc(r.zona)} · ${r.op} · ${money(r.precio, r.cur)}${r.op === 'Renta' ? '/mes' : ''}</span></div>${badge(r.e)}</a></li>`).join('')}</ul></section>
        <aside class="pub-col">
          <section class="pub-card pub-cta-card"><h2>¿Otra propiedad?</h2><p>Envía una nueva solicitud en unos minutos. Guardamos tu avance automáticamente.</p><a class="pub-btn pub-btn-red" href="MX-SCR-402.html">${I('plus')} Nueva solicitud</a></section>
          <section class="pub-card"><h2>Actividad reciente</h2><ul class="pub-tl">
            <li><i class="pub-tl-d warn"></i><div><b>Cambios solicitados</b><p>SOL-2037 · hace 2 días</p></div></li>
            <li><i class="pub-tl-d info"></i><div><b>Solicitud enviada</b><p>SOL-2041 · hace 3 días</p></div></li>
            <li><i class="pub-tl-d ok"></i><div><b>Propiedad publicada</b><p>SOL-2029 · Cap Cana</p></div></li></ul></section>
        </aside>
      </div>`;
    ownerShell('401', 'Hola, Propietaria A', 'Resumen de tus solicitudes, estados y avisos de mandato.', inner, { cta: '<a class="pub-btn pub-btn-red" href="MX-SCR-402.html">' + I('plus') + ' Nueva solicitud</a>', state: { vacio: 'Aún no has enviado solicitudes. Publica tu primera propiedad.' } });
  };

  /*__PART2__*/
})();

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar

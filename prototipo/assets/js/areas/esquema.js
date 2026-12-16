;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('esquema')<0)window.MXP={};})(); // compuerta ronda F: no borrar
// Área «esquema»: sobrescribe pantallas registrándolas en window.MXP['MX-SCR-NNN'] (se carga después de grupos/).
window.MXP = window.MXP || {};

/* ───────────── Sonda de esquema (?esquema=1) ─────────────
   Solo se activa con ?esquema=1. La usa tools/generar_esquema.py (Chromium sin cabeza):
   tras renderizar, mide regiones, enlaces, componentes y estados y los deja en <script id="esquema-data">. */
(function () {
  const q = new URLSearchParams(location.search);
  if (q.get('esquema') !== '1') return;
  const COMP = [
    ['Navbar pública', '.brand-nav'], ['Sidebar', '[class*="sidebar"],[class*="-side"],.mx-nav'], ['Topbar', '[class*="topbar"],.mx-top'],
    ['Tarjeta de propiedad', '.listing-card,.property-card,[class*="prop-card"]'], ['Chips de filtro', '.chip,.category-filters,[class*="chips"]'],
    ['Pin precio de mapa', '.price-pin,.map-pin,[class*="pin"]'], ['Mapa', '.leaflet-container,[id*="map"]'], ['Galería + Lightbox', '[class*="gallery"],[class*="galeria"]'],
    ['Panel sticky contacto', '[class*="sticky"]'], ['Bottom sheet móvil', '[class*="sheet"]'], ['Modal/Dialog', 'dialog,[role="dialog"],.modal'],
    ['Tabs', '[class*="tabs"],[role="tablist"]'], ['DataTable', 'table,[class*="table"]'], ['Accordion', 'details'], ['Badge', '.badge,[class*="badge"]'],
    ['Button', '.btn'], ['Input', 'input:not([type=checkbox]):not([type=radio]),textarea'], ['Select', 'select'], ['Checkbox', 'input[type=checkbox]'],
    ['Switch', '[class*="switch"],[role="switch"]'], ['Skeleton', '[class*="skeleton"]'], ['Empty state', '[class*="empty"]'], ['Avatar de perfil', '.avatar,[class*="mx-av"]'],
    ['Tarjeta Concierge', '[class*="concierge"]'], ['Burbujas de chat', '[class*="bubble"],[class*="chat"]'], ['Journey 7 etapas', '[class*="journey"]'],
    ['Timeline actividad', '[class*="timeline"]'], ['Alert', '[class*="alert"],[class*="banner"]'], ['Stepper solicitud', '[class*="stepper"]'],
    ['Breadcrumb', '[class*="breadcrumb"]'], ['Pagination', '[class*="pagination"]'], ['Toast', '[data-toast]']
  ];
  const regionOf = (el) => {
    const t = el.tagName.toLowerCase(), c = (el.className && el.className.baseVal === undefined ? el.className : '') + '', cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (t === 'header' || /(^|[\s-])(topnav|brand-nav|topbar|mx-top|header|navbar)/.test(c)) return 'header';
    if (t === 'footer' || /(^|[\s-])footer/.test(c)) return 'footer';
    if ((cs.position === 'fixed' || cs.position === 'sticky') && r.bottom >= innerHeight - 4 && r.height < 120 && r.width > innerWidth * .6) return 'bottom';
    if (/sheet|drawer/.test(c) && cs.position === 'fixed') return 'panel';
    if (t === 'aside' || /sidebar|(^|[\s-])side($|[\s-])|mx-nav|rail/.test(c)) return r.width < innerWidth * .34 && r.left < innerWidth * .5 ? 'sidebar' : 'panel';
    if (t === 'main' || /(^|[\s-])(main|content|mx-body|page)($|[\s-])/.test(c)) return 'contenido';
    return null;
  };
  const run = () => {
    const app = document.querySelector('#app') || document.body, out = { w: innerWidth, h: Math.max(document.documentElement.scrollHeight, innerHeight), boxes: [], links: [], comps: [], classes: {} };
    const seen = [];
    app.querySelectorAll('*').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 24 || r.height < 12) return;
      const reg = regionOf(el);
      if (!reg) return;
      const x = r.left + scrollX, y = r.top + scrollY;
      if (seen.some((s) => s.reg === reg && s.el.contains(el))) return;
      for (let i = seen.length - 1; i >= 0; i--) if (seen[i].reg === reg && el.contains(seen[i].el)) seen.splice(i, 1);
      seen.push({ reg, el, x, y, w: r.width, h: r.height });
    });
    out.boxes = seen.map((s) => ({ r: s.reg, x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.w), h: Math.round(s.h), t: s.el.tagName.toLowerCase(), c: ((s.el.className + '') || '').split(/\s+/)[0] || '' }));
    const lab = (el) => (el.getAttribute('aria-label') || el.textContent || el.title || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    const ids = new Set();
    app.querySelectorAll('a[href],[data-go],[data-modal],[data-toast],[data-write],form,[data-tab],[data-q]').forEach((el) => {
      let tipo = 'accion', dest = '';
      const href = el.getAttribute('href') || '', m = href.match(/MX-SCR-(\d{3})/) || (el.dataset.go || '').match(/MX-SCR-(\d{3})/);
      if (m) { tipo = 'nav'; dest = 'MX-SCR-' + m[1]; }
      else if (el.dataset.modal !== undefined) { tipo = 'modal'; dest = el.dataset.modal; }
      else if (el.dataset.toast !== undefined) { tipo = 'toast'; dest = el.dataset.toast; }
      else if (el.tagName === 'FORM') { tipo = 'form'; dest = el.id || 'formulario'; }
      else if (el.dataset.tab !== undefined) { tipo = 'tab'; dest = el.dataset.tab; }
      else if (/^(https?:|mailto:|tel:|#)/.test(href)) { tipo = 'externo'; dest = href.slice(0, 40); }
      else if (href) { tipo = 'otro'; dest = href.slice(0, 40); }
      const key = tipo + dest + lab(el);
      if (ids.has(key)) return; ids.add(key);
      const z = el.closest('aside,[class*="sidebar"],[class*="-side"],.side') ? 's' : el.closest('header,nav,footer,.brand-nav') ? 'g' : 'c';
      out.links.push({ t: tipo, z, d: dest, l: el.tagName === 'FORM' ? (el.getAttribute('aria-label') || 'Enviar formulario') : lab(el) });
    });
    COMP.forEach(([n, sel]) => { try { const k = app.querySelectorAll(sel).length; if (k) out.comps.push([n, k]); } catch (e) { /* selector no válido */ } });
    app.querySelectorAll('[class]').forEach((el) => (el.className + '').split(/\s+/).forEach((c) => { if (c) out.classes[c] = (out.classes[c] || 0) + 1; }));
    const h = app.querySelector('h1,h2');
    out.h1 = h ? h.textContent.replace(/\s+/g, ' ').trim().slice(0, 90) : '';
    out.txt = app.innerText.replace(/\s+/g, ' ').trim().length;
    out.skel = !!app.querySelector('[class*="skeleton"],[aria-busy="true"]');
    out.title = document.title; out.sw = document.documentElement.scrollWidth; out.err = window.__esqErr || 0;
    const s = document.createElement('script'); s.type = 'application/json'; s.id = 'esquema-data'; s.textContent = JSON.stringify(out);
    document.body.append(s);
  };
  window.addEventListener('load', () => setTimeout(run, 1500));
})();


/* ───────────── Pantallas institucionales y legales 120-125 (prefijo esq-) ───────────── */
(function () {
  const MXP = window.MXP;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const qs = new URLSearchParams(location.search);
  const state = () => { const s = qs.get('estado') || 'normal'; return s === 'sin-permisos' ? 'sinpermiso' : s; };
  const P = () => window.MOVEIN_PROPERTIES || [];
  const img = (p, i = 0) => '../' + (window.fotoDe ? window.fotoDe(p, i) : p.imagen);
  const pick = (n) => { const a = P(); return a.length ? a[n % a.length] : null; };
  const ic = (d, s = 20) => `<svg class="esq-ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', phone: '<path d="M6.5 4h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 4.5 6a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', down: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>', doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>', user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-4 3.5-6 7-6s6.2 2 7 6"/>'
  };
  const I = (k, s) => ic(IC[k], s);

  /** Estados comunes (carga/vacío/error/sin permiso/offline) dentro del chrome público. */
  const stateView = (s, ctx) => {
    if (s === 'carga') return `<main class="esq-main" aria-busy="true"><div class="esq-sk esq-sk-h"></div><div class="esq-sk esq-sk-l"></div><div class="esq-sk esq-sk-l short"></div><div class="esq-sk-grid"><div class="esq-sk esq-sk-c"></div><div class="esq-sk esq-sk-c"></div><div class="esq-sk esq-sk-c"></div></div></main>`;
    const m = {
      vacio: ['◌', 'Aún no hay contenido', `Esta sección de «${ctx}» todavía no tiene información publicada.`, '<a class="btn btn-primary" href="MX-SCR-103.html">Explorar propiedades</a>'],
      error: ['!', 'No pudimos cargar la página', 'Hubo un problema al conectar. Tu información no se perdió. Intenta de nuevo en unos segundos.', '<button class="btn btn-primary" onclick="location.search=\'\'">Reintentar</button> <a class="btn btn-outline" href="MX-SCR-101.html">Ir al inicio</a>'],
      sinpermiso: ['🔒', 'Necesitas iniciar sesión', 'Para ver esta sección debes entrar con tu cuenta MOVE IN.', '<a class="btn btn-primary" href="MX-SCR-201.html">Iniciar sesión</a> <a class="btn btn-outline" href="MX-SCR-101.html">Volver al inicio</a>'],
      offline: ['⌁', 'Sin conexión', 'Puedes seguir leyendo lo ya cargado; el envío de formularios se reanudará al reconectar.', '<button class="btn btn-primary" onclick="location.reload()">Reintentar conexión</button>']
    }[s];
    return `<main class="esq-main"><div class="esq-state"><span aria-hidden="true">${m[0]}</span><h1>${m[1]}</h1><p>${m[2]}</p><div>${m[3]}</div></div></main>`;
  };
  const page = (title, bodyFn, ctx) => {
    document.title = title + ' · MOVE IN';
    const s = state();
    const off = s === 'offline' ? '<div class="esq-offline" role="status">⌁ Sin conexión · mostrando lo último que cargó.</div>' : '';
    const body = s === 'normal' ? bodyFn() : s === 'offline' && qs.get('contenido') !== '0' ? off + bodyFn() : stateView(s, ctx || title);
    $('#app').innerHTML = `${window.publicNav()}${body}${window.footer()}`;
    $('#app').dataset.esq = '1';
  };
  const field = (id, label, ctl, hint) => `<div class="esq-f"><label for="${id}">${label}</label>${ctl}<p class="esq-err" id="${id}-e" hidden></p>${hint ? `<small>${hint}</small>` : ''}</div>`;
  const validate = (form) => {
    let ok = true, first = null;
    $$('[data-req]', form).forEach((el) => {
      const e = $('#' + el.id + '-e', form);
      const bad = el.type === 'checkbox' ? !el.checked : !String(el.value).trim() || (el.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (e) { e.hidden = !bad; e.textContent = bad ? (el.type === 'email' ? 'Escribe un correo válido, por ejemplo nombre@ejemplo.com.' : el.type === 'checkbox' ? 'Necesitamos tu aceptación para continuar.' : 'Este campo es obligatorio.') : ''; }
      if (bad) { ok = false; first = first || el; }
    });
    if (first) first.focus();
    return ok;
  };
  const folio = (p) => p + '-' + String(Math.floor(Date.now() / 1000) % 100000).padStart(5, '0');

  /* ---------- 120 · Sobre MOVE IN ---------- */
  MXP['MX-SCR-120'] = () => page('Sobre MOVE IN', () => {
    const a = pick(0), b = pick(7), c = pick(14), d = pick(21);
    const steps = [['search', 'Explora con claridad', 'Mapa, filtros y fichas completas con fotos, precio y ubicación aproximada para decidir con calma.', 'MX-SCR-103.html', 'Explorar propiedades'], ['cal', 'Visita con acompañamiento', 'Agenda una visita y tu Concierge te guía antes, durante y después del recorrido.', 'MX-SCR-113.html', 'Agendar una visita'], ['key', 'Avanza con tu Journey', 'Siete etapas hasta el cierre y MOVE IN Care, con documentos y mensajes en un solo lugar.', 'MX-SCR-301.html', 'Ver Mi Journey']];
    return `<main class="esq-main esq-about">
<section class="esq-hero"><div class="esq-hero-t"><span class="esq-kick">ACERCA DE MOVE IN</span><h1>El camino a tu próximo hogar, con más claridad.</h1><p>Reunimos propiedades verificadas en México y Punta Cana y un equipo que te acompaña en cada paso: comprar, rentar o publicar.</p><div class="esq-cta"><a class="btn btn-primary cu-cta-red esq-pillbtn" href="MX-SCR-103.html">Explorar propiedades</a><a class="btn btn-outline esq-pillbtn" href="MX-SCR-121.html">Hablar con nosotros</a></div></div>
<div class="esq-mosaic" aria-hidden="true">${[a, b, c].map((p, i) => p ? `<img class="esq-m${i}" src="${img(p, i)}" alt="" loading="lazy">` : '').join('')}</div></section>
<section class="esq-stats" aria-label="MOVE IN en cifras"><div><b>2 países</b><span>México y República Dominicana</span></div><div><b>+60</b><span>propiedades verificadas</span></div><div><b>7 etapas</b><span>en tu Journey de punta a punta</span></div><div><b>ES · EN</b><span>atención bilingüe</span></div></section>
<section class="esq-sec"><h2>Una experiencia que pone a las personas primero</h2><p class="esq-sub">Tres ideas guían todo lo que construimos.</p><div class="esq-steps">${steps.map((s) => `<article class="esq-step"><span class="esq-bub">${I(s[0], 24)}</span><h3>${s[1]}</h3><p>${s[2]}</p><a href="${s[3]}">${s[4]} →</a></article>`).join('')}</div></section>
<section class="esq-sec esq-values"><div><h2>Transparencia antes que promesas</h2><p>Mostramos qué está confirmado y qué no: ubicación aproximada por privacidad, precios en la moneda del anuncio y un check de verificación en las propiedades MOVE IN Select.</p><ul class="esq-ticks"><li>${I('shield', 18)} Verificación de propiedad MOVE IN Select</li><li>${I('lock', 18)} Datos protegidos y consentimiento explícito</li><li>${I('chat', 18)} Un Concierge asignado, no un buzón anónimo</li></ul><a class="btn btn-outline esq-pillbtn" href="MX-SCR-123.html">Cómo cuidamos tus datos</a></div>${a ? `<figure class="esq-fig"><img src="${img(b, 2)}" alt="Interior de una propiedad de muestra" loading="lazy"><figcaption>${esc(b.titulo)} · ${esc(b.zona)}</figcaption></figure>` : ''}</section>
<section class="esq-sec"><h2>El equipo detrás de tu mudanza</h2><div class="esq-team">${[['Concierge', 'Te acompaña de la primera consulta al cierre.', 'chat'], ['Asesor inmobiliario', 'Coordina visitas, documentos y negociación.', 'home'], ['Equipo de verificación', 'Revisa propiedad, mandato y datos publicados.', 'shield'], ['Soporte MOVE IN', 'Resuelve dudas de tu cuenta y de la plataforma.', 'user']].map((t) => `<article><span class="esq-bub sm">${I(t[2], 20)}</span><h3>${t[0]}</h3><p>${t[1]}</p></article>`).join('')}</div></section>
<section class="esq-band"><div><h2>¿Tienes una propiedad para publicar?</h2><p>Envía tu solicitud y el equipo la revisa antes de publicarla.</p></div><div class="esq-cta"><a class="btn btn-primary cu-cta-red esq-pillbtn" href="MX-SCR-119.html">Publica tu propiedad</a><a class="btn esq-btn-inv" href="MX-SCR-122.html">Ver preguntas frecuentes</a></div></section></main>`;
  });

  /* ---------- 121 · Contacto general ---------- */
  const CONTACT_TOPICS = [['Comprar o rentar', 'Asesoría para encontrar y visitar propiedades', 'home'], ['Publicar mi propiedad', 'Dudas sobre mandato, moderación o fotos', 'key'], ['Mi cuenta o mi Journey', 'Seguimiento de visitas, documentos o acceso', 'user']];
  MXP['MX-SCR-121'] = () => page('Contacto general', () => `<main class="esq-main"><nav class="esq-crumb" aria-label="Ruta"><a href="MX-SCR-101.html">Inicio</a> › <a href="MX-SCR-120.html">Sobre MOVE IN</a> › Contacto</nav>
<div class="esq-two"><section><span class="esq-kick">ESTAMOS PARA AYUDARTE</span><h1>Hablemos de tu próximo paso</h1><p class="esq-sub">Cuéntanos qué necesitas y el equipo adecuado te responde en menos de un día hábil en México y Punta Cana.</p>
<div class="esq-topics" role="group" aria-label="Temas rápidos">${CONTACT_TOPICS.map(t => `<button type="button" class="esq-topic" data-ctopic="${t[0]}"><span class="esq-bub sm">${I(t[2], 18)}</span><span><b>${t[0]}</b><small>${t[1]}</small></span></button>`).join('')}</div>
<div class="esq-formcard"><form class="esq-form" id="esq-contact" novalidate aria-label="Formulario de contacto"><div class="esq-row2">${field('c-n', 'Nombre', '<input id="c-n" data-req autocomplete="name" placeholder="Tu nombre">')}${field('c-e', 'Correo', '<input id="c-e" type="email" data-req autocomplete="email" placeholder="nombre@ejemplo.com">')}</div>
<div class="esq-row2">${field('c-t', 'Teléfono (opcional)', '<input id="c-t" type="tel" autocomplete="tel" placeholder="+52 55 0000 0000">')}${field('c-m', 'Motivo', '<select id="c-m"><option>Consulta general</option><option>Comprar o rentar</option><option>Publicar mi propiedad</option><option>Mi cuenta o mi Journey</option><option>Prensa y alianzas</option></select>')}</div>
${field('c-p', 'Mensaje', '<textarea id="c-p" rows="5" data-req placeholder="¿Cómo podemos ayudarte?"></textarea>')}
<div class="esq-f"><label class="esq-chk"><input type="checkbox" id="c-c" data-req> Acepto el <a href="MX-SCR-123.html">aviso de privacidad</a> para que me contacten.</label><p class="esq-err" id="c-c-e" hidden></p></div>
<div class="esq-formfoot"><button class="btn btn-primary cu-cta-red esq-pillbtn esq-lg" type="submit">Enviar mensaje</button><small class="esq-muted">Prototipo de demostración · sin envío a servidor externo</small></div></form>
<div class="esq-ok" id="esq-contact-ok" hidden role="status"><span>${I('check', 28)}</span><h2>Mensaje registrado (demostración)</h2><p>En producción, tu solicitud se asigna al equipo de <b id="c-motivo"></b> con el folio <b id="c-folio"></b> y respuesta en menos de 1 día hábil.</p><div class="esq-cta"><a class="btn btn-primary cu-cta-red esq-pillbtn" href="MX-SCR-103.html">Seguir explorando</a><button class="btn btn-outline esq-pillbtn" id="c-otro">Enviar otro mensaje</button></div></div></div></section>
<aside class="esq-side"><article class="esq-card esq-card-hi"><span class="esq-badge-ok">${I('clock', 14)} Respuesta &lt; 1 día hábil</span><h2>Atención directa</h2><p>Nuestro equipo en Ciudad de México y Punta Cana acompaña a compradores, inquilinos y propietarios.</p></article>
<article class="esq-card"><h2>Canales de contacto</h2><ul class="esq-list"><li>${I('phone', 18)}<div><b>+52 55 0000 0000</b><small>Lun a vie · 9:00 a 18:00 (CDMX)</small></div></li><li>${I('mail', 18)}<div><b>contacto@ejemplo.com</b><small>Atención bilingüe ES / EN</small></div></li><li>${I('pin', 18)}<div><b>Ciudad de México · Punta Cana</b><small>Oficinas con cita previa</small></div></li></ul></article>
<article class="esq-card"><h2>¿Buscas una respuesta rápida?</h2><p>Consulta nuestras preguntas frecuentes sobre visitas, precios, publicación y privacidad.</p><a class="btn btn-outline esq-pillbtn" href="MX-SCR-122.html">Ver preguntas frecuentes</a></article></aside></div></main>`);
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'esq-contact') {
      e.preventDefault();
      if (e.target.dataset.busy === '1') return;
      if (!validate(e.target)) return;
      e.target.dataset.busy = '1';
      const fol = folio('CONT');
      $('#c-folio').textContent = fol;
      $('#c-motivo').textContent = ($('#c-m') && $('#c-m').value) || 'Consulta general';
      e.target.hidden = true;
      $('#esq-contact-ok').hidden = false;
      delete e.target.dataset.busy;
      window.toast && window.toast('Mensaje registrado · folio demo ' + fol);
    }
    if (e.target.id === 'esq-arco') { e.preventDefault(); arcoSubmit(e.target); }
  });
  document.addEventListener('click', (e) => {
    if (e.target.id === 'c-otro') { $('#esq-contact').reset(); $('#esq-contact').hidden = false; $('#esq-contact-ok').hidden = true; }
    const tp = e.target.closest('[data-ctopic]');
    if (tp && $('#c-m')) { $('#c-m').value = tp.dataset.ctopic; $$('[data-ctopic]').forEach(b => b.classList.toggle('on', b === tp)); $('#c-p') && $('#c-p').focus(); }
  });

  /* ---------- 122 · Preguntas frecuentes ---------- */
  const FAQ = [
    ['Comprar', '¿Cómo solicito una visita?', 'Abre la ficha de una propiedad, elige «Agendar visita» y selecciona una fecha y un horario disponibles. Tu Concierge confirma por correo y mensaje.'],
    ['Comprar', '¿La ubicación del mapa es exacta?', 'No. Mostramos una ubicación aproximada para cuidar la privacidad de quien vive o publica. La dirección exacta se comparte al confirmar tu visita.'],
    ['Comprar', '¿Qué significa MOVE IN Select?', 'Es una propiedad cuyo mandato y datos fueron revisados por el equipo. Verás el check de verificación en la ficha y en la tarjeta.'],
    ['Rentar', '¿Puedo rentar por periodos cortos?', 'Algunas propiedades admiten renta de corta estancia; se indica en la ficha. Para el resto, la renta es de largo plazo con contrato anual.'],
    ['Rentar', '¿En qué moneda veo los precios?', 'Siempre en la moneda del anuncio (MXN, USD o DOP). En Punta Cana puedes alternar entre USD y DOP desde el selector de país y moneda.'],
    ['Visitas', '¿Puedo cancelar o reprogramar una visita?', 'Sí, desde Mis visitas o respondiendo al correo de confirmación, hasta 12 horas antes del horario acordado.'],
    ['Visitas', '¿Cuánto cuesta una visita?', 'Las visitas no tienen costo. Tu Concierge puede acompañarte o coordinar con el asesor de la propiedad.'],
    ['Publicar', '¿Cómo publico mi propiedad?', 'Envía una solicitud con los datos básicos y fotos. El equipo la revisa y te avisa si se aprueba o si necesita cambios antes de publicarla.'],
    ['Publicar', '¿Qué es el mandato y cuándo vence?', 'Es la autorización para promocionar tu inmueble. Te avisamos por correo cuando esté por vencer para que lo renueves.'],
    ['Cuenta y privacidad', '¿Cómo guardo propiedades?', 'Toca el corazón de cualquier tarjeta. Tus guardadas aparecen en «Guardadas» y puedes organizarlas en colecciones.'],
    ['Cuenta y privacidad', '¿Cómo ejerzo mis derechos ARCO?', 'Completa el formulario de derechos ARCO. Respondemos en un máximo de 20 días hábiles.'],
    ['Cuenta y privacidad', '¿Cómo recupero mi contraseña?', 'En la pantalla de acceso elige «Olvidé mi contraseña». Te enviamos un enlace de un solo uso al correo registrado.']
  ];
  const faqList = (cat, q) => {
    const t = q.toLowerCase().trim();
    const L = FAQ.filter((f) => (cat === 'Todas' || f[0] === cat) && (!t || (f[1] + f[2] + f[0]).toLowerCase().includes(t)));
    const meta = `<div class="esq-faqmeta"><span>Mostrando <b>${L.length}</b> de ${FAQ.length} preguntas${cat !== 'Todas' ? ' en «' + esc(cat) + '»' : ''}</span>${L.length ? '<button type="button" class="esq-linkbtn" id="faq-toggle">Expandir todas</button>' : ''}</div>`;
    return meta + (L.length ? L.map((f, idx) => `<details class="esq-faq" ${idx === 0 && !t ? 'open' : ''}><summary><span class="esq-faq-q">${f[1]}</span><small>${f[0]}</small></summary><p>${f[2]}</p></details>`).join('') : `<div class="esq-state esq-inline"><span>⌕</span><h2>No encontramos resultados para «${esc(q)}»</h2><p>Prueba con otras palabras o escríbenos directamente.</p><a class="btn btn-primary cu-cta-red esq-pillbtn" href="MX-SCR-121.html">Contactar al equipo</a></div>`);
  };
  MXP['MX-SCR-122'] = () => {
    page('Preguntas frecuentes', () => `<main class="esq-main esq-narrow"><nav class="esq-crumb" aria-label="Ruta"><a href="MX-SCR-101.html">Inicio</a> › <a href="MX-SCR-120.html">Sobre MOVE IN</a> › Preguntas frecuentes</nav><span class="esq-kick">CENTRO DE AYUDA</span><h1>¿En qué podemos ayudarte?</h1><p class="esq-sub">Busca por palabra clave o explora por categoría para avanzar con claridad.</p>
<div class="esq-search">${I('search', 20)}<input id="faq-q" type="search" placeholder="Busca: visitas, moneda, mandato, ARCO…" aria-label="Buscar en preguntas frecuentes"></div>
<div class="esq-pills" role="tablist" aria-label="Categorías">${['Todas', 'Comprar', 'Rentar', 'Visitas', 'Publicar', 'Cuenta y privacidad'].map((c, i) => `<button role="tab" class="esq-pill${i ? '' : ' on'}" data-faqc="${c}" aria-selected="${!i}">${c}</button>`).join('')}</div>
<div id="faq-list" aria-live="polite">${faqList('Todas', '')}</div>
<section class="esq-band"><div><h2>¿No encontraste lo que buscabas?</h2><p>Nuestro equipo responde en menos de un día hábil en México y Punta Cana.</p></div><div class="esq-cta"><a class="btn btn-primary cu-cta-red esq-pillbtn" href="MX-SCR-121.html">Contactar al equipo</a><a class="btn esq-btn-inv" href="MX-SCR-125.html">Derechos ARCO</a></div></section></main>`);
    let cat = 'Todas', expanded = false;
    const up = () => { const l = $('#faq-list'); if (l) { expanded = false; l.innerHTML = faqList(cat, $('#faq-q').value); } };
    $('#faq-q') && $('#faq-q').addEventListener('input', up);
    $$('[data-faqc]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.faqc; $$('[data-faqc]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); up(); }));
    const fl = $('#faq-list');
    if (fl) fl.addEventListener('click', (e) => {
      if (e.target.id === 'faq-toggle') {
        expanded = !expanded;
        $$('details.esq-faq', fl).forEach(d => { d.open = expanded; });
        e.target.textContent = expanded ? 'Contraer todas' : 'Expandir todas';
      }
    });
  };

  /* ---------- 123 · Aviso de privacidad · 124 · Términos ---------- */
  const LEGAL = {
    123: ['Aviso de privacidad', 'Aviso de privacidad integral', [
      ['Quiénes somos', 'MOVE IN es una plataforma que conecta personas que buscan comprar o rentar con propiedades y con un equipo de acompañamiento. El responsable del tratamiento de tus datos es la entidad operadora indicada en el pie de página. Este documento es una versión de demostración.'],
      ['Qué datos recabamos', 'Datos de identificación y contacto (nombre, correo, teléfono), preferencias de búsqueda, propiedades guardadas, solicitudes de contacto y, si publicas, datos de la propiedad y documentos del mandato. No recabamos datos sensibles.'],
      ['Para qué los usamos', 'Atender tus consultas, agendar visitas, dar seguimiento a tu Journey, enviarte alertas de búsquedas guardadas (solo si lo aceptas) y mejorar la plataforma con métricas agregadas.'],
      ['Con quién los compartimos', 'Con el asesor o Concierge asignado y con proveedores que operan la plataforma (alojamiento, correo y CRM). No vendemos tus datos.'],
      ['Tus derechos ARCO', 'Puedes solicitar acceso, rectificación, cancelación u oposición en cualquier momento mediante el formulario de derechos ARCO. Respondemos en un máximo de 20 días hábiles.'],
      ['Cookies y analítica', 'Usamos cookies necesarias y, con tu consentimiento, de analítica. Puedes cambiar tus preferencias cuando quieras desde la configuración de privacidad.'],
      ['Contacto de privacidad', 'Escríbenos a contacto@ejemplo.com o al +52 55 0000 0000 para dudas sobre este aviso.']]],
    124: ['Términos y condiciones', 'Términos y condiciones de uso', [
      ['Aceptación', 'Al usar MOVE IN aceptas estos términos. Si no estás de acuerdo, te pedimos no utilizar la plataforma. Este documento es una versión de demostración.'],
      ['Uso de la plataforma', 'Puedes explorar anuncios, guardar propiedades, solicitar visitas y publicar inmuebles de los que seas titular o representante autorizado.'],
      ['Información de las propiedades', 'La información de cada anuncio la aporta quien publica y la revisa el equipo. Debe confirmarse directamente antes de tomar una decisión; los precios se muestran en la moneda del anuncio.'],
      ['Cuentas y seguridad', 'Eres responsable de la confidencialidad de tu acceso. Avísanos si detectas uso no autorizado de tu cuenta.'],
      ['Publicación y mandato', 'Publicar requiere un mandato vigente. MOVE IN puede pausar o retirar anuncios que incumplan estas reglas o cuyo mandato haya vencido.'],
      ['Limitación de responsabilidad', 'MOVE IN facilita el contacto y el acompañamiento, pero no es parte de los contratos entre las personas. El contenido de demostración no constituye oferta ni asesoría legal o financiera.'],
      ['Cambios y contacto', 'Podemos actualizar estos términos y lo avisaremos en la plataforma. Para dudas: contacto@ejemplo.com.']]]
  };
  const legal = (n) => () => {
    const [t, h, secs] = LEGAL[n];
    return `<main class="esq-main"><nav class="esq-crumb" aria-label="Ruta"><a href="MX-SCR-101.html">Inicio</a> › ${t}</nav><div class="esq-legal"><aside class="esq-toc" aria-label="Contenido del documento"><b>En este documento</b><ol>${secs.map((s, i) => `<li><a href="#lg-${i + 1}" data-toc="${i + 1}">${s[0]}</a></li>`).join('')}</ol><div class="esq-toc-act"><button class="btn btn-outline btn-sm" id="lg-pdf">${I('down', 16)} Descargar PDF</button>${n === 123 ? '<a class="btn btn-primary btn-sm" href="MX-SCR-125.html">Ejercer derechos ARCO</a>' : '<a class="btn btn-outline btn-sm" href="MX-SCR-123.html">Ver aviso de privacidad</a>'}</div></aside>
<article class="esq-doc"><span class="esq-kick">MOVE IN · INFORMACIÓN LEGAL</span><h1>${h}</h1><p class="esq-muted">Última actualización: 2 de diciembre de 2026 · Versión 1.4 · Documento informativo de demostración</p>${secs.map((s, i) => `<section id="lg-${i + 1}"><h2>${i + 1}. ${s[0]}</h2><p>${s[1]}</p></section>`).join('')}<div class="esq-doc-f"><span>¿Dudas sobre este documento?</span><a href="MX-SCR-121.html">Contáctanos</a> · <a href="MX-SCR-122.html">Preguntas frecuentes</a>${n === 123 ? ' · <a href="MX-SCR-008.html">Preferencias de cookies</a>' : ''}</div></article></div></main>`;
  };
  const legalInit = () => {
    const b = $('#lg-pdf'); if (b) b.onclick = () => window.toast && window.toast('Descarga del PDF de demostración preparada');
    const links = $$('[data-toc]'), secs = links.map((a) => $(a.getAttribute('href')));
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id)); }), { rootMargin: '-20% 0px -70% 0px' });
    secs.forEach((s) => s && io.observe(s));
  };
  MXP['MX-SCR-123'] = () => { page('Aviso de privacidad', legal(123)); legalInit(); };
  MXP['MX-SCR-124'] = () => { page('Términos y condiciones', legal(124)); legalInit(); };

  /* ---------- 125 · Derechos ARCO (QA-18: recibo persistente, consulta de estado y bloqueo de duplicados) ---------- */
  const ARCO = [['Acceso', 'Conocer qué datos tuyos tenemos y cómo los usamos.'], ['Rectificación', 'Corregir datos inexactos o incompletos.'], ['Cancelación', 'Pedir que eliminemos tus datos cuando no sean necesarios.'], ['Oposición', 'Oponerte al uso de tus datos para ciertos fines.']];
  const arcoList = () => { try { const a = JSON.parse(localStorage.getItem('mi-arco-receipts') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const arcoSave = (a) => { try { localStorage.setItem('mi-arco-receipts', JSON.stringify(a.slice(0, 20))); } catch (e) { } };
  const maskMail = (m) => { const p = String(m || '').split('@'); return p.length === 2 ? p[0].slice(0, 2) + '••••@' + p[1] : '••••'; };
  let arcoLock = false;
  const arcoReceiptHtml = (r) => `<div class="esq-ok" role="status"><span>${I('check', 28)}</span><h2>Acuse de solicitud ARCO</h2><p>Tu folio es <b>${esc(r.folio)}</b> (estado: <b>${esc(r.estado)}</b>). Responderemos a <b>${esc(r.mailMask)}</b> en un máximo de 20 días hábiles.</p>
    <dl class="esq-arco-dl"><div><dt>Derecho</dt><dd>${esc(r.derecho)}</dd></div><div><dt>Fecha de registro</dt><dd>${esc(r.fecha)}</dd></div><div><dt>Plazo legal</dt><dd>20 días hábiles</dd></div></dl>
    <div class="esq-cta"><button type="button" class="btn btn-outline esq-pillbtn" data-arco-copy="${esc(r.folio)}">Copiar folio</button><a class="btn btn-primary cu-cta-red esq-pillbtn" href="MX-SCR-101.html">Volver al inicio</a><a class="btn btn-outline esq-pillbtn" href="MX-SCR-123.html">Ver aviso de privacidad</a></div></div>`;
  const arcoSubmit = (f) => {
    if (arcoLock || f.dataset.sent === '1') return;
    if (!validate(f)) return;
    arcoLock = true;
    const btn = $('button[type=submit]', f); if (btn) { btn.disabled = true; btn.textContent = 'Registrando…'; }
    const d = $('input[name=der]:checked', f).value;
    const mail = ($('#a-e').value || '').trim().toLowerCase();
    const desc = ($('#a-d').value || '').trim();
    const fp = d + '|' + mail + '|' + desc;
    const list = arcoList();
    let rec = list.find(x => x.fp === fp);
    if (!rec) {
      rec = {
        folio: folio('ARCO'),
        derecho: d,
        mailMask: maskMail(mail),
        fecha: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', ''),
        estado: 'Recibida · en revisión',
        fp
      };
      list.unshift(rec);
      arcoSave(list);
    }
    f.dataset.sent = '1';
    $('#arco-wrap').innerHTML = arcoReceiptHtml(rec);
    $$('.esq-steps3 li').forEach((l, i) => l.className = i < 3 ? 'done' : '');
    const stBox = $('#arco-status-list');
    if (stBox) stBox.innerHTML = arcoSavedChips();
    window.toast && window.toast('Solicitud ARCO registrada · ' + rec.folio);
    setTimeout(() => { arcoLock = false; }, 600);
  };
  const arcoSavedChips = () => {
    const list = arcoList();
    if (!list.length) return '<p class="esq-muted" style="font-size:.82rem;margin:6px 0 0">Aún no registras solicitudes en este navegador.</p>';
    return `<div class="esq-arco-chips">${list.slice(0, 4).map(r => `<button type="button" class="esq-pill" data-arco-check="${esc(r.folio)}">${esc(r.folio)} · ${esc(r.derecho)}</button>`).join('')}</div>`;
  };
  MXP['MX-SCR-125'] = () => {
    page('Derechos ARCO', () => `<main class="esq-main"><nav class="esq-crumb" aria-label="Ruta"><a href="MX-SCR-123.html">Aviso de privacidad</a> › Derechos ARCO</nav>
<div class="esq-two"><section><span class="esq-kick">PRIVACIDAD · LFPDPPP</span><h1>Solicitud de derechos ARCO</h1><p class="esq-sub">Acceso, rectificación, cancelación u oposición sobre tus datos personales. Es gratuito y genera un acuse con folio verificable.</p>
<ol class="esq-steps3" aria-label="Progreso"><li class="on">1 · Derecho</li><li>2 · Tus datos</li><li>3 · Confirmación</li></ol>
<div id="arco-wrap"><div class="esq-formcard"><form class="esq-form" id="esq-arco" novalidate aria-label="Solicitud ARCO"><fieldset class="esq-radios"><legend>¿Qué derecho deseas ejercer?</legend>${ARCO.map((r, i) => `<label class="esq-radio"><input type="radio" name="der" value="${r[0]}" ${i ? '' : 'checked'}><span><b>${r[0]}</b><small>${r[1]}</small></span></label>`).join('')}</fieldset>
<div class="esq-row2">${field('a-n', 'Nombre completo', '<input id="a-n" data-req autocomplete="name" placeholder="Tu nombre">')}${field('a-e', 'Correo de contacto', '<input id="a-e" type="email" data-req autocomplete="email" placeholder="nombre@ejemplo.com">')}</div>
${field('a-d', 'Descripción de tu solicitud', '<textarea id="a-d" rows="4" data-req placeholder="Describe brevemente qué necesitas y, si aplica, qué datos."></textarea>', 'Evita incluir datos sensibles; no se muestran en la consulta pública de folio.')}
<div class="esq-f"><label class="esq-chk"><input type="checkbox" id="a-c" data-req> Confirmo que la información es correcta y que soy la persona titular de los datos.</label><p class="esq-err" id="a-c-e" hidden></p></div>
<button class="btn btn-primary cu-cta-red esq-pillbtn esq-lg" type="submit">Enviar solicitud</button></form></div></div></section>
<aside class="esq-side"><article class="esq-card"><h2>${I('search', 18)} Consultar estado por folio</h2><p class="esq-muted" style="font-size:.84rem;margin:0 0 10px">Verifica el estado sin exponer datos personales.</p><div class="esq-arco-q"><input id="arco-q" type="text" placeholder="Ej. ARCO-00310" aria-label="Folio ARCO"><button type="button" class="btn btn-outline btn-sm" id="arco-find">Consultar</button></div><div id="arco-res" aria-live="polite"></div><div id="arco-status-list">${arcoSavedChips()}</div></article>
<article class="esq-card"><h2>${I('clock', 20)} Plazos</h2><p>Respondemos en un máximo de <b>20 días hábiles</b> y, si procede, hacemos efectivo el derecho en los 15 días siguientes.</p></article><article class="esq-card"><h2>${I('doc', 20)} Qué necesitas</h2><ul class="esq-ticks"><li>${I('check', 16)} Un correo al que podamos responder</li><li>${I('check', 16)} Descripción clara de tu solicitud</li><li>${I('check', 16)} Podemos pedirte validar tu identidad</li></ul></article><article class="esq-card"><h2>¿Prefieres hablar?</h2><p>contacto@ejemplo.com · +52 55 0000 0000</p><a class="btn btn-outline esq-pillbtn" href="MX-SCR-121.html">Contactar al equipo</a></article></aside></div></main>`);
    const lookup = (code) => {
      const box = $('#arco-res'); if (!box) return;
      const v = String(code || '').trim().toUpperCase();
      if (!v) { box.innerHTML = '<p class="esq-err" style="margin-top:8px">Escribe un folio ARCO para consultar.</p>'; return; }
      const hit = arcoList().find(x => x.folio.toUpperCase() === v);
      if (hit) {
        box.innerHTML = `<div class="esq-arco-hit"><b>${esc(hit.folio)}</b> · <span class="esq-badge-ok">${esc(hit.estado)}</span><small>Derecho: ${esc(hit.derecho)} · ${esc(hit.fecha)} · Correo: ${esc(hit.mailMask)}</small></div>`;
      } else {
        box.innerHTML = `<p class="esq-muted" style="font-size:.82rem;margin:8px 0 0">No encontramos el folio <b>${esc(v)}</b> en este navegador. Envía una solicitud para generar tu folio de prueba.</p>`;
      }
    };
    $('#arco-find') && $('#arco-find').addEventListener('click', () => lookup($('#arco-q').value));
    $('#app').addEventListener('click', (e) => {
      const ck = e.target.closest('[data-arco-check]');
      if (ck) { if ($('#arco-q')) $('#arco-q').value = ck.dataset.arcoCheck; lookup(ck.dataset.arcoCheck); }
      const cp = e.target.closest('[data-arco-copy]');
      if (cp) { navigator.clipboard && navigator.clipboard.writeText(cp.dataset.arcoCopy).catch(() => {}); window.toast && window.toast('Folio ' + cp.dataset.arcoCopy + ' copiado'); }
    });
  };
})();

/* ───────────── Asesor: 501 Dashboard · 503 Leads asignados (kit MXK) ───────────── */
(function () {
  const K = window.MXK, MXP = window.MXP;
  if (!K) return;
  const { badge, st, btn, kpis, card, field, select, table, rows, prop, fecha } = K;
  const SH = (o) => K.shell('agent', o);
  const VIS = [['09:30', 'Visita · Departamento en Condesa', 'Lead L-1042', 'Confirmada'], ['11:00', 'Visita · Casa en Coyoacán', 'Lead L-1038', 'Pendiente'], ['13:30', 'Llamada de seguimiento', 'Lead L-1031', 'Confirmada'], ['16:00', 'Recorrido · Penthouse en Polanco', 'Lead L-1027', 'Pendiente']];
  // QA-03: lista, detalle y cola leen la misma fuente (window.MX_LEADS, definida en areas/cms.js). Respaldo estático si no existe.
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ML = window.MX_LEADS, MIOS = ML ? ML.all().filter((l) => l.asesor === 'Asesor 1') : null;
  const LEADS = MIOS ? MIOS.map((l) => [l.id, l.r, l.o, l.e, l.h]) : [['L-1042', 'Cliente interesado en renta', 'Formulario de interés', 'Nuevo', 'Enviado'], ['L-1038', 'Comprador · presupuesto $8M', 'Agendar visita', 'Contactado', 'Enviado'], ['L-1031', 'Inversionista · Punta Cana', 'Formulario de interés', 'Contactado', 'En cola'], ['L-1027', 'Renta 2 rec · Roma', 'Formulario de interés', 'Visita agendada', 'Enviado'], ['L-1019', 'Comprador · Cap Cana', 'Formulario de interés', 'Nuevo', 'Error'], ['L-1012', 'Renta corta · Polanco', 'WhatsApp', 'Contactado', 'Enviado'], ['L-1004', 'Comprador primera vivienda', 'Formulario de interés', 'Cerrado', 'Enviado'], ['L-0998', 'Renta ejecutiva', 'Formulario de interés', 'Nuevo', 'En cola']];
  const sync = (e) => badge(e === 'Enviado' ? '● HubSpot · enviado' : e === 'En cola' ? '◔ HubSpot · en cola' : '✕ HubSpot · error', e === 'Enviado' ? 'ok' : e === 'En cola' ? 'warn' : 'error');
  const count = (i, v) => LEADS.filter((l) => l[i] === v).length;
  const STAGES = ['Nuevo', 'Contactado', 'Visita agendada', 'Cerrado'];
  const pipeline = () => `<div class="esq5-pipe" role="list">${STAGES.map((s) => `<a role="listitem" class="esq5-stage" href="MX-SCR-503.html?etapa=${encodeURIComponent(s)}"><b>${count(3, s)}</b><span>${s}</span><i style="width:${count(3, s) / LEADS.length * 100}%"></i></a>`).join('')}</div>`;
  const syncPanel = () => `<div class="esq5-sync"><div class="ok"><b>${count(4, 'Enviado')}</b><span>Enviados</span></div><div class="wr"><b>${count(4, 'En cola')}</b><span>En cola</span></div><div class="er"><b>${count(4, 'Error')}</b><span>Con error</span></div></div><p class="muted">Solo lectura: si un lead muestra error, el equipo de CMS lo reintenta. Tú no necesitas hacer nada.</p>`;

  MXP['MX-SCR-501'] = () => SH({
    skeleton: 'dash', title: 'Hola, Asesor', sub: '', actions: btn('Ver mis leads', { go: 'MX-SCR-503', cls: 'btn-primary' }),
    empty: { i: '☺', t: 'Sin tareas por hoy', d: 'No tienes leads ni visitas asignadas. Los nuevos aparecerán aquí.', cta: btn('Ver agenda', { go: 'MX-SCR-502', cls: 'btn-primary' }) },
    body: () => `<h2 class="mx-h2">Requiere tu acción</h2>${kpis([{ v: 2, l: 'Visitas por confirmar', go: 'MX-SCR-502', warn: 1 }, { v: count(3, 'Nuevo'), l: 'Leads nuevos', go: 'MX-SCR-503', warn: 1 }])}
<h2 class="mx-h2">Resumen informativo</h2>${kpis([{ v: LEADS.length, l: 'Leads asignados', go: 'MX-SCR-503', d: '+2 hoy', spark: [3, 4, 4, 6, 5, 7, 8] }, { v: 4, l: 'Visitas de hoy', go: 'MX-SCR-502' }, { v: count(3, 'Nuevo'), l: 'Leads nuevos', go: 'MX-SCR-503' }])}
<div class="mx-2col"><div>${card('Agenda de hoy · jueves 10 dic', VIS.map((v) => `<div class="mx-li"><div class="mx-date"><b>${v[0]}</b></div><div><b>${v[1]}</b><p class="muted">${v[2]}</p></div>${st(v[3])}${v[3] === 'Pendiente' ? btn('Confirmar', { sm: 1, cls: 'btn-primary', toast: 'Visita confirmada', done: 'Confirmada ✓' }) : btn('Detalle', { sm: 1, go: 'MX-SCR-502' })}</div>`).join(''), btn('Abrir agenda', { cls: 'btn-primary', sm: 1, go: 'MX-SCR-502' }))}
${card('Leads recientes', LEADS.slice(0, 4).map((l) => `<div class="mx-li"><span class="mx-av">${l[0].slice(-2)}</span><div><b>${l[1]}</b><p class="muted">${l[2]} · ${l[3]}</p></div>${sync(l[4])}</div>`).join(''), '<a href="MX-SCR-503.html">Ver todos →</a>')}</div>
<div>${card('Embudo de mis leads', pipeline())}${card('Sincronización con HubSpot', syncPanel(), '<a href="MX-SCR-503.html">Ver detalle →</a>')}
${card('Pendientes', ['Confirmar 2 visitas de hoy', 'Responder al lead L-1042 (hace 3 h)', 'Actualizar notas de L-1038', 'Revisar el lead con error de sincronización L-1019'].map((t) => `<label class="mx-chk"><input type="checkbox" data-toast="Pendiente completado"> ${t}</label>`).join(''))}
${card('Actividad de la semana', K.bars([4, 6, 3, 7, 5, 2, 4], ['L', 'M', 'X', 'J', 'V', 'S', 'D']) + '<p class="muted">Visitas realizadas por día</p>')}</div></div>`
  });

  MXP['MX-SCR-503'] = () => {
    const et = new URLSearchParams(location.search).get('etapa') || '';
    SH({
      skeleton: 'table', title: 'Leads asignados', sub: '', actions: btn('Exportar vista', { toast: 'Exportación de la vista preparada' }),
      empty: { i: '✉', t: 'Sin leads asignados', d: 'Cuando el equipo te asigne un lead aparecerá aquí.', cta: btn('Volver al resumen', { go: 'MX-SCR-501', cls: 'btn-primary' }) },
      body: () => `<p class="mx-lock-note">🔒 <b>Solo lectura.</b> Estado del lead: Nuevo, Contactado, Visita agendada, Cerrado. Sincronización HubSpot: ● enviado · ◔ en cola · ✕ error. La gestiona el equipo de CMS.</p>${pipeline()}${syncPanel()}` +
        table({ id: 'leads', size: 6, rows: rows(LEADS.length, (i) => ({ id: LEADS[i][0], r: LEADS[i][1], o: LEADS[i][2], e: LEADS[i][3], h: LEADS[i][4], f: MIOS ? MIOS[i].f : fecha(-i) })), search: ['id', 'r'], ph: 'Buscar lead…', filters: [{ k: 'e', l: 'Estado', opts: STAGES }, { k: 'h', l: 'HubSpot', opts: ['Enviado', 'En cola', 'Error'] }],
          cols: [{ k: 'id', l: 'Lead' }, { k: 'r', l: 'Resumen', r: (r) => `<b>${r.r}</b><small class="muted"><br>${r.o}</small>` }, { k: 'e', l: 'Estado', r: (r) => badge(r.e, r.e === 'Nuevo' ? 'info' : '') }, { k: 'h', l: 'Sincronización', r: (r) => sync(r.h) }, { k: 'f', l: 'Recibido' }],
          actions: (r) => btn('Abrir', { sm: 1, modal: 'lead-' + r.id, aria: 'Abrir ' + r.id }) }),
      after: () => { if (et) { const s = document.querySelector('[data-table="leads"] select'); if (s) { s.value = et; s.dispatchEvent(new Event('change', { bubbles: true })); } } }
    });
    const hist = (l) => l.h === 'Enviado' ? '<li><b>Enviado a HubSpot (demostración)</b><small>' + l.f + '</small></li>' : l.h === 'En cola' ? '<li><b>En cola para HubSpot</b><small>Se enviará en el próximo ciclo</small></li>' : '<li><b>Error al enviar a HubSpot</b><small>' + esc(l.err || '') + ' · el equipo de CMS lo reintenta</small></li>';
    LEADS.forEach((L, i) => {
      const l = MIOS ? MIOS[i] : { id: L[0], r: L[1], o: L[2], e: L[3], h: L[4], f: fecha(-i), p: prop(26).titulo, err: '' };
      K.reg('lead-' + L[0], {
        title: 'Lead ' + L[0] + ' · detalle', side: 1,
        body: `<dl class="mx-dl"><dt>Folio</dt><dd>${l.id}</dd><dt>Etapa</dt><dd>${esc(l.e)}</dd><dt>Origen</dt><dd>${esc(l.o)}</dd><dt>Propiedad</dt><dd>${esc(l.p)}</dd><dt>Contacto</dt><dd>contacto@ejemplo.com · +52 55 0000 0000</dd><dt>Consentimiento</dt><dd>Otorgado (no premarcado)</dd><dt>HubSpot</dt><dd>${sync(l.h)}</dd></dl><h3>Historial de sincronización</h3><ol class="esq5-tl"><li><b>Lead creado</b><small>${l.f}</small></li>${hist(l)}<li><b>Asignado a ti</b><small>${l.f}</small></li></ol><h3>Nota de contexto</h3><p class="muted">${esc(l.r)}.</p>`,
        actions: [{ l: 'Cerrar' }, { l: 'Agendar visita', cls: 'btn-primary', go: 'MX-SCR-502' }]
      });
    });
  };
})();

/* ───────────── Correos 701-707: vista previa escritorio + móvil ───────────── */
(function () {
  const MXP = window.MXP;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const qs = new URLSearchParams(location.search);
  const P = () => window.MOVEIN_PROPERTIES || [];
  const NAMES = { 701: 'Confirmación de interés', 702: 'Confirmación de visita', 703: 'Aviso interno de nuevo lead', 704: 'Solicitud de propietario', 705: 'Mandato por vencer / vencido', 706: 'Recuperar contraseña / invitación', 707: 'Alerta de búsqueda guardada' };
  const money = (p) => (window.money ? window.money(p) : '$' + p.precio.toLocaleString('es-MX'));
  const photo = (p, i = 0) => '../' + (window.fotoDe ? window.fotoDe(p, i) : p.imagen);
  const prop = (k) => { const a = P(); return a[(k * 7) % (a.length || 1)]; };
  const T = (es, en) => ({ es, en });
  // Cada correo: destinatario, disparador, variantes → {es|en: {s: asunto, pre, h, p[], cta:[texto, destino], sec?}}
  const PRE = { es: 'Equipo MOVE IN', en: 'MOVE IN team' };
  const MAILS = {
    701: { to: 'persona@ejemplo.com', trig: 'Formulario de interés enviado (MX-SCR-112)', vars: { 'Confirmación': { es: { s: 'Recibimos tu interés en {t} · Folio INT-0412', pre: 'Tu Concierge te escribe en menos de un día hábil.', h: 'Recibimos tu mensaje', p: ['Gracias por tu interés. Tu Concierge revisará tu solicitud con folio INT-0412 y se pondrá en contacto contigo en menos de un día hábil.'], cta: ['Ver propiedad', 'MX-SCR-107.html?id={id}'], cta2: ['Agendar visita', 'MX-SCR-113.html?id={id}'], rows: [['Folio', 'INT-0412'], ['Estado', 'Recibida'], ['Respuesta estimada', 'Menos de 1 día hábil']], steps: ['Revisamos tu solicitud', 'Tu Concierge te contacta', 'Agendas tu visita'], prop: 1, tag: 'Confirmación' }, en: { s: 'We received your interest in {t} · Ref. INT-0412', pre: 'Your Concierge will reach out within one business day.', h: 'We got your message', p: ['Thanks for your interest. Your Concierge will review request INT-0412 and contact you within one business day.'], cta: ['View property', 'MX-SCR-107.html?id={id}'], cta2: ['Schedule visit', 'MX-SCR-113.html?id={id}'], rows: [['Reference', 'INT-0412'], ['Status', 'Received'], ['Estimated reply', 'Under 1 business day']], steps: ['We review your request', 'Your Concierge contacts you', 'You schedule a visit'], prop: 1, tag: 'Confirmed' } } } },
    702: { to: 'persona@ejemplo.com', trig: 'Visita solicitada o confirmada (MX-SCR-113/114)', vars: {
      'Confirmada': { es: { s: 'Tu visita está confirmada · {t} (VIS-0311)', pre: 'Jueves 17 dic · 11:00 h (CDMX)', h: 'Tu visita está confirmada', p: ['Te esperamos. Tu Concierge te acompañará durante el recorrido.'], cta: ['Ver mi visita', 'MX-SCR-306.html?folio=VIS-0311'], cta2: ['Reprogramar', 'MX-SCR-113.html?id={id}'], rows: [['Folio', 'VIS-0311'], ['Fecha', 'jueves 17 de diciembre de 2026'], ['Hora local', '11:00 h (Ciudad de México · GMT-6)'], ['Punto de encuentro', 'Se comparte 1 h antes'], ['Acompaña', 'Property Concierge']], prop: 1, tag: 'Confirmada', ok: 1 }, en: { s: 'Your visit is confirmed · {t} (VIS-0311)', pre: 'Thursday, Dec 17 · 11:00 AM (CDMX)', h: 'Your visit is confirmed', p: ['See you there. Your Concierge will walk the property with you.'], cta: ['View my visit', 'MX-SCR-306.html?folio=VIS-0311'], cta2: ['Reschedule', 'MX-SCR-113.html?id={id}'], rows: [['Reference', 'VIS-0311'], ['Date', 'Thursday, December 17, 2026'], ['Local time', '11:00 AM (Mexico City · GMT-6)'], ['Meeting point', 'Shared 1 h before'], ['With you', 'Property Concierge']], prop: 1, tag: 'Confirmed', ok: 1 } },
      'Reprogramada': { es: { s: 'Tu visita cambió de horario · {t} (VIS-0311)', pre: 'Nuevo horario: viernes 18 dic · 16:00 h (CDMX)', h: 'Reprogramamos tu visita', p: ['Ajustamos el horario de tu visita VIS-0311 según la disponibilidad. Si no te acomoda, puedes elegir otro.'], cta: ['Ver mi visita', 'MX-SCR-306.html?folio=VIS-0311'], cta2: ['Elegir otro horario', 'MX-SCR-113.html?id={id}'], rows: [['Folio', 'VIS-0311'], ['Antes', 'jueves 17 dic · 11:00 h (CDMX)'], ['Ahora', 'viernes 18 dic · 16:00 h (Ciudad de México · GMT-6)']], prop: 1, tag: 'Reprogramada' }, en: { s: 'Your visit was rescheduled · {t} (VIS-0311)', pre: 'New time: Friday, Dec 18 · 4:00 PM (CDMX)', h: 'We rescheduled your visit', p: ['We adjusted the time for visit VIS-0311 based on availability. If it does not work, pick another.'], cta: ['View my visit', 'MX-SCR-306.html?folio=VIS-0311'], cta2: ['Pick another time', 'MX-SCR-113.html?id={id}'], rows: [['Reference', 'VIS-0311'], ['Before', 'Thu, Dec 17 · 11:00 AM (CDMX)'], ['Now', 'Fri, Dec 18 · 4:00 PM (Mexico City · GMT-6)']], prop: 1, tag: 'Rescheduled' } } } },
    703: { to: 'equipo@ejemplo.com', trig: 'Nuevo lead recibido y sincronizado', vars: { 'Nuevo lead': { es: { s: 'Nuevo lead L-1042 · {t}', pre: 'Asignado a: Asesor 1', h: 'Nuevo lead asignado', p: ['Se recibió una nueva solicitud de información con folio L-1042. Da seguimiento en las próximas 24 horas.'], cta: ['Abrir lead L-1042', 'MX-SCR-503.html?lead=L-1042'], cta2: ['Ver en CMS', 'MX-SCR-614.html'], rows: [['Folio', 'L-1042'], ['Origen', 'Formulario de interés'], ['Contacto', 'contacto@ejemplo.com · +52 55 0000 0000'], ['Consentimiento', 'Otorgado (no premarcado)'], ['HubSpot', '● Enviado · ID ficticio HS-0001'], ['Prioridad', 'Normal']], prop: 1, internal: 1, tag: 'Lead asignado' }, en: { s: 'New lead L-1042 · {t}', pre: 'Assigned to: Advisor 1', h: 'New lead assigned', p: ['A new information request (ref. L-1042) came in. Follow up within 24 hours.'], cta: ['Open lead L-1042', 'MX-SCR-503.html?lead=L-1042'], cta2: ['View in CMS', 'MX-SCR-614.html'], rows: [['Reference', 'L-1042'], ['Source', 'Interest form'], ['Contact', 'contacto@ejemplo.com · +52 55 0000 0000'], ['Consent', 'Granted (not pre-checked)'], ['HubSpot', '● Sent · sample ID HS-0001'], ['Priority', 'Normal']], prop: 1, internal: 1, tag: 'Lead assigned' } } } },
    704: { to: 'propietaria@ejemplo.com', trig: 'Cambio de estado de la solicitud de publicación', vars: {
      'Recibida': { es: { s: 'Recibimos tu solicitud SOL-2041', pre: 'Folio SOL-2041 · en revisión', h: 'Recibimos tu solicitud', p: ['El equipo revisará los datos, fotos y documentos privados de tu solicitud SOL-2041. Te avisaremos por correo cuando haya una decisión.'], cta: ['Ver solicitud SOL-2041', 'MX-SCR-403.html?id=SOL-2041'], rows: [['Folio', 'SOL-2041'], ['Estado', 'En revisión'], ['Tiempo estimado', '2 a 3 días hábiles']], tag: 'En revisión' }, en: { s: 'We received your listing request SOL-2041', pre: 'Ref. SOL-2041 · under review', h: 'We received your request', p: ['Our team will review the details, photos, and private documents for SOL-2041. We will email you once there is a decision.'], cta: ['View request SOL-2041', 'MX-SCR-403.html?id=SOL-2041'], rows: [['Ref.', 'SOL-2041'], ['Status', 'Under review'], ['Estimated time', '2 to 3 business days']], tag: 'Under review' } },
      'Aprobada': { es: { s: '¡Tu propiedad SOL-2033 fue aprobada!', pre: 'Ya puede publicarse', h: '¡Tu propiedad fue aprobada!', p: ['Revisamos tu solicitud SOL-2033 y todo está en orden. El último paso es confirmar la vigencia del mandato para publicar.'], cta: ['Confirmar mandato', 'MX-SCR-405.html?id=SOL-2029'], rows: [['Folio', 'SOL-2033'], ['Estado', 'Aprobada']], tag: 'Aprobada', ok: 1 }, en: { s: 'Your property SOL-2033 was approved!', pre: 'It can now be published', h: 'Your property was approved!', p: ['We reviewed your request SOL-2033 and everything is in order. The last step is confirming your mandate term to publish.'], cta: ['Confirm mandate', 'MX-SCR-405.html?id=SOL-2029'], rows: [['Ref.', 'SOL-2033'], ['Status', 'Approved']], tag: 'Approved', ok: 1 } },
      'Cambios solicitados': { es: { s: 'Necesitamos algunos cambios en SOL-2037', pre: '2 observaciones del moderador', h: 'Necesitamos algunos cambios', p: ['Para continuar con tu solicitud SOL-2037, ajusta lo siguiente y vuelve a enviar:'], list: ['Agrega la planta arquitectónica.', 'Sube una foto con luz natural de la cocina.'], cta: ['Responder observaciones', 'MX-SCR-403.html?id=SOL-2037'], rows: [['Folio', 'SOL-2037'], ['Estado', 'Cambios solicitados']], tag: 'Cambios solicitados' }, en: { s: 'We need a few changes on SOL-2037', pre: '2 moderator notes', h: 'We need a few changes', p: ['To continue with request SOL-2037, please fix the following and resubmit:'], list: ['Upload the architectural floor plan.', 'Add a natural-light photo of the kitchen.'], cta: ['Reply to notes', 'MX-SCR-403.html?id=SOL-2037'], rows: [['Ref.', 'SOL-2037'], ['Status', 'Changes requested']], tag: 'Changes requested' } },
      'No aprobada': { es: { s: 'Actualización de tu solicitud SOL-2030', pre: 'No pudimos aprobarla por ahora', h: 'No pudimos aprobar tu solicitud', p: ['Por ahora tu solicitud SOL-2030 no cumple todos los requisitos de publicación. Puedes corregir y enviar una nueva solicitud cuando quieras.'], cta: ['Ver motivos', 'MX-SCR-403.html?id=SOL-2030'], rows: [['Folio', 'SOL-2030'], ['Estado', 'No aprobada'], ['Motivo', 'Documentación incompleta']], tag: 'No aprobada', bad: 1 }, en: { s: 'Update on your listing request SOL-2030', pre: 'We could not approve it for now', h: 'We could not approve your request', p: ['Request SOL-2030 does not meet the publishing requirements for now. You can fix it and submit a new request any time.'], cta: ['See reasons', 'MX-SCR-403.html?id=SOL-2030'], rows: [['Ref.', 'SOL-2030'], ['Status', 'Not approved'], ['Reason', 'Incomplete documentation']], tag: 'Not approved', bad: 1 } } } },
    705: { to: 'propietaria@ejemplo.com', trig: 'Vigencia del mandato a 30 días / vencido', vars: {
      'Por vencer': { es: { s: 'Tu mandato SOL-2029 vence en 27 días · {t}', pre: 'Renueva para mantener tu anuncio activo', h: 'Tu mandato está por vencer', p: ['La vigencia de tu mandato SOL-2029 termina pronto. Renueva ahora para que tu anuncio siga publicado sin interrupciones.'], cta: ['Renovar mandato', 'MX-SCR-405.html?id=SOL-2029'], rows: [['Folio', 'SOL-2029'], ['Vence el', '5 de enero de 2027'], ['Días restantes', '27']], prop: 1, tag: 'Por vencer' }, en: { s: 'Your mandate SOL-2029 expires in 27 days · {t}', pre: 'Renew to keep your listing live', h: 'Your mandate is about to expire', p: ['The term for mandate SOL-2029 ends soon. Renew now so your listing stays published without interruption.'], cta: ['Renew mandate', 'MX-SCR-405.html?id=SOL-2029'], rows: [['Ref.', 'SOL-2029'], ['Expires on', 'January 5, 2027'], ['Days left', '27']], prop: 1, tag: 'Expiring' } },
      'Vencido': { es: { s: 'Tu mandato SOL-1987 venció · {t}', pre: 'Tu anuncio fue despublicado el 27 de noviembre', h: 'Tu mandato venció', p: ['El mandato de tu propiedad SOL-1987 venció hace 12 días y despublicamos el anuncio automáticamente conforme a la política de publicación. Cuando lo renueves, volverá a aparecer en el mapa.'], cta: ['Renovar y reactivar', 'MX-SCR-405.html?id=SOL-1987'], rows: [['Folio', 'SOL-1987'], ['Venció el', '27 de noviembre de 2026'], ['Estado del anuncio', 'Despublicado']], prop: 1, tag: 'Vencido', bad: 1 }, en: { s: 'Your mandate SOL-1987 expired · {t}', pre: 'Your listing was unpublished on Nov 27', h: 'Your mandate expired', p: ['The mandate for property SOL-1987 expired 12 days ago, so we automatically unpublished your listing per our policy. Once renewed, it will go live again.'], cta: ['Renew and reactivate', 'MX-SCR-405.html?id=SOL-1987'], rows: [['Ref.', 'SOL-1987'], ['Expired on', 'November 27, 2026'], ['Listing status', 'Unpublished']], prop: 1, tag: 'Expired', bad: 1 } } } },
    706: { to: 'persona@ejemplo.com', trig: 'Recuperación solicitada (MX-SCR-203) o invitación (MX-SCR-206)', vars: {
      'Recuperar contraseña': { es: { s: 'Restablece tu contraseña de MOVE IN', pre: 'Enlace de un solo uso · válido por 30 minutos', h: 'Restablece tu contraseña', p: ['Recibimos una solicitud para cambiar la contraseña de tu cuenta en MOVE IN. Usa el botón para crear una nueva de forma segura.', 'Si no solicitaste este cambio, ignora este correo: tu contraseña actual no se modificará.'], cta: ['Crear nueva contraseña', 'MX-SCR-204.html'], cta2: ['Ver enlace caducado (demo)', 'MX-SCR-204.html?estado=expirado'], rows: [['Acción', 'Recuperación de contraseña'], ['Vigencia del enlace', '30 minutos · un solo uso'], ['Cuenta', 'persona@ejemplo.com']], plain: 1, tag: 'Seguridad' }, en: { s: 'Reset your MOVE IN password', pre: 'Single-use link · valid for 30 minutes', h: 'Reset your password', p: ['We received a request to change the password on your MOVE IN account. Use the button below to create a new one securely.', 'If you did not request this change, ignore this email: your current password will stay unchanged.'], cta: ['Create new password', 'MX-SCR-204.html'], cta2: ['Preview expired link (demo)', 'MX-SCR-204.html?estado=expirado'], rows: [['Action', 'Password recovery'], ['Link validity', '30 minutes · single use'], ['Account', 'persona@ejemplo.com']], plain: 1, tag: 'Security' } },
      'Invitación': { es: { s: 'Te invitaron a colaborar en MOVE IN', pre: 'Activa tu cuenta en un minuto', h: 'Acepta tu invitación a MOVE IN', p: ['La administración de MOVE IN te invitó a unirte al portal con rol de Asesor. Crea tu contraseña personal para activar tu acceso.'], cta: ['Aceptar invitación', 'MX-SCR-206.html?rol=interno'], cta2: ['Ver invitación vencida (demo)', 'MX-SCR-206.html?estado=expirado'], rows: [['Acción', 'Invitación de alta'], ['Rol asignado', 'Asesor'], ['Válida por', '7 días']], plain: 1, tag: 'Invitación', ok: 1 }, en: { s: 'You were invited to collaborate on MOVE IN', pre: 'Activate your account in a minute', h: 'Accept your MOVE IN invitation', p: ['MOVE IN administration invited you to join the portal with the Advisor role. Create your personal password to activate access.'], cta: ['Accept invitation', 'MX-SCR-206.html?rol=interno'], cta2: ['Preview expired invite (demo)', 'MX-SCR-206.html?estado=expirado'], rows: [['Action', 'Account invitation'], ['Assigned role', 'Advisor'], ['Valid for', '7 days']], plain: 1, tag: 'Invitation', ok: 1 } } } },
    707: { to: 'persona@ejemplo.com', trig: 'Coincidencia nueva con una búsqueda guardada (OC)', vars: { 'Alerta': { es: { s: '3 propiedades nuevas para tu búsqueda «Roma Norte · Renta»', pre: 'Encontramos 3 coincidencias nuevas hoy', h: 'Nuevas opciones para tu búsqueda', p: ['Estas propiedades coinciden con tu búsqueda guardada «Rentas amuebladas en Roma Norte / Condesa».'], cta: ['Ver las 3 coincidencias', 'MX-SCR-103.html?pais=MX&tipo=renta&q=Roma+Norte'], cta2: ['Gestionar mis alertas', 'MX-SCR-305.html'], rows: [['Búsqueda guardada', 'Roma Norte · Renta'], ['Coincidencias nuevas', '3 propiedades'], ['Frecuencia', 'Diaria']], many: 3, unsub: 1, tag: 'Alerta de búsqueda' }, en: { s: '3 new properties for your search “Roma Norte · Rent”', pre: 'We found 3 new matches today', h: 'New options for your search', p: ['These properties match your saved search “Furnished rentals in Roma Norte / Condesa”.'], cta: ['View all 3 matches', 'MX-SCR-103.html?pais=MX&tipo=renta&q=Roma+Norte'], cta2: ['Manage my alerts', 'MX-SCR-305.html'], rows: [['Saved search', 'Roma Norte · Rent'], ['New matches', '3 properties'], ['Frequency', 'Daily']], many: 3, unsub: 1, tag: 'Search alert' } } } }
  };
  const L3NOTE = 'Traducción L3 por definir: se muestra el texto en inglés como referencia.';
  const link = (u) => (u.startsWith('MX-SCR') ? u : u);
  const body = (n, vk, lang, dev) => {
    const M = MAILS[n], V = M.vars[vk], t = V[lang === 'es' ? 'es' : 'en'], p = prop(n), en = lang !== 'es';
    const title = p ? p.titulo : 'Propiedad de muestra';
    const logoW = '../assets/logo/MOVE-IN-redondeado-blanco.svg';
    const pid = p ? encodeURIComponent(p.id) : 'MI-1001';
    const resolveUrl = (u) => String(u || '').replace(/\{id\}/g, pid);
    const cta1 = resolveUrl(t.cta[1]), cta2 = t.cta2 ? resolveUrl(t.cta2[1]) : '';
    const card = (q) => `<a class="esqm-prop" href="${link('MX-SCR-107.html')}?id=${esc(q.id)}"><img src="${photo(q)}" alt="" width="96" height="72"><span><b>${esc(q.titulo)}</b><small>${esc(q.zona)} · ${q.recamaras} rec · ${q.m2} m²</small><strong>${esc(money(q))}</strong></span></a>`;
    const rows = t.rows ? `<table class="esqm-rows" role="presentation">${t.rows.map((r) => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join('')}</table>` : '';
    return `<div class="esqm-mail esqm-${dev}">
<div class="esqm-top"><img src="${logoW}" alt="MOVE IN" height="30">${t.tag ? `<span class="esqm-tag${t.ok ? ' ok' : t.bad ? ' bad' : ''}">${esc(t.tag)}</span>` : ''}</div>
<div class="esqm-in"><h2>${esc(t.h)}</h2><p>${en ? 'Hello,' : 'Hola,'}</p>${t.p.map((x) => `<p>${esc(x)}</p>`).join('')}
${t.list ? `<ul>${t.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${t.steps ? `<ol class="esqm-steps">${t.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
${t.prop && p ? card(p) : ''}${t.many ? [1, 2, 3].map((k) => card(prop(n + k))).join('') : ''}${rows}
<p class="esqm-cta"><a class="esqm-btn" href="${cta1}">${esc(t.cta[0])}</a>${t.cta2 ? `<a class="esqm-btn2" href="${cta2}">${esc(t.cta2[0])}</a>` : ''}</p>
<p class="esqm-help">${en ? 'Need help? Reply to this email or visit our' : '¿Necesitas ayuda? Responde a este correo o visita nuestro'} <a href="MX-SCR-122.html">${en ? 'help center' : 'centro de ayuda'}</a>.</p></div>
<div class="esqm-foot">MOVE IN · ${en ? 'Mexico & Punta Cana' : 'México y Punta Cana'} · contacto@ejemplo.com · +52 55 0000 0000<br><a href="MX-SCR-123.html">${en ? 'Privacy notice' : 'Aviso de privacidad'}</a>${t.unsub ? ` · <a href="MX-SCR-305.html">${en ? 'Stop receiving alerts' : 'Dejar de recibir alertas'}</a>` : ''}${M.to.startsWith('equipo') ? '' : ` · ${en ? 'Sent to' : 'Enviado a'} ${esc(M.to)}`}</div></div>`;
  };
  const plain = (n, vk, lang) => { const t = MAILS[n].vars[vk][lang === 'es' ? 'es' : 'en']; return [t.h, '', ...t.p, ...(t.list || []).map((x) => '- ' + x), ...(t.rows || []).map((r) => r[0] + ': ' + r[1]), '', t.cta[0] + ': https://ejemplo.com/' + t.cta[1].replace('.html', ''), '', 'MOVE IN · contacto@ejemplo.com'].join('\n'); };

  const mail = (n) => () => {
    document.title = NAMES[n] + ' · MOVE IN';
    const M = MAILS[n], vks = Object.keys(M.vars), s = qs.get('estado') || 'normal', ss = s === 'sin-permisos' ? 'sinpermiso' : s;
    const st = { vk: qs.get('variante') && vks.includes(qs.get('variante')) ? qs.get('variante') : vks[0], lang: ['es', 'en', 'l3'].includes(qs.get('idioma')) ? qs.get('idioma') : 'es', dev: qs.get('vista') === 'movil' ? 'm' : qs.get('vista') === 'ambas' ? 'a' : innerWidth < 700 ? 'm' : 'd' };
    const tabs = Object.keys(NAMES).map((k) => `<a class="${+k === n ? 'on' : ''}" href="MX-SCR-${k}.html" ${+k === n ? 'aria-current="page"' : ''}>${k.slice(-1)} · ${NAMES[k].split(' / ')[0]}</a>`).join('');
    const head = `<header class="esqm-head"><a href="MX-SCR-101.html" aria-label="MOVE IN"><img src="../assets/logo/MOVE-IN-redondeado-blanco.svg" alt="MOVE IN" height="28"></a><span>Plantillas de correo</span><nav><a href="MX-SCR-630.html">Plantillas en CMS</a><a href="../esquema.html#MX-SCR-${n}" class="esqm-hl">Esquema</a></nav></header><nav class="esqm-tabs" aria-label="Correos">${tabs}</nav>`;
    const msg = { carga: null, vacio: ['◌', 'Plantilla sin contenido', 'Esta plantilla aún no tiene texto en este idioma.', '<a class="btn btn-primary" href="MX-SCR-630.html">Completar en CMS</a>'], error: ['!', 'No se pudo cargar la plantilla', 'Intenta de nuevo; no se envió ningún correo.', '<button class="btn btn-primary" onclick="location.search=\'\'">Reintentar</button>'], sinpermiso: ['🔒', 'No tienes acceso a esta vista', 'Solo el equipo de contenido puede ver las plantillas.', '<a class="btn btn-primary" href="MX-SCR-101.html">Volver al inicio</a>'] }[ss];
    if (ss !== 'normal' && ss !== 'offline') {
      $('#app').innerHTML = `${head}<main class="esqm-main">${ss === 'carga' ? '<div class="esq-sk esq-sk-h"></div><div class="esq-sk esq-sk-c" style="height:420px"></div>' : `<div class="esq-state"><span>${msg[0]}</span><h1>${msg[1]}</h1><p>${msg[2]}</p><div>${msg[3]}</div></div>`}</main>`; return;
    }
    $('#app').innerHTML = `${head}${ss === 'offline' ? '<div class="esq-offline" role="status">⌁ Sin conexión · vista guardada; el envío de pruebas está desactivado.</div>' : ''}<main class="esqm-main"><div class="esqm-bar"><div><span class="esq-kick">CENTRO DE PLANTILLAS · DATOS FICTICIOS</span><h1>${NAMES[n]}</h1><p class="esq-muted">Vista previa del correo transaccional. No se envía ningún mensaje real.</p></div>
<div class="esqm-ctl"><div class="esqm-seg" role="group" aria-label="Idioma">${[['es', 'ES'], ['en', 'EN'], ['l3', 'L3']].map((x) => `<button data-lang="${x[0]}">${x[1]}</button>`).join('')}</div>${vks.length > 1 ? `<label class="esqm-sel">Variante<select id="esqm-var">${vks.map((v) => `<option>${v}</option>`).join('')}</select></label>` : ''}<div class="esqm-seg" role="group" aria-label="Dispositivo">${[['d', 'Escritorio'], ['m', 'Móvil'], ['a', 'Ambas']].map((x) => `<button data-dev="${x[0]}">${x[1]}</button>`).join('')}</div></div></div>
<div class="esqm-grid"><section class="esqm-stage" aria-label="Vista previa"><div class="esqm-client"><dl><dt>De</dt><dd>MOVE IN &lt;no-responder@ejemplo.com&gt;</dd><dt>Para</dt><dd>${esc(M.to)}</dd><dt>Asunto</dt><dd id="esqm-subj"></dd><dt>Resumen</dt><dd id="esqm-pre" class="esq-muted"></dd></dl></div><p class="esqm-l3" id="esqm-l3" hidden>${L3NOTE}</p><div id="esqm-view" class="esqm-view"></div></section>
<aside class="esqm-meta"><h2>Detalles del mensaje</h2><dl><dt>Disparador</dt><dd>${esc(M.trig)}</dd><dt>Destinatario</dt><dd>${esc(M.to)}</dd><dt>Idiomas</dt><dd>Español · English · L3 (por definir)</dd><dt>Versión</dt><dd>v1.4 · 2 dic 2026</dd><dt>Ancho</dt><dd>600 px escritorio · 390 px móvil</dd></dl><div class="esqm-act"><button class="btn btn-primary" id="esqm-test">Enviar vista de prueba</button><button class="btn btn-outline" id="esqm-txt">Ver texto plano</button><a class="btn btn-outline" href="MX-SCR-630.html">Editar en CMS</a></div><details id="esqm-plain" class="esqm-plain"><summary>Texto plano</summary><pre></pre></details><h3>Comprobaciones</h3><ul class="esqm-chk"><li>✔ Botón con contraste AA</li><li>✔ Texto alternativo en imágenes</li><li>✔ Enlace de privacidad en el pie</li><li>✔ Legible sin imágenes</li></ul></aside></div></main>`;
    const draw = () => {
      const t = M.vars[st.vk][st.lang === 'es' ? 'es' : 'en'], p = prop(n);
      $('#esqm-subj').textContent = t.s.replace('{t}', p ? p.titulo : 'Propiedad'); $('#esqm-pre').textContent = t.pre;
      $('#esqm-l3').hidden = st.lang !== 'l3';
      const D = (k) => `<figure class="esqm-fig"><figcaption>${k === 'd' ? 'Escritorio · 600 px' : 'Móvil · 390 px'}</figcaption>${body(n, st.vk, st.lang, k)}</figure>`;
      $('#esqm-view').className = 'esqm-view v' + st.dev; $('#esqm-view').innerHTML = st.dev === 'a' ? D('d') + D('m') : D(st.dev);
      $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === st.lang)); $$('[data-dev]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.dev === st.dev));
      $('#esqm-plain pre').textContent = plain(n, st.vk, st.lang);
    };
    $$('[data-lang]').forEach((b) => b.onclick = () => { st.lang = b.dataset.lang; draw(); });
    $$('[data-dev]').forEach((b) => b.onclick = () => { st.dev = b.dataset.dev; draw(); });
    const sv = $('#esqm-var'); if (sv) { sv.value = st.vk; sv.onchange = () => { st.vk = sv.value; draw(); }; }
    $('#esqm-test').onclick = () => window.toast && window.toast(ss === 'offline' ? 'Sin conexión · envío de prueba desactivado' : 'Vista de prueba preparada · envío desactivado');
    $('#esqm-txt').onclick = () => { const d = $('#esqm-plain'); d.open = !d.open; };
    draw();
  };
  [701, 702, 703, 704, 705, 706, 707].forEach((n) => { MXP['MX-SCR-' + n] = mail(n); });
})();

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar

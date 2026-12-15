;(function(){window.__MXP_REAL=window.MXP=window.MXP||{};if(!/[?&]areas=wip/.test(location.search)&&(window.MXP_AREAS_ACTIVAS||[]).indexOf('visitas')<0)window.MXP={};})(); // compuerta ronda F: no borrar
// Área «visitas»: sobrescribe pantallas registrándolas en window.MXP['MX-SCR-NNN'] (se carga después de grupos/).
// 112 interés · 113 agendar visita · 114 confirmación · 306 visitas del cliente · 502 agenda del asesor · 615 visitas en CMS.
window.MXP = window.MXP || {};
(function () {
  const K = window.MXK || {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const Q = () => new URLSearchParams(location.search);
  const catalogo = () => Q().get('catalogo-dev') === '1' && ['localhost','127.0.0.1'].includes(location.hostname) && location.port === '8000';
  const contexto = () => catalogo() ? '&catalogo-dev=1&origen=' + encodeURIComponent(Q().get('origen') || '') : '';
  const devLocal = () => (catalogo() || Q().get('dev-api') === '1') && ['localhost', '127.0.0.1'].includes(location.hostname) && location.port === '8000';
  let devAttempt = null, devPending = false;
  const enviarDev = async data => {
    if (devPending) throw new Error('Hay una solicitud en curso');
    devPending = true; sessionStorage.removeItem('movein-dev-receipt');
    try {
    const fingerprint = JSON.stringify(data);
    if (!devAttempt || devAttempt.fingerprint !== fingerprint) devAttempt = { fingerprint, id: crypto.randomUUID() };
    const r = await fetch('http://127.0.0.1:3001/api/solicitudes', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,idempotencia:devAttempt.id})});
    const result = await r.json(); if (!r.ok) throw new Error(result.error || 'No se pudo guardar');
    sessionStorage.setItem('movein-dev-receipt', result.id);
    } finally { devPending = false; }
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = () => window.MOVEIN_PROPERTIES || [];
  const stt = () => { let s = Q().get('estado') || 'normal'; return s === 'sin-permisos' ? 'sinpermiso' : s; };
  const HOY = new Date(); HOY.setHours(0, 0, 0, 0);
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const lbl = (d, o) => d.toLocaleDateString('es-MX', o || { weekday: 'long', day: 'numeric', month: 'long' }).replace(/\./g, '');
  const lblL = d => cap(lbl(d));
  const lblS = d => lbl(d, { day: 'numeric', month: 'short' });
  const price = p => {
    if (p.precio === null) return 'Precio a consultar';
    if (catalogo()) return money(p) + (p.periodo_precio === 'mensual' ? ' / mes' : '');
    const c = p.moneda || 'MXN';
    if (typeof window.money === 'function') return window.money(p) + (p.tipo === 'renta' ? ' / mes' : ''); // r2: moneda por listing
    return new Intl.NumberFormat(c === 'DOP' ? 'es-DO' : 'es-MX', { style: 'currency', currency: c, maximumFractionDigits: 0 }).format(p.precio) + (p.tipo === 'renta' ? ' / mes' : '');
  };
  const foto = (p, i) => '../' + (window.fotoDe ? window.fotoDe(p, i || 0) : p.imagen);
  const prop = id => P().find(p => p.id === id);
  const defProp = () => P().find(p => p.id === 'MI-DO-025') || P().find(p => p.pais === 'DO' && p.tipo === 'venta') || P()[24] || P()[0] || { id: 'MI-0', titulo: 'Propiedad de ejemplo', zona: 'Polanco', precio: 1, moneda: 'MXN', tipo: 'venta', recamaras: 2, banos: 2, m2: 80, imagen: '' };
  let seleccion;
  const getProp = () => catalogo() ? seleccion : prop(Q().get('id')) || defProp();
  const pAt = i => P()[(24 + i) % Math.max(1, P().length)] || defProp();
  const ico = {
    cal: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    video: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 10l6-3v10l-6-3"/></svg>',
    walk: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6-2-3 1-4 3 2 2 3M8 12l3-4"/></svg>'
  };

  /* ---------- marco público y estados (112–114) ---------- */
  const frame = (cls, html, st) => {
    const off = st === 'offline' ? '<div class="vi-offline" role="status">⌁ Vista de demostración sin conexión · no se enviará ninguna solicitud real.</div>' : '';
    document.title = (document.body.dataset.screen === 'MX-SCR-112' ? 'Contactar por esta propiedad' : document.body.dataset.screen === 'MX-SCR-113' ? 'Agendar visita' : 'Confirmación') + ' · MOVE IN';
    $('#app').innerHTML = `${publicNav()}<main class="vi-main ${cls}" id="main">${off}${html}</main>${footer()}`;
  };
  const skel = (kind) => `<div class="vi-wrap" aria-busy="true" aria-label="Cargando"><div class="vi-sk vi-sk-b" style="width:180px"></div><div class="vi-grid ${kind === 'c' ? 'vi-grid-c' : ''}"><div class="vi-card vi-sk-card">${[60, 100, 100, 100, 70, 100, 45].map(w => `<div class="vi-sk" style="width:${w}%"></div>`).join('')}<div class="vi-sk vi-sk-h"></div></div><div class="vi-card vi-sk-card"><div class="vi-sk vi-sk-img"></div><div class="vi-sk" style="width:70%"></div><div class="vi-sk" style="width:40%"></div></div></div></div>`;
  const stateBox = (st, ctx) => {
    const m = {
      vacio: ['🏠', 'Esta propiedad ya no está disponible', 'Pudo haberse rentado, vendido o pausado. Te mostramos otras opciones parecidas.', '<a class="btn btn-primary" href="MX-SCR-103.html">Explorar propiedades</a><a class="btn btn-outline" href="MX-SCR-112.html">Hablar con un Concierge</a>'],
      error: ['!', 'No pudimos cargar el formulario', 'Hubo un problema de conexión con el servidor. Tus datos no se enviaron: reintenta en unos segundos. Código MX-ERR-503.', '<button class="btn btn-primary" onclick="location.search=\'\'">↻ Reintentar</button><a class="btn btn-outline" href="MX-SCR-101.html">Ir al inicio</a>'],
      sinpermiso: ['🔒', 'No tienes acceso a esta solicitud', 'El enlace corresponde a otra cuenta o ya venció. Inicia sesión con la cuenta que usaste para solicitarla.', '<a class="btn btn-primary" href="MX-SCR-201.html">Iniciar sesión</a><a class="btn btn-outline" href="MX-SCR-101.html">Volver al inicio</a>']
    }[st];
    return `<div class="vi-wrap"><div class="vi-state" role="status"><span class="vi-state-i">${m[0]}</span><h1>${m[1]}</h1><p>${m[2]}</p><div class="vi-state-a">${m[3]}</div></div></div>`;
  };
  const gate = (cls, kind) => { // devuelve true si ya pintó un estado no normal
    const st = stt();
    if (st === 'carga') { frame(cls, skel(kind), st); return true; }
    if (['vacio', 'error', 'sinpermiso'].includes(st)) { frame(cls, stateBox(st), st); return true; }
    return false;
  };
  const propCard = (p, extra = '') => `<article class="vi-prop">
    <a class="vi-prop-img" href="MX-SCR-107.html?id=${p.id}${contexto()}">${catalogo() && !p.imagen ? 'Sin fotografía' : `<img src="${catalogo() ? p.imagen : foto(p, 0)}"  alt="Foto de ${esc(p.tipoInmueble || 'propiedad')} en ${esc(p.zona)}">`}</a>
    <div class="vi-prop-i"><span class="vi-chip-s">${p.tipo === 'renta' ? 'En renta' : 'En venta'}</span><h3>${esc(p.titulo)}</h3>
    <p class="muted">${ico.pin} ${esc(p.zona)}${p.paisNombre ? ', ' + esc(p.paisNombre) : ''}</p>
    <p class="vi-prop-m">${p.recamaras || 0} rec · ${p.banos || 0} baños · ${p.m2 || 0} m²</p><b class="vi-price">${price(p)}</b>${extra}</div></article>`;
  const conc = () => `<div class="vi-conc"><span class="vi-av" aria-hidden="true">C</span><div><b>Property Concierge</b><p class="muted">Perfil de demostración</p></div></div>`;
  const fieldErr = (f, m) => { const w = f.closest('.vi-f'); if (!w) return; w.classList.toggle('invalid', !!m); const e = $('.vi-err', w); if (e) e.textContent = m || ''; f.setAttribute('aria-invalid', m ? 'true' : 'false'); };
  const okMail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const okTel = v => v.replace(/\D/g, '').length >= 8;
  const store = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const load = k => { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const chipGroup = (name, opts, sel, aria) => `<div class="vi-chips" role="radiogroup" aria-label="${aria}">${opts.map(o => `<button type="button" role="radio" aria-checked="${o === sel}" class="vi-chip ${o === sel ? 'on' : ''}" data-grp="${name}" data-v="${o}">${o}</button>`).join('')}</div>`;
  document.addEventListener('click', e => { // chips tipo radio (solo dentro de pantallas de visitas)
    const c = e.target.closest('.vi-chip[data-grp]'); if (!c) return;
    $$(`.vi-chip[data-grp="${c.dataset.grp}"]`, c.closest('form,.vi-card,main') || document).forEach(x => { const on = x === c; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
    const h = c.closest('form,.vi-card')?.querySelector(`input[name="${c.dataset.grp}"]`); if (h) h.value = c.dataset.v;
  });

  /* ================= 112 · Formulario de interés ================= */
  MXP['MX-SCR-112'] = () => {
    if (gate('vi-112', 'f')) return;
    const st = stt(), p = getProp(), saved = load('vi-lead') || {};
    const op = p.tipo === 'renta' ? 'Rentar' : 'Comprar';
    frame('vi-112', `<div class="vi-wrap">
      <a class="vi-back" href="MX-SCR-107.html?id=${p.id}${contexto()}">← Volver a la propiedad</a>
      <div class="vi-grid">
        <section class="vi-card vi-form-card" aria-labelledby="vi-h1">
          <p class="vi-kicker">Contacto</p>
          <h1 id="vi-h1">Cuéntanos qué te interesa</h1>
          <p class="vi-lead">${devLocal() ? 'Prueba local: usa correo @ejemplo.com y teléfono con prefijo internacional (por ejemplo, +525500000000). No se envía a MOVE IN ni al CRM.' : 'Demostración del formulario: los datos no se envían a MOVE IN.'}</p>
          <form id="vi-f112" novalidate>
            <input type="hidden" name="op" value="${op}"><input type="hidden" name="via" value="WhatsApp">
            <div class="vi-f"><label id="vi-l-op">Quiero…</label>${chipGroup('op', ['Comprar', 'Rentar', 'Invertir'], op, 'Tipo de interés')}</div>
            <div class="vi-row2">
              <div class="vi-f"><label for="vi-n">Nombre completo <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-n" name="n" autocomplete="name" placeholder="Tu nombre" value="${esc(saved.n || '')}" required><small class="vi-err" role="alert"></small></div>
              <div class="vi-f"><label for="vi-c">Correo <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-c" name="c" type="email" autocomplete="email" placeholder="nombre@ejemplo.com" value="${esc(saved.c || '')}" required><small class="vi-err" role="alert"></small></div>
            </div>
            <div class="vi-row2">
              <div class="vi-f"><label for="vi-t">Teléfono / WhatsApp <span class="req" aria-hidden="true">*</span></label><div class="vi-tel"><select aria-label="Código de país" name="lada"><option>+52 MX</option><option ${p.pais === 'DO' ? 'selected' : ''}>+1 DO</option><option>+1 US</option></select><input class="input" id="vi-t" name="t" type="tel" autocomplete="tel-national" placeholder="55 0000 0000" value="${esc(saved.t || '')}" required></div><small class="vi-err" role="alert"></small></div>
              <div class="vi-f"><label for="vi-p">Cuándo planeas mudarte</label><select id="vi-p" name="plazo"><option>Lo antes posible</option><option>En 1 a 3 meses</option><option>En 3 a 6 meses</option><option>Solo estoy explorando</option></select></div>
            </div>
            <div class="vi-f"><label>¿Cómo prefieres que te contactemos?</label>${chipGroup('via', ['WhatsApp', 'Llamada', 'Correo'], 'WhatsApp', 'Medio de contacto preferido')}</div>
            <div class="vi-f"><label for="vi-m">Comentarios <span class="muted">(opcional)</span></label><textarea id="vi-m" name="m" rows="4" maxlength="500" placeholder="Ej. Me interesa conocer la disponibilidad, formas de pago y si aceptan mascotas.">${esc(saved.m || '')}</textarea><small class="vi-cnt muted" id="vi-cnt">0 / 500</small></div>
            <div class="vi-consent">
              <label class="vi-chk"><input type="checkbox" name="ok" id="vi-ok" aria-describedby="vi-ok-e"><span>Acepto el <a href="MX-SCR-123.html">aviso de privacidad</a> y que MOVE IN me contacte sobre esta propiedad. <span class="req" aria-hidden="true">*</span></span></label>
              <small class="vi-err vi-err-c" id="vi-ok-e" role="alert"></small>
              <label class="vi-chk"><input type="checkbox" name="news"><span>Quiero recibir propiedades nuevas que se parezcan a esta. <span class="muted">(opcional)</span></span></label>
            </div>
            <div class="vi-actions">
              <button class="btn btn-primary vi-send" type="submit">Enviar interés</button>
              <a class="btn btn-outline" href="MX-SCR-113.html?id=${p.id}${contexto()}">${ico.cal} Prefiero agendar una visita</a>
            </div>
            <p class="vi-fine">${ico.shield} En esta demostración los datos solo se conservan durante la sesión de este navegador; no se envían ni se registran en un CRM.</p>
          </form>
        </section>
        <aside class="vi-side" aria-label="Resumen de la propiedad">
          <div class="vi-card vi-sticky">${propCard(p)}${conc()}
            <ul class="vi-bul"><li>Sin costo para ti</li><li>Información verificada por el equipo</li><li>Agenda visita en el horario que prefieras</li></ul></div>
        </aside>
      </div></div>`, st);
    const f = $('#vi-f112'), ta = $('#vi-m'), cnt = $('#vi-cnt');
    const upd = () => { cnt.textContent = ta.value.length + ' / 500'; }; ta.addEventListener('input', upd); upd();
    const val = () => {
      let bad = null; const chk = (el, m) => { fieldErr(el, m); if (m && !bad) bad = el; };
      chk(f.n, f.n.value.trim().length < 3 ? 'Escribe tu nombre completo.' : '');
      chk(f.c, !f.c.value.trim() ? 'Escribe tu correo.' : !okMail(f.c.value.trim()) ? 'Revisa el formato del correo (nombre@ejemplo.com).' : '');
      chk(f.t, !f.t.value.trim() ? 'Escribe tu teléfono.' : !okTel(f.t.value) ? 'Escribe al menos 8 dígitos.' : '');
      const okE = $('#vi-ok-e'); okE.textContent = f.ok.checked ? '' : 'Para continuar, acepta el aviso de privacidad.'; f.ok.setAttribute('aria-invalid', f.ok.checked ? 'false' : 'true'); if (!f.ok.checked && !bad) bad = f.ok;
      if (bad) bad.focus();
      return !bad;
    };
    f.addEventListener('blur', e => { if (e.target === f.c && f.c.value) fieldErr(f.c, okMail(f.c.value.trim()) ? '' : 'Revisa el formato del correo (nombre@ejemplo.com).'); }, true);
    f.ok.addEventListener('change', () => { if (f.ok.checked) $('#vi-ok-e').textContent = ''; });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (!val()) return;
      if (devLocal()) { try { await enviarDev({tipo:'interes',propiedad:p.id,nombre:f.n.value.trim(),correo:f.c.value.trim(),telefono:(f.lada && !f.t.value.trim().startsWith('+') ? f.lada.value.split(' ')[0] : '') + f.t.value.replace(/[ ()-]/g,''),mensaje:f.m.value.trim(),consentimiento:{aceptado:f.ok.checked,version:'dev-1'}}); } catch (err) { toast('Prueba local: ' + err.message); return; } } else sessionStorage.removeItem('movein-dev-receipt');
      store('vi-lead', { n: f.n.value.trim(), c: f.c.value.trim(), t: f.t.value.trim(), m: f.m.value.trim(), op: f.op.value, id: p.id });
      if (st === 'offline') toast('Demostración sin envío real');
      location.href = `MX-SCR-114.html?tipo=interes&id=${p.id}${contexto()}${st === 'offline' ? '&estado=offline' : ''}`;
    });
  };

  /* ================= 113 · Agendar visita ================= */
  const SLOTS = { 'Mañana': ['09:00', '10:00', '11:00', '12:00'], 'Tarde': ['15:00', '16:00', '17:00', '18:00'] };
  const dayInfo = d => { // disponibilidad determinista
    const diff = Math.round((d - HOY) / 864e5);
    if (!Number.isFinite(diff) || diff < 1 || diff > 60) return 'past';
    if (d.getDay() === 0) return 'closed';
    if ((d.getDate() * 7 + d.getMonth()) % 6 === 0) return 'full';
    return 'ok';
  };
  const slotFree = (d, h) => ((d.getDate() * 3 + parseInt(h, 10)) % 5) !== 0;
  MXP['MX-SCR-113'] = () => {
    if (gate('vi-113', 'c')) return;
    const st = stt(), p = getProp(), saved = load('vi-lead') || {};
    const S = { y: HOY.getFullYear(), m: HOY.getMonth(), sel: Q().get('fecha') || null, hora: null, modo: 'Presencial' };
    if (S.sel && dayInfo(parse(S.sel)) !== 'ok') S.sel = null;
    if (S.sel) { const selected = parse(S.sel); S.y = selected.getFullYear(); S.m = selected.getMonth(); }
    const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const cal = () => {
      const first = new Date(S.y, S.m, 1), lead = (first.getDay() + 6) % 7, n = new Date(S.y, S.m + 1, 0).getDate();
      const cells = []; for (let i = 0; i < lead; i++) cells.push('<span class="vi-d empty" aria-hidden="true"></span>');
      for (let d = 1; d <= n; d++) {
        const dt = new Date(S.y, S.m, d), k = iso(dt), inf = dayInfo(dt), on = S.sel === k;
        const dis = inf !== 'ok';
        cells.push(`<button type="button" class="vi-d ${inf} ${on ? 'on' : ''} ${iso(dt) === iso(HOY) ? 'today' : ''}" data-day="${k}" ${dis ? 'disabled' : ''} aria-pressed="${on}" aria-label="${lblL(dt)}${inf === 'full' ? ' · sin cupo' : inf === 'closed' ? ' · sin visitas' : ''}"><b>${d}</b>${inf === 'full' ? '<i>Sin cupo</i>' : ''}</button>`);
      }
      const month = S.y * 12 + S.m, end = addD(HOY, 60);
      const prevOk = month > HOY.getFullYear() * 12 + HOY.getMonth(), nextOk = month < end.getFullYear() * 12 + end.getMonth();
      return `<div class="vi-calh"><button type="button" class="btn btn-outline btn-sm" data-nav="-1" ${prevOk ? '' : 'disabled'} aria-label="Mes anterior">‹</button><b aria-live="polite">${cap(MESES[S.m])} ${S.y}</b><button type="button" class="btn btn-outline btn-sm" data-nav="1" ${nextOk ? '' : 'disabled'} aria-label="Mes siguiente">›</button></div>
        <div class="vi-dow" aria-hidden="true">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span>${x}</span>`).join('')}</div><div class="vi-days">${cells.join('')}</div>
        <p class="vi-legend"><span><i class="lg ok"></i>Disponible</span><span><i class="lg full"></i>Sin cupo</span><span><i class="lg on"></i>Elegido</span></p>`;
    };
    const slots = () => {
      if (!S.sel) return '<p class="vi-hint">Elige un día en el calendario para ver los horarios disponibles.</p>';
      const d = parse(S.sel);
      return `<p class="vi-slot-t"><b>${lblL(d)}</b> · hora local ${p.pais === 'DO' ? 'de Punta Cana (GMT-4)' : 'de Ciudad de México (GMT-6)'}</p>` + Object.entries(SLOTS).map(([g, hs]) => `<div class="vi-sg"><small>${g}</small><div class="vi-slots" role="radiogroup" aria-label="Horarios de la ${g.toLowerCase()}">${hs.map(h => { const fr = slotFree(d, h); return `<button type="button" role="radio" aria-checked="${S.hora === h}" class="vi-slot ${S.hora === h ? 'on' : ''}" data-h="${h}" ${fr ? '' : 'disabled'}>${h}${fr ? '' : '<i>Ocupado</i>'}</button>`; }).join('')}</div></div>`).join('');
    };
    const sum = () => `<div class="vi-sum-r"><span>${ico.cal}</span><div><small>Fecha</small><b>${S.sel ? lblL(parse(S.sel)) : 'Por elegir'}</b></div></div>
      <div class="vi-sum-r"><span>${ico.clock}</span><div><small>Hora</small><b>${S.hora ? S.hora + ' h · 45 min' : 'Por elegir'}</b></div></div>
      <div class="vi-sum-r"><span>${S.modo === 'Presencial' ? ico.walk : ico.video}</span><div><small>Modalidad</small><b>${S.modo === 'Presencial' ? 'Visita guiada presencial' : 'Videollamada guiada'}</b></div></div>`;
    const html = () => `<div class="vi-wrap">
      <a class="vi-back" href="MX-SCR-107.html?id=${p.id}${contexto()}">← Volver a la propiedad</a>
      <ol class="vi-steps" aria-label="Pasos para agendar"><li class="${S.sel && S.hora ? 'done' : 'cur'}"><span>${S.sel && S.hora ? '✓' : 1}</span>Fecha y hora</li><li class="${S.sel && S.hora ? 'cur' : ''}"><span>2</span>Tus datos</li><li><span>3</span>Confirmación</li></ol>
      <div class="vi-grid vi-grid-c">
        <div class="vi-colL">
          <section class="vi-card" aria-labelledby="vi-h1"><p class="vi-kicker">Agendar visita</p><h1 id="vi-h1">Elige cuándo quieres conocerla</h1>
            <p class="vi-lead">${devLocal() ? 'Prueba local: usa correo @ejemplo.com y teléfono con prefijo internacional (por ejemplo, +525500000000). No se reserva ni se envía al CRM.' : 'Demostración de reserva: el horario es orientativo y no se enviará ninguna solicitud real.'}</p>
            <div class="vi-modo" role="radiogroup" aria-label="Modalidad de visita">${[['Presencial', ico.walk], ['Videollamada', ico.video]].map(([m, i]) => `<button type="button" role="radio" aria-checked="${S.modo === m}" class="vi-chip ${S.modo === m ? 'on' : ''}" data-modo="${m}">${i} ${m}</button>`).join('')}</div>
            <div class="vi-cal2"><div class="vi-cal" id="vi-cal">${cal()}</div><div class="vi-slotbox" id="vi-slots" aria-live="polite">${slots()}</div></div>
          </section>
          <section class="vi-card" aria-labelledby="vi-h2"><h2 id="vi-h2">Tus datos</h2>
            <form id="vi-f113" novalidate>
              <div class="vi-row2">
                <div class="vi-f"><label for="vi-n">Nombre completo <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-n" name="n" autocomplete="name" placeholder="Tu nombre" value="${esc(saved.n || '')}"><small class="vi-err" role="alert"></small></div>
                <div class="vi-f"><label for="vi-c">Correo <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-c" name="c" type="email" autocomplete="email" placeholder="nombre@ejemplo.com" value="${esc(saved.c || '')}"><small class="vi-err" role="alert"></small></div>
              </div>
              <div class="vi-row2">
                <div class="vi-f"><label for="vi-t">Teléfono / WhatsApp <span class="req" aria-hidden="true">*</span></label><input class="input" id="vi-t" name="t" type="tel" autocomplete="tel" placeholder="+52 55 0000 0000" value="${esc(saved.t || '')}"><small class="vi-err" role="alert"></small></div>
                <div class="vi-f"><label for="vi-a">Personas que asistirán</label><select id="vi-a" name="a"><option>1 persona</option><option selected>2 personas</option><option>3 personas</option><option>4 o más</option></select></div>
              </div>
              <div class="vi-f"><label for="vi-m">Algo que quieras que revisemos <span class="muted">(opcional)</span></label><textarea id="vi-m" name="m" rows="3" maxlength="300" placeholder="Ej. Queremos ver el área común y el estacionamiento."></textarea></div>
              <label class="vi-chk"><input type="checkbox" name="ok" id="vi-ok" aria-describedby="vi-ok-e"><span>Acepto el <a href="MX-SCR-123.html">aviso de privacidad</a> y que me contacten para coordinar la visita. <span class="req" aria-hidden="true">*</span></span></label><small class="vi-err vi-err-c" id="vi-ok-e" role="alert"></small>
              <p class="vi-fine">${ico.shield} La dirección exacta se comparte al confirmar la visita. Puedes reprogramar o cancelar sin costo hasta 24 h antes.</p>
            </form>
          </section>
        </div>
        <aside class="vi-side" aria-label="Resumen de tu visita"><div class="vi-card vi-sticky" id="vi-sumbox">${propCard(p)}<div class="vi-sum" id="vi-sum">${sum()}</div>
          <button class="btn btn-primary vi-send vi-send-d" type="button" id="vi-go">Solicitar visita</button><button class="btn btn-ghost vi-sendmsg" type="button" data-go="MX-SCR-112.html?id=${p.id}${contexto()}">Prefiero solicitar información</button>${conc('Te confirma el horario por WhatsApp o correo')}</div></aside>
      </div>
      <div class="vi-bar" id="vi-bar"><div><small id="vi-bar-s">Elige fecha y hora</small><b class="vi-price">${price(p)}</b></div><button class="btn btn-primary vi-send" type="button" id="vi-go2">Solicitar visita</button></div></div>`;
    frame('vi-113', html(), st);
    const root = $('#main');
    const paint = (all) => { $('#vi-cal').innerHTML = cal(); $('#vi-slots').innerHTML = slots(); $('#vi-sum').innerHTML = sum(); $('#vi-bar-s').textContent = S.sel && S.hora ? lblS(parse(S.sel)) + ' · ' + S.hora + ' h' : 'Elige fecha y hora'; if (all) { $$('.vi-steps li', root).forEach((li, i) => { const ok = S.sel && S.hora; li.className = i === 0 ? (ok ? 'done' : 'cur') : i === 1 && ok ? 'cur' : ''; $('span', li).textContent = i === 0 && ok ? '✓' : i + 1; }); } };
    root.addEventListener('click', e => {
      let b;
      if ((b = e.target.closest('[data-nav]'))) { S.m += +b.dataset.nav; if (S.m < 0) { S.m = 11; S.y--; } if (S.m > 11) { S.m = 0; S.y++; } paint(); return; }
      if ((b = e.target.closest('[data-day]'))) { S.sel = b.dataset.day; S.hora = null; paint(1); return; }
      if ((b = e.target.closest('[data-h]'))) { S.hora = b.dataset.h; paint(1); return; }
      if ((b = e.target.closest('[data-modo]'))) { S.modo = b.dataset.modo; $$('[data-modo]', root).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); $('#vi-sum').innerHTML = sum(); return; }
    });
    const f = $('#vi-f113');
    const send = async () => {
      let bad = null; const chk = (el, m) => { fieldErr(el, m); if (m && !bad) bad = el; };
      if (!S.sel || !S.hora) { toast(!S.sel ? 'Elige un día en el calendario' : 'Elige un horario disponible'); $('#vi-cal').scrollIntoView({ block: 'center' }); return; }
      chk(f.n, f.n.value.trim().length < 3 ? 'Escribe tu nombre completo.' : '');
      chk(f.c, !okMail(f.c.value.trim()) ? 'Escribe un correo válido (nombre@ejemplo.com).' : '');
      chk(f.t, !okTel(f.t.value) ? 'Escribe un teléfono con al menos 8 dígitos.' : '');
      $('#vi-ok-e').textContent = f.ok.checked ? '' : 'Para continuar, acepta el aviso de privacidad.'; if (!f.ok.checked && !bad) bad = f.ok;
      if (bad) { bad.focus(); return; }
      if (devLocal()) { try { await enviarDev({tipo:'visita',propiedad:p.id,nombre:f.n.value.trim(),correo:f.c.value.trim(),telefono:(f.lada && !f.t.value.trim().startsWith('+') ? f.lada.value.split(' ')[0] : '') + f.t.value.replace(/[ ()-]/g,''),mensaje:f.m.value.trim(),fecha:S.sel,hora:S.hora,modalidad:S.modo === 'Presencial' ? 'presencial' : 'videollamada',consentimiento:{aceptado:f.ok.checked,version:'dev-1'}}); } catch (err) { toast('Prueba local: ' + err.message); return; } } else sessionStorage.removeItem('movein-dev-receipt');
      store('vi-lead', { n: f.n.value.trim(), c: f.c.value.trim(), t: f.t.value.trim(), id: p.id });
      if (st === 'offline') toast('Demostración sin envío real');
      location.href = `MX-SCR-114.html?tipo=visita&id=${p.id}${contexto()}&fecha=${S.sel}&hora=${S.hora}&modo=${S.modo}${st === 'offline' ? '&estado=offline' : ''}`;
    };
    $('#vi-go').onclick = send; $('#vi-go2').onclick = send;
    if (S.sel) paint(1);
  };

  /* ================= 114 · Confirmación ================= */
  const ics = (p, d, h, modo) => {
    const t = d.replace(/-/g, '') + 'T' + h.replace(':', '') + '00', end = d.replace(/-/g, '') + 'T' + String(parseInt(h, 10)).padStart(2, '0') + '4500';
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MOVE IN//Visitas//ES', 'BEGIN:VEVENT', 'UID:' + p.id + '-' + t + '@movein.ejemplo', 'DTSTAMP:20261202T120000Z', 'DTSTART:' + t, 'DTEND:' + end, 'SUMMARY:Visita MOVE IN · ' + p.titulo, 'LOCATION:' + p.zona + ' (la dirección exacta se confirma por mensaje)', 'DESCRIPTION:' + modo + ' con tu Property Concierge. Datos de ejemplo.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  };
  MXP['MX-SCR-114'] = () => {
    if (gate('vi-114', 'c')) return;
    const st = stt(), p = getProp(), tipo = Q().get('tipo') === 'interes' ? 'interes' : 'visita', lead = load('vi-lead') || {};
    const fecha = Q().get('fecha') || iso(addD(HOY, 3)), hora = Q().get('hora') || '10:00', modo = Q().get('modo') || 'Presencial';
    const cola = st === 'offline';
    const reciboLocal = sessionStorage.getItem('movein-dev-receipt'); sessionStorage.removeItem('movein-dev-receipt');
    const similares = catalogo() ? [] : P().filter(x => x.id !== p.id && x.pais === p.pais && x.tipo === p.tipo).slice(0, 3);
    frame('vi-114', `<div class="vi-wrap vi-narrow">
      <div class="vi-queue" role="status">${reciboLocal ? '<b>Prueba local:</b> guardada en la base de desarrollo; no se ha enviado al CRM ni se ha reservado una visita.' : '<b>Demostración:</b> no se ha enviado ninguna solicitud ni se ha reservado una visita.'}</div>
      <section class="vi-card vi-ok-card" aria-labelledby="vi-h1">
        <span class="vi-okmark" aria-hidden="true">${ico.check}</span>
        <p class="vi-kicker">${reciboLocal ? 'Prueba local guardada' : 'Demostración completada'}</p>
        <h1 id="vi-h1">${tipo === 'visita' ? 'Así se vería tu solicitud de visita' : 'Así se vería tu solicitud de contacto'}</h1>
        <p class="vi-lead">Este es un prototipo: ningún asesor ha recibido tus datos y no se ha confirmado ningún horario.</p>
        <div class="vi-conf">
          ${propCard(p, tipo === 'visita' ? `<div class="vi-when"><span>${ico.cal} <b>${lblL(parse(fecha))}</b></span><span>${ico.clock} <b>${esc(hora)} h</b> · 45 min</span><span>${modo === 'Presencial' ? ico.walk : ico.video} ${esc(modo)}</span></div>` : '')}
        </div>
        <div class="vi-actions vi-actions-c">
          <a class="btn btn-primary" href="MX-SCR-103.html${catalogo() ? '?'+esc(resultados()) : ''}">Seguir explorando</a><a class="btn btn-outline" href="MX-SCR-107.html?id=${p.id}${contexto()}" >Volver a la propiedad</a>
        </div>
      </section>
      ${similares.length ? `<section class="vi-sim"><h2>Mientras tanto, otras opciones en ${esc(p.zona.split(',')[0])}</h2><div class="vi-sim-g">${similares.map(x => `<a class="vi-sim-c" href="MX-SCR-107.html?id=${x.id}"><img src="${foto(x, 0)}" alt="Foto de ${esc(x.titulo)}" loading="lazy"><b class="vi-price">${price(x)}</b><span>${esc(x.titulo)}</span><small class="muted">${esc(x.zona)}</small></a>`).join('')}</div></section>` : ''}
    </div>`, st);
    const b = $('#vi-ics');
    if (b) b.onclick = () => {
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics(p, fecha, hora, modo)], { type: 'text/calendar' })); a.download = 'visita-move-in.ics'; document.body.append(a); a.click(); a.remove(); } catch (e) { /* sin descarga */ }
      toast('Evento agregado a tu calendario (archivo .ics)');
    };
  };

  /* ================= datos compartidos para 306 / 502 / 615 ================= */
  const MODO = { P: 'Presencial', V: 'Videollamada' };
  const mkTime = h => h;
  const modoIco = m => m === 'Videollamada' ? ico.video : ico.walk;
  const slotChips = (name, hs, sel) => `<div class="vi-slots vi-slots-m" role="radiogroup" aria-label="Horario">${hs.map(h => `<button type="button" role="radio" aria-checked="${h === sel}" class="vi-slot ${h === sel ? 'on' : ''}" data-grp2="${name}" data-v="${h}">${h}</button>`).join('')}</div>`;
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-grp2]'); if (!c) return;
    $$(`[data-grp2="${c.dataset.grp2}"]`, c.closest('.mx-dialog') || document).forEach(x => { const on = x === c; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
  });
  const dlgVal = m => { const sel = $('.vi-slot.on', m); const d = $('input[type=date]', m); return { fecha: d && d.value, hora: sel && sel.dataset.v }; };
  /** Abre un modal de K y engancha un callback al botón principal (índice 1) si el modal validó. */
  const dlg = (cfg, onOk) => {
    K.modal(cfg); const m = $('.mx-modal'); if (!m) return;
    m.addEventListener('click', e => { const a = e.target.closest('[data-act="1"]'); const d = $('input[type=date]', m); if (a && d && !d.checkValidity()) { e.stopImmediatePropagation(); d.reportValidity(); } }, true);
    m.addEventListener('click', e => { const a = e.target.closest('[data-act]'); if (!a || +a.dataset.act !== 1) return; if ($('.invalid', m)) return; onOk(m); });
  };
  const dateIn = (v, min) => `<input class="input" type="date" data-req value="${v}" min="${min || iso(addD(HOY, 1))}" aria-label="Nueva fecha">`;

  /* ================= 306 · Visitas y citas del cliente ================= */
  const V306 = () => {
    if (!window.__vi306) window.__vi306 = [
      { id: 'VIS-0309', p: 0, d: 3, h: '10:00', modo: 'P', e: 'Confirmada' },
      { id: 'VIS-0311', p: 3, d: 5, h: '16:00', modo: 'P', e: 'Pendiente' },
      { id: 'VIS-0312', p: 7, d: 9, h: '12:00', modo: 'V', e: 'Confirmada' },
      { id: 'VIS-0301', p: 2, d: -3, h: '11:00', modo: 'P', e: 'Completada' },
      { id: 'VIS-0297', p: 5, d: -9, h: '17:00', modo: 'P', e: 'Completada' },
      { id: 'VIS-0290', p: 9, d: -15, h: '10:00', modo: 'P', e: 'Cancelada' }
    ];
    return window.__vi306;
  };
  MXP['MX-SCR-306'] = () => {
    const D = V306(), L = K.shell ? K : null; if (!L) return;
    const up = D.filter(v => v.d > 0).sort((a, b) => a.d - b.d), past = D.filter(v => v.d <= 0).sort((a, b) => b.d - a.d);
    const when = v => addD(HOY, v.d);
    const row = (v, isPast) => {
      const p = pAt(v.p), dt = when(v);
      return `<article class="vi-vc ${v.e === 'Cancelada' ? 'is-off' : ''}" aria-label="${esc(p.titulo)}">
        <a class="vi-vc-img" href="MX-SCR-107.html?id=${p.id}"><img src="${foto(p, 0)}" alt="Foto de ${esc(p.titulo)}" loading="lazy"></a>
        <div class="vi-vc-b"><div class="vi-vc-top"><span class="vi-vc-date"><b>${dt.getDate()}</b><small>${lbl(dt, { month: 'short' })}</small></span><div><p class="vi-vc-when">${lblL(dt)} · ${v.h} h</p><h3><a href="MX-SCR-107.html?id=${p.id}">${esc(p.titulo)}</a></h3></div>${K.st(v.e)}</div>
        <p class="muted vi-vc-m">${ico.pin} ${esc(p.zona)} · ${modoIco(MODO[v.modo])} ${MODO[v.modo]} · con tu Property Concierge · <span>${v.id}</span></p>
        ${v.e === 'Pendiente' ? '<p class="vi-pendnote">Tu Concierge confirmará el horario en menos de 2 h hábiles.</p>' : ''}
        <div class="vi-vc-a">${isPast
          ? (v.e === 'Cancelada' ? K.btn('Agendar de nuevo', { sm: 1, cls: 'btn-primary', go: 'MX-SCR-113.html?id=' + p.id }) : K.btn('Dejar reseña', { sm: 1, cls: 'btn-primary', modal: 'viRev' }) + K.btn('Agendar segunda visita', { sm: 1, go: 'MX-SCR-113.html?id=' + p.id })) + K.btn('Ver propiedad', { sm: 1, go: 'MX-SCR-107.html?id=' + p.id })
          : K.btn('Reprogramar', { sm: 1, cls: 'btn-primary', aria: 'Reprogramar ' + v.id }).replace('<button', `<button data-vi-r="${v.id}"`) + `<button class="btn btn-outline btn-sm" data-vi-c="${v.id}">Cancelar</button>` + K.btn(v.modo === 'V' ? 'Unirme a la videollamada' : 'Cómo llegar', { sm: 1, toast: v.modo === 'V' ? 'El enlace se activa 15 min antes' : 'Abriendo mapa de ' + p.zona }) + K.btn('Mensaje', { sm: 1, go: 'MX-SCR-112' })}</div></div></article>`;
    };
    const next = up[0], np = next && pAt(next.p);
    const hero = next ? `<section class="vi-next" aria-label="Tu próxima visita"><div class="vi-next-img"><img src="${foto(np, 1)}" alt="Foto de ${esc(np.titulo)}"></div><div class="vi-next-b"><span class="vi-kicker">Próxima visita</span><h2>${lblL(when(next))} · ${next.h} h</h2><p><b>${esc(np.titulo)}</b></p><p class="muted">${ico.pin} ${esc(np.zona)}${np.paisNombre ? ', ' + esc(np.paisNombre) : ''}</p><p class="vi-tip">${ico.clock}<span>Faltan <b>${next.d} días</b>. Te recomendamos llegar 10 minutos antes y llevar una identificación.</span></p><div class="vi-vc-a">${K.btn('Cómo llegar', { cls: 'btn-primary', toast: 'Abriendo mapa de ' + np.zona })}${K.btn('Hablar con mi Concierge', { go: 'MX-SCR-112' })}</div></div></section>` : '';
    K.shell('client', {
      skeleton: 'table', title: 'Visitas',
      actions: K.btn('＋ Agendar nueva visita', { cls: 'btn-primary', go: 'MX-SCR-113' }),
      empty: { i: '📅', t: 'Aún no tienes visitas', d: 'Agenda una visita desde la ficha de cualquier propiedad; tu Concierge te acompaña en el recorrido.', cta: K.btn('Explorar propiedades', { cls: 'btn-primary', go: 'MX-SCR-103' }) },
      body: () => hero + K.tabs('vis', [
        { k: 'up', l: 'Próximas', badge: String(up.length), html: up.length ? `<div class="vi-list">${up.map(v => row(v)).join('')}</div>` : K.empty('📅', 'No tienes visitas próximas', 'Agenda una nueva visita cuando quieras.', K.btn('Agendar visita', { cls: 'btn-primary', go: 'MX-SCR-113' })) },
        { k: 'past', l: 'Pasadas', html: `<div class="vi-list">${past.map(v => row(v, 1)).join('')}</div>` }
      ])
    });
    K.reg('viRev', { title: 'Cuéntanos cómo te fue', body: K.field('Calificación', '<select name="r"><option>★★★★★ Excelente</option><option>★★★★ Muy buena</option><option>★★★ Regular</option><option>★★ Mala</option></select>') + K.field('Comentario (opcional)', '<textarea rows="3" placeholder="¿Qué te gustó? ¿Qué mejorarías?"></textarea>'), actions: [{ l: 'Cancelar' }, { l: 'Enviar reseña', cls: 'btn-primary', toast: 'Gracias por tu opinión' }] });
    if (K.state() === 'normal' || K.state() === 'offline') {
      $('#main').addEventListener('click', e => {
        let b;
        if ((b = e.target.closest('[data-vi-r]'))) {
          const v = D.find(x => x.id === b.dataset.viR), p = pAt(v.p), hs = ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00', '18:00'];
          dlg({ title: 'Reprogramar visita', body: `<p class="muted">${esc(p.titulo)} · hoy: ${lblL(when(v))} · ${v.h} h</p>` + K.field('Nueva fecha', dateIn(iso(addD(when(v), 1))), { req: 1 }) + `<div class="vi-f"><label>Nuevo horario</label>${slotChips('rh', hs, v.h)}</div><p class="vi-fine">Puedes reprogramar sin costo hasta 24 h antes. Tu Concierge confirmará el nuevo horario.</p>`, actions: [{ l: 'Mantener fecha' }, { l: 'Solicitar nuevo horario', cls: 'btn-primary', validate: 1, toast: 'Solicitud enviada · tu Concierge confirmará el nuevo horario' }] }, m => {
            const r = dlgVal(m); if (r.fecha) { v.d = Math.round((parse(r.fecha) - HOY) / 864e5); } if (r.hora) v.h = r.hora; v.e = 'Pendiente'; MXP['MX-SCR-306']();
          });
        } else if ((b = e.target.closest('[data-vi-c]'))) {
          const v = D.find(x => x.id === b.dataset.viC), p = pAt(v.p);
          dlg({ title: 'Cancelar visita', body: `<p>${esc(p.titulo)} · ${lblL(when(v))} · ${v.h} h</p><p class="muted">Avisaremos a tu Concierge. Puedes agendar otra visita cuando quieras.</p>` + K.field('Motivo (opcional)', '<select name="m"><option>Prefiero no decir</option><option>Cambió mi agenda</option><option>Ya encontré otra propiedad</option><option>Ya no me interesa</option></select>'), actions: [{ l: 'Mantener visita' }, { l: 'Cancelar visita', cls: 'btn-primary', toast: 'Visita cancelada · avisamos a tu Concierge' }] }, () => { v.e = 'Cancelada'; v.d = -1; MXP['MX-SCR-306'](); });
        }
      });
    }
  };

  /* ================= 502 · Agenda del asesor ================= */
  const A502 = () => {
    if (!window.__vi502) window.__vi502 = [
      { id: 'VIS-0305', day: 0, h: '09:00', p: 1, c: 'L-1031', n: 'Cliente del lead L-1031', e: 'Confirmada', modo: 'P' },
      { id: 'VIS-0306', day: 0, h: '11:00', p: 4, c: 'L-1038', n: 'Cliente del lead L-1038', e: 'Confirmada', modo: 'P' },
      { id: 'VIS-0307', day: 0, h: '16:00', p: 6, c: 'L-1042', n: 'Cliente del lead L-1042', e: 'Pendiente', modo: 'V' },
      { id: 'VIS-0308', day: 1, h: '10:00', p: 0, c: 'L-1027', n: 'Cliente del lead L-1027', e: 'Confirmada', modo: 'P' },
      { id: 'VIS-0309', day: 1, h: '12:00', p: 8, c: 'L-1019', n: 'Cliente del lead L-1019', e: 'Pendiente', modo: 'P' },
      { id: 'VIS-0310', day: 2, h: '10:00', p: 3, c: 'L-1044', n: 'Cliente del lead L-1044', e: 'Pendiente', modo: 'P' },
      { id: 'VIS-0313', day: 2, h: '17:00', p: 9, c: 'L-1046', n: 'Cliente del lead L-1046', e: 'Confirmada', modo: 'V' },
      { id: 'VIS-0314', day: 3, h: '11:00', p: 2, c: 'L-1048', n: 'Cliente del lead L-1048', e: 'Confirmada', modo: 'P' },
      { id: 'VIS-0315', day: 4, h: '15:00', p: 5, c: 'L-1050', n: 'Cliente del lead L-1050', e: 'Pendiente', modo: 'P' },
      { id: 'VIS-0316', day: 5, h: '10:00', p: 7, c: 'L-1051', n: 'Cliente del lead L-1051', e: 'Confirmada', modo: 'P' }
    ];
    return window.__vi502;
  };
  MXP['MX-SCR-502'] = () => {
    if (!K.shell) return;
    const D = A502(), mobile = innerWidth <= 640;
    const view = mobile ? 'dia' : (Q().get('vista') === 'semana' ? 'semana' : 'dia');
    const S = window.__vi502S = window.__vi502S || { off: 0 };
    const cur = () => addD(HOY, S.off);
    const hrs = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
    const blocks = window.__vi502B = window.__vi502B || [{ day: 0, h: '13:00', m: 'Comida' }, { day: 0, h: '14:00', m: 'Comida' }];
    const ev = v => { const p = pAt(v.p); return `<div class="vi-ev ${v.e === 'Pendiente' ? 'pend' : ''}"><img src="${foto(p, 0)}" alt="" loading="lazy"><div class="vi-ev-b"><div class="vi-ev-t"><b>${esc(p.titulo)}</b>${K.st(v.e)}</div><p class="muted">${esc(v.n)} · ${modoIco(MODO[v.modo])} ${MODO[v.modo]} · ${ico.pin} ${esc(p.zona)}</p><div class="vi-vc-a">${v.e === 'Pendiente' ? `<button class="btn btn-sm btn-primary" data-ok="${v.id}">Confirmar</button>` : `<button class="btn btn-sm btn-outline" data-toast="Recordatorio enviado al cliente" aria-label="Enviar recordatorio">Enviar recordatorio</button>`}<button class="btn btn-sm btn-outline" data-rs="${v.id}">Reprogramar</button></div></div></div>`; };
    const dayV = () => D.filter(v => v.day === S.off);
    const dayHtml = () => `<div class="vi-tl2">${hrs.map(h => { const v = dayV().find(x => x.h === h), b = blocks.find(x => x.day === S.off && x.h === h); return `<div class="vi-hr"><span>${h}</span>${v ? ev(v) : b ? `<div class="vi-blk">⛔ Bloqueado · ${esc(b.m)}</div>` : `<button class="vi-free" data-free="${h}" aria-label="Horario libre ${h}">Horario libre · <u>Agendar</u></button>`}</div>`; }).join('')}</div>`;
    const weekHtml = () => { const mon = addD(HOY, -((HOY.getDay() + 6) % 7)); return `<div class="vi-wk" role="grid" aria-label="Semana">${[0, 1, 2, 3, 4, 5, 6].map(i => { const dt = addD(mon, i), off = Math.round((dt - HOY) / 864e5), vs = D.filter(v => v.day === off); return `<div class="vi-wd ${off === 0 ? 'today' : ''}" role="gridcell"><b>${lbl(dt, { weekday: 'short', day: 'numeric' })}</b>${vs.length ? vs.map(v => `<button class="vi-we ${v.e === 'Pendiente' ? 'pend' : ''}" data-rs="${v.id}"><b>${v.h}</b> ${esc(pAt(v.p).titulo.slice(0, 22))}<small>${v.e}</small></button>`).join('') : '<small class="muted">Sin visitas</small>'}</div>`; }).join('')}</div>`; };
    const pend = () => D.filter(v => v.e === 'Pendiente');
    const side = () => `<section class="card mx-card"><div class="mx-card-h"><h2>Por confirmar</h2><span class="badge warn">${pend().length}</span></div>${pend().length ? pend().slice(0, 4).map(v => `<div class="vi-pc"><div><b>${esc(pAt(v.p).titulo)}</b><p class="muted">${lblS(addD(HOY, v.day))} · ${v.h} h · ${v.c}</p></div><button class="btn btn-sm btn-primary" data-ok="${v.id}">Confirmar</button></div>`).join('') : '<p class="muted">Todo confirmado. ¡Buen trabajo!</p>'}</section>
      <section class="card mx-card"><div class="mx-card-h"><h2>Resumen de la semana</h2></div><ul class="vi-stats"><li><b>${D.length}</b><span>visitas programadas</span></li><li><b>${D.filter(v => v.modo === 'V').length}</b><span>por videollamada</span></li><li><b>${D.filter(v => v.e === 'Confirmada').length}</b><span>confirmadas</span></li></ul></section>`;
    const draw = () => {
      const isD = view === 'dia';
      K.shell('agent', {
        skeleton: 'table', title: 'Agenda',
        actions: `<div class="mx-seg" role="group" aria-label="Vista"><a class="${isD ? 'active' : ''}" href="?vista=dia">Día</a><a class="${!isD ? 'active' : ''}" href="?vista=semana">Semana</a></div>` + K.btn('＋ Bloquear horario', { modal: 'viBlk' }),
        empty: { i: '📅', t: 'Agenda libre', d: 'No hay visitas programadas en este periodo. Los clientes verán tu disponibilidad al agendar.', cta: K.btn('Bloquear horario', { modal: 'viBlk' }) },
        body: () => `<div class="vi-calnav"><button class="btn btn-outline btn-sm" data-nav5="-1" aria-label="Día anterior">‹</button><b>${isD ? lblL(cur()) + ' de 2026' : '30 nov – 6 dic 2026'}</b><button class="btn btn-outline btn-sm" data-nav5="1" aria-label="Día siguiente">›</button><button class="btn btn-ghost btn-sm" data-nav5="0">Hoy</button></div>` + (isD ? `<div class="vi-2c"><section class="card mx-card vi-agenda">${dayHtml()}</section><div class="vi-sidecol">${side()}</div></div>` : `<section class="card mx-card vi-agenda">${weekHtml()}</section><div class="vi-wk-side">${side()}</div>`)
      });
    };
    draw();
    K.reg('viBlk', { title: 'Bloquear horario', body: K.field('Fecha', '<input class="input" type="date" data-req value="2026-12-03">', { req: 1 }) + K.field('Hora', '<select name="h">' + hrs.map(h => `<option>${h}</option>`).join('') + '</select>') + K.field('Motivo', '<select name="m"><option>Comida</option><option>Capacitación</option><option>Personal</option></select>'), actions: [{ l: 'Cancelar' }, { l: 'Bloquear', cls: 'btn-primary', validate: 1, toast: 'Horario bloqueado · ya no se ofrece a clientes' }] });
    if (K.state() !== 'normal' && K.state() !== 'offline') return;
    $('#app').addEventListener('click', e => { // #main se vuelve a pintar en cada draw(): se delega en #app
      let b;
      if ((b = e.target.closest('[data-nav5]'))) { const n = +b.dataset.nav5; S.off = n === 0 ? 0 : S.off + n; draw(); return; }
      if ((b = e.target.closest('[data-ok]'))) { const v = D.find(x => x.id === b.dataset.ok); v.e = 'Confirmada'; toast('Visita confirmada · cliente notificado'); draw(); return; }
      if ((b = e.target.closest('[data-free]'))) { dlg({ title: 'Agendar visita en ' + b.dataset.free + ' h', body: K.field('Lead', '<select name="l"><option>L-1042</option><option>L-1044</option><option>L-1046</option></select>') + K.field('Propiedad', '<select name="p">' + [0, 1, 2, 3].map(i => `<option>${esc(pAt(i).titulo)}</option>`).join('') + '</select>'), actions: [{ l: 'Cancelar' }, { l: 'Agendar y avisar', cls: 'btn-primary', toast: 'Visita agendada · cliente notificado' }] }, () => { D.push({ id: 'VIS-03' + (20 + D.length), day: S.off, h: b.dataset.free, p: 1, c: 'L-1042', n: 'Cliente del lead L-1042', e: 'Confirmada', modo: 'P' }); draw(); }); return; }
      if ((b = e.target.closest('[data-rs]'))) {
        const v = D.find(x => x.id === b.dataset.rs), p = pAt(v.p);
        dlg({ title: 'Reprogramar visita', body: `<p class="muted">${esc(p.titulo)} · ${esc(v.n)}</p>` + K.field('Nueva fecha', dateIn(iso(addD(HOY, v.day + 1)), '2026-12-02'), { req: 1 }) + `<div class="vi-f"><label>Hora</label>${slotChips('ah', hrs.filter(h => h !== '13:00' && h !== '14:00'), v.h)}</div>` + K.field('Mensaje al cliente', '<textarea rows="2">Hola, necesitamos reprogramar tu visita. ¿Te acomoda el nuevo horario?</textarea>'), actions: [{ l: 'Cancelar' }, { l: 'Reprogramar y avisar', cls: 'btn-primary', validate: 1, toast: 'Visita reprogramada · cliente notificado' }] }, m => {
          const r = dlgVal(m); if (r.fecha) v.day = Math.round((parse(r.fecha) - HOY) / 864e5); if (r.hora) v.h = r.hora; draw();
        });
      }
    });
  };

  /* ================= 615 · Visitas en CMS ================= */
  const ASES = ['Asesor 1 · Punta Cana', 'Asesor 2 · Punta Cana', 'Asesor 3 · CDMX', 'Asesor 4 · CDMX'];
  const C615 = () => {
    if (!window.__vi615) window.__vi615 = Array.from({ length: 14 }, (_, i) => ({ _id: 'r' + i, id: 'V-' + (320 - i), pi: i, d: i - 3, h: ['10:00', '12:00', '16:00', '11:00'][i % 4], cl: 'Cliente ' + (i + 1), a: i >= 3 && (i % 5 === 2 || i === 9) ? 'Sin asignar' : ASES[i % 4], e: i < 3 ? 'Completada' : i === 5 || i === 11 ? 'Cancelada' : i % 3 === 0 ? 'Pendiente' : 'Confirmada', modo: i % 4 === 1 ? 'V' : 'P' }));
    return window.__vi615;
  };
  MXP['MX-SCR-615'] = () => {
    if (!K.shell) return;
    const D = C615(), vista = ['cal', 'asesor'].includes(Q().get('vista')) ? Q().get('vista') : 'lista';
    const fdt = r => lblS(addD(HOY, r.d)) + ' · ' + r.h;
    const sinA = D.filter(r => r.a === 'Sin asignar' && r.e !== 'Cancelada' && r.e !== 'Completada').length;
    const kp = K.kpis([{ v: sinA, l: 'Sin asesor asignado', warn: sinA > 0, d: sinA ? 'Asigna antes de 24 h' : '' }, { v: D.filter(r => r.e === 'Pendiente').length, l: 'Por confirmar' }, { v: D.filter(r => r.d === 0).length || 2, l: 'Visitas hoy' }, { v: '86 %', l: 'Asistencia (30 días)', d: '+3 pts' }]);
    const tbl = () => K.table({
      id: 'vis615', size: 8, rows: D, search: ['id', 'cl'], ph: 'Buscar por folio o cliente…',
      filters: [{ k: 'e', l: 'Estado', opts: ['Confirmada', 'Pendiente', 'Completada', 'Cancelada'] }, { k: 'a', l: 'Asesor', opts: [...ASES, 'Sin asignar'] }],
      bulk: [{ l: 'Asignar asesor' }, { l: 'Confirmar' }],
      cols: [{ k: 'id', l: 'Visita', r: r => `<b>${r.id}</b>` }, { k: 'p', l: 'Propiedad', r: r => esc(pAt(r.pi).titulo) + `<small class="muted"><br>${esc(pAt(r.pi).zona)}</small>`, s: false }, { k: 'cl', l: 'Cliente' }, { k: 'd', l: 'Fecha y hora', r: r => fdt(r) + `<small class="muted"><br>${MODO[r.modo]}</small>` }, { k: 'a', l: 'Asesor asignado', r: r => r.a === 'Sin asignar' ? K.badge('Sin asignar', 'warn') : esc(r.a) }, { k: 'e', l: 'Estado', r: r => K.st(r.e) }],
      actions: r => r.e === 'Cancelada' || r.e === 'Completada' ? K.btn('Detalle', { sm: 1 }).replace('<button', `<button data-det="${r.id}"`) : `<button class="btn btn-sm ${r.a === 'Sin asignar' ? 'btn-primary' : 'btn-outline'}" data-asg="${r.id}">${r.a === 'Sin asignar' ? 'Asignar asesor' : 'Reasignar'}</button><button class="btn btn-sm btn-ghost" data-det="${r.id}">Detalle</button>`
    });
    const wk = () => { const mon = addD(HOY, -((HOY.getDay() + 6) % 7)); return `<div class="card mx-card"><div class="vi-wk vi-admin-week" role="grid" aria-label="Semana">${[0, 1, 2, 3, 4, 5, 6].map(i => { const dt = addD(mon, i), off = Math.round((dt - HOY) / 864e5), vs = D.filter(r => r.d === off); return `<div class="vi-wd ${off === 0 ? 'today' : ''}" role="gridcell"><b>${lbl(dt, { weekday: 'short', day: 'numeric' })}</b>${vs.length ? vs.map(r => `<button class="vi-we ${r.e === 'Pendiente' ? 'pend' : r.a === 'Sin asignar' ? 'unas' : ''}" data-asg="${r.id}"><b>${r.h}</b> ${esc(pAt(r.pi).titulo)}<small>${r.a === 'Sin asignar' ? 'Sin asignar' : r.a.split(' · ')[0]}</small></button>`).join('') : '<small class="muted">—</small>'}</div>`; }).join('')}</div></div>`; };
    const byAs = () => `<div class="vi-ases">${[...ASES, 'Sin asignar'].map(a => { const vs = D.filter(r => r.a === a && r.e !== 'Cancelada'), pct = Math.min(100, vs.length * 18); return `<section class="card mx-card"><div class="mx-card-h"><h2>${a}</h2><span class="badge ${a === 'Sin asignar' ? 'warn' : ''}">${vs.length} visitas</span></div>${a !== 'Sin asignar' ? `<div class="mx-prog" aria-label="Carga de trabajo ${pct}%"><i style="width:${pct}%"></i></div><small class="muted">Carga ${pct < 50 ? 'baja' : pct < 80 ? 'media' : 'alta'} esta semana</small>` : ''}${vs.slice(0, 4).map(r => `<div class="vi-pc"><div><b>${r.id}</b><p class="muted">${fdt(r)}</p></div>${K.st(r.e)}</div>`).join('') || '<p class="muted">Sin visitas.</p>'}</section>`; }).join('')}</div>`;
    window.CMSK.shell({
      id: 'MX-SCR-615', skeleton: 'table', title: 'Visitas',
      actions: `<div class="mx-seg vi-admin-views" role="group" aria-label="Vista"><a class="${vista === 'lista' ? 'active' : ''}" href="?vista=lista">Lista</a><a class="${vista === 'cal' ? 'active' : ''}" href="?vista=cal">Semana</a><a class="${vista === 'asesor' ? 'active' : ''}" href="?vista=asesor">Por asesor</a></div>` + K.btn('Exportar', { toast: 'Exportando visitas… (ejemplo)', write: 1 }),
      empty: { i: '📅', t: 'Sin visitas programadas', d: 'Las solicitudes de visita del sitio aparecerán aquí para que las asignes a un asesor.' },
      body: () => kp + (vista === 'lista' ? tbl() : vista === 'cal' ? wk() : byAs()),
      after: () => { K.mountTables(); K.mountTabs(); }
    });
    K.reg('viDet', { title: 'Visita', side: 1, body: '', actions: [{ l: 'Cerrar' }] });
    if (K.state() !== 'normal' && K.state() !== 'offline') return;
    $('#cms-main').addEventListener('click', e => {
      let b;
      if ((b = e.target.closest('[data-asg]'))) {
        const r = D.find(x => x.id === b.dataset.asg), p = pAt(r.pi);
        dlg({ title: r.a === 'Sin asignar' ? 'Asignar asesor' : 'Reasignar asesor', body: `<p class="muted">${r.id} · ${esc(p.titulo)}<br>${fdt(r)} h · ${MODO[r.modo]}</p>` + K.field('Asesor', `<select name="a">${ASES.map(a => `<option ${a === r.a ? 'selected' : ''}>${a}</option>`).join('')}</select>`, { hint: 'Se muestran asesores de la zona de la propiedad. Los de otra zona requieren aprobación.' }) + K.field('Nota para el asesor (opcional)', '<textarea rows="2" placeholder="Ej. Cliente prefiere recibir llamada antes de la visita."></textarea>'), actions: [{ l: 'Cancelar' }, { l: 'Asignar y notificar', cls: 'btn-primary', toast: 'Visita asignada · asesor y cliente notificados' }] }, m => { r.a = $('select[name=a]', m).value; if (r.e === 'Pendiente' && false) r.e = 'Confirmada'; MXP['MX-SCR-615'](); });
        return;
      }
      if ((b = e.target.closest('[data-det]'))) {
        const r = D.find(x => x.id === b.dataset.det), p = pAt(r.pi);
        K.modal({ title: 'Visita ' + r.id, side: 1, body: `<img class="vi-det-img" src="${foto(p, 0)}" alt="Foto de ${esc(p.titulo)}"><h3>${esc(p.titulo)}</h3><p class="muted">${esc(p.zona)} · ${price(p)}</p><dl class="mx-dl"><dt>Fecha y hora</dt><dd>${fdt(r)} h</dd><dt>Modalidad</dt><dd>${MODO[r.modo]}</dd><dt>Cliente</dt><dd>${esc(r.cl)} · contacto@ejemplo.com · +52 55 0000 0000</dd><dt>Asesor</dt><dd>${esc(r.a)}</dd><dt>Estado</dt><dd>${K.st(r.e)}</dd><dt>HubSpot</dt><dd>${K.badge('Sincronizado', 'ok')}</dd></dl><h3>Historial</h3><ol class="vi-tl"><li class="on"><b>Solicitud recibida</b><small>Formulario del sitio</small></li><li class="${r.a !== 'Sin asignar' ? 'on' : ''}"><b>Asesor asignado</b><small>${r.a !== 'Sin asignar' ? esc(r.a) : 'Pendiente'}</small></li><li class="${r.e === 'Confirmada' || r.e === 'Completada' ? 'on' : ''}"><b>Confirmada con el cliente</b><small>${r.e === 'Pendiente' ? 'Pendiente' : 'Listo'}</small></li></ol>`, actions: [{ l: 'Cerrar' }, { l: 'Abrir agenda del asesor', cls: 'btn-primary', go: 'MX-SCR-502' }] });
      }
    });
  };
  function resultados() {
    const filtros = new URLSearchParams(Q().get('origen') || '');
    filtros.set('catalogo-dev', '1');
    return filtros.toString();
  }
  for (const numero of ['112','113','114']) {
    const pantalla = 'MX-SCR-' + numero, pintar = MXP[pantalla];
    MXP[pantalla] = async () => {
      if (!catalogo()) return pintar();
      const codigo = Q().get('id') || '';
      const estado = titulo => frame('vi-' + numero, `<div class="vi-wrap"><h1>${titulo}</h1><a class="vi-back" href="MX-SCR-103.html?${esc(resultados())}">Volver a resultados</a></div>`);
      if (!/^[A-Z0-9-]{3,20}$/.test(codigo)) return estado('Propiedad no encontrada');
      frame('vi-' + numero, skel('c'));
      try {
        const r = await fetch('http://127.0.0.1:3001/api/propiedades/' + codigo);
        if (r.status === 404) return estado('Propiedad no encontrada');
        if (!r.ok) throw Error();
        const {propiedad:p} = await r.json();
        if (p.codigo !== codigo) throw Error();
        seleccion = {...p, id:codigo, tipo:p.operacion, tipoInmueble:p.tipo_inmueble,
          zona:p.zona || 'Zona no disponible', m2:p.m2_construidos,
          imagen:p.fotos?.length ? 'http://127.0.0.1:3001/api/medios/' + encodeURIComponent(p.fotos[0].id) : ''};
      } catch { return estado('No fue posible cargar la propiedad'); }
      pintar();
      $$('.vi-conc, .vi-bul, .vi-fine, .vi-chk:has([name=news]), .vi-f:has(#vi-a), .vi-f:has(#vi-p), .vi-f:has([role=radiogroup])').forEach(el => el.remove());
    };
  }
})();

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar

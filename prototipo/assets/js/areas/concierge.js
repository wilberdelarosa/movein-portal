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
    if (typeof window.money === 'function') return window.money(p) + (p.tipo === 'renta' ? ' / mes' : ''); // r2: moneda por listing
    const m = p.moneda || 'MXN';
    const s = m === 'USD' ? 'US$' + num(p.precio, 'en-US') : m === 'DOP' ? 'RD$' + num(p.precio, 'es-DO') : '$' + num(p.precio, 'es-MX') + ' MXN';
    return s + (p.tipo === 'renta' ? ' / mes' : '');
  };
  const PV = () => propById('MI-DO-051');          // villa Punta Cana (USD)
  const PA = () => propById('MI-DO-049');          // casa de golf Punta Cana (USD)
  const PM = () => P().find(p => p.pais === 'MX' && p.tipo === 'renta') || propById('MI-MX-001');
  const PS = () => P().find(p => p.pais === 'MX' && p.tipo === 'venta') || PM();
  const initials = n => n.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const avatar = (c, size = 'md') => c.team
    ? `<span class="cn-av ${size} team" aria-hidden="true"><img src="../assets/logo/MOVE-IN-redondeado-blanco.svg" alt=""></span>`
    : `<span class="cn-av ${size} ${c.cli ? 'cli' : ''}" aria-hidden="true">${initials(c.n.replace('Cliente ', 'C '))}${c.on || c.staff ? '<i class="cn-vb">' + ic('check', 8) + '</i>' : ''}</span>`;
  /* ---------- 505 · Perfil público del asesor ---------- */
  const PF = { n: 'Property Concierge', h: 'Property Concierge · Cap Cana y Punta Cana', b: 'Te acompaño desde la búsqueda hasta la entrega de llaves. Me especializo en propiedades de lujo frente al mar y en campos de golf; respondo en menos de 2 horas en horario hábil.', z: 'Cap Cana, Punta Cana, Vista Cana', i: 'ES · EN' };
  const rev = [['Comprador · Ciudad de México', 'Mi Concierge entendió lo que buscábamos desde el primer día. Nos acompañó en cada visita y en la firma.', 5], ['Inversionista · Texas', 'Muy clara con los números de rendimiento por renta vacacional. Respuestas siempre rápidas.', 5], ['Arrendatario · Punta Cana', 'Encontró un departamento cerca de la marina en una semana. Excelente trato.', 4]];
  const stars = n => `<span class="cn-stars" role="img" aria-label="${n} de 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}">${ic('star', 14)}</i>`).join('')}</span>`;
  const pubView = () => {
    const ps = [PV(), PA(), PS()];
    return `<div class="cn-pub"><div class="cn-pubm"><section class="cn-card cn-hero"><div class="cn-cover" aria-hidden="true"></div><div class="cn-hero-b">${avatar({ n: PF.n, on: 1 }, 'xl')}<div><h2 data-pv="n">${esc(PF.n)}</h2><p class="cn-muted" data-pv="h">${esc(PF.h)}</p><p class="cn-rate">${ic('star', 14)} <b>4.9</b> <span class="cn-muted">(128 reseñas)</span></p><p class="cn-badges">${K.badge('Verificado', 'ok')} ${K.badge('Idiomas: <span data-pv="i">' + PF.i + '</span>', 'info')} ${K.badge('MOVE IN Select')}</p></div></div><div class="cn-stats"><div><b>214</b><span>visitas acompañadas</span></div><div><b>&lt; 2 h</b><span>tiempo de respuesta</span></div><div><b>38</b><span>operaciones cerradas</span></div><div><b>6 años</b><span>de experiencia</span></div></div></section>
    <section class="cn-card cn-blk"><h3>Sobre mí</h3><p data-pv="b">${esc(PF.b)}</p><h4>Zonas que atiendo</h4><p class="cn-chips" data-pv="zc">${PF.z.split(',').map(z => `<span>${esc(z.trim())}</span>`).join('')}</p></section>
    <section class="cn-card cn-blk"><div class="cn-bh"><h3>Propiedades que atiendo</h3><a class="cn-more" href="MX-SCR-103.html">Ver todas ${ic('chev', 14)}</a></div><div class="cn-pg">${ps.map(p => `<a class="cn-pcard" href="MX-SCR-107.html?id=${p.id}"><img src="${foto(p)}" alt="Foto de ${esc(p.tipoInmueble.toLowerCase())} en ${esc(p.zona)}" loading="lazy"><b>${esc(p.titulo)}</b><span class="cn-muted">${esc(p.zona)}</span><span class="cn-price">${mny(p)}</span></a>`).join('')}</div></section>
    <section class="cn-card cn-blk"><h3>Reseñas de clientes</h3><div class="cn-rv">${rev.map(r => `<figure><div>${stars(r[2])}</div><blockquote>“${r[1]}”</blockquote><figcaption class="cn-muted">${r[0]}</figcaption></figure>`).join('')}</div></section></div>
    <aside class="cn-card cn-contact"><h3>Contacta a ${esc(PF.n.split(' ')[0])}</h3><p class="cn-muted cn-sm">Responde en menos de 2 horas en horario hábil.</p><a class="cn-cta pri" href="MX-SCR-112.html">${ic('chat', 18)} Solicitar información</a><a class="cn-cta" href="MX-SCR-113.html">${ic('cal', 18)} Agendar visita</a><ul class="cn-hr"><li>${ic('clock', 18)}<span>Lunes a Viernes<small>9:00 AM - 6:00 PM</small></span></li><li><i></i><span>Sábado<small>10:00 AM - 2:00 PM</small></span></li></ul></aside></div>`;
  };
  const editView = () => `<form class="cn-ed" data-cn-pf novalidate><section class="cn-card cn-blk"><h3>Editar perfil público</h3><p class="cn-muted cn-sm">Los cambios se ven en la vista previa de la derecha antes de guardar.</p>
    ${K.field('Nombre público', K.input('n', PF.n, { req: 1 }), { req: 1 })}${K.field('Título profesional', K.input('h', PF.h, { req: 1 }), { req: 1 })}${K.field('Presentación', `<textarea name="b" rows="5" data-req data-min="30">${esc(PF.b)}</textarea>`, { req: 1, hint: 'Mínimo 30 caracteres. Aparece en las fichas de propiedad.' })}${K.field('Zonas (separadas por coma)', K.input('z', PF.z))}${K.field('Idiomas', K.select('i', ['ES · EN', 'ES', 'EN']))}
    <label class="cn-chk"><input type="checkbox" checked> Mostrar mi perfil en las fichas de propiedad</label><label class="cn-chk"><input type="checkbox" checked> Permitir contacto por WhatsApp</label>
    <div class="cn-fa"><button class="btn btn-primary" data-write>Guardar perfil</button><button type="button" class="btn btn-outline" data-cn2="tabpub">Cancelar</button></div></section>
    <aside class="cn-card cn-blk cn-prevc" aria-label="Vista previa"><h3>Vista previa en la ficha</h3><div class="cn-mini">${avatar({ n: PF.n, on: 1 }, 'md')}<div><b data-pv="n">${esc(PF.n)}</b><small class="cn-muted" data-pv="h">${esc(PF.h)}</small><span class="cn-rate">${ic('star', 13)} <b>4.9</b> <span class="cn-muted">(128)</span></span></div></div><p class="cn-sm" data-pv="b">${esc(PF.b)}</p><span class="cn-cta pri" aria-hidden="true">Solicitar información</span></aside></form>`;
  MXP['MX-SCR-505'] = () => {
    K.shell('agent', {
      skeleton: 'detail', title: 'Perfil público', actions: K.btn('Ver como cliente', { go: 'MX-SCR-107', toast: '' }) + K.btn('Copiar enlace', { toast: 'Enlace del perfil copiado' }),
      empty: { i: '👤', t: 'Aún no tienes perfil público', d: 'Completa tu presentación para aparecer en las fichas de propiedad.', cta: K.btn('Crear perfil', { cls: 'btn-primary', toast: 'Perfil creado' }) },
      body: () => K.tabs('cnp', [{ k: 'pub', l: 'Vista pública', html: pubView() }, { k: 'ed', l: 'Editar perfil', html: editView() }])
    });
  };
  document.addEventListener('input', e => {
    const f = e.target.closest('[data-cn-pf]'); if (!f) return; const n = e.target.name; if (!n) return; const v = e.target.value;
    PF[n] = v;
    if (n === 'z') $$('[data-pv="zc"]').forEach(x => { x.innerHTML = v.split(',').filter(t => t.trim()).map(t => `<span>${esc(t.trim())}</span>`).join(''); });
    else $$(`[data-pv="${n}"]`).forEach(x => { x.textContent = v; });
  });
  document.addEventListener('change', e => { if (e.target.closest('[data-cn-pf]') && e.target.name === 'i') $$('[data-pv="i"]').forEach(x => { x.textContent = e.target.value; }); });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-cn-pf]'); if (!f) return; e.preventDefault();
    if (f.closest('.mx-offline')) return toast('Sin conexión · cambios en cola');
    if (K.validate(f)) toast('Perfil actualizado · ya se ve en las fichas de propiedad');
  });
  document.addEventListener('click', e => { if (e.target.closest('[data-cn2="tabpub"]')) { const b = $('[data-tab="pub"]'); if (b) b.click(); } });

})();
;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar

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
    out.title = document.title;
    const s = document.createElement('script'); s.type = 'application/json'; s.id = 'esquema-data'; s.textContent = JSON.stringify(out);
    document.body.append(s);
  };
  window.addEventListener('load', () => setTimeout(run, 1500));
})();

;(function(){window.MXP=window.__MXP_REAL;})(); // compuerta ronda F: no borrar

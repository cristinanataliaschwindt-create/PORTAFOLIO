/* Utilidades compartidas. Todo cuelga de window.PF para funcionar
   también abriendo index.html directamente (file://), sin servidor. */
window.PF = window.PF || {};

(function (PF) {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  PF.reduced = () => motionQuery.matches;

  /* Espera con duración acortada si el sistema pide movimiento reducido. */
  PF.wait = (ms) => new Promise((r) => setTimeout(r, PF.reduced() ? Math.min(ms, 40) : ms));

  /* Crea elementos de forma segura (textContent, nunca innerHTML con datos). */
  PF.h = function (tag, attrs, ...children) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style' && typeof v === 'object') {
        Object.entries(v).forEach(([p, val]) => el.style.setProperty(p.startsWith('--') ? p : p.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()), val));
      }
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    children.flat().forEach((c) => {
      if (c == null || c === false || c === '') return;
      el.append(c.nodeType ? c : document.createTextNode(String(c)));
    });
    return el;
  };

  PF.list = (v) => (Array.isArray(v) ? v.filter(Boolean) : v ? [v] : []);

  PF.data = (key) => {
    const all = window.PORTFOLIO_DATA || {};
    return PF.list(all[key]).filter((item) => typeof item === 'object');
  };

  /* Acepta links como strings, {label,url} o un único objeto. */
  PF.links = (item) => {
    const raw = PF.list(item.links).concat(PF.list(item.link));
    return raw
      .map((l) => (typeof l === 'string' ? { label: 'Abrir enlace', url: l } : l))
      .filter((l) => l && /^(https?:|mailto:|\.?\/|assets\/)/i.test(String(l.url || '')))
      .map((l) => ({ label: l.label || 'Abrir enlace', url: l.url }));
  };

  /* Imagen con carga diferida y estado de error visible (no rompe el diseño). */
  PF.img = (src, alt, cls) => {
    const img = PF.h('img', { src, alt: alt || '', class: cls, loading: 'lazy', decoding: 'async' });
    img.addEventListener('error', () => {
      img.classList.add('is-missing');
      img.removeAttribute('src');
    }, { once: true });
    return img;
  };

  /* Pseudoaleatorio determinístico: misma composición en cada visita. */
  PF.seeded = (n) => {
    const x = Math.sin((n + 1) * 9301.7 + 49297.3) * 233280;
    return x - Math.floor(x);
  };

  /* Mueve el foco solo si se navega con teclado (evita contornos al usar mouse). */
  let keyboard = false;
  addEventListener('keydown', (e) => { if (e.key === 'Tab' || e.key.startsWith('Arrow') || e.key === 'Enter') keyboard = true; }, true);
  addEventListener('pointerdown', () => { keyboard = false; }, true);
  PF.focus = (el) => { if (el && keyboard) el.focus({ preventScroll: true }); };

  PF.pad = (n) => String(n).padStart(2, '0');

  /* Lista de chips/etiquetas reutilizable. */
  PF.chips = (items, cls) => {
    const arr = PF.list(items);
    if (!arr.length) return null;
    return PF.h('ul', { class: cls }, arr.map((t) => PF.h('li', { text: t })));
  };

  PF.linkList = (item, cls) => {
    const links = PF.links(item);
    if (!links.length) return null;
    return PF.h('div', { class: cls }, links.map((l) =>
      PF.h('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, l.label, PF.h('span', { 'aria-hidden': 'true', text: ' ↗' }))
    ));
  };
})(window.PF);

/* Ventana de detalle compartida (<dialog> nativo: foco atrapado y Esc incluidos).
   Se abre "creciendo" desde el elemento que se tocó. */
(function (PF) {
  let dialog, panel, body, lastTrigger = null;

  /* Galería: imagen grande + miniaturas + flechas */
  PF.gallery = function (images, alt) {
    const list = PF.list(images);
    if (!list.length) return null;
    let i = 0;
    const main = PF.img(list[0], `${alt} — imagen 1 de ${list.length}`, 'gal-main');
    const caption = PF.h('span', { class: 'gal-count', 'aria-live': 'polite', text: list.length > 1 ? `1 / ${list.length}` : '' });
    const thumbs = PF.h('div', { class: 'gal-thumbs' });
    const show = (n) => {
      i = (n + list.length) % list.length;
      main.classList.remove('is-missing');
      main.src = list[i];
      main.alt = `${alt} — imagen ${i + 1} de ${list.length}`;
      caption.textContent = `${i + 1} / ${list.length}`;
      thumbs.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', k === i));
    };
    if (list.length > 1) {
      list.forEach((src, k) => thumbs.append(PF.h('button', {
        class: 'gal-thumb', type: 'button', 'aria-label': `Ver imagen ${k + 1}`, 'aria-current': k === 0, onclick: () => show(k)
      }, PF.img(src, ''))));
    }
    const nav = list.length > 1 ? [
      PF.h('button', { class: 'gal-arrow gal-arrow--prev', type: 'button', 'aria-label': 'Imagen anterior', onclick: () => show(i - 1) }, '‹'),
      PF.h('button', { class: 'gal-arrow gal-arrow--next', type: 'button', 'aria-label': 'Imagen siguiente', onclick: () => show(i + 1) }, '›')
    ] : [];
    const stage = PF.h('div', { class: 'gal-stage' }, main, ...nav, caption);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
    });
    return PF.h('div', { class: 'gallery' }, stage, list.length > 1 ? thumbs : null);
  };

  /* Sección con título dentro del detalle (se omite si no hay contenido). */
  PF.section = (title, content, cls) => {
    if (!content || (Array.isArray(content) && !content.length)) return null;
    const node = typeof content === 'string' ? PF.h('p', { text: content }) : content;
    return PF.h('section', { class: `detail-sec ${cls || ''}` }, PF.h('h3', { text: title }), node);
  };

  PF.openDetail = function ({ theme, trigger, content }) {
    lastTrigger = trigger || document.activeElement;
    dialog.className = `detail detail--${theme}`;
    body.replaceChildren(content);
    body.scrollTop = 0;
    dialog.showModal();
    document.body.classList.add('is-modal');
    /* Animación FLIP desde el objeto tocado */
    if (trigger && !PF.reduced()) {
      const from = trigger.getBoundingClientRect();
      const to = panel.getBoundingClientRect();
      const sx = from.width / to.width, sy = from.height / to.height;
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      panel.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: .3, borderRadius: '2px' },
        { transform: 'none', opacity: 1 }
      ], { duration: 560, easing: 'cubic-bezier(.16,.84,.24,1)' });
    }
    const t = body.querySelector('h2');
    if (t) { t.id = 'detail-title'; }
    dialog.querySelector('.detail-close').focus();
  };

  async function close() {
    if (!dialog.open) return;
    if (!PF.reduced()) {
      await panel.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(2rem) scale(.96)' }],
        { duration: 220, easing: 'ease-in' }).finished;
    }
    dialog.close();
  }

  PF.closeDetail = close;

  function init() {
    dialog = document.getElementById('detail');
    panel = dialog.querySelector('.detail-panel');
    body = dialog.querySelector('.detail-body');
    dialog.querySelector('.detail-close').addEventListener('click', close);
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('is-modal');
      if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus({ preventScroll: true });
    });
  }

  PF.detail = { init };
})(window.PF);

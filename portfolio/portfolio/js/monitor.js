/* Visor de proyectos dentro del monitor CRT (carrusel). Datos: PORTFOLIO_DATA.technology */
(function (PF) {
  let view, track, counter, prevBtn, nextBtn, items = [], index = 0;

  function slide(p, i) {
    const title = p.title || p.name || 'Proyecto';
    const media = p.image
      ? PF.h('figure', { class: 'mv-media' }, PF.img(p.image, `Captura de ${title}`))
      : PF.h('figure', { class: 'mv-media mv-media--none', 'aria-hidden': 'true' }, PF.h('span', { text: '[ sin imagen ]' }));
    return PF.h('article', { class: 'mv-slide', 'aria-roledescription': 'proyecto', 'aria-label': `${i + 1} de ${items.length}: ${title}` },
      media,
      PF.h('div', { class: 'mv-info' },
        PF.h('p', { class: 'mv-path', text: `> PROYECTO_${PF.pad(i + 1)}${p.year ? ' · ' + p.year : ''}` }),
        PF.h('h3', { class: 'mv-title', text: title }),
        p.description ? PF.h('p', { class: 'mv-desc', text: p.description }) : null,
        PF.chips(p.technologies || p.tech, 'mv-tech'),
        PF.linkList(p, 'mv-links')
      ));
  }

  function emptyState() {
    return PF.h('div', { class: 'mv-empty' },
      PF.h('p', { text: '> BUSCANDO PROYECTOS...' }),
      PF.h('p', { text: '> 0 ARCHIVOS ENCONTRADOS' }),
      PF.h('p', { class: 'mv-empty-note', text: 'Los proyectos de Tecnología e IA aparecerán en esta pantalla muy pronto.' }),
      PF.h('p', {}, '> ', PF.h('i', { class: 'pc-caret' })));
  }

  function build(onExit) {
    items = PF.data('technology');
    track = PF.h('div', { class: 'mv-track' }, items.map(slide));
    counter = PF.h('span', { class: 'mv-counter', 'aria-live': 'polite' });
    prevBtn = PF.h('button', { class: 'mv-key', 'aria-label': 'Proyecto anterior', onclick: () => go(index - 1) }, '◀');
    nextBtn = PF.h('button', { class: 'mv-key', 'aria-label': 'Proyecto siguiente', onclick: () => go(index + 1) }, '▶');
    const multi = items.length > 1;
    view = PF.h('div', { class: 'monitor-view', hidden: true, role: 'region', 'aria-label': 'Visor de proyectos de Tecnología e IA' },
      PF.h('div', { class: 'mv-frame' },
        PF.h('div', { class: 'mv-screen' },
          PF.h('div', { class: 'mv-bar' }, PF.h('span', { text: 'C:\\PORTFOLIO\\TECNOLOGIA-IA>' }), counter),
          PF.h('div', { class: 'mv-viewport' }, items.length ? track : emptyState()),
          PF.h('div', { class: 'mv-glass', 'aria-hidden': 'true' })),
        PF.h('div', { class: 'mv-controls' },
          PF.h('div', { class: 'mv-brand', 'aria-hidden': 'true' }, PF.h('span'), PF.h('span'), PF.h('span'), PF.h('span')),
          multi ? prevBtn : null,
          multi ? nextBtn : null,
          PF.h('button', { class: 'mv-power', 'aria-label': 'Apagar la pantalla y volver', onclick: onExit },
            PF.h('span', { 'aria-hidden': 'true', text: '⏻' }), PF.h('span', { class: 'mv-power-label', text: 'Salir' })))));
    let sx = null; /* deslizar con el dedo */
    view.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    view.addEventListener('touchend', (e) => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      sx = null;
    });
    update();
    return view;
  }

  function update() {
    if (!items.length) { counter.textContent = '[0/0]'; return; }
    track.style.transform = `translateX(${-index * 100}%)`;
    track.querySelectorAll('.mv-slide').forEach((s, i) => {
      s.toggleAttribute('inert', i !== index);
      s.setAttribute('aria-hidden', i !== index);
    });
    counter.textContent = `[${PF.pad(index + 1)}/${PF.pad(items.length)}]`;
  }

  function go(i) {
    if (items.length < 2) return;
    index = (i + items.length) % items.length;
    view.classList.remove('is-flicker');
    void view.offsetWidth;
    view.classList.add('is-flicker');
    update();
  }

  function open() {
    view.hidden = false;
    requestAnimationFrame(() => view.classList.add('is-on'));
    PF.focus((nextBtn.isConnected ? nextBtn : view.querySelector('.mv-power')));
  }

  function close(instant) {
    view.classList.remove('is-on');
    if (instant) { view.hidden = true; return; }
    setTimeout(() => { if (!view.classList.contains('is-on')) view.hidden = true; }, 300);
  }

  function onKey(e) {
    if (e.key === 'ArrowRight') { go(index + 1); return true; }
    if (e.key === 'ArrowLeft') { go(index - 1); return true; }
    return false;
  }

  PF.monitor = { build, open, close, onKey };
})(window.PF);

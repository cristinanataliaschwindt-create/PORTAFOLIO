/* Mundo 2 · Diseño y Arte — pizarra de corcho con fotografías.
   Datos: PORTFOLIO_DATA.design */
(function (PF) {
  const SIZES = ['l', 'm', 's', 'm', 'l', 's', 'm'];
  const PINS = ['#d7263d', '#f6c90e', '#1f6fd1', '#2fa84f', '#f08a24'];

  function fastener(i) {
    const r = PF.seeded(i + 40);
    if (r < 0.5) return PF.h('span', { class: 'pin', style: { '--pin': PINS[i % PINS.length] }, 'aria-hidden': 'true' });
    return PF.h('span', { class: `tape-strip ${r > 0.8 ? 'tape-strip--corners' : ''}`, 'aria-hidden': 'true' });
  }

  function photo(p, i) {
    const title = p.title || p.name || 'Trabajo';
    const r1 = PF.seeded(i), r2 = PF.seeded(i + 7);
    const btn = PF.h('button', {
      class: `photo photo--${SIZES[i % SIZES.length]}`,
      'aria-label': `Ver ${title}${p.year ? ', ' + p.year : ''}`,
      style: { '--rot': `${(r1 - 0.5) * 11}deg`, '--shift': `${(r2 - 0.5) * 3}rem`, '--i': i }
    },
    fastener(i),
    PF.h('span', { class: 'photo-img' }, p.cover || PF.list(p.images)[0]
      ? PF.img(p.cover || PF.list(p.images)[0], '')
      : PF.h('span', { class: 'photo-blank' })),
    PF.h('span', { class: 'photo-caption', text: title }));
    btn.addEventListener('click', () => openDetail(p, btn));
    return PF.h('li', {}, btn);
  }

  function openDetail(p, trigger) {
    const title = p.title || p.name || 'Trabajo';
    const imgs = [p.cover].concat(PF.list(p.images)).filter(Boolean);
    const content = PF.h('article', { class: 'dd' },
      PF.gallery([...new Set(imgs)], title),
      PF.h('div', { class: 'dd-info' },
        p.year ? PF.h('p', { class: 'dd-year', text: p.year }) : null,
        PF.h('h2', { class: 'dd-title', text: title }),
        p.description ? PF.h('p', { class: 'dd-desc', text: p.description }) : null,
        PF.section('Técnicas, herramientas y materiales', PF.chips(p.techniques || p.tools || p.materials, 'dd-chips')),
        PF.linkList(p, 'dd-links')));
    PF.openDetail({ theme: 'design', trigger, content });
  }

  function emptyState() {
    return PF.h('div', { class: 'board-empty' },
      PF.h('div', { class: 'note' },
        PF.h('span', { class: 'pin', style: { '--pin': '#d7263d' }, 'aria-hidden': 'true' }),
        PF.h('p', { text: 'El tablero está listo para recibir los primeros trabajos.' }),
        PF.h('p', { class: 'note-sign', text: '— próximamente' })),
      PF.h('span', { class: 'ghost-frame', 'aria-hidden': 'true' }),
      PF.h('span', { class: 'ghost-frame ghost-frame--2', 'aria-hidden': 'true' }),
      PF.h('span', { class: 'loose-pin', style: { '--pin': '#1f6fd1' }, 'aria-hidden': 'true' }),
      PF.h('span', { class: 'loose-pin loose-pin--2', style: { '--pin': '#f6c90e' }, 'aria-hidden': 'true' }));
  }

  function init() {
    const world = document.getElementById('world-design');
    const items = PF.data('design');
    const board = PF.h('div', { class: 'board' },
      PF.h('h2', { class: 'board-title' }, PF.h('span', { text: 'Diseño' }), ' ', PF.h('span', { class: 'board-title-y', text: 'y Arte' })),
      items.length
        ? PF.h('ul', { class: 'board-items', 'aria-label': 'Trabajos de diseño y arte' }, items.map(photo))
        : emptyState());
    world.append(
      PF.h('div', { class: 'studio-wall', 'aria-hidden': 'true' }),
      PF.h('div', { class: 'board-frame' }, board),
      PF.h('div', { class: 'board-ledge', 'aria-hidden': 'true' },
        PF.h('span', { class: 'chalk' }), PF.h('span', { class: 'pencil' }), PF.h('span', { class: 'jar' })));
    PF.register('design', {
      enter: () => PF.focus(world.querySelector('.photo'))
    });
  }

  PF.design = { init };
})(window.PF);

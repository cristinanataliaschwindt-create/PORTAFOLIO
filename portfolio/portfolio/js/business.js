/* Mundo 3 · Negocio y E-commerce — tienda: exterior → interior con mostrador.
   Datos: PORTFOLIO_DATA.business */
(function (PF) {
  const SHAPES = ['box', 'bag', 'jar', 'bottle'];
  const COLORS = ['#2f5597', '#d9a521', '#4a74b8', '#2fa84f', '#7b3fa0', '#c9703a'];
  const PER_SHELF = 4;
  let world, ext, int, front, inside = false, busy = false;

  function product(b, i) {
    const name = b.name || b.title || 'Negocio';
    const d = b.display || {};
    const shape = SHAPES.includes(d.shape) ? d.shape : SHAPES[i % SHAPES.length];
    const thumb = PF.list(b.images)[0] || b.cover;
    const btn = PF.h('button', {
      class: `product product--${shape}`,
      style: { '--c': d.color || COLORS[i % COLORS.length], '--i': i },
      'aria-label': `Ver ${name}`
    },
    PF.h('span', { class: 'product-body' },
      PF.h('span', { class: 'product-label' }, thumb ? PF.img(thumb, '') : PF.h('span', { class: 'product-mono', text: name.trim()[0] || '★' }))),
    PF.h('span', { class: 'product-tag', text: name }));
    btn.addEventListener('click', () => openDetail(b, btn));
    return btn;
  }

  function openDetail(b, trigger) {
    const name = b.name || b.title || 'Negocio';
    const content = PF.h('article', { class: 'bd' },
      PF.h('header', { class: 'bd-head' },
        PF.h('p', { class: 'bd-kicker', text: 'Negocio y E-commerce' }),
        PF.h('h2', { class: 'bd-title', text: name }),
        b.description ? PF.h('p', { class: 'bd-desc', text: b.description }) : null),
      PF.gallery(PF.list(b.images), name),
      PF.h('div', { class: 'bd-grid' },
        PF.section('Productos o servicios', PF.chips(b.products || b.services, 'bd-list')),
        PF.section('Identidad visual y concepto', b.identity || b.concept),
        PF.section('Herramientas y plataformas', PF.chips(b.tools || b.platforms, 'bd-chips')),
        PF.section('Resultados', b.results, 'bd-results')),
      PF.linkList(b, 'bd-links'));
    PF.openDetail({ theme: 'business', trigger, content });
  }

  function buildInterior(items) {
    const shelves = [];
    const n = Math.max(2, Math.ceil(items.length / PER_SHELF));
    for (let s = 0; s < n; s++) {
      const slice = items.slice(s * PER_SHELF, (s + 1) * PER_SHELF);
      shelves.push(PF.h('div', { class: 'shelf' }, slice.map((b, k) => product(b, s * PER_SHELF + k))));
    }
    const empty = !items.length;
    return PF.h('div', { class: 'shop-int', hidden: true },
      PF.h('div', { class: 'int-wall', 'aria-hidden': 'true' }),
      PF.h('div', { class: 'int-lamps', 'aria-hidden': 'true' }, PF.h('span'), PF.h('span'), PF.h('span')),
      PF.h('div', { class: 'int-shelves', role: empty ? null : 'list', 'aria-label': empty ? null : 'Negocios en exhibición' }, shelves),
      PF.h('div', { class: 'counter' },
        PF.h('div', { class: 'counter-top' }),
        PF.h('div', { class: 'counter-front' }, PF.h('h2', { class: 'counter-logo' },
          PF.h('span', { text: 'Negocio' }), PF.h('small', { text: '& E-commerce' }))),
        PF.h('div', { class: 'register', 'aria-hidden': 'true' }, PF.h('span', { class: 'register-screen', text: empty ? 'PRONTO' : `${PF.pad(items.length)} ITEMS` })),
        PF.h('div', { class: 'bell', 'aria-hidden': 'true' }),
        empty ? PF.h('p', { class: 'counter-sign' }, 'Vidriera en preparación', PF.h('small', { text: 'Pronto, nuevos negocios en exhibición' })) : null),
      PF.h('button', { class: 'int-exit', onclick: exit }, PF.h('span', { 'aria-hidden': 'true', text: '←' }), ' Salir de la tienda'));
  }

  function build() {
    world = document.getElementById('world-business');
    const items = PF.data('business');
    front = PF.h('button', { class: 'shop-front', 'aria-label': 'Entrar a la tienda de Negocio y E-commerce', onclick: enter },
      PF.h('img', { src: 'assets/cover/shop.webp', alt: '' }));
    ext = PF.h('div', { class: 'shop-ext' },
      PF.h('div', { class: 'ext-backdrop', 'aria-hidden': 'true' }),
      PF.h('h2', { class: 'ext-sign' }, PF.h('span', { text: 'Negocio' }), PF.h('em', { text: '& E-commerce' })),
      front,
      PF.h('p', { class: 'scene-hint' },
        PF.h('span', { class: 'hint-mouse', text: 'Hacé clic en la tienda para entrar' }),
        PF.h('span', { class: 'hint-touch', text: 'Tocá la tienda para entrar' })));
    int = buildInterior(items);
    world.append(PF.h('div', { class: 'shop-curtain', 'aria-hidden': 'true' }), ext, int);
  }

  async function enter() {
    if (busy || inside) return;
    busy = true;
    world.classList.add('is-walking-in');
    await PF.wait(1100);
    ext.hidden = true;
    int.hidden = false;
    world.classList.remove('is-walking-in');
    world.classList.add('is-inside');
    inside = true;
    busy = false;
    PF.focus(int.querySelector('.product') || int.querySelector('.int-exit'));
  }

  async function exit() {
    if (busy || !inside) return;
    busy = true;
    world.classList.add('is-walking-out');
    await PF.wait(450);
    reset();
    PF.focus(front);
  }

  function reset() {
    world.classList.remove('is-inside', 'is-walking-in', 'is-walking-out');
    ext.hidden = false;
    int.hidden = true;
    inside = false;
    busy = false;
  }

  function init() {
    build();
    PF.register('business', {
      beforeEnter: reset,
      enter: () => PF.focus(front),
      leave: reset,
      onKey: (e) => { if (e.key === 'Escape' && inside) { exit(); return true; } return false; }
    });
  }

  PF.business = { init };
})(window.PF);

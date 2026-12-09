/* Escena 2 · Los tres caminos con sus objetos representativos */
(function (PF) {
  const PATHS = [
    { key: 'tech', world: 'tech', cls: 'tech', label: ['TECNOLOGÍA', 'E IA'], name: 'Tecnología e IA' },
    { key: 'design', world: 'design', cls: 'design', label: ['Diseño', 'y Arte'], name: 'Diseño y Arte' },
    { key: 'biz', world: 'business', cls: 'biz', label: ['Negocio', '& E-commerce'], name: 'Negocio y E-commerce' }
  ];

  function objectArt(key) {
    if (key === 'tech') return PF.art.pc();
    if (key === 'design') return PF.art.palette();
    return '<img src="assets/cover/shop.webp" alt="">';
  }

  async function choose(btn, world) {
    if (btn.classList.contains('is-chosen')) return;
    btn.classList.add('is-chosen');
    await PF.wait(450);
    PF.go(world, { from: 'paths' });
  }

  function init() {
    const wrap = document.getElementById('paths-objects');
    const scene = document.getElementById('scene-paths');
    PATHS.forEach((p) => {
      const body = PF.h('span', { class: 'obj-body' });
      body.innerHTML = objectArt(p.key);
      const btn = PF.h('button', {
        class: `path-obj path-obj--${p.cls}`,
        'aria-label': `Entrar a ${p.name}`,
        onclick: () => choose(btn, p.world)
      }, body);
      wrap.append(btn);
      const label = PF.h('p', {
        class: `path-label path-label--${p.cls}`,
        'aria-hidden': 'true',
        onclick: () => choose(btn, p.world)
      }, p.label[0], PF.h('br'), p.label[1]);
      scene.append(label);
    });

    PF.register('paths', {
      beforeEnter: () => wrap.querySelectorAll('.is-chosen').forEach((b) => b.classList.remove('is-chosen')),
      enter: () => PF.focus(wrap.querySelector('button'))
    });
  }

  PF.paths = { init };
})(window.PF);

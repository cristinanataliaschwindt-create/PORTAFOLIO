/* Escena 1 · La puerta.
   Las capas fueron recortadas de la portada original (assets/cover/):
   fondo limpio + hoja de la puerta + cada letra y adorno por separado.
   Coordenadas en píxeles del lienzo original 1920×1080. */
(function (PF) {
  const W = 1920, H = 1080;
  const LETTERS = {
    mi: [93, 65, 262, 202], P: [46, 358, 299, 346], o1: [345, 478, 154, 239],
    r: [497, 478, 177, 229], t: [701, 490, 130, 204], a: [859, 548, 177, 146],
    f: [1048, 432, 190, 286], o2: [1214, 514, 180, 202], l: [1395, 483, 142, 233],
    i: [1539, 508, 123, 208], o3: [1662, 518, 212, 197],
    name1: [83, 946, 601, 86], name2: [1284, 947, 324, 87]
  };
  const DECOR = {
    smear: { box: [1, 155, 654, 563], to: ['-40%', '-30%', '-12deg'] },
    brushes: { box: [1436, 1, 483, 427], to: ['45%', '-60%', '10deg'] },
    scissors: { box: [1360, 601, 499, 349], to: ['50%', '60%', '35deg'] }
  };
  const DOOR = [786, 152, 347, 829];

  const pos = ([x, y, w, h]) => ({
    left: (x / W) * 100 + '%', top: (y / H) * 100 + '%',
    width: (w / W) * 100 + '%', height: (h / H) * 100 + '%'
  });
  const src = (name) => `assets/cover/${name}.webp`;

  let scene, busy = false;

  function build() {
    const zoom = document.getElementById('cover-zoom');
    zoom.append(PF.h('img', { class: 'cover-bg', src: src('cover-bg'), alt: '' }));

    zoom.append(PF.h('div', { class: 'cover-piece door-portal', style: pos(DOOR) }));
    zoom.append(PF.h('div', { class: 'cover-piece door-hinge', style: pos(DOOR) },
      PF.h('div', { class: 'door-leaf' },
        PF.h('img', { class: 'door-face', src: src('door-leaf'), alt: '' }),
        PF.h('div', { class: 'door-back' }))));

    Object.entries(DECOR).forEach(([name, d]) => {
      const el = PF.h('div', { class: 'cover-piece cover-decor', style: pos(d.box) },
        PF.h('img', { src: src(name), alt: '' }));
      el.style.setProperty('--dx', d.to[0]);
      el.style.setProperty('--dy', d.to[1]);
      el.style.setProperty('--rot', d.to[2]);
      zoom.append(el);
    });

    Object.entries(LETTERS).forEach(([name, box], i) => {
      const isName = name.startsWith('name');
      const cx = box[0] + box[2] / 2;
      const dir = cx < W / 2 ? -1 : 1;
      const r = PF.seeded(i);
      const el = PF.h('div', { class: 'cover-piece cover-letter', style: pos(box) },
        PF.h('img', { src: src(name), alt: '' }));
      el.style.setProperty('--dx', `${dir * (40 + r * 90)}%`);
      el.style.setProperty('--dy', isName ? '160%' : `${-(90 + r * 140)}%`);
      el.style.setProperty('--rot', `${dir * (15 + r * 40)}deg`);
      el.style.setProperty('--d', `${(isName ? 0.15 : 0) + i * 0.035}s`);
      el.style.setProperty('--fd', `${-r * 5}s`);
      zoom.append(el);
    });
  }

  async function open() {
    if (busy || !scene.classList.contains('is-active')) return;
    busy = true;
    scene.classList.add('is-opening');
    await PF.wait(650);
    scene.classList.add('door-open');
    await PF.wait(1500);
    scene.classList.add('is-zooming');
    await PF.wait(650);
    PF.go('paths', { from: 'door' });
  }

  function reset() {
    busy = false;
    scene.classList.remove('is-opening', 'door-open', 'is-zooming');
  }

  function init() {
    scene = document.getElementById('scene-cover');
    build();
    document.getElementById('cover-hit').addEventListener('click', open);
    PF.register('cover', {
      beforeEnter: reset,
      enter: () => PF.focus(document.getElementById('cover-hit')),
      leave: reset
    });
  }

  PF.cover = { init, open };
})(window.PF);

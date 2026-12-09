/* Mundo 1 · Tecnología e IA — laboratorio retro con la computadora.
   Clic en la computadora → zoom hasta que el monitor llena la pantalla
   → se enciende el visor de proyectos (js/monitor.js). */
(function (PF) {
  let world, pcBtn, zoomed = false, busy = false;

  function build() {
    world = document.getElementById('world-tech');
    const room = PF.h('div', { class: 'tech-room' },
      PF.h('div', { class: 'tech-wall', 'aria-hidden': 'true' }),
      PF.h('h2', { class: 'tech-sign' },
        PF.h('span', { text: 'TECNOLOGÍA' }), PF.h('span', { class: 'tech-sign-sub', text: 'E INTELIGENCIA ARTIFICIAL' })),
      PF.h('div', { class: 'tech-shelf', 'aria-hidden': 'true' },
        PF.h('span', { class: 'tape' }), PF.h('span', { class: 'tape tape--2' }), PF.h('span', { class: 'disk' }), PF.h('span', { class: 'disk disk--2' })),
      PF.h('div', { class: 'tech-lamp', 'aria-hidden': 'true' }),
      PF.h('div', { class: 'tech-desk', 'aria-hidden': 'true' })
    );
    pcBtn = PF.h('button', { class: 'tech-pc', 'aria-label': 'Encender la computadora y ver los proyectos de Tecnología e IA' });
    pcBtn.innerHTML = PF.art.pc('C:\\&gt; RUN');
    pcBtn.addEventListener('click', zoomIn);
    room.append(pcBtn, PF.h('p', { class: 'scene-hint' },
      PF.h('span', { class: 'hint-mouse', text: 'Hacé clic en la computadora' }),
      PF.h('span', { class: 'hint-touch', text: 'Tocá la computadora' })));
    world.append(room, PF.monitor.build(zoomOut));
  }

  /* Calcula la transformación que lleva el monitor al centro de la pantalla. */
  function zoomTransform() {
    const btn = pcBtn.getBoundingClientRect();
    const mon = pcBtn.querySelector('.pc-monitor').getBoundingClientRect();
    const scale = Math.min((innerWidth * 0.98) / mon.width, (innerHeight * 0.98) / mon.height);
    const ox = mon.left + mon.width / 2 - btn.left;
    const oy = mon.top + mon.height / 2 - btn.top;
    const dx = innerWidth / 2 - (mon.left + mon.width / 2);
    const dy = innerHeight / 2 - (mon.top + mon.height / 2);
    pcBtn.style.transformOrigin = `${ox}px ${oy}px`;
    return `translate(${dx}px, ${dy}px) scale(${scale})`;
  }

  async function zoomIn() {
    if (busy || zoomed) return;
    busy = true;
    pcBtn.style.transform = zoomTransform();
    world.classList.add('is-zoomed');
    await PF.wait(950);
    PF.monitor.open();
    zoomed = true;
    busy = false;
  }

  async function zoomOut() {
    if (busy || !zoomed) return;
    busy = true;
    PF.monitor.close();
    await PF.wait(250);
    world.classList.remove('is-zoomed');
    pcBtn.style.transform = '';
    await PF.wait(900);
    zoomed = false;
    busy = false;
    PF.focus(pcBtn);
  }

  function reset() {
    PF.monitor.close(true);
    world.classList.remove('is-zoomed');
    pcBtn.style.transform = '';
    zoomed = false;
    busy = false;
  }

  function init() {
    build();
    PF.register('tech', {
      beforeEnter: reset,
      enter: () => PF.focus(pcBtn),
      leave: reset,
      onKey: (e) => {
        if (!zoomed) return false;
        if (e.key === 'Escape') { zoomOut(); return true; }
        return PF.monitor.onKey(e);
      }
    });
    addEventListener('resize', () => { if (zoomed) pcBtn.style.transform = zoomTransform(); });
  }

  PF.tech = { init };
})(window.PF);

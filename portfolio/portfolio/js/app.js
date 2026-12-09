/* Navegación entre escenas: transiciones, historial (#/ruta), pestañas y teclado. */
(function (PF) {
  const ROUTES = { cover: '#/', paths: '#/caminos', tech: '#/tecnologia', design: '#/diseno', business: '#/negocio' };
  const NAMES = { tech: 'Tecnología e IA', design: 'Diseño y Arte', business: 'Negocio y E-commerce', paths: 'Los tres caminos', cover: 'Portada' };
  const modules = {};
  const scenes = {};
  let current = null, busy = false, pending = null;

  PF.register = (name, mod) => { modules[name] = mod; };

  const fromHash = () => Object.keys(ROUTES).find((k) => ROUTES[k] === location.hash) || 'cover';

  function setTabs(name) {
    document.body.dataset.scene = name;
    document.body.classList.toggle('show-tabs', name !== 'cover');
    document.querySelectorAll('.world-tabs [data-go]').forEach((t) => {
      const on = t.dataset.go === name;
      t.classList.toggle('is-current', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
  }

  function activate(el, on) {
    el.classList.toggle('is-active', on);
    el.inert = !on;
    if (on) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
  }

  async function go(name, opts = {}) {
    if (!scenes[name] || name === current) return;
    if (busy) { pending = name; return; }
    busy = true;
    const prevName = current;
    const prev = scenes[prevName];
    const next = scenes[name];
    if (document.getElementById('detail').open) document.getElementById('detail').close();

    modules[name]?.beforeEnter?.(opts);
    activate(next, true);
    next.classList.add('is-entering');
    if (prev) prev.classList.add('is-leaving');
    setTabs(name);
    current = name;
    if (!opts.fromHistory && location.hash !== ROUTES[name]) {
      try { history.pushState(null, '', ROUTES[name]); } catch (e) { /* file:// estricto */ }
    }
    document.getElementById('live').textContent = NAMES[name];

    await PF.wait(prev ? 1100 : 50);
    if (prev) {
      prev.classList.remove('is-leaving');
      activate(prev, false);
      modules[prevName]?.leave?.();
    }
    next.classList.remove('is-entering');
    modules[name]?.enter?.(opts);
    busy = false;
    if (pending) { const p = pending; pending = null; go(p, { fromHistory: true }); }
  }
  PF.go = go;

  function onKey(e) {
    if (document.getElementById('detail').open) return;
    if (modules[current]?.onKey?.(e)) { e.preventDefault(); return; }
    if (current === 'cover' && (e.key === 'Enter' || e.key === ' ') && e.target === document.body) {
      e.preventDefault();
      PF.cover.open();
    }
  }

  function init() {
    document.querySelectorAll('[data-scene].scene').forEach((el) => {
      scenes[el.dataset.scene] = el;
      activate(el, false);
    });
    [PF.detail, PF.cover, PF.paths, PF.tech, PF.design, PF.business].forEach((m) => m.init());

    document.querySelectorAll('.world-tabs [data-go]').forEach((t) =>
      t.addEventListener('click', () => go(t.dataset.go)));
    addEventListener('keydown', onKey);
    const sync = () => go(fromHash(), { fromHistory: true });
    addEventListener('popstate', sync);
    addEventListener('hashchange', sync);

    go(fromHash(), { fromHistory: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window.PF);

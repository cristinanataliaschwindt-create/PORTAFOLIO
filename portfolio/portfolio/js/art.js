/* Objetos reutilizables: computadora retro (en código) y paleta de pintor (imagen).
   Son marcado estático sin datos del usuario, por eso se generan como texto. */
(function (PF) {
  const pc = (screenText) => `
    <div class="retro-pc" aria-hidden="true">
      <div class="pc-monitor">
        <div class="pc-bezel"><div class="pc-screen">
          <span class="pc-text">${screenText || 'C:\\&gt;'}<i class="pc-caret"></i></span>
        </div></div>
        <div class="pc-brand"><span></span><span></span><span></span><span></span></div>
        <div class="pc-knob"></div>
      </div>
      <div class="pc-neck"></div>
      <div class="pc-case">
        <div class="pc-floppy"></div><div class="pc-floppy pc-floppy--2"></div>
        <div class="pc-vents"></div><div class="pc-led"></div>
      </div>
      <div class="pc-keyboard"><div class="pc-keys"></div></div>
    </div>`;

  const palette = () => '<img class="art-palette" src="assets/cover/palette.webp" alt="">';

  PF.art = { pc, palette };
})(window.PF);

/* =====================================================================
   LA ÚLTIMA TARDE · LA PELÍCULA (1:48)
   ===================================================================== */
const FILM = {
  DUR: HIS.DUR, CHAPTERS: [[0, 'El bosque'], [19.2, 'Las bayas'], [36, 'La tela'], [50, 'La playa'], [66, 'Ella'], [92, 'La última tarde']],
  fonts: ['italic 400 40px "Playfair Display"', '400 20px "Josefin Sans"'], playLabel: '▶ Ver «La última tarde» (con sonido)',
  load: [['Tallando al lobo…', () => LB_ESTILO === 'lowpoly' ? loboMallaLP() : loboMalla()], ['Sembrando el bosque…', () => { H_CLAROS = hbPrep(); glBosquePrep(7, H_CLAROS); hbArbusto(); hbCabezaPrep(); }], ['Llevando la arena a la orilla…', () => { hpPrep(); hpCabezaPrep(); glPlayaPrep(HP.playa); }]],
  draw(t) {
    hDraw(t);
    postFx(t, { tone: t < HIS.T_BOSQUE ? [250, 252, 248] : [255, 246, 236], vig: .42, paper: .07 });
    hRotulos(t);
    fadeTo('#000', Math.max(1 - t / 1.4, sm((t - 101) / 3)));
    fadeTo('#f1dcc0', Math.max(sm((t - 48.4) / 1.6) * (t < 50 ? 1 : 0), t >= 50 ? 1 - sm((t - 50) / 1.8) : 0));
    hFinal(t);
  },
  events: () => typeof sonEventos === 'function' ? sonEventos() : [],
  beds: (t, n) => { if (typeof sonLechos === 'function') sonLechos(t, n); },
  audioInit: ac => { if (typeof sonInit === 'function') sonInit(ac); },
  fade: t => 1 - sm((t - 104) / 3.5),
};
function hTexto(txt, x, y, px, a, font = 'italic 400 %px "Playfair Display"', col = '255,248,236') {
  if (a <= .003) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = font.replace('%', Math.round(px * H / 1000)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = H * .02; ctx.fillStyle = `rgba(${col},${a})`; ctx.fillText(txt, W * x, H * y); ctx.restore(); T0();
}
function hRotulos(t) { const a = sm((t - 2.0) / 1.4) * (1 - sm((t - 5.4) / 1.2)); hTexto('La última tarde', .5, .78, 74, a * .95); }
function hFinal(t) {
  if (t < 104) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const a = sm((t - 104.3) / 1.2) * (1 - sm((t - 107) / .9));
  hTexto('La última tarde', .5, .46, 64, a); hTexto('ALMAGRE STUDIOS', .5, .56, 22, a * .7, '400 %px "Josefin Sans"', '220,214,204');
}
bootFilm();

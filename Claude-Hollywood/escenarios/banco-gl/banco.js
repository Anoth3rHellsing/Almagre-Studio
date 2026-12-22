/* =====================================================================
   BANCO GPU · 28_gl.js en tres planos de cinco segundos
   0–5 s · el mar a media tarde desde un bote que cabecea: oleaje, espuma, el sol en el agua, islas al fondo.
   5–10 s · el bosque oscuro: avanzar por el sendero entre pinos, con niebla, rayos de luz, hierba al viento y luciérnagas.
   10–15 s · la playa al atardecer: orilla, arena mojada y el sol bajo.
   ===================================================================== */
const PLAYA = { z0: -2, pend: .07, curva: 2.4 };
const FILM = {
  DUR: 15, CHAPTERS: [[0, 'Mar'], [5, 'Bosque'], [10, 'Playa']], fonts: ['20px "Space Mono"'], playLabel: '▶ Ver el banco',
  load: [['Sembrando el bosque…', () => glBosquePrep(7)], ['Peinando la arena…', () => glOk() && glPlayaPrep(PLAYA)]],
  draw(t) {
    if (t < 5) glMar(t + 3, { preset: 'tarde' }); else if (t < 10) glBosque(t - 5, { preset: 'oscuro' }); else glMar(t, { preset: 'atardecer', playa: PLAYA, cam: { p: [(t - 10) * .3, 1.7, 9], at: [1, .9, -20], fov: 50 } });
    postFx(t, { tone: [255, 250, 242], vig: .35, paper: .1 });
    fadeTo('#000', Math.max(1 - t / .4, 1 - Math.abs(t - 5) / .35, 1 - Math.abs(t - 10) / .35, (t - 14.6) / .4));
    const hud = document.getElementById('hud'); if (hud) hud.textContent = t < 5 ? 'glMar · tarde' : t < 10 ? 'glBosque · oscuro' : 'glMar · atardecer con playa';
  },
};
addEventListener('keydown', e => { if (e.key === '1') seekTo(0); if (e.key === '2') seekTo(5); if (e.key === '3') seekTo(10); });
bootFilm();

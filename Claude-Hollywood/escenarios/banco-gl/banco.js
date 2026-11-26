/* =====================================================================
   BANCO GPU · 28_gl.js en dos planos de cinco segundos
   0–5 s · el mar a media tarde desde un bote que cabecea: oleaje, espuma, el sol en el agua, islas al fondo.
   5–10 s · el bosque oscuro: avanzar por el sendero entre pinos, con niebla, rayos de luz, hierba al viento y luciérnagas.
   ===================================================================== */
const FILM = {
  DUR: 10, CHAPTERS: [[0, 'Mar'], [5, 'Bosque']], fonts: ['20px "Space Mono"'], playLabel: '▶ Ver el banco',
  load: [['Sembrando el bosque…', () => glBosquePrep(7)]],
  draw(t) {
    if (t < 5) glMar(t + 3, { preset: 'tarde' }); else glBosque(t - 5, { preset: 'oscuro' });
    postFx(t, { tone: [255, 250, 242], vig: .35, paper: .1 });
    fadeTo('#000', Math.max(1 - t / .4, Math.max(0, 1 - Math.abs(t - 5) / .35), (t - 9.6) / .4));
    const hud = document.getElementById('hud'); if (hud) hud.textContent = t < 5 ? 'glMar · tarde' : 'glBosque · oscuro';
  },
};
addEventListener('keydown', e => { if (e.key === '1') seekTo(0); if (e.key === '2') seekTo(5); });
bootFilm();

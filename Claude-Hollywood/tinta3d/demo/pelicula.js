/* =====================================================================
   DEMO · «La montaña de tinta» · la película (contrato FILM del reproductor de Escenarios)
   24 s, cinco planos. Teclas: 1 tinta · 2 acuarela · 3 low poly · 4 natural · E los cuatro a la vez (uno por cuadrante).
   URL: ?estilo=acuarela  ?k=0.75 (escala de render, para equipos lentos)  ?cuadros=1 (los cuatro estilos)  ?t=SEG (modo prueba)
   ===================================================================== */
const DEMO = { esc: null, fig: null, estilo: 'tinta', split: false, k: 1, pasos: [] };
(() => {
  const q = new URLSearchParams(location.search);
  if (q.get('estilo') && T3D.ESTILOS[q.get('estilo')]) DEMO.estilo = q.get('estilo');
  if (q.get('k')) DEMO.k = clamp(parseFloat(q.get('k')) || 1, .25, 2);
  DEMO.split = q.get('cuadros') === '1';
  const teclas = { '1': 'tinta', '2': 'acuarela', '3': 'lowpoly', '4': 'natural' };
  addEventListener('keydown', e => { if (teclas[e.key]) { DEMO.estilo = teclas[e.key]; DEMO.split = false; } if (e.key === 'e' || e.key === 'E') DEMO.split = !DEMO.split; });
})();
function demoCuadro(t) {
  const cam = MT.CAM(t), w = MT.caminante(t);
  DEMO.fig.pon({ p: w.p, rumbo: w.rumbo, fase: w.fase, vel: w.vel, t, mira: t > 19.5 ? .12 * T3D.ss(19.5, 21, t) : 0 });
  const fade = Math.max(1 - T3D.ss(0, .9, t), T3D.ss(22.6, 24, t));
  const estilo = DEMO.split ? ['tinta', 'acuarela', 'lowpoly', 'natural'] : DEMO.estilo;
  const c = T3D.render(DEMO.esc, cam, t, { w: W * DEMO.k, h: H * DEMO.k, estilo, split: DEMO.split, fade, fadeC: [.965, .935, .87], vig: .55,
    foco: T3D.len(T3D.sub(w.p, cam.eye)), apert: cam.plano === 2 || cam.plano === 3 ? .9 : 0 });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!c) { ctx.fillStyle = '#efe7d6'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#222'; ctx.font = `${Math.round(H / 26)}px "Space Mono", monospace`; ctx.textAlign = 'center';
    ctx.fillText('Este navegador no tiene WebGL2: Tinta 3D necesita un navegador moderno.', W / 2, H / 2); return; }
  ctx.drawImage(c, 0, 0, W, H);
  /* el título, a pincel, mientras la cámara entra */
  const a = T3D.ss(1, 2, t) * (1 - T3D.ss(4, 5, t));
  if (a > 0) { ctx.save(); ctx.globalAlpha = a * .9; ctx.fillStyle = '#18161a'; ctx.textAlign = 'left'; ctx.font = `700 ${Math.round(H / 11)}px "Caveat", cursive`;
    ctx.fillText('La montaña de tinta', W * .07, H * .2); ctx.globalAlpha = a * .7; ctx.font = `${Math.round(H / 40)}px "Space Mono", monospace`; ctx.fillText('prueba del motor Tinta 3D', W * .075, H * .26);
    ctx.fillStyle = '#b3321f'; ctx.globalAlpha = a; ctx.fillRect(W * .07, H * .285, H * .05, H * .05); ctx.restore(); }
  const hud = document.getElementById('hud');
  if (hud) { const s = T3D.G.stats; hud.textContent = (DEMO.split ? 'tinta · acuarela · low poly · natural' : T3D.ESTILOS[DEMO.estilo].nombre) + `\nplano ${cam.plano + 1} · ${s.draws} llamadas · ${Math.round(s.tris / 1000)} k triángulos`; }
}
/* ---------- sonido: viento, agua, pasos, una campana lejana ---------- */
function campana(at, v = 1, f = 196) { for (const [m, a, d] of [[1, .16, 5], [2.76, .07, 3.2], [5.4, .04, 2.2], [8.93, .02, 1.4], [.5, .05, 6]]) tone(f * m, at, d, a * v, 'sine', null, AU.bM, .003); }
const FILM = {
  DUR: 24, CHAPTERS: [[0, 'El lago'], [5, 'La orilla'], [10, 'El puente'], [15, 'El pabellón'], [20, 'Anochece']],
  fonts: ['700 20px "Caveat"', '20px "Space Mono"'], playLabel: '▶ Ver «La montaña de tinta»',
  load: [
    ['Moliendo la tinta…', () => { if (!T3D.gpuOk()) return; }],
    ['Levantando las montañas…', () => { const r = MT.construir(); DEMO.esc = r.esc; DEMO.fig = r.fig; }],
    ['Compilando los pinceles…', () => { if (T3D.gpuOk()) demoCuadro(0); }],
    ['Contando los pasos…', () => { let prev = 0; for (let t = 0; t < 24; t += 1 / 240) { const w = MT.caminante(t), k = Math.floor(w.d / .68); if (k > prev) { DEMO.pasos.push([t, w.p[0] > 11 && w.p[2] < 6.8 && w.p[2] > -1.4]); prev = k; } } }],
  ],
  draw(t) { if (DEMO.esc) demoCuadro(t); },
  audioInit() { AU.vol = 2.4; auBed('viento', AU.brown, 'lowpass', 420, .7); auBed('agua', AU.white, 'bandpass', 900, 1.2); auBed('hojas', AU.white, 'highpass', 4200, .5); },
  beds(t, n) { bedSet('viento', .5 + .25 * Math.sin(t * .4), n, .8); bedSet('agua', t > 9 && t < 16 ? .05 : .02, n, .6); bedSet('hojas', .012 + .01 * Math.sin(t * 1.3), n, .5); },
  events() {
    const ev = [[.9, at => campana(at, 1)], [15.4, at => campana(at, .8, 220)], [21.2, at => campana(at, 1.1, 174.6)]];
    for (const [t, piedra] of DEMO.pasos) ev.push([t, at => piedra ? stepTap(at, 1.1, 1500) : noiseHit(at, .05, { type: 'lowpass', f: 700, vol: .05 })]);
    for (const t of [3.2, 7.7, 12.6, 17.9]) ev.push([t, at => chirp(at, .8)]);
    return ev;
  },
  fade: t => 1 - T3D.ss(22.4, 24, t),
};
bootFilm();

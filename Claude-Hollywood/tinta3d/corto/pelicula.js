/* =====================================================================
   CORTO DE PRUEBA · «El mirador» · la película (contrato FILM del reproductor de Escenarios)
   23 s, seis planos. Teclas: 1 tinta · 2 acuarela · 3 low poly · 4 natural · E los cuatro a la vez.
   URL: ?estilo=acuarela  ?k=0.75 (escala de render, para equipos lentos)  ?cuadros=1 (los cuatro estilos)  ?t=SEG (modo prueba)
   ===================================================================== */
const CORTO_V = { estilo: 'tinta', split: false, k: 1, pasos: [], listo: false };
(() => {
  const q = new URLSearchParams(location.search);
  if (q.get('estilo') && T3D.ESTILOS[q.get('estilo')]) CORTO_V.estilo = q.get('estilo');
  if (q.get('k')) CORTO_V.k = clamp(parseFloat(q.get('k')) || 1, .25, 2);
  CORTO_V.split = q.get('cuadros') === '1';
  const teclas = { '1': 'tinta', '2': 'acuarela', '3': 'lowpoly', '4': 'natural' };
  addEventListener('keydown', e => { if (teclas[e.key]) { CORTO_V.estilo = teclas[e.key]; CORTO_V.split = false; } if (e.key === 'e' || e.key === 'E') CORTO_V.split = !CORTO_V.split; });
})();
function cortoCuadro(t) {
  const estilo = CORTO_V.split ? ['tinta', 'acuarela', 'lowpoly', 'natural'] : CORTO_V.estilo;
  const { c, cam } = CORTO.cuadro(t, { w: W * CORTO_V.k, h: H * CORTO_V.k, estilo, split: CORTO_V.split });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!c) { ctx.fillStyle = '#efe7d6'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#222'; ctx.font = `${Math.round(H / 26)}px "Space Mono", monospace`; ctx.textAlign = 'center';
    ctx.fillText('Este navegador no tiene WebGL2: Tinta 3D necesita un navegador moderno.', W / 2, H / 2); return; }
  ctx.drawImage(c, 0, 0, W, H);
  /* el título, a pincel, mientras la cámara entra */
  const a = T3D.ss(.9, 1.8, t) * (1 - T3D.ss(3.8, 4.5, t));
  if (a > 0) { ctx.save(); ctx.globalAlpha = a * .9; ctx.fillStyle = '#18161a'; ctx.textAlign = 'left'; ctx.font = `700 ${Math.round(H / 11)}px "Caveat", cursive`;
    ctx.fillText('El mirador', W * .07, H * .2); ctx.globalAlpha = a * .7; ctx.font = `${Math.round(H / 40)}px "Space Mono", monospace`; ctx.fillText('prueba de personaje · Tinta 3D', W * .075, H * .26);
    ctx.fillStyle = '#b3321f'; ctx.globalAlpha = a; ctx.fillRect(W * .07, H * .285, H * .05, H * .05); ctx.restore(); }
  const hud = document.getElementById('hud');
  if (hud) { const s = T3D.G.stats; hud.textContent = (CORTO_V.split ? 'tinta · acuarela · low poly · natural' : T3D.ESTILOS[CORTO_V.estilo].nombre) + `\nplano ${cam.plano + 1} · ${s.draws} llamadas · ${Math.round(s.tris / 1000)} k triángulos`; }
}
const FILM = {
  DUR: CORTO.DUR, CHAPTERS: CORTO.CAPITULOS,
  fonts: ['700 20px "Caveat"', '20px "Space Mono"'], playLabel: '▶ Ver «El mirador»',
  load: [
    ['Moliendo la tinta…', () => { if (!T3D.gpuOk()) return; }],
    ['Esculpiendo a la persona…', () => { CORTO.construir(); CORTO_V.listo = true; }],
    ['Compilando los pinceles…', () => { if (T3D.gpuOk()) cortoCuadro(0); }],
    ['Contando los pasos…', () => { let prev = 0; for (let t = 0; t < CORTO.DUR; t += 1 / 240) { const k = Math.floor(CORTO.dist(t) / .56); if (k > prev) { CORTO_V.pasos.push(t); prev = k; } } }],
  ],
  draw(t) { if (CORTO_V.listo) cortoCuadro(t); },
  audioInit() { AU.vol = 2.4; auBed('viento', AU.brown, 'lowpass', 380, .7); auBed('hierba', AU.white, 'highpass', 3800, .5); auBed('agua', AU.white, 'bandpass', 700, 1.4); },
  beds(t, n) { bedSet('viento', .45 + .2 * Math.sin(t * .5), n, .8); bedSet('hierba', .014 + .01 * Math.sin(t * 1.1), n, .5); bedSet('agua', .01 + .03 * T3D.ss(10, 15, t), n, .7); },
  events() {
    const ev = [];
    for (const t of CORTO_V.pasos) ev.push([t, at => stepTap(at, .9, 1300)]);
    for (const t of [2.4, 6.1, 9.9, 15.8, 19.2]) ev.push([t, at => chirp(at, .7)]);
    return ev;
  },
  fade: t => 1 - T3D.ss(CORTO.DUR - 1.5, CORTO.DUR, t),
};
bootFilm();

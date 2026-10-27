/* =====================================================================
   CAMPAÑA DEL FINAL DE TEMPORADA · cuatro shorts verticales (9:16) con escenas de «Agua pasada»
   Hoy es martes 27; el final se estrena el viernes 30. Un short por día:
     1 · FALTAN 3 DÍAS  el misterio: la gota, el Grifo y la Junta («Entonces haga que falle»)
     2 · FALTAN 2 DÍAS  la traición: Rosa lo sabía; Ramiro solo en el banco («Necesito ayuda»)
     3 · MAÑANA         A.L.M.A.: los villanos de siempre llegan uno a uno; la gabardina nueva
     4 · HOY            la presa: medianoche, el jefe, CONTINUE?, INSERT COIN, «una vuelta más»
   Las escenas se dibujan con la película original a su propia hora (AP.draw(src)) y el motor las reencuadra en vertical.
   Encima va la campaña: el gancho de los primeros segundos, la etiqueta FINAL DE TEMPORADA, un parpadeo negro en cada corte
   y la tarjeta final con la regla del río: el agua sube un poco cada día (3 días → hoy) hasta rozar la última raya.
   El sonido de cada toma es el de la película en esa hora (eventos y lechos), más los golpes y el neón de la campaña.
   ===================================================================== */
const AP = { draw: FILM.draw, events: FILM.events, beds: FILM.beds, DUR: FILM.DUR };
/* ?ap = vista previa: la película entera en vertical, a su propia hora (para elegir tomas) */
const CF_AP = /[?&]ap\b/.test(location.search);
const CFC = { neon: '#ff4fa3', yel: '#ffd84a', cyan: '#7af0d0', CARD: 4.2 };
/* tomas: [hora en la película, duración] */
const CF = [
  { id: 'faltan-3-dias', title: '1 · Faltan 3 días', big: '3', unit: 'DÍAS', pre: 'FALTAN', level: .3, hook: ['ALGUIEN QUIERE', 'QUE RAMIRO FALLE'],
    shots: [[.4, 2.6], [25.7, 5.2], [39.9, 3.4], [54.9, 8.7], [92.2, 3.6], [103.4, 4.3]] },
  { id: 'faltan-2-dias', title: '2 · Faltan 2 días', big: '2', unit: 'DÍAS', pre: 'FALTAN', level: .52, hook: ['SU JEFA', 'LO SABÍA'],
    shots: [[326.9, 6.6], [345.9, 5.6], [375.8, 6.6], [407.3, 6.8], [519.8, 7.6]] },
  { id: 'manana', title: '3 · Mañana', big: 'MAÑANA', unit: '', pre: '', level: .74, hook: ['LOS VILLANOS DE SIEMPRE', 'UN EQUIPO NUEVO'],
    shots: [[536.8, 5.0], [553.0, 2.6], [561.6, 2.6], [568.4, 3.2], [574.2, 2.8], [579.0, 2.6], [583.0, 3.2], [674.8, 4.6], [813.9, 11.2]] },
  { id: 'hoy', title: '4 · Hoy', big: 'HOY', unit: '', pre: '', level: .95, hook: ['A MEDIANOCHE', 'SE ABRE LA PRESA'],
    shots: [[842.0, 3.4], [850.4, 2.2], [878.4, 1.8], [902.6, 6.6], [929.4, 2.0], [946.2, 2.6], [951.0, 3.2], [971.6, 2.6], [991.4, 4.4]] },
];
/* la línea de tiempo de la campaña: cada short empieza donde acaba el anterior */
let CF_T = 0;
for (const s of CF) { s.A = CF_T; let t = 0; s.cuts = s.shots.map(([src, d]) => { const c = { a: t, d, src }; t += d; return c; }); s.cardA = t; s.D = t + CFC.CARD; CF_T += s.D; }
function cfAt(t) { let s = CF[CF.length - 1]; for (const q of CF) if (t >= q.A && t < q.A + q.D) { s = q; break; } const u = t - s.A;
  if (u >= s.cardA) return { s, u, card: u - s.cardA, bed: s.cuts[s.cuts.length - 1].src + s.cuts[s.cuts.length - 1].d };
  let k = 0; for (let i = 0; i < s.cuts.length; i++) if (u >= s.cuts[i].a) k = i; const c = s.cuts[k], lu = u - c.a; return { s, u, k, lu, src: c.src + lu, bed: c.src + lu }; }
/* ---------- lo que va encima ---------- */
const cfP = (s, sz = 1) => Math.max(1, Math.min(Math.round(H / 230), Math.floor(W * .9 / (s.length * 6 * sz + 16))));
/* la etiqueta de la campaña (arriba a la izquierda, sobre la caja de diálogo) */
function cfChip(s, a = 1) { const p = Math.max(1, Math.round(Math.min(H / 300, W / 170))), t1 = 'FINAL DE TEMPORADA', t2 = s.pre ? `${s.pre} ${s.big} ${s.unit}` : s.big, w = Math.max(t1.length, t2.length) * 6 * p + 14 * p, h = 30 * p, x = Math.round(W * .04), y = Math.round(H * .025);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(12,6,14,.88)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = CFC.neon; ctx.fillRect(x, y, p * 2, h);
  pxText(ctx, t1, x + 7 * p, y + 4 * p, p, '#ffffff'); pxText(ctx, t2, x + 7 * p, y + 16 * p, p, CFC.neon); ctx.restore(); T0(); }
/* el gancho: dos líneas grandes en la mitad de abajo, con entrada en golpe */
function cfHook(L, u) { if (u > 2.9) return; const a = clamp(u / .12) * clamp((2.9 - u) / .3), k = 1 + .18 * Math.exp(-u * 10), p = Math.max(1, Math.min(...L.map(s => cfP(s, 2))));
  const lh = 15 * p * 2 / 2 + 8 * p, w = Math.max(...L.map(s => s.length)) * 12 * p + 20 * p, h = L.length * 22 * p + 14 * p, x = Math.round((W - w) / 2), y = Math.round(H * .64);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-W / 2, -(y + h / 2));
  ctx.fillStyle = 'rgba(8,4,10,.9)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = CFC.neon; ctx.fillRect(x, y + h - 3 * p, w, 3 * p);
  L.forEach((s, i) => { const sw = s.length * 12 * p; pxText(ctx, s, Math.round(W / 2 - sw / 2), y + 8 * p + i * 22 * p, p * 2, i ? CFC.yel : '#ffffff'); }); void lh;
  ctx.restore(); T0(); }
/* la lluvia de la tarjeta (en pantalla, función del tiempo) */
function cfRain(t, a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(190,210,255,${.35 * a})`; ctx.lineWidth = Math.max(1, H / 900);
  for (let i = 0; i < 110; i++) { const x = hsh(i, 1) * W * 1.2 - W * .1, sp = H * (1.6 + hsh(i, 2)), y = ((t * sp + hsh(i, 3) * H * 2) % (H * 1.3)) - H * .15, L = H * (.025 + hsh(i, 4) * .03); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - L * .18, y + L); ctx.stroke(); }
  ctx.restore(); T0(); }
/* la tarjeta final: ladrillo mojado y neón, la regla del río con el agua al nivel del día, la cuenta y la fecha */
let CF_BRICK = null;
function cfBrick() { if (CF_BRICK && CF_BRICK.width === W && CF_BRICK.height === H) return CF_BRICK; const c = mk(W, H), g = c.getContext('2d'), r = mulberry32(30);
  g.fillStyle = 'rgb(46,22,26)'; g.fillRect(0, 0, W, H); const bh = Math.max(6, Math.round(H / 48)), bw = bh * 3;
  for (let y = 0, row = 0; y < H; y += bh, row++) for (let x = -(row % 2) * bw / 2; x < W; x += bw) { g.fillStyle = `rgb(${88 + r() * 40},${38 + r() * 18},${36 + r() * 14})`; g.fillRect(x + 1, y + 1, bw - 2, bh - 2); }
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(10,6,20,.55)'); gr.addColorStop(.6, 'rgba(10,6,20,.2)'); gr.addColorStop(1, 'rgba(10,6,20,.75)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const x = r() * W, L = H * (.05 + r() * .25), y = r() * H; const g2 = g.createLinearGradient(0, y, 0, y + L); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(.5, 'rgba(160,190,230,.12)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = g2; g.fillRect(x, y, Math.max(1, W / 300), L); }
  return CF_BRICK = c; }
function cfCard(t, s, u) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(cfBrick(), 0, 0);
  /* el neón: resplandor rosa que parpadea al encenderse */
  const on = u < .5 ? (Math.floor(u * 22) % 3 ? 1 : .2) : 1 - .06 * (Math.sin(t * 40) > .96 ? 1 : 0), gl = ctx.createRadialGradient(W / 2, H * .36, 0, W / 2, H * .36, H * .5);
  gl.addColorStop(0, `rgba(255,79,163,${.35 * on})`); gl.addColorStop(1, 'rgba(255,79,163,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  /* el agua sube hasta el nivel del día (con olas) y la regla del río a la izquierda */
  const lev = s.level * sm(clamp(u / 1.6)) + .02 * Math.sin(t * 1.3), wy = H * (1 - lev * .62);
  ctx.fillStyle = 'rgba(40,110,170,.55)'; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += W / 40) ctx.lineTo(x, wy + Math.sin(x / W * 9 + t * 3) * H * .006 + Math.sin(x / W * 23 - t * 4) * H * .003); ctx.lineTo(W, H); ctx.fill();
  ctx.fillStyle = 'rgba(200,236,255,.5)'; for (let x = 0; x <= W; x += W / 40) ctx.fillRect(x, wy + Math.sin(x / W * 9 + t * 3) * H * .006 - 1, W / 40, Math.max(1, H / 600));
  const rx = Math.round(W * .06), rw = Math.max(6, Math.round(W * .05)), ry0 = Math.round(H * .38), ry1 = Math.round(H * .98); ctx.fillStyle = 'rgb(240,232,210)'; ctx.fillRect(rx, ry0, rw, ry1 - ry0);
  const pr = Math.max(1, Math.round(H / 400));
  for (let k = 0; k <= 4; k++) { const y = Math.round(lerp(ry1, ry0, k / 4 * .992 + .004)); ctx.fillStyle = k === 4 ? 'rgb(214,40,40)' : 'rgb(30,24,28)'; ctx.fillRect(rx, y, rw * (k === 4 ? 1.6 : 1), Math.max(2, H / 300)); if (k < 4) pxText(ctx, String(k + 1), rx + rw + 4 * pr, y - 9 * pr, pr, '#f0e8d2'); }
  pxText(ctx, 'NIVEL', rx - 2 * pr, ry0 - 14 * pr, pr, '#f0e8d2');
  /* la cuenta: grande, en neón */
  const big = s.big, bp = Math.max(3, Math.floor(Math.min(W * .74 / (big.length * 6), H * .2 / 11))), bw = big.length * 6 * bp, by = Math.round(H * .2);
  const ia = clamp((u - .15) / .2);
  ctx.globalAlpha = ia; ctx.shadowColor = CFC.neon; ctx.shadowBlur = bp * 4 * on;
  if (s.pre) { const pp = Math.max(2, Math.floor(bp / 3)); pxText(ctx, s.pre, Math.round(W / 2 - s.pre.length * 3 * pp), by - 16 * pp, pp, '#ffffff'); }
  pxText(ctx, big, Math.round(W / 2 - bw / 2 + bp * .5), by, bp, CFC.neon);
  if (s.unit) { const pp = Math.max(2, Math.floor(bp / 2.4)); pxText(ctx, s.unit, Math.round(W / 2 - s.unit.length * 3 * pp), by + 12 * bp, pp, '#ffffff'); }
  ctx.shadowBlur = 0;
  /* el título y la fecha */
  const ta = clamp((u - .7) / .3), L1 = 'AGUA PASADA', L2 = 'EL FINAL DE TEMPORADA', L3 = 'VIERNES 30', p1 = cfP(L1, 2), p2 = Math.max(1, Math.floor(p1 * .55)), p3 = Math.max(2, Math.round(p1 * .9)), yy = Math.round(H * .56);
  ctx.globalAlpha = ta; ctx.fillStyle = 'rgba(8,4,10,.86)'; const bxw = Math.max(L1.length * 12 * p1, L3.length * 12 * p3) + 24 * p2; ctx.fillRect(Math.round(W / 2 - bxw / 2), yy - 8 * p2, bxw, 22 * p1 + 16 * p2 + 22 * p3 + 18 * p2);
  pxText(ctx, L1, Math.round(W / 2 - L1.length * 6 * p1), yy, p1 * 2, '#ffffff');
  pxText(ctx, L2, Math.round(W / 2 - L2.length * 3 * p2), yy + 24 * p1, p2, CFC.cyan);
  ctx.shadowColor = CFC.yel; ctx.shadowBlur = p3 * 3; pxText(ctx, L3, Math.round(W / 2 - L3.length * 6 * p3), yy + 24 * p1 + 14 * p2, p3 * 2, CFC.yel); ctx.shadowBlur = 0;
  ctx.globalAlpha = 1; ctx.restore(); T0();
  cfRain(t, .9);
  /* la frase de la película, abajo, y el fundido final */
  const fa = clamp((u - 1.4) / .4); if (fa > 0) { const q = '«AGUA PASADA NO MUEVE MOLINO»', pq = Math.max(1, Math.floor(cfP(q, 1) * .9)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = fa * .9; pxText(ctx, q, Math.round(W / 2 - q.length * 3 * pq), Math.round(H * .86), pq, '#f0e8d2'); ctx.restore(); T0(); }
  if (u > CFC.CARD - .35) fadeTo('#000', (u - (CFC.CARD - .35)) / .35);
}
/* ---------- la película de la campaña ---------- */
Object.assign(FILM, {
  DUR: CF_AP ? AP.DUR : CF_T,
  CHAPTERS: CF.map(s => [s.A, s.title]),
  fade: () => 1,
  draw(t) {
    if (CF_AP) { VERT.speaker = vertSpeaker(t); AP.draw(t); return; }
    const a = cfAt(t);
    if (a.card != null) { T0(); cfCard(t, a.s, a.card); return; }
    VERT.speaker = vertSpeaker(a.src); AP.draw(a.src); VERT.speaker = vertSpeaker(a.src);
    /* el corte: un parpadeo negro corto, como una gota que cae */
    if (a.k > 0 && a.lu < .14) fadeTo('#000', (1 - a.lu / .14) * .9);
    if (a.k === 0 && a.lu < .3) fadeTo('#000', 1 - a.lu / .3);
    cfChip(a.s, clamp(a.u / .4));
    cfHook(a.s.hook, a.u);
  },
  beds: (t, n) => AP.beds(cfAt(t).bed, n),
  events: () => cfEvents(),
});
if (typeof chap !== 'undefined' && chap) chap.innerHTML = FILM.CHAPTERS.map(([t, n]) => `<span style="left:${100 * t / FILM.DUR}%" title="${n}"></span>`).join('');
/* el sonido: los eventos de la película dentro de cada toma, movidos a su sitio, y los de la campaña */
function cfEvents() { const E0 = AP.events(), E = [];
  for (const s of CF) { for (const c of s.cuts) { const a = s.A + c.a; for (const [te, fn] of E0) if (te >= c.src && te < c.src + c.d - .05) E.push([a + te - c.src, fn]);
      if (c.a > 0) E.push([a, at => { tone(1500, at, .08, .025, 'sine', 2600); noiseHit(at, .06, { type: 'highpass', f: 3000, vol: .03 }); }]); }
    /* el gancho: un golpe grave y la gota */
    E.push([s.A + .02, at => { thump(at, 1.2, 50); noiseHit(at, 1.4, { type: 'lowpass', f: 300, vol: .2, brown: true }); tone(1300, at + .05, .1, .05, 'sine', 2600); }]);
    /* la tarjeta: subida, golpe, el neón que zumba, la fecha y una nota que se queda */
    const k = s.A + s.cardA; E.push([k - .9, at => noiseHit(at, .9, { type: 'bandpass', f: 300, f2: 3000, q: .8, vol: .12, atk: .8 })]);
    E.push([k, at => { thump(at, 1.6, 45); noiseHit(at, 2.2, { type: 'lowpass', f: 900, f2: 120, vol: .3, brown: true }); }]);
    E.push([k + .05, at => { for (let i = 0; i < 6; i++) tone(120, at + i * .07, .05, .02, 'sawtooth'); tone(60, at + .5, 3, .02, 'sawtooth'); }]);
    E.push([k + .7, at => { for (const [f, d] of [[293.7, 0], [370, .02], [440, .04], [587.3, .06]]) tone(f, at + d, 2.6, .028, 'triangle', null, AU.bM, .02); tone(1174.7, at + .1, 2, .012, 'sine', null, AU.bM); }]);
    E.push([k + 1.4, at => { tone(880, at, .9, .02, 'sine'); tone(1320, at + .15, 1.1, .015, 'sine'); }]); }
  return E; }

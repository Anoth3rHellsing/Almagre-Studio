/* =====================================================================
   ¿Y SI LA FIGURITA DEL ROSCÓN ABRE LOS OJOS? · el short de «Roscón Royale», compuesto en vertical (9:16)
   El gancho (la figurita, quieta, y la pregunta: abre los ojos) y, con las escenas de la película redibujadas en vertical, su sonido y
   sus diálogos exactos: «Suélteme, niña», «Yo he salido en el roscón» (y la plaza entera mirando a una cosa de quince centímetros),
   «¡Mi silla!» (la silla entra al galope y salta la fuente), el decreto primero (se paran los relojes) y Pipa: «¿cuándo es mañana?», hasta el reloj de la torre, parado.
   Al final, el cartel. Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kRS = () => W / 562;
const GANCHO_RS = 3.8, CARTEL_RS = 6.5;
const TRAMOS_RS = (() => { const R = RRROY, B = RRBIS;
  const L = [[R.abre - .2, R.hablaE + .3, sceneRoyaleRR], [R.quien - .2, R.hesalidoE + 1.7, sceneRoyaleRR], [R.misilla - .2, R.monta + 2.2, sceneRoyaleRR],
    [R.decreto1 - .2, R.paran + 2.6, sceneRoyaleRR], [B.cumple - .2, B.mira + 3.1, sceneBisRR]];
  let s = GANCHO_RS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_RS = TRAMOS_RS[TRAMOS_RS.length - 1].s1 + CARTEL_RS;
const tramoRS = t => TRAMOS_RS.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_RS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* en vertical el encuadre es estrecho: la cámara se corre CAMDX_RS (en cm) en los planos que lo necesiten (dxRS) */
let CAMDX_RS = 0;
{ const camSet0 = camSet; camSet = function (o) { camSet0(CAMDX_RS ? { ...o, x: (o.x ?? 0) + CAMDX_RS } : o); }; }
/* un sprite del elenco en pantalla, centrado en (cx) con los pies en by, sin suavizar, con contorno claro (se lee sobre fondo oscuro) */
function spriteRS(id, f, cx, by, alto, o = {}) { const c = elencoCanvas(id, f), cell = Math.max(1, Math.round(alto / c.height)), w = c.width * cell, h = c.height * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(cx, by - h / 2); ctx.rotate(o.rot || 0);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = cell * 5; } ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore(); T0(); return { w, h, cell }; }
const haloRS = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* azúcar perlado que cae despacio (el gancho y el cartel) */
function azucarRS(t, n, a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const k = kRS(); for (let i = 0; i < n; i++) { const P = 7 + hsh(i, 1) * 6, ph = (t / P + hsh(i, 2)) % 1, x = hsh(i, 3) * W + Math.sin(t * .6 + i) * 10 * k, y = ph * H * 1.1 - H * .05, r = (1.5 + hsh(i, 4) * 3) * k;
  ctx.fillStyle = `rgba(255,246,226,${a * (.25 + hsh(i, 5) * .5)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } ctx.restore(); T0(); }
/* el gancho: la figurita, inerte, y la pregunta; a los 2,7 s abre los ojos */
const ABRE_RS = 2.7;
function ganchoRS(t) { const k = kRS(), cx = W / 2; fill('#0e0a08'); haloRS(cx, H * .66, W * .85, '255,196,110', .26); azucarRS(t, 40, .8);
  const vivo = t >= ABRE_RS, bote = vivo ? Math.max(0, Math.sin((t - ABRE_RS) * 16)) * 14 * k * Math.exp(-(t - ABRE_RS) * 5) : 0;
  /* una porción de roscón debajo: un gajo dorado con su azúcar */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(cx, H * .86); ctx.fillStyle = 'rgb(206,140,62)'; ctx.beginPath(); ctx.ellipse(0, 0, 190 * k, 54 * k, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(232,176,90)'; ctx.beginPath(); ctx.ellipse(0, -14 * k, 180 * k, 46 * k, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 26; i++) { const a = hsh(i, 11) * TAU, d = Math.sqrt(hsh(i, 12)); ctx.fillStyle = 'rgba(255,250,240,.9)'; ctx.beginPath(); ctx.arc(Math.cos(a) * d * 165 * k, -14 * k + Math.sin(a) * d * 38 * k, (3 + hsh(i, 13) * 4) * k, 0, TAU); ctx.fill(); }
  for (const [x, col] of [[-120, '196,40,50'], [118, '52,150,80'], [-40, '236,150,40']]) { ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.ellipse(x * k, -24 * k, 26 * k, 14 * k, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse((x - 8) * k, -29 * k, 8 * k, 4 * k, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); T0();
  spriteRS('rey', vivo ? { wide: t < ABRE_RS + .9, blink: false, azucar: true, angry: t >= ABRE_RS + .9 } : { inerte: true, azucar: true }, cx, H * .845 - bote, H * .34, { brillo: vivo ? 'rgba(255,220,140,.9)' : null });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const u = clamp((t - .15) / .35), sc = 1 + (1 - u) * .25; ctx.globalAlpha = u; ctx.translate(cx, H * .17); ctx.scale(sc, sc); ctx.font = `${66 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 12 * k; ctx.strokeStyle = 'rgb(14,10,8)';
  for (const [txt, y, col] of [['¿Y SI LA FIGURITA', -74 * k, '255,232,170'], ['DEL ROSCÓN', 0, '255,232,170'], ['ABRE LOS OJOS?', 74 * k, '255,196,90']]) { ctx.strokeText(txt, 0, y); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, y); }
  ctx.restore(); T0(); if (vivo) onomaGO(t, ABRE_RS, '¡TIN!', .74, .5, '255,236,170'); fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_RS - .2) fadeTo('#000', seg(t, GANCHO_RS - .2, GANCHO_RS)); }
/* el cartel: el título, el Rey con su cetro y la llamada */
function cartelRS(t) { const a = t - (DUR_RS - CARTEL_RS), k = kRS(), cx = W / 2; fill('#0d1a16'); haloRS(cx, H * .6, W * .9, '255,206,120', .2); azucarRS(a + 9, 46, .7);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const u = clamp(a / .6); ctx.globalAlpha = u; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgb(214,196,150)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .08);
  ctx.font = `${112 * k}px "Bebas Neue", sans-serif`; ctx.shadowColor = 'rgba(255,200,90,.6)'; ctx.shadowBlur = 22 * k; for (const [s, y] of [['ROSCÓN', .185], ['ROYALE', .285]]) { const g = ctx.createLinearGradient(0, H * y - 50 * k, 0, H * y + 50 * k); g.addColorStop(0, 'rgb(255,236,170)'); g.addColorStop(1, 'rgb(226,160,60)'); ctx.fillStyle = g; ctx.fillText(s, cx, H * y); } ctx.shadowBlur = 0;
  ctx.globalAlpha = clamp((a - .8) / .6); ctx.font = `600 ${34 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(240,190,170)'; ctx.fillText('una de Ramiro Lagos', cx, H * .355);
  ctx.globalAlpha = clamp((a - 2.6) / .6); ctx.font = `700 ${30 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(226,220,200)'; ctx.fillText('Ensayando para Reyes.', cx, H * .81);
  ctx.globalAlpha = clamp((a - 1.6) / .5); ctx.font = `${40 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillText('EPISODIO COMPLETO EN EL CANAL', cx, H * .875); ctx.restore(); T0();
  spriteRS('rey', { happy: a > 2, cetro: a > 2 && a < 4.4, blink: a % 3 < .12 }, cx, H * .735, H * .3, { a: clamp((a - .4) / .6), brillo: 'rgba(255,220,140,.8)' });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* el encuadre vertical: cuánto se corre la cámara (cm) en cada tramo, según la hora de la película */
function dxRS(T, ft) { const B = RRBIS; if (T.fn === sceneBisRR) return (ft >= B.cumple && ft < B.previsto) || (ft >= B.cuando && ft < B.mira) ? -40 : 0;   // Pipa, entera; Ramiro asoma a su derecha
  return 0; }
/* el sello del decreto en vertical (ver PARCHES en build.py): la letra se mide por el ancho y el sello va por debajo de la caja de diálogo */
function decKRS() { return W / 1080 * 1.2; }
function decYRS() { return H * .4; }
function drawRS(t) { if (t < GANCHO_RS) return ganchoRS(t); const T = tramoRS(t); if (!T) return cartelRS(t);
  const ft = t - T.s0 + T.a; CAMDX_RS = dxRS(T, ft); T.fn(ft); CAMDX_RS = 0;
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y el gancho y el cartel */
function eventsRS() { const E = [], P = filmEventsRR(); for (const T of TRAMOS_RS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  temaReyRR(E, .2, ABRE_RS, { box: true, v: .55 }); E.push([ABRE_RS, a => { porcelanaRR(a, 1.6); tone(2637, a, .5, .05, 'sine'); }]);
  const c0 = DUR_RS - CARTEL_RS; temaReyRR(E, c0 + .3, DUR_RS - .4, { mayor: true, v: .6 }); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_RS, vertical: true,
  CHAPTERS: [[0, '¿Y si la figurita abre los ojos?'], ...TRAMOS_RS.map((T, i) => [T.s0, ['Suélteme, niña', 'He salido en el roscón', '¡Mi silla!', 'Párense los relojes', '¿Cuándo es mañana?'][i]]), [DUR_RS - CARTEL_RS, 'Roscón Royale']],
  fonts: ['20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = eventsRS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitRR(), beds: (t, n) => { const T = tramoRS(t); filmBedsRR(T ? t - T.s0 + T.a : 0, n); },
  fade: t => 1 - sm((t - (DUR_RS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawRS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

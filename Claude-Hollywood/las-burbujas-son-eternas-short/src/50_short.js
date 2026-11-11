/* =====================================================================
   ¿UN PATO FLOTA EN AGUA CON GAS? · el short de «Las burbujas son eternas», compuesto en vertical (9:16)
   El gancho (un vaso de agua con gas y la pregunta) y, con las escenas de la película redibujadas en vertical (sus cámaras van centradas
   en quien actúa), su sonido y sus diálogos exactos: Ramiro salta a la fuente con gas y se hunde (¡GLUP!), la regla de la Tetera, la
   burbuja que rebota en el pato mojado y se lleva a Fermín, el «Feliz Año Nuevo» del Conde, la patada voladora en la cubierta del Gran
   Sifón y «Sírvame». Al final, el cartel. Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kBS = () => W / 562;
const GANCHO_BS = 3.6, CARTEL_BS = 6.5;
const TRAMOS_BS = (() => { const G = CBGAS, N = CBNOC, B = CBBAN, V = CBVAS;
  const L = [[G.salta - .3, G.glup + 1.8, sceneGasCB], [G.regla - .2, G.reglaE + .2, sceneGasCB], [G.palanca - .2, G.nohesidoE + .3, sceneGasCB], [N.buenas - .3, N.gratisE + .2, sceneNocheCB],
    [B.boing3 - .4, B.kapow + 1.4, sceneBandejaCB], [V.unvaso - .3, V.sirve + 1.8, sceneVasoCB]];
  let s = GANCHO_BS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_BS = TRAMOS_BS[TRAMOS_BS.length - 1].s1 + CARTEL_BS;
const tramoBS = t => TRAMOS_BS.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_BS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* en vertical, el primer plano de la Tetera apuntaba a su derecha (dx 60, para el 16:9): la cámara se corre CAMDX_BS solo en ese tramo */
let CAMDX_BS = 0;
{ const camSet0 = camSet; camSet = function (o) { camSet0(CAMDX_BS ? { ...o, x: (o.x ?? 0) + CAMDX_BS } : o); }; }
/* las onomatopeyas grandes de la pelea (¡KAPOW!) miden su letra por el alto: en 9:16 solo se leía «APO» */
{ const palabra0 = palabraCB; palabraCB = function (s, t, t0, dur, col, y01, size) { return palabra0(s, t, t0, dur, col, y01, (size ?? 40) * Math.max(1, H / W * 16 / 9)); }; }
/* el HUD de la pelea mide su letra por el alto: en 9:16 se dibuja con un alto parecido al ancho */
/* el manómetro del Conde, a escala de pantalla ancha; con diálogo encima (el vaso), baja por debajo del cuadro de texto */
function hudBS(ft, bajo = 0) { const H0 = H, m0 = manometroCB; H = Math.round(W * 1.15); if (bajo) manometroCB = (t, b, o) => m0(t, b, { ...o, y: o.y + H0 * bajo });
  try { hudCB(ft); } finally { H = H0; manometroCB = m0; } T0(); }
/* el gancho: un vaso de agua con gas en la oscuridad, las burbujas que suben y la pregunta */
function ganchoBS(t) { const k = kBS(), cx = W / 2, cy = H * .78, s = 3.2 * k; fill('#06090f');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  { const g = ctx.createRadialGradient(cx, cy - 80 * k, 0, cx, cy - 80 * k, 320 * k); g.addColorStop(0, 'rgba(170,220,255,.25)'); g.addColorStop(1, 'rgba(170,220,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.translate(cx, cy); ctx.fillStyle = 'rgba(120,180,230,.28)'; ctx.beginPath(); ctx.moveTo(-32 * s, -50 * s); ctx.lineTo(32 * s, -50 * s); ctx.lineTo(28 * s, 0); ctx.lineTo(-28 * s, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(230,245,255,.85)'; ctx.lineWidth = 2.4 * k; ctx.beginPath(); ctx.moveTo(-34 * s, -80 * s); ctx.lineTo(-28 * s, 0); ctx.lineTo(28 * s, 0); ctx.lineTo(34 * s, -80 * s); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -80 * s, 34 * s, 5 * s, 0, 0, TAU); ctx.stroke();
  ctx.restore(); T0();
  /* las burbujas del vaso, y una grande que sube y revienta */ for (let i = 0; i < 26; i++) { const P = .9 + hsh(i, 1) * .9, ph = ((t / P + hsh(i, 2)) % 1), x = cx + (hsh(i, 3) - .5) * 70 * s * .8, y = cy - ph * (48 * s + (ph > .9 ? 0 : 0)), r = (1.5 + hsh(i, 4) * 3.5) * k; if (typeof burbujaPantCB === 'function') burbujaPantCB(x, y, r * 2.4, 1 - ph * .3, t + i); }
  { const u = clamp((t - .6) / 2.2), x = cx + Math.sin(t * 2) * 10 * k, y = lerp(cy - 60 * s, H * .48, sm(u)), pop = seg(t, 2.9, 3.25); if (pop < 1 && typeof burbujaPantCB === 'function') burbujaPantCB(x, y, 46 * k * (1 + pop * .5), 1 - pop, t); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const u = clamp((t - .15) / .35), sc = 1 + (1 - u) * .25; ctx.globalAlpha = u; ctx.translate(W / 2, H * .2); ctx.scale(sc, sc); ctx.font = `${70 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 12 * k; ctx.strokeStyle = 'rgb(6,9,15)';
  for (const [txt, y] of [['¿UN PATO FLOTA', -76 * k], ['EN AGUA', 0], ['CON GAS?', 76 * k]]) { ctx.strokeText(txt, 0, y); ctx.fillStyle = 'rgb(170,232,255)'; ctx.fillText(txt, 0, y); }
  ctx.restore(); T0(); if (t > 2.9 && t < 3.6) onomaGO(t, 2.9, '¡PLOP!', .5, .46, '200,240,255'); fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_BS - .2) fadeTo('#000', seg(t, GANCHO_BS - .2, GANCHO_BS)); }
/* el cartel: el título, el Conde con su vaso y la llamada */
function cartelBS(t) { const a = t - (DUR_BS - CARTEL_BS), k = kBS(), cx = W / 2; fill('#07090f');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.restore();
  for (let i = 0; i < 18; i++) { const P = 5 + hsh(i, 1) * 4, ph = ((a / P + hsh(i, 2)) % 1), x = hsh(i, 3) * W + Math.sin(a + i) * 8 * k, y = H * (1.05 - ph * 1.15), r = (12 + hsh(i, 4) * 30) * k; if (typeof burbujaPantCB === 'function') burbujaPantCB(x, y, r, .8, a + i); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const u = clamp(a / .6); ctx.globalAlpha = u; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgb(170,220,255)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .08);
  ctx.font = `${92 * k}px "Bebas Neue", sans-serif`; ctx.shadowColor = 'rgba(120,220,255,.7)'; ctx.shadowBlur = 20 * k; ctx.fillStyle = 'rgb(226,244,255)'; for (const [s, y] of [['LAS BURBUJAS', .17], ['SON', .25], ['ETERNAS', .33]]) ctx.fillText(s, cx, H * y); ctx.shadowBlur = 0;
  ctx.globalAlpha = clamp((a - .8) / .6); ctx.font = `600 ${34 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(240,170,190)'; ctx.fillText('una de Ramiro Lagos', cx, H * .4);
  ctx.globalAlpha = clamp((a - 2.6) / .6); ctx.font = `700 ${30 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(214,220,240)'; ctx.fillText('Ensayando para Nochevieja.', cx, H * .8);
  ctx.globalAlpha = clamp((a - 1.6) / .5); ctx.font = `${40 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(200,240,255)'; ctx.fillText('EPISODIO COMPLETO EN EL CANAL', cx, H * .87);
  ctx.globalAlpha = clamp((a - .4) / .6); if (typeof pxPantallaMO === 'function') pxPantallaMO('conde', { happy: a > 2, bares: 12, fizz: 1, ph: Math.floor(a * 6) % 4, blink: a % 3 < .12 }, cx, H * .7, H * .24);
  ctx.restore(); T0(); fadeTo('#000', 1 - seg(a, 0, .4)); }
/* el encuadre vertical es estrecho: la regla se ve con la Tetera al centro y la patada sigue al Conde de la barandilla al poste */
function dxBS(T, ft) { if (T === TRAMOS_BS[1]) return -60; if (T.fn === sceneBandejaCB) return lerpKCB([[CBBAN.kapow + .05, 400], [CBBAN.kapow + .62, -200]], ft); return 0; }
function drawBS(t) { if (t < GANCHO_BS) return ganchoBS(t); const T = tramoBS(t); if (!T) return cartelBS(t);
  const ft = t - T.s0 + T.a; CAMDX_BS = dxBS(T, ft); T.fn(ft); CAMDX_BS = 0; if (T.fn === sceneBandejaCB || T.fn === sceneVasoCB) hudBS(ft, T.fn === sceneVasoCB ? .26 : 0);
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y el gancho y el cartel */
function eventsBS() { const E = [], P = filmEventsCB(); for (const T of TRAMOS_BS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  E.push([.4, a => psshCB(a, .9, .8)]); E.push([2.9, a => burbujaRevientaCB(a, 1.2)]); temaCondeCB(E, .2, GANCHO_BS - .1, { box: true, v: .5 });
  const c0 = DUR_BS - CARTEL_BS; E.push([c0 + .3, a => psshCB(a, .7, .6)]); temaCondeCB(E, c0 + .4, DUR_BS - .4, { mayor: true, chacha: true, v: .55 }); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_BS, vertical: true,
  CHAPTERS: [[0, '¿Un pato flota en agua con gas?'], ...TRAMOS_BS.map((T, i) => [T.s0, ['¡GLUP!', 'La regla', 'La burbuja', 'Feliz Año Nuevo', 'La patada', 'Sírvame'][i]]), [DUR_BS - CARTEL_BS, 'Las burbujas son eternas']],
  fonts: ['20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = eventsBS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitCB(), beds: (t, n) => { const T = tramoBS(t); filmBedsCB(T ? t - T.s0 + T.a : 0, n); },
  fade: t => 1 - sm((t - (DUR_BS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawBS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

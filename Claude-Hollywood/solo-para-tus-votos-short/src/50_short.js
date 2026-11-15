/* =====================================================================
   UNA FOTOCOPIA SE PRESENTA A LAS ELECCIONES · el short de «Solo para tus votos», compuesto en vertical (9:16)
   El gancho (Ramiro y su copia plastificada, lado a lado, y el sello: COMPULSADA) y, con las escenas de la película redibujadas en vertical,
   su sonido y sus diálogos exactos: «Necesito tu gabardina. Tu fedora. ...Y tu plastificadora»; la plastificadora; «Una copia no se moja»;
   «Nombre.» «Ramiro Lagos.» … «Yo no.»; y el cotejo («Pico. Sombrero. Gabardina. Coincide.» «¡Cuac!» «Cuec.» «...Casi.») hasta el ¡PAM!
   Al final, el cartel. Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kSS = () => W / 562;
/* los insertos de pantalla de la película miden por el alto (insK = H/1000): en 9:16 se salían por los lados. Aquí miden por el ancho (ver build.py) */
function insKSS() { return W / 1320; }
const GANCHO_SS = 3.7, CARTEL_SS = 6.2, SELLO_SS = 2.4;
const TRAMOS_SS = (() => { const C = SVCOP, N = SVCAN;
  const L = [[C.gabardina - .25, C.plastificadoraE + .35, sceneCopisteriaSV], [C.plastifica - .1, C.sale + 2.6, sceneCopisteriaSV], [C.agua - .1, C.nomojaE + .3, sceneCopisteriaSV],
    [N.nombre2 - .2, N.yonoE + .35, sceneCandidatosSV], [N.coincide - .25, SON_SV.pams[3] + 1.5, sceneCandidatosSV]];
  let s = GANCHO_SS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_SS = TRAMOS_SS[TRAMOS_SS.length - 1].s1 + CARTEL_SS;
const tramoSS = t => TRAMOS_SS.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_SS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: d.face === false ? false : { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* en vertical el encuadre es estrecho: la cámara se corre CAMDX_SS (en cm) y pierde descentrado (CAMTXK_SS) en los planos que lo necesiten */
let CAMDX_SS = 0, CAMTXK_SS = 1;
{ const camSet0 = camSet; camSet = function (o) { camSet0(CAMDX_SS || CAMTXK_SS !== 1 ? { ...o, x: (o.x ?? 0) + CAMDX_SS, tx: (o.tx ?? 0) * CAMTXK_SS } : o); }; }
const haloSS = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* un rótulo de Bebas con borde oscuro, que entra de golpe (un poco grande y se asienta) */
function rotuloSS(txt, y, px, col, u, o = {}) { if (u <= 0) return; const k = kSS(), sc = 1 + (1 - u) * .25; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u; ctx.translate(o.x ?? W / 2, y); ctx.scale(sc, sc);
  ctx.font = `${px * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = (o.borde ?? 12) * k; ctx.strokeStyle = 'rgb(8,9,18)'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
/* un escenario mínimo para dibujar personajes del mundo sobre un fondo liso: una lista de profundidad propia */
function tablaSS(fn) { const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
/* el gancho: Ramiro y su copia plastificada, lado a lado; a los 2,4 s cae el sello: COMPULSADA */
function ganchoSS(t) { const k = kSS(), cx = W / 2; fill('#090a14'); haloSS(cx, H * .6, W * 1.1, '60,56,120', .6);
  const u2 = clamp((t - SELLO_SS) / .3), golpe = t >= SELLO_SS ? Math.exp(-(t - SELLO_SS) * 9) : 0, ent = sm(clamp(t / .45));
  camSet({ ...cEnc(0, 500, 4.5, -24, 36 + golpe * 6 * Math.cos((t - SELLO_SS) * 46), 120, -40) });
  /* el suelo: una sombra larga bajo los dos */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(cx, H * .648, W * .46, H * .02, 0, 0, TAU); ctx.fill(); ctx.restore(); T0();
  tablaSS(put_ => { actor(put_, 'ramiro', ramTP(t, { wide: t > SELLO_SS + .15, angry: false }), -31 - (1 - ent) * 40, 0, 500, { shadow: false, noMark: true });
    copiaSV(put_, t, 31 + (1 - ent) * 40, 500, { sello: u2 > 0 ? clamp((t - SELLO_SS - .25) / .2) : 0, shadow: false, brillo: clamp((t - 1.2) / 1.1) }); });
  /* las dos etiquetas */ rotuloSS('ORIGINAL', H * .7, 38, '236,236,244', clamp((t - .7) / .25), { x: W * .27, borde: 8 }); rotuloSS('COPIA', H * .7, 38, '200,170,255', clamp((t - 1.0) / .25), { x: W * .73, borde: 8 });
  rotuloSS('UNA FOTOCOPIA', H * .1, 70, '236,236,244', clamp((t - .12) / .3));
  rotuloSS('SE PRESENTA', H * .165, 70, '236,236,244', clamp((t - .5) / .3));
  rotuloSS('A LAS ELECCIONES', H * .23, 70, '255,214,120', clamp((t - .9) / .3));
  /* el sello: grande, en pantalla, y se va para dejar ver el que queda sobre el plástico */
  if (t >= SELLO_SS - .1 && t < SELLO_SS + .75 && typeof selloPantSV === 'function') selloPantSV(t, 'COMPULSADA', { x: .66, y: .54, w: 700, u: clamp((t - SELLO_SS + .1) / .3), rot: -.12, a: 1 - seg(t, SELLO_SS + .5, SELLO_SS + .75) });
  if (t >= SELLO_SS) { onomaGO(t, SELLO_SS, '¡PAM!', .3, .36, '226,206,255'); if (t < SELLO_SS + .1) fadeTo('#fff', .18 * (1 - (t - SELLO_SS) / .1)); }
  fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_SS - .2) fadeTo('#000', seg(t, GANCHO_SS - .2, GANCHO_SS)); }
/* el cartel: el título, la Copia balanceándose y la llamada */
function cartelSS(t) { const a = t - (DUR_SS - CARTEL_SS), k = kSS(), cx = W / 2, q = typeof SON_SV !== 'undefined' ? SON_SV.tac : .6;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(10,12,30)'); g.addColorStop(.6, 'rgb(30,32,72)'); g.addColorStop(1, 'rgb(64,50,110)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0();
  haloSS(cx, H * .62, W * .9, '160,130,240', .28);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .5); ctx.fillStyle = 'rgb(206,204,230)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .08);
  ctx.shadowColor = 'rgba(8,6,30,.8)'; ctx.shadowBlur = 18 * k; ctx.shadowOffsetY = 4 * k;
  { const u1 = clamp((a - .2) / .5), u2 = clamp((a - .6) / .5); ctx.font = `${118 * k}px "Bebas Neue", sans-serif`; ctx.globalAlpha = u1; ctx.fillStyle = 'rgb(248,240,214)'; ctx.fillText('SOLO PARA', cx, H * .175 + (1 - sm(u1)) * 12 * k);
    ctx.globalAlpha = u2; ctx.fillStyle = 'rgb(255,214,120)'; ctx.fillText('TUS VOTOS', cx, H * .265 + (1 - sm(u2)) * 12 * k); }
  ctx.shadowBlur = 8 * k; ctx.globalAlpha = clamp((a - 1.2) / .6); ctx.font = `600 ${36 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(226,214,250)'; ctx.fillText('una de Ramiro Lagos', cx, H * .335);
  ctx.restore(); T0();
  /* la Copia, con su sello, balanceándose a compás (un «tac» por negra) */
  camSet(cEnc(0, 500, 6.2, -24, 150, 120, -40)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(cx, H * .745, W * .26, H * .016, 0, 0, TAU); ctx.fill(); ctx.restore(); T0();
  if (a > .3) tablaSS(put_ => copiaSV(put_, t, 0, 500, { sello: 1, shadow: false, anda: a > 1.2 && a < 4.6 ? .8 : 0, fase: Math.max(0, (a - 1.2) / q) }));
  rotuloSS('EPISODIO COMPLETO EN EL CANAL', H * .835, 41, '255,250,236', clamp((a - 2.0) / .4), { borde: 9 });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* el encuadre vertical: cuánto se corre la cámara (cm) en cada tramo, según la hora de la película */
function dxSS(T, ft) { const C = SVCOP, N = SVCAN, Z = SON_SV, i = TRAMOS_SS.indexOf(T);
  if (i === 1) return ft < Z.plast[0] + 1.0 ? -150 : 0;                                       // la plastificadora: primero la bandeja de entrada (a la izquierda); después, los rodillos y la de salida
  if (i === 3) return ft < N.ramirolagos - .12 ? -80                                           // «Nombre.»: Severino en su mostrador
    : ft < N.miran + 1.5 ? 0                                                                   // «Ramiro Lagos.»: la Copia; y el barrido de cabezas
    : ft < N.presentado - .12 ? -80 : ft < N.yono - .15 ? 50 : 0;                              // Ramiro; Lina, que pregunta; y Ramiro: «Yo no.»
  if (i === 4) return ft < N.cuacR - .12 ? -120                                                // el cotejo: Severino con su lupa y la Copia
    : ft < N.cuecC - .1 ? 60 : ft < N.compulsada - .15 ? -60                                   // «¡Cuac!»: Ramiro · «Cuec.»: la Copia
    : ft < Z.pams[3] - .5 ? -120 : -10;                                                          // Severino, que no quiere decirlo; y el sello sobre la Copia
  return 0; }
function txkSS(T, ft) { return 1; }
function drawSS(t) { if (t < GANCHO_SS) return ganchoSS(t); const T = tramoSS(t); if (!T) return cartelSS(t);
  const ft = t - T.s0 + T.a; CAMDX_SS = window.DXP ?? dxSS(T, ft); CAMTXK_SS = window.TXP ?? txkSS(T, ft); T.fn(ft); CAMDX_SS = 0; CAMTXK_SS = 1;
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y el gancho y el cartel */
function eventsSS() { const E = [], P = filmEventsSV(); for (const T of TRAMOS_SS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  temaCopiaSV(E, .15, SELLO_SS - .05, { sinTema: true, v: .9 }); E.push([SELLO_SS, a => compulsaSV(a, 1.1)]);
  const c0 = DUR_SS - CARTEL_SS, q = SON_SV.tac; temaCopiaSV(E, c0 + .25, DUR_SS - .4, { v: .6 }); for (let i = 1; c0 + 1.2 + i * q < c0 + 4.6; i++) E.push([c0 + 1.2 + i * q, a => tacSV(a, .9, i)]); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_SS, vertical: true,
  CHAPTERS: [[0, 'Una fotocopia se presenta'], ...TRAMOS_SS.map((T, i) => [T.s0, ['Tu plastificadora', 'La plastificadora', 'No se moja', 'Ramiro Lagos', 'Compulsada'][i]]), [DUR_SS - CARTEL_SS, 'Solo para tus votos']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = eventsSS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitSV(), beds: (t, n) => { const T = tramoSS(t); filmBedsSV(T ? t - T.s0 + T.a : SVTTL.A + 2, n); },
  fade: t => 1 - sm((t - (DUR_SS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawSS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

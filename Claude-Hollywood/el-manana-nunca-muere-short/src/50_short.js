/* =====================================================================
   YA NO MANDA NADIE. ¿POR QUÉ SIGUEN YENDO? · el short de «El mañana nunca muere», compuesto en vertical (9:16)
   El gancho (la tarjeta de fichar y el sello que cae: «MAÑANA · 8:00») y, con las escenas de la película redibujadas en vertical, su sonido
   y sus diálogos exactos: la cola («¿Quién manda hoy?» «No pone.» «¿Y qué hacemos?» «Lo de ayer.»), Lina subida al banco («¿Es una orden?»
   … «Entonces no hay circular.»), «Quien firma, manda» (y la silla de Dirección, que viene sola) y la Torre soltando tres mil aviones de papel.
   Al final, el cartel. Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kMS = () => W / 562;
const GANCHO_MS = 3.7, CARTEL_MS = 6.4, SELLO_MS = 2.35;
const TRAMOS_MS = (() => { const P = MNPRO, R = MNREL, O = MNOFI, A = MNAVI;
  const L = [[P.quien - .25, P.ayerE + .9, scenePrologoMN], [R.companeros - .2, R.nocircularE + .7, sceneRelojMN], [O.firmoyo - .2, O.suSillaE + .35, sceneOficinaMN], [A.tresmil - 2.6, A.conamorE + .5, sceneAvionesMN]];
  let s = GANCHO_MS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_MS = TRAMOS_MS[TRAMOS_MS.length - 1].s1 + CARTEL_MS;
const tramoMS = t => TRAMOS_MS.find(T => t >= T.s0 && t < T.s1) || null;
/* la megafonía no tiene cara (en la película lo hace 30_comun.js sobre su DLG, que aquí es DLG_PELI) */
for (const d of DLG_PELI) if (d.who === 'megafonia') d.face = false;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_MS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: d.face === false ? false : { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* en vertical el encuadre es estrecho: la cámara se corre CAMDX_MS (en cm) en los planos que lo necesiten (dxMS) */
let CAMDX_MS = 0, CAMTXK_MS = 1;   /* CAMTXK_MS: cuánto queda del descentrado (tx) de las cámaras oblicuas, pensado para 16:9 */
{ const camSet0 = camSet; camSet = function (o) { camSet0(CAMDX_MS || CAMTXK_MS !== 1 ? { ...o, x: (o.x ?? 0) + CAMDX_MS, tx: (o.tx ?? 0) * CAMTXK_MS } : o); }; }
/* un sprite del elenco en pantalla, centrado en cx con los pies en by, sin suavizar */
function spriteMS(id, f, cx, by, alto, o = {}) { const c = elencoCanvas(id, f), cell = Math.max(1, Math.round(alto / c.height)), w = c.width * cell, h = c.height * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(cx, by - h / 2); ctx.rotate(o.rot || 0);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = cell * 5; } ctx.drawImage(c, -w / 2, -h / 2, w, h); ctx.restore(); T0(); return { w, h, cell }; }
const haloMS = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* un rótulo de Bebas con borde oscuro, que entra de golpe (un poco grande y se asienta) */
function rotuloMS(txt, y, px, col, u) { if (u <= 0) return; const k = kMS(), sc = 1 + (1 - u) * .25; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u; ctx.translate(W / 2, y); ctx.scale(sc, sc);
  ctx.font = `${px * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 12 * k; ctx.strokeStyle = 'rgb(10,10,18)'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
/* el gancho: la tarjeta de fichar de la becaria 48, la pregunta y, a los 2,35 s, el sello: «MAÑANA · 8:00» */
function ganchoMS(t) { const k = kMS(), cx = W / 2; fill('#0a0a12'); haloMS(cx, H * .58, W * 1.05, '70,58,112', .62);
  const se = clamp((t - SELLO_MS) / .16), golpe = t >= SELLO_MS + .12 ? Math.exp(-(t - SELLO_MS - .12) * 9) : 0;
  /* la tarjeta mide por el alto (insK): en 9:16 se le da el ancho en px/k para que ocupe media pantalla; con el golpe del sello, tiembla */
  tarjetaPantMN(t, { n: 48, sello: se, a: clamp(t / .3), x: .5 + Math.sin(t * 70) * .004 * golpe, y: .585 + (1 - sm(clamp(t / .5))) * .03 + golpe * .006, w: 262, rot: -.05 });
  rotuloMS('YA NO MANDA NADIE.', H * .095, 62, '236,236,244', clamp((t - .12) / .3));
  rotuloMS('¿POR QUÉ SIGUEN YENDO?', H * .16, 62, '255,214,120', clamp((t - 1.1) / .3));
  if (t >= SELLO_MS + .1) onomaGO(t, SELLO_MS + .1, '¡CLAC!', .76, .47, '214,170,255');
  fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_MS - .2) fadeTo('#000', seg(t, GANCHO_MS - .2, GANCHO_MS)); }
/* el cartel: el cielo del alba lleno de aviones de papel, el título, la 48 y la llamada */
function cartelMS(t) { const a = t - (DUR_MS - CARTEL_MS), k = kMS(), cx = W / 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(34,40,84)'); g.addColorStop(.45, 'rgb(112,84,140)'); g.addColorStop(.75, 'rgb(236,146,128)'); g.addColorStop(1, 'rgb(255,208,140)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0();
  haloMS(cx, H * .86, W * 1.1, '255,226,170', .5);
  bandadaPantMN(a + 6, 0, { n: 520, de: [.1, .55, .9, .95], hacia: [.35, -1], dur: 9, prof: .5, seed: 31, max: 70 });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .5); ctx.fillStyle = 'rgb(226,220,236)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .08);
  ctx.shadowColor = 'rgba(20,16,50,.75)'; ctx.shadowBlur = 18 * k; ctx.shadowOffsetY = 4 * k;
  { const u1 = clamp((a - .2) / .6), u2 = clamp((a - .7) / .6); ctx.globalAlpha = u1; ctx.fillStyle = 'rgb(255,240,206)'; ctx.font = `italic ${104 * k}px "Playfair Display", serif`; ctx.fillText('El mañana', cx, H * .185 + (1 - sm(u1)) * 12 * k);
    ctx.globalAlpha = u2; ctx.fillStyle = 'rgb(255,214,120)'; ctx.font = `700 ${78 * k}px "Playfair Display", serif`; ctx.fillText('nunca muere', cx, H * .275 + (1 - sm(u2)) * 12 * k); }
  ctx.shadowBlur = 8 * k; ctx.globalAlpha = clamp((a - 1.3) / .6); ctx.font = `600 ${36 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(255,226,214)'; ctx.fillText('una de Ramiro Lagos', cx, H * .345);
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.globalAlpha = clamp((a - 2.1) / .5); ctx.font = `${42 * k}px "Bebas Neue", sans-serif`; ctx.lineJoin = 'round'; ctx.lineWidth = 9 * k; ctx.strokeStyle = 'rgb(58,26,58)'; ctx.strokeText('EPISODIO COMPLETO EN EL CANAL', cx, H * .835); ctx.fillStyle = 'rgb(255,250,236)'; ctx.fillText('EPISODIO COMPLETO EN EL CANAL', cx, H * .835); ctx.restore(); T0();
  /* la 48 mira pasar los aviones; uno, grande, le sale de la mano */
  const sal = clamp((a - 1.5) / 2.6); spriteMS('b48', { happy: a > 1.5, blink: a % 3.1 < .12, sinCorbata: true }, cx, H * .77 - Math.max(0, Math.sin(a * 2.1)) * 4 * k, H * .27, { a: clamp((a - .3) / .5) });
  if (sal > 0 && sal < 1) avionPantMN(cx + lerp(40, 330, sal) * k, H * (.61 - .3 * sal) + Math.sin(a * 3) * 8 * k, lerp(90, 46, sal) * k, -.5 - sal * .2, { col: 4, a: clamp((1 - sal) * 4) });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* el encuadre vertical: cuánto se corre la cámara (cm) en cada tramo, según la hora de la película */
function dxMS(T, ft) { const P = MNPRO, R = MNREL, O = MNOFI;
  if (T.fn === scenePrologoMN) return ft < P.hacemos - .15 ? -150 : ft < P.ayer - .15 ? -58 : ft < P.ayerE + .12 ? -212 : 80;   // los dos de la fila; el que pregunta; el que contesta; la fila desde arriba
  if (T.fn === sceneRelojMN) { if (ft >= R.miran - .12 && ft < R.orden - .12) return 480;                                        // el general: Lina en el banco y la fila, que la mira
    if (ft >= R.direccion - .12 && ft < R.nohay - .12) return 41;                                                                // «Dirección.»: el blanco
    return (ft >= R.orden - .12 && ft < R.noticia - .15) || (ft >= R.circular - .15 && ft < R.firma - .15) || ft >= R.nocircular - .15 ? -43 : 0; }   // el becario que pregunta
  if (T.fn === sceneOficinaMN) { const c1 = O.silla - .05, c2 = SON_MN.ruedas[1] + .1;
    if (ft >= O.giran - .02 && ft < O.manda - .15) return 30;                                                                    // todas las cabezas: Lina y Fermín
    if (ft >= c1 && ft < c2) return Math.max(40, 320 - (ft - O.silla - .17) * 125);                                              // la cámara sigue a la silla, que entra rodando
    if (ft >= c2) return lerp(80, -75, sm(seg(ft, O.suSillaE - 1.75, O.suSillaE - .85))); }                                      // la silla, esperando; y Lina, que la mira
  return 0; }
/* las cámaras oblicuas descentran la fuga (tx) para una pantalla ancha: en 9:16 el general del vestíbulo enseñaba el borde del decorado */
function txkMS(T, ft) { return T.fn === sceneRelojMN && ft >= MNREL.miran - .12 && ft < MNREL.orden - .12 ? .35 : 1; }
function drawMS(t) { if (t < GANCHO_MS) return ganchoMS(t); const T = tramoMS(t); if (!T) return cartelMS(t);
  const ft = t - T.s0 + T.a; CAMDX_MS = window.DXP ?? dxMS(T, ft); CAMTXK_MS = window.TXP ?? txkMS(T, ft); T.fn(ft); CAMDX_MS = 0; CAMTXK_MS = 1;
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y el gancho y el cartel */
function eventsMS() { const E = [], P = filmEventsMN(); for (const T of TRAMOS_MS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  hiloMusicalMN(E, .15, SELLO_MS - .1, { v: 1.5 }); E.push([SELLO_MS + .1, a => { pamMN(a, 1.6); clacMN(a, 1.5); }]);
  const c0 = DUR_MS - CARTEL_MS; temaLinaMN(E, c0 + .25, DUR_MS - .3, { forma: [0, 1, 6, 7], una: true, vel: 1.1, v: .8, cuerdas: .6, caja: .3 }); E.push([c0 + 1.6, a => avionSndMN(a, 1.1)]); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_MS, vertical: true,
  CHAPTERS: [[0, 'Ya no manda nadie'], ...TRAMOS_MS.map((T, i) => [T.s0, ['Lo de ayer', '¿Es una orden?', 'Quien firma, manda', 'Tres mil'][i]]), [DUR_MS - CARTEL_MS, 'El mañana nunca muere']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|Abriendo el Club|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = eventsMS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitMN(), beds: (t, n) => { const T = tramoMS(t); filmBedsMN(T ? t - T.s0 + T.a : MNTTL.A + 2, n); },
  fade: t => 1 - sm((t - (DUR_MS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawMS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

/* =====================================================================
   UNA FOTOCOPIA NO SE MOJA · el short de «Sin tiempo para marchitarse», compuesto en vertical (9:16)
   El gancho (el clavel mustio en su vaso, casi sin agua, sobre gris: «SU CLAVEL SE MARCHITA… Y EN SU CIUDAD NO ENTRA NI UNA GOTA») y, con las
   escenas de la película redibujadas en vertical, su sonido y sus diálogos exactos: la planta 30 («Todo lo plastificado tiene una esquina.
   ...No debí decirlo.»; el café, ¡TIC!, entra la lluvia, «¡El vaso! ¡No llego!», «Una copia no se moja.», tac, tac, tac, «Yo me mojo.»,
   «Para eso sí.») y el epílogo («...Huele.», el silencio, «...¿A qué?», «No lo sé. ...A lunes.»). Al final, el cartel.
   Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kSS = () => W / 562;
/* los insertos de pantalla de la película miden por el alto (insK = H/1000): en 9:16 se salían por los lados. Aquí miden por el ancho (ver build.py) */
function insKSS() { return W / 1000; }
const GANCHO_SS = 4.6, CARTEL_SS = 6.6;
const TRAMOS_SS = (() => { const G = MTGOT, X = MTEPI;
  const L = [[G.todotiene - .2, G.paraesosiE + .45, sceneGotaMT], [X.huele - .2, X.alunesE + .35, sceneEpilogoMT]];
  let s = GANCHO_SS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_SS = TRAMOS_SS[TRAMOS_SS.length - 1].s1 + CARTEL_SS;
const tramoSS = t => TRAMOS_SS.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_SS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: d.face === false ? false : { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* EN VERTICAL EL ENCUADRE ES ESTRECHO: la cámara se corre CAMDX_SS (cm) y, si hace falta que quepan dos, se aleja (CAMZK_SS < 1).
   Para saber adónde: cada personaje anota dónde está (POSX_SS, POSZ_SS) y la cámara de la película, hacia dónde miraba */
const psSS = z => CAMZM_SS * FOC / Math.max(1, z - CAMZ_SS);
let CAMDX_SS = 0, CAMZK_SS = 1, CAMTY_SS = 0, CAMX_SS = 0, CAMZ_SS = 0, CAMZM_SS = 1, POSX_SS = {}, POSZ_SS = {};
{ const camSet0 = camSet; camSet = function (o) { CAMX_SS = o.x ?? 0; CAMZ_SS = o.z ?? 0; CAMZM_SS = o.zoom ?? 1;
  camSet0(CAMDX_SS || CAMZK_SS !== 1 || CAMTY_SS ? { ...o, x: (o.x ?? 0) + CAMDX_SS, zoom: (o.zoom ?? 1) * CAMZK_SS, ty: (o.ty ?? 0) * CAMZK_SS + CAMTY_SS, tx: (o.tx ?? 0) * CAMZK_SS } : o); }; }
/* (las llamadas de prueba con `noMark` no pintan: no cuentan; y solo cuenta quien sale en el plano horizontal de la película) */
{ const anota = (id, x, z, o) => { if (o && o.noMark) return; if (Math.abs(x - CAMX_SS) > 889 / Math.max(.05, psSS(z))) return; if (POSX_SS[id] == null) { POSX_SS[id] = x; POSZ_SS[id] = z; } };
  const b0 = blasMT; blasMT = function (put_, t, f, x, z, o) { anota('blas', x + ((o && o.dx) || 0), z, o); return b0(put_, t, f, x, z, o); };
  const c0 = copiaMT; copiaMT = function (put_, t, x, z, o) { anota('copia', x + ((o && o.dx) || 0), z, o); return c0(put_, t, x, z, o); }; }
const haloSS = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* un rótulo de Bebas con borde oscuro, que entra de golpe (un poco grande y se asienta) */
function rotuloSS(txt, y, px, col, u, o = {}) { if (u <= 0) return; const k = kSS(), sc = 1 + (1 - u) * .25; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u * (o.a ?? 1); ctx.translate(o.x ?? W / 2, y); ctx.scale(sc, sc); if (o.rot) ctx.rotate(o.rot);
  ctx.font = `${px * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = (o.borde ?? 12) * k; ctx.strokeStyle = 'rgb(8,9,18)'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
/* un escenario mínimo para dibujar en el mundo sobre un fondo liso: una lista de profundidad propia */
function tablaSS(fn) { const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
function fondoSS(c0, c1, c2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(.6, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function sueloSS(y, rx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(W / 2, y, rx, H * .015, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* la lluvia por detrás, en gris: rayas finas que bajan (función del tiempo) */
function lluviaSS(t, a) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(200,210,226,${.22 * a})`; ctx.lineWidth = Math.max(1, W / 500);
  for (let i = 0; i < 70; i++) { const x = (hsh(i, 3) * 1.1 - .05) * W, v = .9 + hsh(i, 5) * .6, y = ((t * v + hsh(i, 7)) % 1) * H * 1.1 - H * .05, l = H * (.03 + .03 * hsh(i, 9)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - l * .08, y + l); ctx.stroke(); }
  ctx.restore(); T0(); }
/* el gancho: el clavel mustio en su vaso casi vacío, sobre gris, con la lluvia detrás; cae un pétalo */
function ganchoSS(t) { const cx = W / 2;
  fondoSS('rgb(30,32,38)', 'rgb(58,60,66)', 'rgb(40,41,46)'); lluviaSS(t, 1); haloSS(cx, H * .55, W * .8, '255,240,236', .12);
  camSet(cEnc(0, 500, 13, -6, 60, 120, -14)); sueloSS(H * .6, W * .3);
  if (typeof vasoMT === 'function') tablaSS(put_ => put_(500, () => vasoMT(0, 0, 500, { nivel: .09, mustio: .62, petalos: 2, cae: 2.4, caeA: [9, 0, 500], fino: true, t })));
  rotuloSS('SU CLAVEL', H * .1, 96, '255,246,226', clamp((t - .1) / .3));
  rotuloSS('SE MARCHITA…', H * .185, 92, '255,150,150', clamp((t - .6) / .3));
  rotuloSS('Y EN SU CIUDAD', H * .77, 70, '255,246,226', clamp((t - 1.9) / .3));
  rotuloSS('NO ENTRA NI UNA GOTA', H * .845, 80, '150,200,255', clamp((t - 2.6) / .3));
  fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_SS - .2) fadeTo('#000', seg(t, GANCHO_SS - .2, GANCHO_SS)); }
/* el cartel: el título, Blas y la Copia a los lados del clavel, ya derecho y con agua, y la llamada */
function cartelSS(t) { const a = t - (DUR_SS - CARTEL_SS), k = kSS(), cx = W / 2;
  fondoSS('rgb(24,26,34)', 'rgb(52,54,64)', 'rgb(70,58,60)'); haloSS(cx, H * .62, W * .9, '255,226,214', .2);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .5); ctx.fillStyle = 'rgb(220,220,226)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .075);
  ctx.shadowColor = 'rgba(8,8,16,.85)'; ctx.shadowBlur = 16 * k; ctx.shadowOffsetY = 4 * k;
  { const u1 = clamp((a - .2) / .5), u2 = clamp((a - .6) / .5); ctx.font = `${96 * k}px "Bebas Neue", sans-serif`; ctx.globalAlpha = u1; ctx.fillStyle = 'rgb(236,236,240)'; ctx.fillText('SIN TIEMPO PARA', cx, H * .165 + (1 - sm(u1)) * 12 * k);
    ctx.globalAlpha = u2; ctx.fillStyle = 'rgb(255,120,128)'; ctx.fillText('MARCHITARSE', cx, H * .245 + (1 - sm(u2)) * 12 * k); }
  ctx.shadowBlur = 8 * k; ctx.globalAlpha = clamp((a - 1.2) / .6); ctx.font = `600 ${36 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(240,236,230)'; ctx.fillText('una de Ramiro Lagos', cx, H * .315);
  ctx.restore(); T0();
  camSet(cEnc(0, 500, 3.9, -24, 120, 120, -40)); sueloSS(H * .728, W * .42);
  if (a > .3) tablaSS(put_ => { if (typeof blasMT === 'function') blasMT(put_, t, { happy: true }, -42, 500, { flip: true, shadow: false });
    if (typeof copiaMT === 'function') copiaMT(put_, t, 46, 500, { mojada: .8, shadow: false });
    if (typeof vasoMT === 'function') put_(499, () => vasoMT(4, 0, 499, { nivel: 1, mustio: .15, petalos: 2, tallo: .8, gota: [a > 3 ? DUR_SS - CARTEL_SS + 3.4 : -9], t })); });
  rotuloSS('EPISODIO COMPLETO EN EL CANAL', H * .835, 41, '255,250,236', clamp((a - 2.0) / .4), { borde: 9 });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* EL ENCUADRE VERTICAL: si hay alguien con la línea del guion y está en el cuadro, la cámara va con él; si no, la cámara se pone entre los dos
   y se aleja lo justo para que quepan; y si no hay nadie en el cuadro (un plano corto de la esquina, del vaso, de un letrero), no se mueve */
function planSS(T, ft) { if (T.fn === sceneGotaMT && ft >= MTGOT.tic - 1.4 && ft < MTGOT.chorro + 2.6) return 0;   /* el ¡TIC! y el chorro: el plano de la esquina, tal cual (la esquina queda en el centro del plano horizontal) */
  const d = DLG_PELI.find(q => ft >= q.t - .12 && ft < (q.end ?? q.t + 2) + .15 && q.who !== 'megafonia'); return d ? { s: d.who, otro: { m: ['blas', 'copia'] } } : { m: ['blas', 'copia'] }; }
function encuadreSS(pl) { if (pl.x != null) return [pl.x - CAMX_SS, 1, 0]; let p = pl; if (p.s != null && POSX_SS[p.s] == null) p = p.otro || {};
  if (p.s != null) return [POSX_SS[p.s] - CAMX_SS, 1, 0];
  const A = (p.m || []).filter(id => POSX_SS[id] != null);
  if (A.length === 1) return [POSX_SS[A[0]] - CAMX_SS, 1, 0];
  if (A.length === 2) { const a = POSX_SS[A[0]], b = POSX_SS[A[1]], cabe = 562 / Math.max(.1, psSS((POSZ_SS[A[0]] + POSZ_SS[A[1]]) / 2)); return [(a + b) / 2 - CAMX_SS, Math.min(1, cabe / (Math.abs(b - a) + 84)), -64]; }
  return [0, 1, 0]; }
function drawSS(t) { if (t < GANCHO_SS) return ganchoSS(t); const T = tramoSS(t); if (!T) return cartelSS(t);
  const ft = t - T.s0 + T.a, pl = window.DXP ?? planSS(T, ft);
  /* se dibuja una vez para saber dónde está cada uno (todo es función del tiempo: no deja rastro) y otra, ya encuadrada */
  CAMDX_SS = 0; CAMZK_SS = 1; CAMTY_SS = 0; POSX_SS = {}; POSZ_SS = {}; if (typeof pl !== 'number') T.fn(ft); const [dx, zk, ty] = typeof pl === 'number' ? [pl, 1, 0] : encuadreSS(pl);
  CAMDX_SS = dx; CAMZK_SS = zk; CAMTY_SS = ty ?? 0; POSX_SS = {}; POSZ_SS = {}; T.fn(ft); CAMDX_SS = 0; CAMZK_SS = 1; CAMTY_SS = 0;
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short. Las voces se preparan a la hora de la película
   (BL_PELI) para que la música las retoque como en la película (la megafonía por bocina, Blas más presente, la subida de «¿A qué?»), y luego se mueven */
let BL_PELI = [];
function eventsSS() { const E = [], B0 = FILM.bleeps; FILM.bleeps = BL_PELI; const P = filmEventsMT(); FILM.bleeps = B0;
  for (const T of TRAMOS_SS) { for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
    for (const b of BL_PELI) if (!b.mute && b.t >= T.a && b.t < T.b - .3) E.push([b.t - T.a + T.s0, a => bleep(a, b)]); }
  /* el gancho: la lluvia sorda detrás del plástico y el pétalo; el cartel: el tema de la Copia y una gota en el vaso */
  if (typeof sonLluviaPlastMT === 'function') for (let k = 0; k < 4; k++) E.push([.05 + k * 1.1, a => sonLluviaPlastMT(a, .9, k * 13, 12)]);
  temaCopiaSV(E, .05, GANCHO_SS - .1, { una: true, v: .34, pedal: false });   /* su tema, debajo */
  if (typeof sonPetaloNC === 'function') E.push([3.9, a => sonPetaloNC(a, 1)]);
  const c0 = DUR_SS - CARTEL_SS + .3; temaCopiaSV(E, c0, DUR_SS - .3, { una: true, v: .4, pedal: false });
  if (typeof sonPlicMT === 'function') E.push([DUR_SS - CARTEL_SS + 3.4, a => sonPlicMT(a, .8, 1, 3)]);
  return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_SS, vertical: true,
  CHAPTERS: [[0, 'Una fotocopia no se moja'], ...TRAMOS_SS.map((T, i) => [T.s0, ['Yo me mojo', '¿A qué?'][i]]), [DUR_SS - CARTEL_SS, 'Sin tiempo para marchitarse']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG); BL_PELI = dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => eventsSS(),
  /* los lechos van por lugar: en el gancho, la planta 30 antes de la lluvia; en el cartel, el del cartel de la película */
  audioInit: () => filmAudioInitMT(), beds: (t, n) => { const T = tramoSS(t); filmBedsMT(T ? t - T.s0 + T.a : t < GANCHO_SS ? MTGOT.A + 2 : MTCAR.A + 2, n); },
  fade: t => 1 - sm((t - (DUR_SS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawSS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

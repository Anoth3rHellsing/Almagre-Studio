/* =====================================================================
   HAY UN TOPO · el short de «Panorama para mordisquear», compuesto en vertical (9:16)
   El gancho (el esqueje de clavel en su maceta, y un conejo de melena que se lo come hoja a hoja: «ALGUIEN SE ESTÁ COMIENDO SU PLANTA… Y ÉL
   ES DETECTIVE») y, con las escenas de la película redibujadas en vertical, su sonido y sus diálogos exactos: las once (Ramiro se duerme al sol,
   «Los conejos comemos mucho», crunch, «...Faltan dos hojas.»), las dos (los tres mordiscos a su espalda, «...Hay un topo.» «Ramiro. Es un
   palito.»), el bar («Lagos. Ramiro Lagos.» «Ya lo sé. Tequila.»; el vaso deslizado: «Un vaso. Con gas.» «Del estanque.») y la confesión bajo
   la lámpara («Fui yo.» «Lechuga de foto. Zanahoria compulsada.»). Al final, el cartel.
   Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kSS = () => W / 562;
const GANCHO_SS = 4.6, CARTEL_SS = 6.6;
const TRAMOS_SS = (() => { const O = MQONCE, D = MQDOS, B = MQBAR, N = MQNUEVE;
  const L = [[O.durmio - .2, O.faltanE + .35, sceneOnceMQ], [D.nibble3 - .3, D.palitoE + .4, sceneDosMQ], [B.lagos - .3, B.tequilaE + .4, sceneBarMQ],
    [B.congas - .2, B.estanqueE + .35, sceneBarMQ], [N.orejas - .15, N.compulsadaE + .4, sceneNueveMQ]];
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
let CAMDX_SS = 0, CAMZK_SS = 1, CAMTY_SS = 0, CAMX_SS = 0, CAMZ_SS = 0, CAMZM_SS = 1, CAMTX_SS = 0, POSX_SS = {}, POSZ_SS = {};
{ const camSet0 = camSet; camSet = function (o) { CAMX_SS = o.x ?? 0; CAMZ_SS = o.z ?? 0; CAMZM_SS = o.zoom ?? 1; CAMTX_SS = o.tx ?? 0;
  camSet0(CAMDX_SS || CAMZK_SS !== 1 || CAMTY_SS ? { ...o, x: (o.x ?? 0) + CAMDX_SS, zoom: (o.zoom ?? 1) * CAMZK_SS, ty: (o.ty ?? 0) * CAMZK_SS + CAMTY_SS, tx: (o.tx ?? 0) * CAMZK_SS } : o); }; }
/* dónde cae x (a la profundidad z) respecto del centro del plano horizontal, en cm de esa profundidad (los planos con tx no están centrados) */
const relSS = (x, z) => x - CAMX_SS + CAMTX_SS / Math.max(.05, psSS(z));
/* (las llamadas de prueba con `noMark` no pintan: no cuentan; y solo cuenta quien sale en el plano horizontal de la película) */
{ const anota = (id, x, z, o) => { if (o && o.noMark) return; if (Math.abs(relSS(x, z)) > 889 / Math.max(.05, psSS(z))) return; if (POSX_SS[id] == null) { POSX_SS[id] = x; POSZ_SS[id] = z; } };
  const t0 = tequilaMQ; tequilaMQ = function (put_, t, f, x, z, o) { anota('tequila', x, z, o); return t0(put_, t, f, x, z, o); };
  const r0 = ramiroMQ; ramiroMQ = function (put_, t, x, z, o) { anota('ramiro', x, z, o); return r0(put_, t, x, z, o); };
  const m0 = macetaMQ; macetaMQ = function (x, y, z, o) { anota('maceta', x, z, o); return m0(x, y, z, o); };
  const vb0 = vasoBarMQ; vasoBarMQ = function (x, y, z, o) { const R = vb0(x, y, z, o); anota('vaso', R && R.x != null ? R.x : x, z, o); return R; };
  const v0 = vecTP; vecTP = function (put_, t, id, f, x, z, o) { if (id !== 'ramiro') anota(id, x, z, o); return v0(put_, t, id, f, x, z, o); }; }
const haloSS = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* un rótulo de Bebas con borde oscuro, que entra de golpe (un poco grande y se asienta) */
function rotuloSS(txt, y, px, col, u, o = {}) { if (u <= 0) return; const k = kSS(), sc = 1 + (1 - u) * .25; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u * (o.a ?? 1); ctx.translate(o.x ?? W / 2, y); ctx.scale(sc, sc); if (o.rot) ctx.rotate(o.rot);
  ctx.font = `${px * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = (o.borde ?? 12) * k; ctx.strokeStyle = 'rgb(8,9,18)'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
/* un escenario mínimo para dibujar en el mundo sobre un fondo liso: una lista de profundidad propia */
function tablaSS(fn) { const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
function fondoSS(c0, c1, c2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(.6, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function sueloSS(y, rx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(W / 2, y, rx, H * .015, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* los mordiscos del gancho: el conejo se inclina, muerde, mastica; la planta pierde una hoja cada vez */
const MORD_SS = [1.2, 2.2, 3.2];
/* el gancho: el esqueje en su maceta, sobre el banco; el conejo, al lado, se lo come hoja a hoja */
function ganchoSS(t) { const cx = W / 2;
  fondoSS('rgb(120,168,204)', 'rgb(214,196,160)', 'rgb(150,116,82)'); haloSS(cx, H * .5, W * .9, '255,246,220', .25);
  camSet(cEnc(0, 500, 8.2, -22, 60, 120, -30)); sueloSS(H * .585, W * .4);
  const muerde = MORD_SS.reduce((m, c) => Math.max(m, pulsoTP(t, c - .3, c + .3, .12, .15)), 0), mastica = MORD_SS.some(c => t > c + .2 && t < c + .85) ? 1 : 0;
  tablaSS(put_ => { if (typeof macetaMQ === 'function') put_(500, () => macetaMQ(-12, 0, 500, { hojas: 0, mordisco: MORD_SS, lado: 1, fino: true, t }));
    if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, { blink: Math.floor(t * 1.3) % 4 === 3 }, 25 - 3 * muerde, 501, { sentado: 1, mordisquea: muerde, mastica, shadow: false, noMark: true }); });
  rotuloSS('ALGUIEN SE ESTÁ COMIENDO', H * .09, 54, '255,246,226', clamp((t - .1) / .3));
  rotuloSS('SU PLANTA…', H * .165, 96, '160,230,150', clamp((t - .6) / .3));
  rotuloSS('Y ÉL', H * .79, 72, '255,246,226', clamp((t - 2.0) / .3));
  rotuloSS('ES DETECTIVE', H * .865, 96, '255,210,90', clamp((t - 2.6) / .3));
  fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_SS - .2) fadeTo('#000', seg(t, GANCHO_SS - .2, GANCHO_SS)); }
/* el cartel: el neón del título sobre la noche, Ramiro y Tequila a los lados del palito, y la llamada */
function cartelSS(t) { const a = t - (DUR_SS - CARTEL_SS), k = kSS(), cx = W / 2;
  fondoSS('rgb(14,12,20)', 'rgb(40,24,34)', 'rgb(60,34,40)'); haloSS(cx, H * .2, W * .9, '255,60,80', .18 * clamp(a / .8)); haloSS(cx, H * .64, W * .8, '255,220,200', .16);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .5); ctx.fillStyle = 'rgb(220,220,226)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .075);
  /* el título, en neón rojo de letra de mano: se enciende palabra a palabra */
  ctx.shadowColor = 'rgba(255,50,70,.9)'; ctx.shadowBlur = 22 * k;
  { const u1 = clamp((a - .2) / .25), u2 = clamp((a - .7) / .25), fl = (u, s) => u * (a < s + .3 ? (Math.sin(a * 90) > -.3 ? 1 : .35) : 1);
    ctx.font = `700 ${92 * k}px "Caveat", cursive`; ctx.globalAlpha = fl(u1, .2); ctx.fillStyle = 'rgb(255,150,160)'; ctx.fillText('Panorama para', cx, H * .165);
    ctx.globalAlpha = fl(u2, .7); ctx.fillText('mordisquear', cx, H * .245); }
  ctx.shadowColor = 'rgba(8,8,16,.85)'; ctx.shadowBlur = 8 * k; ctx.globalAlpha = clamp((a - 1.2) / .6); ctx.font = `600 ${36 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(240,236,230)'; ctx.fillText('una de Ramiro Lagos', cx, H * .315);
  ctx.restore(); T0();
  camSet(cEnc(0, 500, 3.6, -24, 120, 120, -40)); sueloSS(H * .728, W * .42);
  if (a > .3) tablaSS(put_ => { if (typeof ramiroMQ === 'function') ramiroMQ(put_, t, -46, 500, { flip: true, shadow: false, noMark: true });
    if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, { happy: a > 3 }, 48, 500, { sentado: 1, shadow: false, noMark: true, orejas: a > 3 ? .5 : 0 });
    if (typeof macetaMQ === 'function') put_(499, () => macetaMQ(4, 0, 499, { hojas: 0, lado: 1, t })); });
  rotuloSS('EPISODIO COMPLETO EN EL CANAL', H * .835, 41, '255,250,236', clamp((a - 2.0) / .4), { borde: 9 });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* EL ENCUADRE VERTICAL: en el banco, siempre los dos (y la planta, que está entre ellos: el chiste es que él no ve lo que ella pierde); en el
   bar, quien habla; y si no hay nadie en el cuadro (un plano del vaso, de la pared), la cámara no se mueve */
const DOS_SS = { m: ['ramiro', 'tequila', 'maceta'] };
function planSS(T, ft) { const d = DLG_PELI.find(q => ft >= q.t - .12 && ft < (q.end ?? q.t + 2) + .15);
  if (T.fn === sceneOnceMQ || T.fn === sceneDosMQ) return d && d.who === 'rosa' ? { s: 'rosa', otro: DOS_SS } : DOS_SS;
  return d ? { s: d.who, otro: DOS_SS } : { m: ['ramiro', 'tequila', 'vaso'] }; }
function encuadreSS(pl) { if (pl.x != null) return [pl.x - CAMX_SS, 1, 0]; let p = pl; if (p.s != null && POSX_SS[p.s] == null) p = p.otro || {};
  const rel = id => relSS(POSX_SS[id], POSZ_SS[id]);
  if (p.s != null) return [rel(p.s), 1, 0];
  const A = (p.m || []).filter(id => POSX_SS[id] != null);
  if (A.length === 1) return [rel(A[0]), 1, 0];
  if (A.length >= 2) { const xs = A.map(rel), a = Math.min(...xs), b = Math.max(...xs), zm = A.reduce((s, id) => s + POSZ_SS[id], 0) / A.length, cabe = 562 / Math.max(.1, psSS(zm)); return [(a + b) / 2, Math.min(1, cabe / (b - a + 84)), -64]; }
  return [0, 1, 0]; }
function drawSS(t) { if (t < GANCHO_SS) return ganchoSS(t); const T = tramoSS(t); if (!T) return cartelSS(t);
  const ft = t - T.s0 + T.a, pl = window.DXP ?? planSS(T, ft);
  /* se dibuja una vez para saber dónde está cada uno (todo es función del tiempo: no deja rastro) y otra, ya encuadrada */
  CAMDX_SS = 0; CAMZK_SS = 1; CAMTY_SS = 0; POSX_SS = {}; POSZ_SS = {}; if (typeof pl !== 'number') T.fn(ft); const [dx, zk, ty] = typeof pl === 'number' ? [pl, 1, 0] : encuadreSS(pl);
  CAMDX_SS = dx; CAMZK_SS = zk; CAMTY_SS = ty ?? 0; POSX_SS = {}; POSZ_SS = {}; T.fn(ft); CAMDX_SS = 0; CAMZK_SS = 1; CAMTY_SS = 0;
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short. Las voces se preparan a la hora de la película
   (BL_PELI) para que la música las retoque como en la película, y luego se mueven */
let BL_PELI = [];
function eventsSS() { const E = [], B0 = FILM.bleeps; FILM.bleeps = BL_PELI; const P = filmEventsMQ(); FILM.bleeps = B0;
  for (const T of TRAMOS_SS) { for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
    for (const b of BL_PELI) if (!b.mute && b.t >= T.a && b.t < T.b - .3) E.push([b.t - T.a + T.s0, a => bleep(a, b)]); }
  /* el gancho: el tema del bar, bajito, y los tres crunch con su masticar; el cartel: el tema del bar y su acorde final */
  if (typeof musTemaBarMQ === 'function') musTemaBarMQ(E, .05, GANCHO_SS - .1, { v: .55 });
  MORD_SS.forEach((c, k) => { E.push([c, a => sonCrunchMQ(a, 1.3, k)]); for (let j = 1; j <= 3; j++) E.push([c + .2 * j, a => sonMordisqueaMQ(a, .9, j)]); });
  const c0 = DUR_SS - CARTEL_SS + .2; if (typeof musTemaBarMQ === 'function') musTemaBarMQ(E, c0, DUR_SS - 1.6, { v: .8 });
  if (typeof musFinalMQ === 'function') E.push([DUR_SS - 1.6, a => musFinalMQ(a, .9)]);
  return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_SS, vertical: true,
  CHAPTERS: [[0, 'Hay un topo'], ...TRAMOS_SS.map((T, i) => [T.s0, ['Los conejos comemos mucho', 'Es un palito', 'Lagos. Ramiro Lagos', 'Un vaso. Con gas', 'Fui yo'][i]]), [DUR_SS - CARTEL_SS, 'Panorama para mordisquear']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n)).concat([['Afinando los bleeps…', () => { dlgPrep(DLG); BL_PELI = dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = []; }]]),
  door: () => 0,
  events: () => eventsSS(),
  /* los lechos van por lugar: en el gancho, la plaza; en el cartel, el bar */
  audioInit: () => filmAudioInitMQ(), beds: (t, n) => { const T = tramoSS(t); filmBedsMQ(T ? t - T.s0 + T.a : t < GANCHO_SS ? MQDIEZ.A + 8 : MQBAR.dentro + 8, n); },
  fade: t => 1 - sm((t - (DUR_SS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawSS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

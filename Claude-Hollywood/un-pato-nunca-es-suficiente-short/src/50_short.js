/* =====================================================================
   MEDIO PUEBLO SE DISFRAZA DE ÉL · el short de «Un pato nunca es suficiente», compuesto en vertical (9:16)
   El gancho (tres vecinos con su fedora de cartón: «MEDIO PUEBLO SE DISFRAZA DE ÉL»; tac, tac, tac: llega la Copia: «…Y UNO NO ES UN
   DISFRAZ») y, con las escenas de la película redibujadas en vertical, su sonido y sus diálogos exactos: «Catorce Ramiros. Quince con
   usted»; la puerta del siete y «...Dieciséis»; «¡Si lleva hasta el plástico!», el aplauso y «Jefe. Eso no es un disfraz»; el número del
   espejo; y el buñuelo que va y vuelve («Es que devuelve, querido»). Al final, el cartel. No enseña el giro ni nada de la tarde.
   Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kSS = () => W / 562;
/* los insertos de pantalla de la película miden por el alto (insK = H/1000): en 9:16 se salían por los lados. Aquí miden por el ancho (ver build.py) */
function insKSS() { return W / 1320; }
const GANCHO_SS = 4.4, CARTEL_SS = 6.6;
const GAN_SS = { llega: 2.2, tacs: [2.4, 3.0, 3.6] };
const TRAMOS_SS = (() => { const P = CVPLZ, M = CVESP, D = CVDEV, Z = SON_CV;
  const L = [[P.catorce - .2, P.quinceE + .2, scenePlazaCV], [Z.CVPLZ.puerta - .3, P.dieciseisE + .1, scenePlazaCV], [P.plastico - .1, P.cuacE + .15, scenePlazaCV],
    [M.amaga - .15, Z.CVESP.espejoFin + .7, sceneEspejoCV], [D.bunuelo - .15, D.esqueE + .25, sceneDevuelveCV]];
  let s = GANCHO_SS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_SS = TRAMOS_SS[TRAMOS_SS.length - 1].s1 + CARTEL_SS;
const tramoSS = t => TRAMOS_SS.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_SS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: d.face === false ? false : { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* EN VERTICAL EL ENCUADRE ES ESTRECHO: la cámara se corre CAMDX_SS (cm) y, si hace falta que quepan dos, se aleja (CAMZK_SS < 1).
   Para saber adónde: cada personaje anota dónde está (POSX_SS, cm de mundo) y la cámara de la película, hacia dónde miraba (CAMX_SS) */
let CAMDX_SS = 0, CAMZK_SS = 1, CAMTY_SS = 0, CAMX_SS = 0, CAMPS_SS = 1, POSX_SS = {};
{ const camSet0 = camSet; camSet = function (o) { CAMX_SS = o.x ?? 0; CAMPS_SS = (o.zoom ?? 1) * FOC / Math.max(1, 660 - (o.z ?? 0));
  camSet0(CAMDX_SS || CAMZK_SS !== 1 || CAMTY_SS ? { ...o, x: (o.x ?? 0) + CAMDX_SS, zoom: (o.zoom ?? 1) * CAMZK_SS, ty: (o.ty ?? 0) * CAMZK_SS + CAMTY_SS, tx: (o.tx ?? 0) * CAMZK_SS } : o); }; }
{ const anota = (id, x) => { if (POSX_SS[id] == null) POSX_SS[id] = x; };
  const c0 = copiaCV; copiaCV = function (put_, t, x, z, o) { anota('copia', x + ((o && o.dx) || 0)); return c0(put_, t, x, z, o); };
  const r0 = ramiroCV; ramiroCV = function (put_, t, x, z, o) { anota('ramiro', x + ((o && o.dx) || 0)); return r0(put_, t, x, z, o); };
  const v0 = vecTP; vecTP = function (put_, t, id, f, x, z, o) { anota((o && o.who) || id, x); return v0(put_, t, id, f, x, z, o); };
  const d0 = duplexCV; duplexCV = function (put_, t, x, z, o) { anota('duplex', x); return d0(put_, t, x, z, o); }; }
const haloSS = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* un rótulo de Bebas con borde oscuro, que entra de golpe (un poco grande y se asienta) */
function rotuloSS(txt, y, px, col, u, o = {}) { if (u <= 0) return; const k = kSS(), sc = 1 + (1 - u) * .25; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u; ctx.translate(o.x ?? W / 2, y); ctx.scale(sc, sc); if (o.rot) ctx.rotate(o.rot);
  ctx.font = `${px * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = (o.borde ?? 12) * k; ctx.strokeStyle = 'rgb(8,9,18)'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
/* un escenario mínimo para dibujar personajes del mundo sobre un fondo liso: una lista de profundidad propia */
function tablaSS(fn) { const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
function fondoSS(c0, c1, c2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(.6, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function sueloSS(y, rx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(W / 2, y, rx, H * .02, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* el gancho: tres vecinos disfrazados de Ramiro, botando; y a los 2,2 s, tac, tac, tac: la Copia se planta delante */
function ganchoSS(t) { const cx = W / 2, G = GAN_SS, q = G.tacs[1] - G.tacs[0], llega = t >= G.llega;
  fondoSS('rgb(34,20,52)', 'rgb(96,44,70)', 'rgb(188,96,52)'); haloSS(cx, H * .58, W * 1.0, '255,214,150', .32);
  if (typeof confetiPantCV === 'function') confetiPantCV(t, { n: 90, a: .9, seed: 7 });
  camSet(cEnc(0, 500, 3.65, -24, 28, 120, -40)); sueloSS(H * .645, W * .48);
  const bote = k => Math.abs(Math.sin(t * 5.2 + k * 1.3)) * (llega ? 0 : 4), mira = llega ? { wide: true } : { happy: true };
  const u = clamp((t - G.tacs[0] + .15) / (G.tacs[2] - G.tacs[0] + .3)), xc = lerp(150, 44, u), fase = t < G.tacs[0] ? 0 : Math.min(3, (t - G.tacs[0]) / q + .5);
  tablaSS(put_ => { [['fermin', -55, 0], ['pipa', 0, 1], ['anselmo', 55, 2]].forEach(([id, x, k]) => disfrazCV(put_, t, id, mira, x, 560, { y: bote(k), flip: llega ? false : k === 2, shadow: false }));
    if (t >= G.llega) copiaCV(put_, t, xc, 470, { anda: t < G.tacs[2] + .2 ? .8 : 0, fase, shadow: false }); });
  rotuloSS('MEDIO PUEBLO', H * .1, 86, '255,246,226', clamp((t - .1) / .3));
  rotuloSS('SE DISFRAZA DE ÉL', H * .18, 80, '255,214,120', clamp((t - .5) / .3));
  rotuloSS('…Y UNO NO ES', H * .76, 70, '226,206,255', clamp((t - G.tacs[1]) / .3));
  rotuloSS('UN DISFRAZ', H * .83, 92, '200,170,255', clamp((t - G.tacs[2]) / .3));
  fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_SS - .2) fadeTo('#000', seg(t, GANCHO_SS - .2, GANCHO_SS)); }
/* el cartel: el título, los dos patos lado a lado (él se quita el sombrero; la barra, y ella también) y la llamada */
function cartelSS(t) { const a = t - (DUR_SS - CARTEL_SS), k = kSS(), cx = W / 2;
  fondoSS('rgb(20,14,40)', 'rgb(70,34,66)', 'rgb(150,76,46)'); haloSS(cx, H * .62, W * .9, '255,214,150', .26);
  if (typeof confetiPantCV === 'function') confetiPantCV(t, { n: 110, a: .9, seed: 3 });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .5); ctx.fillStyle = 'rgb(236,214,196)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .075);
  ctx.shadowColor = 'rgba(20,8,30,.85)'; ctx.shadowBlur = 16 * k; ctx.shadowOffsetY = 4 * k;
  { const u1 = clamp((a - .2) / .5), u2 = clamp((a - .6) / .5); ctx.font = `${96 * k}px "Bebas Neue", sans-serif`; ctx.globalAlpha = u1; ctx.fillStyle = 'rgb(232,196,140)'; ctx.fillText('UN PATO NUNCA', cx, H * .165 + (1 - sm(u1)) * 12 * k);
    ctx.globalAlpha = u2; ctx.fillStyle = 'rgb(255,214,120)'; ctx.fillText('ES SUFICIENTE', cx, H * .245 + (1 - sm(u2)) * 12 * k); }
  ctx.shadowBlur = 8 * k; ctx.globalAlpha = clamp((a - 1.2) / .6); ctx.font = `600 ${36 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillText('una de Ramiro Lagos', cx, H * .315);
  ctx.restore(); T0();
  camSet(cEnc(0, 500, 4.6, -24, 120, 120, -40)); sueloSS(H * .728, W * .4);
  const tq = 2.4, ts = [3.1, 3.9];
  if (a > .3) tablaSS(put_ => { ramiroCV(put_, t, -34, 500, { sombrero: a >= tq ? 'ala' : 'puesto', quita: a >= tq ? seg(a, tq, tq + .45) : undefined, shadow: false });
    copiaCV(put_, t, 34, 500, { shadow: false, ...(a >= ts[0] ? { poseDe: null, pose: 'saludo', scan: seg(a, ts[0], ts[1]) } : {}) }); });
  rotuloSS('EPISODIO COMPLETO EN EL CANAL', H * .835, 41, '255,250,236', clamp((a - 2.0) / .4), { borde: 9 });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* EL ENCUADRE VERTICAL de cada tramo, según la hora de la película: un número (cm), { s: quién } (la cámara va con él) o { m: [a, b] } (los dos:
   la cámara se pone en medio y se aleja lo justo para que quepan). Mientras alguien habla, la cámara va con quien habla (salvo `fijo`) */
function planSS(T, ft) { const P = CVPLZ, D = CVDEV, i = TRAMOS_SS.indexOf(T), dos = { m: ['ramiro', 'copia'] };
  const base = i === 0 ? { s: 'lina' } : i === 1 ? { s: 'copia' } : i === 2 ? (ft < P.nodisfraz - .2 ? { s: 'copia', fijo: true } : { s: 'ramiro' }) : i === 3 ? { ...dos, fijo: true } : ft < D.lodevuelve - .15 ? { ...dos, fijo: true } : dos;
  if (!base.fijo) { const d = DLG_PELI.find(q => ft >= q.t - .12 && ft < (q.end ?? q.t + 2) + .15 && q.who !== 'megafonia'); if (d) return { s: d.who, otro: base }; }
  return base; }
function encuadreSS(pl) { if (typeof pl === 'number') return [pl, 1]; let p = pl;
  if (p.s != null && POSX_SS[p.s] == null) p = p.otro || {}; if (p.s != null && POSX_SS[p.s] != null) return [POSX_SS[p.s] - CAMX_SS, 1];
  if (p.m && POSX_SS[p.m[0]] != null && POSX_SS[p.m[1]] != null) { const a = POSX_SS[p.m[0]], b = POSX_SS[p.m[1]], cabe = 562 / Math.max(.1, CAMPS_SS); return [(a + b) / 2 - CAMX_SS, Math.min(1, cabe / (Math.abs(b - a) + 84)), -64]; }
  return [0, 1]; }
function drawSS(t) { if (t < GANCHO_SS) return ganchoSS(t); const T = tramoSS(t); if (!T) return cartelSS(t);
  const ft = t - T.s0 + T.a, pl = window.DXP ?? planSS(T, ft);
  /* se dibuja una vez para saber dónde está cada uno (todo es función del tiempo: no deja rastro) y otra, ya encuadrada */
  /* en el número del espejo, los dos más cerca (130 cm en vez de 220): en vertical se ven una vez y media más grandes */
  const i = TRAMOS_SS.indexOf(T), ex0 = CVV.ESPEJO[0], V = ESP_CV.V, v0 = V.map(v => v.slice());
  if (i === 3) { CVV.ESPEJO[0] = CVV.CENTRO[0] - 130; for (const v of V) { const nx = { lucia: 110, mateo: 610 }[v[0]]; if (nx != null) { v[1] = nx; v[3] = nx; } } }   /* y los dos vecinos que quedarían detrás de ellos, a los lados */
  CAMDX_SS = 0; CAMZK_SS = 1; CAMTY_SS = 0; POSX_SS = {}; if (typeof pl !== 'number') T.fn(ft); const [dx, zk, ty] = encuadreSS(pl);
  CAMDX_SS = dx; CAMZK_SS = zk; CAMTY_SS = ty ?? 0; POSX_SS = {}; T.fn(ft); CAMDX_SS = 0; CAMZK_SS = 1; CAMTY_SS = 0; CVV.ESPEJO[0] = ex0; V.forEach((v, k) => { v[1] = v0[k][1]; v[3] = v0[k][3]; });
  /* lo que pasa, escrito abajo (en los planos de dos queda sitio) */
  if (i === 3) { rotuloSS('TODO LO QUE ÉL HACE…', H * .79, 60, '255,246,226', clamp((t - T.s0 - .5) / .3), { borde: 10 }); rotuloSS('…ELLA LO DEVUELVE', H * .86, 66, '200,170,255', clamp((t - T.s0 - 3.6) / .3), { borde: 10 }); }
  if (i === 4 && ft < CVDEV.lodevuelve - .15) { rotuloSS('LE DA UN BUÑUELO…', H * .79, 60, '255,246,226', clamp((t - T.s0 - .9) / .3), { borde: 10 }); rotuloSS('…Y SE LO DEVUELVE', H * .86, 66, '200,170,255', clamp((ft - SON_CV.CVDEV.empujes[0] + .1) / .3), { borde: 10 }); }
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y el gancho y el cartel */
function eventsSS() { const E = [], P = filmEventsCV(), G = GAN_SS; for (const T of TRAMOS_SS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  chaTocaCV(E, 0, G.llega, [['L', 4]], { fin: 'corta' }); G.tacs.forEach((tt, i) => E.push([tt, a => tacSV(a, .9, i)]));
  const c0 = DUR_SS - CARTEL_SS + .3; temaCopiaSV(E, c0, DUR_SS - .3, { una: true, v: .42, pedal: false }); ramiroMayorCV(E, c0, { nivel: 'cartel' }); acompCopiaCV(E, c0, { nivel: 'cartel' });
  E.push([DUR_SS - CARTEL_SS + 3.1, a => escanerTN(a, .6, .8)]); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_SS, vertical: true,
  CHAPTERS: [[0, 'Medio pueblo se disfraza de él'], ...TRAMOS_SS.map((T, i) => [T.s0, ['Catorce Ramiros', 'Dieciséis', 'No es un disfraz', 'El espejo', 'Devuelve'][i]]), [DUR_SS - CARTEL_SS, 'Un pato nunca es suficiente']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = eventsSS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  /* la charanga va por un bus que se acerca y se aleja según el lugar: en el gancho, la plaza; en el cartel, el cartel de la película */
  audioInit: () => filmAudioInitCV(), beds: (t, n) => { const T = tramoSS(t); filmBedsCV(T ? t - T.s0 + T.a : t < GANCHO_SS ? CVPLZ.A + 1.5 : CVCAR.A + 2, n); },
  fade: t => 1 - sm((t - (DUR_SS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawSS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

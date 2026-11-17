/* =====================================================================
   SU FOTOCOPIA SE LO SABE TODO · el short de «Nunca digas cuac jamás», compuesto en vertical (9:16)
   El gancho (Ramiro y su copia plastificada; la barra le pasa: «SU FOTOCOPIA SE LO SABE TODO… TAMBIÉN LO QUE LE DIJO A ROSA») y, con las
   escenas de la película redibujadas en vertical, su sonido y sus diálogos exactos: «Lo que le he dicho a Rosa.» y el registro entero
   («Lagos. Ramiro Lagos.»… «La quiero mucho. Muchísimo.» «¡Eso no!»); la cuenta (DE USTED: 115 · DE TÚ: 0); y la cena con apuntador
   («Lagos. ¿Por qué hablas con eco?»: Rosa levanta el mantel). Al final, el cartel. No enseña la carta ni nada de lo que pasa después.
   Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kSS = () => W / 562;
/* los insertos de pantalla de la película miden por el alto (insK = H/1000): en 9:16 se salían por los lados. Aquí miden por el ancho (ver build.py) */
let INSKD_SS = 1320;   /* cada tramo puede agrandarlos (un divisor menor) */
function insKSS() { return W / INSKD_SS; }
const GANCHO_SS = 4.4, CARTEL_SS = 6.6;
const GAN_SS = { tacs: [.3, .9], scan: [1.5, 2.3], chucs: [2.5, 3.2] };
const TRAMOS_SS = (() => { const G = NCEST, N = NCCEN;
  const L = [[G.aRosa - .1, G.sombrero - .16, sceneRegistroNC], [G.cuenta - .07, G.deustedE + .25, sceneRegistroNC], [N.a4 - .3, N.buenasCE + .3, sceneCenaNC]];
  let s = GANCHO_SS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_SS = TRAMOS_SS[TRAMOS_SS.length - 1].s1 + CARTEL_SS;
const tramoSS = t => TRAMOS_SS.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_SS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: d.face === false ? false : { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100, t0peli: d.t })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* EN VERTICAL EL ENCUADRE ES ESTRECHO: la cámara se corre CAMDX_SS (cm) y, si hace falta que quepan dos, se aleja (CAMZK_SS < 1).
   Para saber adónde: cada personaje anota dónde está (POSX_SS, cm de mundo) y la cámara de la película, hacia dónde miraba (CAMX_SS) */
let CAMDX_SS = 0, CAMZK_SS = 1, CAMTY_SS = 0, CAMX_SS = 0, CAMZ_SS = 0, CAMZM_SS = 1, POSX_SS = {}, POSZ_SS = {}, INS_SS = null;
{ const camSet0 = camSet; camSet = function (o) { CAMX_SS = o.x ?? 0; CAMZ_SS = o.z ?? 0; CAMZM_SS = o.zoom ?? 1;
  camSet0(CAMDX_SS || CAMZK_SS !== 1 || CAMTY_SS ? { ...o, x: (o.x ?? 0) + CAMDX_SS, zoom: (o.zoom ?? 1) * CAMZK_SS, ty: (o.ty ?? 0) * CAMZK_SS + CAMTY_SS, tx: (o.tx ?? 0) * CAMZK_SS } : o); }; }
{ const anota = (id, x, z, manda) => { if (manda || POSX_SS[id] == null) { POSX_SS[id] = x; POSZ_SS[id] = z; } };   /* `manda`: el dibujo propio de la escena gana al genérico (los patos del estanque también son ramiroCV) */
  const c0 = copiaCV; copiaCV = function (put_, t, x, z, o) { anota('copia', x + ((o && o.dx) || 0), z); return c0(put_, t, x, z, o); };
  const r0 = ramiroCV; ramiroCV = function (put_, t, x, z, o) { anota('ramiro', x + ((o && o.dx) || 0), z); return r0(put_, t, x, z, o); };
  const e0 = estPatoNC; estPatoNC = function (put_, t, x, z, o) { anota('ramiro', x + ((o && o.dx) || 0), z, true); return e0(put_, t, x, z, o); };
  const m0 = ramiroMesaNC; ramiroMesaNC = function (put_, t, x, z, o) { anota('ramiro', x + ((o && o.dx) || 0), z, true); return m0(put_, t, x, z, o); };
  const b0 = copiaBajoNC; copiaBajoNC = function (put_, t, x, z, o) { anota('copia', x, z, true); return b0(put_, t, x, z, o); };
  const v0 = vecTP; vecTP = function (put_, t, id, f, x, z, o) { anota((o && o.who) || id, x, z); return v0(put_, t, id, f, x, z, o); };
  const d0 = duplexNC; duplexNC = function (put_, t, x, z, o) { anota('duplex', x, z); return d0(put_, t, x, z, o); };
  /* los insertos de la Copia (sus fichas, la cuenta) se colocan para 9:16: INS_SS los cambia de sitio */
  const g0 = registroNC; registroNC = function (t, o) { return g0(t, INS_SS && INS_SS.registro ? { ...o, ...INS_SS.registro } : o); };
  const k0 = cuentaNC; cuentaNC = function (t, o) { return k0(t, INS_SS && INS_SS.cuenta ? { ...o, ...INS_SS.cuenta } : o); }; }
const haloSS = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* un rótulo de Bebas con borde oscuro, que entra de golpe (un poco grande y se asienta) */
function rotuloSS(txt, y, px, col, u, o = {}) { if (u <= 0) return; const k = kSS(), sc = 1 + (1 - u) * .25; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u * (o.a ?? 1); ctx.translate(o.x ?? W / 2, y); ctx.scale(sc, sc); if (o.rot) ctx.rotate(o.rot);
  ctx.font = `${px * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = (o.borde ?? 12) * k; ctx.strokeStyle = 'rgb(8,9,18)'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
/* un escenario mínimo para dibujar personajes del mundo sobre un fondo liso: una lista de profundidad propia */
function tablaSS(fn) { const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
function fondoSS(c0, c1, c2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(.6, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function sueloSS(y, rx) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(W / 2, y, rx, H * .02, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* el gancho: Ramiro y su copia; tac, tac; la barra le pasa de arriba abajo y él abre los ojos */
function ganchoSS(t) { const cx = W / 2, G = GAN_SS;
  fondoSS('rgb(26,18,48)', 'rgb(92,40,72)', 'rgb(176,74,84)'); haloSS(cx, H * .56, W * 1.0, '255,206,196', .3);
  camSet(cEnc(0, 500, 4.3, -24, 40, 120, -40)); sueloSS(H * .642, W * .46);
  const sc = seg(t, G.scan[0], G.scan[1]), susto = t >= G.scan[0] + .2, u = clamp((t - G.tacs[0] + .1) / (G.tacs[1] - G.tacs[0] + .25));
  tablaSS(put_ => { ramiroCV(put_, t, -40, 500, { f: susto ? { wide: true } : {}, shadow: false });
    copiaCV(put_, t, lerp(120, 38, sm(u)), 500, { anda: u < 1 ? .8 : 0, fase: u * 2, shadow: false, ...(t >= G.scan[0] && t < G.scan[1] + .1 ? { poseDe: null, pose: null, scan: sc } : {}) }); });
  rotuloSS('SU FOTOCOPIA', H * .1, 92, '255,246,226', clamp((t - .1) / .3));
  rotuloSS('SE LO SABE TODO', H * .185, 92, '170,255,200', clamp((t - .6) / .3));
  rotuloSS('…TAMBIÉN LO QUE', H * .765, 70, '255,246,226', clamp((t - G.chucs[0]) / .3));
  rotuloSS('LE DIJO A ROSA', H * .84, 92, '255,170,190', clamp((t - G.chucs[1]) / .3));
  fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_SS - .2) fadeTo('#000', seg(t, GANCHO_SS - .2, GANCHO_SS)); }
/* el cartel: el título, los dos patos lado a lado (él se quita el sombrero; la barra, y ella también) y la llamada */
function cartelSS(t) { const a = t - (DUR_SS - CARTEL_SS), k = kSS(), cx = W / 2;
  fondoSS('rgb(20,14,40)', 'rgb(78,34,66)', 'rgb(160,66,76)'); haloSS(cx, H * .62, W * .9, '255,206,196', .26);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .5); ctx.fillStyle = 'rgb(236,214,206)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .075);
  ctx.shadowColor = 'rgba(20,8,30,.85)'; ctx.shadowBlur = 16 * k; ctx.shadowOffsetY = 4 * k;
  { const u1 = clamp((a - .2) / .5), u2 = clamp((a - .6) / .5); ctx.font = `${104 * k}px "Bebas Neue", sans-serif`; ctx.globalAlpha = u1; ctx.fillStyle = 'rgb(255,236,214)'; ctx.fillText('NUNCA DIGAS', cx, H * .165 + (1 - sm(u1)) * 12 * k);
    ctx.globalAlpha = u2; ctx.fillStyle = 'rgb(255,170,190)'; ctx.fillText('CUAC JAMÁS', cx, H * .25 + (1 - sm(u2)) * 12 * k); }
  ctx.shadowBlur = 8 * k; ctx.globalAlpha = clamp((a - 1.2) / .6); ctx.font = `600 ${36 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(255,240,220)'; ctx.fillText('una de Ramiro Lagos', cx, H * .32);
  ctx.restore(); T0();
  camSet(cEnc(0, 500, 4.6, -24, 120, 120, -40)); sueloSS(H * .728, W * .4);
  const tq = 2.4, ts = [3.1, 3.9];
  if (a > .3) tablaSS(put_ => { ramiroCV(put_, t, -34, 500, { sombrero: a >= tq ? 'ala' : 'puesto', quita: a >= tq ? seg(a, tq, tq + .45) : undefined, shadow: false });
    copiaCV(put_, t, 34, 500, { shadow: false, ...(a >= ts[0] ? { poseDe: null, pose: 'saludo', scan: seg(a, ts[0], ts[1]) } : {}) }); });
  rotuloSS('EPISODIO COMPLETO EN EL CANAL', H * .835, 41, '255,250,236', clamp((a - 2.0) / .4), { borde: 9 });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* EL ENCUADRE VERTICAL de cada tramo, según la hora de la película: un número (cm), { s: quién } (la cámara va con él) o { m: [a, b] } (los dos:
   la cámara se pone en medio y se aleja lo justo para que quepan) */
let REG_TY_SS = -64, CEN_TY_SS = -64, CUE_TY_SS = -130;
function planSS(T, ft) { const G = NCEST, N = NCCEN, i = TRAMOS_SS.indexOf(T);
  if (i === 0) return ft >= G.romantico - .12 && ft < G.r6 - .14 ? { m: ['lina', 'b48'], max: 1.6, ty: REG_TY_SS } : { m: ['ramiro', 'copia'], fx: [EST_NC.COP[0] - 88, EST_NC.COP[0]], fz: EST_NC.COP[1], max: 1.8, margen: 88, ty: REG_TY_SS };
  if (i === 1) return ft < G.deusted - .1 ? { s: 'ramiro', zk: .8, ty: CUE_TY_SS } : { s: 'b48', dx: 50, zk: .9, ty: CUE_TY_SS };
  const dos = { m: ['ramiro', 'rosa'], fx: [NCV.TERRAZA.ramiro[0], NCV.TERRAZA.rosa[0]], fz: NCV.TERRAZA.ramiro[1], margen: 78, ty: CEN_TY_SS }; return ft < N.e4 - .1 ? dos : ft < N.eco - .12 ? { s: 'ramiro', zk: .78 } : ft < N.mantel - .06 ? { s: 'rosa', zk: .62 } : dos; }
/* cuántas unidades de pantalla mide un centímetro a la profundidad z con la cámara de la película */
const psSS = z => CAMZM_SS * FOC / Math.max(1, z - CAMZ_SS);
function encuadreSS(pl) { if (typeof pl === 'number') return [pl, 1]; const p = pl;
  if (p.s != null && POSX_SS[p.s] != null) return [POSX_SS[p.s] - CAMX_SS + (p.dx ?? 0), p.zk ?? 1, p.ty ?? 0];
  /* `fx`: los dos sitios, fijos (si uno salta hacia el otro, el encuadre no se mueve) */
  if (p.m && (p.fx || (POSX_SS[p.m[0]] != null && POSX_SS[p.m[1]] != null))) { const a = p.fx ? p.fx[0] : POSX_SS[p.m[0]], b = p.fx ? p.fx[1] : POSX_SS[p.m[1]], cabe = 562 / Math.max(.1, psSS(p.fx ? p.fz : (POSZ_SS[p.m[0]] + POSZ_SS[p.m[1]]) / 2)); return [(a + b) / 2 - CAMX_SS + (p.dx ?? 0), Math.min(p.max ?? 1, cabe / (Math.abs(b - a) + (p.margen ?? 84))), p.ty ?? -64]; }
  return [0, 1]; }
/* dónde van los insertos de la Copia en 9:16: las fichas, debajo de los dos; la cuenta, encima de Ramiro */
const INSERTOS_SS = [{ registro: { x: .06, w: .88, y: .95, techo: .6 } }, { cuenta: { x: .5, y: .775, px: 88 } }, null], INSKDS_SS = [700, 1000, 1320];
function drawSS(t) { if (t < GANCHO_SS) return ganchoSS(t); const T = tramoSS(t); if (!T) return cartelSS(t);
  const ft = t - T.s0 + T.a, pl = window.DXP ?? planSS(T, ft), i = TRAMOS_SS.indexOf(T);
  /* en el registro, los dos más cerca (88 cm en vez de 130): en vertical se ven una vez y cuarto más grandes */
  const rx0 = EST_NC.RAM[0]; if (i === 0) EST_NC.RAM[0] = EST_NC.COP[0] - 88;
  INS_SS = INSERTOS_SS[i]; INSKD_SS = INSKDS_SS[i]; if (window.TYP != null) CUE_TY_SS = window.TYP;
  /* se dibuja una vez para saber dónde está cada uno (todo es función del tiempo: no deja rastro) y otra, ya encuadrada */
  CAMDX_SS = 0; CAMZK_SS = 1; CAMTY_SS = 0; POSX_SS = {}; POSZ_SS = {}; if (typeof pl !== 'number') T.fn(ft); const [dx, zk, ty] = encuadreSS(pl);
  CAMDX_SS = dx; CAMZK_SS = zk; CAMTY_SS = ty ?? 0; POSX_SS = {}; POSZ_SS = {}; T.fn(ft); CAMDX_SS = 0; CAMZK_SS = 1; CAMTY_SS = 0; INS_SS = null; INSKD_SS = 1320; EST_NC.RAM[0] = rx0;
  /* lo que pasa, escrito (en los planos de dos queda sitio) */
  if (i === 2) { rotuloSS('ESA NOCHE, EN LA CENA…', H * .79, 60, '255,246,226', clamp((t - T.s0 - .4) / .3), { borde: 10, a: 1 - seg(ft, NCCEN.e4 - .4, NCCEN.e4 - .1) }); rotuloSS('…SE LA LLEVÓ DE APUNTADOR', H * .86, 60, '170,255,200', clamp((ft - NCCEN.mantel - 1.6) / .3), { borde: 10 }); }
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y el gancho y el cartel.
   (filmEventsNC retoca los bleeps de FILM por su hora de película: aquí se le esconden, y lo que apunta la Copia se baja a mano) */
function eventsSS() { const E = [], B0 = FILM.bleeps; FILM.bleeps = []; const P = filmEventsNC(); FILM.bleeps = B0; const G = GAN_SS;
  for (const T of TRAMOS_SS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  temaCopiaSV(E, .05, GANCHO_SS - .1, { una: true, v: .37, pedal: false });   /* su tema, debajo: los golpes sueltos que salen del silencio marcan más pico que volumen */
  G.tacs.forEach((tt, i) => E.push([tt, a => tacSV(a, .55, i)])); E.push([G.scan[0], a => escanerTN(a, .6, G.scan[1] - G.scan[0])]); G.chucs.forEach((tt, i) => E.push([tt, a => sonChucNC(a, .8, i)]));
  const c0 = DUR_SS - CARTEL_SS + .3; temaTitulosNC(E, c0, .7); E.push([DUR_SS - CARTEL_SS + 3.1, a => escanerTN(a, .5, .8)]); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_SS, vertical: true,
  CHAPTERS: [[0, 'Su fotocopia se lo sabe todo'], ...TRAMOS_SS.map((T, i) => [T.s0, ['El registro', 'La cuenta', 'El apuntador'][i]]), [DUR_SS - CARTEL_SS, 'Nunca digas cuac jamás']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25);
    /* lo que la Copia apunta desde debajo de la mesa, bajito (como en la película) */ for (const d of DLG) if (d.who === 'copia' && Math.abs(d.t0peli - NCCEN.a4) < .01) for (const b of B) if (b.t >= d.t - .001 && b.t <= d.t + (d.tw ?? 6) + .001) b.vol *= .5;
    FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = eventsSS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  /* los lechos van por lugar: en el gancho y en el cartel, el del cartel de la película */
  audioInit: () => filmAudioInitNC(), beds: (t, n) => { const T = tramoSS(t); filmBedsNC(T ? t - T.s0 + T.a : NCFIN.A + 2, n); },
  fade: t => 1 - sm((t - (DUR_SS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawSS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

/* =====================================================================
   CARTÓN · SKRET · RETIRO LO DICHO (agente RET): la hoja que cae, el clac, el canto, la goma y el brazo de tinta
   Medidas en cm. Dónde está cada uno: hasta SKRET.vuelve, en la plaza (SKI en 0, 140); después, alrededor de la fuente (SKI en RET_F).
   Todo lo que se mueve sale de t. TMK.ret, para el sonido; RET_ESTRENO, los instantes en que aparece algo nuevo (para precargar).
   ===================================================================== */
const RET = SKRET, RET_P = [0, 140], RET_F = [-58, 440], RET_CORTE = { otros: RET.otros - .02, alza: RET.alza - .12, vacio: RET.mira - .02, susto: RET.clac + 2.05, arriba: RET.clac + 3.2, retiro: RET.retiro - .12, llega: RET.visita - .1, flojito: RET.flojito - .14, papel: RET.todo - .2, usted: RET.usted - .18, canto: RET.queva - .16, fuente: RET.fuente - .3, reflejo: RET.tengogoma - .14, bien: RET.quedabien - .3, goma: RET.goma - .04, peligro: RET.peligro - .2, caras: RET.miran - .1, tapa: RET.miran + .95, cuanta: RET.cuantatinta - .24, tinta: RET.tinta - .2, enblanco: RET.enblanco - .14, destapa: RET.destapa - .16, trazo: RET.trazo - .16, codo: RET.trazo + .9, nosabe: RET.nosabe - .06 };
/* muelle que se apaga: 1 en t0 y baja temblando. Para lo que rebota */
const retTiembla = (t, t0, k = 6, w = 26) => t < t0 ? 0 : Math.exp(-k * (t - t0)) * Math.cos(w * (t - t0)), retCae = (t, t0, h, g = 1500) => { const s = t0 - t; return s <= 0 ? 0 : Math.min(h, .5 * g * s * s); };
/* bota al llegar: altura de un rebote de h cm que dura d segundos desde t0 */
const retBote = (t, t0, h, d = .34) => { const u = (t - t0) / d; return u <= 0 || u >= 1 ? 0 : h * 4 * u * (1 - u); };
/* por dónde va el rollo de la calle: pasa por debajo de todos y los levanta */
const retRollo = t => lerp(CALLE_Z[1], CALLE_Z[0], pueCalleU(t)), retPasa = unaVez(() => { const m = new Map(); return z => { if (!m.has(z)) { let a = RET.clac - .05, b = RET.clac + 1.2; for (let i = 0; i < 24; i++) { const c = (a + b) / 2; if (retRollo(c) > z) a = c; else b = c; } m.set(z, a); } return m.get(z); }; });
const retSube = (t, z, h = 24) => retBote(t, retPasa()(z) - .1, h, .36);

/* ---------- EL CODO, DE CERCA ---------- */
/* la manga de lunares y el dedo de la vecina, a píxel fino. Pie: la yema */
const retDedoQ = unaVez(() => { const c = .8, X = x => 104 + x / c, Y = y => 26 - y / c, G = new Px(116, 56), mg = vecR([232, 104, 92], 6, .7), pi = vecR(VEC_PIEL.clara, 6, .55), os = vecOsc([232, 104, 92]), op = vecOsc(VEC_PIEL.clara, .5), pt = (...L) => L.map(([x, y]) => [X(x), Y(y)]);
  vecCapa(G, os, P => { vecMie(P, pt([-84, -12], [-52, -7], [-24, -2.4]), [11.6, 8.4], mg); vecEst(P, (x, y, k) => ((x + (Math.floor(y / 9) & 1) * 7) % 14 < 4 && y % 9 < 4 ? vecMez(k, [255, 240, 218], .86) : null)); });
  vecCapa(G, vecOsc(VEC_BL, .4), P => vecMie(P, pt([-25, -2.6], [-20.6, -1.9]), 9.2, vecR(VEC_BL, 5, .4)));
  vecCapa(G, op, P => vecMie(P, pt([-17, -1.8], [-11, -1.6]), [6.6, 7.4], pi)); for (const [y, x] of [[-7.6, -7.6], [-5, -6.4], [-2.2, -5.8]]) vecCapa(G, op, P => vecMie(P, pt([-11, y + 1.4], [x, y]), 2.1, pi, .6)); vecCapa(G, op, P => vecMie(P, pt([-13, 3], [-7.6, 5.4], [-4.8, 4.4]), 1.9, pi, .7));
  vecCapa(G, op, P => { vecMie(P, pt([-11, 1], [-4.6, 1], [-1.4, .2]), [2.7, 1.9], pi, .68); }); P2(G, Math.round(X(-1.6)), Math.round(Y(.9)), [255, 236, 224]); return vecAcaba(G, [X(0), Y(0)], c); });
function retCodo(t, D) {
  const u = en01(t, RET_CORTE.codo - .1, RET_CORTE.nosabe - .1), res = Math.sin(t * 2.2) * .5, M_ = D.viaMuneco({ en: RET_F, cerca: true, cell: .8, tinta: false, pD: 0, pI: 0, giro: -6, mD: [11 + 1.5 * u, 77 + res + 3 * u, -17], poloD: [-.6, -1, .1], dD: [.8, .45 + .15 * u, -.35], gD: 'suelta', mI: [25, 19, -8] }), q = M_.punto('codoD');
  /* el dedo va por el codo, sin tocarlo */ const k = claves(t, [[RET_CORTE.codo - .1, 0], [RET_CORTE.codo + .35, .15], [RET_CORTE.nosabe - .15, 1]]); D.matriz(lamina(retDedoQ(), { grosor: 1.4 }), m4.pon({ en: [q[0] - 8.5 + 3.5 * k, q[1] + 7 - 13 * k, q[2] - 5], alabeo: -7 + 13 * k }), 'retDedo');
}

/* ---------- LOS SONIDOS QUE PIDE LA ESCENA ---------- */
const RET_T = { cae: RET.hoja + 3.1, pliego: RET.otros + .35, brusca: RET.otros + 1.35, pelusa: RET.otros + 2.1 };
const retLlega = t => ruta(t, [[RET.visita - .02, -338, 130], [RET.visita + 1.52, -146, 130]]);
const RET_SALTA = unaVez(() => { const L = []; let n = 0; for (let t = RET.visita; t < RET.visita + 1.7; t += 1 / 120) { const k = Math.floor((retLlega(t).rec || 0) / 44); if (k > n) { n = k; L.push(t); } } L.push(RET.visita + 1.52); return L; });

/* ---------- SKI ---------- */
/* doblado un poco a lo largo, como un librillo que se cierra: así se encoge alguien de papel. ang: grados de cada mitad */
const RET_CANTO = [72, 64, 90], RET_ASOMA = [-54, 420];
/* la capa a medio bajar: los cuadros del 12 pasan de tapado del todo a destapado de golpe, así que aquí la capa es una hoja aparte que resbala b píxeles por delante de él. Primero suelta el hombro del brazo negro (el borde va al sesgo), luego el codo, y acaba hecha un montón en los pies. La mano la suelta al primer tirón */
const RET_CAPA = new Map();
function retCapaQ(t, b) {
  let q = RET_CAPA.get(b); if (q) return q; const A = viaPieza(t, 'destapa', { vista: 'tres4', i: 3 }), T = viaPieza(t, 'destapa', { vista: 'tres4', i: 0 }), w = A.c.width, h = A.c.height, lee = z => z.c.getContext('2d').getImageData(0, 0, w, h), a = lee(A), c = lee(T), S = new ImageData(new Uint8ClampedArray(a.data), w, h), [px, py] = A.pie, k = A.cell, cuello = Math.round(py - 82 / k), suelo = Math.round(py - 1 / k), x0 = Math.round(px - 27 / k), x1 = Math.round(px + 24 / k);
  for (let x = x0; x <= x1; x++) { const bx = Math.round(b * (1 - .28 * (x - px) * k / 24)); if (bx < 1) continue; let borde = 0;
    for (let y = cuello + bx; y <= suelo; y++) { const j = ((y - bx) * w + x) * 4, i = (y * w + x) * 4; if (c.data[j + 3] < 99) continue; let C = [c.data[j], c.data[j + 1], c.data[j + 2]]; if (C[0] > C[2] + 24 || C[2] > C[0] + 34 || C[1] > 118) C = [38, 37, 48]; if (borde < 2) C = borde ? [30, 29, 40] : [104, 102, 126]; borde++; S.data.set([...C, 255], i); } }
  const z = mk(w, h); z.getContext('2d').putImageData(S, 0, 0); q = { ...A, c: z }; RET_CAPA.set(b, q); return q;
}
/* cuánto ha bajado, en píxeles: cuatro tirones, y entre tirón y tirón se queda donde está, a ver qué dicen */
const RET_BAJA = [[RET.tinta + .55, 4], [RET.enblanco + 1.6, 12], [RET.destapa + .4, 24], [RET.destapa + 1, 40]], retBaja = t => { let b = 0; for (const [t0, a] of RET_BAJA) if (t >= t0) b = lerp(b, a, Math.min(1, (1 + Math.floor((t - t0) * 12)) / 4)); return Math.round(b); };
/* las dos mitades, montadas un pelo una sobre otra: a tope se colaba el fondo por la raya, a puntitos */
const RET_MITAD = new WeakMap(), retMitades = q => { let r = RET_MITAD.get(q); if (!r) { const [a, b] = viaMitades(q); r = [a, { ...b, pie: [.14, b.pie[1]] }]; RET_MITAD.set(q, r); } return r; };
function retLibrillo(t, D, nombre, o, ang) {
  const { en, giro, i, t0, alabeo, baja, ...r } = o, q0 = baja ? retCapaQ(t, baja) : null; if (ang < 3) return q0 ? D.persona('ski', q0, { en, giro, alabeo, quien: 'ski' }) : viaSki(t, D, nombre, { en, giro, i, t0, alabeo, ...r }); const [a, b] = retMitades(q0 || viaPieza(t, nombre, { i, t0, ...r })); D.persona('ski_b', b, { en, giro: -90, gira: -ang, alabeo, quien: 'ski', grosor: .1, canto: RET_CANTO }); return D.persona('ski', a, { en, giro: -90, gira: ang, alabeo, quien: 'ski', grosor: .1, canto: RET_CANTO });
}
function retSki(t, D) {
  const R = RET, C = RET_CORTE;
  if (t < R.otros) return viaHoja(t, D, { en: [RET_P[0], RET_P[1] + 9] });
  if (t < R.alza) { /* tumbado: cada uno que cae lo hace saltar en el sitio, como una hoja en una mesa */ const y = 1.2 + retBote(t, RET_T.pliego, 17, .3) + retBote(t, RET_T.pliego + .3, 5, .18) + retBote(t, RET_T.brusca, 8, .24), par = (t > RET_T.pliego && t < RET_T.pliego + .5) || (t > R.alza - .5 && t < R.alza - .36);
    return viaSki(t, D, 'plano', { i: par ? 1 : 0, en: [0, 0, 0], fijo: true, vuela: true, grosor: 1.8, base: m4.mul(m4.pon({ en: [RET_P[0] - 26, y, RET_P[1] + 6], giro: 17 }), m4.pon({ inclina: 90 - retTiembla(t, RET_T.pliego, 5, 20) * 5 })) }); }
  if (t < R.mira) return viaHoja(t, D, { en: [RET_P[0], RET_P[1] + 9] });
  const e = RET_P;
  if (t < R.nada - .22) return viaSki(t, D, 'mira', { en: e, t0: R.mira, giro: -90 });
  if (t < C.arriba) return viaSki(t, D, 'quieto', { en: [e[0], retSube(t, e[1], 26), e[1]], vista: 'frente', alabeo: 7 * retTiembla(t, retPasa()(e[1]) + .2, 5, 15) });
  if (t < C.retiro) { const S = viaSki(t, D, 'quieto', { en: e, vista: 'espalda', giro: 180, alabeo: claves(t, [[C.arriba, -2], [C.arriba + .9, 3]]) }); D.viaGoma(S, { u: 0 }); return S; }
  if (t < C.llega) return viaSki(t, D, 'quieto', { en: e, vista: 'frente' });
  if (t < C.papel) return viaSki(t, D, t < R.visita + 1 ? 'quieto' : t > R.flojito + .8 ? 'espera' : 'quieto', { en: e, giro: 90, vista: 'tres4', t0: R.flojito, alabeo: 3 * retTiembla(t, RET_SALTA()[RET_SALTA().length - 1], 6, 20) });
  if (t < C.canto) return viaSki(t, D, 'mira', { en: e, giro: 90, t0: C.papel - .5 });
  if (t < R.vuelve + .62) return viaCanto(t, D, { en: e, dura: .62 });
  if (t < C.fuente) return viaSki(t, D, 'quieto', { en: e, vista: 'frente' });
  /* --- en la fuente --- */
  const f = RET_F;
  if (entre(t, C.reflejo, C.bien)) { /* se asoma, cada vez más */ const S = viaSki(t, D, 'quieto', { en: RET_ASOMA, vista: 'lado', giro: -90, alabeo: -claves(t, [[C.reflejo, 13], [C.reflejo + .9, 19]]) }); D.viaGoma(S, { vista: 'lado', u: 0 }); return S; }
  if (t < C.goma) { const r = ruta(t, [[C.fuente - .1, f[0] - 150, f[1] - 26], [R.fuente + 1.35, ...f]]), an = r.anda, S = viaSki(t, D, an ? 'anda' : 'quieto', { ...r, giro: -90, vista: 'lado', alabeo: an ? 0 : -claves(t, [[R.fuente + 1.4, 0], [R.fuente + 1.9, 9], [C.bien, 9], [C.bien + .5, 3]]) }); D.viaGoma(S, { vista: 'lado', u: 0 }); return S; }
  if (t < C.peligro) { const u = viaGomaU(t), tira = u > 0 ? u : 0, S = viaSki(t, D, 'quieto', { en: f, vista: 'espalda', giro: 180, alabeo: 7 * tira + 9 * retTiembla(t, R.plas, 7, 30), inclina: -5 * tira + 6 * retTiembla(t, R.plas, 7, 24) }); return S; }
  if (t < C.caras) { const S = viaSki(t, D, 'quieto', { en: f, giro: -90, vista: 'lado' }); D.viaGoma(S, { vista: 'lado', u: 0 }); return S; }
  const capa = C.tapa + .1, a0 = claves(t, [[capa, 0], [capa + .5, 16], [R.larga, 22], [R.larga + 1.6, 30], [R.tinta + .2, 30], [R.tinta + 1, 20], [R.destapa + .1, 20], [R.destapa + 1.35, 0]]), al = claves(t, [[capa, 0], [capa + .5, 2], [R.larga + 1.2, 5], [R.tinta, 4], [R.destapa + 1.5, 0]]);
  if (t < capa) return viaSki(t, D, 'quieto', { en: f, giro: -90, vista: 'tres4' });
  if (t < R.tinta + .55) return retLibrillo(t, D, t < capa + .6 ? 'tapa' : 'tapado', { en: f, giro: -90, vista: 'tres4', t0: capa, alabeo: al }, a0);
  /* la capa se le va bajando: el hombro con «¿Tinta?», el codo mientras ella habla, y del todo cuando ve que no se aparta nadie */
  if (t < R.destapa + 1.35) { const b = retBaja(t); return retLibrillo(t, D, 'destapa', { en: f, giro: -90, vista: 'tres4', i: 3, baja: b < 40 ? b : 0, alabeo: al }, a0); }
  /* y se lo mira él también. En esta postura (el brazo doblado, el codo hacia ella) está a los dos lados del inserto */
  if (t < R.nosabe + .3) return viaSki(t, D, 'miraBrazo', { en: f, giro: -90, t0: R.destapa + 1.35 });
  /* no sabe dónde ponerse: empieza a ponerse de canto, que es como se esconde uno aquí… y no hace falta */
  const am = 64 * (en01(t, R.nosabe + .75, R.nosabe + 1.15) - en01(t, R.nosabe + 1.35, R.nosabe + 1.75)); if (t < R.nosabe + 1.75) return viaSki(t, D, t < R.nosabe + .75 ? 'nosabe' : 'quieto', { en: f, giro: -90, vista: 'tres4', t0: R.nosabe + .3, gira: am });
  return viaSki(t, D, 'miraBrazo', { en: f, giro: -90, t0: R.nosabe + 1.75 });
}

/* ---------- DOÑA DOBLEZ ---------- */
function retDoblez(t, D) {
  const R = RET, C = RET_CORTE; if (t < R.visita - .02) return; const g = 1.3, q = [-146, 130];
  if (t < C.fuente) { const an = t < R.visita + 1.53, r = an ? retLlega(t) : { en: q }; return D.doblez({ ...r, giro: -90, cell: entre(t, C.flojito, C.papel) || entre(t, C.usted, C.canto) ? g : undefined, guion: [[R.visita, 'reposo'], [R.visita + 1.5, 'saluda', .3], [R.flojito + .75, 'mira', .3], [R.flojito + 1.15, 'gacha', .4], [R.flojito + 2.2, 'tiende', .4], [C.papel, 'reposo', .3], [R.usted + .1, 'alza', .3], [R.usted + .85, 'ala', .35], [R.usted + 1.75, 'reposo', .35], [R.gira + .3, 'mira', .3], [R.gira + .78, 'asombro', .12], [R.gira + 1.15, 'mira', .3], [R.gira + 1.6, 'lado', .3], [R.decia - .1, 'reposo', .3], [R.deciaE, 'gacha', .35], [R.vuelve + .1, 'aletea', .12], [R.vuelve + .3, 'asombro', .15], [R.vuelve + .75, 'disimula', .3]] }); }
  const f = [140, 378], r = t < C.reflejo ? ruta(t, [[C.fuente, 52, 268], [R.fuente + 1.3, ...f]]) : t < C.tinta ? { en: f } : ruta(t, [[R.tinta - .02, ...f], [R.tinta + .8, 78, 380]]), an = r.anda;
  return D.doblez({ ...r, giro: an && t < C.reflejo ? -90 : 90, paso: t < C.reflejo ? 44 : 31, cell: entre(t, C.cuanta, C.tinta) || entre(t, C.enblanco, C.destapa) ? g : undefined, guion: [[C.fuente, 'reposo'], [C.bien, 'mira', .3], [R.plas, 'asombro', .1], [R.plas + .8, 'reposo', .4], [R.miran + .2, 'mira', .4], [C.cuanta - .3, 'asombro', .3], [R.cuantatinta + .5, 'ala', .4], [R.cuantatinta + 1.2, 'aletea', .2], [R.cuantatinta + 1.45, 'alza', .3], [R.tinta, 'reposo', .3], [R.enblanco + .2, 'mira', .5], [R.enblanco + 1.5, 'tiende', .7], [R.destapa + .5, 'reposo', .7], [R.trazo + .2, 'mira', .4], [R.nosabe + .3, 'gacha', .5], [R.nosabe + 1.2, 'reposo', .5]] });
}

/* ---------- BRUSCA, LA PELUSA Y PLIEGO ---------- */
function retOtros(t, D) {
  const R = RET, C = RET_CORTE, T = RET_T; if (t < T.pliego - .95) return;
  /* Pliego: cae a plomo, se chafa y se vuelve a hinchar */
  { const susto = entre(t, R.clac, C.retiro), gol = retTiembla(t, T.pliego, 7, 24), y = retCae(t, T.pliego, 640) + (t > R.clac ? retSube(t, 190, 20) : 0), ojos = t < T.pliego + .5 ? 'cierra' : t < R.alza ? 'izq' : t < R.nada ? (Math.sin(t * 2.4) > 0 ? 'arriba' : 'izq') : t < R.clac ? 'pedante' : t < C.susto + .7 ? 'susto' : t < C.retiro ? 'arriba' : t < C.llega ? 'neutro' : 'izq', fu = t >= C.fuente;
    D.viaPliego({ en: fu ? [206, y, 392] : [210, y, 190], giro: fu ? 52 : 24, aplasta: Math.max(0, .42 * gol), tapa: Math.max(susto ? .5 * clamp(1 - (t - R.clac - 1.4) / 1.6) + .3 * retTiembla(t, R.clac + .5, 3, 14) : 0, t > T.pliego ? .5 * retBote(t, T.pliego, 1, .4) : 0), ojos: fu ? (t < R.miran ? 'izq' : t < R.destapa ? 'susto' : 'neutro') : ojos, tiembla: susto ? 1 : 0 }); }
  if (t < T.brusca - .95) return;
  /* Brusca: cae de pie, y sigue masticando */
  { const y = retCae(t, T.brusca, 640) + (t > R.clac ? retSube(t, 210, 18) : 0), fu = t >= C.fuente, pos = t < T.brusca + 1.4 ? 'mastica' : t < C.vacio ? 'quieta' : t < R.nada ? 'huele' : t < C.susto ? 'mastica' : t < C.retiro ? 'mira' : t < R.gira ? 'mastica' : t < R.vuelve ? 'mira' : 'mastica';
    if (!fu) D.viaBrusca(t < C.llega ? { pos, en: [-230, y, 210], giro: -90, alabeo: 5 * retTiembla(t, T.brusca, 9, 30) } : { pos: 'mastica', en: [-384, 0, 182], giro: 90 }); else if (t < C.reflejo) D.viaBrusca({ pos: 'huele', en: [112, 0, 452], giro: 90 }); else D.viaBrusca({ pos: t < C.peligro ? 'mastica' : 'tumbada', en: [-440, 0, 250], giro: -90 }); }
  /* la pelusa: tarda, porque no pesa. Se posa encima de él, y al levantarse la vuelca */
  if (t > T.pelusa - 1.7) { const x0 = 2, z0 = RET_P[1] + 78, s = clamp((t - T.pelusa + 1.7) / 1.7), a = R.alza + .1, casa = [-176, 176]; if (t < T.pelusa) D.viaPelusa({ en: [x0 + Math.sin(s * 9.4) * 46 * (1 - s), 6 + 330 * Math.pow(1 - s, 1.3), z0], sopla: Math.cos(s * 9.4), sq: -.4 }); else if (t < a) D.viaPelusa({ en: [x0, 5 + retBote(t, T.pelusa, 7, .3), z0], sq: retTiembla(t, T.pelusa, 6, 22) * .8, mira: t > T.pelusa + .3 ? -1 : 0 }); else if (t < a + .5) { const u = (t - a) / .5; D.viaPelusa({ en: [lerp(x0, -58, u), 5 + 92 * u * (1 - u) * 1.5, lerp(z0, 122, clamp(u * 4))], pos: 'quieta', ojos: 's', sq: -.3 }); } else if (t < C.fuente) { const q = R.visita + .62, r = t < q ? ruta(t, [[a + .5, -58, 122], [a + 1.5, ...casa]]) : ruta(t, [[q, ...casa], [q + .7, -46, 92]]), z1 = R.gira + .72; D.viaPelusa({ en: [r.en[0], r.anda ? 0 : t > R.clac ? retSube(t, casa[1], 44) : 0, r.en[1]], pos: r.anda ? 'anda' : entre(t, R.clac, R.clac + 1.6) || entre(t, z1, z1 + 1.3) ? 'susto' : 'quieta', t0: t > z1 ? z1 : R.clac + .1, rec: r.anda ? r.rec : undefined, mira: t < R.clac ? 1 : t < C.llega ? 0 : 1 }); } else D.viaPelusa({ en: [-236, 0, 372], mira: 1 }); }
}

/* ---------- LOS VECINOS ---------- */
let RET_S = null, RET_V = null;   // SKI y la vecina, tal como han quedado en este cuadro
/* en la plaza, cada uno en lo suyo, desde que SKI pregunta si todo es de papel */
function retPlaza(t, D) {
  const R = RET, C = RET_CORTE; if (t < C.llega || t >= C.fuente) return; const a = C.papel, q = (id, o) => D.vecino(id, o);
  q('panadero', { en: [-392, 452], postura: entre(t, a, a + 2) ? 'saluda' : 'reposo', giro: -90 }); q('florista', { en: [-440, 250], giro: -90, postura: 'reposo' });
  q('cartero', { ...ruta(t, [[a - 1.5, 520, 330], [a + 5, 250, 360]]), giro: 90 }); q('viejo', { en: [330, 452], giro: 90, postura: 'mira' });
  /* la niña se queda justo detrás de SKI: solo se la ve cuando él se pone de canto */
  { const r = ruta(t, [[a - .6, 214, 330], [C.canto - .3, 20, 236]]); q('nina', { ...r, giro: 90, postura: r.anda ? 'anda' : entre(t, R.gira + .5, R.vuelve) ? 'saluda' : 'reposo' }); }
  const L = []; for (let k = 0; k < 4; k++) { const r = ruta(t, [[a - .4 + k * .16, 190 + k * 34, 300], [a + 3.6 + k * .16, -330 + k * 34, 268]]); L.push({ ...r, postura: r.anda ? 'corre' : 'reposo', giro: 90, col: k + 1 }); } D.vecConfetis(L);
}
/* en la fuente: han venido a mirar */
function retCorro(t, D) {
  const R = RET, C = RET_CORTE; if (t < C.fuente) return; const mi = t >= C.caras - .01, V = (id, x, z, g, post, o = {}) => D.vecino(id, { en: [x, z], giro: g, postura: post, ...o }), acerca = en01(t, R.tinta + .1, R.tinta + 1.2), otra = en01(t, R.destapa + 1.1, R.destapa + 1.9), incl = -4 * en01(t, R.miran + .1, R.miran + .8);
  if (!mi) { V('viejo', 330, 470, 90, 'reposo'); V('vieja', 284, 486, 90, 'mira'); V('panadero', -376, 470, -90, 'mira'); V('cartero', 250, 520, 90, 'reposo'); V('vecina', -262, 520, -90, 'mira'); return; }
  const sen = entre(t, R.trazo - .45, R.nosabe + .6);
  if (!entre(t, C.codo, C.nosabe)) RET_V = V('vecina', RET_F[0] - 116 + 8 * acerca, 434, -90, sen ? 'senala' : t > R.nosabe + .6 ? 'mejilla' : t > R.miran + .4 && t < R.larga ? 'mira' : 'reposo', { alabeo: incl });
  V('nina', -226 + 8 * acerca, 402, -90, t > R.nosabe + .3 ? 'aplaude' : 'mira', { alabeo: incl * 1.3 });
  V('panadero', -270 + 8 * acerca, 420, -90, t < R.cuantatinta ? 'mira' : t > R.trazo ? 'asiente' : 'reposo', { alabeo: incl }); V('viejo', -322 + 6 * acerca, 436, -90, 'mira', { alabeo: incl });
  V('cartero', 158 - 8 * acerca, 470, 90, t > R.trazo ? 'asiente' : 'mira', { alabeo: -incl }); V('vieja', 214, 486, 90, 'mira', { alabeo: -incl }); V('florista', 268, 470, 90, 'reposo');
}
/* los confetis: se suben unos encima de otros y tiran de la goma */
const RET_CB = [-132, 440], RET_CA = 31; 
function retConfetis(t, D) {
  const R = RET, C = RET_CORTE; if (t < C.fuente) return; const L = [], u = Math.max(0, viaGomaU(t)), plas = R.plas, seq = [C.bien - .3, C.bien + .12, C.bien + .5, C.bien + .92], fino = entre(t, C.bien, C.goma) || entre(t, C.peligro, C.caras) || undefined;
  /* la torre */
  if (t < C.peligro) { let mano = null; for (let k = 0; k < 4; k++) { const lean = u * (3 + 11 * k), x0 = RET_CB[0] - 14 * 0, t0 = seq[k], s = t - t0; let x, y, z = RET_CB[1] - .6 * k, p, i, al = 0; if (t < C.reflejo) { const r = ruta(t, [[C.fuente + .5 + k * .2, -330 - k * 30, 412], [C.reflejo + .4, -196 - k * 26, 412]]); L.push({ ...r, postura: r.anda ? 'anda' : 'reposo', giro: -90, col: k + 1 }); continue; } if (s < 0) { x = x0 - 40 - k * 24; y = 0; z = 418; p = s > -.14 ? 'salta' : 'mira'; i = s > -.14 ? 0 : undefined; } else if (s < .34) { const v = s / .34; x = lerp(x0 - 40 - k * 24, x0, v); y = RET_CA * k * v + 4 * 26 * v * (1 - v); z = lerp(418, z, v); p = 'salta'; i = 1; } else if (t < plas) { x = x0 - lean; y = RET_CA * k; p = k === 3 ? (t > C.goma - .1 ? 'tira' : 'senala') : u > .02 ? 'aplaude' : 'reposo'; i = k < 3 && u > .02 ? 0 : undefined; al = k === 3 ? 10 * u : 5 * u; x += Math.sin(t * 9 + k) * .8 * (k + 1) * (t < C.goma ? 1 : .5); } else { const w = t - plas, vy = [30, 60, 110, 190][k], vx = [-20, -58, -96, -150][k]; y = Math.max(0, RET_CA * k + vy * w - 520 * w * w); x = x0 - u - 14 * k + vx * Math.min(w, .75); z -= 40 * Math.min(w, .75) * (k & 1 ? 1 : -.4); p = y > 0 ? 'salta' : 'sentado'; i = y > 0 ? 1 : undefined; al = y > 0 ? w * 500 : 0; }
      const q = { en: [x, y, z], postura: p, i, giro: -90, col: k + 1, alabeo: al, fino, vuela: y > 0 }; if (k === 3 && t < plas) mano = D.vecConfeti({ ...q, id: 'conf3', fase: 3 }); else L.push(q); }
    if (entre(t, C.goma, C.peligro)) { const P = RET_S, h = mano ? mano.punto('mano') : null; D.viaGoma(P, h ? { u: 1, hacia: t < R.goma + .25 ? P.punto([1, 112, -3]) : h } : {}); } }
  else { const w = t - C.peligro, X = [-90, -121, -152, -183]; for (let k = 0; k < 4; k++) { const huye = R.peligro + .95 + k * .09, r = ruta(t, [[huye, X[k], 416 + (k & 1) * 16], [huye + 1.1, X[k] - 190, 380 + (k & 1) * 10]]); L.push(t < huye ? { en: [X[k], 416 + (k & 1) * 16], postura: w < .35 + k * .1 ? 'sentado' : 'mira', giro: -90, col: k + 1, fino } : t < C.tapa ? { ...r, postura: 'corre', giro: 90, col: k + 1, fino } : { en: [[-102, -132, 40, 12][k] + (k < 2 ? 15 : -15) * clamp((t - R.destapa - 1.1 - k * .13) / .3), retBote(t, R.destapa + 1.1 + k * .13, 9, .3), [372, 356, 362, 346][k]], postura: t < R.trazo ? 'mira' : 'reposo', giro: k < 2 ? -90 : 90, col: k + 1 }); } }
  D.vecConfetis(L);
}
actua(RET.A, RET.END, (t, D) => { const codo = entre(t, RET_CORTE.codo, RET_CORTE.nosabe); if (codo) retCodo(t, D); else RET_S = retSki(t, D); retDoblez(t, D); retOtros(t, D); retPlaza(t, D); retCorro(t, D); retConfetis(t, D); });

/* el reflejo: en papel de plata, un reflejo también es un recorte. Él se asoma y en el agua, justo debajo, está él boca abajo: la cabeza hacia la cámara, inclinada como la suya al revés, y la goma bien clara de la careta a la nuca. f: 0…3, la onda */
const RET_RE = { cell: 1.2, n: 88, esc: 1.12, x: -20, z: -24, rot: 12 }, retReflejoQ = [0, 1, 2, 3].map(f => unaVez(() => {
  const { cell, n, esc, x: cx, z: cz, rot } = RET_RE, q = viaPieza(SKRET.tengogoma, 'quieto', { vista: 'lado', i: 0 }), w = q.c.width, h = q.c.height, d = q.c.getContext('2d').getImageData(0, 0, w, h).data, G = new Px(n, n), ca = Math.cos(rot * RAD), sa = Math.sin(rot * RAD), lee = (x, y) => { const i = (y * w + x) * 4; return x >= 0 && y >= 0 && x < w && y < h && d[i + 3] > 99 ? [d[i], d[i + 1], d[i + 2]] : null; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = (x + .5 - n / 2) * cell, v = (n / 2 - y - .5) * cell; if (Math.max(Math.abs(u), Math.abs(v), (Math.abs(u) + Math.abs(v)) * .7071) > 47) continue;
    const a = (u + Math.round(Math.sin(v * .3 + f * PI / 2) * .9) * cell - cx) / esc, b = (v - cz) / esc, gx = -14 + a * ca + b * sa, gy = 106 - (b * ca - a * sa); if (gy < 40) continue; let c = lee(Math.floor(q.pie[0] + gx / q.cell), Math.floor(q.pie[1] - gy / q.cell)); if (!c) continue; c = mixc(c, [168, 206, 222], .12);
    const ly = lerp(111, 114, clamp((gx + 35) / 39)); if (gx > -37 && gx < 5) { const e = Math.abs(gy - ly); if (e < 3) c = [255, 246, 218]; else if (e < 4.4) c = [38, 40, 52]; } G.pon(x, y, c.map(Math.round)); }
  return G.acaba(cell, [n / 2, n / 2]); }));
EXTRA_D.push((E, t, R_, mete, D) => ({
  retReflejo() { D.matriz(lamina(retReflejoQ[Math.floor(t * 5) % 4](), { grosor: .2, sombra: false }), m4.pon({ en: [FUENTE_EN[0], 24.2 + Math.sin(t * 2) * .2, FUENTE_EN[1]], inclina: 90, alabeo: 0 }), 'retReflejo'); },
  /* de qué lado va el bocadillo de quien habla: un actor de mentira, abajo del todo (el bocadillo, arriba) o arriba del todo */
  retLado(quien, lado) { const c = CAMU; if (!c) return; const y = 300 * Math.tan(c.fov * RAD / 2) * .8 * (lado === 'arriba' ? -1 : 1), p = v3.mas(v3.mas(c.ojo, c.f, 300), [0, 1, 0], y); R_.actores.push({ id: 'retLado', quien, en: p, giro: 0, alto: 1, B: [...p, ...p], vuela: true }); },
}));
const RET_LADOS = [['nada', 'ski', 1], ['retiro', 'ski', 1], ['flojito', 'doblez', 1], ['todo', 'ski', 1], ['usted', 'doblez', 1], ['queva', 'ski', 0], ['decia', 'doblez', 1], ['tengogoma', 'ski', 0], ['quedabien', 'ski', 0], ['peligro', 'ski', 0], ['larga', 'ski', 0], ['cuantatinta', 'doblez', 1], ['tinta', 'ski', 0], ['enblanco', 'doblez', 1], ['trazo', 'vecina', 0]];
actua(RET.A, RET.END, (t, D) => { if (entre(t, RET_CORTE.reflejo, RET_CORTE.bien)) D.retReflejo(); for (const [k, q, a] of RET_LADOS) if (t > RET[k] - .3 && t < RET[k + 'E'] + .5) D.retLado(q, a ? 'arriba' : 'abajo'); });

/* ---------- LAS TOMAS ---------- */
const retCrema = t => { const a = 1 - en01(t, RET.A + .04, RET.A + .34); if (a <= 0) return; const c = typeof AMC_CREMA !== 'undefined' ? AMC_CREMA : [240, 232, 212]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = `rgb(${c.join()})`; ctx.fillRect(0, 0, W, H); ctx.restore(); };
const RET_VACIO = { ojo: [0, 214, -1040], mira: [0, 214, 140], fov: 22.6 }, retToma = (k, cam, nombre, o = {}) => toma(typeof k === 'number' ? k : RET_CORTE[k], 'libro', cam, { nombre, ...o });
retToma(RET.A, t => { const u = en01(t, RET.A + .3, RET.A + 3.1); return { ojo: [0, 130, -590], mira: [0, lerp(300, 130, u), 200], fov: 28 }; }, 'cae como una hoja', { encima: retCrema });
retToma('otros', t => ({ ojo: [-8 + 8 * lin01(t, RET.otros, RET.alza), 330, -170], mira: [-6, 10, 226], fov: 38 }), 'los otros caen a su manera');
retToma('alza', { ojo: [-70, 70, -250], mira: [-20, 84, 150], fov: 33 }, 'se levanta como una puerta');
retToma('vacio', t => temblor(RET_VACIO, t, t > RET.clac && t < RET.clac + 1.4 ? 2.2 * (1 - (t - RET.clac) / 1.4) : 0), 'aquí no hay nada; clac');
retToma('susto', t => ({ ojo: [176, 74, -62 + 10 * lin01(t, RET_CORTE.susto, RET_CORTE.arriba)], mira: [192, 54, 190], fov: 32 }), 'Pliego, con la tapa levantada');
retToma('arriba', t => { const u = en01(t, RET_CORTE.arriba, RET_CORTE.retiro); return { ojo: [-70, 40, -190], mira: [30, lerp(150, 236, u), 420], fov: 52 }; }, 'el pueblo, por encima de su hombro');
retToma('retiro', { ...RET_VACIO, ojo: [0, 200, -900] }, 'retiro lo dicho');
retToma('llega', { ojo: [-64, 96, -260], mira: [-64, 84, 140], fov: 33 }, 'llega Doña Doblez');
retToma('flojito', t => { const u = en01(t, RET.flojito + 1.1, RET.flojito + 1.7) - en01(t, RET.flojito + 2.1, RET.flojito + 2.7); return { ojo: [-166, 100 - 10 * u, -110], mira: [-161, 90 - 16 * u, 130], fov: 33 }; }, 'pise flojito');
retToma('papel', t => ({ ojo: [-40 + 14 * lin01(t, RET_CORTE.papel, RET_CORTE.usted), 176, -470], mira: [-20, 118, 260], fov: 42 }), 'todo es de papel');
retToma('usted', { ojo: [-112, 106, -70], mira: [-130, 92, 130], fov: 31 }, 'usted también');
retToma('canto', { ojo: [-68, 96, -296], mira: [-68, 86, 140], fov: 31 }, 'de canto');
retToma('fuente', t => ({ ojo: [-10, 132, 0], mira: [-10, 82, 430], fov: 37 }), 'la fuente de papel de plata');
retToma('reflejo', t => ({ ojo: [-50, 240, 330], mira: [-14, lerp(58, 49, en01(t, RET_CORTE.reflejo + .1, RET_CORTE.reflejo + 1.2)), 412], fov: 34 }), 'el reflejo');
retToma('bien', t => ({ ojo: [-112, 92, 130], mira: [-106, 84, 440], fov: 32 }), 'suben por detrás');
retToma('goma', t => ({ ojo: [-196, 108, 212], mira: [-94, 86, 440], fov: 35 }), 'la goma');
retToma('peligro', { ojo: [-150, 30, 262], mira: [-140, 12, 430], fov: 34 }, 'peligro');
retToma('caras', t => { const u = lin01(t, RET_CORTE.caras, RET_CORTE.tapa); return { ojo: [-226 + 12 * u, 108, 136], mira: [-220 + 12 * u, 100, 430], fov: 25 }; }, 'están mirando');
retToma('tapa', t => ({ ojo: [-44, 112, lerp(-10, 14, en01(t, RET_CORTE.tapa, RET_CORTE.cuanta))], mira: [-44, 86, 440], fov: 34 }), 'se tapa');
retToma('cuanta', { ojo: [112, 104, 150], mira: [120, 88, 378], fov: 33 }, 'cuánta tinta');
retToma('tinta', { ojo: [-60, 104, 60], mira: [-60, 84, 430], fov: 33 }, 'tinta');
retToma('enblanco', t => ({ ojo: [-150, 112, lerp(112, 124, lin01(t, RET_CORTE.enblanco, RET_CORTE.destapa))], mira: [6, 101, 420], fov: 36 }), 'en blanco');
retToma('destapa', t => ({ ojo: [-70, 92, lerp(96, 112, lin01(t, RET_CORTE.destapa, RET_CORTE.trazo))], mira: [-70, 82, 440], fov: 33 }), 'se destapa');
retToma('trazo', t => { const u = en01(t, RET.trazo + .2, RET.nosabe); return { ojo: [-116 + 4 * u, 78, 150 + 34 * u], mira: [-112 + 6 * u, 70, 440], fov: 31 }; }, 'ese trazo');
retToma('codo', t => ({ ojo: [RET_F[0] - 20, 84, 288], mira: [RET_F[0] - 18, 68, 436], fov: 25, apertura: 1.2 }), 'el codo');
retToma('nosabe', t => ({ ojo: [-52, 118, lerp(-6, -30, en01(t, RET_CORTE.nosabe, RET.END))], mira: [-46, 88, 440], fov: 35 }), 'no sabe dónde ponerse');

/* ---------- LO QUE SE PUBLICA ---------- */
{ const R = RET, i = [1, 3, 4, 5, 6, 7, 8, 14, 15, 25, 26, 34]; Object.assign(TMK, { ret: { cae: RET_T.cae, pliego: RET_T.pliego, brusca: RET_T.brusca, alza: R.alza, casas: i.map(k => R.clac + k * PASO_ABRE + .08), salta: RET_SALTA(), gira: R.gira, vuelve: R.vuelve, estira: [R.goma + .25, R.plas], plas: R.plas, capa: RET_CORTE.tapa + .1, destapa: R.destapa + .55 } }); }
const RET_ESTRENO = [RET.A + .4, ...Object.values(RET_CORTE).map(t => t + .05), RET_T.pliego, RET_T.brusca, RET.clac + .4, RET.clac + 1, RET.clac + 1.7, RET.visita + .4, RET.gira + .9, RET.plas + .2, RET.miran + 1.2, ...RET_BAJA.flatMap(([a]) => [.01, .1, .18, .27].map(d => a + d))].sort((a, b) => a - b);

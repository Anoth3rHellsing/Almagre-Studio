/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» · 6 · LOS PASOS DE OTRO (SKPAS) · director de escenas D41 · prefijo pas / PAS_
   scenePasosSK(t) · pasTiemposSK() (para la música) · prueba: SK_TAG=d41 node pruebas/pas.js

   LO QUE CUENTAN LOS PLANOS Y NADIE DICE
     LA SAL TAPA LAS HUELLAS. Hasta que SKI dice «Voy a ir» no se ven: un soplo las destapa, una a una, hasta el horizonte. Es la misma sal que se las tragará a la vuelta.
     LOS PIES. En los saltos manda él y va a trancos, y la cámara, que corre a velocidad constante, lo ve quedarse atrás y adelantarse. En «anda» mandan las piernas: la cámara y ellas van a la vez.
     LA CUENTA ES SIEMPRE EL MISMO PLANO, cada vez desde más lejos. Él no llega a ningún sitio: solo se hace pequeño.
     LA BOTA no se enseña antes de tiempo: la última pisada se ve desde detrás de él, que la tapa.
     LA MITAD (slrMitadSK) es el único plano de ocho segundos: no se corta, no se mueve.
     GRÍMR es la luz de los ojos: se encienden cuando habla; en «tardaG» se encienden, se lo piensan y se apagan; en «Pues eso» se quedan encendidos sin decir nada.
   LOS SITIOS: del umbral a la huella n, n × 98 cm. En la 312 se para; la bota, en la 312,45. Los pasos salen de pasosSK(): los de salto y anda los pone ski12SK; los de la cuenta (que se salta números) y los
   de la sal limpia (que esperan entre uno y otro) los pone pasPisaSK, con la misma corrección para que el pie de apoyo no patine.
   ===================================================================== */
const pasCl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, pasTr = (t, a, b) => b12Su((t - a) / (b - a)), pasEn = (t, a, b) => t >= a && t < b, pasMz = (a, b, u) => a + (b - a) * u;
/* los ojos de Grímr: hablando, y dos veces callado */
function pasGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, pasCl((t - d.t + .1) / .2) * (1 - pasCl((t - z) / .35))); }
  const S = SKPAS, a = t - S.tardaG; if (a > .8 && a < 2.2) h = Math.max(h, .7 * pasTr(a, .8, 1.05) * (1 - pasTr(a, 1.3, 2))); return Math.max(h, .5 * pasTr(t, S.pueseso + .9, S.pueseso + 1.6) * (1 - pasTr(t, S.puesesoE - .1, S.limpia))); }
const pasLineaSK = (who, t) => DLG.find(d => d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .2);
/* SKI, con la cara de su línea, la máscara que se lee y los ojos de Grímr */
function pasSkiSK(put_, t, x, z, D, o = {}) { const q = { ...skiEstadoSK(t), ...D.opcSK(x, z), ...o }, d = pasLineaSK('ski', t); if (q.expr === undefined && d && d.face && d.face.expr) q.expr = d.face.expr; if (!q.expr) delete q.expr;
  const R = ski12SK(put_, t, x, z, q), g = pasGrimrSK(t); if (!R) return R; if (o.espejo12) pasEspejoSK(put_, t, R.x, z, o.dir === -1 ? -1 : 1, o.espejo12); if (!R.cara || o.vista === 'espalda' || z - CAM.z < 15 || o.sinCara) return R; if (typeof luzCaraSK === 'function') luzCaraSK(R, t, { k: .35 });
  if (g > .01) { const s = PS(z), p = PJ(R.cara[0], -R.cara[1], z), pul = g * (.8 + .2 * Math.sin(t * 9)); put_(z - 1, () => { LGF(p[0], p[1], Math.max(16, Math.min(200, 34 * s)), '255,170,70', .42 * pul); LGF(p[0], p[1], Math.max(6, Math.min(80, 11 * s)), '255,236,170', .4 * pul); }); } return R; }
/* el reflejo en el dedo de agua que tiene la sal: su propio dibujo, del revés, a franjas que tiemblan */
function pasEspejoSK(put_, t, x, z, dir, a) { const F = SK9_SK.ultF; if (!F) return; const c = elencoCanvas(SK9_SK.ultId, F), g = c.grid; let y1 = g.length - 1; while (y1 > 0 && !g[y1].some(q => q !== '.')) y1--; const fx = c.foot ?? c.width / 2;
  put_(z + 3, () => { const p = pxFoot(x, 0, z), k = SKI.cell * PS(z) * U, n = Math.min(y1 + 1, 46); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; for (let j = 0; j < n; j++) { const u = j / n, w = Math.round((.3 + u * 1.6) * Math.sin(t * 2.6 + j * .55)) * Math.max(1, Math.round(k * .5)); ctx.globalAlpha = a * (1 - u) * (j % 5 === 4 ? .45 : 1); const y = Math.round(p[1] + j * k * .72), h = Math.round(p[1] + (j + 1) * k * .72) - y; if (h < 1) continue; ctx.save(); ctx.translate(Math.round(p[0]) + w, y); ctx.scale(dir, 1); ctx.drawImage(c, 0, y1 - j, c.width, 1, Math.round(-fx * k), 0, Math.round(c.width * k), h); ctx.restore(); } ctx.restore(); T0(); }); }

/* ---- LOS PASOS QUE PONE LA ESCENA ---- */
/* la cámara que corre a la par: huellas, sin tirones */
function pasLinSK(t, modo) { const L = pasosSK().filter(p => p.modo === modo && p.t < SKPAS.cuenta), a = L[0], b = L[L.length - 1]; return a.n + (t - a.t) / (b.t - a.t) * (b.n - a.n); }
/* la última pisada antes de la cuenta: el siguiente número ya es otro, y ski12SK no sabría adónde ir */
const PAS_75_SK = () => pasosSK().find(p => p.n === 75 && p.modo === 'anda').t;
/* la cuenta: las pisadas suenan donde dice pasosSK(), pero los números saltan; aquí van seguidos desde `base`, y el suelo es el mismo por todas partes. → { n, m (pie de apoyo: 0 derecho), f, s } */
function pasCuentaSK(t, base = 240) { const L = pasosSK().filter(p => p.modo === 'anda' && p.t >= SKPAS.cuenta); let i = 0; while (i < L.length - 2 && L[i + 1].t <= t) i++; const p = L[i], q = L[i + 1], real = p.n >= 310, f = pasCl((t - p.t) / (q.t - p.t), t < p.t ? -1 : 0, .999), n = real ? p.n : base + i; return { n: f < 0 ? n - 1 : n, f: f < 0 ? 1 + f : f, s: n + f }; }
/* la sal limpia: tantea, espera, carga */
function pasCracSK(t) { const L = [{ t: 0, n: 312 }, ...pasosSK().filter(p => p.modo === 'crac')]; let i = 0; while (i < L.length - 1 && L[i + 1].t <= t) i++; const p = L[i], q = L[i + 1], e = t - p.t; if (!q) return { n: p.n, f: .3 }; const d = Math.min(q.t - p.t, 1.25), f1 = Math.min(.3, e / 1.1); return { n: p.n, f: t < q.t - d * .7 ? f1 : Math.max(f1, .3 + .7 * pasCl((t - q.t + d * .7) / (d * .7), 0, .999)) }; }
/* pone a SKI en la fila (vista perfil) en la fase f del paso que sale de la huella n */
function pasPisaSK(put_, t, D, anim, C, o = {}) { const W_ = SK12_PASO_SK[anim === 'pasBota' ? 'pasoCrac' : anim], X = C.n * ZANCADA_SK + W_.b(C.f) * SKI.cell, m = C.n % 2 ? 0 : 1; return pasSkiSK(put_, t, X, SLR_Z_SK, D, { anim, i: m * 16 + Math.min(15, Math.floor(C.f * 16)), ...o }); }
/* el mismo paso, con la bota del otro bajo el brazo */
{ const A = SKI.ANIM.tres4; if (!A.pasBota) { A.pasBota = A.pasoCrac.map(f => ({ ...f, bC: { ...f.bC, el: [-4, 6], ha: [2, 11] }, k9: { ...f.k9, obj: [['botaTumba', [8 + (f.dx || 0), 33 + (f.dy || 0)], 0, 0, 1]] }, k12: { ...(f.k12 || {}), brazoSobre: 1 } })); SKI.ANIM_T.tres4.pasBota = SKI.ANIM_T.tres4.pasoCrac; } }

/* ---- EL AIRE ---- */
/* granos a ras de suelo, de derecha a izquierda. k 0…1; y0…y1, en partes del cuadro */
function pasGranosSK(t, k, o = {}) { if (k < .02) return; const n = Math.round((o.n ?? 90) * k), px = Math.max(1, Math.round(H / 360)), y0 = o.y0 ?? .5, y1 = o.y1 ?? 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const pr = hsh(i, 77), V = W * (.35 + .9 * pr) * (.6 + .4 * hsh(i, 78)), tot = W * 1.25, x = ((hsh(i, 79) * tot - t * V) % tot + tot) % tot - W * .12, y = H * (y0 + (y1 - y0) * pr) + 4 * px * Math.sin(t * 2.4 + i); ctx.globalAlpha = Math.min(1, k * 1.3) * (.35 + .55 * hsh(i, 80)); ctx.fillStyle = i % 4 ? '#ffffff' : 'rgb(170,186,222)'; const l = Math.round((3 + 15 * hsh(i, 81) * (.4 + pr)) * px); ctx.fillRect(Math.round(x / px) * px, Math.round(y / px) * px, l, px * (pr > .8 ? 2 : 1)); } ctx.restore(); T0(); }
/* la sal que se levanta de encima de una losa en el segundo t0 */
function pasSoploSK(put_, t, x, z, t0, sem) { const e = t - t0; if (e < -.35 || e > .8) return; put_(z - 25, () => { const s = PS(z) * U, q = Math.max(1, Math.round(2.6 * s)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 90; i++) { const r = hsh(i, sem), a = e + .35 * hsh(i, sem + 1); if (a < 0) continue; const u = a / (.55 + .4 * r); if (u > 1) continue; const X = x + (hsh(i, sem + 2) - .5) * 44 - u * u * (60 + 160 * r), Y = u * (4 + 26 * hsh(i, sem + 3)), Z = z + (hsh(i, sem + 4) - .5) * 22, p = toPx(PJ(X, -Y, Z)), g = q * (hsh(i, sem + 5) > .5 ? 2 : 1); ctx.globalAlpha = u < .6 ? 1 : (1 - u) / .4; ctx.fillStyle = i % 5 ? '#ffffff' : 'rgb(196,208,234)'; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), g * 2, g); } ctx.restore(); T0(); }); }
/* cuántas losas ha destapado el viento */
const PAS_SOPLO_SK = [.55, 1.05, 1.45];
function pasDescubreSK(t) { const e = t - SKPAS.huellas; if (e < .55) return 0; if (e < 1.05) return 1; if (e < 1.45) return 2; if (e < 1.75) return 3; return Math.min(HUELLA_FIN_SK, Math.round(3 * Math.pow(110, pasCl((e - 1.75) / 1.9)))); }
/* la hora del cielo del salar: desde el viento tira a rosa, para que el verde de la otra orilla no sea un salto */
const pasHoraSK = t => { const h = horaSK(t) * .62; return pasMz(h, .66, pasTr(t, SKPAS.viento, SKPAS.trece + 1.6)); };

/* =====================================================================
   LOS DECORADOS, CON SU CÁMARA
   ===================================================================== */
/* el salar. E: { vista, ps, hc, pie, dx } · s: por dónde va la cámara */
function pasSalarSK(t, E, s, items, o = {}) { const q = typeof E === 'string' ? { ...slrEncSK(E), ...(o.enc || {}) } : { vista: 'perfil', ...E }; camSet(slrCamSK(q, s, o.cam || {})); return slrSalarSK(put, t, { vista: q.vista, s, hora: pasHoraSK(t), items, ...o }); }
/* la puerta de atrás, desde la sal o desde dentro */
const pasUmbralSK = (t, enc, items, o = {}) => cmdUmbralSK(put, t, { enc, items, ...o, salar: { hasta: t < SKPAS.huellas ? 0 : pasDescubreSK(t), ...(t < SKPAS.huellas ? { huellas: false } : {}), ...(o.salar || {}) } });
/* los de la casa, al borde: se deslizan hasta la última tabla y ahí se paran */
const PAS_GENTE_SK = [[-262, 'caracola', 1], [-196, 3, 1], [148, 7, -1], [214, 'nino', -1], [282, 12, -1], [-236, 21, 1], [176, 16, -1], [250, 25, -1]];
function pasGenteSK(put_, t, D, o = {}) { const S = SKPAS, L = o.lista || PAS_GENTE_SK; L.forEach(([x, q, dir], i) => { const at = i > 4, zf = at ? -58 : -118 + (i % 2) * 8, v = 19, llega = S.umbral + .7 + (i % 5) * .28, e = Math.max(0, llega - t), z = zf + Math.min(e * v, 70); hspPoneSK(put_, t, q, x, z, { ...D.opcSK(x, z), dir, sem: i, anim: e > 0 ? 'desliza' : 'umbral', t0: llega, ...(e > 0 ? { paso: 70 - e * v } : {}), hacia: [x * .3, -900], rastro: 60, ...(o.q || {}) }); }); }
const pasCalmaSK = (put_, t, D, o = {}) => { const [x, z, y] = D.sitios.calma, X = o.x ?? x, Z = o.z ?? z; return calmaSK(put_, t, X, Z, { ...D.opcSK(X, Z), y, dir: -1, anim: 'umbral', ...o }); };
const pasPliegoSK = (put_, t, D, o = {}) => { const x = o.x ?? -128, z = o.z ?? -128; return pliego12SK(put_, t, x, z, { ...D.opcSK(x, z), dir: 1, anim: 'umbral', ...o }); };
const pasBruscaSK = (put_, t, s, D, o = {}) => { const x = s * ZANCADA_SK, z = SLR_Z_SK + 2; return brusca12SK(put_, t, x, z, { ...D.opcSK(x, z), anim: 'trota', recorrido: x, ...o }); };

/* =====================================================================
   LOS PLANOS: [desde, nombre, lo que se pinta (t, P), opciones]. arriba: el bocadillo, arriba
   ===================================================================== */
let PAS_PL_SK = null;
function pasPlanosSK() { if (PAS_PL_SK) return PAS_PL_SK; const S = SKPAS, A = S.A, PIES = { ps: 4.27, hc: 78, pie: -150, dx: 24 };
  const salta = (P, t, D, o) => { const s = andaSK(t); return s && pasSkiSK(P, t, s.s * ZANCADA_SK, SLR_Z_SK, D, { anim: 'salta12', ...o }); }, anda = (P, t, D, o) => { const s = andaSK(t); if (s && s.n === 75 && t < S.cuenta) return pasPisaSK(P, t, D, 'andaAlto', { n: 75, f: pasCl((t - PAS_75_SK()) / .66, 0, .999) }, o); return s && pasSkiSK(P, t, s.s * ZANCADA_SK, SLR_Z_SK, D, { anim: 'andaAlto', ...o }); };
  const X312 = 312 * ZANCADA_SK, quieto = (P, t, D, o = {}) => pasSkiSK(P, t, o.x ?? X312, SLR_Z_SK, D, { anim: 'miraBota', ...o }), bota = (P, t, D) => { if (botaSK(t) === 'sal') slrBotaSK(P, t, ...D.bota); };
  const enUmbral = (P, t, D, o = {}) => { const [x, z, y] = D.sitios.ski; return pasSkiSK(P, t, o.x ?? x, o.z ?? z, D, { y, anim: 'reposo', dir: 1, ...o }); };
  return PAS_PL_SK = [
  /* 1 · LA PUERTA DE ATRÁS */
  [A, 'abre', t => { const u = pasTr(t, A + .05, A + 1.1), e = t - A; pasUmbralSK(t, 'umbral.dentroMedio', (P, t, D) => { const z = pasMz(40, 118, pasCl((e - .5) / 1.6)); pasSkiSK(P, t, 6, z, D, { y: D.sitios.ski[2], vista: 'espalda', anim: e < 2.1 ? 'seVa12' : 'reposo' }); }, { vista: 'dentro', puerta: pasMz(.3, 1, u) }); if (typeof luzCiegaSK === 'function') luzCiegaSK(.9 * (1 - pasTr(t, A + .5, A + 2.1))); }],
  [A + 2.9, 'blanco', t => pasSalarSK(t, { ps: .8, hc: 330, pie: 260, dx: 620 }, 0, (P, t, D) => { slrSkiLejosSK(P, t, -26, SLR_Z_SK, { q: 'quieto', y: 40 }); }, { huellas: false })],
  [S.umbral, 'orilla', t => pasUmbralSK(t, 'umbral.fuera', (P, t, D) => { pasGenteSK(P, t, D); pasCalmaSK(P, t, D); pasPliegoSK(P, t, D); enUmbral(P, t, D, { x: -40, dir: 1 }); })],
  [S.umbral + 1.9, 'borde', t => pasUmbralSK(t, [0, 206, -150, 330, 3.9, -72, 60, -100], (P, t, D) => pasGenteSK(P, t, D))],
  [S.obligado - .2, 'pliego', t => pasUmbralSK(t, [0, -92, -140, 380, 3.1, -128, 40, -140], (P, t, D) => { pasGenteSK(P, t, D); pasPliegoSK(P, t, D, { anim: 'reposo' }); enUmbral(P, t, D, { dir: -1 }); })],
  [S.cobrar - .2, 'cobrar', t => pasUmbralSK(t, [0, -20, -140, 420, 2.7, -128, 40, -140], (P, t, D) => { pasGenteSK(P, t, D); pasCalmaSK(P, t, D); pasPliegoSK(P, t, D, { anim: 'reposo' }); enUmbral(P, t, D, { dir: -1 }); })],
  [S.yacobro - .15, 'yacobro', t => pasUmbralSK(t, [0, -118, -136, 330, 4.4, -136, 20, -140], (P, t, D) => { pasGenteSK(P, t, D); pasPliegoSK(P, t, D, { anim: 'reposo' }); enUmbral(P, t, D, { dir: -1 }); })],
  [S.bota - .1, 'bota', t => pasUmbralSK(t, [0, -30, -140, 320, 4.4, -78, 60, -110], (P, t, D) => { pasGenteSK(P, t, D); pasCalmaSK(P, t, D); enUmbral(P, t, D, { anim: 'ataBota', t0: S.bota }); })],
  [S.bota + 2.4, 'mesa', t => cmdComedorSK(put, t, { enc: 'comedor.puertaLejos', items: (P, t, D) => { const [x, z] = D.sitios.umbral; pasSkiSK(P, t, x, z, D, { anim: 'miraDentro', t0: S.bota }); } }), { arriba: 1 }],
  [S.volver - .2, 'volver', t => pasUmbralSK(t, [0, 40, -130, 330, 3.9, -138, 20, -140], (P, t, D) => { pasGenteSK(P, t, D); pasCalmaSK(P, t, D, { anim: 'habla' }); enUmbral(P, t, D, { anim: 'reposo' }); })],
  [S.gancho - .1, 'calla', t => pasUmbralSK(t, [0, 4, -140, 380, 2.9, -120, 30, -135], (P, t, D) => { pasGenteSK(P, t, D); pasCalmaSK(P, t, D); enUmbral(P, t, D, { anim: 'miraGancho', t0: S.gancho }); })],
  [S.gancho + 1.35, 'gancho', t => utlGanchoPintaSK(t, { lleno: false })],
  [S.voyair - .35, 'voyair', t => pasUmbralSK(t, [0, 4, -140, 380, 2.9, -120, 30, -135], (P, t, D) => { pasGenteSK(P, t, D); pasCalmaSK(P, t, D); enUmbral(P, t, D, { dir: 1 }); })],
  /* 2 · LAS HUELLAS */
  [S.huellas - .15, 'losas', t => { const s = 2; pasSalarSK(t, 'perfil.losa', s, (P, t, D) => { for (let n = 1; n <= 3; n++) { const [x, z] = D.huella(n); pasSoploSK(P, t, x, z, S.huellas + PAS_SOPLO_SK[n - 1], 500 + n * 9); } }, { hasta: pasDescubreSK(t), posada: false }); pasGranosSK(t, pasTr(t, S.huellas, S.huellas + .5), { y0: .1, n: 70 }); }],
  [S.huellas + 1.75, 'fila', t => { pasUmbralSK(t, [0, 30, 134, 760, 1.15, -40, 130, -560], (P, t, D) => pasSkiSK(P, t, -62, 132, D, { y: D.sitios.ski[2], vista: 'espalda', anim: 'reposo' }), { vista: 'dentro', marco: false }); pasGranosSK(t, 1 - pasTr(t, S.prueba - .9, S.prueba), { y0: .3, n: 70 }); }],
  [S.prueba - .1, 'prueba', t => { const e = t - S.prueba, u = e < .7 ? .3 + .62 * pasTr(e, .1, .7) : .92 - .7 * pasTr(e, .85, 1.25); pasSalarSK(t, { ps: 4.27, hc: 150, pie: -150, dx: 40 }, 2, (P, t, D) => { const [x, z] = D.sitio(3); slrCrujeSK(P, t, x - 40, z - 24, { t0: S.prueba + .7, modo: 'hierve', r: 50, zs: z + 60 }); pasSkiSK(P, t, 2 * ZANCADA_SK - 32 + SK12_PASO_SK.pasoCrac.b(Math.min(.8, u)) * SKI.cell, z - 20, D, { anim: 'pasoCrac', i: 16 + Math.floor(u * 15.9) }); }, { posada: false }); }],
  /* 3 · A SALTOS */
  [S.saltos - .1, 'nosalta', t => pasUmbralSK(t, [0, -10, -150, 420, 2.4, -96, 60, -120], (P, t, D) => { pasGenteSK(P, t, D); pasCalmaSK(P, t, D); pasPliegoSK(P, t, D, { x: -30, z: -136, dir: 1 }); }, { salar: { hasta: HUELLA_FIN_SK, huellas: true } })],
  [S.saltos + 1.7, 'trancos', t => { const s = pasLinSK(t, 'salto'); pasSalarSK(t, 'perfil.sigue', s, (P, t, D) => { salta(P, t, D); pasBruscaSK(P, t, s - 2.9, D); }); }],
  [S.zancadas - .15, 'zancadas', t => { const s = pasLinSK(t, 'salto'); pasSalarSK(t, { ps: 2.14, hc: 190, pie: 330, dx: 40 }, s, (P, t, D) => { salta(P, t, D); pasBruscaSK(P, t, s - 2.5, D); }); }, { arriba: 1 }],
  [S.noventayocho - .2, 'pelusa', t => { pasSalarSK(t, { ps: 2.67, hc: 130, pie: 330, dx: 70 }, 14.4, (P, t, D) => { const s = pasLinSK(t, 'salto'); salta(P, t, D); pasBruscaSK(P, t, s - 2.6, D); const [x, z] = D.huella(14); pelusa12SK(P, t, x, z - 4, { anim: 'losa', y: 3, tam: 2, mira: 1 }); }); }, { arriba: 1 }],
  [S.anotado - .2, 'ras', t => { const s = pasLinSK(t, 'salto'); pasSalarSK(t, { ps: 2.14, hc: 34, pie: 350, dx: 50 }, s, (P, t, D) => { salta(P, t, D); pasBruscaSK(P, t, s - 2.6, D); }); }, { arriba: 1 }],
  /* 4 · LA PIERNA ANDA */
  [S.anda, 'pies', t => { const s = pasLinSK(t, 'anda'); pasSalarSK(t, PIES, s, (P, t, D) => anda(P, t, D, { espejo12: .4 }), { agua: 1 }); }],
  [S.anda + 2.75, 'pasajero', t => { const s = pasLinSK(t, 'anda'); pasSalarSK(t, 'perfil.anda', s, (P, t, D) => { anda(P, t, D, { espejo12: .42 }); pasBruscaSK(P, t, s - 2.8, D); }, { agua: 1 }); }],
  [S.quehace - .2, 'quehace', t => { const s = pasLinSK(t, 'anda'); pasSalarSK(t, { ps: 2.67, hc: 180, pie: 400, dx: 20 }, s, (P, t, D) => anda(P, t, D, { espejo12: .4 }), { agua: 1 }); }, { arriba: 1 }],
  [S.seacuerda - .2, 'seacuerda', t => { const s = pasLinSK(t, 'anda'); pasSalarSK(t, { ps: 5.34, hc: 66, pie: -60, dx: 18 }, s, (P, t, D) => anda(P, t, D, { espejo12: .4 }), { agua: 1 }); }],
  [S.deque - .2, 'deque', t => { const s = pasLinSK(t, 'anda'); pasSalarSK(t, { ps: 2.67, hc: 180, pie: 400, dx: 20 }, s, (P, t, D) => anda(P, t, D, { espejo12: .4 }), { agua: 1 }); }, { arriba: 1 }],
  [S.detodo - .2, 'detodo', t => { const s = pasLinSK(t, 'anda'); pasSalarSK(t, { vista: 'posada', ps: 1.07, hc: 300, pie: 80 }, s, (P, t, D) => { const [x, z] = D.sitio(s), a = andaSK(t); pasSkiSK(P, t, x, z, D, { anim: 'pasFrente', vista: 'frente', i: pasFaseSK(a, 'frente') }); }); }],
  [S.detodo + 2.9, 'elter', t => { const s = pasLinSK(t, 'anda'); pasSalarSK(t, { ps: 4.27, hc: 260, pie: -150, dx: 24 }, s, (P, t, D) => anda(P, t, D, {})); }],
  [S.lomismo - .2, 'lomismo', t => { const s = pasLinSK(t, 'anda'); pasSalarSK(t, { ps: 1.6, hc: 60, pie: 250, dx: 60 }, s, (P, t, D) => { anda(P, t, D, { espejo12: .45 }); }, { agua: 1 }); }, { arriba: 1 }],
  /* 5 · LA CUENTA */
  [S.cuenta - .1, 'cuenta', t => { const C = pasCuentaSK(t); pasSalarSK(t, 'fondo.espaldaLejos', C.s, (P, t, D) => { const [x, z] = D.sitio(C.s); pasSkiSK(P, t, x, z, D, { vista: 'espalda', anim: 'seVa12', i: pasFaseSK(C, 'espalda') }); }); }],
  [S.n290 - .15, 'n290', t => { const C = pasCuentaSK(t); pasSalarSK(t, { ps: 1.6, hc: 230, pie: 250 }, C.s, (P, t, D) => pasPisaSK(P, t, D, 'andaAlto', C)); }, { arriba: 1 }],
  [S.n300 - .15, 'n300', t => { const C = pasCuentaSK(t); pasSalarSK(t, { ps: .8, hc: 330, pie: 200 }, C.s, (P, t, D) => pasPisaSK(P, t, D, 'andaAlto', C)); }, { arriba: 1 }],
  [S.n310 - .5, 'n310', t => { const s = 262 + (t - S.n310) / .7; pasSalarSK(t, { ps: .3, hc: 640, pie: 130 }, s, (P, t, D) => { const [x, z] = D.sitio(s); slrSkiLejosSK(P, t, x, z, { q: 'anda', fase: (t - S.n310) / 1.4 }); }); }, { arriba: 1 }],
  [S.n310 + 1.55, 'once', t => { const C = pasCuentaSK(t); pasSalarSK(t, { ...PIES, dx: 0 }, 310.75, (P, t, D) => pasPisaSK(P, t, D, 'andaAlto', C)); }],
  [S.doce - .2, 'doce', t => { const C = pasCuentaSK(t), T = S.doce + .35; pasSalarSK(t, { vista: 'fondo', ps: 2.14, hc: 210, pie: 140 }, 312, (P, t, D) => { const s = t < T ? C.s : 312, [x, z] = D.sitio(s); pasSkiSK(P, t, x, z, D, { vista: 'espalda', anim: t < T + .12 ? 'seVa12' : 'reposo', ...(t < T + .12 ? { i: pasFaseSK(t < T ? C : { n: 312, f: 0 }, 'espalda') } : {}) }); }); }],
  /* 6 · LA MITAD */
  [S.botasola - .05, 'bota1', t => utlBotaSalPintaSK(t)],
  [S.botasola + 2.6, 'bota2', t => pasSalarSK(t, { ps: 2.14, hc: 190, pie: 300, dx: 24 }, 312, (P, t, D) => { bota(P, t, D); quieto(P, t, D); })],
  [S.orillas - .05, 'mitad', t => { slrMitadSK(put, t, {}); flush(); }],
  [S.quehiciste - .2, 'quehiciste', t => pasSalarSK(t, { ps: 2.67, hc: 170, pie: 400, dx: 20 }, 312, (P, t, D) => { bota(P, t, D); quieto(P, t, D); }), { arriba: 1 }],
  [S.loanote - .15, 'loanote', t => pasSalarSK(t, { ps: 4.27, hc: 78, pie: -150, dx: 26 }, 312, (P, t, D) => { bota(P, t, D); quieto(P, t, D); })],
  [S.viento - .1, 'viento', t => { const k = pasTr(t, S.viento, S.viento + 1.2); pasSalarSK(t, { ps: 2.14, hc: 40, pie: 330, dx: 30 }, 312, (P, t, D) => { bota(P, t, D); quieto(P, t, D, { anim: 'reposo', capa: (Math.floor(t * 9) % 8) / 8, vuelo: Math.round(k * 5) / 10, k9: { capaA: 20 + Math.round(k * 5) * 10 + 4 * (Math.floor(t * 9) % 3) } }); }); pasGranosSK(t, k, { y0: .7 }); }],
  [S.viento + 2.2, 'vientobota', t => utlBotaSalPintaSK(t)],
  [S.parar - .2, 'parar', t => { pasSalarSK(t, { vista: 'posada', ps: 2.14, hc: 170, pie: 140 }, 312, (P, t, D) => { const [x, z] = D.sitio(312); pasSkiSK(P, t, x, z, D, { vista: 'frente', anim: 'reposo' }); }); pasGranosSK(t, .6, { y0: .55 }); }],
  [S.ibasolo - .2, 'ibasolo', t => { pasSalarSK(t, { ps: 1.07, hc: 420, pie: 40, dx: -330 }, 312, (P, t, D) => { bota(P, t, D); quieto(P, t, D); }); pasGranosSK(t, .5); }],
  [S.conmigo - .2, 'conmigo', t => { pasSalarSK(t, { ps: 2.67, hc: 150, pie: 400, dx: 22 }, 312, (P, t, D) => { bota(P, t, D); quieto(P, t, D, t < S.pueseso - .1 ? {} : { anim: 'reposo' }); }); pasGranosSK(t, .4, { y0: .7 }); }, { arriba: 1 }],
  /* 7 · LO QUE NADIE HA PISADO */
  [S.limpia - .15, 'coge', t => { pasSalarSK(t, { ps: 2.67, hc: 150, pie: 330, dx: 80 }, 312, (P, t, D) => { bota(P, t, D); quieto(P, t, D, t < S.limpia + 1.2 ? { anim: 'reposo' } : { anim: 'cogeBota', t0: S.limpia + 1.2 }); }); pasGranosSK(t, .35, { y0: .7 }); }],
  [S.limpia + 2.45, 'limpia', t => { pasSalarSK(t, 'perfil.limpia', 312, (P, t, D) => quieto(P, t, D, { anim: 'cogeBota', t0: S.limpia + 1.2 })); pasGranosSK(t, .35); }],
  [S.crac + .15, 'crac', t => { const C = pasCracSK(t), T = S.crac + 1.3, e = t - T; pasSalarSK(t, { ps: 4.27, hc: 125, pie: -150, dx: 30 }, 312.6, (P, t, D) => { const [x, z] = D.huella(313); if (e >= 0) slrCrujeSK(P, t, x, z, { t0: T, modo: 'aguanta', r: 74, zs: z + 60 }); pasPisaSK(P, t, D, 'pasBota', C, { sinCara: 1 }); }, e >= 0 && e < .22 ? { cam: { ty: 14 * Math.exp(-e * 16) * Math.cos(e * 60) } } : {}); }],
  [S.otro - .1, 'otro', t => { const C = pasCracSK(t); pasSalarSK(t, 'perfil.anda', 313.6, (P, t, D) => { for (const p of pasosSK()) if (p.modo === 'crac' && p.n > 313 && p.t <= t) { const [x, z] = D.huella(p.n); slrCrujeSK(P, t, x, z, { t0: p.t, modo: 'aguanta', r: 46 }); } pasPisaSK(P, t, D, 'pasBota', C); }, { enc: { ps: 2.14, hc: 210, pie: 260 } }); pasGranosSK(t, .3); }],
  [S.n313 - .25, 'n313', t => pasSalarSK(t, { ps: 6.2, hc: 250, pie: -60 }, 312.5, (P, t, D) => pasPisaSK(P, t, D, 'pasBota', pasCracSK(t), { sinCara: 1 }))],
  [S.n313E + .3, 'trece', t => { const C = pasCracSK(t); pasSalarSK(t, { vista: 'fondo', ps: 1.6, hc: 250, pie: 380 }, 312.8 + 2.3 * pasCl((t - S.n313E) / (S.END - S.n313E)), /* la cámara lo sigue a medio paso: así el dibujo no cambia de tamaño de golpe */ (P, t, D) => { const [x, z] = D.sitio(C.n + C.f); pasSkiSK(P, t, x, z, D, { vista: 'espalda', anim: 'seVa12', i: pasFaseSK(C, 'espalda') }); }); pasGranosSK(t, .4); }],
  ]; }
/* de frente y de espaldas: el cuadro del ciclo de andar que toca a la fase del paso */
function pasFaseSK(C, v) { if (!C) return 0; const L = SKI.ANIM[v][v === 'frente' ? 'pasFrente' : 'seVa12'], n = L.length, m = C.n % 2 ? 0 : 1, f = C.f ?? C.u ?? 0; return Math.floor((m + pasCl(f, 0, .999)) / 2 * n) % n; }
if (!SKI.ANIM.frente.pasFrente) { SKI.ANIM.frente.pasFrente = (SKI.ANIM.frente.andar || SKI.ANIM.frente.reposo).slice(); SKI.ANIM_T.frente.pasFrente = .12; }

function pasPlanoSK(t) { const L = pasPlanosSK(); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; return { i, a: L[i][0], b: i < L.length - 1 ? L[i + 1][0] : SKPAS.END, n: L[i][1], f: L[i][2], ...(L[i][3] || {}) }; }
function scenePasosSK(t) { const P = pasPlanoSK(t); lightsBegin(); T0(); P.f(t, P); lightsComp(1); T0(); const y = P.arriba ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'calma']) POS[w] = y; }
/* para 65_musica.js. tabla: los pasos en la tarima · cordon · pisa: la salmuera · bota: la despega de la sal · soplo: el viento destapa las losas · silencio: la mitad exacta, ni viento */
function pasTiemposSK() { const S = SKPAS; return { SKPAS: { tabla: [S.A + .75, S.A + 1.35, S.A + 1.95], puerta: S.A + .05, cordon: S.bota + .32, pisa: S.prueba + .7, bota: S.limpia + 1.8, soplo: PAS_SOPLO_SK.map(x => S.huellas + x).concat(S.huellas + 3.6), silencio: [S.orillas - .05, S.termino] } }; }
/* la carga: tres cuadros de cada plano, para que ningún corte se pague en la función */
function pasPintaCargaSK(k) { const guarda = POS, cam = { ...CAM }, L = pasPlanosSK(); L.forEach((x, i) => { if (i % 4 !== k) return; const a = x[0] + .02, z = i < L.length - 1 ? L[i + 1][0] : SKPAS.END; for (const t of [a, a + .4, (a + z) / 2]) { POS = {}; if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(t); scenePasosSK(t); if (typeof luzCierraSK === 'function') luzCierraSK(t); } }); POS = guarda; camSet(cam); if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(0); }
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(['Contando losas…', () => pasPintaCargaSK(0)], ['Contando más losas…', () => pasPintaCargaSK(1)], ['Volviendo a empezar la cuenta…', () => pasPintaCargaSK(2)], ['Dejando una bota en su sitio…', () => pasPintaCargaSK(3)]);

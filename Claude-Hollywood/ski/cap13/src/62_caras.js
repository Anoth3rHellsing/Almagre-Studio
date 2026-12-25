/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · 10 · UNA DE LAS CARAS (SKCAR) · director D50 · prefijo car / CAR_
   Dos mitades. En la orilla, un dedal: SKI es uno más de los pequeños, y ella ve una cosa y se la calla. En la mesa del té, una pregunta: se dirige como una partida de cartas, quién mira a quién y cuándo.
   Después de la pregunta no se mueve nada, ni el vapor: el decorado y los actores se pintan con el tiempo parado (carQuietoSK). Solo se oye, y se ve, una gota.
   SKI no respira en toda la escena: su taza echa vapor y él no. Ninguna cara suya de cerca: sus primeros planos son sus manos.
   Todo es función de t y cuelga de las marcas de SKCAR. Los instantes finos, en carTiemposSK.
   ===================================================================== */
/* la mesa del té va lejos de la casa: detrás de ella, agua negra y cielo. Todo lo del té cuelga de CAR_E_SK, donde está ella */
const CAR_E_SK = 90;
const CAR_SK = { ski: [62, 100], merma: [118, 100], reco: [-190, 120], mesa: [CAR_E_SK + 259, 60], cajon: CAR_E_SK + 350, ella: CAR_E_SK, pliego: [CAR_E_SK + 129, 34], brusca: [CAR_E_SK + 533, 100], taza: [CAR_E_SK + 295, 73], suya: [CAR_E_SK + 222, 73], hoja: [CAR_E_SK + 187, 34], spr: {} };
const carClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, carSuSK = u => { u = carClSK(u); return u * u * (3 - 2 * u); }, carTrSK = (t, a, b) => carSuSK((t - a) / Math.max(1e-6, b - a)), carMzSK = (a, b, u) => a + (b - a) * u;
/* los planos: [desde, nombre] */
function carPlanosSK() { const C = SKCAR; return [
  /* la orilla */ [C.A, 'mirones'], [C.A + 1.65, 'calva'], [C.dedal, 'dedal'], [C.dedal + 2.95, 'amable'], [C.altura, 'altura'], [C.gota, 'gota'], [C.gota + 1.25, 'vara'], [C.tapon - .15, 'tapon'], [C.calla, 'calla'],
  /* el té */ [C.te, 'crece'], [C.te + 2.3, 'crias'], [C.sello, 'sello'], [C.debo - .1, 'debo'], [C.este - .1, 'este'], [C.tiembla, 'tiembla'], [C.firme - .1, 'firme'], [C.remueve, 'remueve'], [C.preguntar - .1, 'preguntar'], [C.preguntarE + .05, 'deja'], [C.milanos + .95, 'milanos'],
  [C.copia, 'copia'], [C.copia + 1.35, 'lame'], [C.prohibe + 2.2, 'nada'], [C.quemas - .1, 'quemas'], [C.secreto - .1, 'secreto'], [C.inclina, 'inclina'], [C.caras - .1, 'caras'], [C.pregunta - .2, 'quede'],
  /* el silencio */ [C.manos, 'manos'], [C.manos + 1.9, 'quieto'],
  /* la gracia */ [C.sobras - .1, 'sobras'], [C.conozco - .1, 'conozco'], [C.conozco + 3.1, 'tercera'], [C.gracia - .1, 'gracia'], [C.noserie, 'noserie'], [C.tres - .1, 'tres'], [C.tapa, 'tapa'], [C.redactada - .5, 'broma'], [C.bebe, 'bebe']]; }
function carPlanoSK(t) { const L = carPlanosSK(); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i + 1 < L.length ? L[i + 1][0] : SKCAR.END; return { n: L[i][1], a, b, e: t - a, u: carClSK((t - a) / (b - a)) }; }

/* LOS INSTANTES FINOS, para la música (m13TiemposSK los lee con guarda) y para quien quiera clavar algo */
function carTiemposSK() { const C = SKCAR, vuelta = 2 * Math.PI / 3.9, k0 = Math.ceil((C.remueve + .1) / vuelta), g = utiSelloGolpeSK(); return { SKCAR: {
  trepa: [C.A + 1.65, C.dedal],                          /* Neto sube por la espalda de ella */
  dedal: C.dedal + 2.4,                                  /* el dedal se posa en lo alto de la cabeza */
  mide: C.altura + 1.25,                                 /* Merma acaba de estirarse: ya se miran a la misma altura */
  gota: C.gota + .7, sube: [C.gota + 1.25, C.undedo],    /* tin; y el agua sube un dedo en la vara */
  mira: [C.calla + .25, C.calla + 1.35, C.calla + 2.65], /* ella mira la raya, mira a SKI, mira a la máscara (se queda ahí) */
  callada: C.calla + 3.4,                                /* se le bajan los párpados: lo sabe y no lo dice */
  te: [C.te + .5, C.te + 1, C.te + 1.5],                 /* tres tirones: SKI crece, y con cada uno salta la taza en la mesa */
  sello: g, tapa: g + 1.6,                               /* el golpe de CUMPLIDO · Pliego abre la tapa donde no le ven */
  escribe: [C.sello + 2.55, C.sello + 4.9],              /* las líneas de «Pulmones. Motivo: …» */
  tiembla: [C.tiembla + .2, C.tiembla + 1.5],            /* la taza de ella, en el plato */
  remueve: [C.remueve, C.preguntar - .1], vueltas: [0, 1].map(i => (k0 + i) * vuelta).filter(x => x < C.preguntar - .1),   /* la cuchara; y cada vuelta completa */
  deja: C.preguntarE + .4,                               /* la taza de ella toca la mesa */
  frasco: C.copia + .5, lengua: C.copia + 1.9,           /* saca el frasco del papel enrollado · la lengua de Pliego toca la hoja */
  palido: [C.copia + 2.7, C.copia + 3.9], cae: C.prohibe + 1.3,   /* se queda blanco, de la tapa a las ruedas · la hoja llega al suelo */
  inclina: C.inclina + .7,                               /* empieza a inclinarse: hacia SKI, no hacia la máscara */
  silencio: [C.preguntaE + .2, C.sobras - .1],           /* no se mueve nada */
  manoI: C.manos + .2, manoD: C.manos + .85,             /* sube una mano; sube la otra */
  pelusa: C.gracia + 1.5,                                /* «empieza a hacerme gracia»: la pelusa abre los ojos */
  el: C.ael + 1.35,                                      /* «…a él»: los ojos de ella pasan de SKI a la máscara */
  aPliego: C.tapa + .15, cierra: [C.tapa + .5, C.tapa + 2.7],   /* mira a Pliego · la tapa, muy despacio */
  bebe: C.bebe + .75 } }; }                              /* el sorbo */

/* =====================================================================
   1 · LOS ACTORES Y SUS COSAS
   ===================================================================== */
function carSkiSK(P, t, D, x, z, q = {}) { const R = ski13SK(P, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), ...q }); if (R) luzCaraSK(R, t, { k: q.cara ?? .4 }); return R; }
/* SKI en el cajón, a la mesa. e: lo que le queda de encogido (sube con el asiento, que no se pliega) */
function carSentadoSK(P, t, D, q = {}) { const e = q.encoge ?? 0, y = e > .5 ? carMzSK(34, 47, (e - .5) * 2) : 34 * Math.pow(e * 2, .8), x = CAR_SK.cajon + (q.dx || 0); luzHaloSK(P, x, 60, t, { r: 280, k: q.halo ?? 1 }); return carSkiSK(P, t, D, x, 60, { anim: 'sentadoTe', dir: -1, encoge: e, y, sombra: false, ...q }); }
function carEllaSK(P, t, x, z, q = {}) { return reco13SK(P, t, x, z, { ...luzActorSK(x, z, t), ...q }); }
function carPeqSK(P, t, id, x, z, q = {}) { return peqSK(P, t, id, x, z, { ...luzActorSK(x, z, t), ...q }); }
function carPliegoSK(P, t, q = {}) { const [x, z] = CAR_SK.pliego; return pliego13SK(P, t, x, z, { ...luzActorSK(x, z, t), dir: 1, anim: 'quieto', palido: carClSK((t - SKCAR.copia - 2.7) / 1.2), ...q }); }
/* los pequeños, dormidos encima de Brusca; ella, con la brizna en la boca, sin atreverse a masticar. ojo 0…1: la pelusa abre los suyos */
function carMontonSK(P, t, q = {}) { const [x, z] = CAR_SK.brusca, i = q.i ?? (t % 3.7 < .16 ? 5 : 0), B = brusca13SK(P, t, x, z, { anim: 'cama', dir: -1, i, sk9Brizna: 1, ...luzActorSK(x, z, t) }), d = { anim: 'duerme', sombra: false };
  carPeqSK(P, t, 'bruto', x + 27, z - 1, { ...d, y: 49 }); carPeqSK(P, t + .7, 'tara', x - 6, z - 1.5, { ...d, y: 49, dir: -1 }); carPeqSK(P, t + 1.3, 'neto', x + 21, z - 2, { ...d, y: 76 }); carPeqSK(P, t + 2, 'merma', B.testa[0] + 1, z - 2.5, { ...d, y: B.testa[1] - 1, dir: -1, ...(q.ojo > 0 ? { pelo: { fase: Math.floor(t / .4) % 6, mira: q.ojo > .5 ? -2 : 0, ojos: q.ojo > .3 ? 's' : 'a' } } : { pelo: { fase: Math.floor(t / .6) % 6, mira: 0, ojos: 'c' } }) }); return B; }
/* la taza de SKI, con su cuchara y su vapor: él no la prueba, y es lo único suyo que echa humo */
function carTazaSK(P, t, q = {}) { const [x, y] = CAR_SK.taza, h = q.salta || 0; utiTazaSK(P, t, x, y + h, 60, { cuchara: q.cuchara ?? 1, zs: 59.78, ...(q.taza || {}) }); if (q.vapor !== 0) utiVaporSK(P, t, x - 2, y + 15, 60, { n: 5, al: 46, ancho: 12, k: .8, f: .9 * (q.vapor ?? 1), zs: 59.9 }); }
/* la taza de ella cuando está en la mesa: el mismo dibujo que lleva en la mano */
function carPatSK(pt) { const S = CAR_SK.spr; if (S[pt]) return S[pt]; const { p, pal } = RC13_PAT_SK[pt], w = Math.max(...p.map(r => r.length)), c = mk(w, p.length), g = c.getContext('2d'); p.forEach((r, y) => [...r].forEach((k, x) => { if (pal[k]) { g.fillStyle = cssc(pal[k]); g.fillRect(x, y, 1, 1); } })); return S[pt] = c; }
function carPegaSK(P, c, x, y, z, cm, zs, rot = 0, a = 1) { P(zs, () => { const s = PS(z) * U * cm, p = toPx(PJ(x, -y, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a; ctx.translate(Math.round(p[0]), Math.round(p[1])); if (rot) ctx.rotate(rot); ctx.drawImage(c, Math.round(-c.width * s / 2), Math.round(-c.height * s), Math.round(c.width * s), Math.round(c.height * s)); ctx.restore(); T0(); }); }
function carSuyaSK(P, t, q = {}) { const [x, y] = CAR_SK.suya, h = q.y || 0; carPegaSK(P, carPatSK('plato'), x, y + h, 60, 2.6, 59.42); carPegaSK(P, carPatSK('tazaLlena'), x + 1, y + h + 5, 60, 2.6, 59.4); if (q.vapor !== 0) utiVaporSK(P, t, x, y + 20, 60, { n: 4, al: 40, ancho: 14, k: .8, f: .7, zs: 59.9 }); }
/* el pie de la taza de ella: sin él, de cerca, flota sobre el plato */
function carPieSK(P, t, R, an) { if (R && R.taza && R.plato && (/^(te|noPuede|inclina|pregunta)$/.test(an) || an === 'tiembla' && Math.floor(t * 10) % 2)) { const c = 2.6, [x, y] = R.plato; P(R.plato[2] - .6, () => { const s = PS(R.plato[2]) * U, p = toPx(PJ(x + 2.3 * c, -(y + 5.7 * c), R.plato[2])), q = k => Math.round(k * c * s); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(214,214,228)'; ctx.fillRect(Math.round(p[0]) - q(1.5), Math.round(p[1]), q(3), q(2.4)); ctx.restore(); T0(); }); } return R; }
/* la copia de Pliego: una hoja de papel bueno, con sus renglones y su sello */
function carHojaLzSK() { const S = CAR_SK.spr; if (S.hoja) return S.hoja; const c = mk(14, 18), g = c.getContext('2d'), r = (x, y, w, h, k) => { g.fillStyle = k; g.fillRect(x, y, w, h); }; r(0, 0, 14, 18, '#3a2434'); r(1, 1, 12, 16, '#f6ecd2'); r(1, 1, 1, 16, '#fffaf0'); r(12, 1, 1, 16, '#cdb994'); r(1, 16, 12, 1, '#cdb994'); for (const [y, w] of [[3, 8], [5, 9], [7, 7], [9, 9], [11, 5]]) r(3, y, w, 1, '#5b4c72'); r(8, 12, 4, 4, '#a8242e'); r(9, 13, 2, 2, '#e2585c'); return S.hoja = c; }
/* dónde está la hoja: sale de la tapa, a la altura de la lengua; cuando él se queda blanco, se le cae (balanceándose) y se queda en el barro */
function carHojaSK(P, t) { const C = SKCAR, [x, z] = CAR_SK.hoja, a = C.copia + 1.45, b = C.prohibe + .35, c = b + .95; if (t < a) return; const sa = carTrSK(t, a, a + .35), u = carClSK((t - b) / (c - b)); if (u >= 1) { P(z + 1, () => { const p = [[-13, 5], [11, 5], [15, -7], [-9, -7]].map(([i, j]) => toPx(PJ(x + 8 + i, -.6, z + j))); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#efe3c6'; ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.fill(); ctx.fillStyle = '#a8242e'; const q = toPx(PJ(x + 16, -.8, z - 3)), s = PS(z) * U; ctx.fillRect(Math.round(q[0] - 2 * s), Math.round(q[1] - s), Math.round(5 * s), Math.round(2 * s)); ctx.restore(); T0(); }); return; }
  const w = Math.sin(u * 9) * 11 * u * (1 - u * .5); carPegaSK(P, carHojaLzSK(), x - 26 * (1 - sa) + w, carMzSK(42, 1, u * u * .4 + u * .6) - 6 * (1 - sa), z + .5, 1.7, z + .4, -.08 + Math.sin(u * 9 + 1) * .5 * carClSK(u * 4) - .5 * (1 - sa)); }

/* =====================================================================
   2 · LA ORILLA
   ===================================================================== */
/* por dónde sube Neto: la espalda de ella, de la cola a lo alto */
const CAR_LOMO_SK = [[-352, 78, -.5], [-296, 118, -.62], [-244, 146, -.5], [-200, 172, -.6], [-160, 212, -.55], [-126, 236, -.2]];
function carLomoSK(u) { const L = CAR_LOMO_SK, q = carClSK(u) * (L.length - 1), i = Math.min(L.length - 2, Math.floor(q)), f = q - i; return L[i].map((v, j) => carMzSK(v, L[i + 1][j], f)); }
const CAR_ENC_SK = {
  mirones: { e: [140, 90, 4.27, 20, 230, 0], h: [132, 90, 4.27, 22, 240, 0] }, calva: { e: [-78, 118, 2.14, 84, 300, 0], h: [-84, 118, 2.14, 92, 316, 0] }, dedal: { e: [-82, 119, 5.35, 240, 1376, 0] },
  altura: { e: [90, 100, 6.4, 28, 236, 0], h: [90, 100, 6.4, 25, 230, 0] }, gota: { e: [48, 100, 5.35, 46, 236, 0] }, vara: { e: [0, 193, 13.2, 72, 88, 8] }, tapon: { e: [-14, 110, 1.6, 90, 150, 0] } };
function carOrillaSK(t, q) { const C = SKCAR, n = q.n, E = CAR_ENC_SK[n], [sx, sz] = CAR_SK.ski, [mx, mz] = CAR_SK.merma, [rx, rz] = CAR_SK.reco; const plano = E.e;
  oriOrillaSK(put, t, { plano, hasta: E.h, u: q.u, vivos: [[plano[0] + 40, 800, 480, .8]], items: (P, tt, D) => {
    if (n === 'mirones') { /* tres bocas abiertas y una máscara: SKI, en la fila, uno más */ const m = [-98, 252, 120]; carSkiSK(P, t, D, sx, sz, { anim: 'chico', vista: 'frente' }); [['merma', mx, 90], ['tara', 165, 88], ['bruto', 218, 92]].forEach(([id, x, z], i) => carPeqSK(P, t, id, x, z, { anim: 'boquiabierto', t0: C.A + .1 + [.75, .3, 0][i], antes: 'mirando', mira: m })); }
    if (n === 'calva') { /* y Neto, que ya va por la espalda, con el dedal puesto */ const u = (t - C.A - .75) / (C.dedal - C.A - .75), [x, y, ro] = carLomoSK(u * .96); carEllaSK(P, t, rx, rz, { anim: 'mojada' }); carPeqSK(P, t, 'neto', x, rz - 2, { y, rot: ro, anim: 'corre', vista: 'lado', sombra: false });
      carSkiSK(P, t, D, sx, sz, { anim: 'chico', dir: -1 }); [['merma', mx, 98], ['tara', 165, 88], ['bruto', 218, 92]].forEach(([id, x, z]) => carPeqSK(P, t, id, x, z, { anim: 'pasmo', dir: -1, mira: [-98, 252, 120] })); }
    if (n === 'dedal') { const u = carTrSK(t, C.dedal, C.dedal + .55), [x, y] = [carMzSK(-136, -124, u), carMzSK(228, 238, u)], ab = carTrSK(t, C.dedal + .5, C.dedal + 1.2), pone = t > C.dedal + 2.4, R = carEllaSK(P, t, rx, rz, { anim: 'mojada', haciaM: [carMzSK(-60, x, ab), 268, 60], dedal: 0 });
      /* el dedal, en ella, es el mismo que llevaba él (el de latón): se posa con un botecito */ if (pone && R && R.copa) { const d = t - C.dedal - 2.4, v = carSuSK(d / .16); peqSombreroSK(P, t, 'dedal', carMzSK(-125, R.copa[0] - 1, v), carMzSK(268, R.copa[1] + 12.5, v) + Math.sin(v * Math.PI) * 5 + (d > .16 ? Math.abs(Math.sin((d - .16) * 11)) * 3 * Math.exp(-d * 7) : 0), rz, { k: 1.16, zs: rz - 3, inc: -.1, ...luzActorSK(rx, rz, t) }); }
      const e = t - C.dedal, an = e < .55 ? { anim: 'desliza' } : e < 1.38 ? { anim: 'ofreceDedal' } : { anim: 'ponDedal', t0: C.dedal + 1.38 }; carPeqSK(P, t, 'neto', x, rz - 2, { y, sombra: false, vista: 'tres4', ...an, mira: R && R.copa ? [R.copa[0], R.copa[1], rz] : undefined }); if (e > 2.4) luzFocoSK(-98, 256, rz - 6, 46, { col: [255, 236, 190], k: .7 * Math.exp(-(e - 2.4) * 3), aire: .2 }); }
    if (n === 'altura') { /* Merma se estira lo que puede. SKI no tiene que agacharse: es la primera vez */ const s = carTrSK(t, C.altura + .55, C.altura + 1.2), gi = t > C.altura + .4; carSkiSK(P, t, D, sx, sz, { anim: 'chico', dir: 1, vista: gi ? 'tres4' : 'frente' }); carPeqSK(P, t, 'merma', mx - 4 * s, mz, { dir: -1, anim: 'mira', mira: [sx, carMzSK(150, 25, carTrSK(t, C.altura + .15, C.altura + .5)), mz], P: { sq: Math.round((1 + .3 * s) * 50) / 50 } }); }
    if (n === 'gota') { /* tin: los dos vuelven la cabeza al agua */ const v = t > C.gota + .82; carSkiSK(P, t, D, sx, sz, { anim: 'chico', dir: 1, vista: v ? 'espalda' : 'tres4' }); carPeqSK(P, t, 'merma', mx - 4, mz, { dir: v ? 1 : -1, anim: 'mira', vista: v ? 'espalda' : 'tres4', P: { sq: 1.3 } }); }
    if (n === 'vara') { const [vx, vz] = D.sitios.vara, sale = t > C.undedo - .15; carRayaSK(P, t, D); carPeqSK(P, t, 'neto', vx + 35, vz - 4, sale ? { dir: -1, anim: 'habla', mira: [vx, 8, vz] } : { dir: -1, anim: 'mideVara', u: .1 + .75 * carClSK((t - C.gota - 1.25) / 1.1) }); POS.neto = H * .9; }
    if (n === 'tapon') { const s = 1; carEllaSK(P, t, rx, rz, { anim: 'reposo', haciaM: [0, 0, 170] }); carSkiSK(P, t, D, sx + 26, sz, { anim: 'chico', dir: -1 }); carPeqSK(P, t, 'merma', mx + 26, mz, { dir: -1, anim: 'mira', mira: [sx, 25, mz], P: { sq: 1.3 * s } }); carPeqSK(P, t, 'neto', 34, 176, { dir: 1, anim: 'mirando', mira: [sx, 30, sz] }); carPeqSK(P, t, 'tara', 196, 88, { dir: -1, anim: 'reposo' }); carPeqSK(P, t, 'bruto', 250, 92, { dir: -1, anim: 'reposo' }); /* Brusca sigue donde cayó en la escena 9, con Ganga en la boca */ brusca13SK(P, t, 335, 128, { anim: 'sujetaGanga', dir: -1, ...luzActorSK(335, 128, t) }); POS.ski = 0; } } }); }
/* la raya de tiza de Neto, donde estaba el agua: sube el agua y la tapa. Un anillo de luz al compás de la gota */
function carRayaSK(P, t, D) { const C = SKCAR, V = D.vara, y0 = -10.06, y = V.nivel[1], z = V.z, bajo = carClSK((y - y0 + .42) / .4); P(z - .2, () => { const s = PS(z) * U, a = toPx(PJ(-7.6, -y0, z)), b = toPx(PJ(7.6, -y0, z)), px = Math.max(2, Math.round(s * .42)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1 - .72 * bajo; ctx.fillStyle = bajo > .5 ? '#c4dcf4' : '#fff6e2'; for (let x = a[0]; x < b[0]; x += px) ctx.fillRect(Math.round(x), Math.round(a[1] + (hsh(Math.round(x), 3) > .7 ? 1 : 0) + bajo * Math.sin(t * 5 + x * .06) * px * .6), px, Math.round(px * 1.25));
    /* el filo del agua contra la madera, encendido mientras sube */ const g = toPx(PJ(0, -y, z)), k = .35 + .65 * carTrSK(t, C.gota + .8, C.gota + 1.6) * (1 - .6 * carTrSK(t, C.undedo + .6, C.undedo + 1.6)); ctx.globalAlpha = k; ctx.fillStyle = '#9ff0dc'; for (let x = a[0] - 5 * s; x < b[0] + 5 * s; x += px * 2) if (hsh(Math.round(x / px), Math.floor(t * 8)) > .3) ctx.fillRect(Math.round(x), Math.round(g[1] + Math.sin(x * .04 + t * 3) * px * .4), px * 2, px); ctx.restore(); T0(); }); luzFocoSK(0, y, z - 14, 42, { col: [126, 232, 196], k: .55, aire: .16, actor: 0 }); }

/* =====================================================================
   3 · EL TÉ
   ===================================================================== */
/* el tiempo del decorado y de los actores: después de la pregunta, se para */
const carQuietoSK = t => { const a = SKCAR.preguntaE + .2; return t > a && t < SKCAR.sobras - .1 ? a : t; };
/* lo que mide SKI al sentarse: tres tirones, como un acordeón al que le dan aire (a quince posturas por segundo: caben en la carga) */
function carCreceSK(t) { const e = Math.floor((t - SKCAR.te) * 15 + .01) / 15; return Math.round((1 - .4 * carTrSK(e, .4, .6) - .34 * carTrSK(e, .9, 1.1) - .26 * carTrSK(e, 1.4, 1.62)) * 25) / 25; }
/* LA PARTIDA: la cámara está del lado de quien manda, y cierra un poco con cada réplica. Hasta «Firmé», SKI (por encima de su hombro, o él entero); desde «¿Preguntar puede?», los dos; desde la pregunta de ella, ella; desde «Tres veces», nadie: todos lejos.
   Los bocadillos, arriba: el aire de encima de la mesa es suyo. Aquí las x se cuentan desde ella; el alto de una cosa en pantalla es 360 + pie − alto · s */
const CAR_TE_SK = Object.fromEntries(Object.entries({
  crece: { e: [265, 60, 2.14, 108, 306, 0] }, crias: { e: [525, 100, 4.27, 60, 292, 0], h: [519, 100, 4.27, 62, 296, 0] },
  /* SKI */ debo: { e: [368, 60, 2.14, 130, 486, 0], h: [364, 60, 2.24, 130, 514, 0] }, este: { e: [310, 60, 4.27, 120, 444, 0], h: [304, 60, 4.27, 120, 444, 0] }, tiembla: { e: [201, 60, 8.53, 140, 1200, 0], h: [205, 60, 8.96, 140, 1266, 0] }, firme: { e: [354, 60, 2.67, 150, 570, 0], h: [350, 60, 2.8, 150, 604, 0] },
  /* los dos */ preguntar: { e: [300, 60, 1.75, 120, 406, 0], h: [286, 60, 1.9, 120, 450, 0] }, deja: { e: [212, 60, 7.47, 100, 610, 0] }, milanos: { e: [334, 60, 2.14, 130, 496, 0], h: [326, 60, 2.3, 130, 540, 0] },
  copia: { e: [155, 60, 5.35, 112, 620, 0] }, lame: { e: [163, 34, 5.35, 44, 140, 0], h: [157, 34, 5.8, 44, 140, 0] }, nada: { e: [-60, 60, .95, 170, 96, 0] }, quemas: { e: [255, 60, 3.2, 90, 345, 0] }, secreto: { e: [137, 34, 6.4, 40, 140, 0], h: [133, 34, 7.2, 42, 140, 0] },
  inclina: { e: [253, 60, 2.14, 130, 404, 0], h: [240, 60, 2.67, 130, 427, 0] },
  /* ella */ caras: { e: [291, 60, 3.2, 150, 609, 0], h: [284, 60, 3.5, 150, 675, 0] }, quieto: { e: [279, 60, 1.6, 440, 262, 0] }, sobras: { e: [394, 60, 3.2, 130, 410, 0], h: [390, 60, 3.3, 130, 422, 0] }, conozco: { e: [312, 60, 4.27, 100, 446, 0], h: [312, 60, 4.6, 100, 480, 0] }, tercera: { e: [300, 60, 3.2, 170, 756, 0], h: [294, 60, 3.4, 170, 818, 0] }, gracia: { e: [425, 70, 3.2, 90, 330, 0], h: [418, 70, 3.4, 90, 345, 0] },
  /* nadie */ tres: { e: [330, 60, 1.6, 110, 348, 0] }, tapa: { e: [230, 60, 2.14, 110, 346, 0] }, bebe: { e: [290, 60, 1.75, 90, 316, 0], h: [345, 60, 1.5, 90, 280, 0] } }).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([q, E]) => [q, [E[0] + CAR_E_SK, ...E.slice(1)]]))]));
/* SKI de espaldas, en primer término: su hombro. (px, py): dónde cae lo alto de la capucha en la pantalla de 1280 × 720; z, lo cerca que está */
function carHombroSK(P, t, D, px, py, z) { const k = (z - CAM.z) / FOC, x = CAM.x + (px - 640) * k; carSkiSK(P, t, D, x, z, { anim: 'reposo', vista: 'espalda', dir: -1, y: -CAM.y - (py - 360 - CAM.ty) * k - 178, sombra: false, i: 0 }); }
function carTeSK(t0, q) { const C = SKCAR, n = q.n, E = CAR_TE_SK[n], t = carQuietoSK(t0), X = CAR_SK.ella, Z = 64, cara = [CAR_SK.cajon - 9, 107, 60], pecho = [CAR_SK.cajon - 12, 74, 60], caja = [CAR_SK.pliego[0] + 10, 50, CAR_SK.pliego[1]], quieto = t !== t0;
  oriOrillaSK(put, t, { plano: E.e, hasta: E.h, u: q.u, amb: 'te', gotas: !quieto, mesa: { sitio: CAR_SK.mesa, tazas: 0, cajonX: CAR_SK.cajon, ...(n === 'debo' || n === 'firme' ? { cajon: false } : {}) }, vivos: [[X + (n === 'crias' ? 545 : n === 'gracia' ? 400 : 230), 760, 460, .85]], items: (P, tt, D) => {
    const ella = o => carPieSK(P, t, carEllaSK(P, t, X + (o.dx || 0), Z, o), o.anim), S = o => carSentadoSK(P, t, D, o), en = L => L.includes(n), sube = k => { POS[k] = H; }; carHojaSK(P, t);
    if (quieto) { /* en un mundo parado, una gota: cae en el agua, justo encima de su cabeza, y el anillo se le abre detrás como un halo. (La de gotasSK suena a la vez, pero cae detrás de ella y no se vería) */
      const g = gotasSK().find(v => v.t > C.preguntaE + .5 && v.t < C.sobras - .1); if (g) { const x = X + 430, z = 650, d = t0 - g.t; if (d > 0) luzTocaSK(x, z, g.t, t0, { r: 330, k: 1.4, zs: 8.9e4, put: P }); else if (d > -.42) P(8.8e4, () => { const h = -1200 * d - 400 * d * d, k = PS(z) * U, p = toPx(PJ(x, -h, z)), w = Math.max(2, Math.round(5 * k)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#bff4e2'; ctx.fillRect(Math.round(p[0] - w / 2), Math.round(p[1] - 34 * k), w, Math.round(34 * k)); ctx.restore(); T0(); }); } }
    if (en(['crece', 'crias', 'este', 'preguntar', 'nada', 'quieto', 'sobras', 'conozco', 'gracia', 'tres', 'bebe', 'deja', 'quemas'])) carMontonSK(P, t, n === 'crias' ? { i: t > C.te + 3.35 && t < C.te + 3.55 ? 5 : 0 } : n === 'gracia' ? { ojo: carTrSK(t, C.gracia + 1.5, C.gracia + 1.75) } : quieto ? { i: 0 } : {});
    if (n === 'crece') { const e = carCreceSK(t), h = [.5, 1, 1.5].reduce((m, a) => { const d = t - C.te - a; return Math.max(m, d > 0 && d < .24 ? Math.sin(d / .24 * Math.PI) * 5 : 0); }, 0); ella({ anim: 'te', haciaM: [CAR_SK.cajon - 9, carMzSK(107, 66, e), 60] }); carPliegoSK(P, t); S({ encoge: e, ...(e > 0 ? { i: 0 } : { t0: C.te }) }); carTazaSK(P, t, { salta: h, vapor: 1 }); }
    if (n === 'debo') { ella({ anim: 'te', haciaM: t < C.debo + 1.7 ? cara : [X + 275, 80, 60] }); carPliegoSK(P, t); carTazaSK(P, t); carHombroSK(P, t, D, 960, 400, -230); sube('recolectora'); }
    if (n === 'este') { ella({ anim: 'te', haciaM: cara }); S({ dx: -4 * carTrSK(t, C.este, C.este + .5) }); carTazaSK(P, t); sube('ski'); }
    if (n === 'tiembla') { ella(t < C.tiembla + .2 ? { anim: 'te', haciaM: cara } : { anim: 'tiembla', t0: C.tiembla + .2, dur: 1.4, haciaM: cara }); luzFocoSK(X + 210, 145, 40, 44, { col: [255, 226, 176], k: .5, aire: 0 }); carTazaSK(P, t); }
    if (n === 'firme') { ella({ anim: 'noPuede', u: carClSK((t - C.firme) / 1.1), dx: -8 * carTrSK(t, C.firme, C.firme + .8) }); carPliegoSK(P, t); carTazaSK(P, t); carHombroSK(P, t, D, 1000, 390, -180); sube('recolectora'); }
    if (n === 'preguntar') { ella({ anim: 'te', dx: -8 * (1 - carTrSK(t, C.preguntar + .9, C.preguntarE)), haciaM: t < C.preguntar + 1 ? [X + 255, 70, 60] : cara }); carPliegoSK(P, t); S({ dx: -6 }); carTazaSK(P, t); sube('ski'); }
    if (n === 'deja') { const u = carSuSK((t - C.preguntarE - .05) / .35), h = carMzSK(58, 0, u); if (u < 1) ella({ anim: 'te', y: h - 58, sombra: false }); else { /* se agacha a dejarla y se vuelve a levantar */ ella({ anim: 'reposo', y: -58 * (1 - carTrSK(t, C.preguntarE + .5, C.preguntarE + 1.15)), sombra: false, haciaM: [CAR_SK.suya[0], 80, 60] }); carSuyaSK(P, t, { y: Math.max(0, 1.4 * Math.sin((t - C.preguntarE - .4) * 26) * Math.exp(-(t - C.preguntarE - .4) * 9)) }); } carTazaSK(P, t); S({ dx: -6 }); sube('recolectora'); }
    if (n === 'milanos') { ella({ anim: 'reposo', haciaM: cara }); carSuyaSK(P, t); carPliegoSK(P, t); S({ dx: -6 }); carTazaSK(P, t); sube('recolectora'); }
    if (n === 'copia') { const R = ella({ anim: 'sacaCopia', u: carClSK((t - C.copia) / 1.15), haciaM: [X + 211, 128, 60] }); if (R && R.frasco) luzFocoSK(R.frasco[0], R.frasco[1], 40, 40, { col: [255, 236, 190], k: .8, aire: .1 }); carPliegoSK(P, t); carSuyaSK(P, t); S({ dx: -6 }); carTazaSK(P, t); }
    if (n === 'lame') { const e = t - C.copia - 1.56; ella({ anim: 'sacaCopia', u: 1, haciaM: [X + 211, 128, 60] }); S({ dx: -6 }); carTazaSK(P, t); carPliegoSK(P, t, e < 0 ? {} : e < 2.38 ? { anim: 'lame', t0: C.copia + 1.56 } : { anim: 'reposo' }); carSuyaSK(P, t); }
    if (n === 'nada') { const m = t > C.prohibe + 3; ella({ anim: 'reposo', haciaM: m ? cara : caja }); carSuyaSK(P, t); carPliegoSK(P, t, { anim: 'reposo' }); S({ dx: -6 }); carTazaSK(P, t); POS.pliego = 0; }
    if (n === 'quemas') { ella({ anim: 'reposo', haciaM: caja }); carSuyaSK(P, t); carPliegoSK(P, t); S({ dx: -9 }); carTazaSK(P, t); sube('ski'); }
    if (n === 'secreto') { ella({ anim: 'reposo', haciaM: caja }); carSuyaSK(P, t); carPliegoSK(P, t, { anim: 'reposo' }); S({ dx: -9 }); carTazaSK(P, t); }
    if (n === 'inclina') { ella({ anim: 'inclina', u: carClSK((t - C.inclina - .5) / 1.9), haciaM: pecho }); carPliegoSK(P, t); S({ dx: -9 }); carTazaSK(P, t); }
    if (n === 'caras') { ella({ anim: 'pregunta', haciaM: pecho }); carPliegoSK(P, t); S({ dx: -9 }); carTazaSK(P, t); sube('recolectora'); }
    if (n === 'quieto') { ella({ anim: 'pregunta', haciaM: pecho, q: 4 }); carPliegoSK(P, t); S({ dx: -9, i: 0 }); carTazaSK(P, t); }
    if (n === 'sobras') { S({ dx: -5 }); carTazaSK(P, t); ella({ anim: 'pregunta', haciaM: pecho }); sube('ski'); }
    if (n === 'conozco') { const h = .5 + .5 * Math.sin(t * 5.1); S({ dx: -5, i: 0 }); luzFocoSK(cara[0], 104, 48, 70, { col: LUZ_COL_SK.ambar, k: .42 + .12 * h, aire: .14, actor: 0 }); carTazaSK(P, t); sube('grimr'); }
    if (n === 'tercera') { const m = t > C.conozco + 3.6; ella({ anim: 'mediotaza', haciaM: m ? cara : pecho }); carPliegoSK(P, t); S({ dx: -5 }); carTazaSK(P, t); sube('grimr'); }
    if (n === 'gracia') { const k = carTrSK(t, C.gracia, C.gracia + 2.4); S({ dx: -5, i: 0 }); luzFocoSK(cara[0], 104, 48, 70 + 90 * k, { col: LUZ_COL_SK.ambar, k: .45 + .3 * k, aire: .2 * k, actor: 0 }); carTazaSK(P, t); sube('grimr'); }
    if (n === 'tres') { S({ dx: -3 }); carTazaSK(P, t); carPliegoSK(P, t); ella({ anim: 'mediotaza', haciaM: cara }); sube('ski'); }
    if (n === 'tapa') { ella({ anim: 'miraPliego', u: carClSK((t - C.tapa - .15) / .8), haciaM: t < C.tapa + .15 ? cara : caja }); carPliegoSK(P, t, t > C.tapa + .5 ? { anim: 'cierraTapa', u: carClSK((t - C.tapa - .5) / 2.2, 0, .999) } : { anim: 'reposo' }); S({ dx: -3 }); carTazaSK(P, t); }
    if (n === 'bebe') { ella({ anim: 'bebe', u: carClSK((t - C.bebe) / 2.9) }); carPliegoSK(P, t, { anim: 'cierraTapa', u: .999 }); S({}); carTazaSK(P, t); } } }); }

/* LAS MANOS, como se las ve él: una de cada color, sobre el mantel. Sube una, sube la otra. Ni el vapor se mueve */
function carManosSK(t) { const C = SKCAR, e = t - C.manos, sube = (a, h) => { const u = carClSK((e - a) / .42); return Math.round((1 - (1 - (1 - u) ** 3)) * h); };
  utiInsertoSK(t, {}, q => { const g = q.g; q.D(utiMantelLzSK()); utiGloSK(g, 70, 10, 190, .3, '255,206,140'); q.D(utiTazaLzSK(), 96, -58); const I = utiManoSkiSK('I', 'carI', 'palma', { x: 92, y: 128, esc: 1.5, rot: Math.PI - .16, f: [.22, .16, .2, .3], ab: .9, pf: .25, pa: 8 }, 'calido'), N = utiManoSkiSK('D', 'carD', 'palma', { x: 228, y: 128, esc: 1.5, rot: Math.PI + .16, f: [.22, .16, .2, .3], ab: .9, pf: .25, pa: 8 }, 'calido');
    for (const [M, a] of [[I, .02], [N, .62]]) { const y = sube(a, 150); if (y > 148) continue; g.globalAlpha = .3; q.D(utiSiluetaSK(M), 5, y + 9); g.globalAlpha = 1; q.D(M, 0, y); } utiVinetaSK(q, .45, '26,16,40'); }); }

/* =====================================================================
   4 · LA ESCENA
   ===================================================================== */
const CAR_PP_SK = { amable: 'amable', calla: 'calla', quede: 'quede', broma: 'broma' };
/* «¿Se lo ha dicho usted a él?»: la misma mirada con la que se calló en la orilla (SKI en las pupilas, y luego la máscara), pero ahora lo pregunta. u: dónde va esa mirada */
const carNoSerieSK = t => { const C = SKCAR; return carMzSK(.4, .55, carTrSK(t, C.noserie, C.ael + 1.3)) + .3 * carTrSK(t, C.ael + 1.3, C.ael + 2.3); };
function sceneCarasSK(t) { const q = carPlanoSK(t), n = q.n, C = SKCAR; lightsBegin(); T0();
  if (CAR_PP_SK[n]) { luzAmbSK('horneado'); rc13CaraSK(t, CAR_PP_SK[n]); } else if (n === 'noserie') { luzAmbSK('horneado'); rc13CaraSK(t, 'calla', { u: carNoSerieSK(t), fondo: 'te' }); } else if (n === 'tiembla' && typeof utiTiemblaPintaSK === 'function') { luzAmbSK('horneado'); utiTiemblaPintaSK(t, { a: t - SKCAR.tiembla }); } else if (n === 'sello') { luzAmbSK('horneado'); utiSelloPintaSK(t); } else if (n === 'remueve') { luzAmbSK('horneado'); utiTePintaSK(t); } else if (n === 'manos') { luzAmbSK('horneado'); carManosSK(t); }
  else { if (CAR_ENC_SK[n]) carOrillaSK(t, q); else carTeSK(t, q); flush(); } lightsComp(1); T0(); }
/* LA CARGA: solo el primer cuadro de los planos que más tropezaban al cortar (medido con FRIO=1 en pruebas/car.js), y una postura de cada tirón de SKI. [plano, instantes 0…1] */
const CAR_HORNO_SK = { mirones: [.01], calva: [.01], vara: [.01], crece: [.01, .237, .44, .672], deja: [.01], manos: [.6] };
function carCargaSK(H) { const pos = POS, cam = { ...CAM }, L = carPlanosSK(); POS = {}; try { L.forEach(([a, n], i) => { const b = i + 1 < L.length ? L[i + 1][0] : SKCAR.END; for (const u of H[n] || []) { const t = a + (b - a) * u; luzEmpiezaSK(t); sceneCarasSK(t); luzCierraSK(t); } }); } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Contando un chiste viejo…', () => { carHojaLzSK(); carPatSK('plato'); carPatSK('tazaLlena'); carCargaSK(CAR_HORNO_SK); }]);

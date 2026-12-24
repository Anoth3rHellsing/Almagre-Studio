/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» · 3 · EL DE SIEMPRE (SKSIE) · director de escenas D38 · prefijo sie / SIE_
   sceneSiempreSK(t) · sieTiemposSK() (para la música, al final) · prueba: SK_TAG=d38 node pruebas/sie.js

   LO QUE CUENTAN LOS PLANOS Y NADIE DICE
     LA ESCALERA es de caracol de verdad: era su abuelo. Hasta entonces, SKI da un peldaño y espera; después sube de puntillas, y detrás, en fila, los otros dos.
     EL ABRIGO se lo traga ENTERO: un segundo sin SKI, solo un abrigo de pie en mitad de un cuarto. Luego asoman los ojos. Al andar dentro no se le ven los pies: se desliza, como la gente de la casa.
     GRÍMR CUENTA CON NÚMEROS, y la imagen enseña lo que mide: la altura en el abrigo, el peso en el hueco de la colcha, los once años junto a la vela que alguien cambia cada día. Las cotas son ámbar, como sus ojos.
     «NO ESTÁ ANOTADO»: SKI se ha sentado en el borde, de cara al abrigo. Las runas buscan por la pared, entre los dos, y se apagan. Un solo plano, de «busca» al registro.
     LA FIRMA: ella tapa la vieja con el codo; se ríe por la nariz; lo levanta: ponía lo mismo.
     EL MONTAJE: cada trampa se ve antes de leerse. La rodilla (cambia de pierna a medio paso), la canción (primero el susto, luego las lágrimas), el niño (de espaldas; se vuelve y tiene barba) y la ventana.
     «...No»: los dos de espaldas, a la ventana, sin cortar desde «Ya. Qué horror.». Cuando contesta, en el cristal se encienden dos ojos, muy poco. No vuelve a pasar nada.
   Cámara quieta en todos los planos: siePlanosSK() → [desde, nombre, dónde, encuadre, opciones]. La mesa del comedor no se enseña aquí (es de SKFAL): mesa: false y encuadres que la dejan fuera.
   ===================================================================== */
const sieCl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, sieTr = (t, a, b) => b12Su((t - a) / Math.max(1e-3, b - a)), sieEn = (t, a, b) => t >= a && t < b;
const sieLineaSK = (who, t) => DLG.find(d => d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .2);
/* los ojos de Grímr: cuando habla y, sin decir nada, mientras busca */
const SIE_RUNAS_SK = [.2, .85, 1.5], SIE_APAGA_SK = 2.25;
function sieGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, sieCl((t - d.t + .1) / .2) * (1 - sieCl((t - z) / .35))); } const e = t - SKSIE.busca; if (e > .1 && e < SIE_APAGA_SK + .5) h = Math.max(h, sieCl((e - .1) / .2) * (.65 + .35 * Math.sin(t * 31) * Math.sin(t * 13)) * (1 - sieCl((e - SIE_APAGA_SK) / .5))); return h; }
/* SKI, con la cara de su línea y los ojos de Grímr */
function sieSkiSK(put_, t, x, z, D, o = {}) { const q = { ...skiEstadoSK(t), ...D.opcSK(x, z), ...o }; if (q.expr === undefined) { const d = sieLineaSK('ski', t); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski12SK(put_, t, x, z, q), g = sieGrimrSK(t); if (!R || !R.cara || o.vista === 'espalda' || o.sinCara || z - CAM.z < 15) return R; if (typeof luzCaraSK === 'function') luzCaraSK(R, t, { k: .35 });
  if (g > .01) { const s = PS(z), p = PJ(R.cara[0], -R.cara[1], z), pul = g * (.8 + .2 * Math.sin(t * 9)); put_(z - 1, () => { LGF(p[0], p[1], Math.max(16, Math.min(200, 34 * s)), '255,170,70', .42 * pul); LGF(p[0], p[1], Math.max(6, Math.min(80, 11 * s)), '255,236,170', .4 * pul); }); } return R; }

/* =====================================================================
   EL ABRIGO, POR DENTRO: las posturas de K22 y una más, la que hace gracia: el cuello cerrado y nadie dentro
   ===================================================================== */
{ const A = SKI.ANIM.tres4; if (!A.sieAbrigo) { const f = A.abrigo12, d = f[6], hu = (h, q = {}, a = {}) => ({ ...d, ...q, k12: { ...d.k12, abrigo: { ...d.k12.abrigo, echa: 1, hunde: h, ...a } } });
  /* 0–5 se lo echa · 6 y 7 nadie (se asienta) · 8 asoma la capucha · 9 los ojos · 10 mira a un lado · 11 al otro · 12 parpadea · 13 y 14 las mangas, a ver si dan de sí */
  A.sieAbrigo = [...f.slice(0, 6), hu(9, { hy: 12, ojos: 'parpadeo' }, { f: 1, manga: 1 }), hu(9, { hy: 12, ojos: 'parpadeo' }, { f: 1.6 }), hu(4, { hy: 7, ojos: 'parpadeo' }, { f: 1.8 }), hu(0, { hy: 3, ojos: 'punto' }, { f: 2 }), hu(0, { hy: 1, ojos: 'lado' }, { f: 2.4 }), hu(0, { hy: 1, ojos: 'neutro' }, { f: 2.6 }), hu(0, { hy: 1, ojos: 'parpadeo' }, { f: 2.6 }), hu(0, { hy: 0, ojos: 'abajo' }, { f: 3, manga: 2 }), hu(0, { hy: 0, ojos: 'abajo' }, { f: 3.3, manga: -1 })]; SKI.ANIM_T.tres4.sieAbrigo = .13; if (!SKI.UNA.includes('sieAbrigo')) SKI.UNA.push('sieAbrigo'); } }
const SIE_ECHA_SK = .5;   /* desde SKSIE.abrigo: cuándo lo descuelga */
function sieAbrigoISK(t) { const e = t - SKSIE.abrigo - SIE_ECHA_SK; if (e < .78) return Math.max(0, Math.floor(e / .13)); if (e < .9) return 6; if (e < 1.95) return 7; if (e < 2.03) return 8; if (e < 2.5) return 9; if (e < 2.95) return 10; if (e < 3.3) return 11; if (e < 3.42) return 12; return Math.floor((t - SKSIE.abrigo) / .3) % 2 ? 13 : 14; }

/* =====================================================================
   LOS PLANOS
   ===================================================================== */
const siePol = (g, r) => cmdPolarSK(g, r);
function siePlanosSK() { const S = SKSIE; return [
  [S.A, 'sube', 'escalera', 'escalera.general'],
  [S.caracol - .25, 'caracol', 'escalera', [33.9, { ps: 2.9, sigue: 1, dx: -95, mira: 92, ojo: 150, sy: 20 }]],
  [S.yaloveo - .2, 'yaloveo', 'escalera', [31, { ps: 3.3, sigue: 1, dx: 30, mira: 104, ojo: 90, sy: 10 }]],
  [S.abuelo - .2, 'abuelo', 'escalera', [33.9, { ps: 2.2, sigue: 1, dx: -120, mira: 120, ojo: 170, sy: 20 }]],
  [S.puntillas - .2, 'puntillas', 'escalera', [15.6, { ps: 2.75, sigue: 1, dx: -20, mira: 92, ojo: 150, sy: 20 }]],
  [S.cuarto, 'cuarto', 'cuarto', 'cuarto.general'],
  [S.cuarto + 1.75, 'vela', 'cuarto', 'cuarto.vela'],
  [S.cuarto + 2.75, 'abrigo', 'cuarto', [-150, 800, 3.2, -126, 20, 0, -120]],
  [S.asaba - .55, 'asaba', 'cuarto', [-60, 780, 2.7, -80, 40, 0, -120]],
  [S.cama - .1, 'cuelga', 'cuarto', [-150, 800, 3.2, -126, 20, 0, -120]],
  [S.cama + 1.25, 'cama', 'cuarto', [168, 780, 3.4, -86, 40, 0, -140]],
  [S.estado - .2, 'estado', 'cuarto', [212, 790, 5, -84, 40, 0, -120]],
  [S.nodices - .2, 'nodices', 'cuarto', [48, 780, 2.7, -112, 40, 0, -130]],
  [S.conquien - .2, 'conquien', 'cuarto', [212, 790, 5, -84, 40, 0, -120]],
  [S.elcuarto - .2, 'elcuarto', 'cuarto', 'cuarto.general'],
  [S.elcuartoE - .1, 'pies', 'cuarto', [104, 780, 5.2, -66, 40, 0, -150]],
  [S.comoera - .2, 'comoera', 'cuarto', [48, 780, 2.7, -112, 40, 0, -130]],
  [S.medidas - .1, 'alto', 'cuarto', [-140, 860, 3.5, -90, 0, 0, -120]],
  [S.medidas + 2.7, 'peso', 'cuarto', [90, 780, 5, -52, 40, 0, -150]],
  [S.medidas + 5.35, 'anos', 'cuarto', [310, 830, 4.6, -100, 0, 0, -115]],
  [S.comoera2 - .2, 'comoera2', 'cuarto', [120, 760, 3.7, -92, 30, 0, -112]],
  [S.busca - .15, 'busca', 'cuarto', [-30, 790, 2.75, -116, 0, 0, -122], { lado: 'abajo' }],
  [S.registro, 'registro', 'mostrador', [8, 800, 4.2, -142, 20, 0, -150]],
  [S.registro + 2.55, 'InsLibro', null],
  [S.rie - .35, 'rie', 'mostrador', [92, 870, 4.6, -152, 10, 0, -145]],
  [S.mismoE + .2, 'InsMismo', null],
  [S.montaje + .6, 'montaje', 'zaguan', [96, 760, 2.05, -150, 40, -60, -140]],
  [S.rodilla - .2, 'rodilla', 'zaguan', [118, 740, 3.3, -64, 30, 0, -115]],
  [S.ahiva - .15, 'ahiva', 'zaguan', [190, 740, 2.9, -58, 50, 0, -120]],
  [S.laotra - .2, 'laotra', 'zaguan', [214, 750, 3.9, -54, 20, 0, -112]],
  [S.laotra + .85, 'cambia', 'zaguan', [330, 740, 3.4, -44, 40, 0, -115]],
  [S.pide - .05, 'pide', 'comedor', [-126, ...siePol(-126, 420), 430, 2.9, -78, 40, -118]],
  [S.canta - .2, 'canta1', 'comedor', [-78, ...siePol(-78, 420), 420, 3.2, -118, 30, -118]],
  [S.canta + 2, 'susto', 'comedor', [-126, ...siePol(-126, 420), 400, 3.5, -80, 30, -112]],
  [S.canta + 3.2, 'canta2', 'comedor', [-70, ...siePol(-74, 430), 560, 2.05, -140, 40, -120]],
  [S.canta + 4.9, 'lloran', 'comedor', [-126, ...siePol(-126, 420), 400, 3.5, -80, 30, -112]],
  [S.igual + 1.05, 'igual', 'comedor', [-92, ...siePol(-94, 420), 470, 2.6, -78, 40, -118]],
  [S.boton - .15, 'boton', 'comedor', [150, ...siePol(150, 420), 400, 3.9, -72, 30, -90]],
  [S.boton + 1.15, 'PpNino', null],
  [S.prestadoE - 1.15, 'coge', 'comedor', [150, ...siePol(150, 420), 400, 3.7, -56, 30, -90]],
  [S.ventana - .1, 'ventana', 'comedor', [72, ...siePol(76, 500), 470, 2.7, -124, 30, -120]],
  [S.huerto - .2, 'huerto', 'comedor', [58, ...siePol(72, 470), 380, 4.1, -112, 20, -112]],
  [S.detras - .2, 'detras', 'comedor', [92, ...siePol(82, 480), 380, 4, -112, 20, -112]],
  [S.quepasa - .2, 'quepasa', 'comedor', [72, ...siePol(76, 500), 420, 3.2, -118, 30, -118]],
  [S.nada - .2, 'nada', 'comedor', [92, ...siePol(82, 480), 380, 4, -112, 20, -112]],
  [S.nunca - .2, 'nunca', 'comedor', [58, ...siePol(72, 470), 380, 4.1, -112, 20, -112]],
  [S.piensa - .1, 'PpPiensa', null],
  [S.nopasa - .15, 'nopasa', 'comedor', [72, ...siePol(76, 500), 420, 3.2, -118, 30, -118]],
  [S.horror - .2, 'no', 'comedor', [80, ...siePol(80, 520), 560, 2.35, -84, 40, -122]]]; }
let SIE_PL_SK = null;
function siePlanoSK(t) { const L = SIE_PL_SK || (SIE_PL_SK = siePlanosSK()); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, d, A, o] = L[i]; return { n, a, d, A, i, b: i < L.length - 1 ? L[i + 1][0] : SKSIE.END, e: t - a, ...(o || {}) }; }
/* el lado de los bocadillos: abajo, salvo que el plano diga otra cosa. Al final: los muñecos escriben su POS al pintarse */
const sieLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'calma', 'huesped', 'caracola', 'nino', 'sosiego']) POS[w] = y; };

/* =====================================================================
   1 · LA ESCALERA   (un peldaño, en su sitio, son 103 cm de camino)
   ===================================================================== */
const SIE_PEL_SK = TAU * 262 / 16;
const sieCalmaSubeSK = t => 32.75 + .2 * (t - SKSIE.A);
/* SKI: sube lo que puede y espera a que ella deje sitio */
const sieSkiSubeSK = t => { const S = SKSIE, K = [[S.A, 29.55], [S.A + 1.25, 30.35], [S.A + 2.6, 30.35], [S.A + 3.2, 30.75], [S.yaloveo - .4, 30.75], [S.yaloveo - .1, 31]]; return b12Lin(K, t); };
function sieEscaleraSK(P, t) { const S = SKSIE, A = P.A; camSet(typeof A === 'string' ? psdCamSK(A) : psdCamEscSK(A[0], A[1]));
  psdEscaleraSK(put, t, { s: typeof A === 'string' ? 33 : A[0], items: (Q, t, D) => {
    const pon = (fn, s, o) => { const p = D.sube(s); return fn(p, { ...D.opcSK(p.x, p.z, { y: p.y }), dir: p.dir, ...o }); };
    if (P.n !== 'puntillas') {
      const c = sieCalmaSubeSK(t); pon((p, o) => calmaSK(Q, t, p.x, p.z, o), c, { anim: 'sube', vista: 'lado', cuesta: .2, paso: c * SIE_PEL_SK });
      const s = sieSkiSubeSK(t), anda = Math.abs(sieSkiSubeSK(t + .03) - s) > 1e-4; pon((p, o) => sieSkiSK(Q, t, p.x, p.z, D, o), s, anda ? { anim: 'andar', recorrido: s * SIE_PEL_SK, vista: 'tres4' } : { anim: P.n === 'yaloveo' ? 'miraArriba' : 'esperaS', sentado: 0, vista: 'tres4' });
    } else { /* se da cuenta; y los tres, en fila, de puntillas */
      const e = t - S.puntillas, v = pasoSK('ski', 'puntillas', 1) / SIE_PEL_SK, w = Math.max(0, e - .75), s = 15.15 + w * v, q = e < .75 ? { anim: 'miraBota', i: e < .2 ? 0 : 4, expr: e > .3 ? 'alarma' : undefined } : { anim: 'puntillas', recorrido: w * v * SIE_PEL_SK };
      pon((p, o) => sieSkiSK(Q, t, p.x, p.z, D, o), s, { ...q, vista: 'tres4' });
      const w2 = Math.max(0, e - 1), s2 = 14.2 + w2 * v; pon((p, o) => pliego12SK(Q, t, p.x, p.z, o), s2, { anim: w2 > 0 ? 'saltitos' : 'asustado', vista: undefined });
      const w3 = Math.max(0, e - 1.15), s3 = 12.95 + w3 * v; pon((p, o) => brusca12SK(Q, t, p.x, p.z, o), s3, { anim: w3 > 0 ? 'sigilo' : 'mirar', vista: undefined }); } } }); }

/* =====================================================================
   2 · EL CUARTO
   ===================================================================== */
const SIE_CAMA_SK = { x: 196, z: 784 }, SIE_BORDE_SK = { x: 128, z: 736, y: 9 };
const sieEnCamaSK = t => t >= SKSIE.cama + 1.25 && t < SKSIE.comoera2 - .2;
/* una cota ámbar, de (x0, alto0) a (x1, alto1), con sus topes: lo que mide Grímr */
function sieCotaSK(put_, z, a, b, u, al = 1) { if (u <= 0 || al <= 0) return; put_(z, () => { const p = PJ(a[0], -a[1], z), q = PJ(b[0], -b[1], z), s = PS(z), x = lerp(p[0], q[0], u), y = lerp(p[1], q[1], u), vert = Math.abs(q[1] - p[1]) > Math.abs(q[0] - p[0]), k = 8 * s, T = (X, Y) => { ctx.moveTo(X - (vert ? k : 0), Y - (vert ? 0 : k)); ctx.lineTo(X + (vert ? k : 0), Y + (vert ? 0 : k)); }; ctx.save(); ctx.globalAlpha = al; ctx.lineCap = 'square'; for (const [w, c] of [[6.4, 'rgb(58,26,16)'], [3.6, 'rgb(255,148,28)'], [1.4, 'rgb(255,236,170)']]) { ctx.strokeStyle = c; ctx.lineWidth = w * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(x, y); T(p[0], p[1]); T(x, y); ctx.stroke(); } ctx.restore(); LGF(x, y, 26 * s, '255,150,50', .5 * al * (u < 1 ? 1 : .3)); }); }
/* lo que pesa: una raya de lado a lado de la cama que se hunde donde él dormía */
function sieHuecoSK(put_, z, x0, x1, a, sag, u) { if (u <= 0) return; put_(z, () => { const s = PS(z), N = 24, n = Math.max(1, Math.round(N * u)); ctx.save(); ctx.lineCap = 'square'; for (const [w, c] of [[6.4, 'rgb(58,26,16)'], [3.6, 'rgb(255,148,28)'], [1.4, 'rgb(255,236,170)']]) { ctx.strokeStyle = c; ctx.lineWidth = w * s; ctx.beginPath(); for (const X of u < 1 ? [x0] : [x0, x1]) { const p = PJ(X, -a - 7, z), q = PJ(X, -a + 7, z); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } for (let i = 0; i <= n; i++) { const v = i / N, p = PJ(lerp(x0, x1, v), -a + sag * Math.pow(Math.sin(v * PI), .8), z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); } ctx.restore(); const q = PJ((x0 + x1) / 2, -a + sag, z); LGF(q[0], q[1], 40 * s, '255,150,50', .3 * u); }); }
/* once rayas, como en la pared de una celda: cinco, cinco y una */
function sieRayasSK(put_, z, x, a, n, t, t0, d) { put_(z, () => { const s = PS(z); ctx.save(); ctx.lineCap = 'square'; for (const [w, c] of [[6.4, 'rgb(58,26,16)'], [3.4, 'rgb(255,148,28)'], [1.2, 'rgb(255,236,170)']]) { ctx.strokeStyle = c; ctx.lineWidth = w * s; ctx.beginPath(); for (let i = 0; i < n; i++) { const u = sieCl((t - t0 - i * d) / .08); if (u <= 0) continue; const g = Math.floor(i / 5), j = i % 5, c4 = j === 4, X0 = x + g * 52 + (c4 ? -6 : j * 11), X1 = c4 ? x + g * 52 + 39 : X0 + 1, A0 = a + (c4 ? 6 : 28), A1 = a + (c4 ? 22 : 0), p = PJ(X0, -A0, z), q = PJ(X1, -A1, z); ctx.moveTo(p[0], p[1]); ctx.lineTo(lerp(p[0], q[0], u), lerp(p[1], q[1], u)); } ctx.stroke(); } ctx.restore(); }); }
/* LAS RUNAS QUE BUSCAN: tres renglones por la pared, entre SKI y el abrigo. Cada uno se enciende con su nota, corre, y se queda a medias; al final se apagan de una en una */
function sieRunasSK(put_, t) { const e = t - SKSIE.busca, z = 898; /* el cuarto se apaga un poco para que se vean, y vuelve despacio */ const no = .5 * sieTr(e, .05, .5) * (1 - .8 * sieTr(e, SIE_APAGA_SK + .2, SIE_APAGA_SK + 2.4)) * (1 - sieTr(t, SKSIE.noanotadoE, SKSIE.registro - .1)); if (no > .01) put_(z + .5, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(44,18,30,${no.toFixed(3)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); });
  if (e < SIE_RUNAS_SK[0] - .05 || e > SIE_APAGA_SK + .8) return; put_(z, () => { const s = PS(z), cell = 3.7 * s, N = 6; ctx.save(); ctx.imageSmoothingEnabled = false; for (let f = 0; f < 3; f++) { const a = e - SIE_RUNAS_SK[f]; if (a < 0) continue; for (let i = 0; i < N; i++) { const b = a - i * .045; if (b < 0) continue; const ap = e - SIE_APAGA_SK - hsh(f * 9 + i, 7) * .55, vivo = ap < 0 ? 1 : Math.max(0, 1 - ap / .14); if (vivo <= 0) continue; const corre = f === 2 ? e < SIE_APAGA_SK - .15 : e < SIE_RUNAS_SK[f + 1] + .1, n = Math.floor(hsh(f * 31 + i, corre ? Math.floor(t * 12 + i * .37) : 3) * 11), fo = Math.exp(-b / .12), k = (corre ? 1 : .78) * vivo;
      const c = cabRunaLienzoSK(n, true), X = -124 + i * 37 + (f % 2) * 8, A = 122 - f * 36, p = PJ(X, -A, z), w = c.width * cell, h = c.height * cell; ctx.globalAlpha = k; ctx.drawImage(c, Math.round(p[0] - w / 2), Math.round(p[1] - h / 2), w, h); LGF(p[0], p[1], 34 * s, '255,150,50', .26 * k + .35 * fo); } } ctx.restore(); }); }
/* el polvo que levanta algo que cae o que barre */
function siePolvoSK(put_, t, t0, x, a, z, o = {}) { const e = t - t0, d = o.d ?? .9; if (e < 0 || e > d) return; put_(z - 6, () => { const s = PS(z), n = o.n ?? 16; ctx.save(); for (let i = 0; i < n; i++) { const L = i % 2 ? 1 : -1, r = hsh(i, o.sem ?? 5), u = e / d, X = x + L * (20 + (o.an ?? 70) * r * Math.sqrt(u)), A = a + (4 + 26 * hsh(i, 8)) * Math.sin(Math.min(1, u * 1.1) * PI * .6), p = PJ(X, -A, z), q = (2 + 5 * hsh(i, 9)) * s * (.6 + u); ctx.globalAlpha = .42 * (1 - u); ctx.fillStyle = 'rgb(255,238,206)'; ctx.fillRect(Math.round(p[0] - q / 2), Math.round(p[1] - q / 2), q, q); } ctx.restore(); }); }
/* SKI en el cuarto, plano a plano */
function sieCuaSkiSK(Q, t, D, n) { const S = SKSIE, v = pasoSK('ski', 'andar', 1);
  if (n === 'cuarto') { const x = -368 + Math.min(1.45, Math.max(0, t - S.cuarto)) * v, qu = t > S.cuarto + 1.45; return sieSkiSK(Q, t, x, 730, D, qu ? { anim: 'miraArriba', sentado: 0 } : { anim: 'andar', recorrido: x + 400 }); }
  if (n === 'abrigo' && t < S.abrigo + .2) return sieSkiSK(Q, t, -158, 806, D, { vista: 'espalda', anim: 'quieto12' });
  if (n === 'abrigo') { const i = sieAbrigoISK(t); if (i === 7 || i === 8) siePolvoSK(Q, t, S.abrigo + SIE_ECHA_SK + .8, -158, 2, 790, { an: 60 }); return sieSkiSK(Q, t, -158, 800, D, { anim: 'sieAbrigo', i, sinCara: i > 1 && i < 9 }); }
  if (n === 'asaba') { /* sin pies a la vista: se desliza */ const e = Math.max(0, t - S.asaba + .55), u = sieCl((e - .15) / 1.35), x = -158 + 58 * b12Su(u); if (u > 0 && u < 1) siePolvoSK(Q, t, S.asaba - .4, x - 40, 1, 786, { an: 40, d: 1.5, n: 12 }); return sieSkiSK(Q, t, x, 790, D, { anim: 'sieAbrigo', i: u < 1 && u > 0 ? (Math.floor(e / .18) % 2 ? 10 : 11) : Math.floor(e / .4) % 2 ? 13 : 14 }); }
  if (n === 'cuelga') return sieSkiSK(Q, t, -190, 806, D, { anim: 'cuelgaAbrigo', i: Math.min(9, 4 + Math.floor(Math.max(0, t - S.cama + .1) / .16)) });
  if (sieEnCamaSK(t)) { const cae = S.cama + 1.5, e = t - cae, bo = e < 0 ? 62 * Math.pow(-e / .25, 1) : 5 * Math.exp(-e * 7) * Math.abs(Math.sin(e * 16)); siePolvoSK(Q, t, cae, 180, 60, 760, { an: 110, n: 22 });
    let i = Math.floor(t / .5) % 7; if (sieEn(t, S.cama + 2.1, S.cama + 3)) i = 8; if (n === 'pies') i = 9; if (n === 'elcuarto') i = t < S.elcuarto + 1.2 ? 0 : Math.floor(t * 1.6) % 2 ? 3 : 0; if (n === 'comoera') i = 8;
    return sieSkiSK(Q, t, SIE_CAMA_SK.x, SIE_CAMA_SK.z, D, { anim: 'tumbado12', i, dir: -1, y: 56 + bo, sombra: false }); }
  if (n === 'comoera2' || n === 'busca') { const B = SIE_BORDE_SK, q = t > S.noanotadoE - .9 ? { anim: 'sentado12', i: 5, expr: 'triste' } : { anim: 'sentado12' }; return sieSkiSK(Q, t, B.x, B.z, D, { ...q, dir: -1, y: B.y, sombra: false }); }
  return null; }
function sieCuartoSK(P, t) { const S = SKSIE, n = P.n; camSet(psdCamSK(P.A)); const puesto = t >= S.abrigo + SIE_ECHA_SK + .13 && t < S.cama + .12;
  psdCuartoSK(put, t, { abrigo: !puesto, huella: true, items: (Q, t, D) => { sieCuaSkiSK(Q, t, D, n);
    const op = (x, z) => D.opcSK(x, z), pl = (x, z, anim, dir, o = {}) => pliego12SK(Q, t, x, z, { ...op(x, z), anim: sieLineaSK('pliego', t) ? 'hablar' : anim, dir, ...o }), br = (x, z, anim, dir, o = {}) => brusca12SK(Q, t, x, z, { ...op(x, z), anim, dir, ...o });
    if (n === 'cuarto') { const x = -430 + Math.max(0, t - S.cuarto - .5) * 62; if (x > -424) pl(x, 700, 'andar', 1); }
    else if (n === 'abrigo' || n === 'asaba') { const pasmo = t > S.abrigo + 1.35; const bx = n === 'asaba' ? 42 + 12 * sieTr(t, S.asaba - .4, S.asaba + .6) : -10; br(bx, 742, n === 'asaba' && t < S.asaba + .6 ? 'sigilo' : pasmo ? 'quieta' : 'mirar', -1); pl(n === 'asaba' ? 132 : 66, 700, pasmo ? 'asustado' : 'reposo', -1); }
    else if (n === 'cuelga') { br(-10, 742, 'mirar', -1); }
    else if (n === 'elcuarto') { /* los otros dos, de guardia en la puerta: así, luego, entre SKI y el abrigo no hay nadie */ br(-330, 700, 'reposo', 1); pl(-250, 690, 'reposo', 1); }
    /* lo que mide */ const m = S.medidas; if (n === 'alto') sieCotaSK(Q, 868, [-118, 0], [-118, 191], sieTr(t, m + .15, m + 1.7));
    if (n === 'peso') sieHuecoSK(Q, 742, 58, 134, 66, 17 * b12Su((t - m - 3.75) / .7), sieTr(t, m + 2.8, m + 3.6));
    if (n === 'anos') sieRayasSK(Q, 872, 262, 142, 11, t, m + 5.5, .12);
    if (n === 'busca') sieRunasSK(Q, t); } }); }

/* =====================================================================
   3 · EL REGISTRO
   ===================================================================== */
function sieMostradorSK(P, t) { const S = SKSIE; camSet(psdCamSK(P.A)); psdZaguanSK(put, t, { vista: 'mostrador', items: (Q, t, D) => {
    const cx = 96, cz = 880, e = t - S.registro; if (P.n === 'rie') calmaSK(Q, t, cx, cz, { ...D.opcSK(cx, cz), dir: -1, anim: t < S.rie ? 'codoLibro' : t < S.mismo - .1 ? 'rieNariz' : 'habla', t0: S.rie, ...(t < S.rie ? { mira: [.4, -.7] } : {}) });
    else { /* donde él se asoma, allí está el codo */ const cu = sieTr(e, .5, .8) * (1 - sieTr(e, 1.15, 1.4)) + .6 * sieTr(e, 1.55, 1.8) * (1 - sieTr(e, 2.1, 2.3)); calmaSK(Q, t, cx - 13 * cu, cz, { ...D.opcSK(cx, cz), dir: -1, anim: 'codoLibro' }); }
    if (P.n !== 'registro') return; /* se asoma por un lado; ella no mueve el codo; se asoma por el otro */
    const F = [[0, 0, 'q'], [.4, 26, 'a'], [1.05, 0, 'q'], [1.4, 30, 'f'], [2.1, -4, 'q']]; let k = 0; while (k < F.length - 1 && e >= F[k + 1][0]) k++; const x0 = k ? F[k - 1][1] : 0, dx = lerp(x0, F[k][1], sieTr(e, F[k][0], F[k][0] + .14)), q = F[k][2]; const x = -112 + dx;
    sieSkiSK(Q, t, x, 690, D, q === 'q' ? { anim: 'quieto12' } : q === 'f' ? { anim: 'finge' } : { anim: 'esperaS', i: 1 }); } }); }

/* =====================================================================
   4 · EL MONTAJE DE SER OTRO: EL ZAGUÁN
   ===================================================================== */
const sieCojeaSK = () => { const S = SKSIE, v = pasoSK('ski', 'cojea', 1), t0 = S.ahiva + .1, x0 = 190, t1 = S.laotra + .1, x1 = x0 + (t1 - t0) * v, c = S.laotra + .95; return { v, t0, x0, t1, x1, cambia: c, t2: c + 9 * .08 }; };
function sieZaguanSK(P, t) { const S = SKSIE, n = P.n, C = sieCojeaSK(); camSet(psdCamSK(P.A)); psdZaguanSK(put, t, { silla: false, items: (Q, t, D) => { const op = (x, z) => D.opcSK(x, z), ac = (x, z) => ({ ...op(x, z), y: 0 });
    hspPoneSK(Q, t, 'sosiego', -236, 900, { ...op(-236, 900), y: -24, anim: 'sigueEnEllo' });
    if (n === 'montaje') { const v = pasoSK('ski', 'andar', 1), t1 = S.montaje + 1.15, x = 128 - Math.max(0, t1 - t) * v, qu = t >= t1;
      sieSkiSK(Q, t, x, 700, D, qu ? { anim: 'finge' } : { anim: 'andar', recorrido: x + 400 });
      const L = [[-96, 860, 4, 1], [216, 850, 9, -1], [330, 890, 16, -1], [420, 800, 23, -1], [500, 880, 1, -1]]; L.forEach(([gx, gz, q, dir], i) => hspPoneSK(Q, t, q, gx, gz, { ...ac(gx, gz), sem: i, dir, anim: t > S.montaje + .15 + i * .12 ? (i % 2 ? 'felices' : 'habla') : 'reposo', hacia: [x, 700] })); return; }
    /* la caracola, que no tiene rodillas */ const cz = 776, cx = 76; hspPoneSK(Q, t, 'caracola', cx, cz, { ...ac(cx, cz), dir: 1, anim: t < S.laotra - .1 ? 'rodilla' : 'senala', t0: S.laotra, luego: 'encantada' });
    if (n === 'rodilla') sieSkiSK(Q, t, C.x0, 700, D, { dir: -1, anim: t < S.rodillaE - .45 ? 'finge' : 'miraBota', ...(t < S.rodillaE - .45 ? {} : { i: 3 }) });
    else if (n === 'ahiva') sieSkiSK(Q, t, C.x0 + Math.max(0, t - C.t0) * C.v, 690, D, t < C.t0 ? { anim: 'finge', dir: -1 } : { anim: 'cojea', recorrido: (t - C.t0) * C.v });
    else if (n === 'cambia') { const x = C.x1 + Math.max(0, t - C.t2) * C.v; sieSkiSK(Q, t, x, 690, D, t < C.cambia ? { anim: 'cojea', i: 1 } : t < C.t2 ? { anim: 'cambiaPierna', i: Math.min(8, Math.floor((t - C.cambia) / .08)) } : { anim: 'cojea', pierna: 'I', recorrido: (t - C.t2) * C.v }); }
    else if (n === 'laotra') { /* él, parado a medio paso, en el borde */ sieSkiSK(Q, t, C.x1, 690, D, { anim: 'cojea', i: 1 }); }
    if (n === 'cambia' || n === 'ahiva') { const E = [560, 850]; hspPoneSK(Q, t, 'enseguida', E[0] - (t - S.ahiva) * 8, E[1], { ...ac(...E), dir: -1, anim: 'cruza' }); } } }); }

/* =====================================================================
   5 · EL MONTAJE DE SER OTRO: EL COMEDOR
   ===================================================================== */
/* qué cuadro de canta12 toca: la boca se abre en cada nota de verdad (m12CantoSK) */
function sieCantaISK(t) { const N = typeof m12CantoSK === 'function' ? m12CantoSK() : []; let k = -1; for (let i = 0; i < N.length; i++) if (t >= N[i].t - .04) k = i; if (k < 0) { const e = t - (N[0] ? N[0].t : SKSIE.canta + .25); return e < -.45 ? 0 : e < -.2 ? 1 : 2; } const q = N[k], e = t - q.t, ab = e < q.dur; if (!ab) return k === N.length - 1 ? (e > q.dur + .3 ? 15 : 13) : e > q.dur + .12 && N[k + 1].t - t < .16 ? 2 : 13;
  const largo = q.dur > .6 || k > 5; return largo ? 7 + Math.floor(t / .11) % 6 : 3 + Math.floor(t / .13) % 4; }
/* el susto: así cantaba. Los ojos, como platos, y ni respirar */
if (typeof hspAnSK === 'function') hspAnSK('sieSusto', [.1, .16, .5, .1], 0, (u, i, D, q) => hspMiraSK({ ...HSP_PECHO_SK, ojos: 'pasmo', est: [1.2, 2.6, 2.2, 2.2][i], cr: [0, -5, -4, -4][i], boca: [.2, .7, .35, .35][i], lab: 0, lad: i === 3 ? .02 : 0 }, q.ha ?? 60, .8), { ha: 1 });
/* los ojos de Grímr en el cristal: los de siempre, muy poco, y solo mientras contesta */
function sieCristalSK(put_, t, a) { const g = sieGrimrSK(t); if (g < .01) return; const z = a[1] + 34; put_(z, () => { const s = PS(z), k = g * (.8 + .2 * Math.sin(t * 7)); ctx.save(); for (const d of [0, 13]) { const p = PJ(a[0] + 40 + d, -132, z), w = 5.2 * s; ctx.globalAlpha = .8 * k; ctx.fillStyle = 'rgb(214,92,14)'; ctx.fillRect(p[0] - w * .8, p[1] - w * .8, w * 1.6, w * 1.6); ctx.fillStyle = 'rgb(255,214,120)'; ctx.fillRect(p[0] - w / 2, p[1] - w / 2, w, w); LGF(p[0], p[1], 20 * s, '255,130,40', .4 * k); } ctx.restore(); }); }
const sieV = (D, g, r) => D.v(...cmdPolarSK(g, r));
/* el comedor no abre ni cierra la capa de los brillos (los LGF: los ojos de Grímr): lo hace la escena */
function sieComedorSK(P, t) { const S = SKSIE, n = P.n; lightsBegin(); T0(); camSet(cmdCamSK(P.A)); cmdComedorSK(put, t, { mesa: false, items: (Q, t, D) => { const op = (x, z, e) => D.opcSK(x, z, e), hsp = (q, p, o) => hspPoneSK(Q, t, q, p[0], p[1], { ...op(p[0], p[1]), ...o }), ski = (p, o) => sieSkiSK(Q, t, p[0], p[1], D, o);
    /* 2 · LA DE SIEMPRE */
    if (n === 'pide' || n === 'susto' || n === 'lloran') { const p = sieV(D, -126, 420), an = n === 'pide' ? 'pide' : n === 'susto' ? 'sieSusto' : 'emociona'; hspTresSK(Q, t, p[0], p[1], { sep: 118, anim: an, dir: 1, actor: (x, z) => op(x, z) }); }
    if (n === 'canta1' || n === 'canta2') { const p = sieV(D, -78, 392); ski(p, { anim: 'canta', i: sieCantaISK(t) }); }
    if (n === 'canta2') { const b = sieV(D, -98, 380); brusca12SK(Q, t, b[0], b[1], { ...op(...b), anim: 'agachada', dir: -1 }); const m = sieV(D, -50, 420); hsp('enseguida', [m[0] - (t - S.canta) * 8, m[1]], { anim: 'cruza', dir: -1 }); }
    if (n === 'igual') { const p = sieV(D, -100, 440), k = sieV(D, -74, 400); hspTresSK(Q, t, p[0] - 40, p[1], { sep: 104, anim: 'emociona', dir: 1, actor: (x, z) => op(x, z) }); ski(k, { anim: 'finge', dir: -1 }); }
    /* 3 · EL BOTÓN */
    if (n === 'boton' || n === 'coge') { const p = sieV(D, 150, 400), q = [p[0] + 52, p[1] + 30], e = t - S.boton; hsp('nino', q, n === 'boton' ? { anim: 'reposo', vista: 'espalda4', dir: -1, y: -5 * Math.abs(Math.sin(sieCl((e - .2) / .7) * PI * 2)) } : { anim: 'entregado', dir: -1 }); ski([p[0] - 62, p[1]], n === 'boton' ? (e < .55 ? { anim: 'finge' } : { anim: 'miraBota', i: 3 }) : { anim: 'cogeBoton', t0: S.prestadoE - 1.3 }); }
    /* 4 · LA VENTANA */
    if (['ventana', 'huerto', 'detras', 'quepasa', 'nada', 'nunca', 'nopasa', 'no'].includes(n)) { const a = sieV(D, 69, 455), b = sieV(D, 86, 455), g = sieLineaSK('grimr', t);
      if (n === 'no') { sieCristalSK(Q, t, a); ski(a, { vista: 'espalda', anim: 'quieto12' }); hsp('huesped', b, { anim: 'mira', vista: 'espalda4', dir: -1 }); }
      else { ski(a, { anim: n === 'ventana' ? 'finge' : 'quieto12', dir: 1, ...(g && n !== 'nopasa' ? { expr: 'alarma' } : {}) }); hsp('huesped', b, { dir: -1, anim: sieLineaSK('huesped', t) ? 'habla' : 'mira' }); } } } }); lightsComp(1); T0(); }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneSiempreSK(t) { const S = SKSIE, P = siePlanoSK(t);
  if (P.n === 'InsLibro' || P.n === 'InsMismo') utlRegistroPintaSK(t);
  else if (P.n === 'PpNino') { luzAmbSK('horneado'); hspNinoPpSK(t, { t0: S.prestado - 1.02 }); }
  else if (P.n === 'PpPiensa') { luzAmbSK('horneado'); hspHuespedPpSK(t, { t0: S.piensa }); }
  else if (P.d === 'escalera') sieEscaleraSK(P, t); else if (P.d === 'cuarto') sieCuartoSK(P, t); else if (P.d === 'mostrador') sieMostradorSK(P, t); else if (P.d === 'zaguan') sieZaguanSK(P, t); else sieComedorSK(P, t);
  sieLadoSK(P); }

/* =====================================================================
   LA CARGA Y LOS TIEMPOS
   ===================================================================== */
/* pinta cada plano en la carga, para que no se note el corte: el decorado quieto y las posturas, ya con su luz. Donde hay acción, a menudo */
const SIE_ACCION_SK = { sube: .5, puntillas: .11, cuarto: .3, abrigo: .13, cuelga: .16, cama: .3, registro: .3, InsLibro: .25, InsMismo: .5, rie: .17, montaje: .2, rodilla: .3, ahiva: .11, laotra: .2, cambia: .08, pide: .22, canta1: .13, susto: .16, canta2: .13, lloran: .34, PpNino: .16, coge: .13, PpPiensa: .16 };
function sieCargaSK(a, b) { const pos = POS, cam = { ...CAM }, L = siePlanosSK(); POS = {}; try { for (let i = a; i < Math.min(b, L.length); i++) { const t0 = L[i][0] + .02, t1 = i + 1 < L.length ? L[i + 1][0] : SKSIE.END, d = SIE_ACCION_SK[L[i][1]] || 9, T = [t0 + .9 * (t1 - t0)]; for (let t = t0; t < t1 - .01; t += d) T.push(t); if (L[i][2] === 'comedor') for (let k = 0; k < 13; k++) T.push(t0); /* al cortar, la sala sale a media resolución y se afina en doce cuadros: que llegue ya afinada */ for (const t of T) { luzEmpiezaSK(t); sceneSiempreSK(t); luzCierraSK(t); } } } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Es de caracol…', () => sieCargaSK(0, 10)], ['Buscando a alguien dentro del abrigo…', () => sieCargaSK(10, 27)], ['Cojeando de la otra…', () => sieCargaSK(27, 41)], ['Aquí no pasa nada…', () => sieCargaSK(41, 99)]);
/* los instantes en que un recorrido r(t) pisa (cada `cm`) */
function siePisaSK(r, a, b, cm) { const L = []; let k = Math.floor(r(a) / cm); for (let t = a; t < b; t += .02) { const q = Math.floor(r(t) / cm); if (q !== k) { L.push(+t.toFixed(2)); k = q; } } return L; }
/* para 65_musica.js y quien quiera clavar algo */
function sieTiemposSK() { const S = SKSIE, av = SKI.AVANCE.tres4, c = SKI.cell, C = sieCojeaSK(), vp = pasoSK('ski', 'puntillas', 1), va = pasoSK('ski', 'andar', 1);
  return { SKSIE: { pasos: siePisaSK(t => sieSkiSubeSK(t) * SIE_PEL_SK, S.A + .05, S.puntillas, av.andar * c * 4).concat(siePisaSK(t => (t - S.cuarto) * va, S.cuarto + .05, S.cuarto + 1.45, av.andar * c * 4)),
    puntas: siePisaSK(t => Math.max(0, t - S.puntillas - .75) * vp, S.puntillas, S.cuarto, av.puntillas * c * 8), abrigo: S.abrigo + SIE_ECHA_SK + .2, cuelga: S.cama + .14, cama: S.cama + 1.5, runas: SIE_RUNAS_SK.map(x => S.busca + x), firma: [S.firma + .35, S.firma + 2.3], rie: S.rie + .1,
    cojea: siePisaSK(t => (t - C.t0) * C.v, C.t0, C.t1, av.cojea * c * 4).concat([C.cambia + .3], siePisaSK(t => (t - C.t2) * C.v, C.t2, S.pide, av.cojea * c * 4)), canta: S.canta + .25, boton: S.prestado - .06 } }; }

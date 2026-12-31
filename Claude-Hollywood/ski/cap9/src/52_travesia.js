/* =====================================================================
   SKI · CAPÍTULO 9 «El mundo callado» · 3 LA PUERTA DE FIELTRO (SKPTA) y 4 HOY HABLO YO (SKTRA) · director de escenas D20 · prefijo tra / TRA_
   3 · LA PUERTA · la idea: LA PUERTA LE CIERRA LA FRASE. SKI habla asomado al hueco, mirando al prado; la hoja le cae en la cara y el plano se queda
       clavado en una puerta cerrada, sin nada. De ahí, a la ciudad entera: el ruido más grande de la escena es una imagen.
   4 · HOY HABLO YO · la idea: UN HOMBRE LLENÁNDOSE. Todo lo que ve se le queda dentro. Cada gag tiene preparación, espera y remate; la espera manda.
       Hasta el primer ñi no hay ni un anillo: por eso el del ñi, que es uno, duele.
   Cómo está hecho: dos listas de planos (TRA: [desde, nombre, encuadre, encuadre al que llega, lado del bocadillo]) y lo que hace cada uno es función de t;
   los planos solo eligen cámara. Los instantes finos, para la música: traTiemposSK() (al final).
   Lo de otros: E9 praPuertaSK · E8 sorVistaSK, sorAvenidaSK, sorPuenteSK, sorViejosSK · K10 ski9SK, brusca9SK, pliego9SK · K11 topPoneSK · K12 dirTechoSK · K13 insertos y ondas.
   ===================================================================== */
const traU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), traEn = (t, a, b) => t >= a && t < b, traS = (t, a, b) => sm(traU(t, a, b));
/* cuánto brillan los ojos de Grímr (0…1): también cuando cuenta */
function traGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, traU(t, d.t - .1, d.t + .1) * (1 - traU(t, z, z + .35))); } return h; }
/* el plano que toca; su cámara va de A a B durante todo el plano */
function traPlanoSK(t, L) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, B, lado] = L[i], b = i < L.length - 1 ? L[i + 1][0] : a + 4; return { n, a, b, A, B0: B, B: B || A, lado: lado || 'arriba', i, u: clamp((t - a) / Math.max(.01, b - a)), e: t - a }; }
const traLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'brusca', 'grimrbajo']) POS[w] = y; };
const traMezSK = u => u * u * (3 - 2 * u) * .7 + u * .3;
/* SKI: su estado, los ojos encendidos cuando habla la máscara */
function traSkiSK(put_, t, x, z, D, o = {}) { const e = { ...skiEstadoSK(t), ...o }, q = D && D.opcSK ? D.opcSK(x, z, e) : e; if (!q.expr) delete q.expr; const R = ski9SK(put_, t, x, z, q), g = traGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15 && o.vista !== 'espalda') { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, Math.min(260, 34 * s)), '255,170,70', .4 * pul); LGF(p[0], p[1], Math.max(6, Math.min(100, 11 * s)), '255,236,170', .4 * pul); }); } return R; }
const traBruSK = (put_, t, x, z, D, o = {}) => brusca9SK(put_, t, x, z, D && D.opcSK ? D.opcSK(x, z, o) : o);
const traPliSK = (put_, t, x, z, D, o = {}) => pliego9SK(put_, t, x, z, D && D.opcSK ? D.opcSK(x, z, o) : o);
/* una palabra en letra pixel en un punto del mundo: solo la usa el ñi */
function traOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .9; if (a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 10)), z)), px = Math.max(2, Math.round(H / 180 * (o.k ?? 1) * (1 + .4 * Math.exp(-a * 14)))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .2) * clamp(a / .03); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(o.rot ?? -.07);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .3 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px; if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, '#3a1c18'); else pxText(ctx, s[i], xx, yy, px, '#fff2d8'); } ctx.restore(); T0(); }
/* un inserto a pantalla completa sobre el fondo de Sordina */
function traInsertoSK(t, f) { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); lightsBegin(); T0(); fill('#e2b070'); utiFondoSK({ noche: 0 }); f(); T0(); }

/* =====================================================================
   LAS POSES DE SKI QUE HACÍAN FALTA
     traAsiente (muy serio, dos veces) · traEspera (quieto, las manos a la espalda de la frase: mira arriba, a la máscara, y espera) · traPara (en seco) ·
     traTapa (las dos manos en el hocico; el cuadro, según lo alto que esté) · traSenala (¡eso, eso de ahí!) · traSuelta (el aire, fuera) · traSaluda (el brazo que señalaba acaba saludando) · traBaja (la pizarra, abajo)
   ===================================================================== */
if (typeof SKI_ANIM_34 !== 'undefined') { const F = (q = {}) => ({ manosLibres: true, brazoDelante: true, capa: 0, ojos: 'neutro', hx: 0, hy: 1, bC: { el: [-3, 6], ha: [-1, 12] }, bL: { el: [4, 6], ha: [3, 11] }, ...q, k9: { usaI: 1, ...(q.k9 || {}) } }), A = {
    traAsiente: [F(), F({ hy: 3, ojos: 'abajo' }), F({ hy: 4, ojos: 'parpadeo' }), F({ hy: 2 }), F({ hy: 1 }), F({ hy: 3, ojos: 'abajo' }), F({ hy: 4, ojos: 'parpadeo' }), F({ hy: 2 }), F({ hy: 1 })],
    traEspera: [F({ ojos: 'arriba9' }), F({ ojos: 'arriba9', hy: 0 }), F({ ojos: 'parpadeo', hy: 0 }), F({ ojos: 'arriba9', hy: 0 }), F({ ojos: 'lado' }), F({ ojos: 'lado' })],
    traPara: [F({ hx: 3, hy: 3, ojos: 'alarma', k9: { skew: 3, capaA: 28, capaAn: .85 } }), F({ hx: -1, hy: 1, ojos: 'alarma', k9: { skew: -2, capaA: -8, capaAn: .85 } }), F({ ojos: 'alarma', hy: 0 }), F({ ojos: 'arriba9', hy: -1, k9: { cabA: -5 } })],
    traTapa: [[13, 7], [14, 3], [14, -1], [13, -5], [12, -9]].map((h, i) => F({ ojos: i > 2 ? 'dolor' : 'alarma', bL: { el: [7, Math.round(h[1] / 2)], ha: h }, bC: { el: [6, 3], ha: [13, h[1] + 5] }, hx: 2, hy: i > 2 ? 0 : 2, hombros: i > 2 ? -2 : 0, palma: true, k9: { skew: 2, delI: 1 } })),
    traSenala: [[14, 5, 'alarma'], [16, 6, 'alarma'], [14, 5, 'neutro'], [16, 6, 'alarma'], [15, 6, 'neutro'], [15, 6, 'parpadeo']].map(([a, b, ojos], i) => F({ ojos, hx: 2, hy: 2, bL: { el: [8, 2], ha: [a, b] }, indiceL: true, k9: { delI: 1, skew: i % 2 ? 3 : 1 } })),
    traSuelta: [F({ ojos: 'alarma', hombros: 2, hy: 0 }), F({ ojos: 'parpadeo', hombros: 1, hy: 2 }), F({ ojos: 'parpadeo', hombros: 0, hy: 5, k9: { skew: 2 } }), F({ ojos: 'triste', hombros: 0, hy: 5, k9: { skew: 2 } }), F({ ojos: 'neutro', hombros: 0, hy: 4, k9: { skew: 1 } })],
    traSaluda: [[15, 5, 'neutro', 1], [9, -7, 'lado', 0], [6, -8, 'neutro', 0], [10, -7, 'triste', 0], [6, -8, 'triste', 0]].map(([a, b, ojos, d]) => F({ ojos, hy: 2, bL: { el: [8, d ? 2 : 0], ha: [a, b] }, ...(d ? { indiceL: true } : { palma: true }), k9: { delI: 1 } })),
    traBaja: [F({ ojos: 'triste', hy: 3 }), F({ ojos: 'triste', hy: 4, hombros: 1 }), F({ ojos: 'parpadeo', hy: 4, hombros: 1 }), F({ ojos: 'triste', hy: 4, hombros: 1 })] }, T = { traAsiente: .16, traEspera: .7, traPara: .13, traTapa: .3, traSenala: .22, traSuelta: .3, traSaluda: .3, traBaja: .4 };
  /* traPisa: el pie, encima del escalón · se posa · y suena. traAire: el pieAire de K10 con el pie un palmo más alto, para que se lea de lejos */
  A.traPisa = [[42, 'aire', 'abajo', 0], [46, 'punta', 'abajo', 0], [48, 'plano', 'alarma', -2], [48, 'plano', 'dolor', -3]].map(([y, pie, ojos, h]) => F({ ojos, hx: 2, hy: 1, hombros: h, bC: { el: [-6, 2], ha: [-11, 1] }, bL: { el: [7, 1], ha: [12, 0] }, cerca: [[31, 38], [34, y], pie], lejos: [[26, 47], [25, 56], 'plano'] })); T.traPisa = .1;
  A.traAire = SKI.ANIM.tres4.pieAire.map(f => ({ ...f, cerca: [[31, 34], [f.cerca[1][0], f.cerca[1][1] - 6], 'aire'] })); T.traAire = .1;
  for (const n in A) { SKI_ANIM_34[n] = A[n]; SKI_ANIM_T_34[n] = T[n]; } SKI.UNA.push('traAsiente', 'traPara', 'traSuelta', 'traBaja'); }

/* =====================================================================
   3 · LA PUERTA DE FIELTRO
   ===================================================================== */
const TRA_P_SK = (() => { const P = SKPTA; return { cierra: P.cierra, sello: P.suela + .75, mudo: P.boca + .2, da: P.pizarra + .7, ensenya: P.ensena, lee: P.ensena + .55 }; })();
let TRA_PL_PTA_SK = null;
function traPlanosPtaSK() { if (TRA_PL_PTA_SK) return TRA_PL_PTA_SK; const P = SKPTA, T = TRA_P_SK, E = SOR_ENC_SK.vista; return TRA_PL_PTA_SK = [
  [P.A, 'perchero', [452, 782, 6.4, -70, -40], [392, 790, 3.9, -52, 60]],
  [P.calza, 'calza', [322, 740, 3.45, 0, 405], null],
  [P.suela, 'levanta', [306, 740, 6.3, -62, 0], null],
  [T.sello, 'suela', null],
  [P.ultimas - .1, 'ultimas', [330, 740, 5.9, -92, -70], null, 'abajo'],
  [P.sonesas - .16, 'sonesas', [180, 740, 6.6, -34, 130], null, 'arriba'],
  [P.mequedan - .14, 'hueco', [330, 796, 9, -46, -50], null, 'abajo'],
  [P.sube, 'sube', null],
  [P.techo, 'techo', null],
  [P.bienvenido, 'cartel', [70, 690, 6.4, -38, 60, 0, -46], [72, 690, 8.4, -44, 40, 0, -46]],
  [P.boca - .1, 'boca', [-40, 690, 8.8, -98, 0], null],
  [P.pizarra, 'pizarra', [32, 690, 3.7, 0, 395, 0, -90], null],
  [P.escribe, 'escribe', [-34, 690, 7.4, -84, 20], null],
  [P.escribe + 1.7, 'tiza', null],
  [P.ensena - .15, 'ensena', [34, 690, 4.2, -52, 70, 0, -70], null],
  [P.ensena + .75, 'inserto', null],
  [P.ensena + 1.8, 'nada', [72, 690, 5.3, -50, 70, 0, -56], null]]; }
function scenePuertaSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKPTA.A); const P = traPlanoSK(t, traPlanosPtaSK()), n = P.n;
  if (n === 'suela') traSuelaSK(t, P); else if (n === 'sube') traSubeSK(t); else if (n === 'techo') dirTechoSK(null, t, { vista: 'cenital', luz: 'ambar', revela: 0, zoom: 1.05 });
  else if (n === 'tiza' || n === 'inserto') traInsertoSK(t, () => utiPizarraPintaSK(t, n === 'tiza' ? { esc: 7, x: .5, y: .52, rot: -.05 } : { esc: 7, x: .5, y: .5, rot: .03, tiza: false, polvo: false }));
  else if (t < SKPTA.sube) traFueraSK(t, P); else traZaguanSK(t, P); traLadoSK(P); }
/* la suela, de cerca: lo único que se lee en toda la escena de fuera */
function traSuelaSK(t, P) { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); lightsBegin(); T0(); fill('#16243a'); utiFondoSK({ prado: 1 }); const k = 1 - Math.pow(1 - clamp(P.e / .16), 2); suelaSK(null, t, { pantalla: [W * .5, H * (.5 + .1 * (1 - k)), H * 1.18], rot: -Math.PI / 2 + .06, relieve: 1, espejo: false }); }
/* por fuera: el prado, la puerta abierta y su luz */
function traFueraSK(t, P) { const S = SKPTA, n = P.n; camSet(praCamSK(P.A, P.B, traMezSK(P.u))); const abre = n === 'hueco' ? 1 - Math.pow(traU(t, S.cierra - .2, S.cierra), 1.6) : 1;
  praPuertaSK(put, t, { abre, luciernagas: n === 'hueco' ? .8 : .6, dentro: n === 'hueco' && abre > .02 ? (c, s) => traAsomaSK(t, c, s) : undefined, items: (put_, tt, D) => { if (n === 'hueco') return;
    const sx = 300, bx = 190;
    if (n === 'perchero') { const u = traS(t, S.perchero + .5, S.perchero + 1.7); traBruSK(put_, t, lerp(640, 566, u), 760, D, { dir: -1, anim: u < 1 && u > 0 ? 'andar' : 'mirar', i: u >= 1 ? 1 : undefined }); return; }
    const an = n === 'calza' ? { anim: 'calza', t0: S.calza, dur: 3.3, u: traU(t, S.calza + .1, S.calza + 3.5) } : n === 'levanta' ? { anim: 'levantaSuela', t0: S.suela - .1 } : n === 'ultimas' ? { anim: 'ultimas', t0: S.ultimas, u: traU(t, S.ultimas, S.ultimas + 1.3) } : { anim: 'reposo', expr: 'sarcasmo' };
    traSkiSK(put_, t, sx + (n === 'ultimas' ? 30 : 0), 740, D, an); traBruSK(put_, t, 452, 752, D, { dir: -1, anim: 'quieta' });
    traPliSK(put_, t, bx, 742, D, { dir: 1, anim: aviHablaSK('pliego', t) ? 'hablar' : n === 'calza' && t < S.calza + 1.6 ? 'saltitos' : 'reposo', t0: S.calza }); } }); }
/* SKI asomado al hueco redondo, hablando hacia el prado */
function traAsomaSK(t, c, s) { ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], 41 * s, 0, TAU); ctx.clip(); const S = SKPTA, e = t - S.mequedan, asoma = 1 - Math.pow(1 - clamp(e / .22 + .3), 2);   traSkiSK((z, f) => f(), t, 320, 797, null, { k: .86, y: lerp(-80, -36, asoma), anim: 'ultimas', t0: S.mequedan, lento: .62, expr: e > 2.5 ? 'neutro' : (e % 1.1) < .12 ? 'parpadeo' : 'sarcasmo', sombra: false }); ctx.restore(); }
/* LA CIUDAD: SKI, pequeño, de espaldas en la boca de la calle; la cámara sube ocho segundos */
function traSubeSK(t) { const S = SKPTA, u = traU(t, S.sube + .5, S.techo - .2); camSet(sorSubeCamSK(u)); const D = sorVistaSK(put, t, { marco: 1 - traU(u, .1, .5) }) || {}; if (u < .62) { traSkiSK(put, t, -20, 60, null, { vista: 'espalda', anim: 'reposo', y: 0 }); traBruSK(put, t, 92, 70, null, { dir: 1, anim: 'quieta' }); traPliSK(put, t, -128, 56, null, { dir: 1, anim: 'reposo' }); } flush(); if (D.fin) D.fin(); if (t < S.sube + .5) fadeTo('rgb(20,14,18)', 1 - traU(t, S.sube, S.sube + .5)); }
/* el zaguán: el topillo del cartel, la boca que se abre y se cierra, la pizarrita */
function traZaguanSK(t, P) { const S = SKPTA, T = TRA_P_SK, n = P.n; camSet(praCamSK(P.A, P.B, traMezSK(P.u)));
  praPuertaSK(put, t, { vista: 'dentro', abre: 0, items: (put_, tt, D) => {
    let s; if (n === 'cartel') s = { anim: 'reposo', expr: 'abajo' }; else if (n === 'boca') s = { anim: 'mudo', t0: T.mudo, u: traU(t, T.mudo, T.mudo + 1.7) }; else if (n === 'pizarra') s = t < T.da + .1 ? { anim: 'reposo', expr: 'abajo', pizarra: false } : { anim: 'traBaja', expr: t > T.da + .5 ? 'brillo' : 'abajo', pizarra9: true, k9: { piz: 'mano' } };
    else if (n === 'escribe') s = { anim: 'escribe', t0: S.escribe, pizT: Math.min(3, Math.floor((t - S.escribe) / .5)) }; else s = { anim: 'ensena', t0: S.ensena - .15, pizT: 3 };
    traSkiSK(put_, t, -40, 690, D, s);
    traBruSK(put_, t, -190, 716, D, { dir: 1, anim: 'quieta' }); if (n !== 'cartel') traPliSK(put_, t, -118, 664, D, { dir: 1, anim: n === 'pizarra' ? 'asiente' : 'reposo' });
    const tx = n === 'cartel' ? 82 : n === 'pizarra' ? lerp(82, 40, traS(t, S.pizarra, T.da - .15) * (1 - traS(t, T.da + .4, T.da + 1))) : 82; let o = { anim: 'cartel', t0: S.boca - 2, txt: 'SHHH' };
    if (n === 'cartel') o = t < S.shhh ? { anim: 'cartel', t0: S.bienvenido - .3, txt: 'BIENVENIDO' } : { anim: 'gira', txt: 'BIENVENIDO', txt2: 'SHHH', giro: lerp(1, -1, traS(t, S.shhh, S.shhh + .45)) };
    else if (n === 'pizarra') { o = t < T.da ? { anim: 'lleva' } : { anim: 'reposo' }; if (t < T.da + .1) utiPizarraSK(put_, t, tx - 20, 34, 688, { que: '', n: 0, zs: 687 }); }
    else if (n === 'ensena') o = { anim: t > T.lee ? 'gafas' : 'reposo', t0: T.lee }; else if (n === 'nada') o = { anim: 'mira', mira: [-1, .4], rot: -.24 * traS(t, P.a + .15, P.a + .4), ceja: 1 };
    topPoneSK(put_, t, 0, tx, 688, { dir: -1, ...o });
    if (n === 'ensena' || n === 'nada') { topPoneSK(put_, t, 3, 150, 700, { dir: -1, anim: 'mira', mira: [-1, .3], rot: n === 'nada' ? -.24 * traS(t, P.a + .4, P.a + .62) : 0 }); topPoneSK(put_, t, 7, 196, 716, { dir: -1, anim: 'atento', rot: n === 'nada' ? .26 * traS(t, P.a + .7, P.a + .9) : 0 }); } } }); }

/* =====================================================================
   4 · HOY HABLO YO
   ===================================================================== */
const TRA_T_SK = (() => { const T = SKTRA; return { sopaSenala: T.sopa + 2.0, sopaSaluda: T.sopa + 3.5, sopaBaja: T.sopa + 5.1, ni: T.ni + .35, cabezas: T.ni + 1.2, tiembla: T.quieto + 1.5, cabraA: T.cabra + .2, pisa: [.4, 1.4, 2.4, 3.4].map(k => T.pisa + k), escribeQ: T.quecuentas + .1, pone: T.quecuentas + 1.0, borra: [T.borra + .25, T.borra + 1.45],
  pelusa: [0, 1, 2, 3].map(k => T.polvo + 2.1 + k * .55), arruga: T.arruga + .1, noSube: T.no + .15, tapan: [T.tapan + .2, T.tapan + .75, T.tapan + 1.3], aspira: [T.aspira + .2, T.aspira2 - .1], aspira2: [T.aspira2, T.pasa], pasa: T.pasa + 1.9, alivio: T.alivio + .15, techo: T.alivio + 1.9 }; })();
let TRA_PL_SK = null;
/* en los planos de la avenida, la x del encuadre es relativa a SKI (o fija, si el nombre está en TRA_FIJO_SK) */
const TRA_S_SK = { pies: 420, nopuedes: 560, asiente: 600, interesante: 640, hablo: 0, calle: 520, nose: 960, sopaBajo: 1000, sopa: 1040, sopaCara: 1040, cocina: 1330, ronca: 1420, roncaSki: 1336, semaforo: 2120, sema1: 0, semaCruza: 2120, llena: 2600, llenaPiz: 0, taberna: 2760, para: 2840, sigue: 2840, terminado: 2840, senala: 2840, luego: 2840 };
function traPlanosSK() { if (TRA_PL_SK) return TRA_PL_SK; const T = SKTRA, Q = TRA_T_SK; return TRA_PL_SK = [
  [T.A, 'pies', [10, 450, 11, -18, 190], [24, 450, 10.4, -19, 190]],
  [T.A + 1.7, 'paseo', [-20, 450, 2.1, -150, 70, -420, -160], null],
  [T.nopuedes - .16, 'nopuedes', [16, 450, 7.8, -117, -90, 0, -110], [16, 450, 8.2, -117, -90, 0, -110], 'abajo'],
  [T.asiente - .3, 'asiente', [-30, 450, 4.6, -84, 0, 0, -90], [-30, 450, 4.6, -84, 0, 0, -90], 'abajo'],
  [T.interesante - .1, 'interesante', [8, 450, 7, -105, -60, 0, -70], [10, 450, 7.4, -107, -60, 0, -70], 'abajo'],
  [T.hablo - .12, 'hablo', null, null, 'arriba'],
  [T.calle, 'calle', [420, 450, 1.42, -230, 70, -560, -230], null],
  [T.nose - .2, 'nose', [14, 450, 7.8, -116, -80, 0, -96], [14, 450, 8.2, -116, -80, 0, -96], 'abajo'],
  [T.sopa, 'sopaBajo', [0, 446, 11.5, -40, 60, 0, -44], null],
  [Q.sopaSenala - .15, 'sopa', [50, 450, 5.8, -62, 50, 0, -72], null],
  [Q.sopaBaja - .1, 'sopaCara', [14, 450, 7.5, -94, 20, 0, -90], null],
  [T.ronca, 'cocina', [170, 560, 2.2, -165, 20, -300, -150], [120, 560, 2.7, -120, 40, -300, -130]],
  [T.ronca + 2.2, 'ronca', [6, 606, 9.6, -58, 20, 0, -60], null],
  [T.ronca + 3.7, 'roncaSki', [35, 450, 5.3, -76, 20, 0, -70], null],
  [T.semaforo, 'semaforo', [70, 560, 2.0, -170, 40, -380, -150], [76, 560, 2.15, -165, 40, -360, -150]],
  [T.semaforo + 1.5, 'sema1', null],
  [T.semaforo + 3.9, 'semaCruza', [45, 500, 3.6, -70, 70, 0, -60], null],
  [T.llena, 'llena', [0, 450, 5.4, -82, 0, 0, -90], [2, 450, 6.6, -88, 0, 0, -90]],
  [T.llena + 2.2, 'llenaPiz', null],
  [T.llena + 3.15, 'llenaFin', [2, 450, 8, -92, 0, 0, -90], null],
  [T.taberna - .16, 'taberna', [14, 450, 7.4, -119, -90, 0, -112], [14, 450, 7.9, -117, -90, 0, -112], 'abajo'],
  [T.para - .1, 'para', [-20, 450, 3.5, -70, 60, 0, -80], null],
  [T.sigue - .16, 'sigue', [-18, 450, 5.4, -86, -40, 0, -50], [-16, 450, 5.66, -87, -40, 0, -52], 'abajo'],
  [T.sigue + 2.4, 'terminado', [14, 450, 8.6, -117, -90, 0, -106], [14, 450, 9, -117, -90, 0, -106], 'abajo'],
  [T.senala - .1, 'senala', [-5, 450, 5.2, -79, 10, 0, -96], null],
  [T.luego - .14, 'luego', [-50, 450, 5.4, -88, -60, 0, -50], null, 'abajo'],
  /* el puente */
  [T.luegoE + .3, 'llega', [-560, 450, 1.35, -170, 90, -640, -240], [-600, 450, 1.55, -165, 90, -600, -230]],
  [T.ni - .1, 'ni', [-884, 440, 8.4, -28, 60], null],
  [Q.cabezas - .32, 'cabezas', [-250, 900, 3.7, -44, -50, 560, -120], null],
  [T.quieto, 'aire', [-890, 450, 4.3, -72, 40, -300, -100], null],
  [T.quieto + 3.1, 'aireBajo', [-112, 900, 4.1, -46, 60, 600, -80], null],
  [T.quieto + 4.7, 'airePie', [-866, 440, 8.6, -34, 40], null],
  [T.cabra - .1, 'cabra', [-850, 450, 2.9, -92, 60, -300, -120], null],
  [T.pisa, 'pisa', [-760, 450, 3.0, -130, 60, -300, -170], [-640, 450, 3.0, -220, 60, -300, -240]],
  /* la oreja */
  [T.ladea, 'ladea', [6, 450, 5.6, -330, 0, -300, -340], null],
  [T.cuenta - .1, 'cuenta', [30, 450, 8, -340, 0, 0, -330], null],
  [T.cuenta + 1.35, 'oreja', null],
  [T.tocaoreja, 'toca', [10, 450, 6.7, -330, 0, 0, -330], null],
  [T.quecuentas, 'escribeQ', [4, 450, 5.6, -318, 0, 0, -330], null],
  [T.quecuentas + 1.75, 'ojos', null],
  [T.calla + .1, 'calla', [6, 450, 7.8, -334, -10, 0, -330], null, 'abajo'],
  [T.noquiero - .1, 'noquiero', null, null, 'abajo'],
  [T.noquiero + 2.0, 'baja', [4, 450, 4.6, -310, -40, 0, -300], [4, 450, 4.6, -310, -40, 0, -300], 'abajo'],
  [T.borra, 'borra', [8, 450, 6.6, -318, 0, 0, -326], null],
  [T.borra + 1.7, 'baja2', [560, 450, 1.7, -190, 60, -600, -250], [620, 450, 1.8, -170, 60, -560, -230]],
  [T.cuenta2 - .1, 'cuenta2', null],
  /* la pelusa */
  [T.polvo, 'polvo', [20, 500, 2.2, -150, 40, -400, -146], null],
  [T.polvo + 1.9, 'bota', [106, 470, 10.5, -76, 0, 0, -78], null],
  [T.arruga - .1, 'arruga', [118, 470, 11, -74, 0, 0, -78], [116, 470, 12.4, -72, 0, 0, -78]],
  [T.arruga + 1.05, 'veSki', [-24, 470, 8.6, -96, 0, 0, -96], null],
  [T.arruga + 1.75, 'vePli', [-146, 480, 8.6, -34, 30, 0, -40], null],
  [T.no - .1, 'no', [324, 440, 10, -50, 20, 0, -52], null],
  [T.tapan, 'tapan', [60, 470, 3.5, -66, 50, 0, -80], null],
  [T.aspira, 'aspira', [60, 470, 2.4, -130, 40, -420, -130], [60, 470, 2.7, -130, 40, -400, -130]],
  [T.aspira2 - .05, 'estante', [190, 600, 3.4, -200, 0, -400, -190], null],
  [T.aspira2 + 1.4, 'aspira2', [58, 470, 6.0, -72, 0, 0, -76], [58, 470, 6.3, -84, 0, 0, -84]],
  [T.pasa, 'pasa', [58, 470, 3.5, -66, 50, 0, -80], null],
  [T.alivio, 'alivio', [60, 470, 2.3, -120, 60, -440, -140], null],
  [Q.techo, 'techo', null]]; }
function sceneTravesiaSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKTRA.A); const T = SKTRA, Q = TRA_T_SK, P = traPlanoSK(t, traPlanosSK()), n = P.n;
  if (n === 'techo') dirTechoSK(null, t, { vista: 'boveda', luz: 'ambar', revela: 0 });
  else if (n === 'sema1') traInsertoSK(t, () => { const e = P.e; utiSemaforoPintaSK(t, { luz: e < .8 ? 0 : e < 1.6 ? 1 : 2, esc: 5, y: .6 }); });
  else if (n === 'llenaPiz') traInsertoSK(t, () => utiPizarraPintaSK(t, { esc: 7, rot: -.04 + Math.sin(t * 19) * .012, y: .52 }));
  else if (n === 'oreja') utiOrejaPintaSK(t, {}); else if (n === 'ojos') utiOjosPintaSK(t, {}); else if (n === 'noquiero') utiOjosPintaSK(t, { aparta: traS(t, P.a + .1, P.a + .7), abre: (t - P.a) > .1 && (t - P.a) < .2 ? .15 : 1 });
  else if (t < T.luegoE + .3 || n === 'cuenta2') traAvenidaSK(t, P); else if (t < T.polvo) traPuenteSK(t, P); else traViejosSK(t, P);
  traLadoSK(P); if (n === 'oreja') { POS.oreja = [W * .66, H * .84]; POS.orejaLado = 1; } }
/* con la cámara quieta, las fachadas y el suelo se pintan una vez y se guardan en una capa (sorCapaSK); lo de delante (z < zc) sigue vivo */
function traCapaSK(id, mas, zc) { const L = []; let puesta = 0; return (z, f) => { if (z < zc) { put(z, f); return; } L.push([z, f]); if (!puesta) { puesta = 1; const k = sorClaveSK(0) + mas; put(2e6, () => sorCapaSK('tra_' + id, k, () => { L.sort((a, b) => b[0] - a[0]); for (const q of L) { q[1](); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } })); } }; }
/* ---------- la avenida ---------- */
function traAvenidaSK(t, P) { const T = SKTRA, Q = TRA_T_SK, n = P.n, s0 = TRA_S_SK[n] ?? (n === 'paseo' ? 480 : n === 'llenaFin' ? 2600 : 0), paso = sk9PuntillasX(1), fondo = n === 'hablo' || n === 'cuenta2';
  if (fondo) { const s = (n === 'hablo' ? 420 : 3000) + paso * P.e, ps = n === 'hablo' ? 2.5 : 3.4; camSet(sorCamSK([18, s, ps, -120, 60, s - (n === 'hablo' ? 520 : 420), -150], [18, s, ps * .86, -125, 60, s - (n === 'hablo' ? 600 : 480), -165], P.u));
    sorAvenidaSK(put, t, { vista: 'fondo', items: (put_, tt, D) => { const R = traSkiSK(put_, t, 0, s, D, { vista: 'espalda', anim: 'puntillas' }); if (n === 'hablo') { traBruSK(put_, t, 108, s + 60, D, { dir: 1, anim: 'sigilo', recorrido: paso * P.e }); traPliSK(put_, t, -92, s - 26, D, { dir: 1, anim: 'saltitos' }); }
        topPoneSK(put_, t, 5, -150, s + 260 - 60 * P.e, { anim: 'anda', dir: 1 }); topPoneSK(put_, t, 8, 176, s + 420 - 50 * P.e, { anim: 'lleva', dir: -1 });
        if (n === 'cuenta2') { POS.oreja = toPx(PJ(-26, -104, s)); POS.orejaLado = -1; } } }); return; }
  /* lo que anda SKI en este plano */
  const anda = ['pies', 'paseo', 'nopuedes', 'calle', 'nose', 'sopaBajo', 'taberna'].includes(n), e = P.e, v = n === 'calle' ? 1.75 : 1, x = s0 + (n === 'semaCruza' ? 0 : anda ? paso * e * v : 0), sigueCam = n !== 'calle' && n !== 'cocina';
  const off = q => { const c = sorCamSK(q); return c; }, A = P.A.slice(), B = P.B.slice(); const bx = n === 'sopaBajo' ? s0 + 214 - 34 * P.e : sigueCam ? x : s0; A[0] += bx; B[0] += bx; camSet(sorCamSK(A, B, traMezSK(P.u)));
  const quieta = !P.B0 && !anda && n !== 'cocina', pone = quieta ? traCapaSK('avenida', n + (n === 'semaforo' ? e < .75 : ''), t >= T.para - .1 && t < T.luegoE + .3 ? 606 : 685) : put;
  /* ante la librería, un velo claro entre los libros y quien pasa: SKI se recorta */
  if (t >= T.taberna - .16 && t < T.luegoE + .3) put(605, () => { T0(); const y0 = PJ(0, 0, 700)[1], y1 = PJ(0, 0, 590)[1], g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(250,216,154,.5)'); g.addColorStop(1, 'rgba(250,216,154,0)'); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 2, -502, SW + 4, 1004); });
  sorAvenidaSK(pone, t, { gente: n.startsWith('sopa') || n === 'sema1' ? 0 : 1, cerca: ['calle', 'paseo'].includes(n) ? 1 : 0, semaforo: n === 'semaforo' ? { luz: e < .75 ? 2 : 0 } : n === 'semaCruza' ? { luz: 2 } : undefined, items: (put_, tt, D) => {
    let s = { anim: anda ? 'puntillas' : 'reposo', t0: P.a, lento: 1 / v }, b = { anim: anda ? 'sigilo' : 'quieta', t0: P.a }, p = { anim: anda ? 'saltitos' : 'reposo', t0: P.a };
    if (n === 'nopuedes') s.expr = t > T.nopuedes + .5 && t < T.nopuedes + 1.6 ? 'arriba9' : undefined;
    if (n === 'asiente') s = t < T.asiente ? { anim: 'reposo', expr: 'neutro' } : { anim: 'traAsiente', t0: T.asiente };
    if (n === 'interesante') s = { anim: 'reposo', expr: t > T.interesante + 1.1 ? 'lado' : 'neutro' };
    if (n === 'calle') s = { ...s, expr: traEn(e, 1.4, 2.4) || traEn(e, 3.6, 5) ? 'arriba9' : undefined };
    if (n === 'nose') s = { ...s, expr: t > T.nose + .8 ? 'sarcasmo' : 'arriba9' };
    if (n === 'sopa') s = t < Q.sopaSenala + .1 ? { anim: 'reposo', expr: 'alarma' } : t < Q.sopaSaluda + .3 ? { anim: 'traSenala', t0: Q.sopaSenala + .1 } : { anim: 'traSenala', i: (t % 2.3) < .12 ? 5 : 4 };
    if (n === 'sopaCara') s = { anim: 'traSaluda', i: e < .35 ? 0 : 1 + Math.min(3, Math.floor((e - .35) / .26)) };
    if (n === 'cocina') s = { anim: 'puntillas', t0: P.a }; if (n === 'roncaSki') s = e < .55 ? { anim: 'reposo', expr: 'alarma' } : { anim: 'escribe', t0: P.a, pizT: 1 };
    if (n === 'semaforo') s = { anim: 'traEspera', i: Math.min(3, Math.floor(e / .5)) }; if (n === 'semaCruza') s = { anim: 'escribe', t0: P.a, pizT: 2 };
    if (n === 'llena') s = e < 1 ? { anim: 'escribe', t0: P.a, pizT: 2 } : e < 1.55 ? { anim: 'borra', t0: P.a + 1 } : { anim: 'escribe', t0: P.a, lento: .8, pizT: 1 + Math.min(2, Math.floor((e - 1.55) / .25)) }; if (n === 'llenaFin') s = { anim: 'llena', u: traU(e, .1, 1.1), pizT: 3 };
    if (n === 'taberna') s.expr = t > T.taberna + 1.2 ? 'alarma' : 'neutro';
    if (n === 'para') s = e < .52 ? { anim: 'traPara', t0: P.a } : { anim: 'traPara', i: 3, expr: traEn(e, 2, 2.12) ? 'parpadeo' : 'arriba9' };
    if (n === 'sigue') s = { anim: 'traPara', i: 3, expr: 'arriba9' }; if (n === 'terminado') s = { anim: 'reposo', expr: e < .5 ? 'arriba9' : 'alarma' };
    if (n === 'senala') s = { anim: 'senalaBoca', t0: P.a, lento: e > 1.3 ? .65 : 1 }; if (n === 'luego') s = { anim: 'reposo', expr: t > T.luego + .7 ? 'triste' : 'alarma' };
    const sx = n === 'cocina' ? 1244 + paso * e : x; if (n !== 'ronca') traSkiSK(put_, t, sx, 450, D, s);
    /* la cabra, detrás; el cofre, a su lado. Ni en los primeros planos ni donde tapen el gag */
    if (!['nopuedes', 'nose', 'taberna', 'terminado', 'ronca', 'sopaCara', 'llenaFin'].includes(n)) { const bxx = n === 'interesante' || n === 'llena' ? sx - 104 : sx - 158; traBruSK(put_, t, bxx, 470, D, { dir: 1, ...b, recorrido: anda ? paso * e * v : undefined });
      if (n === 'para' || n === 'sigue' || n === 'luego' || n === 'senala') p = { anim: 'mirar', i: 1, ...(REP_ANIM_SK.pliego.mirar ? {} : { anim: 'reposo' }) }; const px = n === 'para' ? sx - lerp(86, 66, traS(e, .1, .35)) : sx - 78; traPliSK(put_, t, px, 430, D, { dir: 1, ...p, rot: n === 'para' || n === 'sigue' ? -.16 * traS(t, T.para + .5, T.para + .9) : 0 }); }
    traGenteSK(put_, t, P, D, x); } }); }
/* los topillos de la avenida: cada plano, los suyos */
function traGenteSK(put_, t, P, D, x) { const T = SKTRA, Q = TRA_T_SK, n = P.n, e = P.e, va = topVelSK('anda');
  if (n === 'pies') topPoneSK(put_, t, 4, x + 130 - 70 * e, 500, { dir: -1, anim: 'anda' });
  else if (n === 'paseo') { topPoneSK(put_, t, 2, x + 260 - 40 * e, 520, { dir: -1, anim: 'anda' }); topPoneSK(put_, t, 9, x + 330 - 40 * e, 540, { dir: -1, anim: 'lleva' }); topPoneSK(put_, t, 6, x + 190, 580, { dir: 1, anim: 'lee' }); }
  else if (n === 'asiente' || n === 'interesante') topPoneSK(put_, t, 6, x + 96, 540, { dir: -1, anim: 'lee' });
  else if (n === 'calle') { topPoneSK(put_, t, 1, 1180 - va * e, 520, { dir: -1, anim: 'anda' }); topPoneSK(put_, t, 10, 820 + va * e * .7, 560, { dir: 1, anim: 'lleva', vel: .7 }); topPoneSK(put_, t, 7, 1240, 580, { dir: -1, anim: 'lee' }); }
  else if (n === 'sopaBajo') topPoneSK(put_, t, 'sopa', TRA_S_SK.sopaBajo + 214 - 34 * e, 446, { dir: -1, anim: 'anda', vel: .7 });
  else if (n === 'sopa') { const para = Q.sopaSaluda - .5, sx = x + lerp(140, 108, traU(t, P.a, para)); topPoneSK(put_, t, 'sopa', sx, 446, { dir: -1, ...(t < para ? { anim: 'anda' } : t < Q.sopaSaluda ? { anim: 'mira', mira: [-1, -.6] } : { anim: 'saluda', t0: Q.sopaSaluda, loop: false }) }); }
  else if (n === 'cocina' || n === 'ronca' || n === 'roncaSki') { topPoneSK(put_, t, 'ronca', 1420, 606, { y: 37, dir: -1, anim: 'ronca', txt: 'RONC', sombra: false }); if (n === 'cocina') topPoneSK(put_, t, 11, 1600, 580, { dir: 1, anim: 'lee' }); }
  else if (n === 'semaforo' || n === 'semaCruza') { const L = [[1, 74, 470, 'reposo'], [4, 112, 500, 'lleva'], [8, 150, 464, 'reposo'], [10, 40, 520, 'lee']]; L.forEach(([q, dx, z, an], i) => { const c = n === 'semaCruza' ? Math.max(0, e - .5 - i * .12) * 60 : 0; topPoneSK(put_, t, q, x + dx + c, z, { dir: 1, anim: c > 0 ? 'anda' : an }); }); }
  else if (n === 'para' || n === 'senala') topPoneSK(put_, t, 3, x + 124 + Math.max(0, 0), 520, { dir: -1, anim: n === 'para' ? 'lee' : 'mira', mira: [-1, -.4] }); }
/* ---------- el puente ---------- */
const TRA_ESC_X = i => -(500 + (8.5 - i) * 44), TRA_ESC_Y = i => 24 * (i + 1);
function traPuenteSK(t, P) { const T = SKTRA, Q = TRA_T_SK, n = P.n, e = P.e; const alto = t >= T.ladea; const c = sorCamSK(P.A, P.B, traMezSK(P.u)); if (n === 'pisa') { const u = traS(t, T.pisa + .8, T.pisa + 4.2); Object.assign(c, sorCamSK(P.A, P.B, u)); }
  if (n === 'ni' && t > Q.ni && t < Q.ni + .3) c.ty += Math.sin((t - Q.ni) * 70) * 15 * (1 - (t - Q.ni) / .3); camSet(c);
  const niE = t - Q.ni, cede = {}; if (niE > -.02 && niE < 2) cede[0] = niE < .3 ? traU(niE, -.02, .05) : 1 - traU(niE, .5, .9);
  const mira = 0; const D0 = sorPuenteSK(put, t, { cede, mira, lectores: 0, items: (put_, tt, D) => {
    const x0 = -918; let sx, s, y; 
    if (n === 'llega') { sx = x0 - 44 + sk9PuntillasX(e); s = { anim: 'puntillas', t0: P.a }; y = 0; }
    else if (t < T.pisa) { sx = x0; y = 0; if (n === 'ni') s = { anim: 'traPisa', i: t < Q.ni - .1 ? 0 : t < Q.ni ? 1 : t < Q.ni + .12 ? 2 : 3 }; else s = { anim: 'traAire', i: Math.min(3, Math.floor(traU(t, T.quieto, T.pisa) * 4)) * 6 + Math.floor(t / .1) % 6 }; }
    else if (t < T.ladea) { const ciclo = 1, T0_ = Q.pisa[0] - .85, k = Math.max(0, Math.floor((t - T0_) / ciclo)), u = clamp((t - T0_ - k * ciclo) / ciclo), kk = Math.min(4, k), sube = traS(u, .3, .8); sx = x0 + 44 * kk + 5 * u; y = kk * 24 + 24 * sube; s = { anim: 'pisaDonde', u }; if (k > 4) { s = { anim: 'pisaDonde', u: 1 }; y = 96 + 24; } }
    else if (n === 'baja2') { sx = 430 + sk9PuntillasX(e) * 1.4; y = undefined; s = { anim: 'puntillas', lento: .72, expr: 'triste' }; }
    else { sx = 0; y = undefined; const E = { ladea: { anim: 'ladea', t0: T.ladea + .3, una: true }, cuenta: { anim: 'ladea', i: 11 }, toca: { anim: 'tocaOreja', t0: T.tocaoreja, una: true }, escribeQ: t < Q.pone ? { anim: 'escribe', t0: P.a, pizT: 1 + Math.min(2, Math.floor(e / .35)) } : { anim: 'ensenaMascara', t0: Q.pone, una: true }, calla: { anim: 'ensenaMascara', i: 9 }, baja: { anim: 'traBaja', t0: P.a }, borra: { anim: 'borra', t0: P.a, expr: 'triste' } }; s = E[n] || { anim: 'reposo' }; }
    if (y !== undefined) s.y = y; const R = traSkiSK(put_, t, sx, n === 'pisa' ? 410 : 450, D, s); if (n === 'cuenta' || n === 'ladea') utiOrejaPosSK(sx, 450, 1, { y: 240 });
    /* la cabra: espera, y cuando le parece sube, sin un ruido y masticando */
    if (!alto || n === 'baja2') { let bx, by, b; if (n === 'llega' || t < T.cabra) { bx = n === 'llega' ? sx - 150 : x0 - 128; by = 0; b = { anim: n === 'llega' ? 'sigilo' : 'quieta', recorrido: n === 'llega' ? sk9PuntillasX(e) : undefined }; } else if (n === 'baja2') { bx = sx + 150; by = D.altoSK(bx); b = { anim: 'sigilo', recorrido: sk9PuntillasX(e) * 1.4 }; } else { const d = sk9CabraX(t - Q.cabraA) * 1.45; bx = Math.min(-560, x0 - 128 + d); if (t > T.pisa) bx = Math.max(bx, x0 + 100 + 44 * (t - T.pisa)); by = clamp((bx + 902) / 396) * 226 - 15 * traU(bx, -890, -840); b = { anim: 'sigilo', recorrido: d }; }
      traBruSK(put_, t, bx, n === 'cabra' || n === 'pisa' ? 416 : 486, D, { dir: 1, ...b, y: by, suelo: by, rot: -.4 * traU(bx, -960, -870) * (1 - traU(bx, -540, -470)) }); }
    if (n !== 'ni') { if (!alto) traPliSK(put_, t, n === 'llega' ? sx - 72 : x0 - 74, 414, D, { dir: 1, anim: n === 'llega' ? 'saltitos' : t > T.pisa ? 'saltitos' : 'asustado', y: 0, i: n === 'llega' || t > T.pisa ? undefined : 2 }); else if (n === 'baja2') { const px = sx - 84; traPliSK(put_, t, px, 430, D, { dir: 1, anim: 'saltitos', y: D.altoSK(px) }); } else if (n === 'baja' || n === 'calla' || n === 'ladea') traPliSK(put_, t, -104, 446, D, { dir: 1, anim: 'reposo' }); }
    /* el anillo: el primero de Sordina */
    if (niE >= 0 && niE < 2.4) { const X = TRA_ESC_X(0) - 6; ondaSK(put_, t, Q.ni, X, 24, 440, { fuerza: 900, crestas: 3, modo: n === 'ni' ? 'cara' : 'suelo', vida: 2.3, ...(n === 'ni' ? { zs: 360 } : {}) }); if (n === 'ni') ondaSK(put_, t, Q.ni + .05, X, 24, 440, { fuerza: 520, crestas: 2, modo: 'cara', vida: 1.5, color: 'rojo', zs: 359 }); }
    traPatioSK(put_, t, P, D); } });
  if (n === 'ni') traOnoSK('ñi', t, Q.ni, TRA_ESC_X(0) + 34, 52, 430, { k: 2.4, dur: .9 });
  if (alto && n !== 'baja2') { const k = n === 'ladea' ? traS(t, T.ladea + .6, T.cuenta) : t < T.borra ? 1 : 1 - traS(t, T.borra + .2, T.borra + 1.4); traApagaSK(t, k); } }
/* lo demás se apaga: queda la máscara en una luz */
function traApagaSK(t, k) { if (k <= .01) return; const p = PJ(0, -340, 450), r = 60 * PS(450); ctx.save(); const g = ctx.createRadialGradient(p[0], p[1], r * .55, p[0], p[1], r * 2.4); g.addColorStop(0, 'rgba(18,16,44,0)'); g.addColorStop(1, `rgba(18,16,44,${.74 * k})`); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 2, -502, SW + 4, 1004); ctx.restore(); }
/* el patio: ocho lectores en sus sillas. Con el ñi levantan la cabeza todos a la vez, y cada uno a su manera */
const TRA_PATIO_SK = ['cabeza', 'gafas', 'atento', 'tiembla', 'cartel', 'mira', 'cabeza', 'atento', 'gafas', 'mira'];
const TRA_CORRO_SK = [[3, -378, 770, 'lee', 'atento', 1], [6, -326, 742, 'lee', 'cabeza', 1], [7, -272, 772, 'lleva', 'mira', 1], [4, -226, 744, 'lee', 'atento', -1], [10, -182, 770, 'lee', 'tiembla', -1], [5, -141, 746, 'lee', 'cabeza', -1]];
const TRA_CERCA_SK = [[1, -392, 850, 'lee', 'atento', 1], [9, -322, 830, 'lleva', 'tiembla', -1], [11, -20, 840, 'lee', 'gafas', -1], [2, 40, 870, 'anda', 'cartel', -1]], traCercaSK = P => P.n === 'cabezas' || P.n === 'aireBajo';
function traPatioSK(put_, t, P, D) { const Q = TRA_T_SK, T = SKTRA, h = t - Q.cabezas, vuelve = T.pisa + 1.6; let j = 0;
  /* con el ñi, un corro en primer término: todos los ojos a cámara */
  if (P.n === 'cabezas') for (const [q, x, z, a0, a1, dir] of TRA_CORRO_SK) { const o = h < 0 ? { anim: a0, dir } : { anim: a1, dir, t0: Q.cabezas, mira: [0, 0], txt: 'SHHH' }; if (a1 === 'cabeza' && h >= 0) o.u = Math.min(1, h / .25); topPoneSK(put_, t, q, x, z, o); }
  /* unos cuantos más cerca, cada cual con lo suyo */
  if (traCercaSK(P)) for (const [q, x, z, a0, a1, dir] of TRA_CERCA_SK) { const o = h < 0 ? { anim: a0, dir } : { anim: a1, dir, t0: Q.cabezas, mira: [0, -.1], txt: 'SHHH' }; if (a1 === 'cabeza' && h >= 0) o.u = Math.min(1, h / .25); topPoneSK(put_, t, q, x, z, o); }
  D.mesas.forEach((m, i) => m.sillas.forEach(([x, z, al], k) => { const q = (i * 2 + k) % 12, r = TRA_PATIO_SK[(i * 2 + k) % TRA_PATIO_SK.length], dir = x > m.x ? -1 : 1, o = { y: Math.abs(al), dir, sombra: false }; j++;
    if (h < 0 || t > vuelve + (j % 5) * .3) Object.assign(o, { anim: 'leeSentado' });
    else { const mx = x > -880 ? -1 : 1; Object.assign(o, { dir: P.n === 'aireBajo' ? dir : mx, t0: Q.cabezas, anim: r, mira: traCercaSK(P) ? [0, -.1] : [1, -.6] }); if (r === 'cartel') o.txt = 'SHHH'; if (r === 'cabeza') { o.u = Math.min(1, h / .25); } } topPoneSK(put_, t, q, x, z, o); })); }
/* ---------- los libros viejos ---------- */
function traViejosSK(t, P) { const T = SKTRA, Q = TRA_T_SK, n = P.n, e = P.e; camSet(sorCamSK(P.A, P.B, n === 'aspira2' ? P.u * P.u : traMezSK(P.u)));
  /* cuánto aspira: dos tirones, y el alivio */
  let asp = .5 * traS(t, Q.aspira[0], Q.aspira[1]) + .5 * traS(t, Q.aspira2[0], Q.aspira2[1] - .3); if (t > Q.pasa) asp *= 1 - traS(t, Q.pasa, Q.pasa + 1.1);
  const est = t < Q.arruga ? null : t < Q.aspira[0] ? .16 * traU(t, Q.arruga, Q.arruga + 1) : t < T.aspira2 ? .16 + .26 * traU(t, Q.aspira[0], Q.aspira[1]) : t < T.pasa ? .42 + .34 * traU(t, T.aspira2, T.pasa - .3) : t < Q.pasa ? .77 : .8 + .2 * traU(t, Q.pasa, Q.pasa + 1);
  sorViejosSK(put, t, { aspira: asp, saluda: Q.pelusa[0] - .3, items: (put_, tt, D) => { const bxx = 170, llega = T.polvo, tapa = t >= T.tapan;
    /* la cabra */
    const pel = t < Q.pelusa[0] ? { anim: 'monta' } : t < T.arruga + .4 ? { anim: 'bota', t0: Q.pelusa[0], dur: 2.2, botes: 4 } : { anim: 'susto', t0: T.arruga + .4 };
    const B = traBruSK(put_, t, bxx, 470, D, est === null ? { dir: -1, anim: 'quieta', pelusa: pel } : { dir: -1, anim: 'estornudo', u: est, pelusa: t > Q.pasa + .3 ? { anim: 'monta' } : pel });
    const nariz = B.nariz || [60, 64, 470], boca = B.boca || nariz;
    /* SKI */
    let sx = -130, s = { anim: 'reposo' }; if (n === 'polvo') { s = e < 1.2 ? { anim: 'puntillas', t0: P.a } : { anim: 'traEspera', i: 0 }; sx = -130 - 41 * Math.max(0, 1.2 - e); } else if (n === 'veSki') { sx = -24; s = { anim: 'reposo', expr: e < .3 ? 'neutro' : 'alarma' }; } else if (t > T.arruga && !tapa) { sx = -24; s = { anim: 'reposo', expr: 'alarma' }; } else if (tapa) { const u = traS(t, T.tapan, Q.tapan[0]); sx = nariz[0] - lerp(100, 50, u); const mi = Math.round(clamp((nariz[1] - 52) / 40) * 4); s = { anim: 'traTapa', i: mi }; if (t >= Q.alivio) s = { anim: 'traSuelta', t0: Q.alivio }; else if (n === 'pasa' && t > Q.pasa) s = { anim: 'traTapa', i: mi, expr: 'lado' }; }
    else if (t > T.arruga) s = { anim: 'reposo', expr: 'alarma' }; traSkiSK(put_, t, sx, tapa ? 464 : 470, D, s);
    /* el cofre: la lengua */
    const px = tapa ? nariz[0] - 86 : n === 'polvo' ? -238 : -150, pz = tapa ? 440 : 480; const lengua = t >= Q.tapan[1] && t < Q.alivio + .2; traPliSK(put_, t, px, pz, D, lengua ? { dir: 1, anim: 'lenguaHocico', B: nariz, t0: Q.tapan[1], zs: 430 } : { dir: 1, anim: n === 'vePli' && e > .3 ? 'asustado' : t > Q.alivio ? 'reposo' : t > T.arruga ? 'asustado' : 'reposo' });
    /* el topillo del NO */
    const tx = tapa ? 262 : 330, tz = tapa ? 430 : 440; let o = { anim: 'lee' }; if (t >= T.arruga + .6) o = { anim: 'mira', mira: [-1, -.3] }; if (t >= Q.noSube) o = { anim: 'levantaNo', t0: Q.noSube, u: traU(t, Q.noSube, Q.noSube + 1.3), txt: 'NO', est: 'polvo' }; if (t >= Q.alivio) o = { anim: 'alivio', t0: Q.alivio + .1, loop: false }; topPoneSK(put_, t, 3, tx, tz, { dir: -1, ...o });
    if (n !== 'no') { topPoneSK(put_, t, 8, -330, 520, { dir: 1, anim: t < T.arruga ? 'lee' : t < Q.alivio ? 'tiembla' : 'alivio', t0: Q.alivio + .3 }); topPoneSK(put_, t, 10, 400, 520, { dir: -1, anim: t < T.arruga + .5 ? 'lleva' : t < Q.alivio ? 'atento' : 'alivio', t0: Q.alivio + .2 }); } } }); }

/* =====================================================================
   LA CARGA · los primeros planos, calientes
   ===================================================================== */
LOAD_SK.push(['Forrando las botas de fieltro…', () => { const q = skiEstadoSK(SKTRA.A + 1), nada = (z, f) => {}; camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); for (const an of ['puntillas', 'pisaDonde', 'traAsiente', 'traPara', 'traTapa', 'traSuelta', 'traSaluda', 'traBaja', 'traEspera', 'pieAire']) { const L = SKI.ANIM.tres4[an] || []; for (let i = 0; i < L.length; i++) ski9SK(nada, SKTRA.A + 1, 0, 450, { ...q, anim: an, i }); } }]);
/* =====================================================================
   PARA LA MÚSICA
   ===================================================================== */
function traTiemposSK() { const P = SKPTA, T = SKTRA, Q = TRA_T_SK, R = TRA_P_SK; return {
  SKPTA: { calza: [P.calza + 1.2, P.calza + 2.4], suela: R.sello, cierra: P.cierra, carteles: [P.bienvenido + .1, P.shhh + .25], boca: R.mudo, pizarra: R.da, escribe: [P.escribe, P.ensena - .15], ensena: P.ensena },
  SKTRA: { pasos: [[T.A, T.asiente - .3, .88], [T.hablo - .12, T.calle, .88], [T.calle, T.nose - .2, .5], [T.nose - .2, Q.sopaSenala - .15, .88], [T.ronca, T.ronca + 2.2, .88], [T.taberna - .16, T.para - .1, .88], [T.luegoE + .3, T.ni - .1, .88], [T.borra + 1.7, T.cuenta2 - .1, .63], [T.cuenta2 - .1, T.polvo + 1.2, .88]], carteles: [T.ronca + 2.2, T.semaforo + 1.5, T.semaforo + 2.3, T.semaforo + 3.1, T.no + 1.2], tizas: [[T.ronca + 4.25, T.semaforo], [T.semaforo + 3.9, T.llena], [T.llena, T.llena + 1], [T.llena + 1.6, T.llena + 3.15], [T.quecuentas, Q.pone]], borra: [[T.llena + 1, T.llena + 1.6], Q.borra], senala: [Q.sopaSenala, T.senala + .1], ni: Q.ni, cabezas: Q.cabezas, tiembla: [Q.tiembla, T.pisa], pisa: Q.pisa, ladea: T.ladea + .3, toca: T.tocaoreja + .7, calla: T.calla, pelusa: Q.pelusa, arruga: Q.arruga, tapan: Q.tapan, aspira: Q.aspira, aspira2: Q.aspira2, pasa: Q.pasa, alivio: Q.alivio } }; }

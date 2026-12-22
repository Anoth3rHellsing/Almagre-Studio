/* =====================================================================
   SKI · CAPÍTULO 9 «El mundo callado» · 1 AVISO (SKAVI) y 2 CUARENTA AÑOS (SKLIR) · director de escenas D19 · prefijo avi / AVI_
   1 · AVISO · la idea: LA DIGNIDAD DURA NUEVE SEGUNDOS. Caen en fila, con los brazos cruzados, y el golpe llega con aviso y sin tiempo. El plano de los
       tres golpes está clavado (la cámara no se entera): SKI de bruces, la cabra de pie y masticando, el cofre encima de SKI. La pelusa, que no pesa nada,
       es la que le vuelve a hundir la cara en la hierba. Después, el prado entero, y el remate de escala: SKI de pie delante de una puerta que le llega a la cintura, y se agacha.
   2 · CUARENTA AÑOS · la idea: UNA CASA DE MUÑECAS CON SKI DENTRO, y el sitio más acogedor de la serie. Empieza y acaba en el mismo corte de la casa.
       Al principio SKI intenta ponerse derecho y da con la cabeza en el techo; al final doña Lirona le llena el plato sin preguntar más.
       La ventana redonda es el sitio de la vergüenza: desde ahí se ve la puerta. La mano izquierda toca el paquete; se ve y no se comenta.
       «Yo siempre me quedo con las sobras.» · «Se anota.»: el mismo plano general de siempre, sin subrayar.
   Cómo está hecho: cada escena tiene una lista de planos (AVI_PLANOS_SK / AVI_CASA_SK: [desde, nombre, encuadre, encuadre al que llega, lado del bocadillo])
   y lo que hace cada uno es función de t; los planos solo eligen cámara. Los instantes finos, para la música: aviTiemposSK() (al final).
   Lo de otros: E9 praCaidaSK, praPradoSK, praCasitaSK · K10 ski9SK, brusca9SK, pliego9SK, sk9PelusaSK · K11 topLironaSK · K13 utiCuencoSK, utiPlatoSK, utiPaqueteSK,
   utiAvellanasSK, utiContratoPintaSK, utiManoPaquetePintaSK.
   ===================================================================== */
const aviU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), aviEn = (t, a, b) => t >= a && t < b;
/* el instante en que se escribe un trozo de una línea (marca k de la escena S). Sin la caja preparada, a proporción */
function aviFraseSK(S, k, trozo) { const d = DLG.find(q => Math.abs(q.t - S[k]) < .02); if (!d) return S[k]; const i = d.txt.indexOf(trozo); if (i <= 0) return d.t; return d.rev && d.rev[i] !== undefined ? d.t + d.rev[i] : lerp(S[k], S[k + 'E'], i / d.txt.length * .85); }
const aviHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.4, (d.end ?? d.t + 1) - d.t - .5))) return true; return false; };
const aviLineaSK = (who, t, cola = .2) => { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; };
/* cuánto brillan los ojos de Grímr (0…1) */
function aviGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, aviU(t, d.t - .1, d.t + .1) * (1 - aviU(t, z, z + .35))); } return h; }
/* el plano que toca y su cámara: de A a B durante todo el plano, con una respiración mínima */
function aviPlanoSK(t, L) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, B, lado] = L[i], b = i < L.length - 1 ? L[i + 1][0] : a + 4; return { n, a, b, A, B, lado: lado || 'arriba', i, u: clamp((t - a) / Math.max(.01, b - a)), e: t - a }; }
function aviCamSK(t, P, o = {}) { const c = praCamSK(P.A, P.B || P.A, o.lineal ? P.u : P.u * P.u * (3 - 2 * P.u) * .7 + P.u * .3); if (P.B) { c.tx += Math.sin(t * .7) * 2.2; c.ty += Math.sin(t * .53 + 1) * 1.8; } if (o.sac) c.ty += o.sac; return c; }
/* el bocadillo, siempre en el lado que manda el plano */
const aviLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'lirona', 'brusca']) POS[w] = y; };

/* =====================================================================
   LAS POSES NUEVAS DE SKI, doblado en la casita (la base es la de `doblado` de K10: sentado, las rodillas junto a las orejas)
     aviTecho (se pone derecho y da con la cabeza) · aviCuenta 0 entrar · 1 dejar un libro · 2 y salir · 3 ¿dónde está la trampa? · aviPregunta (la palma) ·
     aviPecho (la mano al pecho: «Puedo estar callado») · aviMuchas (el brazo entero) · aviDedo (el índice arriba) · aviQuieto (la cuchara a medio camino) ·
     aviBaja (la cuchara baja; escucha) · aviMira · aviFirma (con la boca llena) · aviAparta (que no hace falta) · aviPlato (el plato lleno en las manos: lo mira y la mira)
   ===================================================================== */
if (typeof SKI_ANIM_34 !== 'undefined') { const ML = { manosLibres: true }, DO = (q = {}) => ({ ...ML, dy: 22, brazoDelante: true, hx: 1, hy: 4, hombros: 2, capa: 0, cerca: [[6, 41], [11, 57], 'plano'], lejos: [[40, 41], [36, 56], 'plano'], bC: { el: [-2, 5], ha: [6, 9] }, bL: { el: [2, 6], ha: [-3, 9] }, ojos: 'neutro', ...q, k9: { usaI: 1, piernasDel: 1, rodLibre: 1, delI: 1, ...(q.k9 || {}) } });
  const CU = { el: [3, 7], ha: [-2, 9] }, G = ['guiso', 'I', -4, -3], A = {
    aviTecho: [DO({ ojos: 'arriba9', hy: 2 }), DO({ dy: 17, ojos: 'arriba9', hy: 1, cerca: [[6, 39], [11, 57], 'plano'], lejos: [[39, 39], [36, 56], 'plano'], bC: { el: [-4, 5], ha: [-6, 12] } }), DO({ dy: 11, ojos: 'neutro', hy: 0, hombros: 0, cerca: [[8, 37], [12, 57], 'plano'], lejos: [[37, 37], [35, 56], 'plano'], bC: { el: [-5, 5], ha: [-8, 11] } }), DO({ dy: 10, ojos: 'dolor', hy: 5, hombros: 3, cerca: [[8, 37], [12, 57], 'plano'], lejos: [[37, 37], [35, 56], 'plano'], bC: { el: [-5, 5], ha: [-8, 11] } }), DO({ dy: 18, ojos: 'dolor', hy: 6, hombros: 3 }), DO({ ojos: 'dolor', hy: 6, hombros: 3, bC: { el: [-7, -3], ha: [-2, -15] }, k9: { cabA: 6 } }), DO({ ojos: 'parpadeo', hy: 6, hombros: 3, bC: { el: [-7, -3], ha: [-1, -14] }, k9: { cabA: 4 } }), DO({ ojos: 'sarcasmo', hy: 5, bC: { el: [-7, -3], ha: [-2, -15] } })],
    aviCuenta: [DO({ ojos: 'neutro', hy: 3, bC: { el: [5, 3], ha: [13, 1] }, palma: true }), DO({ ojos: 'abajo', hy: 5, hx: 2, bC: { el: [6, 5], ha: [13, 9] } }), DO({ ojos: 'neutro', hy: 3, hx: 0, bC: { el: [-6, 1], ha: [-9, -7] }, indiceC: true }), DO({ ojos: 'sarcasmo', hy: 2, hx: -1, hombros: 0, bC: { el: [-6, 4], ha: [-12, 1] }, bL: { el: [6, 4], ha: [12, 1] }, palma: true, k9: { cabA: -5 } })],
    aviPregunta: [DO({ ojos: 'neutro', hy: 3, bC: { el: [3, 5], ha: [10, 5] } }), DO({ ojos: 'neutro', hy: 2, hx: 2, bC: { el: [4, 4], ha: [12, 0] }, palma: true, k9: { cabA: 5 } }), DO({ ojos: 'neutro', hy: 3, hx: 2, bC: { el: [4, 4], ha: [12, 1] }, palma: true, k9: { cabA: 6 } })],
    aviPecho: [DO({ ojos: 'sarcasmo', hy: 2, hx: 0, bC: { el: [2, 6], ha: [5, 3] }, k9: { cabA: -4 } }), DO({ ojos: 'parpadeo', hy: 3, hx: 0, bC: { el: [2, 6], ha: [5, 4] }, k9: { cabA: -5 } })],
    aviMuchas: [DO({ ojos: 'sarcasmo', hy: 1, hx: 0, hombros: 0, bC: { el: [4, 1], ha: [11, -7] }, palma: true, k9: { cabA: -5 } }), DO({ ojos: 'sarcasmo', hy: 2, hx: 1, hombros: 0, bC: { el: [6, 2], ha: [15, -3] }, palma: true, k9: { cabA: -2 } }), DO({ ojos: 'parpadeo', hy: 3, hx: 1, bC: { el: [6, 4], ha: [14, 4] }, palma: true })],
    aviDedo: [DO({ ojos: 'neutro', hy: 2, bC: { el: [4, 2], ha: [8, -5] }, indiceC: true }), DO({ ojos: 'arriba9', hy: 1, bC: { el: [4, 2], ha: [8, -6] }, indiceC: true, k9: { cabA: -4 } })],
    aviQuieto: [DO({ ojos: 'neutro', hy: 3, bC: { el: [1, 0], ha: [10, -3] }, bL: CU, k9: { obj: [G, ['cuchara', 'D', -1, -4]] } }), DO({ ojos: 'parpadeo', hy: 3, bC: { el: [1, 0], ha: [10, -3] }, bL: CU, k9: { obj: [G, ['cuchara', 'D', -1, -4]] } })],
    aviBaja: [DO({ ojos: 'neutro', hy: 4, bC: { el: [0, 6], ha: [7, 8] }, bL: CU, k9: { obj: [G, ['cuchara', 'D', -1, -4]] } }), DO({ ojos: 'parpadeo', hy: 4, bC: { el: [0, 6], ha: [7, 8] }, bL: CU, k9: { obj: [G, ['cuchara', 'D', -1, -4]] } }), DO({ ojos: 'triste', hy: 5, bC: { el: [0, 7], ha: [6, 10] }, bL: CU, k9: { cabA: 5, obj: [G, ['cuchara', 'D', -1, -4]] } })],
    aviMira: [DO({ ojos: 'neutro', hy: 3, hx: 2 }), DO({ ojos: 'parpadeo', hy: 3, hx: 2 }), DO({ ojos: 'lado', hy: 3, hx: 0 }), DO({ ojos: 'alarma', hy: 2, hx: 0, hombros: 0 }), DO({ ojos: 'abajo', hy: 5, hx: 2 })],
    aviFirma: [0, 2, 4, 1, 3].map((s, i) => DO({ ojos: i === 4 ? 'risa' : 'abajo', hy: 5, hx: 2, bC: { el: [5, 4], ha: [9 + s, 5 + (i % 2)] }, bL: { el: [2, 6], ha: [-2, 8] }, k9: { mof: 1, obj: [['cuchara', 'D', -1, -5]] } })),
    aviMasca: [0, 1, 0, 1].map((m, i) => DO({ ojos: i === 3 ? 'risa' : 'neutro', hy: 4 + m, k9: { mof: 1 } })),
    aviAparta: [DO({ ojos: 'neutro', hy: 3, bC: { el: [4, 4], ha: [11, 2] }, palma: true }), DO({ ojos: 'parpadeo', hy: 4, bC: { el: [3, 4], ha: [9, 2] }, palma: true, k9: { cabA: 4 } }), DO({ ojos: 'abajo', hy: 5, bC: { el: [3, 6], ha: [8, 8] }, k9: { cabA: 3 } })],
    aviPlato: [DO({ ojos: 'neutro', hy: 3, bC: { el: [2, 6], ha: [4, 8] }, bL: CU, k9: { obj: [G] } }), DO({ ojos: 'abajo', hy: 6, bC: { el: [2, 6], ha: [4, 8] }, bL: CU, k9: { obj: [G] } }), DO({ ojos: 'triste', hy: 3, hx: 2, bC: { el: [2, 6], ha: [4, 8] }, bL: CU, k9: { cabA: 4, obj: [G] } }), DO({ ojos: 'parpadeo', hy: 5, bC: { el: [2, 6], ha: [4, 8] }, bL: CU, k9: { obj: [G] } })] };
  for (const n in A) { SKI_ANIM_34[n] = A[n]; SKI_ANIM_T_34[n] = .16; SKI.SENTADO.push(n); } }

/* =====================================================================
   PINTAR A LOS TRES · SKI con la cara de su línea y los ojos de Grímr encendidos cuando habla
   ===================================================================== */
function aviSkiSK(put_, t, x, z, D, o = {}) { const q = D && D.opcSK ? D.opcSK(x, z, { ...skiEstadoSK(t), ...o }) : { ...skiEstadoSK(t), ...o }; if (q.expr === undefined) { const d = aviLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski9SK(put_, t, x, z, q), g = aviGrimrSK(t); if (g > .01 && R && R.cara && z - CAM.z > 15) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, Math.min(300, 36 * s)), '255,170,70', .42 * pul); LGF(p[0], p[1], Math.max(6, Math.min(110, 12 * s)), '255,236,170', .4 * pul); }); } return R; }
const aviBruSK = (put_, t, x, z, D, o = {}) => brusca9SK(put_, t, x, z, D && D.opcSK ? D.opcSK(x, z, o) : o);
const aviPliSK = (put_, t, x, z, D, o = {}) => pliego9SK(put_, t, x, z, D && D.opcSK ? D.opcSK(x, z, o) : o);
/* una onomatopeya en letra pixel, en un punto del mundo: salta, tiembla y se va */
function aviOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 18)), z)), px = Math.max(2, Math.round(H / 180 * (o.k ?? 1) * (1 + .5 * Math.exp(-a * 14)))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px; if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#16202c'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#f4efe2'); }
  ctx.restore(); T0(); }

/* =====================================================================
   1 · AVISO
   ===================================================================== */
const AVI_T_SK = (() => { const A = SKAVI; return { plof: [A.plof1 + .2, A.plof2 + .1, A.plof3 + .12], rebota: A.plof3 + .5, asoma: A.posa + .35, posa: A.posa + 1.95, alza: A.posa + 2.3, tapa: A.cuanto - .3, hunde: A.redactarE + .06, anda: A.prado + 1.1, casa: A.hoymas - .15 }; })();
/* dónde cae cada uno y dónde charlan (junto al montículo, con la puerta detrás) */
const AVI_S_SK = { ski: [-128, 640], brusca: [66, 646], pliego: [-300, 632], charla: { ski: [160, 650], brusca: [10, 672], pliego: [-104, 640] }, casa: { ski: [812, 722], brusca: [486, 724], pliego: [586, 704] } };
let AVI_PL_SK = null;
function aviPlanosSK() { if (AVI_PL_SK) return AVI_PL_SK; const A = SKAVI, T = AVI_T_SK, C = AVI_S_SK.charla; return AVI_PL_SK = [
  [A.A, 'fila', [0, 620, 2.25, 0, 0, 0, 0], [0, 620, 2.6, 0, 0, 0, 0], 'abajo'],
  [A.ves - .16, 'digno', [18, 620, 5.4, -50, -170, 0, 0], [10, 620, 6, -50, -170, 0, 0], 'abajo'],
  [A.aviso - .16, 'mascara', [-12, 620, 11, -50, -90, 0, 0], [-12, 620, 12.4, -50, -90, 0, 0], 'abajo'],
  [A.deque - .14, 'dos', [44, 620, 4, -30, -110, 0, 0], [40, 620, 4, -24, -110, 0, 0], 'abajo'],
  [A.suelo - .14, 'boca', [0, 620, 2.6, 0, 0, 0, 0], [0, 620, 2.6, 0, 0, 0, 0], 'abajo'],
  [A.plof1, 'golpes', [-110, 640, 2.7, 0, 330], null, 'abajo'],
  [A.posa - .02, 'pelusa', [-196, 640, 5.2, 0, 350], [-200, 640, 5.8, 0, 350], 'arriba'],
  [A.cuanto - .3, 'cofre', [-236, 632, 6, 0, 330], [-238, 632, 6.4, 0, 330], 'arriba'],
  [A.redactar - .16, 'hierba', [-160, 640, 7.8, 0, 190], [-162, 640, 8.5, 0, 200], 'abajo'],
  [A.prado, 'prado', [250, 640, 1.05, 0, 470, 0, -130], [250, 640, 1.5, 0, 340, 0, -150], 'arriba'],
  [A.prado + 2.55, 'taza', [742, 760, 9.5, -178, 60], [724, 760, 5.6, -96, 60], 'arriba'],
  [A.quehay - .18, 'charla', [128, 650, 3.1, 0, 400], [136, 650, 3.3, 0, 405], 'arriba'],
  [A.peligro - .16, 'mascara2', [C.ski[0] + 10, 650, 8.6, -116, -90], [C.ski[0] + 10, 650, 9.4, -116, -90], 'abajo'],
  [A.cual - .2, 'guardia', [180, 650, 2.2, 0, 370], [176, 650, 2.3, 0, 370], 'arriba'],
  [A.tu - .16, 'frente', [C.ski[0], 650, 10, -118, -80], null, 'abajo'],
  [A.otravez - .2, 'asienten', [70, 650, 3.8, 0, 410], [74, 650, 3.95, 0, 415], 'arriba'],
  [A.hoymas - .16, 'llama', [668, 740, 3.3, 0, 390], [688, 740, 3.8, 0, 395], 'arriba']]; }
function sceneAvisoSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKAVI.A); const P = aviPlanoSK(t, aviPlanosSK()); if (P.i < 5) aviTunelSK(t, P); else aviPradoSK(t, P); aviLadoSK(P); }
/* el túnel: la fila. Llegan de arriba uno a uno, cada cual con más dignidad que el anterior, y se quedan flotando */
function aviTunelSK(t, P) { const A = SKAVI, T = AVI_T_SK, e = t - A.A, flota = (i, a = 9) => Math.sin(t * 2.1 + i * 1.7) * a, llega = (t0, h) => { const u = aviU(t, t0, t0 + .8); return (1 - u) * (1 - u) * h - Math.sin(u * Math.PI) * 12 * (u > .5 ? 1 : 0); };
  praCaidaSK(put, t, { t0: A.A, dur: A.plof1 - A.A + .01, boca: 1.0, encuadre: aviCamSK(t, P), rayas: P.n === 'mascara' ? .5 : 1, items: (put_, tt, D) => { const z = 620, n = P.n, cae = aviU(t, A.sueloE - .3, A.plof1);
      /* SKI: los ojos se le abren en «Suelo.» */
      const mira = t > A.suelo + .5, sx = -34 + (n === 'boca' ? 4 : 0); aviSkiSK(put_, t, sx, z, D, { y: -62 + flota(0) - cae * 40, k: 1 - .18 * cae, anim: 'caeFila', t0: A.A, expr: mira ? (t > A.suelo + .75 ? 'alarma' : 'abajo') : n === 'dos' && t > A.deque + .25 ? 'arriba' : n === 'digno' && aviHablaSK('ski', t) ? 'risa' : undefined });
      /* la cabra: en el plano del «¿Ves?» pasa por detrás dando la vuelta entera, y sigue masticando */
      if (n === 'digno') { const u = P.u; aviBruSK(put_, t, lerp(190, 70, sm(u)), z + 40, D, { y: lerp(-20, -40, u) + flota(1, 5), rot: Math.PI * 2 * u * .8 - .5, anim: 'quieta', dir: -1, pelusa: false, k: .95 }); }
      else if (n !== 'mascara') aviBruSK(put_, t, n === 'dos' ? 116 : 142, z + 6, D, { y: (n === 'dos' ? -70 : -26) + flota(1) + (n === 'fila' ? llega(A.A + .5, 330) : 0) - cae * 30, k: 1 - .18 * cae, anim: n === 'dos' && t > A.deque + .2 || n === 'boca' ? 'mirar' : 'quieta', i: n === 'boca' ? 2 : undefined, dir: -1, rot: Math.sin(t * 1.3 + 2) * .06, pelusa: n === 'boca' ? { anim: 'susto', t0: A.suelo } : n === 'fila' ? { anim: 'posa', t0: A.A + 1.5, dur: 1.2, desde: 200, antes: false } : {} });
      if (n === 'fila' || n === 'boca') aviPliSK(put_, t, -214, z + 4, D, { y: -44 + flota(2) + (n === 'fila' ? llega(A.A + .95, 330) : 0) - cae * 30, k: 1 - .18 * cae, dir: 1, anim: n === 'boca' ? 'asustado' : 'reposo', rot: Math.sin(t * 1.5 + 4) * .1 }); } });
  if (t > A.plof1 - .12) fadeTo('rgb(236,244,240)', .7 * aviU(t, A.plof1 - .12, A.plof1)); }
/* el prado */
function aviPradoSK(t, P) { const A = SKAVI, T = AVI_T_SK, S = AVI_S_SK, [p1, p2, p3] = T.plof, n = P.n; let sac = 0; if (n === 'golpes') for (const [q, k] of [[p1, 1.2], [p2, .7], [p3, 1.1]]) { const a = t - q; if (a >= 0 && a < .4) sac += Math.sin(a * 62) * 14 * k * Math.pow(1 - a / .4, 2); }
  camSet(aviCamSK(t, P, { sac })); const enS = t < A.prado, plof = [], hu = [];
  if (enS) { plof.push([p1, S.ski[0] - 20, 640, 1.4], [p2, S.brusca[0], 646, .9], [T.rebota, S.pliego[0], 632, .9], [T.hunde, S.ski[0] - 80, 640, .5]); hu.push([S.ski[0] - 24, 640, 96, p1], [S.brusca[0], 646, 62, p2], [S.pliego[0], 632, 46, T.rebota]); }
  praPradoSK(put, t, { plof, huellas: hu, luciernagas: n === 'hierba' ? .6 : 1.1, viento: n === 'golpes' ? 1.1 : .9, humo: 1, items: (put_, tt, D) => { if (enS) aviSueloSK(put_, t, P, D); else if (n === 'prado') aviCaminoSK(put_, t, D); else if (n !== 'taza') aviCharlaSK(put_, t, P, D); }});
  if (n === 'golpes') { aviOnoSK('¡PLOF!', t, p1, S.ski[0] - 30, 62, 640, { k: 2.1, rot: -.1 }); aviOnoSK('¡PLOF!', t, p2, S.brusca[0] + 10, 150, 646, { k: 1.4, rot: .07 }); aviOnoSK('¡PLOF!', t, p3, S.ski[0] - 20, 92, 640, { k: 1.8, rot: .1 }); if (t < A.plof1 + .1) fadeTo('rgb(236,244,240)', .5 * (1 - aviU(t, A.plof1, A.plof1 + .1))); } }
/* en el suelo: SKI de bruces (mira a la izquierda, hacia el cofre), la cabra de pie, el cofre que rebota en SKI y la pelusa, la última */
function aviSueloSK(put_, t, P, D) { const A = SKAVI, T = AVI_T_SK, S = AVI_S_SK, [p1, p2, p3] = T.plof, alto = 400;
  /* SKI */
  if (t >= p1 - .16) { if (t < p1) aviSkiSK(put_, t, S.ski[0], S.ski[1], D, { dir: -1, y: alto * (1 - aviU(t, p1 - .16, p1)), anim: 'caeFila', i: 0, expr: 'alarma', sombra: false });
    else { let i; if (t < p3 - .45) i = Math.min(5, 1 + Math.floor((t - p1) / .13)); else if (t < p3) i = t < p3 - .3 ? 8 : 9; else if (t < T.asoma) i = Math.min(5, 1 + Math.floor((t - p3) / .1)); else if (t < T.asoma + .3) i = 8 + Math.floor((t - T.asoma) / .1); else if (t < T.posa) i = t < T.asoma + .5 ? 11 : 12; else if (t < T.alza) i = t < T.posa + .1 ? 9 : 5; else if (t < T.alza + .24) i = 8 + Math.floor((t - T.alza) / .08); else if (t < T.hunde) i = 12; else i = t < T.hunde + .08 ? 8 : 5;
      const ojos = i === 12 ? (t < T.posa ? 'arriba' : (t % 3.1) < .12 ? 'parpadeo' : t > A.cuanto && t < A.redactar ? 'neutro' : 'sarcasmo') : undefined; R_AVI_SK.ski = aviSkiSK(put_, t, S.ski[0], S.ski[1], D, { dir: -1, anim: 'plofCara', i, expr: ojos }); } }
  /* la cabra: cae de pie. Ni se inmuta */
  if (t >= p2 - .15) { const u = aviU(t, p2 - .15, p2), a = t - p2; aviBruSK(put_, t, S.brusca[0], S.brusca[1], D, { dir: -1, y: alto * (1 - u) + (a > 0 && a < .3 ? Math.sin(a / .3 * Math.PI) * 7 : 0), anim: 'quieta', pelusa: false, sombra: u >= 1 }); }
  /* el cofre: encima de SKI, y de ahí a su sitio */
  const px = S.ski[0] - 26; if (t >= p3 - .15) { const u = aviU(t, p3, T.rebota), y = t < p3 ? lerp(alto, 34, aviU(t, p3 - .15, p3)) : u < 1 ? lerp(34, 0, u) + Math.sin(u * Math.PI) * 62 : Math.abs(Math.sin(aviU(t, T.rebota, T.rebota + .26) * Math.PI)) * 9, x = lerp(px, S.pliego[0], u);
    const an = t < T.rebota ? { anim: 'asustado', i: 2, rot: u * -6.283 } : t < T.tapa ? (t < T.rebota + .8 ? { anim: 'cerrado', i: 0 } : { anim: 'reposo' }) : t < A.cuanto ? { anim: 'abrir', t0: T.tapa, loop: false } : aviHablaSK('pliego', t) ? { anim: 'hablar' } : { anim: 'reposo' }; aviPliSK(put_, t, x, S.pliego[1], D, { dir: 1, y, ...an, sombra: u >= 1 }); }
  /* la pelusa: baja meciéndose y le hunde la cabeza en la hierba */
  const L = R_AVI_SK.ski && R_AVI_SK.ski.cara; if (t >= A.posa - .3 && L) { const nuca = [S.ski[0] - 27, aviPelAltoSK(t), S.ski[1] - 2]; sk9PelusaSK(put_, t, {}, { anim: t < T.posa + .3 ? 'posa' : 'monta', a: nuca, t0: A.posa - .3, dur: T.posa - A.posa + .3, desde: 170, dir: -1, mira: -1 }); } }
const R_AVI_SK = {};
/* el alto de la coronilla de SKI tumbado (cm), según esté la cabeza levantada o en la hierba */
function aviPelAltoSK(t) { const T = AVI_T_SK; const u = t < T.posa ? 1 : t < T.alza ? 1 - aviU(t, T.posa, T.posa + .14) : t < T.hunde ? aviU(t, T.alza, T.alza + .24) : 1 - aviU(t, T.hunde, T.hunde + .1); return lerp(38, 70, u); }
/* de lejos: los tres (y la pelusa) cruzan el prado hacia la puertecita */
function aviCaminoSK(put_, t, D) { const T = AVI_T_SK, S = AVI_S_SK, e = Math.max(0, t - T.anda), v = 96, l = t < T.anda; const x = i => [S.ski, S.brusca, S.pliego][i][0] + e * v;
  aviSkiSK(put_, t, x(0), 640, D, l ? { anim: 'levantarse', i: t < T.anda - .6 ? 0 : 1, dir: 1 } : { anim: 'andar', t0: T.anda }); aviBruSK(put_, t, x(1) - 40, 660, D, { dir: 1, anim: l ? 'quieta' : 'andar', t0: T.anda, recorrido: l ? undefined : e * v }); aviPliSK(put_, t, x(2) + 40, 632, D, { dir: 1, anim: l ? 'reposo' : 'saltitos', t0: T.anda }); }
/* la charla junto al montículo y, al final, la casa */
function aviCharlaSK(put_, t, P, D) { const A = SKAVI, S = AVI_S_SK.charla, C = AVI_S_SK.casa, n = P.n;
  if (n === 'llama') { aviSkiSK(put_, t, C.ski[0], C.ski[1], D, t < A.hoymasE + .1 ? { anim: 'reposo', dir: -1, expr: t < A.hoymas + .55 ? 'neutro' : t < A.hoymas + 1.5 ? 'abajo' : 'sarcasmo' } : { anim: 'agachado', i: (t % 1.9) < .12 ? 3 : 0, dir: -1 }); aviBruSK(put_, t, C.brusca[0], C.brusca[1], D, { dir: 1, anim: 'quieta' }); aviPliSK(put_, t, C.pliego[0], C.pliego[1], D, { dir: 1, anim: 'reposo' }); return; }
  let s = { anim: 'reposo' };
  if (n === 'charla') s = t < A.quehay + .55 ? { anim: 'limpia', t0: P.a } : { anim: 'miraArriba', t0: A.quehay + .55 };
  else if (n === 'mascara2') s = { anim: 'reposo', expr: t > A.peligro + .75 ? 'alarma' : 'arriba' };
  else if (n === 'guardia') s = t < A.cual + .28 ? { anim: 'guardia', expr: 'alarma' } : { anim: 'guardia', dir: Math.floor((t - A.cual) / .34) % 2 ? -1 : 1, expr: 'alarma' };
  else if (n === 'frente') s = { vista: 'frente', anim: 'guardia', expr: t > A.tu + .62 ? (aviEn(t, A.tu + .95, A.tu + 1.07) ? 'parpadeo' : 'neutro') : 'alarma' };
  else if (n === 'asienten') s = { anim: 'reposo', t0: P.a, expr: 'sarcasmo' };
  aviSkiSK(put_, t, S.ski[0], S.ski[1], D, s);
  aviBruSK(put_, t, S.brusca[0], S.brusca[1], D, { dir: 1, anim: n === 'asienten' ? 'asiente' : 'quieta', t0: P.a }); aviPliSK(put_, t, S.pliego[0], S.pliego[1], D, { dir: 1, anim: n === 'asienten' ? 'asiente' : n === 'guardia' ? 'asustado' : 'reposo', t0: P.a, trapos: 0 }); }

/* =====================================================================
   2 · CUARENTA AÑOS
   ===================================================================== */
const AVI_L_SK = (() => { const L = SKLIR, R = L.rebana; return { sirve: L.A + .1, derecho: L.casita + .75, coco: L.casita + 1.25, baja: L.casita + 1.6, tose: L.tose + .22, pone: L.paquete + 1.15, pluma: L.pluma + .75, toca: L.toca + .9, miran: [L.miran + .25, L.miran + 1.2],
  rebana: [R, R + 1.0, R + 1.95, L.contrato - .1], saca: L.contrato + .1, firma: [L.cumplo + .35, L.cumploE + .1], jarra: L.seanota - .2, plato: L.sobrasE + 1.3 }; })();
let AVI_CASA_PL_SK = null;
function aviCasaPlanosSK() { if (AVI_CASA_PL_SK) return AVI_CASA_PL_SK; const L = SKLIR, T = AVI_L_SK, f = (k, s) => aviFraseSK(L, k, s); return AVI_CASA_PL_SK = [
  [L.A, 'corte', [15, 640, 3.7, -60, 0, 0, -66], [15, 640, 4.05, -60, 0, 0, -66], 'arriba'],
  [L.tose - .02, 'tose', [96, 652, 8.6, -44, 60, 0, -60], [100, 652, 9, -44, 60, 0, -60], 'arriba'],
  [L.toser - .2, 'cuchara', [-28, 650, 9, -56, 110, 0, -66], [-28, 650, 9.2, -56, 110, 0, -66], 'arriba'],
  [L.loquesea - .2, 'mesa', [36, 640, 6, -50, 80, 0, -66], [38, 640, 6.3, -50, 80, 0, -66], 'arriba'],
  [L.paquete - .1, 'paquete', [70, 640, 10.5, -36, 100, 0, -74], [68, 640, 11.2, -36, 100, 0, -74], 'arriba'],
  [f('devolver', 'Tengo tos') - .1, 'tos', [104, 652, 10.5, -42, 110, 0, -58], [104, 652, 11, -42, 110, 0, -58], 'arriba'],
  [L.retraso - .25, 'pliego', [-116, 616, 9, -30, 182, 0, -54], [-116, 616, 9.6, -30, 190, 0, -54], 'arriba'],
  [L.cuarenta - .2, 'cuarenta', [60, 640, 5.4, -52, 90, 0, -66], [66, 640, 5.8, -52, 90, 0, -66], 'arriba'],
  [L.pluma - .1, 'pluma', [-128, 616, 10.2, -26, 205, 0, -50], [-128, 616, 10.8, -26, 210, 0, -50], 'arriba'],
  [L.atrevido - .2, 'atrevido', [104, 652, 8.4, -42, 100, 0, -60], [104, 652, 8.8, -42, 100, 0, -60], 'arriba'],
  [L.porque - .22, 'porque', [18, 650, 6.8, -56, 100, 0, -68], [16, 650, 7, -56, 100, 0, -68], 'arriba'],
  [L.recuerda - .1, 'ventana', [76, 700, 8.6, -60, -60, 0, -66], [70, 700, 9.4, -62, -60, 0, -66], 'abajo'],
  [f('tarde', 'Cuando') - .12, 'puerta', [52, 799, 15, -78, -60, 0, -72], [54, 799, 19, -74, -60, 0, -72], 'abajo'],
  [f('tarde', 'Y me dio') - .12, 'verguenza', [110, 652, 11.4, -40, -50, 0, -58], [110, 652, 12, -40, -50, 0, -58], 'abajo'],
  [L.toca - .02, 'mano', null, null, 'arriba'],
  [L.trampa - .2, 'trampa', [16, 640, 6.2, -52, 90, 0, -66], [20, 640, 6.5, -52, 90, 0, -66], 'arriba'],
  [L.nohablar - .2, 'nohablar', [108, 652, 10.6, -42, 110, 0, -50], [108, 652, 11.4, -42, 110, 0, -50], 'arriba'],
  [L.rato - .22, 'rato', [-30, 650, 10, -58, 110, 0, -68], [-30, 650, 10.2, -58, 110, 0, -68], 'arriba'],
  [L.miran - .1, 'miran', [30, 640, 4.6, -56, 60, 0, -66], [30, 640, 4.8, -56, 60, 0, -66], 'arriba'],
  [L.miran + 1.1, 'cabra', [152, 634, 8.6, -88, 60, 0, -70], [150, 634, 9, -88, 60, 0, -70], 'arriba'],
  [L.que - .2, 'que', [-26, 650, 12, -62, 110, 0, -68], [-26, 650, 12.2, -62, 110, 0, -68], 'arriba'],
  [L.nada - .2, 'nada', [-122, 616, 8.2, -28, 160, 0, -54], [-122, 616, 8.4, -28, 160, 0, -54], 'arriba'],
  [L.callado - .22, 'callado', [-24, 650, 7.8, -54, 100, 0, -68], [-26, 650, 8.3, -54, 100, 0, -68], 'arriba'],
  [L.una - .2, 'una', [-30, 650, 14, -64, 110, 0, -68], [-30, 650, 14.8, -64, 110, 0, -68], 'arriba'],
  [L.cuando - .2, 'cuando', [40, 640, 5, -56, 80, 0, -66], [40, 640, 5, -56, 80, 0, -66], 'arriba'],
  [L.inconsciente - .2, 'inconsciente', [-34, 650, 8.6, -56, 110, 0, -68], [-34, 650, 9.4, -57, 110, 0, -68], 'arriba'],
  [L.inconsciente + 1.95, 'todos', [32, 640, 4.7, -56, 70, 0, -66], [32, 640, 4.7, -56, 70, 0, -66], 'arriba'],
  [T.rebana[0] - .25, 'reb1', [8, 640, 7, -46, 60, 0, -72], null, 'arriba'],
  [T.rebana[2] - .1, 'reb3', [136, 620, 7, -52, 60, 0, -66], [132, 620, 7.2, -52, 60, 0, -66], 'arriba'],
  [L.contrato - .2, 'redacta', [-96, 616, 6.6, -42, 100, 0, -60], [-92, 616, 6.9, -42, 100, 0, -60], 'abajo'],
  [f('contrato', 'Sin decir') - .1, 'papel', null, null, 'abajo'],
  [f('contrato', 'Tres') - .12, 'avellanas', [58, 640, 14, -34, -60, 0, -74], [58, 640, 15, -34, -60, 0, -74], 'abajo'],
  [L.cumplo - .2, 'cumplo', [-32, 650, 9.6, -54, 110, 0, -68], [-32, 650, 9.9, -54, 110, 0, -68], 'arriba'],
  [L.otroplato - .2, 'otroplato', [100, 652, 8, -44, 90, 0, -56], [96, 652, 8.4, -44, 90, 0, -56], 'arriba'],
  [L.sobras - .22, 'sobras', [-6, 640, 6.8, -52, 95, 0, -66], [-14, 640, 7.8, -53, 95, 0, -66], 'arriba'],
  [L.seanota - .2, 'final', [15, 640, 4.2, -60, 0, 0, -66], [15, 640, 3.6, -60, 0, 0, -66], 'arriba']]; }
/* SKI en la casita → opciones de su cuadro (y su sitio) */
function aviSkiLSK(t) { const L = SKLIR, T = AVI_L_SK, R = T.rebana, S = PRA_SITC_SK.ski, q = o => ({ x: S.x, z: S.z, dir: 1, ...o }), par = (t + .3) % 2.9 < .13, come = t0 => q({ anim: 'dobladoCome', t0 });
  if (t < T.derecho) return q({ anim: 'doblado', i: t < T.derecho - .35 ? 0 : 2 });
  if (t < T.tose) { const e = t - T.coco; return q({ anim: 'aviTecho', i: e < -.34 ? 0 : e < -.14 ? 1 : e < 0 ? 2 : e < .16 ? 3 : e < .35 ? 4 : e < 1.0 ? 5 + (Math.floor(e / .16) % 2) : 7 }); }
  if (t < L.sepuede) return q({ anim: 'aviMira', i: t < T.tose + .5 ? 3 : par ? 1 : 0 });
  if (t < L.toser - .5) return come(L.sepuede);
  if (t < L.loquesea + .2) return q({ anim: 'aviQuieto', i: aviEn(t, L.toserE + .2, L.toserE + .32) ? 1 : 0 });
  if (t < T.pone - .3) return come(L.loquesea);
  if (t < L.retraso) return q({ anim: 'aviBaja', i: par ? 1 : 0 });
  if (t < L.multaE) return q({ anim: 'aviQuieto', i: par ? 1 : 0 });
  if (t < L.porque - .15) return come(L.multaE);
  if (t < L.porqueE + .1) return q({ anim: 'aviPregunta', i: t < L.porque + .12 ? 0 : Math.floor((t - L.porque) / .5) % 2 ? 2 : 1 });
  if (t < L.toca) return q({ anim: 'aviBaja', i: t > L.tardeE - 1.8 ? 2 : par ? 1 : 0 });
  if (t < L.trampaE + .1) { const f = s => aviFraseSK(L, 'trampa', s) - .08; return q({ anim: 'aviCuenta', i: t < f('dejar') ? 0 : t < f('salir') ? 1 : t < f('¿') ? 2 : 3 }); }
  if (t < L.rato - .1) return q({ anim: 'aviMira', i: par ? 1 : 0 });
  if (t < L.ratoE + .1) return q({ anim: 'aviPregunta', i: 1 + (Math.floor((t - L.rato) / .4) % 2) });
  if (t < L.que - .1) return q({ anim: 'aviMira', i: t < L.miran + .7 ? 0 : t < L.miran + 1.3 ? 2 : par ? 1 : 0 });
  if (t < L.nadaE + .1) return q({ anim: 'aviMira', i: 3 });
  if (t < L.calladoE + .1) { const m = aviFraseSK(L, 'callado', 'Estoy'), k = t - m; return k < -.1 ? q({ anim: 'aviPecho', i: Math.floor((t - L.callado) / .55) % 3 === 2 ? 1 : 0 }) : q({ anim: 'aviMuchas', i: k < .5 ? 0 : k < 1.3 ? 1 : 2 }); }
  if (t < L.cuando - .1) return q({ anim: 'aviMuchas', i: 2, expr: 'arriba9' });
  if (t < L.cuandoE + .15) return q({ anim: 'aviDedo', i: t < L.cuando + .3 ? 0 : 1 });
  if (t < R[0]) return q({ anim: 'aviDedo', i: 0, expr: t < L.inconsciente + .9 ? 'arriba9' : t < L.inconsciente + 1.9 ? 'neutro' : par ? 'parpadeo' : 'lado' });
  if (t < R[2]) return q({ anim: 'dobladoRebana', t0: R[0] });
  if (t < R[3]) { const u = aviU(t, R[2], R[2] + .5); return q({ x: lerp(12, 50, u), z: 624, y: Math.abs(Math.sin(u * Math.PI * 2)) * 8, ...(t < R[2] + .75 ? { anim: 'aviFirma', i: 0, expr: 'risa' } : { anim: 'dobladoRebana', t0: R[2] }) }); }
  if (t < L.cumplo - .1) return q({ anim: 'aviMasca', t0: R[3], lento: 1.5 });
  if (t < T.firma[1]) return t < T.firma[0] ? q({ anim: 'aviMasca', t0: L.cumplo }) : q({ anim: 'aviFirma', t0: T.firma[0] });
  if (t < L.sobras - .15) return q({ anim: 'aviMasca', t0: L.cumplo, lento: 1.3 });
  if (t < L.sobrasE - .3) { const m = aviFraseSK(L, 'sobras', 'Yo siempre'); return q({ anim: 'aviAparta', i: t < m - .4 ? 0 : t < m ? 1 : 2 }); }
  if (t < T.plato - .1) return q({ anim: 'aviMira', i: t < T.jarra ? 4 : par ? 1 : 0 });
  return q({ anim: 'aviPlato', i: t < T.plato + .5 ? 1 : par ? 3 : 2 }); }
/* doña Lirona → anim y demás */
function aviLirSK(t) { const L = SKLIR, T = AVI_L_SK, R = T.rebana, S = PRA_SITC_SK.lirona, q = o => ({ x: S.x, z: S.z, dir: -1, ...o }), h = aviHablaSK('lirona', t);
  if (t < L.tose - .2) return q({ x: S.x - 22, anim: 'sirve', t0: L.A });
  if (aviEn(t, T.tose, T.tose + 1.9)) return q({ anim: 'tose', t0: T.tose });
  if (aviEn(t, L.paquete, L.paquete + 1.9)) return q({ x: S.x - 14, anim: 'paquete', t0: L.paquete, sin: t >= T.pone });
  const tt = aviFraseSK(L, 'devolver', 'Tengo tos'); if (aviEn(t, tt + .55, L.devolverE + .3)) return q({ anim: 'tose', t0: tt + .55 - .4, mira: [-1, 0] });
  if (aviEn(t, L.cuarenta - .3, L.multa)) return q({ anim: 'verguenza', cara: t > L.pluma ? 'abajo' : undefined });
  if (aviEn(t, L.atrevido - .15, L.atrevidoE + .2)) return q({ anim: 'verguenza', cara: 'aprieta' });
  if (aviEn(t, L.recuerda - .2, L.toca)) { const v = aviFraseSK(L, 'tarde', 'Y me dio') - .13; return t < v ? q({ x: 96, z: 716, anim: h ? 'habla' : 'oye', dir: -1, mira: [-.6, .8], cara: t > L.tarde + 2.2 ? 'arriba' : undefined }) : q({ anim: 'verguenza', cara: 'abajo' }); }
  if (aviEn(t, L.nohablar - .2, L.nohablarE + .3)) return q({ x: S.x - 8, anim: h ? 'habla' : 'reposo', mira: [-1, .4], ceja: 1 });
  if (aviEn(t, L.miran, L.que)) return q({ anim: 'reposo', mira: t < T.miran[0] ? [0, 0] : [-1, .5], cara: 'neutro' });
  if (aviEn(t, R[1], R[2] + .4)) return q({ anim: 'oye', mira: [-1, -.6], cara: 'sorpresa' });
  if (t >= T.jarra) return q({ x: S.x - 22, anim: 'sirve', t0: T.jarra, cara: 'feliz' });
  if (t >= L.otroplato - .2) return q({ anim: h ? 'habla' : 'reposo', mira: [-1, .4], cara: 'feliz' });
  return q({ anim: h ? 'habla' : aviHablaSK('ski', t) || aviHablaSK('pliego', t) ? 'oye' : 'reposo', mira: aviHablaSK('pliego', t) ? [-1, 0] : [-1, .4] }); }
function aviPliLSK(t) { const L = SKLIR, T = AVI_L_SK, S = PRA_SITC_SK.pliego, q = o => ({ x: S.x, z: S.z, dir: 1, ...o }), h = aviHablaSK('pliego', t);
  if (aviEn(t, T.coco, T.coco + .7) || aviEn(t, T.tose, T.tose + .5)) return q({ anim: 'asustado', t0: T.coco });
  if (aviEn(t, L.retraso - .3, L.pluma)) return h ? q({ anim: 'hablar' }) : q({ anim: 'pluma', t0: L.retraso });
  if (aviEn(t, L.pluma, L.multa - .1)) return q({ anim: 'plumaCae', t0: L.pluma + .1, lento: 1.1 });
  if (aviEn(t, L.multa - .1, L.multaE + .3)) return h ? q({ anim: 'susurra' }) : q({ anim: 'plumaCae', i: 8 });
  if (aviEn(t, L.nada - .3, L.nadaE)) return h ? q({ anim: 'hablar', dir: -1 }) : q({ anim: 'reposo', dir: -1 });
  if (aviEn(t, L.nadaE, L.nadaE + .5)) return q({ anim: 'cerrar', t0: L.nadaE, loop: false, dir: -1 });
  if (aviEn(t, L.inconsciente + 1.9, L.rebana)) return q({ anim: 'asiente', t0: L.inconsciente + 2.1, loop: true });
  if (aviEn(t, L.contrato - .15, L.contratoE + .2)) return q({ anim: 'contrato', t0: L.contrato - .15 });
  if (aviEn(t, T.firma[0] - .3, T.firma[1] + .4)) return q({ anim: 'encantado' });
  return q({ anim: h ? 'hablar' : 'reposo' }); }
function aviBruLSK(t) { const L = SKLIR, T = AVI_L_SK, R = T.rebana, S = PRA_SITC_SK.brusca, q = o => ({ x: S.x, z: S.z, dir: -1, ...o });
  if (aviEn(t, L.miran + 1.1, L.que)) return t < L.miran + 1.45 ? q({ anim: 'quieta', i: 2 }) : q({ anim: 'mirar', i: 1 });
  if (aviEn(t, L.miran, L.miran + 1.1)) return q({ anim: 'quieta' });
  if (aviEn(t, L.inconsciente + 1.9, L.rebana)) return q({ anim: 'asiente', t0: L.inconsciente + 2.1 });
  if (aviEn(t, R[1], R[2] + .9)) return q({ anim: 'pasta' });
  if (aviEn(t, R[2] + .9, R[3])) return q({ anim: 'masticaMira' });
  return q({ anim: 'quieta' }); }
/* las cosas de la mesa y del suelo */
function aviMesaSK(put_, t, D) { const L = SKLIR, T = AVI_L_SK, R = T.rebana, p = PRA_SITC_SK.platos, luz = { luz: D.opcSK(50, 640).luz }, cu = (q, nivel, o = {}) => utiCuencoSK(put_, t, q[0], q[1], q[2], { nivel, ...o });
  const skiCome = t > T.coco + 1.6 && t < R[0]; if (!skiCome && t < R[0]) cu(p.ski, aviU(t, L.A + .3, L.A + 1.4));
  if (t < R[1]) cu(t < L.paquete - .1 ? p.lirona : [26, 30, 652], 1); if (t < R[2] + .7) cu(p.brusca, .8); if (t < R[0] || t > L.contrato) cu(p.pliego, .6, { humo: false });
  if (t >= R[0]) { const n = t < R[1] ? 0 : t < R[2] ? 1 : t < L.contrato ? 2 : 4; if (n) for (let i = 0; i < n; i++) utiCuencoSK(put_, t, -4 + hsh(i, 4) * 2, 0 + i * 5.2, 612, { nivel: 0, humo: false, zs: 612 - i * .01 }); }
  if (t >= T.pone) { const a = t - T.pone, b = a < .22 ? Math.sin(a / .22 * Math.PI) * 2.4 : 0; utiPaqueteSK(put_, t, PRA_SITC_SK.paquete.x, 30 + b, 640, {}); if (a < .7) put_(636, () => { const f = decTintadoSK([236, 214, 176]); ctx.save(); for (let i = 0; i < 7; i++) { const s = PS(636), an = (i / 6 - .5) * 2.8, d = (1 - Math.exp(-a * 6)) * 30, c = PJ(54 + Math.sin(an) * d, -32 - Math.cos(an) * d * .3 - a * 8, 636), r = (5 + a * 14) * s; ctx.globalAlpha = .5 * Math.pow(1 - a / .7, 1.5); ctx.drawImage(f, c[0] - r, c[1] - r * .7, r * 2, r * 1.4); } ctx.restore(); }); }
  const av = aviFraseSK(L, 'contrato', 'Tres'); if (t >= av) for (let i = 0; i < 3; i++) { const u = aviU(t, av + i * .22, av + i * .22 + .16); if (u > 0) utiAvellanaSK(put_, t, 40 + i * 12, 30 + (1 - u) * 16, 622, { k: 1.25, rot: (1 - u) * 2 + [-.2, .1, .3][i] }); } }
/* paja que cae del techo: con el coscorrón y con la tos */
function aviPajaSK(put_, t) { const T = AVI_L_SK; for (const [t0, x, n, v] of [[T.coco, -40, 16, 1], [T.tose + .25, 90, 9, .8], [T.tose + .8, 60, 7, .8]]) { const a = t - t0; if (a < 0 || a > 2.4) continue; put_(640, () => { const s = PS(640); for (let i = 0; i < n; i++) { const d = hsh(i, t0 | 0) * .3, e = a - d; if (e < 0) continue; const y = 118 - e * (34 + hsh(i, 7) * 40) * v; if (y < 0) continue; const p = PJ(x + (hsh(i, 9) - .5) * 70 + Math.sin(e * 5 + i) * 4, -y, 640), w = (1.6 + hsh(i, 3) * 3) * s; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(e * 3 + i); ctx.fillStyle = i % 3 ? '#e2bc74' : '#a87c44'; ctx.fillRect(-w / 2, -.4 * s, w, .8 * s); ctx.restore(); } }); } }
function sceneLironaSK(t) { T_TP = t; SHX = 0; SHY = 0; const L = SKLIR, T = AVI_L_SK, P = aviPlanoSK(t, aviCasaPlanosSK());
  if (P.n === 'mano') { utiManoPaquetePintaSK(t, {}); aviLadoSK(P); return; }
  if (P.n === 'papel') { utiFondoSK({}); const c = aviFraseSK(L, 'contrato', 'Sin decir'); utiContratoPintaSK({ n: clamp(aviU(t, L.contrato, L.contratoE - .3) + .12), firma: 0, esc: 3.4, x: .5, y: .36, saca: aviU(t, P.a, P.a + .3) }); aviLadoSK(P); return; }
  let sac = 0; for (const [q, k] of [[T.coco, 1], [T.tose + .1, .35], [T.tose + .75, .35], [T.pone, .25]]) { const a = t - q; if (a >= 0 && a < .35) sac += Math.sin(a * 60) * 12 * k * Math.pow(1 - a / .35, 2); }
  camSet(aviCamSK(t, P, { sac }));
  praCasitaSK(put, t, { items: (put_, tt, D) => { const s = aviSkiLSK(t), l = aviLirSK(t), p = aviPliLSK(t), b = aviBruLSK(t), sepa = o => { const { x, z, ...r } = o; return r; };
    aviMesaSK(put_, t, D); aviPajaSK(put_, t); aviSkiSK(put_, t, s.x, s.z, D, sepa(s)); topLironaSK(put_, t, l.x, l.z, D.opcSK(l.x, l.z, sepa(l))); aviPliSK(put_, t, p.x, p.z, D, sepa(p)); aviBruSK(put_, t, b.x, b.z, D, sepa(b)); } });
  aviLadoSK(P); }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO (65_musica.js los lee con guarda)
   ===================================================================== */
function aviTiemposSK() { const T = AVI_T_SK, L = AVI_L_SK, I = SKLIR, R = L.rebana, tt = aviFraseSK(I, 'devolver', 'Tengo tos'); return {
  SKAVI: { plof: T.plof, posa: T.posa, tapa: T.tapa, rebota: T.rebota, hunde: T.hunde },
  SKLIR: { tose: [L.tose, tt + .55], sirve: L.sirve + .3, coco: L.coco, paquete: L.pone, pluma: L.pluma, toca: L.toca, rebana: [R[0] + .15, R[0] + .5, R[1] + .15, R[1] + .5, R[2] + .85, R[2] + 1.15], platos: [R[1], R[2], R[2] + .7], firma: L.firma, jarra: L.jarra } }; }

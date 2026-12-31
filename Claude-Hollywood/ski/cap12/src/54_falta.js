/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» · FALTA UNA (SKFAL) y LA SOPA (SKSOP) · director de escenas D39 · prefijo fal / FAL_
   FALTA UNA · la idea: LA MESA ESTÁ PUESTA Y NO SE CENA. Un dedo en el mantel dice cuánto hace. La culpa es de una cuchara que SKI lleva en el cinto, y se la tapa.
       Y el letrero que ha leído todo el capítulo como una costumbre (AQUÍ NO TENEMOS PRISA.) resulta que es un nombre: el cuadro se apaga y se queda encendida una palabra.
   LA SOPA · la idea: EL ALIVIO. Lo barren, se dan los dos toques en la concha de la hija, y por fin se come: todos a la vez, con la mesa a la vista y el vapor subiendo.
       Luego se paga: el brazo se anota, Pliego sella y escribe una línea muy larga. El último plano vuelve a la mesa.
   Cómo está hecho: una lista de planos por escena (falPlanosSK / falSopaPlanosSK: [desde, nombre, encuadre de cmdCamSK, opciones]) y la cámara casi siempre quieta. Los insertos son de K25 (utl…PintaSK) y los primeros planos de K23 (cal…PpSK) y K24 (hsp…PpSK).
   LA PLANTA (cm; la gente se pone con D.v): SKI, el lado de la cámara, junto al sitio vacío (236, −96) · Doña Calma, enfrente (236, 98) · la casa, DETRÁS de la mesa y en la otra punta: el mantel no se tapa.
   En LA SOPA madre (FAL_REUNE_SK) e hija (FAL_NINA_SK) se encuentran detrás de la mesa, y el perejil se pica a un paso de ahí (FAL_TAJO_SK): nadie cruza la sala entre dos planos.
   Los instantes finos, para la música: falTiemposSK() (al final).
   ===================================================================== */
const falU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), falS = u => { u = clamp(u); return u * u * (3 - 2 * u); }, falEn = (t, a, b) => t >= a && t < b;
const falLineaSK = (who, t, cola = .2) => { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; };
function falGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, falU(t, d.t - .1, d.t + .1) * (1 - falU(t, z, z + .35))); } return h; }
function falPlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, o] = L[i]; return { n, a, b: i < L.length - 1 ? L[i + 1][0] : fin, A, i, e: t - a, ...(o || {}) }; }
const falLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', 'calma', 'prisa']) POS[w] = y; };   /* al final: los muñecos escriben su POS al pintarse */

/* =====================================================================
   1 · LA GENTE
   ===================================================================== */
const FAL_SKI_SK = [236, -96], FAL_CALMA_SK = [236, 98], FAL_ZAG_SK = [0, -470], FAL_REUNE_SK = [92, 250], FAL_TAJO_SK = [134, 160], FAL_NINA_SK = [92, 122];
/* los de la casa, [quién, x, z]: los grandes detrás y en la otra punta; el bajito (cuerpo 3) es el único del lado de la cámara */
const FAL_CASA_SK = { tarde: [[6, -262, 146], [12, -158, 158], [0, -52, 146], [9, 52, 160], [2, 140, 200], [21, -362, 20], [13, -330, -106]],
  cena: [[6, -240, 118], [12, -140, 124], [0, -44, 116], [9, 52, 124], [21, -352, 0], [13, -300, -112]] };
const falDirSK = (D, p, m) => { const a = D.v(...p), b = D.v(...m); return b[0] >= a[0] ? 1 : -1; };
/* a cuántos grados de la cámara queda lo que mira (0, hacia ella · 180, de espaldas) */
const falAngSK = (D, p, m) => { const a = D.v(...p), b = D.v(...m); return Math.atan2(Math.abs(b[0] - a[0]), a[1] - b[1]) * 180 / PI; };
const falVistaSK = g => g < 104 ? 'tres4' : g < 150 ? 'espalda4' : 'espalda';
function falBrilloSK(x, y, r, col, a) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
/* SKI, con la cara de su línea y los ojos de Grímr encendidos cuando habla. mira: el punto de la planta al que está vuelto */
function falSkiSK(P, t, D, p, o = {}) { const [x, z] = D.v(...p), { mira, ...r } = o, q = { ...skiEstadoSK(t), ...D.opcSK(x, z), ...(mira ? { dir: falDirSK(D, p, mira), ...(falAngSK(D, p, mira) > 128 ? { vista: 'espalda', anim: 'reposo' } : {}) } : {}), ...r };
  if (q.vista === 'espalda' && !SKI.ANIM.espalda[q.anim]) q.anim = 'reposo'; if (q.expr === undefined) { const d = falLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski12SK(P, t, x, z, q), g = falGrimrSK(t); if (!R || !R.cara || o.vista === 'espalda' || z - CAM.z < 15) return R; if (typeof luzCaraSK === 'function') luzCaraSK(R, t, { k: .4 });
  if (g > .01) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), c = PJ(R.cara[0], -R.cara[1], z); P(z - 1, () => { falBrilloSK(c[0], c[1], 34 * s, '255,170,70', .34 * pul); falBrilloSK(c[0], c[1], 11 * s, '255,236,170', .34 * pul); }); } return R; }
function falCalmaSK(P, t, D, p, o = {}) { const [x, z] = D.v(...p), { mira, ...r } = o; return calmaSK(P, t, x, z, { ...D.opcSK(x, z), ...(mira ? { dir: falDirSK(D, p, mira) } : {}), ...r }); }
function falPrisaSK(P, t, D, p, o = {}) { const [x, z] = D.v(...p), { mira, ...r } = o; return calPrisaSK(P, t, x, z, { ...D.opcSK(x, z), ...(mira ? { dir: falDirSK(D, p, mira) } : {}), ...r }); }
/* la casa. o: anim, mira (el punto de la planta al que miran), sin: [quién…], fn(q, i) → opciones de cada uno */
function falCasaSK(P, t, D, L, o = {}) { const { mira = [0, 0], sin = [], fn, ...r } = o; L.forEach(([q, px, pz], i) => { if (sin.includes(q)) return; const [x, z] = D.v(px, pz); if (z - CAM.z < (o.cerca ?? 210)) return; const m = D.v(...mira), g = falAngSK(D, [px, pz], mira); hspPoneSK(P, t, q, x, z, { sem: i * 3, vista: pz > 60 && Math.abs(Math.sin(D.phi)) < .7 && Math.cos(D.phi) > 0 && g < 120 ? i % 2 ? 16 : 'frente' : falVistaSK(g), dir: m[0] >= x ? 1 : -1, hacia: m, ...D.opcSK(x, z), ...r, ...(fn ? fn(q, i) : {}) }); }); }
/* el vapor de los platos, que en los planos medios se quedaba corto */
function falVaporSK(P, t, D, n = [1, 3, 5, 8, 10, 12, 14], o = {}) { for (const i of n) { const [x, z] = D.puestos[i].plato; D.putMesa(z, () => {}); if (z - CAM.z > 60) utlVaporSK(P, t + i * 1.7, x, D.altoMesa + 4, z, { n: 4, al: 62, ancho: 16, f: .5, zs: Math.min(z, D.zMesa - 1), ...o }); } }

/* =====================================================================
   2 · FALTA UNA
   ===================================================================== */
const FAL_LENGUA_SK = 1.1;   /* lo que tarda Pliego en sacar la lengua desde SKFAL.papel: antes se le ve en el mostrador */
function falPlanosSK() { const F = SKFAL; return [
  [F.A, 'mesa', [-20, 40, 20, 560, 1.86, -112, 40, -200]],
  [F.mesa + 2.9, 'dedo', [66, 226, -60, 340, 3.5, -92, 20, -176]],
  [F.polvo + .1, 'InsPolvo', null],
  [F.polvo + 2.75, 'surco', [58, 226, -50, 310, 4.1, -92, 30, -190], { lado: 'arriba' }],
  [F.cuando - .2, 'cuando', [-34, 246, 96, 330, 3.7, -112, 20, -140]],
  [F.lefalta - .2, 'dos', [84, 236, 0, 440, 2.5, -110, 50, -150]],
  [F.asienten - .15, 'asienten', [-10, -40, 80, 540, 2.75, -112, 30, -160]],
  [F.asienten + 1.65, 'tripas', [-14, 190, -40, 400, 3.3, -96, 20, -150]],
  [F.cucharero - .1, 'pared', [-8, 60, 250, 640, 2.0, -160, 40, -176]],
  [F.cucharero + 1.75, 'InsGancho', null],
  [F.llevo - .2, 'llevo', [-26, 240, 98, 320, 4.4, -120, 0, -134]],
  [F.llevo + 2.7, 'yo', [-112, 236, -80, 330, 3.7, -96, 20, -124]],
  [F.tiene - .02, 'InsCinto', null],
  [F.tiene + 3.1, 'tapa', [84, 236, -10, 400, 3.2, -104, 40, -145]],
  [F.papel, 'mostrador', 'papel'],
  [F.papel + FAL_LENGUA_SK, 'InsLengua', null],
  [F.letra - .2, 'letra', 'dos'],
  [F.copia - .2, 'copia', 'pliego'],
  [F.quepone - .2, 'quepone', 'dos'],
  [F.cobrado - .15, 'cobrado', 'cerca'],
  [F.cobrado + 2.15, 'oye', 'ski'],
  [F.elque - .15, 'elque', 'lejos'],
  [F.sienta - .1, 'sienta', [-16, 196, 40, 460, 3, -98, 40, -156]],
  [F.latrae - .15, 'PpTrae', null],
  [F.aquien - .15, 'aquien', [180, 0, -470, 470, 2.7, -128, 30, -120]],
  [F.aprisa - .2, 'aprisa', [-40, 236, 98, 320, 3.8, -118, 30, -132]],
  [F.mira - .02, 'mira', [180, 10, -560, 520, 2.5, -172, 0, -120]],
  [F.letrero, 'letrero', null],
  [F.costumbre - .2, 'costumbre', [180, 96, -240, 660, 1.75, -128, 10, -176]]]; }
/* dónde está SKI: entra desde la ventana, se queda en la mesa y, en SKFAL.papel, está ya en el mostrador; vuelve al arco */
function falLlegaSK(t) { const v = pasoSK('ski', 'andar', 1), a = [470, 60], b = FAL_SKI_SK, d = Math.hypot(b[0] - a[0], b[1] - a[1]), ll = SKFAL.mesa + 2.3, u = clamp(1 - (ll - t) * v / d); return { p: [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], anda: t < ll }; }
function falGenteTardeSK(P, t, D, n) { const F = SKFAL, L = FAL_CASA_SK.tarde; if (n === 'costumbre' || n === 'aquien' || n === 'mira') return;
  if (n === 'asienten') return falCasaSK(P, t, D, L, { anim: 'asiente', t0: F.asienten + .2, mira: FAL_SKI_SK, antes: 'reposo', sem: 0 });
  if (n === 'tripas') return falCasaSK(P, t, D, L, { anim: 'miraSki', t0: F.asienten + 2.1, antes: 'reposo', mira: FAL_SKI_SK });
  falCasaSK(P, t, D, L, { anim: 'reposo', mira: n === 'mesa' || n === 'pared' ? [0, 0] : FAL_SKI_SK, ...(n === 'mesa' ? { fn: (q, i) => i % 3 === 1 ? { anim: 'charla' } : {} } : {}) }); }
function falTardeSK(P, t, D, n) { const F = SKFAL, S = FAL_SKI_SK, C = FAL_CALMA_SK; falGenteTardeSK(P, t, D, n);
  /* Doña Calma */ if (n === 'sienta' || n === 'aprisa') falCalmaSK(P, t, D, C, { anim: n === 'sienta' ? 'sentada' : 'hablaMesa', mira: n === 'sienta' ? [0, 0] : FAL_ZAG_SK, dir: -1 });
  else if (n === 'costumbre') falCalmaSK(P, t, D, C, { anim: 'sentada', mira: FAL_ZAG_SK });
  else if (n !== 'aquien' && n !== 'mira') falCalmaSK(P, t, D, C, { ...(n === 'asienten' ? { anim: 'asiente', t0: F.asienten + .2 } : {}), dir: falDirSK(D, C, [0, 0]) });
  /* SKI */ if (n === 'mesa') { const q = falLlegaSK(t); return falSkiSK(P, t, D, q.p, { anim: q.anda ? 'andar' : 'reposo', mira: q.anda ? S : [0, 0] }); }
  if (n === 'dedo') return falSkiSK(P, t, D, S, { anim: t < F.polvo - .55 ? 'reposo' : 'dedoMantel', t0: F.polvo - .55, mira: [0, 0] });
  if (n === 'surco') return falSkiSK(P, t, D, S, { anim: 'dedoMantel', i: t < F.quehora + 1.1 ? 11 : 13, mira: [0, 0] });
  if (n === 'tripas') return falSkiSK(P, t, D, S, { anim: t < F.asienten + 1.8 ? 'reposo' : 'tripas', dePie: 1, t0: F.asienten + 1.8, mira: [0, 0] });
  if (n === 'pared') return falSkiSK(P, t, D, S, { vista: 'espalda', anim: 'reposo' });
  if (n === 'yo') return falSkiSK(P, t, D, S, { anim: 'seTocaCinto', vista: 'tres4', t0: F.llevo + 3.5, mira: [0, 0] });
  if (n === 'tapa') return falSkiSK(P, t, D, S, { anim: 'tapaCapa', t0: F.tiene + 3.45, mira: C });
  if (n === 'dos') return falSkiSK(P, t, D, S, { anim: 'reposo', mira: C });
  if (n === 'aquien') return falSkiSK(P, t, D, FAL_ZAG_SK, { anim: 'reposo', dir: 1 });
  if (n === 'mira') return t < F.mira + .7 ? falSkiSK(P, t, D, FAL_ZAG_SK, { anim: 'reposo', dir: -1 }) : falSkiSK(P, t, D, FAL_ZAG_SK, { anim: 'reposo', vista: 'espalda' });
  if (n === 'costumbre') return falSkiSK(P, t, D, FAL_ZAG_SK, { anim: 'leeLetrero', dir: -1 }); }
/* los cuchicheos con Pliego, en el mostrador del zaguán */
const FAL_MOS_SK = { papel: [-40, 780, 4.4, -132, 40, 0, -150], dos: [20, 740, 4, -136, -20, 0, -148], pliego: [-56, 780, 6, -122, -40, 0, -140], cerca: [-70, 790, 7.6, -124, -50, 0, -136], ski: [92, 730, 4.9, -128, -10, 0, -140], lejos: [10, 760, 2.6, -140, 0, 0, -150] }, FAL_PLI_SK = [-92, 104, 786];
function falMostradorSK(t, P) { const F = SKFAL; camSet(psdCamSK(FAL_MOS_SK[P.A])); psdZaguanSK(FAL_PON_SK || put, t, { vista: 'mostrador', silla: false, items: (Q, t, D) => { const [px, py, pz] = FAL_PLI_SK;
  pliego12SK(Q, t, px, pz, { ...D.opcSK(px, pz), y: py, dir: 1, ...(P.n === 'mostrador' ? { anim: 'reposo' } : falEn(t, F.letra - .2, F.letra + .1) ? { anim: 'quietoPapel' } : {}) });
  if (P.n !== 'mostrador' && P.A !== 'cerca' && P.A !== 'pliego') { falSkiSK(Q, t, { v: (x, z) => [x, z], opcSK: D.opcSK }, [118, 700], { anim: 'reposo', dir: -1 }); } } }); }
/* EL LETRERO, por segunda vez. Las mismas palabras; se va apagando todo menos una */
function falLetreroSK(t) { const e = t - SKFAL.letrero, u = falS(falU(e, .9, 2.1)); utlLetreroPintaSK(t);
  if (u > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = 9, [x, y, w, h] = FAL_PRISA_SK, k = H * .012; ctx.fillStyle = `rgba(14,8,14,${1 - Math.pow(1 - .8 * u, 1 / n)})`; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(x * W - i * k, y * H - i * k, w * W + 2 * i * k, h * H + 2 * i * k); ctx.fill('evenodd'); } ctx.restore(); T0(); } }
const FAL_PRISA_SK = [.575, .605, .29, .115];   /* dónde cae PRISA. en el inserto (partes del cuadro) */
let FAL_PON_SK = null;   /* en la carga: un «put» que no pinta, para hornear solo los dibujos */
function sceneFaltaSK(t) { const P = falPlanoSK(t, falPlanosSK(), SKFAL.END);
  if (P.n === 'InsPolvo') utlPolvoPintaSK(t, { mano: 'I' }); else if (P.n === 'InsGancho') utlGanchoPintaSK(t); else if (P.n === 'InsCinto') utlCintoPintaSK(t); else if (P.n === 'InsLengua') utlLenguaPintaSK(t - FAL_LENGUA_SK);
  else if (P.n === 'PpTrae') { calLaTraePpSK(t, { sube: -52, brilla: falS(falU(t, SKFAL.latrae, SKFAL.latrae + 1.6)) }); tocMantelSK(); /* sin el mantel se veía dónde acaba el dibujo */ } else if (P.n === 'letrero') falLetreroSK(t);
  else if (typeof P.A === 'string') falMostradorSK(t, P);
  else { camSet(cmdCamSK(P.A)); cmdComedorSK(FAL_PON_SK || put, t, { sinTaburete: [7, 15], items: (Q, t, D) => falTardeSK(Q, t, D, P.n) }); }
  falLadoSK(P); }

/* =====================================================================
   3 · LA SOPA
   ===================================================================== */
function falSopaPlanosSK() { const S = SKSOP; return [
  [S.A, 'felpudo', [34, 258, 383, 520, 2.55, -92, 40, -136]],
  [S.felpudo + 3.0, 'brusca', [-100, -410, 150, 380, 3.9, -62, 30, -104]],
  [S.madre - .1, 'madre', [84, 100, 196, 430, 2.7, -96, 30, -118]],
  [S.crecido - .2, 'crecido', [92, 92, 196, 360, 3.9, -92, -14, -118]],
  [S.traigo - .2, 'traigo', [92, 92, 166, 330, 5.2, -72, -40, -94]],
  [S.pica - .1, 'coge', [-6, 120, 160, 420, 3.4, -118, 40, -150]],
  [S.pica + 2.35, 'PpFila', null],
  [S.pica + 3.6, 'pica', [-6, 78, 150, 430, 3.9, -100, 30, -152]],
  [S.echa - 1.05, 'InsSopa', null],
  [S.tocnina - .75, 'InsNina', null],
  [S.tocnina + 1.75, 'rie', [86, 92, 206, 380, 3.5, -84, 40, -112]],
  [S.seanota - .15, 'seanota', [-104, 190, -36, 380, 3.1, -96, 30, -128]],
  [S.vale - 1.9, 'vale', [-30, 170, 10, 470, 2.4, -108, 50, -166]],
  [S.cenan - .1, 'cenan', [-14, 0, 40, 560, 1.92, -106, 50, -186]],
  [S.cenan + 2.3, 'cenan2', [-58, 60, 40, 420, 2.5, -108, 50, -168]],
  [S.cenan + 4.05, 'cenan3', [-10, -66, 60, 460, 3.9, -104, 40, -150]],
  [S.prueba - .05, 'prueba', [60, 200, -50, 340, 3.3, -94, 30, -170]],
  [S.prueba + 2.7, 'todos', [-20, 60, 30, 520, 2.1, -108, 50, -176]],
  [S.perfecta - .2, 'perfecta', [-24, 130, 20, 470, 2.4, -112, 40, -160]],
  [S.mentira - .1, 'mentira', [-100, 222, -64, 350, 3.9, -92, 30, -124]],
  [S.noanotes - .2, 'noanotes', [58, 222, -50, 320, 4.1, -92, 20, -160]],
  [S.letrero - .1, 'InsLetrero', null],
  [S.letrero + 3.3, 'prisa', [180, 0, -760, 640, 2.9, -160, 0, -140]],
  [S.sello - .05, 'InsSello', null],
  [S.sello + 2.1, 'sellado', [-14, -120, 0, 400, 4, -112, 30, -140]],
  [S.columna, 'InsPagina', null],
  [S.columna + 3.35, 'quedarse', [-20, 0, 40, 600, 1.9, -96, 30, -250]]]; }
/* la sal que sueltan los escobazos: del cuerpo de SKI al suelo, hacia los dos lados */
function falSalSK(P, t, x, z) { P(z - 2, () => { const s = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 46; i++) { const T = .9 + hsh(i, 1) * .9, u = ((t / T + hsh(i, 2)) % 1), la = i % 2 ? 1 : -1, p = toPx(PJ(x + la * (8 + 70 * u * hsh(i, 3)), -((30 + 105 * hsh(i, 4)) * (1 - u * u)), z)), k = Math.max(1, Math.round(s * (1 + 1.6 * hsh(i, 5)))); ctx.fillStyle = `rgba(250,251,255,${(.9 * (1 - u * .6)).toFixed(2)})`; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), k, k); } ctx.restore(); T0(); }); }
/* la cena alumbra: un punto más de calor sobre el mantel */
function falCalorSK(D, k = .34) { const [x, z] = D.v(0, 0); if (z - CAM.z > 100 && typeof luzFocoSK === 'function') luzFocoSK(x, 110, z, 760, { col: [255, 206, 142], k, aire: .03 }); }
function falSopaSK(P, t, D, n, a) { const S = SKSOP, L = FAL_CASA_SK.cena, C = FAL_CALMA_SK, K = FAL_SKI_SK, M = FAL_REUNE_SK, N = FAL_NINA_SK, J = FAL_TAJO_SK;
  if (n === 'felpudo') { const f = [258, 383]; const R = falSkiSK(P, t, D, f, { anim: 'felpudo', vista: 'frente' }), [x0, z0] = D.v(...f); falSalSK(P, t, x0, z0); [[1, -188, 14], [12, 190, 6]].forEach(([q, dx, dz], i) => { const X = x0 + dx, Z = z0 + dz; hspPoneSK(P, t, q, X, Z, { ...D.opcSK(X, Z), anim: 'barre', dir: i ? -1 : 1, sem: i * 3 }); }); return; }
  if (n === 'brusca') { const [x, z] = D.v(-392, 152); brusca12SK(P, t, x, z, { ...D.opcSK(x, z), anim: 'lumbre', dir: 1 }); return; }
  if (n === 'madre' || n === 'crecido' || n === 'traigo' || n === 'rie') { falCasaSK(P, t, D, [[0, 340, 400], [9, 420, 300]], { anim: n === 'rie' ? 'felices' : 'dePieQuietos', mira: M }); { const [x, z] = D.v(92, 190); luzFocoSK(x, 90, z, 340, { col: [255, 206, 146], k: .5, aire: .04 }); }   /* la lumbre les llega a las dos */
    falCalmaSK(P, t, D, M, { mira: N, ...(n === 'rie' ? { anim: 'tocaHija', i: 13 } : {}) });
    falPrisaSK(P, t, D, N, n === 'rie' ? { anim: 'dentro', t0: S.tocnina + 1.45, vista: 'lado', dir: falDirSK(D, M, N) } : { mira: M, ...(n === 'traigo' ? { anim: 'traePerejil', t0: S.traigo - .1 } : n === 'madre' ? { anim: 'mira' } : {}) });
    if (n === 'madre' || n === 'rie') falSkiSK(P, t, D, [330, 20], { anim: 'reposo', mira: M }); return; }
  if (n === 'coge' || n === 'pica') { falCasaSK(P, t, D, L, { anim: 'para', t0: S.pica + .9, antes: 'reposo', mira: J, sin: [9], vista: 'tres4' }); const te = S.pica + 1.05;
    falCalmaSK(P, t, D, J, { dir: falDirSK(D, J, [0, 0]), ...(n === 'pica' ? { anim: 'pica' } : t < te ? { anim: 'cogePerejil', t0: S.pica - 1.35, luego: 'dePie' } : { anim: 'huele', u: falU(t, te, te + 1.6) * .999 }) });
    falPrisaSK(P, t, D, [242, 112], { anim: 'mira', mira: J, y: 40, sombra: false }); return; }
  if (n === 'prisa') { const [x, z] = D.v(84, -650), [X, Z] = D.v(-88, -640); luzFocoSK(0, 200, z + 160, 420, { col: [255, 206, 140], k: .75, aire: .06 }); luzFocoSK(x, 60, z, 260, { col: [255, 206, 140], k: .5, aire: .02 });
    brusca12SK(P, t, x, z, { ...D.opcSK(x, z), anim: 'comeLetrero', i: 8 + Math.floor(t / .15) % 6, dir: 1 }); calPrisaSK(P, t, X, Z, { ...D.opcSK(X, Z), anim: 'mira', dir: -1 }); return; }   /* a la izquierda y mirando a la derecha: al revés, la tabla que mastica pondría «ON» */
  /* sentados: la cena entera */
  const co = n === 'cenan' || n === 'cenan2' || n === 'cenan3' || n === 'quedarse' || n === 'sellado', es = n === 'prueba' || n === 'todos', fe = n === 'perfecta' || n === 'mentira' || n === 'noanotes'; falCalorSK(D, co ? .4 : .28);
  falCasaSK(P, t, D, L, { sem: 0, anim: co ? 'cenan' : es ? 'para' : fe ? 'felices' : 'reposo', mira: es || fe ? K : [0, 0], ...(co ? { t0: a - .1 } : es ? { t0: S.prueba + .2, antes: 'cenan' } : fe ? { t0: S.perfecta + .35, antes: 'para' } : {}) });
  falCalmaSK(P, t, D, C, { anim: co ? 'come' : es ? 'esperaRespuesta' : 'sentada', dir: falDirSK(D, C, [0, 0]) });
  falPrisaSK(P, t, D, [142, 104], { anim: co ? 'come' : 'mira', y: 40, sombra: false, mira: es || fe ? K : [0, 0] });
  if (n === 'sellado' || n === 'quedarse') { const [x, z] = D.v(-128, -24); pliego12SK((zz, f) => P(Math.min(zz, D.zMesa - 1), f), t, x, z, { ...D.opcSK(x, z), y: D.altoMesa, anim: n === 'sellado' ? 'abreDisimulado' : 'reposo', t0: S.sello + 2.1, dir: 1, sombra: false }); }
  if (n !== 'cenan2' && n !== 'cenan3') falSkiSK(P, t, D, K, { mira: [0, 0], vista: 'tres4', anim: co ? 'come' : es ? 'pruebaSopa' : 'sentado12', ...(es ? { t0: S.prueba + .3 } : {}) }); if (t > S.cenan - .1) falVaporSK(P, t, D); }
function sceneSopaSK(t) { const S = SKSOP, P = falPlanoSK(t, falSopaPlanosSK(), S.END);
  if (P.n === 'PpFila') hspFilaPpSK(t, { t0: S.pica + 2.4, luz: 'noche' }); else if (P.n === 'InsSopa') utlSopaPintaSK(t); else if (P.n === 'InsNina') utlNudillosPintaSK(t, { cual: 'nina' }); else if (P.n === 'InsLetrero') utlLetreroPintaSK(t); else if (P.n === 'InsSello') utlSelloPintaSK(t); else if (P.n === 'InsPagina') utlPaginaPintaSK(t);
  else { camSet(cmdCamSK(P.A)); cmdComedorSK(FAL_PON_SK || put, t, { sinTaburete: [8, 9, 10, 11, 12, 13, 14, 15], ...(t > S.seanota - .2 && t < S.cenan ? { cena: true } : {}), items: (Q, t, D) => falSopaSK(Q, t, D, P.n, P.a) }); }
  falLadoSK(P); }

/* =====================================================================
   LA CARGA Y LOS TIEMPOS
   ===================================================================== */
/* la carga: un cuadro entero de cada plano (el decorado quieto, con su luz) y, sin pintar, todas las posturas que salen en él */
function falPintaCargaSK(L, fn, fin) { const pos = POS, cam = { ...CAM }; POS = {}; const uno = t => { luzEmpiezaSK(t); fn(t); luzCierraSK(t); }; try { L.forEach((P, i) => { const b = i + 1 < L.length ? L[i + 1][0] : fin; uno(P[0] + .5 * (b - P[0])); if (P[2]) { FAL_PON_SK = () => {}; for (let t = P[0] + .01; t < b; t += .1) { luzEmpiezaSK(t); fn(t); } FAL_PON_SK = null; } uno(P[0] + .02); }); } finally { FAL_PON_SK = null; POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Poniendo la mesa…', () => falPintaCargaSK(falPlanosSK(), sceneFaltaSK, SKFAL.END)], ['Echando el perejil…', () => falPintaCargaSK(falSopaPlanosSK(), sceneSopaSK, SKSOP.END)]);
/* para 65_musica.js */
function falTiemposSK() { const F = SKFAL, S = SKSOP, cada = (a, b, d) => { const L = []; for (let t = a; t < b; t += d) L.push(+t.toFixed(3)); return L; };
  return { SKFAL: { dedo: [F.polvo + .6, F.polvo + 2.1], asienten: F.asienten + .2, tripas: F.asienten + 1.8, tiene: F.tiene + .7, tapa: F.tiene + 3.55, lengua: F.papel + FAL_LENGUA_SK + .9, sienta: F.sienta + .6 },
    SKSOP: { barre: cada(S.felpudo + .4, S.madre - .3, .62), huele: S.pica + 1.3, pica: cada(S.pica + 2.4, S.echa - .9, .45), echa: S.echa + .3, rie: S.tocnina + 2.15, cucharadas: [S.cenan + .4, S.cenan + 1.6, S.cenan + 2.8, S.cenan + 4, S.cenan + 4.55], letrero: [S.letrero + 1.8, S.letrero + 2.4, S.letrero + 3], sello: S.sello + .4, columna: S.columna + .3, escribe: [S.columna + .2, S.columna + 3.1] } }; }

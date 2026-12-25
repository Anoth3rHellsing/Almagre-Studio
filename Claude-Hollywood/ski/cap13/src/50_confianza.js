/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · 1 DE CONFIANZA (SKCNF, 47,1 s) y 2 SENTADO (SKSEN, 39,3 s) · director de escenas D44 · prefijo cnf / CNF_
   1 · DE CONFIANZA. La idea: UN ENCARGO ENTRE DOS QUE NO SE FÍAN. Ella no pasa del marco y él no se acerca: la distancia entre los dos es el plano (dos, hombro, picado).
       Él está solo y se le oye respirar. La sombra llega antes que la tarjeta, y la tarjeta entra a empujoncitos. Dos golpes: Pliego viene a ver si ha oído bien, y los cuarenta sellos ya estaban contados.
       En medio, un hueco: «No me los trajo», y SKI levanta un dedo, abre la boca y no le sale nada. Ahí no se corta.
   2 · SENTADO. La idea: UNA BROMA DE EQUIPAJE QUE SE CORTA. Cuatro caños, cuatro encuadres (lado, cola, boca, dos) y la broma siempre igual: pasa un mundo y nadie dice nada. Al cuarto contesta él, sin pensar.
       El quinto es el suyo. Se pone de pie, pregunta, se sienta, y ya solo se le ve la espalda: el hilo de luz se cierra en la curva y nadie corta.
   Cómo está hecho: una lista de planos por escena ([desde, nombre, encuadre, opciones]) y la cámara quieta; en la tubería solo hay zum. Los que empiezan por mayúscula son insertos de K30.
   Los instantes finos, para la música: cnfTiemposSK() (al final).
   ===================================================================== */
const cnfU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), cnfS = u => { u = clamp(u); return u * u * (3 - 2 * u); }, cnfEn = (t, a, b) => t >= a && t < b;
const cnfBuscaSK = (L, fin, t) => { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, o] = L[i], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n, A, a, b, i, e: t - a, u: cnfU(t, a, b), ...(o || {}) }; };

/* =====================================================================
   1 · DE CONFIANZA
   ===================================================================== */
/* mis encuadres de la puerta: van en la tabla de K31, para que el decorado se guarde pintado (solo guarda los que tienen nombre) */
Object.assign(ESJ_ENC_SK, {
  cnfSuelo: [-84, 880, 4.3, -72, 0, 470, -74], cnfAbre: [-104, 890, 3.4, -104, 24, 420, -96], cnfLlena: [-150, 900, 3.4, -130, 0, 420, -118], cnfElla: [-150, 900, 5.6, -158, 0, 420, -140],
  cnfHombro: [-62, 900, 3.5, -106, 14, 560, -150], cnfSki: [66, 800, 4.4, -66, 10, 420, -84], cnfMudo: [-26, 830, 3.2, -92, 30, 380, -96], cnfTodos: [126, 800, 3.7, -76, 20, 400, -90], cnfPliego: [58, 800, 6.2, -46, 20, 470, -52],
  /* él delante y grande, ella tapando la puerta entera al fondo · desde la puerta: SKI viene hacia nosotros, con los dos detrás */ cnfVenta: [-79, 900, 3.5, -128, 0, 300, -118], cnfVienen: [172, 800, 3.9, -84, 10, 440, -96] });
const CNF_LUG_SK = { coge: [-68, 862], pie: [36, 800] };
/* la tarjeta: dónde empieza cada cosa. El inserto de K30 lleva su propio reloj (los tres empujones y la vuelta), y aquí se le da cuerda cuando toca */
const cnfTarSK = () => { const T = SKCNF; return { sombra: T.entra + .25, punta: T.entra + 1.05, coge: T.tarjeta + 2.08, dorso: T.vuelta + .72 }; };
/* el segundo en que empieza a decirse un trozo de una línea (antes de la carga de los bocadillos, a ojo) */
function cnfFraseSK(t0, trozo) { const d = DLG.find(q => Math.abs(q.t - t0) < .02), i = d ? d.txt.indexOf(trozo) : 0; return !d ? t0 : d.t + (d.rev ? d.rev[i] ?? 0 : i / 16); }
function cnfPlanosASK() { const T = SKCNF, K = cnfTarSK(); return [
  [T.A, 'general', 'general'],
  [T.entra - .1, 'rendija', 'rendija'],
  [T.tarjeta, 'Tarjeta'],
  [K.coge, 'coge', 'cnfSuelo'],
  [K.dorso, 'Dorso'],
  [T.bonito - .15, 'bonito', 'cnfSuelo', { lado: 'arriba' }],
  [T.abre - .12, 'abre', 'cnfAbre'],
  [T.caballero - .62, 'ella', 'cnfLlena'],
  [T.enventa - .16, 'enventa', 'cnfVenta'],
  [T.nocompro - .16, 'nocompro', 'cnfElla'],
  [T.pliego - .12, 'pliego', 'cnfPliego'],
  [T.contratarle - .16, 'contrata', 'cnfHombro'],
  [T.porqueyo - .16, 'porqueyo', 'cnfSki'],
  [T.bultos - .16, 'bultos', 'cnfLlena'],
  [cnfFraseSK(T.bultos, 'No me') - .12, 'callado', 'cnfMudo'],
  [T.contados - .04, 'Sellos'],
  [T.peligro - .16, 'peligro', 'cnfTodos'],
  [T.noconsta - .14, 'noconsta', 'picado'],
  [T.nosvamos - .18, 'nosvamos', 'cnfVienen'],
  [T.sale - .06, 'salen', 'salen']]; }
const cnfPlanoASK = t => cnfBuscaSK(cnfPlanosASK(), SKCNF.END, t);

/* SKI: sentado contra la estantería · en el suelo, junto a la puerta, con la tarjeta · de pie, a tres pasos de ella, lo demás */
function cnfSkiASK(P, t, D, p) { const T = SKCNF, K = cnfTarSK(); let [x, z] = D.sitio.ski, q = { anim: 'sentado13', dir: -1 };
  if (cnfEn(t, K.coge - .01, T.caballero)) { [x, z] = CNF_LUG_SK.coge; q = t < K.dorso ? { anim: 'cogeTarjeta', t0: K.coge + .02, dur: 1.02, dir: -1 } : { anim: 'daVuelta', i: t < T.bonitoE + .1 ? 8 : 9, dir: -1 }; }
  else if (t >= T.caballero) { [x, z] = CNF_LUG_SK.pie; q = { anim: 'reposo13', dir: -1 }; }
  if (p.n === 'callado' && t >= T.callado) q = { anim: 'mudo', t0: T.callado + .12, dir: -1 };
  if (p.n === 'enventa') [x, z] = [-10, 740];
  if (p.n === 'nosvamos') { x = 152; z = 806 - 56 * p.u; q = { anim: 'cnfViene', vista: 'frente', t0: 0 }; }
  if (p.n === 'contrata') { [x, z] = [34, 770]; q = { anim: 'quieto13', vista: 'espalda' }; }
  if (p.n === 'salen') { const u = cnfU(t, T.sale, T.END); x = -118 - 14 * u; z = 846 + 78 * u; q = { anim: 'alejarse', vista: 'espalda', recorrido: 78 * u }; }
  return ski13SK(P, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), ...q }); }
/* de cara y andando, con Ganga en la vaina (el andar de serie la lleva en la mano) */
SKI.ANIM.frente.cnfViene = SKI.ANIM.frente.andar.map(f => ({ ...f, manosLibres: true, k9: { ...(f.k9 || {}) }, k13: {} })); SKI.ANIM_T.frente.cnfViene = .11;
/* «Nos vamos»: Pliego y Brusca echan a andar detrás de él; la jamba, a contraluz, dice que miramos desde la puerta */
function cnfDetrasSK(Q, t, e, D) { const a = Math.max(0, e - .25), zp = 844 - 40 * a, zb = 852 - 36 * a; brusca13SK(Q, t, 256, zb, { ...D.opcSK(256, zb), anim: a > 0 ? 'andar' : 'reposo', dir: -1 }); pliego13SK(Q, t, 72, zp, { ...D.opcSK(72, zp), anim: 'quieto', dir: 1, tapa: 8, y: a > 0 ? 12 * Math.abs(Math.sin(a * 3.4 * PI)) : 0 });
  Q(500, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const c = Math.max(1, Math.round(H / 240)), w = Math.round(W * .1 / c); for (let x = 0; x < w; x++) { ctx.fillStyle = x > w - 2 ? 'rgb(168,206,160)' : x > w - 4 ? 'rgb(74,92,68)' : x % 7 === 3 ? 'rgb(14,10,10)' : `rgb(${24 + (x * 5) % 7},${17 + (x * 3) % 5},15)`; ctx.fillRect(x * c, 0, c, H); } ctx.restore(); }); }
/* ella: por delante del marco (lo que rebosa pisa la madera), con las antenas revueltas: viene con prisa */
/* mientras la hoja gira está detrás de ella (z 944, recortada con el hueco); con la puerta abierta del todo, por delante del marco */
const cnfEllaSK = (P, t, D, tras) => reco13SK(tras ? P : put, t, tras ? -144 : -150, tras ? 944 : 896, { ...D.opcSK(-144, 944), anim: 'llenaPuerta', despeinada: 1 });
/* Pliego viene a ver si ha oído bien: entra de golpe, se queda tieso con la tapa abierta, y la cierra muy despacio */
function cnfPliegoSK(P, t, D) { const e = t - SKCNF.pliego, x = 74 + 78 * (1 - cnfS(e / .34)), tapa = e < .34 ? 14 : e < 1.2 ? 14 + 34 * cnfS((e - .34) / .16) : 48 * (1 - cnfS((e - 1.2) / .6)); return pliego13SK(P, t, x, 806, { ...D.opcSK(74, 806), anim: 'quieto', dir: -1, tapa, y: e < .34 ? 5 * Math.abs(Math.sin(e / .34 * 6.283)) : 0 }); }

/* a medio entrar, el decorado pinta la tarjeta entera, también lo que sigue al otro lado, y se veía subida a la puerta: aquí (en 899, la única cosa a esa distancia) se recorta por debajo de la hoja */
const cnfBajoSK = (z, f, ...q) => put(z, Math.abs(z - ESJ_P_SK.Z + 1) > .01 ? f : () => { const y = PJ(-150, -2.7, ESJ_P_SK.Z + 8)[1]; ctx.save(); ctx.beginPath(); ctx.rect(-99, y, 9999, 9999); ctx.clip(); f(); ctx.restore(); }, ...q);
function sceneConfianzaSK(t) { const T = SKCNF, K = cnfTarSK(), P = cnfPlanoASK(t);
  if (P.n === 'Tarjeta') utiTarjetaPintaSK(t); else if (P.n === 'Dorso') utiTarjetaPintaSK(T.vuelta + P.e); else if (P.n === 'Sellos') utiSellosPintaSK(t);
  else { const o = { plano: P.A, ella: 0 };
    if (P.n === 'rendija') { o.detras = cnfS((t - K.sombra) / .45); o.tarjeta = .42 * cnfS((t - K.punta) / .22) * (1 - cnfS((t - K.punta - .5) / .16)); o.verTarjeta = true; }   /* asoma la punta, no cabe y se vuelve; a la segunda (el inserto) entra */
    else if (t < K.dorso) { o.detras = t > K.coge ? 1 : 0; o.tarjeta = t < T.tarjeta ? 0 : 1; o.verTarjeta = t < K.coge + .43 && t > T.tarjeta; }
    else { o.verTarjeta = false; o.detras = t < T.abre ? 1 : 0; o.ella = P.n === 'abre' ? cnfS((t - T.abre - 1) / .7) : P.n === 'salen' ? 0 : 1; }
    const con = t > T.abre + .3 && !['salen', 'nosvamos'].includes(P.n), sinSki = ['rendija', 'ella', 'nocompro', 'pliego', 'bultos'].includes(P.n);
    o.items = (Q, t, D) => { if (con) cnfEllaSK(Q, t, D, P.n === 'abre'); if (!sinSki) cnfSkiASK(Q, t, D, P); if (P.n === 'pliego') cnfPliegoSK(Q, t, D); if (P.n === 'salen') { const u = cnfU(t, T.sale + .12, T.END), n = u * 3.4; pliego13SK(Q, t, 6 - 84 * u, 838, { ...D.opcSK(-60, 838), anim: 'quieto', dir: -1, tapa: 10, y: 13 * Math.abs(Math.sin(n * PI)) }); }
      if (P.n === 'nosvamos') cnfDetrasSK(Q, t, P.e, D);
      if (['peligro', 'noconsta'].includes(P.n)) { brusca13SK(Q, t, 214, 806, { ...D.opcSK(214, 806), anim: 'reposo', dir: -1 }); pliego13SK(Q, t, 118, 812, { ...D.opcSK(118, 812), anim: 'quieto', dir: -1 }); } };
    esjPuertaSK(P.n === 'rendija' ? cnfBajoSK : put, t, o); }
  const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'recolectora', 'grimr']) POS[w] = y; }

/* =====================================================================
   2 · SENTADO
   ===================================================================== */
/* la caravana entera desde atrás y desde un lado: con el «detras» de serie, Brusca tapaba a SKI */
Object.assign(CNO_ENC_SK.tuberia, { /* «dos», con ella más a la derecha: el bocadillo de arriba no le toca la chistera */ cnfDos: { v: 'lado', e: [150, 120, -760, 1.4, 52, 180] }, cnfCola: { v: 'detras', e: [-300, 260, -220, 1.5, -260, -60] }, cnfColaB: { v: 'detras', e: [-300, 260, -220, 1.56, -305, -60] }, cnfRod: { v: 'lado', e: [20, 60, -560, 1.48, 0, 264.5] },
  /* el píxel de SKI va a enteros: con el zum de serie (1 → 1,25) crecía de golpe un 17 % en mitad del plano. Entre 1,06 y 1,2 no cambia de tamaño (lo mismo en cnfRod y cnfColaB) */ cnfMira: { v: 'frente', e: [-70, 130, 560, 1.06, 0, 154] }, cnfMiraB: { v: 'frente', e: [-70, 130, 560, 1.2, 0, 166] } });
function cnfPlanosBSK() { const T = SKSEN; return [
  [T.A, 'tuberia', ['cnfCola', 'cnfColaB']],
  [T.A + 1.95, 'caravana', ['lado', 'lado+']],
  [T.sentado - .18, 'sentado', ['cnfDos'], { lado: 'arriba' }],
  [T.rodillas - .2, 'rodillas', ['cnfRod', 'ski+']],
  [T.rodillas + 1.35, 'cola', ['cola']],
  [T.fragua - .05, 'fragua', ['lado']],
  [T.sordina - .02, 'sordina', ['cola']],
  [T.ultima - .02, 'ultima', ['dos']],
  [T.tempano - .02, 'tempano', ['boca']],
  [T.friohace - .16, 'friohace', ['ski'], { lado: 'arriba' }],
  [T.hvitmark - .1, 'hvitmark', ['boca', 'boca+'], { hasta: .3 }],
  [T.hvitmark + 2.1, 'pasa', ['ski']],
  [T.sesube - .5, 'sesube', ['frente'], { lado: 'arriba' }],
  [T.sebaja - .16, 'sebaja', ['cnfDos'], { lado: 'arriba' }],
  [T.mira - .22, 'mira', ['cnfMira', 'cnfMiraB']]]; }
const cnfPlanoBSK = t => cnfBuscaSK(cnfPlanosBSK(), SKSEN.END, t);
/* LAS RODILLAS, A LA ALTURA DE LAS OREJAS: no caben en el tarro y le asoman a los lados de la capucha. Las dos piernas son de éter. Con cada junta del raíl dan un salto, primero una y después la otra */
const CNF_ROD_SK = {};
function cnfRodillaLzSK(sl) { if (CNF_ROD_SK[sl]) return CNF_ROD_SK[sl]; const V = [[20, 11, 34], [36, 20, 58], [58, 34, 88], [88, 56, 124], [134, 98, 172]], [c, g] = utiLzSK(24, 42);
  utiPixSK(g, 0, 0, 24, 42, (x, y) => { const v = y - 1, ax = 9 + sl * Math.pow(1 - clamp(v / 32), 1.3), X = x - ax, bota = v > 31 && v <= 37; if (v < 0 || v > 37) return null;
    if (bota) return X > -3.6 && X < (v > 33 ? 7 - (v === 34 ? 1.4 : 0) : 3.4) ? utiRampaSK(V, v > 36 ? .08 : v === 32 ? .7 : .3 - X * .02, x, y, .5) : null;
    const r = v < 5 ? 0 : v < 11 ? 5 - (v - 5) * .16 : lerp(4.1, 2.8, (v - 11) / 21); if (v < 5 ? Math.hypot(X, v - 5) > 5 : Math.abs(X) > r) return null;
    return utiRampaSK(V, .42 + X * .05 + (v < 4 ? .26 : 0) - (v > 10 && v < 13 && X < 2 ? .3 : 0) + .07 * Math.sin(v * .7 + X), x, y, .7); });
  utiContornoSK(c, [10, 8, 18]); return CNF_ROD_SK[sl] = utiEtqSK(c, SKI.cell, 9, 39); }
function cnfRodillasSK(p, t, R, dir) { const [x, y, z] = R.fondo; p(z - .4, () => { for (const [s, l] of [[1, 0], [-1, .07]]) { const g = cnoTraqueteoSK(t - l, 1).golpe; utiEnMundoSK(utiYaSK, cnfRodillaLzSK(s === dir ? 4 : 2), x + s * 25, y + 1 + 3.4 * g, z, { dir: s }); } }); }
/* SKI en su tarro: las rodillas en las orejas; de pie desde `depie`; y de espaldas en los planos que miran atrás */
/* los dos cuadros que faltaban para sentarse de espaldas: media flexión y casi abajo, con las manos en el borde del tarro (las manos no se mueven; baja él) */
{ const q = SKI.ANIM.espalda.quieto13[0], m = (b, codo) => ({ ...q, bob: b, pI: { dx: -b / 5 }, pD: { dx: b / 5 }, k13: { cruzE: [[[14, 26], [6, codo], [5, 33 - b], false], [[30, 26], [38, codo], [39, 33 - b], true]] } }); SKI.ANIM.espalda.cnfSienta = [m(5, 32), m(10, 31)]; SKI.ANIM_T.espalda.cnfSienta = .2; }
const CNF_SIENTA_SK = 1.05;
function cnfSkiBSK(p, t, R, vista) { const T = SKSEN, [x, y, z] = R.fondo, atras = vista === 'frente' || vista === 'detras', sienta = T.mira + .35; let q = { anim: 'rodillas', dir: 1 }, baja = 0;
  if (atras) { const u = vista === 'detras' ? 1 : cnfS((t - sienta) / CNF_SIENTA_SK), k = u < .12 ? 0 : u < .45 ? 1 : u < .8 ? 2 : 3; q = { vista: 'espalda', ...[{ anim: 'quieto13' }, { anim: 'cnfSienta', i: 0 }, { anim: 'cnfSienta', i: 1 }, { anim: 'sentado13' }][k] }; baja = 13 * k - 39 * u; }   /* se sienta de espaldas: se apoya en el borde y dobla las rodillas, baja, y ya. El cuerpo baja seguido; lo que no da la postura lo pone la altura */
  else if (t >= T.depie + .1) q = { anim: 'depieTarro', t0: T.depie + .1, dur: 1.4, dir: -1 };
  else if (t >= T.hvitmark + 1.9) q.dir = -1;
  const S = ski13SK(p, t, x, z, { ...skiEstadoSK(t), y: y + baja, sombra: false, ...luzSkiSK(x, z, t, { y, ...(atras ? { k: .35, max: .05 } : {}) }), ...q }); if (q.anim === 'rodillas') cnfRodillasSK(p, t, R, q.dir); return S; }
function cnfTarrosSK(t, D) { const v = D.vista !== 'lado'; for (let i = 0; i < 4; i++) { const T = D.tarro(i); if (T.z - CAM.z < 60) continue;
    const dentro = (p, R) => { const [x, y, z] = R.fondo, L = luzActorSK(x, z, t, { y });
      if (i === 0) reco13SK(p, t, x, z, { ...L, anim: 'enTarro', molde: [290, 226], y, sombra: false, dir: 1 });
      else if (i === 1) cnfSkiBSK(p, t, R, D.vista);
      else if (i === 2) pliego13SK(p, t, x, z, { ...L, anim: 'quieto', y, sombra: false, dir: 1 });
      else { const B = brusca13SK(p, t, x, z, { ...L, anim: 'tarroPie', y, sombra: false, dir: 1 }), l = B && B.lomo; pelusa13SK(p, t, l ? l[0] - 18 : x - 26, z - .2, { ...L, y: l ? l[1] : y + 60, sombra: false }); } };
    utiCarroSK(put, t, T.x, T.alto, T.z, { ancho: T.ancho, alto: T.altoT, rot: T.rot, s: T.s, vista: v ? 'frente' : 'lado', dentro }); } }
/* mirando atrás, las velas de los otros quedan justo detrás de la cabeza de SKI y su luz se pintaba encima (la luz va al final): ahí solo alumbra la suya, y el hilo de HVÍTMARK */
function cnfUnaVelaSK(t, D) { const v = D.vela(1); luzVelaSK(v[0], v[1], v[2], t, { radio: 110, k: .6, suelo: D.tarro(1).alto, sem: 7 }); }
/* EL HILO DE LUZ de HVÍTMARK, que se cierra en la curva: cada vez más fino, y al final un punto */
const cnfHiloFinSK = () => SKSEN.mira + 2.9;
function cnfHiloSK(t, D) { const q = D.boca('hvitmark'); if (!q.delante) return; const u = cnfU(t, SKSEN.sebajaE - .4, cnfHiloFinSK()); if (u <= 0 || u >= 1) return; const p = toPx(PJ(q[0], -q[1], q[2])), s = PS(q[2]) * U, al = Math.min(1, u * 6), h = 2 * q.r * s * (1 - .3 * u) * (u > .86 ? Math.max(.06, 1 - (u - .86) / .14) : 1), w = Math.max(2, Math.round(lerp(9, 2, Math.min(1, u * 1.3)) * H / 720)), ti = .86 + .14 * Math.sin(t * 9) * Math.sin(t * 3.7);
  luzFocoPantSK(p[0], p[1], h * .9, { col: [196, 220, 255], k: .8 * al * ti * (1 - .5 * u), aire: .3 * (1 - u), colAire: [150, 180, 255], actor: 0 });
  luzBrillaSK(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [k, a, c] of [[3.4, .22, '#8fb0ff'], [1.8, .45, '#c4dcff'], [1, 1, '#f4f9ff']]) { ctx.globalAlpha = a * al * ti; ctx.fillStyle = c; const W_ = Math.round(w * k), H_ = Math.round(h * (k > 1 ? 1 : .84)); ctx.beginPath(); ctx.ellipse(Math.round(p[0]), Math.round(p[1]), W_ / 2, H_ / 2, .1, 0, 6.2832); ctx.fill(); } ctx.restore(); T0(); }); }
/* los dos martillazos caían uno encima del otro y no se leían: al segundo golpe la palabra vuelve a salir, entera, y la primera ya no está */
const cnfClonc = t => { const [a, b] = utiCanoGolpesSK(); return t < b ? t : t - (b - a); };
function sceneSentadoSK(t) { const P = cnfPlanoBSK(t), [a, b] = P.A; camSet(b ? cnoCamSK('tuberia.' + a, 'tuberia.' + b, cnfS(P.u) * (P.hasta ?? 1)) : cnoCamSK('tuberia.' + a)); lightsBegin(); T0();
  const atras = a.startsWith('frente') || P.n === 'mira', D = cnoTuberiaSK(put, t, { velas: !atras }); if (atras) cnfUnaVelaSK(t, D); if (!/^boca/.test(a)) cnfTarrosSK(t, D);
  /* cada letra, en su plano: la anterior no se arrastra por el corte */ for (const c of CANOS_SK) { if (c.k !== P.n) continue; const q = D.boca(c.k); if (q.delante) utiCanoSK(put, c.k === 'fragua' ? cnfClonc(t) : t, c.k, q, { tam: 90, ...(P.n === 'fragua' ? { dir: -1 } : {}) }); }   /* en la fragua, hacia atrás: por delante está el sombrero de ella */
  if (P.n === 'mira') cnfHiloSK(t, D);
  flush(); lightsComp(1); D.fin();
  const y = P.lado === 'arriba' ? H : 0; for (const w of ['ski', 'recolectora', 'grimr']) POS[w] = y; }

/* =====================================================================
   LA CARGA Y LOS TIEMPOS
   ===================================================================== */
/* un cuadro de los planos que estrenan algo (una postura, un inserto, una vista del tubo); los demás, en su primer cuadro, cuestan como cualquier otro */
const CNF_ENSAYA_SK = ['general', 'coge', 'Dorso', 'abre', 'enventa', 'Sellos', 'nosvamos', 'tuberia', 'sentado', 'sesube'];
function cnfCargaSK(L, fin, f) { const pos = POS, cam = { ...CAM }; POS = {}; try { L.forEach((P, i) => { if (!CNF_ENSAYA_SK.includes(P[1])) return; const t = (P[0] + (i + 1 < L.length ? L[i + 1][0] : fin)) / 2; luzEmpiezaSK(t); f(t); luzCierraSK(t); }); } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Pasando una tarjeta por debajo de la puerta…', () => cnfCargaSK(cnfPlanosASK(), SKCNF.END, sceneConfianzaSK)], ['Sentándose en un tarro…', () => { cnoCargaSK(() => { CNO_SK.guarda = true; for (const k of ['cnfCola', 'cola']) { camSet(cnoCamSK('tuberia.' + k)); cnoMiraTablaSK(CNO_SK.vista); } });   /* las dos vistas que 20_canos.js no trae hechas: sin su tabla, el tubo sale a media resolución y se rehace en cada cuadro */
  cnfCargaSK(cnfPlanosBSK(), SKSEN.END, sceneSentadoSK); }]);
/* PARA 65_musica.js: los instantes finos (segundos de película). La música lee hoy arrastra, vuelta, abre, asoma, sellos, pasos, tarros, depie y sienta; lo demás está por si lo quiere
   SKCNF  sombra: alguien se para detrás de la puerta · punta: asoma la tarjeta… y puntaFuera: no cabe y se vuelve · empujones [[a, b] × 3]: ahora sí (arrastra: del primero al último) · coge: SKI la tiene en la mano · vuelta: empieza a girarla (.5 s)
          abre [a] y abierta: la hoja se mueve de una a otra · asoma: Pliego entra a saltitos; tapa: la abre para oír mejor; tapaFin: la ha cerrado, muy despacio · dedo: SKI levanta un dedo; boca: la abre y no sale nada; bajaDedo: se rinde
          sellos: caen en la palma (el rebote) · pasos: los de SKI, primero hacia la puerta (no se ven, pasan durante el inserto) y luego los de salir
   SKSEN  juntas [t…]: cada golpe de las ruedas del tarro de SKI en una junta del raíl (dos por junta: la de delante y la de detrás) · bocas { k: t }: el segundo en que SKI tiene cada caño al lado · martillos: los dos CLONC
          depie: se levanta (1,4 s) · sienta: empieza a sentarse, de espaldas; sentado: ya · hilo [a, b]: la luz de HVÍTMARK cerrándose · apaga: el último punto. De ahí al final, 1,2 s de nada */
function cnfTiemposSK() { const C = SKCNF, S = SKSEN, K = cnfTarSK(), J = [], v = CNO_TUB_SK.v, r = CNO_TARRO_SK[1].ancho * .3, fin = cnfHiloFinSK(), B = CNO_BOCAS_SK();
  for (let n = 0; n * 260 < (S.END - S.A) * v + 260; n++) for (const d of [-r, r]) { const t = S.A + (n * 260 + d) / v; if (t > S.A && t < S.END) J.push(t); }
  return { SKCNF: { sombra: K.sombra, punta: K.punta, puntaFuera: K.punta + .5, empujones: [[.12, .55], [.85, 1.2], [1.5, 1.95]].map(([a, b]) => [C.tarjeta + a, C.tarjeta + b]), arrastra: [C.tarjeta + .12, C.tarjeta + 1.95], coge: K.coge + .43, vuelta: K.dorso + .1, abre: C.abre + .35, abierta: C.abre + 1.85,
      asoma: C.pliego, tapa: C.pliego + .34, tapaFin: C.pliego + 1.8, dedo: C.callado + .36, boca: C.callado + .6, bajaDedo: C.callado + 1.56, sellos: C.contados + .5, pasos: [C.tarjeta + .5, C.tarjeta + 1, C.sale + .1, C.sale + .65, C.sale + 1.15] },
    SKSEN: { tarros: [S.A + .2, S.END - .4], juntas: J, bocas: Object.fromEntries(['fragua', 'sordina', 'ultima', 'tempano', 'hvitmark'].map(k => [k, B.find(b => b.k === k).pasa])), martillos: utiCanoGolpesSK(), depie: S.depie + .1, sienta: S.mira + .35, sentado: S.mira + .35 + CNF_SIENTA_SK, hilo: [S.sebajaE - .4, fin], apaga: fin } }; }

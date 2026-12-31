/* =====================================================================
   SKI · CAPÍTULO 4 · LA BÁSCULA (SKBAS) Y LA RECOLECTORA (SKREC) · director D2 · prefijo bas
   sceneBasculaSK(t): la aduana. Don Lenguado pesa a Brusca y a Pliego al borde del plato; SKI sube, la aguja duda y salta a la zona
   roja, suena la campana y toda la sala se gira. La tasación, la etiqueta del lote 31 y la Fe de Vida con la casilla que SKI no rellena.
   sceneRecolectoraSK(t): el depósito. SKI en su balda; la sombra con chistera llena la puerta, la Recolectora entra, saluda, da su tarjeta,
   lo examina dando la vuelta a la estantería, saca el tarro «SKI (aprox.)», se inclina hacia la máscara y se va dejando el rastro.
   basTiemposSK(): los instantes de la acción para el músico ({ SKBAS: {…}, SKREC: {…} }).
   Todo es función de t; nada se pinta al cargar.
   ===================================================================== */
const basTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function basPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
const basMezclaSK = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u), zoom: a.zoom * Math.pow(b.zoom / a.zoom, u), ty: lerp(a.ty ?? 0, b.ty ?? 0, u), tx: lerp(a.tx ?? 0, b.tx ?? 0, u) });
/* la cámara del plano: C[n] = argumentos de cEnc, [de, a] (travelling suave de un encuadre a otro) o una función (t, P); con un empuje lento */
function basCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P);
  let c; if (Array.isArray(c0) && Array.isArray(c0[0])) c = basMezclaSK(cEnc(...c0[0]), cEnc(...c0[1]), sm(P.u)); else c = Array.isArray(c0) ? cEnc(...c0) : c0;
  const k = lerp(1, P.k, sm(P.u)); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* un recorrido K = [[t, x, z], …] → { x, z, mueve, dir } (lineal entre claves: los pasos no patinan) */
function basRutaSK(t, K, suave) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], mueve: false, dir: 0, t0: K[0][0] };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const f = (t - a[0]) / Math.max(.01, b[0] - a[0]), u = suave ? sm(f) : f, d = Math.hypot(b[1] - a[1], b[2] - a[2]);
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), mueve: d > 1, dir: d > 1 ? (Math.abs(b[1] - a[1]) > 4 ? Math.sign(b[1] - a[1]) : 0) : 0, t0: a[0] }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], mueve: false, dir: 0, t0: L[0] }; }
function basLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function basHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < (d.end ?? d.t + 1)) return true; return false; }
function basGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, basTSK(t, d.t - .1, d.t + .1) * (1 - basTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
const basYSK = (x, h, z) => toPx(PJ(x, -h, z))[1];
function basVeloSK(a, col = '4,14,30') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* SKI con el estado del capítulo (burbuja, parches, etiqueta…), la cara de su línea y el brillo de la máscara cuando habla Grímr */
function basSkiSK(put_, t, x, z, o = {}) { const q = skiEstadoSK(t, o); if (q.expr === undefined) { const d = basLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = skiSK(put_, t, x, z, q), g = o.sinGrimr ? 0 : basGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15) { const zc = o.zs ?? z - .3; put_(zc - .05, () => { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z);
    LGF(p[0], p[1], Math.max(14, 36 * s), '255,170,70', .5 * pul); LGF(p[0], p[1], Math.max(6, 12 * s), '255,236,170', .5 * pul); }); }
  return R; }
/* los demás: Brusca (monstruoSK), Pliego (seresSK) y los del capítulo (rep4SerSK) */
function basMonSK(put_, t, id, x, z, o = {}) { const f = id === 'brusca' ? monstruoSK : id === 'pliego' && typeof seresSK === 'function' ? seresSK : rep4SerSK; return f(put_, t, id, x, z, o) || { cabeza: [x, 60, z], pies: [x, 0, z] }; }
/* dónde va el bocadillo de cada uno: arriba (H) o abajo (0) según el plano en el que EMPIEZA su línea (así no salta en un corte) */
function basBocSK(t, K, arriba, quienes) { const na = basPlanoSK(t, K).n; for (const w of quienes) { let n = na; for (const d of DLG) if (d.who === w && t >= d.t - .45 && t < (d.end ?? d.t + 1) + .7) { n = basPlanoSK(d.t + .02, K).n; break; } POS[w] = arriba.includes(n) ? H : 0; } }
/* un inserto de K1 centrado en (x, y) del cuadro, con un velo detrás; a: 0…1 (entra en dos cuadros para no cortar en seco) */
function basInsertoSK(que, opc, o = {}) { const a = o.a ?? 1; if (a <= .01) return; basVeloSK((o.velo ?? .55) * a); rep4InsertoPintaSK(que, { que: opc, x: o.x ?? .5, y: o.y ?? .4, esc: o.esc ?? 3, rot: o.rot || 0, a }); }
/* un rectángulo en píxeles del inserto (para el cursor): (px, py) en píxeles del papel, con el inserto centrado en (x, y) a escala esc */
function basInsPxSK(que, o, px, py, w, h, col) { const [iw, ih] = REP4_INS_MED_SK[que], e = Math.max(1, Math.round((o.esc ?? 3) * H / 720)), x0 = Math.round(W * (o.x ?? .5)) - Math.round(iw * e / 2), y0 = Math.round(H * (o.y ?? .4)) - Math.round(ih * e / 2);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(x0 + px * e, y0 + py * e, w * e, h * e); ctx.restore(); T0(); }

/* =====================================================================
   LA BÁSCULA: quién está dónde (todo sale de aquí, función de t)
   ===================================================================== */
const BAS_SK = { PL: [0, 1150, 376], W1: [-80, 764], W2: [-200, 760], W3: [-320, 756], WE: [-60, 768], WS: [60, 850], WB: [110, 850], WP: [60, 840], L0: [370, 862], L1: [-67, 850], RB: [198, 775], RP: [150, 745], _: null };
function basBasSK() { if (BAS_SK._) return BAS_SK._; const S = SKBAS, B = BAS_SK;
  const brusca = [[S.brusca - .5, ...B.W1], [S.brusca + 2.8, ...B.WB], [S.malmira + 1.4, ...B.WB], [S.malmira + 3.7, ...B.RB]];
  const pliego = [[S.brusca - .3, ...B.W2], [S.brusca + 3.6, ...B.W1], [S.malmira + .7, ...B.W1], [S.cofre + .4, ...B.WP], [S.companeroE + .1, ...B.WP], [S.companeroE + 3.5, ...B.RP]];
  const ski = [[S.brusca - .1, ...B.W3], [S.brusca + 4.5, ...B.W2], [S.pliego + .3, ...B.W2], [S.pliego + 4.9, ...B.W1], [S.pliego + 5.3, ...B.W1], [S.pliego + 6.1, ...B.WE], [S.sube + .1, ...B.WE], [S.aguja + 1.1, ...B.WS]];
  const leng = [[S.decide + .05, ...B.L0], [S.decide + .72, 220, 935], [S.decide + 1.45, 60, 960], [S.etiqueta - .12, ...B.L1]];
  const dentro = (x, z) => Math.hypot(x - B.PL[0], z - B.PL[1]) < B.PL[2];
  const cruce = (K, a, b) => { const d0 = dentro(basRutaSK(a, K).x, basRutaSK(a, K).z); for (let t = a; t < b; t += .02) { const p = basRutaSK(t, K); if (dentro(p.x, p.z) !== d0) return t; } return b; };
  const T = { bOn: cruce(brusca, S.brusca - .5, S.brusca + 2.8), bOff: cruce(brusca, S.malmira + 1.4, S.malmira + 3.7), pOn: cruce(pliego, S.malmira + .7, S.cofre + .4), pOff: cruce(pliego, S.companeroE + .1, S.companeroE + 3.5),
    sOn: cruce(ski, S.sube + .1, S.aguja + 1.1), lOn: cruce(leng, S.decide, S.etiqueta) };
  return BAS_SK._ = { brusca, pliego, ski, leng, T }; }
/* la aguja: una pesada corriente para la cabra y otra (casi nada) para el cofre; con SKI duda y salta en SKBAS.campana (la campana, 0,12 s después) */
function basAgujaSK(t) { const S = SKBAS, T = basBasSK().T;
  if (t < T.bOn) return 0; if (t < T.bOff) return negPesaSK(t, T.bOn + .25, .21, 0) + .03 * Math.sin((t - T.bOn) * 9.5) * basTSK(t, T.bOn + .3, T.bOn + .8) * (1 - sm(basTSK(t, S.brusca + 2.6, S.brusca + 3.5))) + (t > T.pOn ? .05 * basTSK(t, T.pOn, T.pOn + .3) : 0); if (t < T.bOff + 1.6) return negPesaSK(t, T.bOff, t > T.pOn ? .06 : 0, .21 + (t > T.pOn ? .05 : 0));
  if (t < T.pOn) return 0; if (t < T.pOff) return .06 + Math.sin(t * 2.1) * .003; if (t < T.sOn) return negPesaSK(t, T.pOff, 0, .06);
  if (t < S.aguja) return negPesaSK(t, T.sOn + .2, .04, 0); return negAgujaSK(t, S.aguja, { de: .04, dur: S.campana - S.aguja + .3 }); }
function basPesoSK(t) { const T = basBasSK().T; return .45 * basTSK(t, T.bOn, T.bOn + .35) * (1 - basTSK(t, T.bOff - .2, T.bOff + .2)) + .15 * basTSK(t, T.pOn, T.pOn + .3) * (1 - basTSK(t, T.pOff - .2, T.pOff + .2)) + .7 * basTSK(t, T.sOn, T.sOn + .4) + .3 * basTSK(t, T.lOn, T.lOn + .3); }
/* el alto del suelo con el escalón del plato suavizado (para subir y bajar andando) */
function basPisoSK(D, x, z) { const B = BAS_SK, d = B.PL[2] - Math.hypot(x - B.PL[0], z - B.PL[1]); return D.altoSK(B.PL[0], B.PL[1]) * sm(clamp((d + 9) / 18)); }

function sceneBasculaSK(t) { const S = SKBAS, B = BAS_SK, Z = basBasSK(), T = Z.T;
  const K = [[S.A, 'gen', 1], [S.brusca - .45, 'sube1', 1.04], [S.brusca + 1.13, 'esfera', 1.03], [S.cabra, 'dos', 1.04], [S.malmira, 'brusca', 1.08], [S.pliego, 'sube2', 1.04], [S.cofre, 'dosP', 1.03],
    [S.colegiado, 'pliego', 1.04], [S.donde, 'leng', 1.05], [S.autonomo, 'pliego2', 1.07], [S.companero, 'dosP2', 1.05], [S.sube, 'sube3', 1.05], [S.aguja, 'esfera2', 1.05], [S.aguja + 1.3, 'skiArriba', 1.05],
    [S.campana - .5, 'esfera3', 1.02], [S.campana + .95, 'genRojo', 1.03], [S.giran, 'cola', 1.03], [S.giran + 1.3, 'todos', 1.04], [S.eter - .14, 'leng2', 1.04], [S.ochocientos, 'skiG', 1.06], [S.contrastada, 'leng3', 1.03],
    [S.contrastada + 1.0, 'placa', 1.04], [S.corrijo, 'skiG2', 1.05], [S.llevaros, 'dosS', 1.03], [S.tasacion, 'escribe', 1.05], [S.tasacion + 2.4, 'insTas', 1.02], [S.varadero, 'pliegoV', 1.06], [S.pobre, 'skiP', 1.05],
    [S.licencia, 'lengL', 1.06], [S.persona, 'skiPer', 1.04], [S.decide, 'ronda', 1.03], [S.etiqueta, 'capucha', 1.04], [S.etiqueta + 1.0, 'insEti', 1.02], [S.fedevida + .25, 'dosF', 1.05], [S.nombre, 'lengN', 1.03],
    [S.ski, 'skiN', 1.03], [S.skiE + .04, 'insFe', 1.02], [S.calla, 'insFe2', 1], [S.calla + 1.1, 'skiCalla', 1.07], [S.sinnombre, 'lengS', 1.04], [S.anotado, 'mascara', 1.06], [S.niseteocurra, 'skiNi', 1.03],
    [S.casilla, 'pliegoC', 1.04], [S.buscaotra, 'skiB', 1.04], [S.buscaotraE + .15, 'final', 1]];
  const P = basPlanoSK(t, K), n = P.n, yP = 30, yS = 119 + yP;
  const C = { gen: [[0, 1150, .6, -600, -40, -1250, -300], [20, 880, 1.15, -220, 120, -560, -200]], sube1: [[-25, 800, 4.2, -40, 170, 420, -50], [35, 815, 4.2, -40, 170, 420, -50]], esfera: [0, 1720, .9, -1010, 0, 300, -800], dos: [140, 852, 2.5, 0, 395, 155, -130],
    brusca: [110, 850, 5.5, -55 - yP, 10, 470, -65 - yP], sube2: [30, 822, 4.4, -25 - yP, 170, 400, -45 - yP], dosP: [225, 852, 2.9, 0, 390, 200, -105], pliego: [60, 840, 7, -30 - yP, 30, 520, -50 - yP], leng: [400, 862, 5, -85, 0, 690, -100],
    pliego2: [60, 840, 8.5, -30 - yP, 20, 560, -45 - yP], dosP2: [264, 852, 2.6, 0, 395, 155, -130], sube3: [[-100, 800, 3.3, -62, 170, 420, -72], [-88, 812, 3.4, -62, 170, 420, -72]], esfera2: [0, 1720, .9, -1010, 0, 300, -800], skiArriba: [60, 850, 1.7, -30, 440, 230, -40],
    esfera3: [0, 1720, .95, -1010, 0, 300, -800], genRojo: [0, 1150, .62, -560, -40, -1250, -300], cola: [-780, 860, 2.6, -40, 100, 330, -90], todos: [-100, 850, 1.5, -100, 250, -150, -160], leng2: [400, 862, 4.2, -80, 30, 700, -100],
    skiG: [66, 850, 6, -yS, -30, 500, -yS], leng3: [395, 862, 5, -85, 0, 690, -100], placa: [0, 1720, 1.6, -700, 0, 520, -700], skiG2: [66, 850, 7.5, -yS, -20, 540, -yS], dosS: [215, 855, 2.6, 0, 395, 155, -130],
    escribe: [388, 862, 4.2, -75, 40, 700, -95], insTas: [388, 862, 4.2, -75, 40, 700, -95], pliegoV: [170, 850, 3.4, -199, -492, 330, -40], skiP: [66, 850, 6, -yS, -30, 500, -yS], lengL: [388, 862, 5.5, -85, 0, 690, -95],
    skiPer: [-70, 840, 2, -100, 230, 60, -150], ronda: [150, 880, 2.2, 0, 400, 80, -180], capucha: [0, 850, 5, -120 - yP, 0, 480, -120 - yP], insEti: [0, 850, 5, -120 - yP, 0, 480, -120 - yP], dosF: [-5, 850, 4.4, -105 - yP, 50, 420, -115 - yP],
    lengN: [-35, 850, 5, -90 - yP, -10, 470, -100 - yP], skiN: [55, 850, 6, -yS, -30, 500, -yS], insFe: [-5, 850, 4.4, -105 - yP, 50, 420, -115 - yP], insFe2: [-5, 850, 4.4, -105 - yP, 50, 420, -115 - yP], skiCalla: [74, 850, 9.5, -yS - 3, -10, 560, -yS - 3],
    lengS: [-35, 850, 5, -90 - yP, -10, 470, -100 - yP], mascara: [53, 850, 11, -yS, 0, 620, -yS], skiNi: [106, 850, 7, -yS, -20, 540, -yS], pliegoC: [105, 800, 3.4, -70, 130, 330, -110], skiB: [104, 850, 7.2, -yS - 2, -25, 520, -yS - 2],
    final: [[20, 880, 1.15, -220, 120, -560, -200], [0, 1150, .6, -600, -40, -1250, -300]] };
  camSet(basCamSK(t, P, C));
  const cerca = !['gen', 'genRojo', 'final', 'cola', 'todos', 'esfera', 'esfera2', 'esfera3', 'placa', 'skiArriba'].includes(n), ancho = n === 'gen' || n === 'genRojo' || n === 'final' || n === 'todos';
  const adv = sm(basTSK(t, S.brusca + 2.8, S.brusca + 3.7)) + sm(basTSK(t, S.pliego + 5.2, S.pliego + 6.1)), avanza = (t > S.brusca + 2.8 && t < S.brusca + 3.7) || (t > S.pliego + 5.2 && t < S.pliego + 6.1);
  const barato = ['mascara', 'skiCalla', 'skiG2', 'skiNi', 'insTas', 'insEti', 'insFe', 'insFe2'].includes(n);   /* primerísimos planos e insertos: sin cáusticas ni rayos (no se ven y cuestan) */
  const corto = ['sube1', 'brusca', 'sube2', 'pliego', 'leng', 'pliego2', 'sube3', 'leng2', 'skiG', 'leng3', 'escribe', 'skiP', 'lengL', 'capucha', 'dosF', 'lengN', 'skiN', 'lengS', 'skiB'].includes(n);   /* planos cortos: sin rayos (apenas se ven) */
  const opt = { aguja: basAgujaSK(t), tiembla: t >= S.aguja && t < S.campana ? basTSK(t, S.aguja + .8, S.campana) : 0, alarma: S.campana + .12, alarmaFin: S.eter - .4, peso: basPesoSK(t),
    causticas: barato ? 0 : 1, agua: 0, rayos: barato || corto ? 0 : 1,
    items: (put_, tt, D) => {
      const O = (x, z, y) => { const q = { ...D.opcSK(x, z) }; if (y !== undefined) q.y = y; return q; };
      /* ---- don Lenguado ---- */
      { const r = basRutaSK(t, Z.leng), hab = basHablaSK('lenguado', t), q = O(r.x, r.z, basPisoSK(D, r.x, r.z)); let anim = 'reposo', dir = t < S.etiqueta - .12 ? -1 : 1;
        if (r.mueve) { anim = 'andar'; dir = -1; q.t0 = r.t0; q.lento = .87; }
        else if (t >= S.etiqueta && t < S.etiqueta + 1.0) { anim = 'cuelga'; q.t0 = S.etiqueta; }
        else if (t >= S.fedevida + .1 && t < S.sinnombreE + .4 && n !== 'skiCalla') { anim = 'reojo'; q.hoja = 'fedevida'; q.t0 = S.fedevida + .1; }
        else if (t >= S.tasacion + .3 && t < S.tasacion + 1.9) { anim = 'escribe'; q.t0 = S.tasacion + .3; }
        else if (t >= S.tasacion + 1.9 && t < S.varadero + .3) { anim = 'gira'; q.t0 = S.tasacion + 1.9; }
        else if (hab) anim = 'hablar';
        else if (t >= S.varadero + .3 && t < S.licencia) { anim = 'reojo'; q.hoja = 'tasacion'; q.t0 = S.varadero + .3; }
        else if ((t >= T.bOn + .4 && t < S.cabra) || (t >= T.pOn + .3 && t < S.cofre) || (t >= T.sOn + .3 && t < S.campana)) { anim = 'pesa'; q.t0 = t < S.cabra ? T.bOn + .4 : t < S.cofre ? T.pOn + .3 : T.sOn + .3; }
        if (t >= S.campana && t < S.eter) q.expr = t < S.campana + .5 ? 'arriba' : 'sorpresa';
        if (t >= S.companero && t < S.sube) q.expr = 'respeto';
        basMonSK(put_, t, 'lenguado', r.x, r.z, { ...q, anim, dir }); }
      /* ---- Brusca ---- */
      { const r = basRutaSK(t, Z.brusca), q = O(r.x, r.z, basPisoSK(D, r.x, r.z)); let anim = 'masticar', dir = t >= S.campana + .3 && t < S.eter ? -1 : 1;
        if (r.mueve) { anim = 'andar'; dir = r.dir || 1; q.t0 = r.t0; q.lento = t < S.cabra + 1 ? .62 : .7; } else if (t >= S.malmira - .15 && t < S.malmira + 1.4) anim = 'ofendida'; else if (t >= S.cabra && t < S.malmira) anim = 'mirar';
        else if (t >= S.campana && t < S.eter + 1) anim = 'mirar';
        basMonSK(put_, t, 'brusca', r.x, r.z, { ...q, anim, dir }); }
      /* ---- Pliego ---- */
      { const r = basRutaSK(t, Z.pliego), hab = basHablaSK('pliego', t), q = O(r.x, r.z, basPisoSK(D, r.x, r.z)); let anim = 'reposo', dir = t < S.companeroE + 3.5 ? 1 : -1;
        if (r.mueve) { anim = 'andar'; dir = r.dir || 1; q.t0 = r.t0; if (t > S.cabraE - .3) q.lento = t < S.cofre + 1 ? .6 : .8; } else if (hab) anim = 'hablar'; else if (t >= S.autonomoE && t < S.companero) anim = 'cerrado';
        else if (t >= S.companero + .5 && t < S.companeroE + .1) anim = 'emocionado'; else if ((t >= S.campana && t < S.eter) || (t >= S.tasacion + 2.4 && t < S.varadero)) anim = 'asustado';
        basMonSK(put_, t, 'pliego', r.x, r.z, { ...q, anim, dir }); }
      /* ---- SKI ---- */
      { const r = basRutaSK(t, Z.ski), q = O(r.x, r.z, basPisoSK(D, r.x, r.z)); let anim = 'reposo', dir = 1;
        if (r.mueve) { anim = 'andarAgua'; q.t0 = r.t0; if (t > S.sube - .7) q.lento = .61; }
        if (t >= S.fedevida - .4 && t < S.niseteocurra) dir = -1;   /* mira al funcionario; para el aparte con la máscara le da la espalda */
        if (t >= S.campana + .1 && t < S.eter) q.expr = 'alarma';
        if (t >= S.calla && t < S.sinnombre) q.expr = t < S.calla + 1.5 ? 'neutro' : 'triste';
        if (t >= S.buscaotraE + .1) q.expr = 'triste';
        basSkiSK(put_, t, r.x, r.z, { ...q, anim, dir }); }
      /* ---- la cola (avanza un sitio cada vez que uno sube al plato), la galería y los mirones ---- */
      { const tg = S.giran, lu = (x, z) => D.opcSK(x, z).luz, ant = t < tg, vuelve = t >= S.fedevida + 1.2, dx = 120 * adv;
        rep4ColaSK(put_, t, -440 + dx, 735, -1100 + dx, 700, 7, { anim: avanza ? 'andar' : ant ? 'cola' : 'aparta', t0: tg + .05, semilla: 11, alga: 4, luz: lu(-780, 700) });
        rep4ColaSK(put_, t, -1080, 860, -480, 860, 7, { anim: ant ? 'cola' : vuelve ? 'vuelve' : 'gira', t0: vuelve ? S.fedevida + 1.2 : tg, ola: vuelve ? .12 : 0, dir: -1, semilla: 23, luz: lu(-780, 860) });
        if (!cerca || n === 'skiPer') { const G = D.galeria || NEG_ADUANA_SK.GALERIA, M = D.mirones || NEG_ADUANA_SK.MIRONES;
          G.forEach((g, i) => rep4SerSK(put_, t, i % 5 === 2 ? 'miron' + (1 + (i & 1)) : 'pez' + (1 + (i * 3) % 8), g[0], g[2], { anim: ant ? 'reposo' : 'gira', t0: ant ? -i * .7 : tg, dir: g[0] < 0 ? -1 : 1, y: g[1], pos: false, habla: false, sombra: false, luz: .8 }));
          M.forEach((m, i) => rep4SerSK(put_, t, i % 2 ? 'miron1' : 'pez' + (2 + i * 2), m[0], m[1], { ...O(m[0], m[1]), anim: ant ? 'cola' : 'gira', t0: ant ? -i * 1.3 : tg, dir: 1, pos: false, habla: false })); } }
    } };
  aduanaSK(put, t, opt);
  /* ---- los bocadillos: arriba en los planos de conjunto (nadie tapado), abajo en los primeros planos y los insertos ---- */
  basBocSK(t, K, ['dos', 'dosP', 'dosP2', 'dosS', 'ronda', 'todos', 'skiPer', 'pliegoC', 'sube1', 'sube2', 'sube3', 'gen', 'final'], ['ski', 'lenguado', 'pliego', 'grimr', 'brusca']);
  /* ---- los insertos ---- */
  if (n === 'insTas') basInsertoSK('tasacion', {}, { y: .385, esc: 3, a: basTSK(t, P.a, P.a + .1) });
  if (n === 'insEti') { const a = t - P.a; basInsertoSK('etiqueta', { lote: 31 }, { y: .4, esc: 5, a: basTSK(t, P.a, P.a + .1), rot: .09 * Math.exp(-a * 1.6) * Math.cos(a * 6.5) }); }
  if (n === 'insFe' || n === 'insFe2') { const nt = t < S.skiE + .08 ? 0 : Math.min(3, 1 + Math.floor((t - S.skiE - .08) / .11)), o = { y: n === 'insFe' ? .385 : .5, esc: n === 'insFe' ? 3 : 4, velo: n === 'insFe' ? .55 : .74 };
    basInsertoSK('fedevida', { nombre: 'SKI'.slice(0, nt), anterior: '' }, { ...o, a: basTSK(t, S.skiE + .04, S.skiE + .12) });
    const enAnt = t >= S.anterior + .25; if (Math.floor((t - S.skiE) * 2.6) % 2 === 0 || (t - S.skiE) < .5) basInsPxSK('fedevida', o, enAnt ? 13 : 13 + nt * 6, enAnt ? 81 : 50, 4, 7, enAnt ? '#cc3438' : '#2a2e54'); }
  /* ---- entrada y salida ---- */
  if (t < S.sala + .5) fadeTo('#000', 1 - basTSK(t, S.A, S.sala + .5));
  if (t > S.END - .7) fadeTo('#000', basTSK(t, S.END - .7, S.END - .1));
}

/* =====================================================================
   LA RECOLECTORA: por dónde va (función de t). Entra por la puerta del fondo, baja por la izquierda de la estantería hasta ponerse delante,
   a la izquierda de SKI; lo examina dándole la vuelta por detrás (se la ve a través de las baldas), sale por la derecha y se planta delante;
   se inclina, y se va por detrás hasta la puerta. Los giros (mira a un lado u otro) caen en cortes.
   ===================================================================== */
const BAS_REC_SK = { _: null };
function basRecRutaSK() { if (BAS_REC_SK._) return BAS_REC_SK._; const R = SKREC;
  return BAS_REC_SK._ = [[R.sombra, -560, 2880], [R.entra, -550, 2060], [R.entra + 1.5, -600, 1700], [R.entra + 2.2, -600, 1540], [R.entra + 3, -600, 1060], [R.entra + 3.4, -520, 965], [R.chistera + .65, -270, 930],
    [R.examina, -270, 930], [R.examina + 1.94, -700, 950], [R.examina + 3.34, -700, 1240], [R.examina + 5.04, -300, 1240], [R.merma + .04, 100, 1240], [R.merma + 2.64, 700, 1240], [R.merma + 3.94, 700, 950], [R.ofenda + .04, 430, 940],
    [R.inclina, 430, 940], [R.inclina + 1.2, 338, 935], [R.intranquila - .2, 338, 935], [R.intranquila + 1.7, 700, 950], [R.intranquila + 3.1, 700, 1240], [R.peligro + .6, 700, 1240], [R.seva, -50, 1650], [R.seva + 2.15, -600, 2000], [R.END, -590, 2550]]; }
/* la posición, redondeando esquinas y arrancadas (media de tres instantes) */
function basRecPosSK(t) { const K = basRecRutaSK(), a = basRutaSK(t - .28, K), b = basRutaSK(t, K), c = basRutaSK(t + .28, K); return { x: (a.x + b.x + c.x) / 3, z: (a.z + b.z + c.z) / 3, mueve: a.mueve || b.mueve || c.mueve }; }
function basRecDirSK(t) { const R = SKREC; return t < R.examina ? 1 : t < R.oncemil ? -1 : t < R.ofenda ? 1 : t < R.intranquila ? -1 : t < R.peligro + .9 ? 1 : -1; }

function sceneRecolectoraSK(t) { const R = SKREC, SX = 0, SY = 125, SZ = 1000;
  const K = [[R.A, 'gen', 1], [R.balda, 'balda', 1.06], [R.sombra, 'puerta0', 1.04], [R.sombra + 1.9, 'sombraG', 1.04], [R.entra, 'puerta', 1.05], [R.entra + 2.2, 'skiMira', 1.05], [R.entra + 3, 'genEntra', 1.03], [R.buenosdias, 'dosA', 1.04],
    [R.usted, 'skiA', 1.04], [R.tarjeta, 'dosA2', 1.03], [R.tarjeta + 1.0, 'insTar', 1.02], [R.salta + .9, 'skiA2', 1.04], [R.viajo, 'ellaA', 1.05], [R.examina, 'vuelta', 1.03], [R.oncemil, 'traves', 1.05],
    [R.oncemil + 3.64, 'traves2', 1.05], [R.oncemil + 5.5, 'traves3', 1.04], [R.demi, 'skiC', 1.04], [R.merma, 'traves4', 1.03], [R.lodemas, 'skiC2', 1.04], [R.ofenda, 'dosB', 1.04], [R.tarro, 'tarro', 1.04],
    [R.tarro + 2.2, 'insTarro', 1.02], [R.aprox + .9, 'skiD', 1.04], [R.esperar, 'ellaB', 1.05], [R.esperar + 3.35, 'dosB2', 1.04], [R.inclina, 'inclina', 1.06], [R.tranquila, 'mascaraR', 1.05], [R.hombre, 'hombre', 1.04], [R.silencio, 'mascaraS', 1.08],
    [R.intranquila, 'skiE1', 1.04], [R.peligro, 'mascara2', 1.05], [R.respuesta, 'skiE2', 1.03], [R.criterio, 'skiE3', 1.05], [R.seva, 'puertaF', 1.03]];
  const P = basPlanoSK(t, K), n = P.n, yC = SY + 66;
  const C = { gen: [[-220, 1040, .8, -300, 0, -620, -240], [-60, 1040, 1, -270, 20, -380, -220]], balda: [0, 1000, 3.2, -190, 0, 560, -185], sombraG: [-230, 1040, 1, -280, 10, -380, -220], puerta0: [-590, 2000, 1.15, -270, 20, 200, -190], puerta: [[-590, 2000, 1.2, -265, 25, 260, -180], [-570, 2000, 1.5, -235, 60, 520, -140]],
    skiMira: [-10, 1000, 6, -yC, -30, 640, -yC], genEntra: [[-260, 1040, .95, -260, 30, -380, -230], [-200, 1000, 1.25, -210, 40, -150, -200]], dosA: [-225, 950, 2.3, -175, -10, 250, -170], skiA: [-10, 1000, 6, -yC, -30, 640, -yC],
    dosA2: [-110, 960, 3.3, -170, 0, 380, -170], insTar: [-110, 960, 3.3, -170, 0, 380, -170], skiA2: [-10, 1000, 6, -yC, -30, 640, -yC], ellaA: [-180, 930, 3.3, -245, 0, 440, -230], vuelta: [-200, 1040, .95, -260, 30, -420, -330],
    traves: [-40, 1000, 2.4, -205, 0, 480, -195], traves2: [20, 1000, 4.2, -yC - 6, 0, 600, -yC - 6], traves3: [0, 1000, 2.2, -210, 0, 440, -200], skiC: [10, 1000, 6, -yC, -30, 640, -yC], traves4: [[90, 1040, 1.7, -225, 0, 280, -205], [330, 1040, 1.45, -225, 0, 150, -205]],
    skiC2: [10, 1000, 6, -yC, -30, 640, -yC], dosB: [300, 960, 1.9, -175, -10, 150, -175], tarro: [220, 950, 2.5, -125, 40, 280, -140], insTarro: [220, 950, 2.5, -125, 40, 280, -140], skiD: [10, 1000, 6, -yC, -30, 640, -yC],
    ellaB: [320, 940, 3.3, -245, 0, 450, -230], dosB2: [215, 960, 2.3, -150, 10, 260, -160], inclina: [[215, 960, 2.3, -170, 0, 260, -170], [130, 970, 3.2, -185, 0, 400, -185]], mascaraR: [40, 990, 5.2, -yC - 6, -10, 600, -yC - 6], hombre: [130, 970, 3.2, -185, 0, 400, -185],
    mascaraS: [7, 1000, 10, -yC - 1, 0, 700, -yC - 1], skiE1: [10, 1000, 5.2, -yC, -30, 620, -yC], mascara2: [7, 1000, 10, -yC - 1, 0, 700, -yC - 1], skiE2: [10, 1000, 6, -yC, -30, 640, -yC], skiE3: [-40, 1010, 2.6, -200, 10, 480, -195],
    puertaF: [-590, 2000, 2, -215, 40, 600, -170] };
  camSet(basCamSK(t, P, C));
  /* ---- ella ---- */
  const p = basRecPosSK(t), dir = basRecDirSK(t), fuera = p.z > 2003, sale = t > R.seva;
  const kSil = sale ? 0 : 1 - basTSK(t, R.entra - .05, R.entra + .55);
  const so = sale ? 0 : t < R.entra ? .28 * sm(basTSK(t, R.sombra, R.sombra + 1.9)) + .52 * sm(basTSK(t, R.sombra + 1.9, R.entra - .2)) : .8 * (1 - sm(basTSK(t, R.entra + .1, R.entra + 2.2)));
  
  const opt = { sombra: t < R.sombra ? 0 : so, causticas: 1, agua: 1, rayos: 1,
    items: (put_, tt, D) => {
      /* SKI en su balda */
      { const hx = p.x + dir * 110; let sd = t < R.sombra + 2.4 ? 1 : t < R.entra + 5 ? -1 : hx < SX ? -1 : 1; if (t >= R.ofenda && t < R.seva - 2.6) sd = 1; if (t >= R.intranquila + 2.6 && t < R.criterio) sd = 1;
        const q = { ...D.opcSK(SX, SZ), y: SY, anim: 'sentadoBalda', dir: sd };
        if (t >= R.sombra + 2.4 && t < R.buenosdias) q.expr = 'alarma'; if (t >= R.hombre - .1 && t < R.nousted + .3) q.expr = 'alarma'; if (t >= R.silencio && t < R.intranquila) q.expr = 'neutro'; if (n === 'mascara2') q.expr = 'neutro'; if (t >= R.criterioE + .3) q.expr = 'triste';
        if (t >= R.oncemil && t < R.demi) q.expr = Math.floor(t * 1.4) % 3 ? 'alarma' : 'neutro';
        basSkiSK(put_, t, SX, SZ, q); }
      /* el rastro: lo de los últimos segundos (se va secando) */
      { const pts = [], cor = []; for (let u = Math.max(R.entra - 1.2, t - 15); u < t - .15; u += .5) { const q = basRecPosSK(u), L = (q.z > 2003 ? cor : pts), l = L[L.length - 1]; if (!l || Math.hypot(l[0] - q.x, l[1] - q.z) > 30) L.push([q.x, q.z]); }
        (fuera ? cor : pts).push([p.x, p.z]);
        if (pts.length > 1) recRastroSK(put_, t, pts, { ancho: 150, a: .8, zs: 1999 }); if (cor.length > 1 && (n === 'puerta' || n === 'puerta0' || n === 'puertaF')) recRastroSK(put_, t, cor, { ancho: 150, a: .6, zs: 2002.45 }); }
      /* la cola del pasillo: se aparta sola (a las paredes) antes de que ella llegue a la puerta */
      if (n === 'puertaF') for (let k = 0; k < 5; k++) { const ta = R.seva + .55 + k * .1, u = sm(basTSK(t, ta, ta + .4)), zf = 2070 + k * 80, lado = k % 2 ? 1 : -1, x0 = -630 + k * 42, x = lerp(x0, lado > 0 ? -415 - k * 6 : -648 + k * 8, u);
        rep4SerSK(put_, t, 'pez' + (1 + (k * 3 + 2) % 8), x, zf, { anim: t < ta ? 'cola' : t < ta + .5 ? 'andar' : 'aparta', t0: t < ta ? -k * 1.7 : ta + .5, dir: t < ta ? -1 : -lado, luz: .8, sombra: false, pos: false, habla: false, n: String(31 + k), zs: 2002.1 + .3 * clamp((zf - 2000) / 600) }); }
      /* ella: silueta en el pasillo (contra la luz de fuera) y, al cruzar la puerta, ella */
      { const hab = basHablaSK('recolectora', t); let anim = p.mueve ? 'desliza' : 'reposo', u, hacia, tarro, mira = [dir * (SX - p.x) > 0 ? 1 : -1, -.3];
        if (t >= R.chistera + .93 && t < R.buenosdias + 3.5) { anim = 'chistera'; u = t < R.buenosdias + 2.4 ? .5 * sm(basTSK(t, R.chistera + .95, R.chistera + 1.6)) : .5 + .5 * sm(basTSK(t, R.buenosdias + 2.4, R.buenosdias + 3.4)); }
        else if (t >= R.tarjeta && t < R.viajo + 1) { anim = 'tarjeta'; u = sm(basTSK(t, R.tarjeta, R.tarjeta + 1)) * (1 - sm(basTSK(t, R.viajo + .1, R.viajo + 1))); hacia = [225, 152]; }
        else if (t >= R.oncemil && t < R.merma && p.x < -90) { anim = 'examina'; u = sm(basTSK(t, R.oncemil, R.oncemil + .8)); hacia = [Math.max(110, Math.min(300, SX - p.x)), 160]; }
        else if (t >= R.tarro && t < R.inclina + .3) { anim = 'tarro'; u = sm(basTSK(t, R.tarro, R.tarro + .4)); }
        else if (t >= R.inclina + .3 && t < R.silencio + .05) { anim = 'inclina'; u = sm(basTSK(t, R.inclina + .4, R.inclina + 2)) * (1 - sm(basTSK(t, R.noustedE - .15, R.silencio))); hacia = [p.x - SX - 66, SY + 74]; }
        if (t >= R.tarro && t < R.inclina + .3) tarro = sm(basTSK(t, R.tarro + .4, R.tarro + 2)) * (1 - sm(basTSK(t, R.esperarE - .9, R.inclina + .25)));
        const q = { anim, dir, mira, habla: hab }; if (u !== undefined) q.u = u; if (hacia) q.hacia = hacia; if (tarro !== undefined) { q.tarro = tarro; q.kg = '4,9 kg'; }
        if (kSil > .02) { /* la sombra en la puerta: crece hasta llenarla (teatro de sombras contra la luz del pasillo) y, al salir, se aleja */
          const ks = sale ? 1 : lerp(.5, 1.7, sm(basTSK(t, R.sombra, R.entra - .1))), xs = sale ? p.x : lerp(Math.min(-590 + 70 * ks, -385 - 185 * ks), p.x, basTSK(t, R.entra - .05, R.entra + .55)), zs_ = sale ? p.z : lerp(2012, p.z, basTSK(t, R.entra - .05, R.entra + .3));
          for (let j = 0; j < 2; j++) recSombraSK(put_, t, xs, zs_, { anim: 'desliza', dir, k: sale ? 1 : lerp(ks, 1, basTSK(t, R.entra - .05, R.entra + .55)), a: .96 * kSil, col: [3, 8, 16], zs: fuera ? (sale ? 2002.1 + .3 * clamp((p.z - 2000) / 600) : 2002.2) : p.z }); }
        if (kSil < .98) recolectoraSK(put_, t, p.x, fuera && !sale ? 2001 : p.z, { ...q, a: 1 - kSil, zs: fuera ? (sale ? 2002.1 + .3 * clamp((p.z - 2000) / 600) : 2002.1) : undefined }); else { const h = recolectoraSK(() => { }, t, p.x, p.z, { ...q, pos: false }); }
      }
    } };
  depositoSK(put, t, opt);
  /* ---- bocadillos: abajo siempre (ella es alta y SKI está en su balda), salvo en los generales ---- */
  basBocSK(t, K, ['genEntra', 'vuelta', 'skiE3', 'mascaraR'], ['ski', 'recolectora', 'grimr']);
  /* ---- insertos: la tarjeta y la etiqueta del tarro ---- */
  if (n === 'insTar') { const a = basTSK(t, P.a, P.a + .1), b = t - P.a; basVeloSK(.6 * a); recTarjetaSK(null, t, 0, 0, 0, { pantalla: [W * .5, H * .37, W * .56], rot: -.03 + .05 * Math.exp(-b * 2) * Math.cos(b * 5), a, moja: .5 + .5 * Math.sin(t * 1.3) }); }
  if (n === 'insTarro') { const a = basTSK(t, P.a, P.a + .1); basVeloSK(.62 * a); recTarroSK(null, t, 0, 0, { pantalla: [Math.round(W * .5), Math.round(H * .8), Math.max(6, Math.round(12 * H / 720))], kg: '4,9 kg', a }); }
  /* ---- entrada y salida ---- */
  if (t < R.deposito + .6) fadeTo('#000', 1 - basTSK(t, R.A, R.deposito + .6));
  if (t > R.END - .8) fadeTo('#000', basTSK(t, R.END - .8, R.END - .1));
}

function basTiemposSK() { const S = SKBAS, R = SKREC, T = basBasSK().T;
  return { SKBAS: { brusca: T.bOn + .25, pliego: T.pOn + .2, sube: T.sOn + .2, aguja: [S.aguja + .05, S.aguja + 1.55, S.campana], campana: [S.campana + .12, S.eter - .4], giran: S.giran + .3, tasacion: [S.tasacion + .3, S.tasacion + 1.9, S.tasacion + 2.4],
      etiqueta: S.etiqueta + .65, pif: [S.calla + 1.4] },
    SKREC: { entra: [R.entra, R.chistera + .9], chistera: R.chistera + 1.1, tarjeta: R.tarjeta + 1, examina: [R.examina + .15, R.examina + 5.3], tarro: [R.tarro + .4, R.tarro + 2], inclina: R.inclina + .4, seva: [R.seva, R.END - .2] } }; }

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
/* un inserto de K1 centrado en (x, y) del cuadro, con un velo detrás; a: 0…1 (entra en dos cuadros para no cortar en seco) */
function basInsertoSK(que, opc, o = {}) { const a = o.a ?? 1; if (a <= .01) return; basVeloSK((o.velo ?? .55) * a); rep4InsertoPintaSK(que, { que: opc, x: o.x ?? .5, y: o.y ?? .4, esc: o.esc ?? 3, rot: o.rot || 0, a }); }
/* un rectángulo en píxeles del inserto (para el cursor): (px, py) en píxeles del papel, con el inserto centrado en (x, y) a escala esc */
function basInsPxSK(que, o, px, py, w, h, col) { const [iw, ih] = REP4_INS_MED_SK[que], e = Math.max(1, Math.round((o.esc ?? 3) * H / 720)), x0 = Math.round(W * (o.x ?? .5)) - Math.round(iw * e / 2), y0 = Math.round(H * (o.y ?? .4)) - Math.round(ih * e / 2);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(x0 + px * e, y0 + py * e, w * e, h * e); ctx.restore(); T0(); }

/* =====================================================================
   LA BÁSCULA: quién está dónde (todo sale de aquí, función de t)
   ===================================================================== */
const BAS_SK = { PL: [0, 1150, 376], W1: [-80, 764], W2: [-200, 760], W3: [-320, 756], WE: [-40, 768], WS: [60, 850], WB: [110, 850], WP: [60, 840], L0: [370, 862], L1: [-67, 850], RB: [250, 700], RP: [140, 740], _: null };
function basBasSK() { if (BAS_SK._) return BAS_SK._; const S = SKBAS, B = BAS_SK;
  const brusca = [[S.brusca - 2.7, ...B.W1], [S.brusca + 1.6, ...B.WB], [S.malmira + 1.4, ...B.WB], [S.malmira + 6.6, ...B.RB]];
  const pliego = [[S.brusca - 2.2, ...B.W2], [S.brusca + 1.7, ...B.W1], [S.cabraE - .2, ...B.W1], [S.cofre + .1, ...B.WP], [S.companeroE + .1, ...B.WP], [S.companeroE + 3.5, ...B.RP]];
  const ski = [[S.brusca - 2, ...B.W3], [S.brusca + 2.6, ...B.W2], [S.cabraE, ...B.W2], [S.cabraE + 4.6, ...B.W1], [S.cofre + .8, ...B.W1], [S.cofre + 2.4, ...B.WE], [S.sube - .35, ...B.WE], [S.aguja + .4, ...B.WS]];
  const leng = [[S.decide + .05, ...B.L0], [S.decide + .72, 220, 935], [S.decide + 1.45, 60, 960], [S.etiqueta - .12, ...B.L1]];
  const dentro = (x, z) => Math.hypot(x - B.PL[0], z - B.PL[1]) < B.PL[2];
  const cruce = (K, a, b) => { const d0 = dentro(basRutaSK(a, K).x, basRutaSK(a, K).z); for (let t = a; t < b; t += .02) { const p = basRutaSK(t, K); if (dentro(p.x, p.z) !== d0) return t; } return b; };
  const T = { bOn: cruce(brusca, S.brusca - 2.7, S.brusca + 1.6), bOff: cruce(brusca, S.malmira + 1.4, S.malmira + 6.6), pOn: cruce(pliego, S.cabraE - .2, S.cofre + .1), pOff: cruce(pliego, S.companeroE + .1, S.companeroE + 3.5),
    sOn: cruce(ski, S.sube - .35, S.aguja + .4), lOn: cruce(leng, S.decide, S.etiqueta) };
  return BAS_SK._ = { brusca, pliego, ski, leng, T }; }
/* la aguja: una pesada corriente para la cabra y otra (casi nada) para el cofre; con SKI duda y salta justo en la campana */
function basAgujaSK(t) { const S = SKBAS, T = basBasSK().T;
  if (t < T.bOn) return 0; if (t < T.bOff) return negPesaSK(t, T.bOn + .25, .21, 0) + (t > T.pOn ? .05 * basTSK(t, T.pOn, T.pOn + .3) : 0); if (t < T.bOff + 1.6) return negPesaSK(t, T.bOff, t > T.pOn ? .06 : 0, .21 + (t > T.pOn ? .05 : 0));
  if (t < T.pOn) return 0; if (t < T.pOff) return .06 + Math.sin(t * 2.1) * .003; if (t < T.sOn) return negPesaSK(t, T.pOff, 0, .06);
  if (t < S.aguja) return negPesaSK(t, T.sOn + .2, .04, 0); return negAgujaSK(t, S.aguja, { de: .04, dur: S.campana - S.aguja + .3 }); }
function basPesoSK(t) { const T = basBasSK().T; return .45 * basTSK(t, T.bOn, T.bOn + .35) * (1 - basTSK(t, T.bOff - .2, T.bOff + .2)) + .15 * basTSK(t, T.pOn, T.pOn + .3) * (1 - basTSK(t, T.pOff - .2, T.pOff + .2)) + .7 * basTSK(t, T.sOn, T.sOn + .4) + .3 * basTSK(t, T.lOn, T.lOn + .3); }
/* el alto del suelo con el escalón del plato suavizado (para subir y bajar andando) */
function basPisoSK(D, x, z) { const B = BAS_SK, d = B.PL[2] - Math.hypot(x - B.PL[0], z - B.PL[1]); return D.altoSK(B.PL[0], B.PL[1]) * sm(clamp((d + 9) / 18)); }

function sceneBasculaSK(t) { const S = SKBAS, B = BAS_SK, Z = basBasSK(), T = Z.T;
  const K = [[S.A, 'gen', 1], [S.brusca - .45, 'sube1', 1.04], [S.brusca + 1.13, 'esfera', 1.03], [S.cabra, 'dos', 1.04], [S.malmira, 'brusca', 1.08], [S.pliego, 'sube2', 1.04], [S.cofre, 'dosP', 1.03],
    [S.colegiado, 'pliego', 1.04], [S.donde, 'leng', 1.05], [S.autonomo, 'pliego2', 1.07], [S.companero, 'dosP2', 1.05], [S.sube, 'sube3', 1.05], [S.aguja, 'esfera2', 1.05], [S.aguja + 1.3, 'skiArriba', 1.05],
    [S.campana - .5, 'esfera3', 1.02], [S.campana + .95, 'genRojo', 1.03], [S.giran, 'cola', 1.03], [S.giran + 1.3, 'todos', 1.04], [S.eter, 'leng2', 1.04], [S.ochocientos, 'skiG', 1.06], [S.contrastada, 'leng3', 1.03],
    [S.contrastada + 1.0, 'placa', 1.04], [S.corrijo, 'skiG2', 1.05], [S.llevaros, 'dosS', 1.03], [S.tasacion, 'escribe', 1.05], [S.tasacion + 2.4, 'insTas', 1.02], [S.varadero, 'pliegoV', 1.06], [S.pobre, 'skiP', 1.05],
    [S.licencia, 'lengL', 1.06], [S.persona, 'skiPer', 1.04], [S.decide, 'ronda', 1.03], [S.etiqueta, 'capucha', 1.04], [S.etiqueta + 1.0, 'insEti', 1.02], [S.fedevida + .25, 'dosF', 1.05], [S.nombre, 'lengN', 1.03],
    [S.ski, 'skiN', 1.03], [S.skiE + .04, 'insFe', 1.02], [S.calla, 'insFe2', 1], [S.calla + 1.1, 'skiCalla', 1.07], [S.sinnombre, 'lengS', 1.04], [S.anotado, 'mascara', 1.06], [S.niseteocurra, 'skiNi', 1.03],
    [S.casilla, 'pliegoC', 1.04], [S.buscaotra, 'skiB', 1.04], [S.buscaotraE + .15, 'final', 1]];
  const P = basPlanoSK(t, K), n = P.n, yP = 30, yS = 119 + yP;
  const C = { gen: [[0, 1150, .6, -600, -40, -1250, -300], [20, 880, 1.15, -220, 120, -560, -200]], sube1: [90, 835, 4.2, -40, 170, 420, -50], esfera: [0, 1720, .9, -1010, 0, 300, -800], dos: [225, 852, 2.6, 0, 395, 155, -130],
    brusca: [110, 850, 5.5, -55 - yP, 10, 470, -65 - yP], sube2: [30, 822, 4.4, -25 - yP, 170, 400, -45 - yP], dosP: [225, 852, 2.9, 0, 390, 200, -105], pliego: [60, 840, 7, -30 - yP, 30, 520, -50 - yP], leng: [375, 862, 5, -85, 0, 420, -100],
    pliego2: [60, 840, 8.5, -30 - yP, 20, 560, -45 - yP], dosP2: [215, 852, 2.6, 0, 395, 155, -130], sube3: [20, 815, 3.4, -30, 230, 320, -45], esfera2: [0, 1720, .9, -1010, 0, 300, -800], skiArriba: [60, 850, 1.7, -30, 440, 230, -40],
    esfera3: [0, 1720, .95, -1010, 0, 300, -800], genRojo: [0, 1150, .62, -560, -40, -1250, -300], cola: [-780, 860, 2.6, -40, 150, 330, -90], todos: [-100, 850, 1.5, -100, 250, -150, -160], leng2: [375, 862, 4.2, -80, 30, 400, -100],
    skiG: [66, 850, 6, -yS, -30, 500, -yS], leng3: [375, 862, 5, -85, 0, 420, -100], placa: [0, 1720, 1.6, -700, 0, 520, -700], skiG2: [66, 850, 7.5, -yS, -20, 540, -yS], dosS: [215, 855, 2.6, 0, 395, 155, -130],
    escribe: [355, 862, 4.2, -75, 40, 420, -95], insTas: [355, 862, 4.2, -75, 40, 420, -95], pliegoV: [150, 740, 6.5, -30, 40, 420, -50], skiP: [66, 850, 6, -yS, -30, 500, -yS], lengL: [375, 862, 5.5, -85, 0, 440, -95],
    skiPer: [-60, 850, 2.2, -100, 300, 100, -150], ronda: [150, 880, 2.2, 0, 400, 80, -180], capucha: [0, 850, 5, -120 - yP, 0, 480, -120 - yP], insEti: [0, 850, 5, -120 - yP, 0, 480, -120 - yP], dosF: [-5, 850, 4.4, -105 - yP, 50, 420, -115 - yP],
    lengN: [-35, 850, 5, -90 - yP, -10, 470, -100 - yP], skiN: [55, 850, 6, -yS, -30, 500, -yS], insFe: [-5, 850, 4.4, -105 - yP, 50, 420, -115 - yP], insFe2: [-5, 850, 4.4, -105 - yP, 50, 420, -115 - yP], skiCalla: [56, 850, 8, -yS - 3, -10, 560, -yS - 3],
    lengS: [-35, 850, 5, -90 - yP, -10, 470, -100 - yP], mascara: [53, 850, 11, -yS, 0, 620, -yS], skiNi: [55, 850, 7, -yS, -20, 540, -yS], pliegoC: [105, 800, 3.4, -70, 130, 330, -110], skiB: [66, 850, 6, -yS, -30, 500, -yS],
    final: [[20, 880, 1.15, -220, 120, -560, -200], [0, 1150, .6, -600, -40, -1250, -300]] };
  camSet(basCamSK(t, P, C));
  const cerca = !['gen', 'genRojo', 'final', 'cola', 'todos', 'esfera', 'esfera2', 'esfera3', 'placa', 'skiArriba'].includes(n), ancho = n === 'gen' || n === 'genRojo' || n === 'final' || n === 'todos';
  const adv = sm(basTSK(t, S.brusca + 2.8, S.brusca + 3.7)) + sm(basTSK(t, S.cofre + 2.6, S.cofre + 3.5)), avanza = (t > S.brusca + 2.8 && t < S.brusca + 3.7) || (t > S.cofre + 2.6 && t < S.cofre + 3.5);
  const opt = { aguja: basAgujaSK(t), tiembla: t >= S.aguja && t < S.campana ? basTSK(t, S.aguja + .8, S.campana) : 0, alarma: S.campana, alarmaFin: S.eter - .4, peso: basPesoSK(t),
    causticas: 0, agua: 0, rayos: ancho ? 0 : 1, ...(globalThis.__basOpt || {}),
    items: (put_, tt, D) => {
      const O = (x, z, y) => { const q = { ...D.opcSK(x, z) }; if (y !== undefined) q.y = y; return q; };
      /* ---- don Lenguado ---- */
      { const r = basRutaSK(t, Z.leng), hab = basHablaSK('lenguado', t), q = O(r.x, r.z, basPisoSK(D, r.x, r.z)); let anim = 'reposo', dir = t < S.etiqueta - .12 ? -1 : 1;
        if (r.mueve) { anim = 'andar'; dir = -1; q.t0 = r.t0; q.lento = .87; }
        else if (t >= S.etiqueta && t < S.etiqueta + 1.0) { anim = 'cuelga'; q.t0 = S.etiqueta; }
        else if (t >= S.fedevida + .1 && t < S.sinnombreE + .4) { anim = 'reojo'; q.hoja = 'fedevida'; q.t0 = S.fedevida + .1; }
        else if (t >= S.tasacion + .3 && t < S.tasacion + 1.9) { anim = 'escribe'; q.t0 = S.tasacion + .3; }
        else if (t >= S.tasacion + 1.9 && t < S.varadero + .3) { anim = 'gira'; q.t0 = S.tasacion + 1.9; }
        else if (hab) anim = 'hablar';
        else if (t >= S.varadero + .3 && t < S.licencia) { anim = 'reojo'; q.hoja = 'tasacion'; q.t0 = S.varadero + .3; }
        else if ((t >= T.bOn + .4 && t < S.cabra) || (t >= T.pOn + .3 && t < S.cofre) || (t >= T.sOn + .3 && t < S.campana)) { anim = 'pesa'; q.t0 = t < S.cabra ? T.bOn + .4 : t < S.cofre ? T.pOn + .3 : T.sOn + .3; }
        if (t >= S.campana && t < S.eter) q.expr = t < S.campana + .5 ? 'arriba' : 'sorpresa';
        if (t >= S.companero && t < S.sube) q.expr = 'respeto';
        basMonSK(put_, t, 'lenguado', r.x, r.z, { ...q, anim, dir }); }
      /* ---- Brusca ---- */
      { const r = basRutaSK(t, Z.brusca), q = O(r.x, r.z, basPisoSK(D, r.x, r.z)); let anim = 'masticar', dir = t < S.malmira + 6.6 ? 1 : -1;
        if (r.mueve) { anim = 'andar'; dir = r.dir || 1; q.t0 = r.t0; if (t < S.cabra) q.lento = .8; } else if (t >= S.malmira - .15 && t < S.malmira + 1.4) anim = 'ofendida'; else if (t >= S.cabra && t < S.malmira) anim = 'mirar';
        else if (t >= S.campana && t < S.eter + 1) anim = 'mirar';
        basMonSK(put_, t, 'brusca', r.x, r.z, { ...q, anim, dir }); }
      /* ---- Pliego ---- */
      { const r = basRutaSK(t, Z.pliego), hab = basHablaSK('pliego', t), q = O(r.x, r.z, basPisoSK(D, r.x, r.z)); let anim = 'reposo', dir = t < S.companeroE + 3.5 ? 1 : -1;
        if (r.mueve) { anim = 'andar'; dir = r.dir || 1; q.t0 = r.t0; if (t > S.cabraE - .3) q.lento = .8; } else if (hab) anim = 'hablar'; else if (t >= S.autonomoE && t < S.companero) anim = 'cerrado';
        else if (t >= S.companero + .5 && t < S.companeroE + .1) anim = 'emocionado'; else if ((t >= S.campana && t < S.eter) || (t >= S.tasacion + 2.4 && t < S.varadero)) anim = 'asustado';
        basMonSK(put_, t, 'pliego', r.x, r.z, { ...q, anim, dir }); }
      /* ---- SKI ---- */
      { const r = basRutaSK(t, Z.ski), q = O(r.x, r.z, basPisoSK(D, r.x, r.z)); let anim = 'reposo', dir = 1;
        if (r.mueve) { anim = 'andarAgua'; q.t0 = r.t0; if (t > S.sube - .4) q.lento = .63; }
        if (t >= S.fedevida - .4 && t < S.casilla + .4) dir = -1;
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
  { const arriba = ['dos', 'dosP', 'dosP2', 'dosS', 'ronda', 'todos', 'skiPer', 'pliegoC', 'sube1', 'sube2', 'sube3', 'gen', 'final'].includes(n); for (const w of ['ski', 'lenguado', 'pliego', 'grimr', 'brusca']) POS[w] = arriba ? H : 0; }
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

function sceneRecolectoraSK(t) { fill('#06141c'); }

function basTiemposSK() { const S = SKBAS, R = SKREC, T = basBasSK().T;
  return { SKBAS: { brusca: T.bOn + .25, pliego: T.pOn + .2, sube: T.sOn + .2, aguja: [S.aguja + .1, S.aguja + 1.3, S.campana - .5], campana: [S.campana, S.eter - .4], giran: S.giran + .3, tasacion: [S.tasacion + .3, S.tasacion + 1.9, S.tasacion + 2.4],
      etiqueta: S.etiqueta + .65, pif: [S.calla + 1.4] }, SKREC: {} }; }

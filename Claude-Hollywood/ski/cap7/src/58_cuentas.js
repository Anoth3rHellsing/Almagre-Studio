/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · director D12 · 58_cuentas.js (prefijo cue / CUE_, sufijo SK)
   · sceneContabilidadSK(t)  SKCUE 499,47–606,83  contabilidad: el cuaderno, la paga, la disculpa, el casco, el recibo; ¡blup!: la Recolectora,
                                                  la escoria, Rescoldo, «¿Y usted no preguntó?», el tarro (7,1 → 9,4 kg)
   · sceneTarroSK(t)         SKTAR 606,83–664,38  el tarro de vuelta: la Compañía en los tarros, la etiqueta de Hvítmark, la última mirada, la
                                                  piedra que brilla, la mano que se escurre, el agujero y la anotación
   · cueTiemposSK()          los instantes finos para la música ({ SKCUE: {…}, SKTAR: {…} }, con las claves que lee 65_musica.js)
   · CUE_SITIOS_SK           la continuidad: dónde queda cada uno al acabar SKTAR y dónde está el agujero (para SKCAI, D13)
   DÓNDE: SKCUE entera en la PASARELA (psrPasarelaSK, E6; alba 1, lava 5, tramo roto), en la terraza (x 760…3000), con el marco al rojo donde lo dejó SKRUE (rueMarcoSK), a la izquierda de
   SKI y Brann; la Compañía, al otro lado del hueco (x < 360). La Recolectora llega con su caravana por el extremo de la terraza (x 3000) y
   se para con la caravana detrás (x 2100…2900). El único recorte es el de «Mira abajo»: la compuerta cerrada y la ciudad trabajando
   (fraHondaSK, E5). SKTAR, en la CORNISA (fraCornisaSK, E5; casi siempre la vista 'pared': la cámara sobre el vacío, mirando a la pared):
   la caravana aparcada, el tarro de Hvítmark TUMBADO en la piedra (la boca a ras de pie: así cabe pieTarro de K7) y el agujero que se abre
   bajo el pie negro. Coordenadas de SKTAR en la vista 'pared' (xB = −x, zB = −z del mapa de E5); CUE_SITIOS_SK las da en las dos.
   Cada escena tiene su ESTADO (dónde está cada uno en t: cueEstASK, cueEstTSK) y su LISTA DE PLANOS ([t0, 'plano', empuje]) con su cámara:
   el plano solo elige la cámara y los insertos; así lo que pasa entre dos cortes casa.
   ===================================================================== */
const cueTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const cueEnSK = (t, a, b) => t >= a && t < b;
function cuePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre [x, z, ps, yc, sy, cz, cy, tx] (o una función (t, P) que lo da); mk = psrCamSK | fraCamSK; empuje lento hasta el corte */
function cueCamSK(t, P, C, mk) { let e = C[P.n]; if (typeof e === 'function') e = e(t, P); const c = mk(e), k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, tx: (c.tx || 0) * k, ty: (c.ty || 0) * k }; }
const cueMezSK = (a, b, u) => a.map((v, i) => lerp(v, b[i] ?? v, u));
/* ¿habla ahora? (de la marca a su E) */
function cueHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + Math.max(.6, (d.txt || '').length / 14)) return true; return false; }
function cueVeloSK(a, col = '10,4,3') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* la luz horneada de la Compañía (K5: un drawImage por personaje) */
const cueCiaSK = (k = .45) => ({ alba: 1, fuego: k, sombraA: .45 });
/* el pulso de los martillos (de C7 si existe; si no, el de K6, que ya lo sigue) */
function cuePulsoSK(t) { return typeof tizPulsoSK === 'function' ? tizPulsoSK(t) : { fase: (t / .6) % 1, T: .6, n: Math.floor(t / .6), suena: true }; }
/* una onomatopeya pequeña en el mundo (el ¡blup!, el plop del casco) */
function cueOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return;
  const p = toPx(PJ(x, -(h + a * 18), z)), px = Math.max(2, Math.min(Math.round(H / 60), Math.round(PS(z) * U * 2 * (o.k ?? 1) * (1 + .5 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03); ctx.translate(Math.round(clamp(p[0], w * .6, W - w * .6)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, '#1a0c08'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#ffe6c8');
  ctx.restore(); T0(); }

/* =====================================================================
   BRANN SENTADO CON EL CUADERNO: K5 no trae cuadros sentados con el cuaderno abierto; se añaden aquí a su tabla (abierta: «se puede ampliar
   desde fuera»), con la misma cadera que 'sentado' (CIA_SENT_SK) y las mismas claves que 'abre', 'lee', 'paginas' y 'da'.
   ===================================================================== */
if (typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK.ciaBrann && typeof CIA_SENT_SK !== 'undefined') {
  const S = CIA_SENT_SK, A = { ...S, libro: 'abierto', bn: [-13, -52, 4, -50] };
  Object.assign(REP_ANIM_SK.ciaBrann, {
    cueSentAbre: [{ ...S, libro: 'cerrado', bn: [-10, -52, 2, -50] }, { ...S, libro: 'medio', bn: [-10, -52, 2, -51] }, { ...A, manoN: 'abierta', expr0: 'abajo' }, { ...A, expr0: 'abajo' }],
    cueSentLee: [{ ...A, expr0: 'abajo' }, { ...A, expr0: 'abajo', dy: -1 }, { ...A, expr0: 'parpadeo' }, { ...A, expr0: 'abajo', dy: -1 }],
    cueSentHabla: [{ ...A, expr0: 'serio', boca: 1 }, { ...A, expr0: 'serio', dy: -1 }, { ...A, expr0: 'serio' }, { ...A, expr0: 'serio', boca: 1, dy: -1 }],
    cueSentMira: [{ ...A, expr0: 'abajo', hy: 1 }, { ...A, expr0: 'abajo', hy: 1 }, { ...A, expr0: 'abajo', hy: 1, dy: -1 }],
    cueSentPagina: [.2, .45, .7, .92].map(u => ({ ...A, hoja: u, manoN: 'dedo', bn: [-12, -52, Math.round(8 + 11 * Math.cos(Math.PI * u) - 3), Math.round(-53 - 5 * Math.sin(Math.PI * u))], expr0: 'abajo' })),
    cueSentDa: [{ ...A, bf: [28, -54, 38, -50], bolsaF: 1, expr0: 'serio' }, { ...A, bf: [31, -53, 45, -49], bolsaF: 1, expr0: 'serio' }, { ...A, bf: [31, -53, 45, -49], manoF: 'abierta', expr0: 'neutro' }],
    cueResopla: [{ ...S, boca: 1, dy: 1 }, { ...S, boca: 1 }, { ...S, dy: -1 }, { ...S, boca: 1, dy: 1, expr0: 'parpadeo' }] });
  Object.assign(REP_ANIM_T_SK.ciaBrann, { cueSentAbre: .28, cueSentLee: .55, cueSentHabla: .5, cueSentMira: 1.1, cueSentPagina: .16, cueSentDa: .3, cueResopla: .42 });
  REP_UNA_SK.ciaBrann.push('cueSentAbre', 'cueSentDa');
}

/* =====================================================================
   1 · SKCUE EN LA PASARELA · los sitios (cm de E6: la cámara mira a +z, a la compuerta; el piso en alto 0)
   SKI y Brann donde cayeron (psrSitiosSK().caen), ya sentados: el marco al rojo queda a la izquierda de SKI, al borde del hueco (rueMarcoSK).
   ===================================================================== */
const CUE_A_SK = {
  ski: [840, 850], brann: [1062, 828], pliego: [1236, 862], brusca: [1324, 904], casco: [1150, 0, 860],
  pim: [262, 826], ogro: [-760, 905],
  cia: [[150, 900, 'trasgo1'], [40, 800, 'trasgo2'], [-90, 930, 'trasgo3'], [-200, 820, 'trasgo'], [-330, 912, 'trasgo'], [-460, 806, 'trasgo'], [-560, 944, 'trasgo'], [-930, 812, 'trasgo']],
  rec: [1640, 880], recDe: 3500, recPasa: 1112, caravana: [2120, 924], brannCar: [2236, 846], rescoldo: [1384, 852], chispa: [1340, 838]
};
/* el estado del mundo en t (SKCUE) */
function cueEstASK(t) { const C = SKCUE, P = CUE_A_SK, st = {};
  /* SKI: tumbado hasta que Brann abre el cuaderno; sentado (sentadoRueda) hasta el silencio; de pie para firmar */
  const s = { x: P.ski[0], z: P.ski[1], dir: 1, anim: 'sentadoRueda', t0: C.A, bolsas: t < C.paga + .95 ? 1 : 2 };
  if (t < C.abre) { s.anim = 'tumbado'; s.dir = -1; s.x = 800; s.z = 832; }   /* como cayó en SKRUE: la cabeza hacia Brann */
  else if (cueEnSK(t, C.paga + .95, C.pagina + .5)) { s.anim = 'miraManoRueda'; s.t0 = C.paga + .95; }
  if (t >= C.nadie + 1.2) { s.anim = 'reposo'; s.t0 = 0;
    if (cueEnSK(t, C.rie, C.firma)) { s.anim = 'rie'; s.t0 = C.rie; }
    else if (cueEnSK(t, C.firma, C.queconste)) { s.anim = 'firmaRecibo'; s.t0 = C.firma; }
    else if (cueEnSK(t, C.queconste, C.consta)) { s.anim = 'rie'; s.t0 = C.queconste; s.lento = 1.6; } }
  if (t >= C.blup) { s.anim = cueEnSK(t, C.venta, C.ventaE) ? 'reposo' : 'escucha'; s.t0 = C.blup; }
  st.ski = s;
  /* Brann */
  const b = { x: P.brann[0], z: P.brann[1], dir: -1, anim: 'cueResopla', t0: C.A };
  const habla = cueHablaSK('brann', t);
  if (t < C.mirapierna) { }
  else if (t < C.abre) { b.anim = 'miraPierna'; b.t0 = C.mirapierna; }
  else if (t < C.abre + 1.12) { b.anim = 'cueSentAbre'; b.t0 = C.abre; }
  else if (t < C.paga) b.anim = habla ? 'cueSentHabla' : 'cueSentLee';
  else if (t < C.paga + 1.1) { b.anim = 'cueSentDa'; b.t0 = C.paga; }
  else if (t < C.pagina) b.anim = 'cueSentLee';
  else if (t < C.miralarga) b.anim = 'cueSentPagina';
  else if (t < C.levanta) b.anim = habla ? 'cueSentHabla' : 'cueSentMira';
  else if (t < C.casco) { b.anim = t < C.levanta + 1 ? 'levanta' : 'reposo'; b.t0 = C.levanta; b.casco = 1; }
  else if (t < C.casco + 1.92) { b.anim = 'sinCasco'; b.t0 = C.casco; }
  else if (t < C.nadie + 1.2) { b.anim = 'disculpa'; b.t0 = C.casco + 1.92; }
  else if (t < C.recibo) b.anim = 'reposo';
  else if (t < C.consta) { b.anim = 'buenas'; b.i = t < C.rie ? undefined : 0; b.t0 = C.recibo; }
  else if (t < C.blup) { b.anim = 'firma'; b.t0 = C.consta; }
  else { /* ¡blup!: cierra el cuaderno y se va a la caravana a contar tarros (el encargo es suyo) */
    const w = cueTSK(t, C.blup + 1.4, C.blup + 6.2); b.x = lerp(P.brann[0], P.brannCar[0], sm(w)); b.z = lerp(P.brann[1], P.brannCar[1], w);
    if (w > 0 && w < 1) { b.anim = 'andar'; b.dir = 1; } else if (w >= 1) { b.anim = habla ? 'habla' : t < C.gira ? 'cuentas' : 'lee'; b.dir = -1; } else { b.anim = 'cierra'; b.t0 = C.blup; } }
  st.brann = b; st.casco = t >= C.nadie + 1.2;
  /* la Compañía, al otro lado del hueco: quietos; Pim con los ojos como platos en el silencio */
  st.pim = { anim: cueEnSK(t, C.losiento, C.recibo) ? 'platos' : t >= C.blup ? 'reposo' : 'quieto', t0: C.losiento };
  st.cia = t >= C.rie && t < C.blup ? 'sonrie' : 'reposo';
  /* Pliego y Brusca, en la terraza con SKI */
  st.pliego = { x: P.pliego[0], z: P.pliego[1], dir: t >= C.blup ? 1 : -1 };
  if (t >= C.desmayo) { st.pliego.anim = 'desmayo'; st.pliego.t0 = C.desmayo; }
  st.brusca = { x: P.brusca[0], z: P.brusca[1], dir: t >= C.blup ? 1 : -1 };
  /* la bolsa que pasa de mano a mano */
  st.bolsa = cueEnSK(t, C.paga + .45, C.paga + .95) ? cueTSK(t, C.paga + .45, C.paga + .95) : -1;
  if (t >= C.blup) st.rec = cueRecASK(t);
  if (t >= C.rescoldo - .3) { const r = { x: P.rescoldo[0], z: P.rescoldo[1], dir: 1, anim: 'reposo', t0: C.rescoldo };
    if (cueEnSK(t, C.rescoldo, C.basura)) r.anim = 'ladea'; else if (cueHablaSK('rescoldo', t)) r.anim = 'habla';
    st.rescoldo = r; st.chispa = { x: P.chispa[0], z: P.chispa[1], dir: 1, anim: 'guia', i: 1, hacia: [P.rescoldo[0] - 14, 34] }; }
  return st; }
/* la Recolectora en SKCUE: llega deslizándose desde el extremo de la terraza (hacia −x), se para, se quita la chistera, se asoma, habla, se gira
   hacia Brann (que está en la caravana, detrás de ella), se vuelve, pasa junto a SKI, saca el tarro y el lápiz */
function cueRecASK(t) { const C = SKCUE, P = CUE_A_SK, r = { x: P.rec[0], z: P.rec[1], dir: -1, anim: 'reposo' };
  const w = cueTSK(t, C.blup, C.chistera + .4); r.x = lerp(P.recDe, P.rec[0], 1 - Math.pow(1 - w, 2.2)); r.dist = (P.recDe - r.x);
  if (w < 1) { r.anim = 'desliza'; r.u = (t * 1.4) % 1; }
  if (cueEnSK(t, C.chistera, C.calor)) { r.anim = 'chistera'; r.u = cueTSK(t, C.chistera, C.chistera + 1.5); }
  if (cueHablaSK('recolectora', t)) r.anim = 'hablar';
  if (cueEnSK(t, C.asoma, C.lava)) { r.anim = 'asoma'; r.u = cueTSK(t, C.asoma, C.asoma + 1.2); }
  r.hacia = 'ski';
  if (cueEnSK(t, C.incidencia, C.queria)) r.hacia = 'brann';
  else if (cueEnSK(t, C.queria, C.rescoldo)) { r.hacia = 'pliego'; if (cueEnSK(t, C.escoria, C.escoriaE)) { r.anim = 'inclina'; r.u = cueTSK(t, C.escoria, C.escoria + 1); } }
  else if (cueEnSK(t, C.rescoldo, C.gira)) { r.hacia = 'rescoldo'; if (!cueHablaSK('recolectora', t)) { r.anim = 'inclina'; r.u = .7; } }
  if (t >= C.gira) { r.hacia = 'brann'; if (t < C.gira + 2.1) { r.anim = 'gira'; r.u = cueTSK(t, C.gira, C.gira + 2.1); } else r.dir = 1; }
  if (t >= C.desmayo - .1) { r.hacia = 'ski'; r.dir = 1; if (t < C.pasa) { r.anim = 'gira'; r.u = cueTSK(t, C.desmayo - .1, C.pasa); } else r.dir = -1; }
  if (t >= C.pasa) { const v = cueTSK(t, C.pasa, C.tarro); r.x = lerp(P.rec[0], P.recPasa, sm(v)); if (v < 1) { r.anim = 'desliza'; r.u = (t * 1.4) % 1; } r.dir = -1; r.hacia = 'pierna';
    if (t >= C.tarro) { r.anim = 'tarro'; r.u = cueTSK(t, C.tarro, C.tarro + 1.1); r.tarro = 1; }
    if (t >= C.nueve) { r.anim = 'lapiz'; r.u = undefined; r.tarro = 1; r.tacha = cueTSK(t, C.nueve + .5, C.nueve + .9); r.escribe = cueTSK(t, C.nueve + 1.1, C.nueve + 2.6); }
    if (t >= C.venta) { r.anim = cueHablaSK('recolectora', t) ? 'hablar' : 'reposo'; r.tarro = 1; r.tacha = 1; r.escribe = 1; r.hacia = 'ski'; } }
  return r; }
/* el reparto en la pasarela */
function cueRepASK(put_, t, D, st) { const R = {}, P = CUE_A_SK, L = (x, z) => D.opcSK(x, z), cia = cueCiaSK(.42);
  /* la Compañía al otro lado del hueco y el ogro */
  P.cia.forEach((q, k) => ciaSK(put_, t, q[2], q[0], q[1], { anim: st.cia, dir: 1, t0: -k * .37, sem: k, ...cia }));
  R.ogro = ciaSK(put_, t, 'ogro', P.ogro[0], P.ogro[1], { anim: 'reposo', dir: 1, ...cia });
  R.pim = ciaSK(put_, t, 'pim', P.pim[0], P.pim[1], { anim: st.pim.anim, t0: st.pim.t0, dir: 1, ...cia });
  /* SKI, Brann, Pliego, Brusca */
  const s = st.ski; R.ski = ski7SK(put_, t, s.x, s.z, { ...L(s.x, s.z), anim: s.anim, t0: s.t0, dir: s.dir, bolsas: s.bolsas, lento: s.lento });
  const b = st.brann, ob = { anim: b.anim, t0: b.t0, dir: b.dir, ...cia, fuego: .55 }; if (b.i !== undefined) ob.i = b.i; if (b.casco !== undefined) ob.casco = b.casco;
  R.brann = ciaSK(put_, t, 'brann', b.x, b.z, ob);
  const pl = st.pliego; if (!st.solos) R.pliego = sk7PliegoSK(put_, t, pl.x, pl.z, { ...L(pl.x, pl.z), dir: pl.dir, anim: pl.anim, t0: pl.t0 });
  const br = st.brusca; if (!st.solos) R.brusca = monstruoSK(put_, t, 'brusca', br.x, br.z, { ...L(br.x, br.z), dir: br.dir });
  if (st.casco) ciaUtilSK(put_, t, 'casco', P.casco[0], P.casco[1], P.casco[2], { ...cia });
  /* la bolsa de la paga: de la mano de Brann a la de SKI */
  if (st.bolsa >= 0 && R.brann && R.ski) { const A = (R.brann.an && R.brann.an.manoF) || [b.x - 100, 110, b.z], B = R.ski.mano || [s.x + 30, 50, s.z], u = sm(st.bolsa);
    ciaUtilSK(put_, t, 'bolsa', lerp(A[0], B[0], u), lerp(A[1], B[1], u) + 14 * Math.sin(Math.PI * u), lerp(A[2], B[2], u) - 6, { ...cia }); }
  /* Rescoldo y Chispa (han subido): luz de fuego cerca para que se lea el viejo */
  if (st.rescoldo) { const r = st.rescoldo; R.rescoldo = tiznesSK(put_, t, 'rescoldo', r.x, r.z, { ...L(r.x, r.z), anim: r.anim, t0: r.t0, dir: r.dir });
    const c = st.chispa; R.chispa = tiznesSK(put_, t, 'chispa', c.x, c.z, { ...L(c.x, c.z), anim: c.anim, i: c.i, dir: c.dir, hacia: c.hacia });
    put_(r.z - 40, () => { const p = PJ(r.x + 20, -40, r.z - 30); LGT(p[0], p[1], Math.max(30, 140 * PS(r.z)), '255,140,60', .55); }); }
  /* la Recolectora y su caravana */
  if (st.rec) { const q = st.rec, Cv = ciaCaravanaSK(put_, t, P.caravana[0], P.caravana[1], { n: 6, paso: 160, dir: -1, dist: q.dist || 0, ...cia, etiquetas: ['compania', 'compania', 'ninguna', 'compania', 'ninguna', 'compania'] });
    const hx = { ski: R.ski && R.ski.cabeza, brann: R.brann && R.brann.cabeza, pliego: [P.pliego[0], 40, P.pliego[1]], rescoldo: [P.rescoldo[0], 50, P.rescoldo[1]], pierna: [s.x + 20, 30, s.z] }[q.hacia];
    const o = { anim: q.anim, u: q.u, dir: q.dir, caravana: q.x === P.rec[0] || q.x === P.recPasa ? null : Cv, sombraCol: '12,4,2', sombraA: .45, luz: .8 };
    if (hx && q.anim !== 'asoma' && q.anim !== 'gira') o.haciaM = hx; if (q.tarro) { o.tarro = q.tarro; o.tacha = q.tacha; o.escribe = q.escribe; }
    if (q.x === P.rec[0]) o.caravana = Cv; R.rec = sk7RecolectoraSK(put_, t, q.x, q.z, o); R.caravana = Cv; }
  return R; }

/* LOS PLANOS DE SKCUE (en la pasarela, salvo el recorte de la compuerta) */
function cuePlanosASK() { const C = SKCUE; return [
  [C.A, 'abre0', 1.05], [C.mirapierna, 'mira', 1.04], [C.mirapierna + 1.0, 'pierna', 1.06], [C.lasuya, 'suya', 1.04], [C.abre, 'dos', 1.03],
  [C.malas, 'brann', 1.05], [C.malas + 2.9, 'compania', 1.04], [C.buenas, 'dos', 1.03], [C.buenas + 2.2, 'insPagina', 1], [C.buenasE - .3, 'dos', 1.02],
  [C.paga, 'manos', 1.05], [C.pagina, 'brann', 1.03], [C.miralarga, 'brannCerca', 1.1], [C.pendiente, 'insDisculpa', 1], [C.partida, 'skiCerca', 1.04],
  [C.seabre, 'brannCerca', 1.04], [C.levanta, 'levanta', 1.02], [C.casco + .5, 'casco', 1.04], [C.losiento - .35, 'dLosiento', 1.08], [C.nadie, 'pim', 1.06],
  [C.nadie + 1.05, 'dNadie', 1.08], [C.recibo, 'recibo', 1.04], [C.rie, 'skiRie', 1.05], [C.firma + .2, 'insRecibo', 1], [C.consta + 1.4, 'silencio', 1.02],
  [C.blup, 'llega', 1.02], [C.chistera, 'rec', 1.03], [C.asoma + .7, 'ciudad', 1.04], [C.lava + .5, 'rec', 1.04], [C.incidencia, 'brannCar', 1.04],
  [C.queria, 'pliego', 1.05], [C.escoria, 'recPliego', 1.04], [C.rescoldo, 'rescoldo', 1.05], [C.genero, 'recBaja', 1.03], [C.llevesela, 'rescoldo', 1.04], [C.llevesela + 2.3, 'dLleve', 1.04],
  [C.gratis, 'recBaja', 1.05], [C.porte, 'rescoldo', 1.04], [C.gira, 'gira', 1.03], [C.encargo, 'brannCar', 1.04], [C.desmayo, 'desmayo', 1.03],
  [C.pasa, 'pasa', 1.03], [C.nueve + .4, 'insTarro', 1], [C.venta, 'skiCerca', 1.04], [C.prisa, 'pasa', 1.02]]; }
/* [x, z, ps, yc, sy, cz, cy (, tx)] como cEnc */
const CUE_A_CAM_SK = {
  abre0: [950, 850, 1.55, -105, 20, 0, -120],                /* la terraza al alba: SKI tumbado y Brann sentado, el marco al borde del hueco */
  mira: [990, 845, 2.3, -105, 60, 393, -100],                 /* por encima de la pierna de SKI, hacia Brann */
  pierna: [946, 852, 4.4, -24, 50, 616, -40],                  /* la pierna negra que humea, junto al marco al rojo */
  suya: [1066, 828, 2.7, -150, 20, 443, -140],
  dos: [950, 845, 2.0, -112, 40, 325, -120],
  brann: [1040, 830, 3.0, -170, -40, 483, -150],
  brannCerca: [1052, 830, 3.6, -160, -20, 541, -160],
  compania: [170, 860, 2.1, -85, 10, 100, -130],            /* al otro lado del hueco: la Compañía oye las cuentas */
  manos: [925, 842, 3.8, -62, 60, 568, -70],
  skiCerca: [842, 850, 3.6, -92, 60, 561, -92],
  levanta: [990, 845, 1.6, -175, 0, 195, -100],              /* bajo: Brann se levanta, enorme */
  casco: [1062, 828, 2.8, -250, -120, 457, -210],
  losiento: [1046, 828, 2.7, -262, -120, 443, -200],              /* desde la altura de SKI: Brann sin casco */
  pim: [255, 826, 4.6, -70, 20, 680, -80],                  /* dentro del balcón de la rueda: lo de delante de la pasarela (z < 762) no se pinta */
  silencio: [960, 845, 1.8, -135, 10, 180, -130],
  recibo: [975, 840, 2.1, -150, 40, 345, -140],
  skiRie: [842, 850, 3.1, -100, 60, 515, -100],
  llega: [1700, 880, 1.0, -170, 30, -500, -170],              /* la terraza entera: llega la caravana por el extremo */
  rec: [1640, 880, 1.85, -170, 0, 180, -175],
  brannCar: [2225, 846, 2.3, -205, 0, 300, -185],
  pliego: [1290, 860, 2.2, -105, 170, 387, -35],               /* bajo, desde Pliego: ella encima */
  recPliego: [1440, 860, 1.8, -165, 10, 180, -140],
  rescoldo: [1366, 850, 6.0, -44, 40, 660, -46],              /* el viejo, de cerca y con su lumbre */
  recBaja: [1510, 870, 1.6, -225, 10, 220, -20],               /* ella, desde abajo (desde Rescoldo) */
  gira: [1890, 870, 1.35, -180, 20, -50, -170],
  desmayo: [1240, 860, 3.2, -48, 90, 535, -58],
  pasa: [1010, 850, 1.65, -130, 80, 220, -130],
};
/* el recorte: la compuerta cerrada desde la ciudad (E5), y la ciudad trabajando */
const CUE_CIUDAD_SK = [0, 10900, .16, 300, 60, 3500, 0];
/* las cámaras cortas van dentro de la pasarela (detrás de la barandilla): las piezas que quedan detrás de la cámara (el canto, las ménsulas) no se pintan */
function cuePutCercaSK(put_, baranda = true, zMin = -1e9) { return (z, fn) => { if (z <= CAM.z + 6 || z < zMin || (!baranda && Math.abs(z - 763) < .01)) return; put_(z, fn); }; }
/* los planos que conservan la barandilla de la terraza (z 764) delante; en los demás, la cámara está delante de ella y se quita (trampa de rodaje) */
const CUE_BARANDA_SK = { abre0: 1, compania: 1, llega: 1, gira: 1, rec: 1, silencio: 1 };

/* la pasarela con el marco al rojo donde lo dejó SKRUE (al otro lado del hueco): no salta en el corte y no queda nada entre SKI y Brann */
function cuePasarelaSK(put_, t, o) { return rueMarcoSK(() => psrPasarelaSK(put_, t, o)); }
function sceneContabilidadSK(t) { const C = SKCUE, P = cuePlanoSK(t, cuePlanosASK()), n = P.n, st = cueEstASK(t); st.solos = n === 'rescoldo';
  if (n === 'ciudad') { camSet(cueCamSK(t, P, { ciudad: CUE_CIUDAD_SK }, fraCamSK)); fraHondaSK(put, t, { alba: 1, lava: 5, items: () => { } }); POS.recolectora = H * .8; }
  else if (/^d[A-Z]/.test(n)) { const z = lerp(1, P.k, sm(P.u));   /* primeros planos (57_detalle2.js) */
    if (n === 'dLosiento') dt7SK('brannCara', t, { ojos: t < C.losiento + .95 ? 'abajo' : 'mira', baja: 1 - .8 * cueTSK(t, C.losiento + .8, C.losiento + 1.3), habla: cueHablaSK('brann', t), zoom: z });
    else if (n === 'dNadie') dt7SK('skiCara', t, { fondo: 'alba', ojos: t < C.nadie + 1.5 ? 'alarma' : 'triste', mira: [t < C.nadie + 1.9 ? 2 : 0, t < C.nadie + 1.9 ? -2 : 2], zoom: z });
    else dt7SK('rescoldoCara', t, { fondo: 'alba', habla: cueHablaSK('rescoldo', t), ascua: .5, zoom: z });
    POS.brann = POS.ski = POS.rescoldo = H * .3; }
  else { const ins = /^ins/.test(n); let R = {};
    if (!ins) { camSet(cueCamSK(t, P, CUE_A_CAM_SK, psrCamSK)); cuePasarelaSK(cuePutCercaSK(put, !!CUE_BARANDA_SK[n], n === 'pim' ? 762 : -1e9), t, { alba: 1, lava: 5, rota: 1, rayo: 0, items: (put_, tt, D) => { R = cueRepASK(put_, tt, D, st);
      if (t >= C.blup && t < C.blup + .9) cueOnoSK('¡BLUP!', t, C.blup, 2900, 200, 880, { k: 1.2 });
      if (t >= C.casco + 1.2 && t < C.casco + 2.2) cueOnoSK('plop', t, C.casco + 1.28, CUE_A_SK.brann[0] - 40, 300, CUE_A_SK.brann[1], { k: .8 }); } }); }
    /* LOS INSERTOS: la página (lo que se debe), la disculpa pendiente, el recibo (la firma y el «Consta.») y el tarro */
    if (ins) { camSet(cueCamSK(t, P, { [n]: CUE_A_CAM_SK.dos }, psrCamSK)); cuePasarelaSK(cuePutCercaSK(put), t, { alba: 1, lava: 5, rota: 1, rayo: 0, items: (put_, tt, D) => { R = cueRepASK(put_, tt, D, st); } });
      const e = cueTSK(t, P.a, P.a + .25); cueVeloSK(.6 * e);
      if (n === 'insPagina') ciaInsertoSK(t, 'pagina', { u: e, y: .42, esc: .8, rot: -.02, consta: false });
      if (n === 'insDisculpa') ciaInsertoSK(t, 'disculpa', { u: e, y: .42, esc: .8, rot: .015 });
      if (n === 'insRecibo') ciaInsertoSK(t, 'recibo', { u: e, y: .4, esc: .85, rot: -.03, firma: cueTSK(t, C.firma + .3, C.firma + 1.3), consta: t >= C.consta + .25 });
      if (n === 'insTarro' && typeof recTarroSK === 'function') { const r = st.rec || {}; recTarroSK(null, t, 0, 0, { kg: '7,1 kg', kg2: '9,4 kg', tacha: r.tacha ?? 1, escribe: r.escribe ?? 1, pantalla: [W * .5, H * .99, Math.max(3, Math.round(H / 78))], a: e }); }
      POS.brann = POS.ski = 0; POS.recolectora = n === 'insTarro' ? H * .9 : 0; }
    else { /* el bocadillo, arriba (en el cielo del alba): nunca encima de las manos, la pierna, el cuaderno o la cara */
      for (const w of ['brann', 'ski', 'recolectora', 'pliego', 'rescoldo', 'pim']) POS[w] = H * .9; }
  }
  fadeTo('#000', 1 - cueTSK(t, C.A, C.A + .7)); fadeTo('#000', cueTSK(t, C.END - .5, C.END)); }

/* =====================================================================
   2 · SKTAR EN LA CORNISA · coordenadas de la vista 'pared' de E5 (xB = −x, zB = −z del mapa): la cámara sobre el vacío (zB < −500)
   mirando a la pared (zB 700); la senda a la derecha (xB > 2100). La caravana aparcada contra la pared (la Recolectora en su sitio de E5,
   [300, 360], mirando a −x; seis tarros con ruedas detrás), el ogro en dos tarros al final, el coro carga escoria en los tres últimos.
   A la izquierda, cerca del borde, el tarro de Hvítmark TUMBADO (k .7: la boca a 45 cm, la de abajo a ras de pie), SKI delante de su boca,
   Pim a su derecha con la tapa, Brann detrás; Rescoldo en el mismo borde (la luz de la fragua le da de lleno).
   EL AGUJERO: bajo el pie negro de SKI (CUE_T_SK.hueco). Brilla desde SKTAR.brilla, se abre en `abre`, se traga a SKI, a Brusca y a Pliego, y
   se va cerrando hasta quedar en una mancha que brilla (la recoge SKCAI).
   ===================================================================== */
const CUE_T_SK = {
  tarro: { x: -470, z: -110, k: .7 },                     /* la base del tarro tumbado (la boca, a la derecha: +x) */
  ski: [-322, -128], hueco: [-309, -128, 74, 34], pim: [-228, -96], brann: [-112, -40], pliego: [-196, -176], brusca: [-262, -182], rescoldo: [86, -404],
  rec: [300, 360], caravana: [790, 400], ogro: [1830, 430], chispa: [1004, 176], coro: [[1222, 252, 1], [1300, 236, -1], [1380, 262, 1], [1458, 242, -1], [1536, 258, 1], [1618, 238, -1]],
  abre: .55                                                /* s después de «¡Me voy a casa!» en que cede la piedra */
};
/* los trasgos que saltan a los tarros: m = 0…11, el tarro m >> 2; el último espera al martillito de Chispa */
function cueTrasgosSK() { const A = SKTAR; return Array.from({ length: 12 }, (_, m) => { const j = m >> 2, s = m & 3, x0 = CUE_T_SK.caravana[0] + j * 160;
  return { m, j, id: ['trasgo1', 'trasgo2', 'trasgo3', 'trasgo'][s], sem: m, x: x0 - 70 + s * 46 + (j === 2 && s === 3 ? 60 : 0), z: 236 + (s & 1) * 34, ts: m === 11 ? A.chispa + 1.45 : A.tarros + .1 + m * .48 }; }); }
/* el alto de un salto que acaba DENTRO del agujero: sube (pico h) y, pasada la boca, se hunde */
const cueSaltoYSK = (u, h) => h * Math.sin(Math.PI * Math.min(u, .5)) * (u < .5 ? 1 : 1) - (u > .5 ? h * (1 - Math.cos(Math.PI * (u - .5))) + 320 * Math.pow(Math.max(0, u - .55) / .45, 2) : 0);
function cueTiempoAbreSK() { return SKTAR.casa + CUE_T_SK.abre; }
/* el tarro de Hvítmark tumbado: las dos capas de K5 giradas un cuarto de vuelta (la boca hacia o.dir); o.contenido(boca, zs) entre las dos */
function cueTarroTumbSK(put_, t, x, z, o = {}) { const k = o.k ?? .7, dir = o.dir === -1 ? -1 : 1, cm = CIA_CM_SK * k, a = (CIA_TARRO_SK.a) * cm, fx = ciaFxSK({ fuego: o.fuego ?? .6, alba: 1 }) || '0|0';
  const R = { base: [x, a, z], boca: [x + dir * (CIA_TARRO_SK.c + 5) * cm, a, z], labio: [x + dir * (CIA_TARRO_SK.c + 5) * cm, a - 15 * cm, z], medio: [x + dir * 30 * cm, 6 * cm, z] };
  const capa = (f, zs) => put_(zs, () => { if (z - CAM.z < 15) return; const m = ciaLienzoSK('ciaTarro', f, fx), cell = pxCell('ciaTarro', z, k), p = pxFoot(x, a, z);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(dir * Math.PI / 2);
    ctx.drawImage(m, 0, 0, m.width, m.height, -m.foot * cell, -m.height * cell, m.width * cell, m.height * cell); ctx.restore(); T0(); });
  put_(z + 1.4, () => { if (z - CAM.z < 15) return; const p = pxFoot(x + dir * 32 * cm, 0, z), s = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(12,4,2,.45)';
    ctx.beginPath(); ctx.ellipse(p[0], p[1], 62 * cm * s, 9 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); T0(); });
  capa({ capa: 'fondo' }, z + 1.2); if (o.contenido) o.contenido(R, z + .5); capa({ tapa: 'abierta', etiqueta: o.etiqueta || 'hvitmark' }, z); return R; }
/* el agujero: brillo (verde agua, el del salto de la serie) y grietas desde `brilla`; se abre en `abre` (radio 0 → 1) y se cierra al final */
function cueHuecoKSK(t) { const A = SKTAR, ab = cueTiempoAbreSK();
  const brillo = t < A.brilla ? 0 : Math.min(1, .25 + .75 * cueTSK(t, A.brilla, ab)) * (1 - .55 * cueTSK(t, A.agujero, A.END));
  const r = t < ab ? 0 : sm(cueTSK(t, ab, ab + .35)) * (1 - .8 * sm(cueTSK(t, A.apunta, A.END + 1))); return { brillo, r }; }
function cueHuecoClipSK(t) { const H0 = CUE_T_SK.hueco, k = cueHuecoKSK(t); if (k.r <= 0) return null;
  const P = poly3(Array.from({ length: 28 }, (_, j) => { const an = j / 28 * Math.PI * 2; return [H0[0] + Math.cos(an) * H0[2] * k.r, 0, H0[1] + Math.sin(an) * H0[3] * k.r]; })); if (!P) return null;
  const y0 = PJ(H0[0], 0, H0[1])[1], Q = new Path2D(); Q.rect(-SW, -2000, SW * 2, y0 + 2000); Q.addPath(P); return Q; }
function cueHuecoSK(put_, t) { const H0 = CUE_T_SK.hueco, k = cueHuecoKSK(t), A = SKTAR; if (k.brillo <= 0) return;
  put_(H0[1] + H0[3] + 6, () => { const s = PS(H0[1]), c = PJ(H0[0], 0, H0[1]), R = H0[2] * (1.2 + .8 * k.brillo); ctx.save(); ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * s * 1.6); g.addColorStop(0, `rgba(170,255,210,${.6 * k.brillo})`); g.addColorStop(.4, `rgba(110,236,200,${.26 * k.brillo})`); g.addColorStop(1, 'rgba(110,236,200,0)');
    ctx.translate(c[0], c[1]); ctx.scale(1, H0[3] / H0[2]); ctx.translate(-c[0], -c[1]); ctx.fillStyle = g; ctx.fillRect(c[0] - R * s * 1.6, c[1] - R * s * 1.6, R * s * 3.2, R * s * 3.2); ctx.restore();
    /* las grietas del basalto: crecen desde el pie y laten */
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; const L = clamp(.2 + 1.2 * cueTSK(t, A.brilla, cueTiempoAbreSK()));
    for (let i = 0; i < 9; i++) { const an = hsh(i, 41) * Math.PI * 2, n = 6, pts = []; let x = H0[0], z = H0[1];
      for (let j = 0; j <= n * L; j++) { pts.push([x, -.5, z]); const d = 16 + hsh(i * 7 + j, 42) * 14, aa = an + (hsh(i * 9 + j, 43) - .5) * 1.1; x += Math.cos(aa) * d; z += Math.sin(aa) * d * .45; }
      const P = pts.length > 1 ? poly3(pts, false) : null; if (!P) continue; const lat = .6 + .4 * Math.sin(t * 7 + i * 1.7);
      ctx.strokeStyle = `rgba(150,255,210,${.7 * k.brillo * lat})`; ctx.lineWidth = Math.max(1 / U, 2.2 * s); ctx.stroke(P); ctx.strokeStyle = `rgba(230,255,240,${.5 * k.brillo * lat})`; ctx.lineWidth = Math.max(.5 / U, .9 * s); ctx.stroke(P); }
    /* el agujero abierto: hondo, con la luz subiendo */
    if (k.r > 0) { const P = poly3(Array.from({ length: 28 }, (_, j) => { const an = j / 28 * Math.PI * 2; return [H0[0] + Math.cos(an) * H0[2] * k.r, 0, H0[1] + Math.sin(an) * H0[3] * k.r]; }));
      if (P) { ctx.globalCompositeOperation = 'source-over'; const gi = ctx.createLinearGradient(0, c[1] - H0[3] * s * k.r, 0, c[1] + H0[3] * s * k.r); gi.addColorStop(0, 'rgb(8,24,22)'); gi.addColorStop(1, `rgb(${60 + 110 * k.brillo | 0},${150 + 100 * k.brillo | 0},${130 + 70 * k.brillo | 0})`);
        ctx.fillStyle = gi; ctx.fill(P); ctx.strokeStyle = 'rgba(20,12,10,.9)'; ctx.lineWidth = Math.max(1 / U, 2 * s); ctx.stroke(P); } }
    ctx.restore(); LGT(c[0], c[1], R * 2.4 * s, '150,255,200', .32 * k.brillo); });
  /* motas que suben del agujero */
  put_(H0[1] - H0[3] - 4, () => { const s = PS(H0[1]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const per = 1.1 + hsh(i, 51), u = ((t + hsh(i, 52) * per) % per) / per, an = hsh(i, 53) * Math.PI * 2, rr = H0[2] * .8 * Math.sqrt(hsh(i, 54)),
      p = PJ(H0[0] + Math.cos(an) * rr, -u * (120 + 80 * k.brillo), H0[1] + Math.sin(an) * rr * .45), q = Math.max(1 / U, 2.4 * s); ctx.fillStyle = `rgba(190,255,230,${k.brillo * (1 - u) * .8})`; ctx.fillRect(p[0] - q / 2, p[1] - q / 2, q, q * 1.4); } ctx.restore(); }); }
/* lo que hace SKI en SKTAR (pose, sitio, alto) */
function cueSkiTSK(t) { const A = SKTAR, Q = CUE_T_SK, ab = cueTiempoAbreSK(), s = { x: Q.ski[0], z: Q.ski[1], dir: 1, anim: 'reposo', t0: 0, y: 0 };
  if (t >= A.tapa) s.dir = -1;
  if (cueEnSK(t, A.bolsas, A.bolsas + 1.1)) { s.anim = 'bolsasHombro'; s.t0 = A.bolsas; }
  else if (cueEnSK(t, A.mira, A.pie)) { s.anim = 'reposo'; s.dir = 1; s.expr = 'triste'; }
  else if (cueEnSK(t, A.pie, ab)) { s.anim = 'pieTarro'; s.t0 = A.pie; if (t >= A.no) s.expr = 'alarma'; }
  if (t >= ab) { /* cede la piedra: se hunde hasta colgar de la mano que le agarra Pim; luego la mano se escurre y cae */
    const hang = t < A.escurre ? Math.min(5, Math.floor(Math.max(0, t - A.agarra) / .7)) : Math.min(11, 6 + Math.floor((t - A.escurre) / .11));
    s.anim = t < A.cae ? 'manoEscurre' : 'cae'; s.i = t < A.cae ? hang : undefined; s.t0 = A.cae;
    const caida = sm(cueTSK(t, ab, A.agarra)), fin = t > A.cae ? Math.pow(t - A.cae, 2) * 420 + (t - A.cae) * 60 : 0;
    s.y = lerp(-20, cueSkiTSK.yColgado ?? -120, caida) - fin; s.cae = true; }
  return s; }
/* el estado de SKTAR */
function cueEstTSK(t) { const A = SKTAR, Q = CUE_T_SK, ab = cueTiempoAbreSK(), st = { ski: cueSkiTSK(t) };
  st.pim = { x: Q.pim[0], z: Q.pim[1], dir: -1, anim: t < A.tapa ? 'reposo' : 'tapa', t0: A.tapa };
  if (t >= ab - .1 && t < A.escurre) { st.pim.anim = 'agarra'; st.pim.t0 = A.agarra; st.pim.agarra = true; }
  else if (cueEnSK(t, A.escurre, A.agujero)) { st.pim.anim = 'seEscurre'; st.pim.t0 = A.escurre; st.pim.agarra = 'suelta'; }
  else if (t >= A.agujero) { st.pim.anim = 'miraAgujero'; st.pim.t0 = A.agujero; }
  st.brann = { x: Q.brann[0], z: Q.brann[1], dir: -1, anim: t >= A.apunta ? 'apunta' : cueHablaSK('brann', t) ? 'habla' : 'lee', t0: A.apunta };
  /* Pliego: con SKI; salta al agujero detrás de él */
  st.pliego = { x: Q.pliego[0], z: Q.pliego[1], dir: -1, y: 0 };
  if (t >= A.autonomo - .25) { const u = cueTSK(t, A.autonomo - .25, A.autonomo + .45); st.pliego.anim = 'salta'; st.pliego.t0 = A.autonomo - .25; st.pliego.x = lerp(Q.pliego[0], Q.hueco[0] + 10, u); st.pliego.z = lerp(Q.pliego[1], Q.hueco[1], u);
    st.pliego.y = cueSaltoYSK(u, 80); st.pliego.hueco = u > .5; }
  /* Brusca: al lado; dentro del tarro desde antes de su plano; salta tras él con media etiqueta */
  st.brusca = { x: Q.brusca[0], z: Q.brusca[1], dir: -1, dentro: t >= A.brusca - .9 && t < A.salta };
  if (t >= A.salta) { const u = cueTSK(t, A.salta, A.salta + .5), B0 = [Q.tarro.x + 70, Q.tarro.z]; st.brusca.anim = 'saltaTarro'; st.brusca.t0 = A.salta;
    st.brusca.x = lerp(B0[0], Q.hueco[0] - 6, u); st.brusca.z = lerp(B0[1], Q.hueco[1], u); st.brusca.y = 12 * (1 - u) + cueSaltoYSK(u, 60); st.brusca.hueco = u > .5; }
  st.etiqueta = t >= A.brusca + .8 ? 'media' : 'hvitmark';
  /* Rescoldo en el borde: levanta la mano hacia donde cree que está SKI (le falla un palmo) */
  st.rescoldo = { x: Q.rescoldo[0], z: Q.rescoldo[1], dir: -1, anim: t >= A.mano ? 'mano' : 'reposo', t0: A.mano };
  st.chispa = { x: Q.chispa[0], z: Q.chispa[1], dir: 1, anim: cueEnSK(t, A.chispa, A.tapa) ? 'ensena' : 'reposo', t0: A.chispa };
  /* la escoria que sube en los tres últimos tarros */
  st.escoria = [0, 0, 0, 1, 2, 3].map(k => k ? clamp(cueTSK(t, A.cargan + k * .6, A.cargan + 14 + k * 2) * .85) : 0);
  return st; }
/* el reparto en la cornisa (vista 'pared') */
function cueRepTSK(put_, t, D, st) { const R = {}, Q = CUE_T_SK, A = SKTAR, L = (x, z) => D.opcSK(x, z), fz = z => clamp(.3 + .75 * (-z) / 500, .25, 1), cia = z => ({ alba: 1, fuego: fz(z), sombraA: .45 });
  /* la Recolectora y la caravana; los trasgos que saltan dentro, el ogro en dos tarros, el coro que carga */
  const T = cueTrasgosSK(), dentros = [[], [], [], [], [], []];
  for (const g of T) { const u = cueTSK(t, g.ts, g.ts + .5), boca = [Q.caravana[0] + g.j * 160, 192, Q.caravana[1]];
    if (t >= g.ts + .5) { dentros[g.j].push({ id: g.id, sem: g.sem, t0: g.ts }); continue; }
    if (t < g.ts) { const ap = g.m === 11 && cueEnSK(t, A.chispa + .3, g.ts); ciaSK(put_, t, g.id, g.x, g.z, { anim: ap ? 'aparta' : 'reposo', t0: A.chispa + .3, sem: g.sem, dir: ap ? 1 : -1, ...cia(g.z) }); continue; }
    ciaSK(put_, t, g.id, lerp(g.x, boca[0], u), lerp(g.z, boca[2] - 2, u), { anim: 'tarro', t0: g.ts, sem: g.sem, dir: g.x < boca[0] ? 1 : -1, y: 230 * Math.sin(Math.PI * u) + (boca[1] - 30) * u * u, ...cia(g.z) }); }
  const Cv = ciaCaravanaSK(put_, t, Q.caravana[0], Q.caravana[1], { n: 6, paso: 160, dir: -1, ...cia(Q.caravana[1]), escoria: st.escoria, dentros, etiquetas: ['compania', 'compania', 'compania', 'ninguna', 'ninguna', 'ninguna'] });
  R.rec = sk7RecolectoraSK(put_, t, Q.rec[0], Q.rec[1], { anim: 'reposo', dir: -1, caravana: Cv, sombraCol: '12,4,2', sombraA: .45, luz: .7, haciaM: [Q.caravana[0] + 400, 200, Q.caravana[1]] });
  ciaDosTarrosSK(put_, t, Q.ogro[0], Q.ogro[1], { ...cia(Q.ogro[1]) });
  if (typeof tizCoroSK === 'function') tizCoroSK(put_, t, { sitios: Q.coro.map(([x, z, d]) => [x, z, d, 0]), anim: 'cargan', hacia: [Q.caravana[0] + 4 * 160, 160, Q.caravana[1]], yunque: false });
  R.chispa = tiznesSK(put_, t, 'chispa', st.chispa.x, st.chispa.z, { ...L(st.chispa.x, st.chispa.z), anim: st.chispa.anim, t0: st.chispa.t0, dir: st.chispa.dir, hacia: [Q.chispa[0] + 30, 30] });
  /* el tarro de Hvítmark, tumbado, con Brusca dentro comiéndose la etiqueta */
  const Tj = Q.tarro; R.tarro = cueTarroTumbSK(put_, t, Tj.x, Tj.z, { k: Tj.k, dir: 1, etiqueta: st.etiqueta, fuego: fz(Tj.z),
    contenido: st.brusca.dentro ? (RT, zs) => { R.brusca = monstruoSK(put_, t, 'brusca', RT.medio[0], Tj.z, { ...L(Tj.x, Tj.z), anim: 'enTarro', t0: A.brusca, y: RT.medio[1], zs, sombra: false, dir: 1, k: .78 }); } : null });
  if (!st.brusca.dentro) { const b = st.brusca, o = { ...L(b.x, b.z), anim: b.anim, t0: b.t0, dir: b.dir, y: b.y || 0 }; R.brusca = monstruoSK(b.hueco ? cuePutHuecoSK(put_, t) : put_, t, 'brusca', b.x, b.z, o); }
  /* SKI (recortado por el agujero cuando cae), Pim (detrás en z: no se tapan), Brann, Pliego, Rescoldo */
  const s = st.ski, os = { ...L(s.x, s.z), anim: s.anim, t0: s.t0, dir: s.dir, y: s.y, expr: s.expr, bolsas: 2 }; if (s.i !== undefined) os.i = s.i;
  R.ski = ski7SK(s.cae ? cuePutHuecoSK(put_, t) : put_, t, s.x, s.z, os);
  const p = st.pim, op = { anim: p.anim, t0: p.t0, dir: p.dir, ...cia(p.z) }; let px = p.x, pz = p.z, py = 0;
  if (p.agarra === true && R.ski && R.ski.mano) { px = R.ski.mano[0] + 19; py = Math.max(0, R.ski.mano[1] - 71); pz = s.z + 24; }
  R.pim = ciaSK(put_, t, 'pim', px, pz, { ...op, y: py });
  if (t < A.agarra && t >= A.tapa && p.anim !== 'agarra') { }
  R.brann = ciaSK(put_, t, 'brann', st.brann.x, st.brann.z, { anim: st.brann.anim, t0: st.brann.t0, dir: st.brann.dir, ...cia(st.brann.z), fuego: .6 });
  const pl = st.pliego; R.pliego = sk7PliegoSK(pl.hueco ? cuePutHuecoSK(put_, t) : put_, t, pl.x, pl.z, { ...L(pl.x, pl.z), dir: pl.dir, anim: pl.anim, t0: pl.t0, y: pl.y });
  const r = st.rescoldo, hacia = [Q.ski[0] + 14, 128]; R.rescoldo = tiznesSK(put_, t, 'rescoldo', r.x, r.z, { ...L(r.x, r.z), anim: r.anim, t0: r.t0, dir: r.dir, hacia });
  cueHuecoSK(put_, t);
  return R; }
/* el put_ recortado por el agujero: lo que queda por debajo del suelo solo se ve por la boca del agujero */
function cuePutHuecoSK(put_, t) { const Q = cueHuecoClipSK(t); if (!Q) return put_; return (z, fn) => put_(z, () => { ctx.save(); T0(); ctx.clip(Q); fn(); ctx.restore(); T0(); }); }

/* LOS PLANOS DE SKTAR (vista 'pared' de la cornisa, salvo la Fragua desde el borde) */
function cuePlanosTSK() { const A = SKTAR, ab = cueTiempoAbreSK(); return [
  [A.A, 'general', 1.04], [A.ogro, 'ogro', 1.04], [A.cargan, 'cargan', 1.04], [A.chispa, 'chispa', 1.05], [A.tapa, 'tapa', 1.03], [A.tapa + .7, 'insHvitmark', 1],
  [A.vente, 'vente', 1.04], [A.bolsas, 'bolsas', 1.04], [A.brusca, 'brusca', 1.05], [A.notarias, 'pliego', 1.03], [A.mira, 'mira', 1.06], [A.mira + 1.1, 'fragua', 1.03],
  [A.mano, 'rescoldo', 1.05], [A.ganga, 'ganga', 1.06], [A.pie, 'pie', 1.03], [A.negro, 'negro', 1.08], [A.no, 'no', 1.05], [A.deuda, 'deuda', 1.06], [A.casa, 'casa', 1.02],
  [A.agarra, 'manos', 1.06], [A.nonoto, 'nonoto', 1.05], [A.nonotoE - .1, 'manos', 1.05], [A.cae, 'cae', 1.03], [A.salta, 'salta', 1.02], [A.agujero, 'agujero', 1.04],
  [A.apunta, 'apunta', 1.03], [A.guarda + .3, 'insAnotacion', 1], [A.guardaE, 'final', 1.03]]; }
const CUE_T_CAM_SK = {
  general: [300, 400, .62, -210, 60, -1700, -330],             /* E5: la pared, el túnel, el campamento, la caravana; la Compañía a los tarros */
  ogro: [1690, 430, 1.3, -150, 40, -330, -150],
  cargan: [1350, 320, 1.05, -110, 100, -260, -130],
  chispa: [1030, 186, 3.2, -30, 120, -100, -40],
  tapa: [-250, -110, 1.35, -90, 110, -900, -110],
  vente: [-262, -110, 1.9, -100, 100, -760, -110],
  bolsas: [-322, -128, 2.2, -92, 80, -720, -100],
  brusca: [-380, -110, 2.8, -45, 90, -660, -55],
  pliego: [-250, -140, 1.75, -80, 120, -780, -90],
  mira: [-322, -128, 3.0, -122, 60, -640, -120],
  rescoldo: [86, -404, 6.0, -44, 40, -540, -48],
  ganga: [-326, -128, 3.3, -100, 0, -620, -96],
  pie: [-380, -120, 2.0, -50, 120, -740, -70],
  negro: [-318, -128, 3.0, -66, 20, -640, -60],
  no: [-320, -128, 2.8, -110, 60, -650, -100],
  deuda: [-322, -128, 4.2, -135, 20, -600, -130],
  casa: [-300, -110, 1.5, -80, 110, -900, -100],
  manos: (t, P) => { const s = cueSkiTSK(t), y = cueSkiTSK.manoY ?? 71; return [s.x - 4, s.z, 6.2, -y, -20, s.z - 200, -y - 6]; },
  nonoto: [-322, -128, 3.4, -20, 40, -640, -30],
  cae: [-300, -128, 1.55, 0, 170, -900, -430],
  salta: [-290, -120, 1.6, -40, 130, -900, -230],
  agujero: [-220, -100, 1.6, -90, 110, -880, -170],
  apunta: [-150, -60, 1.6, -150, 100, -860, -170],
  final: [-150, -60, .85, -110, 110, -1500, -260],
};
const CUE_FRAGUA_SK = [0, 3000, .2, 2200, 450, 300, -300];   /* E5, honda.picado: la ciudad a los pies, desde el borde */
function sceneTarroSK(t) { const A = SKTAR, P = cuePlanoSK(t, cuePlanosTSK()), n = P.n, st = cueEstTSK(t);
  /* el alto de SKI colgado: que la mano que agarra Pim quede a 71 cm del suelo (la de K5) */
  if (cueSkiTSK.yColgado === undefined && typeof ski7SK === 'function') { const R0 = ski7SK(() => { }, A.agarra, 0, 1000, { anim: 'manoEscurre', i: 0, y: 0, dir: -1 }); cueSkiTSK.yColgado = R0 && R0.mano ? 71 - R0.mano[1] : -120; cueSkiTSK.manoY = 71; }
  if (n === 'manos') { cueManosSK(t); POS.pim = POS.ski = POS.grimr = H * .9; }
  else if (n === 'fragua') { camSet(cueCamSK(t, P, { fragua: CUE_FRAGUA_SK }, fraCamSK)); fraHondaSK(put, t, { alba: 1, lava: 5, items: () => { } }); POS.ski = H * .9; }
  else { const ins = /^ins/.test(n); camSet(cueCamSK(t, P, ins ? { [n]: CUE_T_CAM_SK.tapa } : CUE_T_CAM_SK, fraCamSK)); let R = {};
    fraCornisaSK(put, t, { vista: 'pared', alba: 1, lava: 5, ojos: 0, items: (put_, tt, D) => { R = cueRepTSK(put_, tt, D, st); } });
    if (n === 'insHvitmark') { const e = cueTSK(t, P.a, P.a + .25); cueVeloSK(.55 * e); ciaInsertoSK(t, 'hvitmark', { u: e, y: .4, esc: .7, rot: .02 }); POS.pim = 0; }
    if (n === 'insAnotacion') { const e = cueTSK(t, P.a, P.a + .25); cueVeloSK(.55 * e); ciaInsertoSK(t, 'anotacion', { u: e, y: .37, esc: .7, rot: -.015, escribe: cueTSK(t, A.guarda + .5, A.guardaE - .4) }); POS.brann = 0; }
    if (R.ski) POS.grimr = POS.ski;
    if (n === 'manos' || n === 'negro' || n === 'ganga') POS.ski = POS.pim = POS.grimr = H * .9; }
  fadeTo('#000', 1 - cueTSK(t, A.A, A.A + .7)); fadeTo('#000', cueTSK(t, A.END - .6, A.END)); }

/* =====================================================================
   3 · LO QUE SE PUBLICA
   ===================================================================== */
/* la continuidad para SKCAI (D13): el agujero y dónde queda cada uno (vista 'pared' de fraCornisaSK; el mapa de E5: x = −xB, z = −zB) */
const CUE_SITIOS_SK = {
  vista: 'pared', hueco: CUE_T_SK.hueco.slice(), huecoMapa: [-CUE_T_SK.hueco[0], -CUE_T_SK.hueco[1]],
  ski: CUE_T_SK.ski.slice(), pim: CUE_T_SK.pim.slice(), brann: CUE_T_SK.brann.slice(), tarro: [CUE_T_SK.tarro.x, CUE_T_SK.tarro.z], rescoldo: CUE_T_SK.rescoldo.slice(),
  recolectora: CUE_T_SK.rec.slice(), caravana: CUE_T_SK.caravana.slice(), cae: 'SKI, Brusca y Pliego entran por el agujero (SKI boca arriba, anim cae); Pim de pie al borde mirando abajo, con la tapa delante (a la izquierda de Pim en pantalla), Brann apuntando',
  pasarela: { ski: CUE_A_SK.ski.slice(), brann: CUE_A_SK.brann.slice(), casco: CUE_A_SK.casco.slice(), recolectora: [CUE_A_SK.recPasa, CUE_A_SK.rec[1]] }
};
function cueTiemposSK() { if (typeof SKCUE === 'undefined' || typeof SKTAR === 'undefined') return {}; const C = SKCUE, A = SKTAR, r2 = x => +x.toFixed(2), ab = cueTiempoAbreSK();
  return {
    SKCUE: { resopla: r2(C.resopla), abre: r2(C.abre + .56), paga: r2(C.paga + .95), pagina: r2(C.pagina + .1), levanta: r2(C.levanta + .25),
      casco: [r2(C.casco + .32), r2(C.casco + .96), r2(C.casco + 1.28)], firma: [r2(C.firma + .3), r2(C.firma + 1.3)], blup: r2(C.blup), chistera: r2(C.chistera),
      asoma: r2(C.asoma), gira: [r2(C.gira), r2(C.gira + 2.1)], desmayo: r2(C.desmayo + .2), pasa: r2(C.pasa), tarro: [r2(C.tarro), r2(C.tarro + 1.1)], lapiz: [r2(C.nueve + 1.1), r2(C.nueve + 2.6)] },
    SKTAR: { tarros: cueTrasgosSK().map(g => r2(g.ts + .45)), ogro: [r2(A.ogro + .2)], martillito: r2(A.chispa + .36), tapa: r2(A.tapa), bolsas: r2(A.bolsas + .5),
      pie: r2(A.pie + .4), brilla: r2(A.brilla), cede: r2(ab), agarra: r2(A.agarra), escurre: r2(A.escurre + .66), cae: r2(A.cae), salta: r2(A.salta), autonomo: r2(A.autonomo - .25),
      agujero: r2(A.agujero), apunta: [r2(A.guarda + .5), r2(A.guardaE - .4)] } }; }

/* =====================================================================
   4 · EL PLANO DE LAS DOS MANOS (SKTAR.agarra → escurre): pintado aparte, en la misma rejilla de píxel que los personajes (160 × 90, ampliado
   sin suavizar). Arriba, la piedra y la mano de Pim (piel de trasgo, la manga de cota) que baja; abajo, en el agujero que brilla, la mano negra
   de SKI (éter: negro, violeta y el filo lila), floja: no aprieta, porque no siente. Desde `escurre` resbala dedo a dedo y se va a la luz;
   la de Pim se cierra sobre nada.
   ===================================================================== */
const CUE_MANOS_SK = { c: null };
function cueManosSK(t) { const A = SKTAR, w = 160, h = 90; let c = CUE_MANOS_SK.c; if (!c) c = CUE_MANOS_SK.c = mk(w, h); const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const R = (col, x, y, ww = 1, hh = 1) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), ww, hh); };
  const disco = (x, y, r, col) => { g.fillStyle = col; for (let dy = -r; dy <= r; dy++) { const dx = Math.floor(Math.sqrt(Math.max(0, r * r - dy * dy))); g.fillRect(Math.round(x - dx), Math.round(y + dy), 2 * dx + 1, 1); } };
  const tubo = (a, b, r, col) => { const n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))); for (let i = 0; i <= n; i++) { const u = i / n; disco(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, typeof r === 'number' ? r : lerp(r[0], r[1], u), col); } };
  /* un miembro con volumen: sombra, cuerpo y luz por arriba */
  const brazo = (a, b, r, sombra, cuerpo, luz) => { tubo(a, b, r, sombra); const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(d[0], d[1]) || 1, nx = -d[1] / L, ny = d[0] / L, rr = typeof r === 'number' ? r : (r[0] + r[1]) / 2;
    tubo([a[0] - nx * .8, a[1] - ny * .8], [b[0] - nx * .8, b[1] - ny * .8], typeof r === 'number' ? r - 1 : [r[0] - 1, r[1] - 1], cuerpo); if (luz) tubo([a[0] - nx * (rr - 1), a[1] - ny * (rr - 1)], [b[0] - nx * (rr - 1), b[1] - ny * (rr - 1)], 0, luz); };
  const E = 'rgb(18,12,30)', Eu = 'rgb(34,24,60)', Ee = 'rgb(84,52,150)', Eq = 'rgb(178,160,255)', P = 'rgb(214,216,126)', Pa = 'rgb(182,188,96)', Pb = 'rgb(146,152,70)', Pc = 'rgb(108,114,52)', Pd = 'rgb(66,70,36)';
  const esc = cueTSK(t, A.escurre, A.escurre + 1.0), cae = esc * esc, tiembla = t < A.escurre && hsh(Math.floor(t * 10), 61) > .55 ? 1 : 0, aprieta = cueEnSK(t, A.tetengo, A.tetengo + .6) ? 1 : 0;
  /* el fondo: el agujero (verde agua que sube de lo hondo) y, arriba, el labio de basalto con el canto al rojo y las grietas */
  const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, 'rgb(104,214,186)'); gr.addColorStop(.3, 'rgb(30,84,78)'); gr.addColorStop(.6, 'rgb(8,18,20)'); gr.addColorStop(1, 'rgb(6,8,10)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x++) { const y0 = 26 + Math.round(3 * Math.sin(x * .11) + 2 * hsh(x >> 2, 71)); R('rgb(24,16,16)', x, 0, 1, y0); R('rgb(46,30,26)', x, y0 - 3, 1, 3); R(`rgb(${190 + 50 * hsh(x, 72) | 0},${90 + 40 * hsh(x, 73) | 0},40)`, x, y0, 1, 1); R('rgb(30,60,56)', x, y0 + 1, 1, 2); }
  for (let i = 0; i < 6; i++) { let x = 6 + hsh(i, 62) * 148, y = 26; g.fillStyle = `rgba(150,255,210,${.5 + .4 * Math.sin(t * 7 + i)})`; for (let j = 0; j < 10; j++) { g.fillRect(Math.round(x), Math.round(y), 1, 1); x += hsh(i * 9 + j, 63) * 3 - 1.5; y -= 1 + hsh(i * 5 + j, 64); if (y < 8) break; } }
  for (let i = 0; i < 26; i++) { const per = 1.3 + hsh(i, 65), u = ((t + hsh(i, 66) * per) % per) / per; g.fillStyle = `rgba(200,255,230,${.8 * (1 - u)})`; g.fillRect(Math.round(hsh(i, 67) * w + Math.sin(u * 6 + i) * 2), Math.round(h - u * 64), 1, 1); }
  /* SKI: el brazo de éter sube desde abajo a la izquierda; la mano abierta, floja (no aprieta: no siente). Al escurrirse baja por su eje */
  const dx = -26 * cae, dy = 46 * cae + 5 * esc, H0 = [40 + dx, 104 + dy], W0 = [74 + dx, 50 + dy + tiembla];
  brazo(H0, W0, [7, 5], E, Eu, Eq);
  for (let k = 0; k < 5; k++) { const u = ((t * .6 + k / 5) % 1), q = [lerp(H0[0], W0[0], u), lerp(H0[1], W0[1], u)]; R(k % 2 ? Ee : Eq, q[0] - 1, q[1], 2, 1); }   /* las vetas que suben */
  const abre = t < A.escurre ? 0 : Math.min(1, esc * 2);
  disco(W0[0] + 2, W0[1] - 3, 5, E); disco(W0[0] + 2, W0[1] - 4, 3, Eu); R(Eq, W0[0] + 5, W0[1] - 7, 1, 5);
  [[-3, -1.1], [0, -1.35], [3, -1.6], [5.5, -1.9]].forEach(([ox, an], i) => { const a = an + abre * .25, L = 8 + (i === 1 || i === 2 ? 1 : 0), b0 = [W0[0] + 1 + ox * .8, W0[1] - 6], b1 = [b0[0] + Math.cos(a) * L * .55 + 2, b0[1] + Math.sin(a) * L];
    tubo(b0, b1, 1, E); R(Eq, b1[0], b1[1], 1, 1); R(Ee, b0[0] + 1, b0[1] - 2, 1, 1); });
  tubo([W0[0] + 6, W0[1] - 2], [W0[0] + 11, W0[1] - 6], 1, E);                                     /* el pulgar */
  /* PIM: de rodillas en el labio, el brazo baja desde arriba a la derecha (la manga de cota hasta el codo) y la mano rodea la muñeca de SKI */
  const baja = t >= A.escurre ? Math.min(7, esc * 12) : 0, cierra = t < A.escurre ? 0 : Math.min(1, esc * 1.8);
  const S0 = [146, -12], C0 = [120, 18 + baja * .4], M0 = [86 - aprieta, 44 + baja + tiembla];
  brazo(S0, C0, [9, 8], 'rgb(40,40,48)', 'rgb(84,86,98)', 'rgb(140,144,156)'); for (let k = 0; k < 14; k++) { const u = k / 14; R('rgb(120,124,136)', lerp(S0[0], C0[0], u) - 2 + (k & 1) * 3, lerp(S0[1], C0[1], u) + (k % 3) - 1); }
  disco(C0[0], C0[1], 7, 'rgb(52,52,62)');
  brazo(C0, M0, [6, 5], Pd, Pb, P);
  disco(M0[0], M0[1], 5, Pd); disco(M0[0] - .5, M0[1] - .5, 4, Pb); R(Pa, M0[0] - 2, M0[1] - 4, 3, 2); R(P, M0[0] - 1, M0[1] - 4, 1, 1);
  /* los dedos de Pim: por delante de la muñeca de SKI, cerrados alrededor; al escurrirse se cierran sobre nada */
  for (let i = 0; i < 4; i++) { const fx = M0[0] - 6 + i * 2.6, f0 = [fx, M0[1] + 2], L = 6 - cierra * 3 + aprieta, f1 = [fx - 2 - cierra * 2, f0[1] + L];
    tubo(f0, f1, 1, Pd); R(Pb, f0[0], f0[1] + 1, 1, Math.max(1, L - 2)); R(Pa, f0[0], f0[1], 1, 1); }
  tubo([M0[0] + 4, M0[1] - 1], [M0[0] + 1, M0[1] + 5 + cierra * 2], 1, Pd);                       /* el pulgar de Pim */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const k = Math.max(W / w, H / h); ctx.drawImage(c, Math.round((W - w * k) / 2), Math.round((H - h * k) / 2), Math.round(w * k), Math.round(h * k)); ctx.restore(); T0(); }

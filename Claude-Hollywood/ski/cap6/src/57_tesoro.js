/* =====================================================================
   SKI · capítulo 6 «Paga doble» · director D7 · 57_tesoro.js (prefijo tes)
   · sceneTesoroSK(t)   SKTES  406,25–496,75  el tesoro: detrás del tabique, la montaña de cosas perdidas, la Llave en el cepo, el Ratón dormido,
                        «¿Y lo tuyo? ¿Dónde acaba?», de puntillas, «Es vocacional», Ganga engancha la anilla, CLAC, el ojo, la persecución por el
                        hueco del tabique, el mordisco del ANTEBRAZO DERECHO, pfff, los botones por las molestias y el Ratón que los ordena
   · tesTiemposSK()     los instantes finos para la música ({ SKTES: {…} }; ver abajo)
   Tres sitios, los tres de E4 (29_tabique.js): el hueco del tabique de lado (tabDentroSK 'lado': la llegada, el eco y la persecución con el mordisco),
   el mismo hueco hacia el fondo (tabDentroSK 'nave': huyen hacia la cámara con el Ratón llenándolo entero) y el tesoro (tabTesoroSK).
   Los juguetes son de K3 (17_juguetes.js: jugRatonSK, jugCepoSK, jugUtilSK 'llave') y lo nuevo de SKI, de K4 (engancha, tira, correLlave,
   meteBrazo, echa, puntillas). Todo es función de t y de las marcas de 07_dialogos.js (SKTES.*): ni un segundo escrito a mano.
   Cada sitio tiene su ESTADO (dónde está cada uno en t: tesEstTesSK, tesEstPerSK) y la escena una LISTA DE PLANOS ([t0, 'plano', empuje]) que solo
   elige la cámara; así lo que pasa entre dos cortes casa.
   De noche (la lámpara se apagó en SKCOR.clic y no se enciende hasta SKREL.clic): o.dia 0; el velo del tabique no tiñe a los personajes, así que
   los juguetes llevan o.noche (TES_SK.N).
   Entrada (de SKROD, ENR_K_SK.rodapieFin): se fundieron a negro entrando en el agujero del rodapié; aquí salen de ese agujero (visto desde dentro, D.entrada)
   tras el fundido desde negro: SKI sin gorro ni tapete, con la bolsa de 12 botones (botonesSK).
   Continuidad (TES_SKK_SK): al acabar, SKI tiene la Llave a rastras (anilla en la mano izquierda), Brusca y Pliego con él, la bolsa vacía
   (botonesSK = 0), el antebrazo derecho de éter entero; el Ratón, abajo a la derecha del montón, ordenando botones por colores.
   ===================================================================== */
const TES_SK = { HUECO: 320, N: .3, V: 290, X0: 1000, ZS: 500, ZB: 530, ZP: 565, ZR: 640, CEPO: [0, 560, 1200], RATON: [0, 560, 1290], RFIN: [560, 620] };
const TES_SKK_SK = { final: { ski: [-320, 440], brusca: [-610, 430], pliego: [-130, 465], llave: 'suelo', raton: [560, 620] } };
const tesTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const tesEnSK = (t, a, b) => t >= a && t < b;
const tesNadaSK = () => {};
function tesPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : SKTES.END;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre de E4 ([x, z, ps, yc, sy, cz, cy, tx]), un objeto de cámara, o una función (t, P) que da uno de los dos;
   empuje lento hasta el corte (P.k) y o.tiembla (px de 720) */
function tesCamSK(t, P, C, o = {}) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? tabCamSK(c0) : { ...c0 }, k = lerp(1, P.k, sm(P.u));
  const q = { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; const sh = o.tiembla || 0; if (sh > .01) { q.tx += Math.sin(t * 71) * sh * 1.4; q.ty += Math.cos(t * 57) * sh; } return q; }
function tesLineaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .25) return d; return null; }
function tesVeloSK(a, col = '4,6,12') { if (a < .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${Math.min(1, a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* una onomatopeya en el mundo (encima de todo): CLAC, CRAC, pfff */
function tesOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 16)), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 50 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w * .55, W - w * .55)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.1);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, o.borde ?? '#0c1222'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#fff');
  ctx.restore(); T0(); }
/* un destello en estrella (el filo de Ganga, la Llave) */
function tesDestelloSK(x, h, z, a, r = 26) { if (a < .02 || z - CAM.z < 15) return; const p = PJ(x, -h, z), s = PS(z), L = r * s * a, g = Math.max(1 / U, 2.4 * s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,240,200,${clamp(a)})`; ctx.fillRect(p[0] - L, p[1] - g / 2, L * 2, g); ctx.fillRect(p[0] - g / 2, p[1] - L, g, L * 2);
  ctx.fillStyle = `rgba(255,255,255,${clamp(a)})`; ctx.fillRect(p[0] - L * .25, p[1] - L * .25, L * .5, L * .5); ctx.restore(); }
/* un camino: P = [[x, z]…]; d = cm recorridos (en planta) → [x, z, dir] (dir 0 si va casi recto hacia el fondo) */
function tesLargoSK(P) { let L = 0; for (let i = 0; i < P.length - 1; i++) L += Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); return L; }
function tesRutaSK(P, d) { let acc = 0; for (let i = 0; i < P.length - 1; i++) { const dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1], L = Math.hypot(dx, dz);
    if (d <= acc + L || i === P.length - 2) { const u = clamp((d - acc) / Math.max(1e-6, L)); return [P[i][0] + dx * u, P[i][1] + dz * u, Math.abs(dx) < .35 * Math.abs(dz) ? 0 : Math.sign(dx)]; } acc += L; }
  return [P[0][0], P[0][1], 0]; }
const tesPasoSK = (id, anim, dt, lento) => typeof pasoSK === 'function' ? pasoSK(id, anim, Math.max(0, dt), { lento }) : Math.max(0, dt) * 60;
/* LA LLAVE (la de K3) con la anilla en A = [x, alto, z] y la caña hacia dv = [dx, dy] (unitario; y hacia arriba). sy: 1 de canto, .38 tumbada (vista desde
   arriba). Se alinea por la anilla con una pasada en vacío (jugUtilSK devuelve sus anclajes sin pintar si put_ no pinta). Respaldo: la de K4. */
function tesLlaveSK(put_, t, A, dv, o = {}) { const dir = dv[0] < 0 ? -1 : 1, rot = Math.atan2(-dv[1], Math.max(1e-4, Math.abs(dv[0])));
  if (typeof jugUtilSK !== 'function' || typeof ELENCO === 'undefined' || !ELENCO.jugLlave) { if (typeof skiLlaveSK === 'function') skiLlaveSK(put_, t, A[0], A[2], { y: A[1], dir: dv, zs: o.zs }); return null; }
  const q = { dir, rot, y: A[1], sy: o.sy ?? 1, noche: o.noche, zs: o.zs, a: o.a, sombra: false, pos: false }, R0 = jugUtilSK(tesNadaSK, 'llave', A[0], A[2], q);
  if (!R0 || !R0.anilla) return null; return jugUtilSK(put_, 'llave', A[0] + (A[0] - R0.anilla[0]), A[2], { ...q, y: A[1] + (A[1] - R0.anilla[1]) }); }
/* la Llave tumbada en el suelo: (x, z) el centro de la caña */
function tesLlaveSueloSK(put_, t, x, z, o = {}) { if (typeof jugLlaveGrandeSK === 'function') return jugLlaveGrandeSK(put_, t, x, z, { modo: 'suelo', dir: o.dir ?? 1, noche: o.noche, zs: o.zs }); return null; }
/* el Ratón y la utilería de K3 con guarda (si no están, nada: sus sitios siguen siendo los de E4) */
function tesRatonSK(put_, t, x, z, o) { if (typeof jugRatonSK !== 'function') return {}; return jugRatonSK(put_, t, x, z, { noche: TES_SK.N, ...o }) || {}; }
function tesRatonVacioSK(t, x, z, o) { if (typeof jugRatonSK !== 'function') return {}; return jugRatonSK(tesNadaSK, t, x, z, o) || {}; }
/* SKI con lo de siempre (skiEstadoSK) y la luz del sitio; la cara de la línea que dice */
const z6SK = s => s.z - CAM.z;
function tesSkiSK(put_, t, D, s) { if (!s) return null; const q = { ...s }; delete q.x; delete q.z; const ex = tesLineaSK('ski', t), w = { ...skiEstadoSK(t), ...(D.opcSK ? D.opcSK(s.x, s.z) : {}), ...q };
  if (w.bolsa === undefined && typeof botonesSK === 'function' && botonesSK(t) > 0) w.bolsa = botonesSK(t);   /* la bolsa de los 12 botones (la trae de SKROD; la vacía en SKTES.echa) */
  if (w.expr === undefined && ex && ex.face && ex.face.expr) w.expr = ex.face.expr; if (!w.expr) delete w.expr; if (q.y !== undefined) w.y = q.y; w.luz = 1; w.borde = { col: [255, 214, 150], a: .55, lado: 'arriba' }; if (s.halo !== false && z6SK(s) > 60) relHaloSK(put_, s.x, (w.y || 0) + 78, s.z + 5, .6); return skiSK(put_, t, s.x, s.z, w); }
function tesMonSK(put_, t, D, id, s) { if (!s || typeof monstruoSK !== 'function') return null; const q = { ...s }; delete q.x; delete q.z; const w = { ...(D.opcSK ? D.opcSK(s.x, s.z) : {}), ...q }; if (q.y !== undefined) w.y = q.y; w.luz = Math.max(w.luz ?? 1, .94);
  return monstruoSK(put_, t, id, s.x, s.z, w) || { cabeza: [s.x, 80, s.z] }; }
/* la y en pantalla de un punto del mundo (para POS) */
const tesPantSK = p => p ? toPx(PJ(p[0], -p[1], p[2]))[1] : H * .3;

/* =====================================================================
   EL TESORO (coordenadas de tabTesoroSK): quién está dónde en t
   La llegada por la izquierda (D.llegan) hasta el pie (D.suelo); SKI sube por la ladera izquierda (TES_SUBE: el D.camino de E4 empezando en su sitio del pie
   y alargado hasta el sitio de enganchar), primero andando (mientras habla con Grímr) y luego de puntillas; Brusca detrás, agachada; Pliego se va solo por la
   derecha y se sienta arriba en D.pliego. SKI engancha la anilla desde TES_ENG (la anilla de la Llave cae a 78 cm de él, la punta de Ganga).
   Al final, los tres al pie (TES_SKK_SK.final) y el Ratón abajo a la derecha (TES_SK.RFIN), contando, mirando y ordenando.
   ===================================================================== */
const TES_SUBE_SK = [[-700, 620], [-770, 760], [-780, 900], [-720, 1010], [-560, 1110], [-400, 1145], [-260, 1150]];
const TES_BSUBE_SK = [[-900, 560], [-850, 700], [-870, 850], [-830, 980], [-700, 1060], [-600, 1100]];
const TES_PSUBE_SK = [[-480, 640], [150, 650], [330, 830], [400, 1000], [430, 1100]];
/* lo que lleva andado SKI por la ladera: andando de ahorano + 0,75 a puntillas; de puntillas hasta quehaces; quieto mientras susurran; de puntillas hasta el sitio */
function tesSubeSKI(t) { const S = SKTES, t0 = S.ahorano + .75, t1 = S.puntillas - 2.2, t2 = S.quehaces - .1, t3 = S.vocacionalE + .1;
  const dA = tesPasoSK('ski', 'andar', Math.min(t, t1) - t0), dP1 = tesPasoSK('ski', 'puntillas', Math.min(t, t2) - t1, .5), dP2 = tesPasoSK('ski', 'puntillas', t - t3, .5);
  const fase = t < t0 ? 'pie' : t < t1 ? 'andar' : t < t2 ? 'puntillas' : t < t3 ? 'quieto' : 'puntillas';
  return { d: Math.min(tesLargoSK(TES_SUBE_SK), dA + dP1 + dP2), fase }; }
function tesEstTesSK(t) { const S = SKTES, Q = TES_SK, st = { cepo: { u: 0, llave: true }, respira: true, ordenado: 0 };
  /* SKI */ const sk = { anim: 'reposo', dir: 1 };
  if (t < S.ahorano + .75) { const d = tesPasoSK('ski', 'andar', t - S.montana); sk.x = Math.min(-700, -1150 + d); sk.z = 600 + 20 * tesTSK(sk.x, -900, -700); sk.anim = sk.x < -700 ? 'andar' : 'reposo';
    if (sk.anim === 'reposo' && t < S.acaba + .6) sk.anim = 'miraArriba';
    if (tesEnSK(t, S.brazo + .2, S.lotuyo + .4)) sk.dir = 1;
    if (tesEnSK(t, S.lotuyo + 1.1, S.ahorano + .2)) { sk.anim = 'miraMano'; sk.u = tesTSK(t, S.lotuyo + 1.1, S.lotuyo + 2.6); }
    if (t >= S.ahorano + .2) sk.dir = -1; }
  else if (t < S.engancha - 1.2) { const R = tesSubeSKI(t), p = tesRutaSK(TES_SUBE_SK, R.d); sk.x = p[0]; sk.z = p[1]; sk.dir = p[2] || 1;
    sk.anim = R.fase === 'andar' ? 'andar' : R.fase === 'puntillas' && R.d < tesLargoSK(TES_SUBE_SK) - 1 ? 'puntillas' : 'reposo'; if (sk.anim === 'puntillas') sk.lento = .5;
    if (R.fase === 'quieto') sk.dir = 1; }
  else { sk.x = TES_SUBE_SK[6][0]; sk.z = TES_SUBE_SK[6][1]; sk.dir = 1;
    if (t < S.desenvaina) sk.anim = 'reposo';
    else if (t < S.tira) { sk.anim = 'engancha'; sk.u = t < S.engancha ? .12 * tesTSK(t, S.desenvaina + .1, S.engancha) : lerp(.12, 1, sm(tesTSK(t, S.engancha, S.tira - .35))); }
    else if (t < S.clac + .45) { sk.anim = 'tira'; sk.t0 = S.tira; }
    else { sk.anim = 'tira'; sk.i = 0; sk.expr = 'alarma'; } }
  /* las runas de «Hace frío» (un destello) y de «...Hace polvo» (un parpadeo avergonzado) */
  const ru = Math.max(t >= S.frio ? 1.3 * Math.exp(-(t - S.frio) * 2.4) : 0, t >= S.polvo + .4 ? .55 * Math.exp(-(t - S.polvo - .4) * 3) * (Math.sin((t - S.polvo) * 30) > 0 ? 1 : .3) : 0); if (ru > .03) sk.runas = ru;
  st.ski = sk;
  /* BRUSCA: llega andando, mira; sube detrás de SKI (agachada cuando él va de puntillas) */
  const br = { anim: 'masticar', dir: 1 };
  if (t < S.ahorano + .75) { const d = tesPasoSK('brusca', 'andar', t - S.montana, .5); br.x = Math.min(-900, -1400 + d); br.z = 560; br.anim = br.x < -900 ? 'andar' : t < S.acaba ? 'mirar' : 'masticar'; br.lento = br.anim === 'andar' ? .5 : undefined; }
  else { const R = tesSubeSKI(t), Lb = tesLargoSK(TES_BSUBE_SK), d = clamp(R.d - 160, 0, Lb), p = tesRutaSK(TES_BSUBE_SK, d), anda = d > 0 && d < Lb - 1 && (R.fase === 'andar' || R.fase === 'puntillas');
    br.x = p[0]; br.z = p[1]; br.dir = p[2] || 1; br.anim = anda ? (R.fase === 'andar' ? 'andar' : 'agachada') : 'mirar'; br.lento = anda ? (R.fase === 'andar' ? .5 : .53) : undefined; }
  if (tesEnSK(t, S.clac, S.persecucion)) br.anim = 'mirar';
  st.brusca = br;
  /* PLIEGO: llega a saltitos; mira a SKI, mira el brazo; se va solo por la derecha y se sienta arriba (tesoro); con el CLAC, se cierra */
  const pl = { anim: 'reposo', dir: 1 };
  if (t < S.ahorano + 1.3) { const d = tesPasoSK('pliego', 'saltitos', t - S.montana, .7); pl.x = Math.min(-480, -950 + d); pl.z = 640; pl.anim = pl.x < -480 ? 'saltitos' : 'reposo'; pl.lento = pl.anim === 'saltitos' ? .7 : undefined;
    pl.dir = tesEnSK(t, S.brazo, S.brazo + .9) || tesEnSK(t, S.lotuyo, S.ahorano + 1.3) ? -1 : 1; }
  else { const Lp = tesLargoSK(TES_PSUBE_SK), d = Math.min(Lp, tesPasoSK('pliego', 'saltitos', t - S.ahorano - 1.3, .56)), p = tesRutaSK(TES_PSUBE_SK, d); pl.x = p[0]; pl.z = p[1]; pl.dir = p[2] || 1;
    if (d < Lp - 1) { pl.anim = 'saltitos'; pl.lento = .56; } else { pl.anim = 'tesoro'; pl.dir = -1; if (t >= S.clac) { pl.anim = 'asustado'; pl.t0 = S.clac; } } }
  st.pliego = pl;
  /* el cepo, la Llave y el Ratón */
  if (t >= S.clac) st.cepo.u = tesTSK(t, S.clac, S.clac + .1);
  if (t >= S.engancha + (S.tira - .35 - S.engancha) * .55) st.cepo.llave = false;
  if (t >= S.clac) st.respira = false;
  st.raton = { anim: 'duerme', x: Q.RATON[0], z: Q.RATON[2], y: Q.RATON[1], dir: -1 };
  if (t >= S.ojo) { st.raton.anim = 'abreOjo'; st.raton.u = tesTSK(t, S.ojo + .25, S.ojo + 1.5); }
  return st; }
/* EL FINAL, otra vez en el tesoro: el Ratón cuenta (abajo a la derecha), mira el cepo vacío y los mira; SKI le echa los botones; los ordena */
function tesEstFinSK(t) { const S = SKTES, Q = TES_SK, F = TES_SKK_SK.final, st = { cepo: { u: 1, llave: false }, respira: false, ordenado: sm(tesTSK(t, S.ordena + .15, S.END - .25)), fin: true };
  st.ski = { x: F.ski[0], z: F.ski[1], dir: 1, anim: 'reposo' };
  if (tesEnSK(t, S.bolsa, S.molestias)) { st.ski.anim = 'echa'; st.ski.u = t < S.echa ? .45 * sm(tesTSK(t, S.bolsa + .1, S.echa)) : lerp(.45, 1, tesTSK(t, S.echa, S.echa + 1.05)); st.ski.bolsa = botonesSK(S.echa - .01) || 12; }
  st.brusca = { x: F.brusca[0], z: F.brusca[1], dir: 1, anim: t < S.bolsa ? 'mirar' : 'masticar' };
  st.pliego = { x: F.pliego[0], z: F.pliego[1], dir: 1, anim: t < S.echa ? 'cerrado' : 'reposo' };
  st.llaveSuelo = [F.ski[0] - 125, F.ski[1] + 8];
  /* y se van (hacia el rellano, a la izquierda): SKI coge la Llave por la anilla y la arrastra; así empieza SKREL ('salen … con la Llave a rastras') */
  const tv = S.ordena + .5; if (t >= tv) { st.ski = { x: F.ski[0] - 60 - tesPasoSK('ski', 'arrastra', t - tv), z: F.ski[1], dir: -1, anim: 'arrastra', llaveMano: true }; st.llaveSuelo = null;
    st.brusca = { x: F.brusca[0] - tesPasoSK('brusca', 'andar', t - tv + .3, .5), z: F.brusca[1], dir: -1, anim: 'andar', lento: .5 };
    st.pliego = { x: F.pliego[0] - tesPasoSK('pliego', 'saltitos', Math.max(0, t - tv - .4), .9), z: F.pliego[1], dir: -1, anim: t > tv + .4 ? 'saltitos' : 'reposo', lento: .9 }; }
  const r = { x: Q.RFIN[0], z: Q.RFIN[1], y: 0, dir: -1, anim: 'cuenta' };
  if (t >= S.cuenta + 1.35) r.anim = 'mira';
  if (t >= S.echa + .9) r.anim = 'ordena';
  st.raton = r;
  return st; }
/* los doce botones que echa SKI: cada uno sale de la boca de la bolsa (R.sitio.cae) y cae a los pies del Ratón; desde ordena saltan a su fila */
function tesBotonesEchaSK(t, ini) { const S = SKTES, L = [], CI = [0, 8, 3, 2, 1, 4], O = TAB_TESORO_SK.ORDEN;
  for (let i = 0; i < 12; i++) { const t0 = S.echa + .5 + i * .05, a = t - t0; if (a < 0) continue; const h = q => hsh(i + 3.3, q + 17), dur = .55 + h(1) * .2, u = clamp(a / dur);
    const fin = [-150 + h(2) * 230, 0, 545 + h(3) * 90], x0 = ini[0], y0 = ini[1], z0 = ini[2];
    let x = lerp(x0, fin[0], u), z = lerp(z0, fin[2], u), y = lerp(y0, 0, u) + Math.sin(u * Math.PI) * (140 + h(4) * 80); if (u >= 1) { const b = a - dur; y += Math.max(0, Math.sin(Math.min(1, b / .22) * Math.PI)) * 14 * Math.exp(-b * 3); }
    const ord = sm(clamp((t - S.ordena - .15) / (S.END - .25 - S.ordena - .15) * 1.7 - h(5) * .7)), c = i % 6, j = 8 + Math.floor(i / 6);
    if (ord > 0) { const xg = O[0] - 259 + j * 74, zg = O[2] - 110 + c * 44; x = lerp(fin[0], xg, ord); z = lerp(fin[2], zg, ord); y = Math.sin(ord * Math.PI) * 46; }
    L.push({ x, y, z, ci: CI[c], u, ord, giro: a * 9 + i }); }
  return L; }
/* EL TESORO pintado con su reparto (st) y la cámara (cam); extra(put_, t, D, R) se pinta además */
let TES_N_SK = '';   /* el plano (para la luz) */
function tesTesoroSK(t, cam, st, extra) { camSet(cam); const S = SKTES, Q = TES_SK, R = {};
  const resp = st.respira ? tabRespiraSK(t) : false;
  tabTesoroSK(put, t, { dia: 0, respira: resp === false ? false : resp, ordenado: st.ordenado, items: (put_, tt, D) => { R.D = D;
    /* el cepo (con la Llave mientras no la engancha) y la Llave que se lleva Ganga */
    if (typeof jugCepoSK === 'function') R.cepo = jugCepoSK(put_, tt, Q.CEPO[0], Q.CEPO[2], { y: Q.CEPO[1], dir: -1, u: st.cepo.u, llave: st.cepo.llave, noche: Q.N });
    /* el Ratón */
    const r = st.raton; if (r) R.raton = tesRatonSK(put_, tt, r.x, r.z, { anim: r.anim, u: r.u, t0: r.t0, y: r.y ?? (D.altoSK ? D.altoSK(r.x, r.z) : 0), dir: r.dir, respira: resp === false ? undefined : resp, zs: r.zs });
    /* detrás de SKI, el montón se apaga un poco: que se le vea */
    { const k = { acaba: .3, miraSki: .42, lotuyo: .46, ahorano: .52, frio: .46, nofrio: .5, polvo: .5, puntillas: .3, poreso: .3, desenvaina: .4, engancha: .22, tira: .22, bolsa: .5, molestias: .46, cuenta: .2, echa: .2 }[TES_N_SK]; if (k && st.ski) put_(st.ski.z + 8, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(14,12,52,${k})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }); }
    /* los tres */
    R.ski = tesSkiSK(put_, tt, D, st.ski); R.brusca = tesMonSK(put_, tt, D, 'brusca', st.brusca); R.pliego = tesMonSK(put_, tt, D, 'pliego', st.pliego);
    /* la Llave cuando ya no está en la paleta: enganchada por la anilla (se levanta de canto y pivota sobre la punta), colgando de Ganga; o en el suelo, al final */
    if (!st.cepo.llave && !st.fin && R.ski && R.cepo) tesLlaveTesSK(put_, tt, R);
    if (st.ski && st.ski.llaveMano && R.ski && R.ski.llave) { const L = R.ski.llave; R.llave = tesLlaveSK(put_, tt, L.anilla, L.dir, { zs: L.zs, noche: Q.N }); }
    if (st.llaveSuelo) tesLlaveSueloSK(put_, tt, st.llaveSuelo[0], st.llaveSuelo[1], { noche: Q.N, dir: 1 });
    /* los botones que echa SKI */
    if (st.fin && t >= S.echa) { const ini = (R.ski && R.ski.sitio && R.ski.sitio.cae) || [st.ski.x + 18, 83, st.ski.z]; for (const b of tesBotonesEchaSK(tt, ini)) put_(b.z - .2, () => tabBotonDibSK(b.x, b.y, b.z, { ci: b.ci, tumbado: b.u >= 1 && b.ord <= 0 || b.ord >= 1, giro: b.giro, ap: .4 + .4 * Math.abs(Math.sin(b.giro)), k: 1.5 })); }
    if (extra) extra(put_, tt, D, R); } });
  return R; }
/* la Llave enganchada: de la paleta a la punta de Ganga (engancha → tira → cuelga) */
function tesLlaveTesSK(put_, t, R) { const S = SKTES, Lp = R.cepo.llave ? R.cepo.llave : null, pa = [-182, 620, 1200], pp = [-52, 620, 1200], tip = R.ski.llave ? R.ski.llave.anilla : (R.ski.punta || [R.ski.pies ? R.ski.pies[0] + 70 : -190, 640, 1150]);
  const tl = S.engancha + (S.tira - .35 - S.engancha) * .55; let A, P, sy;
  if (t < S.tira) { const u = sm(tesTSK(t, tl, tl + .35)); A = [lerp(pa[0], tip[0], u), lerp(pa[1], tip[1], u), pa[2]]; P = pp; sy = lerp(.38, 1, u); }
  else { const u = sm(tesTSK(t, S.tira, S.clac + .35)); A = [tip[0], tip[1], pa[2]]; const cuelga = [tip[0] + 30, tip[1] - 128, pa[2]]; P = [lerp(pp[0], cuelga[0], u), lerp(pp[1], cuelga[1], u), pa[2]]; sy = 1;
    const sw = t > S.clac + .35 ? Math.sin((t - S.clac) * 5) * Math.exp(-(t - S.clac - .35) * 1.6) * 22 : 0; P[0] += sw; }
  const dx = P[0] - A[0], dy = P[1] - A[1], L = Math.hypot(dx, dy) || 1; R.llave = tesLlaveSK(put_, t, A, [dx / L, dy / L], { sy, noche: TES_SK.N, zs: 1149.5 }); R.llaveA = A; }

/* =====================================================================
   LA PERSECUCIÓN Y EL MORDISCO (coordenadas de tabDentroSK 'lado': el hueco corre a lo ancho, corren hacia +x)
   SKI en z 500 delante, arrastrando la Llave (correLlave); Brusca delante de él (z 530, +280); Pliego detrás (z 565, −330), soltando botones por la tapa;
   el Ratón detrás de todos (z 640), galopando, cada vez más cerca. Desde atras Pliego se frena (pesado) y el Ratón se le echa encima; en boca abre la
   boca sobre él; SKI vuelve corriendo y mete el brazo derecho (meteBrazo, cuadro 8: su R.sitio.boca en la R.boca del Ratón, que muerde en crac).
   ===================================================================== */
function tesXsSK(t) { return TES_SK.X0 + TES_SK.V * (t - SKTES.persecucion); }
/* Pliego: a −330 de SKI; desde atras − 0,8 se frena en 1,3 s hasta 10 cm/s; quieto en boca */
function tesXpSK(t) { const S = SKTES, V = TES_SK.V, ta = S.atras - .8, D = 1.3, v1 = 10; if (t <= ta) return tesXsSK(t) - 330; const b = tesXsSK(ta) - 330, tau = Math.min(t, S.boca) - ta;
  return b + (tau <= D ? V * tau - (V - v1) * tau * tau / (2 * D) : V * D - (V - v1) * D / 2 + v1 * (tau - D)); }
/* el Ratón (x del centro del lomo; el hocico va a +514 galopando): detrás de SKI a una distancia que se acorta; desde atras, frena hasta tener la boca
   encima de Pliego (abreBoca: la boca a +474) */
const tesGapSK = t => lerp(660, 430, sm(tesTSK(t, SKTES.persecucion, SKTES.atras))) + 40 * Math.sin(t * 2.3);
function tesXrSK(t) { const S = SKTES, V = TES_SK.V, g = tesGapSK(t), xa = tesXsSK(S.atras) - tesGapSK(S.atras) - 514;
  if (t <= S.atras) return tesXsSK(t) - g - 514;
  const xf = tesXpSK(S.boca) - 474 + 10, T = S.boca - .25 - S.atras, u = clamp((t - S.atras) / T), d = xf - xa, v0 = V * T;
  return xa + v0 * (u - 2 * u * u + u * u * u) + d * (3 * u * u - 2 * u * u * u); }
const tesXsfSK = () => tesXrSK(SKTES.boca) + 458;            /* donde SKI mete el brazo (frente al Ratón, mirando a −x) */
function tesVueltaSK() { const S = SKTES, xf = tesXsfSK(), tl = S.vuelve + .45, vR = tesPasoSK('ski', 'correr', 1), V = TES_SK.V;   /* cuándo se da la vuelta: donde su ida y su vuelta se cruzan */
  return { tv: (xf + vR * tl - TES_SK.X0 + V * S.persecucion) / (V + vR), tl, xf, vR }; }
/* el salto: SKI pasa por encima de un botón de canto; [despega, cae]. El botón está en tesBotonSaltoSK (x, z), y se tumba cuando le pega la Llave */
const tesSaltoSK = () => [SKTES.persecucion + 5.35, SKTES.persecucion + 6.05];
function tesBotonSaltoSK(put_, t) { const [j0, j1] = tesSaltoSK(), m = (j0 + j1) / 2, x = tesXsSK(m) + 6, z = 506, u = tesTSK(t, m + .28, m + .5); if (t > j1 + 1.6) return;
  if (u < 1) tabBotonSK(put_, x + 40 * u, 0, z, { ci: 1, k: 1.9, giro: u * 1.2 }); else put_(z, () => tabBotonDibSK(x + 44, 2, z, { ci: 1, tumbado: true, k: 2.4 })); }
/* las chispas de la Llave contra las tablas */
function tesChispasSK(put_, t, R) { if (!R.ski || !R.ski.llave || !R.ski.pies) return; const x = R.ski.pies[0] - 118, z = TES_SK.ZS - 3; put_(z, () => { const s = PS(z); if (z - CAM.z < 40) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 16; i++) { const f = ((t * 4.2 + i * .381) % 1), h = q => hsh(i + Math.floor(t * 4.2 + i * .381) * 7, q), p = PJ(x - f * (60 + 90 * h(1)), -(6 + (50 + 60 * h(2)) * f * (1 - f) * 2.4), z), r = (3.4 - 2.4 * f) * s; ctx.fillStyle = `rgba(255,${200 - 90 * f | 0},${110 - 80 * f | 0},${1 - f})`; ctx.fillRect(p[0] - r * 1.6, p[1] - r / 2, r * 3.2, r); } ctx.restore(); }); }
function tesEstPerSK(t) { const S = SKTES, Q = TES_SK, st = {}, VU = tesVueltaSK();
  /* SKI */ const s = { z: Q.ZS, dir: 1, anim: 'correLlave', lento: tesPasoSK('ski', 'correLlave', 1) / Q.V };
  if (t < VU.tv) { s.x = tesXsSK(t); const [j0, j1] = tesSaltoSK();
    if (t >= j0 && t < j1) { const u = (t - j0) / (j1 - j0); s.anim = 'salta'; s.u = u; delete s.lento; s.y = 105 * Math.max(0, Math.sin(clamp((u - .12) / .74) * PI)); }
    else if (tesEnSK(t, j1 + .35, S.atras - .1)) s.anim = 'huyeMira';
    if (t > VU.tv - .42) { s.anim = 'derrapa'; s.u = tesTSK(t, VU.tv - .42, VU.tv); delete s.lento; delete s.y; } }
  else if (t < VU.tl) { s.x = VU.xf + VU.vR * (VU.tl - t); s.dir = -1; s.anim = 'correr'; s.z = lerp(Q.ZS, Q.ZR, sm(tesTSK(t, VU.tv, VU.tl))); delete s.lento; s.sinLlave = true; }
  else { s.x = VU.xf; s.z = Q.ZR; s.dir = -1; s.sinLlave = true; s.anim = 'meteBrazo'; s.u = 8 / 11 * sm(tesTSK(t, VU.tl, S.crac)); delete s.lento;
    if (t >= S.mastica) { s.u = lerp(8 / 11, 1, tesTSK(t, S.mastica, S.mastica + .35)); s.x = VU.xf + 70 * sm(tesTSK(t, S.mastica + .2, S.mastica + .7)); }
    if (t >= S.mastica + .7) { s.anim = 'miraMano'; s.u = tesTSK(t, S.mastica + .7, S.quieto + .8); s.x = VU.xf + 70; }
    if (t >= S.pfff) { s.anim = 'susto'; s.t0 = S.pfff + .05; delete s.u; }
    if (t >= S.retrocede + .5) { s.anim = 'reposo'; s.x = VU.xf + 70 - 8 * 2.6; }
    if (t >= S.comer + .4) { s.anim = 'miraMano'; s.u = tesTSK(t, S.comer + .4, S.comer + 2); }
    if (t >= S.asiente - .4) { s.anim = 'reposo'; s.dir = 1; } }
  st.ski = s;
  /* BRUSCA: delante; sale por la derecha; vuelve andando para asentir */
  const b = { z: Q.ZB, dir: 1, anim: 'embiste', lento: tesPasoSK('brusca', 'embiste', 1) / Q.V };
  if (t < S.boca + 2) b.x = tesXsSK(t) + 280; else { const xb = VU.xf + 330, ta = S.asiente - 4.4, d = tesPasoSK('brusca', 'andar', t - ta, .3); b.x = Math.max(xb, xb + 520 - d); b.dir = -1; b.anim = b.x > xb ? 'andar' : 'masticar'; b.lento = b.x > xb ? .3 : undefined;
    if (t >= S.asiente) { b.anim = 'asiente'; b.t0 = S.asiente; delete b.lento; } if (t < ta) b.x = 1e9; }
  st.brusca = b;
  /* PLIEGO: corre soltando botones; pesado; asustado debajo de la boca; se aparta cuando llega SKI */
  const p = { z: Q.ZP, dir: 1, anim: 'sueltaBotones', lento: tesPasoSK('pliego', 'sueltaBotones', 1) / Q.V, x: tesXpSK(t) };
  if (t >= S.atras - .8) { p.anim = 'pesado'; delete p.lento; }
  if (t >= S.boca - .1) { p.anim = 'asustado'; p.t0 = S.boca; }
  if (t >= VU.tl - .3) { p.x = tesXpSK(S.boca) + 110 * sm(tesTSK(t, VU.tl - .3, VU.tl + .15)); }
  if (t >= S.gusto) { p.anim = t >= S.asiente ? 'reposo' : 'cerrado'; p.dir = -1; }
  st.pliego = p;
  /* EL RATÓN */ const r = { z: Q.ZR, dir: 1, anim: 'persigue', x: tesXrSK(t) };
  if (t >= S.boca) { r.anim = 'abreBoca'; r.u = tesTSK(t, S.boca, S.boca + .7); r.x = tesXrSK(S.boca); }
  if (t >= S.crac - .2) { r.anim = 'muerde'; r.u = tesTSK(t, S.crac - .2, S.crac); r.zDientes = Q.ZR - .31; }
  if (t >= S.mastica) { r.anim = 'mastica'; r.t0 = S.mastica; delete r.u; delete r.zDientes; }
  if (t >= S.quieto) { r.anim = 'caraRara'; r.t0 = S.quieto; }
  if (t >= S.pfff) { r.anim = 'escupe'; r.t0 = S.pfff; }
  if (t >= S.retrocede) { r.anim = 'retrocede'; delete r.t0; r.x = tesXrSK(S.boca) - 150 * Math.min(t - S.retrocede, 2.4) - 30 * Math.max(0, t - S.retrocede - 2.4); }
  if (t >= S.retrocede + 3.4) r.anim = 'quieto';
  st.raton = r;
  return st; }
/* los botones que va soltando Pliego por la tapa (en el suelo del hueco: se quedan donde caen) */
function tesBotonesPliegoSK(put_, t, eje) { const S = SKTES, Q = TES_SK; const xmin = CAM.x - 1400, xmax = CAM.x + 1400;
  for (let i = 0; i < 80; i++) { const t0 = S.persecucion + .1 + i * .095; if (t0 > S.boca - .4 || t0 > t) break; const a = t - t0, h = q => hsh(i + 1.7, q + 31), xp = tesXpSK(t0) - 30 - h(1) * 40;
    if (eje === 'z') { /* en la nave (hacia el fondo) */ } else if (xp < xmin || xp > xmax) continue;
    const dur = .28, u = clamp(a / dur), al = a < dur ? 62 * (1 - u * u) : Math.max(0, Math.sin(Math.min(1, (a - dur) / .18) * Math.PI)) * 10 * Math.exp(-(a - dur) * 4), zb = Q.ZP + 10 + (h(2) - .5) * 60, xb = xp - (a < dur ? 0 : 0) - u * 30;
    put_(zb - .2, () => tabBotonDibSK(xb, al, zb, { ci: Math.floor(h(3) * 11), tumbado: a > dur + .2, giro: a * 12 + i, ap: .5 + .3 * h(4), k: .9 + h(5) * .3 })); } }
/* EL HUECO DEL TABIQUE pintado con su reparto (persecución / mordisco) */
function tesDentroSK(t, cam, st, o = {}, extra) { camSet(cam); const S = SKTES, Q = TES_SK, R = {};
  tabDentroSK(put, t, { dia: 0, entrada: t < S.persecucion ? TES_SK.HUECO : null, postes: o.postes, cosas: o.cosas, items: (put_, tt, D) => { R.D = D;
    const r = st.raton; if (r && Math.abs(r.x - CAM.x) < 3000) R.raton = tesRatonSK(put_, tt, r.x, r.z, { anim: r.anim, u: r.u, t0: r.t0, dir: r.dir, zDientes: r.zDientes, desfase: .3 });
    if (st.ski) { R.ski = tesSkiSK(put_, tt, D, st.ski); const L = R.ski && R.ski.llave; if (L && !st.ski.sinLlave) R.llave = tesLlaveSK(put_, tt, L.anilla, L.dir, { zs: L.zs, noche: Q.N }); }
    if (st.ski && st.ski.sinLlave) { /* la Llave se queda donde la soltó, tumbada */ const VU = tesVueltaSK(); tesLlaveSueloSK(put_, tt, tesXsSK(VU.tv) - 90, Q.ZS + 6, { noche: Q.N }); }
    if (st.brusca && st.brusca.x < 1e8) R.brusca = tesMonSK(put_, tt, D, 'brusca', st.brusca);
    if (st.pliego) R.pliego = tesMonSK(put_, tt, D, 'pliego', st.pliego);
    if (o.botones !== false) { tesBotonesPliegoSK(put_, tt); tesBotonSaltoSK(put_, tt); if (st.ski && !st.ski.y && !st.ski.sinLlave) tesChispasSK(put_, tt, R); }
    if (extra) extra(put_, tt, D, R); } });
  return R; }
/* LA NAVE: el mismo hueco hacia el fondo; huyen hacia la cámara (−z) y el Ratón de frente, de pared a pared */
function tesNaveSK(t, P) { const S = SKTES, Q = TES_SK, V = Q.V, t0 = P.a, zs = 900 - V * (t - t0), R = {};
  const c = tabCamSK([10, 900, lerp(2.5, 3.0, sm(P.u)), -120, 96, 420, -92]); c.z += zs - 900; camSet(c);
  tabDentroSK(put, t, { vista: 'nave', dia: 0, luz: 1.35, fondo: [112, 104, 168], items: (put_, tt, D) => {
    const gap = lerp(470, 330, tesTSK(t, t0, P.b)) + 30 * Math.sin(t * 3);
    R.raton = tesRatonSK(put_, tt, 0, zs + gap, { anim: 'persigue', vista: 'frente', bigotes: Q.ZR * 0 + 280, boca: 1 + Math.round(Math.sin(t * 5) * .5 + .5) });
    const sk = { x: 0, z: zs, dir: -1, anim: 'correLlave', lento: tesPasoSK('ski', 'correLlave', 1) / V }; R.ski = tesSkiSK(put_, tt, D, sk); const L = R.ski && R.ski.llave; if (L) R.llave = tesLlaveSK(put_, tt, L.anilla, L.dir, { zs: L.zs, noche: Q.N });
    R.brusca = tesMonSK(put_, tt, D, 'brusca', { x: 165, z: zs - 40, dir: -1, anim: 'embiste', lento: tesPasoSK('brusca', 'embiste', 1) / V });
    R.pliego = tesMonSK(put_, tt, D, 'pliego', { x: -150, z: zs + 120, dir: 1, anim: 'sueltaBotones', botones: .7, lento: tesPasoSK('pliego', 'sueltaBotones', 1) / V });
    /* los botones de Pliego, por el suelo del hueco */
    for (let i = 0; i < 30; i++) { const tb = t0 + i * .1; if (tb > t) break; const a = t - tb, h = q => hsh(i + 9.2, q + 5), zb = 900 - V * (tb - t0) + 120 + 20, u = clamp(a / .28), al = a < .28 ? 60 * (1 - u * u) : 0;
      if (zb - CAM.z < 40) continue; put_(zb - .2, () => tabBotonDibSK(-150 + (h(1) - .5) * 90, al, zb + u * 20, { ci: Math.floor(h(3) * 11), tumbado: a > .4, giro: a * 12 + i, k: .95 })); } } });
  return R; }

/* =====================================================================
   LOS PLANOS
   ===================================================================== */
let TES_K_SK = null;
function tesPlanosSK() { const S = SKTES; return TES_K_SK || (TES_K_SK = [
  [S.A, 'llegan', 1.03], [S.A + 1.55, 'catedral', 1.02], [S.montana, 'montana', 1.02], [S.llave, 'llave', 1], [S.raton, 'raton', 1], [S.acaba, 'acaba', 1.04],
  [S.brazo, 'miraSki', 1.03], [S.brazo + .9, 'brazo', 1.08], [S.lotuyo, 'lotuyo', 1.04], [S.ahorano, 'ahorano', 1.03], [S.frio, 'frio', 1.02], [S.nofrio, 'nofrio', 1.03], [S.polvo, 'polvo', 1.05],
  [S.puntillas, 'puntillas', 1.02], [S.sentado, 'sentado', 1.03], [S.quehaces, 'quehaces', 1.04], [S.vocacional, 'vocacional', 1.05], [S.cepo, 'cepo', 1], [S.poreso, 'poreso', 1.04],
  [S.desenvaina, 'desenvaina', 1.04], [S.engancha, 'engancha', 1.02], [S.tira, 'tira', 1.03], [S.clac, 'clac', 1], [S.clac + .7, 'eco', 1], [S.ojo, 'ojo', 1.06],
  [S.persecucion, 'corre1', 1], [S.persecucion + 1.7, 'pies', 1], [S.persecucion + 2.55, 'huyen', 1], [S.persecucion + 4.75, 'corre2', 1], [S.persecucion + 6.35, 'miraAtras', 1.06], [S.atras - .55, 'atras', 1], [tesVueltaSK().tv - .62, 'frena', 1], [tesVueltaSK().tv + .42, 'atras', 1], [S.boca, 'boca', 1.04], [S.vuelve, 'vuelve', 1],
  [S.crac, 'crac', 1], [S.eter, 'eter', 1.05], [S.mastica, 'mastica', 1], [S.quieto, 'quieto', 1.05], [S.pfff, 'pfff', 1], [S.retrocede, 'retrocede', 1.02], [S.gusto, 'gusto', 1.03],
  [S.comer, 'comer', 1.04], [S.asiente, 'asiente', 1.03], [S.cuenta, 'cuenta', 1.02], [S.bolsa, 'bolsa', 1.03], [S.echa, 'echa', 1], [S.molestias, 'molestias', 1.03], [S.ordena, 'ordena', 1.03]]); }
/* dónde va cada plano: 'tes' (el tesoro), 'den' (el hueco de lado), 'nave' */
const TES_SITIO_SK = { llegan: 'den', catedral: 'den', eco: 'den', corre1: 'den', pies: 'den', miraAtras: 'den', corre2: 'den', atras: 'den', frena: 'den', boca: 'den', vuelve: 'den', crac: 'den', eter: 'den', mastica: 'den', quieto: 'den', pfff: 'den', retrocede: 'den', gusto: 'den', comer: 'den', asiente: 'den', huyen: 'nave' };
/* la cámara de cada plano en el tesoro (encuadres [x, z, ps, yc, sy, cz, cy] como los de TAB_ENC_SK.tesoro) */
const tesSigueSK = (st, who, ps, dy = 105, d = 330, sy = 20) => { const s = st[who], y = s.y ?? tabTesoroAltoSK(s.x, s.z); return [s.x, s.z, ps, -(y + dy), sy, s.z - d, -(y + dy)]; };
const TES_CAM_TES_SK = {
  montana: (t, P) => tabCamSK([-620, 900, .95, -300, 70, -300, -170], [-580, 920, 1.0, -360, 90, -280, -240], sm(P.u)),
  llave: (t, P) => tabCamSK([-480, 1050, 1.4, -380, 90, 0, -300], [-160, 1200, 2.7, -612, 30, 520, -650], sm(P.u)),
  raton: (t, P) => tabCamSK([-160, 1200, 2.7, -612, 30, 520, -650], [0, 1250, .5, -440, 60, -950, -300], 1 - Math.pow(1 - sm(P.u), 2)),
  acaba: [-610, 615, 2.25, -110, 90, 160, -60],
  miraSki: [-585, 630, 3.5, -70, 60, 360, -70],
  brazo: [520, 716, 2.6, -70, 40, 300, -120],
  lotuyo: [-600, 625, 3.0, -90, 50, 300, -85],
  ahorano: (t, P, st) => tesSigueSK(st, 'ski', 4.0, 100, 380),
  frio: (t, P, st) => tesSigueSK(st, 'ski', 2.6, 95, 330, 40),
  nofrio: (t, P, st) => tesSigueSK(st, 'ski', 3.4, 100, 360),
  polvo: (t, P, st) => tesSigueSK(st, 'ski', 3.0, 110, 360),
  puntillas: (t, P, st) => { const s = st.ski, y = tabTesoroAltoSK(s.x, s.z); return [s.x - 70, s.z, 1.8, -(y + 80), 40, s.z - 620, -(y + 90)]; },
  sentado: [430, 1100, 2.9, -610, 50, 650, -650],
  quehaces: (t, P, st) => tesSigueSK(st, 'ski', 3.4, 100, 380),
  vocacional: [430, 1100, 3.4, -610, 40, 760, -620],
  cepo: (t, P) => tabCamSK([0, 1200, 1.35, -600, 40, 250, -760], [-110, 1200, 1.75, -610, 40, 380, -720], sm(P.u)),
  poreso: [-230, 1160, 2.2, -660, 40, 500, -690],
  desenvaina: [-235, 1150, 3.2, -650, 30, 680, -660],
  engancha: [-300, 1170, 1.35, -600, 40, 200, -660],
  tira: [-200, 1180, 2.1, -625, 40, 480, -650],
  clac: [-110, 1200, 2.9, -625, 60, 560, -668],
  ojo: null, cuenta: [-60, 600, .82, -170, 90, -500, -330], bolsa: [-300, 440, 3.2, -95, 40, 120, -100], echa: [20, 560, 1.0, -140, 80, -330, -260],
  molestias: [-330, 450, 2.4, -110, 70, 0, -120], ordena: [-200, 630, 1.2, -30, 40, -220, -500] };
/* la cámara de cada plano en el hueco (lado) */
const TES_CAM_DEN_SK = {
  llegan: (t, P) => tabCamSK([420, 700, 1.5, -150, 40, 0, -110], [470, 680, 1.5, -190, 60, 0, -150], sm(P.u)),
  catedral: (t, P) => tabCamSK([420, 590, .9, -650, -160, 0, -40], [420, 590, .9, -950, -200, 0, -40], sm(P.u)),
  eco: (t, P) => tabCamSK([-200, 700, .8, -700, -140, 0, -40], [-200, 700, .8, -1250, -220, 0, -40], sm(P.u)),
  corre1: t => ({ ...tabCamSK([0, 520, lerp(2.3, 1.75, sm(tesTSK(t, SKTES.persecucion, SKTES.persecucion + 1.5))), -100, 130, -80, -70]), x: tesXsSK(t) - lerp(60, 190, sm(tesTSK(t, SKTES.persecucion, SKTES.persecucion + 1.5))) }),
  pies: t => ({ ...tabCamSK([0, 500, 4.6, -46, 40, 150, -42]), x: tesXsSK(t) - 72 }),
  miraAtras: t => ({ ...tabCamSK([0, 520, 3.3, -96, 0, 60, -84]), x: tesXsSK(t) - 130 }),
  corre2: t => ({ ...tabCamSK([0, 520, 1.7, -110, 120, -80, -66]), x: tesXsSK(t) - 170 }),
  atras: t => ({ ...tabCamSK([0, 560, 1.6, -130, 120, -100, -80]), x: lerp(tesXsSK(SKTES.atras) - 240, tesXpSK(SKTES.boca) - 60, sm(tesTSK(t, SKTES.atras, SKTES.boca))) }),
  frena: t => { const VU = tesVueltaSK(), x1 = tesXsSK(VU.tv); return { ...tabCamSK([0, 510, 3.6, -84, 40, 90, -72]), x: t < VU.tv ? lerp(tesXsSK(t) - 40, x1 - 30, sm(tesTSK(t, VU.tv - .4, VU.tv))) : x1 - 30 }; },   /* se da cuenta, clava los talones, suelta la Llave y vuelve */
  boca: () => tabCamSK([tesXpSK(SKTES.boca) - 20, 600, 2.3, -130, 70, 120, -60]),
  vuelve: () => tabCamSK([tesXsfSK() + 60, 620, 1.9, -130, 90, 0, -80]),
  crac: () => tabCamSK([tesXsfSK() - 40, 640, 3.6, -110, 20, 300, -100]),
  eter: (t, P) => tabCamSK([tesXsfSK() - 10, 640, 4.6, -80, 10, 420, -85], [tesXsfSK() - 10, 640, 5.4, -95, 10, 460, -95], sm(P.u)),
  mastica: () => tabCamSK([tesXsfSK() - 160, 640, 1.7, -160, 50, -20, -130]),
  quieto: null,
  pfff: () => tabCamSK([tesXsfSK() - 120, 640, 1.5, -150, 60, -60, -120]),
  retrocede: (t, P) => tabCamSK([tesXsfSK() - 280, 630, 1.15, -190, 70, -220, -140], [tesXsfSK() - 420, 630, 1.05, -200, 70, -260, -150], sm(P.u)),
  gusto: () => tabCamSK([tesXsfSK() + 60, 620, 2.6, -105, 40, 150, -100]),
  comer: (t, P) => tabCamSK([tesXsfSK() + 60, 620, 3.4, -115, 20, 300, -110], [tesXsfSK() + 70, 620, 3.8, -118, 20, 330, -112], sm(P.u)),
  asiente: () => tabCamSK([tesXsfSK() + 200, 600, 2.3, -100, 50, 150, -95]) };
/* dónde va el bocadillo en cada plano: H·.7 → arriba (lo que importa está abajo) · H·.25 → abajo */
const TES_POS_SK = { acaba: .7, miraSki: .7, lotuyo: .7, ahorano: .25, frio: .25, nofrio: .25, polvo: .25, quehaces: .25, vocacional: .25, poreso: .25, eter: .25, gusto: .7, comer: .7, asiente: .25, molestias: .7, bolsa: .25 };

function sceneTesoroSK(t) { const S = SKTES, Q = TES_SK, P = tesPlanoSK(t, tesPlanosSK()), n = P.n, sitio = TES_SITIO_SK[n] || 'tes'; TES_N_SK = n; let R = null;
  if (sitio === 'tes') {
    const st = t >= S.cuenta ? tesEstFinSK(t) : tesEstTesSK(t);
    let cam;
    if (n === 'ojo') { /* de cerca, el ojo que se abre: SKI pequeño delante, de espaldas a la cámara no: a un lado, con la Llave colgando */ const oj = [-321, 662, 1290];   /* el ojo del Ratón dormido (R.ojo de abreOjo, constante: no salta cuando aún no lo devuelve) */
      cam = tabCamSK([oj[0] - 50, oj[2], 3.6, -oj[1] + 4, 10, oj[2] - 640, -oj[1]]); }
    else { const C = TES_CAM_TES_SK[n], c0 = typeof C === 'function' ? C(t, P, st) : C; cam = tesCamSK(t, { ...P, n: 'x' }, { x: c0 }, { tiembla: n === 'clac' ? 9 * Math.exp(-(t - S.clac) * 5) * (t >= S.clac ? 1 : 0) : 0 }); }
    R = tesTesoroSK(t, cam, st, (put_, tt, D, R2) => {
      /* el destello del filo de Ganga al desenvainar y el de la Llave al aparecer en la cima */
      if (n === 'desenvaina' && R2.ski && R2.ski.punta) put_(CAM.z + 30, () => tesDestelloSK(R2.ski.punta[0], R2.ski.punta[1], R2.ski.punta[2], Math.max(0, Math.sin(tesTSK(t, S.desenvaina + .3, S.desenvaina + .9) * Math.PI)), 34));
      if (n === 'llave') put_(CAM.z + 30, () => tesDestelloSK(-140, 640, 1199, Math.pow(Math.max(0, Math.sin(tesTSK(t, S.llave + 1.2, S.llave + 2.2) * Math.PI)), 2), 40));
    });
    /* el CLAC y su eco */
    if (n === 'clac') tesOnoSK('CLAC', t, S.clac, 0, 690, 1200, { dur: .75, k: 4.2, max: 1.5, sube: 30, rot: -.08 });
    if (n === 'echa' || n === 'bolsa') {}
  } else if (sitio === 'nave') { R = tesNaveSK(t, P); }
  else { const st = n === 'eco' ? {} : t < S.persecucion ? tesEstLlegaSK(t) : tesEstPerSK(t);
    let cam; if (n === 'quieto') { const r = st.raton, Rv = tesRatonVacioSK(t, r.x, r.z, { anim: r.anim, t0: r.t0, dir: r.dir }), cb = Rv.cab || [r.x + 400, 300, r.z], hc = Rv.hocico || cb;
        cam = tabCamSK([lerp(cb[0], hc[0], .4) + 60, r.z, 2.4, -lerp(cb[1], hc[1], .5) + 10, 20, r.z - 520, -lerp(cb[1], hc[1], .5)]); }
    else { const C = TES_CAM_DEN_SK[n], c0 = typeof C === 'function' ? C(t, P) : C; cam = tesCamSK(t, { ...P, n: 'x' }, { x: c0 }, { tiembla: n === 'crac' ? 7 * Math.exp(-(t - S.crac) * 4) : 0 }); }
    const cierra = ['crac', 'eter', 'quieto', 'gusto', 'comer', 'asiente', 'boca', 'vuelve', 'mastica', 'pfff'].includes(n);
    R = tesDentroSK(t, cam, st, { postes: false, cosas: !cierra, botones: t >= S.persecucion }, (put_, tt, D, R2) => {
      /* el éter que sube por la manga: en el antebrazo de SKI (la mano y un palmo hacia el codo) */
      if (t >= S.crac && t < S.mastica + .4 && R2.ski && R2.ski.mano && typeof eterFxSK === 'function') put_(R2.ski.mano[2] - .5, () => eterFxSK(R2.ski.mano[0] + 14, R2.ski.mano[1] + 4, R2.ski.mano[2], S.crac + .05, { r: 9, dur: 2.6 }));
    });
    if (n === 'eco') { for (let k = 0; k < 4; k++) { const t0 = S.clac + .72 + k * .2; tesOnoSK('clac', t, t0, -200 + (k % 2 ? 160 : -120), 500 + k * 260, 720, { dur: .9, k: 1.2 - k * .2, sube: 90, a: 1 - k * .2, rot: k % 2 ? .08 : -.08, col: '#d8d0c0' }); } }
    if (n === 'crac' && R && R.ski && R.ski.mano) tesOnoSK('CRAC', t, S.crac, R.ski.mano[0] - 90, R.ski.mano[1] + 122, R.ski.mano[2], { dur: .9, k: 2.4, max: 1.5, sube: 24, rot: .1, col: '#e6dcff', borde: '#120a1c' });
    if (n === 'pfff' && R && R.raton && R.raton.boca) tesOnoSK('pfff', t, S.pfff + .35, R.raton.boca[0] + 60, R.raton.boca[1] + 40, R.raton.boca[2], { dur: .9, k: .9, sube: 20, rot: -.15 });
    if (n === 'crac') tesVeloSK(.55 * Math.exp(-(t - S.crac) * 9) * (t >= S.crac ? 1 : 0), '235,225,255');
  }
  /* los bocadillos */
  const pos = TES_POS_SK[n] ?? .7; POS.ski = POS.grimr = POS.pliego = H * pos;
  fadeTo('#000', 1 - tesTSK(t, S.A, S.A + .45)); fadeTo('#000', tesTSK(t, S.END - .35, S.END)); }
/* LA LLEGADA (en el hueco, de lado): salen del agujero del rodapié (x 0, z 850) uno a uno y echan a andar hacia la derecha y hacia la cámara */
function tesEstLlegaSK(t) { const S = SKTES, st = {}, sale = (t0, id, anim, lento, x1, z1) => { const X0 = TES_SK.HUECO, L = Math.hypot(x1 - X0, 830 - z1), d = Math.min(L, tesPasoSK(id, anim, t - t0, lento)), u = d / L;
    return { x: X0 + u * (x1 - X0), z: 830 - u * (830 - z1), dir: 1, anim: t < t0 ? 'reposo' : d < L ? anim : 'reposo', lento, a: clamp((t - t0) / .25) }; };
  st.brusca = sale(S.A - 1.1, 'brusca', 'andar', .45, 820, 540); st.ski = sale(S.A + .05, 'ski', 'andar', 1, 520, 600); st.pliego = sale(S.A + .55, 'pliego', 'saltitos', .8, 380, 690);
  if (t >= S.A + 1.55) st.ski.anim = st.ski.anim === 'reposo' ? 'miraArriba' : st.ski.anim;
  if (st.brusca.a <= 0) st.brusca = null; if (st.ski.a <= 0) st.ski = null; if (st.pliego.a <= 0) st.pliego = null;
  return st; }

/* =====================================================================
   LOS TIEMPOS PARA LA MÚSICA: tesTiemposSK() → { SKTES: {…} }
   llegan (salen del agujero) · montana (el brillo del tesoro) · llave (el destello) · raton (se descubre el Ratón; respira con tabRespiraSK(t)) ·
   brazo (el inserto del brazo de porcelana) · frio (el destello de runas) · puntillas · sentado (Pliego se sienta: botones) · desenvaina (el filo) ·
   gancho (Ganga engancha la anilla) · tira · clac (el CEPO) · eco: [t…] (los cuatro rebotes del clac por la pared) · ojo (se abre) ·
   persecucion · nave (corte a la nave: el Ratón de frente) · vuelta (corte otra vez de lado) · frena (Pliego empieza a quedarse atrás) · boca ·
   vuelve (SKI se da la vuelta) · mete (el brazo en la boca) · crac · mastica · pfff · retrocede · botonesPliego: [t…] (cada botón que toca el suelo) ·
   bolsa · echa: [t…] (cada uno de los doce botones que cae a los pies del Ratón) · ordena (empiezan a saltar a sus filas)
   ===================================================================== */
function tesTiemposSK() { const S = SKTES, VU = tesVueltaSK(), r = v => +v.toFixed(2), T = {
    llegan: r(S.A - .2), montana: r(S.montana), llave: r(S.llave + 1.6), raton: r(S.raton), brazo: r(S.brazo + .9), frio: r(S.frio), puntillas: r(S.puntillas), sentado: r(tesSentadoSK()),
    desenvaina: r(S.desenvaina + .6), gancho: r(S.engancha + (S.tira - .35 - S.engancha) * .55), tira: r(S.tira), clac: r(S.clac), eco: [0, 1, 2, 3].map(k => r(S.clac + .72 + k * .2)), ojo: r(S.ojo + .25),
    persecucion: r(S.persecucion), nave: r(S.persecucion + 2.55), vuelta: r(S.persecucion + 4.75), frena: r(S.atras - .8), boca: r(S.boca), vuelve: r(VU.tv), mete: r(VU.tl), crac: r(S.crac),
    mastica: r(S.mastica), pfff: r(S.pfff + .35), retrocede: r(S.retrocede), bolsa: r(S.bolsa), ordena: r(S.ordena + .15) };
  T.botonesPliego = []; for (let i = 0; i < 80; i++) { const t0 = S.persecucion + .1 + i * .095; if (t0 > S.boca - .4) break; T.botonesPliego.push(r(t0 + .28)); }
  T.echa = []; for (let i = 0; i < 12; i++) T.echa.push(r(S.echa + .5 + i * .05 + .55 + hsh(i + 3.3, 18) * .2));
  return { SKTES: T }; }
/* el instante en que Pliego se sienta arriba (para la música) */
function tesSentadoSK() { const S = SKTES, Lp = tesLargoSK(TES_PSUBE_SK), v = tesPasoSK('pliego', 'saltitos', 1, .56); return S.ahorano + 1.3 + Lp / Math.max(1, v); }

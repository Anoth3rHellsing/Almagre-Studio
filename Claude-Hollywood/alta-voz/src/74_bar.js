/* =====================================================================
   ALTA VOZ · LAS DIEZ Y UNO (epílogo, 22:00, un mes después) · agente G2 · prefijo dyu…AV («diez y uno»)
   sceneBarAV (AVBAR, 1565,2–1651,6). El Bar Tequila (barMQ, el mismo de «Las diez» de F1), de noche y templado: ya no hay prisa.
   Ramiro en su taburete con su vaso con gas. Doña Paz entra con Artabán montado en el moño, da un botecito junto a la barra y lo deja en
   un posavasos, al lado de Ramiro; luego se va a la mesita de la ventana, donde la espera Tequila con dos tazas y una vela. Es la primera vez
   que Artabán habla en la película.

   PLANO A PLANO (los cortes, en DYU_T_AV.K; los planos, en dyuCamAV):
     sala      la sala entera a las diez (el reloj parado arriba; la ventana sin lluvia, con estrellas); Ramiro solo, bebe un sorbo · Paz entra
     deja      plano medio: Paz llega, bota, y el rey baja de su moño al posavasos; ella se va a la mesa
     dos       el pato grande y el rey diminuto, a la altura de la barra, en silencio
     rey       «Sinergia fue mi mayor error, agente.» (contraplano a su altura)
     ram       Ramiro no contesta: mira su vaso
     rey       «La construí desde un cajón. Con rabia. Y con acero.»
     vaso      inserto: el vaso en el ala de Ramiro, las burbujas que suben («Para que nada se olvidara…»)
     dosB      los dos («A aquella máquina le dejé una sola orden: que nada cambie.»)
     reloj     inserto: el reloj parado a las diez; el segundero rojo lo intenta y no puede («…Y me obedeció sesenta años.»)
     rey       «No pensé en la gente. Pensé en los cajones.» (baja la vista)
     mesa      Paz teje y Tequila la mira, a la luz de la vela («Almagre tiene alma… Tiene amor.», en off)
     rey       «Todo lo que Rejilla quería controlar.»
     ram       Ramiro escucha («¿cómo se controla lo que uno siente?»)
     ventana   inserto: la ventana sin lluvia: cielo limpio, estrellas, la luna, los cercos secos de las gotas («…desayunar temprano?»)
     rey       «¿…lo que cada uno hace en su casa?» y la pausa, empujando muy despacio
     ram       «No se controla.» · rey «…No.» · dosC «Se cuida.» (y un sorbo; el gas de su vaso ya casi se ha ido)
     barra     Tequila, ya detrás de la barra, desliza dos vasos: uno grande y un dedal (el dedal, que pesa menos, frena antes: delante del rey)
     vasos     inserto: el vaso grande y el dedal, los dos con su lenteja («Un vaso. Con gas.»)
     rey       «Del estanque.» (feliz; alza el cetro, como quien brinda)
     sonrie    Ramiro CASI sonríe: el párpado de abajo sube un píxel y la comisura del pico, otro; luego se baja el ala de la fedora
     teqMira   Tequila, en la otra punta de la barra, se yergue y mira el reloj (las orejas)
     tac       el reloj: un segundo de silencio y EL TAC: la aguja grande salta a las diez y uno (con su rebote y un soplo de polvo) y
               el segundero rojo, por fin, echa a andar
     final     de la esfera, que ya anda, la cámara baja hasta la barra: los tres, Ramiro con el ala de la fedora bajada, el rey feliz
               y Tequila con las orejas arriba («Aquella noche, en mi bar, fueron las diez…»)
     fuera     la plaza de noche, despejada: el neón TEQUILA, la ventana encendida, las estrellas; la grúa sube despacio
               («…y luego, por primera vez, las once.») y funde a negro para que entre la canción
   LO QUE USA (todo con guarda y respaldo): barMQ, BAR_MQ, barPlanoMQ, barNeonLetrasMQ, barVentanaMQ/barHiloMQ (los calla y los repinta
     en la lista de profundidad, como hace F1), tequilaMQ, ramiroMQ, vasoBarMQ, teqCosaMQ, patJuntasCV, plazaMQ, tonoPlazaMQ (Panorama);
     vecTP (paz, rey); SON_AV.AVBAR (C4: vasos, tac, reloj; si no está, las marcas: el tac en reloj + 1,5).
   LO QUE PUBLICA: IMG_AV.AVBAR = { cortes, paz: { bota, rey }, vasos: [empuja (sale el grande), sale el dedal, para el dedal, para el vaso],
     sorbos, sonrie, sombrero, intentos (el segundero que lo intenta, en el inserto del reloj), tac, tics (el segundero que anda) }. Y sceneBarAV.
   LO QUE LEE DE SON_AV.AVBAR (C4; cada clave con respaldo y comprobada, porque se rueda a la vez): posavasos (el rey cae en el posavasos) ·
     pasosPaz [t…] (sus pasos hasta la silla: le botan y le cambian las patas en cada uno) · sillaPaz (se sienta) · vasos ([empuja, para el dedal,
     para el vaso] o [[sale, para] del grande, [sale, para] del dedal]) · intentos [t…] · tac (el minutero) · reloj [t…] (los tics del segundero
     después del tac; o un número: desde cuándo anda, uno por segundo).
   Todo es función de t; sin ctx.filter y sin estado entre cuadros (solo lienzos reutilizados —el mapa de luz, DYU_LM_AV; el pulso, DYU_PULSO_AV— y la
   tabla de tiempos, DYU_T_AV). La precarga (LOAD_AV, al final) pinta un cuadro de cada plano durante la carga.
   ===================================================================== */

/* LOS SITIOS (cm; la cámara mira hacia +z; las alturas, hacia arriba). La barra de barMQ va de x −260 a 260 (z 675…730) y su tablero queda a 104.
   RAM: el taburete de Ramiro (asiento a 62; mira a la derecha, al rey). REY: el posavasos, en el tablero, a la derecha del pico de Ramiro.
   VASO y DEDAL: dónde se paran los dos que desliza Tequila (de OTRA, la otra punta). TEQ: Tequila en su tarima (y 80). MESA: la mesita de la
   ventana (barMQ con lleno): PAZ y TEQM, sus sillas (asiento a 46). La reloj: el de la pared (BAR_MQ.dentro.reloj) */
const DYU_AV = { TOP: 104, RAM: [-20, 640], REY: [26, 681], POSA: 5.5, VASO: [2, 679], DEDAL: [18, 678], OTRA: 196, TEQ: [40, 790, 80],
  MESA: [270, 470], PAZ: [220, 474, 46], TEQM: [322, 474, 46], RELOJ: [20, 262], R0: 19, GRIS: .2, TONO: { tone: [250, 236, 224], vig: .8 },
  PAZ_RUTA: [[.35, 430, 612], [2.35, 74, 652]], PAZ_MESA: [[0, 74, 652], [.8, 214, 524], [1, 220, 474]] };

/* ===================================================================== AYUDAS ===================================================================== */
const dyuR2AV = v => Math.round(v * 100) / 100;
/* SON_AV.AVBAR[k] (C4, 80_musica4.js: se lee al dibujar), o el de reserva */
function dyuSonAV(k, def) { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV.AVBAR : null; } catch (e) { Z = null; }
  const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
/* el instante en que empieza una palabra de la línea que empieza en t0 (con los tiempos de letra de bocPrep: d.rev) */
function dyuPalabraAV(t0, w) { if (typeof DLG === 'undefined') return t0; const d = DLG.find(q => Math.abs(q.t - t0) < .03); if (!d) return t0; const i = d.txt.indexOf(w); if (i < 0) return t0;
  return d.rev && d.rev[i] != null ? t0 + d.rev[i] : t0 + i / 15; }
/* la cámara: el punto (xs, altura h, z) cae en pantalla en (0, sy) (unidades de alto 1000, + hacia abajo) con ps unidades por cm ahí;
   la cámara, en (cx, altura ch, cz) */
const dyuCam0AV = (xs, z, ps, h, sy, cx, cz, ch) => ({ x: cx, y: -ch, z: cz, zoom: ps * (z - cz) / FOC, ty: sy + (h - ch) * ps, tx: -(xs - cx) * ps });
const dyuMezAV = (A, B, e) => ({ x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), z: lerp(A.z, B.z, e), zoom: lerp(A.zoom, B.zoom, e), tx: lerp(A.tx ?? 0, B.tx ?? 0, e), ty: lerp(A.ty ?? 0, B.ty ?? 0, e) });
/* el plano que toca: K = [[t0, nombre], …] → { n, a, b } */
function dyuCorteAV(t, K, fin) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : fin, i }; }
/* la y en pantalla (px) de un punto del mundo: para los bocadillos */
const dyuYAV = (x, h, z) => z - CAM.z < 15 ? H * .3 : toPx(PJ(x, -h, z))[1];
/* algo pequeño dibujado en cm: el origen donde apoya (x, altura y, z), la y del lienzo hacia abajo; fn(g, u) con u = px por cm */
function dyuEnAV(x, y, z, k, fn) { if (z - CAM.z < 15) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.scale(u, u); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; fn(ctx, u); ctx.restore(); T0(); }
/* un deslizamiento por la barra: de x0 a x1 en dur segundos desde t0, frenando (como cosDeslizaMQ) */
function dyuDeslizaAV(t, t0, x0, x1, dur) { const q = clamp((t - t0) / dur), e = 1 - (1 - q) * (1 - q); return { x: lerp(x0, x1, e), q, v: t < t0 || q >= 1 ? 0 : 2 * (1 - q), parado: q >= 1, ap: t - t0 - dur }; }

/* ===================================================================== LOS TIEMPOS Y EL MONTAJE ===================================================================== */
let DYU_T_AV = null;
function dyuTiemposAV() { if (DYU_T_AV) return DYU_T_AV; const S = AVBAR, r2 = dyuR2AV, A = S.A;
  const T = { paz0: r2(A + DYU_AV.PAZ_RUTA[0][0]), pazLlega: r2(A + DYU_AV.PAZ_RUTA[1][0]) };
  /* Paz: bota junto a la barra y el rey cae en el posavasos (SON_AV.AVBAR.posavasos); sus pasos hasta la silla (pasosPaz) y se sienta (sillaPaz) */
  let posa = dyuSonAV('posavasos', null), pasos = dyuSonAV('pasosPaz', null), silla = dyuSonAV('sillaPaz', null); if (!(typeof posa === 'number' && Number.isFinite(posa))) posa = r2(T.pazLlega + .9);
  if (Array.isArray(pasos)) pasos = pasos.filter(v => typeof v === 'number' && Number.isFinite(v)); if (Array.isArray(pasos) && !pasos.length) pasos = null; if (!(typeof silla === 'number' && Number.isFinite(silla) && silla > posa)) silla = null;
  T.reyBaja = [r2(posa - .45), posa]; T.bota = [r2(posa - .65), r2(posa + .05)]; T.pazVa = Array.isArray(pasos) ? r2(pasos[0] - .05) : r2(posa + .5);
  T.pasos = Array.isArray(pasos) ? pasos : Array.from({ length: 5 }, (_, k) => r2(T.pazVa + .05 + k * .55)); T.pazSienta = typeof silla === 'number' ? silla : r2(T.pazVa + 2.85);
  T.sorbos = [[r2(A + 1.6), r2(A + 2.7)], [r2(S.secuidaE - .3), r2(S.secuidaE + .55)]];
  /* los vasos: C4 (SON_AV.AVBAR.vasos) o el respaldo; el dedal (que pesa menos) frena antes, delante del rey; el vaso grande sigue hasta Ramiro */
  /* (C4 los da como [empuja, para el dedal, para el vaso] o como [[sale, para] del grande, [sale, para] del dedal]; si no, el respaldo) */
  const vs = dyuSonAV('vasos', null), fin_ = v => typeof v === 'number' && Number.isFinite(v); T.empuja = r2(S.vasos + .25); T.durDedal = 1.0; T.durVaso = 1.3;
  if (Array.isArray(vs) && Array.isArray(vs[0])) { const [g, d] = vs; if (fin_(g[0])) T.empuja = g[0]; if (fin_(g[1]) && g[1] > T.empuja) T.durVaso = r2(g[1] - T.empuja); if (d && fin_(d[0])) T.saleDedal = d[0]; if (d && fin_(d[1]) && d[1] > (T.saleDedal ?? T.empuja)) T.durDedal = r2(d[1] - (T.saleDedal ?? T.empuja)); }
  else if (Array.isArray(vs) && fin_(vs[0])) { T.empuja = vs[0]; if (fin_(vs[1]) && vs[1] > vs[0]) T.durDedal = r2(vs[1] - vs[0]); if (fin_(vs[2]) && vs[2] > vs[0]) T.durVaso = r2(vs[2] - vs[0]); }
  else if (fin_(vs)) T.empuja = vs;
  if (!(T.saleDedal >= T.empuja)) T.saleDedal = T.empuja; T.paraDedal = r2(T.saleDedal + T.durDedal); T.paraVaso = r2(T.empuja + T.durVaso);
  T.teqVuelve = r2(S.nosecontrola - .5);
  /* la casi sonrisa (en el plano de Ramiro): la comisura, luego el párpado; el ala de la fedora, abajo */
  let sn = dyuSonAV('sonrie', S.sonrie); if (Array.isArray(sn)) sn = sn[0]; if (!(typeof sn === 'number' && Number.isFinite(sn))) sn = S.sonrie; T.sonrie = [r2(sn + .2), r2(sn + .6)]; T.sombrero = r2(T.sonrie[0] + 1.25);
  /* el reloj: el segundero lo intenta (sin tac) en el inserto del reloj; el tac del minutero; luego, el segundero anda */
  T.intentos = dyuSonAV('intentos', []).filter(v => typeof v === 'number' && Number.isFinite(v)); if (!T.intentos.length) T.intentos = [r2(S.sesenta + .55), r2(S.sesenta + 1.75)];
  T.tac = dyuSonAV('tac', null); if (!(typeof T.tac === 'number' && Number.isFinite(T.tac))) T.tac = r2(S.reloj + 1.5);
  const rl = dyuSonAV('reloj', null); T.tics = Array.isArray(rl) ? rl.filter(x => typeof x === 'number' && x > T.tac) : Array.from({ length: 16 }, (_, k) => r2((typeof rl === 'number' && rl > T.tac ? rl : T.tac + 1) + k));
  T.mira = r2(S.reloj + .25);
  /* EL MONTAJE: [t0, plano] */
  T.K = [[A, 'sala'], [r2(A + 2.0), 'deja'], [r2(T.pazVa + 1.3), 'dos'], [r2(S.error - .14), 'rey'], [r2(S.errorE + .3), 'ram'], [r2(S.cajon - .14), 'rey2'],
    [r2(S.constara - .18), 'vaso'], [r2(S.orden - .16), 'dosB'], [r2(S.sesenta - .18), 'reloj'], [r2(S.gente - .18), 'rey3'], [r2(S.genteE + .75), 'mesa'],
    [r2(S.controlar - .2), 'rey4'], [r2(S.siente - .17), 'ram2'], [r2(S.temprano - .15), 'ventana'], [r2(S.casa - .18), 'rey5'], [r2(S.nosecontrola - .27), 'ram3'],
    [r2(S.no - .16), 'rey6'], [r2(S.secuida - .16), 'dosC'], [r2(T.empuja - .45), 'barra'], [r2(Math.max(T.paraVaso, T.paraDedal) + .3), 'vasos'], [r2(S.estanque - .18), 'rey7'],
    [r2(S.estanqueE + .2), 'sonrie'], [r2(S.reloj - .14), 'teqMira'], [r2(Math.max(S.reloj + .3, Math.min(S.reloj + .7, T.tac - 1.12))), 'tac'], [r2(Math.max(S.fueron - .25, T.tac + 1.2)), 'final'], [r2(S.once - .2), 'fuera']];
  T.K = T.K.filter(k => Number.isFinite(k[0])).sort((a, b) => a[0] - b[0]);
  if (typeof IMG_AV !== 'undefined') IMG_AV.AVBAR = { cortes: T.K.map(k => k[0]), paz: { bota: T.bota, rey: T.reyBaja[1] }, vasos: [T.empuja, T.saleDedal, T.paraDedal, T.paraVaso], sorbos: T.sorbos.map(s => s[0]),
    sonrie: T.sonrie[0], sombrero: T.sombrero, intentos: T.intentos, tac: T.tac, tics: T.tics.slice(0, 12) };
  return DYU_T_AV = T; }

/* LAS CÁMARAS: cada plano empuja muy despacio de A a B (lineal: casi sin movimiento). [xs, z, ps, h, sy, cx, cz, ch] */
const DYU_CAM_AV = {
  sala: [[-10, 880, 1.95, 128, 30, -30, -330, 150], [0, 860, 2.15, 124, 30, -16, -300, 148]],
  deja: [[38, 662, 4.5, 92, 20, 38, 262, 108], [34, 662, 4.8, 92, 20, 34, 272, 108]],
  dos: [[8, 662, 11, 102, -140, 6, 430, 116], [8, 662, 11.5, 102, -140, 6, 436, 116]],
  rey: [[26, 681, 28, 113, -110, 30, 545, 116], [26, 681, 30, 113, -110, 30, 549, 116]],
  ram: [[-6, 640, 13.5, 93, -40, -2, 500, 96], [-6, 640, 14.2, 93, -40, -2, 504, 96]],
  rey2: [[26, 681, 30, 113, -110, 34, 542, 118], [26, 681, 32, 113, -110, 34, 546, 118]],
  vaso: [[7, 638, 40, 85, 70, 9, 575, 88], [7, 638, 44, 85, 70, 9, 578, 88]],
  dosB: [[8, 670, 8.5, 104, -110, 2, 330, 118], [8, 670, 9.1, 104, -110, 2, 336, 118]],
  reloj: [[20, 960, 8.2, 262, -60, 20, 620, 238], [20, 960, 9.2, 262, -60, 20, 640, 240]],
  rey3: [[26, 681, 32, 114, -100, 30, 552, 118], [26, 681, 34, 114, -100, 30, 556, 118]],
  mesa: [[276, 474, 8.4, 88, -40, 280, 232, 100], [276, 474, 9, 88, -40, 280, 238, 100]],
  rey4: [[26, 681, 30, 113, -120, 38, 548, 111], [26, 681, 31, 113, -120, 38, 551, 111]],
  ram2: [[-6, 640, 14, 93, -40, -4, 505, 95], [-6, 640, 14.8, 93, -40, -4, 508, 95]],
  ventana: [[410, 960, 4.2, 177, 130, 400, 600, 170], [410, 960, 4.5, 177, 130, 402, 612, 172]],
  rey5: [[26, 681, 30, 114, -100, 30, 548, 117], [26, 681, 38, 115, -100, 30, 560, 117]],
  ram3: [[-6, 640, 15, 93, -40, -4, 510, 95], [-6, 640, 15.6, 93, -40, -4, 512, 95]],
  rey6: [[26, 681, 36, 114, -100, 30, 556, 117], [26, 681, 37, 114, -100, 30, 558, 117]],
  dosC: [[8, 662, 12, 102, -160, 6, 440, 116], [8, 662, 12.6, 102, -160, 6, 444, 116]],
  barra: [[72, 700, 7.0, 104, -20, 62, 330, 146], [72, 700, 7.3, 104, -20, 62, 336, 146]],
  vasos: [[14, 680, 24, 108, 10, 16, 556, 136], [14, 680, 25, 108, 10, 16, 559, 136]],
  rey7: [[26, 681, 30, 113, -110, 30, 548, 116], [26, 681, 31, 113, -110, 30, 550, 116]],
  sonrie: [[-10, 640, 17, 93, -10, -6, 530, 95], [-10, 640, 18, 93, -10, -6, 534, 95]],
  teqMira: [[180, 790, 12, 118, 20, 220, 560, 122], [180, 790, 12.6, 118, 20, 220, 566, 122]],
  tac: [[20, 960, 12, 262, -20, 20, 680, 250], [20, 960, 12.6, 262, -20, 20, 684, 250]],
  final: [[20, 960, 10, 262, -20, 20, 680, 246], [80, 700, 5.6, 110, -60, 70, 300, 135]] };
function dyuCamAV(t, P) { const C = DYU_CAM_AV[P.n] || DYU_CAM_AV.sala, u = seg(t, P.a, P.b), e = P.n === 'final' ? sm(seg(t, P.a + .4, P.b - .1)) : u;
  return dyuMezAV(dyuCam0AV(...C[0]), dyuCam0AV(...C[1]), e); }

/* ===================================================================== LA UTILERÍA ===================================================================== */
/* EL POSAVASOS: cartón crema con el filo rojo y un conejito pintado; (x, y, z) su centro, r su radio */
function dyuPosavasosAV(x, y, z, r) { if (z - r - CAM.z < 15) return; const n = 22, P = k => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return PJ(x + Math.cos(a) * r * k, -y, z + Math.sin(a) * r * k); });
  const borde = P(1), path = L => { ctx.beginPath(); L.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); };
  /* el canto (medio milímetro de cartón) y la cara */
  ctx.save(); ctx.translate(0, .35 * PS(z)); path(borde); ctx.fillStyle = 'rgb(150,120,96)'; ctx.fill(); ctx.restore();
  path(borde); ctx.fillStyle = 'rgb(238,226,200)'; ctx.fill(); path(P(.84)); ctx.strokeStyle = 'rgb(196,48,56)'; ctx.lineWidth = Math.max(.6 / U, .55 * PS(z)); ctx.stroke();
  path(P(.6)); ctx.strokeStyle = 'rgba(196,48,56,.5)'; ctx.lineWidth = Math.max(.5 / U, .25 * PS(z)); ctx.stroke(); }
/* EL DEDAL (el vaso del rey): un dedal de costura de plata, boca arriba, con sus hoyuelos, lleno de agua con gas y con una lenteja.
   (x, y, z): donde apoya; mide 2,2 de alto y 2 de boca */
function dyuDedalAV(t, x, y, z, o = {}) { const k = o.k ?? 1; dyuEnAV(x, y, z, k, (g, u) => { const lw = Math.max(.05, .8 / u), h = 2.2, r1 = 1.0, r0 = .78;
  g.fillStyle = 'rgba(10,10,20,.35)'; g.beginPath(); g.ellipse(.15, 0, 1.2, .26, 0, 0, TAU); g.fill();
  const cuerpo = () => { g.beginPath(); g.moveTo(-r1, -h); g.lineTo(-r0, -.45); g.quadraticCurveTo(-r0 * .8, 0, 0, 0); g.quadraticCurveTo(r0 * .8, 0, r0, -.45); g.lineTo(r1, -h); g.closePath(); };
  const gr = g.createLinearGradient(-r1, 0, r1, 0); gr.addColorStop(0, 'rgb(120,124,136)'); gr.addColorStop(.3, 'rgb(236,238,244)'); gr.addColorStop(.55, 'rgb(176,180,192)'); gr.addColorStop(1, 'rgb(96,100,112)');
  cuerpo(); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(30,30,40,.9)'; g.lineWidth = lw; g.stroke();
  /* los hoyuelos, en filas */ if (u > 6) { g.fillStyle = 'rgba(60,64,76,.55)'; for (let j = 0; j < 4; j++) { const yy = -.4 - j * .38, rr = lerp(r0, r1, (-yy - .45) / (h - .45)) * .8; for (let i = -2; i <= 2; i++) { const xx = i * rr * .36 + (j % 2) * .1; g.beginPath(); g.arc(xx, yy, .07, 0, TAU); g.fill(); } } }
  /* el ribete de la boca */ g.fillStyle = 'rgb(210,212,222)'; g.fillRect(-r1, -h, 2 * r1, .2); g.fillStyle = 'rgba(40,40,52,.6)'; g.fillRect(-r1 * .98, -h + .2, 2 * r1 * .98, .08);
  /* el agua, vista un poco desde arriba, con las burbujas que revientan y la lenteja */ g.fillStyle = 'rgba(150,214,240,.92)'; g.beginPath(); g.ellipse(0, -h, r1 * .9, .2, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < 5; i++) { const ph = ((t * (.9 + hsh(i, 41) * .8) + hsh(i, 42)) % 1 + 1) % 1, bx = (hsh(i, 43) - .5) * 1.3, by = -h - .05 - ph * .55; g.globalAlpha = 1 - ph; g.beginPath(); g.arc(bx, by, .05 + .04 * hsh(i, 44), 0, TAU); g.fill(); }
  g.globalAlpha = 1; if (o.lenteja !== false) { g.fillStyle = 'rgb(96,170,70)'; g.beginPath(); g.ellipse(.3 + Math.sin(t * .7) * .1, -h - .02, .2, .07, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(-r1 * .62, -h + .35, .12, h * .6); }); }
/* UN VASO CON GAS (vasoBarMQ, con guarda; si no, uno sencillo) */
function dyuVasoAV(t, x, y, z, o = {}) { if (typeof vasoBarMQ === 'function') return vasoBarMQ(x, y, z, { t, gas: 1, lenteja: true, ...o });
  dyuEnAV(x, y, z, o.k ?? 1, g => { g.fillStyle = 'rgba(170,220,240,.45)'; g.fillRect(-3.4, -9.5, 6.8, 9.5); g.strokeStyle = 'rgba(30,40,56,.9)'; g.lineWidth = .35; g.strokeRect(-3.4, -9.5, 6.8, 9.5); }); return null; }
/* LA MESITA DE LA VENTANA: dos tazas con su platito (de una sale vapor), la tetera de Tequila y una vela en un vaso rojo */
function dyuMesaCosasAV(t, x, z) { const y = 74.5;
  for (const [dx, dz, humo] of [[-20, -2, 1], [24, 2, 0]]) dyuEnAV(x + dx, y, z + dz, 1, g => { g.fillStyle = 'rgb(236,232,222)'; g.beginPath(); g.ellipse(0, 0, 5.2, 1.1, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(60,50,50,.6)'; g.lineWidth = .25; g.stroke();
    g.fillStyle = 'rgb(246,242,234)'; g.beginPath(); g.moveTo(-3, -4.6); g.lineTo(3, -4.6); g.quadraticCurveTo(2.8, -.3, 0, -.3); g.quadraticCurveTo(-2.8, -.3, -3, -4.6); g.fill(); g.stroke();
    g.strokeStyle = 'rgb(236,232,222)'; g.lineWidth = .6; g.beginPath(); g.arc(3.4, -2.8, 1.1, -1.3, 1.3); g.stroke(); g.fillStyle = 'rgb(150,96,60)'; g.beginPath(); g.ellipse(0, -4.6, 2.8, .5, 0, 0, TAU); g.fill();
    if (humo) for (let i = 0; i < 3; i++) { const ph = ((t * .35 + i / 3) % 1 + 1) % 1; g.strokeStyle = `rgba(255,255,255,${.28 * Math.sin(ph * PI)})`; g.lineWidth = .4; g.beginPath(); g.moveTo(-.6 + i * .6, -5 - ph * 7); g.quadraticCurveTo(.8 + Math.sin(t + i) * .8, -6.5 - ph * 7, -.4, -8 - ph * 7); g.stroke(); } });
  /* la tetera (detrás) */ dyuEnAV(x + 2, y, z + 8, 1, g => { g.fillStyle = 'rgb(180,70,60)'; g.beginPath(); g.ellipse(0, -5, 6.4, 5.2, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(150,56,48)'; g.fillRect(-2.2, -11.4, 4.4, 1.6); g.beginPath(); g.arc(0, -12, 1, 0, TAU); g.fill();
    g.strokeStyle = 'rgb(150,56,48)'; g.lineWidth = 1; g.beginPath(); g.moveTo(5.6, -6); g.quadraticCurveTo(9.4, -8, 9.8, -10.6); g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-2.4, -7, 1.6, 1, -.5, 0, TAU); g.fill(); });
  /* la vela, en su vaso rojo */ dyuEnAV(x - 2, y, z - 6, 1, g => { g.fillStyle = 'rgba(200,40,50,.85)'; g.beginPath(); g.moveTo(-2, -5); g.lineTo(2, -5); g.lineTo(1.8, 0); g.lineTo(-1.8, 0); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,200,170,.5)'; g.fillRect(-1.5, -4.6, .5, 4); const fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 7.3); g.fillStyle = 'rgb(255,226,150)'; g.beginPath(); g.ellipse(Math.sin(t * 5) * .15, -6.4, .5, 1.2 * fl, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(255,250,230)'; g.beginPath(); g.ellipse(0, -6.1, .22, .5, 0, 0, TAU); g.fill(); }); }
/* LAS AGUJAS DE PAZ: dos agujas que se cruzan y se mueven, con la tira de punto rosa (la próxima bufanda del rey) que cuelga */
function dyuAgujasAV(t, x, y, z, a = 1) { if (a <= .01) return; dyuEnAV(x, y, z, 1, g => { const w = Math.sin(t * 6.5) * .22; g.globalAlpha = a;
  g.fillStyle = 'rgb(244,138,178)'; g.beginPath(); g.moveTo(-3.2, -.5); g.lineTo(3.2, -.5); g.lineTo(2.6, 8.5); g.lineTo(-2.4, 8.2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(206,92,140,.9)'; g.lineWidth = .35; for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(-2.8, 1 + j * 2); g.lineTo(2.8, 1 + j * 2); g.stroke(); }
  for (const s of [-1, 1]) { g.save(); g.rotate(s * (.7 + w * s)); g.strokeStyle = 'rgb(214,176,96)'; g.lineWidth = .55; g.beginPath(); g.moveTo(0, 2); g.lineTo(0, -12); g.stroke(); g.fillStyle = 'rgb(214,176,96)'; g.beginPath(); g.arc(0, -12, .7, 0, TAU); g.fill(); g.restore(); } }); }

/* ===================================================================== EL RELOJ Y LA VENTANA ===================================================================== */
/* EL RELOJ DEL BAR (encima del que barMQ pinta en la pared, parado a las diez): la esfera, las doce marcas, la aguja corta en las diez, la larga
   en las doce hasta el TAC (entonces salta un minuto, con su rebote, y el reloj tiembla y suelta un soplo de polvo) y el segundero rojo (el de
   F1): antes del tac lo intenta y se vuelve (T.intentos); después, anda, un tic por segundo (T.tics) */
function dyuRelojAV(t, T) { if (typeof barPlanoMQ !== 'function' || typeof BAR_MQ === 'undefined') return; const D = BAR_MQ.dentro, [cx, ch] = D.reloj || DYU_AV.RELOJ, R0 = DYU_AV.R0, e = t - T.tac;
  /* el minuto: un salto con rebote; el temblor del reloj entero */
  const min = e < 0 ? 0 : 1 + (e < 1.2 ? .22 * Math.exp(-e * 9) * Math.cos(e * 46) : 0), tiembla = e >= 0 && e < .5 ? Math.sin(e * 90) * .022 * Math.exp(-e * 9) : 0;
  /* el segundero: antes, los intentos (sube un poco y vuelve); después, los tics, con un rebotito cada uno */
  let seg_ = 0; if (e < 0) { for (const t0 of T.intentos) { const d = t - t0; if (d >= 0 && d < .6) seg_ = Math.max(seg_, (d < .05 ? d / .05 : Math.exp(-(d - .05) * 8) * Math.cos((d - .05) * 24)) * .105); } }
  else { let n = 0, ult = null; for (const q of T.tics) if (t >= q) { n++; ult = q; } seg_ = n * TAU / 60; if (ult != null) { const d = t - ult; if (d < .25) seg_ += Math.exp(-d * 30) * Math.sin(d * 60) * .03; } }
  const hora = (10 + Math.min(1, min) / 60) / 12 * TAU, minuto = min / 60 * TAU;
  barPlanoMQ(cx, D.Z1 - 1.15, g => { g.translate(0, -ch); g.rotate(tiembla);
    g.fillStyle = 'rgb(44,36,30)'; g.beginPath(); g.arc(0, 0, R0 + 3, 0, TAU); g.fill(); g.fillStyle = 'rgb(236,230,214)'; g.beginPath(); g.arc(0, 0, R0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(120,100,70,.12)'; g.beginPath(); g.arc(1.2, 1.6, R0 * .92, 0, TAU); g.fill();
    g.fillStyle = 'rgb(40,36,34)'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.save(); g.translate(Math.sin(a) * R0 * .82, -Math.cos(a) * R0 * .82); g.rotate(a); g.fillRect(-.7, -2.2, 1.4, i % 3 ? 2.6 : 4.4); g.restore(); }
    for (let i = 0; i < 60; i++) if (i % 5) { const a = i / 60 * TAU; g.fillRect(Math.sin(a) * R0 * .9 - .25, -Math.cos(a) * R0 * .9 - .25, .5, .5); }
    g.strokeStyle = 'rgb(20,18,18)'; g.lineCap = 'round'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(hora) * R0 * .52, -Math.cos(hora) * R0 * .52); g.stroke();
    g.lineWidth = 1.4; g.beginPath(); g.moveTo(-Math.sin(minuto) * 2.5, Math.cos(minuto) * 2.5); g.lineTo(Math.sin(minuto) * R0 * .78, -Math.cos(minuto) * R0 * .78); g.stroke();
    g.save(); g.rotate(seg_); g.strokeStyle = 'rgb(214,38,40)'; g.lineWidth = .7; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, -R0 * .86); g.stroke(); g.restore();
    g.fillStyle = 'rgb(20,18,18)'; g.beginPath(); g.arc(0, 0, 1.6, 0, TAU); g.fill(); g.fillStyle = 'rgb(214,38,40)'; g.beginPath(); g.arc(0, 0, .8, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.32)'; g.beginPath(); g.ellipse(-6, -8, 7, 3, -.5, 0, TAU); g.fill();
    /* el soplo de polvo del tac: motas que caen del canto de arriba */
    if (e >= 0 && e < 2.4) { for (let i = 0; i < 14; i++) { const d = e - hsh(i, 61) * .12; if (d < 0) continue; const x0 = (hsh(i, 62) - .5) * 2 * (R0 + 2), y0 = -Math.sqrt(Math.max(0, (R0 + 3) ** 2 - x0 * x0)) - .5, vx = (hsh(i, 63) - .5) * 5;
      g.fillStyle = `rgba(214,204,186,${.75 * clamp(1 - d / 2.4)})`; g.fillRect(x0 + vx * d, y0 - 3 * d + 9 * d * d, .55 + hsh(i, 64) * .5, .55 + hsh(i, 64) * .5); } } }); }
/* LA VENTANA DEL FONDO, por dentro (en el plano de la pared, coordenadas de pared: x, −h): ya no llueve. Las lamas, subidas y recogidas arriba;
   el cielo limpio con estrellas y luna; los tejados de la plaza con la torre del Ayuntamiento (su reloj, encendido); la farola; el neón del
   revés arriba; y en el cristal, los cercos secos de las gotas que hubo */
function dyuVentanaAV(t, g) { const Vn = (typeof BAR_MQ !== 'undefined' && BAR_MQ.dentro.ventana) || { x0: 300, x1: 520, h0: 104, h1: 250 }, w = Vn.x1 - Vn.x0, hh = Vn.h1 - Vn.h0, x0 = Vn.x0, y0 = -Vn.h1;
  g.save(); g.beginPath(); g.rect(x0, y0, w, hh); g.clip();
  const gr = g.createLinearGradient(0, y0, 0, y0 + hh); gr.addColorStop(0, 'rgb(10,14,34)'); gr.addColorStop(.55, 'rgb(22,30,62)'); gr.addColorStop(.8, 'rgb(40,46,84)'); gr.addColorStop(1, 'rgb(56,54,80)'); g.fillStyle = gr; g.fillRect(x0, y0, w, hh);
  /* las estrellas (titilan despacio) y la luna */
  for (let i = 0; i < 64; i++) { const sx = x0 + hsh(i, 71) * w, sy = y0 + 22 + hsh(i, 72) * hh * .55, a = .5 + .5 * (.5 + .5 * Math.sin(t * (.6 + hsh(i, 73)) + i * 2.1)), r = hsh(i, 74) > .85 ? 1 : .6;
    g.fillStyle = `rgba(236,240,255,${a})`; g.fillRect(sx - r / 2, sy - r / 2, r, r); }
  { const mx = x0 + w * .84, my = y0 + 62, rg = g.createRadialGradient(mx, my, 0, mx, my, 30); rg.addColorStop(0, 'rgba(220,226,255,.35)'); rg.addColorStop(1, 'rgba(220,226,255,0)'); g.fillStyle = rg; g.fillRect(mx - 30, my - 30, 60, 60);
    g.fillStyle = 'rgb(240,236,214)'; g.beginPath(); g.arc(mx, my, 7.5, 0, TAU); g.fill(); g.fillStyle = 'rgb(16,22,50)'; g.beginPath(); g.arc(mx + 3.4, my - 1.6, 7, 0, TAU); g.fill(); }
  /* los tejados de la plaza y la torre del Ayuntamiento, con su reloj encendido (a las diez y uno, también) */
  g.fillStyle = 'rgb(12,12,22)'; g.beginPath(); g.moveTo(x0, y0 + hh * .78); for (let i = 0; i <= 8; i++) { const xx = x0 + i * w / 8, hT = .7 + hsh(i, 75) * .1; g.lineTo(xx, y0 + hh * hT); g.lineTo(xx + w / 16, y0 + hh * (hT - .04)); } g.lineTo(x0 + w, y0 + hh); g.lineTo(x0, y0 + hh); g.closePath(); g.fill();
  { const tx = x0 + w * .3, ty = y0 + hh * .32; g.fillRect(tx - 9, ty, 18, hh); g.beginPath(); g.moveTo(tx - 11, ty); g.lineTo(tx, ty - 12); g.lineTo(tx + 11, ty); g.fill(); g.fillStyle = 'rgba(255,230,170,.9)'; g.beginPath(); g.arc(tx, ty + 9, 4.4, 0, TAU); g.fill();
    g.strokeStyle = 'rgb(40,30,20)'; g.lineWidth = .6; g.beginPath(); g.moveTo(tx, ty + 9); g.lineTo(tx - 2.2, ty + 7.6); g.moveTo(tx, ty + 9); g.lineTo(tx + .4, ty + 5.1); g.stroke(); }
  g.fillStyle = 'rgba(255,214,150,.75)'; for (let i = 0; i < 7; i++) { const xx = x0 + 8 + hsh(i, 76) * (w - 16); if (Math.abs(xx - (x0 + w * .3)) < 14) continue; g.fillRect(xx, y0 + hh * (.8 + hsh(i, 77) * .08), 3, 4); }
  { const fx = x0 + w * .62, fy = y0 + hh * .5, rg = g.createRadialGradient(fx, fy, 0, fx, fy, 50); rg.addColorStop(0, 'rgba(255,214,150,.6)'); rg.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = rg; g.fillRect(fx - 50, fy - 50, 100, 100); g.fillStyle = 'rgb(10,10,14)'; g.fillRect(fx - 1.2, fy, 2.4, hh); g.fillStyle = 'rgb(255,236,190)'; g.fillRect(fx - 4, fy - 5, 8, 8); }
  /* el neón TEQUILA, del revés, arriba (detrás de las lamas recogidas) */
  { const k = .94 + .06 * Math.sin(t * 50) * Math.sin(t * 3.1), rg = g.createRadialGradient(x0 + w * .5, y0 + 4, 0, x0 + w * .5, y0 + 4, w * .6); rg.addColorStop(0, `rgba(255,40,56,${.22 * k})`); rg.addColorStop(1, 'rgba(255,40,56,0)'); g.fillStyle = rg; g.fillRect(x0, y0, w, hh);
    if (typeof barNeonLetrasMQ === 'function') { const N = barNeonLetrasMQ('TEQUILA'), sc = (w * .8) / N.w; g.save(); g.translate(x0 + w * .5, y0 + 24); g.scale(-1, 1); g.globalAlpha = k * .38; g.imageSmoothingEnabled = true; for (const Lt of N.L) if (Lt) g.drawImage(Lt.on, -w * .4 + Lt.x * sc, -(N.pad + N.px * .78) * sc, Lt.w * sc, Lt.on.height * sc); g.restore(); } }
  /* los cercos secos de las gotas, en el cristal (casi no se ven: la luz de dentro los saca) */
  g.strokeStyle = 'rgba(230,236,250,.07)'; g.lineWidth = .3; for (let i = 0; i < 10; i++) { const cx = x0 + 6 + hsh(i, 81) * (w - 12), cy = y0 + 26 + hsh(i, 82) * (hh - 34), r = .8 + hsh(i, 83) * 1.6; g.beginPath(); g.ellipse(cx, cy, r, r * 1.15, 0, 0, TAU); g.stroke();
    if (hsh(i, 84) > .7) { g.beginPath(); g.moveTo(cx, cy + r); g.quadraticCurveTo(cx + .6, cy + r + 6, cx - .3, cy + r + 9 + hsh(i, 85) * 6); g.stroke(); } }
  /* el reflejo cálido del bar en el cristal */ { const rg = g.createLinearGradient(x0, y0, x0 + w, y0 + hh); rg.addColorStop(0, 'rgba(255,220,180,.05)'); rg.addColorStop(.5, 'rgba(255,220,180,.12)'); rg.addColorStop(.52, 'rgba(255,220,180,.02)'); rg.addColorStop(1, 'rgba(255,220,180,.06)'); g.fillStyle = rg; g.fillRect(x0, y0, w, hh); }
  /* las lamas, recogidas arriba (un fajo de listones y sus cordones) */
  for (let i = 0; i < 6; i++) { const y = y0 + i * 3.4; g.fillStyle = 'rgb(150,144,136)'; g.fillRect(x0, y, w, 3); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x0, y, w, .7); g.fillStyle = 'rgba(30,26,24,.5)'; g.fillRect(x0, y + 3, w, .5); }
  g.fillStyle = 'rgb(120,114,106)'; for (const fx of [.3, .7]) { g.fillRect(x0 + w * fx - .4, y0 + 20, .8, 26); g.beginPath(); g.arc(x0 + w * fx, y0 + 47, 1.3, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(60,56,52,.85)'; g.fillRect(x0 + w * .5 - .7, y0, 1.4, hh); g.fillRect(x0, y0 + hh * .55, w, 1.2);
  g.restore(); }
/* EL BAR (barMQ) con lo de esta escena: la ventana (la mía) y el hilo rojo del corcho van EN LA LISTA DE PROFUNDIDAD, detrás de todos (barMQ los
   pinta en color por encima de todo, y taparían a Paz y a Tequila en su mesa), así que mientras pinta los suyos se callan (como hace F1) */
function dyuBarAV(t, o) { if (typeof barMQ !== 'function' || typeof BAR_MQ === 'undefined') { fill('#0c0b0c'); if (o.items) { o.items(put, t); flush(); } return null; }
  const V0 = typeof barVentanaMQ === 'function' ? barVentanaMQ : null, H0 = typeof barHiloMQ === 'function' ? barHiloMQ : null, Z1 = BAR_MQ.dentro.Z1;
  const o2 = { ...o, items: (put_, tt) => { if (typeof barPlanoMQ === 'function') put_(Z1 - .8, () => barPlanoMQ(0, Z1 - 1, g => { dyuVentanaAV(tt, g); if (H0) H0(g); })); if (o.items) o.items(put_, tt); } };
  let R = null; try { if (V0) barVentanaMQ = () => {}; if (H0) barHiloMQ = () => {}; R = barMQ(t, o2); } finally { if (V0) barVentanaMQ = V0; if (H0) barHiloMQ = H0; } return R; }

/* ===================================================================== LOS PERSONAJES ===================================================================== */
/* RAMIRO CON SU CASI SONRISA: el cuadro de ramiroMQ (sentado con el vaso) con dos píxeles de más. o.sonrie: 1 la comisura del pico (el píxel de
   arriba de la base del pico se vuelve amarillo: sube) · 2 además el párpado de abajo (los dos píxeles de debajo del ojo, en verde oscuro).
   o.baja: el ala de la fedora, una celda abajo (lo hace ramiroMQ). Se buscan el ojo y el pico en el cuadro, no se dan por sabidos */
if (typeof ELENCO !== 'undefined' && ELENCO.ramiroMQ) ELENCO.ramiroBarAV = { ...ELENCO.ramiroMQ, rol: 'Ramiro Lagos, casi sonriendo (Alta voz)',
  frame(o = {}) { const { sonrie = 0, ...r } = o, g = ELENCO.ramiroMQ.frame(r); if (!sonrie) return g; const G = g.map(row => row.slice());
    let ojo = null; for (let y = 5; y < 13 && !ojo; y++) for (let x = 0; x < G[y].length; x++) if (G[y][x] === 'T' && G[y][x + 1] === 'K') { ojo = [x, y]; break; }
    if (!ojo) return G; const [ex, ey] = ojo; let pico = null; for (let x = ex + 2; x < G[ey + 1].length; x++) if (G[ey + 1][x] === 'Y') { pico = x; break; }
    if (pico != null && G[ey][pico - 1] === 'K') G[ey][pico - 1] = 'Y';
    if (sonrie >= 2) for (const x of [ex, ex + 1]) if (G[ey + 1] && 'Gg'.includes(G[ey + 1][x])) G[ey + 1][x] = 'g';
    return G; } };
/* RAMIRO en su taburete, con el vaso en el ala (o.vaso: opciones de vasoBarMQ; o.bebe 0…1), o.f { wide, blink, quack }, o.sonrie (0, 1, 2),
   o.baja. Sin la casi sonrisa ni el ala bajada, es ramiroMQ tal cual. Devuelve lo de ramiroMQ ({ ojo, pico, vaso, cabeza }) */
function dyuRamAV(put_, t, x, z, o = {}) { const especial = (o.sonrie || o.baja) && ELENCO.ramiroBarAV && typeof patJuntasCV === 'function' && typeof teqRamJMQ === 'function';
  if (!especial) { if (typeof ramiroMQ === 'function') return ramiroMQ(put_, t, x, z, { taburete: true, flip: o.flip, f: o.f || {}, vaso: o.vaso, bebe: o.bebe, zs: o.zs });
    if (typeof vecTP === 'function') vecTP(put_, t, 'ramiro', { spy: true }, x, z, { y: 62, flip: o.flip, noMark: true }); return { ojo: null, pico: null, vaso: null, cabeza: null }; }
  const dir = o.flip ? -1 : 1, fo = o.f || {}, y = 62, bebe = clamp(o.bebe ?? 0), p = bebe > .5 ? 'sitBebeMQ' : 'sitVasoMQ';
  const eye = fo.wide ? 'w' : (fo.blink ?? blinkAt(t, 1)) ? 's' : 'o', f = { p, coat: 1, hat: 1, eye };
  if (fo.quack ?? hablaTP('ramiro', t)) f.beak = 1; if (o.baja) f.baja = 1; if (o.sonrie && eye === 'o') f.sonrie = o.sonrie;
  const J = patJuntasCV({ p, coat: 1, hat: 1 }), c = elencoCanvas('ramiroBarAV', f), tip = teqRamJMQ(J.tipN, x, y, dir), ojo = teqRamJMQ([J.head[0] + 1, J.head[1], J.head[2], J.head[3]], x, y, dir), cab = teqRamJMQ(J.crown, x, y, dir);
  const vasoP = [tip[0] + dir, tip[1] - 4, z - 2], R = { ojo: [ojo[0], ojo[1], z - 1], pico: null, vaso: vasoP, cabeza: [cab[0], cab[1], z] };
  if (z - CAM.z < 15) return R;
  put_(o.zs ?? z - .3, () => { pxShadow('ramiroKF', x, z, y); const cell = pxCell('ramiroBarAV', z), [fx, fy] = pxFoot(x, y, z); pxBlit(c, fx, fy, cell, { flip: o.flip });
    if (typeof teqCosaMQ === 'function') teqCosaMQ(t, 'vaso', vasoP[0], vasoP[1], vasoP[2], { k: 1, rot: dir * .5 * bebe, ...(o.vaso || {}) }); posMark('ramiro', x, y, z, 46); });
  return R; }
/* EL REY sobre su posavasos (o montado en el moño de Paz): vecTP('rey'), que habla solo con hablaTP; con su bufandita rosa */
function dyuReyAV(put_, t, x, y, z, f, o = {}) { if (!ELENCO.rey || typeof vecTP !== 'function') return; vecTP(put_, t, 'rey', { bufanda: true, ...f }, x, z, { y, flip: o.flip ?? true, noMark: true, shadow: o.shadow ?? true, zs: o.zs }); }
/* DOÑA PAZ: dónde está en t (entra con el rey en el moño, bota junto a la barra, se va a su silla y teje) */
function dyuPazSitioAV(t, T) { const A = AVBAR.A, R = DYU_AV.PAZ_RUTA, M = DYU_AV.PAZ_MESA;
  if (t < T.pazVa) { const u = sm(seg(t, A + R[0][0], A + R[1][0])), x = lerp(R[0][1], R[1][1], u), z = lerp(R[0][2], R[1][2], u), anda = u > 0 && u < 1, b = seg(t, T.bota[0], T.bota[1]);
    return { x, z, y: (anda ? Math.abs(Math.sin(t * 9)) * 3 : 0) + Math.sin(b * PI) * 26, anda, flip: true, sentada: false }; }
  const dur = Math.max(.5, T.pazSienta - T.pazVa), d = (t - T.pazVa) / dur; let i = 0; while (i < M.length - 2 && d >= M[i + 1][0]) i++; const a = M[i], b = M[i + 1], u = sm(clamp((d - a[0]) / (b[0] - a[0]))), x = lerp(a[1], b[1], u), z = lerp(a[2], b[2], u);
  const sentada = d >= 1, subir = i === M.length - 2 ? Math.sin(u * PI) * 18 + u * DYU_AV.PAZ[2] : 0, paso = T.pasos.reduce((m, q) => t >= q - .05 ? q : m, T.pasos[0]);
  return { x: sentada ? DYU_AV.PAZ[0] : x, z: sentada ? DYU_AV.PAZ[1] : z, y: sentada ? DYU_AV.PAZ[2] : (i < M.length - 2 ? Math.abs(Math.sin(PI * clamp((t - paso + .05) / .55))) * 4 : subir), anda: !sentada, flip: false, sentada, paso }; }
/* TEQUILA: en la mesa (sentado, con Paz) hasta T.teqVuelve (vuelve a la barra fuera de plano, mientras hablan los dos); luego, detrás de la barra,
   en la otra punta (OTRA): desliza los vasos, seca uno y, al final, se yergue y mira el reloj (las orejas arriba en el tac) */
function dyuTequilaAV(put_, t, T, P) { if (typeof tequilaMQ !== 'function') return null; const S = AVBAR;
  if (t < T.teqVuelve) { const [x, z, y] = DYU_AV.TEQM, mira = t >= T.pazSienta - .3; return tequilaMQ(put_, t, { ...((mira && t < T.pazSienta + 1.2) || (t >= dyuPalabraAV(S.alma, 'Tiene amor') && t < S.controlar) ? { happy: true } : {}) }, x, z, { sentado: true, y, flip: false, noMark: true, orejas: mira ? .5 : 0 }); }
  const [, tz, ty] = DYU_AV.TEQ, empuja = T.empuja - .35, desl = t >= empuja && t < T.mira - .3 ? sm(seg(t, empuja, empuja + .35)) * (1 - sm(seg(t, T.paraVaso + .2, T.paraVaso + .8))) : null;
  const x = DYU_AV.OTRA, salta = false;
  const mira = t >= T.mira - .1, tac = t >= T.tac, narra = (t >= S.fueron - .1 && t < S.onceE + .1);
  const f = { ...(narra ? { talk: false } : {}), ...(tac && t < T.tac + 1.4 ? { wide: true } : tac ? { happy: true } : {}) };
  return tequilaMQ(put_, t, f, x, tz, { y: ty, flip: false, noMark: true, delantal: true, ...(salta ? { anda: 1 } : desl != null ? { desliza: desl } : mira ? { erguido: true, orejas: tac ? 1 : .5 } : { seca: 1 }) }); }

/* ===================================================================== LA LUZ ===================================================================== */
/* EL MAPA DE LUZ (a un cuarto de resolución: es suave y se estira con suavizado; se multiplica encima): el ambiente y las fuentes radiales (L.p, L.r en px; L.sy aplasta) */
let DYU_LM_AV = null;
function dyuMapaAV(amb, luces) { const Q = 4, w = Math.ceil(W / Q), h = Math.ceil(H / Q); if (!DYU_LM_AV || DYU_LM_AV.width !== w || DYU_LM_AV.height !== h) DYU_LM_AV = mk(w, h);
  const g = DYU_LM_AV.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = cssc(amb); g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
  for (const L of luces) { if (!L || L.a <= .005) continue; const x = L.p[0] / Q, y = L.p[1] / Q, r = Math.max(2, L.r / Q); if (x + r < 0 || x - r > w || y + r < 0 || y - r > h) continue; const gr = g.createRadialGradient(x, y, 0, x, y, r);
    for (const [u, v] of [[0, 1], [.1, .84], [.25, .55], [.42, .27], [.62, .1], [.82, .03], [1, 0]]) gr.addColorStop(u, cssc(L.col.map(c => Math.min(255, c * v * L.a))));
    g.save(); if (L.sy) { g.translate(x, y); g.scale(1, L.sy); g.translate(-x, -y); } g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.imageSmoothingEnabled = true; ctx.drawImage(DYU_LM_AV, 0, 0, W, H); ctx.restore(); T0(); }
const dyuLuzAV = (x, h, z, r, col, a, o = {}) => z - CAM.z < 12 ? null : { p: toPx(PJ(x, -h, z)), r: r * PS(z) * U, col, a, ...o };
/* la luz de las diez, un mes después: más cálida que la de la noche del asalto. La botellería; una luz baja y cálida sobre la barra, donde están
   los dos; la vela de la mesita; la luna y el neón por la ventana; y, en el tac, el reloj recibe un poco más */
function dyuLuzBarAV(t, T, P) { const A = DYU_AV, L = [], cerca = /^(rey|ram|dos|vaso|sonrie|vasos)/.test(P.n);
  const amb = cerca ? [118, 106, 110] : [128, 118, 126];
  L.push(dyuLuzAV(20, 175, 950, 330, [255, 222, 178], .6, { sy: .55 }));
  L.push(dyuLuzAV(14, 112, 684, 150, [255, 214, 166], .62));
  L.push(dyuLuzAV(-14, 96, 636, 70, [255, 226, 190], .45));
  L.push(dyuLuzAV(A.REY[0], 118, A.REY[1] - 4, 40, [255, 232, 200], .5));
  L.push(dyuLuzAV(A.MESA[0] - 2, 82, A.MESA[1] - 6, 140, [255, 196, 130], .75 * (.94 + .06 * Math.sin(t * 13))));
  L.push(dyuLuzAV(410, 190, 955, 300, [170, 190, 255], P.n === 'ventana' ? .9 : .55));
  L.push(dyuLuzAV(410, 250, 955, 200, [255, 70, 96], .3 * (.95 + .05 * Math.sin(t * 50))));
  L.push(dyuLuzAV(-480, 220, 950, 260, [255, 200, 150], .28));
  L.push(dyuLuzAV(A.RELOJ[0], A.RELOJ[1], 958, 80, [255, 236, 206], .25 + (t >= T.tac ? .2 * Math.exp(-(t - T.tac) * 1.5) : 0)));
  dyuMapaAV(amb, L);
  /* el resplandor de la vela */ { const [mx, mz] = A.MESA; if (mz - CAM.z > 20) { const p = toPx(PJ(mx - 2, -81, mz - 6)), r = 30 * PS(mz) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
    g.addColorStop(0, 'rgba(255,214,150,.45)'); g.addColorStop(.3, 'rgba(255,200,130,.12)'); g.addColorStop(1, 'rgba(255,200,130,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.restore(); T0(); } } }

/* ===================================================================== FUERA: LA PLAZA, DESPEJADA ===================================================================== */
/* las estrellas y la luna, detrás de todo (en la lista, delante del cielo y detrás de las casas) */
function dyuEstrellasAV(t) { if (9e4 - CAM.z < 100) return; const Z = 9e4, s = PS(Z);
  for (let i = 0; i < 120; i++) { const x = 2100 + (hsh(i, 91) - .5) * 9e4 * 1.6, h = 2600 + hsh(i, 92) * 9e4 * .55, p = PJ(x, -h, Z); if (p[1] > 520 || p[1] < -520 || p[0] < -SW / 2 || p[0] > SW / 2) continue;
    const a = .3 + .7 * (.5 + .5 * Math.sin(t * (.5 + hsh(i, 93)) + i * 1.7)), r = (hsh(i, 94) > .88 ? 3.4 : 2.2) / U; ctx.fillStyle = `rgba(236,240,255,${a})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }
  const m = PJ(49600, -47270, Z); if (m[1] > -560 && m[1] < 560) { const r = 18, g = ctx.createRadialGradient(m[0], m[1], 0, m[0], m[1], r * 5); g.addColorStop(0, 'rgba(220,226,255,.28)'); g.addColorStop(1, 'rgba(220,226,255,0)'); ctx.fillStyle = g; ctx.fillRect(m[0] - r * 5, m[1] - r * 5, r * 10, r * 10);
    ctx.fillStyle = 'rgb(240,236,214)'; ctx.beginPath(); ctx.arc(m[0], m[1], r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(20,26,56)'; ctx.beginPath(); ctx.arc(m[0] + r * .45, m[1] - r * .2, r * .92, 0, TAU); ctx.fill(); } }
/* la grúa: de la fachada con el neón a la plaza entera y el cielo */
const DYU_FUERA_AV = [[2300, 2254, 1.6, 300, -60, 2260, 1100, 200], [2250, 2254, .5, 1250, 0, 2200, 300, 900]];
function dyuFueraAV(t, P, T) { const u = sm(seg(t, P.a, AVBAR.END)), cam = dyuMezAV(dyuCam0AV(...DYU_FUERA_AV[0]), dyuCam0AV(...DYU_FUERA_AV[1]), u); camSet(cam); fill('#05060c');
  const hora = 22 + Math.min(59, Math.floor(1 + (t - T.tac) / 60)) / 60;
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora, local: { estado: 'neon', neon: 1, zumba: 1, luzDentro: 1, lamas: .25 }, gente: 0, kiosco: false, puesto: false, gorriones: false, items: put_ => { put_(9e4, () => dyuEstrellasAV(t)); } });
  else { fill('#0a0c18'); put(9e4, () => dyuEstrellasAV(t)); flush(); }
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(22) : { tone: [236, 234, 255], vig: .54 }); }

/* ===================================================================== LA ESCENA ===================================================================== */
function sceneBarAV(t) { const S = AVBAR, T = dyuTiemposAV(), A = DYU_AV, P = dyuCorteAV(t, T.K, S.END); T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; SHX = SHY = 0;
  if (P.n === 'fuera') { dyuFueraAV(t, P, T); POS.tequila = H * .2; dyuFundidosAV(t); dyuPulsoAV(); return; }
  camSet(dyuCamAV(t, P)); fill('#0c0b0c');
  const cab = {}, [rx, rz] = A.RAM, [kx, kz] = A.REY, TOP = A.TOP, tac = t >= T.tac;
  /* el gas del vaso de Ramiro se va yendo con el monólogo (que nada cambie: se queda sin burbujas); el de los nuevos, a tope */
  const gas = clamp(1 - .8 * seg(t, S.error, S.secuida));
  /* la casi sonrisa y el ala de la fedora */
  const son = t < T.sonrie[0] ? 0 : t < T.sonrie[1] ? 1 : t < T.sombrero + 1.2 ? 2 : 1, baja = t >= T.sombrero;
  const bebe = T.sorbos.reduce((m, [a, b]) => Math.max(m, pulsoTP(t, a, b, .3, .35)), 0);
  /* (en los planos cortos el humo y el ventilador quedan fuera de cuadro: no se pintan. Y sin las rayas de las lamas: un mes después, Tequila
     las tiene subidas —ver la ventana— y además eran lo más caro de pintar del bar, 7–20 ms por cuadro) */
  const corto = /^(rey|ram|dos|vaso|sonrie|reloj|tac|ventana)/.test(P.n);
  dyuBarAV(t, { gris: A.GRIS, lleno: 1, lampara: 0, bus: 0, neon: 1, lamas: 0, humo: !corto, ventilador: !corto,
    items: put_ => {
      /* el reloj de la pared */ put_(BAR_MQ.dentro.Z1 - 1.1, () => dyuRelojAV(t, T));
      /* RAMIRO, con su vaso en el ala */
      const R = dyuRamAV(put_, t, rx, rz, { f: { ...(tac && t < T.tac + .8 ? { wide: true } : {}) }, vaso: { gas, lenteja: true }, bebe, sonrie: son, baja });
      cab.ramiro = dyuYAV(rx + 4, 95, rz);
      /* EL POSAVASOS y EL REY: en el moño de Paz hasta que baja (en un arco) al posavasos */
      put_(kz + 1, () => dyuPosavasosAV(kx, TOP + .05, kz, A.POSA));
      const Pz = dyuPazSitioAV(t, T), pazTop = Pz.y + 74;
      const fRey = dyuCaraReyAV(t, T), bj = seg(t, T.reyBaja[0], T.reyBaja[1]);
      if (bj <= 0) dyuReyAV(put_, t, Pz.x - 2, pazTop, Pz.z - 1.5, fRey, { shadow: false, flip: true });
      else if (bj < 1) { const e = sm(bj); dyuReyAV(put_, t, lerp(Pz.x - 2, kx, e), lerp(pazTop, TOP + .3, e) + Math.sin(e * PI) * 6, lerp(Pz.z - 1.5, kz, e), fRey, { shadow: false, flip: true, zs: lerp(Pz.z - 1.6, kz - .4, e) }); }
      else dyuReyAV(put_, t, kx, TOP + .3, kz, fRey, { zs: kz - .4 });
      cab.rey = dyuYAV(kx, 116, kz);
      /* DOÑA PAZ: entra, bota, se va a su silla y teje */
      if (ELENCO.paz && typeof vecTP === 'function') { const kp = T.pasos.filter(q => t >= q).length, fP = { ...(Pz.anda ? (t >= T.pazVa ? { legL: kp % 2 ? 0 : 1, legR: kp % 2 ? 1 : 0 } : typeof andarTP === 'function' ? andarTP(t, .2) : {}) : {}), ...(t >= T.pazSienta ? { happy: !(t >= T.tac && t < T.tac + 1.2), wide: t >= T.tac && t < T.tac + 1.2 } : {}), ...(t >= T.bota[0] && t < T.pazVa ? { happy: true } : {}) };
        vecTP(put_, t, 'paz', fP, Pz.x, Pz.z, { y: Pz.y, flip: Pz.flip, noMark: true, shadow: true });
        if (Pz.sentada) put_(Pz.z - 2, () => dyuAgujasAV(t, Pz.x + 16, Pz.y + 34, Pz.z - 2, t >= T.tac && t < T.tac + 1.4 ? 0 : 1)); }
      /* TEQUILA, y la mesita con sus cosas */
      dyuTequilaAV(put_, t, T, P);
      put_(A.MESA[1] - 1, () => dyuMesaCosasAV(t, A.MESA[0], A.MESA[1]));
      /* LOS DOS VASOS que desliza Tequila: el grande (vasoBarMQ, con su rastro mojado) y el dedal */
      if (t >= T.empuja - .35) { const [vx, vz] = A.VASO, [dx, dz] = A.DEDAL, dd = dyuDeslizaAV(t, T.saleDedal, A.OTRA - 6, dx, T.durDedal);
        put_(vz - .2, () => dyuVasoAV(t, vx, TOP, vz, { desliza: { t0: T.empuja, de: [A.OTRA, TOP, vz], a: [vx, TOP, vz], dur: T.durVaso } }));
        put_(dz - .3, () => { const tamb = dd.v > 0 ? Math.sin(t * 46) * .3 : 0; dyuDedalAV(t, dd.x + tamb * .1, TOP, dz, { k: 1 }); }); }
    } });
  dyuLuzBarAV(t, T, P);
  postFx(t, A.TONO);
  /* LOS BOCADILLOS: la y de la cabeza de quien habla; en los insertos, donde no tape lo que se ve */
  POS.rey = { vaso: H * .8, ventana: H * .8, mesa: H * .2, reloj: H * .2 }[P.n] ?? cab.rey; POS.ramiro = cab.ramiro; POS.tequila = H * .2;
  dyuFundidosAV(t); dyuPulsoAV(); }
/* EL PULSO: el lienzo se rasteriza en cada cuadro (se copia un píxel de cv a un lienzo de 1 × 1, como hacen sin querer las escenas que copian el
   lienzo para su luz de noche). Sin esto, en un bucle sin presentar (barrido.js, las pruebas) Chrome acumula ~30 cuadros del bar y los rasteriza de
   golpe: un cuadro de medio segundo cada medio segundo. En la reproducción de verdad cada cuadro se presenta y el coste es el mismo, pero repartido */
let DYU_PULSO_AV = null;
function dyuPulsoAV() { try { if (typeof cv === 'undefined' || !cv || !cv.width) return; if (!DYU_PULSO_AV) DYU_PULSO_AV = mk(1, 1).getContext('2d'); DYU_PULSO_AV.drawImage(cv, 0, 0, 1, 1, 0, 0, 1, 1); } catch (e) { } }
/* la cara del rey en t: el gesto de cada frase (con guarda: si no hay palabra, la línea entera) */
function dyuCaraReyAV(t, T) { const S = AVBAR, en = (a, b) => t >= a && t < b, f = {};
  if (en(S.error, S.cajon - .3) || en(S.sesenta - .2, S.alma - .3) || en(S.no - .2, S.vasos)) f.sad = true;
  if (en(dyuPalabraAV(S.cajon, 'Con rabia'), S.cajonE + .2)) { delete f.sad; f.angry = true; }
  if (en(dyuPalabraAV(S.alma, 'Tiene amor'), S.almaE + .6)) f.happy = true;
  if (en(S.siente, S.sienteE + .3) || en(S.casa, S.casaE + .2)) f.wide = true;
  if (en(S.estanque - .1, S.reloj) || t >= T.tac + 1.1) f.happy = true;
  if (en(S.estanque, S.estanqueE + .9)) f.cetro = true;   /* «Del estanque.»: alza el cetro, como quien brinda */
  if (en(T.tac, T.tac + 1.1)) { f.wide = true; delete f.happy; }
  if (en(S.casaE + .5, S.nosecontrola) && !f.wide) f.blink = (t - S.casaE) % 2.2 > 2.05;
  return f; }
/* los fundidos: de negro al empezar; a negro al final, despacio (para que entre la canción) */
function dyuFundidosAV(t) { const S = AVBAR; fadeTo('#000', 1 - sm(seg(t, S.A + .05, S.A + 1.3))); fadeTo('#000', sm(seg(t, S.END - 2.6, S.END - .05))); }

/* LA PRECARGA (LOAD_AV): el primer cuadro del bar no puede pagar las cachés (la pared del fondo de barMQ, el neón del revés de la ventana, los
   cuadros de Paz, del rey, de Tequila y de Ramiro casi sonriendo, el lienzo del mapa de luz, la plaza de noche y los reescalados del raster).
   Aquí, durante la carga, se pinta un cuadro de cada plano de la escena en el lienzo de verdad (forzando el raster) y luego se deja limpio */
LOAD_AV.push(['Subiendo las lamas del Bar Tequila…', () => { if (!(W > 0 && H > 0) || typeof sceneBarAV !== 'function' || typeof AVBAR === 'undefined') return;
  if (typeof BARX_MQ !== 'undefined' && !BARX_MQ.fondo && typeof barFondoPaintMQ === 'function') barFondoPaintMQ();
  if (typeof barNeonLetrasMQ === 'function') barNeonLetrasMQ('TEQUILA');
  const T = dyuTiemposAV(), S = AVBAR, ts = T.K.map(k => k[0] + .1).concat([T.reyBaja[0] + .2, T.pazVa + .6, T.empuja + .5, T.sonrie[1] + .2, T.tac + .3, S.END - 3, S.END - .5]);
  for (const t of ts) { try { ctx.save(); sceneBarAV(t); ctx.getImageData(0, 0, 1, 1); } catch (e) { console.warn('precarga del bar', t, e); } finally { ctx.restore(); DLIST = []; } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H); SHX = SHY = 0; }]);

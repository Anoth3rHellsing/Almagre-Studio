/* =====================================================================
   ALTA VOZ · LAS DIEZ y EL SIETE (acto III, 21:50 y 22:00) · agente F1 · LA CALMA ANTES DE LA TORMENTA
   sceneDiezAV (AVDIE, 854,9–920,2 s): EL BAR TEQUILA DE NOCHE (barMQ, casi en color: GRIS .25), con el pueblo que se queda al fondo (junto al
     piano, Severino subido encima; bajo la ventana) y una luz de noche hecha a mano (dieLuzBarAV: el ambiente baja y quedan la botellería, el
     farol azul de Piloto en la barra, el rojo del neón y, al final, los faros del siete que barren la sala por las lamas). Los planos:
     reloj (de negro: el reloj de la pared, parado a las diez; el segundero rojo intenta el tic y no da el tac en SON_AV.AVDIE.reloj; rótulo 21:50)
     → baja (grúa del reloj a la barra: el Conde y Tequila, que seca un vaso; «En mi bar siempre son las diez de la noche.») → sala (el bar
     entero; «Para los que esperan el siete.») → armero (¡CLIC!: la lámpara del interrogatorio se enciende sobre la barra y el Conde, subido a su
     caja, va deslizando los sifones por la barra hasta su sitio, uno en el uno de cada compás del vals: SON_AV.AVDIE.sifones) → conde («Sesenta
     bares...»; en el primer ¡PSSST! del vals suelta él un poco de gas) → nivel (inserto: la ventanita LLENO · ½ · VACÍO del quinto, que llega)
     → agita (Ramiro coge el suyo y lo agita: chss-chss; la Copia lo pinza con dos esquinas y lo copia medio tiempo después) → dos (los dos,
     sifón en alto) → beige (la lámpara se apaga; Beige reparte por orden alfabético: Anselmo, Carmen, Hortensia, Pipa —que dispara al techo en
     el segundo ¡PSSST!—, Próspero, Severino; en cada sello, uno coge su sifón y se va) → equipo (travelling por la fila, cada uno en su firma de
     SON_AV.AVDIE.equipo: Ramiro, la Copia con su tac, Piloto que se alza, Lina que abre el paraguas rosa ignífugo, Dúplex que escanea e
     imprime, Botones con 100 en la pantallita) → duplex («Conozco esa torre...») → botones («¿A qué planta, agente?», ^) → condeLuego («Yo iré
     luego, agente. En lo mío.», y se vuelve hacia la ventana: la playa) → tarifa («Esta la pago yo.»: la tira de billetes del siete por la
     trampilla y la moneda que rueda en SON_AV.AVDIE.moneda) → LA DESPEDIDA: el bar se queda a oscuras y la lámpara a media luz (Ramiro ha
     dejado el sifón en la barra): rosaRam (Rosa se pone de puntillas y le baja el cuello de la gabardina, que llevaba subido: SON_AV.AVDIE.cuello)
     → rosa1 / ram1 / rosa2 / ram2 (primeros planos, cada uno con su luz en la cara) → dos2 (ella se le arrima) → fermin (Fermín, temblando, le
     da a Lina el vaso de papel) → vasoIns (inserto: HOLA, LINA · OTRA VEZ, con un corazón) → lina («Guardo la primera.»; Fermín se derrite) →
     luces (se oye el siete: los faros barren la sala por las lamas y todos se vuelven) → ventana (el siete, parado tras las lamas) → tequila (el
     bar sin ellos; Tequila deja de secar y mira el reloj) → relojFin (las diez; el segundero, otra vez, nada) y a negro.
   sceneSieteAV (AVSIE, 920,2–948,7 s): EL SIETE POR DENTRO, DE NOCHE (sieteDN: lluvia en los cristales, los fluorescentes casi apagados, el
     paisaje que va de Almagre a Rejilla). Lina delante, en la ventanilla; Ramiro y la Copia juntos en la fila 2 y, entre los dos, en la costura de
     los asientos, EL FAROL DE PILOTO, que les ilumina la cara (sieLuzAV: mapa de luz azul y las farolas que pasan y las barren). Los planos:
     abre (de negro: del cristal mojado se abre al autobús entero; rótulo 22:00) → farol (Piloto, quieto, mirándolos) → dos → ram «¿Tienes
     miedo?» (Piloto se encoge) → cop «...¿Tienes miedo?» → ram2 «Sí.» → cop2 (silencio de la música) «...Sí.» → dos2 (es suyo: se le arrima,
     Ramiro parpadea despacio y Piloto sonríe) → lina (las luces de Rejilla le pasan por la cara, SON_AV.AVSIE.luces) → fuera (por el cristal:
     la cuadrícula de Rejilla y la Torre con la cúpula del Gran Escáner encendida, cada vez más cerca) → todos (los tres, mirando adelante).
   USO (con guarda y respaldo): SON_AV.AVDIE y SON_AV.AVSIE (C3: bar, reloj, vals, sifones, psst, agita, sellos, equipo, copa, moneda, cuello,
     rosaFinal, fermin, vaso, lina, siete, mira / silencio, baches, luces; sin ellos, las mismas cuentas desde las marcas) · sifonAV (K3) ·
     pilotoFarolAV (K) · barMQ, barPlanoMQ, barVentanaMQ, barHiloMQ, BAR_MQ, tequilaMQ, ramiroMQ (Panorama) · sieteDN (Dr. No Consta) · BUS_MN,
     busBoteMN (El mañana) · ramiroCV, copiaMT, vecTP, KFS, PAT_CV. LA VENTANA Y EL HILO DEL CORCHO: barMQ los pinta en color por encima de todo
     (taparían a quien se pone delante); dieBarAV los calla mientras barMQ pinta y los mete en la lista de profundidad, detrás de todos.
   PUBLICO: DIE_AV y SIE_AV (los sitios), dieTiemposAV() y sieTiemposAV() (los instantes de la imagen y el montaje), IMG_AV.AVDIE e IMG_AV.AVSIE.
   Los bocadillos: POS[who] = la y de los ojos de quien habla (los planos cortos ponen los ojos arriba: el bocadillo va abajo).
   Todo es función de t; sin ctx.filter. Ayudas: die…AV (el bar y las comunes) y sie…AV (el siete).
   ===================================================================== */

/* ===================================================================== AYUDAS COMUNES ===================================================================== */
/* un instante (o lista, o tabla) de SON_AV[esc][k] (C3, 67_musica3.js: va después; solo se lee al dibujar), o el de reserva */
function dieSonAV(esc, k, def) { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV[esc] : null; } catch (e) { Z = null; }
  const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
const dieR2AV = v => Math.round(v * 100) / 100;
const diePasoAV = (t, a, b) => sm(seg(t, a, b));
/* el instante en que empieza una palabra de la línea que empieza en t0 (con los tiempos de letra de bocPrep: d.rev) */
function diePalabraAV(t0, w) { if (typeof DLG === 'undefined') return t0; const d = DLG.find(q => Math.abs(q.t - t0) < .03); if (!d) return t0; const i = d.txt.indexOf(w); if (i < 0) return t0;
  return d.rev && d.rev[i] != null ? t0 + d.rev[i] : t0 + i / 16; }
/* el plano que toca: K = [[t0, 'nombre'], …] → { n, a, b, i } */
function dieCorteAV(t, K, fin) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : fin, i }; }
/* mezcla de dos cámaras */
function dieMezAV(A, B, v) { const e = sm(v); return { x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), z: lerp(A.z, B.z, e), zoom: lerp(A.zoom, B.zoom, e), tx: lerp(A.tx ?? 0, B.tx ?? 0, e), ty: lerp(A.ty ?? 0, B.ty ?? 0, e) }; }
/* la y en pantalla (px) de un punto del mundo (x, altura h, z): para los bocadillos */
const dieCabAV = (x, h, z) => z - CAM.z < 15 ? H * .3 : toPx(PJ(x, -h, z))[1];
/* ¿habla who en t? */
function dieHablaAV(who, t) { if (typeof DLG === 'undefined') return false; for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
/* un vecino (vecTP) con guarda */
const dieVecAV = (put_, t, id, f, x, z, o = {}) => { if (typeof vecTP === 'function' && ELENCO[id]) vecTP(put_, t, id, f, x, z, { noMark: true, ...o }); };
/* EL MAPA DE LUZ (a media resolución, se multiplica encima): ambiente + fuentes radiales (L.p, L.r en px; L.sy aplasta) o polígonos (L.poly en px) */
let DIE_LM_AV = null;
function dieMapaAV(amb, luces) { const w = Math.ceil(W / 2), h = Math.ceil(H / 2); if (!DIE_LM_AV || DIE_LM_AV.width !== w || DIE_LM_AV.height !== h) DIE_LM_AV = mk(w, h);
  const g = DIE_LM_AV.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = cssc(amb); g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
  for (const L of luces) { if (!L || L.a <= .005) continue;
    if (L.poly) { g.beginPath(); L.poly.forEach((p, i) => i ? g.lineTo(p[0] / 2, p[1] / 2) : g.moveTo(p[0] / 2, p[1] / 2)); g.closePath(); g.fillStyle = cssc(L.col.map(v => v * L.a)); g.fill(); continue; }
    const x = L.p[0] / 2, y = L.p[1] / 2, r = Math.max(2, L.r / 2), gr = g.createRadialGradient(x, y, 0, x, y, r);
    for (const [u, v] of L.st || [[0, 1], [.08, .86], [.2, .56], [.38, .26], [.58, .09], [.8, .02], [1, 0]]) gr.addColorStop(u, cssc(L.col.map(c => Math.min(255, c * v * L.a))));
    g.save(); if (L.sy) { g.translate(x, y); g.scale(1, L.sy); g.translate(-x, -y); } g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.imageSmoothingEnabled = true; ctx.drawImage(DIE_LM_AV, 0, 0, W, H); ctx.restore(); T0(); }
/* un halo que se suma (px) */
function dieHaloAV(x, y, r, col, a) { if (a <= .005 || r < 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, cssc(col, clamp(a))); g.addColorStop(.14, cssc(col, clamp(a) * .5)); g.addColorStop(.45, cssc(col, clamp(a) * .16)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); }
/* un punto del mundo (x, altura h, z) en px */
const diePxAV = (x, h, z) => toPx(PJ(x, -h, z));
/* una luz radial en el mundo: r en cm (a la profundidad z) */
const dieLuzAV = (x, h, z, r, col, a, o = {}) => z - CAM.z < 12 ? null : { p: diePxAV(x, h, z), r: r * PS(z) * U, col, a, ...o };

/* =====================================================================
   LAS DIEZ · el Bar Tequila (barMQ), 21:50
   ===================================================================== */
/* LOS SITIOS (cm; la cámara mira hacia +z; las alturas, hacia arriba). La barra va de x −260 a 260 (z 680…730, 100 de alto); el reloj, en la pared
   del fondo (x 20, a 262); la lámpara cuelga sobre x −20; Tequila, en su tarima (x 40, z 790, a 72); el Conde, detrás de la barra a la izquierda
   de Tequila, subido a una caja (a 30: si no, la barra le tapa la cara). Delante de la barra: Rosa de pie, Ramiro y la Copia en sus taburetes
   (asiento a 62), el farol en la barra, y en fila Lina, Dúplex y Botones. SIF: dónde se queda cada sifón sobre la barra (los dos primeros, de
   Ramiro y de la Copia; los otros cuatro, para el pueblo: se los lleva Beige). OJOS: la altura de los ojos de cada uno (para su bocadillo).
   GENTE: el pueblo que se queda (al fondo, junto al piano y bajo la ventana): [id, x, z, y, flip]; COLA: los de la cola de Beige, por orden
   alfabético (salen de su sitio, cogen su sifón en su sello y se van; luego vuelven a su sitio con él) */
const DIE_AV = {
  GRIS: .25, TONO: { tone: [236, 230, 246], vig: .82 }, BARRA: 100, Z1: 960,
  CONDE: [-110, 772, 30], TEQ: [40, 790], RAM: [-20, 640], COP: [132, 640], ROSA: [-96, 622], FAROL: [196, 702],
  LINA: [300, 612], DUPLEX: [432, 584], BOTONES: [514, 606], FERMIN: [330, 642], FERMIN2: [250, 596], TARIFA: [-480, 640],
  SIF: [[6, 712], [50, 712], [-52, 712], [-78, 712], [-160, 712], [-186, 712]], ZSIF: 699,
  OJOS: { ramiro: 100, copia: 102, rosa: 44, linaI: 50, duplex: 66, botones: 96, conde: 148, tarifa: 150, tequila: 110, fermin: 44 },
  GENTE: [['severino', -480, 902, 124, false], ['lola', -478, 826, 44, false], ['prospero', -352, 866, 0, false], ['teo', -300, 800, 0, true], ['valeria', -250, 826, 0, true],
    ['carmen', -560, 780, 0, false], ['hortensia', -520, 726, 0, false], ['anselmo', -410, 770, 0, false],
    ['clemencia', 300, 886, 0, true], ['pipa', 360, 866, 0, true], ['tito', 412, 904, 0, true]],
  BEIGE: [-430, 470], CAJA: [-376, 460], COLA: ['anselmo', 'carmen', 'hortensia', 'pipa', 'prospero', 'severino'], COLA0: [-316, 462], COLAD: 62 };

/* LOS TIEMPOS: los de la música (SON_AV.AVDIE) o, si no están, las mismas cuentas desde las marcas; y EL MONTAJE */
let DIE_T_AV = null;
function dieTiemposAV() { if (DIE_T_AV) return DIE_T_AV; const S = AVDIE, r2 = dieR2AV, G = (k, d) => dieSonAV('AVDIE', k, d);
  const qV = 60 / 84, cV = 3 * qV, v0 = r2(S.sifones), vals = G('vals', { a0: v0, q: qV, compas: cV, fin: r2(v0 + 8 * cV) });
  const T = { vals, reloj: G('reloj', [S.reloj + .5, S.reloj + 1.7, S.reloj + 2.9].map(r2)), sif: G('sifones', Array.from({ length: 6 }, (_, i) => r2(v0 + i * cV))),
    psst: G('psst', [r2(v0 + 3 * cV + 2 * qV), r2(v0 + 7 * cV + 2 * qV), r2(v0 + 8 * cV)]), agita: G('agita', [r2(S.agita + .4), r2(S.agita + .76)]),
    sellos: G('sellos', Array.from({ length: 6 }, (_, i) => r2(S.reparte + .7 + i * qV))), equipo: G('equipo', [['ramiro', .1], ['copia', .65], ['piloto', 1.2], ['lina', 1.75], ['duplex', 2.3], ['botones', 2.85]].map(([q, d]) => [r2(S.equipo + d), q])),
    copa: G('copa', r2(S.luegoE + .1)), moneda: G('moneda', r2(S.pagoE + .02)), cuello: G('cuello', r2(S.despedida + .9)), rosaFinal: G('rosaFinal', r2(S.vuelvoE + .25)),
    fermin: G('fermin', r2(S.vaso + .15)), vaso: G('vaso', r2(S.vaso + .35)), lina: G('lina', r2(S.guardoE + .1)),
    siete: G('siete', { llega: [r2(S.siete - 2.2), r2(S.siete + 2.6)], bocina: r2(S.siete + .3), freno: r2(S.siete + 1.4), puerta: r2(S.siete + 2.3) }), mira: G('mira', r2(S.mira + .4)), fin: G('fin', r2(S.END - 2.9)) };
  T.para = diePalabraAV(S.diez, 'Para');
  T.equipoT = {}; for (const [t, q] of T.equipo) T.equipoT[q] = t;
  T.lampOn = r2(T.sif[0] - .55); T.lampOff = r2(S.reparte - .12); T.coge = [r2(S.agita + .15), r2(T.agita[1] - .3)];
  /* EL MONTAJE: [t0, plano] */
  T.K = [[S.A, 'reloj'], [r2(S.diez - .7), 'baja'], [r2(T.para - .35), 'sala'], [T.lampOn, 'armero'], [r2(S.bares - .3), 'conde'], [r2(T.sif[4] - .3), 'nivel'],
    [r2(S.agita), 'agita'], [r2(T.sif[5] + .45), 'dos'], [T.lampOff, 'beige'], [r2(S.equipo - .05), 'equipo'], [r2(S.torre - .2), 'duplex'], [r2(S.planta - .2), 'botones'],
    [r2(S.luego - .2), 'condeLuego'], [r2(S.pago - .12), 'tarifa'], [r2(S.despedida), 'rosaRam'], [r2(S.baja - .2), 'rosa1'], [r2(S.bajo - .2), 'ram1'], [r2(S.vuelve - .2), 'rosa2'],
    [r2(S.vuelvo - .2), 'ram2'], [r2(S.vuelvo + .85), 'dos2'], [r2(S.vaso - .1), 'fermin'], [r2(T.vaso + .7), 'vasoIns'], [r2(S.guardo - .2), 'lina'], [r2(S.siete - .05), 'luces'],
    [r2(T.siete.freno - .1), 'ventana'], [r2(S.mira), 'tequila'], [r2(T.mira + .4), 'relojFin']];
  if (typeof IMG_AV !== 'undefined') IMG_AV.AVDIE = { cortes: T.K.map(k => k[0]), lampOn: T.lampOn, lampOff: T.lampOff, sif: T.sif, agita: T.agita, coge: T.coge };
  return DIE_T_AV = T; }

/* LAS CÁMARAS: cEncXCB(xs, z, ps, -h, sy, cx, cz, -ch) — xs al centro a la profundidad z; ps unidades de pantalla (alto = 1000) por cm ahí; la
   altura h cae en sy (positivo: hacia abajo); la cámara en (cx, cz) a la altura ch. Cada plano empuja despacio de A a B */
function dieCamAV(t, P, T) { const A = DIE_AV, u = seg(t, P.a, P.b), C = (xs, z, ps, h, sy, cx, cz, ch) => cEncXCB(xs, z, ps, -h, sy, cx, cz, -ch), M = (a, b, v = u) => dieMezAV(C(...a), C(...b), v);
  switch (P.n) {
    case 'reloj': return M([20, 960, 7.0, 262, 0, 20, 640, 232], [20, 960, 8.0, 262, 0, 20, 660, 234]);
    case 'baja': return M([20, 960, 7.6, 262, 0, 20, 650, 234], [-6, 780, 3.5, 128, -70, -6, 330, 178], sm(seg(t, P.a + .3, P.b - .2)));
    case 'sala': return M([-70, 880, 1.6, 120, 70, -120, -420, 140], [-20, 880, 1.7, 120, 70, -60, -400, 140]);
    case 'armero': return M([-36, 720, 4.6, 124, 20, -36, 300, 196], [-32, 720, 5.0, 124, 20, -32, 318, 196]);
    case 'conde': return M([-104, 772, 4.6, 146, -130, -90, 390, 176], [-104, 772, 5.0, 146, -130, -92, 404, 176]);
    case 'nivel': { const s = A.SIF[4]; return M([s[0] - 1, s[1], 38, 109, -90, s[0] - 3, 540, 112], [s[0] - 1, s[1], 42, 109, -90, s[0] - 3, 544, 112]); }
    case 'agita': return M([46, 650, 5.6, 100, -60, 40, 380, 118], [48, 650, 6.0, 100, -60, 42, 390, 118]);
    case 'dos': return M([30, 700, 3.4, 116, -40, 30, 300, 150], [30, 700, 3.7, 116, -40, 30, 314, 150]);
    case 'beige': return M([-306, 470, 3.1, 70, 40, -290, 100, 100], [-300, 470, 3.3, 70, 40, -284, 110, 100]);
    case 'equipo': { const xs = dieRutaEqAV(t, T); return C(xs, 600, 3.5, 78, -20, xs - 10, 300, 100); }
    case 'duplex': return M([418, 584, 6.0, 66, -150, 404, 330, 84], [418, 584, 6.4, 66, -150, 406, 340, 84]);
    case 'botones': return M([500, 606, 4.4, 96, -150, 488, 330, 104], [500, 606, 4.7, 96, -150, 490, 340, 104]);
    case 'condeLuego': return M([-96, 772, 4.2, 146, -110, -76, 330, 164], [-90, 772, 4.6, 146, -110, -72, 344, 164]);
    case 'tarifa': return M([-470, 640, 3.1, 150, -290, -450, 484, 140], [-470, 640, 3.3, 150, -290, -450, 488, 140]);
    case 'rosaRam': return M([-58, 630, 7.4, 74, -80, -62, 420, 92], [-58, 630, 8.0, 74, -80, -62, 430, 92]);
    case 'rosa1': return M([-88, 622, 8.4, 44, -150, -82, 430, 70], [-88, 622, 9.0, 44, -150, -82, 438, 70]);
    case 'ram1': return M([-24, 640, 8.4, 100, -150, -34, 440, 104], [-24, 640, 9.0, 100, -150, -34, 448, 104]);
    case 'rosa2': return M([-90, 622, 10.0, 44, -150, -84, 444, 66], [-90, 622, 11.0, 44, -150, -84, 452, 66]);
    case 'ram2': return M([-26, 640, 10.0, 100, -150, -36, 450, 104], [-26, 640, 10.8, 100, -150, -36, 456, 104]);
    case 'dos2': return M([-58, 630, 7.6, 74, -80, -62, 424, 92], [-58, 630, 8.2, 74, -80, -62, 432, 92]);
    case 'fermin': return M([272, 604, 6.8, 44, -110, 264, 380, 80], [274, 604, 7.2, 44, -110, 266, 390, 80]);
    case 'vasoIns': { const q = dieVasoSitioAV(T); return M([q[0], q[2], 30, q[1] + 6, -40, q[0] - 2, q[2] - 150, q[1] + 30], [q[0], q[2], 33, q[1] + 6, -40, q[0] - 2, q[2] - 146, q[1] + 30]); }
    case 'lina': return M([288, 612, 8.4, 50, -150, 280, 410, 80], [288, 612, 9.0, 50, -150, 280, 420, 80]);
    case 'luces': return M([110, 650, 2.6, 96, 10, 90, 200, 132], [110, 650, 2.75, 96, 10, 90, 210, 132]);
    case 'ventana': return M([410, 960, 4.2, 177, 20, 380, 640, 170], [410, 960, 4.6, 177, 20, 382, 650, 170]);
    case 'tequila': return M([30, 870, 3.3, 186, -30, 30, 560, 150], [30, 870, 3.5, 190, -40, 30, 566, 150]);
    case 'relojFin': return M([20, 960, 8.4, 262, 0, 20, 660, 234], [20, 960, 9.6, 262, 0, 20, 680, 236]);
  }
  return C(-20, 880, 1.7, 130, 30, -40, -400, 150); }
/* EL TRAVELLING DEL EQUIPO: la cámara llega a cada uno un poco antes de que suene su firma */
function dieRutaEqAV(t, T) { const A = DIE_AV, xs = { ramiro: A.RAM[0] + 20, copia: A.COP[0], piloto: A.FAROL[0], lina: A.LINA[0], duplex: A.DUPLEX[0], botones: A.BOTONES[0] - 10 };
  const L = T.equipo.map(([t0, q]) => [t0 - .3, xs[q]]); L.unshift([AVDIE.equipo - .05, xs.ramiro - 50]); L.push([AVDIE.torre, xs.botones + 16]);
  if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const a = L[i - 1], b = L[i]; return lerp(a[1], b[1], sm(seg(t, a[0], b[0]))); } return L[L.length - 1][1]; }

/* ---------- LA UTILERÍA ---------- */
/* EL SIFÓN i SOBRE LA BARRA: llega deslizándose desde el Conde y se para en su sitio en el golpe (T.sif[i]); antes, no está. Devuelve [x, y, z, ang] o null */
function dieSifSitioAV(t, T, i) { const A = DIE_AV, t1 = T.sif[i], t0 = t1 - .5, [x1, z1] = A.SIF[i], x0 = A.CONDE[0] + (x1 > A.CONDE[0] ? 30 : -30);
  if (t < t0) return null; const u = clamp((t - t0) / (t1 - t0)), e = 1 - (1 - u) ** 3, bote = t > t1 ? Math.exp(-(t - t1) * 9) * Math.sin((t - t1) * 30) * 1.4 : 0;
  return [lerp(x0, x1, e), A.BARRA + 12 * .8 + Math.abs(bote), z1, (1 - u) * .18 * Math.sign(x1 - x0) + bote * .02]; }
/* UN VASO DE PAPEL (de café, de la Molienda) con lo que Fermín le ha escrito: HOLA, LINA · OTRA VEZ. (x, y, z): el centro de la base; k: escala */
function dieVasoAV(x, y, z, k = 1, o = {}) { if (z - CAM.z < 15) return; const s = PS(z) * k, p = PJ(x, -y, z), h = 12 * s, wb = 3.4 * s, wt = 4.4 * s;
  ctx.save(); if (o.rot) { ctx.translate(p[0], p[1]); ctx.rotate(o.rot); ctx.translate(-p[0], -p[1]); }
  ctx.fillStyle = 'rgba(20,16,20,.35)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], wb * 1.2, wb * .35, 0, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(p[0] - wt, 0, p[0] + wt, 0); g.addColorStop(0, 'rgb(196,186,170)'); g.addColorStop(.35, 'rgb(248,244,234)'); g.addColorStop(1, 'rgb(186,176,160)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p[0] - wb, p[1]); ctx.lineTo(p[0] - wt, p[1] - h); ctx.lineTo(p[0] + wt, p[1] - h); ctx.lineTo(p[0] + wb, p[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(150,96,62)'; ctx.fillRect(p[0] - wt * .93, p[1] - h * .58, wt * 1.86, h * .2);   /* la faja de cartón */
  ctx.fillStyle = 'rgb(232,226,214)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - h, wt, wt * .28, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(160,150,136)'; ctx.lineWidth = Math.max(.6 / U, .3 * s); ctx.stroke();
  if (s * U > 1.6) { ctx.fillStyle = 'rgb(36,56,150)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${Math.max(1, 1.55 * s)}px "Caveat", cursive`; ctx.fillText('HOLA, LINA', p[0], p[1] - h * .78);
    ctx.font = `700 ${Math.max(1, 1.3 * s)}px "Caveat", cursive`; ctx.fillText('· OTRA VEZ ·', p[0], p[1] - h * .24); ctx.strokeStyle = 'rgb(200,50,80)'; ctx.lineWidth = Math.max(.6 / U, .22 * s); ctx.beginPath(); const hx = p[0] + wt * .62, hy = p[1] - h * .82; ctx.moveTo(hx, hy + .5 * s); ctx.arc(hx - .35 * s, hy - .1 * s, .36 * s, PI * .25, PI * 1.25, true); ctx.arc(hx + .35 * s, hy - .1 * s, .36 * s, PI * 1.75, PI * .75); ctx.closePath(); ctx.stroke(); }
  ctx.restore(); }
/* EL PARAGUAS ROSA IGNÍFUGO DE LINA: u 0 (cerrado, de bastón) … 1 (abierto sobre la cabeza). (x, y, z): el puño; flip: hacia dónde se curva el puño.
   Es el que le regaló Fermín («Este no arde»): tela rosa con el ribete plateado de la tela ignífuga */
function dieParaguasAV(t, x, y, z, u, k = 1, flip = false) { if (z - CAM.z < 15) return; const s = PS(z) * k, p = PJ(x, -y, z), e = sm(clamp(u)), dir = flip ? -1 : 1, top = PJ(x + dir * 2 * k * e, -(y + lerp(48, 58, e) * k), z);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgb(80,50,44)'; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(p[0] - dir * 5 * s, p[1] - 1 * s); ctx.quadraticCurveTo(p[0] - dir * 5 * s, p[1] + 4 * s, p[0], p[1] + 3 * s); ctx.lineTo(top[0], top[1]); ctx.stroke();
  const w = lerp(3.5, 46, e) * s, hc = lerp(32, 16, e) * s, cy = top[1] + lerp(8, 1, e) * s;
  ctx.fillStyle = 'rgb(234,112,160)'; ctx.strokeStyle = 'rgb(176,64,110)'; ctx.lineWidth = Math.max(.6 / U, .45 * s);
  if (e < .35) { const bh = hc, b0 = top[1] + 3 * s; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.quadraticCurveTo(top[0] + w * 1.6, b0 + bh * .45, top[0] + w * .35, b0 + bh); ctx.lineTo(top[0] - w * .35, b0 + bh); ctx.quadraticCurveTo(top[0] - w * 1.6, b0 + bh * .45, top[0], top[1]); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(top[0], b0); ctx.lineTo(top[0] - w * .3, b0 + bh); ctx.stroke(); ctx.fillStyle = 'rgb(210,214,224)'; ctx.fillRect(top[0] - w * .9, b0 + bh * .55, w * 1.8, Math.max(1 / U, .7 * s)); }
  else { ctx.beginPath(); ctx.moveTo(top[0] - w, cy + hc); ctx.quadraticCurveTo(top[0] - w * .9, top[1] - 2 * s, top[0], top[1]); ctx.quadraticCurveTo(top[0] + w * .9, top[1] - 2 * s, top[0] + w, cy + hc);
    for (let i = 4; i >= 0; i--) { const xx = top[0] - w + i * w / 2.5; ctx.quadraticCurveTo(xx + w / 5, cy + hc * .72, xx, cy + hc); } ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(248,152,190)'; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(top[0] - w * .55, cy + hc * .9); ctx.lineTo(top[0] - w * .18, cy + hc * .95); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgb(220,224,236)'; ctx.lineWidth = Math.max(.6 / U, .6 * s); ctx.beginPath(); ctx.moveTo(top[0] - w, cy + hc); for (let i = 0; i < 5; i++) { const xx = top[0] - w + i * w / 2.5; ctx.quadraticCurveTo(xx + w / 5, cy + hc * .72, xx + w / 2.5, cy + hc); } ctx.stroke();
    ctx.fillStyle = 'rgb(70,50,46)'; ctx.fillRect(top[0] - .6 * s, top[1] - 2.4 * s, 1.2 * s, 2.6 * s); }
  ctx.restore(); }
/* LA CAJA DE SIFONES DEL CONDE (madera, con su rótulo), en el suelo, con los que quedan dentro (n) */
function dieCajaAV(t, x, z, n) { if (z - 20 - CAM.z < 20) return; box3({ x0: x - 34, x1: x + 34, y0: -30, y1: 0, z0: z - 20, z1: z + 20 }, { front: [120, 84, 50], top: [92, 64, 40], left: [96, 66, 40], right: [96, 66, 40] });
  const p = PJ(x, -15, z - 20.2), s = PS(z - 20); ctx.fillStyle = 'rgb(232,214,170)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${Math.max(2, 4.2 * s)}px "Space Mono", monospace`; ctx.fillText('CON GAS', p[0], p[1] - 2.6 * s); ctx.font = `${Math.max(2, 3 * s)}px "Space Mono", monospace`; ctx.fillText('CORTESÍA DEL CONDE', p[0], p[1] + 3 * s);
  for (let i = 0; i < Math.min(6, n); i++) { const sx = x - 25 + i * 10, sz = z - 6 + (i % 2) * 8, q = PJ(sx, -30, sz), r = 4 * PS(sz); ctx.fillStyle = 'rgb(44,112,72)'; ctx.fillRect(q[0] - r, q[1] - 16 * PS(sz), 2 * r, 16 * PS(sz)); ctx.fillStyle = 'rgb(210,214,222)'; ctx.fillRect(q[0] - r * .7, q[1] - 22 * PS(sz), r * 1.4, 6 * PS(sz)); ctx.fillStyle = 'rgba(200,255,230,.4)'; ctx.fillRect(q[0] - r * .6, q[1] - 15 * PS(sz), r * .3, 13 * PS(sz)); } }
/* LOS BILLETES DEL SIETE que escupe Tarifa por la trampilla (u 0…1: salen en tira) y la moneda que rueda (desde tm) */
function dieBilletesAV(t, x, y, z, u, tm, dir) { if (z - CAM.z < 15) return; const s = PS(z);
  const n = Math.round(clamp(u) * 6); for (let i = 0; i < n; i++) { const p = PJ(x + dir * (i * 6.5 + 3), -(y - i * 2.2 - Math.sin(i * 1.3) * 1.2), z - 1); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(dir * (.15 + i * .14));
    ctx.fillStyle = 'rgb(240,226,180)'; ctx.fillRect(-3.4 * s, -2 * s, 6.8 * s, 4 * s); ctx.fillStyle = 'rgb(200,70,60)'; ctx.fillRect(-3.4 * s, -2 * s, 1.6 * s, 4 * s); ctx.fillStyle = 'rgb(60,40,30)'; ctx.font = `700 ${Math.max(1, 2.2 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('7', .8 * s, .1 * s); ctx.restore(); }
  if (tm != null && t >= tm) { const a = t - tm, ro = Math.min(a, 1.2), px = x + dir * (8 + ro * 36), py = Math.max(0, y - 4 - 400 * Math.min(a, .3) ** 2), w = Math.abs(Math.cos(a * 14)) * 2.4 + .3, p = PJ(px, -py, z - 3), r = 2.4 * s;
    ctx.fillStyle = 'rgb(226,190,96)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - r, Math.max(.4 / U, w * s), r, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(150,110,40)'; ctx.lineWidth = Math.max(.5 / U, .3 * s); ctx.stroke(); } }
/* EL SEGUNDERO del reloj del bar: rojo, en las doce; en cada instante de tic intenta avanzar y se vuelve (no da el tac). En el plano de la pared */
function dieSegunderoAV(t, tics) { if (typeof BAR_MQ === 'undefined' || typeof barPlanoMQ !== 'function') return; const D = BAR_MQ.dentro, [cx, ch] = D.reloj, R0 = 19; let a = 0;
  for (const t0 of tics) { const e = t - t0; if (e >= 0 && e < .6) a = Math.max(a, (e < .05 ? e / .05 : Math.exp(-(e - .05) * 8) * Math.cos((e - .05) * 24)) * .105); }
  barPlanoMQ(cx, D.Z1 - 1.3, g => { g.translate(0, -ch); g.rotate(a); g.strokeStyle = 'rgb(214,38,40)'; g.lineWidth = .7; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, -R0 * .86); g.stroke(); g.fillStyle = 'rgb(214,38,40)'; g.beginPath(); g.arc(0, 0, 1.2, 0, TAU); g.fill(); }); }
/* EL BAR (barMQ) con lo de esta escena: la ventana (el neón del revés, el siete) y el hilo rojo del corcho van EN LA LISTA DE PROFUNDIDAD, detrás de
   todos (barMQ los pinta en color por encima de todo: aquí taparían a quien se pone delante), así que mientras pinta los suyos se callan */
function dieBarAV(t, o) { if (typeof barMQ !== 'function') { fill('#0c0b0c'); if (o.items) { o.items(put, t); flush(); } return null; }
  const V0 = typeof barVentanaMQ === 'function' ? barVentanaMQ : null, H0 = typeof barHiloMQ === 'function' ? barHiloMQ : null, Z1 = BAR_MQ.dentro.Z1;
  const o2 = { ...o, items: (put_, tt) => { if (typeof barPlanoMQ === 'function') put_(Z1 - .8, () => barPlanoMQ(0, Z1 - 1, g => { if (V0) V0(tt, g, o); if (H0) H0(g); })); if (o.items) o.items(put_, tt); } };
  let R = null; try { if (V0) barVentanaMQ = () => {}; if (H0) barHiloMQ = () => {}; R = barMQ(t, o2); } finally { if (V0) barVentanaMQ = V0; if (H0) barHiloMQ = H0; } return R; }

/* EL CUELLO DE LA GABARDINA DE RAMIRO, subido y torcido por detrás de la cabeza (una solapa beige, en celdas de su pixel art); Rosa se lo endereza
   (u 0 → 1: la solapa baja y se aplana contra la nuca). ojo: [x, y, z] de su ojo; dir: hacia dónde mira */
function dieCuelloAV(t, ojo, dir, z, u) { if (u >= 1 || z - CAM.z < 15 || typeof KFS === 'undefined') return; const cm = KFS.CELL, e = sm(u), px = (cx, cy) => toPx(PJ(ojo[0] - dir * cx * cm, -(ojo[1] - cy * cm), z));
  const cell = Math.max(1, Math.round(cm * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cel = [[4, 4], [4, 3], [5, 3], [5, 2], [5, 1], [6, 1], [6, 0]].map(([a, b]) => [lerp(a, a - .6, e), lerp(b, 4.4, e)]);
  for (const [a, b] of cel) { const p = px(a, b); ctx.fillStyle = 'rgb(30,26,30)'; ctx.fillRect(Math.round(p[0] - cell * .5) - 1, Math.round(p[1] - cell * .5) - 1, cell + 2, cell + 2); }
  for (const [a, b] of cel) { const p = px(a, b); ctx.fillStyle = b < 2.5 ? 'rgb(238,210,156)' : 'rgb(214,182,128)'; ctx.fillRect(Math.round(p[0] - cell * .5), Math.round(p[1] - cell * .5), cell, cell); }
  ctx.restore(); T0(); }
/* mientras Ramiro tiene el sifón dejado en la barra (de lo de Tarifa a que llega el siete: en la despedida tiene las alas libres) */
const dieDejaAV = t => t >= AVDIE.pago && t < AVDIE.siete + .3;
/* dónde tiene Lina el vaso de papel (abrazado, delante del pecho) */
const dieVasoSitioAV = T => [DIE_AV.LINA[0] - 13, 16, DIE_AV.LINA[1] - 5];
/* ---------- LOS PERSONAJES DEL BAR ---------- */
/* LA LÁMPARA del interrogatorio sobre la barra: se enciende para el armero (con su clic) y se apaga cuando Beige reparte; en la despedida, a media luz */
function dieLampAV(t, T) { const S = AVDIE; if (t >= T.lampOn && t < T.lampOff) { const e = t - T.lampOn; return e < .2 ? [1, 0, 1, .3, 1][Math.min(4, Math.floor(e / .04))] : 1; }
  if (t >= S.despedida - .4 && t < S.vaso) return .3 * diePasoAV(t, S.despedida - .4, S.despedida + .8) * (1 - diePasoAV(t, S.vaso - .5, S.vaso));
  return 0; }
/* cómo está cada uno en t: los pinta y devuelve la altura en pantalla de sus ojos (para los bocadillos) */
function dieRepartoAV(put_, t, T, P) { const A = DIE_AV, S = AVDIE, O = A.OJOS, cab = {}, E = T.equipoT;
  const fuera = t >= S.siete + 2.6;   /* el equipo ya ha salido al siete */
  const desp = t >= S.despedida - .2 && t < S.vaso, gira = t >= T.siete.bocina - .1 && t < S.mira;   /* gira: todos miran a la ventana */
  /* --- detrás de la barra: TEQUILA en su tarima (seca un vaso; al final, para y mira el reloj) y EL CONDE, subido a su caja --- */
  { const [x, z] = A.TEQ, mira = t >= T.mira - .3;
    if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, { ...(mira ? { blink: false } : {}) }, x, z, { erguido: true, y: 72, flip: gira && !mira, seca: mira ? null : 1, noMark: true, orejas: mira ? .5 : 0 });
    cab.tequila = dieCabAV(x, O.tequila, z); }
  if (!fuera) { const [x, z, y] = A.CONDE, fizz = T.psst[0], mira = t >= T.copa - .6 && t < S.despedida, lever = t >= fizz - .05 && t < fizz + .45 ? 1 : T.sif.some(s => t >= s - .5 && t < s - .15) ? .7 : 0;
    put_(z + 6, () => box3({ x0: x - 30, x1: x + 30, y0: -y, y1: 0, z0: z - 14, z1: z + 14 }, { front: [70, 52, 36], top: [90, 66, 46] }));
    dieVecAV(put_, t, 'conde', { talk: dieHablaAV('conde', t), happy: (t >= S.bares - .3 && t < S.baresE + .5) || (t > T.sif[5] + .2 && t < S.reparte) || (t >= S.luegoE && t < S.despedida), lever, fizz: t >= fizz && t < fizz + .7 ? 3 : 1 }, x, z, { y, flip: mira || gira, shadow: false });
    cab.conde = dieCabAV(x, O.conde, z); }
  /* --- los sifones sobre la barra (hasta que los cogen): 0 Ramiro, 1 la Copia; 2…5, el pueblo (se los lleva Beige) --- */
  for (let i = 0; i < 6; i++) { if (i === 0 && t >= T.coge[0] && !dieDejaAV(t)) continue; if (i === 1 && t >= T.coge[1]) continue; if (i >= 2 && t >= T.lampOff + .2) continue; const q = dieSifSitioAV(t, T, i); if (!q) continue;
    if (typeof sifonAV === 'function') sifonAV(put_, t, q[0], q[1], q[2], { k: .8, ang: q[3], nivel: 1, zs: DIE_AV.ZSIF, ono: false }); }
  /* --- delante de la barra: RAMIRO y LA COPIA en sus taburetes, con sus sifones --- */
  if (!fuera) {
    const [rx, rz] = A.RAM, ramFlip = desp || (t >= S.reparte && t < S.equipo), sh = ramFlip ? -1 : 1, tiene = t >= T.coge[0] && !dieDejaAV(t), quack = dieHablaAV('ramiro', t);
    const firma = t >= E.ramiro - .05 && t < E.ramiro + .7, fR = { spy: true, quack: quack || (firma && t < E.ramiro + .3), sad: t >= S.vuelve && t < S.vaso - .3 }, R = typeof ramiroMQ === 'function' ? ramiroMQ(put_, t, rx, rz, { taburete: true, flip: gira ? false : ramFlip, f: fR, ...(tiene ? { vaso: { a: 0 } } : {}), zs: rz - .3 }) : null;
    if (tiene && typeof sifonAV === 'function') { const vp = R && R.vaso ? R.vaso : [rx + sh * 14, 62 + 22, rz - 2], up = diePasoAV(t, T.coge[0], T.coge[0] + .3), s0 = A.SIF[0];
      const apunta = t >= T.sif[5] + .4 && t < S.reparte ? .22 * diePasoAV(t, T.sif[5] + .4, T.sif[5] + .8) : firma ? .42 * Math.sin(clamp((t - E.ramiro + .05) / .75) * PI) : 0, fl = gira ? false : ramFlip;
      sifonAV(put_, t, lerp(s0[0], vp[0] + (fl ? -1 : 1) * 2, up), lerp(A.BARRA + 9.6, vp[1] + 4, up), lerp(s0[1], rz - 1.5, up), { quien: 'ramiro', flip: fl, k: .8, nivel: 1, agita: [T.agita[0]], ang: apunta, zs: rz - 1.2 }); }
    cab.ramiro = dieCabAV(rx, O.ramiro, rz);
    if (R && R.ojo && t < T.cuello + .5) put_(rz - .32, () => dieCuelloAV(t, R.ojo, ramFlip ? -1 : 1, rz - .32, diePasoAV(t, T.cuello - .15, T.cuello + .25)));
    const [cx, cz] = A.COP, cTiene = t >= T.coge[1], tac = E.copia;
    if (typeof copiaMT === 'function') copiaMT(put_, t, cx, cz, { flip: !gira, y: 62, clavel: 1, noMark: true, ...(t >= tac - .05 && t < tac + .4 ? { empuja: clamp((t - tac + .05) / .45), alcance: 8 } : {}) });
    if (cTiene && typeof sifonAV === 'function') { const WC = typeof PAT_CV !== 'undefined' ? PAT_CV.WC : 54.6, up = diePasoAV(t, T.coge[1], T.coge[1] + .3), d = gira ? 1 : -1, hx = cx + d * (WC / 2 + 3.5), hy = 62 + 27;
      sifonAV(put_, t, lerp(A.SIF[1][0], hx, up), lerp(A.BARRA + 9.6, hy, up), lerp(A.SIF[1][1], cz - 1.5, up), { quien: 'copia', flip: !gira, k: .82, nivel: 1, agita: [T.agita[1]], ang: t >= T.sif[5] + .5 && t < S.reparte ? .22 * diePasoAV(t, T.sif[5] + .5, T.sif[5] + .9) : 0, zs: cz - 1.2 }); }
    cab.copia = dieCabAV(cx, O.copia, cz);
  }
  /* --- ROSA: le endereza el cuello (se pone de puntillas y se le arrima) y, al final, se apoya en él --- */
  { const [x, z] = A.ROSA, cue = T.cuello, lean = desp ? diePasoAV(t, cue - .35, cue) * (1 - diePasoAV(t, cue + .8, cue + 1.2)) : 0, apoya = t >= S.vuelvoE + .05 && t < S.vaso ? diePasoAV(t, S.vuelvoE + .05, S.vuelvoE + .55) : 0;
    dieVecAV(put_, t, 'rosa', { sad: t >= S.vuelve - .1 && t < S.vaso, happy: t >= T.rosaFinal - .25 && t < S.vaso, ...(lean > .5 ? { blink: true } : {}) }, x + 12 * lean + 8 * apoya, z, { flip: false, y: 6 * lean, rot: .08 * lean + .07 * apoya, who: 'rosa' });
    cab.rosa = dieCabAV(x, O.rosa, z); }
  /* --- EL FAROL DE PILOTO, en la barra (en su firma, la llama se alza y suelta chispas); cuando salen, se lo lleva Lina --- */
  if (!fuera && typeof pilotoFarolAV === 'function') { const [fx, fz] = A.FAROL; put_(fz - .5, () => { pilotoFarolAV(t, fx, A.BARRA, fz, { k: 1, happy: (t > E.piloto && t < E.piloto + 1.4) || (t >= S.guardoE && t < S.siete), entra: E.piloto, salta: 1 }); }); }
  /* --- LINA (con su paraguas rosa, que abre en su firma), FERMÍN (le da el vaso), DÚPLEX y BOTONES --- */
  if (!fuera) { const [lx, lz] = A.LINA, ab = diePasoAV(t, E.lina - .08, E.lina + .25) * (1 - diePasoAV(t, S.torre + .4, S.torre + 1.0));
    dieVecAV(put_, t, 'linaI', { happy: (t >= E.lina && t < E.lina + 1.4) || (t >= S.guardo - .2 && t < S.siete), blush: t >= T.vaso && t < S.guardo }, lx, lz, { flip: !gira, who: 'linaI' });
    { const ux = lerp(lx + 17, lx - 3, ab), uz = lerp(lz + 1.2, lz - 1.5, ab); put_(uz, () => dieParaguasAV(t, ux, 26, uz, ab, 1, true)); }
    cab.linaI = dieCabAV(lx, O.linaI, lz); }
  { const vaso = t >= S.vaso - .7 && t < S.siete + 2.6, [fx1, fz1] = A.FERMIN, [fx2, fz2] = A.FERMIN2, an = diePasoAV(t, S.vaso - .7, S.vaso - .15), anda = vaso && t < S.vaso - .15;
    const fx = vaso ? lerp(fx1, fx2, an) : fx1, fz = vaso ? lerp(fz1, fz2, an) : fz1, ofrece = t >= S.vaso - .15 && t < T.vaso + .1;
    dieVecAV(put_, t, 'fermin', { worry: !(t >= S.guardo && t < S.siete), smile: t >= S.guardo && t < S.siete, blush: t >= T.fermin && t < S.siete, ...(ofrece ? { arms: 'torch' } : {}), ...(anda && typeof andarTP === 'function' ? andarTP(t, .12) : {}) }, fx + Math.sin(t * 40) * .5, fz, { flip: gira, y: anda ? Math.abs(Math.sin(t * 24)) * 1.5 : 0 });
    cab.fermin = dieCabAV(fx, O.fermin, fz);
    if (t >= S.vaso - .15 && t < S.siete + 2.6) { const q = dieVasoSitioAV(T), deja = diePasoAV(t, T.vaso - .3, T.vaso), vx = lerp(fx + 20, q[0], deja), vy = lerp(30, q[1], deja) + Math.sin(deja * PI) * 6, vz = lerp(fz - 3, q[2], deja); put_(vz, () => dieVasoAV(vx, vy, vz, .95)); } }
  if (!fuera) { const [dx, dz] = A.DUPLEX, [bx, bz] = A.BOTONES;
    dieVecAV(put_, t, 'duplex', { happy: t >= E.duplex && t < S.torreE + .5, scan: (t >= E.duplex && t < E.duplex + .9) || (t >= diePalabraAV(S.torre, 'Planta') && t < S.torreE), print: t >= E.duplex + .2 && t < E.duplex + .9 }, dx, dz, { flip: !gira, who: 'duplex' });
    cab.duplex = dieCabAV(dx, O.duplex, dz);
    const lit = t >= E.botones && t < E.botones + .9;
    dieVecAV(put_, t, 'botones', { happy: t >= S.planta - .1 && t < S.plantaE + .4, disp: t >= E.botones ? (t < S.planta - .3 ? '100' : '^') : '--', ...(lit ? { lit: 'all', arms: 'up' } : {}) }, bx, bz, { flip: false, who: 'botones' });
    cab.botones = dieCabAV(bx, O.botones, bz); }
  /* --- DON TARIFA: «Esta la pago yo.»: escupe la tira de billetes del siete y la moneda rueda --- */
  { const [x, z] = A.TARIFA; dieVecAV(put_, t, 'tarifa', { talk: dieHablaAV('tarifa', t) || (t >= S.pagoE && t < T.moneda + .5), laugh: t >= T.moneda && t < T.moneda + .8 }, x, z, { flip: false, who: 'tarifa' });
    if (t >= S.pago) put_(z - 2, () => dieBilletesAV(t, x - 8, 30, z - 3, seg(t, S.pagoE - .3, T.moneda + .1), T.moneda, 1));
    cab.tarifa = dieCabAV(x, O.tarifa, z); }
  /* --- EL PUEBLO: al fondo; mientras Beige reparte, en su cola --- */
  dieGenteAV(put_, t, T, P);
  return cab; }
/* EL PUEBLO QUE SE QUEDA: cada uno en su sitio; los de la cola de Beige, en la cola mientras reparte (el primero coge su sifón en su sello y se
   va), y después, otra vez en su sitio, con su sifón */
function dieGenteAV(put_, t, T, P) { const A = DIE_AV, S = AVDIE, reparte = t >= S.reparte - .3 && t < S.equipo, gira = t >= T.siete.bocina && t < S.mira;
  for (const [id, x, z, y, flip] of A.GENTE) { const c = A.COLA.indexOf(id); if (reparte && c >= 0) continue;
    dieVecAV(put_, t, id, { ...(id === 'prospero' ? { sash: true } : {}), ...(gira && t < T.siete.bocina + 1.2 ? { wide: true } : {}) }, x, z, { y, flip: gira ? false : flip });
    if (c >= 0 && t >= S.equipo && typeof sifonAV === 'function') { const alto = elencoCanvas(id, {}).height * ELENCO[id].cell; sifonAV(put_, t, x + (flip ? -14 : 14), y + alto * .4, z - 1.5, { k: .6, nivel: 1, ono: false, flip, zs: z - 1.5 }); } }
  /* BEIGE con su caja de sifones; la cola, por orden alfabético */
  const [bx, bz] = A.BEIGE, sel = T.sellos, ultimo = sel.reduce((a, s, i) => t >= s ? i : a, -1), da = sel.some(s => t >= s - .08 && t < s + .25);
  dieVecAV(put_, t, 'beige', { ...(da ? { point: true } : {}), happy: t > sel[5] + .2 && t < S.siete }, bx, bz, { flip: false });
  put_(A.CAJA[1], () => dieCajaAV(t, A.CAJA[0], A.CAJA[1], 6 - Math.max(0, ultimo + 1)));
  if (!reparte) return;
  A.COLA.forEach((id, i) => { const ts = sel[i], va = t >= ts, sale = clamp((t - ts) / 1.1), adelanta = sel.reduce((n, s, j) => n + (j < i ? diePasoAV(t, s + .1, s + .5) : 0), 0);
    let x = A.COLA0[0] + (i - adelanta) * A.COLAD, z = A.COLA0[1];
    if (va) { if (sale >= 1) return; x = A.COLA0[0] + 380 * sm(sale); z = A.COLA0[1] - 60 * sm(sale); }
    const anda = (va && sale < 1) || sel.some((s, j) => j < i && t >= s + .1 && t < s + .5), pipaDisp = id === 'pipa' && t >= T.psst[1] - .05 && t < T.psst[2] + .6;
    dieVecAV(put_, t, id, { ...(id === 'prospero' ? { sash: true } : {}), ...(anda && typeof andarTP === 'function' ? andarTP(t, .13) : {}), happy: va && !pipaDisp, ...(pipaDisp ? { wide: true } : {}) }, x, z, { flip: false, y: anda ? Math.abs(Math.sin(t * 22)) * 2 : 0 });
    if (va && typeof sifonAV === 'function') { const alto = elencoCanvas(id, {}).height * ELENCO[id].cell; sifonAV(put_, t, x + 15, alto * .42, z - 1.5, { k: .7, nivel: 1, ono: id === 'pipa', ...(id === 'pipa' ? { dispara: [T.psst[1]], hacia: [x + 40, 300, z + 20], ang: 1.1 } : {}), zs: z - 1.5 }); } }); }

/* LA LUZ DEL BAR DE NOCHE: el ambiente baja, y quedan la botellería (cálida), el farol de Piloto (azul), el neón de la ventana (rojo) y, al final,
   las luces del siete que barren la sala por las lamas (franjas que pasan) */
function dieLuzBarAV(t, T, P) { const S = AVDIE, A = DIE_AV, L = [], dk = diePasoAV(t, S.despedida - .4, S.despedida + 1.2) * (1 - diePasoAV(t, S.vaso - .6, S.vaso)), desp = dk > 0;
  const amb = mixc(P.n === 'reloj' || P.n === 'relojFin' ? [118, 112, 126] : [124, 118, 130], [66, 60, 76], dk);
  L.push(dieLuzAV(20, 175, 950, 330, [255, 222, 178], .62 * (1 - .4 * dk), { sy: .55 }));
  L.push(dieLuzAV(-30, 70, 660, 420, [255, 206, 156], .34 * (1 - dk)));
  if (t < S.siete + 2.6) { const [fx, fz] = A.FAROL, E = T.equipoT, fl = .92 + .08 * Math.sin(t * 13) + (t > E.piloto && t < E.piloto + .9 ? .5 * Math.exp(-(t - E.piloto) * 3) : 0); L.push(dieLuzAV(fx, 112, fz, 170, [130, 168, 255], .95 * fl)); }
  L.push(dieLuzAV(410, 190, 955, 300, [255, 86, 106], .5 * (.95 + .05 * Math.sin(t * 50))));
  L.push(dieLuzAV(-480, 220, 950, 260, [255, 200, 150], .3));
  /* la despedida: el bar se queda a oscuras y una luz cálida, baja, sobre los dos (la de la lámpara a media luz) */
  if (desp) { const [rx, rz] = A.RAM, [ox, oz] = A.ROSA; L.push(dieLuzAV(-56, 92, 630, 150, [255, 226, 188], .7 * dk)); L.push(dieLuzAV(rx - 6, A.OJOS.ramiro, rz - 2, 60, [255, 230, 196], .7 * dk)); L.push(dieLuzAV(ox + 8, A.OJOS.rosa, oz - 2, 62, [255, 222, 186], .8 * dk)); L.push(dieLuzAV(-40, 150, 700, 200, [255, 236, 206], .3 * dk)); }
  /* el siete: los faros entran por las lamas y barren la sala de derecha a izquierda; luego, parado, su luz cálida en la ventana */
  const ll = T.siete.llega, bar = seg(t, ll[0] + 1.6, T.siete.freno), franjas = [];
  if (bar > 0 && bar < 1) { const k = Math.sin(bar * PI), xc = lerp(W * 1.35, -W * .35, bar); for (let i = -3; i <= 3; i++) { const x = xc + i * W * .09, w = W * .035; franjas.push([[x, 0], [x + w, 0], [x + w - H * .5, H], [x - H * .5, H]]); L.push({ poly: franjas[franjas.length - 1], col: [255, 246, 220], a: .55 * k }); } }
  if (t >= T.siete.freno - .3) L.push(dieLuzAV(410, 160, 955, 360, [255, 200, 130], .45 * diePasoAV(t, T.siete.freno - .3, T.siete.puerta + .3)));
  dieMapaAV(amb, L);
  /* las franjas de los faros, que además brillan */
  if (franjas.length) { const k = Math.sin(bar * PI); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,244,214,${.16 * k})`; for (const q of franjas) { ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); } ctx.restore(); T0(); }
  /* el resplandor del farol */
  if (t < S.siete + 2.6) { const [fx, fz] = A.FAROL; if (fz - CAM.z > 20) { const p = diePxAV(fx, 109, fz); dieHaloAV(p[0], p[1], 46 * PS(fz) * U, [140, 180, 255], .4); } } }

/* ---------- LA ESCENA ---------- */
function sceneDiezAV(t) { const S = AVDIE, T = dieTiemposAV(), A = DIE_AV, P = dieCorteAV(t, T.K, S.END); T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; SHX = SHY = 0;
  if (P.n === 'nivel') { dieNivelAV(t, T, P); fadeTo('#000', 0); return; }
  camSet(dieCamAV(t, P, T));
  const lamp = dieLampAV(t, T), bus = diePasoAV(t, T.siete.freno - .6, T.siete.freno + .1), gris = P.n === 'reloj' || P.n === 'relojFin' ? .82 : A.GRIS;
  let cab = {};
  dieBarAV(t, { gris, lleno: 0, lampara: lamp, bus, neon: 1, items: put_ => { if (P.n === 'vasoIns') { dieVasoInsItemsAV(put_, t, T); return; } cab = dieRepartoAV(put_, t, T, P); },
    color: () => { dieSegunderoAV(t, T.reloj.concat([T.mira + .3, T.mira + 1.5])); } });
  dieLuzBarAV(t, T, P);
  postFx(t, A.TONO);
  /* los bocadillos: la y de los ojos de quien habla */
  for (const k in cab) POS[k] = cab[k];
  POS.tequila = P.n === 'tequila' ? cab.tequila : H * .2;
  /* fundidos: de negro al empezar (del farol de la cocina); a negro al final */
  fadeTo('#000', 1 - diePasoAV(t, S.A + .1, S.A + 1.6));
  fadeTo('#000', diePasoAV(t, S.END - 1.2, S.END - .05)); }
/* INSERTO: la ventanita de nivel del sifón (LLENO · ½ · VACÍO), el agua con gas: un sifón que llega a la barra, a la luz de la lámpara */
function dieNivelAV(t, T, P) { camSet(dieCamAV(t, P, T)); fill('#0b0a0b');
  dieBarAV(t, { gris: .3, lleno: 0, lampara: 1, ventilador: false, humo: false, items: put_ => { for (let i = 0; i < 6; i++) { const q = dieSifSitioAV(t, T, i); if (q && typeof sifonAV === 'function') sifonAV(put_, t, q[0], q[1], q[2], { k: .8, ang: q[3], nivel: 1, zs: DIE_AV.ZSIF, ono: false }); } } });
  postFx(t, DIE_AV.TONO); }
/* INSERTO: el vaso de papel de Fermín delante de Lina (HOLA, LINA · OTRA VEZ) */
function dieVasoInsItemsAV(put_, t, T) { const A = DIE_AV, q = dieVasoSitioAV(T); put_(q[2], () => dieVasoAV(q[0], q[1], q[2], .95)); dieVecAV(put_, t, 'linaI', { happy: true, blush: true }, A.LINA[0], A.LINA[1], { flip: true }); }

/* =====================================================================
   EL SIETE · por dentro, 22:00
   ===================================================================== */
/* LOS SITIOS: los asientos del siete (BUS_MN.asiento(fila, 'v' ventanilla | 'p' pasillo)): Lina, delante, en la ventanilla de la fila 1; Ramiro
   (ventanilla) y la Copia (pasillo), juntos en la fila 2; Dúplex y Botones detrás, en la 3. El farol de Piloto, en el cojín, entre los dos (en la
   costura de los dos asientos: z 422). OJOS: la altura de los ojos sobre el cojín (para los bocadillos) */
const SIE_AV = { SITIO: { linaI: [1, 'v'], ramiro: [2, 'v'], copia: [2, 'p'], duplex: [3, 'v'], botones: [3, 'p'] }, FZ: 422, OJOS: { ramiro: 36, copia: 40, linaI: 50 },
  TONO: { tone: [222, 228, 255], vig: .7 } };
const sieSitioAV = id => { const [f, l] = SIE_AV.SITIO[id]; return typeof BUS_MN !== 'undefined' ? BUS_MN.asiento(f, l) : [({ 1: 196, 2: -54, 3: -304 }[f]) - (l === 'p' ? 104 : 0), l === 'p' ? 384 : 460]; };
let SIE_T_AV = null;
function sieTiemposAV() { if (SIE_T_AV) return SIE_T_AV; const S = AVSIE, r2 = dieR2AV, G = (k, d) => dieSonAV('AVSIE', k, d), cada = (t0, n, p) => Array.from({ length: n }, (_, k) => r2(t0 + k * p));
  const T = { silencio: G('silencio', [r2(S.si2 - .3), r2(S.si2E + .45)]), baches: G('baches', [3.4, 8.7, 13.9, 19.6, 24.4].map(d => r2(S.A + d))), luces: G('luces', cada(r2(S.luces + 1.2), 9, .9)), pedal: G('pedal', [S.luces, S.END]) };
  /* EL MONTAJE */
  T.K = [[S.A, 'abre'], [r2(S.A + 6.7), 'farol'], [r2(S.miedo - 2.1), 'dos'], [r2(S.miedo - .2), 'ram'], [r2(S.miedo2 - .2), 'cop'], [r2(S.si - .2), 'ram2'],
    [r2(S.siE + .25), 'cop2'], [r2(S.si2E + .1), 'dos2'], [r2(S.luces + .9), 'lina'], [r2(S.luces + 4.5), 'fuera'], [r2(S.luces + 7.3), 'todos']];
  /* las farolas de la carretera que pasan (cada una barre las caras): en el campo, espaciadas; luego, las luces de Rejilla (SON_AV.AVSIE.luces) */
  T.pasan = cada(r2(S.A + 1.1), Math.floor((S.luces - S.A - 1.1) / 2.7), 2.7).filter(tp => tp + .7 < T.silencio[0] || tp > T.silencio[1]).concat(T.luces);   /* en el silencio no pasa ninguna */
  if (typeof IMG_AV !== 'undefined') IMG_AV.AVSIE = { cortes: T.K.map(k => k[0]), pasan: T.pasan };
  return SIE_T_AV = T; }
/* LAS CÁMARAS (cEnc(x, z, ps, −h, sy, cz, −ch): el autobús de lado, desde el pasillo) */
function sieCamAV(t, P) { const u = seg(t, P.a, P.b), C = (x, z, ps, h, sy, cz, ch) => cEnc(x, z, ps, -h, sy, cz, -ch), M = (a, b, v = u) => dieMezAV(C(...a), C(...b), v);
  const R = sieSitioAV('ramiro'), Cp = sieSitioAV('copia'), Li = sieSitioAV('linaI'), Y = typeof BUS_MN !== 'undefined' ? BUS_MN.Y : 38, fx = (R[0] + Cp[0]) / 2;
  switch (P.n) {
    case 'abre': return M([fx + 20, 500, 5.4, 118, 40, 100, 118], [-60, 430, 2.5, 80, -10, -100, 132], sm(seg(t, P.a + .6, P.b - .3)));
    case 'farol': return M([fx, SIE_AV.FZ, 12, Y + 12, -60, -60, Y + 30], [fx, SIE_AV.FZ, 13.5, Y + 12, -60, -60, Y + 30]);
    case 'dos': return M([fx, 420, 5.2, Y + 34, -40, -60, 122], [fx, 420, 5.6, Y + 34, -40, -60, 122]);
    case 'ram': return M([R[0] + 6, R[1], 7.6, Y + 36, -120, -80, 104], [R[0] + 6, R[1], 8.2, Y + 36, -120, -80, 104]);
    case 'cop': return M([Cp[0] + 6, Cp[1], 7.4, Y + 40, -120, -80, 104], [Cp[0] + 6, Cp[1], 8.0, Y + 40, -120, -80, 104]);
    case 'ram2': return M([R[0] + 6, R[1], 8.6, Y + 36, -130, -80, 104], [R[0] + 6, R[1], 9.4, Y + 36, -130, -80, 104]);
    case 'cop2': return M([Cp[0] + 6, Cp[1], 8.4, Y + 40, -130, -80, 104], [Cp[0] + 6, Cp[1], 9.6, Y + 40, -130, -80, 104]);
    case 'dos2': return M([fx, 420, 5.6, Y + 34, -40, -60, 120], [fx, 420, 6.0, Y + 34, -40, -60, 120]);
    case 'lina': return M([Li[0] + 20, Li[1], 6.6, Y + 50, -110, -80, 112], [Li[0] + 20, Li[1], 7.4, Y + 50, -110, -80, 112]);
    case 'fuera': return M([470, 500, 8.4, 116, 40, 340, 116], [470, 500, 9.6, 118, 40, 350, 118]);
    case 'todos': return M([-6, 440, 3.6, 70, -90, -100, 112], [0, 440, 3.9, 70, -90, -100, 112]);
  }
  return C(15, 420, 2.9, 86, -10, -60, 140); }
/* LA TORRE SINERGIA a lo lejos, por los cristales (en el plano del cristal, recortada a los huecos): la silueta, sus ventanas, y arriba la cúpula
   del Gran Escáner encendida, con su haz. k: cuánto se ha acercado (0…1) */
function sieTorreAV(t, k) { if (typeof BUS_MN === 'undefined') return; const B = BUS_MN, Z = B.ZW + .3; if (Z - CAM.z < 30) return; const P = B.P, xl = CAM.x + (-SW / 2 - CAM.tx) / PS(Z), xr = CAM.x + (SW / 2 - CAM.tx) / PS(Z), k0 = Math.floor((xl + 125) / P), k1 = Math.floor((xr + 125) / P);
  ctx.save(); ctx.beginPath(); for (let m = k0; m <= k1; m++) { const a = PJ(m * P - 125 + 13, -164, Z), b = PJ((m + 1) * P - 125 - 13, -67, Z); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } ctx.clip();
  const s = PS(Z), cx = CAM.x + 30 + Math.sin(t * .05) * 4, hz = -104, hT = lerp(24, 48, k), wT = lerp(4.5, 9, k), base = PJ(cx, hz, Z), top = PJ(cx, hz - hT, Z);
  ctx.fillStyle = 'rgb(10,12,20)'; ctx.fillRect(base[0] - wT / 2 * s, top[1], wT * s, base[1] - top[1]);
  ctx.fillStyle = 'rgba(236,240,250,.8)'; for (let j = 0; j < 22; j++) for (let i = 0; i < 4; i++) { if (hsh(i + j * 7, 3) < .45) continue; const y = top[1] + (j + 1.4) / 24 * (base[1] - top[1]); ctx.fillRect(base[0] - wT / 2 * s + (i + .5) / 4.4 * wT * s, y, Math.max(1, .5 * s), Math.max(1, .5 * s)); }
  /* la cúpula y el haz del escáner que barre */
  const dc = [top[0], top[1] - 1.4 * s * lerp(1, 1.6, k)], rc = wT * .55 * s, pul = .75 + .25 * Math.sin(t * 3.1);
  ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(dc[0], dc[1], 0, dc[0], dc[1], rc * 6); g.addColorStop(0, `rgba(190,230,255,${.8 * pul})`); g.addColorStop(.3, `rgba(120,190,255,${.3 * pul})`); g.addColorStop(1, 'rgba(120,190,255,0)'); ctx.fillStyle = g; ctx.fillRect(dc[0] - rc * 6, dc[1] - rc * 6, rc * 12, rc * 12);
  ctx.fillStyle = `rgba(220,244,255,${.9 * pul})`; ctx.beginPath(); ctx.arc(dc[0], dc[1] + rc * .2, rc, PI, TAU); ctx.fill();
  const an = Math.sin(t * .7) * .6 - PI / 2, L = 60 * s; ctx.fillStyle = `rgba(170,220,255,${.16 * pul})`; ctx.beginPath(); ctx.moveTo(dc[0], dc[1]); ctx.lineTo(dc[0] + Math.cos(an - .05) * L, dc[1] + Math.sin(an - .05) * L); ctx.lineTo(dc[0] + Math.cos(an + .05) * L, dc[1] + Math.sin(an + .05) * L); ctx.closePath(); ctx.fill();
  ctx.restore(); T0(); }
/* EL EQUIPO EN EL SIETE: cada uno en su asiento, con el traqueteo; devuelve la y de sus ojos en pantalla */
function sieRepartoAV(put_, t, T, P) { const S = AVSIE, O = SIE_AV.OJOS, Y = typeof BUS_MN !== 'undefined' ? BUS_MN.Y : 38, bote = typeof busBoteMN === 'function' ? busBoteMN(t) : 0, cab = {};
  const miran = t >= S.luces + .4;   /* al final, todos miran adelante, a Rejilla */
  const [rx, rz] = sieSitioAV('ramiro'), [cx, cz] = sieSitioAV('copia'), [lx, lz] = sieSitioAV('linaI'), [dx, dz] = sieSitioAV('duplex'), [bx, bz] = sieSitioAV('botones');
  /* Ramiro: mira a la Copia (a su izquierda) mientras hablan; tras su «...Sí.», parpadea despacio y se queda mirándola */
  const quack = dieHablaAV('ramiro', t), mira = t >= S.miedo - 1.4 && !miran;
  if (typeof ramiroCV === 'function') ramiroCV(put_, t, rx, rz, { y: Y + bote, sentado: 1, flip: mira, f: { spy: true, quack, ...(t >= S.si2E + .2 && t < S.si2E + .45 ? { blink: true } : {}) } });
  else dieVecAV(put_, t, 'ramiro', { spy: true }, rx, rz, { y: Y + bote, flip: mira });
  cab.ramiro = dieCabAV(rx, Y + O.ramiro + bote, rz);
  const arrima = t >= S.si2E && t < S.luces + .4 ? diePasoAV(t, S.si2E, S.si2E + .8) : 0;
  if (typeof copiaMT === 'function') copiaMT(put_, t, cx + 5 * arrima, cz, { flip: miran, y: Y + bote, clavel: 1, noMark: true, ...(arrima > 0 ? { rot: .07 * arrima } : {}), ...(t >= S.si2 - .1 && t < S.si2 + .3 ? { vibra: .3 } : {}) });
  cab.copia = dieCabAV(cx, Y + O.copia + bote, cz);
  /* el farol de Piloto, en la costura de los dos asientos: con «¿Tienes miedo?» se encoge; con el «Sí» de ella, sonríe */
  const fx = (rx + cx) / 2 + 2; if (typeof pilotoFarolAV === 'function') put_(SIE_AV.FZ - .5, () => pilotoFarolAV(t, fx, Y + bote * .6, SIE_AV.FZ, { k: 1, miedo: t >= S.miedo + .3 && t < S.si2, happy: t >= S.si2 + .6 && t < S.luces + 2 }));
  dieVecAV(put_, t, 'linaI', { happy: false, wide: t >= T.luces[0] - .1 && t < T.luces[0] + .5 }, lx, lz, { y: Y + bote, flip: false, who: 'linaI' });
  cab.linaI = dieCabAV(lx, Y + O.linaI + bote, lz);
  dieVecAV(put_, t, 'duplex', { blink: t % 4.2 < .2 }, dx, dz, { y: Y + bote, flip: false });
  dieVecAV(put_, t, 'botones', { disp: '7' }, bx, bz, { y: Y + bote, flip: false });
  return { cab, farol: [fx, Y + 10 + bote, SIE_AV.FZ] }; }
/* LA LUZ: el autobús a oscuras (los fluorescentes, casi apagados), el farol que ilumina las caras, y las farolas que pasan y las barren
   (cálidas en el campo; frías, y cada vez más seguidas, al llegar a Rejilla) */
function sieLuzAV(t, T, P, F) { const S = AVSIE, L = [], frio = seg(t, S.luces - 2, S.END), sil = t >= T.silencio[0] && t < T.silencio[1];
  const amb = mixc([116, 124, 166], [128, 138, 178], frio);
  if (F) { const fl = .9 + .06 * Math.sin(t * 13) + .04 * Math.sin(t * 29), mie = t >= S.miedo + .3 && t < S.si2 ? .82 : 1, sube = t >= S.si2 + .1 && t < S.si2 + 2 ? 1 + .25 * Math.sin(clamp((t - S.si2 - .1) / 1.9) * PI) : 1;
    L.push(dieLuzAV(F[0], F[1], F[2], 150, [150, 184, 255], 1.05 * fl * mie * sube)); L.push(dieLuzAV(F[0], F[1], F[2], 46, [255, 255, 255], .5 * fl)); }
  /* cada farola que pasa: una franja blanda que cruza la pantalla de derecha a izquierda en 0,7 s */
  const col = mixc([255, 196, 130], [196, 214, 255], frio);
  for (const tp of T.pasan) { const e = (t - tp) / .7; if (e < 0 || e > 1) continue; const x = lerp(W * 1.25, -W * .25, e), w = W * .22;
    L.push({ poly: [[x - w, 0], [x + w, 0], [x + w * .6, H], [x - w * 1.4, H]], col, a: .42 * Math.sin(e * PI) }); }
  /* la ventanilla: el resplandor de Rejilla, que se acerca */
  if (typeof BUS_MN !== 'undefined') { const p = diePxAV(CAM.x, 120, BUS_MN.ZW); L.push({ p, r: W * .7, col: [170, 196, 255], a: .3 + .35 * frio, sy: .45 }); }
  dieMapaAV(amb, L);
  /* y además brillan: cada farola, un velo que pasa */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  for (const tp of T.pasan) { const e = (t - tp) / .7; if (e < 0 || e > 1) continue; const x = lerp(W * 1.25, -W * .25, e), w = W * .12, g = ctx.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, cssc(col, 0)); g.addColorStop(.5, cssc(col, (tp >= T.luces[0] - .01 ? .22 : .12) * Math.sin(e * PI))); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - w * 1.5, 0, w * 3, H); }
  ctx.restore(); T0();
  if (F && F[2] - CAM.z > 20) { const p = diePxAV(F[0], F[1], F[2]); dieHaloAV(p[0], p[1], 60 * PS(F[2]) * U, [140, 180, 255], .45); } }
function sceneSieteAV(t) { const S = AVSIE, T = sieTiemposAV(), P = dieCorteAV(t, T.K, S.END); T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; SHX = SHY = 0;
  /* los baches: la cámara bota */
  for (const b of T.baches) { const e = t - b; if (e >= 0 && e < .6) { SHY += Math.sin(e * 38) * Math.exp(-e * 7) * 4 * H / 720; SHX += Math.sin(e * 23) * Math.exp(-e * 7) * 1.2 * H / 720; } }
  camSet(sieCamAV(t, P)); fill('#07080e');
  let R = { cab: {}, farol: null };
  const lejos = P.n === 'fuera' ? seg(t, P.a, S.END) : 0;
  if (typeof sieteDN === 'function') sieteDN(t, { lluvia: 1.4, paisaje: seg(t, S.A + 3, S.luces + 1), amanece: 0, vel: 1.25, luz: .1, cosas: true,
    items: put_ => { R = sieRepartoAV(put_, t, T, P); if (P.n === 'fuera' || P.n === 'lina') put_(typeof BUS_MN !== 'undefined' ? BUS_MN.ZW + .2 : 500, () => sieTorreAV(t, P.n === 'fuera' ? .5 + .5 * lejos : P.n === 'lina' ? .3 : 0)); } });
  else fill('#0b0c12');
  sieLuzAV(t, T, P, R.farol);
  postFx(t, SIE_AV.TONO);
  for (const k in R.cab) POS[k] = R.cab[k];
  fadeTo('#000', 1 - diePasoAV(t, S.A + .05, S.A + 1.3)); }

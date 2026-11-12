/* =====================================================================
   SOLO PARA TUS VOTOS · LA CAMPAÑA, EL DEBATE y LA VÍSPERA (agente F)
   sceneCampanaSV (SVCAM): miércoles. Un montaje de cinco números, cada uno en su sitio. En la calle de Rejilla, todo en la acera de enfrente,
     contra la fachada (de izquierda a derecha: el mitin, el portal, los cuatro carteles, el folio de Blas y el puesto): un travelling por los
     carteles; Madame Dúplex en su tarima («¡Más café!» y, por la otra cara, «Menos café.»); Don Tarifa y sus folletos. Dentro, en la planta 30:
     la Copia, quieta, y los becarios que pasan con su carpeta y le hablan (ella repite lo último que oye, sin mover nada; ellos dan saltos);
     Dúplex, que pasaba, se para en seco; a Ramiro «se le cae» el vaso de agua de observador, y el agua resbala por el plástico. Y fuera otra
     vez: Alba (con la brocha de cola) y el becario pegan su folio, pequeño y a su altura, al lado del cartelón gris; él escribe «NO LO SÉ.».
   sceneDebateSV (SVDEB): jueves, la planta 30. De izquierda a derecha: el público de pie (Lina, Ramiro, Alba), los atriles del becario y de
     Dúplex, la mesa central con Lola y Severino subidos, y los atriles de la Copia y de Tarifa; detrás, cada becario en su mesa, sellando.
     Lo que se dice se ve: la pregunta del becario es un bocadillo con un «?»; los sellos se van parando y las cabezas se vuelven hacia él,
     de mesa en mesa; tres mesas contestan, cada una con su bocadillo de color (un reloj a las cinco, una planta, un «?»); la Copia los
     repite: los mismos tres, en gris de fotocopia; y la sala entera se vuelve hacia ella y aplaude, mientras el becario se baja de su
     paquete de folios. Ramiro cruza hasta el centro: «Ese no soy yo», los dos en el mismo plano, y las cabezas van de uno a otro.
   sceneVisperaSV (SVNOC): la misma planta, de noche y vacía. Alba y el becario, sentados en el radiador bajo la ventana que Ramiro abrió
     (sigue abierta: la ciudad encendida, un avión de papel en el alféizar), con la luz de la máquina de café. Más allá, subidos al alféizar,
     Ramiro ante el cristal oscuro (su reflejo) y Lina. En el cristal, detrás de su reflejo, pequeña, una segunda fedora con un brillo que la
     recorre. Tac. Se vuelve: la planta, vacía.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_SV: se lee al dibujar) y, si no existe, las mismas cuentas
   desde las marcas. La caja de diálogo va siempre arriba (camCajaSV): quien habla queda por debajo de y −240.
   OJO: en la calle la cámara va por la calzada (z ≈ 760…900), por delante de las farolas (z 520): nunca a menos de 10 cm de la x de una
   farola (300 + 900·k) ni del semáforo (−1080), que se dibujarían como una barra. En la oficina, de noche, las cámaras van por los pasillos
   (z 560, 720 y 838…850 junto a la máquina), nunca dentro de una mesa.
   ===================================================================== */
/* ---------- ayudas de las tres escenas ---------- */
/* una cámara que encuadra el punto (x, altura o.h, z): ps = unidades de pantalla por cm a esa profundidad; pie = dónde cae ese punto en
   pantalla (+ hacia abajo); o.d (distancia de la cámara), o.alt (su altura en cm), o.dx (desplazada a un lado) */
const camEncSV = (x, z, ps, pie = 330, o = {}) => cEncXCB(x, z, ps, -(o.h ?? 0), pie, x + (o.dx ?? 0), z - (o.d ?? 380), -(o.alt ?? 70));
/* hacia dónde mira: los de cartón se dibujan mirando a la izquierda y los patos a la derecha */
const camMiraSV = (id, x, hacia) => id === 'ramiro' || id === 'copia' ? hacia < x : hacia > x;
const camBoteSV = (t, t0, h = 7, d = .22) => Math.sin(seg(t, t0, t0 + d) * PI) * h;
/* saltitos de alegría entre a y b */
const camSaltaSV = (t, a, b, h = 6, v = 11) => t >= a && t < b ? Math.abs(Math.sin((t - a) * v)) * h : 0;
function camCajaSV(abajo) { for (const k of ['becarioA', 'becario', 'lina', 'severino', 'lola', 'ramiro', 'duplex', 'tarifa', 'blas', 'copia', 'b48']) POS[k] = abajo ? 0 : H; }
/* los instantes de los golpes: los de la música si está; si no, las mismas cuentas desde las marcas */
let CAM_T_SV = null;
function camTiemposSV() { if (CAM_T_SV) return CAM_T_SV; const Z = typeof SON_SV !== 'undefined' ? SON_SV : {}, M = SVCAM, D = SVDEB, O = SVNOC;
  return CAM_T_SV = { aguaSale: Z.aguaSale ?? M.vaso + .85, agua: Z.agua ?? M.vaso + 1.3, brocha: Z.brocha || [M.alba + .3, M.alba + 1.0], pega: Z.pega ?? M.alba + 1.6, escribe: Z.escribeBlas || [M.noloseE + .1, M.noloseE + 1.3],
    g0: Z.sellosG0 ?? D.debate, paso: Z.paso ?? .625, paran: Z.paran || [D.vosotros + .4, D.vosotros + 2.8], murmullo: Z.murmullo || [D.murmullo + .1, D.vosotros - .1], notas: Z.notas || [D.cinco + .25, D.planta + .2, D.pregunte + .2],
    ecos: Z.ecos || [D.eco5 + .15, D.ecoplanta + .15, D.ecopregunte + .15], tacDeb: Z.tacDeb ?? D.tacdeb + .5, aplauso: Z.aplauso || [D.aplauso + .1, D.repetido - .15], tacNoc: Z.tacNoc ?? O.reflejo + 1.2 }; }
/* Lina, observadora, con su paraguas rosa cerrado; Alba (la 48, con su lazo) */
function camLinaSV(put_, t, f, x, z, o = {}) { obsSV(put_, t, 'lina', f, x, z, { ...o, after: () => { if (!o.sinParaguas && z - CAM.z > 30 && typeof nocParaguasRR === 'function') nocParaguasRR(x + (o.flip ? 10 : -10), o.y ?? 0, z, !o.flip, o.flip ? .12 : -.12); if (o.after) o.after(); } }); }
function camAlbaSV(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...f }, x, z, o); }
/* lo que algunos becarios llevan de color desde el lunes: una flor amarilla o rosa, o un lacito azul, en la coronilla (i: cuál le toca; la mitad, nada) */
function camAdornoSV(id, f, x, y, z, flip, i) { if (z - CAM.z < 30) return; const k = Math.floor(hsh(i, 41) * 6); if (k > 2) return; const C = coronaTP(id, f, x, y, z, { flip }), c = C.cell, cx = Math.round(C.x + (flip ? -1 : 1) * (2 + (i % 3)) * c), cy = Math.round(C.y);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (k < 2) { ctx.fillStyle = 'rgb(70,150,84)'; ctx.fillRect(cx, cy - c, c, c * 2); ctx.fillStyle = k ? 'rgb(240,120,160)' : 'rgb(253,216,64)'; ctx.fillRect(cx - c, cy - 3 * c, 3 * c, c); ctx.fillRect(cx - c, cy - c, 3 * c, c); ctx.fillRect(cx - c, cy - 2 * c, c, c); ctx.fillRect(cx + c, cy - 2 * c, c, c); ctx.fillStyle = k ? 'rgb(255,232,150)' : 'rgb(238,138,36)'; ctx.fillRect(cx, cy - 2 * c, c, c); }
  else { ctx.fillStyle = 'rgb(84,150,232)'; ctx.fillRect(cx - 2 * c, cy - 2 * c, 2 * c, 2 * c); ctx.fillRect(cx + c, cy - 2 * c, 2 * c, 2 * c); ctx.fillStyle = 'rgb(48,96,180)'; ctx.fillRect(cx, cy - 2 * c + Math.round(c / 2), c, c); }
  ctx.restore(); T0(); }
/* un becario de pie (id 'becario' | 'becarioA'): no mueve la boca salvo o.habla; o.carpeta = color de la carpeta que lleva bajo el brazo; o.adorno = cuál le toca */
function camBecSV(put_, t, id, f, x, z, o = {}) { const y = o.y ?? 0, ff = { talk: o.habla ? hablaTP(id, t) : false, ...f };
  vecTP(put_, t, id, ff, x, z, { ...o, y, noMark: !o.habla, after: () => { if (z - CAM.z > 30) { if (o.carpeta) { const p = PJ(x + (o.flip ? 17 : -17), -(y + 13), z - 2), s = PS(z); ctx.fillStyle = 'rgb(34,32,42)'; ctx.fillRect(p[0] - 6.5 * s, p[1] - 9 * s, 13 * s, 18 * s); ctx.fillStyle = o.carpeta; ctx.fillRect(p[0] - 5.5 * s, p[1] - 8 * s, 11 * s, 16 * s); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(p[0] - 3.5 * s, p[1] - 5.5 * s, 7 * s, 3 * s); }
      if (o.adorno != null) camAdornoSV(id, ff, x, y, z, o.flip, o.adorno); } if (o.after) o.after(); } }); }

/* =========================== LA CAMPAÑA =========================== */
/* la acera de enfrente (z 1100…1300; la fachada, en ZF). CARTELES: los cuatro, en x; FOL: el folio de Blas (x, altura del centro, tamaño);
   TAR: la tarima del mitin; PUB: su público; TFA: Don Tarifa; PUE: su puesto; CLI y CLI2: sus clientes; ALB y BLA: Alba y el becario ante su folio.
   La planta 30 (el número de la Copia, delante de la primera fila de mesas): COP, la Copia; B1 y B2, los dos becarios que le hablan; DUP, donde
   se para Dúplex; RAM y LIN, los observadores */
const CAM_SV = { ZF: 1297, CARTELES: [['duplex', 1320], ['tarifa', 1470], ['blas', 1620], ['copia', 1770]], FOL: [1930, 97, 1.15], TAR: [-930, 1205], PUB: [[-790, 1238], [-680, 1172], [-570, 1238], [-460, 1172]],
  TFA: [2450, 1215], PUE: [2612, 1188], CLI: [2762, 1202], CLI2: [2905, 1222], ALB: [1825, 1262], BLA: [2045, 1262], CUBO: [1762, 1252],
  COP: [-150, 250], B1: [0, 256], B2: [-290, 258], DUP: [300, 262], RAM: [-15, 250], LIN: [97, 262] };
/* gente que pasa por la acera de enfrente, por delante de los carteles (una calle necesita vida): n becarios, cada uno a su paso, entre x0 y x1 */
function camPaseanSV(put_, t, x0, x1, n = 5) { const span = x1 - x0; for (let i = 0; i < n; i++) { const dir = i % 2 ? -1 : 1, v = 62 + hsh(i, 51) * 40, x = x0 + (((hsh(i, 52) * span + dir * v * t) % span) + span) % span, z = 1128 + (i % 3) * 34, a = clamp(Math.min(x - x0, x1 - x) / 60);
    camBecSV(put_, t + i, i === 3 ? 'becarioA' : 'becario', { ...andarTP(t + i * .4, .2) }, x, z, { y: Math.abs(Math.sin(t * 8 + i)) * 1.5, flip: dir > 0, a, shadow: a > .6, carpeta: i % 2 ? 'rgb(96,140,210)' : null, adorno: i + 20 }); } }
/* el cubo de cola con su brocha de palo largo (la brocha, apoyada en el cubo o en la mano de Alba: bx, by = dónde está la punta; null = en el cubo) */
function camCuboSV(x, z, punta) { if (z - CAM.z < 30) return; const p = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgba(24,24,40,.3)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 12 * s, 2.4 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(34,32,42)'; ctx.beginPath(); ctx.moveTo(p[0] - 10 * s, p[1] - 17 * s); ctx.lineTo(p[0] + 10 * s, p[1] - 17 * s); ctx.lineTo(p[0] + 8 * s, p[1]); ctx.lineTo(p[0] - 8 * s, p[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(138,146,160)'; ctx.beginPath(); ctx.moveTo(p[0] - 9 * s, p[1] - 16 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 16 * s); ctx.lineTo(p[0] + 7 * s, p[1] - s); ctx.lineTo(p[0] - 7 * s, p[1] - s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(244,242,232)'; ctx.fillRect(p[0] - 8.5 * s, p[1] - 16 * s, 17 * s, 2.6 * s);
  ctx.fillStyle = 'rgb(96,104,118)'; ctx.fillRect(p[0] - 9 * s, p[1] - 9 * s, 18 * s, 1.2 * s);
  if (!punta) camBrochaSV([x + 4, 13, z], [x + 20, 60, z]); }
/* la brocha: de la punta (pelos, con cola) al cabo del palo; a y b = [x, altura, z] */
function camBrochaSV(a, b) { if (a[2] - CAM.z < 30) return; const p = PJ(a[0], -a[1], a[2]), q = PJ(b[0], -b[1], b[2]), s = PS(a[2]), an = Math.atan2(q[1] - p[1], q[0] - p[0]); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(34,32,42)'; ctx.lineWidth = 3.4 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  ctx.strokeStyle = 'rgb(176,124,72)'; ctx.lineWidth = 1.8 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.lineCap = 'butt';
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(an); ctx.fillStyle = 'rgb(34,32,42)'; ctx.fillRect(-7 * s, -5.5 * s, 9 * s, 11 * s); ctx.fillStyle = 'rgb(226,190,120)'; ctx.fillRect(-6 * s, -4.5 * s, 4 * s, 9 * s); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(-9 * s, -4.5 * s, 3.4 * s, 9 * s); ctx.restore(); }
/* una moneda que salta (de la mano del cliente o del puesto): sube h cm desde (x, y, z) y vuelve a caer en .7 s */
function camMonedaSV(t, t0, x, y, z, h = 38) { const e = (t - t0) / .7; if (e < 0 || e > 1 || z - CAM.z < 30) return; const p = PJ(x, -(y + Math.sin(e * PI) * h), z), r = 3.6 * PS(z), k = Math.abs(Math.cos(e * 17));
  ctx.fillStyle = 'rgb(60,44,20)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.25 * k + r * .3, r * 1.25, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,210,70)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * k + r * .2, r, 0, 0, TAU); ctx.fill(); }
function sceneCampanaSV(t) { T_TP = t; SOL.on = 0; const S = SVCAM, Q = CAM_SV, T = camTiemposSV(), A = S.A, ZF = Q.ZF, enCalle = t < S.eco || t >= S.alba;
  if (enCalle) {
    /* ----- LA CALLE: los carteles, el mitin, el puesto y, al final, el folio de Alba y el becario ----- */
    const [tx, tz] = Q.TAR, [fx, fz] = Q.TFA, [ax, az] = Q.ALB, [bx0, bz] = Q.BLA, [px, py, pk] = Q.FOL, fin = t >= S.alba;
    /* el folio: lo trae el becario; Alba da dos brochazos de cola y él lo planta en la pared de un salto; luego escribe, a saltitos */
    const pega = seg(t, T.pega - .38, T.pega), pegado = t >= T.pega, escribe = seg(t, T.escribe[0], T.escribe[1]), escribiendo = t >= T.escribe[0] - .35 && t < T.escribe[1] + .3,
      BL = rutaCB(t, [[S.alba + .2, bx0 + 60, bz], [T.pega - .4, bx0 - 62, bz], [T.pega + .25, bx0 - 62, bz], [T.pega + .9, bx0, bz], [T.escribe[0] - .4, bx0, bz], [T.escribe[0] - .05, bx0 - 62, bz], [T.escribe[1] + .25, bx0 - 62, bz], [T.escribe[1] + .8, bx0, bz]]),
      blY = (pega > 0 && pega < 1 ? Math.sin(pega * PI) * 16 : 0) + (escribiendo && escribe > 0 && escribe < 1 ? Math.abs(Math.sin((t - T.escribe[0]) * 10.5)) * 9 : 0) + camBoteSV(t, S.nolose, 5),
      br = T.brocha.map(b => seg(t, b - .12, b + .42)), brocha = t >= T.brocha[0] - .3 && t < T.pega - .3, bi = br[1] > 0 ? 1 : 0, bu = br[bi];
    /* ----- las cámaras ----- */
    const trav = t2 => camEncSV(lerp(1405, 1600, sm(seg(t2, A, S.mitin))), ZF, 2.35, 300, { d: 530, alt: 120 }),
      mitW = camEncSV(-700, tz, 2.5, 330, { d: 440, alt: 110 }), dupM = camEncSV(-845, tz, 3.8, 400, { d: 400, alt: 90 }), becDos = camEncSV(-680, tz, 5.0, 340, { d: 360, alt: 60 }),
      pueW = camEncSV(2640, 1200, 2.7, 385, { d: 430, alt: 100 }), tarM = camEncSV(2580, 1200, 3.1, 405, { d: 420, alt: 90 }), cliCU = camEncSV(2772, 1200, 5.2, 345, { d: 360, alt: 60 }),
      albW = camEncSV(1900, az, 3.5, 385, { d: 420, alt: 100 }), albDos = camEncSV(1935, az, 4.8, 365, { d: 400, alt: 80 }), blaCU = camEncSV(2005, az, 6.4, 345, { d: 360, alt: 55 }), albCU = camEncSV(1868, az, 6.4, 345, { d: 360, alt: 55 }),
      folC = camEncSV(1895, ZF, 3.9, 330, { d: 470, alt: 120 });
    const cam = planoTP(t, [[A, trav], [S.mitin, torLentoMN(mitW, S.mitin, S.mascafe, 1.05)], [S.mascafe - .12, dupM], [S.unadelas - .12, becDos], [S.puesto, torLentoMN(pueW, S.puesto, S.folletos, 1.04)], [S.folletos - .12, torLentoMN(tarM, S.folletos, S.folletosE, 1.05)],
      [S.quepone - .12, cliCU], [S.otro - .12, torPushMN(tarM, 1.06)], [S.alba, torLentoMN(albW, S.alba, S.prometes, 1.04)], [S.prometes - .12, albDos], [S.fichar - .12, blaCU], [S.poneso - .12, albCU], [S.nolose - .12, torPushMN(blaCU, 1.06)],
      [S.verdadero - .12, torLentoMN(albDos, S.verdadero, S.verdaderoE, 1.06)], [S.verdaderoE + .3, torLentoMN(folC, S.verdaderoE + .3, S.END, 1.05)]]);
    camSet(cam); fill('#000');
    drawRJ(t, { night: 0, walkers: false, cars: false, bill1: 'sin', items: put_ => {
      /* los carteles, en la fachada: los cuatro de la campaña, y los que cada candidato ha pegado donde habla */
      put_(ZF + 1, () => { if (typeof cartelSV !== 'function') return; for (const [q, x] of Q.CARTELES) cartelSV(x, 150, ZF, 2, q, {});
        cartelSV(-640, 152, ZF, 2, 'duplex', { rot: -.02 }); cartelSV(-490, 149, ZF, 2, 'duplex', { rot: .025 }); cartelSV(2700, 168, ZF, 2, 'tarifa', { rot: .02 }); cartelSV(2850, 166, ZF, 2, 'tarifa', { rot: -.015 });
        if (pegado) cartelSV(px, py, ZF, pk, 'blas', { nolose: escribe }); else if (fin && br[0] > 0) { /* la cola, brillante, en la pared */ const a = PJ(px - 33, -(py + 46), ZF), b = PJ(px + 33, -(py - 46), ZF); ctx.fillStyle = `rgba(250,250,255,${.16 * clamp(br[0] * 2)})`; ctx.fillRect(a[0], a[1], (b[0] - a[0]) * clamp(br[0] + br[1]) , b[1] - a[1]); }
        /* el boli de Blas, por donde va escribiendo */
        if (pegado && escribe > 0 && escribe < 1) { const p = PJ(px - 22 + 44 * escribe, -(py - 30 + Math.sin(t * 31) * 1.5), ZF - 1), s = PS(ZF); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(34,32,42)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 9 * s, p[1] + 13 * s); ctx.stroke(); ctx.strokeStyle = 'rgb(44,76,152)'; ctx.lineWidth = 1.7 * s; ctx.beginPath(); ctx.moveTo(p[0] + s, p[1] + 1.5 * s); ctx.lineTo(p[0] + 9 * s, p[1] + 13 * s); ctx.stroke(); ctx.lineCap = 'butt'; } });
      if (!fin) {
        if (t < S.mitin) camPaseanSV(put_, t, 1040, 2060, 5);
        /* el mitin: Dúplex en su tarima; cuatro becarios delante, que saltan con «¡Más café!» y se quedan tiesos con «Menos café.» */
        if (typeof tarimaSV === 'function') put_(tz - 31, () => tarimaSV(tx, tz, {}));
        duplexSV(put_, t, tx, tz, { y: 30 + camSaltaSV(t, S.mascafe, S.mascafeE, 4, 12), f: { happy: t < S.menoscafe - .2 || t >= S.unadelas } });
        Q.PUB.forEach(([x, z], i) => { const habla = i === 0, tieso = win(t, S.menoscafe + .1, S.unadelas - .1), id = i === 1 ? 'becarioA' : 'becario';
          camBecSV(put_, t + i * .6, id, { happy: win(t, S.mascafe + .2, S.menoscafe + .1) || (habla && t >= S.unadelas), wide: tieso, ...(tieso ? { blink: false } : {}) }, x, z,
            { y: camSaltaSV(t, S.mascafe + .25 + i * .06, S.menoscafe + .05, 7, 12) + (i < 2 ? camSaltaSV(t, S.unadelas + 1.1, S.unadelasE, 4, 10) * (i ? .6 : 1) : 0), flip: i === 1 && win(t, S.unadelas, S.puesto) ? false : camMiraSV(id, x, i === 1 && t >= S.unadelas ? x - 50 : tx), habla, adorno: i + 3 }); });
        /* el puesto: Tarifa, sus folletos y dos clientes */
        if (typeof puestoSV === 'function') put_(Q.PUE[1] - 26, () => puestoSV(t, Q.PUE[0], Q.PUE[1], {}));
        vecTP(put_, t, 'tarifa', { happy: win(t, S.otro - .1, S.eco), laugh: win(t, S.otroE - .5, S.eco) }, fx, fz, { y: camSaltaSV(t, S.otro + .9, S.otroE, 2.5, 9) });
        camBecSV(put_, t, 'becarioA', { wide: win(t, S.otro + .3, S.eco) }, Q.CLI[0], Q.CLI[1], { habla: true, flip: false, y: camBoteSV(t, S.otro + .5, 5), adorno: 0, after: () => { if (t >= S.folletos + 1.9 && Q.CLI[1] - CAM.z > 30) { const p = PJ(Q.CLI[0] - 18, -15, Q.CLI[1] - 2), s = PS(Q.CLI[1]); ctx.fillStyle = 'rgb(34,32,42)'; ctx.fillRect(p[0] - 5.5 * s, p[1] - 7.5 * s, 11 * s, 15 * s); ctx.fillStyle = 'rgb(250,206,44)'; ctx.fillRect(p[0] - 4.5 * s, p[1] - 6.5 * s, 9 * s, 13 * s); ctx.fillStyle = 'rgb(34,32,42)'; ctx.fillRect(p[0] - 3 * s, p[1] - 4 * s, 6 * s, 1.6 * s); } } });
        camBecSV(put_, t + 2, 'becario', { wide: win(t, S.otro + .3, S.eco) }, Q.CLI2[0], Q.CLI2[1], { flip: false, adorno: 2 });
        put_(Q.PUE[1] - 28, () => { camMonedaSV(t, S.folletos + 1.4, Q.CLI[0] - 60, 74, Q.PUE[1] - 27, 44); camMonedaSV(t, S.otro + 1.05, fx + 60, 96, Q.PUE[1] - 27, 30); });
      } else {
        /* Alba, con su cubo de cola, y el becario, con el folio */
        const enMano = brocha && bu > 0 && bu < 1, punta = enMano ? [px - 22 + 44 * (bi ? 1 - bu : bu), py + 30 - 60 * bu + Math.sin(bu * PI * 3) * 6, ZF - 2] : null, ALx = brocha ? ax + 22 : ax;
        put_(Q.CUBO[1], () => camCuboSV(Q.CUBO[0], Q.CUBO[1], brocha));
        camAlbaSV(put_, t, { happy: win(t, S.poneso - .2, S.nolose) || t >= S.verdadero - .1, wide: win(t, S.fichar + 1.2, S.poneso - .2), blink: win(t, S.verdadero + 1.4, S.verdadero + 1.7) || blinkAt(t, 4) }, ALx, az, { y: (enMano ? 4 + Math.sin(bu * PI * 2) * 3 : 0) + camBoteSV(t, S.poneso, 5), flip: true,
          after: () => { if (brocha && az - CAM.z > 30) camBrochaSV(punta || [ALx + 30, 74, az - 2], [ALx + 16, 22, az - 2]); } });
        blasSV(put_, t, { ...(BL.mueve ? andarTP(t, .15) : {}), sad: win(t, S.fichar - .2, S.poneso), wide: win(t, S.nolose - .15, T.escribe[0]), happy: t >= T.escribe[1] + .2 }, BL.x, bz, { y: blY, flip: false,
          after: () => { if (!pegado && typeof cartelSV === 'function' && bz - CAM.z > 30) { const u = sm(pega), cxp = lerp(BL.x - 34, px, u), cyp = lerp(blY + 52, py, u), czp = lerp(bz - 3, ZF, u); cartelSV(cxp, cyp, czp, pk, 'blas', { rot: (1 - u) * .1, celo: u > .9 }); } } });
        if (t >= T.pega && t < T.pega + .4) put_(ZF - 4, () => ono('¡PLAS!', t, T.pega, px + 44, py + 44, ZF - 4, '#f4f6fa', .4));
      }
    } });
    postFx(t, { tone: [230, 234, 242], vig: .4 });
  } else {
    /* ----- LA PLANTA 30: la Copia repite; Dúplex la reconoce; el vaso de agua ----- */
    const [cx, cz] = Q.COP, tVan = S.vaso - .05;
    const B1 = rutaCB(t, [[S.eco + .25, 470, 268], [S.elmar - .3, ...Q.B1]]), B2 = rutaCB(t, [[S.ecomarE - .1, -660, 272], [S.siesta - .4, ...Q.B2]]),
      DU = rutaCB(t, [[S.duplexve - .7, 720, 300], [S.duplexve + .5, ...Q.DUP]]), hayDu = t >= S.duplexve - .7, frena = camBoteSV(t, S.duplexve + .5, 7, .3),
      tTrop = T.aguaSale - .14, trop = seg(t, tTrop, tTrop + .2) - seg(t, T.agua + .5, T.agua + 1.0), RA = rutaCB(t, [[S.vaso + .2, 40, 246], [tTrop, ...Q.RAM]]), LI = rutaCB(t, [[T.agua + .15, 215, 268], [S.tocar - .2, ...Q.LIN]]), hayObs = t >= S.vaso - .05,
      gotas = clamp((t - T.agua) / .2) * (1 - seg(t, S.mentiraE - .6, S.alba - .2)), mojada = t >= T.agua,
      brillo = win(t, S.ecomar + .1, S.ecomarE) ? seg(t, S.ecomar + .1, S.ecomar + .9) : win(t, S.ecosiesta + .1, S.ecosiestaE) ? seg(t, S.ecosiesta + .1, S.ecosiesta + .9) : win(t, S.nomoja2 + .2, S.nomoja2E) ? seg(t, S.nomoja2 + .2, S.nomoja2 + 1.1) : win(t, S.vaso, S.nomoja2) ? false : undefined;
    /* ----- las cámaras ----- */
    const ecoW = camEncSV(-100, cz, 2.7, 300, { d: 400, alt: 110 }), ecoDos = camEncSV(-70, cz, 5.0, 350, { d: 360, alt: 60 }), copCU = camEncSV(cx, cz, 9.5, 400, { d: 300, alt: 45 }), ecoTres = camEncSV(-140, cz, 4.3, 340, { d: 380, alt: 65 }),
      dupW = camEncSV(20, 255, 2.55, 310, { d: 400, alt: 100 }), dupM = camEncSV(305, 262, 5.0, 430, { d: 380, alt: 70 }), vasoC = camEncSV(-30, cz, 4.5, 350, { d: 380, alt: 65 }), obsDos = camEncSV(45, 255, 6.4, 350, { d: 340, alt: 50 });
    const cam = planoTP(t, [[S.eco, torLentoMN(ecoW, S.eco, S.elmar, 1.05)], [S.elmar - .12, ecoDos], [S.ecomar - .12, copCU], [S.entendido - .12, torPushMN(ecoDos, 1.08)], [S.siesta - .12, ecoTres], [S.ecosiesta - .12, copCU], [S.pienso - .12, torPushMN(ecoTres, 1.06)],
      [S.duplexve, dupW], [S.esmia - .12, dupM], [S.demasiado - .12, torLentoMN(torPushMN(dupM, 1.05), S.demasiado, S.demasiadoE, 1.06)], [S.vaso, vasoC], [S.caido - .12, obsDos], [S.nomoja2 - .12, copCU], [S.mentira - .14, dupM]]);
    camSet(cam); fill('#000');
    oficinaMN(t, { hour: 11.6 + (t - S.eco) / 3600, items: put_ => {
      /* uno que pasa por detrás, con su carpeta, sin pararse */
      { const x = -40 + (t - S.eco) * 250; if (x < 780) camBecSV(put_, t, 'becario', { ...andarTP(t, .18) }, x, 322, { y: Math.abs(Math.sin(t * 9)) * 1.5, flip: true, carpeta: 'rgb(200,120,90)', adorno: 9 }); }
      /* la Copia: no se mueve en todo el número */
      copiaSV(put_, t, cx, cz, { sello: 1, gotas, brillo });
      /* los dos que le hablan */
      if (t < tVan) { const x = B1.x, z = B1.z, hacia = t >= S.duplexve + .1 ? Q.DUP[0] : B1.mueve ? x + (B1.dir || -1) * 50 : cx;
        camBecSV(put_, t, 'becario', { ...(B1.mueve ? andarTP(t, .16) : {}), happy: win(t, S.entendido - .1, S.duplexve), wide: win(t, S.ecomar, S.entendido - .1) || win(t, S.duplexve + .1, tVan) }, x, z,
          { y: (B1.mueve ? Math.abs(Math.sin(t * 11)) * 2 : 0) + camSaltaSV(t, S.entendido, S.entendidoE, 8, 11) + camSaltaSV(t, S.pienso + .2, S.piensoE, 5, 11) + camBoteSV(t, S.ecomar + .15, 4) + camBoteSV(t, S.duplexve + .15, 5), flip: camMiraSV('becario', x, hacia), habla: true, carpeta: 'rgb(96,140,210)', adorno: 1 }); }
      if (t >= S.ecomarE - .1 && t < tVan) { const x = B2.x, z = B2.z, hacia = t >= S.duplexve + .1 ? Q.DUP[0] : B2.mueve ? x + (B2.dir || 1) * 50 : cx;
        camBecSV(put_, t + 1, 'becarioA', { ...(B2.mueve ? andarTP(t, .16) : {}), happy: win(t, S.pienso - .1, S.duplexve), wide: win(t, S.ecosiesta, S.pienso - .1) || win(t, S.duplexve + .1, tVan) }, x, z,
          { y: (B2.mueve ? Math.abs(Math.sin(t * 11 + 1)) * 2 : 0) + camSaltaSV(t, S.pienso, S.piensoE, 8, 11) + camBoteSV(t, S.ecosiesta + .15, 4) + camBoteSV(t, S.duplexve + .2, 5), flip: camMiraSV('becarioA', x, hacia), habla: true, carpeta: 'rgb(120,170,110)', adorno: 0 }); }
      /* Madame Dúplex, que pasaba: se para en seco */
      if (hayDu) duplexSV(put_, t, DU.x, DU.z, { y: (DU.mueve ? Math.abs(Math.sin(t * 12)) * 2.5 : 0) + frena, f: {} });
      /* los observadores: a Ramiro «se le cae» el vaso */
      if (hayObs) { const x = RA.x, z = RA.z, y = camBoteSV(t, tTrop, 10, .32), rot = -.5 * clamp(trop);
        obsSV(put_, t, 'ramiro', { ...(RA.mueve ? waddle(t, .17) : {}), angry: t < tTrop && !RA.mueve, blink: win(t, S.caido + .2, S.caidoE) || blinkAt(t, 1) }, x, z, { flip: true, y, rot,
          after: () => { if (typeof vasoAguaSV === 'function' && z - CAM.z > 30) vasoAguaSV(x - 23 - 8 * clamp(trop), y + 15 + 4 * clamp(trop), z - 2, 1.25, { lleno: t < T.aguaSale ? .85 : 0, rot: -1.25 * clamp(trop) }); } });
        camLinaSV(put_, t, { ...(LI.mueve ? andarTP(t, .15) : {}), wide: win(t, T.aguaSale, S.tocar - .1), angry: false }, LI.x, LI.z, { y: (LI.mueve ? Math.abs(Math.sin(t * 12)) * 2 : 0) + camBoteSV(t, T.agua, 6), flip: false });
        if (typeof aguaVueloSV === 'function') put_(cz - 3.5, () => aguaVueloSV(t, T.aguaSale, [Q.RAM[0] - 34, 30, cz - 3], [cx + 12, 31, cz - 3], { arco: 16, suelo: 0 })); }
      put_(cz - 6, () => { if (mojada) ono('¡CHOF!', t, T.agua, cx + 30, 70, cz - 6, '#bfe0ff', .55); });
    } });
    postFx(t, { tone: [232, 236, 244], vig: .42 });
  }
  camCajaSV(false);
  fadeTo('#000', 1 - seg(t, A, A + .5)); { const c = Math.min(Math.abs(t - S.eco), Math.abs(t - S.alba)); if (c < .1) fadeTo('#000', 1 - c / .1); } if (t > S.END - .7) fadeTo('#000', seg(t, S.END - .7, S.END - .05)); }

/* =========================== EL DEBATE =========================== */
/* la planta: los atriles (ATR, en z 250; cada candidato, DZ cm detrás; el becario y la Copia, subidos a RY cm de folios), la mesa central con Lola
   y Severino encima (a MY cm), el público de pie delante, a la izquierda (LIN, RAM, ALB), el sitio al que cruza Ramiro (RAM1), las tres mesas
   que contestan (R) y la del becario blanco que aplaude el eco (F) */
const DEB_SV = { ATR: { blas: [-440, 250], duplex: [-255, 250], copia: [215, 250], tarifa: [400, 250] }, DZ: 36, RY: 21, CRY: 35, LOLA: [-55, 400], SEV: [60, 400], MY: 58,
  ALB: [-575, 215], RAM: [-700, 205], LIN: [-815, 220], RAM1: [-110, 190], R: [[-300, 620], [300, 620], [0, 840]], F: [-600, 400] };
/* un bocadillo con su dibujo: k = 0 un reloj a las cinco · 1 una planta · 2 un «?». La punta, en (x, altura y, z); gris = fotocopiado (con sus rayas de tóner);
   a = 0…1 (entra con un bote); esc = tamaño (1 = 34 × 30 cm); lado = hacia dónde cae la punta (−1 izquierda, 1 derecha, 0 centro) */
function debIconoSV(k, x, y, z, a = 1, gris = false, esc = 1, lado = 0) { if (a <= .01 || z - CAM.z < 30) return; const p = PJ(x, -y, z), s = PS(z) * esc, w = 34 * s, h = 30 * s, e = clamp(a), sc = e < 1 ? lerp(.5, 1, sm(e)) + Math.sin(e * PI) * .12 : 1, cx = -lado * w * .3, K = 'rgb(34,32,42)';
  ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(sc, sc); ctx.globalAlpha = clamp(a * 3); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const forma = () => { ctx.beginPath(); ctx.roundRect(cx - w / 2, -h - 6 * s, w, h, 6 * s); ctx.moveTo(cx - 4 * s - lado * 3 * s, -6.4 * s); ctx.lineTo(0, 0); ctx.lineTo(cx + 4 * s - lado * 3 * s, -6.4 * s); ctx.closePath(); };
  forma(); ctx.fillStyle = gris ? 'rgb(214,214,216)' : 'rgb(253,251,244)'; ctx.strokeStyle = K; ctx.lineWidth = 2.6 * s; ctx.stroke(); ctx.fill();
  const iy = -6 * s - h / 2; ctx.translate(cx, iy);
  if (k === 0) { ctx.fillStyle = gris ? 'rgb(236,236,238)' : 'rgb(255,255,255)'; ctx.strokeStyle = gris ? 'rgb(96,96,102)' : 'rgb(62,104,196)'; ctx.lineWidth = 2.4 * s; ctx.beginPath(); ctx.arc(0, 0, 10 * s, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = gris ? 'rgb(70,70,76)' : K; ctx.lineWidth = 1.7 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -7 * s); ctx.moveTo(0, 0); ctx.lineTo(2.6 * s, 4.4 * s); ctx.stroke(); ctx.fillStyle = gris ? 'rgb(96,96,102)' : 'rgb(232,96,80)'; for (let i = 0; i < 4; i++) { const q = i * PI / 2; ctx.fillRect(Math.cos(q) * 8 * s - .7 * s, Math.sin(q) * 8 * s - .7 * s, 1.4 * s, 1.4 * s); } }
  else if (k === 1) { ctx.strokeStyle = gris ? 'rgb(104,104,110)' : 'rgb(60,140,76)'; ctx.lineWidth = 1.8 * s; ctx.beginPath(); ctx.moveTo(0, 3 * s); ctx.lineTo(0, -6 * s); ctx.stroke(); ctx.fillStyle = gris ? 'rgb(128,128,134)' : 'rgb(84,176,98)';
    for (const [dx, dy, r] of [[-5, -5, -.6], [5, -6, .6], [0, -10, 0], [-4, 0, -.9], [4, -1, .9]]) { ctx.beginPath(); ctx.ellipse(dx * s, dy * s, 4.6 * s, 2.5 * s, r, 0, TAU); ctx.fill(); }
    ctx.fillStyle = gris ? 'rgb(90,90,96)' : 'rgb(204,112,70)'; ctx.beginPath(); ctx.moveTo(-6.5 * s, 3 * s); ctx.lineTo(6.5 * s, 3 * s); ctx.lineTo(4.6 * s, 11 * s); ctx.lineTo(-4.6 * s, 11 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = gris ? 'rgb(70,70,76)' : 'rgb(170,86,52)'; ctx.fillRect(-7.2 * s, 2 * s, 14.4 * s, 2.6 * s); }
  else { ctx.fillStyle = gris ? 'rgb(96,96,102)' : 'rgb(232,96,140)'; ctx.font = `700 ${23 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 1.2 * s); }
  ctx.translate(-cx, -iy);
  if (gris) { forma(); ctx.clip(); ctx.fillStyle = 'rgba(40,40,46,.2)'; for (let i = 0; i < 9; i++) ctx.fillRect(cx - w / 2, -h - 6 * s + (i + .3 + hsh(i, k) * .3) * h / 8, w, h * .035); ctx.fillStyle = 'rgba(40,40,46,.14)'; ctx.fillRect(cx - w / 2, -6 * s - h * .5, w, h * .09); }
  ctx.restore(); }
/* dos rayitas de aplauso sobre una cabeza (u = fase 0…1 de la palmada) */
function debPalmasSV(x, y, z, u, flip) { if (z - CAM.z < 30 || u > .5) return; const p = PJ(x + (flip ? 12 : -12), -y, z), s = PS(z), e = u / .5; ctx.strokeStyle = `rgba(250,250,255,${.9 * (1 - e)})`; ctx.lineWidth = Math.max(1.5 / U, 2.2 * s); ctx.lineCap = 'round'; ctx.beginPath();
  for (const an of [-2.3, -1.57, -.84]) { const r0 = (6 + e * 7) * s, r1 = (13 + e * 12) * s; ctx.moveTo(p[0] + Math.cos(an) * r0, p[1] + Math.sin(an) * r0); ctx.lineTo(p[0] + Math.cos(an) * r1, p[1] + Math.sin(an) * r1); } ctx.stroke(); ctx.lineCap = 'butt'; }
/* quién se sienta en cada mesa: las que hablan (R: 0, 1, 2 y F: 3) y las demás (−1) */
function debMesasSV() { const Q = DEB_SV, L = []; let i = 0; for (const z of OF.ROWS) for (const x of OF.COLS) { i++; if (x === 0 && z === 400) continue; const r = Q.R.findIndex(p => p[0] === x && p[1] === z), q = x === Q.F[0] && z === Q.F[1] ? 3 : r;
    L.push({ i, x, z, q, id: q === 1 || q === 3 ? 'becarioA' : q >= 0 ? 'becario' : hsh(i, 7) < .14 ? 'becarioA' : 'becario', d: Math.hypot(x - Q.ATR.blas[0], z - 250) }); } return L; }
let DEB_M_SV = null;
/* la sala: un becario en cada mesa. o.est(M) → { sella (da golpes al compás), mira (x hacia la que mira; null: a lo suyo), f (cara), y (cm), habla, palma (fase del aplauso) } */
function debSalaSV(put_, t, T, est) { const L = DEB_M_SV || (DEB_M_SV = debMesasSV()), pulso = (((t - T.g0 + .08) / T.paso) % 1 + 1) % 1 * T.paso / .16;
  for (const M of L) { const { i, x, z, id } = M, bz = z + 40, E = est(M), g = E.sella && pulso < 1 ? pulso : -1, flip = E.mira == null ? false : E.mira > x, f = { blink: blinkAt(t, i), talk: E.habla ? hablaTP(id, t) : false, ...(E.f || {}) }, y = 32 - (g >= 0 ? 3 : 0) + (E.y || 0);
    if (bz - CAM.z > 26) actor(put_, id, f, x, y, bz, { flip, rot: E.mira == null ? 0 : clamp((E.mira - x) / 260, -1, 1) * .15, noMark: !E.habla, h: ALTO.becario ?? 56, after: () => { camAdornoSV(id, f, x, y, bz, flip, i); if (E.palma != null) debPalmasSV(x, y + 62, bz, E.palma, flip); } });
    if (z - 36 - CAM.z > 26) put_(z - 36 - i * .01, () => { if (typeof ssPapeles !== 'function') return; ssPapeles(x - 20, 56, z - 2, 4 + (i % 4)); ssSello(x + 30, 56, z - 2, g >= 0 ? g : 1); }); } }
function sceneDebateSV(t) { T_TP = t; SOL.on = 0; const S = SVDEB, Q = DEB_SV, T = camTiemposSV(), A = S.A, AT = Q.ATR, [n1, n2, n3] = T.notas, [e1, e2, e3] = T.ecos, cz = 250 + Q.DZ;
  /* ----- los momentos ----- */
  const tSube = S.turno + .25, sube = seg(t, tSube, tSube + .4), tBaja = S.aplauso + 1.5, baja = seg(t, tBaja, tBaja + .45), blasY = Q.RY * (sm(sube) - sm(baja)) + Math.sin(sube * PI) * 10 * (sube < 1 ? 1 : 0),
    tPara = M => T.paran[0] + clamp((M.d - 250) / 900) * (T.paran[1] - T.paran[0] - .5), tTac = T.tacDeb, tApl0 = T.aplauso[0], tApl1 = T.aplauso[1], aplauden = t >= tApl0 && t < tApl1 + .6,
    tLina = S.repetido, tAnda = S.levanta + .15, RA = rutaCB(t, [[tAnda, ...Q.RAM], [S.nosoyyo - .35, ...Q.RAM1]]), rx = RA.x, rz = RA.z, cxp = AT.copia[0],
    /* la duda: las cabezas van de uno a otro (Ramiro, la Copia, Ramiro, la Copia) */
    vaiven = t >= S.duda ? [rx, cxp, rx, cxp][Math.min(3, Math.floor((t - S.duda) / .55))] : null, tVai = S.duda + Math.min(3, Math.floor(Math.max(0, t - S.duda) / .55)) * .55,
    /* a quién mira la sala (x) y desde cuándo (para el respingo) */
    foco = t >= S.losdos - .2 ? [Q.SEV[0], S.losdos - .2] : vaiven != null ? [vaiven, tVai] : t >= S.econosoy - .1 ? [cxp, S.econosoy - .1] : t >= tAnda ? [rx, tAnda] : t >= S.entiende - .1 ? [cxp, S.entiende - .1] : t >= tLina + .1 ? [Q.LIN[0], tLina + .1] : t >= tTac ? [cxp, tTac] : null;
  /* los bocadillos: el «?» de Blas; los tres de las mesas, de color; y los tres de la Copia, en gris */
  const bBlas = pulsoTP(t, S.vosotros + .5, n1 - .1, .25, .4), bMesa = k => pulsoTP(t, T.notas[k], T.ecos[k] + .1, .22, .5), bCop = k => t >= T.ecos[k] ? clamp((t - T.ecos[k]) / .22) * (1 - seg(t, S.levanta - .3, S.levanta + .2)) : 0;
  /* lo que hace cada mesa */
  const est = M => { const { x, z, i, q } = M, tp = tPara(M), parado = t >= tp, E = { sella: !parado, mira: null, f: {}, y: 0 };
    if (!parado) { if (t >= T.murmullo[0] && t < T.murmullo[1] && hsh(i, 5) < .6) { const k = Math.floor((t - T.murmullo[0]) / .45 + hsh(i, 6) * 2); E.mira = x + (k % 2 ? 200 : -200); E.sella = k % 2 === 0; E.f = { wide: k % 2 === 1 }; } return E; }
    E.y = camBoteSV(t, tp, 6);
    if (t < n1 - .3) { E.mira = AT.blas[0]; E.f = { wide: true, blink: false }; }                                /* el silencio: todos, a Blas, sin pestañear */
    else if (t < tTac) { const k = t >= n3 - .3 ? 2 : t >= n2 - .3 ? 1 : 0, [mx, mz] = Q.R[k], yo = q === k; E.mira = yo ? AT.blas[0] : mx === x ? AT.blas[0] : mx; E.f = { wide: !yo, happy: q >= 0 && q < k };
      if (yo) { E.habla = true; E.y += 5 * sm(seg(t, T.notas[k] - .5, T.notas[k])) + camBoteSV(t, T.notas[k], 3); } else E.y += camBoteSV(t, T.notas[k] + .1 + hsh(i, 9) * .1, 3); }
    else { const [fx, tf] = foco; E.mira = fx; E.y += camBoteSV(t, tf + hsh(i, 11) * .08, 5); E.f = { wide: t < e1 || (t >= tLina + .1 && t < S.entiende - .1) || t >= S.duda, happy: t >= e1 && t < tLina + .1 || (t >= S.entiende - .1 && t < tAnda) };
      for (const e of T.ecos) E.y += camBoteSV(t, e + .25 + hsh(i, 13) * .25, q >= 0 ? 7 : 4);
      if (aplauden) { const v = 5.2 + hsh(i, 15) * 1.6, ph = ((t - tApl0) * v + hsh(i, 16)) % 1, k = t < tApl1 ? 1 : 1 - (t - tApl1) / .6; E.y += Math.abs(Math.sin(ph * PI)) * 5 * k * clamp((t - tApl0 - hsh(i, 17) * .5) / .3); E.palma = k > .5 ? ph : null; }
      if (q === 3) { E.habla = win(t, S.todo - .1, S.todoE + .2) || win(t, S.entiende - .1, S.entiendeE + .2); E.f.happy = t < tAnda; E.y += camSaltaSV(t, S.todo, S.todoE, 6, 12); if (t >= S.entiende - .1 && t < tAnda) E.mira = Q.LIN[0]; } }
    return E; };
  /* ----- las cámaras ----- */
  const gen = t2 => camEncSV(lerp(-480, 125, sm(seg(t2, A + .1, S.directo - .2))), cz, 2.3, 340, { d: 440, alt: 120 }), salaX = (x, ps) => cEncXCB(x, 520, ps, -60, 110, x, -190, -200), salaB = salaX(-200, 1.7), salaC = salaX(180, 1.7), salaD = salaX(68, 1.36), lolaM = cEncXCB(-10, 400, 3.5, -100, 30, -10, -150, -120), sevCU = cEncXCB(30, 400, 5.2, -95, 70, 30, 60, -110),
    dupM = camEncSV(-225, cz, 4.9, 420, { d: 400, alt: 110 }), tarM = camEncSV(330, cz, 3.3, 410, { d: 420, alt: 90 }), blaM = camEncSV(-440, cz, 6.8, 470, { d: 360, alt: 60 }), blaCU = camEncSV(-440, cz, 7.8, 480, { d: 340, alt: 60 }),
    mesaC = (k, dx = 8) => cuTP('becario', Q.R[k][0], Q.R[k][1] + 40, 1, { y: 32, d: 185, dx, sy: 130 }), copM = camEncSV(130, cz, 5.2, 440, { d: 380, alt: 70 }), pubM = camEncSV(-690, 215, 4.3, 380, { d: 400, alt: 120 }),
    paso = t2 => camEncSV(rutaCB(t2, [[tAnda, -600, 0], [S.nosoyyo - .3, -150, 0]]).x, 200, 3.4, 380, { d: 380, alt: 80 }), dosP = camEncSV(52, 250, 3.6, 350, { d: 380, alt: 70 });
  const cam = planoTP(t, [[A, gen], [S.directo - .12, torLentoMN(lolaM, S.directo, S.lunesE, 1.04)], [S.mas - .12, dupM], [S.tiempo1 - .12, sevCU], [S.tres - .12, tarM], [S.presupuesto - .12, lolaM], [S.nohay - .12, torPushMN(tarM, 1.05)],
    [S.turno, blaM], [S.murmullo, torLentoMN(salaB, S.murmullo, S.vosotros, 1.03)], [S.vosotros - .12, blaCU], [S.vosotros + 1.15, torLentoMN(salaB, S.vosotros + 1.15, n1, 1.05)], [S.silencio + 1.2, mesaC(0)], [S.planta - .14, mesaC(1, -8)], [S.pregunte - .14, mesaC(2)],
    [S.tacdeb - .1, salaC], [tTac + .55, copM], [S.aplauso, salaC], [S.aplauso + 1.05, torLentoMN(salaB, S.aplauso + 1.05, S.todo, 1.04)], [S.todo - .12, pubM], [S.levanta, paso], [S.nosoyyo - .12, dosP], [S.duda + .05, salaD], [S.losdos - .12, torLentoMN(sevCU, S.losdos, S.losdosE, 1.06)]]);
  camSet(cam); fill('#000');
  const todas = OF.ROWS.flatMap(z => OF.COLS.map(x => [x, z])), enCU = k => t >= (k ? [0, S.planta - .14, S.pregunte - .14][k] : S.silencio + 1.2) && t < (k < 2 ? [S.planta - .14, S.pregunte - .14][k] : S.tacdeb - .1);
  oficinaMN(t, { hour: 10 + (t - A) / 3600, libres: todas, sellan: 0, items: put_ => {
    debSalaSV(put_, t, T, est);
    /* los aplausos, de mesa en mesa */
    if (aplauden) { const L = DEB_M_SV || [], n1a = Math.floor((t - tApl0) / .27); for (let n = Math.max(0, n1a - 1); n <= n1a && n * .27 < tApl1 - tApl0; n++) { const M = L[(n * 5 + 2) % L.length]; if (M && M.z + 38 - CAM.z > 60) put_(M.z - 41, () => ono('PLAS', t, tApl0 + n * .27, M.x + (n % 2 ? 26 : -26), 104, M.z + 38, '#f4f6fa', .34)); } }
    /* los bocadillos de las tres mesas (en su primer plano, al lado de la cabeza; en el general, encima) */
    Q.R.forEach(([x, z], k) => { const a = bMesa(k); if (a > 0) put_(z - 40 - k * .01, () => { if (enCU(k)) debIconoSV(k, x, 92, z + 39, a, false, .8); else debIconoSV(k, x, 96, z + 39, a, false, 2.3); }); });
    /* los atriles y los paquetes de folios */
    for (const q of ['blas', 'duplex', 'copia', 'tarifa']) { const [x, z] = AT[q], bajo = q === 'blas' || q === 'copia'; if (typeof atrilSV === 'function') put_(z - 18.5, () => atrilSV(x, z, bajo ? { h: 42, quien: q } : { quien: q })); if (bajo && typeof resmaSV === 'function') put_(cz + .5, () => resmaSV(x, cz, q === 'copia' ? 5 : 3)); }
    /* los candidatos */
    { const mira = t >= tTac && foco ? foco[0] : t >= S.vosotros - .2 ? AT.blas[0] : t >= S.turno ? AT.blas[0] : 0;
      duplexSV(put_, t, AT.duplex[0], cz, { y: camBoteSV(t, tTac + .05, 5), f: { happy: t < S.menos - .2, wide: win(t, S.vosotros + .6, n1) || win(t, tTac, e1) || t >= S.duda } });
      vecTP(put_, t, 'tarifa', { angry: win(t, S.nohay - .1, S.turno), happy: win(t, S.tres, S.tresE + .2), wide: win(t, S.vosotros + .9, n1) || win(t, tTac, e1) }, AT.tarifa[0], cz, { y: camBoteSV(t, tTac + .08, 4) + camSaltaSV(t, S.tres + 1.2, S.tresE, 2, 9) });
      /* el becario: hasta su turno, detrás de un atril que le viene grande (solo asoma la flor); se sube al paquete de folios; con los aplausos al eco, se baja */
      const girado = win(t, S.vosotros + .9, S.vosotros + 1.7), bf = { sad: win(t, S.nose - .2, S.vosotros - .3) || t >= e1 + .5, wide: win(t, S.vosotros + 2.4, n1) || win(t, tTac, e1 + .5), happy: win(t, n1 + .3, tTac) };
      blasSV(put_, t, bf, AT.blas[0], cz, { y: blasY + camBoteSV(t, n1 + .2, 3) + camBoteSV(t, n2 + .2, 4) + camBoteSV(t, n3 + .2, 5), flip: girado ? false : true });
      if (bBlas > 0) put_(cz - .5, () => debIconoSV(2, AT.blas[0] + (t >= S.vosotros + 1.15 ? 0 : 27), blasY + (t >= S.vosotros + 1.15 ? 64 : 50), cz - .5, bBlas, false, t >= S.vosotros + 1.15 ? 2.2 : .62, t >= S.vosotros + 1.15 ? 0 : -1));
      /* la Copia, subida a sus folios: tac; y repite */
      const fase = clamp((t - tTac) / .55 + 1, 0, 1), eco = T.ecos.find(e => t >= e - .05 && t < e + .85);
      copiaSV(put_, t, cxp, cz, { y: Q.CRY, flip: true, sello: 1, anda: t >= tTac - .55 && t < tTac + .05 ? 1 : 0, fase, brillo: eco != null ? seg(t, eco - .05, eco + .85) : win(t, S.econosoy + .2, S.econosoyE) ? seg(t, S.econosoy + .2, S.econosoy + 1.1) : t >= tTac && t < S.levanta ? false : undefined });
      put_(cz - 1, () => { ono('TAC', t, tTac, cxp - 34, 30, cz - 1, '#dfe4ee', .45);
        /* sus tres bocadillos grises: en su plano, en fila sobre la fedora; en los generales, grandes */
        const cerca = t >= tTac + .55 && t < S.aplauso; for (let k = 0; k < 3; k++) { const a = bCop(k); if (a <= 0) continue; if (cerca) debIconoSV(k, cxp + (k - 1) * 30, Q.CRY + 60, cz - 1, a, true, .8, k - 1); else debIconoSV(k, cxp + (k - 1) * 64, Q.CRY + 62, cz - 1, a, true, 1.8, k - 1); } }); }
    /* Lola y Severino, subidos a la mesa central */
    { const mira = foco ? foco[0] : t >= S.turno ? AT.blas[0] : t >= S.tres - .2 ? AT.tarifa[0] : t >= S.mas - .2 ? AT.duplex[0] : null, bote = foco ? camBoteSV(t, foco[1] + .04, 4) : 0;
      vecTP(put_, t, 'lola', { happy: t < S.lunes || win(t, e1, tLina), wide: win(t, S.vosotros + 1, n1) || t >= S.nosoyyo }, Q.LOLA[0], Q.LOLA[1], { y: Q.MY + bote + camSaltaSV(t, S.directo, S.directo + .8, 3, 12) + (aplauden ? camSaltaSV(t, tApl0, tApl1, 4, 9) : 0), zs: 364, flip: mira != null && mira > Q.LOLA[0], rot: mira == null ? 0 : clamp((mira - Q.LOLA[0]) / 260, -1, 1) * .1 });
      const enc = sm(seg(t, S.duda + .2, S.losdos)), sf = { blink: blinkAt(t, 6), talk: hablaTP('severino', t), happy: win(t, S.tiempo1 - .1, S.tiempo1E + .2), mouthO: win(t, S.vosotros + 1, n1) || win(t, S.nosoyyo, S.duda + .2) }, sx = Q.SEV[0] + (t >= S.losdos ? trem(t, .1) : 0);
      if (enc > 0 && typeof luchador === 'function') luchador((z, fn) => put_(363.5, fn), 'severino', sf, sx, Q.MY, Q.SEV[1], { sx: 1 + .07 * enc, sy: 1 - .13 * enc, flip: mira != null && mira > Q.SEV[0], rot: t < S.losdos - .2 && mira != null ? clamp((mira - Q.SEV[0]) / 260, -1, 1) * .1 : 0 });   /* encogido */
      else vecTP(put_, t, 'severino', sf, sx, Q.SEV[1], { y: Q.MY + bote * .7, zs: 363.5, flip: mira != null && mira > Q.SEV[0], rot: mira == null ? 0 : clamp((mira - Q.SEV[0]) / 260, -1, 1) * .1 }); }
    /* el público: Lina, Ramiro y Alba */
    { const mira = foco && t < tAnda ? foco[0] : 0, enfado = win(t, tLina - .3, S.levanta);
      camLinaSV(put_, t, { angry: enfado, wide: win(t, tTac, e1 + .6) || win(t, S.vosotros + 1, n1) || t >= S.duda, happy: win(t, n1, tTac) }, Q.LIN[0], Q.LIN[1], { y: camSaltaSV(t, tLina, S.repetidoE, 7, 13), flip: true });
      camAlbaSV(put_, t, { happy: win(t, S.turno, S.nose) || win(t, S.vosotros + .8, tTac), sad: win(t, e1 + .4, S.levanta), wide: win(t, tTac, e1 + .4) || t >= S.duda }, Q.ALB[0], Q.ALB[1], { y: camBoteSV(t, n3 + .3, 4), flip: true });
      const anda = RA.mueve, sube2 = sm(seg(t, e3 + .6, S.aplauso + .5)) - sm(seg(t, tLina - .2, tLina + .3));   /* la pata, a medio subir con los aplausos; Lina grita y la baja */
      obsSV(put_, t, 'ramiro', anda ? { ...waddle(t, .13), angry: true } : sube2 > .5 ? { kick: true, angry: true } : { angry: t >= e1 && t < S.duda, wide: win(t, S.econosoy + .3, S.duda + .5) }, rx, rz, { y: anda ? Math.abs(Math.sin(t * 14)) * 2 : 0, rot: sube2 * .16, flip: false }); }
  } });
  postFx(t, { tone: [232, 236, 244], vig: t >= T.paran[0] + .6 && t < n1 ? .55 : .42 });
  camCajaSV(t < S.directoE + .2);
  fadeTo('#000', 1 - seg(t, A, A + .5)); if (t > S.END - .7) fadeTo('#000', seg(t, S.END - .7, S.END - .05)); }

/* =========================== LA VÍSPERA =========================== */
/* la esquina de la máquina de café (OF.CAFE, en (−830, 900)) y el ventanal (z 1000; el alféizar a SY cm, el radiador a CY). P: el paño que
   Ramiro abrió de una patada (x0, x1, y0, y1); G: el paño de cristal oscuro en el que se mira; ALB y BLA, sentados en el radiador; LIN y RAM,
   subidos al alféizar; REF y COP: dónde salen en el cristal el reflejo de Ramiro y la segunda fedora (x, altura de los pies, tamaño) */
const VIS_SV = { P: [-860, -660, 110, 250], G: [-500, -92, 110, 250], PZ: 1000, CY: 54, SY: 112, ALB: [-760, 989], BLA: [-635, 989], LIN: [-455, 993], RAM: [-330, 993], REF: [-283, 112, 1], COP: [-170, 130, .62], AVI: [-700, 113] };
/* la ventana abierta, de noche: el cielo, las torres de Rejilla con sus ventanas encendidas y la hoja abatida hacia fuera. Se pinta DESPUÉS del
   velo de la noche (lo que brilla va detrás del velo): tapa = [x, y, w, h] en pantalla, lo que la máquina de café le tapa a esta cámara */
function visVentanaSV(t, tapa) { const [x0, x1, y0, y1] = VIS_SV.P, z = VIS_SV.PZ; if (z - CAM.z < 30) return; const s = PS(z), a = PJ(x0 + 4, -y1, z), b = PJ(x1 - 4, -y0, z), w = b[0] - a[0], h = b[1] - a[1];
  ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], w, h); ctx.clip(); if (tapa) { ctx.beginPath(); ctx.rect(-4000, -4000, 8000, 8000); ctx.rect(tapa[0], tapa[1], tapa[2], tapa[3]); ctx.clip('evenodd'); }
  const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(12,16,36)'); g.addColorStop(.6, 'rgb(30,36,70)'); g.addColorStop(1, 'rgb(58,60,98)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, h);
  /* las torres de enfrente: cada una con su cuadrícula de ventanas, casi todas apagadas */
  for (let i = 0; i < 9; i++) { const zf = 3600 + (i % 3) * 1500, tx = -3300 + i * 520 + hsh(i, 71) * 160, tw = 300 + hsh(i, 73) * 120, top = 150 + hsh(i, 72) * 950, p = PJ(tx, -top, zf), q = PJ(tx + tw, 900, zf); if (q[0] < a[0] || p[0] > b[0]) continue;
    ctx.fillStyle = i % 3 === 0 ? 'rgb(20,24,44)' : i % 3 === 1 ? 'rgb(27,32,56)' : 'rgb(34,40,68)'; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    const nc = 5, cw = (q[0] - p[0]) / nc, sf = PS(zf), ch = 62 * sf; for (let c = 0; c < nc; c++) for (let r = 0; r < 26; r++) { const yy = p[1] + (r + .35) * ch; if (yy > b[1]) break; if (yy + ch < a[1]) continue; const hh = hsh(i * 31 + c, r * 7 + 3); if (hh < .7) continue;
      ctx.fillStyle = hh > .93 ? 'rgb(255,214,140)' : hh > .8 ? 'rgb(214,228,255)' : 'rgb(150,170,214)'; ctx.fillRect(p[0] + (c + .22) * cw, yy, cw * .56, ch * .5); }
    if (i % 3 === 0 && (t * .8 + i * .37) % 1.6 < .8) { ctx.fillStyle = 'rgb(255,70,60)'; ctx.fillRect(p[0] + (q[0] - p[0]) / 2 - 1.2 * s, p[1] - 3 * s, 2.4 * s, 2.4 * s); } }
  /* la hoja, abatida hacia fuera (bisagra a la izquierda), con el brillo del cristal */
  { const th = 1.2, L = x1 - x0 - 12, hx = x0 + 6, xb = hx + L * Math.cos(th), zb = z + L * Math.sin(th), P = [PJ(hx, -y1 + 3, z), PJ(xb, -y1 + 3, zb), PJ(xb, -y0 - 3, zb), PJ(hx, -y0 - 3, z)];
    ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = 'rgba(150,170,214,.2)'; ctx.fill(); ctx.strokeStyle = 'rgb(96,104,128)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.stroke();
    ctx.fillStyle = 'rgba(214,228,255,.22)'; ctx.beginPath(); ctx.moveTo(lerp(P[0][0], P[1][0], .3), lerp(P[0][1], P[1][1], .3)); ctx.lineTo(lerp(P[0][0], P[1][0], .52), lerp(P[0][1], P[1][1], .52)); ctx.lineTo(lerp(P[3][0], P[2][0], .34), lerp(P[3][1], P[2][1], .34)); ctx.lineTo(lerp(P[3][0], P[2][0], .12), lerp(P[3][1], P[2][1], .12)); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = 'rgb(124,132,156)'; ctx.lineWidth = Math.max(1 / U, 2.6 * s); ctx.strokeRect(a[0], a[1], w, h); ctx.restore(); }
/* el paño de cristal oscuro (sin persiana) ante el que se planta Ramiro: se pinta antes del velo, con la ciudad muy apagada detrás */
function visCristalSV(t) { const [x0, x1, y0, y1] = VIS_SV.G, z = VIS_SV.PZ - .4; if (z - CAM.z < 30) return; const s = PS(z), a = PJ(x0, -y1, z), b = PJ(x1, -y0, z), w = b[0] - a[0], h = b[1] - a[1];
  ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], w, h); ctx.clip(); const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(44,52,96)'); g.addColorStop(1, 'rgb(84,92,140)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, h);
  for (let i = 0; i < 7; i++) { const zf = 4200 + (i % 2) * 1700, tx = -2500 + i * 560 + hsh(i, 81) * 160, top = 130 + hsh(i, 82) * 700, p = PJ(tx, -top, zf), q = PJ(tx + 330, 900, zf); if (q[0] < a[0] || p[0] > b[0]) continue; ctx.fillStyle = i % 2 ? 'rgb(58,66,110)' : 'rgb(50,58,100)'; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
    const cw = (q[0] - p[0]) / 5, ch = 62 * PS(zf); for (let c = 0; c < 5; c++) for (let r = 0; r < 22; r++) { const yy = p[1] + (r + .35) * ch; if (yy > b[1]) break; if (hsh(i * 17 + c, r * 5 + 1) < .8) continue; ctx.fillStyle = 'rgb(236,232,214)'; ctx.fillRect(p[0] + (c + .25) * cw, yy, cw * .5, ch * .45); } }
  /* el brillo del cristal y sus montantes */
  ctx.fillStyle = 'rgba(214,228,255,.07)'; ctx.beginPath(); ctx.moveTo(a[0] + w * .52, a[1]); ctx.lineTo(a[0] + w * .66, a[1]); ctx.lineTo(a[0] + w * .46, b[1]); ctx.lineTo(a[0] + w * .32, b[1]); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgb(150,154,166)'; ctx.lineWidth = Math.max(1 / U, 3.4 * s); ctx.strokeRect(a[0], a[1], w, h); }
/* un sprite reflejado en el cristal: c = su lienzo; los pies en (x, altura y); k = tamaño respecto al natural; a = cuánto se ve. Devuelve su caja en px */
function visFantasmaSV(c, x, y, k, a, flip) { const z = VIS_SV.PZ - .5; if (a <= .01 || z - CAM.z < 30) return null; const cell = Math.max(1, Math.round(ELENCO.ramiro.cell * k * PS(z) * U)), [fx, fy] = pxFoot(x, y, z), w = c.width * cell, h = c.height * cell, R = { x: Math.round(fx - w / 2), y: Math.round(fy - h), w, h, cell };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = false; if (flip) { ctx.translate(R.x + w, R.y); ctx.scale(-1, 1); ctx.drawImage(c, 0, 0, w, h); } else ctx.drawImage(c, R.x, R.y, w, h); ctx.restore(); T0(); return R; }
/* lo que se refleja en el cristal (después del velo): Ramiro, flojo y azulado; las mesas vacías de la planta, que se pierden hacia el fondo; y, entre
   ellas, pequeña, la segunda fedora en su funda, con el brillo que la recorre (o.copia 0…1, o.brillo 0…1) */
function visReflejosSV(t, o = {}) { const V = VIS_SV, [x0, x1, y0, y1] = V.G, z = V.PZ - .5; if (z - CAM.z < 30) return; const a = PJ(x0, -y1, z), b = PJ(x1, -y0, z), s = PS(z);
  ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
  /* las mesas, reflejadas: tres filas que se achican hacia el punto de fuga, detrás de donde sale la segunda fedora */
  if ((o.mesas ?? 0) > .01) { const [fx, fy] = V.COP; for (let r = 0; r < 3; r++) { const k = [1, .62, .4][r], yb = fy - 4 + r * 9, al = (o.mesas) * [.34, .26, .18][r]; for (let c = -2; c <= 2; c++) { const cxm = fx + 26 + c * 74 * k, p = PJ(cxm - 30 * k, -(yb + 15 * k), z), q = PJ(cxm + 30 * k, -yb, z);
        ctx.fillStyle = `rgba(150,166,214,${al})`; ctx.fillRect(p[0], p[1], q[0] - p[0], 2.4 * k * s); ctx.fillStyle = `rgba(92,104,150,${al * .8})`; ctx.fillRect(p[0] + 2 * k * s, p[1] + 2.4 * k * s, q[0] - p[0] - 4 * k * s, q[1] - p[1] - 2.4 * k * s); ctx.fillStyle = `rgba(176,190,230,${al})`; ctx.fillRect(p[0] + 8 * k * s, p[1] - 9 * k * s, 13 * k * s, 9 * k * s); } } }
  if ((o.ram ?? 0) > .01) visFantasmaSV(elencoCanvas('ramiro', ramTP(t, { quack: false, ...(o.f || {}) })), V.REF[0], V.REF[1], V.REF[2], o.ram, !o.flip);
  if ((o.copia ?? 0) > .01) { const c = typeof copiaCanvas === 'function' ? copiaCanvas({ spy: true, shades: true }) : elencoCanvas('ramiro', { spy: true }), cell = Math.max(1, Math.round(ELENCO.ramiro.cell * V.COP[2] * PS(z) * U)), [fx, fy] = pxFoot(V.COP[0], V.COP[1], z), w = c.width * cell, h = c.height * cell, m = 2 * cell, X = Math.round(fx - w / 2) - m, Y = Math.round(fy - h) - m, Wf = w + 2 * m, Hf = h + 2 * m;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.copia; ctx.fillStyle = 'rgba(206,216,240,.62)'; ctx.beginPath(); ctx.roundRect(X, Y, Wf, Hf, 2.2 * cell); ctx.fill(); ctx.strokeStyle = 'rgba(236,242,255,.75)'; ctx.lineWidth = Math.max(1, cell * .5); ctx.stroke(); ctx.clip();
    ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.copia * .9; ctx.drawImage(c, X + m, Y + m, w, h);
    if (o.brillo != null && o.brillo > 0 && o.brillo < 1) { const bx = X - Hf * .6 + (Wf + Hf * 1.2) * o.brillo; ctx.globalAlpha = o.copia; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.moveTo(bx, Y + Hf); ctx.lineTo(bx + Hf * .5, Y); ctx.lineTo(bx + Hf * .5 + Wf * .28, Y); ctx.lineTo(bx + Wf * .28, Y + Hf); ctx.closePath(); ctx.fill(); }
    ctx.restore(); T0(); if (o.brillo != null && o.brillo > 0 && o.brillo < 1) { const p = PJ(V.COP[0], -(V.COP[1] + 14), z); LGT(p[0], p[1], 46 * s, '214,228,255', .5 * Math.sin(o.brillo * PI) * o.copia); } }
  ctx.restore(); }
/* la sombra de quien está subido al radiador o al alféizar */
function visSombraSV(x, y, z) { if (z - CAM.z < 30) return; const p = PJ(x, -y - .3, z), s = PS(z); ctx.fillStyle = 'rgba(14,14,30,.4)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 15 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); }
function sceneVisperaSV(t) { T_TP = t; SOL.on = 0; const S = SVNOC, V = VIS_SV, T = camTiemposSV(), A = S.A, [ax, az] = V.ALB, [bx, bz] = V.BLA, [lx, lz] = V.LIN, [rx, rz] = V.RAM, PZ = V.PZ;
  const tTac = T.tacNoc, tVuelve = tTac + .5, tVacia = tTac + 1.05, vuelto = t >= tVuelve, copia = pulsoTP(t, S.reflejo + .35, tVuelve + .12, .5, .1), brillo = (t - tTac + .08) / .7;
  /* ----- las cámaras: junto a la máquina (z 838…850), por el pasillo de detrás (z 720) y, las generales, por el de delante (z 560) ----- */
  const visW = cEncXCB(-690, PZ, 2.5, -150, -30, -690, 560, -170), visDos = cEncXCB(-697, 989, 5.0, -V.CY, 320, -712, 846, -100), blaCU = cEncXCB(-615, 989, 7.8, -V.CY, 380, -700, 848, -96), albCU = cEncXCB(-768, 989, 7.8, -V.CY, 380, -722, 848, -96),
    ramW = cEncXCB(-500, PZ, 2.05, -150, -40, -500, 560, -180), obsDos = cEncXCB(-392, 993, 4.6, -V.SY, 250, -330, 720, -160), ramCU = cEncXCB(-296, 993, 7.4, -V.SY, 300, -300, 722, -150), cristal = cEncXCB(-232, 993, 6.2, -V.SY, 290, -280, 722, -152),
    vacia = cEncXCB(-150, 620, 1.2, -60, 110, -150, -190, -200);
  const cam = planoTP(t, [[A, torLentoMN(visW, A, S.sigano, 1.05)], [S.sigano - .12, visDos], [S.mandar - .12, torLentoMN(blaCU, S.mandar, S.mandarE, 1.04)], [S.desayunar - .12, torLentoMN(albCU, S.desayunar, S.desayunarE, 1.05)], [S.querias - .12, torPushMN(visDos, 1.05)], [S.despacio - .12, torPushMN(albCU, 1.06)],
    [S.ramiro, torLentoMN(ramW, S.ramiro, S.abrio, 1.05)], [S.abrio - .12, obsDos], [S.noquiero - .12, torLentoMN(ramCU, S.noquiero, S.noquieroE, 1.04)], [S.poreso - .12, torLentoMN(obsDos, S.poreso, S.nodiceE, 1.06)], [S.reflejo, torLentoMN(cristal, S.reflejo, tTac, 1.07)], [tVacia, torLentoMN(vacia, tVacia, S.END, 1.04)]]);
  camSet(cam); fill('#000');
  const todas = OF.ROWS.flatMap(z => OF.COLS.map(x => [x, z])), zk = 1 / Math.max(1, CAM.zoom * .8), enVacia = t >= tVacia;
  /* los cuatro: se dibujan dos veces. Antes del velo de la noche (a oscuras) y otra vez después, a medias (luz): es la luz que les da en la cara,
     la de la máquina de café a Alba y al becario, y la de la ciudad a los del alféizar */
  const gente = (put_, luz) => { const s2 = luz == null, o2 = (x, y, z, extra) => ({ y, shadow: false, ...(s2 ? { after: () => visSombraSV(x, y, z) } : { a: luz[extra.fria ? 1 : 0] }), ...extra });
    camAlbaSV(put_, t, { vaso: true, happy: win(t, S.preguntas - .1, S.mandar) || t >= S.despacio - .2, blink: win(t, S.desayunar + 1.5, S.desayunar + 2.3) || blinkAt(t, 4) }, ax, az, o2(ax, V.CY + camBoteSV(t, S.despacio + .2, 2), az, { flip: !win(t, S.desayunar + 1.2, S.desayunar + 2.6) }));
    blasSV(put_, t, { vaso: true, sad: t < S.preguntas + .8 || win(t, S.mandar - .2, S.desayunar + .5), wide: win(t, S.querias - .2, S.despacio), happy: t >= S.despacio + .7 }, bx, bz, o2(bx, V.CY, bz, { flip: win(t, S.mandar + 1.9, S.mandarE) }));
    camLinaSV(put_, t, { sad: win(t, S.poreso - .2, S.reflejo), wide: vuelto }, lx, lz, o2(lx, V.SY + (vuelto ? camBoteSV(t, tVuelve + .15, 3) : 0), lz, { flip: !(vuelto && t >= tVuelve + .15), sinParaguas: true, fria: true }));
    obsSV(put_, t, 'ramiro', { sad: win(t, S.noquiero - .3, S.reflejo), wide: vuelto, angry: false, blink: win(t, S.noquieroE, S.noquieroE + .35) || blinkAt(t, 1) }, rx, rz, o2(rx, V.SY + (vuelto ? camBoteSV(t, tVuelve, 5) : 0), rz, { flip: vuelto, fria: true })); };
  oficinaMN(t, { night: 1, hour: 22.17 + (t - A) / 3600, libres: todas, sellan: 0, screens: 0, items: put_ => {
    put_(PZ - .3, () => visCristalSV(t)); gente(put_, null);
  }, fx: () => {
    /* lo que brilla va después del velo de la noche: la ciudad por la ventana abierta, el avión del alféizar, la máquina de café y los reflejos */
    { const m0 = PJ(-870, -170, 870), m1 = PJ(-790, 0, 870), m2 = PJ(-790, -170, 930), hayM = 870 - CAM.z > 20; visVentanaSV(t, hayM ? [m0[0] - 40, Math.min(m0[1], m2[1]), Math.max(m1[0], m2[0]) - m0[0] + 40, 4000] : null);
      if (typeof avionMN === 'function' && PZ - CAM.z > 40) avionMN(V.AVI[0], V.AVI[1], PZ - 5, 1, { posado: true, rot: 2.6, col: 0 }); }
    { const cz = OF.CAFE.z - 30.6, cx = OF.CAFE.x; if (cz - CAM.z > 20) { const p = PJ(cx - 30, -160, cz), q = PJ(cx + 30, -128, cz), s = PS(cz), k = .85 + .15 * Math.sin(t * 2.1) * Math.sin(t * 5.3); ctx.fillStyle = `rgba(255,206,120,${.9 * k})`; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); ctx.fillStyle = 'rgba(96,60,30,.9)'; ctx.font = `700 ${Math.max(3, 9 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CAFÉ', (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
        for (let i = 0; i < 3; i++) { const b = PJ(cx - 20 + i * 20, -112, cz); ctx.fillStyle = i === 1 ? 'rgb(120,230,150)' : 'rgb(255,150,90)'; ctx.fillRect(b[0] - 3 * s, b[1] - 3 * s, 6 * s, 6 * s); }
        const c = PJ(cx, -140, cz); LGT(c[0], c[1], 200 * s, '255,196,120', .34 * k * zk); } }
    /* la luz: el charco cálido de la máquina en el radiador, el resplandor frío de la ventana abierta, y las caras (la segunda pasada) */
    if (PZ - CAM.z > 40) { const s = PS(989), luz = (x, y, r, col, al) => { const p = PJ(x, -y, 989); LGT(p[0], p[1], r * s, col, al * zk); };
      luz(-770, 185, 210, '130,160,255', .16); luz((ax + bx) / 2 - 30, 50, 150, '255,190,120', .1); if (!enVacia) gente((z, fn) => fn(), [.6, .42]); }
    visReflejosSV(t, { ram: enVacia ? .15 : .3, flip: vuelto, f: { sad: !vuelto && t >= S.noquiero - .3, wide: vuelto }, mesas: enVacia ? 0 : clamp((t - S.ramiro) / 1) * .8, copia, brillo });
    if (!enVacia && PZ - CAM.z > 40) ono('TAC', t, tTac, V.COP[0] + 34, V.COP[1] + 34, PZ - 2, '#dfe4ee', .5);
  } });
  postFx(t, { tone: [214, 222, 250], vig: .55 });
  camCajaSV(false);
  fadeTo('#000', 1 - seg(t, A, A + .8)); if (t > S.END - .9) fadeTo('#000', seg(t, S.END - .9, S.END - .05)); }

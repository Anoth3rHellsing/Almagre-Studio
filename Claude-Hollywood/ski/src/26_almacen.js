/* =====================================================================
   SKI · EL ALMACÉN RECORRIDO (capítulo 5, «Los Huecos») · agente E1 · prefijo alm / ALM_
   El almacén de siempre (almacenSK, 20_decorados.js y sus envolturas) es un pasillo; aquí se pisa, se recorre y tiene SECCIONES, cada una
   con su luz y su color:
     almFrascosSK   el pasillo de los frascos (almacenSK con dePie): cálido de lámpara, el morado del éter en el cristal. Los cinco
                    recipientes de SKI, y el frasco que se llena solo (o.llena) con la etiqueta que se escribe sola (o.escribe)
     almVaciasSK    la sala de las baldas vacías: estanterías exentas en filas, como una biblioteca, que se pierden en la niebla. Gris y fría
     almCajasSK     la sección de las cajas con runas: madera vieja y oscura, telarañas, runas con rescoldo ámbar
     almNaveSK      la nave de los Huecos: alta como una iglesia, luz azul de hielo que cae de arriba. La balda de los diez nichos, la mesa,
                    la puerta sin pomo y la ventanilla PEDIDOS · CERRADO; y su contraplano (o.vista: 'domino'), por donde llega el dominó
     almViajeSK     la cámara sola, de la nave a los frascos (SKVUE.viaje)
   EL KIT (lo usa E2 para el dominó): almEstanteSK (una estantería exenta, de pie, volcándose o caída), almPolvoSK (una nube de polvo),
   almMotasSK (las motas del aire) y almEstAngSK / almEstPtoSK (los ángulos y los anclajes de una estantería volcada).
   EL CONTRATO (el de toda la serie): camSet(almCamSK(ALM_ENC_SK.sitio.plano)) → D = almXxxSK(put, t, o) → personajes → flush(); D.fin();
   o con o.items: (put_, t, D) => {…} lo hace todo el decorado. D trae fin, luz(x, y, z) → {k, col}, luzSK(x, y, z) (el o.luz de skiSK /
   monstruoSK), altoSK(x, z), opcSK(x, z, extra) → {y, luz, sombraCol, sombraA…} listo para skiSK / monstruoSK, y los SITIOS de cada sala.
   Coordenadas: x a lo ancho, z hacia el fondo, y hacia abajo (suelo = 0); los «altos» van en cm hacia arriba (y del motor = −alto).
   TODO es función de t. Nada se pinta en la carga de los capítulos 1 a 4 (solo con typeof SKBUL !== 'undefined'; fuera, al primer uso).
   Banco de pruebas: almPruebaSK(sitio, t, o); hoja: cap5/pruebas/almacen5.js → out/hoja_almacen5.png
   ===================================================================== */
const ALM_SK = {};                                   /* lo pintado (la primera vez que se usa, o en la carga del capítulo 5) */
const almEsCap5SK = () => typeof SKBUL !== 'undefined';
/* la madera de pino del almacén (la rampa PAL_SK.tabla de siempre, alargada por arriba) y sus tonos por sección */
const ALM_PINO_SK = [[26, 18, 16], [44, 30, 24], [66, 46, 34], [92, 66, 46], [124, 92, 62], [158, 122, 84], [196, 160, 114], [228, 198, 154]];
const ALM_TONO_SK = {
  pino: { gris: 0, k: 1, hacia: [0, 0, 0], q: 0 },                                    /* los frascos: la de siempre, cálida */
  gris: { gris: .46, k: 1.24, hacia: [186, 190, 204], q: .36 },                      /* las baldas vacías: pálida, gris y fría */
  viejo: { gris: .2, k: .6, hacia: [70, 34, 22], q: .22 },                          /* las cajas con runas: vieja y oscura */
  hielo: { gris: .5, k: .86, hacia: [84, 124, 190], q: .36 },                       /* la nave: azul de hielo */
  balda: { gris: .22, k: 1.02, hacia: [130, 160, 214], q: .2 },                     /* la balda de los Huecos: pino con luz de hielo */
};
const ALM_POLVO_SK = [196, 188, 192], ALM_PAPEL_SK = [[104, 98, 92], [150, 142, 128], [196, 188, 166], [226, 218, 194], [244, 238, 220]];
function almRampaSK(tono) { const key = 'rampa' + tono; if (ALM_SK[key]) return ALM_SK[key]; const Q = ALM_TONO_SK[tono] || ALM_TONO_SK.pino;
  return (ALM_SK[key] = ALM_PINO_SK.map(c => { const g = c[0] * .3 + c[1] * .55 + c[2] * .15, d = mixc(c, [g, g, g], Q.gris).map(v => v * Q.k); return mixc(d, Q.hacia, Q.q * (.35 + .65 * g / 255)).map(v => Math.round(clamp(v, 0, 255))); })); }
const almSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));

/* =====================================================================
   EL KIT · 1 · LA ESTANTERÍA EXENTA (almEstanteSK): un mueble de biblioteca de dos caras, de pino, VACÍO, con sus etiquetas EN BLANCO.
   Ficha (cm): ANCHO 300 (dos cuerpos de 150; o.ancho: 150, 300, 450, 600…), FONDO 56, ALTO 250. Cinco baldas por cara (a 10, 58, 106, 154 y
   202 de alto) y la tapa a 250; en el canto de cada balda, dos tarjeteros con su etiqueta en blanco (alguna falta o cuelga torcida); en
   cada testero (el lado estrecho), un tarjetero de latón con su cartulina en blanco, a 170 de alto.
   Planta: (x, z) es EL CENTRO DE LA BASE. El largo va PERPENDICULAR a o.hacia; el mueble ocupa ±ANCHO/2 a lo largo y ±FONDO/2 a lo ancho.
     o.hacia [dx, dz]: hacia dónde se vuelca (y, de pie, hacia dónde mira su cara B). De serie [0, 1]: largo en x, se cae hacia el FONDO.
        [0, −1]: se cae hacia la CÁMARA · [1, 0]: largo en z (se ve de canto), se cae hacia la derecha · [−1, 0]: hacia la izquierda.
     o.vuelco 0…1: 0 de pie, 1 volcada del todo. Gira RÍGIDA sobre la arista de su base del lado de o.hacia (el pie no resbala: para que
        resbale, mueve x, z). El ángulo es vuelco · o.ang (de serie PI/2: tumbada en el suelo). Para dejarla CAÍDA SOBRE OTRA igual que ella
        a `paso` cm, o.ang = almEstAngSK({paso}).reposo; el instante del CLAC contra la siguiente aún de pie es el ángulo .golpe.
     o.ancho (300), o.alto (250), o.fondo (56), o.y (0: el alto del suelo donde pisa, en y del motor), o.sem (semilla: qué etiquetas faltan),
     o.tono ('gris' de serie; 'pino', 'viejo', 'hielo': la madera de cada sección), o.niebla (0…1: cuánto se la ha comido la niebla) con
     o.nieblaCol ([r, g, b]), o.osc (0…1: a oscuras), o.a (alfa), o.sombra (false: sin sombra en el suelo), o.sombraA (.3),
     o.zPut (a qué profundidad de la lista se pinta; de serie, la z de su centro: lo que esté delante de su centro se pinta encima).
   Devuelve G = { P(l, f, h) → [x, y, z] del mundo de un punto del mueble YA VOLCADO (l: a lo largo, −ancho/2…ancho/2; f: a lo ancho,
     −fondo/2 (cara A, la de atrás) … +fondo/2 (cara B, la que mira a o.hacia y la que queda DEBAJO al volcarse); h: alto 0…alto),
     ang (rad), cima [x, y, z] (el centro de la arista de arriba de la cara B: lo que golpea a la siguiente), pie [x, z] (el centro de la
     arista sobre la que gira), zPut }. Lo mismo, sin dibujar: almEstPtoSK(x, z, o).
   Coste: de pie y de frente, 2 drawImage por cara y unos 6 triángulos por testero (~0,05 ms); volcándose, ~20 triángulos (~0,15 ms).
   ===================================================================== */
const ALM_EST_SK = { ANCHO: 300, FONDO: 56, ALTO: 250, CUERPO: 150, BALDAS: [10, 58, 106, 154, 202], TARJETA: 170 };
/* un cuerpo de la cara (150 × 250 cm a 2 cm por píxel) y el testero (56 × 250), por tono y variante */
function almEstPintaSK(tono = 'gris') {
  const key = 'est' + tono; if (ALM_SK[key]) return ALM_SK[key]; const E = ALM_EST_SK, M = almRampaSK(tono), cm = 2, Pp = ALM_PAPEL_SK, fria = tono === 'gris' || tono === 'hielo';
  const pap = v => { const c = decRampaSK(Pp, v, 0, 0); return fria ? mixc(c, [200, 208, 226], .3) : tono === 'viejo' ? mixc(c, [150, 110, 70], .3) : c; };
  const cuerpo = sem => decPixSK(E.CUERPO / cm, E.ALTO / cm, (x, y) => { const X = x * cm + 1, Y = E.ALTO - y * cm - 1;
    /* los montantes (medio a cada lado: dos cuerpos juntos hacen uno entero), con su canto de luz */
    if (X < 5 || X > E.CUERPO - 5) return decRampaSK(M, .56 + (X < 2 ? .1 : 0) - (X > E.CUERPO - 2 ? .12 : 0) + N2(X * .3 + sem, Y * .02) * .08, x, y);
    if (Y > E.ALTO - 7) return decRampaSK(M, Y > E.ALTO - 3 ? .78 : .6, x, y);                                   /* la tapa */
    if (Y < 9) return decRampaSK(M, .1 + (Y > 6 ? .05 : 0), x, y);                                               /* el zócalo, metido */
    let b = -1; for (let i = 0; i < 5; i++) if (Y >= E.BALDAS[i] - 6 && Y < E.BALDAS[i]) b = i;
    /* la etiqueta en blanco en su tarjetero, colgando del canto de la balda */
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const h1 = hsh(sem * 7 + i, j + 3), cx = 40 + j * 70 + (hsh(sem + i, j) - .5) * 8, yb = E.BALDAS[i], dx = X - cx, tor = h1 > .86 ? (dx > 0 ? 2 : 0) : 0, dy = yb - 1 - tor - Y;
      if (h1 < .14) { if (Math.abs(dx) < 9 && dy >= 0 && dy < 2 && (Math.abs(dx) > 7)) return decRampaSK(M, .2, x, y); continue; }           /* falta: quedan los dos clavos */
      if (Math.abs(dx) < 9 && dy >= 0 && dy < 9) return dy > 7 || Math.abs(dx) > 7.5 ? pap(.5) : pap(.86 + (hsh(X | 0, Y | 0) - .5) * .1); }
    if (b >= 0) { const v = E.BALDAS[b] - Y; return v < 2 ? mixc(decRampaSK(M, .8, x, y), ALM_POLVO_SK, .45) : decRampaSK(M, v > 4 ? .34 : .58, x, y); }   /* el canto de la balda, con su polvo */
    /* el fondo del hueco: tablas verticales oscuras, la sombra de la balda de arriba y el polvo posado abajo, con la silueta limpia de lo que hubo */
    let top = E.ALTO - 7, bot = 0; for (let i = 0; i < 5; i++) { if (E.BALDAS[i] <= Y) bot = E.BALDAS[i]; if (E.BALDAS[i] - 6 > Y && E.BALDAS[i] - 6 < top) top = E.BALDAS[i] - 6; }
    const u = (Y - bot) / Math.max(1, top - bot), tb = Math.floor(X / 12.5); let v = .2 + hsh(tb, sem) * .06 - (X % 12.5 < 2 ? .08 : 0) - Math.pow(u, 2.2) * .16 + (1 - u) * .07 - Math.exp(-Math.min(X - 5, E.CUERPO - 5 - X) / 7) * .08;
    const cel = Math.floor(bot / 40), hs = hsh(sem * 3 + cel, 9), sx = 28 + hs * 90, sw = 9 + hsh(sem + cel, 4) * 12, sh = 14 + hsh(sem + cel, 5) * 20, sil = hs > .35 && Math.abs(X - sx) < sw && Y - bot < sh && !(Y - bot > sh - 5 && Math.abs(X - sx) > sw - 4);
    const c = decRampaSK(M, v, x, y); return sil ? c : mixc(c, ALM_POLVO_SK, clamp(.2 - u * .34) + (u < .05 ? .16 : 0)); });
  const lado = decPixSK(E.FONDO / cm, E.ALTO / cm, (x, y) => { const X = x * cm + 1, Y = E.ALTO - y * cm - 1, mar = X < 5 || X > E.FONDO - 5 || Y > E.ALTO - 7 || Y < 9;
    if (Y < 4) return decRampaSK(M, .12, x, y);
    /* el tarjetero de latón con su cartulina en blanco */
    if (Math.abs(X - E.FONDO / 2) < 12 && Math.abs(Y - E.TARJETA) < 9) { const bo = Math.abs(X - E.FONDO / 2) > 10 || Math.abs(Y - E.TARJETA) > 7; return bo ? (tono === 'viejo' ? [120, 86, 40] : [150, 136, 96]) : pap(.82 + (hsh(X | 0, Y | 0) - .5) * .08); }
    let v = (mar ? .5 : .4) + N2(X * .5, Y * .025) * .12 + N2(X * .1, Y * .2) * .04 - (X > E.FONDO - 3 ? .1 : 0) + (X < 3 ? .08 : 0) - (!mar && (X < 7 || Y > E.ALTO - 9) ? .12 : 0);
    if (hsh(Math.floor(X / 9), 31) > .8 && Math.abs((Y % 90) - 40 - hsh(Math.floor(X / 9), 2) * 20) < 2.5 && !mar) v -= .18;                 /* un nudo */
    return decRampaSK(M, v - .06, x, y); });
  return (ALM_SK[key] = { cuerpos: [0, 1, 2, 3].map(s => decTexSK(cuerpo(s + 1), cm)), lado: decTexSK(lado, cm), tapa: M[5], base: M[1], M }); }
/* la geometría de una estantería (volcada o no): ver la ficha */
function almEstPtoSK(x, z, o = {}) {
  const E = ALM_EST_SK, A2 = (o.ancho ?? E.ANCHO) / 2, F2 = (o.fondo ?? E.FONDO) / 2, al = o.alto ?? E.ALTO, hh = o.hacia || [0, 1], hn = Math.hypot(hh[0], hh[1]) || 1, hx = hh[0] / hn, hz = hh[1] / hn, lx = hz, lz = -hx;
  const ang = clamp(o.vuelco ?? 0) * (o.ang ?? PI / 2), ca = Math.cos(ang), sa = Math.sin(ang), y0 = o.y ?? 0;
  const P = (l, f, h) => { const df = f - F2, f2 = F2 + df * ca + h * sa, h2 = -df * sa + h * ca; return [x + l * lx + f2 * hx, y0 - h2, z + l * lz + f2 * hz]; };
  return { P, ang, ca, sa, A2, F2, al, hx, hz, lx, lz, y0, x, z, cima: P(0, F2, al), pie: [x + F2 * hx, z + F2 * hz], zPut: o.zPut ?? z };
}
/* los ángulos de una fila de estanterías iguales a `paso` cm (de centro a centro): golpe = cuando la cima toca a la siguiente, aún de pie
   (el CLAC); reposo = cómo queda apoyada en la siguiente cuando esa también ha caído (la última de una fila queda en PI/2, en el suelo) */
function almEstAngSK(o = {}) { const E = ALM_EST_SK, paso = o.paso ?? 200, al = o.alto ?? E.ALTO, fo = o.fondo ?? E.FONDO; return { golpe: Math.asin(clamp((paso - fo) / al)), reposo: Math.acos(clamp(fo / paso)) }; }
/* una cara cualquiera (cuatro esquinas del mundo: arriba-izq, arriba-der, abajo-der, abajo-izq) con su textura: de frente, un drawImage; si no, triángulos */
function almCaraSK(T, A, B, C, D, o = {}) {
  const zm = Math.min(A[2], B[2], C[2], D[2]); if (zm - CAM.z < 12) return;
  if (Math.abs(A[2] - B[2]) < .4 && Math.abs(A[2] - D[2]) < .4 && Math.abs(A[2] - C[2]) < .4 && Math.abs(A[1] - B[1]) < .4 && Math.abs(A[0] - D[0]) < .4) { const p = PJ(A[0], A[1], A[2]), q = PJ(C[0], C[1], C[2]), u0 = (o.u0 ?? 0) * T.c.width, u1 = (o.u1 ?? 1) * T.c.width;
    if (Math.max(p[0], q[0]) < -SW / 2 || Math.min(p[0], q[0]) > SW / 2) return;
    if (q[0] < p[0]) { ctx.save(); ctx.translate(p[0], 0); ctx.scale(-1, 1); ctx.drawImage(T.c, u0, 0, u1 - u0, T.c.height, 0, p[1], p[0] - q[0], q[1] - p[1]); ctx.restore(); } else ctx.drawImage(T.c, u0, 0, u1 - u0, T.c.height, p[0], p[1], q[0] - p[0], q[1] - p[1]); return; }
  const pa = PJ(A[0], A[1], A[2]), pb = PJ(B[0], B[1], B[2]), pc = PJ(C[0], C[1], C[2]), pd = PJ(D[0], D[1], D[2]), x0 = Math.min(pa[0], pb[0], pc[0], pd[0]), x1 = Math.max(pa[0], pb[0], pc[0], pd[0]);
  if (x1 < -SW / 2 || x0 > SW / 2) return; const hs = Math.max(Math.hypot(pd[0] - pa[0], pd[1] - pa[1]), Math.hypot(pc[0] - pb[0], pc[1] - pb[1])), ws = Math.max(Math.hypot(pb[0] - pa[0], pb[1] - pa[1]), Math.hypot(pc[0] - pd[0], pc[1] - pd[1]));
  quad3T(T, A, B, C, D, { nu: clamp(Math.ceil(ws / 150), 1, 4), nv: clamp(Math.ceil(hs / 70), 1, 7), u0: o.u0, u1: o.u1 });
}
function almEstDibujaSK(G, o = {}) {
  const tono = o.tono || 'gris', Tx = almEstPintaSK(tono), { P, A2, F2, al, ca, sa, hx, hz, lx, lz } = G, sem = o.sem ?? 0, E = ALM_EST_SK;
  if (Math.max(G.z, G.cima[2]) + A2 + al - CAM.z < 20) return;
  const eye = [CAM.x, CAM.y, CAM.z], ve = (c, n) => (eye[0] - c[0]) * n[0] + (eye[1] - c[1]) * n[1] + (eye[2] - c[2]) * n[2] > 0;
  /* las normales de las caras ya giradas (y hacia abajo) */
  const nF = [ca * hx, sa, ca * hz], nH = [sa * hx, -ca, sa * hz], nL = [lx, 0, lz], neg = n => [-n[0], -n[1], -n[2]];
  const nb = Math.max(1, Math.round(A2 * 2 / E.CUERPO)), wb = A2 * 2 / nb, polys = [], a0 = o.a ?? 1;
  ctx.save(); ctx.imageSmoothingEnabled = PS(G.z) < .8; if (a0 < 1) ctx.globalAlpha = a0;
  /* de pie y medio comida por la niebla: plana, del color de la niebla (sin texturas ni velo: muchas al fondo costaban 8 ms) */
  const nbQ = clamp(o.niebla ?? 0), nbCol = o.nieblaCol || [122, 128, 146], plana = !G.ang && nbQ > .5 && !(o.osc > .01);
  const lisa = (pts, col, osc) => { const Pq = poly3(pts); if (!Pq) return; ctx.fillStyle = cssc(osc ? shc(col, -osc) : col); ctx.fill(Pq); polys.push(Pq); };
  /* la base (se ve al volcarse) y la tapa */
  if (ve(P(0, 0, 0), neg(nH))) lisa([P(-A2, -F2, 0), P(A2, -F2, 0), P(A2, F2, 0), P(-A2, F2, 0)], Tx.base);
  if (ve(P(0, 0, al), nH)) lisa([P(-A2, -F2, al), P(A2, -F2, al), P(A2, F2, al), P(-A2, F2, al)], plana ? mixc(mixc(Tx.tapa, ALM_POLVO_SK, .35), nbCol, nbQ) : mixc(Tx.tapa, ALM_POLVO_SK, .35), 0);
  /* las dos caras, por cuerpos */
  for (const [f, n, s] of [[-F2, neg(nF), -1], [F2, nF, 1]]) { if (!ve(P(0, f, al / 2), n)) continue;
    if (plana) { lisa([P(-A2, f, al), P(A2, f, al), P(A2, f, 0), P(-A2, f, 0)], mixc(mixc(Tx.M[3], Tx.M[1], .45), nbCol, nbQ)); if (nbQ < .82) { ctx.strokeStyle = cssc(mixc(Tx.M[5], nbCol, nbQ)); ctx.lineWidth = Math.max(1 / U, 4 * PS(G.z)); ctx.beginPath(); for (const hb of E.BALDAS.concat([al - 3])) { const a = P(-A2, f, hb - 3), b = P(A2, f, hb - 3), pa = PJ(a[0], a[1], a[2]), pb = PJ(b[0], b[1], b[2]); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); } ctx.stroke(); } continue; }
    for (let i = 0; i < nb; i++) { const l0 = -A2 + i * wb, l1 = l0 + wb, T = Tx.cuerpos[(sem + i * 3 + (s > 0 ? 1 : 0)) & 3]; almCaraSK(T, P(l0, f, al), P(l1, f, al), P(l1, f, 0), P(l0, f, 0)); }
    const Pq = poly3([P(-A2, f, al), P(A2, f, al), P(A2, f, 0), P(-A2, f, 0)]); if (Pq) { polys.push(Pq);
      /* la cara que queda debajo al volcarse se queda sin luz; la de arriba la recibe */
      if (sa > .02) { ctx.fillStyle = s > 0 ? `rgba(6,5,10,${.5 * sa})` : `rgba(255,246,230,${.07 * sa})`; ctx.fill(Pq); } } }
  /* los testeros */
  for (const [l, n] of [[-A2, neg(nL)], [A2, nL]]) { if (!ve(P(l, 0, al / 2), n)) continue; const sg = l < 0 ? -1 : 1;
    if (plana || (!G.ang && PS(G.z) < 1.1)) { lisa([P(l, -F2, al), P(l, F2, al), P(l, F2, 0), P(l, -F2, 0)], plana ? mixc(Tx.M[4], nbCol, nbQ) : Tx.M[4]); continue; }
    almCaraSK(Tx.lado, P(l, -F2 * sg, al), P(l, F2 * sg, al), P(l, F2 * sg, 0), P(l, -F2 * sg, 0)); const Pq = poly3([P(l, -F2, al), P(l, F2, al), P(l, F2, 0), P(l, -F2, 0)]); if (Pq) polys.push(Pq); }
  /* a oscuras y la niebla: un velo sobre lo pintado */
  const osc = clamp(o.osc ?? 0), nb_ = clamp(o.niebla ?? 0);
  if (osc > .01) { ctx.fillStyle = `rgba(5,4,9,${osc})`; for (const Pq of polys) ctx.fill(Pq); }
  if (nb_ > .01 && !plana) { ctx.fillStyle = cssc(o.nieblaCol || [122, 128, 146], nb_); for (const Pq of polys) ctx.fill(Pq); }
  ctx.restore();
}
function almEstanteSK(put_, t, x, z, o = {}) {
  const G = almEstPtoSK(x, z, o);
  /* la sombra en el suelo: lo que tapa de la luz de arriba (crece hacia donde se vuelca) */
  if (o.sombra !== false && put_ && !((o.niebla ?? 0) > .5)) put_(o.sombraZ ?? 5e5, () => { const { A2, F2, al, ca, sa, hx, hz, lx, lz } = G; if (Math.max(G.z, G.cima[2]) + A2 + al - CAM.z < 20) return;
    const f0 = Math.min(-F2, F2 - 2 * F2 * ca), f1 = Math.max(F2, F2 + al * sa, F2 - 2 * F2 * ca + al * sa), k = (o.sombraA ?? .3) * (o.a ?? 1) * (1 - clamp(o.niebla ?? 0));
    for (const [e, a] of [[22, .4], [8, .6]]) { const Pq = poly3([[-A2 - e, f0 - e * .7], [A2 + e, f0 - e * .7], [A2 + e, f1 + e * .7], [-A2 - e, f1 + e * .7]].map(([l, f]) => [x + l * lx + f * hx, G.y0 - .3, z + l * lz + f * hz])); if (Pq) { ctx.fillStyle = `rgba(8,6,12,${k * a})`; ctx.fill(Pq); } } });
  const f = () => almEstDibujaSK(G, o); if (put_) put_(G.zPut, f); else f(); return G;
}

/* =====================================================================
   EL KIT · 2 · EL POLVO
   almPolvoSK(put_, t, x, z, o): UNA NUBE DE POLVO que sale en o.t0 de (x, o.y, z): bocanadas que se abren, suben un poco, frenan y se
     deshacen, y unas motas que saltan. o: { t0 (obligatorio), y (0), r (110: el radio final de cada bocanada), n (9), dur (2.6 s),
     largo (0: si la levanta un mueble, lo que mide) con eje [lx, lz] (de serie [1, 0]: a lo largo de x), hacia [dx, dz] (hacia dónde la
     empuja el golpe; de serie nada), fuerza (1), col ([204, 196, 190]), a (.5), sem, zPut (de serie z − 2) }. Sin t0 o antes de t0, nada.
   almMotasSK(put_, t, B, o): LAS MOTAS DEL AIRE de todo el capítulo en una caja B = {x0, x1, y0, y1, z0, z1}: caen muy despacio, derivan
     y titilan; las que cruzan un haz (o.haces: [{x, z, r, col}]: un cilindro de luz vertical) brillan más. Repartidas en o.capas (3)
     franjas de la lista de profundidad. o: { n (90), col ([226, 214, 196]), a (1), tam (1), haces, sem, cerca (6: motas grandes y
     desenfocadas pegadas a la cámara, en pantalla; 0 para quitarlas) }. ~0,3 ms.
   ===================================================================== */
function almPolvoSK(put_, t, x, z, o = {}) {
  if (o.t0 == null) return; const a = t - o.t0, dur = o.dur ?? 2.6; if (a < 0 || a > dur) return;
  const n = o.n ?? 9, R = o.r ?? 110, y0 = o.y ?? 0, col = o.col || [204, 196, 190], A = o.a ?? .5, eje = o.eje || [1, 0], L = o.largo ?? 0, ha = o.hacia || [0, 0], fz = o.fuerza ?? 1, sem = o.sem ?? 0;
  const f = () => { const img = decTintadoSK(col); ctx.save();
    for (let i = 0; i < n; i++) { const h = q => hsh(i + sem * 37, q + 11), a2 = a - h(1) * .12; if (a2 <= 0) continue; const u = a2 / (dur * (.6 + .4 * h(2))); if (u >= 1) continue;
      const e = 1 - Math.exp(-3.2 * a2), l = (i / Math.max(1, n - 1) - .5 + (h(3) - .5) * .2) * L, an = h(4) * TAU, sp = (40 + 70 * h(5)) * fz;
      const px = x + eje[0] * l + (Math.cos(an) * sp * .7 + ha[0] * 120 * fz) * e, pz = z + eje[1] * l + (Math.sin(an) * sp * .4 + ha[1] * 120 * fz) * e, py = y0 - 14 - (30 + 60 * h(6)) * fz * e - a2 * 9;
      if (pz - CAM.z < 30) continue; const p = PJ(px, py, pz), r = R * (.3 + .7 * Math.sqrt(clamp(u * 2.2))) * (.7 + .5 * h(7)) * PS(pz);
      ctx.globalAlpha = A * clamp(a2 / .07) * Math.pow(1 - u, 1.4); ctx.drawImage(img, p[0] - r, p[1] - r * .8, r * 2, r * 1.6); }
    /* las motas que saltan */
    ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n * 2; i++) { const h = q => hsh(i + sem * 53, q + 40), u = a / (dur * (.4 + .5 * h(1))); if (u >= 1) continue; const e = 1 - Math.exp(-2.6 * a), an = h(2) * TAU, sp = (80 + 160 * h(3)) * fz, l = (h(4) - .5) * L;
      const px = x + eje[0] * l + (Math.cos(an) * sp + ha[0] * 90) * e, pz = z + eje[1] * l + (Math.sin(an) * sp * .5 + ha[1] * 90) * e, py = y0 - 6 - (60 + 150 * h(5)) * fz * e + a * a * 26; if (pz - CAM.z < 30 || py > y0) continue;
      const p = PJ(px, py, pz), q = Math.max(1 / U, 1.8 * PS(pz)); ctx.fillStyle = cssc(shc(col, .4), .5 * A * (1 - u)); ctx.fillRect(p[0], p[1], q, q); }
    ctx.restore(); };
  if (put_) put_(o.zPut ?? z - 2, f); else f();
}
function almBokehSK() { return ALM_SK.bokeh || (ALM_SK.bokeh = decLienzoSK(48, 48, g => { const gr = g.createRadialGradient(24, 24, 0, 24, 24, 24); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.55, 'rgba(255,255,255,.4)'); gr.addColorStop(.8, 'rgba(255,255,255,.14)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 48, 48); })); }
function almMotasSK(put_, t, B, o = {}) {
  const n = o.n ?? 90, capas = o.capas ?? 3, col = o.col || [226, 214, 196], A = o.a ?? 1, haces = o.haces || [], sem = o.sem ?? 0, tam = o.tam ?? 1, sx = B.x1 - B.x0, sy = B.y1 - B.y0;
  for (let b = 0; b < capas; b++) put_(lerp(B.z0, B.z1, (b + .5) / capas) + .3, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = b; i < n; i += capas) { const h = q => hsh(i + sem * 61, q + 70), z = lerp(B.z0, B.z1, (b + h(3)) / capas); if (z - CAM.z < 40) continue;
      const x = B.x0 + (((h(1) * sx + t * (2 + h(4) * 5) + Math.sin(t * .21 + h(5) * 9) * 26) % sx) + sx) % sx, y = B.y0 + (((h(2) * sy + t * (3 + h(6) * 6) + Math.sin(t * .33 + h(7) * 7) * 14) % sy) + sy) % sy;
      let k = .16 + .2 * h(9), c = col; for (const hz of haces) { const d = Math.hypot(x - hz.x, z - hz.z) / hz.r; if (d < 1) { k += (1 - d * d) * .7; c = hz.col || col; } }
      const p = PJ(x, y, z), r = Math.max(1 / U, (1.1 + h(8) * 1.9) * tam * PS(z)); ctx.fillStyle = cssc(c, clamp(k * A * (.55 + .45 * Math.sin(t * (1 + h(10)) + h(11) * 30)))); ctx.fillRect(p[0], p[1], r, r); }
    ctx.restore(); });
  /* las de cerca: grandes, desenfocadas, casi quietas (en pantalla: se mueven al revés que la cámara) */
  const nc = o.cerca ?? 6; if (nc > 0) put_(CAM.z + 26, () => { const img = almBokehSK(); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < nc; i++) { const h = q => hsh(i + sem * 19, q + 130), px = ((((h(1) * 2400 - CAM.x * (.5 + h(4)) + t * (6 + h(5) * 8)) % 2400) + 2400) % 2400) - 1200, py = ((((h(2) * 1300 - CAM.y * .4 + t * (4 + h(6) * 5) + Math.sin(t * .4 + h(7) * 6) * 20) % 1300) + 1300) % 1300) - 650, r = 9 + 22 * h(3);
      ctx.globalAlpha = A * (.05 + .07 * h(8)) * (.7 + .3 * Math.sin(t * .7 + h(9) * 20)); ctx.drawImage(img, px - r, py - r, r * 2, r * 2); }
    ctx.restore(); });
}

/* =====================================================================
   PIEZAS COMUNES DE LAS SECCIONES
   ===================================================================== */
/* la cámara de un encuadre: ALM_ENC_SK[sitio][plano] = [x, z, ps, yc, sy, cz, cy (, tx)] (los argumentos de cEnc y, de octavo, el desplazamiento
   lateral del punto de fuga en unidades de pantalla). almCamSK(e) → la cámara para camSet; almCamSK(a, b, u) → entre dos encuadres (u 0…1) */
function almCamSK(e, b, u) { if (!Array.isArray(e)) return e; const q = b ? e.map((v, i) => lerp(v, b[i] ?? v, u ?? 0)) : e, c = cEnc(q[0], q[1], q[2], q[3], q[4], q[5], q[6]); c.tx = (b ? lerp(e[7] || 0, b[7] || 0, u ?? 0) : e[7]) || 0; return c; }
/* la niebla del fondo: velos por profundidad en la lista (cada uno tapa lo que queda detrás de su plano y por encima de la raya del suelo a esa
   distancia, con el borde deshecho). o: { z0, z1 (z del mundo del primer velo y del último), n (5), col, a (.95: lo que tapan entre todos),
   techo (alto en cm por encima del cual el velo se apaga: la negrura de arriba; de serie no se apaga), suave (60 u.) } */
function almVeloLzSK(col, sube) { const key = 'velo' + col.join(',') + (sube ? 's' : 'b'); return ALM_SK[key] || (ALM_SK[key] = decLienzoSK(2, 32, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(sube ? 1 : 0, cssc(col, 1)); gr.addColorStop(sube ? 0 : 1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, w, h); })); }
function almNieblaSK(put_, o) {
  const n = o.n ?? 5, a1 = 1 - Math.pow(1 - clamp(o.a ?? .95, 0, .995), 1 / n), col = o.col || [122, 128, 146], e = o.suave ?? 60;
  for (let i = 0; i < n; i++) { const z = lerp(o.z0, o.z1, n > 1 ? i / (n - 1) : 0); put_(z, () => { if (z - CAM.z < 40) return; const yl = PJ(0, 0, z)[1], yt = o.techo != null ? PJ(0, -o.techo, z)[1] : -9999, y0 = Math.max(-520, yt), y1 = Math.min(520, yl); if (y1 - e <= y0) return;
    /* liso (barato) y con los dos bordes deshechos con una tira horneada: un degradado por cuadro a media pantalla costaba 1,3 ms por velo */
    ctx.save(); ctx.globalAlpha = a1; ctx.imageSmoothingEnabled = true; ctx.fillStyle = cssc(col); const ya = yt > -520 ? y0 + e : y0; ctx.fillRect(-SW / 2 - 2, ya, SW + 4, y1 - e - ya); ctx.drawImage(almVeloLzSK(col, 0), -SW / 2 - 2, y1 - e, SW + 4, e); if (yt > -520) ctx.drawImage(almVeloLzSK(col, 1), -SW / 2 - 2, y0, SW + 4, e); ctx.restore(); }); }
}
/* una etiqueta escrita a mano, como las de decEtiquetaSK (x, y, z del centro; ancho en cm), que además puede ESCRIBIRSE SOLA: o.u 0…1 (de serie 1:
   escrita): hasta .78 la letra grande, de izquierda a derecha, con la punta que la escribe; de .8 a 1, la línea pequeña (o.sub) */
function almEtiquetaSK(txt, x, y, z, wcm, o = {}) {
  if (z - CAM.z < 15) return; const s = PS(z), p = PJ(x, y, z), w = wcm * s, h = (o.alto ?? 12) * s, u = clamp(o.u ?? 1), F = '"Caveat", "Segoe Print", "Comic Sans MS", cursive';
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? .03); ctx.fillStyle = 'rgb(232,222,192)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgba(120,90,50,.35)'; ctx.fillRect(-w / 2, h / 2 - h * .12, w, h * .12); ctx.strokeStyle = 'rgba(90,60,40,.5)'; ctx.lineWidth = Math.max(.5 / U, .4 * s); ctx.strokeRect(-w / 2, -h / 2, w, h);
  if (u > 0 && txt) { ctx.fillStyle = 'rgb(34,24,30)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = h * .5; ctx.font = `700 ${fs}px ${F}`; let mw = ctx.measureText(txt).width; if (mw > w * .9) { fs *= w * .9 / mw; ctx.font = `700 ${fs}px ${F}`; mw = w * .9; }
    const uu = clamp(u / .78), us = clamp((u - .8) / .2), ty = o.sub ? -h * .1 : h * .04;
    if (uu < 1) { ctx.save(); ctx.beginPath(); ctx.rect(-mw / 2 - fs * .2, -h / 2, (mw + fs * .4) * uu, h); ctx.clip(); ctx.fillText(txt, 0, ty); ctx.restore(); const px = -mw / 2 + mw * uu, py = ty + Math.sin(uu * txt.length * 2.4) * fs * .22; ctx.fillStyle = 'rgba(160,110,255,.5)'; ctx.fillRect(px - fs * .16, py - fs * .16, fs * .32, fs * .32); ctx.fillStyle = 'rgb(20,12,28)'; ctx.fillRect(px - fs * .07, py - fs * .07, fs * .14, fs * .14); }
    else ctx.fillText(txt, 0, ty);
    if (o.sub && us > 0) { ctx.font = `600 ${fs * .55}px ${F}`; ctx.fillStyle = 'rgba(34,24,30,.75)'; const sw = ctx.measureText(o.sub).width; if (us < 1) { ctx.save(); ctx.beginPath(); ctx.rect(w * .18 - sw / 2 - 1, 0, (sw + 2) * us, h / 2); ctx.clip(); } ctx.fillText(o.sub, w * .18, h * .3); if (us < 1) ctx.restore(); } }
  ctx.restore();
}

/* =====================================================================
   1 · EL PASILLO DE LOS FRASCOS (almFrascosSK): el de siempre (almacenSK con dePie y polvo: una sola lámpara de campana, en z 810, y negrura
   al fondo), con LOS RECIPIENTES DE SKI colocados para que se lean en un plano (ALM_ENC_SK.frascos.cinco) detrás de él, todos en la
   estantería de la DERECHA (x 200), entre z 640 y z 880:
       balda de arriba (y −200):  «Pie izq.» z 640 · «Mano dcha.» z 722 · EL FRASCO VACÍO z 800 · «Hombro izq.» z 880
       balda de abajo (y −110):   la caja de «Índice dcho.» z 700 · «Pierna izq. (parcial)» z 880 (debajo de «Hombro izq.», como siempre)
   El frasco vacío está desde el principio, con su etiqueta EN BLANCO (como las de las baldas vacías). Con o.llena (t0) SE LLENA SOLO: el éter
   sube desde el fondo, rebosa un instante (¡plop!: salta una gota) y se queda vivo dentro; con o.escribe (t0) su etiqueta SE ESCRIBE SOLA con
   letra de mano en 2,2 s: «Hombro dcho.» y, debajo, «skuggi · n.º 6». Queda junto a «Hombro izq.»: la pareja (ALM_ENC_SK.frascos.pareja).
   Planta (cm): el pasillo va hacia +z, suelo y 0, x ±200 (gente en x −150…150). Donde lo dejó el capítulo 4: SKI en (76, 760) mirando a la
   derecha, su huella DENEGADO en (34, 758), Brusca en (−150, 470), Pliego en (−140, 800); el rastro de la Recolectora pegado a la derecha.
   o: { llena (t0), escribe (t0), vacio (false: sin el frasco vacío), polvo (1), aterriza, brilla / brillaX / brillaZ (el suelo que brilla, de
        almacenSK), hueco (el Hueco sentado del capítulo 4, de serie no), luces, items, post, tono }
   D: { fin, luz, luzSK, opcSK(x, z, ex), altoSK → 0, suelo {ski, llega, brusca, pliego}, huella [x, z], rastro [[x, z]…] (recRastroSK con
        ancho 90), lampara (z), recip { pieI, manoD, hombroD, hombroI, pierna, indiceD: [x, y, z] del pie de cada uno (y del motor) },
        etiqueta { …: [x, y, z] del centro de cada etiqueta }, llena (0…1: cuánto se ha llenado), escrita (0…1) }
   Coste (720p, con SKI, Brusca y Pliego): ver la hoja.
   ===================================================================== */
const ALM_FRASCOS_SK = { SKI: [76, 760], LLEGA: [-30, 760], BRUSCA: [-150, 470], PLIEGO: [-140, 800], HUELLA: [34, 758], LAMPARA: 810, VIAJE: 8640,
  RASTRO: [[120, 600], [154, 900], [80, 1250], [160, 1600], [160, 2100], [160, 2900]],
  RECIP: { pieI: ['Pie izq.', 180, -200, 640, 'skuggi · n.º 5'], manoD: ['Mano dcha.', 181, -200, 722, 'skuggi · n.º 4'], hombroD: ['Hombro dcho.', 183, -200, 800, 'skuggi · n.º 6'],
    hombroI: ['Hombro izq.', 186, -200, 880, 'skuggi · n.º 3'], pierna: ['Pierna izq. (parcial)', 186, -110, 880, 'skuggi · n.º 2'], indiceD: ['Índice dcho.', 184, -110, 700, 'skuggi'] } };
function almFrascoVacioSK() { return ALM_SK.vacio || (ALM_SK.vacio = decSprSK(decPixSK(30, 40, (x, y) => { const cx = 14.5, u = (x - cx) / 13; if (y < 2) return Math.abs(x - cx) < 10 ? (y === 0 ? [150, 110, 72] : [104, 74, 48]) : null; if (y < 5) return Math.abs(x - cx) < 8 ? [190, 200, 196] : null;
  const hombro = y < 11 ? 1 - Math.pow((11 - y) / 6, 2) * .45 : 1; if (Math.abs(u) > hombro || y > 38) return null; if (Math.abs(u) > hombro - .1 || y === 38) return [176, 206, 200, 255];
  if (x - cx < -6 && y > 8 && y < 34) return [226, 244, 242, 210]; if (y > 35) return [70, 84, 90, 200]; return hsh(x, y) < .04 ? [200, 196, 200, 150] : [44, 52, 62, 120]; }), 1.3, .5)); }
function almFrascosSK(put_, t, o = {}) {
  const F = ALM_FRASCOS_SK, R = F.RECIP, dz = o._dz || 0, dePie = o._dePie !== false, at = k => [R[k][1], R[k][2], R[k][3] + dz], fr = (k, ex) => ({ txt: R[k][0], x: R[k][1], y: R[k][2], z: R[k][3] + dz, sub: R[k][4], ...ex });
  const [vx, vy, vz] = at('hombroD'), aL = o.llena == null ? -1 : t - o.llena, lleno = aL < 0 ? 0 : clamp(1 - Math.exp(-6 * aL) * Math.cos(11 * aL), 0, 1.12), escr = o.escribe == null ? 0 : clamp((t - o.escribe) / 2.2);
  const mio = (p2, tt, D) => { Object.assign(D, { suelo: { ski: F.SKI, llega: F.LLEGA, brusca: F.BRUSCA, pliego: F.PLIEGO }, huella: F.HUELLA, rastro: F.RASTRO.map(([x, z]) => [x, z + dz]), lampara: F.LAMPARA + dz, recip: {}, etiqueta: {}, llena: clamp(lleno), escrita: escr, altoSK: () => 0 });
    for (const k in R) { D.recip[k] = at(k); D.etiqueta[k] = [R[k][1] - (k === 'indiceD' ? 2 : 0), R[k][2] - (k === 'indiceD' ? 10 : 26), R[k][3] + dz - 1]; }
    D.opcSK = (x, z, ex) => ({ y: 0, luz: clamp(.5 + D.luz(x, -80, z).k * .6), borde: { col: [255, 226, 180], a: .45, lado: 'arriba' }, sombraCol: '4,3,6', sombraA: .5, ...ex });
    /* el frasco vacío, el éter que sube y su etiqueta */
    if (o.vacio !== false) p2(vz - 3, () => { if (vz - CAM.z < 15) return; const s = PS(vz), p = PJ(vx, vy, vz), V = almFrascoVacioSK(); decBillSK(V, vx, vy, vz);
      if (lleno > 0 && typeof setFrascoBrillaSK === 'function') { const S = setFrascoBrillaSK(), yl = Math.round(lerp(39, 13, Math.min(1.06, lleno))), L = p[0] - 19.5 * s, Tp = p[1] - 52 * s; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(S.c, 0, yl, 30, 40 - yl, L, Tp + yl * 1.3 * s, 39 * s, (40 - yl) * 1.3 * s);
        /* la superficie viva y el brillo del éter */ ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(200,160,255,${.7 * clamp(lleno)})`; ctx.fillRect(L + 5 * s, Tp + yl * 1.3 * s, 29 * s, 1.3 * s);
        for (let k = 0; k < 12; k++) { const h = q => hsh(k + 77, q), an = tt * (1 + h(1)) + h(2) * TAU, rr = 6 + h(3) * 5, q = PJ(vx - 1 + Math.cos(an) * rr, vy - 6 - h(4) * 26 * clamp(lleno) + Math.sin(tt * 2 + k) * 2, vz - 1), r = Math.max(1, 1.4 * s); ctx.fillStyle = `rgba(190,140,255,${clamp(lleno) * (.4 + .5 * Math.sin(tt * 3 + k))})`; ctx.fillRect(q[0], q[1], r, r); }
        /* ¡plop!: la gota que salta y el anillo */ if (aL < .9) { const ub = aL / .9; for (let k = 0; k < 5; k++) { const h = q => hsh(k + 9, q), q = PJ(vx + (h(1) - .5) * 30 * ub, vy - 34 - 90 * (ub - ub * ub * 1.15) * (.5 + h(2)), vz - 2), r = Math.max(1, (2.4 - ub) * s); ctx.fillStyle = `rgba(214,180,255,${1 - ub})`; ctx.fillRect(q[0], q[1], r, r); } }
        ctx.restore(); const kk = clamp(lleno) * (1 + 1.6 * Math.exp(-aL * 3)); LGT(p[0], p[1] - 18 * s, 120 * s, '180,120,255', .4 * kk); LGF(p[0], p[1] - 18 * s, 22 * s, '210,170,255', .32 * kk); }
      almEtiquetaSK(R.hombroD[0], vx, vy - 26, vz - 1, 31, { alto: 12, sub: R.hombroD[4], rot: .03, u: escr }); }); };
  const q = { dePie, polvo: o.polvo ?? 1, frasco: { x: R.pierna[1], y: R.pierna[2], z: R.pierna[3] + dz }, frascos: ['Pierna izq. (parcial)', fr('hombroI'), fr('manoD'), fr('pieI', { brilla: true })], cajas: [fr('indiceD')],
    aterriza: o.aterriza, brilla: o.brilla, brillaX: o.brillaX, brillaZ: o.brillaZ, setas: o.setas, hueco: o.hueco, luces: o.luces, niebla: o.niebla, post: o.post, tono: o.tono, grado: o.grado }; if (o.antesLuz) q.antesLuz = o.antesLuz;
  if (o.items) return almacenSK(put_, t, { ...q, items: (p2, tt, D) => { mio(p2, tt, D); o.items(p2, tt, D); } });
  const D = almacenSK(put_, t, q); mio(put_, t, D); return D;
}
/* =====================================================================
   EL VIAJE DE LA CÁMARA SOLA (almViajeSK): de la nave a los frascos, por el pasillo (SKVUE.viaje → plop → escribe → pareja).
   almViajeSK(put_, t, o) PONE LA CÁMARA (no hace falta camSet) y pinta el pasillo de siempre a toda velocidad: 52 metros en o.dur (3,4 s),
   frenando, con las lámparas pasando por encima, hasta quedarse quieta delante de la pareja (el frasco vacío y «Hombro izq.»).
   Sale de un velo del color de la nave (o.desde, [r, g, b]) que se abre en el primer medio segundo, para cortar desde la nave.
   o: { t0 (SKVUE.viaje), dur (3.4: hasta SKVUE.plop), llena (SKVUE.plop), escribe (SKVUE.escribe), desde, items, post }. Es otro sistema de
   coordenadas (todo desplazado 8640 en z, ALM_FRASCOS_SK.VIAJE): lo que pongas encima, con las coordenadas de D (D.recip…). D.u: 0…1 lo que lleva de viaje.
   ===================================================================== */
function almViajeSK(put_, t, o = {}) {
  const F = ALM_FRASCOS_SK, dz = F.VIAJE, u = almSegSK(t, o.t0 ?? 0, (o.t0 ?? 0) + (o.dur ?? 3.4)), s = 1 - Math.pow(1 - u, 3), k = sm(clamp((u - .4) / .6)), C1 = almCamSK(ALM_ENC_SK.frascos.pareja);
  const z1 = C1.z + dz, z0 = z1 - 5200, bob = (1 - s) * (1 - s);
  camSet({ x: lerp(0, C1.x, sm(u)) + Math.sin(t * 7) * 3 * bob, y: lerp(-170, C1.y, k) + Math.sin(t * 11) * 2 * bob, z: lerp(z0, z1, s), zoom: lerp(.74, C1.zoom, k), tx: lerp(0, C1.tx, k), ty: lerp(70, C1.ty, k) });
  const velo = () => { const a = 1 - clamp(u / .16); if (a > .01) fadeTo(cssc(o.desde || [24, 36, 66]), a); };
  /* sin los conos de luz en el aire (conoVol): con seis lámparas en cuadro costaban 8 ms y a esa velocidad no se ven */
  const q = { ...o, _dz: dz, _dePie: false, niebla: 1, antesLuz: () => tint([150, 130, 140], .25 * (o.grado ?? 1)) };
  if (o.items) { const D = almFrascosSK(put_, t, q); D.u = u; velo(); return D; }
  const D = almFrascosSK(put_, t, q), fin0 = D.fin; D.u = u; D.fin = q => { fin0(q); velo(); }; return D;
}

/* =====================================================================
   MATERIALES COMUNES DE LAS SALAS NUEVAS (por píxel, en cm del mundo)
   ===================================================================== */
/* la estantería de pared del almacén de siempre (postes cada 180, baldas cada 90 desde 20 de alto), casi vacía y con polvo: u a lo largo de la
   pared, Y el alto. lleno 0…1: cuántos bultos quedan */
function almMuroSK(M, u, Y, x, y, sem = 0, lleno = .3) {
  if (Y < 14) return decRampaSK(M, .14 + (Y > 11 ? .14 : 0), x, y);
  const TR = 180, a = ((u % TR) + TR) % TR, c = Math.floor(u / TR), f = Math.floor((Y - 20) / 90), b = Y - 20 - f * 90;
  if (a < 6 || a > TR - 6) return decRampaSK(M, .4 + (a < 2 || (a > TR - 6 && a < TR - 4) ? .14 : 0) - (a > 4 && a < 6 ? .18 : 0) + N2(u * .2, Y * .02) * .06, x, y);
  if (Y >= 20 && b < 6) return b >= 4 ? mixc(decRampaSK(M, .62, x, y), ALM_POLVO_SK, .35) : decRampaSK(M, .36, x, y);
  if (b > 80 || Y < 20) return decRampaSK(M, .03, x, y);
  const s = Math.min(2, Math.floor((a - 6) / 56)), h = q => hsh(c * 7 + s + sem * 13, f * 5 + q), dv = b - 6;
  if (h(1) < lleno) { const w = 24 + h(2) * 24, al = 16 + h(3) * 42, x0 = 6 + s * 56 + 3 + h(4) * (50 - w), du = a - x0;
    if (du > 0 && du < w && dv < al) { const e = Math.min(du, w - du, al - dv), tipo = h(5);
      if (tipo < .35) { /* un frasco con su tapa y su etiqueta */ if (dv > al - 4) return Math.abs(du - w / 2) < w * .38 ? decRampaSK(M, .5, x, y) : decRampaSK(M, .1, x, y);
        if (e < 2) return [96, 116, 128]; if (Math.abs(dv - al * .5) < 5 && du > w * .2 && du < w * .8) return mixc([214, 208, 190], ALM_POLVO_SK, .3); return dv < al * (.3 + h(6) * .5) ? (h(7) < .25 ? [26, 12, 40] : mixc([110, 100, 70], [60, 80, 110], h(7))) : [50, 62, 74]; }
      /* una caja con su etiqueta */ if (Math.abs(dv - al * .55) < 5 && du > w * .15 && du < w * .6) return mixc([220, 212, 190], ALM_POLVO_SK, .3);
      return mixc(decRampaSK(M, .4 + (h(6) - .5) * .16 - (e < 2 ? .16 : 0) + (dv > al - 3 ? .14 : 0), x, y), tipo < .7 ? [140, 112, 84] : [96, 80, 70], .3); } }
  return decRampaSK(M, .1 + (Math.floor(u / 18) % 2 ? .025 : 0) - dv / 80 * .05, x, y);
}
/* un suelo de tablas como el del pasillo (tablas de 22 cm a lo largo de z), con polvo; ex(X, Z) → [dv, [r, g, b], mezcla] para la luz horneada */
function almSueloPintaSK(R, cm, M, ex, per = 0, tw = 22) {
  const w = Math.round((R.x1 - R.x0) / cm), h = Math.round((R.z1 - R.z0) / cm);
  const pix = (X, Z, x, y, Xe) => { const tb = Math.floor((X + 4000) / tw), u = ((X + 4000) % tw) / tw, off = hsh(tb, 3) * 600, seg = Math.floor((Z + 9000 + off) / 380), vz = ((Z + 9000 + off) % 380) / 380, q = ex ? ex(Xe, Z) : null;
    const v = .36 + hsh(tb, seg) * .22 + N2(X * .01, Z * .04 + tb * 5) * .1 - (u < .1 ? .26 : 0) - (vz < .012 ? .26 : 0) + (q ? q[0] : 0);
    let c = decRampaSK(M, v, x, y); const pol = clamp(.2 + FBM(X * .006, Z * .006) * .5 + N2(X * .09, Z * .09) * .16 - (q && q[3] ? q[3] : 0)); c = mixc(c, q && q[4] ? q[4] : ALM_POLVO_SK, pol * (q && q[5] != null ? q[5] : .5)); if (q && q[1]) c = mixc(c, q[1], q[2]); return c; };
  /* per (cm): la textura se repite en x cada `per` (se mezclan dos copias desplazadas: sin costura) */
  return decTexSK(decPixSK(w, h, (x, y) => { const X = R.x0 + x * cm, Z = R.z1 - y * cm; if (!per) return pix(X, Z, x, y, X); const u = (X - R.x0) / per; return mixc(pix(X, Z, x, y, X), pix(X - per, Z, x, y, X), u); }), cm);
}
/* un lienzo girado media vuelta (el mismo suelo visto desde el otro lado) */
function almGiraSK(T) { const c = decLienzoSK(T.c.width, T.c.height, (g, w, h) => { g.translate(w, h); g.rotate(PI); g.drawImage(T.c, 0, 0); }); return { ...T, c, g: c.getContext('2d') }; }
/* un haz de luz que baja (lienzo blanco con alfa, se tiñe al hornear): más estrecho arriba, deshecho abajo y por los lados, con vetas */
function almHazPintaSK(col) { const key = 'haz' + col.join(','); return ALM_SK[key] || (ALM_SK[key] = decPixSK(64, 128, (x, y) => { const v = y / 127, half = .26 + .24 * v, u = (x / 63 - .5) / half; if (Math.abs(u) >= 1) return null;
    const a = Math.pow(Math.cos(u * PI / 2), 1.6) * (.95 - .6 * v) * (.72 + .28 * N2(x * .55 / half, 3)) * clamp(v * 9) * clamp((1 - v) * 5); return [col[0], col[1], col[2], Math.round(255 * clamp(a))]; })); }
/* el haz en el mundo: de `alto` cm al suelo, en (x, z), radio r en el suelo; a: fuerza */
function almHazSK(t, x, z, r, alto, col, a, i = 0) { if (z - CAM.z < 60 || a < .01 || !lca) return; const s = PS(z), p0 = PJ(x, -alto, z), p1 = PJ(x, 0, z), w = r * 2.1 * s; if (p0[0] + w < -SW / 2 || p0[0] - w > SW / 2) return;
  /* va en la capa de luz (media resolución): en el lienzo, cinco haces costaban 7 ms */
  LUSE[0] = LDIRTY[0] = 1; lca.save(); lca.globalAlpha = clamp(a * (.82 + .18 * Math.sin(t * .37 + i * 2.1))); lca.imageSmoothingEnabled = true; lca.drawImage(almHazPintaSK(col), p0[0] - w + Math.sin(t * .11 + i) * 6 * s, p0[1], w * 2, p1[1] - p0[1] + 8 * s); lca.restore(); }
/* una copia de una textura con la niebla horneada a lo largo de un eje: f(u 0…1) → cuánta (eje 'x': por columnas; 'y': por filas) */
function almNieblaLzSK(T, eje, f, col) { const c = decLienzoSK(T.c.width, T.c.height, (g, w, h) => { g.drawImage(T.c, 0, 0); const gr = eje === 'x' ? g.createLinearGradient(0, 0, w, 0) : g.createLinearGradient(0, 0, 0, h); for (let i = 0; i <= 24; i++) gr.addColorStop(i / 24, cssc(col, clamp(f(i / 24)))); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); return { ...T, c, g: c.getContext('2d') }; }
/* un cajón de embalar: B = {x0, x1, z0, z1, a0, a1} (altos en cm). o: { tono, sem, runas (0…1: el rescoldo de las runas), osc } */
function almCajonPintaSK(tono, sem, runas) { const key = 'cajon' + tono + sem + (runas ? 'r' : ''); if (ALM_SK[key]) return ALM_SK[key]; const M = almRampaSK(tono), w = 48, h = 32;
  const c = decPixSK(w, h, (x, y) => { const e = Math.min(x, w - 1 - x, y, h - 1 - y), tb = Math.floor(y / 8), trav = (x > 7 && x < 12) || (x > w - 13 && x < w - 8);
    let v = .4 + hsh(tb + sem * 3, 7) * .16 + N2(x * .18 + sem, y * .9) * .1 - (y % 8 === 7 ? .2 : 0) - (e < 1 ? .18 : 0) + (y < 2 ? .14 : 0);
    if (trav) v += .1 - ((x === 11 || x === w - 9) ? .2 : 0); if (trav && (y % 8 === 3) && (x === 9 || x === w - 11)) return [30, 26, 28]; return decRampaSK(M, v, x, y); });
  const g = c.getContext('2d'), glow = runas ? decLienzoSK(w, h, () => { }) : null;
  if (runas) { const gg = glow.getContext('2d'), n = 3 + Math.floor(hsh(sem, 5) * 2); for (let i = 0; i < n; i++) { const rx = 15 + i * 5 + (4 - n) * 3, ry = 11 + Math.round(hsh(sem, i) * 4); decRunaSK(g, rx, ry, Math.floor(hsh(sem + 1, i) * 12), 'rgb(30,14,10)'); decRunaSK(gg, rx, ry, Math.floor(hsh(sem + 1, i) * 12), 'rgb(255,170,70)'); } }
  return (ALM_SK[key] = { T: decTexSK(c, 2), glow: glow && decTexSK(glow, 2), M }); }
function almCajonSK(put_, t, B, o = {}) {
  const tono = o.tono || 'viejo', A = almCajonPintaSK(tono, o.sem ?? 0, !!o.runas), M = A.M, osc = o.osc ?? 0, cl = v => cssc(mixc(M[Math.round(clamp(v) * 7)], [4, 4, 8], osc));
  put_(o.zPut ?? B.z1, () => { if (B.z0 - CAM.z < 14) return; ctx.save(); ctx.imageSmoothingEnabled = false;
    if (CAM.y < -B.a1) { decPolySK([[B.x0, -B.a1, B.z1], [B.x1, -B.a1, B.z1], [B.x1, -B.a1, B.z0], [B.x0, -B.a1, B.z0]], cl(.62)); const n = Math.max(2, Math.round((B.z1 - B.z0) / 22)); ctx.strokeStyle = cl(.3); ctx.lineWidth = Math.max(.6 / U, .8 * PS(B.z0)); for (let i = 1; i < n; i++) { const z = lerp(B.z0, B.z1, i / n), a = PJ(B.x0, -B.a1, z), b = PJ(B.x1, -B.a1, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
    for (const [vis, xs] of [[CAM.x < B.x0, B.x0], [CAM.x > B.x1, B.x1]]) if (vis) decPolySK([[xs, -B.a1, B.z1], [xs, -B.a1, B.z0], [xs, -B.a0, B.z0], [xs, -B.a0, B.z1]], cl(.22));
    vplane(A.T, [B.x0, B.z0], [B.x1, B.z0], -B.a1, -B.a0); if (osc > .02) { const P = poly3([[B.x0, -B.a1, B.z0], [B.x1, -B.a1, B.z0], [B.x1, -B.a0, B.z0], [B.x0, -B.a0, B.z0]]); if (P) { ctx.fillStyle = `rgba(4,4,8,${osc})`; ctx.fill(P); } }
    if (A.glow && (o.runas ?? 0) > .01) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(o.runas * (.55 + .45 * Math.sin(t * (1.1 + (o.sem ?? 0) % 3 * .23) + (o.sem ?? 0) * 1.7))); vplane(A.glow, [B.x0, B.z0], [B.x1, B.z0], -B.a1, -B.a0); }
    ctx.restore(); ctx.globalAlpha = 1; });
}

/* =====================================================================
   4 · LA NAVE DE LOS HUECOS (almNaveSK): alta, con luz azul de hielo que baja de arriba, y una sola lámpara de campana (la de siempre) encima
   del sitio de la mesa. Tiene DOS VISTAS, que son la misma sala con la cámara mirando a un lado o al otro (plano y contraplano):
     · o.vista 'balda' (de serie): la cámara mira a LA PARED DE LA BALDA (hacia +z). Coordenadas A, las de esta ficha.
     · o.vista 'domino': el contraplano; la cámara mira al lado por donde LLEGA EL DOMINÓ, la niebla. Coordenadas B: xB = −xA, zB = 1560 − zA
       (el canto de la balda es zB = 0 y lo que tiene delante, zB > 0). D.m(xA, zA) → [x, z] de la vista en curso; TODO lo que da D viene ya
       en las coordenadas de la vista en curso. En esta vista no se pinta la pared de la balda (la cámara puede estar «dentro»: zB < 0);
       o.balda: true pinta en primer término la balda vista desde atrás (su tabla y el corte de la pared), para los planos desde arriba.
   PLANTA A (cm; x a la derecha, z hacia el fondo, suelo en y 0; «alto» = cm por encima del suelo, y del motor = −alto):
     la nave: x −1250…1250; la pared de la balda en z 1650 (pintada hasta 900 de alto; encima, negrura); hacia la cámara hay suelo hasta z −1500
       (en el contraplano hay suelo desde zB −790: la cámara puede ponerse «dentro» de la pared de la balda, hasta zB −700).
     LA BALDA DE LOS DIEZ NICHOS: una tabla de pino a 135 DE ALTO (la cabeza de SKI: 130), de x −990 a 290, que vuela de z 1560 (el canto) a
       1650 (la pared). Encima, en la pared, DIEZ NICHOS de 100 de ancho y 195 de alto con arco: el nicho i (0…9, de izquierda a derecha) tiene
       el centro en x = −890 + 120·i. Un Hueco de pie en su nicho va en [x_i, alto 135, z 1622] (D.nichos[i]); sentado en el canto, con los
       pies colgando, en z 1558 (D.borde(x) → [x, 135, 1558]). Encima de cada arco, su placa de latón con el número (I…X). En el polvo del
       fondo de los nueve primeros, la silueta limpia de quien estuvo; EL DÉCIMO (x 190) está LIMPIO, sin polvo, con UN CLAVO a 290 de alto
       (D.clavo: de ahí cuelga la etiqueta de runas). Debajo de la balda, un hueco oscuro (D.bajos: donde asoman los ojos de las pelusas).
       Para trepar: dos cajones en escalera a la izquierda (D.trepa: suelo → 48 → 92 → la balda).
     EL SITIO DE LA MESA DE TÉ: (480, 1040) (D.mesa), debajo de la lámpara de campana (a 330 de alto). El rastro (D.rastro) acaba ahí; el
       grupo entra por la derecha, desde detrás de la cámara (D.llegan).
     EL DOMINÓ llega por el lado de la cámara A (el fondo de la vista B), por una calle de 1200 de ancho centrada en x −350 (delante de la
       balda). LA ÚLTIMA ESTANTERÍA EN PIE (la que sujeta SKI) es D.fila(0): centro de la base en (−350, 1260), ancho 1200 (ocho cuerpos),
       a 300 del canto de la balda; las demás, D.fila(k), cada 220 hacia la niebla: (−350, 1260 − 220·k). Caen HACIA LA BALDA: en A
       hacia [0, 1]; en B hacia [0, −1] (D.hacia). LOS DIEZ PUNTALES (nueve Huecos y SKI, hombro con hombro debajo de la estantería vencida)
       van en D.puntales[i] = [x_i del nicho, z 1400]: delante de cada nicho. En la vista A la fila NO se pinta (taparía la balda; la cámara
       está «dentro» de la calle): o.fila: n la pinta. En la vista B se pinta entera (o.fila: 8 de serie; o.fila: 0 si la pinta el dominó, o
       o.filaDesde: k para pintar solo de la k en adelante).
     LA PUERTA SIN POMO: en la pared del fondo, x 778…882, 214 de alto, con la rendija debajo (D.puerta; o.rendija 0…1: la luz que entra por
       debajo, de serie .5). LA VENTANILLA: x 948…1072, de 96 a 192 de alto, con la persiana echada, y encima el cartel con polvo
       PEDIDOS · CERRADO (D.cartel, a 211 de alto). Discretas: sin luz propia.
   o: { vista, balda, fila, filaDesde, lampara (0…1: la de la mesa; de serie 1), haces (0…1: la luz de arriba; 1), rendija, motas (1), niebla (0…1: en el
        contraplano, dos velos de niebla más en z 1700 y 2500, para lo que venga de lejos sin su propio o.niebla; de serie 0: la niebla va horneada),
        tiembla (cm: la balda tiembla), items, post, tono }
   D: { fin, luz, luzSK, altoSK(x, z), opcSK(x, z, ex), vista, m(xA, zA), nichos[10] [x, alto, z], borde(x), clavo [x, alto, z], placas[10],
        bajos [[x, alto, z]…], trepa [[x, alto, z]…], mesa [x, z], lampara [x, alto, z], llegan [x, z], rastro [[x, z]…], huellas [[x, z, ang]…],
        fila(k) → {x, z, ancho, hacia}, hacia, puntales[10] [x, z], puerta {x, z, ancho, alto}, rendija [x, z], ventanilla {x, z, ancho, y0, y1},
        cartel [x, alto, z], suelo {ski, recolectora, brusca, pliego, sujeta}, haces [{x, z, r, col}] }
   ===================================================================== */
const ALM_NAVE_SK = { X0: -1250, X1: 1250, Z0: -1500, ZF: 1650, ZS: 2350, TOP: 900, ZB: 1560, COL: [150, 196, 255], NIEBLA: [44, 60, 98],
  BALDA: { x0: -990, x1: 290, alto: 135, z0: 1560, z1: 1650, canto: 14 }, NICHO: { x0: -890, paso: 120, ancho: 100, alto: 195, z: 1622 }, CLAVO: [190, 290, 1648],
  MESA: [480, 1040], LAMPARA: [480, 330, 1040], FILA: { x: -350, z0: 1260, paso: 220, ancho: 1200, n: 8 }, PUNTALES: 1400,
  PUERTA: { x: 830, ancho: 104, alto: 214 }, VENT: { x: 1010, ancho: 124, y0: 96, y1: 192 }, CARTEL: [1010, 211], CALCO: { x0: 760, x1: 1090, alto: 240 },
  HACES: [[-650, 1490, 230, 1], [-50, 1470, 260, .9], [-350, 800, 330, .4], [-350, 60, 300, .5], [-350, -700, 300, .5]],
  CAJONES: [{ x0: -1104, x1: -1008, z0: 1536, z1: 1640, a0: 0, a1: 48 }, { x0: -1094, x1: -1002, z0: 1576, z1: 1646, a0: 48, a1: 92 }],
  LLEGAN: [640, -700], RASTRO: [[660, -1300], [600, -700], [650, -100], [540, 400], [590, 760], [500, 980]],
  SUELO: { ski: [300, 1010], recolectora: [570, 1060], brusca: [180, 900], pliego: [340, 860], sujeta: [-350, 1330] } };
const ALM_ROMANOS_SK = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
/* cuánta niebla hay a zB cm del canto de la balda, en el contraplano (0…1): es el o.niebla de almEstanteSK para lo que venga de allí */
const almNaveNieblaSK = zB => Math.pow(clamp((zB - 800) / 1700), 1.15) * .97;
function almNavePintaSK() {
  if (ALM_SK.nave) return ALM_SK.nave; const Q = ALM_NAVE_SK, M = almRampaSK('hielo'), MB = almRampaSK('balda'), B = Q.BALDA, N = Q.NICHO, PO = mixc(ALM_POLVO_SK, [170, 190, 226], .45);
  const hazK = (X, Z) => { let k = 0; for (const [hx, hz, r, a] of Q.HACES) k = Math.max(k, a * Math.exp(-Math.pow(Math.hypot(X - hx, (Z - hz) * 1.2) / r, 2))); return k; };
  const luzM = (X, Z) => Math.exp(-Math.pow(Math.hypot(X - Q.MESA[0], Z - Q.MESA[1]) / 210, 2));
  /* el suelo (4 cm por píxel): tablas, polvo, los charcos de luz azul debajo de los haces, el cálido de la lámpara y la sombra de la balda */
  const suelo = almSueloPintaSK({ x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.ZS }, 4, M, (X, Z) => { const k = hazK(X, Z), km = luzM(X, Z), bajo = X > B.x0 - 30 && X < B.x1 + 30 && Z < Q.ZF + 30 ? clamp((Z - (B.z0 - 60)) / 70) * clamp((Q.ZF + 30 - Z) / 30) : 0, lado = Math.pow(Math.abs(X) / 1250, 3) * .2;
    const senda = Math.exp(-Math.pow((X - lerp(650, 500, clamp((Z + 700) / 1700))) / 70, 2)) * (Z < 1000 ? .5 : 0);
    return [-.07 + k * .34 + km * .2 - bajo * .34 - lado, km > k * .6 ? [255, 206, 150] : [150, 200, 255], Math.max(k * .36, km * .3), senda]; });
  /* la pared de la balda, de 0 a 360 de alto (2 cm por píxel): los nichos, lo de debajo y, a los lados, estantería de la de siempre */
  const bajo = decPixSK((Q.X1 - Q.X0) / 2, 180, (x, y) => { const X = Q.X0 + x * 2 + 1, Y = 360 - y * 2 - 1;
    if (X > B.x0 - 14 && X < B.x1 + 14) { if (Y < B.alto) { if (Y < 10) return decRampaSK(M, .16, x, y); const a = (((X - N.x0 + 60) % 240) + 240) % 240; if (a < 8) return decRampaSK(M, .2 - Y / 135 * .12, x, y); return decRampaSK(M, .1 - Y / 135 * .09 + (Math.floor(X / 16) % 2 ? .02 : 0), x, y); }
      const i = Math.round((X - N.x0) / N.paso), cx = N.x0 + i * N.paso, dx = X - cx, hy = Y - B.alto, hueco = i >= 0 && i < 10 && Math.abs(dx) < 50 && (hy < 150 || Math.hypot(dx / 50, (hy - 150) / 45) < 1);
      if (hueco) { const dec = i === 9, borde = Math.abs(dx) > 46 || (hy > 150 && Math.hypot(dx / 46, (hy - 150) / 41) > 1);
        let v = .36 + (Math.floor((dx + 50) / 14) % 2 ? .035 : 0) - hy / 195 * .15 + (dx < -44 ? .16 : 0) - (dx > 38 ? .1 + (dx - 38) * .012 : 0) - (hy > 140 ? (hy - 140) * .004 : 0) + N2(X * .2, Y * .03) * .05;
        if (borde && dx > 0) v = .06; if (borde && hy > 150 && dx <= 0) v = .1;
        let c = decRampaSK(dec ? MB : M, v + (dec ? .14 : 0), x, y); if (!dec) c = mixc(c, PO, clamp(.34 + N2(X * .06, Y * .06) * .16 + (hy < 5 ? .3 : 0)));
        if (dec && Math.hypot(dx, hy - 155) < 2.2) return [26, 24, 30]; if (dec && Math.hypot(dx - 1.6, hy - 153) < 1.2) return [150, 160, 180]; return c; }
      if (hy > 200 && hy < 216 && i >= 0 && i < 10 && Math.abs(dx) < 17) return (hy < 202 || hy > 214 || Math.abs(dx) > 15.5) ? [104, 84, 44] : [196, 164, 88];
      const moldura = i >= 0 && i < 10 && (Math.abs(dx) < 55 && (hy < 150 || Math.hypot(dx / 55, (hy - 150) / 50) < 1));
      return decRampaSK(MB, moldura ? .7 - (dx > 0 ? .16 : 0) : .44 + N2(X * .02, Y * .25) * .1 + (hy > 222 ? -.12 : 0) - (Math.floor(hy / 30) !== Math.floor((hy + 2) / 30) ? .14 : 0), x, y); }
    return mixc(almMuroSK(M, X + 4000, Y, x, y, 3, .28), [5, 7, 14], .3 - .2 * Math.max(Math.exp(-Math.pow((X + 650) / 260, 2)), Math.exp(-Math.pow((X + 50) / 280, 2)))); });
  { const g = bajo.getContext('2d'); for (let i = 0; i < 10; i++) { const s = ALM_ROMANOS_SK[i], cx = Math.round((N.x0 + i * N.paso - Q.X0) / 2), y0 = Math.round((360 - B.alto - 213) / 2), w = s.length * 3 - 1; g.fillStyle = 'rgb(44,32,22)';
      [...s].forEach((ch, k) => { const X0 = cx - Math.floor(w / 2) + k * 3; if (ch === 'I') g.fillRect(X0, y0, 1, 5); else if (ch === 'V') { g.fillRect(X0 - 1, y0, 1, 3); g.fillRect(X0 + 1, y0, 1, 3); g.fillRect(X0, y0 + 3, 1, 2); } else { g.fillRect(X0 - 1, y0, 1, 2); g.fillRect(X0 + 1, y0, 1, 2); g.fillRect(X0, y0 + 2, 1, 1); g.fillRect(X0 - 1, y0 + 3, 1, 2); g.fillRect(X0 + 1, y0 + 3, 1, 2); } }); } }
  /* de 360 a 900 (3 cm por píxel): más estantería, cada vez más a oscuras, con la luz que baja */
  const alto = decPixSK(Math.round((Q.X1 - Q.X0) / 3), 180, (x, y) => { const X = Q.X0 + x * 3 + 1.5, Y = 900 - y * 3 - 1.5, c = almMuroSK(M, X + 4000, Y, x, y, 3, .2), hz = Math.max(Math.exp(-Math.pow((X + 650) / 200, 2)), .9 * Math.exp(-Math.pow((X + 50) / 230, 2)));
    return mixc(mixc(c, [150, 200, 255], hz * .3), [5, 7, 14], clamp(.3 + (Y - 360) / 460 * .66 - hz * .26, 0, .95)); });
  /* las paredes de los lados (4 cm por píxel): la misma estantería */
  const L = Q.ZF - Q.Z0, lado = der => decPixSK(Math.round(L / 4), 225, (x, y) => { const u = x * 4 + 2, Y = 900 - y * 4 - 2, Z = der ? Q.ZF - u : Q.Z0 + u; return mixc(almMuroSK(M, u + (der ? 700 : 0), Y, x, y, der ? 5 : 4, .3), [5, 7, 14], clamp(.2 + (Y - 300) / 560 * .8 - hazK(der ? 900 : -900, Z) * .2, 0, .95)); });
  /* la tabla de la balda (2 cm por píxel; 1280 × 90): pino con polvo, y delante de cada nicho el sitio limpio de unos pies; el décimo, sin polvo */
  const tabla = decPixSK((B.x1 - B.x0) / 2, 45, (x, y) => { const X = B.x0 + x * 2 + 1, Zd = y * 2 + 1, i = Math.round((X - N.x0) / N.paso), dx = X - (N.x0 + i * N.paso), dec = i === 9 && Math.abs(dx) < 56;
    const c = decRampaSK(MB, .56 + N2(X * .02, Zd * .3) * .12 - (Zd % 30 < 2 ? .16 : 0) + (Zd > 86 ? .14 : 0), x, y); return dec ? c : mixc(c, PO, clamp(.42 + N2(X * .07, Zd * .07) * .2)); });
  const canto = decPixSK((B.x1 - B.x0) / 2, 7, (x, y) => decRampaSK(MB, y === 0 ? .86 : y > 5 ? .3 : .6 + N2(x * .05, 2) * .1 - (x % 60 === 0 ? .2 : 0), x, y));
  /* la puerta sin pomo, la ventanilla con la persiana echada y el cartel (1 cm por píxel) */
  const C = Q.CALCO, P = Q.PUERTA, V = Q.VENT, calco = decPixSK(C.x1 - C.x0, C.alto, (x, y) => { const X = C.x0 + x + .5, Y = C.alto - y - .5, dp = X - P.x, dv = X - V.x;
    if (Math.abs(dp) < P.ancho / 2 + 7 && Y < P.alto + 7) { if (Math.abs(dp) > P.ancho / 2 || Y > P.alto) return decRampaSK(MB, .34 + (dp < 0 ? .12 : -.06) + (Y > P.alto ? .1 : 0), x, y);                  /* el marco */
      if (Y < 2.5) return [3, 3, 6]; const tb = Math.floor((dp + P.ancho / 2) / 26), u = (dp + P.ancho / 2) % 26, trav = (Y > 36 && Y < 52) || (Y > 158 && Y < 174);
      if (trav) return decRampaSK(M, .5 + N2(X * .03, Y * .4) * .1 - ((Y > 50 && Y < 52) || (Y > 172) ? .2 : 0) + ((Math.abs(dp) % 30 < 2) && Math.abs(Y % 122 - 44) < 2 ? -.3 : 0), x, y);
      return decRampaSK(M, .38 + hsh(tb, 9) * .1 + N2(X * .3 + tb * 9, Y * .025) * .12 - (u < 1.2 ? .22 : 0), x, y); }
    if (Math.abs(dv) < V.ancho / 2 + 6 && Y > V.y0 - 12 && Y < V.y1 + 6) { if (Y < V.y0 - 6) return null; if (Y < V.y0) return decRampaSK(MB, Y > V.y0 - 2 ? .8 : .5, x, y);                          /* la repisa */
      if (Math.abs(dv) > V.ancho / 2 || Y > V.y1) return decRampaSK(MB, .36 + (dv < 0 ? .12 : -.06) + (Y > V.y1 ? .1 : 0), x, y);
      const lam = (Y - V.y0) % 8; if (Y < V.y0 + 5 && Math.abs(dv) < 7) return Y > V.y0 + 1 && Y < V.y0 + 4 && Math.abs(dv) < 6 ? [150, 126, 70] : [70, 56, 34];                                       /* el tirador */
      return mixc(decRampaSK(M, .3 + (lam > 5.5 ? .2 : lam < 1.4 ? -.16 : 0) + lam * .012 + N2(X * .05, Y) * .04, x, y), [96, 112, 140], .35); }
    if (Y < V.y0 - 6 && Y > V.y0 - 12 && Math.abs(dv) < V.ancho / 2 + 12) return decRampaSK(MB, Y > V.y0 - 8 ? .72 : .42, x, y);
    /* el cartel: chapa esmaltada, con sus dos clavos y polvo encima */
    const cy = Q.CARTEL[1]; if (Math.abs(dv) < 58 && Math.abs(Y - cy) < 11) { const e = Math.min(58 - Math.abs(dv), 11 - Math.abs(Y - cy)); if (e < 1.4) return [70, 66, 70]; if (Math.hypot(Math.abs(dv) - 53, Y - cy) < 1.5) return [50, 46, 50];
      return mixc([222, 214, 190], PO, clamp(.12 + (Y - cy + 11) / 22 * .3 + N2(X * .2, Y * .2) * .14)); }
    /* la pared de tablas alrededor */ const tb = Math.floor(X / 20); return decRampaSK(M, .2 + hsh(tb, 4) * .06 + N2(X * .3, Y * .02) * .08 - (X % 20 < 1.2 ? .18 : 0) - (Y < 12 ? .1 : 0), x, y); });
  { const g = calco.getContext('2d'), cx = V.x - C.x0, y0 = C.alto - Q.CARTEL[1] - 6, tinta = 'rgb(92,34,34)'; if (typeof pxText === 'function') { pxText(g, 'PEDIDOS', cx - 51, y0, 1, tinta); pxText(g, 'CERRADO', cx + 10, y0, 1, tinta); g.fillStyle = tinta; g.fillRect(cx - 2, y0 + 4, 3, 3); }
    /* el polvo, por encima de las letras (se leen igual) */ const im = g.getImageData(cx - 56, y0 - 4, 112, 20), d = im.data; for (let i = 0; i < d.length; i += 4) { const px = (i / 4) % 112, py = Math.floor(i / 4 / 112), k = clamp(.1 + (1 - py / 20) * .24 + (hsh(px, py) - .5) * .2); d[i] = lerp(d[i], PO[0], k); d[i + 1] = lerp(d[i + 1], PO[1], k); d[i + 2] = lerp(d[i + 2], PO[2], k); } g.putImageData(im, cx - 56, y0 - 4); }
  const A = { M, MB, PO, suelo, bajo: decTexSK(bajo, 2), alto: decTexSK(alto, 3), izq: decTexSK(lado(false), 4), der: decTexSK(lado(true), 4), tabla: decTexSK(tabla, 2), canto: decTexSK(canto, 2), calco: decTexSK(calco, 1) };
  /* el contraplano: el mismo suelo y las mismas paredes, con la niebla del fondo horneada (zB = ZB − zA) */
  const fz = zB => almNaveNieblaSK(zB), zB0 = Q.ZB - Q.ZF, zB1 = Q.ZB - Q.Z0;
  A.sueloB = almNieblaLzSK(almGiraSK(A.suelo), 'y', u => fz(lerp(zB1, Q.ZB - Q.ZS, u)), Q.NIEBLA); A.izqB = almNieblaLzSK(A.der, 'x', u => fz(lerp(zB0, zB1, u)), Q.NIEBLA); A.derB = almNieblaLzSK(A.izq, 'x', u => fz(lerp(zB1, zB0, u)), Q.NIEBLA); A.tablaB = almGiraSK(A.tabla);
  A.cieloB = decLienzoSK(2, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(5,7,13)'); gr.addColorStop(.3, cssc(mixc([5, 7, 13], Q.NIEBLA, .45))); gr.addColorStop(.72, cssc(Q.NIEBLA)); gr.addColorStop(1, cssc(Q.NIEBLA)); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  return (ALM_SK.nave = A);
}
function almNaveSK(put_, t, o = {}) {
  const Q = ALM_NAVE_SK, A = almNavePintaSK(), B = Q.BALDA, N = Q.NICHO, vB = o.vista === 'domino', kH = clamp(o.haces ?? 1), kL = clamp(o.lampara ?? 1), COL = Q.COL, TOP = -Q.TOP;
  const mx = x => vB ? -x : x, mz = z => vB ? Q.ZB - z : z, m = (x, z) => [mx(x), mz(z)], m3 = p => [mx(p[0]), p[1], mz(p[2])], tb = (o.tiembla || 0) * Math.sin(t * 61) * (.6 + .4 * Math.sin(t * 23));
  lightsBegin(); T0(); fill('rgb(5,7,13)'); if (vB) { ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(A.cieloB, -SW / 2 - 2, CAM.ty - 700, SW + 4, 820); ctx.fillStyle = cssc(Q.NIEBLA); ctx.fillRect(-SW / 2 - 2, CAM.ty + 118, SW + 4, 600); ctx.restore(); }
  /* el suelo */
  decNitSK(() => { if (vB) negPlanoSK(A.sueloB, { x0: Q.X0, x1: Q.X1, z0: Q.ZB - Q.ZS, z1: Q.ZB - Q.Z0 }, 0); else negPlanoSK(A.suelo, { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.ZS }, 0); });
  /* las paredes de los lados */
  const zl0 = vB ? Q.ZB - Q.ZF : Q.Z0, zl1 = vB ? Q.ZB - Q.Z0 : Q.ZF;
  put_(zl1 + 3, () => decNitSK(() => { decParedSK(vB ? A.izqB : A.izq, Q.X0, zl0, zl1, TOP, 0, 1, { lejos: 3400 }); decParedSK(vB ? A.derB : A.der, Q.X1, zl0, zl1, TOP, 0, -1, { lejos: 3400 }); }));
  /* los haces de luz que bajan (detrás de lo que tienen delante) */
  const haces = Q.HACES.map(([x, z, r, a]) => ({ x: mx(x), z: mz(z), r, col: COL, a }));
  if (kH > .01) haces.forEach((h, i) => almHazSK(t, h.x, h.z, h.r, 980, COL, .34 * h.a * kH, i));
  if (!vB) {
    /* la pared de la balda */
    put_(Q.ZF + 2, () => decNitSK(() => { vplane(A.alto, [Q.X0, Q.ZF], [Q.X1, Q.ZF], TOP, -360); vplane(A.bajo, [Q.X0, Q.ZF], [Q.X1, Q.ZF], -360, 0); vplane(A.calco, [Q.CALCO.x0, Q.ZF - .5], [Q.CALCO.x1, Q.ZF - .5], -Q.CALCO.alto, 0);
      /* la rendija: la luz que entra por debajo de la puerta */ const kr = o.rendija ?? .5; if (kr > .01) { const P = Q.PUERTA, a = PJ(P.x - P.ancho / 2 + 2, -2.4, Q.ZF - 1), b = PJ(P.x + P.ancho / 2 - 2, 0, Q.ZF - 1); ctx.fillStyle = `rgba(226,236,255,${.75 * kr})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); decCharcoSK(P.x, 0, Q.ZF - 26, 70, [190, 214, 255], .3 * kr); } }));
    /* las ménsulas, la tabla y el canto de la balda */
    put_(B.z1 - 1, () => { for (let j = 0; j <= 10; j++) { const X = N.x0 - 60 + j * N.paso; decPolySK([[X - 3, -(B.alto - B.canto) + tb, B.z1], [X - 3, -(B.alto - B.canto) + tb, B.z0 + 12], [X - 3, -(B.alto - 62), B.z1]], 'rgb(22,26,38)'); decPolySK([[X + 3, -(B.alto - B.canto) + tb, B.z1], [X + 3, -(B.alto - B.canto) + tb, B.z0 + 12], [X + 3, -(B.alto - 62), B.z1]], CAM.x > X ? 'rgb(58,66,88)' : 'rgb(30,36,52)'); }
      decNitSK(() => { if (CAM.y < -B.alto) negPlanoSK(A.tabla, { x0: B.x0, x1: B.x1, z0: B.z0, z1: B.z1 }, -B.alto + tb, 4); else decPolySK([[B.x0, -(B.alto - B.canto) + tb, B.z0], [B.x1, -(B.alto - B.canto) + tb, B.z0], [B.x1, -(B.alto - B.canto) + tb, B.z1], [B.x0, -(B.alto - B.canto) + tb, B.z1]], 'rgb(12,14,22)'); }); });
    put_(B.z0, () => decNitSK(() => vplane(A.canto, [B.x0, B.z0], [B.x1, B.z0], -B.alto + tb, -(B.alto - B.canto) + tb)));
    for (const [i, cj] of Q.CAJONES.entries()) almCajonSK(put_, t, cj, { tono: 'hielo', sem: 3 + i });
  } else {
    /* la niebla del fondo, por donde llega el dominó */
    const nb = o.niebla ?? 0; if (nb > .01) almNieblaSK(put_, { z0: 1700, z1: 2500, n: 2, col: Q.NIEBLA, a: .7 * nb, suave: 60 });
    /* la balda en primer término, vista desde atrás */
    if (o.balda) put_(-91, () => { decNitSK(() => { if (CAM.y < -B.alto) negPlanoSK(A.tablaB, { x0: -B.x1, x1: -B.x0, z0: -90, z1: 0 }, -B.alto + tb, 4); }); const za = Math.max(-90, CAM.z + 15); decPolySK([[-B.x1, -B.alto + tb, za], [-B.x0, -B.alto + tb, za], [-B.x0, 60, za], [-B.x1, 60, za]], 'rgb(9,11,18)'); decPolySK([[-B.x1, -B.alto + tb, za], [-B.x0, -B.alto + tb, za], [-B.x0, -B.alto + 5 + tb, za], [-B.x1, -B.alto + 5 + tb, za]], 'rgb(60,72,100)'); });
  }
  /* la fila de estanterías de la calle del dominó */
  const F = Q.FILA, hacia = vB ? [0, -1] : [0, 1], fila = k => { const [x, z] = m(F.x, F.z0 - F.paso * k); return { x, z, ancho: F.ancho, hacia }; }, nF = o.fila ?? (vB ? F.n : 0);
  for (let k = o.filaDesde || 0; k < nF; k++) { const f = fila(k); almEstanteSK(put_, t, f.x, f.z, { hacia, ancho: F.ancho, tono: 'hielo', sem: 20 + k, niebla: vB ? almNaveNieblaSK(f.z) : 0, nieblaCol: Q.NIEBLA }); }
  /* la lámpara de campana encima de la mesa */
  const [lx, lz] = m(Q.LAMPARA[0], Q.LAMPARA[2]), kl = kL * parpadeo(t, 5, 'bombilla'), LC = [255, 210, 146];
  if (kL > .01 && lz - CAM.z > 30) put_(lz + 240, () => { lamparaColgante(t, { x: lx, y: -Q.LAMPARA[1], z: lz, y0: -1100, kind: 'campana', col: LC, k: kl, r: 22, rf: 1, sway: .5, shade: [50, 70, 60], vol: 0, glow: 60 }); const L = VOLS[VOLS.length - 1]; if (L && L.z === lz) { L.rf = 190; L.vol = 0; } });
  if (kL > .01) almHazSK(t, lx, lz, 150, Q.LAMPARA[1] - 6, LC, .5 * kl, 9);
  /* las motas */
  if ((o.motas ?? 1) > 0) almMotasSK(put_, t, { x0: -1100, x1: 1100, y0: -620, y1: -6, z0: Math.max(CAM.z + 60, vB ? -80 : -400), z1: vB ? 1700 : 1640 }, { n: Math.round(110 * (o.motas ?? 1)), col: [190, 214, 255], haces: haces.map(h => ({ ...h, r: h.r * .8 })), sem: 4 });
  const fin = decCierreSK(o, { tono: [208, 226, 255], vig: .8, antesLuz: () => { for (const L of VOLS) conoVol(L); } });
  const luz = (x, y, z) => { let k = .16, col = COL; for (const h of haces) { const kk = h.a * kH * Math.exp(-Math.pow(Math.hypot(x - h.x, z - h.z) / h.r, 2)); if (kk > k) k = kk; } const km = kl * Math.exp(-Math.pow(Math.hypot(x - lx, z - lz) / 200, 2)); if (km > k) { k = km; col = LC; } return { k, col }; };
  const enBalda = (x, z) => { const xa = mx(x), za = mz(z); return xa >= B.x0 && xa <= B.x1 && za >= B.z0 - 2; }, altoSK = (x, z) => { if (enBalda(x, z)) return B.alto; const xa = mx(x), za = mz(z); let a = 0; for (const c of Q.CAJONES) if (xa >= c.x0 && xa <= c.x1 && za >= c.z0 && za <= c.z1) a = Math.max(a, c.a1); return a; };
  const D = { fin, luz, vista: vB ? 'domino' : 'balda', m, altoSK, haces, hacia, fila, niebla: z => vB ? almNaveNieblaSK(z) : 0, nieblaCol: Q.NIEBLA,
    nichos: Array.from({ length: 10 }, (_, i) => m3([N.x0 + i * N.paso, B.alto, N.z])), placas: Array.from({ length: 10 }, (_, i) => m3([N.x0 + i * N.paso, B.alto + 208, Q.ZF - 1])), borde: x => [x, B.alto, mz(B.z0 - 2)], clavo: m3(Q.CLAVO),
    bajos: Array.from({ length: 21 }, (_, i) => m3([B.x0 + 40 + i * 60, 14 + hsh(i, 3) * 70, Q.ZF - 12 - hsh(i, 5) * 50])), trepa: [[-1056, 0, 1500], [-1056, 48, 1590], [-1048, 92, 1612], [-960, 135, 1600]].map(m3),
    mesa: m(...Q.MESA), lampara: m3(Q.LAMPARA), llegan: m(...Q.LLEGAN), rastro: Q.RASTRO.map(p => m(...p)), huellas: [[620, -400, .1], [640, -150, -.1], [585, 100, .1], [600, 350, -.1], [540, 600, .1], [420, 820, -.5], [330, 960, -.3]].map(([x, z, a]) => [...m(x, z), vB ? a + PI : a]),
    puntales: Array.from({ length: 10 }, (_, i) => m(N.x0 + i * N.paso, Q.PUNTALES)), puerta: { x: mx(Q.PUERTA.x), z: mz(Q.ZF), ancho: Q.PUERTA.ancho, alto: Q.PUERTA.alto }, rendija: m(Q.PUERTA.x, Q.ZF - 30),
    ventanilla: { x: mx(Q.VENT.x), z: mz(Q.ZF), ancho: Q.VENT.ancho, y0: Q.VENT.y0, y1: Q.VENT.y1 }, cartel: m3([Q.CARTEL[0], Q.CARTEL[1], Q.ZF - 1]), suelo: {} };
  for (const k in Q.SUELO) D.suelo[k] = m(...Q.SUELO[k]);
  D.opcSK = (x, z, ex) => { const L = luz(x, -80, z), y = altoSK(x, z); return { y, luz: clamp(.5 + L.k * .5), borde: { col: L.col === LC ? [255, 226, 180] : [190, 222, 255], a: .3 + L.k * .3, lado: 'arriba' }, sombraCol: '4,6,14', sombraA: .42, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   PIEZAS DE LAS DOS SALAS DE PASO (las baldas vacías y las cajas): el suelo que se repite a lo ancho, el fondo de niebla y las lámparas
   ===================================================================== */
/* el suelo de una sala que no se acaba a lo ancho: la textura T mide `paso` en x y se repite; cubre de z0 a z1 */
function almSueloSK(T, paso, z0, z1) { const zn = Math.max(z0, CAM.z + 12), s = PS(z1), xa = CAM.x + (-SW / 2 - CAM.tx) / s, xb = CAM.x + (SW / 2 - CAM.tx) / s, k0 = Math.floor((xa + paso / 2) / paso), k1 = Math.floor((xb + paso / 2) / paso);
  decNitSK(() => { for (let k = k0; k <= k1; k++) negPlanoSK(T, { x0: k * paso - paso / 2, x1: k * paso + paso / 2, z0, z1 }, 0, 10); }); return [k0, k1]; }
/* el fondo: de la negrura de arriba al color de la niebla en el horizonte (una tira horneada, estirada) */
function almCieloSK(key, arriba, niebla) { const c = ALM_SK[key] || (ALM_SK[key] = decLienzoSK(2, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(arriba)); gr.addColorStop(.35, cssc(mixc(arriba, niebla, .4))); gr.addColorStop(.74, cssc(niebla)); gr.addColorStop(1, cssc(niebla)); g.fillStyle = gr; g.fillRect(0, 0, w, h); }));
  fill(cssc(arriba)); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(c, -SW / 2 - 2, CAM.ty - 760, SW + 4, 900); ctx.fillStyle = cssc(niebla); ctx.fillRect(-SW / 2 - 2, CAM.ty + 138, SW + 4, 600); ctx.restore(); }
/* una mancha de luz redonda (horneada) y la etiqueta de runas de la caja */
function almBlobSK(col) { const key = 'blob' + col.join(','); return ALM_SK[key] || (ALM_SK[key] = decLienzoSK(128, 128, g => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, cssc(col, 1)); gr.addColorStop(.5, cssc(col, .4)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); })); }
function almEtqRunasSK() { return ALM_SK.etqRunas || (ALM_SK.etqRunas = decSprSK(decLienzoSK(28, 15, g => { g.fillStyle = 'rgb(206,190,150)'; g.fillRect(0, 0, 28, 15); g.fillStyle = 'rgb(150,126,90)'; g.fillRect(0, 13, 28, 2); g.fillRect(27, 0, 1, 15); g.fillStyle = 'rgb(70,60,50)'; g.fillRect(13, 1, 2, 2); for (let i = 0; i < 4; i++) decRunaSK(g, 3 + i * 6, 5, i * 3 + 1, 'rgb(40,24,20)'); }), 1, .5)); }
/* una lámpara de campana como las de siempre (el cable, la campana, la boca encendida), con su halo y su cono pintados en el lienzo: sin la
   capa de luz, que en estas dos salas no se usa para nada más y componerla cuesta 3–4 ms */
function almLamparaSK(put_, t, x, alto, z, col, k, i = 0) { if (z - CAM.z < 30 || k < .01) return; const kk = k * parpadeo(t, i + 3, 'bombilla');
  put_(z, () => { const s = PS(z), xx = x + Math.sin(t * 1.1 + x * .01) * 3, top = PJ(x, -1100, z), c = PJ(xx, -alto, z), R = 22, Hh = R * .9, rt = R * .35, p1 = PJ(xx, 0, z), w = 315 * s, g = 70 * s; if (c[0] + w < -SW / 2 || c[0] - w > SW / 2) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true; ctx.globalAlpha = clamp(.4 * kk); ctx.drawImage(almHazPintaSK(col), c[0] - w, c[1] + Hh * s, w * 2, p1[1] - c[1] - Hh * s + 8 * s); ctx.globalAlpha = clamp(.6 * kk); ctx.drawImage(almBlobSK(col), c[0] - g, c[1] + Hh * s - g, g * 2, g * 2); ctx.restore();
    ctx.strokeStyle = 'rgb(36,40,46)'; ctx.lineWidth = Math.max(.7 / U, 1.2 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(50,70,60)'; ctx.beginPath(); ctx.moveTo(c[0] - rt * s, c[1]); ctx.lineTo(c[0] + rt * s, c[1]); ctx.bezierCurveTo(c[0] + rt * s, c[1] + Hh * s * .5, c[0] + R * s, c[1] + Hh * s * .6, c[0] + R * s, c[1] + Hh * s); ctx.lineTo(c[0] - R * s, c[1] + Hh * s); ctx.bezierCurveTo(c[0] - R * s, c[1] + Hh * s * .6, c[0] - rt * s, c[1] + Hh * s * .5, c[0] - rt * s, c[1]); ctx.closePath(); ctx.fill();
    const ry = R * s * clamp((-alto + Hh - CAM.y) / Math.max(60, z - CAM.z) * 1.1, .08, .5); ctx.fillStyle = cssc(mixc([45, 63, 54], mixc(col, [255, 255, 255], .3), kk * .7)); ctx.beginPath(); ctx.ellipse(c[0], c[1] + Hh * s, R * s, ry, 0, 0, TAU); ctx.fill(); }); }

/* =====================================================================
   2 · LA SALA DE LAS BALDAS VACÍAS (almVaciasSK): gris, pálida y fría; estanterías exentas (las del kit, tono 'gris') en FILAS que se pierden en
   la niebla, todas vacías, con las etiquetas en blanco, y mucho polvo. No se acaba a lo ancho.
   PLANTA (cm; la cámara mira a +z):
     EL PASILLO por donde anda el grupo va a lo ancho (a lo largo de x), entre z 300 y z 640.
     LAS FILAS: la fila r (…−2, −1, 0, 1, 2…) está en x = 520·r. Cada fila son 10 estanterías de 300 de ancho, una detrás de otra, de cara al
       pasillo: la j (0…9) tiene el centro de su base en (520·r, 760 + 200·j) (D.fila(r, j)). Entre fila y fila queda una calle de 220.
       Están a `paso` 200: caen en dominó HACIA EL FONDO (hacia [0, 1]): almEstAngSK({paso: 200}) da los ángulos.
     DONDE SE APOYA SKI: en la cara de la primera de la fila 0, que está en z 732: SKI de pie en (40, 720) (D.apoyo). Esa es la que se vence.
     LAS LÁMPARAS (campana, luz fría): encima del pasillo, en cada calle: (520·r + 260, alto 330, z 470).
     UNA ETIQUETA EN BLANCO para arrancar (Brusca): en el canto de una balda de la primera de la fila −1, en D.etiqueta = [−480, 100, 731]
       (o.arrancada: true | t0 → ya no está: quedan los dos clavos).
   o: { sinFila: r | [r…] (esa fila no se pinta: la pinta el dominó con el kit), vuelco: (r, j) → 0…1 | {ang, vuelco…} (opciones de almEstanteSK
        para esa estantería; solo desde código), filas (10: cuántas de fondo), arrancada, luces (1), motas (1), items, post, tono }
   D: { fin, luz, luzSK, altoSK → 0, opcSK(x, z, ex), fila(r, j) → {x, z, ancho, hacia, tono, sem, niebla, nieblaCol}, niebla(z) → 0…1, nieblaCol,
        apoyo {ski: [x, z], cara: z, fila: 0}, etiqueta [x, alto, z], lamparas [[x, alto, z]…], bajos [[x, alto, z]…] (debajo de las primeras:
        los ojos de las pelusas), suelo {ski, brusca, pliego, grimr}, pasillo [z0, z1] }
   ===================================================================== */
const ALM_VACIAS_SK = { PASO: 520, Z0: 760, FONDO: 200, N: 10, PASILLO: [300, 640], LAMP: [260, 330, 470], NIEBLA: [146, 153, 170], ARRIBA: [34, 38, 50], LUZ: [214, 228, 255],
  APOYO: [40, 720], ETIQUETA: [-480, 100, 731], SUELO: { ski: [40, 720], brusca: [-330, 560], pliego: [190, 560], grimr: [-120, 600] } };
const almVaciasNieblaSK = z => Math.pow(clamp((z - 820) / 1700), .9) * .96;
function almVaciasPintaSK() { if (ALM_SK.vacias) return ALM_SK.vacias; const Q = ALM_VACIAS_SK, M = almRampaSK('gris'), P = Q.PASO, z0 = -200, z1 = 2900;
  const T = almSueloPintaSK({ x0: -P / 2, x1: P / 2, z0, z1 }, 4, M, (X, Z) => { const xr = ((X + P / 2) % P + P) % P - P / 2, dl = Math.hypot(Math.abs(xr) - P / 2, Z - Q.LAMP[2]), k = Math.exp(-Math.pow(dl / 250, 2)), j = Math.round((Z - Q.Z0) / Q.FONDO), bajo = j >= 0 && j < Q.N && Math.abs(xr) < 158 ? clamp(1.3 - Math.abs(Z - (Q.Z0 + j * Q.FONDO)) / 34) : 0;
    const senda = Math.exp(-Math.pow((Z - 470) / 90, 2)) * .34; return [.06 + k * .22 - bajo * .3, Q.LUZ, k * .22, senda - bajo * .2, [206, 204, 210], .62]; }, P, 20);
  return (ALM_SK.vacias = { suelo: almNieblaLzSK(T, 'y', u => almVaciasNieblaSK(lerp(z1, z0, u)), Q.NIEBLA), z0, z1 }); }
function almVaciasSK(put_, t, o = {}) {
  const Q = ALM_VACIAS_SK, A = almVaciasPintaSK(), P = Q.PASO, kL = clamp(o.luces ?? 1), sin = [].concat(o.sinFila ?? []), nF = o.filas ?? Q.N;
  lightsBegin(); T0(); almCieloSK('cieloV', Q.ARRIBA, Q.NIEBLA);
  almSueloSK(A.suelo, P, A.z0, A.z1);
  const fila = (r, j) => { const z = Q.Z0 + j * Q.FONDO; return { x: r * P, z, ancho: 300, hacia: [0, 1], tono: 'gris', sem: ((r * 31 + j * 7) % 97 + 97) % 97, niebla: almVaciasNieblaSK(z), nieblaCol: Q.NIEBLA }; };
  /* las filas que caen en cuadro (a cada profundidad, las que se ven); las que tapa del todo la primera de su fila no se pintan */
  const K = FOC * CAM.zoom, alta = -CAM.y > 240;
  for (let j = nF - 1; j >= 0; j--) { const z = Q.Z0 + j * Q.FONDO, dz = z - 28 - CAM.z; if (dz < 20) continue; const nb = almVaciasNieblaSK(z); if (nb > .93) continue; const s = K / dz, r0 = Math.floor((CAM.x + (-SW / 2 - CAM.tx) / s - 150) / P) + 1, r1 = Math.ceil((CAM.x + (SW / 2 - CAM.tx) / s + 150) / P) - 1;
    for (let r = r0; r <= r1; r++) { if (sin.includes(r)) continue; const v = o.vuelco ? o.vuelco(r, j) : 0, vo = typeof v === 'object' && v ? v : { vuelco: v || 0 }; if (j > 0 && !o.vuelco && !alta && Math.abs(CAM.x - r * P) < 146) continue; const f = fila(r, j); almEstanteSK(put_, t, f.x, f.z, { ...f, ...vo }); } }
  /* la etiqueta en blanco que se puede arrancar */
  { const [ex, ea, ez] = Q.ETIQUETA, arr = o.arrancada === true || (typeof o.arrancada === 'number' && t >= o.arrancada); put_(ez - 1, () => { if (ez - CAM.z < 15) return; if (arr) { const s = PS(ez); for (const d of [-7, 7]) { const p = PJ(ex + d, -ea - 4, ez); ctx.fillStyle = 'rgb(60,56,60)'; ctx.fillRect(p[0], p[1], Math.max(1 / U, 1.2 * s), Math.max(1 / U, 1.2 * s)); } } else almEtiquetaSK('', ex, -ea, ez, 20, { alto: 9, rot: -.07 }); }); }
  /* las lámparas del pasillo, una en cada calle */
  const lamps = []; { const s = K / Math.max(60, Q.LAMP[2] - CAM.z), r0 = Math.floor((CAM.x + (-SW / 2 - CAM.tx) / s - 300) / P), r1 = Math.ceil((CAM.x + (SW / 2 - CAM.tx) / s + 300) / P); for (let r = r0; r <= r1; r++) lamps.push([r * P + Q.LAMP[0], Q.LAMP[1], Q.LAMP[2]]); }
  lamps.forEach((L, i) => almLamparaSK(put_, t, L[0], L[1], L[2], Q.LUZ, kL, Math.round(L[0] / P)));
  /* el polvo en el aire: mucho */
  if ((o.motas ?? 1) > 0) almMotasSK(put_, t, { x0: CAM.x - 900, x1: CAM.x + 900, y0: -460, y1: -6, z0: CAM.z + 60, z1: CAM.z + 1700 }, { n: Math.round(170 * (o.motas ?? 1)), col: [226, 230, 240], haces: lamps.map(L => ({ x: L[0], z: L[2], r: 150, col: Q.LUZ })), sem: 2, cerca: 8 });
  const fin = decCierreSK(o, { tono: [228, 234, 248], vig: .62 });
  const luz = (x, y, z) => { let k = .3; for (const L of lamps) k = Math.max(k, kL * Math.exp(-Math.pow(Math.hypot(x - L[0], z - L[2]) / 260, 2))); return { k, col: Q.LUZ }; };
  const D = { fin, luz, altoSK: () => 0, fila, niebla: almVaciasNieblaSK, nieblaCol: Q.NIEBLA, apoyo: { ski: Q.APOYO, cara: Q.Z0 - 28, fila: 0 }, etiqueta: Q.ETIQUETA, lamparas: lamps, pasillo: Q.PASILLO, suelo: Q.SUELO,
    bajos: Array.from({ length: 12 }, (_, i) => { const r = Math.round(CAM.x / P) + Math.floor(i / 4) - 1; return [r * P - 110 + (i % 4) * 72 + hsh(i, 2) * 20, 3 + hsh(i, 4) * 3, Q.Z0 - 24]; }) };
  D.opcSK = (x, z, ex) => { const L = luz(x, -80, z), nb = almVaciasNieblaSK(z); return { y: 0, luz: clamp(.62 + L.k * .38), borde: { col: [226, 236, 255], a: .28 + L.k * .2, lado: 'arriba' }, sombraCol: '30,34,48', sombraA: .32 * (1 - nb), ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   3 · LA SECCIÓN DE LAS CAJAS CON RUNAS (almCajasSK): madera vieja y oscura, telarañas, y runas a fuego con un rescoldo ámbar que late. Cajones de
   embalar apilados en BLOQUES (cuatro de ancho por tres de alto) con calles entre ellos; detrás, más bloques, cada vez más a oscuras. No se
   acaba a lo ancho.
   PLANTA (cm; la cámara mira a +z):
     EL PASILLO por donde anda el grupo va a lo ancho, entre z 300 y z 680.
     LOS BLOQUES: el bloque r está en x = 620·r, mide 420 de ancho, 192 de alto y 200 de fondo; su cara está en z 800 (segunda línea en z 1290,
       tercera en 1780). Entre bloque y bloque, una calle de 200.
     LA CAJA QUE SE ABRE: sola, encima de un cajón, delante del bloque 0, a la altura de SKI: su cara en z 640, de x 108 a 192, la boca a 100
       de alto (D.caja). o.caja 0…1 abre la tapa (gira sobre el canto de atrás); dentro hay rescoldo. Lo que haya dentro (la bota, la cuchara,
       el contrato) se pone en D.caja.boca = [150, 100, 668] (se pinta por detrás de la cara de la caja: asoma lo que pase de 100 de alto).
       Su etiqueta (la que se come Brusca) está en D.caja.etiqueta = [164, 58, 639] (o.cajaEtiqueta: false | t0 la quita).
     SITIOS: SKI (60, 610), Pliego (250, 600), Brusca (−40, 560) (D.suelo).
     AL FONDO, POR LA CALLE DE LA IZQUIERDA (x −310), EN UNA BALDA ALTA: la figura negra sentada (o.hueco: true la pinta con la del capítulo 4,
       negHuecoSK; D.hueco = [x, y del motor, z] por si la pone otro), a contraluz del azul de la nave.
     LAS LÁMPARAS (campana, ámbar): encima del pasillo, en cada calle: (620·r + 310, alto 330, z 480).
   o: { caja, cajaEtiqueta, hueco, runas (0…1: el rescoldo; 1), luces (1), motas (1), telas (true), items, post, tono }
   D: { fin, luz, luzSK, altoSK → 0, opcSK, caja {x, z, x0, x1, z0, z1, alto, boca [x, alto, z], etiqueta [x, alto, z], abierta 0…1}, hueco [x, y, z],
        bloque(r, fila) → {x, z (la cara), ancho, alto}, lamparas, suelo {ski, pliego, brusca, grimr}, bajos [[x, alto, z]…], pasillo [z0, z1] }
   ===================================================================== */
const ALM_CAJAS_SK = { PASO: 620, Z: [800, 1290, 1780], BLOQUE: { ancho: 420, alto: 192, fondo: 200 }, PASILLO: [300, 680], LAMP: [310, 330, 480], NIEBLA: [20, 13, 10], ARRIBA: [7, 5, 6], LUZ: [255, 190, 110],
  CAJA: { x: 150, x0: 108, x1: 192, z0: 640, z1: 696, a0: 44, a1: 100 }, HUECO: [-310, -212, 2060], SUELO: { ski: [60, 610], pliego: [250, 600], brusca: [-40, 560], grimr: [-200, 610] } };
const almCajasOscSK = z => clamp((z - 760) / 1300) * .9;
function almCajasPintaSK() { if (ALM_SK.cajas) return ALM_SK.cajas; const Q = ALM_CAJAS_SK, M = almRampaSK('viejo'), P = Q.PASO, B = Q.BLOQUE, z0 = -200, z1 = 2700;
  const T = almSueloPintaSK({ x0: -P / 2, x1: P / 2, z0, z1 }, 4, M, (X, Z) => { const xr = ((X + P / 2) % P + P) % P - P / 2, dl = Math.hypot(Math.abs(xr) - P / 2, Z - Q.LAMP[2]), k = Math.exp(-Math.pow(dl / 240, 2)); let bajo = 0, br = 0; for (const zb of Q.Z) if (Math.abs(xr) < B.ancho / 2 + 8) { bajo = Math.max(bajo, clamp(1.2 - Math.abs(Z - (zb + B.fondo / 2)) / (B.fondo / 2 + 14))); br = Math.max(br, Math.exp(-Math.pow((Z - (zb - 30)) / 46, 2))); }
    return [.04 + k * .3 - bajo * .3 + br * .08, k > br * .5 ? Q.LUZ : [255, 150, 60], Math.max(k * .28, br * .16), Math.exp(-Math.pow((Z - 500) / 100, 2)) * .3, [150, 132, 120], .4]; }, P, 20);
  /* la cara de un bloque (420 × 192 a 2 cm por píxel): cuatro por tres cajones; alguno falta arriba; unos cuantos con runas. Y su capa de rescoldo */
  const bloque = sem => { const w = B.ancho / 2, h = B.alto / 2, glow = decLienzoSK(w, h, () => { }), gg = glow.getContext('2d'), c = decPixSK(w, h, (x, y) => { const cx = Math.floor(x / 52.5), cy = Math.floor(y / 32), hh = q => hsh(sem * 11 + cx, cy * 3 + q); if (cy === 0 && hh(1) < .28) return null;
      const u = x - cx * 52.5, v = y - cy * 32, e = Math.min(u, 52.5 - u, v, 31 - v), tb = Math.floor(v / 8), trav = (u > 7 && u < 12) || (u > 40 && u < 45);
      let val = .36 + hh(2) * .14 + hsh(tb + cx * 5 + sem, cy) * .12 + N2(x * .2 + sem * 9, y * .9) * .1 - (v % 8 > 6.5 ? .2 : 0) - (e < 1 ? .22 : 0) + (v < 2 ? .12 : 0) + (trav ? .08 : 0) - ((u > 11 && u < 12) || (u > 44 && u < 45) ? .2 : 0);
      if (trav && Math.floor(v) % 8 === 3 && (Math.floor(u) === 9 || Math.floor(u) === 42)) return [26, 20, 20]; return decRampaSK(M, val, x, y); }), g = c.getContext('2d');
    for (let cy = 0; cy < 3; cy++) for (let cx = 0; cx < 4; cx++) { const hh = q => hsh(sem * 11 + cx, cy * 3 + q); if (cy === 0 && hh(1) < .28) continue; if (hh(5) > .62) continue; const n = 2 + Math.floor(hh(6) * 3), x0 = Math.round(cx * 52.5 + 26 - n * 3), y0 = cy * 32 + 12;
      for (let i = 0; i < n; i++) { const ri = Math.floor(hsh(sem + cx * 7 + cy, i) * 12); decRunaSK(g, x0 + i * 6, y0, ri, 'rgb(34,14,8)'); decRunaSK(gg, x0 + i * 6, y0, ri, 'rgb(255,168,64)'); } }
    /* el halo del rescoldo: la capa de runas, desenfocada una vez, debajo de las runas nítidas */ const halo = decBorrosoSK(glow, 3), gl = decLienzoSK(w, h, g2 => { g2.globalAlpha = .9; g2.drawImage(halo, -6, -6); g2.globalAlpha = 1; g2.drawImage(glow, 0, 0); });
    return { T: decTexSK(c, 2), glow: decTexSK(gl, 2) }; };
  /* las telarañas: de rincón (radios y arcos) y colgante (hilos con su comba) */
  const tela = tipo => decLienzoSK(96, 96, g => { g.strokeStyle = 'rgba(214,206,196,.5)'; g.lineWidth = 1; if (tipo === 0) { for (let i = 0; i <= 6; i++) { const an = i / 6 * PI / 2; g.beginPath(); g.moveTo(1, 1); g.lineTo(1 + Math.cos(an) * 92, 1 + Math.sin(an) * 92); g.stroke(); } for (let r = 16; r < 92; r += 11 + (r % 3) * 3) { g.beginPath(); for (let i = 0; i <= 6; i++) { const an = i / 6 * PI / 2, rr = r * (i % 2 ? .9 : 1); i ? g.lineTo(1 + Math.cos(an) * rr, 1 + Math.sin(an) * rr) : g.moveTo(1 + Math.cos(an) * rr, 1 + Math.sin(an) * rr); } g.stroke(); } }
    else { for (let i = 0; i < 7; i++) { const x0 = 4 + i * 14, d = 24 + hsh(i, 9) * 60; g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + 8, d, x0 + 16 + hsh(i, 2) * 10, 0); g.stroke(); g.globalAlpha = .5; g.beginPath(); g.moveTo(x0 + 6, d * .5); g.lineTo(x0 + 6 + (hsh(i, 5) - .5) * 6, d * .5 + 16 + hsh(i, 6) * 22); g.stroke(); g.globalAlpha = 1; } } });
  return (ALM_SK.cajas = { M, suelo: almNieblaLzSK(T, 'y', u => Math.pow(clamp((lerp(z1, z0, u) - 900) / 1500), 1.1) * .97, Q.NIEBLA), z0, z1, bloques: [bloque(1), bloque(2), bloque(3)], telas: [tela(0), tela(1)] }); }
function almCajasSK(put_, t, o = {}) {
  const Q = ALM_CAJAS_SK, A = almCajasPintaSK(), P = Q.PASO, B = Q.BLOQUE, M = A.M, kL = clamp(o.luces ?? 1), kR = clamp(o.runas ?? 1), C = Q.CAJA, ab = clamp(o.caja ?? 0), K = FOC * CAM.zoom;
  lightsBegin(); T0(); almCieloSK('cieloC', Q.ARRIBA, Q.NIEBLA); almSueloSK(A.suelo, P, A.z0, A.z1);
  /* al fondo de la calle de la izquierda: el azul de la nave, la balda alta y la figura sentada */
  { const [hx, hy, hz] = Q.HUECO; put_(hz + 60, () => { if (hz - CAM.z < 60) return; const s = PS(hz), p = PJ(hx, -150, hz), R = 330 * s; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .55; ctx.drawImage(almBlobSK([150, 190, 255]), p[0] - R * .7, p[1] - R, R * 1.4, R * 2); ctx.restore();
      decPolySK([[hx - 130, hy, hz], [hx + 130, hy, hz], [hx + 130, hy + 9, hz], [hx - 130, hy + 9, hz]], 'rgb(16,14,20)'); for (const d of [-126, 120]) decPolySK([[hx + d, hy + 9, hz], [hx + d + 6, hy + 9, hz], [hx + d + 6, 0, hz], [hx + d, 0, hz]], 'rgb(12,10,16)'); });
    if (o.hueco && typeof negHuecoSK === 'function') negHuecoSK(put_, t, hx, hy, hz, { k: .95, frio: .6, ...(o.hueco === true ? {} : o.hueco) }); }
  /* los bloques de cajones, por líneas, de la del fondo a la de delante */
  const bloque = (r, f = 0) => ({ x: r * P, z: Q.Z[f], ancho: B.ancho, alto: B.alto });
  Q.Z.forEach((zb, f) => { const dz = zb - CAM.z; if (dz < 20) return; const s = K / dz, r0 = Math.floor((CAM.x + (-SW / 2 - CAM.tx) / s - B.ancho / 2) / P) + 1, r1 = Math.ceil((CAM.x + (SW / 2 - CAM.tx) / s + B.ancho / 2) / P) - 1, osc = almCajasOscSK(zb);
    for (let r = r0; r <= r1; r++) { const bx = r * P, x0 = bx - B.ancho / 2, x1 = bx + B.ancho / 2, G = A.bloques[((r * 7 + f * 3) % 3 + 3) % 3], sem = r * 5 + f;
      put_(zb + B.fondo, () => { ctx.save(); ctx.imageSmoothingEnabled = false;
        /* los costados (los que se vean) y la cara */ for (const [vis, xs] of [[CAM.x < x0, x0], [CAM.x > x1, x1]]) if (vis) { decPolySK([[xs, -B.alto, zb + B.fondo], [xs, -B.alto, zb], [xs, 0, zb], [xs, 0, zb + B.fondo]], cssc(mixc(M[1], Q.NIEBLA, osc))); ctx.strokeStyle = cssc(mixc(M[0], Q.NIEBLA, osc)); ctx.lineWidth = Math.max(.6 / U, PS(zb)); for (const a of [64, 128]) { const p = PJ(xs, -a, zb), q = PJ(xs, -a, zb + B.fondo); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
        vplane(G.T, [x0, zb], [x1, zb], -B.alto, 0); ctx.restore();
        if (osc > .02) { const a = PJ(x0, -B.alto, zb), b = PJ(x1, 0, zb); ctx.fillStyle = cssc(Q.NIEBLA, osc); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
        if (kR > .01) { ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(kR * (1 - osc * .7) * (.62 + .38 * Math.sin(t * (.9 + (sem % 5) * .13) + sem * 1.9))); vplane(G.glow, [x0, zb], [x1, zb], -B.alto, 0); ctx.restore(); ctx.globalAlpha = 1; } });
      /* las telarañas: en el rincón de arriba de la calle y colgando de la cara */
      if (o.telas !== false && f < 2 && !(r === -1 && f === 0)) put_(zb - 2, () => { if (zb - CAM.z < 40) return; const s = PS(zb), p = PJ(x1, -B.alto, zb), q = PJ(x0 + 60 + hsh(r, f) * 200, -B.alto, zb), w = 150 * s; ctx.save(); ctx.imageSmoothingEnabled = true; ctx.globalAlpha = .8 * (1 - osc); ctx.drawImage(A.telas[0], p[0], p[1], w, w * .9); ctx.drawImage(A.telas[1], q[0], q[1], 120 * s, 100 * s); ctx.translate(p[0] - 2 * s, p[1]); ctx.scale(-1, 1); ctx.drawImage(A.telas[0], 0, 0, w * .6, w * .7); ctx.restore(); }); } });
  /* la caja que se abre, encima de su cajón */
  almCajonSK(put_, t, { x0: C.x0 - 10, x1: C.x1 + 10, z0: C.z0 - 4, z1: C.z1 + 6, a0: 0, a1: C.a0 }, { tono: 'viejo', sem: 7 });
  almCajonSK(put_, t, { x0: C.x0, x1: C.x1, z0: C.z0, z1: C.z1, a0: C.a0, a1: C.a1 }, { tono: 'viejo', sem: 4, runas: kR, zPut: C.z1 + 1 });
  put_(C.z1 + .5, () => { if (C.z0 - CAM.z < 14) return; const an = ab * 1.95, d = C.z1 - C.z0, yt = -C.a1 - Math.sin(an) * d, zt = C.z1 - Math.cos(an) * d;
    /* la boca abierta (oscura, con el rescoldo dentro) y la tapa */ if (ab > .02) { decPolySK([[C.x0 + 3, -C.a1 - .5, C.z1 - 3], [C.x1 - 3, -C.a1 - .5, C.z1 - 3], [C.x1 - 3, -C.a1 - .5, C.z0 + 3], [C.x0 + 3, -C.a1 - .5, C.z0 + 3]], 'rgb(14,8,6)'); const p = PJ(C.x, -C.a1 - 6, (C.z0 + C.z1) / 2), R = 80 * PS(C.z0) * ab; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .5 * ab * (.8 + .2 * Math.sin(t * 2.3)); ctx.drawImage(almBlobSK([255, 170, 80]), p[0] - R, p[1] - R * .8, R * 2, R * 1.6); ctx.restore(); }
    decPolySK([[C.x0 - 1, -C.a1 - 1, C.z1], [C.x1 + 1, -C.a1 - 1, C.z1], [C.x1 + 1, yt - 1, zt], [C.x0 - 1, yt - 1, zt]], cssc(an > 1.45 ? M[2] : M[4])); if (ab > .02) { const p = PJ(C.x0 - 1, yt - 1, zt), q = PJ(C.x1 + 1, yt - 1, zt); ctx.strokeStyle = cssc(M[6]); ctx.lineWidth = Math.max(1 / U, 2.4 * PS(zt)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } });
  /* la cara de la caja otra vez, por delante de lo que tenga dentro, y su etiqueta */
  { const G = almCajonPintaSK('viejo', 4, true), et = o.cajaEtiqueta === false || (typeof o.cajaEtiqueta === 'number' && t >= o.cajaEtiqueta); put_(C.z0 - 1, () => { if (C.z0 - CAM.z < 14) return; ctx.save(); ctx.imageSmoothingEnabled = false; vplane(G.T, [C.x0, C.z0], [C.x1, C.z0], -C.a1, -C.a0); if (kR > .01) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(kR * (.6 + .4 * Math.sin(t * 1.3 + 2))); vplane(G.glow, [C.x0, C.z0], [C.x1, C.z0], -C.a1, -C.a0); } ctx.restore(); ctx.globalAlpha = 1;
      if (!et) decBillSK(almEtqRunasSK(), C.x + 14, -51, C.z0 - 1); }); }
  /* las lámparas ámbar del pasillo */
  const lamps = []; { const s = K / Math.max(60, Q.LAMP[2] - CAM.z), r0 = Math.floor((CAM.x + (-SW / 2 - CAM.tx) / s - 300) / P), r1 = Math.ceil((CAM.x + (SW / 2 - CAM.tx) / s + 300) / P); for (let r = r0; r <= r1; r++) lamps.push([r * P + Q.LAMP[0], Q.LAMP[1], Q.LAMP[2]]); }
  lamps.forEach(L => almLamparaSK(put_, t, L[0], L[1], L[2], Q.LUZ, kL * .9, Math.round(L[0] / P) + 20));
  if ((o.motas ?? 1) > 0) almMotasSK(put_, t, { x0: CAM.x - 800, x1: CAM.x + 800, y0: -420, y1: -6, z0: CAM.z + 60, z1: CAM.z + 1300 }, { n: Math.round(90 * (o.motas ?? 1)), col: [255, 214, 160], haces: lamps.map(L => ({ x: L[0], z: L[2], r: 150, col: Q.LUZ })), sem: 6 });
  const fin = decCierreSK(o, { tono: [255, 226, 192], vig: .86 });
  const luz = (x, y, z) => { let k = .14; for (const L of lamps) k = Math.max(k, kL * Math.exp(-Math.pow(Math.hypot(x - L[0], z - L[2]) / 250, 2))); return { k, col: Q.LUZ }; };
  const D = { fin, luz, altoSK: () => 0, bloque, lamparas: lamps, pasillo: Q.PASILLO, suelo: Q.SUELO, hueco: Q.HUECO, caja: { x: C.x, z: (C.z0 + C.z1) / 2, x0: C.x0, x1: C.x1, z0: C.z0, z1: C.z1, alto: C.a1, boca: [C.x, C.a1, (C.z0 + C.z1) / 2], etiqueta: [C.x + 14, 58, C.z0 - 1], abierta: ab },
    bajos: Array.from({ length: 10 }, (_, i) => { const r = Math.round(CAM.x / P) + (i % 3) - 1; return [r * P + B.ancho / 2 + 20 + hsh(i, 2) * 160, 4 + hsh(i, 4) * 30, Q.Z[0] + 30 + hsh(i, 7) * 300]; }) };
  D.opcSK = (x, z, ex) => { const L = luz(x, -80, z); return { y: 0, luz: clamp(.46 + L.k * .54), borde: { col: [255, 214, 160], a: .3 + L.k * .3, lado: 'arriba' }, sombraCol: '8,4,3', sombraA: .5, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   LOS ENCUADRES (ALM_ENC_SK[sitio][plano] = [x, z, ps, yc, sy, cz, cy (, tx)]: los argumentos de cEnc y el desplazamiento lateral del punto de
   fuga; se usan con camSet(almCamSK(ALM_ENC_SK.nave.general)) o, para moverla, camSet(almCamSK(a, b, u)))
   ===================================================================== */
const ALM_ENC_SK = {
  kit: { general: [0, 900, .8, -150, 60, -300, -260], lado: [0, 900, 1.1, -120, 80, 100, -150] },
  frascos: {
    general: [0, 760, 1.3, -150, 40, 0, -110],                          /* el pasillo entero, donde aterrizan */
    cinco: [-170, 760, 4.07, -175, 0, 330, -175, -1225],                /* SKI (ponlo en (10, 760), de espaldas a ellos) y detrás, a la derecha, sus cinco recipientes */
    pareja: [-100, 840, 5.2, -212, 0, 600, -200, -1350],                /* el frasco que se llena, al lado de «Hombro izq.» */
    aterriza: [0, 760, 1.9, -110, 60, 150, -90] },
  nave: {
    general: [-200, 1650, .68, -330, -40, -420, -120], balda: [-350, 1600, 1.25, -200, 0, 300, -120], contra: [-350, 1600, 1.0, -330, -60, 500, -25],
    nichosIzq: [-650, 1620, 2.2, -235, 0, 900, -200], nichosDer: [-50, 1620, 2.2, -235, 0, 900, -200], decimo: [190, 1622, 4.2, -240, 0, 1100, -230],
    borde: [60, 1560, 2.6, -170, 0, 950, -150], mesa: [430, 1040, 2.2, -90, 60, 300, -110], puerta: [920, 1650, 2.6, -125, 0, 900, -110], pedidos: [1010, 1650, 6.5, -190, 0, 1250, -170],
    trepa: [-1000, 1600, 2.4, -100, 40, 900, -90] },
  naveB: {
    general: [-150, 520, .95, -170, 10, -560, -150, 260],               /* por donde llega el dominó: la fila que se pierde en la niebla, la mesa a la izquierda */
    llega: [-420, 520, 1.15, -150, 30, -250, -50, 520],                 /* contrapicado: caen hacia la cámara, cada una más grande */
    sujeta: [350, 300, 1.7, -110, 60, -330, -120],                      /* SKI de espaldas a la estantería, aguantándola (sin o.balda) */
    fila10: [350, 160, 1.42, -90, 70, -470, -170],                      /* los diez puntales en fila (sin o.balda) */
    picado: [-200, 520, 1.25, -60, -60, -420, -520],                    /* desde arriba de la balda (o.balda: true), con la mesa abajo */
    mesa: [-440, 520, 2.0, -90, 60, -200, -110] },
  vacias: {
    general: [100, 760, 1.05, -150, 30, -250, -130], apoyo: [40, 732, 2.6, -95, 60, 250, -95], calle: [-260, 1200, 1.2, -120, 0, 250, -120], alto: [0, 1300, .8, -100, 60, -100, -520],
    domino: [-330, 1100, 1.25, -130, 10, 380, -150, 330], paseoA: [-700, 760, 1.5, -110, 40, 0, -100], paseoB: [700, 760, 1.5, -110, 40, 0, -100], etiqueta: [-480, 731, 7, -100, 0, 560, -100] },
  cajas: {
    general: [150, 800, 1.1, -130, 30, -200, -120], caja: [150, 640, 3.4, -95, 30, 250, -110], grupo: [110, 640, 2.2, -90, 50, 120, -100], estatua: [-310, 2060, 1.5, -200, -40, 500, -130],
    paseoA: [-600, 800, 1.5, -110, 40, 0, -100], paseoB: [800, 800, 1.5, -110, 40, 0, -100], runas: [-80, 800, 4, -100, 0, 380, -100] },
};

/* =====================================================================
   BANCO DE PRUEBAS (pruebas/almacen5.js): almPruebaSK(sitio, t, o). sitio: 'kit' | 'frascos' | 'viaje' | 'vacias' | 'cajas' | 'nave' | 'naveB'.
   o.plano (nombre del encuadre o el encuadre), o.plano2 + o.u (entre dos), o.ski / o.brusca / o.pliego: [[x, z, opciones]…], o.huecos (true: los
   nueve en sus nichos), y las opciones del decorado
   ===================================================================== */
function almPruebaSK(sitio, t, o = {}) {
  const E = ALM_ENC_SK[sitio] || {}, enc = p => (p && typeof p === 'object') ? p : E[p], pl = enc(o.plano) || Object.values(E)[0]; if (pl) camSet(o.plano2 ? almCamSK(pl, enc(o.plano2), o.u ?? .5) : almCamSK(pl));
  if (sitio === 'kit') { fill('rgb(30,30,36)'); lightsBegin(); T0(); const P0 = poly3([[-2000, 0, 3000], [2000, 0, 3000], [2000, 0, CAM.z + 20], [-2000, 0, CAM.z + 20]]); if (P0) { ctx.fillStyle = 'rgb(86,82,84)'; ctx.fill(P0); }
    const v = o.vuelco ?? (.5 - .5 * Math.cos(t * 1.2)), an = almEstAngSK({ paso: 200 });
    for (let k = 0; k < 7; k++) { const vk = clamp(v * 4 - k * .45), g = almEstanteSK(put, t, -420, 700 + k * 200, { vuelco: vk, ang: k < 6 ? an.reposo : PI / 2, sem: k, niebla: k * .1 }); if (vk > .4 && vk < 1) almPolvoSK(put, t, g.cima[0], g.cima[2], { t0: t - (vk - .4) * 2, largo: 300, hacia: [0, 1] }); }
    for (let k = 0; k < 5; k++) almEstanteSK(put, t, 150 + k * 200, 1100, { hacia: [1, 0], vuelco: clamp(v * 3 - k * .4), ang: k < 4 ? an.reposo : PI / 2, sem: k + 3, tono: ['gris', 'pino', 'viejo', 'hielo', 'gris'][k] });
    almEstanteSK(put, t, 560, 760, { hacia: [0, -1], vuelco: v * .7, ancho: 450, tono: 'pino', sem: 2 }); almEstanteSK(put, t, -60, 620, { hacia: [-1, 0], vuelco: 1, tono: 'hielo' });
    almPolvoSK(put, t, 0, 700, { t0: Math.floor(t / 3) * 3 + (o.polvoT ?? 0), largo: 200 }); almMotasSK(put, t, { x0: -900, x1: 900, y0: -500, y1: -10, z0: 300, z1: 2000 }, { haces: [{ x: 0, z: 900, r: 260, col: [190, 220, 255] }] });
    flush(); postFx(T, { tone: [236, 240, 255], vig: .7, paper: .03 }); return; }
  if (sitio === 'siempre') { camSet(almCamSK(enc(o.plano) || ALM_ENC_SK.frascos[o.plano] || ALM_ENC_SK.frascos.general)); almacenSK(put, t, { dePie: true, polvo: 1, pieIzq: true, items: () => { } }); return; }
  const fn = { frascos: almFrascosSK, viaje: almViajeSK, nave: almNaveSK, naveB: almNaveSK, vacias: typeof almVaciasSK === 'function' ? almVaciasSK : null, cajas: typeof almCajasSK === 'function' ? almCajasSK : null }[sitio]; if (!fn) return;
  const q = { ...o }; if (sitio === 'naveB') q.vista = 'domino'; if (sitio === 'vacias' && o.domino != null) { const an = almEstAngSK({ paso: 200 }); q.vuelco = (r, j) => r === 0 ? { vuelco: clamp(o.domino * 10 - j * .7), ang: j < 9 ? an.reposo : PI / 2 } : 0; } if (sitio === 'viaje') { q.t0 = o.t0 ?? 0; q.llena = q.t0 + 3.4; q.escribe = q.t0 + 4.8; }
  fn(put, t, { ...q, items: (put_, tt, D) => {
    for (const [x, z, so = {}] of o.ski || []) if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(600) : {}), ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [x, z, so = {}] of o.brusca || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [x, z, so = {}] of o.pliego || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'pliego', x, z, { ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    if (o.huecos && D.nichos && typeof huecoSK === 'function') D.nichos.forEach((p, i) => { if (i < 9) huecoSK(put_, tt, i, p[0], p[2], { y: p[1], dir: D.vista === 'domino' ? -1 : 1, lote: o.lotes ? true : false }); });
    if (o.mesa && D.mesa && typeof hueMesaSK === 'function') hueMesaSK(put_, tt, D.mesa[0], D.mesa[1], {});
    if (o.huella && D.huella && typeof huellaSK === 'function') huellaSK(put_, tt, D.huella[0], D.huella[1], { largo: 46, ang: 0, a: .85 });
    if (o.rastro && D.rastro && typeof recRastroSK === 'function') recRastroSK(put_, tt, D.rastro, { ancho: 90, a: .5 });
    if (o.marcas) put_(CAM.z + 20, () => { ctx.save(); ctx.font = '700 15px monospace'; ctx.textAlign = 'center'; const mk_ = (p, s, c) => { if (!p || p[2] - CAM.z < 30) return; const q2 = PJ(p[0], -p[1], p[2]); ctx.fillStyle = c; ctx.fillRect(q2[0] - 3, q2[1] - 3, 6, 6); ctx.fillText(s, q2[0], q2[1] - 8); };
      (D.nichos || []).forEach((p, i) => mk_(p, 'n' + i, '#ff5')); (D.puntales || []).forEach((p, i) => mk_([p[0], 0, p[1]], 'p' + i, '#5ff')); (D.trepa || []).forEach((p, i) => mk_(p, 't' + i, '#f5f')); (D.bajos || []).forEach((p, i) => mk_(p, '', '#f80'));
      for (const k of ['mesa', 'llegan', 'rendija']) if (D[k]) mk_([D[k][0], 0, D[k][1]], k, '#5f5'); for (const k in D.suelo || {}) mk_([D.suelo[k][0], 0, D.suelo[k][1]], k, '#fff'); for (const k of ['clavo', 'cartel', 'lampara']) if (D[k]) mk_(D[k], k, '#f55');
      (D.rastro || []).forEach((p, i) => mk_([p[0], 0, p[1]], 'r' + i, '#8f8')); if (D.fila) for (let k = 0; k < 4; k++) { const f = D.fila(k); mk_([f.x, 0, f.z], 'f' + k, '#fa0'); } ctx.restore(); }); } });
}
/* =====================================================================
   LA CARGA: solo en el capítulo 5 (en los demás, este archivo no pinta nada: todo es perezoso)
   ===================================================================== */
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Quitando el polvo a las baldas (un poco)…', () => { if (!almEsCap5SK()) return; almEstPintaSK('gris'); almEstPintaSK('hielo'); almFrascoVacioSK(); }],
  ['Apilando cajas con runas…', () => { if (!almEsCap5SK()) return; almEstPintaSK('viejo'); almVaciasPintaSK(); almCajasPintaSK(); }],
  ['Encendiendo la nave…', () => { if (!almEsCap5SK()) return; almNavePintaSK(); }]);

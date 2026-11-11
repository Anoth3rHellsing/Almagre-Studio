/* =====================================================================
   ROSCÓN ROYALE · LAS COSAS DE LA PELÍCULA (sufijo RR) · todo en coordenadas del mundo (cm, altura y hacia arriba) salvo «pantalla»
   · el roscón de tres metros en su mesa (rosconPaintRR en la carga, rosconRR), las porciones (porcionRR, porcionManoRR), el haba
     (habaRR, habaPantRR) y la corona de papel (coronaPapelRR, coronaCabezaRR);
   · los bandos pegados (bandoRR) y el sello del decreto en pantalla (decretoPantRR); las cajoneras de Sinergia (cajoneraRR) y la
     cuadrícula que los becarios pintan en el adoquín (rejillaSueloRR);
   · la caja de fruta escarchada (cajaFrutaRR), los cojines (cojinesRR), el badajo (badajoRR), el dedal (dedalRR);
   · la foto de 1962 (fotoRR, pantalla), el reloj de las campanadas (relojHudRR, pantalla), el ¡TING! (tingRR) y el inserto de la
     corona de Severino (insertoCoronaRR, pantalla).
   Las pinturas de la carga viven en RRX. La utilería pequeña se dibuja en px de dispositivo con un núcleo `…PxRR(X, Y, u, o)`
   ((X, Y) = el centro de la base, u = px por centímetro), para que sirva igual en el mundo, en la mano de un sprite o en un inserto.
   ===================================================================== */
const RRX = {};
/* ---------- ayudas ---------- */
/* de un punto del mundo (altura y) a px de dispositivo: {X, Y, u} con u = px por cm; null si queda detrás de la cámara */
function cosaPxRR(x, y, z, k = 1) { if (z - CAM.z < 10) return null; const P = toPx(PJ(x, -(y || 0), z)); return { X: P[0], Y: P[1], u: PS(z) * U * k }; }
/* un arco de círculo horizontal (centro x, z; radio r; altura y) proyectado, de a0 a a1 */
function cosaArcoRR(x, z, r, y, a0, a1, n = 24) { const P = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); P.push(PJ(x + Math.cos(a) * r, -y, z + Math.sin(a) * r)); } return P; }
/* el lado de un cilindro vertical que ve la cámara: los dos ángulos de tangencia */
function cosaLadoRR(x, z, r) { const dx = CAM.x - x, dz = CAM.z - z, d = Math.hypot(dx, dz), a0 = Math.atan2(dz, dx), half = Math.acos(clamp(r / Math.max(d, 1))); return [a0 - half, a0 + half]; }
/* la banda de pared de un cilindro entre dos alturas y dos ángulos: deja el camino trazado y devuelve sus dos bordes */
function cosaBandaRR(x, z, r, yA, yB, a0, a1, n = 24) { const A = cosaArcoRR(x, z, r, yA, a0, a1, n), B = cosaArcoRR(x, z, r, yB, a0, a1, n); ctx.beginPath(); A.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let i = n; i >= 0; i--) ctx.lineTo(B[i][0], B[i][1]); ctx.closePath(); return [A, B]; }
/* lo que queda de un arco visible [v0, v1] cuando del círculo solo existe el tramo que empieza en s y mide L: hasta dos trozos */
function cosaTrozosRR(v0, v1, s, L) { const d = (((v0 - s) % TAU) + TAU) % TAU, Lv = v1 - v0, out = []; for (const off of [0, TAU]) { const a = Math.max(d, off), b = Math.min(d + Lv, off + L); if (b - a > .004) out.push([s + a - off, s + b - off]); } return out; }
const cosaTrazoRR = P => { ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); };
/* ---------- EL ROSCÓN DE TRES METROS ---------- */
/* la fruta escarchada de cada gajo (por orden: naranja, cereza roja, calabaza, cereza verde) */
const FRUTA_RR = [[240, 138, 34], [208, 30, 46], [244, 198, 84], [58, 172, 84]];
const ROS_RR = { R: 150, r: 55, h: 34, MR: 170, MH: 78, FR: 103, W: TAU / 24 };
/* un gajo de fruta visto desde arriba, en (0, 0), con su largo a lo ancho: tipo 0…3, a escala s (cm) */
function frutaPlantaRR(g, tipo, s = 1) { const c = FRUTA_RR[tipo]; g.save(); g.scale(s, s);
  g.fillStyle = 'rgba(70,34,10,.35)'; if (tipo === 1 || tipo === 3) { g.beginPath(); g.arc(1.2, 1.6, 9, 0, TAU); g.fill(); g.fillStyle = cssc(c); g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.fill(); g.fillStyle = cssc(shc(c, -.3)); g.beginPath(); g.arc(1.6, 2, 6.5, 0, TAU); g.fill(); g.fillStyle = cssc(c); g.beginPath(); g.arc(0, 0, 6.2, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-3, -3.4, 2.6, 1.5, -.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(40,10,10,.5)'; g.beginPath(); g.arc(.6, .4, 1.2, 0, TAU); g.fill(); }
  else if (tipo === 0) { g.beginPath(); g.arc(1, 1.6, 15, PI, TAU); g.closePath(); g.fill(); g.fillStyle = cssc(shc(c, -.22)); g.beginPath(); g.arc(0, 0, 15, PI, TAU); g.closePath(); g.fill(); g.fillStyle = cssc(shc(c, .12)); g.beginPath(); g.arc(0, -.6, 12.2, PI, TAU); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,236,190,.8)'; g.lineWidth = .9; for (let i = 1; i < 5; i++) { const a = PI + i / 5 * PI; g.beginPath(); g.moveTo(0, -.6); g.lineTo(Math.cos(a) * 12, -.6 + Math.sin(a) * 12); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(-5, -7, 3, 1.2, -.5, 0, TAU); g.fill(); }
  else { g.beginPath(); g.roundRect(-12, -3.4, 26, 10, 3.5); g.fill(); g.fillStyle = cssc(shc(c, -.16)); g.beginPath(); g.roundRect(-13, -5, 26, 10, 3.5); g.fill(); g.fillStyle = cssc(shc(c, .14)); g.beginPath(); g.roundRect(-11.5, -4, 23, 6.4, 2.6); g.fill(); g.fillStyle = 'rgba(255,255,255,.65)'; g.beginPath(); g.ellipse(-4, -2.4, 6, 1.1, 0, 0, TAU); g.fill(); }
  g.restore(); }
function rosconPaintRR() { if (RRX.roscon) return; const Q = ROS_RR, D = Q.R * 2;
  const pinta = duro => { const T = tex(D, D, 1.7), g = T.g, r = mulberry32(3011); g.translate(0, D); g.scale(1, -1); g.translate(Q.R, Q.R);   /* plano: x a la derecha, z hacia el fondo; el centro en (0, 0) */
    const anillo = () => { g.beginPath(); g.arc(0, 0, Q.R + 4, 0, TAU); g.arc(0, 0, Q.r - 4, 0, TAU, true); };
    /* la masa: tostada en los dos bordes, dorada en la cresta */
    const gr = g.createRadialGradient(0, 0, Q.r, 0, 0, Q.R); for (const [u, c] of [[0, [140, 76, 26]], [.1, [200, 126, 44]], [.36, [236, 176, 80]], [.56, [242, 190, 96]], [.84, [208, 134, 48]], [1, [146, 80, 28]]]) gr.addColorStop(u, cssc(c));
    g.fillStyle = gr; anillo(); g.fill('evenodd'); g.save(); anillo(); g.clip('evenodd');
    for (let i = 0; i < 2600; i++) { const a = r() * TAU, rr = lerp(Q.r, Q.R, r()); g.fillStyle = `rgba(${r() < .5 ? '255,226,150' : '120,64,20'},${.05 + r() * .09})`; g.fillRect(Math.cos(a) * rr, Math.sin(a) * rr, .6 + r() * 2, .6 + r() * 2); }
    /* los cortes del panadero (arrugas radiales suaves) y el brillo del huevo */
    for (let i = 0; i < 48; i++) { const a = i / 48 * TAU + r() * .08; g.strokeStyle = `rgba(120,62,18,${.1 + r() * .1})`; g.lineWidth = 1 + r() * 1.5; g.beginPath(); g.moveTo(Math.cos(a) * (Q.r + 6), Math.sin(a) * (Q.r + 6)); g.quadraticCurveTo(Math.cos(a + .05) * 100, Math.sin(a + .05) * 100, Math.cos(a + .02) * (Q.R - 5), Math.sin(a + .02) * (Q.R - 5)); g.stroke(); }
    if (!duro) for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + r() * .2; g.strokeStyle = `rgba(255,244,200,${.22 + r() * .2})`; g.lineWidth = 3 + r() * 5; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 84 + r() * 30, a, a + .1 + r() * .12); g.stroke(); }
    /* la almendra laminada */
    for (let i = 0; i < 70; i++) { const a = r() * TAU, rr = 66 + r() * 74; g.save(); g.translate(Math.cos(a) * rr, Math.sin(a) * rr); g.rotate(r() * TAU); g.fillStyle = 'rgba(96,52,16,.35)'; g.beginPath(); g.ellipse(.6, .8, 4.6, 2.3, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(248,232,196)'; g.beginPath(); g.ellipse(0, 0, 4.4, 2.1, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(176,120,60,.9)'; g.lineWidth = .7; g.beginPath(); g.ellipse(0, 0, 4.4, 2.1, 0, PI * .1, PI * .9); g.stroke(); g.restore(); }
    /* el azúcar perlado: un montón entre fruta y fruta */
    for (let j = 0; j < 24; j++) { const a0 = -PI / 2 + (j + .5) * Q.W; for (let i = 0; i < 26; i++) { const a = a0 + (r() - .5) * .13, rr = 78 + r() * 52 + (r() - .5) * 20, s = 1.3 + r() * 2; g.fillStyle = 'rgba(120,70,24,.3)'; g.beginPath(); g.arc(Math.cos(a) * rr + .6, Math.sin(a) * rr - .7, s, 0, TAU); g.fill(); g.fillStyle = duro ? 'rgb(236,232,222)' : 'rgb(255,255,252)'; g.beginPath(); g.arc(Math.cos(a) * rr, Math.sin(a) * rr, s, 0, TAU); g.fill(); } }
    /* la fruta escarchada: un gajo por porción (el gajo j mira al ángulo −90° + j·15°: el 0 es el de delante) */
    for (let j = 0; j < 24; j++) { const a = -PI / 2 + j * Q.W; g.save(); g.translate(Math.cos(a) * Q.FR, Math.sin(a) * Q.FR); g.rotate(a + PI / 2); g.scale(1, -1); frutaPlantaRR(g, ((j % 4) + 4) % 4); g.restore(); }
    if (duro) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(150,128,104,.34)'; g.fillRect(-Q.R, -Q.R, D, D); g.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 16; i++) { let a = r() * TAU, rr = Q.r + 4; g.strokeStyle = 'rgba(70,38,14,.7)'; g.lineWidth = 1 + r() * 1.2; g.beginPath(); g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); while (rr < Q.R - 4) { rr += 8 + r() * 14; a += (r() - .5) * .09; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); if (r() < .12) break; } g.stroke(); } }
    g.restore(); return T; };
  RRX.roscon = pinta(false); RRX.rosconDuro = pinta(true);
  /* el mantel visto desde arriba: lino blanco con dos cenefas doradas y las migas de donde estuvo el roscón */
  { const MR = Q.MR, T = tex(MR * 2, MR * 2, 1.2), g = T.g, r = mulberry32(3012); g.translate(MR, MR); g.fillStyle = 'rgb(246,244,238)'; g.fillRect(-MR, -MR, MR * 2, MR * 2); g.save();
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '170,170,186'},${.06 + r() * .08})`; g.fillRect((r() - .5) * 2 * MR, (r() - .5) * 2 * MR, 1 + r() * 14, .6); }
    const sh = g.createRadialGradient(0, 0, Q.r - 20, 0, 0, Q.R + 14); sh.addColorStop(0, 'rgba(80,60,40,0)'); sh.addColorStop(.2, 'rgba(80,60,40,.2)'); sh.addColorStop(.86, 'rgba(80,60,40,.2)'); sh.addColorStop(1, 'rgba(80,60,40,0)'); g.fillStyle = sh; g.fillRect(-MR, -MR, MR * 2, MR * 2);
    for (let i = 0; i < 240; i++) { const a = r() * TAU, rr = lerp(Q.r, Q.R, r()); g.fillStyle = r() < .2 ? 'rgba(255,255,255,.9)' : `rgba(${190 + r() * 40 | 0},${130 + r() * 30 | 0},60,.8)`; g.fillRect(Math.cos(a) * rr, Math.sin(a) * rr, 1 + r() * 2.4, 1 + r() * 2); }
    g.strokeStyle = 'rgb(214,170,70)'; g.lineWidth = 2.2; g.beginPath(); g.arc(0, 0, MR - 5, 0, TAU); g.stroke(); g.lineWidth = 1; g.beginPath(); g.arc(0, 0, MR - 10, 0, TAU); g.stroke(); g.restore(); RRX.mantel = T; }
}
LOAD_MO.push(['Horneando el roscón…', () => rosconPaintRR()]);
/* qué gajos faltan con n porciones cortadas (el 0 es el de delante; luego uno a la derecha, uno a la izquierda…): devuelve [izq, der]
   (cuántos faltan a cada lado del de delante) y el hueco en ángulos [g0, g1] */
function rosconHuecoRR(n) { const L = Math.floor((n - 1) / 2), R = Math.ceil((n - 1) / 2), w = ROS_RR.W; return { L, R, g0: -PI / 2 - (L + .5) * w, g1: -PI / 2 + (R + .5) * w }; }
/* el roscón en su mesa redonda, con el centro en (x, z). o.cortes 0…1 (porciones que faltan, de 1/24 en 1/24, empezando por delante), o.duro 0…1
   (el de ayer: mate y agrietado), o.sinMesa (solo el roscón, apoyado en o.y: 0 por defecto), o.k (escala), o.y (altura de la base del roscón).
   Devuelve { top }: la altura de la cara de arriba. Lo que va ENCIMA de la mesa o del roscón se registra con put_(z − 171·k, …) o menos. */
function rosconRR(t, put_, x, z, o = {}) { const Q = ROS_RR, k = o.k ?? 1, sinMesa = !!o.sinMesa, MR = Q.MR * k, y0 = o.y ?? (sinMesa ? 0 : Q.MH * k), R = Q.R * k, ri = Q.r * k, top = y0 + Q.h * k;
  const n = Math.round(clamp(o.cortes ?? 0) * 24), duro = clamp(o.duro ?? 0);
  put_(z - (sinMesa ? R : MR), () => { if (z - MR - CAM.z < 20) return; if (!RRX.roscon) rosconPaintRR(); const s = PS(z), [v0, v1] = cosaLadoRR(x, z, sinMesa ? R : MR);
    if (!sinMesa) {
      /* la sombra en el adoquín, el mantel hasta el suelo con sus pliegues y su bordado, y el tablero */
      { const c = PJ(x, 0, z + 20); ctx.fillStyle = 'rgba(40,30,40,.28)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], (MR + 26) * s, (MR + 26) * s * .2, 0, 0, TAU); ctx.fill(); }
      const [A, B] = cosaBandaRR(x, z, MR, y0, 0, v0, v1, 28), xl = Math.min(A[0][0], A[28][0]), xr = Math.max(A[0][0], A[28][0]), gr = ctx.createLinearGradient(xl, 0, xr, 0);
      for (const [u, c] of [[0, [176, 176, 194]], [.16, [226, 226, 232]], [.4, [250, 248, 242]], [.7, [234, 232, 230]], [1, [168, 168, 188]]]) gr.addColorStop(u, cssc(c)); ctx.fillStyle = gr; ctx.fill();
      ctx.save(); ctx.clip(); ctx.lineCap = 'round';
      for (let i = 0; i < 26; i++) { const a = -PI + (i + hsh(i, 3) * .7) / 26 * PI, p = PJ(x + Math.cos(a) * MR, -y0, z + Math.sin(a) * MR), q = PJ(x + Math.cos(a) * (MR + (hsh(i, 5) - .5) * 5), 0, z + Math.sin(a) * MR); ctx.strokeStyle = i % 2 ? 'rgba(110,110,140,.2)' : 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(.6, (2 + hsh(i, 4) * 5) * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] + 6 * s); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      for (const [yy, w, col] of [[9, 3.4, 'rgb(214,170,70)'], [15, 1.2, 'rgb(196,150,56)'], [3, 1, 'rgba(170,170,186,.8)']]) { cosaTrazoRR(cosaArcoRR(x, z, MR, yy * k, v0, v1, 28)); ctx.strokeStyle = col; ctx.lineWidth = Math.max(.6, w * k * s); ctx.stroke(); }
      ctx.fillStyle = 'rgb(226,184,84)'; for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; if ((((a - v0) % TAU) + TAU) % TAU > v1 - v0) continue; const p = PJ(x + Math.cos(a) * MR, -22 * k, z + Math.sin(a) * MR), d = 2.6 * k * s; ctx.beginPath(); ctx.moveTo(p[0], p[1] - d); ctx.lineTo(p[0] + d * .7, p[1]); ctx.lineTo(p[0], p[1] + d); ctx.lineTo(p[0] - d * .7, p[1]); ctx.closePath(); ctx.fill(); }
      ctx.restore(); cosaTrazoRR(A); ctx.strokeStyle = 'rgba(120,120,150,.45)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.stroke();
      ctx.save(); cosaTrazoRR(cosaArcoRR(x, z, MR, y0, 0, TAU, 56)); ctx.clip(); hplane(RRX.mantel, x - MR, x + MR, z - MR, z + MR, -y0); ctx.restore();
    }
    if (n >= 24) return;
    const G = n > 0 ? rosconHuecoRR(n) : null, s0 = G ? G.g1 : 0, Lr = G ? TAU - n * Q.W : TAU, mate = c => mixc(c, [150, 126, 100], duro * .4);
    const yT = PJ(x, -top, z)[1], yB = PJ(x, -y0, z)[1];
    /* la pared de dentro del agujero (la de enfrente) */
    { const ac = Math.atan2(CAM.z - z, CAM.x - x) + PI; for (const [b0, b1] of cosaTrozosRR(ac - 1.45, ac + 1.45, s0, Lr)) { cosaBandaRR(x, z, ri, top, y0, b0, b1, 16); const gr = ctx.createLinearGradient(0, yT, 0, yB); gr.addColorStop(0, cssc(mate([170, 100, 36]))); gr.addColorStop(1, cssc(mate([112, 62, 22]))); ctx.fillStyle = gr; ctx.fill(); } }
    /* las dos caras del corte: la miga amarilla con su corteza */
    if (G) for (const [a, nx, nz] of [[G.g1, Math.sin(G.g1), -Math.cos(G.g1)], [G.g0, -Math.sin(G.g0), Math.cos(G.g0)]]) { const cx = x + Math.cos(a) * (R + ri) / 2, cz = z + Math.sin(a) * (R + ri) / 2; if (nx * (CAM.x - cx) + nz * (CAM.z - cz) <= 0) continue;
      const P = (rr, yy) => PJ(x + Math.cos(a) * rr, -yy, z + Math.sin(a) * rr), q = [P(ri, y0), P(R, y0), P(R, top - 3 * k), P((R + ri) / 2, top), P(ri, top - 3 * k)];
      cosaTrazoRR(q); ctx.closePath(); ctx.fillStyle = cssc(mate(duro > .5 ? [232, 204, 150] : [250, 226, 164])); ctx.fill(); ctx.save(); ctx.clip();
      for (let i = 0; i < 14; i++) { const p = P(lerp(ri + 8 * k, R - 8 * k, hsh(i, 21)), lerp(y0 + 4 * k, top - 6 * k, hsh(i, 22))); ctx.fillStyle = i % 5 === 0 ? cssc(FRUTA_RR[i % 4], .9) : 'rgba(196,150,84,.55)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], (1.5 + hsh(i, 23) * 2.4) * k * s, (1 + hsh(i, 24) * 1.4) * k * s, 0, 0, TAU); ctx.fill(); }
      ctx.restore(); cosaTrazoRR(q); ctx.closePath(); ctx.strokeStyle = cssc(mate([176, 104, 38])); ctx.lineWidth = Math.max(1, 3.4 * k * s); ctx.lineJoin = 'round'; ctx.stroke(); }
    /* la pared de fuera: tostada abajo, dorada y brillante en el hombro */
    { const [w0, w1] = cosaLadoRR(x, z, R); for (const [b0, b1] of cosaTrozosRR(w0, w1, s0, Lr)) { const [A] = cosaBandaRR(x, z, R, top - 2 * k, y0, b0, b1, 28), gr = ctx.createLinearGradient(0, yT, 0, yB);
        for (const [u, c] of [[0, [244, 196, 100]], [.22, [228, 160, 62]], [.62, [196, 120, 42]], [1, [140, 76, 26]]]) gr.addColorStop(u, cssc(mate(c))); ctx.fillStyle = gr; ctx.fill();
        if (duro < .6) { cosaTrazoRR(cosaArcoRR(x, z, R, top - 8 * k, b0, b1, 28)); ctx.strokeStyle = `rgba(255,236,170,${.4 * (1 - duro)})`; ctx.lineWidth = Math.max(.6, 3 * k * s); ctx.stroke(); }
        cosaTrazoRR(cosaArcoRR(x, z, R, y0 + .6 * k, b0, b1, 28)); ctx.strokeStyle = 'rgba(70,36,12,.5)'; ctx.lineWidth = Math.max(.6, 1.6 * k * s); ctx.stroke(); } }
    /* la cara de arriba (pintada en la carga), recortada al trozo que queda */
    ctx.save(); { const O = cosaArcoRR(x, z, R, top, 0, TAU, 56), I = cosaArcoRR(x, z, ri, top, 0, TAU, 32); ctx.beginPath(); O.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); I.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip('evenodd'); }
    if (G) { const c = PJ(x, -top, z); ctx.beginPath(); ctx.moveTo(c[0], c[1]); for (const p of cosaArcoRR(x, z, R * 1.08, top, G.g1, G.g0 + TAU, 40)) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.clip(); }
    hplane(RRX.roscon, x - R, x + R, z - R, z + R, -top); if (duro > .02) hplane(RRX.rosconDuro, x - R, x + R, z - R, z + R, -top, { a: duro }); ctx.restore();
    /* el relieve: la fruta escarchada y el azúcar perlado asoman por encima del borde (de la más lejana a la más cercana) */
    const J = []; for (let j = -11; j <= 12; j++) { if (G && j >= -G.L && j <= G.R) continue; J.push(j); } J.sort((a, b) => Math.cos(b * Q.W) - Math.cos(a * Q.W) || a - b);
    for (const j of J.reverse()) { const a = -PI / 2 + j * Q.W, xx = x + Math.cos(a) * Q.FR * k, zz = z + Math.sin(a) * Q.FR * k, su = PS(zz) * k, tipo = ((j % 4) + 4) % 4, c = mate(FRUTA_RR[tipo]), p = PJ(xx, -(top + 2.5 * k), zz);
      for (let i = 0; i < 5; i++) { const aa = a + Q.W * (.3 + hsh(j + 30, i) * .4), rr = (84 + hsh(j + 40, i) * 46) * k, q = PJ(x + Math.cos(aa) * rr, -(top + 1 * k), z + Math.sin(aa) * rr); ctx.fillStyle = duro > .5 ? 'rgb(232,228,218)' : 'rgb(255,255,252)'; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(.5, (1.4 + hsh(j, i + 50) * 1.6) * su), 0, TAU); ctx.fill(); }
      if (tipo === 1 || tipo === 3) { const rr = 8.6 * su; ctx.fillStyle = cssc(shc(c, -.3)); ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.arc(p[0] - rr * .12, p[1] - rr * .14, rr * .82, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.85 - duro * .5})`; ctx.beginPath(); ctx.ellipse(p[0] - rr * .34, p[1] - rr * .4, rr * .3, rr * .17, -.6, 0, TAU); ctx.fill(); }
      else { const rx = (tipo === 0 ? 14 : 12.5) * su * (.55 + .45 * Math.abs(Math.sin(a))), ry = (tipo === 0 ? 6 : 4.6) * su; ctx.fillStyle = cssc(shc(c, -.24)); ctx.beginPath(); ctx.ellipse(p[0], p[1] + ry * .2, rx, ry, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(c, .1)); ctx.beginPath(); ctx.ellipse(p[0], p[1] - ry * .15, rx * .86, ry * .72, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.6 - duro * .4})`; ctx.beginPath(); ctx.ellipse(p[0] - rx * .3, p[1] - ry * .4, rx * .3, ry * .16, 0, 0, TAU); ctx.fill(); } }
  });
  return { top }; }
/* ---------- LA PORCIÓN ---------- */
/* una porción en px de dispositivo: (X, Y) el centro de la base, u px por cm. o.plato, o.mordida 0…1 (por la derecha), o.rot, o.fruta 0…3, o.duro, o.a */
function porcionPxRR(X, Y, u, o = {}) { const m = clamp(o.mordida ?? 0), L = 15 * u, h = 12 * u, xr = L - 24 * u * m, tipo = (((o.fruta ?? 1) % 4) + 4) % 4, sk = 5 * u, up = 6.5 * u, mate = c => o.duro ? mixc(c, [150, 126, 100], .4 * o.duro) : c;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(X, Y); ctx.lineJoin = 'round';
  if (o.plato) { ctx.fillStyle = 'rgba(40,30,40,.25)'; ctx.beginPath(); ctx.ellipse(0, 1.4 * u, 23 * u, 5.4 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(226,222,212)'; ctx.beginPath(); ctx.ellipse(0, 0, 22 * u, 5.4 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,248,240)'; ctx.beginPath(); ctx.ellipse(0, -1 * u, 21 * u, 4.8 * u, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(170,166,158,.8)'; ctx.lineWidth = Math.max(.6, .5 * u); ctx.beginPath(); ctx.ellipse(0, -.8 * u, 15 * u, 3.2 * u, 0, 0, TAU); ctx.stroke(); ctx.translate(0, -1.6 * u); }
  if (o.rot) { ctx.translate(0, -h / 2); ctx.rotate(o.rot); ctx.translate(0, h / 2); }
  if (xr > -L + 2 * u) {
    /* la cara de arriba (la corteza brillante, vista un poco desde arriba) */
    ctx.beginPath(); ctx.moveTo(-L, -h); ctx.lineTo(xr, -h); ctx.lineTo(xr + sk, -h - up); ctx.lineTo(-L + sk, -h - up); ctx.closePath(); ctx.fillStyle = cssc(mate([236, 176, 80])); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,240,190,.5)'; ctx.fillRect(-L, -h - up * .62, 2 * L + sk, up * .22); ctx.fillStyle = 'rgb(255,255,252)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-L + sk + hsh(i, 61) * (2 * L - sk), -h - up * (.15 + hsh(i, 62) * .7), Math.max(.5, (.7 + hsh(i, 63) * .7) * u), 0, TAU); ctx.fill(); } ctx.restore();
    /* la cara del corte: miga amarilla con sus ojos, la corteza arriba, abajo y en la punta de fuera; el mordisco, por la derecha */
    const cara = () => { ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(xr, 0); if (m > .02) { ctx.quadraticCurveTo(xr - 3.4 * u, -h * .25, xr - .4 * u, -h * .5); ctx.quadraticCurveTo(xr - 3.4 * u, -h * .75, xr, -h); } else ctx.lineTo(xr, -h); ctx.lineTo(-L, -h); ctx.closePath(); };
    cara(); ctx.fillStyle = cssc(mate([250, 226, 164])); ctx.fill(); ctx.save(); ctx.clip();
    for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 4 === 0 ? cssc(FRUTA_RR[(tipo + i) % 4], .85) : 'rgba(200,154,86,.55)'; ctx.beginPath(); ctx.ellipse(-L + (.08 + hsh(i, 64) * .86) * 2 * L, -h * (.2 + hsh(i, 65) * .55), (.5 + hsh(i, 66) * .9) * u, (.35 + hsh(i, 67) * .5) * u, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = cssc(mate([206, 134, 48])); ctx.fillRect(-L, -h, 2 * L, 2 * u); ctx.fillStyle = cssc(mate([176, 104, 38])); ctx.fillRect(-L, -1.3 * u, 2 * L, 1.3 * u); ctx.fillRect(-L, -h, 2.4 * u, h); if (m <= .02) ctx.fillRect(xr - 2 * u, -h, 2 * u, h); ctx.restore();
    cara(); ctx.strokeStyle = 'rgba(96,50,16,.7)'; ctx.lineWidth = Math.max(.6, .5 * u); ctx.stroke();
    /* la fruta encima */
    if (xr > -L + 12 * u) { const fx = Math.min(-L + 13 * u, xr - 6 * u) + sk * .5, fy = -h - up * .5, c = mate(FRUTA_RR[tipo]);
      if (tipo === 1 || tipo === 3) { const rr = 3.6 * u; ctx.fillStyle = cssc(shc(c, -.3)); ctx.beginPath(); ctx.arc(fx, fy - rr * .2, rr, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.arc(fx - rr * .12, fy - rr * .34, rr * .8, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(fx - rr * .36, fy - rr * .6, rr * .3, rr * .17, -.6, 0, TAU); ctx.fill(); }
      else { const rx = 6.4 * u, ry = 2.6 * u; ctx.fillStyle = cssc(shc(c, -.24)); ctx.beginPath(); ctx.ellipse(fx, fy, rx, ry, -.08, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(c, .1)); ctx.beginPath(); ctx.ellipse(fx, fy - ry * .25, rx * .86, ry * .7, -.08, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(fx - rx * .3, fy - ry * .5, rx * .3, ry * .16, -.08, 0, TAU); ctx.fill(); } }
    if (m > .02) { ctx.fillStyle = cssc(mate([236, 200, 130])); for (let i = 0; i < 5; i++) ctx.fillRect(xr + (1 + hsh(i, 68) * 6) * u, -(hsh(i, 69) * 1.5) * u - .8 * u, Math.max(1, .8 * u), Math.max(1, .7 * u)); } }
  ctx.restore(); T0(); }
/* una porción de roscón (gajo de 30 × 22 × 12 cm × k) con la base centrada en (x, y altura, z) */
function porcionRR(x, y, z, k = 1, o = {}) { const P = cosaPxRR(x, y, z, k); if (P) porcionPxRR(P.X, P.Y, P.u, o); }
/* la porción en la mano de un sprite (en el lado al que mira; o.alto: a qué altura del cuerpo, .62; o.k tamaño). Devuelve [x, y] px de su centro */
function porcionManoRR(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.flip ? -1 : 1, u = c / ELENCO[id].cell * (o.kp ?? .6), hx = C.x + side * (C.w * c * .5 + 9 * u), hy = C.y + C.h * c * (o.alto ?? .62) + 6 * u; porcionPxRR(hx, hy, u, { fruta: o.fruta, mordida: o.mordida, plato: o.plato, rot: o.rot, duro: o.duro, a: o.a }); return [hx, hy - 6 * u]; }
/* ---------- EL HABA ---------- */
function habaPxRR(X, Y, r, rot = 0, a = 1, brillo = 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(X, Y); ctx.rotate(rot); r = Math.max(1.2, r);
  const rinon = () => { ctx.beginPath(); ctx.moveTo(-r, 0); ctx.bezierCurveTo(-r * 1.02, -r * .98, r * 1.02, -r * .98, r, 0); ctx.bezierCurveTo(r, r * .6, r * .36, r * .5, 0, r * .24); ctx.bezierCurveTo(-r * .36, r * .5, -r, r * .6, -r, 0); ctx.closePath(); };
  ctx.fillStyle = 'rgba(40,24,14,.3)'; ctx.beginPath(); ctx.ellipse(r * .06, r * .5, r * .95, r * .16, 0, 0, TAU); ctx.fill();
  rinon(); ctx.fillStyle = 'rgb(214,180,128)'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(150,104,60,.5)'; ctx.beginPath(); ctx.ellipse(r * .1, r * .42, r * 1.1, r * .4, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,240,206,.7)'; ctx.beginPath(); ctx.ellipse(-r * .36, -r * .42, r * .42, r * .16, -.3, 0, TAU); ctx.fill(); ctx.restore();
  rinon(); ctx.strokeStyle = 'rgb(122,84,48)'; ctx.lineWidth = Math.max(.7, r * .09); ctx.stroke(); ctx.fillStyle = 'rgb(84,54,34)'; ctx.beginPath(); ctx.ellipse(0, r * .2, r * .2, r * .07, 0, 0, TAU); ctx.fill();
  if (brillo > .02) { const d = r * (.5 + .5 * brillo); ctx.strokeStyle = `rgba(255,252,220,${brillo})`; ctx.lineWidth = Math.max(1, r * .1); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(r * .5 - d, -r * .6); ctx.lineTo(r * .5 + d, -r * .6); ctx.moveTo(r * .5, -r * .6 - d); ctx.lineTo(r * .5, -r * .6 + d); ctx.stroke(); }
  ctx.restore(); T0(); }
/* el haba (seca, marrón claro, 3 cm × k) apoyada en (x, y altura, z); o.rot, o.brillo 0…1 (un destello), o.a */
function habaRR(x, y, z, k = 1, o = {}) { const P = cosaPxRR(x, y, z, k); if (P) habaPxRR(P.X, P.Y - .9 * P.u, 1.5 * P.u, o.rot ?? 0, o.a ?? 1, o.brillo ?? 0); }
/* (pantalla) el haba en grande: centro (cx, cy) en px, r = medio largo en px */
function habaPantRR(cx, cy, r, rot = 0, a = 1) { habaPxRR(cx, cy, r, rot, a, 0); }
/* ---------- LA CORONA DE PAPEL ---------- */
/* en px: (X, Y) el centro de la base, w el diámetro. o.rot, o.caida 0…1 (volcada de lado), o.a */
function coronaPapelPxRR(X, Y, w, o = {}) { const hb = .24 * w, hp = .52 * w, cv = .07 * w, cd = clamp(o.caida ?? 0); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(X, Y - cd * w * .34); ctx.rotate((o.rot ?? 0) + cd * 1.42); ctx.lineJoin = 'round';
  const yb = x => -cv * (2 * x / w) ** 2, zig = (dy, sc) => { ctx.beginPath(); ctx.moveTo(-w / 2 * sc, yb(-w / 2) + dy); for (let i = 0; i <= 20; i++) { const x = lerp(-w / 2, w / 2, i / 20) * sc; ctx.lineTo(x, yb(x / sc) + dy); } for (let i = 10; i >= 0; i--) { const x = lerp(-w / 2, w / 2, i / 10) * sc; ctx.lineTo(x, yb(x / sc) + dy - (i % 2 ? hp : hb)); } ctx.closePath(); };
  /* la parte de atrás del aro (por dentro, más oscura) */
  zig(-cv * 1.6, .9); ctx.fillStyle = 'rgb(186,136,46)'; ctx.fill(); ctx.strokeStyle = 'rgb(130,90,26)'; ctx.lineWidth = Math.max(.7, w * .018); ctx.stroke();
  /* la de delante: cartulina dorada con su brillo, las tres joyas de papel y el borde */
  zig(0, 1); ctx.fillStyle = 'rgb(246,206,84)'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,244,180,.65)'; ctx.beginPath(); ctx.moveTo(-w * .5, -hp); ctx.lineTo(-w * .2, -hp); ctx.lineTo(-w * .34, 0); ctx.lineTo(-w * .5, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(160,110,30,.4)'; ctx.fillRect(w * .3, -hp, w * .2, hp + cv); ctx.fillStyle = 'rgba(200,150,50,.6)'; ctx.fillRect(-w / 2, -hb * .16 - cv, w, hb * .1); ctx.restore();
  zig(0, 1); ctx.strokeStyle = 'rgb(150,104,30)'; ctx.lineWidth = Math.max(.7, w * .022); ctx.stroke();
  for (const [x, col, rombo] of [[-.3, 'rgb(214,50,60)', 1], [0, 'rgb(60,170,96)', 0], [.3, 'rgb(70,130,220)', 1]]) { const jx = x * w, jy = yb(jx) - hb * .5, jr = w * .055; ctx.fillStyle = col; ctx.beginPath(); if (rombo) { ctx.moveTo(jx, jy - jr * 1.2); ctx.lineTo(jx + jr, jy); ctx.lineTo(jx, jy + jr * 1.2); ctx.lineTo(jx - jr, jy); ctx.closePath(); } else ctx.arc(jx, jy, jr, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(jx - jr * .4, jy - jr * .5, Math.max(1, jr * .4), Math.max(1, jr * .4)); }
  ctx.restore(); T0(); }
/* la corona de papel dorado del roscón (18 cm de diámetro × k), con la base centrada en (x, y altura, z). o.rot, o.caida 0…1, o.a */
function coronaPapelRR(x, y, z, k = 1, o = {}) { const P = cosaPxRR(x, y, z, k); if (P) coronaPapelPxRR(P.X, P.Y, 18 * P.u, o); }
/* puesta en la cabeza de un sprite (o.ladeada; o.k tamaño; o.dy la baja en celdas). Con sombrero (Pipa, Tito): pásale el cuadro con noHat */
function coronaCabezaRR(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = clamp(18 * c / ELENCO[id].cell, C.w * c * .5, C.w * c * .82) * (o.kc ?? 1), lad = o.ladeada ? (o.ladeada === true ? 1 : o.ladeada) : 0;
  coronaPapelPxRR(C.x + lad * w * .16 * (o.flip ? -1 : 1), C.y + (o.dy ?? 2.2) * c + lad * w * .04, w, { rot: lad * .3 * (o.flip ? -1 : 1), a: o.a }); }
/* ---------- LOS BANDOS Y LOS DECRETOS ---------- */
const ROMANOS_RR = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
/* un bando pegado en una superficie que mira a cámara: papel crema de 40 × 56 cm × k. (x, y, z) es EL CENTRO DE SU BORDE DE ARRIBA (por donde está pegado;
   y = altura). o.cab ('BANDO' | 'DECRETO'), o.n (1…5 → número romano grande; 0 → «1887»), o.despega 0…1 (se suelta de una esquina, cae planeando y
   queda en el suelo), o.a */
function bandoRR(x, y, z, k = 1, o = {}) { if (z - CAM.z < 20) return; const s = PS(z) * k, w = 40 * s, h = 56 * s, d = clamp(o.despega ?? 0), cab = o.cab ?? 'BANDO', n = o.n ?? 0, sd = hsh(x * .37, z * .11 + y);
  const u1 = clamp(d / .35), u2 = clamp((d - .35) / .65), yy = lerp(y, 7 * k, u2 * u2), p = PJ(x + Math.sin(u2 * 8 + sd * 6) * 26 * k * (1 - u2) * Math.min(1, u2 * 4), -yy, z - u2 * 6), plano = sm((u2 - .82) / .18);
  ctx.save(); ctx.globalAlpha = o.a ?? 1; ctx.translate(p[0], p[1]); ctx.translate(-w / 2, 0); ctx.rotate((sd - .5) * .07 + sm(u1) * .42 * (1 - plano) + Math.sin(u2 * 9) * .3 * (1 - u2)); ctx.translate(w / 2, 0); ctx.scale(1, lerp(1, .16, plano));
  const c = 7 * s, hoja = () => { ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.lineTo(w / 2, h - c); ctx.lineTo(w / 2 - c, h); ctx.lineTo(-w / 2, h); ctx.closePath(); };
  if (d < .02) { ctx.fillStyle = 'rgba(30,24,30,.28)'; ctx.fillRect(-w / 2 + 1.4 * s, 1.8 * s, w, h); }
  hoja(); ctx.fillStyle = 'rgb(244,236,212)'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(190,170,130,.22)'; ctx.fillRect(-w / 2, h * .62, w, h * .38); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-w / 2, 0, w * .3, h); ctx.restore();
  ctx.fillStyle = 'rgb(206,194,160)'; ctx.beginPath(); ctx.moveTo(w / 2, h - c); ctx.lineTo(w / 2 - c, h); ctx.lineTo(w / 2 - c, h - c); ctx.closePath(); ctx.fill();
  hoja(); ctx.strokeStyle = 'rgba(120,100,70,.6)'; ctx.lineWidth = Math.max(.5, .5 * s); ctx.stroke();
  /* la cabecera entre dos filetes, el número grande en rojo, tres renglones de garabato, la firma y el sello de DOY FE */
  const tinta = 'rgb(52,42,40)', rojo = 'rgb(168,32,38)', fino = 6.4 * s * U < 4;
  ctx.fillStyle = tinta; ctx.fillRect(-w * .4, 3.6 * s, w * .8, .5 * s); ctx.fillRect(-w * .4, 12.2 * s, w * .8, .5 * s); ctx.fillRect(-w * .4, 13.4 * s, w * .8, .25 * s);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (fino) { ctx.fillRect(-w * .3, 6.4 * s, w * .6, 3.4 * s); ctx.fillStyle = rojo; ctx.fillRect(-w * .1, 17 * s, w * .2, 9 * s); }
  else { ctx.font = `700 ${6.4 * s}px "Cinzel", serif`; ctx.fillText(cab, 0, 8.4 * s); ctx.fillStyle = rojo; if (n > 0) { ctx.font = `700 ${12.5 * s}px "Cinzel", serif`; ctx.fillText(ROMANOS_RR[n] || String(n), 0, 22.4 * s); } else { ctx.font = `700 ${7 * s}px "Cinzel", serif`; ctx.fillText('1887', 0, 21.6 * s); } }
  ctx.strokeStyle = 'rgba(70,60,56,.85)'; ctx.lineWidth = Math.max(.5, .7 * s); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const y0 = (31 + i * 5.2) * s, x1 = w * (i === 2 ? .12 : .38); ctx.beginPath(); for (let q = 0; q <= 16; q++) { const xx = lerp(-w * .38, x1, q / 16), yq = y0 + Math.sin(q * 2.1 + i * 1.7 + sd * 9) * .8 * s; q ? ctx.lineTo(xx, yq) : ctx.moveTo(xx, yq); } ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-w * .36, 50 * s); ctx.bezierCurveTo(-w * .26, 45 * s, -w * .2, 54 * s, -w * .1, 48.5 * s); ctx.bezierCurveTo(-w * .06, 46.5 * s, -w * .02, 51 * s, w * .04, 49.6 * s); ctx.stroke();
  { const sx = w * .22, sy = 46.4 * s, r = 5.6 * s; ctx.save(); ctx.translate(sx, sy); ctx.rotate(-.24); ctx.strokeStyle = 'rgba(190,34,40,.85)'; ctx.lineWidth = Math.max(.6, .9 * s); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.lineWidth = Math.max(.4, .4 * s); ctx.beginPath(); ctx.arc(0, 0, r * .78, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(190,34,40,.9)'; if (2.6 * s * U >= 3.4) { ctx.font = `700 ${2.6 * s}px "Space Mono", monospace`; ctx.fillText('DOY FE', 0, .2 * s); } else ctx.fillRect(-r * .5, -r * .16, r, r * .32); ctx.restore(); }
  /* la cinta que lo sujeta (se queda en la pared cuando se despega) */
  if (d < .3) { ctx.fillStyle = 'rgba(250,244,214,.75)'; for (const sg of [-1, 1]) { ctx.save(); ctx.translate(sg * w * .4, .8 * s); ctx.rotate(sg * .5); ctx.fillRect(-4 * s, -1.6 * s, 8 * s, 3.2 * s); ctx.restore(); } }
  ctx.restore(); }
/* (pantalla) el sello del decreto: 1,6 s desde t0. Una tarjeta crema que cae de golpe (1,4 → 1, un poco girada) con «DECRETO» + el ordinal en rojo de tampón,
   debajo txt en negro (una línea corta) y el sello de la corona; se va en 0,25 s. */
const ORDINAL_RR = ['', 'PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO', 'QUINTO'];
function decretoPantRR(t, t0, n, txt) { const a = t - t0; if (a < 0 || a > 1.6) return; const k = insK(), ent = clamp(a / .13), sal = clamp((1.6 - a) / .25), b = a - .13, sc = lerp(1.4, 1, ent * ent) * (b > 0 ? 1 + .05 * Math.exp(-b * 10) * Math.cos(b * 38) : 1);
  const cab = 'DECRETO ' + (ORDINAL_RR[n] || ROMANOS_RR[n] || ''), fs1 = 84 * k, fs2 = 46 * k; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = `${fs1}px "Bebas Neue", sans-serif`; const w1 = ctx.measureText(cab).width; ctx.font = `700 ${fs2}px "Playfair Display", serif`; const w2 = txt ? ctx.measureText(txt).width : 0;
  const sr = 62 * k, w = Math.min(W * .92, Math.max(w1 + sr * 2.5, w2) + 90 * k), h = (txt ? 212 : 150) * k, x0 = -w / 2, y0 = -h / 2;
  ctx.globalAlpha = Math.min(1, ent * 1.5) * sal; ctx.translate(W / 2, H * .37 + (1 - sal) * 14 * k); ctx.rotate((n % 2 ? -1 : 1) * .035); ctx.scale(sc, sc);
  /* el golpe: un halo de polvo que se abre al caer */
  if (b > 0 && b < .35) { const u = b / .35; ctx.strokeStyle = `rgba(255,244,214,${.55 * (1 - u)})`; ctx.lineWidth = 6 * k * (1 - u); for (let i = 0; i < 14; i++) { const an = i / 14 * TAU + n, r0 = (w * .52 + u * 70 * k), r1 = r0 + (30 + hsh(i, n) * 40) * k * (1 - u * .5); ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0 * (h / w + .25)); ctx.lineTo(Math.cos(an) * r1, Math.sin(an) * r1 * (h / w + .25)); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(x0 + 10 * k, y0 + 13 * k, w, h); ctx.fillStyle = 'rgb(246,238,214)'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = 'rgba(206,190,150,.35)'; ctx.fillRect(x0, y0 + h * .7, w, h * .3);
  const rojo = 'rgb(186,30,38)'; ctx.strokeStyle = rojo; ctx.lineWidth = 5 * k; ctx.strokeRect(x0 + 12 * k, y0 + 12 * k, w - 24 * k, h - 24 * k); ctx.lineWidth = 1.6 * k; ctx.strokeRect(x0 + 21 * k, y0 + 21 * k, w - 42 * k, h - 42 * k);
  /* el sello de la corona (a la izquierda) y el rótulo en rojo de tampón */
  const cxS = x0 + 40 * k + sr, cyS = y0 + (txt ? 78 : 75) * k, tx = cxS + sr + 24 * k;
  ctx.save(); ctx.translate(cxS, cyS); ctx.rotate(-.16); ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.arc(0, 0, sr * .86, 0, TAU); ctx.stroke(); ctx.lineWidth = 1.8 * k; ctx.beginPath(); ctx.arc(0, 0, sr * .68, 0, TAU); ctx.stroke();
  ctx.fillStyle = rojo; ctx.beginPath(); ctx.moveTo(-sr * .42, sr * .26); ctx.lineTo(-sr * .46, -sr * .22); ctx.lineTo(-sr * .22, sr * .02); ctx.lineTo(-sr * .12, -sr * .34); ctx.lineTo(0, sr * .0); ctx.lineTo(sr * .12, -sr * .34); ctx.lineTo(sr * .22, sr * .02); ctx.lineTo(sr * .46, -sr * .22); ctx.lineTo(sr * .42, sr * .26); ctx.closePath(); ctx.fill(); ctx.fillRect(-sr * .42, sr * .31, sr * .84, sr * .1); ctx.restore();
  ctx.fillStyle = rojo; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `${fs1}px "Bebas Neue", sans-serif`; ctx.fillText(cab, tx, cyS + 5 * k);
  /* la tinta del tampón no agarra igual en todas partes */
  ctx.fillStyle = 'rgba(246,238,214,.55)'; for (let i = 0; i < 46; i++) ctx.fillRect(x0 + 30 * k + hsh(i, n + 3) * (w - 60 * k), cyS - 50 * k + hsh(i, n + 4) * 100 * k, (2 + hsh(i, 5) * 9) * k, (1 + hsh(i, 6) * 2.4) * k);
  if (txt) { ctx.fillStyle = 'rgb(34,28,30)'; ctx.textAlign = 'center'; ctx.font = `700 ${fs2}px "Playfair Display", serif`; ctx.fillRect(x0 + 44 * k, y0 + 136 * k, w - 88 * k, 1.6 * k); ctx.fillText(txt, 0, y0 + 168 * k, w - 70 * k); }
  ctx.restore(); T0(); }
/* ---------- LAS CAJONERAS DE SINERGIA ---------- */
/* un archivador gris de cuatro cajones (45 × 60 de planta, 132 de alto) con el centro de su planta en (x, z). Dibuja en el momento: se llama dentro de un
   put_(z − 30, …). o.letra (la de las etiquetas), o.abierto 0…1 (el cajón de arriba sale hacia cámara), o.dentro (id del elenco que asoma del cajón abierto,
   con o.dentroF su cuadro), o.k */
function cajoneraRR(x, z, o = {}) { const k = o.k ?? 1, hw = 22.5 * k, hd = 30 * k, Ht = 132 * k, z0 = z - hd; if (z0 - 46 * k - CAM.z < 20) return; const s = PS(z0), ab = clamp(o.abierto ?? 0);
  const G = [150, 154, 160], Gt = [186, 190, 196], Gs = [110, 114, 124], q = (xa, xb, ya, yb, zz, col) => { const P = poly3([[xa, -ya, zz], [xb, -ya, zz], [xb, -yb, zz], [xa, -yb, zz]]); if (P) { ctx.fillStyle = col; ctx.fill(P); } };
  { const P = poly3([[x - hw - 5 * k, 0, z0 - 7 * k], [x + hw + 12 * k, 0, z0 - 7 * k], [x + hw + 12 * k, 0, z + hd], [x - hw - 5 * k, 0, z + hd]]); if (P) { ctx.fillStyle = 'rgba(30,28,40,.26)'; ctx.fill(P); } }
  box3({ x0: x - hw, x1: x + hw, y0: -Ht, y1: 0, z0, z1: z + hd }, { front: G, top: Gt, left: Gs, right: Gs });
  q(x - hw, x + hw, Ht, Ht - 2.4 * k, z0, 'rgb(196,200,206)'); q(x - hw, x + hw, 3 * k, 0, z0, 'rgb(96,100,110)');
  const frente = (yT, zz, i) => { const yB = yT - 29 * k; q(x - hw + 2 * k, x + hw - 2 * k, yT, yB, zz, 'rgb(98,102,112)'); q(x - hw + 3 * k, x + hw - 3 * k, yT - 1 * k, yB + 1 * k, zz, 'rgb(166,170,176)'); q(x - hw + 3 * k, x + hw - 3 * k, yT - 1 * k, yT - 2.6 * k, zz, 'rgb(200,204,210)');
    q(x - 8 * k, x + 8 * k, yB + 9.6 * k, yB + 6.6 * k, zz, 'rgb(66,68,78)'); q(x - 8 * k, x + 8 * k, yB + 9.6 * k, yB + 8.8 * k, zz, 'rgb(150,154,162)');
    q(x - 7.5 * k, x + 7.5 * k, yT - 6 * k, yT - 15 * k, zz, 'rgb(84,88,98)'); q(x - 6.5 * k, x + 6.5 * k, yT - 7 * k, yT - 14 * k, zz, 'rgb(244,240,226)');
    if (o.letra && zz - CAM.z > 20) { const sz = PS(zz), c = PJ(x, -(yT - 10.4 * k), zz), fs = 6.6 * k * sz; if (fs * U >= 4) { ctx.fillStyle = 'rgb(40,40,52)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${fs}px "Space Mono", monospace`; ctx.fillText(o.letra, c[0], c[1] + fs * .06); } else { ctx.fillStyle = 'rgb(70,70,84)'; ctx.fillRect(c[0] - 2 * k * sz, c[1] - 2 * k * sz, 4 * k * sz, 4 * k * sz); } } };
  for (let i = 1; i < 4; i++) frente(Ht - 5 * k - i * 31.5 * k, z0, i);
  /* el cajón de arriba: cerrado, o saliendo hacia cámara con su hueco, sus carpetas y quien asome */
  const yT = Ht - 5 * k, yB = yT - 29 * k; if (ab < .02) { frente(yT, z0, 0); return; }
  const zf = z0 - 46 * k * ab; q(x - hw + 2 * k, x + hw - 2 * k, yT, yB, z0, 'rgb(36,38,48)');
  box3({ x0: x - hw + 3 * k, x1: x + hw - 3 * k, y0: -(yT - 2 * k), y1: -yB, z0: zf, z1: z0 }, { top: [52, 54, 66], left: [124, 128, 138], right: [124, 128, 138] });
  for (let i = 0; i < 5; i++) { const zc = lerp(z0 - 3 * k, zf + 5 * k, i / 5 + .08); if (zc > z0 - 2 * k) continue; q(x - hw + 5 * k, x + hw - 5 * k, yT - 1 * k + (i % 2) * 2 * k, yT - 8 * k, zc, i % 2 ? 'rgb(226,206,150)' : 'rgb(214,190,128)'); }
  if (o.dentro && ELENCO[o.dentro]) { const id = o.dentro, f = o.dentroF || {}, c = elencoCanvas(id, f), wc = c.width * ELENCO[id].cell, kk = Math.min(1, 58 * k / (ALTO[id] ?? 70), 38 * k / wc), hs = (ALTO[id] ?? 70) * kk, zc = (z0 + zf) / 2 - 1; pxDraw(id, f, x, hs < 30 * k ? yT - 3 * k : yT - .36 * hs, zc, { k: kk }); if (!o.noMark) posMark(id, x, yT, zc, 30 * k); }
  frente(yT, zf, 0); }
/* la cuadrícula blanca que los becarios pintan en el adoquín: líneas en el suelo cada 200 cm en x −2400…2400, z 300…1600, que aparecen de izquierda a derecha
   con k 0…1 (pintura fresca, un poco irregular). o.a alfa. Se llama dentro de items con put_(1790, …): es suelo. */
function rejillaSueloRR(k, o = {}) { k = clamp(k); if (k <= 0) return; const a = o.a ?? .85, X0 = -2400, X1 = 2400, Z0 = 300, Z1 = 1600, xk = X0 + (X1 - X0) * k, wd = 8; ctx.save(); ctx.fillStyle = 'rgb(244,244,236)';
  const tramo = (pts, al) => { const P = poly3(pts); if (P) { ctx.globalAlpha = a * al; ctx.fill(P); } };
  for (let z = Z0; z <= Z1; z += 200) for (let x = X0; x < xk; x += 200) { const xb = Math.min(x + 200, xk), dz = (hsh(x, z) - .5) * 5, dz2 = (hsh(x + 200, z) - .5) * 5, w2 = wd * (.8 + hsh(z, x) * .4) / 2; tramo([[x, 0, z + dz + w2], [xb, 0, z + dz2 + w2], [xb, 0, z + dz2 - w2], [x, 0, z + dz - w2]], .72 + .28 * hsh(x, z + 7)); }
  for (let x = X0; x <= xk + .01; x += 200) for (let z = Z0; z < Z1; z += 200) { const dx = (hsh(z, x) - .5) * 5, dx2 = (hsh(z + 200, x) - .5) * 5, w2 = wd * (.8 + hsh(x, z + 3) * .4) / 2; tramo([[x + dx2 - w2, 0, z + 200], [x + dx2 + w2, 0, z + 200], [x + dx + w2, 0, z], [x + dx - w2, 0, z]], .72 + .28 * hsh(z, x + 7)); }
  /* la pintura fresca: el frente brilla un poco más y deja gotas */
  if (k < 1) for (let z = Z0; z <= Z1; z += 200) { tramo([[xk - 26, 0, z + 9], [xk + 4, 0, z + 9], [xk + 4, 0, z - 9], [xk - 26, 0, z - 9]], 1); for (let i = 0; i < 3; i++) { const gx = xk + 10 + hsh(z, i) * 40, gz = z + (hsh(z, i + 5) - .5) * 30; tramo([[gx - 3, 0, gz + 3], [gx + 3, 0, gz + 3], [gx + 3, 0, gz - 3], [gx - 3, 0, gz - 3]], .8); } }
  ctx.restore(); ctx.globalAlpha = 1; }
/* ---------- LA CAJA DE FRUTA ESCARCHADA ---------- */
/* en px: (X, Y) el centro de la base, u px por cm. o.abierta 0…1 (la tapa gira sobre el borde de atrás), o.ojos 0…1 (dos brillos entre dos guindas),
   o.blink 0…1 (el parpadeo: cerrados a la mitad), o.a */
function cajaFrutaPxRR(X, Y, u, t, o = {}) { const ab = clamp(o.abierta ?? 0), w = 20 * u, h = 18 * u, sk = 6 * u, up = 9 * u, oj = clamp(o.ojos ?? 0); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(X, Y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const M = [200, 154, 98], Mo = [150, 106, 62], Mc = [226, 186, 130], borde = 'rgba(84,52,26,.8)', lw = Math.max(.6, .45 * u);
  const par = (x0, y0, x1, y1, dx, dy) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x1 + dx, y1 + dy); ctx.lineTo(x0 + dx, y0 + dy); ctx.closePath(); };
  ctx.fillStyle = 'rgba(30,24,30,.3)'; ctx.beginPath(); ctx.ellipse(sk * .5, 0, w + sk, 3 * u, 0, 0, TAU); ctx.fill();
  /* la tapa abierta (detrás de todo): gira sobre el borde de atrás */
  const th = ab * 1.95, vx = -sk * Math.cos(th), vy = up * Math.cos(th) - 26 * u * Math.sin(th);
  const tapa = () => { par(-w + sk, -h - up, w + sk, -h - up, vx, vy); ctx.fillStyle = cssc(th > 1.2 ? Mo : Mc); ctx.fill(); ctx.strokeStyle = borde; ctx.lineWidth = lw; ctx.stroke(); ctx.strokeStyle = 'rgba(120,80,40,.5)'; for (const f of [.33, .66]) { ctx.beginPath(); ctx.moveTo(-w + sk + vx * f, -h - up + vy * f); ctx.lineTo(w + sk + vx * f, -h - up + vy * f); ctx.stroke(); } };
  if (ab > .02) tapa();
  /* el interior, la pared de la derecha y lo que hay dentro */
  par(-w, -h, w, -h, sk, -up); ctx.fillStyle = 'rgb(96,62,34)'; ctx.fill();
  if (ab > .12) { const a = clamp((ab - .12) / .3); ctx.save(); ctx.globalAlpha *= a;
    /* las virutas del fondo */
    ctx.strokeStyle = 'rgb(240,222,164)'; ctx.lineWidth = Math.max(.6, .5 * u); for (let i = 0; i < 16; i++) { const x0 = lerp(-w + 2 * u, w + sk - 3 * u, hsh(i, 71)), y0 = -h - up * (.1 + hsh(i, 72) * .8); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + 2 * u, y0 - 3 * u, x0 + 4 * u, y0 + 2 * u, x0 + (3 + hsh(i, 73) * 3) * u, y0 - 1.6 * u); ctx.stroke(); }
    /* dos filas de fruta: guindas rojas y verdes, gajos de naranja y de calabaza; en la de delante, el hueco entre dos guindas */
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const fx = -w + (3.6 + i * 6.6) * u + sk * (r ? .28 : .74), fy = -h - up * (r ? .2 : .68) - 1 * u, tipo = (r ? [2, 0, 1, 3, 2, 0] : [0, 1, 2, 3, 0, 1])[i], c = FRUTA_RR[tipo], rr = 2.9 * u;   /* en la fila de delante, la 2 y la 3 son las dos guindas que guardan el hueco */
      const dx = r && i === 2 ? -1.6 * u : r && i === 3 ? 1.6 * u : 0;
      if (tipo === 1 || tipo === 3) { ctx.fillStyle = cssc(shc(c, -.32)); ctx.beginPath(); ctx.arc(fx + dx, fy, rr, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.arc(fx + dx - rr * .1, fy - rr * .12, rr * .82, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(fx + dx - rr * .34, fy - rr * .4, rr * .3, rr * .17, -.6, 0, TAU); ctx.fill(); }
      else { ctx.fillStyle = cssc(shc(c, -.24)); ctx.beginPath(); ctx.ellipse(fx, fy + rr * .2, rr * 1.15, rr * .7, (i % 2 ? .3 : -.3), 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(c, .1)); ctx.beginPath(); ctx.ellipse(fx, fy, rr * .98, rr * .52, (i % 2 ? .3 : -.3), 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(fx - rr * .3, fy - rr * .18, rr * .36, rr * .1, (i % 2 ? .3 : -.3), 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgb(255,255,252)'; for (let q = 0; q < 3; q++) ctx.fillRect(fx + dx + (hsh(i + r * 9, q + 74) - .5) * rr * 1.6, fy + (hsh(i + r * 9, q + 77) - .5) * rr, Math.max(1, .4 * u), Math.max(1, .4 * u)); }
    /* los ojos: dos brillos en lo oscuro, entre las dos guindas del centro */
    if (oj > .02) { const ex = -w + (3.6 + 2.5 * 6.6) * u + sk * .28, ey = -h - up * .2 - 1.2 * u, bl = clamp(o.blink ?? 0), ce = 1 - clamp(1 - Math.abs(bl - .5) / .18); ctx.fillStyle = `rgba(22,12,18,${.92 * oj})`; ctx.beginPath(); ctx.ellipse(ex, ey, 2.6 * u, 2.5 * u, 0, 0, TAU); ctx.fill();
      for (const sg of [-1, 1]) { ctx.fillStyle = `rgba(255,250,220,${oj})`; ctx.beginPath(); ctx.ellipse(ex + sg * 1.05 * u, ey - .2 * u, .62 * u, Math.max(.12 * u, .7 * u * ce), 0, 0, TAU); ctx.fill(); if (ce > .5) { ctx.fillStyle = `rgba(20,14,20,${oj})`; ctx.beginPath(); ctx.arc(ex + sg * 1.05 * u + .12 * u, ey - .1 * u, .3 * u, 0, TAU); ctx.fill(); } } }
    ctx.restore(); }
  par(w, -h, w, 0, sk, -up); ctx.fillStyle = cssc(Mo); ctx.fill(); ctx.strokeStyle = borde; ctx.lineWidth = lw; ctx.stroke();
  /* el frente: tres tablas, clavos y el rótulo estarcido */
  ctx.fillStyle = cssc(M); ctx.fillRect(-w, -h, 2 * w, h); ctx.fillStyle = 'rgba(255,236,200,.25)'; ctx.fillRect(-w, -h, 2 * w, h * .12); ctx.strokeStyle = 'rgba(110,70,36,.6)'; ctx.lineWidth = lw; for (const f of [1 / 3, 2 / 3]) { ctx.beginPath(); ctx.moveTo(-w, -h * f); ctx.lineTo(w, -h * f); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { ctx.strokeStyle = 'rgba(120,80,44,.3)'; ctx.beginPath(); const yy = -h * (.06 + hsh(i, 81) * .88), x0 = -w + hsh(i, 82) * 1.2 * w; ctx.moveTo(x0, yy); ctx.lineTo(x0 + (4 + hsh(i, 83) * 9) * u, yy + (hsh(i, 84) - .5) * u); ctx.stroke(); }
  ctx.fillStyle = 'rgb(84,56,36)'; for (const sx of [-1, 1]) for (const f of [1 / 6, 3 / 6, 5 / 6]) { ctx.beginPath(); ctx.arc(sx * (w - 1.6 * u), -h * f, Math.max(.6, .45 * u), 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(120,34,30,.85)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (4.6 * u >= 5) { ctx.font = `${4.6 * u}px "Bebas Neue", sans-serif`; ctx.fillText('FRUTA ESCARCHADA', 0, -h * .62, 2 * w - 6 * u); ctx.font = `700 ${2.2 * u}px "Space Mono", monospace`; if (2.2 * u >= 4) ctx.fillText('· DE IMPORTACIÓN ·', 0, -h * .22); } else { ctx.fillRect(-w * .7, -h * .72, w * 1.4, h * .2); }
  ctx.strokeStyle = borde; ctx.lineWidth = lw; ctx.strokeRect(-w, -h, 2 * w, h);
  /* las virutas que rebosan por el borde */
  ctx.strokeStyle = 'rgb(244,228,176)'; ctx.lineWidth = Math.max(.6, .5 * u); for (let i = 0; i < 9; i++) { if (ab < .1 && i % 3) continue; const x0 = lerp(-w + 2 * u, w - 3 * u, hsh(i, 85)), y0 = -h + .5 * u; ctx.beginPath(); ctx.moveTo(x0, y0 - 1 * u); ctx.bezierCurveTo(x0 + 2 * u, y0 - 3 * u, x0 - 2 * u, y0 + 3 * u, x0 + (hsh(i, 86) - .3) * 4 * u, y0 + (2 + hsh(i, 87) * 3) * u); ctx.stroke(); }
  if (ab <= .02) tapa();
  ctx.restore(); T0(); }
/* la caja de madera de fruta escarchada (40 × 26 × 18 cm) con la base centrada en (x, y altura, z). o.abierta, o.ojos, o.blink, o.k, o.a */
function cajaFrutaRR(t, x, y, z, o = {}) { const P = cosaPxRR(x, y, z, o.k ?? 1); if (P) cajaFrutaPxRR(P.X, P.Y, P.u, t, o); }
/* ---------- LOS COJINES, EL BADAJO, EL DEDAL ---------- */
/* una pila de n cojines de terciopelo rojo con borlas doradas (cada uno 22 × 20 × 8 cm × k), con la base centrada en (x, y altura, z). Devuelve la altura de la pila */
function cojinesRR(x, y, z, n = 3, k = 1) { const P = cosaPxRR(x, y, z, k); if (!P || n <= 0) return 8 * Math.max(0, n) * k; const u = P.u; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) { const cx = P.X + (hsh(i, 91 + n) - .5) * 2.4 * u, by = P.Y - i * 8 * u, w = 11 * u, h = 8 * u, ult = i === n - 1;
    const forma = () => { ctx.beginPath(); ctx.moveTo(cx - w, by - h * .5); ctx.quadraticCurveTo(cx - w * .98, by - h * 1.02, cx - w * .55, by - h); ctx.quadraticCurveTo(cx, by - h * 1.16, cx + w * .55, by - h); ctx.quadraticCurveTo(cx + w * .98, by - h * 1.02, cx + w, by - h * .5); ctx.quadraticCurveTo(cx + w * .98, by + h * .02, cx + w * .55, by); ctx.quadraticCurveTo(cx, by + h * .1, cx - w * .55, by); ctx.quadraticCurveTo(cx - w * .98, by + h * .02, cx - w, by - h * .5); ctx.closePath(); };
    forma(); const gr = ctx.createLinearGradient(0, by - h * 1.1, 0, by); gr.addColorStop(0, 'rgb(214,52,62)'); gr.addColorStop(.45, 'rgb(176,30,44)'); gr.addColorStop(1, 'rgb(112,16,32)'); ctx.fillStyle = gr; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,170,170,.3)'; ctx.beginPath(); ctx.ellipse(cx - w * .3, by - h * .9, w * .5, h * .14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(60,0,16,.3)'; ctx.fillRect(cx + w * .6, by - h * 1.2, w * .5, h * 1.4); ctx.restore();
    ctx.strokeStyle = 'rgb(236,190,70)'; ctx.lineWidth = Math.max(.6, .55 * u); ctx.beginPath(); ctx.moveTo(cx - w, by - h * .5); ctx.quadraticCurveTo(cx, by - h * .38, cx + w, by - h * .5); ctx.stroke();
    forma(); ctx.strokeStyle = 'rgba(60,8,20,.85)'; ctx.lineWidth = Math.max(.6, .4 * u); ctx.stroke();
    for (const sg of [-1, 1]) { const tx = cx + sg * w, ty = by - h * .5; ctx.strokeStyle = 'rgb(214,164,54)'; ctx.lineWidth = Math.max(.6, .45 * u); for (let q = -1; q <= 1; q++) { ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + sg * 1.2 * u + q * .7 * u, ty + 3.4 * u); ctx.stroke(); } ctx.fillStyle = 'rgb(250,214,96)'; ctx.beginPath(); ctx.arc(tx, ty, Math.max(.8, .95 * u), 0, TAU); ctx.fill(); }
    if (ult) { ctx.fillStyle = 'rgb(250,214,96)'; ctx.beginPath(); ctx.ellipse(cx, by - h * 1.04, Math.max(.8, 1 * u), Math.max(.5, .5 * u), 0, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0(); return 8 * n * k; }
/* el badajo de la campana: una maza de hierro de 60 cm × k con su anilla; (x, y altura, z) es LA BOLA (el extremo gordo: ahí pivota); rot 0 = de pie, con la
   anilla arriba; rot ±π/2 = tumbado */
function badajoRR(x, y, z, k = 1, rot = 0) { const P = cosaPxRR(x, y, z, k); if (!P) return; const u = P.u; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(P.X, P.Y); ctx.rotate(rot); ctx.translate(0, -24 * u); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgb(34,34,44)'; ctx.lineWidth = Math.max(1, 2.2 * u); ctx.beginPath(); ctx.arc(0, -25.5 * u, 3.6 * u, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgb(120,124,140)'; ctx.lineWidth = Math.max(.5, .6 * u); ctx.beginPath(); ctx.arc(0, -25.5 * u, 3.6 * u, PI * 1.05, PI * 1.6); ctx.stroke();
  ctx.fillStyle = 'rgb(34,34,44)'; ctx.beginPath(); ctx.moveTo(-1.5 * u, -22 * u); ctx.lineTo(1.5 * u, -22 * u); ctx.lineTo(2.6 * u, 17 * u); ctx.lineTo(-2.6 * u, 17 * u); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(66,68,82)'; ctx.fillRect(-1.2 * u, -22 * u, 1.2 * u, 39 * u);
  ctx.fillStyle = 'rgb(34,34,44)'; ctx.beginPath(); ctx.ellipse(0, 22 * u, 7.4 * u, 8 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(62,64,78)'; ctx.beginPath(); ctx.ellipse(-.8 * u, 21 * u, 5.8 * u, 6.4 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(170,176,196,.75)'; ctx.beginPath(); ctx.ellipse(-2.6 * u, 18.4 * u, 1.9 * u, 1.1 * u, -.6, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(140,76,40,.6)'; for (let i = 0; i < 6; i++) ctx.fillRect((hsh(i, 95) - .5) * 9 * u, (14 + hsh(i, 96) * 14) * u, Math.max(1, .9 * u), Math.max(1, .7 * u)); ctx.fillStyle = 'rgb(34,34,44)'; ctx.fillRect(-3 * u, 14.6 * u, 6 * u, 1.6 * u);
  ctx.restore(); T0(); }
/* un dedal plateado (2,5 cm × k) apoyado en (x, y altura, z): por defecto boca arriba, como un vaso; o.trono (boca abajo, de asiento), o.lleno 0…1 (agua con gas:
   burbujitas que suben), o.a */
function dedalRR(x, y, z, k = 1, o = {}) { const P = cosaPxRR(x, y, z, k); if (!P) return; const u = Math.max(P.u, .8), h = 2.5 * u, wa = 1.15 * u, wc = .82 * u, tr = !!o.trono, ll = clamp(o.lleno ?? 0); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(P.X, P.Y); if (tr) { ctx.translate(0, -h); ctx.scale(1, -1); }
  /* (dibujado boca arriba: la boca ancha en −h, la cúpula cerrada abajo, en 0) */
  const cuerpo = () => { ctx.beginPath(); ctx.moveTo(-wa, -h); ctx.lineTo(wa, -h); ctx.lineTo(wc, -h * .22); ctx.quadraticCurveTo(wc * .9, 0, 0, 0); ctx.quadraticCurveTo(-wc * .9, 0, -wc, -h * .22); ctx.closePath(); };
  cuerpo(); const gr = ctx.createLinearGradient(-wa, 0, wa, 0); gr.addColorStop(0, 'rgb(150,156,172)'); gr.addColorStop(.3, 'rgb(244,246,250)'); gr.addColorStop(.62, 'rgb(190,196,208)'); gr.addColorStop(1, 'rgb(112,118,136)'); ctx.fillStyle = gr; ctx.fill();
  if (u > 3) { ctx.fillStyle = 'rgba(84,90,108,.55)'; for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { const yy = -h * (.2 + r * .18), ww = lerp(wc, wa, .2 + r * .18) * .82; ctx.beginPath(); ctx.arc(lerp(-ww, ww, (i + (r % 2) * .5) / 4.5), yy, Math.max(.5, .1 * u), 0, TAU); ctx.fill(); } }
  ctx.fillStyle = 'rgb(226,230,238)'; ctx.fillRect(-wa * 1.04, -h, wa * 2.08, h * .16); ctx.fillStyle = 'rgba(96,102,122,.8)'; ctx.fillRect(-wa * 1.04, -h * .84, wa * 2.08, Math.max(.5, h * .03));
  cuerpo(); ctx.strokeStyle = 'rgba(52,56,74,.9)'; ctx.lineWidth = Math.max(.5, .1 * u); ctx.stroke();
  if (ll > .02 && !tr) { ctx.fillStyle = `rgba(190,232,250,${.9 * ll})`; ctx.beginPath(); ctx.ellipse(0, -h, wa * .9, Math.max(.6, h * .08), 0, 0, TAU); ctx.fill(); for (let i = 0; i < 5; i++) { const q = (T * (.8 + hsh(i, 97) * .6) + hsh(i, 98)) % 1; ctx.fillStyle = `rgba(255,255,255,${(1 - q) * ll})`; ctx.beginPath(); ctx.arc((hsh(i, 99) - .5) * wa * 1.4 + Math.sin(q * 9 + i) * .1 * u, -h - q * h * .9, Math.max(.5, (.1 + hsh(i, 94) * .1) * u), 0, TAU); ctx.fill(); } }
  ctx.restore(); T0(); }
/* ---------- LA FOTO DE 1962 (pantalla) ---------- */
/* un sprite del elenco virado a sepia (para la foto) */
function sepiaRR(id, f) { const c = elencoCanvas(id, f), s = mk(c.width, c.height), g = s.getContext('2d'); g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const l = clamp((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255), q = Math.pow(l, .9); d[i] = lerp(52, 250, q); d[i + 1] = lerp(34, 232, q); d[i + 2] = lerp(22, 198, q); } g.putImageData(im, 0, 0); return s; }
function fotoPaintRR() { if (RRX.foto) return; const Wf = 480, Hf = 552, B = 28, r = mulberry32(1962);
  /* el contorno dentado de la copia */
  const borde = g => { g.beginPath(); const P = []; for (let x = 4; x <= Wf - 4; x += 8) P.push([x, 3 + (x / 8 % 2) * 3]); for (let y = 4; y <= Hf - 4; y += 8) P.push([Wf - 3 - (y / 8 % 2) * 3, y]); for (let x = Wf - 4; x >= 4; x -= 8) P.push([x, Hf - 3 - (x / 8 % 2) * 3]); for (let y = Hf - 4; y >= 4; y -= 8) P.push([3 + (y / 8 % 2) * 3, y]); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };
  const F = mk(Wf, Hf), g = F.getContext('2d'); borde(g); g.fillStyle = 'rgb(246,240,224)'; g.fill();
  /* la imagen: la plaza al fondo, desenfocada (una vez, aquí) */
  const iw = Wf - 2 * B, ih = Hf - 2 * B - 14, fondo = mk(iw, ih), b = fondo.getContext('2d'); let gr = b.createLinearGradient(0, 0, 0, ih); gr.addColorStop(0, 'rgb(232,214,178)'); gr.addColorStop(.5, 'rgb(214,192,152)'); gr.addColorStop(.52, 'rgb(170,144,106)'); gr.addColorStop(1, 'rgb(132,106,74)'); b.fillStyle = gr; b.fillRect(0, 0, iw, ih);
  b.fillStyle = 'rgb(176,150,112)'; b.fillRect(40, 96, 300, 170); b.fillStyle = 'rgb(160,134,98)'; b.fillRect(150, 20, 80, 90); b.beginPath(); b.moveTo(140, 22); b.lineTo(190, -10); b.lineTo(240, 22); b.closePath(); b.fill(); b.fillStyle = 'rgb(232,216,184)'; b.beginPath(); b.arc(190, 62, 24, 0, TAU); b.fill(); b.strokeStyle = 'rgb(90,66,44)'; b.lineWidth = 3; b.beginPath(); b.moveTo(190, 62); b.lineTo(190, 44); b.moveTo(190, 62); b.lineTo(202, 68); b.stroke();
  b.fillStyle = 'rgb(108,84,58)'; for (let i = 0; i < 6; i++) { b.fillRect(58 + i * 46, 126, 22, 40); b.beginPath(); b.arc(69 + i * 46, 126, 11, PI, TAU); b.fill(); } b.fillStyle = 'rgb(96,72,48)'; b.fillRect(168, 196, 44, 70); b.beginPath(); b.arc(190, 196, 22, PI, TAU); b.fill();
  b.fillStyle = 'rgb(138,112,80)'; b.fillRect(340, 130, 100, 136); b.fillStyle = 'rgb(150,124,90)'; b.fillRect(0, 150, 40, 116);
  b.fillStyle = 'rgb(190,168,130)'; b.beginPath(); b.ellipse(360, 286, 90, 16, 0, 0, TAU); b.fill(); b.fillRect(352, 220, 16, 62); b.beginPath(); b.ellipse(360, 222, 30, 7, 0, 0, TAU); b.fill();
  for (let i = 0; i < 60; i++) { b.fillStyle = `rgba(90,66,44,${.1 + r() * .14})`; b.fillRect(r() * iw, 280 + r() * (ih - 280), 20 + r() * 40, 2); }
  { const bl = mk(iw, ih), q = bl.getContext('2d'); q.filter = 'blur(3.4px)'; q.drawImage(fondo, 0, 0); g.drawImage(bl, B, B); g.fillStyle = 'rgb(214,192,152)'; g.fillRect(B, B, iw, 3); }
  g.save(); g.beginPath(); g.rect(B, B, iw, ih); g.clip(); g.imageSmoothingEnabled = false;
  /* la niña ovillo con la corona de papel, riendo, y la figurita en sus manos (dos hebras) */
  { const N = sepiaRR('pazNina', { happy: true, corona: true }), k = 11, nx = B + iw * .4 - N.width * k / 2, ny = B + ih - N.height * k + 14; g.fillStyle = 'rgba(60,40,24,.35)'; g.beginPath(); g.ellipse(B + iw * .46, B + ih - 8, 130, 16, 0, 0, TAU); g.fill(); g.drawImage(N, nx, ny, N.width * k, N.height * k);
    const R = sepiaRR('rey', { inerte: true }), kr = 5, rx = B + iw * .74 - R.width * kr / 2, ry = B + ih - R.height * kr - 18; g.drawImage(R, rx, ry, R.width * kr, R.height * kr);
    g.strokeStyle = 'rgb(70,46,30)'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(rx - 34, ry + 96); g.quadraticCurveTo(rx - 8, ry + 150, rx + 22, ry + 150); g.stroke(); g.strokeStyle = 'rgb(206,170,130)'; g.lineWidth = 5; g.beginPath(); g.moveTo(rx - 34, ry + 96); g.quadraticCurveTo(rx - 8, ry + 150, rx + 22, ry + 150); g.stroke(); }
  /* el tiempo: viñeta, grano, un velo amarillo, arañazos y una esquina quemada de luz */
  gr = g.createRadialGradient(Wf / 2, Hf * .46, 120, Wf / 2, Hf * .46, 340); gr.addColorStop(0, 'rgba(60,36,16,0)'); gr.addColorStop(1, 'rgba(60,36,16,.5)'); g.fillStyle = gr; g.fillRect(B, B, iw, ih);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,240,210' : '50,30,16'},${.04 + r() * .09})`; g.fillRect(B + r() * iw, B + r() * ih, 1 + r() * 1.6, 1 + r() * 1.6); }
  g.strokeStyle = 'rgba(255,244,220,.35)'; g.lineWidth = 1; for (let i = 0; i < 5; i++) { const x = B + r() * iw, y = B + r() * ih; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 30, y + 30 + r() * 90); g.stroke(); }
  gr = g.createRadialGradient(B + iw, B, 0, B + iw, B, 150); gr.addColorStop(0, 'rgba(255,244,214,.6)'); gr.addColorStop(1, 'rgba(255,244,214,0)'); g.fillStyle = gr; g.fillRect(B, B, iw, ih); g.restore();
  g.strokeStyle = 'rgba(120,96,66,.5)'; g.lineWidth = 1; g.strokeRect(B + .5, B + .5, iw - 1, ih - 1); RRX.foto = F;
  /* el reverso: cartulina amarillenta con manchas y el sello del fotógrafo */
  const D = mk(Wf, Hf), q = D.getContext('2d'); borde(q); q.fillStyle = 'rgb(236,226,202)'; q.fill(); q.save(); q.clip(); for (let i = 0; i < 14; i++) { const x = r() * Wf, y = r() * Hf, rr = 30 + r() * 90, rg = q.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(176,140,90,.16)'); rg.addColorStop(1, 'rgba(176,140,90,0)'); q.fillStyle = rg; q.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  q.strokeStyle = 'rgba(120,110,150,.45)'; q.lineWidth = 2; q.strokeRect(Wf * .56, Hf * .82, Wf * .34, Hf * .09); q.restore(); RRX.fotoDorso = D; }
LOAD_MO.push(['Revelando la foto de 1962…', () => fotoPaintRR()]);
/* (pantalla) la foto de 1962 en grande, con el centro en (cx, cy) px y w px de ancho: una copia en sepia con el borde blanco dentado, un poco girada (o.rot).
   o.reverso 0…1: gira sobre su eje vertical y por detrás, a lápiz y con letra de niña: «Artabán · 6 de enero de 1962». o.a */
function fotoRR(cx, cy, w, o = {}) { if (!RRX.foto) fotoPaintRR(); const F = RRX.foto, h = w * F.height / F.width, rv = clamp(o.reverso ?? 0), sx = Math.cos(rv * PI), cara = sx >= 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(cx, cy); ctx.rotate((o.rot ?? -.04) * (cara ? 1 : -1)); ctx.scale(Math.max(.015, Math.abs(sx)), 1);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + w * .025, -h / 2 + w * .035, w, h); ctx.imageSmoothingEnabled = true;
  if (cara) ctx.drawImage(F, -w / 2, -h / 2, w, h);
  else { ctx.drawImage(RRX.fotoDorso, -w / 2, -h / 2, w, h); ctx.fillStyle = 'rgba(64,62,76,.88)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.save(); ctx.translate(-w * .04, -h * .08); ctx.rotate(-.07); ctx.font = `700 ${w * .19}px "Caveat", cursive`; ctx.fillText('Artabán', 0, 0); ctx.strokeStyle = 'rgba(64,62,76,.7)'; ctx.lineWidth = Math.max(1, w * .006); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-w * .27, h * .075); ctx.quadraticCurveTo(0, h * .1, w * .28, h * .06); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(w * .02, h * .12); ctx.rotate(-.04); ctx.font = `600 ${w * .092}px "Caveat", cursive`; ctx.fillText('6 de enero de 1962', 0, 0); ctx.restore(); }
  /* el canto que brilla cuando pasa de perfil */
  if (Math.abs(sx) < .25) { ctx.fillStyle = `rgba(255,250,236,${.5 * (1 - Math.abs(sx) / .25)})`; ctx.fillRect(-w / 2, -h / 2, w, h); }
  ctx.restore(); T0(); }
/* ---------- EL RELOJ DE LAS CAMPANADAS (HUD, pantalla) ---------- */
/* arriba al centro: el reloj de bolsillo de Severino (de oro, como él; o.plata lo pinta plateado) con su corona, doce marcas que se encienden de la 1 a la n
   (0…12), las agujas en las doce menos (12 − n) minutos, «CAMPANADAS» encima y n/12 grande a la derecha. o.r (0,085 H), o.x, o.y, o.a, o.golpe 0…1 (acaba de
   sonar una: late, la corona gira y la marca nueva deslumbra). Mide lo que ocupa con su texto y no se sale por los lados. */
function relojHudRR(t, n, o = {}) { const a = o.a ?? 1; if (a < .01) return; n = clamp(Math.round(n), 0, 12); const r0 = o.r ?? H * .085, gp = clamp(o.golpe ?? 0), px = Math.max(2, Math.round(H / 260)), p2 = Math.max(4, Math.round(px * 2.5)), s2 = n + '/12', w2 = s2.length * 6 * p2, s1 = 'CAMPANADAS', w1 = s1.length * 6 * px;
  let X = o.x ?? W / 2; const Y = o.y ?? H * .215, mar = px * 4, izq = Math.max(r0 * 1.25, w1 / 2), der = r0 * 1.42 + w2; X = clamp(X, mar + izq, W - mar - der);
  const r = r0 * (1 + .1 * gp * gp), pl = !!o.plata, C1 = pl ? [240, 242, 248] : [252, 226, 140], C2 = pl ? [150, 156, 172] : [196, 144, 50], C3 = pl ? [206, 210, 222] : [236, 198, 96], C4 = pl ? [96, 100, 118] : [128, 90, 34];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.lineCap = 'round';
  /* el destello del ¡TING! */
  if (gp > .02) { ctx.strokeStyle = `rgba(255,236,150,${gp * .9})`; ctx.lineWidth = r * .08 * gp + 1; ctx.beginPath(); ctx.arc(X, Y, r * (1.2 + (1 - gp) * .55), 0, TAU); ctx.stroke(); }
  /* la anilla, el cuello y la corona estriada (gira con el golpe) */
  ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = r * .1; ctx.beginPath(); ctx.arc(X + r * .04, Y - r * 1.36 + r * .05, r * .17, 0, TAU); ctx.stroke(); ctx.strokeStyle = cssc(C3); ctx.lineWidth = r * .075; ctx.beginPath(); ctx.arc(X, Y - r * 1.36, r * .17, 0, TAU); ctx.stroke(); ctx.strokeStyle = cssc(C1); ctx.lineWidth = r * .025; ctx.beginPath(); ctx.arc(X, Y - r * 1.36, r * .17, PI * 1.05, PI * 1.6); ctx.stroke();
  ctx.fillStyle = cssc(C2); ctx.fillRect(X - r * .09, Y - r * 1.12, r * .18, r * .1);
  { const cw = r * .34, ch = r * .17, cx0 = X - cw / 2, cy0 = Y - r * 1.27; ctx.fillStyle = cssc(C4); ctx.fillRect(cx0 - r * .015, cy0 - r * .015, cw + r * .03, ch + r * .03); ctx.fillStyle = cssc(C3); ctx.fillRect(cx0, cy0, cw, ch); ctx.save(); ctx.beginPath(); ctx.rect(cx0, cy0, cw, ch); ctx.clip();
    for (let i = 0; i < 12; i++) { const th = i / 12 * TAU + gp * 2.4, c = Math.cos(th); if (c <= 0) continue; const xx = X + Math.sin(th) * cw / 2; ctx.fillStyle = cssc(C4, .85); ctx.fillRect(xx, cy0, Math.max(1, r * .022 * c), ch); ctx.fillStyle = cssc(C1, .8); ctx.fillRect(xx + Math.max(1, r * .022 * c), cy0, Math.max(1, r * .014 * c), ch); } ctx.restore(); }
  /* la caja y la esfera */
  ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.arc(X + r * .06, Y + r * .08, r * 1.1, 0, TAU); ctx.fill();
  let gr = ctx.createLinearGradient(X - r, Y - r, X + r, Y + r); gr.addColorStop(0, cssc(C1)); gr.addColorStop(.5, cssc(C2)); gr.addColorStop(1, cssc(C3)); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(X, Y, r * 1.1, 0, TAU); ctx.fill();
  ctx.fillStyle = cssc(C4); ctx.beginPath(); ctx.arc(X, Y, r * .97, 0, TAU); ctx.fill(); gr = ctx.createRadialGradient(X - r * .3, Y - r * .3, r * .1, X, Y, r); gr.addColorStop(0, 'rgb(255,252,240)'); gr.addColorStop(1, 'rgb(228,216,188)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(X, Y, r * .92, 0, TAU); ctx.fill();
  /* las doce marcas: apagadas, o encendidas en dorado de la 1 a la n */
  for (let i = 1; i <= 12; i++) { const an = -PI / 2 + i / 12 * TAU, mx = X + Math.cos(an) * r * .74, my = Y + Math.sin(an) * r * .74, on = i <= n, nueva = i === n && gp > .02;
    if (on) { ctx.fillStyle = `rgba(255,206,80,${.4 + (nueva ? .4 * gp : 0)})`; ctx.beginPath(); ctx.arc(mx, my, r * (.15 + (nueva ? .1 * gp : 0)), 0, TAU); ctx.fill(); ctx.fillStyle = nueva ? cssc(mixc([250, 176, 40], [255, 255, 236], gp)) : 'rgb(250,176,40)'; ctx.beginPath(); ctx.arc(mx, my, r * .095, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,250,220,.9)'; ctx.beginPath(); ctx.arc(mx - r * .025, my - r * .03, r * .032, 0, TAU); ctx.fill(); }
    else { ctx.fillStyle = 'rgb(150,138,120)'; ctx.beginPath(); ctx.arc(mx, my, r * .05, 0, TAU); ctx.fill(); } }
  /* las agujas: las doce menos (12 − n) minutos */
  { const m = 48 + n, am = -PI / 2 + m / 60 * TAU, ah = -PI / 2 + (11 + m / 60) / 12 * TAU, ag = (an, L, wv) => { ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = wv; ctx.beginPath(); ctx.moveTo(X - Math.cos(an) * L * .16 + r * .02, Y - Math.sin(an) * L * .16 + r * .03); ctx.lineTo(X + Math.cos(an) * L + r * .02, Y + Math.sin(an) * L + r * .03); ctx.stroke(); ctx.strokeStyle = 'rgb(40,38,52)'; ctx.beginPath(); ctx.moveTo(X - Math.cos(an) * L * .16, Y - Math.sin(an) * L * .16); ctx.lineTo(X + Math.cos(an) * L, Y + Math.sin(an) * L); ctx.stroke(); };
    ag(ah, r * .4, r * .085); ag(am, r * .6, r * .055); ctx.fillStyle = cssc(C2); ctx.beginPath(); ctx.arc(X, Y, r * .08, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(40,38,52)'; ctx.beginPath(); ctx.arc(X, Y, r * .035, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = r * .07; ctx.beginPath(); ctx.arc(X, Y, r * .84, PI * 1.08, PI * 1.36); ctx.stroke();
  /* el rótulo encima y la cuenta a la derecha */
  { const x1 = Math.round(X - w1 / 2), y1 = Math.round(Y - r0 * 1.62 - 12 * px); pxText(ctx, s1, x1 + px, y1 + px, px, '#000'); pxText(ctx, s1, x1, y1, px, '#ffd84a');
    const x2 = Math.round(X + r0 * 1.42), y2 = Math.round(Y - 6.5 * p2 - gp * p2 * 1.5), col = n >= 12 ? '#ffd84a' : gp > .5 ? '#fff3b0' : '#ffffff'; pxText(ctx, s2, x2 + Math.round(p2 * .4), y2 + Math.round(p2 * .4), p2, '#000'); pxText(ctx, s2, x2, y2, p2, col); }
  ctx.restore(); T0(); }
/* ---------- EL ¡TING! ---------- */
/* el ¡TING! visto: desde t0, durante 1,1 s, anillos dorados finos que se abren desde (x, y altura, z) hasta 60·k cm (con k 1…12 llenan la plaza), cuatro
   chispitas y la palabra «¡TING!» pequeña que sube (con k ≥ 9, «¡DONG!»). Es luz: de noche se llama DESPUÉS de plazaRR(…) (fuera de la lista y del velo
   azul, antes de postFx); dentro de items o de fx sale apagado. */
function tingRR(t, t0, x, y, z, k = 1) { const a = t - t0; if (a < 0 || a > 1.1 || z - CAM.z < 20) return; const s = PS(z), p = PJ(x, -y, z), Rm = 60 * k * s; ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const u = (a - i * .13) / .82; if (u <= 0 || u >= 1) continue; const R = Rm * (1 - (1 - u) * (1 - u)); ctx.strokeStyle = `rgba(255,220,130,${(1 - u) * .22})`; ctx.lineWidth = Math.max(2, (5 + k * 1.1) * s * (1 - u * .5)); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.stroke(); ctx.strokeStyle = `rgba(255,${214 - i * 16},${110 - i * 20},${(1 - u) * (.95 - i * .2)})`; ctx.lineWidth = Math.max(.8, (1.6 + k * .35) * s * (1 - u * .6)); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.stroke(); }
  { const u = clamp(a / .5), d = (8 + 26 * sm(u)) * s * (1 + k * .12), L = (5 + k * .6) * s * (1 - u); if (u < 1) { ctx.strokeStyle = `rgba(255,250,214,${1 - u})`; ctx.lineWidth = Math.max(.8, 1.4 * s); for (let i = 0; i < 4; i++) { const an = PI / 4 + i * PI / 2, qx = p[0] + Math.cos(an) * d, qy = p[1] + Math.sin(an) * d; ctx.beginPath(); ctx.moveTo(qx - L, qy); ctx.lineTo(qx + L, qy); ctx.moveTo(qx, qy - L); ctx.lineTo(qx, qy + L); ctx.stroke(); }
      ctx.fillStyle = `rgba(255,252,230,${(1 - u) * .9})`; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(1, (3 + k * .5) * s * (1 - u)), 0, TAU); ctx.fill(); } }
  ctx.restore();
  { const P = toPx(p), txt = k >= 9 ? '¡DONG!' : '¡TING!', px = Math.max(2, Math.round(H / 300 * (1 + (k - 1) * .09))), w = txt.length * 6 * px, al = clamp(a / .08) * clamp((1.1 - a) / .3), yy = P[1] - (16 * s * U + 11 * px) - sm(a / 1.1) * (26 * s * U + 12 * px);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = al; pxText(ctx, txt, Math.round(P[0] - w / 2) + px, Math.round(yy) + px, px, '#1a1418'); pxText(ctx, txt, Math.round(P[0] - w / 2), Math.round(yy), px, k >= 9 ? '#fff3b0' : '#ffd84a'); ctx.restore(); T0(); } }
/* ---------- EL INSERTO DE LA CORONA DE SEVERINO (pantalla) ---------- */
/* un panel de marco negro que entra deslizándose por la derecha (o pantalla completa con o.full) con el primerísimo plano de lo alto de un reloj de bolsillo de
   oro: la caja, el cuello, LA CORONA (la ruedecita estriada) y la anilla, con un destello. a 0…1 (entrada y alfa), o.giro (ángulo: las estrías corren al dar
   cuerda), o.mano 0…1 (dos deditos naranjas de Pipa la pellizcan), o.x, o.y (centro del panel, 0…1), o.w (ancho del panel en milésimas de H: 560) */
function insertoCoronaRR(t, a, o = {}) { a = clamp(a); if (a < .01) return; const k = insK(), full = !!o.full, pw = full ? W : (o.w ?? 560) * k, ph = full ? H : pw * .86, e = sm(a), cx = full ? W / 2 : (o.x ?? .72) * W + (1 - e) * W * .5, cy = full ? H / 2 : (o.y ?? .4) * H, q = ph / 520, hw = pw / q / 2 + 4, giro = o.giro ?? 0, mano = clamp(o.mano ?? 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = full ? a : Math.min(1, a * 2.5);
  if (!full) { ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(cx - pw / 2 + 10 * k, cy - ph / 2 + 12 * k, pw, ph); ctx.fillStyle = '#0c0a10'; ctx.fillRect(cx - pw / 2 - 8 * k, cy - ph / 2 - 8 * k, pw + 16 * k, ph + 16 * k); }
  ctx.beginPath(); ctx.rect(cx - pw / 2, cy - ph / 2, pw, ph); ctx.clip(); ctx.translate(cx, cy); ctx.scale(q, q); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  /* el fondo: la plaza de noche, fuera de foco */
  let gr = ctx.createRadialGradient(-60, -60, 40, 0, 0, 460); gr.addColorStop(0, 'rgb(64,60,98)'); gr.addColorStop(1, 'rgb(20,18,36)'); ctx.fillStyle = gr; ctx.fillRect(-hw, -270, hw * 2, 540);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = `rgba(255,${200 + hsh(i, 31) * 40 | 0},${120 + hsh(i, 32) * 60 | 0},${.07 + hsh(i, 33) * .08})`; ctx.beginPath(); ctx.arc((hsh(i, 34) - .5) * hw * 2, (hsh(i, 35) - .5) * 420 - 40, 22 + hsh(i, 36) * 40, 0, TAU); ctx.fill(); }
  const O1 = 'rgb(252,228,146)', O2 = 'rgb(226,180,74)', O3 = 'rgb(176,124,40)', O4 = 'rgb(112,74,24)';
  /* la anilla (detrás): un aro grueso con su brillo */
  ctx.strokeStyle = O4; ctx.lineWidth = 40; ctx.beginPath(); ctx.arc(0, -150, 96, 0, TAU); ctx.stroke(); ctx.strokeStyle = O2; ctx.lineWidth = 31; ctx.beginPath(); ctx.arc(0, -150, 96, 0, TAU); ctx.stroke(); ctx.strokeStyle = O3; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, -150, 84, PI * .1, PI * .9); ctx.stroke(); ctx.strokeStyle = O1; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -150, 102, PI * 1.08, PI * 1.5); ctx.stroke();
  /* la caja del reloj (abajo), con su bisel y un trocito de esfera; y la pajarita roja de Severino asomando */
  gr = ctx.createLinearGradient(-300, 180, 300, 300); gr.addColorStop(0, O1); gr.addColorStop(.5, O2); gr.addColorStop(1, O3); ctx.fillStyle = O4; ctx.beginPath(); ctx.arc(0, 560, 372, 0, TAU); ctx.fill(); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 560, 364, 0, TAU); ctx.fill();
  ctx.fillStyle = O3; ctx.beginPath(); ctx.arc(0, 560, 318, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,244,226)'; ctx.beginPath(); ctx.arc(0, 560, 306, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,250,220,.7)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 560, 350, PI * 1.3, PI * 1.46); ctx.stroke();
  /* el cuello */
  gr = ctx.createLinearGradient(-44, 0, 44, 0); gr.addColorStop(0, O3); gr.addColorStop(.3, O1); gr.addColorStop(.6, O2); gr.addColorStop(1, O4); ctx.fillStyle = O4; ctx.fillRect(-48, 96, 96, 112); ctx.fillStyle = gr; ctx.fillRect(-42, 96, 84, 112); ctx.fillStyle = O4; ctx.fillRect(-58, 178, 116, 9); ctx.fillStyle = O2; ctx.fillRect(-56, 186, 112, 16);
  /* LA CORONA: un tambor estriado; las estrías corren con el giro */
  { const cw = 104, y0 = -14, y1 = 100; ctx.fillStyle = O4; ctx.beginPath(); ctx.roundRect(-cw - 5, y0 - 5, cw * 2 + 10, y1 - y0 + 10, 16); ctx.fill(); gr = ctx.createLinearGradient(-cw, 0, cw, 0); gr.addColorStop(0, O3); gr.addColorStop(.28, O1); gr.addColorStop(.55, O2); gr.addColorStop(1, O4); ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(-cw, y0, cw * 2, y1 - y0, 12); ctx.fill();
    ctx.save(); ctx.clip(); for (let i = 0; i < 30; i++) { const th = i / 30 * TAU + giro, c = Math.cos(th); if (c <= .05) continue; const xx = Math.sin(th) * cw; ctx.fillStyle = `rgba(104,66,20,${.75 * c})`; ctx.fillRect(xx - 3.4 * c, y0, 6.8 * c, y1 - y0); ctx.fillStyle = `rgba(255,244,190,${.7 * c})`; ctx.fillRect(xx + 3.4 * c, y0, 3 * c, y1 - y0); }
    ctx.fillStyle = 'rgba(255,250,214,.35)'; ctx.fillRect(-cw, y0, cw * 2, 9); ctx.fillStyle = 'rgba(90,56,16,.45)'; ctx.fillRect(-cw, y1 - 11, cw * 2, 11); ctx.restore(); }
  /* el destello */
  { const d = 34 + 12 * Math.sin(t * 3.1), gx = -66, gy = 6; ctx.strokeStyle = 'rgba(255,255,240,.95)'; ctx.lineWidth = 4.4; ctx.beginPath(); ctx.moveTo(gx - d, gy); ctx.lineTo(gx + d, gy); ctx.moveTo(gx, gy - d); ctx.lineTo(gx, gy + d); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx - d * .4, gy - d * .4); ctx.lineTo(gx + d * .4, gy + d * .4); ctx.moveTo(gx + d * .4, gy - d * .4); ctx.lineTo(gx - d * .4, gy + d * .4); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc(gx, gy, 6, 0, TAU); ctx.fill(); }
  /* los dos deditos naranjas de Pipa, que la pellizcan por los lados */
  if (mano > .01) { const off = (1 - sm(mano)) * 300, dedo = (x0, y0, x1, y1) => { ctx.strokeStyle = cssc(PXK); ctx.lineWidth = 98; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = 'rgb(255,160,40)'; ctx.lineWidth = 84; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = 'rgb(222,120,30)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(x0 + 26, y0 + 22); ctx.lineTo(x1 + 20, y1 + 26); ctx.stroke(); ctx.strokeStyle = 'rgba(255,214,140,.9)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(lerp(x0, x1, .45) - 16, lerp(y0, y1, .45) - 22); ctx.lineTo(lerp(x0, x1, .86) - 12, lerp(y0, y1, .86) - 24); ctx.stroke(); };
    const w = Math.sin(giro * 2) * 5; dedo(-hw - 220 - off, 300 + off * .4, -150 - off + w, 52); dedo(hw + 220 + off, 330 + off * .4, 150 + off + w, 40); }
  ctx.restore(); T0(); }

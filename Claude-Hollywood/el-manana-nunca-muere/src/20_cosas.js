/* =====================================================================
   EL MAÑANA NUNCA MUERE · LAS COSAS DE LA PELÍCULA (sufijo MN) · en coordenadas del mundo (cm, altura y hacia arriba) salvo «pantalla»
   · los aviones de papel: avionMN (mundo), avionPantMN (pantalla), bandadaPantMN (hasta tres mil a la vez) y el inserto de los
     pliegues (plieguesPantMN);
   · el formulario 7-B: formularioMN (en una mesa) y formularioPantMN (el inserto, con sus sellos y su «FALTA FIRMA»);
   · el reloj de fichar con sus tarjeteros (relojFicharMN) y la tarjeta en pantalla (tarjetaPantMN: «MAÑANA · 8:00»);
   · la bocina de megafonía (bocinaMN) y el tubo neumático (tuboMN);
   · la silla de Dirección (sillaDireccionMN), la foto de la fiesta (fotoFiestaPantMN) y el charco de tóner con el pico de la Copia
     (charcoMN).
   Lo que se pinta en la carga vive en MNX. Los dibujos de pantalla van en px de dispositivo; k = insK() = H / 1000.
   ===================================================================== */
const MNX = {};
/* los cinco papeles del formulario (o.col): blanco, crema, rosa pálido, azul pálido y amarillo pálido */
const PAPEL_MN = [[249, 247, 240], [246, 234, 204], [248, 216, 222], [210, 226, 244], [250, 240, 182]];
const TINTA_MN = { morada: [112, 58, 168], azul: [52, 70, 150], roja: [196, 44, 50], boli: [38, 52, 120], gris: [150, 152, 162] };

/* =========================== LOS AVIONES DE PAPEL =========================== */
/* El avión es un dardo clásico en 3D pequeñito (largo 1; X hacia el morro, Y hacia arriba, Z hacia el ala izquierda): dos alas con un poco de
   diedro y la quilla debajo. Se gira (alabeo, cabeceo, rumbo), se mira desde arriba con un ángulo `elev` y se pinta cara a cara, de lejos a
   cerca, con su sombra propia: por eso sirve igual posado en una mesa, cruzando la oficina o en primer plano.
   avionPxMN(X, Y, L, o): el núcleo, en px de dispositivo. (X, Y) el centro, L el largo en px. o.rumbo (0 = vuela hacia la derecha; π/2 = se
   aleja), o.cabeceo (morro arriba), o.alabeo, o.elev (desde cuánto arriba se mira; negativo = desde abajo), o.rot (giro en pantalla),
   o.dir (−1: en espejo, vuela hacia la izquierda), o.col (0…4), o.a (alfa), o.tinta (0…1: los renglones y los pliegues; por defecto según el tamaño) */
const AVION_MN = { N: [.5, 0, 0], T: [-.5, 0, 0], L: [-.5, .085, .34], R: [-.5, .085, -.34], Kf: [.04, -.14, 0], K: [-.5, -.2, 0], l: [-.5, .0325, .13], r: [-.5, .0325, -.13] };
function avionPxMN(X, Y, L, o = {}) { if (L < .6) return; const a = o.a ?? 1; if (a <= .01) return;
  const ru = o.rumbo ?? .3, cb = o.cabeceo ?? 0, al = o.alabeo ?? 0, el = o.elev ?? .55, rot = o.rot ?? 0, dir = o.dir ?? 1;
  const cr = Math.cos(ru), sr = Math.sin(ru), cc = Math.cos(cb), sc = Math.sin(cb), ca = Math.cos(al), sa = Math.sin(al), ce = Math.cos(el), se = Math.sin(el), c2 = Math.cos(rot), s2 = Math.sin(rot);
  /* modelo → pantalla: [x px, y px, fondo] */
  const P = ([mx, my, mz]) => { const y1 = my * ca - mz * sa, z1 = my * sa + mz * ca, x2 = mx * cc - y1 * sc, y2 = mx * sc + y1 * cc, wx = x2 * cr - z1 * sr, wz = x2 * sr + z1 * cr, sx = wx * dir, sy = -(y2 * ce + wz * se);
    return [X + (sx * c2 - sy * s2) * L, Y + (sx * s2 + sy * c2) * L, wz * ce - y2 * se]; };
  const M = AVION_MN, N = P(M.N), T = P(M.T), WL = P(M.L), WR = P(M.R), Kf = P(M.Kf), K = P(M.K);
  const col = PAPEL_MN[(((o.col ?? 0) % 5) + 5) % 5], det = o.tinta ?? clamp((L - 14) / 26);
  /* la luz viene de arriba a la izquierda: cada cara se aclara u oscurece según hacia dónde mira (su normal, ya girada) */
  const cara = (A, B, C) => { const ux = B[0] - A[0], uy = B[1] - A[1], vx = C[0] - A[0], vy = C[1] - A[1]; return ux * vy - uy * vx; };
  const caras = [
    { p: [N, T, WL], z: (N[2] + T[2] + WL[2]) / 3, ala: 1, lado: cara(N, T, WL) * dir },
    { p: [N, T, WR], z: (N[2] + T[2] + WR[2]) / 3, ala: -1, lado: -cara(N, T, WR) * dir },
    { p: [N, Kf, K, T], z: (N[2] + K[2] + T[2] + Kf[2]) / 4 + .012, ala: 0, lado: 1 }];
  caras.sort((p, q) => q.z - p.z);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const borde = cssc(shc(col, -.36), .8), lw = Math.max(.6, L * .0075);
  for (const F of caras) { const arriba = F.lado > 0;   /* se ve la cara de arriba del ala (o la de abajo, en sombra) */
    const k = F.ala === 0 ? -.2 : arriba ? (F.ala * al > 0 ? -.03 : .05) + (F.ala > 0 ? -.035 : .02) : -.24;
    const tono = kk => cssc(kk < 0 ? mixc(col, [146, 148, 178], -kk * 1.35) : shc(col, kk));
    if (L > 36 && F.ala) { const m = [(N[0] + T[0]) / 2, (N[1] + T[1]) / 2], q = F.p[2], g = ctx.createLinearGradient(m[0], m[1], q[0], q[1]); g.addColorStop(0, tono(k - .07)); g.addColorStop(.5, tono(k)); g.addColorStop(1, tono(k + .045)); ctx.fillStyle = g; } else ctx.fillStyle = tono(k);
    ctx.beginPath(); F.p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill();
    if (L > 9) { ctx.strokeStyle = borde; ctx.lineWidth = lw; ctx.stroke(); }
    if (F.ala && det > .02) { const s = F.ala;   /* el doblez interior del ala y los renglones grises del formulario */
      const i0 = P(s > 0 ? M.l : M.r); ctx.strokeStyle = cssc(shc(col, -.3), .5 * det); ctx.lineWidth = lw * .9; ctx.beginPath(); ctx.moveTo(N[0], N[1]); ctx.lineTo(i0[0], i0[1]); ctx.stroke();
      if (arriba) { ctx.strokeStyle = cssc(TINTA_MN.gris, .5 * det); ctx.lineWidth = Math.max(.6, L * .0065); ctx.beginPath();
        for (const [x, f0, f1] of [[-.42, .5, .92], [-.33, .5, .8], [-.24, .5, .9], [-.15, .5, .74], [-.06, .5, .88], [.03, .5, .8]]) { const zm = .34 * (.5 - x), z0 = Math.max(.05, zm * f0 * .86), z1 = zm * f1 * .86, a0 = P([x, .25 * z0, s * z0]), a1 = P([x, .25 * z1, s * z1]); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); } ctx.stroke(); } } }
  /* el canal del centro, entre las dos alas */
  if (L > 9) { ctx.strokeStyle = cssc(shc(col, -.45), .7); ctx.lineWidth = lw * 1.1; ctx.beginPath(); ctx.moveTo(N[0], N[1]); ctx.lineTo(T[0], T[1]); ctx.stroke(); }
  ctx.restore(); T0(); }
/* un avión de papel en el mundo (25 cm × k), con su centro en (x, altura y, z). o.rot (rumbo: 0 = hacia la derecha, π/2 = se aleja, −π/2 = viene),
   o.cabeceo, o.alabeo, o.col (0…4), o.posado (en el suelo o en una mesa: apoyado en la quilla y en un ala, con su sombra), o.a */
function avionMN(x, y, z, k = 1, o = {}) { const Q = cosaPxRR(x, y, z, k); if (!Q) return; const L = 25 * Q.u, pos = !!o.posado;
  const dy = -CAM.y - (y || 0), dz = Math.max(20, z - CAM.z); let el = Math.atan2(dy, dz); el = el >= 0 ? clamp(el, .3, 1.2) : Math.min(el, -.3);
  if (pos) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(30,26,40,${.26 * (o.a ?? 1)})`; ctx.beginPath(); ctx.ellipse(Q.X + L * .04, Q.Y + L * .02, L * .46, L * .46 * Math.max(.16, Math.sin(el) * .62), 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
  avionPxMN(Q.X, Q.Y - (pos ? L * .1 : 0), L, { rumbo: o.rot ?? 0, cabeceo: (o.cabeceo ?? 0) + (pos ? -.06 : 0), alabeo: (o.alabeo ?? 0) + (pos ? .42 * (hsh(x * .37, z * .11) < .5 ? 1 : -1) : 0), elev: el, col: o.col, a: o.a }); }
/* lo mismo en pantalla: centro (cx, cy) en px, s = el largo en px, rot = giro en pantalla (0 = horizontal; positivo, morro abajo).
   o.dir (−1 vuela hacia la izquierda), o.rumbo (por defecto .3: tres cuartos), o.elev (.55), o.alabeo, o.cabeceo, o.col, o.a */
function avionPantMN(cx, cy, s, rot = 0, o = {}) { avionPxMN(cx, cy, s, { ...o, rot: (o.dir ?? 1) < 0 ? -rot : rot }); }
/* UNA BANDADA en pantalla: n aviones (hasta 3000) que van saliendo desde t0 del rectángulo o.de = [x0, y0, x1, y1] (en 0…1 de la pantalla), primero
   uno, luego decenas, luego todos (tardan o.dur segundos en salir), con rumbo medio o.hacia = [dx, dy] (su largo es la velocidad: 1 = normal).
   Cada uno planea a su aire: sube y baja (el cabeceo le sigue), alabea y lo mece el viento; todo es función de t. Tamaños como en un cielo de
   verdad: muchísimos muy lejos (dos trazos de un píxel), muchos lejos (dos triángulos), bastantes a media distancia (tres: las dos alas y la quilla), todos pintados de una vez por color, y
   unos pocos cerca, con sus pliegues y sus renglones (avionPxMN). o.prof (0…1: 0 todos lejos, 1 más cercanos), o.seed, o.a, o.max (largo en px/k
   del más cercano: 130), o.min (6,5), o.fin (segundos: a partir de esa edad se desvanecen).
   Lo que no cambia de un cuadro a otro (cuándo sale cada uno, su tamaño, su vaivén, su color) se calcula una vez por juego de opciones (BANDADA_MN) */
const BANDADA_MN = new Map();
function bandadaTablaMN(n, seed, prof, mn, mx, dur) { const key = [n, seed, prof, mn, mx, dur].join('|'); let T = BANDADA_MN.get(key); if (T) return T; if (BANDADA_MN.size > 16) BANDADA_MN.clear();
  const al = lerp(4.2, 1.25, prof), base = 1 - Math.pow(mn / mx, al); T = new Float32Array(n * 12);
  for (let i = 0, q = 0; i < n; i++, q += 12) { const h1 = hsh(i, seed), h2 = hsh(i, seed + 1.7), h3 = hsh(i, seed + 3.1), h4 = hsh(i, seed + 5.3), ab = (h3 - .5) * .5;
    T[q] = dur * Math.pow(i / n, .45); T[q + 1] = mn * Math.pow(1 - h1 * base, -1 / al); T[q + 2] = .8 + .4 * h4; T[q + 3] = 1.1 + h3 * 1.3; T[q + 4] = h2 * TAU; T[q + 5] = .35 + .5 * h4; T[q + 6] = Math.cos(ab); T[q + 7] = Math.sin(ab); T[q + 8] = h2; T[q + 9] = h4; T[q + 10] = h3 < .56 ? 0 : 1 + Math.floor(h4 * 4) % 4; T[q + 11] = h1; }
  BANDADA_MN.set(key, T); return T; }
function bandadaPantMN(t, t0, o = {}) { const n = Math.min(3000, Math.round(o.n ?? 300)), age0 = t - t0; if (age0 <= 0 || n <= 0) return;
  const k = insK(), dur = Math.max(.01, o.dur ?? 4), de = o.de || [.4, .4, .6, .6], hv = o.hacia || [-1, -.22], hm = Math.hypot(hv[0], hv[1]) || 1, ux = hv[0] / hm, uy = hv[1] / hm, A = o.a ?? 1, fin = o.fin ?? 0;
  const T = bandadaTablaMN(n, o.seed ?? 7, clamp(o.prof ?? .5), o.min ?? 6.5, o.max ?? 130, dur), u0 = 6 * Math.max(1, k), u1 = 9 * Math.max(1, k), u2 = 27 * Math.max(1, k), c11 = Math.cos(1.1), s11 = Math.sin(1.1);
  const B = [], R = []; for (let j = 0; j < 15; j++) B.push([]); for (let j = 0; j < 10; j++) R.push([]); const grandes = [], x0 = de[0] * W, xw = (de[2] - de[0]) * W, y0 = de[1] * H, yh = (de[3] - de[1]) * H;
  for (let i = 0, q = 0; i < n; i++, q += 12) { const age = age0 - T[q]; if (age <= 0) break; const fa = fin ? clamp(1 - (age - fin) / 1.2) : 1; if (fa <= 0) continue;
    const s = T[q + 1] * k, v = (64 * k + s * 2.2) * hm * T[q + 2], w = T[q + 3], fase = w * age + T[q + 4], amp = s * T[q + 5], sal = age < .35 ? age / .35 : 1, osc = Math.sin(fase), cosf = Math.cos(fase), dosc = cosf * w * amp;
    /* la deriva: cada uno se abre un poco en abanico; la perpendicular lleva el sube y baja, y el viento los mece a todos */
    const dxn = ux * T[q + 6] - uy * T[q + 7], dyn = ux * T[q + 7] + uy * T[q + 6], vien = Math.sin(t * .31 + T[q + 8] * 9) * s * .9 * sal;
    const x = x0 + xw * T[q + 8] + dxn * v * age - dyn * amp * osc + vien, y = y0 + yh * T[q + 9] + dyn * v * age + dxn * amp * osc - s * .2 * sal * (osc * .6 + cosf * .8);
    if (x < -s || x > W + s || y < -s || y > H + s) continue;
    const vx = dxn * v - dyn * dosc, vy = dyn * v + dxn * dosc, vm = Math.hypot(vx, vy) || 1, L = s * (.35 + .65 * sal), c = T[q + 10], bk = .5 + .5 * (osc * c11 + cosf * s11);
    if (L < u2) { const ex = vx / vm * L * .62, ey = vy / vm * L * .62, sg = ex > 0 ? 1 : -1, nx = ey * sg, ny = -ex * sg, nx0 = x + ex, ny0 = y + ey, tx = x - ex, ty = y - ey, f1 = .3 + .3 * bk, f2 = .46 - .3 * bk;   /* (nx, ny) mira hacia arriba: el ala de arriba, clara; la de abajo, en sombra */
      if (L < u0) { R[c * 2].push(nx0, ny0, tx + nx * f1, ty + ny * f1); R[c * 2 + 1].push(nx0, ny0, tx - nx * f2, ty - ny * f2); }   /* muy lejos: dos trazos de un píxel */
      else if (L < u1) { B[c * 3].push(nx0, ny0, tx, ty, tx + nx * f1, ty + ny * f1); B[c * 3 + 2].push(nx0, ny0, tx, ty, tx - nx * f2, ty - ny * f2); }
      else { const kx = tx - nx * f2 * .5 + ex * .5, ky = ty - ny * f2 * .5 + ey * .5; B[c * 3].push(nx0, ny0, tx, ty, tx + nx * f1, ty + ny * f1); B[c * 3 + 1].push(nx0, ny0, tx, ty, tx - nx * f2, ty - ny * f2); B[c * 3 + 2].push(nx0, ny0, tx, ty, kx - nx * .16, ky - ny * .16); } }
    else grandes.push([s, x, y, L, Math.atan2(vy, vx), bk - .5, c, fa * Math.min(1, age / .2), T[q + 11], vx]); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A; ctx.lineWidth = 1; ctx.lineCap = 'butt';
  for (let j = 0; j < 10; j++) { const b = R[j]; if (!b.length) continue; ctx.strokeStyle = cssc(j & 1 ? mixc(PAPEL_MN[j >> 1], [150, 150, 180], .3) : PAPEL_MN[j >> 1]); ctx.beginPath(); for (let q = 0; q < b.length; q += 4) { ctx.moveTo(b[q], b[q + 1]); ctx.lineTo(b[q + 2], b[q + 3]); } ctx.stroke(); }
  for (let j = 0; j < 15; j++) { const b = B[j]; if (!b.length) continue; const col = PAPEL_MN[(j / 3) | 0], m = j % 3; ctx.fillStyle = cssc(m === 0 ? col : mixc(col, [150, 150, 180], m === 1 ? .12 : .34)); ctx.beginPath(); for (let q = 0; q < b.length; q += 6) { ctx.moveTo(b[q], b[q + 1]); ctx.lineTo(b[q + 2], b[q + 3]); ctx.lineTo(b[q + 4], b[q + 5]); } ctx.fill(); }
  ctx.restore(); T0();
  grandes.sort((p, q) => p[0] - q[0]);
  for (const [, x, y, L, th, bk, c, fa, h1, vx] of grandes) { const izq = vx < 0; avionPxMN(x, y, L, { rot: izq ? th - PI : th, dir: izq ? -1 : 1, rumbo: .22 + h1 * .3, elev: .42 + h1 * .3, alabeo: bk, col: c, a: A * fa }); } }
/* =========================== EL FORMULARIO 7-B =========================== */
/* un sello de tinta redondo (dos aros, el rótulo y una estrella), pintado una vez en su lienzo (220 px), con sus calvas de tinta */
function selloTintaMN(txt, col, sub = 'SINERGIA') { const key = 'sello|' + txt + '|' + col; if (MNX[key]) return MNX[key]; const c = mk(220, 220), g = c.getContext('2d'), r = 100; g.translate(110, 110);
  g.strokeStyle = cssc(col, .88); g.fillStyle = cssc(col, .9); g.lineWidth = r * .09; g.beginPath(); g.arc(0, 0, r * .94, 0, TAU); g.stroke(); g.lineWidth = r * .035; g.beginPath(); g.arc(0, 0, r * .78, 0, TAU); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${r * .36}px "Space Mono", monospace`; g.fillText(txt, 0, -r * .02, r * 1.42); g.font = `700 ${r * .19}px "Space Mono", monospace`; g.fillText(sub, 0, -r * .4, r * 1.1); g.fillText('★ 30 ★', 0, r * .42);
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 22; i++) { g.globalAlpha = .55; g.beginPath(); g.arc((hsh(i, 3.3 + txt.length) - .5) * 2 * r, (hsh(i, 7.1) - .5) * 2 * r, r * (.02 + hsh(i, 9) * .06), 0, TAU); g.fill(); }
  MNX[key] = c; return c; }
/* un tampón rectangular («FALTA FIRMA», «MAÑANA · 8:00»): doble recuadro y letras gordas, pintado una vez en su lienzo (w px de ancho). Si el texto
   acaba en «______», en lugar de la última palabra queda una raya (el hueco). c.hora = [x0, x1] (en 0…1 del ancho): dónde cae la última palabra */
function tamponMN(txt, col, w = 520, o = {}) { const key = 'tampon|' + txt + '|' + col + '|' + (o.alto ?? ''); if (MNX[key]) return MNX[key]; const h = Math.round(w * (o.alto ?? .3)), c = mk(w, h), g = c.getContext('2d'), r = mulberry32(txt.length * 131 + 7);
  g.strokeStyle = cssc(col, .9); g.fillStyle = cssc(col, .92); g.lineWidth = h * .07; g.beginPath(); g.roundRect(h * .06, h * .06, w - h * .12, h * .88, h * .1); g.stroke(); g.lineWidth = h * .022; g.beginPath(); g.roundRect(h * .17, h * .17, w - h * .34, h * .66, h * .05); g.stroke();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `${h * .56}px "Bebas Neue", sans-serif`; const hueco = txt.endsWith('______'), i0 = txt.lastIndexOf(' ') + 1, pre = txt.slice(0, i0), fin = hueco ? '8:00' : txt.slice(i0), wp = g.measureText(pre).width, wf = g.measureText(fin).width, k = Math.min(1, (w - h * .56) / (wp + wf)), x0 = (w - (wp + wf) * k) / 2;
  g.save(); g.translate(x0, h * .54); g.scale(k, 1); g.fillText(pre, 0, 0); if (hueco) g.fillRect(wp, h * .2, wf, h * .05); else g.fillText(fin, wp, 0); g.restore(); c.hora = [(x0 + wp * k) / w, (x0 + (wp + wf) * k) / w];
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { g.globalAlpha = .25 + r() * .5; g.beginPath(); g.arc(r() * w, r() * h, .6 + r() * r() * h * .035, 0, TAU); g.fill(); } for (let i = 0; i < 7; i++) { g.globalAlpha = .18; g.fillRect(0, r() * h, w, 1 + r() * 2); }
  MNX[key] = c; return c; }
/* la hoja: el anverso impreso (MNX.form, 600 × 849) y el dorso (MNX.dorso: se transparenta el impreso, al revés) */
function formPaintMN() { if (MNX.form) return; const Wf = 600, Hf = 849, r = mulberry32(772);
  const papel = (col) => { const c = mk(Wf, Hf), g = c.getContext('2d'); g.fillStyle = cssc(col); g.fillRect(0, 0, Wf, Hf); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '120,116,100'},${.03 + r() * .05})`; g.fillRect(r() * Wf, r() * Hf, 1 + r() * 2.4, 1); } return [c, g]; };
  const [c, g] = papel([248, 246, 238]), tin = 'rgb(58,60,72)', gris = 'rgb(168,170,178)';
  g.fillStyle = tin; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = '54px "Bebas Neue", sans-serif'; g.fillText('SINERGIA S.A.', 44, 92); g.font = '700 13px "Space Mono", monospace'; g.fillText('TORRE CENTRAL · CIUDAD REJILLA', 46, 112);
  g.lineWidth = 4; g.strokeStyle = tin; g.strokeRect(438, 40, 118, 78); g.font = '64px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('7-B', 497, 102);
  g.fillRect(44, 132, 512, 4); g.textAlign = 'left'; g.font = '700 27px "Space Mono", monospace'; g.fillText('FORMULARIO 7-B', 44, 176); g.font = '700 21px "Space Mono", monospace'; g.fillText('CESE DE ACTIVIDAD', 44, 206);
  g.font = '13px "Space Mono", monospace'; g.fillStyle = 'rgb(96,98,110)'; [['Planta:', '30', 44], ['Departamento:', 'SELLADO', 190], ['Afecta a:', 'TODOS', 420]].forEach(([a, b, x]) => { g.fillText(a, x, 240); const w = g.measureText(a).width; g.fillStyle = tin; g.font = '700 13px "Space Mono", monospace'; g.fillText(b, x + w + 8, 240); g.fillStyle = 'rgb(96,98,110)'; g.font = '13px "Space Mono", monospace'; });
  g.fillStyle = 'rgb(140,142,152)'; g.fillRect(44, 250, 512, 1.5);
  /* los renglones: un texto que nadie ha leído nunca */
  for (let i = 0; i < 9; i++) { const y = 282 + i * 25; let x = 44; while (x < 540) { const w = 18 + r() * 70; if (x + w > 556) break; g.fillStyle = gris; g.fillRect(x, y, w, 7); x += w + 9; if (i % 3 === 2 && x > 300) break; } }
  /* las tres casillas de sello */
  MNX.formBox = []; ['1 · REGISTRO', '2 · CONFORME', '3 · SALIDA'].forEach((s, i) => { const x = 62 + i * 168, y = 530; g.strokeStyle = 'rgb(120,122,134)'; g.lineWidth = 2.5; g.setLineDash([7, 5]); g.strokeRect(x, y, 140, 140); g.setLineDash([]); g.fillStyle = 'rgb(120,122,134)'; g.font = '700 12px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText(s, x + 70, y + 160); MNX.formBox.push([x + 70, y + 70, 62]); });
  /* la firma: la línea vacía */
  g.textAlign = 'left'; g.fillStyle = tin; g.font = '700 20px "Space Mono", monospace'; g.fillText('Dirección:', 44, 762); g.fillRect(186, 764, 370, 2.5); g.font = '11px "Space Mono", monospace'; g.fillStyle = 'rgb(120,122,134)'; g.fillText('(firma y sello de quien manda)', 300, 782);
  g.fillText('Mod. 7-B · Ejemplar para Dirección · NO DOBLAR', 44, 818); MNX.formFirma = [371, 742];
  MNX.form = c;
  const [d, gd] = papel([246, 244, 236]); gd.save(); gd.globalAlpha = .07; gd.translate(Wf, 0); gd.scale(-1, 1); gd.drawImage(c, 0, 0); gd.restore(); MNX.dorso = d;
  /* una versión pequeña de cada cara para los pliegues y la mesa */
  MNX.formS = mk(150, 212); MNX.formS.getContext('2d').drawImage(c, 0, 0, 150, 212); }
LOAD_MO.push(['Imprimiendo el formulario 7-B…', () => formPaintMN()]);
/* la letra a mano (boli azul): txt hasta el carácter n, centrada en (0, 0) del contexto */
function manoMN(g, txt, px, frac = 1, col = TINTA_MN.boli) { const n = Math.round(clamp(frac) * txt.length); g.font = `700 ${px}px "Caveat", cursive`; g.textAlign = 'left'; g.textBaseline = 'middle'; const w = g.measureText(txt).width; g.fillStyle = cssc(col, .92); g.fillText(txt.slice(0, n), -w / 2, 0); return [w, g.measureText(txt.slice(0, n)).width - w / 2]; }
/* EL INSERTO DEL 7-B (pantalla). o.sellos (0…3, con decimales: el sello que está entrando cae de golpe), o.pendiente / o.falta (0…1: el tampón rojo
   sobre la línea de firma), o.dorso (el texto a mano del reverso: se ve el reverso) con o.escribe (0…1), o.a, o.x, o.y (centro, en 0…1), o.w (ancho
   en px/k: 470), o.rot. Devuelve { x, y, w, h, rot } en px */
function formularioPantMN(t, o = {}) { if (!MNX.form) formPaintMN(); const a = o.a ?? 1, k = insK(), w = (o.w ?? 470) * k, h = w * 849 / 600, x = (o.x ?? .5) * W, y = (o.y ?? .5) * H, rot = o.rot ?? -.035, u = w / 600; if (a <= .01) return { x, y, w, h, rot };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(10,10,20,.35)'; ctx.fillRect(-w / 2 + w * .02, -h / 2 + w * .028, w, h); ctx.imageSmoothingEnabled = true;
  const golpe = e => { const q = clamp(e); return [lerp(1.7, 1, q * q), clamp(q * 2.5)]; };
  if (o.dorso) { ctx.drawImage(MNX.dorso, -w / 2, -h / 2, w, h); ctx.save(); ctx.translate(0, -h * .12); ctx.rotate(-.04); const [tw, pen] = manoMN(ctx, String(o.dorso), w * .135, o.escribe ?? 1);
      const e = clamp(o.escribe ?? 1); if (e > 0 && e < 1) { ctx.fillStyle = 'rgb(30,40,96)'; ctx.beginPath(); ctx.moveTo(pen + w * .01, w * .02); ctx.lineTo(pen + w * .055, -w * .1); ctx.lineTo(pen + w * .075, -w * .085); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  else { ctx.drawImage(MNX.form, -w / 2, -h / 2, w, h); const ns = clamp(o.sellos ?? 0, 0, 3), TX = ['REGISTRADO', 'CONFORME', 'TRAMITADO'];
    for (let i = 0; i < 3 && i < ns; i++) { const [bx, by, br] = MNX.formBox[i], [sc, al] = golpe(ns - i); ctx.save(); ctx.translate((bx - 300) * u, (by - 424.5) * u); ctx.rotate([-.12, .07, -.05][i]); ctx.scale(sc, sc); ctx.globalAlpha = a * al; const S = selloTintaMN(TX[i], i === 1 ? TINTA_MN.azul : TINTA_MN.morada), sw = br * u * 2.2; ctx.drawImage(S, -sw / 2, -sw / 2, sw, sw); ctx.restore(); }
    const pf = clamp(o.falta ?? 0), pp = clamp(o.pendiente ?? 0);
    if (pf > 0 || pp > 0) { const T = tamponMN(pf > 0 ? 'FALTA FIRMA' : 'PENDIENTE DE FIRMA', TINTA_MN.roja, 520, { alto: pf > 0 ? .3 : .22 }), [sc, al] = golpe(Math.max(pf, pp)), tw = w * (pf > 0 ? .62 : .74), th = tw * T.height / T.width; ctx.save(); ctx.translate((MNX.formFirma[0] - 300) * u, (MNX.formFirma[1] - 424.5) * u); ctx.rotate(-.13); ctx.scale(sc, sc); ctx.globalAlpha = a * al; ctx.drawImage(T, -tw / 2, -th / 2, tw, th); ctx.restore(); } }
  ctx.restore(); T0(); return { x, y, w, h, rot }; }
/* un formulario sobre una mesa: una hoja A4 tumbada en (x, altura y, z), con su cabecera, sus renglones y sus tres casillas. o.sellos (0…3),
   o.falta (el tampón rojo cruzado), o.dorso (por detrás: una línea a mano), o.col (0…4 el papel), o.rot (girada sobre la mesa, en radianes) */
function formularioMN(x, y, z, k = 1, o = {}) { if (z - 16 * k - CAM.z < 12) return; const hw = 10.5 * k, hd = 14.85 * k, rt = o.rot ?? 0, cr = Math.cos(rt), sr = Math.sin(rt);
  const Q = (u, v) => { const lx = (u - .5) * 2 * hw, lz = (.5 - v) * 2 * hd; return PJ(x + lx * cr - lz * sr, -y, z + lx * sr + lz * cr); }, quad = (u0, v0, u1, v1) => { ctx.beginPath(); [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].forEach(([u, v], i) => { const p = Q(u, v); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); };
  const col = PAPEL_MN[(((o.col ?? 0) % 5) + 5) % 5], s = PS(z);
  ctx.fillStyle = 'rgba(30,26,40,.22)'; { ctx.beginPath(); [[-.03, .03], [1.04, .03], [1.04, 1.05], [-.03, 1.05]].forEach(([u, v], i) => { const p = Q(u, v); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.fill(); }
  ctx.fillStyle = cssc(col); quad(0, 0, 1, 1); ctx.fill(); ctx.strokeStyle = cssc(shc(col, -.25), .8); ctx.lineWidth = Math.max(.5 / U, .12 * s); ctx.stroke();
  if (o.dorso) { ctx.strokeStyle = cssc(TINTA_MN.boli, .85); ctx.lineWidth = Math.max(.7 / U, .5 * s * k); ctx.beginPath(); for (let i = 0; i <= 14; i++) { const p = Q(.2 + i * .043, .34 + Math.sin(i * 1.9) * .018); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); return; }
  ctx.fillStyle = 'rgba(58,60,72,.9)'; quad(.07, .05, .6, .1); ctx.fill(); quad(.73, .045, .93, .14); ctx.fill(); quad(.07, .16, .93, .168); ctx.fill();
  ctx.fillStyle = 'rgba(160,162,172,.9)'; for (let i = 0; i < 7; i++) { quad(.07, .25 + i * .05, i % 3 === 2 ? .6 : .93, .262 + i * .05); ctx.fill(); }
  const ns = Math.round(clamp(o.sellos ?? 0, 0, 3)); for (let i = 0; i < 3; i++) { const u0 = .1 + i * .28; ctx.strokeStyle = 'rgba(120,122,134,.9)'; ctx.lineWidth = Math.max(.5 / U, .22 * s * k); quad(u0, .63, u0 + .23, .79); ctx.stroke();
    if (i < ns) { ctx.fillStyle = cssc(i === 1 ? TINTA_MN.azul : TINTA_MN.morada, .8); const c0 = Q(u0 + .115, .71), rr = Math.max(.8 / U, 1.9 * s * k); ctx.beginPath(); ctx.ellipse(c0[0], c0[1], rr, rr * .6, 0, 0, TAU); ctx.fill(); } }
  ctx.fillStyle = 'rgba(58,60,72,.9)'; quad(.3, .895, .93, .9); ctx.fill();
  if (o.falta) { ctx.strokeStyle = cssc(TINTA_MN.roja, .9); ctx.lineWidth = Math.max(.8 / U, .55 * s * k); ctx.beginPath(); [[.3, .9], [.9, .82], [.92, .9], [.32, .98]].forEach(([u, v], i) => { const p = Q(u, v); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.stroke(); } }
/* =========================== LA TARJETA DE FICHAR (pantalla) =========================== */
/* la cartulina (440 × 900): cabecera, la columna de días con su sello de entrada y de salida, todos iguales, y el hueco de «próxima jornada» */
function tarjetaPaintMN(n = 48) { const key = 'tarjeta|' + n; if (MNX[key]) return MNX[key]; const Wc = 440, Hc = 900, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(4800 + n);
  g.beginPath(); g.moveTo(18, 0); g.lineTo(Wc - 64, 0); g.lineTo(Wc, 64); g.lineTo(Wc, Hc - 18); g.quadraticCurveTo(Wc, Hc, Wc - 18, Hc); g.lineTo(18, Hc); g.quadraticCurveTo(0, Hc, 0, Hc - 18); g.lineTo(0, 18); g.quadraticCurveTo(0, 0, 18, 0); g.closePath(); g.clip();
  const gr = g.createLinearGradient(0, 0, Wc, Hc); gr.addColorStop(0, 'rgb(247,235,204)'); gr.addColorStop(1, 'rgb(238,222,186)'); g.fillStyle = gr; g.fillRect(0, 0, Wc, Hc);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,250,230' : '150,120,80'},${.04 + r() * .06})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 4, 1); }
  /* el manoseo: el borde de abajo, más oscuro, y la huella del pulgar */
  { const m = g.createLinearGradient(0, Hc - 120, 0, Hc); m.addColorStop(0, 'rgba(150,120,80,0)'); m.addColorStop(1, 'rgba(150,120,80,.16)'); g.fillStyle = m; g.fillRect(0, Hc - 120, Wc, 120); }
  const tin = 'rgb(62,58,66)', raya = 'rgba(176,84,66,.75)';
  g.fillStyle = tin; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = '60px "Bebas Neue", sans-serif'; g.fillText('SINERGIA S.A.', 28, 78); g.font = '700 25px "Space Mono", monospace'; g.fillText('BECARIA N.º ' + n, 28, 114); g.font = '13px "Space Mono", monospace'; g.fillStyle = 'rgb(110,100,96)'; g.fillText('TARJETA DE FICHAR · ENERO', 28, 138);
  /* la tabla: DÍA · ENTRADA · SALIDA */
  const X = [28, 128, 270, 412], Y0 = 154, RH = 46, DIAS = ['L 28', 'M 29', 'X 30', 'J 31', 'V 1', 'L 4', 'M 5', 'X 6', 'J 7', 'V 8'];
  g.fillStyle = 'rgba(176,84,66,.14)'; g.fillRect(X[0], Y0, X[3] - X[0], 30); g.strokeStyle = raya; g.lineWidth = 1.6; g.strokeRect(X[0], Y0, X[3] - X[0], 30 + RH * DIAS.length); g.beginPath(); for (const x of [X[1], X[2]]) { g.moveTo(x, Y0); g.lineTo(x, Y0 + 30 + RH * DIAS.length); } for (let i = 0; i < DIAS.length; i++) { g.moveTo(X[0], Y0 + 30 + i * RH); g.lineTo(X[3], Y0 + 30 + i * RH); } g.stroke();
  g.fillStyle = 'rgb(150,66,50)'; g.font = '700 14px "Space Mono", monospace'; g.textAlign = 'center'; ['DÍA', 'ENTRADA', 'SALIDA'].forEach((s, i) => g.fillText(s, (X[i] + X[i + 1]) / 2, Y0 + 21));
  DIAS.forEach((d, i) => { const y = Y0 + 30 + i * RH + 31; g.fillStyle = tin; g.font = '700 21px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText(d, (X[0] + X[1]) / 2, y);
    if (i < DIAS.length - 1) [['08:00', 1], ['18:00', 2]].forEach(([s, cI]) => { g.save(); g.translate((X[cI] + X[cI + 1]) / 2 + (r() - .5) * 7, y - 7 + (r() - .5) * 5); g.rotate((r() - .5) * .05); g.fillStyle = cssc(TINTA_MN.azul, .62 + r() * .3); g.font = '700 25px "Space Mono", monospace'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.strokeStyle = cssc(TINTA_MN.azul, .35 + r() * .3); g.lineWidth = 1.6; g.strokeRect(-46, -17, 92, 34); g.restore(); }); });
  /* el hueco de abajo */
  g.fillStyle = 'rgb(150,66,50)'; g.font = '700 14px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('PRÓXIMA JORNADA', 28, 684); g.strokeStyle = raya; g.lineWidth = 1.6; g.setLineDash([8, 6]); g.strokeRect(28, 696, 384, 166); g.setLineDash([]);
  c.sello = [220, 779]; MNX[key] = c; return c; }
LOAD_MO.push(['Fichando…', () => { tarjetaPaintMN(48); tamponMN('MAÑANA · 8:00', TINTA_MN.morada, 560, { alto: .3 }); tamponMN('MAÑANA · ______', TINTA_MN.morada, 560, { alto: .3 }); relojPaintMN(); }]);
/* EL INSERTO DE LA TARJETA (pantalla): la cartulina crema, grande y un poco girada. o.n (48), o.sello (0…1: «MAÑANA · 8:00» entra de golpe; por
   defecto 1: puesto; 0: sin sello), o.blanco (el sello dice «MAÑANA · ______»), o.tachado (0…1: el «8:00» tachado a boli y, a mano, «cuando quiera»),
   o.a, o.x, o.y (centro, 0…1), o.w (ancho en px/k: 400), o.rot. Devuelve { x, y, w, h, rot, sx, sy } (sx, sy: el centro del hueco del sello, en px) */
function tarjetaPantMN(t, o = {}) { const C = tarjetaPaintMN(o.n ?? 48), a = o.a ?? 1, k = insK(), w = (o.w ?? 400) * k, h = w * C.height / C.width, x = (o.x ?? .5) * W, y = (o.y ?? .5) * H, rot = o.rot ?? -.06, u = w / C.width;
  const lx = (C.sello[0] - C.width / 2) * u, ly = (C.sello[1] - C.height / 2) * u, R = { x, y, w, h, rot, sx: x + lx * Math.cos(rot) - ly * Math.sin(rot), sy: y + lx * Math.sin(rot) + ly * Math.cos(rot) }; if (a <= .01) return R;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.imageSmoothingEnabled = true;
  ctx.fillStyle = 'rgba(10,8,20,.38)'; ctx.beginPath(); ctx.roundRect(-w / 2 + w * .03, -h / 2 + w * .04, w, h, w * .04); ctx.fill(); ctx.drawImage(C, -w / 2, -h / 2, w, h);
  const se = clamp(o.sello ?? 1); if (se > 0) { const T = tamponMN(o.blanco ? 'MAÑANA · ______' : 'MAÑANA · 8:00', TINTA_MN.morada, 560, { alto: .3 }), sc = lerp(1.8, 1, se * se), tw = w * .8, th = tw * T.height / T.width;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(-.075); ctx.save(); ctx.scale(sc, sc); ctx.globalAlpha = a * clamp(se * 2.5); ctx.drawImage(T, -tw / 2, -th / 2, tw, th); ctx.restore();
    const ta = clamp(o.tachado ?? 0); if (ta > 0 && !o.blanco) { const x0 = (T.hora[0] - .5) * tw, x1 = (T.hora[1] - .5) * tw, e1 = clamp(ta / .35), e2 = clamp((ta - .4) / .6);   /* dos rayas de boli sobre la hora y, encima, «cuando quiera» */
      ctx.strokeStyle = cssc(TINTA_MN.boli, .92); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, w * .011); ctx.beginPath(); ctx.moveTo(x0 - tw * .02, th * .08); ctx.lineTo(lerp(x0 - tw * .02, x1 + tw * .03, e1), lerp(th * .08, -th * .1, e1)); if (e1 > .5) { ctx.moveTo(x0 - tw * .01, -th * .07); ctx.lineTo(lerp(x0 - tw * .01, x1 + tw * .02, e1 * 2 - 1), lerp(-th * .07, th * .14, e1 * 2 - 1)); } ctx.stroke();
      if (e2 > 0) { ctx.save(); ctx.translate((x0 + x1) / 2 - tw * .12, -th * .86); ctx.rotate(-.06); manoMN(ctx, 'cuando quiera', w * .125, e2); ctx.restore(); } }
    ctx.restore(); }
  ctx.restore(); T0(); return R; }
/* =========================== EL RELOJ DE FICHAR =========================== */
/* la esfera: las doce marcas, los cuatro números y la marca de la casa, sobre un fondo (encendida: crema cálido; apagada: gris muerto). R en cm */
function relojEsferaMN(g, cx, cy, R, lit) { const gr = g.createRadialGradient(cx - R * .2, cy - R * .25, R * .1, cx, cy, R); if (lit) { gr.addColorStop(0, 'rgb(255,250,228)'); gr.addColorStop(.75, 'rgb(250,236,196)'); gr.addColorStop(1, 'rgb(226,204,150)'); } else { gr.addColorStop(0, 'rgb(150,152,142)'); gr.addColorStop(.8, 'rgb(128,130,122)'); gr.addColorStop(1, 'rgb(92,96,90)'); }
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.fillStyle = lit ? 'rgb(48,44,48)' : 'rgb(64,66,64)'; g.strokeStyle = g.fillStyle;
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, big = i % 5 === 0; g.lineWidth = big ? R * .045 : R * .018; g.beginPath(); g.moveTo(cx + Math.sin(a) * R * (big ? .8 : .88), cy - Math.cos(a) * R * (big ? .8 : .88)); g.lineTo(cx + Math.sin(a) * R * .94, cy - Math.cos(a) * R * .94); g.stroke(); }
  g.font = `${R * .3}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; [['12', 0], ['3', 1], ['6', 2], ['9', 3]].forEach(([s, q]) => g.fillText(s, cx + Math.sin(q * PI / 2) * R * .62, cy - Math.cos(q * PI / 2) * R * .62 + R * .02));
  g.font = `700 ${R * .1}px "Space Mono", monospace`; g.fillText('SINERGIA', cx, cy + R * .3); }
function relojPaintMN() { if (MNX.reloj) return; const r = mulberry32(4810);
  { const T = tex(60, 150, 5), g = T.g;   /* el frente del armario, en cm (y hacia abajo desde lo alto) */
    const gr = g.createLinearGradient(0, 0, 60, 0); gr.addColorStop(0, 'rgb(128,144,132)'); gr.addColorStop(.45, 'rgb(118,134,124)'); gr.addColorStop(1, 'rgb(100,116,108)'); g.fillStyle = gr; g.fillRect(0, 0, 60, 150);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '214,230,218' : '36,48,42'},${.04 + r() * .07})`; g.beginPath(); g.arc(r() * 60, r() * 150, .12 + r() * .34, 0, TAU); g.fill(); }
    const panel = (x, y, w, h) => { g.fillStyle = 'rgba(28,38,34,.4)'; g.fillRect(x, y, w, .5); g.fillRect(x, y, .5, h); g.fillStyle = 'rgba(232,242,234,.32)'; g.fillRect(x, y + h - .5, w, .5); g.fillRect(x + w - .5, y, .5, h); };
    panel(4, 4, 52, 60); panel(4, 96, 52, 42);
    for (const [x, y] of [[6.6, 6.6], [53.4, 6.6], [6.6, 61.4], [53.4, 61.4], [6.6, 98.6], [53.4, 98.6], [6.6, 135.4], [53.4, 135.4]]) { g.fillStyle = 'rgba(28,38,34,.5)'; g.beginPath(); g.arc(x + .2, y + .25, 1, 0, TAU); g.fill(); g.fillStyle = 'rgb(152,166,156)'; g.beginPath(); g.arc(x, y, .9, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x - .25, y - .25, .3, 0, TAU); g.fill(); }
    /* el aro cromado de la esfera (centro en 30, 33) y la esfera apagada dentro */
    g.fillStyle = 'rgba(20,28,24,.4)'; g.beginPath(); g.arc(30.6, 33.9, 24.2, 0, TAU); g.fill(); const ar = g.createLinearGradient(8, 10, 52, 56); ar.addColorStop(0, 'rgb(214,220,216)'); ar.addColorStop(.35, 'rgb(120,128,126)'); ar.addColorStop(.6, 'rgb(186,194,190)'); ar.addColorStop(1, 'rgb(70,78,76)'); g.fillStyle = ar; g.beginPath(); g.arc(30, 33, 23.6, 0, TAU); g.fill();
    g.fillStyle = 'rgb(40,46,44)'; g.beginPath(); g.arc(30, 33, 20.8, 0, TAU); g.fill(); relojEsferaMN(g, 30, 33, 20, false);
    /* la placa de latón del fabricante */
    { const p = g.createLinearGradient(0, 65, 0, 71); p.addColorStop(0, 'rgb(214,180,104)'); p.addColorStop(1, 'rgb(160,124,62)'); g.fillStyle = 'rgba(20,28,24,.4)'; g.fillRect(14.3, 65.4, 32, 5.2); g.fillStyle = p; g.fillRect(14, 65, 32, 5.2); g.fillStyle = 'rgb(70,50,24)'; g.font = '700 2.4px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CONTROL HORARIO', 30, 66.8); g.font = '1.7px "Space Mono", monospace'; g.fillText('MOD. 8:00 · REJILLA', 30, 69); }
    /* la huella de la garganta (el bloque que sobresale se dibuja aparte) y los arañazos de mil tarjetas */
    g.fillStyle = 'rgba(24,32,28,.35)'; g.fillRect(8, 76, 44, 18); g.strokeStyle = 'rgba(220,232,224,.3)'; g.lineWidth = .15; for (let i = 0; i < 40; i++) { const x = 12 + r() * 36, y = 60 + r() * 14; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 3, y + 2 + r() * 5); g.stroke(); }
    /* la puerta de abajo: lamas, cerradura y una etiqueta pegada con celo */
    for (let i = 0; i < 7; i++) { const y = 103 + i * 3.6; g.fillStyle = 'rgba(22,30,26,.6)'; g.fillRect(12, y, 30, 1.5); g.fillStyle = 'rgba(232,242,234,.28)'; g.fillRect(12, y + 1.5, 30, .4); }
    g.fillStyle = 'rgb(176,184,180)'; g.beginPath(); g.arc(48.5, 116, 1.9, 0, TAU); g.fill(); g.fillStyle = 'rgb(30,34,32)'; g.fillRect(48.1, 115.2, .8, 2);
    g.save(); g.translate(27, 131.5); g.rotate(-.04); g.fillStyle = 'rgb(240,236,220)'; g.fillRect(-12, -2.6, 24, 5.2); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-13.5, -1.4, 3, 2.8); g.fillRect(10.5, -1.4, 3, 2.8); g.fillStyle = 'rgb(60,58,64)'; g.font = '700 2.4px "Space Mono", monospace'; g.fillText('NO GOLPEAR EL RELOJ', 0, .2); g.restore();
    /* el zócalo, el óxido de abajo y la sombra de arriba */
    g.fillStyle = 'rgb(62,72,68)'; g.fillRect(0, 142, 60, 8); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, 142, 60, .4);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${130 + r() * 40 | 0},${70 + r() * 30 | 0},40,${.1 + r() * .22})`; const y = 150 - r() * r() * 30; g.beginPath(); g.arc(r() * 60, y, .2 + r() * .7, 0, TAU); g.fill(); }
    { const sh = g.createLinearGradient(0, 0, 0, 150); sh.addColorStop(0, 'rgba(255,255,255,.1)'); sh.addColorStop(.12, 'rgba(255,255,255,0)'); sh.addColorStop(.8, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = sh; g.fillRect(0, 0, 60, 150); }
    MNX.reloj = T; }
  { const T = tex(40, 40, 6); relojEsferaMN(T.g, 20, 20, 20, true); MNX.esfera = T; }
  /* los tarjeteros (80 × 110): siete filas de ocho bolsillos de chapa; en el lleno, de cada uno asoma una tarjeta crema */
  const tarj = llena => { const T = tex(80, 110, 4), g = T.g, rr = mulberry32(4821); g.fillStyle = 'rgb(66,78,72)'; g.fillRect(0, 0, 80, 110); g.fillStyle = 'rgb(92,106,98)'; g.fillRect(1.4, 1.4, 77.2, 107.2); g.fillStyle = 'rgba(20,28,24,.35)'; g.fillRect(1.4, 1.4, 77.2, 1.2); g.fillRect(1.4, 1.4, 1, 107.2);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) { const px = 3.6 + i * 9.1, y0 = 3.4 + j * 15; g.fillStyle = 'rgb(40,48,44)'; g.fillRect(px, y0 + .6, 8.3, 13.2);
      if (llena) { const hh = 6.4 + rr() * 1.4, tone = 232 + rr() * 16; g.fillStyle = `rgb(${tone | 0},${tone * .945 | 0},${tone * .8 | 0})`; g.fillRect(px + .5, y0 + 8.6 - hh, 7.3, hh + 3); g.fillStyle = 'rgba(62,58,66,.75)'; g.fillRect(px + 1.1, y0 + 9.6 - hh, 4.4, .7); g.fillStyle = 'rgba(176,84,66,.6)'; g.fillRect(px + 1.1, y0 + 11 - hh, 6.1, .3); g.fillRect(px + 1.1, y0 + 12.2 - hh, 6.1, .3); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(px + 7.2, y0 + 8.6 - hh, .6, hh); }
      const lg = g.createLinearGradient(0, y0 + 8.4, 0, y0 + 13.8); lg.addColorStop(0, 'rgb(132,148,138)'); lg.addColorStop(.15, 'rgb(106,122,112)'); lg.addColorStop(1, 'rgb(84,98,90)'); g.fillStyle = lg; g.fillRect(px, y0 + 8.4, 8.3, 5.4); g.fillStyle = 'rgba(240,248,240,.4)'; g.fillRect(px, y0 + 8.4, 8.3, .35); g.fillStyle = 'rgba(16,22,18,.5)'; g.fillRect(px, y0 + 13.8, 8.3, .5);
      g.fillStyle = 'rgba(240,236,220,.85)'; g.fillRect(px + 2.6, y0 + 10.2, 3.1, 1.9); g.fillStyle = 'rgba(40,40,46,.8)'; g.fillRect(px + 3.1, y0 + 10.9, 2.1, .5); }
    return T; };
  MNX.tarjV = tarj(false); MNX.tarjL = tarj(true); }
/* EL RELOJ DE FICHAR en (x, z), pegado a una pared que mira a cámara (la pared queda en z + 40). Se llama dentro de un put_. o.hour (7.97),
   o.encendido (0…1: apagado, la esfera sin luz y la lamparita muerta), o.clac (0…1: la palanca baja y sube; una tarjeta entra y sale),
   o.lleno (0…1: cuántas tarjetas hay en los tarjeteros), o.tarjeta (0…1: una tarjeta metida en la garganta, sin palanca), o.enchufe (false: sin
   enchufe ni cable), o.enchufado (0: la clavija arrancada, en el suelo). El enchufe queda en (x + 90, z + 30): MNV.ENCHUFE */
function relojFicharMN(t, x, z, o = {}) { if (!MNX.reloj) relojPaintMN(); const zf = z - 20, zw = z + 40; if (zf - 12 - CAM.z < 20) return;
  const enc = clamp(o.encendido ?? 1), clac = clamp(o.clac ?? 0), lleno = clamp(o.lleno ?? 1), hour = o.hour ?? 7.97, s = PS(zf), sw = PS(zw - .6), baja = Math.sin(clac * PI);
  ctx.imageSmoothingEnabled = true;
  /* 1 · los tarjeteros, en la pared, con su rótulo de chapa encima */
  [-1, 1].forEach((sd, q) => { const x0 = x + sd * 84 - 40, p = PJ(x0, -160, zw - .6), ww = 80 * sw, hh = 110 * sw; ctx.fillStyle = 'rgba(20,20,34,.3)'; ctx.fillRect(p[0] + 2.4 * sw, p[1] + 3 * sw, ww, hh);
    if (lleno >= .995) ctx.drawImage(MNX.tarjL.c, p[0], p[1], ww, hh); else { ctx.drawImage(MNX.tarjV.c, p[0], p[1], ww, hh); if (lleno > .005) { const C = MNX.tarjL.c, d = MNX.tarjL.d; for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) if (hsh(i * 7 + j * 13 + q * 57, 4.8) < lleno) { const cx = 3.6 + i * 9.1, cy = 3.4 + j * 15; ctx.drawImage(C, cx * d, cy * d, 8.3 * d, 8.6 * d, p[0] + cx * sw, p[1] + cy * sw, 8.3 * sw, 8.6 * sw); } } }
    const l = PJ(x + sd * 84, -168, zw - .6); ctx.fillStyle = 'rgb(54,62,58)'; ctx.fillRect(l[0] - 17 * sw, l[1] - 4.5 * sw, 34 * sw, 9 * sw); ctx.fillStyle = 'rgb(222,226,214)'; ctx.font = `${Math.max(3, 8 * sw)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sd < 0 ? 'FUERA' : 'DENTRO', l[0], l[1] + .5 * sw); });
  /* 2 · el enchufe en la pared y el cable negro hasta el armario */
  if (o.enchufe !== false) { const ex = x + 90, on = (o.enchufado ?? 1) > .5, e = PJ(ex, -24, zw - .6); ctx.fillStyle = 'rgba(20,20,34,.3)'; ctx.fillRect(e[0] - 4.4 * sw, e[1] - 4.2 * sw, 10 * sw, 10 * sw); ctx.fillStyle = 'rgb(218,218,208)'; ctx.fillRect(e[0] - 5 * sw, e[1] - 5 * sw, 10 * sw, 10 * sw); ctx.fillStyle = 'rgb(176,176,168)'; ctx.beginPath(); ctx.arc(e[0], e[1], 3.4 * sw, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.arc(e[0] - 1.4 * sw, e[1], .6 * sw, 0, TAU); ctx.arc(e[0] + 1.4 * sw, e[1], .6 * sw, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgb(28,28,34)'; ctx.lineWidth = Math.max(.8 / U, 1.3 * sw); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    if (on) { const a = PJ(ex, -22, zw - 4), b = PJ(ex - 2, -3, zw - 3), c = PJ(ex - 14, -1, zw - 6), d = PJ(x + 31, -1.5, zw - 8); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(b[0] + 2 * sw, b[1] - 6 * sw, b[0], b[1]); ctx.quadraticCurveTo(c[0] + 6 * sw, c[1] + 1 * sw, c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); const pl = PJ(ex, -24, zw - 5); ctx.fillStyle = 'rgb(34,34,40)'; ctx.beginPath(); ctx.roundRect(pl[0] - 3.2 * sw, pl[1] - 3.2 * sw, 6.4 * sw, 7 * sw, 1.4 * sw); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(pl[0] - 2.2 * sw, pl[1] - 2.4 * sw, 1.2 * sw, 4 * sw); }
    else { const d = PJ(x + 31, -1.5, zw - 8), m = PJ(x + 50, -.5, zw - 30), q2 = PJ(ex - 18, -.5, zw - 34), sq = PS(zw - 34); ctx.moveTo(d[0], d[1]); ctx.quadraticCurveTo(m[0], m[1] + 3 * sq, q2[0], q2[1]); ctx.stroke(); ctx.fillStyle = 'rgb(34,34,40)'; ctx.beginPath(); ctx.roundRect(q2[0] - 1 * sq, q2[1] - 3 * sq, 8 * sq, 5 * sq, 1.4 * sq); ctx.fill(); ctx.fillStyle = 'rgb(190,190,196)'; ctx.fillRect(q2[0] + 7 * sq, q2[1] - 2.2 * sq, 3 * sq, .8 * sq); ctx.fillRect(q2[0] + 7 * sq, q2[1] + .2 * sq, 3 * sq, .8 * sq); } }
  /* 3 · el armario de chapa */
  sombraContacto(x - 30, x + 30, zf, zw, { r: 16, a: .5 });
  box3({ x0: x - 30, x1: x + 30, y0: -150, y1: 0, z0: zf, z1: zw }, { front: MNX.reloj, top: [156, 170, 160], left: [86, 100, 92], right: [76, 90, 84] });
  /* la esfera: su luz, las agujas y el reflejo del cristal */
  { const c = PJ(x, -117, zf - .3), R = 20 * s; if (enc > .01) { ctx.globalAlpha = enc; ctx.drawImage(MNX.esfera.c, c[0] - R, c[1] - R, R * 2, R * 2); ctx.globalAlpha = 1; }
    const aguja = (ang, len, wd, col, cola = .12) => { ctx.strokeStyle = col; ctx.lineWidth = Math.max(.7 / U, wd * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(c[0] - Math.sin(ang) * R * cola, c[1] + Math.cos(ang) * R * cola); ctx.lineTo(c[0] + Math.sin(ang) * R * len, c[1] - Math.cos(ang) * R * len); ctx.stroke(); };
    aguja((hour % 12) / 12 * TAU, .5, 1.5, 'rgb(34,32,38)'); aguja((hour % 1) * TAU, .76, 1.05, 'rgb(34,32,38)');
    aguja(enc > .5 ? Math.floor(t) % 60 / 60 * TAU : 4.1, .82, .4, enc > .5 ? 'rgb(206,48,44)' : 'rgb(120,60,56)', .22); ctx.fillStyle = 'rgb(34,32,38)'; ctx.beginPath(); ctx.arc(c[0], c[1], 1.3 * s, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(255,255,255,${.22 + .2 * enc})`; ctx.lineWidth = Math.max(.7 / U, 1.1 * s); ctx.beginPath(); ctx.arc(c[0], c[1], R * .86, PI * 1.08, PI * 1.42); ctx.stroke();
    if (enc > .2) LGT(c[0], c[1], 64 * s, '255,232,180', .13 * enc); }
  /* 4 · la garganta: el bloque que sobresale, con la tarjeta que entra por arriba, la lamparita roja y la palanca */
  { const z0 = zf - 10, zm = zf - 5, sm_ = PS(zm), ins = Math.max(baja, clamp(o.tarjeta ?? 0));
    if (clac > 0 || (o.tarjeta ?? 0) > 0) { const yb = lerp(86, 67, ins), p = PJ(x - 4.3, -(yb + 19), zm), ww = 8.6 * sm_, hh = 19 * sm_; ctx.fillStyle = 'rgb(246,234,202)'; ctx.fillRect(p[0], p[1], ww, hh); ctx.fillStyle = 'rgba(62,58,66,.8)'; ctx.fillRect(p[0] + ww * .12, p[1] + hh * .07, ww * .6, hh * .035); ctx.fillStyle = 'rgba(176,84,66,.6)'; for (let i = 0; i < 6; i++) ctx.fillRect(p[0] + ww * .12, p[1] + hh * (.2 + i * .09), ww * .76, hh * .014); ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(p[0] + ww * .9, p[1], ww * .1, hh); }
    box3({ x0: x - 22, x1: x + 22, y0: -80, y1: -58, z0, z1: zf }, { front: [94, 108, 100], top: [162, 176, 166], left: [70, 84, 76], right: [66, 80, 74], bottom: [40, 50, 46] });
    { const P = poly3([[x - 6, -80.05, zm - 1.4], [x + 6, -80.05, zm - 1.4], [x + 6, -80.05, zm + 1.4], [x - 6, -80.05, zm + 1.4]]); if (P && CAM.y < -80) { ctx.fillStyle = 'rgb(16,20,18)'; ctx.fill(P); } }
    const s0 = PS(z0), a = PJ(x - 22, -80, z0 - .1), b = PJ(x + 22, -58, z0 - .1); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(a[0], a[1], b[0] - a[0], .5 * s0); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(a[0], b[1] - 1.2 * s0, b[0] - a[0], 1.2 * s0);
    ctx.fillStyle = 'rgba(30,40,36,.8)'; ctx.font = `700 ${Math.max(2, 3.4 * s0)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const lb = PJ(x + 3, -73.5, z0 - .1); if (3.4 * s0 * U > 4) { ctx.fillText('▼ TARJETA ▼', lb[0], lb[1]); } ctx.fillStyle = 'rgba(30,40,36,.5)'; ctx.fillRect(lb[0] - 11 * s0, lb[1] + 4 * s0, 22 * s0, .6 * s0); ctx.fillRect(lb[0] - 11 * s0, lb[1] + 6 * s0, 22 * s0, .6 * s0);
    /* la lamparita roja (se enciende más con cada ¡CLAC!) */
    const lp = PJ(x - 15.5, -70, z0 - .2), on = enc * (.6 + .4 * Math.pow(baja, 3)); ctx.fillStyle = 'rgb(40,44,42)'; ctx.beginPath(); ctx.arc(lp[0], lp[1], 3.3 * s0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(mixc([86, 34, 34], [255, 70, 50], on)); ctx.beginPath(); ctx.arc(lp[0], lp[1], 2.5 * s0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,${200 + 40 * on | 0},${190 + 40 * on | 0},${.25 + .5 * on})`; ctx.beginPath(); ctx.arc(lp[0] - .8 * s0, lp[1] - .8 * s0, .8 * s0, 0, TAU); ctx.fill(); if (on > .1) LGT(lp[0], lp[1], 22 * s0, '255,60,40', .3 * on);
    /* la palanca, a la derecha: un brazo de acero con su bola negra */
    const th = lerp(.72, -.4, sm(baja)), pv = PJ(x + 22, -69, zm), ex2 = pv[0] + Math.cos(th) * 18 * sm_, ey2 = pv[1] - Math.sin(th) * 18 * sm_; ctx.fillStyle = 'rgb(58,66,62)'; ctx.beginPath(); ctx.arc(pv[0], pv[1], 3.2 * sm_, 0, TAU); ctx.fill();
    ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(60,66,66)'; ctx.lineWidth = Math.max(1 / U, 2.6 * sm_); ctx.beginPath(); ctx.moveTo(pv[0], pv[1]); ctx.lineTo(ex2, ey2); ctx.stroke(); ctx.strokeStyle = 'rgb(196,204,204)'; ctx.lineWidth = Math.max(.6 / U, 1.1 * sm_); ctx.beginPath(); ctx.moveTo(pv[0], pv[1] - .5 * sm_); ctx.lineTo(ex2, ey2 - .5 * sm_); ctx.stroke();
    ctx.fillStyle = 'rgb(24,22,26)'; ctx.beginPath(); ctx.arc(ex2, ey2, 3.6 * sm_, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(ex2 - 1.1 * sm_, ey2 - 1.2 * sm_, 1 * sm_, 0, TAU); ctx.fill(); } }
/* =========================== LA MEGAFONÍA =========================== */
/* una bocina gris de megafonía antigua (40 cm) atornillada a la pared, con el centro de su placa en (x, altura y, z). o.suena (0…1: vibra y salen
   ondas), o.off (apagada: el piloto verde, muerto) */
function bocinaMN(t, x, y, z, o = {}) { const Q = cosaPxRR(x, y, z); if (!Q) return; const u = Q.u, su = clamp(o.suena ?? 0), off = !!o.off, vb = su > 0 ? Math.sin(t * 74) * .45 * u * su : 0;
  const fi = .62, ax = Math.cos(fi), ay = Math.sin(fi), nx = -ay, ny = ax, Bx = -9 * u, By = -8 * u, Mx = 6 * u + vb * ax, My = 3.6 * u + vb * ay, ra = 18 * u, rb = 9.5 * u;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Q.X, Q.Y); ctx.lineJoin = 'round';
  /* la sombra en la pared, la placa atornillada y el piloto */
  ctx.fillStyle = 'rgba(20,20,36,.22)'; ctx.beginPath(); ctx.ellipse(Mx + 5 * u, My + 7 * u, ra * 1.02, rb * 1.5, fi + PI / 2, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(88,92,100)'; ctx.beginPath(); ctx.roundRect(-17 * u, -17 * u, 15 * u, 21 * u, 1.6 * u); ctx.fill(); ctx.fillStyle = 'rgb(122,126,134)'; ctx.beginPath(); ctx.roundRect(-17 * u, -17 * u, 14 * u, 20 * u, 1.6 * u); ctx.fill();
  ctx.fillStyle = 'rgb(60,62,70)'; for (const [dx, dy] of [[-15, -15], [-5, -15], [-15, 1], [-5, 1]]) { ctx.beginPath(); ctx.arc(dx * u, dy * u, .9 * u, 0, TAU); ctx.fill(); }
  { const on = !off && (su < .05 || Math.sin(t * 31) > -.4); ctx.fillStyle = 'rgb(40,44,46)'; ctx.beginPath(); ctx.arc(-14 * u, -2.6 * u, 1.5 * u, 0, TAU); ctx.fill(); ctx.fillStyle = on ? 'rgb(96,236,120)' : 'rgb(46,70,52)'; ctx.beginPath(); ctx.arc(-14 * u, -2.6 * u, 1 * u, 0, TAU); ctx.fill(); }
  /* el motor (un bote detrás) y el cono que se abre hacia la sala */
  ctx.save(); ctx.translate(Bx, By); ctx.rotate(fi); ctx.fillStyle = 'rgb(70,74,82)'; ctx.beginPath(); ctx.roundRect(-7 * u, -5.2 * u, 9 * u, 10.4 * u, 2 * u); ctx.fill(); ctx.fillStyle = 'rgb(104,108,116)'; ctx.fillRect(-7 * u, -5.2 * u, 9 * u, 3 * u); ctx.fillStyle = 'rgb(48,50,58)'; ctx.fillRect(-2.6 * u, -5.2 * u, 1.2 * u, 10.4 * u); ctx.restore();
  { const g = ctx.createLinearGradient(Mx + nx * ra, My + ny * ra, Mx - nx * ra, My - ny * ra); g.addColorStop(0, 'rgb(96,100,108)'); g.addColorStop(.45, 'rgb(150,154,162)'); g.addColorStop(.8, 'rgb(196,200,206)'); g.addColorStop(1, 'rgb(150,154,162)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(Bx + nx * 4.4 * u, By + ny * 4.4 * u); ctx.quadraticCurveTo(lerp(Bx, Mx, .6) + nx * 6 * u, lerp(By, My, .6) + ny * 6 * u, Mx + nx * ra, My + ny * ra); ctx.lineTo(Mx - nx * ra, My - ny * ra); ctx.quadraticCurveTo(lerp(Bx, Mx, .6) - nx * 6 * u, lerp(By, My, .6) - ny * 6 * u, Bx - nx * 4.4 * u, By - ny * 4.4 * u); ctx.closePath(); ctx.fill(); }
  /* la boca: el aro, el interior en sombra y la rejilla */
  ctx.save(); ctx.translate(Mx, My); ctx.rotate(fi + PI / 2); ctx.fillStyle = 'rgb(178,182,190)'; ctx.beginPath(); ctx.ellipse(0, 0, ra, rb, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(210,214,220)'; ctx.beginPath(); ctx.ellipse(0, -.5 * u, ra * .97, rb * .93, 0, PI, TAU); ctx.fill();
  { const g = ctx.createRadialGradient(0, 1.2 * u, u, 0, 0, ra * .9); g.addColorStop(0, 'rgb(26,28,34)'); g.addColorStop(.5, 'rgb(58,62,70)'); g.addColorStop(1, 'rgb(104,108,116)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, ra * .9, rb * .86, 0, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, .4 * u, ra * .52, rb * .5, 0, 0, TAU); ctx.fillStyle = 'rgb(44,46,54)'; ctx.fill(); ctx.clip(); ctx.strokeStyle = 'rgba(170,174,184,.75)'; ctx.lineWidth = Math.max(.6, .45 * u); ctx.beginPath(); for (let i = -5; i <= 5; i++) { ctx.moveTo(i * 1.9 * u, -rb); ctx.lineTo(i * 1.9 * u, rb); } for (let i = -3; i <= 3; i++) { ctx.moveTo(-ra, i * 1.5 * u); ctx.lineTo(ra, i * 1.5 * u); } ctx.stroke(); ctx.restore();
  ctx.strokeStyle = 'rgba(30,32,40,.55)'; ctx.lineWidth = Math.max(.6, .35 * u); ctx.beginPath(); ctx.ellipse(0, 0, ra, rb, 0, 0, TAU); ctx.stroke(); ctx.restore();
  /* las ondas que salen */
  if (su > .02) { ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const f = (t * 1.5 + i / 3) % 1, R = (15 + 34 * f) * u; ctx.strokeStyle = `rgba(255,255,255,${su * (1 - f) * .75})`; ctx.lineWidth = Math.max(1, (1.5 - f * .6) * u); ctx.beginPath(); ctx.arc(Mx - ax * 6 * u, My - ay * 6 * u, R, fi - .62, fi + .62); ctx.stroke(); } }
  ctx.restore(); T0(); }
/* =========================== EL TUBO NEUMÁTICO =========================== */
/* la cápsula: un cilindro de plástico con tapas de latón y el formulario enrollado dentro; centro en (0, 0) del contexto, largo l y radio r (unidades) */
function tuboCapsulaMN(l, r, a = 1) { ctx.globalAlpha = a; ctx.fillStyle = 'rgba(214,236,242,.75)'; ctx.fillRect(-r, -l / 2, r * 2, l); ctx.fillStyle = 'rgb(246,242,228)'; ctx.fillRect(-r * .62, -l * .32, r * 1.24, l * .64); ctx.fillStyle = 'rgba(160,162,172,.8)'; for (let i = 0; i < 3; i++) ctx.fillRect(-r * .4, -l * .2 + i * l * .16, r * .8, l * .03);
  for (const sg of [-1, 1]) { ctx.fillStyle = 'rgb(198,160,82)'; ctx.fillRect(-r * 1.08, sg > 0 ? l * .32 : -l / 2, r * 2.16, l * .18); ctx.fillStyle = 'rgb(140,104,48)'; ctx.fillRect(r * .5, sg > 0 ? l * .32 : -l / 2, r * .58, l * .18); ctx.fillStyle = 'rgb(176,60,56)'; ctx.fillRect(-r * .8, sg > 0 ? l * .5 : -l * .56, r * 1.6, l * .06); }
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-r * .72, -l * .3, r * .26, l * .6); ctx.globalAlpha = 1; }
/* EL TUBO en (x, z): una columna de tubo transparente con juntas de latón del suelo al techo y, a la altura de la mesa (60 cm), la boca con su tapa
   y su bandeja. o.sube (0…1: la cápsula entra por la boca y sube: ¡FUUUP!), o.baja (0…1: baja y sale por la boca: ¡FLOP!), o.capsula (false: sin
   cápsula). En reposo (ni sube ni baja) la cápsula espera en la bandeja; después de subir del todo, no está hasta que baja. o.alto (el techo: 280) */
function tuboMN(t, x, z, o = {}) { if (z - 26 - CAM.z < 20) return; const s = PS(z), top = o.alto ?? (typeof OF !== 'undefined' ? -OF.CEIL : 280), su = clamp(o.sube ?? 0), ba = clamp(o.baja ?? 0), R = 9.5;
  sombraContacto(x - 15, x + 15, z - 14, z + 14, { r: 12, a: .42 });
  /* la peana y la caja de la boca */
  box3({ x0: x - 9, x1: x + 9, y0: -44, y1: 0, z0: z - 9, z1: z + 9 }, { front: [104, 108, 116], left: [84, 88, 96], right: [80, 84, 92] });
  /* el tubo de cristal, por detrás: la pared del fondo, más oscura */
  const a = PJ(x - R, -top, z), b = PJ(x + R, -78, z), w = b[0] - a[0], h = b[1] - a[1]; ctx.fillStyle = 'rgba(150,176,190,.24)'; ctx.fillRect(a[0], a[1], w, h); ctx.fillStyle = 'rgba(40,60,76,.18)'; ctx.fillRect(a[0], a[1], w * .16, h); ctx.fillRect(a[0] + w * .84, a[1], w * .16, h);
  /* la cápsula dentro del tubo */
  let yc = null, vel = 0, fuera = 0, tapa = clamp(o.tapa ?? 0);
  if (o.capsula !== false) { if (ba > 0) { if (ba < .7) { const q = ba / .7; yc = lerp(top + 16, 90, q * q); vel = -q; } else { fuera = clamp((ba - .7) / .22); tapa = Math.max(tapa, Math.sin(clamp((ba - .64) / .36) * PI)); } }
    else if (su > 0 && su < 1) { if (su < .22) { fuera = 1 - su / .22; tapa = Math.max(tapa, Math.sin(clamp(su / .3) * PI)); } else { const q = (su - .22) / .78; yc = lerp(90, top + 16, q * q); vel = q; tapa = Math.max(tapa, Math.sin(clamp(su / .3) * PI)); } }
    else if (su <= 0) fuera = 1; }
  if (yc !== null && yc < top + 10) { const p = PJ(x, -yc, z); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], w, h); ctx.clip(); ctx.translate(p[0], p[1]); if (Math.abs(vel) > .15) { ctx.fillStyle = `rgba(255,255,255,${.22 * Math.abs(vel)})`; ctx.fillRect(-6.4 * s, vel > 0 ? 0 : -70 * s * Math.abs(vel), 12.8 * s, 70 * s * Math.abs(vel)); } tuboCapsulaMN(24 * s, 7 * s); ctx.restore(); }
  /* el cristal por delante: dos brillos largos y el filo */
  ctx.fillStyle = 'rgba(255,255,255,.34)'; ctx.fillRect(a[0] + w * .2, a[1], w * .1, h); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(a[0] + w * .62, a[1], w * .14, h); ctx.strokeStyle = 'rgba(60,84,100,.5)'; ctx.lineWidth = Math.max(.6 / U, .5 * s); ctx.strokeRect(a[0], a[1], w, h);
  /* las juntas de latón */
  for (const yj of [82, 148, 214, top - 3]) { const p = PJ(x - R - 1.6, -yj - 3, z), q = PJ(x + R + 1.6, -yj + 3, z), g = ctx.createLinearGradient(p[0], 0, q[0], 0); g.addColorStop(0, 'rgb(128,96,44)'); g.addColorStop(.3, 'rgb(236,204,124)'); g.addColorStop(.55, 'rgb(198,160,82)'); g.addColorStop(1, 'rgb(110,80,36)'); ctx.fillStyle = g; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); ctx.fillStyle = 'rgba(40,24,8,.4)'; ctx.fillRect(p[0], q[1] - .8 * s, q[0] - p[0], .8 * s); }
  /* la caja de la boca (a 60 cm), con su ojo de buey, la tapa que se levanta y la bandeja */
  const z0 = z - 13, s0 = PS(z0); box3({ x0: x - 14, x1: x + 14, y0: -80, y1: -44, z0, z1: z + 13 }, { front: [126, 130, 138], top: [168, 172, 180], left: [96, 100, 108], right: [90, 94, 102] });
  { const c = PJ(x, -62, z0 - .1), p = PJ(x - 14, -80, z0 - .1), q = PJ(x + 14, -44, z0 - .1); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(p[0], p[1], q[0] - p[0], .6 * s0); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(p[0], q[1] - 1.4 * s0, q[0] - p[0], 1.4 * s0);
    ctx.fillStyle = 'rgb(198,160,82)'; ctx.beginPath(); ctx.arc(c[0], c[1], 10.4 * s0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(18,20,26)'; ctx.beginPath(); ctx.arc(c[0], c[1], 8.6 * s0, 0, TAU); ctx.fill();
    /* la tapa: un disco con bisagra arriba (abierta, se ve de canto) */
    const ab = 1 - .86 * tapa; ctx.fillStyle = 'rgb(150,154,164)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] - 8.6 * s0 * (1 - ab), 8.6 * s0, 8.6 * s0 * ab, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.ellipse(c[0] - 2 * s0, c[1] - 8.6 * s0 * (1 - ab) - 2 * s0 * ab, 3.4 * s0, 3.4 * s0 * ab, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect(c[0] - 4 * s0, c[1] - 10.6 * s0, 8 * s0, 2 * s0);
    ctx.fillStyle = 'rgb(54,56,64)'; ctx.font = `700 ${Math.max(2, 2.8 * s0)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (2.8 * s0 * U > 4) ctx.fillText('DIRECCIÓN ▲', c[0], c[1] + 14.2 * s0); }
  box3({ x0: x - 12, x1: x + 12, y0: -47, y1: -44, z0: z0 - 13, z1: z0 }, { front: [92, 96, 104], top: [150, 154, 162], left: [80, 84, 92], right: [76, 80, 88] });
  /* la cápsula en la bandeja (o saliendo por la boca: un saltito) */
  if (fuera > 0) { const e = clamp(fuera), zc = lerp(z0, z0 - 7, e), yy = lerp(62, 52.4, e * e) + Math.sin(e * PI) * 5, p = PJ(x, -yy, zc), sc = PS(zc); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(PI / 2 + (1 - e) * .5); ctx.scale(lerp(.5, 1, e), lerp(.5, 1, e)); tuboCapsulaMN(20 * sc, 5.2 * sc); ctx.restore(); } }
/* =========================== EL INSERTO DE LOS PLIEGUES (pantalla) =========================== */
/* La hoja (el dorso, con «Desayunar despacio.» escrito) se pliega en cinco pasos hasta ser un avión: 1 · la raya del centro (se dobla por la mitad y se
   abre); 2 y 3 · las dos esquinas de arriba al centro; 4 · los dos bordes al centro otra vez; 5 · por la mitad, y se abren las alas. Cada pliegue es
   una solapa que gira sobre su raya (se ve encogerse hasta el canto y salir por el otro lado, enseñando el impreso del anverso), con su sombra, y
   deja su marca. Dos manos de cartón (las de Lina) apenas se asoman. PLIEGUES_MN: el avance `a` en que cae cada pliegue, para el foley (son seis
   golpes: el paso 4 son dos bordes, uno detrás de otro).
   plieguesPantMN(t, a, o): a 0…1 el avance; o.fondo (false: sin la mesa de fondo), o.x, o.y (centro, 0…1), o.h (alto de la hoja en px/k: 700),
   o.txt («Desayunar despacio.»), o.col (0…4: el papel del avión final), o.a, o.manos (false: sin manos), o.pasos (false: sin los cinco puntos) */
const PLIEGUES_MN = [.07, .285, .445, .58, .71, .83];
function plieguesPantMN(t, a, o = {}) { if (!MNX.form) formPaintMN(); a = clamp(a); const A = o.a ?? 1; if (A <= .01) return; const k = insK(), hs = (o.h ?? 700) * k, S = hs / 1.414, cx = (o.x ?? .5) * W, cy = (o.y ?? .5) * H, y0 = -.707;
  const TL = [-.5, y0], TR = [.5, y0], BL = [-.5, -y0], BR = [.5, -y0], TC = [0, y0], BC = [0, -y0], ML = [-.5, y0 + .5], MR = [.5, y0 + .5], C5 = [0, y0 + .5], FL = [-.5, y0 + 1.207], FR = [.5, y0 + 1.207], C7 = [0, y0 + .707], q2 = Math.SQRT1_2, n4 = Math.hypot(1.207, .5);
  /* los pliegues: [inicio, fin, punto de la raya, normal hacia la solapa, la solapa, el contorno que queda quieto, la esquina que lleva la mano] */
  const F = [[0, .14, TC, [1, 0], [TC, TR, BR, BC], [TL, TC, BC, BL], MR], [.16, .3, TC, [-q2, -q2], [TL, TC, ML], [TC, TR, BR, BL, ML], TL], [.32, .46, TC, [q2, -q2], [TR, MR, TC], [TC, MR, BR, BL, ML], TR],
    [.48, .59, TC, [-1.207 / n4, -.5 / n4], [TC, ML, FL], [TC, MR, BR, BL, FL], ML], [.61, .72, TC, [1.207 / n4, -.5 / n4], [TC, FR, MR], [TC, FR, BR, BL, FL], MR], [.74, .84, TC, [1, 0], [TC, FR, BR, BC], [TC, BC, BL, FL], FR]];
  const POSADA = [null, [C5, TC, ML], [C5, MR, TC], [TC, C7, FL], [TC, FR, C7]];   /* dónde queda posada cada solapa (las de los pliegues 2…5) */
  const fin = clamp((a - .84) / .16), ea = sm(fin);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A;
  if (o.fondo !== false) { ctx.fillStyle = 'rgb(74,80,92)'; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(cx - W * .08, cy - H * .1, H * .1, cx, cy, H * .95); g.addColorStop(0, 'rgba(160,170,186,.5)'); g.addColorStop(.6, 'rgba(90,96,110,.15)'); g.addColorStop(1, 'rgba(20,22,34,.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(40,44,56,.5)'; for (let i = 0; i < 5; i++) ctx.fillRect(0, H * (.12 + i * .21), W, Math.max(1, k * 1.5)); }
  const path = P => { ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); };
  /* la matriz de una solapa girada θ sobre la raya (punto P, normal n): se encoge por cos θ hacia la raya y se levanta un poco hacia arriba */
  const giro = (P, n, c, lev = 0) => { const d = c - 1, pn = P[0] * n[0] + P[1] * n[1], ux = .1 * lev, uy = -.42 * lev; ctx.transform(1 + d * n[0] * n[0] + ux * n[0], d * n[0] * n[1] + uy * n[0], d * n[0] * n[1] + ux * n[1], 1 + d * n[1] * n[1] + uy * n[1], -(d * n[0] + ux) * pn, -(d * n[1] + uy) * pn); };
  const giroP = (P, n, c, lev, p) => { const dd = (p[0] - P[0]) * n[0] + (p[1] - P[1]) * n[1]; return [p[0] + (c - 1) * dd * n[0] + .1 * lev * dd, p[1] + (c - 1) * dd * n[1] - .42 * lev * dd]; };
  const hoja = cara => { ctx.imageSmoothingEnabled = true; ctx.drawImage(cara ? MNX.formS : MNX.dorso, -.5, y0, 1, 1.414); };
  const letra = () => { ctx.save(); ctx.translate(0, y0 + 1.0); ctx.rotate(-.03); ctx.scale(1 / 400, 1 / 400); manoMN(ctx, o.txt ?? 'Desayunar despacio.', 46); ctx.restore(); };
  /* una solapa ya posada: el anverso, reflejado en su raya, con su filo y un poco de sombra propia */
  const posada = j => { const f = F[j]; ctx.save(); path(POSADA[j]); ctx.clip(); ctx.save(); giro(f[2], f[3], -1); hoja(true); ctx.restore(); ctx.fillStyle = `rgba(40,40,70,${.05 + .03 * j})`; ctx.fill(); ctx.restore(); ctx.strokeStyle = 'rgba(90,90,110,.55)'; ctx.lineWidth = .004; path(POSADA[j]); ctx.stroke(); };
  let act = -1; for (let i = 0; i < F.length; i++) if (a >= F[i][0] && a < F[i][1]) act = i; let hechos = 0; for (let i = 1; i < F.length; i++) if (a >= F[i][1]) hechos = i;
  ctx.translate(cx + (W * .0) * ea, cy); ctx.rotate(-.035 + (fin > 0 ? -.2 * ea : 0)); ctx.scale(S, S); ctx.lineJoin = 'round';
  if (fin < 1) { ctx.globalAlpha = A * (1 - clamp(fin / .45));
    const quieto = act >= 0 ? F[act][5] : hechos > 0 ? F[hechos][5] : [TL, TR, BR, BL];
    /* la sombra de la hoja en la mesa, y la hoja quieta (el dorso con su letra) con las solapas ya posadas encima */
    ctx.save(); ctx.translate(.018, .026); ctx.fillStyle = 'rgba(14,14,30,.4)'; path(quieto); ctx.fill(); ctx.restore();
    ctx.save(); path(quieto); ctx.clip(); if (hechos >= 5) { hoja(true); ctx.fillStyle = 'rgba(40,40,70,.1)'; ctx.fillRect(-.5, y0, 1, 1.414); } else { hoja(false); letra(); for (let j = 1; j <= Math.min(hechos, 4); j++) posada(j); }
    /* las marcas de los pliegues ya hechos (la del centro, sobre todo) */
    if (a > .1 && hechos < 5) { ctx.strokeStyle = 'rgba(96,96,116,.4)'; ctx.lineWidth = .0035; ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(0, -y0); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(.004, y0); ctx.lineTo(.004, -y0); ctx.stroke(); }
    ctx.restore(); ctx.strokeStyle = 'rgba(96,96,112,.6)'; ctx.lineWidth = .004; path(quieto); ctx.stroke();
    /* la solapa que se está plegando */
    if (act >= 0) { const f = F[act], u = (a - f[0]) / (f[1] - f[0]), th = act === 0 ? PI * .93 * Math.pow(Math.sin(PI * clamp(u * 1.04)), .7) : PI * sm(clamp(u * 1.12)), c = Math.cos(th), lev = Math.sin(th);
      /* la raya de puntos por donde va a doblarse */
      if (u < .5) { const d = [-f[3][1], f[3][0]]; ctx.save(); path(act === 0 ? [TL, TR, BR, BL] : F[act - 1][5]); ctx.clip(); ctx.strokeStyle = `rgba(60,70,130,${.7 * (1 - u * 2)})`; ctx.lineWidth = .006; ctx.setLineDash([.03, .022]); ctx.beginPath(); ctx.moveTo(f[2][0] - d[0] * 2, f[2][1] - d[1] * 2); ctx.lineTo(f[2][0] + d[0] * 2, f[2][1] + d[1] * 2); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      /* su sombra sobre la hoja */
      ctx.save(); path(quieto); ctx.clip(); ctx.translate(.012 + .03 * lev, .016 + .05 * lev); giro(f[2], f[3], c, 0); ctx.fillStyle = `rgba(14,14,40,${.16 + .2 * lev})`; path(f[4]); ctx.fill(); ctx.restore();
      ctx.save(); giro(f[2], f[3], c, lev); path(f[4]); ctx.clip();
      if (c > 0) { hoja(false); letra(); for (let j = 1; j <= Math.min(hechos, 4); j++) posada(j); } else { hoja(true); ctx.fillStyle = 'rgba(40,40,70,.06)'; ctx.fillRect(-.5, y0, 1, 1.414); }
      ctx.fillStyle = c > 0 ? `rgba(255,255,255,${.16 * lev})` : `rgba(20,20,50,${.2 * lev})`; ctx.fillRect(-.6, y0 - .1, 1.2, 1.7); ctx.restore();
      ctx.save(); giro(f[2], f[3], c, lev); ctx.strokeStyle = 'rgba(80,80,100,.7)'; ctx.lineWidth = .005; path(f[4]); ctx.stroke(); ctx.restore();
      /* las manos: una sujeta, la otra lleva la esquina */
      if (o.manos !== false) { const mano = (p, ang, al) => { ctx.save(); ctx.globalAlpha = A * al; ctx.translate(p[0], p[1]); ctx.rotate(ang);
          const gr = (r, g, b, a0) => { const q = ctx.createLinearGradient(0, 0, 0, .62); q.addColorStop(0, `rgba(${r},${g},${b},${a0})`); q.addColorStop(.3, `rgba(${r},${g},${b},${a0 * .92})`); q.addColorStop(1, `rgba(${r},${g},${b},0)`); return q; };
          ctx.fillStyle = gr(14, 14, 30, .28); ctx.beginPath(); ctx.roundRect(-.08, -.035, .2, .7, .035); ctx.fill(); ctx.fillStyle = gr(176, 134, 86, .96); ctx.beginPath(); ctx.roundRect(-.1, -.055, .2, .7, .035); ctx.fill(); ctx.fillStyle = gr(214, 174, 122, .96); ctx.beginPath(); ctx.roundRect(-.1, -.055, .175, .7, .035); ctx.fill();
          ctx.strokeStyle = 'rgba(150,110,70,.5)'; ctx.lineWidth = .006; ctx.beginPath(); ctx.moveTo(-.07, .085); ctx.lineTo(.05, .085); ctx.stroke(); ctx.restore(); };
        const kp = giroP(f[2], f[3], c, lev, f[6]), der = f[3][0] > 0, en = clamp(u / .12) * clamp((1 - u) / .12); mano([kp[0] + (der ? .05 : -.05), kp[1] + .03], der ? -.5 : .5, en); mano(der ? [-.3, -y0 - .1] : [.3, -y0 - .1], der ? .25 : -.25, en * .9); } } }
  /* 5 · el avión: sale del papel doblado, de canto y con el morro arriba, y se vuelve hacia la cámara abriendo las alas */
  if (fin > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; const L = hs * lerp(.8, .86, ea), ax = cx + lerp(-S * .22, 0, ea), ay = cy + lerp(S * .02, -hs * .02, ea);
    ctx.fillStyle = `rgba(14,14,30,${.26 * A * clamp((fin - .25) / .5)})`; ctx.beginPath(); ctx.ellipse(ax + L * .03, ay + L * (.12 + .1 * ea), L * lerp(.1, .42, ea), L * lerp(.42, .1, ea), lerp(0, -.25, ea), 0, TAU); ctx.fill();
    avionPxMN(ax, ay, L, { rot: lerp(-PI / 2, -.2, ea), rumbo: lerp(.02, .32, ea), elev: lerp(.1, .6, ea), alabeo: Math.sin(ea * PI) * -.25, cabeceo: 0, col: o.col ?? 0, a: A * clamp(fin / .35), tinta: 1 }); ctx.setTransform(1, 0, 0, 1, 0, 0); }
  /* los cinco pasos, abajo: cinco cuadraditos */
  if (o.pasos !== false) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = A; const paso = a < .14 ? 1 : a < .3 ? 2 : a < .46 ? 3 : a < .72 ? 4 : 5, p = Math.max(2, Math.round(H / 240)), w = 5 * p, x0 = Math.round(W / 2 - (5 * w + 4 * 3 * p) / 2), yy = Math.round(H * .93);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#000'; ctx.fillRect(x0 + i * (w + 3 * p) - p, yy - p, w + 2 * p, w + 2 * p); ctx.fillStyle = i < paso ? '#fff' : 'rgb(70,74,86)'; ctx.fillRect(x0 + i * (w + 3 * p), yy, w, w); } }
  ctx.restore(); T0(); }
/* =========================== LA SILLA DE DIRECCIÓN =========================== */
/* una caja girada `ang` sobre la vertical, con el centro en (cx, cz), de la altura y0 a y1 y medios lados hx (a lo ancho de la silla) y hz (hacia su
   frente). Pinta las caras que ve la cámara, con la luz de arriba a la izquierda, y devuelve las que ha pintado: { front | back | left | right | top: [4 puntos] } */
function prismaMN(cx, cz, y0, y1, hx, hz, ang, col, o = {}) { const ca = Math.cos(ang), sa = Math.sin(ang), Wd = (lx, lz) => [cx + lx * ca + lz * sa, cz + lx * sa - lz * ca], C = [Wd(-hx, hz), Wd(hx, hz), Wd(hx, -hz), Wd(-hx, -hz)], out = {};
  if (Math.min(C[0][1], C[1][1], C[2][1], C[3][1]) - CAM.z < 14) return out;
  const cara = (n, a, b, nx, nz, k) => { const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; if (nx * (CAM.x - mx) + nz * (CAM.z - mz) <= 0) return; const br = .52 + .48 * clamp((nx * -.45 + nz * -.9) * .5 + .5) + k, P = [PJ(a[0], -y0, a[1]), PJ(b[0], -y0, b[1]), PJ(b[0], -y1, b[1]), PJ(a[0], -y1, a[1])];
    ctx.fillStyle = cssc(br >= 1 ? shc(col, (br - 1) * .5) : shc(col, br - 1)); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = .6 / U; ctx.stroke(); out[n] = P; };
  cara('back', C[2], C[3], -sa, ca, -.06); cara('left', C[3], C[0], -ca, -sa, 0); cara('right', C[1], C[2], ca, sa, 0); cara('front', C[0], C[1], sa, -ca, .04);
  if (-CAM.y > y1 && o.top !== false) { const P = C.map(c => PJ(c[0], -y1, c[1])); ctx.fillStyle = cssc(shc(col, o.topK ?? .16)); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); out.top = P; }
  return out; }
/* LA SILLA DE DIRECCIÓN en (x, z): un sillón de despacho negro, de respaldo alto (125 cm) y cinco ruedas. Vacía. o.giro (gira sobre su eje: 0 mira a
   cámara; π, de espaldas), o.rueda (la fase de las ruedas al rodar, en radianes), o.dir (hacia dónde rueda: −1 a la izquierda, 1 a la derecha: las
   ruedas se quedan atrás), o.k (escala). Se llama dentro de un put_ (ordénala por su z) */
function sillaDireccionMN(t, x, z, o = {}) { const g = o.giro ?? 0, k = o.k ?? 1, dir = o.dir ?? -1, rf = o.rueda ?? 0; if (z - 40 * k - CAM.z < 20) return; const s = PS(z) * k, ca = Math.cos(g), sa = Math.sin(g), Wd = (lx, lz) => [x + (lx * ca + lz * sa) * k, z + (lx * sa - lz * ca) * k];
  const NEGRO = [30, 30, 37], CROMO = [150, 156, 168];
  sombraContacto(x - 40 * k, x + 40 * k, z - 34 * k, z + 34 * k, { r: 30 * k, a: .6 });
  /* la estrella de cinco radios con sus ruedas (de lejos a cerca) y la columna de gas */
  const radios = []; for (let i = 0; i < 5; i++) { const an = g + i * TAU / 5 + .31; radios.push([x + Math.cos(an) * 33 * k, z + Math.sin(an) * 33 * k]); } radios.sort((p, q) => q[1] - p[1]);
  const hub = PJ(x, -12 * k, z); ctx.lineCap = 'round';
  const radio = ([rx, rz]) => { if (rz - CAM.z < 14) return; const sr = PS(rz) * k, p = PJ(rx, -8 * k, rz), w = PJ(rx - dir * 3.5 * k, -4.6 * k, rz);
    ctx.strokeStyle = 'rgb(70,74,84)'; ctx.lineWidth = 5.2 * s; ctx.beginPath(); ctx.moveTo(hub[0], hub[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.strokeStyle = cssc(CROMO); ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(hub[0], hub[1] - .8 * s); ctx.lineTo(p[0], p[1] - .8 * sr); ctx.stroke();
    ctx.fillStyle = 'rgb(60,64,72)'; ctx.fillRect(p[0] - 1.6 * sr, p[1], 3.2 * sr, 3 * sr); ctx.fillStyle = 'rgb(20,20,24)'; ctx.beginPath(); ctx.arc(w[0], w[1], 4.6 * sr, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(86,90,100)'; ctx.beginPath(); ctx.arc(w[0], w[1], 1.8 * sr, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(200,204,214,.7)'; ctx.beginPath(); ctx.arc(w[0] + Math.cos(rf) * 3.1 * sr, w[1] + Math.sin(rf) * 3.1 * sr, .8 * sr, 0, TAU); ctx.fill(); };
  radios.filter(r => r[1] >= z).forEach(radio);
  if (z - CAM.z > 20) { cil3([x, -10 * k, z], [x, -46 * k, z], 3.4 * k, CROMO, { shine: .7 }); cil3([x, -8 * k, z], [x, -14 * k, z], 6 * k, [58, 62, 70], { shine: .4 }); }
  radios.filter(r => r[1] < z).forEach(radio);
  /* el asiento, el respaldo alto con su cabecero y los dos brazos, de lejos a cerca */
  const P = [['asiento', 0, 3, 44, 57, 29, 27], ['respaldo', 0, -25, 50, 116, 29, 6.5], ['cabecero', 0, -25.5, 116, 126, 23, 7], ['brazoL', -31.5, 2, 67, 72, 4, 19], ['brazoR', 31.5, 2, 67, 72, 4, 19], ['posteL', -31.5, -2, 55, 67, 2.2, 2.6], ['posteR', 31.5, -2, 55, 67, 2.2, 2.6]]
    .map(q => ({ n: q[0], c: Wd(q[1], q[2]), q })).sort((p, q) => q.c[1] - p.c[1]);
  const Qf = (F, u, v) => [lerp(lerp(F[0][0], F[1][0], u), lerp(F[3][0], F[2][0], u), v), lerp(lerp(F[0][1], F[1][1], u), lerp(F[3][1], F[2][1], u), v)];
  for (const { n, c, q } of P) { const R = prismaMN(c[0], c[1], q[3] * k, q[4] * k, q[5] * k, q[6] * k, g, n.startsWith('poste') ? [60, 64, 74] : NEGRO, { topK: n === 'asiento' ? .1 : .2 });
    if (n === 'asiento' && R.top) { const a = Qf(R.top, .5, .5); ctx.fillStyle = 'rgba(150,160,190,.1)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], 20 * s, 5 * s, 0, 0, TAU); ctx.fill(); }
    if (n === 'respaldo' && R.front) { const Fc = R.front;   /* el capitoné: dos costuras, el brillo del cuero y cuatro botones (los dos de arriba miran) */
      { const a = Qf(Fc, .16, 0), b = Qf(Fc, .4, 1), gr = ctx.createLinearGradient(a[0], 0, b[0], 0); gr.addColorStop(0, 'rgba(160,170,200,0)'); gr.addColorStop(.5, 'rgba(160,170,200,.13)'); gr.addColorStop(1, 'rgba(160,170,200,0)'); ctx.fillStyle = gr; ctx.beginPath(); [[.1, .03], [.46, .03], [.46, .97], [.1, .97]].forEach(([u, v], i) => { const p = Qf(Fc, u, v); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.fill(); }
      for (const v of [.36, .68]) { const a = Qf(Fc, .04, v), b = Qf(Fc, .96, v); ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = 1.3 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(170,180,210,.1)'; ctx.lineWidth = .7 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1] + 1.2 * s); ctx.lineTo(b[0], b[1] + 1.2 * s); ctx.stroke(); }
      for (const [u, v, ojo] of [[.3, .84, 1], [.7, .84, 1], [.3, .52, 0], [.7, .52, 0]]) { const p = Qf(Fc, u, v); ctx.fillStyle = 'rgb(8,8,12)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2.3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = ojo ? 'rgba(214,222,255,.75)' : 'rgba(200,206,230,.3)'; ctx.beginPath(); ctx.arc(p[0] - .7 * s, p[1] - .7 * s, (ojo ? .95 : .7) * s, 0, TAU); ctx.fill(); } }
    if (n === 'respaldo' && R.back) { const Fc = R.back, a = Qf(Fc, .5, .04), b = Qf(Fc, .5, .96); ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 1.2 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); const c0 = Qf(Fc, .2, 0), c1 = Qf(Fc, .5, 1), gr = ctx.createLinearGradient(c0[0], 0, c1[0], 0); gr.addColorStop(0, 'rgba(160,170,200,0)'); gr.addColorStop(.5, 'rgba(160,170,200,.1)'); gr.addColorStop(1, 'rgba(160,170,200,0)'); ctx.fillStyle = gr; ctx.beginPath(); Fc.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.fill(); }
    if (n === 'cabecero' && R.front) { const a = Qf(R.front, .1, .9), b = Qf(R.front, .9, .9); ctx.strokeStyle = 'rgba(190,200,235,.22)'; ctx.lineWidth = 1 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
/* =========================== LA FOTO DE LA FIESTA (pantalla) =========================== */
/* La copia en color de la fiesta de Fermín en Rejilla (la que vio Lina): la calle gris de noche con farolillos y banderines, confeti, y los vecinos
   riendo a contraluz, con Fermín en el centro, a todo color y con gorrito. Se pinta una vez (MNX.foto, 720 × 540 con su borde blanco) */
function fotoPaintMN() { if (MNX.foto) return; const Wf = 720, Hf = 540, B = 26, c = mk(Wf, Hf), g = c.getContext('2d'), r = mulberry32(2311), iw = Wf - 2 * B, ih = Hf - 2 * B - 14, COL = [[255, 96, 110], [255, 190, 70], [110, 220, 150], [96, 180, 255], [250, 130, 220], [255, 240, 130]];
  g.fillStyle = 'rgb(250,248,240)'; g.fillRect(0, 0, Wf, Hf); g.save(); g.beginPath(); g.rect(B, B, iw, ih); g.clip(); g.translate(B, B);
  /* el cielo de noche y las torres iguales de Rejilla, con alguna ventana encendida */
  { const s = g.createLinearGradient(0, 0, 0, ih); s.addColorStop(0, 'rgb(26,30,76)'); s.addColorStop(.55, 'rgb(96,60,128)'); s.addColorStop(1, 'rgb(230,130,110)'); g.fillStyle = s; g.fillRect(0, 0, iw, ih); }
  for (let i = 0; i < 9; i++) { const x = i * 78 - 20, h = 150 + (i % 3) * 46; g.fillStyle = `rgb(${58 + (i % 2) * 10},${62 + (i % 2) * 10},${86 + (i % 2) * 12})`; g.fillRect(x, ih - 150 - h, 66, h + 150); for (let yy = 0; yy < 9; yy++) for (let xx = 0; xx < 4; xx++) { g.fillStyle = r() < .16 ? 'rgb(255,220,140)' : 'rgba(30,34,60,.7)'; g.fillRect(x + 8 + xx * 14, ih - 140 - h + yy * 22, 9, 13); } }
  /* la luz de la fiesta y el suelo */
  { const l = g.createRadialGradient(iw / 2, ih * .66, 20, iw / 2, ih * .66, iw * .62); l.addColorStop(0, 'rgba(255,214,150,.9)'); l.addColorStop(.5, 'rgba(255,150,110,.4)'); l.addColorStop(1, 'rgba(255,120,110,0)'); g.fillStyle = l; g.fillRect(0, 0, iw, ih); g.fillStyle = 'rgb(120,96,110)'; g.fillRect(0, ih - 92, iw, 92); const f = g.createLinearGradient(0, ih - 92, 0, ih); f.addColorStop(0, 'rgba(255,200,150,.5)'); f.addColorStop(1, 'rgba(60,40,70,.5)'); g.fillStyle = f; g.fillRect(0, ih - 92, iw, 92); }
  /* dos guirnaldas: una de farolillos y otra de banderines */
  for (const [y0, sag, kind] of [[36, 70, 0], [14, 54, 1]]) { const Y = x => y0 + Math.sin(x / iw * PI) * sag; g.strokeStyle = 'rgba(30,24,40,.8)'; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= iw; x += 12) x ? g.lineTo(x, Y(x)) : g.moveTo(x, Y(x)); g.stroke();
    for (let i = 0; i < 15; i++) { const x = 22 + i * (iw - 44) / 14, y = Y(x), col = COL[(i + kind * 2) % 6]; if (kind) { g.fillStyle = cssc(col); g.beginPath(); g.moveTo(x - 13, y + 1); g.lineTo(x + 13, y + 1); g.lineTo(x, y + 30); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(x - 13, y + 1); g.lineTo(x - 4, y + 1); g.lineTo(x - 2, y + 26); g.closePath(); g.fill(); }
      else { const gl = g.createRadialGradient(x, y + 16, 2, x, y + 16, 44); gl.addColorStop(0, cssc(col, .55)); gl.addColorStop(1, cssc(col, 0)); g.fillStyle = gl; g.fillRect(x - 44, y - 28, 88, 88); g.fillStyle = cssc(col); g.beginPath(); g.ellipse(x, y + 16, 11, 14, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(x - 3, y + 11, 3, 5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(40,30,40)'; g.fillRect(x - 5, y + 1, 10, 3); } } }
  /* los vecinos, a contraluz (teñidos de la noche, con su filo de luz), y Fermín en el centro, a todo color, con su gorrito */
  const figura = (id, f, x, base, cell, tinte, flip) => { if (!ELENCO[id]) return; const s = elencoCanvas(id, f), w = s.width * cell, h = s.height * cell, m = mk(w, h), q = m.getContext('2d'); q.imageSmoothingEnabled = false; if (flip) { q.translate(w, 0); q.scale(-1, 1); } q.drawImage(s, 0, 0, w, h); q.setTransform(1, 0, 0, 1, 0, 0);
    if (tinte) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = tinte; q.fillRect(0, 0, w, h); const rl = q.createLinearGradient(0, 0, w, 0); rl.addColorStop(flip ? 0 : 1, 'rgba(255,214,150,.0)'); rl.addColorStop(.5, 'rgba(255,214,150,.0)'); rl.addColorStop(flip ? 1 : 0, 'rgba(255,214,150,.3)'); q.fillStyle = rl; q.fillRect(0, 0, w, h); }
    g.fillStyle = 'rgba(40,20,50,.35)'; g.beginPath(); g.ellipse(x, base, w * .34, 7, 0, 0, TAU); g.fill(); g.drawImage(m, Math.round(x - w / 2), Math.round(base - h)); return [x, base - h, w, h]; };
  const T1 = 'rgba(64,38,92,.5)', T2 = 'rgba(52,32,84,.62)';
  [['becario', 96, T2, 0, 4], ['becario', 566, T2, 1, 4], ['hortensia', 40, T2, 0, 4], ['prospero', 628, T2, 1, 4]].forEach(([id, x, tn, fl, ce]) => figura(id, { happy: true }, x, ih - 58, ce, tn, fl));
  [['teo', 176, T1, 0], ['valeria', 250, T1, 0], ['rosa', 492, T1, 1], ['tito', 420, T1, 1], ['lola', 586, T1, 1], ['becario', 110, T1, 0]].forEach(([id, x, tn, fl]) => figura(id, { happy: true, talk: true }, x, ih - 26 - (x % 3) * 6, 5, tn, fl));
  { const R = figura('fermin', { happy: true }, iw / 2, ih - 14, 7, null, 0); if (R) { const hx = R[0] + 4, hy = R[1] + R[3] * .2; g.fillStyle = 'rgb(30,24,28)'; g.beginPath(); g.moveTo(hx - 30, hy + 3); g.lineTo(hx + 2, hy - 72); g.lineTo(hx + 34, hy + 3); g.closePath(); g.fill(); g.fillStyle = 'rgb(96,180,255)'; g.beginPath(); g.moveTo(hx - 24, hy); g.lineTo(hx + 2, hy - 62); g.lineTo(hx + 28, hy); g.closePath(); g.fill(); g.fillStyle = 'rgb(255,240,130)'; for (const [dx, dy] of [[-8, -12], [8, -22], [-1, -38], [10, -6]]) g.fillRect(hx + dx, hy + dy, 7, 7); g.fillStyle = 'rgb(255,96,110)'; g.beginPath(); g.arc(hx + 2, hy - 66, 9, 0, TAU); g.fill(); } }
  /* el confeti y el grano de la copia */
  for (let i = 0; i < 230; i++) { g.save(); g.translate(r() * iw, r() * ih); g.rotate(r() * TAU); g.fillStyle = cssc(COL[i % 6], .9); g.fillRect(-4, -2, 5 + r() * 6, 3 + r() * 3); g.restore(); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,0'},${.03 + r() * .04})`; g.fillRect(r() * iw, r() * ih, 2, 2); }
  { const v = g.createRadialGradient(iw / 2, ih / 2, ih * .4, iw / 2, ih / 2, iw * .7); v.addColorStop(0, 'rgba(20,10,40,0)'); v.addColorStop(1, 'rgba(20,10,40,.45)'); g.fillStyle = v; g.fillRect(0, 0, iw, ih); const br = g.createLinearGradient(0, 0, iw, ih); br.addColorStop(.3, 'rgba(255,255,255,0)'); br.addColorStop(.42, 'rgba(255,255,255,.1)'); br.addColorStop(.5, 'rgba(255,255,255,0)'); g.fillStyle = br; g.fillRect(0, 0, iw, ih); }
  g.restore(); g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 1; g.strokeRect(B + .5, B + .5, iw - 1, ih - 1);
  /* el pie de la copia: la fotocopiadora le puso la fecha */
  g.fillStyle = 'rgba(90,90,100,.8)'; g.font = '700 12px "Space Mono", monospace'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText('REJILLA · SÁBADO · 23:41', Wf - B, Hf - 20);
  MNX.foto = c; }
LOAD_MO.push(['Revelando la foto de la fiesta…', () => fotoPaintMN()]);
/* la foto en pantalla: centro (cx, cy) en px, ancho w en px. o.rot (.05), o.a */
function fotoFiestaPantMN(cx, cy, w, o = {}) { if (!MNX.foto) fotoPaintMN(); const a = o.a ?? 1; if (a <= .01) return; const F = MNX.foto, h = w * F.height / F.width;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.rotate(o.rot ?? .05); ctx.fillStyle = 'rgba(8,8,20,.4)'; ctx.fillRect(-w / 2 + w * .02, -h / 2 + w * .03, w, h); ctx.imageSmoothingEnabled = true; ctx.drawImage(F, -w / 2, -h / 2, w, h); ctx.restore(); T0(); }
/* =========================== EL CHARCO DE TÓNER =========================== */
/* El charco del tejado, con el centro en (x, z): la mancha seca y cuarteada de lo que fue (o.rx × o.rz: 170 × 95 cm) y, dentro, lo que queda mojado:
   gris oscuro y brillante. o.seco (0…1: lo mojado encoge hacia el centro), o.pico (0…1: del centro sale, despacio, la cabeza de la Copia, chorreando),
   o.f (opciones de su cuadro: quack…), o.flip. Se llama dentro de un put_. Devuelve { x, y, z }: el centro de la cabeza (y registra posMark('copia')) */
function charcoMN(t, x, z, o = {}) { const rx = o.rx ?? 170, rz = o.rz ?? 95, seco = clamp(o.seco ?? 0), pico = clamp(o.pico ?? 0), R = { x: x + 8, y: 14, z: z - 2 }; if (z - rz - CAM.z < 30) return R;
  const forma = th => 1 + .11 * Math.sin(3 * th + 1) + .07 * Math.sin(5 * th + 2.2) + .045 * Math.sin(8 * th + .6), N = 44;
  const poli = (k, ox = 0, oz = 0, f2 = 1) => { ctx.beginPath(); for (let i = 0; i < N; i++) { const th = i / N * TAU, rr = lerp(1, forma(th), f2) * k, p = PJ(x + ox + Math.cos(th) * rx * rr, 0, z + oz + Math.sin(th) * rz * rr); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.closePath(); };
  const s = PS(z), w = lerp(1, .4, seco), a0 = PJ(x, 0, z + rz), a1 = PJ(x, 0, z - rz);
  /* 1 · la mancha seca: el cerco, la costra mate y sus grietas */
  ctx.fillStyle = 'rgba(40,40,48,.32)'; poli(1.07); ctx.fill(); ctx.fillStyle = 'rgb(84,84,92)'; poli(1); ctx.fill(); ctx.fillStyle = 'rgb(112,112,120)'; poli(.94, -4, 2); ctx.fill();
  ctx.save(); poli(1); ctx.clip(); ctx.strokeStyle = 'rgba(30,30,38,.8)'; ctx.lineWidth = Math.max(.7 / U, .9 * s); ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i < 46; i++) { const th = hsh(i, 31) * TAU; let rr = .28 + hsh(i, 37) * .5; const q = []; for (let j = 0; j < 4; j++) { const t2 = th + (hsh(i * 5 + j, 41) - .5) * .28 * j; q.push(PJ(x + Math.cos(t2) * rx * rr, 0, z + Math.sin(t2) * rz * rr)); rr += .09 + hsh(i + j, 43) * .1; } q.forEach((p, j) => j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); }
  for (let i = 0; i < 30; i++) { const th = hsh(i, 51) * TAU, rr = .4 + hsh(i, 53) * .6, p = PJ(x + Math.cos(th) * rx * rr, 0, z + Math.sin(th) * rz * rr), p2 = PJ(x + Math.cos(th + .16) * rx * rr * 1.02, 0, z + Math.sin(th + .16) * rz * rr * 1.02); ctx.moveTo(p[0], p[1]); ctx.lineTo(p2[0], p2[1]); } ctx.stroke();
  ctx.strokeStyle = 'rgba(150,150,160,.25)'; ctx.lineWidth = Math.max(.5 / U, .4 * s); ctx.translate(.8 * s, .8 * s); ctx.stroke(); ctx.restore();
  /* 2 · lo que queda mojado: negro brillante, con el cielo dentro */
  { const g = ctx.createLinearGradient(0, a0[1], 0, a1[1]); g.addColorStop(0, 'rgb(150,120,136)'); g.addColorStop(.3, 'rgb(52,48,62)'); g.addColorStop(1, 'rgb(10,10,16)'); ctx.fillStyle = 'rgba(16,16,22,.8)'; poli(w * .86 + .03, 0, 0, .8); ctx.fill(); ctx.fillStyle = g; poli(w * .86, 0, 0, .8); ctx.fill();
    ctx.save(); poli(w * .86, 0, 0, .8); ctx.clip(); for (let i = 0; i < 4; i++) { const p = PJ(x + (hsh(i, 61) - .5) * rx * w * 1.1 + Math.sin(t * .4 + i) * 6, 0, z + (.15 + hsh(i, 63) * .5) * rz * w); ctx.fillStyle = `rgba(255,226,206,${.1 + .06 * Math.sin(t * .7 + i * 2)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], (30 + hsh(i, 67) * 40) * s * w, 2.2 * s, 0, 0, TAU); ctx.fill(); }
    /* las ondas de lo que sale */
    if (pico > .02) for (let i = 0; i < 3; i++) { const f = (t * .45 + i / 3) % 1, p = PJ(R.x, 0, R.z); ctx.strokeStyle = `rgba(214,214,230,${.45 * (1 - f) * Math.min(1, pico * 3)})`; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], (14 + f * 70) * s, (14 + f * 70) * s * .32, 0, 0, TAU); ctx.stroke(); }
    ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); poli(w * .86, 0, 0, .8); ctx.stroke(); }
  /* 3 · el pico: la cabeza de Ramiro Copia sale del charco, recortada por la línea del tóner, chorreando */
  if (pico > .01) { const f = { feet: false, ...(o.f || {}) }, c = typeof copiaCanvas === 'function' ? copiaCanvas(f, 0) : elencoCanvas(ELENCO.copia ? 'copia' : 'ramiro', { spy: true, ...f }), cell = pxCell('ramiro', R.z), [fx, fy] = pxFoot(R.x, 0, R.z), filas = Math.max(1, Math.round(pico * 13));
    pxBlit(c, fx, fy + (c.height - filas) * cell, cell, { crop: filas, flip: o.flip });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    /* el tóner que le chorrea por el ala del sombrero y por el pico: gotas de un píxel de sprite */
    for (let i = 0; i < 6; i++) { const u = (t * (.5 + hsh(i, 71) * .5) + hsh(i, 73)) % 1, dx = Math.round((hsh(i, 75) - .5) * 14) * cell, top = fy - filas * cell + cell * 5; if (filas < 6) break; ctx.fillStyle = `rgba(20,20,26,${.9 * (1 - u)})`; ctx.fillRect(Math.round(fx + dx), Math.round(top + u * (filas - 5) * cell), cell, cell * (1 + (i % 2))); }
    /* el borde del tóner alrededor del cuello: tapa el corte */
    ctx.fillStyle = 'rgb(18,18,24)'; ctx.beginPath(); ctx.ellipse(fx, fy + cell * .5, cell * 9.5, cell * 2.1, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(214,214,230,.3)'; ctx.beginPath(); ctx.ellipse(fx - cell * 2, fy + cell * .2, cell * 4, cell * .6, 0, 0, TAU); ctx.fill(); ctx.restore(); T0();
    R.y = filas * 2.6 * .55; posMark('copia', R.x, 0, R.z, filas * 2.6); }
  return R; }

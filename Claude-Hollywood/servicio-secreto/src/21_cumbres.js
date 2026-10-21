/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · LAS CUMBRES
   Montañas pintadas una vez, píxel a píxel (no dientes de sierra):
   · la silueta es la envolvente de picos con laderas casi rectas y un borde con ruido;
   · cada pico tiene una arista que baja serpenteando: la cara que mira al sol se aclara y la otra queda en sombra;
   · el relieve es ruido «ridged» estirado a lo largo de la línea de caída: canaladas y espolones con su luz;
   · la nieve cubre lo alto y baja por las canaladas en lenguas; las crestas más afiladas se quedan en roca;
   · la bruma sube desde la base y aclara cada cordillera según lo lejos que esté.
   paintMacizo(w, h, o) → lienzo transparente; o.sun (+1 sol a la derecha), o.peaks, o.top0/top1 (altura de las cimas en
   fracción de h), o.snow (fracción de la altura cubierta), o.haze (0…1), o.pal ('tarde' | 'noche' | 'dia').
   ===================================================================== */
const CUMBRE_PAL = {
  tarde: { rl: [164, 128, 128], rs: [66, 70, 112], sl: [255, 240, 226], ss: [150, 160, 210], hz: [232, 204, 206] },
  dia: { rl: [168, 162, 166], rs: [92, 104, 136], sl: [252, 252, 255], ss: [170, 190, 226], hz: [214, 226, 242] },
  noche: { rl: [70, 76, 112], rs: [30, 34, 66], sl: [190, 204, 240], ss: [96, 110, 166], hz: [50, 56, 96] } };
function paintMacizo(w, h, o = {}) {
  w = Math.round(w); h = Math.round(h); const r = mulberry32(o.seed ?? 1), sd = (o.seed ?? 1) * 13.7, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  const n = o.peaks ?? 5, sun = o.sun ?? 1, pal = typeof o.pal === 'object' ? o.pal : CUMBRE_PAL[o.pal ?? 'tarde'], haze = o.haze ?? .2, snowF = o.snow ?? .45;
  /* picos grandes y hombros pequeños entre ellos; cada ladera con su propia curva (empinada arriba, más suave abajo) */
  const P = []; for (let i = 0; i < n; i++) { const big = i % 2 === 0 || r() < .3, x = (i + .2 + r() * .6) / n * w, top = h * (big ? lerp(o.top0 ?? .05, o.top1 ?? .4, r()) : lerp(o.top1 ?? .4, .7, r())), sp = w / n * (big ? 1 : .55);
    P.push({ x, top, wl: sp * (.6 + r() * .8), wr: sp * (.6 + r() * .8), pl: .75 + r() * .4, pr: .75 + r() * .4, sk: (r() - .5) * .6 }); }
  const prof = (p, x) => { const dx = x - p.x; return p.top + Math.pow(Math.abs(dx) / (dx < 0 ? p.wl : p.wr), dx < 0 ? p.pl : p.pr) * (h - p.top) * .9; };
  /* la silueta (cada columna, el pico que sobresale) */
  const topY = new Float32Array(w);
  for (let x = 0; x < w; x++) { let best = 1e9; for (let i = 0; i < n; i++) best = Math.min(best, prof(P[i], x)); topY[x] = best + FBM(x * .011, sd, 4) * h * .05 + N2(x * .07, sd + 3) * h * .007; }
  const fx = o.fx ?? 1 / 38, fy = o.fy ?? 1 / 160, gw = o.gully ?? 1 / 26;
  for (let y = 0; y < h; y++) {
    let Rp = 0; const jit = FBM(y * .008, sd + 5) * w / n * .35;
    for (let x = 0; x < w; x++) {
      const k = (y * w + x) * 4, ty = topY[x]; if (y < ty - 1) { Rp = 0; continue; }
      /* a qué pico pertenece este punto: al que está más alto en x desplazada (las vaguadas entre picos bajan serpenteando) */
      const xj = x + jit; let bi = 0, bv = 1e9; for (let i = 0; i < n; i++) { const v = prof(P[i], xj); if (v < bv) { bv = v; bi = i; } }
      const p = P[bi], dep = clamp((y - p.top) / (h - p.top)), ridgeX = p.x + (y - p.top) * p.sk + FBM(y * .006, sd + bi) * w / n * .3 * dep, face = x < ridgeX ? -1 : 1;
      /* las canaladas bajan inclinadas, alejándose de la arista */
      const u = x + face * (y - ty) * .6;
      let R = 0, a = .55, f = 1; for (let oc = 0; oc < 3; oc++) { R += a * (1 - Math.abs(N2(u * fx * f + sd, y * fy * f))); a *= .5; f *= 2.1; } R /= .9625;
      const dR = x > 0 && y >= topY[x - 1] ? R - Rp : 0; Rp = R;
      const near = clamp((y - ty) / 5), edge = clamp(Math.abs(x - ridgeX) / 6), lit = face * sun * (.34 * edge + .1) * near + dR * sun * 30 + (R - .6) * .3, sh = clamp(.5 + lit);
      /* la nieve: lo alto entero y lenguas por las canaladas; las crestas más finas, en roca */
      const gul = N2(u * gw + sd * 2, y * .004), sl = ty + (h - ty) * snowF * (.75 + .5 * FBM(x * .004, sd + 9)) + gul * (h - ty) * .45 * (o.fingers ?? 1), sn = clamp((sl - y) / 8) * (R > .88 && y > ty + 10 ? .2 : 1);
      const rock = mixc(pal.rs, pal.rl, clamp(sh * 1.1 - .1)), strata = .5 + .5 * Math.sin(y * .35 + N2(x * .05, y * .02) * 4), rockS = mixc(rock, shc(rock, -.22), strata * .35 * (1 - sh * .5));
      const snow = mixc(pal.ss, pal.sl, clamp(sh * 1.2 - .1)); let col = mixc(rockS, snow, sn);
      col = mixc(col, pal.hz, clamp(haze + Math.pow(dep, 2) * (o.mist ?? .55)));
      const aa = clamp(y - ty + 1) * (o.fadeBottom ? 1 - clamp((y - h * (1 - o.fadeBottom)) / (h * o.fadeBottom)) : 1);
      d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255 * aa;
    }
  }
  g.putImageData(im, 0, 0); c.tops = topY; return c;
}
/* ---------- cordillera en perspectiva: un terreno alpino de verdad (mapa de alturas) visto desde el valle ----------
   El terreno se genera una vez (ruido «ridged» multifractal con el dominio deformado); cada celda recibe su color según la luz
   del sol (en tres bandas, para que siga pareciendo ilustración), la pendiente (la nieve no se queda en las paredes), la altura
   (bosque abajo, roca, nieve arriba) y la concavidad (las canaladas, más oscuras). Luego se dibuja columna a columna de delante
   hacia atrás con un búfer de altura (cada columna solo pinta lo que asoma por encima de lo ya pintado) y bruma según la distancia. */
const ALPES = {};
function terrenoAlpino(seed, N = 512) {
  const key = seed + '|' + N; if (ALPES[key]) return ALPES[key];
  const Hm = new Float32Array(N * N), sd = seed * 7.31;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const wx = i + FBM(i * .012 + sd, j * .012, 3) * 40, wy = j + FBM(i * .012, j * .012 + sd, 3) * 40;
    let v = 0, a = .5, f = 2.2 / N, wgt = 1; for (let o = 0; o < 5; o++) { let n = 1 - Math.abs(N2(wx * f + sd, wy * f - sd)); n *= n; n *= wgt; wgt = clamp(n * 1.6); v += n * a; a *= .5; f *= 2.05; }
    const env = .55 + .9 * clamp(.5 + FBM(i * 2.6 / N + sd * .3, j * 2.6 / N, 3) * 1.4); Hm[j * N + i] = v * env; }
  return (ALPES[key] = { Hm, N });
}
function paintCordilleraVox(w, h, o = {}) {
  w = Math.round(w); h = Math.round(h); const T = terrenoAlpino(o.seed ?? 1), N = T.N, Hm = T.Hm, pal = typeof o.pal === 'object' ? o.pal : CUMBRE_PAL[o.pal ?? 'tarde'];
  const night = o.pal === 'noche', c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  /* el perfil de altura: el valle delante (bajo) y las cumbres al fondo */
  const near = o.near ?? .25, far = o.far ?? .95, rise = (j) => { const u = j / N; return clamp((u - near) / (far - near)); };
  const HS = (o.hs ?? .3) * N, hAt = (i, j) => { i = clamp(i, 0, N - 1.001); j = clamp(j, 0, N - 1.001); const i0 = i | 0, j0 = j | 0, fi = i - i0, fj = j - j0, a = Hm[j0 * N + i0], b = Hm[j0 * N + i0 + 1], cc = Hm[(j0 + 1) * N + i0], dd = Hm[(j0 + 1) * N + i0 + 1];
    const v = lerp(lerp(a, b, fi), lerp(cc, dd, fi), fj), rr = rise(j); return (v * (.35 + .65 * rr) * Math.pow(rr, .7) + .02) * HS; };
  /* la luz: el sol bajo, de lado (o.sun > 0, a la derecha) y algo de frente */
  const L = (() => { const x = (o.sun ?? 1) * .8, y = -.35, z = .55, l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; })();
  const col = new Uint8ClampedArray(N * N * 3), snowH = o.snow ?? .42, treeH = o.trees ?? .16, sd = (o.seed ?? 1) * 3.3;
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
    const hc = hAt(i, j), RF = (o.relief ?? 170) / HS, dx = (hAt(i + 2, j) - hAt(i - 2, j)) * RF * .25, dz = (hAt(i, j + 2) - hAt(i, j - 2)) * RF * .25, nl = Math.hypot(dx, 1, dz), nx = -dx / nl, ny = 1 / nl, nz = -dz / nl;
    const sh = nx * L[0] + ny * (-L[1]) + nz * (-L[2]) * .3, curv = (hAt(i + 1, j) + hAt(i - 1, j) + hAt(i, j + 1) + hAt(i, j - 1) - 4 * hc) * RF * 2;
    /* tres bandas de luz con el borde suave */
    const band = clamp((sh - .6) / .1) * .5 + clamp((sh - .3) / .1) * .5, steep = 1 - ny, hn = hc / HS;
    const nz2 = N2(i * .06 + sd, j * .06) * .1, snowy = Math.max(clamp((.36 - steep + (hn - snowH) * 1.6 + nz2) / .07), clamp((.27 - steep + nz2) / .06)), forest = clamp((treeH - hn) / .03) * clamp((.55 - steep) / .1) * clamp((N2(i * .07 - sd, j * .07) + .15) / .1) * (1 - snowy * .4);
    let cR = mixc(pal.rs, pal.rl, band); if (snowy > 0) cR = mixc(cR, mixc(pal.ss, pal.sl, band), snowy);
    if (forest > 0) { const fg = night ? [[18, 30, 40], [30, 46, 60]] : [[36, 62, 60], [70, 98, 84]], spk = N2(i * .9, j * .9) > .25 ? .55 : 0; cR = mixc(cR, mixc(mixc(fg[0], fg[1], band), pal.sl, spk * (night ? .3 : .6)), forest); }
    if (curv < 0) cR = shc(cR, clamp(curv * .6, -.25, 0));
    const k = (j * N + i) * 3; col[k] = cR[0]; col[k + 1] = cR[1]; col[k + 2] = cR[2]; }
  /* el dibujo: cada columna de pantalla lanza un rayo hacia el fondo */
  const bot = new Float32Array(w), camH = (o.camH ?? .12) * HS, hor = h * (o.horizon ?? .62), F = w * (o.fov ?? .55), cx = N * (o.cx ?? .5), haze = pal.hz, hk = o.hazeK ?? 1.1, z0 = N * (o.start ?? near), ybuf = new Float32Array(w).fill(h);
  for (let sx = 0; sx < w; sx++) {
    const rx = (sx - w / 2) / F; ybuf[sx] = bot[sx] = Math.min(h, hor + (camH - hAt(cx + rx * z0, z0)) / z0 * F * (o.vk ?? 1));
    for (let z = z0, dzs = .35; z < N * (far + .02); z += dzs, dzs *= 1.005) {
      const i = cx + rx * z, j = z; if (i < 1 || i > N - 2) continue; const hh = hAt(i, j), sy = hor + (camH - hh) / z * F * (o.vk ?? 1);
      if (sy < ybuf[sx]) { const ii = i | 0, jj = j | 0, fi = i - ii, fj = j - jj, k = (jj * N + ii) * 3, k2 = k + 3, k3 = k + N * 3, k4 = k3 + 3, fz = 1 - Math.exp(-((z - z0) / N) * hk), bl = q => lerp(lerp(col[k + q], col[k2 + q], fi), lerp(col[k3 + q], col[k4 + q], fi), fj);
        const R = lerp(bl(0), haze[0], fz), G = lerp(bl(1), haze[1], fz), B = lerp(bl(2), haze[2], fz);
        for (let y = Math.max(0, Math.floor(sy)); y < ybuf[sx]; y++) { const q = (y * w + sx) * 4; d[q] = R; d[q + 1] = G; d[q + 2] = B; d[q + 3] = 255; }
        ybuf[sx] = Math.max(0, sy); } }
    /* el borde de arriba de la columna, suavizado */ const yt = ybuf[sx]; if (yt > 0 && yt < h) { const q = (Math.floor(yt) * w + sx) * 4; d[q + 3] = 255 * (1 - (yt - Math.floor(yt))); }
  }
  g.putImageData(im, 0, 0); c.ybuf = ybuf; c.bot = bot; return c;
}
/* pinos pequeños para bosques lejanos (lienzos de unos pocos px, con tronco, cara al sol y nieve) */
function pinitos(pal = 'tarde') {
  const L = [], night = pal === 'noche';
  for (let i = 0; i < 6; i++) { const hh = 16 + i * 7, ww = hh * .5, cv = mk(ww + 4, hh + 4), g = cv.getContext('2d'), r = mulberry32(300 + i), cx = cv.width / 2;
    g.fillStyle = night ? 'rgb(30,24,30)' : 'rgb(80,58,46)'; g.fillRect(cx - 1, hh - hh * .14, 2, hh * .16 + 2);
    const tiers = 3 + (i > 2 ? 1 : 0); for (let k = 0; k < tiers; k++) { const v = k / tiers, yb = hh * (.9 - v * .78), wt = ww / 2 * (1 - v * .7), ht = hh * .34;
      g.fillStyle = night ? 'rgb(22,36,48)' : 'rgb(40,74,66)'; g.beginPath(); g.moveTo(cx - wt, yb); g.lineTo(cx, yb - ht); g.lineTo(cx + wt, yb); g.fill();
      g.fillStyle = night ? 'rgb(34,52,70)' : 'rgb(66,104,86)'; g.beginPath(); g.moveTo(cx, yb - ht); g.lineTo(cx + wt, yb); g.lineTo(cx + wt * .2, yb); g.fill();
      g.fillStyle = night ? 'rgba(170,186,230,.9)' : 'rgba(252,250,255,.95)'; g.beginPath(); g.moveTo(cx - wt * .75, yb - 1); g.lineTo(cx - wt * .1, yb - ht * .55); g.lineTo(cx + wt * .55, yb - 1.5); g.lineTo(cx, yb - ht * .3); g.fill(); }
    L.push(cv); }
  return L;
}
/* un bosque sobre una línea de suelo y(x): filas de pinitos, los de atrás más pequeños y con bruma */
function bosque(g, x0, x1, yAt, o = {}) {
  const r = mulberry32(o.seed ?? 5), P = o.pines, dens = o.dens ?? .5, rows = o.rows ?? 3;
  for (let row = 0; row < rows; row++) { const k = o.k ?? 1, sc = k * (.6 + row / rows * .5), step = 14 * sc / dens;
    for (let x = x0; x < x1; x += step * (.5 + r())) { if (o.gap && o.gap(x)) continue; const y = yAt(x) + row * 7 * k + r() * 5 * k, cv = P[Math.min(P.length - 1, (r() * 3 + row * 1.2) | 0)], s = sc * (.8 + r() * .5);
      g.globalAlpha = o.a ?? 1; g.drawImage(cv, x - cv.width * s / 2, y - cv.height * s, cv.width * s, cv.height * s); } }
  g.globalAlpha = 1;
}
/* ---------- Almagre visto desde la montaña: casas en filas (las de atrás más pequeñas), tejados con nieve, la torre del reloj,
   la cúpula del Invernadero, humo de las chimeneas y, de noche, las ventanas encendidas ---------- */
function casitasAlmagre(g, cx, cy, night, seed = 4) {
  const r = mulberry32(seed), cols = [[214, 140, 110], [236, 200, 150], [200, 110, 90], [240, 226, 190], [190, 160, 130], [226, 176, 120]];
  const casa = (x, y, s) => { const c = cols[(r() * cols.length) | 0], w = (14 + r() * 8) * s, hh = (9 + r() * 6) * s, d = 5 * s, rf = (6 + r() * 3) * s;
    g.fillStyle = cssc(night ? shc(c, -.62) : c); g.fillRect(x - w / 2, y - hh, w, hh);
    g.fillStyle = cssc(night ? shc(c, -.75) : shc(c, -.28)); g.beginPath(); g.moveTo(x + w / 2, y - hh); g.lineTo(x + w / 2 + d, y - hh - d * .5); g.lineTo(x + w / 2 + d, y - d * .5); g.lineTo(x + w / 2, y); g.fill();
    /* el tejado (a dos aguas) con la nieve encima */
    g.fillStyle = night ? 'rgb(50,30,34)' : 'rgb(150,60,50)'; g.beginPath(); g.moveTo(x - w / 2 - 1.5 * s, y - hh); g.lineTo(x - w / 2 + d * .5, y - hh - rf); g.lineTo(x + w / 2 + d * 1.2, y - hh - rf - d * .4); g.lineTo(x + w / 2 + d + 1.5 * s, y - hh - d * .5); g.lineTo(x + w / 2, y - hh); g.closePath(); g.fill();
    g.fillStyle = night ? 'rgba(170,186,226,.95)' : 'rgba(252,252,255,.97)'; g.beginPath(); g.moveTo(x - w / 2 - 1 * s, y - hh - 1 * s); g.lineTo(x - w / 2 + d * .5, y - hh - rf); g.lineTo(x + w / 2 + d * 1.2, y - hh - rf - d * .4); g.lineTo(x + w / 2 + d * .6, y - hh - rf * .45); g.lineTo(x - w / 2 + d * .2, y - hh - rf * .3); g.closePath(); g.fill();
    for (let k = 0; k < 2; k++) { const wx = x - w / 2 + w * (.22 + k * .42), wy = y - hh * .62; g.fillStyle = night ? (r() < .75 ? 'rgb(255,206,120)' : 'rgb(40,30,40)') : 'rgba(80,70,80,.75)'; g.fillRect(wx, wy, 2.4 * s, 2.8 * s); }
    if (r() < .5) { const chx = x + w * .2; g.fillStyle = night ? 'rgb(40,30,34)' : 'rgb(120,70,60)'; g.fillRect(chx, y - hh - rf - 3 * s, 2.4 * s, 5 * s); g.fillStyle = night ? 'rgba(150,160,200,.25)' : 'rgba(250,250,255,.55)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(chx + 1 + k * 2.5 * s, y - hh - rf - 6 * s - k * 4 * s, (1.5 + k) * s, 0, TAU); g.fill(); } } };
  /* filas de atrás hacia delante */
  const rows = 6; for (let k = 0; k < rows; k++) { const s = .55 + k * .12, y = cy - 46 + k * 17 * (1 + k * .08), half = 150 + k * 40; for (let x = cx - half; x < cx + half; x += (20 + r() * 10) * s) { if (Math.abs(x - cx - 30) < 26 && k > 1 && k < 4) continue; casa(x + r() * 4, y + r() * 3, s); } }
  /* la torre del reloj y la cúpula del Invernadero */
  { const x = cx + 30, y = cy + 14, s = 1.1; g.fillStyle = night ? 'rgb(70,56,60)' : 'rgb(214,170,120)'; g.fillRect(x - 6 * s, y - 64 * s, 12 * s, 64 * s); g.fillStyle = night ? 'rgb(50,40,44)' : 'rgb(170,120,90)'; g.fillRect(x + 6 * s, y - 62 * s, 3 * s, 62 * s);
    g.fillStyle = night ? 'rgb(255,226,160)' : 'rgb(250,244,226)'; g.beginPath(); g.arc(x, y - 50 * s, 4 * s, 0, TAU); g.fill(); g.fillStyle = night ? 'rgb(40,26,30)' : 'rgb(140,56,46)'; g.beginPath(); g.moveTo(x - 8 * s, y - 64 * s); g.lineTo(x, y - 82 * s); g.lineTo(x + 9 * s, y - 64 * s); g.fill(); g.fillStyle = night ? 'rgba(170,186,226,.9)' : 'rgba(252,252,255,.95)'; g.beginPath(); g.moveTo(x - 7 * s, y - 65 * s); g.lineTo(x, y - 80 * s); g.lineTo(x - 2 * s, y - 66 * s); g.fill(); }
  { const x = cx - 120, y = cy - 4, R = 34; g.fillStyle = night ? 'rgba(90,120,150,.85)' : 'rgba(190,226,236,.95)'; g.beginPath(); g.ellipse(x, y, R, R * .8, 0, PI, TAU); g.fill(); g.strokeStyle = night ? 'rgba(150,180,220,.6)' : 'rgba(110,150,160,.8)'; g.lineWidth = 1; for (let k = -3; k <= 3; k++) { g.beginPath(); g.ellipse(x, y, Math.abs(k) * R / 3.5 + .1, R * .8, 0, PI, TAU); g.stroke(); }
    g.fillStyle = night ? 'rgba(170,186,226,.9)' : 'rgba(252,252,255,.95)'; g.beginPath(); g.ellipse(x - R * .2, y - R * .7, R * .55, R * .12, -.1, 0, TAU); g.fill(); if (night) { const gl = g.createRadialGradient(x, y - 10, 0, x, y - 10, 50); gl.addColorStop(0, 'rgba(160,240,200,.35)'); gl.addColorStop(1, 'rgba(160,240,200,0)'); g.fillStyle = gl; g.fillRect(x - 50, y - 60, 100, 100); } }
}
/* ---------- el valle que se ve desde la cima (teleférico, ventanales, planeo): de tarde y de noche ----------
   cielo · cordillera en perspectiva (dos terrenos: las cumbres lejanas y los montes del medio con bosque) · bruma ·
   el llano nevado con setos y la carretera · Almagre con el estanque helado · una loma cercana con pinos */
function paintValle() {
  const W2 = 2400, H2 = 1200;
  const mkV = night => { const c = mk(W2, H2), g = c.getContext('2d'), r = mulberry32(91), pal = night ? 'noche' : 'tarde', P = CUMBRE_PAL[pal];
    const sk = g.createLinearGradient(0, 0, 0, H2 * .7); if (night) { sk.addColorStop(0, 'rgb(8,12,32)'); sk.addColorStop(.6, 'rgb(34,40,80)'); sk.addColorStop(1, 'rgb(64,60,100)'); } else { sk.addColorStop(0, 'rgb(116,144,206)'); sk.addColorStop(.5, 'rgb(206,190,214)'); sk.addColorStop(1, 'rgb(255,210,172)'); } g.fillStyle = sk; g.fillRect(0, 0, W2, H2);
    if (night) { for (let i = 0; i < 260; i++) { const a = .3 + r() * .7; g.fillStyle = `rgba(255,255,240,${a})`; const s = r() < .08 ? 2.4 : 1.4; g.fillRect(r() * W2, r() * H2 * .5, s, s); }
      const mx = 1820, my = 200, gl = g.createRadialGradient(mx, my, 10, mx, my, 220); gl.addColorStop(0, 'rgba(220,230,255,.5)'); gl.addColorStop(1, 'rgba(220,230,255,0)'); g.fillStyle = gl; g.fillRect(mx - 220, my - 220, 440, 440); g.fillStyle = 'rgb(240,242,250)'; g.beginPath(); g.arc(mx, my, 34, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,206,226,.6)'; for (const [dx, dy, rr] of [[-10, -6, 7], [8, 10, 5], [12, -12, 4]]) { g.beginPath(); g.arc(mx + dx, my + dy, rr, 0, TAU); g.fill(); } }
    else { const gl = g.createRadialGradient(1760, 560, 10, 1760, 560, 380); gl.addColorStop(0, 'rgba(255,244,214,.95)'); gl.addColorStop(.25, 'rgba(255,220,180,.5)'); gl.addColorStop(1, 'rgba(255,210,170,0)'); g.fillStyle = gl; g.fillRect(1380, 180, 760, 760); g.fillStyle = 'rgba(255,250,232,.95)'; g.beginPath(); g.arc(1760, 560, 30, 0, TAU); g.fill(); }
    /* nubes largas cerca del horizonte */ for (let i = 0; i < 9; i++) { const x = r() * W2, y = 120 + r() * 300, w = 200 + r() * 360; g.fillStyle = night ? 'rgba(60,64,100,.35)' : `rgba(255,${226 + r() * 20 | 0},${214 + r() * 20 | 0},.35)`; g.beginPath(); g.ellipse(x, y, w, 10 + r() * 14, 0, 0, TAU); g.fill(); g.fillStyle = night ? 'rgba(90,96,140,.25)' : 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(x - w * .2, y - 6, w * .5, 6, 0, 0, TAU); g.fill(); }
    /* las cumbres lejanas; el llano (debajo de los montes del medio, para que no quede cielo entre los dos) y los montes */
    const far = paintCordilleraVox(W2, 900, { seed: 3, pal, horizon: .8, fov: .62, hs: .3, camH: .04, near: .3, start: .45, hazeK: 1.4, snow: .4 }); g.drawImage(far, 0, 0);
    const fl = g.createLinearGradient(0, 620, 0, H2); fl.addColorStop(0, night ? 'rgb(64,74,118)' : 'rgb(232,226,236)'); fl.addColorStop(1, night ? 'rgb(96,108,156)' : 'rgb(250,248,252)'); g.fillStyle = fl; g.fillRect(0, 620, W2, H2 - 620);
    const mid = paintCordilleraVox(W2, 700, { seed: 8, pal, horizon: .62, fov: .5, hs: .16, camH: .1, near: .05, start: .22, far: .55, hazeK: .8, trees: .45, snow: .7 }); g.drawImage(mid, 0, 330);
    const mg = g.createLinearGradient(0, 600, 0, 760); mg.addColorStop(0, cssc(P.hz, 0)); mg.addColorStop(.6, cssc(P.hz, night ? .3 : .45)); mg.addColorStop(1, cssc(P.hz, 0)); g.fillStyle = mg; g.fillRect(0, 600, W2, 160);
    /* el llano: ondulaciones (sombras azules y brillos), lindes y un río helado que serpentea */
    for (let i = 0; i < 26; i++) { const x = r() * W2, y = 720 + r() * 460, rx = 120 + r() * 320, ry = rx * (.08 + (y - 700) / 5000), gr = g.createRadialGradient(x, y, 0, x, y, rx); const sh = r() < .55; if (sh) continue; gr.addColorStop(0, sh ? (night ? 'rgba(30,36,80,.2)' : 'rgba(170,180,236,.14)') : (night ? 'rgba(150,170,220,.15)' : 'rgba(255,255,255,.5)')); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.fillRect(x - rx, y - rx, rx * 2, rx * 2); g.restore(); }
    g.strokeStyle = night ? 'rgba(40,46,80,.5)' : 'rgba(160,150,160,.4)'; g.lineWidth = 1.2; for (let i = 0; i < 30; i++) { const y = 740 + r() * 420, x = r() * W2, L = 60 + r() * 200 * (y / 900); g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y + (r() - .5) * 12); g.stroke(); }
    { const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push([u * W2, 760 + u * 300 + Math.sin(u * 9) * 40 + Math.sin(u * 23) * 12]); } for (const [wd, col] of [[18, night ? 'rgba(170,186,230,.9)' : 'rgba(255,255,255,.95)'], [10, night ? 'rgb(110,130,180)' : 'rgb(190,214,236)']]) { g.strokeStyle = col; g.lineWidth = wd; g.lineCap = 'round'; g.beginPath(); pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); } }
    g.strokeStyle = night ? 'rgba(60,60,90,.8)' : 'rgba(160,140,140,.8)'; g.lineWidth = 5; g.lineCap = 'butt'; g.beginPath(); g.moveTo(2400, 1140); g.bezierCurveTo(1900, 1060, 1600, 1010, 1260, 990); g.stroke();
    const PIN = pinitos(pal);
    /* el bosque al pie de los montes y los bosquecillos del llano (más pequeños cuanto más lejos) */
    bosque(g, 0, W2, x => 326 + mid.bot[clamp(x | 0, 0, W2 - 1)], { pines: PIN, rows: 5, dens: 1, k: .45, seed: 6, a: night ? .9 : .95 });
    for (let i = 0; i < 34; i++) { const cx = r() * W2, cy = 720 + r() * 420; if (Math.abs(cx - 1100) < 420 && cy > 860 && cy < 1080) continue; const k = .4 + (cy - 700) / 420 * .9, rx = (40 + r() * 120) * k, n = (8 + r() * 30) | 0;
      const pts = Array.from({ length: n }, () => { const a = r() * TAU, d = Math.sqrt(r()); return [cx + Math.cos(a) * rx * d, cy + Math.sin(a) * rx * .3 * d]; }).sort((a, b) => a[1] - b[1]);
      for (const [x, y] of pts) { const cv = PIN[(r() * PIN.length) | 0], s = k * (.6 + r() * .4); g.drawImage(cv, x - cv.width * s / 2, y - cv.height * s, cv.width * s, cv.height * s); } }
    /* Almagre y su estanque helado */ const tx = 1100, ty = 980; g.save(); g.translate(tx, ty); g.scale(1.35, 1.35); g.translate(-tx, -ty); casitasAlmagre(g, tx, ty, night);
    const px = tx - 300, py = ty + 40; g.fillStyle = night ? 'rgb(140,160,206)' : 'rgb(214,234,248)'; g.beginPath(); g.ellipse(px, py, 120, 26, 0, 0, TAU); g.fill(); g.strokeStyle = night ? 'rgba(220,230,255,.8)' : 'rgba(255,255,255,.95)'; g.lineWidth = 4; g.stroke(); g.fillStyle = night ? 'rgba(220,230,255,.3)' : 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(px - 30, py - 6, 60, 6, -.05, 0, TAU); g.fill();
    if (!night) for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(60,50,60,.7)'; g.fillRect(px - 90 + r() * 180, py - 10 + r() * 18, 2, 3); }
    g.restore(); MTX.pond = [tx + (px - tx) * 1.35, ty + (py - ty) * 1.35]; MTX.town = [tx, ty];
    /* la loma de delante, con pinos más grandes */ g.fillStyle = night ? 'rgb(84,96,140)' : 'rgb(246,246,252)'; g.beginPath(); g.moveTo(0, 1110); g.quadraticCurveTo(600, 1080, 1300, 1170); g.lineTo(1300, H2); g.lineTo(0, H2); g.fill();
    bosque(g, 0, 1200, x => 1112 + (x / 1300) * 50, { pines: PIN, rows: 2, dens: .5, k: 1.8, seed: 14 });
    return c; };
  MTX.valle = mkV(false); MTX.valleN = mkV(true);
}
/* el monte del medio de la ladera: una tira que se repite (lomas nevadas con bosque de pinitos), de tarde o de noche */
function paintBosqueLadera(night) {
  const w = 2400, h = 500, c = mk(w, h), g = c.getContext('2d'), PIN = pinitos(night ? 'noche' : 'tarde'), r = mulberry32(77);
  const top = x => 120 + Math.sin(x / w * TAU * 2) * 40 + Math.sin(x / w * TAU * 5 + 1) * 18;   // periódica: empalma sin costura
  for (const [dy, a, kk] of [[0, .75, .5], [70, 1, .75]]) {
    const gr = g.createLinearGradient(0, dy + 60, 0, h); gr.addColorStop(0, night ? 'rgb(90,100,150)' : 'rgb(214,220,240)'); gr.addColorStop(1, night ? 'rgb(60,66,110)' : 'rgb(190,200,230)'); g.fillStyle = gr; g.globalAlpha = a;
    g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 20) g.lineTo(x, top(x + dy * 7) + dy); g.lineTo(w, h); g.fill(); g.globalAlpha = 1;
    bosque(g, -20, w + 20, x => top(x + dy * 7) + dy + 14, { pines: PIN, rows: 4, dens: .9, k: kk * 1.4, seed: 30 + dy, a }); }
  return c;
}

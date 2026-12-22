/* =====================================================================
   FUERA DE CÁMARA · EL HORNO (luz global horneada en la carga)
   Un decorado es una lista de superficies planas y cajas (en las unidades de siempre: x a lo ancho, y hacia abajo con el suelo en 0, z hacia el
   fondo, 1 = 1 cm) con su textura SIN LUZ (el albedo) y una lista de luces. El horno calcula UNA VEZ, en la carga, cuánta luz llega a cada
   rincón: directa (con sombra blanda, porque las luces tienen tamaño) y rebotada (el color de una pared se contagia a la de al lado). Con eso
   revela cada textura, y en cada cuadro solo se dibujan imágenes: no cuesta más que un decorado pintado a mano.

     const S = sitioFC('cocina', { cielo, expo });
     S.plano('z' | 'x' | 'y', en, [a0, a1], [b0, b1], mira, T, { lm, emi, zs })
         'z': pared de frente (a = x, b = y) · 'x': pared de lado (a = z, b = y) · 'y': suelo o techo (a = x, b = z). mira = ±1: hacia dónde da la cara.
     S.caja({ x0, x1, y0, y1, z0, z1 }, { front, left, right, top, bottom }, { lm, zs, fantasma })     cada cara: textura de txFC o color [r, g, b]
     S.luz({ g: 'base', p: [x, y, z], r (radio) | rect: [ejeA, tamA, ejeB, tamB], n: [nx, ny, nz] (si solo alumbra hacia un lado), col, I, m (muestras) })
     S.hornea()                                                     los rayos (una vez)
     S.revela('normal', { base: 1, fuego: 1 }, { expo })            una versión del decorado con esas luces a esa fuerza (las que haga falta)
     S.pinta(put_, [['normal', 1], ['alto', k]])                    lo dibuja: la primera entera y las demás encima con su transparencia
     S.luzEn(x, y, z, pesos)                                        la luz que recibe un personaje ahí: seis direcciones (la usa actorFC)

   Las texturas son de píxel gordo (TEX_FC cm por píxel), como los personajes: mundo y reparto tienen el mismo grano.
   Todo es función del decorado, nunca del tiempo. Nada de ctx.filter.
   ===================================================================== */
const TEX_FC = 1.3;                                    // cm de mundo por píxel de textura
const LIN_FC = new Float32Array(256); for (let i = 0; i < 256; i++) { const c = i / 255; LIN_FC[i] = c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }
/* de luz a píxel: curva de película (hombro suave en lo claro, un poco de contraste en lo oscuro) y a sRGB, en tabla */
const TONO_N_FC = 4096, TONO_MAX_FC = 6, TONO_FC = new Float32Array(TONO_N_FC + 1);
for (let i = 0; i <= TONO_N_FC; i++) { const q = i / TONO_N_FC, x = q * q * TONO_MAX_FC, y = clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14)); TONO_FC[i] = 255 * (y <= .0031308 ? y * 12.92 : 1.055 * Math.pow(y, 1 / 2.4) - .055); }
const tonoFC = x => x <= 0 ? 0 : TONO_FC[Math.min(TONO_N_FC, Math.sqrt(x / TONO_MAX_FC) * TONO_N_FC) | 0];
const BAYER_FC = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const linFC = c => [LIN_FC[c[0] | 0], LIN_FC[c[1] | 0], LIN_FC[c[2] | 0]];

/* ---------- la textura sin luz: w × h cm. g dibuja en PÍXELES de textura; T.r(x, y, w, h, col) en cm, redondeado al píxel ---------- */
function txFC(w, h, o = {}) {
  const d = o.d ?? TEX_FC, W_ = Math.max(1, Math.round(w / d)), H_ = Math.max(1, Math.round(h / d)), c = mk(W_, H_), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = false;
  const T = { c, g, w, h, d, W: W_, H: H_, px: W_ / w, py: H_ / h };
  T.r = (x, y, ww, hh, col, a = 1) => { const x0 = Math.round(x * T.px), y0 = Math.round(y * T.py), x1 = Math.max(x0 + 1, Math.round((x + ww) * T.px)), y1 = Math.max(y0 + 1, Math.round((y + hh) * T.py)); g.fillStyle = cssc(col, a); g.fillRect(x0, y0, x1 - x0, y1 - y0); return T; };
  T.p = (x, y, col, a = 1) => { g.fillStyle = cssc(col, a); g.fillRect(Math.floor(x * T.px), Math.floor(y * T.py), 1, 1); return T; };
  /* por píxel: f(x cm, y cm, i, j) → [r, g, b] | [r, g, b, a] | null */
  T.f = (f, x0 = 0, y0 = 0, x1 = w, y1 = h) => { const i0 = Math.max(0, Math.round(x0 * T.px)), j0 = Math.max(0, Math.round(y0 * T.py)), i1 = Math.min(W_, Math.round(x1 * T.px)), j1 = Math.min(H_, Math.round(y1 * T.py)); if (i1 <= i0 || j1 <= j0) return T;
    const im = g.getImageData(i0, j0, i1 - i0, j1 - j0), D = im.data; for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const q = f((i + .5) / T.px, (j + .5) / T.py, i, j); if (!q) continue; const k = ((j - j0) * (i1 - i0) + i - i0) * 4, a = q[3] ?? 1; D[k] = D[k] * (1 - a) + q[0] * a; D[k + 1] = D[k + 1] * (1 - a) + q[1] * a; D[k + 2] = D[k + 2] * (1 - a) + q[2] * a; D[k + 3] = Math.max(D[k + 3], a * 255); }
    g.putImageData(im, i0, j0); return T; };
  /* una elipse, un polígono y una línea de píxel duro */
  T.e = (cx, cy, rx, ry, col, a = 1) => T.f((x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 ? [...(typeof col === 'function' ? col(x, y) : col), a] : null, cx - rx - d, cy - ry - d, cx + rx + d, cy + ry + d);
  T.poli = (P, col, a = 1) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return T.f((x, y) => { let s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) s = !s; } return s ? [...(typeof col === 'function' ? col(x, y) : col), a] : null; }, x0, y0, x1, y1); };
  T.lin = (x0, y0, x1, y1, col, gr = 1, a = 1) => { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0) * T.px, Math.abs(y1 - y0) * T.py))); g.fillStyle = cssc(col, a); for (let i = 0; i <= n; i++) g.fillRect(Math.round(lerp(x0, x1, i / n) * T.px - gr / 2), Math.round(lerp(y0, y1, i / n) * T.py - gr / 2), gr, gr); return T; };
  T.txt = (s, x, y, px, col, o2 = {}) => { g.save(); g.fillStyle = cssc(col, o2.a ?? 1); g.font = `${o2.peso || 400} ${px * T.py}px ${o2.f || '"Bebas Neue", sans-serif'}`; g.textAlign = o2.al || 'center'; g.textBaseline = 'middle'; if (o2.sep && 'letterSpacing' in g) g.letterSpacing = o2.sep * T.px + 'px'; g.fillText(s, x * T.px, y * T.py); g.restore(); if (o2.duro !== false) { /* píxel duro: sin bordes a medias */
      const w2 = Math.ceil(g.measureText(s).width) + 8; void w2; } return T; };
  if (o.col) T.r(0, 0, w, h, o.col); if (o.f) T.f(o.f);
  return T;
}

const EJES_FC = { x: 0, y: 1, z: 2 };
function sitioFC(nombre, O = {}) {
  const S = { nombre, sup: [], cajas: [], luces: [], grupos: [], versiones: {}, O, LM: O.lm ?? 11, rayos: O.rayos ?? 40, expo: O.expo ?? 1 };
  const media = T => { const c = mk(1, 1), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(T.c, 0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return linFC(d); };
  function sup(eje, en, A, B, mira, T, o = {}) {
    const esCol = Array.isArray(T); if (esCol) T = txFC(2, 2, { col: T, d: 2 });
    const lm = o.lm ?? S.LM, w = A[1] - A[0], h = B[1] - B[0], lw = Math.max(2, Math.min(160, Math.round(w / lm))), lh = Math.max(2, Math.min(160, Math.round(h / lm)));
    const s = { i: S.sup.length, eje, en, A, B, mira, T, o, w, h, lw, lh, n: lw * lh, alb: null, off: 0, ver: {}, zs: o.zs, esCol }; S.sup.push(s); return s;
  }
  S.plano = (eje, en, A, B, mira, T, o = {}) => { const s = sup(eje, en, A, B, mira, T, o); s.solo = true; return s; };
  S.caja = (b, F = {}, o = {}) => { const c = { b, o, f: {} }; if (F.front) c.f.front = sup('z', b.z0, [b.x0, b.x1], [b.y0, b.y1], -1, F.front, o); if (F.back) c.f.back = sup('z', b.z1, [b.x0, b.x1], [b.y0, b.y1], 1, F.back, o); if (F.left) c.f.left = sup('x', b.x0, [b.z0, b.z1], [b.y0, b.y1], -1, F.left, o); if (F.right) c.f.right = sup('x', b.x1, [b.z0, b.z1], [b.y0, b.y1], 1, F.right, o);
    if (F.top) c.f.top = sup('y', b.y0, [b.x0, b.x1], [b.z0, b.z1], -1, F.top, o); if (F.bottom) c.f.bottom = sup('y', b.y1, [b.x0, b.x1], [b.z0, b.z1], 1, F.bottom, o);
    for (const k in c.f) c.f[k].caja = c; S.cajas.push(c); return c; };
  S.luz = L => { L = { g: 'base', col: [1, 1, 1], I: 1, m: 6, r: 4, ...L }; if (!S.grupos.includes(L.g)) S.grupos.push(L.g); S.luces.push(L); return L; };
  /* punto de la superficie s en (a, b) */
  const pt = (s, a, b, e, o) => { const k = EJES_FC[s.eje]; o[k] = s.en + s.mira * e; if (k === 2) { o[0] = a; o[1] = b; } else if (k === 0) { o[2] = a; o[1] = b; } else { o[0] = a; o[2] = b; } return o; };
  /* ---------- rayos: el primer choque. Devuelve distancia; HIT.s = superficie (o −1), HIT.t = índice de su rejilla ---------- */
  const HIT = { s: -1, t: 0 };
  let CB, NC, PL;                                       // cajas en un vector plano, y los planos sueltos
  const CARA = ['left', 'right', 'top', 'bottom', 'front', 'back'];
  function prepara() { const L = S.cajas.filter(c => !c.o.fantasma); NC = L.length; CB = new Float32Array(NC * 6); L.forEach((c, i) => CB.set([c.b.x0, c.b.x1, c.b.y0, c.b.y1, c.b.z0, c.b.z1], i * 6)); S._L = L; PL = S.sup.filter(s => s.solo && !s.o.fantasma); }
  function tira(ox, oy, oz, dx, dy, dz, tmax, solo) {   // solo: basta saber si algo tapa (rayos de sombra)
    const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9); let best = tmax, hc = -1, hp = null, eje = 0;
    for (let i = 0, k = 0; i < NC; i++, k += 6) {
      let a = (CB[k] - ox) * ix, b = (CB[k + 1] - ox) * ix, t0, t1, e = 0; if (a > b) { const q = a; a = b; b = q; } t0 = a; t1 = b;
      a = (CB[k + 2] - oy) * iy; b = (CB[k + 3] - oy) * iy; if (a > b) { const q = a; a = b; b = q; } if (a > t0) { t0 = a; e = 1; } if (b < t1) t1 = b; if (t0 > t1) continue;
      a = (CB[k + 4] - oz) * iz; b = (CB[k + 5] - oz) * iz; if (a > b) { const q = a; a = b; b = q; } if (a > t0) { t0 = a; e = 2; } if (b < t1) t1 = b; if (t0 > t1 || t0 < .02 || t0 >= best) continue;
      if (solo) return 0; best = t0; hc = i; eje = e; }
    for (const s of PL) { const k = s.eje === 'z' ? 2 : s.eje === 'x' ? 0 : 1, d = k === 2 ? dz : k === 0 ? dx : dy; if (Math.abs(d) < 1e-7) continue; const o = k === 2 ? oz : k === 0 ? ox : oy, t = (s.en - o) / d; if (t < .02 || t >= best) continue;
      const a = k === 0 ? oz + dz * t : ox + dx * t, b = k === 1 ? oz + dz * t : oy + dy * t; if (a < s.A[0] || a > s.A[1] || b < s.B[0] || b > s.B[1]) continue; if (s.o.hueco && s.o.hueco(a, b)) continue;
      if (solo) return 0; best = t; hc = -1; hp = s; }
    if (solo) return best; if (hc < 0 && !hp) { HIT.s = -1; return best; }
    let s = hp; if (!s) { const c = S._L[hc], cara = eje === 0 ? (dx > 0 ? 'left' : 'right') : eje === 1 ? (dy > 0 ? 'top' : 'bottom') : (dz > 0 ? 'front' : 'back'); s = c.f[cara] || c.f.front || c.f.top; if (!s) { HIT.s = -2; return best; } if (!c.f[cara]) { HIT.s = s.i; HIT.t = (s.n / 2) | 0; return best; } }
    const px = ox + dx * best, py = oy + dy * best, pz = oz + dz * best, a = s.eje === 'x' ? pz : px, b = s.eje === 'y' ? pz : py;
    const u = Math.max(0, Math.min(s.lw - 1, ((a - s.A[0]) / s.w * s.lw) | 0)), v = Math.max(0, Math.min(s.lh - 1, ((b - s.B[0]) / s.h * s.lh) | 0)); HIT.s = s.i; HIT.t = v * s.lw + u; return best;
  }
  /* ---------- la luz directa que llega a p con normal n (o en las seis direcciones, si cubo) ---------- */
  function muestras(L) { if (L._m) return L._m; const m = [], r = mulberry32(91 + S.luces.indexOf(L) * 7), n = L.m, q = Math.max(1, Math.round(Math.sqrt(n)));
    for (let i = 0; i < n; i++) { const a = ((i % q) + r()) / q - .5, b = (Math.floor(i / q) + r()) / Math.ceil(n / q) - .5; if (L.rect) { const p = L.p.slice(); p[EJES_FC[L.rect[0]]] += a * L.rect[1]; p[EJES_FC[L.rect[2]]] += b * L.rect[3]; m.push(p); } else { const z = 2 * (i + .5) / n - 1, f = i * 2.39996 + r(), s = Math.sqrt(1 - z * z); m.push([L.p[0] + Math.cos(f) * s * L.r, L.p[1] + z * L.r, L.p[2] + Math.sin(f) * s * L.r]); } }
    return L._m = m; }
  function directa(p, n, out, cubo) {
    for (const L of S.luces) { const gi = S.grupos.indexOf(L.g), M = muestras(L), lim = L.alc ?? 1e9;
      for (const q of M) { const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2); if (d > lim || d < .5) continue; const x = dx / d, y = dy / d, z = dz / d; let c = 1; if (n) { c = x * n[0] + y * n[1] + z * n[2]; if (c <= 0) continue; }
        let cl = 1; if (L.n) { cl = -(x * L.n[0] + y * L.n[1] + z * L.n[2]); if (cl <= 0) continue; if (L.foco) cl = Math.pow(cl, L.foco); }
        if (!L.sinSombra && tira(p[0], p[1], p[2], x, y, z, d - (L.margen ?? 3), true) === 0) continue;
        const f = L.I * cl * 1e4 / (d2 + (L.suave ?? 900)) / M.length;
        if (cubo) { const w = [Math.max(0, -x), Math.max(0, x), Math.max(0, -y), Math.max(0, y), Math.max(0, -z), Math.max(0, z)]; for (let k = 0; k < 6; k++) if (w[k] > 0) for (let h = 0; h < 3; h++) out[gi * 18 + k * 3 + h] += f * w[k] * L.col[h]; }
        else for (let h = 0; h < 3; h++) out[gi * 3 + h] += f * c * L.col[h]; } }
  }
  S.hornea = () => {
    if (S.listo) return S; const CI = O.cielos || (O.cielo ? { cielo: O.cielo } : {}), CN = Object.keys(CI); S.CI = CI; for (const q of CN) if (!S.grupos.includes(q)) S.grupos.push(q); if (!S.grupos.length) S.grupos.push('base'); prepara();
    const G = S.grupos.length, GC = CN.map(q => S.grupos.indexOf(q)); let N = 0; for (const s of S.sup) { s.off = N; N += s.n; }
    /* el albedo medio de cada casilla de la rejilla */
    const AL = new Float32Array(N * 3), EM = new Float32Array(N * 3); for (const s of S.sup) { const c = mk(s.lw, s.lh), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(s.T.c, 0, 0, s.lw, s.lh); const d = g.getImageData(0, 0, s.lw, s.lh).data; for (let i = 0; i < s.n; i++) for (let h = 0; h < 3; h++) { AL[(s.off + i) * 3 + h] = s.o.emi ? 0 : LIN_FC[d[i * 4 + h]] * (s.o.reb ?? 1); } }
    const K = S.rayos, E = new Float32Array(N * G * 3), IND = new Float32Array(N * G * 3), HS = new Int32Array(N * K), SKY = CN.map(() => new Float32Array(N * 3)), p = [0, 0, 0], tmp = new Float32Array(G * 3), r = mulberry32(5);
    /* direcciones con coseno, por estratos, y un giro distinto en cada casilla */
    const Q = []; const m1 = Math.round(Math.sqrt(K)), m2 = Math.ceil(K / m1); for (let i = 0; i < K; i++) Q.push([((i % m1) + .5) / m1, (Math.floor(i / m1) + .5) / m2]);
    for (const s of S.sup) { const k = EJES_FC[s.eje], n = [0, 0, 0]; n[k] = s.mira; if (s.o.emi) continue;
      for (let v = 0; v < s.lh; v++) for (let u = 0; u < s.lw; u++) { const t = s.off + v * s.lw + u, a = s.A[0] + (u + .5) / s.lw * s.w, b = s.B[0] + (v + .5) / s.lh * s.h; pt(s, a, b, .6, p);
        tmp.fill(0); directa(p, n, tmp, false); for (let q = 0; q < G * 3; q++) E[t * G * 3 + q] = tmp[q];
        const j1 = r(), j2 = r();
        for (let i = 0; i < K; i++) { const f = TAU * ((Q[i][0] + j1) % 1), rr = Math.sqrt((Q[i][1] + j2 / m2 * .9) % 1), x = Math.cos(f) * rr, y = Math.sin(f) * rr, z = Math.sqrt(Math.max(0, 1 - rr * rr)) * s.mira; let dx, dy, dz; if (k === 2) { dx = x; dy = y; dz = z; } else if (k === 0) { dz = x; dy = y; dx = z; } else { dx = x; dz = y; dy = z; }
          tira(p[0], p[1], p[2], dx, dy, dz, 1e5, false); if (HIT.s >= 0) HS[t * K + i] = S.sup[HIT.s].off + HIT.t + 1; else { HS[t * K + i] = 0; if (HIT.s === -1) for (let q = 0; q < CN.length; q++) { const c = CI[CN[q]](dx, dy, dz, p), Y = SKY[q]; Y[t * 3] += c[0] / K; Y[t * 3 + 1] += c[1] / K; Y[t * 3 + 2] += c[2] / K; } } } } }
    GC.forEach((gc, q) => { for (let t = 0; t < N; t++) for (let h = 0; h < 3; h++) E[(t * G + gc) * 3 + h] += SKY[q][t * 3 + h]; });
    /* los rebotes: mismos rayos, luz cada vez más vieja */
    let src = E; for (let paso = 0; paso < (O.rebotes ?? 3); paso++) { const out = new Float32Array(N * G * 3);
      for (let t = 0; t < N; t++) for (let i = 0; i < K; i++) { const q = HS[t * K + i] - 1; if (q < 0) continue; for (let g = 0; g < G; g++) for (let h = 0; h < 3; h++) out[(t * G + g) * 3 + h] += src[(q * G + g) * 3 + h] * AL[q * 3 + h] / K; }
      /* se alisa el grano dentro de cada superficie */
      for (const s of S.sup) { if (s.o.emi) continue; for (let z = 0; z < 2; z++) alisa(out, s, G); }
      for (let q = 0; q < IND.length; q++) IND[q] += out[q]; src = out; }
    for (const s of S.sup) if (!s.o.emi) alisa(E, s, G, .35);
    for (let q = 0; q < E.length; q++) E[q] += IND[q];
    S.E = E; S.N = N; S.G = G; S.AL = AL; cubos(); S.listo = true; return S;
  };
  function alisa(E, s, G, k = 1) { const { lw, lh, off } = s, C = G * 3, a = new Float32Array(lw * lh * C); for (let v = 0; v < lh; v++) for (let u = 0; u < lw; u++) for (let c = 0; c < C; c++) { let q = 0, w = 0; for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const U_ = u + x, V = v + y; if (U_ < 0 || V < 0 || U_ >= lw || V >= lh) continue; const f = x || y ? (x && y ? .5 : .8) * k : 1; q += E[(off + V * lw + U_) * C + c] * f; w += f; } a[(v * lw + u) * C + c] = q / w; } E.set(a, off * C); }
  /* ---------- la luz en el aire: seis direcciones en una rejilla de puntos, para los personajes ---------- */
  function cubos() { const A = O.aire || { x: [-300, 300], y: [-110, -30], z: [200, 800], n: [8, 2, 7] }; const [nx, ny, nz] = A.n, G = S.G, C = new Float32Array(nx * ny * nz * G * 18), K = O.rayosAire ?? 90, p = [0, 0, 0], tmp = new Float32Array(G * 18), CN = Object.keys(S.CI), GC = CN.map(q => S.grupos.indexOf(q));
    for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { p[0] = lerp(A.x[0], A.x[1], nx > 1 ? i / (nx - 1) : .5); p[1] = lerp(A.y[0], A.y[1], ny > 1 ? j / (ny - 1) : .5); p[2] = lerp(A.z[0], A.z[1], nz > 1 ? k / (nz - 1) : .5); tmp.fill(0); directa(p, null, tmp, true);
      for (let q = 0; q < K; q++) { const y = 1 - 2 * (q + .5) / K, s = Math.sqrt(1 - y * y), f = q * 2.399963, d = [Math.cos(f) * s, y, Math.sin(f) * s]; tira(p[0], p[1], p[2], d[0], d[1], d[2], 1e5, false); let base = -1; if (HIT.s >= 0) { const su = S.sup[HIT.s]; base = su.off + HIT.t; if (su.o.emi) continue; } else if (HIT.s !== -1) continue; const cs = base < 0 ? CN.map(q => S.CI[q](d[0], d[1], d[2], p)) : null;
        for (let e = 0; e < 6; e++) { const w = (e & 1 ? 1 : -1) * d[e >> 1]; if (w <= 0) continue; if (cs) cs.forEach((c, q) => { for (let h = 0; h < 3; h++) tmp[GC[q] * 18 + e * 3 + h] += w * c[h] * 4 / K; }); else for (let g = 0; g < G; g++) for (let h = 0; h < 3; h++) tmp[g * 18 + e * 3 + h] += w * S.E[(base * G + g) * 3 + h] * S.AL[base * 3 + h] * 4 / K; } }
      C.set(tmp, ((k * ny + j) * nx + i) * G * 18); }
    S.C = C; S.A = A; }
  const CU = new Float32Array(18);
  S.luzEn = (x, y, z, pesos) => { const A = S.A, [nx, ny, nz] = A.n, G = S.G, f = (v, a, n) => n > 1 ? clamp((v - a[0]) / (a[1] - a[0])) * (n - 1) : 0, X = f(x, A.x, nx), Y = f(y, A.y, ny), Z = f(z, A.z, nz), i = Math.min(nx - 2, X | 0), j = Math.min(ny - 2, Y | 0), k = Math.min(nz - 2, Z | 0), O_ = CU; O_.fill(0);
    for (let c = 0; c < 8; c++) { const a = Math.max(0, i) + (c & 1), b = Math.max(0, j) + ((c >> 1) & 1), d = Math.max(0, k) + (c >> 2), w = (c & 1 ? X - i : 1 - X + i) * (c & 2 ? Y - j : 1 - Y + j) * (c & 4 ? Z - k : 1 - Z + k); if (w <= 0 || a >= nx || b >= ny || d >= nz) continue; const o = ((d * ny + b) * nx + a) * G * 18;
      for (let g = 0; g < G; g++) { const pe = pesos ? (pesos[S.grupos[g]] ?? 0) : 1; if (pe) for (let q = 0; q < 18; q++) O_[q] += S.C[o + g * 18 + q] * w * pe; } } return O_; };
  /* ---------- revelar: albedo × luz → píxel, con un tramado muy fino ---------- */
  S.revela = (ver, pesos, o = {}) => { S.hornea(); const G = S.G, W_ = S.grupos.map(g => pesos[g] ?? 0), ex = (o.expo ?? S.expo), paso = o.paso ?? 5; S.versiones[ver] = { pesos, expo: ex };
    for (const s of S.sup) { const T = s.T; if (s.o.emi) { s.ver[ver] = afilaFC(typeof s.o.emi === 'function' ? s.o.emi(ver, pesos) || T.c : T.c, s.o.fx); continue; }
      let c = T.c, g = T.g, w = T.W, h = T.H; if (s.esCol) { w = Math.max(2, Math.min(256, Math.round(s.w / TEX_FC))); h = Math.max(2, Math.min(256, Math.round(s.h / TEX_FC))); c = mk(w, h); g = c.getContext('2d'); g.drawImage(T.c, 0, 0, w, h); }
      const im = g.getImageData(0, 0, w, h), D = im.data, { lw, lh, off } = s, tint = s.o.tinte || [1, 1, 1];
      /* la luz sumada de los grupos, en la rejilla */
      const L = new Float32Array(s.n * 3); for (let i = 0; i < s.n; i++) for (let q = 0; q < G; q++) if (W_[q]) for (let k = 0; k < 3; k++) L[i * 3 + k] += S.E[((off + i) * G + q) * 3 + k] * W_[q];
      const flipX = s.eje === 'x' && s.mira < 0, flip = s.eje === 'y';                                             // la textura de un suelo tiene el fondo arriba
      for (let y = 0; y < h; y++) { const fy = (y + .5) / h * lh - .5, Fy = flip ? lh - 1 - fy : fy, y0 = Math.max(0, Math.min(lh - 1, Math.floor(Fy))), y1 = Math.min(lh - 1, y0 + 1), wy = clamp(Fy - y0);
        for (let x = 0; x < w; x++) { const fx0 = (x + .5) / w * lw - .5, fx = flipX ? lw - 1 - fx0 : fx0, x0 = Math.max(0, Math.min(lw - 1, Math.floor(fx))), x1 = Math.min(lw - 1, x0 + 1), wx = clamp(fx - x0), i = (y * w + x) * 4; if (!D[i + 3]) continue; const a = (y0 * lw + x0) * 3, b = (y0 * lw + x1) * 3, e = (y1 * lw + x0) * 3, f = (y1 * lw + x1) * 3, by = (BAYER_FC[(y & 3) * 4 + (x & 3)] - .5) * paso;
          for (let k = 0; k < 3; k++) { const l = (L[a + k] * (1 - wx) + L[b + k] * wx) * (1 - wy) + (L[e + k] * (1 - wx) + L[f + k] * wx) * wy, v = tonoFC(LIN_FC[D[i + k]] * l * ex * tint[k]) + by; D[i + k] = v < 0 ? 0 : v > 255 ? 255 : Math.round(v / paso) * paso; } } }
      if (s.o.brilla && !s.esCol) { const k = s.o.brilla.k(ver), q = s.o.brilla.T.g.getImageData(0, 0, w, h).data; if (k > 0) for (let i = 0; i < w * h; i++) { const a = q[i * 4 + 3] / 255 * k; if (a > 0) for (let h2 = 0; h2 < 3; h2++) D[i * 4 + h2] = lerp(D[i * 4 + h2], q[i * 4 + h2], a); } }
      const out = mk(w, h); out.getContext('2d').putImageData(im, 0, 0); s.ver[ver] = afilaFC(out, s.o.fx); }
    return S; };
  /* ---------- lo que ve un rayo: el color YA REVELADO del primer choque (para lo que refleja) ---------- */
  const PIX = new Map(); S.olvida = () => PIX.clear();
  S.ve = (ver, ox, oy, oz, dx, dy, dz, cielo, out) => { const t = tira(ox, oy, oz, dx, dy, dz, 1e5, false); if (HIT.s < 0) { const c = cielo(dx, dy, dz); out[0] = c[0]; out[1] = c[1]; out[2] = c[2]; return out; } const s = S.sup[HIT.s], c = s.ver[ver]?.m[1] || s.ver[ver]; if (!c) { out[0] = out[1] = out[2] = 20; return out; } let q = PIX.get(c); if (!q) { q = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data; PIX.set(c, q); }
    const x = ox + dx * t, y = oy + dy * t, z = oz + dz * t, a = s.eje === 'x' ? z : x, b = s.eje === 'y' ? z : y; let u = (a - s.A[0]) / s.w, v = (b - s.B[0]) / s.h; if (s.eje === 'x' && s.mira < 0) u = 1 - u; if (s.eje === 'y') v = 1 - v; const i = Math.max(0, Math.min(c.width - 1, (u * c.width) | 0)), j = Math.max(0, Math.min(c.height - 1, (v * c.height) | 0)), k = (j * c.width + i) * 4; out[0] = q[k]; out[1] = q[k + 1]; out[2] = q[k + 2]; return out; };
  /* ---------- dibujar ---------- */
  S.pinta = (put_, capas, o = {}) => { for (const s of S.sup) { if (s.o.oculta) continue; if (!viendoFC(s)) continue; const z = s.zs ?? s.caja?.o.zs ?? (s.caja ? s.caja.b.z0 + (s.eje === 'z' ? 0 : s.eje === 'y' ? .02 : .01) : s.eje === 'z' ? s.en : 5e4 - (s.eje === 'z' ? 0 : 1));
      put_(z, () => { for (const [v, a] of capas) { if (a <= .004 || !s.ver[v]) continue; ctx.globalAlpha = Math.min(1, a); supFC(s, s.ver[v]); } ctx.globalAlpha = 1; }); } };
  return S;
}
/* textura para agrandar: cada píxel repetido n veces, y luego se dibuja con suavizado. Los píxeles se ven duros, con el canto limpio, y no
   bailan cuando la cámara se mueve. c.m = versiones reducidas, para lo lejano */
function afilaFC(c, n = 2) { const a = mk(c.width * n, c.height * n), g = a.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, a.width, a.height); a.n = n; a.w1 = c.width; a.h1 = c.height; const m = [a]; let q = c; for (let i = 0; i < 4 && q.width > 3 && q.height > 3; i++) { m.push(q); const b = mk(q.width / 2, q.height / 2), h = b.getContext('2d'); h.imageSmoothingEnabled = true; h.imageSmoothingQuality = 'high'; h.drawImage(q, 0, 0, b.width, b.height); q = b; } a.m = m; return a; }
function viendoFC(s) { if (s.eje === 'z') return s.en - CAM.z > 6 && (s.mira < 0); if (s.eje === 'x') return (s.mira > 0 ? CAM.x > s.en : CAM.x < s.en) && s.A[1] > CAM.z + 8; return (s.mira < 0 ? CAM.y < s.en : CAM.y > s.en) && s.B[1] > CAM.z + 8; }
/* elige la reducción según cuántos px de pantalla mide un píxel de textura */
const mipFC = (c, k) => c.m[Math.max(0, Math.min(c.m.length - 1, k >= .9 ? 0 : k > .45 ? 1 : k > .22 ? 2 : k > .11 ? 3 : 4))];
function supFC(s, c) {
  const SX = W / 2 + SHX, SY = H / 2 + SHY; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true;
  if (s.eje === 'z') { const a = PJ(s.A[0], s.B[0], s.en), b = PJ(s.A[1], s.B[1], s.en), x0 = a[0] * U + SX, y0 = a[1] * U + SY, w = (b[0] - a[0]) * U, h = (b[1] - a[1]) * U; if (x0 < W && x0 + w > 0 && y0 < H && y0 + h > 0) { const m = mipFC(c, w / c.w1);
      /* solo lo que se ve (una pared grande de cerca no pide su lienzo entero) */
      const u0 = clamp(-x0 / w), u1 = clamp((W - x0) / w), v0 = clamp(-y0 / h), v1 = clamp((H - y0) / h), sx = Math.floor(u0 * m.width), ex = Math.ceil(u1 * m.width), sy = Math.floor(v0 * m.height), ey = Math.ceil(v1 * m.height); ctx.drawImage(m, sx, sy, ex - sx, ey - sy, x0 + sx / m.width * w, y0 + sy / m.height * h, (ex - sx) / m.width * w + .6, (ey - sy) / m.height * h + .6); } }
  else if (s.eje === 'y') sueloFC(s, c, SX, SY); else paredFC(s, c, SX, SY);
  ctx.restore();
}
/* suelo o techo: una fila de textura por cada una o dos filas de pantalla (perspectiva exacta) */
function sueloFC(s, c, SX, SY) {
  const y = s.en, dy = y - CAM.y; if (Math.abs(dy) < .3) return; const zn = Math.max(s.B[0], CAM.z + 12), zf = s.B[1]; if (zn >= zf) return; const F = FOC * CAM.zoom * U, Yf = dy * F / (zf - CAM.z) + CAM.ty * U + SY, Yn = dy * F / (zn - CAM.z) + CAM.ty * U + SY;
  const Y0 = Math.max(0, Math.floor(Math.min(Yf, Yn))), Y1 = Math.min(H, Math.ceil(Math.max(Yf, Yn))), paso = H > 800 || LIGERO_FC ? 2 : 1, x0 = s.A[0], w = s.w, D = s.h, Oy = CAM.ty * U + SY, Ox = CAM.tx * U + SX;
  for (let Y = Y0; Y < Y1; Y += paso) { const q = Y + paso / 2 - Oy; if (Math.abs(q) < .01) continue; let z = CAM.z + dy * F / q; if (z < zn) z = zn; if (z > zf) z = zf; const k = F / (z - CAM.z), xa = (x0 - CAM.x) * k + Ox, ww = w * k; if (xa > W || xa + ww < 0) continue; const m = mipFC(c, ww / c.w1), v = clamp((zf - z) / D, 0, .9999), sy = Math.floor(v * m.height), u0 = clamp(-xa / ww), u1 = clamp((W - xa) / ww), sx = Math.floor(u0 * m.width), ex = Math.min(m.width, Math.ceil(u1 * m.width) + 1); if (ex <= sx) continue;
    ctx.drawImage(m, sx, sy, ex - sx, 1, xa + sx / m.width * ww, Y, (ex - sx) / m.width * ww, paso + .5); }
}
/* pared de lado: una columna por cada una o dos de pantalla */
function paredFC(s, c, SX, SY) {
  const dx = s.en - CAM.x; if (Math.abs(dx) < .3) return; const zn = Math.max(s.A[0], CAM.z + 12), zf = s.A[1]; if (zn >= zf) return; const F = FOC * CAM.zoom * U, Ox = CAM.tx * U + SX, Oy = CAM.ty * U + SY, Xf = dx * F / (zf - CAM.z) + Ox, Xn = dx * F / (zn - CAM.z) + Ox, X0 = Math.max(0, Math.floor(Math.min(Xf, Xn))), X1 = Math.min(W, Math.ceil(Math.max(Xf, Xn))), paso = H > 800 ? 2 : 1;
  for (let X = X0; X < X1; X += paso) { const q = X + paso / 2 - Ox; if (Math.abs(q) < .01) continue; let z = CAM.z + dx * F / q; if (z < zn) z = zn; if (z > zf) z = zf; const k = F / (z - CAM.z), ya = (s.B[0] - CAM.y) * k + Oy, hh = s.h * k; if (ya > H || ya + hh < 0) continue; const m = mipFC(c, hh / c.h1); let u = (z - s.A[0]) / s.w; if (s.mira < 0) u = 1 - u; const sx = Math.floor(clamp(u, 0, .9999) * m.width);
    ctx.drawImage(m, sx, 0, 1, m.height, X, ya, paso + .5, hh); }
}

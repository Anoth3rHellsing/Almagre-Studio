/* =====================================================================
   3D · MATEMÁTICAS. Mundo: x derecha, y ARRIBA (suelo = 0), z hacia el fondo; 1 unidad = 1 cm; ángulos en grados.
   Matrices 4×4 por columnas (Float32Array de 16), como las quiere WebGL.
   ===================================================================== */
const RAD = Math.PI / 180;
const v3 = {
  mas: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
  menos: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  por: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  punto: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cruz: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  largo: a => Math.hypot(a[0], a[1], a[2]),
  uni: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  mez: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
const m4 = {
  id: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  /* colocación: en = [x,y,z]; giro (eje y, + = gira hacia la derecha vista desde arriba), inclina (eje x), alabeo (eje z); esc número o [x,y,z] */
  pon(o = {}) {
    const [x, y, z] = o.en || [0, 0, 0], e = o.esc ?? 1, [ex, ey, ez] = typeof e === 'number' ? [e, e, e] : e;
    const a = (o.giro || 0) * RAD, b = (o.inclina || 0) * RAD, c = (o.alabeo || 0) * RAD, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
    /* R = Ry · Rx · Rz */
    const m = [[ca * cc + sa * sb * sc, -ca * sc + sa * sb * cc, sa * cb], [cb * sc, cb * cc, -sb], [-sa * cc + ca * sb * sc, sa * sc + ca * sb * cc, ca * cb]];
    return new Float32Array([m[0][0] * ex, m[1][0] * ex, m[2][0] * ex, 0, m[0][1] * ey, m[1][1] * ey, m[2][1] * ey, 0, m[0][2] * ez, m[1][2] * ez, m[2][2] * ez, 0, x, y, z, 1]);
  },
  vista(ojo, mira, alabeo = 0) {
    const f = v3.uni(v3.menos(mira, ojo)); let r = v3.cruz([0, 1, 0], f); if (v3.largo(r) < 1e-4) r = [1, 0, 0]; r = v3.uni(r); let u = v3.cruz(f, r);
    if (alabeo) { const c = Math.cos(alabeo * RAD), s = Math.sin(alabeo * RAD), r2 = v3.mas(v3.por(r, c), u, s), u2 = v3.mas(v3.por(u, c), r, -s); r = r2; u = u2; }
    const m = new Float32Array([r[0], u[0], f[0], 0, r[1], u[1], f[1], 0, r[2], u[2], f[2], 0, -v3.punto(r, ojo), -v3.punto(u, ojo), -v3.punto(f, ojo), 1]);
    m.r = r; m.u = u; m.f = f; return m;
  },
  persp(fov, asp, n, f) { const k = 1 / Math.tan(fov * RAD / 2); return new Float32Array([k / asp, 0, 0, 0, 0, k, 0, 0, 0, 0, (f + n) / (f - n), 1, 0, 0, -2 * f * n / (f - n), 0]); },
  orto(x0, x1, y0, y1, n, f) { return new Float32Array([2 / (x1 - x0), 0, 0, 0, 0, 2 / (y1 - y0), 0, 0, 0, 0, 2 / (f - n), 0, -(x1 + x0) / (x1 - x0), -(y1 + y0) / (y1 - y0), -(f + n) / (f - n), 1]); },
  inv(m) {
    const o = new Float32Array(16), b = [], a = m;
    b[0] = a[0] * a[5] - a[1] * a[4]; b[1] = a[0] * a[6] - a[2] * a[4]; b[2] = a[0] * a[7] - a[3] * a[4]; b[3] = a[1] * a[6] - a[2] * a[5]; b[4] = a[1] * a[7] - a[3] * a[5]; b[5] = a[2] * a[7] - a[3] * a[6];
    b[6] = a[8] * a[13] - a[9] * a[12]; b[7] = a[8] * a[14] - a[10] * a[12]; b[8] = a[8] * a[15] - a[11] * a[12]; b[9] = a[9] * a[14] - a[10] * a[13]; b[10] = a[9] * a[15] - a[11] * a[13]; b[11] = a[10] * a[15] - a[11] * a[14];
    const d = 1 / (b[0] * b[11] - b[1] * b[10] + b[2] * b[9] + b[3] * b[8] - b[4] * b[7] + b[5] * b[6]);
    o[0] = (a[5] * b[11] - a[6] * b[10] + a[7] * b[9]) * d; o[1] = (a[2] * b[10] - a[1] * b[11] - a[3] * b[9]) * d; o[2] = (a[13] * b[5] - a[14] * b[4] + a[15] * b[3]) * d; o[3] = (a[10] * b[4] - a[9] * b[5] - a[11] * b[3]) * d;
    o[4] = (a[6] * b[8] - a[4] * b[11] - a[7] * b[7]) * d; o[5] = (a[0] * b[11] - a[2] * b[8] + a[3] * b[7]) * d; o[6] = (a[14] * b[2] - a[12] * b[5] - a[15] * b[1]) * d; o[7] = (a[8] * b[5] - a[10] * b[2] + a[11] * b[1]) * d;
    o[8] = (a[4] * b[10] - a[5] * b[8] + a[7] * b[6]) * d; o[9] = (a[1] * b[8] - a[0] * b[10] - a[3] * b[6]) * d; o[10] = (a[12] * b[4] - a[13] * b[2] + a[15] * b[0]) * d; o[11] = (a[9] * b[2] - a[8] * b[4] - a[11] * b[0]) * d;
    o[12] = (a[5] * b[7] - a[4] * b[9] - a[6] * b[6]) * d; o[13] = (a[0] * b[9] - a[1] * b[7] + a[2] * b[6]) * d; o[14] = (a[13] * b[1] - a[12] * b[3] - a[14] * b[0]) * d; o[15] = (a[8] * b[3] - a[9] * b[1] + a[10] * b[0]) * d;
    return o;
  },
  pto: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]],
  dir: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2], m[1] * p[0] + m[5] * p[1] + m[9] * p[2], m[2] * p[0] + m[6] * p[1] + m[10] * p[2]],
  /* → [x, y, z, w] de recorte */
  clip: (m, p) => [0, 1, 2, 3].map(r => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]),
};
/* color sRGB 0–255 → lineal 0–1 */
const lin = c => c.slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
const caja0 = () => [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
const cajaMas = (B, p) => { for (let i = 0; i < 3; i++) { if (p[i] < B[i]) B[i] = p[i]; if (p[i] > B[i + 3]) B[i + 3] = p[i]; } return B; };
const esquinas = B => { const o = []; for (let i = 0; i < 8; i++) o.push([B[i & 1 ? 3 : 0], B[i & 2 ? 4 : 1], B[i & 4 ? 5 : 2]]); return o; };
const cajaPor = (B, m) => esquinas(B).reduce((b, p) => cajaMas(b, m4.pto(m, p)), caja0());

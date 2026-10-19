/* =====================================================================
   ¿PARA LLEVAR? · utilidades de escena: tiempo, rutas, cámara, encuadre, palabras gigantes
   Todo es función del tiempo: una ruta es una lista de puntos [t, x, z, y?] y se interpola entre ellos.
   ===================================================================== */
const seg = (t, a, b) => clamp((t - a) / (b - a));
const hop = (u, h) => Math.sin(clamp(u) * PI) * h;
/* cámara por tramos: [t, {x, y, z, zoom, ty}] con interpolación suave; {cut: true} salta sin transición */
function camKeys(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { if (B.cut) return A; const u = eio((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } }
  return K[K.length - 1][1];
}
/* encuadre: cámara a distancia d del sujeto (x, z) con el punto (x, ys, z) a la altura sy de la pantalla (unidades, + abajo) */
function encuadre(x, z, d, o = {}) { const zoom = o.zoom ?? 1, cy = o.cy ?? -150, ys = o.ys ?? -55, sy = o.sy ?? 100, s = FOC * zoom / d; return { x: x + (o.dx ?? 0), y: cy, z: z - d, zoom, ty: sy - (ys - cy) * s, ...(o.cut ? { cut: true } : {}) }; }
function route(t, P) {
  if (t <= P[0][0]) return { x: P[0][1], z: P[0][2], y: P[0][3] ?? 0, moving: false, dir: 1 };
  for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (t < b[0]) { const u = (t - a[0]) / (b[0] - a[0]), mv = Math.hypot(b[1] - a[1], b[2] - a[2]) > 1; return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), moving: mv, dir: b[1] - a[1] < -1 ? -1 : b[1] - a[1] > 1 ? 1 : 0, u, i }; } }
  const L = P[P.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, moving: false, dir: 0 };
}
/* paso de carrera (rápido) y de paseo (lento): alterna las piernas */
const legs = (t, per = .1) => { const st = Math.floor(t / per); return { legL: st % 2 ? 0 : 2, legR: st % 2 ? 2 : 0 }; };
const walk = (t, per = .32) => { const st = Math.floor(t / per); return { legL: st % 2 ? 0 : 1, legR: st % 2 ? 1 : 0 }; };
function black() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* letrero gigante en pantalla (¡CLAC!, VRRRR, PLOP…) con temblor */
function bigWord(s, t, t0, t1, col = '#fff', o = {}) {
  if (t < t0 || t > t1) return; const a = clamp((t - t0) / .08) * clamp((t1 - t) / .25), k = 1 + .25 * Math.exp(-(t - t0) * 9), p = Math.max(4, Math.round(H / (o.size ?? 60) * k));
  const w = s.length * 6 * p; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const x = Math.round(W / 2 - w / 2 + (o.dx ?? 0) * W), y = Math.round(H * (o.y ?? .42) - 5.5 * p);
  pxText(ctx, s, x + p, y + p, p, '#000'); pxText(ctx, s, x, y, p, col, { shake: o.still ? 0 : Math.floor(t * 18) }); ctx.restore(); T0();
}
/* corazoncitos de 8 bits que suben (cuando a alguien se le escapa el amor por los ojos) */
function heartsUp(t, x, y, z, t0, dur = 2.5, n = 5, k = 1) {
  const a = t - t0; if (a < 0 || a > dur + 1.2) return; const [fx, fy] = pxFoot(x, y, z), c = Math.max(2, Math.round(pxCell('valeria', z) * k));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const ph = clamp((a - i * dur / n) / 1.4); if (ph <= 0 || ph >= 1) continue; const hx = fx + (hsh(i, 7) - .5) * 26 * c + Math.sin(ph * 6 + i) * 2 * c, hy = fy - 30 * c - ph * 24 * c;
    ctx.globalAlpha = Math.sin(ph * PI); ctx.fillStyle = 'rgb(236,92,124)';
    for (const [dx, dy] of [[0, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [1, 3]]) ctx.fillRect(Math.round(hx + (dx - 1) * c), Math.round(hy + dy * c), c, c); }
  ctx.restore(); T0();
}
/* vapor de 8 bits saliendo del agujero de la tapa del vaso (de la película original) */
function steamPixT(fx, fy, cell, t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 6; i++) { const ph = (t * .8 + i / 6) % 1, x = fx + Math.round(Math.sin(t * 2.4 + i) * 1.2) * cell, y = fy - ph * 12 * cell; ctx.globalAlpha = .7 * Math.sin(ph * PI); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(Math.round(x / cell) * cell, Math.round(y / cell) * cell, cell, cell); } ctx.restore(); T0(); }
/* lluvia sobre la pantalla (calle del martes): tres capas de trazos sin estado */
function rainScreen(t, k = 1) {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  for (const [n, sp, len, a, w] of [[90, 900, 22, .18, .8], [60, 1300, 34, .26, 1.1], [26, 1800, 60, .32, 1.6]]) { ctx.strokeStyle = `rgba(200,210,236,${a * k})`; ctx.lineWidth = w * U * 1.4; ctx.beginPath();
    for (let i = 0; i < n; i++) { const x = (hsh(i, sp) * W + t * sp * .12 * U) % (W + 100) - 50, y = ((hsh(i, sp + 1) * H + t * sp * U) % (H + 80)) - 40; ctx.moveTo(x, y); ctx.lineTo(x - len * .2 * U, y + len * U); } ctx.stroke(); }
  ctx.restore(); T0();
}

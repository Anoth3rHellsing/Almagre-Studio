/* =====================================================================
   FRECUENCIA MEDIALUNA · utilidades: tiempo, cámara, encuadre, letreros, lluvia y la noche del parque
   (las mismas de «Licencia para graznar»)
   ===================================================================== */
const seg = (t, a, b) => clamp((t - a) / (b - a));
const hop = (u, h) => Math.sin(clamp(u) * PI) * h;
const win = (t, a, b) => t >= a && t < b;
/* cámara por tramos: [t, {x, y, z, zoom, ty}] con interpolación suave; {cut: true} salta sin transición */
function camKeys(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { if (B.cut) return A; const u = eio((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } }
  return K[K.length - 1][1];
}
/* plano con la cámara en z = 0: el punto (x, yc, z) del mundo queda a la altura sy de la pantalla (unidades) */
const fr = (x, z, zoom, yc, sy = 30, dx = 0) => ({ x: x + dx, y: -150, z: 0, zoom, ty: sy - (yc + 150) * FOC * zoom / z });
const push = (c, k) => ({ ...c, zoom: c.zoom * k, ty: c.ty * k });   // acercar sin mover el centro del encuadre
function shake(c, t, a) { if (a <= 0) return c; const k = Math.floor(t * 40); return { ...c, tx: (hsh(k, 1) - .5) * 14 * a, ty: (c.ty ?? 0) + (hsh(k, 2) - .5) * 10 * a }; }
function route(t, P) {
  if (t <= P[0][0]) return { x: P[0][1], z: P[0][2], y: P[0][3] ?? 0, moving: false, dir: 1 };
  for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (t < b[0]) { const u = (t - a[0]) / (b[0] - a[0]), mv = Math.hypot(b[1] - a[1], b[2] - a[2]) > 1; return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), moving: mv, dir: b[1] - a[1] < -1 ? -1 : b[1] - a[1] > 1 ? 1 : 0, u, i }; } }
  const L = P[P.length - 1]; return { x: L[1], z: L[2], y: L[3] ?? 0, moving: false, dir: 0 };
}
const legs = (t, per = .1) => { const st = Math.floor(t / per); return { legL: st % 2 ? 0 : 2, legR: st % 2 ? 2 : 0 }; };
const walk = (t, per = .32) => { const st = Math.floor(t / per); return { legL: st % 2 ? 0 : 1, legR: st % 2 ? 1 : 0 }; };
const waddle = (t, per = .16) => ({ step: Math.floor(t / per) % 2 });   // los pasitos de Ramiro
function black() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* letrero gigante en pantalla (¡SPLURT!, ¡ZAS!) con temblor */
function bigWord(s, t, t0, t1, col = '#fff', o = {}) {
  if (t < t0 || t > t1) return; const a = clamp((t - t0) / .08) * clamp((t1 - t) / .25), k = 1 + .25 * Math.exp(-(t - t0) * 9), p = Math.max(4, Math.round(H / (o.size ?? 60) * k));
  const w = s.length * 6 * p; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const x = Math.round(W / 2 - w / 2 + (o.dx ?? 0) * W), y = Math.round(H * (o.y ?? .42) - 5.5 * p);
  pxText(ctx, s, x + p, y + p, p, '#000'); pxText(ctx, s, x, y, p, col, { shake: o.still ? 0 : Math.floor(t * 18) }); ctx.restore(); T0();
}
/* luz de la escena: un multiply y un screen baratos encima de todo */
function grade(mul, scr) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (mul) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = cssc(mul); ctx.fillRect(0, 0, W, H); }
  if (scr) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = cssc(scr); ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0();
}
function fill(col) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* dónde está la cabeza de cada personaje en pantalla (para que la caja de diálogo no lo tape) */
let POS = {};
function posMark(who, x, y, z, h) { POS[who] = pxFoot(x, (y || 0) + h * .5, z)[1]; }
/* vapor de 8 bits del vaso de Teo (epílogo) */
function steamPixT(fx, fy, cell, t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 6; i++) { const ph = (t * .8 + i / 6) % 1, x = fx + Math.round(Math.sin(t * 2.4 + i) * 1.2) * cell, y = fy - ph * 12 * cell; ctx.globalAlpha = .7 * Math.sin(ph * PI); ctx.fillStyle = 'rgb(250,248,240)'; ctx.fillRect(Math.round(x / cell) * cell, Math.round(y / cell) * cell, cell, cell); } ctx.restore(); T0(); }

/* =====================================================================
   LA NOCHE DEL PARQUE (de la escena 6 original) · PARK_AFTER(t) vuelve a pintar a los personajes encima del velo
   ===================================================================== */
let PARK_AFTER = null;
function nightSky(t) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(6,9,26)'); g.addColorStop(.55, 'rgb(20,26,58)'); g.addColorStop(1, 'rgb(46,50,86)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const ox = (-CAM.x * .004 % W + W) % W;
  for (let i = 0; i < 220; i++) { const x = (hsh(i, 1) * W * 1.2 + ox) % (W * 1.2) - W * .1, y = hsh(i, 2) * H * .55, tw = .5 + .5 * Math.sin(t * (1 + hsh(i, 3) * 3) + i), a = (.25 + .6 * hsh(i, 4)) * (.6 + .4 * tw); ctx.fillStyle = `rgba(230,236,255,${a})`; const s = hsh(i, 5) < .08 ? 2 : 1; ctx.fillRect(Math.round(x), Math.round(y), s * (H / 720), s * (H / 720)); }
  const mx = W * .78 - (CAM.x * .002 % 80), my = H * .16, mr = H * .055, mg = ctx.createRadialGradient(mx, my, mr * .6, mx, my, mr * 5); mg.addColorStop(0, 'rgba(200,214,255,.35)'); mg.addColorStop(1, 'rgba(200,214,255,0)'); ctx.fillStyle = mg; ctx.fillRect(mx - mr * 5, my - mr * 5, mr * 10, mr * 10);
  ctx.fillStyle = 'rgb(236,238,226)'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(160,166,170,.35)'; for (const [dx, dy, r] of [[-.3, -.2, .22], [.25, .1, .16], [-.05, .35, .12], [.35, -.35, .09]]) { ctx.beginPath(); ctx.arc(mx + dx * mr, my + dy * mr, r * mr, 0, TAU); ctx.fill(); }
  ctx.restore(); T0();
}
function moonReflect(t) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const mx = W * .78 - (CAM.x * .002 % 80); ctx.globalCompositeOperation = 'screen'; for (let k = 0; k < 14; k++) { const y = H * (.62 + k * .02), w = W * (.04 + .012 * Math.sin(t * 1.3 + k)) * (1 - k * .03); ctx.fillStyle = `rgba(220,230,255,${.28 - k * .016})`; ctx.fillRect(mx - w / 2 + Math.sin(t * 2 + k * 1.7) * W * .006, y, w, H * .006); } ctx.restore(); T0(); }
let LAMPS_N = [];
function lampNight(t, x, z) { const c = PJ(x, -341, z), s = PS(z); LGT(c[0], c[1], 300 * s, '255,160,70', .75); LGT(c[0], c[1] + 340 * s, 260 * s, '255,150,70', .4); LGF(c[0], c[1], 40 * s, '255,214,150', .85); LAMPS_N.push([x, z]); }
function mothsAt(t, x, z) { const c = PJ(x, -341, z), s = PS(z); for (let i = 0; i < 7; i++) { const w = 2.2 + hsh(i, x) * 2.8, r = (18 + hsh(i, 1) * 30) * s, a = t * w + i * 2.1, px = c[0] + Math.cos(a) * r, py = c[1] + Math.sin(a * 1.31) * r * .7 - 6 * s, fl = Math.sin(t * 40 + i * 3) > 0; ctx.fillStyle = `rgba(255,236,200,${fl ? .95 : .6})`; ctx.fillRect(px, py, Math.max(1.2, 1.6 * s), Math.max(1.2, (fl ? 1.6 : .8) * s)); } }
function parkNightPost(t) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(84,96,156)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(8,12,34,.18)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (PARK_AFTER) PARK_AFTER(t);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const x = CAM.x + (hsh(i, 1) - .5) * 2400 + Math.sin(t * .4 + i) * 60, z = 300 + hsh(i, 2) * 500, y = -20 - hsh(i, 3) * 90 - Math.sin(t * .8 + i * 2) * 20, p = PJ(x, y, z), a = Math.max(0, Math.sin(t * (1.2 + hsh(i, 4)) + i * 2.3)); if (a < .1) continue; ctx.fillStyle = `rgba(210,255,120,${a * .9})`; ctx.fillRect(p[0], p[1], Math.max(1.5, 2 * PS(z)), Math.max(1.5, 2 * PS(z))); LGF(p[0], p[1], 14 * PS(z), '200,255,120', .3 * a); } ctx.restore();
  for (const [x, z] of LAMPS_N) mothsAt(t, x, z); LAMPS_N = [];
}
/* lluvia sobre la pantalla: tres capas de trazos sin estado (k = intensidad) */
function rainScreen(t, k = 1, col = '200,210,236') {
  if (k < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  for (const [n, sp, len, a, w] of [[90, 900, 22, .18, .8], [60, 1300, 34, .26, 1.1], [26, 1800, 60, .32, 1.6]]) { ctx.strokeStyle = `rgba(${col},${a * k})`; ctx.lineWidth = w * U * 1.4; ctx.beginPath();
    for (let i = 0; i < n; i++) { const x = (hsh(i, sp) * W + t * sp * .06 * U) % (W + 100) - 50, y = ((hsh(i, sp + 1) * H + t * sp * U) % (H + 80)) - 40; ctx.moveTo(x, y); ctx.lineTo(x - len * .1 * U, y + len * U); } ctx.stroke(); }
  ctx.restore(); T0();
}
/* contador de oyentes pequeño (esquina de la pantalla, en los montajes) */
function listenersHUD(n, t, a = 1) {
  if (a <= 0) return; const p = Math.max(2, Math.round(H / 260)), s = 'OYENTES ' + n.toLocaleString('es-ES'), w = s.length * 6 * p + 14 * p, x = W - w - Math.round(W * .03), y = Math.round(H * .05);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,.85)'; ctx.fillRect(x, y, w, 20 * p); ctx.fillStyle = Math.floor(t * 2) % 2 ? '#ff4a6a' : '#802030'; ctx.fillRect(x + 4 * p, y + 7 * p, 5 * p, 5 * p);
  pxText(ctx, s, x + 12 * p, y + 4 * p, p, '#ffd0e0'); ctx.restore(); T0();
}
/* parpadeo natural: cada personaje con su fase, ~0,12 s cada 3–4 s */
const blinkAt = (t, k = 0) => ((t + hsh(k, 7) * 3) % (3 + hsh(k, 8) * 1.2)) < .12;
/* un corazón de píxeles que sube y se desvanece (a = 0–1 de su vida) */
const HEART_PX = ['.KK.KK.', 'KPPKPPK', 'KPPPPPK', '.KPPPK.', '..KPK..', '...K...'];
function pxHeart(x, y, z, a) {
  if (a <= 0 || a >= 1) return; const s = PS(z) * 3.2, p = PJ(x, -y - a * 70, z);
  ctx.save(); ctx.globalAlpha = a < .7 ? 1 : 1 - (a - .7) / .3;
  HEART_PX.forEach((r, j) => r.split('').forEach((c, i) => { if (c === '.') return; ctx.fillStyle = c === 'K' ? 'rgb(30,24,28)' : 'rgb(255,96,140)'; ctx.fillRect(p[0] + (i - 3.5) * s, p[1] + (j - 6) * s, s + .3, s + .3); }));
  ctx.restore();
}


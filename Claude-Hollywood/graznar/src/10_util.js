/* =====================================================================
   LICENCIA PARA GRAZNAR · utilidades: tiempo, cámara, encuadre, letreros, el «render» gris del Rayo Sinergia
   y la noche del parque (copiada de la escena 6 de «Entre el Vapor y el Bit», con un gancho para los personajes)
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
   EL «RENDER» DEL RAYO SINERGIA: el personaje pixel se vuelve un objeto liso, gris, sin cara (como plastilina 3D)
   Se fabrica una vez por cuadro de personaje: silueta suavizada (desenfoque en la carga, no por cuadro) y umbral,
   luego un sombreado de estudio: luz arriba a la izquierda, brillo especular, borde oscuro y oclusión abajo.
   ===================================================================== */
const PLAST = new Map();
function plasticCanvas(id, f = {}, tint = [168, 166, 162]) {
  const key = id + JSON.stringify(f) + tint; let P = PLAST.get(key); if (P) return P;
  const c = elencoCanvas(id, f), K = 8, pad = 3 * K, w = c.width * K, h = c.height * K, m = mk(w + 2 * pad, h + 2 * pad), g = m.getContext('2d');
  g.imageSmoothingEnabled = true; g.filter = `blur(${K * .85}px)`; g.drawImage(c, pad, pad, w, h); g.filter = 'none';
  const im = g.getImageData(0, 0, m.width, m.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const a = d[i + 3]; d[i] = d[i + 1] = d[i + 2] = 0; d[i + 3] = a > 120 ? 255 : a > 90 ? (a - 90) * 8 : 0; }
  g.putImageData(im, 0, 0);
  g.globalCompositeOperation = 'source-atop';
  const bx = pad, by = pad, lg = g.createLinearGradient(bx, by, bx + w, by + h); lg.addColorStop(0, cssc(tint.map(v => Math.min(255, v + 34)))); lg.addColorStop(.55, cssc(tint)); lg.addColorStop(1, cssc(tint.map(v => v * .55))); g.fillStyle = lg; g.fillRect(0, 0, m.width, m.height);
  const rim = g.createRadialGradient(bx + w * .42, by + h * .4, Math.min(w, h) * .15, bx + w * .5, by + h * .5, Math.max(w, h) * .62); rim.addColorStop(0, 'rgba(0,0,0,0)'); rim.addColorStop(.6, 'rgba(30,30,40,.22)'); rim.addColorStop(1, 'rgba(20,20,30,.7)'); g.fillStyle = rim; g.fillRect(0, 0, m.width, m.height);
  const sp = g.createRadialGradient(bx + w * .32, by + h * .26, 0, bx + w * .32, by + h * .26, Math.min(w, h) * .3); sp.addColorStop(0, 'rgba(255,255,255,.75)'); sp.addColorStop(.35, 'rgba(255,255,255,.25)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sp; g.fillRect(0, 0, m.width, m.height);
  const ao = g.createLinearGradient(0, by + h * .7, 0, by + h); ao.addColorStop(0, 'rgba(0,0,0,0)'); ao.addColorStop(1, 'rgba(10,10,20,.35)'); g.fillStyle = ao; g.fillRect(0, 0, m.width, m.height);
  P = { c: m, pad, K, foot: c.foot ?? c.width / 2, h: c.height }; PLAST.set(key, P); return P;
}
function plasticDraw(id, f, x, y, z, o = {}) {
  if (z - CAM.z < 15) return;
  const P = plasticCanvas(id, f, o.tint), cell = pxCell(id, z, o.k), [fx, fy] = pxFoot(x, y, z), s = cell / P.K, sx = o.flip ? -1 : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.imageSmoothingEnabled = true;
  ctx.translate(fx, fy); if (o.rot) ctx.rotate(o.rot); ctx.scale(sx, 1);
  ctx.drawImage(P.c, -(P.foot + .5) * cell - P.pad * s, -P.h * cell - P.pad * s, P.c.width * s, P.c.height * s);
  ctx.restore(); T0();
}
/* el paso de pixel a «render» (u 0 → 1) o al revés con arcoíris (o.rainbow): fundido + una barra de luz que barre + chispas */
function zapDraw(id, f, x, y, z, u, o = {}) {
  if (u <= 0) return pxDraw(id, f, x, y, z, o);
  if (u >= 1) return plasticDraw(id, f, x, y, z, o);
  pxDraw(id, f, x, y, z, { ...o, a: 1 - sm(u) }); plasticDraw(id, f, x, y, z, { ...o, a: sm(u) });
  const c = elencoCanvas(id, f), cell = pxCell(id, z, o.k), [fx, fy] = pxFoot(x, y, z), hh = c.height * cell, ww = c.width * cell, by = fy - hh + hh * u;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  const col = o.rainbow ? `hsl(${(u * 720) % 360},100%,60%)` : 'rgb(140,220,255)';
  const g = ctx.createLinearGradient(0, by - cell * 3, 0, by + cell * 3); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(fx - ww * .7, by - cell * 3, ww * 1.4, cell * 6);
  for (let i = 0; i < 14; i++) { const ph = (u * 3 + i / 14) % 1; ctx.globalAlpha = Math.sin(ph * PI); ctx.fillStyle = o.rainbow ? `hsl(${i * 40},100%,65%)` : 'rgb(200,240,255)'; ctx.fillRect(Math.round(fx + (hsh(i, 3) - .5) * ww * 1.2), Math.round(fy - hh * hsh(i, 4) - ph * cell * 8), cell, cell); }
  ctx.restore(); T0();
}
/* Ramiro tiznado después de comerse la miga explosiva (lienzo oscurecido, una vez por cuadro) */
const SOOT = new Map();
function sootCanvas(id, f) { const key = id + JSON.stringify(f); let s = SOOT.get(key); if (s) return s; const c = elencoCanvas(id, f); s = mk(c.width, c.height); const g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(28,24,26,.82)'; g.fillRect(0, 0, s.width, s.height); g.globalCompositeOperation = 'source-over';
  const im = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; g.fillStyle = '#fff'; for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const k = (y * c.width + x) * 4; if (im[k] > 245 && im[k + 1] > 245 && im[k + 2] > 245) g.fillRect(x, y, 1, 1); }   // los ojos siguen blancos
  s.foot = c.foot; SOOT.set(key, s); return s; }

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

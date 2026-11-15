/* =====================================================================
   EL JURAMENTO ROTO · LA MAGIA EN EL MUNDO
   Cámaras, magos-vela con su llama (que alumbra lo que tiene cerca), varitas que flotan a su lado, rayos, escudos,
   choques, el Soplo Negro, el hilo rojo del juramento, motas de oro, humo, nieve y la luna. Todo es función de t.
   Convención de alturas en estas funciones: y = altura sobre el suelo (hacia arriba), como pxDraw.
   ===================================================================== */
let JT = 0;      // el tiempo del cuadro (lo fija FILM.draw): el parpadeo de las llamas sale de aquí
/* put que descarta lo que queda detrás de la cámara (PJ con z ≤ CAM.z da tamaños absurdos): cada decorado lo usa en lugar de put */
const putz = (z, f) => { if (z - CAM.z > 12) DLIST.push([z, f]); };
let GLOWK = 1;   // cuánto alumbran las llamas (0 a pleno sol … 1 de noche); lo fija cada decorado
/* cámaras: adelantada a z = cz con el zoom compensado, y alta (mira el punto desde la altura cy) */
const frc = (x, z, zoom, yc, sy = 30, dx = 0, cz = 0) => frz(x, z, zoom * (z - cz) / z, yc, sy, dx, cz);
/* encuadre por escala: ps = unidades de pantalla por cm a la distancia del sujeto (1,2 general · 2,6 plano medio · 3,4 medio corto · 4,5 primer plano) */
const fcm = (x, z, ps, yc, sy = 30, dx = 0, cz = 0) => frz(x, z, ps * (z - cz) / FOC, yc, sy, dx, cz);
const frh = (x, z, zoom, yc, sy = 30, cy = -420, cz = 0) => ({ x, y: cy, z: cz, zoom, ty: sy - (yc - cy) * FOC * zoom / (z - cz) });
/* alto de la marca de diálogo de cada uno */
const ALTO = { candela: 92, lucio: 118, pabilo: 82, ofelia: 100, cirila: 124, apagador: 94, prospero: 120, tito: 72, pipa: 64, teo: 96, valeria: 80, ramiro: 40, rosa: 96,
  fermin: 60, beige: 120, severino: 70, tetera: 67, lola: 84, paz: 84, hortensia: 96, bruno: 70, clemencia: 74 };
const FLAME_RGB = { brasa: '255,150,60', cobalto: '110,170,255', verdin: '110,240,140', ambar: '255,210,90', oro: '255,222,130', blanco: '230,240,255', negro: '90,200,120' };
const HOUSE_RGB = { brasa: [222, 64, 40], cobalto: [60, 110, 230], verdin: [40, 170, 90], ambar: [240, 190, 50] };
const isVela = id => !!(ELENCO[id] && ELENCO[id].house !== undefined);
const velaFl = (t, seed) => ((Math.floor(t * 9 + seed * 3.7) % 4) + 4) % 4;
/* un personaje con sombra, marca de diálogo y, si es vela, el parpadeo y la luz de su llama (va a la lista de profundidad) */
function actor(put_, id, f, x, y, z, o = {}) { put_(o.zs ?? z - .3, () => { if (o.shadow !== false) pxShadow(id, x, z, y); velaPx(id, f, x + (o.dx ?? 0), y, z, o); if (o.after) o.after(); }); }
/* lo mismo, dibujado ya (dentro de una pieza de la lista: una barca, un banco) */
function velaPx(id, f, x, y, z, o = {}) {
  const vela = isVela(id), ff = vela && f.fl === undefined ? { ...f, fl: velaFl(JT, x * .013 + z * .007) } : f;
  pxDraw(id, ff, x, y, z, { flip: o.flip, a: o.a, rot: o.rot, k: o.k, sq: o.sq, crop: o.crop });
  if (!o.noMark) posMark(id, x, y, z, o.h ?? ALTO[id] ?? 70);
  if (vela && o.glow !== 0) { velaGlow(id, ff, x, y, z, o); if (GLOWK > .2 && z - CAM.z >= 15) EMIT.push(() => { const [px, py] = pxFoot(x, y, z); pxBlit(velaFlameCanvas(id, ff), px, py, pxCell(id, z, o.k), { flip: o.flip, rot: o.rot, a: o.a }); }); }
}
/* la luz de una llama: un halo amplio sobre el escenario (LGT) y un núcleo caliente (LGF) */
function velaGlow(id, f, x, y, z, o = {}) {
  const fl = f.flame === undefined ? ELENCO[id].house : f.flame; if (!fl || fl === 'off' || (f.fk ?? 1) < .06 || !FLAME_RGB[fl]) return;
  const k = (o.k ?? 1), p = PJ(x, -(y + velaTip(id, f, k)), z), s = PS(z) * k, fk = f.fk ?? 1, fli = .85 + .15 * Math.sin(JT * 23 + x);
  LGT(p[0], p[1], 210 * s * Math.min(1.6, fk), FLAME_RGB[fl], .3 * GLOWK * fk * fli * (o.glow ?? 1));
  LGF(p[0], p[1], 30 * s * Math.min(1.6, fk), FLAME_RGB[fl], .24 * fk * fli * (o.glow ?? 1));
}
/* dónde está la llama en el mundo */
const velaFlamePt = (id, f, x, y, z, k = 1) => [x, y + velaTip(id, f, k), z];
/* ---------- varitas ---------- */
/* la varita en (x, y↑, z) con ángulo a de pantalla (0 → derecha, −π/2 → arriba); o.ribbon (cinta verde), o.broken (0…1 partida), o.glow */
const WAND_L = 40;
function varita(t, x, y, z, a, house, o = {}) {
  if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z) * (o.k ?? 1), L = WAND_L * s, br = o.broken ?? 0;
  const piece = (u0, u1, off, rot) => { ctx.save(); ctx.translate(p[0] + Math.cos(a) * L * u0 + off[0], p[1] + Math.sin(a) * L * u0 + off[1]); ctx.rotate(a + rot);
    const l = L * (u1 - u0); ctx.fillStyle = 'rgb(28,20,18)'; ctx.fillRect(-1, -2.6 * s, l + 2, 5.2 * s);
    for (let i = 0; i < 6; i++) { const u = i / 6, w = lerp(2, 1.1, (u0 + u * (u1 - u0))); ctx.fillStyle = u0 + u * (u1 - u0) < .3 ? 'rgb(64,40,30)' : 'rgb(104,70,48)'; ctx.fillRect(u * l, -w * s, l / 6 + .5, w * 2 * s); }
    if (u0 < .3 && u1 > .3) { ctx.fillStyle = 'rgb(214,220,230)'; ctx.fillRect((.3 - u0) * L - 1.5 * s, -2.2 * s, 3 * s, 4.4 * s); }
    if (u1 > .97) { ctx.fillStyle = cssc(HOUSE_RGB[house] || [240, 230, 200]); ctx.fillRect(l - 4 * s, -1.6 * s, 4 * s, 3.2 * s); }
    ctx.restore(); };
  if (br > .01) { const d = 10 * s * br; piece(0, .55, [0, d * .6], -.5 * br); piece(.55, 1, [d * 1.6, d * 1.4], .9 * br); }
  else piece(0, 1, [0, 0], 0);
  if (o.ribbon) { const q = [p[0] + Math.cos(a) * L * .26, p[1] + Math.sin(a) * L * .26], wv = Math.sin(t * 5 + x) * 6 * s; ctx.strokeStyle = 'rgb(70,180,96)'; ctx.lineWidth = Math.max(1, 2.6 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]);
    ctx.quadraticCurveTo(q[0] - 8 * s + wv, q[1] + 10 * s, q[0] - 4 * s + wv * 1.5, q[1] + 22 * s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.quadraticCurveTo(q[0] + 6 * s - wv, q[1] + 12 * s, q[0] + 9 * s - wv, q[1] + 20 * s); ctx.stroke(); }
  if (o.glow && br < .5) { const tp = PJ(x + Math.cos(a) * WAND_L * (o.k ?? 1), -(y - Math.sin(a) * WAND_L * (o.k ?? 1)), z); LGF(tp[0], tp[1], 40 * s * o.glow, FLAME_RGB[house] || '255,240,200', .55 * o.glow); }
}
/* la punta de la varita en el mundo */
const wandTip = (x, y, z, a, k = 1) => [x + Math.cos(a) * WAND_L * k, y - Math.sin(a) * WAND_L * k, z];
/* dónde flota la varita de un mago: al lado (dir 1 = mira a la derecha), a media altura, meciéndose; aim = [x, y↑] del blanco o null */
function wandPose(id, x, y, z, dir, t, aim, o = {}) {
  const E = ELENCO[id], k = o.k ?? 1, bw = (E.vw ?? 7) * E.cell * k, bh = (E.vh ?? 18) * E.cell * k, bx = x + dir * (bw + 12 * k), by = y + bh * (o.hy ?? .42) + Math.sin(t * 2.1 + x) * 3;
  let a = dir > 0 ? -1.15 : -PI + 1.15; a += Math.sin(t * 1.6 + z) * .08;
  if (aim) { const A = Math.atan2(-(aim[1] - by), aim[0] - bx); a = lerp(a, A, clamp(o.u ?? 1)); }
  return { x: bx, y: by, z: z - 2, a };
}
/* ---------- hechizos ---------- */
/* rayo de A a B (mundo; y↑): u = cuánto ha recorrido (0…1), k = intensidad, col 'r,g,b' */
function rayo(t, A, B, col, u = 1, k = 1, o = {}) {
  if (u <= 0 || k <= .01) return; const n = 22, m = Math.max(1, Math.round(n * clamp(u))), pts = [];
  const pa = PJ(A[0], -A[1], A[2]), pb = PJ(B[0], -B[1], B[2]), nx = -(pb[1] - pa[1]), ny = pb[0] - pa[0], nl = Math.hypot(nx, ny) || 1, s = PS(lerp(A[2], B[2], .5));
  for (let i = 0; i <= m; i++) { const v = i / n, j = (i === 0 || i === n) ? 0 : (hsh(i, Math.floor(t * 24)) - .5) * 9 * s * (o.wild ?? 1), q = PJ(lerp(A[0], B[0], v), -lerp(A[1], B[1], v), lerp(A[2], B[2], v)); pts.push([q[0] + nx / nl * j, q[1] + ny / nl * j]); }
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalCompositeOperation = 'lighter';
  for (const [w, a] of [[16, .16], [8, .34], [3.2, .9]]) { ctx.strokeStyle = w < 4 ? `rgba(255,255,255,${a * k})` : `rgba(${col},${a * k})`; ctx.lineWidth = Math.max(1, w * s * (o.w ?? 1)); ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); }
  /* chispas cuadradas a lo largo del rayo */
  for (let i = 0; i < 14; i++) { const v = hsh(i, Math.floor(t * 12)) * clamp(u), q = PJ(lerp(A[0], B[0], v), -lerp(A[1], B[1], v), lerp(A[2], B[2], v)), d = (hsh(i, 3 + Math.floor(t * 12)) - .5) * 26 * s; ctx.fillStyle = `rgba(${col},${.8 * k})`; ctx.fillRect(Math.round(q[0] + d), Math.round(q[1] - d * .6), Math.max(1, 3 * s), Math.max(1, 3 * s)); }
  ctx.restore();
  const h = pts[pts.length - 1]; LGF(h[0], h[1], 90 * s * k, col, .7 * k); LGT(pa[0], pa[1], 160 * s, col, .35 * k); LGF(pa[0], pa[1], 30 * s, col, .5 * k);
}
/* bola de hechizo que viaja de A a B (u 0…1) con estela */
function bola(t, A, B, u, col, k = 1, r = 9) {
  if (u <= 0 || u >= 1) return; const P = i => { const v = clamp(u - i * .025); return PJ(lerp(A[0], B[0], v), -(lerp(A[1], B[1], v) + Math.sin(v * PI) * 30), lerp(A[2], B[2], v)); }, s = PS(lerp(A[2], B[2], u));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 7; i >= 0; i--) { const q = P(i); ctx.fillStyle = `rgba(${col},${(1 - i / 8) * .6 * k})`; ctx.beginPath(); ctx.arc(q[0], q[1], r * s * (1 - i / 10), 0, TAU); ctx.fill(); }
  const q = P(0); ctx.fillStyle = `rgba(255,255,255,${.9 * k})`; ctx.beginPath(); ctx.arc(q[0], q[1], r * .45 * s, 0, TAU); ctx.fill(); ctx.restore(); LGF(q[0], q[1], 80 * s, col, .7 * k);
}
/* el escudo «¡Muralla!»: un disco de celdas hexagonales delante del mago, de frente a la cámara; hit 0…1 = la onda de un impacto */
function muralla(t, x, y, z, r, col, k = 1, hit = 0) {
  if (k <= .01) return; const c = PJ(x, -y, z), s = PS(z), R = r * s;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(c[0], c[1], R * .2, c[0], c[1], R); g.addColorStop(0, `rgba(${col},${.06 * k})`); g.addColorStop(.85, `rgba(${col},${.22 * k})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(c[0], c[1], R * .62, R, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(${col},${.5 * k})`; ctx.lineWidth = Math.max(1, 1.6 * s); const hx = 13 * s;
  for (let j = -8; j <= 8; j++) for (let i = -6; i <= 6; i++) { const px = i * hx * 1.5, py = j * hx * 1.73 + (i % 2 ? hx * .86 : 0), e = (px / (R * .62)) ** 2 + (py / R) ** 2; if (e > .9) continue;
    const wv = hit > 0 ? Math.max(0, 1 - Math.abs(Math.sqrt(e) - hit) * 4) : 0; ctx.globalAlpha = .45 + .55 * wv + .15 * Math.sin(t * 4 + i + j);
    ctx.beginPath(); for (let a = 0; a < 6; a++) { const an = a * PI / 3; ctx.lineTo(c[0] + px + Math.cos(an) * hx * .9, c[1] + py + Math.sin(an) * hx * .9); } ctx.closePath(); ctx.stroke(); }
  ctx.restore(); LGF(c[0], c[1], R * 1.3, col, .3 * k); LGT(c[0], c[1], R * 2, col, .25 * k);
}
/* choque de dos rayos: una bola de luz que tiembla y escupe chispas */
function choque(t, P, colA, colB, k = 1) {
  if (k <= .01) return; const c = PJ(P[0], -P[1], P[2]), s = PS(P[2]), R = (26 + Math.sin(t * 40) * 5) * s * k;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [col, r, a] of [[colA, 2.6, .25], [colB, 1.9, .35], ['255,255,255', 1, .9]]) { const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(c[0] - R * r, c[1] - R * r, R * r * 2, R * r * 2); }
  for (let i = 0; i < 26; i++) { const ph = (t * 2.2 + hsh(i, 1)) % 1, an = hsh(i, 2) * TAU, d = ph * 120 * s * (.5 + hsh(i, 3)); ctx.fillStyle = `rgba(${i % 2 ? colA : colB},${1 - ph})`; ctx.fillRect(Math.round(c[0] + Math.cos(an) * d), Math.round(c[1] + Math.sin(an) * d + ph * ph * 40 * s), Math.max(1, 3 * s), Math.max(1, 3 * s)); }
  ctx.restore(); LGF(c[0], c[1], 260 * s * k, colB, .8 * k); LGT(c[0], c[1], 700 * s * k, colA, .5 * k);
}
/* el Soplo Negro (el hechizo prohibido que apaga una llama para siempre): un viento negro y verde que se retuerce de A a B */
function soplo(t, A, B, u, k = 1) {
  if (u <= 0 || k <= .01) return; const s = PS(lerp(A[2], B[2], .5));
  ctx.save(); ctx.lineCap = 'round';
  for (let r = 0; r < 5; r++) { ctx.strokeStyle = r % 2 ? `rgba(20,30,24,${.8 * k})` : `rgba(80,200,110,${.55 * k})`; ctx.lineWidth = Math.max(1, (7 - r) * s); ctx.beginPath();
    for (let i = 0; i <= 30; i++) { const v = i / 30 * clamp(u), tw = Math.sin(v * 18 - t * 14 + r * 1.3) * (14 + r * 3) * s * Math.sin(v * PI), q = PJ(lerp(A[0], B[0], v), -lerp(A[1], B[1], v), lerp(A[2], B[2], v)); i ? ctx.lineTo(q[0], q[1] + tw) : ctx.moveTo(q[0], q[1] + tw); } ctx.stroke(); }
  ctx.restore(); const h = PJ(lerp(A[0], B[0], clamp(u)), -lerp(A[1], B[1], clamp(u)), lerp(A[2], B[2], clamp(u))); LGF(h[0], h[1], 120 * s, '80,220,120', .5 * k);
}
/* humo de una llama que se apaga (o de un soplido) */
function humo(t, t0, x, y, z, k = 1, dur = 2.4) {
  const a = t - t0; if (a < 0 || a > dur) return; const s = PS(z);
  for (let i = 0; i < 9; i++) { const ph = clamp(a / dur - i * .05); if (ph <= 0) continue; const q = PJ(x + Math.sin(ph * 6 + i) * 10 + (hsh(i, 1) - .5) * 20 * ph, -(y + ph * 140), z), r = (6 + ph * 26) * s;
    ctx.fillStyle = `rgba(150,150,160,${.45 * k * (1 - ph)})`; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); }
}
/* ---------- el hilo rojo del juramento ---------- */
/* P = [[x, y↑, z], ...] (se unen en orden; loop cierra el triángulo); k = brillo; sag = comba; gold 0…1 (rojo → oro); cut = [0…1] tramo que se deshace desde el centro de cada lado */
function hiloRojo(t, P, k = 1, o = {}) {
  if (k <= .01) return; const segs = P.length - 1 + (o.loop ? 1 : 0), col = o.gold ? mixc([230, 40, 60], [255, 214, 90], o.gold) : [230, 40, 60], cs = col.map(Math.round).join(',');
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < segs; i++) { const A = P[i], B = P[(i + 1) % P.length], n = 24, sag = o.sag ?? 26, cut = clamp(o.cut ?? 0), pts = [];
    for (let j = 0; j <= n; j++) { const u = j / n, wob = Math.sin(t * 2.4 + u * 9 + i) * (o.tense ? 1.2 : 3); pts.push([lerp(A[0], B[0], u), lerp(A[1], B[1], u) - sag * 4 * u * (1 - u) + wob, lerp(A[2], B[2], u)]); }
    const draw = (j0, j1) => { if (j1 - j0 < 1) return; for (const [w, a] of [[9, .18], [4, .45], [1.6, 1]]) { ctx.strokeStyle = w < 2 ? `rgba(255,${o.gold ? 240 : 200},${o.gold ? 200 : 200},${a * k})` : `rgba(${cs},${a * k})`; ctx.beginPath();
        for (let j = j0; j <= j1; j++) { const q = PJ(pts[j][0], -pts[j][1], pts[j][2]); ctx.lineWidth = Math.max(1, w * PS(pts[j][2])); j > j0 ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); } };
    if (cut > 0) { const h = Math.round(n / 2 * cut); draw(0, n / 2 - h); draw(n / 2 + h, n); } else draw(0, n);
    for (let j = 0; j <= n; j += 4) { const q = PJ(pts[j][0], -pts[j][1], pts[j][2]); LGF(q[0], q[1], 30 * PS(pts[j][2]), cs, .25 * k); }
    if (o.tug) for (let j = 2; j < n; j += 6) { const q = PJ(pts[j][0], -pts[j][1], pts[j][2]); LGT(q[0], q[1], 90 * PS(pts[j][2]), cs, .2 * k); } }
  ctx.restore();
}
/* motas de oro que suben (del hilo que se deshace, de una llama que se va): u 0…1 desde que empiezan */
function motas(t, x, y, z, n, u, col = '255,220,120', spread = 60) {
  if (u <= 0 || u >= 1) return; const s = PS(z);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const d = clamp(u * 1.3 - hsh(i, 5) * .3); if (d <= 0) continue; const q = PJ(x + (hsh(i, 1) - .5) * spread * 2 + Math.sin(t * 2 + i) * 12 * d, -(y + d * (160 + hsh(i, 2) * 200)), z), a = Math.sin(d * PI);
    ctx.fillStyle = `rgba(${col},${a})`; const sz = Math.max(1, (2 + hsh(i, 3) * 3) * s); ctx.fillRect(Math.round(q[0]), Math.round(q[1]), sz, sz); if (i % 3 === 0) LGF(q[0], q[1], 16 * s, col, .4 * a); }
  ctx.restore();
}
/* ---------- cielo de la serie ---------- */
/* la luna (lejos, se mueve poco con la cámara): o.x, o.y en pantalla-mundo lejano, r, col (plata / verde), k (brillo), phase (0 llena … 1 nueva) */
function lunaCielo(t, o = {}) {
  const p = PJ(CAM.x * .96 + (o.x ?? 2000), CAM.y * .96 + (o.y ?? -9000), 40000), r = (o.r ?? 34), col = o.col || [244, 242, 226], k = o.k ?? 1;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(p[0], p[1], r * .8, p[0], p[1], r * 5); g.addColorStop(0, cssc(col, .35 * k)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(p[0] - r * 5, p[1] - r * 5, r * 10, r * 10); ctx.restore();
  ctx.fillStyle = cssc(col, k); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill();
  ctx.fillStyle = cssc(shc(col, -.12), .5 * k); for (const [dx, dy, rr] of [[-.3, -.2, .22], [.25, .1, .16], [-.05, .35, .12], [.35, -.35, .1]]) { ctx.beginPath(); ctx.arc(p[0] + dx * r, p[1] + dy * r, rr * r, 0, TAU); ctx.fill(); }
  if ((o.phase ?? 0) > .01) { ctx.fillStyle = o.sky || 'rgb(16,20,44)'; ctx.beginPath(); ctx.arc(p[0] + r * 2 * o.phase, p[1] - r * .2 * o.phase, r * 1.02, 0, TAU); ctx.fill(); }
  return p;
}
/* nieve que cae (en pantalla, delante de todo); k densidad, wind */
function nieve(t, k = 1, wind = 0) {
  if (k <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const [n, sp, sz, a] of [[90, 40, 1.4, .55], [60, 70, 2.2, .7], [24, 110, 3.4, .85]]) { ctx.fillStyle = `rgba(250,252,255,${a})`;
    for (let i = 0; i < n * k; i++) { const y = ((hsh(i, sp) * (H + 40) + t * sp * U) % (H + 40)) - 20, x = ((hsh(i, sp + 1) * (W + 80) + Math.sin(t * .8 + i) * 18 * U + t * wind * sp * U) % (W + 80) + W + 80) % (W + 80) - 40; ctx.fillRect(Math.round(x), Math.round(y), sz * U, sz * U); } }
  ctx.restore(); T0();
}
/* estrellas en el cielo (px), solo encima del horizonte */
function estrellas(t, k, top) {
  if (k <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 150; i++) { const x = hsh(i, 1) * W, y = hsh(i, 2) * top * .95; ctx.fillStyle = `rgba(255,255,240,${k * (.35 + .65 * Math.abs(Math.sin(t * .7 + i)))})`; const z = i % 9 === 0 ? 2.4 : 1.4; ctx.fillRect(x, y, z * U, z * U); }
  ctx.restore(); T0();
}
/* un cielo en degradado con la línea del horizonte a su altura (px de pantalla) */
function cielo(top, bot, extra = 0) { const hz = toPx(PJ(0, 0, 1e6))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, cssc(top)); g.addColorStop(1, cssc(bot)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(1, hz + 4 + extra)); ctx.restore(); T0(); return hz; }
/* tinte multiplicado a pantalla completa (la luz de la hora) */
function velo(col, a = 1) { if (a <= .005) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = clamp(a); ctx.fillStyle = cssc(col); ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* ---------- lo que brilla de noche (se pinta después del tinte de la hora) ---------- */
let EMIT = [];
function emitFlush() { for (const f of EMIT) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } EMIT = []; }
/* solo los píxeles de la llama de una vela (para volver a pintarla encima del tinte de la noche) */
const VELA_FLAME_ONLY = new Set(Object.values(VELA_FLAME).flat());
function velaFlameCanvas(id, f) {
  const key = 'FL' + id + JSON.stringify(f); let c = PX_CACHE.get(key); if (c) return c; const src = elencoCanvas(id, f), g = src.grid;
  c = mk(src.width, src.height); const x = c.getContext('2d'); x.drawImage(src, 0, 0); const im = x.getImageData(0, 0, c.width, c.height);
  for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) if (!VELA_FLAME_ONLY.has(g[y][i])) im.data[(y * c.width + i) * 4 + 3] = 0;
  x.putImageData(im, 0, 0); c.foot = src.foot; PX_CACHE.set(key, c); return c;
}
/* ---------- fantasmas, aturdidos y tumbados ---------- */
/* el fantasma de un recuerdo: la silueta del personaje, pálida y translúcida, que tiembla un poco */
function fantasmaPx(id, f, x, y, z, a = .45, o = {}) { if (z - CAM.z < 15 || a < .01) return; const c = silCanvas(id, f, o.col || 'rgb(214,226,255)'), [fx, fy] = pxFoot(x + Math.sin(JT * 2 + x) * 2, y + Math.sin(JT * 1.6 + z) * 3, z), cell = pxCell(id, z, o.k);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.restore(); pxBlit(c, fx, fy, cell, { a, flip: o.flip }); const p = PJ(x, -(y + 40), z); LGF(p[0], p[1], 90 * PS(z), '200,214,255', .25 * a); }
/* estrellitas que giran sobre un aturdido (y↑ = altura de la cabeza) */
function aturdido(t, x, y, z, k = 1) { if (k < .01) return; const s = PS(z); for (let i = 0; i < 4; i++) { const a = t * 5 + i * TAU / 4, p = PJ(x + Math.cos(a) * 30, -(y + Math.sin(a) * 8), z - Math.sin(a) * 10); ctx.fillStyle = `rgba(255,236,120,${k})`; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.fillRect(-4 * s, -1.2 * s, 8 * s, 2.4 * s); ctx.fillRect(-1.2 * s, -4 * s, 2.4 * s, 8 * s); ctx.restore(); } }
/* un personaje tumbado de lado (aturdido o fingiendo): girado un cuarto de vuelta y apoyado en el suelo */
function tumbadoPx(id, f, x, y, z, o = {}) { const c = elencoCanvas(id, f), E = ELENCO[id], drop = (c.height * .45 - c.width * .5) * E.cell; velaPx(id, f, x, y - drop, z, { ...o, rot: (o.side ?? 1) * PI / 2, noMark: o.noMark }); }

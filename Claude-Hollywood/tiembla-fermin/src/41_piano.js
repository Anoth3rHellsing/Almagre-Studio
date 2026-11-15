/* =====================================================================
   EL PIANO · «Ulloa & Hijos 1887», piano de cola que despierta (objeto 3D vivo, no sprite)
   Coordenadas propias: x a lo ancho del teclado (-78…78), z desde el teclado (0) hacia la cola (245), y hacia abajo.
   En el mundo: P = {x, z, y, yaw} (yaw = 0: el teclado mira a la cámara). Estado vivo:
     lid (0–1, la tapa que se abre como mandíbula, con bisagra atrás), chomp (mordisco), eyes (0–1), angry,
     gallop (fase de las patas), tilt, sheet (0–1: la sábana que lo tapa; se retira con sheetOff), wet.
   Partes: caja lacada con su contorno de cola, patas torneadas con ruedas de latón, lira de pedales, teclado
   (las teclas son la dentadura de abajo), atril con dos ojos rojos, arpa de hierro dorada y cuerdas dentro,
   colmillos bajo el borde de la tapa.
   ===================================================================== */
const PIANO_OUT = [[-78, 0], [78, 0], [78, 50], [62, 98], [50, 140], [56, 180], [44, 216], [16, 240], [-20, 246], [-78, 242]];
const PIANO_LEGS = [[-64, 26], [64, 26], [-8, 206]];
let PNX = null;
function pianoPaint() {
  PNX = {};
  PNX.sheet = sprSheet('piano', 21);
  /* la tabla armónica con el arpa dorada y las cuerdas (vista desde arriba: u = x, v = z) */
  const T = tex(160, 250, 1.6), g = T.g; g.fillStyle = 'rgb(176,140,90)'; g.fillRect(0, 0, 160, 250);
  for (let x = 0; x < 160; x += 6) { g.fillStyle = `rgba(120,80,40,${.15 + (x % 12) * .01})`; g.fillRect(x, 0, .8, 250); }
  g.fillStyle = 'rgb(196,150,60)'; g.beginPath(); g.moveTo(6, 6); g.lineTo(154, 6); g.lineTo(150, 60); g.quadraticCurveTo(110, 120, 120, 200); g.lineTo(90, 244); g.lineTo(10, 240); g.closePath(); g.fill();
  g.globalCompositeOperation = 'destination-out'; for (const [x, y, w, h] of [[20, 30, 40, 70], [80, 40, 40, 60], [24, 120, 34, 70], [70, 120, 36, 80]]) { g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, TAU); g.fill(); } g.globalCompositeOperation = 'destination-over'; g.fillStyle = 'rgb(150,110,64)'; g.fillRect(0, 0, 160, 250); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(230,220,200,.75)'; g.lineWidth = .35; for (let k = 0; k < 88; k++) { const x = 12 + k * 1.55; g.beginPath(); g.moveTo(x, 10); g.lineTo(x * .85 + 6, 230 - k * .9); g.stroke(); }
  for (let k = 0; k < 88; k += 2) { g.fillStyle = 'rgb(120,96,60)'; g.fillRect(12 + k * 1.55, 8, 1.2, 3); }
  g.fillStyle = 'rgb(40,30,20)'; g.font = '700 7px serif'; g.fillText('ULLOA & HIJOS · 1887', 40, 26);
  PNX.board = T;
}
/* local → mundo */
function pnW(P, lx, ly, lz) { const c = Math.cos(P.yaw || 0), s = Math.sin(P.yaw || 0); return [P.x + lx * c + lz * s, (P.y || 0) + ly + (P.bob || 0), P.z - lx * s + lz * c]; }
function pnPoly(P, pts, col) { const Q = poly3(pts.map(p => pnW(P, ...p))); if (Q) { ctx.fillStyle = typeof col === 'string' ? col : cssc(col); ctx.fill(Q); } return Q; }
/* cara visible si mira hacia la cámara */
function pnFacing(P, a, b, y) { const A = pnW(P, a[0], y, a[1]), B = pnW(P, b[0], y, b[1]), nx = B[2] - A[2], nz = -(B[0] - A[0]), mx = (A[0] + B[0]) / 2, mz = (A[2] + B[2]) / 2; return nx * (CAM.x - mx) + nz * (CAM.z - mz) > 0 ? Math.max(0, (nx * (CAM.x - mx) + nz * (CAM.z - mz)) / Math.hypot(nx, nz) / Math.hypot(CAM.x - mx, CAM.z - mz)) : -1; }
function pianoLeg(P, lx, lz, swing, wet) {
  const top = -64, L = 64, a = swing, foot = [lx + Math.sin(a) * 4, 0, lz - Math.sin(a) * 26], seg = [];
  for (let k = 0; k <= 6; k++) { const u = k / 6, w = 7 - u * 3 + (k === 1 || k === 4 ? 2.4 : 0); seg.push([lerp(lx, foot[0], u), lerp(top, -6 - Math.max(0, Math.cos(a)) * 0, u), lerp(lz, foot[2], u), w]); }
  const side = n => seg.map(([x, y, z, w]) => [x + n * w, y, z]);
  pnPoly(P, side(-1).concat(side(1).reverse()), wet ? [16, 18, 26] : [26, 22, 28]);
  const hl = side(-.4), Q = poly3(hl.map(p => pnW(P, ...p))); ctx.strokeStyle = 'rgba(200,200,220,.25)'; ctx.lineWidth = Math.max(.6, 1.2 * PS(P.z)); ctx.beginPath(); hl.forEach((p, i) => { const q = PJ(...pnW(P, ...p)); i ? ctx.lineTo(...q) : ctx.moveTo(...q); }); ctx.stroke();
  const b = PJ(...pnW(P, foot[0], -3, foot[2])); ctx.fillStyle = 'rgb(186,146,66)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 5 * PS(P.z), 3 * PS(P.z), 0, 0, TAU); ctx.fill();
}
/* el piano completo (llamar dentro de un put con la z del piano) */
function drawPiano(t, P) {
  if (P.z - CAM.z < 40) return;
  const lid = clamp(P.lid ?? 0), ch = P.chomp ?? 0, open = lid * (.62 + .18 * Math.sin(ch)), rim = -100, bot = -64, gal = P.gallop ?? 0, lac = P.wet ? [20, 22, 32] : [34, 29, 38];
  /* el piano es negro sobre una casa a oscuras: un halo propio lo saca del fondo (más fuerte cuando tiene los ojos encendidos) */
  { const c = PJ(...pnW(P, 0, -80, 130)), s = PS(P.z), k = .22 + .3 * clamp(P.eyes ?? 0); noxCircle(c[0], c[1], 230 * s, k, .25); if (P.eyes) LGF(c[0], c[1], 260 * s, '255,60,50', .08 * clamp(P.eyes)); }
  /* patas (las de atrás primero) */
  const legs = PIANO_LEGS.map(([x, z], i) => ({ x, z, w: pnW(P, x, 0, z), sw: P.gallop !== undefined ? Math.sin(gal + i * 2.1) * .5 : 0 })).sort((a, b) => b.w[2] - a.w[2]);
  for (const L of legs) if (L.z > 100) pianoLeg(P, L.x, L.z, L.sw, P.wet);
  /* lira de pedales */
  pnPoly(P, [[-10, bot, 30], [10, bot, 30], [6, -10, 30], [-6, -10, 30]], [30, 26, 30]); for (const dx of [-7, 0, 7]) pnPoly(P, [[dx - 2, -10, 24], [dx + 2, -10, 24], [dx + 2, -8, 12], [dx - 2, -8, 12]], [196, 150, 70]);
  /* caja: costados visibles del contorno */
  const O = PIANO_OUT, n = O.length;
  for (let i = 0; i < n; i++) { const a = O[i], b = O[(i + 1) % n], f = pnFacing(P, a, b, rim); if (f < 0) continue;
    const k = .2 + .8 * f, col = mixc(lac, [130, 126, 156], .16 + .34 * k);
    pnPoly(P, [[a[0], rim, a[1]], [b[0], rim, b[1]], [b[0], bot, b[1]], [a[0], bot, a[1]]], col);
    /* reflejo del barniz: una línea clara bajo el borde */
    const p = PJ(...pnW(P, a[0], rim + 6, a[1])), q = PJ(...pnW(P, b[0], rim + 6, b[1])); ctx.strokeStyle = `rgba(210,210,240,${.42 * k})`; ctx.lineWidth = Math.max(.8, 2 * PS(P.z)); ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke(); }
  /* interior: arpa dorada y cuerdas (si la tapa deja verlo) */
  if (open > .02 && CAM.y < (P.y || 0) + rim + (P.bob || 0)) { const pts = O.map(([x, z]) => pnW(P, x * .94, rim + 26, z * .96 + 4)), Q = poly3(pts); if (Q) { ctx.save(); ctx.clip(Q); const c = Math.cos(P.yaw || 0), s = Math.sin(P.yaw || 0);
      const A = pnW(P, -78, rim + 26, 246), B = pnW(P, 78, rim + 26, 246), C = pnW(P, 78, rim + 26, 0), D = pnW(P, -78, rim + 26, 0); quad3T(PNX.board, A, B, C, D, { nu: 3, nv: 6 }); ctx.restore();
      const gr = poly3(pts); ctx.fillStyle = `rgba(20,0,0,${.25 + .3 * (1 - open)})`; ctx.fill(gr); } }
  /* el atril con los ojos (se ve cuando la tapa se abre) */
  if (open > .05) { const ey = rim - 30 * open, ez = 34; pnPoly(P, [[-50, rim, ez], [50, rim, ez], [50, ey, ez + 6], [-50, ey, ez + 6]], [40, 30, 30]);
    const E = clamp(P.eyes ?? 1) * open; if (E > .02) for (const sx of [-1, 1]) { const c = PJ(...pnW(P, sx * 22, rim - 16 * open, ez + 2)), s = PS(P.z); const R = 9 * s * (P.angry ? 1.1 : 1);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * 3.4); gr.addColorStop(0, `rgba(255,60,40,${.9 * E})`); gr.addColorStop(.3, `rgba(255,30,20,${.4 * E})`); gr.addColorStop(1, 'rgba(255,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(c[0] - R * 3.4, c[1] - R * 3.4, R * 6.8, R * 6.8); ctx.restore();
      ctx.fillStyle = `rgba(255,${190 + 40 * Math.sin(t * 9)},150,${E})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], R * .7, R * (P.angry ? .45 : .7), sx * (P.angry ? .4 : 0), 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(30,0,0,${E})`; ctx.beginPath(); ctx.ellipse(c[0] + sx * 1.2 * s, c[1], R * .22, R * .5, 0, 0, TAU); ctx.fill();
      noxCircle(c[0], c[1], R * 9, .5 * E, .15); LGF(c[0], c[1], R * 10, '255,40,30', .22 * E); } }
  /* la tapa: gira sobre su bisagra trasera; por debajo, los colmillos del borde */
  { const ang = open * .66, hz = 238, hy = rim - 2, rot = ([x, z]) => { const dz = z - hz; return [x, hy - Math.sin(ang) * -dz, hz + Math.cos(ang) * dz]; };
    const L = O.map(p => rot(p)), Q = poly3(L.map(([x, y, z]) => pnW(P, x, y, z))), fr = rot([0, 0]);
    const under = open > .02 && CAM.y > (P.y || 0) + fr[1] + (P.bob || 0) - 400;
    if (Q) { if (under) { const a = PJ(...pnW(P, 0, fr[1], fr[2])), b = PJ(...pnW(P, 0, hy, hz)), gr = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgb(46,16,20)'); gr.addColorStop(.25, 'rgb(96,22,30)'); gr.addColorStop(1, 'rgb(14,8,10)'); ctx.fillStyle = gr; }
      else ctx.fillStyle = cssc(mixc(lac, [140, 136, 160], .12));
      ctx.fill(Q); ctx.strokeStyle = 'rgba(210,210,240,.22)'; ctx.lineWidth = Math.max(.6, 1.2 * PS(P.z)); ctx.stroke(Q); }
    /* colmillos en el borde de la tapa (la mandíbula de arriba), delante de la tapa abierta */
    if (open > .05) { for (let k = 0; k < 13; k++) { const x = -70 + k * 11.6, hh = (k % 3 === 1 ? 30 : 17) * Math.min(1, open * 1.6); pnPoly(P, [[x - 5.5, fr[1], fr[2]], [x + 5.5, fr[1], fr[2]], [x, fr[1] + hh, fr[2] - 2]], [240, 232, 206]); }
      for (const sx of [-1, 1]) for (let k = 1; k < 5; k++) { const p = rot([sx * 77, k * 22]); pnPoly(P, [[p[0], p[1], p[2] - 6], [p[0], p[1], p[2] + 6], [p[0], p[1] + 14 * open, p[2]]], [226, 218, 192]); } }
    /* el puntal de la tapa, roto, colgando */
    if (open > .3) { const a = PJ(...pnW(P, 60, rim, 120)), b = PJ(...pnW(P, 60 + 10, rim + 30, 130)); ctx.strokeStyle = 'rgb(30,26,30)'; ctx.lineWidth = Math.max(.8, 2 * PS(P.z)); ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); } }
  /* teclado delante: las teclas son la dentadura de abajo (algunas levantadas cuando gruñe) */
  { const kz0 = -24, ky = -70, front = pnFacing(P, [78, kz0], [-78, kz0], ky) >= 0;
    pnPoly(P, [[-76, ky - 4, kz0], [76, ky - 4, kz0], [76, ky + 8, kz0], [-76, ky + 8, kz0]], P.teeth ? [120, 20, 30] : lac);   // listón (encía cuando gruñe)
    for (let k = 0; k < 40; k++) { const x0 = -74 + k * 3.7, up = P.teeth ? (hsh(k, 3) < .3 ? 2 + 3 * Math.abs(Math.sin(t * 8 + k)) : 0) : 0, c = P.wet ? [190, 200, 210] : [236, 230, 210];
      pnPoly(P, [[x0, ky - 4 - up, kz0 + 18], [x0 + 3.4, ky - 4 - up, kz0 + 18], [x0 + 3.4, ky - 4 - up, kz0], [x0, ky - 4 - up, kz0]], c);
      if (front) pnPoly(P, P.teeth ? [[x0, ky - 4 - up, kz0], [x0 + 3.4, ky - 4 - up, kz0], [x0 + 1.7, ky + 3 - up, kz0 - 1]] : [[x0, ky - 4 - up, kz0], [x0 + 3.4, ky - 4 - up, kz0], [x0 + 3.4, ky - 1, kz0], [x0, ky - 1, kz0]], shc(c, -.1)); }
    for (let k = 0; k < 40; k++) if ([0, 1, 3, 4, 5].includes(k % 7) && k < 39) { const x0 = -74 + k * 3.7 + 2.4; pnPoly(P, [[x0, ky - 7, kz0 + 18], [x0 + 2.2, ky - 7, kz0 + 18], [x0 + 2.2, ky - 7, kz0 + 6], [x0, ky - 7, kz0 + 6]], [20, 18, 22]); }
    for (const sx of [-1, 1]) pnPoly(P, [[sx * 78, ky - 10, kz0], [sx * 76, ky - 10, kz0], [sx * 76, ky + 8, kz0], [sx * 78, ky + 8, kz0]], lac); }
  for (const L of legs) if (L.z <= 100) pianoLeg(P, L.x, L.z, L.sw, P.wet);
  /* la sábana que lo tapa (al quitarla se desliza hacia un lado y cae) */
  const sh = P.sheet ?? 0; if (sh > .01) { const off = (1 - sh) * 160, c = pnW(P, off, 0, 120); bill(PNX.sheet, c[0], -(P.y || 0) * 0 + Math.max(0, (1 - sh) * 0), c[2], { a: clamp(sh * 1.4), rot: (1 - sh) * .5, px: 0, py: -40 }); }
}

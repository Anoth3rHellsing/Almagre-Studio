/* =====================================================================
   ¿TRUCO O PATO? · AYUDAS, DISFRACES Y UTILERÍA DE LA NOCHE DE ÁNIMAS
   Todo lleva el sufijo TP (los módulos se concatenan: así no pisa nada de la temporada).
   · ayudas: hablaTP (boca según los diálogos), andarTP, vecTP (un vecino con parpadeo, boca y, si es fantasma, flotando), ramTP
     (Ramiro con su gabardina beige), planoTP (lista de planos)
   · disfraces en pixel art sobre la cabeza de cada sprite (sombrero de bruja, fedora de papel, calabaza, sábana, capa de vampiro)
   · calabazas talladas con su vela (LGT), guirnaldas de calabacitas, murciélagos de papel, niebla baja
   · los puestos de la feria (mostrador, toldo a rayas, cartel y su lámpara), el Pato de Oro con su calabaza
   · las barquitas de papel con vela que bajan por el río, los farolillos que suben al cielo
   · la placa de cartón de A.L.M.A., el corazón de cartón dorado de Pipa, bandejas de buñuelos, el hornillo de Rosa, la radio, la foto
   ===================================================================== */
/* ---------- ayudas ---------- */
let T_TP = 0;
function hablaTP(who, t) { if (typeof DLG === 'undefined') return false; t = T_TP; for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; }
const andarTP = (t, per = .3) => { const st = Math.floor(t / per); return { legL: st % 2 ? 0 : 1, legR: st % 2 ? 1 : 0 }; };
const esFantTP = id => !!(FANT[id] || ELENCO[id] && ELENCO[id].ghost);
function vecTP(put_, t, id, f, x, z, o = {}) { const g = esFantTP(id), base = ELENCO[id] ? id : 'teo';
  actor(put_, base, { blink: blinkAt(t, x * .013 + z * .007), talk: hablaTP(o.who ?? id, t), ...(g ? { ph: Math.floor(t * 6) % 4 } : {}), ...f }, x, (o.y ?? 0) + (g ? 14 + Math.sin(t * 2.4 + x) * 5 : 0), z, o); }
const ramTP = (t, f = {}) => ({ spy: true, feet: true, quack: hablaTP('ramiro', t), blink: blinkAt(t, 1), ...f });
function planoTP(t, L) { let c = L[0][1]; for (const [t0, cam] of L) if (t >= t0) c = cam; return typeof c === 'function' ? c(t) : c; }
const pulsoTP = (t, a, b, fi = .3, fo = .3) => clamp(Math.min((t - a) / fi, (b - t) / fo));
/* ---------- el contorno de un sprite (para ponerle el disfraz en la cabeza) ---------- */
const SBOX_TP = new WeakMap();
function cajaTP(c) { let B = SBOX_TP.get(c); if (B) return B; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let top = c.height, l = c.width, r = 0;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 10) { if (y < top) top = y; if (x < l) l = x; if (x > r) r = x; }
  B = { top, l, r }; SBOX_TP.set(c, B); return B; }
/* dónde está la coronilla de un personaje, en pantalla: {x, y, cell, w} (w = ancho del sprite en celdas) */
function coronaTP(id, f, x, y, z, o = {}) { const c = elencoCanvas(id, f), B = cajaTP(c), cell = pxCell(id, z, o.k), [fx, fy] = pxFoot(x, y, z), cx = (c.foot ?? c.width / 2) + .5;
  const lx = (B.l + B.r + 1) / 2 - cx; return { x: fx + (o.flip ? -lx : lx) * cell, y: fy - (c.height - B.top) * cell, cell, w: B.r - B.l + 1, h: c.height - B.top }; }
/* pixel art: filas de caracteres, centradas en cx, con el borde de abajo en by (la paleta: carácter → [r,g,b]) */
function pxArtTP(rows, pal, cx, by, cell, o = {}) { const w = rows[0].length, h = rows.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(by - h * cell);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const ch = rows[j][o.flip ? w - 1 - i : i]; if (ch === '.' || !pal[ch]) continue; ctx.fillStyle = `rgb(${pal[ch].join(',')})`; ctx.fillRect(x0 + i * cell, y0 + j * cell, Math.ceil(cell), Math.ceil(cell)); }
  ctx.restore(); T0(); }
const DPAL_TP = { K: PXK, k: [52, 40, 70], P: [96, 52, 140], p: [70, 34, 104], Y: [250, 210, 80], O: [240, 128, 30], o: [196, 90, 20], G: [70, 130, 50], g: [44, 90, 30], C: [196, 160, 110], c: [150, 116, 74],
  F: [74, 64, 60], f: [40, 34, 32], W: [246, 246, 240], w: [214, 214, 222], R: [180, 30, 40], r: [120, 16, 26], B: [24, 22, 30], L: [255, 236, 150] };
const GORROS_TP = {
  bruja: ['.......KK.....', '......KkkK....', '.....KkkkK....', '.....KkkkkK...', '....KkkkkkK...', '....KPPPPPPK..', '...KkkkkkkkkK.', 'KKKkkkkkkkkkkKKK'.slice(1, 15)],
  brujaV: ['.......KK.....', '......KPPK....', '.....KPPpK....', '.....KPPPpK...', '....KPPPPpK...', '....KYYYYYYK..', '...KPPPPPPPpK.', 'KKPPPPPPPPPPpKK'.slice(0, 14)],
  fedora: ['...KKKKKK...', '..KCCCCCCK..', '..KccccccK..', 'KKCCCCCCCCKK', '.KKKKKKKKKK.'],
  calabaza: ['.....KGK.....', '....KKgKK....', '..KKOOOOOKK..', '.KOOoOOOoOOK.', 'KOOoOOOOOoOOK', 'KOoOOOOOOOoOK', '.KOOoOOOoOOK.', '..KKKKKKKKK..'],
  cuernos: ['.KK.....KK.', 'KRK.....KRK', 'KRrK...KrRK', '.KRK...KRK.'],
};
/* disfraz sobre la cabeza: kind ∈ bruja, brujaV, fedora, calabaza, cuernos · dy en celdas (positivo = más abajo) */
function gorroTP(kind, id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), rows = GORROS_TP[kind]; if (!rows) return; pxArtTP(rows, DPAL_TP, C.x + (o.dx ?? 0) * C.cell, C.y + (o.dy ?? 1) * C.cell, C.cell, { flip: o.flip }); }
/* sábana de fantasma por encima de todo el sprite (patitos, niños): tela blanca con dos agujeros */
function sabanaTP(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), w = Math.max(6, C.w + 2), h = C.h + 1, rows = [];
  for (let j = 0; j < h; j++) { let r = ''; for (let i = 0; i < w; i++) { const e = j < 3 ? Math.abs(i - (w - 1) / 2) > (w / 2) * (j + 1) / 3.2 : false; const edge = j === h - 1 && (i + Math.floor(t * 4)) % 3 === 0;
      r += e || edge ? '.' : (j === Math.floor(h * .35) && (i === Math.floor(w * .3) || i === Math.ceil(w * .66) - 1)) ? 'K' : (i === w - 1 || j === h - 2) ? 'w' : 'W'; } rows.push(r); }
  const [fx, fy] = pxFoot(x, y, z); pxArtTP(rows, DPAL_TP, C.x, fy + C.cell * .2, C.cell, { a: o.a }); }
/* capa de vampiro: dos alas de tela negra con forro rojo a los lados del cuerpo, con el cuello alto */
function capaTP(id, f, x, y, z, o = {}) { const C = coronaTP(id, f, x, y, z, o), [fx, fy] = pxFoot(x, y, z), c = C.cell, hw = C.w / 2 + 1, top = C.y + C.h * c * .32;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const s of [-1, 1]) { ctx.fillStyle = 'rgb(24,20,28)'; ctx.beginPath(); ctx.moveTo(C.x + s * (hw - 2) * c, top); ctx.lineTo(C.x + s * (hw + 1.5) * c, top - 3 * c); ctx.lineTo(C.x + s * (hw + 2) * c, fy - c); ctx.lineTo(C.x + s * (hw - .5) * c, fy - 3 * c); ctx.fill();
    ctx.fillStyle = 'rgb(170,24,36)'; ctx.beginPath(); ctx.moveTo(C.x + s * (hw - .5) * c, top + c); ctx.lineTo(C.x + s * (hw + .8) * c, top - 1.6 * c); ctx.lineTo(C.x + s * hw * c, top + 4 * c); ctx.fill(); } ctx.restore(); T0(); }
/* ---------- la calabaza tallada con su vela (x, y del suelo de la calabaza, z) ---------- */
function calabazaTP(t, x, y, z, k = 1, lit = 1, seed = 0, o = {}) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k, fl = lit * (.82 + .18 * Math.sin(t * 13 + seed * 7) * Math.sin(t * 5.3 + seed));
  const R = 16 * s, cy = p[1] - 13 * s;
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], R * 1.05, 3 * s, 0, 0, TAU); ctx.fill();
  for (const [dx, w, c] of [[-.55, .55, [196, 86, 18]], [.55, .55, [196, 86, 18]], [-.25, .6, [232, 120, 30]], [.25, .6, [232, 120, 30]], [0, .55, [246, 146, 44]]]) { ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.ellipse(p[0] + dx * R, cy, R * w, R * .82, 0, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(70,110,40)'; ctx.fillRect(p[0] - 1.6 * s, cy - R * .82 - 5 * s, 3.2 * s, 6 * s);
  const face = o.face ?? (seed % 3), eye = fl > .02 ? `rgb(255,${200 + 40 * fl | 0},${90 + 60 * fl | 0})` : 'rgb(60,24,10)';
  ctx.fillStyle = eye; ctx.beginPath(); for (const sx of [-1, 1]) { ctx.moveTo(p[0] + sx * 7 * s, cy - 7 * s); ctx.lineTo(p[0] + sx * 2.5 * s, cy - 1 * s); ctx.lineTo(p[0] + sx * 10.5 * s, cy - 1 * s); }
  ctx.fill(); ctx.beginPath(); if (face === 0) { ctx.moveTo(p[0] - 10 * s, cy + 3 * s); for (let i = 0; i <= 6; i++) ctx.lineTo(p[0] - 10 * s + i * 20 / 6 * s, cy + (i % 2 ? 6 : 3) * s); ctx.lineTo(p[0] + 7 * s, cy + 10 * s); ctx.lineTo(p[0] - 7 * s, cy + 10 * s); }
  else if (face === 1) { ctx.ellipse(p[0], cy + 6 * s, 9 * s, 4 * s, 0, 0, PI); } else { ctx.moveTo(p[0] - 9 * s, cy + 4 * s); ctx.quadraticCurveTo(p[0], cy + 13 * s, p[0] + 9 * s, cy + 4 * s); ctx.quadraticCurveTo(p[0], cy + 8 * s, p[0] - 9 * s, cy + 4 * s); }
  ctx.fill();
  if (fl > .02 && o.glow !== false) { LGT(p[0], cy, 46 * s / Math.max(1, CAM.zoom * .8), '255,150,50', .32 * fl); if (o.near) LGF(p[0], cy, 16 * s, '255,220,140', .25 * fl); } }
/* guirnalda de calabacitas de papel con bombilla, colgada entre dos puntos [x, z] a la altura y (con su comba) */
function guirnaldaTP(t, a, b, y, sag = 60, n = 12, lit = 1) { const P = []; for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u), yy = y + Math.sin(u * PI) * sag; P.push([x, yy, z]); }
  ctx.strokeStyle = 'rgba(30,24,30,.8)'; ctx.lineWidth = Math.max(.6 / U, 1); ctx.beginPath(); P.forEach(([x, yy, z], i) => { const q = PJ(x, yy, z); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke();
  for (let i = 1; i < n; i++) { const [x, yy, z] = P[i], sw = Math.sin(t * 2 + i) * 2, q = PJ(x + sw, yy + 9, z), s = PS(z), fl = lit * (.85 + .15 * Math.sin(t * 9 + i * 3));
    if (i % 2) { ctx.fillStyle = `rgb(${200 + 50 * fl | 0},${100 + 40 * fl | 0},${20 + 20 * fl | 0})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], 6 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(60,24,8)'; ctx.fillRect(q[0] - 3 * s, q[1] - 1.5 * s, 1.6 * s, 1.6 * s); ctx.fillRect(q[0] + 1.4 * s, q[1] - 1.5 * s, 1.6 * s, 1.6 * s); ctx.fillRect(q[0] - 2.4 * s, q[1] + 1.4 * s, 4.8 * s, 1 * s);
      if (lit > .05) LGT(q[0], q[1], 26 * s, '255,140,40', .35 * fl); }
    else { ctx.fillStyle = 'rgb(28,22,34)'; ctx.beginPath(); ctx.moveTo(q[0], q[1] - 2 * s); ctx.lineTo(q[0] - 8 * s, q[1] - 5 * s + Math.sin(t * 6 + i) * 2 * s); ctx.lineTo(q[0] - 5 * s, q[1] + 1 * s); ctx.lineTo(q[0], q[1] + 3 * s); ctx.lineTo(q[0] + 5 * s, q[1] + 1 * s); ctx.lineTo(q[0] + 8 * s, q[1] - 5 * s + Math.sin(t * 6 + i) * 2 * s); ctx.fill(); } } }
/* niebla baja en pantalla: bandas que se arrastran (sin filtros) */
function nieblaTP(t, k = 1, col = '150,140,190', y0 = .62) { if (k <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 7; i++) { const yy = H * (y0 + i * .055), dx = ((t * (14 + i * 5) + i * 300) % (W * 1.6)) - W * .3, g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(${col},${.11 * k})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g;
    for (const off of [0, -W * .8, W * .8]) { ctx.setTransform(W * .55, 0, 0, H * .07, dx + off, yy); ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0(); }
/* ---------- los puestos de la feria ---------- */
/* P = {x, z, w, sign, col: [r,g,b], col2, items(t, P)} · el mostrador mide 90 de alto; el toldo, a 200.
   Acabado (pasada de calidad, noviembre de 2026; la planta, la firma y las opciones no cambian): sombra de contacto, tablero de madera con
   su canto que vuela, laterales de tablas, faldón de tela con la sombra de los pliegues y el bajo que se mece, postes redondos, el toldo en perspectiva de
   verdad (de abajo se ve su envés, más oscuro) con su volante festoneado y una ristra de bombillas, el cartel colgado con sus alambres y,
   sobre el mostrador, lo que vende cada uno (de día, a medio montar: las cajas aún cerradas) */
function lineaTP(A, B, w, col) { if (A[2] - CAM.z < 20 || B[2] - CAM.z < 20) return; const p = PJ(...A), q = PJ(...B); ctx.strokeStyle = col; ctx.lineWidth = Math.max(.6 / U, w * PS((A[2] + B[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
function puestoTP(t, P, o = {}) { const { x, z } = P, w = P.w ?? 180, d = 70, top = -92, lit = o.lit ?? 1, x0 = x - w / 2, x1 = x + w / 2; if (z + d - CAM.z < 20) return;
  const col2 = P.col2 ?? [240, 232, 214], madera = [120, 84, 54], s = PS(z);
  sombraContacto(x0, x1, z, z + d, { r: 16, a: .5 });
  /* los laterales: tablas horizontales con su sombra abajo */ const lado = k => pts => { const Q = poly3(pts); if (!Q) return; ctx.fillStyle = cssc(shc(madera, k)); ctx.fill(Q); const X = k < -.22 ? x0 : x1; for (let y = top + 18; y < 0; y += 18) lineaTP([X, y, z], [X, y, z + d], .8, 'rgba(30,20,14,.45)');
    const a = PJ(X, top, z), b = PJ(X, 0, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(255,230,200,.06)'); g.addColorStop(1, 'rgba(20,14,20,.35)'); ctx.fillStyle = g; ctx.fill(Q); };
  box3({ x0, x1, y0: top, y1: 0, z0: z, z1: z + d }, { front: [120, 84, 54], top: [150, 108, 70], left: lado(-.25), right: lado(-.18) });
  /* el tablero del mostrador: vuela 5 cm, con su canto claro y las juntas de las tablas */
  box3({ x0: x0 - 5, x1: x1 + 5, y0: top - 5, y1: top, z0: z - 5, z1: z + d }, { front: [168, 122, 80], top: [176, 132, 88], bottom: [70, 48, 32], left: [130, 92, 60], right: [130, 92, 60] });
  if (CAM.y < top - 5) for (let k = 1; k < 4; k++) { const zz = z - 5 + (d + 5) * k / 4; lineaTP([x0 - 5, top - 5, zz], [x1 + 5, top - 5, zz], .7, 'rgba(70,46,28,.4)'); }
  /* el faldón de tela a rayas: el bajo que se mece y, en cada costura, la sombra del pliegue */
  { const n = 8, yA = top + 6, F = z - .6, a = PJ(x0, yA, F), b = PJ(x1, yA, F); if (F - CAM.z > 20) { for (let i = 0; i < n; i++) { const xa = lerp(x0, x1, i / n), xb = lerp(x0, x1, (i + 1) / n), yb = -3 + Math.sin(t * 1.3 + i * 1.9 + x * .01) * 1.6, c = i % 2 ? P.col : col2;
      const pa = PJ(xa, yA, F), pb = PJ(xb, yA, F), pc = PJ(xb, yb, F), pd = PJ(xa, yb, F), pm = PJ((xa + xb) / 2, yb + 2.5, F);
      ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0] + .4 / U, pb[1]); ctx.lineTo(pc[0] + .4 / U, pc[1]); ctx.quadraticCurveTo(pm[0], pm[1], pd[0], pd[1]); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = 'rgba(30,18,20,.22)'; ctx.lineWidth = Math.max(.5 / U, 2.4 * s); ctx.beginPath(); for (let i = 1; i < n; i++) { const p = PJ(lerp(x0, x1, i / n) - 1.2, yA, F), q = PJ(lerp(x0, x1, i / n) - 1.2, -4, F); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); }
    /* la sombra del tablero sobre la tela y la mugre del bajo */ const g = ctx.createLinearGradient(0, a[1], 0, PJ(x0, yA + 14, F)[1]); g.addColorStop(0, 'rgba(20,12,16,.28)'); g.addColorStop(1, 'rgba(20,12,16,0)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], PJ(x0, yA + 14, F)[1] - a[1]);
    const c0 = PJ(x0, -16, F), c1 = PJ(x1, -1, F), g2 = ctx.createLinearGradient(0, c0[1], 0, c1[1]); g2.addColorStop(0, 'rgba(60,46,40,0)'); g2.addColorStop(1, 'rgba(60,46,40,.3)'); ctx.fillStyle = g2; ctx.fillRect(c0[0], c0[1], c1[0] - c0[0], c1[1] - c0[1]); }
  /* lo que hay encima del mostrador */ mercanciaTP(t, P, x, z, top - 5, lit);
  /* los postes, redondos, y la cuerda de la que cuelga la bombilla */ for (const sx of [-1, 1]) cil3([x + sx * (w / 2 - 6), 0, z + 4], [x + sx * (w / 2 - 6), -212, z + 4], 3, [86, 60, 40], { shine: .5 });
  /* el toldo en perspectiva: del borde de delante (−210, z − 10) al de detrás (−230, z + d), a rayas; desde abajo se ve el envés, en sombra */
  const n = 7, TX0 = x0 - 10, TX1 = x1 + 10, Z0 = z - 10, Z1 = z + d, Yf = -210, Yb = -230, envés = CAM.y > Yf;
  for (let i = 0; i < n; i++) { const xa = lerp(TX0, TX1, i / n), xb = lerp(TX0, TX1, (i + 1) / n), Q = poly3([[xa, Yb, Z1], [xb, Yb, Z1], [xb, Yf, Z0], [xa, Yf, Z0]]); if (!Q) continue;
    const c = i % 2 ? col2 : P.col, A = PJ(xa, Yb, Z1), B = PJ(xa, Yf, Z0), g = ctx.createLinearGradient(0, A[1], 0, B[1]); g.addColorStop(0, cssc(shc(c, envés ? -.45 : -.12))); g.addColorStop(1, cssc(shc(c, envés ? -.22 : .06))); ctx.fillStyle = g; ctx.fill(Q); }
  if (envés && lit > .05) { const p = PJ(x, -214, z + 20); LGT(p[0], p[1], 120 * s / Math.max(1, CAM.zoom * .7), '255,200,130', .22 * lit); }
  /* el volante: festones que cuelgan del borde de delante, alternando colores */
  for (let i = 0; i < n; i++) { const xa = lerp(TX0, TX1, i / n), xb = lerp(TX0, TX1, (i + 1) / n), sw = Math.sin(t * 1.6 + i + x * .01) * 1.2, pa = PJ(xa, Yf, Z0), pb = PJ(xb, Yf, Z0), pm = PJ((xa + xb) / 2 + sw, Yf + 17, Z0), pc = PJ(xb, Yf + 10, Z0), pd = PJ(xa, Yf + 10, Z0), c = shc(i % 2 ? P.col : col2, -.12);
    ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.lineTo(pc[0], pc[1]); ctx.quadraticCurveTo(pm[0], pm[1], pd[0], pd[1]); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(20,12,16,.22)'; ctx.fillRect(pa[0], pa[1], pb[0] - pa[0], 2.4 * s); ctx.strokeStyle = cssc(shc(c, -.35)); ctx.lineWidth = Math.max(.5 / U, 1 * s); ctx.beginPath(); ctx.moveTo(pc[0], pc[1]); ctx.quadraticCurveTo(pm[0], pm[1], pd[0], pd[1]); ctx.stroke(); }
  /* la ristra de bombillas a lo largo del volante (encendidas de noche) */ for (let i = 0; i <= n; i++) { const p = PJ(lerp(TX0, TX1, i / n), Yf + 4, Z0 - 1), fl = lit * (.85 + .15 * Math.sin(t * 7 + i * 2.3 + x));
    ctx.fillStyle = fl > .05 ? cssc(mixc([200, 190, 170], [255, 236, 180], fl)) : 'rgb(170,170,160)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2.2 * s, 0, TAU); ctx.fill(); if (fl > .05) LGT(p[0], p[1], 22 * s, '255,214,150', .3 * fl); }
  /* el cartel, colgado del toldo con dos alambres */ { const p = PJ(x, -170, z - 12), tw = Math.min(w * .92, 12 + P.sign.length * 7.2) * s;
    ctx.strokeStyle = 'rgba(40,36,36,.8)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); for (const sx of [-1, 1]) { const q = PJ(x + sx * tw / s * .4, Yf + 6, Z0); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0] + sx * tw * .4, p[1] - 9 * s); ctx.stroke(); }
    ctx.fillStyle = 'rgba(20,12,14,.35)'; ctx.fillRect(p[0] - tw / 2 + 2 * s, p[1] - 7 * s, tw, 18 * s);
    ctx.fillStyle = 'rgb(250,240,214)'; ctx.fillRect(p[0] - tw / 2, p[1] - 9 * s, tw, 18 * s); ctx.fillStyle = 'rgba(160,130,90,.25)'; ctx.fillRect(p[0] - tw / 2, p[1] + 5 * s, tw, 4 * s);
    ctx.strokeStyle = cssc(P.col); ctx.lineWidth = Math.max(1, 1.6 * s); ctx.strokeRect(p[0] - tw / 2, p[1] - 9 * s, tw, 18 * s);
    ctx.fillStyle = 'rgb(50,30,24)'; ctx.font = `${Math.max(3, 11 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.sign, p[0], p[1] + .5 * s);
    ctx.fillStyle = 'rgb(90,80,70)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(p[0] + sx * tw * .4, p[1] - 6 * s, 1.1 * s, 0, TAU); ctx.fill(); } }
  /* la bombilla bajo el toldo, con su cordón */ { const p = PJ(x, -182, z + 20), q = PJ(x, -226, z + 20); ctx.strokeStyle = 'rgb(40,36,36)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1] - 3 * s); ctx.stroke();
    ctx.fillStyle = 'rgb(50,46,44)'; ctx.fillRect(p[0] - 1.6 * s, p[1] - 5 * s, 3.2 * s, 3 * s); ctx.fillStyle = lit > .05 ? 'rgb(255,230,170)' : 'rgb(90,90,84)'; ctx.beginPath(); ctx.arc(p[0], p[1], 3 * s, 0, TAU); ctx.fill();
    if (lit > .05) { LGT(p[0], p[1] + 30 * s, 110 * s / Math.max(1, CAM.zoom * .7), '255,200,130', .26 * lit); LGF(p[0], p[1], 10 * s, '255,240,200', .3 * lit); const m = PJ(x, top - 5, z + 30); LGT(m[0], m[1], 80 * s / Math.max(1, CAM.zoom * .7), '255,206,140', .2 * lit); } }
  if (P.items) P.items(t, P); }
/* lo que vende cada puesto, sobre el tablero (y es su altura): de noche, el género; de día, las cajas de cartón aún por abrir */
function mercanciaTP(t, P, x, z, y, lit) { const s = PS(z + 30), zc = z + 26, w = P.w ?? 180; if (zc - CAM.z < 30) return;
  const caja = (cx, cz, bw, bh, c = [196, 160, 112]) => { box3({ x0: cx - bw / 2, x1: cx + bw / 2, y0: y - bh, y1: y, z0: cz - 14, z1: cz + 14 }, { front: c, top: shc(c, .1), left: shc(c, -.2), right: shc(c, -.2) }); const p = PJ(cx, y - bh, cz - 14); ctx.fillStyle = 'rgba(200,170,110,.9)'; ctx.fillRect(p[0] - 3 * s, p[1], 6 * s, bh * s * .6); };
  if (lit < .05) { caja(x - w * .2, zc, 44, 26); caja(x + w * .18, zc + 6, 36, 20, [180, 146, 100]); return; }
  const id = P.id;
  if (id === 'beige') { /* las tarrinas de helado y el cucurucho de pila */ [[-50, [236, 140, 50]], [-16, [250, 236, 206]], [18, [150, 90, 50]]].forEach(([dx, c]) => { cil3([x + dx, y, zc], [x + dx, y - 14, zc], 13, [200, 200, 206], { shine: .8 }); const p = PJ(x + dx, y - 14, zc); ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.ellipse(p[0], p[1] - 1 * s, 11 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(p[0] - 3 * s, p[1] - 3 * s, 4 * s, 1.6 * s, 0, 0, TAU); ctx.fill(); });
    for (let k = 0; k < 4; k++) { const p = PJ(x + 54, y - k * 5, zc); ctx.fillStyle = k % 2 ? 'rgb(214,170,100)' : 'rgb(200,154,86)'; ctx.beginPath(); ctx.moveTo(p[0] - 5 * s, p[1] - 10 * s); ctx.lineTo(p[0] + 5 * s, p[1] - 10 * s); ctx.lineTo(p[0], p[1] + 4 * s); ctx.closePath(); ctx.fill(); } }
  else if (id === 'tempano') { /* la granizadora: dos depósitos que giran, calabaza y limón */ box3({ x0: x - 40, x1: x + 40, y0: y - 12, y1: y, z0: zc - 16, z1: zc + 16 }, { front: [220, 224, 230], top: [240, 242, 246], left: [180, 184, 190], right: [180, 184, 190] });
    [[-20, '236,140,50'], [20, '246,226,120']].forEach(([dx, c], i) => { const a = PJ(x + dx, y - 44, zc), b = PJ(x + dx, y - 12, zc), r = 15 * s; ctx.fillStyle = `rgba(${c},.75)`; ctx.fillRect(a[0] - r, a[1], r * 2, b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(a[0] - r * .7, a[1] + 2 * s, r * .3, b[1] - a[1] - 4 * s);
      const ang = t * 3 + i; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(.5 / U, 1.4 * s); ctx.beginPath(); ctx.moveTo(a[0] + Math.cos(ang) * r * .7, (a[1] + b[1]) / 2 + Math.sin(ang) * 3 * s); ctx.lineTo(a[0] - Math.cos(ang) * r * .7, (a[1] + b[1]) / 2 - Math.sin(ang) * 3 * s); ctx.stroke(); ctx.fillStyle = 'rgb(230,232,236)'; ctx.fillRect(a[0] - r, a[1] - 3 * s, r * 2, 3 * s); });
    for (let k = 0; k < 3; k++) { const p = PJ(x + 54 + k * 9, y, zc - 6); ctx.fillStyle = 'rgba(236,240,246,.85)'; ctx.fillRect(p[0] - 3 * s, p[1] - 10 * s, 6 * s, 10 * s); } }
  else if (id === 'secamanos') { /* el tambor de asar castañas sobre las brasas, con su humo, y los cucuruchos de papel de periódico */ const c = PJ(x - 10, y - 22, zc);
    if (lit > .05) LGT(c[0], c[1] + 14 * s, 60 * s, '255,130,50', .35 * lit); cil3([x - 40, y - 22, zc], [x + 20, y - 22, zc], 12, [52, 50, 54], { shine: .7 }); box3({ x0: x - 36, x1: x + 16, y0: y - 9, y1: y, z0: zc - 10, z1: zc + 10 }, { front: [60, 56, 56], top: [80, 70, 64] });
    const br = PJ(x - 10, y - 9, zc - 10.5); ctx.fillStyle = `rgba(255,${120 + 60 * Math.sin(t * 9) ** 2 | 0},40,${.8 * lit})`; ctx.fillRect(br[0] - 22 * s, br[1] + 2 * s, 44 * s, 3 * s);
    humoSube(t, x - 10, y - 34, zc, { n: 6, per: 4, h: 90, r: 22, wx: 30, a: .22, seed: 7 });
    for (let k = 0; k < 3; k++) { const p = PJ(x + 44 + k * 12, y, zc - 4); ctx.fillStyle = 'rgb(226,220,204)'; ctx.beginPath(); ctx.moveTo(p[0] - 5 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 5 * s, p[1] - 14 * s); ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(60,60,60,.4)'; ctx.fillRect(p[0] - 3 * s, p[1] - 11 * s, 6 * s, .8 * s); ctx.fillStyle = 'rgb(120,64,36)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 15 * s, 3 * s, PI, 0); ctx.fill(); } }
  else if (id === 'tarifa') { /* la caja registradora y el rollo de tiques */ box3({ x0: x - 30, x1: x + 20, y0: y - 18, y1: y, z0: zc - 16, z1: zc + 12 }, { front: [60, 62, 70], top: [90, 92, 100], left: [44, 46, 52], right: [44, 46, 52] });
    box3({ x0: x - 22, x1: x + 12, y0: y - 34, y1: y - 18, z0: zc + 2, z1: zc + 10 }, { front: [70, 72, 80], top: [96, 98, 106] }); const p = PJ(x - 5, y - 30, zc + 1.5); ctx.fillStyle = 'rgb(120,255,160)'; ctx.font = `${Math.max(3, 6 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('0,00', p[0], p[1]);
    const k = PJ(x - 5, y - 14, zc - 16.5); ctx.fillStyle = 'rgb(220,214,200)'; for (let i = 0; i < 4; i++) ctx.fillRect(k[0] - 18 * s + i * 9 * s, k[1], 6 * s, 3 * s);
    const r = PJ(x + 46, y - 8, zc); ctx.fillStyle = 'rgb(236,226,200)'; ctx.beginPath(); ctx.arc(r[0], r[1], 8 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(200,40,60)'; ctx.fillRect(r[0] - 1.5 * s, r[1], 3 * s, 14 * s); }
  else if (id === 'duplex') { /* el fajo de disfraces de papel y las caretas colgadas del toldo, que se mecen */ for (let k = 0; k < 5; k++) box3({ x0: x - 40 + k * .6, x1: x + 10 + k * .6, y0: y - 2 - k * 2, y1: y - k * 2, z0: zc - 14, z1: zc + 14 }, { front: k % 2 ? [236, 232, 250] : [214, 206, 236], top: [246, 244, 252] });
    [['calabaza', -50], ['fantasma', 0], ['murcielago', 50]].forEach(([q, dx], i) => { const sw = Math.sin(t * 1.4 + i * 2) * .12, p = PJ(x + dx, -196, z - 12), r = 9 * s; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw); ctx.strokeStyle = 'rgba(40,36,36,.8)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); ctx.moveTo(0, -10 * s); ctx.lineTo(0, 0); ctx.stroke();
      ctx.fillStyle = q === 'calabaza' ? 'rgb(236,124,40)' : q === 'fantasma' ? 'rgb(240,240,236)' : 'rgb(40,32,48)'; ctx.beginPath(); if (q === 'murcielago') { ctx.moveTo(-r * 1.4, 0); ctx.quadraticCurveTo(-r * .5, r * .4, 0, r * .9); ctx.quadraticCurveTo(r * .5, r * .4, r * 1.4, 0); ctx.quadraticCurveTo(0, r * .5, -r * 1.4, 0); } else ctx.ellipse(0, r * .8, r, r * .9, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = q === 'murcielago' ? 'rgb(250,220,120)' : 'rgb(30,24,24)'; ctx.fillRect(-r * .45, r * .55, r * .25, r * .25); ctx.fillRect(r * .2, r * .55, r * .25, r * .25); ctx.restore(); }); }
  else if (id === 'caudal') { /* la custodia de abrigos: dos abrigos doblados, los tiques numerados y el timbre */ box3({ x0: x - 50, x1: x - 6, y0: y - 10, y1: y, z0: zc - 14, z1: zc + 14 }, { front: [60, 50, 70], top: [80, 68, 92] }); box3({ x0: x - 46, x1: x - 10, y0: y - 18, y1: y - 10, z0: zc - 12, z1: zc + 12 }, { front: [110, 70, 50], top: [134, 90, 64] });
    for (let k = 0; k < 4; k++) { const p = PJ(x + 10 + k * 11, y, zc - 10); ctx.fillStyle = 'rgb(236,226,180)'; ctx.fillRect(p[0] - 4 * s, p[1] - 12 * s, 8 * s, 11 * s); ctx.fillStyle = 'rgb(40,110,70)'; ctx.font = `${Math.max(3, 5 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(k + 1), p[0], p[1] - 6 * s); }
    cil3([x + 62, y, zc], [x + 62, y - 6, zc], 6, [200, 170, 90], { shine: 1 }); const b = PJ(x + 62, y - 6, zc); ctx.fillStyle = 'rgb(220,190,110)'; ctx.beginPath(); ctx.arc(b[0], b[1], 6 * s, PI, 0); ctx.fill(); } }
/* el Pato de Oro en su pedestal, con una calabaza por sombrero (la estatua de la temporada) */
function patoDeOroTP(t, x, z, o = {}) { pedestal(t, x, z, { shine: o.shine ?? .5 }); const f = { spy: true, feet: true, chop: true }, c = elencoCanvas('estatua', f), B = cajaTP(c), top = PED.h + 12 + (c.height - B.top) * ELENCO.estatua.cell;
  if (o.pumpkin !== false) calabazaTP(t, x - 4, top - 10, z - 1, .85, o.lit ?? 1, 2, { glow: true }); }
/* ---------- el río: barquitas de papel con una vela (o una calabacita) que bajan con la corriente ---------- */
const BARCAS_TP = Array.from({ length: 14 }, (_, i) => ({ z: 1420 + hsh(i, 3) * 820, v: 26 + hsh(i, 4) * 22, x0: hsh(i, 5) * 9000, kind: i % 3, k: .8 + hsh(i, 6) * .5 }));
function barcasTP(put_, t, k = 1, x0 = -3200, x1 = 3200) { for (let i = 0; i < BARCAS_TP.length; i++) { const B = BARCAS_TP[i], span = x1 - x0, x = x0 + ((B.x0 + t * B.v) % span), z = B.z, bob = Math.sin(t * 1.6 + i) * 2;
    put_(z, () => { if (z - CAM.z < 40) return; const p = PJ(x, ORI.WL - 2 + bob, z), s = PS(z) * B.k, fl = .8 + .2 * Math.sin(t * 11 + i * 2);
      /* el talud del prado tapa el agua: si la barca queda por debajo del borde de la orilla en pantalla, no se ve (antes flotaba sobre el pasto) */ if (p[1] > PJ(x, 0, ORI.BANK ?? 1350)[1] - 2) return;
      ctx.fillStyle = 'rgba(255,190,110,.18)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 4 * s, 26 * s, 3 * s, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgb(236,230,214)'; ctx.beginPath(); ctx.moveTo(p[0] - 16 * s, p[1] - 6 * s); ctx.lineTo(p[0] + 16 * s, p[1] - 6 * s); ctx.lineTo(p[0] + 10 * s, p[1]); ctx.lineTo(p[0] - 10 * s, p[1]); ctx.fill();
      ctx.fillStyle = 'rgb(206,198,180)'; ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] - 6 * s); ctx.lineTo(p[0], p[1] - 16 * s); ctx.lineTo(p[0] + 8 * s, p[1] - 6 * s); ctx.fill();
      if (B.kind === 0) { ctx.fillStyle = 'rgb(250,244,230)'; ctx.fillRect(p[0] + 7 * s, p[1] - 14 * s, 3 * s, 8 * s); ctx.fillStyle = `rgba(255,${200 + 40 * fl | 0},120,.95)`; ctx.beginPath(); ctx.ellipse(p[0] + 8.5 * s, p[1] - 17 * s, 1.6 * s, 3 * s * fl, 0, 0, TAU); ctx.fill(); }
      else { ctx.fillStyle = 'rgb(236,124,30)'; ctx.beginPath(); ctx.ellipse(p[0] + 8 * s, p[1] - 9 * s, 4.5 * s, 3.6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,220,120,${fl})`; ctx.fillRect(p[0] + 6 * s, p[1] - 10 * s, 1.2 * s, 1.2 * s); ctx.fillRect(p[0] + 9 * s, p[1] - 10 * s, 1.2 * s, 1.2 * s); }
      LGT(p[0] + 8 * s, p[1] - 12 * s, 60 * s, '255,170,80', .45 * k * fl);
      /* el reflejo de la llama en el agua */ ctx.fillStyle = `rgba(255,200,110,${.35 * k})`; for (let j = 0; j < 4; j++) ctx.fillRect(p[0] + (6 + Math.sin(t * 3 + j) * 2) * s, p[1] + (3 + j * 3) * s, 4 * s * (1 - j * .2), 1.2 * s); }); } }
/* farolillos de papel que suben al cielo desde la plaza (desde el instante t0), en pantalla del mundo */
function farolillosCieloTP(t, t0, n = 26, k = 1) { if (t < t0) return; for (let i = 0; i < n; i++) { const a = t - t0 - hsh(i, 1) * 3; if (a < 0) continue;
    const x = (hsh(i, 2) - .5) * 3600 + Math.sin(a * .4 + i) * 60, z = 900 + hsh(i, 3) * 1400, y = -60 - a * (40 + hsh(i, 4) * 30), p = PJ(x, y, z), s = PS(z), fl = .85 + .15 * Math.sin(t * 7 + i);
    if (p[1] < -50) continue; ctx.fillStyle = `rgba(255,${150 + 40 * fl | 0},70,.95)`; ctx.beginPath(); ctx.moveTo(p[0] - 9 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 9 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 6 * s, p[1] + 8 * s); ctx.lineTo(p[0] - 6 * s, p[1] + 8 * s); ctx.fill();
    ctx.fillStyle = `rgba(255,240,190,${.8 * fl})`; ctx.fillRect(p[0] - 2 * s, p[1] + 2 * s, 4 * s, 5 * s); LGT(p[0], p[1], 50 * s, '255,170,80', .4 * k * fl); } }
/* ---------- la placa de cartón de A.L.M.A. y el corazón de cartón dorado ---------- */
function placaTP(x, y, z, k = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.12);
  ctx.fillStyle = 'rgb(176,136,88)'; ctx.beginPath(); ctx.moveTo(-6 * s, -4.5 * s); for (let i = 0; i <= 6; i++) ctx.lineTo(-6 * s + i * 2 * s, -4.5 * s + (i % 2 ? .6 : 0) * s); ctx.lineTo(6 * s, 4.5 * s); ctx.lineTo(-6 * s, 4.5 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(130,96,58)'; ctx.fillRect(-6 * s, 3.4 * s, 12 * s, 1.1 * s); ctx.fillStyle = 'rgb(240,90,150)'; ctx.fillRect(-4.6 * s, -1.4 * s, 9.2 * s, 1.3 * s); ctx.fillRect(-4.6 * s, .8 * s, 6 * s, 1 * s); ctx.restore(); }
function corazonTP(x, y, z, k = 1, t = 0) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.1);
  const g = ctx.createLinearGradient(-6 * s, -6 * s, 6 * s, 6 * s); g.addColorStop(0, 'rgb(255,234,140)'); g.addColorStop(.5, 'rgb(236,184,60)'); g.addColorStop(1, 'rgb(170,120,30)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, 5 * s); ctx.bezierCurveTo(-8 * s, -1 * s, -5 * s, -7 * s, 0, -3 * s); ctx.bezierCurveTo(5 * s, -7 * s, 8 * s, -1 * s, 0, 5 * s); ctx.fill();
  ctx.fillStyle = `rgba(255,255,240,${.5 + .5 * Math.sin(t * 3)})`; ctx.fillRect(-3.4 * s, -3.6 * s, 1.4 * s, 1.4 * s); ctx.restore(); }
/* una bandeja de buñuelos de calabaza (n en rejilla), en la mano o sobre algo */
function bandejaTP(x, y, z, k = 1, n = 12, t = 0, o = {}) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(176,176,184)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 30 * s, 7 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(130,130,140)'; ctx.fillRect(p[0] - 30 * s, p[1], 60 * s, 2 * s);
  for (let i = 0; i < n; i++) { const u = (i % 6) / 5 - .5, v = Math.floor(i / 6); ctx.fillStyle = 'rgb(214,140,50)'; ctx.beginPath(); ctx.arc(p[0] + u * 44 * s, p[1] - 3 * s - v * 4 * s, 4.4 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,250,240,.75)'; ctx.fillRect(p[0] + u * 44 * s - 2 * s, p[1] - 6 * s - v * 4 * s, 2 * s, 1.2 * s); }
  if (o.steam) for (let i = 0; i < 3; i++) { const a = (t * .6 + i / 3) % 1; ctx.strokeStyle = `rgba(255,255,255,${.25 * (1 - a)})`; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(p[0] + (i - 1) * 12 * s, p[1] - 8 * s - a * 26 * s); ctx.quadraticCurveTo(p[0] + (i - 1) * 12 * s + 5 * s, p[1] - 14 * s - a * 26 * s, p[0] + (i - 1) * 12 * s, p[1] - 20 * s - a * 26 * s); ctx.stroke(); } }
/* el hornillo de camping de Rosa con su sartén, la llama azul y el aceite (sobre un cajón: y es la altura del cajón) */
function hornilloTP(t, x, y, z, k = 1, on = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect(p[0] - 16 * s, p[1] - 10 * s, 32 * s, 10 * s); ctx.fillStyle = 'rgb(200,40,40)'; ctx.fillRect(p[0] - 16 * s, p[1] - 4 * s, 32 * s, 2 * s);
  if (on > .05) { for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(${90 + i * 10},${150 + i * 10},255,${.7 * on})`; ctx.beginPath(); ctx.ellipse(p[0] + (i - 3) * 3.2 * s, p[1] - 12 * s - Math.abs(Math.sin(t * 20 + i)) * 2 * s, 1.4 * s, 3 * s, 0, 0, TAU); ctx.fill(); } LGT(p[0], p[1] - 14 * s, 50 * s, '120,170,255', .3 * on); }
  ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 16 * s, 20 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + 18 * s, p[1] - 18 * s, 18 * s, 2.4 * s);
  ctx.fillStyle = 'rgb(220,170,70)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 17 * s, 16 * s, 3.6 * s, 0, 0, TAU); ctx.fill();
  if (on > .05) for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgb(206,128,44)'; ctx.beginPath(); ctx.arc(p[0] + (i - 2) * 6 * s, p[1] - 18 * s, 2.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,230,.8)'; ctx.fillRect(p[0] + (i - 2) * 6 * s + Math.sin(t * 30 + i) * 2 * s, p[1] - 21 * s, 1 * s, 1 * s); } }
/* la radio de Lina (transistor rosa con antena) */
function radioTP(t, x, y, z, k = 1, on = 1) { const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(232,120,160)'; ctx.fillRect(p[0] - 12 * s, p[1] - 14 * s, 24 * s, 14 * s); ctx.fillStyle = 'rgb(60,40,50)'; for (let i = 0; i < 4; i++) ctx.fillRect(p[0] - 10 * s, p[1] - 12 * s + i * 3 * s, 10 * s, 1.2 * s);
  ctx.fillStyle = on > .1 ? 'rgb(255,220,120)' : 'rgb(120,100,80)'; ctx.fillRect(p[0] + 3 * s, p[1] - 11 * s, 7 * s, 4 * s); ctx.strokeStyle = 'rgb(180,180,190)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(p[0] + 9 * s, p[1] - 14 * s); ctx.lineTo(p[0] + 18 * s, p[1] - 36 * s); ctx.stroke();
  if (on > .1) for (let i = 0; i < 3; i++) { const a = (t * 1.2 + i / 3) % 1; ctx.strokeStyle = `rgba(255,230,180,${.4 * (1 - a) * on})`; ctx.beginPath(); ctx.arc(p[0] + 18 * s, p[1] - 36 * s, (4 + a * 16) * s, -1.2, -.2); ctx.stroke(); } }
/* la foto de la fiesta (todos juntos), clavada con una chincheta */
function fotoTP(t, x, y, z, k = 1) { const p = PJ(x, y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.05);
  ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-34 * s, -26 * s, 68 * s, 58 * s); ctx.fillStyle = 'rgb(30,26,46)'; ctx.fillRect(-30 * s, -22 * s, 60 * s, 44 * s);
  ctx.fillStyle = 'rgba(255,170,70,.5)'; ctx.fillRect(-30 * s, 6 * s, 60 * s, 16 * s);
  const cols = [[236, 196, 60], [214, 180, 120], [240, 128, 30], [120, 196, 176], [170, 170, 176], [70, 120, 180], [232, 120, 160], [236, 236, 240], [196, 160, 110], [250, 200, 80]];
  cols.forEach((c, i) => { ctx.fillStyle = cssc(c); const h = 9 + (i * 7) % 6; ctx.fillRect(-27 * s + i * 5.8 * s, (18 - h) * s, 4.6 * s, h * s); });
  ctx.fillStyle = 'rgb(60,50,40)'; ctx.font = `600 ${Math.max(2, 7 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('Noche de Ánimas · todos', 0, 29 * s);
  ctx.fillStyle = 'rgb(220,50,50)'; ctx.beginPath(); ctx.arc(0, -26 * s, 2.4 * s, 0, TAU); ctx.fill(); ctx.restore(); }
/* la ficha del corcho: SINERGIA ? (con su chincheta) */
function fichaSinergiaTP(x, y, z, k = 1) { const p = PJ(x, y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(.06); ctx.fillStyle = 'rgb(236,232,220)'; ctx.fillRect(-22 * s, -14 * s, 44 * s, 28 * s);
  ctx.fillStyle = 'rgb(120,124,132)'; for (let i = 0; i < 4; i++) ctx.fillRect(-16 * s, -9 * s + i * 2.4 * s, 10 * s, 1.2 * s); ctx.fillStyle = 'rgb(60,62,70)'; ctx.font = `${Math.max(2, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA ?', 2 * s, 6 * s);
  ctx.fillStyle = 'rgb(200,40,40)'; ctx.beginPath(); ctx.arc(0, -14 * s, 2.2 * s, 0, TAU); ctx.fill(); ctx.restore(); }
/* harina en el aire (en pantalla del mundo, alrededor de un punto) */
function harinaTP(t, x, y, z, k = 1) { const s = PS(z); for (let i = 0; i < 18; i++) { const a = (t * .5 + hsh(i, 1)) % 1, p = PJ(x + (hsh(i, 2) - .5) * 80 + Math.sin(t + i) * 6, y - a * 50, z); ctx.fillStyle = `rgba(255,252,244,${.6 * (1 - a) * k})`; ctx.fillRect(p[0], p[1], 1.6 * s, 1.6 * s); } }
/* corazones que suben (en el abrazo) */
function corazonesTP(t, x, y, z, t0, k = 1) { if (t < t0) return; const s = PS(z); for (let i = 0; i < 8; i++) { const a = ((t - t0) * .35 + i / 8) % 1, p = PJ(x + (hsh(i, 1) - .5) * 70 + Math.sin(t * 2 + i) * 8, y - a * 90, z - 2);
    ctx.fillStyle = `rgba(255,${150 + i * 10},${170 + i * 5},${.8 * Math.sin(a * PI) * k})`; const r = 3 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1] + r); ctx.bezierCurveTo(p[0] - 2 * r, p[1] - .3 * r, p[0] - r, p[1] - 1.6 * r, p[0], p[1] - .7 * r); ctx.bezierCurveTo(p[0] + r, p[1] - 1.6 * r, p[0] + 2 * r, p[1] - .3 * r, p[0], p[1] + r); ctx.fill(); } }
/* signos «!» de sobresalto y «?» sobre una cabeza (en pantalla) */
function signoTP(id, f, x, y, z, ch, a = 1, col = '255,240,120', o = {}) { if (a <= .01) return; const C = coronaTP(id, f, x, y, z, o), s = C.cell; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = `rgb(${col})`; ctx.strokeStyle = 'rgb(20,16,20)'; ctx.lineWidth = s * .8;
  ctx.font = `${s * 9}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.strokeText(ch, C.x + s * 4, C.y - s * 1.5); ctx.fillText(ch, C.x + s * 4, C.y - s * 1.5); ctx.restore(); T0(); }
/* primer plano (k = 1: el personaje ocupa un tercio del alto) o plano medio (k ≈ .6), según su altura de diálogo (ALTO) */
const altoTP = id => (typeof ALTO !== 'undefined' && ALTO[id]) || { caudal: 110, clemencia: 110, junta: 140 }[id] || 70;
function cuTP(id, x, z, k = 1, o = {}) { const A = altoTP(id), y = o.y ?? 0, ps = 330 * k / A; return cEnc(x + (o.dx ?? 0), z, ps, -(A * .5 + y), o.sy ?? 70, z - (o.d ?? 320), -(A * .62 + y + (o.cy ?? 0))); }

/* ---------- revisión 2 ---------- */
/* una lágrima que baja por la mejilla (en bucle cada 2,4 s); side = -1 ojo izquierdo, 1 derecho */
function lagrimaTP(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, side = o.side ?? (o.flip ? 1 : -1), ex = C.x + side * C.w * c * (o.ex ?? .2), ey = C.y + C.h * c * (o.ey ?? .4), u = ((t * (o.vel ?? .42)) % 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(150,200,255,.95)'; const yy = ey + u * C.h * c * .3; ctx.fillRect(Math.round(ex), Math.round(yy), Math.ceil(c), Math.ceil(c * 1.6)); ctx.fillStyle = 'rgba(230,245,255,.9)'; ctx.fillRect(Math.round(ex), Math.round(yy), Math.ceil(c * .5), Math.ceil(c * .5));
  ctx.fillStyle = 'rgba(150,200,255,.5)'; ctx.fillRect(Math.round(ex), Math.round(ey), Math.ceil(c * .6), Math.max(0, yy - ey)); ctx.restore(); T0(); }
/* disfraz de momia: vendas en tiras sobre el sprite (en pixel art, con huecos para los ojos) */
function momiaTP(id, f, x, y, z, t, o = {}) { const C = coronaTP(id, f, x, y, z, o), c = C.cell, w = C.w + 1, x0 = Math.round(C.x - w * c / 2), [fx, fy] = pxFoot(x, y, z);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let r = Math.round(C.h * .62); r < C.h - 2; r += 3) { const yy = Math.round(C.y + r * c), sk = (r % 2 ? 1 : -1); ctx.fillStyle = 'rgba(236,230,212,.92)'; ctx.fillRect(x0 + (sk > 0 ? c : 0), yy, (w - 1) * c, Math.ceil(c)); ctx.fillStyle = 'rgba(190,182,160,.9)'; ctx.fillRect(x0 + (sk > 0 ? c : 0), yy + Math.ceil(c) - 1, (w - 1) * c, 1); }
  /* una venda en la frente, por encima de los ojos */ { const yy = Math.round(C.y + Math.round(C.h * .14) * c); ctx.fillStyle = 'rgba(236,230,212,.92)'; ctx.fillRect(x0 + c, yy, (w - 2) * c, Math.ceil(c)); }
  /* la venda suelta que cuelga */ const sw = Math.sin(t * 3) * c; ctx.fillStyle = 'rgba(236,230,212,.92)'; ctx.fillRect(x0 + (w - 1) * c, Math.round(C.y + C.h * c * .45), Math.ceil(c), Math.ceil(c * 3)); ctx.fillRect(x0 + (w - 1) * c + sw, Math.round(C.y + C.h * c * .45 + c * 3), Math.ceil(c), Math.ceil(c * 2)); ctx.restore(); T0(); }
/* las esposas: dos argollas y la cadena entre dos puntos del mundo (x, y altura, z) */
function esposasTP(a, b, t) { const p = PJ(a[0], -a[1], a[2]), q = PJ(b[0], -b[1], b[2]), s = PS((a[2] + b[2]) / 2), sag = 6 * s;
  ctx.strokeStyle = 'rgb(170,174,184)'; ctx.lineWidth = Math.max(1, 1.6 * s); for (const r of [p, q]) { ctx.beginPath(); ctx.ellipse(r[0], r[1], 3.4 * s, 2.4 * s, 0, 0, TAU); ctx.stroke(); }
  const n = 9; for (let i = 0; i < n; i++) { const u = (i + .5) / n, cx = lerp(p[0], q[0], u), cy = lerp(p[1], q[1], u) + Math.sin(u * PI) * sag + Math.sin(t * 3 + i) * .4 * s; ctx.beginPath(); ctx.ellipse(cx, cy, 1.6 * s, 1.1 * s, i % 2 ? 0 : PI / 2, 0, TAU); ctx.stroke(); } }
/* la plaza como en el juego: el Teatro Principal a la derecha del Ayuntamiento y Brasa y Bruma a la izquierda, con su portal y su rótulo
   (de Archivos de A.G.U.A., 12_lugares.js: portalEn y rotuloPortal) */
function portalTP(L, x, id, o = {}) { const B = L.find(B => x >= B.x && x < B.x + B.w) || L[0], S = FAC_STYLES[o.estilo || 'tenement'];
  for (const k of ['shopW', 'winsW', 'wins', 'door', 'signT', 'T', 'bays']) delete B[k];
  Object.assign(B, { style: o.estilo || 'tenement', S, GH: FAC.GH, shop: null, awn: false, escape: o.escape ?? B.escape, portal: id }); B.nf = clamp(B.nf, S.floors[0], S.floors[1]); B.h = B.GH + B.nf * S.FL + 40; return B; }
function rotuloTP(B, txt_, o = {}) { const g = B.T.g, w = B.w, h = B.h, cx = w / 2, y1 = h - 280, rw = o.ancho ?? Math.max(260, txt_.length * 22 + 60), rh = o.alto ?? 60;
  g.fillStyle = o.fondo || 'rgb(34,30,30)'; g.fillRect(cx - rw / 2, y1 - rh, rw, rh); g.strokeStyle = o.borde || 'rgb(200,164,90)'; g.lineWidth = 4; g.strokeRect(cx - rw / 2 + 4, y1 - rh + 4, rw - 8, rh - 8);
  if (o.bombillas) { g.fillStyle = 'rgb(255,226,150)'; for (let x = cx - rw / 2 + 12; x < cx + rw / 2 - 6; x += 20) { g.beginPath(); g.arc(x, y1 - rh + 9, 4, 0, TAU); g.arc(x, y1 - 9, 4, 0, TAU); g.fill(); } }
  g.fillStyle = o.letra || 'rgb(240,214,150)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${o.tam ?? 30}px "Playfair Display", Georgia, serif`; g.fillText(txt_, cx, y1 - rh / 2 + 1); }
function plazaJuegoTP() { if (!PZX.sides) return; const S = PZX.sides, rehace = (x, id, o) => { const B = S.find(B => x >= B.x && x < B.x + B.w); if (!B) return null; const i = S.indexOf(B); portalTP([B], x, id, o); S[i] = facadePaint(B); return S[i]; };
  const T_ = rehace(1900, 'teatro', { estilo: 'deco' }); if (T_) rotuloTP(T_, 'TEATRO PRINCIPAL', { bombillas: true, alto: 74, fondo: 'rgb(120,20,34)', tam: 32 });
  const B_ = rehace(-1900, 'cocina', { estilo: 'loft' }); if (B_) rotuloTP(B_, 'Brasa y Bruma', { fondo: 'rgb(28,28,32)', letra: 'rgb(226,190,120)', tam: 34 }); }
/* A.L.M.A. de noche con luz de luna (azul), no con la farola de sodio: se envuelve almaSol mientras NOCHE_AZUL_TP está encendido */
let NOCHE_AZUL_TP = 0;
{ const orig = almaSol; almaSol = function (mode) { orig(mode); if (NOCHE_AZUL_TP && mode !== 'dia') { SOL.col = [150, 176, 255]; SOL.k = 1.1; SOL.shaft = .1; SOL.amb = [40, 50, 110]; } }; }
/* la plaza sin el horizonte de la ciudad: a 90 m y con transparencia se veía como un esqueleto de cristal detrás del Ayuntamiento */
function plazaSinHorizonteTP(t, o) { const sk = typeof CAX !== 'undefined' ? CAX.skyline : null; if (sk) CAX.skyline = null; try { drawPlaza(t, o); } finally { if (sk) CAX.skyline = sk; } }

/* =====================================================================
   EL PATO DE ORO · UTILERÍA
   el pedestal con la estatua (y su tela), el escenario de la inauguración con micrófono y banderines, la moneda de chocolate,
   la hucha de combinación de Pipa, la mosca, el camión blindado de Caudal (con grúa), el tándem de Beige, el papelito del depósito,
   la postal de Santiago, el espray de oro de la Tetera, el estetoscopio y la radio de solapa.
   Todo es función de t (sin estado).
   ===================================================================== */
const ORO = { G: 'rgb(226,184,78)', g: 'rgb(166,124,44)', Y: 'rgb(255,228,140)' };
/* tres puntos de un segmento 3D en pantalla (línea gruesa) */
function epLine(a, b, w, col) { const A = PJ(...a), B = PJ(...b), s = PS((a[2] + b[2]) / 2); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, w * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }
/* ---------- el pedestal (mármol con placa dorada) y la estatua encima ---------- */
const PED = { w: 120, h: 110, d: 90 };
function pedestal(t, x, z, o = {}) {
  const { w, h, d } = PED, k = o.k ?? 1;
  box3({ x0: x - w / 2 - 10, x1: x + w / 2 + 10, y0: -18, y1: 0, z0: z - d / 2 - 10, z1: z + d / 2 + 10 }, { front: [214, 206, 196], top: [236, 230, 222], left: [190, 182, 172], right: [190, 182, 172] });
  box3({ x0: x - w / 2, x1: x + w / 2, y0: -h, y1: -18, z0: z - d / 2, z1: z + d / 2 }, { front: [232, 226, 216], top: [244, 240, 232], left: [204, 196, 186], right: [204, 196, 186] });
  box3({ x0: x - w / 2 - 8, x1: x + w / 2 + 8, y0: -h - 12, y1: -h, z0: z - d / 2 - 8, z1: z + d / 2 + 8 }, { front: [220, 212, 202], top: [246, 242, 236], left: [196, 188, 178], right: [196, 188, 178] });
  /* vetas del mármol y la placa */
  { const s = PS(z - d / 2), a = PJ(x - w / 2, -h, z - d / 2 - 1); ctx.strokeStyle = 'rgba(150,140,130,.35)'; ctx.lineWidth = Math.max(1, s); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(a[0] + (10 + i * 28) * s, a[1] + 6 * s); ctx.bezierCurveTo(a[0] + (30 + i * 28) * s, a[1] + 30 * s, a[0] + (0 + i * 28) * s, a[1] + 60 * s, a[0] + (20 + i * 26) * s, a[1] + 88 * s); ctx.stroke(); }
    const p0 = PJ(x - 46, -82, z - d / 2 - 2), p1 = PJ(x + 46, -44, z - d / 2 - 2); ctx.fillStyle = ORO.g; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]); ctx.fillStyle = ORO.G; ctx.fillRect(p0[0] + 2 * s, p0[1] + 2 * s, p1[0] - p0[0] - 4 * s, p1[1] - p0[1] - 4 * s);
    ctx.fillStyle = 'rgb(90,60,16)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${9 * s}px "Space Mono", monospace`; ctx.fillText(o.plaque ?? 'EL PATO DE ORO', (p0[0] + p1[0]) / 2, p0[1] + 12 * s); ctx.font = `600 ${8 * s}px "Caveat", cursive`; ctx.fillText(o.plaque2 ?? 'A Ramiro Lagos, con cariño · Almagre', (p0[0] + p1[0]) / 2, p0[1] + 26 * s); }
  const top = h + 12;
  if (o.statue !== false) { const sh = o.shine ?? 1;
    pxDraw('estatua', { spy: true, feet: true, chop: true, shades: o.shades ?? false }, x, top, z, { k, flip: o.flip });
    if (sh > 0) { const p = PJ(x - 18 + Math.sin(t * .7) * 16, -top - 60, z - 30), s = PS(z); LGF(p[0], p[1], 50 * s * U, '255,236,160', .25 * sh); const q = toPx(PJ(x - 22, -top - 70, z - 40)); estrellita(q[0], q[1], 7 * s * U * (.6 + .4 * Math.sin(t * 3)), sh); } }
  if (o.veil !== undefined && o.veil < 1) tela(t, x, top, z, o.veil);
  if (o.ramiro) o.ramiro(top);
}
function estrellita(x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(255,250,220)'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .25 : r, an = i * PI / 4; ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); T0(); }
/* la tela granate que tapa la estatua; u = 0 tapada … 1 ya en el suelo (sube y cae a la derecha) */
function tela(t, x, y0, z, u) {
  const s = PS(z), lift = sm(clamp(u * 2)), fall = sm(clamp(u * 2 - 1)), hh = 120, dx = fall * 160, dy = -lift * 60 + fall * (hh + y0 - 10);
  const P = (px, py) => PJ(x + px + dx * (py < -hh * .5 ? 1 : .6), -(y0 + hh) + py + dy, z - 50);
  ctx.fillStyle = 'rgb(140,26,44)'; ctx.beginPath(); const a = P(-70 + fall * 30, 0), b = P(70 - fall * 30, 0); ctx.moveTo(a[0], a[1]);
  ctx.quadraticCurveTo(P(0, -30)[0], P(0, -30)[1], b[0], b[1]); ctx.lineTo(P(84 - fall * 40, hh * (1 - fall * .8))[0], P(84, hh * (1 - fall * .8))[1]);
  for (let i = 6; i >= 0; i--) { const q = P(-84 + i * 28 + fall * 20, hh * (1 - fall * .8) + Math.sin(i * 1.7 + t * 3) * 4 * (1 - fall)); ctx.lineTo(q[0], q[1]); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(80,10,24,.7)'; ctx.lineWidth = Math.max(1, 2 * s); for (let i = 0; i < 4; i++) { const q0 = P(-50 + i * 34, 10), q1 = P(-56 + i * 36, hh * (1 - fall * .8) - 6); ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke(); }
  ctx.fillStyle = ORO.G; const c = P(0, -14); ctx.beginPath(); ctx.arc(c[0], c[1], 5 * s, 0, TAU); ctx.fill();
}
/* ---------- el escenario de la inauguración: tarima con faldón, banderines y micrófono ---------- */
function escenarioIn(t, x0, x1, z0, z1, o = {}) {
  const h = o.h ?? 60;
  if (h > 0) box3({ x0, x1, y0: -h, y1: 0, z0, z1 }, { front: [150, 40, 52], top: [176, 130, 86], left: [120, 30, 42], right: [120, 30, 42] });
  if (h > 0) { const s = PS(z0); for (let i = 0; i < 18; i++) { const a = PJ(lerp(x0, x1, i / 18), -h, z0 - 1), b = PJ(lerp(x0, x1, (i + .5) / 18), 0, z0 - 1); ctx.fillStyle = 'rgba(100,20,32,.45)'; ctx.fillRect(a[0], a[1], Math.max(1, 2 * s), b[1] - a[1]); } }
  /* los banderines de colores entre dos mástiles */
  for (const x of [x0 + 20, x1 - 20]) epLine([x, 0, z1 - 20], [x, -320, z1 - 20], 6, 'rgb(220,214,200)');
  const n = 14; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, sag = u => -300 + Math.sin(u * PI) * 50, xa = lerp(x0 + 20, x1 - 20, u0), xb = lerp(x0 + 20, x1 - 20, u1), sw = Math.sin(t * 2 + i) * 3;
    const a = PJ(xa, sag(u0), z1 - 20), b = PJ(xb, sag(u1), z1 - 20), c = PJ((xa + xb) / 2 + sw, sag((u0 + u1) / 2) + 34, z1 - 20);
    ctx.fillStyle = ['rgb(236,92,124)', 'rgb(252,214,80)', 'rgb(96,196,120)', 'rgb(96,150,236)', 'rgb(250,150,60)'][i % 5]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); ctx.fill(); }
  { const a = PJ(x0 + 20, -300, z1 - 20), b = PJ(x1 - 20, -300, z1 - 20), m = PJ((x0 + x1) / 2, -250, z1 - 20); ctx.strokeStyle = 'rgb(240,236,226)'; ctx.lineWidth = Math.max(1, PS(z1)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]); ctx.stroke(); }
}
function microfono(x, y, z, o = {}) { const s = PS(z); epLine([x, -y, z], [x, -y - 90, z], 3, 'rgb(40,40,46)'); epLine([x - 14, -y, z], [x + 14, -y, z], 4, 'rgb(40,40,46)'); const p = PJ(x - (o.tilt ?? 6), -y - 98, z - 1); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 5 * s, 8 * s, -.3, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(160,160,170)'; ctx.fillRect(p[0] - 3 * s, p[1] - 5 * s, 2 * s, 6 * s); }
/* ---------- la moneda de chocolate y la hucha de combinación de Pipa ---------- */
function monedaOro(x, y, z, o = {}) { const p = PJ(x, -y, z), s = PS(z), r = (o.r ?? 7) * s, sq = o.sq ?? 1; ctx.fillStyle = ORO.g; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * sq, r, 0, 0, TAU); ctx.fill(); ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.ellipse(p[0] - .6 * s, p[1] - .6 * s, r * .8 * sq, r * .8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = ORO.Y; ctx.fillRect(p[0] - r * .4 * sq, p[1] - r * .5, Math.max(1, r * .3 * sq), Math.max(1, r * .3)); }
function hucha(t, x, y, z, o = {}) { const s = PS(z), p = PJ(x, -y, z), k = o.k ?? 1, op = clamp(o.open ?? 0);
  ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(s * k, s * k);
  ctx.fillStyle = 'rgb(240,130,170)'; ctx.beginPath(); ctx.ellipse(0, -16, 22, 15, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(214,96,140)'; for (const lx of [-13, -5, 6, 14]) ctx.fillRect(lx - 2.5, -6, 5, 6);
  ctx.beginPath(); ctx.ellipse(20, -18, 6, 7, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(160,60,100)'; ctx.fillRect(20, -20, 1.6, 2); ctx.fillRect(22.4, -20, 1.6, 2); ctx.fillStyle = 'rgb(240,130,170)'; ctx.beginPath(); ctx.moveTo(10, -30); ctx.lineTo(16, -36); ctx.lineTo(17, -27); ctx.fill();
  ctx.fillStyle = 'rgb(30,26,32)'; ctx.fillRect(12, -24, 2, 2); ctx.fillRect(-6, -31, 10, 2);
  /* el dial de la combinación en el costado */ ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.arc(-4, -16, 6, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(90,60,16)'; ctx.lineWidth = 1.2; ctx.beginPath(); const a = o.spin ?? 0; ctx.moveTo(-4, -16); ctx.lineTo(-4 + Math.cos(a) * 5, -16 + Math.sin(a) * 5); ctx.stroke();
  if (op > 0) { ctx.fillStyle = 'rgb(60,30,40)'; ctx.beginPath(); ctx.ellipse(-18, -16, 3 + op * 3, 9 * op, 0, 0, TAU); ctx.fill(); for (let i = 0; i < 5; i++) { const u = clamp(op * 2 - i * .2); if (u <= 0) continue; ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.ellipse(-22 - u * (10 + i * 6), -12 + u * u * 12 + i * 2, 3, 3, 0, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0(); }
/* ---------- la mosca (vuela alrededor de un punto; posada si o.land) ---------- */
function mosca(t, x, y, z, o = {}) { const s = PS(z) * U, land = o.land ?? 0, ax = Math.sin(t * 5.3) * 26 + Math.sin(t * 13) * 8, ay = Math.cos(t * 4.1) * 18 + Math.sin(t * 17) * 5;
  const p = toPx(PJ(x + ax * (1 - land), -y - ay * (1 - land), z - 2)), c = Math.max(1, Math.round(1.6 * s)), wf = land > .9 ? Math.floor(t * 2) % 7 === 0 : Math.floor(t * 30) % 2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(28,28,34)'; ctx.fillRect(Math.round(p[0] - c), Math.round(p[1] - c), c * 2, c * 2); ctx.fillRect(Math.round(p[0] + c), Math.round(p[1] - c), c, c);
  ctx.fillStyle = 'rgb(200,40,40)'; ctx.fillRect(Math.round(p[0] + c), Math.round(p[1] - c), Math.max(1, c * .6), Math.max(1, c * .6));
  ctx.fillStyle = 'rgba(220,236,255,.75)'; if (wf) { ctx.fillRect(Math.round(p[0] - c * 2), Math.round(p[1] - c * 3), c * 2, c * 2); ctx.fillRect(Math.round(p[0]), Math.round(p[1] - c * 3), c * 2, c * 2); } else ctx.fillRect(Math.round(p[0] - c * 2), Math.round(p[1] - c * 2), c * 3, c);
  ctx.restore(); T0(); return p; }
/* ---------- el camión blindado de Caudal: verde botella, ruedas gordas, ventanillas con rejilla, grúa en el techo ---------- */
function camion(t, x, z, o = {}) { const L = 760, Hh = 300, s = PS(z), mov = o.mov ?? 0, bob = mov ? Math.sin(t * 22) * 2 : 0, fl = o.flip ? -1 : 1, X = dx => x + dx * fl, night = o.night ?? 0;
  /* caja de carga y cabina */
  box3({ x0: X(-L / 2) < X(L / 2 - 200) ? X(-L / 2) : X(L / 2 - 200), x1: X(-L / 2) < X(L / 2 - 200) ? X(L / 2 - 200) : X(-L / 2), y0: -Hh - 40 + bob, y1: -40 + bob, z0: z - 110, z1: z + 110 }, { front: [44, 92, 70], top: [36, 76, 58], left: [30, 64, 48], right: [30, 64, 48] });
  { const xa = X(L / 2 - 200), xb = X(L / 2); box3({ x0: Math.min(xa, xb), x1: Math.max(xa, xb), y0: -Hh * .78 - 40 + bob, y1: -40 + bob, z0: z - 106, z1: z + 106 }, { front: [52, 104, 80], top: [40, 86, 66], left: [34, 70, 54], right: [34, 70, 54] }); }
  const P = (dx, y) => PJ(X(dx), y + bob, z - 112);
  /* remaches, filetes dorados y el rótulo */
  ctx.fillStyle = 'rgba(226,184,78,.9)'; { const a = P(-L / 2 + 10, -Hh - 30), b = P(L / 2 - 210, -Hh - 26); ctx.fillRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), Math.max(1, 3 * s)); const c = P(-L / 2 + 10, -64), d = P(L / 2 - 210, -60); ctx.fillRect(Math.min(c[0], d[0]), c[1], Math.abs(d[0] - c[0]), Math.max(1, 3 * s)); }
  for (let i = 0; i < 11; i++) for (const y of [-Hh - 18, -76]) { const p = P(-L / 2 + 30 + i * 50, y); ctx.fillStyle = 'rgb(120,170,140)'; ctx.fillRect(p[0], p[1], Math.max(1, 2 * s), Math.max(1, 2 * s)); }
  { const c = P(-L / 2 + 280, -190); ctx.fillStyle = ORO.G; ctx.font = `${42 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CAUDAL & HIJOS', c[0], c[1]); ctx.font = `700 ${11 * s}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(220,214,190)'; ctx.fillText('TRANSPORTE DE VALORES · DESDE 1962', c[0], c[1] + 30 * s);
    /* el dial pintado, como su cara */ const d = P(-L / 2 + 70, -190); ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.arc(d[0], d[1], 30 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(244,236,214)'; ctx.beginPath(); ctx.arc(d[0], d[1], 22 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(40,30,30)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.lineTo(d[0], d[1] - 18 * s); ctx.stroke(); }
  /* la ventanilla de la cabina con rejilla y el conductor (un becario) */
  { const a = P(L / 2 - 180, -Hh * .7 - 30), b = P(L / 2 - 40, -150); ctx.fillStyle = night ? 'rgb(40,50,70)' : 'rgb(110,140,160)'; ctx.fillRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), b[1] - a[1]);
    if (o.driver !== false) { const c = toPx(P(L / 2 - 110, -150)); pxBlit(elencoCanvas('becario', { blink: blinkAt(t, 5), cap: true }), c[0], c[1] + 4 * s * U, Math.max(1, Math.round(1.6 * s * U)), { flip: fl < 0, crop: 11 }); }
    ctx.strokeStyle = 'rgb(30,40,36)'; ctx.lineWidth = Math.max(1, 2 * s); for (let i = 1; i < 5; i++) { const q = P(L / 2 - 180 + i * 28, 0); ctx.beginPath(); ctx.moveTo(q[0], a[1]); ctx.lineTo(q[0], b[1]); ctx.stroke(); } }
  /* faros */ { const f = P(L / 2 + 2, -96); ctx.fillStyle = o.lights ? 'rgb(255,240,190)' : 'rgb(200,196,170)'; ctx.fillRect(f[0] - (fl > 0 ? 0 : 8 * s), f[1], 8 * s, 14 * s); if (o.lights) { LGF(f[0] + 30 * s * fl, f[1] + 6 * s, 160 * s * U, '255,236,180', .5); } }
  /* ruedas */ for (const dx of [-L / 2 + 130, L / 2 - 120]) { const c = PJ(X(dx), -44, z - 114), r = 50 * s, sp = mov * t * 12 * fl; ctx.fillStyle = 'rgb(26,24,28)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,150,160)'; ctx.beginPath(); ctx.arc(c[0], c[1], r * .42, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(80,80,90)'; ctx.lineWidth = Math.max(1, 3 * s); for (let k = 0; k < 5; k++) { const an = sp + k * TAU / 5; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(an) * r * .4, c[1] + Math.sin(an) * r * .4); ctx.stroke(); } }
  /* la grúa: brazo amarillo en el techo, con su cable y su gancho; o.crane = {ang, len, load} */
  if (o.crane) { const C = o.crane, base = [X(-L / 2 + 120), -Hh - 40 + bob, z], ang = C.ang ?? -.6, arm = C.arm ?? 300, tip = [base[0] + Math.cos(ang) * arm * fl, base[1] + Math.sin(ang) * arm, z];
    box3({ x0: X(-L / 2 + 90) - 30, x1: X(-L / 2 + 90) + 30, y0: base[1] - 30, y1: base[1], z0: z - 30, z1: z + 30 }, { front: [230, 186, 40], top: [250, 214, 80] });
    epLine(base, tip, 14, 'rgb(236,190,40)'); epLine([base[0], base[1] - 6, z - 1], [tip[0], tip[1] - 6, z - 1], 3, 'rgb(150,110,20)');
    const hy = tip[1] + (C.len ?? 120); epLine(tip, [tip[0], hy, z], 2, 'rgb(60,60,60)'); const h = PJ(tip[0], hy, z); ctx.strokeStyle = 'rgb(70,70,76)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(h[0], h[1] + 6 * s, 6 * s, -PI * .1, PI * 1.1); ctx.stroke();
    if (C.load) C.load(tip[0], -hy, z); }
}
/* ---------- el tándem de Beige: dos asientos, cesta delante y los que van montados (riders: [[id, f, dy]]) ---------- */
function tandem(t, x, z, o = {}) { const s = PS(z), sp = (o.mov ?? 1) * t * 10, fl = o.flip ? -1 : 1, X = dx => x + dx * fl;
  for (const dx of [-110, 110]) { const c = PJ(X(dx), -36, z), r = 36 * s; ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.stroke(); ctx.lineWidth = Math.max(1, s); for (let k = 0; k < 6; k++) { const an = sp + k * PI / 3; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(an) * r, c[1] + Math.sin(an) * r); ctx.stroke(); } }
  const col = 'rgb(96,150,236)'; epLine([X(-110), -36, z], [X(-40), -80, z], 5, col); epLine([X(-40), -80, z], [X(60), -80, z], 5, col); epLine([X(60), -80, z], [X(110), -36, z], 5, col); epLine([X(-60), -36, z], [X(-40), -80, z], 4, col); epLine([X(40), -36, z], [X(60), -80, z], 4, col);
  epLine([X(110), -36, z], [X(96), -110, z], 4, 'rgb(180,180,190)'); epLine([X(86), -110, z], [X(106), -110, z], 4, 'rgb(40,40,46)');
  /* la cesta */ box3({ x0: Math.min(X(112), X(152)), x1: Math.max(X(112), X(152)), y0: -110, y1: -80, z0: z - 18, z1: z + 18 }, { front: [196, 150, 90], top: [150, 110, 60] });
  for (const [id, f, dx, dy, oo] of o.riders ?? []) pxDraw(id, f, X(dx), dy, z - 2, { flip: o.flip ? true : false, ...(oo || {}) });
}
/* ---------- papeles: el recibo del depósito (en el pedestal o a pantalla completa) y la postal ---------- */
function recibo3(x, y, z, o = {}) { const s = PS(z), p = PJ(x, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? -.1); ctx.fillStyle = 'rgb(248,244,228)'; ctx.fillRect(-14 * s, -9 * s, 28 * s, 18 * s); ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.arc(8 * s, 3 * s, 4 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(60,50,40,.6)'; for (let i = 0; i < 3; i++) ctx.fillRect(-11 * s, (-5 + i * 4) * s, 14 * s, Math.max(1, s)); ctx.restore(); }
function insRecibo(t, a = 1) { const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(-.04);
  const w = 560 * k, h = 300 * k; ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + 10 * k, -h / 2 + 14 * k, w, h); ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgb(180,150,80)'; ctx.lineWidth = 3 * k; ctx.strokeRect(-w / 2 + 14 * k, -h / 2 + 14 * k, w - 28 * k, h - 28 * k);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(60,50,40)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('BÓVEDA CAUDAL · RESGUARDO DE DEPÓSITO', 0, -h / 2 + 50 * k);
  ctx.font = `700 ${46 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(40,32,26)'; ctx.fillText('Nº 1', 0, -h / 2 + 106 * k);
  ctx.font = `700 ${15 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(80,66,50)'; ['Objeto: estatua «El Pato de Oro» (oro macizo)', 'Motivo: custodia', 'Devolución: no prevista'].forEach((s, i) => ctx.fillText(s, 0, -h / 2 + (152 + i * 24) * k));
  ctx.fillStyle = ORO.G; ctx.beginPath(); ctx.arc(w / 2 - 70 * k, h / 2 - 66 * k, 34 * k, 0, TAU); ctx.fill(); ctx.fillStyle = ORO.g; ctx.font = `${18 * k}px "Bebas Neue", sans-serif`; ctx.fillText('C&H', w / 2 - 70 * k, h / 2 - 66 * k);
  ctx.font = `600 ${26 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(40,60,120)'; ctx.fillText('D. Caudal', -w / 2 + 130 * k, h / 2 - 50 * k); ctx.restore(); T0(); }
function postal3(t, x, y, z, o = {}) { const s = PS(z), p = PJ(x, -y, z), w = 46 * s, h = 30 * s; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot ?? .12);
  ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(-w / 2, -h / 2, w, h); const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, 'rgb(130,180,230)'); g.addColorStop(.55, 'rgb(250,200,170)'); g.addColorStop(.56, 'rgb(150,130,120)'); g.addColorStop(1, 'rgb(120,110,100)'); ctx.fillStyle = g; ctx.fillRect(-w / 2 + 2 * s, -h / 2 + 2 * s, w - 4 * s, h - 8 * s);
  ctx.fillStyle = 'rgb(240,240,250)'; ctx.beginPath(); ctx.moveTo(-w / 2 + 2 * s, -h * .02); ctx.lineTo(-w * .2, -h * .32); ctx.lineTo(0, -h * .08); ctx.lineTo(w * .22, -h * .36); ctx.lineTo(w / 2 - 2 * s, -h * .04); ctx.fill();
  if (o.dog !== false) { const c = elencoCanvas('perro0', { sit: true }), cs = Math.max(1, Math.round(h * .32 / c.height)); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, -c.width * cs / 2 + w * .14, h / 2 - 6 * s - c.height * cs, c.width * cs, c.height * cs); }
  ctx.fillStyle = 'rgb(200,40,60)'; ctx.font = `700 ${4 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SALUDOS DESDE SANTIAGO', 0, h / 2 - 3 * s); ctx.restore(); }
function insPostal(t, a = 1) { const k = insK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate(W / 2, H / 2); ctx.rotate(.03); const w = 620 * k, h = 400 * k;
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 14 * k, w, h); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  const g = ctx.createLinearGradient(0, -h / 2, 0, h * .2); g.addColorStop(0, 'rgb(120,170,226)'); g.addColorStop(1, 'rgb(252,206,176)'); ctx.fillStyle = g; ctx.fillRect(-w / 2 + 16 * k, -h / 2 + 16 * k, w - 32 * k, h * .66);
  ctx.fillStyle = 'rgb(236,238,248)'; ctx.beginPath(); ctx.moveTo(-w / 2 + 16 * k, h * .02); for (let i = 0; i <= 8; i++) ctx.lineTo(-w / 2 + 16 * k + (w - 32 * k) * i / 8, -h * (.1 + .14 * ((i * 7) % 3) / 2)); ctx.lineTo(w / 2 - 16 * k, h * .02); ctx.fill();
  ctx.fillStyle = 'rgb(150,120,110)'; ctx.fillRect(-w / 2 + 16 * k, h * .02, w - 32 * k, h * .14);
  { const c = elencoCanvas('perro0', { sit: true, wag: Math.floor(t * 4) % 2, happy: true }), cs = Math.max(2, Math.round(h * .3 / c.height)); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, -c.width * cs / 2 + w * .12, h * .16 - c.height * cs, c.width * cs, c.height * cs); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(200,40,60)'; ctx.font = `${44 * k}px "Pacifico", cursive`; ctx.fillText('Saludos desde Santiago', 0, h * .3);
  ctx.fillStyle = 'rgb(60,60,80)'; ctx.font = `600 ${22 * k}px "Caveat", cursive`; ctx.fillText('(y de Cachupín)', w * .26, h * .41); ctx.restore(); T0(); }
/* ---------- el espray de oro de la Tetera, la nube dorada y la pintura que se va con el agua ---------- */
function esprayOro(x, y, z) { const s = PS(z); box3({ x0: x - 8, x1: x + 8, y0: -y - 46, y1: -y, z0: z - 8, z1: z + 8 }, { front: [226, 184, 78], top: [250, 220, 120], left: [180, 140, 50], right: [180, 140, 50] }); const p = PJ(x, -y - 52, z - 8); ctx.fillStyle = 'rgb(240,240,244)'; ctx.fillRect(p[0] - 3 * s, p[1] - 4 * s, 6 * s, 8 * s); const q = PJ(x, -y - 26, z - 9); ctx.fillStyle = 'rgb(90,60,16)'; ctx.font = `700 ${5 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('ORO', q[0], q[1]); }
function nubeOro(t, x, y, z, u, o = {}) { if (u <= 0 || u >= 1) return; const s = PS(z) * U, c = toPx(PJ(x, -y, z));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 26; i++) { const a = hsh(i, 1) * TAU, r = (10 + u * 70 * (.4 + hsh(i, 2))) * s * (o.k ?? 1), sz = (2 + hsh(i, 3) * 4) * s; ctx.globalAlpha = (1 - u) * .9; ctx.fillStyle = i % 3 ? 'rgb(255,214,90)' : 'rgb(255,244,180)'; ctx.fillRect(c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r * .7 - u * 20 * s, sz, sz); } ctx.restore(); T0(); }
/* ---------- el estetoscopio (de Fermín) y la radio de solapa ---------- */
function estetoscopio(x, y, z, tx, ty, o = {}) { const s = PS(z), a = PJ(x - 8, -y, z - 2), b = PJ(x + 8, -y, z - 2), c = PJ(tx, -ty, z - 3); ctx.strokeStyle = 'rgb(40,40,48)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + c[0]) / 2, c[1] + 20 * s, c[0], c[1]); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo((b[0] + c[0]) / 2, c[1] + 24 * s, c[0], c[1]); ctx.stroke(); ctx.fillStyle = 'rgb(190,190,200)'; ctx.beginPath(); ctx.arc(c[0], c[1], 4 * s, 0, TAU); ctx.fill(); }

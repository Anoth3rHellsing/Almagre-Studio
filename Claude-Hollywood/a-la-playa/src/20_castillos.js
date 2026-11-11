/* =====================================================================
   ¡A LA PLAYA! · LOS CASTILLOS DE ARENA, EL DIQUE, LA ISLA, LA OLA GRANDE Y LA CADENA DE CUBOS
   Planta (cm): los castillos se levantan en la arena que deja la marea baja, alrededor de (0, 1960).
   El dique es un anillo de montículos (centro PLC.cx, PLC.cz; radios rx, rz) que se construye desde delante
   hacia el mar por los dos lados a la vez; el último trozo, el del mar, es el hueco (GAP) que tapa Fermín.
   Todo es función de t (sin estado): u = progreso de obra 0…1.
   ===================================================================== */
const PLC = { cx: 0, cz: 1960, rx: 820, rz: 230, GAP: .075 };
const CASTILLOS = [['tarta', -540, 1900], ['mansion', -300, 2045], ['oficina', 0, 1850], ['ayto', 300, 2045], ['flan', 560, 1890]];
const ARC = { C: [214, 186, 136], T: [236, 214, 168], S: [170, 142, 100], G: [178, 174, 166], g: [140, 136, 130], W: [196, 168, 122] };
/* el grano de la arena, fijo en el mundo: puntitos claros y oscuros repartidos por una cara (Q: cuatro esquinas 3D, en el orden de poly3),
   tantos como pide su tamaño en pantalla; k más o menos denso */
function plGranoCara(Q, seed, col, k = 1) { const P0 = PJ(...Q[0]), P2 = PJ(...Q[2]), n = Math.min(80, Math.round(Math.abs((P2[0] - P0[0]) * (P2[1] - P0[1])) * U * U / 380 * k)); if (n < 3) return;
  const d = Math.max(1 / U, PS(Q[0][2]) * .9), L = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  for (const [j, c] of [[0, cssc(shc(col, -.32), .5)], [1, cssc(shc(col, .34), .55)]]) { ctx.fillStyle = c; for (let i = j; i < n; i += 2) { const u = hsh(i, seed), v = hsh(i, seed + 7), q = PJ(...L(L(Q[0], Q[1], u), L(Q[3], Q[2], u), v)); ctx.fillRect(q[0], q[1], d, d); } } }
/* un cilindro (o tronco de cono) de arena: radios r (abajo) y o.r2 (arriba), de la altura y0 a la y1 (cm, hacia arriba) */
function cil(x, z, r, y0, y1, col, o = {}) {
  if (y1 - y0 < .5) return; const s = PS(z), b = PJ(x, -y0, z), tp = PJ(x, -y1, z), rb = r * s, rt = (o.r2 ?? r) * s, sq = o.sq ?? .3;
  const g = ctx.createLinearGradient(b[0] - rb, 0, b[0] + rb, 0); g.addColorStop(0, cssc(shc(col, .18))); g.addColorStop(.45, cssc(col)); g.addColorStop(1, cssc(shc(col, -.22)));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(tp[0] - rt, tp[1]); ctx.lineTo(b[0] - rb, b[1]); ctx.ellipse(b[0], b[1], rb, rb * sq, 0, PI, 0, true); ctx.lineTo(tp[0] + rt, tp[1]); ctx.closePath(); ctx.fill();
  /* el pie mojado (oscuro), las marcas del cubo (aros) y el grano */
  const wf = ctx.createLinearGradient(0, b[1] - Math.min(14 * s, (b[1] - tp[1]) * .4), 0, b[1]); wf.addColorStop(0, cssc(shc(col, -.3), 0)); wf.addColorStop(1, cssc(shc(col, -.3), .55)); ctx.fillStyle = wf; ctx.beginPath(); ctx.moveTo(b[0] - rb, b[1] - Math.min(14 * s, (b[1] - tp[1]) * .4)); ctx.lineTo(b[0] - rb, b[1]); ctx.ellipse(b[0], b[1], rb, rb * sq, 0, PI, 0, true); ctx.lineTo(b[0] + rb, b[1] - Math.min(14 * s, (b[1] - tp[1]) * .4)); ctx.closePath(); ctx.fill();
  const hh = b[1] - tp[1]; if (hh > 10 * s && rb > 3 / U) { ctx.strokeStyle = cssc(shc(col, -.28), .4); ctx.lineWidth = Math.max(1 / U, .8 * s); ctx.beginPath(); for (const f of hh > 40 * s ? [.3, .62] : [.5]) { const y = lerp(tp[1], b[1], f), r = lerp(rt, rb, f); ctx.moveTo(b[0] + r, y); ctx.ellipse(tp[0] + (b[0] - tp[0]) * f, y, r, r * sq, 0, 0, PI); } ctx.stroke();
    const n = Math.min(60, Math.round(rb * hh * U * U / 200)), d = Math.max(1 / U, .9 * s); for (const [j, c] of [[0, cssc(shc(col, -.32), .5)], [1, cssc(shc(col, .34), .55)]]) { ctx.fillStyle = c; for (let i = j; i < n; i += 2) { const v = hsh(i, x * .37 + y0), r = lerp(rt, rb, v); ctx.fillRect(lerp(tp[0], b[0], v) + (hsh(i, z * .11 + 3) * 2 - 1) * r * .9, lerp(tp[1], b[1], v), d, d); } } }
  ctx.fillStyle = cssc(o.top ?? shc(col, .14)); ctx.beginPath(); ctx.ellipse(tp[0], tp[1], rt, rt * sq, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = cssc(shc(col, .32), .6); ctx.lineWidth = Math.max(1 / U, .8 * s); ctx.beginPath(); ctx.ellipse(tp[0], tp[1], rt, rt * sq, 0, PI * 1.05, PI * 1.6); ctx.stroke();
  if (o.crenel) { ctx.fillStyle = cssc(shc(col, .06)); const n = 5, w = rt * .26; for (let k = 0; k < n; k++) { const ax = (k / (n - 1) - .5) * 2 * rt * .8; ctx.fillRect(tp[0] + ax - w / 2, tp[1] - w * 1.1 + Math.abs(ax) / rt * rt * sq * .3, w, w * 1.3); } }
}
/* caja de arena con su luz (para el cuerpo de los castillos) */
function cajaArena(x0, x1, y0, y1, z0, z1, col) { box3({ x0, x1, y0: -y1, y1: -y0, z0, z1 }, { front: col, top: shc(col, .14), left: shc(col, .08), right: shc(col, -.2) });
  /* arena prensada: el grano en la cara de delante y en la de un lado, el canto de arriba más claro (el sol) y el pie mojado */
  const seed = x0 * .13 + z0 * .07; plGranoCara([[x0, -y1, z0], [x1, -y1, z0], [x1, -y0, z0], [x0, -y0, z0]], seed, col);
  if (CAM.x > x1) plGranoCara([[x1, -y1, z0], [x1, -y1, z1], [x1, -y0, z1], [x1, -y0, z0]], seed + 3, shc(col, -.2), .7); else if (CAM.x < x0) plGranoCara([[x0, -y1, z1], [x0, -y1, z0], [x0, -y0, z0], [x0, -y0, z1]], seed + 3, shc(col, .08), .7);
  const a = PJ(x0, -y1, z0), b = PJ(x1, -y1, z0), s = PS(z0); ctx.fillStyle = cssc(shc(col, .3), .7); ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1 / U, s));
  if (y0 < 1) { const c = PJ(x0, -y0, z0), d = PJ(x1, -y0, z0), h = Math.min(10, (y1 - y0) * .3) * s, g = ctx.createLinearGradient(0, c[1] - h, 0, c[1]); g.addColorStop(0, cssc(shc(col, -.3), 0)); g.addColorStop(1, cssc(shc(col, -.3), .5)); ctx.fillStyle = g; ctx.fillRect(c[0], c[1] - h, d[0] - c[0], h); } }
/* concha de adorno (en el mundo) */
function concha(x, y, z, col = [250, 200, 210]) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.ellipse(p[0], p[1], 4 * s, 3.2 * s, 0, PI, 0); ctx.fill(); ctx.strokeStyle = cssc(shc(col, -.25)); ctx.lineWidth = Math.max(.6, .6 * s); for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + k * 2.6 * s, p[1] - 2.8 * s); ctx.stroke(); } }
/* un castillo según su tipo; u = obra 0…1 (las partes salen por orden y suben al aparecer) */
function castillo(t, kind, x, z, u, o = {}) {
  if (u <= 0) return; const up = (a, b) => sm(clamp((u - a) / (b - a))), C = o.col || ARC.C;
  /* la base húmeda que se aplana alrededor */
  { const P = poly3(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU; return [x + Math.cos(a) * 90, -.4, z + Math.sin(a) * 60]; })); if (P) { ctx.fillStyle = cssc(ARC.W, .55 * up(0, .1)); ctx.fill(P); } }
  /* la sombra de contacto: el castillo nace de la arena */
  sombraContacto(x - 62, x + 62, z - 36, z + 36, { round: true, r: 22, a: .32 * up(0, .3), y: -.5 });
  /* el foso que dejó la pala alrededor, con su borde de arena removida */
  if (u > .2) { const k = up(.2, .5), P = poly3(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU; return [x + Math.cos(a) * 80, -.45, z + Math.sin(a) * 52]; })); if (P) { ctx.strokeStyle = cssc(shc(ARC.S, -.15), .35 * k); ctx.lineWidth = Math.max(1, 3 * PS(z)); ctx.stroke(P); } }
  if (kind === 'tarta') {
    const h1 = 30 * up(0, .3), h2 = 25 * up(.35, .6), h3 = 22 * up(.65, .85); cil(x, z, 62, 0, h1, C); if (h2 > 0) cil(x, z, 46, h1, h1 + h2, C); if (h3 > 0) cil(x, z, 30, h1 + h2, h1 + h2 + h3, C);
    if (u > .9) { for (let k = 0; k < 7; k++) { const a = k / 7 * PI; concha(x + Math.cos(a) * 26, h1 + h2 + h3 + 1, z - Math.sin(a) * 8, [236, 90, 110]); } for (let k = 0; k < 9; k++) { const a = k / 9 * PI; concha(x + Math.cos(a) * 58, h1 + 1, z - Math.sin(a) * 16, k % 2 ? [250, 240, 230] : [236, 90, 110]); } }
  } else if (kind === 'mansion') {
    const hb = 58 * up(0, .35); if (hb > 0) cajaArena(x - 52, x + 52, 0, hb, z - 30, z + 30, C);
    if (u > .35) { const r = up(.35, .6), P = poly3([[x - 56, -hb, z - 31], [x + 56, -hb, z - 31], [x, -hb - 40 * r, z - 31]]); if (P) { ctx.fillStyle = cssc(shc(C, -.08)); ctx.fill(P); } const R = poly3([[x + 56, -hb, z - 31], [x + 56, -hb, z + 31], [x, -hb - 40 * r, z + 31], [x, -hb - 40 * r, z - 31]]); if (R && CAM.x > x) { ctx.fillStyle = cssc(shc(C, -.2)); ctx.fill(R); } }
    if (u > .55) { const h = 100 * up(.55, .8); cil(x - 52, z - 8, 15, 0, h, C, { crenel: false }); if (u > .8) { const tp = PJ(x - 52, -h, z - 8), s = PS(z); ctx.fillStyle = cssc(shc(C, -.12)); ctx.beginPath(); ctx.moveTo(tp[0] - 18 * s, tp[1]); ctx.lineTo(tp[0], tp[1] - 34 * s * up(.8, .95)); ctx.lineTo(tp[0] + 18 * s, tp[1]); ctx.fill(); } }
    if (u > .7) { for (const [dx, dy] of [[-26, 34], [26, 34], [-26, 12], [26, 12]]) { const p = PJ(x + dx, -dy, z - 31), s = PS(z); ctx.fillStyle = 'rgb(70,56,48)'; ctx.fillRect(p[0] - 6 * s, p[1] - 9 * s, 12 * s, 14 * s); }
      const d = PJ(x, 0, z - 31), s = PS(z); ctx.fillStyle = 'rgb(70,56,48)'; ctx.beginPath(); ctx.moveTo(d[0] - 8 * s, d[1]); ctx.lineTo(d[0] - 8 * s, d[1] - 14 * s); ctx.arc(d[0], d[1] - 14 * s, 8 * s, PI, 0); ctx.lineTo(d[0] + 8 * s, d[1]); ctx.fill(); }
    /* el fantasmita de verdad que se asoma por una ventana */
    if (o.ghost > 0) { const p = PJ(x + 26, -34, z - 32), s = PS(z), a = o.ghost; ctx.save(); ctx.beginPath(); ctx.rect(p[0] - 6 * s, p[1] - 9 * s, 12 * s, 14 * s); ctx.clip(); ctx.fillStyle = `rgba(240,244,255,${.85 * a})`; ctx.beginPath(); ctx.arc(p[0], p[1] - 2 * s + (1 - a) * 12 * s, 5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(30,24,28,${a})`; ctx.fillRect(p[0] - 2.5 * s, p[1] - 3 * s + (1 - a) * 12 * s, 1.4 * s, 1.6 * s); ctx.fillRect(p[0] + 1.1 * s, p[1] - 3 * s + (1 - a) * 12 * s, 1.4 * s, 1.6 * s); ctx.restore(); }
  } else if (kind === 'ayto') {
    const hb = 50 * up(0, .35); if (hb > 0) cajaArena(x - 56, x + 56, 0, hb, z - 32, z + 32, C);
    const ht = 46 * up(.35, .65); if (ht > 0) cajaArena(x - 20, x + 20, hb, hb + ht, z - 18, z + 18, C);
    if (u > .6) { const p = PJ(x, -hb - ht * .6, z - 19), s = PS(z); ctx.fillStyle = 'rgb(250,246,236)'; ctx.beginPath(); ctx.arc(p[0], p[1], 8 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(.8, s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] - 6 * s); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 4 * s, p[1]); ctx.stroke();
      for (let k = -2; k <= 2; k++) { const q = PJ(x + k * 20, -hb * .45, z - 33); ctx.fillStyle = 'rgb(90,74,60)'; ctx.fillRect(q[0] - 4 * s, q[1] - 8 * s, 8 * s, 14 * s); } }
    /* el sombrero de copa de Próspero, encima de la torre */
    if (u > .8) { const y0 = hb + ht, r = up(.8, .95); cil(x, z, 26, y0, y0 + 3, [40, 36, 40], { sq: .32 }); cil(x, z, 15, y0 + 3, y0 + 3 + 30 * r, [40, 36, 40], { sq: .32, top: [60, 56, 62] }); if (r > .3) cil(x, z, 15.4, y0 + 6, y0 + 11, [200, 50, 60], { sq: .32, top: [40, 36, 40] }); }
  } else if (kind === 'flan') {
    const h = 40 * up(0, .6); cil(x, z, 44, 0, h, C, { r2: 30, top: [190, 140, 80] }); if (u > .7) { const p = PJ(x, -h - 1, z); concha(x, h + 1, z, [250, 240, 230]); }
  } else if (kind === 'oficina') {
    const G = o.gris === false ? C : ARC.G, hb = 62 * up(0, .3); if (hb > 0) cajaArena(x - 58, x + 58, 0, hb, z - 36, z + 36, G);
    if (u > .25) { const s = PS(z); ctx.strokeStyle = cssc(shc(G, -.3)); ctx.lineWidth = Math.max(.7, .8 * s); for (let r = 1; r <= 4; r++) for (let c = -3; c <= 3; c++) { const p = PJ(x + c * 15, -hb * r / 5, z - 37); ctx.strokeRect(p[0] - 4 * s, p[1] - 5 * s, 8 * s, 7 * s); } }
    /* las torres de los niños (con conchas) y la torre torcida de Beige */
    if (o.towers > 0) { const r = o.towers; for (const [dx, dz, h, a] of [[-58, -36, 100, 0], [58, -36, 92, .25], [-58, 36, 86, .5], [58, 36, 96, .7]]) { const k = sm(clamp((r - a) * 3)); if (k > 0) { cil(x + dx, z + dz, 15, 0, h * k, C, { crenel: k > .9 }); if (k > .9) for (let q = 0; q < 3; q++) concha(x + dx + (q - 1) * 7, h * (.35 + q * .18), z + dz - 15, q % 2 ? [236, 90, 110] : [250, 240, 230]); } } }
    if (o.crooked > 0) { const k = sm(o.crooked), base = PJ(x + 6, -hb, z), s = PS(z), hh = 52 * k * s; ctx.save(); ctx.translate(base[0], base[1]); ctx.rotate(.32 * k); const g = ctx.createLinearGradient(-11 * s, 0, 11 * s, 0); g.addColorStop(0, cssc(shc(C, .18))); g.addColorStop(1, cssc(shc(C, -.22))); ctx.fillStyle = g; ctx.fillRect(-11 * s, -hh, 22 * s, hh); ctx.fillStyle = cssc(shc(C, .14)); ctx.beginPath(); ctx.ellipse(0, -hh, 11 * s, 3.4 * s, 0, 0, TAU); ctx.fill();
      if (k > .9) { ctx.fillStyle = 'rgb(236,90,110)'; ctx.beginPath(); ctx.moveTo(0, -hh - 2 * s); ctx.lineTo(0, -hh - 22 * s); ctx.lineTo(14 * s, -hh - 17 * s); ctx.lineTo(0, -hh - 12 * s); ctx.fill(); ctx.strokeStyle = 'rgb(60,50,40)'; ctx.lineWidth = Math.max(.6, .6 * s); ctx.beginPath(); ctx.moveTo(0, -hh); ctx.lineTo(0, -hh - 22 * s); ctx.stroke(); } ctx.restore(); }
  }
}
/* todos los castillos a la vez (U = obra de cada uno por tipo; o pasa opciones por tipo) */
function castillos(put_, t, U, o = {}) { for (const [k, x, z] of CASTILLOS) { const u = typeof U === 'number' ? U : (U[k] ?? 1); if (u > 0) put_(z, () => castillo(t, k, x, z, u, o[k] || {})); } }
/* ---------- el dique ---------- */
const diqueP = a => [PLC.cx + Math.cos(a) * PLC.rx, PLC.cz + Math.sin(a) * PLC.rz];
const enHueco = a => Math.abs(((a - PI / 2) % TAU + TAU + PI) % TAU - PI) < PLC.GAP;
/* orden de obra de cada trozo: 0 delante (hacia la cámara) … 1 al fondo, junto al mar */
const diqueOrden = a => Math.abs(((a - PI * 1.5) % TAU + TAU + PI) % TAU - PI) / PI;
function monticulo(x, z, w, h, col) { if (h < .5) return; const p = PJ(x, 0, z), s = PS(z); ctx.fillStyle = cssc(shc(col, -.25), .5); ctx.beginPath(); ctx.ellipse(p[0], p[1], w * s * 1.05, w * s * .26, 0, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(0, p[1] - h * s, 0, p[1]); g.addColorStop(0, cssc(shc(col, .28))); g.addColorStop(1, cssc(shc(col, -.3))); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p[0], p[1], w * s, h * s, 0, PI, 0); ctx.fill(); ctx.strokeStyle = cssc(shc(col, -.45), .7); ctx.lineWidth = Math.max(1, 1.4 * s); ctx.stroke();
  /* palmadas de las manos (brillos curvos), el grano y el pie mojado */
  if (w * s * U > 14) { const sd = x * .07 + z * .03; ctx.strokeStyle = cssc(shc(col, .4), .45); ctx.lineWidth = Math.max(1 / U, 1.2 * s); ctx.beginPath(); for (let i = 0; i < 3; i++) { const cx = p[0] + (hsh(i, sd) - .5) * w * s * 1.1, cy = p[1] - h * s * (.45 + hsh(i, sd + 1) * .35), r = (8 + hsh(i, sd + 2) * 8) * s; ctx.moveTo(cx - r, cy); ctx.quadraticCurveTo(cx, cy - r * .5, cx + r, cy); } ctx.stroke();
    const n = Math.min(40, Math.round(w * h * s * s * U * U / 260)), d = Math.max(1 / U, .9 * s); for (const [j, c] of [[0, cssc(shc(col, -.35), .5)], [1, cssc(shc(col, .36), .55)]]) { ctx.fillStyle = c; for (let i = j; i < n; i += 2) { const a = hsh(i, sd + 4) * PI, rr = Math.sqrt(hsh(i, sd + 5)) * .92; ctx.fillRect(p[0] + Math.cos(a) * w * s * rr, p[1] - Math.sin(a) * h * s * rr, d, d); } }
    ctx.fillStyle = cssc(shc(col, -.35), .35); ctx.beginPath(); ctx.ellipse(p[0], p[1], w * s, Math.min(h, 8) * s, 0, PI, 0); ctx.fill(); } }
/* build 0…1; o.bags: trozos hechos con la arena de los cajones (más claros); o.wet: mojado tras la ola */
function dique(put_, t, build, o = {}) {
  if (build <= 0) return; const N = 56;
  for (let i = 0; i < N; i++) { const a = (i + .5) / N * TAU; if (enHueco(a)) continue; const ord = diqueOrden(a), k = sm(clamp((build - ord) * 8)); if (k <= 0) continue;
    const [x, z] = diqueP(a), bag = o.bags && hsh(i, 5) < .35 && ord < o.bags, col = mixc(bag ? [238, 220, 176] : ARC.C, ARC.S, (o.wet ?? 0) * .5);
    put_(z, () => monticulo(x, z, 62, 36 * k, col)); }
}
/* la isla: la arena dentro del dique, por encima del agua que vuelve */
function isla(put_, a = 1) { if (a <= 0) return; put_(PLC.cz + PLC.rz + 80, () => { const P = poly3(Array.from({ length: 36 }, (_, i) => { const an = i / 36 * TAU; return [PLC.cx + Math.cos(an) * PLC.rx * .99, -.3, PLC.cz + Math.sin(an) * PLC.rz * .99]; })); if (P) { ctx.fillStyle = cssc([224, 202, 158], a); ctx.fill(P); } }); }
/* ---------- la ola grande: zf = z del frente en el centro, H = altura de la cresta ---------- */
function olaFrente(x, zf, o = {}) { let z = zf + Math.sin(x * .004 + 1) * 24; if (o.dique && Math.abs(x - PLC.cx) < PLC.rx * .98) { const zb = PLC.cz + PLC.rz * Math.sqrt(1 - ((x - PLC.cx) / PLC.rx) ** 2); z = Math.max(z, zb + (Math.abs(x - PLC.cx) < 70 ? -26 : 34)); } return z; }
function olaGrande(put_, t, zf, H, o = {}) {
  if (zf > 6000) return; const X0 = CAM.x - 3200, X1 = CAM.x + 3200, step = 80;
  put_(zf + 40, () => {
    const front = [], crest = []; for (let x = X0; x <= X1; x += step) { const z = olaFrente(x, zf, o), h = H * (.8 + .2 * Math.sin(x * .006 + t * 3)); front.push([x, 0, z]); crest.push([x, -h, z + 40]); }
    const body = poly3(front.concat([[X1, 0, zf + 900], [X0, 0, zf + 900]])); if (body) { ctx.fillStyle = 'rgb(70,160,190)'; ctx.fill(body); }
    const face = poly3(front.concat(crest.slice().reverse())); if (face) { const g = ctx.createLinearGradient(0, PJ(0, -H, zf)[1], 0, PJ(0, 0, zf)[1]); g.addColorStop(0, 'rgb(150,220,226)'); g.addColorStop(1, 'rgb(60,150,184)'); ctx.fillStyle = g; ctx.fill(face); }
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = Math.max(2, 9 * PS(zf)); ctx.lineCap = 'round'; ctx.beginPath(); crest.forEach((q, i) => { const p = PJ(q[0], q[1] + Math.sin(q[0] * .03 + t * 8) * 4, q[2]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1, 4 * PS(zf)); ctx.beginPath(); front.forEach((q, i) => { const p = PJ(q[0], -2, q[2]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    for (let i = 0; i < 70; i++) { const q = crest[(i * 7) % crest.length], p = PJ(q[0] + (hsh(i, 1) - .5) * 60, q[1] - hsh(i, 2) * 30 - Math.abs(Math.sin(t * 5 + i)) * 20, q[2]), s = PS(q[2]); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(p[0], p[1], (2 + hsh(i, 3) * 4) * s, 0, TAU); ctx.fill(); }
  });
}
/* el golpe contra el dique: espuma que sube y cae (age en s desde el golpe) */
function rocion(t, age, o = {}) { if (age < 0 || age > 2.4) return; const n = o.n ?? 90;
  for (let i = 0; i < n; i++) { const a = (i + .5) / n * PI, an = PI - a, [x, z] = diqueP(an), vy = 260 + hsh(i, 1) * 260, vx = (hsh(i, 2) - .5) * 120, y = vy * age - 380 * age * age; if (y < 0) continue;
    const p = PJ(x + vx * age, -y, z - 20 * age), s = PS(z); ctx.fillStyle = `rgba(255,255,255,${.9 * (1 - age / 2.4)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (4 + hsh(i, 3) * 6) * s, 0, TAU); ctx.fill(); } }
/* ---------- la cadena de cubos: de la arena seca al dique, en fila (orden alfabético) ---------- */
const CADENA = ['bruno', 'clemencia', 'evaristo', 'lina', 'pipa', 'pituca', 'prospero', 'rosaura', 'teo', 'tito', 'valeria'];
const CAD = { a: [-980, 1300], b: [-260, 1700] };
const cadPos = i => { const u = i / (CADENA.length - 1); return [lerp(CAD.a[0], CAD.b[0], u), lerp(CAD.a[1], CAD.b[1], u)]; };
/* quién de la cadena es un fantasma (flota) */
const FANT = { evaristo: 1, pituca: 1, rosaura: 1 };
function cadenaCubos(put_, t, t0, k = 1, o = {}) {
  if (k <= 0) return; const nb = 7, sp = .5;
  for (let j = 0; j < nb; j++) { const u = (((t - t0) * sp * .1) + j / nb) % 1, f = u * (CADENA.length - 1), i = Math.floor(f), w = f - i, A = cadPos(i), B = cadPos(Math.min(CADENA.length - 1, i + 1)), x = lerp(A[0], B[0], w), z = lerp(A[1], B[1], w), y = 46 + Math.sin(w * PI) * 16;
    put_(z - 6, () => cubo(x, y, z - 6, ['rgb(240,90,90)', 'rgb(90,160,240)', 'rgb(250,200,60)', 'rgb(110,200,120)'][j % 4], { full: true })); }
}

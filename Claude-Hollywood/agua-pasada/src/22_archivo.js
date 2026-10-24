/* =====================================================================
   AGUA PASADA · EL ARCHIVO DE A.G.U.A. (de noche) Y LA SALA DE INTERROGATORIOS
   EL ARCHIVO · un pasillo largo entre estanterías altísimas de expedientes. Arriba, a la derecha, una ventana alta con lamas
   por la que entra la luna en rayas sobre el suelo y las estanterías de la izquierda. Lina alumbra con la linterna.
   Planta (cm): pasillo x −230…230 entre dos estanterías (caras en x ±230) de z 250 a 2300, de 400 de alto; techo y −560;
     la ventana alta en la pared derecha x 430 (z 900…1500, y −540…−420); al fondo, el armario CASOS CERRADOS (z 2300).
   drawArchivo(t, o): o.items(put, t), o.fx(t), o.moon (0…1), o.lamp (bombilla del fondo 0…1)
   LA SALA DE INTERROGATORIOS · cuarto pequeño de hormigón con una mesa, dos sillas, una lámpara colgada encima y el espejo
   (cristal de una cara) en la pared izquierda; la rejilla de vapor abajo a la derecha (por donde los saca la Tetera).
   drawInterrogatorio(t, o): o.grate (0…1 abierta), o.steam, o.items, o.fx, o.swing (balanceo de la lámpara)
   ===================================================================== */
const AV = { X0: -430, X1: 430, AX: 230, ZF: 150, ZB: 2420, Y0: -560, SH: 400, WIN: { x: 430, z0: 900, z1: 1500, y0: -540, y1: -420 } };
const AVX = {};
function archivoSol() { SOL.win = { ...AV.WIN }; SOL.dir = [-1, .62, .28]; SOL.d = null; SOL.n = 7; SOL.open = .45; SOL.gapTop = 0; SOL.col = [170, 196, 255]; SOL.k = .9; SOL.amb = [30, 34, 70]; SOL.ambA = .5; SOL.shaft = .09; }
/* la cara de una estantería: baldas con cajas y carpetas de colores, etiquetas, huecos */
function paintEstante(len, seed) { const T = tex(len, AV.SH, 1.2), g = T.g, r = mulberry32(seed); g.fillStyle = 'rgb(30,26,24)'; g.fillRect(0, 0, len, AV.SH);
  for (let y = 0; y < AV.SH; y += 50) { g.fillStyle = 'rgb(96,72,48)'; g.fillRect(0, y + 44, len, 6); g.fillStyle = 'rgba(255,230,190,.15)'; g.fillRect(0, y + 44, len, 1);
    let x = 0; while (x < len) { const kind = r(); if (kind < .08) { x += 20 + r() * 40; continue; }
      if (kind < .55) { const w = 24 + r() * 14, h = 30 + r() * 10, c = pick3(r, [[150, 120, 80], [170, 140, 96], [126, 100, 70], [180, 156, 110]]); g.fillStyle = cssc(c); g.fillRect(x, y + 44 - h, w, h); g.fillStyle = 'rgb(236,228,206)'; g.fillRect(x + w * .25, y + 44 - h * .7, w * .5, 7); g.fillStyle = 'rgba(60,50,40,.7)'; g.fillRect(x + w * .3, y + 44 - h * .7 + 3, w * .4, 1); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x + w - 2, y + 44 - h, 2, h); x += w + 1; }
      else { const n = 3 + Math.floor(r() * 8); for (let k = 0; k < n; k++) { const w = 3 + r() * 3, h = 32 + r() * 8; g.fillStyle = cssc(pick3(r, [[60, 100, 150], [150, 60, 50], [70, 120, 80], [200, 170, 80], [120, 110, 100]])); g.fillRect(x, y + 44 - h, w, h); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + w * .3, y + 44 - h + 4, w * .4, 6); x += w + .5; } x += 2; } } }
  for (let x = 0; x < len; x += 160) { g.fillStyle = 'rgb(70,52,36)'; g.fillRect(x, 0, 6, AV.SH); g.fillStyle = 'rgb(236,226,200)'; g.fillRect(x + 12, 6, 30, 9); g.fillStyle = 'rgb(60,50,40)'; g.font = '700 6px "Space Mono", monospace'; g.fillText(String.fromCharCode(65 + (x / 160) % 26) + '-' + (1951 + x / 160 | 0), x + 14, 13); }
  return T; }
function archivoPaint() { AVX.shL = paintEstante(AV.ZB - AV.ZF, 901); AVX.shR = paintEstante(AV.ZB - AV.ZF, 902); AVX.floor = matConcrete(AV.X1 - AV.X0, AV.ZB - AV.ZF, { seed: 903, c: [120, 120, 124] }); AVX.wall = matPlaster(AV.ZB - AV.ZF, -AV.Y0, { seed: 904, c: [130, 130, 140], cracks: 5 }); AVX.back = matPlaster(AV.X1 - AV.X0, -AV.Y0, { seed: 905, c: [120, 120, 130], cracks: 3 });
  AVX.ceil = matSteel(AV.X1 - AV.X0, AV.ZB - AV.ZF, { seed: 906, c: [50, 52, 60] }); for (const T of [AVX.shL, AVX.shR, AVX.floor, AVX.wall, AVX.back]) texShade(T, [30, 34, 70], .45); texShade(AVX.ceil, [20, 20, 40], .6);
  /* sala de interrogatorios */ AVX.iw = matConcrete(700, 320, { seed: 911, c: [120, 124, 120], slab: 80 }); AVX.if = matConcrete(700, 600, { seed: 912, c: [90, 92, 90], slab: 100 }); texShade(AVX.iw, [40, 50, 60], .4); texShade(AVX.if, [40, 50, 60], .5); }
function archivoArmario(t, op = 0) { const z = AV.ZB - 60; box3({ x0: -120, x1: 120, y0: -220, y1: 0, z0: z - 40, z1: z + 40 }, { front: [90, 96, 92], top: [120, 126, 120], left: [70, 74, 70], right: [70, 74, 70] }); const s = PS(z);
  for (let k = 0; k < 4; k++) { const dz = k === 2 ? op * 50 : 0, p = PJ(0, -190 + k * 50, z - 41 - dz); if (dz > 0) box3({ x0: -110, x1: 110, y0: -210 + k * 50, y1: -170 + k * 50, z0: z - 41 - dz, z1: z - 40 }, { front: [100, 106, 100], top: [60, 66, 62], left: [80, 84, 80], right: [80, 84, 80] }); ctx.fillStyle = 'rgb(200,200,196)'; ctx.fillRect(p[0] - 14 * s, p[1] + 10 * s, 28 * s, 3 * s); ctx.fillStyle = 'rgb(240,234,214)'; ctx.fillRect(p[0] - 18 * s, p[1] - 2 * s, 36 * s, 8 * s); }
  const lb = PJ(0, -232, z - 41); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(lb[0] - 50 * s, lb[1] - 8 * s, 100 * s, 16 * s); ctx.fillStyle = 'rgb(160,30,30)'; ctx.font = `700 ${Math.max(2, 8 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CASOS CERRADOS', lb[0], lb[1]); }
function drawArchivo(t, o = {}) { archivoSol(); SOL.k = .9 * (o.moon ?? 1); lightsBegin(); T0();
  hplane(AVX.ceil, AV.X0, AV.X1, AV.ZF, AV.ZB, AV.Y0); hplane(AVX.floor, AV.X0, AV.X1, AV.ZF, AV.ZB, 0); solOn({ id: 'floor', t: 'h', y: 0, x0: -AV.AX, x1: AV.AX, z0: AV.ZF, z1: AV.ZB });
  vplane(AVX.back, [AV.X0, AV.ZB], [AV.X1, AV.ZB], AV.Y0, 0);
  /* las estanterías (caras hacia el pasillo) y la pared alta por encima, con la ventana */
  vplane(AVX.shL, [-AV.AX, AV.ZF], [-AV.AX, AV.ZB], -AV.SH, 0, { n: 180 }); solOn({ id: 'shL', t: 'vx', x: -AV.AX, z0: AV.ZF, z1: AV.ZB, y0: -AV.SH, y1: 0 });
  vplane(AVX.shR, [AV.AX, AV.ZB], [AV.AX, AV.ZF], -AV.SH, 0, { n: 180 });
  vplane(AVX.wall, [-AV.AX, AV.ZF], [-AV.AX, AV.ZB], AV.Y0, -AV.SH, { n: 120 }); solOn({ id: 'wl', t: 'vx', x: -AV.AX, z0: AV.ZF, z1: AV.ZB, y0: AV.Y0, y1: -AV.SH });
  const W_ = AV.WIN, wl = (z0, z1, y0, y1) => vplane(AVX.wall, [AV.AX, z1], [AV.AX, z0], y0, y1, { u0: (AV.ZB - z1) / (AV.ZB - AV.ZF), u1: (AV.ZB - z0) / (AV.ZB - AV.ZF), n: Math.max(8, Math.round((z1 - z0) / 20)) });
  wl(AV.ZF, W_.z0, AV.Y0, -AV.SH); wl(W_.z1, AV.ZB, AV.Y0, -AV.SH); wl(W_.z0, W_.z1, AV.Y0, W_.y0); wl(W_.z0, W_.z1, W_.y1, -AV.SH);
  { const P = poly3([[AV.AX + 4, W_.y0, W_.z0], [AV.AX + 4, W_.y0, W_.z1], [AV.AX + 4, W_.y1, W_.z1], [AV.AX + 4, W_.y1, W_.z0]]); if (P) { ctx.fillStyle = 'rgb(120,150,210)'; ctx.fill(P); } const n = SOL.n, Pk = (W_.y1 - W_.y0) / n; for (let k = 0; k < n; k++) { const y = W_.y0 + k * Pk, Q = poly3([[AV.AX + 2, y, W_.z0], [AV.AX + 2, y, W_.z1], [AV.AX + 2, y + Pk * (1 - SOL.open), W_.z1], [AV.AX + 2, y + Pk * (1 - SOL.open), W_.z0]]); if (Q) { ctx.fillStyle = 'rgb(40,44,60)'; ctx.fill(Q); } }
    const c = PJ(AV.AX, (W_.y0 + W_.y1) / 2, (W_.z0 + W_.z1) / 2); LGT(c[0], c[1], 300 * PS(W_.z0), '170,196,255', .35 * (o.moon ?? 1)); }
  /* volumen: montantes cada 160 y cantos de balda que sobresalen hacia el pasillo (cajas de verdad, no pintadas) */
  for (const sx of [-1, 1]) { for (let z = AV.ZF + 160; z < AV.ZB; z += 160) put(z - 4, () => box3({ x0: sx < 0 ? -AV.AX : AV.AX - 18, x1: sx < 0 ? -AV.AX + 18 : AV.AX, y0: -AV.SH - 6, y1: 0, z0: z - 4, z1: z + 4 }, { front: [86, 62, 40], left: [60, 44, 30], right: [60, 44, 30] }));
    for (let y = -AV.SH + 44; y < 0; y += 50) put(AV.ZF + 1, () => box3({ x0: sx < 0 ? -AV.AX : AV.AX - 14, x1: sx < 0 ? -AV.AX + 14 : AV.AX, y0: y, y1: y + 6, z0: AV.ZF, z1: AV.ZB }, { top: [120, 92, 62], bottom: [50, 36, 24], left: [104, 78, 52], right: [104, 78, 52] })); }
  /* el riel de la escalera móvil, arriba en la estantería de la izquierda */ put(AV.ZF + 3, () => { const a = PJ(-AV.AX + 24, -AV.SH + 20, Math.max(AV.ZF + 20, CAM.z + 30)), b = PJ(-AV.AX + 24, -AV.SH + 20, AV.ZB); ctx.strokeStyle = 'rgb(150,120,70)'; ctx.lineWidth = Math.max(1, 3 * PS(600)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
  put(AV.ZB - 20, () => archivoArmario(t, o.drawer ?? 0));
  /* papeles por el suelo y una escalera de mano */
  put(1700, () => { for (let i = 0; i < 8; i++) { const x = (hsh(i, 1) - .5) * 300, z = 1500 + hsh(i, 2) * 700, P = poly3([[x - 12, -.5, z - 8], [x + 12, -.5, z - 6], [x + 10, -.5, z + 8], [x - 13, -.5, z + 6]]); if (P) { ctx.fillStyle = 'rgba(220,214,196,.8)'; ctx.fill(P); } } });
  put(1100, () => { const a = PJ(-200, -330, 1150), b = PJ(-150, 0, 1050), c = PJ(-230, -330, 1150), d = PJ(-180, 0, 1050), s = PS(1100); ctx.strokeStyle = 'rgb(90,64,40)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); for (let k = 1; k < 9; k++) { const u = k / 9; ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); ctx.lineTo(lerp(c[0], d[0], u), lerp(c[1], d[1], u)); ctx.stroke(); } });
  /* la bombilla del fondo (casi apagada, parpadea) */
  { const p = PJ(0, -420, AV.ZB - 100), on = (o.lamp ?? .3) * (hsh(Math.floor(t * 7), 5) < .85 ? 1 : .3); ctx.fillStyle = `rgba(255,220,150,${.3 + on})`; ctx.beginPath(); ctx.arc(p[0], p[1], 3 * PS(AV.ZB), 0, TAU); ctx.fill(); LGT(p[0], p[1] + 40 * PS(AV.ZB), 300 * PS(AV.ZB), '255,210,140', .3 * on); }
  if (o.items) o.items(put, t);
  dustPut(dustAmbient(t, { x0: -AV.AX, x1: AV.AX, y0: AV.Y0, y1: -10, z0: 300, z1: 2200 }, 260, 9), { bands: [[0, 900], [900, 1600], [1600, 2600]], dim: .02, col: [190, 210, 255] });
  flush(); solShafts(AV.ZB, .1);
  if (o.fx) o.fx(t);
  tint('70,80,140', .35); lightsComp(0); }
/* ---------- la sala de interrogatorios ---------- */
const IR = { X0: -350, X1: 350, ZF: 150, ZB: 750, Y0: -320, LAMP: { x: 0, z: 470, y: -200 }, GRATE: { x: 260, z: 749 } };
function drawInterrogatorio(t, o = {}) { lightsBegin(); T0(); const sw = Math.sin(t * 1.3) * (o.swing ?? .05);
  hplane(AVX.if, IR.X0, IR.X1, IR.ZF, IR.ZB, 0); hplane(AVX.if, IR.X0, IR.X1, IR.ZF, IR.ZB, IR.Y0);
  vplane(AVX.iw, [IR.X0, IR.ZB], [IR.X1, IR.ZB], IR.Y0, 0); vplane(AVX.iw, [IR.X1, IR.ZB], [IR.X1, IR.ZF], IR.Y0, 0); vplane(AVX.iw, [IR.X0, IR.ZF], [IR.X0, IR.ZB], IR.Y0, 0);
  /* el espejo de una cara en la pared izquierda */ { const P = poly3([[IR.X0 + 1, -250, 300], [IR.X0 + 1, -250, 640], [IR.X0 + 1, -90, 640], [IR.X0 + 1, -90, 300]]); if (P) { ctx.fillStyle = 'rgb(40,46,54)'; ctx.fill(P); ctx.strokeStyle = 'rgb(20,22,26)'; ctx.lineWidth = Math.max(1, 4 * PS(400)); ctx.stroke(P); const a = PJ(IR.X0 + 2, -240, 340), b = PJ(IR.X0 + 2, -100, 420); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = Math.max(2, 12 * PS(380)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  /* la rejilla de vapor (se abre) */ { const g = IR.GRATE, op = o.grate ?? 0, s = PS(g.z), a = PJ(g.x - 50, -110, g.z), b = PJ(g.x + 50, -10, g.z); ctx.fillStyle = 'rgb(16,16,18)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); if (op < 1) { ctx.save(); ctx.translate(a[0], b[1]); ctx.scale(1, 1 - op); ctx.fillStyle = 'rgb(110,112,116)'; ctx.fillRect(0, -(b[1] - a[1]), b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(40,40,44)'; for (let k = 1; k < 8; k++) ctx.fillRect(0, -(b[1] - a[1]) * k / 8, b[0] - a[0], 2.4 * s); ctx.restore(); }
    if (o.steam) steamCols(t, { x: g.x, y: -40, z: g.z - 10 }, { n: 5, h: 160, w: 3, a: .35 * o.steam }); }
  put(470, () => { box3({ x0: -120, x1: 120, y0: -76, y1: -70, z0: 420, z1: 520 }, { front: [80, 82, 86], top: [110, 112, 116] }); for (const x of [-114, 110]) box3({ x0: x, x1: x + 4, y0: -70, y1: 0, z0: 424, z1: 428 }, { front: [50, 52, 56] }); const p = PJ(-30, -76, 470), s = PS(470); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(p[0] - 14 * s, p[1] - 2 * s, 28 * s, 2 * s); });
  put(560, () => almaSilla(0, 580)); put(370, () => almaSilla(-60, 360));
  if (o.items) o.items(put, t);
  flush();
  /* la lámpara de interrogatorio que se balancea: cono de luz y sombra que se mueve */
  { const L = IR.LAMP, top = PJ(L.x, IR.Y0, L.z), ex = L.x + Math.sin(sw) * 120, e = PJ(ex, L.y, L.z), s = PS(L.z); ctx.strokeStyle = 'rgb(20,20,22)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.moveTo(e[0] - 6 * s, e[1]); ctx.lineTo(e[0] + 6 * s, e[1]); ctx.lineTo(e[0] + 20 * s, e[1] + 16 * s); ctx.lineTo(e[0] - 20 * s, e[1] + 16 * s); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const f = PJ(ex, 0, L.z), gr = ctx.createLinearGradient(0, e[1], 0, f[1]); gr.addColorStop(0, 'rgba(255,240,200,.35)'); gr.addColorStop(1, 'rgba(255,240,200,.04)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(e[0] - 18 * s, e[1] + 16 * s); ctx.lineTo(e[0] + 18 * s, e[1] + 16 * s); ctx.lineTo(f[0] + 140 * s, f[1]); ctx.lineTo(f[0] - 140 * s, f[1]); ctx.closePath(); ctx.fill(); ctx.restore();
    LGT(e[0], e[1] + 20 * s, 120 * s, '255,236,190', .5); LGT(f[0], f[1], 240 * s, '255,236,190', .3); }
  if (o.fx) o.fx(t);
  tint('60,70,90', .4); lightsComp(0); }

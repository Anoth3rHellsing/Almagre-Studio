/* =====================================================================
   AGUA PASADA v2 · EL CALABOZO DE A.L.M.A. (sala propia)
   Una sala de ladrillo (x −520…520, z 150…960, 380 de alto) con dos celdas al fondo tras sus barrotes (z 600): la A (x −500…−20)
   y la B (x 20…500). Dentro de cada una: catre con manta, banco de madera, lavabo con espejito; en la pared del fondo, una
   ventana alta con rejas por la que entra la luz en rayas (de día, sol; de noche, la farola). En el pasillo: la lámpara de
   campana colgada con su cono, la mesa del guardia con el llavero en un clavo, una silla, el cartel CALABOZO estarcido en
   la pared izquierda y el desagüe en el suelo.
   drawCalabozo(t, { mode: 'dia'|'noche', items, fx, door (0…1 la puerta de la celda A abierta) })
   ===================================================================== */
const CB = { X0: -520, X1: 520, ZF: 150, ZB: 960, Y0: -380, BARS: 600, A: [-500, -20], B: [20, 500], WIN: { x0: -320, x1: -160, y0: -330, y1: -250 } };
const CBX = {};
function calabozoPaint() { CBX.back = matBrick(CB.X1 - CB.X0, -CB.Y0, { seed: 771, soot: 14, wash: .2 }); CBX.side = matBrick(CB.ZB - CB.ZF, -CB.Y0, { seed: 772, soot: 10, wash: .25 }); CBX.side2 = matBrick(CB.ZB - CB.ZF, -CB.Y0, { seed: 775, soot: 12, wash: .22 });
  { const g = CBX.side.g; g.save(); g.globalAlpha = .75; g.fillStyle = 'rgb(226,220,200)'; g.font = '700 60px "Space Mono", monospace'; g.fillText('CALABOZO', 140, 150); g.font = '700 22px "Space Mono", monospace'; g.fillText('PROHIBIDO PASAR LLAVES', 150, 186); g.restore(); }
  CBX.floor = matConcrete(CB.X1 - CB.X0, CB.ZB - CB.ZF, { seed: 773, c: [110, 108, 104], slab: 120 }); CBX.ceil = matPlaster(CB.X1 - CB.X0, CB.ZB - CB.ZF, { seed: 774, c: [120, 116, 110] });
  for (const T of [CBX.back, CBX.side, CBX.side2, CBX.floor, CBX.ceil]) texShade(T, [50, 44, 60], .35); }
function cbSol(mode) { SOL.win = { x: -CB.ZB, z0: 0, z1: 0, y0: 0, y1: 0 }; }
/* una celda: el catre, la manta, el banco, el lavabo y el espejito; la ventana alta del fondo con barrotes */
function cbCelda(t, x0, x1, dia) { const zb = CB.ZB - 2, cx = (x0 + x1) / 2;
  box3({ x0: x0 + 20, x1: x0 + 220, y0: -60, y1: -46, z0: zb - 130, z1: zb - 10 }, { top: [96, 90, 80], front: [70, 64, 58], right: [60, 56, 50] });
  box3({ x0: x0 + 24, x1: x0 + 216, y0: -74, y1: -60, z0: zb - 126, z1: zb - 14 }, { top: [70, 96, 130], front: [56, 78, 108], right: [50, 70, 96] });
  for (const lx of [x0 + 26, x0 + 210]) box3({ x0: lx, x1: lx + 8, y0: -46, y1: 0, z0: zb - 128, z1: zb - 120 }, { front: [40, 40, 44] });
  box3({ x0: x1 - 200, x1: x1 - 30, y0: -48, y1: -38, z0: CB.BARS + 40, z1: CB.BARS + 90 }, { top: [130, 96, 60], front: [100, 72, 46] });
  for (const lx of [x1 - 196, x1 - 42]) box3({ x0: lx, x1: lx + 8, y0: -38, y1: 0, z0: CB.BARS + 60, z1: CB.BARS + 68 }, { front: [80, 58, 36] });
  box3({ x0: x1 - 110, x1: x1 - 40, y0: -100, y1: -80, z0: zb - 60, z1: zb }, { top: [210, 210, 206], front: [180, 180, 176] });
  { const a = PJ(x1 - 100, -190, zb - 1), b = PJ(x1 - 50, -130, zb - 1); ctx.fillStyle = 'rgb(140,150,160)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(60,60,64)'; ctx.lineWidth = 2; ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  /* la ventana alta con barrotes y su luz */ const wx0 = cx - 80, wx1 = cx + 80, P = poly3([[wx0, -330, zb - 1], [wx1, -330, zb - 1], [wx1, -250, zb - 1], [wx0, -250, zb - 1]]); if (P) { ctx.fillStyle = dia ? 'rgb(255,236,190)' : 'rgb(70,90,140)'; ctx.fill(P); }
  for (let x = wx0 + 20; x < wx1; x += 22) { const a = PJ(x, -330, zb - 2), b = PJ(x, -250, zb - 2); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 4 * PS(zb)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  /* el rayo de luz que cae en diagonal hasta el suelo de la celda, con sus barras de sombra */
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const A = PJ(wx0, -330, zb), B = PJ(wx1, -330, zb), C = PJ(wx1 + 40, 0, zb - 300), D = PJ(wx0 + 40, 0, zb - 300), g = ctx.createLinearGradient(0, A[1], 0, C[1]); g.addColorStop(0, dia ? 'rgba(255,226,170,.28)' : 'rgba(150,170,230,.16)'); g.addColorStop(1, dia ? 'rgba(255,226,170,.08)' : 'rgba(150,170,230,.04)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(D[0], D[1]); ctx.closePath(); ctx.fill();
  const F = poly3([[wx0 + 40, -.5, zb - 300], [wx1 + 40, -.5, zb - 300], [wx1 + 20, -.5, zb - 160], [wx0 + 20, -.5, zb - 160]]); if (F) { ctx.fillStyle = dia ? 'rgba(255,220,160,.35)' : 'rgba(150,170,230,.18)'; ctx.fill(F); } ctx.restore();
  for (let x = wx0 + 20; x < wx1; x += 22) { const P2 = poly3([[x + 30, -.4, zb - 300], [x + 36, -.4, zb - 300], [x + 26, -.4, zb - 160], [x + 20, -.4, zb - 160]]); if (P2) { ctx.fillStyle = 'rgba(20,20,30,.35)'; ctx.fill(P2); } }
  const L = PJ(cx, -290, zb - 10); LGT(L[0], L[1], 380 * PS(zb), dia ? '255,226,170' : '150,170,230', dia ? .45 : .25); }
/* los barrotes de una celda (op: la puerta abierta 0…1, gira hacia el pasillo) */
function cbBarrotes(t, x0, x1, op = 0) { const z = CB.BARS, door0 = x0 + 140, door1 = door0 + 160;
  const bar = (x, zz) => { const a = PJ(x, CB.Y0 + 4, zz), b = PJ(x, 0, zz), s = PS(zz); ctx.strokeStyle = 'rgb(40,42,48)'; ctx.lineWidth = Math.max(1, 7 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(200,210,230,.25)'; ctx.lineWidth = Math.max(.5, 2 * s); ctx.beginPath(); ctx.moveTo(a[0] - 2 * s, a[1]); ctx.lineTo(b[0] - 2 * s, b[1]); ctx.stroke(); };
  for (let x = x0; x <= x1; x += 26) { if (x > door0 && x < door1) continue; bar(x, z); }
  for (const y of [CB.Y0 + 40, -150, -20]) { const a = PJ(x0, y, z), b = PJ(x1, y, z); ctx.strokeStyle = 'rgb(46,48,54)'; ctx.lineWidth = Math.max(1, 8 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const ang = op * 1.3; for (let k = 0; k <= 6; k++) { const r = k * 160 / 6, x = door0 + Math.cos(ang) * r, zz = z - Math.sin(ang) * r; bar(x, zz); }
  const lk = PJ(door0 + Math.cos(ang) * 150, -140, z - Math.sin(ang) * 150), s = PS(z); ctx.fillStyle = 'rgb(70,70,76)'; ctx.fillRect(lk[0] - 10 * s, lk[1] - 14 * s, 20 * s, 28 * s); }
function drawCalabozo(t, o = {}) { const dia = (o.mode ?? 'dia') === 'dia'; SOL.on = 0; lightsBegin(); T0();
  hplane(CBX.ceil, CB.X0, CB.X1, CB.ZF, CB.ZB, CB.Y0); hplane(CBX.floor, CB.X0, CB.X1, CB.ZF, CB.ZB, 0);
  vplane(CBX.back, [CB.X0, CB.ZB], [CB.X1, CB.ZB], CB.Y0, 0); vplane(CBX.side, [CB.X0, CB.ZF], [CB.X0, CB.ZB], CB.Y0, 0, { n: 60 }); vplane(CBX.side2, [CB.X1, CB.ZB], [CB.X1, CB.ZF], CB.Y0, 0, { n: 60 });
  /* el muro bajo entre las dos celdas */ box3({ x0: -20, x1: 20, y0: CB.Y0, y1: 0, z0: CB.BARS, z1: CB.ZB }, { left: [80, 60, 50], right: [80, 60, 50], front: [90, 70, 58] });
  put(CB.ZB - 50, () => { cbCelda(t, CB.A[0], CB.A[1], dia); cbCelda(t, CB.B[0], CB.B[1], dia); });
  put(CB.BARS - 1, () => { cbBarrotes(t, CB.A[0], CB.A[1], o.door ?? 0); cbBarrotes(t, CB.B[0], CB.B[1], 0); });
  /* el pasillo: el desagüe, la mesa del guardia con el llavero, la silla y el cubo */
  put(380, () => { const P = poly3([[-30, -.4, 360], [30, -.4, 360], [30, -.4, 400], [-30, -.4, 400]]); if (P) { ctx.fillStyle = 'rgb(40,40,44)'; ctx.fill(P); for (let k = -24; k <= 24; k += 8) { const a = PJ(k, -.5, 362), b = PJ(k, -.5, 398); ctx.strokeStyle = 'rgb(80,80,86)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } });
  put(300, () => { box3({ x0: 300, x1: 500, y0: -78, y1: -70, z0: 220, z1: 340 }, { top: [130, 96, 60], front: [100, 72, 46], left: [90, 64, 40] }); for (const lx of [304, 488]) box3({ x0: lx, x1: lx + 8, y0: -70, y1: 0, z0: 224, z1: 232 }, { front: [80, 58, 36] });
    const k = PJ(400, -84, 280), s = PS(280); ctx.fillStyle = 'rgb(220,214,196)'; ctx.fillRect(k[0] - 30 * s, k[1] - 4 * s, 40 * s, 4 * s); ctx.fillStyle = 'rgb(200,170,80)'; ctx.beginPath(); ctx.arc(k[0] + 30 * s, k[1] - 4 * s, 6 * s, 0, TAU); ctx.fill(); });
  put(500, () => { const p = PJ(CB.X1 - 2, -200, 500), s = PS(500); ctx.fillStyle = 'rgb(60,60,64)'; ctx.fillRect(p[0] - 4 * s, p[1], 8 * s, 4 * s); ctx.strokeStyle = 'rgb(200,170,80)'; ctx.lineWidth = Math.max(1, 2 * s); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(p[0] - 6 * s + k * 4 * s, p[1] + 16 * s, 6 * s, 0, TAU); ctx.stroke(); } });
  /* la lámpara de campana en el centro del pasillo y su cono */
  put(420, () => { const c = PJ(0, -300, 440), s = PS(440); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 2 * s); const top = PJ(0, CB.Y0, 440); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); ctx.fillStyle = 'rgb(46,70,58)'; ctx.beginPath(); ctx.moveTo(c[0] - 40 * s, c[1] + 30 * s); ctx.lineTo(c[0] - 12 * s, c[1]); ctx.lineTo(c[0] + 12 * s, c[1]); ctx.lineTo(c[0] + 40 * s, c[1] + 30 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,230,180,.95)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 30 * s, 26 * s, 6 * s, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const A = PJ(-36, -270, 440), B = PJ(36, -270, 440), C = PJ(180, 0, 440), D = PJ(-180, 0, 440), g = ctx.createLinearGradient(0, A[1], 0, C[1]); g.addColorStop(0, `rgba(255,226,170,${dia ? .14 : .26})`); g.addColorStop(1, 'rgba(255,226,170,.02)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(D[0], D[1]); ctx.closePath(); ctx.fill(); ctx.restore();
    LGT(c[0], c[1] + 40 * s, 520 * s, '255,214,150', dia ? .3 : .55); const f = PJ(0, 0, 440); LGT(f[0], f[1], 420 * s, '255,214,150', dia ? .2 : .4); });
  if (o.items) o.items(put, t);
  dustPut(dustAmbient(t, { x0: -400, x1: 400, y0: CB.Y0, y1: -10, z0: 300, z1: 900 }, 120, 7), { bands: [[0, 600], [600, 1000]], dim: .03, col: dia ? [255, 230, 190] : [190, 200, 255] });
  flush();
  if (o.fx) o.fx(t);
  tint(dia ? '255,226,190' : '60,70,120', dia ? .12 : .35); lightsComp(0); }

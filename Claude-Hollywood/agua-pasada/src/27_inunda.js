/* =====================================================================
   AGUA PASADA v4 · EL SACRIFICIO: LA SALA DE VÁLVULAS, EL AGUA QUE ENTRA Y SUBE, Y LA LAGUNA DE NOCHE
   LA SALA DE VÁLVULAS (drawValvulas): un cuarto de hormigón encofrado (x −520…520, z 0…820, 340 de alto) en lo más hondo del
     cuartel. En la pared del fondo, seis válvulas de emergencia (VV.W) con volumen: la tubería que baja del colector, la boca por
     donde entra el agua, el cuerpo con sus bridas, el vástago y la rueda roja (drRueda), el rótulo esmaltado y el manómetro.
     Luz motivada: la lumbrera alta de la pared izquierda da al estanque de noche (haces azules con el polvo dentro), dos
     lámparas enjauladas con su cono y la baliza roja que gira y barre las paredes. Vapor en los prensaestopas que se abren.
     o.open = [0…1 × 6] (cuánto ha girado cada rueda: el agua entra en arco por la boca de encima), o.lv (nivel del agua en cm),
     o.alarm (0…1), o.items(put, t), o.fx(t).
   EL AGUA QUE ENTRA (aguaArco): chorro en arco con cuerpo, núcleo, vetas que corren, gotas que salen despedidas y, donde cae,
     espuma, anillos, bruma y la corona de la salpicadura (desde debajo del agua, la columna de burbujas).
   EL AGUA QUE SUBE (aguaNivel): la superficie en franjas de profundidad (cada una en la lista con su z), con Fresnel, ondas, los
     reflejos de las luces y la espuma contra las paredes; vista desde debajo, la ventana de Snell. aguaDentro: el aspecto de
     estar bajo el agua (tinte, bruma, rayos desde la superficie, burbujas) y el menisco al cruzarla.
   EL PERCHERO con la placa de A.G.U.A. (perchero): o.placa (o.coat, sinónimo): la gabardina ya no se cuelga, Ramiro la conserva.
   LA LAGUNA (drawLaguna): el estanque de la Reserva de noche bajo la lluvia, a ras de agua (sin cambios).
   ===================================================================== */
const VV = { X0: -520, X1: 520, Z0: 0, ZF: 150, ZB: 820, Y0: -340, W: [['ESTANQUE', -400], ['RÍO', -240], ['DESAGÜE', -80], ['NORTE', 80], ['SUR', 240], ['RESERVA', 400]],
  WIN: { x: -520, z0: 300, z1: 640, y0: -326, y1: -262 }, LAMPS: [[-250, 610], [250, 610]], BEACON: { x: 0, y: -326, z: 470 }, VY: -104, VZ: 772, BOCA: -228 };
const VVX = {};
/* v5 · las goteras del colector (x, periodo, fase) */
const VVQ_GOT = [[-320, 2.9, 0], [160, 3.6, 1.1]];
function valvulasPaint() {
  if (typeof cqPaint === 'function' && !CQX.floor) cqPaint();   /* el cuartel de esta película se pinta aquí (la carga ya llama a valvulasPaint) */
  const W_ = VV.X1 - VV.X0, H_ = -VV.Y0, D_ = VV.ZB - VV.Z0, X = x => x - VV.X0;
  VVX.back = cqHormigon(W_, H_, { seed: 781, c: [88, 112, 108], board: 18 }); { const g = VVX.back.g; cqZocalo(g, W_, H_ - 70, 70, 782);
    g.textAlign = 'center'; g.textBaseline = 'middle'; VV.W.forEach(([, x], i) => { g.fillStyle = 'rgba(232,226,200,.6)'; g.font = '26px "Bebas Neue", sans-serif'; g.fillText('V·' + (i + 1), X(x), 34); });
    g.fillStyle = 'rgba(232,226,200,.4)'; g.font = '700 10px "Space Mono", monospace'; g.fillText('SALA DE VÁLVULAS DE EMERGENCIA · NIVEL −5 · NO MANIPULAR SIN ORDEN', X(0), 14);
    for (let x = 0; x < W_; x += 34) { g.save(); g.translate(x, H_ - 78); g.transform(1, 0, -.7, 1, 0, 0); g.fillStyle = 'rgba(214,176,60,.85)'; g.fillRect(0, 0, 17, 8); g.restore(); }
    drVerdin(g, W_, H_, 50, 783); drHumedad(g, W_, H_, 784); cqAO(VVX.back, [70, 50, 60, 60], .6); }
  VVX.left = cqHormigon(D_, H_, { seed: 785, c: [82, 106, 102], board: 18 }); { const g = VVX.left.g, u = z => z - VV.Z0, v = y => y - VV.Y0; cqZocalo(g, D_, H_ - 70, 70, 786);
    /* la puerta de hierro por la que se baja, pintada con su marco, el ojo de buey y el rótulo */ const d0 = u(370), d1 = u(470), dt = v(-150); g.fillStyle = 'rgb(46,58,56)'; g.fillRect(d0 - 6, dt - 6, d1 - d0 + 12, H_ - dt + 6); const gd = g.createLinearGradient(d0, 0, d1, 0); gd.addColorStop(0, 'rgb(70,86,84)'); gd.addColorStop(1, 'rgb(54,68,66)'); g.fillStyle = gd; g.fillRect(d0, dt, d1 - d0, H_ - dt);
    for (let y = dt + 6; y < H_; y += 14) for (const x of [d0 + 5, d1 - 5]) { g.fillStyle = 'rgba(200,220,210,.4)'; g.beginPath(); g.arc(x, y, 1.3, 0, TAU); g.fill(); } g.fillStyle = cssc(CQ_LATON); g.beginPath(); g.arc((d0 + d1) / 2, dt + 34, 15, 0, TAU); g.fill(); g.fillStyle = 'rgb(20,34,40)'; g.beginPath(); g.arc((d0 + d1) / 2, dt + 34, 11, 0, TAU); g.fill(); g.fillStyle = 'rgb(160,160,150)'; g.fillRect(d1 - 18, dt + 76, 12, 4);
    g.fillStyle = 'rgb(30,40,36)'; g.fillRect(u(394), v(-190), 52, 22); g.fillStyle = 'rgb(50,210,120)'; g.fillRect(u(396), v(-188), 48, 18); g.fillStyle = 'rgb(236,255,240)'; g.font = '700 10px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SALIDA', u(420), v(-178.5));
    const x0 = u(VV.WIN.z0) - 12, x1 = u(VV.WIN.z1) + 12, y0 = v(VV.WIN.y0) - 10, y1 = v(VV.WIN.y1) + 10; g.fillStyle = 'rgb(56,70,68)'; g.fillRect(x0, y0, x1 - x0, y1 - y0); for (let x = x0 + 8; x < x1; x += 16) for (const y of [y0 + 5, y1 - 5]) { g.fillStyle = 'rgba(200,220,210,.45)'; g.beginPath(); g.arc(x, y, 1.4, 0, TAU); g.fill(); }
    drVerdin(g, D_, H_, 30, 787); drHumedad(g, D_, H_, 788); cqAO(VVX.left, [70, 50, 0, 70], .6); }
  VVX.right = cqHormigon(D_, H_, { seed: 789, c: [82, 106, 102], board: 18 }); { const g = VVX.right.g; cqZocalo(g, D_, H_ - 70, 70, 790); vvqTablero(g, D_, H_); drVerdin(g, D_, H_, 30, 791); drHumedad(g, D_, H_, 792); cqAO(VVX.right, [70, 50, 70, 0], .6); }
  VVX.ceil = cqHormigon(W_, D_, { seed: 793, c: [64, 84, 82], board: 20, d: .7 }); cqAO(VVX.ceil, [60, 0, 70, 70], .6);
  VVX.floor = (() => { const T = matConcrete(W_, D_, { seed: 794, c: [104, 116, 112], slab: 100, cracks: 0, d: .9 }), g = T.g, U_ = x => x - VV.X0, V = z => VV.ZB - z;
    for (let x = 0; x < W_; x += 30) { g.save(); g.translate(x, V(735)); g.transform(1, 0, -.9, 1, 0, 0); g.fillStyle = 'rgba(214,176,60,.85)'; g.fillRect(0, 0, 15, 26); g.fillStyle = 'rgba(30,26,20,.8)'; g.fillRect(15, 0, 15, 26); g.restore(); }
    { const cx = U_(0), cy = V(520); g.fillStyle = 'rgb(20,26,26)'; g.beginPath(); g.arc(cx, cy, 30, 0, TAU); g.fill(); g.strokeStyle = 'rgb(70,78,76)'; g.lineWidth = 3; for (let k = -24; k <= 24; k += 8) { const hw = Math.sqrt(900 - k * k); g.beginPath(); g.moveTo(cx - hw, cy + k); g.lineTo(cx + hw, cy + k); g.stroke(); } g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, 30, 0, TAU); g.stroke(); }
    for (let i = 0; i < 10; i++) { const x = hsh(i, 1) * W_, y = hsh(i, 2) * D_, rr = 30 + hsh(i, 3) * 70, rg = g.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(30,50,50,.35)'); rg.addColorStop(1, 'rgba(30,50,50,0)'); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    /* v5 · los cercos que deja el agua de cada boca, el óxido que baja de los pies de las tuberías y el camino gastado de la puerta a las ruedas */
    for (const [, x] of VV.W) { const cx = U_(x), cy = V(VV.ZB - 30), rg = g.createRadialGradient(cx, cy, 6, cx, cy, 70); rg.addColorStop(0, 'rgba(120,70,40,.4)'); rg.addColorStop(.5, 'rgba(30,50,50,.25)'); rg.addColorStop(1, 'rgba(30,50,50,0)'); g.fillStyle = rg; g.fillRect(cx - 70, cy - 70, 140, 140); g.strokeStyle = 'rgba(200,210,200,.12)'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(cx, cy + 18, 46, 22, 0, 0, TAU); g.stroke(); }
    for (let i = 0; i < 30; i++) { const u = i / 30, x = U_(lerp(-500, 0, u)), y = V(lerp(420, 700, u)); g.fillStyle = 'rgba(220,236,230,.04)'; g.beginPath(); g.ellipse(x, y, 60, 30, 0, 0, TAU); g.fill(); }
    texDesgaste(T, { seed: 795, manchas: 14, manchaR: 80, manchaCol: [40, 70, 70] });
    cqAO(T, [50, 0, 50, 50], .55); return T; })();
  for (const [T, k] of [[VVX.back, .36], [VVX.left, .44], [VVX.right, .46], [VVX.ceil, .55], [VVX.floor, .36]]) texShade(T, [40, 56, 80], k);
  { const g = VVX.left.g; g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fillRect(VV.WIN.z0 - VV.Z0, VV.WIN.y0 - VV.Y0, VV.WIN.z1 - VV.WIN.z0, VV.WIN.y1 - VV.WIN.y0); g.restore(); }
}
/* v5 · en la pared derecha (u = z desde el fondo): el tablero de herramientas con sus siluetas pintadas (falta la llave grande) y la hoja de
   revisión en su tablilla, con las seis válvulas y la firma de cada semana */
function vvqTablero(g, w, h) { const U_ = z => VV.ZB - z, V_ = y => y - VV.Y0, r = mulberry32(796);
  { const x0 = U_(470), x1 = U_(300), y0 = V_(-236), y1 = V_(-130); g.fillStyle = 'rgb(150,120,80)'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.fillStyle = 'rgba(60,40,24,.5)'; for (let x = x0 + 5; x < x1; x += 8) for (let y = y0 + 5; y < y1; y += 8) g.fillRect(x, y, 1.4, 1.4);
    g.strokeStyle = 'rgb(90,64,40)'; g.lineWidth = 3; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
    const tool = (cx, cy, L, ang, falta) => { g.save(); g.translate(cx, cy); g.rotate(ang); g.fillStyle = falta ? 'rgba(30,24,20,.0)' : 'rgb(120,126,130)'; g.strokeStyle = falta ? 'rgba(250,250,240,.75)' : 'rgb(40,44,46)'; g.lineWidth = 1.2;
      g.beginPath(); g.rect(-2.5, -L / 2, 5, L * .8); g.arc(0, -L / 2, 7, 0, TAU); g.fill(); g.stroke(); if (!falta) { g.fillStyle = 'rgb(40,44,46)'; g.beginPath(); g.arc(0, -L / 2 - 2, 3, 0, TAU); g.fill(); } g.restore(); };
    tool(x0 + 26, y0 + 54, 64, .1, true); tool(x0 + 56, y0 + 50, 46, -.1, false); tool(x0 + 82, y0 + 52, 40, .05, false); tool(x0 + 108, y0 + 50, 52, -.15, false);
    g.fillStyle = 'rgb(176,40,36)'; g.beginPath(); g.arc(x0 + 145, y0 + 40, 16, 0, TAU); g.lineWidth = 4; g.strokeStyle = 'rgb(176,40,36)'; g.stroke();
    g.fillStyle = 'rgba(250,250,240,.8)'; g.font = '700 6px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('LLAVE V·1-6', x0 + 6, y1 - 6); }
  { const x0 = U_(250), y0 = V_(-210), cw = 56, ch = 76; g.fillStyle = 'rgb(110,80,50)'; g.fillRect(x0, y0, cw, ch); g.fillStyle = 'rgb(200,200,200)'; g.fillRect(x0 + 18, y0 - 3, 20, 7); g.fillStyle = 'rgb(232,228,210)'; g.fillRect(x0 + 4, y0 + 6, cw - 8, ch - 10);
    g.fillStyle = 'rgb(30,36,60)'; g.font = '700 4.4px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('REVISIÓN SEMANAL', x0 + 7, y0 + 13);
    VV.W.forEach(([lab], i) => { const y = y0 + 22 + i * 8; g.fillStyle = 'rgba(30,36,60,.85)'; g.font = '3.6px "Space Mono", monospace'; g.fillText(lab, x0 + 7, y); g.strokeStyle = 'rgba(40,60,140,.8)'; g.lineWidth = .7; for (let k = 0; k < 4; k++) { const cx = x0 + 32 + k * 4.5; g.beginPath(); g.moveTo(cx, y - 1.5); g.lineTo(cx + 1, y); g.lineTo(cx + 3, y - 3.5); g.stroke(); } });
    g.strokeStyle = 'rgba(40,60,140,.7)'; g.beginPath(); g.moveTo(x0 + 26, y0 + 66); g.bezierCurveTo(x0 + 32, y0 + 60, x0 + 36, y0 + 70, x0 + 46, y0 + 63); g.stroke(); } }
/* la luz de luna del estanque por la lumbrera (con barrotes) */
function vvSol(t) { const W_ = VV.WIN; SOL.win = { x: W_.x - 10, z0: W_.z0, z1: W_.z1, y0: W_.y0, y1: W_.y1 }; SOL.n = 1; SOL.open = 1; SOL.gapTop = 0; SOL.d = null;
  SOL.dir = [1, .62 + .01 * Math.sin(t * 1.2), .3 + .012 * Math.sin(t * .8)]; SOL.col = [118, 172, 238]; SOL.k = .8 * (1 + .06 * Math.sin(t * 2.3)); SOL.shaft = .13; SOL.amb = [30, 50, 80]; SOL.ambA = 0; }
function vvOccBarras() { const W_ = VV.WIN, o = []; for (let z = W_.z0 + 20; z < W_.z1; z += 34) o.push({ pts: [[W_.x - 10, W_.y0, z - 2.5], [W_.x - 10, W_.y0, z + 2.5], [W_.x - 10, W_.y1, z + 2.5], [W_.x - 10, W_.y1, z - 2.5]], a: .9 }); return o; }
/* una válvula de emergencia con volumen: cuerpo con bridas, vástago (sube al abrirse), rueda roja, rótulo y manómetro.
   (x, y, z) = centro de la rueda; R = radio; ang = giro; label; pres = presión 0…1 */
function valvulaRueda(t, x, y, z, R, ang, label, pres) { const pc = [86, 110, 104], ZB = VV.ZB, op = clamp((pres - .35) / .6);
  cil3([x, y, ZB - 2], [x, y, z + 22], 19, pc, { caps: true, shine: .8 }); for (const zz of [ZB - 12, z + 26]) cil3([x, y, zz + 3], [x, y, zz - 3], 24, shc(pc, -.2), { caps: true });
  const stem = 8 + op * 12; cil3([x, y, z + 22], [x, y, z - stem], 2.6, [190, 194, 196], { shine: 1.3 }); cil3([x, y, z + 20], [x, y, z + 14], 6, [150, 120, 60], { caps: true });
  drRueda(x, y, z, R, ang, [184, 34, 30], 3.1);
  /* el rótulo esmaltado y el manómetro */ const lb = PJ(x, y - R - 46, ZB - 1.5), s = PS(ZB); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(lb[0] - 40 * s, lb[1] - 7 * s, 84 * s, 18 * s); ctx.fillStyle = 'rgb(232,228,210)'; ctx.fillRect(lb[0] - 42 * s, lb[1] - 9 * s, 84 * s, 18 * s); ctx.strokeStyle = 'rgb(40,60,110)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.strokeRect(lb[0] - 40 * s, lb[1] - 7 * s, 80 * s, 14 * s);
  ctx.fillStyle = 'rgb(30,40,80)'; ctx.font = `700 ${Math.max(2, 9.5 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, lb[0], lb[1] + .6 * s);
  cil3([x + 18, VV.BOCA, ZB - 22], [x + 50, VV.BOCA + 20, ZB - 8], 1.6, [150, 150, 150]); drManometro(t, x + 50, VV.BOCA + 30, ZB - 6, pres, x * .01); }
/* la tubería que baja del colector, el codo y la boca por la que entra el agua */
function vvBoca(x) { const pc = [86, 110, 104], ZB = VV.ZB, yb = VV.BOCA;
  cil3([x, -300, ZB - 22], [x, yb - 6, ZB - 22], 13, pc, { shine: .8 }); { const p = PJ(x, yb, ZB - 22), s = PS(ZB - 22); ctx.fillStyle = cssc(shc(pc, -.1)); ctx.beginPath(); ctx.arc(p[0], p[1], 14 * s, 0, TAU); ctx.fill(); }
  cil3([x, yb, ZB - 22], [x, yb, ZB - 44], 13, pc, { shine: .8 }); cil3([x, yb, ZB - 42], [x, yb, ZB - 48], 17.5, shc(pc, -.25), { caps: true });
  const m = PJ(x, yb, ZB - 48.5), s = PS(ZB - 48); ctx.fillStyle = 'rgb(10,16,18)'; ctx.beginPath(); ctx.arc(m[0], m[1], 12 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(160,120,70,.6)'; ctx.lineWidth = Math.max(.5, 1.4 * s); ctx.beginPath(); ctx.arc(m[0], m[1], 12.5 * s, 0, TAU); ctx.stroke();
  cil3([x, -94, ZB - 2], [x, 0, ZB - 2], 12, pc, { shine: .8 }); cil3([x, -6, ZB - 2], [x, 0, ZB - 2], 17, shc(pc, -.25)); }
/* la lámpara enjaulada: sombrerete, rejilla de alambre y bombilla */
function vvLampara(x, y, z, on) { const top = PJ(x, VV.Y0, z), c = PJ(x, y, z), s = PS(z); ctx.strokeStyle = 'rgb(20,24,24)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1] - 12 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(46,56,52)'; ctx.beginPath(); ctx.moveTo(c[0] - 18 * s, c[1]); ctx.lineTo(c[0] - 6 * s, c[1] - 12 * s); ctx.lineTo(c[0] + 6 * s, c[1] - 12 * s); ctx.lineTo(c[0] + 18 * s, c[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = on > .05 ? `rgba(255,236,190,${.5 + .5 * on})` : 'rgb(80,80,74)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 8 * s, 6 * s, 8 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(40,44,42)'; ctx.lineWidth = Math.max(.5, .9 * s); for (const k of [-1, -.4, .4, 1]) { ctx.beginPath(); ctx.moveTo(c[0] + k * 14 * s, c[1]); ctx.quadraticCurveTo(c[0] + k * 13 * s, c[1] + 16 * s, c[0], c[1] + 19 * s); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(c[0], c[1] + 9 * s, 12 * s, 3 * s, 0, 0, TAU); ctx.stroke(); }
/* ---------- el agua que entra en arco ----------
   desde (x, y, z) hacia dir (+1 derecha, −1 izquierda, 0 hacia la cámara) con fuerza k; o.len, o.w (grosor), o.surf (altura de la
   superficie donde cae; por defecto, el suelo o y + o.fall) */
function aguaArco(t, x, y, z, dir, k, o = {}) { if (k < .02) return; const n = 24, L = (o.len ?? 260) * (.5 + .5 * k), ys = o.surf ?? (o.fall !== undefined ? y + o.fall : 0), fall = ys - y, w = (o.w ?? 40) * (.6 + .4 * k), pts = [];
  for (let i = 0; i <= n; i++) { const u = i / n; pts.push([x + dir * L * u, y + fall * u * u, z - (dir === 0 ? L * u : 0)]); } const E = pts[n]; if (E[2] - CAM.z < 15) return;
  const P = pts.map(q => PJ(...q)), S = pts.map(q => PS(q[2])), below = CAM.y > ys;
  const ribbon = (wf, col, wob) => { const Lp = [], Rp = []; for (let i = 0; i <= n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, u = i / n, hw = w * wf * (.55 + u * .7) * S[i] / 2 * (1 + wob * Math.sin(t * 13 + i * 1.9 + x)); Lp.push([P[i][0] + nx * hw, P[i][1] + ny * hw]); Rp.push([P[i][0] - nx * hw, P[i][1] - ny * hw]); }
    ctx.fillStyle = col; ctx.beginPath(); Lp.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let i = n; i >= 0; i--) ctx.lineTo(Rp[i][0], Rp[i][1]); ctx.closePath(); ctx.fill(); };
  ctx.save(); ribbon(1.9, `rgba(170,220,232,${.16 * k})`, .25); ribbon(1, `rgba(150,206,220,${.62 * k})`, .12); ribbon(.42, `rgba(236,250,255,${.85 * k})`, .2);
  /* las vetas que corren hacia abajo */ ctx.lineCap = 'round'; for (let j = 0; j < 14; j++) { const s0 = (t * (1.6 + hsh(j, 2) * .8) + hsh(j, x)) % 1, i0 = Math.floor(s0 * n), i1 = Math.min(n, i0 + 2), off = (hsh(j, 3) - .5) * .6; if (i0 >= n) continue; const a = P[i0], b = P[i1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w * off * S[i0] / 2, ny = dx / l * w * off * S[i0] / 2;
    ctx.strokeStyle = `rgba(255,255,255,${.75 * k})`; ctx.lineWidth = Math.max(.6, 1.6 * S[i0]); ctx.beginPath(); ctx.moveTo(a[0] + nx, a[1] + ny); ctx.lineTo(b[0] + nx, b[1] + ny); ctx.stroke(); }
  /* gotas despedidas */ for (let j = 0; j < 22; j++) { const age = (t * (1.1 + hsh(j, 5) * .6) + hsh(j, x + 1)) % 1, u0 = .25 + hsh(j, 6) * .7, i0 = Math.floor(u0 * n), q = pts[i0], vx = (hsh(j, 7) - .5) * w * 2.4, vz = (hsh(j, 8) - .5) * w * 1.6, p = PJ(q[0] + vx * age, Math.min(ys - 1, q[1] - 14 * age + 160 * age * age), q[2] + vz * age), s = PS(q[2]); ctx.fillStyle = `rgba(230,248,255,${.8 * (1 - age) * k})`; ctx.fillRect(p[0] - .9 * s, p[1] - 1.4 * s, 1.8 * s, 2.8 * s); }
  /* donde cae: espuma sobre la superficie, anillos, corona y bruma (desde debajo, la columna de burbujas) */
  const ep = PJ(...E), es = PS(E[2]), fl = clamp(Math.abs(ys - CAM.y) / Math.max(60, Math.hypot(E[2] - CAM.z, ys - CAM.y)), .08, 1);
  if (!below) { for (let r = 0; r < 3; r++) { const ph = (t * .9 + r / 3) % 1, R = w * (1 + ph * 4.5) * es; ctx.strokeStyle = `rgba(230,248,255,${.5 * (1 - ph) * k})`; ctx.lineWidth = Math.max(.6, 1.4 * es); ctx.beginPath(); ctx.ellipse(ep[0], ep[1], R, R * fl, 0, 0, TAU); ctx.stroke(); }
    for (let j = 0; j < 14; j++) { const a = hsh(j, 9) * TAU, d = w * (.3 + hsh(j, 10) * 1.5), R = w * (.35 + hsh(j, 11) * .55) * (.8 + .25 * Math.sin(t * 7 + j)) * es, cx = ep[0] + Math.cos(a) * d * es, cy = ep[1] + Math.sin(a) * d * es * fl; ctx.fillStyle = `rgba(240,250,252,${(.45 + .3 * hsh(j, 12)) * k})`; ctx.beginPath(); ctx.ellipse(cx, cy, R, R * Math.max(.3, fl), 0, 0, TAU); ctx.fill(); }
    for (let j = 0; j < 9; j++) { const ph = (t * 2.4 + hsh(j, 13)) % 1, a = j / 9 * TAU, p = PJ(E[0] + Math.cos(a) * w * (.6 + ph * 1.2), ys - Math.sin(ph * PI) * w * 1.3, E[2] + Math.sin(a) * w * (.6 + ph * 1.2)); ctx.fillStyle = `rgba(240,252,255,${.8 * (1 - ph) * k})`; ctx.fillRect(p[0] - es, p[1] - 1.5 * es, 2 * es, 3 * es); }
    const mist = ctx.createRadialGradient(ep[0], ep[1] - w * .8 * es, 0, ep[0], ep[1] - w * .8 * es, w * 3.4 * es); mist.addColorStop(0, `rgba(230,246,250,${.32 * k})`); mist.addColorStop(1, 'rgba(230,246,250,0)'); ctx.fillStyle = mist; ctx.fillRect(ep[0] - w * 3.4 * es, ep[1] - w * 4.2 * es, w * 6.8 * es, w * 6.8 * es); }
  else for (let j = 0; j < 26; j++) { const ph = (t * (.7 + hsh(j, 14) * .5) + hsh(j, 15)) % 1, d = ph * w * 5, p = PJ(E[0] + (hsh(j, 16) - .5) * w * (1 + ph * 3) + Math.sin(t * 4 + j) * 3, ys + d, E[2] + (hsh(j, 17) - .5) * w * (1 + ph * 2)), r = (1 + hsh(j, 18) * 3) * es * (1 - ph * .5); ctx.strokeStyle = `rgba(230,250,255,${.7 * (1 - ph) * k})`; ctx.lineWidth = Math.max(.5, .7 * es); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.stroke(); }
  ctx.restore(); LGT(ep[0], ep[1], w * 4 * es, '220,246,250', .12 * k); }
/* ---------- el agua que sube ---------- */
function aguaNivel(t, lv, B, o = {}) {
  if (lv < .5) return; const y = -lv, below = CAM.y > y, z0 = Math.max(B.z0, CAM.z + 14); if (z0 >= B.z1) return;
  const col = o.col ?? [30, 92, 100], rc = o.refl ?? [74, 116, 118], refl = [];
  /* dónde se ve el reflejo de cada luz: el rayo de la cámara a la luz espejada corta el plano del agua */
  if (!below) for (const [lx, ly, lz, c, k] of o.lights || []) { if (ly >= y) continue; const my = 2 * y - ly, s = (y - CAM.y) / (my - CAM.y); if (s <= 0 || s >= 1) continue; refl.push({ x: CAM.x + (lx - CAM.x) * s, z: CAM.z + (lz - CAM.z) * s, c, k }); }
  const strips = []; for (let za = z0; za < B.z1 - .01;) { const dz = clamp((za - CAM.z) * .055, 7, 40), zb = Math.min(B.z1, za + dz); strips.push([za, zb]); za = zb; }
  const foam = o.foam || []; strips.forEach(([a, b], i) => { const f = () => aguaFranja(t, y, B, a, b, i, below, col, rc, refl, b >= B.z1 - .01, foam); if (o.put) o.put((a + b) / 2, f); });
  if (!o.put) for (let i = strips.length - 1; i >= 0; i--) aguaFranja(t, y, B, strips[i][0], strips[i][1], i, below, col, rc, refl, i === strips.length - 1, foam);
}
/* una franja de la superficie (za…zb): color con Fresnel, ondas, el reflejo de las luces en rayas que tiemblan, espuma en las paredes */
function aguaFranja(t, y, B, za, zb, i, below, col, rc, refl, back, foam = []) {
  const P = poly3([[B.x0, y, za], [B.x1, y, za], [B.x1, y, zb], [B.x0, y, zb]]); if (!P) return; const zc = (za + zb) / 2, dd = Math.hypot(zc - CAM.z, y - CAM.y), cs = Math.abs(y - CAM.y) / dd, s = PS(zc), bob = Math.sin(t * 2.6 + zc * .03) * 1.2;
  if (!below) { const gz = Math.pow(1 - cs, 1.8); ctx.fillStyle = cssc(mixc(col, rc, gz * .7), .44 + .32 * gz); }
  else { const sn = sm((cs - .55) / .25); ctx.fillStyle = cssc(mixc([20, 66, 74], [150, 228, 216], sn), .9); }
  ctx.fill(P);
  ctx.save(); ctx.clip(P); ctx.globalCompositeOperation = 'lighter'; const wx = B.x1 - B.x0, n = Math.min(40, Math.ceil(wx * (zb - za) / 1800));
  for (let k = 0; k < n; k++) { const h1 = hsh(i * 31 + k, 7.3), h2 = hsh(k + .3, i + .5), x = B.x0 + ((h1 * wx + t * (6 + h2 * 12) * (k % 2 ? 1 : -1)) % wx + wx) % wx, z = za + h2 * (zb - za), Lw = 14 + h1 * 46, ph = Math.sin(t * 2.2 + k + i * .7);
    const a = PJ(x - Lw / 2, y, z), m = PJ(x, y, z), b = PJ(x + Lw / 2, y, z); ctx.strokeStyle = below ? `rgba(220,255,250,${.16 + .22 * h2})` : `rgba(190,240,240,${.08 + .14 * h2})`; ctx.lineWidth = Math.max(.5, (1 + h1) * s * .6); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1] - (1 + ph) * 1.6 * s, b[0], b[1]); ctx.stroke(); }
  /* el reflejo de cada luz: una estela blanda que se alarga hacia la cámara (la franja recorta su trozo) y destellos que tiemblan */
  for (const r of refl) { if (r.z < za - 150 || r.z > zb + 20) continue; const c0 = PJ(r.x, y, r.z), c1 = PJ(r.x, y, r.z - 150), rx = 16 * PS(r.z), ry = Math.max(4, Math.abs(c1[1] - c0[1]) * .55), cy = (c0[1] + c1[1]) / 2, g = ctx.createRadialGradient(c0[0], cy, 0, c0[0], cy, ry);
    g.addColorStop(0, cssc(r.c, clamp(.34 * r.k))); g.addColorStop(.5, cssc(r.c, clamp(.14 * r.k))); g.addColorStop(1, cssc(r.c, 0)); ctx.save(); ctx.translate(c0[0], cy); ctx.scale(rx / ry, 1); ctx.translate(-c0[0], -cy); ctx.fillStyle = g; ctx.fillRect(c0[0] - ry, cy - ry, ry * 2, ry * 2); ctx.restore();
    for (let j = 0; j < 9; j++) { const z = r.z - hsh(j, r.x) * 140 + Math.sin(t * .7 + j) * 4; if (z < za || z >= zb) continue; const d = (r.z - z) / 140, f = (1 - d) * Math.max(0, Math.sin(t * (5 + j) + j * 2.3)), x = r.x + Math.sin(t * 2.6 + z * .13) * 6 * (1 + d * 2), hw = (5 + 10 * (1 - d)) * (.5 + .5 * hsh(j, 7)), p = PJ(x - hw, y, z), q = PJ(x + hw, y, z), ss = PS(z);
      ctx.fillStyle = cssc(shc(r.c, .4), clamp(.6 * r.k * f)); ctx.beginPath(); ctx.ellipse((p[0] + q[0]) / 2, p[1], (q[0] - p[0]) / 2, Math.max(.5, .8 * ss), 0, 0, TAU); ctx.fill(); } }
  ctx.globalCompositeOperation = 'source-over';
  /* la espuma que deriva desde donde caen los chorros: racimos de manchas blancas sobre el agua */
  for (const [fx, fz, fr, fa] of foam) { if (fz < za || fz >= zb) continue; const fl = clamp(Math.abs(y - CAM.y) / Math.max(60, Math.hypot(fz - CAM.z, y - CAM.y)), .06, 1), fs = PS(fz);
    for (let k = 0; k < 9; k++) { const a = hsh(k, fx) * TAU, d = fr * hsh(k, fz) * .8, p = PJ(fx + Math.cos(a) * d, y, fz + Math.sin(a) * d * .5), r = fr * (.25 + .3 * hsh(k, 3)) * fs; ctx.fillStyle = below ? `rgba(220,250,250,${.3 * fa})` : `rgba(240,250,250,${.62 * fa})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * fl, 0, 0, TAU); ctx.fill(); } }
  ctx.restore();
  /* la espuma contra las paredes (y contra la del fondo en la última franja) */ ctx.strokeStyle = below ? 'rgba(220,250,250,.3)' : 'rgba(236,250,250,.55)'; ctx.lineWidth = Math.max(.7, 1.8 * s);
  for (const x of [B.x0, B.x1]) { const a = PJ(x, y - bob, za), b = PJ(x, y - bob, zb); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  if (back) { ctx.beginPath(); for (let k = 0; k <= 30; k++) { const p = PJ(lerp(B.x0, B.x1, k / 30), y - Math.abs(Math.sin(t * 3.4 + k * .9)) * 2.5, zb - .5); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); } }
/* estar bajo el agua: tinte, bruma más clara hacia la superficie, rayos que bajan, burbujas y motas; el menisco al cruzarla */
function aguaDentro(t, lv, o = {}) { const y = -lv, d = CAM.y - y; if (d < -8) return; const k = clamp(d / 20), hz = toPx([0, CAM.ty])[1];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (k > 0) { const col = o.col || [40, 120, 126]; ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .5 * k; ctx.fillStyle = cssc(shc(col, .3)); ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = k; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(80,180,176,.3)'); g.addColorStop(.55, 'rgba(30,96,104,.12)'); g.addColorStop(1, 'rgba(10,40,50,.04)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 8; i++) { const x = (hsh(i, 1) * 1.5 - .2 + Math.sin(t * .17 + i) * .04) * W, w = (.025 + hsh(i, 2) * .06) * W, al = .11 * Math.pow(.5 + .5 * Math.sin(t * (.8 + hsh(i, 3)) + i * 2), 2), gr = ctx.createLinearGradient(0, 0, 0, H * .95); gr.addColorStop(0, `rgba(200,255,240,${al})`); gr.addColorStop(1, 'rgba(200,255,240,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w - .22 * W, H); ctx.lineTo(x - .22 * W - w * .6, H); ctx.closePath(); ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over'; ctx.lineWidth = Math.max(1, H / 900);
    for (let i = 0; i < 46; i++) { const sp = .1 + hsh(i, 4) * .16, ph = (t * sp + hsh(i, 5)) % 1, r = (1.5 + hsh(i, 6) * 5) * H / 1080, x = hsh(i, 7) * W + Math.sin(t * 3 + i) * 6 * H / 1080, yy = H * (1.05 - ph * 1.15); ctx.strokeStyle = `rgba(220,252,250,${.45 * k * (1 - ph * .5)})`; ctx.beginPath(); ctx.arc(x, yy, r, 0, TAU); ctx.stroke(); ctx.fillStyle = `rgba(255,255,255,${.3 * k})`; ctx.fillRect(x - r * .4, yy - r * .5, r * .5, r * .4); }
    for (let i = 0; i < 60; i++) { const x = ((hsh(i, 8) * W + t * 9 * (hsh(i, 9) - .5) * H / 1080) % W + W) % W, yy = ((hsh(i, 10) * H + Math.sin(t * .4 + i) * 20) % H + H) % H; ctx.fillStyle = `rgba(200,240,230,${.25 * k * hsh(i, 11)})`; ctx.fillRect(x, yy, 2 * H / 1080, 2 * H / 1080); } }
  /* el menisco: la línea del agua que cruza el objetivo */ if (Math.abs(d) < 8) { const a = 1 - Math.abs(d) / 8; ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = `rgba(230,250,250,${.75 * a})`; ctx.lineWidth = 3 * H / 1080; ctx.beginPath(); for (let x = 0; x <= W; x += W / 60) { const yy = hz + Math.sin(x * .012 + t * 4) * 6 * H / 1080; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke();
    ctx.fillStyle = `rgba(230,250,250,${.35 * a})`; for (let i = 0; i < 14; i++) { const x = hsh(i, 12) * W, yy = hz + (hsh(i, 13) * 40 + ((t * 60 + i * 13) % 80)) * H / 1080; ctx.beginPath(); ctx.ellipse(x, yy, 4 * H / 1080, 7 * H / 1080, 0, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0(); }
/* ---------- el perchero con la placa de A.G.U.A. (la gabardina ya no se cuelga: Ramiro la conserva) ----------
   o.placa (o.coat, sinónimo para las escenas de antes), o.lv + o.float (flota con el agua) */
function perchero(t, x, z, o = {}) { cqPerchero(t, x, z, o.float === false ? 0 : (o.lv ?? 0), !!(o.placa ?? o.coat ?? false)); }
/* ---------- la sala de válvulas ---------- */
function drawValvulas(t, o = {}) {
  vvSol(t); SOL.on = 1; lightsBegin(); T0(); const op = o.open ?? [], lv = o.lv ?? 0, al = o.alarm ?? 1, ZB = VV.ZB, W_ = VV.WIN, B = VV.BEACON;
  /* el estanque detrás de la lumbrera, los barrotes y la jamba */
  vplane(CQX.outN, [VV.X0 - 120, W_.z0 - 80], [VV.X0 - 120, W_.z1 + 80], W_.y0 - 60, W_.y1 + 90, { strips: true, n: 16 });
  for (let z = W_.z0 + 20; z < W_.z1; z += 34) cil3([W_.x - 10, W_.y0, z], [W_.x - 10, W_.y1, z], 2.4, [44, 50, 52]);
  holeReveal('x', VV.X0, W_.z0, W_.z1, W_.y0, W_.y1, -30, [70, 86, 84]); { const P = poly3([[VV.X0, W_.y1, W_.z0], [VV.X0 - 30, W_.y1, W_.z0], [VV.X0 - 30, W_.y1, W_.z1], [VV.X0, W_.y1, W_.z1]]); if (P) { ctx.fillStyle = 'rgb(80,98,96)'; ctx.fill(P); } }
  /* techo con vigas, suelo con la luz de la lumbrera y los conos de las lámparas */
  hplane(VVX.ceil, VV.X0, VV.X1, VV.Z0, ZB, VV.Y0); for (const z of [260, 520, 760]) box3({ x0: VV.X0, x1: VV.X1, y0: VV.Y0, y1: VV.Y0 + 18, z0: z - 12, z1: z + 12 }, { front: [56, 72, 70], bottom: [46, 60, 58] });
  hplane(VVX.floor, VV.X0, VV.X1, VV.Z0, ZB, 0, { n: cqTiras(0, VV.Z0, ZB) }); SOL.dyn = o.dyn || []; solOn({ id: 'floor', t: 'h', y: 0, x0: VV.X0, x1: VV.X1, z0: VV.Z0, z1: ZB, occ: vvOccBarras() });
  const flick = al > 0 ? (hsh(Math.floor(t * 9), 5) > .12 ? 1 : .35) : 1, LAMPS = VV.LAMPS.map(([x, z]) => ({ x, y: -282, z, r0: 12, rf: 150, col: [255, 206, 140], k: .78 * flick, vol: .3, glow: 120 }));
  for (const L of LAMPS) conoLuz(L);
  /* paredes */ vplane(VVX.back, [VV.X0, ZB], [VV.X1, ZB], VV.Y0, 0); solOn({ id: 'back', t: 'vz', z: ZB, x0: VV.X0, x1: VV.X1, y0: VV.Y0, y1: 0, occ: vvOccBarras() });
  vplane(VVX.left, [VV.X0, VV.Z0], [VV.X0, ZB], VV.Y0, 0); vplane(VVX.right, [VV.X1, ZB], [VV.X1, VV.Z0], VV.Y0, 0); solOn({ id: 'right', t: 'vx', x: VV.X1, z0: VV.Z0, z1: ZB, y0: VV.Y0, y1: 0, occ: vvOccBarras() });
  { const c = PJ(VV.X0, (W_.y0 + W_.y1) / 2, (W_.z0 + W_.z1) / 2); LGT(c[0], c[1], 300 * PS((W_.z0 + W_.z1) / 2), SOL.col.join(','), .3 * SOL.k); }
  /* el rótulo de salida sobre la puerta (verde) y los tubos de cables por el techo */ { const p = PJ(VV.X0 + 2, -178, 420), s = PS(420); LGT(p[0], p[1], 120 * s, '80,255,150', .35 * flick); }
  for (const x of [-450, 420]) { cil3([x, VV.Y0 + 22, VV.Z0], [x, VV.Y0 + 22, ZB], 6, [70, 84, 82]); cil3([x + 16, VV.Y0 + 16, VV.Z0], [x + 16, VV.Y0 + 16, ZB], 3.5, [120, 96, 60]); for (let z = 120; z < ZB; z += 140) cil3([x - 10, VV.Y0 + 28, z], [x + 26, VV.Y0 + 28, z], 1.4, [40, 46, 46]); }
  /* v5 · las tuberías se pegan al suelo con su sombra; dos goteras del colector, cada una con su charco (o su anillo en el agua) */
  for (const [, x] of VV.W) sombraContacto(x - 12, x + 12, ZB - 14, ZB + 10, { round: true, r: 14, a: .45 });
  for (const [x, per, ph] of VVQ_GOT) { if (lv < .5) put(ZB - 14, () => charcoLluvia(t, x, ZB - 30, 40, 12, { col: [24, 40, 44], glow: [255, 206, 140], rain: .3, a: .55 })); put(ZB - 25, () => goteraCae(t, x, -291, -lv, ZB - 24, per, ph)); }
  /* los colectores del techo, las bocas y las seis válvulas */
  put(ZB - 18, () => { cil3([VV.X0, -312, ZB - 22], [VV.X1, -312, ZB - 22], 21, [80, 104, 98], { shine: .9 }); cil3([VV.X0, -268, ZB - 8], [VV.X1, -268, ZB - 8], 11, [130, 104, 64], { shine: .9 });
    for (let x = VV.X0 + 100; x < VV.X1; x += 160) cil3([x - 5, -312, ZB - 22], [x + 5, -312, ZB - 22], 27, [60, 80, 76]); for (const [, x] of VV.W) vvBoca(x); });
  VV.W.forEach(([lab, x], i) => { const k = op[i] ?? 0; put(VV.VZ + 4, () => valvulaRueda(t, x, VV.VY, VV.VZ, 34, k * TAU * 2.5, lab, .35 + k * .6));
    if (k > .02) { const L = 120 * (.6 + .4 * clamp(k * 1.4)), ze = ZB - 48 - L * (.5 + .5 * clamp(k * 1.4)); put(ze - 3, () => aguaArco(t, x, VV.BOCA, ZB - 49, 0, clamp(k * 1.4), { len: L, w: 15, surf: -lv }));
      put(VV.VZ, () => steamCols(t, { x: x + 4, y: VV.VY - 22, z: VV.VZ + 16 }, { n: 2, h: 70, w: 1.6, col: [230, 236, 240], a: .2 * k, sway: 10 })); } });
  /* las lámparas enjauladas y la baliza */ for (const L of LAMPS) put(L.z + .5, () => vvLampara(L.x, L.y, L.z, L.k));
  put(B.z + 1, () => { cil3([B.x, VV.Y0, B.z], [B.x, B.y + 6, B.z], 9, [50, 54, 56], { caps: true }); const c = PJ(B.x, B.y + 12, B.z), s = PS(B.z), on = .5 + .5 * Math.cos(t * 4.5); ctx.fillStyle = `rgba(${200 + 55 * on * al | 0},40,34,.95)`; ctx.beginPath(); ctx.arc(c[0], c[1], 9 * s, 0, PI); ctx.fill(); ctx.beginPath(); ctx.ellipse(c[0], c[1], 9 * s, 3 * s, 0, PI, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,220,200,${.4 + .6 * on * al})`; ctx.fillRect(c[0] - 2 * s + Math.cos(t * 4.5) * 5 * s, c[1] - 1 * s, 4 * s, 6 * s); });
  if (o.items) o.items(put, t);
  /* el agua que sube */ const foam = []; VV.W.forEach(([, x], i) => { const k = clamp((op[i] ?? 0) * 1.4); if (k < .05) return; const ze = ZB - 48 - 120 * (.6 + .4 * k) * (.5 + .5 * k); for (let j = 0; j < 7; j++) { const ph = (t * .1 + j / 7 + hsh(x, 1)) % 1; foam.push([x + Math.sin(t * .3 + j * 1.7) * 20 + (hsh(j, x) - .5) * 70 * ph, ze - ph * 320, 10 + ph * 26, (1 - ph) * k]); } });
  if (lv > 0) aguaNivel(t, lv, { x0: VV.X0, x1: VV.X1, z0: VV.Z0, z1: ZB }, { put, foam, col: [34, 86, 96], lights: LAMPS.map(L => [L.x, L.y + 8, L.z, L.col, L.k]).concat([[B.x, B.y + 12, B.z, [255, 60, 50], al * (.5 + .5 * Math.cos(t * 4.5))], [VV.X0, (W_.y0 + W_.y1) / 2, (W_.z0 + W_.z1) / 2, SOL.col, .6]]) });
  dustPut(cqPolvo(t, { x0: VV.X0 + 20, x1: VV.X1 - 20, y0: VV.Y0 + 10, y1: -6, z0: 160, z1: ZB - 30 }, 900, 23), { bands: [[0, 520], [520, 700], [700, 2000]], dim: .03, bright: 1, size: 1.3, dcol: [170, 190, 210] });
  flush();
  if (o.fx) o.fx(t);
  tint('50,66,96', .22); solShafts(ZB, SOL.shaft); for (const L of LAMPS) conoVol(L);
  /* la baliza: dos haces rojos que giran y la mancha que barren por las paredes */ if (al > 0) { const a0 = t * 4.5, c3 = [B.x, B.y + 12, B.z]; ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (const a of [a0, a0 + PI]) { const dir = (aa, dy) => [Math.cos(aa), dy, Math.sin(aa)], hit = dv => { let s = 1e9; if (dv[0] > 0) s = Math.min(s, (VV.X1 - c3[0]) / dv[0]); if (dv[0] < 0) s = Math.min(s, (VV.X0 - c3[0]) / dv[0]); if (dv[2] > 0) s = Math.min(s, (ZB - c3[2]) / dv[2]); if (dv[2] < 0) s = Math.min(s, (VV.Z0 + 40 - c3[2]) / dv[2]); if (dv[1] > 0) s = Math.min(s, -c3[1] / dv[1]); return [c3[0] + dv[0] * s, c3[1] + dv[1] * s, c3[2] + dv[2] * s]; };
      const em = hit(dir(a, .35)); for (const [sp, aa] of [[.34, .1], [.2, .14], [.08, .16]]) { const P = poly3([c3, hit(dir(a - sp, .35 - sp * .3)), hit(dir(a, .35 + sp * .6)), hit(dir(a + sp, .35 - sp * .3))]); if (!P) continue; const p0 = PJ(...c3), p1 = PJ(...em), g = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]); g.addColorStop(0, `rgba(255,70,50,${aa * al})`); g.addColorStop(.7, `rgba(255,70,50,${aa * .3 * al})`); g.addColorStop(1, 'rgba(255,70,50,0)'); ctx.fillStyle = g; ctx.fill(P); }
      if (em[2] - CAM.z > 20) { const p = PJ(...em); LGT(p[0], p[1], 260 * PS(em[2]), '255,60,40', .45 * al); } }
    ctx.restore(); const c = PJ(...c3); LGT(c[0], c[1], 140 * PS(B.z), '255,60,40', .7 * al); }
  lightsComp(0);
  if (lv > 0) aguaDentro(t, lv, { col: [40, 110, 130] });
  if (al > 0) tint('255,60,40', .05 * al * (1 + Math.sin(t * 4.5)), 'screen'); }
/* ---------- LA LAGUNA de noche ---------- */
function drawLaguna(t, o = {}) { SOL.on = 0; lightsBegin(); T0(); const fl = o.flash ?? 0, WY = 0;
  cieloTormenta(t, fl);
  /* el fondo: árboles en sombra, el invernadero encendido y el puente */
  for (let i = 0; i < 16; i++) { const x = -3600 + i * 480 + hsh(i, 1) * 200, z = 3200 + hsh(i, 2) * 500, h = 700 + hsh(i, 3) * 600, p = PJ(x, -h, z), b = PJ(x, 0, z), s = PS(z); ctx.fillStyle = cssc(mixc([18, 26, 26], [30, 40, 36], hsh(i, 4))); ctx.beginPath(); ctx.ellipse(p[0], (p[1] + b[1]) / 2 - h * .2 * s, 260 * s, h * .6 * s, 0, 0, TAU); ctx.fill(); }
  { const z = 2900, x0 = 300, x1 = 1500, a = PJ(x0, -520, z), b = PJ(x1, 0, z), s = PS(z); ctx.fillStyle = 'rgba(160,220,190,.18)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgba(200,240,220,.55)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1] + 120 * s); ctx.lineTo((a[0] + b[0]) / 2, a[1] - 60 * s); ctx.lineTo(b[0], a[1] + 120 * s); ctx.stroke(); for (let x = x0; x <= x1; x += 100) { const p = PJ(x, -400, z), q = PJ(x, 0, z); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } const c = PJ(900, -250, z); LGT(c[0], c[1], 900 * s, '170,240,200', .45); }
  { const z = 2300; for (let x = -1800; x <= -300; x += 60) { const a = PJ(x, -60 - Math.sin((x + 1800) / 1500 * PI) * 80, z), b = PJ(x + 60, -60 - Math.sin((x + 1860) / 1500 * PI) * 80, z); ctx.strokeStyle = 'rgb(70,50,34)'; ctx.lineWidth = Math.max(1, 10 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } for (let x = -1800; x <= -300; x += 150) { const a = PJ(x, -60 - Math.sin((x + 1800) / 1500 * PI) * 80 - 60, z), b = PJ(x, 0, z); ctx.strokeStyle = 'rgb(60,42,28)'; ctx.lineWidth = Math.max(1, 5 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  for (const [x, z] of [[-2300, 2000], [1900, 1800]]) { const a = PJ(x, -380, z), b = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgb(24,26,30)'; ctx.fillRect(a[0] - 3 * s, a[1], 6 * s, b[1] - a[1]); ctx.fillStyle = 'rgba(255,214,150,.95)'; ctx.beginPath(); ctx.arc(a[0], a[1], 9 * s, 0, TAU); ctx.fill(); LGT(a[0], a[1], 500 * s, '255,200,120', .5); }
  /* el agua: color, el reflejo del invernadero y de las farolas, en franjas que tiemblan */
  { const P = poly3([[-6000, WY, 200], [6000, WY, 200], [6000, WY, 3000], [-6000, WY, 3000]]); if (P) { const a = PJ(0, WY, 3000), b = PJ(0, WY, 200), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(36,52,58)'); g.addColorStop(1, 'rgb(14,22,28)'); ctx.fillStyle = g; ctx.fill(P); ctx.save(); ctx.clip(P);
      for (const [x, w, col, a2] of [[900, 1200, '170,240,200', .22], [-2300, 120, '255,200,120', .35], [1900, 120, '255,200,120', .35]]) for (let k = 0; k < 18; k++) { const z = 2900 - k * 140, p = PJ(x + Math.sin(t * 2 + k) * 40, WY, z), s = PS(z); ctx.fillStyle = `rgba(${col},${a2 * (1 - k / 18)})`; ctx.fillRect(p[0] - w / 2 * s, p[1], w * s, Math.max(1, 6 * s)); }
      for (let i = 0; i < 120; i++) { const ph = (t * 1.6 + hsh(i, 1)) % 1, x = (hsh(i, 2) - .5) * 5000, z = 260 + hsh(i, 3) * 2500, p = PJ(x, WY, z), s = PS(z); ctx.strokeStyle = `rgba(190,214,236,${.4 * (1 - ph)})`; ctx.lineWidth = Math.max(.5, 1.2 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], ph * 50 * s, ph * 12 * s, 0, 0, TAU); ctx.stroke(); }
      ctx.restore(); } }
  /* nenúfares (con una flor) */ for (let i = 0; i < 26; i++) { const x = (hsh(i, 5) - .5) * 3600, z = 400 + hsh(i, 6) * 1800; put(z, () => { const p = PJ(x, WY - .5, z), s = PS(z); ctx.fillStyle = 'rgb(40,80,50)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 34 * s, 10 * s, 0, .3, TAU - .1); ctx.lineTo(p[0], p[1]); ctx.fill(); if (i % 5 === 0) { ctx.fillStyle = 'rgb(236,180,200)'; ctx.beginPath(); ctx.ellipse(p[0] + 6 * s, p[1] - 4 * s, 7 * s, 4 * s, 0, 0, TAU); ctx.fill(); } }); }
  /* juncos y espadañas en las orillas, que se mecen */ for (let i = 0; i < 90; i++) { const side = i % 2 ? 1 : -1, x = side * (1700 + hsh(i, 7) * 1500), z = 250 + hsh(i, 8) * 2400, h = 120 + hsh(i, 9) * 160; put(z, () => { const b = PJ(x, WY, z), sw = Math.sin(t * 1.4 + i) * 8, tp = PJ(x + sw, WY - h, z), s = PS(z); ctx.strokeStyle = cssc(mixc([40, 70, 40], [80, 100, 60], hsh(i, 10))); ctx.lineWidth = Math.max(.7, 3 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo(b[0], (b[1] + tp[1]) / 2, tp[0], tp[1]); ctx.stroke(); if (i % 3 === 0) { ctx.fillStyle = 'rgb(90,60,40)'; ctx.fillRect(tp[0] - 3 * s, tp[1] + 6 * s, 6 * s, 20 * s); } }); }
  /* las cabezas que salen del agua, con sus ondas */
  for (const [id, x, z, up, f] of (o.heads ?? [])) { if (up <= 0) continue; put(z, () => { const p = PJ(x, WY, z), s = PS(z); for (let k = 0; k < 3; k++) { const r = (t * 60 + k * 30) % 90; ctx.strokeStyle = `rgba(200,230,240,${.5 * (1 - r / 90)})`; ctx.lineWidth = Math.max(.7, 1.6 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], (30 + r) * s, (8 + r * .25) * s, 0, 0, TAU); ctx.stroke(); }
      ctx.save(); ctx.beginPath(); ctx.rect(-SW, -2000, SW * 2, p[1] + 2000); ctx.clip(); pxDraw(id, f || {}, x, -(1 - up) * 70, z, {}); ctx.restore(); posMark(id, x, 0, z, 30); }); }
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  tint('40,50,100', .3); if (fl > 0) tint('230,236,255', fl * .4, 'screen'); lightsComp(0); }

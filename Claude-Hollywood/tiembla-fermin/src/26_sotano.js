/* =====================================================================
   SALA · EL SÓTANO INUNDADO (bajo toda la casa)
   Planta (cm): x -800…800 · z 0 (fachada: respiraderos arriba) … 1000 · y = 0 es la superficie del agua (el suelo está
   120 cm más abajo) · los muros suben hasta -320 y la bóveda rebajada llega a -440 en el centro
     escalera de piedra pegada al fondo: rellano x -800…-700 (y -140) con la puerta de servicio (x -790…-710) y 7 peldaños
     hasta el agua (x -700…-350, z 860…1000) · nervios de la bóveda en z 250, 500 y 750 con sus pilastras ·
     botelleros en la pared derecha · la caldera de hierro (x 560, z 820) · respiradero con barrotes en el fondo
     (x 350…500, y -300…-236) y cajas apiladas debajo · toneles que flotan
   El agua es un espejo: la sala se vuelve a dibujar reflejada (mirrorScene) y encima van las ondas, el verdín y los brillos.
   o.baja (0–120, para el juego): lo que ha bajado el agua por el desagüe; abajo quedan los muros mojados y, seco del todo,
   el suelo con charcos, seis peldaños más y las cajas enteras. o.piano: el piano (41_piano.js) en el sótano, cortado por el agua.
   ===================================================================== */
const SOT = { x0: -800, x1: 800, zb: 1000, h: 440, wall: -320, land: { x0: -800, x1: -700, y: -140 }, door: [-790, -710, -330], steps: { x0: -700, x1: -350, n: 7, z0: 860, z1: 1000 },
  vent: { x0: 350, x1: 500, y0: -300, y1: -236 }, crates: [[330, 440, 900, 990, -60], [380, 490, 900, 990, -120], [360, 470, 890, 980, -180]], boiler: { x: 560, z: 820 },
  win: [-600, -300, 0, 300, 600].map(x => ({ x0: x - 50, x1: x + 50, y0: -430, y1: -380, z: 0, cols: 4, rows: 1 })) };
const SX = {};
const sotVaultY = x => SOT.wall - (SOT.h + SOT.wall) * (1 - (x / SOT.x1) ** 2);   // altura de la bóveda en x
const sotStepY = i => SOT.land.y + (i + 1) * 20;   // peldaño i (0 = el de arriba)
function sotPaint() {
  SX.back = matStone(1600, 460, { seed: 101, water: 440 }); SX.side = matStone(1000, 460, { seed: 102, water: 440 });
  SX.vault = matStone(1700, 1000, { seed: 103, course: 46, c: [104, 100, 94] }); { const g = SX.vault.g; for (let k = 0; k < 30; k++) { const x = (k * 157) % 1700, y = (k * 293) % 1000, gr = g.createLinearGradient(0, y, 0, y + 80); gr.addColorStop(0, 'rgba(230,236,226,.25)'); gr.addColorStop(1, 'rgba(230,236,226,0)'); g.fillStyle = gr; g.fillRect(x, y, 3, 80); } }   // estalactitas de cal
  SX.rib = matStone(400, 60, { seed: 104, course: 30, c: [130, 124, 114] });
  SX.step = matStone(120, 40, { seed: 105, course: 20, c: [126, 120, 110] });
  SX.door = sprDoorLeaf(80, 190, [70, 50, 40], 17);
  /* botellero: celdas en rombo con botellas polvorientas */
  SX.rack = (() => { const T = tex(600, 220, 1.4), g = T.g, r = mulberry32(6); g.fillStyle = 'rgb(40,30,24)'; g.fillRect(0, 0, 600, 220); for (let y = 10; y < 220; y += 22) for (let x = 10 + (y / 22 % 2) * 11; x < 600; x += 22) { g.fillStyle = 'rgb(20,14,10)'; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); if (r() < .78) { g.fillStyle = cssc(pick3(r, [[30, 50, 30], [40, 30, 20], [50, 20, 26]])); g.beginPath(); g.arc(x, y, 7.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,200,180,.3)'; g.beginPath(); g.arc(x - 2, y - 2, 2.2, 0, TAU); g.fill(); g.fillStyle = 'rgba(180,170,150,.35)'; g.beginPath(); g.arc(x, y, 7.5, -2.6, -.6); g.lineTo(x, y); g.fill(); } }
    g.strokeStyle = 'rgb(70,52,38)'; g.lineWidth = 2.4; for (let k = -10; k < 40; k++) { g.beginPath(); g.moveTo(k * 22, 0); g.lineTo(k * 22 + 220, 220); g.stroke(); g.beginPath(); g.moveTo(k * 22, 220); g.lineTo(k * 22 + 220, 0); g.stroke(); } cobweb(g, 0, 0, 50, 0, PI / 2, .6, 4); cobweb(g, 600, 0, 40, PI / 2, PI, .6, 5); return T; })();
  /* tonel de roble con aros de hierro (de pie) */
  SX.barrel = (() => { const S = spr([-36, -92, 36, 2], 2), g = S.g; const gr = g.createLinearGradient(-34, 0, 34, 0); gr.addColorStop(0, 'rgb(70,44,28)'); gr.addColorStop(.4, 'rgb(150,100,60)'); gr.addColorStop(1, 'rgb(60,38,24)'); g.fillStyle = gr; g.beginPath(); g.moveTo(-28, 0); g.quadraticCurveTo(-38, -46, -28, -90); g.lineTo(28, -90); g.quadraticCurveTo(38, -46, 28, 0); g.fill();
    g.strokeStyle = 'rgba(40,24,16,.5)'; g.lineWidth = .8; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(k * 8, -1); g.quadraticCurveTo(k * 10.4, -46, k * 8, -89); g.stroke(); }
    g.fillStyle = 'rgb(46,44,48)'; for (const y of [-80, -58, -30, -8]) { const w = 30 + 6 * Math.sin((y + 90) / 90 * PI); g.fillRect(-w, y, w * 2, 4); } g.fillStyle = 'rgb(100,70,44)'; g.beginPath(); g.ellipse(0, -90, 28, 6, 0, 0, TAU); g.fill(); return S; })();
  SX.crate = matWood(110, 60, { seed: 106, c: [120, 90, 60], plank: 15 }); { const g = SX.crate.g; g.strokeStyle = 'rgb(70,50,34)'; g.lineWidth = 3; g.strokeRect(2, 2, 106, 56); g.beginPath(); g.moveTo(2, 2); g.lineTo(108, 58); g.stroke(); g.fillStyle = 'rgba(40,30,20,.8)'; g.font = '700 9px monospace'; g.fillText('ULLOA · VINOS', 20, 34); }
  /* la caldera de hierro remachada */
  SX.boiler = (() => { const S = spr([-110, -330, 110, 2], 1.4), g = S.g; const gr = g.createLinearGradient(-90, 0, 90, 0); gr.addColorStop(0, 'rgb(36,34,36)'); gr.addColorStop(.35, 'rgb(96,90,86)'); gr.addColorStop(1, 'rgb(30,28,30)'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, -240, 90, 26, 0, PI, TAU); g.lineTo(90, 0); g.lineTo(-90, 0); g.fill();
    g.fillStyle = 'rgba(120,70,40,.5)'; for (let k = 0; k < 30; k++) { g.beginPath(); g.ellipse(-80 + (k * 37) % 160, -220 + (k * 53) % 200, 8 + k % 5 * 3, 4 + k % 3 * 3, 0, 0, TAU); g.fill(); }   // óxido
    g.fillStyle = 'rgb(20,20,22)'; for (let y = -230; y < 0; y += 40) for (let x = -84; x <= 84; x += 12) { g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill(); }
    g.fillStyle = 'rgb(20,18,18)'; g.fillRect(-30, -120, 60, 50); g.fillStyle = 'rgb(60,56,56)'; g.fillRect(-28, -118, 56, 6);
    g.fillStyle = 'rgb(220,214,196)'; g.beginPath(); g.arc(50, -170, 14, 0, TAU); g.fill(); g.strokeStyle = 'rgb(176,130,60)'; g.lineWidth = 3; g.stroke(); g.strokeStyle = 'rgb(160,30,30)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(50, -170); g.lineTo(58, -160); g.stroke();
    g.strokeStyle = 'rgb(60,56,54)'; g.lineWidth = 14; g.beginPath(); g.moveTo(-40, -262); g.lineTo(-40, -330); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(40, -262); g.lineTo(40, -300); g.lineTo(110, -300); g.stroke(); return S; })();
  SX.view = sprNightView(300, 140, 19, true);
}
/* luz del amanecer por el respiradero (0–1) y la reja que salta (0–1) */
function drawSotano(t, o = {}) {
  const R = SOT, dawn = o.dawn ?? 0, B = clamp(o.baja ?? 0, 0, 120), seco = B >= 119;
  /* muros por encima del agua y la bóveda (en franjas a lo largo de x) */
  const wallsVault = () => {
    for (let i = 0; i < 16; i++) { const xa = lerp(R.x0, R.x1, i / 16), xb = lerp(R.x0, R.x1, (i + 1) / 16), ya = sotVaultY(xa), yb = sotVaultY(xb);
      quad3T(SX.vault, [xa, ya, R.zb], [xb, yb, R.zb], [xb, yb, 0], [xa, ya, 0], { u0: i / 16, u1: (i + 1) / 16, nu: 1, nv: 8 }); }
    /* fondo: el muro bajo la bóveda (lunette) con la puerta y el respiradero */
    const V = R.vent, D = R.door, u = x => (x - R.x0) / (R.x1 - R.x0), vy = y => (y + 460) / 460;
    wallHoles(SX.back, [R.x0, R.zb], [R.x1, R.zb], R.wall, 0, [[D[0] - R.x0, D[1] - R.x0, D[2], R.land.y], [V.x0 - R.x0, V.x1 - R.x0, V.y0, V.y1]]);
    for (let i = 0; i < 16; i++) { const xa = lerp(R.x0, R.x1, i / 16), xb = lerp(R.x0, R.x1, (i + 1) / 16), P = poly3([[xa, sotVaultY(xa), R.zb], [xb, sotVaultY(xb), R.zb], [xb, R.wall, R.zb], [xa, R.wall, R.zb]]); if (P) { ctx.save(); ctx.clip(P); vplane(SX.back, [xa, R.zb], [xb, R.zb], -460, 0, { n: 1, u0: u(xa), u1: u(xb) }); ctx.restore(); } }
    /* respiradero: el cielo detrás, el derrame y los barrotes (la reja salta al final) */
    { const H_ = poly3([[V.x0, V.y0, R.zb], [V.x1, V.y0, R.zb], [V.x1, V.y1, R.zb], [V.x0, V.y1, R.zb]]);   /* el cielo, solo por el agujero (sin recortar tapaba el muro alrededor) */
      if (H_) { ctx.save(); ctx.clip(H_); vplane(SX.view, [V.x0 - 40, R.zb + 60], [V.x1 + 40, R.zb + 60], V.y0 - 30, V.y1 + 30, { n: 1 }); ctx.restore(); } }
    if (dawn > .01) { const P = poly3([[V.x0, V.y0, R.zb + 59], [V.x1, V.y0, R.zb + 59], [V.x1, V.y1, R.zb + 59], [V.x0, V.y1, R.zb + 59]]); if (P) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,190,150,${.6 * dawn})`; ctx.fill(P); ctx.restore(); } }
    holeReveal('z', R.zb, V.x0, V.x1, V.y0, V.y1, 60, [90, 86, 80]);
    const gr = o.grate ?? 0, gx = gr * 40, gy = gr * gr * 260; ctx.strokeStyle = 'rgb(30,28,30)'; ctx.lineWidth = Math.max(1, 2.6 * PS(R.zb)); ctx.beginPath(); for (let x = V.x0 + 10; x < V.x1; x += 16) { const a = PJ(x + gx, V.y0 + gy, R.zb - 2 - gx), b = PJ(x + gx, V.y1 + gy, R.zb - 2 - gx); ctx.moveTo(...a); ctx.lineTo(...b); } ctx.stroke();
    /* puerta de servicio arriba de la escalera */
    doorZ(SX.door, D[0], D[1], D[2], R.zb, o.door ?? 0, { yB: R.land.y, void: [40, 30, 26], depth: 120 });
    /* muros laterales (con los botelleros a la derecha) */
    vplaneC(SX.side, [R.x0, 0], [R.x0, R.zb], R.wall, 0, { v0: (460 + R.wall) / 460 }); vplaneC(SX.side, [R.x1, 0], [R.x1, R.zb], R.wall, 0, { v0: (460 + R.wall) / 460 });
    vplaneC(SX.rack, [R.x1 - 4, 120], [R.x1 - 4, 700], -260, -40);
    /* nervios de la bóveda con sus pilastras */
    for (const z of [250, 500, 750]) { const P = []; for (let k = 0; k <= 24; k++) { const x = lerp(R.x0, R.x1, k / 24); P.push([x, sotVaultY(x), z]); } for (let k = 24; k >= 0; k--) { const x = lerp(R.x0, R.x1, k / 24); P.push([x, sotVaultY(x) + 34, z]); } const Q = poly3(P); if (Q) { ctx.fillStyle = 'rgb(96,92,86)'; ctx.fill(Q); ctx.strokeStyle = 'rgba(30,28,26,.6)'; ctx.lineWidth = 1; ctx.stroke(Q); }
      for (const x of [R.x0, R.x1 - 40]) { const s = x < 0 ? 1 : -1; box3({ x0: Math.min(x, x + s * 40), x1: Math.max(x, x + s * 40), y0: R.wall, y1: 0, z0: z - 22, z1: z + 22 }, { front: SX.rib, left: [80, 76, 70], right: [80, 76, 70] }); } }
  };
  wallsVault();
  if (B > .5) sotFondo(B);
  /* el agua: espejo de la sala, ondas, verdín y brillos */
  const rings = (o.rings || []).concat([[t - ((t * 1.3) % 3.2), -200, 600, .35], [t - ((t * .9 + 1.4) % 2.6), 300, 400, .3], [t - ((t * 1.1 + .7) % 4), 600, 760, .3]]);
  if (!seco) waterPlane(t, { pts: [[R.x0, 0], [R.x1, 0], [R.x1, R.zb], [R.x0, R.zb]], y: B, sky: [[20, 26, 30], [10, 14, 18]], tint: [40, 70, 60], tintA: .45, rings, zg0: 120, zg1: 980, edge: false,
    refl: () => { ctx.save(); ctx.globalAlpha = .55; mirrorScene(B, () => { wallsVault(); sotObjects(t, o, true); }); ctx.restore(); if (dawn > .01) { const V = R.vent, c = PJ((V.x0 + V.x1) / 2, 0, R.zb - 260); ctx.save(); ctx.globalCompositeOperation = 'screen'; const gr = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 260 * PS(R.zb - 260)); gr.addColorStop(0, `rgba(255,180,140,${.4 * dawn})`); gr.addColorStop(1, 'rgba(255,180,140,0)'); ctx.fillStyle = gr; ctx.fillRect(c[0] - 400, c[1] - 200, 800, 400); ctx.restore(); } } });
  sotObjects(t, o, false);
  sotLuz(t, o, B, dawn);
  if (o.cast) o.cast(t);
}
/* la pasada de calidad: la luna entra por los cinco respiraderos de la fachada (detrás de la cámara): haces que bajan al agua, el charco que
   tiembla en ella con sus destellos, las cáusticas que el agua devuelve a la bóveda (vivas, función de t), el polvo en los haces y el rebote;
   y las telarañas con volumen donde la bóveda arranca del muro. Con el agua baja, el charco va donde esté el agua; seco, al suelo de losas.
   Al amanecer la luna se apaga. Nada de esto entra en el reflejo (mirrorScene) ni se pinta desde la fachada (o.ext) */
function sotLuz(t, o, B, dawn) {
  const R = SOT, seco = B >= 119, yW = seco ? 120 : B, k = 1 - dawn, d = n3([0, .62, 1]), L = { y: yW, zb: R.zb };
  put(R.zb - 6, () => { ulTelarana(t, [R.x0, R.wall, R.zb], [1, 0, 0], [0, 1, 0], [0, 0, -1], 80, 71, { ext: o.ext }); ulTelarana(t, [R.x1, R.wall, R.zb], [-1, 0, 0], [0, 1, 0], [0, 0, -1], 70, 72, { ext: o.ext }); });
  if (o.ext || k < .02) return;
  for (const [i, W_] of R.win.entries()) {
    ulHaz(W_, d, L, .12 * k);
    const cx = (W_.x0 + W_.x1) / 2, s = (yW - (W_.y0 + W_.y1) / 2) / d[1], cz = Math.min(R.zb - 60, d[2] * s), rx = W_.x1 - W_.x0;
    ulCharco(cx, yW, cz, 85, '170,200,240', (seco ? .6 : .9) * k);
    if (cz - CAM.z < 60) continue;
    /* destellos en el agua: rayas que ondulan dentro del charco (después del velo) */
    const D = new Path2D(), Cv = new Path2D();
    for (let j = 0; j < 9; j++) { const zz = cz + (j - 4) * 11, ph = t * (1.6 + hsh(i, j) * .8) + j * 1.7 + i, wd = rx * (1 - Math.abs(j - 4) / 6); if (Math.sin(ph * 1.3) < -.4 || zz - CAM.z < 40) continue;
      for (let q = 0; q <= 6; q++) { const u = q / 6 - .5, p = PJ(cx + u * wd, yW - .5, zz + Math.sin(u * 7 + ph) * 3); q ? D.lineTo(p[0], p[1]) : D.moveTo(p[0], p[1]); } }
    /* cáusticas en la bóveda, encima del charco: una red de líneas que se retuercen (dos familias que se cruzan) */
    if (!seco) for (let j = 1; j < 6; j++) {
      for (let q = 0; q <= 8; q++) { const x = cx + (q / 8 - .5) * 260, z = cz + (j - 3) * 30 + 9 * Math.sin(t * .9 + x * .035 + j * 1.3 + i), p = PJ(x, sotVaultY(x) + 5, z); q ? Cv.lineTo(p[0], p[1]) : Cv.moveTo(p[0], p[1]); }
      for (let q = 0; q <= 8; q++) { const z = cz + (q / 8 - .5) * 210, x = cx + (j - 3) * 38 + 10 * Math.sin(t * 1.1 + z * .04 + j * 2.1 + i), p = PJ(x, sotVaultY(x) + 5, z); q ? Cv.lineTo(p[0], p[1]) : Cv.moveTo(p[0], p[1]); } }
    const sw = PS(cz), aD = (.22 + .08 * Math.sin(t * 2.3 + i)) * k * (seco ? .3 : 1), aC = .07 * k;
    ulPost(g => { g.lineCap = 'round'; g.strokeStyle = `rgba(214,234,255,${aD})`; g.lineWidth = Math.max(.7 / U, 1.3 * sw); g.stroke(D); if (!seco) { g.strokeStyle = `rgba(170,226,236,${aC})`; g.lineWidth = Math.max(.7 / U, 2.2 * sw); g.stroke(Cv); } });
  }
  ulRebote(R.win.map(w => [w, d]), .16 * k, L, 520);
  ulPolvoLuz(t, R.win.map(w => [w, d]), { x0: -700, x1: 700, y0: -430, y1: yW - 6, z0: 10, z1: 900 }, { n: 180, seed: 19, k });
}
/* lo que está sobre el agua (va a la lista de profundidad; mirror = dibujo del reflejo, inmediato y sin personajes) */
function sotObjects(t, o, mirror) {
  const R = SOT, P = (z, f) => mirror ? f() : put(z, f), S = R.steps, dz = S.z1 - S.z0, B = clamp(o.baja ?? 0, 0, 120), seco = B >= 119;
  /* lo que asoma por encima del agua (con el sótano lleno o bajando): se recorta en la línea del agua */
  const sobre = (x, z, f) => { if (seco || mirror) return f(); const wl = PJ(x, B, z)[1]; ctx.save(); ctx.beginPath(); ctx.rect(-SW, -600, SW * 2, wl + 600); ctx.clip(); try { f(); } finally { ctx.restore(); } };
  /* rellano y peldaños de piedra (de arriba abajo, el de abajo toca el agua) */
  P(R.zb - 10, () => { box3({ x0: R.land.x0, x1: R.land.x1, y0: R.land.y, y1: 0, z0: S.z0, z1: S.z1 }, { front: SX.step, right: [90, 86, 80], top: [120, 114, 104] });
    for (let i = 0; i < S.n; i++) { const xa = lerp(S.x0, S.x1, i / S.n), xb = lerp(S.x0, S.x1, (i + 1) / S.n), y = sotStepY(i); box3({ x0: xa, x1: xb, y0: y, y1: 0, z0: S.z0, z1: S.z1 }, { front: SX.step, right: [90, 86, 80], top: [120, 114, 104] }); }
    /* verdín en la línea del agua */
    const Q = poly3([[R.land.x0, -8, S.z0 - .5], [S.x1, -8, S.z0 - .5], [S.x1, 0, S.z0 - .5], [R.land.x0, 0, S.z0 - .5]]); if (Q) { ctx.fillStyle = 'rgba(60,90,56,.8)'; ctx.fill(Q); } });
  /* cajas apiladas bajo el respiradero */
  for (const [x0, x1, z0, z1, y] of R.crates) P(z0 + 1, () => box3({ x0, x1, y0: y, y1: y + 60, z0, z1 }, { front: SX.crate, top: [140, 106, 70], left: [90, 66, 44], right: [90, 66, 44] }));
  if (B > .5) { const [x0, x1, z0, z1] = R.crates[0]; for (const y of [0, 60]) P(z0 + 1, () => sobre(x0, z0, () => box3({ x0, x1, y0: y, y1: y + 60, z0, z1 }, { front: SX.crate, top: [140, 106, 70], left: [90, 66, 44], right: [90, 66, 44] })));   // las de debajo del agua
    for (let i = 0; i < 6; i++) { const xa = lerp(S.x1, S.x1 + 300, i / 6), xb = lerp(S.x1, S.x1 + 300, (i + 1) / 6), y = 20 * (i + 1); P(R.zb - 10, () => sobre(xa, S.z0, () => box3({ x0: xa, x1: xb, y0: y, y1: 120, z0: S.z0, z1: S.z1 }, { front: SX.step, right: [76, 74, 70], top: [104, 100, 92] }))); }
    P(R.boiler.z - 40, () => sobre(R.boiler.x, R.boiler.z, () => box3({ x0: R.boiler.x - 60, x1: R.boiler.x + 60, y0: 30, y1: 120, z0: R.boiler.z - 40, z1: R.boiler.z + 40 }, { front: SX.step, top: [104, 100, 92], left: [76, 74, 70], right: [76, 74, 70] }))); }   // el poyo de la caldera
  /* la caldera, medio hundida */
  P(R.boiler.z, () => bill(SX.boiler, R.boiler.x, 30, R.boiler.z));
  /* toneles que flotan: cabecean y derivan despacio (el agua los corta) */
  for (const [i, [x0, z0]] of [[-280, 520], [120, 700], [380, 300], [-520, 340], [600, 560]].entries()) {
    const flota = 46 + B < 120, k = flota ? 1 : 0, x = x0 + Math.sin(t * .13 + i) * 30 * k, z = z0 + Math.cos(t * .11 + i * 2) * 20 * k, bob = flota ? 46 + B + Math.sin(t * 1.4 + i * 1.7) * 4 : 120, rot = Math.sin(t * .9 + i) * .08 * k;   // vaciado, se posan
    P(z, () => { const wl = PJ(x, B, z)[1], aro = !mirror && !seco && flota && z - CAM.z > 40, ring = (a0, a1) => { const pts = []; for (let q = 0; q <= 10; q++) { const an = lerp(a0, a1, q / 10), rr = 36 + 3 * Math.sin(t * 2.8 + i); pts.push(PJ(x + Math.cos(an) * rr, B - .4, z + Math.sin(an) * rr * .9)); } ctx.strokeStyle = 'rgba(200,226,236,.45)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * PS(z)); ctx.beginPath(); pts.forEach((p, q) => q ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); };
      if (aro) ring(0, PI);   /* el aro que el tonel levanta al cabecear: la mitad de detrás, antes del tonel; la de delante, después */
      ctx.save(); if (!mirror && !seco) { ctx.beginPath(); ctx.rect(-SW, -600, SW * 2, wl + 600); ctx.clip(); } bill(SX.barrel, x, bob, z, { rot, px: 0, py: -46 }); ctx.restore();
      if (aro) ring(PI, TAU); });
  }
  if (o.piano && !mirror) P(o.piano.z + 120, () => sobre(o.piano.x, o.piano.z, () => drawPiano(t, o.piano)));
  if (o.objects) o.objects(t, mirror);
}
/* el sótano vaciado: los muros mojados bajo la línea del agua y, seco del todo, el suelo de losas con sus charcos */
function sotFondo(B) {
  const R = SOT, oscuro = (pts, a) => { const Q = poly3(pts); if (Q) { ctx.fillStyle = `rgba(24,36,32,${a})`; ctx.fill(Q); } };
  vplaneC(SX.side, [R.x0, 0], [R.x0, R.zb], 0, 121); vplaneC(SX.side, [R.x1, 0], [R.x1, R.zb], 0, 121); vplane(SX.back, [R.x0, R.zb], [R.x1, R.zb], 0, 121, { n: 1 });
  oscuro([[R.x0, 0, R.zb], [R.x1, 0, R.zb], [R.x1, 121, R.zb], [R.x0, 121, R.zb]], .4); oscuro([[R.x0, 0, 0], [R.x0, 0, R.zb], [R.x0, 121, R.zb], [R.x0, 121, 0]], .45); oscuro([[R.x1, 0, 0], [R.x1, 0, R.zb], [R.x1, 121, R.zb], [R.x1, 121, 0]], .45);
  if (B < 119) return;
  hplane(SX.vault, R.x0, R.x1, 0, R.zb, 120); oscuro([[R.x0, 120, 0], [R.x1, 120, 0], [R.x1, 120, R.zb], [R.x0, 120, R.zb]], .35);
  for (const [x, z, rx, rz] of [[-200, 600, 120, 50], [300, 420, 90, 40], [520, 760, 140, 50], [-520, 300, 80, 30], [60, 820, 100, 36]]) { const pts = []; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; pts.push([x + Math.cos(a) * rx, 119.5, z + Math.sin(a) * rz]); }
    const Q = poly3(pts); if (Q) { ctx.fillStyle = 'rgba(40,60,64,.55)'; ctx.fill(Q); ctx.strokeStyle = 'rgba(170,200,200,.18)'; ctx.lineWidth = 1; ctx.stroke(Q); } }
}
function sotRecv() { return SOT.recv || (SOT.recv = [{ t: 'h', y: 0, x0: SOT.x0, x1: SOT.x1, z0: 0, z1: SOT.zb }, { t: 'vz', z: SOT.zb, x0: SOT.x0, x1: SOT.x1, y0: -SOT.h, y1: 0 }, { t: 'vx', x: SOT.x0, z0: 0, z1: SOT.zb, y0: SOT.wall, y1: 0 }, { t: 'vx', x: SOT.x1, z0: 0, z1: SOT.zb, y0: SOT.wall, y1: 0 }, { t: 'h', y: -SOT.h + 40, x0: SOT.x0, x1: SOT.x1, z0: 0, z1: SOT.zb }]); }
function sotMoon() { return []; }

/* =====================================================================
   AGUA PASADA v4 · EL CUARTEL DE A.G.U.A. (propio de esta película; el de «Licencia para graznar» no se toca)
   drawCuartelAP(t, o): las mismas opciones que drawCuartel (screen, lab, lampAng, items, fx) y las mismas medidas (CU).
   Aquí viven también lo que se dibuja dentro: las goteras con sus cubos, la mesa de Rosa y el cuartel que se inunda (cuartelV2).
   ===================================================================== */
function drawCuartelAP(t, o = {}) { drawCuartel(t, o); }
function cuartelGoteras(put_, t, k = 1) { for (const [x, z, sd] of [[-200, 560, 1], [120, 420, 2], [380, 520, 3], [-420, 360, 4]]) { put_(z, () => { cubo(x, 0, z, 'rgb(150,156,160)', { k: 1.6, full: true, water: true }); gotaCae(t + sd * .3, x, CU.Y0 + 30, -26, z, .7 + sd * .1); }); }
  for (const [x, z] of [[0, 600], [-300, 700]]) put_(z + 40, () => charcoLluvia(t, x, z, 120, 26, { col: [60, 90, 96], rain: 0, a: .5 })); }
function mesaRosa(t, op = 0, carta = 1) { box3({ x0: -300, x1: -80, y0: -76, y1: -68, z0: 600, z1: 680 }, { top: [92, 70, 50], front: [70, 52, 36], left: [60, 44, 30], right: [60, 44, 30] }); box3({ x0: -296, x1: -84, y0: -68, y1: 0, z0: 640, z1: 676 }, { front: [64, 48, 32] });
  const dz = op * 50; box3({ x0: -200, x1: -100, y0: -64, y1: -40, z0: 600 - dz, z1: 640 }, { front: [86, 64, 44], top: [40, 30, 22], left: [70, 52, 36], right: [70, 52, 36] }); if (op > .3) for (let i = 0; i < 5; i++) cartaMesa(-150 + (i - 2) * 6, 64 - i * 2, 620 - dz * .5, .7);
  if (carta) cartaMesa(-190, 77, 640, 1); }
function cuartelV2(t, o = {}) { const lv = o.lv ?? 0, off = o.off ?? 0;
  drawCuartelAP(t, { screen: () => (off > .5 ? (g, w, h) => { g.fillStyle = 'rgb(4,6,8)'; g.fillRect(0, 0, w, h); if (Math.floor(t * 9) % 5 === 0 && off < 1) { g.fillStyle = 'rgba(200,240,230,.7)'; g.fillRect(0, h * hsh(Math.floor(t * 9), 2), w, 3); } } : 'logo'), lab: { noJar: true },
    items: put_ => { cuartelGoteras(put_, t);
      /* el agua que entra por las tuberías rotas del techo (en arco) */ if (o.arcs) for (const [x, z] of [[-420, 880], [-120, 890], [300, 880], [520, 860]]) put_(z - 1, () => aguaArco(t, x, CU.Y0 + 40, z, 0, o.arcs, { len: 220, fall: -CU.Y0 - 40, w: 14 }));
      /* lo que flota */ if (lv > 40) { put_(500, () => { const y = -lv + Math.sin(t * 1.3) * 4, p = PJ(-60, y, 520), s = PS(520); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(t * .7) * .3 + .4); ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect(-40 * s, -14 * s, 80 * s, 14 * s); ctx.fillRect(-40 * s, -60 * s, 12 * s, 48 * s); ctx.restore(); });
        for (let i = 0; i < 8; i++) put_(400 + i * 50, () => { const x = -400 + hsh(i, 3) * 800 + Math.sin(t * .4 + i) * 40, z = 360 + hsh(i, 4) * 450, P = poly3([[x - 14, -lv - .5, z - 10], [x + 14, -lv - .5, z - 8], [x + 12, -lv - .5, z + 10], [x - 14, -lv - .5, z + 8]]); if (P) { ctx.fillStyle = 'rgba(230,226,210,.85)'; ctx.fill(P); } }); }
      if (o.coat) put_(600, () => perchero(t, 380, 600, { lv, float: lv > 120 }));
      if (o.items) o.items(put_, t);
      put_(CU.ZF + 2, () => aguaNivel(t, lv, { x0: CU.X0, x1: CU.X1, z0: CU.ZF, z1: CU.ZB }, { col: [30, 96, 104], glow: [[0, 860, '120,220,200']] })); } });
  if (off > 0) tint('10,20,30', .35 * off); }

/* =====================================================================
   AGUA PASADA · LA PRESA DEL NORTE (de noche, en plena tormenta)
   DESDE EL VALLE (drawPresaFuera): el muro de hormigón curvo en z ≈ 4200 (x −3200…3200, coronación a y −1900), tres compuertas
     arriba (x −1100, 0, 1100; 420 de ancho) que se abren (o.gates 0…1) y sueltan cortinas de agua por la cara; el río que baja
     hacia la cámara con el frente de la ola (o.wave = z del frente); montes negros detrás y relámpagos.
   LA CORONACIÓN (drawCorona): el paseo de hormigón de la presa, de z 150 a 760 (y 0), con el pretil del lado del valle en z 760.
     Más allá del pretil, el vacío: el valle a 26 m de caída, el río y, lejos, las luces de Almagre. Sobre el paseo:
     la llave maestra en (−260, 560), la toma del Grifo en (330, 600) (un tubo gordo que sale del suelo), los tornos de las compuertas
     en x ±950 (con cadenas que bajan por el pretil), farolas cada 500 y la caseta de mandos en x 1250 (ventana encendida: Botones).
     o.open (0…1 compuertas abiertas: cortinas de agua bajo el pretil y espuma que sube), o.ice (0…1 hielo en el paseo),
     o.wheel (ángulo de la llave), o.items, o.fx, o.flash
   ===================================================================== */
const PR = { Z: 4200, X0: -3200, X1: 3200, TOP: -1900, GATES: [-1100, 0, 1100], GW: 420, CZ: 760, WHEEL: { x: -260, z: 560, y: 170, R: 120 }, TOMA: { x: 330, z: 600 }, HOUSE: { x: 1250, z: 520 } };
const PRX = {};
function presaPaint() { PRX.face = matConcrete(PR.X1 - PR.X0, -PR.TOP, { seed: 951, c: [130, 134, 138], slab: 160 }); const g = PRX.face.g;
  for (let i = 0; i < 140; i++) { const x = hsh(i, 1) * PRX.face.w, y = hsh(i, 2) * 300, L = 300 + hsh(i, 3) * 1200, gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, 'rgba(40,46,50,.35)'); gr.addColorStop(1, 'rgba(40,46,50,0)'); g.fillStyle = gr; g.fillRect(x, y, 4 + hsh(i, 4) * 10, L); }
  for (let y = 200; y < PRX.face.h; y += 200) { g.fillStyle = 'rgba(30,34,38,.4)'; g.fillRect(0, y, PRX.face.w, 3); }
  g.fillStyle = 'rgb(60,64,68)'; g.font = '120px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('PRESA DEL NORTE · 1951', PRX.face.w / 2, 420);
  texShade(PRX.face, [30, 40, 70], .55);
  PRX.walk = matConcrete(3600, 620, { seed: 952, c: [120, 122, 126], slab: 140 }); texShade(PRX.walk, [30, 40, 70], .5);
  PRX.wall = matConcrete(3600, 120, { seed: 953, c: [130, 132, 136], slab: 60 }); texShade(PRX.wall, [30, 40, 70], .45);
  PRX.mont = presaMontes(); }
function presaMontes() { const c = mk(1600, 400), g = c.getContext('2d'), r = mulberry32(961); for (const [col, y0, amp] of [['rgb(26,30,46)', 220, 140], ['rgb(16,20,32)', 300, 90]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, 400); for (let x = 0; x <= 1600; x += 20) g.lineTo(x, y0 - Math.abs(Math.sin(x * .004 + y0)) * amp - r() * 12); g.lineTo(1600, 400); g.fill(); } return c; }
/* los montes negros sobre el horizonte (en px) */
function montesPx(c) { const hz = toPx(PJ(CAM.x, 0, 1e7))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(c, 0, hz - H * .3, W, H * .3); ctx.restore(); T0(); }
/* el cielo de tormenta con nubes que se mueven y el resplandor del relámpago */
function cieloTormenta(t, fl = 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(mixc([12, 14, 26], [120, 130, 170], fl))); g.addColorStop(1, cssc(mixc([34, 34, 54], [160, 160, 200], fl))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { const x = ((hsh(i, 1) * W * 1.6 + t * 22 * (1 + hsh(i, 2))) % (W * 1.6)) - W * .3, y = H * (.05 + hsh(i, 3) * .3), w = W * (.2 + hsh(i, 4) * .3); ctx.fillStyle = `rgba(${fl > .2 ? '200,210,240' : '40,44,66'},${.4 + .2 * hsh(i, 5)})`; ctx.beginPath(); ctx.ellipse(x, y, w, w * .18, 0, 0, TAU); ctx.fill(); } ctx.restore(); T0(); }
/* ---------- desde el valle ---------- */
function drawPresaFuera(t, o = {}) { lightsBegin(); T0(); const fl = o.flash ?? 0, op = o.gates ?? 0;
  cieloTormenta(t, fl);
  montesPx(PRX.mont);
  /* el valle: laderas oscuras y el cauce del río hacia la cámara */
  { const P = poly3([[-6000, 0, 300], [6000, 0, 300], [6000, 0, PR.Z], [-6000, 0, PR.Z]]); if (P) { ctx.fillStyle = 'rgb(22,26,30)'; ctx.fill(P); } }
  const riv = poly3([[-500, -1, 300], [500, -1, 300], [380, -1, PR.Z], [-380, -1, PR.Z]]); if (riv) { ctx.fillStyle = 'rgb(40,56,70)'; ctx.fill(riv); }
  /* el muro curvo (segmentos en arco) */
  vplane(PRX.face, [PR.X0, PR.Z + 300], [PR.X1, PR.Z + 300], PR.TOP, 0, { n: 1 });
  /* las compuertas: hueco oscuro, la compuerta que sube y la cortina de agua */
  for (const gx of PR.GATES) { const x0 = gx - PR.GW / 2, x1 = gx + PR.GW / 2, z = PR.Z + 299, P = poly3([[x0, PR.TOP + 60, z], [x1, PR.TOP + 60, z], [x1, PR.TOP + 360, z], [x0, PR.TOP + 360, z]]); if (P) { ctx.fillStyle = 'rgb(14,16,20)'; ctx.fill(P); }
    const gy = PR.TOP + 60 - op * 280, G = poly3([[x0, gy, z - 2], [x1, gy, z - 2], [x1, gy + 300, z - 2], [x0, gy + 300, z - 2]]); if (G) { ctx.fillStyle = 'rgb(70,74,80)'; ctx.fill(G); }
    if (op > .02) { const a = PJ(x0, PR.TOP + 360, z - 4), b = PJ(x1, 0, z - 4); ctx.save(); const gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, `rgba(200,230,250,${.85 * op})`); gr.addColorStop(1, `rgba(230,246,255,${.6 * op})`); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      ctx.fillStyle = `rgba(255,255,255,${.5 * op})`; for (let k = 0; k < 14; k++) { const xx = a[0] + (b[0] - a[0]) * hsh(k, gx), ph = (t * 1.4 + hsh(k, 3)) % 1; ctx.fillRect(xx, lerp(a[1], b[1], ph), 2 * U, (b[1] - a[1]) * .12); } ctx.restore(); const m = PJ(gx, -100, z - 60); LGT(m[0], m[1], 900 * PS(z), '190,220,255', .35 * op); } }
  /* la espuma al pie */ if (op > .05) for (let i = 0; i < 40; i++) { const gx = PR.GATES[i % 3], p = PJ(gx + (hsh(i, 1) - .5) * 600, -Math.abs(Math.sin(t * 3 + i)) * 200 * op, PR.Z + 200 - hsh(i, 2) * 300), r = (40 + hsh(i, 3) * 80) * PS(PR.Z) * op; ctx.fillStyle = `rgba(230,240,255,${.25 * op})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); }
  /* la coronación con sus farolas y la caseta de mandos encendida */
  for (let x = PR.X0 + 300; x < PR.X1; x += 600) { const p = PJ(x, PR.TOP - 120, PR.Z + 300); ctx.fillStyle = 'rgba(255,214,150,.95)'; ctx.beginPath(); ctx.arc(p[0], p[1], 3 * PS(PR.Z) * 10, 0, TAU); ctx.fill(); LGT(p[0], p[1], 300 * PS(PR.Z), '255,200,120', .4); }
  { const a = PJ(2200, PR.TOP - 260, PR.Z + 300), b = PJ(2600, PR.TOP, PR.Z + 300); ctx.fillStyle = 'rgb(40,42,48)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const w = PJ(2300, PR.TOP - 180, PR.Z + 299); ctx.fillStyle = 'rgb(255,214,140)'; ctx.fillRect(w[0], w[1], (b[0] - a[0]) * .4, (b[1] - a[1]) * .3); LGT(w[0], w[1], 300 * PS(PR.Z), '255,200,120', .4); }
  /* la ola que baja por el río (frente en z = o.wave) */
  if (o.wave !== undefined && o.wave < PR.Z) { const zf = o.wave, pts = []; for (let x = -1400; x <= 1400; x += 100) pts.push([x, -Math.max(0, 260 - Math.abs(x) * .15) * (o.waveH ?? 1), zf + Math.sin(x * .01 + t * 4) * 40]); const P = poly3(pts.concat([[1400, 0, PR.Z], [-1400, 0, PR.Z]])); if (P) { ctx.fillStyle = 'rgba(70,110,140,.95)'; ctx.fill(P); }
    ctx.strokeStyle = 'rgba(240,250,255,.9)'; ctx.lineWidth = Math.max(2, 8 * PS(zf)); ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(...q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
  if (o.items) { o.items(put, t); flush(); }
  if (o.fx) o.fx(t);
  lightsComp(0); }
/* ---------- en la coronación ---------- */
function presaFarola(t, x, z, fl) { const a = PJ(x, -380, z), b = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgb(30,32,36)'; ctx.fillRect(a[0] - 3 * s, a[1], 6 * s, b[1] - a[1]); ctx.fillStyle = 'rgba(255,214,150,.95)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], 12 * s, 6 * s, 0, 0, TAU); ctx.fill(); LGT(a[0], a[1] + 10 * s, 420 * s, '255,196,120', .45 * (1 - fl * .5)); const f = PJ(x, 0, z); LGT(f[0], f[1], 300 * s, '255,196,120', .22); }
function presaTorno(t, x, z, op) { box3({ x0: x - 110, x1: x + 110, y0: -170, y1: 0, z0: z - 60, z1: z + 60 }, { front: [76, 80, 86], top: [100, 104, 110], left: [56, 60, 66], right: [56, 60, 66] }); const c = PJ(x, -110, z - 61), s = PS(z), R = 60 * s, a = t * op * 2;
  ctx.fillStyle = 'rgb(150,60,44)'; ctx.beginPath(); for (let i = 0; i < 24; i++) { const an = a + i / 24 * TAU, r = i % 2 ? R : R * .86; ctx.lineTo(c[0] + Math.cos(an) * r, c[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(60,60,64)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * .3, 0, TAU); ctx.fill();
  const ch0 = PJ(x + 40, -40, z - 61), ch1 = PJ(x + 40, 40, PR.CZ + 10); ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.setLineDash([3 * s, 2 * s]); ctx.lineDashOffset = -t * op * 30 * s; ctx.beginPath(); ctx.moveTo(ch0[0], ch0[1]); ctx.lineTo(ch1[0], ch1[1]); ctx.stroke(); ctx.setLineDash([]); }
function presaToma(t, x, z) { const a = PJ(x, -120, z), b = PJ(x, 0, z), s = PS(z), w = 70 * s, g = ctx.createLinearGradient(a[0] - w, 0, a[0] + w, 0); g.addColorStop(0, 'rgb(110,90,50)'); g.addColorStop(.3, 'rgb(200,160,80)'); g.addColorStop(1, 'rgb(60,44,24)'); ctx.fillStyle = g; ctx.fillRect(a[0] - w, a[1], 2 * w, b[1] - a[1]); ctx.fillStyle = 'rgb(90,70,36)'; ctx.fillRect(a[0] - w * 1.25, a[1] - 8 * s, w * 2.5, 16 * s); }
function presaCaseta(t, o = {}) { const H_ = PR.HOUSE; box3({ x0: H_.x - 160, x1: H_.x + 160, y0: -300, y1: 0, z0: H_.z - 120, z1: H_.z + 120 }, { front: [96, 98, 104], left: [70, 72, 78], top: [80, 82, 88] }); const w = poly3([[H_.x - 130, -230, H_.z - 121], [H_.x - 10, -230, H_.z - 121], [H_.x - 10, -130, H_.z - 121], [H_.x - 130, -130, H_.z - 121]]); if (w) { ctx.fillStyle = o.alarm ? (Math.floor(t * 4) % 2 ? 'rgb(255,90,80)' : 'rgb(255,200,140)') : 'rgb(255,214,150)'; ctx.fill(w); }
  const c = PJ(H_.x - 70, -180, H_.z - 121); LGT(c[0], c[1], 260 * PS(H_.z), o.alarm ? '255,90,80' : '255,200,140', .45); const d = poly3([[H_.x + 40, -210, H_.z - 121], [H_.x + 120, -210, H_.z - 121], [H_.x + 120, 0, H_.z - 121], [H_.x + 40, 0, H_.z - 121]]); if (d) { ctx.fillStyle = 'rgb(50,52,58)'; ctx.fill(d); }
  const p = PJ(H_.x, -300, H_.z - 121), s = PS(H_.z); ctx.fillStyle = 'rgb(220,214,196)'; ctx.font = `${Math.max(3, 20 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('SALA DE MANDOS', p[0], p[1] - 6 * s); }
function drawCorona(t, o = {}) { lightsBegin(); T0(); const fl = o.flash ?? 0, op = o.open ?? 0;
  cieloTormenta(t, fl);
  /* el valle allá abajo: laderas, el río (crecido si las compuertas abren) y las luces de Almagre a lo lejos */
  montesPx(PRX.mont);
  { const P = poly3([[-30000, 2600, 2000], [30000, 2600, 2000], [30000, 2600, 40000], [-30000, 2600, 40000]]); if (P) { ctx.fillStyle = 'rgb(16,18,24)'; ctx.fill(P); } const R = poly3([[-600 - op * 500, 2599, 1200], [600 + op * 500, 2599, 1200], [300 + op * 600, 2599, 40000], [-300 - op * 600, 2599, 40000]]); if (R) { ctx.fillStyle = cssc(mixc([40, 56, 70], [120, 160, 190], op)); ctx.fill(R); } }
  for (let i = 0; i < 70; i++) { const x = (hsh(i, 1) - .5) * 9000, z = 26000 + hsh(i, 2) * 8000, p = PJ(x, 2590, z), on = (o.townOff ?? 0) < hsh(i, 3); if (!on) continue; ctx.fillStyle = `rgba(255,${200 + (i % 3) * 15},140,${.6 + .4 * Math.sin(t * 2 + i)})`; ctx.fillRect(p[0], p[1], 2, 2); }
  /* las cortinas de agua de las compuertas, cayendo bajo el pretil */
  if (op > .02) for (const gx of [-950, 950]) { const a = PJ(gx - 150, 60, PR.CZ + 60), b = PJ(gx + 150, 2600, PR.CZ + 300); ctx.save(); const gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, `rgba(210,236,255,${.8 * op})`); gr.addColorStop(1, `rgba(230,246,255,${.15 * op})`); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); }
  /* el paseo, el pretil (y su canto), y el borde */
  hplane(PRX.walk, -1800, 1800, 150, PR.CZ, 0);
  vplane(PRX.wall, [-1800, PR.CZ], [1800, PR.CZ], -100, 0); { const P = poly3([[-1800, -100, PR.CZ], [1800, -100, PR.CZ], [1800, -100, PR.CZ + 30], [-1800, -100, PR.CZ + 30]]); if (P) { ctx.fillStyle = 'rgb(150,152,156)'; ctx.fill(P); } }
  /* el hielo de Témpano en el paseo */ if ((o.ice ?? 0) > 0) { const P = poly3([[-1800, -1, 150], [1800, -1, 150], [1800, -1, PR.CZ], [-1800, -1, PR.CZ]]); if (P) { ctx.fillStyle = `rgba(200,230,250,${.45 * o.ice})`; ctx.fill(P); } }
  /* el agua que salta sobre el pretil (espuma) */ if (op > .1) put(PR.CZ + 10, () => { for (let i = 0; i < 40; i++) { const gx = i % 2 ? -950 : 950, ph = (t * 1.2 + hsh(i, 1)) % 1, p = PJ(gx + (hsh(i, 2) - .5) * 400, -100 - ph * 300 * op, PR.CZ + 20), r = (10 + ph * 40) * PS(PR.CZ); ctx.fillStyle = `rgba(230,240,255,${.5 * (1 - ph) * op})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } });
  for (const x of [-1500, -500, 500, 1500]) put(PR.CZ - 10, () => presaFarola(t, x, PR.CZ - 10, fl));
  for (const x of [-950, 950]) put(PR.CZ - 60, () => presaTorno(t, x, PR.CZ - 60, op));
  put(PR.TOMA.z, () => presaToma(t, PR.TOMA.x, PR.TOMA.z));
  put(PR.HOUSE.z - 120, () => presaCaseta(t, o));
  put(PR.WHEEL.z, () => llaveMaestra(t, PR.WHEEL.x, PR.WHEEL.y, PR.WHEEL.z, PR.WHEEL.R, o.wheel ?? 0, { ice: (o.ice ?? 0) > .5 }));
  for (const [x, z, rx, rz] of [[-700, 300, 200, 50], [200, 420, 260, 50], [900, 260, 160, 40]]) put(z + 50, () => charcoLluvia(t, x, z, rx, rz, { glow: [255, 196, 120], rain: o.rain ?? 1 }));
  if (o.items) o.items(put, t);
  flush();
  salpicaduras(t, { x0: -1800, x1: 1800, z0: 200, z1: PR.CZ }, o.rain ?? 1, { n: 80 });
  if (o.fx) o.fx(t);
  tint('80,90,140', .3); lightsComp(0); }

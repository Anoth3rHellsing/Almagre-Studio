/* =====================================================================
   FRECUENCIA MEDIALUNA · CIUDAD REJILLA (de noche, lloviendo)
   Todo igual: torres grises con ventanas en cuadrícula, carteles de Sinergia, paraguas grises.
   Planta (cm): acera z 500…760 (Lola en 600) · calzada z 760…1100 · fachadas z 1300 · torres medias z 3200 (la de Radio Chicle
   en x 0, con la cabina rosa arriba del todo, a 42 m) · horizonte de torres en z 9000 · marquesina del autobús en x 1400
   ===================================================================== */
const RJ = { ZW: 600, ZR0: 760, ZR1: 1100, ZF: 1300, ZM: 3200, TOWER: { x: 0, top: -4400, win: [-120, 120, -4280, -4150] }, STOP: { x: 1400, z: 580 } };
const RJX = {};
/* una torre gris de oficinas: retícula de ventanas, alguna encendida en blanco frío; o.pink = la ventana de la radio */
function paintTower(w, h, seed, o = {}) {
  const S = spr([-w / 2, -h, w / 2, 0], o.d ?? .25), g = S.g, r = mulberry32(seed);
  const base = o.c ?? [96, 100, 108]; g.fillStyle = cssc(base); g.fillRect(-w / 2, -h, w, h); g.fillStyle = cssc(base.map(v => v * .8)); g.fillRect(w / 2 - w * .12, -h, w * .12, h);
  const cw = o.cw ?? 60, ch = o.ch ?? 70;
  for (let y = -h + 40; y < -60; y += ch) for (let x = -w / 2 + 20; x < w / 2 - 30; x += cw) { const lit = r() < (o.lit ?? .12); g.fillStyle = lit ? `rgba(220,232,240,${.5 + r() * .4})` : 'rgb(46,52,62)'; g.fillRect(x, y, cw - 18, ch - 22); }
  if (o.pink) { const [x0, x1, y0, y1] = o.pink; g.fillStyle = 'rgb(255,150,200)'; g.fillRect(x0, y0 + h * 0, x1 - x0, y1 - y0); g.fillStyle = 'rgba(255,90,160,.35)'; g.fillRect(x0 - 30, y0 - 20, x1 - x0 + 60, y1 - y0 + 40); }
  if (o.antenna) { g.strokeStyle = 'rgb(70,74,80)'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, -h); g.lineTo(0, -h - 320); g.stroke(); g.fillStyle = 'rgb(255,60,60)'; g.beginPath(); g.arc(0, -h - 320, 14, 0, TAU); g.fill(); }
  return S;
}
function paintBillboard(lines, w = 900, h = 320) {
  const S = spr([-w / 2, -h, w / 2, 0], .8), g = S.g; g.fillStyle = 'rgb(40,44,50)'; g.fillRect(-w / 2, -h, w, h); g.fillStyle = 'rgb(214,200,170)'; g.fillRect(-w / 2 + 14, -h + 14, w - 28, h - 28);
  g.fillStyle = 'rgb(80,78,74)'; g.textAlign = 'center'; g.font = `${h * .32}px "Bebas Neue", sans-serif`; g.fillText(lines[0], 0, -h * .58); g.font = `600 ${h * .14}px "Josefin Sans", sans-serif`; g.fillText(lines[1], 0, -h * .3); return S;
}
function paintShelter() {   /* la marquesina: estructura gris, vidrio, banco y el anuncio «MERCADOS 24 H» */
  const S = spr([-220, -250, 220, 2], 2), g = S.g; g.fillStyle = 'rgb(70,74,80)'; g.fillRect(-210, -250, 420, 16); for (const x of [-206, 196]) g.fillRect(x, -250, 10, 250);
  g.fillStyle = 'rgba(180,200,220,.18)'; g.fillRect(-196, -234, 392, 200); g.fillStyle = 'rgb(60,64,70)'; g.fillRect(-150, -66, 300, 10); g.fillRect(-140, -56, 8, 56); g.fillRect(132, -56, 8, 56);
  g.fillStyle = 'rgb(214,200,170)'; g.fillRect(110, -230, 80, 150); g.fillStyle = 'rgb(80,78,74)'; g.font = '30px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('MERCADOS', 150, -186); g.fillText('24 H', 150, -150); g.font = '600 13px "Josefin Sans", sans-serif'; g.fillText('Sinergia Radio', 150, -110);
  return S;
}
function rejillaPaint() {
  RJX.far = Array.from({ length: 5 }, (_, i) => paintTower(700 + i * 60, 3800 + (i % 3) * 900, 700 + i, { lit: .05, c: [70, 76, 88], d: .12 }));
  RJX.mid = Array.from({ length: 4 }, (_, i) => paintTower(900, 3600 + (i % 2) * 600, 720 + i, { lit: .08, c: [86, 90, 100], d: .14 }));
  RJX.radio = paintTower(900, 4400, 730, { lit: .03, c: [90, 94, 104], d: .16, pink: RJ.TOWER.win, antenna: true });
  RJX.bill = paintBillboard(['LA PRODUCTIVIDAD ES FELICIDAD', 'SINERGIA S.A. · Ciudad Rejilla']); RJX.bill2 = paintBillboard(['SONREÍR NO COTIZA', 'Sinergia S.A. · Mercados 24 h'], 700, 260);
  RJX.walk = matConcrete(1200, 300, { seed: 750, c: [120, 122, 126], slab: 100 }); RJX.road = matAsphalt(1200, 340, { seed: 751 });
  /* la acera: losas con las manchas de humedad que no se secan nunca, chicles y una rejilla de alcorque; la calzada, con el bacheo */
  texDesgaste(RJX.walk, { manchas: 10, manchaR: 50, manchaCol: [60, 66, 84], rozaduras: { y: 120, h: 80, n: 60 }, seed: 752 });
  { const g = RJX.walk.g; for (const x of [260, 860]) { g.fillStyle = 'rgb(46,48,54)'; g.fillRect(x, 40, 50, 24); g.fillStyle = 'rgb(84,86,92)'; for (let k = 0; k < 8; k++) g.fillRect(x + 3 + k * 6, 42, 2.4, 20); g.strokeStyle = 'rgb(30,30,34)'; g.lineWidth = 1.4; g.strokeRect(x, 40, 50, 24); } }
  texDesgaste(RJX.road, { manchas: 8, manchaR: 70, manchaCol: [50, 54, 66], seed: 753 });
  for (const T of [RJX.walk, RJX.road]) texShade(T, [70, 80, 110], .45);
  /* el bordillo de granito: piezas de 100 cm con su junta, el canto gastado y el verdín (la cara y el canto) */
  RJX.curb = (() => { const T = tex(1200, 24, 1.2), g = T.g, r = mulberry32(754); g.fillStyle = 'rgb(60,62,68)'; g.fillRect(0, 0, 1200, 24);
    for (let x = 0; x < 1200; x += 100) { const c = shc([132, 134, 140], (r() - .5) * .12); g.fillStyle = cssc(c); g.fillRect(x + 1, 0, 98, 24); for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(${r() < .5 ? '40,40,46' : '220,222,230'},${r() * .35})`; g.fillRect(x + 1 + r() * 97, r() * 24, .8, .8); } }
    g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, 0, 1200, 1.4); texDesgaste(T, { mugre: 10, mugreA: .4, mugreCol: [60, 80, 60], seed: 755 }); texShade(T, [70, 80, 110], .4); return T; })();
  RJX.shelter = paintShelter();
}
/* un transeúnte gris con paraguas (becario) que cruza sin mirar */
const WALKERS_RJ = Array.from({ length: 14 }, (_, i) => ({ x0: -2400 + i * 520 + hsh(i, 1) * 300, z: 680 + hsh(i, 2) * 70, dir: hsh(i, 3) < .5 ? 1 : -1, v: 90 + hsh(i, 4) * 40 }));
function walkerRJ(N, t) {
  const span = 6400, x = ((N.x0 + N.dir * N.v * t) % span + span) % span - 3000, z = N.z, s = PS(z);
  if (Math.abs(x - CAM.x) > 2200) return;
  pxDraw('becario', walk(t + N.x0, .3), x, 0, z, { flip: N.dir < 0 });
  const p = PJ(x, -86, z); ctx.fillStyle = 'rgb(54,58,64)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 46 * s, 18 * s, 0, PI, 0); ctx.fill(); ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] + 30 * s); ctx.stroke();
}
function streetLampRJ(x, z, t) {
  const s = PS(z), k = parpadeo(t, x * .01 + 3, 'fluor');
  cil3([x, 0, z], [x, -24, z], 6, [60, 64, 70], { shine: .6 }); cil3([x, -24, z], [x, -420, z], 3.4, [64, 68, 76], { shine: .9 }); cil3([x, -418, z], [x + 62, -420, z], 2.2, [64, 68, 76], { shine: .8 });
  const top = PJ(x + 60, -420, z); ctx.fillStyle = 'rgb(54,58,64)'; ctx.fillRect(top[0] - 24 * s, top[1] - 4 * s, 48 * s, 6 * s); ctx.fillStyle = cssc(mixc([120, 126, 140], [236, 244, 255], k)); ctx.fillRect(top[0] - 20 * s, top[1] + 2 * s, 40 * s, 3 * s);
  /* el charco de luz en la acera mojada va en la capa de luces (a media resolución), no en un cono: siete farolas a la vez pesaban */
  LGT(top[0], top[1] + 200 * s, 380 * s, '190,210,255', .4 * k); { const f = PJ(x + 60, 0, z); LGT(f[0], f[1], 170 * s, '190,208,255', .3 * k); }
}
function drawRejilla(t, o = {}) {
  lightsBegin(); T0();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, 'rgb(20,24,34)'); sk.addColorStop(.6, 'rgb(46,52,66)'); sk.addColorStop(1, 'rgb(70,76,92)'); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  for (let k = -4; k <= 4; k++) { const S = RJX.far[(k + 20) % 5]; bill(S, k * 1600 + 300, 0, 9000); if ((t * .8 + k * .37) % 1.6 < .8) { const p = PJ(k * 1600 + 300, S.box[1] - 20, 9000); ctx.fillStyle = 'rgb(255,60,50)'; ctx.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3); LGT(p[0], p[1], 40, '255,50,40', .6); } }
  ctx.fillStyle = 'rgba(80,88,104,.45)'; ctx.fillRect(-SW, -1200, SW * 2, 2400);   // la neblina de la lluvia sobre lo lejano
  for (let k = -3; k <= 3; k++) { if (k === 0) continue; const S = RJX.mid[(k + 12) % 4]; bill(S, k * 1150, 0, RJ.ZM); if ((t * .7 + k * .29) % 1.4 < .7) { const p = PJ(k * 1150, S.box[1] - 10, RJ.ZM); ctx.fillStyle = 'rgb(255,60,50)'; ctx.fillRect(p[0] - 2, p[1] - 2, 4, 4); LGT(p[0], p[1], 60, '255,50,40', .7); } }
  bill(RJX.radio, RJ.TOWER.x, 0, RJ.ZM);
  { const p = PJ(0, (RJ.TOWER.win[2] + RJ.TOWER.win[3]) / 2, RJ.ZM); LGT(p[0], p[1], 600 * PS(RJ.ZM), '255,120,190', o.pinkOff ? 0 : .9);
    if (o.lolaWin) { const c = Math.max(1, Math.round(3.1 * PS(RJ.ZM) * U * 1.6)), q = toPx(PJ(30, RJ.TOWER.win[3], RJ.ZM)), b = Math.floor(t * 132 / 60) % 2; pxBlit(silLola(b), q[0], q[1] - b * c, c, { flip: b === 1 }); } }
  bill(RJX.bill, -1500, -1700, RJ.ZM - 100); { const p = PJ(-1500, -1860, RJ.ZM - 100); LGT(p[0], p[1], 900 * PS(RJ.ZM), '220,230,255', .45); }
  ctx.fillStyle = 'rgba(80,88,104,.3)'; ctx.fillRect(-SW, -1200, SW * 2, 2400);
  /* la primera fila: bloques de oficinas con interiores de verdad (26_ciudad.js), un letrero de cotizaciones y el cartel */
  rejillaFacades(t);
  for (const B of AVE.rj) if (B.i % 3 === 1) put(RJ.ZF - 26, () => rjTicker(t + B.i * 3, B.x + 40, B.x + B.w - 40, -B.GH - 14, RJ.ZF - 26));
  put(RJ.ZF - 30, () => { bill(RJX.bill2, 600, -1000, RJ.ZF - 30); const p = PJ(600, -1130, RJ.ZF - 30); LGT(p[0], p[1], 520 * PS(RJ.ZF), '220,230,255', .5); });
  /* suelo: acera del fondo, calzada, acera de delante */
  for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) { const a = k * 1200, b = a + 1200; hplane(RJX.walk, a, b, RJ.ZR1, RJ.ZF, 0); hplane(RJX.road, a, b, RJ.ZR0, RJ.ZR1, 8); hplane(RJX.walk, a, b, 150, RJ.ZR0, 0); }
  /* los bordillos de granito (el canto y, enfrente, la cara que da a la calzada), el agua que corre por la cuneta y una tapa de alcantarilla con vaho */
  for (let k = Math.floor((CAM.x - 4000) / 1200); k * 1200 < CAM.x + 4000; k++) { const a = k * 1200, b = a + 1200; hplane(RJX.curb, a, b, RJ.ZR0 - 22, RJ.ZR0, -.4); hplane(RJX.curb, a, b, RJ.ZR1, RJ.ZR1 + 22, -.4); vplane(RJX.curb, [a, RJ.ZR1], [b, RJ.ZR1], 0, 8, { v0: .3 }); }
  { ctx.save(); ctx.globalCompositeOperation = 'screen'; const z = RJ.ZR0 + 10, x0 = CAM.x - 2600; ctx.strokeStyle = 'rgba(190,206,240,.28)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * PS(z)); ctx.beginPath(); for (let i = 0; i < 46; i++) { const x = x0 + ((hsh(i, 1) * 5200 + t * (90 + hsh(i, 2) * 60)) % 5200), p = PJ(x, 7.6, z), q = PJ(x + 30 + hsh(i, 3) * 40, 7.6, z + 4); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); }
  { const mx = 260, mz = 930, P = poly3(Array.from({ length: 18 }, (_, k) => { const an = k / 18 * TAU; return [mx + Math.cos(an) * 34, 7.5, mz + Math.sin(an) * 30]; })); if (P) { ctx.fillStyle = 'rgb(44,46,52)'; ctx.fill(P); ctx.strokeStyle = 'rgba(160,170,190,.35)'; ctx.lineWidth = Math.max(.6 / U, 1.4 * PS(mz)); ctx.stroke(P); for (let k = -2; k <= 2; k++) { const a = PJ(mx - 26, 7.4, mz + k * 9), b = PJ(mx + 26, 7.4, mz + k * 9); ctx.strokeStyle = 'rgba(20,20,24,.6)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
  /* charcos: el cielo y las torres reflejadas (bandas) */
  /* charcos de la lluvia: reflejan las torres (la de la radio con su ventana rosa), las farolas, los faros y a quien pase (o.refl) */
  { const mir = () => { for (let k = -3; k <= 3; k++) if (k) billMirror(RJX.mid[(k + 12) % 4], k * 1150, RJ.ZM, .5); billMirror(RJX.radio, RJ.TOWER.x, RJ.ZM, .6); if (!o.pinkOff) { const q = PJ(0, -(RJ.TOWER.win[2] + RJ.TOWER.win[3]) / 2, RJ.ZM), r = 380 * PS(RJ.ZM), g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); g.addColorStop(0, 'rgba(255,120,190,.75)'); g.addColorStop(1, 'rgba(255,120,190,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); } },
      lamps = []; for (let k = Math.floor((CAM.x - 3000) / 900); k * 900 < CAM.x + 3000; k++) lamps.push([k * 900 + 360, 410, 520, [220, 230, 255]]);
    for (const [x, z, w] of [[-320, 575, 190], [520, 690, 230], [1100, 570, 170], [2000, 690, 200], [-1700, 580, 200], [2900, 660, 160], [60, 578, 130]]) charcoPx(t, [x, z, w, w * .3], { sky: [[50, 56, 76], [90, 96, 120]], mirror: mir, lights: lamps, refl: o.refl, rain: 1, glint: .25, wet: .45 }); }
  rjCrossing(t, -1300);
  for (let k = Math.floor((CAM.x - 3000) / 900); k * 900 < CAM.x + 3000; k++) put(520, () => { rjCone(k * 900 + 300, 520); streetLampRJ(k * 900 + 300, 520, t); });
  put(740, () => rjSemaforo(t, -1080, 740));
  for (const C of RJ_CARS) put(C.lane ? 1010 : 850, () => rjCar(C, t));
  put(RJ.STOP.z + 40, () => { const X = RJ.STOP.x, Z = RJ.STOP.z + 40; for (const dx of [-201, 201]) sombraContacto(X + dx - 6, X + dx + 6, Z - 6, Z + 6, { r: 8, a: .45 }); sombraContacto(X - 150, X + 150, Z - 14, Z + 4, { r: 10, a: .35 });
    bill(RJX.shelter, X, 0, Z);
    /* el vidrio de la marquesina: el cielo de la calle y una banda de brillo, en un solo degradado (reflejoVidrio entero pesaba con la cámara cerca) */
    { const P = poly3([[X - 196, -234, Z - 1], [X + 106, -234, Z - 1], [X + 106, -34, Z - 1], [X - 196, -34, Z - 1]]); if (P) { const a = PJ(X - 196, -234, Z), b = PJ(X + 106, -34, Z), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
      g.addColorStop(0, 'rgba(150,164,196,.22)'); g.addColorStop(.3, 'rgba(150,164,196,.08)'); g.addColorStop(.35, 'rgba(255,255,255,.14)'); g.addColorStop(.4, 'rgba(150,164,196,.06)'); g.addColorStop(1, 'rgba(110,120,150,.12)'); ctx.fillStyle = g; ctx.fill(P); } } });
  put(940, () => humoSube(t, 260, 4, 930, { n: 8, per: 4, h: 150, r: 40, wx: 70, col: [170, 180, 200], a: .18, seed: 11 }));
  if (!o.noWalkers) for (const N of WALKERS_RJ) put(N.z, () => walkerRJ(N, t));
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}
/* Lola bailando en la ventana, en silueta oscura sobre el rosa */
const SILL = [];
function silLola(b) { if (SILL[b]) return SILL[b]; const c = elencoCanvas('lola', { sing: b === 1, phones: true }), s = mk(c.width, c.height), g = s.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(60,20,50)'; g.fillRect(0, 0, s.width, s.height); s.foot = c.foot; return SILL[b] = s; }
/* la caja de discos que lleva Lola (delante de ella, a la altura de la panza) */
function recordBox(x, y, z, t, o = {}) {
  const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(176,126,80)'; ctx.fillRect(p[0] - 22 * s, p[1] - 20 * s, 44 * s, 22 * s); ctx.fillStyle = 'rgb(150,104,62)'; ctx.fillRect(p[0] - 22 * s, p[1] - 20 * s, 44 * s, 4 * s);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = ['rgb(236,120,168)', 'rgb(60,60,70)', 'rgb(250,214,80)', 'rgb(110,200,240)'][i]; ctx.fillRect(p[0] - 18 * s + i * 9 * s, p[1] - 30 * s, 8 * s, 12 * s); }
  if (o.label !== false) { ctx.fillStyle = 'rgb(60,40,30)'; ctx.font = `700 ${Math.max(3, 5 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.fillText('LOLA · discos', p[0], p[1] - 6 * s); }
}

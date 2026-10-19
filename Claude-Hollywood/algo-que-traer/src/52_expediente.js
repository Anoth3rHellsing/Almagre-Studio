/* =====================================================================
   ALGO QUE TRAER · EXPEDIENTE A.G.U.A. · EL CASO DE LA MONEDA (el microcapítulo de Ramiro Lagos)
   la cortinilla, el cuartel, las pistas (Molienda, la Reserva, el quiosco, el tablero), la rueda de sospechosos,
   la persecución por la Ribera (por detrás de Tito, que no se entera), la captura con agua en el puente y el caso cerrado
   ===================================================================== */
const EX = { A: 132.0, CU: 136.0, PI: 160.0, RU: 188.0, PE: 212.0, CI: 228.0, OUT: 234.4, END: 238.0 };
const SPYF = { spy: true, feet: true };
/* =========================== LA CORTINILLA =========================== */
function sceneCortinillaAgua(t) { cortinilla(t, EX.A, EX.CU + .3, 'MIENTRAS TANTO...', ['EXPEDIENTE A.G.U.A.', 'EL CASO DE LA MONEDA'], 'agua'); }
/* =========================== EL CUARTEL =========================== */
const CQ = { DROP: [136.3, 136.9], OUT: [137.4, 138.6], LIST: 143.4, COIN: 148.2, LAB: 152.6, END: 160.0 };
const ROSA_X = { x: -150, z: 760 }, TET_X = { x: 470, z: 744 };
function scrRobos(t) { return (g, w, h) => {
  g.textAlign = 'left'; g.fillStyle = 'rgb(255,110,90)'; g.font = '700 16px "Space Mono", monospace'; g.fillText('DESAPARECIDO ESTA SEMANA', 20, 20);
  const items = [['EL MOLINILLO DE VALERIA', 'molinillo'], ['LA REGADERA DE HORTENSIA', 'regadera'], ['EL ACORDEÓN DEL QUIOSCO', 'acordeon']];
  items.forEach(([s, kind], i) => { if (t < CQ.LIST + .4 + i * 1.1) return; const y = 50 + i * 42; g.fillStyle = 'rgba(120,230,210,.2)'; g.fillRect(16, y - 4, w - 32, 36);
    g.save(); g.translate(48, y + 14); g.fillStyle = kind === 'molinillo' ? 'rgb(176,120,80)' : kind === 'regadera' ? 'rgb(90,160,110)' : 'rgb(200,50,60)'; g.fillRect(-14, -12, 28, 24); g.restore();
    g.fillStyle = 'rgb(170,230,220)'; g.font = '700 14px "Space Mono", monospace'; g.fillText(s, 80, y + 18); g.fillStyle = 'rgb(255,214,110)'; g.fillText('+ 1 MONEDA', w - 150, y + 18); }); }; }
function scrMoneda(t) { return (g, w, h) => { const u = t - CQ.COIN, r = 56; g.save(); g.translate(w / 2, h / 2 - 6); g.scale(Math.abs(Math.cos(u * 2.4)) * .9 + .1, 1); g.fillStyle = 'rgb(214,168,60)'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.fillStyle = 'rgb(250,214,110)'; g.beginPath(); g.arc(0, 0, r * .84, 0, TAU); g.fill();
  g.fillStyle = 'rgb(170,120,40)'; g.font = '700 54px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 0, 4); g.restore(); g.fillStyle = 'rgb(255,214,110)'; g.font = '700 14px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('UN ALMADÓLAR · EN CADA ESCENA DEL ROBO', w / 2, h - 12); }; }
function screenX(t) { return t < CQ.LIST ? 'logo' : t < CQ.COIN ? scrRobos(t) : t < CQ.LAB ? scrMoneda(t) : 'logo'; }
function ramiroCU(t) {
  if (t < CQ.DROP[1]) return { x: CU.TUBE.x, y: lerp(320, 0, Math.pow(seg(t, EX.CU, CQ.DROP[1]), 2)), z: CU.TUBE.z, f: { ...SPYF, wide: true }, tube: true };
  if (t < CQ.OUT[0]) return { x: CU.TUBE.x, y: 0, z: CU.TUBE.z, f: { ...SPYF, quack: win(t, 138.0, 138.4) }, tube: true };
  if (t < CQ.OUT[1]) { const u = seg(t, CQ.OUT[0], CQ.OUT[1]); return { x: lerp(CU.TUBE.x, -330, u), y: 0, z: lerp(CU.TUBE.z, 660, u), f: { ...SPYF, ...waddle(t) } }; }
  if (t < CQ.LAB) return { x: -330, y: 0, z: 660, f: { ...SPYF, shades: win(t, 151.0, 152.6), blink: blinkAt(t, 1) } };
  const u = seg(t, CQ.LAB, CQ.LAB + 1.2); return { x: lerp(-330, 300, u), y: 0, z: lerp(660, 612, u), f: { ...SPYF, ...(u > 0 && u < 1 ? waddle(t) : { blink: blinkAt(t, 1), quack: win(t, 158.0, 158.5) }) } };
}
function camCU(t) {
  const tube = fr(CU.TUBE.x, CU.TUBE.z, 1.8, -130, 0, 120), rosa = fr(ROSA_X.x, ROSA_X.z, 2.6, -48, 30, -40), duck = fr(-330, 660, 3.0, -22, 20, 10), scr = fr(-20, CU.ZB, 1.5, -200, -10), lab = fr(380, 680, 2.2, -36, 30), table = fr(360, 690, 3.2, -70, 40, -10);
  if (t < CQ.OUT[0]) return tube;
  if (t < 139.6) return camKeys(t, [[CQ.OUT[0], { x: -200, y: -150, zoom: 1.0, ty: 20 }], [139.6, fr(-240, 700, 2.0, -60, 30)]]);
  if (t < CQ.LIST) return rosa;
  if (t < 151.0) return camKeys(t, [[CQ.LIST, scr], [151.0, push(scr, 1.08)]]);
  if (t < CQ.LAB) return push(duck, 1.12);
  if (t < 154.0) return lab;
  if (t < 158.0) return table;
  return camKeys(t, [[158.0, fr(250, 660, 1.4, -120, 10)], [CQ.END, push(fr(250, 660, 1.4, -120, 10), 1.08)]]);
}
function sceneCuartelX(t) {
  SOL.on = 0; camSet(camCU(t)); fill('#0c1414');
  const R = ramiroCU(t);
  drawCuartel(t, { screen: screenX, lab: { noJar: true },
    items: put_ => {
      actor(put_, 'rosa', { blink: blinkAt(t, 4), happy: win(t, 151.0, 152.6) }, ROSA_X.x, 0, ROSA_X.z, { flip: true, h: 96 });
      actor(put_, 'tetera', { blink: blinkAt(t, 6), happy: t > 157 }, TET_X.x, 0, TET_X.z, { flip: true, h: 67 });
      put_(CU.LAB.z1 - 1, () => { lupa(t, 320, -CU.LAB.top, 680, { rot: -1.3, k: 1.3 }); manguera(430, -CU.LAB.top + 6, 680); if (t > 154) { const p = toPx(PJ(330, CU.LAB.top - 30, 680)); if (Math.floor(t * 3) % 2) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,255,220,.9)'; ctx.fillRect(p[0] - 4 * U, p[1] - 1, 8 * U, 2); ctx.fillRect(p[0] - 1, p[1] - 4 * U, 2, 8 * U); ctx.restore(); T0(); } } });
      put_(R.z - .5, () => { if (!R.tube) pxShadow('ramiro', R.x, R.z, R.y, { w: 12 }); pxDraw('ramiro', R.f, R.x, R.y, R.z); posMark('ramiro', R.x, R.y, R.z, 40); });
    } });
  grade([214, 236, 236]); postFx(t, { tone: [224, 246, 240], vig: .66 });
  bigWord('¡PLOF!', t, CQ.DROP[1], CQ.DROP[1] + .8, '#f3ead6', { y: .3, size: 70, dx: -.12 });
}
/* =========================== LAS PISTAS =========================== */
const PIS = { MOL: [160.0, 168.0], RES: [168.0, 176.0], KIO: [176.0, 182.0], TAB: [182.0, 188.0] };
function scenePistaMolienda(t) {
  const C = MO.CT, cam = camKeys(t, [[PIS.MOL[0], fr(260, 720, 2.4, -150, 40)], [164.4, fr(300, 700, 3.6, -120, 50)], [PIS.MOL[1], fr(300, 700, 4.0, -120, 50)]]);
  SOL.on = 0; camSet(cam); fill('#2a1c14');
  drawCafe(t, { noGrinder: true, custo: [[-470, 470, 0, true, 'mateo'], [600, 830, 1, false, 'ines']], bulbs: 1,
    items: put_ => {
      put_(729, () => { huellas([300, 735], [470, 760], 3, .7); moneda(t, 330, 105, 728, 1.1); });
      actor(put_, 'valeria', { sad: true, blink: blinkAt(t, 2), talk: win(t, 161.4, 163.6) }, 420, 105, 736, { flip: true, h: 80 });
      const rx = lerp(120, 250, seg(t, 160.6, 162.0)); actor(put_, 'ramiro', { ...SPYF, ...(t < 162 ? waddle(t) : {}), blink: blinkAt(t, 1) }, rx, 105, 700, { h: 40 });
      if (t > 162.6) put_(699, () => lupa(t, rx + 50, 150, 699, { k: 1.4, rot: -.4 }));
    } });
  grade([255, 236, 214]); postFx(t, { tone: [255, 230, 200], vig: .6 });
}
function scenePistaReserva(t) {
  const Cn = RSV.CORNER, cam = camKeys(t, [[PIS.RES[0], fr(Cn.x - 120, Cn.z + 40, 2.4, -60, 40)], [172.0, fr(Cn.x - 140, Cn.z + 20, 3.4, -40, 50)], [PIS.RES[1], fr(Cn.x - 140, Cn.z + 20, 3.6, -40, 50)]]);
  SOL.on = 0; camSet(cam); fill('#a8c4b0');
  drawReserva(t, { ren: 1,
    items: put_ => {
      actor(put_, 'hortensia', { sad: true, blink: blinkAt(t, 5), talk: win(t, 169.2, 171.0) }, Cn.x, 0, Cn.z + 20, { flip: true, h: 96 });
      put_(Cn.z - 31, () => { envoltorio(Cn.x - 160, 0, Cn.z - 30, .4); huellas([Cn.x - 60, Cn.z - 40], [Cn.x - 400, Cn.z - 120], 4, .6); });
      const rx = lerp(Cn.x - 420, Cn.x - 230, seg(t, 168.4, 170.4)); actor(put_, 'ramiro', { ...SPYF, ...(t < 170.4 ? waddle(t) : {}), blink: blinkAt(t, 1) }, rx, 0, Cn.z - 50, { h: 40 });
      if (t > 171.6) put_(Cn.z - 51, () => lupa(t, rx + 46, 40, Cn.z - 51, { k: 1.4, rot: -.3 }));
    } });
  postFx(t, { tone: [246, 255, 240], vig: .55 });
}
function scenePistaKiosco(t) {
  const K = PZ.KI, cam = camKeys(t, [[PIS.KIO[0], fr(K.x + 300, K.z - 400, 1.5, -150, 40)], [PIS.KIO[1], fr(K.x + 420, K.z - 460, 1.9, -100, 50)]]);
  SOL.on = 0; camSet(cam); fill('#a8c4d8');
  drawPlaza(t, { ren: 1, water: 1, night: 0, hour: 15,
    items: put_ => {
      put_(K.z - 300, () => { huellas([K.x + 200, K.z - 300], [K.x + 1400, K.z - 520], 8, .7); moneda(t, K.x + 260, 0, K.z - 310, 1.2); });
      actor(put_, 'ramiro', { ...SPYF, ...(t < 179.4 ? waddle(t) : {}), shades: t > 180.6, blink: blinkAt(t, 1) }, lerp(K.x + 120, K.x + 380, seg(t, 176.4, 179.4)), 0, K.z - 360, { h: 40 });
    } });
  postFx(t, { tone: [255, 246, 232], vig: .55 });
}
function scenePistas(t) { if (t < PIS.RES[0]) scenePistaMolienda(t); else if (t < PIS.KIO[0]) scenePistaReserva(t); else if (t < PIS.TAB[0]) scenePistaKiosco(t); else tableroPistas(t, PIS.TAB[0], PIS.TAB[1] + .4); }
/* =========================== LA RUEDA DE SOSPECHOSOS =========================== */
const RU = { WALK: [188.6, 198.4], STOP: 198.4, PULL: [203.4, 204.2], RUN: 208.6, END: 212.0 };
const LINE = { z: 720, fermin: -560, baron: -200, beige: 160, tarifa: 560 };
function ramiroRU(t) { const R = route(t, [[RU.WALK[0], -820, 520], [190.6, -560, 520], [193.0, -560, 520], [193.4, -200, 520], [195.6, -200, 520], [196.0, 160, 520], [198.0, 160, 520], [RU.STOP, 470, 540], [RU.RUN, 470, 540], [RU.END, 900, 560]]); return R; }
function camRU(t) {
  const wide = fr(0, 760, .78, -150, 40), duck = x => fr(x, 540, 3.6, -30, 50), sus = x => fr(x, LINE.z, 2.6, -90, 40), reveal = fr(LINE.tarifa - 20, LINE.z, 2.0, -110, 40);
  if (t < 190.8) return camKeys(t, [[RU.A ?? EX.RU, push(wide, .95)], [190.8, wide]]);
  if (t < 193.4) return sus(LINE.fermin);
  if (t < 195.8) return fr(LINE.baron, LINE.z, 2.4, -220, 30);
  if (t < 198.4) return sus(LINE.beige);
  if (t < 200.8) return duck(470);
  if (t < 203.4) return camKeys(t, [[200.8, reveal], [203.4, push(reveal, 1.06)]]);
  if (t < 208.6) return shake(push(reveal, 1.12), t, win(t, 204.4, 205.2) ? .7 : 0);
  return camKeys(t, [[208.6, wide], [RU.END, push(wide, 1.04)]]);
}
function sceneRueda(t) {
  SOL.on = 0; camSet(camRU(t)); fill('#3a3050');
  const R = ramiroRU(t), pull = seg(t, RU.PULL[0], RU.PULL[1]), run = seg(t, RU.RUN, RU.END);
  drawPlaza(t, { ren: 1, water: 1, night: .6, lit: .7, hour: 19.6,
    items: put_ => {
      put_(LINE.z + 120, () => { const a = PJ(-900, -2, LINE.z + 60), b = PJ(900, -2, LINE.z + 60); ctx.strokeStyle = 'rgba(250,240,200,.7)'; ctx.lineWidth = Math.max(1, 4 * PS(LINE.z)); ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]); });
      actor(put_, 'fermin', { worry: true, sweat: true, wide: win(t, 190.8, 192.4), mouthO: win(t, 190.8, 191.8), blink: blinkAt(t, 3) }, LINE.fermin + trem(t, 1), 0, LINE.z, { h: 60 });
      put_(LINE.z, () => baronDraw(t, LINE.baron, 140, LINE.z, { happy: true, blink: blinkAt(t, 5) }, { jet: .35, jetLen: 120 }));
      actor(put_, 'beige', { party: true, laugh: win(t, 195.8, 198.0), blink: blinkAt(t, 7) }, LINE.beige, 0, LINE.z, { h: 120 });
      const tx = LINE.tarifa + run * 1400; actor(put_, 'tarifa', { ...(run > 0 ? walk(t, .1) : {}), blink: t < RU.PULL[0] && blinkAt(t, 8), angry: t > RU.PULL[1], talk: win(t, 204.4, 208.4) && Math.floor(t * 8) % 2 === 0, wide: win(t, RU.PULL[0], RU.PULL[1] + .2) }, tx, 0, LINE.z, { h: 180, flip: run > 0 ? false : true });
      put_(LINE.z - 7, () => disfrazTarifa(t, LINE.tarifa, LINE.z, 1 - pull, -pull * 260 + pull * pull * 200));
      actor(put_, 'ramiro', { ...SPYF, ...(R.moving ? waddle(t) : {}), angry: win(t, 200.8, 203.4) || t > RU.RUN, blink: blinkAt(t, 1), quack: win(t, 209.6, 210.2) }, R.x, 0, R.z, { flip: R.dir < 0, h: 40 });
      if (win(t, RU.STOP + .3, RU.PULL[0])) put_(R.z - 1, () => lupa(t, R.x + 46, 60, R.z - 1, { k: 1.4, rot: -.5 }));
    } });
  postFx(t, { tone: [236, 224, 255], vig: .62 });
  bigWord('¡ZAS!', t, RU.PULL[0], RU.PULL[0] + .7, '#ffd84a', { y: .26, size: 70, dx: .15 });
}
/* =========================== LA PERSECUCIÓN Y LA CAPTURA =========================== */
const PE = { TITO: 216.6, BRIDGE: 219.6, SPRAY: [222.0, 223.6], BROKE: 223.0, SPIT: 223.6, END: 228.0 };
const BR_X = -1770;
function tarifaPE(t) {
  if (t < PE.BRIDGE) { const R = route(t, [[EX.PE, 2200, 980], [214.4, 380, 850], [215.6, -160, 1170], [217.4, -900, 1180], [PE.BRIDGE, BR_X, 1300]]); return { x: R.x, y: 0, z: R.z, run: true, flip: false }; }
  const z = lerp(1300, 1760, sm(seg(t, PE.BRIDGE, 221.4))); return { x: BR_X, y: -oriBridgeY(z), z, run: t < 221.4, flip: false };
}
function ramiroPE(t) {
  if (t < PE.BRIDGE + .6) { const R = route(t, [[EX.PE + .8, 2200, 960], [215.2, 380, 830], [216.4, -160, 1150], [218.2, -900, 1160], [PE.BRIDGE + .6, BR_X, 1290]]); return { x: R.x, y: 0, z: R.z, run: true }; }
  return { x: BR_X, y: -oriBridgeY(1340), z: 1340, run: false };
}
function camPE(t) {
  const wide = frh(-200, 1000, 1.0, -120, 60, -260, 100), titoC = frc(ORI.BENCH.x + 40, ORI.BENCH.z - 70, 3.2, -60, 60, 0, 300), bridge = frh(BR_X, 1700, 1.3, -120, 40, -230, 1000), splash = frc(BR_X, 1760, 2.6, -160, 40, 0, 900);
  if (t < 215.6) return camKeys(t, [[EX.PE, frh(800, 1000, 1.0, -120, 60, -260, 100)], [215.6, wide]]);
  if (t < 218.6) return titoC;
  if (t < PE.SPRAY[0]) return camKeys(t, [[218.6, bridge], [PE.SPRAY[0], push(bridge, 1.08)]]);
  if (t < 225.8) return shake(splash, t, win(t, PE.SPRAY[0], PE.SPRAY[0] + .6) ? .7 : win(t, PE.SPIT, PE.SPIT + 1.6) ? .3 : 0);
  return camKeys(t, [[225.8, splash], [PE.END, push(splash, 1.06)]]);
}
function scenePersecucion(t) {
  SOL.on = 0; camSet(camPE(t)); fill('#d09070');
  const T = tarifaPE(t), R = ramiroPE(t), wet = t > PE.SPRAY[0] + .2, broke = t > PE.BROKE;
  drawRibera(t, { hour: 19.0, fish: false, smoke: .4, plums: .45, scarves: 6, birdhouses: 6, hung: 3, lanterns: { n: 0 },
    items: put_ => {
      /* Tito clava casitas con la radio puesta: no se entera de nada */
      const B = ORI.BENCH; actor(put_, 'tito', { happy: true, talk: win(t, PE.TITO, PE.TITO + 1.4) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 1) }, B.x + 40, 0, B.z - 70, { flip: false });
      put_(B.z - 72, () => { martillo(t, B.x + 80, 110, B.z - 72); radioPx(t, B.x - 60, 86, B.z - 20, true); notas(t, B.x - 40, 150, B.z - 20, 3); });
      actor(put_, 'tarifa', { ...(T.run ? walk(t, .09) : {}), angry: !wet, wide: win(t, PE.SPRAY[0], PE.BROKE), wet, broken: broke, flicker: wet && !broke && Math.floor(t * 12) % 2 === 0, empty: t > PE.SPIT + 2, talk: win(t, 228.6, 230) }, T.x, T.y, T.z, { flip: T.flip, h: 180 });
      actor(put_, 'ramiro', { ...SPYF, ...(R.run ? waddle(t, .1) : {}), angry: t < PE.SPRAY[1], shades: t > 224.6, blink: blinkAt(t, 1) }, R.x, R.y, R.z, { h: 40 });
      if (t > 220.4 && t < PE.SPRAY[1] + .4) put_(R.z - 1, () => manguera(R.x + 34, R.y + 26, R.z - 1));
      if (t > PE.SPIT) put_(T.z - 25, () => escupe(t, PE.SPIT, T.x, T.y + 20, T.z, z => -oriBridgeY(z)));
    },
    fx: t2 => {
      if (win(t2, PE.SPRAY[0], PE.SPRAY[1])) { const k = Math.min(1, (t2 - PE.SPRAY[0]) / .15) * Math.min(1, (PE.SPRAY[1] - t2) / .3), A = toPx(PJ(R.x + 46, -(R.y + 26), R.z - 1)), Bp = toPx(PJ(T.x, -(T.y + 100), T.z)); chorro(t2, A, Bp, k); }
      if (t2 > PE.SPRAY[0] + .4 && t2 < PE.SPIT + 2.6) { const p = toPx(PJ(T.x + 40, -(T.y + 150), T.z)); chispas(t2, p[0], p[1], 12, 1); }
    } });
  postFx(t, { tone: [255, 220, 200], vig: .6 });
  bigWord('¡SPLASH!', t, PE.SPRAY[0] + .1, PE.SPRAY[0] + 1.0, '#9fe0ff', { y: .24, size: 66 });
  bigWord('¡CLONC!', t, PE.SPIT + .6, PE.SPIT + 1.4, '#ffd84a', { y: .3, size: 72, dx: .14 });
}
/* =========================== CASO CERRADO =========================== */
function sceneCasoCerrado(t) {
  if (t < EX.OUT) { scenePersecucion(t); if (t > 232.6) selloCerrado(t, 232.6); return; }
  cortinilla(t, EX.OUT, EX.END + .3, '', ['MIENTRAS TANTO,', 'EN LA RIBERA...'], 'ribera');
}

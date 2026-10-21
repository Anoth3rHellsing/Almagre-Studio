/* =====================================================================
   EL JURAMENTO ROTO · III · LA SEGUNDA LUNA: Ofelia cae en el patio nevado, llega la carta de Lucio (y Pábilo la quema),
   el entrenamiento del escudo doble en el gran salón y la víspera en la torre («Fría por fuera…»)
   ===================================================================== */
/* =========================== EL PATIO: OFELIA CAE =========================== */
const SL = { A: 100.0, WALK: [100.0, 103.2], FALL: 103.4, UP: [111.4, 112.4], LETTER: [117.4, 119.6], INS: [120.0, 125.8], BURN: [126.4, 128.0], END: 134.0 };
const SL_P = { candela: -330, ofelia: -80, pabilo: 170, z: 1100 };
const SL_EST = [['vela1', -1100, 2000, 0], ['vela2', -980, 2080, 1], ['vela3', -400, 2150, 0], ['vela4', 300, 2120, 1], ['vela5', 420, 2050, 0], ['vela6', 1050, 1950, 1], ['vela7', 1180, 2010, 0], ['vela8', -1250, 1500, 0]];
function camSL(t) { const wide = fcm(lerp(-450, -100, sm(seg(t, ...SL.WALK))), 1100, 1.7, -100, 70, 0, 200), three = fcm(-80, 1100, 2.6, -60, 60, 0, 400), two = fcm(40, 1100, 3.4, -55, 60, 0, 600), pab = fcm(90, 1100, 3.6, -60, 50, 0, 600);
  if (t < SL.FALL) return wide; if (t < 112.4) return shake(three, t, win(t, SL.FALL, SL.FALL + .3) ? .6 : 0); if (t < SL.LETTER[0]) return two; if (t < SL.INS[0]) return three; return camKeys(t, [[SL.INS[1], pab], [SL.END, push(pab, 1.06)]]); }
function scenePatio3(t) {
  if (t >= SL.INS[0] && t < SL.INS[1]) return insertoCarta(t, SL.INS[0], [['En la última luna,', -250, -170, 50], ['en el porche de Velilla.', -250, -96, 50], ['Los tres.', -250, -22, 50], ['O ella pagará por todos.', -250, 60, 50], ['—L.', 140, 150, 50]], { dur: 3.6, delay: .3 });
  SOL.on = 0; camSet(camSL(t)); fill('#101828');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, w = seg(t, ...SL.WALK), dx = lerp(-380, 0, sm(w)), down = t > SL.FALL && t < SL.UP[1], upU = seg(t, ...SL.UP), burn = seg(t, ...SL.BURN), let_ = seg(t, ...SL.LETTER);
  const C = SL_P.candela + dx, O = SL_P.ofelia + dx, P = SL_P.pabilo + dx, Z = SL_P.z, walking = w > 0 && w < 1;
  drawPatio(t, { hour: 21.6, snow: 1, fall: .35, torches: 1, banners: true, moon: { x: 1600, y: -9000, r: 46, col: [196, 236, 196] }, wind: .2,
    items: put_ => {
      for (const [id, x, z, f] of SL_EST) actor(put_, id, { fk: .7, blink: blinkAt(t, x * .01), wide: win(t, SL.FALL, SL.FALL + 4), talk: !win(t, SL.FALL, 112) && Math.floor(t * 3 + x) % 5 === 0 }, x, 0, z, { flip: !!f, noMark: true });
      actor(put_, 'candela', { fk: .65, thread: true, ...(walking ? walk(t, .3) : {}), wide: win(t, SL.FALL, 106), angry: win(t, 106.2, 108.6), sad: win(t, 108.6, 117), talk: talk(106.2, 108.4) || talk(128.0, 129.6) || talk(132.0, 133.2), happy: t > 131.6, blink: blinkAt(t, 2) }, C, 0, Z, {});
      if (down) put_(Z - .3, () => { tumbadoPx('ofelia', { mark: true, hurt: t < 108, sad: t > 108, talk: talk(109.4, 111.2), blink: blinkAt(t, 7) }, O, 0, Z, { side: 1, noMark: false }); });
      else actor(put_, 'ofelia', { mark: t > SL.FALL, ...(walking ? walk(t + .12, .3) : {}), wide: win(t, 102.2, SL.FALL), talk: talk(101.0, 102.8) || talk(115.2, 117.0), sad: win(t, upU, 120), hurt: upU > 0 && upU < 1, blink: blinkAt(t, 7) }, O, 0, Z, { rot: -.19, sq: upU > 0 && upU < 1 ? lerp(.7, 1, upU) : 1 });
      actor(put_, 'pabilo', { ...PV3, fk: burn > 0 && burn < 1 ? 1.6 : .8, thread: true, ...(walking ? walk(t + .06, .3) : {}), wide: win(t, SL.FALL, 105.6) || win(t, let_ > 0 ? SL.LETTER[0] : 999, SL.INS[0]), talk: talk(104.0, 105.0) || talk(112.6, 114.2) || talk(130.4, 131.4), angry: t > SL.INS[1], blink: blinkAt(t, 5) }, P, 0, Z, { flip: t > SL.FALL && t < SL.LETTER[0] });
      /* la carta: baja revoloteando desde el cielo hasta la mano de Pábilo; luego arde en verde */
      if (t > SL.LETTER[0] && burn < 1) put_(Z - 6, () => { const u = sm(let_), x = lerp(P + 900, P + 50, u), y = lerp(700, 70, u) + Math.sin(t * 5) * 8 * (1 - u); cartaMundo(t, x, y, Z - 6, Math.sin(t * 3) * .4 * (1 - u), burn, { seal: true }); });
    },
    fx: t2 => {
      hiloRojo(t2, [[C, 8, Z], [-3200, 30, 3000]], .7, { sag: 30 }); hiloRojo(t2, [[P, 8, Z], [-3000, 30, 3400]], .7, { sag: 30 });
      if (t2 > SL.FALL - .6 && t2 < SL.FALL + 1.2) { const u = seg(t2, SL.FALL - .6, SL.FALL); venaVerde(t2, [-3000, 30, 3400], [P, 8, Z], u * 1.2, 1, { sag: 30, len: .15 }); if (u >= 1) { const a = PJ(P, -8, Z), b = PJ(O, -8, Z); ctx.strokeStyle = `rgba(90,255,130,${1 - seg(t2, SL.FALL, SL.FALL + 1.2)})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
      if (down || win(t2, SL.FALL, 112)) { const c = PJ(O, -20, Z); LGF(c[0], c[1], 90 * PS(Z), '230,40,60', .5 + .3 * Math.sin(t2 * 6)); if (t2 < 106) maldicion(t2, O, 30, Z, 1 - seg(t2, 104.6, 106), 40); }
      if (burn > 0 && burn < 1) { const c = PJ(P + 50, -70, Z - 6); LGF(c[0], c[1], 140 * PS(Z), '110,240,140', 1 - burn * .5); motas(t2, P + 50, 70, Z - 6, 14, burn, '120,255,150', 40); }
    } });
  postFx(t, { tone: [220, 228, 255], vig: .6 });
}
/* =========================== EL ENTRENAMIENTO: EL ESCUDO DOBLE =========================== */
const EN = { A: 134.0, B1: [135.4, 136.3], POP: 136.3, BACK: [136.3, 137.2], B2: [151.0, 152.0], WALL: 151.4, BOUNCE: [152.0, 153.2], END: 160.0 };
const EN_P = { candela: [-440, 1000], pabilo: [-240, 1000], ofelia: [520, 1050] };
function camEN(t) { const wide = fcm(20, 1020, 1.6, -120, 70, 0, 200), two = fcm(-340, 1000, 3.0, -60, 60, 0, 400), of = fcm(520, 1050, 3.4, -55, 60, 0, 500), tc = fcm(-340, 1000, 3.6, -55, 60, 0, 550);
  if (t < 138.0) return shake(wide, t, win(t, EN.POP, EN.POP + .3) ? .7 : 0); if (t < 142.4) return two; if (t < 147.2) return of; if (t < EN.B2[0]) return tc; if (t < 154.0) return shake(fcm(-200, 1000, 2.3, -90, 70, 0, 350), t, win(t, EN.WALL + .5, EN.WALL + .8) ? .4 : 0); if (t < 156.2) return of; return camKeys(t, [[156.2, two], [EN.END, push(two, 1.08)]]); }
function sceneEntreno(t) {
  SOL.on = 0; camSet(camEN(t)); fill('#14100c');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, back = Math.sin(seg(t, ...EN.BACK) * PI), [cx, cz] = EN_P.candela, [px, pz] = EN_P.pabilo, [ox, oz] = EN_P.ofelia, sh1 = win(t, 135.6, EN.POP) ? 1 : 0, sh2 = win(t, EN.WALL, 154.4) ? 1 - seg(t, 153.6, 154.4) : 0;
  drawSalon(t, { mode: 'gran', hour: 16.4, tables: false, candles: .3, fanal: { k: .5 }, fire: .5,
    items: put_ => {
      actor(put_, 'candela', { fk: .8, thread: true, hurt: back > .2, angry: win(t, 137.4, 142.4), happy: t > 149.4, talk: talk(138.0, 139.8) || talk(149.4, 150.6) || talk(151.2, 152.0) || talk(158.0, 159.4), blink: blinkAt(t, 2) }, cx - back * 70, hop(back, 24), cz, {});
      actor(put_, 'pabilo', { ...PV3, fk: .8, thread: true, hurt: back > .2, angry: win(t, 137.4, 142.4), happy: t > 147.4, talk: talk(140.0, 141.8) || talk(147.4, 148.8) || talk(156.4, 157.6), blink: blinkAt(t, 5) }, px - back * 60, hop(back, 24), pz, {});
      actor(put_, 'ofelia', { talk: talk(135.0, 135.6) || talk(142.6, 144.4) || talk(145.0, 146.8) || talk(154.0, 155.2), happy: t > 153, blink: blinkAt(t, 7) }, ox, 0, oz, { rot: -.19, flip: true });
      for (const [id, x, z, house] of [['candela', cx, cz, 'brasa'], ['pabilo', px, pz, 'verdin']]) put_(z - 4, () => { const aim = win(t, 135.2, EN.POP + .3) || win(t, EN.WALL - .2, 153.6) ? [ox, 60] : null, wp = wandPose(id, x - back * 60, 0, z, 1, t, aim); varita(t, wp.x, wp.y, wp.z, wp.a, house, { glow: aim ? 1 : 0, ribbon: id === 'pabilo' ? false : undefined }); });
      put_(oz - 4, () => { const aim = win(t, 134.8, EN.B1[0] + .2) || win(t, 150.4, EN.B2[0] + .2) ? [cx, 60] : null, wp = wandPose('ofelia', ox, 0, oz, -1, t, aim); varita(t, wp.x, wp.y, wp.z, wp.a, 'verdin', { glow: aim ? 1 : 0 }); });
    },
    fx: t2 => {
      /* el primer intento: dos escudos que se pisan y revientan */
      if (sh1) { muralla(t2, cx + 110, 60, cz, 90, '255,150,60', 1, 0); muralla(t2, px + 110, 60, pz, 90, '110,240,140', 1, 0); }
      if (win(t2, ...EN.B1)) bola(t2, [ox - 40, 60, oz], [px + 110, 60, pz], seg(t2, ...EN.B1), '255,214,120', 1, 9);
      if (win(t2, EN.POP, EN.POP + .5)) { choque(t2, [(cx + px) / 2 + 110, 60, cz], '255,150,60', '110,240,140', 1 - seg(t2, EN.POP, EN.POP + .5)); motas(t2, (cx + px) / 2 + 110, 60, cz, 20, seg(t2, EN.POP, EN.POP + .5), '255,214,160', 80); }
      /* el segundo: un solo escudo, mitad rojo y mitad verde, que se vuelve de oro */
      if (sh2 > .01) { const g = seg(t2, EN.WALL, EN.WALL + .6); muralla(t2, (cx + px) / 2 + 140, 70, cz, 150, g < 1 ? '255,190,90' : '255,214,110', sh2, win(t2, EN.B2[1], EN.B2[1] + .3) ? 1 : 0); }
      if (win(t2, ...EN.B2)) bola(t2, [ox - 40, 70, oz], [(cx + px) / 2 + 150, 70, cz], seg(t2, ...EN.B2), '255,214,120', 1.2, 14);
      if (win(t2, ...EN.BOUNCE)) bola(t2, [(cx + px) / 2 + 150, 70, cz], [300, 900, 1600], seg(t2, ...EN.BOUNCE), '255,214,120', 1, 12);
      hiloRojo(t2, [[cx - back * 70, 8, cz], [-3000, 30, 2600]], .6, { sag: 20 }); hiloRojo(t2, [[px - back * 60, 8, pz], [-3000, 30, 3000]], .6, { sag: 20 });
    } });
  postFx(t, { tone: [255, 246, 232], vig: .55 });
}
/* =========================== LA VÍSPERA EN LA TORRE =========================== */
const VI = { A: 160.0, CAN: [177.2, 181.2], END: 184.0 };
function camVI(t) { const wide = fcm(0, 1450, 1.7, -130, 70, 0, 300), two = fcm(0, 1450, 3.3, -55, 60, 0, 700), can = fcm(-420, 1700, 3.0, -70, 60, 0, 900);
  if (t < 165.6) return camKeys(t, [[VI.A, wide], [165.6, push(wide, 1.1)]]); if (t < VI.CAN[0]) return camKeys(t, [[165.6, two], [VI.CAN[0], push(two, 1.08)]]); if (t < VI.CAN[1]) return can; return camKeys(t, [[VI.CAN[1], push(wide, 1.05)], [VI.END, push(wide, 1.12)]]); }
function sceneVispera(t) {
  SOL.on = 0; camSet(camVI(t)); fill('#0c1020');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, cin = win(t, VI.CAN[0] + .2, VI.CAN[1] - .3);
  drawTorre(t, { hour: 23, moon: { x: 300, y: -9600, r: 66, col: [214, 236, 210] }, snow: .3,
    items: put_ => {
      actor(put_, 'pabilo', { ...PV3, fk: .7, thread: true, sad: win(t, 162, 170), happy: t > 176.4, talk: talk(162.0, 163.8) || talk(165.0, 166.6) || talk(170.4, 172.6) || talk(176.4, 178.0), blink: blinkAt(t, 5) }, -80, 0, 1450, {});
      actor(put_, 'ofelia', { mark: true, talk: talk(167.6, 169.4) || talk(173.4, 175.6), smirk: win(t, 173.4, 176), happy: t > 176, blink: blinkAt(t, 7) }, 80, 0, 1450, { rot: -.19, flip: true });
      if (cin) actor(put_, 'candela', { fk: .6, thread: true, happy: t > 178.4, talk: talk(178.6, 180.2), blink: blinkAt(t, 2) }, -420, 0, 1600, { flip: t > 179.6 });
    },
    fx: t2 => { hiloRojo(t2, [[-80, 8, 1450], [-3200, 30, 3000]], .6, { sag: 30 }); const c = PJ(80, -46, 1450); LGF(c[0], c[1], 40 * PS(1450), '230,40,60', .5 + .3 * Math.sin(t2 * 5)); } });
  postFx(t, { tone: [222, 230, 255], vig: .6 });
}

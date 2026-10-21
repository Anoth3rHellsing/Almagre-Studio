/* =====================================================================
   EL JURAMENTO ROTO · III · LA ÚLTIMA LUNA: el porche nevado (Lucio espera sentado; la luna verde; Ofelia cae; Candela tira del hilo
   y se lleva la maldición, que le quita la magia), el perdón (los hilos de oro; el Soplo sube a la luna; Lucio no huye),
   la primavera (una cerilla y una llama pequeña, pero suya) y el «Fin»
   ===================================================================== */
const UL_P = { candela: [-200, 960], pabilo: [-430, 900], ofelia: [-640, 930], lucio: [0, 36, 1190] };
/* =========================== EL PORCHE: LA ÚLTIMA LUNA =========================== */
const UL = { A: 184.0, WALK: [184.0, 188.6], MOON: [199.6, 201.4], V1: [201.0, 202.8], V2: [202.8, 203.4], FALL: 203.4, GRAB: 206.0, R1: [209.0, 209.8], R2: [209.8, 210.6], R3: [210.6, 211.6], IN: 211.6, BLACK: [212.0, 214.0], GOLD: [214.0, 218.4], DOWN: 216.0, UP: [222.0, 223.6], END: 236.0 };
const moonUL = (t, g) => ({ x: 400, y: -17500, r: 70, col: mixc([236, 240, 246], [130, 240, 150], g) });
function camUL(t) { const wide = fcm(-230, 1000, 1.6, -110, 90, 0, 250), luc = fcm(0, 1190, 3.4, -95, 60, 0, 600), can = fcm(-200, 960, 3.6, -60, 60, 0, 500), sky = fr(-100, 1900, .7, -500, 60), three = fcm(-330, 960, 2.2, -70, 60, 0, 300), pab = fcm(-400, 920, 3.2, -60, 60, 0, 500);
  if (t < 189.4) return camKeys(t, [[UL.A, push(wide, .96)], [189.4, wide]]); if (t < 191.8) return luc; if (t < 194.4) return can; if (t < UL.MOON[0]) return luc; if (t < UL.V1[0]) return sky;
  if (t < UL.GRAB) return shake(three, t, win(t, UL.FALL, UL.FALL + .3) ? .6 : 0); if (t < UL.R1[0]) return can; if (t < UL.IN) return three; if (t < 219.0) return shake(can, t, win(t, UL.IN, UL.BLACK[1]) ? .5 : 0); if (t < 222.0) return can;
  if (t < 232.2) return camKeys(t, [[222.0, three], [232.2, push(three, 1.05)]]); return pab; }
function sceneUltima(t) {
  SOL.on = 0; camSet(camUL(t)); fill('#101828');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, w = seg(t, ...UL.WALK), walking = w > 0 && w < 1, g = seg(t, ...UL.MOON), [cx0, cz] = UL_P.candela, [px0, pz] = UL_P.pabilo, [ox0, oz] = UL_P.ofelia, [lx, ly, lz] = UL_P.lucio;
  const cx = lerp(cx0 - 900, cx0, sm(w)), px = lerp(px0 - 900, px0, sm(w)), ox = lerp(ox0 - 900, ox0, sm(w)), oDown = t > UL.FALL && t < UL.UP[1], oUp = seg(t, ...UL.UP), cDown = t > UL.DOWN, black = seg(t, ...UL.BLACK), gold = seg(t, ...UL.GOLD);
  const cFlame = t < UL.BLACK[0] ? {} : t < UL.GOLD[0] ? { flame: 'negro' } : { flame: 'off', smoke: t < 222 };
  drawPorche(t, { hour: 22.6, old: 1, snow: 1, fall: .25, lamp: 0, lampBurst: 1, lit: 0, moon: moonUL(t, g), wind: .3,
    items: put_ => {
      if (!cDown) actor(put_, 'candela', { fk: .7, thread: true, ...cFlame, ...(walking ? walk(t, .3) : {}), talk: talk(192.0, 193.8) || talk(206.0, 207.6) || talk(208.0, 209.2), angry: win(t, 205.6, UL.IN), hurt: win(t, UL.IN, UL.DOWN), wide: win(t, UL.FALL, 205.6), blink: blinkAt(t, 2) }, cx, 0, cz, {});
      else put_(cz - .3, () => tumbadoPx('candela', { thread: t < 251, ...cFlame, fk: 0, sad: t < 219.6, happy: t > 219.6, talk: talk(220.0, 221.4), blink: blinkAt(t, 2) }, cx - 20, 0, cz, { side: -1, noMark: false }));
      actor(put_, 'pabilo', { ...PV3, fk: .8, thread: true, ...(walking ? walk(t + .06, .3) : {}), angry: win(t, 199.6, 201), wide: win(t, UL.FALL, 206) || win(t, UL.DOWN, 219), sad: t > 224, talk: talk(199.6, 201.0) || talk(204.2, 205.2) || talk(226.0, 228.0), blink: blinkAt(t, 5) }, px, 0, pz, { flip: win(t, UL.FALL, UL.GRAB) });
      if (oDown) put_(oz - .3, () => tumbadoPx('ofelia', { mark: true, hurt: true, blink: blinkAt(t, 7) }, ox, 0, oz, { side: 1 }));
      else actor(put_, 'ofelia', { mark: t > 186, ...(walking ? walk(t + .12, .3) : {}), wide: win(t, 201.0, UL.FALL), talk: talk(202.0, 203.0) || talk(223.0, 224.2) || talk(229.0, 231.4), sad: t > 223, hurt: oUp > 0 && oUp < 1, blink: blinkAt(t, 7) }, ox, 0, oz, { rot: -.19, sq: oUp > 0 && oUp < 1 ? lerp(.7, 1, oUp) : 1 });
      actor(put_, 'lucio', { fk: .6, thread: true, lidded: t < 194.4, sad: win(t, 194.4, 199.6), wide: t > UL.FALL, talk: talk(189.6, 191.2) || talk(194.6, 196.8) || talk(197.4, 199.0) || talk(215.0, 217.0) || talk(217.6, 219.4), blink: blinkAt(t, 4) }, lx, ly, lz, { flip: true });
    },
    fx: t2 => {
      const C = cDown ? [cx - 20, 8, cz] : [cx, 8, cz], P = [px, 8, pz], O = [ox, 8, oz], L = [lx, ly + 8, lz], tug = win(t2, UL.GRAB, UL.IN);
      hiloRojo(t2, [L, C], (tug ? 1.6 : 1) * (1 - .3 * black), { sag: tug ? 0 : 8, tense: tug, tug }); hiloRojo(t2, [L, P], 1, { sag: 8 });
      /* la cinta verde Pábilo–Ofelia (cuando la maldición la usa de puente) */
      if (t2 > UL.V2[0] - .2 && t2 < UL.R1[1] + .4) { const a = PJ(P[0], -P[1], P[2]), b = PJ(O[0], -O[1], O[2]); ctx.strokeStyle = 'rgba(60,200,100,.8)'; ctx.lineWidth = Math.max(1, 3 * PS(pz)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 10 * PS(pz), b[0], b[1]); ctx.stroke(); }
      /* la vena: de Lucio a Pábilo, por la cinta hasta Ofelia… */
      if (win(t2, UL.V1[0], UL.V1[1] + .3)) venaVerde(t2, L, P, seg(t2, ...UL.V1) * 1.2, 1, { sag: 8, len: .3 });
      if (win(t2, UL.V2[0], UL.V2[1] + .2)) venaVerde(t2, P, O, seg(t2, ...UL.V2) * 1.2, 1, { sag: 0, len: .4 });
      if (oDown && t2 < UL.R1[0]) maldicion(t2, O[0], 40, O[2], 1, 50);
      /* …y de vuelta, cuando Candela tira: de Ofelia a Pábilo, a Lucio y a Candela */
      if (win(t2, UL.R1[0], UL.R1[1] + .2)) venaVerde(t2, O, P, seg(t2, ...UL.R1) * 1.2, 1, { sag: 0, len: .4 });
      if (win(t2, UL.R2[0], UL.R2[1] + .2)) venaVerde(t2, P, L, seg(t2, ...UL.R2) * 1.2, 1, { sag: 8, len: .3 });
      if (win(t2, UL.R3[0], UL.R3[1] + .2)) venaVerde(t2, L, C, seg(t2, ...UL.R3) * 1.2, 1.2, { sag: 0, tense: true, len: .3 });
      if (win(t2, UL.IN, UL.GOLD[0] + .6)) maldicion(t2, C[0], 50, C[2], 1 - seg(t2, UL.GOLD[0], UL.GOLD[0] + .6), 46);
      /* la magia de Candela se va en motas de oro */
      if (gold > 0 && gold < 1) { motas(t2, C[0], 60, C[2], 40, gold, '255,220,120', 70); const c = PJ(C[0], -60, C[2]); LGF(c[0], c[1], 160 * PS(cz), '255,214,120', .8 * (1 - gold)); }
      /* el Soplo, ya sin nadie a quien llevarse, queda flotando sobre los hilos */
      if (t2 > UL.GOLD[0] + .4) { const k = seg(t2, UL.GOLD[0] + .4, UL.GOLD[0] + 1.6); maldicion(t2, -100 + Math.sin(t2 * .7) * 30, 220 + Math.sin(t2 * 1.1) * 10, 1060, k, 70); }
    } });
  postFx(t, { tone: [220, 228, 255], vig: .65 });
}
/* =========================== EL PERDÓN =========================== */
const PE = { A: 236.0, WALK: [236.0, 238.8], STAND: [236.4, 237.4], BOW: [240.6, 241.4], GOLD: [249.6, 251.2], CUT: [251.2, 254.0], RISE: [253.0, 258.0], WHITE: [255.0, 258.0], LW: [258.6, 260.6], END: 266.0 };
function camPE(t) { const med = fcm(-200, 1000, 2.0, -90, 70, 0, 300), two = fcm(-45, 1120, 3.4, -80, 60, 0, 600), luc = fcm(0, 1190, 3.8, -95, 50, 0, 700), sky = fr(-100, 1900, .7, -520, 60), cl = fcm(-160, 1000, 3.4, -50, 60, 0, 550);
  if (t < 239.4) return med; if (t < 243.6) return two; if (t < 246.0) return luc; if (t < PE.GOLD[0]) return two; if (t < PE.RISE[0]) return med; if (t < PE.LW[0]) return camKeys(t, [[PE.RISE[0], push(sky, .95)], [PE.LW[0], sky]]); return camKeys(t, [[PE.LW[0], cl], [PE.END, push(cl, 1.06)]]); }
function scenePerdon(t) {
  SOL.on = 0; camSet(camPE(t)); fill('#101828');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, w = seg(t, ...PE.WALK), bow = seg(t, ...PE.BOW) * (1 - seg(t, 248.4, 249.2)), gold = seg(t, ...PE.GOLD), cut = seg(t, ...PE.CUT), rise = seg(t, ...PE.RISE), wh = seg(t, ...PE.WHITE), lw = seg(t, ...PE.LW), st = seg(t, ...PE.STAND);
  const [cx, cz] = UL_P.candela, [ox, oz] = UL_P.ofelia, P = [lerp(UL_P.pabilo[0], -100, sm(w)), lerp(UL_P.pabilo[1], 1090, sm(w))], Lx = lerp(0, -120, sm(lw)), Ly = lerp(36, 0, sm(st)) * (1 - lw), Lz = lerp(lerp(1190, 1150, st), 990, sm(lw));
  drawPorche(t, { hour: 22.6, old: 1, snow: 1, fall: .2, lamp: 0, lampBurst: 1, lit: 0, moon: moonUL(t, 1 - wh), wind: .25,
    items: put_ => {
      put_(cz - .3, () => tumbadoPx('candela', { flame: 'off', fk: 0, thread: cut < 1, gold: gold > .4, sad: t < 249.6, happy: t > 249.6, talk: talk(263.4, 264.8), blink: blinkAt(t, 2) }, cx - 20, 0, cz, { side: -1 }));
      actor(put_, 'pabilo', { ...PV3, fk: .8, thread: cut < 1, gold: gold > .4, ...(w > 0 && w < 1 ? walk(t, .3) : {}), sad: t < 246, happy: t > 246, talk: talk(239.6, 240.6) || talk(241.4, 242.8) || talk(246.0, 249.0), blink: blinkAt(t, 5) }, P[0], 0, P[1], { rot: bow * .32, sq: 1 - bow * .1 });
      actor(put_, 'ofelia', { mark: wh < .5, happy: t > 255, wide: win(t, 249.6, 255), talk: talk(256.6, 257.8), blink: blinkAt(t, 7) }, ox, 0, oz, { rot: -.19 });
      actor(put_, 'lucio', { fk: .6, thread: cut < 1, gold: gold > .4, wide: win(t, 241.4, 246) || win(t, 249.6, 254), sad: win(t, 254, 266), talk: talk(243.8, 245.0) || talk(261.0, 262.8), ...(lw > 0 && lw < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 4) }, Lx, Ly, Lz, { flip: true });
    },
    fx: t2 => {
      const C = [cx - 20, 8, cz], PP_ = [P[0], 8, P[1]], L = [Lx, Ly + 8, Lz];
      if (cut < 1) { hiloRojo(t2, [L, C], 1, { sag: 8, gold, cut }); hiloRojo(t2, [L, PP_], 1, { sag: 8, gold, cut }); }
      if (cut > 0 && cut < 1) { motas(t2, (L[0] + C[0]) / 2, 10, (L[2] + C[2]) / 2, 30, cut, '255,220,120', 90); motas(t2, (L[0] + PP_[0]) / 2, 10, (L[2] + PP_[2]) / 2, 30, cut, '255,220,120', 90); }
      /* el Soplo: flota, se suelta y sube hacia la luna */
      const mx = -100 + Math.sin(t2 * .7) * 30, my = lerp(220, 3200, sm(rise)), mz = lerp(1060, 4200, sm(rise)); if (rise < 1) maldicion(t2, mx, my, mz, 1 - rise * .5, 70);
      if (rise > 0 && rise < 1) soplo(t2, [mx, 220, 1060], [mx, my, mz], rise, .7 * (1 - rise));
      if (gold > 0 && cut < 1) { const c = PJ((L[0] + PP_[0]) / 2, -10, (L[2] + PP_[2]) / 2); LGF(c[0], c[1], 260 * PS(L[2]), '255,214,120', .6 * gold); }
    } });
  postFx(t, { tone: [220, 228, 255], vig: .6 });
}
/* =========================== LA PRIMAVERA =========================== */
const PR = { A: 266.0, STRIKE: 268.0, LAMP: 269.0, JUMP: [269.8, 270.6], LW: [278.0, 281.2], SIT: [284.6, 286.0], BACK: [294.0, 304.0], END: 304.0 };
/* la cerilla (en la mano de Candela) y el farolillo del escalón */
function cerilla(t, x, y, z, lit) { const p = PJ(x, -y, z), s = PS(z); ctx.strokeStyle = 'rgb(200,170,120)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 14 * s, p[1] - 12 * s); ctx.stroke(); ctx.fillStyle = 'rgb(160,40,40)'; ctx.beginPath(); ctx.arc(p[0] + 14 * s, p[1] - 12 * s, 2.4 * s, 0, TAU); ctx.fill();
  if (lit > .02) { const fl = () => { ctx.fillStyle = `rgba(255,200,110,${lit})`; ctx.beginPath(); ctx.ellipse(p[0] + 15 * s, p[1] - 19 * s, 3.4 * s, 7 * s * (.8 + .2 * Math.sin(t * 20)), 0, 0, TAU); ctx.fill(); }; fl(); EMIT.push(fl); LGT(p[0] + 15 * s, p[1] - 19 * s, 120 * s, '255,190,110', .4 * lit); } }
function farolilloEscalon(t, x, y, z, lit) { const p = PJ(x, -y, z), s = PS(z), glass = () => { ctx.fillStyle = lit > .02 ? `rgba(255,222,150,${.5 + .5 * lit})` : 'rgba(80,90,100,.7)'; ctx.fillRect(p[0] - 9 * s, p[1] - 26 * s, 18 * s, 20 * s); };
  ctx.fillStyle = 'rgb(40,40,46)'; ctx.fillRect(p[0] - 12 * s, p[1] - 6 * s, 24 * s, 6 * s); glass(); ctx.fillRect(p[0] - 12 * s, p[1] - 30 * s, 24 * s, 5 * s); ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(p[0], p[1] - 34 * s, 6 * s, PI, TAU); ctx.stroke();
  if (lit > .02) { EMIT.push(glass); LGT(p[0], p[1] - 16 * s, 260 * s, '255,200,120', .5 * lit); LGF(p[0], p[1] - 16 * s, 30 * s, '255,236,190', .4 * lit); } }
function camPR(t) { const med = fcm(-10, 1150, 3.4, -65, 60, 0, 600), cl = fcm(-40, 1150, 4.6, -60, 50, 0, 800), wide = fcm(60, 1180, 1.8, -150, 80, 0, 300), two = fcm(-140, 1130, 2.8, -60, 60, 0, 500), four = fcm(150, 1200, 2.3, -80, 60, 0, 400), far = fcm(0, 1200, 1.15, -280, 90, 0, 100);
  if (t < PR.JUMP[0]) return med; if (t < 275.0) return camKeys(t, [[PR.JUMP[0], cl], [275.0, push(cl, 1.04)]]); if (t < 281.4) return wide; if (t < 286.4) return two; if (t < PR.BACK[0]) return camKeys(t, [[286.4, four], [PR.BACK[0], push(four, 1.05)]]); return camKeys(t, [[PR.BACK[0], four], [PR.END, far]]); }
function scenePrimavera(t) {
  SOL.on = 0; camSet(camPR(t)); fill('#c8d8e8');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, lit = t > PR.STRIKE ? 1 : 0, lamp = t > PR.LAMP ? 1 : 0, mine = t > PR.JUMP[1], lw = seg(t, ...PR.LW), sit = seg(t, ...PR.SIT), mt = t < 272.0;
  const Lx = lw < 1 ? lerp(-1300, -320, sm(lw)) : lerp(-320, 60, sm(sit)), Lz = lw < 1 ? lerp(900, 1080, sm(lw)) : lerp(1080, 1150, sm(sit)), Ly = lerp(0, 18, sm(sit));
  drawPorche(t, { hour: 10, season: 'primavera', snow: 0, old: .25, lamp: 0, lit: 0, moon: false, wind: .35,
    items: put_ => {
      actor(put_, 'candela', { flame: mine ? 'brasa' : 'off', fk: mine ? .32 : 0, fl: 0, wide: win(t, PR.JUMP[0], 272.4), happy: t > 272.4, tears: win(t, 272.4, 277), talk: talk(267.0, 268.6) || talk(270.8, 271.6) || talk(272.6, 274.4) || talk(283.8, 285.4), blink: blinkAt(t, 2) }, -60, 18, 1150, { zs: 1125 });
      if (mt) put_(1142, () => cerilla(t, -14, 52, 1142, lit * (1 - seg(t, 271.4, 272.0))));
      put_(1090, () => farolilloEscalon(t, -150, 0, 1090, lamp));
      actor(put_, 'pabilo', { ...PV3, fk: .8, happy: true, talk: talk(289.0, 290.4), blink: blinkAt(t, 5) }, 250, 55, 1262, { flip: true });
      actor(put_, 'ofelia', { ribbon: true, happy: true, talk: talk(275.4, 276.8) || talk(291.4, 293.6), blink: blinkAt(t, 7) }, 380, 55, 1262, { rot: -.19, flip: true });
      actor(put_, 'lucio', { fk: .6, sad: t < 283.8, happy: t > 284.4, talk: talk(281.6, 282.6), ...(lw > 0 && lw < 1 || sit > 0 && sit < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 4) }, Lx, Ly, Lz, { flip: sit > 0, zs: sit > .5 ? 1124 : Lz - .3 });
    },
    fx: t2 => {
      /* la chispa de la cerilla salta al pábilo de Candela */
      if (win(t2, ...PR.JUMP)) { const u = seg(t2, ...PR.JUMP), a = PJ(1, -71, 1142), b = PJ(-60, -(18 + velaTip('candela', { fk: .3 }, 1)), 1150), x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - Math.sin(u * PI) * 30 * PS(1150); LGF(x, y, 40 * PS(1150), '255,200,110', 1); }
      if (win(t2, PR.JUMP[1], PR.JUMP[1] + 1.4)) { const c = PJ(-60, -(18 + velaTip('candela', { fk: .3 }, 1)), 1150); LGF(c[0], c[1], 160 * PS(1150) * (1 - seg(t2, PR.JUMP[1], PR.JUMP[1] + 1.4)), '255,214,140', .8); }
      /* pétalos del árbol en flor */
      for (let i = 0; i < 26; i++) { const ph = ((t2 * .12 + hsh(i, 3)) % 1), x = 1000 - ph * 1800 + Math.sin(t2 + i) * 40, y = 500 - ph * 520 + Math.sin(t2 * 2 + i) * 20, z = 900 + hsh(i, 4) * 600, p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgba(250,200,214,.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 4 * s, 2.4 * s, t2 * 2 + i, 0, TAU); ctx.fill(); }
    } });
  postFx(t, { tone: [255, 250, 240], vig: .4 });
}
/* =========================== FIN =========================== */
const FI = { A: 304.0, END: 314.0 };
function sceneFin(t) {
  insFondo([10, 8, 12]); const k = insK(), u = t - FI.A, a = clamp(u / 1.2) * (1 - clamp((t - (FI.END - 1)) / 1)), b = clamp((u - 1.4) / 1) * (1 - clamp((t - (FI.END - 1)) / 1));
  insText('Fin', W / 2, H * .4, 78 * k, '"Cinzel", serif', 'rgb(236,214,160)', { a, w: 700, glow: 'rgba(255,190,90,.45)' });
  insText('El Juramento Roto', W / 2, H * .52, 28 * k, '"Cinzel", serif', 'rgb(240,232,214)', { a: b });
  /* tres llamitas: roja, azul y verde, y una cinta verde debajo */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = b; ctx.globalCompositeOperation = 'lighter';
  [[222, 90, 60], [110, 160, 255], [90, 230, 130]].forEach((c, i) => { const x = W / 2 + (i - 1) * 70 * k, y = H * .66, h = (26 + Math.sin(t * 6 + i) * 3) * k; ctx.fillStyle = cssc(c, .9); ctx.beginPath(); ctx.moveTo(x - 9 * k, y); ctx.quadraticCurveTo(x - 9 * k, y - h * .6, x + Math.sin(t * 3 + i) * 2 * k, y - h); ctx.quadraticCurveTo(x + 9 * k, y - h * .6, x + 9 * k, y); ctx.fill(); });
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = 'rgb(60,170,90)'; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(W / 2 - 110 * k, H * .69); ctx.quadraticCurveTo(W / 2, H * .72, W / 2 + 110 * k, H * .69); ctx.stroke(); ctx.restore(); T0();
}

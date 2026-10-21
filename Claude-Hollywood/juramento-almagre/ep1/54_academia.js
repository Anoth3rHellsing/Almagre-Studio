/* =====================================================================
   EL JURAMENTO ROTO · I · LA ACADEMIA: el patio en otoño (amistad y el cuaderno), el Torneo de Chispas
   (el anuncio y el nombre tachado) y las dos mentiras de Lucio
   ===================================================================== */
/* el tablón del Torneo, de cerca (inserto): k = cuánto se ha tachado; spy = la luz azul de Lucio */
const TABLON = [['Lucio Velarde', 'Cobalto'], ['Candela Rojas', 'Brasa'], ['Bruno Cerón', 'Ámbar'], ['Mora Pavesa', 'Verdín'], ['Íñigo Sebo', 'Cobalto'], ['Rita Mechero', 'Brasa'], ['Amaro Cirio', 'Ámbar']];
function insertoTablon(t, t0, o = {}) {
  insFondo([40, 28, 22]); const k = insK(), w = 760 * k, h = 600 * k, rot = .02, n = o.n ?? TABLON.length;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(110,74,48)'; ctx.fillRect(W / 2 - w / 2 - 30 * k, H / 2 - h / 2 - 30 * k, w + 60 * k, h + 60 * k); ctx.restore(); T0();
  insPapel(W / 2 - w / 2, H / 2 - h / 2, w, h, rot, [236, 222, 190]);
  insText('TORNEO DE CHISPAS', W / 2, H / 2 - h * .4, 40 * k, '"Cinzel", serif', 'rgb(120,40,30)', { w: 700 }); insText('inscritos', W / 2, H / 2 - h * .31, 22 * k, '"Cinzel", serif', 'rgb(90,70,60)');
  const L = []; for (let i = 0; i < n; i++) L.push([TABLON[i][0] + '  ·  ' + TABLON[i][1], -280, -120 + i * 58, 36]); insLetra(L, o.write ?? 1, rot, W / 2, H / 2, 'rgb(40,36,60)');
  if ((o.cross ?? 0) > 0) { const y = H / 2 + (-120 + 58) * k, x0 = W / 2 - 290 * k, x1 = W / 2 + 160 * k, u = clamp(o.cross); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.translate(-W / 2, -H / 2); ctx.strokeStyle = 'rgb(20,24,60)'; ctx.lineWidth = 9 * k; ctx.lineCap = 'round';
    ctx.beginPath(); for (let i = 0; i <= 20 * u; i++) { const v = i / 20, x = lerp(x0, x1, v), yy = y + Math.sin(v * 30) * 7 * k; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); ctx.restore(); T0(); }
  if ((o.spy ?? 0) > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(40,50,90,${.6 * o.spy})`; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(W * .62, H * .42, 0, W * .62, H * .42, H * .6); g.addColorStop(0, `rgba(90,150,255,${.55 * o.spy})`); g.addColorStop(1, 'rgba(90,150,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
}
/* =========================== EL PATIO EN OTOÑO =========================== */
const PA = { A: 100.0, SPARK: 101.6, TWO: 106.0, PAB: 110.0, INS: [114.0, 118.0], SPY: 116.2, ASK: 118.0, END: 124.0 };
const PA_P = { candela: [-260, 1250], lucio: [40, 1300], pabilo: [1150, 1820] };
const PA_GENTE = [['vela1', -1100, 1500], ['vela2', -800, 1700], ['vela3', -560, 1900], ['vela4', 500, 1600], ['vela5', 780, 1400], ['vela6', -1300, 1100], ['vela7', 1350, 1200], ['vela8', 320, 2000]];
/* chispas de colores que suben y estallan (un hechizo de juego): desde (x, y↑, z) */
function chispasColores(t, t0, x, y, z, o = {}) { const a = t - t0; if (a < 0 || a > 2.2) return; const s = PS(z), cols = o.cols || ['255,120,80', '255,220,90', '255,90,140', '140,220,255'];
  for (let i = 0; i < (o.n ?? 5); i++) { const st = i * .14, b = a - st; if (b < 0) continue; const top = (o.h ?? 260) + hsh(i, 2) * 80, ex = x + (hsh(i, 1) - .5) * 220;
    if (b < .6) { const v = b / .6, p = PJ(lerp(x, ex, v), -(y + top * Math.sin(v * PI / 2)), z); ctx.fillStyle = `rgba(${cols[i % cols.length]},1)`; ctx.fillRect(p[0] - 2 * s, p[1] - 2 * s, 4 * s, 4 * s); LGF(p[0], p[1], 30 * s, cols[i % cols.length], .4); }
    else { const v = (b - .6) / 1.2; if (v > 1) continue; const c = PJ(ex, -(y + top), z); for (let j = 0; j < 12; j++) { const an = j / 12 * TAU, d = v * 70 * s; ctx.fillStyle = `rgba(${cols[(i + j) % cols.length]},${1 - v})`; ctx.fillRect(c[0] + Math.cos(an) * d, c[1] + Math.sin(an) * d + v * v * 30 * s, 3 * s, 3 * s); } LGF(c[0], c[1], 90 * s * (1 - v), cols[i % cols.length], .5 * (1 - v)); } } }
function camPA(t) {
  const wide = fr(-100, 2300, .7, -360, 40), two = fcm(-130, 1280, 3.0, -50, 70, 0, 500), pab = fcm(1100, 1800, 3.8, -125, 50, 0, 800), ask = fcm(1060, 1800, 3.3, -110, 60, 0, 900);
  if (t < PA.TWO) return camKeys(t, [[PA.A, wide], [PA.TWO, push(wide, 1.1)]]);
  if (t < PA.PAB) return camKeys(t, [[PA.TWO, two], [PA.PAB, push(two, 1.05)]]);
  if (t < PA.INS[0]) return camKeys(t, [[PA.PAB, pab], [PA.INS[0], push(pab, 1.08)]]);
  return camKeys(t, [[PA.INS[1], ask], [PA.END, push(ask, 1.06)]]);
}
function lucioPA(t) { if (t < PA.INS[1]) return { x: PA_P.lucio[0], z: PA_P.lucio[1], moving: false }; const R = route(t, [[PA.INS[1] - 2, PA_P.lucio[0], PA_P.lucio[1]], [PA.INS[1] + .2, 960, 1860]]); return R; }
function scenePatioOtono(t) {
  if (t >= PA.INS[0] && t < PA.INS[1]) return insertoCuaderno(t, PA.INS[0], { spy: seg(t, PA.SPY, PA.SPY + 1.2) });
  SOL.on = 0; camSet(camPA(t)); fill('#a8c4d8');
  const L = lucioPA(t), talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  drawPatio(t, { hour: 11, season: 'otoño', banners: true, wind: .3,
    items: put_ => {
      for (const [id, x, z] of PA_GENTE) actor(put_, id, { blink: blinkAt(t, x * .01), happy: win(t, PA.SPARK + .6, PA.SPARK + 3) }, x, 0, z, { noMark: true, flip: x > 0 });
      actor(put_, 'candela', { happy: true, talk: talk(106.2, 108.6), fk: 1 + .4 * (win(t, PA.SPARK, PA.SPARK + .6) ? 1 : 0), blink: blinkAt(t, 2) }, PA_P.candela[0], 0, PA_P.candela[1], {});
      actor(put_, 'lucio', { ...(L.moving ? walk(t, .2) : {}), lidded: !win(t, 108.6, 110), talk: talk(108.6, 110.0) || talk(118.0, 119.6) || talk(121.0, 122.6), smirk: t > 120.6 }, L.x, 0, L.z, { flip: t > PA.INS[1] - 2 });
      actor(put_, 'pabilo', { happy: win(t, PA.PAB + 1.2, PA.INS[0]), blink: blinkAt(t, 5), wide: win(t, 118.0, 119.0), talk: talk(120.0, 120.8), fk: t > 120 ? .8 : 1 }, PA_P.pabilo[0], 80, PA_P.pabilo[1], { zs: PT.WELL.z - 100 });
      /* el cuaderno flotando delante de Pábilo (se cierra de golpe cuando Lucio pregunta) */
      put_(PA_P.pabilo[1] - 20, () => { const p = PJ(PA_P.pabilo[0] - 36, -(80 + 40 + Math.sin(t * 2) * 2), PA_P.pabilo[1] - 20), s = PS(PA_P.pabilo[1]), open = t < 119.6 ? 1 : 0; ctx.fillStyle = 'rgb(60,90,150)'; ctx.fillRect(p[0] - (open ? 18 : 9) * s, p[1] - 12 * s, (open ? 36 : 18) * s, 24 * s); if (open) { ctx.fillStyle = 'rgb(250,246,232)'; ctx.fillRect(p[0] - 16 * s, p[1] - 10 * s, 15 * s, 20 * s); ctx.fillRect(p[0] + 1 * s, p[1] - 10 * s, 15 * s, 20 * s); ctx.fillStyle = 'rgba(150,40,50,.8)'; for (let k = 0; k < 4; k++) ctx.fillRect(p[0] - 14 * s, p[1] - 7 * s + k * 4 * s, 10 * s, 1.2 * s); } });
      /* las varitas: la de Candela lanza chispas; la de Lucio, más alto */
      put_(PA_P.candela[1] - 5, () => { const wp = wandPose('candela', PA_P.candela[0], 0, PA_P.candela[1], 1, t, win(t, PA.SPARK - .2, PA.SPARK + .8) || win(t, 106.6, 107.6) ? [PA_P.candela[0] + 60, 400] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', { glow: win(t, PA.SPARK - .2, PA.SPARK + .6) ? 1 : 0 }); });
      put_(L.z - 5, () => { const wp = wandPose('lucio', L.x, 0, L.z, t > PA.INS[1] - 2 ? -1 : 1, t, win(t, 108.8, 109.8) ? [L.x + 40, 600] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'cobalto', {}); });
    },
    fx: t2 => { chispasColores(t2, PA.SPARK, PA_P.candela[0] + 40, 110, PA_P.candela[1]); chispasColores(t2, 106.9, PA_P.candela[0] + 40, 110, PA_P.candela[1], { n: 3, h: 200 }); chispasColores(t2, 109.1, PA_P.lucio[0] + 40, 160, PA_P.lucio[1], { n: 4, h: 420, cols: ['110,170,255', '200,230,255', '90,120,255'] }); } });
  postFx(t, { tone: [255, 248, 236], vig: .5 });
}
/* =========================== EL TORNEO: EL ANUNCIO Y EL NOMBRE TACHADO =========================== */
const AN = { A: 124.0, SIGN: 131.0, NIGHT: 134.4, INS: [137.0, 142.0], END: 142.0 };
const AN_GENTE = [['vela1', -600, 900], ['vela2', -560, 1300], ['vela3', -620, 1700], ['vela4', 600, 1000], ['vela5', 560, 1400], ['vela6', 620, 1800], ['vela7', -380, 2100], ['vela8', 380, 2050]];
function camAN(t) {
  const hall = frc(0, 2700, 1.2, -260, 30, 0, 600), cir = fcm(-220, 2780, 3.0, -122, 60, 0, 1500), sign = fcm(170, 820, 2.6, -95, 50, 0, 100), dark = fcm(170, 800, 2.5, -110, 50, 0, 0);
  if (t < 127.8) return camKeys(t, [[AN.A, hall], [127.8, push(hall, 1.06)]]);
  if (t < AN.SIGN) return camKeys(t, [[127.8, cir], [AN.SIGN, push(cir, 1.05)]]);
  if (t < AN.NIGHT) return sign;
  return camKeys(t, [[AN.NIGHT, dark], [AN.INS[0], push(dark, 1.15)]]);
}
function sceneAnuncio(t) {
  if (t >= AN.INS[0]) return insertoTablon(t, AN.INS[0], { cross: seg(t, 138.0, 140.6), spy: .4 + .6 * seg(t, 137.0, 138.0) });
  SOL.on = 0; camSet(camAN(t)); fill('#202030');
  const night = t > AN.NIGHT, talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, lu = seg(t, AN.NIGHT + .2, AN.INS[0]);
  drawSalon(t, { hour: night ? 23.5 : 20.5, fanal: { k: night ? .3 : 1 }, fire: night ? .2 : .8, candles: night ? 0 : 1, board: { names: [0, 1, 2, 3, 4, 5, 6], cross: night ? [1] : [], k: seg(t, AN.INS[0] - 1.2, AN.INS[0]) },
    items: put_ => {
      if (!night) { for (const [id, x, z] of AN_GENTE) actor(put_, id, { blink: blinkAt(t, x * .01 + z), wide: win(t, 128.2, 130) }, x, 0, z, { noMark: true, flip: x > 0 });
        actor(put_, 'cirila', { talk: talk(125.0, 127.6) || talk(128.2, 130.8), happy: t > 130.8, blink: blinkAt(t, 9) }, -260, 60, 2780, {});
        const cu = seg(t, 130.0, 131.2); actor(put_, 'candela', { ...(cu > 0 && cu < 1 ? walk(t, .14) : {}), happy: true, talk: talk(131.4, 133.0), fk: t > 131.2 ? 1.35 : 1 }, lerp(-200, 290, sm(cu)), 0, lerp(1600, 840, sm(cu)), { flip: cu > .99 });
        actor(put_, 'lucio', { lidded: true, smirk: t > 131.6 }, 200, 0, 1500, {}); actor(put_, 'pabilo', { blink: blinkAt(t, 5), happy: t > 131.5 }, -120, 0, 1450, {}); }
      else actor(put_, 'lucio', { ...(lu < .7 ? walk(t, .3) : {}), lidded: true, smirk: lu > .7 }, lerp(-300, 20, sm(lu)), 0, lerp(1600, 840, sm(lu)), { flip: false, glow: 1.6 });
    } });
  postFx(t, { tone: night ? [210, 220, 255] : [255, 244, 232], vig: night ? .75 : .55 });
}
/* =========================== LAS MENTIRAS DE LUCIO =========================== */
const ME = { A: 142.0, LIE1: 145.2, PAT: 149.0, LIE2: 149.4, TURN: 154.6, END: 158.0 };
function camME(t) {
  const board = fcm(220, 860, 2.7, -70, 60, 0, 200), arc = fcm(-420, 1710, 3.0, -50, 70, 0, 700), turn = fcm(-80, 1450, 2.6, -45, 70, 0, 400);
  if (t < ME.PAT) return camKeys(t, [[ME.A, board], [ME.PAT, push(board, 1.08)]]);
  if (t < ME.TURN) return camKeys(t, [[ME.PAT, arc], [ME.TURN, push(arc, 1.06)]]);
  return turn;
}
function sceneMentiras(t) {
  SOL.on = 0; camSet(camME(t)); const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  if (t < ME.PAT) { fill('#304050');
    drawSalon(t, { hour: 9.5, night: .15, fanal: { k: .4 }, fire: .3, candles: 0, board: { names: [0, 1, 2, 3, 4, 5, 6], cross: [1], k: 1 },
      items: put_ => { actor(put_, 'candela', { angry: true, talk: talk(142.6, 144.8), fk: 1.5 }, 330, 0, 850, { flip: true }); const lu = seg(t, 144.0, 145.0);
        actor(put_, 'lucio', { ...(lu > 0 && lu < 1 ? walk(t, .25) : {}), lidded: true, talk: talk(145.4, 146.6) || talk(147.0, 148.8) }, lerp(-300, 40, lu), 0, lerp(1200, 900, lu), {}); } });
    return postFx(t, { tone: [255, 244, 236], vig: .55 }); }
  fill('#8098b0'); const turnU = seg(t, ME.TURN + .4, ME.END);
  drawPatio(t, { hour: 16.5, season: 'otoño', wind: .4,
    items: put_ => {
      if (t < ME.TURN) { actor(put_, 'lucio', { lidded: true, talk: talk(149.4, 151.6) || talk(152.0, 154.0), smirk: t > 154 }, -540, 0, 1720, {}); actor(put_, 'pabilo', { sad: t > 152.4, wide: win(t, 151.6, 152.4), fk: lerp(1, .45, seg(t, 152.4, 154.2)), blink: blinkAt(t, 5) }, -300, 0, 1700, { flip: true }); }
      else { actor(put_, 'candela', { angry: true, blink: blinkAt(t, 2), ...(turnU > 0 ? walk(t, .2) : {}) }, lerp(160, -700, turnU), 0, lerp(1560, 2000, turnU), { flip: true });
        actor(put_, 'pabilo', { sad: true, fk: .45, ...(t < ME.TURN + .6 ? walk(t, .3) : {}) }, lerp(-260, -120, seg(t, ME.TURN, ME.TURN + .6)), 0, 1430, {}); }
    } });
  postFx(t, { tone: [240, 240, 250], vig: .6 });
}

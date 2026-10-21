/* =====================================================================
   EL JURAMENTO ROTO · I · LAS CARTAS QUEMADAS (y la que Ofelia rescata), LA TORRE BAJO LA LLUVIA, LA BIBLIOTECA (el libro
   sin firma y la cinta verde), EL ENTRENAMIENTO EN LA NIEVE y LA PRUEBA DEL FANAL (¡Verdín!)
   ===================================================================== */
/* =========================== LAS CARTAS =========================== */
const CRT = { A: 158.0, THROW: [158.8, 160.4, 161.8, 163.4, 164.6], LEAVE: [166.6, 168.6], OF: 168.4, PULL: [170.0, 172.6], HIDE: 174.2, END: 176.0 };
const CRT_FIRE = [-1240, 30, 1300];
function camCRT(t) { const a = fcm(-960, 1330, 2.6, -70, 60, 0, 500), b = fcm(-1040, 1320, 3.4, -70, 50, 0, 700); if (t < CRT.OF) return camKeys(t, [[CRT.A, a], [CRT.OF, push(a, 1.08)]]); return camKeys(t, [[CRT.OF, b], [CRT.END, push(b, 1.08)]]); }
function sceneCartas(t) {
  SOL.on = 0; camSet(camCRT(t)); fill('#100c14');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, flare = CRT.THROW.reduce((m, a) => Math.max(m, t > a + .9 ? Math.exp(-(t - a - .9) * 2.4) : 0), 0), lv = seg(t, ...CRT.LEAVE), of = seg(t, CRT.OF, CRT.OF + 1.4);
  drawSalon(t, { hour: 23.5, fire: .55 + .45 * flare, candles: 0, fanal: { k: .15 }, banners: false, tables: false,
    items: put_ => {
      if (t < CRT.LEAVE[1]) actor(put_, 'candela', { angry: t < 165.5, sad: t > 165.5, talk: talk(159.0, 160.2) || talk(162.6, 164.6), fk: 1.3, ...(lv > 0 ? walk(t, .2) : {}) }, lerp(-1000, -300, lv), 0, lerp(1240, 900, lv), { flip: lv > 0 });
      /* las cartas: salen de la varita de Candela y vuelan al fuego */
      CRT.THROW.forEach((a, i) => { const u = seg(t, a, a + .9), bu = seg(t, a + .9, a + 2.2); if (t < a || bu >= 1) return; const x = lerp(-960, CRT_FIRE[0], u), y = lerp(90, CRT_FIRE[1] + 10, u) + Math.sin(u * PI) * 70, z = lerp(1220, CRT_FIRE[2], u);
        put_(z - 10, () => cartaMundo(t, x, y, z - 10, u * 6 + i, bu, { seal: true })); });
      if (t < CRT.LEAVE[1]) put_(1230, () => { const wp = wandPose('candela', -1000 + 700 * lv, 0, 1240, -1, t, CRT.THROW.some(a => win(t, a - .3, a + .4)) ? [CRT_FIRE[0], 60] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', {}); });
      /* Ofelia sale de la sombra, saca una carta de la ceniza con la varita y se la guarda */
      if (t > CRT.OF) { const pu = seg(t, ...CRT.PULL), hi = seg(t, CRT.HIDE, CRT.HIDE + .8);
        actor(put_, 'ofelia', { blink: blinkAt(t, 7), talk: talk(172.6, 173.6), sad: win(t, 172.6, 174.2), ...(of < 1 ? walk(t, .3) : {}) }, lerp(-500, -1020, sm(of)), 0, lerp(1500, 1300, sm(of)), { rot: -.19, glow: 1.2 });
        put_(1290, () => { const ox = lerp(-500, -1020, sm(of)), wp = wandPose('ofelia', ox, 0, 1300, -1, t, pu > 0 && pu < 1 ? [CRT_FIRE[0], 40] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'verdin', { glow: pu > 0 && pu < 1 ? .8 : 0 }); });
        if (pu > 0 && hi < 1) { const x = lerp(CRT_FIRE[0] + 10, -980, pu), y = lerp(20, 110, pu) - hi * 50, z = 1300 - 20; put_(z - 12, () => { ctx.globalAlpha = 1 - hi; cartaMundo(t, x, y, z - 12, .2 + Math.sin(t * 2) * .1, .35, {}); ctx.globalAlpha = 1; }); } }
    },
    fx: t2 => { for (const a of CRT.THROW) if (win(t2, a + .9, a + 2.2)) { const p = PJ(CRT_FIRE[0], -CRT_FIRE[1] - 30, CRT_FIRE[2]); motas(t2, CRT_FIRE[0] + 30, CRT_FIRE[1] + 20, CRT_FIRE[2], 16, seg(t2, a + .9, a + 2.2), '255,170,60', 40); } } });
  postFx(t, { tone: [255, 236, 220], vig: .7 });
}
/* =========================== LA TORRE BAJO LA LLUVIA =========================== */
const TR = { A: 176.0, FL: [178.4, 183.6], GLOW: [184.6, 188.8], ASK: 187.4, END: 192.0 };
function camTR(t) { const wide = fr(0, 2600, .7, -150, 60), close = fcm(-60, 1250, 3.6, -50, 60, 0, 500), door = fcm(-200, 1450, 2.4, -90, 70, 0, 400);
  if (t < 181.0) return camKeys(t, [[TR.A, wide], [181.0, push(wide, 1.15)]]); if (t < TR.GLOW[0]) return camKeys(t, [[181.0, close], [TR.GLOW[0], push(close, 1.08)]]); return camKeys(t, [[TR.GLOW[0], door], [TR.END, push(door, 1.06)]]); }
function sceneTorreLluvia(t) {
  SOL.on = 0; camSet(camTR(t)); fill('#101420');
  const fl = TR.FL.reduce((m, a) => Math.max(m, t > a ? Math.exp(-(t - a) * 6) : 0), 0), gl = seg(t, TR.GLOW[0], TR.GLOW[0] + .8) * (1 - seg(t, TR.GLOW[1] - .8, TR.GLOW[1]));
  drawTorre(t, { hour: 22.5, rain: 1, storm: .9, flash: fl, wind: .7,
    items: put_ => { actor(put_, 'pabilo', { sad: true, fk: .32 + .1 * Math.sin(t * 9), blink: blinkAt(t, 5), wide: win(t, TR.ASK - .6, TR.ASK + 1.6), talk: win(t, TR.ASK, TR.ASK + .8) }, -60, 0, 1250, { flip: t > TR.GLOW[0] + 1 });
      if (gl > .01) put_(TO.HUT.z - TO.HUT.r - 2, () => { const p = PJ(TO.HUT.x - 10, -60, TO.HUT.z - TO.HUT.r - 2), s = PS(TO.HUT.z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 90 * s); g.addColorStop(0, `rgba(110,240,140,${.8 * gl})`); g.addColorStop(1, 'rgba(110,240,140,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 90 * s, p[1] - 90 * s, 180 * s, 180 * s); ctx.restore(); LGT(p[0], p[1], 260 * s, '110,240,140', .4 * gl); }); } });
  postFx(t, { tone: [220, 228, 250], vig: .7 });
}
/* =========================== LA BIBLIOTECA: EL LIBRO SIN FIRMA =========================== */
const BI = { A: 192.0, SIT: 195.0, INS: [197.6, 201.0], TIE: [201.4, 203.4], PEEK: [203.2, 205.6], END: 206.0 };
function insertoLibro(t, t0, o = {}) { insFondo([34, 26, 22]); const k = insK(), u = t - t0, w = 420 * k, h = 560 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(-.05); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 14 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(70,40,34)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(240,232,214)'; ctx.fillRect(w / 2 - 10 * k, -h / 2 + 8 * k, 8 * k, h - 16 * k);
  ctx.strokeStyle = 'rgb(214,170,80)'; ctx.lineWidth = 3 * k; ctx.strokeRect(-w / 2 + 24 * k, -h / 2 + 24 * k, w - 48 * k, h - 48 * k); ctx.fillStyle = 'rgb(214,170,80)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${34 * k}px "Cinzel", serif`; ctx.fillText('EL ARTE', 0, -h * .2); ctx.fillText('DEL ESCUDO', 0, -h * .2 + 46 * k);
  ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + PI / 6; ctx.lineTo(Math.cos(a) * 60 * k, h * .12 + Math.sin(a) * 60 * k); } ctx.closePath(); ctx.stroke(); ctx.font = `${18 * k}px "Cinzel", serif`; ctx.fillText('(sin firma)', 0, h * .36);
  const rb = clamp((u - .3) / .8); ctx.fillStyle = 'rgb(60,170,90)'; ctx.fillRect(w * .18, -h / 2 - 20 * k, 26 * k, h * .55 * rb + 30 * k); ctx.beginPath(); ctx.moveTo(w * .18, -h / 2 + h * .55 * rb + 10 * k); ctx.lineTo(w * .18 + 13 * k, -h / 2 + h * .55 * rb - 4 * k); ctx.lineTo(w * .18 + 26 * k, -h / 2 + h * .55 * rb + 10 * k); ctx.fillStyle = 'rgb(70,34,30)'; ctx.fill();
  ctx.restore(); T0(); }
function camBI(t) { const wide = frc(0, 1300, 1.3, -260, 40, 0, 200), desk = fcm(120, 1000, 3.0, -75, 70, 0, 500), peek = fcm(400, 1500, 3.0, -60, 60, 0, 700);
  if (t < BI.SIT) return camKeys(t, [[BI.A, wide], [BI.SIT, push(wide, 1.15)]]); if (t < BI.PEEK[0]) return camKeys(t, [[BI.SIT, desk], [BI.PEEK[0], push(desk, 1.06)]]); return camKeys(t, [[BI.PEEK[0], peek], [BI.END, push(peek, 1.05)]]); }
function sceneBiblioteca(t) {
  if (t >= BI.INS[0] && t < BI.INS[1]) return insertoLibro(t, BI.INS[0]);
  SOL.on = 0; camSet(camBI(t)); fill('#403028');
  const w = seg(t, BI.A + .4, BI.SIT), tie = seg(t, ...BI.TIE), peek = seg(t, BI.PEEK[0], BI.PEEK[0] + .6) * (1 - seg(t, BI.PEEK[1] - .5, BI.PEEK[1])), talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  drawSalon(t, { mode: 'biblioteca', hour: 16, night: .2, lamp: 1,
    items: put_ => {
      actor(put_, 'pabilo', { ...(w > 0 && w < 1 ? walk(t, .3) : {}), wide: win(t, BI.SIT, BI.SIT + 1.2) || win(t, BI.PEEK[0], BI.PEEK[0] + 1), talk: talk(196.4, 197.4) || talk(204.4, 205.4), happy: t > 204.4, blink: blinkAt(t, 5), fk: lerp(.5, .75, tie) }, lerp(-500, 250, sm(w)), 0, lerp(1400, 960, sm(w)), { flip: t < BI.PEEK[0] });
      /* el libro en el pupitre, con la cinta verde que asoma */
      put_(990, () => { const p = PJ(-40, 82, 990), s = PS(990); ctx.fillStyle = 'rgb(70,40,34)'; ctx.fillRect(p[0] - 22 * s, p[1] - 6 * s, 44 * s, 6 * s); ctx.fillStyle = 'rgb(214,170,80)'; ctx.fillRect(p[0] - 18 * s, p[1] - 5 * s, 36 * s, 1.4 * s); if (tie < .5) { ctx.fillStyle = 'rgb(60,170,90)'; ctx.fillRect(p[0] + 6 * s, p[1], 5 * s, 16 * s); } });
      put_(1070, () => { const wp = wandPose('pabilo', lerp(-500, 250, sm(w)), 0, lerp(1400, 960, sm(w)), t < BI.PEEK[0] ? -1 : 1, t, tie > 0 && tie < 1 ? [-40, 100] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', { ribbon: tie > .6 }); });
      /* Ofelia asoma entre dos estanterías y se esconde */
      if (peek > .01) actor(put_, 'ofelia', { blink: blinkAt(t, 7) }, 300 + 70 * peek, 0, 1440, { rot: -.19, a: peek, noMark: true, glow: .8 * peek });
    } });
  postFx(t, { tone: [255, 240, 222], vig: .6 });
}
/* =========================== EL ENTRENAMIENTO EN LA NIEVE =========================== */
const EN = { A: 206.0, POP: 208.6, OF: 210.0, DEMO: 214.6, SPAR: [216.2, 224.0], CH: [216.6, 218.8], SUELTA: 220.2, ASK: 224.6, ANS: 227.0, LU: 228.4, END: 232.0 };
const EN_P = { pabilo: [-260, 1350], ofelia: [260, 1350] };
const verdeK = t => seg(t, EN.SPAR[0], EN.END + 18);   // cuánto verdea la llama de Pábilo (sigue hasta la Prueba)
const pabFlame = (t, k) => (hsh(Math.floor(t * 9), 77) < k ? 'verdin' : 'brasa');
function camEN(t) { const two = fcm(0, 1350, 2.2, -60, 80, 0, 400), pab = fcm(-230, 1350, 3.6, -50, 60, 0, 700), of = fcm(230, 1350, 3.6, -60, 60, 0, 700), lu = fcm(-520, 2300, 3.2, -60, 60, 0, 1300);
  if (t < EN.OF) return camKeys(t, [[EN.A, pab], [EN.OF, push(pab, 1.05)]]); if (t < EN.DEMO) return of; if (t < EN.ASK) return camKeys(t, [[EN.DEMO, two], [EN.ASK, push(two, 1.06)]]);
  if (t < EN.LU) return camKeys(t, [[EN.ASK, fcm(0, 1350, 2.5, -60, 80, 0, 600)], [EN.LU, fcm(0, 1350, 2.7, -60, 80, 0, 600)]]); return lu; }
function sceneEntreno(t) {
  SOL.on = 0; camSet(camEN(t)); fill('#c8d0e0');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, vk = verdeK(t), ofIn = seg(t, EN.OF - 1.6, EN.OF), lose = seg(t, EN.SUELTA + .2, EN.SUELTA + 1.4);
  const P = EN_P.pabilo, O = EN_P.ofelia, ofx = lerp(900, O[0], sm(ofIn));
  drawPatio(t, { hour: 15, snow: 1, fall: .35, season: 'invierno', wind: .2,
    items: put_ => {
      actor(put_, 'pabilo', { flame: pabFlame(t, vk * .6), fk: .8 + .3 * vk, wide: win(t, EN.POP, EN.POP + .8) || win(t, EN.SUELTA, EN.SUELTA + .8), talk: talk(224.6, 226.6), happy: win(t, EN.SUELTA + .4, 223), blink: blinkAt(t, 5) }, P[0], 0, P[1], {});
      if (t > EN.OF - 1.6) actor(put_, 'ofelia', { ...(ofIn < 1 ? walk(t, .3) : {}), talk: talk(210.4, 211.8) || talk(212.0, 214.2) || talk(214.6, 215.8) || talk(227.0, 229.6), happy: win(t, EN.SUELTA + .4, 223.4) || t > 229.6, blink: blinkAt(t, 7) }, ofx, 0, O[1], { rot: -.19, flip: true });
      if (t > EN.LU - .5) actor(put_, 'lucio', { lidded: true, smirk: t > EN.LU + 1.2 }, -520, 0, 2300, {});
      put_(P[1] - 5, () => { const aim = win(t, 207.2, 209) || win(t, EN.SPAR[0], EN.SPAR[1]) ? [O[0], 50] : null, wp = wandPose('pabilo', P[0], 0, P[1], 1, t, aim); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', { ribbon: true, glow: win(t, EN.SUELTA - .2, EN.SUELTA + .4) ? 1 : 0 }); });
      if (t > EN.OF - 1.6) put_(O[1] - 5, () => { const fly = lose > 0 && t < 223.6, wp = wandPose('ofelia', ofx, 0, O[1], -1, t, win(t, EN.DEMO - .2, EN.DEMO + 1) || win(t, EN.CH[0] - .3, EN.CH[1]) ? [P[0], 50] : null);
        if (fly) { const u = lose, x = lerp(wp.x, wp.x + 260, u), y = wp.y + Math.sin(u * PI) * 160; varita(t, x, y, O[1] - 5, t * 12, 'verdin', {}); } else varita(t, wp.x, wp.y, wp.z, wp.a, 'verdin', { glow: win(t, EN.DEMO - .2, EN.DEMO + 1) ? 1 : 0 }); });
    },
    fx: t2 => { const sh = (x, z, k, hit) => muralla(t2, x, 55, z - 30, 80, x < 0 ? '255,170,90' : '110,240,140', k, hit);
      /* el escudo débil de Pábilo, solo, que revienta */
      if (win(t2, 207.0, EN.POP + .3)) sh(P[0] + 40, P[1], .4 + .3 * Math.sin(t2 * 30), 0);
      if (win(t2, EN.POP, EN.POP + .6)) motas(t2, P[0] + 40, 55, P[1] - 30, 18, seg(t2, EN.POP, EN.POP + .6), '255,190,110', 70);
      /* el de Ofelia, de muestra */
      if (win(t2, EN.DEMO, EN.DEMO + 1.4)) sh(O[0] - 50, O[1], seg(t2, EN.DEMO, EN.DEMO + .3) * (1 - seg(t2, EN.DEMO + 1.1, EN.DEMO + 1.4)), 0);
      /* el combate: el chispazo de Ofelia contra el escudo (ya firme) de Pábilo, y su ¡Suelta! */
      if (win(t2, EN.CH[0], EN.CH[1])) { const u = seg(t2, EN.CH[0], EN.CH[0] + .5); bola(t2, [O[0] - 40, 60, O[1]], [P[0] + 60, 55, P[1] - 30], u, '110,240,140', 1, 8); sh(P[0] + 50, P[1], .9, seg(t2, EN.CH[0] + .5, EN.CH[0] + 1.3)); }
      if (win(t2, EN.SUELTA, EN.SUELTA + .5)) rayo(t2, [P[0] + 40, 60, P[1]], [O[0] - 30, 50, O[1]], '255,180,100', seg(t2, EN.SUELTA, EN.SUELTA + .2), 1); } });
  postFx(t, { tone: [246, 248, 255], vig: .5 });
}
/* =========================== LA PRUEBA DEL FANAL =========================== */
const FA = { A: 232.0, AMB: [235.0, 237.6], PAB: 238.4, IN: 241.2, BURST: 244.0, SAY: 244.6, BACK: 250.0, END: 252.0 };
const FA_LINE = [['vela4', -260, 2300], ['vela1', -380, 2150], ['vela6', 300, 2250], ['vela2', 420, 2120], ['vela7', -520, 2000], ['vela3', 560, 2000]];
function camFA(t) { const hall = frc(0, 2700, 1.3, -280, 30, 0, 800), fan = fcm(-80, 2800, 1.7, -260, 40, 0, 1600), pab = fcm(0, 2760, 1.4, -260, 20, 0, 1900), react = fcm(0, 1720, 2.5, -55, 70, 0, 600);
  if (t < FA.PAB) return camKeys(t, [[FA.A, hall], [FA.PAB, push(hall, 1.08)]]); if (t < FA.IN) return camKeys(t, [[FA.PAB, fan], [FA.IN, push(fan, 1.05)]]); if (t < FA.BACK) return camKeys(t, [[FA.IN, pab], [FA.BURST, push(pab, 1.12)], [FA.BACK, push(pab, 1.16)]]); return react; }
function sceneFanal(t) {
  if (t >= CF.FANAL[0] && t < CF.FANAL[1]) return sceneCineFanal(t);
  SOL.on = 0; camSet(camFA(t)); fill('#181420');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, walkU = seg(t, FA.PAB, FA.IN - .6), stream = seg(t, FA.IN, FA.IN + 1.2), burst = seg(t, FA.BURST, FA.BURST + .8), green = t > FA.BURST;
  const fanCol = t < FA.AMB[0] ? '255,236,190' : t < FA.AMB[1] + .4 ? '255,210,90' : t < FA.IN ? '255,236,190' : t < FA.BURST ? (hsh(Math.floor(t * 10), 5) < seg(t, FA.IN + .8, FA.BURST) ? '110,240,140' : '255,150,60') : '110,240,140';
  const pz = lerp(1700, 2700, sm(walkU)), py = walkU > .7 ? 60 : walkU > .5 ? 30 : 0;
  drawSalon(t, { hour: 21, fanal: { k: 1, col: fanCol, pulse: burst * (1 - seg(t, FA.BURST + 1.5, FA.BURST + 4)) + (win(t, FA.AMB[0], FA.AMB[0] + .6) ? .4 : 0) }, candles: 1, fire: .6,
    items: put_ => {
      actor(put_, 'cirila', { talk: talk(233.0, 235.6) || talk(236.4, 237.4) || talk(FA.SAY, FA.SAY + 1.6), wide: win(t, FA.BURST, FA.SAY), blink: blinkAt(t, 9) }, -360, 60, 2760, {});
      for (const [id, x, z] of FA_LINE) actor(put_, id, { wide: green && t < FA.BACK + 1, blink: blinkAt(t, x * .01) }, x, 0, z, { noMark: true, flip: x > 0 });
      const vu = seg(t, FA.AMB[0] - .6, FA.AMB[0]); if (t < FA.AMB[1] + .6) actor(put_, 'vela4', { happy: t > FA.AMB[0] + .6 }, lerp(-260, 0, vu), lerp(0, 60, vu), lerp(2300, 2700, vu), { noMark: true });
      actor(put_, 'pabilo', { flame: green ? 'verdin' : pabFlame(t, .5 + .3 * stream), fk: green ? 1.1 : lerp(.9, .5, stream), scarf: green && t > FA.BURST + .6 ? 'verdin' : 'brasa', wide: t > FA.BURST - .3, ...(walkU > 0 && walkU < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 5) }, 0, py, pz, { zs: Math.min(pz, 2600) });
      /* en el contraplano: Candela, Lucio y Ofelia */
      if (t > FA.BACK - .1) { actor(put_, 'candela', { wide: true, mouthO: false }, -230, 0, 1700, {}); actor(put_, 'lucio', { smirk: true, lidded: true }, 0, 0, 1760, {}); actor(put_, 'ofelia', { happy: true }, 240, 0, 1700, { rot: -.19, flip: true }); }
    },
    fx: t2 => { if (stream > 0 && stream < 1) bola(t2, [0, 60 + 64, 2700], [0, 260, 2900], stream, '255,180,100', 1, 7);
      if (win(t2, FA.AMB[0] - .6, FA.AMB[0] + .2)) bola(t2, [0, 60 + 50, 2690], [0, 260, 2900], seg(t2, FA.AMB[0] - .6, FA.AMB[0] + .1), '255,210,90', 1, 6);
      if (burst > 0 && burst < 1) { const c = PJ(0, -260 - 60, 2900); motas(t2, 0, 300, 2880, 40, burst, '140,255,160', 260); LGF(c[0], c[1], 900 * PS(2900) * burst, '110,240,140', .8 * (1 - burst)); } } });
  postFx(t, { tone: green ? [236, 255, 240] : [255, 244, 232], vig: .55 });
}

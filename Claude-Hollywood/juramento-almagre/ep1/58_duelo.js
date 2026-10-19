/* =====================================================================
   EL JURAMENTO ROTO · I · LA FINAL DEL TORNEO («Solo eras conveniente»), EL DUELO EN LA NIEVE (el Soplo Negro, ¡Muralla!, ¡Suelta!,
   la varita partida y los Apagadores), DESPUÉS, EL EPÍLOGO (la carta: «Nunca fui yo») y «Continuará…»
   ===================================================================== */
/* =========================== LA FINAL DEL TORNEO =========================== */
const TF = { A: 252.0, TIP: 254.0, DOUBLE: 255.6, WIN: 257.0, SAY: 258.6, RUN: 261.4, ROW: [262.6, 268.0], PUFF: 268.2, RELIT: 270.6, END: 272.0 };
const TF_P = { lucio: [-300, 1450], rival: [300, 1450], candela: [-600, 1170], cirila: [1150, 1180] };
const TF_GENTE = [['vela1', -1300, 1900], ['vela2', -1000, 2000], ['vela3', -700, 2050], ['vela4', -380, 2080], ['vela6', 380, 2080], ['vela7', 700, 2050], ['vela8', 1000, 2000], ['vela2', 1300, 1900], ['vela3', -1350, 1350], ['vela4', 1380, 1700]];
function camTF(t) { const wide = fr(0, 2300, .8, -300, 40), duel = fcm(-200, 1400, 1.25, -80, 80, 0, 600), win2 = fcm(-300, 1450, 3.0, -100, 60, 0, 700), row = fcm(-500, 1350, 2.8, -80, 70, 0, 500), puff = fcm(-520, 1340, 3.8, -85, 60, 0, 800);
  if (t < TF.TIP) return camKeys(t, [[TF.A, wide], [TF.TIP, push(wide, 1.08)]]); if (t < TF.WIN) return duel; if (t < TF.RUN) return camKeys(t, [[TF.WIN, win2], [TF.RUN, push(win2, 1.05)]]);
  if (t < TF.PUFF - .4) return camKeys(t, [[TF.RUN, row], [TF.PUFF - .4, push(row, 1.08)]]); return camKeys(t, [[TF.PUFF - .4, puff], [TF.END, push(puff, 1.05)]]); }
function sceneTorneo(t) {
  SOL.on = 0; camSet(camTF(t)); fill('#a8c4d8');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, run = seg(t, TF.RUN, TF.RUN + 1.0), cx = lerp(TF_P.candela[0], -540, sm(run)), cy = run > .5 ? 24 : 0, cz = lerp(TF_P.candela[1], 1380, sm(run)), off = win(t, TF.PUFF + .1, TF.RELIT), lose = seg(t, TF.DOUBLE + .4, TF.DOUBLE + 1.4);
  drawPatio(t, { hour: 13, season: 'invierno', snow: .5, duel: true, banners: true, wind: .3,
    items: put_ => {
      for (const [id, x, z] of TF_GENTE) actor(put_, id, { happy: win(t, TF.WIN, TF.RUN + 1), wide: win(t, TF.PUFF, TF.END), blink: blinkAt(t, x * .01 + z) }, x, hop(((t * 2.2 + x * .001) % 1), win(t, TF.WIN, TF.RUN) ? 14 : 0), z, { noMark: true, flip: x > 0 });
      actor(put_, 'cirila', { talk: talk(TF.SAY, TF.SAY + 2.6), happy: win(t, TF.WIN, TF.RUN), blink: blinkAt(t, 9) }, TF_P.cirila[0], 0, TF_P.cirila[1], { flip: true });
      actor(put_, 'vela5', { wide: t > TF.DOUBLE + .3, sad: t > TF.WIN }, TF_P.rival[0], 24, TF_P.rival[1], { noMark: true, flip: true });
      actor(put_, 'lucio', { lidded: true, happy: win(t, TF.WIN, TF.RUN + .6), talk: talk(265.0, 265.8) || talk(266.4, 268.0), smirk: t > TF.RUN + .6, fk: win(t, TF.WIN, TF.RUN) ? 1.4 : 1 }, TF_P.lucio[0], 24, TF_P.lucio[1], { flip: t > TF.RUN + .4 });
      actor(put_, 'candela', { happy: t < TF.ROW[1] - 2.8 && !off, talk: talk(254.0, 255.4) || talk(262.6, 264.6), wide: win(t, 265.0, TF.PUFF + .5), sad: t > TF.PUFF + .5, tears: t > TF.RELIT, flame: off ? 'off' : 'brasa', smoke: off, fk: t > TF.RELIT ? .45 : 1, ...(run > 0 && run < 1 ? walk(t, .14) : {}) }, cx, cy, cz, {});
      put_(TF_P.lucio[1] - 5, () => { const wp = wandPose('lucio', TF_P.lucio[0], 24, TF_P.lucio[1], 1, t, win(t, TF.DOUBLE - .3, TF.DOUBLE + .8) ? [TF_P.rival[0], 80] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'cobalto', { glow: win(t, TF.DOUBLE - .2, TF.DOUBLE + .5) ? 1 : 0 }); });
      put_(TF_P.rival[1] - 5, () => { if (lose > 0) { const x = lerp(TF_P.rival[0] - 40, 760, lose), y = 80 + Math.sin(lose * PI) * 200 - lose * 60; varita(t, x, y, TF_P.rival[1] - 5, t * 14, 'brasa', {}); } else { const wp = wandPose('vela5', TF_P.rival[0], 24, TF_P.rival[1], -1, t, [TF_P.lucio[0], 80]); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', {}); } });
    },
    fx: t2 => { if (win(t2, TF.DOUBLE, TF.DOUBLE + .5)) for (const dy of [-20, 30]) rayo(t2, [TF_P.lucio[0] + 40, 100 + dy * .3, TF_P.lucio[1]], [TF_P.rival[0] - 30, 70 + dy, TF_P.rival[1]], '110,170,255', seg(t2, TF.DOUBLE, TF.DOUBLE + .2), 1);
      if (win(t2, TF.WIN, TF.WIN + 2)) chispasColores(t2, TF.WIN + .2, TF_P.lucio[0], 140, TF_P.lucio[1], { n: 6, h: 380, cols: ['110,170,255', '255,220,120', '220,240,255'] });
      if (win(t2, TF.PUFF - .1, TF.PUFF + .6)) { const s0 = PJ(TF_P.lucio[0] - 30, -150, TF_P.lucio[1]), s1 = PJ(cx + 20, -(cy + 120), cz), u = seg(t2, TF.PUFF - .1, TF.PUFF + .4); ctx.strokeStyle = `rgba(220,230,255,${.7 * (1 - u)})`; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(lerp(s0[0], s1[0], u * .6), lerp(s0[1], s1[1], u * .6) + k * 6); ctx.quadraticCurveTo(lerp(s0[0], s1[0], u * .8), lerp(s0[1], s1[1], u * .8) - 10 + k * 6, lerp(s0[0], s1[0], u), lerp(s0[1], s1[1], u) + k * 6); ctx.stroke(); } }
      humo(t2, TF.PUFF + .1, cx, cy + 92, cz - 4, 1, 2.4); } });
  postFx(t, { tone: [255, 248, 240], vig: .5 });
}
/* =========================== EL DUELO EN LA NIEVE =========================== */
const DU = { A: 272.0, CALL: 273.0, TURN: 276.4, C1: 279.4, C2: 281.6, CLASH: [283.6, 288.6], FALL: [288.6, 289.6], UP: 290.0, SOPLO: 292.4, WIND: [296.0, 297.8], MUR: 297.2, SUELTA: 300.4, FLY: [300.8, 301.8], CIR: 302.6, LEAD: [310.6, 316.0], END: 318.0 };
const DU_P = { candela: [-420, 1400], lucio: [420, 1400], ofelia: [-700, 1750], pabilo: [700, 1750], cirila: [-1100, 2150] };
function lucioDU(t) {
  if (t < DU.TURN) { const u = seg(t, DU.A, DU.TURN); return { x: lerp(1100, DU_P.lucio[0], sm(u)), y: 0, z: lerp(1700, DU_P.lucio[1], sm(u)), moving: u > 0 && u < 1 }; }
  if (t < DU.FALL[0]) return { x: DU_P.lucio[0], y: 0, z: DU_P.lucio[1] };
  if (t < DU.UP) { const u = seg(t, ...DU.FALL); return { x: lerp(DU_P.lucio[0], 700, u), y: hop(u, 60), z: lerp(DU_P.lucio[1], 1500, u), fallen: true }; }
  if (t < DU.LEAD[0]) return { x: 700, y: 0, z: 1500 };
  const u = seg(t, ...DU.LEAD); return { x: lerp(700, 1450, u), y: 0, z: lerp(1500, 2250, u), moving: u < 1 };
}
const clashX = t => lerp(0, 260, sm(seg(t, DU.CLASH[0] + 1.4, DU.CLASH[1]))) - 60 * Math.sin(seg(t, DU.CLASH[0], DU.CLASH[0] + 1.6) * PI);
function camDU(t) {
  const wide = fr(0, 2500, .78, -300, 40), call = fcm(-420, 1400, 3.6, -50, 60, 0, 700), two = fcm(0, 1400, 1.55, -70, 80, 0, 400), clash = fcm(clashX(t), 1400, 3.6, -70, 30, 0, 800), luc = fcm(700, 1500, 3.4, -70, 60, 0, 600), shield = fcm(0, 1450, 1.6, -70, 80, 0, 500), cir = fcm(-40, 1750, .82, -110, 90, 0, 400);
  if (t < DU.CALL - .2) return wide; if (t < DU.TURN) return call; if (t < DU.CLASH[0]) return two;
  if (t < DU.CLASH[1]) return shake(clash, t, .4 + .6 * seg(t, DU.CLASH[1] - 1, DU.CLASH[1])); if (t < DU.UP) return shake(two, t, 1 - seg(t, DU.FALL[0], DU.UP));
  if (t < DU.WIND[0]) return camKeys(t, [[DU.UP, luc], [DU.SOPLO + 1, push(luc, 1.12)]]); if (t < DU.CIR) return shake(shield, t, win(t, DU.WIND[1] - .3, DU.MUR + 1.6) ? .5 : 0);
  return camKeys(t, [[DU.CIR, cir], [DU.END, push(cir, 1.06)]]);
}
function sceneDuelo(t) {
  if (t >= CF.SOPLO[0] && t < CF.SOPLO[1]) return sceneCineSoplo(t);
  SOL.on = 0; camSet(camDU(t)); fill('#101828');
  const L = lucioDU(t), talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, slow = win(t, DU.CLASH[0], DU.CLASH[1]) ? 1 : 0, wandFly = seg(t, ...DU.FLY), ofIn = seg(t, DU.MUR - 1.0, DU.MUR), pIn = seg(t, DU.SUELTA - 1.4, DU.SUELTA - .2), cirIn = seg(t, DU.CIR, DU.CIR + 1.6);
  const C = DU_P.candela, oX = lerp(DU_P.ofelia[0], -180, sm(ofIn)), oZ = lerp(DU_P.ofelia[1], 1400, sm(ofIn)), pX = lerp(1100, DU_P.pabilo[0] - 100, sm(pIn)), pZ = lerp(2000, 1600, sm(pIn));
  drawPatio(t, { hour: 22.5, snow: .9, fall: .3, season: 'invierno', wind: .25,
    items: put_ => {
      actor(put_, 'candela', { angry: t < DU.SOPLO, wide: win(t, DU.SOPLO, DU.MUR + .6), talk: talk(273.0, 275.0) || talk(279.4, 280.4), fk: t > DU.C1 ? 1.4 : 1.2, legL: win(t, DU.C2 + .2, DU.C2 + .7) ? 1 : 0, sad: t > DU.CIR + 6 }, C[0], win(t, DU.C2 + .2, DU.C2 + .7) ? 30 : 0, C[1], {});
      actor(put_, 'lucio', { lidded: t < DU.CLASH[0], angry: t > DU.CLASH[0], hurt: L.fallen, talk: talk(276.4, 277.6) || talk(281.6, 282.6) || talk(DU.SOPLO, DU.SOPLO + 1.4) || talk(309.2, 310.8), wide: win(t, DU.FLY[0], DU.CIR + 1), ...(L.moving ? walk(t, .25) : {}), fk: t > DU.FLY[0] ? .6 : 1.2 }, L.x, L.y, L.z, { flip: !(L.moving && t > DU.LEAD[0]) });
      if (t > DU.MUR - 1.0) actor(put_, 'ofelia', { angry: t < DU.SUELTA, talk: talk(DU.MUR, DU.MUR + 1.0), happy: t > DU.CIR + 8, blink: blinkAt(t, 7), ...(ofIn < 1 ? walk(t, .15) : {}) }, oX, ofIn < 1 ? hop(ofIn, 40) : 0, oZ, { rot: -.19, flip: false });
      if (t > DU.SUELTA - 1.4) actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: 1.15, angry: t < DU.CIR, talk: talk(DU.SUELTA, DU.SUELTA + .9), blink: blinkAt(t, 5), ...(pIn < 1 ? walk(t, .2) : {}) }, pX, 0, pZ, { flip: true });
      if (t > DU.CIR) { actor(put_, 'cirila', { talk: talk(303.4, 304.4) || talk(305.0, 308.0), blink: blinkAt(t, 9), ...(cirIn < 1 ? walk(t, .3) : {}) }, lerp(-1500, -900, sm(cirIn)), 0, lerp(2250, 1800, sm(cirIn)), {});
        for (const [k, dx] of [[0, 120], [1, -120]]) { const ap = seg(t, DU.CIR + .8 + k * .3, DU.LEAD[0] - .4); actor(put_, 'apagador', { ...(ap < 1 ? walk(t + k * .2, .3) : L.moving ? walk(t + k * .2, .3) : {}), blink: blinkAt(t, 11 + k) }, t < DU.LEAD[0] ? lerp(-1400 + k * 200, 700 + dx, sm(ap)) : L.x + dx, 0, t < DU.LEAD[0] ? lerp(2300, 1520 + k * 30, sm(ap)) : L.z + 20 + k * 30, { noMark: true, flip: ap > .99 && dx > 0 }); } }
      /* las varitas */
      put_(C[1] - 5, () => { const aim = win(t, DU.C1 - .3, DU.C1 + .6) || win(t, DU.CLASH[0] - .4, DU.CLASH[1]) ? [clashX(t), 70] : null, wp = wandPose('candela', C[0], 0, C[1], 1, t, aim); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', { glow: aim ? 1 : 0 }); });
      put_(L.z - 5, () => { if (t > DU.FLY[0]) { const u = wandFly, x = lerp(L.x - 40, 980, u), y = u < 1 ? 80 + Math.sin(u * PI) * 220 - u * 80 : 0; varita(t, x, Math.max(0, y), 1600, u < 1 ? t * 15 : .1, 'cobalto', { broken: seg(t, DU.FLY[1], DU.FLY[1] + .3) }); return; }
        const aim = win(t, DU.C2 - .3, DU.C2 + .6) || win(t, DU.CLASH[0] - .4, DU.CLASH[1]) ? [clashX(t), 70] : win(t, DU.SOPLO - 1, DU.WIND[1]) ? [C[0], 60] : null, wp = wandPose('lucio', L.x, L.y, L.z, -1, t, aim); varita(t, wp.x, wp.y, wp.z, wp.a, 'cobalto', { glow: aim ? 1 : 0 }); });
      if (t > DU.MUR - 1.0) put_(oZ - 5, () => { const wp = wandPose('ofelia', oX, 0, oZ, 1, t, win(t, DU.MUR, DU.SUELTA) ? [L.x, 70] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'verdin', { glow: win(t, DU.MUR, DU.MUR + 2.4) ? 1 : 0 }); });
      if (t > DU.SUELTA - 1.4) put_(pZ - 5, () => { const wp = wandPose('pabilo', pX, 0, pZ, -1, t, win(t, DU.SUELTA - .4, DU.SUELTA + .8) ? [L.x, 80] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'verdin', { ribbon: true, glow: win(t, DU.SUELTA - .2, DU.SUELTA + .5) ? 1 : 0 }); });
    },
    fx: t2 => {
      if (win(t2, DU.C1, DU.C1 + .6)) { const u = seg(t2, DU.C1, DU.C1 + .45); bola(t2, [C[0] + 40, 70, C[1]], [L.x - 40, 60, L.z], u, '255,150,60', 1, 9); if (t2 > DU.C1 + .4) muralla(t2, L.x - 50, 55, L.z - 20, 70, '110,170,255', 1 - seg(t2, DU.C1 + .45, DU.C1 + .6), seg(t2, DU.C1 + .4, DU.C1 + .6)); }
      if (win(t2, DU.C2, DU.C2 + .6)) bola(t2, [L.x - 40, 80, L.z], [C[0] + 30, 40, C[1] - 40], seg(t2, DU.C2, DU.C2 + .5), '110,170,255', 1, 9);
      if (win(t2, DU.CLASH[0], DU.CLASH[1] + .2)) { const X = clashX(t2), P = [X, 70, 1400], k = 1 - seg(t2, DU.CLASH[1], DU.CLASH[1] + .2); rayo(t2, [C[0] + 40, 72, C[1]], P, '255,150,60', 1, k, { w: 1.4, wild: 1.6 }); rayo(t2, [L.x - 40, 90, L.z], P, '110,170,255', 1, k, { w: 1.4, wild: 1.6 }); choque(t2, P, '255,150,60', '110,170,255', k * (1 + .3 * Math.sin(t2 * 30))); }
      if (win(t2, DU.CLASH[1], DU.CLASH[1] + .8)) { const c = PJ(260, -70, 1400); LGF(c[0], c[1], 1200 * PS(1400) * (1 - seg(t2, DU.CLASH[1], DU.CLASH[1] + .8)), '255,240,220', 1.2); motas(t2, 260, 70, 1400, 40, seg(t2, DU.CLASH[1], DU.CLASH[1] + .8), '255,200,160', 300); }
      if (win(t2, DU.SOPLO - 1, DU.WIND[0])) { const k = seg(t2, DU.SOPLO - 1, DU.SOPLO + .6); const c = PJ(L.x - 50, -100, L.z); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(60,80,70,${.25 * k})`; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
        for (let i = 0; i < 6; i++) { const a = t2 * 4 + i, r = (60 - 30 * k) * PS(L.z); ctx.strokeStyle = i % 2 ? 'rgba(20,30,24,.8)' : 'rgba(90,210,120,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c[0], c[1], r + i * 4, a, a + 2); ctx.stroke(); } LGF(c[0], c[1], 120 * PS(L.z), '90,210,120', .5 * k); }
      if (win(t2, DU.WIND[0], DU.WIND[1] + .4)) soplo(t2, [L.x - 50, 100, L.z], [C[0] + 20, 60, C[1]], seg(t2, DU.WIND[0], DU.WIND[1]) * (t2 > DU.MUR + .3 ? .62 : 1), 1 - seg(t2, DU.WIND[1], DU.WIND[1] + .4));
      if (win(t2, DU.MUR, DU.SUELTA + 1)) muralla(t2, oX + 70, 70, oZ - 30, 120, '110,240,140', seg(t2, DU.MUR, DU.MUR + .25) * (1 - seg(t2, DU.SUELTA + .4, DU.SUELTA + 1)), seg(t2, DU.WIND[1] - .5, DU.WIND[1] + .8));
      if (win(t2, DU.SUELTA, DU.SUELTA + .5)) rayo(t2, [pX - 40, 70, pZ], [L.x - 30, 80, L.z], '120,240,150', seg(t2, DU.SUELTA, DU.SUELTA + .18), 1);
      if (win(t2, DU.FLY[1], DU.FLY[1] + .8)) motas(t2, 980, 4, 1600, 16, seg(t2, DU.FLY[1], DU.FLY[1] + .8), '140,190,255', 50);
      if (win(t2, DU.LEAD[0] - 2, DU.LEAD[0] + .6)) { const k = Math.sin(seg(t2, DU.LEAD[0] - 2, DU.LEAD[0] + .6) * PI) * .5; hiloRojo(t2, [[L.x, 8, L.z], [pX, 6, pZ]], k, { sag: 20 }); }
      slowVig(slow);
    } });
  postFx(t, { tone: [220, 230, 255], vig: .65 });
}
/* =========================== DESPUÉS =========================== */
const DE = { A: 318.0, SAY: 320.0, TURN: 321.8, GO: [322.6, 330.4], LOOK: [325.6, 327.4], END: 336.0 };
function camDE(t) { const two = fcm(-120, 1410, 2.8, -50, 70, 0, 500), wide = fr(-200, 2300, .9, -260, 50), alone = fcm(-300, 1400, 3.8, -50, 60, 0, 800);
  if (t < DE.GO[0] + 1) return two; if (t < 330.4) return camKeys(t, [[DE.GO[0] + 1, wide], [330.4, push(wide, 1.08)]]); return camKeys(t, [[330.4, alone], [DE.END, push(alone, 1.06)]]); }
function sceneDespues(t) {
  SOL.on = 0; camSet(camDE(t)); fill('#101828');
  const go = seg(t, ...DE.GO), talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  drawPatio(t, { hour: 23, snow: 1, fall: .5, season: 'invierno', wind: .2,
    items: put_ => {
      actor(put_, 'candela', { sad: t > DE.TURN, talk: talk(DE.SAY, DE.SAY + 1.4), fk: .7, tears: t > 331, blink: blinkAt(t, 2) }, -300, 0, 1400, {});
      actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', sad: true, ...(go > 0 && go < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 5) }, lerp(60, 900, go), 0, lerp(1420, 2250, go), { flip: t < DE.TURN });
      actor(put_, 'ofelia', { ...(go > 0 && go < 1 ? walk(t + .15, .3) : {}), blink: blinkAt(t, 7), sad: win(t, ...DE.LOOK) }, lerp(260, 1100, go), 0, lerp(1480, 2300, go), { rot: -.19, flip: !win(t, ...DE.LOOK) });
    } });
  postFx(t, { tone: [220, 228, 255], vig: .7 });
}
/* =========================== EL EPÍLOGO: LA CARTA =========================== */
const EP = { A: 336.0, FLY: [339.4, 342.8], UP: 343.4, INS: [345.0, 351.4], WIDE: 351.4, THREAD: [352.4, 356.0], FRASE: [356.0, 362.0], END: 362.0 };
function camEP(t) { const a = fcm(-980, 1330, 2.7, -60, 60, 0, 500), b = fcm(-1040, 1320, 4.2, -55, 50, 0, 800), out = fcm(-900, 1300, 1.2, -120, 50, 0, 0);
  if (t < EP.UP) return camKeys(t, [[EP.A, a], [EP.UP, push(a, 1.06)]]); if (t < EP.THREAD[0]) return b; return camKeys(t, [[EP.THREAD[0], b], [EP.THREAD[1], out]]); }
function sceneEpilogo(t) {
  if (t >= EP.INS[0] && t < EP.INS[1]) return insertoCarta(t, EP.INS[0], [['Candela:', -250, -150, 46], ['Nunca fui yo.', -230, -50, 56], ['Fue Lucio.', -230, 40, 56], ['—P.', 120, 150, 50]], { burnt: true, dur: 3.6 });
  if (t >= EP.FRASE[0]) return cartelFrase(t, EP.FRASE[0], EP.FRASE[1], ['Un juramento de cera', 'no se rompe sin cobrar su precio.'], { thread: true });
  SOL.on = 0; camSet(camEP(t)); fill('#0c0a10');
  const fly = seg(t, ...EP.FLY), up = seg(t, EP.UP, EP.UP + 1), th = seg(t, ...EP.THREAD);
  drawSalon(t, { hour: 1, fire: .25 + .25 * th, candles: 0, fanal: { k: .1 }, banners: false, tables: false,
    items: put_ => {
      actor(put_, 'candela', { sad: t < EP.WIDE, wide: t > EP.WIDE, blink: blinkAt(t, 2) && t < EP.UP, fk: t > EP.WIDE ? 1.3 : .6, thread: true, tears: t < EP.FLY[0] + 4 }, -1040, 0, 1320, { flip: false });
      /* la carta llega volando desde la puerta, con un brillo verde que se va */
      if (t > EP.FLY[0] && t < EP.INS[0]) { const x = lerp(-300, -980, sm(fly)), y = lerp(90, 30, fly) + Math.sin(fly * PI * 3) * 14 + up * 50, z = lerp(900, 1290, fly); put_(z - 10, () => cartaMundo(t, x, y, z - 10, Math.sin(t * 3) * .4, .35, {})); }
      if (win(t, EP.FLY[0] - .4, EP.FLY[0] + 2.4)) { const k = Math.sin(seg(t, EP.FLY[0] - .4, EP.FLY[0] + 2.4) * PI); put_(800, () => { const p = PJ(-200, -60, 800), s = PS(800); LGT(p[0], p[1], 300 * s, '110,240,140', .5 * k); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(110,240,140,${.5 * k})`; ctx.beginPath(); ctx.arc(p[0], p[1], 14 * s, 0, TAU); ctx.fill(); ctx.restore(); }); }
    },
    fx: t2 => { if (th > 0) { hiloRojo(t2, [[-4000, 10, 1600], [-1040, 8, 1320], [2600, 14, 2900]], th * (1.2 + .3 * Math.sin(t2 * 4)), { sag: 10 }); const c = PJ(-1040, -8, 1320); LGF(c[0], c[1], 160 * PS(1320), '230,40,60', .9 * th); LGT(c[0], c[1], 400 * PS(1320), '230,40,60', .4 * th); } } });
  postFx(t, { tone: [255, 230, 220], vig: .75 });
}
/* =========================== CONTINUARÁ =========================== */
const CO = { A: 362.0, END: 372.0 };
function sceneContinuara(t) { cartelContinuara(t, CO.A, CO.END, 'Episodio II · La Deuda de Cera'); }

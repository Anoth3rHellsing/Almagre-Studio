/* =====================================================================
   EL JURAMENTO ROTO · II · EL PORCHE: el tríptico (tres caminos bajo la misma luna), Velilla abandonada (el farol, los fantasmas
   del juramento, Lucio), el duelo a tres bandas (el hilo devuelve cada golpe; el Soplo Negro), la elección (el perdón en oro,
   la cinta verde), el epílogo y «Continuará…»
   ===================================================================== */
/* =========================== EL TRÍPTICO =========================== */
const TRI = { A: 198.0, END: 208.0 };
function sceneTriptico(t) {
  const u = seg(t, TRI.A, TRI.END), strips = [
    () => { camSet({ ...fcm(-300 + u * 400, 900, 2.6, -60, 60, 0, 300), tx: -W / U / 3 }); drawLago(t, { hour: 22.6, mist: .3, moon: { x: -1200, y: -9000, r: 40 }, items: put_ => actor(put_, 'candela', { fk: .55, thread: true, ...walk(t, .3) }, -300 + u * 400, 0, 900, { noMark: true }) }); },
    () => { camSet(fcm(-170 + u * 300, 1300, 2.4, -60, 70, 0, 300)); drawParamo(t, { hour: 22.6, mist: .4, moon: { x: 0, y: -9000, r: 40 }, items: put_ => { actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: .55, thread: true, ...walk(t, .3) }, -240 + u * 300, 0, 1300, { noMark: true }); actor(put_, 'ofelia', { ...walk(t + .15, .3) }, -100 + u * 300, 0, 1320, { rot: -.19, noMark: true }); } }); },
    () => { camSet({ ...fcm(120 + u * 30, 1300, 2.8, -70, 60, 0, 400), tx: W / U / 3 }); drawTorre(t, { hour: 22.6, moon: { x: 1200, y: -9000, r: 40 }, items: put_ => actor(put_, 'lucio', { fk: .55, thread: true, lidded: true, smirk: u > .5 }, 120, 0, 1300, { noMark: true, flip: true }) }); } ];
  SOL.on = 0; fill('#000');
  strips.forEach((f, i) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(i * W / 3, 0, W / 3, H); ctx.clip(); T0(); f(); ctx.restore(); T0(); });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#05040a'; for (const i of [1, 2]) ctx.fillRect(i * W / 3 - 3 * U, 0, 6 * U, H); ctx.restore(); T0();
  postFx(t, { tone: [220, 228, 255], vig: .6 });
}
/* =========================== VELILLA: EL PORCHE ABANDONADO =========================== */
const PO = { A: 208.0, WALK: [208.0, 211.4], ALUMBRA: 212.0, LIT: 212.5, GHOST: [213.0, 219.4], ARR: [218.6, 222.0], LU: [222.4, 224.0], MOON: [226.8, 231.0], TRI: 228.6, END: 232.0 };
const GH_P = { lucio: [-430, 101, 1430], candela: [210, 55, 1300], pabilo: [-10, 36, 1190] };
const PP = { candela: [-130, 1000], pabilo: [-430, 880], ofelia: [-610, 930], lucio: [330, 1040] };
const moonPor = t => ({ x: 600, y: lerp(-5200, -12500, sm(seg(t, ...PO.MOON))), r: 50 });
function camPO(t) { const wide = fr(0, 1900, .62, -260, 30), can = fcm(-200, 1020, 3.2, -60, 60, 0, 400), gh = fcm(-90, 1300, 2.1, -90, -50, 0, 500), luc = fcm(380, 1060, 3.4, -70, 60, 0, 500), three = fcm(-140, 980, 1.6, -110, 90, 0, 250);
  if (t < PO.WALK[1]) return camKeys(t, [[PO.A, wide], [PO.WALK[1], push(wide, 1.15)]]); if (t < PO.GHOST[0]) return can; if (t < PO.ARR[0]) return gh; if (t < PO.LU[0]) return three; if (t < PO.MOON[0]) return luc; return camKeys(t, [[PO.MOON[0], three], [PO.END, push(three, 1.05)]]); }
function scenePorche2(t) {
  SOL.on = 0; camSet(camPO(t)); fill('#101828');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, w = seg(t, ...PO.WALK), arr = seg(t, ...PO.ARR), lu = seg(t, ...PO.LU), gh = Math.sin(seg(t, ...PO.GHOST) * PI);
  const cx = lerp(-60, PP.candela[0], sm(w)), cz = lerp(500, PP.candela[1], sm(w));
  drawPorche(t, { hour: 22.4, old: 1, snow: 1, fall: .3, lamp: t > PO.LIT ? 1 : 0, lit: 0, moon: moonPor(t), wind: .3,
    items: put_ => {
      actor(put_, 'candela', { fk: .55, thread: true, ...(w > 0 && w < 1 ? walk(t, .3) : {}), talk: talk(PO.ALUMBRA, PO.ALUMBRA + .9), wide: win(t, PO.GHOST[0], PO.GHOST[0] + 2), blink: blinkAt(t, 2) }, cx, 0, cz, { flip: t > PO.LU[0] });
      if (t > PO.ARR[0]) { actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: .55, thread: true, ...(arr < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 5) }, lerp(-1300, PP.pabilo[0], sm(arr)), 0, PP.pabilo[1], {}); actor(put_, 'ofelia', { ...(arr < 1 ? walk(t + .15, .3) : {}), blink: blinkAt(t, 7), wide: t > PO.LU[0] }, lerp(-1500, PP.ofelia[0], sm(arr)), 0, PP.ofelia[1], { rot: -.19 }); }
      if (t > PO.LU[0] - .2) actor(put_, 'lucio', { fk: .6, thread: true, lidded: true, smirk: t > 226.8, talk: talk(224.0, 225.2) || talk(226.0, 227.2), ...(lu < 1 ? walk(t, .3) : {}) }, lerp(900, PP.lucio[0], sm(lu)), 0, lerp(1300, PP.lucio[1], sm(lu)), { flip: true });
      /* los fantasmas de los tres niños, jurando otra vez en el porche */
      if (gh > .01) for (const [id, [x, y, z]] of Object.entries(GH_P)) put_(z - 2, () => fantasmaPx(id, { nino: true, flame: 'off', happy: true }, x, y, z, .85 * gh));
      put_(cz - 4, () => { const wp = wandPose('candela', cx, 0, cz, -1, t, win(t, PO.ALUMBRA - .2, PO.LIT + .3) ? [PRC.LAMP.x, PRC.LAMP.h] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', { glow: win(t, PO.ALUMBRA, PO.LIT) ? .8 : 0 }); });
    },
    fx: t2 => { if (win(t2, PO.ALUMBRA, PO.LIT + .1)) bola(t2, [cx - 40, 60, cz], [PRC.LAMP.x, PRC.LAMP.h + 30, PRC.LAMP.z], seg(t2, PO.ALUMBRA, PO.LIT), '255,180,100', 1, 7);
      if (gh > .01) hiloRojo(t2, Object.values(GH_P).map(([x, y, z]) => [x, y + 6, z]), .7 * gh, { loop: true, sag: 14 });
      if (t2 > PO.TRI) { const k = seg(t2, PO.TRI, PO.TRI + 1.2); hiloRojo(t2, [[cx, 8, cz], [PP.pabilo[0], 8, PP.pabilo[1]], [PP.lucio[0], 8, PP.lucio[1]]], k * (1 + .3 * Math.sin(t2 * 6)), { loop: true, sag: 4, tense: true }); } } });
  postFx(t, { tone: [220, 228, 255], vig: .65 });
}
/* =========================== EL DUELO A TRES BANDAS =========================== */
const DT = { A: 232.0, C1: 232.6, HIT1: 233.2, LAUGH: 235.4, SU: 239.0, HIT2: 239.5, CL: [241.0, 245.5], UP: 247.4, SO: 250.6, WIND: [251.2, 252.8], LEAP: [251.4, 252.2], CATCH: [252.8, 254.4], BURST: [254.4, 256.0], SNAP: 256.4, END: 262.0 };
const CEN = [ (PP.candela[0] + PP.pabilo[0] + PP.lucio[0]) / 3, 70, (PP.candela[1] + PP.pabilo[1] + PP.lucio[1]) / 3 ];
function camDT(t) { const three = fcm(-140, 980, 1.6, -110, 90, 0, 250), two = fcm(-230, 940, 2.6, -70, 70, 0, 400), luc = fcm(380, 1060, 3.2, -70, 60, 0, 500), clash = fcm(CEN[0], CEN[2], 2.2, -70, 50, 0, 300), sky = fr(-100, 1900, .7, -500, 60);
  if (t < DT.LAUGH) return shake(three, t, win(t, DT.HIT1, DT.HIT1 + .4) ? .8 : 0); if (t < DT.SU) return luc; if (t < DT.HIT2 + .2) return three; if (t < DT.CL[0]) return shake(two, t, win(t, DT.HIT2, DT.HIT2 + .4) ? .6 : 0);
  if (t < DT.CL[1]) return shake(clash, t, .4 + .6 * seg(t, DT.CL[1] - 1, DT.CL[1])); if (t < DT.UP) return shake(three, t, 1 - seg(t, DT.CL[1], DT.UP)); if (t < DT.WIND[0]) return luc;
  if (t < DT.CATCH[0]) return three; if (t < DT.BURST[0]) return shake(two, t, .5); if (t < DT.SNAP) return shake(sky, t, .6); return camKeys(t, [[DT.SNAP, three], [DT.END, push(three, 1.06)]]); }
function sceneDuelo3(t) {
  SOL.on = 0; camSet(camDT(t)); fill('#101828');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, back = seg(t, DT.CL[1], DT.CL[1] + .8) * (1 - seg(t, DT.UP - .6, DT.UP)), leap = seg(t, ...DT.LEAP), hit = (a) => win(t, a, a + .9);
  const C = PP.candela, P = [lerp(PP.pabilo[0], -320, sm(leap)), lerp(PP.pabilo[1], 960, sm(leap))], L = PP.lucio, slow = win(t, ...DT.CL) ? 1 : 0, burst = seg(t, ...DT.BURST);
  drawPorche(t, { hour: 22.4, old: 1, snow: 1, fall: .3, lamp: 1, lampBurst: burst, lit: 0, moon: { x: 600, y: -12500, r: 50 }, wind: .3,
    items: put_ => {
      actor(put_, 'candela', { fk: .7, thread: true, angry: t < DT.SO, hurt: hit(DT.HIT1) || back > .3, wide: win(t, DT.SO, DT.BURST[1]), talk: talk(DT.C1, DT.C1 + .8), blink: blinkAt(t, 2) }, C[0] - back * 120, hop(back, 30), C[1] - back * 40, {});
      actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: .7, thread: true, angry: t < DT.SO, hurt: hit(DT.HIT2) || back > .3 || win(t, ...DT.CATCH), talk: talk(DT.SU, DT.SU + .8), ...(leap > 0 && leap < 1 ? walk(t, .1) : {}), blink: blinkAt(t, 5) }, P[0] - back * 100, hop(back, 30) + hop(leap, 50), P[1] - back * 40, {});
      actor(put_, 'ofelia', { wide: true, blink: blinkAt(t, 7) }, PP.ofelia[0], 0, PP.ofelia[1], { rot: -.19 });
      actor(put_, 'lucio', { fk: .8, thread: true, angry: t > DT.UP, lidded: t < DT.UP, smirk: win(t, DT.LAUGH, DT.SU), hurt: hit(DT.HIT1) || hit(DT.HIT2) || back > .3, talk: talk(DT.LAUGH, DT.LAUGH + 3.2) || talk(DT.UP, DT.UP + 2.4) || talk(DT.SO, DT.SO + 1.2), wide: t > DT.SNAP }, L[0] + back * 120, hop(back, 30), L[1] + back * 40, { flip: true });
      put_(C[1] - 4, () => { const aim = win(t, DT.C1 - .3, DT.C1 + .5) || win(t, ...DT.CL) ? [CEN[0], 70] : null, wp = wandPose('candela', C[0] - back * 120, 0, C[1], 1, t, aim); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', { glow: aim ? 1 : 0 }); });
      put_(P[1] - 4, () => { const aim = win(t, DT.SU - .3, DT.SU + .5) || win(t, ...DT.CL) ? [CEN[0], 70] : null, wp = wandPose('pabilo', P[0], 0, P[1], 1, t, aim); varita(t, wp.x, wp.y, wp.z, wp.a, 'verdin', { glow: aim ? 1 : 0 }); });
      put_(L[1] - 4, () => { const aim = win(t, ...DT.CL) ? [CEN[0], 70] : win(t, DT.SO - 1, DT.WIND[1]) ? [C[0], 60] : null, wp = wandPose('lucio', L[0] + back * 120, 0, L[1], -1, t, aim); varita(t, wp.x, wp.y, wp.z, wp.a, 'blanco', { glow: aim ? 1 : 0, broken: seg(t, DT.SNAP, DT.SNAP + .3) }); });
    },
    fx: t2 => {
      const thr = (k, o = {}) => hiloRojo(t2, [[C[0] - back * 120, 8, C[1]], [P[0], 8, P[1]], [L[0] + back * 120, 8, L[1]]], k, { loop: true, sag: 4, tense: true, ...o });
      thr(win(t2, DT.HIT1, DT.HIT1 + .5) || win(t2, DT.HIT2, DT.HIT2 + .5) ? 2.2 : 1.1 + .2 * Math.sin(t2 * 6), { gold: 0 });
      if (win(t2, DT.C1, DT.HIT1)) bola(t2, [C[0] + 40, 60, C[1]], [L[0] - 40, 60, L[1]], seg(t2, DT.C1, DT.HIT1), '255,150,60', 1, 9);
      if (win(t2, DT.SU, DT.HIT2)) rayo(t2, [P[0] + 40, 60, P[1]], [L[0] - 40, 60, L[1]], '120,240,150', seg(t2, DT.SU, DT.SU + .2), 1);
      if (win(t2, DT.CL[0], DT.CL[1] + .2)) { const k = 1 - seg(t2, DT.CL[1], DT.CL[1] + .2); rayo(t2, [C[0] + 40, 60, C[1]], CEN, '255,150,60', 1, k, { w: 1.3, wild: 1.5 }); rayo(t2, [P[0] + 40, 60, P[1]], CEN, '120,240,150', 1, k, { w: 1.3, wild: 1.5 }); rayo(t2, [L[0] - 40, 70, L[1]], CEN, '110,170,255', 1, k, { w: 1.3, wild: 1.5 }); choque(t2, CEN, '255,150,60', '120,240,150', k * 1.2); }
      if (win(t2, DT.CL[1], DT.CL[1] + .8)) { const c = PJ(CEN[0], -CEN[1], CEN[2]); LGF(c[0], c[1], 1400 * PS(CEN[2]) * (1 - seg(t2, DT.CL[1], DT.CL[1] + .8)), '255,240,220', 1.2); motas(t2, CEN[0], 70, CEN[2], 40, seg(t2, DT.CL[1], DT.CL[1] + .8), '255,220,200', 300); }
      if (win(t2, DT.SO - 1, DT.WIND[0])) { const k = seg(t2, DT.SO - 1, DT.SO + .4), c = PJ(L[0] - 50, -100, L[1]); for (let i = 0; i < 6; i++) { const a = t2 * 4 + i, r = (60 - 30 * k) * PS(L[1]); ctx.strokeStyle = i % 2 ? 'rgba(20,30,24,.8)' : 'rgba(90,210,120,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c[0], c[1], r + i * 4, a, a + 2); ctx.stroke(); } }
      if (win(t2, DT.WIND[0], DT.CATCH[0] + .2)) soplo(t2, [L[0] - 50, 100, L[1]], [P[0] + 20, 30, P[1]], seg(t2, ...DT.WIND), 1);
      if (win(t2, ...DT.CATCH)) { const u = seg(t2, ...DT.CATCH); hiloRojo(t2, [[C[0], 8, C[1]], [P[0], 8, P[1]]], 2.4, { tense: true, sag: 0 }); const c = PJ((C[0] + P[0]) / 2, -10, (C[1] + P[1]) / 2); for (let i = 0; i < 8; i++) { const a = t2 * 9 + i, r = (30 + 20 * u) * PS(C[1]); ctx.strokeStyle = i % 2 ? 'rgba(20,30,24,.9)' : 'rgba(90,210,120,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c[0], c[1], r + i * 3, a, a + 1.6); ctx.stroke(); } LGF(c[0], c[1], 260 * PS(C[1]), '90,210,120', .8); }
      if (burst > 0 && burst < 1) { const x = (C[0] + P[0]) / 2, z = (C[1] + P[1]) / 2; soplo(t2, [x, 10, z], [x + 200, 3000, z + 400], burst, 1 - burst * .6); const c = PJ(x, -60, z); LGF(c[0], c[1], 1600 * PS(z) * (1 - burst), '200,255,210', 1.3 * (1 - burst)); }
      if (win(t2, DT.SNAP, DT.SNAP + .8)) motas(t2, L[0] - 40, 60, L[1], 16, seg(t2, DT.SNAP, DT.SNAP + .8), '200,210,230', 40);
      slowVig(slow);
    } });
  postFx(t, { tone: [220, 228, 255], vig: .65 });
}
/* =========================== LA ELECCIÓN =========================== */
const EL = { A: 262.0, STEP: [262.6, 264.0], LU: 266.4, YES: 270.8, GOLD: [271.4, 273.2], MOTES: [273.0, 276.6], NO: 276.6, TIE: [278.6, 281.0], LAMPS: 283.0, BYE: 284.6, VAN: [286.0, 288.0], END: 292.0 };
function camEL(t) { const three = fcm(-100, 1000, 1.45, -110, 80, 0, 200), two = fcm(-260, 960, 3.0, -55, 60, 0, 400), luc = fcm(380, 1060, 3.2, -70, 60, 0, 500), pab = fcm(-340, 960, 3.6, -55, 60, 0, 500);
  if (t < EL.LU) return two; if (t < EL.YES) return luc; if (t < EL.NO) return camKeys(t, [[EL.YES, two], [EL.NO, push(two, 1.06)]]); if (t < EL.TIE[0]) return pab; if (t < EL.LAMPS) return camKeys(t, [[EL.TIE[0], pab], [EL.LAMPS, push(pab, 1.06)]]); return camKeys(t, [[EL.LAMPS, three], [EL.END, push(three, 1.06)]]); }
function sceneEleccion(t) {
  SOL.on = 0; camSet(camEL(t)); fill('#101828');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, step = seg(t, ...EL.STEP), gold = seg(t, ...EL.GOLD), mo = seg(t, ...EL.MOTES), tie = seg(t, ...EL.TIE), van = seg(t, ...EL.VAN);
  const C = [lerp(PP.candela[0], -220, step), lerp(PP.candela[1], 980, step)], P = [-320, 960], O = [lerp(PP.ofelia[0], -440, sm(tie)), lerp(PP.ofelia[1], 940, sm(tie))], L = PP.lucio;
  drawPorche(t, { hour: 22.6, old: 1, snow: 1, fall: .25, lamp: 0, lampBurst: 1, lit: 0, moon: { x: 600, y: -12500, r: 50 }, wind: .25,
    items: put_ => {
      actor(put_, 'candela', { fk: .7, thread: mo < 1, gold: gold > .4, sad: t < EL.YES, happy: win(t, EL.MOTES[0], EL.NO), tears: win(t, EL.YES, 278), talk: talk(262.0, 262.8) || talk(263.6, 264.8), ...(step > 0 && step < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 2) }, C[0], 0, C[1], {});
      actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: .8, thread: true, ribbon: t > EL.TIE[1] - .4, talk: talk(EL.YES, EL.YES + 1.6) || talk(EL.NO, EL.NO + 1.0), happy: win(t, EL.MOTES[0], EL.NO), angry: win(t, EL.NO, EL.TIE[0] + .5), blink: blinkAt(t, 5) }, P[0], 0, P[1], { flip: win(t, EL.NO - .2, EL.TIE[0]) ? false : true });
      actor(put_, 'ofelia', { talk: talk(279.6, 281.6), happy: t > EL.TIE[1], ...(tie > 0 && tie < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 7) }, O[0], 0, O[1], { rot: -.19 });
      if (van < 1) actor(put_, 'lucio', { fk: .6, thread: true, smirk: t < EL.YES, angry: t > EL.NO, talk: talk(EL.LU, EL.LU + 3.6) || talk(EL.BYE, EL.BYE + 1.4), wide: win(t, EL.YES, EL.NO) }, L[0], 0, L[1], { flip: true, a: 1 - van, sq: 1 - van * .6 });
      /* los faroles de los Apagadores que se acercan por el camino */
      if (t > EL.LAMPS) for (let i = 0; i < 4; i++) { const u = seg(t, EL.LAMPS + i * .3, EL.END), x = lerp(-2600 - i * 200, -1600 - i * 120, u), z = 1800 + i * 160; put_(z, () => { const p = PJ(x, -110 + Math.sin(t * 6 + i) * 4, z), s = PS(z); EMIT.push(() => { ctx.fillStyle = 'rgba(255,214,140,.95)'; ctx.fillRect(p[0] - 5 * s, p[1] - 8 * s, 10 * s, 14 * s); }); LGT(p[0], p[1], 160 * s, '255,190,110', .45); }); }
    },
    fx: t2 => { /* el hilo Candela–Pábilo, que se vuelve de oro y se deshace en motas */
      if (mo < 1) hiloRojo(t2, [[C[0], 8, C[1]], [P[0], 8, P[1]]], 1.2 * (1 - mo), { gold, sag: 4, cut: mo });
      if (mo > 0 && mo < 1) motas(t2, (C[0] + P[0]) / 2, 10, (C[1] + P[1]) / 2, 40, mo, '255,220,120', 90);
      /* los hilos con Lucio siguen rojos; cuando se va, el de Pábilo se estira hacia la oscuridad */
      const lx = van > 0 ? lerp(L[0], 3200, van) : L[0], lz = van > 0 ? lerp(L[1], 2800, van) : L[1];
      hiloRojo(t2, [[P[0], 8, P[1]], [lx, 8, lz]], 1, { sag: 6, tense: van > 0 }); hiloRojo(t2, [[C[0], 8, C[1]], [lx, 8, lz]], .9 * (1 - mo * .2), { sag: 6, tense: van > 0 });
      if (tie > 0) { const p = PJ(P[0], -6, P[1]); LGF(p[0], p[1], 50 * PS(P[1]), '110,240,140', .7 * tie); }
      if (van > 0 && van < 1) humo(t2, EL.VAN[0], L[0], 40, L[1], 1, 2.4); } });
  postFx(t, { tone: [220, 228, 255], vig: .65 });
}
/* =========================== EL EPÍLOGO =========================== */
const EI = { A: 292.0, LOOK: [296.2, 297.6], MOOR: 300.0, SAY1: 304.0, SAY2: 306.4, END: 312.0 };
function sceneEpilogo2(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  if (t < EI.MOOR) { SOL.on = 0; camSet(camKeys(t, [[EI.A, fcm(-100, 1150, 2.0, -70, 70, 0, 300)], [EI.MOOR, fcm(-100, 1150, 1.8, -80, 70, 0, 300)]])); fill('#a090a8'); const go = seg(t, EI.A + .4, EI.MOOR);
    drawPorche(t, { hour: 6.7, old: 1, snow: 1, lamp: 0, lampBurst: 1, lit: 0, moon: false, wind: .15,
      items: put_ => { actor(put_, 'candela', { fk: .7, sad: true, blink: blinkAt(t, 2) }, 0, 36, 1190, {});
        actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: .8, thread: true, ribbon: true, ...walk(t, .32), blink: blinkAt(t, 5) }, lerp(-300, -1500, go), 0, lerp(980, 820, go), { flip: true });
        actor(put_, 'ofelia', { ...walk(t + .1, .32), blink: blinkAt(t, 7), sad: win(t, ...EI.LOOK) }, lerp(-180, -1380, go), 0, lerp(1000, 840, go), { rot: -.19, flip: !win(t, ...EI.LOOK) }); } });
    return postFx(t, { tone: [255, 240, 236], vig: .6 }); }
  SOL.on = 0; camSet(camKeys(t, [[EI.MOOR, fcm(200, 1500, 2.6, -60, 70, 0, 300)], [EI.END, fcm(200, 1500, 3.4, -60, 60, 0, 600)]])); fill('#a090a8');
  drawParamo(t, { hour: 6.4, mist: .7, moon: false, wind: .7,
    items: put_ => actor(put_, 'lucio', { fk: .6, thread: true, lidded: true, talk: talk(EI.SAY1, EI.SAY1 + 1.6) || talk(EI.SAY2, EI.SAY2 + 2.4), smirk: t > 309 }, 200, 0, 1500, {}),
    fx: t2 => { hiloRojo(t2, [[200, 8, 1500], [-3000, 30, 3600]], .9 + .2 * Math.sin(t2 * 4), { sag: 20 }); hiloRojo(t2, [[200, 8, 1500], [-2400, 30, 4800]], .9 + .2 * Math.sin(t2 * 4 + 1), { sag: 20 }); } });
  postFx(t, { tone: [255, 236, 236], vig: .6 });
}
/* =========================== CONTINUARÁ =========================== */
const CO2 = { A: 312.0, END: 322.0 };
function sceneContinuara2(t) { cartelContinuara(t, CO2.A, CO2.END, 'Episodio III · La Última Luna'); }

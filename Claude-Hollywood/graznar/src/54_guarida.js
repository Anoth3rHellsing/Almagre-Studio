/* =====================================================================
   LICENCIA PARA GRAZNAR · EN LA GUARIDA: la caja con patas, la gelatina, el monólogo con diapositivas, el cuac-fu,
   la consola, el rayo invertido (los vecinos recuperan el color) y el botón que dice NO PULSAR
   ===================================================================== */
const SC5 = { A: 170.0, TILE: 185.4, DROP: [186.0, 186.4], TURN: [189.2, 190.4], SLIDES: 201.0, BACK: 221.0, EXIT: [232.0, 235.6], SPLOT: 241.0, ALARM: 242.0, FIGHT: 247.6,
  HITS: [248.4, 250.6, 252.8, 255.6], HAT: [254.8, 257.2], DONE: 261.6, TOCON: [264.0, 265.6], INS1: [266.0, 270.4], LEV: [269.4, 270.0], RAINBOW: [270.8, 276.4], SWEEP: [274.4, 275.4],
  TRO_GO: [283.0, 286.0], BEIGE_IN: [284.4, 285.6], INS2: [291.4, 293.0], PRESS: 292.4, SELF: 293.4, ZAPB: [300.8, 301.8], END: 306.0 };
const JX = GU.JEL.x, JZ = GU.JEL.z, CBX = 420;
const BEC_IDLE = [[-620, 600], [-490, 600], [-360, 600], [-230, 600], [-560, 800], [-300, 800]];
/* ---------- Ramiro ---------- */
function ramiroGu(t) {
  const base = { spy: true, feet: true };
  if (t < SC5.DROP[1]) { const u = seg(t, SC5.A, SC5.TILE); return { box: true, x: lerp(-760, JX, eio(u)), z: lerp(470, JZ, u), walking: u > 0 && u < 1, stop: t > SC5.TILE }; }
  if (t < SC5.SPLOT) { const sl = .5 + .5 * Math.sin(t * 1.3); return { x: JX + Math.sin(t * .7) * 10, y: 34 + Math.sin(t * 1.1) * 6, z: JZ, f: { ...base, nohat: false, wide: t < 190.4, angry: win(t, 221.4, 227.4), blink: win(t, 236.4, 240.6) || (t * .4) % 1 < .04, quack: false, chop: win(t, 239.6, 241) }, inJelly: true, rot: Math.sin(t * .9) * .08 + (t > 239.4 ? (t - 239.4) * 5 : 0) }; }
  /* la pelea: alrededor del sitio de la gelatina */
  if (t < SC5.TOCON[0]) {
    const land = seg(t, SC5.SPLOT, SC5.SPLOT + .5), [h0, h1, h2, h3] = SC5.HITS;
    const f = { ...base, angry: t > SC5.ALARM, shades: t > SC5.DONE, kick: win(t, h0 - .2, h0 + .5) || win(t, h2 - .2, h2 + 1.6), chop: win(t, h1 - .2, h1 + .5) || win(t, SC5.HAT[0] - .2, SC5.HAT[0] + .3), nohat: win(t, SC5.HAT[0], SC5.HAT[1]) };
    const flip = t < h0 + .6 ? true : t < h1 + .6 ? false : t < h2 + 1.8 ? true : t < SC5.HAT[1] ? true : false;
    const hopY = Math.max(hop(seg(t, h0 - .3, h0 + .2), 30), hop(seg(t, h1 - .3, h1 + .2), 20), hop(seg(t, h2 - .4, h2 + 1.6), 60));
    return { x: JX, y: land < 1 ? hop(land, 50) : hopY, z: JZ, f, flip, rot: win(t, h2 - .4, h2 + 1.6) ? seg(t, h2 - .4, h2 + 1.6) * TAU * 2 : 0 };
  }
  if (t < SC5.TOCON[1]) { const u = seg(t, SC5.TOCON[0], SC5.TOCON[1]); return { x: lerp(JX, CBX, u), y: u > .7 ? hop((u - .7) / .3, 40) + lerp(0, 55, (u - .7) / .3) : 0, z: lerp(JZ, 668, u), f: { ...base, shades: true, ...waddle(t) } }; }
  return { x: CBX, y: 55, z: 668, f: { ...base, shades: !win(t, 286, 299), wide: win(t, 285.6, 288), chop: win(t, SC5.LEV[0] - .4, SC5.LEV[1] + .2) || win(t, SC5.PRESS - .3, SC5.PRESS + .4), blink: (t * .5) % 1 < .05 }, flip: t > 284 && t < 300 };
}
/* ---------- los becarios ---------- */
function becIdle(t, i) { const [x, z] = BEC_IDLE[i], alarm = t > SC5.ALARM; return { x, z, f: { blink: (t * .4 + i * .2) % 1 < .05, wide: alarm, angry: win(t, 182.4, 185) && i === 3 }, flip: false, bob: alarm ? 0 : (Math.floor(t * 8 + i) % 2) }; }
const greeter = t => { const x = t < 175.0 ? lerp(-140, -330, seg(t, 173.0, 175.0)) : -330; return { x, z: 470, f: { happy: win(t, 175.6, 181), angry: win(t, 182.4, 186), blink: (t * .4) % 1 < .05, ...(win(t, 173, 175) ? walk(t, .26) : {}) }, flip: true }; };
const FIGHTERS = [{ to: [-210, 470], land: [-620, 420], from: [-800, 470] }, { to: [120, 470], land: [640, 420], from: [-800, 500] }, { to: [-190, 600], land: [-420, 820], from: [-800, 560] }, { to: [-560, 520], land: [-580, 520], from: [-800, 520] }];
function fighter(t, i) {
  const F = FIGHTERS[i], hit = SC5.HITS[i], run0 = SC5.ALARM + .6 + i * .35, run1 = run0 + 1.6;
  if (t < run0) return null;
  if (t < hit) { const u = seg(t, run0, run1); return { x: lerp(F.from[0], F.to[0], u), z: lerp(F.from[1], F.to[1], u), y: 0, f: { angry: true, ...(u < 1 ? walk(t, .16) : {}) }, flip: F.to[0] > JX }; }
  const dur = i === 2 ? 2.0 : 1.0, u = seg(t, hit, hit + dur);
  if (i === 3) return { x: F.to[0], z: F.to[1], y: 0, f: { wide: true }, rot: -1.57 * eio(seg(t, hit, hit + .5)), lie: true, flip: false };
  return { x: lerp(F.to[0], F.land[0], u), z: lerp(F.to[1], F.land[1], u), y: hop(u, i === 2 ? 160 : 110), f: { wide: true }, rot: u * (i === 1 ? 6 : -6) + (u >= 1 ? 0 : 0), lie: u >= 1, flip: F.to[0] > JX };
}
/* ---------- el Doctor Beige ---------- */
function beigeGu(t) {
  if (t < SC5.TURN[0] - .1) return { hidden: true, x: GU.CHAIR.x, z: GU.CHAIR.z + 50 };
  if (t < SC5.EXIT[0]) return { x: GU.CHAIR.x, y: 30, z: GU.CHAIR.z + 50, f: { blink: (t * .35) % 1 < .05, laugh: win(t, 198, 200.6) || win(t, 227.6, 231.6), angry: win(t, 224, 231.6), point: win(t, 227.6, 231.6) }, flip: true, seated: true };
  if (t < SC5.EXIT[1]) { const u = seg(t, SC5.EXIT[0], SC5.EXIT[1]); return { x: lerp(GU.CHAIR.x, -820, u), y: 0, z: lerp(GU.CHAIR.z + 50, 600, u), f: { laugh: true, ...walk(t, .24) }, flip: true }; }
  if (t < SC5.BEIGE_IN[0]) return null;
  const u = seg(t, SC5.BEIGE_IN[0], SC5.BEIGE_IN[1]), party = t > SC5.ZAPB[0] + .5;
  return { x: lerp(-820, 40, u), y: t > 302 ? Math.abs(Math.sin(t * 7)) * 10 : 0, z: lerp(480, 600, u), f: { ...(u < 1 ? walk(t, .2) : {}), angry: !party && t < 300.6, wide: win(t, 291.4, 295) || win(t, SC5.ZAPB[0], SC5.ZAPB[1]), point: win(t, 295, 299), party, laugh: party }, flip: false, zap: seg(t, SC5.ZAPB[0], SC5.ZAPB[1]) };
}
/* ---------- la cuenta atrás que muestran el rayo y la consola ---------- */
function mmss(s) { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
const countTxt = t => t < SC5.BACK ? '--:--' : t < SC5.SELF ? mmss(Math.min(300, 300 - (t - SC5.BACK - 11))) : mmss(15 - (t - SC5.SELF) + 1.6);
const beamAim = t => t < SC5.SWEEP[0] ? [-520, -230, GU.ZB] : t < SC5.SWEEP[1] ? [lerp(-520, 640, seg(t, SC5.SWEEP[0], SC5.SWEEP[1])), -40, 860] : [-520, -230, GU.ZB];
function camGu(t) {
  const wide = { x: -200, y: -150, zoom: .95, ty: 20 }, greet = fr(-300, 470, 2.6, -30, 40), jel = fr(JX, JZ, 2.4, -70, 20), bei = fr(GU.CHAIR.x, GU.CHAIR.z + 50, 2.2, -80, 20, -30), duo = fr(80, 600, 1.45, -70, 20), fight = fr(JX - 40, 520, 1.6, -50, 40), con = fr(CBX - 30, 668, 2.6, -80, 30), tro = fr(640, 860, 1.9, -50, 30), bIn = fr(40, 600, 2.2, -60, 30), duo2 = fr(80, 640, 1.15, -80, 30);
  if (t < 175.0) return camKeys(t, [[SC5.A, { ...wide, x: -420 }], [175.0, wide]]);
  if (t < SC5.TILE) return greet;
  if (t < 188.4) return shake(fr(JX, JZ, 1.7, -80, 20), t, win(t, SC5.DROP[1], SC5.DROP[1] + .5) ? 1.5 : 0);
  if (t < 190.6) return bei;
  if (t < 193.8) return push(bei, 1.08);
  if (t < 196.2) return jel;
  if (t < SC5.SLIDES) return duo;
  if (t < 224.0) return jel;
  if (t < 227.6) return duo;
  if (t < SC5.EXIT[0]) return push(bei, 1.1);
  if (t < 236.2) return duo;
  if (t < SC5.SPLOT) return camKeys(t, [[236.2, jel], [SC5.SPLOT, push(jel, 1.35)]]);
  if (t < SC5.FIGHT) return shake(fight, t, win(t, SC5.SPLOT, SC5.SPLOT + .6) ? 1.2 : 0);
  if (t < SC5.DONE) return shake(fight, t, SC5.HITS.some(h => win(t, h, h + .25)) ? .8 : 0);
  if (t < SC5.TOCON[0]) return push(fr(JX, JZ, 2.6, -24, 20), 1);
  if (t < 268.0) return fr(250, 620, 1.6, -60, 30);
  if (t < SC5.SWEEP[0]) return { x: 0, y: -170, zoom: 1.0, ty: 10 };
  if (t < SC5.TRO_GO[0]) return tro;
  if (t < 288.8) return bIn;
  if (t < 291.4) return con;
  if (t < 295.0) return shake(duo2, t, .4);
  if (t < 299.4) return bIn;
  if (t < 300.8) return con;
  return shake(bIn, t, win(t, SC5.ZAPB[0], SC5.ZAPB[1]) ? 1 : .3);
}
function sceneGu(t) {
  if (win(t, SC5.SLIDES, SC5.BACK)) { const n = Math.min(4, Math.floor((t - SC5.SLIDES) / 4)); diapo(t, n, SC5.SLIDES + n * 4); postFx(t, { tone: [255, 248, 236], vig: .4 }); return; }
  if (win(t, SC5.INS1[0], SC5.INS1[1])) { consolaTop(t, { lev: eio(seg(t, SC5.LEV[0], SC5.LEV[1])), txt: countTxt(t), wing: 0, wingIn: seg(t, 267.6, 269.2) }); postFx(t, { tone: [255, 240, 230], vig: .5 }); return; }
  if (win(t, SC5.INS2[0], SC5.INS2[1])) { consolaTop(t, { lev: 1, cap: eio(seg(t, 291.6, 292.0)), press: t > SC5.PRESS, txt: countTxt(t), wing: 1, wingIn: seg(t, 291.6, 292.2), alarm: t > SC5.PRESS }); postFx(t, { tone: [255, 236, 230], vig: .5 }); return; }
  SOL.on = 0; camSet(camGu(t)); fill('#202226');
  const R = ramiroGu(t), Bg = beigeGu(t), alarm = t > SC5.ALARM && t < SC5.TOCON[1] || t > SC5.PRESS, rainbow = win(t, SC5.RAINBOW[0], SC5.END);
  const chairRot = eio(seg(t, SC5.TURN[0], SC5.TURN[1]));
  drawGuarida(t, { dark: alarm, chair: t < SC5.EXIT[0] ? chairRot : 1,
    ray: { charge: t > SC5.BACK ? .6 : .2, txt: countTxt(t), alarm: t > SC5.PRESS, rainbow, aim: rainbow ? .25 : 0 },
    con: { lev: t > SC5.LEV[1] ? 1 : 0, cap: t > 292 ? 1 : 0, press: t > SC5.PRESS },
    beam: rainbow ? { k: 1, rainbow: true } : null,
    items: put_ => {
      /* la baldosa NO PISAR, el charco de gelatina, la gelatina */
      put_(JZ + 80, () => { const P = poly3([[JX - 40, -.4, JZ - 30], [JX + 40, -.4, JZ - 30], [JX + 40, -.4, JZ + 30], [JX - 40, -.4, JZ + 30]]); if (P) { ctx.fillStyle = t > SC5.TILE ? 'rgb(200,60,50)' : 'rgb(220,190,60)'; ctx.fill(P); const c = PJ(JX, -.4, JZ); ctx.fillStyle = '#222'; ctx.font = `700 ${Math.max(4, 9 * PS(JZ))}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('NO PISAR', c[0], c[1] + 3 * PS(JZ)); } jellyPuddle(clamp((t - SC5.SPLOT) / .4)); });
      if (t > SC5.DROP[0] - .1 && t < SC5.SPLOT) put_(JZ - GU.JEL.d / 2, () => jellyBox(t, { drop: seg(t, SC5.DROP[0], SC5.DROP[1]), squash: t > SC5.DROP[1] ? .4 * Math.exp(-(t - SC5.DROP[1]) * 4) * Math.cos((t - SC5.DROP[1]) * 18) : 0, wob: .3 + (t > 239 ? (t - 239) * .8 : 0) }));
      /* Ramiro */
      if (R.box) put_(R.z, () => { boxDisguise(t, R.x, R.z, { walking: R.walking }); posMark('ramiro', R.x, 0, R.z, 46); });
      else put_(R.inJelly ? JZ + 1 : R.z - .5, () => { if (!R.inJelly) pxShadow('ramiro', R.x, R.z, R.y, { w: 12 }); pxDraw('ramiro', R.f, R.x, R.y, R.z, { flip: R.flip, rot: R.rot }); posMark('ramiro', R.x, R.y, R.z, 40); });
      /* la caja vacía que queda tirada después de la gelatina */
      if (t > SC5.DROP[1] && t < SC5.SPLOT + .2) put_(JZ - 70, () => boxDisguise(t, JX - 110, JZ - 70, { empty: true, lift: 0 }));
      /* los becarios de los cubículos y el que da la bienvenida */
      for (let i = 0; i < BEC_IDLE.length; i++) { if (t > SC5.ALARM + .4 && i < 4) continue; const b = becIdle(t, i); put_(b.z, () => pxDraw('becario', b.f, b.x, b.bob, b.z, { flip: b.flip })); }
      if (t > 172 && t < SC5.DROP[1] + 2) { const g = greeter(t); put_(g.z, () => { pxShadow('becario', g.x, g.z, 0); pxDraw('becario', g.f, g.x, 0, g.z, { flip: g.flip }); posMark('becario', g.x, 0, g.z, 63); }); }
      for (let i = 0; i < 4; i++) { const b = fighter(t, i); if (!b) continue; put_(b.z, () => { if (!b.lie) pxShadow('becario', b.x, b.z, b.y); pxDraw('becario', b.f, b.x, b.lie && i !== 3 ? 0 : b.y, b.z, { flip: b.flip, rot: b.rot }); if (i === 0 || i === 3) posMark('becario', b.x, 0, b.z, 63); }); }
      /* el Doctor y su silla, Grapita */
      if (t < SC5.EXIT[0]) put_(GU.CHAIR.z + 60, () => chairSeat(chairRot));
      if (Bg && !Bg.hidden) put_(Bg.z, () => { if (!Bg.seated) pxShadow('beige', Bg.x, Bg.z, Bg.y); const u = Bg.zap ?? 0;
        if (u > 0 && u < 1) { pxDraw('beige', { ...Bg.f, party: false }, Bg.x, Bg.y || 0, Bg.z, { flip: Bg.flip, a: 1 - u }); pxDraw('beige', { ...Bg.f, party: true }, Bg.x, Bg.y || 0, Bg.z, { flip: Bg.flip, a: u }); }
        else pxDraw('beige', Bg.f, Bg.x, Bg.y || 0, Bg.z, { flip: Bg.flip });
        posMark('beige', Bg.x, Bg.y || 0, Bg.z, 122);
        if (Bg.seated) grapita(Bg.x - 40, 52, Bg.z - 12, t, win(t, 190.4, 192) || win(t, 197.6, 198.6)); });
      /* los vecinos convertidos, en sus pedestales (la estantería de trofeos) */
      for (const [x, z, id] of GU.TRO) { const back = seg(t, SC5.SWEEP[0] + (x - 560) / 400, SC5.SWEEP[1] + (x - 560) / 400), go = seg(t, SC5.TRO_GO[0], SC5.TRO_GO[1]);
        put_(z, () => { box3({ x0: x - 30, x1: x + 30, y0: -20, y1: 0, z0: z - 24, z1: z + 24 }, { front: [80, 80, 86], top: [110, 110, 116] }); if (go >= 1) return;
          const gx = lerp(x, -820, go), gy = go > 0 ? 0 : 20, gz = lerp(z, 640, go); zapDraw(id, go > 0 ? { ...walk(t, .2), happy: true } : { wide: back >= 1 }, gx, gy, gz, 1 - back, { rainbow: true, flip: go > 0 }); if (back >= 1) posMark(id, gx, gy, gz, 63); }); }
    },
    fx: t2 => {
      if (t2 > SC5.SPLOT) jellyChunks(t2, t2 - SC5.SPLOT);
      if (win(t2, SC5.HAT[0], SC5.HAT[1])) { const [x, y, z] = boomerang(seg(t2, SC5.HAT[0], SC5.HAT[1]), [JX, -40, JZ], [-560, -50, 520], 40), p = toPx(PJ(x, y, z)); fedoraPx(p[0], p[1], 16 * PS(z) * U, t2 * 20); }
      if (win(t2, SC5.HITS[2] - .4, SC5.HITS[2] + 1.6)) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 30; i++) { const a = hsh(i, 1) * TAU, r0 = H * (.35 + hsh(i, 2) * .2); ctx.beginPath(); ctx.moveTo(W / 2 + Math.cos(a) * r0, H / 2 + Math.sin(a) * r0); ctx.lineTo(W / 2 + Math.cos(a) * r0 * 1.8, H / 2 + Math.sin(a) * r0 * 1.8); ctx.stroke(); } ctx.restore(); T0(); }
      if (win(t2, SC5.ZAPB[0] - .4, SC5.ZAPB[1]) && Bg) zapBolt(t2, [GU.RAY.x + 20, -300, GU.RAY.z], [Bg.x, -60, Bg.z], 1, true);
    } });
  if (alarm) grade([255, 190 + 50 * Math.sin(t * 6), 190 + 50 * Math.sin(t * 6)]);
  postFx(t, { tone: [240, 240, 236], vig: .6 });
  bigWord('¡SPLURT!', t, SC5.DROP[1], SC5.DROP[1] + 1.2, '#9ef07a', { y: .26, size: 52 });
  bigWord('¡SPLOTCH!', t, SC5.SPLOT, SC5.SPLOT + 1.2, '#9ef07a', { y: .26, size: 52 });
  bigWord('¡ZAS!', t, SC5.HITS[0], SC5.HITS[0] + .8, '#ffd84a', { y: .3, dx: -.2, size: 70 });
  bigWord('¡PAF!', t, SC5.HITS[1], SC5.HITS[1] + .8, '#ffd84a', { y: .3, dx: .2, size: 70 });
  bigWord('¡CUAC-FU!', t, SC5.HITS[2], SC5.HITS[2] + 1.8, '#ff8a5a', { y: .24, size: 50, still: true });
  bigWord('¡TOC!', t, SC5.HITS[3], SC5.HITS[3] + .8, '#ffd84a', { y: .3, dx: -.25, size: 70 });
  if (t > SC5.SELF && t < SC5.END) bigWord('AUTODESTRUCCIÓN: ' + mmss(15 - (t - SC5.SELF) + 1.6), t, SC5.SELF, SC5.END, '#ff5a4a', { y: .08, size: 110, still: true });
}

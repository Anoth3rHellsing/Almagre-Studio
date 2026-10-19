/* =====================================================================
   SOLO SE NADA DOS VECES · EL CRÁTER (el lago que es una tapa: ¡CLONC!), LA CUEVA (la fiesta, el Barón, el sensor,
   la Nube, el despegue, la lluvia, el segundo baño) y LA NUBE SOBRE LA BAHÍA
   ===================================================================== */
const RM = { A: 176.0, DIVE: [184.4, 185.8], CLONC: 185.8, REVEAL: [187.2, 189.0], KLAX: 192.0, OPEN: [192.6, 194.6], FALL: [193.2, 194.0], JUMP: [195.8, 197.4], END: 200.0 };
const R_RIM = { x: -160, z: 884 }, B_RIM = { x: 170, z: 892 }, LIDH = -CR.DEEP;
function ramiroRim(t) {
  const base = { spy: true, feet: true };
  if (t < RM.DIVE[0]) return { x: R_RIM.x, y: 0, z: R_RIM.z, f: { ...base, shades: t < 182.6, blink: blinkAt(t, 1), wide: win(t, 178.2, 180.6) }, rot: 0 };
  if (t < RM.CLONC) { const u = seg(t, RM.DIVE[0], RM.CLONC); return { x: lerp(R_RIM.x, 0, u), y: lerp(0, LIDH, u * u) + hop(u, 120) * (1 - u), z: lerp(R_RIM.z, CR.ZC, u), f: { ...base, chop: true }, rot: lerp(0, 1.4, u) }; }
  if (t < RM.FALL[0]) return { x: 0, y: LIDH, z: CR.ZC, f: { ...base, blink: win(t, 190.6, 191.4), wide: t > RM.KLAX }, flat: true };
  const u = seg(t, RM.FALL[0], RM.FALL[1]); return { x: 0, y: LIDH - u * u * 900, z: CR.ZC, f: { ...base, wide: true }, rot: u * 3, falling: true };
}
function beigeRim(t) {
  if (t < RM.JUMP[0]) return { x: B_RIM.x, y: 0, z: B_RIM.z, f: { party: true, blink: blinkAt(t, 9), wide: win(t, RM.CLONC, 187.4) || t > RM.FALL[0], laugh: win(t, 187.6, 190.2) } };
  const u = seg(t, RM.JUMP[0], RM.JUMP[1]); return { x: lerp(B_RIM.x, 0, u), y: lerp(0, LIDH - 500, u * u) + hop(u, 160) * (1 - u), z: lerp(B_RIM.z, CR.ZC, u), f: { party: true, laugh: true }, rot: u * 4, falling: u > .55 };
}
function camRim(t) {
  const wide = { x: 0, y: -600, z: 450, zoom: .7, ty: -590 }, two = fr(30, 860, 2.0, -60, 120), lid = { x: 0, y: 420, z: 1660, zoom: 1.7, ty: -800 };
  if (t < 183.0) return camKeys(t, [[RM.A, push(wide, .95)], [178.2, two], [183.0, push(two, 1.05)]]);
  if (t < RM.CLONC + .2) return wide;
  if (t < 186.4) return shake(wide, t, .6);
  if (t < RM.KLAX) return camKeys(t, [[186.4, lid], [RM.KLAX, push(lid, 1.15)]]);
  if (t < RM.FALL[1] + .4) return shake(push(lid, 1.15), t, .25);
  if (t < 195.6) return two;
  return wide;
}
/* estrellitas de mareo alrededor de la cabeza (px) */
function dizzy(t, x, y, z) { const p = toPx(PJ(x, -y, z)), R = 24 * PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 4; i++) { const a = t * 4 + i * TAU / 4, sx = p[0] + Math.cos(a) * R, sy = p[1] + Math.sin(a) * R * .35, r = 5 * U * PS(z) * 2; ctx.fillStyle = i % 2 ? 'rgb(255,230,90)' : 'rgb(255,255,220)'; ctx.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r, an = k / 10 * TAU - PI / 2; ctx.lineTo(sx + Math.cos(an) * rr, sy + Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); } ctx.restore(); T0(); }
/* lo que cae por la rendija de la tapa se recorta a la rendija */
function gapClip(op) { const g = op * CR.R1 * 1.3, P = poly3([[-g, CR.DEEP, CR.ZC - CR.R1 * 1.1], [g, CR.DEEP, CR.ZC - CR.R1 * 1.1], [g, CR.DEEP, CR.ZC + CR.R1 * 1.1], [-g, CR.DEEP, CR.ZC + CR.R1 * 1.1]]), L = poly3(ellR(0, CR.ZC, CR.R1 * 1.25, CR.R1, CR.DEEP, 48)); if (P) ctx.clip(P); if (L) ctx.clip(L); }
function sceneRim(t) {
  SOL.on = 0; camSet(camRim(t)); fill('#ffc890');
  const R = ramiroRim(t), B = beigeRim(t), op = sm(seg(t, RM.OPEN[0], RM.OPEN[1]));
  drawRim(t, { reveal: seg(t, RM.REVEAL[0], RM.REVEAL[1]), open: op,
    items: put_ => {
      const drawR = () => { if (R.flat) { const c = pxCell('ramiro', R.z), [fx, fy] = pxFoot(R.x, R.y, R.z); pxBlit(elencoCanvas('ramiro', R.f), fx, fy, c, { sq: .45 }); dizzy(t, R.x, R.y + 16, R.z); }
        else pxDraw('ramiro', R.f, R.x, R.y, R.z, { rot: R.rot }); posMark('ramiro', R.x, R.y, R.z, 40); };
      if (R.falling) put_(CR.ZC + 1000, () => { ctx.save(); gapClip(op); drawR(); ctx.restore(); T0(); });
      else put_(R.y < -100 ? CR.ZC - 5 : R.z, () => { if (R.y > -10) pxShadow('ramiro', R.x, R.z, 0, { w: 12 }); drawR(); });
      const drawB = () => { pxDraw('beige', B.f, B.x, B.y, B.z, { rot: B.rot }); posMark('beige', B.x, B.y, B.z, 120); };
      if (B.falling) put_(CR.ZC + 1000, () => { ctx.save(); gapClip(op); drawB(); ctx.restore(); T0(); });
      else put_(B.y < -100 ? CR.ZC - 5 : B.z, () => { if (B.y > -10) pxShadow('beige', B.x, B.z, 0); drawB(); });
    } });
  postFx(t, { tone: [255, 236, 214], vig: .55 });
  bigWord('¡CLONC!', t, RM.CLONC, RM.CLONC + 1.2, '#f3ead6', { y: .3, size: 54 });
  if (win(t, RM.KLAX, RM.OPEN[1])) grade(null, [Math.floor(t * 3) % 2 ? 60 : 0, 0, 0]);
}
/* =========================== LA CUEVA =========================== */
const LR = { A: 200.0, LAND1: [200.4, 201.4], LAND2: [201.8, 202.8], SLIDE: [203.2, 204.4], SPOT: 206.4, PARTY: 216.6, BOX: [218.4, 228.4], POP: 229.0, STOP: 230.0, DESC: [230.2, 233.2],
  COUNT0: 258.0, B1: [259.6, 261.4], DODGE: [259.7, 260.7], B2: [262.4, 264.2], WALK: [268.0, 270.2], FIZZ: [270.8, 273.2], THROW: [284.6, 286.0], IGN: 288.0, LIFT: [288.4, 292.0],
  BACK: 301.0, FLOOD: [301.0, 307.0], DRY: [305.6, 311.6], PARTY2: 312.0, DIVE: [317.8, 318.6], BJUMP: [319.0, 319.8], END: 324.0 };
const BEC_L = [[-420, 1200], [-200, 1320], [20, 1220], [220, 1340], [-320, 1460], [120, 1480]];
const R_STAND = { x: 1000, z: 1320 }, BAR_POS = { x: 1600, z: 1420 }, DANCE = { x: -640, z: 1180 };
const countAt = t => t < LR.COUNT0 ? '--' : t < LR.IGN ? String(Math.max(0, Math.ceil(LR.IGN - t))).padStart(2, '0') : '00';
function ramiroLair(t) {
  const base = { spy: true, feet: true };
  if (t < LR.LAND1[0]) return null;
  if (t < LR.LAND1[1]) { const u = seg(t, LR.LAND1[0], LR.LAND1[1]); return { x: -1380, y: lerp(2600, 300, u * u), z: 1080, f: { ...base, wide: true }, rot: u * 6 }; }
  if (t < LR.SLIDE[0]) return { x: -1380, y: 300, z: 1080, f: { ...base, wide: t < 202.2, blink: blinkAt(t, 1) } };
  if (t < LR.SLIDE[1]) { const u = seg(t, LR.SLIDE[0], LR.SLIDE[1]); return { x: lerp(-1380, -950, u), y: lerp(300, 0, sm(u)), z: lerp(1080, 1050, u), f: { ...base }, rot: .5 * Math.sin(u * PI) }; }
  if (t < LR.BOX[0]) return { x: -950, y: 0, z: 1050, f: { ...base, shades: t > 208.6, blink: blinkAt(t, 1) } };
  if (t < LR.POP) { const u = seg(t, LR.BOX[0] + .4, LR.BOX[1]); return { box: true, x: lerp(-950, R_STAND.x, u), z: lerp(1050, R_STAND.z, u), walking: u > 0 && u < 1, lift: 0 }; }
  if (t < LR.POP + .5) return { box: true, x: R_STAND.x, z: R_STAND.z, lift: sm(seg(t, LR.POP, LR.POP + .5)), f: base };
  if (t < LR.DODGE[0]) return { x: R_STAND.x, y: 0, z: R_STAND.z, f: { ...base, shades: true, angry: win(t, 254.2, 256.2), blink: blinkAt(t, 1) } };
  if (t < LR.DODGE[1]) { const u = seg(t, LR.DODGE[0], LR.DODGE[1]); return { x: R_STAND.x - 60 * u, y: hop(u, 170), z: R_STAND.z, f: { ...base, chop: true, kick: true, shades: true }, rot: -u * TAU }; }
  if (t < LR.B2[0]) return { x: R_STAND.x - 60, y: 0, z: R_STAND.z, f: { ...base, shades: true, chop: t < 261.4 } };
  if (t < LR.B2[1]) { const u = seg(t, LR.B2[0], LR.B2[1]); return { x: lerp(R_STAND.x - 60, 480, sm(u)), y: 0, z: R_STAND.z, f: { ...base, wide: true, nohat: win(t, 262.6, 264.6) }, rot: -.2 * Math.sin(u * PI) }; }
  if (t < LR.WALK[0]) return { x: 480, y: 0, z: R_STAND.z, f: { ...base, nohat: t < 264.6, blink: blinkAt(t, 1), wide: win(t, 265, 267.6) } };
  if (t < LR.WALK[1]) { const u = seg(t, LR.WALK[0], LR.WALK[1]); return { x: lerp(480, BAR_POS.x - 92, u), y: 0, z: lerp(R_STAND.z, BAR_POS.z, u), f: { ...base, shades: true, ...waddle(t, .32) } }; }
  if (t < LR.IGN + 1.2) return { x: BAR_POS.x - 92, y: 0, z: BAR_POS.z, f: { ...base, shades: true, blink: blinkAt(t, 1), chop: win(t, LR.THROW[0] - .2, LR.THROW[0] + .3) } };
  if (t < LR.DIVE[0]) { const u = seg(t, 296, 300); return { x: lerp(BAR_POS.x - 92, -760, u), y: 0, z: lerp(BAR_POS.z, 2080, u), f: { ...base, shades: t > 312, ...(u > 0 && u < 1 ? waddle(t) : { blink: blinkAt(t, 1) }) }, flip: u > 0 && u < 1 ? true : false }; }
  if (t < LR.DIVE[1]) { const u = seg(t, LR.DIVE[0], LR.DIVE[1]); return { x: lerp(-760, -360, u), y: hop(u, 140) - u * 20, z: lerp(2080, 2420, u), f: { ...base, chop: true }, rot: u * 1.4 }; }
  return { swim: true, x: -360 + Math.sin(t * .6) * 30, z: 2420, f: { shades: true, blink: blinkAt(t, 1), quack: win(t, 322.0, 322.4) } };
}
function beigeLair(t) {
  const P = { party: true };
  if (t < LR.LAND2[0]) return null;
  if (t < LR.LAND2[1]) { const u = seg(t, LR.LAND2[0], LR.LAND2[1]); return { x: -1250, y: lerp(2600, 280, u * u), z: 1120, f: { ...P, laugh: true }, rot: u * 5 }; }
  if (t < LR.SLIDE[0] + .3) return { x: -1250, y: 280, z: 1120, f: { ...P, laugh: true } };
  if (t < LR.SLIDE[1] + .3) { const u = seg(t, LR.SLIDE[0] + .3, LR.SLIDE[1] + .3); return { x: lerp(-1250, -760, u), y: lerp(280, 0, sm(u)), z: 1120, f: { ...P, laugh: true } }; }
  if (t < LR.PARTY) return { x: -760, y: 0, z: 1120, f: { ...P, blink: blinkAt(t, 9), wide: win(t, 206.4, 210.2), laugh: win(t, 210.4, 216.4) } };
  if (t < LR.STOP) { const u = seg(t, LR.PARTY, LR.PARTY + .8), bt = Math.floor(t * 120 / 60) % 2; return { x: lerp(-760, DANCE.x, u), y: bt * 6, z: lerp(1120, DANCE.z, u), f: { ...P, laugh: true, legL: bt, legR: 1 - bt } }; }
  if (t < 296) return { x: DANCE.x, y: 0, z: DANCE.z, f: { ...P, wide: win(t, LR.STOP, 233) || win(t, 286.6, 292), blink: blinkAt(t, 9), laugh: win(t, 281.4, 284) } };
  if (t < LR.BJUMP[0]) { const u = seg(t, 297, 301); return { x: lerp(DANCE.x, -980, u), y: 0, z: lerp(DANCE.z, 2140, u), f: { ...P, blink: blinkAt(t, 9), laugh: win(t, 312.4, 315) } }; }
  if (t < LR.BJUMP[1]) { const u = seg(t, LR.BJUMP[0], LR.BJUMP[1]); return { x: lerp(-980, -620, u), y: hop(u, 120), z: lerp(2140, 2560, u), f: { ...P, laugh: true }, rot: u * .6 }; }
  return { swim: true, x: -620 + Math.sin(t * .5 + 1) * 24, z: 2560, f: { ...P, laugh: win(t, 320.4, 322), blink: blinkAt(t, 9) } };
}
function baronLair(t) {
  if (t < LR.DESC[0]) return null;
  const S = BAR_POS;
  if (t < LR.DESC[1]) { const u = eio(seg(t, LR.DESC[0], LR.DESC[1])); return { x: lerp(1800, S.x, u), y: lerp(560, 230, u), z: lerp(2900, S.z, u), f: { angry: true }, jet: .5 }; }
  const aim = Math.PI / 2;
  if (t < LR.B1[0]) return { x: S.x, y: 230, z: S.z, f: { angry: !win(t, 241.6, 247) || t > 246, laugh: win(t, 250.0, 253.4) || win(t, 256.2, 258), wide: win(t, 238.8, 240) }, jet: .4 };
  if (t < LR.B2[1] + .4) { const bl = win(t, LR.B1[0], LR.B1[1]) || win(t, LR.B2[0], LR.B2[1]); return { x: S.x, y: 230, z: S.z, f: { angry: true, blow: bl, laugh: win(t, LR.B2[1], LR.B2[1] + .4) }, jet: .4, rot: aim * .55, blast: bl }; }
  if (t < LR.WALK[1]) return { x: S.x, y: lerp(230, 4, seg(t, 266, 268)), z: S.z, f: { laugh: win(t, 264.6, 266.4), angry: t > 266.4 }, jet: .3, rot: aim * lerp(.55, 1, seg(t, 266, 268)) };
  if (t < LR.IGN) { const fz = win(t, LR.FIZZ[0], LR.FIZZ[1]); return { x: S.x, y: 4, z: S.z, f: { angry: fz, wide: win(t, 273.4, 284) || win(t, 286.4, 288), blow: fz && Math.floor(t * 5) % 2 === 0 }, jet: .25, rot: aim, fizz: fz }; }
  if (t < LR.BACK) return { x: S.x, y: lerp(4, 260, seg(t, LR.IGN, LR.IGN + 1)), z: S.z, f: { wide: true }, jet: .4, rot: aim * (1 - seg(t, LR.IGN, LR.IGN + 1)) };
  /* mojado, luego se seca él solo, contento */
  const dry = seg(t, LR.DRY[0], LR.DRY[1]), x = lerp(S.x, 640, seg(t, LR.BACK, LR.BACK + 3)), z = lerp(S.z, 1760, seg(t, LR.BACK, LR.BACK + 3));
  return { x, y: 160, z, f: { wet: dry < .6, wide: win(t, LR.BACK, 305.2), happy: dry > .2, laugh: win(t, 309.4, 311.6) }, jet: t > LR.DRY[0] ? .9 : .35, drying: dry > 0 && dry < 1 };
}
function becLair(t, i) {
  const [x0, z0] = BEC_L[i], flip = x0 > -100;
  const looking = t > LR.SPOT - .2 && t < LR.PARTY, dancing = (t > LR.PARTY + .4 && t < LR.STOP) || t > LR.PARTY2, bt = Math.floor(t * 120 / 60 + i) % 2;
  const f = { blink: blinkAt(t, 20 + i), wide: looking || win(t, LR.STOP, 233.4) || win(t, LR.IGN, 292), happy: dancing || win(t, 281.4, 284.2) };
  return { x: x0, z: z0, y: dancing ? bt * 5 : 0, f: { ...f, legL: dancing ? bt : 0, legR: dancing ? 1 - bt : 0 }, flip: looking ? true : flip };
}
function camLair(t) {
  const wide = fr(0, 2000, .62, -900, 20), pile = fr(-1250, 1090, 2.8, -240, 40), becs = fr(-100, 1320, 2.6, -40, 40), beigeC = fr(-700, 1180, 3.6, -70, 40, 40), danceW = fr(-330, 1280, 2.2, -100, 50),
    ram = fr(R_STAND.x, R_STAND.z, 4.2, -40, 30, 40), bar = fr(BAR_POS.x - 60, BAR_POS.z, 3.0, -280, 40), duel = fr((R_STAND.x + BAR_POS.x) / 2, BAR_POS.z, 1.7, -160, 30), face = fr(BAR_POS.x - 90, BAR_POS.z, 4.4, -60, 40),
    rocket = fr(0, 2600, .8, -900, 0), pool = fr(-520, 2420, 2.8, -100, 60), stop = fr(1200, 1600, 1.3, -300, 20), dry = fr(640, 1760, 3.0, -220, 40);
  if (t < LR.SLIDE[1]) return camKeys(t, [[LR.A, push(pile, .75)], [LR.SLIDE[1], pile]]);
  if (t < LR.SPOT) return camKeys(t, [[LR.SLIDE[1], pile], [LR.SPOT, push(pile, .8)]]);
  if (t < 210.4) return becs;
  if (t < 213.6) return beigeC;
  if (t < 215.4) return push(becs, 1.1);
  if (t < LR.PARTY + .6) return push(beigeC, 1.1);
  if (t < LR.BOX[0] + .4) return danceW;
  if (t < LR.BOX[1]) { const R = ramiroLair(t); return camKeys(t, [[LR.BOX[0] + .4, danceW], [LR.BOX[0] + 1.6, fr(R.x, R.z, 2.6, -40, 40)], [LR.BOX[1], fr(R.x, R.z, 2.6, -40, 40)]]); }
  if (t < LR.STOP) return ram;
  if (t < LR.DESC[1]) return camKeys(t, [[LR.STOP, stop], [LR.DESC[1], duel]]);
  if (t < 236.8) return bar;
  if (t < 238.8) return ram;
  if (t < 250.0) return camKeys(t, [[238.8, bar], [250.0, push(bar, 1.15)]]);
  if (t < 256.2) return push(ram, .9);
  if (t < LR.COUNT0) return push(bar, 1.2);
  if (t < LR.B2[1] + .6) return shake(duel, t, win(t, LR.B1[0], LR.B1[1]) || win(t, LR.B2[0], LR.B2[1]) ? .5 : 0);
  if (t < LR.WALK[0]) return beigeC;
  if (t < LR.FIZZ[1]) return camKeys(t, [[LR.WALK[0], duel], [LR.FIZZ[0], face], [LR.FIZZ[1], push(face, 1.08)]]);
  if (t < 281.4) return face;
  if (t < 284.4) return becs;
  if (t < 285.0) return duel;
  if (t < 286.6) return rocket;
  if (t < LR.IGN) return push(face, 1.05);
  if (t < LR.LIFT[1]) return shake(camKeys(t, [[LR.IGN, rocket], [LR.LIFT[1], { ...rocket, ty: rocket.ty + 900 }]]), t, .7);
  if (t < 303.0) return camKeys(t, [[LR.BACK, push(wide, 1.05)], [303.0, push(wide, 1.15)]]);
  if (t < 305.6) { const B = baronLair(t); return fr(B.x - 40, B.z, 2.6, -B.y - 60, 40); }
  if (t < 312.4) return camKeys(t, [[305.6, dry], [312.4, push(dry, 1.1)]]);
  if (t < 315.0) return beigeC;
  if (t < LR.DIVE[0]) return camKeys(t, [[315.0, pool], [LR.DIVE[0], push(pool, 1.05)]]);
  return camKeys(t, [[LR.DIVE[0], push(pool, 1.05)], [LR.END, push(pool, 1.2)]]);
}
/* las toallas de papel que vuelan con el chorro (px) */
function towelsFly(t, t0, from, to) { const a = t - t0; if (a < 0 || a > 3) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 24; i++) { const u = clamp(a / (1.2 + hsh(i, 1))), x = lerp(from[0], to[0] + (hsh(i, 2) - .5) * W * .5, u), y = lerp(from[1], to[1], u) - Math.sin(u * PI) * H * (.1 + hsh(i, 3) * .2) + u * u * H * .2, s = (14 + hsh(i, 4) * 10) * U;
  ctx.globalAlpha = 1 - clamp((a - 2.2) / .8); ctx.save(); ctx.translate(x, y); ctx.rotate(a * (3 + hsh(i, 5) * 5) + i); ctx.fillStyle = 'rgb(246,246,240)'; ctx.fillRect(-s, -s * .6, 2 * s, 1.2 * s); ctx.strokeStyle = 'rgba(150,150,160,.7)'; ctx.lineWidth = U; ctx.strokeRect(-s, -s * .6, 2 * s, 1.2 * s); ctx.restore(); } ctx.restore(); T0(); }
function sceneLair(t) {
  SOL.on = 0; camSet(camLair(t)); fill('#201820');
  const R = ramiroLair(t), B = beigeLair(t), Bn = baronLair(t), storm = t > LR.BACK, fl = seg(t, LR.FLOOD[0], LR.FLOOD[1]);
  const rocketY = t < LR.LIFT[0] ? 0 : t < LR.BACK ? Math.pow(seg(t, LR.LIFT[0], LR.LIFT[1]), 1.8) * 4200 : null;
  const party = (t > LR.PARTY && t < LR.STOP) || t > LR.PARTY2 ? 1 : 0;
  drawLair(t, { rocketY, fire: t > LR.IGN && t < LR.BACK ? Math.min(1, (t - LR.IGN) / .4) : 0, shake: t > LR.IGN && t < LR.BACK ? 1 : 0, count: countAt(t), party, storm, flood: fl, rain: storm ? 1 - .3 * seg(t, 316, 324) : 0, tank: .8,
    rings: R && R.swim ? [[Math.floor(t / .9) * .9, R.x, 2420, .5], [LR.DIVE[1], -360, 2420, .9], [LR.BJUMP[1], -620, 2560, .8]] : [],
    items: put_ => {
      for (let i = 0; i < BEC_L.length; i++) { const b = becLair(t, i); put_(b.z, () => { pxShadow('becario', b.x, b.z, b.y); pxDraw('becario', b.f, b.x, b.y, b.z, { flip: b.flip });
        const p = PJ(b.x, -b.y - 44, b.z - 2), s = PS(b.z); ctx.fillStyle = 'rgb(246,246,240)'; ctx.fillRect(p[0] - 22 * s, p[1], 44 * s, 6 * s); ctx.fillRect(p[0] + (b.flip ? -22 : 14) * s, p[1], 8 * s, 18 * s);   // la toalla al cuello
        if (i === 0 || i === 2) posMark(i ? 'becario2' : 'becario', b.x, b.y, b.z, 63); }); }
      if (R) put_(R.swim ? 2420 : R.z, () => {
        if (R.box) { boxDisguise(t, R.x, R.z, { lift: R.lift, walking: R.walking }); if (R.lift > .3) pxDraw('ramiro', R.f, R.x, 0, R.z); posMark('ramiro', R.x, 0, R.z, 46); return; }
        if (R.swim) { swimDuck(t, R.x, 2420, { f: R.f }); return; }
        if (R.y < 10) pxShadow('ramiro', R.x, R.z, R.y, { w: 12 }); pxDraw('ramiro', R.f, R.x, R.y, R.z, { rot: R.rot, flip: R.flip }); posMark('ramiro', R.x, R.y, R.z, 40); });
      if (B) put_(B.swim ? 2560 : B.z, () => {
        if (B.swim) { const c = pxCell('beige', 2560), [fx, fy] = pxFoot(B.x, -40 + Math.sin(t * 2) * 3, 2560), cv = elencoCanvas('beige', B.f); pxBlit(cv, fx, fy, c, { crop: cv.height - 14 }); flotador(B.x, 30 - Math.sin(t * 2) * 3, 2556, 1, { k: 2.2 }); posMark('beige', B.x, 0, 2560, 90); return; }
        if (B.y < 10) pxShadow('beige', B.x, B.z, B.y); pxDraw('beige', B.f, B.x, B.y, B.z, { rot: B.rot }); posMark('beige', B.x, B.y, B.z, 120);
        if (win(t, LR.PARTY, LR.PARTY + .6)) { const p = toPx(PJ(B.x + 50, -110, B.z)), s = PS(B.z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgb(236,92,124)'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 60 * s * sm(seg(t, LR.PARTY, LR.PARTY + .3)), p[1] - 10 * s); ctx.stroke(); ctx.restore(); T0(); } });
      if (Bn) put_(Bn.z, () => { baronDraw(t, Bn.x, Bn.y, Bn.z, Bn.f, { jet: Bn.jet, rot: Bn.rot, shadow: Bn.y < 300 });
        if (Bn.drying) { const [fx, fy] = pxFoot(Bn.x, Bn.y + 60, Bn.z); steamPuffs(t, fx, fy, 40 * PS(Bn.z) * U, .8, { n: 10, rise: 2.4 }); }
        if (Bn.fizz) { const [fx, fy] = pxFoot(Bn.x - 70, Bn.y + 40, Bn.z); if (Math.floor(t * 5) % 2 === 0) steamPuffs(t, fx, fy, 10 * PS(Bn.z) * U, .6, { n: 4, rise: 1 }); } });
    },
    fx: t2 => {
      /* los chorros contra Ramiro */
      if (Bn && Bn.blast) { const A = pxFoot(Bn.x - 80, Bn.y + 40, Bn.z), Bp = win(t2, LR.B1[0], LR.B1[1]) ? pxFoot(-1350, 120, 1100) : pxFoot(R_STAND.x - 200, 40, R_STAND.z); blastPx(t2, A, Bp, 1, 1); }
      towelsFly(t2, LR.B1[0] + .3, pxFoot(-1350, 200, 1100), pxFoot(-200, 600, 1300));
      /* la fedora que se va y vuelve */
      if (win(t2, 262.6, 264.6)) { const u = seg(t2, 262.6, 264.6), A = [R_STAND.x - 60, -56, R_STAND.z], Bq = [-400, -300, 1500], [x, y, z] = boomerang(u, A, Bq, 80), p = toPx(PJ(x, y, z)); fedoraPx(p[0], p[1], 16 * PS(z) * U, t2 * 18); }
      /* la Nube de bolsillo, lanzada al cohete */
      if (win(t2, LR.THROW[0], LR.THROW[1])) { const u = seg(t2, LR.THROW[0], LR.THROW[1]), x = lerp(BAR_POS.x - 92, LZ.PIT.x, u), y = lerp(50, 1520, u) + Math.sin(u * PI) * 500, z = lerp(BAR_POS.z, LZ.PIT.z, u), p = PJ(x, -y, z), s = PS(z);
        ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u * 12); ctx.translate(-p[0], -p[1]); cloudJar(t2, x, -y + 18, z, {}); ctx.restore(); T0(); }
      if (win(t2, LR.THROW[1], LR.THROW[1] + .5)) { const p = toPx(PJ(LZ.PIT.x, -1500, LZ.PIT.z)); pxBurst(p[0], p[1], Math.max(2, Math.round(4 * PS(LZ.PIT.z) * U)), t2 - LR.THROW[1], 14, 11, [[255, 255, 255], [200, 220, 255]], 14, 12, .5); }
      /* el cohete tose nubecitas al despegar */
      if (t2 > LR.IGN && t2 < LR.BACK && rocketY !== null) for (let k = 0; k < 4; k++) { const ph = ((t2 - LR.IGN) * 1.6 + k / 4) % 1, p = toPx(PJ(LZ.PIT.x + (hsh(k, 3) - .5) * 300, -rocketY + 100 + ph * 600, LZ.PIT.z)); cartoonCloud(p[0], p[1], (40 + ph * 120) * PS(LZ.PIT.z) * U, { grey: .1, a: 1 - ph }); }
      if (win(t2, LR.PARTY, LR.STOP)) { const k = H / 1000; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 90; i++) { const st = LR.PARTY + hsh(i, 1) * 2, a = t2 - st; if (a < 0) continue; const x = hsh(i, 2) * W + Math.sin(a * 2 + i) * 30 * k, y = -20 * k + ((a * (120 + hsh(i, 3) * 120) * k) % (H + 40)); ctx.fillStyle = ['rgb(236,90,120)', 'rgb(250,200,70)', 'rgb(90,180,220)', 'rgb(120,200,110)'][i % 4]; ctx.save(); ctx.translate(x, y); ctx.rotate(a * 4 + i); ctx.fillRect(-5 * k, -3 * k, 10 * k, 6 * k); ctx.restore(); } ctx.restore(); T0(); }
    } });
  postFx(t, { tone: storm ? [220, 230, 250] : [255, 236, 220], vig: .6 });
  bigWord('¡FUFF!', t, LR.LAND1[1], LR.LAND1[1] + .8, '#f3ead6', { y: .26, size: 74, dx: -.15 });
  bigWord('¡FSSSSH!', t, LR.B1[0], LR.B1[0] + 1.2, '#ffb070', { y: .2, size: 60 });
  bigWord('¡FSSSSH!', t, LR.B2[0], LR.B2[0] + 1.2, '#ffb070', { y: .2, size: 60 });
  bigWord('fs...', t, LR.FIZZ[0] + .2, LR.FIZZ[0] + 1.6, '#f3ead6', { y: .24, size: 90, still: true, dx: .1 });
  bigWord('¡SPLASH!', t, LR.DIVE[1], LR.DIVE[1] + 1.1, '#8ad8ff', { y: .26, size: 64 });
  bigWord('¡POP!', t, LR.BJUMP[1], LR.BJUMP[1] + .9, '#ffd84a', { y: .26, size: 70, dx: -.15 });
}
/* =========================== LA NUBE SOBRE LA BAHÍA =========================== */
const EX = { A: 292.0, OUT: 292.4, BURST: 295.0, THUNDER: 296.6, END: 301.0 };
const MONTE_EX = { x: 300, z: 9000, k: 1.3 };
function sceneNube(t) {
  SOL.on = 0; camSet(camKeys(t, [[EX.A, { x: 300, y: -500, z: 0, zoom: .85, ty: 120 }], [EX.BURST, { x: 300, y: -500, z: 0, zoom: .8, ty: 200 }], [EX.END, { x: -600, y: -500, z: 0, zoom: .75, ty: 220 }]])); fill('#ffc890');
  const stormK = sm(seg(t, EX.BURST, EX.THUNDER + 1));
  lightsBegin(); T0();
  const { sx } = sunsetSky(t, { night: stormK > .5 }); seaPlane(t, sx);
  bill(NX.monte, MONTE_EX.x, 0, MONTE_EX.z, { k: MONTE_EX.k });
  flush();
  const top = -1384 * MONTE_EX.k, ry = top - Math.pow(seg(t, EX.OUT, EX.BURST), 1.3) * 2600, wob = Math.sin(t * 9) * .12 * seg(t, 293.6, EX.BURST);
  if (t < EX.BURST) { bill(NX.rocket, MONTE_EX.x, ry, MONTE_EX.z, { k: .9, rot: wob, px: 0, py: -700 });
    const q = toPx(PJ(MONTE_EX.x, ry + 40, MONTE_EX.z)); steamPuffs(t, q[0], q[1] + 40 * U, 120 * PS(MONTE_EX.z) * U, .9, { n: 12, rise: -1.5 }); }
  else { const a = t - EX.BURST, c = toPx(PJ(MONTE_EX.x - a * 200, top - 2700, MONTE_EX.z)), R = Math.min(1, a / 1.2) * W * .22 * (1 + a * .06);
    rainUnder(t, c[0] - R * 1.2, c[0] + R * 1.2, c[1] + R * .2, H, clamp((a - 1.4) / .8));
    cartoonCloud(c[0], c[1], R, { grey: stormK * .7, t, puff: true, n: 11 });
    if (a < .4) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${1 - a / .4})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
  if (win(t, EX.THUNDER, EX.THUNDER + .25)) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(240,244,255,.7)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0);
  if (stormK > 0) grade(mixc([255, 255, 255], [150, 160, 190], stormK));
  postFx(t, { tone: [255, 236, 214], vig: .55 });
  bigWord('¡PLOF!', t, EX.BURST, EX.BURST + 1.2, '#ffffff', { y: .2, size: 54 });
  bigWord('¡CATACRAC!', t, EX.THUNDER, EX.THUNDER + 1.0, '#ffe080', { y: .7, size: 60 });
}

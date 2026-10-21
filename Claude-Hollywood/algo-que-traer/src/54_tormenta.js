/* =====================================================================
   ALGO QUE TRAER · LA SEMANA DE TITO (2) Y LA TORMENTA: el jueves (farolillos), el viernes (pan y la cuenta),
   la tormenta (la crecida se lleva la casa) y la mañana gris; río abajo, Ramiro encuentra el tarro
   ===================================================================== */
/* =========================== JUEVES · FAROLILLOS =========================== */
const JU = { A: 238.0, LIGHT: 240.0, GAR: [250.0, 253.0], END: 258.0 };
function juLit(t) { let n = 0; for (let i = 0; i < 7; i++) if (t > JU.LIGHT + .4 + i * 1.25) n = i + 1; for (let i = 0; i < 6; i++) if (t > JU.GAR[0] + i * .45) n = 8 + i; return n; }
function sceneJueves(t) {
  const porch = frc(600, 1010, 2.2, -200, 40, 0, 300), wide = frh(0, 1250, .95, -260, 30, -280, 120);
  SOL.on = 0; camSet(t < 249.6 ? camKeys(t, [[JU.A, porch], [249.6, push(porch, 1.05)]]) : camKeys(t, [[249.6, wide], [JU.END, push(wide, 1.08)]])); fill('#584070');
  const n = juLit(t), tx = t < JU.LIGHT ? 330 : lerp(330, 870, clamp((t - JU.LIGHT) / 8.6)), moving = t > JU.LIGHT && t < JU.LIGHT + 8.6 && Math.floor((t - JU.LIGHT) * .8) % 1 === 0;
  drawRibera(t, { hour: lerp(18.9, 19.8, seg(t, JU.A, JU.END)), smoke: .4, plums: .45, scarves: 6, birdhouses: 6, hung: 3, lanterns: { n, k: 1, garland: true }, fish: true,
    items: put_ => { actor(put_, 'tito', { ...titoWalk(t, moving && t < 248.6), happy: true, talk: win(t, 247.6, 250.2) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 1) }, t < 249.6 ? tx : 430, t < 249.6 ? 120 : 0, t < 249.6 ? 1010 : 860, { flip: t > 249.6 });
      if (t > JU.LIGHT && t < 248.6) put_(1008, () => { const p = PJ(tx + 26, -210, 1008), s = PS(1008), f = .7 + .3 * Math.sin(t * 30); ctx.fillStyle = `rgba(255,${200 + 40 * f | 0},120,.95)`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3 * s, 6 * s * f, 0, 0, TAU); ctx.fill(); LGT(p[0], p[1], 60 * s, '255,200,120', .5); }); } });
  postFx(t, { tone: [255, 226, 214], vig: .6 });
}
/* =========================== VIERNES · PAN Y LA CUENTA =========================== */
const VI = { A: 258.0, IN: 264.0, COUNT: 267.0, RADIO: 274.0, END: 278.0 };
const RADIO_C = { x: 70, y: 72, z: 452 };
function sceneViernes(t) {
  if (t < VI.IN) { const O = ORI.OVEN, cam = camKeys(t, [[VI.A, fr(O.x - 150, O.z - 60, 1.8, -120, 40)], [VI.IN, fr(O.x - 150, O.z - 60, 2.0, -120, 40)]]); SOL.on = 0; camSet(cam); fill('#a8c4d8');
    drawRibera(t, { hour: 9.5, oven: 1, smoke: .3, plums: .45, scarves: 6, birdhouses: 0, hung: 3, fish: true, lanterns: { n: 0, garland: true },
      items: put_ => { actor(put_, 'tito', { happy: true, fill: t > 262 ? 'pan' : undefined, blink: blinkAt(t, 1) }, O.x - 210, 0, O.z - 60, { flip: false }); put_(O.z - 61, () => { box3({ x0: O.x - 140, x1: O.x - 40, y0: -70, y1: 0, z0: O.z - 70, z1: O.z - 20 }, { front: [140, 100, 70], top: [176, 136, 96] }); hogazas(O.x - 90, 70, O.z - 50, Math.min(3, Math.floor(seg(t, VI.A + 1, VI.IN - 1.4) * 3.99))); }); } });
    postFx(t, { tone: [255, 244, 226], vig: .55 }); return; }
  const wide = { x: -40, y: -150, z: -140, zoom: .92, ty: 40 }, tito = frc(0, 330, 2.0, -50, 70, 0, -40), radio = frc(40, 420, 3.0, -80, 50, 0, -40);
  SOL.on = 0; camSet(t < VI.COUNT ? camKeys(t, [[VI.IN, push(wide, .96)], [VI.COUNT, wide]]) : t < VI.RADIO ? camKeys(t, [[VI.COUNT, tito], [VI.RADIO, push(tito, 1.06)]]) : t < 276.6 ? radio : push(tito, 1.1)); fill('#2a1c14');
  const n = clamp(36 + Math.floor((t - VI.IN) * 1.2), 36, 42);
  drawCasita(t, { hour: 17.6, gifts: n, kinds: KINDS,
    items: put_ => { actor(put_, 'tito', { happy: t < VI.RADIO || t > 277.0, talk: (win(t, VI.COUNT, 273.0) || win(t, 277.0, 278)) && Math.floor(t * 6) % 2 === 0, wide: win(t, VI.RADIO, 276.0), blink: blinkAt(t, 1) }, 0, 0, 330, { flip: win(t, VI.RADIO, 276.6) });
      put_(RADIO_C.z - 1, () => { radioPx(t, RADIO_C.x, RADIO_C.y, RADIO_C.z, win(t, VI.RADIO, 276.6)); posMark('lola', RADIO_C.x, RADIO_C.y, RADIO_C.z, 30); }); } });
  postFx(t, { tone: [255, 232, 206], vig: .6 });
}
/* =========================== LA TORMENTA =========================== */
const TO = { A: 278.0, SHUT: [280.0, 283.0], IN: 286.0, FL: [287.2, 291.6, 295.0, 298.0, 302.4, 305.2, 309.0, 312.6], DRIP: 289.0, RISE: [293.5, 300.0], WAKE: 297.6, OUT: 300.0, DOOR: [300.2, 301.4], JUMP: [307.6, 308.3], SNAP: [306.2, 308.6], FLOAT: [308.6, 318.0], AFTER: 316.0, JAR: 330.0, END: 336.0 };
const flashAt = t => TO.FL.reduce((m, a) => Math.max(m, t > a && t < a + .5 ? (t - a < .06 ? 1 : Math.exp(-(t - a) * 8)) : 0), 0);
/* la casa arrastrada: primero cruje y se hunde, luego se va río abajo, girando, con los farolillos encendidos */
function casaArrastrada(t) {
  if (t < TO.SNAP[0]) return null;
  if (t < TO.SNAP[1]) { const u = seg(t, TO.SNAP[0], TO.SNAP[1]); return { snap: u, dy: u * u * 60, roll: Math.sin(u * 9) * .02 * u + u * .04 }; }
  const u = seg(t, TO.FLOAT[0], TO.FLOAT[1]); return { dx: Math.pow(u, 1.6) * 3600, dz: sm(clamp(u * 2.5)) * 520, dy: 60 + Math.sin(t * 2.2) * 8, roll: .04 + Math.sin(t * 1.3) * .05 };
}
function tarroFlota(t) { if (t < TO.JUMP[0] + .3) return null; const u = t - TO.JUMP[0] - .3; return { x: 330 + u * 180, y: Math.max(-lerp(ORI.WL, -25, 1) + 4, 120 - u * 400), z: Math.min(1700, 880 + u * 160) }; }
function sceneTormenta(t) {
  const fl = flashAt(t);
  if (t < TO.IN) {   /* el viernes al anochecer: el viento, las nubes, las contraventanas */
    const cam = camKeys(t, [[TO.A, frh(300, 1300, .95, -260, 30, -300, 150)], [TO.IN, frc(600, 1010, 2.4, -200, 40, 0, 300)]]); SOL.on = 0; camSet(cam); fill('#30344a');
    const st = .2 + .6 * seg(t, TO.A, TO.IN);
    drawRibera(t, { hour: lerp(19.4, 20.4, seg(t, TO.A, TO.IN)), storm: st, rain: st * .6, smoke: .5, plums: .45, scarves: 6, birdhouses: 0, hung: 3, lanterns: { n: 13, k: 1, garland: true }, shut: seg(t, TO.SHUT[0], TO.SHUT[1]), lit: 1,
      items: put_ => actor(put_, 'tito', { ...titoWalk(t, win(t, TO.SHUT[0], TO.SHUT[1])), worry: true, sad: true, blink: blinkAt(t, 1) }, lerp(420, 780, seg(t, TO.SHUT[0], TO.SHUT[1])), 120, 1010, { flip: false }) });
    postFx(t, { tone: [214, 222, 246], vig: .66 }); return; }
  if (t < TO.OUT) {   /* dentro, de noche: la gotera, el agua que sube */
    const wide = { x: 60, y: -150, z: -140, zoom: .92, ty: 40 }, bed = frc(200, 300, 1.9, -70, 40, 0, -40);
    SOL.on = 0; camSet(t < TO.WAKE - .4 ? camKeys(t, [[TO.IN, wide], [TO.WAKE - .4, push(wide, 1.1)]]) : bed); fill('#101420');
    const fla = seg(t, TO.RISE[0], TO.RISE[1]) * .35, jump = seg(t, 299.0, 299.6);
    drawCasita(t, { hour: 23.6, night: 1, storm: 1, flash: fl, lamp: t > TO.WAKE + .3 ? 1 : 0, gifts: 42, kinds: KINDS, drip: t > TO.DRIP ? 1 : 0, flood: fla,
      items: put_ => actor(put_, 'tito', { sleep: t < TO.WAKE, wide: t > TO.WAKE, talk: win(t, 298.4, 299.2), blink: false }, lerp(240, 120, jump), lerp(60, 0, jump) + hop(jump, 30), lerp(280, 300, jump), { flip: true }) });
    postFx(t, { tone: [200, 210, 246], vig: .7 }); return; }
  if (t < TO.AFTER) {   /* fuera: la crecida, el tarro, la casa que se va */
    const H = casaArrastrada(t), J = tarroFlota(t), jumpU = seg(t, TO.JUMP[0], TO.JUMP[1]);
    const porch = frc(560, 1000, 2.2, -200, 40, 0, 300), wide = frh(1400, 1500, .7, -200, 40, -360, 0);
    SOL.on = 0; camSet(t < TO.SNAP[0] ? porch : t < TO.FLOAT[0] + .6 ? shake(push(porch, .85), t, .5) : camKeys(t, [[TO.FLOAT[0] + .6, frh(800, 1500, .9, -200, 40, -320, 100)], [TO.AFTER, frh(1900, 1800, .8, -200, 10, -560, 0)]])); fill('#101420');
    const tx = t < TO.JUMP[0] ? lerp(575, 420, seg(t, TO.DOOR[0], TO.DOOR[1] + 1)) : t < TO.JUMP[1] ? lerp(420, 300, jumpU) : lerp(300, 120, seg(t, TO.JUMP[1], 312));
    const ty = t < TO.JUMP[0] ? 120 : t < TO.JUMP[1] ? lerp(120, 0, jumpU) + hop(jumpU, 40) : 0, tz = t < TO.JUMP[0] ? lerp(1092, 1000, seg(t, TO.DOOR[0], TO.DOOR[1])) : t < TO.JUMP[1] ? lerp(1000, 860, jumpU) : 860;
    drawRibera(t, { hour: 23.4, storm: 1, rain: 1, flash: fl, flood: lerp(.5, 1, seg(t, TO.OUT, 307)), debris: true, plums: .3, scarves: 0, birdhouses: 0, hung: 3, lanterns: { n: 13, k: 1, garland: !H }, shut: 1, lit: 1, hpos: H,
      items: put_ => { actor(put_, 'tito', { ...titoWalk(t, t > TO.JUMP[1] && t < 312), wide: t > 304.4, talk: win(t, 304.6, 306) || win(t, 311.2, 312.6), fill: t < TO.JUMP[0] + .2 ? 'tarro' : undefined, wet: true, blink: false }, tx, ty, tz, { flip: t < TO.JUMP[1] || t > 312 });
        if (J) put_(J.z, () => jamJar(J.x, J.y, J.z, { k: 1.2 })); } });
    postFx(t, { tone: [200, 210, 246], vig: .7 });
    bigWord('¡CRAAAC!', t, TO.SNAP[0] + .8, TO.SNAP[0] + 1.8, '#f3ead6', { y: .24, size: 66 }); return; }
  const TITO_F = tt => ({ sad: true, wet: true, mud: true, tears: tt > 324.6, talk: win(tt, 326.0, 328.4) && Math.floor(tt * 4) % 2 === 0, blink: blinkAt(tt, 1) });
  if (t < TO.JAR) {   /* la mañana gris: el barro, los pilotes rotos y Tito bajo el sauce */
    const cam = camKeys(t, [[TO.AFTER, frh(-200, 1300, .9, -200, 40, -300, 100)], [321.0, frc(-900, 1060, 2.4, -80, 50, 0, 300)], [TO.JAR, frc(-900, 1060, 3.2, -60, 60, 0, 300)]]); SOL.on = 0; camSet(cam); fill('#8890a0');
    drawRibera(t, { hour: 6.7, storm: lerp(.45, .15, seg(t, TO.AFTER, TO.JAR)), rain: lerp(.4, .1, seg(t, TO.AFTER, TO.JAR)), flood: lerp(.6, .35, seg(t, TO.AFTER, TO.JAR)), house: 'gone', mud: 1, plums: .2, scarves: 0, birdhouses: 0, hung: 2, lanterns: { n: 0 }, refl: [reflDe('tito', TITO_F(t), -900, 0, 1060, false)],
      items: put_ => actor(put_, 'tito', TITO_F(t), -900, 0, 1060, { flip: false }) });
    grade([226, 230, 240]); postFx(t, { tone: [214, 222, 236], vig: .66 }); return; }
  /* río abajo: Ramiro, de ronda, encuentra un tarro con nombre */
  const cam = camKeys(t, [[TO.JAR, frc(2560, 1320, 3.6, -40, 60, 0, 700)], [TO.END, frc(2560, 1320, 4.2, -40, 60, 0, 700)]]); SOL.on = 0; camSet(cam); fill('#8890a0');
  const u = seg(t, TO.JAR, 333.0), jx = lerp(2300, 2560, u), jz = lerp(1600, 1360, u), got = t > 333.0;
  drawRibera(t, { hour: 7.2, storm: .1, rain: .05, flood: .3, house: 'gone', mud: .6, lanterns: { n: 0 }, refl: [reflDe('ramiro', { ...SPYF, blink: blinkAt(t, 1) }, 2600, 0, 1300, true)],
    items: put_ => { actor(put_, 'ramiro', { ...SPYF, wide: win(t, 332.6, 334.0), blink: blinkAt(t, 1), quack: win(t, 333.4, 334.0) }, 2600, 0, 1300, { flip: true, h: 40 });
      put_(got ? 1299 : jz, () => got ? jamJar(2560, 30, 1299, { k: 1.1, wet: true }) : jamJar(jx, -lerp(ORI.WL, -25, .3) + 6 + Math.sin(t * 3) * 3, jz, { k: 1.1, wet: true })); } });
  grade([226, 230, 240]); postFx(t, { tone: [220, 226, 236], vig: .6 });
}

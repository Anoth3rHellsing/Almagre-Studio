/* =====================================================================
   ¡TIC, TAC, TALENTO! · LA GALA (2): los Becarios Bailarines, Hortensia, Lola, Fermín y el final con todos,
   el veredicto y el epílogo de la luz fantasma
   ===================================================================== */
/* =========================== 5 · LOS BECARIOS BAILARINES =========================== */
const A5 = { BALL: 224.0, F: [220, 228, 236, 244, 252], LAS: [236.0, 244.0], POSE: 248.0 };
const BPM5 = 120;
function becForm(t, i) { const k = A5.F.findIndex((f, j) => t >= f && t < (A5.F[j + 1] ?? 999)), f = Math.max(0, Math.min(3, k)), u = sm(seg(t, A5.F[f], A5.F[f] + 1.2));
  const F = [i2 => [-500 + i2 * 200, 1800], i2 => [(i2 - 2.5) * 180, 1700 + Math.abs(i2 - 2.5) * 120], i2 => [(i2 % 3 - 1) * 320 + (i2 < 3 ? -80 : 80), i2 < 3 ? 1700 : 2050], i2 => { const a = i2 / 6 * TAU + t * .8; return [Math.cos(a) * 340, 1950 + Math.sin(a) * 200]; }];
  const A = F[Math.max(0, f - 1)](i), B = F[f](i); return f === 0 ? B : [lerp(A[0], B[0], u), lerp(A[1], B[1], u)]; }
function sceneBecarios(t) {
  const beat = Math.floor(t * BPM5 / 60), ball = sm(seg(t, A5.BALL, A5.BALL + 2)) * (1 - seg(t, 250.5, 252));
  const cam = t < 223 ? CAMG.host : t < 228 ? CAMG.stage(0, 1850, 2.2) : t < 232 ? CAMG.wide : t < 236 ? CAMG.stage(0, 1800, 2.8) : t < 240 ? fr(0, 1250, .9, -720, -40) : t < 244 ? CAMG.mid(0, 2000, .8) : t < 248 ? CAMG.stage(0, 1950, 2.0) : CAMG.wide;
  galaShot(t, cam, { screen: 'disco', screenGlow: '255,120,220', wash: { col: [220, 180, 255], k: .55 }, movers: t > 223 ? 1 : 0, moverMode: t < 236 ? 'barrido' : t < 244 ? 'publico' : 'abanico', mirror: ball, lasers: win(t, A5.LAS[0], A5.LAS[1]) ? 1 : 0, laserOpts: { rainbow: true }, fog: .9, haze: 1, hazeCol: [160, 90, 200],
    truss: x => ['255,90,160', '90,200,255', '255,220,90'][(Math.floor(x / 150) + beat) % 3 + 0] ,
    items: put_ => {
      for (let i = 0; i < 6; i++) { const [x, z] = becForm(t, i), ph = (beat + i) % 2, pose = t > A5.POSE; put_(z, () => onStage('becario', { happy: true, legL: pose ? 1 : ph, legR: pose ? 0 : 1 - ph, blink: blinkAt(t, 40 + i) }, x, z, { y: pose ? 30 : ph * 10, flip: (beat + i) % 4 < 2, rot: pose ? (i % 2 ? .3 : -.3) : 0 })); }
      put_(2000, () => onStage('beige', { party: true, laugh: true, legL: beat % 2, legR: 1 - beat % 2, blink: blinkAt(t, 9) }, 0, 2000, { y: beat % 2 * 8, h: 120 }));
      put_(2100, () => baronDraw(t, -720, STG + 240, 2100, { happy: true, blow: true }, { jet: 1, rot: -PI / 2, jetLen: 300, shadow: false }));
    },
    fx: t2 => { const p = toPx(PJ(-640, -STG - 280, 2100)), q = toPx(PJ(200, -STG - 200, 2000)); blastPx(t2, p, q, .5, .7); teStreamers(t2, A5.POSE - .4, 30); teConfetti(t2, A5.POSE, { n: 260 }); teSparks(t2, A5.POSE, -800, 1560, 2.4); teSparks(t2, A5.POSE, 800, 1560, 2.4); } });
}
/* =========================== 6 · HORTENSIA: «EL JARDÍN DE UN MINUTO» =========================== */
const A6 = { GROW: [256.0, 274.0], BOW: 276.6 };
function sceneHortensia(t) {
  const g = seg(t, A6.GROW[0], A6.GROW[1]);
  const cam = t < 255 ? CAMG.host : t < 259 ? CAMG.mid(0, 1800, 1) : t < 265 ? CAMG.stage(0, 1900, 2.2) : t < 271 ? frc(0, 2200, 1.6, -STG - 260, 0) : t < 276 ? CAMG.wide : CAMG.stage(0, 1850, 2.4);
  galaShot(t, cam, { screen: 'jardin', screenGlow: '255,220,170', wash: { col: [255, 236, 200], k: .5 + .4 * g }, follow: [0, 1800, 200, .7], fog: .5, haze: .4, hazeCol: [200, 160, 120], spots: [[-500, 2000, 200, '255,200,220', .4 * g], [500, 2000, 200, '200,255,200', .4 * g]],
    items: put_ => {
      ttGarden(put_, t, g);
      const water = win(t, 256.0, 268.0); put_(1800, () => { onStage('hortensia', { happy: t > 262, talk: win(t, 256.4, 259.4), blink: blinkAt(t, 7), sad: false }, 0, 1800, { h: 70 });
        if (water) { const p = PJ(60, -STG - 50, 1799), s = PS(1799); ctx.fillStyle = 'rgb(80,140,200)'; ctx.beginPath(); ctx.roundRect(p[0] - 4 * s, p[1] - 14 * s, 28 * s, 20 * s, 4 * s); ctx.fill(); ctx.strokeStyle = 'rgb(80,140,200)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p[0] + 24 * s, p[1] - 10 * s); ctx.lineTo(p[0] + 46 * s, p[1] - 24 * s); ctx.stroke();
          ctx.fillStyle = 'rgba(160,210,250,.9)'; for (let k = 0; k < 10; k++) { const ph = (t * 1.6 + k / 10) % 1; ctx.fillRect(p[0] + (46 + ph * 30) * s, p[1] + (-24 + ph * ph * 90) * s, 2 * s, 3 * s); } } });
    },
    fx: t2 => { ttPetals(t2, seg(t2, 266, 270)); ttButterflies(t2, seg(t2, 264, 266)); if (t2 > A6.BOW) teConfetti(t2, A6.BOW, { n: 140 }); } });
}
/* =========================== 7 · LOLA FRECUENCIA: «MEDIALUNA 88.8» =========================== */
const A7 = { LAS: [[290.0, 300.0], [308.0, 314.0]], SPK: [300.0, 312.0], SCARF: [304.0, 312.0], BOOM: 314.0 };
function sceneLola(t) {
  const beat = Math.floor(t * 132 / 60), sing = t > 288 && t < 315 && beat % 2 === 0;
  const cam = t < 285 ? CAMG.host : t < 289 ? CAMG.mid(0, 1800, 1.05) : t < 294 ? CAMG.wide : t < 300 ? CAMG.stage(0, 1800, 2.8) : t < 304 ? fr(0, 1250, .9, -680, -30) : t < 308 ? CAMG.jury : t < 313 ? CAMG.stage(0, 1850, 2.2) : CAMG.wide;
  galaShot(t, cam, { screen: 'ecualizador', screenGlow: '255,120,200', wash: { col: [255, 160, 220], k: .7 }, follow: [0, 1800, 180, .9], movers: t > 287 ? 1 : 0, moverMode: t < 300 ? 'abanico' : 'barrido', lasers: A7.LAS.some(([a, b]) => win(t, a, b)) ? 1 : 0, laserOpts: { col: '255,90,200', spread: 2.6 }, fog: .8, haze: .9, hazeCol: [200, 80, 160],
    juryO: { scarf: sm(seg(t, A7.SCARF[0], A7.SCARF[0] + .8)) * (t < A7.SCARF[1] + 4 ? 1 : 0), happy: t > 300 ? 1 : 0 },
    items: put_ => { put_(1780, () => ttMic(30, 1780)); put_(1800, () => onStage('lola', { sing, happy: !sing, blink: blinkAt(t, 4), phones: false, legL: beat % 2, legR: 1 - beat % 2 }, 0, 1800, { y: beat % 2 * 5, h: 70 })); },
    fx: t2 => { for (const a of A7.SPK) { teSparks(t2, a, -800, 1560, 2.4); teSparks(t2, a, 800, 1560, 2.4); teSparks(t2, a + .4, -400, 2400, 2); teSparks(t2, a + .4, 400, 2400, 2); } teConfetti(t2, A7.BOOM, { n: 300 }); teStreamers(t2, A7.BOOM); } });
}
/* =========================== 8 · FERMÍN: EL SILENCIO, LAS MARACAS Y EL FINAL CON TODOS =========================== */
const A8 = { TOSS: [328.6, 329.6], SHAKE: 329.8, JOIN: { publico: 331.6, lola: 333.4, piano: 335.2, ulloa: 337.0, ramiro: 338.8, becarios: 340.4, teo: 342.0, todos: 343.6 }, POSE: 356.4, BLACK: [357.4, 358.6] };
const FER8 = { x: 0, z: 1760 };
/* dónde está cada uno en el final: entran desde los lados cuando se unen */
const ENSEMBLE = [['lola', 'lola', -380, 1820, 1], ['teo', 'teo', -620, 1900, -1], ['valeria', 'teo', -460, 2000, -1], ['ramiro', 'ramiro', 360, 1840, 1], ['prospero', 'todos', 620, 2050, 1], ['pipa', 'todos', 760, 1880, 1], ['bruno', 'todos', 880, 2000, 1], ['clemencia', 'todos', 500, 2150, 1], ['hortensia', 'todos', -800, 2120, -1], ['beige', 'todos', 0, 2250, 1]];
function sceneFermin(t) {
  const shake = t > A8.SHAKE, J = A8.JOIN, beat = Math.floor(t * 132 / 60), all = t > J.todos, lit = sm(seg(t, J.todos, J.todos + 1.5)), black = win(t, A8.BLACK[0], A8.BLACK[1]);
  const cam = t < 322 ? camKeys(t, [[318, CAMG.wide], [322, CAMG.mid(0, FER8.z, 1.1)]]) : t < 325.8 ? CAMG.mid(0, FER8.z, 1.35) : t < 328.6 ? CAMG.host : t < 331.6 ? CAMG.mid(0, FER8.z, 1.2) : t < 333.4 ? null : t < 343.6 ? CAMG.stage(0, 1900, 2.0) : t < 349 ? CAMG.wide : t < 353 ? CAMG.stage(0, 1950, 1.7) : CAMG.wideHi;
  if (!cam) { scenePublico(t, { cheer: 1, clap: true }); return; }
  galaShot(t, cam, { screen: !shake ? 'reloj' : all ? 'fiesta' : 'disco', screenK: { clock: clockAt(t) ?? 60 }, screenGlow: '255,200,140', wash: { col: all ? [255, 220, 200] : [255, 255, 255], k: !shake ? .08 : .3 + .6 * lit }, follow: [FER8.x, FER8.z, !shake ? 110 : 180, 1], foot: shake ? .7 : .1, chase: shake, dark: 1,
    movers: all ? 1 : 0, moverMode: 'abanico', mirror: t > J.becarios ? 1 : 0, lasers: all && t < A8.POSE ? 1 : 0, laserOpts: { rainbow: true }, fog: shake ? .9 : .4, haze: shake ? .8 : .2, piano: t > J.piano ? { ...PIANO_G(t), lid: .4 + .25 * (beat % 2), eyes: 1, angry: false, chomp: 0 } : PIANO_G(320),
    juryO: { happy: all ? 1 : 0 },
    items: put_ => {
      const f = { worry: !shake, sweat: !shake, happy: shake && t > 335, wide: win(t, 322, 324.6) || win(t, A8.TOSS[1], A8.SHAKE + .6), mouthO: win(t, 349, 351), arms: shake ? 'up' : undefined, legL: shake ? beat % 2 : 0, legR: shake ? 1 - beat % 2 : 0 };
      put_(FER8.z, () => { const x = FER8.x + trem(t, shake ? 2.2 : 1.1); onStage('fermin', f, x, FER8.z, { h: 55 }); if (shake) ttMaracas(t, x, STG + 40, FER8.z, 1); });
      if (win(t, 324.8, 330)) drawHost(put_, t, { x: -1040, z: 1700, moving: false }, { point: win(t, 325.8, 328.4), happy: true });
      for (const [id, key, x, z, sd] of ENSEMBLE) { const t0 = J[key]; if (t < t0) continue; const u = sm(seg(t, t0, t0 + 1.4)), xx = lerp(sd * 1300, x, u), ph = (beat + (x / 100 | 0)) % 2 === 0 ? 0 : 1;
        put_(z, () => { if (id === 'beige') onStage('beige', { party: true, laugh: true, legL: ph, legR: 1 - ph }, xx, z, { y: ph * 6, h: 120 }); else if (id === 'ramiro') onStage('ramiro', { spy: true, feet: true, shades: true, quack: ph === 0, step: ph }, xx, z, { y: ph * 6, h: 40 }); else if (id === 'prospero') onStage('prospero', { happy: true, sash: true }, xx, z, { y: ph * 6, h: 120 }); else onStage(id, { happy: true, sing: id === 'lola' && ph === 0, legL: ph, legR: 1 - ph }, xx, z, { y: ph * 6, flip: xx > 0 }); }); }
      if (t > J.ulloa) for (const [id, x, z, sd] of [['rosaura', -250, 2200, 0], ['evaristo', 250, 2250, 1], ['pituca', 0, 2350, 2]]) { const u = sm(seg(t, J.ulloa, J.ulloa + 1.6)); put_(z, () => { const ph = Math.floor(t * 6 + sd) % 4; pxDraw(id, { ph, laugh: true, arms: 'up' }, x, STG + 80 + Math.sin(t * 3 + sd) * 14, z, { a: .9 * u }); const p = PJ(x, -STG - 140, z); LGT(p[0], p[1], 220 * PS(z), '170,190,255', .4 * u); teHole(p[0], p[1], 260 * PS(z), .8 * u); }); }
      if (t > J.becarios) for (let i = 0; i < 6; i++) { const u = sm(seg(t, J.becarios, J.becarios + 1.4)), side = i < 3 ? -1 : 1, x = lerp(side * 1300, side * (260 + (i % 3) * 170), u), z = 2350 + (i % 3) * 40, ph = (beat + i) % 2; put_(z, () => onStage('becario', { happy: true, legL: ph, legR: 1 - ph }, x, z, { y: ph * 8 })); }
      if (all) put_(2400, () => baronDraw(t, 0, STG + 330, 2400, { happy: true, blow: true }, { jet: .6, shadow: false }));
      if (all) ttGarden(put_, t, Math.min(1, .55 + seg(t, J.todos, J.todos + 4) * .45));
    },
    fx: t2 => { if (win(t2, A8.TOSS[0], A8.TOSS[1])) { const u = seg(t2, A8.TOSS[0], A8.TOSS[1]); for (const sx of [-1, 1]) { const x = lerp(-1040, FER8.x + sx * 44, u), y = lerp(STG + 60, STG + 76, u) + Math.sin(u * PI) * 160, p = PJ(x, -y, FER8.z - 2), s = PS(FER8.z); ctx.fillStyle = sx < 0 ? 'rgb(236,80,100)' : 'rgb(80,180,240)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 10 * s, 13 * s, u * 12, 0, TAU); ctx.fill(); } }
      if (all) { for (const a of [345, 349, 353]) { teSparks(t2, a, -800, 1560, 2.4); teSparks(t2, a, 800, 1560, 2.4); teSparks(t2, a + .3, -500, 2450, 2); teSparks(t2, a + .3, 500, 2450, 2); } teFire(t2, 352.0, -700, 2300, 1.2, 380); teFire(t2, 352.0, 700, 2300, 1.2, 380); teConfetti(t2, A8.POSE - .6, { n: 360 }); teStreamers(t2, A8.POSE - .3, 34); }
      if (black) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.92)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } } });
  if (!shake && t > 320) { const k = insK(), a = .5 + .5 * Math.sin(t * PI * 2); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .1 * a; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
}
/* el público visto desde el escenario (contraplano): aplaude, salta y se ilumina con el escenario */
function scenePublico(t, o = {}) {
  SOL.on = 0; camSet(o.cam || { x: 0, y: -240, z: 0, zoom: .62, ty: 30 }); fill('#08060a');
  const named = [['valeria', 0, -180, { happy: true }], ['brote', 0, 180, { happy: true }], ['aguada', 1, -342, { happy: true }], ['nora', 1, 342, { happy: true }], ['ivan', 2, -180, { happy: true }], ['anselmo', 2, 180, { happy: true }]];
  drawPlatea(t, { house: o.house ?? .12, cheer: o.cheer ?? 1, audience: named, mirror: o.mirror ?? 0, stageCol: o.stageCol,
    fx: t2 => { if (o.clap) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const ph = (t2 * 2.2 + hsh(i, 1)) % 1; if (ph > .25) continue; ctx.fillStyle = `rgba(255,240,200,${.6 * (1 - ph * 4)})`; ctx.fillRect(hsh(i, 2) * W, H * (.45 + hsh(i, 3) * .4), 4 * U, 4 * U); } ctx.restore(); T0(); } if (o.fx) o.fx(t2); } });
  postFx(t, { tone: [255, 236, 226], vig: .62 });
}
/* =========================== EL VEREDICTO =========================== */
const VE = { A: 360.0, BURST: 362.4, CARDS: 363.4, WIN: 366.4, ASK: 370.6, YES: 373.8, GIVE: 374.6, RAIN: 375.6, CLOSE: [378.0, 381.6], END: 384.0 };
function sceneVeredicto(t) {
  const met = t < VE.BURST ? lerp(.86, 1.25, sm(seg(t, VE.A, VE.BURST))) : 1.3, cl = sm(seg(t, VE.CLOSE[0], VE.CLOSE[1]));
  const cam = t < VE.BURST + .8 ? shake(frc(-1120, 1400, 1.6, -560, 0), t, win(t, VE.BURST, VE.BURST + .5) ? .7 : 0) : t < VE.WIN ? CAMG.jury : t < VE.ASK ? CAMG.stage(0, 1800, 2.6) : t < VE.YES ? CAMG.mid(-120, 1800, 1.1) : t < VE.RAIN ? CAMG.mid(60, 1800, 1.15) : t < 378 ? CAMG.stage(0, 1900, 1.9) : CAMG.wide;
  galaShot(t, cam, { noHost: true, curtain: 1 - cl, screen: 'fiesta', applause: met, clock: 0, wash: { col: [255, 230, 210], k: .85 }, follow: [0, 1800, 260, .9], movers: t > VE.WIN ? 1 : 0, moverMode: 'abanico', mirror: t > VE.RAIN ? 1 : 0, fog: .6, haze: .6,
    juryO: { cards: sm(seg(t, VE.CARDS, VE.CARDS + .5)) * (t < VE.WIN + 2 ? 1 : 0), happy: t > VE.CARDS ? 1 : 0 }, cheer: t > VE.WIN + 1 ? 1 : 0,
    items: put_ => {
      put_(1800, () => { onStage('fermin', { happy: t > VE.YES, wide: win(t, VE.WIN, VE.WIN + 2), worry: win(t, VE.ASK, VE.YES), mouthO: win(t, VE.WIN + .4, VE.WIN + 1.4), arms: t > VE.GIVE ? 'up' : undefined }, 60 + trem(t, .7), 1800, { h: 55 });
        if (t > VE.GIVE) ttTrophy(t, 60 + 44, STG + 110, 1798, 1); });
      put_(1800, () => onStage('severino', { happy: true, blink: blinkAt(t, 3), point: win(t, VE.WIN, VE.WIN + 2.4) }, -160, 1800, { h: 70 }));
      if (t < VE.GIVE) put_(1799, () => ttTrophy(t, -160 + 56, STG + 70, 1799, t > VE.WIN ? 1 : .3));
      for (const [i, [id, x, z]] of [['teo', -560, 2050], ['valeria', -420, 2100], ['lola', -280, 2150], ['ramiro', 300, 2080], ['hortensia', 440, 2120], ['prospero', 600, 2160], ['beige', 0, 2250]].entries()) { const bow = win(t, VE.RAIN + 1, VE.RAIN + 2.4); put_(z, () => onStage(id, id === 'ramiro' ? { spy: true, feet: true, shades: true } : id === 'beige' ? { party: true, laugh: true } : { happy: true, blink: blinkAt(t, i) }, x, z, { rot: bow ? .25 : 0, h: id === 'prospero' || id === 'beige' ? 120 : 60 })); }
    },
    fx: t2 => { if (win(t2, VE.BURST, VE.BURST + 1)) { const p = toPx(PJ(-1120, -560, TE.CZ - 26)); pxBurst(p[0], p[1], Math.max(2, Math.round(4 * PS(1400) * U)), t2 - VE.BURST, 30, 3, [[255, 240, 160], [255, 120, 60], [255, 255, 255]], 30, 30, 1); }
      teConfetti(t2, VE.RAIN, { n: 400, spread: 4 }); teStreamers(t2, VE.RAIN + .2, 36); for (const a of [VE.WIN, VE.RAIN]) { teSparks(t2, a, -800, 1560, 2.4); teSparks(t2, a, 800, 1560, 2.4); } } });
  bigWord('¡PUM!', t, VE.BURST, VE.BURST + 1, '#ffd84a', { y: .24, size: 70 });
}
/* =========================== EPÍLOGO: LA LUZ FANTASMA =========================== */
const EPG = { A: 384.0, LEAVE: [387.4, 389.6], PIT: [389.6, 391.4], END: 398.0 };
function sceneEpilogo(t) {
  const gk = t < 391.6 ? 1 : (Math.floor((t - 391.6) * 2.2) % 2 === 0 ? 1 : 0.1), sev = t < EPG.LEAVE[1] ? lerp(-200, -1250, sm(seg(t, EPG.LEAVE[0], EPG.LEAVE[1]))) : null;
  const cam = camKeys(t, [[EPG.A, fr(0, 1500, .9, -420, -20)], [EPG.END, fr(0, 1700, 1.3, -260, 20)]]);
  galaShot(t, cam, { noHost: true, curtain: 1, house: 0, screen: 'off', clock: null, applause: 0, wash: { col: [200, 210, 255], k: .02 }, chase: false, foot: 0, marquee: 0, fog: .25, haze: 0, cheer: 0, ghostLight: { x: 0, z: 1800, k: gk }, dark: 1.05,
    items: put_ => {
      if (sev !== null) put_(1850, () => { const st = t > EPG.LEAVE[0] ? Math.floor(t * 6) % 2 : 0; onStage('severino', { happy: true, blink: blinkAt(t, 3), legL: st, legR: 1 - st }, sev, 1850, { flip: t > EPG.LEAVE[0], h: 70 }); });
      if (t > EPG.PIT[0]) { const u = sm(seg(t, EPG.PIT[0], EPG.PIT[1])); put_(1810, () => { const ph = Math.floor(t * 6) % 4, x = lerp(1200, 90, u), y = STG + 90 + Math.sin(t * 2.4) * 10; pxDraw('pituca', { ph, laugh: win(t, 393.4, 395), arms: t > 391.4 ? 'up' : undefined }, x, y, 1810, { a: .92 }); const p = PJ(x, -y - 50, 1810); LGT(p[0], p[1], 200 * PS(1810), '255,190,230', .4); teHole(p[0], p[1], 260 * PS(1810), .8); posMark('pituca', x, y, 1810, 60); }); }
    } });
  if (t > EPG.END - 1.8) fadeTo('#000', sm((t - (EPG.END - 1.8)) / 1.8));
}

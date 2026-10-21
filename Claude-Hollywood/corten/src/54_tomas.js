/* =====================================================================
   ¡CORTEN! · LAS CINCO TOMAS. Cada toma es una función del tiempo de la acción (tl, 0 = «¡Acción!») que devuelve
   lo que hay que poner en la lista (items) y lo que va encima (fx), más la cámara de Tito (film). La misma toma sirve
   para el rodaje (con el equipo alrededor) y para la película muda del festival (o.film: sin equipo, desde la cámara de caja).
   ===================================================================== */
/* gotas que caen de alguien empapado (en el mundo, y↑ = altura de donde gotea) */
function ctGoteo(t, x, y, z, w = 20, k = 1) { if (k < .02) return; const s = PS(z); for (let i = 0; i < 6; i++) { const ph = ((t * 1.6 + hsh(i, x)) % 1), px = x + (hsh(i, 2) - .5) * w * 2, p = PJ(px, -(y * (1 - ph)), z - 1); ctx.fillStyle = `rgba(150,206,240,${.85 * k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 1.8 * s, 3 * s, 0, 0, TAU); ctx.fill(); } }
/* el equipo de rodaje: C = { pipa: [x, z, flip], tito: [x, z, camX, camZ], bruno: [x, z, tip], sev: [x, z, tClap, lineas, tIn, tOut] }, shout = ventanas de grito de Pipa */
function equipo(put_, t, C, o = {}) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, sh = (o.shout || []).some(([a, b]) => win(t, a, b));
  if (C.pipa) { const [x, z, fl] = C.pipa; put_(z + 1, () => ctSilla(x, z + 2, 'PIPA', fl)); actor(put_, 'pipa', { happy: o.pipaHappy ?? false, wide: o.pipaWide, sad: o.pipaSad, talk: sh && Math.floor(t * 7) % 2 === 0, blink: blinkAt(t, 9) }, x, 44, z, { flip: fl, zs: z - 1 });
    put_(z - 2, () => ctMegafono(t, x + (fl ? -18 : 18), 70, z - 2, fl, sh ? 1 : 0)); }
  if (C.tito) { const [x, z, cx, cz] = C.tito; put_(cz, () => ctCamara(t, cx, 0, cz, { back: true, roll: o.roll, wet: o.camWet, tilt: o.tilt })); actor(put_, 'tito', { blink: blinkAt(t, 1), wide: o.titoWide, happy: o.titoHappy, wet: o.titoWet, talk: (o.titoTalk || []).some(([a, b]) => talk(a, b)) }, x, 0, z, { flip: cx < x }); }
  if (C.bruno) { const [x, z, tip] = C.bruno; actor(put_, 'bruno', { blink: blinkAt(t, 5), wide: o.brunoWide, talk: (o.brunoTalk || []).some(([a, b]) => talk(a, b)) }, x, 0, z, { flip: tip[0] < x }); put_(Math.min(z, tip[2]) - 1, () => ctPertiga(t, [x + (tip[0] < x ? -10 : 10), 46, z - 1], tip, { wet: o.sockWet })); }
  if (C.sev) { const [x, z, tc, lines, tIn = tc - 1.2, tOut = tc + .9] = C.sev; if (t > tIn - .6 && t < tOut + .8) { const uin = seg(t, tIn - .6, tIn), uout = seg(t, tOut, tOut + .8), xx = x + (1 - sm(uin)) * -260 + sm(uout) * 320;
      actor(put_, 'severino', { happy: true, blink: blinkAt(t, 3), ...((uin > 0 && uin < 1) || (uout > 0 && uout < 1) ? walk(t, .2) : {}), talk: talk(tIn, tc) }, xx, 0, z, { flip: uout > 0 });
      put_(z - 2, () => ctClaqueta(t, xx + 34, 64, z - 2, tc, lines)); } }
}
/* =========================== TOMA 1 · EL HÉROE SALTA (la plaza, la fuente) =========================== */
/* v = número de toma (1: cae al pilón; 2: de panza; 7: se tambalea en el borde y salpica la cámara) */
function toma1(t, tl, v, o = {}) {
  const TAZ = [0, 182, 1000], k = v === 2 ? 1.5 : v === 7 ? 2 : 1, wet = tl > 1;
  let x = TAZ[0], y = TAZ[1], z = TAZ[2], rot = 0, d = 0, sq = 1;
  const SPL = v === 7 ? 2.0 : 1.0;
  if (tl > 0 && tl < .3) sq = 1 - .15 * Math.sin(tl / .3 * PI);
  if (tl >= .3) { const u = seg(tl, .3, 1.0); if (v === 7) { const uu = seg(tl, .3, 1.0); x = lerp(0, -40, uu); z = lerp(1000, 776, uu); y = lerp(182, 50, uu) + hop(uu, 90); if (tl > 1.0) { y = 50; rot = Math.sin((tl - 1) * 14) * .5 * (tl < SPL ? 1 : 0); } if (tl >= SPL) { const w2 = seg(tl, SPL, SPL + .4); z = lerp(776, 830, w2); y = lerp(50, 40, w2); rot = lerp(.5, 1.4, w2); } }
    else { x = lerp(0, -60, u); z = lerp(1000, 860, u); y = lerp(182, 40, u) + hop(u, v === 2 ? 40 : 70); if (v === 2) rot = u * PI / 2; } }
  if (tl >= SPL) { const u = seg(tl, SPL, SPL + .6), up = seg(tl, SPL + .9, SPL + 1.6); d = 34 * u - 22 * up; if (v === 2) rot = PI / 2 * (1 - up); if (v === 7 && up > 0) rot = lerp(1.4, 0, up); }
  const R = ELENCO.ramiro, rows = R ? Math.max(4, Math.round(elencoCanvas('ramiro', SPY_R).height - d / R.cell)) : 99, inWater = tl >= SPL;
  const fr = { ...SPY_R, wide: tl > SPL && tl < SPL + 1.6, quack: (o.quack || []).some(([a, b]) => win(tl, a, b)), happy: tl < 0, blink: blinkAt(t, 1) };
  return {
    items: put_ => { put_(z - .3, () => { if (!inWater) pxShadow('ramiro', x, z, y - (z > 900 ? 182 : 0)); ctCapa(t, x, y - d, z, { flap: tl > .3 && tl < SPL ? 1 : .35, flip: false }); pxDraw('ramiro', fr, x, y - d, z, { rot, sq, crop: inWater ? rows : undefined }); posMark('ramiro', x, y - d, z, 40); if (wet && tl > SPL + 1) ctGoteo(t, x, y - d + 30, z, 12); }); },
    fx: () => { ctChapuzon(t, t - tl + SPL, x, 46, z, k); if (o.film && v === 7) ctGotasLente(t, clamp((tl - SPL - .2) * 3), 7); },
    film: ctEnc(-30, 930, 3.0, -100, 60, 0, 560),
  };
}
const T1 = { A: 92.0, LAB: [92.2, 95.0], CL1: 94.4, AC1: 95.4, CUT1: 98.6, CL2: 100.2, AC2: 100.8, CL7: 103.6, AC7: 104.6, CUT: 107.4, END: 114.0 };
const tl1 = t => t < T1.CL2 ? [t - T1.AC1, 1] : t < T1.CL7 ? [t - T1.AC2, 2] : [t - T1.AC7, 7];
function sceneToma1(t) {
  const [tl, v] = tl1(t), T = toma1(t, tl, v, { quack: [[3.6, 4.0], [4.6, 5.0]] }), wide = ctEnc(-120, 780, 1.45, -120, 70, 0, -100), close = ctEnc(-30, 960, 3.3, -120, 60, 0, 500);
  SOL.on = 1; camSet(t < T1.AC7 + 1.4 ? (win(t, T1.AC1, T1.CUT1) || win(t, T1.AC2, T1.CL7) ? close : wide) : camKeys(t, [[T1.AC7 + 1.4, wide], [T1.END, push(wide, 1.05)]])); fill('#a8c4d8');
  const camWet = t > T1.AC7 + 2.2;
  drawPlaza(t, { ren: 1, water: 1, hour: 11, flag: true,
    items: put_ => { T.items(put_);
      equipo(put_, t, { pipa: [-440, 520, false], tito: [-300, 600, -210, 580], bruno: [230, 600, [40, 250, 950]], sev: [-110, 700, t < T1.CL2 ? T1.CL1 : t < T1.CL7 ? T1.CL2 : T1.CL7, ['ESC. 1  EL HÉROE', 'TOMA ' + (t < T1.CL2 ? 1 : t < T1.CL7 ? 2 : 7), 'DIR. PIPA'], undefined, undefined] },
        { shout: [[T1.AC1, T1.AC1 + .8], [T1.CUT1, T1.CUT1 + .8], [T1.AC2 - .2, T1.AC2 + .5], [T1.CUT, T1.CUT + 1.6]], roll: win(t, T1.AC1 - .4, T1.CUT1) || win(t, T1.AC2, T1.CL7) || win(t, T1.AC7, T1.CUT), camWet, titoWet: camWet, titoWide: win(t, T1.AC7 + 2, T1.AC7 + 4), titoTalk: [[111.0, 113.0]], pipaWide: win(t, T1.AC7 + 1.6, T1.CUT) }); },
    fx: () => T.fx() });
  postFx(t, { tone: [255, 248, 236], vig: .45 });
  bigWord('TOMA 2', t, T1.CL2, T1.CL2 + .7, '#f3ead6', { y: .2, size: 60 }); bigWord('TOMA 7', t, T1.CL7, T1.CL7 + .7, '#f3ead6', { y: .2, size: 60 });
  bigWord('¡CORTEN!', t, T1.CUT, T1.CUT + 1.4, '#ffd84a', { y: .3, size: 44 });
}
/* =========================== TOMA 2 · EL FANTASMA (la Ribera al atardecer) =========================== */
const GH3 = [['rosaura', -560, 100, 1080, 0], ['evaristo', -300, 140, 1120, 1], ['pituca', -60, 90, 1080, 2]];
function toma2(t, tl, o = {}) {
  const F = [-300, 0, 900], gin = seg(tl, 6.6, 7.6), boo = win(tl, 8.0, 10.2), turn = tl > 10.0, faint = seg(tl, 10.8, 11.4), sheet = seg(tl, 10.2, 14.2), talk = (a, b) => win(tl, a, b) && Math.floor(t * 7) % 2 === 0;
  return {
    items: put_ => {
      /* Fermín: debajo de la sábana hasta que se la lleva el viento; luego tiembla, grita y se desmaya */
      if (sheet <= 0) put_(F[2] - .3, () => { pxShadow('fermin', F[0], F[2]); ctSabana(t, F[0] + trem(t, .6), 0, F[2], { mouth: talk(1.0, 2.2) || talk(5.0, 6.4) ? .6 : 0 }); posMark('fermin', F[0], 0, F[2], 74); });
      else actorX(put_, 'fermin', { worry: true, sweat: true, wide: faint < 1, mouthO: win(tl, 10.4, 11.2), melt: faint > 0, blink: faint >= 1 }, F[0] + trem(t, faint < 1 ? 2 : 0), 0, F[2], { rot: faint * PI / 2 * .95, flip: turn, h: 60 });
      if (sheet > 0) put_(F[2] - 1, () => ctSabana(t, F[0], 0, F[2], { fly: sheet }));
      /* los fantasmas de la Mansión Ulloa, que vienen a ayudar */
      if (gin > 0) for (const [id, x, y, z, sd] of GH3) actor(put_, id, { mouthO: boo || win(tl, 10.2, 11.2), arms: boo ? 'up' : undefined, laugh: tl > 12.4, wide: win(tl, 10.4, 12.4), ph: Math.floor(t * 6 + sd) % 4, talk: (id === 'rosaura' && talk(8.0, 10.0)) || (id === 'pituca' && talk(15.4, 17.4)) || (id === 'evaristo' && talk(18.0, 20.4)) }, x + Math.sin(t * 1.3 + sd) * 10, y + Math.sin(t * 2.2 + sd) * 8, z, { a: .85 * gin, shadow: false });
    },
    fx: () => { if (turn && faint < 1) { const p = toPx(PJ(F[0], -90, F[2])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(160,210,240,.85)'; for (let i = 0; i < 4; i++) { const a = -1.2 + i * .8, r = (24 + ((t * 80) % 20)) * PS(F[2]) * U; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * .5, 3 * U * PS(F[2]), 0, TAU); ctx.fill(); } ctx.restore(); T0(); } },
    film: ctEnc(-300, 980, 2.0, -100, 60, 0, 620),
  };
}
const T2 = { A: 114.0, CL: 116.2, AC: 117.0, CUT: 130.0, END: 140.0 };
function sceneToma2(t) {
  const tl = t - T2.AC, T = toma2(t, tl), wide = ctEnc(-420, 840, 1.55, -110, 70, 0, -100), ghosts = ctEnc(-300, 1000, 2.4, -110, 60, 0, 400);
  SOL.on = 0; camSet(t < T2.AC + 6.4 ? wide : t < T2.AC + 12.6 ? ghosts : camKeys(t, [[T2.AC + 12.6, wide], [T2.END, push(wide, 1.05)]])); fill('#d8a890');
  drawRibera(t, { hour: 18.6, mist: .3, fish: true, plums: .3, lanterns: { n: 0 }, scarves: 0, birdhouses: 0, hung: 0,
    items: put_ => { T.items(put_);
      equipo(put_, t, { pipa: [-860, 600, false], tito: [-560, 650, -480, 630], bruno: [-60, 640, [-250, 116, 872]], sev: [-380, 760, T2.CL, ['ESC. 2  EL FANTASMA', 'TOMA 1', 'DIR. PIPA']] },
        { shout: [[T2.AC, T2.AC + .7], [120.0, 121.4], [T2.CUT, T2.CUT + 1.4]], roll: win(t, T2.AC - .4, T2.CUT), pipaWide: win(t, 124, 130), titoWide: win(t, 124, 130), brunoWide: win(t, 124, 130) }); },
    fx: () => T.fx() });
  postFx(t, { tone: [255, 236, 220], vig: .5 });
  bigWord('¡CORTEN!', t, T2.CUT, T2.CUT + 1.4, '#ffd84a', { y: .3, size: 44 });
}
/* =========================== TOMA 3 · EL ATARDECER (la playa) =========================== */
function toma3(t, tl, o = {}) {
  const V = [60, 0, 1360], Tt = [190, 0, 1370], look = tl > 4.2, wave = tl < 7.4 ? 0 : tl < 8.4 ? sm(seg(tl, 7.4, 8.4)) : 1 - sm(seg(tl, 9.0, 11.0)), zf = lerp(1720, 1180, wave), hit = seg(tl, 8.0, 9.2), wet = tl > 8.4, talk = (a, b) => win(tl, a, b) && Math.floor(t * 7) % 2 === 0;
  const sock = o.film ? (tl < 5 ? 0 : tl < 5.8 ? seg(tl, 5, 5.8) : tl < 6.8 ? 1 : 1 - seg(tl, 6.8, 7.4)) : 0;
  return {
    items: put_ => {
      put_(1990, () => { if (tl > 7.2) ctOla(t, zf); });
      actorX(put_, 'valeria', { blush: look, love: win(tl, 5.6, 8.0), happy: tl > 12, wide: win(tl, 8.0, 10.4), wink: win(tl, 13.6, 14.4), talk: talk(13.8, 15.4), blink: blinkAt(t, 3) }, V[0], 0, V[2], { flip: false });
      actorX(put_, 'teo', { wide: tl > 7.6 && tl < 13, mouthO: win(tl, 6.2, 7.6), happy: look && tl < 7.6, talk: talk(6.2, 7.4) || talk(11.6, 13.0), blink: blinkAt(t, 2) }, Tt[0], 0, Tt[2], { flip: true });
      if (wet) put_(1300, () => { ctGoteo(t, V[0], 70, V[2], 18, 1 - seg(tl, 14, 18)); ctGoteo(t, Tt[0], 90, Tt[2], 22, 1 - seg(tl, 14, 18)); });
      /* el calcetín se mete en el plano (solo se ve desde la cámara de Tito) */
      if (sock > 0) put_(1300, () => ctPertiga(t, [520, 260, 1300], [125, lerp(260, 130, sock), 1310], { wet }));
      put_(1345, () => ctRompe(t, 125, 1380, hit, 360));
    },
    fx: () => { if (o.film && hit > .3) ctGotasLente(t, clamp((tl - 8.4) * 2) * (1 - seg(tl, 11, 13)), 3); },
    film: ctEnc(125, 1365, 2.7, -55, 60, 0, 950),
  };
}
const T3 = { A: 140.0, CL: 142.4, AC: 143.4, CUT: 153.0, END: 164.0 };
function sceneToma3(t) {
  const tl = t - T3.AC, isTwo = t >= T3.AC + 3.6 && t < T3.AC + 7.6, T = toma3(t, tl, { film: isTwo }), wide = ctEnc(-80, 1200, 1.35, -110, 70, 0, 520), two = ctEnc(125, 1365, 2.8, -60, 60, 0, 990);
  SOL.on = 0; camSet(t < T3.AC + 3.6 ? wide : isTwo ? two : camKeys(t, [[T3.AC + 7.6, wide], [T3.END, push(wide, 1.04)]])); fill('#f0b080');
  const wet = tl > 8.4;
  drawPlaya(t, { ren: 1, sunset: .82, umbrellas: false,
    items: put_ => { T.items(put_);
      if (!isTwo) equipo(put_, t, { pipa: [-380, 880, false], tito: [-230, 960, -150, 940], bruno: [330, 1000, [130, lerp(200, 140, seg(tl, 5, 6)), 1340]], sev: [-60, 1060, T3.CL, ['ESC. 3  EL ATARDECER', 'TOMA 1', 'DIR. PIPA']] },
        { shout: [[T3.AC, T3.AC + .7], [145.6, 147.0], [T3.CUT, T3.CUT + 1.0]], roll: win(t, T3.AC - .4, T3.CUT), sockWet: wet, titoWet: wet, camWet: wet, pipaHappy: win(t, 145, 151), brunoTalk: [[159.6, 162.0]] });
      if (wet && !isTwo) put_(1000, () => { ctGoteo(t, -230, 70, 960, 16, 1 - seg(tl, 14, 20)); ctGoteo(t, 330, 60, 1000, 16, 1 - seg(tl, 14, 20)); }); },
    fx: () => T.fx() });
  postFx(t, { tone: [255, 230, 210], vig: .45 });
  bigWord('¡CORTEN!', t, T3.CUT, T3.CUT + 1.2, '#ffd84a', { y: .3, size: 44 });
}
/* =========================== TOMA 4 · LA RISA DEL MALO (la plaza, del día a la noche) =========================== */
const hour4 = tl => lerp(17.2, 21.8, sm(seg(tl, 2.0, 10.0)));
function toma4(t, tl, o = {}) {
  const laugh = tl > .4, talk = (a, b) => win(tl, a, b) && Math.floor(t * 8) % 2 === 0, tired = seg(tl, 10, 13);
  return {
    hour: hour4(tl), night: clamp((hour4(tl) - 18.2) / 2.6),
    balcony: () => { const B = PZ.BAL; pxDraw('beige', { laugh: laugh && tired < 1, talk: talk(.6, 11.0) || talk(13.2, 14.6), angry: tl < .4, point: win(tl, .6, 2.4), wide: tired > .5, blink: blinkAt(t, 7) }, 0, 640, 1720); posMark('beige', 0, 640, 1720, 120); },
    items: () => {}, fx: () => {},
    film: ctEnc(0, 1720, 2.2, -700, 40, 0, 800),
  };
}
const T4 = { A: 164.0, CL: 166.4, AC: 167.2, END: 186.0 };
function sceneToma4(t) {
  const tl = t - T4.AC, T = toma4(t, tl), wide = frz(0, 1500, .72, -420, 30), balc = ctEnc(0, 1720, 1.9, -700, 30, 0, 800), inBalc = t >= T4.AC + 1.0 && t < T4.AC + 3.4;
  SOL.on = 0; camSet(t < T4.AC + 1.0 ? wide : t < T4.AC + 3.4 ? balc : camKeys(t, [[T4.AC + 3.4, wide], [T4.END, push(wide, 1.04)]])); fill('#a8c4d8');
  drawPlaza(t, { ren: 1, water: 1, hour: T.hour, night: T.night, lit: .8, flag: true, balcony: T.balcony,
    items: put_ => { if (!inBalc) equipo(put_, t, { pipa: [-320, 760, false], tito: [-120, 800, -40, 790], bruno: [260, 820, [60, 520, 1650]], sev: [120, 860, T4.CL, ['ESC. 4  LA RISA', 'TOMA 1', 'DIR. PIPA'], T4.CL - 1.2, 999] },
      { shout: [[T4.AC, T4.AC + .7], [178.6, 180.0], [184.4, 185.4]], roll: win(t, T4.AC - .4, 184.4), tilt: -.35, pipaWide: win(t, 172, 178), pipaSad: t > 178 });
      /* Severino se queda mirando su esfera: las agujas corren */
      if (t > 176) put_(859, () => { const p = PJ(150, -78, 859), s = PS(859); ctx.strokeStyle = 'rgb(40,30,30)'; ctx.lineWidth = Math.max(1, 1.6 * s); const a = t * 9; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.sin(a) * 8 * s, p[1] - Math.cos(a) * 8 * s); ctx.stroke(); }); } });
  postFx(t, { tone: [255, 246, 236], vig: .5 });
  bigWord('¡MUAJAJAJAJA!', t, T4.AC + .4, T4.AC + 3.0, '#e8f070', { y: .84, size: 46 });
}
/* =========================== TOMA 5 · EL GRAN FINAL (el castillo de cartón y el vendaval) =========================== */
const C5 = [['beige', -600, 600, { angry: true, point: true }], ['teo', 320, 590, { happy: true }], ['lola', 640, 560, { happy: true }], ['hortensia', -820, 560, { happy: true, dirt: true }]];
function toma5(t, tl, o = {}) {
  const fly = sm(seg(tl, 4.4, 12.0)), gust = seg(tl, 3.4, 4.4), rain = seg(tl, 8.0, 10.0), land = 15.0, talk = (a, b) => win(tl, a, b) && Math.floor(t * 7) % 2 === 0;
  let Cst = null;
  return {
    fly, rain, gust,
    items: put_ => {
      Cst = ctCastillo(put_, t, { fly, wet: rain });
      /* Valeria asomada a la ventana del castillo (solo se le ve la cabeza) */
      if (fly < .05) { const R = ELENCO.valeria; put_(CAST.z - 2, () => { if (!CT.win) return; pxDraw('valeria', { happy: tl < 4, wide: tl > 4, blink: blinkAt(t, 3) }, -180, 110, CAST.z - 2, { crop: Math.round(elencoCanvas('valeria', {}).height * .45) }); posMark('valeria', -180, 110, CAST.z - 2, 60); }); }
      else actor(put_, 'valeria', { wide: true, blink: blinkAt(t, 3) }, -180 + fly * 40, 0, CAST.z - 4, {});
      /* Ramiro: en lo alto de la muralla; con la ráfaga se agarra a la bandera y se va volando con la torre; cae a la fuente */
      const Tw = Cst.tower(1); let rx, ry, rz, rrot = 0;
      if (tl < 4.6) { rx = -220; ry = 262; rz = CAST.z - 6; }
      else if (tl < land) { rx = Tw.x + Math.sin(Tw.rot) * 190; ry = Tw.y + 150 + Math.cos(Tw.rot) * 40; rz = Tw.z - 6; rrot = Math.sin(t * 6) * .4; }
      else { const u = seg(tl, land, land + .8); rx = lerp(-60, -40, u); ry = lerp(400, 40, u * u); rz = 900; }
      if (tl < land + .8 || true) put_(rz, () => { ctCapa(t, rx, ry, rz, { flap: tl > 4 ? 1 : .4 }); pxDraw('ramiro', { ...SPY_R, quack: win(tl, 2.0, 2.6), wide: tl > 4.4 }, rx, ry, rz, { rot: rrot, crop: tl > land + .5 ? 10 : undefined }); posMark('ramiro', rx, ry, rz, 40); });
      /* Fermín con su sábana y el resto del reparto */
      put_(640, () => { pxShadow('fermin', 470, 640); ctSabana(t, 470 + trem(t, .5), 0, 640, { fly: seg(tl, 5.0, 9.0) }); if (tl > 5) pxDraw('fermin', { worry: true, wide: true, sweat: true }, 470 + trem(t, 2), 0, 640, {}); posMark('fermin', 470, 0, 640, 60); });
      for (const [id, x, z, f] of C5) actor(put_, id, { ...f, wide: tl > 4.2, blink: blinkAt(t, x * .01), talk: (id === 'beige' && talk(.8, 2.0)) || (id === 'lola' && tl < 4 && Math.floor(t * 4) % 2 === 0) }, x + (tl > 4.4 ? Math.sin(t * 8 + x) * 6 * gust : 0), 0, z, { flip: x > 0 });
      if (tl < 4.4) put_(559, () => notas(t, 690, 120, 559, 3, '#ffd84a'));
    },
    fx: () => { ctVendaval(t, gust * (1 - seg(tl, 14, 16)) * 1.2, 0); if (rain > 0) rainScreen(t, rain * .9); ctChapuzon(t, t - tl + land + .5, -40, 46, 900, 2.2); if (o.film && tl > land + .6) ctGotasLente(t, clamp((tl - land - .6) * 2), 11); },
    film: ctEnc(-60, 700, 1.25, -200, 50, 0, 440),
  };
}
const T5 = { A: 186.0, CL: 193.6, AC: 194.6, CUT: 207.4, END: 214.0 };
function sceneToma5(t) {
  const tl = t - T5.AC, T = toma5(t, tl), wide = ctEnc(-40, 760, 1.05, -210, 60, 0, -100), pipa = ctEnc(-430, 430, 3.4, -60, 50, 0, 100), sky = frz(0, 1500, .6, -900, 40);
  SOL.on = 1; camSet(t < 190.6 ? camKeys(t, [[T5.A, push(wide, .94)], [190.6, wide]]) : t < T5.AC + 4.4 ? wide : t < T5.AC + 9.4 ? shake(sky, t, .5) : t < T5.CUT ? shake(wide, t, .3) : t < T5.CUT + 1.6 ? pipa : camKeys(t, [[T5.CUT + 1.6, wide], [T5.END, push(wide, 1.05)]]));
  fill('#a8c4d8');
  drawPlaza(t, { ren: 1, water: 1, hour: 10.5, night: .25 * T.rain, flag: true,
    items: put_ => { T.items(put_);
      equipo(put_, t, { pipa: [-430, 420, false], tito: [-120, 450, -20, 440], bruno: [330, 460, [60, 300, 700]], sev: [-60, 520, T5.CL, ['ESC. 5  GRAN FINAL', 'TOMA 1', 'DIR. PIPA']] },
        { shout: [[188.0, 190.4], [T5.AC, T5.AC + .7], [T5.CUT, T5.CUT + 2.0]], roll: win(t, T5.AC - .4, T5.CUT), pipaHappy: t < T5.AC + 3.4, pipaWide: win(t, T5.AC + 4, T5.CUT), titoWide: t > T5.AC + 4, brunoWide: t > T5.AC + 4, titoWet: T.rain > .5, camWet: T.rain > .5, sockWet: T.rain > .5 }); },
    fx: () => T.fx() });
  postFx(t, { tone: mixc([255, 248, 236], [190, 200, 220], T.rain), vig: .5 + .2 * T.rain });
  bigWord('¡CORTEEEEEN!', t, T5.CUT, T5.CUT + 1.8, '#ffd84a', { y: .66, size: 36 });
}
/* =========================== LA CRISIS (la plaza bajo la lluvia) =========================== */
const CR = { A: 214.0, THROW: 223.4, GO: [225.6, 233.0], END: 240.0 };
const CR_GENTE = [['severino', 260, 620, { umbrella: true }], ['hortensia', -360, 640, {}], ['valeria', -560, 600, {}], ['teo', -700, 640, {}], ['fermin', 520, 600, { worry: true }], ['lola', 700, 640, { sad: true }], ['beige', 860, 700, {}], ['bruno', -200, 560, {}]];
function sceneCrisis(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, close = ctEnc(0, 760, 3.2, -80, 60, 0, 300), wide = ctEnc(0, 720, 1.2, -170, 60, 0, -100), tito = ctEnc(-420, 640, 3.4, -60, 60, 0, 250);
  SOL.on = 0; camSet(t < 221.0 ? close : t < 225.0 ? wide : t < 233.6 ? camKeys(t, [[225.0, wide], [233.6, push(wide, 1.06)]]) : camKeys(t, [[233.6, tito], [CR.END, push(tito, 1.08)]])); fill('#7a8898');
  const th = seg(t, CR.THROW, CR.THROW + .8);
  drawPlaza(t, { ren: 1, water: 1, hour: 19.2, night: .45, lit: .6, flag: true, wet: 1, rain: 1, refl: [reflDe('pipa', { sad: true, tears: true }, 0, 50, 765), reflDe('tito', { sad: true, wet: true }, -420, 0, 640)],
    items: put_ => {
      /* los restos del castillo, empapados */
      for (const [x, z, w, r] of [[-420, 820, 160, .3], [380, 700, 120, -.5], [-120, 900, 200, .1], [600, 860, 90, .8]]) put_(z, () => { const a = PJ(x - w, 0, z), b = PJ(x + w, 0, z + 60), s = PS(z); ctx.fillStyle = 'rgb(140,110,80)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], a[1] - 8 * s); ctx.lineTo(b[0] - 20 * s, b[1]); ctx.lineTo(a[0] + 10 * s, b[1] + 4 * s); ctx.fill(); });
      actor(put_, 'pipa', { sad: t < 222.8 || t > 224.6, angry: win(t, 222.8, 224.6), tears: win(t, 216, 240), talk: talk(215.0, 216.6) || talk(217.6, 220.8) || talk(223.0, 224.6), blink: blinkAt(t, 9) }, 0, 50, 765, { zs: 760 });
      if (th < 1 && t < CR.THROW + .9) put_(760, () => { const x = lerp(30, 520, th), y = 80 + hop(th, 160) - th * 80; ctMegafono(t, x, y, 760 - th * 40, false); });
      else put_(700, () => ctMegafono(t, 520, 4, 720, false));
      for (const [i, [id, x, z, f]] of CR_GENTE.entries()) { const go = seg(t, CR.GO[0] + i * .9, CR.GO[0] + i * .9 + 2.2); if (go >= 1) continue; actor(put_, id, { ...f, sad: true, wide: win(t, CR.THROW, CR.THROW + 1.4), talk: id === 'hortensia' && talk(221.6, 222.8), blink: blinkAt(t, x * .01), ...(go > 0 ? walk(t, .25) : {}) }, x + Math.sign(x) * go * 1600, 0, z, { flip: go > 0 ? x < 0 : x > 0 }); if (f.umbrella === undefined && go < 1) put_(z - 1, () => ctGoteo(t, x + Math.sign(x) * go * 1600, 80, z, 16, .8)); }
      actor(put_, 'tito', { sad: true, wet: true, blink: blinkAt(t, 1), talk: talk(236.4, 238.0) }, -420, 0, 640, { flip: false });
      put_(630, () => ctCamara(t, -350, 0, 630, { wet: true }));
    },
    fx: () => rainScreen(t, .9) });
  postFx(t, { tone: [206, 214, 232], vig: .6 });
}

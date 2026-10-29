/* =====================================================================
   EL PATO DE ORO · LA PLAZA MAYOR: la inauguración (sábado, 18:00), el robo (domingo, 03:00), el cebo (domingo, 23:20) y el epílogo
   Planta (sobre la de mapas/10_plaza.js): el pedestal en (520, z 840), a la derecha de la fuente; la cinta delante (x 440…600, z 760);
   el micrófono en (300, z 740); los banderines entre dos mástiles (x 270 y 780, z 960); la hucha de Pipa sobre el borde de la fuente (−60, y 50, z 772).
   ===================================================================== */
const PZP = { PED: [320, 780], MIC: [170, 690], CINTA: [240, 400, 700], HUCHA: [-60, 50, 772] };
const PED_TOP = PED.h + 12;
/* el público de la inauguración (vecinos que aplauden) */
const PUBLICO = [['anselmo', -900, 640], ['ines', -780, 700], ['mateo', -660, 620], ['carmen', 1000, 650], ['nora', 1120, 720], ['ivan', 1240, 640], ['lucia', -1020, 760], ['teo', 900, 760], ['beige', -520, 640]];
function publico(put_, t, o = {}) { PUBLICO.forEach(([id, x, z], i) => { const cheer = o.cheer && Math.floor(t * 4 + i) % 2 === 0; actor(put_, id, { happy: o.happy ?? true, blink: blinkAt(t, 20 + i), ...(cheer ? { mouthO: true, wide: true } : {}) }, x, cheer ? 4 : 0, z, { flip: x > 0 }); }); }
/* patitos (Ramiro en pequeño, en amarillo) */
function patito(put_, t, x, y, z, i, o = {}) { actor(put_, 'ramiro', { chick: true, feet: !o.swim, blink: blinkAt(t, 60 + i), quack: o.pio && Math.floor(t * 6 + i) % 3 === 0, ...(o.walk ? waddle(t + i * .07) : {}) }, x, y, z, { k: .42, flip: o.flip, shadow: !o.swim }); }
/* la grúa del camión levanta lo que haya en el pedestal; u 0…1 (baja el gancho, engancha, sube y lo mete en el camión) */
function gruaCarga(u, base) { const a0 = PI + .45, aUp = PI * 1.5, ang = u < .3 ? a0 : lerp(a0, aUp, sm(seg(u, .45, 1))), len = u < .3 ? lerp(120, 300, sm(u / .3)) : u < .45 ? 300 : lerp(300, 110, sm(seg(u, .45, .8))); return { ang, arm: 420, len, hooked: u >= .3 && u < .97 }; }
/* ---------- la inauguración ---------- */
function sceneInaug(t) {
  const P = PZP.PED, ve = seg(t, ...INA.VEIL), wf = seg(t, ...INA.WALKF), mic = seg(t, ...INA.MIC), noche = sm(seg(t, ...INA.NOCHE));
  const wide = cEnc(150, 900, .55, -210, 30, 0, -150), mid = cEnc(200, 760, 1.6, -100, 50, 0, -100), fuente = cEnc(-140, 760, 2.8, -60, 60, 120, -80), huchaC = cEnc(-110, 770, 4.6, -50, 60, 250, -70),
    reveal = cEnc(P[0], P[1], 3.0, -170, 40, 200, -120), micC = cEnc(PZP.MIC[0] + 20, 690, 3.4, -70, 60, 200, -90), duo = cEnc(520, 690, 3.0, -60, 60, 200, -80), arbol = cEnc(-760, 1500, 2.2, -120, 40, 300, -110);
  SOL.on = 1; camSet(t < INA.DISC ? camKeys(t, [[INA.A, push(wide, .94)], [INA.DISC, wide]]) : t < 69.0 ? mid : t < 80.0 ? fuente : t < 90.0 ? huchaC : t < INA.VEIL[0] ? mid : t < 99.6 ? push(reveal, 1 + ve * .06) : t < 104.4 ? micC : t < INA.FLASH - .4 ? duo : t < 119.0 ? arbol : camKeys(t, [[119.0, push(wide, 1.04)], [INA.END, wide]]));
  drawPlaza(t, { fiesta: 1, hour: 18, night: noche * .9, lit: noche * .5,
    items: put_ => {
      put_(960, () => escenarioIn(t, 250, 800, 760, 980, { h: 0 }));
      put_(P[1], () => pedestal(t, P[0], P[1], { veil: t < INA.VEIL[0] ? 0 : ve, shine: ve }));
      /* la cinta inaugural, cortada en dos tras el tijeretazo */
      put_(PZP.CINTA[2], () => { const [x0, x1, z] = PZP.CINTA, cut = t > INA.CORTE; for (const x of [x0, x1]) epLine([x, 0, z], [x, -70, z], 4, 'rgb(206,166,70)'); const a = PJ(x0, -62, z), b = PJ(x1, -62, z), m = PJ((x0 + x1) / 2, -56, z), s = PS(z); ctx.strokeStyle = 'rgb(200,30,50)'; ctx.lineWidth = Math.max(1.5, 4 * s);
        ctx.beginPath(); if (!cut) { ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]); } else { const d = Math.min(1, (t - INA.CORTE) * 2); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(m[0], a[0], .3), m[1] + 24 * s * d); ctx.moveTo(b[0], b[1]); ctx.lineTo(lerp(m[0], b[0], .3), m[1] + 24 * s * d); } ctx.stroke(); });
      put_(PZP.MIC[1] - 2, () => microfono(PZP.MIC[0], 0, PZP.MIC[1] - 2));
      publico(put_, t, { cheer: win(t, INA.VEIL[1], INA.VEIL[1] + 3) || win(t, INA.APL, INA.APL + 3) || win(t, 66.0, 68.4) });
      /* Próspero en el micrófono (se aparta cuando habla Ramiro) */
      const px = mic > 0 ? lerp(PZP.MIC[0] - 30, PZP.MIC[0] - 140, mic) : PZP.MIC[0] - 30;
      actor(put_, 'prospero', { sash: true, happy: true, talk: epHabla('prospero', t), blink: blinkAt(t, 3) }, px, 0, PZP.MIC[1] + 4, {});
      /* Ramiro: al lado del pedestal, va al micrófono y vuelve */
      const rx = t < INA.MIC[0] ? 470 : t < 104.0 ? lerp(470, PZP.MIC[0] + 30, sm(mic)) : lerp(PZP.MIC[0] + 30, 470, sm(seg(t, 104.0, 105.6))), rwalk = (mic > 0 && mic < 1) || win(t, 104.0, 105.6);
      actor(put_, 'ramiro', { ...SPY, shades: !win(t, INA.VEIL[0], 116), quack: epHabla('ramiro', t), wide: win(t, INA.VEIL[1], INA.VEIL[1] + 1.6), blink: blinkAt(t, 1), ...(rwalk ? waddle(t) : {}) }, rx, 0, 700, { flip: rx > 400 && !rwalk ? true : t > 104 && t < 105.6 });
      actor(put_, 'lina', { happy: !win(t, 109, 112.6), wide: win(t, INA.FLASH, INA.FLASH + 2), talk: epHabla('lina', t), blink: blinkAt(t, 47) }, 590, 0, 680, { flip: true, after: () => paraguas(598, 0, 679) });
      /* Pipa, Tito y Valeria en la fuente; la moneda de chocolate */
      actor(put_, 'pipa', { happy: !win(t, 73.4, 76), wide: win(t, 73.4, 76) || win(t, INA.CLAC, INA.CLAC + 2), talk: epHabla('pipa', t), blink: blinkAt(t, 6) }, -170, 0, 700, { flip: true });
      actor(put_, 'tito', { happy: true, talk: epHabla('tito', t), blink: blinkAt(t, 5) }, -270, 0, 720, {});
      actor(put_, 'valeria', { happy: true, talk: epHabla('valeria', t), blink: blinkAt(t, 8) }, -400, 0, 690, {});
      { const mu = seg(t, ...INA.MONEDA); if (t < INA.MONEDA[0] + .2) put_(699, () => monedaOro(-150, 40, 699, { r: 5 })); else if (mu < 1) put_(772, () => { const x = -150 + mu * 40, y = 40 + hop(mu, 40) - mu * 30; monedaOro(x, y, lerp(700, 860, mu), { r: 5, sq: Math.abs(Math.cos(mu * 12)) }); }); }
      if (t > INA.MONEDA[1]) put_(860, () => { const a = t - INA.MONEDA[1]; if (a < 2.5) for (let k = 0; k < 3; k++) { const ak = a - k * .3; if (ak < 0) continue; const c = PJ(-110, -44, 860), s = PS(860); ctx.strokeStyle = `rgba(255,255,255,${.7 * Math.exp(-ak * 1.4)})`; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.ellipse(c[0], c[1], (6 + ak * 40) * s, (2 + ak * 10) * s, 0, 0, TAU); ctx.stroke(); } });
      /* Fermín tiembla apoyado en la fuente (abre la hucha), luego va a la cinta con las tijeras */
      const fx = t < INA.WALKF[0] ? -40 : lerp(-40, PZP.CINTA[0] + 30, sm(wf)), fz = t < INA.WALKF[0] ? 740 : lerp(740, 670, wf);
      actor(put_, 'fermin', { wide: win(t, INA.CLAC, INA.CLAC + 3) || t > INA.CORTE - .4 && t < INA.CORTE + 1, talk: epHabla('fermin', t), blink: blinkAt(t, 7), ...(wf > 0 && wf < 1 ? andar(t) : {}) }, fx, 0, fz, { dx: trem(t, t > INA.TREM[0] ? 1.4 : .6), flip: wf > 0 && wf < 1 ? false : true,
        after: () => { if (t > INA.CINTA) { const p = PJ(fx + 22 + trem(t, 1.4), -36, fz - 2), s = PS(fz), op = t > INA.CORTE && t < INA.CORTE + .3 ? 0 : .5; ctx.strokeStyle = 'rgb(200,204,214)'; ctx.lineWidth = Math.max(1, 2.2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 18 * s, p[1] - 8 * s * op); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 18 * s, p[1] + 8 * s * op); ctx.stroke(); ctx.fillStyle = 'rgb(220,60,80)'; ctx.beginPath(); ctx.arc(p[0] - 3 * s, p[1] - 3 * s, 3 * s, 0, TAU); ctx.arc(p[0] - 3 * s, p[1] + 3 * s, 3 * s, 0, TAU); ctx.fill(); } } });
      put_(PZP.HUCHA[2], () => hucha(t, PZP.HUCHA[0] + trem(t, t > INA.TREM[0] && t < INA.CLAC ? .8 : 0), PZP.HUCHA[1], PZP.HUCHA[2], { k: 1.6, spin: t < INA.TREM[0] ? 0 : t < INA.CLAC ? Math.floor((t - INA.TREM[0]) * 3) * .7 : 2.1, open: seg(t, INA.CLAC, INA.CLAC + .8) }));
      /* los patitos miran la estatua */
      for (let i = 0; i < 3; i++) patito(put_, t, 380 + i * 34, 0, 650 + (i % 2) * 14, i, { flip: true, pio: win(t, INA.VEIL[1], INA.VEIL[1] + 2) });
      /* un becario con cámara detrás del naranjo: el flash */
      if (t > 114.0) { const bu = seg(t, 114.0, 115.4), out = seg(t, 118.0, 119.4); actor(put_, 'becario', { blink: blinkAt(t, 3), wide: t > INA.FLASH + .5, ...(bu > 0 && bu < 1 || out > 0 && out < 1 ? andar(t, .2) : {}) }, -800 + lerp(-200, 60, sm(bu)) - out * 400, 0, 1430, { flip: out > 0 }); }
    },
    fx: () => { if (win(t, INA.FLASH, INA.FLASH + .4)) { const p = toPx(PJ(-720, -40, 1420)); LGF(p[0], p[1], 400 * U * PS(1420), '255,255,255', 1 - (t - INA.FLASH) / .4); } } });
  if (win(t, INA.FLASH, INA.FLASH + .15)) fadeTo('#fff', .5);
  postFx(t, { tone: mixc([255, 244, 226], [200, 200, 255], noche), vig: .4 });
  bigWord('¡CLIC, CLIC...!', t, 82.8, 85.4, '#ffd84a', { y: .3, size: 44 }); bigWord('¡CLAC!', t, INA.CLAC, INA.CLAC + .9, '#ffd84a', { y: .3, size: 64 }); bigWord('¡PLOF!', t, INA.MONEDA[1] - .1, INA.MONEDA[1] + .7, '#bfe6ff', { y: .3, size: 54 });
  bigWord('¡SNIP!', t, INA.CORTE, INA.CORTE + .7, '#ffffff', { y: .26, size: 56 });
  fadeTo('#000', 1 - seg(t, INA.A, INA.A + .6)); if (t > INA.END - .6) fadeTo('#000', seg(t, INA.END - .6, INA.END));
}
/* ---------- el robo ---------- */
const TRK = { X: 960, Z: 560 };
function camionX(t, inT, outT) { const a = seg(t, ...inT), b = seg(t, ...outT); return lerp(TRK.X + 2400, TRK.X, 1 - (1 - a) * (1 - a)) - b * b * 3200; }
function sceneRobo(t) {
  const P = PZP.PED, tx = camionX(t, ROB.TRUCK, ROB.GO), gu = seg(t, ...ROB.GRUA), cu = sm(seg(t, ...ROB.CAUDAL)), mov = (t > ROB.TRUCK[0] && t < ROB.TRUCK[1]) || t > ROB.GO[0] ? 1 : 0;
  const wide = cEnc(560, 900, .7, -230, 30, -300, -160), dos = cEnc(470, 740, 2.0, -100, 50, 100, -100), grua = cEnc(560, 780, 1.2, -190, 40, -100, -140), papel = cEnc(P[0], P[1] - 50, 5.0, -100, 40, 300, -100), pio = cEnc(80, 1000, 3.4, -60, 60, 300, -80);
  SOL.on = 0; camSet(t < ROB.BEC ? wide : t < 140.4 ? dos : t < ROB.PAPEL - .4 ? grua : t < ROB.GO[0] ? papel : t < ROB.PIO - .2 ? wide : pio);
  const C = gruaCarga(gu, 0), loaded = gu >= .3;
  drawPlaza(t, { night: 1, lit: .25, hour: 3,
    items: put_ => {
      put_(P[1], () => { pedestal(t, P[0], P[1], { statue: !loaded, shine: .4 }); if (t > ROB.PAPEL) recibo3(P[0] - 20, PED_TOP + 2, P[1] - 30, { rot: -.2 }); });
      put_(TRK.Z, () => camion(t, tx, TRK.Z, { mov, night: 1, lights: false, crane: t > ROB.GRUA[0] - 1 && t < ROB.GO[0] ? { ...C, load: C.hooked ? (x, y, z) => { const c = elencoCanvas('estatua', { spy: true, feet: true, chop: true }), h = c.height * ELENCO.estatua.cell; pxDraw('estatua', { spy: true, feet: true, chop: true }, x, y - h - 4, P[1] - 60, {}); } : null } : null }));
      /* los becarios con linterna */
      for (const [i, bx] of [[0, 560], [1, 680]]) if (t > ROB.BEC && t < ROB.GO[0]) { const out = seg(t, ROB.BEC, ROB.BEC + 1.2), back = seg(t, 149.0, 150.4); actor(put_, 'becario', { blink: blinkAt(t, 3 + i), ...((out > 0 && out < 1) || (back > 0 && back < 1) ? andar(t + i * .1, .22) : {}) }, lerp(TRK.X - 200, bx - i * 60, out) + back * 200, 0, 700 + i * 30, { flip: true,
        after: () => { const p = PJ(bx - i * 60 - 20, -30, 700 + i * 30), q = PJ(P[0] + (i ? 40 : -30), -PED_TOP, P[1]); ctx.fillStyle = 'rgba(255,250,210,.12)'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0] - 30, q[1]); ctx.lineTo(q[0] + 30, q[1] + 30); ctx.fill(); } }); }
      /* Caudal baja del camión y se pasea */
      if (t > ROB.CAUDAL[0] && t < ROB.GO[0]) { const cx = lerp(TRK.X - 380, 480, cu), pap = seg(t, ROB.PAPEL - 1.2, ROB.PAPEL), back = seg(t, 149.0, 150.4); actor(put_, 'caudal', { talk: epHabla('caudal', t), happy: win(t, 136.4, 141), shine: true, ...((cu > 0 && cu < 1) || (pap > 0 && pap < 1) || (back > 0 && back < 1) ? andar(t, .34) : {}), blink: blinkAt(t, 9) }, lerp(cx, P[0] + 120, pap) + back * 300, 0, lerp(780, 800, pap), { flip: true }); }
      /* un patito duerme en la fuente y se despierta */
      if (t > ROB.GO[1] - 2) patito(put_, t, 80, 44, 1000, 0, { swim: true, pio: t > ROB.PIO });
    } });
  postFx(t, { tone: [190, 200, 255], vig: .6 });
  bigWord('¿PÍO?', t, ROB.PIO, ROB.PIO + 1.4, '#ffe08a', { y: .3, size: 50 });
  fadeTo('#000', 1 - seg(t, ROB.A, ROB.A + .6)); if (t > ROB.END - .8) fadeTo('#000', seg(t, ROB.END - .8, ROB.END));
}
/* ---------- el cebo: Ramiro, pintado de oro, posa en el pedestal ---------- */
function arbusto(t, x, z, k = 1, sh = 0) { const s = PS(z) * k, c = PJ(x + Math.sin(t * 40) * 3 * sh, 0, z); const B = [[-40, -30, 34], [0, -50, 40], [40, -30, 34], [-20, -70, 30], [24, -76, 28]];
  for (const [i, [dx, dy, r]] of B.entries()) { ctx.fillStyle = i % 2 ? 'rgb(52,110,60)' : 'rgb(66,130,70)'; ctx.beginPath(); ctx.arc(c[0] + dx * s + Math.sin(t * 37 + i) * 2 * sh * s, c[1] + dy * s, r * s, 0, TAU); ctx.fill(); } }
function sceneCebo(t) {
  const P = PZP.PED, tx = camionX(t, CEB.TRUCK, CEB.GO), gu = seg(t, ...CEB.GRUA), lupa = seg(t, ...CEB.LUPA), mov = (t > CEB.TRUCK[0] && t < CEB.TRUCK[1]) || t > CEB.GO[0] ? 1 : 0;
  const wide = cEnc(400, 900, .7, -230, 30, -300, -160), pose = cEnc(P[0], P[1], 4.0, -150, 50, 300, -130), mosca_ = cEnc(P[0] + 10, P[1], 7.0, -150, 50, 450, -150), bush = cEnc(-220, 660, 3.4, -70, 60, 200, -90), cara = cEnc(P[0] + 60, P[1] - 30, 2.8, -120, 50, 150, -110), grua = cEnc(560, 780, 1.2, -190, 40, -100, -140);
  SOL.on = 0; camSet(t < CEB.MOSCA[0] ? camKeys(t, [[CEB.A, push(wide, .95)], [CEB.MOSCA[0], wide]]) : t < 300.6 ? (t < 298.4 ? mosca_ : bush) : t < CEB.LUPA[0] ? wide : t < CEB.GRUA[0] ? (win(t, 314.0, 319.0) ? mosca_ : cara) : t < CEB.GO[0] ? grua : t < 337.0 ? bush : wide);
  const C = gruaCarga(gu, 0), loaded = gu >= .3, fly = (x, y, z, land) => mosca(t, x, y, z, { land });
  drawPlaza(t, { night: 1, lit: .2, hour: 23,
    items: put_ => {
      put_(P[1], () => pedestal(t, P[0], P[1], { statue: false, plaque: 'LA PAREJA', plaque2: 'Exposición temporal · Almagre' }));
      /* Ramiro posando (si no está colgando de la grúa) */
      const RF = { spy: true, feet: true, chop: true, shades: true, blink: false, wide: win(t, 296.0, 298.4) || win(t, 310.4, 311.6) };
      if (!loaded) put_(P[1] - 2, () => { pxDraw('ramiroOro', RF, P[0], PED_TOP, P[1] - 2, {}); const top = PED_TOP + 46; fly(P[0] + 26, top, P[1] - 4, t > CEB.MOSCA[1] ? 1 : sm(seg(t, ...CEB.MOSCA))); });
      put_(TRK.Z, () => camion(t, tx, TRK.Z, { mov, night: 1, crane: t > CEB.GRUA[0] - 1 && t < CEB.GO[0] ? { ...C, load: C.hooked ? (x, y, z) => { const c = elencoCanvas('ramiroOro', RF), h = c.height * ELENCO.ramiroOro.cell; pxDraw('ramiroOro', RF, x, y - h - 4, P[1] - 60, {}); fly(x + 26, y - 14, P[1] - 62, 1); } : null } : null }));
      /* Fermín en el arbusto, temblando (asoma la cabeza) */
      put_(661, () => { arbusto(t, -240, 660, 1.1, 1); pxDraw('fermin', { wide: true, talk: epHabla('fermin', t), blink: blinkAt(t, 7) }, -240 + trem(t, 1.6), 84, 658, { crop: 11 }); });
      /* Caudal con la lupa */
      if (t > CEB.LUPA[0] - 2 && t < CEB.GO[0]) { const cin = seg(t, CEB.LUPA[0] - 2, CEB.LUPA[0]), back = seg(t, 321.4, 323.0), cx = lerp(TRK.X - 380, P[0] + 140, sm(cin)) + back * 220;
        actor(put_, 'caudal', { talk: epHabla('caudal', t), wide: win(t, 312.0, 314.0), happy: win(t, 319.0, 323.4), spin: Math.floor(t * 2), ...((cin > 0 && cin < 1) || (back > 0 && back < 1) ? andar(t, .34) : {}), blink: blinkAt(t, 9) }, cx, 0, P[1] - 50, { flip: true,
          after: () => { if (lupa > 0 && lupa < .55) { const p = PJ(cx - 70, -110 - Math.sin(t * 2) * 20, P[1] - 52), s = PS(P[1]); ctx.strokeStyle = ORO.G; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(p[0], p[1], 14 * s, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(220,240,255,.3)'; ctx.fill(); ctx.beginPath(); ctx.moveTo(p[0] + 10 * s, p[1] + 10 * s); ctx.lineTo(p[0] + 24 * s, p[1] + 26 * s); ctx.stroke(); } } }); }
    } });
  postFx(t, { tone: [190, 200, 255], vig: .6 });
  bigWord('¡TOC, TOC!', t, CEB.TOC[0], CEB.TOC[1] + .4, '#ffffff', { y: .3, size: 50 });
  fadeTo('#000', 1 - seg(t, CEB.A, CEB.A + .6)); if (t > CEB.END - .8) fadeTo('#000', seg(t, CEB.END - .8, CEB.END));
}
/* ---------- el epílogo: una semana después; Caudal guarda los objetos perdidos ---------- */
function sceneEpilogo(t) {
  const P = PZP.PED, A = EPI.A, wide = cEnc(300, 900, .7, -220, 30, -200, -150), caud = cEnc(P[0] + 100, P[1] - 60, 2.4, -110, 50, 100, -100), duo = cEnc(0, 650, 3.0, -60, 60, 200, -80), top = cEnc(P[0], P[1], 4.2, -230, 40, 300, -150);
  SOL.on = 1; camSet(t < A + 3 ? camKeys(t, [[A, push(wide, .95)], [A + 3, wide]]) : t < A + 17.4 ? caud : t < A + 20.4 ? top : t < A + 26.4 ? duo : camKeys(t, [[A + 26.4, duo], [EPI.END, push(wide, 1.02)]]));
  drawPlaza(t, { hour: 11, flag: true,
    items: put_ => {
      put_(P[1], () => pedestal(t, P[0], P[1], { shine: 1 }));
      for (let i = 0; i < 3; i++) put_(P[1] - 4, () => { const u = seg(t, A + 14 + i * .6, A + 16 + i * .6); pxDraw('ramiro', { chick: true, feet: true, blink: blinkAt(t, 60 + i), quack: Math.floor(t * 3 + i) % 4 === 0 }, P[0] - 30 + i * 30, lerp(0, PED_TOP + 62 - (i === 1 ? 0 : 8), sm(u)) + hop(u, 30), lerp(700, P[1] - 4, u), { k: .42, flip: i === 2 }); });
      /* Caudal junto al pedestal, con su cartel; la puerta abierta cuando le dejan algo */
      const op = win(t, A + 3.4, A + 5.0) || win(t, A + 6.6, A + 8.2) || win(t, A + 9.0, A + 10.6);
      put_(P[1] - 40, () => { epLine([P[0] + 260, 0, P[1] - 40], [P[0] + 260, -230, P[1] - 40], 5, 'rgb(90,70,50)'); const a = PJ(P[0] + 180, -300, P[1] - 41), b = PJ(P[0] + 340, -230, P[1] - 41), s = PS(P[1]); ctx.fillStyle = 'rgb(246,236,214)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = ORO.G; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
        ctx.fillStyle = 'rgb(40,90,60)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${16 * s}px "Bebas Neue", sans-serif`; ctx.fillText('OBJETOS PERDIDOS', (a[0] + b[0]) / 2, a[1] + 22 * s); ctx.font = `600 ${11 * s}px "Caveat", cursive`; ctx.fillText('guardados con cariño', (a[0] + b[0]) / 2, a[1] + 46 * s); });
      actor(put_, 'caudal', { open: op, happy: t > A + 11.0, talk: epHabla('caudal', t), shine: t > A + 17.6, wide: win(t, A + 11.6, A + 15), blink: blinkAt(t, 9) }, P[0] + 230, 0, P[1] - 60, { flip: true });
      actor(put_, 'teo', { happy: true, talk: epHabla('teo', t), blink: blinkAt(t, 4) }, P[0] + 60, 0, P[1] - 140, {});
      actor(put_, 'pipa', { happy: true, talk: epHabla('pipa', t), blink: blinkAt(t, 6) }, P[0] - 50, 0, P[1] - 170, {});
      actor(put_, 'fermin', { talk: epHabla('fermin', t), happy: t > A + 12, blink: blinkAt(t, 7) }, P[0] - 160, 0, P[1] - 150, { dx: trem(t, .8) });
      actor(put_, 'ramiro', { ...SPY, shades: t > A + 25.4, quack: epHabla('ramiro', t), blink: blinkAt(t, 1) }, -60, 0, 660, { flip: false });
      actor(put_, 'lina', { happy: true, talk: epHabla('lina', t), blink: blinkAt(t, 47) }, 50, 0, 640, { flip: true, after: () => paraguas(58, 0, 639) });
      publico(put_, t, {});
    } });
  postFx(t, { tone: [255, 246, 230], vig: .35 });
  fadeTo('#000', 1 - seg(t, A, A + .8)); if (t > EPI.END - 1.2) fadeTo('#000', seg(t, EPI.END - 1.2, EPI.END));
}

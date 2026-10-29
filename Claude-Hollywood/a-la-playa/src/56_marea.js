/* =====================================================================
   ¡A LA PLAYA! · LA MAREA ALTA (18:00: ¡ORDEN!, la cadena de cubos, el dique, la ola grande y ¡BOING!),
   EL ATARDECER (el castillo de todos, Beige enterrado, la lenta de Lola, Ramiro contra el sol) Y EL CARTEL
   ===================================================================== */
const SEV_A = { x: 480, z: 1690 }, BEIGE_A = { x: -60, z: 1640 }, HUECO = { x: 0, z: PLC.cz + PLC.rz };
/* la marea alta: vuelve deprisa (1 → .2), avanza despacio mientras se hace el dique y, tras la ola, queda en 0 (la isla) */
const mareaAlta = t => t < ALT.MAREA[0] ? 1 : t < ALT.MAREA[1] ? lerp(1, .2, eio(seg(t, ...ALT.MAREA))) : t < ALT.GOLPE ? lerp(.2, .17, seg(t, ALT.MAREA[1], ALT.GOLPE)) : lerp(.17, 0, sm(seg(t, ALT.GOLPE, ALT.ISLA + .6)));
/* el frente de la ola grande (z) y su altura */
function olaZ(t) { if (t < ALT.OLA[0]) return 9e9; if (t < 336) return lerp(7000, 3300, seg(t, ALT.OLA[0], 336)); if (t < ALT.GOLPE) return lerp(3300, HUECO.z - 20, eio(seg(t, 336, ALT.GOLPE))); if (t < ALT.GOLPE + .5) return HUECO.z - 20; return lerp(HUECO.z - 20, 4200, sm(seg(t, ALT.GOLPE + .5, ALT.ISLA + 1.4))); }
const olaH = t => t < ALT.GOLPE + .5 ? lerp(40, 120, seg(t, ALT.OLA[0], 337.4)) : lerp(120, 0, seg(t, ALT.GOLPE + .5, ALT.ISLA + 1));
/* Fermín en el hueco: tiembla como un flan cuando le da la ola */
function fermHueco(t) { const go = seg(t, ...ALT.FERMIN), x = lerp(560, HUECO.x, go), z = lerp(1890, HUECO.z - 6, go), b = t > ALT.GOLPE ? Math.exp(-(t - ALT.GOLPE) * 1.6) : 0, w = Math.sin((t - ALT.GOLPE) * 26) * .35 * b + Math.sin(t * 9) * .03;
  return { x, z, sx: lerp(1, 1.7, sm(seg(t, ALT.FERMIN[1] - .6, ALT.FERMIN[1]))) * (1 + w), sy: lerp(1, .72, sm(seg(t, ALT.FERMIN[1] - .6, ALT.FERMIN[1]))) * (1 - w * .8), walk: go > 0 && go < .85 }; }
/* la cadena: cada vecino en su sitio (orden alfabético) */
function cadena(put_, t, k = 1, extra = {}) { CADENA.forEach((id0, i) => { const id = FANT[id0] ? id0 + 'Sol' : id0, [x, z] = cadPos(i), pass = Math.floor(t * 2 + i) % 2; vecino(put_, t, id, { happy: true, ...(extra[id0] || {}), legL: pass }, x, z, { flip: i % 2 === 1 }); }); }
function sceneMareaAlta(t) {
  const CZ = 700, wide = cEnc(-100, 1900, .66, -40, 140, CZ, -330), sev = cEnc(SEV_A.x, SEV_A.z, 3.0, -50, 40, SEV_A.z - 420, -130), beige = cEnc(BEIGE_A.x, BEIGE_A.z, 3.0, -80, 40, BEIGE_A.z - 440, -140), chain = cEnc(-640, 1500, 1.25, -50, 90, 900, -190),
    gap = cEnc(HUECO.x, HUECO.z, 2.4, -30, 60, 1640, -260), gapC = cEnc(HUECO.x, HUECO.z, 3.6, -25, 40, 1760, -200), sea = cEnc(0, 2600, .9, -60, 80, 1200, -320), islaC = cEnc(0, 1960, .78, -30, 120, CZ, -460), baron = cEnc(HUECO.x - 60, HUECO.z, 2.6, -50, 50, 1660, -220);
  SOL.on = 0; const panic = win(t, 296, ALT.ORDEN), frozen = win(t, ALT.ORDEN, 305.4);
  camSet(t < 296 ? push(sev, 1 + seg(t, ALT.A, 296) * .1) : t < ALT.ORDEN ? shake(wide, t, .25) : t < 307.6 ? push(beige, 1.12) : t < 312.0 ? beige : t < ALT.CAJONES[0] ? chain : t < ALT.CAJONES[1] + .6 ? push(beige, 1.04) : t < ALT.HUECO ? chain
    : t < 330.0 ? gap : t < 332.2 ? sea : t < 336.0 ? gap : t < ALT.GOLPE + 2.4 ? shake(gapC, t, t > ALT.GOLPE - .6 && t < ALT.GOLPE + 1 ? .6 : .1) : t < ALT.BARON[0] ? camKeys(t, [[ALT.GOLPE + 2.4, islaC], [ALT.BARON[0], push(islaC, 1.04)]]) : baron);
  fill('#ffd8b0');
  const tide = mareaAlta(t), dq = sm(seg(t, ALT.DIQUE[0], ALT.DIQUE[1] - .4)) * .985, wet = seg(t, ALT.GOLPE, ALT.GOLPE + 1), zf = olaZ(t), F = fermHueco(t);
  drawPlaya(t, { ren: 1, sunset: lerp(.34, .55, seg(t, ALT.A, ALT.END)), umbrellas: true, tide,
    items: put_ => {
      isla(put_, t > ALT.DIQUE[0] ? 1 : 0);
      castillos(put_, t, 1, { oficina: { towers: 1, crooked: 1 } });
      dique(put_, t, dq, { bags: t > ALT.CAJONES[0] ? .6 : 0, wet });
      olaGrande(put_, t, zf, olaH(t), { dique: true });
      /* la toalla que se lleva la primera ola */
      if (win(t, ...ALT.TOALLA)) { const u = seg(t, ...ALT.TOALLA), z = lerp(1800, 2600, u), x = lerp(-900, -400, u); put_(z, () => toallaVuela(t, x, 6 + Math.sin(t * 3) * 4, z, [90, 170, 230], [255, 255, 255], .2)); }
      /* el pánico, ¡ORDEN! y la cadena de cubos */
      if (t > 296 && t < 312) { const who = ['pipa', 'tito', 'bruno', 'teo', 'valeria', 'prospero', 'clemencia', 'lina', 'evaristoSol', 'rosauraSol', 'pitucaSol'];
        who.forEach((id, i) => { const ph = hsh(i, 7) * TAU, sp = panic ? (t - 296) * 1.6 : frozen ? (ALT.ORDEN - 296) * 1.6 : 0, x = -800 + i * 150 + Math.sin(sp + ph) * 220, z = 1850 + Math.cos(sp * .8 + ph) * 120;
          vecino(put_, t, id, { wide: t > 296, mouthO: panic && i % 3 === 0, ...(panic ? andar(t + i * .1, .16) : {}) }, x, z, { flip: Math.cos(sp + ph) < 0 }); }); }
      else { cadena(put_, t); cadenaCubos(put_, t, ALT.DIQUE[0]); }
      vecino(put_, t, 'severino', { wide: t < 300, mouthO: win(t, 294.6, 296.2) }, SEV_A.x, SEV_A.z, { after: () => { if (t < 296) { const p = PJ(SEV_A.x, -ALTO.severino * 1.05, SEV_A.z - 2), s = PS(SEV_A.z), j = Math.sin(t * 60) * 2 * s; ctx.strokeStyle = 'rgb(250,220,90)'; ctx.lineWidth = Math.max(1, 2 * s); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(p[0] + j, p[1], (10 + k * 7) * s, -2.4, -.7); ctx.stroke(); } } } });
      /* Beige: el jefe de planta; abre los cajones (la arena del día cae a chorro) */
      vecino(put_, t, 'beige', { party: true, angry: win(t, ALT.ORDEN, 305.4), wide: win(t, 296, ALT.ORDEN), point: win(t, 305.6, 317.6) || win(t, 323, 330), happy: win(t, 320.6, 323) || t > ALT.ISLA + 1 }, BEIGE_A.x, BEIGE_A.z, { flip: t > 312,
        after: () => { if (win(t, ...ALT.CAJONES)) { const k = Math.min(1, (t - ALT.CAJONES[0]) * 2, (ALT.CAJONES[1] - t) * 2), p = PJ(BEIGE_A.x - 30, -40, BEIGE_A.z - 6), q = PJ(BEIGE_A.x - 70, 0, BEIGE_A.z - 6), s = PS(BEIGE_A.z); ctx.fillStyle = cssc(ARC.T, .9 * k); ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1]); ctx.quadraticCurveTo(q[0], p[1], q[0] - 14 * s, q[1]); ctx.lineTo(q[0] + 14 * s, q[1]); ctx.quadraticCurveTo(q[0] + 4 * s, p[1] + 6 * s, p[0] + 8 * s, p[1]); ctx.fill();
          monticulo(BEIGE_A.x - 70, BEIGE_A.z - 4, 40, 30 * seg(t, ALT.CAJONES[0], ALT.CAJONES[1]), ARC.T); } } });
      /* Lina avisa de la ola; Fermín se mete en el hueco y aguanta */
      if (t > 326) vecino(put_, t, 'lina', { wide: t > 330, mouthO: win(t, 330.4, 332) }, 260, 1760, { flip: true });
      if (t > ALT.HUECO - 2 && t < ALT.BARON[1] + 4) put_(F.z, () => { const f = { worry: t < ALT.FERMIN[1], wide: win(t, 336, ALT.GOLPE + .8), mouthO: win(t, ALT.GOLPE - .4, ALT.GOLPE + .6), happy: t > ALT.ISLA + 1.4, wet: t > ALT.GOLPE && t < 354, blink: blinkAt(t, 41), ...(F.walk ? andar(t, .18) : {}) };
        pxShadow('ferminCrema', F.x, F.z, 0); flanSquish('ferminCrema', f, F.x, 0, F.z, F.sx, F.sy, {}); posMark('ferminCrema', F.x, 0, F.z, 50); });
      else if (t > ALT.HUECO - 2) {}
      /* el Barón Secamanos llega por el agua y seca a Fermín */
      if (t > ALT.BARON[0]) { const bu = sm(seg(t, ALT.BARON[0], 349.6)), bx = lerp(-1400, HUECO.x - 120, bu), bz = HUECO.z - 30; put_(bz, () => baronDraw(t, bx, 70, bz, { happy: true, blow: t > 349.8, blink: blinkAt(t, 31) }, { flip: false })); }
    },
    fx: () => {
      rocion(t, t - ALT.GOLPE, {});
      if (win(t, 350, ALT.BARON[1])) { const A = toPx(PJ(HUECO.x - 80, -70, HUECO.z - 30)), B = toPx(PJ(HUECO.x + 40, -30, HUECO.z - 6)); blastPx(t, A, B, Math.min(1, (t - 350) * 2, (ALT.BARON[1] - t) * 2), .5); }
    } });
  postFx(t, { tone: [255, 236, 214], vig: .45 });
  bigWord('¡RIIIING!', t, ALT.ALARMA, ALT.ALARMA + 1.4, '#ffe08a', { y: .2, size: 64 });
  bigWord('¡ORDEN!', t, ALT.ORDEN, ALT.ORDEN + 1.8, '#ffffff', { y: .76, size: 40 });
  bigWord('¡BOING!', t, ALT.GOLPE + .05, ALT.GOLPE + 1.8, '#ffd24a', { y: .3, size: 44 });
  fadeTo('#000', 1 - seg(t, ALT.A, ALT.A + .4)); if (t > ALT.END - 1) fadeTo('#ffb070', seg(t, ALT.END - 1, ALT.END) * .9);
}
/* ---------- EL ATARDECER ---------- */
const BEIGE_T = { x: -150, z: 1800 };
function sceneAtardecer(t) {
  const CZ = 700, islaC = cEnc(0, 1960, .78, -30, 110, CZ, -520), sev = cEnc(-420, 1720, 2.6, -50, 40, 1300, -140), bur = cEnc(BEIGE_T.x + 20, BEIGE_T.z, 3.0, -20, 30, BEIGE_T.z - 420, -170), lola = cEnc(320, 1740, 1.7, -50, 70, 1300, -150), duck = cEnc(1400, 2900, 3.0, -20, 10, 1500, -5);
  SOL.on = 0;
  camSet(t < 364.0 ? sev : t < 368.6 ? push(islaC, 1 + seg(t, 364, 368.6) * .06) : t < 382.0 ? push(bur, 1 + seg(t, 369, 382) * .08) : t < ATA.PATO[0] ? lola : camKeys(t, [[ATA.PATO[0], duck], [ATA.END, push(duck, 1.1)]]));
  fill('#ffb088');
  const bur_ = sm(seg(t, ...ATA.ENTIERRO)), sway = Math.sin(t * 1.6);
  drawPlaya(t, { ren: 1, sunset: lerp(.75, 1, seg(t, ATA.A, ATA.A + 8)), umbrellas: true, tide: 0,
    items: put_ => {
      isla(put_, 1); castillos(put_, t, 1, { oficina: { towers: 1, crooked: 1 } }); dique(put_, t, .985, { bags: .6, wet: 1 });
      vecino(put_, t, 'severino', { happy: t > ATA.GANA, card: win(t, 361, 368) }, -420, 1720, {});
      /* Beige tumbado; los niños lo entierran hasta los cajones */
      vecino(put_, t, 'beige', { party: true, happy: t > 371, laugh: win(t, 380.4, 382.6), blink: blinkAt(t, 9) }, BEIGE_T.x, BEIGE_T.z, { rot: t > 368.6 ? -PI / 2 : 0, flip: true, shadow: false });
      if (bur_ > 0) put_(BEIGE_T.z - 8, () => { monticulo(BEIGE_T.x + 26, BEIGE_T.z - 8, 74 * (.6 + .4 * bur_), 44 * bur_, ARC.T); for (let k = 0; k < 3; k++) concha(BEIGE_T.x - 10 + k * 26, 30 * bur_ + 2, BEIGE_T.z - 30, k % 2 ? [250, 240, 230] : [236, 90, 110]); });
      for (const [id, dx, dz, fl] of [['pipa', 170, -40, 1], ['tito', -160, -60, 0], ['bruno', 230, 30, 1]]) { const dig = win(t, ...ATA.ENTIERRO) ? Math.floor(t * 5 + dx) % 2 : 0; vecino(put_, t, id, { happy: true, legL: dig }, BEIGE_T.x + dx, BEIGE_T.z + dz, { flip: !!fl, after: () => { if (dig || win(t, ...ATA.ENTIERRO)) pala(BEIGE_T.x + dx + (fl ? -20 : 20), 20 + dig * 8, BEIGE_T.z + dz - 4, 'rgb(250,200,60)', (fl ? -1 : 1) * (.4 + dig * .4)); } }); }
      /* la lenta: parejas que se mecen; Lola canta */
      vecino(put_, t, 'lola', { happy: true, shades: true, sing: t > ATA.LENTA }, 320, 1740, { flip: true });
      for (const [id, x, z, fl] of [['teo', 470, 1800, 0], ['valeria', 540, 1806, 1], ['prospero', -560, 1830, 0], ['clemencia', -490, 1836, 1], ['evaristoSol', 640, 2010, 0], ['rosauraSol', 710, 2016, 1], ['pitucaSol', 120, 2060, 0], ['lina', -640, 2000, 0]]) vecino(put_, t, id, { happy: true, legL: t > ATA.LENTA && sway > 0 ? 1 : 0 }, x + (t > ATA.LENTA ? sway * 6 : 0), z, { flip: !!fl });
      vecino(put_, t, 'ferminCrema', { happy: true, blink: blinkAt(t, 41) }, 700, 1760, { flip: true });
      /* Ramiro, flotando contra el sol */
      if (t > 386) { const rx = lerp(1320, 1480, seg(t, 386, ATA.END)), rz = 2900; put_(rz, () => { pxDraw('ramiro', { shades: true, feet: false, quack: epHabla('ramiro', t), blink: blinkAt(t, 1) }, rx, -12 + Math.sin(t * 2) * 2, rz, { crop: 15 }); posMark('ramiro', rx, 0, rz, 30); }); }
    } });
  postFx(t, { tone: [255, 220, 200], vig: .5 });
  fadeTo('#ffb070', (1 - seg(t, ATA.A, ATA.A + 1)) * .9); if (t > ATA.END - 1) fadeTo('#000', seg(t, ATA.END - 1, ATA.END));
}
/* ---------- EL CARTEL: la postal, el calendario (0 → 1) y FIN ---------- */
function sceneCartel(t) {
  const k = insK();
  if (t < CAR.CAL[0]) { insPostalPlaya(t, clamp((t - CAR.A) / .6) * (1 - seg(t, CAR.CAL[0] - .4, CAR.CAL[0]))); fadeTo('#000', 1 - seg(t, CAR.A, CAR.A + .6)); return; }
  if (t < CAR.CAL[1]) { fill('rgb(250,214,160)'); insCalendario(t, clamp((t - CAR.CAL[0]) / .4) * (1 - seg(t, CAR.CAL[1] - .4, CAR.CAL[1])), { tacha: seg(t, 409.4, 412.4) }); return; }
  fill('rgb(250,190,150)'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); titleText('FIN', W / 2, H * .46, 200 * k, '#7a3a30', { a: clamp((t - CAR.CAL[1]) / .6), font: '"Pacifico", cursive' }); titleText('Almagre Studios', W / 2, H * .68, 44 * k, '#7a3a30', { a: clamp((t - CAR.CAL[1] - .6) / .6), font: '"Caveat", cursive', weight: 700 }); ctx.restore(); T0();
}

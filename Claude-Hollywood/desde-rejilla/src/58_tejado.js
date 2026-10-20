/* =====================================================================
   DESDE REJILLA CON AMOR · EL TEJADO (el Gran Escáner, los folios-bala, el espejo y el atasco) Y LOS FOLIOS DE COLORES
   ===================================================================== */
const TS = { A: 334.0, POWER: [335.0, 339.4], HAZ: 339.6, PROG: [340.0, 406.0], DOOR: [343.4, 345.0], SHOTS: [391.0, 392.6, 394.2, 395.8], THROW: [399.8, 400.8], HANG: [400.8, 403.2], FALL: [403.2, 403.9], JAM: 407.6, PFF: 408.2, COLOR: 417.6, END: 434.0 };
const FO = { A: 434.0, STOP: 435.6, COPIA: [442.6, 444.4], END: 450.0 };
const DUX_T = [40, 760], LINA_TJ = [-420, 600], RAM_T = [-500, 560];
/* los folios-bala: de Madame Dúplex hacia Ramiro (u 0…1) */
function folioBala(t, t0, A, B) { const u = (t - t0) / .7; if (u < 0 || u > 1) return; const x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u) + Math.sin(u * PI) * 20, z = lerp(A[2], B[2], u), p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u * 9); ctx.fillStyle = 'rgb(250,250,246)'; ctx.fillRect(-9 * s, -6 * s, 18 * s, 12 * s); ctx.fillStyle = 'rgba(120,120,126,.5)'; ctx.fillRect(-6 * s, -2 * s, 12 * s, 1 * s); ctx.restore(); }
function ramiroTejado(t) {
  const base = { ...SPY, shades: true }, du = seg(t, ...TS.DOOR);
  if (t < TS.DOOR[0]) return null;
  if (t < TS.THROW[0]) { let x = lerp(-900, RAM_T[0], du), y = 0; for (const s of TS.SHOTS) y += hop(seg(t, s + .35, s + .85), 46); return { x, y, z: RAM_T[1], f: { ...base, ...(du < 1 ? { step: Math.floor(t * 8) % 2 } : {}), chop: win(t, TS.SHOTS[3] + .3, TS.SHOTS[3] + .8), quack: win(t, 344.6, 345.2) } }; }
  if (t < TS.HANG[0]) { const u = seg(t, ...TS.THROW); return { x: lerp(LINA_TJ[0], 200, u), y: lerp(60, 300, Math.sin(u * PI / 2)), z: lerp(LINA_TJ[1], 760, u), f: { ...base, wide: true }, mirror: true }; }
  if (t < TS.HANG[1]) return { x: 200 + Math.sin(t * 3) * 3, y: 300 + Math.sin(t * 5) * 4, z: 760, f: { ...base, chop: true }, mirror: true, hang: true };
  if (t < TS.FALL[1]) { const u = seg(t, ...TS.FALL); return { x: lerp(200, LINA_TJ[0] + 30, u), y: lerp(300, 66, u * u), z: lerp(760, LINA_TJ[1] - 4, u), f: { ...base, wide: true } }; }
  return { x: LINA_TJ[0] + 50, y: 0, z: LINA_TJ[1] - 10, f: { ...base, quack: win(t, 415.6, 416.2), blink: blinkAt(t, 1) } };
}
function sceneTejado(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, jam = t > TS.JAM, back = win(t, 388.4, 397.0), prog = jam ? .99 : .12 * clamp((t - TS.PROG[0]) / 2) + .87 * seg(t, ...TS.PROG), D = win(t, DUE.A, DUE.END) ? dueloTJ(t) : null, R = D ? D.R : ramiroTejado(t), du = seg(t, ...TS.DOOR), dw = lerp(.55, 1, seg(t, TS.A, TS.END));
  const wide = cEnc(-100, 800, .95, -170, 40, -500, -170), roof = cEnc(-200, 680, 1.8, -90, 40, -100, -110), dux = cEnc(DUX_T[0], DUX_T[1], 4.2, -60, 40, 380, -70), duo = cEnc(-460, 580, 4.0, -45, 40, 250, -60), hang = cEnc(150, 760, 2.2, -220, 40, 120, -200), hangC = cEnc(210, 760, 5.0, -330, 40, 420, -320), sky = { x: 0, y: -300, z: -400, zoom: .55, ty: 200 };
  SOL.on = 0; camSet(D ? camDuelo(t) : t < 342.0 ? camKeys(t, [[TS.A, wide], [342.0, push(wide, 1.05)]]) : t < 346.2 ? roof : t < 391.0 ? dux : t < 397.0 ? roof : t < 398.8 ? duo : t < TS.HANG[0] + 1.3 && t > TS.HANG[0] ? hangC : t < TS.FALL[1] ? hang : t < 407.4 ? dux : t < 411.0 ? camKeys(t, [[407.4, roof], [411.0, push(roof, .95)]]) : t < 417.4 ? duo : camKeys(t, [[417.4, roof], [TS.END, sky]]));
  /* las caras de la Madame y de Lina (en el duelo, Lina va por su cuenta) */
  const dTalk = talk(336.0, 338.4) || talk(346.4, 349.0) || talk(349.4, 351.0) || talk(371.8, 373.4) || talk(374.8, 375.8) || talk(386.4, 388.6) || talk(401.4, 403.6) || talk(404.0, 407.4) || talk(411.0, 413.0);
  const fD = { happy: (t < 346.0 || win(t, 352.2, 359.8)) && !jam, angry: back || win(t, 397, 401) || win(t, 366.6, 377.0) || win(t, 386.0, 388.4), back, wide: win(t, 345.0, 346.4) || win(t, 365.4, 366.6), laugh: win(t, TS.HANG[0] + .4, 404.0) && !back, jam,
    print: win(t, 390.4, 396.6) || win(t, DUE.PRINT[0] - .2, DUE.PRINT[1]) || win(t, DUE.PRINT3[0] - .2, DUE.PRINT3[1] + .2), talk: dTalk, blink: blinkAt(t, 8) };
  const fL = D ? { ...D.L.f, talk: talk(360.0, 361.6) || talk(370.2, 371.2) || talk(377.0, 378.4) || talk(383.4, 384.8), blink: blinkAt(t, 47) } : null;
  /* la copia de ataque y las tres de después (folios mojados en el suelo hasta el final del tejado) */
  const copias = [];
  if (t > DUE.PRINT[0] && t < TS.END) { const C = D ? D.C : { x: DUE_C[0], y: 0, z: CHARCOS_TJ[1][1], born: 1, melt: 1, f: {} }; copias.push(C); }
  if (t > DUE.PRINT3[0] && t < TS.END) for (let i = 0; i < 3; i++) { const q = copia3(t, i); if (q.born <= 0) continue; copias.push({ x: q.x, y: 0, z: q.z, born: q.born, melt: q.melt, f: { spy: true, feet: true, shades: true, angry: true, wide: q.melt > 0, ...(q.walk ? { step: Math.floor(t * 8 + i) % 2 } : {}) } }); }
  const refl = [{ c: elencoCanvas('duplex', fD), cell: pxCell('duplex', DUX_T[1]), x: DUX_T[0], z: DUX_T[1], flip: true }];
  if (R) refl.push({ c: elencoCanvas('ramiro', R.f), cell: pxCell('ramiro', R.z), x: R.x, y: R.y, z: R.z, flip: R.flip });
  { const lx = D ? D.L.x : lerp(-960, LINA_TJ[0], du), lz = D ? D.L.z : LINA_TJ[1]; if (t > TS.DOOR[0]) refl.push({ c: elencoCanvas('lina', fL || {}), cell: pxCell('lina', lz), x: lx, z: lz, flip: D ? D.L.flip : false }); }
  for (const c of copias) if (c.melt < 1) refl.push({ c: copiaCanvas(c.f, Math.max(c.melt, 1 - c.born)), cell: pxCell('ramiro', c.z), x: c.x, y: c.y, z: c.z, flip: true, sq: c.melt > 0 ? 1 - c.melt * .62 : c.born, a: c.born });
  const mirrorPos = R && R.mirror && t > TS.HANG[0] ? [R.x + 16, R.y + 30, R.z - 1] : null;
  drawTejado(t, { dawn: lerp(.55, 1, seg(t, TS.A, TS.END)), esc: { power: seg(t, ...TS.POWER), jam, dim: win(t, TS.THROW[0], TS.JAM), recoil: jam ? Math.exp(-(t - TS.JAM) * 1.5) : win(t, TS.HANG[0], TS.JAM) ? .5 : 0 }, haz: jam ? 0 : seg(t, TS.HAZ, TS.HAZ + .6), mirror: mirrorPos, prog, jam,
    items: put_ => {
      /* los charcos de la lluvia de anoche, con lo que reflejan; el depósito del agua */
      put_(1295, () => CHARCOS_TJ.forEach((P, i) => charcoTJ(t, P, dw, refl, i === 0 ? [DUE.HOP[1], DUE.SLAP] : i === 1 ? [DUE.HOP[1]] : [])));
      put_(TANQUE_TJ.z, () => depositoTJ(t, seg(t, ...DUE.WHEEL)));
      for (const c of copias) { if (c.born < 1) copiaActor(put_, c.f, c.x, c.y, c.z, { flip: true, fade: 1 - c.born, sq: .15 + .85 * c.born, a: .4 + .6 * c.born, shadow: c.born > .5 });
        else copiaMoja(put_, t, c.f, c.x, c.y, c.z, c.melt, { flip: true, shadow: c.y < 10 }); }
      if (D && D.J.k > .02) put_(D.J.T[2] - 1, () => chorroTJ(t, D.J.T, D.J.k));
      /* la caseta de la escalera, de donde salen Ramiro y Lina */
      put_(720, () => { box3({ x0: -1000, x1: -820, y0: -230, y1: 0, z0: 640, z1: 760 }, { front: [130, 132, 140], top: [100, 102, 110], right: [110, 112, 120] }); const a = PJ(-940, -190, 639), b = PJ(-880, 0, 639); ctx.fillStyle = du > 0 && du < 1 ? 'rgb(255,226,170)' : 'rgb(70,72,80)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); });
      actor(put_, 'duplex', fD, DUX_T[0] + (jam ? Math.sin(t * 40) * Math.exp(-(t - TS.JAM)) * 4 : 0), 0, DUX_T[1], { flip: true });
      if (D) actor(put_, 'lina', fL, D.L.x, D.L.y, D.L.z, { flip: D.L.flip }); else if (t > TS.DOOR[0]) actor(put_, 'lina', { ...(du < 1 ? walk(t, .25) : {}), wide: win(t, 345.0, 350.0) || win(t, TS.THROW[0], TS.FALL[1]), happy: t > 413.0, talk: talk(397.0, 398.6) || talk(399.2, 400.0) || talk(413.6, 415.4) || talk(421.0, 423.2), arms: win(t, TS.THROW[0] - .2, TS.THROW[0] + .4) ? 'up' : undefined, blink: blinkAt(t, 47) }, lerp(-960, LINA_TJ[0], du), 0, LINA_TJ[1], { flip: false });
      if (R) actor(put_, 'ramiro', R.f, R.x, R.y, R.z, { shadow: R.y < 10, flip: R.flip, after: () => { if (R.mirror || win(t, 398.6, TS.THROW[0])) espejo(t, R.x + 16, R.y + 30, R.z - 1, 1.4, 0); } });
      for (const s of TS.SHOTS) put_(600, () => folioBala(t, s, [DUX_T[0] - 40, 60, DUX_T[1]], [RAM_T[0], 30, RAM_T[1]]));
    },
    fx: () => {
      /* los golpes del duelo (chispas de tóner) y las salpicaduras */
      DUE.HITS.forEach((h, i) => { const age = t - h; if (age < 0 || age > .9) return; const [fx, fy] = pxFoot(-630, i === 2 ? 76 : 26, 770); pxBurst(fx, fy, pxCell('ramiro', 770), age, 18, 70 + i, [[255, 240, 180], [255, 255, 255], [120, 120, 130]], 18, 22, .9); });
      for (const P of CHARCOS_TJ.slice(0, 2)) salpicaTJ(t, DUE.HOP[1], P[0], P[1], 1.2); salpicaTJ(t, DUE.SLAP, CHARCOS_TJ[0][0] + 60, CHARCOS_TJ[0][1] + 10, 1);
      /* el reflejo: del espejo de vuelta a la Madame */
      if (mirrorPos && t < TS.JAM) { const m = PJ(mirrorPos[0], -mirrorPos[1], mirrorPos[2]), d = PJ(DUX_T[0], -60, DUX_T[1]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(170,250,255,.7)'; ctx.lineWidth = 10 * PS(760); ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); ctx.restore(); LGT(d[0], d[1], 160 * PS(760), '170,250,255', .6); }
    } });
  if (t > TS.PFF) folios(t, TS.PFF, { n: 50, burst: burstAt(DUX_T[0], 60, DUX_T[1]), dur: 3, spread: .4 });
  if (t > TS.COLOR) folios(t, TS.COLOR, { n: 90, burst: burstAt(200, 330, 830), dur: 14, spread: 8, col: true });
  postFx(t, { tone: [255, 236, 224], vig: .45 });
  if (win(t, TS.JAM, TS.JAM + 2.4)) { const k = insK(), a = clamp((t - TS.JAM) / .1) * clamp((TS.JAM + 2.4 - t) / .3); insText('ATASCO DE PAPEL · BANDEJA 2', W / 2, H * .2, 54 * k, '"Bebas Neue", sans-serif', 'rgb(255,90,80)', { a, glow: 'rgba(0,0,0,.8)' }); }
  DUE.HITS.forEach((h, i) => bigWord(i === 2 ? '¡ZAS!' : '¡PAF!', t, h, h + .7, i === 2 ? '#ffd35a' : '#f3ead6', { y: .84, size: 44, dx: i === 1 ? .12 : -.08 }));
  bigWord('¡CHOF!', t, DUE.HOP[1], DUE.HOP[1] + .9, '#9fd4ff', { y: .2, size: 44 }); bigWord('¡PLAF!', t, DUE.SLAP, DUE.SLAP + .8, '#9fd4ff', { y: .2, size: 44, dx: -.1 });
  if (win(t, TS.PFF, TS.PFF + .9)) bigWord('¡PFFFT!', t, TS.PFF, TS.PFF + .9, '#f3ead6', { y: .55, size: 46 });
  fadeTo('#000', 1 - seg(t, TS.A, TS.A + .6)); if (t > TS.END - 1) fadeTo('#000', seg(t, TS.END - 1, TS.END));
}
/* ---------- los folios de colores sobre Rejilla; la copia se queda en blanco ---------- */
function sceneFolios(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  if (t < FO.COPIA[0] - .4) {
    SOL.on = 0; camSet(ctEnc(300, 680, 2.0, -80, 40, 0, 150));
    drawRJ(t, { night: .25, power: 1, cars: false, walkers: false, bill2: 'si',
      items: put_ => { for (let i = 0; i < 6; i++) { const x = -120 + i * 120, z = 660 + (i % 2) * 40, look = t > FO.STOP; actor(put_, 'becario', { ...(look ? {} : walk(t, .4)), wide: look && t < 437.0 + i * .3, happy: t > 437.0 + i * .3, talk: (i === 2 && talk(437.4, 439.0)) || (i === 4 && talk(439.6, 441.0)) }, x + (look ? 0 : (t - FO.A) * 110), look ? hop(seg(t, 438 + i * .2, 438.4 + i * .2), 12) : 0, z, { noMark: i !== 2 && i !== 4 }); } } });
    folios(t, FO.A - 4, { n: 80, col: true, dur: 16, spread: 6 });
    postFx(t, { tone: [255, 236, 224], vig: .4 });
  } else {
    const f = seg(t, ...FO.COPIA); SOL.on = 0; camSet(ctEnc(60, 640, 3.6, -60, 40, 0, 250));
    drawCuartel(t, { screen: () => 'logo', lab: { noJar: true },
      items: put_ => { actor(put_, 'tetera', { angry: f < 1, wide: f >= 1, talk: talk(445.0, 446.8), blink: blinkAt(t, 4) }, 200, 0, 650, { flip: true, after: () => goma(230, 76, 649, 2.2) });
        actor(put_, 'rosa', { wide: true, talk: talk(447.0, 449.4), blink: blinkAt(t, 7) }, -260, 0, 720, { flip: false });
        if (f < 1) { copiaActor(put_, { shades: true, wide: true }, 0, 0, 620, { fade: f, a: 1 - f * .3 }); } else put_(620, () => folioSuelo(0, 620));
        if (f > 0 && f < 1) put_(619, () => { const p = PJ(0, -24, 619), s = PS(619); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * 3, r = (20 + f * 30) * s; ctx.fillStyle = `rgba(255,255,255,${.6 * (1 - f)})`; ctx.fillRect(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, 3 * s, 3 * s); } }); } });
    postFx(t, { tone: [220, 255, 246], vig: .5 });
  }
  fadeTo('#000', 1 - seg(t, FO.A, FO.A + .5));
}

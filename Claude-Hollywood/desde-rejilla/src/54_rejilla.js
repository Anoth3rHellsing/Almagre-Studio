/* =====================================================================
   DESDE REJILLA CON AMOR · EL VIAJE, LA PARADA BAJO LA LLUVIA, EL VESTÍBULO Y EL ASCENSOR
   ===================================================================== */
const BV = { A: 140.0, END: 156.0 };
const PD = { A: 156.0, BUS: [156.0, 158.4], OUT: [159.2, 161.2], GO: [162.0, 165.0], WALK: [187.0, 194.4], END: 196.0 };
const VB = { A: 196.0, IN: [196.4, 199.4], ARCO: [203.8, 206.6], SCAN: [204.2, 206.0], LIFT: [208.0, 211.4], OPEN: [210.6, 211.2], CLOSE: [213.0, 213.8], SLOT: [215.8, 216.6], OUT: [216.6, 218.2], AWAY: [220.6, 226.0], END: 226.0 };
const AS = { A: 226.0, END: 236.0 };
function sceneBus(t) {
  busVentanaDR(t, { blink: blinkAt(t, 1) });
  postFx(t, { tone: [200, 210, 255], vig: .5 });
  fadeTo('#000', 1 - seg(t, BV.A, BV.A + .6)); if (t > BV.END - .6) fadeTo('#000', seg(t, BV.END - .6, BV.END));
}
/* ---------- la parada: Lina con el paraguas rosa; la contraseña ---------- */
function sceneParada(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, bu = seg(t, ...PD.BUS), gu = seg(t, ...PD.GO), bx = gu > 0 ? lerp(1100, 3600, gu * gu) : lerp(-1600, 1100, 1 - Math.pow(1 - bu, 2)), ou = seg(t, ...PD.OUT), wu = seg(t, ...PD.WALK);
  const rx = wu > 0 ? lerp(1240, -300, wu) : lerp(1020, 1240, ou), rz = wu > 0 ? lerp(640, 700, wu) : lerp(780, 640, ou), lx = wu > 0 ? lerp(1360, -180, wu) : 1360, lz = wu > 0 ? lerp(610, 690, wu) : 610;
  const wide = { x: 900, y: -40, z: -200, zoom: .5, ty: 380 }, two = ctEnc(1300, 630, 3.4, -55, 40, 0, 300), lina = ctEnc(1360, 610, 5.0, -45, 40, 0, 400), walkC = ctEnc(lerp(1300, -200, wu), 680, 2.2, -70, 40, 0, 200);
  SOL.on = 0; camSet(t < 163.4 ? camKeys(t, [[PD.A, wide], [163.4, push(wide, 1.05)]]) : t < 172.0 ? two : t < 182.6 ? camKeys(t, [[172.0, lina], [182.6, push(lina, 1.06)]]) : t < PD.WALK[0] ? two : walkC);
  drawRJ(t, { night: 1, power: 1, cars: false, walkers: false, bill2: 'si', wet: 1, refl: [reflDe('lina', { happy: t > 171.6, blink: blinkAt(t, 47) }, lx, 0, lz, wu > 0), ...(t > PD.OUT[0] ? [reflDe('becario', { blink: true }, rx, 0, rz, wu > 0)] : [])],
    items: put_ => {
      if (t < PD.GO[1]) put_(840, () => ssBus(t, bx, 840, { dir: 1, door: clamp(seg(t, 158.6, 159.0) - seg(t, 161.4, 161.8)), v: bu < 1 || gu > 0 ? 600 : 0, lights: 1, inside: .6, night: true }));
      if (t > PD.OUT[0]) ramiroCaja(put_, t, rx, 0, rz, { walk: (ou > 0 && ou < 1) || (wu > 0 && wu < 1), quack: win(t, 170.2, 170.8) || win(t, 185.6, 186.2), flip: wu > 0 });
      actor(put_, 'lina', { ...(wu > 0 && wu < 1 ? walk(t, .3) : {}), happy: t > 171.6, wide: win(t, 168.6, 171.6), sad: win(t, 178.0, 181.6), talk: talk(164.0, 165.6) || talk(168.6, 169.8) || talk(172.0, 173.8) || talk(174.4, 178.0) || talk(178.4, 181.4) || talk(181.8, 185.2), blink: blinkAt(t, 47) }, lx, 0, lz, { flip: wu > 0 || t < 171, after: () => paraguas(lx + (wu > 0 ? -8 : 8), 0, lz - 1) });
    } });
  rainScreen(t, .9);
  postFx(t, { tone: [206, 214, 255], vig: .55 });
  fadeTo('#000', 1 - seg(t, PD.A, PD.A + .6)); if (t > PD.END - .8) fadeTo('#000', seg(t, PD.END - .8, PD.END));
}
/* ---------- el vestíbulo: el arco escáner y la copia que sale por la ranura ---------- */
function sceneVestibulo(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, iu = seg(t, ...VB.IN), au = seg(t, ...VB.ARCO), lu = seg(t, ...VB.LIFT), open = clamp(seg(t, ...VB.OPEN) - seg(t, ...VB.CLOSE)), inLift = t > VB.CLOSE[0];
  const rx = lu > 0 ? lerp(0, 330, lu) : au > 0 ? lerp(-60, 0, au) : lerp(-700, -60, iu), rz = lu > 0 ? lerp(620, 860, lu) : au > 0 ? lerp(420, 620, au) : 420, lx = lu > 0 ? lerp(150, 380, lu) : lerp(-560, 120, iu), lz = lu > 0 ? lerp(470, 860, lu) : 470;
  const ou = seg(t, ...VB.OUT), awu = seg(t, ...VB.AWAY), cx = awu > 0 ? lerp(0, -900, awu) : 0, cz = awu > 0 ? lerp(560, 380, awu) : lerp(VE.SLOT.z - 10, 560, ou), cy = ou < 1 ? lerp(66, 0, ou) : 0;
  const wide = cEnc(-60, 540, 1.6, -110, 40, -200, -110), arco = cEnc(0, 520, 3.4, -70, 40, 150, -90), guard = cEnc(-440, 640, 4.2, -60, 40, 300, -80), slot = cEnc(0, VE.SLOT.z, 4.4, -50, 40, 330, -60);
  SOL.on = 0; camSet(t < 199.8 ? wide : t < 203.6 ? guard : t < 208.0 ? arco : t < 214.6 ? camKeys(t, [[208.0, wide], [214.6, push(wide, 1.04)]]) : t < 221.4 ? camKeys(t, [[214.6, slot], [221.4, push(slot, 1.08)]]) : t < 224.0 ? guard : wide);
  drawVestibuloDR(t, { lift: open, floor: inLift ? String(Math.min(50, Math.floor((t - VB.CLOSE[0]) * 8))) : '0', arco: { scan: seg(t, ...VB.SCAN), done: win(t, VB.SCAN[1], 214.0), slot: clamp(seg(t, ...VB.SLOT) - seg(t, 219.0, 219.6)) },
    items: put_ => {
      actor(put_, 'becario', { talk: talk(200.0, 201.8) || talk(207.0, 208.8) || talk(223.4, 225.4), blink: blinkAt(t, 3), wide: win(t, 202.4, 204.0) }, -440, 32, 660, { flip: false });
      if (!inLift) { ramiroCaja(put_, t, rx, 0, rz, { walk: (iu > 0 && iu < 1) || (au > 0 && au < 1) || (lu > 0 && lu < 1) });
        actor(put_, 'lina', { ...((iu > 0 && iu < 1) || (lu > 0 && lu < 1) ? walk(t, .3) : {}), talk: talk(202.4, 204.0), happy: t > 206.6, wide: win(t, 205.2, 206.6), blink: blinkAt(t, 47) }, lx, 0, lz, { flip: lu > 0 ? false : false }); }
      /* la copia: sale por la ranura, se mira y se va */
      if (t > VB.SLOT[1]) copiaActor(put_, { shades: t > 220.0, quack: win(t, 219.6, 220.2), ...(awu > 0 && awu < 1 ? { step: Math.floor(t * 6) % 2 } : {}) }, cx, cy, cz, { flip: awu > 0 });
    } });
  postFx(t, { tone: [236, 240, 250], vig: .45 });
  fadeTo('#000', 1 - seg(t, VB.A, VB.A + .5));
}
function sceneAscensor(t) {
  ascensorDR(t, AS.A, AS.END, { happy: t > 232.0, wide: win(t, 230.6, 232.0), quack: win(t, 230.6, 231.2) });
  postFx(t, { tone: [236, 240, 250], vig: .4 });
  fadeTo('#000', 1 - seg(t, AS.A, AS.A + .3)); if (t > AS.END - .4) fadeTo('#000', seg(t, AS.END - .4, AS.END));
}

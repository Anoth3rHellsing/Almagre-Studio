/* =====================================================================
   DESDE REJILLA CON AMOR · LA COPISTERÍA (la trampa, el monólogo, Lina, el cuac-fu entre folios) Y EL CUARTEL CON RAMIRO COPIA
   ===================================================================== */
const CS = { A: 236.0, IN: [236.2, 238.0], GRAB: [245.0, 246.0], TURN: 261.6, OUT: [267.0, 270.6], FREE: [271.0, 272.4], CUT: [273.0, 275.0], POP: 275.2, BEC: [284.4, 286.0], LEAP: [286.4, 287.2], HIT1: 287.4, HIT2: 289.6, BEC3: [290.6, 291.8], HIT3: 292.4, RUN: [298.0, 302.0], END: 304.0 };
const CC = { A: 304.0, TUBE: [304.6, 307.0], WALK: [307.0, 309.0], CHASE: [325.0, 333.4], END: 334.0 };
const BECS = [[-300, 760], [-160, 740], [160, 740], [300, 760]];
/* un golpe de cuac-fu: el becario sale volando hacia atrás y gira (u 0…1) */
function vuelo(u, A, B) { return [lerp(A[0], B[0], u), hop(u, 120), lerp(A[1], B[1], u), u * 7]; }
function burstAt(x, y, z) { const p = toPx(PJ(x, -y, z)); return [p[0] / W, p[1] / H]; }
function sceneCopisteria(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, iu = seg(t, ...CS.IN), grabbed = t > CS.GRAB[1] && t < CS.POP, free = t > CS.POP, back = t > CS.TURN && t < CS.OUT[0] + .4, ou = seg(t, ...CS.OUT);
  const R0 = [-340, 430], rx = lerp(-760, R0[0], iu), lx0 = lerp(-700, -200, iu), fu = seg(t, ...CS.FREE), lx = t < CS.FREE[0] ? lx0 : lerp(-200, R0[0] + 90, fu), lz = t < CS.FREE[0] ? 450 : lerp(450, 440, fu);
  const lu = seg(t, ...CS.LEAP), RX = free ? (lu > 0 ? lerp(R0[0], 120, lu) : R0[0]) : rx, RY = hop(lu, 70), runu = seg(t, ...CS.RUN);
  const wide = cEnc(0, 640, 1.6, -100, 40, -100, -100), dux = cEnc(0, 800, 3.8, -60, 40, 350, -70), two = cEnc(-270, 440, 3.6, -50, 40, 140, -70), fight = cEnc(160, 560, 2.0, -70, 40, -40, -90), mono = cEnc(0, 800, 5.0, -50, 40, 450, -60);
  SOL.on = 0; camSet(t < 238.0 ? wide : t < 243.0 ? dux : t < 244.6 ? two : t < 248.0 ? wide : t < 254.4 ? camKeys(t, [[248.0, two], [254.4, push(two, 1.05)]]) : t < CS.OUT[0] ? camKeys(t, [[254.4, dux], [CS.TURN, mono], [CS.OUT[0], push(mono, 1.06)]]) : t < CS.BEC[0] ? two : t < 296.0 ? fight : camKeys(t, [[296.0, wide], [CS.END, push(wide, 1.05)]]));
  drawCopisteria(t, {
    items: put_ => {
      /* Madame Dúplex: en su sitio; luego rueda hacia la salida */
      if (ou < 1) actor(put_, 'duplex', { happy: !back && t < 244.6, laugh: win(t, 266.0, 268.0), angry: win(t, 244.4, 246.0) || back, back, print: Math.floor(t * 2) % 4 === 0, talk: talk(238.0, 240.6) || talk(240.8, 242.8) || talk(244.6, 245.6) || talk(249.6, 252.4) || talk(254.6, 258.4) || talk(258.8, 261.4) || talk(262.4, 265.8), blink: blinkAt(t, 8) }, lerp(0, 960, ou * ou), 0, 800, { flip: ou > 0 });
      /* los becarios: dos van a por la caja; luego se van con la Madame; luego vuelven */
      BECS.forEach(([x, z], i) => { const go = i === 1 || i === 2, gu = seg(t, ...CS.GRAB), out = seg(t, CS.OUT[0] + .4 + i * .15, CS.OUT[1] + i * .15), bk = i < 2 ? seg(t, ...CS.BEC) : 0;
        if (t > CS.OUT[1] + 1 && !(i < 2 && t > CS.BEC[0])) return;
        let bx = x, bz = z, fl = null;
        if (go && gu > 0 && t < CS.OUT[0]) { const tx = R0[0] + (i === 1 ? -70 : 70); bx = lerp(x, tx, sm(gu)); bz = lerp(z, R0[1] + 10, sm(gu)); }
        if (out > 0 && t < CS.BEC[0]) { bx = lerp(go ? R0[0] + (i === 1 ? -70 : 70) : x, 960, out); bz = lerp(go ? R0[1] + 10 : z, 700, out); }
        if (bk > 0) { bx = lerp(960, i === 0 ? 260 : 380, sm(bk)); bz = i === 0 ? 520 : 600; const hit = i === 0 ? seg(t, CS.HIT1, CS.HIT1 + 1.0) : seg(t, CS.HIT2, CS.HIT2 + 1.0); if (hit > 0) fl = vuelo(hit, [bx, bz], [i === 0 ? 620 : 700, 920]); }
        if (fl) actor(put_, 'becario', { wide: true }, fl[0], fl[1], fl[2], { rot: fl[3], noMark: true, shadow: false });
        else actor(put_, 'becario', { ...((gu > 0 && gu < 1 && go) || (out > 0 && out < 1) || (bk > 0 && bk < 1) ? walk(t, .25) : {}), angry: t > 244 && t < 247 || t > CS.BEC[0], talk: i === 0 && talk(285.6, 286.6), blink: blinkAt(t, i * 4) }, bx, 0, bz, { flip: bx > 0, noMark: i !== 0 }); });
      /* el tercero, que se lleva un paquete de folios de Lina */
      if (t > CS.BEC3[0]) { const bu = seg(t, ...CS.BEC3), hit = seg(t, CS.HIT3, CS.HIT3 + 1.0), bx = lerp(960, 120, sm(bu)); if (hit > 0) { const f = vuelo(hit, [bx, 470], [600, 940]); actor(put_, 'becario', { wide: true }, f[0], f[1], f[2], { rot: f[3], noMark: true, shadow: false }); } else actor(put_, 'becario', { ...(bu < 1 ? walk(t, .25) : {}), angry: true }, bx, 0, 470, { flip: true, noMark: true }); }
      /* Ramiro: en su caja; en la caja ARCHIVO; libre */
      if (!grabbed && !free) ramiroCaja(put_, t, rx, 0, R0[1], { walk: iu > 0 && iu < 1, quack: win(t, 243.0, 243.6) });
      else if (grabbed) put_(R0[1], () => cajaArchivo(t, R0[0], 0, R0[1], { shake: t > 262 ? .6 : 1 }));
      else { if (t < CS.BEC[0] + 2) put_(R0[1] + 2, () => { const s = PS(R0[1]); box3({ x0: R0[0] - 30, x1: R0[0] + 30, y0: -40, y1: 0, z0: R0[1] - 26, z1: R0[1] + 26 }, { front: [196, 150, 96], top: [120, 90, 60], left: [160, 118, 72], right: [160, 118, 72] }); });
        const rxF = runu > 0 ? lerp(120, 1000, runu) : RX; actor(put_, 'ramiro', { ...SPY, shades: t > 295.0, chop: win(t, CS.HIT1 - .2, CS.HIT1 + .5), kick: win(t, CS.HIT2 - .2, CS.HIT2 + .5), quack: win(t, 276.0, 276.6) || win(t, 289.4, 290.0) || win(t, 295.0, 295.6), wide: win(t, 277.8, 279.6), ...(runu > 0 && runu < 1 ? { step: Math.floor(t * 8) % 2 } : {}), blink: blinkAt(t, 1) }, rxF, RY + (t < CS.POP + .4 ? hop(seg(t, CS.POP, CS.POP + .4), 30) : 0), lu > 0 ? lerp(R0[1], 500, lu) : R0[1] - 6, { flip: false }); }
      /* Lina */
      actor(put_, 'lina', { ...((iu > 0 && iu < 1) || (fu > 0 && fu < 1) || (runu > 0 && runu < 1) ? walk(t, .25) : {}), wide: win(t, 245.0, 249.0) || win(t, 284.4, 286.4), sad: win(t, 249.0, 270.0), happy: t > 279.6, blush: win(t, 280.0, 284.4), talk: talk(248.2, 249.2) || talk(252.6, 254.0) || talk(271.6, 273.0) || talk(280.0, 282.0) || talk(282.4, 284.0) || talk(292.0, 293.6) || talk(297.4, 298.8), blink: blinkAt(t, 47) }, runu > 0 ? lerp(lx, 1000, runu) : t > CS.BEC3[0] ? lerp(lx, 60, seg(t, CS.BEC3[0], CS.HIT3)) : lx, 0, t > CS.BEC3[0] && runu === 0 ? lerp(lz, 480, seg(t, CS.BEC3[0], CS.HIT3)) : lz, { flip: free && t < CS.BEC[0] ? true : false, after: () => { if (win(t, CS.CUT[0], CS.CUT[1])) { const p = PJ(lx + 22, -30, lz - 1), s = PS(lz); ctx.strokeStyle = 'rgb(200,204,214)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], 3 * s, 6 * s, .4, 0, TAU); ctx.stroke(); } } });
    } });
  /* las tormentas de folios de cada golpe */
  if (t > CS.HIT1) folios(t, CS.HIT1 + .1, { n: 26, burst: [.62, .55], dur: 2.4, spread: .3 });
  if (t > CS.HIT2) folios(t, CS.HIT2 + .1, { n: 26, burst: [.72, .5], dur: 2.4, spread: .3 });
  if (t > CS.HIT3) folios(t, CS.HIT3 + .1, { n: 30, burst: [.5, .55], dur: 2.4, spread: .3 });
  postFx(t, { tone: [232, 236, 250], vig: .45 });
  if (win(t, CS.GRAB[1] - .05, CS.GRAB[1] + 1.2)) bigWord('¡ARCHIVADO!', t, CS.GRAB[1], CS.GRAB[1] + 1.2, '#ff6a5a', { y: .7, size: 48 });
  fadeTo('#000', 1 - seg(t, CS.A, CS.A + .4)); if (t > CS.END - .8) fadeTo('#000', seg(t, CS.END - .8, CS.END));
}
/* ---------- el cuartel: Ramiro Copia ---------- */
function vasoAgua(x, y, z) { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgba(220,236,250,.7)'; ctx.fillRect(p[0] - 4 * s, p[1] - 12 * s, 8 * s, 12 * s); ctx.fillStyle = 'rgba(110,180,230,.8)'; ctx.fillRect(p[0] - 3.4 * s, p[1] - 8 * s, 6.8 * s, 7.4 * s); }
function sceneCuartelCopia(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, tu = seg(t, ...CC.TUBE), wu = seg(t, ...CC.WALK), chase = t > CC.CHASE[0], cu = (t - CC.CHASE[0]) * 1.4;
  const cx = chase ? Math.cos(cu) * 260 : t < CC.WALK[0] ? CU.TUBE.x : lerp(CU.TUBE.x, -330, wu), cz = chase ? 600 + Math.sin(cu) * 90 : t < CC.WALK[0] ? CU.TUBE.z : lerp(CU.TUBE.z, 660, wu), cy = t < CC.TUBE[1] ? lerp(300, 0, eio(tu)) : 0;
  const ex = chase ? Math.cos(cu - .9) * 260 : TET_C.x, ez = chase ? 600 + Math.sin(cu - .9) * 90 : TET_C.z;
  const wide = ctEnc(40, 700, 1.4, -120, 40, 0, 0), trio = ctEnc(-120, 720, 2.6, -80, 40, 0, 200), copia = ctEnc(-330, 660, 4.4, -45, 40, 0, 300), tet = ctEnc(250, 720, 3.4, -70, 40, 0, 250);
  SOL.on = 0; camSet(t < CC.WALK[1] ? wide : t < 314.2 ? trio : t < 316.6 ? tet : t < 320.0 ? copia : t < 324.2 ? trio : t < 325.0 ? copia : camKeys(t, [[325.0, wide], [CC.END, push(wide, 1.06)]]));
  drawCuartel(t, { screen: () => 'logo', lab: { noJar: true },
    items: put_ => {
      actor(put_, 'rosa', { talk: talk(310.6, 312.4) || talk(320.2, 321.8), wide: win(t, 316.8, 320.2) || chase, blink: blinkAt(t, 7), happy: t < 312.6 }, ROSA_C.x, 0, ROSA_C.z, { flip: false });
      actor(put_, 'tetera', { talk: talk(314.4, 316.4) || talk(322.4, 324.0), angry: t > 320, happy: t < 316.8, ...(chase ? walk(t, .2) : {}), blink: blinkAt(t, 4) }, ex, 0, ez, { flip: chase ? Math.sin(cu - .9) > 0 : true, after: () => { if (win(t, 314.0, 317.6)) vasoAgua(ex - 40, 40, ez - 1); if (t > 322.4) goma(ex + 30, 76 + (chase ? Math.abs(Math.sin(t * 8)) * 10 : 0), ez - 1, 2.2); } });
      copiaActor(put_, { shades: true, quack: win(t, 312.6, 313.2) || win(t, 324.4, 325.0), wide: win(t, 316.8, 319.0) || chase, ...(wu > 0 && wu < 1 || chase ? { step: Math.floor(t * 8) % 2 } : {}) }, cx, cy, cz, { flip: chase ? Math.sin(cu) > 0 : wu > 0, shadow: cy < 5 });
    } });
  postFx(t, { tone: [220, 255, 246], vig: .5 });
  fadeTo('#000', 1 - seg(t, CC.A, CC.A + .5)); if (t > CC.END - .6) fadeTo('#000', seg(t, CC.END - .6, CC.END));
}

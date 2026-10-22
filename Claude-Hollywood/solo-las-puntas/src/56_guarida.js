/* =====================================================================
   SOLO LAS PUNTAS · EN LA PELUQUERÍA (de día): «¿Corte o solo las puntas?», la silla-trampa, el plan, el duelo y la neblina
   ===================================================================== */
const NKG = { A: 116.0, DOOR: [116.4, 117.2], IN: [117.0, 119.0], PASE: 120.0, AGUA: 123.6, TURN: 125.6, SIENTE: 125.8, PIE: 128.4, CLIC: 130.4, GO: [130.8, 131.2], BACK: [131.4, 132.2], CLAC: 132.3,
  TOCHAIR: [132.6, 133.4], CAPA: 133.4, PUNTAS: 134.2, TOSCR: [137.0, 138.4], PERFECTO: 138.6, CINTURA: 142.6, TOLEV: [145.6, 146.6], LEVER: 146.8, ON: [147.0, 148.0], RESTO: 149.4, INTERIOR: 151.8,
  PACIFICO: 153.6, RISA: 157.8, FOG: [158.0, 166.0], CAMAN: 159.8, CRAC: 162.6, JUMP: [162.8, 163.4], CAPEFLY: [162.8, 163.6], MMF: 163.8, OFF: 165.2, PAGAR: 165.6, END: 168.0 };
const NKD = { A: 168.0, CHARGE: [168.0, 170.0], SNIP: 170.4, PUNTAS: 170.8, KICK: 172.6, CLANG: 172.8, RULOS: [174.6, 177.4], VOLVIMOS: 175.0, SPIN: [177.2, 179.2], BOING1: 177.8, BOING2: 178.4, SINK: [179.4, 179.8],
  BACKUP: [180.4, 182.0], ULTIMO: 182.2, COSTA: 184.4, QUE: 187.0, HUMEDAD: 188.4, LATCH: 189.8, OPEN: [190.0, 190.8], END: 190.8 };
const NKN = { A: 190.8, FOG: [190.8, 193.0], NONO: 191.6, FRIZZ: 193.6, TUPE: 194.0, JAM: [194.8, 196.0], MAPA: [195.4, 198.4], PUF: 198.6, STUMBLE: [199.4, 201.0], STRAP: 201.2, PEINE: 202.0, CAPA: 204.2, PUNTAS: 204.6, END: 207.0 };
const NK_DOOR = [580, 360], NK_MIRROR = [-470, 560], NK_SCR = [300, 880], NK_LEV = [400, 500], NK_WIN = [-340, 950];
/* el avance de Chile en el mapa a lo largo de toda la escena */
function progAt(t) { if (t < NKG.ON[1]) return 0; if (t < NKN.MAPA[0]) return t < 160 ? .55 * sm(seg(t, NKG.ON[1], 160)) : lerp(.55, .93, seg(t, 160, NKD.ULTIMO));
  const v = seg(t, ...NKN.MAPA); return v >= 1 ? 0 : .93 * (1 - sm(v)) - .1 * Math.sin(v * PI * 3) * (1 - v); }
/* la silla: corre a por Ramiro y vuelve; en el duelo gira */
function chairAt(t) { const B = NPL.CHAIR; if (t < NKG.GO[0]) return { x: B.x, z: B.z, spin: 0 };
  if (t < NKG.GO[1]) { const u = seg(t, ...NKG.GO); return { x: lerp(B.x, 220, u * u), z: lerp(B.z, 560, u), spin: 0 }; }
  if (t < NKG.BACK[0]) return { x: 220, z: 560, spin: 0 };
  if (t < NKG.BACK[1]) { const u = sm(seg(t, ...NKG.BACK)); return { x: lerp(220, B.x, u), z: lerp(560, B.z, u), spin: Math.sin(u * PI) * .6 }; }
  return { x: B.x, z: B.z, spin: win(t, ...NKD.SPIN) ? (t - NKD.SPIN[0]) * 18 * (1 - seg(t, ...NKD.SPIN)) : 0 }; }
/* Ramiro: x, y, z, cuadro, sentado (seat) o no */
function ramG(t) { const F = { ...RAM, shades: true, blink: blinkAt(t, 1), quack: npHabla('ramiro', t) };
  if (t < NKG.IN[1]) { const u = seg(t, ...NKG.IN); return { x: lerp(NK_DOOR[0], 260, u), y: 0, z: lerp(NK_DOOR[1], 520, u), f: { ...F, ...(u > 0 && u < 1 ? waddle(t) : {}) }, flip: true, a: seg(t, NKG.IN[0], NKG.IN[0] + .3) }; }
  if (t < NKG.GO[1]) return { x: 260, y: 0, z: 520, f: { ...F, wide: t > NKG.CLIC }, flip: true };
  if (t < NKG.CRAC) { const C = chairAt(t); return { x: C.x, y: 40, z: C.z - 6, f: { ...F, wide: win(t, NKG.GO[1], NKG.CLAC + .8) || win(t, NKG.RESTO + 3, NKG.INTERIOR + 1.2), shades: !win(t, NKG.CAMAN - 1.4, NKG.CRAC) }, seat: true, cape: t > NKG.CAPA }; }
  if (t < NKG.JUMP[1]) { const u = seg(t, ...NKG.JUMP); return { x: lerp(NPL.CHAIR.x, 40, u), y: lerp(40, 0, u) + hop(u, 70), z: lerp(NPL.CHAIR.z, 600, u), f: { ...F, chop: true, shades: false } }; }
  if (t < NKD.SNIP - .2) return { x: 40, y: 0, z: 600, f: { ...F, shades: false, angry: true } };
  if (t < NKD.KICK - .3) { const u = seg(t, NKD.SNIP - .2, NKD.SNIP + .3); return { x: lerp(40, -30, u), y: hop(u, 60), z: lerp(600, 620, u), f: { ...F, shades: false, wide: win(t, NKD.SNIP, NKD.SNIP + .8) } }; }
  if (t < NKD.KICK + .6) { const u = seg(t, NKD.KICK - .3, NKD.KICK + .6); return { x: -30 + Math.sin(u * PI) * 110, y: hop(u, 70), z: 620, f: { ...F, shades: false, kick: true, chop: true }, rot: -Math.sin(u * PI) * .6 }; }
  if (t < NKD.BACKUP[0]) return { x: -30, y: 0, z: 620, f: { ...F, shades: false, chop: win(t, NKD.SPIN[0] - .2, NKD.SPIN[0] + .3) }, flip: t > NKD.RULOS[0] };
  if (t < NKD.BACKUP[1]) { const u = sm(seg(t, ...NKD.BACKUP)); return { x: lerp(-30, NK_WIN[0], u), y: 0, z: lerp(620, NK_WIN[1], u), f: { ...F, shades: false, wide: true, ...waddle(t) } }; }
  if (t < NKN.CAPA - 1.6) { const k = win(t, NKD.LATCH - .2, NKD.LATCH + .5); return { x: NK_WIN[0], y: k ? hop(seg(t, NKD.LATCH - .2, NKD.LATCH + .5), 50) : 0, z: NK_WIN[1], f: { ...F, shades: t > NKD.HUMEDAD + .4, kick: k, chop: k }, flip: k }; }
  const u = sm(seg(t, NKN.CAPA - 1.6, NKN.CAPA - .2)); return { x: lerp(NK_WIN[0], NPL.CHAIR.x + 110, u), y: 0, z: lerp(NK_WIN[1], NPL.CHAIR.z - 20, u), f: { ...F, ...(u > 0 && u < 1 ? waddle(t) : {}) }, flip: true }; }
/* Don Nack */
function nackG(t) { const talk = npHabla('nack', t), F = { blink: blinkAt(t, 5), talk, open: .25, badge: t < 189.6 };
  if (t < NKG.TOCHAIR[0]) return { x: NK_MIRROR[0], z: NK_MIRROR[1], f: { ...F, open: t < NKG.TURN ? .2 + .3 * Math.abs(Math.sin(t * 7)) : .25, arms: win(t, NKG.SIENTE, NKG.PIE) ? 'point' : undefined, happy: win(t, NKG.CLIC, NKG.TOCHAIR[0]) }, flip: t < NKG.TURN };
  if (t < NKG.TOSCR[0]) { const u = seg(t, ...NKG.TOCHAIR); return { x: lerp(NK_MIRROR[0], NPL.CHAIR.x + 100, u), z: lerp(NK_MIRROR[1], NPL.CHAIR.z - 30, u), f: { ...F, happy: true, ...(u > 0 && u < 1 ? { step: Math.floor(t * 6) % 2 + 1, open: .6 } : {}), arms: win(t, NKG.CAPA - .2, NKG.CAPA + .6) ? 'up' : 'snip' } }; }
  if (t < NKG.TOLEV[0]) { const u = seg(t, ...NKG.TOSCR); return { x: lerp(NPL.CHAIR.x + 100, NK_SCR[0], u), z: lerp(NPL.CHAIR.z - 30, NK_SCR[1], u), f: { ...F, ...(u > 0 && u < 1 ? { step: Math.floor(t * 6) % 2 + 1, open: .6 } : {}), arms: t > NKG.TOSCR[1] ? 'point' : undefined, happy: t > NKG.CINTURA } }; }
  if (t < NKG.OFF + .4 && t < NKD.CHARGE[0]) { const u = seg(t, ...NKG.TOLEV); return { x: lerp(NK_SCR[0], NK_LEV[0], u), z: lerp(NK_SCR[1], NK_LEV[1], u), f: { ...F, ...(u > 0 && u < 1 ? { step: Math.floor(t * 6) % 2 + 1, open: .6 } : {}), arms: win(t, NKG.LEVER - .2, NKG.LEVER + .6) ? 'up' : undefined, laugh: win(t, NKG.RISA, NKG.RISA + 1.6), happy: win(t, NKG.ON[0], NKG.CRAC), wide: win(t, NKG.CRAC, NKG.MMF) }, flip: false, capeFace: win(t, NKG.CAPEFLY[1], NKG.OFF) }; }
  if (t < NKD.CHARGE[1]) { const u = seg(t, NKG.OFF + .4, NKD.CHARGE[1]); return { x: lerp(NK_LEV[0], 180, u), z: lerp(NK_LEV[1], 620, u), f: { ...F, angry: true, step: u > 0 && u < 1 ? Math.floor(t * 7) % 2 + 1 : 0, open: .3 + .5 * Math.abs(Math.sin(t * 10)) }, flip: true }; }
  if (t < NKD.BACKUP[0]) return { x: 180, z: 620, f: { ...F, angry: true, open: win(t, NKD.SNIP - .3, NKD.SNIP) ? 1 : win(t, NKD.SNIP, NKD.SNIP + .2) ? 0 : .3 + .2 * Math.sin(t * 4), arms: win(t, NKD.KICK, NKD.CLANG + .6) ? 'snip' : undefined, wide: win(t, NKD.SPIN[0], NKD.SINK[1]) }, flip: true, rot: win(t, NKD.CLANG, NKD.CLANG + .4) ? .15 : 0 };
  if (t < NKD.BACKUP[1]) { const u = sm(seg(t, ...NKD.BACKUP)); return { x: lerp(180, -230, u), z: lerp(620, 880, u), f: { ...F, angry: true, step: Math.floor(t * 6) % 2 + 1, open: .6 }, flip: true }; }
  if (t < NKN.STUMBLE[0]) { const fz = t < NKN.FOG[0] + .6 ? 0 : t < NKN.FRIZZ ? 1 : 2; return { x: -230, z: 880, f: { ...F, open: t < NKD.OPEN[0] ? .9 : .4, angry: t < NKD.QUE, wide: t > NKD.OPEN[0] || win(t, NKD.QUE, NKD.QUE + 1), sweat: t > NKN.FOG[0], frizz: fz, arms: t > NKN.FRIZZ ? 'up' : undefined }, flip: true, rot: t > NKN.FRIZZ ? Math.sin(t * 8) * .05 : 0 }; }
  if (t < NKN.STUMBLE[1]) { const u = sm(seg(t, ...NKN.STUMBLE)); return { x: lerp(-230, NPL.CHAIR.x, u) + Math.sin(t * 9) * 12, z: lerp(880, NPL.CHAIR.z, u), f: { ...F, frizz: 2, wide: true, sweat: true, step: Math.floor(t * 6) % 2 + 1, arms: 'up' }, rot: Math.sin(t * 7) * .12 }; }
  return { seat: true, f: { ...F, frizz: 2, wide: win(t, NKN.STRAP, NKN.STRAP + 1), sweat: true } }; }
/* los Rulos: entran por la puerta, se lanzan, rebotan en la silla y acaban en el lavacabezas */
function ruloG(t, i) { const t0 = NKD.RULOS[0] + i * .3;
  if (t < t0) return null; const door = NK_DOOR, b = i ? NKD.BOING2 : NKD.BOING1, C = NPL.CHAIR, sink = [NPL.SINK.x + (i ? 30 : -30), NPL.SINK.z];
  if (t < b) { const u = seg(t, t0, b); return { x: lerp(door[0], C.x + 40, u), y: 0, z: lerp(door[1], C.z - 20, u), f: { tint: i ? 'azul' : undefined, angry: true, talk: npHabla('rulo', t) && i === 0, ...walk(t, .16) }, flip: true }; }
  const u = seg(t, b, b + 1.4); if (u < 1) return { x: lerp(C.x + 40, sink[0], u), y: lerp(0, 84, u) + hop(u, 200), z: lerp(C.z - 20, sink[1], u), f: { tint: i ? 'azul' : undefined, wide: true }, rot: u * 9 };
  return { x: sink[0], y: 70, z: sink[1], f: { tint: i ? 'azul' : undefined, blink: true }, rot: i ? .4 : -.4, crop: true }; }
function sceneGuarida(t) {
  const C = chairAt(t), R = ramG(t), N = nackG(t), on = sm(seg(t, ...NKG.ON)), open = sm(seg(t, ...NKD.OPEN)), fogIn = seg(t, ...NKN.FOG), jam = seg(t, ...NKN.JAM), prog = progAt(t);
  /* el mapa a pantalla completa cuando Chile se encoge */
  if (win(t, ...NKN.MAPA)) { fill('#1a0f1c'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const m = H * .04; npMapa(ctx, W * .2, m, W * .6, H - 2 * m, t, { prog, style: 'nack', km: true }); ctx.restore(); T0(); npNiebla(t, .5, { full: true, a: .14 }); postFx(t, { tone: [255, 236, 240], vig: .5 });
    bigWord('¡BOOOING!', t, NKN.MAPA[0] + .4, NKN.MAPA[0] + 1.6, '#ffffff', { y: .86, size: 64 }); return; }
  /* los planos */
  const S = (x, z, k, yc = -60, sy = 70) => cEnc(x, z, k, yc, sy, 0, yc - 30), WIDE = cEnc(0, 760, 1.2, -200, 50, 0, -170);
  let cam;
  if (t < NKG.PASE) cam = camKeys(t, [[NKG.A, push(WIDE, .95)], [NKG.PASE, WIDE]]);
  else if (t < NKG.AGUA) cam = S(-330, 560, 2.6, -70);
  else if (t < NKG.SIENTE) cam = S(260, 520, 4.4, -26, 70);
  else if (t < NKG.PIE) cam = S(-430, 560, 3.0, -60);
  else if (t < NKG.CLIC) cam = S(260, 520, 4.4, -26, 70);
  else if (t < NKG.CLAC + .6) cam = shake(cEnc(60, 600, 1.9, -90, 50, 0, -120), t, win(t, NKG.CLAC, NKG.CLAC + .3) ? .5 : 0);
  else if (t < NKG.TOSCR[0]) cam = S(NPL.CHAIR.x + 50, NPL.CHAIR.z, 3.0, -80, 60);
  else if (t < NKG.TOLEV[0]) cam = cEnc(300, 900, 1.9, -220, 50, 0, -220);
  else if (t < NKG.RESTO) cam = cEnc(360, 700, 1.5, -230, 40, 0, -230);
  else if (t < NKG.INTERIOR) cam = S(NPL.CHAIR.x, NPL.CHAIR.z, 3.6, -70, 60);
  else if (t < NKG.RISA) cam = S(NK_LEV[0], NK_LEV[1], 3.0, -70, 60);
  else if (t < NKG.CAMAN) cam = cEnc(-260, 980, 1.7, -230, 30, 0, -220);
  else if (t < NKG.CRAC) cam = S(NPL.CHAIR.x, NPL.CHAIR.z, 4.2, -70, 60);
  else if (t < NKG.END) cam = shake(cEnc(150, 640, 1.5, -150, 50, 0, -150), t, win(t, NKG.CRAC, NKG.CRAC + .3) ? .5 : 0);
  else if (t < NKD.RULOS[0]) cam = shake(cEnc(80, 620, 2.4, -70, 70, 0, -100), t, win(t, NKD.CLANG, NKD.CLANG + .3) || win(t, NKD.SNIP, NKD.SNIP + .3) ? .5 : 0);
  else if (t < NKD.BACKUP[0]) cam = shake(cEnc(0, 680, 1.35, -150, 50, 0, -150), t, win(t, NKD.BOING1, NKD.BOING1 + .3) || win(t, NKD.BOING2, NKD.BOING2 + .3) ? .4 : 0);
  else if (t < NKD.ULTIMO) cam = cEnc(-300, 900, 2.2, -90, 60, 0, -120);
  else if (t < NKD.LATCH) cam = S(t < NKD.COSTA || (t > NKD.QUE && t < NKD.HUMEDAD) ? -230 : NK_WIN[0], t < NKD.COSTA || (t > NKD.QUE && t < NKD.HUMEDAD) ? 880 : NK_WIN[1], 3.4, -60, 70);
  else if (t < NKN.FRIZZ - .2) cam = cEnc(-330, 920, 1.8, -170, 50, 0, -170);
  else if (t < NKN.JAM[0]) cam = shake(S(-230, 880, 3.2, -90, 80), t, win(t, NKN.FRIZZ, NKN.FRIZZ + .4) ? .6 : 0);
  else if (t < NKN.PUF + 1) cam = shake(cEnc(NPL.MACH.x - 60, NPL.MACH.z, 1.5, -240, 40, 0, -230), t, .3 + (win(t, NKN.PUF, NKN.PUF + .5) ? .6 : 0));
  else if (t < NKN.PEINE + 1.6) cam = cEnc(-80, 700, 1.9, -110, 50, 0, -130);
  else cam = S(NPL.CHAIR.x + 50, NPL.CHAIR.z, 3.2, -80, 60);
  camSet(cam);
  /* Cachupín: entra detrás de Ramiro, se esconde tras el lavacabezas y, después de la tarjeta, no se separa de él */
  let CP = null; { const hid = { x: NPL.SINK.x, z: NPL.SINK.z + 80 };
    if (t < NKG.IN[1] + .2) { const u = seg(t, NKG.IN[0] + .4, NKG.IN[1] + .2); CP = { x: lerp(NK_DOOR[0], 330, u), z: lerp(NK_DOOR[1], 560, u), moving: u > 0 && u < 1, a: seg(t, NKG.IN[0] + .4, NKG.IN[0] + .8) }; }
    else if (t < 121.8) { const u = sm(seg(t, NKG.IN[1] + .2, 121.8)); CP = { x: lerp(330, hid.x, u), z: lerp(560, hid.z, u), moving: true }; }
    else if (t < 189.6) CP = { x: hid.x, z: hid.z, hidden: true };
    else if (t < NKN.CAPA - 1.6) CP = { x: NK_WIN[0] - 40, z: 900, dizzy: win(t, NKN.FRIZZ, NKN.FRIZZ + 2) };
    else { const u = sm(seg(t, NKN.CAPA - 1.6, NKN.CAPA - .2)); CP = { x: lerp(NK_WIN[0] - 40, NPL.CHAIR.x + 170, u), z: lerp(900, NPL.CHAIR.z - 10, u), moving: u > 0 && u < 1 }; } }
  drawPelu(t, { lock: on > .5 ? (t >= 189.6 ? 'green' : 'red') : null, luz: 'dia', open, door: sm(seg(t, ...NKG.DOOR)) * (1 - seg(t, NKG.IN[1], NKG.IN[1] + .6)) + (win(t, NKD.RULOS[0] - .4, NKD.RULOS[0] + 1.2) ? 1 : 0), peina: on * (1 - jam), niebla: Math.max(seg(t, ...NKG.FOG) * .45, fogIn),
    screen: (g, w, h, tt) => npMapa(g, 0, 0, w, h, tt, { prog, style: 'nack', km: true, pulse: on > .5, cuenta: cuentaAt(t) }),
    items: put_ => {
      /* la silla (y quien esté sentado) */
      put_(C.z, () => npSilla(t, C.x, C.z, { spin: C.spin, strap: R.seat ? sm(seg(t, NKG.CLAC - .1, NKG.CLAC + .1)) : N.seat ? sm(seg(t, NKN.STRAP - .1, NKN.STRAP + .1)) : 0,
        after: () => { if (R.seat) { pxDraw('ramiro', R.f, R.x, R.y, R.z); posMark('ramiro', R.x, R.y, R.z, 40); if (R.cape) npCapa(t, R.x, R.y + 30, R.z - 2, { w: 40, h: 34 }); }
          if (N.seat) { pxDraw('nack', N.f, C.x, 40, C.z - 4); posMark('nack', C.x, 40, C.z, 110); if (t > NKN.CAPA) npCapa(t, C.x, 40 + 66, C.z - 6, { w: 56, h: 50 }); } } }));
      if (!R.seat) actor(put_, 'ramiro', R.f, R.x, R.y, R.z, { flip: R.flip, rot: R.rot, a: R.a });
      if (CP) put_(CP.z, () => { if (!CP.hidden) pxShadow('perro0', CP.x, CP.z, 0, { w: 14 }); pxDraw('perro0', { run: CP.moving ? Math.floor(t * 8) % 2 : 0, sit: !CP.moving, wag: Math.floor(t * 6) % 2, dizzy: CP.dizzy }, CP.x, 0, CP.z, { flip: CP.moving ? CP.x > 0 : true, a: CP.a }); posMark('perro0', CP.x, 0, CP.z, 40); });
      if (!N.seat) put_(N.z, () => { pxShadow('nack', N.x, N.z, 0, { w: 16 }); pxDraw('nack', N.f, N.x, 0, N.z, { flip: N.flip, rot: N.rot }); posMark('nack', N.x, 0, N.z, 110); if (N.capeFace) npCapa(t, N.x, 104, N.z - 2, { w: 50, h: 46 }); });
      put_(NPL.MACH.z, () => npPermanente(t, NPL.MACH.x, NPL.MACH.z, { on, lever: sm(seg(t, NKG.LEVER, NKG.LEVER + .4)), jam }));
      for (let i = 0; i < 2; i++) { const r = ruloG(t, i); if (r) put_(r.z + (r.crop ? 2 : 0), () => { pxDraw('rulo', r.f, r.x, r.y, r.z, { flip: r.flip, rot: r.rot }); posMark('rulo', r.x, r.y, r.z, 40); }); }
    },
    fx: t2 => {
      if (win(t2, ...NKG.CAPEFLY)) { const u = seg(t2, ...NKG.CAPEFLY), a = toPx(PJ(NPL.CHAIR.x, -80, NPL.CHAIR.z)), b = toPx(PJ(NK_LEV[0], -104, NK_LEV[1])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); npCapaVuela(t2, a, b, u, PS(600) * U); ctx.restore(); T0(); }
      npPelos(t2, NKD.SNIP, -10, 50, 620, 14, 'rgb(40,90,60)');
      if (win(t2, NKD.CLANG, NKD.CLANG + .5)) { const p = toPx(PJ(110, -70, 620)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(620) * U)), t2 - NKD.CLANG, 18, 4, [[255, 250, 200], [255, 200, 90]], 16, 14, .5); }
      for (const [i, s] of [[0, NKD.SINK[0]], [1, NKD.SINK[1]]]) if (win(t2, s, s + .7)) { const p = toPx(PJ(NPL.SINK.x, -90, NPL.SINK.z)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(NPL.SINK.z) * U)), t2 - s, 18, 20 + i, [[170, 220, 250], [255, 255, 255]], 20, 26, .6); }
      if (win(t2, NKN.PUF, NKN.PUF + 1.4)) { const p = toPx(PJ(NPL.MACH.x, -330, NPL.MACH.z)); pxBurst(p[0], p[1], Math.max(3, Math.round(5 * PS(NPL.MACH.z) * U)), t2 - NKN.PUF, 60, 33, [[255, 255, 255], [250, 240, 246], [236, 230, 240]], 60, 30, 1.4); }
    } });
  npNiebla(t, fogIn, { dir: 1, a: .7, veil: .22 });
  postFx(t, { tone: [255, 246, 240], vig: .5 });
  bigWord('¡CLAC!', t, NKG.CLAC, NKG.CLAC + .8, '#ffffff', { y: .3, size: 56 });
  bigWord('¡CRAC!', t, NKG.CRAC, NKG.CRAC + .8, '#ffd84a', { y: .3, size: 60 });
  bigWord('¡SNIP!', t, NKD.SNIP, NKD.SNIP + .8, '#ffb0c8', { y: .3, size: 64 });
  bigWord('¡CLANG!', t, NKD.CLANG, NKD.CLANG + .8, '#ffd84a', { y: .3, size: 64 });
  bigWord('¡BOING!', t, NKD.BOING1, NKD.BOING1 + .6, '#ffffff', { y: .3, dx: -.15, size: 56 });
  bigWord('¡BOING!', t, NKD.BOING2, NKD.BOING2 + .6, '#ffffff', { y: .38, dx: .15, size: 56 });
  bigWord('¡BOING!', t, NKN.FRIZZ, NKN.FRIZZ + .8, '#ffffff', { y: .34, size: 64 });
  bigWord('¡PUF!', t, NKN.PUF, NKN.PUF + 1, '#ffffff', { y: .3, size: 70 });
  bigWord('¡CLAC!', t, NKN.STRAP, NKN.STRAP + .8, '#ffffff', { y: .3, size: 56 });
  fadeTo('#000', 1 - seg(t, NKG.A, NKG.A + .6)); if (t > NKN.END - .8) fadeTo('#000', seg(t, NKN.END - .8, NKN.END));
}

/* =====================================================================
   SOLO LAS PUNTAS · LA CALLE ARAUCANÍA: la micro deja a Ramiro en el paradero, camina hasta el 1271, los Rulos en la puerta
   y, tras el cuac-fu, ruedan calle abajo por la calzada
   ===================================================================== */
const NKA = { A: 84.0, BUS: [85.6, 89.4], DOORB: [89.6, 90.0], OFF: [90.2, 91.0], GO: [91.8, 95.6], RADIO: 92.6, WALK: [95.6, 99.6], CERRADO: 101.6, CITA: 104.2, KICK: 105.8, ROLL: [106.0, 110.0], AAH: 106.4, DOOR: [111.2, 112.0], IN: [112.0, 113.0], END: 116.0 };
const NKA_R = [[600, 960], [800, 960]];   // los Rulos en la puerta
/* la micro: llega frenando al paradero y se va acelerando */
function microX(t, BUS, GO, xs = CALLE.PARADERO + 120 - 470) { if (t < BUS[1]) { const u = seg(t, ...BUS); return lerp(-3400, xs, 1 - (1 - u) * (1 - u)); } if (t < GO[0]) return xs; const u = seg(t, ...GO); return xs + u * u * 4200; }
/* cada Rulo, tras la patada: sale volando a la calzada y rueda calle abajo */
function rodarRulo(t, i) { const [x0, z0] = NKA_R[i], u = seg(t, NKA.ROLL[0] + i * .25, NKA.ROLL[1] + i * .25);
  if (u <= 0) return { x: x0, y: 0, z: z0, rot: 0 };
  if (u < .2) { const v = u / .2; return { x: lerp(x0, x0 + 160, v), y: hop(v, 160), z: lerp(z0, 640 + i * 60, v), rot: v * 5 }; }
  const v = (u - .2) / .8; return { x: x0 + 160 + v * 1900, y: Math.abs(Math.sin(v * 14)) * 30 * (1 - v), z: 640 + i * 60, rot: 5 + v * 30 }; }
function sceneCalle(t) {
  const mx = microX(t, NKA.BUS, NKA.GO), mov = t < NKA.BUS[1] || t > NKA.GO[0];
  /* Ramiro: baja de la micro, camina por la vereda hasta la puerta, patada, entra */
  let R = null; if (t > NKA.OFF[0]) { const off = seg(t, ...NKA.OFF), w = seg(t, ...NKA.WALK), kick = win(t, NKA.KICK - .3, NKA.KICK + .5), inn = seg(t, ...NKA.IN);
    R = { x: t < NKA.WALK[0] ? CALLE.PARADERO + 120 : lerp(470, 700, w) + inn * 10, y: 0, z: t < NKA.WALK[0] ? 900 : lerp(900, 930, w) + inn * 60, a: 1 - inn,
      f: { ...RAM, shades: true, quack: npHabla('ramiro', t), chop: kick, kick, ...((w > 0 && w < 1) || (inn > 0 && inn < 1) ? waddle(t) : {}) } }; }
  const door = cEnc(700, 960, 3.0, -50, 90, 0, -80), wide = cEnc(150, 1000, .62, -230, 40, 0, -180);
  let cam;
  if (t < NKA.BUS[0] + .6) cam = camKeys(t, [[NKA.A, push(wide, .94)], [NKA.BUS[0] + .6, wide]]);
  else if (t < NKA.WALK[0] + .4) cam = cEnc(CALLE.PARADERO - 100, 1000, .85, -200, 50, 0, -180);
  else if (t < NKA.WALK[1]) cam = cEnc(R ? R.x + 40 : 0, 900, 2.6, -50, 80, 0, -90);
  else if (t < NKA.KICK + .2) cam = door;
  else if (t < NKA.ROLL[1] + .4) { const r = rodarRulo(t, 1); cam = shake(cEnc(Math.min(r.x, 1900), 820, 1.7, -70, 60, 0, -100), t, win(t, NKA.KICK, NKA.KICK + .4) ? .6 : 0); }
  else cam = door;
  camSet(cam);
  drawCalleCN(t, { luz: 'dia', door: sm(seg(t, ...NKA.DOOR)), cerrado: true,
    items: put_ => {
      tortugaYPerros(put_, t, t < NKX.A ? t : NKX.END);
      if (mx > -3300 && mx < 4000) put_(640, () => npMicro(t, mx, 640, { mov: mov ? 1 : 0, door: win(t, NKA.DOORB[0], NKA.GO[0]) ? 1 : 0 }));
      if (R) actor(put_, 'ramiro', R.f, R.x, R.y, R.z, { a: R.a });
      if (R && t >= NKX.A) cachupinJunto(put_, t, R, { dx: t < NKA.WALK[1] ? -70 : -100, dz: 14, moving: win(t, ...NKA.WALK) || win(t, ...NKA.IN), bark: win(t, NKA.CERRADO, NKA.CERRADO + .8) || win(t, NKA.KICK, NKA.KICK + .6), a: R.a });
      for (let i = 0; i < 2; i++) { const r = rodarRulo(t, i), rolling = t > NKA.ROLL[0] + i * .25;
        put_(r.z, () => { if (!rolling) pxShadow('rulo', r.x, r.z, 0); pxDraw('rulo', { tint: i ? 'azul' : undefined, blink: blinkAt(t, 3 + i), wide: t > NKA.KICK - .2, talk: npHabla('rulo', t) && i === 0, angry: win(t, NKA.CERRADO, NKA.KICK) }, r.x, r.y, r.z, { rot: r.rot, flip: i === 1 }); posMark('rulo', r.x, r.y, r.z, 40); }); }
    },
    fx: t2 => { if (win(t2, NKA.KICK, NKA.KICK + .6)) { const p = toPx(PJ(NKA_R[0][0] + 60, -30, 960)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(960) * U)), t2 - NKA.KICK, 16, 9, [[255, 240, 180], [255, 255, 255]], 16, 14, .6); } } });
  npGaviotas(t, 4, { col: 'rgba(60,60,70,.8)' });
  postFx(t, { tone: [255, 248, 236], vig: .45 });
  bigWord('¡CUAC-FU!', t, NKA.KICK, NKA.KICK + 1.0, '#ffd84a', { y: .22, size: 64 });
  bigWord('¡TILÍN!', t, NKA.DOOR[0], NKA.DOOR[0] + .8, '#ffffff', { y: .26, size: 46 });
  fadeTo('#000', 1 - seg(t, NKA.A, NKA.A + .8)); if (t > NKA.END - .8) fadeTo('#000', seg(t, NKA.END - .8, NKA.END));
}

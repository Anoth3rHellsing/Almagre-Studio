/* =====================================================================
   SOLO LAS PUNTAS · VALPARAÍSO: el ascensor del cerro, la puerta de la peluquería y los Rulos que ruedan cerro abajo
   ===================================================================== */
const NKA = { A: 84.0, WALK0: [87.6, 89.4], RIDE: [89.8, 98.6], RADIO: 92.6, OUT: [99.2, 101.2], CERRADO: 101.6, CITA: 104.2, KICK: 105.8, ROLL: [106.0, 110.0], AAH: 106.4, DOOR: [111.2, 112.0], IN: [112.0, 113.0], END: 116.0 };
const NKA_R = [[640, 960], [780, 960]];   // los Rulos en la puerta
const cabU = t => sm(seg(t, ...NKA.RIDE));
/* dónde va cada Rulo cuando ruedan escaleras abajo (por las escaleras de colores, a la derecha de la vía) */
function rodarRulo(t, i) { const [x0, z0] = NKA_R[i], u = seg(t, NKA.ROLL[0] + i * .25, NKA.ROLL[1] + i * .25);
  if (u <= 0) return { x: x0, y: 650, z: z0, rot: 0 };
  if (u < .18) { const v = u / .18; return { x: lerp(x0, 560, v), y: 650 + hop(v, 90), z: lerp(z0, 830, v), rot: -v * 4 }; }
  const v = (u - .18) / .82, [tx, ty] = CERRO.track(1 - v); return { x: tx + 230, y: -ty + 30 + Math.abs(Math.sin(v * 22)) * 30, z: 805, rot: -4 - v * 26 }; }
function sceneValpo(t) {
  const u = cabU(t), [cx, cy] = CERRO.track(u), ch = -cy;
  /* Ramiro: por la calle hasta la estación, dentro de la cabina, y arriba hasta la puerta */
  let R = null; if (t < NKA.WALK0[1]) { const w = seg(t, ...NKA.WALK0); R = { x: lerp(-1100, -800, w), y: 0, z: lerp(760, 860, w), f: { ...RAM, shades: true, ...(w > 0 && w < 1 ? waddle(t) : {}) } }; }
  else if (t > NKA.OUT[0]) { const w = seg(t, ...NKA.OUT), kick = win(t, NKA.KICK - .3, NKA.KICK + .5), inn = seg(t, ...NKA.IN); R = { x: lerp(400, 700, w) + inn * 10, y: 650, z: lerp(930, 1000, w) + inn * 30, a: 1 - inn, f: { ...RAM, shades: true, quack: npHabla('ramiro', t), chop: kick, kick, ...((w > 0 && w < 1) || (inn > 0 && inn < 1) ? waddle(t) : {}) } }; }
  const top = cEnc(690, 960, 3.0, -650 - 50, 90, 0, -650 - 80), wide = cEnc(-160, 900, .82, -330, 40, 0, -330);
  let cam;
  if (t < NKA.WALK0[0]) cam = camKeys(t, [[NKA.A, push(wide, .92)], [NKA.WALK0[0], wide]]);
  else if (t < NKA.RIDE[0] + .3) cam = cEnc(-860, 860, 2.3, -70, 70, 0, -100);
  else if (t < NKA.OUT[0]) cam = cEnc(cx + 40, 900, 1.7, -ch - 50, 60, 0, -ch - 80);
  else if (t < NKA.KICK + .2) cam = shake(top, t, 0);
  else if (t < NKA.ROLL[1] + .4) { const r = rodarRulo(t, 1); cam = shake(cEnc(r.x + 60, 900, 1.3, -r.y - 40, 40, 0, -r.y - 80), t, win(t, NKA.KICK, NKA.KICK + .4) ? .6 : 0); }
  else cam = top;
  camSet(cam);
  drawCerro(t, { luz: 'dia', door: sm(seg(t, ...NKA.DOOR)), cerrado: true,
    items: put_ => {
      put_(CERRO.Z, () => npCabina(t, cx, ch, CERRO.Z, CERRO.ang, { inside: t > NKA.WALK0[1] && t < NKA.OUT[0] ? () => { pxDraw('ramiro', { ...RAM, shades: true, blink: blinkAt(t, 1), quack: npHabla('ramiro', t) }, cx, ch + 6, CERRO.Z - 6); posMark('ramiro', cx, ch, CERRO.Z, 40); } : null }));
      if (R) actor(put_, 'ramiro', R.f, R.x, R.y, R.z, { a: R.a, flip: false });
      for (let i = 0; i < 2; i++) { const r = rodarRulo(t, i), rolling = t > NKA.ROLL[0] + i * .25;
        put_(r.z, () => { if (!rolling) pxShadow('rulo', r.x, r.z, 650); pxDraw('rulo', { tint: i ? 'azul' : undefined, blink: blinkAt(t, 3 + i), wide: t > NKA.KICK - .2, talk: npHabla('rulo', t) && i === 0, angry: win(t, NKA.CERRADO, NKA.KICK) }, r.x, r.y, r.z, { rot: r.rot, flip: i === 1 }); posMark('rulo', r.x, r.y, r.z, 40); }); }
    },
    fx: t2 => { if (win(t2, NKA.KICK, NKA.KICK + .6)) { const p = toPx(PJ(NKA_R[0][0], -680, 960)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(960) * U)), t2 - NKA.KICK, 16, 9, [[255, 240, 180], [255, 255, 255]], 16, 14, .6); } } });
  npGaviotas(t, 8);
  postFx(t, { tone: [255, 248, 236], vig: .45 });
  bigWord('¡CUAC-FU!', t, NKA.KICK, NKA.KICK + 1.0, '#ffd84a', { y: .22, size: 64 });
  bigWord('¡TILÍN!', t, NKA.DOOR[0], NKA.DOOR[0] + .8, '#ffffff', { y: .26, size: 46 });
  fadeTo('#000', 1 - seg(t, NKA.A, NKA.A + .8)); if (t > NKA.END - .8) fadeTo('#000', seg(t, NKA.END - .8, NKA.END));
}

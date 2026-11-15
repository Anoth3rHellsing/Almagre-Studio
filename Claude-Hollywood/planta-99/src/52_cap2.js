/* =====================================================================
   PLANTA 99 · CAPÍTULO 2/4: EL CONTRAPESO (1:02–2:02)
   El salto al contrapeso, la subida a toda velocidad, el ¡BUM! de la cabina en el foso, la planta 33 a oscuras (los indicadores son los
   ojos de Botones) y las bombas de la piscina: el agua sube por el hueco y se traga a Ramiro.
   ===================================================================== */
const C2 = { A: 62.0, LOOK: 63.2, JUMP: [64.4, 64.9], RIDE: [64.9, 66.6], CRASH: 66.6, HOPOFF: [66.9, 67.6], OFF: [73.6, 75.0], SHADES: 75.8, EYES: 78.0, CLIMB: [77.0, 88.0],
  PUMPS: 92.4, RED: 92.4, WIDE: 96.0, RISE: [96.0, 114.0], CLIMB2: [96.0, 106.0], CLOSE: 106.0, GLUB: 112.6, UNDER: 114.0, FREEZE: 119.6, CONT: 120.0, END: 122.0 };
const YR16 = floorY(16.4), cwTop = t => floorY(cwFloor(t)) - HQ.CW.h;
/* el agua de la piscina (planta del nivel): sube desde la 30 hasta tragarse a Ramiro en la 38,6 */
function aguaC2(t) { if (t < C2.RISE[0]) return null; return lerp(33, 39.4, Math.pow(seg(t, ...C2.RISE), .8)); }
/* Ramiro: x, y (mundo), z y su cuadro, según el momento */
function ramC2(t) {
  if (t < C2.JUMP[0]) return { x: HQ.LAD.x, y: YR16, z: HQ.LAD.z, f: { ...trepa(-YR16), shades: false, wide: true }, flip: true };
  if (t < C2.JUMP[1]) { const u = seg(t, ...C2.JUMP); return { x: lerp(HQ.LAD.x, 100, sm(u)), y: lerp(YR16, cwTop(C2.JUMP[1]), u) - hop(u, 70), z: lerp(HQ.LAD.z, 794, u), f: { flap: Math.floor(t * 16) % 2, shades: false, wide: true }, flip: false }; }
  if (t < C2.HOPOFF[0]) return { x: 100, y: cwTop(t), z: 794, f: { shades: true, angry: t < C2.CRASH }, flip: false, rot: t < C2.CRASH ? -.08 : 0 };
  if (t < C2.HOPOFF[1]) { const u = seg(t, ...C2.HOPOFF); return { x: lerp(100, -35, sm(u)), y: lerp(cwTop(C2.CRASH), floorY(33), u) - hop(u, 90), z: lerp(794, 888, u), f: { flap: Math.floor(t * 16) % 2 }, flip: true }; }
  if (t < C2.CLIMB[0] - .8) return { x: -35, y: floorY(33), z: 888, f: { shades: t < C2.SHADES, quack: false }, flip: true };
  if (t < C2.CLIMB[0]) { const u = seg(t, C2.CLIMB[0] - .8, C2.CLIMB[0]); return { x: lerp(-35, HQ.LAD.x, u), y: floorY(33), z: lerp(888, HQ.LAD.z, u), f: { shades: false, step: Math.floor(t * 6) % 2 }, flip: true }; }
  let fl;
  if (t < C2.CLIMB[1]) fl = lerp(33, 36.6, seg(t, ...C2.CLIMB)); else if (t < C2.CLIMB2[0]) fl = 36.6; else fl = lerp(36.6, 38.75, easeOut(seg(t, ...C2.CLIMB2)));
  const y = floorY(fl), climbing = (t < C2.CLIMB[1] && t > C2.CLIMB[0]) || (t > C2.CLIMB2[0] && t < C2.CLIMB2[1]);
  if (t >= C2.UNDER) return { x: HQ.LAD.x + Math.sin(t * 1.3) * 10, y: y + 30 * seg(t, C2.UNDER, C2.FREEZE), z: HQ.LAD.z, f: { shades: false, blink: true }, flip: true, rot: (t - C2.UNDER) * 1.6 };
  return { x: HQ.LAD.x, y, z: HQ.LAD.z, f: { ...(climbing ? trepa(-y) : { climb: 1 }), shades: false, wide: t > C2.CLOSE, angry: t > C2.PUMPS && t < C2.CLOSE }, flip: true };
}
function sceneC2(t0) {
  const t = t0 >= C2.CONT ? C2.FREEZE : t0, R = ramC2(t), L = aguaC2(t), yR = R.y;
  /* la cámara */
  let cam;
  if (t < C2.JUMP[0]) cam = camCaida(YR16);
  else if (t < C2.HOPOFF[1]) cam = cEnc(10, 884, lerp(1.6, 1.4, seg(t, ...C2.JUMP)), yR - 30, 120, 0, yR - 80);
  else if (t < C2.WIDE) cam = cEnc(-40, 884, 2.0, yR - 30, 150, 0, yR - 100);
  else if (t < C2.CLOSE) cam = cEnc(-20, 884, .9, floorY(36.4), 0, 0, floorY(36.4));
  else if (t < C2.UNDER) cam = cEnc(-50, 884, 2.1, yR - 20, 90, 0, yR - 40);
  else cam = cEnc(-60, 884, 2.2, yR - 20, 40, 0, yR - 20);
  if (t > C2.CRASH && t < C2.CRASH + .6) cam = shake(cam, t, 1.4 * (1 - seg(t, C2.CRASH, C2.CRASH + .6)));
  if (t > C2.PUMPS && t < C2.UNDER) cam = shake(cam, t, .25);
  camSet(cam);
  const dark = seg(t, ...C2.OFF) * lerp(.82, .6, seg(t, C2.WIDE - 2, C2.WIDE)), red = t > C2.RED && t < C2.UNDER ? .7 : 0;
  drawHueco(t, { cab: { y: floorY(cabFloor(t)), light: t < C2.CRASH }, cw: { y: floorY(cwFloor(t)) }, dark, red,
    lamp: n => 1 - seg(t, C2.OFF[0] + (40 - n) * .1, C2.OFF[0] + (40 - n) * .1 + .15),
    eyes: n => t > C2.EYES && t < C2.WIDE ? clamp((t - C2.EYES - Math.abs(n - 35) * .25) / .3) : 0, look: Math.sin(t * .7) * .8 + (habla('ramiro', t) ? -1 : 0),
    water: L != null ? { level: floorY(L), fall: 0 } : null,
    items: put_ => ram(put_, t, { ...R.f }, R.x, R.y, R.z, { flip: R.flip, rot: R.rot }) });
  if (t > C2.RIDE[0] - .1 && t < C2.CRASH) speedLines(t, .9, 1);
  if (t > C2.UNDER) { bajoAgua(t, 1); burbujas(t, 1); }
  polvo(t, C2.CRASH, 1);
  bigW('¡ZUM!', t, C2.JUMP[0], C2.JUMP[0] + .9, '#ffffff', { y: .3, size: 60 });
  bigW('¡BUM!', t, C2.CRASH, C2.CRASH + 1.0, '#ffb43c', { y: .9, size: 50 });
  bigW('¡GLUB!', t, C2.GLUB, C2.GLUB + 1.4, '#9fe8ff', { y: .3, size: 56 });
  postFx(t, { tone: [232, 236, 248], vig: .55 }); slowVig(t < C2.JUMP[0] ? 1 - seg(t, C2.JUMP[0] - .3, C2.JUMP[0]) : 0);
  capTag(t0, C2.A, 2, 'El contrapeso'); capCont(t0, C2.CONT, C2.END, 3, 'El agua');
}

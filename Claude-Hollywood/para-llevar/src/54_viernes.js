/* =====================================================================
   ¿PARA LLEVAR? · VIERNES, 23:12 · EL ESTUDIO DE TEO (de noche)
   Teo llega rendido y pone en fila los vasos de la semana sobre el escritorio. Una tapa se cae: el corazón seco;
   el corazón corrido; la servilleta con «...CONMIGO». Recuerda el «que me...» del miércoles y lo entiende.
   El flexo parpadea como una idea, se cae de espaldas, y pone el Kronotek a las 06:30.
   Teo espera a la izquierda del escritorio (270, 0, 700) mirando a la derecha, hacia los vasos.
   ===================================================================== */
const VIE = { A: 202.4, DOOR: 203.4, CUPS: [210.4, 211.0, 211.6, 212.2], LID: 216.4, INS1: [217.2, 221.0], INS2: [223.2, 226.6], INS3: [228.8, 234.6], NAP: [229.0, 231.4],
  ECHO: [234.8, 237.8], IDEA: 243.0, FALL: 245.6, UP: 249.4, WALK: [253.6, 257.0], SET: 258.0, CLOCK: [257.0, 261.0], END: 264.6 };
const CUPX = [344, 376, 408, 440], CUPZ = 708, TV = { x: 270, z: 700 };
function teoVie(t) {
  const f = { clogs: true };
  if (t < VIE.DOOR + .4) return { hide: true };
  if (t < VIE.DOOR + 1.4) { const u = seg(t, VIE.DOOR + .4, VIE.DOOR + 1.4); return { x: 565, y: 0, z: lerp(748, 700, u), f: { ...f, tired: true, ...walk(t, .4) }, walk: true }; }
  if (t < 207.6) { const u = seg(t, VIE.DOOR + 1.4, 207.6); return { x: lerp(565, TV.x, u), y: 0, z: lerp(700, TV.z, u), f: { ...f, tired: true, ...walk(t, .42) }, walk: true, flip: true }; }
  if (t < VIE.FALL) { const look = {
      tired: t < VIE.LID, happy: win(t, 212.6, 216.4) || win(t, 221.2, 222.0), wide: win(t, VIE.LID, VIE.INS1[0]) || win(t, 221, 223) || win(t, 226.6, 228.8) || t > 244.2,
      mouthO: t > 244.2, blush: win(t, 234.6, 238) || t > 244.2, blink: (t * .45) % 1 < .05 && t < 238 };
    if (t > 238 && t < VIE.IDEA) Object.assign(look, { blink: (t * 1.1) % 1 < .5, tired: false });
    return { x: TV.x, y: t > 244.2 ? hop(seg(t, 244.2, 244.6), 10) : 0, z: TV.z, f: { ...f, ...look } }; }
  if (t < VIE.UP) { const u = eio(seg(t, VIE.FALL, VIE.FALL + .6)); return { x: TV.x - 34 * u, y: hop(Math.min(1, u * 2), 14) * (u < .5 ? 1 : 0), z: TV.z, f: { ...f, love: t > VIE.FALL + .7, blush: true, wide: t < VIE.FALL + .7 }, rot: -1.5 * u, lie: true }; }
  if (t < VIE.UP + .6) { const u = eio(seg(t, VIE.UP, VIE.UP + .6)); return { x: TV.x - 34 * (1 - u), y: hop(u, 22), z: TV.z, f: { ...f, happy: true, blush: true }, rot: -1.5 * (1 - u) }; }
  if (t < VIE.WALK[0]) return { x: TV.x, y: 0, z: TV.z, f: { ...f, happy: true, blush: true, blink: (t * .5) % 1 < .05 } };
  /* al Kronotek: por delante de la cama hasta la mesita */
  const P = [[VIE.WALK[0], TV.x, TV.z], [254.8, 150, 572], [VIE.WALK[1], -440, 572]], R = route(t, P);
  if (t < VIE.WALK[1]) return { x: R.x, y: 0, z: R.z, f: { ...f, happy: true, ...walk(t, .3) }, walk: true, flip: true };
  return { x: -440, y: 0, z: 572, f: { ...f, happy: true, blush: t > 261, blink: (t * .45) % 1 < .05 }, flip: true };
}
/* los vasos que aparecen en fila (el lunes pierde la tapa; el martes lleva el corazón corrido) */
function cupsVie(t) {
  const L = []; for (let i = 0; i < 4; i++) { const t0 = VIE.CUPS[i]; if (t < t0) continue; L.push({ x: CUPX[i], z: CUPZ, heart: i === 1, lid: !(i === 0 && t > VIE.LID) }); }
  return L;
}
/* la tapa del lunes salta y cae de canto al escritorio */
function lidPop(t) {
  const a = t - VIE.LID; if (a < 0) return; const u = clamp(a / .5), x = CUPX[0] - 24 * u, y = DSK.top - 26 - hop(u, 22) + 26 * u, z = CUPZ - 6;
  const p = PJ(x, y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u * 1.4); ctx.fillStyle = 'rgb(40,36,40)'; ctx.fillRect(-10 * s, -2 * s, 20 * s, 3.4 * s); ctx.fillRect(-6.5 * s, -4 * s, 13 * s, 2.4 * s); ctx.restore();
}
const lampVie = t => t < VIE.IDEA ? 1 : t < VIE.IDEA + 1 ? (hsh(Math.floor(t * 13), 5) > .45 ? 1.25 : .12) : 1.15;
function camVie(t, B) {
  const desk = fr(370, 700, 2.0, -70, 30), close = fr(TV.x, TV.z, 2.8, -52, 30, 40);
  if (t < 207.6) return camKeys(t, [[VIE.A, { x: 330, y: -150, zoom: 1.05, ty: 34 }], [207.6, { x: 300, y: -150, zoom: 1.2, ty: 40 }]]);
  if (t < VIE.LID) return camKeys(t, [[207.6, desk], [VIE.LID, { ...desk, zoom: desk.zoom * 1.08, ty: desk.ty * 1.08 }]]);
  if (t < 238.0) return camKeys(t, [[VIE.LID, close], [238.0, { ...close, zoom: close.zoom * 1.05, ty: close.ty * 1.05 }]]);
  if (t < VIE.FALL - .2) return camKeys(t, [[238.0, fr(330, 704, 2.3, -70, 20)], [VIE.FALL - .2, fr(330, 704, 2.7, -70, 20)]]);
  if (t < VIE.WALK[0]) return camKeys(t, [[VIE.FALL - .2, desk], [VIE.WALK[0], { ...desk, x: 330 }]]);
  if (t < VIE.CLOCK[0]) return { x: Math.max(-300, B.x + 60), y: -150, zoom: 1.25, ty: 46 };
  if (t < VIE.CLOCK[1]) return camKeys(t, [[VIE.CLOCK[0], { x: -502, y: -70, zoom: 4.1, ty: 10 }], [VIE.CLOCK[1], { x: -502, y: -70, zoom: 4.4, ty: 10 }]]);
  return camKeys(t, [[VIE.CLOCK[1], fr(-460, 600, 1.9, -60, 30)], [VIE.END + 1, fr(-460, 600, 1.7, -60, 30)]]);
}
function sceneVie(t) {
  if (win(t, VIE.INS1[0], VIE.INS1[1])) { latte(t, { u: 1, paper: true, dried: true }); postFx(t, { tone: [214, 214, 255], vig: .5 }); return; }
  if (win(t, VIE.INS2[0], VIE.INS2[1])) { vasoEscrito(t, { u: 1, smear: 1 }); grade([170, 176, 236]); postFx(t, { tone: [214, 214, 255], vig: .5 }); return; }
  if (win(t, VIE.INS3[0], VIE.INS3[1])) { servilleta(t, { u: seg(t, VIE.NAP[0], VIE.NAP[1]) }); postFx(t, { tone: [230, 226, 255], vig: .5 }); return; }
  const B = teoVie(t), set = t >= VIE.SET;
  sceneEstudioN(t, camVie(t, B), {
    lamp: lampVie(t), cups: cupsVie(t), clock: set ? '06:30' : t > 252 ? '23:16' : t > 230 ? '23:14' : '23:12', clockBlink: !set || Math.floor(t * 2) % 2 === 0, alarm: set,
    items: put_ => { put_(CUPZ - 7, () => lidPop(t));
      if (!B.hide && !win(t, VIE.CLOCK[0], VIE.CLOCK[1])) { posMark('teo', B.x, B.y, B.z, 96); put_(B.z - .5, () => { pxShadow('teo', B.x, B.z, B.lie ? 0 : B.y, { w: B.lie ? 26 : 14 }); pxDraw('teo', B.f, B.x, B.y, B.z, { flip: B.flip, rot: B.rot }); }); } },
    after: t2 => { if (!B.hide) heartsUp(t2, TV.x - 30, 40, TV.z, VIE.FALL + .7, 2.6, 7, 1.1);
      if (win(t2, VIE.ECHO[0], VIE.ECHO[1])) grade(null, [36 * sm(seg(t2, VIE.ECHO[0], VIE.ECHO[0] + .5)) * (1 - sm(seg(t2, VIE.ECHO[1] - .5, VIE.ECHO[1]))), 8, 22]); },
  });
  if (t > VIE.FALL + .55 && t < VIE.FALL + 1.6) bigWord('¡PUM!', t, VIE.FALL + .55, VIE.FALL + 1.6, '#ffd84a', { y: .3, size: 60 });
}

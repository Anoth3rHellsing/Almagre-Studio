/* =====================================================================
   LICENCIA PARA GRAZNAR · EN EL CUARTEL: la misión (Rosa y la pantalla) y el laboratorio (la Tetera y los artilugios)
   ===================================================================== */
const SC2 = { A: 52.0, LAND: 55.4, MAP: 63.0, GRIS: 66.4, BEIGE: 70.6, ALERT: 82.4, LAB: 86.0, HOP: [91.6, 92.0], BOOM: 92.8, CLEAN: 100.4, THROW: [104.4, 106.6], HIT: 105.5, END: 112.0 };
const ROSA = { x: -150, z: 760 }, TET = { x: 470, z: 744 };
function ramiroCu(t) {
  const base = { spy: true, feet: true };
  if (t < SC2.LAND) { const u = eio(seg(t, SC2.A, SC2.LAND)); return { x: CU.TUBE.x, y: lerp(300, 0, u), z: CU.TUBE.z, f: { ...base, wide: true }, inTube: true }; }
  if (t < 57.6) { const u = seg(t, 55.8, 57.6); return { x: lerp(CU.TUBE.x, -330, u), y: 0, z: lerp(CU.TUBE.z, 660, u), f: { ...base, ...(u > 0 && u < 1 ? waddle(t) : {}) } }; }
  if (t < SC2.LAB) return { x: -330, y: 0, z: 660, f: { ...base, shades: t > 78.6, blink: (t * .5) % 1 < .05 }, flip: false };
  /* en el laboratorio */
  const lab = { x: 320, y: 0, z: 612 };
  if (t < SC2.HOP[0]) return { ...lab, f: { ...base, blink: (t * .5) % 1 < .05 } };
  if (t < SC2.HOP[1]) { const u = seg(t, SC2.HOP[0], SC2.HOP[1]); return { x: lerp(320, 312, u), y: lerp(0, 42, u) + hop(u, 30), z: lerp(612, 690, u), f: { ...base, step: 1 } }; }
  const soot = t > SC2.BOOM && t < SC2.CLEAN, onTable = t < 97.0;
  if (onTable) return { x: 312, y: 42, z: 690, f: { ...base, wide: t > SC2.BOOM && t < 94, blink: t > 94 && (t * .5) % 1 < .1 }, soot };
  if (t < 97.5) { const u = seg(t, 97.0, 97.5); return { x: 312, y: lerp(42, 0, u) + hop(u, 20), z: lerp(690, 612, u), f: { ...base }, soot }; }
  const noHat = win(t, SC2.THROW[0], SC2.THROW[1]);
  return { ...lab, f: { ...base, nohat: noHat, chop: win(t, SC2.THROW[0] - .2, SC2.THROW[0] + .3), shades: t > 107.6, blink: (t * .5) % 1 < .05 }, soot };
}
const hatPos = t => boomerang(seg(t, SC2.THROW[0], SC2.THROW[1]), [320, -54, 612], [CU.LAMP.x, CU.LAMP.y + 10, CU.LAMP.z], 50);
const lampAng = t => t < SC2.HIT ? Math.sin(t * .8) * .03 : .45 * Math.sin((t - SC2.HIT) * 4.2) * Math.exp(-(t - SC2.HIT) * .6);
function screenAt(t) { return t < SC2.MAP ? 'logo' : t < SC2.GRIS ? 'mapa' : t < SC2.BEIGE ? 'grises' : t < SC2.ALERT ? 'beige' : 'alerta'; }
function camCu(t) {
  const two = fr(-240, 700, 2.0, -60, 30), rosa = fr(ROSA.x, ROSA.z, 2.6, -48, 30, -40), duck = fr(-330, 660, 3.0, -22, 20, 10), scr = fr(-20, CU.ZB, 1.5, -200, -10), lab = fr(400, 680, 2.2, -36, 30), labW = fr(250, 660, 1.25, -130, 0);
  if (t < SC2.LAND + .4) return camKeys(t, [[SC2.A, fr(CU.TUBE.x, CU.TUBE.z, 1.5, -150, 0, 120)], [SC2.LAND + .4, fr(CU.TUBE.x, CU.TUBE.z, 1.8, -40, 30, 140)]]);
  if (t < 58.2) return camKeys(t, [[SC2.LAND + .4, { x: -200, y: -150, zoom: 1.0, ty: 20 }], [58.2, two]]);
  if (t < 60.6) return duck;
  if (t < SC2.MAP) return rosa;
  if (t < 79.0) return camKeys(t, [[SC2.MAP, scr], [79.0, push(scr, 1.08)]]);
  if (t < 82.4) return push(duck, 1.1);
  if (t < SC2.LAB) return rosa;
  if (t < 91.6) return lab;
  if (t < 95.4) return push(lab, 1.15);
  if (t < 97.2) return fr(TET.x, TET.z, 2.6, -40, 30, -20);
  if (t < 104.4) return lab;
  if (t < 107.4) return labW;
  return camKeys(t, [[107.4, lab], [SC2.END, push(lab, 1.1)]]);
}
function sceneCu(t) {
  SOL.on = 0; camSet(camCu(t)); fill('#0c1414');
  const R = ramiroCu(t), rosaF = { blink: (t * .4) % 1 < .05, happy: win(t, 60.6, 63), wide: win(t, 79, 82.4) }, tetF = { blink: (t * .35) % 1 < .05, wide: win(t, SC2.BOOM, 94.6), happy: win(t, 100.6, 111) };
  drawCuartel(t, { screen: screenAt, lampAng, lab: { noUmb: false },
    items: (put_) => {
      put_(ROSA.z, () => { pxShadow('rosa', ROSA.x, ROSA.z, 0); pxDraw('rosa', rosaF, ROSA.x, 0, ROSA.z, { flip: true }); posMark('rosa', ROSA.x, 0, ROSA.z, 96); });
      put_(TET.z, () => { pxShadow('tetera', TET.x, TET.z, 0); pxDraw('tetera', tetF, TET.x, 0, TET.z, { flip: true }); posMark('tetera', TET.x, 0, TET.z, 67); });
      put_(R.z - .5, () => { if (!R.inTube) pxShadow('ramiro', R.x, R.z, R.y, { w: 12 });
        if (R.soot) { const c = pxCell('ramiro', R.z), [fx, fy] = pxFoot(R.x, R.y, R.z); pxBlit(sootCanvas('ramiro', R.f), fx, fy, c, { flip: R.flip }); for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .5 * (1 - ph); ctx.fillStyle = 'rgb(80,76,74)'; ctx.beginPath(); ctx.arc(fx + (i - 1) * 5 * c, fy - (22 + ph * 12) * c, (2 + ph * 3) * c, 0, TAU); ctx.fill(); ctx.restore(); T0(); } }
        else pxDraw('ramiro', R.f, R.x, R.y, R.z, { flip: R.flip });
        posMark('ramiro', R.x, R.y, R.z, 40); });
    },
    fx: t2 => {
      crumbPuff(t2, 312, 42, 690, t2 - SC2.BOOM);
      if (win(t2, SC2.THROW[0], SC2.THROW[1])) { const [x, y, z] = hatPos(t2), p = toPx(PJ(x, y, z)); fedoraPx(p[0], p[1], 16 * PS(z) * U, t2 * 18); }
      if (win(t2, SC2.HIT, SC2.HIT + .4)) { const p = toPx(PJ(CU.LAMP.x, CU.LAMP.y, CU.LAMP.z)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(CU.LAMP.z) * U)), t2 - SC2.HIT, 10, 7, [[255, 240, 180], [255, 200, 120]], 10, 10, .5); }
    } });
  grade([214, 236, 236]); postFx(t, { tone: [224, 246, 240], vig: .66 });
  bigWord('¡PUM!', t, SC2.BOOM, SC2.BOOM + 1.0, '#ffd84a', { y: .3, size: 60 });
  bigWord('¡CLONC!', t, SC2.HIT, SC2.HIT + .9, '#f3ead6', { y: .28, dx: -.18, size: 70 });
}

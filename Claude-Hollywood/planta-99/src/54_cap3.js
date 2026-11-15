/* =====================================================================
   PLANTA 99 · CAPÍTULO 3/4: EL AGUA (2:02–3:02)
   Ramiro sale a flote («Soy un pato») y el agua lo sube como un ascensor hasta la 66, con un patito de goma. La zona exprés: tres
   cabinas que suben y bajan a lo loco y Ramiro que salta de techo en techo hasta la 99. La puerta de arriba: Botones a contraluz,
   «Última parada», y la repisa se abre bajo sus pies.
   ===================================================================== */
const C3 = { A: 122.0, POP: [125.0, 126.4], RISE: [129.8, 143.0], PAT: [132.0, 140.0], STOP: 143.0, HOP: [145.6, 146.4], EXP: 146.6, FROG: 151.0,
  J: [[151.8, 152.3], [156.0, 156.5], [160.4, 161.2], [165.8, 166.4]], TOP: [172.4, 172.9], DOOR: [173.0, 174.0], DING: 178.4, DROP: 179.2, FREEZE: 179.62, CONT: 179.62, END: 182.0 };
const roofX = i => HQ.XL[i] + (i === 2 ? -30 : 30);
/* el nivel del agua (planta) */
function aguaC3(t) { if (t < C3.POP[0]) return lerp(39.4, 40.0, seg(t, C3.A, C3.POP[0])); if (t < C3.RISE[0]) return lerp(40.0, 40.4, seg(t, C3.POP[0], C3.RISE[0])); return lerp(40.4, 66, eio(seg(t, ...C3.RISE))); }
/* las tres cabinas exprés: planta del suelo de la cabina por tramos [t, planta] (suave entre claves) */
const XC_KEYS = [
  [[140, 58], [151.0, 60.6], [152.0, 65.37], [156.0, 73.37], [156.8, 73.37], [159.4, 61], [161.2, 66], [166.1, 91.6], [172.4, 98.37], [173.4, 98.37], [175.6, 84]],
  [[140, 71], [151.0, 64], [155.4, 71.0], [156.2, 73.4], [160.4, 82.0], [161.6, 82.0], [165.0, 72]],
  [[140, 88], [151.0, 76], [158.0, 72.6], [161.2, 83.2], [165.8, 91.6], [166.2, 91.6], [168.6, 71]] ];
function xcFloor(i, t) { const K = XC_KEYS[i]; if (t <= K[0][0]) return K[0][1]; for (let k = 0; k < K.length - 1; k++) { const [a, A] = K[k], [b, B] = K[k + 1]; if (t < b) return lerp(A, B, i === 1 && k === 3 ? seg(t, a, b) : eio(seg(t, a, b))); } return K[K.length - 1][1]; }
const xcRoof = (i, t) => floorY(xcFloor(i, t)) - HQ.XCAB.h;
/* Ramiro en el capítulo 3 */
function ramC3(t) {
  const L = floorY(aguaC3(t));
  if (t < C3.POP[0]) return { x: HQ.LAD.x + 30 + Math.sin(t * 1.3) * 12, y: floorY(38.9) + 40, z: 860, f: { feet: false, shades: false, blink: true }, rot: (t - C3.A) * 1.2 + 4, flip: true };
  if (t < C3.POP[1]) { const u = seg(t, ...C3.POP); return { x: lerp(HQ.LAD.x + 30, -40, u), y: lerp(floorY(38.9) + 40, L + 16, easeOut(u)) - hop(u, 30), z: lerp(860, 800, u), f: { feet: false, shades: false, wide: true }, flip: true, rot: (1 - u) * 1.4 }; }
  if (t < C3.STOP + 2.6) return { x: -40 + Math.sin(t * .6) * 18, y: L + 16 + Math.sin(t * 2.2) * 2, z: 800, f: { feet: false, shades: t > 128.2, blink: blinkAt(t, 5) }, flip: Math.sin(t * .25) > .6, rot: Math.sin(t * 1.1) * .06 };
  if (t < C3.HOP[1]) { const u = seg(t, ...C3.HOP); return { x: lerp(-40, 0, u), y: lerp(L + 16, floorY(66), u) - hop(u, 70), z: lerp(800, 888, u), f: { flap: Math.floor(t * 16) % 2 }, flip: false }; }
  const J = C3.J;
  if (t < J[0][0]) return { x: 0, y: floorY(66), z: 888, f: { angry: t > 149 }, flip: false };
  const jump = (k, xa, ya, za, xb, ib) => { const u = seg(t, ...J[k]); return { x: lerp(xa, xb, sm(u)), y: lerp(ya, xcRoof(ib, t), u) - hop(u, 80), z: lerp(za, 780, u), f: { flap: Math.floor(t * 16) % 2, wide: true }, flip: xb < xa }; };
  if (t < J[0][1]) return jump(0, 0, floorY(66), 888, roofX(0), 0);
  if (t < J[1][0]) return { x: roofX(0), y: xcRoof(0, t), z: 780, f: { shades: true }, flip: false };
  if (t < J[1][1]) return jump(1, roofX(0), xcRoof(0, J[1][0]), 780, roofX(1), 1);
  if (t < J[2][0]) return { x: roofX(1), y: xcRoof(1, t), z: 780, f: { shades: true }, flip: false };
  if (t < J[2][1]) { const u = seg(t, ...J[2]), ya = xcRoof(1, J[2][0]); return { x: lerp(roofX(1), roofX(2), u), y: lerp(ya, xcRoof(2, t), u) - hop(u, 160), z: 780, f: { flap: Math.floor(t * 16) % 2, wide: true }, flip: false, rot: Math.sin(u * PI) * .5 }; }
  if (t < J[3][0]) return { x: roofX(2), y: xcRoof(2, t), z: 780, f: { shades: true }, flip: true };
  if (t < J[3][1]) return jump(3, roofX(2), xcRoof(2, J[3][0]), 780, roofX(0), 0);
  if (t < C3.TOP[0]) return { x: roofX(0), y: xcRoof(0, t), z: 780, f: { shades: true }, flip: false };
  if (t < C3.TOP[1]) { const u = seg(t, ...C3.TOP); return { x: lerp(roofX(0), HQ.XL[0], u), y: lerp(xcRoof(0, C3.TOP[0]), floorY(99), u) - hop(u, 40), z: lerp(780, 888, u), f: {}, flip: false }; }
  if (t < C3.DROP) return { x: HQ.XL[0], y: floorY(99), z: 888, f: { shades: t < C3.DOOR[0] + .6, wide: t > C3.DOOR[0] + .6 }, flip: false };
  const d = t - C3.DROP; return { x: HQ.XL[0], y: floorY(99) + 300 * d * d, z: 888, f: { shades: false, wide: true, hang: true }, flip: false };
}
function sceneC3(t0) {
  const t = t0 >= C3.CONT ? C3.FREEZE : t0, R = ramC3(t), L = aguaC3(t), exp = t > C3.EXP;
  let cam;
  if (t < C3.POP[1]) cam = cEnc(-50, 860, 2.0, R.y - 20, 60, 0, R.y - 30);
  else if (t < C3.EXP) cam = cEnc(-30, 800, t < C3.RISE[0] ? 2.4 : 1.7, floorY(aguaC3(t)) - 10, 160, 0, floorY(aguaC3(t)) - 110);
  else if (t < C3.FROG) cam = camKeys(t, [[C3.EXP, cEnc(0, 800, 2.0, floorY(66) - 40, 200, 0, floorY(66) - 120)], [C3.FROG, cEnc(0, 800, 1.05, floorY(66) - 300, 260, 0, floorY(66) - 400)]]);
  else if (t < C3.TOP[1]) cam = cEnc(0, 800, 1.45, R.y - 60, 180, 0, R.y - 200);
  else cam = cEnc(-120, 888, 2.2, floorY(99) - 60, 220, 0, floorY(99) - 120);
  if (t > C3.J[2][0] - .1 && t < C3.J[2][0] + .4) cam = shake(cam, t, 1);
  camSet(cam);
  const pat = seg(t, ...C3.PAT);
  drawHueco(t, { cab: { y: 0, light: false }, cw: { y: floorY(33) }, dark: exp ? .25 : .45, water: L < 66.2 || !exp ? { level: floorY(Math.min(L, 66)), fall: 0 } : null,
    xcabs: exp || t > 140 ? HQ.XL.map((x, i) => ({ x, y: floorY(xcFloor(i, t)) })) : [],
    door: (n, i) => n === 99 && i === 0 ? seg(t, ...C3.DOOR) : 0,
    inside: (n, i, x0, x1, y0, y1, z) => { const c = silCanvas('botones', { angry: true }, 'rgb(30,20,26)'), cell = pxCell('botones', z, 2.3), [fx, fy] = pxFoot(-110, 0 - floorY(99), z + 300); pxBlit(c, fx, fy, cell, {});
      const p = PJ(x0, y0, z), q = PJ(x1, y1, z); for (const dx of [-14, 14]) { const e = PJ(-140 + dx, floorY(99) - 196, z + 280); ctx.fillStyle = 'rgba(255,190,60,.95)'; ctx.beginPath(); ctx.arc(e[0], e[1], 5 * PS(z + 280), 0, TAU); ctx.fill(); LGF(e[0], e[1], 30 * PS(z), '255,180,60', .7); }
      LGF((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 260 * PS(z), '255,200,140', .5); },
    eyes: () => 0, noLedge: (n, i) => n === 99 && i === 0 && t > C3.DROP,
    items: put_ => { ram(put_, t, { ...R.f }, R.x, R.y, R.z, { flip: R.flip, rot: R.rot });
      if (pat > 0 && pat < 1) put_(799, () => patito(lerp(-150, 20, pat), floorY(L) + 2, 790, t, 1.4)); } });
  if (t < C3.POP[0]) { bajoAgua(t, 1); burbujas(t, 1); }
  if (t > C3.RISE[0] + 1 && t < C3.STOP - .5) speedLines(t, .35, -1);
  bigW('¡PLOP!', t, C3.POP[0] + .7, C3.POP[0] + 1.6, '#9fe8ff', { y: .3, size: 60 });
  bigW('¡FRENAZO!', t, C3.J[2][0], C3.J[2][0] + 1.0, '#ffd84a', { y: .3, size: 62 });
  postFx(t, { tone: [236, 240, 250], vig: .55 });
  capTag(t0, C3.A, 3, 'El agua'); capCont(t0, C3.CONT, C3.END, 4, 'Planta 99');
}

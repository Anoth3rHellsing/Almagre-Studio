/* =====================================================================
   SOLO SE NADA DOS VECES · LA PLAZA MAYOR: el prólogo (02:14, el Barón seca la fuente) y el epílogo (08:00, vuelve el agua)
   ===================================================================== */
const P0 = { A: 0, HUM: 5.0, DOWN: [7.0, 10.0], BLAST: [16.2, 19.2], DRY: 18.6, LEAVE: [21.4, 24.4], WAKE: 22.6, BAL: 23.6, HOP: [25.6, 26.2], SUIT: 26.6, END: 30.0 };
const FUX = PZ.FU.x, FUZ = PZ.FU.z, DUCKP = { x: 70, z: 960 };
/* la altura del agua del pilón (la misma cuenta que plazaFountain) y el pato que flota o descansa en el fondo */
const fuWaterY = w => PZ.FU.h - 12 + 10 * w;
function duckFountain(t, x, z, w, f, o = {}) {
  const c = elencoCanvas('ramiro', f), cell = pxCell('ramiro', z);
  if (w > .05) { const [fx, fy] = pxFoot(x, fuWaterY(w) - 5 + Math.sin(t * 2.2) * .8, z); pxBlit(c, fx, fy, cell, { crop: c.height - 2, flip: o.flip }); }
  else { const [fx, fy] = pxFoot(x, PZ.FU.h - 10 + (o.y ?? 0), z); pxBlit(c, fx, fy, cell, { flip: o.flip }); }
  posMark('ramiro', x, PZ.FU.h, z, 40);
}
/* «Z» de dormir que suben */
function zzz(t, x, y, z) { const p = toPx(PJ(x, -y, z)), c = Math.max(2, Math.round(PS(z) * U * 2.4)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 3; i++) { const ph = (t * .45 + i / 3) % 1; ctx.globalAlpha = Math.sin(ph * PI); pxText(ctx, 'z', p[0] + ph * 12 * c, p[1] - ph * 22 * c, c * (1 + ph * .5) | 0, '#f3ead6'); } ctx.restore(); T0(); }
const fountainW = t => t < P0.BLAST[0] ? 1 : 1 - sm(seg(t, P0.BLAST[0] + .3, P0.DRY));
function baronPro(t) {
  if (t < P0.DOWN[0]) return null;
  if (t < P0.DOWN[1]) { const u = eio(seg(t, P0.DOWN[0], P0.DOWN[1])); return { x: lerp(-360, -80, u), y: lerp(1500, 330, u), z: FUZ - 20, f: {}, jet: .4 }; }
  if (t < P0.LEAVE[0]) { const bl = win(t, P0.BLAST[0], P0.BLAST[1]); return { x: -80, y: 330, z: FUZ - 20, f: { angry: t < P0.BLAST[0] && t > 10.2, blow: bl, laugh: win(t, 19.6, 21.4) }, jet: bl ? 1 : .4, blast: bl }; }
  const u = seg(t, P0.LEAVE[0], P0.LEAVE[1]); return { x: lerp(-80, 1400, eio(u)), y: lerp(330, 1500, u * u), z: FUZ - 20, f: { laugh: true }, jet: .6 };
}
function ramiroPro2(t) {
  if (t < P0.HOP[0]) return { fountain: true, f: { blink: t < P0.WAKE, wide: win(t, P0.WAKE, P0.WAKE + 2.4) }, y: t > P0.DRY && t < P0.DRY + .25 ? hop(seg(t, P0.DRY, P0.DRY + .25), 6) : 0 };
  if (t < P0.HOP[1]) { const u = seg(t, P0.HOP[0], P0.HOP[1]); return { x: lerp(DUCKP.x, 150, u), y: lerp(PZ.FU.h - 10, 0, u) + hop(u, 40), z: lerp(DUCKP.z, 740, u), f: {} }; }
  return { x: 150, y: 0, z: 740, f: t < P0.SUIT ? { blink: (t * .5) % 1 < .05 } : { spy: true, feet: true, shades: t > 27.2 }, flip: true };
}
function camPro2(t) {
  const wide = fr(0, 1300, .78, -420, 30), duck = fr(DUCKP.x, DUCKP.z, 3.4, -60, 70), bar = fr(0, FUZ, 1.25, -260, 0), barC = fr(-80, FUZ - 20, 2.4, -380, 30), bal = fr(0, PZ.BAL.z0 + 26, 4.6, -700, 60), out = fr(150, 740, 2.8, -40, 40, -40);
  if (t < 4.6) return camKeys(t, [[0, wide], [4.6, push(wide, 1.15)]]);
  if (t < P0.DOWN[0]) return camKeys(t, [[4.6, duck], [P0.DOWN[0], push(duck, 1.06)]]);
  if (t < 10.2) return bar;
  if (t < 13.4) return barC;
  if (t < 15.0) return push(duck, 1.1);
  if (t < P0.BLAST[0]) return push(barC, 1.08);
  if (t < P0.BLAST[1] + .6) return shake(bar, t, .6);
  if (t < 21.4) return barC;
  if (t < P0.WAKE) return bar;
  if (t < P0.BAL) return duck;
  if (t < P0.HOP[0]) return bal;
  return camKeys(t, [[P0.HOP[0], push(out, .8)], [P0.END, out]]);
}
function scenePlazaPro(t) {
  SOL.on = 0; camSet(camPro2(t)); fill('#0b0d1c');
  const w = fountainW(t), B = baronPro(t), R = ramiroPro2(t), prosp = t > P0.BAL - .4;
  drawPlaza(t, { ren: 1, water: w, night: 1, lit: .25, hour: 2.23,
    balcony: () => { if (!prosp) return; const z = PZ.BAL.z0 + 26, x = lerp(-60, 0, seg(t, P0.BAL - .4, P0.BAL + .4)); const lp = PJ(x, -760, z); LGT(lp[0], lp[1], 300 * PS(z), '255,200,130', .9); pxDraw('prospero', { wide: t < 26, blink: blinkAt(t, 3) }, x, 640, z); posMark('prospero', x, 640, z, 110); },
    items: put_ => {
      if (R.fountain) put_(DUCKP.z, () => { duckFountain(t, DUCKP.x, DUCKP.z, w, R.f, { y: R.y }); if (t < P0.WAKE) zzz(t, DUCKP.x + 20, PZ.FU.h + 40, DUCKP.z); });
      else put_(R.z, () => { pxShadow('ramiro', R.x, R.z, R.y, { w: 12 }); pxDraw('ramiro', R.f, R.x, R.y, R.z, { flip: R.flip }); posMark('ramiro', R.x, R.y, R.z, 40);
        if (win(t, P0.SUIT, P0.SUIT + .6)) { const [fx, fy] = pxFoot(R.x, R.y + 20, R.z); pxBurst(fx, fy, pxCell('ramiro', R.z), t - P0.SUIT, 14, 5, [[230, 220, 200], [196, 164, 112]], 12, 10, .6); } });
      if (B) put_(B.z, () => baronDraw(t, B.x, B.y, B.z, B.f, { jet: B.jet, jetLen: B.blast ? 400 : 160, shadow: false }));
    },
    fx: () => { if (B && B.blast) { const p = toPx(PJ(FUX, -60, FUZ)); steamPuffs(t, p[0], p[1], 220 * PS(FUZ) * U, 1, { n: 30, rise: 2 }); }
      if (t > P0.BLAST[1] && t < P0.BLAST[1] + 3) { const p = toPx(PJ(FUX, -200, FUZ)); steamPuffs(t, p[0], p[1], 260 * PS(FUZ) * U, 1 - seg(t, P0.BLAST[1], P0.BLAST[1] + 3), { n: 20, rise: 2.6 }); } } });
  postFx(t, { tone: [214, 222, 255], vig: .66 });
  bigWord('¡FSSSSH!', t, P0.BLAST[0] + .1, P0.BLAST[0] + 1.4, '#ffb070', { y: .22, size: 62 });
  bigWord('¡PLOF!', t, P0.DRY, P0.DRY + .8, '#f3ead6', { y: .3, size: 80, dx: .1 });
}
/* =========================== EPÍLOGO =========================== */
const EP = { A: 324.0, RAIN: [324, 330.6], BOW: 330.0, WINK: 346.6, END: 352.0 };
const POLE = { x: -1350, z: 720 };
const EP_GENTE = [['clemencia', -880, 820, {}], ['bruno', -1620, 700, {}], ['lucia', 620, 1260, {}], ['mateo', 1250, 1180, {}], ['ines', -1450, 1180, {}], ['nora', 1780, 920, {}], ['anselmo', -1700, 900, {}], ['carmen', 1650, 1240, {}]];
function camEpi2(t) {
  const wide = fr(0, 1200, .85, -380, 30), pros = fr(-150, 760, 2.2, -90, 40, 60), cart = fr(1440, 770, 2.0, -130, 30), pole = fr(POLE.x + 40, POLE.z, 1.6, -150, 20), duck = fr(60, 980, 3.0, -60, 60, -20), two = fr(-60, 880, 1.8, -90, 40);
  if (t < 329.6) return camKeys(t, [[EP.A, push(wide, .95)], [329.6, wide]]);
  if (t < 333.8) return camKeys(t, [[329.6, cart], [333.8, push(cart, 1.06)]]);
  if (t < 339.2) return camKeys(t, [[333.8, pole], [339.2, push(pole, 1.08)]]);
  if (t < 341.6) return two;
  if (t < 346.2) return camKeys(t, [[341.6, duck], [346.2, push(duck, 1.1)]]);
  return camKeys(t, [[346.2, push(duck, 1.12)], [EP.END, wide]]);
}
function rainbow(t, a) {
  if (a < .01) return; const c = toPx(PJ(CAM.x + 900, 400, 30000)), R = H * .9, hz = toPx(PJ(0, 0, 1e6))[1];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, hz); ctx.clip(); ctx.globalAlpha = a * .55; ctx.lineWidth = H * .022;
  ['rgb(236,80,90)', 'rgb(250,160,70)', 'rgb(250,220,90)', 'rgb(110,200,120)', 'rgb(90,160,236)', 'rgb(150,110,220)'].forEach((col, i) => { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(c[0], c[1], R - i * H * .022, PI, TAU); ctx.stroke(); });
  ctx.restore(); T0();
}
function sceneEpi2(t) {
  SOL.on = 0; camSet(camEpi2(t)); fill('#a8c4d8');
  const rain = 1 - sm(seg(t, 327.0, EP.RAIN[1])), bow = sm(seg(t, EP.BOW, EP.BOW + 3)), beat = t < 333;
  drawPlaza(t, { ren: 1, water: 1, night: 0, hour: 8,
    balcony: () => {},
    items: put_ => {
      put_(29000, () => rainbow(t, bow));
      gente(put_, t, EP_GENTE, { beat, bpm: 116, f: { happy: true } });
      /* Próspero con su familia */
      put_(760, () => { const f = { happy: true, sash: true, blink: blinkAt(t, 5), wide: win(t, 339.6, 341.6) }; pxShadow('prospero', -150, 760, 0); pxDraw('prospero', f, -150, beat ? Math.floor(t * 116 / 60) % 2 * 4 : 0, 760, { flip: false }); posMark('prospero', -150, 0, 760, 120); });
      /* el carrito de Beige */
      put_(760, () => { cartDraw(t, 1350, 760); grapitaPx(t, 1260, 160, 758, win(t, 330.6, 333)); });
      put_(790, () => { pxShadow('beige', 1550, 790, 0); pxDraw('beige', { party: true, laugh: win(t, 330.6, 333.4), blink: blinkAt(t, 9) }, 1550, 0, 790); posMark('beige', 1550, 0, 790, 120); });
      /* el secador público: poste, cartel y el Barón; Pipa se seca las manos; Bruno espera */
      put_(POLE.z, () => { const p = PJ(POLE.x + 34, 0, POLE.z), q = PJ(POLE.x + 34, -300, POLE.z), s = PS(POLE.z); ctx.fillStyle = 'rgb(90,94,104)'; ctx.fillRect(p[0] - 5 * s, q[1], 10 * s, p[1] - q[1]);
        const a = PJ(POLE.x - 80, -360, POLE.z), b = PJ(POLE.x + 150, -300, POLE.z); ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(60,90,150)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
        ctx.fillStyle = 'rgb(60,90,150)'; ctx.font = `${Math.max(4, 24 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SECADOR PÚBLICO · GRATIS', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 1 * s);
        const drying = win(t, 333.4, 337.8), jet = drying ? .8 : 0; baronDraw(t, POLE.x, 190, POLE.z - 2, { happy: true, blow: drying, laugh: win(t, 336.4, 338) }, { jet, jetLen: 130, still: true, shadow: false });
        const px = drying ? POLE.x : lerp(POLE.x - 260, POLE.x, seg(t, 332.4, 333.4)); pxDraw('pipa', { happy: true, blink: blinkAt(t, 2), legL: drying ? Math.floor(t * 6) % 2 : 0 }, t > 337.8 ? lerp(POLE.x, POLE.x + 300, seg(t, 337.8, 339)) : px, 0, POLE.z + 6); posMark('pipa', POLE.x, 0, POLE.z, 60);
        if (drying) { const [fx, fy] = pxFoot(POLE.x, 60, POLE.z + 6); steamPuffs(t, fx, fy, 22 * PS(POLE.z) * U, .5, { n: 6, rise: 2 }); } });
      /* Ramiro flota en la fuente, con gafas */
      put_(980, () => { const f = { spy: true, shades: true, blink: win(t, EP.WINK, EP.WINK + .7), quack: win(t, EP.WINK, EP.WINK + .5) }; duckFountain(t, 60, 980, 1, f, { flip: true }); });
    },
    fx: () => { rainScreen(t, rain * .8); } });
  postFx(t, { tone: [255, 246, 232], vig: .5 });
  if (t > EP.END - 1.6) fadeTo('#000', sm((t - (EP.END - 1.6)) / 1.6));
}

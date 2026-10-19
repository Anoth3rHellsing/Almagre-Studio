/* =====================================================================
   SOLO SE NADA DOS VECES · LA PLAYA (11:30): el carrito de Beige, el mar que se va, los helados derretidos y el patín;
   LA BAHÍA (18:20): la travesía en el patín de pedales hacia el Monte Toalla
   ===================================================================== */
const PL = { A: 109.5, IN: [112.5, 117.2], HUM: 134.6, TIDE: [135.0, 140.0], MELT: [137.0, 140.5], LOOK: 147.6, BOAT: 154.4, END: 157.5 };
const CART = { x: 300, z: 760 }, BEIGE_PL = { x: 470, z: 790 }, MONTE_PL = { x: -6000, z: 16000, k: 2.0 };
const PL_GENTE = [['lucia', 140, 700, { happy: true }], ['mateo', -1100, 1180, {}], ['ines', -1500, 900, {}], ['nora', 1300, 1000, {}], ['anselmo', 1700, 1250, {}], ['carmen', -600, 1350, {}], ['ivan', 2200, 820, {}]];
function ramiroPL(t) {
  const base = { spy: true, feet: true };
  if (t < PL.IN[0]) return { x: -1400, z: 720, f: base };
  if (t < PL.IN[1]) { const u = seg(t, PL.IN[0], PL.IN[1]); return { x: lerp(-1100, 60, u), z: 720, f: { ...base, ...waddle(t) } }; }
  return { x: 60, z: 720, f: { ...base, shades: !win(t, 119.6, 126.4), blink: blinkAt(t, 1), angry: win(t, 140.8, 147.6), wide: win(t, PL.TIDE[0], PL.TIDE[0] + 1.6) } };
}
function camPL(t) {
  const CZ = 440, wide = frz(200, 900, .42, -200, 40, 0, CZ), cart = frz(380, 780, .85, -110, 40, 0, CZ), two = frz(260, 760, .62, -80, 40, 0, CZ), duck = frz(60, 720, 1.2, -30, 30, 30, CZ), sea = { x: -3000, y: -150, z: CZ, zoom: .9, ty: 120 }, beige = frz(BEIGE_PL.x, BEIGE_PL.z, 1.05, -90, 40, -40, CZ), shore = { x: -120, y: -520, z: CZ, zoom: .8, ty: 330 };
  if (t < PL.IN[0]) return camKeys(t, [[PL.A, push(wide, .95)], [PL.IN[0], wide]]);
  if (t < 118.0) return camKeys(t, [[PL.IN[0], wide], [118.0, two]]);
  if (t < 120.6) return beige;
  if (t < 122.8) return duck;
  if (t < 126.6) return beige;
  if (t < 128.4) return push(duck, 1.1);
  if (t < PL.HUM) return camKeys(t, [[128.4, beige], [PL.HUM, push(beige, 1.1)]]);
  if (t < 136.0) return shake(two, t, .2);
  if (t < 138.4) return shake(camKeys(t, [[136.0, shore], [138.4, push(shore, .9)]]), t, .2);
  if (t < 140.8) return cart;
  if (t < 143.4) return push(beige, 1.12);
  if (t < 145.2) return push(duck, 1.15);
  if (t < PL.LOOK) return push(beige, 1.05);
  if (t < 152.6) return camKeys(t, [[PL.LOOK, two], [149.4, sea], [152.6, push(sea, 1.06)]]);
  return camKeys(t, [[152.6, two], [PL.END, push(two, 1.06)]]);
}
function scenePlaya(t) {
  SOL.on = 0; camSet(camPL(t)); fill('#bcdcf0');
  const R = ramiroPL(t), tide = sm(seg(t, PL.TIDE[0], PL.TIDE[1])), melt = seg(t, PL.MELT[0], PL.MELT[1]), hot = win(t, PL.HUM, 141);
  drawPlaya(t, { ren: 1, sunset: 0, tide,
    items: put_ => {
      put_(MONTE_PL.z, () => bill(NX.monte, MONTE_PL.x, 0, MONTE_PL.z, { k: MONTE_PL.k }));
      gente(put_, t, PL_GENTE.map(([id, x, z, f]) => [id, id === 'lucia' ? (t < 116.4 ? 140 : lerp(140, -700, seg(t, 116.4, 119.6))) : x, z, { ...f, wide: win(t, PL.TIDE[0], 142), mark: id === 'mateo' || id === 'lucia' ? 60 : 0, flip: id === 'lucia' && t > 116.4 ? true : undefined }]), {});
      put_(CART.z, () => { cartDraw(t, CART.x, CART.z, { melt }); grapitaPx(t, CART.x - 80, 160, CART.z - 4, win(t, 112.8, 115.6) || win(t, 138.6, 140)); });
      put_(BEIGE_PL.z, () => { const f = { party: true, laugh: win(t, 112.8, 115.6) || win(t, 118.2, 120.4) || win(t, 122.8, 126), wide: win(t, 128.4, 131.4) || win(t, PL.TIDE[0], 140.6), angry: win(t, 140.8, 147.6), blink: blinkAt(t, 9) };
        pxShadow('beige', BEIGE_PL.x, BEIGE_PL.z, 0); pxDraw('beige', f, BEIGE_PL.x, 0, BEIGE_PL.z); posMark('beige', BEIGE_PL.x, 0, BEIGE_PL.z, 120); });
      put_(R.z, () => { pxShadow('ramiro', R.x, R.z, 0, { w: 12 }); pxDraw('ramiro', R.f, R.x, 0, R.z); posMark('ramiro', R.x, 0, R.z, 40); });
      /* el patín, varado donde estaba la orilla */
      if (t > 150) put_(1650, () => pedaloDraw(t, -500, 1650, {}));
    },
    fx: () => {
      /* el aire caliente: ondas de calor sobre el mar y vapor en el horizonte */
      if (hot) { const k = Math.min(1, (t - PL.HUM) / .8) * Math.min(1, (141 - t) / 1); const p = toPx(PJ(CAM.x, 0, 9000)); steamPuffs(t, p[0], p[1], W * .2, k, { n: 26, rise: 1.2 });
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 10; i++) { const y = H * (.15 + i * .07), ph = t * 3 + i; ctx.strokeStyle = `rgba(255,236,200,${.18 * k})`; ctx.lineWidth = 2 * U; ctx.beginPath(); for (let x = 0; x <= W; x += 20 * U) ctx.lineTo(x, y + Math.sin(x * .01 + ph) * 6 * U); ctx.stroke(); } ctx.restore(); T0(); }
      monteSteam(t, MONTE_PL.x, MONTE_PL.z, .8, MONTE_PL.k);
    } });
  postFx(t, { tone: [255, 250, 236], vig: .45 });
  bigWord('¡FSSSSH!', t, PL.TIDE[0], PL.TIDE[0] + 1.4, '#ffb070', { y: .2, size: 60 });
}
/* =========================== LA BAHÍA =========================== */
const BA = { A: 157.5, WIDE: 169.6, END: 176.0 };
const MONTE_BA = { x: 2600, z: 12000 };
function boatPath(t) { const u = seg(t, BA.A, BA.END); return { x: lerp(-700, 700, u), z: 900 + u * 200 }; }
function camBA(t) {
  const P = boatPath(t), close = fr(P.x + 20, P.z, 2.2, -110, 60), two = fr(P.x - 20, P.z, 1.5, -100, 60), wide = { x: 1400, y: -260, z: 0, zoom: .95, ty: -40 };
  if (t < 160.6) return camKeys(t, [[BA.A, push(wide, .9)], [160.6, two]]);
  if (t < BA.WIDE) return close;
  return camKeys(t, [[BA.WIDE, two], [BA.END, wide]]);
}
function sceneBahia(t) {
  SOL.on = 0; camSet(camBA(t)); fill('#ffc890');
  const P = boatPath(t), ped = (t - BA.A) * 1.4;
  lightsBegin(); T0();
  const { sx } = sunsetSky(t); seaPlane(t, sx);
  bill(NX.monte, MONTE_BA.x, 0, MONTE_BA.z, { k: 1.1 });
  flush();
  monteSteam(t, MONTE_BA.x, MONTE_BA.z, .9, 1.1);
  put(P.z, () => { pedaloDraw(t, P.x, P.z, { pedal: ped, wake: true });
    const bob = Math.sin(t * 2.2) * 3;
    pxDraw('beige', { party: true, legL: Math.floor(ped * 2) % 2, legR: 1 - Math.floor(ped * 2) % 2, blink: blinkAt(t, 9), laugh: win(t, 160.6, 162.6) || win(t, 166.2, 168) }, P.x - 120, -bob + 92, P.z + 4, { k: .9 }); posMark('beige', P.x - 120, 92, P.z, 110);
    pxDraw('ramiro', { spy: true, feet: true, shades: true, blink: blinkAt(t, 1) }, P.x + 10, -bob + 92, P.z + 2); posMark('ramiro', P.x + 10, 92, P.z, 40); });
  flush();
  lightsComp(0);
  postFx(t, { tone: [255, 236, 214], vig: .55 });
}

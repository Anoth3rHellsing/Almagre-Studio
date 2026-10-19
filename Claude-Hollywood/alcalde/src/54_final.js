/* =====================================================================
   UN ALCALDE DE COPA · ACTOS III Y IV: el invernadero, la inauguración (el sombrero vuela), la noche
   ===================================================================== */
const IN = { A: 232, DENTRO: 238, TRANS: [262, 282], END: 290 };
const IG = { A: 290, GUST: 300, FLY: [303, 312], SOLO: [312, 322], VUELVE: 322, PONE: 338, END: 352 };
const NO = { A: 352, END: 378 };
const FIN = { A: 378, END: 392 };
/* ---------- el invernadero por fuera ---------- */
function sceneInvExt(t) {
  SOL.on = 0; fill('#cfe0d8'); const GH = PK.GH, x0 = 6000;
  camSet(camKeys(t, [[IN.A, fr(x0, 700, .9, -260, 20)], [IN.DENTRO, push(fr(x0 + 200, 700, .9, -260, 20), 1.12)]]));
  const P = route(t, [[IN.A, x0 - 600, 600], [IN.DENTRO - .4, x0 + 260, 640]]);
  gente(put, t, [['prospero', P.x, P.z, { ...walk(t, .36), sash: true, wide: t > 235, mark: 180 }], ['pipa', P.x + 120, P.z + 10, { ...walk(t, .26), happy: true, mark: 62 }], ['clemencia', P.x - 130, P.z - 10, { ...walk(t, .36), mark: 80 }]], { f: {}, cx: 1e5 });
  drawParque(t, { teo: () => ({ hide: true }), duck: () => ({ x: -1e5, z: 860, f: {}, k: 1, bob: 0 }) });
  postFx(t, { tone: [246, 252, 236], vig: .55 });
}
/* ---------- dentro: Hortensia y la reserva ---------- */
function hortensiaRV(t) {
  if (t < IN.TRANS[0]) { const R = route(t, [[IN.DENTRO + 3, RSV.CORNER.x - 40, RSV.CORNER.z - 120], [IN.DENTRO + 5.4, 70, 860]]); return { x: R.x, z: R.z, f: { dirt: true, ...(R.moving ? walk(t, .3) : {}), wide: win(t, IN.DENTRO + 3, IN.DENTRO + 6), talk: win(t, 247, 249) || win(t, 252.6, 256), sad: win(t, 247, 252.6), happy: t > 258, blink: blinkAt(t, 16) }, flip: true }; }
  const R = route(t, [[IN.TRANS[0], 70, 860], [IN.TRANS[0] + 4, 0, 1200, 30], [IN.TRANS[1] - 2, 0, 1700, 30], [IN.END, 120, 2100]]); return { x: R.x, z: R.z, y: R.y, f: { happy: true, talk: win(t, 279.6, 282.4), blink: blinkAt(t, 16), ...(R.moving ? walk(t, .3) : {}) }, flip: R.dir < 0 };
}
function sceneReserva(t) {
  SOL.on = 0; fill('#cfe0d8');
  const ren = sm(seg(t, IN.TRANS[0] + 1, IN.TRANS[1] - 2)), H_ = hortensiaRV(t);
  const P = t < IN.TRANS[0] ? route(t, [[IN.DENTRO, 0, 260], [IN.DENTRO + 2.6, -70, 680]]) : route(t, [[IN.TRANS[0], -70, 680], [IN.END, -60, 1100]]);
  let cam;
  if (t < IN.DENTRO + 3) cam = { x: 0, y: -170, zoom: .8, ty: 90, z: -100 };
  else if (t < IN.TRANS[0]) cam = t < 250 ? fr(0, 780, 2.0, -80, 40) : t < 256 ? fr(H_.x, H_.z, 2.8, -50, 30) : fr(0, 780, 2.0, -80, 40);
  else if (t < IN.TRANS[1]) cam = camKeys(t, [[IN.TRANS[0], { x: 0, y: -260, zoom: .7, ty: 140, z: -200 }], [IN.TRANS[1], { x: 80, y: -200, zoom: .8, ty: 110, z: 200 }]]);
  else cam = camKeys(t, [[IN.TRANS[1], fr(H_.x, H_.z, 2.2, -60, 30)], [IN.END, { x: 0, y: -240, zoom: .75, ty: 120, z: 0 }]]);
  camSet(cam);
  drawReserva(t, { ren, items: put_ => {
    put_(P.z, () => { pxDraw('prospero', { sash: true, wide: win(t, IN.DENTRO + 3, IN.DENTRO + 4.6), talk: win(t, 244.6, 247) || win(t, 250, 252.6) || win(t, 257, 259), happy: t > 257, blink: blinkAt(t, 17), ...(P.moving ? walk(t, .36) : {}) }, P.x, 0, P.z); posMark('prospero', P.x, 0, P.z, 180); });
    put_(H_.z, () => { pxDraw('hortensia', H_.f, H_.x, H_.y || 0, H_.z, { flip: H_.flip }); posMark('hortensia', H_.x, H_.y || 0, H_.z, 90); });
    if (t > IN.TRANS[0]) gente(put_, t, [['ines', -500, 900, { happy: true, ...walk(t, .3) }], ['anselmo', 520, 1300], ['pipa', -120 + Math.sin(t * .8) * 200, 2300, { happy: true, legL: Math.floor(t * 5) % 2 }], ['clemencia', 300, 2500, { happy: true }], ['ivan', -400, 2700]].map(([id, x, z, f = {}]) => [id, x, z, { happy: ren > .6, ...f }]), { cx: 0 });
    /* vidrios nuevos que llegan: destellos en la bóveda durante la transformación */
    if (win(t, IN.TRANS[0], IN.TRANS[1])) for (let i = 0; i < 6; i++) { const ph = ((t - IN.TRANS[0]) * .7 + i / 6) % 1, z = 500 + i * 450, [x, y] = rsvArc(2 + (i % 6), 10, i % 2 ? 1 : -1); put_(z, () => { const p = PJ(x, y, z), s = PS(z) * 60 * Math.sin(ph * PI); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,255,240,.8)'; ctx.beginPath(); ctx.moveTo(p[0] - s, p[1]); ctx.lineTo(p[0], p[1] - s * .2); ctx.lineTo(p[0] + s, p[1]); ctx.lineTo(p[0], p[1] + s * .2); ctx.closePath(); ctx.fill(); ctx.restore(); }); }
  } });
  postFx(t, { tone: [250, 252, 240], vig: .55 });
}
function sceneInvernadero(t) { return t < IN.DENTRO ? sceneInvExt(t) : sceneReserva(t); }
/* ---------- la inauguración ---------- */
const PUEBLO = [['teo', -520, 620], ['valeria', -440, 630], ['paz', -300, 580], ['lola', 260, 600], ['ivan', 400, 660], ['anselmo', 560, 620], ['carmen', 700, 680], ['mateo', -740, 680], ['ines', 860, 600], ['nora', -900, 640], ['lucia', 1000, 680], ['rosa', -1100, 610], ['fermin', 1150, 650], ['bruno', -170, 560], ['clemencia', -60, 550]];
const BALC = { x: 0, y: 640, z: PZ.BAL.z0 + 26 };
function hatFlight(t) { /* el sombrero sube del balcón y se va (función de t) */ const u = seg(t, IG.GUST, IG.FLY[0]); return { x: BALC.x + u * u * 900, y: BALC.y + 112 + u * 700 + Math.sin(u * 9) * 30, z: BALC.z - u * 200, rot: u * 6 }; }
function sceneFiesta(t) {
  SOL.on = 0; fill('#c8c0b4');
  /* el vuelo del sombrero sobre la ciudad: la plaza desde arriba, la playa, la reserva */
  if (win(t, IG.FLY[0], IG.FLY[1])) {
    const u = (t - IG.FLY[0]) / 3, k = Math.floor(u), f = u - k;
    if (k === 0) { camSet({ x: 0, y: -700, zoom: .55, ty: 260 }); drawPlaza(t, { ren: 1, fiesta: true, items: put_ => gente(put_, t, PUEBLO, { f: { wide: true }, cx: 0 }) }); hatAt(lerp(-1400, 1600, f), 1500 + Math.sin(f * 7) * 160, 1200, f * 9, { k: 2.2 }); }
    else if (k === 1) { camSet({ x: 0, y: -200, zoom: .75, ty: 110 }); drawPlaya(t, { ren: 1 }); hatAt(lerp(-1400, 1600, f), 320 + Math.sin(f * 5) * 140, 1300, f * 8, { k: 2.2 }); }
    else { camSet({ x: 0, y: -170, zoom: .8, ty: 90, z: -100 }); drawReserva(t, { ren: 1, items: put_ => put_(700, () => { pxDraw('hortensia', { wide: f > .6, blink: blinkAt(t, 18) }, 200, 0, 700, { flip: true }); posMark('hortensia', 200, 0, 700, 90); }) }); const y = lerp(900, 60, sm(f)); hatAt(lerp(-500, 60, f), y, 760, f < 1 ? (1 - f) * 6 : 0, { k: 1.4 }); }
    bigWord(['¡FIUUU!', '', ''][k], t, IG.FLY[0], IG.FLY[0] + 1.2, '#ffffff', { y: .2 });
    postFx(t, { tone: [255, 246, 232], vig: .5 }); return;
  }
  const flew = t > IG.GUST + .2, back = t > IG.PONE, solo = win(t, IG.SOLO[0], IG.PONE);
  let cam;
  if (t < IG.GUST) cam = t < 294 ? camKeys(t, [[IG.A, { x: 0, y: -300, zoom: .58, ty: 80 }], [294, { x: 0, y: -420, zoom: .9, ty: 60 }]]) : fr(0, BALC.z, 3.0, -BALC.y - 50, -10);
  else if (t < IG.FLY[0]) cam = { x: 200, y: -900, zoom: .9, ty: 160 };
  else if (t < IG.VUELVE) cam = t < 317 ? fr(0, BALC.z, 3.4, -BALC.y - 30, 0) : { x: 0, y: -300, zoom: .75, ty: 70 };
  else if (t < IG.PONE) cam = camKeys(t, [[IG.VUELVE, { x: -500, y: -300, zoom: .7, ty: 60 }], [330, fr(0, 640, 1.5, -100, 40)], [IG.PONE, fr(40, 640, 1.75, -100, 40)]]);
  else cam = camKeys(t, [[IG.PONE, fr(40, 640, 1.75, -100, 40)], [IG.END, { x: 0, y: -300, zoom: .66, ty: 80 }]]);
  camSet(cam);
  /* Próspero: en el balcón hasta que vuelve el sombrero; entonces baja a la plaza */
  const down = t > IG.VUELVE + 4, pz = down ? route(t, [[IG.VUELVE + 4, 0, 1590], [IG.VUELVE + 6, 330, 1440], [IG.VUELVE + 9, 380, 880], [IG.PONE - 3, 130, 640]]) : null;   // baja la escalinata y rodea la fuente
  const pf = { sash: true, noHat: flew && !back, flower: back, happy: !solo || t > 333, sad: solo && t < 333, wide: win(t, IG.GUST, IG.GUST + 2), talk: win(t, 294, 299.6), blink: blinkAt(t, 19) };
  drawPlaza(t, { ren: 1, fiesta: true, balcony: () => { if (!down) { pxDraw('prospero', pf, BALC.x, BALC.y, BALC.z); posMark('prospero', BALC.x, BALC.y, BALC.z, flew && !back ? 70 : 180); } if (t > IG.GUST && t < IG.FLY[0]) { const h = hatFlight(t); hatAt(h.x, h.y, h.z, h.rot, {}); } },
    items: put_ => {
      const cheer = t < IG.GUST || t > IG.PONE + .4, beat = Math.floor(t * 4) % 2;
      gente(put_, t, PUEBLO.filter(([id]) => !(t > IG.VUELVE && id === 'pipa')).map(([id, x, z]) => [id, x, z, { happy: cheer || t > 333, wide: win(t, IG.GUST, IG.SOLO[0] + 2), sad: win(t, IG.SOLO[0] + 2, 330), love: (id === 'teo' || id === 'valeria') && t > IG.PONE + 2, mark: id === 'paz' ? 87 : id === 'teo' ? 96 : 70, y: cheer ? (((beat + (x / 100 | 0)) % 2 + 2) % 2) * 12 : 0 }]), { cx: 0 });
      if (down) put_(pz.z, () => { pxDraw('prospero', { ...pf, ...(pz.moving ? walk(t, .36) : {}) }, pz.x, 0, pz.z); posMark('prospero', pz.x, 0, pz.z, back ? 180 : 70); });
      /* Pipa vuelve corriendo con el sombrero en alto; Hortensia, con la flor */
      if (t > IG.VUELVE && !back) { const R = route(t, [[IG.VUELVE, -1600, 640], [IG.VUELVE + 6, -200, 660], [IG.PONE - 1, 30, 650]]); put_(R.z, () => { pxDraw('pipa', { happy: true, ...(R.moving ? legs(t, .12) : {}) }, R.x, 0, R.z); posMark('pipa', R.x, 0, R.z, 62); hatAt(R.x + 4, 72 + (R.moving ? Math.abs(Math.sin(t * 9)) * 6 : 0), R.z - 1, Math.sin(t * 9) * .1, {}); });
        const Hr = route(t, [[IG.VUELVE + 1, -1700, 600], [IG.VUELVE + 7.4, -260, 640]]); put_(Hr.z, () => { pxDraw('hortensia', { happy: true, ...(Hr.moving ? walk(t, .3) : {}), talk: win(t, 327.4, 330.6) }, Hr.x, 0, Hr.z); posMark('hortensia', Hr.x, 0, Hr.z, 90); }); }
      if (back) { put_(650, () => { pxDraw('pipa', { happy: true, legL: beat }, 30, beat * 10, 650); }); put_(640, () => pxDraw('hortensia', { happy: true, legL: beat }, -260, beat * 8, 640)); }
    } });
  bigWord('¡FUUUSH!', t, IG.GUST, IG.GUST + 1, '#ffffff', { y: .2 });
  if (t > IG.PONE + .2) confeti(t, IG.PONE + .2, { n: 160 });
  postFx(t, { tone: [255, 244, 228], vig: .55 });
}
/* ---------- la noche ---------- */
function sceneNocheA(t) {
  SOL.on = 0; fill('#0c0e1a');
  camSet(camKeys(t, [[NO.A, { x: 0, y: -300, zoom: .6, ty: 90 }], [358, fr(-40, BALC.z, 3.0, -BALC.y - 40, -60)], [NO.END, push(fr(-40, BALC.z, 3.0, -BALC.y - 40, -60), 1.12)]]));
  const beat = Math.floor(t * 104 / 60 / 3) % 2;
  drawPlaza(t, { ren: 1, night: 1, fiesta: true, lit: .9, hour: 22, balcony: () => {
    gente(put, t, [['clemencia', -110, BALC.y, { happy: true, talk: win(t, 360, 362.4), mark: 80 }], ['prospero', 10, BALC.y, { sash: true, flower: true, happy: true, tears: t > 369, talk: win(t, 369.6, 372), mark: 180 }], ['pipa', 120, BALC.y, { happy: true, wide: win(t, 362.6, 364), talk: win(t, 362.6, 364.4), mark: 62 }], ['bruno', -200, BALC.y, { happy: t > 366, blink: t < 366, talk: win(t, 365.6, 368), mark: 70 }]].map(([id, x, y, f]) => [id, x, BALC.z, { ...f, y }]), { cx: 0 }); flush(); },
    items: put_ => gente(put_, t, PUEBLO.filter(([id]) => !['bruno', 'clemencia'].includes(id)).concat([['pipa', -1e5, 0], ['hortensia', 200, 1000]]).map(([id, x, z]) => [id, x, z, { happy: true, love: (id === 'teo' || id === 'valeria') && beat, flip: id === 'valeria' }]), { beat: true, bpm: 104, cx: 0 }),
    kiosco: () => {}, fx: () => { const p = PJ(0, -BALC.y - 90, BALC.z - 20); LGT(p[0], p[1], 520 * PS(BALC.z), '255,200,140', .75); } });
  postFx(t, { tone: [220, 214, 255], vig: .62 });
}

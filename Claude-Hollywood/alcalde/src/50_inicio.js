/* =====================================================================
   UN ALCALDE DE COPA · ACTO I: Rejilla, la carretera, Almagre sin alcalde, llega la familia
   ===================================================================== */
const PR = { A: 0, UMB: 6.6, FLOR: [12.2, 17.6], CARTA: [17.6, 25.6], PUERTA: 25.6, END: 34 };
const CR = { A: 34, CLONC: 36.2, PASA: 38.4, TITLE: [42, 50], END: 52 };
const AL = { A: 52, POSTER: 56.4, NO: [62, 67.2, 72.4, 77.6, 82.8, 88], END: 98 };
const FA = { A: 98, CLONC: 101.0, OUT: 104, VOTE: [118, 126], BANDA: 130, END: 140 };
/* ---------- Rejilla: el paraguas, la flor ---------- */
function prosperoRJ(t) {
  const P = [[PR.A, -760, 600], [PR.UMB - .4, 160, 600], [PR.UMB + 2.4, 160, 600], [PR.FLOR[0], 700, 600], [PR.FLOR[1], 700, 600]], R = route(t, P);
  return { x: R.x, z: R.z, f: { ...(R.moving ? walk(t, .36) : {}), happy: win(t, PR.UMB + .4, PR.UMB + 2.4) || t > 14.6, blink: blinkAt(t, 1) }, flip: false };
}
function paraguas(x, z, h, a = 1) { const s = PS(z), p = PJ(x, -h, z); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(40,40,46)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 64 * s, 26 * s, 0, PI, 0); ctx.fill(); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] + 46 * s); ctx.stroke(); ctx.restore(); }
function florAcera(x, z, u) { if (u <= 0) return; const s = PS(z), p = PJ(x, 0, z), h = 30 * u * s; ctx.strokeStyle = 'rgb(70,140,70)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], p[1] - h); ctx.stroke(); if (u > .6) { const r = 7 * s * (u - .6) / .4; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; ctx.fillStyle = 'rgb(250,200,60)'; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * r, p[1] - h + Math.sin(a) * r, r * .7, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgb(200,90,40)'; ctx.beginPath(); ctx.arc(p[0], p[1] - h, r * .5, 0, TAU); ctx.fill(); LGT(p[0], p[1] - h, 60 * s, '255,214,90', .4 * u); } }
function sceneRejillaA(t) {
  if (win(t, PR.CARTA[0], PR.CARTA[1])) { cartaSinergia(t, seg(t, PR.CARTA[0], PR.CARTA[1] - .6)); return; }
  SOL.on = 0; fill('#14161e');
  if (t < PR.CARTA[0]) {
    const P = prosperoRJ(t), give = seg(t, PR.UMB, PR.UMB + .8);
    camSet(t < PR.FLOR[0] - 1 ? fr(P.x + 90, 600, 1.7, -110, 70) : fr(700, 600, 2.4, -100, 70));
    drawRejilla(t, { items: put_ => {
      put_(600, () => { pxDraw('prospero', P.f, P.x, 0, P.z); posMark('prospero', P.x, 0, P.z, 180); if (give < 1) paraguas(lerp(P.x + 10, 270, give), P.z - 4, lerp(212, 100, give)); if (t > PR.FLOR[0]) florAcera(740, 596, seg(t, PR.FLOR[0] + .6, PR.FLOR[0] + 3)); });
      put_(610, () => { const soaked = t < PR.UMB + .8; pxDraw('becario', { blink: blinkAt(t, 2), wide: win(t, PR.UMB + .6, PR.UMB + 2.6) }, 290, 0, 610, { flip: true }); posMark('becario', 290, 0, 610, 63); if (!soaked) paraguas(270, 606, 100); else { const s = PS(610), p = PJ(290, -66, 610); ctx.fillStyle = 'rgba(170,200,240,.8)'; for (let k = 0; k < 4; k++) { const ph = (t * 2 + k / 4) % 1; ctx.fillRect(p[0] + (k - 1.5) * 9 * s, p[1] + ph * 50 * s, 2 * s, 5 * s); } } });
    } });
    grade([150, 156, 190]); rainScreen(t, 1); postFx(t, { tone: [214, 222, 240], vig: .7 }); return;
  }
  /* en la puerta, con las maletas */
  camSet(camKeys(t, [[PR.PUERTA, fr(40, 600, 1.9, -60, 40)], [PR.END, push(fr(40, 600, 1.9, -60, 40), 1.08)]]));
  drawRejilla(t, { noWalkers: true, items: put_ => {
    put_(610, () => { for (const [x, w, h, c] of [[-120, 60, 40, [170, 110, 70]], [-60, 50, 34, [90, 110, 170]], [180, 70, 44, [200, 80, 90]]]) box3({ x0: x - w / 2, x1: x + w / 2, y0: -h, y1: 0, z0: 560, z1: 600 }, { front: c, top: shc(c, .2), right: shc(c, -.2) }); });
    gente(put_, t, [['prospero', 40, 600, { happy: t > 31, mark: 180 }], ['clemencia', -60, 590, { talk: win(t, 26, 28), mark: 80 }], ['pipa', 120, 584, { wide: win(t, 28.6, 31), mark: 62 }], ['bruno', -180, 596, { blink: true, mark: 70 }]], { cx: 30 });
    put_(560, () => paraguas(40, 556, 212));
  } });
  grade([150, 156, 190]); rainScreen(t, .9); postFx(t, { tone: [214, 222, 240], vig: .7 });
}
/* ---------- la carretera ---------- */
function sceneCarretera(t) {
  const k = H / 1000, u = sm(seg(t, CR.PASA, CR.PASA + 8)), cell = Math.max(2, Math.round(H / 230)), go = t > CR.PASA - .6;
  const sp = go ? 1 : 0, tt = go ? t - (CR.PASA - .6) : 0; carretera(tt, u, { speed: sp });
  /* la barrera: la flecha se levanta poco; el sombrero choca; luego pasa y se aleja */
  const carX = lerp(W * .16, W * .5, sm(seg(t, CR.A, CR.CLONC))), bx = W * .78 - (go ? tt * 900 * k : 0), ang = lerp(0, .55, sm(seg(t, CR.A + .4, CR.A + 1.6)));
  if (bx > -400 * k) barreraRJ(t, bx, H * .78, k, ang);
  const hit = win(t, CR.CLONC, CR.PASA), pop = seg(t, CR.CLONC + .5, CR.CLONC + 1), down = seg(t, CR.PASA, CR.PASA + .6);
  carScreen(t, carX, H * .82, cell, { bump: go ? 1 : 0, hatDy: hit ? -lerp(0, 60, pop) : -lerp(60, 0, down) * (t > CR.PASA && t < CR.PASA + .6 ? 1 : 0), hatRot: hit ? -.3 * Math.exp(-(t - CR.CLONC) * 3) * Math.cos((t - CR.CLONC) * 20) : 0, squash: t > CR.CLONC && t < CR.CLONC + .25 ? .8 : 1 });
  POS.prospero = H * .55; POS.bruno = H * .62; POS.pipa = H * .62; POS.clemencia = H * .62;
  bigWord('¡CLONC!', t, CR.CLONC, CR.CLONC + .9, '#ffe46a', { y: .3 });
  tituloCopa(t, sm(seg(t, CR.TITLE[0], CR.TITLE[0] + 1.4)) * (1 - sm(seg(t, CR.TITLE[1] - 1.2, CR.TITLE[1]))));
  postFx(t, { tone: [lerp(214, 255, u), lerp(222, 244, u), lerp(240, 226, u)], vig: .6 });
}
/* ---------- Almagre sin alcalde ---------- */
const VECINOS_PZ = [['anselmo', -40, 880], ['carmen', 40, 930], ['mateo', 120, 870], ['ines', 200, 925], ['nora', 280, 880], ['lucia', 360, 935], ['ivan', 440, 890]];
function ivanPoster(t) { const P = [[AL.A, -1400, 900], [AL.POSTER - 1.2, -100, 1600], [AL.POSTER + 1.6, -100, 1600], [AL.NO[0], 500, 1300]], R = route(t, P); return { x: R.x, z: R.z, f: { ...(R.moving ? walk(t, .3) : {}), blink: blinkAt(t, 3) }, flip: R.dir < 0 }; }
function sceneSinAlcalde(t) {
  SOL.on = 0; fill('#c8c0b4');
  /* los «no» en sus sitios */
  const i = AL.NO.findIndex((a, k) => k < 5 && t >= a && t < AL.NO[k + 1]);
  if (i === 0) { camSet(fr(300, 680, 2.0, -100, 10)); drawCafe(t, { viewTint: [255, 236, 200, .1], custo: [], ivan: { x: -1e5, z: 600, f: {} }, startle: () => false, items: put_ => { put_(VALC.z - .5, () => { pxDraw('valeria', { happy: true, blink: blinkAt(t, 4) }, VALC.x, VALC.y, VALC.z, { flip: true }); posMark('valeria', VALC.x, VALC.y, VALC.z, 80); }); put_(600, () => { pxDraw('teo', { clogs: true, wide: t < 64.6, happy: t > 64.6, blink: blinkAt(t, 5) }, 200, 0, 600); posMark('teo', 200, 0, 600, 96); }); } }); postFx(t, { tone: [255, 236, 214], vig: .6 }); return; }
  if (i === 1) { camSet(fr(HL.PAZ.x, HL.PAZ.z, 2.6, -96, 10, 10)); drawHotel(t, { outside: [255, 236, 200], radioOn: true, items: put_ => put_(HL.PAZ.z, () => { pxDraw('paz', { happy: true, blink: blinkAt(t, 6) }, HL.PAZ.x, HL.PAZ.y, HL.PAZ.z, { flip: true }); posMark('paz', HL.PAZ.x, HL.PAZ.y, HL.PAZ.z, 87); }) }); postFx(t, { tone: [255, 232, 214], vig: .62 }); return; }
  if (i === 2) { camSet(fr(40, 580, 2.4, -60, 20)); drawAzotea(t, { night: false, mast: 520, lights: false, kit: { on: true, counter: 4096, ant: .6 }, items: put_ => put_(AZ.CRATE.z + 1, () => { pxDraw('lola', { phones: true, happy: true, blink: blinkAt(t, 7) }, AZ.CRATE.x + 86, 0, AZ.CRATE.z, { flip: true }); posMark('lola', AZ.CRATE.x + 86, 0, AZ.CRATE.z, 90); }) }); postFx(t, { tone: [255, 236, 226], vig: .55 }); return; }
  if (i === 3) { camSet(fr(3460, 860, 2.6, -30, 20, -30)); drawParque(t, { teo: () => ({ hide: true }), duck: (tt, j) => j ? { x: -1e5, z: 860, f: {}, k: 1, bob: 0 } : { x: 3460, z: 860, f: { spy: true, blink: blinkAt(tt, 8) }, k: 1, flip: true, bob: Math.sin(tt * 2) * 2 } }); POS.ramiro = PJ(0, -120, 860)[1]; postFx(t, { tone: [246, 252, 236], vig: .55 }); return; }
  if (i === 4) { const x = CA.END - 1240; camSet(fr(x, 600, 2.4, -50, 30)); drawCalle(t, { teoX: () => -1e5, ...avenida(t, { night: 0 }), items: put_ => put_(600, () => { const sh = Math.sin(t * 60) * 2; pxDraw('fermin', { wide: true, mouthO: t > 85, sweat: true, blink: false }, x + sh, 0, 600); posMark('fermin', x, 0, 600, 80); }) }); postFx(t, { tone: [255, 246, 228], vig: .5 }); return; }
  /* la plaza abandonada: Iván clava el cartel; después, los vecinos miran el cartel sin saber qué hacer */
  const crowd = t > AL.NO[5];
  camSet(t < AL.NO[0] ? camKeys(t, [[AL.A, { x: -300, y: -300, zoom: .55, ty: 170 }], [AL.POSTER - 1, { x: -120, y: -200, zoom: 1.0, ty: 110 }], [AL.NO[0], fr(-100, 1500, 1.6, -150, 20)]]) : camKeys(t, [[AL.NO[5], fr(200, 900, 1.9, -80, 50)], [AL.END, push(fr(200, 900, 1.9, -80, 50), 1.06)]]));
  const I = ivanPoster(t);
  drawPlaza(t, { ren: 0, items: put_ => {
    put_(PZ.ZA - 3, () => posterBusca(t, t > AL.POSTER ? 1 : 0));
    if (!crowd) put_(I.z, () => { pxDraw('ivan', I.f, I.x, 0, I.z, { flip: I.flip }); posMark('ivan', I.x, 0, I.z, 66); if (win(t, AL.POSTER - 1.2, AL.POSTER + .2)) { const s = PS(I.z), p = PJ(I.x + 30, -110, I.z - 4); ctx.fillStyle = 'rgb(250,244,226)'; ctx.fillRect(p[0] - 14 * s, p[1] - 18 * s, 28 * s, 36 * s); } });
    if (crowd) gente(put_, t, VECINOS_PZ.map(([id, x, z]) => [id, x, z, { sad: true, mark: 66 }]), { cx: 0, f: { sad: true } });
  } });
  postFx(t, { tone: [238, 232, 222], vig: .6 });
}
/* ---------- llega la familia ---------- */
function carPlazaX(t) { return t < FA.OUT ? lerp(-3200, -1500, 1 - Math.pow(1 - seg(t, FA.A, FA.OUT), 2)) : -1500; }
const FAMPZ = { prospero: [-250, 880], clemencia: [-350, 900], pipa: [-150, 860], bruno: [-440, 940] };
function sceneLlegada(t) {
  if (win(t, FA.VOTE[0], FA.VOTE[1])) { votosInserto(t, seg(t, FA.VOTE[0], FA.VOTE[1])); return; }
  SOL.on = 0; fill('#c8c0b4');
  const cx = carPlazaX(t), bend = t > FA.CLONC ? Math.min(.5, (t - FA.CLONC) * 6) : 0, out = t > FA.OUT, cheer = t > FA.VOTE[1] && t < FA.BANDA;
  let cam;
  if (t < FA.OUT) cam = camKeys(t, [[FA.A, { x: -2200, y: -320, zoom: .7, ty: 150 }], [FA.OUT, { x: -1500, y: -300, zoom: .7, ty: 150 }]]);
  else if (t < FA.VOTE[0]) cam = t < 110 ? fr(-260, 880, 2.4, -90, 40) : fr(0, 900, 1.65, -80, 50);
  else if (t < FA.BANDA) cam = fr(0, 900, 1.65, -80, 50);
  else cam = camKeys(t, [[FA.BANDA, fr(-300, 890, 2.3, -90, 40)], [FA.END, push(fr(-300, 890, 2.3, -90, 40), 1.06)]]);
  camSet(cam);
  const lampRot = [0, 0, bend, 0, 0, 0], beat = cheer ? Math.floor(t * 4) % 2 : 0;
  drawPlaza(t, { ren: 0, lampRot, items: put_ => {
    put_(PZ.ZA - 3, () => posterBusca(t, 1));
    put_(1160, () => carFam(cx, 1160, t, { hat: !out, bounce: Math.abs(Math.sin(t * 9)) * 3 * (out ? 0 : 1), hatRot: t > FA.CLONC && t < FA.CLONC + .8 ? -.25 * Math.cos((t - FA.CLONC) * 18) * Math.exp(-(t - FA.CLONC) * 3) : 0 }));
    if (out) { const sash = t > FA.BANDA + 3; gente(put_, t, [['prospero', FAMPZ.prospero[0], FAMPZ.prospero[1], { happy: t > 112 || cheer, talk: win(t, 104.4, 112), sash, mark: 180 }], ['clemencia', FAMPZ.clemencia[0], FAMPZ.clemencia[1], { happy: true, tears: t > FA.BANDA + 3, mark: 80 }], ['pipa', FAMPZ.pipa[0], FAMPZ.pipa[1], { wide: t < 110, happy: t > 110, mark: 62, y: cheer ? beat * 14 : 0 }], ['bruno', FAMPZ.bruno[0], FAMPZ.bruno[1], { blink: t < 113, wide: win(t, 113, 115), mark: 70 }]], { cx: -300 });
      gente(put_, t, VECINOS_PZ.map(([id, x, z]) => [id, x, z, { sad: t < 113, wide: win(t, 113, 116), happy: t > 116, mark: 66, y: cheer ? (((beat + (x / 100 | 0)) % 2 + 2) % 2) * 16 : 0 }]), { cx: -300 });
      if (t > FA.BANDA - 2) put_(1180, () => { const P = route(t, [[FA.BANDA - 2, 60, 990], [FA.BANDA + 1, -330, 960]]); pxDraw('paz', { happy: true, blink: blinkAt(t, 9), ...(P.moving ? walk(t, .3) : {}) }, P.x, 0, P.z, { flip: true }); posMark('paz', P.x, 0, P.z, 87); });
      put_(820, () => { pxDraw('ramiro', { quack: cheer && beat === 1, blink: blinkAt(t, 10) }, 330, 0, 820, { flip: true }); POS.ramiro = PJ(0, -60, 820)[1]; }); }
  } });
  bigWord('¡CLONC!', t, FA.CLONC, FA.CLONC + .9, '#ffe46a', { y: .26 });
  postFx(t, { tone: [255, 244, 228], vig: .55 });
}

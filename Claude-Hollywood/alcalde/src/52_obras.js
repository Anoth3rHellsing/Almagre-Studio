/* =====================================================================
   UN ALCALDE DE COPA · ACTO II: las obras (la libreta, los baches, la plaza, el parque, la playa)
   ===================================================================== */
const VALC = { x: 340, y: 105, z: 712 };   // Valeria sobre el mostrador de Molienda (como en «Frecuencia Medialuna»)
const OB = { A: 140, LIB: [140, 148], BACHE: [148, 166], PLAZA: [166, 184], PARQUE: [184, 200], PLAYA: [200, 228], LIB2: [228, 232], END: 232 };
/* ---------- los baches ---------- */
function sceneBaches(t) {
  SOL.on = 0; fill('#c8d2d8'); const B = BACHE, u = t - OB.BACHE[0];
  /* 0–4: el coche cae en el bache y el sombrero salta; 4–12: lo rellenan; 12–18: pasa liso */
  const fix = clamp((u - 5.5) / 6), carX = u < 4 ? lerp(B.x - 1600, B.x + 500, u / 4) : u < 12 ? B.x + 1600 : lerp(B.x - 1700, B.x + 1400, (u - 12) / 6), inHole = Math.abs(carX - B.x) < 260 && u < 4;
  const bump = inHole ? Math.max(0, Math.sin((carX - B.x + 260) / 520 * PI)) : 0;
  camSet(u < 4 || u > 12 ? fr(B.x, 1000, 1.35, -60, 60) : fr(B.x - 60, 900, 2.0, -40, 50));
  const cars = LANES.map(L => L.cars); LANES.forEach(L => { L.cars = []; });   // la calle cortada por obras: sin tráfico
  drawCalle(t, { teoX: () => -1e5, ...avenida(t, { night: 0, floorFx: () => bacheDraw(t, fix) }), items: put_ => {
    put_(B.z + 40, () => carFam(carX, B.z + 40, t, { bounce: -bump * 30 + (inHole ? 0 : Math.abs(Math.sin(t * 9)) * 2), rock: inHole ? Math.sin(t * 30) * .04 : 0, hatY: inHole ? bump * 90 : 0, hatRot: inHole ? bump * .5 : 0 }));
    if (u > 4 && u < 12) { put_(B.z - 120, () => { pxDraw('prospero', { happy: fix > .9, talk: win(u, 5, 7), sash: true, blink: blinkAt(t, 11) }, B.x - 230, 0, B.z - 120); posMark('prospero', B.x - 230, 0, B.z - 120, 180); carretilla(B.x - 140, B.z - 110, fix < .5); });
      put_(B.z - 60, () => { const rx = B.x + 40 + Math.sin(u * 2.6) * 90 * (fix > .3 ? 1 : 0); pxDraw('bruno', { blink: blinkAt(t, 12), happy: fix > .9, ...walk(t, .4) }, rx + 50, 0, B.z - 60, { flip: true }); posMark('bruno', rx + 50, 0, B.z - 60, 70); if (fix > .3) rodillo(rx, B.z - 50); }); }
  } });
  LANES.forEach((L, i) => { L.cars = cars[i]; });
  bigWord('¡BOING!', t, OB.BACHE[0] + 3.0, OB.BACHE[0] + 3.9, '#ffe46a', { y: .26 });
  postFx(t, { tone: [255, 246, 228], vig: .5 });
}
/* ---------- la plaza renace ---------- */
const OBREROS = [['ines', -300, 900, 'planta'], ['anselmo', -1350, 1000, 'pinta'], ['ivan', 260, 860, 'agua'], ['carmen', 700, 820, 'barre'], ['mateo', -800, 760, 'barre']];
function scenePlazaObras(t) {
  SOL.on = 0; fill('#c8c0b4'); const ren = sm(seg(t, OB.PLAZA[0] + 2, OB.PLAZA[1] - 4));
  camSet(camKeys(t, [[OB.PLAZA[0], { x: -300, y: -300, zoom: .58, ty: 170 }], [OB.PLAZA[1], { x: 100, y: -280, zoom: .66, ty: 160 }]]));
  drawPlaza(t, { ren, items: put_ => {
    gente(put_, t, OBREROS.map(([id, x, z]) => [id, x + Math.sin(t * 1.5 + x) * 40, z, { happy: ren > .5, ...walk(t + x, .34), mark: 66 }]), { cx: 0 });
    put_(800, () => { pxDraw('prospero', { happy: true, talk: win(t, 170, 172.6) || win(t, 178.4, 181), sash: true, blink: blinkAt(t, 13) }, 0, 0, 800); posMark('prospero', 0, 0, 800, 180); });
    put_(780, () => { pxDraw('pipa', { happy: true, legL: Math.floor(t * 4) % 2 }, 120, Math.abs(Math.sin(t * 6)) * 12, 780, { flip: true }); posMark('pipa', 120, 0, 780, 62); });
  } });
  bigWord('¡AGUA!', t, OB.PLAZA[0] + 12.2, OB.PLAZA[0] + 13.4, '#9fe6ff', { y: .3 });
  postFx(t, { tone: [255, 244, 228], vig: .5 });
}
/* ---------- el parque infantil ---------- */
function sceneParqueObras(t) {
  SOL.on = 0; fill('#cfe0d8'); const a = sm(seg(t, OB.PARQUE[0] + .4, OB.PARQUE[0] + 3)), pp = pipaTobogan(t, OB.PARQUE[0] + 3);
  camSet(camKeys(t, [[OB.PARQUE[0], fr(JUEGOS.x, 560, 1.15, -120, 40)], [OB.PARQUE[1], push(fr(JUEGOS.x, 560, 1.15, -120, 40), 1.08)]]));
  /* lo que se pone en la lista ANTES de drawParque se ordena con el parque (su flush aún no ha pasado) */
  playground(t, a);
  if (t > OB.PARQUE[0] + 3) put(pp.z, () => { pxDraw('pipa', pp.f, pp.x, pp.y, pp.z, { rot: pp.rot || 0 }); posMark('pipa', pp.x, pp.y, pp.z, 62); });
  gente(put, t, [['lucia', JUEGOS.x - 440, JUEGOS.z + 60, { happy: true, y: 30 + Math.max(0, Math.sin(t * 2.2) * 30) }], ['nora', JUEGOS.x + 400, JUEGOS.z + 26, { happy: true, y: 20 + Math.sin(t * 1.6) * 20 }], ['prospero', JUEGOS.x + 260, JUEGOS.z - 30, { happy: true, sash: true, talk: win(t, 192, 194.6), mark: 180 }], ['clemencia', JUEGOS.x + 120, JUEGOS.z - 60, { happy: true, mark: 80 }]], { cx: JUEGOS.x });
  drawParque(t, { teo: () => ({ hide: true }), duck: (tt, j) => ({ x: -1e5, z: 860, f: {}, k: 1, bob: 0 }) });
  postFx(t, { tone: [246, 252, 236], vig: .55 });
}
/* ---------- la playa ---------- */
function scenePlayaObras(t) {
  SOL.on = 0; fill('#bfe0f0'); const u = t - OB.PLAYA[0], ren = sm(seg(t, OB.PLAYA[0] + 6, OB.PLAYA[0] + 19));
  const cam = u < 6 ? fr(0, 310, 1.25, -90, 60) : u < 20 ? { x: -200, y: -200, zoom: .78, ty: 120 } : u < 24 ? fr(0, 310, 1.25, -90, 60) : { x: 450, y: -110, z: 900, zoom: 1.4, ty: 60 };
  camSet(cam);
  drawPlaya(t, { ren, items: put_ => {
    if (u < 24) { const onDeck = u < 6 || u > 20; gente(put_, t, [['bruno', 0, onDeck ? 300 : 700, { blink: u < 6 && blinkAt(t, 14), wide: u > 20 && u < 21.5, happy: u > 21.5, mark: 70, y: onDeck ? 40 : 0 }], ['pipa', 120, onDeck ? 320 : 720, { happy: true, legL: Math.floor(t * 5) % 2, mark: 62, y: onDeck ? 40 : 0 }], ['prospero', -130, onDeck ? 290 : 690, { happy: ren > .5, sash: true, talk: win(u, 1, 3), mark: 180, y: onDeck ? 40 : 0 }]], { cx: 0 });
      if (u > 6 && u < 20) gente(put_, t, [['mateo', -900, 900], ['ines', 700, 1000], ['ivan', -400, 1150], ['clemencia', 1100, 860, { happy: true }]].map(([id, x, z, f = {}]) => [id, x + Math.sin(t + x) * 120, z, { ...f, ...walk(t + x, .34) }]), { cx: 0 }); }
    else { /* el baño: Pipa salpica y Próspero flota con el sombrero puesto */
      put_(1800, () => { const bob = Math.sin(t * 2) * 4; pxDraw('prospero', { happy: true, blink: blinkAt(t, 15) }, 380, -26 + bob, 1800); posMark('prospero', 380, -26, 1800, 180); const s = PS(1800), p = PJ(380, 4, 1800); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], 40 * s, 8 * s, 0, 0, TAU); ctx.stroke(); });
      put_(1760, () => { const j = Math.abs(Math.sin(t * 5)) * 20; pxDraw('pipa', { happy: true, legL: 1 }, 520, -20 + j, 1760); for (let k = 0; k < 6; k++) { const ph = (t * 2 + k / 6) % 1, p = PJ(520 + (k - 2.5) * 16, -10 - Math.sin(ph * PI) * 40, 1760), s = PS(1760); ctx.fillStyle = 'rgba(220,240,255,.9)'; ctx.fillRect(p[0], p[1], 3 * s, 3 * s); } }); }
  } });
  postFx(t, { tone: [255, 248, 236], vig: .5 });
}
function sceneObras(t) {
  if (win(t, OB.LIB[0], OB.LIB[1])) { libretaObras(t, seg(t, OB.LIB[0], OB.LIB[1] - 1), 0); return; }
  if (win(t, OB.LIB2[0], OB.LIB2[1])) { libretaObras(t, 1, 4); return; }
  if (t < OB.BACHE[1]) return sceneBaches(t);
  if (t < OB.PLAZA[1]) return scenePlazaObras(t);
  if (t < OB.PARQUE[1]) return sceneParqueObras(t);
  return scenePlayaObras(t);
}

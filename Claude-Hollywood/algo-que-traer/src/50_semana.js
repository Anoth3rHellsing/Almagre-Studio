/* =====================================================================
   ALGO QUE TRAER · LA SEMANA DE TITO (1): el prólogo en la Ribera, el anuncio en la plaza, los títulos,
   el lunes (mermelada), el martes (bufandas) y el miércoles (casitas de pájaro)
   ===================================================================== */
/* una multitud con sombras y marcas: [id, x, z, f, o] */
function crowd(put_, t, list, o = {}) { for (const [id, x, z, f = {}, oo = {}] of list) { const ff = { blink: blinkAt(t, x * .013 + z * .007), ...(o.f || {}), ...f }; if (o.beat) { const ph = ((Math.floor(t * (o.bpm ?? 120) / 60) + (x / 60 | 0)) % 2 + 2) % 2; ff.legL = ph; }
  actor(put_, id, ff, x, (oo.y ?? 0) + (o.beat ? (((Math.floor(t * (o.bpm ?? 120) / 60) + (x / 60 | 0)) % 2 + 2) % 2) * 5 : 0), z, { flip: oo.flip ?? x > (o.cx ?? 0), noMark: !oo.mark && !o.mark, h: oo.mark, a: oo.a }); } }
/* =========================== PRÓLOGO · LA RIBERA, 07:10 =========================== */
const PR = { A: 0, DOOR: 5.4, OUT: [5.4, 7.0], FISH: 10.0, RADIO: 12.2, RUN: [20.2, 24.4], END: 24.0 };
const RADIO_P = { x: 860, y: 200, z: 966 };
function titoPR(t) {
  if (t < PR.OUT[0]) return null;
  if (t < PR.RUN[0]) { const u = seg(t, PR.OUT[0], PR.OUT[1]); return { x: lerp(575, 640, u), y: 120, z: lerp(1092, 1010, u), f: { ...titoWalk(t, u > 0 && u < 1), happy: win(t, 7.2, 10.6), talk: win(t, 7.6, 8.8) || win(t, 18.0, 19.6), wide: win(t, 15.8, 18.0), blink: blinkAt(t, 1) }, flip: win(t, 12.2, 18.0) ? false : u < 1 } ; }
  const R = route(t, [[PR.RUN[0], 640, 1010, 120], [PR.RUN[0] + .6, 430, 960, 120], [PR.RUN[0] + 1.2, 380, 880, 0], [PR.RUN[1], -900, 1000, 0]]);
  return { x: R.x, y: R.y + (t < PR.RUN[0] + 1.2 ? hop(seg(t, PR.RUN[0] + .6, PR.RUN[0] + 1.2), 30) : 0), z: R.z, f: { ...walk(t, .14), happy: true }, flip: true };
}
function camPR(t) {
  const est = frh(200, 1900, .6, -260, 40, -460), porch = frc(610, 1030, 3.4, -170, 40, 0, 300), river = frh(600, 1800, 1.4, 0, 0, -300, 300), radio = frc(760, 1000, 3.0, -170, 40, 0, 300), close = frc(640, 1010, 4.6, -160, 50, 0, 400), run = frh(-200, 1200, .7, -100, 60, -300);
  if (t < PR.DOOR) return camKeys(t, [[0, est], [PR.DOOR, push(est, 1.12)]]);
  if (t < 9.4) return camKeys(t, [[PR.DOOR, porch], [9.4, push(porch, 1.06)]]);
  if (t < PR.RADIO) return river;
  if (t < 18.0) return radio;
  if (t < PR.RUN[0]) return close;
  return run;
}
function scenePrologo(t) {
  SOL.on = 0; camSet(camPR(t)); fill('#a8b8d8');
  const T = titoPR(t), radioOn = win(t, PR.RADIO, 18.0);
  drawRibera(t, { hour: lerp(6.7, 7.3, t / PR.END), mist: 1 - seg(t, 8, 20) * .5, fish: true, smoke: .5, plums: 1, scarves: 0, birdhouses: 0, lanterns: { n: 0 },
    items: put_ => {
      put_(RADIO_P.z - 1, () => { radioPx(t, RADIO_P.x, RADIO_P.y, RADIO_P.z, radioOn); posMark('lola', RADIO_P.x, RADIO_P.y, RADIO_P.z, 30); if (radioOn) notas(t, RADIO_P.x + 20, RADIO_P.y + 60, RADIO_P.z, 2); });
      if (T) actor(put_, 'tito', T.f, T.x, T.y, T.z, { flip: T.flip });
    } });
  grade([255, 240, 230]); postFx(t, { tone: [255, 236, 226], vig: .55 });
}
/* =========================== LA PLAZA · 08:00, EL ANUNCIO =========================== */
const PZA = { A: 24.0, TITO: [44.6, 46.0], HOPS: [45.8, 47.0], END: 56.0 };
const PZA_GENTE = [['teo', -620, 640, {}], ['rosa', -760, 700, {}], ['valeria', -400, 700, {}], ['hortensia', 520, 660, {}], ['beige', 820, 740, { party: true }], ['lola', 330, 720, {}], ['paz', -960, 800, {}], ['fermin', 1000, 680, {}],
  ['severino', -220, 800, {}], ['clemencia', 160, 820, {}], ['bruno', 1180, 820, {}], ['mateo', -1150, 700, {}], ['ines', 1350, 740, {}], ['lucia', -1350, 820, {}], ['anselmo', 640, 880, {}], ['carmen', -560, 880, {}], ['ivan', 900, 900, {}], ['nora', 40, 900, {}]];
const SHOUT = { teo: [38.4, 39.8], valeria: [39.8, 41.2], hortensia: [41.2, 42.6], beige: [42.6, 44.0], lola: [44.0, 45.4] };
function camPZA(t) {
  const wide = fr(0, 1300, .78, -420, 30), bal = fr(0, PZ.BAL.z0 + 26, 3.6, -700, 50), crowdC = fr(0, 760, 1.5, -80, 60), two = fr(240, 430, 2.6, -30, 90, 0), who = id => { const g = PZA_GENTE.find(e => e[0] === id); return fr(g[1], g[2], 3.4, -50, 40); };
  if (t < 27.8) return camKeys(t, [[PZA.A, wide], [27.8, push(wide, 1.08)]]);
  if (t < 34.6) return camKeys(t, [[27.8, bal], [34.6, push(bal, 1.06)]]);
  if (t < 35.2) return crowdC;
  if (t < 38.4) return push(bal, 1.1);
  for (const [id, [a, b]] of Object.entries(SHOUT)) if (t < b) return who(id);
  if (t < 47.0) return camKeys(t, [[45.4, crowdC], [47.0, fr(150, 560, 2.0, -60, 50)]]);
  return camKeys(t, [[47.0, two], [PZA.END, push(two, 1.08)]]);
}
function scenePlazaAnuncio(t) {
  SOL.on = 0; camSet(camPZA(t)); fill('#a8c4d8');
  const tito = t > PZA.TITO[0], ti = seg(t, PZA.TITO[0], PZA.TITO[1]), hopU = t > PZA.HOPS[0] && t < PZA.HOPS[1] ? hop(((t - PZA.HOPS[0]) * 2.5) % 1, 26) : 0;
  drawPlaza(t, { ren: 1, water: 1, night: 0, hour: 8, flag: true,
    balcony: () => { const z = PZ.BAL.z0 + 26; pancarta(t, 'EL SÁBADO: FERIA DEL REGALO', 'AQUÍ NADA SE VENDE · CADA UNO TRAE ALGO Y LO REGALA'); pxDraw('prospero', { happy: !win(t, 27.8, 29.4), talk: win(t, 27.8, 37.6) && Math.floor(t * 6) % 2 === 0, sash: true, blink: blinkAt(t, 3) }, 0, 640, z); posMark('prospero', 0, 640, z, 110); },
    items: put_ => {
      crowd(put_, t, PZA_GENTE.map(([id, x, z, f]) => [id, x, z, { ...f, happy: t > 38 || id === 'beige', wide: SHOUT[id] && win(t, SHOUT[id][0], SHOUT[id][0] + .5), mouthO: SHOUT[id] && win(t, SHOUT[id][0], SHOUT[id][0] + .4) }, { mark: SHOUT[id] ? ALTO[id] : 0, flip: false }]), { beat: false });
      /* Pipa y Tito, al fondo de la multitud (lo más cerca de la cámara) */
      actor(put_, 'pipa', { blink: blinkAt(t, 9), happy: win(t, 47.0, 48.6) || t > 53.4, talk: win(t, 47.0, 48.4) || win(t, 51.6, 52.8) }, 200, 0, 430, { flip: false });
      if (tito) actor(put_, 'tito', { ...titoWalk(t, ti < 1), wide: win(t, 47.0, 48.8), talk: win(t, 48.8, 51.0) || win(t, 53.4, 55.0), happy: t > 53.4, blink: blinkAt(t, 1) }, lerp(-300, 300, sm(ti)), hopU, 420, { flip: true });
    } });
  postFx(t, { tone: [255, 246, 232], vig: .5 });
}
/* =========================== TÍTULOS =========================== */
const TIA = { A: 56.0, END: 64.0 };
function sceneTitulos(t) {
  SOL.on = 0; camSet(camKeys(t, [[TIA.A, frh(-400, 1900, .55, -300, 40, -520)], [TIA.END, frh(200, 1900, .6, -300, 40, -520)]])); fill('#a8c4d8');
  drawRibera(t, { hour: 9, mist: .3, fish: true, smoke: .4, plums: 1 });
  grade([250, 244, 236]); postFx(t, { tone: [255, 244, 230], vig: .6 });
  tituloMimbre(t, TIA.A + .4, TIA.END);
}
/* =========================== LUNES · MERMELADA =========================== */
const LU = { A: 64.0, BUMP: [66.2, 67.4], FALL: 68.0, IN: 72.0, POT: [72.0, 84.0], ETQ: [84.0, 88.0], END: 88.0 };
/* los regalos de la semana, en orden: 8 tarros, 6 bufandas y una colcha, 12 casitas, 9 farolillos, 6 panes */
const KINDS = [...Array(8).fill(0), ...Array(6).fill(1), 5, ...Array(12).fill(2), ...Array(9).fill(3), ...Array(6).fill(4)];
const PLUM = ORI.PLUMS[2];
function sceneLunesHuerto(t) {
  const camW = fr(PLUM[0] + 40, PLUM[1] - 60, 1.35, -200, 20), camC = fr(PLUM[0] + 60, PLUM[1] - 60, 1.9, -150, 0);
  SOL.on = 0; camSet(t < 67.6 ? camW : camKeys(t, [[67.6, camC], [LU.IN, push(camC, 1.06)]])); fill('#a8c4d8');
  const bump = [LU.BUMP[0], LU.BUMP[1]].some(a => win(t, a, a + .25)), sh = [LU.BUMP[0], LU.BUMP[1], LU.FALL].reduce((m, a) => Math.max(m, t > a ? Math.exp(-(t - a) * 5) : 0), 0);
  const x = PLUM[0] + (t < 65.2 ? lerp(300, 60, seg(t, 64, 65.2)) : 60), z = PLUM[1] - 60, full = t > LU.FALL + .9;
  drawRibera(t, { hour: 10, fish: true, plums: full ? .45 : 1, shake: [PLUM[0], PLUM[1], sh * 3], smoke: .3,
    items: put_ => { actor(put_, 'tito', { ...titoWalk(t, t < 65.2), wide: bump || win(t, LU.FALL, LU.FALL + .8), happy: full, fill: full ? 'ciruelas' : undefined, blink: blinkAt(t, 1) }, x, bump ? hop(((t - 66.2) * 4) % 1, 18) : 0, z, { flip: t < 65.2 });
      put_(z - 6, () => plumsFall(t, LU.FALL, PLUM[0], PLUM[1] - 40, x, 60)); } });
  postFx(t, { tone: [255, 246, 232], vig: .55 });
}
function sceneLunesCocina(t) {
  const camW = { x: -120, y: -150, z: -120, zoom: .95, ty: 40 }, camS = frc(-190, 430, 1.8, -70, 30, 0, -100);
  SOL.on = 0; camSet(t < 77.6 ? camKeys(t, [[LU.IN, camW], [77.6, push(camW, 1.05)]]) : camKeys(t, [[77.6, camS], [LU.ETQ[0], push(camS, 1.08)]])); fill('#2a1c14');
  const n = Math.min(8, Math.floor(clamp((t - 74.0) / 9) * 8.99));
  drawCasita(t, { hour: 15, gifts: n, kinds: KINDS, pot: 1,
    items: put_ => { actor(put_, 'tito', { happy: !win(t, 80.4, 83.0), talk: win(t, 80.4, 83.0) && Math.floor(t * 6) % 2 === 0, fill: 'ciruelas', blink: blinkAt(t, 1) }, -140, 0, 420, { flip: true });
      put_(389, () => cucharon(t, -245, 120, 390)); } });
  postFx(t, { tone: [255, 236, 214], vig: .6 });
}
function sceneLunes(t) { if (t < LU.IN) sceneLunesHuerto(t); else if (t < LU.ETQ[0]) sceneLunesCocina(t); else insertoEtiqueta(t, LU.ETQ[0], LU.ETQ[1] + .5); }
/* =========================== MARTES · BUFANDAS =========================== */
const MA = { A: 88.0, LINE: 96.0, END: 110.0 };
function sceneMartes(t) {
  if (t < MA.LINE) {
    const cam = camKeys(t, [[MA.A, frc(640, 1020, 3.0, -170, 40, 0, 300)], [MA.LINE, frc(640, 1020, 3.6, -170, 40, 0, 300)]]); SOL.on = 0; camSet(cam); fill('#a8c4d8');
    drawRibera(t, { hour: 16, fish: true, smoke: .3, plums: .45, scarves: 0,
      items: put_ => { actor(put_, 'tito', { happy: true, blink: blinkAt(t, 1) }, 640, 120, 1020, { flip: true }); put_(1019, () => { agujas(t, 640, 200, 1018, lerp(10, 60, seg(t, MA.A, MA.LINE))); notas(t, 680, 200, 1018, 3); }); } });
    postFx(t, { tone: [255, 240, 220], vig: .55 }); return; }
  const cam = camKeys(t, [[MA.LINE, fr(1250, 1080, 1.45, -220, 20)], [MA.END, fr(1200, 1080, 1.6, -220, 20)]]); SOL.on = 0; camSet(cam); fill('#e0b090');
  drawRibera(t, { hour: lerp(18.0, 18.6, seg(t, MA.LINE, MA.END)), fish: true, smoke: .4, plums: .45, scarves: 6, wind: .35,
    items: put_ => actor(put_, 'tito', { happy: !win(t, 99.6, 104), talk: win(t, 99.6, 104) && Math.floor(t * 6) % 2 === 0, blink: blinkAt(t, 1) }, 1150, 0, 1040, { flip: false }) });
  postFx(t, { tone: [255, 228, 206], vig: .55 });
}
/* =========================== MIÉRCOLES · CASITAS DE PÁJARO =========================== */
const MI = { A: 110.0, BIRD: 119.6, SNEAK: [125.4, 131.0], LOOK: 129.0, END: 132.0 };
const BIRD_HOUSE = [ORI.WILLOW.x - 240 + 2 * 110, -300, ORI.WILLOW.z - 80];
/* un pájaro que llega volando y se mete en la casita (x, y, z del agujero) */
function pajaro(t, t0, H) { const u = clamp((t - t0) / 1.6); if (t < t0) return; const x = lerp(H[0] + 700, H[0], sm(u)), y = lerp(H[1] - 260, H[1] - 64, sm(u)) + Math.sin(u * 14) * 10 * (1 - u), p = PJ(x, y, H[2] - 2), s = PS(H[2]); if (u >= 1 && t > t0 + 2.4) return;
  const f = Math.sin(t * 30) * (1 - u * .6); ctx.fillStyle = 'rgb(110,150,220)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 9 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(90,120,190)'; ctx.beginPath(); ctx.moveTo(p[0] - 2 * s, p[1]); ctx.lineTo(p[0] - 12 * s, p[1] - 10 * s * f); ctx.lineTo(p[0] + 4 * s, p[1] - 2 * s); ctx.fill(); ctx.fillStyle = 'rgb(250,190,70)'; ctx.fillRect(p[0] - 12 * s, p[1] - 1 * s, 4 * s, 2 * s); }
function sceneMiercoles(t) {
  const B = ORI.BENCH, bench = frc(B.x + 40, B.z - 40, 2.6, -70, 70, 0, 300), willow = frc(BIRD_HOUSE[0], BIRD_HOUSE[2], 3.2, -300, 40, 0, 300), wide = frh(-700, 1000, 1.1, -160, 60, -280, 100);
  const cam = t < MI.BIRD ? camKeys(t, [[MI.A, bench], [MI.BIRD, push(bench, 1.06)]]) : t < 123.4 ? willow : t < MI.LOOK ? push(bench, 1.08) : wide;
  SOL.on = 0; camSet(cam); fill('#a8c4d8');
  const n = Math.min(12, Math.floor(clamp((t - MI.A - .6) / 8.5) * 12.99)), sneak = seg(t, MI.SNEAK[0], MI.SNEAK[1]);
  drawRibera(t, { hour: 11.5, fish: true, smoke: .3, plums: .45, scarves: 6, birdhouses: Math.min(6, n), hung: t > 117.0 ? 3 : 0,
    items: put_ => { const tx = B.x + 40, tz = B.z - 70, look = t > MI.LOOK;
      actor(put_, 'tito', { happy: !look && t < MI.SNEAK[0] || win(t, MI.BIRD + 1.8, 123.4), talk: win(t, 121.4, 123.0) || win(t, 129.6, 130.6), wide: win(t, MI.LOOK, MI.LOOK + 1.2), blink: blinkAt(t, 1) }, tx, 0, tz, { flip: look });
      if (t < MI.BIRD) put_(tz - 2, () => martillo(t, tx + 40, 110, tz - 2));
      put_(BIRD_HOUSE[2] - 3, () => pajaro(t, MI.BIRD, BIRD_HOUSE));
      /* algo cuadrado pasa detrás de los juncos, con un acordeón (Tito no llega a verlo) */
      if (sneak > 0 && sneak < 1) put_(1290, () => { const x = lerp(-2000, 400, sneak), y = -20 - Math.abs(Math.sin(sneak * 30)) * 6; pxDraw('tarifa', { ...walk(t, .12), laugh: true }, x, y, 1290, { flip: true }); acordeon(t, x - 70, 120, 1288, 1, 1); }); } });
  postFx(t, { tone: [255, 246, 232], vig: .55 });
}

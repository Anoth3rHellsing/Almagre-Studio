/* =====================================================================
   FRECUENCIA MEDIALUNA · ACTO I: CIUDAD REJILLA (la torre, la cabina, la lluvia, la parada, el autobús)
   ===================================================================== */
const SA = { END: 26.0 };
const SB = { A: 26.0, SONG: [35.6, 47.8], STARE: [47.8, 51.0], DOOR: 54.4, BOX: 61.5, CNT: [69.4, 72.2], LEAVE: [72.4, 74.4], PACK: [74.4, 77.0], OFF: 85.0, END: 88.0 };
const SC = { A: 88.0, DROP: 96.0, PICK: 99.6, END: 106.0 };
const SD = { A: 106.0, SIT: 108.4, COINS: [110.0, 114.4], BUS: [114.4, 116.4], TICKET: [116.6, 119.6], END: 122.0 };
const SE = { A: 122.0, TUNE: 127.6, SLEEP: 131.6, TITLE: [133.4, 141.2], END: 142.0 };
/* ---------- la torre ---------- */
function camTorre(t) { return camKeys(t, [[0, { x: 300, y: -170, zoom: .8, ty: 140 }], [7.0, { x: 200, y: -200, zoom: .85, ty: 140 }], [SA.END, { x: 0, y: -4215, zoom: 3.6, ty: 0 }]]); }
function sceneTorre(t) {
  SOL.on = 0; camSet(camTorre(t)); fill('#14161e');
  drawRejilla(t, { lolaWin: t > 12 });
  grade([150, 156, 190]); rainScreen(t, 1); postFx(t, { tone: [214, 222, 240], vig: .7 });
}
/* ---------- la cabina ---------- */
function lolaCab(t) {
  const S = CB.SEAT, dance = win(t, SB.SONG[0], SB.SONG[1]), beat = Math.floor((t - SB.SONG[0]) / (60 / 132)) % 2;
  const f = { phones: t < SB.PACK[1], blink: (t * .45) % 1 < .05,
    happy: win(t, 27, 35.6) || (dance && beat === 0) || win(t, 51.0, 54.4), sing: (dance && beat === 1) || win(t, 44.4, 47.6),
    wide: win(t, SB.DOOR, 56) || win(t, 58.4, 60.4), sad: t > 60.4, tears: t > SB.OFF + .6 };
  return { x: S.x, y: S.y + (dance ? Math.abs(Math.sin(t * PI * 132 / 60)) * 4 : 0), z: S.z, f, rot: dance ? Math.sin(t * PI * 132 / 60) * .06 : 0 };
}
function becCab(t) {
  if (t < SB.DOOR + .3 || t > SB.LEAVE[1]) return null;
  const P = [[SB.DOOR + .3, -420, 390], [56.0, -150, 470], [SB.LEAVE[0], -150, 470], [SB.LEAVE[1], -430, 390]], R = route(t, P);
  return { x: R.x, z: R.z, f: { ...(R.moving ? walk(t, .26) : {}), blink: (t * .4) % 1 < .05 }, flip: R.dir < 0 };
}
const cabDoor = t => { let a = 0; for (const [t0, t1] of [[SB.DOOR, SB.DOOR + 2.4], [SB.LEAVE[0], SB.LEAVE[1] + .6]]) { if (t < t0 || t > t1) continue; const u = (t - t0) / (t1 - t0); a = Math.max(a, 1.2 * Math.sin(Math.min(1, u * 1.6) * PI / 2) * (u > .7 ? 1 - (u - .7) / .3 : 1)); } return a; };
function camCab(t) {
  const wide = fr(0, 600, 1.4, -110, 0), lola = fr(CB.SEAT.x, CB.SEAT.z, 3.4, -100, 0, -20), cnt = fr(300, 620, 2.2, -170, 0, -20), duo = fr(-60, 560, 1.6, -80, 10);
  if (t < 31.6) return camKeys(t, [[SB.A, push(wide, .95)], [31.6, wide]]);
  if (t < SB.SONG[0]) return lola;
  if (t < 44.4) return camKeys(t, [[SB.SONG[0], wide], [44.4, push(wide, 1.05)]]);
  if (t < SB.STARE[0]) return lola;
  if (t < SB.STARE[1]) return camKeys(t, [[SB.STARE[0], cnt], [SB.STARE[1], push(cnt, 1.12)]]);
  if (t < SB.DOOR) return push(lola, 1.1);
  if (t < 66.2) return duo;
  if (t < SB.CNT[0]) return lola;
  if (t < SB.LEAVE[1]) return duo;
  if (t < SB.OFF + .8) return camKeys(t, [[SB.LEAVE[1], push(lola, .9)], [SB.OFF + .8, push(lola, 1.2)]]);
  return camKeys(t, [[SB.OFF + .8, wide], [SB.END + 1, push(wide, .9)]]);
}
function sceneCab(t) {
  if (win(t, SB.CNT[0], SB.CNT[1]) || win(t, SB.STARE[0], 49.8)) { contadorBig(t, 0); return; }
  SOL.on = 0; camSet(camCab(t)); fill('#120c14');
  const L = lolaCab(t), B = becCab(t), off = t > SB.OFF, music = win(t, SB.SONG[0], SB.SONG[1]);
  drawCabina(t, { onAir: !off, ledOff: off, listeners: 0, doorAng: cabDoor,
    desk: { music, spin: t < SB.PACK[0] && t > SB.SONG[0] - .5, lines: () => false, noDeck: false },
    items: put_ => {
      put_(CB.SEAT.z + 2, () => stool(CB.SEAT.x, CB.SEAT.z + 4, 46));
      put_(CB.SEAT.z, () => { pxDraw('lola', L.f, L.x, L.y, L.z, { rot: L.rot }); posMark('lola', L.x, L.y, L.z, 90); });
      put_(CB.DESK.z0 - 1, () => micArm(CB.SEAT.x + 30, 96, CB.DESK.z1 + 10));
      if (t > SB.BOX) put_(CB.DESK.z0 + 10, () => { recordBox(-60, 70, CB.DESK.z0 + 20, t); if (win(t, SB.PACK[0], SB.PACK[1])) { const u = ((t - SB.PACK[0]) * 1.4) % 1, a = PJ(lerp(-150, -60, u), -70 - 18 * Math.sin(u * PI), CB.DESK.z0 + 40), s = PS(CB.DESK.z0); ctx.fillStyle = 'rgb(20,18,22)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], 9 * s, 3 * s, u * 3, 0, TAU); ctx.fill(); } });
      if (B) put_(B.z, () => { pxShadow('becario', B.x, B.z, 0); pxDraw('becario', B.f, B.x, 0, B.z, { flip: B.flip }); posMark('becario', B.x, 0, B.z, 63); if (t < SB.BOX) recordBoxEmpty(B.x + (B.flip ? -26 : 26), 34, B.z - 2); });
    } });
  if (off) grade([120, 110, 150]);
  postFx(t, { tone: off ? [200, 204, 236] : [255, 226, 240], vig: .7 });
}
function recordBoxEmpty(x, y, z) { const s = PS(z), p = PJ(x, -y, z); ctx.fillStyle = 'rgb(196,150,96)'; ctx.fillRect(p[0] - 18 * s, p[1] - 16 * s, 36 * s, 18 * s); ctx.fillStyle = 'rgb(166,120,74)'; ctx.fillRect(p[0] - 18 * s, p[1] - 16 * s, 36 * s, 3 * s); }
/* ---------- la calle bajo la lluvia ---------- */
function lolaCalle(t) {
  const x0 = -620, x1 = 900, u1 = (SC.DROP - SC.A) / (SC.END - SC.A);
  let x; if (t < SC.DROP) x = lerp(x0, 60, seg(t, SC.A, SC.DROP)); else if (t < SC.PICK) x = 60; else x = lerp(60, x1, seg(t, SC.PICK, SC.END + 2));
  const mv = t < SC.DROP || t > SC.PICK, bend = win(t, 97.6, 99.2);
  return { x, z: 600, f: { sad: true, blink: (t * .4) % 1 < .07, tears: t > 99.6, ...(mv ? walk(t, .42) : {}) }, rot: bend ? .35 : 0 };
}
function camCalleR(t) {
  if (t < SC.DROP) { const L = lolaCalle(t); return { x: L.x + 60, y: -150, zoom: 1.35, ty: 70 }; }
  if (t < SC.PICK + .6) return fr(60, 620, 2.6, -40, 30);
  const L = lolaCalle(t); return camKeys(t, [[SC.PICK + .6, { x: L.x + 60, y: -150, zoom: 1.35, ty: 70 }], [SC.END, { x: L.x - 200, y: -260, zoom: .9, ty: 120 }]]);
}
function sceneCalleR(t) {
  SOL.on = 0; camSet(camCalleR(t)); fill('#14161e');
  const L = lolaCalle(t);
  drawRejilla(t, { refl: [reflDe('lola', L.f, L.x, 0, L.z)], items: put_ => {
    put_(L.z, () => { pxDraw('lola', L.f, L.x, 0, L.z, { rot: L.rot }); posMark('lola', L.x, 0, L.z, 90); if (t < SC.DROP || t > SC.PICK) recordBox(L.x + 30, 36, L.z - 4, t); else recordBox(L.x + 40, 0, L.z + 10, t);
      /* el disco que se cae al charco */
      if (win(t, SC.DROP, SC.PICK)) { const u = seg(t, SC.DROP, SC.DROP + .5), p = PJ(L.x - 20 + u * 30, -lerp(40, 1, eio(u)), L.z - 18), s = PS(L.z); ctx.fillStyle = 'rgb(20,18,22)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 14 * s, u < 1 ? 14 * s * (1 - u * .8) : 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(236,120,168)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 5 * s, u < 1 ? 5 * s : 1.5 * s, 0, 0, TAU); ctx.fill();
        if (u >= 1) for (let k = 0; k < 3; k++) { const ph = ((t - SC.DROP - .5) * .7 + k / 3) % 1; ctx.strokeStyle = `rgba(220,230,250,${.6 * (1 - ph)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(p[0], p[1], (14 + ph * 40) * s, (4 + ph * 10) * s, 0, 0, TAU); ctx.stroke(); } } });
  } });
  grade([140, 146, 180]); rainScreen(t, 1); postFx(t, { tone: [210, 218, 240], vig: .72 });
}
/* ---------- la parada ---------- */
function paintBusN() { const S = spr([-300, -300, 300, 4], 1.4), g = S.g; g.fillStyle = 'rgb(90,96,106)'; g.beginPath(); g.roundRect(-290, -280, 580, 250, 18); g.fill(); g.fillStyle = 'rgba(255,230,180,.8)'; for (let i = 0; i < 6; i++) g.fillRect(-260 + i * 86, -250, 70, 90); g.fillStyle = 'rgb(30,32,36)'; g.fillRect(-290, -60, 580, 22); for (const x of [-190, 190]) { g.fillStyle = 'rgb(24,24,28)'; g.beginPath(); g.arc(x, -24, 30, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(20,20,24)'; g.fillRect(-180, -276, 300, 22); g.fillStyle = 'rgb(255,170,60)'; g.font = '700 18px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('NOCTURNO · DESTINO: CUALQUIERA', -30, -259); return S; }
const busX = t => t < SD.BUS[0] ? -3000 : t < SD.BUS[1] ? lerp(-2400, RJ.STOP.x + 140, 1 - Math.pow(1 - seg(t, SD.BUS[0], SD.BUS[1]), 2)) : t < SD.END - .4 ? RJ.STOP.x + 140 : RJ.STOP.x + 140 + 400 * Math.pow(t - SD.END + .4, 2);
function lolaParada(t) {
  if (t < SD.SIT) { const u = seg(t, SD.A, SD.SIT); return { x: lerp(RJ.STOP.x - 500, RJ.STOP.x - 40, u), y: 0, z: 600, f: { sad: true, ...walk(t, .42) } }; }
  if (t < 119.6) return { x: RJ.STOP.x - 40, y: 26, z: 604, f: { sad: true, blink: (t * .35) % 1 < .1, wide: win(t, SD.BUS[0], SD.BUS[1] + .4) } };
  const u = seg(t, 119.6, 121.4); return { x: lerp(RJ.STOP.x - 40, RJ.STOP.x + 40, u), y: 0, z: lerp(604, 800, u), f: { sad: true, ...walk(t, .42) }, gone: t > 121.4 };
}
function sceneParada(t) {
  if (win(t, SD.COINS[0], SD.COINS[1])) { monedas(t, seg(t, SD.COINS[0] + .2, SD.COINS[1] - .6)); return; }
  if (win(t, SD.TICKET[0], SD.TICKET[1])) { billete(t, seg(t, SD.TICKET[0], SD.TICKET[1])); return; }
  SOL.on = 0; camSet(t < SD.BUS[0] ? fr(RJ.STOP.x - 60, 600, 2.0, -80, 30) : { x: RJ.STOP.x, y: -170, zoom: 1.2, ty: 80 }); fill('#14161e');
  const L = lolaParada(t);
  drawRejilla(t, { noWalkers: true, refl: L.gone ? [] : [reflDe('lola', L.f, L.x, L.y, L.z)], items: put_ => {
    if (!L.gone) put_(L.z, () => { pxDraw('lola', L.f, L.x, L.y, L.z); posMark('lola', L.x, L.y, L.z, 90); recordBox(L.x + 34, L.y + 30, L.z - 4, t); });
    put_(900, () => { if (!PROPX.busN) PROPX.busN = paintBusN(); bill(PROPX.busN, busX(t), 0, 900); const p = PJ(busX(t) + 290, -60, 900); LGT(p[0], p[1], 260 * PS(900), '255,230,180', .6); });
  } });
  grade([140, 146, 180]); rainScreen(t, .8); postFx(t, { tone: [210, 218, 240], vig: .72 });
}
const PROPX = {};
/* ---------- el autobús ---------- */
function sceneBus(t) {
  const sleep = t > SE.SLEEP, f = { sad: !sleep, sleep, blink: !sleep && (t * .3) % 1 < .1, tears: win(t, 124, SE.SLEEP) };
  busInterior(t, { rain: true, face: f, dawn: sm(seg(t, 139, SE.END + .5)) * .6 });
  if (win(t, SE.TUNE, SE.TUNE + 3.4)) { const k = H / 1000; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .5; for (let i = 0; i < 300; i++) { ctx.fillStyle = hsh(i, Math.floor(t * 30)) > .5 ? '#fff' : '#000'; ctx.fillRect(W * .44 + (hsh(i, 1) - .5) * 160 * k, H * .55 + (hsh(i, 2) - .5) * 160 * k, 3 * k, 3 * k); } ctx.restore(); T0(); }
  tituloNeon(t, sm(seg(t, SE.TITLE[0], SE.TITLE[0] + 1.6)) * (1 - sm(seg(t, SE.TITLE[1] - 1.2, SE.TITLE[1]))));
  postFx(t, { tone: [214, 216, 240], vig: .7 });
}

/* =====================================================================
   EL JURAMENTO ROTO · I · EL PRÓLOGO (las tres gotas), LA NIÑEZ EN VELILLA (el juramento en el porche)
   y LA LLEGADA A CIRIAL (las barcas, y Ofelia en su roca)
   ===================================================================== */
const COLS3 = [[222, 72, 64], [118, 150, 214], [240, 228, 202]];   // las ceras de Candela, Lucio y Pábilo
/* =========================== PRÓLOGO · LAS TRES GOTAS =========================== */
const PRO = { A: 42.0, END: 52.0 };
function scenePrologo(t) { insertoGotas(t, PRO.A, { big: 1.25, cols: COLS3, drops: [.9, 1.9, 2.9], thread: 4.1, title: ['EL JURAMENTO ROTO', 'Episodio I', 5.3, 9.0] }); fadeTo('#000', 1 - seg(t, PRO.A, PRO.A + .6)); }
/* =========================== VELILLA · EL JURAMENTO =========================== */
const NI = { A: 52.0, JUMP: [59.6, 60.6], INS: [69.0, 73.6], THREAD: 73.8, VOW: [74.4, 78.0], END: 80.0 };
const NI_P = { lucio: [-430, 101, 1430], candela: [210, 55, 1300], pabilo: [-10, 36, 1190] };
function candelaNI(t) {
  if (t < NI.JUMP[0]) return { x: 330, y: 0, z: 1090, f: { nino: true, happy: true, blink: blinkAt(t, 2), talk: false } };
  const u = seg(t, NI.JUMP[0], NI.JUMP[1]); return { x: lerp(330, NI_P.candela[0], u), y: lerp(0, 55, u) + hop(u, 70), z: lerp(1090, NI_P.candela[2], u), f: { nino: true, happy: true, wide: u > 0 && u < 1, legL: u > 0 && u < 1 ? 1 : 0 } };
}
function camNI(t) {
  const est = fr(0, 1900, .62, -260, 30), porch = fcm(-90, 1320, 2.6, -80, 70, 0, 600), luc = fcm(-410, 1430, 6.0, -132, 70, 0, 800), pab = fcm(10, 1190, 7.0, -62, 60, 0, 800), vow = fcm(-90, 1300, 3.0, -80, 90, 0, 600);
  if (t < 55.4) return camKeys(t, [[NI.A, est], [55.4, push(est, 1.15)]]);
  if (t < 59.2) return camKeys(t, [[55.4, luc], [59.2, push(luc, 1.05)]]);
  if (t < 62.2) return camKeys(t, [[59.2, porch], [62.2, push(porch, 1.04)]]);
  if (t < 65.0) return pab;
  if (t < NI.INS[0]) return camKeys(t, [[65.0, luc], [NI.INS[0], push(luc, 1.08)]]);
  return camKeys(t, [[NI.INS[1], vow], [NI.END, push(vow, 1.1)]]);
}
function sceneNinez(t) {
  if (t >= NI.INS[0] && t < NI.INS[1]) return insertoGotas(t, NI.INS[0] - .5, { cols: COLS3, drops: [.6, 1.6, 2.6], thread: 99, big: 1.8 });
  SOL.on = 0; camSet(camNI(t)); fill('#101828');
  const C = candelaNI(t), vow = seg(t, NI.THREAD, NI.THREAD + 1.2), talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  drawPorche(t, { hour: 21.6, lit: 1, lamp: 1 + .5 * vow * (1 - seg(t, 77.5, 79)), season: 'verano', wind: .25, moon: { x: -2400, y: -15000 },
    items: put_ => {
      actor(put_, 'lucio', { nino: true, talk: talk(56.0, 58.4) || talk(65.2, 66.2) || talk(74.4, 75.4), happy: t > 74, thread: vow > 0, blink: blinkAt(t, 1) }, NI_P.lucio[0], NI_P.lucio[1], NI_P.lucio[2], { zs: 1400 });
      actor(put_, 'candela', { ...C.f, talk: talk(59.4, 61.4) || talk(75.6, 76.6), thread: vow > 0 }, C.x, C.y, C.z, { flip: true });
      actor(put_, 'pabilo', { nino: true, blink: blinkAt(t, 5) || win(t, 62.4, 62.7), talk: talk(62.6, 64.6) || talk(76.8, 77.9), happy: t > 76.8, wide: win(t, 59.6, 61), thread: vow > 0 }, NI_P.pabilo[0], NI_P.pabilo[1], NI_P.pabilo[2], { zs: 1188 });
      /* el libro de Pábilo, que flota abierto delante de él (lo cierra cuando habla) */
      put_(1180, () => { const p = PJ(NI_P.pabilo[0] + 34, -(NI_P.pabilo[1] + 38 + Math.sin(t * 2) * 2), 1180), s = PS(1180), open = t < 62.4 ? 1 : .2; ctx.fillStyle = 'rgb(120,40,40)'; ctx.fillRect(p[0] - 14 * s * open - 2 * s, p[1] - 10 * s, (28 * open + 4) * s, 20 * s); ctx.fillStyle = 'rgb(250,244,226)'; if (open > .5) { ctx.fillRect(p[0] - 13 * s, p[1] - 9 * s, 12 * s, 17 * s); ctx.fillRect(p[0] + 1 * s, p[1] - 9 * s, 12 * s, 17 * s); } });
      /* el dedal en la barandilla, con la cera ya fundida */
      if (t > NI.INS[1]) put_(1262, () => { const p = PJ(60, -100, 1262), s = PS(1262); ctx.fillStyle = 'rgb(200,204,214)'; ctx.fillRect(p[0] - 7 * s, p[1] - 11 * s, 14 * s, 11 * s); ctx.fillStyle = 'rgb(214,60,70)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 11 * s, 7 * s, 2 * s, 0, 0, TAU); ctx.fill(); });
    },
    fx: t2 => { if (vow > 0) { const k = .9 * vow * (1 - .5 * seg(t2, 78.4, 80)); hiloRojo(t2, [[NI_P.lucio[0], NI_P.lucio[1] + 8, NI_P.lucio[2]], [C.x, C.y + 6, C.z], [NI_P.pabilo[0], NI_P.pabilo[1] + 6, NI_P.pabilo[2]]], k, { loop: true, sag: 18 }); }
      if (win(t2, NI.THREAD, NI.THREAD + 1.4)) motas(t2, -60, 70, 1300, 30, seg(t2, NI.THREAD, NI.THREAD + 1.4), '255,120,110', 200); } });
  postFx(t, { tone: [255, 238, 226], vig: .6 });
}
/* =========================== CIRIAL · LAS BARCAS =========================== */
const LA = { A: 80.0, BOAT: 86.0, ROCK: 93.0, END: 100.0 };
const BOATS = [[0, 900, 2600], [1, -500, 3600], [2, 1500, 4300], [3, -1500, 5200], [4, 300, 5600]];
const boatPos = (t, i, x0, z0) => { const u = (t - LA.A) / 20; return [x0 - 260 * u, z0 + 1600 * u]; };
function trioBoat(t) { const u = seg(t, LA.A, LA.END); return [lerp(700, 380, u), lerp(1900, 2900, u)]; }
function camLA(t) {
  const [bx, bz] = trioBoat(t), wide = frh(200, 3400, .6, -500, 10, -600), boat = fcm(bx, bz, 3.3, -55, 70, 0, bz - 900), rock = fcm(-720, 820, 3.2, -140, 60, 0, 300);
  if (t < LA.BOAT) return camKeys(t, [[LA.A, wide], [LA.BOAT, push(wide, 1.12)]]);
  if (t < LA.ROCK) return boat;
  return camKeys(t, [[LA.ROCK, rock], [LA.END, push(rock, 1.1)]]);
}
function sceneLlegada(t) {
  SOL.on = 0; camSet(camLA(t)); fill('#203048');
  const [bx, bz] = trioBoat(t), talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  drawLago(t, { hour: lerp(19.2, 19.7, seg(t, LA.A, LA.END)), mist: .25, flames: 1, windows: .8, fanal: .7, wind: .2,
    items: put_ => {
      BOATS.forEach(([i, x0, z0]) => { const [x, z] = boatPos(t, i, x0, z0); put_(z, () => { const S = lagoBoat(t, x, z, { wake: true }); S.forEach((q, k) => { if ((i + k) % 3 === 2) return; const id = 'vela' + (1 + (i * 3 + k) % 8); velaPx(id, { blink: blinkAt(t, i * 3 + k) }, q[0], q[1], q[2], { noMark: true }); }); }); });
      put_(bz, () => { const S = lagoBoat(t, bx, bz, { wake: true });
        velaPx('candela', { happy: true, talk: talk(87.0, 89.6), wide: win(t, 86.6, 87.2) }, S[0][0], S[0][1], S[0][2]);
        velaPx('lucio', { talk: talk(90.2, 92.4), smirk: t > 92.4 }, S[1][0], S[1][1], S[1][2]);
        velaPx('pabilo', { blink: blinkAt(t, 5), happy: win(t, 88, 90) }, S[2][0], S[2][1], S[2][2], { flip: true }); });
      actor(put_, 'ofelia', { blink: blinkAt(t, 7), sad: t > LA.ROCK + 3.6 }, LG.ROCK.x, LG.ROCK.top, LG.ROCK.z - 20, { rot: -.19, flip: true, zs: LG.ROCK.z - 30 });
    } });
  postFx(t, { tone: [255, 236, 226], vig: .6 });
}

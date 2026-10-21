/* =====================================================================
   EL JURAMENTO ROTO · II · LA LUNA LLENA: el prólogo (las tres gotas, la luna, el hilo que se tensa), Lucio en la celda,
   el escudo que se apaga en la torre (Ofelia reconoce el hilo) y Candela, que ya no puede encender nada
   ===================================================================== */
const COLS3B = [[222, 72, 64], [118, 150, 214], [44, 150, 90]];   // Candela, Lucio y el verde nuevo de Pábilo
/* =========================== PRÓLOGO =========================== */
const P2 = { A: 26.0, END: 37.0 };
function scenePrologo2(t) { insertoGotas(t, P2.A, { big: 1.25, cols: COLS3B, drops: [.5, 1.2, 1.9], thread: 2.6, moon: [3.0], tight: 4.6, text: [['La traición los separó.', 'El juramento, no.'], 4.6, 7.8], title: ['EL JURAMENTO ROTO', 'Episodio II · La Deuda de Cera', 8.0, 11.0] }); fadeTo('#000', 1 - seg(t, P2.A, P2.A + .6)); }
/* =========================== LA CELDA =========================== */
const CL = { A: 37.0, TRY: 40.6, BURN: 41.8, END: 60.0 };
function camCL(t) { const wide = fcm(-60, 760, 1.25, -170, 40, 0, -100), close = fcm(-300, 600, 3.6, -100, 50, 0, 200);
  if (t < 40.2) return camKeys(t, [[CL.A, wide], [40.2, push(wide, 1.1)]]); return camKeys(t, [[40.2, close], [CL.END, push(close, 1.08)]]); }
function sceneCelda(t) {
  SOL.on = 0; camSet(camCL(t)); fill('#0c0c14');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, tryU = seg(t, CL.TRY, CL.BURN), burn = t > CL.BURN ? Math.exp(-(t - CL.BURN) * 1.4) : 0;
  drawCelda(t, { moon: 1, lamp: .5,
    items: put_ => { actor(put_, 'lucio', { fk: t < CL.BURN ? lerp(.4, 1.1, tryU) : lerp(.3, .45, seg(t, 46, 50)), thread: true, hurt: win(t, CL.BURN, 45.6), lidded: t > 45.6, talk: talk(44.4, 45.0) || talk(46.0, 47.0) || talk(48.0, 51.0) || talk(52.4, 55.4), smirk: t > 55.2, sad: win(t, 45.6, 52) }, -320, 45, 600, { zs: 560 }); },
    fx: t2 => { const c = PJ(-320, -52, 600); LGF(c[0], c[1], (60 + 160 * burn) * PS(600), '230,40,60', .35 + .7 * burn); if (burn > .02) motas(t2, -320, 52, 600, 14, seg(t2, CL.BURN, CL.BURN + 1.2), '255,90,90', 40); } });
  postFx(t, { tone: [220, 226, 255], vig: .7 });
}
/* =========================== LA TORRE: EL ESCUDO QUE SE APAGA =========================== */
const TM = { A: 60.0, MUR: 61.0, DIE: 63.0, FALL: 63.6, RUN: [64.0, 65.4], SEE: 66.6, END: 82.0 };
function camTM(t) { const wide = fcm(0, 1300, 1.6, -100, 70, 0, 300), two = fcm(0, 1300, 2.6, -60, 70, 0, 600), of = fcm(140, 1300, 3.4, -60, 60, 0, 700);
  if (t < TM.RUN[1]) return camKeys(t, [[TM.A, wide], [TM.RUN[1], push(wide, 1.08)]]); if (t < 74.0) return camKeys(t, [[TM.RUN[1], two], [74.0, push(two, 1.05)]]); return of; }
function sceneTorreLuna(t) {
  SOL.on = 0; camSet(camTM(t)); fill('#0c1020');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, run = seg(t, ...TM.RUN), down = t > TM.FALL, sh = seg(t, TM.MUR, TM.MUR + .3) * (t < TM.DIE ? 1 : 1 - seg(t, TM.DIE, TM.DIE + .4)), pull = seg(t, TM.SEE - .4, TM.SEE + .6);
  drawTorre(t, { hour: 22.5, moon: { x: 0, y: -11000, r: 60 },
    items: put_ => {
      actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: t < TM.DIE ? 1 : .35, hurt: win(t, TM.FALL, 70), sad: t > 70, thread: t > TM.DIE, talk: talk(77.6, 81.2), blink: blinkAt(t, 5) }, -120, down ? -8 : 0, 1300, { zs: 1300 });
      actor(put_, 'ofelia', { talk: talk(64.4, 65.4) || talk(68.4, 71.4) || talk(72.0, 74.0) || talk(74.6, 77.2), wide: win(t, TM.DIE, TM.SEE + 1), sad: t > 74.6, ...(run > 0 && run < 1 ? walk(t, .14) : {}), blink: blinkAt(t, 7) }, lerp(420, 30, sm(run)), 0, lerp(1500, 1320, sm(run)), { rot: -.19, flip: true });
      put_(1290, () => { const wp = wandPose('pabilo', -120, 0, 1300, 1, t, t < TM.DIE ? [200, 60] : null); varita(t, wp.x, wp.y - (down ? 30 : 0), wp.z, down ? .2 : wp.a, 'verdin', { ribbon: false }); });
    },
    fx: t2 => { if (sh > .01) muralla(t2, -40, 60, 1270, 90, '110,240,140', sh * (t2 > TM.DIE - .8 ? (Math.sin(t2 * 40) > 0 ? 1 : .2) : 1), 0);
      if (t2 > TM.DIE) { const k = .6 + .4 * Math.sin(t2 * 6); hiloRojo(t2, [[-220, 8, 1300], [-20, 8, 1300]], (t2 < TM.SEE ? .9 : 1.3) * k, { tense: true, sag: 0 }); hiloRojo(t2, [[-20, 8, 1300], [700, 30, 2600]], .5 * pull, { sag: 20 }); hiloRojo(t2, [[-220, 8, 1300], [-1600, 30, 2600]], .5 * pull, { sag: 20 }); } } });
  postFx(t, { tone: [220, 228, 255], vig: .65 });
}
/* =========================== CANDELA YA NO PUEDE ENCENDER NADA =========================== */
const HB = { A: 82.0, ALUMBRA: 83.0, FIZZ: 84.0, INS: [88.0, 92.0], SAY: 93.0, END: 96.0 };
function camHB(t) { const a = fcm(-900, 1330, 2.8, -70, 60, 0, 500), b = fcm(-960, 1320, 3.8, -60, 50, 0, 800); return t < 86.4 ? a : camKeys(t, [[HB.INS[1], b], [HB.END, push(b, 1.06)]]); }
function sceneSinLuz(t) {
  if (t >= HB.INS[0] && t < HB.INS[1]) return insertoCarta(t, HB.INS[0] - 3.6, [['Candela:', -250, -150, 46], ['Nunca fui yo.', -230, -50, 56], ['Fue Lucio.', -230, 40, 56], ['—P.', 120, 150, 50]], { burnt: true, dur: .1 });
  SOL.on = 0; camSet(camHB(t)); fill('#0c0a10');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  drawSalon(t, { hour: 23.5, fire: .2, candles: 0, fanal: { k: .1 }, banners: false, tables: false, moon: .9,
    items: put_ => { actor(put_, 'candela', { fk: win(t, HB.ALUMBRA, HB.FIZZ) ? 1.1 : .5, thread: true, talk: talk(83.0, 84.2) || talk(93.0, 95.2), sad: win(t, HB.FIZZ, HB.SAY), angry: t > HB.SAY, blink: blinkAt(t, 2) }, -960, 0, 1320, { flip: true });
      put_(1330, () => saCandelabra(t, -700, 0, 1330, 0, 4)); put_(1310, () => { const wp = wandPose('candela', -960, 0, 1320, 1, t, win(t, HB.ALUMBRA, HB.FIZZ + .4) ? [-700, 150] : null); varita(t, wp.x, wp.y, wp.z, wp.a, 'brasa', { glow: win(t, HB.ALUMBRA, HB.FIZZ) ? .4 : 0 }); }); },
    fx: t2 => { if (win(t2, HB.FIZZ, HB.FIZZ + 1)) { motas(t2, -700, 150, 1320, 8, seg(t2, HB.FIZZ, HB.FIZZ + 1), '255,170,90', 20); humo(t2, HB.FIZZ, -700, 150, 1320, .8, 1.6); } const c = PJ(-960, -8, 1320); LGF(c[0], c[1], 70 * PS(1320), '230,40,60', .5 + .2 * Math.sin(t2 * 5)); } });
  postFx(t, { tone: [230, 226, 250], vig: .7 });
}

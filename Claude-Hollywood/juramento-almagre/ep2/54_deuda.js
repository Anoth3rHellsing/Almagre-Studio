/* =====================================================================
   EL JURAMENTO ROTO · II · LA DEUDA: la carta en el patio nevado (los hilos estallan; la tercera hebra se pierde en la oscuridad),
   la Casa Lacre y el libro de los juramentos, la fuga de Lucio y la orilla al amanecer (Ofelia se sienta por fin a su lado)
   ===================================================================== */
/* =========================== EL PATIO NEVADO: LA CARTA =========================== */
const NV = { A: 96.0, IN: [96.0, 98.6], LETTER: 99.0, NEAR: [105.0, 106.4], FLARE: 106.2, WIDE: 109.4, GO: [117.0, 124.0], END: 124.0 };
const NV_P = { pabilo: [140, 1400], ofelia: [380, 1460] };
function camNV(t) { const two = fcm(0, 1400, 2.4, -55, 70, 0, 500), c = fcm(-150, 1400, 3.4, -55, 60, 0, 700), p = fcm(120, 1400, 3.4, -55, 60, 0, 700), wide = fcm(0, 1600, 1.0, -120, 80, 0, 200);
  if (t < 99.0) return two; if (t < 102.4) return c; if (t < 105.0) return p; if (t < NV.WIDE) return camKeys(t, [[105.0, two], [NV.WIDE, push(two, 1.08)]]); if (t < NV.GO[0]) return camKeys(t, [[NV.WIDE, wide], [NV.GO[0], push(wide, 1.05)]]); return wide; }
function scenePatioCarta(t) {
  SOL.on = 0; camSet(camNV(t)); fill('#c8d0e0');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, inU = seg(t, ...NV.IN), near = seg(t, ...NV.NEAR), go = seg(t, ...NV.GO), cx = lerp(-900, -220, sm(inU)) + 120 * sm(near), fl = t > NV.FLARE ? 1 : 0;
  drawPatio(t, { hour: 11, snow: 1, fall: .25, season: 'invierno', wind: .2,
    items: put_ => {
      actor(put_, 'candela', { fk: .55, thread: true, talk: talk(97.0, 97.8) || talk(99.4, 101.6) || talk(113.0, 114.0), sad: t > 102.6, wide: win(t, NV.FLARE, NV.WIDE), ...(inU > 0 && inU < 1 || go > 0 && go < 1 ? walk(t, .25) : {}), blink: blinkAt(t, 2) }, cx + go * 200, 0, 1400 + go * 700, { flip: go > 0 ? false : false });
      actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: .55, thread: true, sad: t < NV.FLARE, wide: win(t, NV.FLARE, NV.WIDE), talk: talk(102.6, 104.6), ...(go > 0 && go < 1 ? walk(t, .25) : {}), blink: blinkAt(t, 5) }, NV_P.pabilo[0] + go * 260, 0, NV_P.pabilo[1] + go * 700, { flip: true });
      actor(put_, 'ofelia', { talk: talk(113.4, 114.8) || talk(115.4, 116.4), wide: win(t, NV.FLARE, 109), ...(go > 0 && go < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 7) }, NV_P.ofelia[0] + go * 300, 0, NV_P.ofelia[1] + go * 700, { rot: -.19, flip: true });
      /* la carta medio quemada, que Candela le tiende */
      if (t > NV.LETTER && t < 109.4) put_(1390, () => cartaMundo(t, cx + 90 + 30 * seg(t, NV.LETTER, NV.LETTER + .8), 70 + Math.sin(t * 2) * 4, 1390, Math.sin(t * 1.4) * .15, .35, {}));
    },
    fx: t2 => { const A = [cx + go * 200, 8, 1400 + go * 700], B = [NV_P.pabilo[0] + go * 260, 8, NV_P.pabilo[1] + go * 700], k = fl ? 1.4 + .4 * Math.sin(t2 * 10) * Math.exp(-(t2 - NV.FLARE) * .6) : .3 + .5 * near;
      hiloRojo(t2, [A, B], k, { sag: 6 }); if (fl) { const u = seg(t2, NV.FLARE, NV.FLARE + 1.6); hiloRojo(t2, [[(A[0] + B[0]) / 2, 8, A[2]], [lerp((A[0] + B[0]) / 2, -1500, u), 40, lerp(A[2], 2650, u)]], .9 * k, { sag: 30 }); const c = PJ((A[0] + B[0]) / 2, -8, A[2]); if (t2 < NV.FLARE + 1.2) LGF(c[0], c[1], 300 * PS(A[2]), '230,40,60', 1.2 * (1 - seg(t2, NV.FLARE, NV.FLARE + 1.2))); } } });
  postFx(t, { tone: [246, 248, 255], vig: .5 });
}
/* =========================== LA CASA LACRE: EL LIBRO DE LOS JURAMENTOS =========================== */
const LC = { A: 124.0, INS: [129.6, 140.4], END: 152.0 };
function insertoLibroPactos(t, t0) { insFondo([20, 30, 24]); const k = insK(), u = t - t0, w = 980 * k, h = 600 * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-w / 2 + 12 * k, -h / 2 + 16 * k, w, h); ctx.fillStyle = 'rgb(60,40,30)'; ctx.fillRect(-w / 2 - 14 * k, -h / 2 - 10 * k, w + 28 * k, h + 20 * k);
  for (const sx of [-1, 1]) { const g = ctx.createLinearGradient(sx * w / 2, 0, 0, 0); g.addColorStop(0, 'rgb(226,212,176)'); g.addColorStop(1, 'rgb(244,234,206)'); ctx.fillStyle = g; ctx.fillRect(sx < 0 ? -w / 2 : 0, -h / 2, w / 2, h); }
  ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-6 * k, -h / 2, 12 * k, h); ctx.restore(); T0();
  insText('Libro de los Juramentos', W / 2 - w / 4, H / 2 - h * .38, 28 * k, '"Cinzel", serif', 'rgb(90,40,30)', { w: 700 }); insText('de Cera', W / 2 - w / 4, H / 2 - h * .31, 24 * k, '"Cinzel", serif', 'rgb(90,40,30)');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cx = W / 2 - w / 4, cy = H / 2 + h * .05; ctx.strokeStyle = 'rgb(160,40,50)'; ctx.lineWidth = 3 * k; for (const [dx, dy] of [[-60, 40], [60, 40], [0, -60]]) { ctx.beginPath(); ctx.arc(cx + dx * k, cy + dy * k, 34 * k, 0, TAU); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(cx - 60 * k, cy + 40 * k); ctx.lineTo(cx + 60 * k, cy + 40 * k); ctx.lineTo(cx, cy - 60 * k); ctx.closePath(); ctx.stroke(); ctx.restore(); T0();
  insLetra([['Un juramento de cera', -225, -210, 34], ['solo se desata donde se juró,', -225, -150, 34], ['con los tres presentes', -225, -90, 34], ['y el agravio perdonado.', -225, -30, 34]], clamp((u - .6) / 4.2), 0, W / 2 + w / 4 + 20 * k, H / 2, 'rgb(40,36,50)', '700 %px "Caveat", cursive');
  insLetra([['...o cuando uno de los tres', -245, 70, 32], ['se apague para siempre.', -245, 126, 32]], clamp((u - 6.2) / 2.6), -.04, W / 2 + w / 4 + 40 * k, H / 2 + 30 * k, 'rgb(170,30,40)', '700 %px "Caveat", cursive');
}
function camLC(t) { const wide = fcm(-200, 1350, 1.3, -160, 50, 0, 200), three = fcm(-100, 1250, 2.5, -70, 70, 0, 500), pab = fcm(120, 1250, 3.4, -60, 60, 0, 700);
  if (t < LC.INS[0]) return camKeys(t, [[LC.A, wide], [LC.INS[0], push(wide, 1.15)]]); if (t < 142.8) return three; return camKeys(t, [[142.8, pab], [LC.END, push(pab, 1.06)]]); }
function sceneLacre(t) {
  if (t >= LC.INS[0] && t < LC.INS[1]) return insertoLibroPactos(t, LC.INS[0]);
  SOL.on = 0; camSet(camLC(t)); fill('#0c140e');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0;
  drawSalon(t, { mode: 'mansion', fireCol: 'verde', fire: 1, book: 1, hour: 22.5, moon: .4,
    items: put_ => {
      actor(put_, 'ofelia', { talk: talk(126.0, 128.6), blink: blinkAt(t, 7), sad: t > 145 }, -40, 0, 1180, { rot: -.19 });
      actor(put_, 'candela', { fk: .55, thread: true, talk: talk(140.8, 142.6), wide: win(t, LC.INS[1], 143), sad: t > 144, blink: blinkAt(t, 2) }, -330, 0, 1240, {});
      actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: .55, thread: true, talk: talk(143.0, 144.0) || talk(145.0, 147.6), sad: t > 143, blink: blinkAt(t, 5) }, 250, 0, 1240, { flip: true });
    } });
  postFx(t, { tone: [226, 250, 232], vig: .65 });
}
/* =========================== LA FUGA DE LUCIO =========================== */
const FG = { A: 152.0, DOOR: [153.0, 154.6], IN: [154.0, 156.0], JUMP: 157.4, C1: 158.4, ALTO: 160.2, C2: 161.0, OUT: [163.0, 164.4], SAY: 165.0, VANISH: [172.0, 174.4], END: 176.0 };
function camFG(t) { const wide = fcm(0, 680, 1.3, -170, 40, 0, -100), act = fcm(20, 500, 2.4, -60, 50, 0, -60), luc = fcm(-60, 560, 3.4, -80, 50, 0, 150);
  if (t < 156.2) return camKeys(t, [[FG.A, wide], [156.2, push(wide, 1.08)]]); if (t < FG.OUT[1]) return camKeys(t, [[156.2, act], [FG.OUT[1], push(act, 1.05)]]); return camKeys(t, [[FG.OUT[1], luc], [FG.END, push(luc, 1.08)]]); }
function sceneFuga(t) {
  SOL.on = 0; camSet(shake(camFG(t), t, win(t, FG.C1, FG.C1 + .3) || win(t, FG.C2, FG.C2 + .3) ? .8 : 0)); fill('#0c0c14');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, door = seg(t, ...FG.DOOR), gin = seg(t, ...FG.IN), up = t > FG.JUMP, out = seg(t, ...FG.OUT), van = seg(t, ...FG.VANISH);
  const LX = up ? lerp(-260, -60, out) : -260, LZ = up ? lerp(640, 560, out) : 640, gx = lerp(380, 0, sm(gin)), gz = lerp(400, 560, sm(gin)), down1 = t > FG.C1 + .35, down2 = t > FG.C2 + .35;
  drawCelda(t, { moon: 1, door, lamp: .8,
    items: put_ => {
      if (!up) put_(LZ - 1, () => tumbadoPx('lucio', { fk: .35, thread: true, blink: true }, LX, 0, LZ, { side: -1 }));
      else if (van < 1) actor(put_, 'lucio', { fk: lerp(.5, 1.3, seg(t, FG.JUMP, FG.JUMP + 1)), thread: true, angry: t < FG.OUT[0], lidded: t > FG.OUT[0], smirk: t > 168, talk: talk(FG.C1, FG.C1 + .9) || talk(FG.C2, FG.C2 + .9) || talk(165.0, 168.0) || talk(169.0, 171.6), ...(out > 0 && out < 1 ? walk(t, .3) : {}) }, LX, t < FG.JUMP + .4 ? hop(seg(t, FG.JUMP, FG.JUMP + .4), 40) : 0, LZ, { a: 1 - van, sq: 1 - van * .7 });
      if (!down1) actor(put_, 'apagador', { ...(gin > 0 && gin < 1 ? walk(t, .3) : {}), wide: t > FG.JUMP, blink: blinkAt(t, 11) }, gx, 0, gz, { flip: true, noMark: true }); else put_(gz - 1, () => { tumbadoPx('apagador', { blink: true }, gx, 0, gz, { noMark: true }); aturdido(t, gx, 40, gz); });
      if (t > FG.ALTO - .6) { const g2 = seg(t, FG.ALTO - .6, FG.ALTO); if (!down2) actor(put_, 'apagador', { ...(g2 < 1 ? walk(t, .25) : {}), talk: talk(FG.ALTO, FG.ALTO + .8), wide: true }, lerp(520, 300, g2), 0, 330, { flip: true, noMark: false }); else put_(329, () => { tumbadoPx('apagador', { blink: true }, 300, 0, 330, { noMark: true }); aturdido(t, 300, 40, 330); }); }
      /* la varita robada: vuela del guardia a Lucio */
      if (t > FG.JUMP - .2 && van < 1) put_(LZ - 4, () => { const f = seg(t, FG.JUMP - .2, FG.JUMP + .3), wp = wandPose('lucio', LX, 0, LZ, 1, t, win(t, FG.C1 - .2, FG.C1 + .5) ? [gx, 50] : win(t, FG.C2 - .2, FG.C2 + .5) ? [300, 50] : null); varita(t, lerp(gx - 30, wp.x, f), lerp(60, wp.y, f), wp.z, f < 1 ? t * 10 : wp.a, 'blanco', { glow: win(t, FG.C1 - .1, FG.C1 + .4) || win(t, FG.C2 - .1, FG.C2 + .4) ? 1 : 0 }); });
    },
    fx: t2 => { if (win(t2, FG.C1, FG.C1 + .4)) rayo(t2, [LX + 50, 60, LZ], [gx, 50, gz], '110,170,255', seg(t2, FG.C1, FG.C1 + .15), 1); if (win(t2, FG.C2, FG.C2 + .4)) rayo(t2, [LX + 50, 60, LZ], [300, 50, 330], '110,170,255', seg(t2, FG.C2, FG.C2 + .15), 1);
      if (van > 0 && van < 1) { const c = PJ(LX, -60, LZ), s = PS(LZ); for (let i = 0; i < 9; i++) { const a = t2 * 8 + i * .7, r = (50 - 40 * van) * s + i * 3 * s; ctx.strokeStyle = i % 2 ? 'rgba(20,24,40,.85)' : 'rgba(110,170,255,.6)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.arc(c[0], c[1], r, a, a + 2.2); ctx.stroke(); } humo(t2, FG.VANISH[0], LX, 40, LZ, 1, 2.4); } } });
  postFx(t, { tone: [220, 226, 255], vig: .7 });
}
/* =========================== LA ORILLA AL AMANECER =========================== */
const OR = { A: 176.0, OF: [178.8, 182.0], SIT: 182.4, END: 198.0 };
function camOR(t) { const wide = fcm(-500, 1300, 1.2, -120, 60, 0, 0), two = fcm(-720, 820, 3.6, -150, 60, 0, 300);
  if (t < 182.0) return camKeys(t, [[OR.A, wide], [182.0, push(wide, 1.1)]]); return camKeys(t, [[182.0, two], [OR.END, push(two, 1.06)]]); }
function sceneOrilla(t) {
  SOL.on = 0; camSet(camOR(t)); fill('#a090a8');
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, of = seg(t, ...OR.OF), sit = t > OR.SIT;
  drawLago(t, { hour: 6.3, mist: .8, flames: .8, windows: .3, moon: false,
    items: put_ => {
      actor(put_, 'pabilo', { flame: 'verdin', scarf: 'verdin', fk: .6, thread: true, sad: t < 191.8, happy: t > 191.8, talk: talk(187.0, 187.8) || talk(191.8, 193.6), blink: blinkAt(t, 5) }, LG.ROCK.x - 60, LG.ROCK.top, LG.ROCK.z - 20, { zs: LG.ROCK.z - 40 });
      actor(put_, 'ofelia', { talk: talk(184.0, 186.4) || talk(189.6, 191.2) || talk(194.4, 197.4), happy: t > 194, wide: win(t, 189.6, 190.6), ...(of > 0 && of < 1 ? walk(t, .3) : {}), blink: blinkAt(t, 7) }, sit ? LG.ROCK.x + 70 : lerp(-200, LG.ROCK.x + 70, sm(of)), sit ? LG.ROCK.top : lerp(0, LG.ROCK.top, seg(t, OR.OF[1] - .5, OR.OF[1])) + (of > .85 && !sit ? hop(seg(t, OR.OF[1] - .5, OR.OF[1]), 30) : 0), LG.ROCK.z - 20, { rot: -.19, flip: true, zs: LG.ROCK.z - 42 });
    } });
  postFx(t, { tone: [255, 240, 236], vig: .55 });
}

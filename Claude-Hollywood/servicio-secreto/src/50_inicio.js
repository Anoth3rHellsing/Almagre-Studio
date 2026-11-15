/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · EL PRÓLOGO EN EL ESTANQUE HELADO, LOS TÍTULOS, LA PLAZA NEVADA Y EL CUARTEL
   ===================================================================== */
const PR = { A: 0, DRILL: [8.2, 14.0], PROBE: 15.0, SHAKE: [17.8, 18.6], BURST: 18.6, RUN: [21.0, 30.0], SLIP: 24.6, MOTO: [29.6, 36.0], CARD: [34.0, 38.6], PICK: 39.0, INS: [40.6, 46.2], CRACK: 46.6, END: 50.0 };
const TIT_S = { A: 50.0, END: 64.0 };
const PLZ = { A: 64.0, NIEVE: [72.0, 80.0], CHOCO: [80.0, 92.0], LINA: [92.0, 101.0], FUENTE: [101.0, 106.0], BEEP: 106.2, RUN: [109.0, 113.4], END: 114.0 };
const CTL = { A: 114.0, TUBE: [114.4, 117.0], WALK: [118.0, 121.6], GRAF: [125.0, 129.4], CARD: [129.4, 132.8], FICHA: [132.8, 144.0], FROST: [145.0, 152.0], LAB: [152.0, 154.0], SCARF: [154.8, 156.6], TERMO: 157.6, POP: 164.4, NEVERA: [169.6, 171.0], BEEP: [171.0, 180.0], GO: [186.0, 191.0], END: 196.0 };
/* ---------- el prólogo ---------- */
const HOLE = [120, 900], MUNECO = [-430, 640], MOTO_P = [2600, 560];
function cubitoPR(t) {
  if (t < PR.DRILL[0] - 3) return null;
  if (t < PR.DRILL[0]) { const u = seg(t, PR.DRILL[0] - 3, PR.DRILL[0]); return { x: lerp(-600, HOLE[0] - 40, u), z: lerp(760, HOLE[1], u), f: { ...walk(t, .2) } }; }
  if (t < PR.RUN[0]) return { x: HOLE[0] - 40, z: HOLE[1], f: { talk: (win(t, 15.4, 16.6) || win(t, 17.0, 18.0)) && Math.floor(t * 8) % 2 === 0, wide: t > PR.BURST, blink: blinkAt(t, 31) }, flip: t > PR.BURST - .2 };
  if (t < 28.6) { const u = seg(t, PR.RUN[0], 28.6); return { x: lerp(HOLE[0] - 40, 2300, eio(u)), z: lerp(HOLE[1], 640, u), f: { legL: 1, legR: 1, wide: true }, slide: true }; }
  if (t < PR.MOTO[0]) { const u = seg(t, 28.6, PR.MOTO[0]); return { x: lerp(2300, MOTO_P[0] - 20, u), y: hop(u, 40), z: lerp(640, MOTO_P[1], u), f: { wide: true } }; }
  return { ride: true };
}
function ramiroPR(t) {
  if (t < PR.BURST) return null;
  if (t < PR.RUN[0]) return { x: MUNECO[0], z: MUNECO[1], f: { ...SPYW, shades: true, quack: win(t, 19.6, 20.2) || hablaPico('ramiro', t), blink: blinkAt(t, 1) } };
  if (t < PR.SLIP) { const u = seg(t, PR.RUN[0], PR.SLIP); return { x: lerp(MUNECO[0], 400, u), z: lerp(MUNECO[1], 820, u), f: { ...SPYW, shades: true, ...waddle(t) } }; }
  if (t < 31.0) { const u = seg(t, PR.SLIP, 31.0); return { x: lerp(400, 1300, 1 - (1 - u) * (1 - u)), z: lerp(820, 840, u), y: u < .1 ? hop(u * 10, 20) : 0, f: { ...SPYW, shades: true, wide: true }, rot: -PI / 2 * clamp(u * 6) }; }
  if (t < 32.4) { const u = seg(t, 31.0, 32.4); return { x: 1300, z: 840, f: { ...SPYW, shades: true }, rot: -PI / 2 * (1 - sm(u)) }; }
  return { x: 1300, z: 840, f: { ...SPYW, shades: true, quack: win(t, 47.6, 48.2) || hablaPico('ramiro', t), wide: win(t, PR.CRACK, 47.4), blink: blinkAt(t, 1) }, flip: t < PR.PICK && t > 33 ? false : false };
}
function scenePrologo(t) {
  if (t >= PR.INS[0] && t < PR.INS[1]) return tarjetaTempano(t, ...PR.INS);
  const C = cubitoPR(t), R = ramiroPR(t);
  const wide = cEnc(200, 1600, .36, -260, 60, -1200, -420), drill = cEnc(HOLE[0], HOLE[1], 3.4, -40, 80, 660, -70), probe = cEnc(HOLE[0] + 10, HOLE[1], 6.0, -30, 70, 700, -50),
    duo = cEnc(-170, 780, 2.0, -50, 80, 250, -80), chase = x => cEnc(x, 860, 1.5, -40, 90, 200, -110), moto = cEnc(2400, 600, 1.5, -50, 80, -100, -110), card = cEnc(1300, 840, 3.4, -40, 70, 660, -70), crack = cEnc(1300, 840, 4.4, -30, 140, 700, -60);
  const cx = t < PR.SLIP ? lerp(-100, 800, seg(t, PR.RUN[0], PR.SLIP)) : t < PR.MOTO[0] ? lerp(800, 1700, seg(t, PR.SLIP, PR.MOTO[0])) : 1700;
  SOL.on = 0; camSet(t < PR.DRILL[0] ? camKeys(t, [[0, push(wide, .9)], [PR.DRILL[0], wide]]) : t < PR.PROBE ? drill : t < 17.6 ? probe : t < PR.RUN[0] ? duo : t < PR.MOTO[0] ? chase(cx) : t < PR.MOTO[1] - .6 ? moto : t < PR.CRACK ? card : camKeys(t, [[PR.CRACK, crack], [PR.END, push(crack, 1.1)]]));
  const temp = t < PR.PROBE ? 2 : t < PR.CRACK ? 2 : Math.max(-1, 2 - Math.floor((t - PR.CRACK) * 1.6));
  drawEstanque(t, { night: 1, snow: .7, hole: t > 12.6 ? HOLE : null, cracks: t > PR.CRACK ? [[1300, 850, clamp((t - PR.CRACK) / 1.6), 5]] : null,
    items: put_ => {
      /* el muñeco de nieve (Ramiro dentro) */
      put_(MUNECO[1], () => { const bu = t - PR.BURST; munecoNieve(t, MUNECO[0], MUNECO[1], { k: 1.1, burst: bu > 0 ? bu : -1, shake: win(t, ...PR.SHAKE) ? 1 : 0, hat: true, scarfCol: 'rgb(206,46,54)' }); });
      if (C && !C.ride) actor(put_, 'cubito', C.f, C.x, C.y ?? 0, C.z, { flip: C.flip });
      if (C && !C.ride && C.slide) put_(C.z - 1, () => { const p = PJ(C.x - 30, -2, C.z), s = PS(C.z); for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(240,250,255,${.6 - i * .1})`; ctx.fillRect(p[0] - i * 10 * s, p[1] - 2 * s, 6 * s, 2 * s); } });
      if (t > PR.DRILL[0] - .5 && t < PR.RUN[0] + .6) put_(HOLE[1] - 2, () => { if (t < 13.2) barrena(t, HOLE[0] + 26, 0, HOLE[1] - 4, win(t, ...PR.DRILL) ? 1 : 0, seg(t, ...PR.DRILL) * 30); if (t > 13.4) sonda(t, HOLE[0] + 20, HOLE[1] - 6, temp); });
      if (t > PR.RUN[0] + .6) put_(HOLE[1] - 2, () => sonda(t, HOLE[0] + 20, HOLE[1] - 6, temp, { glow: false }));
      /* la moto de nieve: espera con el conductor y se va con los dos */
      if (t < PR.MOTO[1]) { const u = seg(t, PR.MOTO[0], PR.MOTO[1]), mx = MOTO_P[0] + u * u * 3400, riders = [['cubito', { blink: blinkAt(t, 3) }]]; if (C && C.ride) riders.push(['cubito', { wide: true }]);
        put_(MOTO_P[1], () => motoNieve(t, mx, 0, MOTO_P[1], { riders, lights: true, spray: u > 0 && u < 1 })); }
      if (R) { if (R.rot) put_(R.z - .3, () => { pxShadow('ramiro', R.x, R.z, 0); pxDraw('ramiro', R.f, R.x, R.y ?? 0, R.z, { rot: R.rot }); posMark('ramiro', R.x, 0, R.z, 30); if (t > PR.SLIP && t < 31) { const p = PJ(R.x - 40, -2, R.z), s = PS(R.z); for (let i = 0; i < 8; i++) { ctx.fillStyle = `rgba(240,250,255,${.7 - i * .08})`; ctx.fillRect(p[0] - i * 12 * s, p[1] - 3 * s, 8 * s, 3 * s); } } });
        else actor(put_, 'ramiro', R.f, R.x, R.y ?? 0, R.z, { flip: R.flip }); }
      /* la tarjeta que se le cae a la moto y planea hasta Ramiro */
      const cu = seg(t, ...PR.CARD); if (cu > 0 && t < PR.PICK) put_(830, () => { const x = lerp(2500, 1340, cu) + Math.sin(cu * 9) * 30, y = lerp(160, 2, cu) + Math.abs(Math.sin(cu * 7)) * 20 * (1 - cu), p = PJ(x, -y, 830), s = PS(830); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(cu * 11) * .8 * (1 - cu)); ctx.fillStyle = 'rgb(226,240,252)'; ctx.fillRect(-12 * s, -7 * s, 24 * s, 14 * s); ctx.strokeStyle = 'rgb(90,140,190)'; ctx.lineWidth = Math.max(1, s); ctx.strokeRect(-10 * s, -5 * s, 20 * s, 10 * s); ctx.restore(); });
    } });
  postFx(t, { tone: [214, 226, 255], vig: .6 });
  fadeTo('#000', 1 - seg(t, 0, 2.0)); if (t > PR.END - 1.2) fadeTo('#000', seg(t, PR.END - 1.2, PR.END));
}
/* ---------- los títulos, como los del primer caso: cuatro fondos de color, siluetas en pose, formas que caen y el tema de espías ---------- */
function copoT(x, y, r, rot, col) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, r * .12); ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const a = rot + i * PI / 3, ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); for (const f of [.45, .7]) { const mx = x + Math.cos(a) * r * f, my = y + Math.sin(a) * r * f; ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(a + .7) * r * .25, my + Math.sin(a + .7) * r * .25); ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(a - .7) * r * .25, my + Math.sin(a - .7) * r * .25); } ctx.stroke(); } }
function sceneTitulosS(t) {
  const k = insK(), A = TIT_S.A, D = (TIT_S.END - A) / 4, ph = Math.min(3, Math.floor((t - A) / D)), a = t - A - ph * D, cell = Math.round(H / 42);
  fill(['#5ea7da', '#c8463c', '#2f8f88', '#0b1220'][ph]);
  /* copos grandes que caen en todas las fases */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 24; i++) { const sp = .06 + hsh(i, 1) * .08, p = ((t - A) * sp + hsh(i, 2)) % 1, x = hsh(i, 3) * W + Math.sin((t - A) * 1.3 + i) * 24 * k, y = H * (p * 1.3 - .15), r = (12 + hsh(i, 4) * 34) * k;
    copoT(x, y, r, (t - A) * (hsh(i, 5) - .5), ph === 3 ? 'rgba(150,210,255,.35)' : 'rgba(255,255,255,.4)'); } ctx.restore(); T0();
  if (ph === 0) { const x = lerp(-W * .15, W * .24, eio(clamp(a / 1.2)));
    blitPx(silCanvas('ramiro', { spy: true, feet: true, scarf: true }, '#0e2236'), x, H * .84, cell, { rot: -.12 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 14; i++) { const u = ((t * 2.4 + i / 14) % 1); ctx.fillStyle = `rgba(255,255,255,${.8 * (1 - u)})`; ctx.beginPath(); ctx.arc(x - (30 + u * 160) * k, H * .82 - Math.sin(u * PI) * 50 * k * hsh(i, 2), (4 + u * 10) * k, 0, TAU); ctx.fill(); } ctx.restore(); T0();
    titleText('ALMAGRE STUDIOS PRESENTA', W * .64, H * .46, 64 * k, '#0e2236', { a: clamp((a - .5) / .5), spacing: 6 * k }); }
  if (ph === 1) { for (let i = 0; i < 9; i++) { const y = ((a * (260 + hsh(i, 1) * 200) * k + hsh(i, 2) * 900 * k) % (H * 1.4)) - H * .2; blitPx(silCanvas('cubito', { wide: i % 3 === 0 }, 'rgba(255,226,214,.55)'), W * (.05 + i * .11), y, cell * (.45 + hsh(i, 3) * .3), { rot: a * (1 + hsh(i, 4)) }); }
    blitPx(silCanvas('tempano', { angry: true }, '#3a0d10'), W * .84, H * .96, cell * .62, { a: clamp(a / .6) }); titleText('RAMIRO LAGOS', W * .38, H * .5, 150 * k, '#f6ead6', { a: clamp(a / .5), spacing: 10 * k }); }
  if (ph === 2) { const sp = a * 2.4, R = 240 * k;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W * .7, H * .34); ctx.rotate(Math.sin(sp) * .25); ctx.fillStyle = 'rgb(246,120,170)'; ctx.beginPath(); ctx.moveTo(-R, 0); ctx.quadraticCurveTo(0, -R * .95, R, 0); for (let i = 5; i >= 0; i--) ctx.quadraticCurveTo(-R + (i + .5) * R / 3, -R * .12, -R + i * R / 3, 0); ctx.fill();
      ctx.fillStyle = 'rgb(200,80,130)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, -R * .47); ctx.lineTo(-R + i * R / 3 + 8 * k, 0); ctx.lineTo(-R + i * R / 3 + 18 * k, 0); ctx.fill(); } ctx.strokeStyle = '#123'; ctx.lineWidth = 6 * k; ctx.beginPath(); ctx.moveTo(0, -R * .47); ctx.lineTo(0, R * .9); ctx.stroke(); ctx.restore(); T0();
    { const lc = cell * .42, lh = elencoCanvas('linaI', {}).height * lc; blitPx(silCanvas('linaI', { happy: true, legL: 1 }, '#0f2a2a'), W * .7 + Math.sin(Math.sin(sp) * .25) * R * .9, H * .34 + R * .9 + lh, lc, { a: clamp(a / .4) }); }
    blitPx(silCanvas('pinguino', { feet: true, kick: true }, '#0f2a2a'), W * .24, H * .92, cell, { rot: -.1 + Math.sin(a * 3) * .06 });
    titleText('Y LINA, AGENTE EN PRÁCTICAS', W * .3, H * .2, 46 * k, '#f6ead6', { a: clamp(a / .4), spacing: 4 * k }); titleText('EN', W * .5, H * .56, 110 * k, '#f6ead6', { a: clamp((a - 1.2) / .4), spacing: 8 * k }); }
  if (ph === 3) { for (let i = 0; i < 4; i++) { const r = ((a * .5 + i / 4) % 1) * H * .9; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(150,210,255,${.45 * (1 - r / (H * .9))})`; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.ellipse(W / 2, H * .5, r * 1.6, r * .5, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    const s = 1 + .08 * Math.exp(-a * 3); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.shadowColor = 'rgba(150,210,255,.8)'; ctx.shadowBlur = 20 * k;
    titleText('AL SERVICIO SECRETO', W / 2, H * .34, 84 * k * s, '#bfe6ff', { a: clamp(a / .5), spacing: 10 * k }); titleText('DEL ESTANQUE', W / 2, H * .48, 150 * k * s, '#e9f6ff', { a: clamp((a - .3) / .5), spacing: 12 * k }); ctx.restore();
    titleText('una misión de A.G.U.A.', W / 2, H * .64, 52 * k, '#f6ead6', { a: clamp((a - 1) / .6), font: '"Caveat", cursive', weight: 600 }); T0(); escarcha(.3 * clamp(a / 2)); }
  if (a < .18 && ph > 0) fadeTo('#fff', (1 - a / .18) * .6);
  fadeTo('#000', 1 - seg(t, A, A + .4)); if (t > TIT_S.END - .5) fadeTo('#000', seg(t, TIT_S.END - .5, TIT_S.END));
}
/* ---------- la plaza nevada: el muñeco de Tito y Pipa, Fermín que tiembla, el chocolate de Valeria, Lina, la fuente helada ---------- */
const STALL_P = [640, 760];
function relojPato(t, x, y, z, on) { if (!on || Math.floor(t * 5) % 2) return; const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = 'rgb(255,220,80)'; ctx.fillRect(p[0] - 3 * s, p[1] - 3 * s, 6 * s, 6 * s); LGF(p[0], p[1], 14 * s, '255,230,120', .7); }
function scenePlazaS(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, rw = seg(t, PLZ.A + 6, PLZ.CHOCO[0] + 1.4), ru = seg(t, ...PLZ.RUN), li = seg(t, PLZ.LINA[0], PLZ.LINA[0] + 2.4);
  const Rx = t < PLZ.RUN[0] ? lerp(-1200, STALL_P[0] - 110, rw) : lerp(STALL_P[0] - 110, -1600, ru), Rz = 640, rWalk = (rw > 0 && rw < 1) || (ru > 0 && ru < 1);
  const Lx = t < PLZ.RUN[0] ? lerp(1500, STALL_P[0] - 230, li) : lerp(STALL_P[0] - 230, -1700, ru), Lz = 600;
  const wide = ctEnc(-200, 1300, .62, -420, 30, 0, 0), nieveC = cEnc(-440, 700, 3.2, -45, 70, 250, -70), choco = cEnc(STALL_P[0] - 40, 660, 3.0, -50, 60, 250, -75), duo = cEnc(STALL_P[0] - 160, 640, 2.6, -40, 70, 150, -70), fuente = cEnc(PZ.FU.x + 140, PZ.FU.z - 200, 3.6, -60, 80, 400, -110), run = ctEnc(-300, 900, 1.2, -200, 40, 0, 0);
  SOL.on = 1; camSet(t < PLZ.NIEVE[0] ? camKeys(t, [[PLZ.A, push(wide, .95)], [PLZ.NIEVE[0], wide]]) : t < PLZ.CHOCO[0] ? nieveC : t < PLZ.LINA[0] ? choco : t < PLZ.FUENTE[0] ? duo : t < PLZ.FUENTE[1] ? push(fuente, 1 + seg(t, ...PLZ.FUENTE) * .1) : t < PLZ.RUN[0] ? duo : run);
  fill('#cfdbe8');
  drawPlaza(t, { ren: 1, water: 0, snow: 1, hour: 10, flag: false,
    items: put_ => {
      put_(PZ.BAL.z0 - 5, () => pancarta(t, 'FIESTA DEL PRIMER HIELO', 'ESTA NOCHE · EN EL ESTANQUE DEL PARQUE'));
      /* el muñeco de Tito y Pipa (se va haciendo) */
      const bd = .34 + seg(t, PLZ.A, PLZ.NIEVE[1] - 2) * .66; put_(720, () => munecoNieve(t, -440, 720, { build: bd, hat: t > 76, scarfCol: 'rgb(90,160,90)', nose: t > 78.6 }));
      actor(put_, 'tito', { happy: true, ...(win(t, 75.0, 76.6) && Math.floor(t * 7) % 2 === 0 ? { mouthO: true } : {}), blink: blinkAt(t, 5) }, -560, 0, 700, { flip: false });
      actor(put_, 'pipa', { happy: true, blink: blinkAt(t, 6) }, -320, 0, 690, { flip: true });
      actor(put_, 'fermin', { scarf: true, blink: blinkAt(t, 7), wide: win(t, 77.0, 79.4) }, -250, 0, 740, { dx: trem(t, 1.2), flip: true });
      /* el puesto de chocolate y Valeria */
      put_(STALL_P[1], () => { bill(EQX.stall, STALL_P[0], 0, STALL_P[1], { k: .8 }); const st = PJ(STALL_P[0] + 40, -100, STALL_P[1] - 2); steamPuffs(t, toPx(st)[0], toPx(st)[1], 20 * PS(STALL_P[1]) * U, 1, { n: 10 }); });
      actor(put_, 'valeria', { happy: true, blink: blinkAt(t, 8) }, STALL_P[0] + 30, 0, STALL_P[1] - 120, { flip: true });
      actor(put_, 'ramiro', { feet: true, scarf: true, ...(rWalk ? waddle(t) : {}), quack: win(t, 98.4, 99.0) || hablaPico('ramiro', t), blink: blinkAt(t, 1), wide: win(t, PLZ.BEEP, PLZ.BEEP + 1) }, Rx, 0, Rz, { flip: t > PLZ.RUN[0], after: () => relojPato(t, Rx + 6, 22, Rz - 1, t > PLZ.BEEP && t < PLZ.RUN[0] + 1) });
      if (t > PLZ.CHOCO[0] + 4 && t < PLZ.RUN[0]) put_(Rz - 1, () => { const p = PJ(Rx + 20, -30, Rz - 1), s = PS(Rz); ctx.fillStyle = 'rgb(236,90,120)'; ctx.fillRect(p[0] - 4 * s, p[1] - 9 * s, 8 * s, 9 * s); steamPuffs(t, toPx(p)[0], toPx(p)[1] - 9 * s * U, 6 * s * U, .8, { n: 6 }); });
      if (li > 0) actor(put_, 'linaI', { ...(li < 1 || ru > 0 ? walk(t, .26) : {}), happy: t > 93 && !win(t, 99.6, 103), wide: win(t, 99.6, 101.6) || win(t, 107.6, 109.0), blink: blinkAt(t, 47) }, Lx, 0, Lz, { flip: t < PLZ.RUN[0] });
      /* huellas cuadradas en la nieve del borde de la fuente */
      put_(PZ.FU.z - PZ.FU.r - 10, () => { for (let i = 0; i < 6; i++) { const x = PZ.FU.x - 100 + i * 40, z = PZ.FU.z - PZ.FU.r + 12 + (i % 2) * 8, P = poly3([[x - 8, -52, z - 6], [x + 8, -52, z - 6], [x + 8, -52, z + 6], [x - 8, -52, z + 6]]); if (P) { ctx.fillStyle = 'rgba(70,100,150,.85)'; ctx.fill(P); } } });
    } });
  nieve(t, .35, { speed: .7 });
  postFx(t, { tone: [244, 248, 255], vig: .4 });
  fadeTo('#000', 1 - seg(t, PLZ.A, PLZ.A + .6)); if (t > PLZ.END - .6) fadeTo('#000', seg(t, PLZ.END - .6, PLZ.END));
}
/* ---------- el cuartel: la temperatura, la tarjeta, la ficha del Profesor; la bufanda, el termo, el pingüino y la nevera ---------- */
function scrGrafica(t) { return (g, w, h) => { g.fillStyle = 'rgb(10,24,30)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,230,220,.4)'; g.strokeRect(20, 16, w - 40, h - 32); g.fillStyle = 'rgb(120,230,220)'; g.font = '700 12px "Space Mono", monospace'; g.textAlign = 'left'; g.fillText('ESTANQUE · TEMPERATURA DEL AGUA', 30, 32);
  const pts = [12, 11, 11, 10, 9, 8, 1], u = clamp((t - CTL.GRAF[0]) / 2.4); g.strokeStyle = 'rgb(120,210,255)'; g.lineWidth = 3; g.beginPath(); pts.forEach((v, i) => { const x = 40 + i * 64, y = 150 - v * 8 * (i < pts.length - 1 || u > .9 ? 1 : u); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
  g.fillStyle = 'rgb(200,230,255)'; g.fillText('AYER  8 °C', 330, 70); if (u > .9) { g.fillStyle = Math.floor(t * 3) % 2 ? 'rgb(120,200,255)' : 'rgb(240,250,255)'; g.font = '700 22px "Bebas Neue", sans-serif'; g.fillText('HOY  1 °C', 330, 104); } }; }
function scrTarjeta(t) { return (g, w, h) => { g.fillStyle = 'rgb(10,24,30)'; g.fillRect(0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.rotate(-.04); g.fillStyle = 'rgb(226,240,252)'; g.fillRect(-150, -60, 300, 120); g.strokeStyle = 'rgb(90,140,190)'; g.lineWidth = 2; g.strokeRect(-140, -50, 280, 100);
  g.fillStyle = 'rgb(40,80,130)'; g.font = '28px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('BALNEARIO TÉMPANO', 0, -6); g.font = '600 12px "Josefin Sans", sans-serif'; g.fillText('Pico Nevado · Descanso a −18 °C', 0, 20); g.restore(); }; }
function scrTempano(t) { return (g, w, h) => { g.fillStyle = 'rgb(10,24,30)'; g.fillRect(0, 0, w, h); const c = elencoCanvas('tempano', { angry: Math.floor(t * .7) % 2 === 0, blink: blinkAt(t, 9) }), s = 3.2; g.imageSmoothingEnabled = false; g.drawImage(c, 22, 10, c.width * s, c.height * s);
  g.textAlign = 'left'; g.fillStyle = 'rgb(120,200,255)'; g.font = '700 24px "Bebas Neue", sans-serif'; g.fillText('SOSPECHOSO: PROFESOR TÉMPANO', 132, 30);
  g.fillStyle = 'rgb(170,230,220)'; g.font = '700 11px "Space Mono", monospace'; ['Congelador industrial (1994)', '30 años en el sótano de la cafetería', 'Sustituido por uno con dispensador de hielo', 'Ahora: Balneario Témpano, Pico Nevado', 'Peligrosidad: −18 °C'].forEach((s_, i) => { if (t > CTL.FICHA[0] + .4 + i * .5) g.fillText(s_, 132, 56 + i * 20); }); }; }
const ROSA_S = { x: -150, z: 760 }, TET_S = { x: 360, z: 790 }, LAB_S = { x: 300, z: 600 }, NEV_S = { x: 500, z: 840 }, LINA_Q = { x: 120, z: 640 };
function ramiroCT(t) {
  const pen = t > CTL.POP;
  if (t < CTL.TUBE[1]) return { x: CU.TUBE.x - 14, y: lerp(300, 0, eio(seg(t, ...CTL.TUBE))), z: CU.TUBE.z, f: { ...SPYW, wet: true } };
  if (t < CTL.WALK[1]) { const u = seg(t, CTL.WALK[0], CTL.WALK[1]); return { x: lerp(CU.TUBE.x - 14, -360, u), z: lerp(CU.TUBE.z, 660, u), f: { ...SPYW, ...(u > 0 && u < 1 ? waddle(t) : {}) } }; }
  if (t < CTL.LAB[0]) return { x: -360, z: 660, f: { ...SPYW, shades: t > 133, blink: blinkAt(t, 1) } };
  if (t < CTL.LAB[1]) { const u = seg(t, ...CTL.LAB); return { x: lerp(-360, LAB_S.x, u), z: lerp(660, LAB_S.z, u), f: { ...SPYW, ...waddle(t) } }; }
  if (t < CTL.GO[0]) return { x: LAB_S.x, z: LAB_S.z, f: pen ? { feet: true, quack: hablaPico('pinguino', t), blink: blinkAt(t, 1), wide: win(t, CTL.BEEP[0], CTL.BEEP[0] + 1.2) } : { ...SPYW, shades: true, blink: blinkAt(t, 1) }, pen, flip: win(t, CTL.BEEP[0], 182) };
  const u = seg(t, ...CTL.GO); return { x: lerp(LAB_S.x, CU.TUBE.x - 14, u), z: lerp(LAB_S.z, CU.TUBE.z, u), f: { feet: true, ...(u < 1 ? waddle(t) : {}) }, pen: true, flip: true };
}
function linaCT(t) {
  if (t < CTL.TUBE[1]) return { x: CU.TUBE.x + 16, y: lerp(300, 0, eio(seg(t, ...CTL.TUBE))), z: CU.TUBE.z, f: { wide: true } };
  if (t < CTL.WALK[1]) { const u = seg(t, CTL.WALK[0], CTL.WALK[1]); return { x: lerp(CU.TUBE.x + 16, -250, u), z: lerp(CU.TUBE.z, 620, u), f: { ...(u > 0 && u < 1 ? walk(t, .26) : {}), happy: true } }; }
  if (t < CTL.LAB[0]) return { x: -250, z: 620, f: { happy: win(t, 122, 124), wide: win(t, 149.2, 152), blink: blinkAt(t, 47) } };
  if (t < CTL.LAB[1]) { const u = seg(t, ...CTL.LAB); return { x: lerp(-250, LINA_Q.x, u), z: lerp(620, LINA_Q.z, u), f: { ...walk(t, .26) } }; }
  if (t < CTL.NEVERA[0] - 1.6) return { x: LINA_Q.x, z: LINA_Q.z, f: { happy: win(t, 164.6, 168.4), blink: blinkAt(t, 47) } };
  if (t < CTL.NEVERA[0]) { const u = seg(t, CTL.NEVERA[0] - 1.6, CTL.NEVERA[0]); return { x: lerp(LINA_Q.x, NEV_S.x + 70, u), z: lerp(LINA_Q.z, NEV_S.z - 60, u), f: { ...walk(t, .26) } }; }
  if (t < 176.6) return { x: NEV_S.x + 70, z: NEV_S.z - 60, f: { wide: t > CTL.BEEP[0], happy: t < CTL.BEEP[0], blink: blinkAt(t, 47) }, flip: true };
  if (t < 178.0) { const u = seg(t, 176.6, 178.0); return { x: lerp(NEV_S.x + 70, LINA_Q.x + 100, u), z: lerp(NEV_S.z - 60, LINA_Q.z, u), f: { ...walk(t, .26) }, umb: true }; }
  if (t < CTL.GO[0]) return { x: LINA_Q.x + 100, z: LINA_Q.z, f: { sad: win(t, 178.4, 180.4), happy: t > 183, blink: blinkAt(t, 47) }, umb: true };
  const u = seg(t, ...CTL.GO); return { x: lerp(LINA_Q.x + 100, CU.TUBE.x + 16, u), z: lerp(LINA_Q.z, CU.TUBE.z, u), f: { ...walk(t, .26) }, umb: true, flip: true };
}
function sceneCuartelS(t) {
  const talk = (a, b) => win(t, a, b) && Math.floor(t * 7) % 2 === 0, R = ramiroCT(t), L = linaCT(t), tubeUp = seg(t, CTL.GO[1], CTL.GO[1] + 2.4);
  const wide = ctEnc(-40, 700, 1.4, -120, 40, 0, 0), brief = ctEnc(-220, 720, 2.4, -90, 40, 0, 200), scr = ctEnc(-20, CU.ZB, 2.2, -200, 40, 0, 300), port = ctEnc(-470, CU.ZB, 4.0, -170, 0, 0, 400), lab = cEnc(380, 700, 2.4, -60, 60, 90, -90), nev = cEnc(NEV_S.x - 20, NEV_S.z, 3.0, -70, 60, 90, -90);
  SOL.on = 0; camSet(t < CTL.WALK[1] ? wide : t < CTL.GRAF[0] ? brief : t < CTL.FICHA[1] ? camKeys(t, [[CTL.GRAF[0], scr], [CTL.FICHA[1], push(scr, 1.06)]]) : t < CTL.FROST[0] ? brief : t < CTL.LAB[0] ? push(port, 1 + seg(t, ...CTL.FROST) * .15) : t < CTL.NEVERA[0] ? lab : t < 182.0 ? (t < 176 ? nev : lab) : t < CTL.GO[0] ? brief : wide);
  const scrF = win(t, ...CTL.GRAF) ? scrGrafica(t) : win(t, ...CTL.CARD) ? scrTarjeta(t) : win(t, ...CTL.FICHA) ? scrTempano(t) : 'logo';
  drawCuartel(t, { screen: () => scrF, lab: { noJar: true },
    items: put_ => {
      actor(put_, 'rosa', { talk: talk(122.0, 124.6) || talk(125.4, 129.0) || talk(129.6, 132.2) || talk(133.0, 136.4) || talk(136.8, 140.0) || talk(140.4, 143.6) || talk(145.6, 148.8) || talk(149.2, 152.0) || talk(183.0, 186.0), happy: t > 182, sad: win(t, 145.6, 152), blink: blinkAt(t, 7) }, ROSA_S.x, 0, ROSA_S.z, { flip: false });
      actor(put_, 'tetera', { talk: talk(154.0, 156.4) || talk(157.6, 160.8) || talk(161.2, 163.6) || talk(164.0, 165.6) || talk(172.4, 174.0) || talk(174.4, 178.0), happy: !win(t, 172.4, 174.2), wide: win(t, 172.4, 174.2), blink: blinkAt(t, 4) }, TET_S.x, 0, TET_S.z, { flip: true });
      put_(NEV_S.z + 30, () => neveraLab(t, NEV_S.x, NEV_S.z, { open: t < CTL.NEVERA[0] ? 0 : t < 177.0 ? seg(t, CTL.NEVERA[0], CTL.NEVERA[1]) : 1 - seg(t, 177.0, 177.6), beep: win(t, CTL.BEEP[0], 177.4) }));
      if (win(t, CTL.NEVERA[1] - .2, 177.0)) put_(NEV_S.z - 40, () => paraguasC(NEV_S.x - 40, 0, NEV_S.z - 40, { rot: -.5, k: 1 }));
      put_(CU.LAB.z0 - 1, () => { if (t < CTL.SCARF[0]) { const p = PJ(240, -48, CU.LAB.z0 + 10), s = PS(CU.LAB.z0); ctx.fillStyle = 'rgb(206,46,54)'; ctx.fillRect(p[0] - 14 * s, p[1] - 6 * s, 28 * s, 6 * s); ctx.fillStyle = 'rgb(246,236,230)'; for (let i = 0; i < 4; i++) ctx.fillRect(p[0] - 12 * s + i * 7 * s, p[1] - 6 * s, 3 * s, 6 * s); }
        if (t < 186) termo(420, 42, CU.LAB.z0 + 20, 1.6); });
      if (win(t, CTL.SCARF[0], CTL.SCARF[1] + 1.2)) put_(400, () => { const a = toPx(PJ(240, -48, CU.LAB.z0 + 10)), b = toPx(PJ(CU.LAMP.x, CU.LAMP.y + 30, CU.LAMP.z)); bufandaCuerda(a, b, seg(t, CTL.SCARF[0], CTL.SCARF[0] + .8) * (1 - seg(t, CTL.SCARF[1], CTL.SCARF[1] + 1.2)), t); });
      const pop = seg(t, CTL.POP, CTL.POP + .5);
      if (R.pen) actor(put_, 'pinguino', R.f, R.x, R.y ?? 0, R.z, { flip: R.flip, shadow: (R.y ?? 0) < 5 });
      else actor(put_, 'ramiro', R.f, R.x, R.y ?? 0, R.z, { flip: R.flip, shadow: (R.y ?? 0) < 5 });
      if (pop > 0 && pop < 1) put_(R.z - 2, () => { const p = toPx(PJ(R.x, -24, R.z - 2)); cartoonCloud(p[0], p[1], 40 * PS(R.z) * U * (1 + pop * .4), { a: 1 - pop, n: 7 }); });
      actor(put_, 'linaI', L.f, L.x, L.y ?? 0, L.z, { flip: L.flip, shadow: (L.y ?? 0) < 5, after: () => { if (L.umb) paraguasC(L.x - 16 * (L.flip ? -1 : 1), 10, L.z - 1, { rot: .3, k: .8 }); } });
      if (tubeUp > 0) put_(CU.TUBE.z - 1, () => { const p = toPx(PJ(CU.TUBE.x, -60 - tubeUp * 300, CU.TUBE.z)); for (let i = 0; i < 10; i++) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(220,250,255,.6)'; ctx.beginPath(); ctx.arc(p[0] + (hsh(i, 1) - .5) * 60, p[1] + hsh(i, 2) * 200, 4 + hsh(i, 3) * 6, 0, TAU); ctx.fill(); ctx.restore(); T0(); } });
    },
    fx: () => { const fr = seg(t, CTL.FROST[0], CTL.FROST[1]); if (fr > 0) for (const x of [-470, 450]) { const p = PJ(x, -170, CU.ZB - 2), s = PS(CU.ZB); ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], 52 * s, 0, TAU); ctx.clip(); const g = ctx.createRadialGradient(p[0], p[1], 52 * s * (1 - fr * .95), p[0], p[1], 52 * s); g.addColorStop(0, 'rgba(236,246,255,0)'); g.addColorStop(1, `rgba(236,246,255,${.95 * fr})`); ctx.fillStyle = g; ctx.fillRect(p[0] - 60 * s, p[1] - 60 * s, 120 * s, 120 * s); ctx.restore(); } } });
  postFx(t, { tone: [220, 250, 246], vig: .5 });
  fadeTo('#000', 1 - seg(t, CTL.A, CTL.A + .5)); if (t > CTL.END - .7) fadeTo('#000', seg(t, CTL.END - .7, CTL.END));
}

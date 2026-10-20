/* =====================================================================
   FERMÍN, SIN SUSTOS · PRÓLOGO: UNA SEMANA DE SUSTOS
   Lunes, la plaza: el «¡Cuac!» de Ramiro y las naranjas · martes, la Ribera: el «¡Buu!» de los Ulloa · miércoles, la playa: el «¡¡ACCIÓN!!»
   de Pipa · jueves, la plaza de noche: la risa de Beige con la linterna bajo la barbilla. Cada día se congela en el grito (sello rojo:
   «SUSTO Nº n»). El jueves, cuando Fermín se va corriendo, los amigos traman la fiesta sorpresa del sábado.
   ===================================================================== */
const PR = { LUN: [0, 10.4], MAR: [10.4, 21.0], MIE: [21.0, 31.6], JUE: [31.6, 58.0] };
const L1 = { WALK: [1.0, 6.0], RAM: [5.5, 6.1], JUMP: 6.2, FRZ: 7.4 };
const L2 = { RISE: [14.0, 15.4], JUMP: 16.8, FRZ: 17.8 };
const L3 = { SNEAK: [23.4, 25.9], SHOUT: 26.2, JUMP: 26.5, FRZ: 27.6 };
const L4 = { WALK: [32.0, 37.0], BEIGE: [36.2, 36.9], JUMP: 37.7, FRZ: [38.6, 40.4], RUN: [40.4, 41.8], PAN: [44.2, 46.2], END: 58.0 };
/* el sello rojo del grito congelado: «SUSTO Nº n» que cae y rebota */
function sustoSello(t, t0, n, txt) {
  const u = t - t0; if (u < 0) return; const k = insK(), sc = 1 + 1.8 * Math.exp(-u * 12), a = clamp(u / .06);
  const s = txt || `SUSTO Nº ${n}`; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${64 * k}px "Bebas Neue", sans-serif`; const hw = ctx.measureText(s).width / 2 + 28 * k;
  ctx.globalAlpha = a * .92; ctx.translate(W - hw - 70 * k, H * .62); ctx.rotate(-.12); ctx.scale(sc, sc);
  ctx.strokeStyle = 'rgb(200,40,46)'; ctx.lineWidth = 7 * k; ctx.strokeRect(-hw, -50 * k, hw * 2, 100 * k); ctx.lineWidth = 2.5 * k; ctx.strokeRect(-hw + 12 * k, -38 * k, hw * 2 - 24 * k, 76 * k);
  ctx.fillStyle = 'rgb(200,40,46)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 4 * k); ctx.restore(); T0();
}
/* el cuadro congelado: un poco de grano, el color se apaga y un flash blanco al principio */
function congelado(t, f0) { if (t < f0) return; const u = t - f0; grade([236, 230, 226]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${.7 * Math.exp(-u * 10)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* los Ulloa, en grupo (x, y, z de la base; o.a alfa; o.boo brazos arriba) */
const ULLOA = [['rosaura', -150, 0], ['evaristo', 0, 40], ['pituca', 140, -10]];
function ulloas(put_, t, x, y, z, o = {}) { for (const [id, dx, dz] of ULLOA) { const sd = dx * .01; actor(put_, id, { mouthO: o.boo, arms: o.boo ? 'up' : o.wave ? 'wave' : undefined, laugh: o.laugh, wide: o.wide, sad: o.sad, blink: blinkAt(t, sd + 4), ph: Math.floor(t * 6 + sd * 10) % 4, ...(o.f || {}) }, x + dx + Math.sin(t * 1.3 + sd) * 8, y + Math.sin(t * 2.2 + sd * 3) * 7, z + dz, { a: (o.a ?? 1) * .88, shadow: false, h: 70 }); } }
/* ---------- lunes · la plaza ---------- */
function sceneLunes(t) {
  const tf = Math.min(t, L1.FRZ), wu = seg(tf, ...L1.WALK), fx = lerp(-700, -60, wu), ju = seg(tf, L1.JUMP, L1.JUMP + .9), fy = hop(ju, 80), scared = tf > L1.JUMP, ru = seg(tf, ...L1.RAM), rx = lerp(260, 70, ru), ry = hop(ru, 40);
  SOL.on = 1; camSet(camKeys(tf, [[0, ctEnc(-520, 560, 2.0, -60, 40, 0, 150)], [L1.WALK[1], ctEnc(-80, 560, 2.4, -55, 40, 0, 150)], [L1.FRZ, ctEnc(-40, 560, 3.0, -55, 40, 0, 150)]])); fill('#bcd2e0');
  drawPlaza(tf, { ren: 1, water: 1, hour: 9.2, flag: true,
    items: put_ => {
      actor(put_, 'fermin', { ...(wu > 0 && wu < 1 ? walk(tf, .18) : {}), happy: !scared && tf > 2.0, mouthO: scared, wide: scared, melt: scared, sweat: scared, arms: scared ? 'up' : undefined, blink: blinkAt(tf, 1) }, fx + trem(tf, scared ? 2 : .4), fy, 560, { flip: !scared });
      if (!scared) put_(559, () => ssBolsa(fx + 24, 18 + fy, 559));
      ssNaranjas(tf, L1.JUMP + .05, fx + 20, 30, 560);
      if (tf > L1.RAM[0]) actor(put_, 'ramiro', { quack: tf > 5.9, happy: tf > 6.6, blink: blinkAt(tf, 5) }, rx, ry, 620, { flip: true });
    } });
  postFx(t, { tone: [255, 250, 240], vig: .4 });
  congelado(t, L1.FRZ); sustoSello(t, L1.FRZ + .15, 1);
}
/* ---------- martes · la Ribera ---------- */
function sceneMartes(t) {
  const tf = Math.min(t, L2.FRZ), gu = seg(tf, ...L2.RISE), ju = seg(tf, L2.JUMP, L2.JUMP + .9), scared = tf > L2.JUMP, F = [-300, 0, 980];
  SOL.on = 0; camSet(camKeys(tf, [[PR.MAR[0], ctEnc(-260, 1000, 2.3, -80, 50, 0, 360)], [L2.RISE[0], ctEnc(-260, 1040, 2.5, -90, 50, 0, 360)], [L2.FRZ, ctEnc(-280, 1000, 3.0, -70, 50, 0, 360)]])); fill('#d8a890');
  drawRibera(tf, { hour: 18.6, mist: .35, fish: true, plums: .4, lanterns: { n: 0 }, scarves: 0, birdhouses: 0, hung: 0,
    items: put_ => {
      actor(put_, 'fermin', { happy: !scared && tf > 11.8, blink: !scared && tf < 15.0 ? true : blinkAt(tf, 2), mouthO: scared, wide: scared, melt: scared, sweat: scared, arms: scared ? 'up' : undefined }, F[0] + trem(tf, scared ? 2 : .2), hop(ju, 90), F[2], { flip: tf > 15.6 });
      if (!scared) put_(F[2] - 2, () => ssLibro(F[0] + 18, 26, F[2] - 2));
      if (gu > 0) ulloas(put_, tf, -330, lerp(-30, 60, sm(gu)), 1180, { a: gu, boo: tf > 15.2, wide: scared });
    } });
  postFx(t, { tone: [255, 236, 220], vig: .5 });
  congelado(t, L2.FRZ); sustoSello(t, L2.FRZ + .15, 2);
}
/* ---------- miércoles · la playa ---------- */
function sceneMiercoles(t) {
  const tf = Math.min(t, L3.FRZ), su = seg(tf, ...L3.SNEAK), ju = seg(tf, L3.JUMP, L3.JUMP + .9), scared = tf > L3.JUMP, F = [-260, 0, 1000], px = lerp(500, -170, sm(su));
  SOL.on = 1; camSet(camKeys(tf, [[PR.MIE[0], ctEnc(-180, 1000, 2.2, -70, 50, 0, 520)], [L3.SNEAK[1], ctEnc(-200, 1000, 2.6, -70, 50, 0, 520)], [L3.FRZ, ctEnc(-220, 1000, 3.2, -60, 50, 0, 520)]])); fill('#a8d0e8');
  drawPlaya(tf, { ren: 1, sunset: .1, umbrellas: true,
    items: put_ => {
      put_(F[2] + 20, () => { const P = poly3([[F[0] - 60, -.5, F[2] - 30], [F[0] + 60, -.5, F[2] - 30], [F[0] + 60, -.5, F[2] + 40], [F[0] - 60, -.5, F[2] + 40]]); if (P) { ctx.fillStyle = 'rgb(230,90,110)'; ctx.fill(P); } });
      actor(put_, 'fermin', { happy: !scared, blink: !scared, mouthO: scared, wide: scared, melt: scared, sweat: scared, arms: scared ? 'up' : undefined }, F[0] + trem(tf, scared ? 2 : 0), hop(ju, 100), F[2], { flip: false });
      if (tf > L3.SNEAK[0]) { const sneak = su < 1; actor(put_, 'pipa', { ...(sneak ? walk(tf, .3) : {}), happy: !sneak || true, wide: tf > L3.SHOUT && tf < L3.SHOUT + .8, blink: blinkAt(tf, 9) }, px, 0, 1010, { flip: true, after: () => ctMegafono(tf, px - 26, 44, 1009, true, tf > L3.SHOUT && tf < L3.SHOUT + .9 ? 1 : 0) });
        const tx = px + 170; actor(put_, 'tito', { ...(sneak ? walk(tf, .3) : {}), happy: true, wide: scared, blink: blinkAt(tf, 1) }, tx, 0, 1060, { flip: true }); put_(1059, () => ctCamara(tf, tx - 46, 30, 1059, { noTripod: true, flip: true, roll: tf > L3.SHOUT })); }
    } });
  postFx(t, { tone: [255, 248, 236], vig: .4 });
  congelado(t, L3.FRZ); sustoSello(t, L3.FRZ + .15, 3);
}
/* ---------- jueves · la plaza de noche (y la fiesta que traman los amigos) ---------- */
function sceneJueves(t) {
  const frozen = t > L4.FRZ[0] && t < L4.FRZ[1], tf = frozen ? L4.FRZ[0] : t, wu = seg(tf, ...L4.WALK), fxw = lerp(400, -20, wu), ju = seg(tf, L4.JUMP, L4.JUMP + .9), scared = tf > L4.JUMP, run = seg(tf, ...L4.RUN), fx = run > 0 ? lerp(-20, 1300, run) : fxw;
  const bu = seg(tf, ...L4.BEIGE), bx = lerp(-520, -170, sm(bu)), talk = (a, b) => win(tf, a, b) && Math.floor(tf * 7) % 2 === 0;
  const scare = ctEnc(-60, 700, 2.6, -70, 40, 0, 200), friends = ctEnc(520, 720, 2.3, -60, 40, 0, 200);
  SOL.on = 0; camSet(tf < L4.PAN[0] ? camKeys(tf, [[PR.JUE[0], ctEnc(200, 700, 2.2, -70, 40, 0, 200)], [L4.WALK[1], scare], [L4.FRZ[0], push(scare, 1.12)], [L4.RUN[0], scare], [L4.PAN[0], scare]]) : camKeys(tf, [[L4.PAN[0], scare], [L4.PAN[1], friends], [L4.END, push(friends, 1.06)]])); fill('#202438');
  drawPlaza(tf, { ren: 1, water: 1, hour: 20.6, night: .75, lit: 1,
    items: put_ => {
      if (fx < 1250) actor(put_, 'fermin', { ...(wu > 0 && wu < 1 ? walk(tf, .2) : run > 0 && run < 1 ? walk(tf, .1) : {}), worry: !scared, mouthO: scared, wide: scared || win(tf, 33.0, 34.0), melt: scared && run <= 0, sweat: true, arms: scared && run <= 0 ? 'up' : undefined, blink: blinkAt(tf, 1) }, fx + trem(tf, scared ? 2 : .8), hop(ju, 85), 700, { flip: run > 0 || (wu > 0 && wu < 1) ? run > 0 ? false : true : win(tf, 34.6, 35.6) ? false : true });
      if (tf > L4.BEIGE[0] - .2 && tf < L4.PAN[1]) actor(put_, 'beige', { laugh: win(tf, 37.0, 38.6) || frozen, wide: win(tf, 38.6, 43.6) && !frozen, sad: win(tf, 42.4, 44.4), talk: talk(42.6, 44.2), blink: blinkAt(tf, 4) }, bx, 0, 760, { flip: false, after: () => { if (tf < L4.RUN[1]) { const p = PJ(bx + 18, -40, 759), s = PS(759); ctx.fillStyle = 'rgb(60,60,66)'; ctx.fillRect(p[0] - 4 * s, p[1] - 3 * s, 12 * s, 6 * s); LGT(p[0] - 4 * s, p[1] - 30 * s, 120 * s, '255,240,190', .85); LGF(p[0], p[1], 14 * s, '255,250,220', .9); } } });
      /* los amigos, en el banco de la derecha: no lo han visto */
      actor(put_, 'pipa', { happy: tf < 46 || tf > 51, sad: win(tf, 46.2, 49.0), talk: talk(46.4, 48.8) || talk(51.4, 53.6), wide: win(tf, 51.2, 52.4), blink: blinkAt(tf, 9) }, 430, 0, 740, { flip: false });
      actor(put_, 'tito', { happy: tf > 49, talk: talk(49.0, 51.2), blink: blinkAt(tf, 3) }, 560, 0, 770, { flip: true });
      actor(put_, 'ramiro', { happy: true, quack: win(tf, 56.3, 56.9), blink: blinkAt(tf, 5) }, 650, 0, 720, { flip: true });
    } });
  postFx(t, { tone: [232, 236, 255], vig: .45 });
  if (frozen) { congelado(t, L4.FRZ[0]); sustoSello(t, L4.FRZ[0] + .15, 4, 'SUSTO Nº 4 · ESTA SEMANA'); }
  if (t > L4.END - 1.2) fadeTo('#000', seg(t, L4.END - 1.2, L4.END));
}

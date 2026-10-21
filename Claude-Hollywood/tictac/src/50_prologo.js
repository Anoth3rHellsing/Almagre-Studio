/* =====================================================================
   ¡TIC, TAC, TALENTO! · EL PRÓLOGO (la Plaza Mayor al atardecer: el cartel), LOS TÍTULOS (el teatro vacío) y ENTRE BAMBALINAS
   ===================================================================== */
const PR = { A: 0, IN: [2.6, 8.6], END: 28.0 };
const SEV_P = { x: 420, z: 760 }, POSTER = { x: 560, z: 780 };
/* el cartel de la gala en su caballete */
function posterGala(t, x, z) { const s = PS(z), b = PJ(x, 0, z), top = PJ(x, -230, z); ctx.strokeStyle = 'rgb(90,64,40)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(b[0] - 50 * s, b[1]); ctx.lineTo(top[0] - 10 * s, top[1]); ctx.moveTo(b[0] + 50 * s, b[1]); ctx.lineTo(top[0] + 10 * s, top[1]); ctx.moveTo(b[0], b[1]); ctx.lineTo(top[0], top[1] + 10 * s); ctx.stroke();
  const r = [top[0] - 70 * s, top[1] + 8 * s, 140 * s, 180 * s]; ctx.fillStyle = 'rgb(40,20,60)'; ctx.fillRect(...r); ctx.strokeStyle = 'rgb(214,170,80)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.strokeRect(...r);
  ctx.fillStyle = 'rgb(255,214,120)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${Math.max(4, 16 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('GRAN GALA', top[0], r[1] + 20 * s); ctx.font = `${Math.max(4, 30 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('TIC-TAC', top[0], r[1] + 44 * s);
  ctx.fillStyle = 'rgb(250,246,232)'; ctx.beginPath(); ctx.arc(top[0], r[1] + 92 * s, 28 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(200,40,40)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(top[0], r[1] + 92 * s); ctx.lineTo(top[0] + Math.sin(t * 2) * 20 * s, r[1] + 92 * s - Math.cos(t * 2) * 20 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(240,230,210)'; ctx.font = `700 ${Math.max(3, 9 * s)}px "Space Mono", monospace`; ['ESTA NOCHE · 22:00', 'TEATRO PRINCIPAL', 'UN MINUTO PARA BRILLAR'].forEach((q, i) => ctx.fillText(q, top[0], r[1] + 136 * s + i * 13 * s));
  for (let i = 0; i < 10; i++) { const on = (i + Math.floor(t * 6)) % 3 === 0, x2 = r[0] + i / 9 * r[2]; ctx.fillStyle = on ? 'rgb(255,240,190)' : 'rgb(140,100,60)'; ctx.beginPath(); ctx.arc(x2, r[1] - 2 * s, 3 * s, 0, TAU); ctx.arc(x2, r[1] + r[3] + 2 * s, 3 * s, 0, TAU); ctx.fill(); } }
function ferminPR(t) { if (t < PR.IN[0]) return { x: -900, z: 820, f: {}, fear: .4 };
  if (t < PR.IN[1]) { const u = seg(t, PR.IN[0], PR.IN[1]), st = Math.floor(t * 6) % 2; return { x: lerp(-760, 200, u), z: 820, f: { worry: true, legL: st ? 1 : 0, legR: st ? 0 : 1 }, fear: .5 }; }
  return { x: 200, z: 820, f: { worry: !win(t, 24.4, 26), wide: win(t, 10.4, 12.4) || win(t, 24.4, 26), sweat: win(t, 19.6, 22.6), mouthO: win(t, 12.6, 13.4) }, fear: win(t, 19.6, 24) ? 1 : .45, flip: t < 10.4 };
}
function camPR(t) { const wide = fr(150, 1000, .95, -260, 30), two = fr(320, 800, 2.0, -70, 40), sev = fr(SEV_P.x, SEV_P.z, 3.6, -45, 40, -30), fer = fr(200, 820, 3.8, -35, 40, 30);
  if (t < 4.6) return camKeys(t, [[0, push(wide, .92)], [4.6, wide]]);
  if (t < 10.4) return camKeys(t, [[4.6, two], [10.4, push(two, 1.05)]]);
  if (t < 12.6) return sev; if (t < 15.8) return fer; if (t < 19.6) return sev; if (t < 22.8) return fer; if (t < 24.4) return push(sev, 1.1);
  return camKeys(t, [[24.4, push(fer, 1.1)], [PR.END, push(two, 1.1)]]); }
function scenePrologo(t) {
  SOL.on = 0; camSet(camPR(t)); fill('#3a2a44');
  const F = ferminPR(t);
  drawPlaza(t, { ren: 1, water: 1, night: .42, hour: 19.5, lit: .5, flag: true,
    items: put_ => {
      put_(POSTER.z, () => posterGala(t, POSTER.x, POSTER.z));
      put_(SEV_P.z, () => { const f = { happy: win(t, 6.8, 10.4) || win(t, 15.8, 19.4) || win(t, 22.8, 24.4), wide: win(t, 10.4, 12.6), point: win(t, 10.4, 12.6) || win(t, 15.8, 18), blink: blinkAt(t, 3), card: false }; pxShadow('severino', SEV_P.x, SEV_P.z, 0); pxDraw('severino', f, SEV_P.x, 0, SEV_P.z, { flip: true }); posMark('severino', SEV_P.x, 0, SEV_P.z, 70); });
      put_(F.z, () => { const x = F.x + trem(t, F.fear); pxShadow('fermin', x, F.z, 0); pxDraw('fermin', F.f, x, 0, F.z, { flip: F.flip }); posMark('fermin', F.x, 0, F.z, 60); });
    } });
  postFx(t, { tone: [255, 226, 214], vig: .55 });
}
/* =========================== LOS TÍTULOS =========================== */
const TI = { A: 28.0, OPEN: [30.4, 33.4], END: 42.0 };
function sceneTitulos(t) {
  SOL.on = 0; const cur = sm(seg(t, TI.OPEN[0], TI.OPEN[1]));
  camSet(camKeys(t, [[TI.A, fr(0, 1400, .74, -560, -10)], [TI.END, fr(0, 1400, .92, -560, -30)]])); fill('#08060a');
  drawTeatro(t, { curtain: cur, house: lerp(.5, .05, seg(t, 28.5, 30.4)), screen: 'logo', screenGlow: '255,200,140', movers: cur, moverMode: t < 37 ? 'barrido' : 'abanico', haze: cur * .8, fog: cur * .6, mirror: t > 36 ? seg(t, 36, 37) : 0, lasers: win(t, 38.2, 41) ? 1 : 0, laserOpts: { rainbow: true }, chase: true, foot: .5 + .5 * cur, audience: true,
    fx: t2 => { teSparks(t2, 33.4, -800, 1560, 2.6); teSparks(t2, 33.4, 800, 1560, 2.6); } });
  postFx(t, { tone: [255, 236, 226], vig: .6 });
  const k = insK(); titleText('ALMAGRE STUDIOS PRESENTA', W / 2, H * .9, 34 * k, '#f3e4d4', { a: clamp((t - 28.6) / .5) * clamp((31.6 - t) / .5), spacing: 6 * k });
  titleText('una gala de Severino Mansilla', W / 2, H * .9, 34 * k, '#ffd884', { a: clamp((t - 37.4) / .5) * clamp((41.4 - t) / .5), font: '"Playfair Display", serif', weight: 700 });
}
/* =========================== ENTRE BAMBALINAS =========================== */
const BS = { A: 42.0, BONK: 45.6, CUE_R: 64.4, CUE_V: 67.0, GO: [67.4, 71.0], END: 72.0 };
const BAT = { y: 168, z: 760, x0: -320, x1: 540 };   // la vara baja con la que choca la chistera
function sevBS(t) { const P = [[42, -700, 520], [48.4, -700, 520], [50.4, 120, 640], [55.6, 120, 640], [56.4, 560, 900], [63.6, 560, 900], [65.0, 0, 560], [72, 0, 560]], R = route(t, P); return { x: R.x, z: R.z, moving: R.moving, flip: R.dir < 0 }; }
function camBS(t) { const wide = fr(0, 900, 1.05, -170, 40), lola = fr(300, 560, 3.6, -40, 40), pros = fr(80, 760, 2.4, -130, 50), sev = s => fr(s.x, s.z, 3.4, -45, 40), fer = fr(960, 860, 3.6, -40, 40, -20), pit = fr(900, 890, 2.6, -90, 40);
  if (t < 44.0) return push(wide, .95); if (t < 45.6) return lola; if (t < 48.4) return pros;
  if (t < 53.0) return camKeys(t, [[48.4, push(wide, 1.05)], [53.0, wide]]);
  if (t < 56.4) return fer; if (t < 59.4) return sev({ x: 560, z: 900 }); if (t < 61.0) return push(fer, 1.15); if (t < 64.0) return pit;
  return camKeys(t, [[64.0, wide], [BS.END, push(wide, .92)]]); }
function sceneBastidores(t) {
  SOL.on = 0; camSet(camBS(t)); fill('#0c0e18');
  const S = sevBS(t), go = seg(t, BS.GO[0], BS.GO[1]), off = (x0, d) => lerp(x0, x0 + d, sm(go));
  const bonk = t - BS.BONK, batAng = bonk > 0 ? .25 * Math.sin(bonk * 6) * Math.exp(-bonk * 1.2) : 0;
  drawBastidores(t, { cue: t < BS.CUE_R ? null : t < BS.CUE_V ? 'rojo' : 'verde', murmur: 1,
    items: put_ => {
      /* la vara de focos baja (la que choca con la chistera) */
      put_(BAT.z - 2, () => { const s = PS(BAT.z), a = PJ(BAT.x0, -BAT.y, BAT.z), b = PJ(BAT.x1, -BAT.y + Math.sin(batAng) * 40, BAT.z); ctx.strokeStyle = 'rgb(70,70,78)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        for (let i = 0; i < 4; i++) { const u = (i + .5) / 4, p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; ctx.fillStyle = 'rgb(30,30,36)'; ctx.fillRect(p[0] - 12 * s, p[1], 24 * s, 30 * s); ctx.fillStyle = 'rgba(160,190,255,.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 30 * s, 10 * s, 4 * s, 0, 0, TAU); ctx.fill(); LGT(p[0], p[1] + 60 * s, 140 * s, '160,190,255', .4); teHole(p[0], p[1] + 70 * s, 160 * s, .6); }
        for (const x of [BAT.x0, BAT.x1]) { const p = PJ(x, -BAT.y, BAT.z), q = PJ(x, -1100, BAT.z); ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } });
      const P = (id, f, x, z, o = {}) => put_(z, () => { const y = o.y ?? 0; if (!o.ghost) pxShadow(id, x, z, y); pxDraw(id, f, x + (o.tr ? trem(t, o.tr) : 0), y, z, { flip: o.flip, a: o.a }); if (o.ghost) ghostGlow(x, -y - 60, z, .8, 120); posMark(id, x, y, z, o.h ?? 60); });
      const st = Math.floor(t * 4) % 2;
      P('teo', { blink: blinkAt(t, 1) }, off(-620, -500), 650, { flip: true });
      P('valeria', { blink: blinkAt(t, 2), happy: true }, off(-440, -600), 700);
      P('lola', { sing: win(t, 44.2, 45.6), happy: !win(t, 44.2, 45.6), blink: blinkAt(t, 4) }, off(300, 900), 560, { flip: true });
      P('prospero', { wide: win(t, BS.BONK, 47.6), blink: blinkAt(t, 5), happy: win(t, 46.0, 48) }, off(80, 700), 760, { h: 120 });
      P('ramiro', { spy: true, feet: true, chop: Math.floor(t * 1.5) % 2 === 0, shades: true }, off(-160, -700), 520);
      for (let i = 0; i < 3; i++) P('becario', { legL: (st + i) % 2, legR: (st + i + 1) % 2, happy: true }, off(640 + i * 110, 600), 820 + (i % 2) * 40, { y: st * 4 });
      P('hortensia', { happy: true, blink: blinkAt(t, 7) }, off(-950, -400), 880);
      P('beige', { party: true, laugh: true, legL: st, legR: 1 - st }, off(1080, 400), 720);
      put_(600, () => baronDraw(t, off(940, 500), 140, 600, { happy: true }, { jet: .3 }));
      for (const [id, x, z, y, sd] of [['rosaura', 300, 980, 50, 0], ['evaristo', 520, 1000, 40, 1], ['pituca', 820, 930, 150, 2]]) { const ph = Math.floor(t * 6 + sd) % 4, bob = Math.sin(t * 2.2 + sd) * 6; P(id, { ph, laugh: id === 'pituca' && win(t, 61.0, 63.4), arms: id === 'pituca' && win(t, 61.0, 63.4) ? 'up' : undefined }, off(x, sd % 2 ? 900 : -900), z, { y: y + bob, ghost: true, a: .92 }); }
      P('fermin', { worry: true, sweat: true, wide: win(t, 59.4, 61), mouthO: win(t, 59.4, 60.4) }, 960, 860, { tr: t > BS.GO[0] ? 1.2 : .9, h: 55 });
      put_(S.z, () => { pxShadow('severino', S.x, S.z, 0); pxDraw('severino', { happy: win(t, 56.4, 59), wide: win(t, 49.4, 51), blink: blinkAt(t, 3), point: win(t, 56.4, 58.6) }, S.x, 0, S.z, { flip: S.flip }); posMark('severino', S.x, 0, S.z, 70); });
    },
    fx0: t2 => { if (Math.floor(t2 * 2.5) % 3 === 0) { const p = PJ(off(-570, -500), -40, 650); pxBurst(p[0] * U + W / 2, p[1] * U + H / 2, Math.max(2, Math.round(3 * PS(650) * U)), (t2 * 2.5) % 1, 6, Math.floor(t2 * 2.5), [[255, 230, 160], [255, 180, 80]], 8, 8, .4); }
      { const p = toPx(PJ(off(-400, -600), -60, 699)); steamPuffs(t2, p[0], p[1], 16 * PS(700) * U, .6, { n: 6, rise: 2 }); } } });
  postFx(t, { tone: [220, 226, 255], vig: .66 });
  bigWord('¡BONC!', t, BS.BONK, BS.BONK + .8, '#f3ead6', { y: .26, size: 74, dx: .1 });
}

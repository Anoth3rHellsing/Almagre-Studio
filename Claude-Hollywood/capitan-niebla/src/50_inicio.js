/* =====================================================================
   CAPITÁN NIEBLA · EL PRÓLOGO (el muelle viejo, 23:50: el farolero, los cuatro faroles, los ojos) Y LOS TÍTULOS (el cristal empañado)
   ===================================================================== */
/* el farolero: dónde está y qué hace (enciende el farol i entre FAR_CN[i] y FAR_CN[i] + 1.6; los faroles se apagan en OFF_CN[i]) */
const FAR_CN = [6.6, 11.6, 16.6, 21.6], OFF_CN = [13.6, 18.6, 23.4, 34.6], ANS_X = [[3.0, -2900], [6.5, -2470], [8.2, -2470], [11.5, -1470], [13.2, -1470], [16.5, -470], [18.2, -470], [21.5, 530]];
const ANS_Z = 2520, LUZ_CN = { BUU: 25.0, GIRA: 26.6, OJOS: 28.0, HOLA: 29.4, MANO: [31.0, 33.2], LLEVA: [33.2, 35.6], APAGA: 34.6, RISA: 36.2, END: PRO.END };
const ansX = t => lerpK(ANS_X, t);
const ansAnda = t => ANS_X.some(([a, xa], i) => i < ANS_X.length - 1 && t >= a && t < ANS_X[i + 1][0] && ANS_X[i + 1][1] !== xa);
/* cuánto luce el farol i en t (con su parpadeo al morir y el «¡fff!» del encendido) */
function farolLuzCN(t, i) { const on = seg(t, FAR_CN[i] + .9, FAR_CN[i] + 1.3), off = OFF_CN[i], dying = t > off - 1.2 && t < off ? (Math.sin(t * 40) > 0 ? 1 : .35) : 1; return on * dying * (1 - seg(t, off, off + .35)); }
DLG.push(
  { t: 7.4, who: 'anselmo', mood: 'bajito', txt: 'Uno.', face: {}, hold: .3 },
  { t: 12.4, who: 'anselmo', mood: 'bajito', txt: 'Dos.', face: {}, hold: .3 },
  { t: 17.4, who: 'anselmo', mood: 'bajito', txt: 'Tres.', face: {}, hold: .3 },
  { t: 22.4, who: 'anselmo', mood: 'bajito', txt: 'Y cuatro.', face: { happy: true }, hold: .4 },
  { t: LUZ_CN.HOLA, who: 'anselmo', mood: 'miedo', txt: '¿...Hola?', face: { wide: true }, hold: .6 },
  { t: LUZ_CN.RISA, who: 'capitan', mood: 'lento', txt: 'Jo, jo, jo...', face: false, hold: 1.0 });
LABELS.push({ t0: 1.4, t1: 5.6, big: '23:50', small: 'EL MUELLE VIEJO', col: '#c8d4ff' });
/* la pértiga del farolero (desde su mano): ang 0 = vertical; la llama en la punta y la campanilla colgando un poco más abajo */
function pertigaCN(t, x, y, z, ang, o = {}) { const L = 220, hx = x + 20, hy = y + 26, tx = hx + Math.sin(ang) * L, ty = hy + Math.cos(ang) * L;
  lineaCN([hx, -hy, z - 1], [tx, -ty, z - 1], 4, 'rgb(96,74,52)');
  const p = PJ(tx, -ty, z - 1), s = PS(z);
  if ((o.flame ?? 1) > .02) { const f = o.flame ?? 1, fl = .8 + .2 * Math.sin(t * 23); ctx.fillStyle = `rgba(255,200,90,${f})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 5 * s, 3.5 * s * fl, 7 * s * fl, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,250,210,${f})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 1.6 * s, 3.5 * s, 0, 0, TAU); ctx.fill();
    LGT(p[0], p[1] - 4 * s, 120 * s, '255,190,110', .45 * f); }
  if (o.bell !== false) { const bx = lerp(hx, tx, .82), by = lerp(hy, ty, .82), sw = Math.sin(t * 9) * (o.ring ?? 0) * .6; campanillaCN(t, bx + Math.sin(sw) * 14, by - 16, z - 2, 1, sw); lineaCN([bx, -by, z - 2], [bx + Math.sin(sw) * 14, -(by - 14), z - 2], 1.2, 'rgb(60,60,66)'); } }
/* una campanilla de latón (x, y = el asa) */
function campanillaCN(t, x, y, z, k = 1, rot = 0) { if (z - CAM.z < 20) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(214,170,70)'; ctx.beginPath(); ctx.moveTo(-3 * s, 2 * s); ctx.quadraticCurveTo(-5 * s, 10 * s, -9 * s, 14 * s); ctx.lineTo(9 * s, 14 * s); ctx.quadraticCurveTo(5 * s, 10 * s, 3 * s, 2 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(250,224,140)'; ctx.fillRect(-6 * s, 6 * s, 2 * s, 6 * s); ctx.fillStyle = 'rgb(150,110,40)'; ctx.beginPath(); ctx.arc(0, 15 * s, 2.2 * s, 0, TAU); ctx.fill(); ctx.restore(); T0(); }
/* el farol que se apaga: un banco de niebla que lo envuelve (se hincha y se lo traga) */
function tragaFarolCN(t, x, off) { const a = t - (off - 1.4); if (a < 0 || a > 3) return; const c = PJ(x - 34, MU.y - MU.LH + 34, MU.LZ - 8), s = PS(MU.LZ), k = Math.sin(clamp(a / 3) * PI);
  for (let j = 0; j < 7; j++) blobCN(c[0] + Math.cos(j * 2.3 + a) * 40 * s * (1 - a / 4), c[1] + Math.sin(j * 1.7 + a) * 26 * s, (40 + a * 30) * s, '220,226,238', .35 * k); }
function sceneProlog(t) { T_TP = t; T_CN = t; SOL.on = 0; PYX.sinMuelle = true;
  const ax = ansX(t), wide = frh(-2400, 2520, .5, -150, 90, -320, 520), trk = x => frh(x + 160, 2520, 1.25, -160, 70, -230, 1700),
    cu = frh(ax + 30, 2520, 1.9, -150, 60, -190, 2000), dos = frh(ax - 560, 2520, 1.05, -200, 90, -240, 1650), ojos = frh(ax - 760, 2700, 1.6, -300, 30, -260, 1750);
  camSet(planoTP(t, [[0, t2 => camKeys(t2, [[0, push(wide, .95)], [4.6, wide]])], [4.6, t2 => trk(lerp(ansX(t2), ansX(t2 - .5), .4))], [24.0, cu], [LUZ_CN.GIRA, dos], [LUZ_CN.OJOS + .1, t2 => camKeys(t2, [[LUZ_CN.OJOS, ojos], [LUZ_CN.HOLA, push(ojos, 1.08)]])],
    [LUZ_CN.HOLA, cu], [LUZ_CN.MANO[0], dos], [LUZ_CN.APAGA + .4, t2 => camKeys(t2, [[LUZ_CN.APAGA + .4, ojos], [PRO.END, push(ojos, 1.3)]])]]));
  fill('#000');
  const lamps = [0, 1, 2, 3].map(i => farolLuzCN(t, i)), gira = t > LUZ_CN.GIRA, susto = t > LUZ_CN.BUU, fogK = .62 + .3 * seg(t, 10, 26), sil = seg(t, LUZ_CN.OJOS - 1.4, LUZ_CN.OJOS + .8);
  const sX = ax - 620, sZ = 2860, mano = seg(t, ...LUZ_CN.MANO) - seg(t, LUZ_CN.LLEVA[0] + .4, LUZ_CN.LLEVA[1]) * .9, lleva = seg(t, ...LUZ_CN.LLEVA);
  drawPlaya(t, { ren: .25, sunset: 0, umbrellas: false, items: put_ => {
    muelleCN(put_, t, { ren: .1, lamps, night: 1, caseta: 'cerrada', delante: t < 4.6 });
    MU.LAMPS.forEach((x, i) => put_(MU.LZ - 9, () => tragaFarolCN(t, x, OFF_CN[i])));
    /* el farolero */
    const anda = ansAnda(t) && !susto, enc = FAR_CN.findIndex(a => t >= a && t < a + 1.6), ang = enc >= 0 ? -.08 * Math.sin(seg(t, FAR_CN[enc], FAR_CN[enc] + 1.6) * PI) : susto ? .6 : .45;
    const ring = FAR_CN.reduce((m, a) => Math.max(m, Math.exp(-Math.max(0, t - a - 1) * 3) * (t > a + 1 ? 1 : 0)), 0), tiembla = susto ? trem(t, 1) : 0;
    vecTP(put_, t, 'anselmo', { ...(anda ? andarTP(t, .28) : {}), wide: susto, happy: win(t, 22.2, 24.6) }, ax + tiembla, ANS_Z, { y: MU.PY, flip: gira,
      after: () => { pertigaCN(t, gira ? ax - 40 : ax, MU.PY, ANS_Z, gira ? -ang : ang, { flame: 1 - seg(t, LUZ_CN.APAGA, LUZ_CN.APAGA + .3), ring, bell: lleva < .02 });
        if (win(t, LUZ_CN.BUU, LUZ_CN.BUU + 2.4)) signoTP('anselmo', { wide: true }, ax, MU.PY, ANS_Z, '!', 1, '255,240,120'); } });
    /* la silueta y su mano (que se lleva la campanilla) */
    if (sil > .01) put_(sZ, () => { siluetaCN(t, sX, sZ, { k: sil, h: 400, col: '70,80,108', eyes: seg(t, LUZ_CN.OJOS, LUZ_CN.OJOS + .6) * (1 - seg(t, PRO.END - 2.2, PRO.END - 1.4)), blink: win(t, 37.4, 37.6), mano: mano > .01 ? [ax + 120, MU.PY + 200, ANS_Z, mano] : null });
      if (lleva > .01 && lleva < 1) { const hx = ax + 120 + (sX - ax - 120) * sm(lleva), hy = MU.PY + 200 + 120 * Math.sin(lleva * PI); campanillaCN(t, hx, hy, lerp(ANS_Z, sZ, lleva), 1, Math.sin(t * 14) * .5); } });
    nieblaCapasCN(put_, t, { k: fogK, col: NIEBLA_NOCHE_CN, z: t < 4.6 ? [1500, 2000, 2700, 3200, 4200, 6000, 10000, 18000] : [2700, 3000, 3500, 4400, 6000, 10000, 18000] }); },
    fx: () => { nocheCN(1, NOCHE_CN); brumaNocheCN(t, .8 + .4 * seg(t, LUZ_CN.APAGA, LUZ_CN.APAGA + 1)); } });
  /* al final, casi negro: solo los ojos */
  if (t > LUZ_CN.APAGA) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(6,8,18,${.55 * seg(t, LUZ_CN.APAGA, LUZ_CN.APAGA + .6)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); lightsComp(1); }
  postFx(t, { tone: [214, 222, 255], vig: .62 });
  fadeTo('#000', 1 - seg(t, 0, 2.4)); if (t > PRO.END - 1.6) fadeTo('#000', seg(t, PRO.END - 1.6, PRO.END));
}
/* ---------- los títulos: un cristal empañado de noche; algo escribe en el vaho y por las letras se ven dos ojos de farol ---------- */
function sceneTitulos(t) { T_CN = t; const k = insK(), a = t - TTL_CN.A; fill('#0a0e1c');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* lo que hay detrás del cristal: el muelle de noche en azul oscuro, el farol y los dos ojos (se ve solo por lo limpio) */
  const behind = c => { c.fillStyle = '#121a32'; c.fillRect(0, 0, W, H); const hz = H * .62; c.fillStyle = '#0c1226'; c.fillRect(0, hz, W, H - hz);
    for (let i = 0; i < 4; i++) { const x = W * (.12 + i * .25), g = c.createRadialGradient(x, hz - H * .22, 0, x, hz - H * .22, H * .2); g.addColorStop(0, i === 3 ? 'rgba(255,200,120,.5)' : 'rgba(120,140,200,.15)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    const ey = H * .42, eo = clamp((a - 5.5) / .8); for (const s of [-1, 1]) { const ex = W * .5 + s * H * .06, g = c.createRadialGradient(ex, ey, 0, ex, ey, H * .09); g.addColorStop(0, `rgba(255,230,150,${eo})`); g.addColorStop(.25, `rgba(255,190,90,${.6 * eo})`); g.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } };
  /* el vaho (encima de todo, menos donde se ha escrito) */
  const N = NBX.vaho || (NBX.vaho = mk(W, H)); if (N.width !== W || N.height !== H) { N.width = W; N.height = H; }
  const g = N.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); behind(g);
  /* las letras limpias: se recorta lo escrito hasta ahora (de izquierda a derecha, con el «dedo» al final) */
  const txt = 'CAPITÁN NIEBLA', size = H * .17, u = clamp((a - 1.4) / 3.6);
  ctx.drawImage(N, 0, 0);
  const V = NBX.vaho2 || (NBX.vaho2 = mk(W, H)); if (V.width !== W || V.height !== H) { V.width = W; V.height = H; } const v = V.getContext('2d'); v.globalCompositeOperation = 'source-over'; v.clearRect(0, 0, W, H);
  v.fillStyle = 'rgba(150,164,196,.86)'; v.fillRect(0, 0, W, H); v.drawImage(tintCN('190,200,226'), 0, 0, W, H); v.globalAlpha = .7; v.drawImage(tintCN('170,182,214'), -W * .3 + a * 8 * k, H * .1, W * 1.6, H * .9); v.globalAlpha = 1;
  /* gotitas de condensación */ for (let i = 0; i < 260; i++) { const x = hsh(i, 1) * W, y = hsh(i, 2) * H, r = (1 + hsh(i, 3) * 2.4) * k; v.fillStyle = 'rgba(220,228,246,.5)'; v.beginPath(); v.arc(x, y, r, 0, TAU); v.fill(); }
  v.globalCompositeOperation = 'destination-out'; v.font = `${size}px "Bebas Neue", sans-serif`; v.textAlign = 'center'; v.textBaseline = 'middle'; const tw = v.measureText(txt).width, x0 = W / 2 - tw / 2;
  v.save(); v.beginPath(); v.rect(0, 0, x0 + tw * u, H); v.clip(); v.lineJoin = 'round'; v.lineWidth = size * .07; v.strokeText(txt, W / 2, H * .42); v.fillText(txt, W / 2, H * .42); v.restore();
  /* los regueros que bajan de las letras */ for (let i = 0; i < 9; i++) { const lx = x0 + tw * hsh(i, 7), st = 1.4 + 3.6 * (lx - x0) / tw, d = clamp((a - st - .4) / 3), len = d * H * (.06 + hsh(i, 8) * .1); if (d <= 0) continue; v.fillRect(lx - 2 * k, H * .42 + size * .3, 4 * k, len); v.beginPath(); v.arc(lx, H * .42 + size * .3 + len, 4 * k, 0, TAU); v.fill(); }
  ctx.drawImage(V, 0, 0);
  /* el dedo que escribe: una punta de ala (una mancha blanda que corre) */ if (u > 0 && u < 1) { const fx = x0 + tw * u, fy = H * .42 + Math.sin(a * 13) * size * .25, gr = ctx.createRadialGradient(fx, fy, 0, fx, fy, size * .2); gr.addColorStop(0, 'rgba(230,236,250,.3)'); gr.addColorStop(1, 'rgba(230,236,250,0)'); ctx.fillStyle = gr; ctx.fillRect(fx - size * .2, fy - size * .2, size * .4, size * .4); }
  ctx.restore(); T0();
  titleText('ALMAGRE STUDIOS PRESENTA', W / 2, H * .1, 40 * k, '#eef2ff', { a: clamp(a / .6) * (1 - clamp((a - 4.6) / .6)), spacing: 6 * k });
  titleText('una aventura de Ramiro Lagos y A.L.M.A.', W / 2, H * .7, 48 * k, '#ffd28a', { a: clamp((a - 6.8) / .8), font: '"Caveat", cursive', weight: 700 });
  fadeTo('#000', 1 - seg(t, TTL_CN.A, TTL_CN.A + .6)); if (t > TTL_CN.END - .8) fadeTo('#000', seg(t, TTL_CN.END - .8, TTL_CN.END));
}

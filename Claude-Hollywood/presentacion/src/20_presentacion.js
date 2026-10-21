/* =====================================================================
   ALMAGRE STUDIOS · LA PRESENTACIÓN DEL CANAL (1:20)
   El Teatro Principal, de noche. Severino abre el telón y presenta el canal: va llamando a cada género y el reparto sale a escena
   (Ramiro baja de una cuerda, los Ulloa asustan a Fermín, Teo y Valeria, Pipa y Tito ruedan, los villanos aparecen al fondo).
   El chiste del final: el botón de suscribirse es Monsieur Botones. Ramiro pulsa uno solo. «...Ding».
   Todo el reparto pisa el escenario en y STG (110 cm), entre z 1550 y 2450 (ver mapas/src/40_teatro.js).
   ===================================================================== */
const AS = { DIM: [.4, 3.0], OPEN: [3.4, 6.4], HOLA: 6.8, PANT: 9.8, BIEN: 12.8, AQUI: 16.0, TODO: 19.4,
  ESP: 21.6, ROPE: [21.8, 23.6], CUAC: 24.0, SUS: 25.8, FER: [25.8, 26.5], GH: [26.6, 27.5], BUU: 27.6, AY: 28.6, GHOFF: [29.6, 30.4],
  AMOR: 30.8, IN_TV: [30.6, 31.8], CAFE: 32.4, CINE: 35.0, IN_PT: [34.6, 35.6], CLAP: 36.0, ACC: 36.2,
  YMAS: 38.6, VIL: 40.4, POP: [40.6, 41.1, 41.6, 42.1, 42.6], CASI: 47.0,
  BOTON: 50.2, MIRAN: 53.0, SOLO: 56.0, WALK: [56.8, 58.0], PRESS: 58.4, DING: 59.2,
  CAMP: 61.4, RING: 63.8, AY2: 64.2, PRONTO: 66.2, BOW: 68.4, CLOSE: [71.2, 73.6], CARD: 73.6, END: 80.0 };
/* dónde está cada uno (x, z) */
const ASP = { sev: [0, 1640], ram: [-280, 1800], fer: [280, 1800], teo: [600, 1860], val: [760, 1860], pipa: [-580, 1850], tito: [-740, 1880],
  beige: [-820, 1860], duplex: [-500, 1860], botones: [-230, 1850], tempano: [330, 1860], baron: [620, 1880], prospero: [-420, 2080], lola: [440, 2080] };
/* cuando salen los villanos, los héroes retroceden al fondo (asustados) y los villanos ocupan la primera fila */
const asAtras = t => 480 * sm(seg(t, AS.VIL - .1, AS.VIL + .7)), asSusto = t => win(t, AS.VIL - .1, AS.VIL + 1.2);
const VILL = [['beige', 0], ['duplex', 1], ['botones', 2], ['tempano', 3], ['baron', 4]];
const asIn = (t, a, b) => sm(seg(t, a, b));
/* ¿está hablando? (mientras se escribe su frase) */
const asHabla = (who, t) => DLG.some(d => d.who === who && t >= d.t && t < d.t + (d.tw ?? 1.2) && Math.floor(t * 9) % 2 === 0);
const asBow = t => win(t, AS.BOW, AS.BOW + 1.4) ? .26 : 0;
/* el foco de cada momento: [x, z, r] */
function asFollow(t) {
  if (t < AS.OPEN[0] + .6) return null;
  if (t < AS.ESP) return [ASP.sev[0], ASP.sev[1], 120, 1];
  if (t < AS.SUS) return [ASP.ram[0], ASP.ram[1], 150, 1];
  if (t < AS.AMOR) return [ASP.fer[0], ASP.fer[1] + 60, 220, 1];
  if (t < AS.CINE) return [680, ASP.teo[1], 220, 1];
  if (t < AS.YMAS) return [-660, ASP.pipa[1], 220, 1];
  if (t > AS.MIRAN && t < AS.CAMP) return [-300, 1850, 220, 1];
  return [0, 1800, 300, .8];
}
/* ---------- la pantalla del fondo: un programa para cada momento ---------- */
function asRays(g, w, h, t, c0, c1, col) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 36; i++) { const a = i / 36 * TAU + t * .18; g.strokeStyle = `rgba(${col},${.07 + .05 * Math.sin(t * 3 + i)})`; g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, h * .55); g.lineTo(w / 2 + Math.cos(a) * w, h * .55 + Math.sin(a) * w); g.stroke(); } }
function asScreen(t) {
  if (t < AS.ESP || (t >= AS.YMAS && t < AS.VIL)) return (g, w, h, t2) => { asRays(g, w, h, t2, 'rgb(96,26,18)', 'rgb(24,8,8)', '255,200,120'); teBulbText(g, 'ALMAGRE', w / 2, h * .36, 50, t2); teBulbText(g, 'STUDIOS', w / 2, h * .7, 36, t2 + .5); };
  if (t < AS.SUS) return (g, w, h, t2) => { g.fillStyle = 'rgb(8,12,26)'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) { const a = Math.sin(t2 * .9 + i * 2.1) * .7, x = w * (.2 + i * .3); g.fillStyle = 'rgba(200,220,255,.10)'; g.beginPath(); g.moveTo(x, h); g.lineTo(x + Math.sin(a) * h - 60, 0); g.lineTo(x + Math.sin(a) * h + 60, 0); g.fill(); }
    const cx = w / 2 + Math.sin(t2 * 1.3) * w * .25, cy = h * .5; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, h * .26, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(cx - h * .34, cy); g.lineTo(cx + h * .34, cy); g.moveTo(cx, cy - h * .34); g.lineTo(cx, cy + h * .34); g.stroke();
    g.fillStyle = 'rgb(120,220,140)'; g.font = `${h * .2}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A . G . U . A .', w / 2, h * .14); };
  if (t < AS.AMOR) return 'luna';
  if (t < AS.CINE) return 'corazon';
  if (t < AS.YMAS) return (g, w, h, t2) => { const n = Math.max(1, 3 - Math.floor(Math.max(0, t2 - AS.CINE) / .9)); g.fillStyle = 'rgb(214,206,186)'; g.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = h * .4, a = ((t2 - AS.CINE) % .9) / .9 * TAU; g.fillStyle = 'rgba(60,52,44,.35)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R * 1.6, -PI / 2, -PI / 2 + a); g.fill();
    g.strokeStyle = 'rgb(40,34,30)'; g.lineWidth = 6; for (const r of [R, R * .82]) { g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(0, cy); g.lineTo(w, cy); g.moveTo(cx, 0); g.lineTo(cx, h); g.stroke();
    g.fillStyle = 'rgb(30,26,24)'; g.font = `${h * .6}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t2 > AS.ACC ? '¡YA!' : String(n), cx, cy + h * .03);
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(30,26,24,${.3 * hsh(i, Math.floor(t2 * 12))})`; g.fillRect(hsh(i, Math.floor(t2 * 12) + 1) * w, 0, 2, h); } };
  if (t < AS.BOTON) return (g, w, h, t2) => { asRays(g, w, h, t2, 'rgb(60,16,80)', 'rgb(14,4,24)', '200,120,255');
    for (let i = 0; i < 5; i++) { const ph = (t2 * .6 + i * .2) % 1; g.strokeStyle = `rgba(220,160,255,${.5 * (1 - ph)})`; g.lineWidth = 4; g.beginPath(); g.arc(w / 2, h * .55, ph * w * .6, 0, TAU); g.stroke(); }
    g.fillStyle = 'rgb(240,220,255)'; g.font = `${h * .3}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MUAJAJÁ', w / 2 + Math.sin(t2 * 30) * 3, h * .55); };
  if (t < AS.CAMP) return (g, w, h, t2) => { const done = t2 >= AS.PRESS, pul = done ? 1 : 1 + .05 * Math.sin(t2 * 7); g.fillStyle = 'rgb(28,24,30)'; g.fillRect(0, 0, w, h);
    g.save(); g.translate(w / 2, h * .5); g.scale(pul, pul); g.fillStyle = done ? 'rgb(90,90,96)' : 'rgb(214,40,40)'; g.beginPath(); g.roundRect(-w * .36, -h * .2, w * .72, h * .4, h * .08); g.fill();
    g.fillStyle = 'rgb(255,255,255)'; g.font = `${h * .2}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(done ? '¡SUSCRITO!' : 'SUSCRÍBETE', 0, h * .01); g.restore();
    if (done) { const u = seg(t2, AS.PRESS, AS.PRESS + .5); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; g.strokeStyle = `rgba(255,220,120,${1 - u})`; g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * .38 * (1 + u * .3), h / 2 + Math.sin(a) * h * .3 * (1 + u * .3)); g.lineTo(w / 2 + Math.cos(a) * w * .5 * (1 + u * .3), h / 2 + Math.sin(a) * h * .42 * (1 + u * .3)); g.stroke(); } } };
  if (t < AS.PRONTO) return (g, w, h, t2) => { asRays(g, w, h, t2, 'rgb(40,30,10)', 'rgb(12,8,4)', '255,214,120'); const r = t2 > AS.RING && t2 < AS.RING + 1.6 ? Math.sin(t2 * 40) * .3 : Math.sin(t2 * 2) * .05;
    g.save(); g.translate(w / 2, h * .2); g.rotate(r); g.fillStyle = 'rgb(255,206,80)'; g.beginPath(); g.moveTo(-h * .2, h * .5); g.quadraticCurveTo(-h * .2, h * .02, 0, h * .02); g.quadraticCurveTo(h * .2, h * .02, h * .2, h * .5); g.lineTo(h * .26, h * .56); g.lineTo(-h * .26, h * .56); g.closePath(); g.fill();
    g.beginPath(); g.arc(0, h * .62, h * .06, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-h * .12, h * .12, h * .05, h * .3); g.restore(); };
  return (g, w, h, t2) => { asRays(g, w, h, t2, 'rgb(120,20,60)', 'rgb(20,6,16)', '255,214,120'); teBulbText(g, 'ALMAGRE', w / 2, h * .36, 50, t2); teBulbText(g, 'STUDIOS', w / 2, h * .7, 36, t2 + .5); };
}
function asWash(t) {
  if (t >= AS.SUS && t < AS.AMOR) return { col: [150, 170, 255], k: .55 };
  if (t >= AS.AMOR && t < AS.CINE) return { col: [255, 196, 214], k: .8 };
  if (t >= AS.VIL && t < AS.BOTON) return { col: [190, 120, 255], k: .55 };
  return { col: [255, 236, 210], k: .85 };
}
/* ---------- la utilería: la cuerda de Ramiro y la campanilla de Severino ---------- */
function asCuerda(x, yTop, yBot, z) { const a = PJ(x, -yTop, z), b = PJ(x, -yBot, z), s = PS(z); ctx.strokeStyle = 'rgb(200,180,140)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
function asCampanilla(t, x, y, z, ring) { const p = PJ(x, -y, z), s = PS(z), r = ring ? Math.sin(t * 38) * .5 : -.2;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(r); ctx.fillStyle = 'rgb(110,70,40)'; ctx.fillRect(-2 * s, -18 * s, 4 * s, 12 * s);
  ctx.fillStyle = 'rgb(236,186,70)'; ctx.beginPath(); ctx.moveTo(-9 * s, 8 * s); ctx.quadraticCurveTo(-9 * s, -7 * s, 0, -7 * s); ctx.quadraticCurveTo(9 * s, -7 * s, 9 * s, 8 * s); ctx.lineTo(11 * s, 10 * s); ctx.lineTo(-11 * s, 10 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(255,236,170)'; ctx.fillRect(-5 * s, -3 * s, 2 * s, 9 * s); ctx.restore();
  if (ring) { const q = toPx(PJ(x, -y, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(255,240,180,.8)'; ctx.lineWidth = 2 * U; for (let i = 1; i < 4; i++) { const rr = (i * 9 + (t * 50) % 9) * PS(z) * U; ctx.beginPath(); ctx.arc(q[0], q[1], rr, -2.4, -.7); ctx.stroke(); ctx.beginPath(); ctx.arc(q[0], q[1], rr, .7 + PI * .3, 2.4 + PI * .3); ctx.stroke(); } ctx.restore(); T0(); } }
/* una nube de aparición (morada para los villanos, blanca para los demás) */
function asPuf(t, t0, x, y, z, cols) { if (!win(t, t0, t0 + .7)) return; const p = toPx(PJ(x, -y, z)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(z) * U)), t - t0, 18, Math.floor(t0 * 10), cols, 18, 12, .7); }
const PUF_V = [[200, 120, 255], [120, 60, 200], [255, 220, 255]], PUF_B = [[255, 255, 255], [255, 236, 200], [220, 230, 255]];
/* ---------- quién está y cómo, en cada momento ---------- */
function asReparto(put_, t) {
  const bow = asBow(t), dz = asAtras(t), fear = asSusto(t);
  /* Severino, el presentador */
  { const [x, z] = ASP.sev, ring = win(t, AS.RING, AS.RING + 1.6);
    put_(z, () => { onStage('severino', { happy: !win(t, AS.MIRAN, AS.SOLO), wide: win(t, AS.MIRAN, AS.SOLO) || win(t, AS.PRESS, AS.PRESS + .8), blink: blinkAt(t, 3), point: win(t, AS.PANT, AS.BIEN) || win(t, AS.BOTON + 1, AS.MIRAN) }, x, z, { h: 70, rot: bow });
      if (t > AS.CAMP - .4 && t < AS.PRONTO) asCampanilla(t, x + 46, STG + 70, z - 2, ring); }); }
  /* Ramiro: baja de la cuerda, aterriza; luego pulsa un botón */
  if (t > AS.ROPE[0]) { const [x0, z0] = ASP.ram, u = 1 - Math.pow(1 - seg(t, AS.ROPE[0], AS.ROPE[1]), 2.4), yR = lerp(780, 0, u), rope = t < AS.ROPE[1] + 1.2 ? 1 : 0;
    const w = seg(t, AS.WALK[0], AS.WALK[1]), x = lerp(x0, ASP.botones[0] - 130, sm(w)), z = lerp(z0 + dz, ASP.botones[1] - 10, sm(w)), walking = w > 0 && w < 1;
    const f = t < AS.ROPE[1] ? { hang: true, spy: true, shades: true } : { spy: true, feet: true, shades: !fear, wide: fear, quack: win(t, AS.CUAC, AS.CUAC + .5) || win(t, AS.SOLO, AS.SOLO + .5), chop: win(t, AS.PRESS - .2, AS.PRESS + .4), ...(walking ? { step: Math.floor(t * 6) % 2 } : {}) };
    if (rope) put_(z0 + 1, () => { const top = lerp(1400, 1400, 0), yr = t < AS.ROPE[1] ? STG + yR + 70 : STG + 70 + (t - AS.ROPE[1]) * 900; asCuerda(x0 + 4, top, Math.min(yr, top), z0 + 1); });
    put_(z, () => onStage('ramiro', f, x, z, { y: t < AS.ROPE[1] ? yR : 0, h: 40, rot: bow, noShadow: yR > 300 })); }
  /* Fermín y los Ulloa */
  if (t > AS.FER[0]) { const [x, z] = ASP.fer, uin = asIn(t, AS.FER[0], AS.FER[1]), jump = seg(t, AS.AY, AS.AY + .7), jump2 = seg(t, AS.AY2, AS.AY2 + .7);
    const scared = win(t, AS.BUU, AS.AY + 1.6) || win(t, AS.RING, AS.AY2 + 1.4) || fear, y = hop(jump, 140) + hop(jump2, 120);
    put_(z + dz, () => onStage('fermin', { worry: t < AS.BOW && !scared, sweat: scared || t < AS.AMOR, wide: scared, mouthO: win(t, AS.AY, AS.AY + 1) || win(t, AS.AY2, AS.AY2 + 1), happy: t > AS.BOW - .6, arms: scared ? 'up' : undefined },
      lerp(1300, x, uin) + trem(t, scared ? 2.4 : .9), z + dz, { y, h: 55, rot: bow })); }
  const ghost = (id, x, z, y, a, sd, f) => put_(z, () => { const ph = Math.floor(t * 6 + sd) % 4, bob = Math.sin(t * 2.2 + sd) * 8; pxDraw(id, { ph, ...f }, x, STG + y + bob, z, { a: .92 * a }); const p = PJ(x, -STG - y - 60, z); LGT(p[0], p[1], 220 * PS(z), '170,190,255', .4 * a); teHole(p[0], p[1], 280 * PS(z), .8 * a); posMark(id, x, STG + y, z, 70); });
  { const up = asIn(t, AS.GH[0], AS.GH[1]), off = 1 - asIn(t, AS.GHOFF[0], AS.GHOFF[1]), back = asIn(t, AS.PRONTO + .6, AS.PRONTO + 1.8);
    if (up * off > .01) for (const [i, id] of ['rosaura', 'evaristo', 'pituca'].entries()) ghost(id, ASP.fer[0] - 140 + i * 160, ASP.fer[1] + 160, lerp(-60, 60 + (i === 1 ? 20 : 0), up), up * off, i, { laugh: t > AS.BUU, arms: 'up', mouthO: win(t, AS.BUU, AS.BUU + .8) });
    if (back > .01) for (const [i, id] of ['rosaura', 'evaristo', 'pituca'].entries()) ghost(id, -260 + i * 260, 2440, 300 + i % 2 * 40, back, i, { laugh: true, arms: 'up' }); }
  /* Teo y Valeria (entran por la derecha) */
  if (t > AS.IN_TV[0]) { const u = asIn(t, AS.IN_TV[0], AS.IN_TV[1]), st = u > 0 && u < 1 ? Math.floor(t * 6) % 2 : 0;
    put_(ASP.teo[1] + dz, () => onStage('teo', { blink: blinkAt(t, 1), happy: !fear, mouthO: fear, love: win(t, AS.CAFE, AS.CINE + .4), blush: win(t, AS.CAFE, AS.CINE + 1), legL: st, legR: 1 - st, flip: false }, lerp(1300, ASP.teo[0], u), ASP.teo[1] + dz, { rot: bow }));
    put_(ASP.val[1] + dz, () => onStage('valeria', { blink: blinkAt(t, 2), happy: !fear, mouthO: fear, wink: win(t, AS.CAFE, AS.CAFE + 1.2), cup: t > AS.IN_TV[1], legL: st, legR: 1 - st }, lerp(1460, ASP.val[0], u), ASP.val[1] + dz, { flip: true, rot: bow })); }
  /* Pipa (con su megáfono) y Tito (con la claqueta), por la izquierda */
  if (t > AS.IN_PT[0]) { const u = asIn(t, AS.IN_PT[0], AS.IN_PT[1]), [px, pz] = ASP.pipa, [tx, tz] = ASP.tito, xp = lerp(-1300, px, u), xt = lerp(-1460, tx, u), shout = win(t, AS.ACC, AS.ACC + 1.2);
    put_(pz + dz, () => { onStage('pipa', { happy: !fear, blink: blinkAt(t, 4), talk: shout, wide: shout || fear }, xp, pz + dz, { rot: bow }); if (t < AS.BOW) ctMegafono(t, xp + 22, STG + 40, pz + dz - 2, false, shout ? 1 : 0); });
    put_(tz + dz, () => { onStage('tito', { happy: !fear, blink: blinkAt(t, 6), wide: win(t, AS.CLAP, AS.CLAP + .6) || fear }, xt, tz + dz, { rot: bow }); if (t < AS.YMAS + 1) { const p = PJ(xt + 34, -(STG + 70), tz - 2); ctClaquetaPx(p[0], p[1], 46 * PS(tz), t < AS.CLAP - .4 ? 0 : t < AS.CLAP ? 1 : 0, ['ALMAGRE', 'TOMA 1'], -.08); } }); }
  /* los villanos, al fondo */
  for (const [id, i] of VILL) { const t0 = AS.POP[i]; if (t < t0) continue; const a = asIn(t, t0, t0 + .3), [x, z] = ASP[id], laugh = win(t, AS.CASI + .6, AS.CASI + 2.4);
    if (id === 'baron') { put_(z, () => baronDraw(t, x, STG + 130 + Math.sin(t * 2) * 10, z, { happy: true, laugh, blow: t > AS.BOW }, { jet: .5, shadow: false })); continue; }
    const f = id === 'beige' ? { laugh: laugh || t > AS.BOW, angry: win(t, AS.VIL, AS.CASI), point: win(t, 41.8, 42.8) } :
      id === 'duplex' ? { laugh, happy: t > AS.CASI + 2.4, angry: false } :
      id === 'tempano' ? { blow: win(t, 45.6, 46.6), angry: win(t, AS.VIL, AS.CASI) && !win(t, 45.6, 46.6), happy: t > AS.BOW - 1, laugh } :
      { disp: t > AS.PRESS ? '99' : '--', angry: win(t, AS.VIL, AS.CASI), wide: win(t, AS.MIRAN - .4, AS.PRESS + .4), arms: win(t, AS.MIRAN, AS.PRESS) ? 'up' : undefined,
        lit: win(t, AS.MIRAN, AS.PRESS) ? (Math.floor(t * 8) % 2 ? 'all' : [12]) : t > AS.PRESS && t < AS.PRESS + 2.4 ? [5] : [], blush: t > AS.DING, happy: t > AS.DING + 1.2, talk: asHabla('botones', t) };
    put_(z, () => onStage(id, f, x, z, { h: id === 'beige' || id === 'botones' ? 120 : 80, a, rot: bow, flip: id === 'tempano' || id === 'baron' })); }
  /* el final: Don Próspero y Lola se suman a la reverencia */
  if (t > AS.PRONTO + .4) { const u = asIn(t, AS.PRONTO + .4, AS.PRONTO + 1.6), st = u > 0 && u < 1 ? Math.floor(t * 6) % 2 : 0;
    put_(ASP.prospero[1], () => onStage('prospero', { happy: true, sash: true, blink: blinkAt(t, 9) }, lerp(-1300, ASP.prospero[0], u), ASP.prospero[1], { h: 120, rot: bow }));
    put_(ASP.lola[1], () => onStage('lola', { happy: true, sing: t > AS.BOW, legL: st, legR: 1 - st }, lerp(1300, ASP.lola[0], u), ASP.lola[1], { flip: true, rot: bow })); }
}
/* ---------- los planos ---------- */
function asCam(t) {
  const st = CAMG.stage, sev = (k = 5.4) => st(0, ASP.sev[1], k, -STG - 60, 90), bot = st(ASP.botones[0] + 40, ASP.botones[1], 5.2, -STG - 70, 80);
  if (t < AS.OPEN[0]) return camKeys(t, [[0, CAMG.wideHi], [AS.OPEN[0], CAMG.wide]]);
  if (t < AS.HOLA - .2) return CAMG.wide;
  if (t < AS.PANT) return sev();
  if (t < AS.BIEN) return camKeys(t, [[AS.PANT, sev()], [AS.BIEN, sev(6.6)]]);
  if (t < AS.AQUI) return CAMG.wide;
  if (t < AS.ESP) return camKeys(t, [[AS.AQUI, st(0, 1700, 3.0, -STG - 160, 40)], [AS.ESP, st(0, 1700, 3.6, -STG - 120, 60)]]);
  if (t < AS.SUS) { const u = 1 - Math.pow(1 - seg(t, AS.ROPE[0], AS.ROPE[1]), 2.4), yR = t < AS.ROPE[0] ? 780 : lerp(780, 0, u);
    return t < AS.ROPE[1] + .2 ? st(ASP.ram[0], ASP.ram[1], 4.4, -STG - yR - 40, 60) : st(ASP.ram[0] + 40, ASP.ram[1], 5.6, -STG - 40, 90); }
  if (t < AS.AMOR) return shake(st(ASP.fer[0] + 20, ASP.fer[1] + 80, 4.2, -STG - 150, 60), t, win(t, AS.AY, AS.AY + .5) ? .6 : 0);
  if (t < AS.CINE) return st(680, ASP.teo[1], 4.8, -STG - 60, 80);
  if (t < AS.YMAS) return shake(st(-640, ASP.pipa[1], 4.8, -STG - 60, 80), t, win(t, AS.ACC, AS.ACC + .4) ? .5 : 0);
  if (t < AS.VIL) return CAMG.wide;
  if (t < AS.CASI) { const v = (x, k = 4.6) => st(x, 1860, k, -STG - 80, 80);
    return camKeys(t, [[AS.VIL, v(-300, 2.6)], [AS.POP[1] + .4, v(-660)], [43.6, v(-660)], [44.1, v(-200, 5.2)], [45.0, v(-200, 5.2)], [45.6, v(470)]]); }
  if (t < AS.BOTON) return st(0, 1900, 2.8, -STG - 120, 60);
  if (t < AS.MIRAN) return camKeys(t, [[AS.BOTON, sev()], [AS.MIRAN, sev(6.2)]]);
  if (t < AS.SOLO) return shake(bot, t, .15);
  if (t < AS.PRESS - .4) return st(-300, 2000, 3.4, -STG - 80, 90);
  if (t < AS.PRESS + .8) return st(-300, ASP.botones[1], 4.6, -STG - 70, 80);
  if (t < AS.DING) return st(-120, 2700, 1.8, -680, -90);
  if (t < AS.CAMP) return bot;
  if (t < AS.RING) return sev();
  if (t < AS.PRONTO) return shake(st(150, 1720, 3.6, -STG - 90, 70), t, win(t, AS.AY2, AS.AY2 + .5) ? .6 : 0);
  if (t < AS.BOW) return camKeys(t, [[AS.PRONTO, sev()], [AS.PRONTO + 1.6, sev()], [AS.BOW - .2, CAMG.wide]]);
  return camKeys(t, [[AS.BOW, CAMG.wide], [AS.CARD, CAMG.wideHi]]);
}
function scenePresentacion(t) {
  const cur = sm(seg(t, AS.OPEN[0], AS.OPEN[1])) * (1 - sm(seg(t, AS.CLOSE[0], AS.CLOSE[1]))), house = 1 - sm(seg(t, AS.DIM[0], AS.DIM[1])) + sm(seg(t, AS.CLOSE[0], AS.CLOSE[1])) * .5;
  const cheer = win(t, AS.BIEN, AS.BIEN + 2.6) || win(t, AS.BOW - .2, AS.CARD) || win(t, AS.PRESS, AS.PRESS + 1.8) ? 1 : 0;
  galaShot(t, asCam(t), { curtain: cur, house, noHost: true, screen: asScreen(t), screenGlow: t >= AS.VIL && t < AS.BOTON ? '200,120,255' : '255,190,140', clock: null, applause: t > AS.BOW ? sm(seg(t, AS.BOW, AS.BOW + 2)) * 1.2 : 0, cheer,
    wash: asWash(t), follow: cur > .3 && asFollow(t) ? [...asFollow(t).slice(0, 3), (asFollow(t)[3] ?? 1) * cur] : null, fog: .6 * cur, haze: .5 * cur, hazeCol: t >= AS.VIL && t < AS.BOTON ? [120, 60, 180] : t >= AS.SUS && t < AS.AMOR ? [80, 100, 200] : undefined,
    movers: t > AS.BOW ? 1 : win(t, AS.BIEN, AS.BIEN + 2.6) ? 1 : 0, moverMode: 'abanico', mirror: t > AS.BOW ? 1 : 0, juryO: { happy: t > AS.BIEN ? 1 : 0 },
    items: put_ => asReparto(put_, t),
    fx: t2 => {
      for (const a of [AS.OPEN[1] - .2, AS.BIEN, AS.BOW]) { teSparks(t2, a, -800, 1560, 2.2); teSparks(t2, a, 800, 1560, 2.2); }
      asPuf(t2, AS.ROPE[1], ASP.ram[0], STG, ASP.ram[1], PUF_B);
      for (const [id, i] of VILL) asPuf(t2, AS.POP[i], ASP[id][0], STG + 60, ASP[id][1], PUF_V);
      if (win(t2, AS.PRESS, AS.PRESS + .6)) { const p = toPx(PJ(ASP.botones[0] + 40, -(STG + 70), ASP.botones[1] - 4)); pxBurst(p[0], p[1], Math.max(2, Math.round(3 * PS(2280) * U)), t2 - AS.PRESS, 16, 58, [[255, 240, 160], [255, 255, 255]], 16, 14, .6); }
      teConfetti(t2, AS.BOW, { n: 320, spread: 3 }); teStreamers(t2, AS.BOW + .2, 30); } });
  bigWord('¡ESPÍAS!', t, AS.ESP, AS.ESP + 1.4, '#9ae8a8', { y: .16, size: 60 });
  bigWord('¡SUSTOS!', t, AS.SUS, AS.SUS + 1.3, '#b8c8ff', { y: .16, size: 60 });
  bigWord('¡AMOR!', t, AS.AMOR, AS.AMOR + 1.3, '#ffb0c8', { y: .16, size: 60 });
  bigWord('¡CINE!', t, AS.CINE, AS.CINE + 1.2, '#ffe08a', { y: .16, size: 60 });
  bigWord('¡VILLANOS!', t, AS.VIL, AS.VIL + 1.4, '#d8a8ff', { y: .16, size: 60 });
  bigWord('¡CLAC!', t, AS.CLAP, AS.CLAP + .7, '#ffffff', { y: .3, size: 46 });
  bigWord('¡DING!', t, AS.PRESS, AS.PRESS + 1.1, '#ffd84a', { y: .22, size: 64 });
  bigWord('¡RIIING!', t, AS.RING, AS.RING + 1.4, '#ffd84a', { y: .36, size: 60 });
}
/* ---------- el cartel final ---------- */
function cartelAlmagre(t, t0, t1) {
  const k = insK(), u = t - t0, out = 1 - sm(clamp((t - (t1 - 2.2)) / 2)); fill('#1a0408');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = out; ctx.drawImage(TEX.velvet.c, 0, 0, W, H); const g = ctx.createLinearGradient(0, 0, W, 0); for (let i = 0; i <= 28; i++) g.addColorStop(i / 28, i % 2 ? 'rgba(0,0,0,.45)' : 'rgba(255,140,150,.1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * .45, H * .1, W / 2, H * .5, H * .9); v.addColorStop(0, 'rgba(255,220,170,.25)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  const a1 = sm(clamp((u - .2) / 1)), a2 = sm(clamp((u - 1.2) / 1)), a3 = sm(clamp((u - 2.8) / 1));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a1 * out; teBulbText(ctx, 'ALMAGRE STUDIOS', W / 2, H * .22, 62 * k, t); ctx.restore(); T0();
  titleText('Historias de un pueblo pequeño con mucho teatro', W / 2, H * .37, 30 * k, `rgba(255,224,170,${a2 * out})`, { font: '"Playfair Display", serif', weight: 700 });
  const ids = [['severino', { happy: true }], ['fermin', { happy: true }], ['ramiro', { spy: true, feet: true, shades: true }], ['teo', { happy: true }], ['valeria', { happy: true }], ['pipa', { happy: true }], ['tito', { happy: true }],
    ['rosaura', { laugh: true }], ['evaristo', { laugh: true }], ['pituca', { laugh: true }], ['prospero', { happy: true, sash: true }], ['lola', { happy: true }], ['beige', { party: true, laugh: true }], ['duplex', { happy: true }], ['tempano', { happy: true }], ['botones', { happy: true, blush: true, disp: '99' }]];
  const c = Math.max(2, Math.round(H / 290)); ids.forEach(([id, f], i) => { const ai = sm(clamp((u - 1.8 - i * .1) / .6)); blitPx(elencoCanvas(id, f), W * (.08 + i * .84 / (ids.length - 1)), H * .67 + (i % 2) * 6 * k, c, { a: ai * out }); });
  const p = Math.max(2, Math.round(H / 300)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a3 * out * .95;
  ['ESPÍAS · SUSTOS · AMOR · CINE · Y VILLANOS', 'Suscríbete y activa la campanita · Nuevas historias muy pronto'].forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.79 + i * .055), p, ['#ffe0aa', '#f3e4d4'][i]));
  ctx.restore(); T0();
}

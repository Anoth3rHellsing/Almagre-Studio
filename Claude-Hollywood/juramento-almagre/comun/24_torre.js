/* =====================================================================
   EL JURAMENTO ROTO · LO ALTO DE LA TORRE DEL ESTE (la azotea almenada)
   Una plataforma redonda de piedra en lo alto de una torre-vela: almenas alrededor, la garita de la escalera con su tejadillo
   cónico y, más allá del parapeto, el cielo, las otras torres con sus llamas y el lago muy abajo.
   Planta (cm; la cámara mira hacia +z; el suelo de la azotea está en y 0):
     · la plataforma: círculo de radio 640 con centro en (0, z 1300); almenas cada 18° en el borde (altas 110, el parapeto 70);
     · la garita: (−420, z 1700), cilindro de radio 130 y tejado cónico hasta y −420; la puerta mira a la cámara;
     · las otras torres: sus remates en TO.TOWERS ([x, z, alto del remate sobre la azotea]); el lago, 30 m más abajo (y 3000).
   drawTorre(t, o): o.hour (oriLight), o.rain (0…1), o.storm (0…1: nubes y relámpagos), o.flash (0…1), o.moon (false | {…}), o.wind, o.puddles (0…1),
     o.snow (0…1), o.items(put, t), o.fx0(t), o.fx(t).
   Personajes: en la azotea y 0 (z 900…1700; x −500…500).
   ===================================================================== */
const TO = { CZ: 1300, R: 640, HUT: { x: -420, z: 1700, r: 130 }, LAKE: 3000, TOWERS: [[-2600, 4200, 300], [2200, 5200, -200], [900, 8200, 500], [-1200, 9000, 100], [3800, 9500, 600], [-4200, 7000, -100]] };
const TOX = {};
function torrePaint() { TOX.flags = PTX.flags || ptFlags(); TOX.tower = PTX.tower || ptTower(); TOX.mount = LGX.mount || lagoMountains(); TOX.cloudsDark = [7, 8, 9].map(i => oriCloud(i + 30, true)); TOX.clouds = [1, 2, 3].map(i => oriCloud(i + 40)); TOX.snow = PRX.snow || prcSnow();
  TOX.stone = ptAshlar(900, 300, 7501, [176, 166, 150]); }
/* una almena (de frente a la cámara, como caja) */
function toMerlon(a, snow) { const x = Math.sin(a) * TO.R, z = TO.CZ + Math.cos(a) * TO.R, s = PS(z);
  box3({ x0: x - 46, x1: x + 46, y0: -110, y1: 0, z0: z - 20, z1: z + 20 }, { front: TOX.stone, top: [190, 180, 164], left: [150, 140, 128], right: [150, 140, 128] });
  if (snow > .05) { const p = PJ(x, -110, z - 20); ctx.fillStyle = `rgba(246,250,255,${snow})`; ctx.fillRect(p[0] - 46 * s, p[1] - 8 * s * snow, 92 * s, 9 * s * snow); } }
function drawTorre(t, o = {}) {
  lightsBegin(); T0(); EMIT = [];
  const put = putz;
  const rain = clamp(o.rain ?? 0), storm = clamp(o.storm ?? rain), L = oriLight(o.hour ?? 21, storm), night = L.night, wind = o.wind ?? (.2 + storm * .7), snow = clamp(o.snow ?? 0);
  GLOWK = clamp(night * 1.15 + .12);
  cielo(L.top, L.bot); estrellas(t, clamp((night - .4) * 1.6) * (1 - storm), toPx([0, PJ(0, 0, 1e6)[1]])[1]);
  if (o.moon !== false && (o.moon || (night > .5 && storm < .4))) lunaCielo(t, { x: 3000, y: -9000, r: 40, ...(o.moon || {}), sky: cssc(L.top) });
  for (let i = 0; i < 7; i++) { const z = 26000 + i * 4000, x = ((hsh(i, 1) * 60000 + t * (60 + wind * 600)) % 60000) - 30000 + CAM.x * .6, y = -9000 - hsh(i, 2) * 6000;
    if (storm < .98) { ctx.globalAlpha = .8 * (1 - storm) * (1 - night * .5); bill(TOX.clouds[i % 3], x, y, z, { k: 10 }); } if (storm > .02) { ctx.globalAlpha = storm * .95; bill(TOX.cloudsDark[i % 3], x, y + 2000, z, { k: 14 }); } ctx.globalAlpha = 1; }
  /* las montañas y el lago, muy abajo */
  bill(TOX.mount, CAM.x * .3, TO.LAKE, 22000, { k: 1.2 });
  { const P = poly3([[CAM.x - 30000, TO.LAKE, 22000], [CAM.x + 30000, TO.LAKE, 22000], [CAM.x + 30000, TO.LAKE, 800], [CAM.x - 30000, TO.LAKE, 800]]); if (P) { const a = PJ(0, TO.LAKE, 22000)[1], b = PJ(0, TO.LAKE, 1500)[1], g = ctx.createLinearGradient(0, a, 0, b); g.addColorStop(0, cssc(mixc(L.bot, [60, 70, 110], .3))); g.addColorStop(1, cssc(mixc(L.top, [20, 26, 44], .6))); ctx.fillStyle = g; ctx.fill(P);
    ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(240,244,255,.18)'; for (let i = 0; i < 60; i++) { const z = 2000 + hsh(i, 1) * 18000, x = CAM.x + (hsh(i, 2) - .5) * 30000, p = PJ(x, TO.LAKE, z), q = PJ(x + 200, TO.LAKE, z); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore(); } }
  /* las otras torres-vela con sus llamas (el remate a la altura indicada) */
  /* lo que tapa la azotea (para que las luces lejanas no se vean a través): el fuste, el disco con el parapeto y la garita */
  const occ = []; { const ring = (y, r) => Array.from({ length: 32 }, (_, i) => { const a = i / 32 * TAU; return [Math.sin(a) * r, y, TO.CZ + Math.cos(a) * r]; }); for (const q of [ring(0, TO.R), ring(-115, TO.R)]) { const P = poly3(q); if (P) occ.push(P); }
    const sh = poly3([[-TO.R, 0, TO.CZ], [TO.R, 0, TO.CZ], [TO.R, TO.LAKE, TO.CZ], [-TO.R, TO.LAKE, TO.CZ]]); if (sh) occ.push(sh); const hu = poly3([[TO.HUT.x - 160, -440, TO.HUT.z], [TO.HUT.x + 160, -440, TO.HUT.z], [TO.HUT.x + 160, 0, TO.HUT.z], [TO.HUT.x - 160, 0, TO.HUT.z]]); if (hu) occ.push(hu); }
  const vis = (M, p) => { const d = M.transformPoint(new DOMPoint(p[0], p[1])); return !occ.some(P => ctx.isPointInPath(P, d.x, d.y)); };
  for (const [x, z, top] of [...TO.TOWERS].sort((a, b) => b[1] - a[1])) { bill(TOX.tower, x, 3100 + top, z); const s = PS(z), fp = PJ(x + 10, top - 100, z), fh = 150 * s;
    const fl = () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [c, sc] of [['255,140,50', 1], ['255,210,110', .6], ['255,250,220', .3]]) { ctx.fillStyle = `rgba(${c},.9)`; ctx.beginPath(); const wv = Math.sin(t * 3 + x) * 10 * s; ctx.moveTo(fp[0] - 50 * s * sc, fp[1]); ctx.quadraticCurveTo(fp[0] - 50 * s * sc, fp[1] - fh * sc * .5, fp[0] + wv + wind * 30 * s, fp[1] - fh * sc); ctx.quadraticCurveTo(fp[0] + 50 * s * sc, fp[1] - fh * sc * .5, fp[0] + 50 * s * sc, fp[1]); ctx.fill(); } ctx.restore(); };
    fl(); EMIT.push(() => { if (vis(ctx.getTransform(), fp)) fl(); }); LGT(fp[0], fp[1] - fh * .4, fh * 4, '255,170,80', .4 * (1 - rain * .4)); if (night > .3) { const ws = TOX.tower.wins.map(([wx, wy]) => PJ(x + wx, 3100 + top + wy, z)); EMIT.push(() => { const M = ctx.getTransform(); ctx.fillStyle = `rgba(255,206,130,${night})`; for (const [i, p] of ws.entries()) if (hsh(i, x) < .6 && vis(M, p)) ctx.fillRect(p[0] - 26 * s, p[1] - 30 * s, 52 * s, 90 * s); }); } }
  /* el fuste de nuestra torre por debajo de la azotea (la mitad que mira a la cámara) */
  for (let i = 0; i < 18; i++) { const a0 = -PI / 2 + i / 18 * PI, a1 = a0 + PI / 18, A = [Math.sin(a0) * TO.R * .96, TO.CZ - Math.cos(a0) * TO.R * .96], B = [Math.sin(a1) * TO.R * .96, TO.CZ - Math.cos(a1) * TO.R * .96]; vplane(TOX.stone, A, B, 0, TO.LAKE, { u0: i / 18, u1: (i + 1) / 18, n: 1 });
    const P = poly3([[A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], TO.LAKE, B[1]], [A[0], TO.LAKE, A[1]]]); if (P) { ctx.fillStyle = `rgba(30,30,44,${.15 + .5 * Math.abs(Math.sin((a0 + a1) / 2 + .5))})`; ctx.fill(P); } }
  /* la azotea: suelo circular con charcos, almenas, garita */
  { const ring = Array.from({ length: 48 }, (_, i) => { const a = i / 48 * TAU; return [Math.sin(a) * TO.R, 0, TO.CZ + Math.cos(a) * TO.R]; }), P = poly3(ring); if (P) { ctx.save(); ctx.clip(P); hplane(TOX.flags, -TO.R, TO.R, TO.CZ - TO.R, TO.CZ + TO.R, 0); if (snow > .01) { ctx.globalAlpha = snow; hplane(TOX.snow, -TO.R, TO.R, TO.CZ - TO.R, TO.CZ + TO.R, -.3); ctx.globalAlpha = 1; } ctx.restore(); }
    const pk = clamp(o.puddles ?? rain); if (pk > .02) for (let i = 0; i < 7; i++) { const x = (hsh(i, 1) - .5) * 900, z = TO.CZ + (hsh(i, 2) - .5) * 800, Q = poly3(Array.from({ length: 16 }, (_, j) => { const a = j / 16 * TAU; return [x + Math.cos(a) * (60 + hsh(i, 3) * 80), -.4, z + Math.sin(a) * (30 + hsh(i, 4) * 30)]; })); if (Q) { ctx.fillStyle = cssc(mixc(L.top, [140, 150, 180], .3), .55 * pk); ctx.fill(Q); } }
    const wall = poly3(ring.map(([x, , z]) => [x, -70, z]));
    /* la sombra al pie del parapeto, un anillo oscuro por dentro del borde */
    { const inner = Array.from({ length: 48 }, (_, i) => { const a = i / 48 * TAU; return [Math.sin(a) * (TO.R - 70), -.4, TO.CZ + Math.cos(a) * (TO.R - 70)]; }), Po = poly3(ring.map(([x, , z]) => [x, -.4, z])), Pi = poly3(inner); if (Po && Pi) { const A = new Path2D(); A.addPath(Po); A.addPath(Pi); ctx.fillStyle = `rgba(24,22,36,${.26 + snow * .05})`; ctx.fill(A, 'evenodd'); } } }
  for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; if (Math.cos(a) < -.45) continue; const z = TO.CZ + Math.cos(a) * TO.R; put(z + 20, () => toMerlon(a, snow)); }
  /* el parapeto bajo entre almenas (por detrás de la plataforma) */
  put(TO.CZ + TO.R + 30, () => { const pts = []; for (let i = 0; i <= 40; i++) { const a = -PI * .62 + i / 40 * PI * 1.24; pts.push([Math.sin(a) * TO.R, TO.CZ + Math.cos(a) * TO.R]); } const top = pts.map(([x, z]) => PJ(x, -70, z)), bot = pts.map(([x, z]) => PJ(x, 0, z)).reverse(); ctx.fillStyle = 'rgb(150,140,126)'; ctx.beginPath(); [...top, ...bot].forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.fill();
    /* las hiladas del parapeto: la junta de en medio, las verticales a tresbolillo y la humedad del pie */
    { const s = PS(TO.CZ + TO.R), mid = pts.map(([x, z]) => PJ(x, -35, z)); ctx.strokeStyle = 'rgba(70,62,56,.55)'; ctx.lineWidth = Math.max(.7, 1.6 * s); ctx.beginPath(); mid.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]));
      for (let i = 0; i < 40; i++) { const [x, z] = pts[i], y0 = i % 2 ? -70 : -35, a = PJ(x, y0, z), b = PJ(x, y0 + 35, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
      const lo = pts.map(([x, z]) => PJ(x, -18, z)); ctx.fillStyle = 'rgba(60,70,50,.22)'; ctx.beginPath(); [...lo, ...bot].forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.fill(); } ctx.strokeStyle = 'rgb(190,180,164)'; ctx.lineWidth = Math.max(1, 6 * PS(TO.CZ + TO.R)); ctx.beginPath(); top.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke();
    if (snow > .05) { ctx.strokeStyle = `rgba(246,250,255,${snow})`; ctx.lineWidth = Math.max(1, 8 * PS(TO.CZ + TO.R) * snow); ctx.beginPath(); top.forEach((q, i) => i ? ctx.lineTo(q[0], q[1] - 3) : ctx.moveTo(q[0], q[1] - 3)); ctx.stroke(); } });
  put(TO.HUT.z, () => { const H = TO.HUT, s = PS(H.z), p0 = PJ(H.x - H.r, -260, H.z), p1 = PJ(H.x + H.r, 0, H.z); sombraContacto(H.x - H.r, H.x + H.r, H.z - H.r, H.z + H.r, { round: true, r: 46, a: .45 });
    /* la garita: sillería en el cilindro, con su luz de un lado y su sombra del otro */
    vplane(TOX.stone, [H.x - H.r, H.z], [H.x + H.r, H.z], -260, 0, { u1: .3 });
    { const g = ctx.createLinearGradient(p0[0], 0, p1[0], 0); g.addColorStop(0, 'rgba(30,28,44,.35)'); g.addColorStop(.18, 'rgba(255,250,236,.1)'); g.addColorStop(.42, 'rgba(255,250,236,0)'); g.addColorStop(1, 'rgba(30,28,44,.55)'); ctx.fillStyle = g; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]);
      const e = ctx.createLinearGradient(0, p0[1], 0, p0[1] + 50 * s); e.addColorStop(0, 'rgba(30,28,44,.45)'); e.addColorStop(1, 'rgba(30,28,44,0)'); ctx.fillStyle = e; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], 50 * s); }
    const d0 = PJ(H.x - 45, -200, H.z - H.r), d1 = PJ(H.x + 45, 0, H.z - H.r), arch = () => { ctx.beginPath(); ctx.moveTo(d0[0], d1[1]); ctx.lineTo(d0[0], d0[1] + 20 * s); ctx.quadraticCurveTo((d0[0] + d1[0]) / 2, d0[1] - 20 * s, d1[0], d0[1] + 20 * s); ctx.lineTo(d1[0], d1[1]); };
    ctx.fillStyle = 'rgb(176,166,150)'; ctx.save(); ctx.translate((d0[0] + d1[0]) / 2, d1[1]); ctx.scale(1.18, 1.1); ctx.translate(-(d0[0] + d1[0]) / 2, -d1[1]); arch(); ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgb(60,40,30)'; arch(); ctx.fill(); ctx.save(); arch(); ctx.clip(); ctx.fillStyle = 'rgba(20,12,10,.5)'; for (let k = 1; k < 5; k++) ctx.fillRect(lerp(d0[0], d1[0], k / 5) - .7 * s, d0[1] - 30 * s, 1.4 * s, d1[1] - d0[1] + 40 * s); ctx.fillStyle = 'rgb(36,34,38)'; for (const f of [.3, .75]) ctx.fillRect(d0[0], lerp(d0[1], d1[1], f), d1[0] - d0[0], 5 * s); ctx.restore();
    ctx.fillStyle = 'rgb(150,142,130)'; ctx.fillRect(d0[0] - 6 * s, d1[1] - 5 * s, d1[0] - d0[0] + 12 * s, 6 * s);
    const lp = PJ(H.x + 70, -190, H.z - H.r - 4); const lamp = () => { ctx.fillStyle = 'rgba(255,214,140,.95)'; ctx.fillRect(lp[0] - 7 * s, lp[1] - 10 * s, 14 * s, 20 * s); }; ctx.fillStyle = 'rgb(40,38,42)'; ctx.fillRect(lp[0] - 10 * s, lp[1] - 14 * s, 20 * s, 4 * s); ctx.fillRect(lp[0] - 2 * s, lp[1] - 22 * s, 4 * s, 9 * s); lamp();
    if (night > .2) { EMIT.push(lamp); LGT(lp[0], lp[1], 260 * s, '255,190,110', .5 * night);
      EMIT.push(() => { const g0 = PJ(H.x + 70, -.5, H.z - H.r - 60), rx = 220 * s, ry = rx * clamp(Math.abs(CAM.y) / Math.max(60, H.z - CAM.z), .08, .6); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(g0[0], g0[1]); ctx.scale(1, ry / rx); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(255,190,110,${.22 * night})`); gr.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = gr; ctx.fillRect(-rx, -rx, rx * 2, rx * 2); ctx.restore(); }); }
    const r0 = PJ(H.x - H.r - 30, -260, H.z), r1 = PJ(H.x + H.r + 30, -260, H.z), ap = PJ(H.x, -440, H.z); ctx.fillStyle = 'rgb(80,64,70)'; ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(ap[0], ap[1]); ctx.lineTo(r1[0], r1[1]); ctx.closePath(); ctx.fill();
    if (snow > .05) { ctx.fillStyle = `rgba(246,250,255,${snow})`; ctx.beginPath(); ctx.moveTo(r0[0], r0[1] - 4 * s); ctx.lineTo(ap[0], ap[1]); ctx.lineTo(r1[0], r1[1] - 4 * s); ctx.lineTo(ap[0], ap[1] + 40 * s); ctx.fill(); } });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx0) o.fx0(t);
  nieve(t, o.fall ?? 0, wind);
  lluvia(t, rain, wind, 0, [700, 1900]);
  if (L.tint[0] + L.tint[1] + L.tint[2] < 762) velo(L.tint);
  emitFlush();
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
  oriFlash(t, o.flash ?? 0, Math.floor(t * 3));
}

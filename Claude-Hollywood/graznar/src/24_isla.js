/* =====================================================================
   LICENCIA PARA GRAZNAR · LA ISLA GRIS (exterior, al atardecer)
   El mar en pantalla (horizonte en el infinito, olas en profundidad), la isla con forma de grapadora como sprite pintado
   una vez (z = 7000), la orilla de roca gris con las cajas de Sinergia (z 600…900), la explosión final y el planeo.
   ===================================================================== */
const IS = { X: 400, Z: 7000, SHORE: 900 };
const ISX = {};
function paintIsland() {
  const S = spr([-1500, -1100, 1500, 60], .4), g = S.g, r = mulberry32(611);
  /* la roca: cuerpo largo y bajo (la base de la grapadora) */
  const rock = (pts, c) => { g.fillStyle = cssc(c); g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  rock([[-1450, 40], [-1300, -120], [-900, -200], [600, -220], [1200, -160], [1450, 40]], [92, 92, 100]);
  /* el brazo de la grapadora: una cresta inclinada que sube hacia la izquierda, con su «bisagra» redonda */
  rock([[-1250, -170], [-1150, -700], [700, -330], [1100, -230], [1150, -170]], [120, 120, 128]);
  g.fillStyle = 'rgb(80,80,88)'; g.beginPath(); g.arc(1050, -220, 120, 0, TAU); g.fill();
  rock([[-1250, -700], [-1100, -800], [650, -400], [700, -330], [-1150, -700]], [140, 140, 148]);
  g.fillStyle = 'rgb(70,70,78)'; g.fillRect(-1250, -260, 2350, 40);   /* la ranura de la grapa */
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,60,68' : '170,170,176'},${.2 + r() * .3})`; g.fillRect(-1400 + r() * 2800, -480 + r() * 500, 20 + r() * 80, 4 + r() * 10); }
  /* la torre de Sinergia: beige, con franjas de ventanas y el logo */
  const tx = -300; g.fillStyle = 'rgb(206,194,166)'; g.fillRect(tx - 150, -1000, 300, 560); g.fillStyle = 'rgb(176,164,136)'; g.fillRect(tx + 90, -1000, 60, 560);
  for (let y = -960; y < -470; y += 46) { g.fillStyle = 'rgb(60,70,90)'; g.fillRect(tx - 130, y, 210, 20); g.fillStyle = 'rgba(255,210,140,.5)'; g.fillRect(tx - 130 + r() * 150, y, 40, 20); }
  g.fillStyle = 'rgb(214,200,170)'; g.font = '700 70px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('SINERGIA', tx, -1010);
  /* la antena del rayo en la azotea */
  g.strokeStyle = 'rgb(150,146,136)'; g.lineWidth = 14; g.beginPath(); g.moveTo(tx + 40, -1000); g.lineTo(tx + 60, -1080); g.stroke(); g.fillStyle = 'rgb(220,216,206)'; g.beginPath(); g.ellipse(tx + 70, -1085, 70, 26, -.5, 0, TAU); g.fill();
  ISX.island = S;
  ISX.shore = matGravel(1600, 400, { seed: 612 }); texShade(ISX.shore, [90, 80, 100], .55);
}
/* cielo de atardecer y sol (en pantalla) */
function sunsetSky(t, o = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const hz = toPx(PJ(0, 0, 1e6))[1], g = ctx.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, o.night ? 'rgb(30,30,70)' : 'rgb(96,88,150)'); g.addColorStop(.6, o.night ? 'rgb(90,60,110)' : 'rgb(240,140,120)'); g.addColorStop(1, 'rgb(255,200,140)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz + 2);
  const sx = W * .72 - CAM.x * .01 * U % W, sy = hz - H * .05; ctx.fillStyle = 'rgba(255,236,190,.95)'; ctx.beginPath(); ctx.arc(sx, sy, H * .07, 0, TAU); ctx.fill(); const sg = ctx.createRadialGradient(sx, sy, H * .05, sx, sy, H * .4); sg.addColorStop(0, 'rgba(255,220,160,.5)'); sg.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = sg; ctx.fillRect(sx - H * .4, sy - H * .4, H * .8, H * .8);
  for (let i = 0; i < 8; i++) { ctx.fillStyle = `rgba(255,214,200,${.18 + hsh(i, 1) * .2})`; const x = ((hsh(i, 2) * W * 1.4 + t * W * .004 * (1 + i % 3)) % (W * 1.4)) - W * .2; ctx.fillRect(x, H * (.08 + hsh(i, 3) * .25), W * (.1 + hsh(i, 4) * .2), H * .012); }
  ctx.restore(); T0(); return { sx, hz };
}
/* el mar: gradiente hasta el horizonte, reflejo del sol en franjas y crestas de ola que se acercan con la profundidad */
function seaPlane(t, sx) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const hz = toPx(PJ(0, 0, 1e6))[1], g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, 'rgb(220,150,130)'); g.addColorStop(.15, 'rgb(90,90,130)'); g.addColorStop(1, 'rgb(26,40,70)'); ctx.fillStyle = g; ctx.fillRect(0, hz, W, H - hz);
  ctx.globalCompositeOperation = 'screen'; for (let k = 0; k < 26; k++) { const y = hz + (H - hz) * Math.pow(k / 26, 1.6), w = W * (.03 + .1 * (k / 26)) * (.6 + .4 * Math.sin(t * 2 + k * 1.7)); ctx.fillStyle = `rgba(255,200,140,${.5 - k * .015})`; ctx.fillRect(sx - w / 2 + Math.sin(t * 1.5 + k) * 6, y, w, Math.max(1, H * .004 * (1 + k / 10))); }
  ctx.globalCompositeOperation = 'source-over'; ctx.restore(); T0();
  for (let i = 0; i < 90; i++) { const z = 300 + Math.pow(hsh(i, 1), 2) * 6000, x = CAM.x + (hsh(i, 2) - .5) * z * 2.2 + Math.sin(t * .6 + i) * 30, p = PJ(x, 0, z), w = (40 + hsh(i, 3) * 90) * PS(z), ph = (t * .5 + hsh(i, 4)) % 1; ctx.fillStyle = `rgba(220,220,250,${.35 * Math.sin(ph * PI)})`; ctx.fillRect(p[0] - w / 2, p[1], w, Math.max(1, 2.4 * PS(z))); }
}
/* Ramiro nadando: el cuerpo cortado en la línea del agua, la estela en V y la fedora siempre puesta */
function swimDuck(t, x, z, o = {}) {
  const c = pxCell('ramiro', z), [fx, fy] = pxFoot(x, 0, z), bob = Math.round(Math.sin(t * 3) * .6) * c;
  for (let k = 1; k <= 6; k++) { const d = k * 22, a = PJ(x - d, 0, z - d * .25), b = PJ(x - d, 0, z + d * .25); ctx.strokeStyle = `rgba(230,236,255,${.5 - k * .07})`; ctx.lineWidth = Math.max(1, 1.6 * PS(z)); const o0 = PJ(x - 10, 0, z); ctx.beginPath(); ctx.moveTo(o0[0], o0[1]); ctx.lineTo(a[0], a[1]); ctx.moveTo(o0[0], o0[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  pxBlit(elencoCanvas('ramiro', { spy: true, ...(o.f || {}) }), fx, fy + bob, c, { crop: 6 + 12 });
  posMark('ramiro', x, 0, z, 40);
}
/* el paraguas planeador: Ramiro colgado de un paraguas rojo (en el mundo) */
function glideDuck(t, x, y, z, o = {}) {
  const c = pxCell('ramiro', z), [fx, fy] = pxFoot(x, y, z), s = PS(z), sway = Math.sin(t * 2.4) * .12;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(fx, fy - 20 * c); ctx.rotate(sway);
  ctx.strokeStyle = 'rgb(50,36,30)'; ctx.lineWidth = Math.max(1, c * .8); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -34 * c); ctx.stroke();
  ctx.fillStyle = 'rgb(206,52,52)'; ctx.beginPath(); ctx.ellipse(0, -30 * c, 32 * c, 20 * c, 0, PI, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgb(160,36,40)'; ctx.beginPath(); ctx.ellipse(0, -30 * c, 32 * c, 4 * c, 0, 0, PI); ctx.fill();
  ctx.strokeStyle = 'rgba(120,20,20,.8)'; ctx.lineWidth = Math.max(1, c * .6); for (const k of [-2, -1, 0, 1, 2]) { ctx.beginPath(); ctx.moveTo(0, -48 * c); ctx.lineTo(k * 12 * c, -30 * c); ctx.stroke(); }
  ctx.restore(); T0();
  pxDraw('ramiro', { spy: true, feet: true, ...(o.f || {}) }, x, y, z, { rot: sway });
  posMark('ramiro', x, y, z, 40);
}
/* la gran explosión de la isla (a = segundos desde el estallido), centrada en (cx, cy) en px */
function islandBoom(t, a, cx, cy, R) {
  if (a < 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (a < .35) { ctx.fillStyle = `rgba(255,250,230,${1 - a / .35})`; ctx.fillRect(0, 0, W, H); }
  /* bola de fuego que crece y se vuelve humo */
  for (let i = 0; i < 18; i++) { const k = clamp(a / (1.2 + hsh(i, 1))), ang = hsh(i, 2) * TAU, d = R * (.2 + hsh(i, 3) * .9) * sm(k), x = cx + Math.cos(ang) * d, y = cy - Math.abs(Math.sin(ang)) * d * 1.1 - a * R * .15, r = R * (.25 + hsh(i, 4) * .35) * (.4 + k);
    const fire = clamp(1 - a / 2.4), col = fire > .3 ? [255, 160 + hsh(i, 5) * 80, 60] : [90, 80, 90]; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col[0]},${col[1] | 0},${col[2]},${.9 * clamp(1.6 - a / 3)})`); g.addColorStop(1, `rgba(${col[0]},${col[1] | 0},${col[2]},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  /* confeti y cubos grises que se vuelven de colores */
  for (let i = 0; i < 90; i++) { const v = R * (.8 + hsh(i, 6) * 1.6), ang = -PI * (.1 + hsh(i, 7) * .8), x = cx + Math.cos(ang) * v * a, y = cy + Math.sin(ang) * v * a + R * .9 * a * a, sz = Math.max(2, R * (.015 + hsh(i, 8) * .03)); if (y > H + 20) continue;
    const col = a > .4 + hsh(i, 9) * .6 ? `hsl(${hsh(i, 10) * 360},90%,62%)` : 'rgb(170,170,176)'; ctx.save(); ctx.translate(x, y); ctx.rotate(a * (3 + hsh(i, 11) * 6)); ctx.fillStyle = col; ctx.fillRect(-sz / 2, -sz / 2, sz, sz * (i % 3 ? 1 : .4)); ctx.restore(); }
  /* onda de choque */
  if (a < 1.2) { ctx.strokeStyle = `rgba(255,240,220,${.6 * (1 - a / 1.2)})`; ctx.lineWidth = R * .04; ctx.beginPath(); ctx.ellipse(cx, cy, R * 2.2 * a, R * .5 * a, 0, 0, TAU); ctx.stroke(); }
  ctx.restore(); T0();
}
function drawIsla(t, o = {}) {
  lightsBegin(); T0();
  const { sx } = sunsetSky(t, o); seaPlane(t, sx);
  if (!o.gone) bill(ISX.island, IS.X, 0, IS.Z, { k: o.k ?? 1.3 });
  else { /* lo que queda: un islote humeante */ const p = PJ(IS.X, 0, IS.Z), s = PS(IS.Z); ctx.fillStyle = 'rgb(60,60,66)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 600 * s, 60 * s, 0, PI, 0); ctx.fill(); }
  /* la grava, en baldosas fijas de 2400 cm (antes iba de CAM.x − 1200 a CAM.x + 1200: con la cámara quieta no se notaba,
     pero si la cámara se mueve el suelo se movía con ella) */
  if (o.shore) { const x0 = Math.floor((CAM.x - 1200) / 2400) * 2400; for (const x of [x0, x0 + 2400]) hplane(ISX.shore, x, x + 2400, 620, IS.SHORE, 0); }
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  lightsComp(0);
}

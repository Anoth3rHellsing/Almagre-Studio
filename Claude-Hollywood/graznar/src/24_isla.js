/* =====================================================================
   LICENCIA PARA GRAZNAR · LA ISLA GRIS (exterior, al atardecer)
   El mar en pantalla (horizonte en el infinito, olas en profundidad), la isla con forma de grapadora como sprite pintado
   una vez (z = 7000), la orilla de roca gris con las cajas de Sinergia (z 600…900), la explosión final y el planeo.
   Pasada de calidad (noviembre de 2026; sunsetSky y seaPlane, que usa también «Solo se nada dos veces», no cambian):
     · la isla con estratos en la roca, el filo encendido por el sol de poniente (a la derecha) y la cara de sombra, la espuma al pie, el
       muelle con sus grúas y farolas, y la perspectiva aérea (más violeta y más pálida abajo, donde está el agua);
     · su reflejo en el mar (aplastado, tenue y roto por franjas), la niebla baja que abraza la línea del agua (isNiebla, vuelve a 0 por los
       dos lados) y las nubes vivas y las gaviotas del atardecer;
     · la orilla: grava con la franja mojada, algas y conchas (ISX.shore), el agua que sube y baja con su espuma en los dos bordes
       (isOrilla), rocas con su sombra y su reflejo mojado, un noray y el cartel de Sinergia fuera del paso (isRocas).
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
  /* estratos de la roca, la cara de sombra a la izquierda y el filo encendido por el sol (que se pone a la derecha) */
  g.save(); g.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 26; i++) { const y = -760 + r() * 780, x0 = -1450 + r() * 1200; g.strokeStyle = `rgba(${r() < .5 ? '50,48,60' : '180,170,176'},${.12 + r() * .14})`; g.lineWidth = 3 + r() * 6; g.beginPath(); g.moveTo(x0, y); for (let x = x0; x < x0 + 600 + r() * 1400; x += 60) g.lineTo(x, y - (x - x0) * .08 + Math.sin(x * .01 + i) * 10); g.stroke(); }
  { const sh = g.createLinearGradient(-1450, 0, 1450, 0); sh.addColorStop(0, 'rgba(40,34,70,.45)'); sh.addColorStop(.55, 'rgba(40,34,70,.1)'); sh.addColorStop(.8, 'rgba(255,170,110,0)'); sh.addColorStop(1, 'rgba(255,170,110,.3)'); g.fillStyle = sh; g.fillRect(-1500, -1100, 3000, 1160); }
  { const ae = g.createLinearGradient(0, -1100, 0, 60); ae.addColorStop(0, 'rgba(200,150,170,0)'); ae.addColorStop(.7, 'rgba(200,150,170,.12)'); ae.addColorStop(1, 'rgba(210,150,160,.4)'); g.fillStyle = ae; g.fillRect(-1500, -1100, 3000, 1160); }
  g.restore();
  g.strokeStyle = 'rgba(255,196,140,.75)'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-1250, -700); g.lineTo(-1100, -800); g.lineTo(650, -400); g.lineTo(700, -330); g.lineTo(960, -280); g.stroke(); g.beginPath(); g.arc(1050, -220, 118, -2.4, -.3); g.stroke(); g.strokeStyle = 'rgba(255,214,160,.6)'; g.lineWidth = 7; g.beginPath(); g.moveTo(1200, -160); g.lineTo(1450, 40); g.stroke(); g.beginPath(); g.moveTo(-100, -1000); g.lineTo(-150 + 300, -1000); g.stroke(); g.beginPath(); g.moveTo(-150, -1000); g.lineTo(-150, -440); g.stroke();
  /* el muelle a la derecha con dos grúas y sus farolas, y la espuma al pie de la isla */
  g.fillStyle = 'rgb(70,66,76)'; g.fillRect(900, -40, 520, 34); g.fillStyle = 'rgb(46,42,52)'; for (let x = 920; x < 1420; x += 50) g.fillRect(x, -6, 10, 40);
  for (const [x, h] of [[1000, 300], [1250, 240]]) { g.strokeStyle = 'rgb(60,56,66)'; g.lineWidth = 14; g.beginPath(); g.moveTo(x, -40); g.lineTo(x, -40 - h); g.lineTo(x - 220, -40 - h + 40); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(x - 200, -40 - h + 36); g.lineTo(x - 200, -40 - h + 160); g.stroke(); g.strokeStyle = 'rgba(255,190,130,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 7, -40); g.lineTo(x + 7, -40 - h); g.stroke(); }
  for (let x = 940; x < 1420; x += 110) { g.fillStyle = 'rgba(255,214,140,.95)'; g.beginPath(); g.arc(x, -70, 7, 0, TAU); g.fill(); g.fillStyle = 'rgb(50,46,56)'; g.fillRect(x - 2, -64, 4, 26); }
  g.strokeStyle = 'rgba(250,240,236,.8)'; g.lineWidth = 8; g.beginPath(); for (let x = -1440; x <= 1440; x += 40) g.lineTo(x, 40 + Math.sin(x * .03) * 6 + r() * 6); g.stroke(); g.strokeStyle = 'rgba(250,240,236,.35)'; g.lineWidth = 16; g.stroke();
  ISX.island = S;
  /* la orilla: grava con la franja mojada hacia el agua (arriba de la textura, z 900), algas y conchas; el borde de cerca también mojado */
  ISX.shore = matGravel(1600, 400, { seed: 612, edges: false }); { const g2 = ISX.shore.g, r2 = mulberry32(613);
    g2.save(); g2.globalCompositeOperation = 'multiply'; for (const [y0, y1] of [[0, 90], [400, 340]]) { const wg = g2.createLinearGradient(0, y0, 0, y1); wg.addColorStop(0, 'rgba(70,60,80,.75)'); wg.addColorStop(1, 'rgba(70,60,80,0)'); g2.fillStyle = wg; g2.fillRect(0, Math.min(y0, y1), 1600, Math.abs(y1 - y0)); } g2.restore();
    for (let i = 0; i < 70; i++) { const x = r2() * 1600, y = r2() * 70; g2.strokeStyle = `rgba(${40 + r2() * 30},${70 + r2() * 30},50,.7)`; g2.lineWidth = 1 + r2() * 2; g2.beginPath(); g2.moveTo(x, y); g2.bezierCurveTo(x + 8, y + 4, x + 14, y - 4, x + 22 + r2() * 14, y + r2() * 6); g2.stroke(); }
    for (let i = 0; i < 90; i++) { const x = r2() * 1600, y = 10 + r2() * 120; g2.fillStyle = 'rgba(255,236,220,.55)'; g2.fillRect(x, y, 2 + r2() * 5, .8); }
    texDesgaste(ISX.shore, { manchas: 8, manchaCol: [80, 70, 80], manchaR: 70, seed: 614 }); }
  texShade(ISX.shore, [90, 80, 100], .5);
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
/* el reflejo de la isla en el mar: el sprite aplastado y tenue, roto por franjas del color del agua que se mueven */
function isReflejo(t, k) {
  const S = ISX.island, p = PJ(IS.X, 0, IS.Z), s = PS(IS.Z) * k, b = S.box; if (p[0] + b[2] * s < -SW / 2 || p[0] + b[0] * s > SW / 2) return;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, -.5); ctx.globalAlpha = .22; ctx.drawImage(S.c, b[0] * s, b[1] * s, (b[2] - b[0]) * s, (b[3] - b[1]) * s); ctx.restore();
  ctx.save(); const h = -b[1] * s * .5; for (let i = 0; i < 14; i++) { const y = p[1] + 2 + (i + .5) / 14 * h, w = (b[2] - b[0]) * s * (.3 + hsh(i, 2) * .6), x = p[0] + (hsh(i, 1) - .5) * (b[2] - b[0]) * s * .6 + Math.sin(t * .8 + i) * 8; ctx.fillStyle = `rgba(80,82,124,${.35 + hsh(i, 3) * .3})`; ctx.fillRect(x - w / 2, y, w, Math.max(1, h * .02)); } ctx.restore();
}
/* la niebla baja que abraza la línea del agua (en pantalla, vuelve a 0 arriba y abajo) y unos jirones que derivan */
function isNiebla(t, k = 1) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const hz = toPx(PJ(0, 0, 1e6))[1], a = H * .07, g = ctx.createLinearGradient(0, hz - a, 0, hz + a * .8); g.addColorStop(0, 'rgba(250,196,170,0)'); g.addColorStop(.55, `rgba(250,196,170,${.22 * k})`); g.addColorStop(1, 'rgba(250,196,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, hz - a, W, a * 1.8);
  for (let i = 0; i < 6; i++) { const x = ((hsh(i, 1) * W * 1.6 + t * W * .006 * (1 + hsh(i, 2))) % (W * 1.6)) - W * .3, y = hz - a * (.1 + hsh(i, 3) * .3), rx = W * (.12 + hsh(i, 4) * .14), ry = a * .25, rg = ctx.createRadialGradient(x, y, 0, x, y, rx); rg.addColorStop(0, `rgba(255,214,196,${.14 * k})`); rg.addColorStop(1, 'rgba(255,214,196,0)'); ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = rg; ctx.fillRect(x - rx, y - rx, rx * 2, rx * 2); ctx.restore(); }
  ctx.restore(); T0();
}
/* el agua que sube y baja sobre el borde de la grava (z del borde, sd = hacia dónde está el mar: +1 al fondo, −1 delante): la lámina y su espuma */
function isOrilla(t, x0, x1, z, sd) {
  if (z - CAM.z < 20) return; const n = 24, pts = [], fo = [];
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, w = 14 + 12 * Math.sin(t * .9 + x * .004) + 6 * Math.sin(t * 2.1 + x * .013); pts.push([x, -.5, z - sd * w]); fo.push([x, -.6, z - sd * w]); }
  const P = poly3(pts.concat([[x1, -.5, z + sd * 60], [x0, -.5, z + sd * 60]])); if (P) { ctx.fillStyle = 'rgba(120,110,150,.45)'; ctx.fill(P); }
  const L = pj3(fo); ctx.strokeStyle = 'rgba(250,240,236,.8)'; ctx.lineWidth = Math.max(1, 2.2 * PS(z)); ctx.beginPath(); L.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke();
  ctx.strokeStyle = 'rgba(250,240,236,.3)'; ctx.lineWidth = Math.max(1, 6 * PS(z)); ctx.stroke();
}
/* rocas en el borde del agua (fuera del paso), un noray y el cartel de Sinergia, con su sombra y el brillo mojado */
const IS_ROCAS = [[-1700, 930, 60], [-1180, 915, 34], [-760, 940, 70], [520, 925, 44], [980, 945, 66], [1500, 920, 40], [2100, 935, 58]];
function isRocas(t) {
  for (const [x, z, R] of IS_ROCAS) put(z, () => { if (z - CAM.z < 30) return; sombraContacto(x - R, x + R, z - R * .4, z + R * .4, { round: true, r: 16, a: .4 }); const s = PS(z), c = PJ(x, 0, z), r = mulberry32(x | 0), pts = [];
    for (let k = 0; k < 9; k++) { const a = PI + k / 8 * PI, q = R * (.75 + r() * .4); pts.push([c[0] + Math.cos(a) * q * s, c[1] + Math.sin(a) * q * .8 * s]); }
    const P = pPolys([pts]), g = ctx.createLinearGradient(c[0] - R * s, 0, c[0] + R * s, 0); g.addColorStop(0, 'rgb(62,58,74)'); g.addColorStop(.7, 'rgb(104,96,108)'); g.addColorStop(1, 'rgb(200,150,120)'); ctx.fillStyle = g; ctx.fill(P);
    ctx.fillStyle = 'rgba(40,70,50,.6)'; ctx.fillRect(c[0] - R * s, c[1] - 6 * s, R * 2 * s, 6 * s); ctx.fillStyle = 'rgba(255,220,190,.35)'; ctx.fillRect(c[0] - R * .3 * s, c[1] - R * .6 * s, R * .5 * s, 2 * s); });
  put(910, () => { const x = -420, z = 910; if (z - CAM.z < 30) return; const s = PS(z); sombraContacto(x - 8, x + 8, z - 8, z + 8, { round: true, r: 8, a: .4 });
    cil3([x, 0, z], [x, -130, z], 4, [90, 86, 90], { shine: .6 }); const a = PJ(x - 50, -170, z), b = PJ(x + 50, -120, z); ctx.fillStyle = 'rgb(214,204,180)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeStyle = 'rgb(120,110,96)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = 'rgb(70,70,76)'; ctx.textAlign = 'center'; ctx.font = `${Math.max(4, 13 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('SINERGIA S.A. · PROPIEDAD PRIVADA', (a[0] + b[0]) / 2, a[1] + 17 * s); ctx.font = `${Math.max(4, 9 * s)}px "Bebas Neue", sans-serif`; ctx.fillText('PROHIBIDO EL PASO Y LA DIVERSIÓN', (a[0] + b[0]) / 2, a[1] + 34 * s);
    ctx.fillStyle = 'rgba(120,80,40,.4)'; ctx.fillRect(a[0] + 8 * s, a[1] + 38 * s, 2 * s, 10 * s); });
  put(905, () => { const x = 260, z = 905; if (z - CAM.z < 30) return; sombraContacto(x - 10, x + 10, z - 8, z + 8, { round: true, r: 8, a: .4 }); cil3([x, 0, z], [x, -26, z], 9, [70, 66, 72], { shine: .8 }); cil3([x, -26, z], [x, -32, z], 12, [80, 76, 82], { shine: .8 }); });
}
function drawIsla(t, o = {}) {
  lightsBegin(); T0();
  const { sx } = sunsetSky(t, o);
  nubesVivas(t, { n: 4, col: [255, 196, 180], a: .32, y0: .04, y1: .24, shade: [120, 80, 120], seed: 6 });
  { const per = 17, t0 = Math.floor(t / per) * per; bandada(t, t0, 11, { y: .16 + hsh(t0, 1) * .08, n: 5, col: [70, 50, 70], a: .7, dir: hsh(t0, 2) < .5 ? 1 : -1, size: .009 }); }
  seaPlane(t, sx);
  if (!o.gone) { isReflejo(t, o.k ?? 1.3); bill(ISX.island, IS.X, 0, IS.Z, { k: o.k ?? 1.3 }); }
  else { /* lo que queda: un islote humeante */ const p = PJ(IS.X, 0, IS.Z), s = PS(IS.Z); ctx.fillStyle = 'rgb(60,60,66)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 600 * s, 60 * s, 0, PI, 0); ctx.fill(); }
  /* la grava, en baldosas fijas de 2400 cm (antes iba de CAM.x − 1200 a CAM.x + 1200: con la cámara quieta no se notaba,
     pero si la cámara se mueve el suelo se movía con ella) */
  isNiebla(t, o.gone ? .6 : 1);
  if (o.shore) { const x0 = Math.floor((CAM.x - 1200) / 2400) * 2400; for (const x of [x0, x0 + 2400]) hplane(ISX.shore, x, x + 2400, 620, IS.SHORE, 0);
    isOrilla(t, x0, x0 + 4800, IS.SHORE, 1); isOrilla(t, x0, x0 + 4800, 620, -1); isRocas(t); }
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  lightsComp(0);
}

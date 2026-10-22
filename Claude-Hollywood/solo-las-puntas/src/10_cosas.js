/* =====================================================================
   SOLO LAS PUNTAS · UTILERÍA
   · el mapa de América: Chile como una cinta roja por la costa del Pacífico que la Gran Permanente estira hacia el norte
     (prog 0 = el Chile de siempre, de Tierra del Fuego a Arica; 1 = hasta Alaska)
   · el poste de barbero, la silla-trampa, la capa, la Gran Permanente, el ascensor del cerro, las gaviotas y la camanchaca
   ===================================================================== */
const NPX = {};
/* ---------- el mapa ---------- */
const NP_NORTE = [[-77.5, 8.5], [-80, 9.3], [-83.5, 10.9], [-83.7, 15], [-87.5, 15.8], [-88.2, 17.5], [-87.5, 21.5], [-90.4, 21.2], [-91, 18.6], [-94, 18.2], [-97.4, 21.5], [-97.2, 25.9], [-97.4, 27.8], [-94, 29.6],
  [-89.5, 30.2], [-85, 29.7], [-82.7, 28], [-80.4, 25.2], [-80.1, 27], [-81.3, 30.3], [-76, 35.2], [-75.9, 38.5], [-74, 40.6], [-70, 41.7], [-70.2, 43.6], [-66.5, 44.8], [-64, 45.8], [-60, 46], [-55.6, 51.4], [-60.5, 55.5],
  [-64.5, 60.3], [-70, 58.7], [-78, 62.5], [-78.5, 58.5], [-76.8, 55.5], [-80, 51.3], [-82.5, 53], [-87, 55.7], [-93, 58.8], [-94.5, 61], [-90, 64], [-82, 67], [-95, 68.5], [-110, 68], [-125, 70], [-140, 69.6],
  [-156, 71.3], [-166, 68.6], [-162, 66.5], [-165, 64.5], [-161, 58.6], [-158, 58], [-162, 55.4], [-153, 57], [-150, 59.6], [-146, 60.8], [-140, 59.8], [-135, 57], [-132, 54], [-128, 50.5], [-124.5, 48.4],
  [-124, 46.3], [-124.4, 43], [-124, 40], [-122.5, 37.7], [-120.6, 34.5], [-117.2, 32.6], [-114.5, 28.5], [-110, 23], [-109.8, 25.6], [-112.7, 31.2], [-110.5, 27.6], [-108, 25.6], [-105.7, 20.4], [-104.3, 19.1],
  [-101, 17.3], [-96.5, 15.7], [-94, 16.1], [-92.2, 14.5], [-87.6, 13.2], [-86, 12], [-85.7, 11], [-84.7, 9.6], [-83, 8.3], [-80, 7.5], [-79.5, 8.8]];
const NP_SUR = [[-77.5, 8.5], [-80, 1], [-81.3, -5], [-77, -12], [-71.4, -17.8], [-70.3, -23.6], [-71.6, -33], [-73.5, -41.5], [-75.5, -48], [-73.5, -53], [-68.6, -55.3], [-65, -55], [-68.3, -52.3], [-69, -50],
  [-65.8, -47], [-67.5, -46], [-65, -42.5], [-62.3, -38.8], [-57.5, -38], [-58.4, -34.6], [-53.4, -33.7], [-48.5, -26], [-43, -22.9], [-39, -17.5], [-38.5, -12.9], [-35, -8], [-35.2, -5.5], [-40, -2.8], [-44.3, -2.5],
  [-50, 0], [-51, 4], [-54, 5.8], [-57, 6], [-60, 8.5], [-62, 10.6], [-66.5, 10.6], [-71.5, 12.4], [-75.5, 10.5]];
/* la costa del Pacífico de sur a norte (por donde corre la cinta); NP_ARICA = el final del Chile de verdad */
const NP_COSTA = [[-68.8, -55], [-73.8, -52.5], [-75.3, -48], [-74, -43], [-73.6, -41.5], [-73.6, -37], [-71.7, -33], [-71.5, -30], [-70.7, -27], [-70.4, -23.6], [-70.2, -20], [-70.4, -18.3],
  [-71.6, -17.4], [-76, -14], [-77.2, -12], [-79.5, -7.5], [-81.2, -5], [-80.6, -2.5], [-80.1, 1], [-78.9, 2.4], [-77.5, 4], [-77.4, 7], [-80, 7.6], [-83, 8.4], [-84.8, 9.7], [-85.8, 11], [-87.6, 13.3], [-91.4, 14],
  [-94, 16.2], [-96.5, 15.8], [-101, 17.4], [-104.3, 19.2], [-105.8, 20.6], [-108, 25.6], [-110.2, 23.1], [-114.6, 28.6], [-117.2, 32.7], [-120.6, 34.6], [-122.6, 37.8], [-124.1, 40], [-124.5, 43], [-124.1, 46.3],
  [-124.6, 48.4], [-128, 50.6], [-132, 54], [-135, 57], [-140, 59.9], [-146, 60.9], [-150, 59.7], [-153, 57.1], [-158, 58.1], [-161, 58.7], [-165, 64.5], [-166, 68.6]];
const NP_ARICA = 11;
const npProj = ([lon, lat]) => [(lon + 98) * .96, -(lat - 7)];
const NP_LEN = (() => { const L = [0]; for (let i = 1; i < NP_COSTA.length; i++) { const a = npProj(NP_COSTA[i - 1]), b = npProj(NP_COSTA[i]); L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); } return L; })();
/* los kilómetros de costa que «mide» Chile según el avance (para el contador) */
const npKm = p => Math.round(4300 + Math.max(0, p) * (14500 - 4300));
/* el mapa en un lienzo: g, caja (x, y, w, h); o.prog (avance de la cinta), o.style 'agua' | 'nack' | 'papel', o.plane (0…1, el viaje), o.km (contador), o.pulse */
function npMapa(g, x, y, w, h, t, o = {}) {
  const st = o.style || 'agua', C = st === 'agua' ? { sea: '#0a1d24', land: 'rgba(80,200,180,.22)', edge: 'rgba(120,240,220,.8)', grid: 'rgba(80,220,200,.10)', txt: 'rgb(170,240,226)' } :
    st === 'nack' ? { sea: '#2a1a2e', land: 'rgba(255,214,226,.20)', edge: 'rgba(255,190,214,.85)', grid: 'rgba(255,170,200,.10)', txt: 'rgb(255,220,232)' } :
    { sea: '#cfe0e0', land: '#efe2c2', edge: '#7a5a3a', grid: 'rgba(120,90,60,.15)', txt: '#4a3420' };
  const s = Math.min(w / 140, h / 132), ox = x + w / 2, oy = y + h / 2 - 2 * s, P = q => { const p = npProj(q); return [ox + p[0] * s, oy + p[1] * s]; };
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = C.sea; g.fillRect(x, y, w, h);
  g.strokeStyle = C.grid; g.lineWidth = 1; for (let lon = -170; lon <= -30; lon += 10) { const a = P([lon, -60]), b = P([lon, 75]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } for (let lat = -60; lat <= 75; lat += 10) { const a = P([-170, lat]), b = P([-30, lat]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
  for (const poly of [NP_NORTE, NP_SUR]) { g.beginPath(); poly.forEach((q, i) => { const p = P(q); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); g.fillStyle = C.land; g.fill(); g.strokeStyle = C.edge; g.lineWidth = Math.max(1, s * .5); g.stroke(); }
  /* la cinta de Chile */
  const prog = o.prog ?? 0, Lend = NP_LEN[NP_ARICA] + Math.max(0, prog) * (NP_LEN[NP_LEN.length - 1] - NP_LEN[NP_ARICA]), wd = 2.4 + (prog < 0 ? prog * 1.2 : 0), pts = [];
  for (let i = 0; i < NP_COSTA.length; i++) { if (NP_LEN[i] <= Lend) pts.push(npProj(NP_COSTA[i])); else { const a = npProj(NP_COSTA[i - 1]), b = npProj(NP_COSTA[i]), u = (Lend - NP_LEN[i - 1]) / (NP_LEN[i] - NP_LEN[i - 1]); pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]); break; } }
  const R = [], Lf = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1; R.push([pts[i][0] - dy / n * wd, pts[i][1] + dx / n * wd]); Lf.push(pts[i]); }
  /* el lado de dentro va hacia el este: si la normal apunta al mar, se invierte */
  const inner = R.map(([px, py]) => [ox + px * s, oy + py * s]), outer = Lf.map(([px, py]) => [ox + px * s, oy + py * s]);
  g.beginPath(); outer.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); for (let i = inner.length - 1; i >= 0; i--) g.lineTo(inner[i][0], inner[i][1]); g.closePath();
  const pul = o.pulse ? .75 + .25 * Math.sin(t * 8) : 1; g.fillStyle = `rgba(226,40,52,${pul})`; g.fill(); g.strokeStyle = 'rgba(255,240,240,.9)'; g.lineWidth = Math.max(1, s * .35); g.stroke();
  /* la punta que avanza: un peine diminuto */
  if (prog > .01 && outer.length) { const p = outer[outer.length - 1]; g.fillStyle = 'rgb(255,240,200)'; g.fillRect(p[0] - 4 * s, p[1] - 1.2 * s, 8 * s, 1.6 * s); for (let k = 0; k < 6; k++) g.fillRect(p[0] - 4 * s + k * 1.5 * s, p[1] + .4 * s, .6 * s, 2 * s); }
  /* Valparaíso */
  { const p = P([-71.6, -33.05]), r = Math.max(2, s * 1.1); g.fillStyle = 'rgb(255,220,90)'; g.beginPath(); g.arc(p[0], p[1], r, 0, TAU); g.fill(); if (o.valpo) { g.font = `700 ${Math.max(9, s * 3.2)}px "Space Mono", monospace`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = C.txt; g.fillText('VALPARAÍSO', p[0] + r * 2, p[1]); } }
  /* el viaje: línea de puntos desde el nordeste y el avioncito */
  if (o.plane !== undefined) { const a = [x + w * .98, y + h * .06], b = P([-71.6, -33.05]), c = [x + w * .82, y + h * .55], u = clamp(o.plane), Q = v => [lerp(lerp(a[0], c[0], v), lerp(c[0], b[0], v), v), lerp(lerp(a[1], c[1], v), lerp(c[1], b[1], v), v)];
    g.strokeStyle = 'rgba(255,240,200,.9)'; g.lineWidth = Math.max(1.5, s * .5); g.setLineDash([s * 1.4, s * 1.4]); g.beginPath(); for (let k = 0; k <= 40; k++) { const v = k / 40 * u, p = Q(v); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); g.setLineDash([]);
    const p = Q(u), p2 = Q(Math.min(1, u + .01)), ang = Math.atan2(p2[1] - p[1], p2[0] - p[0]); g.save(); g.translate(p[0], p[1]); g.rotate(ang); g.fillStyle = 'rgb(255,250,236)'; const k = s * 3;
    g.beginPath(); g.moveTo(4 * k, 0); g.lineTo(-3 * k, -.8 * k); g.lineTo(-3 * k, .8 * k); g.closePath(); g.fill(); g.fillRect(-1 * k, -3 * k, 1.4 * k, 6 * k); g.fillRect(-3.2 * k, -1.4 * k, .8 * k, 2.8 * k); g.restore(); }
  if (o.km) { g.font = `700 ${Math.max(10, h * .05)}px "Space Mono", monospace`; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = C.txt; g.fillText('CHILE: ' + String(npKm(prog)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' km', x + w * .04, y + h * .05); }
  g.restore();
}
/* ---------- el poste de barbero (rayas que suben) ---------- */
function npPoste(t, x, y, z, h = 90) { const s = PS(z), a = PJ(x, y - h, z), b = PJ(x, y, z), r = 9 * s;
  ctx.fillStyle = 'rgb(200,200,210)'; ctx.fillRect(a[0] - r - 2 * s, a[1] - 8 * s, 2 * r + 4 * s, 8 * s); ctx.fillRect(b[0] - r - 2 * s, b[1], 2 * r + 4 * s, 6 * s);
  ctx.save(); ctx.beginPath(); ctx.rect(a[0] - r, a[1], 2 * r, b[1] - a[1]); ctx.clip(); ctx.fillStyle = 'rgb(250,248,244)'; ctx.fillRect(a[0] - r, a[1], 2 * r, b[1] - a[1]);
  const per = 22 * s, off = (t * 40 * s) % (per * 3); for (let k = -6; k < (b[1] - a[1]) / per + 6; k++) { ctx.fillStyle = ['rgb(214,40,50)', 'rgb(250,248,244)', 'rgb(40,80,180)'][((k % 3) + 3) % 3]; ctx.beginPath(); const yy = a[1] + k * per - off; ctx.moveTo(a[0] - r, yy); ctx.lineTo(a[0] + r, yy - r * 1.2); ctx.lineTo(a[0] + r, yy - r * 1.2 + per); ctx.lineTo(a[0] - r, yy + per); ctx.fill(); }
  const gr = ctx.createLinearGradient(a[0] - r, 0, a[0] + r, 0); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(.4, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.3)'); ctx.fillStyle = gr; ctx.fillRect(a[0] - r, a[1], 2 * r, b[1] - a[1]); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(a[0], a[1] - 12 * s, 7 * s, 0, TAU); ctx.fill(); }
/* ---------- la silla de barbero (x, z en el suelo y 0; strap 0…1 correas cerradas; spin = giro en radianes, se ve como un estrechamiento) ---------- */
function npSilla(t, x, z, o = {}) { const s = PS(z), c = Math.cos(o.spin || 0), d = c >= 0 ? 1 : -1, W = Math.max(.25, Math.abs(c)), P = (dx, y) => PJ(x + dx * W * d, -y, z);
  /* la base cromada */
  { const a = P(-30, 0), b = P(30, 0), m = P(0, 26); ctx.fillStyle = 'rgb(190,196,206)'; ctx.beginPath(); ctx.ellipse((a[0] + b[0]) / 2, a[1] - 3 * s, 34 * s, 7 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,156,170)'; ctx.fillRect(m[0] - 5 * s, m[1], 10 * s, a[1] - m[1]); }
  /* el asiento, los brazos y el respaldo de cuero rojo */
  const R = (x0, y0, x1, y1, col) => { const a = P(x0, y1), b = P(x1, y0); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), b[1] - a[1], 5 * s); ctx.fill(); };
  R(-34, 26, 34, 40, 'rgb(170,30,40)'); R(-30, 40, 30, 46, 'rgb(200,50,58)'); R(-36, 46, -24, 66, 'rgb(150,26,36)'); R(24, 46, 36, 66, 'rgb(150,26,36)'); R(-38, 62, -22, 68, 'rgb(200,200,210)'); R(22, 62, 38, 68, 'rgb(200,200,210)');
  R(-28, 46, 28, 112, 'rgb(186,38,48)'); R(-14, 112, 14, 124, 'rgb(170,30,40)'); for (let yy = 56; yy < 108; yy += 12) { const a = P(-24, yy), b = P(24, yy); ctx.strokeStyle = 'rgba(110,16,24,.6)'; ctx.lineWidth = Math.max(1, 1.4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  /* el pedal */
  { const p = P(30, 4); ctx.fillStyle = 'rgb(120,126,140)'; ctx.fillRect(p[0], p[1] - 3 * s, 16 * s * W, 4 * s); }
  if (o.after) o.after();
  /* las correas, por delante de quien esté sentado */
  if ((o.strap ?? 0) > .01) { const k = clamp(o.strap); for (const yy of [52, 74]) { const a = P(-30 * k, yy), b = P(30 * k, yy); ctx.strokeStyle = 'rgb(60,40,30)'; ctx.lineWidth = Math.max(2, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(230,200,90)'; const m = P(0, yy); ctx.fillRect(m[0] - 4 * s, m[1] - 4 * s, 8 * s, 8 * s); } } }
/* la capa de cortar el pelo sobre quien está sentado (x, y de los hombros, z) */
function npCapa(t, x, y, z, o = {}) { const s = PS(z), p = PJ(x, -y, z), w = (o.w ?? 46) * s, h = (o.h ?? 40) * s, fl = Math.sin(t * 3) * 2 * s;
  ctx.fillStyle = o.col || 'rgb(246,244,240)'; ctx.beginPath(); ctx.moveTo(p[0] - w * .3, p[1]); ctx.lineTo(p[0] + w * .3, p[1]); ctx.quadraticCurveTo(p[0] + w * .6, p[1] + h * .5, p[0] + w * .55 + fl, p[1] + h); ctx.lineTo(p[0] - w * .55 - fl, p[1] + h); ctx.quadraticCurveTo(p[0] - w * .6, p[1] + h * .5, p[0] - w * .3, p[1]); ctx.fill();
  ctx.strokeStyle = 'rgba(160,160,170,.6)'; ctx.lineWidth = Math.max(1, s); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(p[0] + k * w * .1, p[1] + h * .2); ctx.lineTo(p[0] + k * w * .2, p[1] + h); ctx.stroke(); }
  ctx.fillStyle = 'rgb(230,80,120)'; ctx.fillRect(p[0] - w * .3, p[1] - 2 * s, w * .6, 4 * s); }
/* la capa volando (en px de pantalla): de a a b, girando */
function npCapaVuela(t, a, b, u, s) { const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - Math.sin(u * PI) * 60 * s; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 5); ctx.fillStyle = 'rgb(246,244,240)'; ctx.beginPath(); ctx.ellipse(0, 0, 34 * s * (1 - u * .3), 18 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(230,80,120)'; ctx.fillRect(-16 * s, -2 * s, 32 * s, 4 * s); ctx.restore(); }
/* ---------- la Gran Permanente: un secador de casco gigante sobre un brazo articulado y un peine enorme que sale por el ventanal ---------- */
function npPermanente(t, x, z, o = {}) { const s = PS(z), on = o.on ?? 0, jam = o.jam ?? 0, sh = (on > .5 ? Math.sin(t * 60) * 1.2 : 0) + (jam > 0 ? Math.sin(t * 90) * 3 * jam : 0), P = (dx, y) => { const p = PJ(x + dx, -y, z); return [p[0] + sh * s, p[1]]; };
  /* el pie y la columna */
  { const a = P(-70, 0), b = P(70, 0); ctx.fillStyle = 'rgb(60,56,70)'; ctx.beginPath(); ctx.ellipse((a[0] + b[0]) / 2, a[1] - 4 * s, 80 * s, 14 * s, 0, 0, TAU); ctx.fill(); const c = P(-10, 260), d = P(10, 0); ctx.fillStyle = 'rgb(200,196,210)'; ctx.fillRect(c[0], c[1], d[0] - c[0], d[1] - c[1]); }
  /* el panel con los relojes */
  { const a = P(-60, 200), b = P(60, 120); ctx.fillStyle = 'rgb(236,140,170)'; ctx.beginPath(); ctx.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], 8 * s); ctx.fill(); ctx.fillStyle = 'rgb(40,30,44)'; ctx.font = `700 ${12 * s}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const m = P(0, 186); ctx.fillText('GRAN PERMANENTE', m[0], m[1]);
    for (const [dx, k] of [[-30, on], [0, on * .7 + jam * .3], [30, jam]]) { const c = P(dx, 150), r = 11 * s; ctx.fillStyle = 'rgb(250,246,236)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill(); const ang = -PI * .8 + k * PI * 1.6 + Math.sin(t * 9 + dx) * .1 * k; ctx.strokeStyle = 'rgb(200,30,40)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(ang - PI / 2) * r * .8, c[1] + Math.sin(ang - PI / 2) * r * .8); ctx.stroke(); }
    const lv = P(64, 170), lu = P(64 + 30 * Math.sin(-.6 + (o.lever ?? 0) * 1.2), 170 + 30 * Math.cos(-.6 + (o.lever ?? 0) * 1.2)); ctx.strokeStyle = 'rgb(120,120,130)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.moveTo(lv[0], lv[1]); ctx.lineTo(lu[0], lu[1]); ctx.stroke(); ctx.fillStyle = 'rgb(220,30,40)'; ctx.beginPath(); ctx.arc(lu[0], lu[1], 6 * s, 0, TAU); ctx.fill(); }
  /* el casco del secador, enorme, arriba */
  { const c = P(0, 330), rx = 110 * s, ry = 80 * s; ctx.fillStyle = 'rgb(236,140,170)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], rx, ry, 0, PI, TAU); ctx.lineTo(c[0] + rx, c[1] + 10 * s); ctx.lineTo(c[0] - rx, c[1] + 10 * s); ctx.fill();
    ctx.fillStyle = 'rgb(200,100,140)'; ctx.fillRect(c[0] - rx, c[1], 2 * rx, 12 * s); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(c[0] - rx * .4, c[1] - ry * .5, rx * .25, ry * .18, -.4, 0, TAU); ctx.fill();
    for (let k = 0; k < 9; k++) { const xx = c[0] - rx * .8 + k * rx * .2; ctx.fillStyle = 'rgba(80,30,50,.6)'; ctx.fillRect(xx, c[1] - ry * .3, 4 * s, ry * .25); }
    if (on > .01) { const g = ctx.createRadialGradient(c[0], c[1] + 10 * s, 0, c[0], c[1] + 10 * s, rx * 1.2); g.addColorStop(0, `rgba(255,170,90,${.35 * on})`); g.addColorStop(1, 'rgba(255,120,60,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - rx * 1.2, c[1] - rx * .2, rx * 2.4, rx * 1.4); LGT(c[0], c[1] + 20 * s, 260 * s, '255,170,110', .5 * on); } }
  /* el brazo con el peine gigante, que sale hacia el ventanal (izquierda) y peina el mar */
  { const sw = on > .01 ? Math.sin(t * 2.6) * 18 * on : 0, a = P(-90, 300), b = P(-330 + sw, 330 + sw * .3); ctx.strokeStyle = 'rgb(170,170,186)'; ctx.lineWidth = Math.max(2, 12 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = jam > .3 ? 'rgb(250,250,250)' : 'rgb(40,36,44)'; ctx.fillRect(b[0] - 150 * s, b[1] - 10 * s, 160 * s, 18 * s); for (let k = 0; k < 24; k++) { const kx = b[0] - 148 * s + k * 6.6 * s, bend = jam > 0 ? Math.sin(k * 2.3 + t * 20) * 8 * s * jam : 0; ctx.fillRect(kx + bend * .4, b[1] + 8 * s, 3 * s, (40 + (k % 2) * 6) * s + bend); } }
  if (jam > .05) for (let k = 0; k < 6; k++) { const ph = (t * 3 + k / 6) % 1, c = P(-40 + k * 16, 240 + ph * 120); ctx.fillStyle = `rgba(255,${200 + k * 8},120,${(1 - ph) * jam})`; ctx.fillRect(c[0], c[1], 3 * s, 3 * s); }
}
/* ---------- el ascensor del cerro: cabina de madera inclinada sobre su vía (en el plano z de la vía) ---------- */
function npCabina(t, x, y, z, ang, o = {}) { const s = PS(z), p = PJ(x, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-ang);
  const w = 110 * s, h = 90 * s; ctx.fillStyle = o.col || 'rgb(200,64,48)'; ctx.fillRect(-w / 2, -h, w, h); ctx.fillStyle = 'rgb(250,234,190)'; ctx.fillRect(-w / 2, -h - 8 * s, w, 10 * s); ctx.fillStyle = 'rgb(90,60,40)'; ctx.fillRect(-w / 2, -6 * s, w, 8 * s);
  for (let k = 0; k < 3; k++) { ctx.fillStyle = 'rgb(150,200,220)'; ctx.fillRect(-w / 2 + 10 * s + k * 33 * s, -h + 14 * s, 26 * s, 34 * s); }
  if (o.inside) { ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 43 * s, -h + 14 * s, 26 * s, 34 * s); ctx.clip(); o.inside(); ctx.restore(); }
  ctx.fillStyle = 'rgb(30,26,30)'; for (const dx of [-36, 36]) { ctx.beginPath(); ctx.arc(dx * s, 2 * s, 8 * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgb(250,240,214)'; ctx.font = `700 ${9 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ASCENSOR', 0, -h + 64 * s);
  ctx.restore(); }
/* ---------- gaviotas (en px, cruzan el cielo) ---------- */
function npGaviotas(t, n = 7, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = o.col || 'rgba(250,250,250,.9)'; ctx.lineWidth = 2 * U; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const sp = .03 + hsh(i, 1) * .03, x = ((t * sp + hsh(i, 2)) % 1.2 - .1) * W, y = H * (.08 + hsh(i, 3) * .25) + Math.sin(t * 1.3 + i) * 6 * U, w = (10 + hsh(i, 4) * 8) * U, f = Math.sin(t * 6 + i * 2) * .5;
    ctx.beginPath(); ctx.moveTo(x - w, y - w * (.3 + f * .4)); ctx.quadraticCurveTo(x - w * .4, y - w * .5, x, y); ctx.quadraticCurveTo(x + w * .4, y - w * .5, x + w, y - w * (.3 + f * .4)); ctx.stroke(); } ctx.restore(); T0(); }
/* ---------- la camanchaca: bancos de niebla blanca que entran (k 0…1) desde un lado (dir −1 izquierda) ---------- */
function npNiebla(t, k, o = {}) { if (k < .01) return; if (!NPX.fog) { const S = spr([-200, -60, 200, 60], 1), g = S.g, rn = mulberry32(77); for (let i = 0; i < 30; i++) { const x = -150 + rn() * 300, y = -30 + rn() * 60, r = 30 + rn() * 40, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } NPX.fog = S; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const F = NPX.fog, dir = o.dir ?? -1;
  for (let i = 0; i < 14; i++) { const ph = (t * (.04 + hsh(i, 1) * .03) + hsh(i, 2)) % 1, x = dir < 0 ? W * (1.2 - ph * 1.6) : W * (-.2 + ph * 1.6), y = H * (o.y0 ?? .2) + H * (o.span ?? .7) * hsh(i, 3), sc = (2 + hsh(i, 4) * 2.5) * U * (o.size ?? 1);
    const reach = dir < 0 ? clamp((x / W - (1 - k * 1.3)) * 4) : clamp(((1 - x / W) - (1 - k * 1.3)) * 4); ctx.globalAlpha = Math.min(1, k * 1.4) * (o.a ?? .8) * (o.full ? 1 : reach);
    ctx.drawImage(F.c, x - 200 * sc, y - 60 * sc, 400 * sc, 120 * sc); }
  ctx.globalAlpha = 1; if (o.veil) { ctx.fillStyle = `rgba(236,240,244,${o.veil * k})`; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0(); }
/* ---------- pelos cortados que caen (en px; ¡snip!) ---------- */
function npPelos(t, t0, x, y, z, n = 14, col = 'rgb(60,44,36)') { const a = t - t0; if (a < 0 || a > 1.6) return; const p = toPx(PJ(x, -y, z)), s = PS(z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, 1.4 * s);
  for (let i = 0; i < n; i++) { const vx = (hsh(i, 1) - .5) * 120, vy = -40 - hsh(i, 2) * 60, xx = p[0] + vx * a * s, yy = p[1] + (vy * a + 220 * a * a) * s, r = (4 + hsh(i, 3) * 6) * s, an = a * 6 + i; ctx.globalAlpha = 1 - a / 1.6; ctx.beginPath(); ctx.arc(xx, yy, r, an, an + 2.4); ctx.stroke(); }
  ctx.restore(); T0(); }
function npLine3(a, b, w, col) { const p = PJ(...a), q = PJ(...b); ctx.strokeStyle = col; ctx.lineWidth = Math.max(.6, w * PS((a[2] + b[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }

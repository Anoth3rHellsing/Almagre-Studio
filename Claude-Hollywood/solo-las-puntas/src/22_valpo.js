/* =====================================================================
   SOLO LAS PUNTAS · VALPARAÍSO: EL CERRO ALEGRE Y EL MIRADOR
   EL CERRO (drawCerro), visto de lado desde el plan (la cámara mira hacia +z):
     · el ascensor sube por su vía en el plano z 900, de la estación de abajo (x −760, y 0) a la de arriba (x 340, y −650): CERRO.track(u)
     · la ladera sube de izquierda a derecha: casas de colores escalonadas detrás de la vía (z 1050…1300) y delante, abajo (z 760)
     · arriba, la meseta (y −650) con la PELUQUERÍA NACK (fachada en z 1060, puerta en x 700) y una baranda de mirador en z 840
     · los personajes pisan la calle de abajo (y 0, z 700…800) o la meseta (y 650, z 880…1000); las escaleras bajan por x −300…300 en z 820
   EL MIRADOR (drawMirador): la bahía al fondo, el suelo de baldosas (y 0, z 300…700), la baranda en z 700 y un farol.
   ===================================================================== */
const CERRO = { Z: 900, A: [-760, 0], B: [340, -650], TOP: -650, SHOP: { x0: 480, x1: 920, z: 1060, door: 700 }, RAIL: 840,
  track: u => [lerp(-760, 340, u), lerp(0, -650, u)], ang: Math.atan2(650, 1100) };
const NP_CASAS = [[214, 70, 60], [240, 196, 70], [70, 150, 200], [120, 190, 110], [230, 120, 160], [246, 238, 220], [150, 100, 190], [240, 140, 60], [90, 180, 180]];
/* el suelo de la ladera en x (y, negativo hacia arriba) */
const cerroY = x => -clamp((x + 760) / 1100) * 650;
function valpoPaint() {
  /* el fondo: cielo y otros cerros llenos de casitas */
  for (const luz of ['dia', 'tarde']) { const T = tex(1600, 700, 1), g = T.g, r = mulberry32(luz === 'dia' ? 21 : 22);
    const gr = g.createLinearGradient(0, 0, 0, 700); if (luz === 'dia') { gr.addColorStop(0, '#6fb2e6'); gr.addColorStop(1, '#e2f2fa'); } else { gr.addColorStop(0, '#4a3f80'); gr.addColorStop(.6, '#e38c7c'); gr.addColorStop(1, '#ffd18c'); } g.fillStyle = gr; g.fillRect(0, 0, 1600, 700);
    for (let i = 0; i < 7; i++) { const x = r() * 1600, y = 50 + r() * 160; g.fillStyle = luz === 'dia' ? 'rgba(255,255,255,.8)' : 'rgba(255,210,190,.6)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 28, y + Math.sin(k) * 6, 44, 16, 0, 0, TAU); g.fill(); } }
    for (const [base, amp, col, n, sd] of [[380, 120, luz === 'dia' ? '#9ab09a' : '#8a6a80', 400, 1], [470, 90, luz === 'dia' ? '#7f9a7a' : '#6a4a6a', 500, 2]]) {
      const yAt = x => base - amp * (.6 + .4 * Math.sin(x * .004 + sd * 2)) - 40 * Math.sin(x * .013 + sd); g.fillStyle = col; g.beginPath(); g.moveTo(0, 700); for (let x = 0; x <= 1600; x += 16) g.lineTo(x, yAt(x)); g.lineTo(1600, 700); g.fill();
      for (let i = 0; i < n; i++) { const x = r() * 1600, y = yAt(x) + 6 + r() * (700 - yAt(x)) * .5, c = NP_CASAS[Math.floor(r() * NP_CASAS.length)].map(v => v * (luz === 'tarde' ? .82 : 1) | 0); g.fillStyle = `rgb(${c})`; g.fillRect(x, y, 7 + r() * 7, 6 + r() * 5); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x, y, 8, 1.5); } }
    NPX['cielo_' + luz] = T; }
  /* chapa ondulada de colores para las fachadas (una por color) */
  NPX.chapas = NP_CASAS.map((c, i) => { const T = tex(120, 120, 1), g = T.g; g.fillStyle = cssc(c); g.fillRect(0, 0, 120, 120); for (let x = 0; x < 120; x += 6) { g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x, 0, 2, 120); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x + 3, 0, 2, 120); }
    const r = mulberry32(300 + i); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(120,70,40,${r() * .12})`; g.fillRect(r() * 120, r() * 120, 2 + r() * 8, 2 + r() * 10); } return T; });
  NPX.tierra = matGravel(1200, 400, { seed: 830 });
  NPX.baldosa = matHydraulic(800, 400, { seed: 831 });
  /* las casas de la ladera, fijas: [x0, x1, yBase, alto, z, color, ventanas]. Se apilan en gradas desde el suelo de la ladera hasta la calle
     (las de más abajo, un poco más cerca), siempre detrás de la vía del ascensor */
  const r = mulberry32(840); NPX.casas = [];
  for (let x = -1900; x < 2300; x += 95 + r() * 60) { const w = 100 + r() * 60, top = cerroY(x + w / 2);
    for (let k = 0, yb = top + 30; yb < 60; k++, yb += 105 + r() * 30) { if (x > 380 && x < 980 && k === 0) continue; const h = 120 + r() * 70;
      NPX.casas.push([x + (r() - .5) * 30, x + w, yb, h, 1320 - k * 45 - r() * 20, Math.floor(r() * NP_CASAS.length), 1 + Math.floor(r() * 3)]); } }
  NPX.casasDelante = []; for (let x = -1700; x < -800; x += 150 + r() * 60) NPX.casasDelante.push([x, x + 120 + r() * 40, 0, 120 + r() * 80, 700, Math.floor(r() * NP_CASAS.length), 1 + Math.floor(r() * 2)]);
}
/* una casa de chapa con ventanas, alero y tejado */
function npCasa([x0, x1, yb, h, z, ci, nw], night) { const y0 = yb - h; vplane(NPX.chapas[ci], [x0, z], [x1, z], y0, yb); box3({ x0: x0 - 6, x1: x1 + 6, y0: y0 - 10, y1: y0, z0: z - 16, z1: z }, { front: [120, 90, 80], bottom: [80, 60, 56] });
  for (let i = 0; i < nw; i++) for (let j = 0; j < Math.max(1, Math.floor(h / 70)); j++) { const wx = lerp(x0 + 18, x1 - 18, nw === 1 ? .5 : i / (nw - 1)), wy = y0 + 28 + j * 64, p = PJ(wx - 12, wy, z - 1), q = PJ(wx + 12, wy + 34, z - 1); ctx.fillStyle = night ? 'rgb(255,214,140)' : 'rgb(246,244,236)'; ctx.fillRect(p[0] - 2, p[1] - 2, q[0] - p[0] + 4, q[1] - p[1] + 4); ctx.fillStyle = night ? 'rgb(255,190,110)' : 'rgb(120,150,170)'; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); } }
function drawCerro(t, o = {}) {
  lightsBegin(); T0(); const luz = o.luz || 'dia', T = NPX['cielo_' + luz];
  /* el cielo y los cerros de enfrente, con paralaje */
  { const sw = W * 1.5, sh = sw * T.h / T.w; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(T.c, W / 2 - sw / 2 - CAM.x * .05 * U, H * .62 - sh * .62 - (CAM.y + 150) * .05 * U, sw, sh); ctx.restore(); T0(); }
  /* la ladera de tierra */
  { const P = poly3([[-2400, 30, 1340], [-760, 30, 1340], [340, -620, 1340], [2400, -620, 1340], [2400, 400, 1340], [-2400, 400, 1340]]); if (P) { ctx.fillStyle = luz === 'dia' ? 'rgb(150,140,110)' : 'rgb(120,96,96)'; ctx.fill(P); } }
  for (const C of NPX.casas.slice().sort((a, b) => b[4] - a[4])) npCasa(C, false);
  /* la meseta de arriba y la calle de abajo */
  hplane(NPX.baldosa, 300, 2400, 820, 1100, -650); hplane(NPX.tierra, -2400, 2400, 560, 1000, 0);
  /* la peluquería: fachada rosa con franja, toldo de rayas, letrero, escaparate y puerta */
  { const S = CERRO.SHOP, y0 = -650 - 300, z = S.z; box3({ x0: S.x0, x1: S.x1, y0, y1: -650, z0: z, z1: z + 200 }, { front: [244, 170, 196], top: [200, 130, 156] }); const s = PS(z);
    box3({ x0: S.x0 - 10, x1: S.x1 + 10, y0: y0 - 20, y1: y0, z0: z - 10, z1: z + 200 }, { front: [250, 246, 236], bottom: [210, 200, 190] });
    { const p = PJ((S.x0 + S.x1) / 2, y0 + 48, z - 1); ctx.fillStyle = 'rgb(40,30,44)'; const a = PJ(S.x0 + 40, y0 + 18, z - 1), b = PJ(S.x1 - 40, y0 + 80, z - 1); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      ctx.font = `${44 * s}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(255,200,220)'; ctx.fillText('Peluquería Nack', p[0], p[1]); ctx.font = `700 ${11 * s}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillText('CORTES · PERMANENTES · CONQUISTAS', p[0], p[1] + 30 * s); LGT(p[0], p[1], 300 * s, '255,150,190', .3); }
    { const a = PJ(S.x0 + 30, -650 - 190, z - 1), b = PJ(S.door - 70, -650 - 30, z - 1); ctx.fillStyle = 'rgb(176,214,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(a[0] + 10 * s, a[1] + 8 * s, 6 * s, b[1] - a[1] - 16 * s);
      ctx.fillStyle = 'rgb(220,40,60)'; ctx.font = `${20 * s}px "Pacifico", cursive`; ctx.textAlign = 'center'; ctx.fillText('¿Corte o solo las puntas?', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    { const u = clamp(o.door ?? 0), a = PJ(S.door - 50, -650 - 220, z - 1), b = PJ(S.door + 50, -650, z - 1); ctx.fillStyle = 'rgb(40,24,30)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(150,96,60)'; ctx.fillRect(a[0], a[1], (b[0] - a[0]) * (1 - u * .85), b[1] - a[1]); ctx.fillStyle = 'rgb(230,190,80)'; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * (1 - u * .85) - 10 * s, (a[1] + b[1]) / 2, 4 * s, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,250,240,.9)'; ctx.fillRect(a[0] + 14 * s, a[1] + 40 * s, 60 * s * (1 - u * .85), 22 * s); ctx.fillStyle = 'rgb(220,40,60)'; ctx.font = `700 ${12 * s}px "Space Mono", monospace`; if (u < .3) ctx.fillText(o.cerrado ? 'CERRADO' : 'ABIERTO', a[0] + 44 * s, a[1] + 52 * s); }
    /* el toldo de rayas */
    { const a = PJ(S.x0 + 20, -650 - 240, z - 2), b = PJ(S.x1 - 20, -650 - 240, z - 2), d = PJ(S.x1 - 20, -650 - 200, z - 60), c = PJ(S.x0 + 20, -650 - 200, z - 60); const n = 12; for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? 'rgb(250,246,236)' : 'rgb(220,50,70)'; ctx.beginPath(); ctx.moveTo(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)); ctx.lineTo(lerp(a[0], b[0], (i + 1) / n), lerp(a[1], b[1], (i + 1) / n)); ctx.lineTo(lerp(c[0], d[0], (i + 1) / n), lerp(c[1], d[1], (i + 1) / n)); ctx.lineTo(lerp(c[0], d[0], i / n), lerp(c[1], d[1], i / n)); ctx.fill(); } }
    put(z - 10, () => npPoste(t, S.door + 90, -650, z - 10, 130)); }
  /* la vía del ascensor con sus traviesas, y las dos estaciones */
  { const z = CERRO.Z; for (let k = 0; k <= 40; k++) { const [x, y] = CERRO.track(k / 40); npLine3([x - 8, y, z - 34], [x + 8, y, z + 34], 12, 'rgb(90,70,56)'); } for (const dz of [-24, 24]) npLine3([-760, 0, z + dz], [340, -650, z + dz], 7, 'rgb(170,170,180)');
    box3({ x0: -900, x1: -760, y0: -160, y1: 0, z0: z - 60, z1: z + 80 }, { front: [240, 196, 70], top: [180, 70, 60] }); box3({ x0: 340, x1: 470, y0: -650 - 150, y1: -650, z0: z - 60, z1: z + 80 }, { front: [240, 196, 70], top: [180, 70, 60] });
    { const p = PJ(-830, -130, z - 61), s = PS(z); ctx.fillStyle = 'rgb(40,30,30)'; ctx.font = `700 ${14 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ASCENSOR', p[0], p[1]); ctx.fillText('CERRO ALEGRE', p[0], p[1] + 18 * s); } }
  /* la baranda del mirador, en el borde de la meseta */
  put(CERRO.RAIL, () => { npLine3([300, -650 - 90, CERRO.RAIL], [420, -650 - 90, CERRO.RAIL], 6, 'rgb(240,236,226)'); npLine3([1000, -650 - 90, CERRO.RAIL], [2400, -650 - 90, CERRO.RAIL], 6, 'rgb(240,236,226)'); for (let x = 320; x < 2400; x += 40) if (x < 420 || x > 1000) npLine3([x, -650, CERRO.RAIL], [x, -650 - 90, CERRO.RAIL], 4, 'rgb(230,226,216)'); });
  /* las escaleras de colores que bajan por delante */
  put(800, () => { for (let k = 0; k < 22; k++) { const u = k / 22, [x0, y] = CERRO.track(u), x = x0 + 230, c = NP_CASAS[k % NP_CASAS.length]; box3({ x0: x - 40, x1: x + 30, y0: y - 6, y1: y + 24, z0: 790, z1: 820 }, { front: c.map(v => v * .9), top: c }); } });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  if (luz === 'tarde') tint('255,170,130', .18);
  lightsComp(0); lightsComp(1);
}
/* EL MIRADOR: la bahía al fondo (al atardecer), baldosas, baranda y farol */
function drawMirador(t, o = {}) {
  lightsBegin(); T0(); const luz = o.luz || 'tarde', T = NPX.bahia[luz];
  { const sw = W * 1.4, sh = sw * T.h / T.w; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(T.c, W / 2 - sw / 2 - CAM.x * .06 * U, H * .5 - sh * T.hz - (CAM.y + 150) * .04 * U, sw, sh); ctx.restore(); T0(); }
  hplane(NPX.baldosa, -1200, 1200, 200, 720, 0);
  box3({ x0: -1200, x1: 1200, y0: -24, y1: 0, z0: 700, z1: 740 }, { front: [236, 230, 216], top: [246, 240, 230] });
  put(700, () => { npLine3([-1200, -100, 702], [1200, -100, 702], 7, 'rgb(244,240,232)'); for (let x = -1180; x < 1200; x += 34) npLine3([x, -24, 702], [x, -100, 702], 5, 'rgb(236,232,222)'); });
  put(650, () => { const x = 380, z = 650; npLine3([x, 0, z], [x, -280, z], 8, 'rgb(40,50,50)'); const c = PJ(x, -300, z), s = PS(z); ctx.fillStyle = 'rgb(40,50,50)'; ctx.fillRect(c[0] - 14 * s, c[1] - 30 * s, 28 * s, 34 * s); ctx.fillStyle = (o.farol ?? 0) > .5 ? 'rgb(255,226,150)' : 'rgb(200,200,180)'; ctx.fillRect(c[0] - 10 * s, c[1] - 26 * s, 20 * s, 24 * s); if ((o.farol ?? 0) > .5) LGT(c[0], c[1] - 14 * s, 260 * s, '255,214,140', .6); });
  if (o.items) o.items(put, t);
  flush();
  if (o.fx) o.fx(t);
  if (luz === 'tarde') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(W * .4, H * .45, 0, W * .4, H * .45, W * .7); g.addColorStop(0, 'rgba(255,200,130,.25)'); g.addColorStop(1, 'rgba(255,120,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  lightsComp(0); lightsComp(1);
}

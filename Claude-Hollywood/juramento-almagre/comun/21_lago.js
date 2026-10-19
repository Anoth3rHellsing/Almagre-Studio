/* =====================================================================
   EL JURAMENTO ROTO · EL LAGO PABILERO Y LA ACADEMIA CIRIAL (vista desde la orilla)
   La academia es un castillo sobre un islote: sus torres son velas gigantes de piedra-cera, cada una con su llama eterna,
   y en el gran salón brilla el Gran Fanal tras el rosetón.
   Planta (cm; la cámara mira hacia +z; la orilla está en y 0):
     · la orilla de acá: z 200…1100, guijarros y juncos; la roca de Ofelia en (−760, z 820), plana arriba (y 92);
       el embarcadero en x 300…520 desde z 700 hasta z 1500 (tablero en y −30);
     · el lago: agua en y 20, de z 1100 a 9000; las barcas cruzan de (600, z 1400) hacia el islote;
     · el islote y la academia: centro (0, z 8200), unos 3600 de ancho; las llamas de las torres en LG.FLAMES; montañas al fondo (z 20000).
   drawLago(t, o): o.hour (oriLight), o.mist (0…1 niebla sobre el agua), o.moon (false | {…}), o.windows (0…1 ventanas encendidas; por defecto según la noche),
     o.fanal (0…1 el rosetón del Gran Fanal), o.flames (0…1 llamas de las torres), o.wind, o.items(put, t), o.fx0(t), o.fx(t).
   lagoBoat(t, x, z, o): una barca con su farol (para o.items); devuelve los asientos [[x, y↑, z], …].
   ===================================================================== */
const LG = { WL: 20, NEAR: 1100, FAR: 9000, ROCK: { x: -760, z: 820, top: 92 }, PIER: { x0: 300, x1: 520, z0: 700, z1: 1500, y: -30 }, ISLE: { x: 0, z: 8200 }, FLAMES: [], WINS: [] };
const LGX = {};
/* ---------- pintores (una vez) ---------- */
/* la academia: roca, murallas, el gran salón con su rosetón y las torres-vela con goterones; guarda dónde van las llamas y las ventanas */
function lagoCastle() {
  const S = spr([-2200, -3400, 2200, 60], .26), g = S.g, r = mulberry32(7201), flames = [], wins = [];
  /* la roca del islote */
  wcWash(g, [[-2200, 60], [-1900, -260], [-1500, -420], [-900, -560], [-200, -620], [500, -580], [1200, -520], [1700, -380], [2100, -160], [2200, 60]], [70, 76, 96], .95, { reserve: false, seed: 1, amt: 10, edge: true });
  for (let i = 0; i < 40; i++) { const x = (r() - .5) * 3800, y = -60 - r() * 480 * (1 - Math.abs(x) / 2200); g.strokeStyle = `rgba(30,32,44,${.2 + r() * .3})`; g.lineWidth = 3 + r() * 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 120, y + 60 + r() * 120); g.stroke(); }
  /* la muralla baja con almenas */
  const wallY = -560; g.fillStyle = 'rgb(176,168,158)'; g.fillRect(-1700, wallY - 260, 3400, 270);
  for (let x = -1700; x < 1700; x += 80) { g.fillStyle = 'rgb(176,168,158)'; g.fillRect(x, wallY - 300, 46, 40); }
  for (let y = wallY - 250; y < wallY; y += 36) for (let x = -1700 + ((y / 36) % 2) * 40; x < 1700; x += 80) { g.fillStyle = `rgba(90,84,80,${.12 + r() * .1})`; g.fillRect(x, y, 78, 2); }
  /* el gran salón: nave alta con tejado a dos aguas, ventanales ojivales y el rosetón */
  g.fillStyle = 'rgb(206,198,184)'; g.fillRect(-700, -1500, 1400, 950); g.fillStyle = 'rgb(84,70,86)'; g.beginPath(); g.moveTo(-760, -1500); g.lineTo(0, -2100); g.lineTo(760, -1500); g.closePath(); g.fill();
  for (let k = 0; k < 6; k++) { g.strokeStyle = 'rgba(40,30,50,.4)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-760 + k * 127, -1500 - k * 100); g.lineTo(760 - k * 127, -1500 - k * 100); g.stroke(); }
  for (const x of [-560, -380, 380, 560]) { g.fillStyle = 'rgb(54,48,70)'; g.beginPath(); g.moveTo(x - 50, -720); g.lineTo(x - 50, -1150); g.quadraticCurveTo(x, -1260, x + 50, -1150); g.lineTo(x + 50, -720); g.fill(); wins.push([x, -950, 70, 300, 'arch']); }
  g.fillStyle = 'rgb(54,48,70)'; g.beginPath(); g.arc(0, -1250, 200, 0, TAU); g.fill(); S.rose = [0, -1250, 200];
  /* las torres-vela: cilindros de cera-piedra con goterones arriba y una llama en la mecha (se pinta en vivo) */
  const TW = [[-1500, -560, 170, 1500], [-1050, -560, 220, 2200], [-820, -1100, 130, 1300], [900, -560, 240, 2500], [1350, -560, 160, 1700], [1700, -500, 120, 1100], [300, -1500, 110, 1100], [-300, -1500, 100, 900]];
  for (const [x, yb, w, hh] of TW) { const yt = yb - hh, gr = g.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, 'rgb(250,244,228)'); gr.addColorStop(.6, 'rgb(226,216,196)'); gr.addColorStop(1, 'rgb(170,160,146)'); g.fillStyle = gr; g.fillRect(x - w, yt, w * 2, hh);
    g.fillStyle = 'rgb(240,232,214)'; g.beginPath(); g.ellipse(x, yt, w, w * .22, 0, 0, TAU); g.fill();
    for (let k = 0; k < 5; k++) { const dx = x - w * .8 + r() * w * 1.6, L = 40 + r() * 180; g.fillStyle = 'rgb(248,242,226)'; g.beginPath(); g.ellipse(dx, yt + L / 2, 14, L / 2, 0, 0, TAU); g.fill(); }
    g.strokeStyle = 'rgb(50,40,36)'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, yt); g.lineTo(x + 6, yt - 40); g.stroke(); flames.push([x + 6, yt - 40, w]);
    for (let k = 0; k < Math.floor(hh / 320); k++) { const wy = yt + 220 + k * 300, wx = x + (k % 2 ? -w * .3 : w * .2); g.fillStyle = 'rgb(54,48,70)'; g.beginPath(); g.moveTo(wx - 22, wy + 40); g.lineTo(wx - 22, wy - 20); g.quadraticCurveTo(wx, wy - 50, wx + 22, wy - 20); g.lineTo(wx + 22, wy + 40); g.fill(); wins.push([wx, wy, 44, 90, 'tower']); }
    g.fillStyle = 'rgba(60,50,46,.18)'; g.fillRect(x + w * .5, yt, w * .5, hh); }
  /* los estandartes de las cuatro casas colgados de la muralla (Brasa, Cobalto, Verdín, Ámbar) */
  [[-1300, [196, 40, 46], [240, 190, 60]], [-450, [52, 82, 184], [196, 134, 70]], [450, [40, 134, 72], [206, 212, 222]], [1300, [240, 196, 50], [44, 40, 44]]].forEach(([x, c1, c2]) => { g.fillStyle = cssc(c1); g.beginPath(); g.moveTo(x - 60, wallY - 250); g.lineTo(x + 60, wallY - 250); g.lineTo(x + 60, wallY - 40); g.lineTo(x, wallY - 80); g.lineTo(x - 60, wallY - 40); g.fill();
    g.fillStyle = cssc(c2); g.fillRect(x - 60, wallY - 250, 120, 14); g.beginPath(); g.moveTo(x, wallY - 200); g.quadraticCurveTo(x + 26, wallY - 160, x, wallY - 110); g.quadraticCurveTo(x - 26, wallY - 160, x, wallY - 200); g.fill(); });
  /* puentes y escaleras talladas en la roca */
  g.strokeStyle = 'rgb(150,140,130)'; g.lineWidth = 26; g.beginPath(); g.moveTo(-1050, -1400); g.lineTo(-700, -1350); g.moveTo(700, -1300); g.lineTo(900, -1500); g.stroke();
  g.fillStyle = 'rgb(140,132,124)'; for (let k = 0; k < 14; k++) g.fillRect(1500 + k * 30, -40 - k * 36, 120, 14);
  for (let i = 0; i < 26; i++) { const x = -1600 + r() * 3200; wins.push([x, wallY - 120 - r() * 80, 26, 40, 'wall']); }
  wcTex(g, S.c.width, S.c.height, .3, .22); S.flames = flames; S.wins = wins; return S;
}
/* las montañas del fondo (dos capas) */
function lagoMountains() {
  const S = spr([-34000, -5200, 34000, 40], .025), g = S.g, r = mulberry32(7211);
  for (const [base, c, amp, f] of [[-2600, [120, 130, 170], 2400, .00031], [-1400, [80, 92, 126], 1500, .00052]]) { g.fillStyle = cssc(c); g.beginPath(); g.moveTo(-34000, 40);
    for (let x = -34000; x <= 34000; x += 150) g.lineTo(x, base - amp * Math.abs(Math.sin(x * f + base)) * (.55 + .45 * Math.sin(x * f * 2.7)) - r() * 60); g.lineTo(34000, 40); g.closePath(); g.fill();
    for (let x = -34000; x <= 34000; x += 300) { const y = base - amp * Math.abs(Math.sin(x * f + base)) * (.55 + .45 * Math.sin(x * f * 2.7)); if (y < base - amp * .7) { g.fillStyle = 'rgba(240,244,255,.7)'; g.beginPath(); g.moveTo(x - 120, y + 140); g.lineTo(x, y); g.lineTo(x + 120, y + 140); g.fill(); } } }
  for (let i = 0; i < 300; i++) { const x = -34000 + r() * 68000, y = -200 - r() * 600, h = 200 + r() * 260; g.fillStyle = cssc(pick3(r, [[50, 70, 70], [40, 60, 64]])); g.beginPath(); g.moveTo(x - h * .3, y + h); g.lineTo(x, y); g.lineTo(x + h * .3, y + h); g.fill(); }
  wcTex(g, S.c.width, S.c.height, .3, .2); return S;
}
/* la roca grande de la orilla (la de Ofelia) y los guijarros */
function lagoRock() { const S = spr([-200, -110, 200, 6], 1.2), g = S.g; wcWash(g, [[-190, 6], [-180, -60], [-130, -96], [-20, -104], [110, -98], [170, -70], [196, 6]], [96, 100, 112], .95, { reserve: false, seed: 9, amt: 3, edge: true });
  wcWash(g, [[-150, -70], [-120, -96], [-20, -104], [110, -98], [140, -80], [0, -84]], [150, 156, 170], .7, { reserve: false, seed: 10, amt: 2, edge: false }); g.fillStyle = 'rgba(90,120,70,.6)'; for (let i = 0; i < 30; i++) g.fillRect(-180 + i * 12, -20 + Math.sin(i) * 12, 8, 6);
  wcTex(g, S.c.width, S.c.height, .3, .25); return S; }
function lagoPaint() {
  LGX.castle = lagoCastle(); LGX.mount = lagoMountains(); LGX.rock = lagoRock(); LGX.shore = matGravel(900, 900, { seed: 7221, c: [110, 104, 96], edges: false, leaves: 1e6, dens: 5 });
  LGX.reeds = [7231, 7232].map(oriReeds); LGX.pier = matWood(220, 800, { seed: 7233, c: [130, 100, 74], plank: 22 }); texShade(LGX.pier, [70, 60, 60], .2);
  { const S = spr([-300, -120, 300, 120], .5); const gr = S.g.createRadialGradient(0, 0, 0, 0, 0, 280); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); S.g.fillStyle = gr; S.g.save(); S.g.scale(1, .4); S.g.fillRect(-300, -300, 600, 600); S.g.restore(); LGX.fog = S; }
  LGX.clouds = [1, 2, 3].map(i => oriCloud(i + 20));
}
/* ---------- piezas vivas ---------- */
/* una llama de torre (mundo; px de la llama en el sprite del castillo): tamaño w */
function lagoFlame(t, x, y, z, w, k, i) {
  const p = PJ(x, y, z), s = PS(z), h = (90 + w * .5) * s * k, fw = (26 + w * .12) * s * k, ph = t * 3 + i;
  const draw = () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [c, sc] of [['255,140,50', 1], ['255,210,110', .66], ['255,250,220', .32]]) { ctx.fillStyle = `rgba(${c},.9)`; ctx.beginPath(); const wv = Math.sin(ph) * fw * .25;
      ctx.moveTo(p[0] - fw * sc, p[1]); ctx.quadraticCurveTo(p[0] - fw * sc, p[1] - h * sc * .5, p[0] + wv, p[1] - h * sc); ctx.quadraticCurveTo(p[0] + fw * sc, p[1] - h * sc * .5, p[0] + fw * sc, p[1]); ctx.quadraticCurveTo(p[0], p[1] + fw * sc * .5, p[0] - fw * sc, p[1]); ctx.fill(); } ctx.restore(); };
  EMIT.push(draw); LGT(p[0], p[1] - h * .4, h * 4, '255,170,80', .45 * k); LGF(p[0], p[1] - h * .4, h * 1.2, '255,220,150', .35 * k);
}
/* una barca de remos con su farol de proa: devuelve los asientos */
function lagoBoat(t, x, z, o = {}) {
  const s = PS(z), bob = Math.sin(t * 1.8 + x * .01) * 3, y = LG.WL - 6 + bob, p0 = PJ(x - 130, y - 30, z), p1 = PJ(x + 130, y - 30, z), b = PJ(x, y + 6, z), k = o.lamp ?? 1;
  ctx.fillStyle = 'rgb(110,70,50)'; ctx.beginPath(); ctx.moveTo(p0[0] - 20 * s, p0[1]); ctx.lineTo(p1[0] + 30 * s, p1[1] - 10 * s); ctx.quadraticCurveTo(p1[0], b[1], b[0], b[1]); ctx.quadraticCurveTo(p0[0], b[1], p0[0] - 20 * s, p0[1]); ctx.fill();
  ctx.fillStyle = 'rgb(150,100,66)'; ctx.fillRect(p0[0] - 18 * s, p0[1] - 4 * s, p1[0] - p0[0] + 46 * s, 6 * s);
  const lp = PJ(x + 140, y - 120, z); ctx.strokeStyle = 'rgb(50,40,36)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(p1[0] + 10 * s, p1[1]); ctx.lineTo(lp[0], lp[1]); ctx.stroke();
  const lamp = () => { ctx.fillStyle = `rgba(255,214,140,${.4 + .6 * k})`; ctx.fillRect(lp[0] - 6 * s, lp[1], 12 * s, 16 * s); }; lamp(); if (k > .05) { EMIT.push(lamp); LGT(lp[0], lp[1], 110 * s, '255,190,110', .4 * k); }
  const wr = PJ(x, LG.WL, z); ctx.strokeStyle = 'rgba(240,248,255,.4)'; ctx.lineWidth = Math.max(1, 1.5 * s); ctx.beginPath(); ctx.ellipse(wr[0], wr[1], 170 * s, 10 * s, 0, 0, TAU); ctx.stroke();
  if (o.wake) for (let k2 = 1; k2 < 5; k2++) { const q = PJ(x - 160 - k2 * 70, LG.WL, z + k2 * 4); ctx.strokeStyle = `rgba(240,248,255,${.35 - k2 * .07})`; ctx.beginPath(); ctx.moveTo(q[0], q[1] - k2 * 3 * s); ctx.lineTo(q[0] - 60 * s, q[1] - k2 * 8 * s); ctx.moveTo(q[0], q[1] + k2 * 3 * s); ctx.lineTo(q[0] - 60 * s, q[1] + k2 * 8 * s); ctx.stroke(); }
  return [[x - 70, -y + 30, z - 4], [x, -y + 30, z - 4], [x + 70, -y + 30, z - 4]];
}
/* ---------- el lago entero ---------- */
function drawLago(t, o = {}) {
  lightsBegin(); T0(); EMIT = [];
  const put = putz;
  const h = o.hour ?? 19.5, L = oriLight(h), night = L.night, wl = LG.WL, fk = o.flames ?? 1, wk = o.windows ?? clamp(night * 1.4);
  GLOWK = clamp(night * 1.15 + .1);
  const hz = cielo(L.top, L.bot); estrellas(t, clamp((night - .4) * 1.6), toPx([0, PJ(0, 0, 1e6)[1]])[1]);
  if (o.moon !== false && (o.moon || night > .5)) lunaCielo(t, { x: 3400, y: -14000, r: 30, ...(o.moon || {}), sky: cssc(L.top) });
  if (night < .7) for (let i = 0; i < 5; i++) { const z = 30000 + i * 6000, x = ((hsh(i, 1) * 60000 + t * 40) % 60000) - 30000 + CAM.x * .6; ctx.globalAlpha = .7 * (1 - night); bill(LGX.clouds[i % 3], x, -14000 - i * 1500, z, { k: 12 }); ctx.globalAlpha = 1; }
  bill(LGX.mount, CAM.x * .3, 0, 20000, { k: 1.2 });
  /* el agua: degradado del cielo, reflejos del castillo y de sus llamas */
  { const X0 = CAM.x - 20000, X1 = CAM.x + 20000, P = poly3([[X0, wl, 20000], [X1, wl, 20000], [X1, wl, LG.NEAR - 20], [X0, wl, LG.NEAR - 20]]);
    if (P) { ctx.save(); ctx.clip(P); const a = PJ(0, wl, 20000)[1], b = PJ(0, wl, LG.NEAR)[1], gr = ctx.createLinearGradient(0, a, 0, b); gr.addColorStop(0, cssc(mixc(L.bot, [60, 70, 110], .3))); gr.addColorStop(1, cssc(mixc(L.top, [20, 30, 50], .45))); ctx.fillStyle = gr; ctx.fillRect(-SW, a - 10, SW * 2, b - a + 60);
      ctx.globalAlpha = .45; billMirror(LGX.castle, LG.ISLE.x, LG.ISLE.z, .45, { y: wl }); ctx.globalAlpha = 1;
      const sp = PS(LG.ISLE.z); for (const [fx, fy, w] of LGX.castle.flames) { const q = PJ(LG.ISLE.x + fx, wl, LG.ISLE.z), L2 = (-fy) * sp; ctx.globalCompositeOperation = 'lighter';
        for (let k = 0; k < 7; k++) { const yy = q[1] + L2 * (.3 + k * .1), wv = Math.sin(t * 2 + k + fx) * 6 * sp; ctx.fillStyle = `rgba(255,190,100,${.32 * fk * (1 - k / 8)})`; ctx.fillRect(q[0] - 18 * sp + wv, yy, 36 * sp, 10 * sp); } ctx.globalCompositeOperation = 'source-over'; }
      ctx.strokeStyle = 'rgba(240,244,255,.28)'; for (let i = 0; i < 90; i++) { const z = LG.NEAR + 40 + Math.pow(hsh(i, 1), 1.6) * 9000, x = CAM.x + (hsh(i, 2) - .5) * 2 * (SW / 2) / PS(z) * 1.2 + Math.sin(t * .5 + i) * 30, p = PJ(x, wl, z), q = PJ(x + 40 + hsh(i, 3) * 80, wl, z); ctx.lineWidth = Math.max(.6, 1.6 * PS(z)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      ctx.restore(); } }
  /* la academia en su islote: las ventanas encendidas y las llamas de las torres */
  put(LG.ISLE.z, () => { bill(LGX.castle, LG.ISLE.x, 0, LG.ISLE.z); const sp = PS(LG.ISLE.z), C = LGX.castle;
    if (wk > .02) { const list = C.wins.map(([wx, wy, ww, wh, kind], i) => [PJ(LG.ISLE.x + wx, wy, LG.ISLE.z), ww, wh, kind, i]); EMIT.push(() => { for (const [p, ww, wh, kind, i] of list) { if (kind !== 'arch' && hsh(i, 9) > .75) continue; ctx.fillStyle = `rgba(255,${kind === 'arch' ? 196 : 210},${kind === 'arch' ? 120 : 140},${wk * (.75 + .25 * Math.sin(t * 1.3 + i))})`;
        if (kind === 'arch') { ctx.beginPath(); ctx.moveTo(p[0] - ww / 2 * sp, p[1] + wh * .75 * sp); ctx.lineTo(p[0] - ww / 2 * sp, p[1] - wh * .65 * sp); ctx.quadraticCurveTo(p[0], p[1] - wh * sp, p[0] + ww / 2 * sp, p[1] - wh * .65 * sp); ctx.lineTo(p[0] + ww / 2 * sp, p[1] + wh * .75 * sp); ctx.fill(); }
        else ctx.fillRect(p[0] - ww * .35 * sp, p[1] - wh * .3 * sp, ww * .7 * sp, wh * .6 * sp); } }); }
    const fan = o.fanal ?? wk; if (fan > .02) { const [rx, ry, rr] = C.rose, p = PJ(LG.ISLE.x + rx, ry, LG.ISLE.z); EMIT.push(() => { ctx.fillStyle = `rgba(255,224,160,${fan})`; ctx.beginPath(); ctx.arc(p[0], p[1], rr * sp, 0, TAU); ctx.fill(); ctx.strokeStyle = `rgba(120,80,60,${fan})`; ctx.lineWidth = Math.max(1, 8 * sp);
        for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(a) * rr * sp, p[1] + Math.sin(a) * rr * sp); ctx.stroke(); } ctx.beginPath(); ctx.arc(p[0], p[1], rr * .45 * sp, 0, TAU); ctx.stroke(); }); LGT(p[0], p[1], rr * 3 * sp, '255,210,140', .5 * fan); }
    if (fk > .02) C.flames.forEach(([fx, fy, w], i) => lagoFlame(t, LG.ISLE.x + fx, fy, LG.ISLE.z, w, fk, i)); });
  /* la orilla de acá: guijarros, juncos, la roca y el embarcadero */
  for (let k = Math.floor((CAM.x - 6000) / 900); k * 900 < CAM.x + 6000; k++) hplane(LGX.shore, k * 900, k * 900 + 900, 100, LG.NEAR, 0);
  put(LG.NEAR - 1, () => { const X0 = CAM.x - 6000, X1 = CAM.x + 6000, pts = []; for (let x = X0; x <= X1; x += 150) pts.push([x, wl - 2, LG.NEAR + Math.sin(x * .01 + t * 1.2) * 14]); ctx.strokeStyle = 'rgba(240,246,255,.6)'; ctx.lineWidth = 1.6; ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(...q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); });
  for (let i = 0; i < 16; i++) { const x = -3600 + i * 470 + hsh(i, 11) * 200, z = LG.NEAR - 40 - hsh(i, 12) * 80; if (x > 200 && x < 620) continue; put(z, () => oriSway(LGX.reeds[i % 2], x, z, o.wind ?? .3, t * 1.3 + i)); }
  put(LG.ROCK.z, () => bill(LGX.rock, LG.ROCK.x, 0, LG.ROCK.z));
  put(LG.PIER.z0, () => { const P = LG.PIER; hplane(LGX.pier, P.x0, P.x1, P.z0, P.z1, P.y); for (const x of [P.x0 + 10, P.x1 - 10]) for (let z = P.z0 + 40; z < P.z1; z += 200) { if (z - CAM.z < 30) continue; const a = PJ(x, P.y, z), b = PJ(x, wl + 40, z); ctx.strokeStyle = 'rgb(80,60,48)'; ctx.lineWidth = Math.max(1, 12 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    if (P.z0 + 40 - CAM.z < 30) return; const lp = PJ(P.x1 - 10, -190, P.z0 + 40), s = PS(P.z0); ctx.strokeStyle = 'rgb(50,40,36)'; ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath(); ctx.moveTo(lp[0], lp[1]); ctx.lineTo(lp[0], PJ(0, P.y, P.z0 + 40)[1]); ctx.stroke();
    const lamp = () => { ctx.fillStyle = `rgba(255,214,140,${.5 + .5 * GLOWK})`; ctx.fillRect(lp[0] - 8 * s, lp[1] - 22 * s, 16 * s, 22 * s); }; lamp(); if (GLOWK > .2) { EMIT.push(lamp); LGT(lp[0], lp[1], 300 * s, '255,190,110', .55 * GLOWK); } });
  if (o.items) o.items(put, t);
  flush();
  if ((o.mist ?? 0) > .01) for (let i = 0; i < 12; i++) { const z = lerp(9000, LG.NEAR + 300, i / 11), x = ((hsh(i, 61) * 9000 + t * 40) % 9000) - 4500 + CAM.x; bill(LGX.fog, x, wl - 20, z, { a: o.mist * .32, k: 3 + hsh(i, 62) * 2 }); } ctx.globalAlpha = 1;
  if (o.fx0) o.fx0(t);
  if (L.tint[0] + L.tint[1] + L.tint[2] < 762) velo(L.tint);
  emitFlush();
  lightsComp(0);
  if (o.fx) o.fx(t);
  lightsComp(1);
}

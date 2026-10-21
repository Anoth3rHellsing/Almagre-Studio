/* =====================================================================
   LICENCIA PARA GRAZNAR · LA GUARIDA DE SINERGIA (dentro de la torre de la Isla Gris)
   Oficina diáfana gris a escala de sus habitantes (cajas de 63 cm): todo es bajito.
   Planta (cm): pared del fondo z = 1000 con ventanal al mar (x −760…760, y −320…−70) · paredes x ±800 · techo y −340
     · cubículos a la izquierda (x −700…−180, mamparas a z 560 y 760, de 75 cm) con becarios tecleando
     · el Rayo Sinergia en x 0…260 (z 880): base cilíndrica, bobinas y la antena parabólica que apunta al ventanal
     · la consola en x 330…520 (z 640…700, sobre y −55): la palanca «INVERTIR SINERGIA» y el botón «NO PULSAR»
     · la baldosa «NO PISAR» y la gelatina que cae del techo en x −300 (z 620) · la silla giratoria del Doctor en x 150 (z 560)
   ===================================================================== */
const GU = { ZB: 1000, X0: -800, X1: 800, Y0: -340, ZF: 150, RAY: { x: 130, z: 880 }, CON: { x0: 330, x1: 520, z0: 640, z1: 700, top: -55 }, JEL: { x: -60, z: 520, w: 150, h: 130, d: 110 }, CHAIR: { x: 220, z: 640 }, TRO: [[560, 860, 'ivan'], [640, 870, 'anselmo'], [720, 860, 'mateo']] };
const GUX = {};
function paintGuView() {   /* lo que se ve por el ventanal: el mar al atardecer, el sol y las nubes alargadas */
  const T = tex(1520, 260, 1), g = T.g, gr = g.createLinearGradient(0, 0, 0, 260); gr.addColorStop(0, 'rgb(250,160,110)'); gr.addColorStop(.55, 'rgb(255,206,140)'); gr.addColorStop(.62, 'rgb(240,140,110)'); gr.addColorStop(.63, 'rgb(70,90,130)'); gr.addColorStop(1, 'rgb(30,46,80)'); g.fillStyle = gr; g.fillRect(0, 0, 1520, 260);
  g.fillStyle = 'rgba(255,240,200,.9)'; g.beginPath(); g.arc(1100, 150, 46, PI, 0); g.fill();
  for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,230,210,${.25 + hsh(i, 1) * .3})`; g.fillRect(hsh(i, 2) * 1400, 20 + hsh(i, 3) * 100, 120 + hsh(i, 4) * 260, 6 + hsh(i, 5) * 8); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,200,150,${.2 + hsh(i, 6) * .3})`; g.fillRect(1100 - 60 + hsh(i, 7) * 120 - (i % 3) * 20, 166 + i * 2.2, 30 + hsh(i, 8) * 70, 1.5); }
  return T;
}
function paintPoster(lines, c, seed) {
  const T = tex(120, 160, 3), g = T.g; g.fillStyle = cssc(c); g.fillRect(0, 0, 120, 160); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(8, 8, 104, 90);
  /* una foto de stock: dos cajas dándose la mano bajo un cielo gris */
  g.fillStyle = 'rgb(150,152,156)'; g.fillRect(14, 14, 92, 78); g.fillStyle = 'rgb(196,150,100)'; g.fillRect(28, 46, 22, 30); g.fillRect(70, 46, 22, 30); g.fillStyle = 'rgb(120,90,60)'; g.fillRect(48, 58, 24, 5);
  g.fillStyle = 'rgb(240,238,232)'; g.textAlign = 'center'; lines.forEach((s, i) => { g.font = `700 ${i ? 9 : 15}px "Bebas Neue", sans-serif`; g.fillText(s, 60, 116 + i * 16); });
  return T;
}
function guaridaPaint() {
  GUX.view = paintGuView();
  GUX.floor = matConcrete(1600, 850, { seed: 501, c: [118, 120, 126], slab: 50 }); GUX.ceil = matSteel(1600, 850, { seed: 502, c: [176, 176, 172] });
  GUX.wall = matPlaster(1600, 340, { seed: 503, c: [196, 188, 170], cracks: 0 }); GUX.wallS = matPlaster(850, 340, { seed: 504, c: [180, 174, 158], cracks: 0 });
  GUX.part = matPlaster(520, 75, { seed: 505, c: [126, 130, 140], cracks: 0 });
  GUX.posters = [paintPoster(['LA DIVERSIÓN', 'NO ESCALA'], [70, 74, 84], 1), paintPoster(['SONREÍR', 'NO SUMA KPI'], [96, 90, 80], 2), paintPoster(['SINERGIA', 'TODO GRIS, TODO BIEN'], [60, 66, 72], 3)];
  GUX.logo = (() => { const S = spr([-200, -36, 200, 36], 3), g = S.g; g.fillStyle = 'rgb(214,200,170)'; g.font = '700 58px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SINERGIA S.A.', 0, 2); return S; })();
}
/* la gelatina de lima gigante: cubo translúcido que tiembla (wob) con burbujas; drop = cuánto ha caído (0 arriba, 1 en el suelo) */
function jellyBox(t, o = {}) {
  const J = GU.JEL, drop = o.drop ?? 1, y0 = lerp(GU.Y0 - J.h - 20, 0, eio(drop)) , sq = o.squash ?? 0, wob = (o.wob ?? .3) * Math.sin(t * 9), w = J.w * (1 + sq * .25), h = J.h * (1 - sq * .25);
  const x0 = J.x - w / 2, x1 = J.x + w / 2, z0 = J.z - J.d / 2, z1 = J.z + J.d / 2, yt = y0 - h, sk = wob * 10;
  const face = (pts, a) => { const P = poly3(pts); if (P) { ctx.fillStyle = `rgba(120,220,90,${a})`; ctx.fill(P); ctx.strokeStyle = 'rgba(200,255,170,.6)'; ctx.lineWidth = 1.2; ctx.stroke(P); } };
  face([[x0 + sk, yt, z0], [x1 + sk, yt, z0], [x1 + sk, yt, z1], [x0 + sk, yt, z1]], .55);
  face([[x0 + sk, yt, z0], [x1 + sk, yt, z0], [x1, y0, z0], [x0, y0, z0]], o.front ?? .5);
  if (CAM.x > x1) face([[x1 + sk, yt, z0], [x1 + sk, yt, z1], [x1, y0, z1], [x1, y0, z0]], .6); else face([[x0 + sk, yt, z1], [x0 + sk, yt, z0], [x0, y0, z0], [x0, y0, z1]], .6);
  /* brillo y burbujas atrapadas */
  const a = PJ(x0 + 14 + sk, yt + 10, z0), b = PJ(x0 + 30 + sk * .6, y0 - 20, z0); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4 * PS(z0); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  for (let i = 0; i < 16; i++) { const p = PJ(x0 + 10 + hsh(i, 1) * (w - 20) + sk * hsh(i, 2), y0 - 8 - hsh(i, 3) * (h - 16), z0 + 2); ctx.fillStyle = 'rgba(230,255,220,.5)'; ctx.beginPath(); ctx.arc(p[0], p[1], (1 + hsh(i, 4) * 2.4) * PS(z0), 0, TAU); ctx.fill(); }
  const c = PJ(J.x, y0 - h / 2, J.z); LGT(c[0], c[1], 200 * PS(J.z), '140,255,100', .35);
}
/* trozos de gelatina que salen volando cuando revienta (u = tiempo desde el estallido) */
function jellyChunks(t, a) {
  if (a < 0 || a > 2.5) return; const J = GU.JEL;
  for (let i = 0; i < 26; i++) { const ang = hsh(i, 1) * TAU, v = 120 + hsh(i, 2) * 260, x = J.x + Math.cos(ang) * v * a, y = -70 - Math.abs(Math.sin(ang)) * v * a * .8 + 260 * a * a, z = J.z + (hsh(i, 3) - .5) * 200 * a; if (y > 0) continue;
    const p = PJ(x, y, z), r = (8 + hsh(i, 4) * 14) * PS(z); ctx.fillStyle = `rgba(120,220,90,${.75 * (1 - a / 2.5)})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .8, a * 3 + i, 0, TAU); ctx.fill(); }
}
/* el charco de gelatina que queda en el suelo */
function jellyPuddle(k) { if (k <= 0) return; const J = GU.JEL, P = poly3(Array.from({ length: 16 }, (_, i) => { const a = i / 16 * TAU, r = (J.w * .9 + 30 * Math.sin(i * 2.7)) * k; return [J.x + Math.cos(a) * r, -.5, J.z + Math.sin(a) * r * .6]; })); if (P) { ctx.fillStyle = 'rgba(120,220,90,.45)'; ctx.fill(P); } }
/* el Rayo Sinergia: base, bobinas, antena parabólica que apunta al ventanal, display con la cuenta atrás */
function rayMachine(t, o = {}) {
  const R = GU.RAY, x = R.x, z = R.z, s = PS(z);
  box3({ x0: x - 70, x1: x + 70, y0: -150, y1: 0, z0: z - 50, z1: z + 50 }, { front: [196, 186, 160], top: [214, 204, 180], left: [160, 150, 128], right: [160, 150, 128] });
  for (let k = 0; k < 4; k++) { const p = PJ(x, -160 - k * 18, z); ctx.fillStyle = k % 2 ? 'rgb(170,110,60)' : 'rgb(200,140,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 46 * s, 10 * s, 0, 0, TAU); ctx.fill(); }
  const ch = o.charge ?? 0, glow = .3 + .7 * ch * (.6 + .4 * Math.sin(t * 20));
  const top = PJ(x, -250, z); ctx.save(); ctx.translate(top[0], top[1]); ctx.rotate(-.5 + (o.aim ?? 0)); ctx.fillStyle = 'rgb(214,210,200)'; ctx.beginPath(); ctx.ellipse(0, 0, 90 * s, 34 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(170,166,156)'; ctx.beginPath(); ctx.ellipse(6 * s, 0, 70 * s, 24 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(120,116,110)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -60 * s); ctx.stroke(); ctx.fillStyle = o.rainbow ? `hsl(${t * 300 % 360},100%,65%)` : `rgba(140,220,255,${glow})`; ctx.beginPath(); ctx.arc(0, -62 * s, 8 * s, 0, TAU); ctx.fill(); ctx.restore();
  LGT(top[0], top[1] - 40 * s, 200 * s, o.rainbow ? '255,200,240' : '140,220,255', .4 * glow);
  /* display de la cuenta atrás */
  const d = PJ(x - 50, -120, z - 51), e = PJ(x + 50, -80, z - 51); ctx.fillStyle = 'rgb(16,22,24)'; ctx.fillRect(d[0], d[1], e[0] - d[0], e[1] - d[1]);
  ctx.fillStyle = o.alarm ? (Math.floor(t * 4) % 2 ? 'rgb(255,70,60)' : 'rgb(120,20,20)') : 'rgb(120,240,200)'; ctx.font = `700 ${Math.max(6, 24 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.txt ?? '--:--', (d[0] + e[0]) / 2, (d[1] + e[1]) / 2 + 1);
  ctx.fillStyle = 'rgb(60,60,64)'; ctx.font = `700 ${Math.max(4, 9 * s)}px "Bebas Neue", sans-serif`; const l = PJ(x, -136, z - 51); ctx.fillText('RAYO SINERGIA', l[0], l[1]);
}
/* el disparo: un haz que sale de la antena hacia el ventanal (screen-space desde la antena) */
function rayBeam(t, k, rainbow) {
  if (k <= 0) return; const R = GU.RAY, a = PJ(R.x + 20, -300, R.z), b = PJ(-520, -230, GU.ZB);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const [w, al] of [[34, .18], [16, .4], [6, .9]]) { ctx.strokeStyle = rainbow ? `hsla(${(t * 400 + w * 6) % 360},100%,65%,${al * k})` : `rgba(140,220,255,${al * k})`; ctx.lineWidth = w * PS(R.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); for (let i = 1; i <= 12; i++) { const u = i / 12; ctx.lineTo(lerp(a[0], b[0], u) + Math.sin(t * 40 + i) * 3, lerp(a[1], b[1], u) + Math.cos(t * 37 + i) * 3); } ctx.stroke(); }
  ctx.restore(); LGT(a[0], a[1], 300 * PS(R.z), rainbow ? '255,220,255' : '140,220,255', .6 * k);
}
/* la consola: palanca (lev 0 arriba … 1 abajo) y botón con tapa (cap 0 cerrada … 1 abierta; press = hundido) */
function console3(t, o = {}) {
  const C = GU.CON, s = PS(C.z0);
  box3({ x0: C.x0, x1: C.x1, y0: C.top, y1: 0, z0: C.z0, z1: C.z1 }, { front: [80, 84, 92], top: [110, 114, 122], left: [64, 68, 76] });
  for (let i = 0; i < 8; i++) { const p = PJ(C.x0 + 14 + i * 22, C.top + 18, C.z0 - 1); ctx.fillStyle = ['rgb(255,80,70)', 'rgb(120,240,120)', 'rgb(250,220,80)'][i % 3]; ctx.globalAlpha = .5 + .5 * Math.sin(t * (3 + i) + i); ctx.fillRect(p[0] - 3 * s, p[1] - 2 * s, 6 * s, 4 * s); ctx.globalAlpha = 1; }
  const lv = o.lev ?? 0, base = PJ(C.x0 + 50, C.top, C.z0 + 30), ang = lerp(-.6, .6, lv), L = 46 * s; ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(base[0] + Math.sin(ang) * L, base[1] - Math.cos(ang) * L); ctx.stroke(); ctx.fillStyle = 'rgb(240,200,60)'; ctx.beginPath(); ctx.arc(base[0] + Math.sin(ang) * L, base[1] - Math.cos(ang) * L, 7 * s, 0, TAU); ctx.fill();
  const bt = PJ(C.x1 - 50, C.top, C.z0 + 30), pr = o.press ? 3 : 0; ctx.fillStyle = 'rgb(60,60,64)'; ctx.beginPath(); ctx.ellipse(bt[0], bt[1], 18 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(220,40,40)'; ctx.beginPath(); ctx.ellipse(bt[0], bt[1] - (8 - pr) * s, 14 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(bt[0] - 14 * s, bt[1] - (8 - pr) * s, 28 * s, (8 - pr) * s);
  const cap = o.cap ?? 0; ctx.fillStyle = 'rgba(200,230,240,.4)'; ctx.save(); ctx.translate(bt[0] - 18 * s, bt[1] - 8 * s); ctx.rotate(-cap * 1.6); ctx.fillRect(0, -10 * s, 36 * s, 12 * s); ctx.restore();
  ctx.fillStyle = 'rgb(240,236,220)'; ctx.font = `700 ${Math.max(4, 7 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; const l1 = PJ(C.x0 + 50, C.top + 34, C.z0 - 1), l2 = PJ(C.x1 - 50, C.top + 34, C.z0 - 1); ctx.fillText('INVERTIR', l1[0], l1[1]); ctx.fillStyle = 'rgb(255,120,110)'; ctx.fillText('NO PULSAR', l2[0], l2[1]);
}
/* la silla giratoria del Doctor (rot 0 = de espaldas, 1 = de frente) */
function chairBack(rot) {
  const C = GU.CHAIR, s = PS(C.z), p = PJ(C.x, -30, C.z), w = 70 * s * Math.abs(Math.cos(rot * PI)), h = 120 * s;
  ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(p[0] - 3 * s, p[1], 6 * s, 30 * s); ctx.fillRect(p[0] - 30 * s, p[1] + 28 * s, 60 * s, 4 * s);
  if (rot < .5) { ctx.fillStyle = 'rgb(44,44,50)'; ctx.beginPath(); ctx.roundRect(p[0] - w / 2, p[1] - h, w, h, 10 * s); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(p[0] - w / 2 + 6 * s, p[1] - h + 8 * s, w * .2, h - 16 * s); }
}
function chairSeat(rot) { const C = GU.CHAIR, s = PS(C.z), p = PJ(C.x, -30, C.z + 10), w = 70 * s * Math.abs(Math.cos(rot * PI)); if (rot >= .5) { ctx.fillStyle = 'rgb(44,44,50)'; ctx.beginPath(); ctx.roundRect(p[0] - w / 2, p[1] - 120 * s, w, 110 * s, 10 * s); ctx.fill(); } ctx.fillStyle = 'rgb(36,36,42)'; ctx.fillRect(p[0] - 40 * s, p[1] - 8 * s, 80 * s, 10 * s); }
/* Grapita, la grapadora del Doctor (abre y cierra la boca) */
function grapita(x, y, z, t, open) { const p = PJ(x, -y, z), s = PS(z), a = open ? .35 + .25 * Math.sin(t * 10) : .05; ctx.fillStyle = 'rgb(60,62,70)'; ctx.fillRect(p[0] - 14 * s, p[1] - 4 * s, 28 * s, 4 * s); ctx.save(); ctx.translate(p[0] + 12 * s, p[1] - 4 * s); ctx.rotate(-a); ctx.fillStyle = 'rgb(140,40,50)'; ctx.fillRect(-26 * s, -5 * s, 28 * s, 5 * s); ctx.fillStyle = '#fff'; ctx.fillRect(-20 * s, -4 * s, 2 * s, 2 * s); ctx.restore(); }
function drawGuarida(t, o = {}) {
  lightsBegin(); T0();
  const ZB = GU.ZB;
  /* el mar por el ventanal */
  vplane(GUX.view, [-780, ZB + 40], [780, ZB + 40], -330, -60);
  if (o.outside) o.outside(t);
  hplane(GUX.ceil, GU.X0, GU.X1, GU.ZF, ZB, GU.Y0); hplane(GUX.floor, GU.X0, GU.X1, GU.ZF, ZB, 0);
  /* pared del fondo con el hueco del ventanal (las tiras alrededor) y los parteluces */
  const uw = x => (x - GU.X0) / (GU.X1 - GU.X0), vw = y => (y - GU.Y0) / -GU.Y0;
  vplane(GUX.wall, [GU.X0, ZB], [GU.X1, ZB], GU.Y0, -320, { v1: vw(-320) }); vplane(GUX.wall, [GU.X0, ZB], [GU.X1, ZB], -70, 0, { v0: vw(-70) });
  vplane(GUX.wall, [GU.X0, ZB], [-760, ZB], -320, -70, { u1: uw(-760), v0: vw(-320), v1: vw(-70) }); vplane(GUX.wall, [760, ZB], [GU.X1, ZB], -320, -70, { u0: uw(760), v0: vw(-320), v1: vw(-70) });
  for (let x = -760; x <= 760; x += 190) { const P = poly3([[x - 4, -320, ZB - 1], [x + 4, -320, ZB - 1], [x + 4, -70, ZB - 1], [x - 4, -70, ZB - 1]]); if (P) { ctx.fillStyle = 'rgb(60,62,66)'; ctx.fill(P); } }
  vplane(GUX.wallS, [GU.X0, GU.ZF], [GU.X0, ZB], GU.Y0, 0); vplane(GUX.wallS, [GU.X1, ZB], [GU.X1, GU.ZF], GU.Y0, 0);
  vplane(GUX.posters[0], [GU.X0 + 1, 420], [GU.X0 + 1, 520], -230, -100); vplane(GUX.posters[1], [GU.X0 + 1, 640], [GU.X0 + 1, 740], -230, -100); vplane(GUX.posters[2], [GU.X1 - 1, 760], [GU.X1 - 1, 660], -230, -100);
  bill(GUX.logo, 0, -322, ZB - 2, { k: .45 });
  /* fluorescentes del techo */
  for (let z = 400; z <= 900; z += 250) for (let x = -600; x <= 600; x += 300) { const P = poly3([[x - 60, GU.Y0 + 1, z - 10], [x + 60, GU.Y0 + 1, z - 10], [x + 60, GU.Y0 + 1, z + 10], [x - 60, GU.Y0 + 1, z + 10]]); if (P) { ctx.fillStyle = o.dark ? 'rgb(120,120,120)' : 'rgb(250,252,250)'; ctx.fill(P); } if (!o.dark) { const c = PJ(x, GU.Y0 + 20, z); LGT(c[0], c[1], 220 * PS(z), '230,240,255', .25); } }
  /* cubículos: mamparas bajas, mesas y monitores; los becarios en su sitio */
  for (const z of [560, 760]) { put(z, () => { vplane(GUX.part, [-700, z], [-180, z], -50, 0); for (let x = -700; x < -180; x += 130) { box3({ x0: x + 10, x1: x + 110, y0: -46, y1: -40, z0: z + 20, z1: z + 70 }, { front: [150, 150, 150], top: [180, 180, 176] }); const m = PJ(x + 60, -46, z + 50), s = PS(z + 50); ctx.fillStyle = 'rgb(30,32,36)'; ctx.fillRect(m[0] - 16 * s, m[1] - 26 * s, 32 * s, 22 * s); ctx.fillStyle = o.dark ? 'rgb(90,20,20)' : 'rgb(110,170,200)'; ctx.fillRect(m[0] - 14 * s, m[1] - 24 * s, 28 * s, 18 * s); LGF(m[0], m[1] - 15 * s, 40 * s, '120,190,230', .3); } }); }
  put(GU.RAY.z, () => rayMachine(t, o.ray || {}));
  put(GU.CON.z0, () => console3(t, o.con || {}));
  put(GU.CHAIR.z + 30, () => chairBack(o.chair ?? 0));
  if (o.items) o.items(put, t);
  flush();
  /* el atardecer del mar entra bajo y largo por el ventanal y deja polvo dorado entre los cubículos (con el apagón, más débil) */
  luzVentana(t, { pts: [[-760, -320, GU.ZB - 2], [760, -320, GU.ZB - 2], [760, -70, GU.ZB - 2], [-760, -70, GU.ZB - 2]], dir: [.18, .36, -1], a: o.dark ? .07 : .15, dust: 110, col: [255, 186, 120] });
  if (o.fx) o.fx(t);
  if (o.beam) rayBeam(t, o.beam.k, o.beam.rainbow);
  lightsComp(0);
}

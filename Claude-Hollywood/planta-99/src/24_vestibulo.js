/* =====================================================================
   PLANTA 99 · EL VESTÍBULO DE LA TORRE VÉRTIGO (pensado en vertical: alto, de doble altura)
   Planta en cm: suelo de mármol de z 300 a 1000; pared del fondo en z 1000, de x −420 a 420.
     · tres ascensores en x −170, 0, 170 (puertas de 100 × 220, marco de latón); encima de cada uno, una pantalla de 110 × 70 en y −300.
     · entre las puertas, las botoneras de llamada (x ±85, y −115): ▲ y ▼.
     · la entreplanta en y −470 (baranda de latón) y, arriba, el rótulo TORRE VÉRTIGO y el reloj de plantas en y −760.
     · la lámpara de araña en (0, −640, 640).
   drawVestibulo(t, o): screens(i, g, w, h, t) pinta cada pantalla, doors(i) → 0…1 abiertas, call(i) → botón de llamada encendido,
   dark (0…1), items(put).
   ===================================================================== */
const VT = { Z: 1000, X: 420, Z0: 300, DOORS: [-170, 0, 170], DW: 100, DH: 220, SCR: { w: 110, h: 70, y: -300 } };
function vestibuloPaint() {
  P9.vMarble = matMarble(840, 1000, { seed: 21 }); texShade(P9.vMarble, '210,200,190', .25);
  P9.vFloor = (() => { const T = matMarble(840, 700, { seed: 23 }), g = T.g; g.strokeStyle = 'rgba(60,50,40,.35)'; g.lineWidth = 2; for (let x = 0; x <= 840; x += 70) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 700); g.stroke(); } for (let y = 0; y <= 700; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(840, y); g.stroke(); }
    g.fillStyle = 'rgba(150,40,46,.85)'; g.fillRect(320, 0, 200, 700); g.fillStyle = 'rgba(240,200,90,.6)'; g.fillRect(320, 0, 8, 700); g.fillRect(512, 0, 8, 700); return T; })();   // la alfombra roja hasta los ascensores
  P9.vDoor = matSteel(50, 220, { seed: 31, c: [200, 170, 110], vert: true, bands: [[.3, .1, .5]] });
  P9.vSide = matMarble(700, 1000, { seed: 25 }); texShade(P9.vSide, '170,160,150', .4);
}
function drawVestibulo(t, o = {}) {
  lightsBegin(); T0(); const Z = VT.Z, X = VT.X, dark = clamp(o.dark ?? 0);
  fill('#1a1614');
  vplane(P9.vMarble, [-X, Z], [X, Z], -1000, 0);
  vplane(P9.vSide, [-X, VT.Z0], [-X, Z], -1000, 0, { n: 20 }); vplane(P9.vSide, [X, Z], [X, VT.Z0], -1000, 0, { n: 20 });
  hplane(P9.vFloor, -X, X, VT.Z0, Z, 0);
  /* el techo artesonado */
  { const P = poly3([[-X, -1000, VT.Z0], [X, -1000, VT.Z0], [X, -1000, Z], [-X, -1000, Z]]); if (P) { ctx.fillStyle = 'rgb(60,44,36)'; ctx.fill(P); } }
  /* los ascensores: marco de latón, puertas, pantalla encima y botonera al lado */
  VT.DOORS.forEach((x, i) => {
    const u = o.doors ? o.doors(i) : 0, x0 = x - VT.DW / 2, x1 = x + VT.DW / 2, h = VT.DW / 2 * u;
    box3({ x0: x0 - 14, x1: x1 + 14, y0: -VT.DH - 16, y1: 0, z0: Z - 8, z1: Z }, { front: [170, 130, 60] });
    if (u > .02) { const P = poly3([[x0, -VT.DH, Z - 9], [x1, -VT.DH, Z - 9], [x1, 0, Z - 9], [x0, 0, Z - 9]]); if (P) { ctx.fillStyle = 'rgb(14,14,18)'; ctx.fill(P); } }
    vplane(P9.vDoor, [x0 - h, Z - 9], [x - h, Z - 9], -VT.DH, 0); vplane(P9.vDoor, [x + h, Z - 9], [x1 + h, Z - 9], -VT.DH, 0);
    /* la pantalla */
    const s0 = PJ(x - VT.SCR.w / 2, VT.SCR.y - VT.SCR.h / 2, Z - 10), s1 = PJ(x + VT.SCR.w / 2, VT.SCR.y + VT.SCR.h / 2, Z - 10);
    ctx.fillStyle = 'rgb(120,92,40)'; ctx.fillRect(s0[0] - 6 * PS(Z), s0[1] - 6 * PS(Z), s1[0] - s0[0] + 12 * PS(Z), s1[1] - s0[1] + 12 * PS(Z));
    ctx.save(); ctx.beginPath(); ctx.rect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1]); ctx.clip(); ctx.translate(s0[0], s0[1]);
    if (o.screens) o.screens(i, ctx, s1[0] - s0[0], s1[1] - s0[1], t); else { ctx.fillStyle = 'rgb(20,8,8)'; ctx.fillRect(0, 0, s1[0] - s0[0], s1[1] - s0[1]); ctx.fillStyle = 'rgb(255,70,50)'; ctx.font = `700 ${(s1[1] - s0[1]) * .7}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('--', (s1[0] - s0[0]) / 2, (s1[1] - s0[1]) / 2); }
    ctx.restore(); T0(); LGT((s0[0] + s1[0]) / 2, (s0[1] + s1[1]) / 2, (s1[0] - s0[0]) * 1.2, '255,150,80', .3);
    /* la botonera de llamada */
    if (i < 2) { const bx = x + 85, p = PJ(bx, -115, Z - 9), s = PS(Z); ctx.fillStyle = 'rgb(176,138,64)'; ctx.fillRect(p[0] - 9 * s, p[1] - 18 * s, 18 * s, 36 * s);
      const on = o.call ? o.call(i) : 0; for (const [dy, c] of [[-8, on & 1], [8, on & 2]]) { ctx.fillStyle = c ? 'rgb(255,200,80)' : 'rgb(240,232,210)'; ctx.beginPath(); ctx.arc(p[0], p[1] + dy * s, 4.5 * s, 0, TAU); ctx.fill(); if (c) LGT(p[0], p[1] + dy * s, 20 * s, '255,190,70', .6); } }
  });
  /* la entreplanta con su baranda y el rótulo de arriba */
  put(Z - 140, () => { box3({ x0: -X, x1: X, y0: -480, y1: -456, z0: Z - 160, z1: Z }, { front: [120, 90, 60], bottom: [90, 70, 50] });
    for (let x = -X + 10; x <= X - 10; x += 22) line3([x, -480, Z - 158], [x, -560, Z - 158], 2, 'rgb(200,160,70)'); line3([-X, -560, Z - 158], [X, -560, Z - 158], 5, 'rgb(220,180,80)'); });
  wallText('TORRE VÉRTIGO', 0, -760, Z - 2, 90, 'rgb(220,180,90)'); wallText('ASCENSORES · 1 — 99', 0, -680, Z - 2, 26, 'rgb(200,160,80)', 'Space Mono');
  /* el reloj de plantas: una media luna con la aguja (de 0 a 99) */
  { const c = PJ(0, -860, Z - 2), s = PS(Z), r = 60 * s, n = o.dial ?? 0; ctx.fillStyle = 'rgb(160,120,56)'; ctx.beginPath(); ctx.arc(c[0], c[1], r + 6 * s, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,240,214)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, PI, TAU); ctx.fill();
    const a = PI + clamp(n / 99) * PI; ctx.strokeStyle = 'rgb(40,30,24)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * r * .9, c[1] + Math.sin(a) * r * .9); ctx.stroke(); }
  /* la lámpara de araña */
  put(640, () => { const c = PJ(0, -660, 640), s = PS(640), sw = Math.sin(t * .8) * 3 * s; line3([0, -1000, 640], [0, -720, 640], 2, 'rgb(150,120,60)');
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + t * .1, x = c[0] + Math.cos(a) * 60 * s + sw, y = c[1] + Math.sin(a) * 14 * s; ctx.fillStyle = 'rgb(255,240,200)'; ctx.beginPath(); ctx.arc(x, y, 4 * s, 0, TAU); ctx.fill(); LGT(x, y, 60 * s, '255,226,170', .5); }
    ctx.fillStyle = 'rgba(255,236,200,.6)'; for (let k = 0; k < 14; k++) ctx.fillRect(c[0] - 60 * s + k * 9 * s + sw, c[1] + 8 * s, 2 * s, (10 + (k % 3) * 8) * s); LGT(c[0], c[1], 500 * s, '255,214,160', .35); });
  if (o.items) o.items(put, t);
  flush();
  if (dark > .01) tint('60,50,70', dark);
  lightsComp(0); lightsComp(1);
}

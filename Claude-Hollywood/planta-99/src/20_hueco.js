/* =====================================================================
   PLANTA 99 · EL HUECO DEL ASCENSOR DE LA TORRE VÉRTIGO (decorado vertical)
   Corte de la torre visto de frente, como una casa de muñecas: el hueco en el centro y, a los lados, el corte de los forjados y los
   pasillos del hotel de cada planta. La cámara sube y baja (CAM.y) por 99 plantas; solo se dibujan las que se ven.
   Planta en cm (x a lo ancho, y hacia abajo, z en profundidad):
     · planta n: suelo en y = -HQ.FH·n (FH = 350). El foso, debajo de y = 0.
     · hueco de 0 a 65: x ±130, pared del fondo en z 900, boca (el corte) en z 640.
         carril de la cabina: x -125…55 (cabina de 170 × 240, z 670…870); carril del contrapeso: x 75…125 (z 790…850).
         puerta de cada planta: x -80…10 en la pared del fondo, con la repisa (z 875…900) y el número pintado a la derecha.
         escalera de mantenimiento: largueros en x -120 y -98, peldaños cada 30 cm (Ramiro trepa en x -109, z 884).
     · zona exprés de 66 a 99: tres huecos estrechos (x -140, 0, 140; cabinas de 110 × 220), separados por vigas.
     · al lado, el corte del muro (x ±130…160) y los pasillos del hotel (x ±160…520, en el plano de la boca, z 640).
   Lo que el hueco acepta (drawHueco(t, o)): dark (0…1), red (luz de emergencia), cab {y, x}, cw {y}, xcabs [{x, y}], water {level, fall},
   door(n) → 0…1 abierta, eyes(n) → Botones mira desde el indicador (0…1), items(put) para los personajes, fx() encima.
   ===================================================================== */
const HQ = { FH: 350, BZ: 900, FZ: 640, X: 130, XW: 160, EXP: 66, TOP: 99,
  CAB: { x0: -125, x1: 55, h: 240, z0: 670, z1: 870 }, CW: { x0: 78, x1: 122, h: 170, z0: 795, z1: 845 }, LAD: { x: -109, z: 884 },
  DOOR: { x0: -80, x1: 10, h: 210 }, XL: [-140, 0, 140], XCAB: { w: 110, h: 220, z0: 700, z1: 860 } };
const P9 = {};
const floorY = n => -HQ.FH * n;
/* ---------- texturas (una vez) ---------- */
function huecoPaint() {
  const r = mulberry32(99);
  /* la pared del fondo de una planta: hormigón de encofrado (tablas), chorretones de agua, el marco de la puerta y el número a mano */
  /* el hormigón visto del hueco, pieza a pieza: las tablas del encofrado (vetas y juntas), los berenjenos en retícula, los chorretones de agua
     que bajan del forjado, la mancha de grasa bajo cada puerta y el óxido que suelta cada grapa del carril. vert = conductos y caja de empalmes */
  const encofrado = (T, w, h, o = {}) => { const g = T.g, rr = mulberry32(o.seed ?? 3);
    for (let y = 0; y < h; y += 14) { g.fillStyle = `rgba(${rr() < .5 ? '60,60,70' : '226,226,232'},${.08 + rr() * .1})`; g.fillRect(0, y, w, 14); g.fillStyle = 'rgba(30,30,36,.38)'; g.fillRect(0, y, w, 1.1); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, y + 1.1, w, .7);
      for (let k = 0; k < w / 30; k++) { g.strokeStyle = `rgba(80,80,90,${.05 + rr() * .08})`; g.lineWidth = .5; const x = rr() * w; g.beginPath(); g.moveTo(x, y + 3 + rr() * 8); g.bezierCurveTo(x + 20, y + rr() * 14, x + 40, y + rr() * 14, x + 60 + rr() * 40, y + 3 + rr() * 8); g.stroke(); } }
    for (let y = 30; y < h - 30; y += 60) for (let x = 25; x < w; x += 60) { g.fillStyle = 'rgba(30,30,36,.55)'; g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(x - .5, y - .6, 1, 0, TAU); g.fill(); const L = 10 + rr() * 30, gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, 'rgba(90,70,56,.25)'); gr.addColorStop(1, 'rgba(90,70,56,0)'); g.fillStyle = gr; g.fillRect(x - .8, y + 1, 1.6, L); }
    if (o.vert) for (const cx of o.vert) { g.fillStyle = 'rgba(40,40,46,.35)'; g.fillRect(cx - 4, 0, 10, h); g.fillStyle = 'rgb(130,134,140)'; g.fillRect(cx - 4, 0, 8, h); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(cx - 3, 0, 1.4, h); g.fillStyle = 'rgba(30,30,36,.35)'; g.fillRect(cx + 2.4, 0, 1.6, h);
      for (let y = 20; y < h; y += 60) { g.fillStyle = 'rgb(90,92,98)'; g.fillRect(cx - 6, y, 12, 4); } }
    if (o.box) { const [bx, by] = o.box; g.fillStyle = 'rgba(30,30,36,.4)'; g.fillRect(bx + 2, by + 2, 30, 36); g.fillStyle = 'rgb(150,140,90)'; g.fillRect(bx, by, 30, 36); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(bx, by, 30, 1.4); g.fillStyle = 'rgb(40,40,44)'; g.font = '700 6px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('⚡', bx + 15, by + 22); g.fillStyle = 'rgb(240,200,40)'; g.fillRect(bx + 6, by + 28, 18, 3); }
    /* la luz de la lámpara de cada planta (arriba, a 60 cm del forjado) se pierde hacia abajo: el hueco entre plantas queda en penumbra */
    { g.save(); g.globalCompositeOperation = 'multiply'; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(200,200,210)'); gr.addColorStop(.18, 'rgb(255,255,255)'); gr.addColorStop(.75, 'rgb(170,172,186)'); gr.addColorStop(1, 'rgb(130,132,150)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); }
    texDesgaste(T, { regueros: o.reg ?? 8, regCol: [70, 64, 60], manchas: 4, manchaR: 30, manchaCol: [90, 80, 70], ao: [20, 26, 10, 10], aoA: .4, seed: (o.seed ?? 3) + 50 }); };
  const back = (w, seed) => { const T = matConcrete(w, HQ.FH, { seed, slab: 70, c: [150, 152, 160], cracks: 1 }), g = T.g;
    for (let i = 0; i < 9; i++) { const x = r() * w, L = 60 + r() * 220; const gr = g.createLinearGradient(0, 0, 0, L); gr.addColorStop(0, 'rgba(70,64,60,.35)'); gr.addColorStop(1, 'rgba(70,64,60,0)'); g.fillStyle = gr; g.fillRect(x, 0, 2 + r() * 5, L); }
    encofrado(T, w, HQ.FH, { seed, reg: 6 });
    /* la mancha de grasa del umbral (bajo la puerta) y el canto del forjado con su franja de peligro */
    { const cx = w / 2 - 35, gr = g.createRadialGradient(cx, HQ.FH - 18, 0, cx, HQ.FH - 18, 70); gr.addColorStop(0, 'rgba(40,34,30,.35)'); gr.addColorStop(1, 'rgba(40,34,30,0)'); g.fillStyle = gr; g.fillRect(cx - 70, HQ.FH - 90, 140, 90); }
    g.fillStyle = 'rgba(40,40,46,.55)'; g.fillRect(0, HQ.FH - 16, w, 16);   // la viga del forjado
    g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, HQ.FH - 16, w, 2);
    for (let x = -10; x < w; x += 16) { g.fillStyle = 'rgba(240,200,40,.35)'; g.beginPath(); g.moveTo(x, HQ.FH - 6); g.lineTo(x + 8, HQ.FH - 6); g.lineTo(x + 12, HQ.FH - 2); g.lineTo(x + 4, HQ.FH - 2); g.closePath(); g.fill(); }
    texShade(T, '120,124,150', .35); return T; };
  P9.back = back(2 * HQ.X, 7); P9.backX = back(2 * 210, 8);
  P9.side = matConcrete(260, HQ.FH, { seed: 12, slab: 65, c: [128, 130, 140], cracks: 1 }); encofrado(P9.side, 260, HQ.FH, { seed: 13, vert: [60, 74], box: [150, 120], reg: 10 }); texShade(P9.side, '90,94,120', .45);
  P9.steel = matSteel(90, 210, { seed: 3, c: [176, 180, 188], vert: true, bands: [[.3, .08, .35]] });
  P9.cabSide = matSteel(240, 240, { seed: 5, c: [150, 156, 166], bands: [[.2, .05, .4], [.75, .03, .3]] });
  { const T = P9.cabSide, g = T.g; g.strokeStyle = 'rgba(60,64,72,.6)'; g.lineWidth = 2; for (const x of [60, 120, 180]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 240); g.stroke(); } for (let y = 20; y < 240; y += 60) for (const x of [10, 70, 130, 190]) { g.fillStyle = 'rgba(40,40,46,.5)'; g.beginPath(); g.arc(x, y, 2, 0, TAU); g.fill(); } }
  P9.roof = matSteel(180, 200, { seed: 6, c: [120, 124, 132] }); { const g = P9.roof.g; g.fillStyle = 'rgba(30,30,36,.5)'; g.fillRect(60, 70, 60, 60); g.strokeStyle = 'rgba(250,210,60,.7)'; g.lineWidth = 3; g.setLineDash([8, 6]); g.strokeRect(58, 68, 64, 64); g.setLineDash([]); }
  P9.under = matSteel(180, 200, { seed: 9, c: [70, 72, 80] }); { const g = P9.under.g; for (let x = 20; x < 180; x += 40) { g.fillStyle = 'rgba(20,20,24,.6)'; g.fillRect(x, 0, 6, 200); } g.fillStyle = 'rgba(30,30,34,.8)'; g.fillRect(70, 80, 40, 40); }
  P9.plates = (() => { const T = tex(50, 170, 1.6), g = T.g; for (let y = 0; y < 170; y += 17) { g.fillStyle = cssc(shc([70, 66, 64], (r() - .5) * .2)); g.fillRect(2, y + 1, 46, 15); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(2, y + 1, 46, 2); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(2, y + 14, 46, 2); }
    g.fillStyle = 'rgb(200,170,40)'; for (let y = 0; y < 170; y += 34) { g.save(); g.translate(25, y + 8); g.fillRect(-23, -2, 46, 4); g.restore(); } return T; })();
  /* el pasillo del hotel de una planta (en el corte, a los lados del hueco): moqueta, papel pintado, una puerta y un aplique */
  const pas = (seed, mir) => { const w = 360, T = tex(w, HQ.FH, 1.1), g = T.g, rr = mulberry32(seed);
    g.fillStyle = 'rgb(126,62,58)'; g.fillRect(0, 0, w, HQ.FH);
    for (let x = 0; x < w; x += 18) { g.fillStyle = x % 36 ? 'rgba(255,220,180,.08)' : 'rgba(80,30,30,.1)'; g.fillRect(x, 0, 9, HQ.FH - 40); }   // papel a rayas
    g.fillStyle = 'rgb(80,40,36)'; g.fillRect(0, HQ.FH - 120, w, 8);   // zócalo alto
    g.fillStyle = 'rgb(150,40,46)'; g.fillRect(0, HQ.FH - 40, w, 40); for (let x = 0; x < w; x += 24) { g.fillStyle = 'rgba(240,200,90,.35)'; g.fillRect(x + 6, HQ.FH - 30, 12, 4); }   // moqueta
    const dx = mir ? 60 : w - 150; g.fillStyle = 'rgb(92,58,38)'; g.fillRect(dx, HQ.FH - 40 - 210, 90, 210); g.strokeStyle = 'rgba(30,20,14,.6)'; g.lineWidth = 2; g.strokeRect(dx + 8, HQ.FH - 240, 74, 90); g.strokeRect(dx + 8, HQ.FH - 140, 74, 90);
    g.fillStyle = 'rgb(230,200,120)'; g.beginPath(); g.arc(dx + (mir ? 76 : 14), HQ.FH - 140, 4, 0, TAU); g.fill();
    g.fillStyle = 'rgb(240,210,150)'; g.font = '700 20px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText(String(100 + ((rr() * 60) | 0)), dx + 45, HQ.FH - 262);
    const lx = mir ? 260 : 90; g.fillStyle = 'rgb(220,190,120)'; g.fillRect(lx - 4, 120, 8, 30); g.fillStyle = 'rgba(255,236,190,.95)'; g.beginPath(); g.moveTo(lx - 16, 120); g.lineTo(lx + 16, 120); g.lineTo(lx + 10, 96); g.lineTo(lx - 10, 96); g.closePath(); g.fill();
    const gl = g.createRadialGradient(lx, 110, 0, lx, 110, 140); gl.addColorStop(0, 'rgba(255,220,160,.35)'); gl.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = gl; g.fillRect(0, 0, w, HQ.FH);
    /* un cuadro y una maceta */ g.fillStyle = 'rgb(60,40,30)'; g.fillRect(mir ? 170 : 150, 130, 50, 36); g.fillStyle = cssc([[90, 140, 170], [200, 150, 90], [120, 160, 110]][seed % 3]); g.fillRect(mir ? 174 : 154, 134, 42, 28);
    wcTex(g, T.c.width, T.c.height, .25, .2); return T; };
  P9.pasL = [pas(1, false), pas(2, false), pas(3, false)]; P9.pasR = [pas(4, true), pas(5, true), pas(6, true)];
  /* el corte del forjado y del muro: hormigón con trama y barras de acero */
  P9.cut = (() => { const T = tex(120, 120, 1.5), g = T.g; g.fillStyle = 'rgb(120,118,120)'; g.fillRect(0, 0, 120, 120); g.strokeStyle = 'rgba(60,58,60,.5)'; g.lineWidth = 1; for (let k = -120; k < 120; k += 8) { g.beginPath(); g.moveTo(k, 120); g.lineTo(k + 120, 0); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${r() < .5 ? '80,78,80' : '170,168,170'},.6)`; g.beginPath(); g.arc(r() * 120, r() * 120, 1 + r() * 2, 0, TAU); g.fill(); } return T; })();
}
/* ---------- utilidades del hueco ---------- */
/* qué plantas se ven (por el alto de la pantalla en la pared del fondo y en la boca) */
function huecoRange() { let lo = 1e9, hi = -1e9; for (const z of [HQ.FZ, HQ.BZ]) for (const Y of [-520, 520]) { const y = CAM.y + (Y - CAM.ty) / PS(z); lo = Math.min(lo, y); hi = Math.max(hi, y); }
  return [Math.max(-1, Math.floor(-hi / HQ.FH) - 1), Math.min(HQ.TOP, Math.ceil(-lo / HQ.FH) + 1)]; }
/* texto pintado en una pared (z fija), centrado en (x, y), alto h en cm */
function wallText(s, x, y, z, h, col, font = 'Bebas Neue', a = 1) { const p = PJ(x, y, z), px = h * PS(z); if (px < 2) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.font = `${px}px "${font}", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, p[0], p[1]); ctx.restore(); }
/* una línea 3D */
function line3(a, b, w, col) { const p = PJ(...a), q = PJ(...b); ctx.strokeStyle = col; ctx.lineWidth = Math.max(.6, w * PS((a[2] + b[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
/* el indicador de planta encima de una puerta: número rojo o los ojos de Botones (eyes 0…1, look −1…1) */
function indicador(n, x, y, z, eyes = 0, look = 0, red = 0) { const p = PJ(x, y, z), s = PS(z), w = 44 * s, h = 18 * s;
  ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(p[0] - w / 2 - 2 * s, p[1] - h / 2 - 2 * s, w + 4 * s, h + 4 * s); ctx.fillStyle = 'rgb(16,8,8)'; ctx.fillRect(p[0] - w / 2, p[1] - h / 2, w, h);
  if (eyes > .02) { for (const dx of [-10, 10]) { ctx.fillStyle = `rgba(255,190,60,${eyes})`; ctx.beginPath(); ctx.arc(p[0] + dx * s, p[1], 6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(30,10,4,${eyes})`; ctx.beginPath(); ctx.arc(p[0] + (dx + look * 3) * s, p[1] + 1 * s, 2.6 * s, 0, TAU); ctx.fill(); }
    LGT(p[0], p[1], 50 * s, '255,170,60', .5 * eyes); }
  else { ctx.fillStyle = red > .02 ? `rgba(255,50,40,${.5 + .5 * red})` : 'rgb(255,80,50)'; ctx.font = `700 ${14 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), p[0], p[1] + 1 * s); LGT(p[0], p[1], 26 * s, '255,80,50', .25); }
}
/* las puertas de planta: dos hojas de acero que se abren desde el centro; detrás, el pasillo encendido */
function puertaPlanta(n, x0, x1, z, u, dark, inside) { const y1 = floorY(n), y0 = y1 - HQ.DOOR.h, w = x1 - x0, h = w / 2 * u;
  if (u > .02) { const P = poly3([[x0, y0, z + 4], [x1, y0, z + 4], [x1, y1, z + 4], [x0, y1, z + 4]]); if (P) { const a = PJ(x0, y0, z), b = PJ(x0, y1, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgb(255,226,170)'); g.addColorStop(1, 'rgb(170,90,70)'); ctx.fillStyle = g; ctx.fill(P); LGT((a[0] + PJ(x1, y0, z)[0]) / 2, (a[1] + b[1]) / 2, 120 * PS(z), '255,210,150', .4 * u * (1 - dark * .5)); } }
  if (u > .02 && inside) { ctx.save(); if (clip3([[x0, y0, z + 4], [x1, y0, z + 4], [x1, y1, z + 4], [x0, y1, z + 4]])) inside(x0, x1, y0, y1, z + 4); ctx.restore(); T0(); }
  vplane(P9.steel, [x0 - h, z], [x0 + w / 2 - h, z], y0, y1, { u1: .5 }); vplane(P9.steel, [x0 + w / 2 + h, z], [x1 + h, z], y0, y1, { u0: .5 });
  /* el cerco de acero con su grueso (dintel y jambas) y la sombra que deja el dintel sobre las hojas */
  { const fc = [104, 106, 114], fs = [74, 76, 84]; box3({ x0: x0 - 8, x1: x1 + 8, y0: y0 - 10, y1: y0, z0: z - 5, z1: z }, { front: fc, bottom: fs, top: shc(fc, .15) });
    box3({ x0: x0 - 8, x1: x0, y0, y1, z0: z - 5, z1: z }, { front: fc, right: fs, left: fs }); box3({ x0: x1, x1: x1 + 8, y0, y1, z0: z - 5, z1: z }, { front: fc, left: fs, right: fs });
    if (PS(z) * U > .6) { const a = PJ(x0, y0, z - .5), b = PJ(x1, y0, z - .5), gr = ctx.createLinearGradient(0, a[1], 0, a[1] + 14 * PS(z)); gr.addColorStop(0, 'rgba(10,10,14,.45)'); gr.addColorStop(1, 'rgba(10,10,14,0)'); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], b[0] - a[0], 14 * PS(z)); } }
  if (u < .98) line3([(x0 + x1) / 2, y0 + 2, z - 1], [(x0 + x1) / 2, y1 - 2, z - 1], 1, 'rgba(30,30,36,.8)');
}
/* ---------- la cabina y el contrapeso ---------- */
function cabina(x0, x1, yb, h, z0, z1, o = {}) { const y0 = yb - h;
  box3({ x0, x1, y0, y1: yb, z0, z1 }, { front: P9.cabSide, top: P9.roof, bottom: P9.under, left: shc([120, 126, 136], -.1), right: shc([120, 126, 136], -.2) });
  /* el travesaño de arriba, el gancho de los cables y la luz del techo */
  const cx = (x0 + x1) / 2; box3({ x0: cx - 8, x1: cx + 8, y0: y0 - 46, y1: y0, z0: (z0 + z1) / 2 - 8, z1: (z0 + z1) / 2 + 8 }, { front: [70, 72, 80], left: [50, 52, 60], right: [50, 52, 60], top: [90, 92, 100] });
  line3([x0 + 6, y0 - 40, (z0 + z1) / 2], [x1 - 6, y0 - 40, (z0 + z1) / 2], 6, 'rgb(240,190,40)');
  if (o.light !== false) { const p = PJ(x1 - 20, y0 - 6, z0); ctx.fillStyle = 'rgb(255,240,200)'; ctx.fillRect(p[0] - 3, p[1] - 3, 6, 6); LGT(p[0], p[1], 90 * PS(z0), '255,230,170', .35); }
  /* las zapatas y los topes de goma de abajo */
  for (const x of [x0 + 20, x1 - 20]) box3({ x0: x - 10, x1: x + 10, y0: yb, y1: yb + 14, z0: z0 + 20, z1: z0 + 40 }, { front: [30, 30, 34], bottom: [20, 20, 24] });
}
function contrapeso(x0, x1, yb, h, z0, z1) { const y0 = yb - h;
  box3({ x0, x1, y0, y1: yb, z0, z1 }, { front: P9.plates, top: [96, 92, 90], bottom: [40, 40, 44], left: [56, 54, 54], right: [56, 54, 54] });
  for (const x of [x0 - 3, x1 + 3]) line3([x, y0 - 10, z0], [x, yb + 6, z0], 5, 'rgb(60,62,70)');
  line3([x0 - 3, y0 - 10, z0], [x1 + 3, y0 - 10, z0], 6, 'rgb(60,62,70)');
}
/* ---------- el hueco ---------- */
function drawHueco(t, o = {}) {
  lightsBegin(); T0();
  const dark = clamp(o.dark ?? 0), red = clamp(o.red ?? 0), [n0, n1] = huecoRange(), W2 = HQ.X, XW = HQ.XW, BZ = HQ.BZ, FZ = HQ.FZ;
  const fine = PS(BZ) * U > .6;   /* en los planos generales (la grúa, la caída) no se ven el polvo, las grapas ni las goteras: no se pintan */
  fill(dark > .5 ? '#08080c' : '#141418');
  for (let n = n0; n <= n1; n++) {
    if (n < 0) { /* el foso */ vplane(P9.back, [-W2, BZ], [W2, BZ], 0, 160, { v0: .5 }); continue; }
    const exp = n >= HQ.EXP, yb = floorY(n), yt = floorY(n + 1), X = exp ? 210 : W2;
    /* los pasillos del hotel a los lados (en el plano del corte) y el corte del muro y del forjado */
    put(FZ + 1, () => {
      vplane(P9.pasL[n % 3], [-520, FZ], [-X - 30, FZ], yt + 28, yb); vplane(P9.pasR[n % 3], [X + 30, FZ], [520, FZ], yt + 28, yb);
      wallText(String(n), -X - 120, yb - 300, FZ, 26, 'rgba(240,210,150,.8)'); wallText(String(n), X + 120, yb - 300, FZ, 26, 'rgba(240,210,150,.8)');
    });
    put(FZ - 1, () => { vplane(P9.cut, [-X - 30, FZ], [-X, FZ], yt, yb); vplane(P9.cut, [X, FZ], [X + 30, FZ], yt, yb);
      vplane(P9.cut, [-520, FZ], [-X - 30, FZ], yb, yb + 28, { v1: .25 }); vplane(P9.cut, [X + 30, FZ], [520, FZ], yb, yb + 28, { v1: .25 }); });
    /* la pared del fondo y las de los lados */
    put(BZ + 50, () => { vplane(exp ? P9.backX : P9.back, [-X, BZ], [X, BZ], yt, yb);
      vplane(P9.side, [-X, FZ], [-X, BZ], yt, yb, { n: 12 }); vplane(P9.side, [X, BZ], [X, FZ], yt, yb, { n: 12 }); });
    /* las puertas, el número pintado, el indicador y la repisa */
    const lanes = exp ? HQ.XL.map(c => [c - 45, c + 45]) : [[HQ.DOOR.x0, HQ.DOOR.x1]];
    put(BZ + 10, () => { lanes.forEach(([a, b], i) => { puertaPlanta(n, a, b, BZ - 1, o.door ? o.door(n, i) : 0, dark, o.inside ? (...r) => o.inside(n, i, ...r) : null);
        indicador(n, (a + b) / 2, yb - HQ.DOOR.h - 26, BZ - 2, o.eyes ? o.eyes(n, i) : 0, o.look ?? 0, red); });
      wallText(String(n), exp ? 192 : 32 + 12, yb - 150, BZ - 1, exp ? 34 : 60, 'rgba(250,206,60,.85)');
      if (!exp) wallText('PLANTA', 44, yb - 196, BZ - 1, 14, 'rgba(250,206,60,.75)', 'Space Mono'); });
    put(BZ - 12, () => { lanes.forEach(([a, b], i) => { if (o.noLedge && o.noLedge(n, i)) { line3([a - 6, yb, BZ - 1], [a - 6, yb + 30, BZ - 26], 4, 'rgb(150,152,160)'); return; } box3({ x0: a - 6, x1: b + 6, y0: yb - 2, y1: yb + 8, z0: BZ - 26, z1: BZ }, { front: [96, 98, 106], top: [150, 152, 160] });
      for (let k = 0; k < 6; k++) { const xa = lerp(a - 6, b + 6, k / 6); line3([xa, yb + 4, BZ - 27], [xa + (b - a + 12) / 12, yb + 4, BZ - 27], 3, 'rgb(240,200,40)'); } }); });
    /* la lámpara de obra de cada planta, en la pared izquierda */
    put(BZ - 60, () => { const p = PJ(-X + 4, yb - 290, 780), s = PS(780), on = (1 - dark) * (o.lamp ? o.lamp(n) : 1);
      ctx.fillStyle = 'rgb(50,52,58)'; ctx.fillRect(p[0] - 1 * s, p[1] - 10 * s, 8 * s, 16 * s); ctx.fillStyle = on > .2 ? 'rgb(255,226,150)' : 'rgb(90,80,60)'; ctx.beginPath(); ctx.arc(p[0] + 8 * s, p[1], 5 * s, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = Math.max(1, s); for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(p[0] + 3 * s, p[1] + k * 5 * s); ctx.lineTo(p[0] + 14 * s, p[1] + k * 4 * s); ctx.stroke(); }
      if (on > .02) { LGT(p[0] + 8 * s, p[1], 260 * s, '255,214,150', .55 * on); LGT(p[0] + 8 * s, p[1], 40 * s, '255,240,200', .6 * on);
        /* el polvo que flota alrededor de la bombilla */
        if (fine) for (let i = 0; i < 7; i++) { const h = k => hsh(n * 13 + i, k), a = t * (.15 + h(1) * .2) + h(2) * TAU, R = 20 + h(3) * 70, q = PJ(-X + 14 + Math.cos(a) * R * .7 + R * .4, yb - 290 + Math.sin(a * 1.3) * R * .6, 780 - 20 + h(4) * 40), al = (1 - R / 100) * .7 * on * (.5 + .5 * Math.sin(t * 2 + i)); ctx.fillStyle = `rgba(255,236,190,${al})`; ctx.fillRect(q[0], q[1], 1.6 * s, 1.6 * s); } }
      /* el cable de la lámpara, grapado a la pared hasta la planta de arriba */
      if (fine) line3([-X + 2, yb - 300, 784], [-X + 2, yt, 784], 1.2, 'rgba(30,30,34,.8)'); });
    /* las grapas del carril (una por planta) y, en algunas plantas, una gotera del forjado de arriba */
    if (fine) put(BZ - 70, () => { box3({ x0: 56, x1: 76, y0: yb - 186, y1: yb - 176, z0: 824, z1: BZ }, { front: [80, 82, 90], top: [110, 112, 120], bottom: [50, 52, 58], left: [64, 66, 72], right: [64, 66, 72] }); });
    if (fine && n % 4 === 1 && dark < .9) put(HQ.BZ - 30, () => goteraCae(t, X - 40 - (n % 3) * 30, yt + 2, yb, BZ - 30, 2.4 + (n % 3) * .7, n * .37, { col: [190, 210, 226] }));
  }
  /* la escalera de gato (de 0 a 65) */
  if (n0 < HQ.EXP) put(HQ.LAD.z + 9, () => { const yA = Math.min(0, floorY(n0)), yB = Math.max(floorY(Math.min(HQ.EXP, n1 + 1)), floorY(HQ.EXP)), z = HQ.LAD.z + 8;
    for (const x of [HQ.LAD.x - 11, HQ.LAD.x + 11]) line3([x, yA, z], [x, yB, z], 3.5, 'rgb(186,150,60)');
    for (let y = Math.ceil(yB / 30) * 30; y <= yA; y += 30) { if (Math.abs(PJ(0, y, z)[1]) > 520) continue; line3([HQ.LAD.x - 11, y, z], [HQ.LAD.x + 11, y, z], 2.6, 'rgb(210,176,80)'); } });
  /* los cables (de la cabina y del contrapeso hacia arriba) y los carriles */
  put(HQ.CAB.z1 + 2, () => { const yTop = CAM.y - 2000;
    if (o.cab) { const cx = (o.cab.x ?? 0) + (HQ.CAB.x0 + HQ.CAB.x1) / 2, cy = o.cab.y - HQ.CAB.h - 46; for (const dx of [-6, 0, 6]) line3([cx + dx, cy, 770], [cx + dx, Math.min(cy, yTop), 770], 1.6, 'rgb(40,40,44)'); }
    if (o.cw) { const cy = o.cw.y - HQ.CW.h - 10; for (const dx of [-4, 4]) line3([100 + dx, cy, 820], [100 + dx, Math.min(cy, yTop), 820], 1.4, 'rgb(40,40,44)'); }
    for (const x of [62, 70]) line3([x, CAM.y + 3000, 820], [x, CAM.y - 3000, 820], 3, 'rgb(84,86,94)'); });
  if (o.cab) put(HQ.CAB.z0, () => cabina(HQ.CAB.x0 + (o.cab.x ?? 0), HQ.CAB.x1 + (o.cab.x ?? 0), o.cab.y, HQ.CAB.h, HQ.CAB.z0, HQ.CAB.z1, o.cab));
  if (o.cw) put(HQ.CW.z0, () => contrapeso(HQ.CW.x0, HQ.CW.x1, o.cw.y, HQ.CW.h, HQ.CW.z0, HQ.CW.z1));
  for (const c of o.xcabs || []) { const X = HQ.XCAB; put(X.z0, () => { cabina(c.x - X.w / 2, c.x + X.w / 2, c.y, X.h, X.z0, X.z1, c); const cy = c.y - X.h - 46; line3([c.x, cy, 780], [c.x, CAM.y - 2000, 780], 2, 'rgb(40,40,44)'); }); }
  /* las vigas entre los huecos exprés */
  if (n1 >= HQ.EXP) put(BZ - 30, () => { const yA = floorY(HQ.EXP), yB = Math.min(yA, CAM.y + 2000); for (const x of [-70, 70]) { if (yB > CAM.y - 2000) box3({ x0: x - 8, x1: x + 8, y0: CAM.y - 2000, y1: Math.min(yA, CAM.y + 2000), z0: 680, z1: 880 }, { front: [70, 74, 84], left: [50, 52, 60], right: [50, 52, 60] }); } });
  /* el agua: la superficie en tiras por profundidad (para que quien flota quede medio dentro) y la cara del corte */
  const Wt = o.water;
  if (Wt && Wt.level != null) { const L = Wt.level, X = n1 >= HQ.EXP && -L / HQ.FH >= HQ.EXP ? 210 : W2, N = 8;
    for (let i = 0; i < N; i++) { const za = lerp(BZ, FZ, i / N), zb = lerp(BZ, FZ, (i + 1) / N); put(zb - .5, () => { const P = poly3([[-X, L, za], [X, L, za], [X, L, zb], [-X, L, zb]]); if (!P) return; ctx.fillStyle = 'rgba(90,170,210,.55)'; ctx.fill(P);
        ctx.strokeStyle = 'rgba(230,250,255,.35)'; ctx.lineWidth = 1; for (let k = 0; k < 3; k++) { const zz = lerp(za, zb, (k + .5) / 3), xo = Math.sin(t * 2 + zz * .05 + k) * 20; line3([-X + 10 + xo, L - .5, zz], [-X / 3 + xo, L - .5, zz], 1, 'rgba(230,250,255,.4)'); } }); }
    put(FZ - 2, () => { const P = poly3([[-X, L, FZ], [X, L, FZ], [X, CAM.y + 4000, FZ], [-X, CAM.y + 4000, FZ]]); if (!P) return; const a = PJ(0, L, FZ), g = ctx.createLinearGradient(0, a[1], 0, a[1] + 900); g.addColorStop(0, 'rgba(70,200,235,.5)'); g.addColorStop(.4, 'rgba(30,130,190,.62)'); g.addColorStop(1, 'rgba(10,50,100,.85)'); ctx.fillStyle = g; ctx.fill(P);
      /* las ondas de luz (cáusticas) que bajan por el agua */ ctx.save(); ctx.clip(P); ctx.strokeStyle = 'rgba(180,250,255,.18)'; ctx.lineWidth = Math.max(1, 3 * PS(FZ)); for (let i = 0; i < 9; i++) { const x = lerp(-X, X, (i + .5) / 9) + Math.sin(t * .8 + i) * 20, b = PJ(x, L, FZ), q = PJ(x + Math.sin(t + i * 2) * 60, L + 600, FZ); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo((b[0] + q[0]) / 2 + Math.sin(t * 1.3 + i) * 20, (b[1] + q[1]) / 2, q[0], q[1]); ctx.stroke(); } ctx.restore();
      ctx.fillStyle = 'rgba(230,250,255,.7)'; ctx.fillRect(PJ(-X, L, FZ)[0], a[1] - 1, PJ(X, L, FZ)[0] - PJ(-X, L, FZ)[0], 2.5);
      for (let i = 0; i < 26; i++) { const u = (t * (.25 + hsh(i, 3) * .4) + hsh(i, 1)) % 1, x = lerp(-X + 10, X - 10, hsh(i, 2)), y = L + 20 + (1 - u) * 700, p = PJ(x + Math.sin(t * 3 + i) * 4, y, FZ - 3); if (y < L + 8) continue; ctx.strokeStyle = 'rgba(220,245,255,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p[0], p[1], (1.5 + hsh(i, 4) * 3) * PS(FZ), 0, TAU); ctx.stroke(); } }); }
  if (Wt && Wt.fall > .02) put(780, () => { const top = CAM.y - 2000, bot = Wt.level ?? CAM.y + 2000, k = Wt.fall;
    for (let i = 0; i < 18; i++) { const x = -60 + i * 7 + Math.sin(t * 9 + i) * 3, a = PJ(x, top, 780), b = PJ(x, bot, 780); ctx.strokeStyle = `rgba(${200 + (i % 3) * 18},${232 + (i % 2) * 10},255,${(.35 + .25 * hsh(i, 5)) * k})`; ctx.lineWidth = Math.max(1, (5 + hsh(i, 6) * 8) * PS(780)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (let i = 0; i < 40; i++) { const u = (t * 2.2 + hsh(i, 7)) % 1, x = -70 + hsh(i, 8) * 140, y = lerp(top, bot, u), p = PJ(x, y, 770); ctx.fillStyle = `rgba(255,255,255,${.6 * k})`; ctx.fillRect(p[0], p[1], 2.5 * PS(770), 10 * PS(770)); }
    if (Wt.level != null) { const p = PJ(0, Wt.level, 780); for (let i = 0; i < 16; i++) { const u = (t * 1.6 + hsh(i, 9)) % 1, a = hsh(i, 10) * PI; ctx.fillStyle = `rgba(240,250,255,${.7 * (1 - u) * k})`; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * u * 120 * PS(780) * (hsh(i, 11) < .5 ? -1 : 1), p[1] - Math.sin(a) * u * 60 * PS(780), (3 + 4 * (1 - u)) * PS(780), 0, TAU); ctx.fill(); } } });
  if (o.items) o.items(put, t);
  flush();
  /* la luz: oscuridad azul, emergencia roja que late; las lámparas y los indicadores encima */
  if (dark > .01) tint(mixc([255, 255, 255], [40, 44, 70], dark).map(Math.round).join(','), 1);
  if (red > .01) { const k = red * (.5 + .5 * Math.max(0, Math.sin(t * 5))); tint('255,60,50', .22 * k, 'screen'); }
  /* el agua se ilumina sola (las luces de la piscina): brillo turquesa en la superficie, por encima de la oscuridad */
  if (Wt && Wt.level != null) { const X = 130; for (let i = 0; i < 5; i++) { const p = PJ(lerp(-X, X, (i + .5) / 5), Wt.level + 170, FZ); if (Math.abs(p[1]) < 700) LGT(p[0], p[1], 120 * PS(FZ), '80,220,255', .25); } }
  if (o.fx) o.fx(t);
  lightsComp(0); lightsComp(1);
}

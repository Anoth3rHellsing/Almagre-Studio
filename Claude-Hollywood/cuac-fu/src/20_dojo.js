/* =====================================================================
   CUAC-FU · EL DOJO DE LA CASCADA (decorado vertical)
   Planta en cm (x a lo ancho, y hacia abajo, z en profundidad). El agua del estanque es y = 0.
     · la tarima (engawa): x -760…140, z 380…1300, arriba en y -45; tablas a lo largo de x, canto de madera y cimiento de piedra.
       el muñeco de madera en (-110, 820); la mesita baja en (-520, 640); la piedra de agua con el shishi-odoshi en (112, 430).
     · el dojo: pared del fondo en z 1300 (tres vanos: shoji, muro de barro con el pergamino y el perchero, shoji), pilares,
       alero de y -345 a z 1040 con su faldón de tejas, y un farolillo rojo en la esquina.
     · el estanque: delante de la tarima (z 100…380) y a su derecha (x 140…1150, hasta z 1880). Los postes de flor de ciruelo
       (los de Ramiro en x 470 y 494, z 900, arriba en y -190; los de los patitos más bajos), la roca plana bajo la cascada (670, 1700).
     · el acantilado en z 1880 (x -1400…1700, de y 60 a -2200) y la cascada en x 515…825 desde y -2050.
     · arriba: el pino del borde, el cielo, el sol que sale por la derecha y las montañas a la tinta (z 60000).
   drawDojo(t, o): sun 0 (alba) … 1 (mañana), items(put), split {open, close} (la cascada que se parte), dummy {rot, shake},
   peg {coat, hat} (lo que cuelga del perchero), rings [[t0, x, z, amp]], spray [[t0, x, y, z, n]], noFall, fx() encima.
   ===================================================================== */
const DJ = { DX0: -760, DX1: 140, DZ0: 380, DZ1: 1300, DY: -45, WALL: 300, EZ: 1040, FX0: 515, FX1: 825, FZ: 1860, FTOP: -2050, CZ: 1880, CX0: -1400, CX1: 1700, CTOP: -2200,
  RAMP: [[470, 900], [494, 900]], RTOP: -190, ROCK: [670, 1700, -14], DUMMY: [-110, 820], TABLE: [-520, 640], SHISHI: [112, 430], PEG: [-380, -300], SCROLL: [-200, 56] };
/* postes de flor de ciruelo: [x, z, alto (arriba en y), grosor] */
const DJ_POSTS = [[470, 900, -190, 12], [494, 900, -190, 12], [418, 860, -78, 10], [548, 930, -66, 10], [592, 870, -52, 10], [300, 960, -120, 11], [420, 1010, -150, 11],
  [560, 1060, -110, 11], [700, 1000, -140, 12], [760, 1110, -90, 11], [380, 1140, -60, 10], [520, 780, -40, 10], [240, 820, -30, 9]];
const KD = {};
/* ---------- el reloj de los efectos: la cámara lenta frena el agua, los pétalos y la niebla, no la coreografía ---------- */
const KF_SLOW = [[.25, 2.4, .22], [39.15, 40.7, .18]];   // [desde, hasta, ritmo]
function kfClock(t) { let e = t; for (const [a, b, r] of KF_SLOW) { if (t > a) e -= (Math.min(t, b) - a) * (1 - r); } return e; }
const kfFr = x => x - Math.floor(x);
const kfSlow = t => { for (const [a, b] of KF_SLOW) if (t > a && t < b) return clamp(Math.min(t - a, b - t) / .25); return 0; };
/* ---------- pintar (una vez) ---------- */
function dojoPaint() {
  const r = mulberry32(2024);
  /* la tarima: tablas pulidas a lo largo de x, clavos en las vigas, brillo del pulido */
  KD.deck = matWood(900, 920, { plank: 15, c: [170, 120, 76], seed: 3, gap: 1.1, scratch: 90, nk: 2 });
  { const g = KD.deck.g; for (let x = 45; x < 900; x += 90) for (let y = 7; y < 920; y += 15) { g.fillStyle = 'rgba(40,26,18,.55)'; g.fillRect(x, y, 1.4, 1.4); }
    const gr = g.createLinearGradient(0, 0, 0, 920); gr.addColorStop(0, 'rgba(255,240,210,.18)'); gr.addColorStop(.5, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(0, 0, 900, 920);
    for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(90,60,40,${.05 + r() * .06})`; g.beginPath(); g.ellipse(r() * 900, r() * 920, 30 + r() * 60, 6 + r() * 8, 0, 0, TAU); g.fill(); } texShade(KD.deck, '150,120,120', .18); }
  KD.fascia = matWood(900, 45, { plank: 45, c: [118, 78, 50], seed: 5 });
  /* el cimiento: piedras redondeadas con musgo y la línea del agua */
  KD.found = (() => { const T = tex(2050, 70, 1), g = T.g; g.fillStyle = 'rgb(70,72,70)'; g.fillRect(0, 0, 2050, 70);
    for (let x = 0; x < 2050;) { const w = 30 + r() * 46, h = 26 + r() * 30, y = 70 - h - r() * 10; wcWash(g, ellP(x + w / 2, y + h / 2, w / 2, h / 2, 16), shc([132, 130, 124], (r() - .5) * .3), .9, { seed: x, amt: 2, reserve: false, mode: 'source-over' });
      g.fillStyle = 'rgba(80,120,60,.55)'; g.beginPath(); g.ellipse(x + w / 2, y + 4, w * .4, 4, 0, 0, TAU); g.fill(); x += w - 4; }
    g.fillStyle = 'rgba(20,40,40,.4)'; g.fillRect(0, 56, 2050, 14); return T; })();
  /* la pared del fondo: tres vanos (shoji, muro de barro, shoji), dintel, travesaño calado y zócalo de madera */
  KD.wall = (() => { const T = tex(900, 300, 1.4), g = T.g, wood = 'rgb(96,64,42)';
    const shoji = (x0, x1) => { const lit = g.createRadialGradient((x0 + x1) / 2, 150, 10, (x0 + x1) / 2, 150, 220); lit.addColorStop(0, 'rgb(255,242,214)'); lit.addColorStop(1, 'rgb(232,214,182)'); g.fillStyle = lit; g.fillRect(x0, 56, x1 - x0, 204);
      /* la sombra de un bonsái dentro, sobre el papel */
      if (x0 > 500) { g.fillStyle = 'rgba(120,96,80,.22)'; g.beginPath(); g.moveTo(x0 + 120, 250); g.quadraticCurveTo(x0 + 110, 200, x0 + 140, 170); g.quadraticCurveTo(x0 + 160, 150, x0 + 130, 130); g.lineTo(x0 + 136, 128); g.quadraticCurveTo(x0 + 170, 150, x0 + 148, 176); g.quadraticCurveTo(x0 + 124, 206, x0 + 132, 250); g.fill();
        for (const [cx, cy, rx] of [[x0 + 120, 130, 40], [x0 + 170, 160, 32], [x0 + 100, 176, 26]]) { g.beginPath(); g.ellipse(cx, cy, rx, rx * .4, 0, 0, TAU); g.fill(); } }
      const pw = (x1 - x0) / 2; for (let k = 0; k < 2; k++) { const px = x0 + k * pw; g.strokeStyle = 'rgb(150,112,74)'; g.lineWidth = 5; g.strokeRect(px + 2.5, 58.5, pw - 5, 199);
        g.lineWidth = 1.3; g.strokeStyle = 'rgba(130,96,64,.9)'; for (let x = px + pw / 6; x < px + pw - 4; x += pw / 6) { g.beginPath(); g.moveTo(x, 60); g.lineTo(x, 256); g.stroke(); } for (let y = 60 + 196 / 7; y < 255; y += 196 / 7) { g.beginPath(); g.moveTo(px + 4, y); g.lineTo(px + pw - 4, y); g.stroke(); }
        if (k === 1 && x0 < 100) { const tx = px + pw / 6 * 2 + 3, ty = 60 + 196 / 7 * 4 + 3; g.fillStyle = 'rgb(250,206,214)'; for (let a = 0; a < 5; a++) { g.beginPath(); g.ellipse(tx + 11 + Math.cos(a * 1.2566) * 6, ty + 12 + Math.sin(a * 1.2566) * 6, 4.4, 3, a * 1.2566, 0, TAU); g.fill(); } g.fillStyle = 'rgb(230,150,90)'; g.beginPath(); g.arc(tx + 11, ty + 12, 1.8, 0, TAU); g.fill(); } } };
    g.fillStyle = 'rgb(84,58,40)'; g.fillRect(0, 0, 900, 300);
    shoji(0, 330); shoji(660, 900);
    /* el muro de barro: ocre con paja picada */
    g.fillStyle = 'rgb(196,160,108)'; g.fillRect(330, 56, 330, 204); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < .5 ? '140,100,60' : '240,214,160'},${.25 + r() * .3})`; const x = 330 + r() * 330, y = 56 + r() * 204, a = r() * PI; g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-2, -.3, 4 + r() * 3, .7); g.restore(); }
    wcWash(g, rectP(332, 58, 326, 200), [180, 140, 96], .3, { seed: 3, reserve: false, amt: 4 });
    /* travesaño calado (ramma): olas talladas */
    g.fillStyle = 'rgb(70,46,30)'; g.fillRect(0, 0, 900, 40); for (let x = 6; x < 900; x += 36) { g.strokeStyle = 'rgba(200,160,110,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(x + 18, 32, 14, PI, TAU); g.stroke(); g.beginPath(); g.arc(x + 18, 32, 8, PI, TAU); g.stroke(); }
    g.fillStyle = wood; g.fillRect(0, 40, 900, 16); woodGrain(g, 0, 40, 900, 16, [104, 70, 46], r, { gap: 2 });
    woodGrain(g, 0, 260, 900, 40, [110, 74, 48], r, { gap: 3 }); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 260, 900, 2); g.fillRect(0, 56, 900, 2);
    wcTex(g, T.c.width, T.c.height, .22, .16); texShade(T, '160,130,140', .12);
    /* el uso: la sombra bajo el travesaño, el zócalo rozado por los pies y las rodillas, y el polvo en el canto del dintel */
    return texDesgaste(T, { seed: 2025, ao: [16, 6, 0, 0], aoA: .35, col: [60, 36, 30], rozaduras: { y: 262, h: 34, n: 90 } }); })();
  /* el pergamino colgado: brocado, papel, un ensō de un trazo, una huella de pato y el sello rojo */
  KD.scroll = (() => { const T = tex(56, 176, 4), g = T.g; g.fillStyle = 'rgb(46,70,64)'; g.fillRect(0, 0, 56, 176); for (let y = 2; y < 176; y += 5) for (let x = 2; x < 56; x += 5) { g.fillStyle = 'rgba(200,170,90,.35)'; g.fillRect(x + (y % 10 ? 2 : 0), y, 1.2, 1.2); }
    g.fillStyle = 'rgb(236,226,200)'; g.fillRect(6, 22, 44, 128); wcWash(g, rectP(6, 22, 44, 128), [220, 200, 160], .25, { seed: 9, reserve: false, amt: .8 });
    g.lineCap = 'round'; for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(24,20,22,${.85 - k * .08})`; g.lineWidth = 4.2 - k * .4; g.beginPath(); g.arc(28, 66, 13 + k * .25, -1.2 + k * .02, 4.3 - k * .05); g.stroke(); }
    for (let i = 0; i < 40; i++) { const a = -1.2 + r() * 5.4; g.fillStyle = 'rgba(236,226,200,.8)'; g.fillRect(28 + Math.cos(a) * (13 + r() * 2.5), 66 + Math.sin(a) * (13 + r() * 2.5), .8, .8); }
    g.fillStyle = 'rgba(24,20,22,.9)'; const fp = (x, y, s) => { g.beginPath(); g.moveTo(x, y + 6 * s); for (const a of [-.55, 0, .55]) { g.lineTo(x + Math.sin(a) * 7 * s, y - Math.cos(a) * 7 * s); g.lineTo(x + Math.sin(a + .25) * 2 * s, y - Math.cos(a + .25) * 2 * s); } g.closePath(); g.fill(); };
    fp(24, 112, 1); fp(32, 124, .9);
    g.fillStyle = 'rgb(200,40,40)'; g.fillRect(38, 136, 7, 7); g.fillStyle = 'rgb(236,226,200)'; g.fillRect(39.5, 138, 4, 1); g.fillRect(41, 137.5, 1, 4);
    g.fillStyle = 'rgb(30,22,20)'; g.fillRect(0, 0, 56, 4); g.fillRect(-2, 170, 60, 6); return T; })();
  /* el alero: cabios oscuros vistos desde abajo; el faldón de tejas redondas y las tejas del tejado */
  KD.eave = (() => { const T = tex(900, 260, 1), g = T.g; g.fillStyle = 'rgb(58,40,30)'; g.fillRect(0, 0, 900, 260); for (let x = 4; x < 900; x += 22) { woodGrain(g, x, 0, 9, 260, [92, 62, 42], r, { gap: 3, knots: false }); g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x + 9, 0, 3, 260); } return T; })();
  KD.tileEnd = (() => { const T = tex(900, 24, 2), g = T.g; g.fillStyle = 'rgb(60,62,66)'; g.fillRect(0, 0, 900, 24); for (let x = 0; x < 900; x += 18) { g.fillStyle = 'rgb(92,94,100)'; g.beginPath(); g.arc(x + 9, 12, 8, 0, TAU); g.fill(); g.strokeStyle = 'rgba(30,30,34,.8)'; g.lineWidth = 1; g.stroke(); g.fillStyle = 'rgba(40,40,44,.7)'; g.beginPath(); g.arc(x + 9, 12, 3.4, 0, TAU); g.fill(); } return T; })();
  KD.roof = (() => { const T = tex(900, 420, 1), g = T.g; g.fillStyle = 'rgb(70,72,78)'; g.fillRect(0, 0, 900, 420); for (let x = 0; x < 900; x += 18) { const gr = g.createLinearGradient(x, 0, x + 18, 0); gr.addColorStop(0, 'rgb(58,60,66)'); gr.addColorStop(.5, 'rgb(112,114,120)'); gr.addColorStop(1, 'rgb(50,52,58)'); g.fillStyle = gr; g.fillRect(x + 2, 0, 14, 420); }
    for (let y = 0; y < 420; y += 30) { g.fillStyle = 'rgba(20,20,24,.35)'; g.fillRect(0, y, 900, 2); } for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(110,140,80,.35)'; g.beginPath(); g.ellipse(r() * 900, 300 + r() * 120, 8 + r() * 14, 3, 0, 0, TAU); g.fill(); } return T; })();
  KD.pillar = (() => { const T = tex(24, 300, 2), g = T.g; g.fillStyle = 'rgb(92,60,40)'; g.fillRect(0, 0, 24, 300); for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(${r() < .6 ? '50,30,20' : '200,160,120'},.25)`; g.lineWidth = .6; g.beginPath(); const x = 2 + r() * 20; g.moveTo(x, 0); for (let y = 0; y < 300; y += 10) g.lineTo(x + N2(y * .02, i) * 2, y); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(16, 0, 8, 300); g.fillStyle = 'rgba(255,230,190,.12)'; g.fillRect(2, 0, 4, 300); return T; })();
  /* el poste del estanque: madera vieja, musgo y la parte mojada */
  KD.post = (() => { const T = tex(20, 260, 3), g = T.g; g.fillStyle = 'rgb(110,92,74)'; g.fillRect(0, 0, 20, 260); for (let i = 0; i < 7; i++) { g.strokeStyle = 'rgba(60,44,30,.35)'; g.lineWidth = .5; const x = 2 + r() * 16; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y < 260; y += 8) g.lineTo(x + N2(y * .03, i) * 1.5, y); g.stroke(); }
    const gr = g.createLinearGradient(0, 180, 0, 260); gr.addColorStop(0, 'rgba(40,50,40,0)'); gr.addColorStop(1, 'rgba(30,46,36,.8)'); g.fillStyle = gr; g.fillRect(0, 180, 20, 80);
    for (let i = 0; i < 10; i++) { g.fillStyle = 'rgba(96,140,64,.6)'; g.beginPath(); g.ellipse(r() * 20, 200 + r() * 50, 2 + r() * 3, 1.4, 0, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(13, 0, 7, 260); return T; })();
  /* el acantilado: bloques de roca, estratos, grietas, musgo en las repisas, helechos, azaleas y la zona mojada de la cascada */
  KD.cliff = (() => { const w = DJ.CX1 - DJ.CX0, h = 2260, T = tex(w, h, .42), g = T.g;
    g.fillStyle = 'rgb(92,88,84)'; g.fillRect(0, 0, w, h);
    /* manchas grandes de luz y sombra para romper la cuadrícula */
    for (let i = 0; i < 40; i++) wcWash(g, ellP(r() * w, r() * h, 150 + r() * 400, 100 + r() * 300, 18), r() < .5 ? [70, 66, 64] : [140, 132, 120], .35, { seed: i, reserve: false, mode: 'source-over', amt: 30, f: .01, step: 30, edge: false });
    for (let y = 0; y < h;) { const bh = 70 + r() * 170; for (let x = -r() * 160; x < w;) { const bw = 60 + r() * 260, yy = y + (r() - .5) * 40, hh = bh * (.7 + r() * .6), c = shc([120, 114, 106], (r() - .5) * .45 - y / h * .12);
        const pts = [[x + r() * 20, yy + r() * 24], [x + bw * (.3 + r() * .4), yy - r() * 20], [x + bw - r() * 20, yy + r() * 30], [x + bw + r() * 10, yy + hh - r() * 30], [x + bw * (.4 + r() * .3), yy + hh + r() * 20], [x - r() * 10, yy + hh - r() * 20]];
        wcWash(g, pts, c, .8, { seed: x + y, amt: 9, reserve: false, mode: 'source-over', edgeA: .45, edgeW: 2.2, bloom: r() < .3 ? [150, 140, 126] : null });
        g.fillStyle = 'rgba(230,224,210,.18)'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]); g.lineTo(pts[2][0], pts[2][1]); g.lineTo(pts[2][0], pts[2][1] + 8); g.lineTo(pts[0][0], pts[0][1] + 8); g.fill();
        if (r() < .55) wcInk(g, [[x + bw * .3, yy + 4], [x + bw * .36 + r() * 30, yy + hh * .5], [x + bw * .25 + r() * 20, yy + hh - 4]], 1.8, .55, x + y, .3);
        x += bw * (.75 + r() * .2); } y += bh * .8;
      /* chorretones oscuros que bajan desde la repisa */
      for (let k = 0; k < 4; k++) { const x = r() * w, L = 80 + r() * 300, gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, 'rgba(40,40,40,.3)'); gr.addColorStop(1, 'rgba(40,40,40,0)'); g.fillStyle = gr; g.fillRect(x, y, 6 + r() * 20, L); }
      /* repisa con musgo, helechos y alguna azalea */
      for (let x = 0; x < w; x += 24 + r() * 40) { if (r() < .45) continue; const mw = 20 + r() * 60; wcWash(g, ellP(x, y + 2, mw, 8 + r() * 6, 12), [70 + r() * 30, 118 + r() * 30, 58], .85, { seed: x * y, reserve: false, mode: 'source-over', amt: 3, bloom: [150, 190, 80] });
        if (r() < .3) for (let k = 0; k < 7; k++) { const a = -PI / 2 + (k - 3) * .38, L = 18 + r() * 22; g.strokeStyle = 'rgba(60,110,50,.85)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L * .6, y + Math.sin(a) * L * .8, x + Math.cos(a) * L, y + Math.sin(a) * L * .5 + 6); g.stroke(); }
        if (r() < .12) for (let k = 0; k < 14; k++) { g.fillStyle = `rgba(${230 + r() * 25},${110 + r() * 50},${150 + r() * 40},.9)`; g.beginPath(); g.arc(x + (r() - .5) * 30, y - 4 - r() * 14, 2.4 + r() * 2, 0, TAU); g.fill(); } }
      /* lianas que cuelgan */
      for (let x = 0; x < w; x += 200 + r() * 300) { if (r() < .5) continue; const L = 60 + r() * 160; g.strokeStyle = 'rgba(60,96,52,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); for (let k = 0; k <= L; k += 10) g.lineTo(x + Math.sin(k * .05 + x) * 6, y + k); g.stroke(); for (let k = 10; k < L; k += 12) { g.fillStyle = 'rgba(80,130,60,.8)'; g.beginPath(); g.ellipse(x + Math.sin(k * .05 + x) * 6 + 4, y + k, 4, 2, .5, 0, TAU); g.fill(); } } }
    /* la zona mojada detrás y alrededor de la cascada: oscura, brillante, con musgo intenso */
    const fx0 = DJ.FX0 - DJ.CX0, fx1 = DJ.FX1 - DJ.CX0;
    const wet = g.createLinearGradient(fx0 - 160, 0, fx1 + 160, 0); wet.addColorStop(0, 'rgba(20,26,30,0)'); wet.addColorStop(.25, 'rgba(20,26,30,.55)'); wet.addColorStop(.75, 'rgba(20,26,30,.55)'); wet.addColorStop(1, 'rgba(20,26,30,0)');
    g.fillStyle = wet; g.fillRect(fx0 - 160, 0, fx1 - fx0 + 320, h);
    for (let i = 0; i < 60; i++) { const x = fx0 - 140 + r() * (fx1 - fx0 + 280), y = r() * h; g.strokeStyle = 'rgba(220,236,240,.25)'; g.lineWidth = 1 + r() * 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 4, y + 30 + r() * 90); g.stroke(); }
    for (let i = 0; i < 26; i++) wcWash(g, ellP(fx0 - 150 + (i % 2) * (fx1 - fx0 + 300) + (r() - .5) * 90, r() * h, 20 + r() * 30, 30 + r() * 60, 12), [60, 120, 70], .7, { seed: i * 7, reserve: false, mode: 'source-over', amt: 4 });
    /* detrás del agua: el ensō tallado en la roca, que solo se ve cuando la cascada se parte */
    g.save(); g.translate((fx0 + fx1) / 2, 1560); wcWash(g, ellP(0, 0, 170, 190, 30), [150, 146, 136], .9, { seed: 5, reserve: false, mode: 'source-over', amt: 8 }); g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(24,24,28,${.85 - k * .1})`; g.lineWidth = 34 - k * 4; g.beginPath(); g.arc(0, 0, 120, -1.1, 4.4 - k * .05); g.stroke(); }
    g.strokeStyle = 'rgba(230,240,240,.45)'; g.lineWidth = 4; g.beginPath(); g.arc(-5, -6, 120, -1.1, 4.3); g.stroke(); g.restore();
    /* el borde de arriba: hierba y raíces */
    for (let x = 0; x < w; x += 6) { g.strokeStyle = `rgba(${60 + r() * 40},${110 + r() * 40},50,.9)`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 64); g.lineTo(x + (r() - .5) * 8, 30 + r() * 30); g.stroke(); }
    g.clearRect(0, 0, w, 40); wcTex(g, T.c.width, T.c.height, .35, .2); texShade(T, '130,130,160', .2); return T; })();
  /* la cascada: hebras verticales que se repiten (se desplazan con el tiempo) */
  KD.fall = (() => { const c = mk(64, 512), g = c.getContext('2d'); for (let i = 0; i < 70; i++) { const x = r() * 64, y = r() * 512, L = 40 + r() * 220, w = .6 + r() * 2.4, a = .15 + r() * .5;
      for (const yy of [y, y - 512, y + 512]) { const gr = g.createLinearGradient(0, yy, 0, yy + L); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.4, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x, yy, w, L); } } return c; })();
  /* las montañas a la tinta, en capas con niebla (al alba y por la mañana) */
  const mtn = (pal) => { const S = spr([-60000, -32000, 60000, 0], .02), g = S.g, rr = mulberry32(77);
    for (let L = 0; L < 5; L++) { const base = -2500 + L * 900, hh = 26000 - L * 4600, col = mixc(pal[0], pal[1], L / 4), pk = [];
      for (let k = 0; k < 7; k++) pk.push([-60000 + rr() * 120000, (.35 + rr() * .65) * hh, 4000 + rr() * 9000]);
      const pts = [[-60000, 0]]; for (let x = -60000; x <= 60000; x += 400) { let y = 0; for (const [p, ph, wd] of pk) y = Math.max(y, ph * Math.exp(-Math.pow(Math.abs(x - p), .85) / Math.pow(wd, .85))); y += FBM(x * .0003 + L, L) * 900 + 600; pts.push([x, base - y]); } pts.push([60000, 0]);
      const tmp = mk(S.c.width, S.c.height), tg = tmp.getContext('2d'); tg.setTransform(S.d, 0, 0, S.d, 60000 * S.d, 32000 * S.d);
      wcWash(tg, pts, col, .95, { seed: L * 9, reserve: false, mode: 'source-over', amt: 60, f: .002, step: 300, edgeA: .55, edgeW: 80 });
      /* trazos de textura (cun) en las laderas */
      tg.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 260; i++) { const x = -60000 + rr() * 120000, y = base - rr() * hh; tg.strokeStyle = cssc(shc(col, -.25), .25); tg.lineWidth = 60 + rr() * 80; tg.beginPath(); tg.moveTo(x, y); tg.lineTo(x + 300 + rr() * 900, y + 900 + rr() * 1600); tg.stroke(); }
      /* la niebla: se borra hacia abajo */
      tg.globalCompositeOperation = 'destination-out'; const fg = tg.createLinearGradient(0, base - hh * .45, 0, base + 400); fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(0,0,0,.92)'); tg.fillStyle = fg; tg.fillRect(-60000, base - hh, 120000, hh + 3000);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tmp, 0, 0); g.restore(); }
    return S; };
  KD.mtn = [mtn([[156, 140, 178], [96, 80, 120]]), mtn([[150, 168, 190], [70, 90, 112]])];
  /* nubes: jirones pintados */
  KD.clouds = [0, 1, 2].map(i => { const S = spr([-3000, -700, 3000, 300], .1), g = S.g, rr = mulberry32(300 + i);
    for (let k = 0; k < 9; k++) { const x = (rr() - .5) * 4200, y = (rr() - .5) * 300; wcWash(g, ellP(x, y, 600 + rr() * 900, 120 + rr() * 140, 20), [255, 255, 255], .6, { seed: k + i * 10, reserve: false, mode: 'source-over', amt: 50, f: .004, step: 120, edge: false }); } return S; });
  /* el cerezo de la orilla: tronco a la tinta, ramas y nubes de flor */
  KD.sakura = (() => { const S = spr([-300, -660, 300, 10], 1.1), g = S.g, rr = mulberry32(55), br = [];
    const branch = (x, y, a, L, w, d) => { const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; br.push([x2, y2, d]);
      g.fillStyle = 'rgb(54,40,40)'; g.beginPath(); const n = [-Math.sin(a), Math.cos(a)]; g.moveTo(x + n[0] * w, y + n[1] * w); g.quadraticCurveTo((x + x2) / 2 + n[0] * w * .6 + (rr() - .5) * 10, (y + y2) / 2, x2 + n[0] * w * .55, y2 + n[1] * w * .55); g.lineTo(x2 - n[0] * w * .55, y2 - n[1] * w * .55); g.quadraticCurveTo((x + x2) / 2 - n[0] * w * .6, (y + y2) / 2, x - n[0] * w, y - n[1] * w); g.fill();
      if (d < 5) for (let k = 0; k < 2 + (d < 2); k++) branch(x2, y2, a + (rr() - .5) * 1.3 - (a + PI / 2) * .12, L * (.62 + rr() * .2), w * .6, d + 1); };
    branch(0, 0, -PI / 2 - .12, 210, 20, 0);
    for (const [x, y, d] of br) if (d >= 3) for (let k = 0; k < 4; k++) wcWash(g, ellP(x + (rr() - .5) * 40, y + (rr() - .5) * 30, 26 + rr() * 30, 18 + rr() * 20, 14), rr() < .5 ? [246, 190, 206] : [252, 216, 226], .7, { seed: x + k, reserve: false, mode: 'source-over', amt: 5, bloom: [255, 240, 244] });
    for (let i = 0; i < 500; i++) { const [x, y] = br[(rr() * br.length) | 0]; g.fillStyle = `rgba(${240 + rr() * 15},${170 + rr() * 60},${190 + rr() * 40},.9)`; g.beginPath(); g.arc(x + (rr() - .5) * 70, y + (rr() - .5) * 50, 1.6 + rr() * 2.2, 0, TAU); g.fill(); }
    return S; })();
  /* el pino del borde del acantilado */
  KD.pine = (() => { const S = spr([-260, -320, 260, 20], .9), g = S.g, rr = mulberry32(8);
    g.strokeStyle = 'rgb(46,36,32)'; g.lineCap = 'round'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-40, -80, 60, -120, 20, -200); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(10, -110); g.quadraticCurveTo(90, -130, 170, -110); g.stroke(); g.beginPath(); g.moveTo(-6, -60); g.quadraticCurveTo(-90, -70, -170, -40); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(24, -190); g.quadraticCurveTo(-40, -230, -110, -210); g.stroke();
    for (const [x, y, w] of [[170, -118, 90], [-170, -50, 96], [-110, -218, 80], [30, -240, 76], [80, -150, 60], [-60, -120, 64]]) for (let k = 0; k < 3; k++) wcWash(g, ellP(x + (rr() - .5) * 20, y - k * 10, w - k * 14, 20 - k * 3, 16), [40 + k * 14, 74 + k * 16, 52], .85, { seed: x + k, reserve: false, mode: 'source-over', amt: 5 });
    return S; })();
  /* rocas de la orilla y la roca plana bajo la cascada */
  KD.rocks = [0, 1, 2, 3].map(i => { const rr = mulberry32(90 + i), w = 70 + rr() * 70, h = 40 + rr() * 50, S = spr([-w - 10, -h - 10, w + 10, 12], 1.2), g = S.g;
    const pts = []; for (let k = 0; k <= 16; k++) { const a = PI + k / 16 * PI; pts.push([Math.cos(a) * w * (.9 + rr() * .15), Math.sin(a) * h * (.85 + rr() * .2)]); } pts.push([w, 10], [-w, 10]);
    wcWash(g, pts, [118, 116, 110], .95, { seed: i, reserve: false, mode: 'source-over', amt: 3, bloom: [150, 150, 140] }); wcWash(g, ellP(-w * .1, -h * .8, w * .6, h * .22, 14), [84, 128, 62], .8, { seed: i + 4, reserve: false, mode: 'source-over', amt: 3 });
    g.fillStyle = 'rgba(20,30,30,.35)'; g.fillRect(-w, 0, w * 2, 12); return S; });
  KD.flat = (() => { const S = spr([-100, -30, 100, 30], 2), g = S.g; wcWash(g, ellP(0, 0, 92, 22, 24), [104, 104, 100], .95, { seed: 3, reserve: false, mode: 'source-over', amt: 2 }); wcWash(g, ellP(0, -8, 80, 10, 20), [150, 150, 144], .8, { seed: 4, reserve: false, mode: 'source-over', amt: 2 });
    g.fillStyle = 'rgba(40,90,60,.5)'; g.beginPath(); g.ellipse(-40, 6, 30, 6, 0, 0, TAU); g.fill(); return S; })();
}
/* ---------- piezas vivas ---------- */
/* el cielo en pantalla: degradado del alba a la mañana, el sol con su halo, nubes y las montañas (bill muy lejos) */
const kfMix3 = (a, b, u) => mixc(a, b, clamp(u));
function kfSky(t, sun) {
  const hz = PJ(0, 0, 1e7)[1], top = -500, a = clamp(sun);
  const c0 = kfMix3([58, 64, 120], [104, 156, 214], a), c1 = kfMix3([226, 140, 150], [200, 222, 236], a), c2 = kfMix3([255, 196, 140], [252, 238, 210], a);
  const gr = ctx.createLinearGradient(0, Math.min(top, hz - 900), 0, hz + 40); gr.addColorStop(0, cssc(c0)); gr.addColorStop(.62, cssc(c1)); gr.addColorStop(1, cssc(c2));
  ctx.fillStyle = gr; ctx.fillRect(-SW, -600, SW * 2, 1200);
  /* el sol: sube y se aclara */
  const sp = PJ(lerp(9000, 4000, a), lerp(-1200, -14000, a), 60000), sr = 1400 * PS(60000);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const sg = ctx.createRadialGradient(sp[0], sp[1], 0, sp[0], sp[1], sr * 9); sg.addColorStop(0, cssc(kfMix3([255, 210, 150], [255, 250, 230], a), .9)); sg.addColorStop(.12, cssc(kfMix3([255, 170, 120], [255, 240, 200], a), .45)); sg.addColorStop(1, 'rgba(255,200,150,0)');
  ctx.fillStyle = sg; ctx.fillRect(sp[0] - sr * 9, sp[1] - sr * 9, sr * 18, sr * 18); ctx.fillStyle = cssc(kfMix3([255, 228, 190], [255, 252, 240], a)); ctx.beginPath(); ctx.arc(sp[0], sp[1], sr, 0, TAU); ctx.fill(); ctx.restore();
  /* nubes que pasan (en el avance rápido corren) */
  const st = kfSkyT(t);
  for (let i = 0; i < 5; i++) { const x = ((hsh(i, 3) * 120000 + st * (300 + hsh(i, 4) * 300)) % 120000) - 60000, y = -6000 - hsh(i, 5) * 20000; ctx.globalAlpha = .55 * (1 - .4 * a); bill(KD.clouds[i % 3], x, y, 59000); ctx.globalAlpha = 1;
    if (a < .6) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .35 * (1 - a); bill(KD.clouds[i % 3], x, y, 59000); ctx.restore(); } }
  /* las montañas, alba y mañana fundidas */
  bill(KD.mtn[0], 0, 0, 60000, { a: 1 - a }); if (a > .01) bill(KD.mtn[1], 0, 0, 60000, { a });
  return sp;
}
/* el tiempo del cielo: en el avance rápido de los postes corre cuarenta veces más */
function kfSkyT(t) { const a = 15.6, b = 20.4; return t + Math.max(0, Math.min(t, b) - a) * 40; }
/* el acantilado y la cascada (se parte de abajo arriba y se vuelve a cerrar de arriba abajo) */
function kfFallGap(yw, sp) { if (!sp) return 0; const H_ = -DJ.FTOP, u = (-yw) / H_, o = clamp(sp.open ?? 0), c = clamp(sp.close ?? 0);
  const front = o * 1.25 - u * 1.1, closeF = (1 - c) * 1.3 - (1 - u) * .2; return 150 * sm(clamp(front * 3)) * sm(clamp(closeF * 3)) * (1 - .25 * Math.sin(u * PI)); }
function kfWaterfall(t, sp) {
  const e = kfClock(t), a = PJ(DJ.FX0, DJ.FTOP, DJ.FZ), b = PJ(DJ.FX1, 0, DJ.FZ), s = PS(DJ.FZ), xc = (DJ.FX0 + DJ.FX1) / 2;
  if (b[1] < -520 || a[1] > 520 || b[0] < -SW / 2 - 200 || a[0] > SW / 2 + 200) return;
  const pat = ctx.createPattern(KD.fall, 'repeat'), sc = 220 * s / 64; pat.setTransform(new DOMMatrix([sc / 1, 0, 0, sc * 1.3, a[0], a[1] + (e * 520 * s) % (512 * sc * 1.3)]));
  const n = 60, y0 = Math.max(a[1], -520), y1 = Math.min(b[1], 520); if (y1 <= y0) return;
  const Ls = [], Rs = []; let open = false;
  for (let i = 0; i <= n; i++) { const Y = lerp(y0, y1, i / n), yw = CAM.y + (Y - CAM.ty) / s, g = kfFallGap(yw, sp), bul = g * .45 + Math.max(0, -yw < 300 ? (300 + yw) / 300 : 0) * 30; if (g > 1) open = true;
    Ls.push([PJ(DJ.FX0 - bul, 0, DJ.FZ)[0], PJ(xc - g, 0, DJ.FZ)[0], Y]); Rs.push([PJ(xc + g, 0, DJ.FZ)[0], PJ(DJ.FX1 + bul, 0, DJ.FZ)[0], Y]); }
  const shape = (A_, B_) => { const P = new Path2D(); P.moveTo(A_[0][0], A_[0][2]); for (const q of A_) P.lineTo(q[0], q[2]); for (let i = B_.length - 1; i >= 0; i--) P.lineTo(B_[i][1], B_[i][2]); P.closePath(); return P; };
  const parts = open ? [shape(Ls, Ls), shape(Rs, Rs)] : [shape(Ls, Rs)];
  const gx0 = PJ(DJ.FX0, 0, DJ.FZ)[0], gx1 = PJ(DJ.FX1, 0, DJ.FZ)[0], gr = ctx.createLinearGradient(gx0, 0, gx1, 0);
  gr.addColorStop(0, 'rgba(150,176,186,.78)'); gr.addColorStop(.18, 'rgba(226,240,246,.9)'); gr.addColorStop(.42, 'rgba(196,220,230,.86)'); gr.addColorStop(.62, 'rgba(244,250,252,.94)'); gr.addColorStop(.85, 'rgba(200,222,232,.88)'); gr.addColorStop(1, 'rgba(140,166,178,.78)');
  for (const P of parts) { ctx.fillStyle = gr; ctx.fill(P); ctx.save(); ctx.clip(P);
    /* cuerdas de agua más claras que bajan a distinto ritmo */
    for (let k = 0; k < 9; k++) { const x = lerp(gx0, gx1, (k + .5) / 9 + Math.sin(e * .7 + k) * .01), w = (gx1 - gx0) * (.03 + hsh(k, 2) * .04); ctx.fillStyle = `rgba(255,255,255,${.12 + hsh(k, 3) * .18})`; ctx.fillRect(x - w / 2, y0, w, y1 - y0); }
    ctx.fillStyle = pat; ctx.fillRect(gx0 - 200 * s, y0, gx1 - gx0 + 400 * s, y1 - y0);
    ctx.restore(); if (open) { ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2.4 * s; ctx.stroke(P); } }
  /* el labio de arriba: el agua se curva al caer */
  const lp = PJ(DJ.FX0 - 10, DJ.FTOP - 18, DJ.FZ - 30), lq = PJ(DJ.FX1 + 10, DJ.FTOP + 10, DJ.FZ - 30); ctx.fillStyle = 'rgba(220,236,240,.9)'; ctx.beginPath(); ctx.ellipse((lp[0] + lq[0]) / 2, lq[1], (lq[0] - lp[0]) / 2, Math.max(1, (lq[1] - lp[1]) / 2), 0, PI, TAU); ctx.fill();
}
/* la espuma al pie de la cascada y la niebla que sube (función del tiempo) */
function kfFoam(t, k = 1) { const e = kfClock(t), xc = (DJ.FX0 + DJ.FX1) / 2, z = DJ.FZ - 40;
  for (let i = 0; i < 26; i++) { const ph = kfFr(e * (.8 + hsh(i, 1) * .6) + hsh(i, 2)), x = xc + (hsh(i, 3) - .5) * 300 * (1 + ph * .6), y = -ph * (40 + hsh(i, 4) * 90), p = PJ(x, y, z + (hsh(i, 5) - .5) * 80), r = (14 + ph * 46) * PS(z);
    const g2 = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g2.addColorStop(0, `rgba(250,252,255,${(1 - ph) * .6 * k})`); g2.addColorStop(.6, `rgba(250,252,255,${(1 - ph) * .3 * k})`); g2.addColorStop(1, 'rgba(250,252,255,0)'); ctx.fillStyle = g2; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
  for (let i = 0; i < 40; i++) { const ph = kfFr(e * (1.4 + hsh(i, 21)) + hsh(i, 22)), x = xc + (hsh(i, 23) - .5) * 260 + (hsh(i, 24) - .5) * 200 * ph, y = -Math.sin(ph * PI) * (20 + hsh(i, 25) * 70), p = PJ(x, y, z), r = Math.max(.6, (1.5 + hsh(i, 26) * 2.5) * PS(z));
    ctx.fillStyle = `rgba(255,255,255,${.8 * (1 - ph) * k})`; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
  for (let i = 0; i < 8; i++) { const ph = kfFr(e * .12 + hsh(i, 9)), x = xc + (hsh(i, 10) - .5) * 500 + ph * 120, y = -ph * 700, p = PJ(x, y, z - 100), r = (90 + ph * 220) * PS(z), gr = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
    gr.addColorStop(0, `rgba(255,255,255,${.22 * Math.sin(ph * PI) * k})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } }
/* un poste del estanque (cilindro con la textura y su tapa) */
function kfPost(x, z, top, d) { const r_ = d / 2; vplane(KD.post, [x - r_, z - r_ * .2], [x + r_, z - r_ * .2], top, 30);
  const c = PJ(x, top, z), s = PS(z); ctx.fillStyle = 'rgb(150,128,100)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], r_ * s, Math.max(.5, r_ * s * clamp((top - CAM.y) / Math.max(60, z - CAM.z), -.6, .6)), 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,44,30,.6)'; ctx.lineWidth = Math.max(.5, .6 * s); ctx.stroke(); }
/* el muñeco de madera (muk yan jong): tronco, dos brazos altos, uno medio y la pierna; gira sobre su eje (rot) y tiembla (sh) */
function kfDummy(x, z, rot = 0, sh = 0, y0 = DJ.DY) {
  const H_ = 84, R_ = 8, s = PS(z), jx = Math.sin(sh * 40) * sh * 1.5;
  /* el bastidor: dos travesaños y patas */
  for (const dz of [-24, 24]) { const p = PJ(x - 30, y0 - 50, z + dz), q = PJ(x + 30, y0 - 50, z + dz); ctx.strokeStyle = 'rgb(84,56,38)'; ctx.lineWidth = 3.6 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  for (const dx of [-30, 30]) for (const dz of [-24, 24]) { const p = PJ(x + dx, y0 - 54, z + dz), q = PJ(x + dx, y0, z + dz); ctx.strokeStyle = 'rgb(70,46,32)'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  const top = PJ(x + jx, y0 - H_, z), bot = PJ(x + jx, y0 - 6, z), w = R_ * s;
  const arm = (yy, ang, len, droop) => { const a = rot + ang, ex = x + jx + Math.sin(a) * len, ez = z - Math.cos(a) * len, p = PJ(x + jx + Math.sin(a) * R_, y0 - yy, z - Math.cos(a) * R_), q = PJ(ex, y0 - yy + droop, ez);
    return [Math.cos(a) > 0 ? -1 : 1, () => { ctx.strokeStyle = 'rgb(122,82,52)'; ctx.lineCap = 'round'; ctx.lineWidth = 4.6 * PS(ez); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(255,220,170,.25)'; ctx.lineWidth = .9 * PS(ez); ctx.stroke(); }]; };
  const parts = [arm(64, -.45, 34, 5), arm(64, .45, 34, 5), arm(46, 0, 30, -2), arm(18, .15, 32, 10)];
  for (const [side, f] of parts) if (side > 0) f();
  const gr = ctx.createLinearGradient(top[0] - w, 0, top[0] + w, 0); gr.addColorStop(0, 'rgb(96,62,40)'); gr.addColorStop(.35, 'rgb(170,118,74)'); gr.addColorStop(1, 'rgb(70,44,30)'); ctx.fillStyle = gr; ctx.fillRect(top[0] - w, top[1], w * 2, bot[1] - top[1]);
  /* las vetas giran con el tronco */
  ctx.strokeStyle = 'rgba(60,36,24,.35)'; ctx.lineWidth = Math.max(.5, .6 * s); for (let k = 0; k < 7; k++) { const a = rot + k * .9, c = Math.cos(a); if (c < 0) continue; const xx = top[0] + Math.sin(a) * w; ctx.beginPath(); ctx.moveTo(xx, top[1]); ctx.lineTo(xx + Math.sin(k) * 1.5 * s, bot[1]); ctx.stroke(); }
  ctx.fillStyle = 'rgb(180,130,84)'; ctx.beginPath(); ctx.ellipse(top[0], top[1], w, Math.max(1, w * .3), 0, 0, TAU); ctx.fill();
  for (const [side, f] of parts) if (side <= 0) f();
}
/* el shishi-odoshi: la caña de bambú se llena (fase 0…1) y golpea la piedra; el caño que la alimenta gotea */
function kfShishi(t, x, z, y0 = DJ.DY) { const s = PS(z) * .6, ph = kfFr(kfClock(t) / 6.5), tip = ph < .9 ? -.28 + ph / .9 * .5 : lerp(.22, -.28, (ph - .9) / .1);
  const basin = PJ(x, y0 - 18, z), bw = 32 * s; ctx.fillStyle = 'rgb(118,116,110)'; ctx.beginPath(); ctx.ellipse(basin[0], basin[1], bw, bw * .5, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(90,90,86)'; ctx.fillRect(basin[0] - bw, basin[1], bw * 2, 18 * s); ctx.fillStyle = 'rgb(60,90,100)'; ctx.beginPath(); ctx.ellipse(basin[0], basin[1], bw * .7, bw * .3, 0, 0, TAU); ctx.fill();
  const pv = PJ(x - 30, y0 - 46, z); ctx.strokeStyle = 'rgb(140,150,80)'; ctx.lineWidth = 3 * s; for (const dx of [-6, 6]) { ctx.beginPath(); ctx.moveTo(pv[0] + dx * s, pv[1]); ctx.lineTo(pv[0] + dx * s, PJ(x, y0, z)[1]); ctx.stroke(); }
  ctx.save(); ctx.translate(pv[0], pv[1]); ctx.rotate(tip); ctx.fillStyle = 'rgb(176,180,96)'; ctx.fillRect(-36 * s, -4.5 * s, 82 * s, 9 * s); ctx.fillStyle = 'rgba(80,90,30,.6)'; for (const k of [-20, 14]) ctx.fillRect(k * s, -4.5 * s, 2 * s, 9 * s); ctx.fillStyle = 'rgb(60,70,30)'; ctx.beginPath(); ctx.ellipse(46 * s, 0, 2 * s, 4.5 * s, 0, 0, TAU); ctx.fill(); ctx.restore();
  /* el caño de bambú que viene de la pared y gotea */
  const sp = PJ(x + 30, y0 - 120, z), sq = PJ(x + 120, y0 - 132, z + 60); ctx.strokeStyle = 'rgb(150,160,84)'; ctx.lineWidth = 7 * s; ctx.beginPath(); ctx.moveTo(sq[0], sq[1]); ctx.lineTo(sp[0], sp[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(80,90,30,.7)'; ctx.lineWidth = 1.2 * s; ctx.stroke();
  const dph = kfFr(kfClock(t) * 1.4), dp = PJ(x + 30, y0 - 120 + dph * dph * 90, z); ctx.fillStyle = 'rgba(210,236,250,.9)'; ctx.beginPath(); ctx.ellipse(dp[0], dp[1], 1.6 * s, 2.4 * s, 0, 0, TAU); ctx.fill(); }
/* la mesita baja con el cojín, el cuenco de arroz humeante y los palillos (o.sticks: false si los tiene Ramiro) */
function kfTable(t, x, z, o = {}) { const y0 = DJ.DY;
  box3({ x0: x - 60, x1: x + 60, y0: y0 - 28, y1: y0 - 22, z0: z - 34, z1: z + 34 }, { top: [120, 70, 44], front: [92, 54, 34], left: [80, 46, 30], right: [80, 46, 30] });
  for (const dx of [-54, 54]) box3({ x0: x + dx - 4, x1: x + dx + 4, y0: y0 - 22, y1: y0, z0: z - 30, z1: z - 22 }, { front: [70, 40, 26] });
  const bw = PJ(x + 22, y0 - 28, z), s = PS(z); ctx.fillStyle = 'rgb(40,46,70)'; ctx.beginPath(); ctx.ellipse(bw[0], bw[1] - 6 * s, 12 * s, 7 * s, 0, 0, PI); ctx.fill(); ctx.fillStyle = 'rgb(250,248,240)'; ctx.beginPath(); ctx.ellipse(bw[0], bw[1] - 6 * s, 11 * s, 3 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(200,60,50)'; ctx.fillRect(bw[0] - 8 * s, bw[1] - 3 * s, 16 * s, 1.4 * s);
  steamCols(t, { x: x + 22, y: y0 - 34, z }, { n: 3, h: 60, w: 1.2, a: .3, sway: 6 });
  if (o.sticks !== false) { ctx.strokeStyle = 'rgb(60,30,24)'; ctx.lineWidth = 1.4 * s; for (const d of [0, 3]) { const p = PJ(x - 30, y0 - 29, z + d - 10), q = PJ(x + 2, y0 - 29, z + d - 14); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } }
/* lo que cuelga del perchero: la gabardina y la fedora (se balancean al colgarlas) */
function kfPeg(t, o) { const [x0, x1] = DJ.PEG, y = DJ.DY - 92, z = DJ.DZ1 - 6;
  box3({ x0, x1, y0: y - 6, y1: y + 2, z0: z - 4, z1: z }, { front: [90, 58, 38], bottom: [70, 44, 30], top: [120, 80, 52] });
  for (const px of [x0 + 18, (x0 + x1) / 2, x1 - 18]) { const p = PJ(px, y - 2, z - 8), s = PS(z); ctx.fillStyle = 'rgb(70,44,30)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2.4 * s, 0, TAU); ctx.fill(); }
  if (o.coat != null) { const sw = Math.sin((t - o.coat) * 5) * Math.exp(-(t - o.coat) * 1.4) * .25, p = PJ(x0 + 24, y - 2, z - 10), s = PS(z) * .68; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw);
    /* la gabardina colgada por el cuello: hombros, mangas que cuelgan a los lados, solapas, cinturón con hebilla y el bajo */
    ctx.fillStyle = 'rgb(176,144,96)'; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sg * 16 * s, 8 * s); ctx.lineTo(sg * 24 * s, 12 * s); ctx.lineTo(sg * 25 * s, 50 * s); ctx.lineTo(sg * 18 * s, 52 * s); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = 'rgb(196,164,112)'; ctx.beginPath(); ctx.moveTo(-5 * s, 0); ctx.lineTo(5 * s, 0); ctx.lineTo(18 * s, 7 * s); ctx.lineTo(19 * s, 64 * s); ctx.lineTo(-19 * s, 64 * s); ctx.lineTo(-18 * s, 7 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(148,116,74)'; ctx.beginPath(); ctx.moveTo(-5 * s, 0); ctx.lineTo(0, 22 * s); ctx.lineTo(5 * s, 0); ctx.lineTo(9 * s, 4 * s); ctx.lineTo(1 * s, 28 * s); ctx.lineTo(-1 * s, 28 * s); ctx.lineTo(-9 * s, 4 * s); ctx.closePath(); ctx.fill();
    ctx.fillRect(-.8 * s, 28 * s, 1.6 * s, 36 * s); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(-19 * s, 33 * s, 38 * s, 4 * s); ctx.fillStyle = 'rgb(236,196,60)'; ctx.fillRect(-2.2 * s, 32.5 * s, 4.4 * s, 5 * s);
    ctx.fillStyle = 'rgba(40,24,14,.35)'; ctx.fillRect(-19 * s, 60 * s, 38 * s, 4 * s); for (const x of [-10, 10]) ctx.fillRect(x * s, 40 * s, 1 * s, 22 * s);
    ctx.restore(); }
  if (o.hat != null) { const sw = Math.sin((t - o.hat) * 6) * Math.exp(-(t - o.hat) * 1.8) * .3, p = PJ(x1 - 22, y - 2, z - 12), s = PS(z) * .62; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw);
    ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(0, 2 * s, 17 * s, 3.4 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(-9 * s, -10 * s, 18 * s, 12 * s); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(-9 * s, -1 * s, 18 * s, 3 * s); ctx.restore(); }
}
/* pétalos de cerezo: cada uno es función del tiempo (caen, giran, derivan con el viento) */
function kfPetals(put_, t, o = {}) { const e = kfClock(t), n = o.n ?? 70, xc = o.x ?? CAM.x, zc = o.z ?? 700;
  for (let i = 0; i < n; i++) { const sp = 18 + hsh(i, 1) * 26, ph = kfFr(e * sp / 600 + hsh(i, 2)), x = xc + (hsh(i, 3) - .5) * 900 + ph * 240 + Math.sin(e * 1.3 + i) * 30, y = lerp(-700, 40, ph) + Math.sin(e * 2 + i * 1.7) * 14, z = zc + (hsh(i, 4) - .5) * 900;
    if (z - CAM.z < 30) continue;
    put_(z, () => { const p = PJ(x, y, z), s = PS(z), a = e * (2 + hsh(i, 5) * 3) + i, w = 2.6 * s, h = 1.7 * s * Math.abs(Math.cos(a)); if (w < .3) return; ctx.fillStyle = hsh(i, 6) < .5 ? 'rgba(250,200,214,.95)' : 'rgba(255,228,236,.95)'; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a * .5); ctx.beginPath(); ctx.ellipse(0, 0, w, Math.max(.4, h), 0, 0, TAU); ctx.fill(); ctx.restore(); }); } }
/* la sombra de un personaje en la tarima (o en una roca): bloque de píxeles suave */
function kfShadow(x, yw, z, w = 34, a = .3) { const p = PJ(x, yw, z), s = PS(z); ctx.fillStyle = `rgba(40,26,30,${a})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], w * s / 2, Math.max(1, w * s * .12), 0, 0, TAU); ctx.fill(); }
/* ---------- el mapa entero ---------- */
function drawDojo(t, o = {}) {
  const sun = o.sun ?? 1; lightsBegin();
  const sp = kfSky(t, sun);
  /* el acantilado, el pino del borde y la cascada */
  vplane(KD.cliff, [DJ.CX0, DJ.CZ], [DJ.CX1, DJ.CZ], DJ.CTOP, 60);
  bill(KD.pine, 160, DJ.CTOP + 40, DJ.CZ - 20); bill(KD.pine, 1180, DJ.CTOP + 50, DJ.CZ - 20, { sx: -1, k: .8 });
  if (!o.noFall) kfWaterfall(t, o.split);
  /* el estanque: cielo reflejado, la cascada en el agua, los reflejos de los postes y los personajes */
  const WP = [[-1600, 60], [1900, 60], [1900, DJ.CZ], [DJ.DX1, DJ.CZ], [DJ.DX1, DJ.DZ0], [-1600, DJ.DZ0]];
  waterPlane(t, { pts: WP, y: 0, sky: [kfMix3([214, 176, 196], [176, 206, 222], sun), kfMix3([88, 104, 128], [70, 112, 126], sun)], tint: [120, 160, 160], tintA: .25, zg0: 200, zg1: 1700, rings: o.rings || [],
    refl: () => { const xc = (DJ.FX0 + DJ.FX1) / 2, p = PJ(xc, 0, DJ.FZ), s = PS(DJ.FZ), gr = ctx.createLinearGradient(0, p[1], 0, p[1] + 400 * s); gr.addColorStop(0, 'rgba(230,244,250,.3)'); gr.addColorStop(1, 'rgba(230,244,250,0)'); ctx.fillStyle = gr; ctx.fillRect(p[0] - 110 * s, p[1], 220 * s, 300 * s);
      billMirror(KD.sakura, 1260, 1450, .5); for (const [x, z, top, d] of DJ_POSTS) { const a = PJ(x, 0, z), b = PJ(x, -top, z), s2 = PS(z); ctx.fillStyle = 'rgba(40,34,30,.55)'; ctx.fillRect(a[0] - d / 2 * s2, a[1], d * s2, b[1] - a[1]); }
      if (o.refl) o.refl(); } });
  kfFoam(t, 1);
  /* la orilla derecha: cerezo y rocas */
  put(1450, () => bill(KD.sakura, 1260, 10, 1450));
  for (const [i, x, z, k] of [[0, 1150, 1500, 1], [1, 1050, 1820, 1.2], [2, 300, 1840, 1], [3, -120, 1820, .9], [1, 1200, 900, 1], [2, 1300, 600, 1.1]]) put(z, () => bill(KD.rocks[i], x, 8, z, { k }));
  put(DJ.ROCK[1], () => bill(KD.flat, DJ.ROCK[0], DJ.ROCK[2] + 14, DJ.ROCK[1]));
  /* los postes */
  for (const [x, z, top, d] of DJ_POSTS) put(z, () => kfPost(x, z, top, d));
  /* el dojo: alero, tejado, pared, pilares */
  put(DJ.DZ1 + 2, () => { const ex0 = DJ.DX0 - 60, ex1 = DJ.DX1 + 60;
    quad3T(KD.roof, [ex0, -560, 1460], [ex1, -560, 1460], [ex1, DJ.DY - 330, DJ.EZ], [ex0, DJ.DY - 330, DJ.EZ]);
    vplane(KD.wall, [DJ.DX0, DJ.DZ1], [DJ.DX1, DJ.DZ1], DJ.DY - DJ.WALL, DJ.DY);
    /* la sombra del alero sobre lo alto de la pared */
    { const P = poly3([[DJ.DX0, DJ.DY - DJ.WALL, DJ.DZ1 - .5], [DJ.DX1, DJ.DY - DJ.WALL, DJ.DZ1 - .5], [DJ.DX1, DJ.DY - DJ.WALL + 110, DJ.DZ1 - .5], [DJ.DX0, DJ.DY - DJ.WALL + 110, DJ.DZ1 - .5]]); if (P) { const a = PJ(0, DJ.DY - DJ.WALL, DJ.DZ1), b = PJ(0, DJ.DY - DJ.WALL + 110, DJ.DZ1), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(50,30,34,.32)'); gr.addColorStop(1, 'rgba(50,30,34,0)'); ctx.fillStyle = gr; ctx.fill(P); } }
    vplane(KD.scroll, [DJ.SCROLL[0] - 28, DJ.DZ1 - 2], [DJ.SCROLL[0] + 28, DJ.DZ1 - 2], DJ.DY - 262, DJ.DY - 86);
    hplane(KD.eave, ex0, ex1, DJ.EZ, DJ.DZ1, DJ.DY - DJ.WALL);
    vplane(KD.tileEnd, [ex0, DJ.EZ], [ex1, DJ.EZ], DJ.DY - 330, DJ.DY - 300);
    kfPeg(t, o.peg || {}); });
  for (const x of [DJ.DX0, -430, -100, DJ.DX1 - 24]) put(DJ.DZ1 - 30, () => box3({ x0: x, x1: x + 24, y0: DJ.DY - DJ.WALL, y1: DJ.DY, z0: DJ.DZ1 - 30, z1: DJ.DZ1 - 6 }, { front: KD.pillar, left: [70, 46, 32], right: [64, 42, 30] }));
  put(DJ.EZ, () => farolillo(t, DJ.DX1 - 10, DJ.DY - 300, DJ.EZ + 10, [230, 70, 50], { L: 26, r: 14, on: 1 - sun * .7 }));
  /* la tarima: suelo, canto y cimiento */
  put(DJ.DZ1 + 1, () => { hplane(KD.deck, DJ.DX0, DJ.DX1, DJ.DZ0, DJ.DZ1, DJ.DY); rinconSombra([DJ.DX0, DJ.DZ1], [DJ.DX1, DJ.DZ1], { y: DJ.DY, h: 26, d: 46, a: .3, col: [50, 30, 34] }); vplane(KD.fascia, [DJ.DX0, DJ.DZ0], [DJ.DX1, DJ.DZ0], DJ.DY, 0);
    vplane(KD.fascia, [DJ.DX1, DJ.DZ0], [DJ.DX1, DJ.DZ1], DJ.DY, 0); vplane(KD.found, [DJ.DX0, DJ.DZ0 - 2], [DJ.DX1 + 2, DJ.DZ0 - 2], 0, 50, { u1: .45 });
    /* la mancha de luz del amanecer en las tablas */
    const p0 = PJ(DJ.DX0, DJ.DY, DJ.DZ0), p1 = PJ(DJ.DX1, DJ.DY, DJ.DZ1); LGT((p0[0] + p1[0]) / 2 + 80, (p0[1] + p1[1]) / 2, 400 * PS(800), kfMix3([255, 170, 120], [255, 230, 180], sun).map(v => v | 0).join(','), .18); });
  put(DJ.DUMMY[1], () => { sombraContacto(DJ.DUMMY[0] - 30, DJ.DUMMY[0] + 30, DJ.DUMMY[1] - 24, DJ.DUMMY[1] + 24, { y: DJ.DY, r: 12, a: .35, col: [50, 30, 34] }); kfDummy(DJ.DUMMY[0], DJ.DUMMY[1], o.dummy?.rot ?? .3, o.dummy?.shake ?? 0); });
  put(DJ.TABLE[1], () => { sombraContacto(DJ.TABLE[0] - 60, DJ.TABLE[0] + 60, DJ.TABLE[1] - 34, DJ.TABLE[1] + 34, { y: DJ.DY, r: 12, a: .4, col: [50, 30, 34] }); kfTable(t, DJ.TABLE[0], DJ.TABLE[1], o.table || {}); });
  put(DJ.SHISHI[1], () => kfShishi(t, DJ.SHISHI[0], DJ.SHISHI[1]));
  if (o.items) o.items(put);
  kfPetals(put, t, { n: o.petals ?? 60, x: o.petalX, z: o.petalZ });
  flush();
  lightsComp(0);
  /* el aire: rayos de sol entre la bruma y la luz del alba (o de la mañana) sobre todo */
  if (sp[1] > -700 && sp[1] < 700) { ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 7; i++) { const a = PI * .62 + (i - 3) * .09 + Math.sin(t * .2 + i) * .01, L = 2400, w = .025 + hsh(i, 2) * .03;
      ctx.fillStyle = `rgba(255,${(220 + sun * 30) | 0},${(170 + sun * 60) | 0},${.05 * (1.2 - sun * .5)})`; ctx.beginPath(); ctx.moveTo(sp[0], sp[1]); ctx.lineTo(sp[0] + Math.cos(a - w) * L, sp[1] + Math.sin(a - w) * L); ctx.lineTo(sp[0] + Math.cos(a + w) * L, sp[1] + Math.sin(a + w) * L); ctx.fill(); } ctx.restore(); }
  if (o.fx) o.fx();
  lightsComp(1);
  /* el grado del día: alba rosada y fría en las sombras → mañana dorada */
  tint(kfMix3([236, 196, 214], [255, 246, 228], sun).map(v => v | 0).join(','), 1);
  tint(kfMix3([60, 30, 50], [60, 40, 10], sun).map(v => v | 0).join(','), .14, 'screen');
}

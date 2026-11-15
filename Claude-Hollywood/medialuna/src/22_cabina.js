/* =====================================================================
   FRECUENCIA MEDIALUNA · LA CABINA DE RADIO CHICLE (arriba del todo de una torre de Ciudad Rejilla)
   Planta (cm): pared del fondo z = 760 con el ventanal a la ciudad (x −280…280, y −230…−90) · paredes de espuma x ±380 ·
     puerta en la pared izquierda (z 300…430) · mesa x −220…220 (z 520…600, sobre y −70) · Lola en un taburete detrás (y 30, z 630)
     · el letrero AL AIRE sobre el ventanal · el contador de oyentes en la pared derecha · el panel de líneas sobre la mesa
   En el epílogo es la misma cabina, gris: «COTIZACIONES 24 H» y el becario en el taburete.
   ===================================================================== */
const CB = { ZB: 760, X0: -380, X1: 380, Y0: -260, ZF: 150, DESK: { x0: -200, x1: 200, z0: 520, z1: 590, top: -58 }, WIN: { x0: -280, x1: 280, y0: -230, y1: -90 }, DOOR: { z0: 300, z1: 430, h: 210 }, SEAT: { x: 20, z: 620, y: 46 } };
const CBX = {};
/* la espuma acústica: losetas de 50 cm con cinco cuñas cada una, alternando el sentido (como en los estudios de verdad), la junta oscura,
   alguna loseta que se cayó y deja ver el contrachapado con los pegotes de cola, y el polvo que se le pega arriba */
function paintFoam(w, h, c) {
  const T = tex(w, h, 1.2), g = T.g, r = mulberry32(w * 7 + h * 3 + c[0]), S = 50, n = 5, p = S / n;
  g.fillStyle = cssc(shc(c, -.6)); g.fillRect(0, 0, w, h);
  for (let j = 0, y = 0; y < h; y += S, j++) for (let i = 0, x = 0; x < w; x += S, i++) {
    if (r() < .035) { g.fillStyle = 'rgb(150,118,82)'; g.fillRect(x + .5, y + .5, S - 1, S - 1); for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(230,220,180,.6)'; g.beginPath(); g.ellipse(x + 8 + r() * (S - 16), y + 8 + r() * (S - 16), 3 + r() * 3, 2 + r() * 2, r() * 3, 0, TAU); g.fill(); } continue; }
    const cc = shc(c, (r() - .5) * .12), vert = (i + j) % 2 === 0, dy = r() < .1 ? r() * 2.5 : 0;
    for (let k = 0; k < n; k++) {
      const a0 = (vert ? x : y) + k * p + .35, gr = vert ? g.createLinearGradient(a0, 0, a0 + p, 0) : g.createLinearGradient(0, a0, 0, a0 + p);
      gr.addColorStop(0, cssc(shc(cc, -.42))); gr.addColorStop(.42, cssc(shc(cc, .3))); gr.addColorStop(.52, cssc(shc(cc, .08))); gr.addColorStop(1, cssc(shc(cc, -.5))); g.fillStyle = gr;
      if (vert) g.fillRect(a0, y + .6 + dy, p - .3, S - 1.2); else g.fillRect(x + .6, a0 + dy, S - 1.2, p - .3);
    }
    g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + .6, y + .6 + dy, S - 1.2, 1);   /* el canto de arriba de la loseta coge luz */
  }
  for (let i = 0; i < w * h / 40; i++) { g.fillStyle = `rgba(${r() < .5 ? '20,10,24' : '255,240,250'},${r() * .1})`; g.fillRect(r() * w, r() * h, .7, .7); }
  texDesgaste(T, { ao: [26, 20, 0, 0], aoA: .5, polvo: 30, polvoA: .1, mugre: 26, mugreA: .3, mugreCol: [40, 30, 44], seed: c[1] });
  return T;
}
function paintCabView() {   /* la ciudad por el ventanal: torres en cuadrícula hasta el horizonte */
  const T = tex(560, 140, 2), g = T.g, gr = g.createLinearGradient(0, 0, 0, 140); gr.addColorStop(0, 'rgb(22,26,38)'); gr.addColorStop(1, 'rgb(60,66,84)'); g.fillStyle = gr; g.fillRect(0, 0, 560, 140);
  const r = mulberry32(760); for (let L = 0; L < 3; L++) for (let x = -20; x < 580; x += 26 + L * 14) { const h = 40 + r() * 70 + L * 20, c = 50 + L * 18; g.fillStyle = `rgb(${c},${c + 4},${c + 14})`; g.fillRect(x, 140 - h, 20 + L * 12, h); for (let y = 140 - h + 4; y < 136; y += 6) for (let xx = x + 2; xx < x + 18 + L * 12; xx += 5) if (r() < .14) { g.fillStyle = 'rgba(220,232,240,.7)'; g.fillRect(xx, y, 2, 2); } }
  return T;
}
function paintPosterLola() { const T = tex(70, 100, 3), g = T.g; g.fillStyle = 'rgb(236,120,168)'; g.fillRect(0, 0, 70, 100); g.fillStyle = 'rgb(255,214,80)'; g.beginPath(); g.arc(35, 40, 24, 0, TAU); g.fill(); const c = elencoCanvas('lola', { happy: true, shades: true }); g.imageSmoothingEnabled = false; g.drawImage(c, 35 - c.width * .8, 16, c.width * 1.6, c.height * 1.6); g.fillStyle = '#fff'; g.font = '700 13px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('LOLA F.', 35, 80); g.font = '600 7px "Josefin Sans", sans-serif'; g.fillText('Radio Chicle · 101.1', 35, 92); return T; }
function cabinaPaint() {
  CBX.foam = paintFoam(760, 260, [70, 56, 84]); CBX.foamS = paintFoam(610, 260, [60, 48, 74]); CBX.foamG = paintFoam(760, 260, [76, 78, 84]); CBX.foamGS = paintFoam(610, 260, [66, 68, 74]);
  CBX.floor = matWood(760, 610, { seed: 761, c: [70, 54, 60], plank: 18 }); rchSuelo(CBX.floor);
  CBX.ceil = matTile(760, 610, { seed: 762, c: [64, 58, 70], size: 58, j: 2.4, grout: [36, 32, 40], d: .8 }); texDesgaste(CBX.ceil, { manchas: 5, manchaR: 70, manchaCol: [120, 96, 70], ao: [30, 0, 30, 30], seed: 763 });
  CBX.view = paintCabView(); CBX.poster = paintPosterLola();
  CBX.deskF = rchMesaFrente(false); CBX.deskFG = rchMesaFrente(true); CBX.deskT = rchMesaTapa(false); CBX.deskTG = rchMesaTapa(true);
  CBX.board = rchCorcho(false); CBX.boardG = rchCorcho(true); CBX.discos = rchDiscos();
}
/* el suelo de la cabina: la alfombrilla de la silla con sus rayas, la canaleta de cables pegada con cinta y la sombra de los rincones
   (en cm de la textura: u = x + 380, v = 760 − z) */
function rchSuelo(T) {
  const g = T.g, r = mulberry32(764);
  g.save(); g.translate(400, 140); g.fillStyle = 'rgba(200,210,230,.16)'; g.beginPath(); g.roundRect(-70, -55, 140, 110, 8); g.fill(); g.strokeStyle = 'rgba(230,236,250,.25)'; g.lineWidth = 1; g.stroke();
  for (let i = 0; i < 26; i++) { const a = r() * TAU, d = 10 + r() * 40; g.strokeStyle = `rgba(255,255,255,${.06 + r() * .1})`; g.lineWidth = .5; g.beginPath(); g.arc(0, 0, d, a, a + .3 + r() * .8); g.stroke(); } g.restore();
  g.strokeStyle = 'rgb(24,22,26)'; g.lineWidth = 2.2; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(380 + k * 4, 170); g.bezierCurveTo(500, 180 + k * 3, 640, 150 - k * 4, 760, 158 + k * 3); g.stroke(); }
  for (let k = 0; k < 5; k++) { const x = 470 + k * 60; g.fillStyle = 'rgba(70,70,74,.9)'; g.fillRect(x, 150, 12, 22); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, 150, 12, 1.4); }
  texDesgaste(T, { ao: [40, 0, 34, 34], aoA: .55, manchas: 6, manchaR: 26, manchaCol: [40, 30, 34], rozaduras: { y: 200, h: 140, n: 50 }, seed: 765 });
}
/* el frente de la mesa (400 × 52 cm): tres módulos de rack con sus mandos a la izquierda, rejilla de tela en el centro con la pegatina
   de la emisora, el zócalo negro con las patadas, el perfil de aluminio arriba y la oclusión en los bordes; gris en el epílogo */
function rchMesaFrente(grey) {
  const w = 400, h = 52, T = tex(w, h, 3), g = T.g, r = mulberry32(grey ? 771 : 770), base = grey ? [78, 80, 86] : [58, 42, 60];
  g.fillStyle = cssc(base); g.fillRect(0, 0, w, h);
  g.fillStyle = cssc(shc(base, .4)); g.fillRect(0, 0, w, 2); g.fillStyle = cssc(shc(base, -.5)); g.fillRect(0, 2, w, .8);
  for (let k = 0; k < 3; k++) { const y = 5 + k * 13; g.fillStyle = 'rgb(28,26,30)'; g.fillRect(8, y, 120, 12); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(8, y, 120, .7);
    for (const sx of [11, 125]) { g.fillStyle = 'rgb(150,150,156)'; g.beginPath(); g.arc(sx, y + 6, .9, 0, TAU); g.fill(); }
    for (let i = 0; i < 7; i++) { const cx = 22 + i * 14; g.fillStyle = 'rgb(70,70,78)'; g.beginPath(); g.arc(cx, y + 6, 3.2, 0, TAU); g.fill(); g.fillStyle = 'rgb(120,120,128)'; g.beginPath(); g.arc(cx - .6, y + 5.4, 1.4, 0, TAU); g.fill(); }
    g.fillStyle = k === 1 ? 'rgb(120,255,160)' : grey ? 'rgb(120,160,120)' : 'rgb(255,110,170)'; g.fillRect(114, y + 4, 2, 2); }
  const fx = 140, fw = 210; g.fillStyle = cssc(shc(base, -.35)); g.fillRect(fx, 5, fw, 38); for (let x = fx; x < fx + fw; x += 2) { g.fillStyle = `rgba(0,0,0,${.12 + r() * .1})`; g.fillRect(x, 5, 1, 38); }
  g.save(); g.translate(fx + fw / 2, 24); g.rotate(-.04); g.fillStyle = grey ? 'rgb(176,180,188)' : 'rgb(196,98,140)'; g.beginPath(); g.roundRect(-34, -6, 68, 12, 3); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(-33, -5.5, 66, 1.4);
  g.fillStyle = grey ? 'rgb(70,74,84)' : 'rgb(255,240,248)'; g.font = '700 6.5px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(grey ? 'SINERGIA · MERCADOS 24 H' : 'LOLA F. · EN ANTENA', 0, .5); g.restore();
  for (let x = 362; x < 396; x += 6) { g.fillStyle = cssc(shc(base, -.3)); g.fillRect(x, 8, 3, 34); }
  g.fillStyle = 'rgb(20,18,22)'; g.fillRect(0, h - 7, w, 7);
  texDesgaste(T, { ao: [4, 8, 6, 6], aoA: .5, rozaduras: { y: h - 14, h: 8, n: 40 }, seed: grey ? 772 : 773 }); return T;
}
/* la tapa de la mesa (400 × 70, vista desde arriba: v del fondo al frente): laminado oscuro con rayas, cercos de taza, la cinta de carrocero
   con las etiquetas a mano en el borde de delante y los pósits */
function rchMesaTapa(grey) {
  const w = 400, h = 70, T = tex(w, h, 2.4), g = T.g, r = mulberry32(grey ? 775 : 774), base = grey ? [104, 106, 112] : [74, 56, 74];
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(shc(base, -.12))); gr.addColorStop(1, cssc(shc(base, .06))); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, L = 3 + r() * 16, a = (r() - .5) * .4; g.strokeStyle = `rgba(255,240,255,${.05 + r() * .1})`; g.lineWidth = .3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  for (const [x, y] of [[300, 30], [312, 40], [60, 24]]) { g.strokeStyle = 'rgba(40,24,20,.3)'; g.lineWidth = .9; g.beginPath(); g.arc(x, y, 4.2, 0, TAU); g.stroke(); }
  g.fillStyle = 'rgba(232,220,180,.9)'; g.fillRect(30, h - 7, 340, 5); g.fillStyle = 'rgb(60,40,60)'; g.font = '700 4px "Caveat", cursive'; g.textAlign = 'center'; g.textBaseline = 'middle';
  ['MIC 1', 'DISCOS', 'CANAL 2', 'MÓVIL', 'LÍNEAS', 'NO TOCAR'].forEach((s, i) => g.fillText(grey && i === 5 ? 'COTIZ.' : s, 60 + i * 56, h - 4.4));
  if (!grey) for (const [x, y, c, a] of [[22, 14, 'rgb(255,200,90)', -.2], [356, 10, 'rgb(255,150,200)', .15], [372, 22, 'rgb(150,230,200)', -.1]]) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.fillRect(-6, -6, 12, 12); g.fillStyle = 'rgba(60,40,60,.7)'; g.fillRect(-4, -3, 8, .7); g.fillRect(-4, -1, 6, .7); g.fillRect(-4, 1, 7, .7); g.restore(); }
  texDesgaste(T, { ao: [6, 0, 6, 6], aoA: .35, seed: 776 }); return T;
}
/* el corcho de la pared derecha (120 × 90): polaroids, la lista de canciones, el horario y «LÍNEAS ABIERTAS»; en el epílogo, memos de Sinergia */
function rchCorcho(grey) {
  const w = 120, h = 90, T = tex(w, h, 4), g = T.g, r = mulberry32(grey ? 778 : 777);
  g.fillStyle = 'rgb(110,80,52)'; g.fillRect(0, 0, w, h); g.fillStyle = grey ? 'rgb(176,170,160)' : 'rgb(190,146,96)'; g.fillRect(3, 3, w - 6, h - 6);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,80,40' : '230,200,150'},${r() * .35})`; g.fillRect(3 + r() * (w - 6), 3 + r() * (h - 6), .8, .8); }
  const pin = (x, y, c) => { g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(x + .8, y + 1, 1.6, 0, TAU); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill(); };
  const hoja = (x, y, ww, hh, a, c, lines, col = 'rgb(60,50,60)') => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-ww / 2 + 1.2, -hh / 2 + 1.5, ww, hh); g.fillStyle = c; g.fillRect(-ww / 2, -hh / 2, ww, hh);
    g.fillStyle = col; g.textAlign = 'left'; g.textBaseline = 'top'; lines.forEach((L, i) => { g.font = i ? '600 4px "Caveat", cursive' : '700 5px "Caveat", cursive'; g.fillText(L, -ww / 2 + 2.5, -hh / 2 + 2.5 + i * 5.2); }); g.restore(); pin(x, y - hh / 2 + 2, 'rgb(255,90,140)'); };
  if (!grey) {
    hoja(28, 30, 40, 44, -.05, 'rgb(250,246,236)', ['ESTA NOCHE', '1. Chicle', '2. Ni un lunes', '3. Pídeme algo', '4. Lluvia lila', '5. (la de Lola)', '6. ...']);
    for (const [x, y, a] of [[70, 22, .12], [92, 26, -.1], [80, 54, .05]]) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-9, -10, 20, 23); g.fillStyle = 'rgb(246,244,238)'; g.fillRect(-10, -11, 20, 23); g.fillStyle = cssc(pick3(r, [[236, 120, 168], [110, 200, 240], [250, 214, 80]])); g.fillRect(-8, -9, 16, 15); g.fillStyle = 'rgb(255,236,190)'; g.beginPath(); g.arc(-2, -3, 3.4, 0, TAU); g.fill(); g.restore(); pin(x, y - 9, 'rgb(250,214,80)'); }
    hoja(98, 66, 36, 24, .06, 'rgb(255,200,90)', ['LÍNEAS ABIERTAS', '¡Llama!', 'Pide lo que sea'], 'rgb(120,40,70)');
    hoja(40, 74, 30, 16, -.08, 'rgb(150,230,200)', ['Comprar pilas', 'y chicles']);
  } else {
    hoja(30, 34, 44, 46, -.02, 'rgb(236,238,242)', ['OBJETIVOS Q4', '+12 % sinergia', '-30 % canciones', 'Sonreír: no', 'Café: 1/día']);
    hoja(84, 30, 40, 34, .03, 'rgb(220,224,230)', ['COTIZACIONES', '24 h · 7 días', 'Sin pausas']);
    g.strokeStyle = 'rgb(90,110,140)'; g.lineWidth = .8; g.beginPath(); g.moveTo(66, 74); g.lineTo(76, 70); g.lineTo(86, 72); g.lineTo(96, 62); g.lineTo(108, 64); g.stroke();
  }
  texDesgaste(T, { ao: [4, 4, 4, 4], aoA: .4, seed: 779 }); return T;
}
/* la estantería de discos del rincón (frente de 86 × 120): cuatro baldas con lomos de vinilo, una caja de singles y una planta */
function rchDiscos() {
  const w = 86, h = 120, T = tex(w, h, 3), g = T.g, r = mulberry32(780);
  g.fillStyle = 'rgb(56,40,34)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(30,20,18)'; for (let k = 0; k < 4; k++) g.fillRect(4, 4 + k * 29, w - 8, 25);
  for (let k = 0; k < 4; k++) { let x = 5; const y1 = 29 + k * 29; while (x < w - 6) { if (k === 0 && x > 46) break; const ww = .7 + r() * .7, hh = 23 + r() * 1.2, lean = r() < .06 ? 1.6 : 0;
      g.fillStyle = cssc(shc(pick3(r, [[236, 120, 168], [40, 40, 46], [250, 214, 80], [110, 200, 240], [200, 196, 190], [150, 60, 90], [80, 150, 120], [30, 28, 32], [30, 28, 32]]), -.25 + r() * .2)); g.save(); g.translate(x, y1); g.rotate(lean * .06); g.fillRect(0, -hh, ww, hh); g.restore(); x += ww + .25; } }
  g.fillStyle = 'rgb(90,140,80)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(64 + (i - 4) * 2.6, 16 - (4 - Math.abs(i - 4)) * 2.2, 2, 7, (i - 4) * .22, 0, TAU); g.fill(); } g.fillStyle = 'rgb(176,110,80)'; g.fillRect(58, 18, 13, 11);
  g.fillStyle = 'rgba(255,255,255,.1)'; for (let k = 0; k < 4; k++) g.fillRect(4, 29 + k * 29, w - 8, 1);
  texDesgaste(T, { ao: [6, 6, 5, 5], aoA: .5, seed: 781 }); return T;
}
/* el letrero luminoso sobre el ventanal */
function onAir(on, txt, col) {
  box3({ x0: -94, x1: 94, y0: -258, y1: -234, z0: CB.ZB - 10, z1: CB.ZB }, { front: [30, 30, 34], bottom: [22, 22, 26], left: [40, 40, 46], right: [40, 40, 46] });
  const p0 = PJ(-90, -256, CB.ZB - 11), p1 = PJ(90, -236, CB.ZB - 11); ctx.fillStyle = on ? cssc(mixc([30, 20, 24], col.match(/\d+/g).map(Number), .25)) : 'rgb(24,22,26)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]);
  ctx.fillStyle = on ? col : 'rgb(70,60,64)'; ctx.font = `700 ${Math.max(5, (p1[1] - p0[1]) * .8)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 1);
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], Math.max(1, (p1[1] - p0[1]) * .12));
  if (on) LGT((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, 200 * PS(CB.ZB), col === 'rgb(120,240,140)' ? '120,240,140' : '255,60,70', .5);
}
/* el contador de oyentes en la pared derecha */
function listenerCounter(n, t, o = {}) {
  const z0 = 560, z1 = 680, y0 = -200, y1 = -140, P = poly3([[CB.X1 - 2, y0, z0], [CB.X1 - 2, y0, z1], [CB.X1 - 2, y1, z1], [CB.X1 - 2, y1, z0]]); if (!P) return;
  ctx.fillStyle = 'rgb(14,10,14)'; ctx.fill(P); const c = PJ(CB.X1 - 2, (y0 + y1) / 2, (z0 + z1) / 2), s = PS(620);
  ctx.fillStyle = n === 0 ? (Math.floor(t * 1.5) % 2 ? 'rgb(255,70,90)' : 'rgb(150,30,50)') : 'rgb(255,120,170)'; ctx.font = `700 ${Math.max(5, 22 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), c[0], c[1] + 4 * s);
  ctx.font = `700 ${Math.max(3, 7 * s)}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(200,160,180)'; ctx.fillText(o.label ?? 'OYENTES', c[0], c[1] - 14 * s);
}
/* la mesa: mezclador, tocadiscos (gira), panel de líneas (todas apagadas), micrófono con brazo */
function cabDesk(t, o = {}) {
  const D = CB.DESK, s = PS(D.z0);
  /* el cuerpo con su frente de rack y tela, la tapa que vuela un poco con su canto de goma, y la sombra en el suelo */
  sombraContacto(D.x0, D.x1, D.z0 + 3, D.z1, { r: 16, a: .55 });
  const side = o.grey ? [62, 64, 70] : [44, 34, 44], edge = o.grey ? [50, 52, 58] : [36, 28, 38];
  box3({ x0: D.x0, x1: D.x1, y0: D.top + 3, y1: 0, z0: D.z0 + 3, z1: D.z1 }, { front: (o.grey ? CBX.deskFG : CBX.deskF) || (o.grey ? [74, 76, 82] : [56, 40, 56]), left: side, right: side });
  box3({ x0: D.x0 - 4, x1: D.x1 + 4, y0: D.top, y1: D.top + 3, z0: D.z0 - 1, z1: D.z1 }, { front: edge, top: (o.grey ? CBX.deskTG : CBX.deskT) || (o.grey ? [100, 102, 108] : [80, 60, 80]), left: edge, right: edge });
  /* los dos monitores de estudio en las esquinas de atrás */
  for (const mx of [-186, 186]) { const B = { x0: mx - 13, x1: mx + 13, y0: D.top - 34, y1: D.top, z0: D.z1 - 26, z1: D.z1 - 4 }; sombraContacto(B.x0, B.x1, B.z0, B.z1, { y: D.top, r: 5, a: .5 });
    box3(B, { top: [52, 50, 56], left: [34, 32, 38], right: [34, 32, 38], front: P => { const Q = poly3(P); if (!Q) return; ctx.fillStyle = 'rgb(26,24,30)'; ctx.fill(Q); const c = PJ(mx, D.top - 13, B.z0 - .5), c2 = PJ(mx, D.top - 27, B.z0 - .5), q = PS(B.z0);
      ctx.fillStyle = 'rgb(60,58,66)'; ctx.beginPath(); ctx.arc(c[0], c[1], 9 * q, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(16,14,18)'; ctx.beginPath(); ctx.arc(c[0], c[1], 6.4 * q, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(c[0] - 2 * q, c[1] - 2 * q, 2 * q, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgb(70,68,76)'; ctx.beginPath(); ctx.arc(c2[0], c2[1], 3 * q, 0, TAU); ctx.fill(); if (!o.grey) { ctx.fillStyle = 'rgb(120,255,160)'; ctx.fillRect(c2[0] + 8 * q, c2[1] + 2 * q, 1.4 * q, 1.4 * q); } } }); }
  /* el flexo de la mesa (apagado en el epílogo): pie, cuello de cisne y un charco cálido sobre la tapa */
  if (!o.grey) { const b = PJ(-100, D.top, D.z1 - 8), m = PJ(-106, D.top - 52, D.z1 - 12), h = PJ(-86, D.top - 46, D.z1 - 18), q = PS(D.z1 - 12);
    ctx.fillStyle = 'rgb(30,28,34)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 7 * q, 2.4 * q, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(40,38,46)'; ctx.lineWidth = Math.max(1, 1.6 * q); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo(m[0], m[1], h[0], h[1]); ctx.stroke();
    ctx.fillStyle = 'rgb(236,120,168)'; ctx.beginPath(); ctx.moveTo(h[0] - 3 * q, h[1] - 2 * q); ctx.lineTo(h[0] + 5 * q, h[1] - 3 * q); ctx.lineTo(h[0] + 9 * q, h[1] + 5 * q); ctx.lineTo(h[0] - 5 * q, h[1] + 6 * q); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,236,200,.9)'; ctx.beginPath(); ctx.ellipse(h[0] + 2 * q, h[1] + 5.4 * q, 6 * q, 1.4 * q, 0, 0, TAU); ctx.fill();
    { const c = PJ(-84, D.top, D.z1 - 26); LGT(c[0], c[1], 60 * q, '255,206,160', .45); LGT(h[0] + 2 * q, h[1] + 6 * q, 14 * q, '255,236,200', .5); } }
  /* el mezclador con sus faders */
  { const a = PJ(-60, D.top, D.z0 + 30), b = PJ(70, D.top, D.z0 + 30); ctx.fillStyle = 'rgb(30,28,34)'; ctx.fillRect(a[0], a[1] - 6 * s, b[0] - a[0], 6 * s); for (let i = 0; i < 8; i++) { const x = lerp(a[0] + 6 * s, b[0] - 6 * s, i / 7), lv = o.music ? .5 + .5 * Math.sin(t * 9 + i * 1.3) : .1; ctx.fillStyle = 'rgb(70,70,80)'; ctx.fillRect(x - 1, a[1] - 14 * s, 2, 10 * s); ctx.fillStyle = i % 3 ? 'rgb(236,120,168)' : 'rgb(250,214,80)'; ctx.fillRect(x - 3 * s, a[1] - (6 + lv * 8) * s, 6 * s, 2.4 * s); } }
  /* el tocadiscos */
  if (!o.noDeck) { const c = PJ(-150, D.top - 2, D.z0 + 40); ctx.fillStyle = 'rgb(40,36,44)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 34 * s, 10 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(16,14,18)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] - 2 * s, 28 * s, 8 * s, 0, 0, TAU); ctx.fill();
    const a = o.spin ? t * 5 : 0; ctx.fillStyle = 'rgb(236,120,168)'; ctx.beginPath(); ctx.ellipse(c[0] + Math.cos(a) * 3 * s, c[1] - 2 * s + Math.sin(a) * 1 * s, 8 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); }
  /* el panel de líneas: seis botones, todos apagados */
  { const a = PJ(110, D.top, D.z0 + 30); for (let i = 0; i < 6; i++) { const lit = o.lines && o.lines(i, t); ctx.fillStyle = lit ? 'rgb(120,255,160)' : 'rgb(50,60,56)'; ctx.fillRect(a[0] + i * 8 * s, a[1] - 5 * s, 6 * s, 4 * s); } ctx.fillStyle = 'rgb(140,130,150)'; ctx.font = `700 ${Math.max(3, 4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'left'; ctx.fillText('LÍNEAS', a[0], a[1] - 8 * s); }
  /* la radio pequeñita del epílogo */
  if (o.tiny) { const c = PJ(160, D.top, D.z0 + 20); ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(c[0] - 8 * s, c[1] - 12 * s, 16 * s, 12 * s); ctx.fillStyle = 'rgb(60,40,56)'; ctx.fillRect(c[0] - 6 * s, c[1] - 7 * s, 8 * s, 5 * s); ctx.strokeStyle = 'rgb(200,204,214)'; ctx.lineWidth = Math.max(1, s); ctx.beginPath(); ctx.moveTo(c[0] + 6 * s, c[1] - 12 * s); ctx.lineTo(c[0] + 2 * s, c[1] - 30 * s); ctx.stroke(); LGF(c[0], c[1] - 6 * s, 30 * s, '255,120,170', .5);
    for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; ctx.fillStyle = `rgba(255,180,210,${1 - ph})`; ctx.font = `${Math.max(4, 8 * s)}px serif`; ctx.fillText('♪', c[0] + (i - 1) * 10 * s, c[1] - 16 * s - ph * 24 * s); } }
}
function micArm(x, y, z, s0) { const s = PS(z), p = PJ(x, -y, z), b = PJ(CB.DESK.x1 - 30, CB.DESK.top, CB.DESK.z0 + 40); ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - 10 * s, p[1] - 30 * s); ctx.lineTo(p[0] + 10 * s, p[1]); ctx.stroke(); ctx.fillStyle = 'rgb(30,30,36)'; ctx.beginPath(); ctx.roundRect(p[0] - 5 * s, p[1] - 9 * s, 10 * s, 16 * s, 4 * s); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(p[0] - 3 * s, p[1] - 7 * s, 2 * s, 10 * s); }
function stool(x, z, h) {
  sombraContacto(x - 22, x + 22, z - 18, z + 18, { round: true, r: 10, a: .45 });
  { const c = PJ(x, -3, z); ctx.strokeStyle = 'rgb(60,60,68)'; ctx.lineWidth = Math.max(1, 3 * PS(z)); ctx.beginPath(); for (const [dx, dz] of [[-20, 0], [20, 0], [0, -16], [0, 16]]) { const q = PJ(x + dx, -1, z + dz); ctx.moveTo(c[0], c[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); }
  cil3([x, 0, z], [x, -h, z], 3, [150, 152, 162], { shine: 1.2 });
  box3({ x0: x - 22, x1: x + 22, y0: -h - 6, y1: -h, z0: z - 18, z1: z + 18 }, { front: [80, 40, 60], top: [110, 60, 84], left: [64, 30, 48], right: [64, 30, 48] });
  const p = PJ(x - 14, -h - 6, z - 18), q = PJ(x + 14, -h - 6, z - 18); ctx.fillStyle = 'rgba(255,200,230,.18)'; ctx.fillRect(p[0], p[1], q[0] - p[0], Math.max(1, PS(z) * 1.2));
}
function drawCabina(t, o = {}) {
  lightsBegin(); T0();
  const ZB = CB.ZB, Wn = CB.WIN, grey = !!o.grey;
  /* la ciudad y la lluvia en el vidrio */
  vplane(CBX.view, [Wn.x0 - 40, ZB + 60], [Wn.x1 + 40, ZB + 60], Wn.y0 - 10, Wn.y1 + 10);
  { ctx.save(); if (clip3([[Wn.x0, Wn.y0, ZB], [Wn.x1, Wn.y0, ZB], [Wn.x1, Wn.y1, ZB], [Wn.x0, Wn.y1, ZB]])) { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB); ctx.strokeStyle = 'rgba(200,214,236,.35)'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < 60; i++) { const x = a[0] + hsh(i, 1) * (b[0] - a[0]), y = a[1] + ((hsh(i, 2) * (b[1] - a[1]) + t * (200 + hsh(i, 3) * 200)) % (b[1] - a[1])); ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 8); } ctx.stroke(); ctx.fillStyle = 'rgba(220,230,250,.4)'; for (let i = 0; i < 40; i++) { const x = a[0] + hsh(i, 5) * (b[0] - a[0]), y = a[1] + hsh(i, 6) * (b[1] - a[1]) + ((t * (6 + hsh(i, 7) * 20)) % 30); ctx.beginPath(); ctx.arc(x, y, 1.6, 0, TAU); ctx.fill(); } } ctx.restore(); }
  hplane(CBX.ceil, CB.X0, CB.X1, CB.ZF, ZB, CB.Y0); hplane(CBX.floor, CB.X0, CB.X1, CB.ZF, ZB, 0);
  const fw = grey ? CBX.foamG : CBX.foam, fs = grey ? CBX.foamGS : CBX.foamS, uw = x => (x - CB.X0) / (CB.X1 - CB.X0), vw = y => (y - CB.Y0) / -CB.Y0;
  vplane(fw, [CB.X0, ZB], [CB.X1, ZB], CB.Y0, Wn.y0, { v1: vw(Wn.y0) }); vplane(fw, [CB.X0, ZB], [CB.X1, ZB], Wn.y1, 0, { v0: vw(Wn.y1) });
  vplane(fw, [CB.X0, ZB], [Wn.x0, ZB], Wn.y0, Wn.y1, { u1: uw(Wn.x0), v0: vw(Wn.y0), v1: vw(Wn.y1) }); vplane(fw, [Wn.x1, ZB], [CB.X1, ZB], Wn.y0, Wn.y1, { u0: uw(Wn.x1), v0: vw(Wn.y0), v1: vw(Wn.y1) });
  /* el vidrio refleja la cabina (el rosa del LED; gris en el epílogo), el marco y los montantes con su grueso, el alféizar y lo que hay encima */
  /* (un solo degradado recortado: el tono de la sala y la banda de brillo en diagonal; reflejoVidrio entero costaba 3 ms con la cámara encima) */
  { const P = poly3([[Wn.x0, Wn.y0, ZB - 1], [Wn.x1, Wn.y0, ZB - 1], [Wn.x1, Wn.y1, ZB - 1], [Wn.x0, Wn.y1, ZB - 1]]); if (P) { const a = PJ(Wn.x0, Wn.y0, ZB), b = PJ(Wn.x1, Wn.y1, ZB), c = grey ? '200,206,216' : '255,160,210', A = o.ledOff ? .5 : 1, g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
    g.addColorStop(0, `rgba(${c},${.2 * A})`); g.addColorStop(.2, `rgba(${c},${.08 * A})`); g.addColorStop(.26, `rgba(255,255,255,${.16 * A})`); g.addColorStop(.31, `rgba(${c},${.06 * A})`); g.addColorStop(1, `rgba(${c},${.1 * A})`); ctx.fillStyle = g; ctx.fill(P); } }
  { const fr_ = [30, 28, 34], fl = [46, 42, 52], sill = grey ? [96, 98, 104] : [76, 60, 84];
    for (const x of [-94, 94]) box3({ x0: x - 3, x1: x + 3, y0: Wn.y0, y1: Wn.y1, z0: ZB - 5, z1: ZB }, { front: fr_, left: fl, right: fl });
    box3({ x0: Wn.x0 - 5, x1: Wn.x1 + 5, y0: Wn.y0 - 5, y1: Wn.y0, z0: ZB - 5, z1: ZB }, { front: fr_, bottom: fl });
    for (const [a, b] of [[Wn.x0 - 5, Wn.x0], [Wn.x1, Wn.x1 + 5]]) box3({ x0: a, x1: b, y0: Wn.y0, y1: Wn.y1, z0: ZB - 5, z1: ZB }, { front: fr_ });
    { const P = poly3([[Wn.x0 - 12, Wn.y1 + 5, ZB], [Wn.x1 + 12, Wn.y1 + 5, ZB], [Wn.x1 + 12, Wn.y1 + 34, ZB], [Wn.x0 - 12, Wn.y1 + 34, ZB]]); if (P) { const a = PJ(0, Wn.y1 + 5, ZB), b = PJ(0, Wn.y1 + 34, ZB), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, 'rgba(20,10,24,.45)'); g.addColorStop(1, 'rgba(20,10,24,0)'); ctx.fillStyle = g; ctx.fill(P); } }
    box3({ x0: Wn.x0 - 12, x1: Wn.x1 + 12, y0: Wn.y1, y1: Wn.y1 + 5, z0: ZB - 16, z1: ZB }, { front: shc(sill, -.25), top: sill, left: shc(sill, -.35), right: shc(sill, -.35) });
    const yS = Wn.y1, zS = ZB - 8;
    if (!grey) { sombraContacto(205, 231, zS - 6, zS + 6, { y: yS, round: true, r: 4, a: .5 }); box3({ x0: 208, x1: 228, y0: yS - 14, y1: yS, z0: zS - 6, z1: zS + 6 }, { front: [176, 104, 76], top: [70, 50, 40], right: [140, 80, 60] });
      cil3([218, yS - 14, zS], [216, yS - 34, zS], 4.4, [96, 150, 90], { shine: .7 }); cil3([218, yS - 22, zS], [228, yS - 30, zS], 2.4, [96, 150, 90], { shine: .7 });
      sombraContacto(-236, -220, zS - 5, zS + 5, { y: yS, round: true, r: 3, a: .5 }); cil3([-228, yS, zS], [-228, yS - 10, zS], 5, [236, 226, 214], { shine: .6 });
      box3({ x0: -206, x1: -184, y0: yS - 6, y1: yS, z0: zS - 6, z1: zS + 6 }, { top: [210, 214, 224], front: P => { const Q = poly3(P); if (!Q) return; ctx.fillStyle = 'rgb(40,40,46)'; ctx.fill(Q); const a = PJ(-206, yS - 4, zS - 6), b = PJ(-184, yS - 2, zS - 6); ctx.fillStyle = 'rgb(236,120,168)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1, (b[1] - a[1]) * .5)); } }); }
    else { box3({ x0: 150, x1: 230, y0: yS - 8, y1: yS, z0: zS - 6, z1: zS + 6 }, { front: [210, 212, 216], top: [236, 238, 240] }); box3({ x0: -230, x1: -200, y0: yS - 10, y1: yS, z0: zS - 5, z1: zS + 5 }, { front: [80, 84, 92], top: [110, 114, 120] }); } }
  const D = CB.DOOR, ang = o.doorAng ? o.doorAng(t) : 0, uz = z => (z - CB.ZF) / (ZB - CB.ZF);
  vplane(fs, [CB.X0, CB.ZF], [CB.X0, D.z0], CB.Y0, 0, { u1: uz(D.z0) }); vplane(fs, [CB.X0, D.z1], [CB.X0, ZB], CB.Y0, 0, { u0: uz(D.z1) }); vplane(fs, [CB.X0, D.z0], [CB.X0, D.z1], CB.Y0, -D.h, { u0: uz(D.z0), u1: uz(D.z1), v1: vw(-D.h) });
  { const P = poly3([[CB.X0 - 1, -D.h, D.z0], [CB.X0 - 1, -D.h, D.z1], [CB.X0 - 1, 0, D.z1], [CB.X0 - 1, 0, D.z0]]); if (P) { ctx.fillStyle = 'rgb(200,204,196)'; ctx.fill(P); } }   // el pasillo con luz de oficina
  { const hx = CB.X0, hz = D.z0, ex = hx + Math.sin(ang) * (D.z1 - D.z0), ez = hz + Math.cos(ang) * (D.z1 - D.z0), P = poly3([[hx, -D.h, hz], [ex, -D.h, ez], [ex, 0, ez], [hx, 0, hz]]); if (P) put(D.z1 + 1, () => { ctx.fillStyle = 'rgb(84,86,94)'; ctx.fill(P); }); }
  vplane(fs, [CB.X1, ZB], [CB.X1, CB.ZF], CB.Y0, 0);
  /* el corcho de la pared derecha, los zócalos de goma y la sombra de los rincones */
  vplane(grey ? CBX.boardG : CBX.board, [CB.X1 - 1, 525], [CB.X1 - 1, 395], -218, -128);
  { const zc = { h: 7, d: 1.4, col: [26, 22, 30], sombra: false }; zocalo3D([CB.X0, ZB], [CB.X1, ZB], zc); zocalo3D([CB.X1, ZB], [CB.X1, CB.ZF], zc); zocalo3D([CB.X0, D.z1], [CB.X0, ZB], zc); zocalo3D([CB.X0, CB.ZF], [CB.X0, D.z0], zc);
    /* la sombra de los rincones va horneada en el suelo y al pie de la espuma (texDesgaste): aquí solo el zócalo */ }
  /* el rincón del fondo a la izquierda: la estantería de discos (en el epílogo, un archivador gris); a la derecha, el altavoz en su pie */
  put(700, () => { mueble3D({ x0: -376, x1: -290, y0: -120, y1: 0, z0: 700, z1: 756 }, grey ? { front: P => { const Q = poly3(P); if (!Q) return; ctx.fillStyle = 'rgb(104,106,112)'; ctx.fill(Q); for (let k = 1; k < 4; k++) { const a = PJ(-372, -k * 30, 700), b = PJ(-294, -k * 30, 700); ctx.fillStyle = 'rgb(70,72,78)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(1, PS(700) * 1.2)); const h = PJ(-333, -k * 30 + 14, 699); ctx.fillStyle = 'rgb(170,172,178)'; ctx.fillRect(h[0] - 6 * PS(700), h[1], 12 * PS(700), Math.max(1, 2 * PS(700))); } }, top: [120, 122, 128], right: [86, 88, 94] }
      : { front: CBX.discos, top: [76, 56, 46], right: [48, 34, 30] }, { r: 12, a: .5 }); });
  put(712, () => { const x = 330, z = 730; sombraContacto(x - 22, x + 22, z - 18, z + 18, { round: true, r: 8, a: .45 }); for (const [dx, dz] of [[-20, -10], [20, -10], [0, 18]]) cil3([x, -64, z], [x + dx, 0, z + dz], 1.4, [40, 40, 46], { shine: .6 });
    cil3([x, -64, z], [x, -92, z], 2.2, [60, 60, 68], { shine: .8 });
    box3({ x0: x - 28, x1: x + 28, y0: -172, y1: -92, z0: z - 18, z1: z + 18 }, { top: [50, 48, 54], left: [34, 32, 38], right: [34, 32, 38], front: P => { const Q = poly3(P); if (!Q) return; ctx.fillStyle = 'rgb(28,26,32)'; ctx.fill(Q); const q = PS(z - 18), c = PJ(x, -116, z - 18.5), c2 = PJ(x, -152, z - 18.5);
      ctx.fillStyle = 'rgb(56,54,62)'; ctx.beginPath(); ctx.arc(c[0], c[1], 20 * q, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(16,14,18)'; ctx.beginPath(); ctx.arc(c[0], c[1], 15 * q, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.arc(c[0] - 5 * q, c[1] - 5 * q, 5 * q, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgb(66,64,72)'; ctx.beginPath(); ctx.arc(c2[0], c2[1], 7 * q, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(20,18,22)'; ctx.beginPath(); ctx.arc(c2[0], c2[1], 3.4 * q, 0, TAU); ctx.fill(); } }); });
  if (!grey) vplane(CBX.poster, [CB.X0 + 1, 480], [CB.X0 + 1, 560], -200, -90);
  onAir(o.onAir ?? false, grey ? 'COTIZACIONES 24 H' : 'AL AIRE', grey ? 'rgb(120,240,140)' : 'rgb(255,60,70)');
  listenerCounter(o.listeners ?? 0, t, { label: grey ? 'OYENTES' : 'OYENTES' });
  /* la tira de LED rosa del techo (gris en el epílogo) */
  if (!grey) { const a = PJ(CB.X0, CB.Y0 + 4, ZB - 2), b = PJ(CB.X1, CB.Y0 + 4, ZB - 2); ctx.fillStyle = o.ledOff ? 'rgb(80,50,70)' : 'rgb(255,120,180)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 3); if (!o.ledOff) LGT((a[0] + b[0]) / 2, a[1] + 40, 500 * PS(ZB), '255,100,170', .22); }
  put(CB.DESK.z1, () => cabDesk(t, { grey, ...(o.desk || {}) }));
  if (o.items) o.items(put, t);
  flush();
  /* la ciudad entra por el ventanal (de noche, fría y tenue; en el epílogo gris, la luz plana del día) con su polvo sobre la mesa */
  luzVentana(t, { pts: [[Wn.x0, Wn.y0, ZB - 2], [Wn.x1, Wn.y0, ZB - 2], [Wn.x1, Wn.y1, ZB - 2], [Wn.x0, Wn.y1, ZB - 2]], dir: [-.15, .5, -1], a: grey ? .09 : .06, dust: 45, col: grey ? [222, 228, 238] : [170, 190, 255] });
  if (o.fx) o.fx(t);
  const lc = PJ(0, CB.Y0 + 20, 560); LGT(lc[0], lc[1] + 120, 380 * PS(560), grey ? '220,230,240' : '255,190,220', grey ? .4 : .3);
  lightsComp(0);
}

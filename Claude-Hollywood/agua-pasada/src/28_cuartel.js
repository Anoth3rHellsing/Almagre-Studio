/* =====================================================================
   AGUA PASADA v4 · EL CUARTEL DE A.G.U.A. (bajo el estanque; propio de esta película: el de «Licencia para graznar» no se toca)
   Hecho con el estándar de la habitación de Teo: la luz del estanque entra por el ventanal de la pared izquierda (verde agua de
   día, azul de luna de noche) con franjas en el suelo, haces que tiemblan con el plancton brillando dentro y cáusticas que
   bailan; lámparas de esmalte con su cono, sombra horneada en las texturas, paredes con perspectiva exacta y muebles con volumen.
   Planta (cm, la cámara mira hacia +z; las medidas son las de CU, declarada en graznar/src/20_cuartel.js, que no se redeclara):
     · sala x −620…620, z 0…900 (CU.ZB), techo y −320 (CU.Y0) con vigas en z 290, 490, 690 y dos tuberías que gotean
     · pared del fondo: la pantalla de misión (CU.SCR) con su marco hondo, los ojos de buey en x ±460, el mapa y el reloj
     · pared izquierda: el ventanal al estanque (CQA.WIN, z 420…860, y −285…−115) con sus montantes; delante, el ascensor de
       burbuja (CU.TUBE) y, en la esquina del fondo, la fuente de agua
     · la mesa de Rosa (CQA.MESA, x −300…−80, z 600…680, sobre a 46 cm) con su cajón y la lámpara de banquero
     · la mesa de Ramiro (CQA.MESA2, x 20…200, z 700…760) con la máquina de escribir y el monitor; la consola bajo la pantalla
     · el laboratorio de la Tetera (CU.LAB, sobre a 42) con sus artilugios y la lupa con luz; la estantería del buzo a la derecha
     · tres lámparas colgadas: la del laboratorio (CU.LAMP, se mece con o.lampAng), la de delante y la de la consola
   drawCuartelAP(t, o): o.screen(t) → 'logo' | 'alerta' | (g, w, h) => …; o.lab ({noJar, noUmb}); o.lampAng(t); o.items(put, t);
     o.fx(t); y además o.night (0/1; por defecto de noche si t > 300: el acto I es de día y lo demás, de noche), o.lamps (0…1),
     o.mesa (false: sin la mesa de Rosa), o.lv (nivel del agua en cm), o.arcs (0…1 el agua que entra por las tuberías rotas),
     o.placa (el perchero con la placa), o.off (0…1 pantallas y lámparas que se apagan), o.alarm (0…1 la baliza roja)
   mesaRosa(t, op, carta): la mesa de Rosa con el cajón (op 0…1) y la carta encima; dentro de drawCuartelAP solo apunta su
     estado y la mesa se dibuja una vez (la del decorado). cuartelGoteras(put, t): las goteras con sus cubos.
   cuartelV2(t, o): el cuartel a oscuras y la inundación (o.off, o.lv, o.arcs, o.placa | o.coat, o.items).
   Las texturas se pintan en cqPaint(), que llama valvulasPaint() (27_inunda.js) en la carga.
   ===================================================================== */
const CQA = { Z0: 0, WIN: { x: -632, z0: 420, z1: 860, y0: -285, y1: -115, ym: -200 }, MULL: [530, 640, 750],
  MESA: { x0: -300, x1: -80, z0: 600, z1: 680, top: -46 }, MESA2: { x0: 20, x1: 200, z0: 700, z1: 760, top: -44 }, CONS: { x0: -230, x1: 190, z0: 815, z1: 870 },
  SHELF: { x0: 574, z0: 746, z1: 892, h: 150 }, VIGAS: [290, 490, 690], CUBOS: [[-200, 560, 1], [120, 420, 2], [380, 520, 3], [-420, 360, 4]],
  SILLAS: [[-190, 716, PI], [110, 792, PI + .3], [-70, 790, PI - .25]], PERCH: { x: 380, z: 600 }, FUENTE: { x: -470, z: 862 },
  PIPES: [[-296, 868, 9], [-282, 512, 12]], ROT: [[-420, 868], [-120, 868], [300, 868], [520, 868]] };
const CQX = {}, CQS = { tok: null, mesa: null };
const CQ_LATON = [196, 150, 74], CQ_CALIDA = [255, 222, 168];
/* ---------- pintar una vez ---------- */
/* hormigón encofrado pintado de verde agua: tablas horizontales con su veta, juntas de los paneles, agujeros de los latiguillos,
   manchas de llana, verdín que chorrea y humedad abajo (w × h en cm; la v de la textura va de arriba abajo) */
function cqHormigon(w, h, o = {}) {
  const T = tex(w, h, o.d ?? 1.25), g = T.g, r = mulberry32(o.seed ?? 1), c = o.c ?? [104, 150, 140], bw = o.board ?? 15;
  g.fillStyle = cssc(c); g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += bw) { g.fillStyle = cssc(shc(c, (r() - .5) * .08)); g.fillRect(0, y, w, bw);
    for (let k = 0; k < w / 24; k++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '16,40,36'},${.025 + r() * .045})`; g.fillRect(r() * w, y + r() * bw, 16 + r() * 110, .5 + r() * .7); }
    g.fillStyle = 'rgba(16,40,36,.28)'; g.fillRect(0, y, w, .8); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, y + .9, w, .6); }
  const pw = o.panel ?? 244; for (let x = pw * .37; x < w; x += pw) { g.fillStyle = 'rgba(16,40,36,.35)'; g.fillRect(x, 0, 1.5, h); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(x + 1.5, 0, .8, h); }
  for (let x = pw * .37 - pw / 2; x < w; x += pw / 2) for (let y = 30; y < h - 10; y += 75) { if (x < 4) continue; g.fillStyle = 'rgba(12,30,28,.55)'; g.beginPath(); g.arc(x, y, 2.3, 0, TAU); g.fill(); g.fillStyle = 'rgba(230,250,240,.18)'; g.beginPath(); g.arc(x - .5, y - .6, 1.2, 0, TAU); g.fill(); }
  g.globalCompositeOperation = 'multiply'; for (let i = 0; i < w * h / 3500; i++) { const x = r() * w, y = r() * h, rr = 14 + r() * 70, rg = g.createRadialGradient(x, y, 0, x, y, rr), cc = r() < .55 ? [150, 176, 168] : [230, 240, 236]; rg.addColorStop(0, cssc(cc, .28)); rg.addColorStop(1, cssc(cc, 0)); g.fillStyle = rg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  g.globalCompositeOperation = 'source-over'; for (let i = 0; i < w * h / 60; i++) { g.fillStyle = `rgba(${r() < .5 ? '20,40,38' : '230,246,240'},${r() * .14})`; g.fillRect(r() * w, r() * h, .7, .7); }
  return T;
}
/* oclusión ambiente horneada: oscurece los bordes (cm) [arriba, abajo, izquierda, derecha] de una textura */
function cqAO(T, e, a = .5, col = [16, 40, 44]) { const g = T.g, w = T.w, h = T.h; g.save(); g.globalCompositeOperation = 'multiply';
  const band = (x0, y0, x1, y1, rx, ry, rw, rh) => { if (!rw || !rh) return; const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, cssc(col, a)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(rx, ry, rw, rh); };
  band(0, 0, 0, e[0], 0, 0, w, e[0]); band(0, h, 0, h - e[1], 0, h - e[1], w, e[1]); band(0, 0, e[2], 0, 0, 0, e[2], h); band(w, 0, w - e[3], 0, w - e[3], 0, e[3], h); g.restore(); }
/* zócalo pintado (esmalte verde oscuro brillante, desconchado) con el filete amarillo de aviso */
function cqZocalo(g, w, y, h, seed) { const r = mulberry32(seed), gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgb(72,108,102)'); gr.addColorStop(1, 'rgb(54,84,80)'); g.fillStyle = gr; g.fillRect(0, y, w, h);
  g.fillStyle = 'rgba(220,240,230,.22)'; g.fillRect(0, y + 2, w, 1); g.fillStyle = 'rgb(214,176,60)'; g.fillRect(0, y - 3, w, 3); g.fillStyle = 'rgba(30,24,10,.4)'; g.fillRect(0, y, w, 1);
  for (let i = 0; i < w / 9; i++) { const x = r() * w, yy = y + r() * h, rr = .8 + r() * 3.2; g.fillStyle = 'rgba(120,150,140,.55)'; g.beginPath(); g.ellipse(x, yy, rr * 1.4, rr, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(20,34,32,.4)'; g.beginPath(); g.ellipse(x + .5, yy + .6, rr * 1.4, rr * .7, 0, 0, PI); g.fill(); }
  for (let i = 0; i < w / 14; i++) { const x = r() * w, L = 6 + r() * 26, gg = g.createLinearGradient(0, y + h - L, 0, y + h); gg.addColorStop(0, 'rgba(110,70,40,0)'); gg.addColorStop(1, 'rgba(110,70,40,.4)'); g.fillStyle = gg; g.fillRect(x, y + h - L, 1 + r() * 2.5, L); } }
/* el agua del estanque vista desde dentro por el ventanal: luz que baja de la superficie, fondo de cantos y algas, una rueda
   de bicicleta hundida y una bota (de día verde agua, de noche azul de luna) */
function cqEstanque(night) {
  const w = 640, h = 360, T = tex(w, h, 1), g = T.g, r = mulberry32(night ? 1902 : 1901);
  const gr = g.createLinearGradient(0, 0, 0, h); if (night) { gr.addColorStop(0, 'rgb(46,84,118)'); gr.addColorStop(.45, 'rgb(18,40,64)'); gr.addColorStop(1, 'rgb(6,16,26)'); } else { gr.addColorStop(0, 'rgb(176,238,220)'); gr.addColorStop(.4, 'rgb(80,170,160)'); gr.addColorStop(1, 'rgb(18,64,64)'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  /* rayos de luz inclinados que bajan desde la superficie */ g.globalCompositeOperation = 'screen'; for (let i = 0; i < 9; i++) { const x = r() * w, ww = 14 + r() * 40, gg = g.createLinearGradient(0, 0, 0, h * .9); gg.addColorStop(0, night ? 'rgba(120,170,230,.32)' : 'rgba(230,255,240,.42)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gg; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + ww, 0); g.lineTo(x + ww - 90, h); g.lineTo(x - 90 - ww * .5, h); g.closePath(); g.fill(); }
  g.globalCompositeOperation = 'source-over';
  /* el fondo: barro, cantos y algas lejanas en silueta */ const bot = h - 70; g.fillStyle = night ? 'rgb(8,18,24)' : 'rgb(40,70,58)'; g.beginPath(); g.moveTo(0, bot); for (let x = 0; x <= w; x += 20) g.lineTo(x, bot + Math.sin(x * .03) * 8 + r() * 6); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  for (let i = 0; i < 40; i++) { const x = r() * w, y = bot + 6 + r() * 60, rr = 4 + r() * 14; g.fillStyle = cssc(night ? shc([30, 44, 54], (r() - .5) * .3) : shc([110, 120, 100], (r() - .5) * .3)); g.beginPath(); g.ellipse(x, y, rr * 1.3, rr * .8, 0, 0, TAU); g.fill(); g.fillStyle = night ? 'rgba(120,160,200,.15)' : 'rgba(220,255,230,.25)'; g.beginPath(); g.ellipse(x - rr * .3, y - rr * .4, rr * .6, rr * .25, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < 26; i++) { const x = r() * w, hh = 60 + r() * 170, c = night ? [20, 44, 50] : [46, 104, 76]; g.strokeStyle = cssc(shc(c, (r() - .5) * .3), .85); g.lineWidth = 2 + r() * 4; g.beginPath(); g.moveTo(x, bot + 10); g.bezierCurveTo(x + (r() - .5) * 40, bot - hh * .4, x + (r() - .5) * 50, bot - hh * .7, x + (r() - .5) * 30, bot - hh); g.stroke(); }
  /* la rueda de bicicleta hundida y la bota */ g.strokeStyle = night ? 'rgba(80,100,120,.7)' : 'rgba(60,70,64,.85)'; g.lineWidth = 3; g.beginPath(); g.ellipse(470, bot + 4, 40, 30, -.3, 0, TAU); g.stroke(); g.lineWidth = .8; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.moveTo(470, bot + 4); g.lineTo(470 + Math.cos(a) * 40 * .95, bot + 4 + Math.sin(a) * 30 * .95); g.stroke(); }
  g.fillStyle = night ? 'rgb(24,26,34)' : 'rgb(60,46,40)'; g.beginPath(); g.moveTo(150, bot + 10); g.lineTo(150, bot - 22); g.lineTo(168, bot - 22); g.lineTo(170, bot); g.lineTo(196, bot + 4); g.lineTo(196, bot + 12); g.closePath(); g.fill();
  /* motas suspendidas */ for (let i = 0; i < 300; i++) { g.fillStyle = night ? `rgba(150,190,230,${r() * .25})` : `rgba(230,255,240,${r() * .35})`; g.fillRect(r() * w, r() * h, 1.2, 1.2); }
  return T;
}
/* cáusticas: la red de luz que deja el agua al moverse (Voronoi en un toro, F2 − F1), una sola baldosa que se repite */
function cqCaustTex(cols, n = 256) {
  const r = mulberry32(1907), P = Array.from({ length: 30 }, () => [r() * n, r() * n]), V = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let f1 = 1e9, f2 = 1e9; for (const [px, py] of P) { let dx = Math.abs(x - px), dy = Math.abs(y - py); if (dx > n / 2) dx = n - dx; if (dy > n / 2) dy = n - dy; const d = dx * dx + dy * dy; if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d; }
    V[y * n + x] = Math.pow(clamp(1 - (Math.sqrt(f2) - Math.sqrt(f1)) / 9), 2.4) * (.55 + .45 * N2(x / n * 6, y / n * 6 + 3)); }
  return cols.map(col => { const c = mk(n, n), g = c.getContext('2d'), im = g.createImageData(n, n); for (let i = 0; i < n * n; i++) { im.data[i * 4] = col[0] * V[i]; im.data[i * 4 + 1] = col[1] * V[i]; im.data[i * 4 + 2] = col[2] * V[i]; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); return { c, g, w: 100, h: 100, d: n / 100 }; });
}
function cqPaint() {
  const W_ = CU.X1 - CU.X0, H_ = -CU.Y0, D_ = CU.ZB - CQA.Z0, WN = CQA.WIN, X = x => x - CU.X0;
  /* pared del fondo: hormigón verde agua, zócalo de esmalte, el mapa del estanque, la plantilla de A.G.U.A. y NIVEL −3 */
  CQX.back = cqHormigon(W_, H_, { seed: 1911 }); { const g = CQX.back.g; cqZocalo(g, W_, H_ - 62, 62, 1912);
    /* el mapa del estanque clavado con chinchetas: la orilla, el invernadero, el cuartel marcado con una gota */
    const mx = X(-398), my = 64; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(mx + 3, my + 4, 108, 80); g.fillStyle = 'rgb(226,220,196)'; g.fillRect(mx, my, 108, 80); g.strokeStyle = 'rgb(70,110,150)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(mx + 54, my + 44, 40, 24, .1, 0, TAU); g.stroke(); g.fillStyle = 'rgba(90,150,200,.45)'; g.fill();
    g.strokeStyle = 'rgba(60,60,60,.6)'; g.lineWidth = .6; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(mx + 6, my + 10 + k * 15); g.lineTo(mx + 30, my + 12 + k * 15); g.stroke(); } g.fillStyle = 'rgb(200,40,40)'; g.beginPath(); g.moveTo(mx + 60, my + 34); g.bezierCurveTo(mx + 66, my + 42, mx + 66, my + 50, mx + 60, my + 51); g.bezierCurveTo(mx + 54, my + 50, mx + 54, my + 42, mx + 60, my + 34); g.fill();
    g.fillStyle = 'rgb(40,40,40)'; g.font = '700 7px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('ESTANQUE · PLANTA', mx + 54, my + 76); for (const [px, py] of [[4, 4], [104, 4], [4, 76], [104, 76]]) { g.fillStyle = 'rgb(200,50,40)'; g.beginPath(); g.arc(mx + px, my + py, 2.2, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(232,226,200,.5)'; g.font = '22px "Bebas Neue", sans-serif'; g.textAlign = 'left'; g.fillText('NIVEL −3', X(-398), 52);
    drVerdin(g, W_, H_, 46, 1913); drHumedad(g, W_, H_, 1914); cqAO(CQX.back, [70, 30, 60, 60], .5); }
  /* paredes de los lados (la izquierda con el ventanal: su marco de chapa remachada se pinta y el hueco se recorta después) */
  CQX.left = cqHormigon(D_, H_, { seed: 1915 }); { const g = CQX.left.g, u = z => z - CQA.Z0, v = y => y - CU.Y0; cqZocalo(g, D_, H_ - 62, 62, 1916);
    const x0 = u(WN.z0) - 16, x1 = u(WN.z1) + 16, y0 = v(WN.y0) - 16, y1 = v(WN.y1) + 16, gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgb(70,92,90)'); gr.addColorStop(1, 'rgb(46,64,62)'); g.fillStyle = gr; g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, 22); g.fill();
    g.strokeStyle = 'rgba(210,236,226,.3)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2, 21); g.stroke();
    for (let x = x0 + 10; x < x1 - 4; x += 18) for (const y of [y0 + 7, y1 - 7]) { g.fillStyle = 'rgba(10,20,20,.55)'; g.beginPath(); g.arc(x + .5, y + .6, 2, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,226,214,.55)'; g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill(); }
    for (let y = y0 + 22; y < y1 - 16; y += 18) for (const x of [x0 + 7, x1 - 7]) { g.fillStyle = 'rgba(10,20,20,.55)'; g.beginPath(); g.arc(x + .5, y + .6, 2, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,226,214,.55)'; g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill(); }
    for (let i = 0; i < 30; i++) { const x = x0 + 10 + i * (x1 - x0 - 20) / 30, L = 10 + hsh(i, 3) * 50, gg = g.createLinearGradient(0, y1, 0, y1 + L); gg.addColorStop(0, 'rgba(120,80,40,.45)'); gg.addColorStop(1, 'rgba(120,80,40,0)'); g.fillStyle = gg; g.fillRect(x, y1, 1.4, L); }
    drVerdin(g, D_, H_, 30, 1917); drHumedad(g, D_, H_, 1918); cqAO(CQX.left, [70, 30, 0, 70], .45); }
  CQX.right = cqHormigon(D_, H_, { seed: 1919 }); { const g = CQX.right.g; cqZocalo(g, D_, H_ - 62, 62, 1920); drVerdin(g, D_, H_, 30, 1921); drHumedad(g, D_, H_, 1922); cqAO(CQX.right, [70, 30, 70, 0], .45); }
  /* techo: hormigón más oscuro con las manchas de las goteras y el hollín encima de las lámparas */
  CQX.ceil = cqHormigon(W_, D_, { seed: 1923, c: [76, 104, 100], board: 18, d: .8 }); { const g = CQX.ceil.g, U_ = x => x - CU.X0, V = z => CU.ZB - z;
    for (const [x, z] of CQA.CUBOS) { for (let k = 3; k > 0; k--) { const rr = 10 + k * 9, rg = g.createRadialGradient(U_(x), V(z), rr * .3, U_(x), V(z), rr); rg.addColorStop(0, 'rgba(40,60,50,.4)'); rg.addColorStop(.85, 'rgba(110,80,40,.35)'); rg.addColorStop(1, 'rgba(110,80,40,0)'); g.fillStyle = rg; g.fillRect(U_(x) - rr, V(z) - rr, rr * 2, rr * 2); } }
    for (const [x, z] of [[140, 620], [-210, 450], [-10, 780]]) { const rg = g.createRadialGradient(U_(x), V(z), 0, U_(x), V(z), 50); rg.addColorStop(0, 'rgba(20,24,20,.45)'); rg.addColorStop(1, 'rgba(20,24,20,0)'); g.fillStyle = rg; g.fillRect(U_(x) - 50, V(z) - 50, 100, 100); }
    cqAO(CQX.ceil, [60, 0, 70, 70], .6); }
  /* suelo: linóleo en damero verde gastado, con el camino de las pisadas, el aro amarillo del ascensor y lo mojado bajo los cubos */
  CQX.floor = (() => { const w = W_, h = D_, T = tex(w, h, .9), g = T.g, r = mulberry32(1924), S = 50, U_ = x => x - CU.X0, V = z => CU.ZB - z;
    for (let y = 0; y < h; y += S) for (let x = 0; x < w; x += S) { const k = ((x + y) / S) % 2, c = shc(k ? [86, 118, 110] : [64, 92, 88], (r() - .5) * .06); g.fillStyle = cssc(c); g.fillRect(x, y, S, S);
      for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${r() < .5 ? '230,246,236' : '20,40,36'},${.08 + r() * .14})`; g.fillRect(x + r() * S, y + r() * S, .9 + r() * 1.4, .9 + r() * 1.2); } }
    g.strokeStyle = 'rgba(20,36,34,.5)'; g.lineWidth = 1; for (let x = 0; x <= w; x += S) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += S) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let i = 0; i < 70; i++) { const u = i / 70, x = lerp(-480, 120, u) + Math.sin(u * 9) * 30, z = lerp(640, 470, u); g.fillStyle = 'rgba(220,240,230,.045)'; g.beginPath(); g.ellipse(U_(x), V(z), 60, 34, 0, 0, TAU); g.fill(); }
    for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h; g.strokeStyle = 'rgba(20,30,28,.25)'; g.lineWidth = .8 + r(); g.beginPath(); g.arc(x, y, 4 + r() * 10, r() * TAU, r() * TAU + 1.2); g.stroke(); }
    { const cx = U_(CU.TUBE.x), cy = V(CU.TUBE.z); g.strokeStyle = 'rgb(214,176,60)'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, CU.TUBE.r + 26, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(30,24,10,.5)'; g.setLineDash([8, 8]); g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, CU.TUBE.r + 26, 0, TAU); g.stroke(); g.setLineDash([]); }
    for (const [x, z] of CQA.CUBOS) { const rg = g.createRadialGradient(U_(x), V(z), 0, U_(x), V(z), 46); rg.addColorStop(0, 'rgba(20,40,40,.45)'); rg.addColorStop(1, 'rgba(20,40,40,0)'); g.fillStyle = rg; g.fillRect(U_(x) - 46, V(z) - 46, 92, 92); }
    cqAO(T, [40, 0, 50, 50], .55); return T; })();
  for (const [T, k] of [[CQX.back, .32], [CQX.left, .4], [CQX.right, .42], [CQX.ceil, .5], [CQX.floor, .3]]) texShade(T, [24, 60, 70], k);
  /* el hueco del ventanal (esquinas redondas) se recorta de la pared izquierda después de sombrear */
  { const g = CQX.left.g; g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); g.roundRect(WN.z0 - CQA.Z0, WN.y0 - CU.Y0, WN.z1 - WN.z0, WN.y1 - WN.y0, 12); g.fill(); g.restore(); }
  CQX.outD = cqEstanque(0); CQX.outN = cqEstanque(1); [CQX.causD, CQX.causN] = cqCaustTex([[190, 255, 236], [140, 190, 255]]);
  CQX.wood = texShade(matWood(240, 90, { seed: 1925, c: [150, 102, 66], plank: 18 }), [40, 50, 60], .2); CQX.wood2 = texShade(matWood(330, 90, { seed: 1926, c: [128, 96, 70], plank: 15 }), [40, 50, 60], .25);
}
/* ---------- la luz del estanque por el ventanal ---------- */
function cqSol(t, night, k = 1) { const W_ = CQA.WIN;
  SOL.win = { x: W_.x, z0: W_.z0, z1: W_.z1, y0: W_.y0, y1: W_.y1 }; SOL.n = 2; SOL.open = .93; SOL.gapTop = 0; SOL.d = null;
  /* el agua de encima se mueve: la dirección y la fuerza tiemblan un poco (siempre función de t) */
  SOL.dir = [1, .5 + .012 * Math.sin(t * 1.3), .25 + .016 * Math.sin(t * .9 + 1)]; const fl = 1 + .07 * Math.sin(t * 2.1) + .05 * Math.sin(t * 5.3 + 2);
  if (night) { SOL.col = [112, 170, 236]; SOL.k = .7 * k * fl; SOL.shaft = .1; } else { SOL.col = [166, 242, 222]; SOL.k = 1.15 * k * fl; SOL.shaft = .15; }
  SOL.amb = [30, 70, 80]; SOL.ambA = 0; }
/* la mancha del ventanal en el suelo (polígono 3D, recortado a la sala) */
function cqMancha() { if (!SOL.d) solNorm(); const W_ = SOL.win, d = SOL.d, P = [[W_.x, W_.y0, W_.z0], [W_.x, W_.y0, W_.z1], [W_.x, W_.y1, W_.z1], [W_.x, W_.y1, W_.z0]].map(p => { const k = -p[1] / d[1]; return [p[0] + d[0] * k, -.4, p[2] + d[2] * k]; });
  let Q = clipAx(P, 2, CU.ZB, -1); if (Q.length > 2) Q = clipAx(Q, 0, CU.X1, -1); return Q; }
/* los montantes del ventanal como oclusores (franjas de sombra en el suelo) */
function cqOccWin() { const W_ = CQA.WIN, o = []; for (const z of CQA.MULL) o.push({ pts: [[W_.x, W_.y0, z - 5], [W_.x, W_.y0, z + 5], [W_.x, W_.y1, z + 5], [W_.x, W_.y1, z - 5]], a: .85 }); return o; }
/* cáusticas en la mancha del suelo: dos capas de la misma red que se mueven en sentidos distintos */
function cqCausticas(t, Q, a, T) { if (a < .01 || Q.length < 3) return; const P = poly3(Q); if (!P) return; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const q of Q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[2]); z1 = Math.max(z1, q[2]); }
  z0 = Math.max(z0, CAM.z + 20); if (z1 <= z0) return;
  ctx.save(); ctx.clip(P); ctx.globalCompositeOperation = 'screen';
  for (const [S, vx, vz, al] of [[86, 6, 4, a], [118, -4.5, 7, a * .8]]) { ctx.globalAlpha = clamp(al); const ox = ((t * vx) % S + S) % S, oz = ((t * vz) % S + S) % S;
    for (let x = Math.floor((x0 - ox) / S) * S + ox; x < x1; x += S) for (let z = Math.floor((z0 - oz) / S) * S + oz; z < z1; z += S) { const za = Math.max(z, z0), zb = Math.min(z + S, z1); if (zb - za < 1) continue; hplane(T, x, x + S, z, z + S, -.6, { noclip: true }); } }
  ctx.restore(); ctx.globalAlpha = 1; }
/* los haces que tiemblan: rebanadas finas del ventanal que se encienden y se apagan al ritmo del agua de encima */
function cqRayos(t, k) { if (k < .005) return; const W_ = CQA.WIN, d = SOL.d, hit = p => { const s = -p[1] / d[1]; return [p[0] + d[0] * s, 0, p[2] + d[2] * s]; };
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 9; i++) { const span = W_.z1 - W_.z0, zc = W_.z0 + ((hsh(i, 3) * span + t * (6 + hsh(i, 4) * 8)) % span), w = 5 + hsh(i, 5) * 12, f = Math.pow(.5 + .5 * Math.sin(t * (1.3 + hsh(i, 6) * 1.6) + i * 2.1), 3), al = k * f; if (al < .004) continue;
    const top = [[W_.x, W_.y0, zc - w], [W_.x, W_.y0, zc + w], [W_.x, W_.y1, zc + w], [W_.x, W_.y1, zc - w]], all = clipNear(top.concat(top.map(hit))); if (all.length < 3) continue;
    const h = hull2(pj3(all)), a = PJ(W_.x, (W_.y0 + W_.y1) / 2, zc), b = PJ(...hit([W_.x, W_.y1, zc])), gr = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, cssc(SOL.col, al)); gr.addColorStop(1, cssc(SOL.col, 0)); ctx.fillStyle = gr; ctx.fill(pPolys([h])); }
  ctx.restore(); }
/* ---------- lo de fuera del ventanal: el estanque con sus peces, las algas que se mecen y las burbujas ---------- */
function cqFuera(t, night) {
  const W_ = CQA.WIN, X = CU.X0 - 130, s0 = PS((W_.z0 + W_.z1) / 2);
  /* (en tiras: es agua turbia sin juntas, y casi todo el plano queda tapado por la pared; por píxel costaría el triple) */
  vplane(night ? CQX.outN : CQX.outD, [X, W_.z0 - 80], [X, W_.z1 + 80], W_.y0 - 60, W_.y1 + 80, { strips: true, n: 16 });
  /* luz que baja desde la superficie: franjas que se desplazan despacio */ ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 5; i++) { const z = W_.z0 - 60 + ((hsh(i, 1) * 600 + t * 9) % 600), w = 14 + hsh(i, 2) * 26, P = poly3([[X + 10, W_.y0 - 60, z], [X + 10, W_.y0 - 60, z + w], [X + 10, W_.y1 + 80, z + w - 90], [X + 10, W_.y1 + 80, z - 90]]); if (!P) continue; const al = (night ? .1 : .2) * (.6 + .4 * Math.sin(t * 1.1 + i * 2)); ctx.fillStyle = night ? `rgba(130,180,240,${al})` : `rgba(230,255,240,${al})`; ctx.fill(P); }
  ctx.restore();
  /* peces (carpas y plateados) que cruzan por el plano x = X + 40, con la cola que culebrea */
  for (let i = 0; i < 6; i++) { const span = 760, dir = i % 2 ? 1 : -1, sp = 16 + hsh(i, 7) * 18, u = ((hsh(i, 8) * span + t * sp) % span), z = dir > 0 ? W_.z0 - 160 + u : W_.z1 + 160 - u, y = W_.y0 + 20 + hsh(i, 9) * 130 + Math.sin(t * .7 + i) * 8, L = 16 + hsh(i, 10) * 18, x = X + 30 + hsh(i, 11) * 40;
    const wig = Math.sin(t * 7 + i * 3) * L * .18, col = night ? [40, 60, 80] : [[240, 150, 70], [210, 220, 220], [250, 120, 100], [236, 200, 90]][i % 4];
    const body = poly3([[x, y, z + dir * L * .5], [x, y - L * .22, z + dir * L * .1], [x, y - L * .16, z - dir * L * .3], [x, y + wig * .2, z - dir * L * .42], [x, y + L * .16, z - dir * L * .3], [x, y + L * .2, z + dir * L * .1]]);
    if (body) { ctx.fillStyle = cssc(col, night ? .7 : .95); ctx.fill(body); } const tail = poly3([[x, y + wig * .2, z - dir * L * .4], [x, y - L * .26 + wig, z - dir * L * .72], [x, y + L * .26 + wig, z - dir * L * .72]]); if (tail) { ctx.fillStyle = cssc(shc(col, -.15), night ? .7 : .9); ctx.fill(tail); }
    if (!night) { const e = PJ(x, y - L * .04, z + dir * L * .32); ctx.fillStyle = 'rgb(20,20,24)'; ctx.fillRect(e[0] - .8 * s0, e[1] - .8 * s0, 1.6 * s0, 1.6 * s0); } }
  /* algas cercanas que se mecen y burbujas que suben */ ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const z = W_.z0 - 30 + hsh(i, 12) * (W_.z1 - W_.z0 + 60), x = X + 70 + hsh(i, 13) * 30, h = 60 + hsh(i, 14) * 110, yb = W_.y1 + 70, c = night ? [18, 40, 46] : [40, 110, 70]; ctx.strokeStyle = cssc(shc(c, (hsh(i, 15) - .5) * .4), .9); ctx.lineWidth = Math.max(1, (3 + hsh(i, 16) * 4) * s0); ctx.beginPath();
    for (let k = 0; k <= 8; k++) { const u = k / 8, p = PJ(x, yb - h * u, z + Math.sin(t * 1.2 + i + u * 3) * 16 * u); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
  for (let i = 0; i < 16; i++) { const ph = (t * (.12 + hsh(i, 17) * .1) + hsh(i, 18)) % 1, z = W_.z0 + hsh(i, 19) * (W_.z1 - W_.z0) + Math.sin(t * 2 + i) * 4, p = PJ(X + 60, W_.y1 + 60 - ph * 320, z), r = (1 + hsh(i, 20) * 2.2) * s0; ctx.strokeStyle = night ? 'rgba(150,190,230,.45)' : 'rgba(230,255,250,.75)'; ctx.lineWidth = Math.max(.5, .6 * s0); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.stroke(); }
}
/* el ventanal: el vidrio, los montantes de hierro, la jamba y el alféizar (lo que hay detrás del plano de la pared) */
function cqVentanal(t, night) { const W_ = CQA.WIN, x = W_.x, c = [60, 86, 84];
  { const P = poly3([[x + 2, W_.y0, W_.z0], [x + 2, W_.y0, W_.z1], [x + 2, W_.y1, W_.z1], [x + 2, W_.y1, W_.z0]]); if (P) { ctx.fillStyle = night ? 'rgba(120,170,220,.06)' : 'rgba(200,255,240,.08)'; ctx.fill(P);
    ctx.save(); ctx.clip(P); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 4; i++) { const z = W_.z0 + 40 + i * 110 + hsh(i, 2) * 30, Q = poly3([[x + 2, W_.y0, z], [x + 2, W_.y0, z + 18 + i * 4], [x + 2, W_.y1, z - 50 + i * 4], [x + 2, W_.y1, z - 68]]); if (Q) { ctx.fillStyle = `rgba(255,255,255,${.05 + .03 * i % 2})`; ctx.fill(Q); } }
      for (let i = 0; i < 24; i++) { const ph = ((t * .05 + hsh(i, 5)) % 1), p = PJ(x + 2, W_.y0 + 10 + (hsh(i, 6) * .6 + ph * .4) * (W_.y1 - W_.y0 - 20), W_.z0 + hsh(i, 7) * (W_.z1 - W_.z0)), s = PS(W_.z0 + hsh(i, 7) * (W_.z1 - W_.z0)); ctx.fillStyle = 'rgba(240,255,255,.35)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], .9 * s, 1.3 * s, 0, 0, TAU); ctx.fill(); }
      ctx.restore(); } }
  for (const z of CQA.MULL) box3({ x0: x - 8, x1: x + 6, y0: W_.y0, y1: W_.y1, z0: z - 5, z1: z + 5 }, { front: shc(c, -.15), right: shc(c, .05), left: shc(c, -.3) });
  for (const [ya, yb] of [[W_.y0, W_.y0 + 7], [W_.ym, W_.ym + 7]]) box3({ x0: x - 8, x1: x + 6, y0: ya, y1: yb, z0: W_.z0, z1: W_.z1 }, { bottom: shc(c, -.35), top: shc(c, .1), right: c });
  holeReveal('x', CU.X0, W_.z0, W_.z1, W_.y0, W_.y1, -26, [66, 92, 90]);
  { const P = poly3([[CU.X0, W_.y1, W_.z0], [CU.X0 - 26, W_.y1, W_.z0], [CU.X0 - 26, W_.y1, W_.z1], [CU.X0, W_.y1, W_.z1]]); if (P) { ctx.fillStyle = 'rgb(84,112,108)'; ctx.fill(P); } } }
/* ---------- piezas con volumen ---------- */
/* caja orientada: B local {x0..x1, y0..y1, z0..z1} con el giro M = {x, y, z, yaw, roll} (roll gira en el plano x-y); col [r,g,b].
   Solo pinta las caras que miran a la cámara, de la más lejana a la más cercana, con un tono por orientación */
function cqXf(M) { const cy = Math.cos(M.yaw || 0), sy = Math.sin(M.yaw || 0), cr = Math.cos(M.roll || 0), sr = Math.sin(M.roll || 0), cp = Math.cos(M.pitch || 0), sp = Math.sin(M.pitch || 0);
  return (x, y, z) => { let X = x * cr - y * sr, Y = x * sr + y * cr, Z = z; const Y2 = Y * cp - Z * sp, Z2 = Y * sp + Z * cp; Y = Y2; Z = Z2; return [M.x + X * cy - Z * sy, M.y + Y, M.z + X * sy + Z * cy]; }; }
function cqOBox(f, B, col, o = {}) { const P = [[B.x0, B.y0, B.z0], [B.x1, B.y0, B.z0], [B.x1, B.y1, B.z0], [B.x0, B.y1, B.z0], [B.x0, B.y0, B.z1], [B.x1, B.y0, B.z1], [B.x1, B.y1, B.z1], [B.x0, B.y1, B.z1]].map(p => f(...p));
  const F = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [4, 5, 1, 0], [3, 2, 6, 7]], L = [-.35, -.85, -.4], out = [];
  for (const q of F) { const a = P[q[0]], b = P[q[1]], c = P[q[2]], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], m = Math.hypot(...n) || 1;
    const cx = (a[0] + c[0]) / 2, cyy = (a[1] + c[1]) / 2, cz = (a[2] + c[2]) / 2; if (n[0] * (CAM.x - cx) + n[1] * (CAM.y - cyy) + n[2] * (CAM.z - cz) <= 0) continue;
    const lit = (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / m; out.push([Math.hypot(cx - CAM.x, cyy - CAM.y, cz - CAM.z), q.map(i => P[i]), lit]); }
  out.sort((p, q) => q[0] - p[0]); for (const [, pts, lit] of out) { const Q = poly3(pts); if (!Q) continue; ctx.fillStyle = cssc(shc(col, lit > 0 ? lit * .3 : lit * .45), o.a ?? 1); ctx.fill(Q); if (o.edge) { ctx.strokeStyle = cssc(shc(col, -.5), .5); ctx.lineWidth = Math.max(.4, .6 * PS(pts[0][2])); ctx.stroke(Q); } } }
/* lámpara de esmalte colgada (verde por fuera, crema por dentro), con su cable; on = 0…1 */
function cqLampara(x, y, z, on, ang = 0) { const top = PJ(x - Math.sin(ang) * (y - CU.Y0), CU.Y0, z), c = PJ(x, y, z), s = PS(z);
  ctx.strokeStyle = 'rgb(20,26,24)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1] - 16 * s); ctx.stroke();
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(-ang);
  const g = ctx.createLinearGradient(-26 * s, 0, 26 * s, 0); g.addColorStop(0, 'rgb(26,60,46)'); g.addColorStop(.3, 'rgb(76,138,108)'); g.addColorStop(.55, 'rgb(46,96,74)'); g.addColorStop(1, 'rgb(16,40,30)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-27 * s, 0); ctx.quadraticCurveTo(-24 * s, -12 * s, -7 * s, -16 * s); ctx.lineTo(7 * s, -16 * s); ctx.quadraticCurveTo(24 * s, -12 * s, 27 * s, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(40,46,42)'; ctx.fillRect(-4 * s, -21 * s, 8 * s, 6 * s);
  ctx.fillStyle = on > .05 ? `rgba(255,${236 + 14 * on | 0},${190 + 40 * on | 0},${.35 + .65 * on})` : 'rgb(70,76,70)'; ctx.beginPath(); ctx.ellipse(0, 0, 25 * s, 4.4 * s, 0, 0, TAU); ctx.fill();
  if (on > .05) { ctx.fillStyle = `rgba(255,255,240,${on})`; ctx.beginPath(); ctx.ellipse(0, 1.5 * s, 7 * s, 4 * s, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); }
/* las lámparas del techo (para conoLuz y conoVol): la del laboratorio se mece */
function cqLamps(t, k, ang, night) { const L = CU.LAMP, len = L.y - CU.Y0, CQ_CALIDA = night ? [255, 206, 142] : [255, 226, 176];
  return [{ x: L.x + Math.sin(ang) * len, y: CU.Y0 + Math.cos(ang) * len + 2, z: L.z, r0: 18, rf: 128, col: CQ_CALIDA, k: .95 * k, vol: .3, glow: 150, ang },
    { x: -210, y: -246, z: 450, r0: 18, rf: 132, col: CQ_CALIDA, k: .85 * k, vol: .26, glow: 150, ang: 0 }, { x: -10, y: -288, z: 780, r0: 18, rf: 122, col: CQ_CALIDA, k: .8 * k, vol: .24, glow: 140, ang: 0 }]; }
/* el ojo de buey: hueco hondo, el estanque con peces y luz, el vidrio con su brillo y el aro de latón con pernos */
function cqOjo(t, x, y, z, R, night) { const c = PJ(x, y, z), r = R * PS(z);
  ctx.fillStyle = 'rgba(8,20,20,.6)'; ctx.beginPath(); ctx.arc(c[0] + .06 * r, c[1] + .1 * r, r * 1.2, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.clip();
  const g = ctx.createLinearGradient(0, c[1] - r, 0, c[1] + r); if (night) { g.addColorStop(0, 'rgb(40,80,116)'); g.addColorStop(1, 'rgb(6,16,26)'); } else { g.addColorStop(0, 'rgb(150,226,214)'); g.addColorStop(1, 'rgb(16,62,70)'); } ctx.fillStyle = g; ctx.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r);
  ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 4; i++) { const xx = c[0] - r + (((t * 10 + i * 41) * r / 50) % (2 * r)), gg = ctx.createLinearGradient(0, c[1] - r, 0, c[1] + r); gg.addColorStop(0, night ? 'rgba(120,170,230,.25)' : 'rgba(230,255,240,.35)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(xx, c[1] - r); ctx.lineTo(xx + r * .12, c[1] - r); ctx.lineTo(xx - r * .3, c[1] + r); ctx.lineTo(xx - r * .45, c[1] + r); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = night ? 'rgb(10,22,28)' : 'rgb(36,76,60)'; for (let i = 0; i < 7; i++) { const bx = c[0] - r + i * r * .34, h = r * (.3 + hsh(i, x) * .5); ctx.beginPath(); ctx.moveTo(bx, c[1] + r); ctx.quadraticCurveTo(bx + Math.sin(t * 1.3 + i) * r * .12, c[1] + r - h * .6, bx + Math.sin(t * 1.1 + i) * r * .16, c[1] + r - h); ctx.lineTo(bx + r * .08, c[1] + r); ctx.fill(); }
  for (let i = 0; i < 3; i++) { const fx = c[0] + ((((t * (10 + i * 5) + i * 40) * r / 50 % (2.8 * r)) + 2.8 * r) % (2.8 * r)) - 1.4 * r, fy = c[1] + (hsh(i, x) - .5) * r * 1.1 + Math.sin(t * 2 + i) * r * .05, fs = r * (.13 + .05 * i), col = night ? 'rgb(50,70,90)' : ['rgb(250,160,70)', 'rgb(220,226,226)', 'rgb(250,120,110)'][i];
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(fx, fy, fs, fs * .45, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx - fs * .8, fy); ctx.lineTo(fx - fs * 1.45, fy - fs * .5 + Math.sin(t * 8 + i) * fs * .15); ctx.lineTo(fx - fs * 1.45, fy + fs * .5 + Math.sin(t * 8 + i) * fs * .15); ctx.fill(); }
  ctx.strokeStyle = night ? 'rgba(150,190,230,.4)' : 'rgba(230,255,250,.6)'; ctx.lineWidth = Math.max(.5, r * .02); for (let i = 0; i < 7; i++) { const ph = (t * .35 + i / 7) % 1; ctx.beginPath(); ctx.arc(c[0] + (hsh(i, 7) - .5) * r * 1.3 + Math.sin(t * 3 + i) * r * .03, c[1] + r - ph * 2.1 * r, r * .035 * (1 + hsh(i, 8)), 0, TAU); ctx.stroke(); }
  /* el hueco del muro (sombra interior) y el vidrio */ const sh = ctx.createRadialGradient(c[0] - r * .15, c[1] - r * .2, r * .55, c[0], c[1], r); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,10,12,.55)'); ctx.fillStyle = sh; ctx.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r);
  ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.beginPath(); ctx.ellipse(c[0] - r * .32, c[1] - r * .36, r * .42, r * .16, -.7, 0, TAU); ctx.fill(); ctx.restore();
  /* el aro de latón: tres anillos con su luz y los pernos */ for (const [k, w, col] of [[1.12, .2, shc(CQ_LATON, -.45)], [1.08, .16, CQ_LATON], [1.02, .05, shc(CQ_LATON, .45)]]) { const gr = ctx.createLinearGradient(c[0] - r, c[1] - r, c[0] + r, c[1] + r); gr.addColorStop(0, cssc(shc(col, .35))); gr.addColorStop(.5, cssc(col)); gr.addColorStop(1, cssc(shc(col, -.45))); ctx.strokeStyle = gr; ctx.lineWidth = Math.max(1, r * w); ctx.beginPath(); ctx.arc(c[0], c[1], r * k, 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, bx = c[0] + Math.cos(a) * r * 1.14, by = c[1] + Math.sin(a) * r * 1.14; ctx.fillStyle = cssc(shc(CQ_LATON, -.5)); ctx.beginPath(); ctx.arc(bx + r * .01, by + r * .015, r * .045, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(CQ_LATON, .5)); ctx.beginPath(); ctx.arc(bx - r * .008, by - r * .01, r * .03, 0, TAU); ctx.fill(); }
  LGT(c[0], c[1], r * 2.4, night ? '90,140,220' : '110,230,215', night ? .16 : .32); }
/* el reloj de pared (la hora sigue a la historia: tarde de lluvia, las diez de la noche, las once y cuarto) */
function cqHora(t) { if (t < 300) return 16 + 20 / 60 + (t - 168) / 3600 * 20; if (t < 400) return 22 + 8 / 60 + (t - 336) / 3600 * 60; if (t < 700) return 22 + (t - 420) / 3600 * 60; return 23 + 15 / 60 + (t - 710) / 130 * 43 / 60; }
function cqReloj(t, x, y, z) { const c = PJ(x, y, z), s = PS(z), R = 17 * s, h = cqHora(t);
  ctx.fillStyle = 'rgba(0,10,10,.35)'; ctx.beginPath(); ctx.arc(c[0] + 2 * s, c[1] + 3 * s, R * 1.15, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(40,46,44)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.15, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(236,230,210)'; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(40,40,40)'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.lineWidth = Math.max(.5, (i % 3 ? .7 : 1.6) * s); ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(a) * R * .78, c[1] + Math.sin(a) * R * .78); ctx.lineTo(c[0] + Math.cos(a) * R * .92, c[1] + Math.sin(a) * R * .92); ctx.stroke(); }
  const ah = (h % 12) / 12 * TAU - PI / 2, am = (h % 1) * TAU - PI / 2; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(.8, 2 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(ah) * R * .5, c[1] + Math.sin(ah) * R * .5); ctx.stroke(); ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(am) * R * .78, c[1] + Math.sin(am) * R * .78); ctx.stroke();
  ctx.fillStyle = 'rgb(190,40,40)'; ctx.beginPath(); ctx.arc(c[0], c[1], 1.4 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.ellipse(c[0] - R * .3, c[1] - R * .4, R * .45, R * .18, -.5, 0, TAU); ctx.fill(); }
/* la pantalla de misión: el marco hondo con su bisel, los altavoces y la fila de pilotos; off = 0…1 apagada */
function cqPantalla(t, mode, off) { const S = CU.SCR, ZB = CU.ZB, zf = ZB - 26, zs = ZB - 16, e = 16, fc = [34, 44, 46];
  cuScreen(t, mode);
  box3({ x0: S.x0 - e, x1: S.x1 + e, y0: S.y0 - e, y1: S.y1 + e, z0: zf, z1: ZB }, { top: shc(fc, .15), bottom: shc(fc, -.3), left: shc(fc, -.1), right: shc(fc, -.1) });
  vplane(CUX.scr, [S.x0, zs], [S.x1, zs], S.y0, S.y1); if (off > 0) { const P = poly3([[S.x0, S.y0, zs - .2], [S.x1, S.y0, zs - .2], [S.x1, S.y1, zs - .2], [S.x0, S.y1, zs - .2]]); if (P) { ctx.fillStyle = `rgba(4,8,10,${off * .92})`; ctx.fill(P); } }
  /* el bisel: cuatro caras del hueco entre el vidrio y el frente del marco */ const q = (pts, col) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(col); ctx.fill(P); } };
  q([[S.x0, S.y0, zs], [S.x1, S.y0, zs], [S.x1, S.y0, zf], [S.x0, S.y0, zf]], shc(fc, -.45)); q([[S.x0, S.y1, zs], [S.x1, S.y1, zs], [S.x1, S.y1, zf], [S.x0, S.y1, zf]], shc(fc, .25));
  q([[S.x0, S.y0, zs], [S.x0, S.y1, zs], [S.x0, S.y1, zf], [S.x0, S.y0, zf]], shc(fc, -.2)); q([[S.x1, S.y0, zs], [S.x1, S.y1, zs], [S.x1, S.y1, zf], [S.x1, S.y0, zf]], shc(fc, -.25));
  { const P = new Path2D(), o = pj3([[S.x0 - e, S.y0 - e, zf], [S.x1 + e, S.y0 - e, zf], [S.x1 + e, S.y1 + e, zf], [S.x0 - e, S.y1 + e, zf]]), i = pj3([[S.x0, S.y0, zf], [S.x1, S.y0, zf], [S.x1, S.y1, zf], [S.x0, S.y1, zf]]);
    if (zf - CAM.z > 12) { P.moveTo(...o[0]); for (const p of o.slice(1)) P.lineTo(...p); P.closePath(); P.moveTo(...i[0]); for (const p of i.slice(1)) P.lineTo(...p); P.closePath(); const gr = ctx.createLinearGradient(o[0][0], o[0][1], o[2][0], o[2][1]); gr.addColorStop(0, cssc(shc(fc, .25))); gr.addColorStop(1, cssc(shc(fc, -.25))); ctx.fillStyle = gr; ctx.fill(P, 'evenodd');
      const s = PS(zf); ctx.fillStyle = 'rgba(200,230,220,.5)'; for (const [px, py] of [[S.x0 - 8, S.y0 - 8], [S.x1 + 8, S.y0 - 8], [S.x0 - 8, S.y1 + 8], [S.x1 + 8, S.y1 + 8]]) { const p = PJ(px, py, zf); ctx.beginPath(); ctx.arc(p[0], p[1], 1.6 * s, 0, TAU); ctx.fill(); } } }
  /* el reflejo en el vidrio */ { const P = poly3([[S.x0, S.y0, zs - .5], [S.x1, S.y0, zs - .5], [S.x1, S.y1, zs - .5], [S.x0, S.y1, zs - .5]]); if (P) { ctx.save(); ctx.clip(P); const a = PJ(S.x0, S.y0, zs), b = PJ(S.x1, S.y1, zs), gr = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgba(255,255,255,.09)'); gr.addColorStop(.35, 'rgba(255,255,255,0)'); gr.addColorStop(.6, 'rgba(255,255,255,.05)'); gr.addColorStop(.62, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fill(P); ctx.restore(); } }
  /* los altavoces a los lados y los pilotos debajo */ for (const xs of [S.x0 - e - 34, S.x1 + e + 6]) { box3({ x0: xs, x1: xs + 28, y0: -250, y1: -150, z0: ZB - 14, z1: ZB }, { front: [40, 48, 50], left: [30, 36, 38], right: [30, 36, 38], top: [56, 64, 66], bottom: [24, 30, 30] }); const s = PS(ZB - 14); ctx.fillStyle = 'rgba(10,14,14,.75)'; for (let k = 0; k < 9; k++) { const p = PJ(xs + 14, -238 + k * 10, ZB - 14.2); ctx.fillRect(p[0] - 10 * s, p[1], 20 * s, 2.6 * s); } }
  for (let i = 0; i < 9; i++) { const p = PJ(S.x0 + 40 + i * (S.x1 - S.x0 - 80) / 8, S.y1 + 8, zf - .3), s = PS(zf), on = off < 1 && hsh(Math.floor(t * 2 + i * .37), i) > .35, col = ['120,255,190', '255,200,90', '255,90,80'][i % 3]; ctx.fillStyle = on ? `rgb(${col})` : 'rgb(30,40,40)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2 * s, 0, TAU); ctx.fill(); if (on) LGT(p[0], p[1], 14 * s, col, .5); } }
/* el ascensor de burbuja: la mitad de atrás (front = false) o la de delante; con los aros de latón, las guías y las burbujas */
function cqTubo(t, front) { const T = CU.TUBE, ring = (y, R) => Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU; return [T.x + Math.cos(a) * R, y, T.z + Math.sin(a) * R]; }), hull = (a, b) => pPolys([hull2(pj3(a.concat(b)))]);
  const L = PJ(T.x - T.r, -150, T.z), Rr = PJ(T.x + T.r, -150, T.z);
  if (!front) {
    /* la peana: un disco de latón y chapa */ const top = poly3(ring(-8, T.r + 14)); if (top) { ctx.fillStyle = 'rgb(58,70,68)'; ctx.fill(top); } { const P = hull(ring(-8, T.r + 14).filter(p => p[2] <= T.z), ring(0, T.r + 14).filter(p => p[2] <= T.z)); ctx.fillStyle = 'rgb(40,50,48)'; ctx.fill(P); }
    cil3Ring(T.x, -8, T.z, T.r + 14, CQ_LATON, 2.2, 'front');
    /* el cuello del techo */ { const P = hull(ring(CU.Y0, T.r + 10), ring(CU.Y0 + 22, T.r + 10)); ctx.fillStyle = 'rgb(44,56,54)'; ctx.fill(P); cil3Ring(T.x, CU.Y0 + 22, T.z, T.r + 10, CQ_LATON, 2.4, 'front'); }
    /* el vidrio de atrás y las guías de atrás */ ctx.fillStyle = 'rgba(160,230,226,.1)'; ctx.fill(hull(ring(-8, T.r), ring(CU.Y0 + 22, T.r)));
    for (const a of [2.2, PI - 2.2]) cil3([T.x + Math.cos(a) * T.r, -8, T.z + Math.sin(a) * T.r], [T.x + Math.cos(a) * T.r, CU.Y0 + 22, T.z + Math.sin(a) * T.r], 1.6, [150, 150, 140]);
    for (const y of [-14, -110, -210, CU.Y0 + 28]) cil3Ring(T.x, y, T.z, T.r + 1.5, shc(CQ_LATON, -.3), 2.2, 'back');
    /* las burbujas de dentro */ for (let i = 0; i < 14; i++) { const ph = (t * (.15 + hsh(i, 1) * .1) + hsh(i, 2)) % 1, a = hsh(i, 3) * TAU, rr = hsh(i, 4) * T.r * .8, p = PJ(T.x + Math.cos(a) * rr + Math.sin(t * 2 + i) * 3, -10 - ph * 290, T.z + Math.sin(a) * rr), s = PS(T.z); ctx.strokeStyle = 'rgba(220,255,250,.45)'; ctx.lineWidth = Math.max(.5, .5 * s); ctx.beginPath(); ctx.arc(p[0], p[1], (1.2 + hsh(i, 5) * 2) * s, 0, TAU); ctx.stroke(); }
    return; }
  const P = hull(ring(-8, T.r), ring(CU.Y0 + 22, T.r)), gx = ctx.createLinearGradient(L[0], 0, Rr[0], 0);
  gx.addColorStop(0, 'rgba(200,255,250,.28)'); gx.addColorStop(.06, 'rgba(200,255,250,.08)'); gx.addColorStop(.2, 'rgba(255,255,255,.3)'); gx.addColorStop(.26, 'rgba(255,255,255,.02)'); gx.addColorStop(.8, 'rgba(255,255,255,.02)'); gx.addColorStop(.86, 'rgba(255,255,255,.14)'); gx.addColorStop(.94, 'rgba(200,255,250,.1)'); gx.addColorStop(1, 'rgba(200,255,250,.3)'); ctx.fillStyle = gx; ctx.fill(P);
  for (const a of [-2.2, -PI + 2.2]) cil3([T.x + Math.cos(a) * T.r, -8, T.z + Math.sin(a) * T.r], [T.x + Math.cos(a) * T.r, CU.Y0 + 22, T.z + Math.sin(a) * T.r], 1.6, [170, 170, 160]);
  for (const y of [-14, -110, -210, CU.Y0 + 28]) cil3Ring(T.x, y, T.z, T.r + 1.5, CQ_LATON, 2.2, 'front'); }
/* el mando del ascensor: una columna con la palanca y el piloto (verde: arriba; ámbar: bajando) */
function cqMando(t, x, z, bajando) { box3({ x0: x - 7, x1: x + 7, y0: -46, y1: 0, z0: z - 6, z1: z + 6 }, { front: [56, 70, 68], left: [40, 50, 48], right: [44, 56, 54], top: [80, 96, 92] });
  box3({ x0: x - 9, x1: x + 9, y0: -54, y1: -46, z0: z - 8, z1: z + 6 }, { front: [70, 84, 80], top: [96, 110, 106], left: [50, 60, 58], right: [50, 60, 58] });
  const a = bajando ? .5 : -.5; cil3([x, -54, z - 1], [x + Math.sin(a) * 14, -54 - Math.cos(a) * 14, z - 1], 1.1, [170, 170, 170]); const k = PJ(x + Math.sin(a) * 14, -54 - Math.cos(a) * 14, z - 1), s = PS(z); ctx.fillStyle = 'rgb(200,40,40)'; ctx.beginPath(); ctx.arc(k[0], k[1], 2.4 * s, 0, TAU); ctx.fill();
  const p = PJ(x, -36, z - 6.3), on = bajando ? (Math.floor(t * 4) % 2 ? '255,190,80' : '90,60,30') : '120,255,170'; ctx.fillStyle = `rgb(${on})`; ctx.beginPath(); ctx.arc(p[0], p[1], 2.2 * s, 0, TAU); ctx.fill(); LGT(p[0], p[1], 16 * s, on, .5); }
/* una silla de oficina giratoria a la escala de los agentes (asiento a 26 cm); M = {x, y, z, yaw, roll, pitch} (flota si se le pasa) */
function cqSilla(M, col = [70, 92, 84]) { const f = cqXf(M), parts = [];
  parts.push([0, () => { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .3, A = f(0, -4, 0), B = f(Math.cos(a) * 17, -2, Math.sin(a) * 17); cil3(A, B, 1.6, [50, 54, 56]); const w = f(Math.cos(a) * 17, -1, Math.sin(a) * 17), p = PJ(...w), s = PS(w[2]); ctx.fillStyle = 'rgb(24,26,28)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2 * s, 0, TAU); ctx.fill(); } cil3(f(0, -4, 0), f(0, -22, 0), 2.2, [160, 166, 170]); }]);
  parts.push([f(0, -24, 0)[2], () => cqOBox(f, { x0: -14, x1: 14, y0: -28, y1: -23, z0: -13, z1: 13 }, col)]);
  parts.push([f(0, -40, 13)[2], () => { cil3(f(-8, -25, 12), f(-8, -33, 13), 1.3, [140, 146, 150]); cil3(f(8, -25, 12), f(8, -33, 13), 1.3, [140, 146, 150]); cqOBox(f, { x0: -13, x1: 13, y0: -52, y1: -32, z0: 12, z1: 16 }, col); }]);
  parts.sort((a, b) => b[0] - a[0]); for (const [, d] of parts) d(); }
/* ---------- los muebles ---------- */
/* una carta (sobre con el sello rojo) tumbada a la altura y; ang = giro en el plano */
function cqCarta(x, y, z, ang, o = {}) { const f = cqXf({ x, y, z, yaw: ang }), w = o.w ?? 12, d = o.d ?? 8, P = poly3([f(-w, 0, -d), f(w, 0, -d), f(w, 0, d), f(-w, 0, d)]); if (!P) return;
  ctx.fillStyle = o.col || 'rgb(236,230,212)'; ctx.fill(P); ctx.strokeStyle = 'rgba(120,100,80,.5)'; ctx.lineWidth = Math.max(.4, .4 * PS(z)); ctx.stroke(P); const a = PJ(...f(-w, 0, -d)), b = PJ(...f(0, 0, 0)), c = PJ(...f(w, 0, -d)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
  if (o.stamp !== false) { const S = poly3([f(w * .45, 0, d * .2), f(w * .85, 0, d * .2), f(w * .85, 0, d * .8), f(w * .45, 0, d * .8)]); if (S) { ctx.fillStyle = 'rgb(190,40,46)'; ctx.fill(S); } } }
/* la mesa de Rosa: sobre de madera, cajonera a la izquierda, panel a la derecha, el cajón central que se abre (op) con las cartas
   de presupuesto dentro, la lámpara de banquero con su cono, el teléfono, los expedientes y la placa con su nombre */
function cqMesa(t, op = 0, carta = 0, o = {}) { const M = CQA.MESA, y = M.top, s = PS(M.z0), wd = [96, 66, 44], dz = clamp(op) * 46, lit = o.lamp ?? 1;
  /* patas y paneles */ box3({ x0: M.x0 + 2, x1: M.x0 + 70, y0: y + 4, y1: 0, z0: M.z0 + 3, z1: M.z1 - 4 }, { front: shc(wd, -.08), left: shc(wd, -.35), right: shc(wd, -.3) });
  box3({ x0: M.x1 - 8, x1: M.x1 - 2, y0: y + 4, y1: 0, z0: M.z0 + 3, z1: M.z1 - 4 }, { front: shc(wd, -.1), left: shc(wd, -.4), right: shc(wd, -.35) }); box3({ x0: M.x0 + 70, x1: M.x1 - 8, y0: y + 4, y1: -14, z0: M.z1 - 10, z1: M.z1 - 6 }, { front: shc(wd, -.4) });
  for (let k = 0; k < 3; k++) { const ya = y + 7 + k * 13, a = PJ(M.x0 + 6, ya, M.z0 + 2.8), b = PJ(M.x0 + 66, ya + 11, M.z0 + 2.8); ctx.strokeStyle = 'rgba(30,20,12,.7)'; ctx.lineWidth = Math.max(.5, .7 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,230,190,.12)'; ctx.fillRect(a[0], a[1], b[0] - a[0], Math.max(.5, .6 * s));
    const hd = PJ(M.x0 + 36, ya + 5, M.z0 + 2.5); ctx.fillStyle = cssc(CQ_LATON); ctx.fillRect(hd[0] - 6 * s, hd[1] - 1 * s, 12 * s, 2.2 * s); }
  /* el hueco del cajón central (oscuro) y el sobre */ const D = { x0: -198, x1: -104, y0: y + 4.5, y1: y + 17 };
  if (dz > .5) { const P = poly3([[D.x0 - 1, D.y0, M.z0 + 1], [D.x1 + 1, D.y0, M.z0 + 1], [D.x1 + 1, D.y1 + 1, M.z0 + 1], [D.x0 - 1, D.y1 + 1, M.z0 + 1]]); if (P) { ctx.fillStyle = 'rgb(18,12,8)'; ctx.fill(P); } }
  else { box3({ x0: D.x0 - 1, x1: D.x1 + 1, y0: D.y0, y1: D.y1 + 1, z0: M.z0 + .6, z1: M.z0 + 2 }, { front: shc(wd, .05) }); }
  box3({ x0: M.x0 - 3, x1: M.x1 + 3, y0: y, y1: y + 4.5, z0: M.z0, z1: M.z1 + 2 }, { top: CQX.wood, front: shc(wd, .1), left: shc(wd, -.2), right: shc(wd, -.25), bottom: shc(wd, -.5) });
  if (dz > .5) { const z0 = M.z0 - dz, z1 = M.z0 + 50 - dz, yb = D.y1 - 1.6, q = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
    /* el cajón abierto: fondo, cartas, laterales por dentro y el frente con su tirador */ q([[D.x0, yb, z1], [D.x1, yb, z1], [D.x1, yb, z0], [D.x0, yb, z0]], [150, 116, 82]);
    for (let i = 0; i < 6; i++) cqCarta(lerp(D.x0 + 18, D.x1 - 18, hsh(i, 41)), yb - .4 - i * .3, lerp(z0 + 12, Math.min(z1, M.z0) - 6, hsh(i, 42)), (hsh(i, 43) - .5) * .8, { w: 11, d: 7 });
    q([[D.x0, D.y0 + 2, z0], [D.x0, D.y0 + 2, z1], [D.x0, yb, z1], [D.x0, yb, z0]], [110, 80, 54]); q([[D.x1, D.y0 + 2, z0], [D.x1, D.y0 + 2, z1], [D.x1, yb, z1], [D.x1, yb, z0]], [100, 72, 48]);
    box3({ x0: D.x0 - 1, x1: D.x1 + 1, y0: D.y0, y1: D.y1 + 1, z0: z0 - 2, z1: z0 }, { front: shc(wd, .05), top: shc(wd, .25), left: shc(wd, -.2), right: shc(wd, -.25) });
    cil3([-162, D.y0 + 6, z0 - 3.5], [-140, D.y0 + 6, z0 - 3.5], 1.2, CQ_LATON, { caps: true }); }
  else cil3([-162, D.y0 + 6, M.z0 - 1.5], [-140, D.y0 + 6, M.z0 - 1.5], 1.2, CQ_LATON, { caps: true });
  solOn({ id: 'mesa', t: 'h', y, x0: M.x0 - 3, x1: M.x1 + 3, z0: M.z0, z1: M.z1 + 2, occ: [] });
  /* lo de encima: expedientes, el teléfono negro, la placa con el nombre, la taza y la carta */
  for (let i = 0; i < 4; i++) box3({ x0: -128, x1: -96, y0: y - 1.2 - i * 1.4, y1: y - i * 1.4, z0: 640 + i * .6, z1: 662 + i * .6 }, { top: [[200, 170, 110], [150, 60, 50], [70, 110, 150], [200, 180, 120]][i], front: shc([[200, 170, 110], [150, 60, 50], [70, 110, 150], [200, 180, 120]][i], -.3) });
  box3({ x0: -298, x1: -268, y0: y - 5, y1: y, z0: 612, z1: 634 }, { top: [36, 36, 40], front: [24, 24, 28], right: [20, 20, 24] }); cil3([-292, y - 7, 616], [-274, y - 7, 616], 2.6, [30, 30, 34], { caps: true }); { const p = PJ(-283, y - 5.2, 628), sp = PS(628); ctx.fillStyle = 'rgb(230,226,214)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 4 * sp, 1.6 * sp, 0, 0, TAU); ctx.fill(); }
  box3({ x0: -150, x1: -112, y0: y - 7, y1: y, z0: 606, z1: 610 }, { front: [60, 44, 30], top: [80, 60, 40] }); { const p = PJ(-131, y - 3.5, 605.6), sp = PS(606); ctx.fillStyle = cssc(CQ_LATON); ctx.fillRect(p[0] - 17 * sp, p[1] - 2.6 * sp, 34 * sp, 5.2 * sp); ctx.fillStyle = 'rgb(40,30,16)'; ctx.font = `700 ${Math.max(2, 3.6 * sp)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ROSA', p[0], p[1] + .3 * sp); }
  cil3([-108, y, 628], [-108, y - 8, 628], 3.2, [220, 216, 204], { caps: true });
  if (carta) cqCarta(-190, y - .5, 640, .25, { w: 12, d: 8 });
  /* la lámpara de banquero: pie, vástago de latón, pantalla de vidrio verde y su luz en el sobre */ const lx = -252, lz = 650;
  cil3([lx, y, lz], [lx, y - 2, lz], 6, CQ_LATON, { caps: true }); cil3([lx, y - 2, lz], [lx, y - 20, lz + 1], 1, CQ_LATON); cil3([lx - 9, y - 20, lz + 1], [lx + 9, y - 20, lz + 1], .8, CQ_LATON);
  { const a = PJ(lx - 13, y - 23, lz - 2), b = PJ(lx + 13, y - 23, lz - 2), c2 = PJ(lx + 11, y - 17, lz - 4), d = PJ(lx - 11, y - 17, lz - 4), sp = PS(lz); const gr = ctx.createLinearGradient(0, a[1] - 4 * sp, 0, c2[1]); gr.addColorStop(0, 'rgb(40,110,70)'); gr.addColorStop(.5, 'rgb(70,160,100)'); gr.addColorStop(1, 'rgb(24,70,44)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.quadraticCurveTo((a[0] + d[0]) / 2 - 2 * sp, a[1] - 6 * sp, (a[0] + b[0]) / 2, a[1] - 7 * sp); ctx.quadraticCurveTo((b[0] + c2[0]) / 2 + 2 * sp, b[1] - 6 * sp, c2[0], c2[1]); ctx.closePath(); ctx.fill();
    ctx.fillStyle = lit > .05 ? `rgba(255,240,190,${.5 + .5 * lit})` : 'rgb(60,70,60)'; ctx.beginPath(); ctx.ellipse((c2[0] + d[0]) / 2, c2[1], Math.abs(c2[0] - d[0]) / 2, 1.6 * sp, 0, 0, TAU); ctx.fill(); }
  if (lit > .02) conoLuz(cqLampMesa(lit)); }
const cqLampMesa = k => ({ x: -252, y: CQA.MESA.top - 17, z: 646, r0: 10, rf: 46, yf: CQA.MESA.top, col: [255, 226, 160], k: .8 * k, vol: .32, glow: 40 });
/* la mesa de Ramiro: máquina de escribir, bandeja con expedientes, el monitor verde (off: apagado) y una taza */
function cqMesa2(t, off) { const M = CQA.MESA2, y = M.top, wd = [86, 70, 56];
  box3({ x0: M.x0, x1: M.x0 + 8, y0: y + 4, y1: 0, z0: M.z0 + 3, z1: M.z1 - 3 }, { front: shc(wd, -.1), right: shc(wd, -.3), left: shc(wd, -.35) }); box3({ x0: M.x1 - 60, x1: M.x1, y0: y + 4, y1: 0, z0: M.z0 + 3, z1: M.z1 - 3 }, { front: shc(wd, -.05), left: shc(wd, -.35), right: shc(wd, -.3) });
  for (let k = 0; k < 3; k++) { const s = PS(M.z0), ya = y + 7 + k * 12.5, a = PJ(M.x1 - 56, ya, M.z0 + 2.8), b = PJ(M.x1 - 4, ya + 10.5, M.z0 + 2.8); ctx.strokeStyle = 'rgba(30,20,12,.7)'; ctx.lineWidth = Math.max(.5, .7 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const hd = PJ(M.x1 - 30, ya + 5, M.z0 + 2.5); ctx.fillStyle = cssc(CQ_LATON); ctx.fillRect(hd[0] - 5 * s, hd[1] - s, 10 * s, 2 * s); }
  box3({ x0: M.x0 - 3, x1: M.x1 + 3, y0: y, y1: y + 4, z0: M.z0, z1: M.z1 + 2 }, { top: CQX.wood2, front: shc(wd, .1), left: shc(wd, -.2), right: shc(wd, -.25), bottom: shc(wd, -.5) });
  solOn({ id: 'mesa2', t: 'h', y, x0: M.x0 - 3, x1: M.x1 + 3, z0: M.z0, z1: M.z1 + 2, occ: [] });
  /* la máquina de escribir */ box3({ x0: 46, x1: 86, y0: y - 9, y1: y, z0: 712, z1: 736 }, { top: [40, 44, 46], front: [30, 32, 34], left: [26, 28, 30], right: [26, 28, 30] }); cil3([44, y - 12, 736], [88, y - 12, 736], 2.4, [30, 30, 32], { caps: true });
  { const P = poly3([[52, y - 13, 738], [80, y - 13, 738], [80, y - 30, 744], [52, y - 30, 744]]); if (P) { ctx.fillStyle = 'rgb(240,236,222)'; ctx.fill(P); } } for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const p = PJ(50 + k * 4.6, y - 9.2, 716 + r * 5), s = PS(716); ctx.fillStyle = 'rgb(220,214,196)'; ctx.beginPath(); ctx.arc(p[0], p[1], 1.2 * s, 0, TAU); ctx.fill(); }
  /* la bandeja con expedientes */ box3({ x0: 150, x1: 186, y0: y - 6, y1: y, z0: 708, z1: 734 }, { front: [60, 50, 40], top: [80, 70, 56], left: [50, 40, 32], right: [50, 40, 32] }); for (let i = 0; i < 3; i++) box3({ x0: 153, x1: 183, y0: y - 6.5 - i, y1: y - 5.5 - i, z0: 710, z1: 732 }, { top: [[200, 180, 120], [180, 70, 60], [200, 190, 150]][i] });
  /* el monitor de fósforo verde */ const mx = 120, mz = 742; box3({ x0: mx - 16, x1: mx + 16, y0: y - 27, y1: y, z0: mz - 14, z1: mz + 12 }, { front: [178, 170, 150], top: [196, 190, 172], left: [140, 134, 118], right: [150, 144, 126] });
  { const P = poly3([[mx - 12, y - 24, mz - 14.3], [mx + 12, y - 24, mz - 14.3], [mx + 12, y - 6, mz - 14.3], [mx - 12, y - 6, mz - 14.3]]); if (P) { ctx.fillStyle = off >= 1 ? 'rgb(16,22,20)' : 'rgb(12,40,26)'; ctx.fill(P); if (off < 1) { const s = PS(mz), a = PJ(mx - 10, y - 22, mz - 14.4); ctx.fillStyle = `rgba(120,255,160,${.8 * (1 - off)})`; for (let k = 0; k < 6; k++) if (hsh(k, Math.floor(t * 1.5)) > .2 || k < 2) ctx.fillRect(a[0], a[1] + k * 2.6 * s, (6 + hsh(k, 3) * 12) * s, 1.1 * s); if (Math.floor(t * 2) % 2) ctx.fillRect(a[0], a[1] + 6 * 2.6 * s, 2 * s, 1.4 * s); const c = PJ(mx, y - 15, mz - 15); LGT(c[0], c[1], 70 * s, '110,255,160', .32 * (1 - off)); } } }
  cil3([180, y, 746], [180, y - 9, 746], 3.4, [190, 60, 50], { caps: true }); }
/* la consola de misión bajo la pantalla: frente inclinado con botones, interruptores, pilotos, el micrófono y el teléfono rojo */
function cqConsola(t, off) { const C = CQA.CONS, fc = [52, 66, 66], yF = -36, yB = -54;
  box3({ x0: C.x0, x1: C.x1, y0: yF, y1: 0, z0: C.z0, z1: C.z1 }, { front: fc, left: shc(fc, -.3), right: shc(fc, -.25) }); box3({ x0: C.x0, x1: C.x1, y0: yB, y1: yF, z0: C.z1 - 12, z1: C.z1 }, { top: shc(fc, .15), left: shc(fc, -.3), right: shc(fc, -.25) });
  const P = poly3([[C.x0, yF, C.z0], [C.x1, yF, C.z0], [C.x1, yB, C.z1 - 12], [C.x0, yB, C.z1 - 12]]); if (P) { ctx.fillStyle = cssc(shc(fc, .08)); ctx.fill(P); }
  for (const z of [C.z0]) cil3([C.x0, yF, z], [C.x1, yF, z], 1.4, [150, 160, 156]);
  const at = (u, v) => [lerp(C.x0 + 14, C.x1 - 14, u), lerp(yF, yB, v), lerp(C.z0, C.z1 - 12, v)];
  for (let r = 0; r < 4; r++) for (let k = 0; k < 22; k++) { const q = at(k / 21, .18 + r * .2), p = PJ(...q), s = PS(q[2]), ty = (k * 7 + r * 3) % 5, on = off < 1 && hsh(k + r * 31, Math.floor(t * (1 + (k % 3)))) > .4;
    if (ty === 0) { ctx.fillStyle = on ? ['rgb(255,90,80)', 'rgb(120,255,170)', 'rgb(255,210,90)'][k % 3] : 'rgb(40,46,44)'; ctx.beginPath(); ctx.arc(p[0], p[1], 1.6 * s, 0, TAU); ctx.fill(); if (on) LGT(p[0], p[1], 9 * s, ['255,90,80', '120,255,170', '255,210,90'][k % 3], .45); }
    else if (ty === 1) { ctx.fillStyle = 'rgb(200,200,196)'; ctx.fillRect(p[0] - .8 * s, p[1] - 3 * s, 1.6 * s, 3 * s); ctx.fillStyle = 'rgb(30,30,30)'; ctx.fillRect(p[0] - 2 * s, p[1] - .4 * s, 4 * s, 1.6 * s); }
    else if (ty === 2) { ctx.fillStyle = 'rgb(24,28,28)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2.4 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(220,220,210)'; ctx.lineWidth = Math.max(.4, .5 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.cos(k + r) * 2.2 * s, p[1] + Math.sin(k + r) * 2.2 * s); ctx.stroke(); }
    else { ctx.fillStyle = ['rgb(200,60,50)', 'rgb(220,200,80)', 'rgb(90,140,200)'][(k + r) % 3]; ctx.fillRect(p[0] - 2 * s, p[1] - 1.2 * s, 4 * s, 2.4 * s); } }
  /* el micrófono de cuello de cisne y el teléfono rojo */ const m0 = [-150, yB + 2, C.z1 - 8], m1 = [-152, yB - 20, C.z1 - 16], m2 = [-140, yB - 28, C.z1 - 24]; cil3(m0, m1, .9, [60, 60, 62]); cil3(m1, m2, .9, [60, 60, 62]); cil3(m2, [-136, yB - 30, C.z1 - 28], 2.4, [30, 30, 32], { caps: true });
  box3({ x0: 120, x1: 150, y0: yB - 7, y1: yB, z0: C.z1 - 26, z1: C.z1 - 6 }, { top: [190, 40, 40], front: [150, 30, 30], left: [120, 24, 24], right: [130, 26, 26] }); cil3([118, yB - 10, C.z1 - 22], [152, yB - 10, C.z1 - 22], 2.8, [200, 44, 44], { caps: true }); }
/* el laboratorio de la Tetera: banco de madera con estante, el bote de migas (o.noJar), el paraguas rojo (o.noUmb), matraces que
   brillan, el mechero con su llama, el tornillo de banco, la fedora de repuesto y la lupa articulada con su luz */
function cqLab(t, o = {}) { const L = CU.LAB, y = L.top, st = [70, 80, 84];
  for (const [x, z] of [[L.x0 + 6, L.z0 + 5], [L.x1 - 10, L.z0 + 5], [L.x0 + 6, L.z1 - 9], [L.x1 - 10, L.z1 - 9]]) box3({ x0: x, x1: x + 4, y0: y + 6, y1: 0, z0: z, z1: z + 4 }, { front: st, left: shc(st, -.3), right: shc(st, -.25) });
  box3({ x0: L.x0 + 6, x1: L.x1 - 6, y0: -14, y1: -11, z0: L.z0 + 5, z1: L.z1 - 5 }, { top: [60, 70, 72], front: [50, 58, 60] });
  for (let i = 0; i < 4; i++) { const x = L.x0 + 20 + i * 70; box3({ x0: x, x1: x + 44, y0: -30 + (i % 2) * 4, y1: -14, z0: L.z0 + 14, z1: L.z1 - 14 }, { front: [[150, 120, 80], [120, 100, 70], [80, 90, 110], [150, 130, 90]][i], top: shc([[150, 120, 80], [120, 100, 70], [80, 90, 110], [150, 130, 90]][i], .15), left: [90, 74, 50], right: [90, 74, 50] }); const p = PJ(x + 22, -22 + (i % 2) * 2, L.z0 + 13.8), s = PS(L.z0 + 14); ctx.fillStyle = 'rgba(240,234,214,.85)'; ctx.fillRect(p[0] - 7 * s, p[1] - 3.5 * s, 14 * s, 7 * s); ctx.fillStyle = 'rgba(60,60,70,.7)'; ctx.fillRect(p[0] - 5 * s, p[1] - 1.5 * s, 10 * s, .9 * s); ctx.fillRect(p[0] - 5 * s, p[1] + .6 * s, 7 * s, .9 * s); }
  box3({ x0: L.x0, x1: L.x1, y0: y, y1: y + 6, z0: L.z0, z1: L.z1 }, { top: CQX.wood2, front: [96, 72, 50], left: [70, 52, 36], right: [70, 52, 36], bottom: [50, 40, 30] });
  solOn({ id: 'lab', t: 'h', y, x0: L.x0, x1: L.x1, z0: L.z0, z1: L.z1, occ: [] });
  /* el tornillo de banco */ box3({ x0: L.x0 + 6, x1: L.x0 + 22, y0: y - 9, y1: y, z0: L.z0 + 2, z1: L.z0 + 14 }, { front: [60, 90, 120], top: [80, 110, 140], right: [50, 76, 100], left: [50, 76, 100] }); cil3([L.x0 + 14, y - 5, L.z0 - 2], [L.x0 + 14, y - 5, L.z0 + 4], 1, [200, 200, 200]);
  /* matraces de colores (uno burbujea y brilla) y el mechero */ [[250, 690, [120, 255, 170]], [266, 702, [255, 110, 200]], [284, 688, [255, 200, 80]]].forEach(([x, z, c], i) => { const s = PS(z), b = PJ(x, y, z), h = 15 + i * 2; ctx.fillStyle = 'rgba(220,250,250,.35)'; ctx.beginPath(); ctx.moveTo(b[0] - 6 * s, b[1]); ctx.lineTo(b[0] + 6 * s, b[1]); ctx.lineTo(b[0] + 1.6 * s, b[1] - h * .6 * s); ctx.lineTo(b[0] + 1.6 * s, b[1] - h * s); ctx.lineTo(b[0] - 1.6 * s, b[1] - h * s); ctx.lineTo(b[0] - 1.6 * s, b[1] - h * .6 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = cssc(c, .85); ctx.beginPath(); ctx.moveTo(b[0] - 5.4 * s, b[1] - .5 * s); ctx.lineTo(b[0] + 5.4 * s, b[1] - .5 * s); ctx.lineTo(b[0] + 3 * s, b[1] - h * .35 * s); ctx.lineTo(b[0] - 3 * s, b[1] - h * .35 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(b[0] - 4 * s, b[1] - h * .3 * s, 1 * s, h * .25 * s);
    LGT(b[0], b[1] - 4 * s, 26 * s, c.join(','), .35); if (i === 0) for (let k = 0; k < 4; k++) { const ph = (t * .9 + k / 4) % 1; ctx.fillStyle = 'rgba(200,255,220,.7)'; ctx.beginPath(); ctx.arc(b[0] + Math.sin(k * 2 + t * 3) * 1.5 * s, b[1] - (2 + ph * h * .3) * s, .7 * s, 0, TAU); ctx.fill(); } });
  { const x = 312, z = 694, s = PS(z), b = PJ(x, y, z); cil3([x, y, z], [x, y - 2, z], 3.5, [60, 60, 64], { caps: true }); cil3([x, y - 2, z], [x, y - 10, z], 1, [150, 150, 150]); const f = PJ(x, y - 10, z), fl = 1 + .2 * Math.sin(t * 23) + .1 * Math.sin(t * 37); ctx.fillStyle = 'rgba(120,170,255,.85)'; ctx.beginPath(); ctx.moveTo(f[0] - 1.6 * s, f[1]); ctx.quadraticCurveTo(f[0], f[1] - 8 * s * fl, f[0] + 1.6 * s, f[1]); ctx.fill(); ctx.fillStyle = 'rgba(255,240,200,.9)'; ctx.beginPath(); ctx.ellipse(f[0], f[1] - 1.6 * s, .7 * s, 2 * s * fl, 0, 0, TAU); ctx.fill(); LGT(f[0], f[1] - 3 * s, 24 * s, '140,180,255', .4); steamCols(t, { x, y: y - 20, z }, { n: 2, h: 40, w: 1.2, col: [230, 240, 250], a: .18, sway: 6 }); }
  /* el bote de migas («¡NO COMER!») */ if (!o.noJar) { const x = 238, z = 668, s = PS(z), p = PJ(x, y, z); ctx.fillStyle = 'rgba(210,240,240,.32)'; ctx.fillRect(p[0] - 9 * s, p[1] - 20 * s, 18 * s, 20 * s); ctx.fillStyle = 'rgb(220,170,90)'; for (let i = 0; i < 14; i++) ctx.fillRect(p[0] - 8 * s + hsh(i, 1) * 14 * s, p[1] - (2 + hsh(i, 2) * 10) * s, 2.4 * s, 1.8 * s);
    ctx.fillStyle = 'rgb(120,60,50)'; ctx.fillRect(p[0] - 10 * s, p[1] - 23 * s, 20 * s, 4 * s); ctx.fillStyle = 'rgb(250,244,220)'; ctx.fillRect(p[0] - 8 * s, p[1] - 14 * s, 16 * s, 6 * s); ctx.fillStyle = 'rgb(200,40,40)'; ctx.font = `700 ${Math.max(2, 3.4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NO COMER', p[0], p[1] - 11 * s); }
  /* la fedora de repuesto en su soporte */ { const x = 512, z = 676, s = PS(z), p = PJ(x, y, z); cil3([x, y, z], [x, y - 26, z], 1, [60, 60, 66]); ctx.fillStyle = 'rgb(74,64,60)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 27 * s, 13 * s, 3 * s, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] - 28 * s); ctx.lineTo(p[0] - 7 * s, p[1] - 37 * s); ctx.quadraticCurveTo(p[0], p[1] - 40 * s, p[0] + 7 * s, p[1] - 37 * s); ctx.lineTo(p[0] + 8 * s, p[1] - 28 * s); ctx.fill(); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(p[0] - 8 * s, p[1] - 31 * s, 16 * s, 3 * s); }
  /* la lupa articulada: pinza en el canto, dos brazos y la cabeza con el aro de luz */ const b0 = [532, y, 706], b1 = [520, y - 34, 712], b2 = [478, y - 44, 700]; cil3(b0, b1, 1.2, [200, 200, 196]); cil3(b1, b2, 1.2, [200, 200, 196]);
  { const c = PJ(b2[0], b2[1] + 3, b2[2]), s = PS(b2[2]); ctx.fillStyle = 'rgb(220,220,214)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 9 * s, 3 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,248,220,.95)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + .6 * s, 7 * s, 2.2 * s, 0, 0, TAU); ctx.fill(); conoLuz(CQ_LUPA); }
  /* el paraguas rojo, cerrado, apoyado en el canto */ if (!o.noUmb) { const a = PJ(552, 0, 690), b = PJ(546, -60, 692), s = PS(690); ctx.strokeStyle = 'rgb(60,40,30)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(200,50,50)'; ctx.beginPath(); ctx.moveTo(b[0], b[1] - 4 * s); ctx.lineTo(b[0] - 6 * s, b[1] + 40 * s); ctx.lineTo(b[0] + 7 * s, b[1] + 40 * s); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(b[0] + 3 * s, b[1] - 4 * s, 3.5 * s, PI, 0); ctx.stroke(); } }
const CQ_LUPA = { x: 478, y: -84, z: 700, r0: 7, rf: 30, yf: -42, col: [255, 244, 210], k: .75, vol: .3, glow: 40 };
/* la estantería del buzo en la pared derecha: casco de latón con sus ojos de buey, aletas, cajas de expedientes, un farol, el
   patito de goma; encima, el salvavidas colgado */
function cqEstante(t) { const S = CQA.SHELF, x0 = S.x0, x1 = CU.X1 - 2, st = [70, 82, 84];
  for (const z of [S.z0, S.z1]) box3({ x0, x1: x0 + 4, y0: -S.h, y1: 0, z0: z - 2, z1: z + 2 }, { front: st, left: shc(st, -.3) });
  for (const yy of [-6, -50, -96, -S.h + 4]) box3({ x0, x1, y0: yy - 3, y1: yy, z0: S.z0, z1: S.z1 }, { top: [96, 108, 110], left: [56, 66, 68], front: [60, 70, 72], bottom: [40, 48, 50] });
  /* casco de buzo */ { const x = 598, y = -S.h + 1, z = 790, s = PS(z), c = PJ(x, y - 20, z), r = 20 * s, g = ctx.createRadialGradient(c[0] - r * .4, c[1] - r * .4, r * .1, c[0], c[1], r); g.addColorStop(0, 'rgb(250,220,140)'); g.addColorStop(.6, 'rgb(190,140,60)'); g.addColorStop(1, 'rgb(90,60,24)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill();
    for (const [dx, dy, rr] of [[-.35, .1, .42], [.45, .15, .22]]) { ctx.fillStyle = 'rgb(120,90,40)'; ctx.beginPath(); ctx.arc(c[0] + dx * r, c[1] + dy * r, rr * r * 1.25, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(40,70,74)'; ctx.beginPath(); ctx.arc(c[0] + dx * r, c[1] + dy * r, rr * r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(c[0] + (dx - .1) * r, c[1] + (dy - .1) * r, rr * r * .3, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgb(150,110,50)'; ctx.fillRect(c[0] - r * .9, c[1] + r * .8, r * 1.8, r * .35); }
  /* cajas de expedientes, aletas, farol y el patito */ for (let i = 0; i < 3; i++) { const z = 770 + i * 36; box3({ x0: x0 + 6, x1: x1 - 4, y0: -88, y1: -53, z0: z, z1: z + 30 }, { left: [[170, 140, 96], [150, 124, 86], [176, 150, 106]][i], top: [190, 160, 116], front: [150, 124, 84] }); const p = PJ(x0 + 5.8, -72, z + 15), s = PS(z); ctx.fillStyle = 'rgb(240,236,220)'; ctx.fillRect(p[0] - 3 * s, p[1] - 4 * s, 6 * s, 8 * s); }
  box3({ x0: x0 + 10, x1: x1 - 6, y0: -12, y1: -9, z0: 760, z1: 800 }, { top: [60, 160, 110], left: [40, 120, 80], front: [40, 120, 80] }); box3({ x0: x0 + 10, x1: x1 - 6, y0: -15, y1: -12, z0: 805, z1: 845 }, { top: [60, 160, 110], left: [40, 120, 80], front: [40, 120, 80] });
  { const x = 596, z = 860, y = -99, s = PS(z), p = PJ(x, y, z); ctx.fillStyle = 'rgb(50,50,54)'; ctx.fillRect(p[0] - 6 * s, p[1] - 18 * s, 12 * s, 18 * s); ctx.fillStyle = 'rgba(255,220,150,.75)'; ctx.fillRect(p[0] - 4 * s, p[1] - 15 * s, 8 * s, 11 * s); LGT(p[0], p[1] - 10 * s, 40 * s, '255,210,140', .3); }
  { const x = 590, z = 870, y = -9, s = PS(z), p = PJ(x, y, z); ctx.fillStyle = 'rgb(250,210,40)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 7 * s, 4.5 * s, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(p[0] - 4 * s, p[1] - 10 * s, 3.6 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(240,120,30)'; ctx.fillRect(p[0] - 10 * s, p[1] - 10 * s, 3 * s, 1.6 * s); ctx.fillStyle = 'rgb(20,20,20)'; ctx.fillRect(p[0] - 5 * s, p[1] - 11.5 * s, 1.2 * s, 1.2 * s); }
  /* el salvavidas en la pared (en el plano x = X1) */ { const x = CU.X1 - 1.5, yc = -226, zc = 820, R = 26, r = 9, seg = 16; for (let i = 0; i < seg; i++) { const a0 = i / seg * TAU, a1 = (i + 1) / seg * TAU, P = poly3([[x, yc + Math.sin(a0) * R, zc + Math.cos(a0) * R], [x, yc + Math.sin(a1) * R, zc + Math.cos(a1) * R], [x, yc + Math.sin(a1) * (R - r * 2), zc + Math.cos(a1) * (R - r * 2)], [x, yc + Math.sin(a0) * (R - r * 2), zc + Math.cos(a0) * (R - r * 2)]]); if (P) { ctx.fillStyle = (i >> 2) % 2 ? 'rgb(236,232,222)' : 'rgb(210,50,46)'; ctx.fill(P); } } } }
/* la fuente de agua de la esquina: armario, garrafa azul bocabajo con las burbujas que suben (glu-glu) y los vasos */
function cqFuente(t) { const F = CQA.FUENTE, x = F.x, z = F.z; box3({ x0: x - 15, x1: x + 15, y0: -46, y1: 0, z0: z - 14, z1: z + 14 }, { front: [210, 210, 200], top: [226, 226, 216], right: [176, 176, 168], left: [176, 176, 168] });
  { const s = PS(z - 14), p = PJ(x, -34, z - 14.3); ctx.fillStyle = 'rgb(60,60,64)'; ctx.fillRect(p[0] - 9 * s, p[1] - 3 * s, 18 * s, 6 * s); ctx.fillStyle = 'rgb(70,120,200)'; ctx.fillRect(p[0] - 6 * s, p[1] - 6 * s, 4 * s, 3 * s); ctx.fillStyle = 'rgb(200,60,60)'; ctx.fillRect(p[0] + 2 * s, p[1] - 6 * s, 4 * s, 3 * s); }
  const ring = (y, R) => Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU; return [x + Math.cos(a) * R, y, z + Math.sin(a) * R]; }), P = pPolys([hull2(pj3(ring(-50, 12).concat(ring(-86, 12), ring(-92, 6))))]), L = PJ(x - 12, -70, z), R = PJ(x + 12, -70, z), g = ctx.createLinearGradient(L[0], 0, R[0], 0);
  g.addColorStop(0, 'rgba(80,150,220,.65)'); g.addColorStop(.3, 'rgba(170,220,255,.55)'); g.addColorStop(1, 'rgba(50,110,190,.75)'); ctx.fillStyle = g; ctx.fill(P);
  const s = PS(z); for (let i = 0; i < 6; i++) { const ph = ((t * .8 + i / 6) % 1), gl = Math.floor(t / 3.7) % 2 ? 1 : .2, p = PJ(x + Math.sin(i * 2.3) * 5, -52 - ph * 34, z - 6); ctx.strokeStyle = `rgba(230,250,255,${.6 * gl})`; ctx.lineWidth = Math.max(.5, .6 * s); ctx.beginPath(); ctx.arc(p[0], p[1], (1 + ph * 2) * s, 0, TAU); ctx.stroke(); }
  cil3([x + 16, -40, z - 8], [x + 16, -60, z - 8], 2.6, [236, 236, 230], { caps: true }); }
/* la tubería del techo, con bridas y abrazaderas; las roturas (o.rot) se abren cuando entra el agua (k 0…1) */
function cqTuberia(x0, x1, y, z, r, k, rot) { const col = [96, 128, 112]; cil3([x0, y, z], [x1, y, z], r, col, { shine: .9 });
  for (let x = x0 + 70; x < x1; x += 180) { cil3([x - 4, y, z], [x + 4, y, z], r * 1.35, shc(col, -.25)); cil3([x, y - r * 1.3, z], [x, CU.Y0, z], .8, [60, 70, 68]); }
  if (k > .01) for (const [rx] of rot) { const p = PJ(rx, y, z), s = PS(z); ctx.fillStyle = 'rgb(20,30,28)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + r * .2 * s, r * .9 * s, r * .55 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = cssc(shc(col, .3)); ctx.lineWidth = Math.max(.6, 1.2 * s); for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p[0] + d * r * .8 * s, p[1]); ctx.lineTo(p[0] + d * r * 1.3 * s, p[1] + r * .9 * s); ctx.stroke(); } } }
/* el perchero de madera a la escala de los agentes (90 cm) con la placa de A.G.U.A. colgada de un gancho. Con el agua (lv > 28)
   se tumba y flota con el eje justo bajo la superficie, a la deriva; la placa cuelga del gancho que queda más abajo */
function cqPerchero(t, x, z, lv, placa) { const wood = [124, 84, 52], fl = lv > 28 ? sm((lv - 28) / 40) : 0, roll = fl * (1.42 + Math.sin(t * .8) * .08), bob = fl * Math.sin(t * 1.6) * 2.5;
  const f0 = cqXf({ x: x + fl * Math.sin(t * .23) * 30, y: lerp(-46, -lv + 7 + bob, fl), z: z + fl * Math.cos(t * .19) * 16, yaw: .4, roll }), f = (a, b, c) => f0(a, b + 46, c);
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .3; cil3(f(0, -12, 0), f(Math.cos(a) * 24, -1, Math.sin(a) * 24), 1.9, shc(wood, -.15)); const e = PJ(...f(Math.cos(a) * 24, -1, Math.sin(a) * 24)), s = PS(z); ctx.fillStyle = cssc(shc(wood, -.4)); ctx.beginPath(); ctx.arc(e[0], e[1], 2.2 * s, 0, TAU); ctx.fill(); }
  cil3(f(0, -4, 0), f(0, -90, 0), 2.9, wood, { shine: .9 }); cil3(f(0, -40, 0), f(0, -44, 0), 3.5, shc(wood, -.25)); { const p = PJ(...f(0, -93, 0)), s = PS(z); ctx.fillStyle = cssc(shc(wood, .12)); ctx.beginPath(); ctx.arc(p[0], p[1], 4.2 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,230,190,.3)'; ctx.beginPath(); ctx.arc(p[0] - 1.2 * s, p[1] - 1.2 * s, 1.5 * s, 0, TAU); ctx.fill(); }
  const tips = []; for (const [a, hy] of [[0.6, -82], [2.2, -82], [3.8, -82], [5.3, -82], [1.4, -62], [4.4, -62]]) { const A = f(Math.cos(a) * 2.5, hy, Math.sin(a) * 2.5), B = f(Math.cos(a) * 10, hy + 3, Math.sin(a) * 10), C = f(Math.cos(a) * 13.5, hy - 3.5, Math.sin(a) * 13.5); cil3(A, B, 1.15, CQ_LATON); cil3(B, C, 1.15, CQ_LATON); tips.push(B); }
  if (placa) cqPlaca(t, fl > .5 ? tips.reduce((m, q) => q[1] > m[1] ? q : m) : tips[0], fl > .5 ? 1 : 0); }
/* la placa de A.G.U.A.: escudo dorado con la gota azul sobre su funda de cuero, colgada de una cadenita desde el punto `tip`
   (siempre hacia abajo: si el perchero se tumba, la placa sigue colgando; bajo el agua la cadena se alarga y se mece más) */
function cqPlaca(t, tip, wet = 0) { const sw = Math.sin(t * (wet ? 1.1 : 2.2)) * (wet ? .3 : .06), s = PS(tip[2]) * 1.25, a = PJ(...tip), L = (wet ? 16 : 7) * s, b = [a[0] + Math.sin(sw) * L, a[1] + Math.cos(sw) * L];
  ctx.strokeStyle = 'rgb(190,170,100)'; ctx.lineWidth = Math.max(.6, .55 * s); ctx.setLineDash([1.2 * s, .8 * s]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]);
  ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(-sw); ctx.fillStyle = 'rgb(70,40,26)'; ctx.beginPath(); ctx.roundRect(-7 * s, 0, 14 * s, 18 * s, 2.4 * s); ctx.fill(); ctx.fillStyle = 'rgba(255,220,180,.15)'; ctx.fillRect(-6 * s, 1 * s, 1 * s, 16 * s);
  const g = ctx.createLinearGradient(-5 * s, 2 * s, 5 * s, 16 * s); g.addColorStop(0, 'rgb(255,236,150)'); g.addColorStop(.5, 'rgb(214,164,60)'); g.addColorStop(1, 'rgb(130,90,30)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-5.4 * s, 3 * s); ctx.lineTo(0, 1.6 * s); ctx.lineTo(5.4 * s, 3 * s); ctx.lineTo(5 * s, 10 * s); ctx.quadraticCurveTo(3 * s, 14.6 * s, 0, 16.4 * s); ctx.quadraticCurveTo(-3 * s, 14.6 * s, -5 * s, 10 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(110,70,20,.8)'; ctx.lineWidth = Math.max(.4, .5 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(60,130,210)'; ctx.beginPath(); ctx.moveTo(0, 5 * s); ctx.bezierCurveTo(2.6 * s, 8 * s, 2.4 * s, 11 * s, 0, 11.2 * s); ctx.bezierCurveTo(-2.4 * s, 11 * s, -2.6 * s, 8 * s, 0, 5 * s); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(-.7 * s, 8.4 * s, .6 * s, 1.2 * s, -.3, 0, TAU); ctx.fill();
  if (s > 1.6) { ctx.fillStyle = 'rgb(90,60,20)'; ctx.font = `700 ${1.9 * s}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A.G.U.A.', 0, 13.4 * s); }
  const gl = .5 + .5 * Math.sin(t * 1.7); ctx.fillStyle = `rgba(255,255,230,${.35 + .4 * gl})`; ctx.beginPath(); ctx.ellipse(-2.4 * s, 4.6 * s, 1.6 * s, .6 * s, -.4, 0, TAU); ctx.fill(); ctx.restore();
  const c = [b[0], b[1] + 9 * s]; LGT(c[0], c[1], 22 * s, '255,220,140', .25 + .2 * gl); }
/* un papel que flota (y = altura de la superficie) o se hunde; ang = giro; dark = visto desde debajo del agua */
function cqPapel(x, y, z, ang, dark, i) { const f = cqXf({ x, y, z, yaw: ang, roll: Math.sin(i * 1.7) * .08 }), P = poly3([f(-8, 0, -11), f(8, 0, -11), f(8, 0, 11), f(-8, 0, 11)]); if (!P) return;
  ctx.fillStyle = dark ? 'rgba(30,50,54,.85)' : `rgba(236,232,216,${.9 - hsh(i, 2) * .25})`; ctx.fill(P); if (dark) return; ctx.strokeStyle = 'rgba(80,90,110,.5)'; ctx.lineWidth = Math.max(.4, .5 * PS(z)); for (let k = 0; k < 4; k++) { const a = PJ(...f(-6, 0, -8 + k * 4)), b = PJ(...f(4 - (k % 2) * 3, 0, -8 + k * 4)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* cuántas tiras para un suelo con juntas: más finas que las del motor, para que el damero no salga en escalera de cerca */
function cqTiras(y, z0, z1) { const a = PJ(0, y, z1)[1], b = PJ(0, y, Math.max(z0, CAM.z + 12))[1]; return Math.max(4, Math.min(320, Math.ceil(Math.abs(b - a) / 3.5))); }
/* polvo del aire sin las motas pegadas al objetivo (de cerca serían cuadrados enormes) */
function cqPolvo(t, B, n, seed) { const o = []; for (const m of dustAmbient(t, B, n, seed)) { if (m.z - CAM.z < 130) continue; m.r = Math.min(m.r, 1.7 / PS(m.z)); o.push(m); } return o; }
/* una mesita con patas para los sobres (la escena de medianoche la puede usar en vez de la tabla suelta): sobre a la altura top */
function mesitaAP(x0, x1, z0, z1, top = -44) { const c = [92, 74, 56]; for (const [x, z] of [[x0 + 4, z0 + 4], [x1 - 8, z0 + 4], [x0 + 4, z1 - 8], [x1 - 8, z1 - 8]]) box3({ x0: x, x1: x + 4, y0: top + 5, y1: 0, z0: z, z1: z + 4 }, { front: shc(c, -.1), left: shc(c, -.35), right: shc(c, -.3) });
  box3({ x0, x1, y0: top, y1: top + 5, z0, z1 }, { top: CQX.wood2, front: shc(c, .1), left: shc(c, -.2), right: shc(c, -.25), bottom: shc(c, -.5) }); solOn({ id: 'mesita', t: 'h', y: top, x0, x1, z0, z1, occ: [] }); }
/* ---------- el cuartel ---------- */
function drawCuartelAP(t, o = {}) {
  const night = o.night ?? (t > 300 ? 1 : 0), off = o.off ?? 0, lv = o.lv ?? 0, ZB = CU.ZB, S = CU.SCR, ang = o.lampAng ? o.lampAng(t) : Math.sin(t * .8) * .03;
  /* las lámparas: fuerza (o.lamps), parpadeo mientras se apagan (o.off) */ const lk = (o.lamps ?? 1) * (1 - off) * (off > 0 && off < 1 ? (hsh(Math.floor(t * 11), 3) > off * .7 ? 1 : .25) : 1);
  cqSol(t, night, o.sun ?? 1); SOL.on = 1; lightsBegin(); T0(); CQS.tok = {}; CQS.mesa = null;
  const mode = o.screen ? o.screen(t) : 'logo', red = mode === 'alerta', LAMPS = cqLamps(t, lk, ang, night);
  /* 1 · lo de fuera del ventanal, el vidrio y los montantes (la pared los tapa salvo por el hueco) */
  cqFuera(t, night); cqVentanal(t, night);
  /* 2 · techo y vigas */ hplane(CQX.ceil, CU.X0, CU.X1, CQA.Z0, ZB, CU.Y0);
  for (const z of CQA.VIGAS) box3({ x0: CU.X0, x1: CU.X1, y0: CU.Y0, y1: CU.Y0 + 16, z0: z - 10, z1: z + 10 }, { front: [64, 88, 84], bottom: [52, 74, 70] });
  /* 3 · suelo: la luz del ventanal (franjas, sombras de los montantes y de las mesas), las cáusticas y los charcos de las lámparas */
  hplane(CQX.floor, CU.X0, CU.X1, CQA.Z0, ZB, 0, { n: cqTiras(0, CQA.Z0, ZB) });
  const Mr = CQA.MESA, M2 = CQA.MESA2, occF = cqOccWin().concat(o.mesa === false ? [] : [{ pts: [[Mr.x0, Mr.top, Mr.z1], [Mr.x1, Mr.top, Mr.z1], [Mr.x1, Mr.top, Mr.z0], [Mr.x0, Mr.top, Mr.z0]], a: .9 }, { pts: [[Mr.x0, Mr.top, Mr.z0], [Mr.x0 + 70, Mr.top, Mr.z0], [Mr.x0 + 70, 0, Mr.z0], [Mr.x0, 0, Mr.z0]], a: .9 }]);
  SOL.dyn = o.dyn || []; solOn({ id: 'floor', t: 'h', y: 0, x0: CU.X0, x1: CU.X1, z0: CQA.Z0, z1: ZB, occ: occF });
  cqCausticas(t, cqMancha(), (night ? .24 : .22) * SOL.k, night ? CQX.causN : CQX.causD);
  for (const L of LAMPS) conoLuz(L);
  if (off < 1) { const p = PJ((S.x0 + S.x1) / 2, -1, ZB - 120), s = PS(ZB - 120); LGT(p[0], p[1], 300 * s, red ? '255,80,70' : '90,220,210', .2 * (1 - off)); }
  /* 4 · paredes (con perspectiva exacta) */
  vplane(CQX.back, [CU.X0, ZB], [CU.X1, ZB], CU.Y0, 0); solOn({ id: 'back', t: 'vz', z: ZB, x0: CU.X0, x1: CU.X1, y0: CU.Y0, y1: 0, occ: cqOccWin() });
  vplane(CQX.left, [CU.X0, CQA.Z0], [CU.X0, ZB], CU.Y0, 0); vplane(CQX.right, [CU.X1, ZB], [CU.X1, CQA.Z0], CU.Y0, 0);
  /* el alféizar de dentro y el brillo del ventanal */ { const W_ = CQA.WIN; box3({ x0: CU.X0, x1: CU.X0 + 14, y0: W_.y1, y1: W_.y1 + 6, z0: W_.z0 - 12, z1: W_.z1 + 12 }, { top: [96, 124, 120], front: [60, 82, 80], right: [66, 90, 86] });
    const c = PJ(CU.X0, (W_.y0 + W_.y1) / 2, (W_.z0 + W_.z1) / 2), s = PS((W_.z0 + W_.z1) / 2); LGT(c[0], c[1], 360 * s, SOL.col.join(','), .3 * SOL.k); const f = PJ(CU.X0 + 300, -40, 640); LGT(f[0], f[1], 420 * s, SOL.col.join(','), .12 * SOL.k); }
  /* 5 · la pared del fondo: pantalla, ojos de buey, reloj, el extintor */
  cqPantalla(t, mode, off); { const c = PJ((S.x0 + S.x1) / 2, (S.y0 + S.y1) / 2, ZB - 20), s = PS(ZB); if (off < 1) LGT(c[0], c[1], 420 * s, red ? '255,80,70' : '90,220,210', .42 * (1 - off)); }
  cqOjo(t, -460, -170, ZB - 1, 50, night); cqOjo(t, 460, -170, ZB - 1, 50, night); cqReloj(t, 328, -238, ZB - 2);
  cil3([-330, -26, ZB - 9], [-330, -78, ZB - 9], 7, [200, 40, 36], { caps: true }); cil3([-330, -78, ZB - 9], [-330, -86, ZB - 9], 2.6, [40, 40, 40]); cil3([-330, -84, ZB - 9], [-318, -80, ZB - 12], 1.2, [30, 30, 30]);
  /* 6 · lo que cuelga del techo: tuberías (las que se rompen si hay agua), lámparas */
  const ak = o.arcs ?? 0; for (const [y, z, r] of CQA.PIPES) put(z + 1, () => cqTuberia(CU.X0, CU.X1, y, z, r, z > 800 ? ak : 0, CQA.ROT));
  for (const L of LAMPS) put(L.z + .5, () => cqLampara(L.x, L.y, L.z, L.k, L.ang));
  /* 7 · los muebles */
  put(CU.TUBE.z + CU.TUBE.r, () => cqTubo(t, false)); put(CU.TUBE.z - CU.TUBE.r - 1, () => cqTubo(t, true)); put(600, () => cqMando(t, -392, 600, o.tubeDown ?? false));
  put(CU.LAB.z1, () => cqLab(t, o.lab || {})); put(CQA.CONS.z0 + 1, () => cqConsola(t, off)); put(CQA.SHELF.z0, () => cqEstante(t)); put(CQA.FUENTE.z, () => cqFuente(t));
  put(CQA.MESA2.z0 + 1, () => cqMesa2(t, off));
  if (o.mesa !== false) put(Mr.z0 + 59.9, () => { const m = CQS.mesa && CQS.mesa.tok === CQS.tok ? CQS.mesa : { op: 0, carta: 0 }; cqMesa(t, m.op, m.carta, { lamp: (o.lamps ?? 1) * (1 - off) }); });
  put(ZB - 36, () => { drArchivador(250, ZB - 36, 46, 96); drArchivador(300, ZB - 36, 46, 80); });
  /* las sillas (flotan si hay agua) */ CQA.SILLAS.forEach(([x, z, yaw], i) => { const fl = Math.max(0, lv - 22), M = { x: x + (fl > 0 ? Math.sin(t * .3 + i) * 30 * clamp(fl / 60) : 0), y: -fl + (fl > 0 ? Math.sin(t * 1.4 + i) * 2.5 : 0), z: z + (fl > 0 ? Math.cos(t * .27 + i * 2) * 24 * clamp(fl / 60) : 0), yaw: yaw + (fl > 0 ? t * .2 * (i % 2 ? 1 : -1) : 0), roll: fl > 0 ? clamp(fl / 80) * (i === 1 ? 2.6 : .5) + Math.sin(t * .9 + i) * .1 : 0 }; put(M.z + 1, () => cqSilla(M, i === 0 ? [140, 70, 76] : [70, 92, 84])); });
  if (o.placa !== undefined && o.placa !== null) put(CQA.PERCH.z, () => cqPerchero(t, CQA.PERCH.x, CQA.PERCH.z, lv, !!o.placa));
  if (o.items) o.items(put, t);
  /* 8 · el agua: la superficie en franjas, lo que flota, el agua que entra por las tuberías rotas */
  const lights = []; for (const L of LAMPS) if (L.k > .05) lights.push([L.x, L.y + 6, L.z, L.col, L.k]); if (off < 1) lights.push([(S.x0 + S.x1) / 2, (S.y0 + S.y1) / 2, ZB - 20, red ? [255, 80, 70] : [90, 220, 210], .8 * (1 - off)]); lights.push([CQA.WIN.x, (CQA.WIN.y0 + CQA.WIN.y1) / 2, (CQA.WIN.z0 + CQA.WIN.z1) / 2, SOL.col, .7 * SOL.k]);
  if (o.alarm) lights.push([330, -300, ZB - 8, [255, 60, 50], o.alarm * (.5 + .5 * Math.cos(t * 5))]);
  if (lv > 0) { const foam = []; if (ak > 0) for (const [x, z] of CQA.ROT) { const ze = z - 150 * (.6 + .4 * ak) * (.5 + .5 * ak); for (let j = 0; j < 8; j++) { const ph = (t * .09 + j / 8 + hsh(x, 1)) % 1; foam.push([x + Math.sin(t * .3 + j * 1.7) * 26 + (hsh(j, x) - .5) * 110 * ph, ze - ph * 420, 14 + ph * 34, (1 - ph) * ak]); } }
    aguaNivel(t, lv, { x0: CU.X0, x1: CU.X1, z0: CQA.Z0, z1: ZB }, { put, lights, foam, col: [30, 92, 100] });
    for (let i = 0; i < 18; i++) { const x = CU.X0 + 60 + hsh(i, 3) * (CU.X1 - CU.X0 - 120) + Math.sin(t * .4 + i) * 30, z = 260 + hsh(i, 4) * 600 + Math.cos(t * .3 + i) * 20, sink = hsh(i, 5) < .3 ? clamp((lv - 60) / 200) * (40 + hsh(i, 6) * 80) : 0, yy = -lv + .6 + sink, show = lv > 12 + hsh(i, 7) * 40;
      if (show) put(z, () => cqPapel(x, yy, z, t * .15 * (hsh(i, 8) - .5) + i, CAM.y > -lv && !sink, i)); }
    if (ak > 0) for (const [x, z] of CQA.ROT) { const L = 150 * (.6 + .4 * ak), ze = z - L * (.5 + .5 * ak); put(ze - 3, () => aguaArco(t, x, CQA.PIPES[0][0] + 4, z, 0, ak, { len: L, w: 10, surf: -lv })); } }
  /* 9 · polvo y plancton: brillan en los haces del ventanal y en los conos */
  dustPut(cqPolvo(t, { x0: CU.X0 + 20, x1: CU.X1 - 20, y0: CU.Y0 + 10, y1: -6, z0: 200, z1: ZB - 20 }, 950, 19), { bands: [[0, 540], [540, 700], [700, 2000]], dim: .035, bright: 1, size: 1.3, dcol: [150, 200, 190] });
  CQS.on = 1; flush(); CQS.on = 0;
  if (o.fx) o.fx(t);
  /* 10 · la luz en el aire: tinte frío, haces del ventanal (y los que tiemblan), conos de las lámparas */
  tint(night ? '46,74,108' : '70,120,120', night ? .28 : .2);
  solShafts(ZB, SOL.shaft); cqRayos(t, (night ? .05 : .085) * SOL.k); for (const L of LAMPS) conoVol(L); if (o.mesa !== false) conoVol(cqLampMesa((o.lamps ?? 1) * (1 - off))); conoVol(CQ_LUPA);
  if (o.alarm > 0) { const b = PJ(330, -300, ZB - 8), s = PS(ZB), on = .5 + .5 * Math.cos(t * 5); ctx.fillStyle = `rgba(255,60,50,${.6 + .4 * on})`; ctx.beginPath(); ctx.arc(b[0], b[1], 9 * s, 0, TAU); ctx.fill(); LGT(b[0], b[1], 360 * s, '255,60,50', o.alarm * .32 * on); }
  lightsComp(0);
  if (lv > 0) aguaDentro(t, lv, { col: [40, 120, 126] });
}
/* ---------- la mesa de Rosa (la llama la escena; dentro del cuartel solo apunta el estado) ---------- */
function mesaRosa(t, op = 0, carta = 1) { if (CQS.on && CQS.tok) { CQS.mesa = { tok: CQS.tok, op, carta }; return; } cqMesa(t, op, carta); }
/* ---------- las goteras: la gota que se hincha en el techo, cae, y los anillos en el agua del cubo ---------- */
function cqCubo(t, x, z, per, ph0) { if (z - CAM.z < 20) return; const h = 24, rb = 10, rt = 13, n = 22, ring = (y, R) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return [x + Math.cos(a) * R, y, z + Math.sin(a) * R]; }), s = PS(z), L = PJ(x - rt, -h / 2, z), Rr = PJ(x + rt, -h / 2, z);
  { const c = PJ(x + 6, -.2, z + 4); ctx.fillStyle = 'rgba(10,24,24,.35)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 16 * s, 4 * s * clamp((0 - CAM.y) / Math.max(60, z - CAM.z), .1, 1) * 2, 0, 0, TAU); ctx.fill(); }
  const P = pPolys([hull2(pj3(ring(0, rb).concat(ring(-h, rt))))]), g = ctx.createLinearGradient(L[0], 0, Rr[0], 0); g.addColorStop(0, 'rgb(96,104,108)'); g.addColorStop(.25, 'rgb(196,204,206)'); g.addColorStop(.45, 'rgb(150,158,162)'); g.addColorStop(1, 'rgb(70,76,80)'); ctx.fillStyle = g; ctx.fill(P);
  for (const yy of [-7, -17]) { const q = pj3(ring(yy, lerp(rb, rt, -yy / h)).filter(p => p[2] <= z)); ctx.strokeStyle = 'rgba(60,66,70,.55)'; ctx.lineWidth = Math.max(.5, .8 * s); ctx.beginPath(); q.sort((a, b) => a[0] - b[0]).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  const top = poly3(ring(-h, rt)); if (top) { ctx.fillStyle = 'rgb(46,54,58)'; ctx.fill(top); } const wat = poly3(ring(-h + 4, rt - 1.2)); if (wat) { ctx.fillStyle = 'rgb(70,120,126)'; ctx.fill(wat); ctx.save(); ctx.clip(wat);
    const a2 = (((t + ph0) % per) + per) % per; for (let k = 0; k < 3; k++) { const u = (a2 / .9) - k * .18; if (u <= 0 || u >= 1) continue; const R = poly3(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU; return [x + Math.cos(a) * (rt - 1) * u, -h + 3.8, z + Math.sin(a) * (rt - 1) * u]; })); if (R) { ctx.strokeStyle = `rgba(230,250,255,${.7 * (1 - u)})`; ctx.lineWidth = Math.max(.5, .7 * s); ctx.stroke(R); } }
    const hl = PJ(x - rt * .3, -h + 4, z - rt * .4); ctx.fillStyle = 'rgba(220,250,250,.35)'; ctx.beginPath(); ctx.ellipse(hl[0], hl[1], 4 * s, 1 * s, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  const rim = poly3(ring(-h, rt)); if (rim) { ctx.strokeStyle = 'rgb(210,216,218)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.stroke(rim); }
  /* el asa */ ctx.strokeStyle = 'rgb(150,156,160)'; ctx.lineWidth = Math.max(.6, .9 * s); ctx.beginPath(); for (let i = 0; i <= 12; i++) { const a = PI + i / 12 * PI, p = PJ(x + Math.cos(a) * rt, -h - Math.abs(Math.sin(a)) * 12, z - 2); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
  /* salpicadura al caer la gota */ const a2 = (((t + ph0) % per) + per) % per; if (a2 < .3) for (let k = 0; k < 5; k++) { const u = a2 / .3, ax = Math.cos(k * 1.3) * 5 * u, ay = -h + 4 - Math.sin(u * PI) * 8 * (.6 + hsh(k, x) * .5), p = PJ(x + ax, ay, z + Math.sin(k * 1.3) * 4 * u); ctx.fillStyle = `rgba(220,245,255,${.8 * (1 - u)})`; ctx.fillRect(p[0] - .6 * s, p[1] - .6 * s, 1.2 * s, 1.2 * s); } }
/* la gota: se hincha en la mancha del techo y cae (función de t: periodo per, desfase ph0); llega a y1 al final del ciclo */
function cqGota(t, x, z, y1, per, ph0) { const a = (((t + ph0) % per) + per) % per, fall = Math.min(per * .55, Math.sqrt(2 * (y1 - CU.Y0) / 980)), grow = per - fall, s = PS(z);
  if (a < grow) { const k = a / grow, p = PJ(x, CU.Y0 + 1.5 + k * 1.6, z); ctx.fillStyle = 'rgba(170,220,236,.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], (1 + k * 1.4) * s, (1 + k * 2.2) * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(p[0] - .5 * s, p[1] - .4 * s, .8 * s, .8 * s); return; }
  const u = (a - grow) / fall, y = lerp(CU.Y0 + 3, y1, u * u), p = PJ(x, y, z), st = 2 + u * 6; ctx.fillStyle = 'rgba(180,226,240,.9)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 1.5 * s, st * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(p[0] - .5 * s, p[1] + st * .3 * s, .8 * s, st * .5 * s); }
function cuartelGoteras(put_, t, k = 1) {
  for (const [x, z, sd] of CQA.CUBOS) { const per = 1.5 + sd * .23, ph0 = sd * .61; put_(z, () => { cqCubo(t, x, z, per, ph0); cqGota(t, x, z, -20, per, ph0); }); }
  for (const [x, z, rx, rz] of [[0, 600, 90, 26], [-300, 700, 70, 20], [-200, 590, 34, 12], [380, 548, 30, 10]]) put_(z + 40, () => charcoPx(t, [x, z, rx, rz], { sky: [[30, 60, 62], [80, 120, 116]], a: .55, glint: .3, lights: [[140, 236, 620, [255, 226, 170]], [-210, 246, 450, [255, 226, 170]]], rip: [Math.floor(t / 1.7) * 1.7 + hsh(x, 2) * .5] }));
}
/* ---------- el cuartel a oscuras y la inundación (el paralelo) ---------- */
function cuartelV2(t, o = {}) { const lv = o.lv ?? 0, off = o.off ?? 0, placa = o.placa ?? o.coat;
  drawCuartelAP(t, { night: 1, off, lv, arcs: o.arcs ?? 0, placa: placa === undefined ? null : !!placa, alarm: lv > 0 ? 1 : 0, lamps: lv > 0 ? 1 : .0, lab: { noJar: true },
    screen: () => (off > .5 ? (g, w, h) => { g.fillStyle = 'rgb(4,6,8)'; g.fillRect(0, 0, w, h); if (Math.floor(t * 9) % 5 === 0 && off < 1) { g.fillStyle = 'rgba(200,240,230,.7)'; g.fillRect(0, h * hsh(Math.floor(t * 9), 2), w, 3); } } : 'logo'),
    items: (put_, tt) => { if (lv <= 0) cuartelGoteras(put_, t); if (o.items) o.items(put_, tt); } });
  if (off > 0 && lv <= 0) tint('10,20,30', .25 * off); }

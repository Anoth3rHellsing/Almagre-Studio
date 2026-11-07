/* =====================================================================
   LICENCIA PARA GRAZNAR · EL CUARTEL DE A.G.U.A. (debajo del estanque)
   Planta (cm): pared del fondo z = 900 (hormigón verde agua, la pantalla de misión x −260…220, dos ojos de buey con peces)
     · paredes x ±620 · techo y −320 con tuberías que gotean · ascensor de burbuja x −480 (tubo de vidrio)
     · el laboratorio de la Tetera a la derecha: mesa baja x 220…540 (z 640…720, sobre y −42) con los artilugios
     · una lámpara colgante en x 140 (la que derriba la fedora bumerán)
   Pasada de calidad (noviembre de 2026; la planta, las firmas y las opciones no cambian):
     · paredes de yeso verde agua pasado a llana (cuYeso): paños con junta, desconchones que dejan ver la capa vieja, el zócalo de
       esmalte con el filete de aviso, humedad y regueros bajo los ojos de buey, el estarcido del sector, el cartel del ascensor
       en la pared izquierda y el panel de herramientas de la Tetera en la derecha; todo desgastado (texDesgaste) y horneado;
     · suelo de baldosa en damero (matTile) con el camino gastado del ascensor al laboratorio, la estera de goma bajo el tubo,
       el sumidero, lo mojado bajo las goteras y la mugre contra las paredes; el reflejo de la pantalla en el suelo, en vivo;
     · techo de placas de hormigón con dos vigas, el hollín sobre las lámparas y el óxido de las abrazaderas; tuberías con
       volumen (cil3), bridas y abrazaderas, cada una con su gotera entera (goteraCae);
     · la pantalla de misión con marco hondo (el vidrio metido 10 cm, con sus jambas), reflejo (reflejoVidrio), pilotos y placa;
     · ojos de buey con el agua viva detrás (rayos que bajan, algas que se mecen, peces con cola, burbujas), el vidrio metido en
       el aro de latón con volumen y la cáustica que tiembla en la pared alrededor;
     · el ascensor de burbuja con vidrio de verdad (bordes densos, brillo, costuras), aros y base de latón, burbujas y sombra;
     · la mesa del laboratorio con sombra de contacto, canto y patas de tubo; los artilugios con volumen; la caja de herramientas;
     · la lámpara del laboratorio como campana de esmalte con su charco de luz (cuCharco, que registra el volumen como conoLuz pero solo pinta
       si cae en el cuadro), tres campanas más colgadas de la viga de delante (cuCampana), el polvo que brilla en los conos (cuPolvo) y los
       conos en el aire (cuCono, una capa; en los primeros planos no se pintan);
     · lo que cuenta quién vive ahí: el archivador y la fregona del rincón, la estantería de tarros del laboratorio.
   ===================================================================== */
const CU = { ZB: 900, X0: -620, X1: 620, Y0: -320, ZF: 150, SCR: { x0: -260, x1: 220, y0: -290, y1: -110 }, TUBE: { x: -480, z: 640, r: 46 }, LAB: { x0: 220, x1: 540, z0: 640, z1: 720, top: -42 }, LAMP: { x: 140, z: 620, y: -236 } };
const CUX = {};
/* las campanas del techo (x, z; cuelgan de la viga de delante), las vigas (z) y las tuberías tal como las pide drawCuartel: [y, z, r, semilla] */
const CU_LAMPS = [[-400, 420], [0, 420], [400, 420]], CU_VIGAS = [420, 740], CU_PIPES = [[CU.Y0 + 26, 860, 10, 1], [CU.Y0 + 40, 520, 13, 2.1]];
const CU_TEAL = [104, 156, 146], CU_LUZ = [214, 250, 236], CU_CALIDA = [255, 228, 176];
/* dónde gotea cada tubería (misma fórmula que siempre, para que lo mojado del suelo caiga debajo) */
const cuDripX = (x0, x1, seed) => x0 + 160 + hsh(seed, 1) * (x1 - x0 - 320);
/* ---------- pintar una vez ---------- */
/* yeso verde agua pasado a llana: pasadas anchas en dos tonos, juntas de los paños, desconchones (la capa vieja ocre o el hormigón)
   con su borde y su sombra, y el zócalo de esmalte verde oscuro con el filete de aviso amarillo y negro, desconchado y rozado */
function cuYeso(w, h, o = {}) {
  const c = o.c || CU_TEAL, T = matPlaster(w, h, { seed: o.seed ?? 1, c, cracks: o.cracks ?? 3, d: o.d ?? 1.3 }), g = T.g, r = mulberry32((o.seed ?? 1) * 7 + 3);
  for (let i = 0; i < w * h / 9000; i++) { const x = r() * w, y = r() * h, R_ = 30 + r() * 70, a0 = r() * TAU; g.strokeStyle = cssc(shc(c, r() < .5 ? .09 : -.09), .06 + r() * .06); g.lineWidth = 6 + r() * 10; g.beginPath(); g.arc(x, y, R_, a0, a0 + .7 + r() * .9); g.stroke(); }
  for (let x = (o.pan0 ?? 95); x < w; x += 210) { g.fillStyle = 'rgba(20,50,46,.26)'; g.fillRect(x, 0, 1.4, h); g.fillStyle = 'rgba(230,250,240,.14)'; g.fillRect(x + 1.4, 0, .8, h); }
  for (let i = 0; i < (o.chips ?? w * h / 24000); i++) { const x = r() * w, y = h * .08 + r() * h * .8, n = 6 + ((r() * 5) | 0), rr = 3 + r() * 9, pts = []; for (let k = 0; k < n; k++) { const a = k / n * TAU, q = rr * (.6 + r() * .8); pts.push([x + Math.cos(a) * q * 1.4, y + Math.sin(a) * q]); } const P = pPolys([pts]);
    g.fillStyle = cssc(r() < .6 ? [190, 176, 146] : [122, 128, 124]); g.fill(P); g.save(); g.clip(P); g.fillStyle = 'rgba(40,30,20,.28)'; g.fillRect(x - rr * 2, y - rr, rr * 4, rr * .55); g.restore();
    g.strokeStyle = 'rgba(240,250,246,.35)'; g.lineWidth = .7; g.stroke(P); g.strokeStyle = 'rgba(20,40,36,.4)'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x - rr * 1.2, y + rr * .9); g.lineTo(x + rr * 1.2, y + rr * .95); g.stroke(); }
  const zh = o.zoc ?? 64, zy = h - zh, gr = g.createLinearGradient(0, zy, 0, h); gr.addColorStop(0, 'rgb(62,98,94)'); gr.addColorStop(.7, 'rgb(50,82,80)'); gr.addColorStop(1, 'rgb(40,66,66)'); g.fillStyle = gr; g.fillRect(0, zy, w, zh);
  g.fillStyle = 'rgba(220,240,232,.22)'; g.fillRect(0, zy + 5.5, w, .9);
  g.fillStyle = 'rgb(214,178,56)'; g.fillRect(0, zy, w, 4.5); g.fillStyle = 'rgb(28,30,28)'; for (let x = -8; x < w; x += 16) { g.beginPath(); g.moveTo(x, zy + 4.5); g.lineTo(x + 6, zy); g.lineTo(x + 10, zy); g.lineTo(x + 4, zy + 4.5); g.closePath(); g.fill(); }
  for (let i = 0; i < w / 10; i++) { const x = r() * w, yy = zy + 8 + r() * (zh - 10), q = .8 + r() * 2.6; g.fillStyle = 'rgba(150,170,160,.5)'; g.beginPath(); g.ellipse(x, yy, q * 1.5, q, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(16,30,28,.45)'; g.beginPath(); g.ellipse(x + .4, yy + .5, q * 1.5, q * .6, 0, 0, PI); g.fill(); }
  for (let i = 0; i < w / 16; i++) { g.strokeStyle = `rgba(230,240,236,${.08 + r() * .12})`; g.lineWidth = .6 + r(); const x = r() * w, yy = zy + 10 + r() * 30; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + 5 + r() * 18, yy + (r() - .5) * 3); g.stroke(); }
  return T;
}
/* letras estarcidas (pintura pálida con los puentes de la plantilla) */
function cuEstarcido(g, txt, x, y, size, a = .4, col = [226, 240, 232]) {
  g.save(); g.font = `${size}px "Bebas Neue", sans-serif`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = cssc(col, a); g.fillText(txt, x, y);
  const w = g.measureText(txt).width; g.fillStyle = cssc(CU_TEAL, .9); for (let k = 1; k < 3; k++) g.fillRect(x - 2, y - size * .32 * k, w + 4, size * .05); g.restore();
}
/* humedad bajo un ojo de buey (en cm de la textura): el cerco oscuro con su orla de salitre y los regueros que bajan del aro */
function cuHumedad(g, cx, cy, R, seed) {
  const r = mulberry32(seed); g.save(); g.globalCompositeOperation = 'multiply';
  { const rg = g.createRadialGradient(cx, cy + R * .4, R * .9, cx, cy + R * .4, R * 1.9); rg.addColorStop(0, 'rgba(30,60,60,.4)'); rg.addColorStop(.8, 'rgba(30,60,60,.12)'); rg.addColorStop(1, 'rgba(30,60,60,0)'); g.fillStyle = rg; g.fillRect(cx - R * 2, cy - R * 1.6, R * 4, R * 4); }
  for (let i = 0; i < 9; i++) { const x = cx + (r() - .5) * R * 1.7, L = 40 + r() * 120, ww = 1.5 + r() * 4, lg = g.createLinearGradient(0, cy + R * .8, 0, cy + R * .8 + L); lg.addColorStop(0, 'rgba(26,56,54,.5)'); lg.addColorStop(1, 'rgba(26,56,54,0)'); g.fillStyle = lg; g.fillRect(x, cy + R * .8 - 4, ww, L + 4); }
  g.globalCompositeOperation = 'source-over'; g.strokeStyle = 'rgba(236,246,236,.35)'; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, R * 1.18, PI * .1, PI * .9); g.stroke(); g.strokeStyle = 'rgba(236,246,236,.18)'; g.beginPath(); g.arc(cx, cy, R * 1.3, PI * .2, PI * .8); g.stroke();
  g.restore();
}
/* el panel de herramientas de la Tetera (en la pared derecha): tablero perforado con las siluetas de las herramientas y las herramientas */
function cuPanelHerr(g, x, y, w, h, seed) {
  const r = mulberry32(seed); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 3, y + 4, w, h); g.fillStyle = 'rgb(172,160,128)'; g.fillRect(x, y, w, h); g.strokeStyle = 'rgb(96,86,64)'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, w - 2, h - 2);
  g.fillStyle = 'rgba(60,50,36,.5)'; for (let yy = y + 6; yy < y + h - 3; yy += 5) for (let xx = x + 6; xx < x + w - 3; xx += 5) { g.beginPath(); g.arc(xx, yy, .7, 0, TAU); g.fill(); }
  const tool = (fn, ox, oy, col) => { g.save(); g.translate(ox, oy); g.strokeStyle = 'rgba(70,60,40,.5)'; g.lineWidth = 4; g.lineCap = 'round'; fn(); g.stroke(); g.strokeStyle = cssc(col); g.lineWidth = 2.2; fn(); g.stroke(); g.restore(); };
  tool(() => { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 26); g.moveTo(-5, -3); g.arc(0, -1, 5, PI, 0); }, x + 14, y + 12, [120, 126, 132]);     // llave inglesa
  tool(() => { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 24); }, x + 30, y + 10, [200, 60, 50]); g.fillStyle = 'rgb(200,60,50)'; g.fillRect(x + 27.5, y + 6, 5, 9);   // destornillador
  tool(() => { g.beginPath(); g.moveTo(0, 2); g.lineTo(0, 28); g.moveTo(-8, 0); g.lineTo(8, 0); }, x + 50, y + 12, [120, 90, 60]);              // martillo
  tool(() => { g.beginPath(); g.moveTo(-3, 0); g.lineTo(3, 26); g.moveTo(3, 0); g.lineTo(-3, 26); }, x + 70, y + 12, [120, 126, 132]);           // alicates
  tool(() => { g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.moveTo(5, 5); g.lineTo(14, 16); }, x + 92, y + 16, [60, 70, 80]);                      // lupa
  for (let i = 0; i < 3; i++) { g.fillStyle = cssc([[220, 170, 80], [120, 180, 200], [200, 90, 90]][i]); g.fillRect(x + 12 + i * 30, y + h - 18, 18, 12); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + 13 + i * 30, y + h - 17, 16, 2); }   // cajitas de tornillos
  g.fillStyle = 'rgb(60,50,36)'; g.font = '9px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('CADA COSA EN SU SITIO', x + w / 2, y + h - 4);
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(40,30,20,${.15 + r() * .2})`; g.beginPath(); g.arc(x + r() * w, y + r() * h, 1 + r() * 4, 0, TAU); g.fill(); }
}
/* el suelo: baldosa en damero verde, el camino gastado, la estera de goma bajo el tubo, lo mojado bajo las goteras, el sumidero y la mugre */
function cuSueloPaint() {
  const w = CU.X1 - CU.X0, h = CU.ZB - CU.ZF, T = matTile(w, h, { seed: 403, size: 30, j: 1.4, grout: [34, 50, 52], d: 1.1, cols: (i, j) => ((i + j) % 2 ? [76, 108, 106] : [60, 90, 90]) }), g = T.g, r = mulberry32(433), U_ = x => x - CU.X0, V = z => CU.ZB - z;
  /* el camino gastado: del ascensor al puesto de Rosa y al laboratorio (más claro y liso), con los roces de las patas */
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgb(226,244,238)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .03; g.lineWidth = 110 * (1 - k * .16); g.beginPath(); g.moveTo(U_(CU.TUBE.x), V(CU.TUBE.z)); g.lineTo(U_(-330), V(660)); g.lineTo(U_(-150), V(720)); g.lineTo(U_(320), V(612)); g.stroke(); } g.restore();
  for (let i = 0; i < 60; i++) { const u = r(), x = lerp(U_(-480), U_(320), u) + (r() - .5) * 60, y = lerp(V(640), V(700), u) + (r() - .5) * 80; g.strokeStyle = `rgba(16,30,30,${.1 + r() * .2})`; g.lineWidth = .8 + r(); g.beginPath(); g.arc(x, y, 3 + r() * 9, r() * TAU, r() * TAU + 1.2); g.stroke(); }
  /* la estera de goma del aterrizaje (bajo el tubo): cuadrada, con sus agujeros y el borde que se levanta */
  { const cx = U_(CU.TUBE.x), cy = V(CU.TUBE.z), R_ = 82; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.roundRect(cx - R_ + 3, cy - R_ + 4, R_ * 2, R_ * 2, 10); g.fill(); g.fillStyle = 'rgb(44,52,54)'; g.beginPath(); g.roundRect(cx - R_, cy - R_, R_ * 2, R_ * 2, 10); g.fill();
    g.fillStyle = 'rgb(30,36,38)'; for (let y = cy - R_ + 10; y < cy + R_ - 6; y += 11) for (let x = cx - R_ + 10; x < cx + R_ - 6; x += 11) { g.beginPath(); g.ellipse(x, y, 3, 2.2, 0, 0, TAU); g.fill(); }
    g.strokeStyle = 'rgba(200,220,216,.3)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(cx - R_ + 2, cy - R_ + 2, R_ * 2 - 4, R_ * 2 - 4, 8); g.stroke(); }
  /* lo mojado bajo cada gotera (más oscuro, con brillos) y el sumidero junto a la pared izquierda */
  for (const [, z, , seed] of CU_PIPES) { const x = U_(cuDripX(CU.X0, CU.X1, seed)), y = V(z), rg = g.createRadialGradient(x, y, 0, x, y, 34); rg.addColorStop(0, 'rgba(10,30,34,.5)'); rg.addColorStop(1, 'rgba(10,30,34,0)'); g.fillStyle = rg; g.fillRect(x - 34, y - 34, 68, 68); for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(230,250,250,.3)'; g.fillRect(x + (r() - .5) * 30, y + (r() - .5) * 20, 3 + r() * 6, 1); } }
  { const x = U_(-560), y = V(430); g.fillStyle = 'rgb(30,36,38)'; g.fillRect(x - 16, y - 12, 32, 24); g.fillStyle = 'rgb(14,18,20)'; for (let i = 0; i < 5; i++) g.fillRect(x - 13 + i * 6, y - 9, 3, 18); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x - 16, y - 12, 32, 1.2); const rg = g.createRadialGradient(x, y, 10, x, y, 60); rg.addColorStop(0, 'rgba(20,40,44,.35)'); rg.addColorStop(1, 'rgba(20,40,44,0)'); g.fillStyle = rg; g.fillRect(x - 60, y - 60, 120, 120); }
  /* el charco de luz de las tres campanas del techo, horneado (no se mueven): la luz fría en el suelo, con el borde que se apaga */
  g.save(); g.globalCompositeOperation = 'screen'; for (const [x, z] of CU_LAMPS) { const cx = U_(x), cy = V(z), rg = g.createRadialGradient(cx, cy, 0, cx, cy, 210); rg.addColorStop(0, cssc(CU_LUZ, .34)); rg.addColorStop(.5, cssc(CU_LUZ, .14)); rg.addColorStop(1, cssc(CU_LUZ, 0)); g.fillStyle = rg; g.fillRect(cx - 210, cy - 210, 420, 420); } g.restore();
  /* la línea amarilla gastada que separa el laboratorio */
  g.save(); g.globalAlpha = .4; for (let z = 600; z < 760; z += 22) { if (r() < .25) continue; g.fillStyle = `rgba(214,178,56,${.5 + r() * .5})`; g.fillRect(U_(200) + (r() - .5) * 2, V(z) - 14, 6, 14); } g.restore();
  texDesgaste(T, { ao: [34, 0, 46, 46], aoA: .55, col: [14, 40, 46], manchas: 9, manchaCol: [40, 72, 72], manchaR: 50, seed: 44 });
  return texShade(T, [60, 90, 110], .22);
}
/* el techo: placas de hormigón con sus juntas, el hollín sobre cada lámpara y el óxido que chorrea de las abrazaderas */
function cuTechoPaint() {
  const w = CU.X1 - CU.X0, h = CU.ZB - CU.ZF, T = tex(w, h, .8), g = T.g, r = mulberry32(404), base = [70, 98, 96], U_ = x => x - CU.X0, V = z => CU.ZB - z;
  g.fillStyle = cssc(base); g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 95) for (let x = 0; x < w; x += 124) { g.fillStyle = cssc(shc(base, (r() - .5) * .1)); g.fillRect(x + 1, y + 1, 122, 93); for (let k = 0; k < 10; k++) { g.fillStyle = `rgba(${r() < .5 ? '230,246,240' : '12,30,30'},${.03 + r() * .05})`; g.beginPath(); g.ellipse(x + r() * 124, y + r() * 95, 6 + r() * 20, 3 + r() * 8, r() * 3, 0, TAU); g.fill(); } }
  g.fillStyle = 'rgba(10,28,28,.4)'; for (let x = 0; x <= w; x += 124) g.fillRect(x, 0, 1.2, h); for (let y = 0; y <= h; y += 95) g.fillRect(0, y, w, 1.2);
  for (const [x, z] of CU_LAMPS.concat([[CU.LAMP.x, CU.LAMP.z]])) { const rg = g.createRadialGradient(U_(x), V(z), 0, U_(x), V(z), 46); rg.addColorStop(0, 'rgba(14,20,18,.5)'); rg.addColorStop(1, 'rgba(14,20,18,0)'); g.fillStyle = rg; g.fillRect(U_(x) - 46, V(z) - 46, 92, 92); }
  for (const [, z] of CU_PIPES) for (let x = CU.X0 + 80; x < CU.X1; x += 200) { const rg = g.createRadialGradient(U_(x), V(z), 0, U_(x), V(z), 12); rg.addColorStop(0, 'rgba(130,80,36,.5)'); rg.addColorStop(1, 'rgba(130,80,36,0)'); g.fillStyle = rg; g.fillRect(U_(x) - 12, V(z) - 12, 24, 24); }
  texDesgaste(T, { ao: [50, 0, 60, 60], aoA: .6, col: [14, 36, 40], manchas: 10, manchaCol: [50, 80, 76], seed: 45 });
  return texShade(T, [60, 90, 110], .35);
}
function cuartelPaint() {
  const W_ = CU.X1 - CU.X0, H_ = -CU.Y0, D_ = CU.ZB - CU.ZF, X = x => x - CU.X0, Y = y => y - CU.Y0;
  /* la pared del fondo: el estarcido del sector, la humedad bajo los dos ojos de buey, la placa de la pantalla */
  CUX.wall = cuYeso(W_, H_, { seed: 401, cracks: 3 }); { const g = CUX.wall.g; cuEstarcido(g, 'A.G.U.A. · SECTOR 2', X(-600), Y(-272), 24, .4); cuEstarcido(g, 'ESTANQUE ↑ 12 m', X(400), Y(-54), 13, .32);
    cuHumedad(g, X(-470), Y(-170), 56, 411); cuHumedad(g, X(450), Y(-170), 56, 412);
    texDesgaste(CUX.wall, { ao: [60, 18, 50, 50], aoA: .42, col: [14, 44, 50], mugre: 34, mugreA: .35, mugreCol: [50, 70, 60], manchas: 6, manchaCol: [60, 90, 86], seed: 41 }); }
  /* la pared izquierda (u = z − ZF): el cartel del ascensor con su flecha y la válvula de la tubería; la derecha (u = ZB − z): el panel de herramientas */
  CUX.wallL = cuYeso(D_, H_, { seed: 402, c: [92, 142, 132], cracks: 2, pan0: 60 }); { const g = CUX.wallL.g, u = z => z - CU.ZF;
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(u(600) + 2, Y(-262) + 3, 112, 30); g.fillStyle = 'rgb(224,214,180)'; g.fillRect(u(600), Y(-262), 112, 30); g.fillStyle = 'rgb(30,40,40)'; g.font = '17px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('ASCENSOR DE BURBUJA', u(656), Y(-242)); g.fillStyle = 'rgb(200,60,50)'; g.fillRect(u(600), Y(-262), 112, 4);
    g.strokeStyle = 'rgb(224,214,180)'; g.lineWidth = 3; g.beginPath(); g.moveTo(u(656), Y(-224)); g.lineTo(u(656), Y(-200)); g.moveTo(u(648), Y(-208)); g.lineTo(u(656), Y(-200)); g.lineTo(u(664), Y(-208)); g.stroke();
    g.fillStyle = 'rgb(70,80,80)'; g.fillRect(u(510), Y(-284), 20, 20); g.strokeStyle = 'rgb(200,60,50)'; g.lineWidth = 3; g.beginPath(); g.arc(u(520), Y(-274), 9, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(u(511), Y(-274)); g.lineTo(u(529), Y(-274)); g.moveTo(u(520), Y(-283)); g.lineTo(u(520), Y(-265)); g.stroke();
    cuHumedad(g, u(520), Y(-285), 22, 413);
    texDesgaste(CUX.wallL, { ao: [60, 18, 0, 60], aoA: .42, col: [14, 44, 50], mugre: 34, mugreA: .35, mugreCol: [50, 70, 60], manchas: 5, manchaCol: [60, 90, 86], seed: 42 }); }
  CUX.wallR = cuYeso(D_, H_, { seed: 405, c: [92, 142, 132], cracks: 2, pan0: 140 }); { const g = CUX.wallR.g, u = z => CU.ZB - z; cuPanelHerr(g, u(790), Y(-224), 120, 100, 414); cuEstarcido(g, 'LABORATORIO', u(640), Y(-236), 18, .36);
    texDesgaste(CUX.wallR, { ao: [60, 18, 60, 0], aoA: .42, col: [14, 44, 50], mugre: 34, mugreA: .35, mugreCol: [50, 70, 60], manchas: 5, manchaCol: [60, 90, 86], seed: 43 }); }
  CUX.wallS = CUX.wallL;
  for (const T of [CUX.wall, CUX.wallL, CUX.wallR]) texShade(T, [60, 90, 110], .25);
  CUX.floor = cuSueloPaint(); CUX.ceil = cuTechoPaint();
  CUX.scr = tex(480, 180, 2.2);
  /* el emblema de A.G.U.A. sobre la pantalla: una gota con un pato dentro */
  const S = spr([-160, -40, 160, 40], 3), g = S.g; g.fillStyle = 'rgb(232,226,200)'; g.font = '700 46px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A . G . U . A .', 20, 4);
  g.fillStyle = 'rgb(232,226,200)'; g.beginPath(); g.moveTo(-142, -30); g.bezierCurveTo(-120, 0, -118, 26, -142, 30); g.bezierCurveTo(-166, 26, -164, 0, -142, -30); g.fill(); g.fillStyle = 'rgb(104,156,146)'; g.beginPath(); g.ellipse(-142, 14, 9, 6, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(-136, 6, 4, 0, TAU); g.fill();
  CUX.logo = S;
}
/* la pantalla de misión (se repinta cuando cambia lo que enseña): 'logo', 'mapa', 'grises', 'beige', 'alerta',
   o una función (g, w, h, t) que pinta lo que quiera otra película (Solo se nada dos veces) */
function cuScreen(t, mode) {
  const T = CUX.scr, g = T.g, w = T.w, h = T.h; g.save(); g.setTransform(T.d, 0, 0, T.d, 0, 0);
  g.fillStyle = 'rgb(10,24,30)'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(80,220,200,.12)'; g.lineWidth = .6; for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (typeof mode === 'function') mode(g, w, h, t);
  else if (mode === 'mapa') {   /* Almagre desde arriba: calles, el parque, el estanque; puntos grises que se encienden */
    g.strokeStyle = 'rgba(120,230,210,.7)'; g.lineWidth = 2; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(20, 20 + i * 24); g.lineTo(w - 20, 26 + i * 22); g.stroke(); } for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(30 + i * 52, 10); g.lineTo(40 + i * 50, h - 10); g.stroke(); }
    g.fillStyle = 'rgba(80,200,120,.35)'; g.fillRect(290, 30, 140, 80); g.fillStyle = 'rgba(80,170,240,.55)'; g.beginPath(); g.ellipse(360, 72, 48, 22, 0, 0, TAU); g.fill();
    for (let i = 0; i < 12; i++) { const k = clamp((t - SC2.MAP - i * .25) / .3); if (k <= 0) continue; const x = 40 + hsh(i, 1) * (w - 80), y = 20 + hsh(i, 2) * (h - 40); g.fillStyle = `rgba(200,200,196,${k})`; g.fillRect(x - 5, y - 5, 10, 10); g.strokeStyle = `rgba(255,90,80,${k * (.5 + .5 * Math.sin(t * 6 + i))})`; g.lineWidth = 2; g.strokeRect(x - 9, y - 9, 18, 18); }
    g.fillStyle = 'rgb(255,110,90)'; g.font = '700 18px "Space Mono", monospace'; g.fillText('VECINOS DESAPARECIDOS: ' + Math.min(12, Math.max(0, Math.floor((t - SC2.MAP) / .25) + 1)), w / 2, h - 14);
  } else if (mode === 'grises') {   /* las «pruebas»: tres vecinos convertidos en objetos */
    ['anselmo', 'mateo', 'ines'].forEach((id, i) => { const P = plasticCanvas(id, {}), s = 70 / P.c.height * 1.6; g.drawImage(P.c, 70 + i * 150 - P.c.width * s / 2, 150 - P.c.height * s, P.c.width * s, P.c.height * s); g.fillStyle = 'rgb(160,220,210)'; g.font = '700 13px "Space Mono", monospace'; g.fillText(ELENCO[id].nombre.split(' ')[0].toUpperCase(), 70 + i * 150, 166); });
    g.fillStyle = 'rgb(255,110,90)'; g.font = '700 16px "Space Mono", monospace'; g.fillText('ESTADO: INANIMADO · COLOR: GRIS', w / 2, 16);
  } else if (mode === 'beige') {   /* la ficha del sospechoso */
    const c = elencoCanvas('beige', { angry: true }), s = 4.2; g.imageSmoothingEnabled = false; g.drawImage(c, 40, 10, c.width * s, c.height * s);
    g.textAlign = 'left'; g.fillStyle = 'rgb(255,110,90)'; g.font = '700 26px "Bebas Neue", sans-serif'; g.fillText('SOSPECHOSO: DOCTOR BEIGE', 180, 34);
    g.fillStyle = 'rgb(170,230,220)'; g.font = '700 13px "Space Mono", monospace'; ['Archivador de 3 cajones', 'Dueño de Sinergia S.A.', 'Base: la Isla Gris', 'Mascota: Grapita (grapadora)', 'Peligrosidad: MUY ABURRIDO'].forEach((s_, i) => g.fillText(s_, 180, 62 + i * 22));
  } else if (mode === 'alerta') { const on = Math.floor(t * 3) % 2; g.fillStyle = on ? 'rgb(120,20,24)' : 'rgb(40,10,12)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(255,220,200)'; g.font = '700 54px "Bebas Neue", sans-serif'; g.fillText('MISIÓN: SINERGIA', w / 2, h / 2); }
  else { g.drawImage(CUX.logo.c, w / 2 - 150, h / 2 - 38, 300, 76); g.fillStyle = 'rgba(160,230,220,.6)'; g.font = '700 12px "Space Mono", monospace'; g.fillText('AGENCIA GUBERNAMENTAL DE URGENCIAS ACUÁTICAS', w / 2, h - 22); }
  /* líneas de barrido del monitor */
  g.fillStyle = 'rgba(0,0,0,.18)'; for (let y = (t * 30) % 4; y < h; y += 4) g.fillRect(0, y, w, 1.2);
  g.restore();
}
/* el marco hondo de la pantalla: el vidrio va metido 10 cm; el bastidor de delante, las cuatro jambas (solo las que la cámara ve),
   el reflejo del cristal, los pilotos de abajo y la placa */
function cuMarco(t, alerta) {
  const S = CU.SCR, ZB = CU.ZB, zf = ZB - 14, zs = ZB - 4, m = 14, F = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  const dark = [26, 32, 36], mid = [46, 56, 60];
  F([[S.x0 - m, S.y0 - m, zf], [S.x1 + m, S.y0 - m, zf], [S.x1 + m, S.y0, zf], [S.x0 - m, S.y0, zf]], mid); F([[S.x0 - m, S.y1, zf], [S.x1 + m, S.y1, zf], [S.x1 + m, S.y1 + m, zf], [S.x0 - m, S.y1 + m, zf]], dark);
  F([[S.x0 - m, S.y0, zf], [S.x0, S.y0, zf], [S.x0, S.y1, zf], [S.x0 - m, S.y1, zf]], [38, 46, 50]); F([[S.x1, S.y0, zf], [S.x1 + m, S.y0, zf], [S.x1 + m, S.y1, zf], [S.x1, S.y1, zf]], [38, 46, 50]);
  /* el canto exterior del bastidor (hacia la pared) y las jambas del hueco */
  F([[S.x0 - m, S.y0 - m, zf], [S.x1 + m, S.y0 - m, zf], [S.x1 + m, S.y0 - m, ZB], [S.x0 - m, S.y0 - m, ZB]], [20, 26, 28]);
  if (CAM.y > S.y0) F([[S.x0, S.y0, zf], [S.x1, S.y0, zf], [S.x1, S.y0, zs], [S.x0, S.y0, zs]], [12, 16, 18]);
  if (CAM.y < S.y1) F([[S.x0, S.y1, zf], [S.x1, S.y1, zf], [S.x1, S.y1, zs], [S.x0, S.y1, zs]], [40, 50, 54]);
  if (CAM.x > S.x0) F([[S.x0, S.y0, zf], [S.x0, S.y0, zs], [S.x0, S.y1, zs], [S.x0, S.y1, zf]], [18, 24, 26]);
  if (CAM.x < S.x1) F([[S.x1, S.y0, zf], [S.x1, S.y0, zs], [S.x1, S.y1, zs], [S.x1, S.y1, zf]], [30, 38, 42]);
  /* el vidrio */
  vplane(CUX.scr, [S.x0, zs], [S.x1, zs], S.y0, S.y1);
  reflejoVidrio([[S.x0, S.y0, zs - .3], [S.x1, S.y0, zs - .3], [S.x1, S.y1, zs - .3], [S.x0, S.y1, zs - .3]], { sky: [160, 210, 210], a: .3, band: .26 });
  { const c = PJ((S.x0 + S.x1) / 2, (S.y0 + S.y1) / 2, zs); LGT(c[0], c[1], 380 * PS(ZB), alerta ? '255,80,70' : '90,220,210', .45); }
  /* los pilotos (verde fijo, ámbar que respira, rojo de alerta) y la placa */
  const s = PS(zf); for (let i = 0; i < 6; i++) { const p = PJ(S.x0 + 14 + i * 12, S.y1 + 7, zf - .2), on = i < 3 ? 1 : i < 5 ? parpadeo(t, i + 3, 'bombilla') : (alerta ? (Math.floor(t * 4) % 2) : .15), col = i < 3 ? [90, 230, 150] : i < 5 ? [250, 200, 90] : [255, 80, 70]; ctx.fillStyle = cssc(mixc([30, 36, 40], col, on)); ctx.beginPath(); ctx.arc(p[0], p[1], 2.2 * s, 0, TAU); ctx.fill(); if (on > .5) LGF(p[0], p[1], 9 * s, col.join(','), .4 * on); }
  { const p = PJ(S.x1 - 118, S.y1 + 2, zf - .2); ctx.fillStyle = 'rgb(196,186,150)'; ctx.fillRect(p[0], p[1], 112 * s, 9 * s); ctx.fillStyle = 'rgb(40,46,50)'; ctx.font = `${Math.max(4, 6.5 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PANTALLA DE MISIÓN · NO APAGAR', p[0] + 56 * s, p[1] + 4.6 * s); ctx.textBaseline = 'alphabetic'; }
}
/* ojo de buey: el agua viva del estanque detrás (rayos que bajan, algas que se mecen, peces con cola, burbujas), el vidrio metido en su aro
   de latón con volumen y tornillos, y la cáustica que tiembla en la pared alrededor */
function porthole(x, y, z, r, t) {
  if (z - CAM.z < 14) return; const c = PJ(x, y, z), R = r * PS(z), s = PS(z);
  ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.clip();
  const g = ctx.createLinearGradient(0, c[1] - R, 0, c[1] + R); g.addColorStop(0, 'rgb(110,206,200)'); g.addColorStop(.5, 'rgb(40,130,140)'); g.addColorStop(1, 'rgb(10,48,66)'); ctx.fillStyle = g; ctx.fillRect(c[0] - R, c[1] - R, 2 * R, 2 * R);
  ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 5; i++) { const u = (hsh(i, 2) + t * .025 * (1 + i % 2)) % 1, xx = c[0] - R + u * 2 * R, w = R * (.06 + hsh(i, 3) * .08), a = .14 + .1 * Math.sin(t * 1.3 + i * 2), lg = ctx.createLinearGradient(0, c[1] - R, 0, c[1] + R * .6); lg.addColorStop(0, `rgba(220,255,240,${a})`); lg.addColorStop(1, 'rgba(220,255,240,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(xx, c[1] - R); ctx.lineTo(xx + w, c[1] - R); ctx.lineTo(xx + w - R * .35, c[1] + R); ctx.lineTo(xx - R * .35, c[1] + R); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over'; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const bx = c[0] - R * .8 + hsh(i, x) * 1.6 * R, hgt = R * (.5 + hsh(i, 9) * .6), sw = Math.sin(t * .9 + i * 1.3) * R * .12; ctx.strokeStyle = `rgba(20,70,60,${.55 + hsh(i, 4) * .3})`; ctx.lineWidth = Math.max(1, R * .05); ctx.beginPath(); ctx.moveTo(bx, c[1] + R); ctx.quadraticCurveTo(bx + sw * .5, c[1] + R - hgt * .55, bx + sw, c[1] + R - hgt); ctx.stroke(); }
  for (let i = 0; i < 3; i++) { const sp = 14 + i * 6, fx = c[0] + ((((t * sp + i * 50) * s % (2.6 * R)) + 2.6 * R) % (2.6 * R)) - 1.3 * R, fy = c[1] + (hsh(i, x) - .5) * R * 1.2 + Math.sin(t * 2 + i) * R * .06, fs = R * (.16 + .06 * i), wag = Math.sin(t * 9 + i) * fs * .3;
    ctx.fillStyle = ['rgb(250,160,70)', 'rgb(240,220,90)', 'rgb(250,120,110)'][i]; ctx.beginPath(); ctx.ellipse(fx, fy, fs, fs * .5, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx - fs * .9, fy); ctx.lineTo(fx - fs * 1.5, fy - fs * .5 + wag); ctx.lineTo(fx - fs * 1.5, fy + fs * .5 + wag); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(fx + fs * .1, fy + fs * .15, fs * .5, fs * .18, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#1a1a22'; ctx.beginPath(); ctx.arc(fx + fs * .6, fy - fs * .1, Math.max(.6, fs * .08), 0, TAU); ctx.fill(); }
  for (let i = 0; i < 8; i++) { const ph = (t * .4 + i / 8) % 1, bx = c[0] + (hsh(i, 7) - .5) * R * 1.4 + Math.sin(t * 3 + i) * 2 * s, by = c[1] + R - ph * 2.2 * R, br = R * .04 * (1 + hsh(i, 8)); ctx.strokeStyle = 'rgba(230,250,250,.7)'; ctx.lineWidth = Math.max(.6, br * .4); ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(bx - br * .3, by - br * .3, br * .3, 0, TAU); ctx.fill(); }
  { const v = ctx.createRadialGradient(c[0], c[1], R * .7, c[0], c[1], R); v.addColorStop(0, 'rgba(0,10,14,0)'); v.addColorStop(1, 'rgba(0,10,14,.55)'); ctx.fillStyle = v; ctx.fillRect(c[0] - R, c[1] - R, 2 * R, 2 * R); }
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = Math.max(1, R * .06); ctx.beginPath(); ctx.arc(c[0], c[1], R * .8, PI * 1.15, PI * 1.55); ctx.stroke();
  ctx.restore();
  const rw = Math.max(2, R * .16);
  ctx.strokeStyle = 'rgb(90,66,30)'; ctx.lineWidth = rw + Math.max(1, R * .04); ctx.beginPath(); ctx.arc(c[0], c[1], R + rw * .5, 0, TAU); ctx.stroke();
  { const lg = ctx.createLinearGradient(c[0] - R, c[1] - R, c[0] + R, c[1] + R); lg.addColorStop(0, 'rgb(236,204,120)'); lg.addColorStop(.45, 'rgb(190,146,66)'); lg.addColorStop(1, 'rgb(120,88,40)'); ctx.strokeStyle = lg; ctx.lineWidth = rw; ctx.beginPath(); ctx.arc(c[0], c[1], R + rw * .5, 0, TAU); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,240,200,.45)'; ctx.lineWidth = Math.max(.6, rw * .18); ctx.beginPath(); ctx.arc(c[0], c[1], R + rw * .2, PI * 1.1, PI * 1.7); ctx.stroke();
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + PI / 8, bx = c[0] + Math.cos(a) * (R + rw * .5), by = c[1] + Math.sin(a) * (R + rw * .5), br = Math.max(.8, R * .045); ctx.fillStyle = 'rgb(110,80,36)'; ctx.beginPath(); ctx.arc(bx + br * .3, by + br * .3, br, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(224,196,120)'; ctx.beginPath(); ctx.arc(bx, by, br * .8, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(80,60,30)'; ctx.fillRect(bx - br * .6, by - br * .15, br * 1.2, br * .3); }
  LGT(c[0], c[1], R * 2.4, '90,220,220', .35);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 3; i++) { const ph = (t * .35 + i / 3) % 1, rr = R * (1.2 + ph * .9); ctx.strokeStyle = `rgba(120,230,220,${.16 * (1 - ph)})`; ctx.lineWidth = Math.max(1, R * .05 * (1 - ph * .5)); ctx.beginPath(); ctx.ellipse(c[0], c[1] + R * .3 * ph, rr, rr * .75, 0, 0, TAU); ctx.stroke(); } ctx.restore();
}
/* tubería horizontal de cobre con verdín (cil3), sus abrazaderas al techo, las bridas de latón y una gotera entera (goteraCae) */
function cuPipe(x0, x1, y, z, r, t, seed) {
  if (z - CAM.z < 14) return;
  cil3([x0, y, z], [x1, y, z], r, [92, 128, 112], { shine: .7 });
  for (let x = x0 + 80; x < x1; x += 200) { cil3([x, CU.Y0, z], [x, y - r + 1, z], 2.2, [50, 62, 60], { shine: .4 }); cil3([x - 4, y, z], [x + 4, y, z], r + 2.5, [60, 76, 70], { shine: .5 }); }
  for (let x = x0 + 180; x < x1; x += 400) cil3([x - 5, y, z], [x + 5, y, z], r + 3.5, [150, 118, 62], { shine: .8 });
  const dx = cuDripX(x0, x1, seed), p = PJ(dx, y + r, z), s = PS(z); ctx.fillStyle = 'rgba(60,130,100,.4)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 2 * s, 6 * s, 3 * s, 0, 0, TAU); ctx.fill();
  goteraCae(t, dx, y + r, 0, z, 2.6, seed * 1.7, { col: [200, 230, 232] });
}
/* el ascensor de burbuja: tubo de vidrio con anillos de latón (la parte de atrás y la de delante por separado); t para las burbujas */
function cuTube(front, t = 0) {
  const T = CU.TUBE, R_ = T.r, zc = front ? T.z - R_ : T.z + R_, s = PS(zc), top = CU.Y0, a = PJ(T.x - R_, top, zc), b = PJ(T.x + R_, 0, zc), w = b[0] - a[0], h = b[1] - a[1];
  if (!front) {
    /* la base de latón en el suelo (anillo) y su sombra; la mitad de atrás del vidrio y las burbujas que suben detrás de quien baja */
    sombraContacto(T.x - R_, T.x + R_, T.z - R_, T.z + R_, { round: true, r: 12, a: .35 });
    { const ring = (rr, yy) => Array.from({ length: 24 }, (_, i) => { const an = i / 24 * TAU; return [T.x + Math.cos(an) * rr, yy, T.z + Math.sin(an) * rr]; }), O = poly3(ring(R_ + 9, -.4)), I = poly3(ring(R_ + 1, -.6)); if (O) { ctx.fillStyle = 'rgb(160,124,56)'; ctx.fill(O); } if (I) { ctx.fillStyle = 'rgb(70,96,96)'; ctx.fill(I); } }
    const g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, 'rgba(120,200,200,.34)'); g.addColorStop(.5, 'rgba(150,222,222,.14)'); g.addColorStop(1, 'rgba(120,200,200,.34)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, h);
    ctx.fillStyle = 'rgba(230,250,250,.5)'; for (let i = 0; i < 9; i++) { const ph = (t * .22 + hsh(i, 5)) % 1, bx = T.x + (hsh(i, 6) - .5) * R_ * 1.3 + Math.sin(t * 2 + i) * 3, p = PJ(bx, ph * top, zc), br = (1.2 + hsh(i, 7) * 2) * s; ctx.beginPath(); ctx.arc(p[0], p[1], br, 0, TAU); ctx.fill(); }
    return;
  }
  const g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, 'rgba(200,240,240,.4)'); g.addColorStop(.12, 'rgba(200,240,240,.1)'); g.addColorStop(.5, 'rgba(220,250,250,.05)'); g.addColorStop(.88, 'rgba(200,240,240,.1)'); g.addColorStop(1, 'rgba(200,240,240,.4)'); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, h);
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(a[0] + w * .17, a[1], w * .06, h); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(a[0] + w * .26, a[1], w * .02, h);
  for (const u of [.04, .96]) { ctx.fillStyle = 'rgba(120,170,170,.5)'; ctx.fillRect(a[0] + w * u - .6 * s, a[1], 1.2 * s, h); }
  for (const [y, hh] of [[top + 2, 12], [-12, 12]]) { const p = PJ(T.x - R_ - 4, y, zc), q = PJ(T.x + R_ + 4, y + hh, zc), lg = ctx.createLinearGradient(0, p[1], 0, q[1]); lg.addColorStop(0, 'rgb(226,190,110)'); lg.addColorStop(.5, 'rgb(186,146,70)'); lg.addColorStop(1, 'rgb(110,80,36)'); ctx.fillStyle = lg; ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); ctx.fillStyle = 'rgba(255,240,200,.4)'; ctx.fillRect(p[0], p[1] + 1.5 * s, q[0] - p[0], 1.2 * s); ctx.fillStyle = 'rgba(40,30,10,.35)'; ctx.fillRect(p[0], q[1] - 1.2 * s, q[0] - p[0], 1.2 * s); }
  { const c = PJ(T.x, top + 2, zc); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(a[0] + w * .1, c[1] + 12 * s, w * .8, 1.5 * s); }
}
/* la campana de esmalte verde (la del laboratorio y las tres del techo): cuerpo con brillo lateral, ribete de latón, la boca encendida y la bombilla.
   c = la boca en pantalla, s = escala, ang = inclinación (se mece), luz = color de la luz, k = encendida 0…1 */
function cuCampanaDib(c, s, ang, luz, k = 1) {
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(-ang);
  const P = new Path2D(); P.moveTo(-8 * s, 0); P.lineTo(8 * s, 0); P.bezierCurveTo(10 * s, 8 * s, 18 * s, 12 * s, 24 * s, 19 * s); P.lineTo(-24 * s, 19 * s); P.bezierCurveTo(-18 * s, 12 * s, -10 * s, 8 * s, -8 * s, 0); P.closePath();
  const g = ctx.createLinearGradient(-24 * s, 0, 24 * s, 0); g.addColorStop(0, 'rgb(28,52,50)'); g.addColorStop(.3, 'rgb(78,120,114)'); g.addColorStop(.55, 'rgb(46,82,78)'); g.addColorStop(1, 'rgb(20,40,40)'); ctx.fillStyle = g; ctx.fill(P);
  ctx.fillStyle = 'rgb(200,170,90)'; ctx.fillRect(-24 * s, 18 * s, 48 * s, 2 * s);
  ctx.fillStyle = cssc(mixc([90, 100, 96], mixc(luz, [255, 255, 255], .4), k)); ctx.beginPath(); ctx.ellipse(0, 19.5 * s, 22 * s, 5 * s, 0, 0, TAU); ctx.fill(); if (k > .05) { ctx.fillStyle = cssc([255, 255, 255], .9 * k); ctx.beginPath(); ctx.ellipse(0, 17.5 * s, 7 * s, 4 * s, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
/* el charco de luz de una lámpara en el suelo (una elipse en pantalla con su degradado, solo si cae en el cuadro: cada charco es un relleno grande)
   y su brillo; registra el volumen (VOLS) para el polvo. L como en conoLuz: {x, y, z, r0, rf, yf, col, k, vol, glow} */
function cuCharco(L) {
  const k = L.k ?? 1; if (k < .01 || L.z - CAM.z < 20) return; VOLS.push(L);
  const yf = L.yf ?? 0, c = PJ(L.x, yf - .3, L.z), s = PS(L.z), rx = L.rf * s * 1.1, ry = rx * clamp(Math.abs(yf - CAM.y) / Math.max(60, L.z - CAM.z) * 1.05, .06, 1), b = PJ(L.x, L.y + 6, L.z);
  LGT(b[0], b[1], (L.glow ?? 100) * s, L.col.join(','), .45 * k); LGT(c[0], c[1], L.rf * 1.2 * s, L.col.join(','), .2 * k);
  if (L.pinta === false || c[0] + rx * .25 < -SW / 2 || c[0] - rx * .25 > SW / 2 || c[1] + ry * .25 < -500 || c[1] - ry * .25 > 500) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, cssc(L.col, .55 * k)); g.addColorStop(.5, cssc(L.col, .24 * k)); g.addColorStop(1, cssc(L.col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore();
}
/* el cono de luz en el aire (una sola capa, después de flush; en los primeros planos no se pinta: queda fuera del cuadro) */
function cuCono(L) {
  const k = (L.k ?? 1) * (L.vol ?? .15), yf = L.yf ?? 0; if (k < .004 || L.z - CAM.z < 30 || CAM.zoom >= 2.2 || !cuEnCuadro(L.x, L.y, yf, L.z, L.rf)) return;
  const ring = (y, R) => Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU; return PJ(L.x + Math.cos(a) * R, y, L.z + Math.sin(a) * R); }), h = hull2(ring(L.y + 2, L.r0).concat(ring(yf, L.rf * .85))), a = PJ(L.x, L.y, L.z), b = PJ(L.x, yf, L.z), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
  g.addColorStop(0, cssc(L.col, k * 1.1)); g.addColorStop(.5, cssc(L.col, k * .4)); g.addColorStop(1, cssc(L.col, 0)); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(pPolys([h])); ctx.restore();
}
/* una de las tres campanas del techo (cuelga de la viga de delante, se mece un poco) */
function cuCampana(t, x, z, k) {
  const y0 = CU.Y0 + 24, y = CU.Y0 + 78, ang = Math.sin(t * 1.1 + x * .01) * .012, top = PJ(x, y0, z), ex = x + Math.sin(ang) * (y - y0), e = PJ(ex, y, z), s = PS(z) * .9;
  ctx.fillStyle = 'rgb(40,56,54)'; ctx.beginPath(); ctx.ellipse(top[0], top[1], 6 * s, 2.2 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(26,28,32)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
  cuCampanaDib(e, s, ang, CU_LUZ, k);
  cuCharco({ x: ex, y: y + 17, z, r0: 20, rf: 200, yf: 0, col: CU_LUZ, k: .8 * k, vol: .07, glow: 80, pinta: false });   /* el charco va horneado en el suelo */
}
/* la lámpara colgante del laboratorio (ang = cuánto se balancea): la campana con su cono de luz, que se mueve con ella */
function cuLamp(t, ang) {
  const L = CU.LAMP, top = PJ(L.x, CU.Y0, L.z), s = PS(L.z), len = L.y - CU.Y0, ex = L.x + Math.sin(ang) * len, ey = CU.Y0 + Math.cos(ang) * len, e = PJ(ex, ey, L.z);
  ctx.fillStyle = 'rgb(40,56,54)'; ctx.beginPath(); ctx.ellipse(top[0], top[1], 7 * s, 2.5 * s, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(26,28,32)'; ctx.lineWidth = Math.max(1, 1.3 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
  cuCampanaDib(e, s, ang, CU_CALIDA, 1);
  cuCharco({ x: ex + Math.tan(ang) * -ey * .6, y: ey + 19, z: L.z, r0: 22, rf: 190 + Math.abs(Math.sin(ang)) * 60, yf: 0, col: CU_CALIDA, k: .7 * clamp(1.6 / CAM.zoom, .5, 1), vol: .18, glow: 100 });
}
/* los artilugios sobre la mesa: el bote de migas, el paraguas, el perchero con la fedora de repuesto (la mesa con sombra, canto y patas de tubo) */
function cuGadgets(t, o = {}) {
  const L = CU.LAB, y = L.top, z = 680;
  sombraContacto(L.x0, L.x1, L.z0, L.z1, { r: 16, a: .45 });
  for (const x of [L.x0 + 12, L.x1 - 12]) for (const zz of [L.z0 + 8, L.z1 - 8]) cil3([x, 0, zz], [x, y + 6, zz], 2.6, [120, 130, 138], { shine: .9 });
  cil3([L.x0 + 12, -14, L.z0 + 8], [L.x1 - 12, -14, L.z0 + 8], 1.4, [100, 108, 116], { shine: .6 });
  box3({ x0: L.x0, x1: L.x1, y0: y, y1: y + 6, z0: L.z0, z1: L.z1 }, { front: [136, 146, 154], top: [196, 204, 210], left: [116, 126, 134], right: [116, 126, 134] });
  { const a = PJ(L.x0, y + .5, L.z0 - .2), b = PJ(L.x1, y + .5, L.z0 - .2); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = Math.max(.6, .8 * PS(L.z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  /* la caja de herramientas roja en el suelo, bajo el extremo izquierdo de la mesa */
  mueble3D({ x0: 236, x1: 282, y0: -20, y1: 0, z0: 662, z1: 690 }, { front: [176, 50, 44], top: [206, 70, 60], left: [140, 40, 36], right: [140, 40, 36] }, { r: 8, a: .4 });
  { const p = PJ(259, -20, 662), s = PS(662); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(p[0] - 8 * s, p[1] - 3 * s, 16 * s, 3 * s); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(p[0] - 22 * s, p[1] + 1 * s, 44 * s, 1 * s); }
  /* el bote de migas (vidrio con migas doradas y etiqueta «¡NO COMER!») */
  if (!o.noJar) { const p = PJ(300, y, z), s = PS(z); ctx.fillStyle = 'rgba(20,40,44,.25)'; ctx.beginPath(); ctx.ellipse(p[0] + 2 * s, p[1] + 1 * s, 14 * s, 4 * s, 0, 0, TAU); ctx.fill();
    const gg = ctx.createLinearGradient(p[0] - 12 * s, 0, p[0] + 12 * s, 0); gg.addColorStop(0, 'rgba(230,250,250,.55)'); gg.addColorStop(.3, 'rgba(210,240,240,.25)'); gg.addColorStop(.7, 'rgba(210,240,240,.3)'); gg.addColorStop(1, 'rgba(230,250,250,.6)'); ctx.fillStyle = gg; ctx.fillRect(p[0] - 12 * s, p[1] - 26 * s, 24 * s, 26 * s);
    ctx.fillStyle = 'rgb(220,170,90)'; for (let i = 0; i < 14; i++) ctx.fillRect(p[0] - 10 * s + hsh(i, 1) * 18 * s, p[1] - (2 + hsh(i, 2) * 14) * s, 3 * s, 2.4 * s); ctx.fillStyle = 'rgb(190,140,70)'; for (let i = 0; i < 8; i++) ctx.fillRect(p[0] - 9 * s + hsh(i, 3) * 16 * s, p[1] - (1 + hsh(i, 4) * 6) * s, 2 * s, 1.6 * s);
    ctx.fillStyle = 'rgb(120,60,50)'; ctx.fillRect(p[0] - 13 * s, p[1] - 30 * s, 26 * s, 5 * s); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(p[0] - 13 * s, p[1] - 30 * s, 26 * s, 1 * s); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(p[0] - 9 * s, p[1] - 24 * s, 2 * s, 20 * s);
    ctx.fillStyle = 'rgb(250,244,220)'; ctx.fillRect(p[0] - 10 * s, p[1] - 18 * s, 20 * s, 7 * s); ctx.fillStyle = 'rgb(200,40,40)'; ctx.font = `700 ${Math.max(4, 4.4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('NO COMER', p[0], p[1] - 13 * s); }
  /* el paraguas rojo, cerrado, apoyado */
  if (!o.noUmb) { const a = PJ(400, y - 2, z), b = PJ(388, y - 62, z), s = PS(z); ctx.fillStyle = 'rgba(20,40,44,.25)'; ctx.beginPath(); ctx.ellipse(a[0] + 3 * s, a[1] + 1 * s, 7 * s, 2.5 * s, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgb(60,40,30)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    const gg = ctx.createLinearGradient(b[0] - 7 * s, 0, b[0] + 7 * s, 0); gg.addColorStop(0, 'rgb(150,36,40)'); gg.addColorStop(.4, 'rgb(214,60,56)'); gg.addColorStop(1, 'rgb(130,30,34)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(b[0], b[1] - 4 * s); ctx.lineTo(b[0] - 7 * s, b[1] + 40 * s); ctx.lineTo(b[0] + 7 * s, b[1] + 40 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,20,20,.5)'; ctx.lineWidth = Math.max(.6, .7 * s); for (const k of [-.5, 0, .5]) { ctx.beginPath(); ctx.moveTo(b[0], b[1] - 2 * s); ctx.lineTo(b[0] + k * 6 * s, b[1] + 40 * s); ctx.stroke(); } ctx.strokeStyle = 'rgb(60,40,30)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.arc(a[0] + 4 * s, a[1] - 2 * s, 4 * s, PI, 0); ctx.stroke(); }
  /* la fedora de repuesto en su soporte */
  { const p = PJ(500, y, z), s = PS(z); ctx.fillStyle = 'rgba(20,40,44,.25)'; ctx.beginPath(); ctx.ellipse(p[0] + 2 * s, p[1] + 1 * s, 8 * s, 2.5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(50,52,58)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * s, 2.5 * s, 0, 0, TAU); ctx.fill();
    cil3([500, y, z], [500, y - 30, z], 1.5, [70, 72, 80], { shine: .8 }); ctx.fillStyle = 'rgb(74,64,60)'; ctx.fillRect(p[0] - 14 * s, p[1] - 33 * s, 28 * s, 4 * s); ctx.fillRect(p[0] - 8 * s, p[1] - 42 * s, 16 * s, 9 * s); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(p[0] - 7 * s, p[1] - 41 * s, 4 * s, 7 * s); ctx.fillStyle = 'rgb(28,24,28)'; ctx.fillRect(p[0] - 8 * s, p[1] - 36 * s, 16 * s, 3 * s); }
  /* los tarros pequeños pegados al borde de atrás (no estorban a lo que otras películas ponen en la mesa) */
  for (let i = 0; i < 4; i++) { const x = 334 + i * 16, zz = L.z1 - 8, s = PS(zz), p = PJ(x, y, zz), col = [[120, 190, 210], [220, 170, 80], [190, 90, 100], [120, 200, 140]][i], hh = 8 + hsh(i, 2) * 6; ctx.fillStyle = cssc(col, .75); ctx.fillRect(p[0] - 3 * s, p[1] - hh * s, 6 * s, hh * s); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(p[0] - 2.4 * s, p[1] - hh * s + 1 * s, 1 * s, hh * s - 2 * s); ctx.fillStyle = 'rgb(60,62,68)'; ctx.fillRect(p[0] - 3.4 * s, p[1] - hh * s - 2 * s, 6.8 * s, 2 * s); }
}
/* lo que cuenta quién vive ahí: el archivador y la fregona del rincón izquierdo del fondo, la estantería de tarros del laboratorio */
function cuArchivador(t) {
  const B = { x0: -606, x1: -546, y0: -128, y1: 0, z0: 858, z1: 898 }, s = PS(B.z0);
  mueble3D(B, { front: [86, 118, 114], top: [116, 150, 144], right: [70, 98, 94] }, { r: 10, a: .4 });
  for (let k = 0; k < 3; k++) { const yy = B.y0 + 10 + k * 40, a = PJ(B.x0 + 4, yy, B.z0 - .3), b = PJ(B.x1 - 4, yy + 32, B.z0 - .3); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 1 * s); ctx.fillStyle = 'rgb(200,170,90)'; const c = PJ(B.x0 + 30, yy + 16, B.z0 - .5); ctx.fillRect(c[0] - 6 * s, c[1] - 1.5 * s, 12 * s, 3 * s); ctx.fillStyle = 'rgb(236,230,210)'; ctx.fillRect(c[0] - 12 * s, c[1] - 9 * s, 14 * s, 5 * s); }
  /* carpetas encima y el cubo con la fregona apoyada en la pared */
  box3({ x0: B.x0 + 6, x1: B.x1 - 10, y0: B.y0 - 7, y1: B.y0, z0: B.z0 + 6, z1: B.z1 - 6 }, { front: [214, 196, 150], top: [230, 216, 176], right: [180, 160, 120] });
  box3({ x0: B.x0 + 12, x1: B.x1 - 20, y0: B.y0 - 12, y1: B.y0 - 7, z0: B.z0 + 10, z1: B.z1 - 10 }, { front: [120, 150, 190], top: [150, 180, 214], right: [96, 120, 160] });
  sombraContacto(-548, -512, 826, 862, { round: true, r: 8, a: .4 });
  cil3([-530, 0, 844], [-530, -27, 844], 13.5, [128, 138, 144], { shine: .8 }); cil3([-530, -24, 844], [-530, -28, 844], 14.5, [150, 160, 166], { shine: .8 });
  cil3([-536, 0, 856], [-554, -150, 894], 1.6, [150, 120, 80], { shine: .6 });
  { const p = PJ(-530, -27, 844), q = PJ(-536, -1, 856); ctx.fillStyle = 'rgb(200,196,180)'; ctx.beginPath(); ctx.moveTo(q[0] - 7 * s, q[1]); ctx.lineTo(q[0] + 7 * s, q[1]); ctx.lineTo(q[0] + 3 * s, q[1] - 12 * s); ctx.lineTo(q[0] - 3 * s, q[1] - 12 * s); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 14 * s, 4 * s, 0, 0, TAU); ctx.fill(); }
}
function cuEstante(t) {
  const x0 = 556, x1 = 612, z0 = 792, z1 = 898, ys = [-62, -122, -182], top = -200, col = [80, 104, 102];
  sombraContacto(x0, x1, z0, z1, { r: 12, a: .4 });
  for (const [x, z] of [[x0 + 3, z0 + 3], [x1 - 3, z0 + 3], [x0 + 3, z1 - 3], [x1 - 3, z1 - 3]]) cil3([x, 0, z], [x, top, z], 1.8, col, { shine: .6 });
  for (const y of ys.concat([top])) box3({ x0, x1, y0: y, y1: y + 3, z0, z1 }, { front: shc(col, .1), top: shc(col, .3), left: shc(col, -.1) });
  /* tarros de vidrio con sus líquidos, una caja de cartón y la placa de PELIGRO */
  const s = PS(z0); let i = 0;
  for (const y of ys) for (let z = z0 + 14; z < z1 - 10; z += 24) { const h = hsh(i, 1), col2 = [[120, 190, 210], [230, 180, 70], [200, 90, 100], [120, 200, 140], [180, 140, 220]][i % 5], hh = 14 + h * 14, x = x0 + 16 + hsh(i, 2) * 22, p = PJ(x, y, z), ss = PS(z); i++;
    if (y === ys[1] && z > z0 + 50) { if (z < z0 + 70) box3({ x0: x0 + 6, x1: x1 - 6, y0: y - 26, y1: y, z0: z - 10, z1: z + 34 }, { front: [186, 146, 96], top: [206, 166, 112], left: [160, 120, 76] }); continue; }
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(p[0] + 1.5 * ss, p[1] + .5 * ss, 6 * ss, 2 * ss, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(220,240,240,.3)'; ctx.fillRect(p[0] - 5 * ss, p[1] - hh * ss, 10 * ss, hh * ss); ctx.fillStyle = cssc(col2, .7); ctx.fillRect(p[0] - 4.4 * ss, p[1] - hh * ss * (.35 + h * .4), 8.8 * ss, hh * ss * (.35 + h * .4) - .6 * ss);
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(p[0] - 3.6 * ss, p[1] - hh * ss + 1.2 * ss, 1.2 * ss, hh * ss - 3 * ss); ctx.fillStyle = 'rgb(70,72,78)'; ctx.fillRect(p[0] - 5.4 * ss, p[1] - hh * ss - 2.2 * ss, 10.8 * ss, 2.4 * ss); if (h < .5) { ctx.fillStyle = 'rgb(240,234,210)'; ctx.fillRect(p[0] - 4 * ss, p[1] - hh * ss * .55, 8 * ss, 3.5 * ss); } }
  { const P = poly3([[CU.X1 - .5, -244, z0 + 10], [CU.X1 - .5, -244, z1 - 10], [CU.X1 - .5, -210, z1 - 10], [CU.X1 - .5, -210, z0 + 10]]); if (P) { ctx.fillStyle = 'rgb(224,196,60)'; ctx.fill(P); ctx.strokeStyle = 'rgb(30,30,30)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.stroke(P); const c = PJ(CU.X1 - 1, -227, (z0 + z1) / 2); ctx.fillStyle = 'rgb(30,30,30)'; ctx.font = `${Math.max(4, 11 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(.42, 1); ctx.fillText('MIGAS · PELIGRO', 0, 0); ctx.restore(); ctx.textBaseline = 'alphabetic'; } }
}
/* ¿se ve en el cuadro (con margen) lo que va de (x − rx, y0) a (x + rx, y1) a profundidad z? y ¿se ve el charco de luz de una lámpara en el suelo?
   (las lámparas que quedan fuera del plano no se dibujan: cada charco es un relleno de pantalla entera en los primeros planos) */
function cuEnCuadro(x, y0, y1, z, rx = 0, m = 60) { if (z - CAM.z < 12) return false; const a = PJ(x - rx, y0, z), b = PJ(x + rx, y1, z); return !(Math.max(a[0], b[0]) < -SW / 2 - m || Math.min(a[0], b[0]) > SW / 2 + m || Math.max(a[1], b[1]) < -500 - m || Math.min(a[1], b[1]) > 500 + m); }
function cuCharcoVisible(x, z, rf) { if (z - CAM.z < 20) return false; const c = PJ(x, -.3, z), rx = rf * PS(z) * 1.1, ry = rx * clamp(Math.abs(CAM.y) / Math.max(60, z - CAM.z) * 1.05, .06, 1); return c[0] + rx * .25 > -SW / 2 && c[0] - rx * .25 < SW / 2 && c[1] + ry * .25 > -500 && c[1] - ry * .25 < 500; }
/* el polvo de la sala: brilla solo dentro de los conos de las lámparas (sin sol: aquí no hay ventana), repartido en tres franjas de la lista */
function cuPolvo(t, B, n, o = {}) {
  const motes = dustAmbient(t, B, n, o.seed ?? 3), k = (B.z1 - B.z0) / 3, bands = [[B.z0 - 50, B.z0 + k], [B.z0 + k, B.z0 + 2 * k], [B.z0 + 2 * k, B.z1 + 50]], dim = o.dim ?? .06, dc = o.dcol || [200, 226, 226];
  for (const [za, zb] of bands) put((za + zb) / 2 + .1, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
    for (const m of motes) { if (m.z < za || m.z >= zb || m.z - CAM.z < 20) continue; const v = VOLS.length ? volIn([m.x, m.y, m.z]) : null, lit = v ? Math.min(1, v.k) : 0, al = dim + lit * (o.bright ?? .7) * (.6 + .4 * Math.sin(t * 3 + m.tw * 30)); if (al < .02) continue; const p = toPx(PJ(m.x, m.y, m.z)), r = Math.max(.6, m.r * PS(m.z) * U * (o.size ?? 1)); ctx.fillStyle = cssc(v && v.k > .15 ? v.col : dc, clamp(al)); ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
    ctx.restore(); T0(); });
}
function drawCuartel(t, o = {}) {
  lightsBegin(); T0();
  const ZB = CU.ZB, S = CU.SCR, mode = o.screen ? o.screen(t) : 'logo', alerta = mode === 'alerta', kz = clamp(1.6 / CAM.zoom, .5, 1);
  hplane(CUX.ceil, CU.X0, CU.X1, CU.ZF, ZB, CU.Y0); hplane(CUX.floor, CU.X0, CU.X1, CU.ZF, ZB, 0);
  /* el reflejo de la pantalla en el suelo (del color de lo que enseña) */
  { const P = poly3([[S.x0 - 40, -.4, ZB], [S.x1 + 40, -.4, ZB], [S.x1 + 90, -.4, ZB - 280], [S.x0 - 90, -.4, ZB - 280]]); if (P) { const a = PJ(0, 0, ZB), b = PJ(0, 0, Math.max(CAM.z + 20, ZB - 280)), g = ctx.createLinearGradient(0, a[1], 0, b[1]), col = alerta ? [255, 90, 70] : [110, 230, 214]; g.addColorStop(0, cssc(col, .2)); g.addColorStop(1, cssc(col, 0)); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } }
  vplane(CUX.wall, [CU.X0, ZB], [CU.X1, ZB], CU.Y0, 0);
  vplane(CUX.wallL, [CU.X0, CU.ZF], [CU.X0, ZB], CU.Y0, 0); vplane(CUX.wallR, [CU.X1, ZB], [CU.X1, CU.ZF], CU.Y0, 0);
  /* el rincón donde las paredes tocan el suelo y el rodapié con volumen */
  rinconSombra([CU.X0, ZB], [CU.X1, ZB], { h: 26, d: 22, a: .32, col: [10, 30, 34] }); rinconSombra([CU.X0, CU.ZF], [CU.X0, ZB], { h: 26, d: 22, a: .3, col: [10, 30, 34] }); rinconSombra([CU.X1, ZB], [CU.X1, CU.ZF], { h: 26, d: 22, a: .3, col: [10, 30, 34] });
  zocalo3D([CU.X0, ZB], [CU.X1, ZB], { h: 8, d: 1.6, col: [44, 72, 70], sombra: false }); zocalo3D([CU.X0, CU.ZF], [CU.X0, ZB], { h: 8, d: 1.6, col: [40, 66, 64], sombra: false }); zocalo3D([CU.X1, ZB], [CU.X1, CU.ZF], { h: 8, d: 1.6, col: [40, 66, 64], sombra: false });
  /* la pantalla, su marco hondo y el emblema encima; los ojos de buey */
  cuScreen(t, mode); cuMarco(t, alerta);
  bill(CUX.logo, (S.x0 + S.x1) / 2, S.y0 - 16, ZB - 2, { k: .5 });
  porthole(-470, -170, ZB - 1, 52, t); porthole(450, -170, ZB - 1, 52, t);
  /* las vigas, las tuberías con sus goteras y las campanas del techo */
  for (const z of CU_VIGAS) put(z + 14, () => box3({ x0: CU.X0, x1: CU.X1, y0: CU.Y0, y1: CU.Y0 + 24, z0: z - 14, z1: z + 14 }, { front: [58, 86, 84], bottom: [42, 64, 62] }));
  for (const [y, z, r, seed] of CU_PIPES) put(z, () => cuPipe(CU.X0, CU.X1, y, z, r, t, seed));
  for (const [x, z] of CU_LAMPS) if (cuEnCuadro(x, CU.Y0, CU.Y0 + 110, z, 200)) put(z - 1, () => cuCampana(t, x, z, kz));
  /* el tubo del ascensor (detrás), el archivador y la estantería del fondo, la mesa del laboratorio, la lámpara */
  put(CU.TUBE.z + CU.TUBE.r, () => cuTube(false, t));
  put(898, () => cuArchivador(t)); put(898, () => cuEstante(t));
  put(CU.LAB.z1, () => cuGadgets(t, o.lab || {}));
  put(CU.LAMP.z, () => cuLamp(t, o.lampAng ? o.lampAng(t) : Math.sin(t * .8) * .03));
  put(CU.TUBE.z - CU.TUBE.r - 1, () => cuTube(true, t));
  cuPolvo(t, { x0: CU.X0 + 40, x1: CU.X1 - 40, y0: CU.Y0 + 30, y1: -10, z0: 300, z1: ZB - 20 }, 140, { dim: .05, bright: .7 });
  if (o.items) o.items(put, t);
  flush();
  /* los conos de luz en el aire */
  for (const L of VOLS) cuCono(L);
  if (o.fx) o.fx(t);
  /* luz general fría y verde de debajo del agua */
  { const p = PJ(0, CU.Y0 + 10, 640); LGT(p[0], p[1] + 120 * PS(640), 520 * PS(640), '200,255,240', .16 * kz); }
  lightsComp(0);
}

/* =====================================================================
   AGUA PASADA v4 · EL ARCHIVO DE A.G.U.A. (de noche, 21:10) Y LA SALA DE INTERROGATORIOS
   Los dos con el estándar de la habitación de Teo y de la Dirección: paredes con perspectiva exacta (vplane, sin dientes),
   luz motivada que entra por una ventana con rejas (SOL: rayas en el suelo, haces en el aire y el polvo que brilla dentro),
   una lámpara con su cono, materiales pintados pieza a pieza y objetos con volumen ordenados en la lista de profundidad.
   EL ARCHIVO · un pasillo largo entre estanterías de madera de 4 m (diez Ramiros) llenas de cajas de expedientes, cada una
   con su etiqueta. A la derecha la estantería se corta (AV.GAP) y deja ver el ventanal enrejado: la luna entra en rayas por el
   suelo y sube por las baldas de la izquierda. Arriba, ventanucos con rejas; dos escaleras móviles con ruedas colgadas de su
   riel; un carrito de expedientes; al fondo, el armario CASOS CERRADOS bajo una bombilla que parpadea.
   Planta (cm, la cámara mira hacia +z):
     · pasillo x −230…230 entre las caras de las estanterías (45 de fondo, contra los muros x ±275), de z 150 a 2420;
       techo y −580 con vigas; estanterías de 400 de alto con 8 baldas y montantes cada 160
     · dos ventanales enrejados en el muro derecho x 275 (z 1170…1450 y 1570…1850, y −500…−110, separados por un pilar), en
       el hueco de la estantería (AV.GAP, z 1120…1900); SOL.win los cubre a los dos y el pilar es un oclusor más
     · las escaleras: izquierda en z 1030, derecha en z 2155 (pie a 108 de la cara, ganchos en el riel a y −388)
     · el carrito en (150, 1190…1270), delante del primer ventanal; el armario CASOS CERRADOS en (0, ZB − 90…ZB − 22) con la bombilla encima
   drawArchivo(t, o): o.drawer (0…1, el cajón del armario se abre), o.items(put, t), o.fx(t), o.moon (0…1 la luna),
     o.lamp (0…1 la bombilla del fondo), o.dyn (oclusores de la luna, p. ej. pxOcc de quien cruza la luz)
   LA SALA DE INTERROGATORIOS · una caja cerrada de hormigón pintado con zócalo de azulejo: la mesa de chapa y dos sillas
   de tubo bajo la lámpara colgada (cono de luz con polvo), el espejo espía y la puerta de hierro en la pared del fondo, la
   rejilla de vapor abajo a la derecha (por donde los saca la Tetera) y un tragaluz enrejado en lo alto de la pared derecha
   por el que entra la luna en rayas.
   Planta: sala x −350…350, z 150…750 (la cámara entra por z ≈ 130), techo y −320; la mesa en x −300…−100, z 590…700;
     la lámpara sobre (−150, 610); la rejilla en x 210…310, y −112…−8 de la pared del fondo; el espejo en x −330…−110;
     la puerta en x −40…100; el tragaluz en la pared derecha (x 350), z 470…660, y −305…−205
   drawInterrogatorio(t, o): o.grate (0…1 la tapa se abre hacia la sala), o.steam (0…1 vapor), o.swing (balanceo de la
     lámpara), o.items(put, t) (lo que va detrás de la pared del fondo, z > 750, solo se ve por el hueco de la rejilla), o.fx(t),
     o.dyn (oclusores de la luna del tragaluz, p. ej. pxOcc de Ramiro y Lina)
   ===================================================================== */
const AV = { X0: -275, X1: 275, AX: 230, ZF: 150, ZB: 2420, Y0: -580, SH: 400, RAIL: -388, GAP: { z0: 1120, z1: 1900 },
  WIN: { x: 275, z0: 1170, z1: 1850, y0: -500, y1: -110 }, PIL: [1450, 1570], LAD: [[-1, 1030], [1, 2155]], BEAMS: [560, 940, 1320, 1700, 2080],
  CLER: { L: [700, 1080, 1460, 1840, 2220], R: [520, 900, 2210] }, CART: { x: 150, z: 1190 } };
/* los dos ventanales (el pilar del medio les quita la luz que le toca) */
const AV_VENT = () => [[AV.WIN.z0, AV.PIL[0]], [AV.PIL[1], AV.WIN.z1]];
const AVX = {};
const AV_LUNA = [168, 198, 255], AV_MAD = { post: [66, 47, 32], edge: [108, 79, 52], top: [132, 100, 66], bot: [44, 32, 22] }, AV_LATON = [184, 146, 74];
const AV_CAJA = [[166, 130, 88], [150, 116, 78], [180, 148, 102], [126, 118, 102], [110, 118, 112], [138, 102, 70], [170, 160, 136]];
const AV_LOMO = [[52, 84, 128], [128, 52, 46], [62, 104, 70], [184, 150, 70], [100, 92, 84], [40, 40, 46], [140, 112, 150]];
function archivoSol() { SOL.win = { ...AV.WIN }; SOL.dir = [-1, .55, .3]; SOL.d = null; SOL.n = 4; SOL.open = .93; SOL.gapTop = 0; SOL.col = AV_LUNA; SOL.k = .75; SOL.amb = [30, 34, 70]; SOL.ambA = 0; SOL.shaft = .13; }
/* montantes (z) de cada lado y los tramos entre ellos (bahías); a la derecha, el hueco del ventanal no tiene estantería */
function avPostes(sx) { const o = [], G = AV.GAP; for (let z = AV.ZF + 160; z < AV.ZB - 20; z += 160) if (sx < 0 || z < G.z0 - 40) o.push(z);
  if (sx > 0) { o.push(G.z0 - 5, G.z1 + 5); for (let z = G.z1 + 170; z < AV.ZB - 20; z += 160) o.push(z); } return o; }
function avBahias(sx) { const P = [AV.ZF, ...avPostes(sx), AV.ZB], o = []; for (let i = 0; i + 1 < P.length; i++) if (!(sx > 0 && P[i] === AV.GAP.z0 - 5)) o.push([P[i], P[i + 1]]); return o; }
/* ---------- pintar una vez ---------- */
/* una caja de archivo de cartón de frente: cantos con luz y sombra, el portaetiquetas de latón con su tarjeta a máquina y el agujero del dedo */
function avCajaTex(g, x, yb, w, h, c, r, code) {
  g.fillStyle = cssc(c); g.fillRect(x, yb - h, w, h);
  const gr = g.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, 'rgba(255,240,210,.10)'); gr.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = gr; g.fillRect(x, yb - h, w, h);
  g.fillStyle = cssc(shc(c, .28)); g.fillRect(x, yb - h, w, 1.2); g.fillStyle = cssc(shc(c, -.38)); g.fillRect(x + w - 1.4, yb - h, 1.4, h); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x + w, yb - h + 1.5, 1.1, h - 1.5);
  for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,40,20' : '255,240,210'},${.05 + r() * .08})`; g.fillRect(x + r() * w * .8, yb - h + r() * h * .8, 2 + r() * 6, 1 + r() * 4); }
  const lw = Math.min(w - 6, 20), lx = x + (w - lw) / 2, ly = yb - h + 5 + r() * 3;
  g.fillStyle = cssc(AV_LATON); g.fillRect(lx - 1, ly - 1, lw + 2, 10); g.fillStyle = 'rgb(234,228,206)'; g.fillRect(lx, ly, lw, 8);
  g.fillStyle = 'rgba(40,36,70,.85)'; g.font = '700 4.2px "Space Mono", monospace'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(code, lx + 1, ly + 4.6); g.fillRect(lx + 1, ly + 5.8, lw * (.4 + r() * .4), .5);
  if (r() < .18) { g.fillStyle = 'rgba(170,40,36,.75)'; g.fillRect(x + 2, yb - h * .45, w - 4, 2.2); }
  g.fillStyle = 'rgba(14,10,8,.85)'; g.beginPath(); g.ellipse(x + w / 2, yb - h * .3, 4, 1.6, 0, 0, TAU); g.fill();
}
/* archivadores de lomo con su etiqueta y el agujero de la anilla (hasta xb) */
function avLomosTex(g, x, yb, n, xb, r) { let xx = x; for (let k = 0; k < n; k++) { const w = 4.5 + r() * 2.5, h = 33 + r() * 6, c = shc(pick3(r, AV_LOMO), (r() - .5) * .15); if (xx + w > xb) break;
  g.fillStyle = cssc(c); g.fillRect(xx, yb - h, w, h); g.fillStyle = cssc(shc(c, .3)); g.fillRect(xx, yb - h, .8, h); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(xx + w - .7, yb - h, .7, h);
  g.fillStyle = 'rgb(226,220,198)'; g.fillRect(xx + w * .16, yb - h + 5, w * .68, 9); g.fillStyle = 'rgba(40,36,60,.7)'; g.fillRect(xx + w * .3, yb - h + 7, w * .4, .6); g.fillRect(xx + w * .3, yb - h + 9.5, w * .4, .6);
  g.fillStyle = 'rgba(10,8,8,.8)'; g.beginPath(); g.arc(xx + w / 2, yb - h * .28, Math.min(1.4, w * .22), 0, TAU); g.fill(); xx += w + .3; } return xx - x; }
/* una pila de carpetas tumbadas */
function avPilaTex(g, x, yb, w, r) { let y = yb; const n = 4 + Math.floor(r() * 9);
  for (let k = 0; k < n && y > yb - 30; k++) { const h = 1.6 + r() * 2.4, dx = (r() - .5) * 3, c = pick3(r, [[214, 196, 150], [200, 176, 120], [120, 140, 170], [226, 220, 204], [170, 120, 100]]);
    g.fillStyle = cssc(c); g.fillRect(x + dx, y - h, w, h); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + dx, y - .45, w, .45); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(x + dx, y - h, w, .4); y -= h; } }
/* la cara de una estantería (x = ±230): cada bahía con sus 8 baldas llenas de cajas, archivadores y pilas, el fondo en sombra,
   la sombra bajo cada balda y alguna telaraña. La textura va de ZF a ZB en el sentido en que se lee desde el pasillo */
function paintEstante(len, seed, sx) {
  const H_ = AV.SH, T = tex(len, H_, 1.2), g = T.g, r = mulberry32(seed), X = z => sx < 0 ? z - AV.ZF : AV.ZB - z;
  g.fillStyle = 'rgb(14,12,12)'; g.fillRect(0, 0, len, H_);
  avBahias(sx).forEach(([za, zb], bi) => { const xa = Math.min(X(za), X(zb)) + 9, xb = Math.max(X(za), X(zb)) - 9, letra = String.fromCharCode(65 + (bi + (sx > 0 ? 13 : 0)) % 26);
    for (let k = 0; k < 8; k++) { const top = k * 50, yb = 44 + k * 50;
      const gr = g.createLinearGradient(0, top, 0, yb); gr.addColorStop(0, 'rgb(8,7,8)'); gr.addColorStop(1, 'rgb(34,28,24)'); g.fillStyle = gr; g.fillRect(xa, top, xb - xa, yb - top);
      let x = xa + 1;
      while (x < xb - 4) { const kind = r(), room = xb - x;
        if (kind < .07) { x += 10 + r() * 26; continue; }
        if (kind < .64) { const w = Math.min(room - 1, 26 + r() * 10); if (w < 14) break; avCajaTex(g, x, yb, w, 31 + r() * 8, shc(pick3(r, AV_CAJA), (r() - .5) * .14), r, `${letra}-${1951 + k * 3 + Math.floor(r() * 3)}`); x += w + .8 + r() * 1.5; }
        else if (kind < .88) x += avLomosTex(g, x, yb, 3 + Math.floor(r() * 6), xb, r) + 1.5;
        else { const w = Math.min(room - 1, 22 + r() * 8); if (w < 12) break; avPilaTex(g, x, yb, w, r); x += w + 2; } }
      const sh = g.createLinearGradient(0, top, 0, top + 14); sh.addColorStop(0, 'rgba(0,0,0,.72)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(xa, top, xb - xa, 14);
      g.fillStyle = 'rgb(92,68,46)'; g.fillRect(xa - 9, yb, xb - xa + 18, 6);
      /* telaraña en la esquina alta de alguna balda */
      if (r() < .16) { const cx = r() < .5 ? xa : xb, s = cx === xa ? 1 : -1; g.strokeStyle = 'rgba(210,214,226,.28)'; g.lineWidth = .35; for (let i = 0; i < 5; i++) { const a = i / 4 * PI / 2; g.beginPath(); g.moveTo(cx, top); g.lineTo(cx + s * Math.cos(a) * 16, top + Math.sin(a) * 16); g.stroke(); } for (const rr of [5, 9, 13]) { g.beginPath(); for (let i = 0; i <= 4; i++) { const a = i / 4 * PI / 2; g.lineTo(cx + s * Math.cos(a) * rr, top + Math.sin(a) * rr); } g.stroke(); } } } });
  for (const z of avPostes(sx)) { g.fillStyle = 'rgb(52,38,26)'; g.fillRect(X(z) - 9, 0, 18, H_); }
  wcTex(g, T.c.width, T.c.height, .2, .2);
  return T; }
/* un ventanuco alto pintado en la textura de un muro: marco de piedra, cristal de noche con su cruz y el reflejo */
function avVentanucoTex(g, x, y, w, h) { g.fillStyle = 'rgb(150,146,136)'; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = 'rgb(96,92,86)'; g.fillRect(x - 5, y + h, w + 10, 5);
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgb(28,40,86)'); gr.addColorStop(1, 'rgb(70,90,150)'); g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(200,220,255,.18)'; g.beginPath(); g.moveTo(x + w * .15, y + h); g.lineTo(x + w * .45, y); g.lineTo(x + w * .6, y); g.lineTo(x + w * .3, y + h); g.fill();
  g.fillStyle = 'rgb(40,40,48)'; g.fillRect(x, y + h / 2 - 1, w, 2); g.fillRect(x + w / 2 - 1, y, 2, h); }
/* el suelo: baldosa de damero gastada (30 cm), cera vieja por el camino del centro y polvo pegado a las estanterías */
function avSuelo() { const w = AV.X1 - AV.X0, h = AV.ZB - AV.ZF, T = tex(w, h, .9), g = T.g, r = mulberry32(907), S = 30, U_ = x => x - AV.X0, V = z => AV.ZB - z;
  g.fillStyle = 'rgb(36,36,40)'; g.fillRect(0, 0, w, h);
  for (let j = 0; j * S < h; j++) for (let i = 0; i * S < w; i++) { const dk = (i + j) % 2 === 0, c = shc(dk ? [58, 62, 72] : [188, 178, 154], (r() - .5) * .1), x = i * S - (U_(0) % S), y = h - (j + 1) * S;
    g.fillStyle = cssc(c); g.fillRect(x + .5, y + .5, S - 1, S - 1);
    const gl = g.createLinearGradient(x, y, x + S, y + S); gl.addColorStop(0, 'rgba(255,250,236,.07)'); gl.addColorStop(1, 'rgba(0,0,0,.1)'); g.fillStyle = gl; g.fillRect(x + .5, y + .5, S - 1, S - 1);
    if (r() < .06) { g.strokeStyle = 'rgba(16,14,12,.55)'; g.lineWidth = .5; g.beginPath(); g.moveTo(x + r() * S, y); g.lineTo(x + S * .5 + (r() - .5) * 8, y + S * .5); g.lineTo(x + r() * S, y + S); g.stroke(); }
    if (r() < .04) { g.fillStyle = 'rgba(20,18,16,.6)'; g.beginPath(); g.arc(x + (r() < .5 ? 2 : S - 2), y + (r() < .5 ? 2 : S - 2), 1.5 + r() * 2.5, 0, TAU); g.fill(); } }
  const gp = g.createLinearGradient(U_(-AV.AX), 0, U_(AV.AX), 0); gp.addColorStop(0, 'rgba(14,12,10,.6)'); gp.addColorStop(.1, 'rgba(14,12,10,0)'); gp.addColorStop(.38, 'rgba(255,244,220,.07)'); gp.addColorStop(.62, 'rgba(255,244,220,.07)'); gp.addColorStop(.9, 'rgba(14,12,10,0)'); gp.addColorStop(1, 'rgba(14,12,10,.6)');
  g.fillStyle = gp; g.fillRect(U_(-AV.AX), 0, 2 * AV.AX, h);
  /* las rodadas de las escaleras a lo largo de las estanterías y rayones */
  for (const sx of [-1, 1]) for (const dz of [-22, 22]) { g.strokeStyle = 'rgba(14,12,10,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(U_(sx * (AV.AX - 108)) + dz * .05, 0); g.lineTo(U_(sx * (AV.AX - 108)) + dz * .05, h); g.stroke(); }
  for (let i = 0; i < 120; i++) { const x = U_(-AV.AX) + r() * 2 * AV.AX, y = r() * h, a = (r() - .5) * .6 + PI / 2, l = 6 + r() * 30; g.strokeStyle = `rgba(${r() < .5 ? '255,250,236' : '20,18,16'},${.05 + r() * .08})`; g.lineWidth = .4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  wcTex(g, T.c.width, T.c.height, .25, .25);
  return T; }
function archivoPaint() {
  const len = AV.ZB - AV.ZF, Hw = -AV.Y0, sombra = [34, 38, 84];
  AVX.shL = paintEstante(len, 901, -1); AVX.shR = paintEstante(len, 902, 1);
  AVX.floor = avSuelo();
  AVX.ceil = matPlaster(AV.X1 - AV.X0, len, { seed: 906, c: [120, 122, 132], cracks: 8, d: .5 });
  /* muros por encima de las estanterías (y −580…−400); el derecho baja hasta el suelo en el hueco del ventanal */
  AVX.wallL = matPlaster(len, -AV.SH - AV.Y0, { seed: 904, c: [140, 140, 150], cracks: 6, d: .9 });
  for (const z of AV.CLER.L) avVentanucoTex(AVX.wallL.g, z - AV.ZF - 45, 30, 90, 104);
  AVX.wallR = matPlaster(len, Hw, { seed: 905, c: [140, 140, 150], cracks: 8, d: .9 });
  { const g = AVX.wallR.g, X = z => AV.ZB - z, Y = y => y - AV.Y0, G = AV.GAP; for (const z of AV.CLER.R) avVentanucoTex(g, X(z) - 45, 30, 90, 104);
    /* en el hueco: zócalo de madera bajo el ventanal y la huella de la estantería que quitaron */
    const zx = X(G.z1), zw = G.z1 - G.z0; g.fillStyle = 'rgb(84,62,42)'; g.fillRect(zx, Y(-90), zw, 90); g.fillStyle = 'rgba(255,230,190,.2)'; g.fillRect(zx, Y(-90), zw, 1.5); for (let x = zx; x < zx + zw; x += 50) { g.fillStyle = 'rgba(20,14,10,.5)'; g.fillRect(x, Y(-90), 1.2, 90); }
    const gs = g.createLinearGradient(0, Y(-AV.SH), 0, Y(-AV.SH) + 30); gs.addColorStop(0, 'rgba(20,16,14,.5)'); gs.addColorStop(1, 'rgba(20,16,14,0)'); g.fillStyle = gs; g.fillRect(zx, Y(-AV.SH), zw, 30); }
  /* la pared del fondo: rótulo pintado, el plano de la red de 1951 enmarcado y zócalo de madera */
  AVX.back = matPlaster(AV.X1 - AV.X0, Hw, { seed: 908, c: [146, 144, 150], cracks: 4 });
  { const g = AVX.back.g, X = x => x - AV.X0, Y = y => y - AV.Y0;
    g.fillStyle = 'rgba(40,46,70,.75)'; g.font = '30px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ARCHIVO GENERAL · A.G.U.A. · 1951', X(0), Y(-540));
    g.fillStyle = 'rgb(70,50,34)'; g.fillRect(X(-170), Y(-480), 340, 180); g.fillStyle = 'rgb(214,204,176)'; g.fillRect(X(-162), Y(-472), 324, 164);
    g.strokeStyle = 'rgba(40,80,140,.75)'; g.lineWidth = 2.2; const rr = mulberry32(911); for (let i = 0; i < 7; i++) { g.beginPath(); let px = X(-150), py = Y(-460 + i * 22); g.moveTo(px, py); for (let k = 0; k < 8; k++) { px += 40; py += (rr() - .5) * 16; g.lineTo(Math.min(px, X(150)), py); } g.stroke(); }
    g.lineWidth = 1; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(X(-150 + i * 36), Y(-466)); g.lineTo(X(-150 + i * 36 + (rr() - .5) * 20), Y(-314)); g.stroke(); }
    g.fillStyle = 'rgba(160,30,30,.8)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(X(-140 + rr() * 280), Y(-460 + rr() * 140), 2.4, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(30,30,40,.8)'; g.font = '700 9px "Space Mono", monospace'; g.fillText('RED DE AGUAS DE ALMAGRE', X(0), Y(-316));
    g.fillStyle = 'rgb(84,62,42)'; g.fillRect(0, Y(-90), AV.X1 - AV.X0, 90); g.fillStyle = 'rgba(255,230,190,.2)'; g.fillRect(0, Y(-90), AV.X1 - AV.X0, 1.5); }
  /* el costado de la estantería que cierra el hueco por el fondo (le da la luna): tablero con la placa de la sección */
  AVX.endp = matWood(AV.X1 - AV.AX, AV.SH, { seed: 909, c: [104, 76, 50], plank: 15 });
  { const g = AVX.endp.g; g.fillStyle = cssc(AV_LATON); g.fillRect(8, 150, 29, 20); g.fillStyle = 'rgb(232,226,204)'; g.fillRect(10, 152, 25, 16); g.fillStyle = 'rgb(50,40,30)'; g.font = '700 7px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('M', 22.5, 157); g.font = '4px "Space Mono", monospace'; g.fillText('1960-75', 22.5, 164); }
  /* fuera del ventanal: cielo de noche con el resplandor de la luna y los tejados de Almagre */
  AVX.sky = tex(1000, 720, .6); { const g = AVX.sky.g, gr = g.createLinearGradient(0, 0, 0, 720); gr.addColorStop(0, 'rgb(10,16,40)'); gr.addColorStop(.7, 'rgb(36,52,100)'); gr.addColorStop(1, 'rgb(60,70,110)'); g.fillStyle = gr; g.fillRect(0, 0, 1000, 720);
    const mg = g.createRadialGradient(900, 60, 4, 900, 60, 460); mg.addColorStop(0, 'rgba(230,240,255,.95)'); mg.addColorStop(.2, 'rgba(170,196,255,.45)'); mg.addColorStop(1, 'rgba(120,150,230,0)'); g.fillStyle = mg; g.fillRect(0, 0, 1000, 720);
    const rr = mulberry32(913); for (let i = 0; i < 130; i++) { g.fillStyle = `rgba(255,255,255,${.3 + rr() * .6})`; g.fillRect(rr() * 1000, rr() * 400, 1.6, 1.6); }
    g.fillStyle = 'rgb(14,16,30)'; let x = 0; while (x < 1000) { const w = 40 + rr() * 70, hh = 60 + rr() * 120; g.fillRect(x, 720 - 140 - hh, w, hh + 140); if (rr() < .5) { g.beginPath(); g.moveTo(x, 720 - 140 - hh); g.lineTo(x + w / 2, 720 - 170 - hh); g.lineTo(x + w, 720 - 140 - hh); g.fill(); } for (let k = 0; k < 3; k++) if (rr() < .4) { g.fillStyle = 'rgba(255,210,140,.7)'; g.fillRect(x + 8 + rr() * (w - 16), 720 - 120 - hh * rr(), 5, 7); g.fillStyle = 'rgb(14,16,30)'; } x += w; } }
  for (const T of [AVX.shL, AVX.shR, AVX.floor, AVX.wallL, AVX.wallR, AVX.back, AVX.endp]) texShade(T, sombra, .5); texShade(AVX.ceil, [20, 22, 46], .66);
  /* el hueco del ventanal se recorta del muro derecho después de sombrear */
  { const g = AVX.wallR.g, W_ = AV.WIN; g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; for (const [z0, z1] of AV_VENT()) g.fillRect(AV.ZB - z1, W_.y0 - AV.Y0, z1 - z0, W_.y1 - W_.y0); g.restore(); }
  /* las sombras de las baldas y de los montantes sobre la cara izquierda (donde puede llegar la luna) */
  AVX.occL = []; for (let k = 0; k < 8; k++) { const y = -AV.SH + 50 + k * 50; AVX.occL.push({ pts: [[-AV.AX, y, AV.ZF], [-AV.AX + 14, y, AV.ZF], [-AV.AX + 14, y, AV.ZB], [-AV.AX, y, AV.ZB]], a: .85, only: ['shL'] }); }
  for (const z of avPostes(-1)) if (z > 1250 && z < 2300) AVX.occL.push({ pts: [[-AV.AX + 18, -AV.SH - 10, z - 4], [-AV.AX + 18, -AV.SH - 10, z + 4], [-AV.AX + 18, 0, z + 4], [-AV.AX + 18, 0, z - 4]], a: .85, only: ['shL'] });
  irPaint();
}
/* ---------- piezas con volumen ---------- */
/* las rejas del ventanal como oclusores de la luna (rayas en el suelo y en las baldas) */
function avBarrasOcc() { const W_ = AV.WIN, o = [], x = W_.x - 2; for (const [z0, z1] of AV_VENT()) for (let z = z0 + 14; z < z1 - 4; z += 14) o.push({ pts: [[x, W_.y0, z - 1.6], [x, W_.y0, z + 1.6], [x, W_.y1, z + 1.6], [x, W_.y1, z - 1.6]], a: .88 });
  o.push({ pts: [[W_.x, W_.y0, AV.PIL[0]], [W_.x, W_.y0, AV.PIL[1]], [W_.x, W_.y1, AV.PIL[1]], [W_.x, W_.y1, AV.PIL[0]]], a: .97 });
  /* el carrito, delante del primer ventanal, también hace sombra */ const C = AV.CART; o.push({ pts: [[C.x + 21, -104, C.z], [C.x + 21, -104, C.z + 80], [C.x + 21, 0, C.z + 80], [C.x + 21, 0, C.z]], a: .55 }); return o; }
/* la luna sobre las piezas pequeñas (cantos de balda, montantes), sin pasar por solOn (que cuesta un búfer por llamada):
   en el plano x = xp y a la altura y, ¿qué tramos de z reciben luz? (vuelve por el rayo hasta los dos ventanales) */
function avLunaZ(xp, y) { const d = SOL.d || (solNorm(), SOL.d), t = (xp - AV.WIN.x) / d[0], yw = y - d[1] * t; if (t <= 0 || yw < AV.WIN.y0 || yw > AV.WIN.y1) return []; return AV_VENT().map(([a, b]) => [a + d[2] * t, b + d[2] * t]); }
function avLuna(pts, a = .22) { const P = poly3(pts); if (!P) return; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = cssc(AV_LUNA, a * SOL.k / .75); ctx.fill(P); ctx.restore(); }
/* un montante: tablón con su canto hacia el pasillo, la escuadra del riel y la placa esmaltada de la sección */
function avPoste(sx, z) { const x0 = sx < 0 ? -AV.AX : AV.AX - 18, x1 = sx < 0 ? -AV.AX + 18 : AV.AX, xi = sx < 0 ? x1 : x0;
  box3({ x0, x1, y0: -AV.SH - 12, y1: 0, z0: z - 4, z1: z + 4 }, { front: shc(AV_MAD.post, .12), left: AV_MAD.edge, right: AV_MAD.edge });
  cil3([xi, AV.RAIL, z], [sx * (AV.AX - 13), AV.RAIL, z], 1.3, shc(AV_LATON, -.2));
  if (PS(z) > .7) { const P = poly3([[xi + sx * -.3, -176, z - 3], [xi + sx * -.3, -176, z + 3], [xi + sx * -.3, -160, z + 3], [xi + sx * -.3, -160, z - 3]]); if (P) { ctx.fillStyle = 'rgb(214,208,190)'; ctx.fill(P); ctx.strokeStyle = 'rgba(40,40,60,.6)'; ctx.lineWidth = Math.max(.5, .8 * PS(z)); ctx.stroke(P); } }
  if (sx < 0 && SOL.on) { const d = SOL.d || (solNorm(), SOL.d), t = (xi - AV.WIN.x) / d[0], ya = Math.max(-AV.SH - 12, AV.WIN.y0 + d[1] * t), yb = Math.min(0, AV.WIN.y1 + d[1] * t);
    if (yb > ya) for (const [a, b] of avLunaZ(xi, (ya + yb) / 2)) if (z + 4 > a && z - 4 < b) { avLuna([[xi, ya, Math.max(a, z - 4)], [xi, ya, Math.min(b, z + 4)], [xi, yb, Math.min(b, z + 4)], [xi, yb, Math.max(a, z - 4)]]); if (z - 4 > a && z - 4 < b) avLuna([[x0, ya, z - 4], [x1, ya, z - 4], [x1, yb, z - 4], [x0, yb, z - 4]], .16); } } }
/* las baldas de una bahía (cantos de tablón que sobresalen), la cornisa de arriba, el riel de latón y los tarjeteros */
function avBaldas(sx, za, zb) { const x0 = sx < 0 ? -AV.AX : AV.AX - 14, x1 = sx < 0 ? -AV.AX + 14 : AV.AX, xi = sx < 0 ? x1 : x0, zc = (za + zb) / 2, near = PS(zc) > .8, luna = sx < 0 && SOL.on && zb > 1280 && za < 2150;
  for (let k = 0; k < 8; k++) { const yb = -AV.SH + 44 + k * 50;
    box3({ x0, x1, y0: yb, y1: yb + 6, z0: za, z1: zb }, { top: AV_MAD.top, bottom: AV_MAD.bot, left: AV_MAD.edge, right: AV_MAD.edge });
    if (luna) { for (const [a, b] of avLunaZ(xi, yb + 3)) { const z0 = Math.max(a, za), z1 = Math.min(b, zb); if (z1 > z0) avLuna([[xi, yb, z0], [xi, yb, z1], [xi, yb + 6, z1], [xi, yb + 6, z0]]); }
      if (CAM.y < yb) for (const [a, b] of avLunaZ((x0 + x1) / 2, yb)) { const z0 = Math.max(a, za), z1 = Math.min(b, zb); if (z1 > z0) avLuna([[x0, yb, z1], [x1, yb, z1], [x1, yb, z0], [x0, yb, z0]], .26); } }
    if (near && zb - za > 100) { const P = poly3([[xi + sx * -.3, yb + 1, zc - 7], [xi + sx * -.3, yb + 1, zc + 7], [xi + sx * -.3, yb + 5, zc + 7], [xi + sx * -.3, yb + 5, zc - 7]]); if (P) { ctx.fillStyle = 'rgb(222,216,196)'; ctx.fill(P); } } }
  box3({ x0: sx < 0 ? -AV.AX : AV.AX - 22, x1: sx < 0 ? -AV.AX + 22 : AV.AX, y0: -AV.SH - 14, y1: -AV.SH, z0: za, z1: zb }, { bottom: shc(AV_MAD.bot, -.2), left: shc(AV_MAD.edge, -.1), right: shc(AV_MAD.edge, -.1), top: AV_MAD.top });
  cil3([sx * (AV.AX - 13), AV.RAIL, za], [sx * (AV.AX - 13), AV.RAIL, zb], 1.8, AV_LATON, { shine: 1.2 }); }
/* la escalera móvil de biblioteca: dos largueros, peldaños planos, ganchos con ruedas sobre el riel y ruedas en el pie.
   Se pinta de lo lejano a lo cercano (larguero del fondo, peldaños, larguero de delante, ruedas); entra en la lista con la z
   de su larguero de delante, así lo que pasa por detrás queda detrás y nada se le pinta encima */
function avEscalera(sx, z) { const W2 = 22, n = 12, xt = sx * (AV.AX - 16), yt = AV.RAIL + 4, xf = sx * (AV.AX - 108), wood = [138, 98, 58];
  const P = (u, dz) => [lerp(xf, xt, u), lerp(0, yt, u), z + dz];
  /* el pie: travesaño y las ruedas del larguero del fondo */
  cil3([xf, -5, z + W2], [xf + sx * 3, -5, z + W2], 5, [34, 34, 38], { caps: true });
  cil3(P(0, W2), P(1.03, W2), 2.5, shc(wood, -.18));
  for (let i = 1; i <= n; i++) { const u = (i - .25) / (n + .2), a = P(u, 0), yy = a[1];
    box3({ x0: Math.min(a[0] - 5, a[0] + 5), x1: Math.max(a[0] - 5, a[0] + 5), y0: yy - 2.4, y1: yy, z0: z - W2 + 1, z1: z + W2 - 1 }, { top: shc(wood, .18), bottom: shc(wood, -.45), left: shc(wood, -.1), right: shc(wood, -.1), front: shc(wood, -.05) }); }
  cil3(P(.03, W2), P(.03, -W2), 1.8, shc(wood, -.25));
  cil3(P(0, -W2), P(1.03, -W2), 2.5, wood, { shine: 1.1 });
  cil3([xf, -5, z - W2], [xf + sx * 3, -5, z - W2], 5, [34, 34, 38], { caps: true });
  /* arriba: los ganchos de latón que abrazan el riel y sus ruedas */
  for (const dz of [W2, -W2]) { const top = P(1.03, dz); cil3(top, [sx * (AV.AX - 9), AV.RAIL - 7, z + dz], 1.6, AV_LATON); cil3([sx * (AV.AX - 9), AV.RAIL - 7, z + dz], [sx * (AV.AX - 6), AV.RAIL + 2, z + dz], 1.4, AV_LATON); cil3([sx * (AV.AX - 15), AV.RAIL - 4, z + dz], [sx * (AV.AX - 11), AV.RAIL - 4, z + dz], 3.2, [60, 56, 50], { caps: true }); } }
/* carrito de expedientes: tres bandejas de chapa, cuatro postes, ruedas, el asa y cajas encima */
function avCarro(x, z) { const w = 42, L = 80, c = [84, 96, 104], cajas = [[0, -12, 0], [1, -12, 34], [0, -51, 6], [1, -51, 40], [0, -88, 10]];
  const post = (dx, dz) => cil3([x + dx, -4, z + dz], [x + dx, -92, z + dz], 1.6, shc(c, .1));
  for (const dx of [-w / 2 + 3, w / 2 - 3]) { cil3([x + dx - 2, -5, z + L - 6], [x + dx + 2, -5, z + L - 6], 5, [28, 28, 32], { caps: true }); post(dx, L - 4); }
  for (const y of [-12, -51, -88]) { box3({ x0: x - w / 2, x1: x + w / 2, y0: y - 3, y1: y, z0: z, z1: z + L }, { top: shc(c, .15), front: shc(c, -.1), left: shc(c, -.3), right: shc(c, -.25), bottom: shc(c, -.5) });
    for (const [s, yy, dz] of cajas) if (yy === y) { const xa = x - w / 2 + 3 + s * 19, col = AV_CAJA[(dz / 6 | 0) % AV_CAJA.length]; box3({ x0: xa, x1: xa + 18, y0: y - 3 - 22, y1: y - 3, z0: z + 6 + dz, z1: z + 6 + dz + 28 }, { top: shc(col, .15), front: col, left: shc(col, -.3), right: shc(col, -.25) });
      const P = poly3([[xa + 4, y - 20, z + 5.6 + dz], [xa + 14, y - 20, z + 5.6 + dz], [xa + 14, y - 15, z + 5.6 + dz], [xa + 4, y - 15, z + 5.6 + dz]]); if (P) { ctx.fillStyle = 'rgb(232,226,204)'; ctx.fill(P); } } }
  for (const dx of [-w / 2 + 3, w / 2 - 3]) { cil3([x + dx - 2, -5, z + 6], [x + dx + 2, -5, z + 6], 5, [28, 28, 32], { caps: true }); post(dx, 4); }
  cil3([x - w / 2 + 3, -92, z + 4], [x - w / 2 + 3, -104, z - 6], 1.4, shc(c, .2)); cil3([x + w / 2 - 3, -92, z + 4], [x + w / 2 - 3, -104, z - 6], 1.4, shc(c, .2)); cil3([x - w / 2 + 3, -104, z - 6], [x + w / 2 - 3, -104, z - 6], 1.8, [40, 40, 44]); }
/* cajas apiladas en el suelo (con tapa y etiqueta) */
function avPila(x, z, n, seed) { for (let i = 0; i < n; i++) { const c = AV_CAJA[(seed + i) % AV_CAJA.length], dx = (hsh(i, seed) - .5) * 6, dz = (hsh(i, seed + 1) - .5) * 5, y1 = -i * 30, x0 = x + dx, z0 = z + dz;
  box3({ x0, x1: x0 + 42, y0: y1 - 30, y1, z0, z1: z0 + 32 }, { top: shc(c, .18), front: c, left: shc(c, -.3), right: shc(c, -.25) });
  box3({ x0: x0 - 1, x1: x0 + 43, y0: y1 - 30, y1: y1 - 25, z0: z0 - 1, z1: z0 + 33 }, { top: shc(c, .24), front: shc(c, .06), left: shc(c, -.22), right: shc(c, -.2) });
  const P = poly3([[x0 + 12, y1 - 20, z0 - .6], [x0 + 30, y1 - 20, z0 - .6], [x0 + 30, y1 - 12, z0 - .6], [x0 + 12, y1 - 12, z0 - .6]]); if (P) { ctx.fillStyle = 'rgb(232,226,204)'; ctx.fill(P); } } }
/* v5 · un folio en el aire: una hoja que gira y se inclina mientras cae (ang = fase del balanceo) */
function avqFolio(x, y, z, ang) { if (z - CAM.z < 30) return; const c = Math.cos(ang), sn = Math.sin(ang), w = 10, d = 14 * Math.abs(Math.cos(ang * .5)) + 2, P = poly3([[x - w * c, y - w * sn * .5 - d * .3, z - d], [x + w * c, y + w * sn * .5 - d * .3, z - d], [x + w * c, y + w * sn * .5 + d * .3, z + d], [x - w * c, y - w * sn * .5 + d * .3, z + d]]);
  if (P) { ctx.fillStyle = 'rgba(232,228,214,.95)'; ctx.fill(P); ctx.strokeStyle = 'rgba(120,116,130,.5)'; ctx.lineWidth = .6; ctx.stroke(P); } }
/* papeles caídos por el suelo (se pintan pegados al suelo, antes que nada de lo que está de pie) */
function avPapeles() { for (let i = 0; i < 16; i++) { const x = (hsh(i, 11) - .5) * 360, z = 1500 + hsh(i, 12) * 820, a = hsh(i, 13) * PI, c = Math.cos(a), s = Math.sin(a), w = 10 + hsh(i, 14) * 4, d = 14;
  const P = poly3([[x - c * w - s * d, -.4, z - s * w + c * d], [x + c * w - s * d, -.4, z + s * w + c * d], [x + c * w + s * d, -.4, z + s * w - c * d], [x - c * w + s * d, -.4, z - s * w - c * d]]); if (P) { ctx.fillStyle = i % 5 === 0 ? 'rgba(200,190,150,.85)' : 'rgba(226,220,204,.85)'; ctx.fill(P); } } }
/* lámpara de techo de esmalte (colgada de una viga) */
function avLampara(x, y, z, on = 0) { const top = PJ(x, AV.Y0 + 24, z), c = PJ(x, y, z), s = PS(z); ctx.strokeStyle = 'rgb(16,16,18)'; ctx.lineWidth = Math.max(.6, 1.2 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1] - 14 * s); ctx.stroke();
  const g = ctx.createLinearGradient(c[0] - 22 * s, 0, c[0] + 22 * s, 0); g.addColorStop(0, 'rgb(40,46,60)'); g.addColorStop(.35, 'rgb(96,106,124)'); g.addColorStop(1, 'rgb(28,32,44)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(c[0] - 22 * s, c[1]); ctx.quadraticCurveTo(c[0] - 19 * s, c[1] - 11 * s, c[0] - 6 * s, c[1] - 14 * s); ctx.lineTo(c[0] + 6 * s, c[1] - 14 * s); ctx.quadraticCurveTo(c[0] + 19 * s, c[1] - 11 * s, c[0] + 22 * s, c[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = on > .05 ? `rgba(255,236,190,${.35 + .65 * on})` : 'rgb(50,52,58)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 20 * s, 3.6 * s, 0, 0, TAU); ctx.fill(); }
/* el reloj de pared (21:10 y corriendo) */
function avReloj(t, x, y, z, R, h0 = 21 + 10 / 60) { const c = PJ(x, y, z), s = PS(z), r = R * s, hh = h0 + t / 3600 * 12;
  ctx.fillStyle = 'rgb(40,36,30)'; ctx.beginPath(); ctx.arc(c[0], c[1], r * 1.12, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(226,220,200)'; ctx.beginPath(); ctx.arc(c[0], c[1], r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgb(40,36,30)'; ctx.lineWidth = Math.max(.5, .9 * s); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(a) * r * .8, c[1] + Math.sin(a) * r * .8); ctx.lineTo(c[0] + Math.cos(a) * r * .92, c[1] + Math.sin(a) * r * .92); ctx.stroke(); }
  const am = (hh % 1) * TAU - PI / 2, ah = (hh % 12) / 12 * TAU - PI / 2; ctx.lineWidth = Math.max(.8, 1.8 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(ah) * r * .5, c[1] + Math.sin(ah) * r * .5); ctx.stroke();
  ctx.lineWidth = Math.max(.6, 1.1 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(am) * r * .78, c[1] + Math.sin(am) * r * .78); ctx.stroke(); }
/* el armario CASOS CERRADOS: chapa verde con cuatro cajones (tirador, tarjetero); el tercero se abre (op) y asoman las pestañas */
function archivoArmario(t, op = 0) { const z0 = AV.ZB - 90, z1 = AV.ZB - 22, x0 = -110, x1 = 110, y0 = -236, c = [76, 92, 86];
  box3({ x0: x0 + 4, x1: x1 - 4, y0: -8, y1: 0, z0: z0 + 4, z1 }, { front: [30, 34, 34] });
  box3({ x0, x1, y0, y1: -8, z0, z1 }, { front: c, top: shc(c, .22), left: shc(c, -.28), right: shc(c, -.28) });
  const drawer = (k, dz) => { const ya = y0 + 8 + k * 56, yb = ya + 52, zf = z0 - dz;
    if (dz > .5) { box3({ x0: x0 + 8, x1: x1 - 8, y0: ya + 4, y1: yb, z0: zf, z1: z0 }, { left: shc(c, -.3), right: shc(c, -.3), bottom: shc(c, -.5) });
      for (const [a, b] of [[x0 + 8, x0 + 11], [x1 - 11, x1 - 8]]) box3({ x0: a, x1: b, y0: ya + 4, y1: ya + 8, z0: zf, z1: z0 }, { top: shc(c, .35), left: shc(c, -.2), right: shc(c, -.2) });
      const In = poly3([[x0 + 10, ya + 4, zf + 2], [x1 - 10, ya + 4, zf + 2], [x1 - 10, ya + 4, z0], [x0 + 10, ya + 4, z0]]); if (In && CAM.y < ya + 4) { ctx.fillStyle = 'rgb(20,22,22)'; ctx.fill(In); }
      for (let i = 0; i < 9; i++) { const fz = z0 - 4 - i * Math.max(2, (dz - 6) / 9), fc = AV_CAJA[i % AV_CAJA.length], tab = i % 3; if (fz < zf + 2) continue;
        const F = poly3([[x0 + 14, ya - 1 + (i % 3), fz], [x1 - 14, ya - 1 + (i % 3), fz], [x1 - 14, yb - 4, fz], [x0 + 14, yb - 4, fz]]); if (F) { ctx.fillStyle = cssc(shc(fc, (i % 2) * .12 - .05)); ctx.fill(F); }
        const tx = x0 + 22 + ((i * 53) % 150), T_ = poly3([[tx, ya - 7, fz], [tx + 26, ya - 7, fz], [tx + 26, ya, fz], [tx, ya, fz]]); if (T_) { ctx.fillStyle = 'rgb(232,222,190)'; ctx.fill(T_); } } }
    box3({ x0: x0 + 5, x1: x1 - 5, y0: ya, y1: yb, z0: zf - 2, z1: zf }, { front: shc(c, .06), top: shc(c, .25), left: shc(c, -.2), right: shc(c, -.2) });
    const fr = poly3([[x0 + 9, ya + 4, zf - 2.2], [x1 - 9, ya + 4, zf - 2.2], [x1 - 9, yb - 4, zf - 2.2], [x0 + 9, yb - 4, zf - 2.2]]); if (fr) { ctx.strokeStyle = cssc(shc(c, -.35), .8); ctx.lineWidth = Math.max(.5, .8 * PS(zf)); ctx.stroke(fr); }
    cil3([-26, ya + 34, zf - 5], [26, ya + 34, zf - 5], 2, [196, 198, 200], { shine: 1.3 }); cil3([-26, ya + 34, zf - 5], [-26, ya + 34, zf - 1], 1.4, [150, 152, 156]); cil3([26, ya + 34, zf - 5], [26, ya + 34, zf - 1], 1.4, [150, 152, 156]);
    const lb = poly3([[-18, ya + 12, zf - 2.4], [18, ya + 12, zf - 2.4], [18, ya + 24, zf - 2.4], [-18, ya + 24, zf - 2.4]]); if (lb) { ctx.fillStyle = cssc(AV_LATON); ctx.fill(lb); } const lc = poly3([[-16, ya + 13.5, zf - 2.6], [16, ya + 13.5, zf - 2.6], [16, ya + 22.5, zf - 2.6], [-16, ya + 22.5, zf - 2.6]]); if (lc) { ctx.fillStyle = 'rgb(234,228,206)'; ctx.fill(lc); } };
  for (let k = 0; k < 4; k++) if (k !== 2) drawer(k, 0); drawer(2, op * 52);
  /* el letrero de encima, de pie sobre el armario */
  box3({ x0: -76, x1: 76, y0: y0 - 26, y1: y0, z0: z0 + 6, z1: z0 + 10 }, { front: [230, 222, 196], top: [200, 190, 160], left: [150, 140, 120], right: [150, 140, 120] });
  const lb = PJ(0, y0 - 13, z0 + 5.8), s = PS(z0); ctx.fillStyle = 'rgb(160,30,30)'; ctx.font = `700 ${Math.max(2, 13 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CASOS CERRADOS', lb[0], lb[1]); }
/* hplane con tantas tiras como pide su altura real en pantalla: con la cámara cerca del suelo el plano se proyecta miles de
   unidades por debajo del cuadro y las 140 tiras de siempre quedan gordas en lo visible (el damero y el sumidero se rasgan) */
function avHplane(T, x0, x1, z0, z1, y) { const zn = Math.max(z0, CAM.z + 12), span = Math.abs(PJ(0, y, zn)[1] - PJ(0, y, z1)[1]); hplane(T, x0, x1, z0, z1, y, { n: Math.max(8, Math.min(2400, Math.ceil(span / 5))) }); }
/* suelo (o techo) fila a fila con drawImage: en un plano horizontal cada fila de pantalla tiene la misma profundidad, así que
   es una fila de la textura escalada; se calcula su z exacta y se pega esa tira. Mapeo exacto en cada fila (las tiras afines
   de hplane dejan dientes en las juntas del damero cuando la cámara va cerca del suelo) y el trabajo por píxel lo hace el
   lienzo; de lejos, la textura reducida (avMip). Recortado a su cuadrilátero, como hplane. o.k = filas por llamada (a 720p) */
function avHplaneRow(T, x0, x1, z0, z1, y, o = {}) {
  const m = ctx.getTransform(), dy = y - CAM.y; if (Math.abs(m.b) > 1e-6 || Math.abs(m.c) > 1e-6 || MIR.on) { avHplane(T, x0, x1, z0, z1, y); return; }
  const zn = Math.max(z0, CAM.z + 12); if (zn >= z1 || Math.abs(dy) < .5) return;
  const K = FOC * CAM.zoom, ma = m.a, me = m.e, md = m.d, mf = m.f, dev = z => md * PJ(0, y, z)[1] + mf;
  const Ya = dev(z1), Yb = dev(zn), ya = Math.max(0, Math.floor(Math.min(Ya, Yb))), yb = Math.min(H, Math.ceil(Math.max(Ya, Yb))); if (yb <= ya) return;
  const iw = T.c.width, ih = T.c.height, Wd = x1 - x0, Dd = z1 - z0, k = Math.max(1, Math.round((o.k ?? 1) * H / 720)), zAt = Yd => { const den = (Yd - mf) / md - CAM.ty; return den * dy > 0 ? CAM.z + dy * K / den : 1e9; };
  const Q = clipNear([[x0, y, z1], [x1, y, z1], [x1, y, zn], [x0, y, zn]]); if (Q.length < 3) return;
  ctx.save(); ctx.beginPath(); pj3(Q).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; if (o.a !== undefined) ctx.globalAlpha = o.a;
  for (let Y = ya; Y < yb; Y += k) { const Yt = Y, Yn = Math.min(Y + k, yb), za = clamp(zAt(Yt), zn, z1), zb = clamp(zAt(Yn), zn, z1), zc = clamp(zAt((Yt + Yn) / 2), zn, z1); if (Math.abs(za - zb) < 1e-4 && (za === zn || za === z1)) continue;
    const s = K / (zc - CAM.z), Xa = me + ma * (CAM.tx + (x0 - CAM.x) * s), Xb = me + ma * (CAM.tx + (x1 - CAM.x) * s), xa = Math.max(0, Math.min(Xa, Xb)), xb = Math.min(W, Math.max(Xa, Xb)); if (xb <= xa) continue;
    const tu = iw / Math.abs(Xb - Xa), tv = Math.abs(za - zb) / Dd * ih / (Yn - Yt), ku = tu > 1.5 ? Math.min(6, Math.floor(Math.log2(tu))) : 0, kv = tv > 1.5 ? Math.min(6, Math.floor(Math.log2(tv))) : 0, C = avMip(T, ku, kv), cw = C.width, ch = C.height;
    const ua = (xa - Xa) / (Xb - Xa), ub = (xb - Xa) / (Xb - Xa), va = (z1 - Math.max(za, zb)) / Dd, vb = (z1 - Math.min(za, zb)) / Dd;
    let sy = va * ch, sh = (vb - va) * ch; if (sh < .02) { sy = Math.max(0, sy - .01); sh = .02; }
    ctx.drawImage(C, Math.min(ua, ub) * cw, Math.min(sy, ch - sh), Math.max(.02, Math.abs(ub - ua) * cw), sh, xa, Yt, xb - xa, Yn - Yt); }
  ctx.restore(); }
/* pared en escorzo columna a columna con drawImage (como un raycaster): en una pared vertical cada columna de pantalla es una
   columna de la textura escalada, así que basta con calcular su z exacta (igual que vplaneSW) y pegar esa tira de textura del
   alto que le toca. El mapeo es exacto en cada columna y el trabajo por píxel lo hace el lienzo, no JavaScript: las caras de
   las estanterías, que llenan media pantalla, cuestan la cuarta parte. De lejos usa la textura reducida a lo ancho y a lo alto
   (avMip) para que no haya moiré. o.k = columnas de pantalla por llamada (a 720p; escala con la resolución): 1 para bordes
   que se ven, 2–3 cuando el borde de arriba y el de abajo los tapan piezas 3D (cornisa y balda del suelo). Las paredes de
   frente (z constante) siguen por vplane */
function avMip(T, ku, kv) { T.cmip = T.cmip || {}; const key = ku * 16 + kv; if (T.cmip[key]) return T.cmip[key]; if (!ku && !kv) return (T.cmip[key] = T.c);
  const src = ku ? avMip(T, ku - 1, kv) : avMip(T, ku, kv - 1), c = mk(Math.max(1, ku ? src.width / 2 : src.width), Math.max(1, kv ? src.height / 2 : src.height)), g = c.getContext('2d');
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, c.width, c.height); return (T.cmip[key] = c); }
function avVplaneCol(T, a, b, y0, y1, o = {}) {
  const m = ctx.getTransform(); if (Math.abs(m.b) > 1e-6 || Math.abs(m.c) > 1e-6 || Math.abs(a[1] - b[1]) < .5) { vplane(T, a, b, y0, y1, o); return; }
  const u0 = o.u0 ?? 0, u1 = o.u1 ?? 1, v0 = o.v0 ?? 0, v1 = o.v1 ?? 1, zm = CAM.z + 12; if (a[1] < zm && b[1] < zm) return;
  let A = a, B = b, U0 = u0, U1 = u1;
  if (a[1] < zm) { const f = (zm - a[1]) / (b[1] - a[1]); A = [lerp(a[0], b[0], f), zm]; U0 = lerp(u0, u1, f); }
  if (b[1] < zm) { const f = (zm - a[1]) / (b[1] - a[1]); B = [lerp(a[0], b[0], f), zm]; U1 = lerp(u0, u1, f); }
  const K = FOC * CAM.zoom, dx = B[0] - A[0], dz = B[1] - A[1], ma = m.a, me = m.e, md = m.d, mf = m.f;
  const fAt = Xu => { const q = (Xu - CAM.tx) / K, den = dx - q * dz; return Math.abs(den) < 1e-12 ? 0 : (q * (A[1] - CAM.z) - (A[0] - CAM.x)) / den; };
  const dev = (x, y, z) => { const p = PJ(x, y, z); return [ma * p[0] + me, md * p[1] + mf]; }, c0 = dev(A[0], y0, A[1]), c1 = dev(B[0], y0, B[1]);
  const xa = Math.min(c0[0], c1[0]), xb = Math.max(c0[0], c1[0]), bx0 = Math.max(0, Math.floor(xa)), bx1 = Math.min(W, Math.ceil(xb)); if (bx1 <= bx0) return;
  /* una pared baja (columnas de pocos píxeles) sale más barata por píxel, con vplaneSW */
  { const h = X => { const f = clamp(fAt((clamp(X, xa, xb) - me) / ma)), z = A[1] + dz * f, x = A[0] + dx * f; return Math.abs(md * (PJ(x, y1, z)[1] - PJ(x, y0, z)[1])); }; if ((h(bx0 + .5) + h(bx1 - .5) + 2 * h((bx0 + bx1) / 2)) / 4 < 36 * H / 720) { vplane(T, a, b, y0, y1, o); return; } }
  const iw = T.c.width, ih = T.c.height;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = true; if (o.a !== undefined) ctx.globalAlpha = o.a;
  const k = Math.max(1, Math.round((o.k ?? 1) * W / 1280)); let fPrev = clamp(fAt((Math.max(bx0, xa) - me) / ma));
  for (let X = bx0; X < bx1; X += k) { const xl = Math.max(X, xa), xr = Math.min(X + k, xb); if (xr <= xl) continue;
    const fN = clamp(fAt((xr - me) / ma)), fC = clamp(fAt(((xl + xr) / 2 - me) / ma)), fL = fPrev; fPrev = fN;
    const z = A[1] + dz * fC, x = A[0] + dx * fC; let top = md * PJ(x, y0, z)[1] + mf, bot = md * PJ(x, y1, z)[1] + mf; if (bot < top) { const tt = top; top = bot; bot = tt; } if (bot - top < .05) continue;
    const sa = lerp(U0, U1, fL), sb = lerp(U0, U1, fN), tu = Math.abs(sb - sa) * iw / (xr - xl), tv = (v1 - v0) * ih / (bot - top);
    const ku = tu > 1.5 ? Math.min(6, Math.floor(Math.log2(tu))) : 0, kv = tv > 1.5 ? Math.min(6, Math.floor(Math.log2(tv))) : 0, C = avMip(T, ku, kv), cw = C.width, ch = C.height;
    let sx = Math.min(sa, sb) * cw, sw = Math.abs(sb - sa) * cw; if (sw < .02) { sx -= .01; sw = .02; } sx = clamp(sx, 0, cw - sw);
    ctx.drawImage(C, sx, v0 * ch, sw, (v1 - v0) * ch, xl, top, xr - xl, bot - top); }
  ctx.restore(); }
/* motas listas para dustPut: fuera las que están pegadas a la cámara, ninguna más gorda que ~2 px de 1080p (si no, salen
   cuadrados), y en el archivo, apagadas las que caen en la sombra del pilar entre los dos ventanales */
function avMotas(M, near, pilar = false) { const out = [], d = SOL.d || (solNorm(), SOL.d);
  for (const m of M) { if (m.z - CAM.z < near) continue; const s = PS(m.z) * 1.25; if (m.r * s > 1.8) m.r = 1.8 / s;
    if (pilar && m.x > -AV.AX) { const t = (AV.WIN.x - m.x) / d[0], y = m.y + d[1] * t, z = m.z + d[2] * t; if (t < 0 && y > AV.WIN.y0 && y < AV.WIN.y1 && z > AV.PIL[0] && z < AV.PIL[1]) m.a = .15; }
    out.push(m); } return out; }
/* haces de luz: como solShafts, pero el rayo se corta en el primero de los planos que se le dan (pl = [[eje, valor]]: el suelo,
   una pared o la cara de una estantería; sirve también con la luz hacia −z) y el prisma de cada rendija se recorta cara a
   cara contra el plano cercano (nada de triángulos sueltos con la cámara cerca). Si el haz llena mucha pantalla (la cámara lo
   mira desde dentro o muy cerca) se atenúa en proporción (o.area = cuánta pantalla, sumando todos los haces, puede cubrir a
   plena fuerza), y el haz cuyo centro queda junto a la cámara o detrás se apaga (no hay niebla que lo dibuje desde dentro) */
function avShafts(a, pl, o = {}) { if (!SOL.d) solNorm(); const k = a * SOL.on * SOL.k; if (k < .005) return;
  const d = SOL.d, hit = p => { let t = 1e5; for (const [i, v] of pl) if (Math.abs(d[i]) > 1e-6) { const q = (v - p[i]) / d[i]; if (q > 0 && q < t) t = q; } return [p[0] + d[0] * t, p[1] + d[1] * t, p[2] + d[2] * t]; }, avg = q => [0, 1, 2].map(i => q.reduce((m, p) => m + p[i], 0) / q.length);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const sl = []; for (const s of solSlits()) for (const [z0, z1] of o.zs || [[-1e9, 1e9]]) sl.push(s.map(p => [p[0], p[1], clamp(p[2], z0, z1)]));
  const H = []; let A = 0;
  for (const s of sl) { if (Math.abs(s[1][2] - s[0][2]) < 1) continue; const e = s.map(hit), F = [s, e.slice().reverse()]; for (let i = 0; i < 4; i++) F.push([s[i], s[(i + 1) % 4], e[(i + 1) % 4], e[i]]);
    const pts = []; for (const f of F) for (const p of clipNear(f, 10)) pts.push(PJ(p[0], p[1], p[2])); if (pts.length < 3) continue;
    const h = hull2(pts); let a2 = 0; for (let i = 0; i < h.length; i++) { const p = h[i], q = h[(i + 1) % h.length]; a2 += p[0] * q[1] - q[0] * p[1]; } const zc = avg(s.concat(e))[2], f = clamp((zc - CAM.z - 60) / 300); if (f < .02) continue; A += f * Math.abs(a2) / 2 / (SW * 1000); H.push([h, s, e, f]); }
  const kk = k * Math.min(1, (o.area ?? .3) / Math.max(1e-4, A));
  for (const [h, s, e, f] of H) { const w0 = PJ(...avg(s)), w1 = PJ(...avg(e)), gr = ctx.createLinearGradient(w0[0], w0[1], w1[0], w1[1]); gr.addColorStop(0, cssc(SOL.col, kk * f)); gr.addColorStop(.55, cssc(SOL.col, kk * f * .6)); gr.addColorStop(1, cssc(SOL.col, kk * f * .2));
    ctx.fillStyle = gr; ctx.fill(pPolys([h])); }
  ctx.restore(); }
/* ---------- el archivo ---------- */
function drawArchivo(t, o = {}) {
  archivoSol(); SOL.on = 1; SOL.k = .75 * (o.moon ?? 1); lightsBegin(); T0();
  const W_ = AV.WIN, G = AV.GAP, barras = avBarrasOcc(), lamp = (o.lamp ?? .7) * (hsh(Math.floor(t * 9), 5) < .9 ? 1 : .3) * (.92 + .08 * Math.sin(t * 37));
  SOL.dyn = o.dyn || [];
  /* fuera del ventanal (detrás del muro) */
  { const za = G.z0 - 80, zb = G.z1 + 80, X = W_.x + 70; for (const [z0, z1] of AV_VENT()) { const a = z0 - 60, b = z1 + 60, ya = W_.y0 - 90, yb = W_.y1 + 50;
    vplane(AVX.sky, [X, b], [X, a], ya, yb, { strips: true, n: 8, u0: (zb - b) / (zb - za), u1: (zb - a) / (zb - za), v0: (ya + 700) / 760, v1: (yb + 700) / 760 }); } }
  /* techo y suelo; la luna en rayas sobre el suelo, los papeles y el charco de la bombilla del fondo */
  avHplaneRow(AVX.ceil, AV.X0, AV.X1, AV.ZF, AV.ZB, AV.Y0, { k: 2 });
  avHplaneRow(AVX.floor, AV.X0, AV.X1, AV.ZF, AV.ZB, 0);
  solOn({ id: 'floor', t: 'h', y: 0, x0: -AV.AX, x1: AV.X1, z0: AV.ZF, z1: AV.ZB, occ: barras, k: .85 });
  avPapeles();
  const BULB = { x: 0, y: -322, z: AV.ZB - 150, r0: 9, rf: 175, col: [255, 208, 146], k: lamp, vol: .42, glow: 130 }; conoLuz(BULB);
  /* la pared del fondo y los muros altos (el derecho baja hasta el suelo en el hueco, con el ventanal recortado) */
  vplane(AVX.back, [AV.X0, AV.ZB], [AV.X1, AV.ZB], AV.Y0, 0);
  avReloj(t, -200, -330, AV.ZB - 1, 22);
  avVplaneCol(AVX.wallL, [AV.X0, AV.ZF], [AV.X0, AV.ZB], AV.Y0, -AV.SH);
  const uR = z => (AV.ZB - z) / (AV.ZB - AV.ZF), vR = y => (y - AV.Y0) / -AV.Y0;
  for (const [z0, z1] of AV_VENT()) holeReveal('x', W_.x, z0, z1, W_.y0, W_.y1, 34, [86, 88, 104]);
  avVplaneCol(AVX.wallR, [AV.X1, AV.ZB], [AV.X1, AV.ZF], AV.Y0, -AV.SH, { v1: vR(-AV.SH) });
  avVplaneCol(AVX.wallR, [AV.X1, G.z1], [AV.X1, G.z0], -AV.SH, 0, { u0: uR(G.z1), u1: uR(G.z0), v0: vR(-AV.SH) });
  /* el costado de la estantería que cierra el hueco (le da la luna de lado) */
  vplane(AVX.endp, [AV.AX, G.z1], [AV.X1, G.z1], -AV.SH, 0); solOn({ id: 'endp', t: 'vz', z: G.z1, x0: AV.AX, x1: AV.X1, y0: -AV.SH, y1: 0, occ: barras });
  /* las caras de las estanterías: la izquierda recibe la luna (rayas de la reja, sombras de baldas y montantes) */
  avVplaneCol(AVX.shL, [-AV.AX, AV.ZF], [-AV.AX, AV.ZB], -AV.SH, 0); solOn({ id: 'shL', t: 'vx', x: -AV.AX, z0: AV.ZF, z1: AV.ZB, y0: -AV.SH, y1: 0, occ: barras.concat(AVX.occL), k: .4 });
  avVplaneCol(AVX.shR, [AV.AX, AV.ZB], [AV.AX, G.z1], -AV.SH, 0, { u1: uR(G.z1) }); avVplaneCol(AVX.shR, [AV.AX, G.z0], [AV.AX, AV.ZF], -AV.SH, 0, { u0: uR(G.z0) });
  /* las rejas del ventanal (barrotes y travesaños en las juntas de las rendijas), el alféizar y los barrotes de los ventanucos */
  box3({ x0: W_.x - 14, x1: W_.x, y0: AV.Y0, y1: 0, z0: AV.PIL[0] + 6, z1: AV.PIL[1] - 6 }, { front: [104, 104, 116], left: [92, 92, 104] });
  for (const [z0, z1] of AV_VENT()) { for (let z = z0 + 14; z < z1 - 4; z += 14) cil3([W_.x - 2, W_.y1, z], [W_.x - 2, W_.y0, z], 1.7, [34, 36, 44]);
    const P = (W_.y1 - W_.y0) / SOL.n; for (let i = 0; i <= SOL.n; i++) { const y = W_.y0 + i * P + (i < SOL.n ? P * (1 - SOL.open) / 2 : 0); cil3([W_.x - 3, y, z0], [W_.x - 3, y, z1], 2.1, [40, 42, 50]); }
    box3({ x0: W_.x - 16, x1: W_.x, y0: W_.y1, y1: W_.y1 + 7, z0: z0 - 8, z1: z1 + 8 }, { top: [150, 148, 150], front: [110, 108, 112], left: [96, 94, 100] });
    const zc = (z0 + z1) / 2, c = PJ(W_.x, (W_.y0 + W_.y1) / 2, zc); if (zc - CAM.z > 80) LGT(c[0], c[1], 300 * PS(zc), AV_LUNA.join(','), .26 * SOL.k); }
  for (const [sx, L] of [[-1, AV.CLER.L], [1, AV.CLER.R]]) for (const z of L) { for (const dz of [-24, 0, 24]) cil3([sx * (AV.X1 - 2), -546, z + dz], [sx * (AV.X1 - 2), -446, z + dz], 1.5, [30, 32, 40]); const c = PJ(sx * AV.X1, -498, z); if (z - CAM.z > 80) LGT(c[0], c[1], 90 * PS(z), '150,180,255', .2 * (o.moon ?? 1)); }
  /* vigas del techo */
  for (const b of AV.BEAMS) box3({ x0: AV.X0, x1: AV.X1, y0: AV.Y0, y1: AV.Y0 + 24, z0: b - 11, z1: b + 11 }, { front: [56, 42, 32], bottom: [40, 30, 24] });
  /* la lista: montantes, baldas y rieles bahía a bahía, escaleras, carrito, cajas, armario, lámparas, personajes y polvo */
  for (const sx of [-1, 1]) { for (const z of avPostes(sx)) put(z - 4.2, () => avPoste(sx, z)); for (const [za, zb] of avBahias(sx)) put((za + zb) / 2 + .5, () => avBaldas(sx, za, zb)); }
  for (const [sx, z] of AV.LAD) put(z - 23, () => avEscalera(sx, z));
  /* v5 · las sombras de contacto: el carrito, las pilas del suelo, el armario y el pie de las escaleras (se pintan sobre el suelo, antes que nada de pie) */
  { const C = AV.CART; sombraContacto(C.x - 21, C.x + 21, C.z, C.z + 80, { r: 14, a: .45 }); sombraContacto(-206, -160, 1962, 2042, { r: 14, a: .55 }); sombraContacto(150, 192, 2282, 2314, { r: 12, a: .5 });
    sombraContacto(-110, 110, AV.ZB - 90, AV.ZB - 22, { r: 22, a: .6 }); for (const [sx, z] of AV.LAD) sombraContacto(sx * (AV.AX - 108) - 8, sx * (AV.AX - 108) + 8, z - 26, z + 26, { r: 10, a: .5 }); }
  put(AV.CART.z - .5, () => avCarro(AV.CART.x, AV.CART.z));
  put(2008, () => { avPila(-206, 2010, 3, 2); avPila(-196, 1962, 1, 5); }); put(2280, () => avPila(150, 2282, 2, 4));
  put(AV.ZB - 91, () => archivoArmario(t, o.drawer ?? 0));
  /* v5 · un folio que se ha soltado de una balda alta y baja meciéndose por la luz de la luna (función de t, en bucle) */
  { const per = 11, u = ((t % per) + per) % per / per, y = -330 + u * 330, x = -140 + Math.sin(u * 9) * 40 + u * 80, z = 1560 + Math.sin(u * 5) * 30; if (u < .97) put(z, () => avqFolio(x, y, z, u * 9)); }
  for (const z of [940, 1700]) put(z, () => avLampara(0, -440, z, 0));
  put(BULB.z, () => { const top = PJ(0, AV.Y0, BULB.z), c = PJ(0, BULB.y, BULB.z), s = PS(BULB.z); ctx.strokeStyle = 'rgb(16,16,18)'; ctx.lineWidth = Math.max(.6, 1.1 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1] - 10 * s); ctx.stroke();
    ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(c[0] - 3 * s, c[1] - 11 * s, 6 * s, 6 * s); ctx.fillStyle = `rgba(255,236,190,${.4 + .6 * lamp})`; ctx.beginPath(); ctx.ellipse(c[0], c[1], 4.5 * s, 5.5 * s, 0, 0, TAU); ctx.fill(); });
  if (o.items) o.items(put, t);
  /* polvo: en todo el pasillo (casi invisible en la sombra), más denso donde entra la luna y bajo la bombilla */
  const motes = dustAmbient(t, { x0: -AV.AX + 4, x1: AV.AX - 4, y0: AV.Y0 + 30, y1: -6, z0: 260, z1: AV.ZB - 30 }, 900, 21)
    .concat(dustAmbient(t, { x0: -AV.AX + 4, x1: AV.AX - 4, y0: -520, y1: -6, z0: 1200, z1: 2100 }, 1000, 22), dustAmbient(t, { x0: AV.AX, x1: AV.X1 - 6, y0: -500, y1: -6, z0: G.z0 + 40, z1: G.z1 - 10 }, 90, 24), dustAmbient(t, { x0: -170, x1: 170, y0: -330, y1: -6, z0: AV.ZB - 330, z1: AV.ZB - 40 }, 260, 23));
  const bands = []; for (let z = 0; z < 2600; z += 150) bands.push([z, z + 150]);
  dustPut(avMotas(motes, 140, true), { bands, dim: .025, bright: 1, size: 1.25, col: AV_LUNA, dcol: [150, 160, 200] });
  flush();
  tint('62,72,138', .3);
  avShafts(SOL.shaft, [[1, 0], [0, -AV.AX], [2, AV.ZB]], { zs: AV_VENT(), area: .45 }); conoVol(BULB);
  if (o.fx) o.fx(t);
  lightsComp(0);
}
/* =====================================================================
   LA SALA DE INTERROGATORIOS
   ===================================================================== */
const IR = { X0: -350, X1: 350, ZF: 150, ZB: 750, Y0: -320, DADO: 130, LAMP: { x: -150, z: 610, len: 92 }, TABLE: { x0: -300, x1: -100, z0: 590, z1: 700, h: 74 },
  GRATE: { x: 260, z: 750, x0: 210, x1: 310, y0: -112, y1: -8, deep: 130 }, MIRROR: { x0: -330, x1: -110, y0: -258, y1: -112 }, DOOR: { x0: -40, x1: 100, y0: -215 },
  WIN: { x: 350, z0: 470, z1: 660, y0: -305, y1: -205 } };
const IR_ACERO = [128, 136, 140];
function irSol() { SOL.win = { ...IR.WIN }; SOL.dir = [-1, .78, -.12]; SOL.d = null; SOL.n = 2; SOL.open = .9; SOL.gapTop = 0; SOL.col = [176, 204, 255]; SOL.k = .85; SOL.amb = [40, 50, 70]; SOL.ambA = 0; SOL.shaft = .12; }
/* una pared de la sala: hormigón pintado arriba, zócalo de azulejo blanco con su moldura, desconchones, manchas de humedad y
   la oclusión de las esquinas (más oscuro hacia los encuentros con las otras paredes, el techo y el suelo) */
function irPared(w, seed, o = {}) { const H_ = -IR.Y0, D = IR.DADO, T = tex(w, H_, 1.3), g = T.g, r = mulberry32(seed);
  g.drawImage(matPlaster(w, H_ - D + 4, { seed, c: [150, 166, 156], cracks: 6 }).c, 0, 0, w, H_ - D + 4);
  /* azulejo cuadrado de 15 cm a junta corrida: bisel, brillo del esmalte y alguno que falta (se ve el mortero) */
  g.fillStyle = 'rgb(112,118,110)'; g.fillRect(0, H_ - D, w, D);
  for (let y = H_ - D; y < H_ - .5; y += 15) for (let x = 0; x < w; x += 15) { const x0 = x + .45, y0 = y + .45, s = 14.1, roto = r() < .025;
    if (roto) { g.fillStyle = `rgb(${120 + r() * 20 | 0},${116 + r() * 16 | 0},${100 + r() * 14 | 0})`; g.fillRect(x0, y0, s, s); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x0, y0, s, 2); continue; }
    const cc = shc([214, 222, 208], (r() - .5) * .05 - (r() < .1 ? .08 : 0)), gr = g.createLinearGradient(x0, y0, x0, y0 + s); gr.addColorStop(0, cssc(shc(cc, .05))); gr.addColorStop(1, cssc(shc(cc, -.1))); g.fillStyle = gr; g.fillRect(x0, y0, s, s);
    g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(x0 + .4, y0 + .3, s - .8, .5); g.fillStyle = 'rgba(110,116,110,.4)'; g.fillRect(x0 + .4, y0 + s - .7, s - .8, .5); g.fillRect(x0 + s - .6, y0, .5, s);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x0 + s * .15, y0 + s * .15, s * .3, s * .22); }
  g.fillStyle = 'rgb(44,72,62)'; g.fillRect(0, H_ - D - 6, w, 7); g.fillStyle = 'rgba(200,236,214,.4)'; g.fillRect(0, H_ - D - 6, w, 1.2); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, H_ - D + 1, w, 1.5);
  for (let i = 0; i < 7; i++) { const x = r() * w, L = 40 + r() * 160, gr = g.createLinearGradient(0, 0, 0, L); gr.addColorStop(0, 'rgba(70,60,40,.35)'); gr.addColorStop(1, 'rgba(70,60,40,0)'); g.fillStyle = gr; g.fillRect(x, 0, 2 + r() * 6, L); }
  for (let i = 0; i < 4; i++) { const x = r() * w, y = H_ * (.55 + r() * .3), rr = 40 + r() * 90, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(40,50,40,.3)'); gr.addColorStop(1, 'rgba(40,50,40,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  const ao = (x0, y0, x1, y1, a) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, H_); };
  ao(0, 0, 70, 0, .5); ao(w, 0, w - 70, 0, .5); ao(0, 0, 0, 50, .55); ao(0, H_, 0, H_ - 22, .45);
  if (o.post) o.post(g, w, H_);
  return T; }
/* un plano de suelo o techo de hormigón con oclusión en los bordes */
function irLosa(seed, c, slab, post) { const w = IR.X1 - IR.X0, h = IR.ZB - IR.ZF, T = matConcrete(w, h, { seed, c, slab }), g = T.g;
  for (const [x0, y0, x1, y1] of [[0, 0, 60, 0], [w, 0, w - 60, 0], [0, 0, 0, 60], [0, h, 0, h - 40]]) { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(0,0,0,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  if (post) post(g, w, h); return T; }
function irPaint() { const sombra = [40, 52, 64], X = x => x - IR.X0, Y = y => y - IR.Y0, M = IR.MIRROR, Dd = IR.DOOR, Gr = IR.GRATE, W_ = IR.WIN;
  AVX.iwB = irPared(IR.X1 - IR.X0, 911, { post: (g, w, H_) => { /* el número de la sala y la mancha de óxido bajo la rejilla */ g.fillStyle = 'rgba(30,40,36,.7)'; g.font = '38px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SALA 3', X(30), Y(-262));
    const gr = g.createLinearGradient(0, Y(-8), 0, Y(0) + 2); gr.addColorStop(0, 'rgba(120,70,40,.5)'); gr.addColorStop(1, 'rgba(120,70,40,.1)'); g.fillStyle = gr; g.fillRect(X(Gr.x0 - 6), Y(-8), Gr.x1 - Gr.x0 + 12, 10); } });
  AVX.iwL = irPared(IR.ZB - IR.ZF, 913); AVX.iwR = irPared(IR.ZB - IR.ZF, 915);
  /* v5 · los roces de los respaldos contra el azulejo y la mugre de las suelas en el zócalo */
  for (const [T, sd] of [[AVX.iwB, 917], [AVX.iwL, 918], [AVX.iwR, 919]]) texDesgaste(T, { seed: sd, rozaduras: { y: -IR.Y0 - 100, h: 16, n: T.w / 10 }, mugre: 40, mugreCol: [70, 70, 56], mugreA: .4 });
  AVX.if = irLosa(912, [104, 110, 106], 100, (g, w, h) => { const U_ = x => x - IR.X0, V = z => IR.ZB - z;
    /* la mancha de humedad alrededor del sumidero (el sumidero va en 3D) y roces de las patas de la mesa */
    const gs = g.createRadialGradient(U_(40), V(400), 10, U_(40), V(400), 70); gs.addColorStop(0, 'rgba(30,36,30,.35)'); gs.addColorStop(1, 'rgba(30,36,30,0)'); g.fillStyle = gs; g.fillRect(U_(-40), V(480), 160, 160);
    for (let i = 0; i < 30; i++) { const x = U_(-300 + hsh(i, 61) * 220), y = V(580 + hsh(i, 62) * 130), a = hsh(i, 63) * TAU; g.strokeStyle = 'rgba(220,226,220,.12)'; g.lineWidth = .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 14, y + Math.sin(a) * 5); g.stroke(); }
    /* v5 · el reguero de agua que sale de la rejilla de vapor y busca el sumidero, las colillas pisadas y el camino gastado de la puerta a la mesa */
    { let x = U_(260), y = V(740); g.strokeStyle = 'rgba(24,34,32,.35)'; g.lineCap = 'round'; for (let k = 0; k < 12; k++) { const nx = lerp(x, U_(40), .2) + Math.sin(k * 1.7) * 6, ny = lerp(y, V(400), .2) + Math.cos(k * 2.3) * 4; g.lineWidth = 10 - k * .5; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); x = nx; y = ny; } }
    for (let i = 0; i < 9; i++) { const x = U_(-280 + hsh(i, 64) * 300), y = V(520 + hsh(i, 65) * 200); g.fillStyle = 'rgba(214,206,180,.7)'; g.fillRect(x, y, 4, 1.4); g.fillStyle = 'rgba(40,36,30,.35)'; g.beginPath(); g.arc(x + 4.5, y + .7, 1.6, 0, TAU); g.fill(); }
    for (let i = 0; i < 26; i++) { const u = i / 26, x = U_(lerp(30, -150, u)), y = V(lerp(740, 600, u)); g.fillStyle = 'rgba(236,240,236,.035)'; g.beginPath(); g.ellipse(x, y, 34, 16, 0, 0, TAU); g.fill(); } });
  AVX.ic = irLosa(914, [86, 92, 90], 150, (g, w, h) => { for (let i = 0; i < 5; i++) { const x = hsh(i, 71) * w, y = hsh(i, 72) * h, rr = 30 + hsh(i, 73) * 60, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(90,70,40,.3)'); gr.addColorStop(1, 'rgba(90,70,40,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } });
  for (const T of [AVX.iwB, AVX.iwL, AVX.iwR, AVX.if]) texShade(T, sombra, .45); texShade(AVX.ic, [24, 30, 40], .6);
  /* huecos (después de sombrear): el espejo, la puerta y la rejilla en el fondo; el tragaluz a la derecha */
  { const g = AVX.iwB.g; g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fillRect(X(M.x0), Y(M.y0), M.x1 - M.x0, M.y1 - M.y0); g.fillRect(X(Dd.x0), Y(Dd.y0), Dd.x1 - Dd.x0, -Dd.y0); g.fillRect(X(Gr.x0), Y(Gr.y0), Gr.x1 - Gr.x0, Gr.y1 - Gr.y0); g.restore(); }
  { const g = AVX.iwR.g; g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fillRect(IR.ZB - W_.z1, Y(W_.y0), W_.z1 - W_.z0, W_.y1 - W_.y0); g.restore(); }
  /* la puerta de hierro (con su mirilla enrejada y el número) y lo que se ve por el tragaluz */
  AVX.idoor = matSteel(Dd.x1 - Dd.x0, -Dd.y0, { seed: 916, c: [92, 106, 104], vert: true });
  { const g = AVX.idoor.g, w = Dd.x1 - Dd.x0, h = -Dd.y0; g.strokeStyle = 'rgba(20,26,26,.7)'; g.lineWidth = 2; g.strokeRect(10, 10, w - 20, h - 20); g.strokeRect(10, 100, w - 20, h - 110);
    for (let x = 14; x < w - 8; x += 18) for (const y of [14, 96, h - 14]) { g.fillStyle = 'rgba(10,14,14,.6)'; g.beginPath(); g.arc(x + .5, y + .5, 1.8, 0, TAU); g.fill(); g.fillStyle = 'rgba(220,230,226,.5)'; g.beginPath(); g.arc(x, y, 1.4, 0, TAU); g.fill(); }
    g.fillStyle = 'rgb(16,20,22)'; g.fillRect(w / 2 - 22, 34, 44, 34); const gl = g.createLinearGradient(0, 34, 0, 68); gl.addColorStop(0, 'rgba(255,230,170,.5)'); gl.addColorStop(1, 'rgba(255,230,170,.1)'); g.fillStyle = gl; g.fillRect(w / 2 - 20, 36, 40, 30);
    g.fillStyle = 'rgb(30,34,36)'; for (let k = 0; k < 4; k++) g.fillRect(w / 2 - 20 + k * 12 + 4, 34, 3, 34);
    g.fillStyle = 'rgb(214,206,180)'; g.fillRect(w / 2 - 12, 76, 24, 16); g.fillStyle = 'rgb(40,36,30)'; g.font = '700 13px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3', w / 2, 84.5);
    const gb = g.createLinearGradient(0, h - 60, 0, h); gb.addColorStop(0, 'rgba(60,40,24,0)'); gb.addColorStop(1, 'rgba(60,40,24,.45)'); g.fillStyle = gb; g.fillRect(0, h - 60, w, 60); }
  texShade(AVX.idoor, sombra, .4);
  AVX.iout = tex(300, 140, .8); { const g = AVX.iout.g, gr = g.createLinearGradient(0, 0, 0, 140); gr.addColorStop(0, 'rgb(150,180,240)'); gr.addColorStop(1, 'rgb(60,80,130)'); g.fillStyle = gr; g.fillRect(0, 0, 300, 140); g.fillStyle = 'rgb(30,36,56)'; g.fillRect(0, 100, 300, 40); for (let x = 10; x < 300; x += 46) { g.fillRect(x, 70, 4, 30); } }
  irSol();
}
/* ---------- piezas de la sala ---------- */
/* el sumidero redondo del suelo, pintado en 3D sobre el suelo (en la textura se rasgaría): aro de hierro y rejilla */
function irSumidero() { const x = 40, z = 400, R = 13, ring = r => Array.from({ length: 24 }, (_, i) => { const a = i / 24 * TAU; return [x + Math.cos(a) * r, -.3, z + Math.sin(a) * r]; });
  const O = poly3(ring(R + 2.5)); if (O) { ctx.fillStyle = 'rgb(70,74,72)'; ctx.fill(O); } const I = poly3(ring(R)); if (I) { ctx.fillStyle = 'rgb(14,16,16)'; ctx.fill(I); }
  ctx.strokeStyle = 'rgb(84,88,86)'; ctx.lineWidth = Math.max(.6, 1.6 * PS(z)); ctx.beginPath(); for (let i = -2; i <= 2; i++) { const dz = Math.sqrt(R * R - (i * 4.6) ** 2) - 1, a = PJ(x + i * 4.6, -.4, z - dz), b = PJ(x + i * 4.6, -.4, z + dz); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
/* silla de tubo de acero con asiento y respaldo de chapa; back = lado del respaldo (+1 al fondo, −1 hacia la cámara).
   De lo lejano a lo cercano: patas del fondo (y el respaldo si está al fondo), asiento, patas de delante (y el respaldo) */
function irSilla(x, z, back = 1) { const w = 21, d = 17, ys = -45, c = [96, 104, 108], seat = [70, 84, 80];
  const pata = (dx, dz, top) => cil3([x + dx, 0, z + dz], [x + dx, top, z + dz], 1.5, c);
  const lado = (dz, resp) => { for (const dx of [-w + 2, w - 2]) pata(dx, dz, resp ? ys - 46 : ys); if (resp) { cil3([x - w + 2, ys - 46, z + dz], [x + w - 2, ys - 46, z + dz], 1.5, c); box3({ x0: x - w + 2, x1: x + w - 2, y0: ys - 42, y1: ys - 20, z0: z + dz - 1, z1: z + dz + 1 }, { front: shc(seat, back > 0 ? .06 : -.22), top: shc(seat, .2), left: shc(seat, -.3), right: shc(seat, -.3) }); } };
  lado(d, back > 0);
  box3({ x0: x - w, x1: x + w, y0: ys - 3, y1: ys, z0: z - d - 2, z1: z + d + 2 }, { top: shc(seat, .15), front: shc(seat, -.15), left: shc(seat, -.3), right: shc(seat, -.3), bottom: shc(seat, -.5) });
  lado(-d, back < 0); }
/* la mesa de interrogatorio: tablero de chapa con canto, patas de tubo cuadrado, travesaño, la argolla y una carpeta; el charco
   de luz de la lámpara sobre el tablero */
function irMesa(lx) { const M = IR.TABLE, y = -M.h, c = IR_ACERO, legs = [[M.x0 + 6, M.z1 - 6], [M.x1 - 6, M.z1 - 6], [M.x0 + 6, M.z0 + 6], [M.x1 - 6, M.z0 + 6]];
  for (const [x, z] of legs.slice(0, 2)) box3({ x0: x - 2.5, x1: x + 2.5, y0: y + 3, y1: 0, z0: z - 2.5, z1: z + 2.5 }, { front: shc(c, -.2), left: shc(c, -.4), right: shc(c, -.3) });
  box3({ x0: M.x0 + 6, x1: M.x1 - 6, y0: -16, y1: -12, z0: M.z1 - 8, z1: M.z1 - 4 }, { front: shc(c, -.3), top: shc(c, -.1) });
  for (const [x, z] of legs.slice(2)) box3({ x0: x - 2.5, x1: x + 2.5, y0: y + 3, y1: 0, z0: z - 2.5, z1: z + 2.5 }, { front: shc(c, -.15), left: shc(c, -.35), right: shc(c, -.25) });
  box3({ x0: M.x0, x1: M.x1, y0: y, y1: y + 4, z0: M.z0, z1: M.z1 }, { top: shc(c, .1), front: shc(c, -.12), left: shc(c, -.3), right: shc(c, -.22), bottom: shc(c, -.55) });
  const top = poly3([[M.x0, y, M.z1], [M.x1, y, M.z1], [M.x1, y, M.z0], [M.x0, y, M.z0]]);
  if (top && CAM.y < y) { ctx.save(); ctx.clip(top); const p = PJ(lx, y, IR.LAMP.z), s = PS(IR.LAMP.z), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 120 * s); g.addColorStop(0, 'rgba(255,236,190,.55)'); g.addColorStop(1, 'rgba(255,236,190,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(p[0] - 130 * s, p[1] - 130 * s, 260 * s, 260 * s); ctx.restore(); }
  /* la carpeta abierta, la argolla y el vaso de agua */
  const fo = poly3([[-250, y - .3, 660], [-190, y - .3, 664], [-188, y - .3, 624], [-248, y - .3, 620]]); if (fo) { ctx.fillStyle = 'rgb(196,170,110)'; ctx.fill(fo); } const pa = poly3([[-244, y - .5, 656], [-196, y - .5, 659], [-194, y - .5, 628], [-242, y - .5, 625]]); if (pa) { ctx.fillStyle = 'rgb(236,230,212)'; ctx.fill(pa); }
  cil3Ring(-140, y - 2, 650, 6, [170, 174, 178], 1.2, true); cil3([-140, y, 650], [-140, y - 3, 650], 2, [110, 114, 118]);
  cil3([-125, y, 625], [-125, y - 12, 625], 3.4, [190, 214, 220], { a: .6, shine: 1.4 });
  /* v5 · el cenicero lleno con el cigarrillo que nadie apura y la taza de café frío */
  irqCenicero(-262, y, 680); cil3([-280, y, 610], [-280, y - 9, 610], 4, [226, 220, 204], { shine: .8 }); { const p = PJ(-280, y - 9, 610), s = PS(610); ctx.fillStyle = 'rgb(60,36,20)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3.4 * s, 1.2 * s, 0, 0, TAU); ctx.fill(); } }
/* v5 · un cenicero de cristal con colillas y el cigarrillo apoyado en el borde, encendido (el humo lo pone la sala con humoSube) */
function irqCenicero(x, y, z) { const s = PS(z); cil3([x, y, z], [x, y - 2.5, z], 7, [150, 160, 166], { a: .8, shine: 1.2 }); const P = poly3(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU; return [x + Math.cos(a) * 5.5, y - 2.6, z + Math.sin(a) * 5.5]; })); if (P) { ctx.fillStyle = 'rgb(70,70,72)'; ctx.fill(P); }
  for (let i = 0; i < 3; i++) { const p = PJ(x - 3 + i * 2.5, y - 3, z - 1 + i), q = PJ(x - 3 + i * 2.5 + 3, y - 3, z + 1 + i); ctx.strokeStyle = 'rgb(220,214,196)'; ctx.lineWidth = Math.max(.6, 1.3 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  const a = PJ(x + 5, y - 3, z), b = PJ(x + 14, y - 3.5, z - 2); ctx.strokeStyle = 'rgb(236,232,222)'; ctx.lineWidth = Math.max(.7, 1.5 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgba(255,120,60,.95)'; ctx.fillRect(b[0] - .8 * s, b[1] - .8 * s, 1.6 * s, 1.6 * s); }
/* la rejilla de vapor: el conducto oscuro detrás del hueco (con resplandor verde al fondo) */
function irConducto(t, op) { const G = IR.GRATE, z0 = G.z, z1 = G.z + G.deep, F = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = c; ctx.fill(P); } };
  F([[G.x0, G.y0, z1], [G.x1, G.y0, z1], [G.x1, G.y1, z1], [G.x0, G.y1, z1]], 'rgb(20,40,36)');
  F([[G.x0, G.y1, z0], [G.x1, G.y1, z0], [G.x1, G.y1, z1], [G.x0, G.y1, z1]], 'rgb(30,36,34)');
  if (CAM.y > G.y0) F([[G.x0, G.y0, z0], [G.x1, G.y0, z0], [G.x1, G.y0, z1], [G.x0, G.y0, z1]], 'rgb(12,16,16)');
  if (CAM.x > G.x0) F([[G.x0, G.y0, z0], [G.x0, G.y0, z1], [G.x0, G.y1, z1], [G.x0, G.y1, z0]], 'rgb(18,24,22)');
  if (CAM.x < G.x1) F([[G.x1, G.y0, z0], [G.x1, G.y0, z1], [G.x1, G.y1, z1], [G.x1, G.y1, z0]], 'rgb(24,30,28)');
  const c = PJ(G.x, (G.y0 + G.y1) / 2, z1 - 4); LGT(c[0], c[1], 110 * PS(z1), '110,255,200', .12 + .25 * op); }
/* la tapa de la rejilla: marco y lamas inclinadas; gira sobre su borde derecho hacia la sala (op 0…1) */
function irTapa(op) { const G = IR.GRATE, a = sm(op) * 1.95, w = G.x1 - G.x0, hz = G.z - 1.5, d = [-Math.cos(a), -Math.sin(a)], n = [Math.sin(a), -Math.cos(a)];
  const P = (u, y, k = 0) => [G.x1 + d[0] * u + n[0] * k, y, hz + d[1] * u + n[1] * k], c = [104, 110, 112];
  const Q = (pts, col) => { const R = poly3(pts); if (R) { ctx.fillStyle = cssc(col); ctx.fill(R); } };
  /* lamas: de abajo arriba, cada una una chapa inclinada hacia la sala */
  for (let i = 0; i < 8; i++) { const y = G.y1 - 8 - i * 12.2; Q([P(4, y, 0), P(w - 4, y, 0), P(w - 4, y - 9, 4), P(4, y - 9, 4)], shc(c, i % 2 ? -.12 : -.05)); const e = poly3([P(4, y, 0), P(w - 4, y, 0), P(w - 4, y - .8, .4), P(4, y - .8, .4)]); if (e) { ctx.fillStyle = 'rgba(220,226,226,.4)'; ctx.fill(e); } }
  for (const [u0, u1, y0, y1] of [[0, w, G.y0, G.y0 + 5], [0, w, G.y1 - 5, G.y1], [0, 5, G.y0, G.y1], [w - 5, w, G.y0, G.y1]]) Q([P(u0, y0, 1.5), P(u1, y0, 1.5), P(u1, y1, 1.5), P(u0, y1, 1.5)], c);
  for (const y of [G.y0 + 14, G.y1 - 14]) cil3([G.x1 + 2, y, hz], [G.x1 + 2, y + 10, hz], 2, [70, 72, 76]); }
/* la lámpara de interrogatorio: pantalla de esmalte verde con el interior blanco y la bombilla; cuelga de su cable */
function irLampara(x, y, z, top) { const p0 = PJ(top[0], top[1], z), c = PJ(x, y, z), s = PS(z); ctx.strokeStyle = 'rgb(14,14,16)'; ctx.lineWidth = Math.max(.6, 1.3 * s); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(c[0], c[1] - 24 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(30,30,30)'; ctx.fillRect(c[0] - 4 * s, c[1] - 27 * s, 8 * s, 7 * s);
  const g = ctx.createLinearGradient(c[0] - 34 * s, 0, c[0] + 34 * s, 0); g.addColorStop(0, 'rgb(24,56,44)'); g.addColorStop(.35, 'rgb(70,128,100)'); g.addColorStop(1, 'rgb(16,40,32)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(c[0] - 34 * s, c[1]); ctx.quadraticCurveTo(c[0] - 30 * s, c[1] - 16 * s, c[0] - 8 * s, c[1] - 21 * s); ctx.lineTo(c[0] + 8 * s, c[1] - 21 * s); ctx.quadraticCurveTo(c[0] + 30 * s, c[1] - 16 * s, c[0] + 34 * s, c[1]); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,246,220,1)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 32 * s, 5.5 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(200,236,214,.35)'; ctx.beginPath(); ctx.ellipse(c[0] - 12 * s, c[1] - 12 * s, 7 * s, 2.5 * s, -.5, 0, TAU); ctx.fill(); }
/* el espejo espía: cristal oscuro un poco hundido con el reflejo de la lámpara y su marco de acero con volumen */
function irEspejo(lx) { const M = IR.MIRROR, z = IR.ZB + 3, P = poly3([[M.x0, M.y0, z], [M.x1, M.y0, z], [M.x1, M.y1, z], [M.x0, M.y1, z]]); if (!P) return;
  const a = PJ(M.x0, M.y0, z), b = PJ(M.x1, M.y1, z), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, 'rgb(34,42,48)'); g.addColorStop(.5, 'rgb(22,28,32)'); g.addColorStop(1, 'rgb(30,36,40)'); ctx.fillStyle = g; ctx.fill(P);
  ctx.save(); ctx.clip(P); const r = PJ(lx * .6 - 40, -200, z), s = PS(z), rg = ctx.createRadialGradient(r[0], r[1], 0, r[0], r[1], 70 * s); rg.addColorStop(0, 'rgba(255,236,190,.45)'); rg.addColorStop(1, 'rgba(255,236,190,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rg; ctx.fillRect(r[0] - 80 * s, r[1] - 80 * s, 160 * s, 160 * s);
  ctx.fillStyle = 'rgba(255,255,255,.07)'; for (const [u, w] of [[.12, .1], [.3, .04], [.62, .14]]) { const q = poly3([[lerp(M.x0, M.x1, u), M.y0, z], [lerp(M.x0, M.x1, u + w), M.y0, z], [lerp(M.x0, M.x1, u + w - .12), M.y1, z], [lerp(M.x0, M.x1, u - .12), M.y1, z]]); if (q) ctx.fill(q); } ctx.restore(); }
function irMarcoEspejo() { const M = IR.MIRROR, z0 = IR.ZB - 5, z1 = IR.ZB, c = [70, 76, 80], B = (x0, x1, y0, y1) => box3({ x0, x1, y0, y1, z0, z1 }, { front: c, top: shc(c, .25), bottom: shc(c, -.4), left: shc(c, -.2), right: shc(c, -.3) });
  B(M.x0 - 7, M.x1 + 7, M.y0 - 7, M.y0); B(M.x0 - 7, M.x1 + 7, M.y1, M.y1 + 9); B(M.x0 - 7, M.x0, M.y0, M.y1); B(M.x1, M.x1 + 7, M.y0, M.y1); }
/* ---------- la sala ---------- */
function drawInterrogatorio(t, o = {}) {
  irSol(); SOL.on = 1; lightsBegin(); T0();
  const L = IR.LAMP, sw = Math.sin(t * 1.3) * (o.swing ?? .05), lx = L.x + Math.sin(sw) * L.len, ly = IR.Y0 + Math.cos(sw) * L.len, op = o.grate ?? 0, G = IR.GRATE, M = IR.TABLE, W_ = IR.WIN, Dd = IR.DOOR;
  const occ = []; for (let z = W_.z0 + 16; z < W_.z1 - 4; z += 16) occ.push({ pts: [[W_.x - 2, W_.y0, z - 1.4], [W_.x - 2, W_.y0, z + 1.4], [W_.x - 2, W_.y1, z + 1.4], [W_.x - 2, W_.y1, z - 1.4]], a: .88 });
  occ.push({ pts: [[M.x0, -M.h, M.z0], [M.x1, -M.h, M.z0], [M.x1, -M.h, M.z1], [M.x0, -M.h, M.z1]], a: .9 }); SOL.dyn = o.dyn || [];
  /* lo que hay detrás de los huecos: el patio de luces tras el tragaluz, el conducto, la puerta hundida y el cristal del espejo */
  vplane(AVX.iout, [W_.x + 60, W_.z1 + 60], [W_.x + 60, W_.z0 - 60], W_.y0 - 50, W_.y1 + 40);
  irConducto(t, op);
  holeReveal('z', IR.ZB, Dd.x0, Dd.x1, Dd.y0, 0, 9, [80, 92, 92]); vplane(AVX.idoor, [Dd.x0, IR.ZB + 9], [Dd.x1, IR.ZB + 9], Dd.y0, 0);
  holeReveal('z', IR.ZB, IR.MIRROR.x0, IR.MIRROR.x1, IR.MIRROR.y0, IR.MIRROR.y1, 3, [60, 66, 70]); irEspejo(lx);
  holeReveal('z', IR.ZB, G.x0, G.x1, G.y0, G.y1, 8, [70, 76, 76]);
  /* techo y suelo: la luna en rayas, la sombra de la mesa y las sillas, el charco de la lámpara */
  avHplaneRow(AVX.ic, IR.X0, IR.X1, IR.ZF, IR.ZB, IR.Y0, { k: 2 });
  avHplaneRow(AVX.if, IR.X0, IR.X1, IR.ZF, IR.ZB, 0); irSumidero();
  const LMP = { x: lx, y: ly + 1, z: L.z, r0: 30, rf: 215, col: [255, 226, 170], k: 1, vol: .36, glow: 200 }; conoLuz(LMP);
  solOn({ id: 'floor', t: 'h', y: 0, x0: IR.X0, x1: IR.X1, z0: IR.ZF, z1: IR.ZB, occ });
  { ctx.save(); ctx.globalCompositeOperation = 'multiply'; const sh = (x0, x1, z0, z1, a) => { const P = poly3([[x0, -.3, z1], [x1, -.3, z1], [x1, -.3, z0], [x0, -.3, z0]]); if (P) { ctx.globalAlpha = a; ctx.fillStyle = 'rgb(40,36,40)'; ctx.fill(P); } };
    sh(M.x0 - 10 + (M.x0 - lx) * .05, M.x1 + 10, M.z0 - 8, M.z1 + 8, .6); sh(M.x0 + 20, M.x1 - 20, M.z0 + 15, M.z1 - 15, .4); sh(-262, -218, 528, 562, .4); sh(-222, -178, 708, 746, .35); ctx.restore(); }
  /* paredes (con los huecos ya recortados en la textura) */
  vplane(AVX.iwB, [IR.X0, IR.ZB], [IR.X1, IR.ZB], IR.Y0, 0);
  avVplaneCol(AVX.iwL, [IR.X0, IR.ZF], [IR.X0, IR.ZB], IR.Y0, 0);
  holeReveal('x', W_.x, W_.z0, W_.z1, W_.y0, W_.y1, 30, [96, 108, 104]);
  avVplaneCol(AVX.iwR, [IR.X1, IR.ZB], [IR.X1, IR.ZF], IR.Y0, 0);
  /* los barrotes del tragaluz, la tubería del vapor que baja a la rejilla y la del techo, el reloj */
  for (let z = W_.z0 + 16; z < W_.z1 - 4; z += 16) cil3([W_.x - 2, W_.y1, z], [W_.x - 2, W_.y0, z], 1.6, [30, 34, 40]);
  cil3([W_.x - 3, (W_.y0 + W_.y1) / 2, W_.z0], [W_.x - 3, (W_.y0 + W_.y1) / 2, W_.z1], 1.8, [36, 40, 46]);
  { const c = PJ(W_.x, (W_.y0 + W_.y1) / 2, (W_.z0 + W_.z1) / 2); LGT(c[0], c[1], 260 * PS(W_.z0), '176,204,255', .3); }
  cil3([IR.X0, IR.Y0 + 22, IR.ZB - 10], [IR.X1, IR.Y0 + 22, IR.ZB - 10], 5, [70, 84, 80], { shine: .9 });
  cil3([G.x1 - 18, IR.Y0 + 22, IR.ZB - 10], [G.x1 - 18, G.y0 - 6, IR.ZB - 10], 4.4, [70, 84, 80], { shine: .9 }); cil3([G.x1 - 18, G.y0 - 30, IR.ZB - 10], [G.x1 - 18, G.y0 - 18, IR.ZB - 10], 6, [56, 66, 64]);
  for (const x of [-250, 0, 250]) cil3([x, IR.Y0 + 22, IR.ZB - 1], [x, IR.Y0 + 22, IR.ZB - 15], 1.4, [40, 44, 44]);
  avReloj(t, 30, -235, IR.ZB - 1, 15, 21 + 52 / 60);
  { const c = PJ((Dd.x0 + Dd.x1) / 2, -160, IR.ZB); LGT(c[0], c[1], 60 * PS(IR.ZB), '255,226,170', .15); }
  /* la lista: marcos, tapa de la rejilla, mesa, sillas, lámpara, personajes (lo de detrás del fondo, recortado al hueco) y polvo */
  put(IR.ZB - 5.5, () => { irMarcoEspejo(); cil3([Dd.x1 - 22, -100, IR.ZB + 7], [Dd.x1 - 22, -100, IR.ZB + 1], 1.6, [170, 176, 180]); cil3([Dd.x1 - 22, -100, IR.ZB + 1], [Dd.x1 - 36, -100, IR.ZB + 1], 2, [190, 196, 200], { shine: 1.3 }); });
  { const a = sm(op) * 1.95, kz = G.z - 1.5 - Math.sin(a) * (G.x1 - G.x0) / 2; put(Math.min(G.z - 2, kz), () => irTapa(op)); }
  if ((o.steam ?? 0) > .01) put(G.z - 9, () => steamCols(t, { x: G.x - 10, y: G.y1 - 10, z: G.z - 6 }, { n: 5, h: 170, w: 3.2, a: .4 * o.steam, sway: 20, col: [230, 240, 236] }));
  /* v5 · la sombra de contacto de la mesa; el humo del cigarrillo, que sube y se tuerce en el cono de la lámpara; la gotera de la tubería del vapor con su charquito */
  put(M.z1, () => sombraContacto(M.x0, M.x1, M.z0, M.z1, { r: 16, a: .3 }));
  put(M.z0 + 40, () => irMesa(lx));
  put(M.z0 + 39, () => humoSube(t, -248, -M.h - 5, 678, { n: 8, per: 6, h: 120, r: 26, wx: 30, a: .32, col: [220, 222, 226] }));
  put(G.z - 12, () => { charcoLluvia(t, G.x1 - 18, G.z - 16, 18, 6, { col: [30, 40, 40], rain: .3, a: .5 }); goteraCae(t, G.x1 - 18, G.y0 - 24, 0, G.z - 16, 2.8, .4); }); put(728, () => irSilla(-200, 724, 1)); put(530, () => irSilla(-240, 545, -1));
  put(L.z - 30, () => irLampara(lx, ly, L.z, [L.x, IR.Y0]));
  const hole = [[G.x0, G.y0, IR.ZB], [G.x1, G.y0, IR.ZB], [G.x1, G.y1, IR.ZB], [G.x0, G.y1, IR.ZB]];
  const putIR = (z, f) => z > IR.ZB - .5 ? put(z, () => { const P = poly3(hole); if (!P) return; ctx.save(); ctx.clip(P); f(); ctx.restore(); }) : put(z, f);
  if (o.items) o.items(putIR, t);
  dustPut(avMotas(dustAmbient(t, { x0: IR.X0 + 10, x1: IR.X1 - 10, y0: IR.Y0 + 14, y1: -6, z0: 200, z1: IR.ZB - 12 }, 900, 31), 110), { bands: [[0, 450], [450, 560], [560, 650], [650, 2000]], dim: .03, bright: 1, size: 1.2, dcol: [160, 176, 180] });
  flush();
  tint('60,72,90', .28);
  avShafts(SOL.shaft, [[1, 0], [0, IR.X0], [2, IR.ZF]]); conoVol(LMP);
  if (o.fx) o.fx(t);
  lightsComp(0);
}

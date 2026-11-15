/* =====================================================================
   AGUA PASADA v4 · A.L.M.A. A MEDIO MONTAR: el almacén vacío de objetos perdidos de Don Caudal (por dentro y por fuera)
   La noche de la película el equipo ocupa el almacén tal cual está: ladrillo desnudo y sucio, vigas y columnas de hierro, suelo de
   hormigón con manchas, cajas de objetos perdidos apiladas, estanterías de angular medio vacías, sábanas sobre bultos, el papel de
   estraza clavado al ladrillo con el hilo rojo, la cafetera de la Tetera sobre un cajón y bombillas desnudas colgando de un cable.
   Luz como la habitación de Teo: la farola de sodio de la calle entra por las ventanas altas de fábrica de la pared izquierda (franjas
   con las sombras de los montantes, de las tablas que tapan los cristales rotos y de las columnas; haces en el aire con el polvo
   brillando dentro) y cada bombilla con su cono. A la mañana siguiente (epílogo) el sol entra por las mismas ventanas; el pueblo ha
   traído dos mesas plegables y sillas desparejadas y alguien ha pintado A.L.M.A. en una sábana. Nada de neón.
   Planta (cm, la cámara mira hacia +z):
     · nave x −760…760, de z 120 a la pared del fondo z 1200; techo de tablas a y −480; vigas en I en z 520 y 860 sobre cuatro
       columnas de fundición (x −300 y 380)
     · pared izquierda x −760 (muro de 34): tres ventanas altas de fábrica (z 280…520, 580…820, 880…1120; y −440…−250), 6 × 4 cristales
     · pared del fondo: el papel de estraza con el plan (x −220…220, y −330…−110), el interruptor de cuchilla (x −490), el reloj (x 590)
     · la jaula de objetos perdidos en la esquina del fondo a la izquierda (x −748…−540, z 945…1196, 236 de alto) con puerta y candado
     · estanterías de angular contra la pared derecha (z 300…520 y 580…800); el bidón de paraguas (695, 1130); la sábana del piano (520, 1110)
     · el cajón-laboratorio de la Tetera en AL.LAB (400, 600), 82 de alto (ella encima), y la cafetera en otro cajón a su izquierda
     · de noche, una puerta vieja sobre dos cajones hace de mesa, con la máquina de escribir del acta (AL.NT, 560, 700); de día, las mesas
       plegables del pueblo T1 (−20, 530, tablero a 50: Ramiro, sentado en y 30 en (−40, 600), asoma por encima) y T2 (−440, 800), y las
       sillas desparejadas; las cajas donde Lina deja la maceta (−705, 645, 120 de alto); palés, un paraguas abierto secándose
     · lo que quedaría pegado al objetivo (a menos de 1,5 m delante de la cámara) no se dibuja: no tapa medio cuadro
     · bombillas AL.LAMPS (se encienden una a una), colgadas del cable que corre por las vigas
   drawAlma(t, o): o.mode 'noche' | 'madrugada' | 'dia'; o.lamps (0…1 o una por bombilla); o.board (0…1: fotos e hilo rojo); o.hour (el
     reloj); o.shaft; o.items(put, t); o.fx(t); o.cellOpen (0…1 la puerta de la jaula); o.rain (gotas en los cristales); o.sign (la sábana
     A.L.M.A., de día por defecto); o.tables (mesas plegables, de día por defecto); o.names se ignora
   ===================================================================== */
const AL = { X0: -760, X1: 760, ZF: 120, ZB: 1200, Y0: -480, WINS: [[280, 520], [580, 820], [880, 1120]], WY: [-440, -250], WT: 34,
  LAB: { x: 400, z: 600 }, CAGE: { x0: -748, x1: -540, z0: 945, z1: 1197, y0: -236 }, BOARD: { x0: -220, x1: 220, y0: -330, y1: -110 },
  T1: { x: -20, z: 530, w: 130, d: 60 }, T2: { x: -440, z: 800, w: 140, d: 60 }, NT: { x: 560, z: 700, w: 160, d: 64 }, COLS: [[-300, 520], [-300, 860], [380, 520], [380, 860]], BEAMS: [520, 860],
  LAMPS: [[-440, 700], [-30, 560], [400, 620], [-250, 980], [260, 940]], LAMPY: [-300, -290, -314, -322, -304],
  /* cristales tapados con tablas [ventana, col0, fila0, col1, fila1] y rotos [ventana, col, fila] (6 columnas de 40, 4 filas de 47,5) */
  BOARDED: [[0, 4, 0, 5, 1], [1, 0, 2, 1, 3], [2, 2, 0, 3, 0], [2, 5, 2, 5, 3]], BROKEN: [[0, 1, 1], [0, 3, 3], [1, 4, 0], [1, 2, 2], [2, 0, 1], [2, 4, 3]] };
AL.CELL = AL.CAGE;
const ALX = {};
const ALM_SODIO = [255, 172, 92], ALM_BOMB = [255, 214, 152];
/* la luz por las ventanas: la farola de sodio (de noche, empinada) o el sol de la mañana (más tendido: llega al centro y a la pared del fondo) */
function almaSol(mode) {
  SOL.win = { x: AL.X0 - 30, z0: AL.WINS[0][0] + 3, z1: AL.WINS[AL.WINS.length - 1][1] - 3, y0: AL.WY[0], y1: AL.WY[1] }; SOL.n = 4; SOL.open = .9; SOL.gapTop = 0; SOL.d = null; SOL.ambA = 0; SOL.amb = [60, 60, 100];
  if (mode === 'dia') { SOL.dir = [1, .42, .4]; SOL.col = [255, 208, 136]; SOL.k = 1.4; SOL.shaft = .17; }
  else if (mode === 'madrugada') { SOL.dir = [1, .62, .3]; SOL.col = ALM_SODIO; SOL.k = 1.3; SOL.shaft = .13; }
  else { SOL.dir = [1, .62, .3]; SOL.col = ALM_SODIO; SOL.k = 1.45; SOL.shaft = .16; }
}
/* ¿el punto (z, y) del plano de las ventanas deja pasar la luz? (cristal o hueco, no tabla ni machón) */
function almaPane(z, y) { if (y < AL.WY[0] || y > AL.WY[1]) return false; for (let k = 0; k < AL.WINS.length; k++) { const [z0, z1] = AL.WINS[k]; if (z < z0 || z > z1) continue;
  const c = Math.floor((z - z0) / 40), r = Math.floor((y - AL.WY[0]) / 47.5); for (const [kk, c0, r0, c1, r1] of AL.BOARDED) if (kk === k && c >= c0 && c <= c1 && r >= r0 && r <= r1) return false; return true; } return false; }
/* oclusores de la luz en el plano de las ventanas: montantes, marcos, machones entre ventanas, tablas; y las columnas */
function almaOcc() { if (ALX.occ) return ALX.occ; const o = [], x = AL.X0 - 30, [y0, y1] = AL.WY, Q = (za, zb, ya, yb, a = .95) => o.push({ pts: [[x, ya, za], [x, ya, zb], [x, yb, zb], [x, yb, za]], a });
  /* (pocos oclusores: cada uno es un relleno más por receptor) los montantes; los machones entre ventanas con los marcos de los dos lados */
  AL.WINS.forEach(([z0]) => { for (let c = 1; c < 6; c++) { const z = z0 + c * 40; Q(z - 1.8, z + 1.8, y0, y1, .92); } });
  for (let k = 0; k < AL.WINS.length - 1; k++) Q(AL.WINS[k][1] - 3, AL.WINS[k + 1][0] + 3, y0, y1);
  for (const [k, c0, r0, c1, r1] of AL.BOARDED) { const z0 = AL.WINS[k][0]; Q(z0 + c0 * 40, z0 + (c1 + 1) * 40, y0 + r0 * 47.5, y0 + (r1 + 1) * 47.5, .97); }
  for (const [cx, cz] of AL.COLS) if (cx < 0) o.push({ pts: [[cx, AL.Y0 + 34, cz - 12], [cx, AL.Y0 + 34, cz + 12], [cx, 0, cz + 12], [cx, 0, cz - 12]], a: .88 });
  return (ALX.occ = o); }
/* ---------- pintar (una vez) ---------- */
function almaPaint() {
  const W_ = AL.X1 - AL.X0, H_ = -AL.Y0, D_ = AL.ZB - AL.ZF;
  const brk = { cols: [[118, 66, 50], [134, 78, 58], [104, 58, 46], [146, 92, 70], [96, 54, 44], [126, 84, 66], [112, 70, 54]], mortar: [140, 130, 116], soot: 22, wash: .32 };
  ALX.back = matBrick(W_, H_, { seed: 701, ...brk }); almaBack(ALX.back);
  ALX.left = matBrick(D_, H_, { seed: 702, ...brk, wash: .4 }); almaLeft(ALX.left);
  ALX.right = matBrick(D_, H_, { seed: 703, ...brk }); almaRight(ALX.right);
  ALX.floor = matConcrete(W_, D_, { seed: 704, c: [124, 120, 112], slab: 160, cracks: 40, d: .9 }); almaSuelo(ALX.floor);
  ALX.ceil = matWood(W_, D_, { seed: 705, c: [84, 70, 58], plank: 15, gap: 2.4, d: .6 }); { const g = ALX.ceil.g; for (let i = 0; i < 26; i++) { const x = hsh(i, 7) * W_, y = hsh(i, 8) * D_, r = 40 + hsh(i, 9) * 120, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(20,16,14,.45)'); gr.addColorStop(1, 'rgba(20,16,14,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }
  for (const [T, k] of [[ALX.back, .3], [ALX.left, .42], [ALX.right, .4], [ALX.floor, .26], [ALX.ceil, .55]]) texShade(T, [70, 62, 84], k);
  /* los huecos de las ventanas se recortan de la pared izquierda después de sombrear */
  { const g = ALX.left.g; g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; for (const [z0, z1] of AL.WINS) g.fillRect(z0 - AL.ZF, AL.WY[0] - AL.Y0, z1 - z0, AL.WY[1] - AL.WY[0]); g.restore(); }
  ALX.glass = AL.WINS.map((_, k) => almaVidrioPaint(k)); ALX.outN = almaFueraVista(false); ALX.outD = almaFueraVista(true);
  ALX.cajas = almaCajasPaint(); almaBoardPaint(); ALX.malla = mallaTex(64, 240, { cell: 7, col: [150, 150, 140], lw: 1 });
  ALX.sign = almaCartelPaint(); ALX.door = matWood(170, 78, { seed: 706, c: [96, 112, 104], plank: 78 }); { const g = ALX.door.g; for (const [x, y, w, h] of [[14, 10, 64, 26], [92, 10, 64, 26], [14, 42, 64, 26], [92, 42, 64, 26]]) { g.strokeStyle = 'rgba(30,36,34,.55)'; g.lineWidth = 2; g.strokeRect(x, y, w, h); g.strokeStyle = 'rgba(220,230,220,.25)'; g.lineWidth = 1; g.strokeRect(x + 2, y + 2, w - 4, h - 4); } for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(200,190,160,${hsh(i, 3) * .3})`; g.fillRect(hsh(i, 4) * 170, hsh(i, 5) * 78, 2 + hsh(i, 6) * 10, 1 + hsh(i, 7) * 3); } texShade(ALX.door, [70, 62, 84], .2); }
  ALX.tablero = (() => { const T = tex(140, 64, 2), g = T.g; g.fillStyle = 'rgb(214,208,192)'; g.fillRect(0, 0, 140, 64); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${hsh(i, 1) < .5 ? '120,110,100' : '255,250,240'},${hsh(i, 2) * .2})`; g.beginPath(); g.arc(hsh(i, 3) * 140, hsh(i, 4) * 64, 1 + hsh(i, 5) * 6, 0, TAU); g.fill(); } g.strokeStyle = 'rgba(90,80,70,.5)'; g.lineWidth = 1.2; g.strokeRect(1, 1, 138, 62); return T; })();
  almaFuera();
}
/* la pared del fondo: rótulo estarcido viejo, conducto eléctrico, manchas de humedad, tiza de inventario */
function almaBack(T) { const g = T.g, X = x => x - AL.X0, Y = y => y - AL.Y0, r = mulberry32(711);
  g.save(); g.globalAlpha = .42; g.fillStyle = 'rgb(232,226,206)'; g.font = '46px "Bebas Neue", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('OBJETOS PERDIDOS · SECCIÓN B', X(-700), Y(-430)); g.font = '26px "Bebas Neue", sans-serif'; g.fillText('CAUDAL & HIJOS', X(-690), Y(-392));
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { g.globalAlpha = .5 + r() * .5; g.beginPath(); g.ellipse(X(-700) + r() * 640, Y(-450) + r() * 70, 1 + r() * 7, 1 + r() * 4, r() * 3, 0, TAU); g.fill(); } g.restore();
  /* el conducto eléctrico (tubo gris) que corre arriba y baja al interruptor */
  g.fillStyle = 'rgb(92,96,98)'; g.fillRect(0, Y(-462), T.w, 6); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, Y(-462), T.w, 1.5); for (let x = 40; x < T.w; x += 150) { g.fillStyle = 'rgb(66,70,72)'; g.fillRect(x, Y(-464), 5, 10); }
  g.fillStyle = 'rgb(92,96,98)'; g.fillRect(X(-492), Y(-462), 6, 230); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(X(-492), Y(-462), 1.4, 230);
  /* el cuadro del interruptor de cuchilla */ g.fillStyle = 'rgb(70,76,74)'; g.fillRect(X(-515), Y(-232), 52, 74); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(X(-515), Y(-232), 52, 2); g.fillStyle = 'rgb(220,190,40)'; g.beginPath(); g.moveTo(X(-489), Y(-226)); g.lineTo(X(-481), Y(-212)); g.lineTo(X(-497), Y(-212)); g.closePath(); g.fill(); g.fillStyle = 'rgb(30,30,30)'; g.font = '700 7px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('!', X(-489), Y(-215));
  /* la placa de PROHIBIDO FUMAR, oxidada */ g.save(); g.translate(X(690), Y(-250)); g.rotate(.03); g.fillStyle = 'rgb(226,220,206)'; g.fillRect(-36, -16, 72, 32); g.fillStyle = 'rgb(176,40,36)'; g.fillRect(-36, -16, 72, 7); g.fillStyle = 'rgb(60,40,34)'; g.font = '13px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('PROHIBIDO FUMAR', 0, 9); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(140,70,30,${.3 + r() * .4})`; g.beginPath(); g.arc(-36 + r() * 72, -16 + r() * 32, .6 + r() * 2.6, 0, TAU); g.fill(); } g.restore();
  /* tiza: cuentas de inventario junto a la jaula */ g.strokeStyle = 'rgba(230,226,214,.55)'; g.lineWidth = 1.2; for (let k = 0; k < 4; k++) { const x0 = X(-520) + k * 16; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x0 + i * 3, Y(-300)); g.lineTo(x0 + i * 3 + 1, Y(-284)); g.stroke(); } g.beginPath(); g.moveTo(x0 - 2, Y(-286)); g.lineTo(x0 + 12, Y(-298)); g.stroke(); }
  g.fillStyle = 'rgba(230,226,214,.5)'; g.font = '700 13px "Caveat", cursive'; g.textAlign = 'left'; g.fillText('INV. 1998 — revisado', X(-525), Y(-312));
  /* humedad: manchas oscuras con cerco de salitre, bajando desde las juntas */
  for (let i = 0; i < 9; i++) { const x = r() * T.w, y = Y(-200) + r() * 160, rr = 40 + r() * 110, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(30,26,26,.3)'); gr.addColorStop(.85, 'rgba(30,26,26,.12)'); gr.addColorStop(.95, 'rgba(220,214,196,.12)'); gr.addColorStop(1, 'rgba(220,214,196,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  /* el cerco donde estuvo colgado algo durante años (un cartel ya no está) */ g.strokeStyle = 'rgba(40,30,26,.3)'; g.lineWidth = 3; g.strokeRect(X(250), Y(-350), 110, 150);
}
/* la pared izquierda (vista de lado, u = z): regueros de agua bajo cada ventana y un extintor viejo pintado */
function almaLeft(T) { const g = T.g, Y = y => y - AL.Y0, r = mulberry32(712);
  for (const [z0, z1] of AL.WINS) for (let i = 0; i < 14; i++) { const u = z0 - AL.ZF + r() * (z1 - z0), L = 60 + r() * 200, gr = g.createLinearGradient(0, Y(AL.WY[1]), 0, Y(AL.WY[1]) + L); gr.addColorStop(0, 'rgba(26,22,22,.45)'); gr.addColorStop(1, 'rgba(26,22,22,0)'); g.fillStyle = gr; g.fillRect(u, Y(AL.WY[1]), 3 + r() * 9, L); }
  /* el alféizar de piedra bajo cada hueco */ for (const [z0, z1] of AL.WINS) { g.fillStyle = 'rgb(150,140,124)'; g.fillRect(z0 - AL.ZF - 8, Y(AL.WY[1]), z1 - z0 + 16, 9); g.fillStyle = 'rgba(40,34,30,.5)'; g.fillRect(z0 - AL.ZF - 8, Y(AL.WY[1]) + 9, z1 - z0 + 16, 3); }
  g.fillStyle = 'rgb(150,40,34)'; g.fillRect(250 - AL.ZF, Y(-150), 16, 46); g.fillStyle = 'rgb(40,40,40)'; g.fillRect(252 - AL.ZF, Y(-158), 12, 8); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(252 - AL.ZF, Y(-148), 3, 40);
  for (let i = 0; i < 5; i++) { const x = r() * T.w, y = Y(-60) + r() * 50, rr = 60 + r() * 80, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(30,26,26,.3)'); gr.addColorStop(1, 'rgba(30,26,26,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); } }
/* la pared derecha (u desde el fondo): el portón de carga corredero, cerrado y oxidado, con su riel */
function almaRight(T) { const g = T.g, Y = y => y - AL.Y0, U_ = z => AL.ZB - z, r = mulberry32(713), a = U_(1150), b = U_(870);
  g.fillStyle = 'rgb(84,92,96)'; g.fillRect(a, Y(-330), b - a, 330); for (let x = a; x < b; x += 14) { g.fillStyle = 'rgba(20,24,26,.35)'; g.fillRect(x, Y(-330), 2, 330); g.fillStyle = 'rgba(220,230,236,.12)'; g.fillRect(x + 2, Y(-330), 2, 330); }
  for (let i = 0; i < 30; i++) { const x = a + r() * (b - a), L = 20 + r() * 140, gr = g.createLinearGradient(0, Y(-330 + r() * 200), 0, Y(-330) + L + 200); gr.addColorStop(0, 'rgba(130,64,30,.5)'); gr.addColorStop(1, 'rgba(130,64,30,0)'); g.fillStyle = gr; g.fillRect(x, Y(-330) + r() * 200, 2 + r() * 6, L); }
  g.fillStyle = 'rgb(46,48,50)'; g.fillRect(a - 30, Y(-346), b - a + 60, 12); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(a - 30, Y(-346), b - a + 60, 2);
  g.fillStyle = 'rgba(232,226,206,.5)'; g.font = '40px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('MUELLE 2', (a + b) / 2, Y(-250));
  g.fillStyle = 'rgb(92,96,98)'; g.fillRect(0, Y(-462), T.w, 6); }
/* el suelo: manchas de aceite, cercos de óxido de bidones, rayas amarillas viejas, roderas, el camino gastado y la mugre en los bordes */
function almaSuelo(T) { const g = T.g, r = mulberry32(721), U_ = x => x - AL.X0, V = z => AL.ZB - z;
  g.save(); g.globalAlpha = .38; for (const x of [-620, 600]) { for (let z = 160; z < 1180; z += 24) { if (r() < .25) continue; g.fillStyle = `rgba(206,170,60,${.4 + r() * .5})`; g.fillRect(U_(x) + (r() - .5) * 2, V(z), 8, 16 + r() * 8); } } g.restore();
  for (let i = 0; i < 22; i++) { const x = r() * T.w, y = r() * T.h, rr = 8 + r() * 46; g.fillStyle = `rgba(24,22,24,${.18 + r() * .2})`; g.beginPath(); for (let k = 0; k <= 14; k++) { const a = k / 14 * TAU, q = rr * (.6 + .4 * N2(k * .5 + i, i)); k ? g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * .7) : g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q * .7); } g.fill(); g.strokeStyle = 'rgba(80,70,90,.12)'; g.lineWidth = 1.2; g.stroke(); }
  for (let i = 0; i < 9; i++) { const x = r() * T.w, y = r() * T.h, rr = 26 + r() * 10; g.strokeStyle = `rgba(110,56,26,${.18 + r() * .2})`; g.lineWidth = 2 + r() * 3; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.stroke(); }
  g.save(); g.lineCap = 'round'; for (const [x0, z0, x1, z1] of [[-500, 140, 200, 1150], [-460, 140, 240, 1150]]) { g.strokeStyle = 'rgba(30,28,30,.12)'; g.lineWidth = 6; g.beginPath(); g.moveTo(U_(x0), V(z0)); g.bezierCurveTo(U_(x0 + 200), V(600), U_(x1 - 300), V(900), U_(x1), V(z1)); g.stroke(); } g.restore();
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(200,196,184)'; for (let k = 0; k < 5; k++) { g.globalAlpha = .035; g.lineWidth = 120 - k * 20; g.beginPath(); g.moveTo(U_(0), V(130)); g.quadraticCurveTo(U_(-80), V(700), U_(0), V(1100)); g.stroke(); } g.restore();
  /* la mugre que se junta contra las paredes */ for (const [x, y, w, h, dx, dy] of [[0, 0, T.w, 70, 0, 1], [0, 0, 70, T.h, 1, 0], [T.w - 70, 0, 70, T.h, -1, 0]]) { const gr = g.createLinearGradient(dx < 0 ? T.w : x, y, dx < 0 ? T.w - 70 : x + 70 * dx, y + 70 * dy); gr.addColorStop(0, 'rgba(36,30,28,.5)'); gr.addColorStop(1, 'rgba(36,30,28,0)'); g.fillStyle = gr; g.fillRect(x, y, w, h); }
  /* el sumidero junto a la pared izquierda */ g.fillStyle = 'rgb(36,36,38)'; g.fillRect(U_(-700) - 18, V(300) - 18, 36, 36); g.fillStyle = 'rgb(16,16,18)'; for (let i = 0; i < 5; i++) g.fillRect(U_(-700) - 15 + i * 6.6, V(300) - 15, 3, 30); }
/* ---------- los cristales de las ventanas (textura con el marco de acero, cristales sucios, rotos y tablas clavadas) ---------- */
function almaVidrioPaint(k) { const [z0, z1] = AL.WINS[k], w = z1 - z0, h = AL.WY[1] - AL.WY[0], T = tex(w, h, 2.2), g = T.g, r = mulberry32(740 + k), ph = h / 4;
  const broken = (c, rr) => AL.BROKEN.some(b => b[0] === k && b[1] === c && b[2] === rr), board = (c, rr) => AL.BOARDED.find(b => b[0] === k && c >= b[1] && c <= b[3] && rr >= b[2] && rr <= b[4]);
  for (let c = 0; c < 6; c++) for (let rr = 0; rr < 4; rr++) { const x = c * 40, y = rr * ph;
    if (board(c, rr)) continue;
    if (broken(c, rr)) { /* esquirlas pegadas al marco */ g.fillStyle = 'rgba(170,186,186,.55)'; for (let s = 0; s < 3; s++) { const e = (r() * 4) | 0, px = x + (e === 1 ? 40 : e === 3 ? 0 : r() * 40), py = y + (e === 0 ? 0 : e === 2 ? ph : r() * ph); g.beginPath(); g.moveTo(px, py); g.lineTo(px + (e % 2 ? (e === 1 ? -1 : 1) * (6 + r() * 12) : (r() - .5) * 12), py + (e % 2 ? (r() - .5) * 12 : (e === 0 ? 1 : -1) * (6 + r() * 14))); g.lineTo(px + (r() - .5) * 8, py + (r() - .5) * 8); g.closePath(); g.fill(); } continue; }
    const gr = g.createLinearGradient(0, y, 0, y + ph); gr.addColorStop(0, 'rgba(150,160,150,.26)'); gr.addColorStop(1, 'rgba(110,112,96,.5)'); g.fillStyle = gr; g.fillRect(x, y, 40, ph);
    for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(80,76,62,${r() * .25})`; g.beginPath(); g.arc(x + r() * 40, y + ph * (.4 + r() * .6), 1 + r() * 5, 0, TAU); g.fill(); }
    g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 6, y + ph - 6); g.lineTo(x + 18, y + 6); g.stroke();
    if (r() < .25) { g.strokeStyle = 'rgba(230,236,236,.5)'; g.lineWidth = .6; g.beginPath(); const cx = x + 10 + r() * 20, cy = y + 10 + r() * 25; for (let s = 0; s < 4; s++) { g.moveTo(cx, cy); g.lineTo(cx + (r() - .5) * 30, cy + (r() - .5) * 30); } g.stroke(); } }
  /* el marco de acero (montantes y travesaños) con óxido */
  g.fillStyle = 'rgb(44,46,48)'; for (let c = 0; c <= 6; c++) g.fillRect(c * 40 - (c === 0 || c === 6 ? 4 : 1.8), 0, c === 0 || c === 6 ? 8 : 3.6, h); for (let rr = 0; rr <= 4; rr++) g.fillRect(0, rr * ph - (rr === 0 || rr === 4 ? 4 : 1.8), w, rr === 0 || rr === 4 ? 8 : 3.6);
  for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, gr = g.createLinearGradient(0, y, 0, y + 10 + r() * 20); gr.addColorStop(0, 'rgba(140,70,30,.6)'); gr.addColorStop(1, 'rgba(140,70,30,0)'); g.fillStyle = gr; g.fillRect(x, y, 1.6, 30); }
  /* las tablas clavadas por dentro, de través */
  for (const [kk, c0, r0, c1, r1] of AL.BOARDED) { if (kk !== k) continue; const x = c0 * 40 - 3, y = r0 * ph - 3, bw = (c1 - c0 + 1) * 40 + 6, bh = (r1 - r0 + 1) * ph + 6, n = Math.max(2, Math.round(bh / 17));
    for (let i = 0; i < n; i++) { const yy = y + i * bh / n, c = shc([150, 126, 92], (r() - .5) * .3); g.save(); g.translate(x + bw / 2, yy + bh / n / 2); g.rotate((r() - .5) * .08); g.fillStyle = cssc(c); g.fillRect(-bw / 2 - 4, -bh / n / 2 + .6, bw + 8, bh / n - 1.2); for (let s = 0; s < 6; s++) { g.fillStyle = cssc(shc(c, -.2), .5); g.fillRect(-bw / 2 + r() * bw, -bh / n / 2 + 1 + r() * (bh / n - 3), 8 + r() * 20, .6); }
      g.fillStyle = 'rgb(50,48,46)'; for (const nx of [-bw / 2 + 4, bw / 2 - 4]) { g.beginPath(); g.arc(nx, 0, 1.3, 0, TAU); g.fill(); } g.restore(); } }
  return T; }
/* lo que se ve por las ventanas altas (mirando hacia arriba): de noche, la farola de sodio, el cielo con lluvia y los tejados de enfrente; de día, cielo de mañana */
function almaFueraVista(dia) { const w = 1120, h = 1000, T = tex(w, h, .6), g = T.g, r = mulberry32(dia ? 751 : 752), Y = y => y + 960, Z = z => z - 140;
  const sk = g.createLinearGradient(0, 0, 0, h); if (dia) { sk.addColorStop(0, 'rgb(150,190,226)'); sk.addColorStop(.6, 'rgb(230,224,206)'); sk.addColorStop(1, 'rgb(255,226,180)'); } else { sk.addColorStop(0, 'rgb(14,14,30)'); sk.addColorStop(.55, 'rgb(46,34,52)'); sk.addColorStop(1, 'rgb(120,70,50)'); } g.fillStyle = sk; g.fillRect(0, 0, w, h);
  /* los tejados y fachadas de enfrente */ let x = -20; while (x < w) { const bw = 120 + r() * 200, top = Y(-560 - r() * 260); g.fillStyle = dia ? cssc(shc([196, 140, 104], (r() - .5) * .2)) : cssc(shc([44, 32, 40], (r() - .5) * .3)); g.fillRect(x, top, bw, h - top);
    for (let yy = top + 30; yy < h; yy += 70) for (let xx = x + 16; xx < x + bw - 30; xx += 46) { const lit = !dia && r() < .3; g.fillStyle = lit ? 'rgb(255,196,120)' : dia ? 'rgba(120,150,180,.8)' : 'rgb(22,20,30)'; g.fillRect(xx, yy, 22, 34); } x += bw + 8; }
  if (!dia) { /* la farola de sodio: cabeza, halo y lluvia que brilla en el halo */ const fx = Z(700), fy = Y(-600); const lg = g.createRadialGradient(fx, fy, 0, fx, fy, 420); lg.addColorStop(0, 'rgba(255,214,150,1)'); lg.addColorStop(.12, 'rgba(255,170,90,.75)'); lg.addColorStop(1, 'rgba(255,150,80,0)'); g.fillStyle = lg; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgb(24,22,26)'; g.fillRect(fx - 4, fy, 8, h - fy); g.fillRect(fx - 50, fy - 18, 100, 14); g.fillStyle = 'rgb(255,236,190)'; g.fillRect(fx - 40, fy - 6, 80, 7);
    g.strokeStyle = 'rgba(255,220,170,.35)'; g.lineWidth = 1.4; for (let i = 0; i < 160; i++) { const px = fx + (r() - .5) * 760, py = fy + (r() - .5) * 700, d = Math.hypot(px - fx, py - fy); g.globalAlpha = clamp(1 - d / 420); g.beginPath(); g.moveTo(px, py); g.lineTo(px - 6, py + 26); g.stroke(); } g.globalAlpha = 1; }
  else { const sg = g.createRadialGradient(Z(300), Y(-900), 0, Z(300), Y(-900), 600); sg.addColorStop(0, 'rgba(255,250,226,.95)'); sg.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = sg; g.fillRect(0, 0, w, h); }
  return T; }
/* ---------- las cajas de objetos perdidos (un atlas de caras pintado una vez) ---------- */
const CAJA_K = [['m', 'FRÁGIL'], ['m', 'CAUDAL & HIJOS'], ['g', 'Nº 14'], ['c', 'PARAGUAS'], ['c', 'GUANTES (IZQ.)'], ['c', 'LLAVES'], ['c', 'SOMBREROS'], ['c', '1987'],
  ['c', ''], ['m', ''], ['c', 'BOTONES SUELTOS'], ['c', 'OBJ. PERDIDOS 1974'], ['m', 'ESTE LADO ARRIBA'], ['c', 'BUFANDAS'], ['v', ''], ['w', '']];
function almaCajasPaint() { const T = tex(480, 320, 2.4), g = T.g;
  CAJA_K.forEach(([k, txt], i) => { const r = mulberry32(760 + i); g.save(); g.translate((i % 4) * 120, Math.floor(i / 4) * 80); g.beginPath(); g.rect(0, 0, 120, 80); g.clip();
    if (k === 'm' || k === 'g') { const base = k === 'g' ? [126, 120, 104] : i === 1 ? [124, 90, 58] : [180, 142, 96]; g.fillStyle = 'rgb(28,20,16)'; g.fillRect(0, 0, 120, 80);
      for (let s = 0; s < 5; s++) { const yy = 1.5 + s * 15.7, c = shc(base, (r() - .5) * .18); g.fillStyle = cssc(c); g.fillRect(0, yy, 120, 13.4); for (let q = 0; q < 10; q++) { g.fillStyle = cssc(shc(c, r() < .5 ? -.18 : .12), .45); g.fillRect(r() * 120, yy + r() * 13, 10 + r() * 40, .6); } g.fillStyle = 'rgba(255,240,210,.18)'; g.fillRect(0, yy, 120, 1); }
      for (const fx of [0, 107]) { g.fillStyle = cssc(shc(base, -.12)); g.fillRect(fx, 0, 13, 80); g.fillStyle = 'rgba(255,240,210,.16)'; g.fillRect(fx, 0, 1.3, 80); g.fillStyle = 'rgba(20,10,6,.4)'; g.fillRect(fx + 11.7, 0, 1.3, 80); for (let s = 0; s < 5; s++) { g.fillStyle = 'rgb(56,52,50)'; g.beginPath(); g.arc(fx + 6.5, 8 + s * 15.7, 1.1, 0, TAU); g.fill(); } }
      if (txt) { g.globalAlpha = .72; g.fillStyle = i === 0 ? 'rgb(168,40,34)' : 'rgb(30,26,24)'; g.font = `${txt.length > 9 ? 14 : 22}px "Bebas Neue", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 60, 41); g.globalCompositeOperation = 'destination-out'; for (let s = 0; s < 40; s++) { g.globalAlpha = .3 + r() * .5; g.fillRect(20 + r() * 80, 30 + r() * 22, 1 + r() * 3, 1 + r() * 2); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; } }
    else if (k === 'c') { const base = shc([168, 124, 80], (r() - .5) * .14); g.fillStyle = cssc(base); g.fillRect(0, 0, 120, 80); for (let x = 0; x < 120; x += 2.2) { g.fillStyle = `rgba(90,60,30,${.05 + r() * .05})`; g.fillRect(x, 0, .8, 80); }
      const gr = g.createLinearGradient(0, 0, 0, 80); gr.addColorStop(0, 'rgba(255,240,210,.12)'); gr.addColorStop(1, 'rgba(60,40,20,.2)'); g.fillStyle = gr; g.fillRect(0, 0, 120, 80);
      g.fillStyle = 'rgba(214,196,150,.85)'; g.fillRect(0, 0, 120, 9); g.fillRect(52, 0, 16, 24); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, 1, 120, 1.5);
      for (let s = 0; s < 6; s++) { g.strokeStyle = `rgba(80,52,28,${.2 + r() * .2})`; g.lineWidth = .8; g.beginPath(); const x0 = r() * 120, y0 = 10 + r() * 60; g.moveTo(x0, y0); g.lineTo(x0 + (r() - .5) * 30, y0 + (r() - .5) * 20); g.stroke(); }
      if (txt) { if (r() < .5) { g.fillStyle = 'rgb(236,230,214)'; g.fillRect(18, 34, 84, 26); } g.fillStyle = 'rgb(26,24,30)'; g.font = `700 ${txt.length > 12 ? 13 : 18}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(60, 48); g.rotate((r() - .5) * .1); g.fillText(txt, 0, 0); g.restore(); } }
    else { /* maleta: cuero con costura, cierres y pegatinas de viaje */ const base = k === 'v' ? [104, 62, 40] : [176, 136, 86]; g.fillStyle = cssc(base); g.fillRect(0, 0, 120, 80); const gr = g.createLinearGradient(0, 0, 0, 80); gr.addColorStop(0, 'rgba(255,240,220,.18)'); gr.addColorStop(1, 'rgba(30,16,10,.3)'); g.fillStyle = gr; g.fillRect(0, 0, 120, 80);
      g.setLineDash([2, 2]); g.strokeStyle = cssc(shc(base, .35), .8); g.lineWidth = .8; g.strokeRect(5, 5, 110, 70); g.setLineDash([]); g.fillStyle = 'rgb(200,176,110)'; for (const x of [26, 94]) g.fillRect(x - 5, 4, 10, 8);
      for (let s = 0; s < 3; s++) { g.fillStyle = ['rgb(220,200,120)', 'rgb(120,170,200)', 'rgb(220,110,90)'][s]; g.beginPath(); g.ellipse(24 + s * 34 + r() * 10, 42 + r() * 20, 10, 7, r(), 0, TAU); g.fill(); } }
    g.restore(); });
  return T; }
const cajaUV = k => ({ u0: (k % 4) / 4 + .003, u1: (k % 4 + 1) / 4 - .003, v0: Math.floor(k / 4) / 4 + .004, v1: (Math.floor(k / 4) + 1) / 4 - .004 });
/* una caja o cajón (centro x, z; ancho w, fondo d, alto h) apoyada a la altura y0 (0 suelo, negativa encima de otra); k = cara del atlas */
function almaCaja(x, z, w, d, h, k, y0 = 0) { const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, yt = y0 - h, A = ALX.cajas, ty = CAJA_K[k][0];
  /* los costados (casi siempre muy en escorzo y pequeños): color liso con las rendijas de las tablas o la cinta, sin textura (barato) */
  const base = ty === 'c' ? [150, 110, 72] : ty === 'g' ? [112, 108, 94] : ty === 'm' ? (k === 1 ? [104, 76, 50] : [150, 118, 80]) : ty === 'v' ? [84, 50, 34] : [140, 108, 70];
  const side = xs => { const P = poly3([[xs, yt, z1], [xs, yt, z0], [xs, y0, z0], [xs, y0, z1]]); if (!P) return; ctx.fillStyle = cssc(shc(base, -.18)); ctx.fill(P); const s = PS(z); ctx.strokeStyle = ty === 'c' ? 'rgba(214,196,150,.7)' : 'rgba(26,18,14,.6)'; ctx.lineWidth = Math.max(.6 / U, (ty === 'c' ? 6 : 1.4) * s); ctx.beginPath();
    if (ty === 'c') { const a = PJ(xs, yt + 3, z0), b = PJ(xs, yt + 3, z1); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } else if (ty === 'm' || ty === 'g') for (let q = 1; q < 5; q++) { const y = lerp(yt, y0, q / 5), a = PJ(xs, y, z0), b = PJ(xs, y, z1); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); };
  if (CAM.x < x0) side(x0); if (CAM.x > x1) side(x1);
  if (CAM.y < yt) { const P = poly3([[x0, yt, z1], [x1, yt, z1], [x1, yt, z0], [x0, yt, z0]]); if (P) { ctx.fillStyle = ty === 'c' ? 'rgb(178,136,92)' : ty === 'g' ? 'rgb(140,134,118)' : ty === 'm' ? (k === 1 ? 'rgb(136,100,66)' : 'rgb(192,154,106)') : cssc(shc(ty === 'v' ? [104, 62, 40] : [176, 136, 86], .1)); ctx.fill(P);
    ctx.save(); ctx.clip(P); ctx.strokeStyle = ty === 'c' ? 'rgba(214,196,150,.9)' : 'rgba(30,20,14,.55)'; ctx.lineWidth = Math.max(.6, (ty === 'c' ? 8 : 1.4) * PS(z)); ctx.beginPath(); if (ty === 'c') { const a = PJ(x0, yt, z), b = PJ(x1, yt, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } else if (ty !== 'v' && ty !== 'w') for (let q = 1; q < 5; q++) { const zz = lerp(z0, z1, q / 5), a = PJ(x0, yt, zz), b = PJ(x1, yt, zz); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); ctx.restore(); } }
  /* la cara de delante con su textura; si en pantalla es pequeña (las de las baldas, las del fondo), color liso con su etiqueta */
  if (h * PS(z0) * U > 34) vplane(A, [x0, z0], [x1, z0], yt, y0, cajaUV(k));
  else { const P = poly3([[x0, yt, z0], [x1, yt, z0], [x1, y0, z0], [x0, y0, z0]]); if (!P) return; ctx.fillStyle = cssc(base); ctx.fill(P); const s = PS(z0), c = PJ(x, (yt + y0) / 2, z0 - .2);
    if (ty === 'c') { ctx.fillStyle = 'rgba(214,196,150,.85)'; const a = PJ(x0, yt, z0 - .2); ctx.fillRect(a[0], a[1], w * s, Math.max(.6 / U, 3 * s)); if (CAJA_K[k][1]) { ctx.fillStyle = 'rgb(232,226,210)'; ctx.fillRect(c[0] - w * .3 * s, c[1] - h * .14 * s, w * .6 * s, h * .3 * s); } }
    else if (ty === 'm' || ty === 'g') { ctx.strokeStyle = 'rgba(26,18,14,.6)'; ctx.lineWidth = Math.max(.5 / U, 1.2 * s); ctx.beginPath(); for (let q = 1; q < 5; q++) { const yy = lerp(yt, y0, q / 5), a = PJ(x0, yy, z0), b = PJ(x1, yy, z0); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); } } }
/* las pilas de cajas: [x, z, w, d, h, cara, y0] */
const ALM_PILAS = [
  /* fondo, entre la jaula y la sábana alta */ [-482, 1150, 100, 70, 62, 3], [-484, 1150, 92, 64, 50, 4, -62], [-476, 1152, 66, 50, 40, 7, -112],
  /* bajo el papel del plan: dos cajones con rotuladores y el ovillo de hilo */ [-150, 1160, 84, 60, 70, 0], [150, 1160, 84, 60, 70, 1],
  /* bajo el sitio del cuadro: maletas */ [300, 1168, 104, 40, 30, 14], [300, 1168, 92, 36, 26, 15, -30],
  /* las cajas de la pared izquierda (encima, la maceta de Lina) */ [-705, 645, 90, 90, 60, 9], [-705, 645, 84, 84, 60, 12, -60],
  /* esquina delantera izquierda */ [-700, 200, 96, 80, 70, 11], [-696, 200, 80, 70, 54, 6, -70], [-600, 178, 80, 60, 48, 10],
  /* junto a la estantería del fondo a la derecha */ [700, 870, 70, 80, 56, 5], [700, 1000, 76, 90, 64, 13], [700, 1000, 70, 80, 50, 8, -64]];
/* ---------- piezas ---------- */
/* la viga en I a lo ancho (alas y alma, con remaches) */
function almaViga(z) { const y0 = AL.Y0, y1 = AL.Y0 + 34, Q = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  Q([[AL.X0, y0 + 5, z - 2], [AL.X1, y0 + 5, z - 2], [AL.X1, y1 - 5, z - 2], [AL.X0, y1 - 5, z - 2]], [46, 48, 52]);
  Q([[AL.X0, y0, z - 9], [AL.X1, y0, z - 9], [AL.X1, y0 + 5, z - 9], [AL.X0, y0 + 5, z - 9]], [70, 72, 76]);
  Q([[AL.X0, y1 - 5, z - 9], [AL.X1, y1 - 5, z - 9], [AL.X1, y1, z - 9], [AL.X0, y1, z - 9]], [76, 78, 82]);
  if (CAM.y > y1) Q([[AL.X0, y1, z - 9], [AL.X1, y1, z - 9], [AL.X1, y1, z + 9], [AL.X0, y1, z + 9]], [38, 40, 44]);
  ctx.fillStyle = 'rgba(210,210,214,.45)'; for (let x = AL.X0 + 20; x < AL.X1; x += 36) { const p = PJ(x, y1 - 2.5, z - 9.2); ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(.5, 1.1 * PS(z)), 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(130,64,30,.35)'; for (let i = 0; i < 12; i++) { const x = AL.X0 + hsh(i, z) * (AL.X1 - AL.X0), p = PJ(x, y1 - 5, z - 9.1), q = PJ(x, y1, z - 9.1); ctx.fillRect(p[0], p[1], Math.max(1, 6 * PS(z)), q[1] - p[1]); } }
/* la columna de fundición: basa, fuste con anillos, capitel con ménsula */
function almaColumna(x, z) { const c = [70, 72, 78], top = AL.Y0 + 34; box3({ x0: x - 18, x1: x + 18, y0: -12, y1: 0, z0: z - 18, z1: z + 18 }, { front: [58, 60, 66], left: [44, 46, 50], right: [44, 46, 50], top: [84, 86, 92] });
  cil3([x, -12, z], [x, top + 14, z], 11, c, { shine: .9 }); for (const y of [-26, -190, -330]) cil3([x, y + 3, z], [x, y - 3, z], 13.5, shc(c, -.1));
  cil3([x, top + 14, z], [x, top, z], 18, shc(c, -.08)); cil3([x, top + 15, z], [x, top + 13, z], 19, shc(c, -.3)); }
/* el cable de las bombillas: va clavado a las vigas de bombilla en bombilla, combado entre clavos */
const ALM_CABLE = () => [[AL.X0, -446, 700]].concat(AL.LAMPS.slice(0, 3).map(([x, z]) => [x, -446, z]), [AL.LAMPS[4], AL.LAMPS[3]].map(([x, z]) => [x, -446, z]), [[-520, -446, AL.ZB]]);
function almaCable(put_) { const P = ALM_CABLE(); for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[2] - a[2]), sag = Math.min(26, L * .05), n = 10, pts = [];
    for (let k = 0; k <= n; k++) { const u = k / n; pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + sag * Math.sin(u * PI), lerp(a[2], b[2], u)]); }
    put_((a[2] + b[2]) / 2 - 3, () => { const q = clipNear(pts); if (q.length < 2) return; const sp = pj3(q); ctx.strokeStyle = 'rgb(22,20,20)'; ctx.lineWidth = Math.max(.9 / U, 1.1 * PS((a[2] + b[2]) / 2)); ctx.beginPath(); sp.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }); } }
/* una bombilla desnuda colgada de su cordón (casquillo de baquelita y cristal en pera); on 0…1 */
function almaBombilla(t, x, y, z, on) { const s = PS(z), sw = Math.sin(t * .8 + x * .013) * 1.2, top = PJ(x, -446, z), b = PJ(x + sw, y, z);
  ctx.strokeStyle = 'rgb(24,22,22)'; ctx.lineWidth = Math.max(.9 / U, .9 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(b[0], b[1] - 9 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(38,32,28)'; ctx.fillRect(b[0] - 2.6 * s, b[1] - 10 * s, 5.2 * s, 7 * s); ctx.fillStyle = 'rgb(150,140,120)'; ctx.fillRect(b[0] - 2.2 * s, b[1] - 3.4 * s, 4.4 * s, 2.4 * s);
  if (on > .05) { const g = ctx.createRadialGradient(b[0], b[1] + 3 * s, 0, b[0], b[1] + 3 * s, 7 * s); g.addColorStop(0, `rgba(255,252,236,${.6 + .4 * on})`); g.addColorStop(.6, `rgba(255,226,160,${.5 + .5 * on})`); g.addColorStop(1, `rgba(255,190,110,${.4 * on})`); ctx.fillStyle = g; }
  else ctx.fillStyle = 'rgba(206,200,184,.7)';
  ctx.beginPath(); ctx.ellipse(b[0], b[1] + 3 * s, 4.2 * s, 5.4 * s, 0, 0, TAU); ctx.fill();
  if (on <= .05) { ctx.strokeStyle = 'rgba(90,80,70,.7)'; ctx.lineWidth = Math.max(.4 / U, .4 * s); ctx.beginPath(); ctx.moveTo(b[0] - 1.6 * s, b[1] + 1 * s); ctx.lineTo(b[0], b[1] + 4 * s); ctx.lineTo(b[0] + 1.6 * s, b[1] + 1 * s); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(b[0] - 1.6 * s, b[1] + 1 * s, .9 * s, 1.8 * s, 0, 0, TAU); ctx.fill(); }
  else { LGT(b[0], b[1] + 3 * s, 46 * s, '255,236,190', .7 * on); LGT(b[0], b[1] + 3 * s, 12 * s, '255,250,230', .6 * on); } }
/* ---------- el plan: papel de estraza clavado al ladrillo, con fotos, notas y el hilo rojo ---------- */
function almaBoardPaint() { const B = AL.BOARD, w = B.x1 - B.x0 + 20, h = B.y1 - B.y0 + 20, X = x => x - B.x0 + 10, Y = y => y - B.y0 + 10, r = mulberry32(731);
  const T = tex(w, h, 2.4), g = T.g;
  const hoja = (x, y, sw, sh, rot, c) => { g.save(); g.translate(x + sw / 2, y + sh / 2); g.rotate(rot); const P = []; for (let i = 0; i <= 24; i++) P.push([-sw / 2 + sw * i / 24, -sh / 2 + (r() - .5) * 2]); for (let i = 0; i <= 18; i++) P.push([sw / 2 + (r() - .5) * 2.4, -sh / 2 + sh * i / 18]); for (let i = 24; i >= 0; i--) P.push([-sw / 2 + sw * i / 24, sh / 2 + (r() - .5) * 2.4]); for (let i = 18; i >= 0; i--) P.push([-sw / 2 + (r() - .5) * 2, -sh / 2 + sh * i / 18]);
    g.fillStyle = 'rgba(20,14,10,.35)'; g.translate(2, 3); g.fill(pPolys([P])); g.translate(-2, -3); g.fillStyle = cssc(c); g.fill(pPolys([P])); g.save(); g.clip(pPolys([P]));
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,86,50' : '230,200,150'},${r() * .35})`; g.fillRect(-sw / 2 + r() * sw, -sh / 2 + r() * sh, .6 + r() * 2.4, .5); }
    for (let i = 0; i < 9; i++) { const a = -sw / 2 + r() * sw, gr = g.createLinearGradient(a, 0, a + 14, 0); gr.addColorStop(0, 'rgba(255,240,210,0)'); gr.addColorStop(.5, 'rgba(255,240,210,.16)'); gr.addColorStop(.55, 'rgba(90,60,30,.18)'); gr.addColorStop(1, 'rgba(90,60,30,0)'); g.fillStyle = gr; g.save(); g.rotate((r() - .5) * .5); g.fillRect(a, -sh, 14, sh * 2); g.restore(); }
    g.restore(); for (const [px, py] of [[-sw / 2 + 6, -sh / 2 + 6], [sw / 2 - 6, -sh / 2 + 6], [-sw / 2 + 6, sh / 2 - 6], [sw / 2 - 6, sh / 2 - 6]]) { g.fillStyle = 'rgba(226,214,170,.8)'; g.save(); g.translate(px, py); g.rotate(.7); g.fillRect(-9, -4, 18, 8); g.restore(); } g.restore(); };
  hoja(4, 6, 250, h - 12, -.012, [192, 154, 106]); hoja(w - 246, 3, 240, h - 8, .01, [184, 146, 98]);
  /* a rotulador: el río y la presa, el pueblo, flechas y horas */
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(40,90,170,.85)'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(X(-60), Y(-322)); g.bezierCurveTo(X(-10), Y(-270), X(-80), Y(-210), X(10), Y(-150)); g.bezierCurveTo(X(60), Y(-120), X(120), Y(-130), X(200), Y(-118)); g.stroke();
  g.fillStyle = 'rgba(60,60,70,.85)'; g.fillRect(X(-92), Y(-318), 64, 10); g.fillStyle = 'rgba(30,30,40,.9)'; g.font = '700 13px "Caveat", cursive'; g.textAlign = 'center'; g.fillText('PRESA', X(-60), Y(-322));
  g.strokeStyle = 'rgba(30,26,30,.8)'; g.lineWidth = 1.2; for (let i = 0; i < 14; i++) { const x = X(-30) + r() * 120, y = Y(-230) + r() * 60; g.strokeRect(x, y, 7, 5); }
  g.fillStyle = 'rgba(30,26,30,.85)'; g.font = '700 22px "Caveat", cursive'; g.fillText('ALMAGRE', X(40), Y(-176)); g.font = '700 30px "Caveat", cursive'; g.fillStyle = 'rgba(200,30,40,.9)'; g.fillText('¡ESTA NOCHE!', X(110), Y(-300));
  g.strokeStyle = 'rgba(200,30,40,.85)'; g.lineWidth = 3; g.beginPath(); g.arc(X(-60), Y(-313), 22, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(X(60), Y(-296)); g.quadraticCurveTo(X(0), Y(-330), X(-34), Y(-318)); g.stroke(); g.beginPath(); g.moveTo(X(-34), Y(-318)); g.lineTo(X(-26), Y(-326)); g.moveTo(X(-34), Y(-318)); g.lineTo(X(-24), Y(-312)); g.stroke();
  ALX.board = T;
  /* la capa de fotos y notas (aparece con o.board): las Polaroid de los siete y las fichas del plan */
  const P = tex(w, h, 2.4), q = P.g, FOTOS = [['beige', { party: true }, -196, -300], ['secamanos', { happy: true }, -150, -232], ['tempano', {}, -196, -168], ['tarifa', {}, -140, -150], ['duplex', {}, 150, -250], ['botones', {}, 196, -184], ['caudal', {}, 128, -170]];
  ALX.pins = [];
  FOTOS.forEach(([id, f, x, y]) => { q.save(); q.translate(X(x), Y(y)); q.rotate((r() - .5) * .3); q.fillStyle = 'rgba(20,14,10,.35)'; q.fillRect(-13, -15, 30, 36); q.fillStyle = 'rgb(246,242,232)'; q.fillRect(-15, -18, 30, 36); q.fillStyle = 'rgb(58,66,76)'; q.fillRect(-12, -15, 24, 24);
    const c = elencoCanvas(id, f), s = Math.min(22 / c.width, 22 / c.height); q.imageSmoothingEnabled = false; q.drawImage(c, -c.width * s / 2, 8 - c.height * s, c.width * s, c.height * s); q.fillStyle = 'rgba(40,40,50,.7)'; q.fillRect(-9, 12, 18, 1.2); q.restore(); ALX.pins.push([x, y - 15]); });
  [['23:15', -40, -268], ['23:30', 70, -210], ['00:00', 20, -146]].forEach(([tx, x, y], i) => { q.save(); q.translate(X(x), Y(y)); q.rotate((r() - .5) * .16); q.fillStyle = ['rgb(250,236,140)', 'rgb(250,200,210)', 'rgb(200,236,250)'][i]; q.fillRect(-15, -12, 30, 24); q.fillStyle = 'rgba(200,30,40,.9)'; q.font = '700 14px "Caveat", cursive'; q.textAlign = 'center'; q.fillText(tx, 0, 2); q.restore(); ALX.pins.push([x, y - 10]); });
  ALX.pins.push([-60, -313]);
  for (const [x, y] of ALX.pins) { q.fillStyle = 'rgb(200,30,40)'; q.beginPath(); q.arc(X(x), Y(y), 2.6, 0, TAU); q.fill(); q.fillStyle = 'rgba(255,255,255,.6)'; q.beginPath(); q.arc(X(x) - .8, Y(y) - .8, .9, 0, TAU); q.fill(); }
  ALX.boardPh = P; }
/* el plan en la pared: papel, fotos (k > 0) y el hilo rojo que se tiende por partes con k */
function almaBoard(k) { const B = AL.BOARD, z = AL.ZB - 1.2; vplane(ALX.board, [B.x0 - 10, z], [B.x1 + 10, z], B.y0 - 10, B.y1 + 10);
  if (k > .01) { vplane(ALX.boardPh, [B.x0 - 10, z - .2], [B.x1 + 10, z - .2], B.y0 - 10, B.y1 + 10, { a: clamp(k * 3) });
    const ord = [0, 7, 1, 8, 2, 3, 9, 6, 5, 4, 10], pts = ord.map(i => ALX.pins[i]), u = k * (pts.length - 1); ctx.strokeStyle = 'rgb(196,26,36)'; ctx.lineWidth = Math.max(.7 / U, PS(z) * 1.1);
    for (let i = 0; i < pts.length - 1; i++) { const f = clamp(u - i); if (f <= 0) break; const a = pts[i], b = pts[i + 1], sag = Math.hypot(b[0] - a[0], b[1] - a[1]) * .05, n = 6; ctx.beginPath(); for (let j = 0; j <= n; j++) { const v = j / n * f, p = PJ(lerp(a[0], b[0], v), lerp(a[1], b[1], v) + sag * Math.sin(v * PI), z - .4); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); } } }
/* la sábana pintada a mano A.L.M.A. (la mejora de la mañana): colgada de dos clavos sobre el plan */
function almaCartelPaint() { const T = tex(300, 110, 2), g = T.g, r = mulberry32(733); g.fillStyle = 'rgb(232,226,212)'; g.fillRect(0, 0, 300, 110); for (let i = 0; i < 30; i++) { const x = r() * 300, gr = g.createLinearGradient(x - 8, 0, x + 8, 0); gr.addColorStop(0, 'rgba(120,110,100,0)'); gr.addColorStop(.5, 'rgba(120,110,100,.16)'); gr.addColorStop(1, 'rgba(120,110,100,0)'); g.fillStyle = gr; g.fillRect(x - 8, 0, 16, 110); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '74px "Bebas Neue", sans-serif'; for (let k = 0; k < 3; k++) { g.fillStyle = `rgba(206,40,70,${k === 2 ? .95 : .35})`; g.fillText('A.L.M.A.', 150 + (r() - .5) * 2.4, 52 + (r() - .5) * 2.4); }
  for (let i = 0; i < 9; i++) { const x = 60 + r() * 190, L = 6 + r() * 20; g.fillStyle = 'rgba(206,40,70,.85)'; g.fillRect(x, 76, 2.2, L); g.beginPath(); g.arc(x + 1.1, 76 + L, 2, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(60,110,190,.85)'; g.beginPath(); g.moveTo(276, 20); g.bezierCurveTo(290, 38, 286, 50, 276, 52); g.bezierCurveTo(266, 50, 262, 38, 276, 20); g.fill(); g.fillStyle = 'rgba(40,30,30,.8)'; g.font = '700 14px "Caveat", cursive'; g.fillText('¡bienvenidos!', 150, 98); return T; }
function almaCartel(t) { const x0 = -170, x1 = 170, y0 = -470, z = AL.ZB - 3, nu = 5, sag = 9, P = (u, v) => [lerp(x0, x1, u), y0 + v * 108 + sag * Math.sin(u * PI) * (.4 + v * .6), z - 4 * Math.sin(u * PI) * v + Math.sin(t * 1.1 + u * 6) * .6 * v];
  for (let i = 0; i < nu; i++) { const u0 = i / nu, u1 = (i + 1) / nu; quad3T(ALX.sign, P(u0, 0), P(u1, 0), P(u1, 1), P(u0, 1), { u0, u1, nu: 1, nv: 1 }); }
  for (const u of [0, 1]) { const p = PJ(...P(u, 0)), s = PS(z); ctx.fillStyle = 'rgb(60,56,52)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2 * s, 0, TAU); ctx.fill(); } }
/* el reloj perdido que alguien colgó en un clavo (manecillas con la hora h) */
function almaReloj(h) { const c = PJ(590, -392, AL.ZB - 4), s = PS(AL.ZB), R = 22 * s; ctx.fillStyle = 'rgba(20,14,10,.35)'; ctx.beginPath(); ctx.arc(c[0] + 3 * s, c[1] + 4 * s, R * 1.12, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(120,84,48)'; ctx.beginPath(); ctx.arc(c[0], c[1], R * 1.12, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(232,224,200)'; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(30,28,30)'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.fillRect(c[0] + Math.cos(a) * R * .8 - .7 * s, c[1] + Math.sin(a) * R * .8 - .7 * s, 1.4 * s, 1.4 * s); }
  const hh = (h % 12) / 12 * TAU - PI / 2, mm = (h % 1) * TAU - PI / 2; ctx.strokeStyle = 'rgb(30,28,30)'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(.8 / U, 1.8 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(hh) * R * .5, c[1] + Math.sin(hh) * R * .5); ctx.stroke(); ctx.lineWidth = Math.max(.6 / U, 1.1 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(mm) * R * .78, c[1] + Math.sin(mm) * R * .78); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(c[0] - R * .35, c[1] - R * .4, R * .4, R * .16, -.6, 0, TAU); ctx.fill(); }
/* la palanca del interruptor de cuchilla (arriba encendido) */
function almaInterruptor(on) { const z = AL.ZB - 3, a = PJ(-489, -195, z), s = PS(z), ang = on ? -PI / 2 + .25 : PI / 2 - .25; ctx.strokeStyle = 'rgb(170,170,166)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + Math.cos(ang) * 26 * s, a[1] + Math.sin(ang) * 26 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(30,26,26)'; ctx.beginPath(); ctx.arc(a[0] + Math.cos(ang) * 28 * s, a[1] + Math.sin(ang) * 28 * s, 3.4 * s, 0, TAU); ctx.fill(); }
/* ---------- muebles prestados y de fortuna ---------- */
/* la mesa plegable (tablero de formica gastado, patas de tubo); solOn en el tablero si dia */
function almaMesaPleg(x, z, w, d, sol, occ) { const top = -50, x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
  for (const [lx, lz] of [[x0 + 8, z1 - 6], [x1 - 8, z1 - 6]]) cil3([lx, 0, lz], [lx + (lx < x ? 4 : -4), top + 3, lz - 4], 1.8, [150, 150, 146]);
  cil3([x0 + 12, -16, z1 - 8], [x1 - 12, -16, z1 - 8], 1.2, [130, 130, 126]);
  for (const [lx, lz] of [[x0 + 8, z0 + 6], [x1 - 8, z0 + 6]]) cil3([lx, 0, lz], [lx + (lx < x ? 4 : -4), top + 3, lz + 4], 1.8, [160, 160, 156]);
  box3({ x0, x1, y0: top - 3, y1: top, z0, z1 }, { front: [120, 116, 108], left: [104, 100, 94], right: [104, 100, 94] });
  if (CAM.y < top - 3) { hplane(ALX.tablero, x0, x1, z0, z1, top - 3); if (sol) solOn({ id: 'mesa', t: 'h', y: top - 3, x0, x1, z0, z1, occ }); } }
/* la mesa de fortuna de la noche: una puerta vieja tumbada sobre dos cajones */
function almaMesaPuerta(x, z, w, d) { const top = -60; almaCaja(x - w / 2 + 34, z, 60, d - 10, 56, 2); almaCaja(x + w / 2 - 34, z, 60, d - 10, 56, 9);
  box3({ x0: x - w / 2, x1: x + w / 2, y0: top, y1: top + 4, z0: z - d / 2, z1: z + d / 2 }, { front: [80, 94, 88], left: [70, 82, 76], right: [70, 82, 76] });
  if (CAM.y < top) { hplane(ALX.door, x - w / 2, x + w / 2, z - d / 2, z + d / 2, top); const p = PJ(x + w / 2 - 14, top - 1, z), s = PS(z); ctx.fillStyle = 'rgb(176,150,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3 * s, 1.4 * s, 0, 0, TAU); ctx.fill(); }
  /* encima: la máquina de escribir del acta, papeles y el termo */
  { const s = PS(z), q = PJ(x - 22, top, z - 4); ctx.fillStyle = 'rgb(30,34,36)'; ctx.beginPath(); ctx.moveTo(q[0] - 17 * s, q[1]); ctx.lineTo(q[0] + 17 * s, q[1]); ctx.lineTo(q[0] + 13 * s, q[1] - 10 * s); ctx.lineTo(q[0] - 13 * s, q[1] - 10 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(200,196,186)'; for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) ctx.fillRect(q[0] - 12 * s + c * 3.2 * s + r * .8 * s, q[1] - 2.6 * s - r * 2.4 * s, 1.6 * s, 1.2 * s); ctx.fillStyle = 'rgb(20,20,22)'; ctx.fillRect(q[0] - 16 * s, q[1] - 14 * s, 32 * s, 4 * s); ctx.fillStyle = 'rgb(248,246,236)'; ctx.fillRect(q[0] - 9 * s, q[1] - 26 * s, 18 * s, 13 * s); ctx.fillStyle = 'rgba(40,40,50,.5)'; for (let k = 0; k < 3; k++) ctx.fillRect(q[0] - 7 * s, q[1] - 23 * s + k * 2.6 * s, 12 * s, .6 * s);
    for (let k = 0; k < 5; k++) { const pp = PJ(x + 30 + (hsh(k, 3) - .5) * 4, top - 1 - k * 1.2, z - 6); ctx.fillStyle = k % 2 ? 'rgb(244,240,226)' : 'rgb(230,224,204)'; ctx.fillRect(pp[0] - 14 * s, pp[1] - 1.4 * s, 28 * s, 1.5 * s); }
    const th = PJ(x + 62, top, z + 8); ctx.fillStyle = 'rgb(60,110,90)'; ctx.fillRect(th[0] - 4 * s, th[1] - 26 * s, 8 * s, 26 * s); ctx.fillStyle = 'rgb(200,200,196)'; ctx.fillRect(th[0] - 4.4 * s, th[1] - 29 * s, 8.8 * s, 4 * s); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(th[0] - 3 * s, th[1] - 24 * s, 1.6 * s, 22 * s); } }
/* la silla plegable de metal (asiento en y −30) y el taburete de cocina; col = color */
function almaSillaPleg(x, z, col = [70, 96, 120]) { const seat = -30; for (const lx of [x - 18, x + 18]) { cil3([lx, 0, z + 16], [lx, seat, z - 10], 1.4, [120, 120, 118]); cil3([lx, 0, z - 14], [lx, -70, z + 18], 1.4, [130, 130, 128]); }
  box3({ x0: x - 21, x1: x + 21, y0: seat - 3, y1: seat, z0: z - 16, z1: z + 14 }, { front: shc(col, -.2), top: col, left: shc(col, -.3), right: shc(col, -.3) });
  box3({ x0: x - 20, x1: x + 20, y0: -72, y1: -54, z0: z + 16, z1: z + 18 }, { front: col }); }
function almaTaburete(x, z) { for (const [dx, dz] of [[-12, -12], [12, -12], [-12, 12], [12, 12]]) cil3([x + dx, 0, z + dz], [x + dx * .6, -34, z + dz * .6], 1.6, [110, 70, 40]); box3({ x0: x - 15, x1: x + 15, y0: -38, y1: -34, z0: z - 15, z1: z + 15 }, { front: [130, 84, 50], top: [150, 100, 62], left: [110, 70, 40], right: [110, 70, 40] }); }
/* ---------- sábanas sobre bultos ---------- */
/* una sábana sobre un bulto (centro x, z; w × d; alto h); o.round: cabeza redonda (perchero, maniquí); o.leg: deja ver una pata */
function almaSabana(x, z, w, d, h, seed, o = {}) { const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, base = o.col || [214, 208, 194], hem = u => -2 - 8 * (.5 + .5 * Math.sin(u * 7 + seed)) - (o.leg && u > .78 ? 18 * sm((u - .78) / .2) : 0);
  const face = (A, B, k, tone) => { const n = 12, top = [], bot = []; for (let i = 0; i <= n; i++) { const u = i / n, px = lerp(A[0], B[0], u), pz = lerp(A[1], B[1], u), round = o.round ? h * .22 * (1 - Math.pow(2 * u - 1, 2)) : 0; top.push([px, -h + 6 * Math.pow(2 * u - 1, 8) - round, pz]); bot.push([px + (u - .5) * 6, hem(u + k), pz - 3]); }
    const P = poly3(top.concat(bot.reverse())); if (!P) return; const a = PJ(A[0], -h / 2, A[1]), b = PJ(B[0], -h / 2, B[1]), gr = ctx.createLinearGradient(a[0], 0, b[0], 0);
    for (let i = 0; i <= 8; i++) gr.addColorStop(i / 8, cssc(shc(base, tone + (i % 2 ? -.1 : .05) * (.6 + .4 * hsh(i, seed)))));
    ctx.fillStyle = gr; ctx.fill(P); const g2 = ctx.createLinearGradient(0, PJ(A[0], -h, A[1])[1], 0, PJ(A[0], 0, A[1])[1]); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(1, 'rgba(40,30,40,.28)'); ctx.fillStyle = g2; ctx.fill(P); };
  if (o.leg) { const lx = x1 - 14, lz = z0 + 10; cil3([lx, 0, lz], [lx, -26, lz], 3.4, [60, 36, 24]); cil3([lx, -1, lz], [lx, 0, lz], 4.6, [190, 160, 90]); }
  if (CAM.x < x0) face([x0, z1], [x0, z0], 3, -.22); if (CAM.x > x1) face([x1, z0], [x1, z1], 5, -.26);
  if (CAM.y < -h) { const P = poly3([[x0 + 4, -h, z1 - 4], [x1 - 4, -h, z1 - 4], [x1 - 4, -h, z0 + 4], [x0 + 4, -h, z0 + 4]]); if (P) { ctx.fillStyle = cssc(shc(base, .06)); ctx.fill(P); } }
  face([x0, z0], [x1, z0], 0, -.04); }
/* ---------- estanterías de angular medio vacías (contra la pared derecha, de cara a −x) ---------- */
function almaEstante(put_, za, zb, seed) { const x0 = AL.X1 - 60, x1 = AL.X1 - 6, ys = [-14, -76, -138, -200], top = -224, col = [96, 112, 104], n = Math.max(2, Math.round((zb - za) / 55));
  for (let c = 0; c < n; c++) { const ca = lerp(za, zb, c / n), cb = lerp(za, zb, (c + 1) / n);
    put_((ca + cb) / 2, () => { const order = ys.concat([top]).map(y => [y, Math.abs(y - CAM.y)]).sort((a, b) => b[1] - a[1]);
      for (const [y] of order) { box3({ x0, x1, y0: y - 3, y1: y, z0: ca, z1: cb }, { left: shc(col, -.1), top: shc(col, .12), bottom: shc(col, -.35), ...(c === 0 ? { front: shc(col, -.05) } : {}) });
        if (y === top) continue; const r = mulberry32(seed + c * 7 + y), m = Math.floor(r() * 3);
        for (let i = 0; i < m; i++) { const zc = lerp(ca + 10, cb - 10, (i + .5) / m), kind = r(); if (kind < .55) almaCaja(x0 + 26, zc, 36 + r() * 8, 18 + r() * 14, 18 + r() * 22, [3, 4, 5, 6, 7, 8, 10, 13][(r() * 8) | 0], y - 3);
          else if (kind < .75) { /* un sombrero perdido */ const p = PJ(x0 + 24, y - 3, zc), s = PS(zc); ctx.fillStyle = ['rgb(60,50,46)', 'rgb(150,40,40)', 'rgb(200,186,150)'][(r() * 3) | 0]; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 1 * s, 14 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] - 8 * s, p[1] - 14 * s, 16 * s, 13 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1] - 14 * s, 8 * s, 2.4 * s, 0, 0, TAU); ctx.fill(); }
          else { /* un osito / un zapato / una tetera */ const p = PJ(x0 + 24, y - 3, zc), s = PS(zc), k2 = (r() * 3) | 0; ctx.fillStyle = ['rgb(150,100,60)', 'rgb(40,30,30)', 'rgb(70,120,110)'][k2]; if (k2 === 0) { ctx.beginPath(); ctx.arc(p[0], p[1] - 8 * s, 8 * s, 0, TAU); ctx.arc(p[0], p[1] - 19 * s, 6 * s, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(p[0] - 5 * s, p[1] - 24 * s, 2.4 * s, 0, TAU); ctx.arc(p[0] + 5 * s, p[1] - 24 * s, 2.4 * s, 0, TAU); ctx.fill(); } else if (k2 === 1) { ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 12 * s, 4 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + 2 * s, p[1] - 12 * s, 8 * s, 9 * s); } else { ctx.beginPath(); ctx.ellipse(p[0], p[1] - 8 * s, 9 * s, 8 * s, 0, 0, TAU); ctx.fill(); ctx.fillRect(p[0] + 7 * s, p[1] - 12 * s, 7 * s, 2.4 * s); } } } } }); }
  /* los cuatro angulares de cada extremo, con sus agujeros */
  for (const z of [za, zb]) put_(z - .5, () => { for (const x of [x0, x1]) { cil3([x, 0, z], [x, top - 3, z], 2.4, col); } }); }
/* un palé de madera (o una pila de n): tres largueros con tacos y siete tablas encima */
function almaPale(x, z, n = 1) { const w = 120, d = 80, x0 = x - w / 2, z0 = z - d / 2, wood = [168, 140, 100];
  for (let k = 0; k < n; k++) { const yb = -k * 14 - (k ? 1 : 0), c = shc(wood, (hsh(k, x) - .5) * .2);
    for (const lx of [x0 + 2, x - 5, x0 + w - 12]) box3({ x0: lx, x1: lx + 10, y0: yb - 11, y1: yb, z0, z1: z0 + d }, { front: shc(c, -.2), left: shc(c, -.3), right: shc(c, -.3), top: c });
    for (let i = 0; i < 7; i++) { const za = z0 + i * (d - 9) / 6; box3({ x0, x1: x0 + w, y0: yb - 14, y1: yb - 11, z0: za, z1: za + 9 }, { front: shc(c, -.12), top: shc(c, .08 - (i % 2) * .06), left: shc(c, -.3), right: shc(c, -.3) }); } } }
/* ---------- paraguas ---------- */
/* el bidón con los paraguas perdidos (Don Caudal los guarda todos) */
function almaBidon(t, x, z) { const R = 32, H = 80, ring = (y, rr) => Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU; return [x + Math.cos(a) * rr, y, z + Math.sin(a) * rr]; });
  const side = poly3(ring(0, R).filter(p => p[2] <= z).concat(ring(-H, R).filter(p => p[2] <= z).reverse())); if (side) { const a = PJ(x - R, 0, z), b = PJ(x + R, 0, z), g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, 'rgb(46,70,92)'); g.addColorStop(.3, 'rgb(84,118,140)'); g.addColorStop(1, 'rgb(26,40,54)'); ctx.fillStyle = g; ctx.fill(side); }
  for (const y of [-20, -60]) { const P = poly3(ring(y, R + 1).filter(p => p[2] <= z)); if (P) { ctx.strokeStyle = 'rgba(20,30,40,.6)'; ctx.lineWidth = Math.max(1 / U, 2 * PS(z)); ctx.stroke(P); } }
  const top = poly3(ring(-H, R)); if (top) { ctx.fillStyle = 'rgb(16,18,22)'; ctx.fill(top); }
  const U_ = [[214, 40, 60], [40, 40, 44], [240, 190, 40], [60, 120, 190], [150, 60, 140], [30, 110, 80], [230, 230, 220], [200, 90, 40]];
  U_.forEach((c, i) => { const a = i / U_.length * TAU + .4, lean = .22 + hsh(i, 3) * .2, bx = x + Math.cos(a) * R * .5, bz = z + Math.sin(a) * R * .4, L = 96 + hsh(i, 4) * 24, tx = bx + Math.cos(a) * L * lean, tz = bz + Math.sin(a) * L * lean * .6, ty = -H + 20 - L;
    cil3([bx, -H + 10, bz], [lerp(bx, tx, .78), lerp(-H + 10, ty, .78), lerp(bz, tz, .78)], 4.2, c, { shine: .7 }); cil3([lerp(bx, tx, .78), lerp(-H + 10, ty, .78), lerp(bz, tz, .78)], [tx, ty, tz], 1.2, [60, 60, 62]);
    const h = PJ(tx, ty, tz), s = PS(tz); ctx.strokeStyle = i % 2 ? 'rgb(90,56,30)' : 'rgb(30,28,28)'; ctx.lineWidth = Math.max(.8 / U, 2.4 * s); ctx.beginPath(); ctx.arc(h[0] + 4 * s * (Math.cos(a) > 0 ? 1 : -1), h[1], 4 * s, PI, Math.cos(a) > 0 ? TAU : 0, Math.cos(a) <= 0); ctx.stroke(); }); }
/* un paraguas abierto puesto a secar en el suelo: cúpula de 8 gajos en 3 bandas, apoyada en el borde y el puño; tilt (desde la vertical) y rot (hacia dónde mira) */
function almaParaguas(x, z, R, col, tilt, rot, col2) { const a = [Math.sin(tilt) * Math.cos(rot), -Math.cos(tilt), Math.sin(tilt) * Math.sin(rot)], u = [-Math.sin(rot), 0, Math.cos(rot)], v = [a[1] * u[2] - a[2] * u[1], a[2] * u[0] - a[0] * u[2], a[0] * u[1] - a[1] * u[0]], hh = R * .55, L = 74;
  const loc = (i, ph) => { const th = i / 8 * TAU, rr = R * Math.cos(ph) * (ph === 0 ? 1 : 1), hy = hh * Math.sin(ph); return [a[0] * hy + (u[0] * Math.cos(th) + v[0] * Math.sin(th)) * rr, a[1] * hy + (u[1] * Math.cos(th) + v[1] * Math.sin(th)) * rr, a[2] * hy + (u[2] * Math.cos(th) + v[2] * Math.sin(th)) * rr]; };
  const PH = [0, .55, 1.05, PI / 2], tip = [-a[0] * L, -a[1] * L, -a[2] * L]; let low = tip[1]; for (let i = 0; i < 8; i++) low = Math.max(low, loc(i, 0)[1]);
  const W_ = p => [x + p[0], p[1] - low, z + p[2]], quads = [];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const pts = [loc(i, PH[j]), loc(i + 1, PH[j]), loc(i + 1, PH[j + 1]), loc(i, PH[j + 1])].map(W_), c = pts.reduce((m, p) => [m[0] + p[0] / 4, m[1] + p[1] / 4, m[2] + p[2] / 4], [0, 0, 0]);
    const n = [c[0] - x, c[1] - (-low), c[2] - z], f = n[0] * (CAM.x - c[0]) + n[1] * (CAM.y - c[1]) + n[2] * (CAM.z - c[2]); quads.push([Math.hypot(c[0] - CAM.x, c[1] - CAM.y, c[2] - CAM.z), pts, f > 0, (n[0] * -.5 + n[1] * -.8 + n[2] * -.3) / (Math.hypot(...n) || 1), i]); }
  const shaft = () => cil3(W_([a[0] * (hh + 9), a[1] * (hh + 9), a[2] * (hh + 9)]), W_(tip), 1, [46, 44, 42]);
  quads.sort((p, q) => q[0] - p[0]); let drawn = false;
  for (const [, pts, out, lt, i] of quads) { if (!drawn && out) { shaft(); drawn = true; } const P = poly3(pts); if (!P) continue; const cc = col2 && i % 2 ? col2 : col; ctx.fillStyle = cssc(out ? shc(cc, clamp(lt, -1, 1) * .3) : shc(cc, -.55)); ctx.fill(P); ctx.strokeStyle = cssc(shc(col, -.5), .6); ctx.lineWidth = Math.max(.5 / U, .6 * PS(z)); ctx.stroke(P); }
  if (!drawn) shaft(); const h = PJ(...W_(tip)), s = PS(z); ctx.strokeStyle = 'rgb(80,50,30)'; ctx.lineWidth = Math.max(.8 / U, 2.6 * s); ctx.beginPath(); ctx.arc(h[0] + 4 * s, h[1], 4 * s, PI, TAU, true); ctx.stroke(); }
/* ---------- la jaula de objetos perdidos (el «calabozo») ---------- */
function almaJaula(put_, t, o) { const C = AL.CAGE, z0 = C.z0, x0 = C.x0, x1 = C.x1;
  /* dentro: la balda con los objetos de valor, una maleta, el cajón de Rosa y el letrero */
  put_(AL.ZB - 6, () => { for (const y of [-120, -180]) box3({ x0: x0 + 4, x1: x1 - 14, y0: y - 3, y1: y, z0: AL.ZB - 36, z1: AL.ZB - 4 }, { front: [120, 96, 64], top: [146, 118, 80], bottom: [80, 62, 40] });
    for (let i = 0; i < 6; i++) { const x = x0 + 26 + i * 30, y = i < 3 ? -120 : -180, xx = i < 3 ? x : x - 90, p = PJ(xx, y - 3, AL.ZB - 22), s = PS(AL.ZB - 22); ctx.fillStyle = ['rgb(200,170,70)', 'rgb(60,60,70)', 'rgb(150,40,50)', 'rgb(220,214,196)', 'rgb(70,110,150)', 'rgb(176,120,60)'][i];
      if (i === 0) { ctx.beginPath(); ctx.moveTo(p[0] - 10 * s, p[1]); ctx.lineTo(p[0] + 10 * s, p[1] - 4 * s); ctx.lineTo(p[0] + 12 * s, p[1] - 14 * s); ctx.lineTo(p[0] - 6 * s, p[1] - 6 * s); ctx.closePath(); ctx.fill(); } else if (i === 1) { ctx.fillRect(p[0] - 12 * s, p[1] - 16 * s, 24 * s, 16 * s); ctx.fillStyle = 'rgb(200,200,190)'; ctx.beginPath(); ctx.arc(p[0] - 4 * s, p[1] - 8 * s, 5 * s, 0, TAU); ctx.fill(); } else { ctx.beginPath(); ctx.ellipse(p[0], p[1] - 7 * s, 9 * s, 7 * s, 0, 0, TAU); ctx.fill(); } } });
  put_(1150, () => almaCaja(-700, 1150, 70, 44, 60, 15)); put_(1112, () => almaCaja(-600, 1112, 64, 44, 30, 9));
  const D = { side: 'front', a: 30, w: 84, open: o.cellOpen ?? 0 }, fr = [62, 66, 64]; jaula3D(put_, { x0, x1, z0, z1: C.z1, y0: C.y0 }, { mesh: ALX.malla, r: 2.4, step: 84, col: [70, 74, 72], frame: fr, sides: { left: false, back: false, right: false }, rails: [0, .5, 1], door: D });
  /* la cara derecha la monto aquí: la malla en tiras (cada pared por software tiene un coste fijo alto en CPU), con sus postes y travesaños,
     cada trozo con su z para que quien está dentro quede bien */
  for (let k = 0; k < 3; k++) { const za = lerp(z0, C.z1, k / 3), zb = lerp(z0, C.z1, (k + 1) / 3); put_((za + zb) / 2, () => { vplane(ALX.malla, [x1, za], [x1, zb], C.y0, 0, { strips: true, n: 4 }); for (const f of [0, .5, 1]) { const y = lerp(-1.5, C.y0, f); cil3([x1, y, za], [x1, y, zb], 3, fr); } }); put_(za, () => cil3([x1, 0, za], [x1, C.y0, za], 3.8, fr)); }
  put_(C.z1, () => cil3([x1, 0, C.z1], [x1, C.y0, C.z1], 3.8, fr));
  /* la puerta también es de malla (jaula3D le pone el marco: dos barrotes y tres travesaños) */
  { const ang = D.open * 1.35, a = [x0 + D.a, z0], b = [a[0] + Math.cos(ang) * D.w, z0 - Math.sin(ang) * D.w]; put_((a[1] + b[1]) / 2 - .05, () => vplane(ALX.malla, a, b, C.y0 + 5, -3, { strips: true, n: 4 })); }
  /* el letrero colgado de la malla y el candado grande */
  put_(z0 - .3, () => { const p = PJ(x1 - 50, -150, z0 - 1), s = PS(z0); ctx.fillStyle = 'rgb(232,226,208)'; ctx.fillRect(p[0] - 30 * s, p[1] - 9 * s, 60 * s, 18 * s); ctx.strokeStyle = 'rgb(60,56,52)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.strokeRect(p[0] - 30 * s, p[1] - 9 * s, 60 * s, 18 * s); ctx.fillStyle = 'rgb(160,30,36)'; ctx.font = `${Math.max(2, 9 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('OBJETOS DE VALOR', p[0], p[1] - 2 * s); ctx.fillStyle = 'rgb(60,56,52)'; ctx.font = `700 ${Math.max(2, 4 * s)}px "Space Mono", monospace`; ctx.fillText('NO TOCAR · D. CAUDAL', p[0], p[1] + 5 * s); }); }
/* el cajón-laboratorio de la Tetera (ella sube encima, y 82) y la cafetera sobre otro cajón: hornillo, cafetera, tubo de cobre y frascos */
function almaLab(put_, t, on) { const { x, z } = AL.LAB;
  put_(z + 35, () => almaCaja(x, z, 100, 70, 82, 1));
  put_(z + 6, () => { const cx = x - 92, cz = z + 6, top = -64; almaCaja(cx, cz, 72, 52, 64, 0); const s = PS(cz), q = (xx, yy, zz) => PJ(xx, yy, zz);
    /* el hornillo de camping y la cafetera de aluminio octogonal */ const h = q(cx - 12, top, cz); ctx.fillStyle = 'rgb(40,70,140)'; ctx.fillRect(h[0] - 10 * s, h[1] - 7 * s, 20 * s, 7 * s); ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(h[0] - 12 * s, h[1] - 9 * s, 24 * s, 2 * s);
    if (on) { ctx.fillStyle = 'rgba(90,160,255,.9)'; for (let i = 0; i < 5; i++) { const fx = h[0] - 6 * s + i * 3 * s, fl = (3 + 1.6 * Math.sin(t * 20 + i * 2)) * s; ctx.beginPath(); ctx.moveTo(fx - 1.2 * s, h[1] - 9 * s); ctx.lineTo(fx, h[1] - 9 * s - fl); ctx.lineTo(fx + 1.2 * s, h[1] - 9 * s); ctx.fill(); } LGT(h[0], h[1] - 10 * s, 24 * s, '120,170,255', .35); }
    const m = q(cx - 12, top - 9, cz); ctx.fillStyle = 'rgb(176,178,180)'; ctx.beginPath(); ctx.moveTo(m[0] - 8 * s, m[1]); ctx.lineTo(m[0] + 8 * s, m[1]); ctx.lineTo(m[0] + 6 * s, m[1] - 10 * s); ctx.lineTo(m[0] + 7 * s, m[1] - 12 * s); ctx.lineTo(m[0] + 5 * s, m[1] - 24 * s); ctx.lineTo(m[0] - 5 * s, m[1] - 24 * s); ctx.lineTo(m[0] - 7 * s, m[1] - 12 * s); ctx.lineTo(m[0] - 6 * s, m[1] - 10 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(m[0] - 5 * s, m[1] - 22 * s, 2 * s, 20 * s); ctx.fillStyle = 'rgb(30,30,32)'; ctx.fillRect(m[0] + 7 * s, m[1] - 20 * s, 6 * s, 3 * s); ctx.beginPath(); ctx.arc(m[0], m[1] - 25 * s, 2 * s, 0, TAU); ctx.fill();
    /* el tubo de cobre que va de la cafetera al frasco del otro cajón */ const f = q(x - 34, -82, z - 14); ctx.strokeStyle = 'rgb(190,112,60)'; ctx.lineWidth = Math.max(.8 / U, 2 * s); ctx.beginPath(); ctx.moveTo(m[0] - 4 * s, m[1] - 22 * s); ctx.bezierCurveTo(m[0] - 4 * s, m[1] - 44 * s, f[0], f[1] - 50 * s, f[0], f[1] - 22 * s); ctx.stroke(); ctx.strokeStyle = 'rgba(255,200,150,.5)'; ctx.lineWidth = Math.max(.4 / U, .6 * s); ctx.stroke();
    /* tazas desparejadas */ for (let i = 0; i < 3; i++) { const p = q(cx + 10 + i * 9, top, cz - 14 + (i % 2) * 10); ctx.fillStyle = ['rgb(236,232,220)', 'rgb(200,70,60)', 'rgb(90,140,180)'][i]; ctx.fillRect(p[0] - 3.4 * s, p[1] - 7 * s, 6.8 * s, 7 * s); ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = Math.max(.4 / U, 1 * s); ctx.beginPath(); ctx.arc(p[0] + 4 * s, p[1] - 3.6 * s, 2 * s, -1.3, 1.3); ctx.stroke(); }
    if (on) steamCols(t, { x: cx - 12, y: top - 34, z: cz }, { n: 2, h: 70, w: 1.2, a: .3, sway: 8 }); });
  /* sobre el cajón grande, a un lado de la Tetera: el frasco con embudo y filtro, y el bote de CAFÉ */
  put_(z - 30, () => { const s = PS(z - 14), f = PJ(x - 34, -82, z - 14); ctx.fillStyle = 'rgba(200,226,226,.55)'; ctx.beginPath(); ctx.ellipse(f[0], f[1] - 9 * s, 8 * s, 10 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(70,40,20,.85)'; ctx.beginPath(); ctx.ellipse(f[0], f[1] - 5 * s, 7 * s, 5 * s, 0, 0, PI); ctx.fill();
    ctx.fillStyle = 'rgba(220,230,230,.6)'; ctx.fillRect(f[0] - 2 * s, f[1] - 28 * s, 4 * s, 10 * s); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = Math.max(.4 / U, .8 * s); ctx.beginPath(); ctx.ellipse(f[0], f[1] - 9 * s, 8 * s, 10 * s, 0, 0, TAU); ctx.stroke();
    const c = PJ(x + 38, -82, z - 18); ctx.fillStyle = 'rgb(176,40,40)'; ctx.fillRect(c[0] - 6 * s, c[1] - 15 * s, 12 * s, 15 * s); ctx.fillStyle = 'rgb(240,220,170)'; ctx.font = `${Math.max(2, 5 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('CAFÉ', c[0], c[1] - 6 * s); }); }
/* gotas por el cristal de noche (resbalan detrás del marco) y la gotera del alféizar con su charco */
function almaRainGlass(t, k) { if (k < .02) return; const x = AL.X0 - 31; for (let i = 0; i < 46 * k; i++) { const w = AL.WINS[i % 3], z = w[0] + hsh(i, 1) * (w[1] - w[0]), per = 1.4 + hsh(i, 2) * 2.2, ph = ((t + hsh(i, 3) * per) % per) / per, y = lerp(AL.WY[0], AL.WY[1], ph), p = PJ(x, y, z), q = PJ(x, y - 10 - hsh(i, 4) * 16, z), s = PS(z);
  ctx.strokeStyle = `rgba(220,200,170,${.4 * k})`; ctx.lineWidth = Math.max(.5 / U, 1 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); } }
/* el charco de luz de una bombilla en el suelo y su registro para el polvo (como conoLuz, pero con los halos aditivos recogidos en los
   planos cerrados: su radio crece con el zoom y velaría el cuadro entero) */
function almaCono(L) { const k = L.k ?? 1; if (k < .01) return; VOLS.push(L);
  const c = PJ(L.x, -.3, L.z), s = PS(L.z), rx = L.rf * s * 1.1, ry = rx * clamp(Math.abs(CAM.y) / Math.max(60, L.z - CAM.z) * 1.05, .06, 1), kz = clamp(1.3 / s, .22, 1);
  if (L.z - CAM.z > 20) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], rx); g.addColorStop(0, cssc(L.col, .62 * k)); g.addColorStop(.55, cssc(L.col, .26 * k)); g.addColorStop(1, cssc(L.col, 0));
    ctx.fillStyle = g; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx); ctx.translate(-c[0], -c[1]); ctx.fillRect(c[0] - rx, c[1] - rx, rx * 2, rx * 2); ctx.restore(); }
  const b = PJ(L.x, L.y + 6, L.z); LGT(b[0], b[1], L.glow * s * kz, L.col.join(','), .5 * k); LGT(c[0], c[1], L.rf * 1.3 * s * kz, L.col.join(','), .2 * k * kz); }
/* ---------- la nave ---------- */
function drawAlma(t, o = {}) {
  const mode = o.mode || 'noche', dia = mode === 'dia', LA = Array.isArray(o.lamps) ? o.lamps : null, lamps = LA ? Math.max(0, ...LA) : (o.lamps ?? (dia ? 0 : 1)), lampI = i => LA ? (LA[i] ?? 0) : lamps;
  almaSol(mode); if (o.shaft != null) SOL.shaft = o.shaft; SOL.on = 1; SOL.dyn = []; lightsBegin(); T0(); solNorm();
  const occ = almaOcc(), tables = o.tables ?? dia, occF = tables ? occ.concat([{ pts: (() => { const T1 = AL.T1; return [[T1.x - T1.w / 2, -53, T1.z + T1.d / 2], [T1.x + T1.w / 2, -53, T1.z + T1.d / 2], [T1.x + T1.w / 2, -53, T1.z - T1.d / 2], [T1.x - T1.w / 2, -53, T1.z - T1.d / 2]]; })(), a: .85 }]) : occ;
  /* lo de fuera, los cristales y las jambas de las ventanas (detrás de la pared izquierda) */
  /* (solo el trozo que se ve a través de las ventanas: las esquinas de los huecos proyectadas desde la cámara sobre ese plano) */
  { const xp = AL.X0 - 260, xw = AL.X0 - 30; let za = 1e9, zb = -1e9, ya = 1e9, yb = -1e9;
    if (CAM.x > xw + 5) { for (const [z0, z1] of AL.WINS) for (const z of [z0, z1]) for (const y of AL.WY) { const s = (xp - CAM.x) / (xw - CAM.x), pz = CAM.z + s * (z - CAM.z), py = CAM.y + s * (y - CAM.y); za = Math.min(za, pz); zb = Math.max(zb, pz); ya = Math.min(ya, py); yb = Math.max(yb, py); }
      za = Math.max(140, za - 40); zb = Math.min(1260, zb + 40); ya = Math.max(-960, ya - 40); yb = Math.min(40, yb + 40);
      /* (en tiras: es un fondo borroso y la pared por software cuesta ~3 ms fijos por llamada en CPU) */
      if (zb > za && yb > ya) vplane(dia ? ALX.outD : ALX.outN, [xp, za], [xp, zb], ya, yb, { u0: (za - 140) / 1120, u1: (zb - 140) / 1120, v0: (ya + 960) / 1000, v1: (yb + 960) / 1000, strips: true, n: 10 }); } }
  AL.WINS.forEach(([z0, z1], k) => { vplane(ALX.glass[k], [AL.X0 - 30, z0], [AL.X0 - 30, z1], AL.WY[0], AL.WY[1], { strips: true, n: 12 }); holeReveal('x', AL.X0, z0, z1, AL.WY[0], AL.WY[1], -AL.WT, [104, 76, 62]); });
  if (!dia) almaRainGlass(t, o.rain ?? 1);
  /* techo y suelo, la luz de las ventanas en el suelo y los charcos de las bombillas */
  hplane(ALX.ceil, AL.X0, AL.X1, AL.ZF, AL.ZB, AL.Y0);
  hplane(ALX.floor, AL.X0, AL.X1, AL.ZF, AL.ZB, 0);
  /* el suelo se oscurece hacia la cámara, lejos de las bombillas (de noche mucho más) */
  { const P = poly3([[AL.X0, 0, AL.ZB], [AL.X1, 0, AL.ZB], [AL.X1, 0, AL.ZF], [AL.X0, 0, AL.ZF]]); if (P) { const a = PJ(0, 0, Math.max(AL.ZF, CAM.z + 500)), b = PJ(0, 0, Math.max(AL.ZF, CAM.z + 60)), g = ctx.createLinearGradient(0, a[1], 0, Math.max(a[1] + 1, b[1]));
    g.addColorStop(0, 'rgba(40,36,64,0)'); g.addColorStop(1, `rgba(40,36,64,${dia ? .3 : .55})`); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); } }
  solOn({ id: 'floor', t: 'h', y: 0, x0: AL.X0, x1: AL.X1, z0: AL.ZF, z1: AL.ZB, occ: occF });
  /* las luces aditivas crecen con el zoom: en los planos cerrados se bajan para no velar el cuadro */
  const kz = z => clamp(1.8 / PS(z), .5, 1), LAMPS = AL.LAMPS.map(([x, z], i) => ({ x, y: AL.LAMPY[i] + 8, z, r0: 6, rf: 210, col: ALM_BOMB, k: lampI(i), vol: .32, glow: 150 }));
  for (const L of LAMPS) almaCono(L);
  /* paredes: el fondo (con el sol de la mañana), la izquierda con sus tres huecos y la derecha */
  vplane(ALX.back, [AL.X0, AL.ZB], [AL.X1, AL.ZB], AL.Y0, 0);
  solOn({ id: 'back', t: 'vz', z: AL.ZB, x0: AL.X0, x1: AL.X1, y0: AL.Y0, y1: 0, occ });
  vplane(ALX.left, [AL.X0, AL.ZF], [AL.X0, AL.ZB], AL.Y0, 0);
  vplane(ALX.right, [AL.X1, AL.ZB], [AL.X1, AL.ZF], AL.Y0, 0);
  /* lo que está pegado a la pared del fondo: el plan, el reloj, la palanca, la sábana pintada */
  almaBoard(o.board ?? 1); almaReloj(o.hour ?? 3.2); almaInterruptor(lamps > .05); if (o.sign ?? dia) almaCartel(t);
  for (const [z0, z1] of AL.WINS) { const c = PJ(AL.X0 - 20, (AL.WY[0] + AL.WY[1]) / 2, (z0 + z1) / 2); LGT(c[0], c[1], 300 * PS((z0 + z1) / 2), (dia ? [255, 226, 170] : ALM_SODIO).join(','), (dia ? .4 : .26) * kz((z0 + z1) / 2)); }
  /* lo que quedaría pegado al objetivo (a menos de metro y medio, delante de la cámara) no se pone: no tapa medio cuadro */
  const lejos = (x, z, r = 40) => { const dz = z - CAM.z; return !(dz < 150 && Math.abs(x - CAM.x) < dz * 1.4 + r); };
  /* estructura: vigas, columnas y el cable */
  for (const z of AL.BEAMS) put(z + 9, () => almaViga(z));
  AL.COLS.forEach(([x, z]) => { if (lejos(x, z, 20)) put(z, () => almaColumna(x, z)); });
  almaCable(put);
  AL.LAMPS.forEach(([x, z], i) => put(z - 1, () => almaBombilla(t, x, AL.LAMPY[i], z, lampI(i))));
  /* la jaula, las pilas de cajas, las sábanas, la estantería, los paraguas, el laboratorio */
  almaJaula(put, t, o);
  ALM_PILAS.forEach(([x, z, w, d, h, k, y0], i) => { if (lejos(x, z, w / 2)) put(z - (y0 ? -y0 * .001 : 0) - i * 1e-4, () => almaCaja(x, z, w, d, h, k, y0 ?? 0)); });
  put(1150, () => almaSabana(-340, 1150, 112, 72, 186, 3, { round: true, col: [206, 202, 190] }));
  put(1110, () => almaSabana(520, 1110, 200, 110, 124, 7, { leg: true }));
  almaEstante(put, 300, 520, 31); almaEstante(put, 580, 800, 57);
  put(1130, () => almaBidon(t, 695, 1130)); put(1060, () => almaParaguas(300, 1060, 36, [196, 44, 64], 1.1, -2.0, [232, 222, 200]));
  /* palés: uno suelto delante a la izquierda y una pila de tres a la derecha */ if (lejos(-560, 330, 60)) put(330, () => almaPale(-560, 330, 1)); if (lejos(560, 300, 60)) put(300, () => almaPale(560, 300, 3));
  almaLab(put, t, lamps > .1 || dia);
  /* las mesas: de noche la puerta sobre dos cajones; de mañana las plegables del pueblo y sus sillas desparejadas */
  { const T1 = AL.T1, T2 = AL.T2, NT = AL.NT;
    /* (solo la mesa de Ramiro recibe el sol: cada receptor es una pasada de composición) */
    if (tables) { for (const T of [T1, T2]) if (lejos(T.x, T.z, T.w / 2)) put(T.z + T.d / 2, () => almaMesaPleg(T.x, T.z, T.w, T.d, dia && T === T1, occ));
      if (lejos(-40, 608)) put(626, () => almaSillaPleg(-40, 608, [70, 96, 120])); if (lejos(-530, 846)) put(860, () => almaTaburete(-530, 846)); if (lejos(130, 640)) put(660, () => almaSillaPleg(130, 640, [150, 70, 50])); }
    else put(NT.z + NT.d / 2, () => almaMesaPuerta(NT.x, NT.z, NT.w, NT.d)); }
  if (o.items) o.items(put, t);
  /* el polvo: brilla en los haces (solo en los cristales, no detrás de tablas ni machones) y en los conos de las bombillas */
  { const motes = dustAmbient(t, { x0: AL.X0 + 30, x1: 560, y0: AL.Y0 + 40, y1: -6, z0: 200, z1: AL.ZB - 16 }, dia ? 1500 : 1200, 7), d = SOL.d, lit = [], dark = [];
    /* (las que quedan en sombra apenas se ven: se dibuja una de cada tres) */
    motes.forEach((m, i) => { const tt = (SOL.win.x - m.x) / d[0], ok = tt < 0 && almaPane(m.z + d[2] * tt, m.y + d[1] * tt); if (ok || volIn([m.x, m.y, m.z])) lit.push(m); else if (i % 3 === 0) dark.push(m); });
    const bands = [[0, 450], [450, 700], [700, 950], [950, 2000]]; dustPut(lit, { bands, dim: .035, bright: 1, size: 1.3, dcol: [210, 200, 190] }); dustPut(dark, { bands, lit: false, dim: .035, size: 1.3, dcol: [190, 186, 196] }); }
  flush();
  if (!dia) tint(mode === 'madrugada' ? '84,90,144' : '80,86,136', .52 - .26 * lamps); else tint('250,226,204', .1);
  /* haces de cada ventana por separado y conos de las bombillas */
  /* (en el aire basta con dos franjas por ventana: los travesaños apenas se notan y cada haz es un relleno grande) */
  { const W0 = SOL.win, n0 = SOL.n, op = SOL.open; SOL.n = 2; SOL.open = .95; AL.WINS.forEach(([z0, z1]) => { SOL.win = { ...W0, z0: Math.max(W0.z0, z0), z1: Math.min(W0.z1, z1) }; solShafts(AL.ZB, SOL.shaft); }); SOL.win = W0; SOL.n = n0; SOL.open = op; }
  for (const L of LAMPS) conoVol(L);
  if (o.fx) o.fx(t);
  lightsComp(0);
}
/* la silla giratoria de madera (la usa también el archivo) */
function almaSilla(x, z) { box3({ x0: x - 22, x1: x + 22, y0: -46, y1: -40, z0: z - 20, z1: z + 20 }, { front: [86, 54, 32], top: [110, 72, 44] }); box3({ x0: x - 22, x1: x + 22, y0: -100, y1: -50, z0: z + 16, z1: z + 20 }, { front: [96, 62, 36] }); const a = PJ(x, -40, z), b = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(a[0] - 2 * s, a[1], 4 * s, b[1] - a[1]); ctx.fillRect(b[0] - 18 * s, b[1] - 2 * s, 36 * s, 3 * s); }
/* =====================================================================
   POR FUERA: el mismo almacén de esquina, descuidado, de noche bajo la lluvia (y al amanecer para el cartel final)
   Planta: el chaflán (x −300…300, z 1250) mira a la cámara; de sus extremos salen las dos fachadas, que se alejan hasta (−2700, 2450)
   y (2700, 2450). Tres plantas (1500 de alto) de ladrillo sucio con impostas de piedra; la acera sigue las dos fachadas.
   · chaflán: la puerta doble de tablas (x −110…110, hasta y −300); encima la bombilla enjaulada (y −338) y la lona pintada a mano
     A.L.M.A. (x −230…230, y −650…−390) colgada bajo el viejo letrero pintado CAUDAL & HIJOS · OBJETOS PERDIDOS; ventanas tapiadas
   · fachada izquierda: las tres ventanas altas de la nave (las de dentro), con tablas; arriba ventanas tapadas con tablas o rotas;
     el letrero fantasma CAUDAL & HIJOS desconchado entre la segunda y la tercera planta
   · fachada derecha: tres persianas metálicas de las tiendas viejas (una a medio subir), el letrero fantasma OBJETOS PERDIDOS y la
     escalera de incendios oxidada (u 1480…2120: dos plataformas, el tramo, la escalera de mano y la colgante), en 3D y ordenada
   drawAlmaFuera(t, o): o.neon (0…1: se enciende la bombilla de la puerta y se ilumina la lona; ya no hay neón), o.flick (parpadeo al
     encenderse), o.lit (0…1: luz detrás de las ventanas de la nave), o.rain, o.dawn (amanecer: por defecto si rain es 0), o.items, o.fx
   ===================================================================== */
const ALF = { Z: 1250, X0: -300, X1: 300, HT: 1500, ZC: 950, DOOR: [-110, 110, -300], LONA: { x0: -230, x1: 230, y0: -650, y1: -392 }, BULB: { y: -338, out: 34 }, LEN: 2600,
  L: [-2700, 2450], R: [2700, 2450], FLOORS: [[-800, -550], [-1300, -1050]], HALL: [[380, 740], [1000, 1360], [1620, 1980]], HALLY: [-440, -250], SHOP: [[300, 720], [900, 1320], [1500, 1920]],
  ESC: { u0: 1480, u1: 2120, out: 110, y1: -510, y2: -1040 } };
/* un punto de una fachada: lado (-1 izquierda, 1 derecha, 0 chaflán), u = distancia desde la esquina (o x en el chaflán), y, salida hacia fuera (out) */
function alfP(side, u, y, out = 0) { if (side === 0) return [u, y, ALF.Z - out]; const [ex, ez] = side < 0 ? ALF.L : ALF.R, x0 = side < 0 ? ALF.X0 : ALF.X1, dx = ex - x0, dz = ez - ALF.Z, L = Math.hypot(dx, dz), nx = dx / L, nz = dz / L;
  /* la normal hacia la calle */ const ox = side < 0 ? -nz : nz, oz = side < 0 ? nx : -nx; return [x0 + nx * u + ox * out, y, ALF.Z + nz * u + oz * out]; }
function alfQuad(side, u0, u1, y0, y1, out = 0) { return [alfP(side, u0, y0, out), alfP(side, u1, y0, out), alfP(side, u1, y1, out), alfP(side, u0, y1, out)]; }
/* las ventanas de las fachadas (planta 2 y 3 de los dos lados, y las tres altas de la nave a la izquierda): tablas, rotas o sucias */
function almaVentanasFuera() { if (ALX.vfuera) return ALX.vfuera; const L = Math.hypot(ALF.L[0] - ALF.X0, ALF.L[1] - ALF.Z), o = [];
  for (const sd of [-1, 1]) { for (const [y0, y1] of ALF.FLOORS) for (let k = 0; k < 6; k++) { const u = 200 + k * 420, h = hsh(k * 7 + y0 * .01, sd + 3); if (u + 220 > L - 60) continue; o.push({ sd, u0: u, u1: u + 220, y0, y1, kind: h < .5 ? 'tablas' : h < .8 ? 'rota' : 'sucia', seed: k * 13 + (y0 < -1000 ? 5 : 0) + (sd > 0 ? 100 : 0) }); }
    if (sd < 0) for (const [u0, u1] of ALF.HALL) o.push({ sd, u0, u1, y0: ALF.HALLY[0], y1: ALF.HALLY[1], kind: 'nave', seed: u0 }); }
  return (ALX.vfuera = o); }
/* tablas clavadas sobre un hueco (en la textura, en px de mundo) */
function almaTablas(g, x, y, w, h, r, o = {}) { const n = Math.max(3, Math.round(h / (o.bh ?? 22))), bh = h / n;
  for (let i = 0; i < n; i++) { if (o.gaps && r() < .25) continue; const c = shc(o.col || [132, 112, 86], (r() - .5) * .3), yy = y + i * bh; g.save(); g.translate(x + w / 2, yy + bh / 2); g.rotate((r() - .5) * (o.tilt ?? .06)); g.fillStyle = cssc(c); g.fillRect(-w / 2 - 8, -bh / 2 + 1, w + 16, bh - 2);
    for (let s = 0; s < 8; s++) { g.fillStyle = cssc(shc(c, -.22), .45); g.fillRect(-w / 2 + r() * w, -bh / 2 + 2 + r() * (bh - 4), 14 + r() * 40, .9); } g.fillStyle = 'rgba(20,14,10,.35)'; g.fillRect(-w / 2 - 8, bh / 2 - 2.5, w + 16, 1.5);
    g.fillStyle = 'rgb(46,42,40)'; for (const nx of [-w / 2 - 2, w / 2 + 2]) { g.beginPath(); g.arc(nx, 0, 2, 0, TAU); g.fill(); g.fillStyle = 'rgba(140,70,30,.5)'; g.fillRect(nx - 1, 0, 2, 8); g.fillStyle = 'rgb(46,42,40)'; } g.restore(); }
  if (o.cross) { g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(Math.atan2(h, w)); g.fillStyle = cssc(shc(o.col || [132, 112, 86], -.1)); g.fillRect(-Math.hypot(w, h) / 2, -9, Math.hypot(w, h), 18); g.restore(); } }
/* letras pintadas en el ladrillo que se han ido desconchando (texto en un lienzo aparte, comido a manchas) */
function almaLetrero(g, lines, x, y, r, a = .62, eat = 1, flip = false) { const c = mk(1800, 420), q = c.getContext('2d'); q.textBaseline = 'alphabetic'; q.textAlign = 'left'; let yy = 0, wmax = 0;
  for (const [txt, px, col] of lines) { q.font = `${px}px "Bebas Neue", sans-serif`; yy += px * .92; q.fillStyle = col; q.fillText(txt, 0, yy); wmax = Math.max(wmax, q.measureText(txt).width); yy += px * .12; }
  q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900 * eat; i++) { q.globalAlpha = .4 + r() * .6; q.beginPath(); q.ellipse(r() * wmax, r() * yy, 2 + r() * 16, 1 + r() * 8, r() * 3, 0, TAU); q.fill(); }
  for (let i = 0; i < 30 * eat; i++) { q.globalAlpha = 1; q.beginPath(); q.ellipse(r() * wmax, r() * yy, 20 + r() * 60, 10 + r() * 30, r() * 3, 0, TAU); q.fill(); }
  g.save(); g.globalAlpha = a; if (flip) { g.translate(x + wmax, y); g.scale(-1, 1); g.drawImage(c, 0, 0); } else g.drawImage(c, x, y); g.restore(); }
function almaFachadaPaint(sd) { const L = Math.hypot(ALF.L[0] - ALF.X0, ALF.L[1] - ALF.Z), Y = y => y + ALF.HT, r = mulberry32(sd < 0 ? 741 : 744);
  const T = matBrick(L, ALF.HT, { seed: sd < 0 ? 741 : 744, d: 1, soot: 40, wash: .3, cols: [[120, 64, 50], [136, 78, 58], [104, 56, 46], [146, 90, 68], [96, 52, 44], [128, 82, 64]] }), g = T.g;
  /* cornisa, impostas de piedra y zócalo de cemento con salpicaduras de barro */
  g.fillStyle = 'rgb(142,134,120)'; g.fillRect(0, 0, L, 30); g.fillStyle = 'rgb(108,100,90)'; g.fillRect(0, 30, L, 8); for (const y of [-510, -1040]) { g.fillStyle = 'rgb(140,132,118)'; g.fillRect(0, Y(y), L, 16); g.fillStyle = 'rgba(30,24,24,.4)'; g.fillRect(0, Y(y) + 16, L, 5); }
  g.fillStyle = 'rgb(104,102,98)'; g.fillRect(0, Y(-60), L, 60); for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(50,40,34,${r() * .4})`; g.fillRect(r() * L, Y(-60) + r() * 60, 1 + r() * 4, 1 + r() * 3); }
  /* hollín que chorrea de la cornisa y de los alféizares */ for (let i = 0; i < 70; i++) { const x = r() * L, ll = 60 + r() * 400, y0 = r() < .5 ? 38 : Y(ALF.FLOORS[(r() * 2) | 0][1]) + 8, gr = g.createLinearGradient(0, y0, 0, y0 + ll); gr.addColorStop(0, 'rgba(26,22,24,.4)'); gr.addColorStop(1, 'rgba(26,22,24,0)'); g.fillStyle = gr; g.fillRect(x, y0, 4 + r() * 16, ll); }
  /* dinteles y alféizares de piedra */ for (const W of almaVentanasFuera()) if (W.sd === sd) { g.fillStyle = 'rgb(150,140,124)'; g.fillRect(W.u0 - 14, Y(W.y0) - 22, W.u1 - W.u0 + 28, 20); g.fillStyle = 'rgb(134,126,112)'; g.fillRect(W.u0 - 10, Y(W.y1), W.u1 - W.u0 + 20, 12); g.fillStyle = 'rgba(30,24,24,.4)'; g.fillRect(W.u0 - 10, Y(W.y1) + 12, W.u1 - W.u0 + 20, 4); }
  /* el letrero fantasma, desconchado */
  if (sd < 0) almaLetrero(g, [['CAUDAL & HIJOS', 170, 'rgb(226,214,184)'], ['ALMACÉN DE OBJETOS PERDIDOS', 56, 'rgb(226,214,184)']], 260, Y(-1080), r, .66, .45, true);
  else almaLetrero(g, [['OBJETOS PERDIDOS', 170, 'rgb(226,214,184)'], ['SE GUARDA TODO · DESDE 1962', 56, 'rgb(226,214,184)']], 180, Y(-1080), r, .66, .45);
  /* fachada derecha: las persianas metálicas de las tiendas viejas, con su cajón, óxido y una pintada */
  if (sd > 0) ALF.SHOP.forEach(([u0, u1], k) => { const top = Y(-400), low = k === 1 ? Y(-150) : Y(0); g.fillStyle = 'rgb(60,62,64)'; g.fillRect(u0 - 14, top - 20, u1 - u0 + 28, Y(0) - top + 20); g.fillStyle = 'rgb(84,90,94)'; g.fillRect(u0 - 8, top - 24, u1 - u0 + 16, 24);
    g.fillStyle = 'rgb(116,124,128)'; g.fillRect(u0, top, u1 - u0, low - top); for (let y = top; y < low; y += 9) { g.fillStyle = 'rgba(30,34,38,.5)'; g.fillRect(u0, y, u1 - u0, 2); g.fillStyle = 'rgba(220,230,236,.2)'; g.fillRect(u0, y + 2.4, u1 - u0, 1.4); }
    for (let i = 0; i < 26; i++) { const x = u0 + r() * (u1 - u0), y = top + r() * (low - top), rr = 6 + r() * 34, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(140,70,30,.55)'); gr.addColorStop(1, 'rgba(140,70,30,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    if (k === 1) { g.fillStyle = 'rgb(12,10,12)'; g.fillRect(u0, low, u1 - u0, Y(0) - low); g.fillStyle = 'rgb(70,74,78)'; g.fillRect(u0, low - 4, u1 - u0, 6); }
    if (k !== 1) { g.save(); g.strokeStyle = ['rgba(230,80,120,.75)', 'rgba(90,200,220,.7)', 'rgba(240,200,60,.7)'][k]; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); let x = u0 + 60 + r() * 80, y = Y(-200) + r() * 60; g.moveTo(x, y); for (let s = 0; s < 9; s++) { x += 18 + r() * 22; y += (r() - .5) * 70; g.quadraticCurveTo(x - 10, y - 40 * (s % 2 ? 1 : -1), x, y); } g.stroke(); g.restore(); } });
  /* óxido que chorrea bajo la escalera de incendios */ if (sd > 0) for (let i = 0; i < 40; i++) { const x = ALF.ESC.u0 + r() * (ALF.ESC.u1 - ALF.ESC.u0), y0 = Y(r() < .5 ? ALF.ESC.y1 : ALF.ESC.y2) + 6, ll = 40 + r() * 260, gr = g.createLinearGradient(0, y0, 0, y0 + ll); gr.addColorStop(0, 'rgba(120,56,24,.5)'); gr.addColorStop(1, 'rgba(120,56,24,0)'); g.fillStyle = gr; g.fillRect(x, y0, 2 + r() * 5, ll); }
  texShade(T, [44, 42, 84], .48);
  /* los huecos (troquelados después de sombrear) y lo que hay en ellos: tablas, cristales sucios o rotos con su marco */
  for (const W of almaVentanasFuera()) { if (W.sd !== sd) continue; const x = W.u0, y = Y(W.y0), w = W.u1 - W.u0, h = W.y1 - W.y0, rr = mulberry32(900 + W.seed); g.save(); g.globalCompositeOperation = 'destination-out'; g.fillRect(x, y, w, h); g.restore();
    if (W.kind === 'tablas') almaTablas(g, x, y, w, h, rr, { col: [74, 64, 54], gaps: true, cross: rr() < .4 });
    else { const cols = W.kind === 'nave' ? 6 : 2, rows = W.kind === 'nave' ? 4 : 3, pw = w / cols, ph = h / rows;
      for (let c = 0; c < cols; c++) for (let q = 0; q < rows; q++) { const broke = W.kind === 'rota' ? rr() < .5 : W.kind === 'nave' ? rr() < .18 : rr() < .1, board = W.kind === 'nave' && rr() < .3; if (board) { almaTablas(g, x + c * pw, y + q * ph, pw, ph, rr, { col: [72, 62, 52], bh: ph / 3 }); continue; } if (broke) continue;
        g.fillStyle = `rgba(${W.kind === 'nave' ? '70,74,70' : '40,46,60'},${W.kind === 'nave' ? .5 : .72})`; g.fillRect(x + c * pw, y + q * ph, pw, ph); g.strokeStyle = 'rgba(200,210,230,.14)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + c * pw + 6, y + (q + 1) * ph - 6); g.lineTo(x + c * pw + pw * .6, y + q * ph + 6); g.stroke(); }
      g.fillStyle = 'rgb(34,32,34)'; for (let c = 0; c <= cols; c++) g.fillRect(x + c * pw - 2.5, y, 5, h); for (let q = 0; q <= rows; q++) g.fillRect(x, y + q * ph - 2.5, w, 5); } }
  return T; }
/* el chaflán: puerta doble de tablas con su ventanuco, el viejo letrero pintado, las ventanas tapiadas y la placa 1962 */
function almaChaflanPaint() { const w = ALF.X1 - ALF.X0, X = x => x - ALF.X0, Y = y => y + ALF.HT, r = mulberry32(745);
  const T = matBrick(w, ALF.HT, { seed: 745, d: 1.5, soot: 14, wash: .3, cols: [[120, 64, 50], [136, 78, 58], [104, 56, 46], [146, 90, 68], [96, 52, 44]] }), g = T.g;
  g.fillStyle = 'rgb(142,134,120)'; g.fillRect(0, 0, w, 30); g.fillStyle = 'rgb(108,100,90)'; g.fillRect(0, 30, w, 8); for (const y of [-510, -1040]) { g.fillStyle = 'rgb(140,132,118)'; g.fillRect(0, Y(y), w, 16); g.fillStyle = 'rgba(30,24,24,.4)'; g.fillRect(0, Y(y) + 16, w, 5); }
  g.fillStyle = 'rgb(104,102,98)'; g.fillRect(0, Y(-60), w, 60);
  /* la ventana de arriba, tapiada con ladrillo más nuevo y mal rejuntado */ for (const [y0, y1] of ALF.FLOORS.slice(1)) { g.save(); g.beginPath(); g.rect(X(-90), Y(y0), 180, y1 - y0); g.clip(); for (let yy = Y(y0); yy < Y(y1); yy += 7.8) for (let xx = X(-90) - ((yy / 7.8) % 2) * 11; xx < X(90); xx += 23) { g.fillStyle = cssc(shc([150, 120, 104], (r() - .5) * .2)); g.fillRect(xx, yy, 21.5, 6.5); } g.restore(); g.fillStyle = 'rgb(150,140,124)'; g.fillRect(X(-104), Y(y0) - 22, 208, 20); g.strokeStyle = 'rgba(200,190,170,.4)'; g.lineWidth = 3; g.strokeRect(X(-90), Y(y0), 180, y1 - y0); }
  /* el letrero viejo, pintado sobre el ladrillo y desconchado (la lona tapa la parte de abajo) */
  { const c = mk(560, 220), q = c.getContext('2d'); q.textAlign = 'center'; q.fillStyle = 'rgb(30,48,40)'; q.fillRect(0, 0, 560, 220); q.fillStyle = 'rgb(222,206,160)'; q.font = '96px "Bebas Neue", sans-serif'; q.fillText('CAUDAL & HIJOS', 280, 98); q.font = '58px "Bebas Neue", sans-serif'; q.fillText('OBJETOS PERDIDOS', 280, 166); q.fillRect(40, 186, 480, 4);
    q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 700; i++) { q.globalAlpha = .4 + r() * .6; q.beginPath(); q.ellipse(r() * 560, r() * 220, 2 + r() * 12, 1 + r() * 7, r() * 3, 0, TAU); q.fill(); } for (let i = 0; i < 14; i++) { q.globalAlpha = 1; q.beginPath(); q.ellipse(r() * 560, r() * 220, 14 + r() * 40, 8 + r() * 20, r() * 3, 0, TAU); q.fill(); }
    g.save(); g.globalAlpha = .82; g.drawImage(c, X(-280), Y(-860)); g.restore(); }
  /* la puerta doble: tablas verticales con la pintura verde levantada, bisagras de hierro y un ventanuco con barrotes en cada hoja */
  { const [xa, xb, yt] = ALF.DOOR; g.fillStyle = 'rgb(150,140,124)'; g.fillRect(X(xa) - 18, Y(yt) - 26, xb - xa + 36, 26); g.fillStyle = 'rgb(40,32,28)'; g.fillRect(X(xa) - 6, Y(yt) - 4, xb - xa + 12, -yt + 4);
    for (let x = xa; x < xb; x += 13.7) { const c = shc([60, 92, 74], (r() - .5) * .25); g.fillStyle = cssc(c); g.fillRect(X(x) + .8, Y(yt), 12.1, -yt); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(${r() < .6 ? '120,92,64' : '170,150,120'},${.5 + r() * .4})`; g.beginPath(); g.ellipse(X(x) + r() * 13, Y(yt) + r() * -yt, 1 + r() * 4, 3 + r() * 14, 0, 0, TAU); g.fill(); } g.fillStyle = 'rgba(20,14,10,.5)'; g.fillRect(X(x), Y(yt), 1.2, -yt); }
    g.fillStyle = 'rgb(16,14,14)'; g.fillRect(X(-2), Y(yt), 4, -yt); for (const y of [-260, -60]) for (const [x0, x1] of [[xa + 4, -14], [14, xb - 4]]) { g.fillStyle = 'rgb(44,40,38)'; g.fillRect(X(x0), Y(y), x1 - x0, 7); g.fillStyle = 'rgba(140,70,30,.6)'; g.fillRect(X(x0), Y(y) + 5, x1 - x0, 2); }
    for (const [x0, x1] of [[xa + 20, -22], [22, xb - 20]]) { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillRect(X(x0), Y(-230), x1 - x0, 50); g.restore(); g.fillStyle = 'rgb(34,32,32)'; g.lineWidth = 3; g.strokeStyle = 'rgb(34,32,32)'; g.strokeRect(X(x0), Y(-230), x1 - x0, 50); for (let x = x0 + 13; x < x1; x += 13) g.fillRect(X(x) - 1.5, Y(-230), 3, 50); }
    g.fillStyle = 'rgb(176,150,80)'; g.beginPath(); g.arc(X(-12), Y(-130), 3, 0, TAU); g.arc(X(12), Y(-130), 3, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(150,142,128)'; g.fillRect(X(-60), Y(-1440), 120, 40); g.fillStyle = 'rgba(40,36,34,.8)'; g.font = '700 22px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('1962', X(0), Y(-1412));
  texShade(T, [44, 42, 84], .44); return T; }
/* la lona pintada a mano: A.L.M.A. en rosa con chorretones, el lema a brocha y una gota */
function almaLonaPaint() { const L = ALF.LONA, w = L.x1 - L.x0, h = L.y1 - L.y0, T = tex(w, h, 2), g = T.g, r = mulberry32(746);
  g.fillStyle = 'rgb(226,216,190)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '150,136,110' : '250,244,226'},${r() * .25})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, .6); }
  g.fillStyle = 'rgba(120,104,80,.35)'; g.fillRect(w / 2 - 1.5, 0, 3, h); for (let i = 0; i < 7; i++) { const x = r() * w, y = r() * h, rr = 10 + r() * 40, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(110,90,60,.22)'); gr.addColorStop(1, 'rgba(110,90,60,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(70,56,40,.25)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '150px "Bebas Neue", sans-serif'; for (let k = 0; k < 4; k++) { g.fillStyle = k < 3 ? 'rgba(214,44,86,.3)' : 'rgb(214,44,86)'; g.fillText('A.L.M.A.', w / 2 + (r() - .5) * 3, 150 + (r() - .5) * 3); }
  for (let i = 0; i < 16; i++) { const x = 70 + r() * (w - 140), L2 = 6 + r() * 28; g.fillStyle = 'rgba(214,44,86,.9)'; g.fillRect(x, 146, 3, L2); g.beginPath(); g.arc(x + 1.5, 146 + L2, 2.6, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(30,26,30,.88)'; g.font = '700 30px "Caveat", cursive'; g.fillText('Alianza Local de Muebles y Aparatos', w / 2, 212); g.font = '700 20px "Caveat", cursive'; g.fillText('— aquí no se pierde nadie —', w / 2, 240);
  g.fillStyle = 'rgba(60,110,190,.9)'; g.beginPath(); g.moveTo(w - 40, 18); g.bezierCurveTo(w - 22, 42, w - 26, 58, w - 40, 60); g.bezierCurveTo(w - 54, 58, w - 58, 42, w - 40, 18); g.fill();
  for (const [x, y] of [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8], [w / 2, 8]]) { g.fillStyle = 'rgb(170,150,90)'; g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill(); g.fillStyle = 'rgb(40,34,30)'; g.beginPath(); g.arc(x, y, 2.4, 0, TAU); g.fill(); }
  return T; }
function almaFuera() { ALX.facL = almaFachadaPaint(-1); ALX.facR = almaFachadaPaint(1); ALX.facC = almaChaflanPaint(); ALX.lona = almaLonaPaint();
  ALX.facA = matAsphalt(6000, 1400, { seed: 742, c: [62, 64, 72] }); ALX.facS = matConcrete(6000, 1400, { seed: 743, c: [132, 132, 136] }); texShade(ALX.facA, [50, 50, 86], .45); texShade(ALX.facS, [44, 44, 80], .5); }
/* el depósito de agua del tejado (sobre la fachada derecha) */
function almaDeposito(t) { const [x, , z] = alfP(1, 1500, 0), y0 = -ALF.HT, s = PS(z); for (const dx of [-70, 0, 70]) { const a = PJ(x + dx, y0 + 10, z), b = PJ(x + dx * .7, y0 - 200, z); ctx.strokeStyle = 'rgb(40,32,30)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const t0 = PJ(x - 100, y0 - 420, z), t1 = PJ(x + 100, y0 - 200, z); ctx.fillStyle = 'rgb(62,46,38)'; ctx.fillRect(t0[0], t0[1], t1[0] - t0[0], t1[1] - t0[1]); ctx.fillStyle = 'rgb(36,28,24)'; for (let k = 0; k < 6; k++) ctx.fillRect(t0[0], t0[1] + (t1[1] - t0[1]) * (k + .5) / 6, t1[0] - t0[0], 2.2 * s);
  ctx.fillStyle = 'rgb(48,36,30)'; ctx.beginPath(); ctx.moveTo(t0[0] - 10 * s, t0[1]); ctx.lineTo((t0[0] + t1[0]) / 2, t0[1] - 60 * s); ctx.lineTo(t1[0] + 10 * s, t0[1]); ctx.closePath(); ctx.fill(); }
/* la farola de sodio de la calle */
function almaFarola(t, x, z) { const a = PJ(x, -420, z), b = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgb(26,28,32)'; ctx.fillRect(a[0] - 3 * s, a[1], 6 * s, b[1] - a[1]); ctx.fillRect(b[0] - 8 * s, b[1] - 18 * s, 16 * s, 18 * s); const c = PJ(x + (x < 0 ? 40 : -40), -420, z); ctx.strokeStyle = 'rgb(26,28,32)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0], a[1] - 20 * s, c[0], c[1]); ctx.stroke();
  ctx.fillStyle = 'rgba(255,214,150,.95)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 6 * s, 10 * s, 5 * s, 0, 0, TAU); ctx.fill(); const kz = clamp(.9 / s, .35, 1); LGT(c[0], c[1] + 10 * s, 520 * s * kz, '255,180,100', .5); const f = PJ(x + (x < 0 ? 40 : -40), 0, z); LGT(f[0], f[1], 380 * s * kz, '255,180,100', .32 * kz); }
/* la lona colgada sobre la puerta: tela con caída y algo de viento (rejilla de cuadriláteros con mapeo exacto) y sus cuerdas */
function almaLona(t, luz, noche) { const L = ALF.LONA, z = ALF.Z - 9, nu = 8, nv = 4, wind = noche ? 1 : .4, P = (u, v) => [lerp(L.x0, L.x1, u) + Math.sin(u * PI) * (v - .5) * 4, lerp(L.y0, L.y1, v) + (6 + 10 * v) * Math.sin(u * PI), z - Math.sin(u * PI) * (3 + 7 * v) - Math.sin(t * 1.7 + u * 5 + v * 2) * 2.2 * v * wind];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const u0 = i / nu, u1 = (i + 1) / nu, v0 = j / nv, v1 = (j + 1) / nv; quad3T(ALX.lona, P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1), { u0, u1, v0, v1, nu: 1, nv: 1 }); }
  const hull = poly3([P(0, 0), P(.5, 0), P(1, 0), P(1, 1), P(.5, 1), P(0, 1)].map(p => [p[0], p[1], p[2]]));
  if (hull) { ctx.save(); ctx.clip(hull);
    /* de noche la tela queda a oscuras salvo donde le da la bombilla de abajo (más luz cuanto más cerca) */ if (noche) { const a = PJ(0, L.y0, z), b = PJ(0, L.y1, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, `rgba(40,40,80,${.78 - .4 * luz})`); g.addColorStop(1, `rgba(40,40,80,${.78 - .7 * luz})`); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = g; ctx.fill(hull); }
    if (luz > .02) { const b = PJ(0, ALF.BULB.y, ALF.Z - ALF.BULB.out), s = PS(z), g = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], 300 * s); g.addColorStop(0, `rgba(255,214,150,${.55 * luz})`); g.addColorStop(.5, `rgba(255,190,120,${.25 * luz})`); g.addColorStop(1, 'rgba(255,190,120,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(hull); }
    ctx.restore(); }
  /* las cuerdas a los ganchos de la pared */ ctx.strokeStyle = 'rgb(150,136,110)'; ctx.lineWidth = Math.max(.8 / U, 1.2 * PS(z)); for (const [u, v, hx, hy] of [[0, 0, L.x0 - 30, L.y0 - 30], [1, 0, L.x1 + 30, L.y0 - 30], [0, 1, L.x0 - 24, L.y1 + 26], [1, 1, L.x1 + 24, L.y1 + 26]]) { const a = PJ(...P(u, v)), b = PJ(hx, hy, ALF.Z - 1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(50,46,44)'; ctx.beginPath(); ctx.arc(b[0], b[1], 2 * PS(z), 0, TAU); ctx.fill(); } }
/* la bombilla enjaulada sobre la puerta (brazo de hierro, rejilla y bombilla); f = encendida 0…1 */
function almaFoco(t, f) { const z = ALF.Z, y = ALF.BULB.y, o = ALF.BULB.out, c = [0, y, z - o], s = PS(z - o);
  cil3([0, y - 20, z], [0, y - 20, z - o], 1.8, [40, 38, 36]); cil3([0, y - 20, z - o], [0, y - 10, z - o], 3.4, [50, 46, 44]); cil3([-8, y - 34, z], [8, y - 34, z], 3, [46, 44, 42]);
  const b = PJ(...c); if (f > .05) { const g = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], 8 * s); g.addColorStop(0, 'rgba(255,252,236,1)'); g.addColorStop(.6, `rgba(255,220,150,${.6 + .4 * f})`); g.addColorStop(1, `rgba(255,180,100,${.5 * f})`); ctx.fillStyle = g; } else ctx.fillStyle = 'rgba(150,146,140,.85)';
  ctx.beginPath(); ctx.ellipse(b[0], b[1], 5 * s, 6.4 * s, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, pts = []; for (let k = 0; k <= 6; k++) { const ph = k / 6 * PI; pts.push([Math.cos(a) * 8 * Math.sin(ph), y - 10 + 18 * (1 - Math.cos(ph)) / 2, z - o + Math.sin(a) * 8 * Math.sin(ph)]); } const q = pj3(pts); ctx.strokeStyle = 'rgb(36,34,34)'; ctx.lineWidth = Math.max(.6 / U, .9 * s); ctx.beginPath(); q.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  for (const yy of [y - 4, y + 4]) { const q = pj3(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * TAU; return [Math.cos(a) * 7.6, yy, z - o + Math.sin(a) * 7.6]; })); ctx.beginPath(); q.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  if (f > .05) { const kz = clamp(1.1 / s, .35, 1); LGT(b[0], b[1], 90 * s, '255,236,190', .8 * f); LGT(b[0], b[1], 420 * s * kz, '255,196,120', .42 * f); const d = PJ(0, -14, z - 80); LGT(d[0], d[1], 300 * s * kz, '255,196,120', .3 * f * kz); } }
/* la escalera de incendios oxidada de la fachada derecha: plataformas de rejilla, ménsulas, barandillas, el tramo entre plantas, la escalera
   de mano al tejado y la colgante. Cada pieza va con su distancia a la cámara y se pintan de la más lejana a la más cercana */
function almaIncendios(t) { const E = ALF.ESC, sd = 1, P = (u, y, out) => alfP(sd, u, y, out), R = [120, 68, 48], Rd = [86, 52, 38], items = [], add = (pts, f) => { const c = pts.reduce((m, p) => [m[0] + p[0] / pts.length, m[1] + p[1] / pts.length, m[2] + p[2] / pts.length], [0, 0, 0]); items.push([Math.hypot(c[0] - CAM.x, c[1] - CAM.y, c[2] - CAM.z), f]); };
  const cyl = (a, b, r, col) => add([a, b], () => cil3(a, b, r, col));
  for (const y of [E.y1, E.y2]) {
    /* la rejilla del suelo, en trozos a lo largo para que se ordene bien con las barandillas */ for (let u = E.u0; u < E.u1; u += 80) { const u1 = Math.min(E.u1, u + 80), q = [P(u, y, 0), P(u1, y, 0), P(u1, y, E.out), P(u, y, E.out)];
      add(q.concat([P(u, y, E.out + 30)]), () => { const Pq = poly3(q); if (!Pq) return; ctx.fillStyle = 'rgba(52,34,28,.9)'; ctx.fill(Pq); ctx.strokeStyle = 'rgba(160,96,62,.7)'; ctx.lineWidth = Math.max(.5 / U, .7 * PS(q[0][2])); ctx.beginPath(); for (let k = 1; k < 4; k++) { const a = PJ(...P(u, y, E.out * k / 4)), b = PJ(...P(u1, y, E.out * k / 4)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } for (let k = 0; k <= 4; k++) { const uu = lerp(u, u1, k / 4), a = PJ(...P(uu, y, 0)), b = PJ(...P(uu, y, E.out)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
        const F = poly3([P(u, y, E.out), P(u1, y, E.out), P(u1, y + 7, E.out), P(u, y + 7, E.out)]); if (F) { ctx.fillStyle = cssc(R); ctx.fill(F); } }); }
    /* ménsulas en diagonal bajo la plataforma */ for (const u of [E.u0 + 30, (E.u0 + E.u1) / 2, E.u1 - 30]) cyl(P(u, y + 70, 0), P(u, y + 4, E.out - 6), 2.2, Rd);
    /* barandilla: postes, pasamanos y travesaño a lo largo y en los dos extremos hasta la pared */
    for (let u = E.u0; u <= E.u1 + .1; u += 64) cyl(P(u, y, E.out), P(u, y - 92, E.out), 1.5, R);
    for (const [hy, rr] of [[-92, 2.2], [-46, 1.3]]) { for (let u = E.u0; u < E.u1; u += 160) cyl(P(u, y + hy, E.out), P(Math.min(E.u1, u + 160), y + hy, E.out), rr, R); for (const u of [E.u0, E.u1]) cyl(P(u, y + hy, 0), P(u, y + hy, E.out), rr, R); }
    for (const u of [E.u0, E.u1]) cyl(P(u, y, 0), P(u, y - 92, 0), 1.5, Rd); }
  /* el tramo entre las dos plataformas: zancas, peldaños y pasamanos */ { const ua = E.u0 + 70, ub = E.u1 - 110, o0 = 18, o1 = 76, n = 14;
    for (const o of [o0, o1]) cyl(P(ua, E.y1, o), P(ub, E.y2, o), 2.6, Rd);
    for (let k = 1; k < n; k++) { const f = k / n, u = lerp(ua, ub, f), y = lerp(E.y1, E.y2, f), q = [P(u - 6, y, o0), P(u + 6, y, o0), P(u + 6, y, o1), P(u - 6, y, o1)]; add(q, () => { const Pq = poly3(q); if (Pq) { ctx.fillStyle = 'rgb(96,58,42)'; ctx.fill(Pq); } }); }
    for (let k = 0; k < 5; k++) { const f = k / 4, u = lerp(ua, ub, f), y = lerp(E.y1, E.y2, f); cyl(P(u, y, o1 + 4), P(u, y - 86, o1 + 4), 1.2, R); } cyl(P(ua, E.y1 - 86, o1 + 4), P(ub, E.y2 - 86, o1 + 4), 2, R); }
  /* la escalera de mano al tejado y la colgante (recogida) */ for (const [u, ya, yb] of [[E.u1 - 40, E.y2, -ALF.HT - 40], [E.u1 - 40, E.y1, E.y1 + 300]]) { for (const du of [-16, 16]) cyl(P(u + du, ya, 40), P(u + du, yb, 40), 1.6, R); for (let y = Math.min(ya, yb) + 20; y < Math.max(ya, yb); y += 30) cyl(P(u - 16, y, 40), P(u + 16, y, 40), 1.1, Rd); }
  items.sort((a, b) => b[0] - a[0]); for (const [, f] of items) f(); }
/* ---------- la calle ---------- */
function drawAlmaFuera(t, o = {}) {
  lightsBegin(); T0(); const on = o.neon ?? 1, lit = o.lit ?? 1, Z = ALF.Z, rain = o.rain ?? 1, dawn = o.dawn ?? (rain < .01 ? 1 : 0), noche = dawn < .5;
  const f = on * (o.flick ? (Math.sin(t * 37) > -.2 ? 1 : .25) * (hsh(Math.floor(t * 9), 3) < o.flick ? .15 : 1) : 1);
  /* el cielo: tormenta de noche o el amanecer del cartel */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const sk = ctx.createLinearGradient(0, 0, 0, H);
    if (noche) { sk.addColorStop(0, 'rgb(12,14,26)'); sk.addColorStop(1, 'rgb(38,32,52)'); } else { sk.addColorStop(0, 'rgb(46,52,96)'); sk.addColorStop(.45, 'rgb(170,110,130)'); sk.addColorStop(.75, 'rgb(250,170,120)'); sk.addColorStop(1, 'rgb(255,214,160)'); } ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H);
    if (!noche) for (let i = 0; i < 7; i++) { const x = W * hsh(i, 2), y = H * (.08 + hsh(i, 3) * .3), w = W * (.12 + hsh(i, 4) * .2), g = ctx.createRadialGradient(x, y, 0, x, y, w); g.addColorStop(0, 'rgba(255,190,170,.35)'); g.addColorStop(1, 'rgba(255,190,170,0)'); ctx.fillStyle = g; ctx.save(); ctx.translate(x, y); ctx.scale(1, .22); ctx.translate(-x, -y); ctx.fillRect(x - w, y - w, w * 2, w * 2); ctx.restore(); } }
  ctx.restore(); T0();
  /* los edificios vecinos, más allá de las fachadas */ for (const sd of [-1, 1]) { const [ex, ez] = sd < 0 ? ALF.L : ALF.R; box3({ x0: sd < 0 ? ex - 2200 : ex, x1: sd < 0 ? ex : ex + 2200, y0: -1900, y1: 0, z0: ez, z1: ez + 1200 }, { front: noche ? [30, 28, 40] : [70, 56, 70] }); for (let k = 0; k < 8; k++) { const wx = (sd < 0 ? ex - 2000 : ex + 200) + (k % 4) * 460, wy = -1600 + Math.floor(k / 4) * 600, P = poly3([[wx, wy, ez - 1], [wx + 160, wy, ez - 1], [wx + 160, wy + 220, ez - 1], [wx, wy + 220, ez - 1]]); if (P && hsh(k, sd) < .5) { ctx.fillStyle = noche ? 'rgb(200,170,110)' : 'rgb(110,90,100)'; ctx.fill(P); } } }
  /* la calle y la acera (siguiendo las dos fachadas) */
  hplane(ALX.facA, -4000, 4000, -200, 2600, 0);
  { const w = 300, pts = [alfP(-1, ALF.LEN + 400, 0, w), alfP(-1, 0, 0, w), [ALF.X0 - w * .4, 0, Z - w], [ALF.X1 + w * .4, 0, Z - w], alfP(1, 0, 0, w), alfP(1, ALF.LEN + 400, 0, w), alfP(1, ALF.LEN + 400, 0, 0), alfP(1, 0, 0, 0), alfP(-1, 0, 0, 0), alfP(-1, ALF.LEN + 400, 0, 0)].map(p => [p[0], -14, p[2]]); const P = poly3(pts); if (P) { ctx.save(); ctx.clip(P); hplane(ALX.facS, -4000, 4000, -200, 2600, -14); ctx.restore(); }
    const C = poly3(pts.slice(0, 6).map(p => [p[0], -14, p[2]]).concat(pts.slice(0, 6).reverse().map(p => [p[0], 0, p[2] - 1]))); if (C) { ctx.fillStyle = 'rgb(76,76,86)'; ctx.fill(C); } }
  /* detrás de los huecos: la oscuridad de dentro o la luz de la nave (se ve por los cristales rotos y entre las tablas) */
  for (const Wn of almaVentanasFuera()) { const hall = Wn.kind === 'nave', k = hall ? lit : 0, P = poly3(alfQuad(Wn.sd, Wn.u0 - 90, Wn.u1 + 90, Wn.y0 - 40, Wn.y1 + 40, -22)); if (!P) continue; ctx.fillStyle = cssc(mixc(noche ? [10, 10, 16] : [22, 18, 26], [255, 186, 104], k)); ctx.fill(P);
    /* las jambas del muro (se ven de lado) */ for (const u of [Wn.u0, Wn.u1]) { const J = poly3([alfP(Wn.sd, u, Wn.y0, 0), alfP(Wn.sd, u, Wn.y0, -22), alfP(Wn.sd, u, Wn.y1, -22), alfP(Wn.sd, u, Wn.y1, 0)]); if (J) { ctx.fillStyle = noche ? 'rgb(44,30,30)' : 'rgb(90,62,58)'; ctx.fill(J); } }
    if (k > .05) { const c = PJ(...alfP(Wn.sd, (Wn.u0 + Wn.u1) / 2, (Wn.y0 + Wn.y1) / 2, 0)); LGT(c[0], c[1], 240 * PS(alfP(Wn.sd, Wn.u0, 0)[2]), '255,180,100', .35 * k); } }
  { const P = poly3([[-90, -230, Z + 8], [90, -230, Z + 8], [90, -180, Z + 8], [-90, -180, Z + 8]]); if (P) { ctx.fillStyle = cssc(mixc([12, 10, 14], [255, 196, 120], lit)); ctx.fill(P); } if (lit > .05) for (const x of [-55, 55]) { const c = PJ(x, -205, Z), s = PS(Z); LGT(c[0], c[1], 70 * s, '255,190,110', .4 * lit); } }
  /* las dos fachadas y el chaflán (paredes con mapeo exacto) */
  vplane(ALX.facL, ALF.L.slice(), [ALF.X0, Z], -ALF.HT, 0, { u0: 1, u1: 0 }); vplane(ALX.facR, [ALF.X1, Z], ALF.R.slice(), -ALF.HT, 0);
  vplane(ALX.facC, [ALF.X0, Z], [ALF.X1, Z], -ALF.HT, 0);
  /* relieve: la cornisa que vuela, los alféizares, las bajantes de las esquinas */
  for (const sd of [-1, 1]) { const P = poly3([alfP(sd, 0, -ALF.HT, 0), alfP(sd, ALF.LEN, -ALF.HT, 0), alfP(sd, ALF.LEN, -ALF.HT, 40), alfP(sd, 0, -ALF.HT, 40)]); if (P) { ctx.fillStyle = noche ? 'rgb(84,78,74)' : 'rgb(130,110,104)'; ctx.fill(P); } }
  { const P = poly3([[ALF.X0 - 20, -ALF.HT, Z], [ALF.X1 + 20, -ALF.HT, Z], [ALF.X1 + 20, -ALF.HT, Z - 40], [ALF.X0 - 20, -ALF.HT, Z - 40]]); if (P) { ctx.fillStyle = noche ? 'rgb(84,78,74)' : 'rgb(130,110,104)'; ctx.fill(P); } }
  for (const x of [ALF.X0 + 8, ALF.X1 - 8]) { cil3([x, -ALF.HT + 30, Z - 10], [x, -40, Z - 10], 6, [70, 66, 64]); for (let y = -1300; y < 0; y += 300) cil3([x - 9, y, Z - 10], [x + 9, y, Z - 10], 2, [50, 46, 44]); cil3([x, -40, Z - 10], [x + (x < 0 ? -12 : 12), -6, Z - 26], 6, [70, 66, 64]); }
  almaDeposito(t);
  /* el dintel de piedra, los escalones, la bombilla enjaulada y la lona */
  { const [xa, xb, yt] = ALF.DOOR; box3({ x0: xa - 22, x1: xb + 22, y0: yt - 28, y1: yt, z0: Z - 8, z1: Z }, { front: noche ? [96, 92, 86] : [150, 136, 124], bottom: [70, 66, 62] });
    for (let k = 2; k >= 0; k--) box3({ x0: xa - 60 - k * 24, x1: xb + 60 + k * 24, y0: -(3 - k) * 16, y1: 0, z0: Z - (k + 1) * 36, z1: Z - 1 }, { front: k % 2 ? [92, 88, 84] : [104, 100, 94], top: [116, 112, 106], left: [80, 78, 74], right: [80, 78, 74] }); }
  almaLona(t, f, noche); almaFoco(t, f);
  almaIncendios(t);
  /* farolas, boca de incendios, cubos de basura y la alcantarilla con vapor */
  for (const x of [-900, 900]) put(ALF.ZC + 20, () => almaFarola(t, x, ALF.ZC + 20));
  put(ALF.ZC + 60, () => { const p = PJ(-520, -14, ALF.ZC + 60), s = PS(ALF.ZC + 60); ctx.fillStyle = 'rgb(150,40,36)'; ctx.fillRect(p[0] - 7 * s, p[1] - 44 * s, 14 * s, 44 * s); ctx.beginPath(); ctx.arc(p[0], p[1] - 44 * s, 7 * s, PI, 0); ctx.fill(); ctx.fillRect(p[0] - 11 * s, p[1] - 32 * s, 22 * s, 6 * s); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(p[0] - 5 * s, p[1] - 40 * s, 2.4 * s, 38 * s); });
  for (const [x, z] of [[560, ALF.ZC + 160], [640, ALF.ZC + 200]]) put(z, () => { const p = PJ(x, -14, z), s = PS(z); ctx.fillStyle = 'rgb(62,68,72)'; ctx.fillRect(p[0] - 18 * s, p[1] - 60 * s, 36 * s, 60 * s); ctx.fillStyle = 'rgb(84,90,94)'; ctx.fillRect(p[0] - 20 * s, p[1] - 64 * s, 40 * s, 6 * s); ctx.fillStyle = 'rgba(40,44,48,.8)'; for (let k = 0; k < 3; k++) ctx.fillRect(p[0] - 18 * s, p[1] - (14 + k * 16) * s, 36 * s, 2 * s); });
  put(620, () => { const c = PJ(260, 0, 620), s = PS(620); ctx.fillStyle = 'rgb(28,28,32)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 60 * s, 14 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(110,110,120,.6)'; ctx.lineWidth = Math.max(.6 / U, 1.4 * s); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(c[0] - 50 * s, c[1] + k * 4 * s); ctx.lineTo(c[0] + 50 * s, c[1] + k * 4 * s); ctx.stroke(); }
    steamCols(t, { x: 260, y: -2, z: 620 }, { n: 4, h: 260, w: 4, col: [214, 210, 224], a: .22, sway: 26, drift: .25 });
    for (let i = 0; i < 12; i++) { const ph = (t * .3 + i / 12) % 1, p = PJ(260 + Math.sin(t * .7 + i) * 50 * ph + ph * 60, -ph * 640, 620), r = (34 + ph * 150) * s, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(210,206,222,${.13 * Math.sin(ph * PI)})`); g.addColorStop(1, 'rgba(210,206,222,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } });
  /* el paso de cebra gastado, el bordillo mojado y la rejilla del sumidero */
  for (let k = 0; k < 7; k++) { const x0 = -330 + k * 100, P = poly3([[x0, -.4, 120], [x0 + 52, -.4, 120], [x0 + 52, -.4, ALF.ZC - 30], [x0, -.4, ALF.ZC - 30]]); if (P) { ctx.fillStyle = `rgba(206,204,214,${.16 + .08 * hsh(k, 4)})`; ctx.fill(P); } }
  { const P = poly3([[-4000, -.3, ALF.ZC - 60], [4000, -.3, ALF.ZC - 60], [4000, -.3, ALF.ZC - 4], [-4000, -.3, ALF.ZC - 4]]); if (P) { ctx.fillStyle = 'rgba(14,14,24,.45)'; ctx.fill(P); } }
  { const P = poly3([[-700, -.5, ALF.ZC - 50], [-560, -.5, ALF.ZC - 50], [-560, -.5, ALF.ZC - 8], [-700, -.5, ALF.ZC - 8]]); if (P) { ctx.fillStyle = 'rgb(20,20,26)'; ctx.fill(P); ctx.strokeStyle = 'rgba(120,120,140,.6)'; ctx.lineWidth = 1; for (let x = -690; x < -560; x += 16) { const a = PJ(x, -.6, ALF.ZC - 48), b = PJ(x, -.6, ALF.ZC - 10); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
  /* el asfalto mojado: reflejos largos de las farolas y de la bombilla de la puerta, hechos de rayitas horizontales que tiemblan */
  { const refl = (x, zTop, col, a, w0) => { const c = toPx(PJ(x, 0, zTop)), e = toPx(PJ(x, 0, Math.max(CAM.z + 60, zTop - 700))), s = PS(zTop) * U, h = e[1] - c[1]; if (h < 4) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
      for (let y = 0; y < h; y += 3) { const u = y / h, w = w0 * s * (1 + u * 1.5) * (.55 + .45 * Math.sin(t * 2.3 + y * .21)), al = a * Math.pow(1 - u, 1.4) * (.55 + .45 * Math.sin(t * 4 + y * .37)); if (al < .01) continue; ctx.fillStyle = `rgba(${col},${al})`; ctx.fillRect(c[0] - w / 2 + Math.sin(t * 3 + y * .09) * 5 * s * (.3 + u), c[1] + y, w, 1.6); } ctx.restore(); T0(); };
    if (f > .05) refl(0, ALF.ZC - 20, '255,200,130', .34 * f, 34);
    for (const x of [-900, 900]) refl(x + (x < 0 ? 40 : -40), ALF.ZC - 10, '255,180,100', .3, 26); }
  for (const [x, z, rx, rz, gx] of [[-300, 600, 240, 50, 0], [460, 420, 280, 60, -200], [-800, 800, 160, 34, 300], [120, 880, 150, 30, -60]]) put(z + 50, () => charcoLluvia(t, x, z, rx, rz, { glow: f > .05 ? [255, 190, 120] : [255, 170, 100], gx, rain, a: .6 }));
  if (o.items) o.items(put, t);
  flush();
  salpicaduras(t, { x0: -1400, x1: 1400, z0: 200, z1: ALF.ZC }, rain, { n: 90 });
  if (!noche) { const c = toPx(PJ(1400, -1400, 3000)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], H * 1.1); g.addColorStop(0, 'rgba(255,170,120,.35)'); g.addColorStop(1, 'rgba(255,170,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  if (o.fx) o.fx(t);
  lightsComp(0);
}

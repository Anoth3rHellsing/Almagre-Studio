/* =====================================================================
   AGUA PASADA · LA COMISARÍA DE A.L.M.A. (el viejo almacén de objetos perdidos de Don Caudal)
   Comisaría clásica de película: rústica e industrial. Ladrillo, vigas de hierro remachado, suelo de tablas gastadas,
   persianas venecianas con la luz en rayas (la técnica de la habitación de Teo: escenarios/12_sol.js), lámparas de campana,
   ventiladores de techo, mesas con lámpara verde, máquinas de escribir, taquillas abolladas, calabozo y el corcho con hilo rojo.
   Planta (cm, la cámara mira hacia +z):
     · sala x −760…760, de z 120 a la pared del fondo z 1200; techo de tablas a y −420 con vigas en z 520 y 860
     · pared izquierda x −760: ventanal con persiana (z 360…940, y −330…−120) partido por un parteluz en z 650; radiador debajo
     · pared del fondo: el corcho (x −230…230), el reloj encima, dos ventanas de fábrica arriba (x ±320…±600) y carteles de SE BUSCA tachados
     · calabozo al fondo a la izquierda (x −740…−420, z 930…1190, barrotes en z 930); despacho de cristal al fondo a la derecha (x 400…740, z 900…1190)
     · columnas de hierro en x ±300 (z 520 y 860); taquillas, archivadores, perchero y fuente de agua en la pared derecha x 760
     · mesas: D1 (−440, 540) · D2 (−40, 540, la de Ramiro) · D3 (−440, 800) · D4 (−40, 800); la cafetera-laboratorio de la Tetera en (450, 600)
   drawAlma(t, o): o.mode 'noche' (farola de sodio por las persianas, lámparas encendidas, lluvia en el cristal) · 'madrugada' (azul) ·
     'dia' (sol dorado, polvo en los haces, lámparas apagadas); o.lamps (0…1), o.items(put, t), o.fx(t), o.board (0…1: hilo rojo y fotos),
     o.neonOut (reflejo del neón en los cristales), o.cellRosa.
   drawAlmaFuera(t, o): la fachada de noche bajo la lluvia (o.neon 0…1 encendido, o.flick, o.lit ventanas, o.items, o.rain)
   ===================================================================== */
const AL = { X0: -760, X1: 760, ZF: 120, ZB: 1200, Y0: -420, WIN: { x: -760, z0: 360, z1: 940, y0: -330, y1: -120, mull: 650 },
  DESKS: [[-440, 540], [-40, 540], [-440, 800], [-40, 800]], LAB: { x: 450, z: 600 }, CELL: { x0: -740, x1: -420, z0: 930, z1: 1190 }, OFF: { x0: 400, x1: 740, z0: 900, z1: 1190 },
  COLS: [[-300, 520], [300, 520], [-300, 860], [300, 860]], FANS: [[-240, 680], [240, 680]], LAMPS: [[-440, 540], [-40, 540], [-440, 800], [-40, 800], [450, 600]] };
const ALX = {};
/* la luz que entra por la persiana según el momento */
function almaSol(mode) {
  SOL.win = { x: AL.WIN.x, z0: AL.WIN.z0, z1: AL.WIN.z1, y0: AL.WIN.y0, y1: AL.WIN.y1 }; SOL.n = 16; SOL.open = .5; SOL.gapTop = 0; SOL.d = null;
  if (mode === 'dia') { SOL.dir = [1, .36, .42]; SOL.col = [255, 206, 134]; SOL.k = 1.3; SOL.amb = [110, 92, 120]; SOL.ambA = 0; SOL.shaft = .17; }
  else if (mode === 'madrugada') { SOL.dir = [1, .2, .5]; SOL.col = [170, 196, 255]; SOL.k = .7; SOL.amb = [50, 60, 110]; SOL.ambA = .35; SOL.shaft = .07; }
  else { SOL.dir = [1, .5, .3]; SOL.col = [255, 170, 96]; SOL.k = .85; SOL.amb = [40, 44, 80]; SOL.ambA = .45; SOL.shaft = .09; }
}
/* el parteluz de la ventana tapa una franja de la luz (oclusor) */
const ALM_OCC = () => [{ pts: [[AL.WIN.x, AL.WIN.y0, AL.WIN.mull - 12], [AL.WIN.x, AL.WIN.y0, AL.WIN.mull + 12], [AL.WIN.x, AL.WIN.y1, AL.WIN.mull + 12], [AL.WIN.x, AL.WIN.y1, AL.WIN.mull - 12]], a: .95 }];
/* ---------- pintar (una vez) ---------- */
function almaPaint() {
  const W_ = AL.X1 - AL.X0, H_ = -AL.Y0, D_ = AL.ZB - AL.ZF;
  ALX.back = matBrick(W_, H_, { seed: 701, soot: 9, wash: .22 }); almaBackDetail(ALX.back);
  ALX.left = matBrick(D_, H_, { seed: 702, soot: 5, wash: .12 }); ALX.right = matBrick(D_, H_, { seed: 703, soot: 6, wash: .3 }); almaRightDetail(ALX.right);
  ALX.floor = matWood(W_, D_, { seed: 704, c: [128, 88, 56], plank: 18, gap: 1.6, scratch: 260, knots: true, nk: 3 }); almaFloorDetail(ALX.floor);
  ALX.ceil = matWood(W_, D_, { seed: 705, c: [96, 72, 54], plank: 14, gap: 2 });
  ALX.steel = matSteel(W_, 30, { seed: 706, c: [70, 74, 80], smudge: 12 });
  ALX.desk = matWood(170, 86, { seed: 707, c: [120, 78, 46], plank: 86, gap: 3, scratch: 40 }); ALX.deskF = matWood(170, 72, { seed: 708, c: [100, 64, 38], plank: 24, gap: 2 });
  ALX.outN = almaOutside('noche'); ALX.outD = almaOutside('dia');
  for (const T of [ALX.back, ALX.floor]) texShade(T, [70, 60, 90], .18); texShade(ALX.left, [70, 60, 90], .3); texShade(ALX.right, [70, 60, 90], .34); texShade(ALX.ceil, [60, 50, 70], .45);
  almaFuera();
}
/* la pared del fondo: corcho con fotos e hilo rojo, mapa de Almagre, carteles de SE BUSCA tachados, emblema, tuberías */
function almaBackDetail(T) {
  const g = T.g, X = x => x - AL.X0, Y = y => y - AL.Y0, r = mulberry32(711);
  /* el corcho con marco */
  g.fillStyle = 'rgb(90,58,34)'; g.fillRect(X(-240), Y(-300), 480, 180); g.fillStyle = 'rgb(176,126,78)'; g.fillRect(X(-232), Y(-292), 464, 164);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,80,40' : '220,170,120'},.45)`; g.fillRect(X(-232) + r() * 464, Y(-292) + r() * 164, .9, .9); }
  /* el mapa de Almagre (con el río y la presa arriba) en papel clavado */
  g.fillStyle = 'rgb(236,228,206)'; g.fillRect(X(-80), Y(-282), 150, 100); g.strokeStyle = 'rgb(80,140,200)'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(-70), Y(-276)); g.bezierCurveTo(X(-20), Y(-250), X(10), Y(-220), X(60), Y(-190)); g.stroke();
  g.fillStyle = 'rgb(140,140,150)'; g.fillRect(X(-74), Y(-280), 22, 5); g.fillStyle = 'rgb(200,60,60)'; g.font = '700 6px "Space Mono", monospace'; g.fillText('PRESA', X(-74), Y(-283));
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(120,110,100,.7)'; g.fillRect(X(-60) + r() * 120, Y(-240) + r() * 50, 6, 4); }
  /* las fotos de los siete (polaroids) */
  const FOTOS = [['beige', { party: true }], ['secamanos', { happy: true }], ['tempano', {}], ['tarifa', {}], ['duplex', {}], ['botones', {}], ['caudal', {}]];
  FOTOS.forEach(([id, f], i) => { const x = X(-220 + (i % 4) * 34 + (i > 3 ? 280 : 0)), y = Y(-282 + Math.floor(i / 4) * 0 + (i % 2) * 50 + (i > 3 ? 20 : 0)); g.save(); g.translate(x + 14, y + 18); g.rotate((r() - .5) * .25);
    g.fillStyle = 'rgb(246,242,232)'; g.fillRect(-14, -18, 28, 36); g.fillStyle = 'rgb(60,70,80)'; g.fillRect(-12, -16, 24, 24); const c = elencoCanvas(id, f), s = Math.min(22 / c.width, 22 / c.height); g.imageSmoothingEnabled = false; g.drawImage(c, -c.width * s / 2, 8 - c.height * s, c.width * s, c.height * s);
    g.fillStyle = 'rgb(200,30,40)'; g.beginPath(); g.arc(0, -16, 2.2, 0, TAU); g.fill(); g.restore(); });
  /* notas y chinchetas sueltas */
  for (let i = 0; i < 10; i++) { const x = X(-230) + r() * 450, y = Y(-290) + r() * 150; g.fillStyle = ['rgb(250,236,140)', 'rgb(250,200,210)', 'rgb(200,236,250)'][i % 3]; g.save(); g.translate(x, y); g.rotate((r() - .5) * .3); g.fillRect(-7, -7, 14, 14); g.fillStyle = 'rgba(60,60,70,.6)'; g.fillRect(-5, -3, 10, .8); g.fillRect(-5, 0, 8, .8); g.restore(); }
  /* el emblema pintado en el ladrillo: A.L.M.A. con una gota tachada y un pato */
  g.fillStyle = 'rgba(236,226,200,.85)'; g.font = '40px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('A . L . M . A .', X(0), Y(-340)); g.font = '700 7px "Space Mono", monospace'; g.fillText('ALIANZA LOCAL DE MUEBLES Y APARATOS · ESTACIÓN Nº 1', X(0), Y(-326));
  /* carteles de SE BUSCA, viejos, tachados con rotulador (ahora son compañeros) */
  [['beige', -560, -230], ['secamanos', -470, -250], ['tarifa', 470, -240], ['duplex', 560, -225]].forEach(([id, x, y], i) => { g.save(); g.translate(X(x), Y(y)); g.rotate((r() - .5) * .12); g.fillStyle = 'rgb(226,210,170)'; g.fillRect(-26, -34, 52, 68); g.fillStyle = 'rgb(90,60,40)'; g.font = '13px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('SE BUSCA', 0, -22);
    const c = elencoCanvas(id, {}), s = Math.min(38 / c.width, 34 / c.height); g.imageSmoothingEnabled = false; g.globalAlpha = .85; g.drawImage(c, -c.width * s / 2, 14 - c.height * s, c.width * s, c.height * s); g.globalAlpha = 1;
    g.fillStyle = 'rgb(90,60,40)'; g.font = '700 5px "Space Mono", monospace'; g.fillText('RECOMPENSA', 0, 24); g.strokeStyle = 'rgba(200,30,40,.85)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-22, -28); g.lineTo(22, 30); g.moveTo(22, -28); g.lineTo(-22, 30); g.stroke(); g.restore(); });
  /* una tubería vista y el conducto eléctrico */
  g.fillStyle = 'rgb(84,90,96)'; g.fillRect(0, Y(-396), T.w, 7); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, Y(-396), T.w, 1.5); for (let x = 30; x < T.w; x += 120) { g.fillStyle = 'rgb(60,64,70)'; g.fillRect(x, Y(-398), 4, 11); }
  g.fillStyle = 'rgb(70,74,80)'; g.fillRect(X(250), Y(-396), 3, 300);
  /* el zócalo y la mancha de humedad */
  g.fillStyle = 'rgb(70,50,36)'; g.fillRect(0, Y(-14), T.w, 14); const hm = g.createRadialGradient(X(-650), Y(-40), 0, X(-650), Y(-40), 110); hm.addColorStop(0, 'rgba(40,30,20,.35)'); hm.addColorStop(1, 'rgba(40,30,20,0)'); g.fillStyle = hm; g.fillRect(X(-760), Y(-160), 230, 160);
}
/* la pared derecha (vista de lado): un tablón de avisos y un extintor pintados en el ladrillo */
function almaRightDetail(T) { const g = T.g, Y = y => y - AL.Y0; g.fillStyle = 'rgb(200,40,40)'; g.fillRect(560, Y(-120), 14, 40); g.fillStyle = 'rgb(40,40,40)'; g.fillRect(562, Y(-126), 10, 6);
  g.fillStyle = 'rgb(84,90,96)'; g.fillRect(0, Y(-396), T.w, 7); g.fillStyle = 'rgb(70,50,36)'; g.fillRect(0, Y(-14), T.w, 14); }
/* el suelo: tablas, el camino gastado de la puerta al corcho, una rejilla de desagüe y manchas de café */
function almaFloorDetail(T) { const g = T.g, r = mulberry32(721), U_ = x => x - AL.X0, V = z => AL.ZB - z;
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgb(186,150,110)'; for (let k = 0; k < 6; k++) { g.globalAlpha = .03; g.lineWidth = 120 - k * 16; g.beginPath(); g.moveTo(U_(0), V(130)); g.quadraticCurveTo(U_(-120), V(600), U_(0), V(1080)); g.stroke(); } g.restore();
  g.fillStyle = 'rgb(40,40,44)'; g.fillRect(U_(150) - 20, V(980) - 12, 40, 24); g.fillStyle = 'rgb(20,20,24)'; for (let i = 0; i < 6; i++) g.fillRect(U_(150) - 17 + i * 6.4, V(980) - 10, 3, 20);
  for (let i = 0; i < 9; i++) { const x = r() * T.w, y = r() * T.h, rr = 3 + r() * 8; g.fillStyle = 'rgba(60,36,20,.22)'; g.beginPath(); g.ellipse(x, y, rr, rr * .6, r(), 0, TAU); g.fill(); } }
/* lo que se ve por el ventanal: la calle de enfrente (ladrillo, ventanas, farola), de noche con lluvia o de día */
function almaOutside(mode) { const T = tex(700, 380, 1.1), g = T.g, r = mulberry32(mode === 'dia' ? 731 : 732), dia = mode === 'dia';
  const sk = g.createLinearGradient(0, 0, 0, 380); if (dia) { sk.addColorStop(0, 'rgb(170,200,226)'); sk.addColorStop(1, 'rgb(250,226,190)'); } else { sk.addColorStop(0, 'rgb(14,18,34)'); sk.addColorStop(1, 'rgb(40,36,56)'); } g.fillStyle = sk; g.fillRect(0, 0, 700, 380);
  let x = -10; while (x < 700) { const w = 90 + r() * 120, h = 200 + r() * 150, c = dia ? [176, 110, 84] : [52, 40, 46]; g.fillStyle = cssc(shc(c, (r() - .5) * .2)); g.fillRect(x, 380 - h, w, h);
    for (let yy = 380 - h + 20; yy < 360; yy += 46) for (let xx = x + 12; xx < x + w - 20; xx += 34) { const lit = !dia && r() < .45; g.fillStyle = lit ? 'rgb(255,200,120)' : dia ? 'rgb(150,170,190)' : 'rgb(24,24,34)'; g.fillRect(xx, yy, 18, 26); } x += w + 6; }
  if (!dia) { const lg = g.createRadialGradient(330, 150, 0, 330, 150, 160); lg.addColorStop(0, 'rgba(255,180,100,.6)'); lg.addColorStop(1, 'rgba(255,180,100,0)'); g.fillStyle = lg; g.fillRect(170, 0, 320, 330); g.fillStyle = 'rgb(20,20,24)'; g.fillRect(328, 140, 5, 240); g.fillStyle = 'rgb(255,220,160)'; g.fillRect(318, 136, 24, 8); }
  return T; }
/* ---------- piezas ---------- */
/* la persiana veneciana del ventanal (lamas con borde que brilla) y el parteluz */
function almaBlinds(t, o = {}) { const W_ = AL.WIN, n = SOL.n, P = (W_.y1 - W_.y0) / n;
  for (let k = 0; k < n; k++) { const y = W_.y0 + k * P + P * (1 - SOL.open) * .5, th = P * (1 - SOL.open), q = [[W_.x + 6, y - th * .4, W_.z0], [W_.x + 6, y - th * .4, W_.z1], [W_.x + 2, y + th * .6, W_.z1], [W_.x + 2, y + th * .6, W_.z0]];
    const Pq = poly3(q); if (!Pq) continue; ctx.fillStyle = cssc(mixc([214, 206, 186], SOL.amb, .35)); ctx.fill(Pq);
    const a = PJ(W_.x + 6, y - th * .4, W_.z0), b = PJ(W_.x + 6, y - th * .4, W_.z1); ctx.strokeStyle = cssc(SOL.col, .75 * SOL.k); ctx.lineWidth = Math.max(.6, PS(W_.z0) * 1.1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const M = poly3([[W_.x + 8, W_.y0, W_.mull - 10], [W_.x + 8, W_.y0, W_.mull + 10], [W_.x + 8, W_.y1, W_.mull + 10], [W_.x + 8, W_.y1, W_.mull - 10]]); if (M) { ctx.fillStyle = 'rgb(60,56,58)'; ctx.fill(M); }
  for (const z of [W_.z0 + 40, W_.mull - 40, W_.mull + 40, W_.z1 - 40]) { const a = PJ(W_.x + 7, W_.y0 - 4, z), b = PJ(W_.x + 7, W_.y1 + 34, z); ctx.strokeStyle = 'rgba(220,210,190,.7)'; ctx.lineWidth = Math.max(.5, PS(z) * .7); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* gotas que resbalan por el cristal (detrás de la persiana) */
function almaRainGlass(t, k) { if (k < .02) return; const W_ = AL.WIN; for (let i = 0; i < 40 * k; i++) { const z = W_.z0 + hsh(i, 1) * (W_.z1 - W_.z0), per = 1.2 + hsh(i, 2) * 2, ph = ((t + hsh(i, 3) * per) % per) / per, y = lerp(W_.y0, W_.y1, ph), p = PJ(W_.x - 2, y, z), q = PJ(W_.x - 2, y - 14 - hsh(i, 4) * 20, z), s = PS(z);
  ctx.strokeStyle = `rgba(200,220,250,${.35 * k})`; ctx.lineWidth = Math.max(.5, 1.2 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.fillStyle = `rgba(230,240,255,${.6 * k})`; ctx.beginPath(); ctx.arc(p[0], p[1], 1.4 * s, 0, TAU); ctx.fill(); } }
/* una columna de hierro remachado (de suelo a viga) */
function almaColumna(x, z) { const s = PS(z), a = PJ(x, AL.Y0 + 30, z), b = PJ(x, 0, z), w = 13 * s; const g = ctx.createLinearGradient(a[0] - w, 0, a[0] + w, 0); g.addColorStop(0, 'rgb(96,100,108)'); g.addColorStop(.35, 'rgb(70,74,82)'); g.addColorStop(1, 'rgb(34,36,42)'); ctx.fillStyle = g; ctx.fillRect(a[0] - w, a[1], 2 * w, b[1] - a[1]);
  ctx.fillStyle = 'rgb(44,46,52)'; ctx.fillRect(a[0] - w * 1.5, b[1] - 10 * s, 3 * w, 10 * s); ctx.fillRect(a[0] - w * 1.5, a[1], 3 * w, 9 * s); ctx.fillStyle = 'rgba(200,200,210,.5)'; for (let y = AL.Y0 + 60; y < -20; y += 34) { const p = PJ(x, y, z); ctx.beginPath(); ctx.arc(p[0] - w * .55, p[1], 1.4 * s, 0, TAU); ctx.arc(p[0] + w * .55, p[1], 1.4 * s, 0, TAU); ctx.fill(); } }
/* la viga en I a lo ancho, en z */
function almaViga(z) { const P = poly3([[AL.X0, AL.Y0, z], [AL.X1, AL.Y0, z], [AL.X1, AL.Y0 + 30, z], [AL.X0, AL.Y0 + 30, z]]); if (P) { ctx.fillStyle = 'rgb(56,60,66)'; ctx.fill(P); }
  const B = poly3([[AL.X0, AL.Y0 + 30, z - 8], [AL.X1, AL.Y0 + 30, z - 8], [AL.X1, AL.Y0 + 30, z + 8], [AL.X0, AL.Y0 + 30, z + 8]]); if (B) { ctx.fillStyle = 'rgb(36,38,44)'; ctx.fill(B); }
  ctx.fillStyle = 'rgba(210,210,220,.45)'; for (let x = AL.X0 + 20; x < AL.X1; x += 40) { const p = PJ(x, AL.Y0 + 22, z); ctx.beginPath(); ctx.arc(p[0], p[1], 1.2 * PS(z), 0, TAU); ctx.fill(); } }
/* la lámpara industrial de campana (esmalte verde) colgada del techo; on = encendida */
function almaLampara(t, x, z, on, y = -250) { const top = PJ(x, AL.Y0 + 30, z), b = PJ(x, y, z), s = PS(z), sw = Math.sin(t * .7 + x) * 1.5 * s; ctx.strokeStyle = 'rgb(24,24,28)'; ctx.lineWidth = Math.max(.6, .8 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(b[0] + sw, b[1]); ctx.stroke();
  ctx.fillStyle = 'rgb(40,82,62)'; ctx.beginPath(); ctx.moveTo(b[0] + sw - 4 * s, b[1]); ctx.lineTo(b[0] + sw + 4 * s, b[1]); ctx.lineTo(b[0] + sw + 22 * s, b[1] + 16 * s); ctx.lineTo(b[0] + sw - 22 * s, b[1] + 16 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(b[0] + sw - 4 * s, b[1] + 1 * s); ctx.lineTo(b[0] + sw - 15 * s, b[1] + 13 * s); ctx.lineTo(b[0] + sw - 11 * s, b[1] + 13 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = on > .05 ? `rgba(255,236,190,${.4 + .6 * on})` : 'rgb(200,200,190)'; ctx.beginPath(); ctx.ellipse(b[0] + sw, b[1] + 16 * s, 20 * s, 4 * s, 0, 0, TAU); ctx.fill();
  if (on > .05) { LGT(b[0] + sw, b[1] + 18 * s, 70 * s, '255,224,170', .32 * on); const f = PJ(x, -76, z); LGT(f[0], f[1], 120 * s, '255,214,160', .16 * on); } }
/* el ventilador de techo: aspas que giran (en 3D, vistas desde abajo) */
function almaVentilador(t, x, z, sp = 1.4) { const y = AL.Y0 + 70, c = PJ(x, y, z), top = PJ(x, AL.Y0 + 30, z), s = PS(z); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
  for (let i = 0; i < 4; i++) { const a = t * sp * TAU / 2 + i * PI / 2, L = 70, w = .2, p1 = PJ(x + Math.cos(a - w) * 12, y, z + Math.sin(a - w) * 12), p2 = PJ(x + Math.cos(a - .1) * L, y + 2, z + Math.sin(a - .1) * L), p3 = PJ(x + Math.cos(a + .1) * L, y + 2, z + Math.sin(a + .1) * L), p4 = PJ(x + Math.cos(a + w) * 12, y, z + Math.sin(a + w) * 12);
    ctx.fillStyle = 'rgb(92,62,40)'; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = 'rgb(60,60,64)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 9 * s, 5 * s, 0, 0, TAU); ctx.fill(); }
/* una mesa de comisaría con todo encima; o.lamp (0…1), o.papers, o.typewriter, o.phone, o.mug, o.name (placa) */
function almaMesa(t, x, z, o = {}) { const top = -76, w = 85, d = 43;
  box3({ x0: x - w, x1: x + w, y0: top, y1: top + 5, z0: z - d, z1: z + d }, { front: [92, 58, 34], top: ALX.desk ? null : [130, 86, 50] });
  if (ALX.desk) hplane(ALX.desk, x - w, x + w, z - d, z + d, top);
  box3({ x0: x - w + 6, x1: x - w + 60, y0: top + 5, y1: -4, z0: z - d + 4, z1: z + d - 4 }, { front: ALX.deskF ? null : [100, 64, 38], left: [80, 50, 30], right: [80, 50, 30] });
  if (ALX.deskF) vplane(ALX.deskF, [x - w + 6, z - d + 4], [x - w + 60, z - d + 4], top + 5, -4);
  for (let k = 0; k < 3; k++) { const p = PJ(x - w + 33, top + 18 + k * 18, z - d + 3), s = PS(z); ctx.fillStyle = 'rgb(196,170,110)'; ctx.fillRect(p[0] - 5 * s, p[1], 10 * s, 2 * s); }
  for (const lx of [x + w - 6]) box3({ x0: lx - 4, x1: lx, y0: top + 5, y1: 0, z0: z - d + 4, z1: z - d + 8 }, { front: [70, 44, 26] });
  const s = PS(z);
  /* papeles en pila y bandeja */ if (o.papers !== false) { for (let k = 0; k < 6; k++) { const p = PJ(x + 30 + (hsh(k, x) - .5) * 4, top - 1 - k * 1.4, z - 8); ctx.fillStyle = k % 2 ? 'rgb(244,240,226)' : 'rgb(232,226,206)'; ctx.fillRect(p[0] - 14 * s, p[1] - 1.5 * s, 28 * s, 1.6 * s); } const pp = PJ(x - 50, top - 1, z + 10); ctx.fillStyle = 'rgb(240,234,214)'; ctx.save(); ctx.translate(pp[0], pp[1]); ctx.rotate(.2); ctx.fillRect(-12 * s, -1 * s, 24 * s, 2 * s); ctx.restore(); }
  /* la máquina de escribir con su folio */ if (o.typewriter !== false) { const p = PJ(x - 10, top, z - 6); ctx.fillStyle = 'rgb(30,32,34)'; ctx.beginPath(); ctx.moveTo(p[0] - 17 * s, p[1]); ctx.lineTo(p[0] + 17 * s, p[1]); ctx.lineTo(p[0] + 13 * s, p[1] - 10 * s); ctx.lineTo(p[0] - 13 * s, p[1] - 10 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(200,196,186)'; for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) ctx.fillRect(p[0] - 12 * s + c * 3.2 * s + r * .8 * s, p[1] - 2.6 * s - r * 2.4 * s, 1.6 * s, 1.2 * s); ctx.fillStyle = 'rgb(20,20,22)'; ctx.fillRect(p[0] - 16 * s, p[1] - 14 * s, 32 * s, 4 * s); ctx.fillStyle = 'rgb(248,246,236)'; ctx.fillRect(p[0] - 9 * s, p[1] - 26 * s, 18 * s, 13 * s); ctx.fillStyle = 'rgba(40,40,50,.5)'; for (let k = 0; k < 3; k++) ctx.fillRect(p[0] - 7 * s, p[1] - 23 * s + k * 2.6 * s, 12 * s, .6 * s); }
  /* el teléfono de disco */ if (o.phone !== false) { const p = PJ(x + 58, top, z + 4); ctx.fillStyle = 'rgb(20,20,22)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 4 * s, 9 * s, 5 * s, 0, PI, 0); ctx.fill(); ctx.fillRect(p[0] - 9 * s, p[1] - 4 * s, 18 * s, 4 * s); ctx.fillStyle = 'rgb(220,220,214)'; ctx.beginPath(); ctx.arc(p[0], p[1] - 5 * s, 3 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(20,20,22)'; ctx.fillRect(p[0] - 11 * s, p[1] - 11 * s, 22 * s, 3.4 * s); }
  /* la taza */ if (o.mug !== false) { const p = PJ(x + 40, top, z + 18); ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(p[0] - 3.5 * s, p[1] - 8 * s, 7 * s, 8 * s); ctx.strokeStyle = 'rgb(240,236,226)'; ctx.lineWidth = Math.max(.5, 1.2 * s); ctx.beginPath(); ctx.arc(p[0] + 4 * s, p[1] - 4 * s, 2.4 * s, -1.2, 1.2); ctx.stroke(); if (o.steam) steamCols(t, { x: x + 40, y: top - 9, z: z + 18 }, { n: 2, h: 30, w: 1.2, a: .25 }); }
  /* la lámpara de banquero (pantalla verde) */ { const p = PJ(x - 62, top, z - 10); ctx.fillStyle = 'rgb(176,140,60)'; ctx.fillRect(p[0] - 5 * s, p[1] - 2 * s, 10 * s, 2 * s); ctx.fillRect(p[0] - .8 * s, p[1] - 22 * s, 1.6 * s, 20 * s); ctx.fillStyle = 'rgb(30,110,70)'; ctx.beginPath(); ctx.moveTo(p[0] - 13 * s, p[1] - 18 * s); ctx.lineTo(p[0] + 13 * s, p[1] - 18 * s); ctx.quadraticCurveTo(p[0] + 11 * s, p[1] - 27 * s, p[0], p[1] - 27 * s); ctx.quadraticCurveTo(p[0] - 11 * s, p[1] - 27 * s, p[0] - 13 * s, p[1] - 18 * s); ctx.fill();
    ctx.fillStyle = 'rgba(160,230,180,.35)'; ctx.fillRect(p[0] - 9 * s, p[1] - 25 * s, 4 * s, 5 * s); if ((o.lamp ?? 0) > .05) { ctx.fillStyle = `rgba(255,236,170,${o.lamp})`; ctx.fillRect(p[0] - 12 * s, p[1] - 18.5 * s, 24 * s, 1.6 * s); LGT(p[0], p[1] - 12 * s, 46 * s, '255,226,150', .3 * o.lamp); } }
  /* la placa con el nombre */ if (o.name) { const p = PJ(x + 6, top, z - d + 2); ctx.fillStyle = 'rgb(60,40,24)'; ctx.fillRect(p[0] - 16 * s, p[1] - 6 * s, 32 * s, 6 * s); ctx.fillStyle = 'rgb(226,190,100)'; ctx.font = `700 ${Math.max(2, 3.4 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText(o.name, p[0], p[1] - 1.8 * s); }
}
/* la silla giratoria de madera (detrás de la mesa) */
function almaSilla(x, z) { box3({ x0: x - 22, x1: x + 22, y0: -46, y1: -40, z0: z - 20, z1: z + 20 }, { front: [86, 54, 32], top: [110, 72, 44] }); box3({ x0: x - 22, x1: x + 22, y0: -100, y1: -50, z0: z + 16, z1: z + 20 }, { front: [96, 62, 36] }); const a = PJ(x, -40, z), b = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgb(40,40,44)'; ctx.fillRect(a[0] - 2 * s, a[1], 4 * s, b[1] - a[1]); ctx.fillRect(b[0] - 18 * s, b[1] - 2 * s, 36 * s, 3 * s); }
/* las taquillas metálicas abolladas (en la pared derecha, de cara a −x) */
function almaTaquillas(z0, z1) { const n = Math.round((z1 - z0) / 46); for (let i = 0; i < n; i++) { const za = z0 + i * 46, zb = za + 44, c = [[96, 118, 112], [104, 124, 118], [90, 110, 106]][i % 3]; const P = poly3([[AL.X1 - 40, -200, za], [AL.X1 - 40, -200, zb], [AL.X1 - 40, 0, zb], [AL.X1 - 40, 0, za]]); if (!P) continue; ctx.fillStyle = cssc(c); ctx.fill(P); ctx.strokeStyle = 'rgba(30,40,40,.7)'; ctx.lineWidth = Math.max(.6, PS(za) * .8); ctx.stroke(P);
  for (let k = 0; k < 4; k++) { const a = PJ(AL.X1 - 41, -186 + k * 5, za + 8), b = PJ(AL.X1 - 41, -186 + k * 5, zb - 8); ctx.strokeStyle = 'rgba(20,30,30,.6)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const h = PJ(AL.X1 - 41, -110, za + 6); ctx.fillStyle = 'rgb(190,190,186)'; ctx.fillRect(h[0] - 1, h[1] - 5 * PS(za), 2.2 * PS(za), 10 * PS(za)); if (hsh(i, 4) < .4) { const d = PJ(AL.X1 - 41, -60 - hsh(i, 5) * 80, za + 22); ctx.fillStyle = 'rgba(40,50,50,.35)'; ctx.beginPath(); ctx.ellipse(d[0], d[1], 4 * PS(za), 7 * PS(za), 0, 0, TAU); ctx.fill(); } }
  const T = poly3([[AL.X1 - 40, -200, z0], [AL.X1 - 40, -200, z0 + n * 46], [AL.X1 - 46, -206, z0 + n * 46], [AL.X1 - 46, -206, z0]]); if (T) { ctx.fillStyle = 'rgb(70,86,82)'; ctx.fill(T); } }
/* el perchero con las gabardinas y la fuente de agua (la garrafa vacía) */
function almaPerchero(x, z, n = 3) { const a = PJ(x, -190, z), b = PJ(x, 0, z), s = PS(z); ctx.strokeStyle = 'rgb(70,44,26)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.beginPath(); ctx.moveTo(b[0] - 16 * s, b[1]); ctx.lineTo(b[0] + 16 * s, b[1]); ctx.stroke();
  for (let i = 0; i < n; i++) { const dx = (i - 1) * 8 * s, c = ['rgb(176,150,104)', 'rgb(120,104,84)', 'rgb(150,126,90)'][i]; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(a[0] + dx, a[1] + 8 * s); ctx.lineTo(a[0] + dx - 9 * s, a[1] + 70 * s); ctx.lineTo(a[0] + dx + 9 * s, a[1] + 70 * s); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = 'rgb(60,56,52)'; ctx.fillRect(a[0] - 9 * s, a[1] - 8 * s, 18 * s, 4 * s); ctx.fillRect(a[0] - 6 * s, a[1] - 14 * s, 12 * s, 7 * s); }
function almaFuente(x, z) { box3({ x0: x - 16, x1: x + 16, y0: -100, y1: 0, z0: z - 16, z1: z + 16 }, { front: [210, 210, 204], left: [170, 170, 166], top: [190, 190, 186] }); const p = PJ(x, -100, z), s = PS(z); ctx.fillStyle = 'rgba(190,220,240,.35)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 22 * s, 13 * s, 24 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(.5, s); ctx.stroke(); ctx.fillStyle = 'rgb(70,120,200)'; ctx.fillRect(p[0] - 3 * s, p[1] - 70 * s, 6 * s, 30 * s * 0); }
/* el archivador metálico de cuatro cajones (Beige se siente en casa) */
function almaArchivador(x, z, c = [120, 124, 120]) { box3({ x0: x - 22, x1: x + 22, y0: -132, y1: 0, z0: z - 30, z1: z + 30 }, { front: c, left: shc(c, -.2), right: shc(c, -.2), top: shc(c, .15) }); for (let k = 0; k < 4; k++) { const p = PJ(x, -116 + k * 32, z - 31), s = PS(z); ctx.fillStyle = 'rgb(200,200,196)'; ctx.fillRect(p[0] - 7 * s, p[1], 14 * s, 2.4 * s); ctx.fillStyle = 'rgb(250,246,230)'; ctx.fillRect(p[0] - 5 * s, p[1] - 7 * s, 10 * s, 4 * s); } }
/* el calabozo: barrotes, banco, cubo, bombilla desnuda */
function almaCalabozoFondo(t) { const C_ = AL.CELL; box3({ x0: C_.x0 + 10, x1: C_.x1 - 30, y0: -44, y1: -38, z0: C_.z1 - 60, z1: C_.z1 - 10 }, { front: [80, 70, 60], top: [110, 96, 80] }); const b = PJ(C_.x0 + 60, -250, C_.z1 - 40), s = PS(C_.z1); ctx.fillStyle = 'rgba(255,230,170,.9)'; ctx.beginPath(); ctx.arc(b[0], b[1], 3 * s, 0, TAU); ctx.fill(); LGT(b[0], b[1], 80 * s, '255,220,160', .22); }
function almaBarrotes(t, open = 0) { const C_ = AL.CELL, z = C_.z0; for (let x = C_.x0; x <= C_.x1; x += 22) { if (open > 0 && x > C_.x1 - 120 && x < C_.x1 - 10) continue; const a = PJ(x, -300, z), b = PJ(x, 0, z), s = PS(z); ctx.strokeStyle = 'rgb(40,42,48)'; ctx.lineWidth = Math.max(1, 3.4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(200,200,210,.35)'; ctx.lineWidth = Math.max(.5, s); ctx.beginPath(); ctx.moveTo(a[0] - s, a[1]); ctx.lineTo(b[0] - s, b[1]); ctx.stroke(); }
  for (const y of [-300, -150, -8]) { const a = PJ(C_.x0, y, z), b = PJ(C_.x1, y, z); ctx.strokeStyle = 'rgb(40,42,48)'; ctx.lineWidth = Math.max(1, 4 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const P = poly3([[C_.x1, -300, C_.z0], [C_.x1, -300, C_.z1], [C_.x1, 0, C_.z1], [C_.x1, 0, C_.z0]]); if (P) { ctx.fillStyle = 'rgb(120,64,50)'; ctx.fill(P); } }
/* el despacho de cristal: madera abajo, cristal esmerilado arriba con letras doradas */
function almaDespacho(t, lit = 1) { const O = AL.OFF, z = O.z0; const L = poly3([[O.x0, -110, z], [O.x1, -110, z], [O.x1, 0, z], [O.x0, 0, z]]); if (L) { ctx.fillStyle = 'rgb(92,58,34)'; ctx.fill(L); }
  const G = poly3([[O.x0, -290, z], [O.x1, -290, z], [O.x1, -110, z], [O.x0, -110, z]]); if (G) { ctx.fillStyle = `rgba(214,206,170,${.55 + .2 * lit})`; ctx.fill(G); }
  for (const x of [O.x0, O.x0 + 170, O.x1]) { const a = PJ(x, -300, z), b = PJ(x, 0, z); ctx.strokeStyle = 'rgb(60,40,24)'; ctx.lineWidth = Math.max(1, 4 * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const p = PJ(O.x0 + 85, -210, z - 1), s = PS(z); ctx.fillStyle = 'rgb(214,170,70)'; ctx.font = `${Math.max(3, 18 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('DESPACHO', p[0], p[1]); ctx.font = `700 ${Math.max(2, 5 * s)}px "Space Mono", monospace`; ctx.fillText('A.L.M.A.', p[0], p[1] + 10 * s);
  if (lit > .05) { const c = PJ((O.x0 + O.x1) / 2, -200, z + 60); LGT(c[0], c[1], 110 * s, '255,220,160', .16 * lit); } }
/* el reloj de pared (manecillas con la hora h en horas) */
function almaReloj(h) { const c = PJ(0, -370, AL.ZB - 2), s = PS(AL.ZB), R = 20 * s; ctx.fillStyle = 'rgb(240,236,222)'; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(30,30,34)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.fillStyle = 'rgb(30,30,34)'; ctx.fillRect(c[0] + Math.cos(a) * R * .8 - .5, c[1] + Math.sin(a) * R * .8 - .5, Math.max(1, s), Math.max(1, s)); }
  const hh = (h % 12) / 12 * TAU - PI / 2, mm = (h % 1) * TAU - PI / 2; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(hh) * R * .5, c[1] + Math.sin(hh) * R * .5); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(mm) * R * .78, c[1] + Math.sin(mm) * R * .78); ctx.stroke(); }
/* el hilo rojo del corcho (vivo: se tiende por partes con k) */
function almaHilo(k) { if (k <= 0) return; const z = AL.ZB - 3, pts = [[-205, -250], [-30, -230], [-170, -170], [10, -200], [130, -260], [210, -180], [60, -150]]; ctx.strokeStyle = 'rgb(206,30,40)'; ctx.lineWidth = Math.max(.6, PS(z) * 1.1);
  for (let i = 0; i < pts.length - 1; i++) { const u = clamp(k * (pts.length - 1) - i); if (u <= 0) break; const a = PJ(pts[i][0], pts[i][1], z), b = PJ(lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u), z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
/* la cafetera-laboratorio de la Tetera: mesa de chapa, cafetera de émbolo, tubos de cobre y frascos */
function almaLab(t, on = 1) { const { x, z } = AL.LAB; box3({ x0: x - 80, x1: x + 80, y0: -82, y1: -76, z0: z - 36, z1: z + 36 }, { front: [130, 136, 140], top: [170, 176, 180] }); for (const lx of [x - 74, x + 70]) box3({ x0: lx, x1: lx + 4, y0: -76, y1: 0, z0: z - 32, z1: z - 28 }, { front: [80, 84, 90] });
  const p = PJ(x - 20, -82, z), s = PS(z); ctx.fillStyle = 'rgb(176,120,70)'; ctx.fillRect(p[0] - 10 * s, p[1] - 40 * s, 20 * s, 40 * s); ctx.fillStyle = 'rgb(210,160,100)'; ctx.fillRect(p[0] - 10 * s, p[1] - 40 * s, 5 * s, 40 * s); ctx.fillStyle = 'rgb(50,50,54)'; ctx.fillRect(p[0] - 12 * s, p[1] - 46 * s, 24 * s, 6 * s); ctx.fillRect(p[0] - 1 * s, p[1] - 54 * s, 2 * s, 8 * s);
  ctx.strokeStyle = 'rgb(186,120,70)'; ctx.lineWidth = Math.max(1, 2.4 * s); ctx.beginPath(); ctx.moveTo(p[0] + 10 * s, p[1] - 30 * s); ctx.bezierCurveTo(p[0] + 40 * s, p[1] - 70 * s, p[0] + 60 * s, p[1] - 10 * s, p[0] + 80 * s, p[1] - 30 * s); ctx.stroke();
  for (let i = 0; i < 4; i++) { const q = PJ(x + 30 + i * 12, -82, z - 10 + (i % 2) * 14); ctx.fillStyle = ['rgba(120,220,180,.7)', 'rgba(250,180,90,.7)', 'rgba(170,140,240,.7)', 'rgba(120,200,250,.7)'][i]; ctx.fillRect(q[0] - 3 * s, q[1] - 12 * s, 6 * s, 12 * s); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(q[0] - 3 * s, q[1] - 12 * s, 1.2 * s, 12 * s); }
  if (on) { steamCols(t, { x: x - 20, y: -136, z }, { n: 3, h: 50, w: 1.4, a: .3 }); const g = PJ(x - 20, -100, z); LGT(g[0], g[1], 40 * s, '255,160,80', .2); } }
/* ---------- la sala ---------- */
function drawAlma(t, o = {}) {
  const mode = o.mode || 'noche', dia = mode === 'dia', LA = Array.isArray(o.lamps) ? o.lamps : null, lamps = LA ? Math.max(...LA) : (o.lamps ?? (dia ? 0 : 1)), lampI = i => LA ? (LA[i] ?? 0) : lamps;
  almaSol(mode); if (o.shaft != null) SOL.shaft = o.shaft; lightsBegin(); T0();
  /* lo de fuera del ventanal */
  vplane(dia ? ALX.outD : ALX.outN, [-900, 300], [-900, 1000], -480, 60);
  /* techo, vigas y suelo */
  hplane(ALX.ceil, AL.X0, AL.X1, AL.ZF, AL.ZB, AL.Y0);
  hplane(ALX.floor, AL.X0, AL.X1, AL.ZF, AL.ZB, 0);
  solOn({ id: 'floor', t: 'h', y: 0, x0: AL.X0, x1: AL.X1, z0: AL.ZF, z1: AL.ZB, occ: ALM_OCC() });
  /* la pared del fondo */
  vplane(ALX.back, [AL.X0, AL.ZB], [AL.X1, AL.ZB], AL.Y0, 0);
  solOn({ id: 'back', t: 'vz', z: AL.ZB, x0: AL.X0, x1: AL.X1, y0: AL.Y0, y1: 0, occ: ALM_OCC() });
  /* las ventanas de fábrica del fondo (cristal con cuadrícula de hierro; brillan de día, azules de noche) */
  for (const [xa, xb] of [[-600, -320], [320, 600]]) { const P = poly3([[xa, -400, AL.ZB - 1], [xb, -400, AL.ZB - 1], [xb, -250, AL.ZB - 1], [xa, -250, AL.ZB - 1]]); if (P) { ctx.fillStyle = dia ? 'rgb(236,226,196)' : mode === 'madrugada' ? 'rgb(90,110,160)' : 'rgb(36,42,70)'; ctx.fill(P); }
    for (let x = xa; x <= xb; x += 35) { const a = PJ(x, -400, AL.ZB - 2), b = PJ(x, -250, AL.ZB - 2); ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = Math.max(.6, PS(AL.ZB) * 2); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (let y = -400; y <= -250; y += 30) { const a = PJ(xa, y, AL.ZB - 2), b = PJ(xb, y, AL.ZB - 2); ctx.strokeStyle = 'rgb(40,40,44)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    if (dia) { const c = PJ((xa + xb) / 2, -330, AL.ZB); LGT(c[0], c[1], 260 * PS(AL.ZB), '255,236,200', .4); } }
  almaReloj(o.hour ?? 3.2);
  almaHilo(o.board ?? 1);
  /* la pared izquierda con el hueco del ventanal */
  const W_ = AL.WIN, D_ = AL.ZB - AL.ZF, uz = z => (z - AL.ZF) / D_, vy = y => (y - AL.Y0) / -AL.Y0, wl = (z0, z1, y0, y1) => vplane(ALX.left, [AL.X0, z0], [AL.X0, z1], y0, y1, { u0: uz(z0), u1: uz(z1), v0: vy(y0), v1: vy(y1) });
  wl(AL.ZF, W_.z0, AL.Y0, 0); wl(W_.z1, AL.ZB, AL.Y0, 0); wl(W_.z0, W_.z1, AL.Y0, W_.y0); wl(W_.z0, W_.z1, W_.y1, 0);
  const rv = (pts, c) => { const P = poly3(pts); if (P) { ctx.fillStyle = cssc(c); ctx.fill(P); } };
  rv([[AL.X0, W_.y0, W_.z1], [AL.X0 - 24, W_.y0, W_.z1], [AL.X0 - 24, W_.y1, W_.z1], [AL.X0, W_.y1, W_.z1]], [120, 80, 64]); rv([[AL.X0, W_.y0, W_.z0], [AL.X0 - 24, W_.y0, W_.z0], [AL.X0 - 24, W_.y0, W_.z1], [AL.X0, W_.y0, W_.z1]], [96, 62, 50]);
  rv([[AL.X0 + 10, W_.y1, W_.z0 - 12], [AL.X0 + 10, W_.y1, W_.z1 + 12], [AL.X0 - 24, W_.y1, W_.z1 + 12], [AL.X0 - 24, W_.y1, W_.z0 - 12]], [180, 170, 156]);
  /* el radiador de hierro bajo la ventana */
  for (let z = W_.z0 + 30; z < W_.z1 - 30; z += 14) box3({ x0: AL.X0 + 6, x1: AL.X0 + 20, y0: -84, y1: -12, z0: z, z1: z + 9 }, { front: [150, 146, 136], right: [120, 116, 108], top: [170, 166, 156] });
  { const wc = PJ(W_.x, (W_.y0 + W_.y1) / 2, (W_.z0 + W_.z1) / 2); LGT(wc[0], wc[1], 380 * PS(W_.z1), dia ? '255,222,160' : mode === 'madrugada' ? '160,190,255' : '255,170,100', (dia ? .5 : .25) * SOL.k); }
  if (!dia) almaRainGlass(t, o.rain ?? 1);
  /* la pared derecha */
  vplane(ALX.right, [AL.X1, AL.ZB], [AL.X1, AL.ZF], AL.Y0, 0);
  /* las vigas en I y las columnas, en la lista */
  for (const z of [520, 860]) put(z + 9, () => almaViga(z));
  AL.COLS.forEach(([x, z]) => put(z, () => almaColumna(x, z)));
  put(W_.z0 - 1, () => almaBlinds(t));
  /* calabozo, despacho, taquillas, perchero, fuente, archivadores, la mesa de la Tetera */
  put(AL.CELL.z1 - 5, () => almaCalabozoFondo(t)); put(AL.CELL.z0, () => almaBarrotes(t, o.cellOpen ?? 0));
  put(AL.OFF.z0, () => almaDespacho(t, lamps));
  put(700, () => almaTaquillas(300, 700)); put(780, () => almaFuente(AL.X1 - 40, 780)); put(850, () => almaPerchero(AL.X1 - 60, 850));
  put(250, () => almaArchivador(AL.X1 - 60, 250)); put(1080, () => almaArchivador(-300, 1150, [110, 116, 112]));
  put(AL.LAB.z + 36, () => almaLab(t, lamps > .1 || dia));
  AL.DESKS.forEach(([x, z], i) => { put(z + 50, () => almaSilla(x, z + 70)); put(z + 43, () => almaMesa(t, x, z, { lamp: lampI(i), name: (o.names || [])[i], steam: i === 1 && dia, typewriter: i !== 3, phone: i !== 2 })); });
  /* lámparas de campana y ventiladores */
  AL.LAMPS.forEach(([x, z], i) => put(z - 1, () => almaLampara(t, x, z, lampI(i))));
  AL.FANS.forEach(([x, z]) => put(z, () => almaVentilador(t, x, z, o.fan ?? 1.2)));
  if (o.items) o.items(put, t);
  /* polvo en los haces */
  dustPut(dustAmbient(t, { x0: AL.X0, x1: 200, y0: AL.Y0 + 40, y1: -10, z0: 300, z1: 1100 }, dia ? 320 : 160, 7), { bands: [[0, 600], [600, 900], [900, 1300]], dim: dia ? .05 : .03 });
  flush();
  solShafts(AL.ZB);
  if (o.fx) o.fx(t);
  if (!dia) tint(mode === 'madrugada' ? '120,140,200' : '120,120,170', .22 + (1 - lamps) * .4);
  lightsComp(0);
}
/* =====================================================================
   POR FUERA (v2): un edificio de esquina en volumen, de noche bajo la lluvia
   Planta: el chaflán de la esquina mira a la cámara (x −300…300, z 1250) con la puerta doble; de sus extremos salen las dos
   fachadas, que se alejan: la izquierda hasta (−2700, 2450) y la derecha hasta (2700, 2450). Tres plantas (1500 de alto) de
   ladrillo con dinteles de piedra; en el chaflán, el neón vertical A.L.M.A. y el letrero ESTACIÓN Nº 1 sobre la puerta.
   La acera sigue las dos fachadas (300 de ancho, bordillo de 14) y delante está la calle mojada.
   Fachada derecha: toldos rojos en la planta baja, la escalera de incendios en zigzag y el anuncio pintado del almacén.
   Fachada izquierda: ventanas de la sala con persianas encendidas. En el tejado, el depósito de agua (sobre la derecha).
   ===================================================================== */
const ALF = { Z: 1250, X0: -300, X1: 300, HT: 1500, ZC: 950, DOOR: [-110, 110, -300], NEON: { y: -360, w: 440 }, LEN: 2600,
  L: [-2700, 2450], R: [2700, 2450] };
/* un punto de una fachada: lado (-1 izquierda, 1 derecha, 0 chaflán), u = distancia desde la esquina (o x en el chaflán), y, salida hacia fuera (out) */
function alfP(side, u, y, out = 0) { if (side === 0) return [u, y, ALF.Z - out]; const [ex, ez] = side < 0 ? ALF.L : ALF.R, x0 = side < 0 ? ALF.X0 : ALF.X1, dx = ex - x0, dz = ez - ALF.Z, L = Math.hypot(dx, dz), nx = dx / L, nz = dz / L;
  /* la normal hacia la calle */ const ox = side < 0 ? -nz : nz, oz = side < 0 ? nx : -nx; return [x0 + nx * u + ox * out, y, ALF.Z + nz * u + oz * out]; }
function alfQuad(side, u0, u1, y0, y1, out = 0) { return [alfP(side, u0, y0, out), alfP(side, u1, y0, out), alfP(side, u1, y1, out), alfP(side, u0, y1, out)]; }
function almaFuera() { const LEN = Math.hypot(ALF.L[0] - ALF.X0, ALF.L[1] - ALF.Z);
  const fach = (seed, side) => { const T = matBrick(LEN, ALF.HT, { seed, soot: 12, wash: .18 }), g = T.g, Y = y => y + ALF.HT;
    /* cornisa, impostas de piedra entre plantas y bajantes */ g.fillStyle = 'rgb(150,140,126)'; g.fillRect(0, 0, T.w, 34); g.fillStyle = 'rgb(120,112,100)'; g.fillRect(0, 34, T.w, 8); for (const y of [-500, -1000]) { g.fillStyle = 'rgb(146,136,122)'; g.fillRect(0, Y(y), T.w, 14); }
    for (const x of [40, T.w - 60]) { g.fillStyle = 'rgb(46,48,52)'; g.fillRect(x, 30, 10, T.h - 30); for (let y = 80; y < T.h; y += 160) g.fillRect(x - 4, y, 18, 6); }
    /* dinteles sobre los huecos de las plantas altas */ for (const y of [-1300, -800]) for (let u = 200; u < T.w - 300; u += 420) { g.fillStyle = 'rgb(160,150,136)'; g.fillRect(u - 14, Y(y) - 24, 248, 22); g.fillStyle = 'rgb(130,122,110)'; g.fillRect(u - 10, Y(y) + 250, 240, 14); }
    if (side > 0) { /* el anuncio pintado, medio borrado */ g.save(); g.globalAlpha = .55; g.fillStyle = 'rgb(214,200,170)'; g.font = '120px "Bebas Neue", sans-serif'; g.fillText('ALMACÉN CAUDAL & HIJOS', 360, Y(-1060)); g.font = '60px "Bebas Neue", sans-serif'; g.fillText('OBJETOS PERDIDOS · DESDE 1962', 380, Y(-990)); g.restore(); }
    texShade(T, [40, 40, 80], .5); return T; };
  ALX.facL = fach(741, -1); ALX.facR = fach(744, 1);
  ALX.facC = matBrick(ALF.X1 - ALF.X0, ALF.HT, { seed: 745, soot: 10, wash: .2 }); { const g = ALX.facC.g, Y = y => y + ALF.HT; g.fillStyle = 'rgb(150,140,126)'; g.fillRect(0, 0, ALX.facC.w, 34); for (const y of [-500, -1000]) g.fillRect(0, Y(y), ALX.facC.w, 14);
    g.fillStyle = 'rgb(200,190,170)'; g.font = '700 16px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('1962', ALX.facC.w / 2, Y(-1420)); texShade(ALX.facC, [40, 40, 80], .5); }
  ALX.facA = matAsphalt(6000, 1400, { seed: 742 }); ALX.facS = matConcrete(6000, 1400, { seed: 743 }); texShade(ALX.facA, [60, 60, 90], .35); texShade(ALX.facS, [50, 50, 80], .35); }
/* el neón: vertical en el chaflán (A L M A, de arriba abajo, en una caja que sale de la esquina) y el letrero ESTACIÓN sobre la puerta */
function almaNeon(t, on, flick = 0) { const f = on * (flick ? (Math.sin(t * 37) > -.2 ? 1 : .25) * (hsh(Math.floor(t * 9), 3) < flick ? .2 : 1) : 1), z0 = ALF.Z - 130, z1 = ALF.Z - 4;
  box3({ x0: -60, x1: 60, y0: -1300, y1: -560, z0, z1 }, { front: [26, 22, 30], left: [40, 34, 44], right: [40, 34, 44], bottom: [30, 26, 34] });
  for (const y of [-1260, -600]) { const a = PJ(0, y, z0 + 10), b = PJ(0, y, ALF.Z); ctx.strokeStyle = 'rgb(40,40,44)'; ctx.lineWidth = Math.max(1, 6 * PS(z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const s = PS(z0); ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${Math.max(4, 150 * s)}px "Bebas Neue", sans-serif`;
  { const a = PJ(-52, -1292, z0 - 1), b = PJ(52, -568, z0 - 1); ctx.strokeStyle = f > .05 ? `rgba(255,120,180,${.5 + .5 * f})` : 'rgb(80,50,60)'; ctx.lineWidth = Math.max(1, 5 * s); if (f > .05) { ctx.shadowColor = 'rgba(255,80,150,1)'; ctx.shadowBlur = 20 * s; } ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  'ALMA'.split('').forEach((ch, i) => { const p = PJ(0, -1210 + i * 174, z0 - 1); if (f > .05) { ctx.shadowColor = `rgba(255,70,150,${f})`; ctx.shadowBlur = 34 * s; ctx.fillStyle = `rgba(255,${Math.round(180 + 60 * f)},${Math.round(210 + 30 * f)},${.4 + .6 * f})`; } else { ctx.shadowBlur = 0; ctx.fillStyle = 'rgb(96,64,76)'; } ctx.fillText(ch, p[0], p[1]); });
  ctx.restore();
  { const N = ALF.NEON, z = ALF.Z - 14, c = PJ(0, N.y, z), sz = PS(z), w = N.w * sz, h = 90 * sz; ctx.fillStyle = 'rgb(26,24,30)'; ctx.fillRect(c[0] - w / 2, c[1] - h / 2, w, h); ctx.strokeStyle = 'rgb(60,56,64)'; ctx.lineWidth = Math.max(1, 3 * sz); ctx.strokeRect(c[0] - w / 2, c[1] - h / 2, w, h);
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${Math.max(3, 30 * sz)}px "Space Mono", monospace`; if (f > .05) { ctx.shadowColor = `rgba(120,220,255,${f})`; ctx.shadowBlur = 16 * sz; ctx.fillStyle = `rgba(170,240,255,${.4 + .6 * f})`; } else ctx.fillStyle = 'rgb(50,70,80)'; ctx.fillText('ESTACIÓN Nº 1', c[0], c[1] - 10 * sz); ctx.font = `${Math.max(2, 15 * sz)}px "Space Mono", monospace`; ctx.fillText('ABIERTO 24 H', c[0], c[1] + 22 * sz); ctx.restore(); }
  if (f > .05) { const c = PJ(0, -1000, z0); LGT(c[0], c[1], 900 * s, '255,90,150', .55 * f); LGT(c[0], c[1] + 500 * s, 1400 * s, '255,120,170', .22 * f); const d = PJ(0, ALF.NEON.y, ALF.Z); LGT(d[0], d[1], 400 * PS(ALF.Z), '120,220,255', .3 * f); } return f; }
function almaDeposito(t) { const [x, , z] = alfP(1, 1500, 0), y0 = -ALF.HT, s = PS(z); for (const dx of [-70, 0, 70]) { const a = PJ(x + dx, y0 + 10, z), b = PJ(x + dx * .7, y0 - 200, z); ctx.strokeStyle = 'rgb(40,32,30)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const t0 = PJ(x - 100, y0 - 420, z), t1 = PJ(x + 100, y0 - 200, z); ctx.fillStyle = 'rgb(70,50,40)'; ctx.fillRect(t0[0], t0[1], t1[0] - t0[0], t1[1] - t0[1]); ctx.fillStyle = 'rgb(40,30,26)'; for (let k = 0; k < 6; k++) ctx.fillRect(t0[0], t0[1] + (t1[1] - t0[1]) * (k + .5) / 6, t1[0] - t0[0], 2.2 * s);
  ctx.fillStyle = 'rgb(54,40,34)'; ctx.beginPath(); ctx.moveTo(t0[0] - 10 * s, t0[1]); ctx.lineTo((t0[0] + t1[0]) / 2, t0[1] - 60 * s); ctx.lineTo(t1[0] + 10 * s, t0[1]); ctx.closePath(); ctx.fill(); }
/* una ventana en una fachada: hueco, persiana (encendida o no), alféizar */
function alfVentana(side, u, y0, y1, w, lit, o = {}) { const Q = poly3(alfQuad(side, u, u + w, y0, y1, -1)); if (!Q) return; ctx.fillStyle = lit ? (o.col || 'rgb(255,196,120)') : 'rgb(24,26,38)'; ctx.fill(Q);
  if (lit) { const n = Math.round((y1 - y0) / 14), down = o.down ?? 1; for (let k = 0; k < n * down; k++) { const y = y0 + k * 14 + 6, a = PJ(...alfP(side, u, y, 2)), b = PJ(...alfP(side, u + w, y, 2)); ctx.strokeStyle = 'rgba(110,64,36,.8)'; ctx.lineWidth = Math.max(.7, 5 * PS(alfP(side, u, y)[2])); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const c = PJ(...alfP(side, u + w / 2, (y0 + y1) / 2, 0)); LGT(c[0], c[1], 300 * PS(alfP(side, u + w / 2, 0)[2]), '255,190,120', .45); }
  else { const a = PJ(...alfP(side, u + w * .2, y0 + 20, 1)), b = PJ(...alfP(side, u + w * .5, y1 - 20, 1)); ctx.strokeStyle = 'rgba(120,130,170,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const sill = poly3(alfQuad(side, u - 10, u + w + 10, y1, y1 + 12, 8)); if (sill) { ctx.fillStyle = 'rgb(150,140,126)'; ctx.fill(sill); } }
function almaEscalera(t) { const side = 1, U0 = 1650, U1 = 2200, out = 90; ctx.strokeStyle = 'rgb(24,24,28)'; ctx.fillStyle = 'rgb(24,24,28)';
  for (const y of [-520, -1020]) { const P = poly3([alfP(side, U0, y, 0), alfP(side, U1, y, 0), alfP(side, U1, y, out), alfP(side, U0, y, out)]); if (P) ctx.fill(P);
    for (let u = U0; u <= U1; u += 50) { const a = PJ(...alfP(side, u, y, out)), b = PJ(...alfP(side, u, y - 100, out)); ctx.lineWidth = Math.max(.6, 1.6 * PS(alfP(side, u, y)[2])); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const r0 = PJ(...alfP(side, U0, y - 100, out)), r1 = PJ(...alfP(side, U1, y - 100, out)); ctx.lineWidth = Math.max(1, 3 * PS(alfP(side, U0, y)[2])); ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(r1[0], r1[1]); ctx.stroke(); }
  for (const [ya, yb, ua, ub] of [[-1020, -520, U0 + 40, U1 - 40], [-520, -40, U1 - 40, U0 + 40]]) { const a = PJ(...alfP(side, ua, ya, out * .6)), b = PJ(...alfP(side, ub, yb, out * .6)); ctx.lineWidth = Math.max(1, 4 * PS(alfP(side, ua, ya)[2])); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); for (let i = 1; i < 12; i++) { const p = PJ(...alfP(side, lerp(ua, ub, i / 12), lerp(ya, yb, i / 12), out * .6)); ctx.fillRect(p[0] - 6, p[1], 12, 2); } } }
function almaFarola(t, x, z) { const a = PJ(x, -420, z), b = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgb(26,28,32)'; ctx.fillRect(a[0] - 3 * s, a[1], 6 * s, b[1] - a[1]); ctx.fillRect(b[0] - 8 * s, b[1] - 18 * s, 16 * s, 18 * s); const c = PJ(x + (x < 0 ? 40 : -40), -420, z); ctx.strokeStyle = 'rgb(26,28,32)'; ctx.lineWidth = Math.max(1, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0], a[1] - 20 * s, c[0], c[1]); ctx.stroke();
  ctx.fillStyle = 'rgba(255,214,150,.95)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + 6 * s, 10 * s, 5 * s, 0, 0, TAU); ctx.fill(); LGT(c[0], c[1] + 10 * s, 520 * s, '255,190,110', .55); const f = PJ(x + (x < 0 ? 40 : -40), 0, z); LGT(f[0], f[1], 380 * s, '255,190,110', .35); }
/* un toldo rojo a rayas sobre su fachada: arriba pegado a la pared, abajo volado y con faldón */
function alfToldo(side, u, w, t) { for (let k = 0; k < 8; k++) { const u0 = u + k * w / 8, u1 = u0 + w / 8, P = poly3([alfP(side, u0, -470, 0), alfP(side, u1, -470, 0), alfP(side, u1, -390, 150), alfP(side, u0, -390, 150)]); if (P) { ctx.fillStyle = k % 2 ? 'rgb(176,40,44)' : 'rgb(214,196,186)'; ctx.fill(P); } const F = poly3([alfP(side, u0, -390, 150), alfP(side, u1, -390, 150), alfP(side, u1, -350, 150), alfP(side, u0, -350, 150)]); if (F) { ctx.fillStyle = k % 2 ? 'rgb(140,30,34)' : 'rgb(170,154,146)'; ctx.fill(F); } }
  for (let j = 0; j < 4; j++) { const ph = ((t * 1.3 + j * .27 + u * .001) % 1), p = PJ(...alfP(side, u + w * (j + .5) / 4, -350 + ph * 350, 150)); ctx.fillStyle = `rgba(200,214,236,${.5 * (1 - ph)})`; ctx.fillRect(p[0], p[1], 2, 6); } }
function drawAlmaFuera(t, o = {}) {
  lightsBegin(); T0(); const on = o.neon ?? 1, lit = o.lit ?? 1, Z = ALF.Z;
  /* cielo de tormenta detrás */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sk = ctx.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, 'rgb(14,16,28)'); sk.addColorStop(1, 'rgb(36,32,52)'); ctx.fillStyle = sk; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  /* los edificios vecinos, más allá de las fachadas */ for (const sd of [-1, 1]) { const [ex, ez] = sd < 0 ? ALF.L : ALF.R; box3({ x0: sd < 0 ? ex - 2200 : ex, x1: sd < 0 ? ex : ex + 2200, y0: -1900, y1: 0, z0: ez, z1: ez + 1200 }, { front: [30, 28, 40] }); for (let k = 0; k < 8; k++) { const wx = (sd < 0 ? ex - 2000 : ex + 200) + (k % 4) * 460, wy = -1600 + Math.floor(k / 4) * 600, P = poly3([[wx, wy, ez - 1], [wx + 160, wy, ez - 1], [wx + 160, wy + 220, ez - 1], [wx, wy + 220, ez - 1]]); if (P && hsh(k, sd) < .5) { ctx.fillStyle = 'rgb(200,170,110)'; ctx.fill(P); } } }
  /* la calle y la acera (siguiendo las dos fachadas) */
  hplane(ALX.facA, -4000, 4000, -200, 2600, 0);
  { const w = 300, pts = [alfP(-1, ALF.LEN + 400, 0, w), alfP(-1, 0, 0, w), [ALF.X0 - w * .4, 0, Z - w], [ALF.X1 + w * .4, 0, Z - w], alfP(1, 0, 0, w), alfP(1, ALF.LEN + 400, 0, w), alfP(1, ALF.LEN + 400, 0, 0), alfP(1, 0, 0, 0), alfP(-1, 0, 0, 0), alfP(-1, ALF.LEN + 400, 0, 0)].map(p => [p[0], -14, p[2]]); const P = poly3(pts); if (P) { ctx.save(); ctx.clip(P); hplane(ALX.facS, -4000, 4000, -200, 2600, -14); ctx.restore(); }
    const C = poly3(pts.slice(0, 6).map(p => [p[0], -14, p[2]]).concat(pts.slice(0, 6).reverse().map(p => [p[0], 0, p[2] - 1]))); if (C) { ctx.fillStyle = 'rgb(76,76,86)'; ctx.fill(C); } }
  /* las dos fachadas y el chaflán */
  /* tiras finas: cada tira es un paralelogramo y, con la pared muy en escorzo y cerca, las gruesas dejan el pie en dientes de sierra */
  vplane(ALX.facL, ALF.L.slice(), [ALF.X0, Z], -ALF.HT, 0, { u0: 1, u1: 0, n: 260 }); vplane(ALX.facR, [ALF.X1, Z], ALF.R.slice(), -ALF.HT, 0, { n: 260 });
  vplane(ALX.facC, [ALF.X0, Z], [ALF.X1, Z], -ALF.HT, 0);
  /* la cornisa que sobresale por arriba */ for (const sd of [-1, 1]) { const P = poly3([alfP(sd, 0, -ALF.HT, 0), alfP(sd, ALF.LEN, -ALF.HT, 0), alfP(sd, ALF.LEN, -ALF.HT, 40), alfP(sd, 0, -ALF.HT, 40)]); if (P) { ctx.fillStyle = 'rgb(120,112,102)'; ctx.fill(P); } }
  almaDeposito(t);
  /* ventanas: planta baja de la sala (izquierda, con persianas), plantas altas en las dos fachadas */
  for (let k = 0; k < 4; k++) alfVentana(-1, 260 + k * 520, -380, -80, 340, lit > .1);
  for (const sd of [-1, 1]) for (const [y0, y1] of [[-1300, -1050], [-800, -550]]) for (let k = 0; k < 6; k++) { const u = 200 + k * 420; if (sd > 0 && y0 === -1300 && k > 0 && k < 4) continue; alfVentana(sd, u, y0, y1, 220, lit > .1 && hsh(k * 3 + y0, sd + 5) < .45, { col: 'rgb(240,200,140)', down: .6 }); }
  /* planta baja derecha: escaparates viejos tras los toldos */ for (let k = 0; k < 3; k++) { alfVentana(1, 300 + k * 600, -360, -60, 420, lit > .1 && k !== 1, { col: 'rgb(255,206,140)', down: .3 }); }
  for (let k = 0; k < 3; k++) put(alfP(1, 300 + k * 600, 0)[2] - 160, () => alfToldo(1, 280 + k * 600, 460, t));
  put(alfP(1, 1900, 0)[2] - 100, () => almaEscalera(t));
  /* la puerta doble con cristal esmerilado, los apliques y los escalones */
  { const [xa, xb, yt] = ALF.DOOR, P = poly3([[xa, yt, Z - 1], [xb, yt, Z - 1], [xb, 0, Z - 1], [xa, 0, Z - 1]]); if (P) { ctx.fillStyle = 'rgb(70,44,30)'; ctx.fill(P); }
    for (const [a0, b0] of [[xa + 12, -6], [6, xb - 12]]) { const G = poly3([[a0, yt + 16, Z - 2], [b0, yt + 16, Z - 2], [b0, -130, Z - 2], [a0, -130, Z - 2]]); if (G) { ctx.fillStyle = lit > .1 ? 'rgba(255,220,170,.9)' : 'rgba(80,80,90,.9)'; ctx.fill(G); } }
    const lab = PJ(0, -230, Z - 3); ctx.fillStyle = 'rgba(60,40,30,.8)'; ctx.font = `700 ${Math.max(3, 14 * PS(Z))}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('A.L.M.A.', lab[0], lab[1]);
    for (const sx of [-170, 170]) { const p = PJ(sx, -250, Z - 20), s = PS(Z); ctx.fillStyle = lit > .1 ? 'rgba(255,230,180,.95)' : 'rgb(80,80,80)'; ctx.beginPath(); ctx.arc(p[0], p[1], 14 * s, 0, TAU); ctx.fill(); if (lit > .1) LGT(p[0], p[1], 240 * s, '255,210,150', .5); }
    for (let k = 2; k >= 0; k--) box3({ x0: xa - 60 - k * 24, x1: xb + 60 + k * 24, y0: -(3 - k) * 16, y1: 0, z0: Z - (k + 1) * 36, z1: Z - 1 }, { front: k % 2 ? [104, 98, 92] : [118, 112, 104], top: [132, 126, 118], left: [90, 86, 80], right: [90, 86, 80] }); }
  const nf = almaNeon(t, on, o.flick ?? 0);
  /* farolas, boca de incendios, cubos de basura y la alcantarilla con vapor */
  for (const x of [-900, 900]) put(ALF.ZC + 20, () => almaFarola(t, x, ALF.ZC + 20));
  put(ALF.ZC + 60, () => { const p = PJ(-520, -14, ALF.ZC + 60), s = PS(ALF.ZC + 60); ctx.fillStyle = 'rgb(176,40,36)'; ctx.fillRect(p[0] - 7 * s, p[1] - 44 * s, 14 * s, 44 * s); ctx.beginPath(); ctx.arc(p[0], p[1] - 44 * s, 7 * s, PI, 0); ctx.fill(); ctx.fillRect(p[0] - 11 * s, p[1] - 32 * s, 22 * s, 6 * s); });
  for (const [x, z] of [[560, ALF.ZC + 160], [640, ALF.ZC + 200]]) put(z, () => { const p = PJ(x, -14, z), s = PS(z); ctx.fillStyle = 'rgb(70,76,80)'; ctx.fillRect(p[0] - 18 * s, p[1] - 60 * s, 36 * s, 60 * s); ctx.fillStyle = 'rgb(90,96,100)'; ctx.fillRect(p[0] - 20 * s, p[1] - 64 * s, 40 * s, 6 * s); ctx.fillStyle = 'rgba(40,44,48,.8)'; for (let k = 0; k < 3; k++) ctx.fillRect(p[0] - 18 * s, p[1] - (14 + k * 16) * s, 36 * s, 2 * s); });
  put(620, () => { const c = PJ(260, 0, 620), s = PS(620); ctx.fillStyle = 'rgb(30,30,34)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], 60 * s, 14 * s, 0, 0, TAU); ctx.fill(); for (let i = 0; i < 14; i++) { const ph = (t * .35 + i / 14) % 1, p = PJ(260 + Math.sin(t + i) * 40 * ph, -ph * 700, 620), r = (30 + ph * 140) * s, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(210,206,220,${.16 * Math.sin(ph * PI)})`); g.addColorStop(1, 'rgba(210,206,220,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); } });
  /* el asfalto mojado refleja el neón vertical (franja larga, rota por las ondas) y los charcos */
  /* el paso de cebra delante de la puerta, gastado, el bordillo mojado y la rejilla del sumidero */
  for (let k = 0; k < 7; k++) { const x0 = -330 + k * 100, P = poly3([[x0, -.4, 120], [x0 + 52, -.4, 120], [x0 + 52, -.4, ALF.ZC - 30], [x0, -.4, ALF.ZC - 30]]); if (P) { ctx.fillStyle = `rgba(206,204,214,${.34 + .1 * hsh(k, 4)})`; ctx.fill(P); } }
  { const P = poly3([[-4000, -.3, ALF.ZC - 60], [4000, -.3, ALF.ZC - 60], [4000, -.3, ALF.ZC - 4], [-4000, -.3, ALF.ZC - 4]]); if (P) { ctx.fillStyle = 'rgba(14,14,24,.45)'; ctx.fill(P); } }
  { const P = poly3([[-700, -.5, ALF.ZC - 50], [-560, -.5, ALF.ZC - 50], [-560, -.5, ALF.ZC - 8], [-700, -.5, ALF.ZC - 8]]); if (P) { ctx.fillStyle = 'rgb(20,20,26)'; ctx.fill(P); ctx.strokeStyle = 'rgba(120,120,140,.6)'; ctx.lineWidth = 1; for (let x = -690; x < -560; x += 16) { const a = PJ(x, -.6, ALF.ZC - 48), b = PJ(x, -.6, ALF.ZC - 10); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } } }
  /* el asfalto mojado: reflejos largos y temblorosos de las farolas y del neón (columnas suaves, no barras) */
  { const refl = (x, zTop, col, a, w0) => { const c = PJ(x, 0, zTop), e = PJ(x, 0, CAM.z + 40), s = PS(zTop), h = Math.max(1, e[1] - c[1]); if (h < 2) return; ctx.save(); ctx.globalCompositeOperation = 'screen'; const n = 60;
      for (let i = 0; i < n; i++) { const u = i / n, y = c[1] + u * h, w = w0 * s * (1 + u * 3) * (.75 + .25 * Math.sin(t * 2.3 + i * 1.3)); ctx.fillStyle = `rgba(${col},${a * (1 - u) * (.6 + .4 * Math.sin(t * 4 + i * 2.1))})`; ctx.fillRect(c[0] - w / 2 + Math.sin(t * 3 + i * .7) * 6 * s * (1 + u * 3), y, w, h / n + 1); } ctx.restore(); };
    if (nf > .05) refl(0, ALF.ZC - 20, '255,100,170', .3 * nf, 90);
    for (const x of [-900, 900]) refl(x + (x < 0 ? 40 : -40), ALF.ZC - 10, '255,196,120', .22, 40); }
  for (const [x, z, rx, rz, gx] of [[-300, 600, 240, 50, 0], [460, 420, 280, 60, -200], [-800, 800, 160, 34, 300]]) put(z + 50, () => charcoLluvia(t, x, z, rx, rz, { glow: [255, 110, 160], gx, rain: o.rain ?? 1, a: .6 }));
  if (o.items) o.items(put, t);
  flush();
  salpicaduras(t, { x0: -1400, x1: 1400, z0: 200, z1: ALF.ZC }, o.rain ?? 1, { n: 90 });
  if (o.fx) o.fx(t);
  lightsComp(0);
}

/* =====================================================================
   CAPITÁN NIEBLA · EL MUELLE VIEJO DEL PUERTO (sobre la playa, zona compartida)
   La cámara de Almagre no gira (mira siempre hacia +z) y los personajes son sprites de lado: un muelle que entra en el mar hacia +z
   solo se puede recorrer «hacia el fondo». Por eso el muelle viejo del puerto corre **a lo largo de la orilla** (en x), mar adentro,
   y se une a la playa por una pasarela: así el farolero, Ramiro y el Capitán lo recorren de lado, como en toda la serie.
   El muelle de la playa (`pyPier`, de una pieza) se apaga con un parche de build (PYX.sinMuelle) y aquí todo va tramo a tramo en
   la lista de profundidad, para que la niebla quede delante o detrás de cada cosa según su z.
   Planta (cm, la cámara mira al mar, hacia +z):
     · el tablero: x −3300…1400, z 2400…2640 (240 de fondo), a y −120 (1,2 m sobre el agua); tramos de 200 cm con cuatro tablas
       cada uno, pilotes en las dos caras, barandilla de postes y pasamanos (la de delante, en z 2404, va DESPUÉS de los personajes)
     · la pasarela a la orilla: x −3300…−3100, de z 1500 a 2400
     · los cuatro faroles del farolero, en el borde de detrás (z 2622) en x −2400, −1400, −400 y 600, de 260 de alto
     · la punta: x 1400…1900, z 2340…2700, con dos bolardos y rollos de cabo; la caseta del puerto (x 1560…1840, z 2470…2680, 230 de
       alto, tejado de chapa a un agua y la puerta hacia la cámara); la peana de piedra de la sirena en (1480, 2470)
     · los personajes, de pie en el tablero: y 120, z 2460…2580
   muelleCN(put_, t, o): o.ren (0 viejo … 1 arreglado), o.lamps ([0…1] por farol), o.night (reflejos de los faroles en el agua),
     o.peana (false: sin la peana), o.caseta ('cerrada' | 'abierta' | 'tesoro'), o.dentro (lo que hay dentro de la caseta: fn)
   Acabado (pasada de calidad, noviembre de 2026; la planta y las opciones no cambian): cada tabla con su textura (veta, clavos, sal,
     verdín, grietas) sobre las vigas oscuras, de modo que las rendijas se leen; pilotes redondos con la marca de la marea, verdín y
     percebes, la espuma que los abraza y su reflejo que tiembla en el agua; la sombra del tablero en el agua; barandilla de postes
     cuadrados y pasamanos redondos, con salvavidas y una red colgados del lado del mar; faroles de hierro con basa y voluta; la caseta
     con tablas pintadas y desconchadas, chapa con óxido, puerta en zeta con candado, ventanuco con cristal y la tabla de mareas; sombras de
     contacto bajo bolardos, rollos y la peana (de sillería). Las texturas se pintan una vez por ren (muTexCN) y, de lejos, todo vuelve
     a los rellenos de antes (sin texturas ni reflejos).
   ===================================================================== */
const MU = { x0: -3300, x1: 1400, z0: 2400, z1: 2640, y: -120, SEG: 200, LZ: 2622, LAMPS: [-2400, -1400, -400, 600], LH: 260, PY: 120,
  PAS: { x0: -3300, x1: -3100, z0: 1500 }, PUNTA: { x0: 1400, x1: 1900, z0: 2340, z1: 2700 }, CAS: { x0: 1560, x1: 1840, z0: 2470, z1: 2680, h: 230 }, PEANA: { x: 1480, z: 2470 } };
/* un cilindro vertical (pilote, poste) con su cara en sombra */
function postCN(x, y0, y1, z, r, col, o = {}) { if (z - CAM.z < 20) return; const a = PJ(x, y0, z), b = PJ(x, y1, z), s = PS(z), w = Math.max(1, r * 2 * s), top = Math.min(a[1], b[1]), hh = Math.abs(b[1] - a[1]);
  ctx.fillStyle = cssc(col); ctx.fillRect(a[0] - w / 2, top, w, hh); ctx.fillStyle = cssc(shc(col, -.3)); ctx.fillRect(a[0] + w * .1, top, w * .4, hh);
  if (o.wet !== undefined) { const c = PJ(x, o.wet, z); ctx.fillStyle = 'rgba(20,26,30,.5)'; ctx.fillRect(a[0] - w / 2, c[1], w, Math.max(0, Math.max(a[1], b[1]) - c[1])); } }
function lineaCN(A, B, w, col) { if (A[2] - CAM.z < 20 || B[2] - CAM.z < 20) return; const p = PJ(...A), q = PJ(...B); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, w * PS((A[2] + B[2]) / 2)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
const MADERA_CN = (ren, k = 0) => mixc(mixc([116, 96, 76], [176, 140, 98], ren), [70, 56, 44], k);
/* ---------- el acabado (pasada de calidad): texturas pintadas una vez, pieza a pieza ----------
   Las tablas se pintan en su sitio, cada una con su veta, clavos, mancha y nudo (muTablaCN); el larguero lleva sus pernos con el óxido
   que chorrea y el verdín abajo; la caseta, tablas verticales con restos de pintura, y su puerta en zeta: esas tres sí son texturas. */
const MUX = {};
function muTexCN(ren) { const key = Math.round(clamp(ren) * 10); if (MUX[key]) return MUX[key]; const R = key / 10, viejo = 1 - R, base = MADERA_CN(R);
  /* el larguero (la viga de delante): 800 × 22, veta a lo largo, pernos cada metro, verdín abajo y la costra de sal arriba */
  const larguero = (() => { const T = tex(800, 22, 2), g = T.g, r = mulberry32(940 + key);
    woodGrain(g, 0, 0, 800, 22, shc(mixc(base, [150, 146, 136], viejo * .3), -.18), r, { gap: 1.6, wave: 1.4, nk: 4, fq: .01 });
    for (let x = 0; x < 800; x += 200) { g.fillStyle = 'rgba(20,14,10,.6)'; g.fillRect(x, 0, 1.2, 22); }   // las juntas de las vigas
    { const gr = g.createLinearGradient(0, 22, 0, 12); gr.addColorStop(0, `rgba(54,74,50,${.35 + viejo * .3})`); gr.addColorStop(1, 'rgba(54,74,50,0)'); g.fillStyle = gr; g.fillRect(0, 12, 800, 10); }
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(232,228,214,${.1 + r() * .2})`; g.fillRect(r() * 800, r() * 3, .8 + r() * 2.4, .5 + r()); }
    for (let x = 50; x < 800; x += 100) { const y = 9 + (r() - .5) * 2, L = 5 + r() * 9; const gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, `rgba(150,74,36,${.35 + viejo * .25})`); gr.addColorStop(1, 'rgba(150,74,36,0)'); g.fillStyle = gr; g.fillRect(x - 1.4, y, 2.8, L);
      g.fillStyle = 'rgb(58,50,46)'; g.beginPath(); g.arc(x, y, 2.4, 0, TAU); g.fill(); g.fillStyle = 'rgb(92,84,78)'; g.beginPath(); g.arc(x - .5, y - .5, 1.1, 0, TAU); g.fill(); }
    return texDesgaste(T, { ao: [2, 4, 0, 0], aoA: .4, seed: 941 }); })();
  /* la caseta: tablas verticales de 22 con restos de pintura azul de puerto, clavos arriba y abajo, mugre que sube y regueros del tejado */
  const wood = mixc([92, 84, 80], [150, 120, 90], R), pintura = mixc([108, 132, 146], [96, 140, 160], R);
  const caseta = (() => { const T = tex(280, 230, 2.2), g = T.g, r = mulberry32(950 + key);
    for (let x = 0; x < 280; x += 22) { const c = shc(wood, (r() - .5) * .16); g.save(); g.translate(x + 22, 0); g.rotate(PI / 2); woodGrain(g, 0, 0, 230, 22, c, r, { gap: 2, wave: 1.2, nk: 1, fq: .015 }); g.restore();
      /* la pintura vieja, a trozos (más entera arriba, donde no llega el agua) */
      g.save(); g.beginPath(); g.rect(x, 0, 22, 230); g.clip(); for (let k = 0; k < 7; k++) { const py = r() * 190, ph = 10 + r() * 50; g.fillStyle = cssc(shc(pintura, (r() - .5) * .14), .3 + R * .35 - py / 1000); g.beginPath(); g.moveTo(x + r() * 3, py); for (let j = 0; j <= 6; j++) g.lineTo(x + 22 * j / 6, py + (r() - .5) * 4); for (let j = 6; j >= 0; j--) g.lineTo(x + 22 * j / 6, py + ph * .6 + (r() - .5) * 6); g.closePath(); g.fill(); } g.restore();
      g.fillStyle = 'rgba(24,18,14,.6)'; g.fillRect(x, 0, 1.3, 230); g.fillStyle = 'rgba(255,246,226,.12)'; g.fillRect(x + 1.3, 0, 1, 230);
      for (const y of [10, 115, 220]) { g.fillStyle = 'rgb(48,40,36)'; g.beginPath(); g.arc(x + 11, y, .9, 0, TAU); g.fill(); g.fillStyle = 'rgba(150,76,40,.3)'; g.fillRect(x + 10.4, y + 1, 1.2, 4 + r() * 6); } }
    return texDesgaste(T, { ao: [14, 6, 6, 6], aoA: .4, mugre: 46, mugreA: .45, regueros: 7, regY: 0, manchas: 4, manchaR: 30, seed: 951 }); })();
  /* la puerta: cuatro tablas, dos travesaños y la cruz en zeta, más oscura que la pared, con las bisagras de pala */
  const puerta = (() => { const T = tex(90, 180, 2.4), g = T.g, r = mulberry32(960 + key), c = shc(wood, -.22);
    for (let x = 0; x < 90; x += 22.5) { g.save(); g.translate(x + 22.5, 0); g.rotate(PI / 2); woodGrain(g, 0, 0, 180, 22.5, shc(c, (r() - .5) * .14), r, { gap: 2, nk: 1, fq: .02 }); g.restore(); g.fillStyle = 'rgba(16,12,10,.6)'; g.fillRect(x, 0, 1.2, 180); }
    const tab = (y) => { woodGrain(g, 4, y, 82, 14, shc(c, .06), r, { gap: 1.6, nk: 0 }); g.fillStyle = 'rgba(16,12,10,.5)'; g.fillRect(4, y + 14, 82, 1.4); g.fillStyle = 'rgba(255,240,220,.15)'; g.fillRect(4, y, 82, .8); };
    tab(20); tab(146); g.save(); g.translate(8, 146); g.rotate(-Math.atan2(112, 74)); woodGrain(g, 0, -6, 135, 12, shc(c, .04), r, { gap: 1.6, nk: 0 }); g.fillStyle = 'rgba(16,12,10,.45)'; g.fillRect(0, 6, 135, 1.2); g.restore();
    for (const y of [27, 153]) { g.fillStyle = 'rgb(34,32,32)'; g.beginPath(); g.moveTo(0, y - 3); g.lineTo(34, y - 1.4); g.lineTo(34, y + 1.4); g.lineTo(0, y + 3); g.fill(); g.fillStyle = 'rgba(150,76,40,.4)'; g.fillRect(20, y + 1, 2, 8); }
    return texDesgaste(T, { ao: [4, 4, 4, 4], aoA: .5, mugre: 40, mugreA: .4, seed: 961 }); })();
  return (MUX[key] = { larguero, caseta, puerta }); }
/* una tabla del suelo, pintada en su sitio (exacta en perspectiva, sin textura): el cuadrilátero xa…xb × za…zb (za delante) a la altura y,
   con la veta en líneas que corren a lo largo (de la orilla al fondo; o.across: de lado, en la pasarela), los cantos (el de la izquierda
   con luz, el de la derecha hundido), los clavos sobre las vigas con su lágrima de óxido, un nudo, una mancha de humedad y, en lo viejo
   (o.ren < .5), la grieta, la sal y el verdín de los cantos. j es la semilla; sin j (de lejos), solo el relleno.
   Se probó con textura (veta pintada en un lienzo y pegada en triángulos con mapeo exacto): sin GPU, el muestreo de miles de píxeles de
   tabla costaba 2–3 ms por cuadro en los primeros planos; así, unas décimas */
function muTablaCN(j, xa, xb, za, zb, y, col, o = {}) { if (za - CAM.z < 14) za = CAM.z + 14; if (zb <= za) return;
  const a = PJ(xa, y, zb), b = PJ(xb, y, zb), c = PJ(xb, y, za), d = PJ(xa, y, za);
  if (Math.max(a[0], b[0], c[0], d[0]) < -SW / 2 - 2 || Math.min(a[0], b[0], c[0], d[0]) > SW / 2 + 2 || Math.min(a[1], d[1]) > 520 || Math.max(a[1], d[1]) < -520) return;
  ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill();
  const hpx = Math.abs(d[1] - a[1]) * U, wpx = Math.abs(c[0] - d[0]) * U; if (j == null || hpx * wpx < 900) return;
  /* el detalle va a trazados compartidos (o.acc) que se pintan de una vez al final del tramo: sin GPU, cada stroke() cuesta lo suyo
     aunque sea una línea; y lo que de verdad pesa es el área de las líneas: pocas y solo en las tablas grandes */
  const A = o.acc || muTrazosCN(), ac = !!o.across, viejo = (o.ren ?? 0) < .5, s = PS((za + zb) / 2); A.s = s; A.viejo = viejo;
  /* P(u, v): u a lo ancho de la tabla (0…1), v a lo largo (0 el extremo del fondo o la izquierda … 1 el de delante o la derecha) */
  const P = ac ? (u, v) => PJ(lerp(xa, xb, v), y, lerp(zb, za, u)) : (u, v) => PJ(lerp(xa, xb, u), y, lerp(zb, za, v));
  const ln = (Q, u0, v0, u1, v1) => { const p = P(u0, v0), q = P(u1, v1); Q.moveTo(p[0], p[1]); Q.lineTo(q[0], q[1]); };
  const el = (Q, m, rx, ry) => { Q.moveTo(m[0] + rx, m[1]); Q.ellipse(m[0], m[1], rx, ry, 0, 0, TAU); };
  /* la veta: oscura y clara, de largo variable; en lo viejo, la sal en vetas anchas */
  for (let k = 0; k < 4; k++) { const u = .08 + hsh(j * 13 + k, 81) * .84, v0 = hsh(j * 13 + k, 82) * .45, v1 = v0 + .35 + hsh(j * 13 + k, 83) * .6, du = (hsh(j * 13 + k, 84) - .5) * .06; ln(A.veta, u, v0, u + du, Math.min(1, v1)); }
  if (viejo) for (let k = 0; k < 2; k++) { const u = .1 + hsh(j * 7 + k, 85) * .8, v0 = hsh(j * 7 + k, 86) * .5; ln(A.sal, u, v0, u, Math.min(1, v0 + .3 + hsh(j * 7 + k, 87) * .5)); }
  /* el canto que se hunde */ ln(A.canto, .975, 0, .975, 1);
  if (hpx * wpx < 2400) return;
  /* la mancha de humedad y el nudo */ const fz = Math.max(.12, Math.abs(P(0, .55)[1] - P(0, .45)[1]) / Math.max(1e-3, Math.abs(P(.6, .5)[0] - P(.4, .5)[0]) * 5));
  if (hsh(j, 88) < .55) { const r = (12 + hsh(j, 91) * 16) * s; el(A.mancha, P(.2 + hsh(j, 89) * .6, hsh(j, 90) < .5 ? .1 : .88), ac ? r * fz * 2 : r * .6, ac ? r * .5 : r * fz * 2.2); }
  if (hsh(j, 92) < .4) { const m = P(.25 + hsh(j, 93) * .5, .2 + hsh(j, 94) * .6), r = (2.4 + hsh(j, 95) * 2) * s; el(A.nudo, m, ac ? r * fz * 2.4 : r * 1.3, ac ? r * 1.3 : r * fz * 3); el(A.ojo, m, ac ? r * fz : r * .5, ac ? r * .5 : r * fz * 1.2); }
  /* la grieta (lo viejo) */ if (viejo && hsh(j, 96) < .45) { const u = .25 + hsh(j, 97) * .5, v0 = .1 + hsh(j, 98) * .4, p0 = P(u, v0); A.grieta.moveTo(p0[0], p0[1]); for (let k = 1; k <= 5; k++) { const p = P(u + (hsh(j + k, 99) - .5) * .05, v0 + k * .07); A.grieta.lineTo(p[0], p[1]); } }
  /* los clavos sobre las vigas, con su lágrima de óxido */ const L = ac ? xb - xa : zb - za;
  for (const v of ac ? [.06, .5, .94] : [9 / L, .5, 1 - 9 / L]) for (const u of [.25, .75]) { const p = P(u, v), r = 1.3 * s, rc = Math.max(.5 / U, 1.1 * s); A.oxido.rect(p[0] - r * .6, p[1], r * 1.2, r * (2 + hsh(j + u * 10 + v * 7, 100) * 3) * (ac ? 1 : fz * 2)); A.clavo.rect(p[0] - rc, p[1] - rc * .6, rc * 2, rc * 1.2); }
  /* el verdín de los cantos (lo viejo) */ if (viejo) for (let k = 0; k < 3; k++) { const r = (2 + hsh(j * 3 + k, 103) * 3) * s; el(A.verdin, P(hsh(j * 3 + k, 101) < .5 ? .04 : .94, hsh(j * 3 + k, 102)), ac ? r : r * .6, ac ? r * .4 : r * fz * 3); }
  if (!o.acc) muTrazosCN(A); }
/* los trazados compartidos del detalle de las tablas: muTrazosCN() los crea; muTrazosCN(A) los pinta (cada uno con un solo fill o stroke) */
function muTrazosCN(A) { if (!A) { const Q = { s: 0 }; for (const k of ['veta', 'sal', 'canto', 'mancha', 'nudo', 'ojo', 'grieta', 'oxido', 'clavo', 'verdin']) Q[k] = new Path2D(); return Q; }
  if (!A.s) return; const lw = w => Math.max(.45 / U, w * A.s), st = (Q, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = lw(w); ctx.stroke(Q); }, fi = (Q, col) => { ctx.fillStyle = col; ctx.fill(Q); };
  fi(A.mancha, A.viejo ? 'rgba(34,28,24,.2)' : 'rgba(40,30,24,.13)'); st(A.veta, 'rgba(54,36,24,.3)', .8); if (A.viejo) st(A.sal, 'rgba(226,220,204,.16)', 2.4);
  st(A.canto, 'rgba(24,16,12,.42)', 1.8); st(A.nudo, 'rgba(60,36,22,.35)', .6); fi(A.ojo, 'rgba(40,24,16,.6)'); st(A.grieta, 'rgba(20,14,10,.6)', .6);
  fi(A.oxido, A.viejo ? 'rgba(150,78,40,.4)' : 'rgba(150,78,40,.25)'); fi(A.clavo, 'rgb(40,32,28)'); if (A.viejo) fi(A.verdin, 'rgba(86,104,62,.3)'); A.s = 0; }
/* el nivel de una textura según lo que ocupa en pantalla (wpx, píxeles de su ancho): sin GPU, el muestreo bilineal de una textura grande
   es lo que más cuesta, así que se pinta sin suavizado siempre que se amplía (nn), y si se encoge a la mitad o menos se usa su copia a media
   resolución (mip), también sin suavizado hasta que es pequeña. Las texturas son densas (2,2–2,6 px/cm) para que de cerca no se noten los píxeles */
function muNivelCN(T, wpx) { if (!T.mip) { const m = mk(T.c.width / 2, T.c.height / 2), g = m.getContext('2d'); g.drawImage(T.c, 0, 0, m.width, m.height); T.mip = { c: m, w: T.w, h: T.h, d: T.d / 2 }; }
  const k = wpx / T.c.width; return k >= 1 ? { T, nn: true } : k >= .5 ? { T: T.mip, nn: true } : { T: T.mip, nn: false }; }
/* la cara de delante (el larguero) de x0 a x1 en z, con el trozo u0…u0+du de su textura; sin suavizado si se amplía (como la caseta) */
function muLargueroCN(T, x0, x1, z, y, h, u0, du) { const sm0 = ctx.imageSmoothingEnabled, L = muNivelCN(T, (x1 - x0) / du * PS(z) * U); ctx.imageSmoothingEnabled = !L.nn; vplane(L.T, [x0, z], [x1, z], y, y + h, { u0, u1: u0 + du }); ctx.imageSmoothingEnabled = sm0; }
/* un pilote redondo: de la tabla al agua (y 0), con la franja de verdín y percebes donde rompe la marea, la marca mojada, la espuma
   que lo abraza y su reflejo, que tiembla, debajo */
function muPiloteCN(t, x, z, r, ren, o = {}) { if (z - CAM.z < 20) return; const y = MU.y, col = MADERA_CN(ren, .42), s = PS(z);
  const top = PJ(x, y, z), wl = PJ(x, 0, z); if (top[0] < -SW / 2 - 40 || top[0] > SW / 2 + 40) return;
  /* el reflejo: el pilote al revés bajo la línea del agua, partido en rizos que se mueven */
  if (o.refl !== false) { const n = 6, L = Math.min(110, -y * .8); for (let k = 0; k < n; k++) { const ya = L * k / n, yb = L * (k + 1) / n, wob = Math.sin(t * 2.2 + k * 1.7 + x * .01) * 3 * (k + 1) / n, p = PJ(x + wob, ya, z), q = PJ(x + wob, yb, z), w = r * 2 * s * (1 - k * .04);
    ctx.fillStyle = cssc(shc(col, -.35), .5 * (1 - k / n)); ctx.fillRect(p[0] - w / 2, p[1], w, Math.max(.5, q[1] - p[1] - .6 / U)); } }
  cil3([x, y, z], [x, 0, z], r, col, { shine: .6 });
  /* la marca de la marea: oscuro mojado (los últimos 60 cm), y en los 22 de abajo el verdín con percebes */
  const w = r * 2 * s, m = PJ(x, -60, z), v = PJ(x, -22, z);
  { const gr = ctx.createLinearGradient(0, m[1], 0, wl[1]); gr.addColorStop(0, 'rgba(22,26,30,0)'); gr.addColorStop(.4, 'rgba(22,26,30,.42)'); gr.addColorStop(1, 'rgba(22,26,30,.55)'); ctx.fillStyle = gr; ctx.fillRect(top[0] - w / 2, m[1], w, wl[1] - m[1]); }
  ctx.fillStyle = 'rgba(56,78,52,.55)'; ctx.fillRect(top[0] - w / 2, v[1], w, wl[1] - v[1]);
  if (w * U > 6) { ctx.fillStyle = 'rgba(206,204,190,.55)'; for (let k = 0; k < 7; k++) { const px = top[0] + (hsh(x + k, 5) - .5) * w * .9, py = lerp(v[1], wl[1], hsh(x + k, 6)); ctx.fillRect(px, py, Math.max(.5 / U, 1.6 * s), Math.max(.5 / U, 1.2 * s)); } }
  /* la espuma que lo abraza (sube y baja con la ola) */
  if (o.espuma !== false) { const k = .5 + .5 * Math.sin(t * 1.6 + x * .013), e = PJ(x, -1.5 * k, z); ctx.strokeStyle = `rgba(222,232,240,${.25 + .2 * k})`; ctx.lineWidth = Math.max(.6 / U, 1.6 * s); ctx.beginPath(); ctx.ellipse(e[0], e[1], w * (.75 + .25 * k), w * .2, 0, 0, TAU); ctx.stroke(); } }
/* lo que cuelga de la barandilla del fondo (no tapa la franja de paso): un salvavidas o una red con sus corchos (solo dos, lejos de los faroles, que es donde pasa todo: que no compitan con quien pase por delante) */
function muColgadoCN(t, i, x0, x1, z, ren) { const y = MU.y; if (z - CAM.z < 30) return; const s = PS(z);
  if (i === 12) { const cx = lerp(x0, x1, .35), c = PJ(cx, y - 64, z - 2), R = 26 * s, sw = Math.sin(t * .9 + i) * .04;
    ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(sw); ctx.lineWidth = R * .42; for (let q = 0; q < 8; q++) { ctx.strokeStyle = q % 2 ? cssc(mixc([214, 206, 190], [244, 240, 228], ren)) : cssc(mixc([176, 70, 50], [226, 84, 50], ren)); ctx.beginPath(); ctx.arc(0, 0, R * .78, q / 8 * TAU, (q + 1) / 8 * TAU + .02); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(30,24,20,.35)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, R * .56, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgb(196,176,128)'; ctx.lineWidth = Math.max(.5 / U, 1.4 * s); ctx.beginPath(); ctx.moveTo(-R * .2, -R * 1.1); ctx.lineTo(0, -R * .78); ctx.lineTo(R * .2, -R * 1.1); ctx.stroke(); ctx.restore(); }
  else if (i === 1) { /* la red de pesca echada sobre el pasamanos, con sus corchos */ const xa = lerp(x0, x1, .15), xb = lerp(x0, x1, .8), n = 9; ctx.strokeStyle = 'rgba(70,86,82,.55)'; ctx.lineWidth = Math.max(.5 / U, .9 * s);
    const P = (u, v) => PJ(lerp(xa, xb, u), y - 94 + v * (70 + Math.sin(u * 7 + i) * 10) + Math.sin(u * PI) * 8 * v, z - 2);
    for (let a = 0; a <= n; a++) { ctx.beginPath(); for (let b = 0; b <= 5; b++) { const p = P(a / n + b * .012, b / 5); b ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    for (let b = 1; b <= 5; b++) { ctx.beginPath(); for (let a = 0; a <= n; a++) { const p = P(a / n + b * .012, b / 5); a ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    for (let a = 0; a <= n; a += 2) { const p = P(a / n + .06, 1); ctx.fillStyle = 'rgb(206,150,70)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 3.4 * s, 2.2 * s, 0, 0, TAU); ctx.fill(); } } }
/* ¿se ve algo de x0…x1 (en el tablero, de z0 a z1)? Para saltarse los tramos que caen fuera del cuadro */
function muVeCN(x0, x1, z0, z1, m = 60) { if (z0 - CAM.z < 20) return true; const L = -SW / 2 - m, R_ = SW / 2 + m; for (const z of [z0, z1]) { const a = PJ(x0, 0, z)[0], b = PJ(x1, 0, z)[0]; if (b >= L && a <= R_) return true; } return false; }
/* un tramo del tablero (x0…x1): la sombra en el agua, los pilotes, las tablas sobre su fondo oscuro, la cara de delante y la barandilla del fondo */
function tramoCN(t, i, x0, x1, o) { const ren = o.ren ?? 0, y = MU.y, Z0 = MU.z0, Z1 = MU.z1; if (!muVeCN(x0, x1, Z0, Z1)) return; const TX = muTexCN(ren), far = PS(Z0) * U < .35;
  /* la sombra del tablero en el agua (dos capas: borde blando) */
  for (const [e, a] of [[30, .16], [-30, .2]]) { const Q = poly3([[x0 - e * .3, -.5, Z1 + e], [x1 + e * .3, -.5, Z1 + e], [x1 + e * .3, -.5, Z0 - e], [x0 - e * .3, -.5, Z0 - e]]); if (Q) { ctx.fillStyle = `rgba(8,12,22,${a})`; ctx.fill(Q); } }
  /* pilotes (debajo, hasta el agua, con su reflejo) */
  for (const z of [Z1 - 10, Z0 + 10]) muPiloteCN(t, x0 + 14, z, 10, ren, { refl: !far });
  /* las tablas: corren de delante atrás, una cada 50 cm, sobre las vigas oscuras; en el muelle viejo falta alguna (se ven las vigas y el agua) */
  const A = muTrazosCN(); for (let k = 0; k < 4; k++) { const xa = lerp(x0, x1, k / 4), xb = lerp(x0, x1, (k + 1) / 4), j = i * 4 + k;
    if (ren < .5 && hsh(j, 41) < .07) { for (const z of [Z0 + 9, Z0 + 120, Z1 - 9]) { const B = poly3([[xa, y + 1, z + 7], [xb, y + 1, z + 7], [xb, y + 1, z - 7], [xa, y + 1, z - 7]]); if (B) { ctx.fillStyle = cssc(MADERA_CN(ren, .55)); ctx.fill(B); } } continue; }
    const G = poly3([[xa, y + .3, Z1], [xb, y + .3, Z1], [xb, y + .3, Z0], [xa, y + .3, Z0]]); if (G) { ctx.fillStyle = 'rgb(26,20,16)'; ctx.fill(G); }
    const col = shc(MADERA_CN(ren), (hsh(j, 42) - .5) * .22); muTablaCN(far ? null : j, xa + 1.5, xb - 1.5, Z0, Z1, y, col, { ren, acc: A }); } muTrazosCN(A);
  /* la cara de delante del tablero (el larguero), con sus pernos */
  if (Z0 - CAM.z > 20) { if (far) { const F = poly3([[x0, y, Z0], [x1, y, Z0], [x1, y + 20, Z0], [x0, y + 20, Z0]]); if (F) { ctx.fillStyle = cssc(MADERA_CN(ren, .3)); ctx.fill(F); } }
    else muLargueroCN(TX.larguero, x0, x1, Z0, y, 20, (i % 4) / 4, .25); }
  /* la barandilla del fondo y lo que cuelga de ella */ barandaCN(t, i, x0, x1, Z1 - 4, ren); if (!far) muColgadoCN(t, i, x0, x1, Z1 - 4, ren); }
/* la barandilla: un poste cuadrado (con su cara en sombra) y dos pasamanos redondos; en el muelle viejo alguno está roto y cuelga */
function barandaCN(t, i, x0, x1, z, ren, near) { const y = MU.y, roto = ren < .5 && hsh(i, near ? 46 : 44) < .14; if (z - CAM.z < 20) return;
  const c = MADERA_CN(ren, .12), x = x0 + 4; box3({ x0: x - 4.5, x1: x + 4.5, y0: y - 98, y1: y, z0: z - 4.5, z1: z + 4.5 }, { front: c, left: shc(c, -.3), right: shc(c, -.3), top: shc(c, .15) });
  if (PS(z) * U > .5) { const p = PJ(x, y - 96, z - 4.6), s = PS(z); ctx.fillStyle = 'rgb(44,38,34)'; ctx.fillRect(p[0] - 1.2 * s, p[1] + 2 * s, 2.4 * s, 2.4 * s); ctx.fillRect(p[0] - 1.2 * s, p[1] + 46 * s, 2.4 * s, 2.4 * s); }
  if (!roto) { cil3([x0, y - 94, z], [x1, y - 94, z], 3.2, MADERA_CN(ren, .02), { shine: .7 }); cil3([x0, y - 50, z], [x1, y - 50, z], 2.3, MADERA_CN(ren, .2), { shine: .5 }); }
  else { cil3([x0, y - 94, z], [lerp(x0, x1, .45), y - 70, z], 3.2, MADERA_CN(ren, .02), { shine: .7 }); cil3([lerp(x0, x1, .55), y - 50, z], [x1, y - 50, z], 2.3, MADERA_CN(ren, .2), { shine: .5 }); } }
/* la pasarela a la orilla (corre hacia +z, tramo a tramo): las tablas van de lado, como en cualquier pasarela */
function pasarelaCN(put_, t, o) { const P = MU.PAS, ren = o.ren ?? 0, y = MU.y;
  for (let z = P.z0; z < MU.z0; z += 150) { const z0 = z, z1 = Math.min(z + 150, MU.z0); put_(z1, () => { if (!muVeCN(P.x0, P.x1, z0, z1)) return; const far = PS(z0) * U < .35;
    for (const x of [P.x0 + 12, P.x1 - 12]) muPiloteCN(t, x, z0, 9, ren, { refl: !far });
    const G = poly3([[P.x0, y + .3, z1], [P.x1, y + .3, z1], [P.x1, y + .3, z0], [P.x0, y + .3, z0]]); if (G) { ctx.fillStyle = 'rgb(26,20,16)'; ctx.fill(G); }
    const A = muTrazosCN(); for (let zz = z0, k = 0; zz < z1; zz += 25, k++) { const j = Math.round(zz / 25); if (ren < .5 && hsh(j, 48) < .05) continue; muTablaCN(far ? null : 500 + j, P.x0, P.x1, zz + 1.2, Math.min(zz + 25, z1) - 1.2, y, shc(MADERA_CN(ren, .05), (hsh(j, 49) - .5) * .2), { across: true, ren, acc: A }); } muTrazosCN(A);
    for (const x of [P.x0 + 4, P.x1 - 4]) { const c = MADERA_CN(ren, .12); box3({ x0: x - 4, x1: x + 4, y0: y - 98, y1: y, z0: z0 - 4, z1: z0 + 4 }, { front: c, left: shc(c, -.3), right: shc(c, -.3), top: shc(c, .15) }); cil3([x, y - 94, z0], [x, y - 94, z1], 2.8, MADERA_CN(ren, .05), { shine: .7 }); } }); } }
/* un farol del muelle: poste de hierro redondo con su basa y su brazo, linterna de cuatro cristales con techito; lit 0…1 (la llama, el cristal,
   el halo en la niebla, la mancha en las tablas) */
function farolMuelleCN(t, x, lit, o = {}) { const z = MU.LZ, y = MU.y, top = y - MU.LH, col = [36, 36, 42]; if (z - CAM.z < 30) return;
  cil3([x, y, z], [x, y - 24, z], 7.5, col, { shine: .5 }); cil3([x, y - 24, z], [x, top + 30, z], 3.6, col, { shine: .7 }); cil3([x, top + 30, z], [x - 34, top + 16, z - 6], 2.2, col, { shine: .6 });
  /* la voluta del brazo */ { const p = PJ(x - 8, top + 40, z - 2), s = PS(z); ctx.strokeStyle = cssc(col); ctx.lineWidth = Math.max(.6 / U, 1.6 * s); ctx.beginPath(); ctx.arc(p[0], p[1], 7 * s, -PI * .1, PI * 1.2); ctx.stroke(); }
  const c = PJ(x - 34, top + 34, z - 6), s = PS(z), fl = lit * (.88 + .12 * Math.sin(t * 11 + x) * Math.sin(t * 4.3 + x * .1));
  ctx.fillStyle = 'rgb(30,30,36)'; ctx.beginPath(); ctx.moveTo(c[0] - 15 * s, c[1] - 14 * s); ctx.lineTo(c[0], c[1] - 24 * s); ctx.lineTo(c[0] + 15 * s, c[1] - 14 * s); ctx.fill(); ctx.fillRect(c[0] - 2 * s, c[1] - 28 * s, 4 * s, 5 * s);
  /* el cristal: oscuro y con reflejo apagado, o con la llama */ const g = ctx.createLinearGradient(c[0] - 10 * s, 0, c[0] + 10 * s, 0); g.addColorStop(0, cssc(mixc([70, 78, 94], [255, 230, 160], fl))); g.addColorStop(.5, cssc(mixc([52, 58, 72], [255, 214, 130], fl))); g.addColorStop(1, cssc(mixc([40, 44, 56], [236, 180, 100], fl)));
  ctx.fillStyle = g; ctx.fillRect(c[0] - 10 * s, c[1] - 14 * s, 20 * s, 23 * s); if (fl < .3) { ctx.fillStyle = 'rgba(200,214,230,.18)'; ctx.fillRect(c[0] - 8 * s, c[1] - 12 * s, 3 * s, 19 * s); }
  ctx.strokeStyle = 'rgb(28,28,34)'; ctx.lineWidth = Math.max(1, 2 * s); ctx.strokeRect(c[0] - 10 * s, c[1] - 14 * s, 20 * s, 23 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1] - 14 * s); ctx.lineTo(c[0], c[1] + 9 * s); ctx.stroke();
  ctx.fillStyle = 'rgb(30,30,36)'; ctx.fillRect(c[0] - 8 * s, c[1] + 9 * s, 16 * s, 4 * s); ctx.fillRect(c[0] - 3 * s, c[1] + 13 * s, 6 * s, 3 * s);
  if (fl > .02) { ctx.fillStyle = `rgba(255,250,220,${fl})`; ctx.beginPath(); ctx.ellipse(c[0], c[1] - 2 * s, 3 * s, 5 * s, 0, 0, TAU); ctx.fill();
    LGT(c[0], c[1] - 3 * s, 330 * s, '255,196,120', .5 * fl); LGT(c[0], c[1] - 3 * s, 80 * s, '255,236,180', .75 * fl);
    const gp = PJ(x - 34, y, MU.z0 + 120); LGT(gp[0], gp[1], 170 * s, '255,190,110', .3 * fl);
    /* el brillo de la luz en las tablas mojadas: una estela corta hacia la cámara */ const w0 = PJ(x - 34, y, MU.z0 + 40); LGT(w0[0], w0[1], 60 * s, '255,214,150', .18 * fl); } }
/* la caseta del puerto: tablas verticales con restos de pintura, tejado de chapa ondulada con óxido, puerta de tablas en zeta con su candado,
   ventanuco con su cristal, el letrero y la tabla de mareas; la sombra donde la pared toca el tablero */
function casetaCN(t, o = {}) { const C = MU.CAS, y = MU.y, h = C.h, ren = o.ren ?? 0, wood = mixc([92, 84, 80], [150, 120, 90], ren), open = o.caseta === 'abierta' || o.caseta === 'tesoro', TX = muTexCN(ren);
  const lado = sx => pts => { const P = poly3(pts); if (!P) return; ctx.fillStyle = cssc(shc(wood, sx)); ctx.fill(P); const X = sx < -.2 ? C.x0 : C.x1; for (let z = C.z0 + 22; z < C.z1; z += 22) lineaCN([X, y, z], [X, y - h, z], 1.2, 'rgba(30,22,18,.45)');
    const a = PJ(X, y - h, C.z0), b = PJ(X, y, C.z0), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(30,24,30,.35)'); gr.addColorStop(.25, 'rgba(30,24,30,0)'); gr.addColorStop(.8, 'rgba(60,50,40,0)'); gr.addColorStop(1, 'rgba(60,50,40,.35)'); ctx.fillStyle = gr; ctx.fill(P); };
  sombraContacto(C.x0, C.x1, C.z0, C.z1, { y, r: 18, a: .4 });
  const sm0 = ctx.imageSmoothingEnabled, LC = muNivelCN(TX.caseta, (C.x1 - C.x0) * PS(C.z0) * U); ctx.imageSmoothingEnabled = !LC.nn;
  box3({ x0: C.x0, x1: C.x1, y0: y - h, y1: y, z0: C.z0, z1: C.z1 }, { front: LC.T, left: lado(-.25), right: lado(-.15) }); ctx.imageSmoothingEnabled = sm0;
  const F = C.z0 - .5;
  /* el tejado de chapa: canto, ondas, la luz que resbala hacia delante y el óxido */
  const T = poly3([[C.x0 - 22, y - h - 34, C.z0 - 28], [C.x1 + 22, y - h - 34, C.z0 - 28], [C.x1 + 22, y - h + 6, C.z1 + 12], [C.x0 - 22, y - h + 6, C.z1 + 12]]);
  if (T) { const ch = mixc([92, 96, 108], [150, 160, 170], ren), a = PJ(0, y - h - 34, C.z0 - 28), b = PJ(0, y - h + 6, C.z1 + 12), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, cssc(shc(ch, .12))); gr.addColorStop(1, cssc(shc(ch, -.2))); ctx.fillStyle = gr; ctx.fill(T);
    ctx.save(); ctx.clip(T); for (let x = C.x0 - 10, k = 0; x < C.x1 + 20; x += 18, k++) { lineaCN([x, y - h - 34, C.z0 - 28], [x, y - h + 6, C.z1 + 12], 2.4, 'rgba(30,30,40,.32)'); lineaCN([x + 6, y - h - 34, C.z0 - 28], [x + 6, y - h + 6, C.z1 + 12], 1.4, 'rgba(255,255,255,.12)'); }
      if (ren < .7) for (let k = 0; k < 9; k++) { const p = PJ(C.x0 - 10 + hsh(k, 61) * (C.x1 - C.x0 + 20), y - h - 30 + hsh(k, 62) * 34, C.z0 - 24 + hsh(k, 63) * 200), s = PS(C.z0); ctx.fillStyle = `rgba(150,76,44,${.3 + hsh(k, 64) * .35})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], (10 + hsh(k, 65) * 22) * s, (3 + hsh(k, 66) * 4) * s, 0, 0, TAU); ctx.fill(); }
      ctx.restore();
    const E = poly3([[C.x0 - 22, y - h - 34, C.z0 - 28], [C.x1 + 22, y - h - 34, C.z0 - 28], [C.x1 + 22, y - h - 30, C.z0 - 28], [C.x0 - 22, y - h - 30, C.z0 - 28]]); if (E) { ctx.fillStyle = cssc(shc(ch, -.35)); ctx.fill(E); } }
  /* la sombra del alero sobre la pared */ { const P = poly3([[C.x0, y - h, F - .2], [C.x1, y - h, F - .2], [C.x1, y - h + 26, F - .2], [C.x0, y - h + 26, F - .2]]); if (P) { const a = PJ(0, y - h, F), b = PJ(0, y - h + 26, F), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgba(24,18,24,.45)'); gr.addColorStop(1, 'rgba(24,18,24,0)'); ctx.fillStyle = gr; ctx.fill(P); } }
  /* la puerta y lo de dentro */ const dx0 = C.x0 + 30, dx1 = C.x0 + 120, D = poly3([[dx0, y - 180, F - .4], [dx1, y - 180, F - .4], [dx1, y, F - .4], [dx0, y, F - .4]]);
  if (D) { if (open) { ctx.fillStyle = 'rgb(30,24,22)'; ctx.fill(D); } else { const LP = muNivelCN(TX.puerta, 90 * PS(F) * U); ctx.imageSmoothingEnabled = !LP.nn; vplane(LP.T, [dx0, F - .4], [dx1, F - .4], y - 180, y); ctx.imageSmoothingEnabled = sm0; } }
  /* el marco de la puerta */ if (F - CAM.z > 20) for (const [a, b] of [[[dx0 - 5, y - 186], [dx1 + 5, y - 180]], [[dx0 - 5, y - 180], [dx0, y]], [[dx1, y - 180], [dx1 + 5, y]]]) { const P = poly3([[a[0], a[1], F - .6], [b[0], a[1], F - .6], [b[0], b[1], F - .6], [a[0], b[1], F - .6]]); if (P) { ctx.fillStyle = cssc(shc(wood, -.3)); ctx.fill(P); } }
  if (open && o.dentro) { ctx.save(); if (D) ctx.clip(D); o.dentro(dx0, dx1, F); ctx.restore(); T0(); }
  if (open) { const H2 = poly3([[dx0, y - 180, F - .6], [dx0 - 70, y - 180, F - 40], [dx0 - 70, y, F - 40], [dx0, y, F - .6]]); if (H2) { ctx.fillStyle = cssc(shc(wood, -.18)); ctx.fill(H2); for (let k = 1; k < 4; k++) { const u = k / 4; lineaCN([dx0 - 70 * u, y - 180, F - .6 - 39.4 * u], [dx0 - 70 * u, y, F - .6 - 39.4 * u], 1.2, 'rgba(20,14,12,.5)'); }
      lineaCN([dx0 - 4, y - 160, F - 3], [dx0 - 66, y - 160, F - 38], 6, cssc(shc(wood, -.05))); lineaCN([dx0 - 4, y - 24, F - 3], [dx0 - 66, y - 24, F - 38], 6, cssc(shc(wood, -.05))); } }
  else if (F - CAM.z > 20) { /* el pasador y el candado */ const p = PJ(dx1 - 14, y - 92, F - 1), s = PS(F); ctx.fillStyle = 'rgb(54,52,56)'; ctx.fillRect(p[0] - 14 * s, p[1] - 2.5 * s, 22 * s, 5 * s); ctx.fillStyle = 'rgb(176,140,60)'; ctx.fillRect(p[0] - 4 * s, p[1] + 2 * s, 8 * s, 9 * s); ctx.strokeStyle = 'rgb(120,120,126)'; ctx.lineWidth = Math.max(.5 / U, 1.4 * s); ctx.beginPath(); ctx.arc(p[0], p[1] + 2 * s, 3 * s, PI, 0); ctx.stroke(); }
  /* el ventanuco: marco, cristal (de día refleja el cielo; de noche, oscuro), la cruz y un cristal roto en lo viejo */
  const V = [[C.x1 - 90, y - 170, F - .4], [C.x1 - 30, y - 170, F - .4], [C.x1 - 30, y - 118, F - .4], [C.x1 - 90, y - 118, F - .4]], VP = poly3(V);
  if (VP) { ctx.fillStyle = o.night ? 'rgb(30,34,48)' : 'rgb(70,82,92)'; ctx.fill(VP); reflejoVidrio(V, { sky: o.night ? [70, 80, 110] : [200, 206, 214], a: o.night ? .5 : 1, band: .3 });
    lineaCN([C.x1 - 60, y - 170, F - .5], [C.x1 - 60, y - 118, F - .5], 2.4, cssc(shc(wood, -.3))); lineaCN([C.x1 - 90, y - 144, F - .5], [C.x1 - 30, y - 144, F - .5], 2.4, cssc(shc(wood, -.3)));
    ctx.strokeStyle = cssc(shc(wood, -.3)); ctx.lineWidth = Math.max(1, 4 * PS(F)); ctx.stroke(VP);
    if (ren < .5) { lineaCN([C.x1 - 84, y - 166, F - .6], [C.x1 - 70, y - 150, F - .6], .8, 'rgba(230,236,240,.6)'); lineaCN([C.x1 - 70, y - 150, F - .6], [C.x1 - 76, y - 146, F - .6], .8, 'rgba(230,236,240,.6)'); }
    const al = poly3([[C.x1 - 96, y - 116, F - .6], [C.x1 - 24, y - 116, F - .6], [C.x1 - 24, y - 110, F - 4], [C.x1 - 96, y - 110, F - 4]]); if (al) { ctx.fillStyle = cssc(shc(wood, -.1)); ctx.fill(al); } }
  /* entre la puerta y el ventanuco, la tabla de mareas clavada con chinchetas (de papel, amarilleada y con una esquina levantada) */
  if (F - CAM.z > 20) { const c = PJ(C.x0 + 156, y - 138, F - 1), s = PS(F), w = 34 * s, hh = 42 * s; ctx.fillStyle = 'rgba(20,14,12,.3)'; ctx.fillRect(c[0] - w / 2 + 1.5 * s, c[1] - hh / 2 + 2 * s, w, hh);
    ctx.fillStyle = cssc(mixc([206, 196, 160], [236, 230, 206], ren)); ctx.beginPath(); ctx.moveTo(c[0] - w / 2, c[1] - hh / 2); ctx.lineTo(c[0] + w / 2, c[1] - hh / 2); ctx.lineTo(c[0] + w / 2, c[1] + hh / 2 - 6 * s); ctx.lineTo(c[0] + w / 2 - 6 * s, c[1] + hh / 2); ctx.lineTo(c[0] - w / 2, c[1] + hh / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(150,130,90,.6)'; ctx.beginPath(); ctx.moveTo(c[0] + w / 2, c[1] + hh / 2 - 6 * s); ctx.lineTo(c[0] + w / 2 - 6 * s, c[1] + hh / 2); ctx.lineTo(c[0] + w / 2 - 5 * s, c[1] + hh / 2 - 5 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(40,50,80)'; ctx.font = `${Math.max(3, 7.5 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MAREAS', c[0], c[1] - hh / 2 + 6 * s);
    ctx.fillStyle = 'rgba(40,40,60,.55)'; for (let k = 0; k < 6; k++) { ctx.fillRect(c[0] - w / 2 + 4 * s, c[1] - hh / 2 + (13 + k * 4.6) * s, 10 * s, .9 * s); ctx.fillRect(c[0] + 2 * s, c[1] - hh / 2 + (13 + k * 4.6) * s, (8 + hsh(k, 75) * 5) * s, .9 * s); }
    ctx.fillStyle = 'rgb(176,60,50)'; for (const dx of [-1, 1]) { ctx.beginPath(); ctx.arc(c[0] + dx * (w / 2 - 3 * s), c[1] - hh / 2 + 3 * s, 1.4 * s, 0, TAU); ctx.fill(); } }
  /* el letrero: tabla clara con sus cuatro tornillos y la pintura cuarteada */
  const L = PJ((C.x0 + C.x1) / 2, y - h + 30, F - 1), s = PS(F); ctx.fillStyle = 'rgba(20,14,12,.35)'; ctx.fillRect(L[0] - 64 * s, L[1] - 9 * s, 132 * s, 24 * s); ctx.fillStyle = cssc(mixc([196, 186, 156], [236, 228, 200], ren)); ctx.fillRect(L[0] - 66 * s, L[1] - 12 * s, 132 * s, 24 * s);
  ctx.fillStyle = 'rgba(120,100,70,.25)'; for (let k = 0; k < 7; k++) ctx.fillRect(L[0] + (hsh(k, 71) - .5) * 120 * s, L[1] + (hsh(k, 72) - .5) * 20 * s, (6 + hsh(k, 73) * 14) * s, .8 * s);
  ctx.fillStyle = 'rgb(40,50,80)'; ctx.font = `${Math.max(6, Math.round(18 * s))}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PUERTO DE ALMAGRE', L[0], L[1] + s);
  ctx.fillStyle = 'rgb(70,64,60)'; for (const [dx, dy] of [[-61, -8], [61, -8], [-61, 8], [61, 8]]) ctx.fillRect(L[0] + dx * s - s, L[1] + dy * s - s, 2 * s, 2 * s);
  /* la sombra donde la pared toca el tablero */ rinconSombra([C.x0, C.z0], [C.x1, C.z0], { y, h: 34, d: 28, a: .3 }); }
/* la punta del muelle: tablero ancho (diez tablas de punta a punta) con su cara y sus pilotes */
function puntaCN(t, o) { const P = MU.PUNTA, y = MU.y, ren = o.ren ?? 0, TX = muTexCN(ren), far = PS(P.z0) * U < .35;
  for (const z of [P.z1 - 10, P.z0 + 10]) for (const x of [P.x0 + 14, P.x1 - 14]) muPiloteCN(t, x, z, 12, ren, { refl: !far });
  const G = poly3([[P.x0, y + .3, P.z1], [P.x1, y + .3, P.z1], [P.x1, y + .3, P.z0], [P.x0, y + .3, P.z0]]); if (G) { ctx.fillStyle = 'rgb(26,20,16)'; ctx.fill(G); }
  const A = muTrazosCN(); for (let k = 0; k < 10; k++) { const xa = P.x0 + k * 50, j = 900 + k; muTablaCN(far ? null : j, xa + 1.5, xa + 48.5, P.z0, P.z1, y, shc(MADERA_CN(ren, .05), (hsh(j, 42) - .5) * .2), { ren, acc: A }); } muTrazosCN(A);
  if (P.z0 - CAM.z > 20) { if (far) { const F = poly3([[P.x0, y, P.z0], [P.x1, y, P.z0], [P.x1, y + 22, P.z0], [P.x0, y + 22, P.z0]]); if (F) { ctx.fillStyle = cssc(MADERA_CN(ren, .3)); ctx.fill(F); } } else muLargueroCN(muTexCN(ren).larguero, P.x0, P.x1, P.z0, y, 22, .3, .625); }
  const R = poly3([[P.x1, y, P.z0], [P.x1, y, P.z1], [P.x1, y + 22, P.z1], [P.x1, y + 22, P.z0]]); if (R && CAM.x > P.x1) { ctx.fillStyle = cssc(MADERA_CN(ren, .4)); ctx.fill(R); } }
/* el bolardo de hierro fundido: cuerpo redondo, sombrero, el óxido y su sombra */
function bolardoCN(x, z) { if (z - CAM.z < 20) return; const y = MU.y; sombraContacto(x - 14, x + 14, z - 10, z + 10, { y, r: 10, a: .5, round: true });
  cil3([x, y, z], [x, y - 34, z], 10, [46, 48, 56], { shine: .8 }); cil3([x, y - 34, z], [x, y - 40, z], 15, [52, 54, 62], { shine: .8 });
  const a = PJ(x, y - 40, z), s = PS(z); ctx.fillStyle = 'rgb(66,68,78)'; ctx.beginPath(); ctx.ellipse(a[0], a[1], 15 * s, 5 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(150,76,44,.4)'; ctx.fillRect(a[0] + 3 * s, a[1] + 8 * s, 2.4 * s, 18 * s); ctx.fillRect(a[0] - 6 * s, a[1] + 20 * s, 2 * s, 12 * s); }
function rolloCN(x, z, k = 1) { if (z - CAM.z < 20) return; sombraContacto(x - 26 * k, x + 26 * k, z - 14 * k, z + 14 * k, { y: MU.y, r: 8, a: .45, round: true });
  const c = PJ(x, MU.y - 8 * k, z), s = PS(z) * k; for (let i = 0; i < 4; i++) { ctx.strokeStyle = i % 2 ? 'rgb(170,146,100)' : 'rgb(196,170,120)'; ctx.lineWidth = Math.max(1, 4 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1] - i * 3 * s, (26 - i * 4) * s, (9 - i) * s, 0, 0, TAU); ctx.stroke(); }
  /* el chicote que sale del rollo */ ctx.strokeStyle = 'rgb(186,160,112)'; ctx.lineWidth = Math.max(1, 3.4 * s); ctx.beginPath(); ctx.moveTo(c[0] + 20 * s, c[1] + 2 * s); ctx.quadraticCurveTo(c[0] + 34 * s, c[1] + 8 * s, c[0] + 44 * s, c[1] + 4 * s); ctx.stroke(); }
function peanaCN() { const { x, z } = MU.PEANA, y = MU.y; sombraContacto(x - 34, x + 34, z - 30, z + 30, { y, r: 12, a: .45 });
  if (!MUX.peana) MUX.peana = texDesgaste(matAshlar(68, 30, { bw: 34, bh: 15, seed: 131 }), { ao: [0, 6, 3, 3], aoA: .4, seed: 132 });
  box3({ x0: x - 34, x1: x + 34, y0: y - 30, y1: y, z0: z - 30, z1: z + 30 }, { front: MUX.peana, top: [168, 166, 158], left: [100, 98, 96], right: [100, 98, 96] }); }
/* reflejo de los faroles encendidos en el agua de delante (columnas que tiemblan) */
function reflejosCN(t, lamps) { MU.LAMPS.forEach((x, i) => { const l = lamps[i] ?? 0; if (l < .05) return; const z = MU.z0 - 30, s = PS(z);
  for (let k = 0; k < 10; k++) { const yy = 20 + k * 18, w = (14 + Math.sin(t * 3 + k + i) * 6) * s * (1 - k * .05), p = PJ(x - 34 + Math.sin(t * 2 + k * 1.3) * 8, yy, z); ctx.fillStyle = `rgba(255,200,120,${.2 * l * (1 - k / 10)})`; ctx.fillRect(p[0] - w, p[1], w * 2, 3 * s); } }); }
/* todo el muelle a la lista de profundidad */
function muelleCN(put_, t, o = {}) { const L = o.lamps || [0, 0, 0, 0];
  for (let i = 0, x = MU.x0; x < MU.x1; i++, x += MU.SEG) { const x0 = x, x1 = Math.min(x + MU.SEG, MU.x1); if (x1 < CAM.x - 6000 || x0 > CAM.x + 6000) continue; put_(MU.z1, () => tramoCN(t, i, x0, x1, o));
    /* la barandilla de delante, después de quien esté en el tablero */ if (CAM.z < MU.z0 - 60 && o.delante !== false) put_(MU.z0 + 3, () => barandaCN(t, i, x0, x1, MU.z0 + 4, o.ren ?? 0, true)); }
  pasarelaCN(put_, t, o);
  put_(MU.PUNTA.z1, () => puntaCN(t, o)); put_(MU.CAS.z1, () => casetaCN(t, o));
  if (o.peana !== false) put_(MU.PEANA.z + 30, peanaCN);
  if (o.bolardos !== false) for (const [x, z] of [[1440, 2380], [1860, 2380]]) put_(z, () => bolardoCN(x, z));
  for (const [x, z, k] of [[1880, 2660, 1], [1430, 2660, .8]]) put_(z, () => rolloCN(x, z, k));
  MU.LAMPS.forEach((x, i) => put_(MU.LZ, () => farolMuelleCN(t, x, L[i] ?? 0, o)));
  if (o.night) put_(MU.z0 - 20, () => reflejosCN(t, L)); }
/* la noche con niebla: velo azul claro (multiply) y niebla casi blanca en la lista. Así la niebla queda luminosa (blanco × azul =
   azul claro) y lo de cerca, a la luz de la luna. Con un velo muy oscuro la niebla no se puede aclarar: necesitaría un color > 255. */
const NOCHE_CN = [84, 96, 146], NIEBLA_NOCHE_CN = '214,220,232';
/* la bruma de noche, después del velo azul: solo en el cielo, sobre el horizonte */
function brumaNocheCN(t, k = 1, col = '110,124,168') { if (k <= .01) return; const hz = toPx(PJ(CAM.x, 0, 1e6))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* solo por encima del horizonte (el cielo): lo de abajo ya lo empañan los velos de la lista */
  const hy = clamp(hz, 0, H), g = ctx.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, `rgba(${col},${.15 * k})`); g.addColorStop(1, `rgba(${col},${.45 * k})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hy);
  ctx.restore(); T0(); }

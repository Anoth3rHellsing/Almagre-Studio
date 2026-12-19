/* =====================================================================
   SKI · DETRÁS DE LA PARED Y LO QUE GIRA (capítulo 6, «Paga doble») · agente E4 · prefijo tab / TAB_
   La Casa por dentro del tabique, a escala de soldadito de plomo (SKI mide 158: un botón es un escudo, un lápiz es un tronco, un dedal es un pozo):
     tabDentroSK    el hueco del tabique: los montantes suben como columnas de catedral, listones con el yeso rebosando, cables, telarañas,
                    aislante como nubes y polvo en los haces que entran por las rendijas. Dos vistas del mismo sitio: 'lado' (de serie: el hueco
                    corre a lo ancho, para la llegada y el TRAVELLING de la persecución; se repite solo, sin fin) y 'nave' (el hueco hacia el
                    fondo, estrecho y altísimo: el Ratón llenándolo entero)
     tabTesoroSK    el tesoro del Ratón: una montaña de cosas perdidas que brilla como la de un dragón; la cima con el sitio del cepo y del Ratón
                    enroscado; o.respira (los botones se mueven con su respiración) y o.ordenado (los botones, por colores)
     tabRellanoSK   el rellano: papel pintado, la barandilla de palillos, el agujero, la tira de papel arrancada (o.papel) y la placa de la cuerda
                    general. Y GIRA (o.giro, rad): el suelo es el disco de una caja de música con las figuras atornilladas por parejas
                    (tabParejasSK) y por los huecos se ve el mecanismo: el cilindro con púas, el peine, los engranajes
     tabPasadaSK    el siguiente salto, de pasada: el pasillo de los frascos con el frasco nuevo «Antebrazo dcho.» (o.sitio: 'frascos') y las
                    estanterías del capítulo 5 otra vez de pie con una pelusa que los ve pasar (o.sitio: 'vacias')
     tabForjaSK     la forja de un vistazo: piedra negra, luz roja que sube de abajo, chispas, martillos a compás y, recortada contra el fuego,
                    de espaldas, la silueta de Brann
     tabLluviaSK / tabLluviaPlanoSK / tabCaidaSK   la lluvia de botones (en el mundo, en pantalla y cayendo por el túnel de mundos) · tabBrillaSK
   EL CONTRATO (el de toda la serie, el mismo de 26_almacen.js): camSet(tabCamSK(TAB_ENC_SK.sitio.plano)) → D = tabXxxSK(put, t, o) → personajes →
   flush(); D.fin(); o con o.items: (put_, t, D) => {…} lo hace todo el decorado. D trae fin, luz(x, y, z) → {k, col}, luzSK(x, y, z), altoSK(x, z)
   (cm por encima del suelo donde se pisa), opcSK(x, z, extra) → {y, luz, borde, sombraCol, sombraA…} listo para skiSK / monstruoSK, y los SITIOS.
   Coordenadas: x a lo ancho, z hacia el fondo, y hacia abajo (suelo = 0); los «altos» van en cm hacia arriba (y del motor = −alto).
   Todos admiten o.dia 0…1 (0: de noche, luz azul de luna · 1: la lámpara encendida, ámbar). TODO es función de t.
   Nada se pinta en la carga de los capítulos 1 a 5 (solo con typeof SKENR !== 'undefined'; fuera, al primer uso).
   LOS JUGUETES Y SU UTILERÍA son de K3 (17_juguetes.js): aquí solo van sus ANCLAS. tabFiguraSK pinta un respaldo sencillo (siluetas) para las pruebas.
   Banco de pruebas: tabPruebaSK(sitio, t, o); hoja: cap6/pruebas/tabique.js → out/hoja_tabique.png
   ===================================================================== */
const TAB_SK = {};                                   /* lo pintado (la primera vez que se usa, o en la carga del capítulo 6) */
const tabEsCap6SK = () => typeof SKENR !== 'undefined';
const TAB_MAD_SK = [[26, 17, 12], [54, 37, 24], [88, 62, 38], [124, 92, 56], [160, 124, 78], [194, 160, 106], [224, 196, 142], [244, 226, 184]];      /* pino sin cepillar */
const TAB_YESO_SK = [[54, 50, 52], [96, 90, 88], [140, 134, 126], [182, 176, 164], [214, 208, 196], [238, 234, 224]];
const TAB_LATON_SK = [[46, 28, 12], [92, 60, 20], [146, 102, 32], [196, 148, 50], [232, 192, 84], [250, 226, 140], [255, 246, 206]];
const TAB_ACERO_SK = [[22, 26, 36], [54, 62, 78], [96, 106, 126], [146, 156, 174], [196, 204, 216], [238, 242, 248]];
const TAB_PARQUET_SK = [[40, 22, 14], [74, 42, 24], [112, 68, 36], [148, 96, 52], [182, 128, 74], [212, 164, 104], [236, 200, 146]];
const TAB_BASALTO_SK = [[6, 4, 6], [16, 11, 14], [30, 20, 22], [50, 30, 30], [84, 44, 36], [140, 66, 40]];
/* los colores de los botones: rojo, azul, verde, amarillo, hueso, negro, rosa, turquesa, naranja, morado (y el 10: latón, las monedas) */
const TAB_BOTON_SK = [[196, 52, 48], [52, 92, 180], [58, 150, 88], [236, 190, 60], [236, 226, 200], [50, 46, 58], [232, 140, 170], [70, 190, 190], [232, 128, 48], [130, 80, 170], [214, 168, 62]];
const TAB_NOCHE_SK = [150, 182, 255], TAB_DIA_SK = [255, 204, 136];
const tabSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
const tabLuzColSK = dia => mixc(TAB_NOCHE_SK, TAB_DIA_SK, clamp(dia));
/* la cámara de un encuadre: TAB_ENC_SK[sitio][plano] = [x, z, ps, yc, sy, cz, cy (, tx)] (como ALM_ENC_SK). tabCamSK(e) → la cámara para camSet;
   tabCamSK(a, b, u) → entre dos encuadres (u 0…1). Para un travelling: const c = tabCamSK(e); c.x += s; camSet(c) (en la vista 'nave', c.z) */
function tabCamSK(e, b, u) { if (!Array.isArray(e)) return e; const q = b ? e.map((v, i) => lerp(v, b[i] ?? v, u ?? 0)) : e, c = cEnc(q[0], q[1], q[2], q[3], q[4], q[5], q[6]); c.tx = (b ? lerp(e[7] || 0, b[7] || 0, u ?? 0) : e[7]) || 0; return c; }
/* lo aplastado que se ve un círculo tumbado en el suelo (alto y, profundidad z) */
const tabAplSK = (y, z) => clamp(Math.abs(y - CAM.y) / Math.max(60, z - CAM.z) * 1.05, .06, 1);
const tabBlobSK = col => { const key = 'blob' + col.join(','); return TAB_SK[key] || (TAB_SK[key] = decLienzoSK(96, 96, g => { const gr = g.createRadialGradient(48, 48, 0, 48, 48, 48); gr.addColorStop(0, cssc(col, 1)); gr.addColorStop(.5, cssc(col, .4)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 96, 96); })); };
/* una mancha de luz en el mundo (aditiva), de radio r cm, mirando a la cámara */
function tabGloSK(x, y, z, r, col, a, ky = 1) { if (a < .01 || z - CAM.z < 30) return; const p = PJ(x, y, z), R = r * PS(z); if (p[0] + R < -SW / 2 || p[0] - R > SW / 2) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(a); ctx.imageSmoothingEnabled = true; ctx.drawImage(tabBlobSK(col), p[0] - R, p[1] - R * ky, R * 2, R * 2 * ky); ctx.restore(); }
/* un haz de luz en el aire, de S a F ([x, y, z]; estrecho en S, de radio r cm en F): un sprite horneado, girado (aditivo; sin capa de luz) */
function tabHazLzSK(col) { const key = 'haz' + col.join(','); return TAB_SK[key] || (TAB_SK[key] = decPixSK(48, 128, (x, y) => { const v = y / 127, half = .16 + .34 * v, u = (x / 47 - .5) / half; if (Math.abs(u) >= 1) return null;
  const a = Math.pow(Math.cos(u * PI / 2), 1.5) * (.9 - .55 * v) * (.7 + .3 * N2(x * .5 / half, 3)) * clamp(v * 14) * clamp((1 - v) * 4); return [col[0], col[1], col[2], Math.round(255 * clamp(a))]; })); }
function tabHazSK(t, S, F, r, dia, a, i = 0) { if (a < .01 || Math.min(S[2], F[2]) - CAM.z < 40) return; const p0 = PJ(S[0], S[1], S[2]), p1 = PJ(F[0], F[1], F[2]), dx = p1[0] - p0[0], dy = p1[1] - p0[1], len = Math.hypot(dx, dy), w = r * PS(F[2]);
  if (Math.max(p0[0], p1[0]) + w < -SW / 2 || Math.min(p0[0], p1[0]) - w > SW / 2) return; const aa = clamp(a * (.85 + .15 * Math.sin(t * .43 + i * 2.1)));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true; ctx.translate(p0[0], p0[1]); ctx.rotate(Math.atan2(-dx, dy));
  if (dia < .98) { ctx.globalAlpha = aa * (1 - dia); ctx.drawImage(tabHazLzSK(TAB_NOCHE_SK), -w, 0, w * 2, len * 1.05); } if (dia > .02) { ctx.globalAlpha = aa * dia; ctx.drawImage(tabHazLzSK(TAB_DIA_SK), -w, 0, w * 2, len * 1.05); } ctx.restore(); }
/* las motas del aire, ancladas al mundo (dan la vuelta alrededor de la cámara: valen para un travelling sin fin). B = {ax, y0, y1, z0, z1}: una caja
   de ax cm de ancho centrada en la cámara. o: { n (80), col, a, haces: [{x, z, r}] (dentro brillan), eje: 'x' | 'z' (por dónde corre el travelling) } */
function tabMotasSK(put_, t, B, o = {}) { const n = o.n ?? 80, col = o.col || [230, 220, 200], A = o.a ?? 1, haces = o.haces || [], ez = o.eje === 'z', sy = B.y1 - B.y0, sz = B.z1 - B.z0, ax = B.ax;
  for (let b = 0; b < 3; b++) put_(ez ? CAM.z + 120 + b * sz / 3 : lerp(B.z0, B.z1, (b + .5) / 3) + .3, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = b; i < n; i += 3) { const h = q => hsh(i + 7.7, q + 50), wx = h(1) * ax + t * (3 + h(4) * 6) + Math.sin(t * .2 + h(5) * 9) * 24;
      let x, z; if (ez) { x = lerp(-B.ax / 2, B.ax / 2, h(1)) + Math.sin(t * .2 + h(5) * 9) * 20; z = CAM.z + 120 + (((h(3) * sz - CAM.z) % sz) + sz) % sz; } else { x = CAM.x + ((((wx - CAM.x) % ax) + ax) % ax) - ax / 2; z = lerp(B.z0, B.z1, (b + h(3)) / 3); }
      if (z - CAM.z < 40) continue; const y = B.y0 + (((h(2) * sy + t * (3 + h(6) * 6) + Math.sin(t * .31 + h(7) * 7) * 14) % sy) + sy) % sy; let k = .14 + .2 * h(9); for (const hz of haces) { const d = Math.hypot(x - hz.x, z - hz.z) / hz.r; if (d < 1) k += (1 - d * d) * .75; }
      const p = PJ(x, y, z), r = Math.max(1 / U, (1.3 + h(8) * 2.2) * PS(z)); ctx.fillStyle = cssc(col, clamp(k * A * (.55 + .45 * Math.sin(t * (1 + h(10)) + h(11) * 30)))); ctx.fillRect(p[0], p[1], r, r); }
    ctx.restore(); }); }

/* =====================================================================
   LOS BOTONES Y LAS COSAS PERDIDAS (lo que da la escala). Todo a 3 cm por píxel.
   tabBotonSK(put_, x, alto, z, o): UN BOTÓN (48 cm: a SKI le llega por la rodilla; con o.k 1.6, un escudo). o: { ci (color 0…10, TAB_BOTON_SK; 10 es
     una moneda), k (1), tumbado (true: plano en el suelo; de serie, de canto, de pie), giro (rad: lo que ha rodado), ap (0…1: aplastado, cayendo
     de lado), a, zPut }.  tabCosaSK(nombre) → el sprite (para decBillSK) de: 'dedal' (150 × 186: un pozo), 'lapiz' (900 × 66: un tronco, mordido),
     'dado' (144), 'puzle' | 'puzle2' (240), 'zapato' (330 × 170), 'brazo' (el de porcelana: 570 × 250, hueco), 'moneda' (180), 'pendiente' (110 × 210),
     'aguja' (600, con su hilo rojo), 'cerilla' (450), 'alfiler' (360), 'ficha' (la de dominó: 120 × 230), 'carrete' (200 × 260), 'palillo' (16 × 330).
     tabCosaPonSK(put_, nombre, x, alto, z, o): la pone en el mundo (o.rot, o.k, o.a, o.sx: −1 la voltea, o.zPut).
   ===================================================================== */
function tabBotonPixSK(dx, dy, r, col, ag) { const d = Math.hypot(dx, dy); if (d > r) return null;
  if (d > r - 1.15) return shc(col, (dx + dy) < 0 ? .1 : -.42);
  const hr = r * .15 + .4, ho = r * .27; if (ag === 4) { if (Math.hypot(Math.abs(dx) - ho, Math.abs(dy) - ho) < hr) return shc(col, -.72); } else if (ag === 2) { if (Math.hypot(Math.abs(dx) - ho, dy) < hr) return shc(col, -.72); }
  else { if (Math.abs(d - r * .62) < .6) return shc(col, -.3); if (Math.abs(dx) < r * .12 && Math.abs(dy) < r * .34) return shc(col, .4); }
  if (d < r * .6) return shc(col, d > r * .6 - 1 ? -.24 : ((dx + dy) < -r * .22 ? .14 : -.07));
  return shc(col, (dx + dy) < -r * .55 ? .36 : (dx + dy) > r * .6 ? -.24 : .07); }
function tabBotonLzSK(ci) { const key = 'boton' + ci; return TAB_SK[key] || (TAB_SK[key] = decPixSK(16, 16, (x, y) => tabBotonPixSK(x - 7.5, y - 7.5, 8, TAB_BOTON_SK[ci % 11], ci === 10 ? 0 : ci % 3 === 1 ? 2 : 4))); }
function tabBotonDibSK(x, alto, z, o = {}) { if (z - CAM.z < 20) return; const s = PS(z) * (o.k ?? 1), p = PJ(x, -alto, z), R = 24 * s; if (p[0] + R < -SW / 2 || p[0] - R > SW / 2 || p[1] + R < -520 || p[1] - R * 2 > 520) return; const img = tabBotonLzSK(o.ci ?? 0);
  ctx.save(); ctx.imageSmoothingEnabled = false; if (o.a != null) ctx.globalAlpha = o.a;
  if (o.tumbado) { const ky = tabAplSK(-alto, z); ctx.drawImage(img, p[0] - R, p[1] - R * ky, R * 2, R * 2 * ky); }
  else { ctx.translate(p[0], p[1] - R); if (o.giro) ctx.rotate(o.giro); const kx = 1 - clamp(o.ap ?? 0) * .86; ctx.drawImage(img, -R * kx, -R, R * 2 * kx, R * 2); }
  ctx.restore(); }
function tabBotonSK(put_, x, alto, z, o = {}) { const f = () => tabBotonDibSK(x, alto, z, o); if (put_) put_(o.zPut ?? z, f); else f(); }
function tabCosaSK(nombre) {
  const key = 'cosa' + nombre; if (TAB_SK[key]) return TAB_SK[key]; const AC = TAB_ACERO_SK, LA = TAB_LATON_SK, c3 = c => cssc(c);
  const dura = (w, h, f, ax = .5) => (TAB_SK[key] = decSprSK(decDuroSK(decLienzoSK(w, h, g => f(g, w, h)), 120), 3, ax));
  const R = (g, x, y, w, h, c) => { g.fillStyle = typeof c === 'string' ? c : c3(c); g.fillRect(x, y, w, h); };
  switch (nombre) {
    case 'dedal': return dura(50, 62, (g, w, h) => { g.fillStyle = c3(AC[3]); g.beginPath(); g.moveTo(3, h); g.lineTo(11, 12); g.quadraticCurveTo(25, -4, 39, 12); g.lineTo(47, h); g.closePath(); g.fill(); g.save(); g.clip();
      R(g, 0, 0, 15, h, AC[4]); R(g, 6, 0, 5, h, AC[5]); R(g, 36, 0, 14, h, AC[2]); R(g, 43, 0, 7, h, AC[1]); for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) R(g, 8 + i * 4 + (j % 2) * 2, 6 + j * 5, 1, 1, i < 2 ? AC[3] : AC[1]);
      R(g, 0, h - 9, w, 9, AC[4]); R(g, 0, h - 9, w, 1, AC[1]); R(g, 0, h - 2, w, 2, AC[1]); R(g, 6, h - 8, 6, 6, AC[5]); g.restore(); });
    case 'lapiz': return dura(300, 22, (g, w, h) => { R(g, 14, 2, 250, 6, [248, 210, 84]); R(g, 14, 8, 250, 7, [232, 184, 48]); R(g, 14, 15, 250, 5, [188, 138, 30]); R(g, 14, 14, 250, 1, [150, 108, 24]);
      /* la punta: madera en cono y la mina */ g.fillStyle = c3([226, 190, 138]); g.beginPath(); g.moveTo(264, 2); g.lineTo(290, 9); g.lineTo(290, 13); g.lineTo(264, 20); g.closePath(); g.fill(); g.fillStyle = c3([186, 148, 100]); g.beginPath(); g.moveTo(264, 13); g.lineTo(290, 12); g.lineTo(264, 20); g.closePath(); g.fill(); g.fillStyle = c3([52, 50, 60]); g.beginPath(); g.moveTo(286, 8); g.lineTo(299, 11); g.lineTo(286, 14); g.closePath(); g.fill();
      /* el otro extremo, mordido: madera astillada y marcas de dientes */ for (let y = 2; y < 20; y++) { const d = 4 + Math.floor(hsh(y, 3) * 10); R(g, 14 - d + 8, y, d, 1, hsh(y, 5) > .5 ? [214, 176, 122] : [176, 136, 92]); } for (const [x, y, ww] of [[40, 3, 5], [52, 9, 4], [47, 15, 6], [88, 4, 4], [96, 12, 5], [150, 16, 4], [156, 5, 3]]) { R(g, x, y, ww, 3, [176, 136, 92]); R(g, x, y + 2, ww, 1, [120, 86, 40]); }
      for (let i = 0; i < 9; i++) R(g, 180 + i * 6, 9, 3, 5, i % 3 === 1 ? [232, 184, 48] : [70, 60, 40]); });
    case 'dado': return dura(48, 48, (g, w, h) => { const cara = (pts, c) => { g.fillStyle = c3(c); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
      cara([[2, 14], [34, 14], [34, 46], [2, 46]], [236, 228, 208]); cara([[2, 14], [14, 2], [46, 2], [34, 14]], [252, 248, 236]); cara([[34, 14], [46, 2], [46, 34], [34, 46]], [196, 186, 170]);
      const pip = (x, y, c = [40, 34, 44]) => R(g, x, y, 4, 4, c); pip(8, 20); pip(24, 20); pip(16, 28, [190, 40, 44]); pip(8, 36); pip(24, 36); R(g, 20, 6, 4, 3, [40, 34, 44]); R(g, 30, 4, 4, 3, [40, 34, 44]); R(g, 38, 12, 3, 4, [40, 34, 44]); R(g, 41, 26, 3, 4, [40, 34, 44]); R(g, 38, 20, 3, 4, [40, 34, 44]); });
    case 'puzle': case 'puzle2': { const b = nombre === 'puzle2'; return dura(80, 84, (g, w, h) => { const forma = dy => { g.beginPath(); g.rect(4, 18 + dy, 56, 56); g.arc(32, 14 + dy, 9, 0, TAU); g.arc(64, 46 + dy, 9, 0, TAU); g.fill(); };
      g.fillStyle = c3([126, 98, 70]); forma(6); g.fillStyle = c3(b ? [96, 160, 96] : [112, 170, 226]); forma(0); g.globalCompositeOperation = 'source-atop'; if (b) { R(g, 0, 50, 80, 30, [70, 128, 80]); R(g, 30, 30, 12, 44, [140, 96, 60]); R(g, 22, 22, 30, 16, [196, 60, 60]); } else { g.fillStyle = 'rgb(240,244,250)'; g.beginPath(); g.arc(24, 44, 11, 0, TAU); g.arc(38, 40, 13, 0, TAU); g.arc(50, 47, 9, 0, TAU); g.fill(); R(g, 0, 62, 80, 14, [150, 196, 236]); }
      g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(20,14,12,.9)'; g.beginPath(); g.arc(4, 46, 8, 0, TAU); g.fill(); }); }
    case 'zapato': return dura(110, 58, (g, w, h) => { g.fillStyle = c3([56, 30, 26]); g.fillRect(4, 48, 100, 8); g.fillRect(4, 42, 22, 8); g.fillStyle = c3([190, 36, 44]); g.beginPath(); g.moveTo(6, 48); g.lineTo(6, 16); g.quadraticCurveTo(20, 8, 34, 18); g.lineTo(40, 34); g.quadraticCurveTo(70, 26, 96, 34); g.quadraticCurveTo(110, 40, 104, 48); g.closePath(); g.fill();
      g.fillStyle = c3([120, 20, 30]); g.fillRect(6, 40, 98, 8); g.fillStyle = c3([238, 96, 96]); g.fillRect(72, 32, 20, 4); g.fillRect(10, 16, 5, 18); g.fillStyle = c3([150, 26, 36]); g.fillRect(34, 20, 30, 6); g.fillStyle = c3([244, 226, 160]); g.fillRect(58, 19, 8, 8); g.fillStyle = c3([24, 14, 14]); g.beginPath(); g.ellipse(22, 17, 11, 5, 0, 0, TAU); g.fill(); });
    case 'brazo': return dura(190, 84, (g, w, h) => { const P1 = [246, 238, 228], P2 = [214, 198, 200], P3 = [236, 190, 186];
      g.fillStyle = c3(P1); g.beginPath(); g.moveTo(10, 22); g.quadraticCurveTo(60, 12, 118, 26); g.lineTo(140, 28); g.quadraticCurveTo(156, 22, 170, 24); g.lineTo(186, 28); g.lineTo(186, 34); g.lineTo(172, 36); g.lineTo(188, 44); g.lineTo(186, 50); g.lineTo(168, 46); g.lineTo(180, 58); g.lineTo(175, 62); g.lineTo(158, 52); g.lineTo(162, 66); g.lineTo(156, 68); g.lineTo(146, 54); g.quadraticCurveTo(136, 58, 118, 54); g.quadraticCurveTo(60, 70, 10, 62); g.closePath(); g.fill();
      g.save(); g.clip(); R(g, 0, 50, 190, 40, P2); g.fillStyle = c3(P1); g.beginPath(); g.ellipse(70, 44, 60, 9, .06, 0, TAU); g.fill(); R(g, 20, 20, 90, 3, [255, 255, 250]); for (const [x, y] of [[150, 40], [160, 34], [166, 46], [152, 52]]) R(g, x, y, 5, 4, P3); R(g, 112, 26, 3, 30, P2);
      /* el craquelado */ g.strokeStyle = 'rgba(120,104,110,.7)'; g.lineWidth = 1; g.beginPath(); for (const L of [[30, 24, 44, 38, 38, 52], [62, 20, 70, 34, 86, 40, 84, 58], [98, 30, 104, 44], [130, 30, 126, 50]]) { g.moveTo(L[0], L[1]); for (let i = 2; i < L.length; i += 2) g.lineTo(L[i], L[i + 1]); } g.stroke(); g.restore();
      /* la boca rota del hombro: hueca */ g.fillStyle = c3([40, 30, 40]); g.beginPath(); g.ellipse(12, 42, 7, 19, 0, 0, TAU); g.fill(); g.fillStyle = c3([96, 82, 96]); g.beginPath(); g.ellipse(14, 44, 3, 12, 0, 0, TAU); g.fill(); for (let y = 22; y < 62; y += 5) R(g, 3 + Math.floor(hsh(y, 2) * 5), y, 6, 3, P1); });
    case 'moneda': return dura(60, 60, (g, w, h) => { const im = decPixSK(60, 60, (x, y) => { const dx = x - 29.5, dy = y - 29.5, d = Math.hypot(dx, dy); if (d > 30) return null; const v = d > 27 ? ((dx + dy) < 0 ? .86 : .3) : d > 24 ? .44 : .62 + ((dx + dy) < -8 ? .12 : 0); const cab = Math.hypot(dx + 2, (dy + 2) * .8) < 12 || (Math.abs(dx - 1) < 7 && dy > 6 && dy < 16); return decRampaSK(LA, cab ? v + ((dx + dy) < -4 ? .2 : -.12) : v, x, y); }); g.drawImage(im, 0, 0); });
    case 'pendiente': return dura(36, 70, (g, w, h) => { g.strokeStyle = c3(LA[4]); g.lineWidth = 3; g.beginPath(); g.arc(18, 14, 11, PI * .9, PI * 2.3); g.stroke(); g.beginPath(); g.moveTo(18, 25); g.lineTo(18, 36); g.stroke(); g.fillStyle = c3([226, 232, 244]); g.beginPath(); g.moveTo(18, 34); g.quadraticCurveTo(34, 56, 18, 68); g.quadraticCurveTo(2, 56, 18, 34); g.fill(); g.fillStyle = c3([170, 184, 214]); g.beginPath(); g.ellipse(22, 56, 6, 9, 0, 0, TAU); g.fill(); R(g, 11, 46, 4, 7, [255, 255, 255]); });
    case 'aguja': return dura(210, 40, (g, w, h) => { g.strokeStyle = c3([200, 44, 52]); g.lineWidth = 2.4; g.beginPath(); g.moveTo(14, 8); g.bezierCurveTo(40, 44, 80, 20, 110, 34); g.bezierCurveTo(140, 44, 150, 22, 176, 36); g.stroke(); R(g, 6, 6, 196, 4, AC[3]); R(g, 6, 6, 196, 1, AC[5]); g.fillStyle = c3(AC[3]); g.beginPath(); g.moveTo(200, 6); g.lineTo(210, 8); g.lineTo(200, 10); g.fill(); R(g, 2, 4, 14, 8, AC[3]); R(g, 6, 7, 8, 2, [30, 26, 34]); });
    case 'cerilla': return dura(150, 14, (g, w, h) => { R(g, 0, 4, 136, 7, [222, 196, 148]); R(g, 0, 4, 136, 2, [244, 226, 184]); R(g, 0, 10, 136, 1, [170, 140, 98]); g.fillStyle = c3([186, 40, 44]); g.beginPath(); g.ellipse(139, 7, 10, 7, 0, 0, TAU); g.fill(); R(g, 134, 3, 6, 3, [234, 110, 100]); });
    case 'alfiler': return dura(120, 14, (g, w, h) => { R(g, 12, 6, 100, 2, AC[4]); R(g, 12, 8, 100, 1, AC[2]); g.fillStyle = c3(AC[3]); g.beginPath(); g.moveTo(110, 5); g.lineTo(120, 7); g.lineTo(110, 9); g.fill(); g.fillStyle = c3([64, 150, 214]); g.beginPath(); g.arc(8, 7, 7, 0, TAU); g.fill(); R(g, 4, 3, 3, 3, [190, 226, 250]); });
    case 'ficha': return dura(40, 78, (g, w, h) => { R(g, 2, 2, 36, 74, [28, 26, 32]); R(g, 2, 2, 36, 2, [70, 66, 78]); R(g, 2, 2, 2, 74, [56, 52, 62]); R(g, 6, 38, 28, 2, [226, 220, 204]); for (const [x, y] of [[10, 10], [26, 10], [18, 18], [10, 26], [26, 26], [10, 48], [26, 66]]) R(g, x, y, 4, 4, [240, 234, 220]); });
    case 'carrete': return dura(66, 88, (g, w, h) => { R(g, 0, 0, 66, 12, [214, 176, 122]); R(g, 0, 0, 66, 3, [240, 212, 164]); R(g, 0, 76, 66, 12, [196, 156, 104]); R(g, 0, 85, 66, 3, [130, 96, 60]); R(g, 8, 12, 50, 64, [188, 40, 48]); R(g, 8, 12, 9, 64, [232, 92, 92]); R(g, 46, 12, 12, 64, [130, 24, 36]); for (let y = 14; y < 76; y += 3) R(g, 8, y, 50, 1, [150, 28, 40]); });
    case 'palillo': return dura(6, 110, (g, w, h) => { g.fillStyle = c3([232, 208, 158]); g.beginPath(); g.moveTo(3, 0); g.lineTo(6, 14); g.lineTo(6, 96); g.lineTo(3, 110); g.lineTo(0, 96); g.lineTo(0, 14); g.closePath(); g.fill(); R(g, 4, 14, 2, 82, [182, 152, 104]); });
  }
  return (TAB_SK[key] = decSprSK(decLienzoSK(4, 4, g => { g.fillStyle = '#f0f'; g.fillRect(0, 0, 4, 4); }), 3));
}
function tabCosaPonSK(put_, nombre, x, alto, z, o = {}) { const f = () => decBillSK(tabCosaSK(nombre), x, -alto, z, o); if (put_) put_(o.zPut ?? z, f); else f(); }
/* =====================================================================
   LA LLUVIA DE BOTONES
   tabLluviaSK(put_, t, o): EN EL MUNDO. Botones que caen girando dentro de una caja, en tres capas de la lista. o: { t0 (0), dur (sin fin), n (70),
     x0, x1, z0, z1 (la caja en planta), techo (1500: de dónde salen), g (900 cm/s²), v0 (200), suelo (alto donde paran: REBOTAN una vez y se quedan
     tumbados; null: pasan de largo y vuelven a salir por arriba, sin fin), cada (s que tardan en salir todos: 1.6), k (1), sem, a }.
   tabLluviaPlanoSK(t, t0, o): EN PANTALLA (encima del túnel de mundos o de un plano entero): caen con ellos, así que derivan hacia arriba, dando
     vueltas, en tres tamaños. o: { n (46), dur, vel (1), a }.
   tabCaidaSK(t, t0, o): la caída entera (tunelMundosSK + la lluvia). Los personajes, encima (skiSK con anim 'caida', sombra: false). o: { dur (2.6), n }.
   tabBrillaSK(put_, t, o): el suelo que brilla debajo de los botones (domBrillaSK de 27_domino.js, con guarda y un respaldo de luz verde menta).
     o: { x, z, R (300), brilla (t0), abre, cae, tablas…: los de domBrillaSK }. → { k, abierto, hueco(x, z), luz(x, y, z) }
   ===================================================================== */
function tabLluviaSK(put_, t, o = {}) { const t0 = o.t0 ?? 0, a0 = t - t0; if (a0 < 0 || (o.dur != null && a0 > o.dur + 4)) return; const n = o.n ?? 70, x0 = o.x0 ?? -600, x1 = o.x1 ?? 600, z0 = o.z0 ?? 400, z1 = o.z1 ?? 1200, techo = o.techo ?? 1500, g = o.g ?? 900, v0 = o.v0 ?? 200, cada = o.cada ?? 1.6, sem = o.sem ?? 0, su = o.suelo;
  const tf = (-v0 + Math.sqrt(v0 * v0 + 2 * g * (techo - (su ?? -300)))) / g;
  for (let b = 0; b < 3; b++) put_(lerp(z0, z1, (b + .5) / 3), () => { for (let i = b; i < n; i += 3) { const h = q => hsh(i + sem * 31.7, q + 20), x = lerp(x0, x1, h(1)), z = lerp(z0, z1, (b + h(2)) / 3), ci = Math.floor(h(3) * 11), k = (o.k ?? 1) * (.8 + h(4) * .7);
      let a = a0 - h(5) * cada, alto, tumb = false, giro = 0, ap = 0; if (su == null) { if (o.dur != null && a0 - (a % tf) > o.dur) continue; a = ((a % tf) + tf) % tf; if (a0 < h(5) * cada) continue; } if (a < 0) continue;
      if (a < tf) { alto = techo - v0 * a - .5 * g * a * a; giro = a * (3 + h(6) * 5) * (h(7) < .5 ? -1 : 1); ap = .5 + .5 * Math.sin(a * (5 + h(8) * 6) + h(9) * 7); }
      else { const vb = (v0 + g * tf) * .3, tb = 2 * vb / g, b2 = a - tf; if (b2 < tb) { alto = su + vb * b2 - .5 * g * b2 * b2; giro = b2 * 6; ap = .5 + .5 * Math.sin(b2 * 14); } else { alto = su; tumb = true; } }
      tabBotonDibSK(x, alto, z, { ci, k, tumbado: tumb, giro, ap, a: o.a }); } }); }
function tabLluviaPlanoSK(t, t0, o = {}) { const a = t - t0; if (a < 0 || (o.dur != null && a > o.dur)) return; const n = o.n ?? 46, vel = o.vel ?? 1, A = (o.a ?? 1) * clamp(a / .3) * (o.dur != null ? clamp((o.dur - a) / .25) : 1);
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = A;
  for (let i = 0; i < n; i++) { const h = q => hsh(i + 3.3, q + 90), cap = i % 3, R = [9, 17, 34][cap] * (.8 + h(1) * .5), v = [90, 170, 330][cap] * (.7 + h(2) * .6) * vel, x = (h(3) - .5) * (SW + 80) + Math.sin(a * (1 + h(4)) + h(5) * 9) * 20, y = 560 - (((h(6) * 1160 + a * v) % 1160) + 1160) % 1160, kx = 1 - .86 * (.5 + .5 * Math.sin(a * (4 + h(7) * 5) + h(8) * 7));
    ctx.save(); ctx.translate(x, y); ctx.rotate(a * (2 + h(9) * 4) * (h(10) < .5 ? -1 : 1)); ctx.drawImage(tabBotonLzSK(Math.floor(h(11) * 11)), -R * kx, -R, R * 2 * kx, R * 2); ctx.restore(); }
  ctx.restore(); }
function tabCaidaSK(t, t0, o = {}) { const dur = o.dur ?? 2.6; if (typeof tunelMundosSK === 'function') tunelMundosSK(t, t0, { dur, vel: o.vel, cx: o.cx, cy: o.cy }); else fill('rgb(250,248,240)'); T0(); tabLluviaPlanoSK(t, t0, { n: o.n ?? 46, vel: o.velBotones }); }
function tabBrillaSK(put_, t, o = {}) { const t0 = o.brilla ?? 0, col = o.col || [150, 255, 190], x = o.x ?? 0, z = o.z ?? 0, R = o.R ?? 300;
  if (typeof domBrillaSK === 'function') return domBrillaSK(put_, t, { ...o, x, z, R, brilla: t0, abre: o.abre ?? 1e9, cae: o.cae ?? 1e9, col });
  const k = sm(clamp((t - t0) / 1.2)); if (k > 0) put_(o.zPut ?? z + R + 10, () => decCharcoSK(x, 0, z, R * (1 + k), col, .7 * k * (.85 + .15 * Math.sin(t * 5))));
  return { k, r: R * k, abierto: 0, cae: o.cae ?? 1e9, hueco: () => false, luz: (px, py, pz) => ({ k: k * clamp(1.2 - Math.hypot(px - x, pz - z) / (R * 1.6)), col }) }; }

/* =====================================================================
   LOS RESPALDOS (siluetas sencillas de lo que es de K3; solo para las pruebas y por si una escena rueda antes de que exista 17_juguetes.js).
   tabFiguraSK(put_, t, que, x, z, o): que: 'soldado' | 'muneca' (160 cm; o.sem cambia el vestido) | 'raton' (1500 × 640: el lomo, una colina; o.dir) |
     'cepo' (la tabla, el muelle y el arco: 520 × 150) | 'llave' (de latón, 170 de largo la tija: tumbada, con la anilla a la IZQUIERDA; o.rot).
     o: { alto (0), dir (1 | −1), k, a, sem, zPut }
   ===================================================================== */
function tabFiguraLzSK(que, sem = 0) { const key = 'fig' + que + sem; if (TAB_SK[key]) return TAB_SK[key]; const LA = TAB_LATON_SK;
  const pieza = (w, h, f, cm = 2.6) => (TAB_SK[key] = decSprSK(decPiezaSK(w, h, f), cm));
  if (que === 'soldado') return pieza(30, 62, (g, w, h, F) => { F(11, 0, 9, 3, [230, 190, 70]); F(10, 3, 11, 9, [34, 32, 44]); F(9, 11, 13, 2, [20, 18, 26]); F(11, 13, 9, 8, [236, 196, 160]); F(16, 16, 2, 2, [30, 24, 30]); F(13, 19, 6, 1, [90, 50, 40]);
    F(8, 21, 14, 18, [186, 40, 44]); F(8, 21, 3, 18, [220, 80, 76]); F(13, 22, 2, 16, [240, 236, 224]); F(17, 22, 2, 16, [240, 236, 224]); F(6, 21, 4, 4, [230, 190, 70]); F(21, 21, 4, 4, [230, 190, 70]); F(5, 25, 4, 14, [186, 40, 44]); F(22, 25, 4, 14, [150, 28, 36]); F(5, 39, 4, 3, [236, 196, 160]); F(22, 39, 4, 3, [236, 196, 160]);
    F(8, 39, 14, 3, [240, 236, 224]); F(9, 42, 6, 17, [44, 70, 140]); F(16, 42, 6, 17, [34, 54, 112]); F(8, 58, 8, 4, [22, 20, 28]); F(16, 58, 8, 4, [22, 20, 28]); /* la llave de cuerda */ F(0, 27, 6, 2, LA[4]); F(0, 23, 2, 10, LA[4]); F(2, 23, 2, 2, LA[5]); });
  if (que === 'muneca') { const V = [[214, 96, 130], [96, 140, 200], [236, 200, 110], [120, 170, 120], [176, 120, 190]][sem % 5], Pp = [[80, 50, 30], [220, 180, 90], [40, 34, 40], [170, 80, 50]][sem % 4];
    return pieza(36, 62, (g, w, h, F) => { F(12, 0, 12, 5, Pp); F(10, 3, 16, 9, Pp); F(12, 6, 12, 12, [248, 240, 232]); F(14, 10, 2, 3, [40, 60, 110]); F(20, 10, 2, 3, [40, 60, 110]); F(13, 14, 3, 2, [240, 170, 170]); F(20, 14, 3, 2, [240, 170, 170]); F(16, 15, 3, 1, [190, 60, 70]);
      F(13, 18, 10, 12, V); F(9, 19, 4, 12, V); F(23, 19, 4, 12, shc(V, -.2)); F(9, 31, 4, 3, [248, 240, 232]); F(23, 31, 4, 3, [248, 240, 232]); g.fillStyle = cssc(V); g.beginPath(); g.moveTo(13, 28); g.lineTo(23, 28); g.lineTo(33, 58); g.lineTo(3, 58); g.closePath(); g.fill(); F(3, 56, 30, 3, [250, 246, 240]); F(22, 30, 9, 28, shc(V, -.22)); F(8, 40, 3, 16, shc(V, .2)); F(12, 59, 5, 3, [30, 24, 30]); F(20, 59, 5, 3, [30, 24, 30]); F(0, 22, 9, 2, LA[4]); F(0, 18, 2, 10, LA[4]); }); }
  if (que === 'raton') return (TAB_SK[key] = decSprSK(decDuroSK(decLienzoSK(190, 84, g => { const G1 = [112, 110, 122], G2 = [78, 76, 90], G3 = [150, 148, 158];
    g.strokeStyle = cssc([196, 150, 150]); g.lineWidth = 4; g.beginPath(); g.moveTo(24, 70); g.bezierCurveTo(0, 74, 0, 50, 10, 40); g.stroke();
    g.fillStyle = cssc(G1); g.beginPath(); g.ellipse(78, 48, 62, 34, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(120, 30); g.quadraticCurveTo(160, 30, 188, 62); g.quadraticCurveTo(160, 76, 120, 72); g.fill(); g.fillStyle = cssc(G3); g.beginPath(); g.ellipse(70, 30, 44, 12, -.1, 0, TAU); g.fill(); g.fillStyle = cssc(G2); g.beginPath(); g.ellipse(84, 72, 54, 10, 0, 0, TAU); g.fill();
    g.fillStyle = cssc([206, 160, 166]); g.beginPath(); g.ellipse(128, 22, 13, 16, -.3, 0, TAU); g.fill(); g.fillStyle = cssc(G2); g.beginPath(); g.ellipse(112, 24, 12, 15, -.3, 0, TAU); g.fill(); g.fillStyle = 'rgb(10,8,14)'; g.beginPath(); g.arc(150, 44, 7, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.fillRect(151, 40, 3, 3); g.fillStyle = cssc([230, 150, 160]); g.beginPath(); g.arc(186, 62, 4, 0, TAU); g.fill();
    g.fillStyle = cssc([206, 160, 166]); g.fillRect(40, 76, 22, 7); g.fillRect(118, 74, 20, 7); }), 120), 8));
  if (que === 'cepo') return pieza(180, 52, (g, w, h, F) => { F(0, 38, 180, 14, [150, 110, 66]); F(0, 38, 180, 3, [196, 156, 100]); F(0, 49, 180, 3, [96, 66, 40]); for (let i = 0; i < 9; i++) F(64 + i * 6, 26, 3, 12, i % 2 ? [150, 80, 50] : [110, 56, 40]); F(60, 30, 60, 3, [120, 64, 44]);
    g.strokeStyle = 'rgb(120,62,42)'; g.lineWidth = 3; g.beginPath(); g.moveTo(62, 36); g.lineTo(20, 8); g.lineTo(20, 2); g.lineTo(160, 2); g.lineTo(160, 8); g.lineTo(118, 36); g.stroke(); F(132, 34, 34, 4, [176, 150, 60]); F(86, 36, 4, 4, [60, 50, 50]); }, 2.9);
  if (que === 'llave') return (TAB_SK[key] = decSprSK(decLienzoSK(78, 30, g => { g.imageSmoothingEnabled = false; const R = (x, y, w, h, c) => { g.fillStyle = cssc(c); g.fillRect(x, y, w, h); }; g.strokeStyle = cssc(LA[4]); g.lineWidth = 5; g.beginPath(); g.arc(13, 15, 10, 0, TAU); g.stroke(); g.strokeStyle = cssc(LA[6]); g.lineWidth = 1.5; g.beginPath(); g.arc(13, 15, 11.5, PI, PI * 1.6); g.stroke();
    R(24, 12, 50, 6, LA[4]); R(24, 12, 50, 2, LA[6]); R(24, 17, 50, 1, LA[2]); R(28, 9, 4, 12, LA[4]); R(60, 18, 5, 10, LA[4]); R(68, 18, 6, 12, LA[4]); R(60, 26, 14, 2, LA[2]); R(65, 22, 3, 3, LA[1]); }), 2.9, .5));
  return null; }
function tabFiguraSK(put_, t, que, x, z, o = {}) { const S = tabFiguraLzSK(que, o.sem ?? 0); if (!S) return; const dir = o.dir ?? 1, f = () => { if ((o.sombra ?? true) && que !== 'llave') { const p = PJ(x, -(o.alto ?? 0), z), s = PS(z) * (o.k ?? 1), w = (S.box[2] - S.box[0]) * .5 * s; ctx.fillStyle = 'rgba(6,4,8,.32)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], w, w * .22, 0, 0, TAU); ctx.fill(); }
    decBillSK(S, x, -(o.alto ?? 0), z, { k: o.k, a: o.a, sx: dir < 0 ? -1 : 1, rot: o.rot || (dir < 0 ? 1e-9 : 0) }); }; if (put_) put_(o.zPut ?? z, f); else f(); }

/* =====================================================================
   MATERIALES DEL TABIQUE (por píxel, a 4 cm por píxel; la veta es enorme: aquí la madera es paisaje)
   ===================================================================== */
/* madera de pino en bruto: u a lo ancho, v a lo largo de la veta (cm) → 0…1 */
function tabMaderaPixSK(u, v, sem = 0) { let val = .52 + .17 * Math.sin((u + N2(v * .004 + sem * 3, u * .02 + sem) * 70) * .13) + N2(u * .3 + sem, v * .012) * .1 + N2(u * .05, v * .05 + sem) * .06;
  const c = Math.floor(v / 520), uc = (hsh(c, sem + 3) - .5) * 90, vc = (c + .3 + hsh(c, sem + 5) * .4) * 520, d = Math.hypot(u - uc, (v - vc) * .5); if (hsh(c, sem + 8) > .45 && d < 30) val += -.34 * (1 - d / 30) + Math.sin(d * .8) * .07; return val; }
const tabSubeSK = Y => Math.pow(clamp((Y - 420) / 1000), 1.15) * .93;      /* lo que se come la negrura de arriba a Y cm de alto */
function tabDentroPintaSK() {
  if (TAB_SK.dentro) return TAB_SK.dentro; const Q = TAB_DENTRO_SK, P = Q.P, cm = 4, M = TAB_MAD_SK, NEG = [7, 6, 10];
  /* LA PIEL (el revés de la pared): listones clavados con el yeso rebosando entre ellos. Tres variantes: 0 entera · 1 con UNA RENDIJA (por donde
     entra la luz) · 2 con un listón roto */
  const piel = v => decPixSK(P / cm, Q.TOP / cm, (x, y) => { const X = x * cm + 2, Y = Q.TOP - y * cm - 2, LA = 118, row = Math.floor(Y / LA), yy = Y - row * LA; let c;
    const rend = v === 1 && row === Q.RENDIJA[2] && X > Q.RENDIJA[0] - 80 && X < Q.RENDIJA[0] + 80 && yy > 30 && yy < 78 - Math.abs(X - Q.RENDIJA[0]) * .3, roto = v === 2 && row === 3 && X > 150 + hsh(Math.floor(yy / 8), 2) * 30 && X < 290 - hsh(Math.floor(yy / 8), 5) * 40;
    if (rend) return [255, 246, 226]; if (roto && yy < 96) return [10, 8, 10];
    if (yy < 96) { const junta = Math.abs(X - 80 - hsh(row, 9) * 480) < 3, clavo = Math.hypot(((X + 30) % (P / 2)) - 30, yy - 48) < 6; if (clavo) return [36, 32, 38];
      c = mixc(decRampaSK(M, .3 + hsh(row, v) * .1 + N2(X * .012 + row * 7, yy * .07) * .16 - (yy < 6 ? .12 : 0) + (yy > 89 ? .1 : 0) - (junta ? .2 : 0), x, y), [84, 76, 74], .3); if (yy < 16 && N2(X * .045 + row * 3 + 9, row) > .28) c = decRampaSK(TAB_YESO_SK, .62 - yy * .012, x, y); }
    else { const k = N2(X * .034 + row * 3, row * 1.7); c = k > -.2 ? decRampaSK(TAB_YESO_SK, .46 + k * .5 + (yy - 96) / 22 * .22, x, y) : [14, 10, 12]; }
    if (Y < 40) c = mixc(c, [150, 138, 124], .3 * (1 - Y / 40)); return mixc(c, NEG, tabSubeSK(Y)); });
  /* EL MONTANTE (150 de cara): pino en bruto, con la marca del carpintero a lápiz */
  const mont = decPixSK(Q.MONT / cm, Q.TOP / cm, (x, y) => { const X = x * cm + 2, Y = Q.TOP - y * cm - 2; return mixc(decRampaSK(M, tabMaderaPixSK(X - Q.MONT / 2, Y, 1) + (X < 6 ? .12 : 0) - (X > Q.MONT - 8 ? .16 : 0), x, y), NEG, tabSubeSK(Y)); });
  { const g = mont.getContext('2d'), y0 = (Q.TOP - 470) / cm; g.strokeStyle = 'rgba(40,36,44,.75)'; g.lineWidth = 1; g.beginPath(); g.moveTo(8, y0); g.lineTo(28, y0 + 22); g.moveTo(28, y0); g.lineTo(8, y0 + 22); g.moveTo(6, y0 + 34); g.lineTo(31, y0 + 34); g.moveTo(25, y0 + 30); g.lineTo(31, y0 + 34); g.lineTo(25, y0 + 38); g.stroke(); }
  /* EL TRAVESAÑO (490 × 92), con polvo encima */
  const trav = decPixSK((P - Q.MONT) / cm, 23, (x, y) => { const c = decRampaSK(M, tabMaderaPixSK(y * cm - 46, x * cm, 2) - .06 - (y > 20 ? .2 : 0), x, y); return y < 2 ? mixc(c, [206, 198, 188], .55) : c; });
  /* EL SUELO (la solera: un tablón como una plaza): P de ancho (se repite), de z −200 a 1900. La veta corre a lo largo de x; migas de yeso, serrín,
     y de vez en cuando la cabeza de un clavo como una tapa de alcantarilla */
  const z0 = Q.SUELO[0], z1 = Q.SUELO[1], pixS = (X, Z, x, y) => { let v = tabMaderaPixSK(Z - 700, X + 3000, 3) * .8 - .02 - (Math.abs(Z - 590) < 5 ? .22 : 0) + FBM(X * .004, Z * .004) * .12;
    const dn = Math.hypot(((X + 4000) % P) - 320, Z - 300 - 600 * Math.floor((Z - 300) / 600) - 240); if (dn < 20) return dn < 16 ? decRampaSK(TAB_ACERO_SK, .3 + (dn < 5 ? .2 : 0) - (X % 9 < 2 ? .1 : 0), x, y) : [22, 16, 14];
    let c = decRampaSK(M, v, x, y); const polvo = clamp(.16 + FBM(X * .007 + 9, Z * .007) * .5); c = mixc(c, [168, 158, 148], polvo * .5); if (hsh(Math.floor(X / 9), Math.floor(Z / 9)) > .985) c = decRampaSK(TAB_YESO_SK, .7 + hsh(X, Z) * .3, x, y); return c; };
  const suelo = decPixSK(P / cm, (z1 - z0) / cm, (x, y) => { const X = x * cm + 2, Z = z1 - y * cm - 2, u = X / P; return mixc(pixS(X, Z, x, y), pixS(X - P, Z, x, y), u); });
  /* la telaraña (de rincón), el aislante (una nube de lana) y la boca roída de un agujero */
  const tela = decLienzoSK(96, 96, g => { g.strokeStyle = 'rgba(226,220,214,.55)'; g.lineWidth = 1; for (let i = 0; i <= 6; i++) { const an = i / 6 * PI / 2; g.beginPath(); g.moveTo(1, 1); g.lineTo(1 + Math.cos(an) * 93, 1 + Math.sin(an) * 93); g.stroke(); } for (let r = 14; r < 92; r += 9 + (r % 3) * 3) { g.beginPath(); for (let i = 0; i <= 6; i++) { const an = i / 6 * PI / 2, rr = r * (i % 2 ? .88 : 1); i ? g.lineTo(1 + Math.cos(an) * rr, 1 + Math.sin(an) * rr) : g.moveTo(1 + Math.cos(an) * rr, 1 + Math.sin(an) * rr); } g.stroke(); } });
  const nube = decLienzoSK(120, 56, g => { const r = mulberry32(31); for (let i = 0; i < 26; i++) { const x = 16 + r() * 88, y = 14 + r() * 26, rr = 10 + r() * 14, gr = g.createRadialGradient(x, y - 3, 0, x, y, rr), c = r() > .5 ? '226,196,190' : '206,180,184'; gr.addColorStop(0, `rgba(${c},.9)`); gr.addColorStop(.7, `rgba(${c},.55)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(0, 0, 120, 56); } });
  const A = { piel: [0, 1, 2].map(v => decTexSK(piel(v), cm)), mont: decTexSK(mont, cm), trav: decTexSK(trav, cm), suelo: decTexSK(suelo, cm), tela, nube, z0, z1 };
  /* para la vista 'nave': el suelo con la veta hacia el fondo (girado un cuarto de vuelta y recortado al ancho del hueco) y la piel de cuatro tramos */
  A.sueloN = decTexSK(decLienzoSK(Q.ANCHO / cm, P / cm, (g, w, h) => { g.translate(-(700 - z0 - Q.ANCHO / 2) / cm, h); g.rotate(-PI / 2); g.drawImage(suelo, 0, 0); }), cm);
  A.pielN = decTexSK(decLienzoSK(P * 4 / cm, Q.TOP / cm, g => { [0, 1, 0, 2].forEach((v, i) => g.drawImage(A.piel[v].c, i * P / cm, 0)); }), cm);
  return (TAB_SK.dentro = A);
}
/* =====================================================================
   1 · DETRÁS DE LA PARED (tabDentroSK): el hueco del tabique. Estrecho (560) y altísimo (se pinta hasta 1500 y arriba se lo come la negrura).
   Todo se repite cada TRAMO (P = 640 cm, de montante a montante) y la decoración, cada 6 tramos (3840): sirve para un travelling sin fin.
   · VISTA 'lado' (de serie): el hueco corre A LO ANCHO (x) y la cámara mira a través (está «dentro» de la piel de delante, que no se pinta).
     PLANTA: la piel del fondo en z 860; delante de ella, un MONTANTE cada 640 (x = 640·r, 150 de cara, sobresale hasta z 750) y, entre montante y
       montante, un TRAVESAÑO a 640 de alto (cada 3 tramos, otro a 1180). El suelo (la solera) de z 300 a 860: LA GENTE VA POR z 430…730
       (D.carril: [480, 590, 700]). En primer término, los montantes de la piel de delante (x = 640·r + 320, z 330): pasan oscuros por delante
       de todo (o.postes: false los quita). Cables de tela que cuelgan de tramo en tramo (a 380 y 470 de alto), telarañas, nubes de aislante arriba.
     LA LUZ entra por RENDIJAS del fondo (en los tramos r con r mod 3 = 1, a 880 de alto, x = 640·r + 430): un haz de polvo que cae al suelo en
       (640·r + 170, 560) (D.haces) y su charco. o.dia la tiñe (azul de luna · ámbar de lámpara).
     LOS AGUJEROS (roídos, en arco, 250 × 290, en la piel del fondo, con la luz de fuera): o.entrada: x (el del rodapié; de serie 0; null: ninguno)
       y o.salida: x (el del rellano; de serie ninguno). Se entra y se sale por (x, 850) (D.entrada, D.salida).
     COSAS PERDIDAS por el suelo, una por tramo (o.cosas: false las quita): un botón apoyado en un montante (un escudo), un alfiler, una cerilla,
       un dedal (un pozo), una aguja con su hilo, una ficha de dominó. D.tramo(r) → { x0, x1, montante (x), poste (x), haz ([x, z] | null), cosa }.
   · VISTA 'nave' (o.vista: 'nave'): el MISMO hueco mirando a lo largo (z): las dos pieles en x ±280, pilastras cada 640 (z = 640·k) con sus
     travesaños cruzando por arriba como arcos, los haces cruzando de la pared izquierda al suelo, y al fondo, negro (o.fondo: [r, g, b] le da un
     resplandor). La gente va por x −150…150 (D.carril: [−110, 0, 110]), cualquier z. Para la persecución de frente: el Ratón lo llena entero
     (el hueco mide 560 de ancho: D.ancho).
   o: { vista, dia (0), luz (1: fuerza de los haces), entrada, salida, postes, cosas, motas (1), fondo, items, post, tono }
   D: { fin, luz, luzSK, altoSK → 0, opcSK, vista, P (640), bucle (3840), ancho (560), carril, entrada [x, z], salida [x, z], haces [{x, z, r}],
        tramo(r), camino(s) → [x, z] (s cm desde la entrada; un vaivén suave por el carril del medio) }
   ===================================================================== */
const TAB_DENTRO_SK = { P: 640, BUCLE: 3840, ANCHO: 560, ZN: 300, ZF: 860, ZM: 750, TOP: 1500, MONT: 150, TRAV: [640, 1180], RENDIJA: [430, 880, 7], HAZ: [170, 560], SUELO: [-200, 1900], CARRIL: [480, 590, 700], AGUJERO: { ancho: 250, alto: 290 } };
const TAB_COSAS_SK = ['boton', 'alfiler', null, 'dedal', 'cerilla', 'ficha'];
/* la boca de un agujero roído en una pared de frente (z): el arco mordido, la luz de fuera y lo que entra */
function tabAgujeroSK(put_, t, x, z, dia, o = {}) { const Wd = o.ancho ?? 250, Hh = o.alto ?? 290, col = tabLuzColSK(dia), k = o.k ?? 1, pts = [], n = 16;
  for (let i = 0; i <= n; i++) { const an = PI - i / n * PI, rr = 1 + (hsh(i, x * .01 + 3) - .5) * .22 + (i % 2 ? .06 : -.03); pts.push([x + Math.cos(an) * Wd / 2 * rr, -Math.sin(an) * Hh * rr - (i === 0 || i === n ? 0 : 6), z]); }
  put_(z - .6, () => { if (z - CAM.z < 30) return; decPolySK(pts.map(p => [x + (p[0] - x) * 1.1, p[1] * 1.07, z]), 'rgb(22,16,14)'); const P_ = decPolySK(pts, cssc(mixc([30, 24, 28], col, .82 * k)));
    if (P_) { ctx.save(); ctx.clip(P_); const a = PJ(x - Wd, 0, z), b = PJ(x + Wd, -Hh * .34, z); ctx.fillStyle = cssc(mixc([20, 16, 20], col, .4 * k)); ctx.fillRect(a[0], b[1], b[0] - a[0], a[1] - b[1]); ctx.restore(); }
    tabGloSK(x, -Hh * .5, z, Wd * 1.5, col, .5 * k); });
  put_(z - 60, () => decCharcoSK(x, 0, z - 150, Wd * 1.15, col, .5 * k)); }
function tabDentroSK(put_, t, o = {}) {
  const Q = TAB_DENTRO_SK, A = tabDentroPintaSK(), P = Q.P, dia = clamp(o.dia ?? 0), LC = tabLuzColSK(dia), kL = (o.luz ?? 1) * lerp(.8, 1, dia), nave = o.vista === 'nave', K = FOC * CAM.zoom, v6 = r => ((r % 6) + 6) % 6, haces = [];
  const ent = o.entrada === undefined ? 0 : o.entrada, sal = o.salida ?? null, cable = (pa, pb, pc, w, c1, c2) => { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.quadraticCurveTo(pc[0], pc[1], pb[0], pb[1]); ctx.strokeStyle = c1; ctx.lineWidth = w; ctx.stroke(); ctx.strokeStyle = c2; ctx.lineWidth = Math.max(.5 / U, w * .3); ctx.translate(0, -w * .25); ctx.stroke(); ctx.translate(0, w * .25); };
  lightsBegin(); T0(); fill(o.fondo && nave ? cssc(mixc([7, 6, 10], o.fondo, .5)) : 'rgb(7,6,10)');
  let luz, D;
  if (!nave) {
    almSueloSK(A.suelo, P, A.z0, A.z1);
    const sF = K / Math.max(60, Q.ZF - CAM.z), r0 = Math.floor((CAM.x + (-SW / 2 - CAM.tx) / sF) / P) - 1, r1 = Math.ceil((CAM.x + (SW / 2 - CAM.tx) / sF) / P);
    for (let r = r0; r <= r1; r++) { const x0 = r * P, v = v6(r), rend = v % 3 === 1, hx = x0 + Q.HAZ[0];
      put_(Q.ZF + 2, () => decNitSK(() => vplane(A.piel[v % 3], [x0, Q.ZF], [x0 + P, Q.ZF], -Q.TOP, 0)));
      /* la rendija: el resplandor, el haz y su charco */
      if (rend && kL > .01) { haces.push({ x: hx, z: Q.HAZ[1], r: 150 }); put_(Q.ZF + 1, () => tabGloSK(x0 + Q.RENDIJA[0], -Q.RENDIJA[1], Q.ZF, 190, LC, .6 * kL));
        put_(Q.ZM - 8, () => { tabHazSK(t, [x0 + Q.RENDIJA[0], -Q.RENDIJA[1], Q.ZF - 4], [hx, 0, Q.HAZ[1]], 190, dia, .85 * kL, r); decCharcoSK(hx, 0, Q.HAZ[1], 190, LC, .42 * kL); }); }
      /* el montante del fondo: la cara, el costado que se vea, el travesaño y su sombra */
      put_(Q.ZF - .5, () => { const xa = x0 - Q.MONT / 2, xb = x0 + Q.MONT / 2; for (const [vis, xs, c] of [[CAM.x < xa, xa, 'rgb(64,46,32)'], [CAM.x > xb, xb, 'rgb(30,22,18)']]) if (vis) { decPolySK([[xs, -Q.TOP, Q.ZF], [xs, -Q.TOP, Q.ZM], [xs, 0, Q.ZM], [xs, 0, Q.ZF]], c); const a = PJ(xs, -Q.TOP, Q.ZF), b = PJ(xs, -520, Q.ZM), g = ctx.createLinearGradient(0, a[1], 0, b[1]); }
        if (CAM.y > -Q.TRAV[0]) decPolySK([[xb, -Q.TRAV[0], Q.ZM], [x0 + P - Q.MONT / 2, -Q.TRAV[0], Q.ZM], [x0 + P - Q.MONT / 2, -Q.TRAV[0], Q.ZF], [xb, -Q.TRAV[0], Q.ZF]], 'rgb(18,13,12)'); });
      put_(Q.ZM, () => decNitSK(() => { vplane(A.mont, [x0 - Q.MONT / 2, Q.ZM], [x0 + Q.MONT / 2, Q.ZM], -Q.TOP, 0); vplane(A.trav, [x0 + Q.MONT / 2, Q.ZM], [x0 + P - Q.MONT / 2, Q.ZM], -Q.TRAV[0] - 92, -Q.TRAV[0]);
        if (v % 3 === 0) { ctx.globalAlpha = .32; vplane(A.trav, [x0 + Q.MONT / 2, Q.ZM], [x0 + P - Q.MONT / 2, Q.ZM], -Q.TRAV[1] - 92, -Q.TRAV[1]); ctx.globalAlpha = 1; } }));
      /* los cables, la telaraña y el aislante */
      put_(Q.ZF - 4, () => { const s = PS(Q.ZF - 6), xa = x0 + Q.MONT / 2 - 4, xb = x0 + P - Q.MONT / 2 + 4; ctx.save();
        cable(PJ(xa, -470, Q.ZF - 6), PJ(xb, -470, Q.ZF - 6), PJ(x0 + P / 2, -470 + 96 + Math.sin(t * .5 + r) * 3, Q.ZF - 6), Math.max(1 / U, 13 * s), 'rgb(20,18,22)', 'rgb(72,66,74)');
        cable(PJ(xa, -380, Q.ZF - 6), PJ(xb, -380, Q.ZF - 6), PJ(x0 + P / 2 + 30, -380 + 150 + Math.sin(t * .4 + r * 2) * 4, Q.ZF - 6), Math.max(1 / U, 10 * s), 'rgb(74,30,26)', 'rgb(150,70,56)'); ctx.restore();
        const p = PJ(x0 + Q.MONT / 2, -Q.TRAV[0], Q.ZM), w = 250 * PS(Q.ZM); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.globalAlpha = .7; if (v !== 2) ctx.drawImage(A.tela, p[0], p[1], w, w * .9); if (v === 4 || v === 1) { const q = PJ(x0 + P - Q.MONT / 2, -Q.TRAV[0], Q.ZM); ctx.translate(q[0], q[1]); ctx.scale(-1, 1); ctx.drawImage(A.tela, 0, 0, w * .7, w * .8); } ctx.restore(); });
      put_(Q.ZF - 30, () => { const s = PS(Q.ZF - 30); ctx.save(); ctx.imageSmoothingEnabled = true; for (let j = 0; j < 2; j++) { const p = PJ(x0 + 120 + j * 300 + hsh(v, j) * 60, -1010 - j * 190 - hsh(v, j + 4) * 80 + Math.sin(t * .3 + r + j) * 5, Q.ZF - 30), w = (430 + hsh(v, j + 7) * 160) * s; ctx.globalAlpha = .5 - j * .2; ctx.drawImage(A.nube, p[0] - w / 2, p[1] - w * .24, w, w * .48); } ctx.restore(); });
      /* la cosa perdida del tramo */
      if (o.cosas !== false) { const c = TAB_COSAS_SK[v], cx = x0 + 250 + hsh(v, 3) * 120; if (c === 'boton') tabBotonSK(put_, x0 + 104, 0, Q.ZM - 6, { ci: (r * 7 + 3) % 10, k: 1.7, giro: .16 }); else if (c === 'dedal') tabCosaPonSK(put_, c, x0 + 260, 0, 716); else if (c === 'ficha') tabCosaPonSK(put_, c, x0 + 400, 0, 736, { rot: .2 }); else if (c) tabCosaPonSK(put_, c, cx, 4, 712, { rot: (hsh(v, 9) - .5) * .3 }); }
      /* el montante de delante: pasa oscuro por delante de todo */
      if (o.postes !== false) put_(Q.ZN + 30, () => { const xp = x0 + P / 2, a = PJ(xp - 52, -Q.TOP - 300, Q.ZN + 30), b = PJ(xp + 52, 20, Q.ZN + 30); if (b[0] < -SW / 2 || a[0] > SW / 2) return; ctx.fillStyle = 'rgb(9,7,9)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = cssc(mixc([9, 7, 9], LC, .22)); ctx.fillRect(a[0], a[1], (b[0] - a[0]) * .1, b[1] - a[1]); ctx.fillStyle = cssc(mixc([9, 7, 9], [120, 86, 60], .25)); ctx.fillRect(b[0] - (b[0] - a[0]) * .08, a[1], (b[0] - a[0]) * .08, b[1] - a[1]); });
    }
    if (ent != null) tabAgujeroSK(put_, t, ent, Q.ZF, dia, Q.AGUJERO); if (sal != null) tabAgujeroSK(put_, t, sal, Q.ZF, dia, { ...Q.AGUJERO, k: 1.15 });
    if ((o.motas ?? 1) > 0) tabMotasSK(put_, t, { ax: 2600, y0: -980, y1: -6, z0: 400, z1: 850 }, { n: Math.round(96 * (o.motas ?? 1)), col: mixc(LC, [255, 255, 255], .3), haces });
    luz = (x, y, z) => { let k = .2; for (const h of haces) k = Math.max(k, .95 * kL * Math.exp(-Math.pow(Math.hypot(x - h.x, z - h.z) / 210, 2))); for (const a of [ent, sal]) if (a != null) k = Math.max(k, .8 * Math.exp(-Math.pow(Math.hypot(x - a, (z - 760) * .7) / 240, 2))); return { k, col: LC }; };
    D = { carril: Q.CARRIL, entrada: ent != null ? [ent, Q.ZF - 10] : null, salida: sal != null ? [sal, Q.ZF - 10] : null, camino: s => [(ent ?? 0) + 120 + s, 590 + 70 * Math.sin(s / 380)],
      tramo: r => ({ x0: r * P, x1: r * P + P, montante: r * P, poste: r * P + P / 2, haz: v6(r) % 3 === 1 ? [r * P + Q.HAZ[0], Q.HAZ[1]] : null, cosa: TAB_COSAS_SK[v6(r)] }) };
  } else {
    const X = Q.ANCHO / 2, k0 = Math.floor((CAM.z + 14) / P), nK = 8, far = (k0 + nK) * P;
    if (o.fondo) tabGloSK(CAM.x * .2, CAM.y - 40, far, 700, o.fondo, .8);
    decNitSK(() => { for (let k = k0; k < k0 + nK; k++) negPlanoSK(A.sueloN, { x0: -X, x1: X, z0: k * P, z1: (k + 1) * P }, 0, 10); });
    for (let j = Math.floor(k0 / 4); j <= Math.floor((k0 + nK) / 4); j++) put_((j + 1) * P * 4 + 5, () => { decParedSK(A.pielN, -X, j * P * 4, (j + 1) * P * 4, -Q.TOP, 0, 1, { lejos: nK * P }); decParedSK(A.pielN, X, j * P * 4, (j + 1) * P * 4, -Q.TOP, 0, -1, { lejos: nK * P }); });
    for (let k = k0 + nK; k >= k0; k--) { const z = k * P, v = v6(k), d = clamp((z - CAM.z) / (nK * P)), osc = Math.pow(d, 1.5) * .9, xi = X - 110, rend = v % 3 === 1;
      /* el velo: la negrura que se come el fondo */
      put_(z + P * .5, () => { ctx.fillStyle = `rgba(7,6,10,${.2 + .1 * d})`; ctx.fillRect(-SW / 2 - 2, -520, SW + 4, 1040); });
      if (z - CAM.z < 20) continue;
      /* las pilastras (cara y costado), el travesaño que cruza y su cara de abajo */
      put_(z + 111, () => { for (const sg of [-1, 1]) decPolySK([[sg * xi, -Q.TOP, z], [sg * xi, -Q.TOP, z + 110], [sg * xi, 0, z + 110], [sg * xi, 0, z]], sg < 0 ? 'rgb(52,38,28)' : 'rgb(26,19,16)');
        for (const al of Q.TRAV) if (CAM.y > -al) decPolySK([[-xi, -al, z], [xi, -al, z], [xi, -al, z + 110], [-xi, -al, z + 110]], 'rgb(15,11,11)'); });
      put_(z, () => { decNitSK(() => { vplane(A.mont, [-X, z], [-xi, z], -Q.TOP, 0, { u1: .73 }); vplane(A.mont, [xi, z], [X, z], -Q.TOP, 0, { u0: .27 }); for (const al of Q.TRAV) vplane(A.trav, [-xi, z], [xi, z], -al - 92, -al); });
        const s = PS(z), p = PJ(-xi, -Q.TRAV[0], z), w = 230 * s; ctx.save(); ctx.imageSmoothingEnabled = true; ctx.globalAlpha = .7; if (v !== 2) ctx.drawImage(A.tela, p[0], p[1], w, w * .9); if (v % 2) { const q = PJ(xi, -Q.TRAV[0], z); ctx.translate(q[0], q[1]); ctx.scale(-1, 1); ctx.drawImage(A.tela, 0, 0, w * .8, w * .8); } ctx.restore();
        if (osc > .02) { const a = PJ(-X, -Q.TOP, z), b = PJ(X, 0, z); ctx.fillStyle = `rgba(7,6,10,${osc * .6})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } });
      /* los cables, de pilastra en pilastra, por las dos paredes */
      put_(z + 20, () => { ctx.save(); for (const sg of [-1, 1]) { const xx = sg * (X - 8); cable(PJ(xx, -470, z + 108), PJ(xx, -470, z + P), PJ(xx, -470 + 100, z + P * .5), Math.max(1 / U, 13 * PS(z + P * .5)), 'rgb(20,18,22)', 'rgb(72,66,74)'); if (sg < 0) cable(PJ(xx, -380, z + 108), PJ(xx, -380, z + P), PJ(xx, -380 + 150, z + P * .55), Math.max(1 / U, 10 * PS(z + P * .5)), 'rgb(74,30,26)', 'rgb(150,70,56)'); } ctx.restore();
        ctx.save(); ctx.imageSmoothingEnabled = true; const pn = PJ((hsh(v, 2) - .5) * 200, -1320 - hsh(v, 5) * 120 + Math.sin(t * .3 + k) * 5, z + 300), wn = 560 * PS(z + 300); ctx.globalAlpha = .45 * (1 - osc); ctx.drawImage(A.nube, pn[0] - wn / 2, pn[1] - wn * .24, wn, wn * .48); ctx.restore(); });
      /* el haz que cruza desde la rendija de la pared izquierda */
      if (rend && kL > .01) { const zh = z + 330; haces.push({ x: 90, z: zh, r: 150 }); put_(zh, () => { tabGloSK(-X + 4, -Q.RENDIJA[1], zh, 150, LC, .55 * kL * (1 - osc)); tabHazSK(t, [-X + 6, -Q.RENDIJA[1], zh], [90, 0, zh], 150, dia, .5 * kL * (1 - osc * .8), k); decCharcoSK(90, 0, zh, 180, LC, .4 * kL * (1 - osc)); }); }
      if (o.cosas !== false && z - CAM.z > 200) { const c = TAB_COSAS_SK[v]; if (c === 'boton') tabBotonSK(put_, -xi + 46, 0, z - 8, { ci: (k * 7 + 3) % 10, k: 1.7, giro: -.2 }); else if (c === 'dedal') tabCosaPonSK(put_, c, 200, 0, z + 380); else if (c === 'cerilla' || c === 'alfiler') tabCosaPonSK(put_, c, -150, 4, z + 250, { rot: -.5, k: .8 }); }
    }
    if ((o.motas ?? 1) > 0) tabMotasSK(put_, t, { ax: Q.ANCHO - 40, y0: -980, y1: -6, z0: 0, z1: 2600 }, { n: Math.round(90 * (o.motas ?? 1)), col: mixc(LC, [255, 255, 255], .3), haces, eje: 'z' });
    luz = (x, y, z) => { let k = .2; for (const h of haces) k = Math.max(k, .95 * kL * Math.exp(-Math.pow(Math.hypot(x - h.x, z - h.z) / 230, 2))); return { k, col: LC }; };
    D = { carril: [-110, 0, 110], entrada: null, salida: null, camino: s => [70 * Math.sin(s / 380), s], tramo: k => ({ z0: k * P, z1: k * P + P, pilastra: k * P, haz: v6(k) % 3 === 1 ? [90, k * P + 330] : null, cosa: TAB_COSAS_SK[v6(k)] }) };
  }
  const fin = decCierreSK(o, { tono: mixc([214, 222, 255], [255, 232, 204], dia), vig: .95 });
  Object.assign(D, { fin, luz, altoSK: () => 0, vista: nave ? 'nave' : 'lado', P, bucle: Q.BUCLE, ancho: Q.ANCHO, haces, dia });
  D.opcSK = (x, z, ex) => { const L = luz(x, -80, z); return { y: 0, luz: clamp(.42 + L.k * .58), borde: { col: mixc(LC, [255, 255, 255], .25), a: .25 + L.k * .45, lado: 'arriba' }, sombraCol: '5,4,8', sombraA: .45, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   2 · EL TESORO DEL RATÓN (tabTesoroSK): donde acaba lo que se pierde. Un tramo ancho del tabique con UNA MONTAÑA de cosas perdidas apoyada en la
   piel del fondo, que brilla como el tesoro de un dragón: botones de todos los colores, monedas, dedales, lápices mordidos, un dado, piezas de
   puzle, un zapato de muñeca, un pendiente, una ficha de dominó y, delante, UN BRAZO DE PORCELANA (hueco) que asoma. Un haz de polvo cae sobre la cima.
   PLANTA (cm): la piel del fondo en z 1650 (montantes cada 640, x = 640·r). LA MONTAÑA: centro (0, 1250), 1500 de radio a lo ancho y 560 hacia
     la cámara (su pie llega a z 690 y a x ±1500); 560 DE ALTO EN LA CIMA, que es una meseta (|x| < 520, z 1020…1480). D.altoSK(x, z) da el alto
     en cualquier punto: los personajes SUBEN por ella con opcSK (lo pintado son siete cortes en z 1520, 1400, 1270, 1140, 1010, 890 y 780; quien
     esté entre dos cortes queda tapado por los de delante, como debe).
   LAS ANCLAS (D): cepo [0, 560, 1200] (el centro de la tabla del cepo, en la meseta; la Llave va encima, tumbada, con la ANILLA a la izquierda:
     anilla [−170, 596, 1200]) · raton { x: 0, alto: 560, z: 1290, ancho: 1000 } (enroscado alrededor del cepo: su centro; la cabeza a la
     izquierda, ojo [−400, 660, 1240]) · pliego [430, 560, 1100] (donde se sienta, en el borde de la meseta, lleno de botones) · camino (por
     donde suben de puntillas, por la ladera izquierda: [[x, z]…], el alto con altoSK) · engancha [−640, 1140] (desde donde SKI engancha la
     anilla con Ganga: a 470 cm) · llegan [−1750, 620] · suelo { ski, brusca, pliego } (al pie, mirando la montaña) · brazo [560, 130, 716] (el
     de porcelana) · orden [−260, 0, 630] (el centro de los botones ordenados) · cosas { lapiz, dado, dedal, zapato… : [x, alto, z] }
   o: { dia (0), luz (1: el haz de la cima), brillo (1: los destellos), respira (true: los botones de alrededor del Ratón suben y bajan con
        tabRespiraSK(t); o un número 0…1: la respiración del Ratón, si la lleva él; false: quietos), ordenado (0…1: 48 botones sueltos del pie
        de la montaña saltan a su sitio, en seis filas por colores), motas (1), items, post, tono }
   D: { fin, luz, luzSK, altoSK, opcSK, respira (0…1 ahora), y las anclas }
   ===================================================================== */
const TAB_TESORO_SK = { ZF: 1650, ZM: 1540, C: [0, 1250], RX: 1500, RZ: 560, ALTO: 640, CIMA: 560, CORTES: [1520, 1400, 1270, 1140, 1010, 890, 780], CEPO: [0, 560, 1200], ANILLA: [-170, 596, 1200], RATON: { x: 0, alto: 560, z: 1290, ancho: 1000 }, OJO: [-400, 660, 1240],
  PLIEGO: [430, 560, 1100], CAMINO: [[-1500, 760], [-1150, 900], [-900, 1010], [-700, 1080], [-560, 1120]], ENGANCHA: [-640, 1140], LLEGAN: [-1750, 620], SUELO: { ski: [-700, 600], brusca: [-980, 560], pliego: [-480, 640] }, BRAZO: [560, 130, 716], ORDEN: [-260, 0, 630], HAZ: [[-520, 1290], [0, 560, 1230]],
  COSAS: { lapiz: [-880, 420, 1400], dado: [700, 430, 1270], puzle2: [-420, 590, 1270], dedal: [-1040, 290, 1140], moneda: [960, 300, 1140], zapato: [800, 330, 1010], pendiente: [-340, 520, 1010], ficha: [-720, 380, 1010], puzle: [-150, 420, 890], aguja: [380, 400, 890], cerilla: [1010, 150, 890], alfiler: [-420, 230, 780] } };
const tabTesoroAltoSK = (x, z) => { const Q = TAB_TESORO_SK, r2 = Math.pow(x / Q.RX, 2) + Math.pow((z - Q.C[1]) / Q.RZ, 2); return r2 >= 1 ? 0 : Math.min(Q.CIMA, Q.ALTO * Math.pow(1 - r2, .72)); };
/* la respiración del Ratón dormido (0…1): coge aire en 1,5 s y lo suelta en 2,3 */
function tabRespiraSK(t) { const u = ((t % 3.8) + 3.8) % 3.8; return u < 1.5 ? sm(u / 1.5) : 1 - sm((u - 1.5) / 2.3); }
function tabTesoroPintaSK() {
  if (TAB_SK.tesoro) return TAB_SK.tesoro; const Q = TAB_TESORO_SK, cm = 3, N = 260, per = N * cm;
  /* el campo de botones (780 × 780 cm, se repite): dos capas de discos revueltos, alguno de canto, y de vez en cuando una moneda */
  const campo = decPixSK(N, N, (x, y) => { let best = null; const X = x * cm, Y = y * cm;
    for (let L = 0; L < 2; L++) { const cs = L ? 39 : 52, nc = per / cs, gx = Math.floor(X / cs), gy = Math.floor(Y / cs);
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const a = gx + i, b = gy + j, aw = ((a % nc) + nc) % nc, bw = ((b % nc) + nc) % nc, h = q => hsh(aw * 7.3 + L * 91, bw * 3.1 + q), sq = h(6) < .3 ? .42 : 1;
        const dx = (X - (a + .2 + h(1) * .6) * cs) / cm, dy = (Y - (b + .2 + h(2) * .6) * cs) / cm / sq, r = cs * (.38 + h(3) * .2) / cm; if (dx * dx + dy * dy > r * r) continue; const pr = h(4) + L * .5; if (best && best[0] > pr) continue; best = [pr, dx, dy, r, h(8) < .08 ? 10 : Math.floor(h(5) * 10), h(7)]; } }
    if (!best) return [22, 14, 16]; const ci = best[4]; return tabBotonPixSK(best[1], best[2], best[3], TAB_BOTON_SK[ci], ci === 10 ? 0 : best[5] < .5 ? 2 : 4); });
  const cd = campo.getContext('2d').getImageData(0, 0, N, N).data;
  const perfil = (X, i) => { const z = Q.CORTES[i], h = tabTesoroAltoSK(X, z); return h <= 0 ? 0 : h + (N2(X * .011 + i * 9, i * 3) * 26 + N2(X * .05, i) * 9) * clamp(h / 90) + 8; };
  const W_ = Math.round(Q.RX * 2 / cm) + 20, H_ = Math.round((Q.CIMA + 70) / cm), x0 = -Q.RX - 30;
  const cortes = Q.CORTES.map((z, i) => { const lejos = 1 - i / 6, c = decPixSK(W_, H_, (x, y) => { const X = x0 + x * cm, al = (H_ - y) * cm, p = perfil(X, i); if (al > p || p <= 0) return null; const d = p - al, k = ((Math.floor((al + i * 97) / cm) % N + N) % N * N + (Math.floor((X + 3000 + i * 173) / cm) % N + N) % N) * 4;
      let col = [cd[k], cd[k + 1], cd[k + 2]]; col = mixc(col, [255, 206, 110], .1); col = shc(col, (d < 5 ? .16 : 0) - .46 * Math.pow(clamp(d / 300), .8) - lejos * .2); return mixc(col, [26, 16, 14], lejos * .22); });
    /* las cosas grandes de este corte, medio enterradas */
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false; const pon = (nombre, X, al, rot, sx = 1) => { const S = tabCosaSK(nombre).c; g.save(); g.translate((X - x0) / cm, H_ - al / cm); g.rotate(rot); g.scale(sx, 1); g.drawImage(S, -S.width / 2, -S.height / 2); g.restore(); };
    const en = (n, rot, sx) => { const p = Q.COSAS[n]; if (p && p[2] === z) pon(n, p[0], p[1], rot, sx); };
    en('lapiz', -.62); en('dado', .2); en('puzle2', -.3); en('dedal', -.35); en('moneda', .3); en('zapato', .12, -1); en('pendiente', .5); en('ficha', -.5); en('puzle', .9); en('aguja', -.25); en('cerilla', .4); en('alfiler', -.7);
    if (i === 2) pon('moneda', 220, 548, 0); if (i === 4) { pon('moneda', -1100, 150, .4); pon('dedal', 1180, 96, .5); } if (i === 5) pon('ficha', 620, 240, 1.2); if (i === 6) { pon('moneda', 80, 150, 0); pon('cerilla', -900, 60, -.2); }
    return decSprSK(c, cm, .5); });
  return (TAB_SK.tesoro = { cortes, perfil, x0, alto: H_ * cm }); }
function tabTesoroSK(put_, t, o = {}) {
  const Q = TAB_TESORO_SK, A = tabDentroPintaSK(), T_ = tabTesoroPintaSK(), DQ = TAB_DENTRO_SK, P = DQ.P, dia = clamp(o.dia ?? 0), LC = tabLuzColSK(dia), kL = o.luz ?? 1, kB = o.brillo ?? 1, K = FOC * CAM.zoom, ORO = [255, 196, 84];
  const resp = o.respira === false ? 0 : typeof o.respira === 'number' ? clamp(o.respira) : tabRespiraSK(t), ord = clamp(o.ordenado ?? 0);
  lightsBegin(); T0(); fill('rgb(7,6,10)'); almSueloSK(A.suelo, P, A.z0, A.z1);
  /* la piel del fondo y sus montantes, con un travesaño alto y telarañas */
  const sF = K / Math.max(60, Q.ZF - CAM.z), r0 = Math.floor((CAM.x + (-SW / 2 - CAM.tx) / sF) / P) - 1, r1 = Math.ceil((CAM.x + (SW / 2 - CAM.tx) / sF) / P);
  for (let r = r0; r <= r1; r++) { const x0 = r * P, v = ((r % 6) + 6) % 6;
    put_(Q.ZF + 2, () => decNitSK(() => vplane(A.piel[r === -1 ? 1 : v % 3 === 1 ? 0 : v % 3], [x0, Q.ZF], [x0 + P, Q.ZF], -DQ.TOP, 0)));
    put_(Q.ZF - .5, () => { const xa = x0 - DQ.MONT / 2, xb = x0 + DQ.MONT / 2; for (const [vis, xs, c] of [[CAM.x < xa, xa, 'rgb(64,46,32)'], [CAM.x > xb, xb, 'rgb(30,22,18)']]) if (vis) decPolySK([[xs, -DQ.TOP, Q.ZF], [xs, -DQ.TOP, Q.ZM], [xs, 0, Q.ZM], [xs, 0, Q.ZF]], c); });
    put_(Q.ZM, () => { decNitSK(() => { vplane(A.mont, [x0 - DQ.MONT / 2, Q.ZM], [x0 + DQ.MONT / 2, Q.ZM], -DQ.TOP, 0); vplane(A.trav, [x0 + DQ.MONT / 2, Q.ZM], [x0 + P - DQ.MONT / 2, Q.ZM], -1010, -918); });
      const p = PJ(x0 + DQ.MONT / 2, -918, Q.ZM), w = 330 * PS(Q.ZM); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.globalAlpha = .6; ctx.drawImage(A.tela, p[0], p[1], w, w * .9); if (v % 2) { const q = PJ(x0 + P - DQ.MONT / 2, -918, Q.ZM); ctx.translate(q[0], q[1]); ctx.scale(-1, 1); ctx.drawImage(A.tela, 0, 0, w * .7, w * .8); } ctx.restore(); }); }
  /* el resplandor de oro detrás de la montaña, el haz que cae en la cima */
  put_(Q.ZM - 6, () => { tabGloSK(0, -360, Q.ZM - 6, 1500, ORO, .3 * kB * (.9 + .1 * Math.sin(t * .9)), .62); tabGloSK(Q.HAZ[0][0], -Q.HAZ[0][1], Q.ZF, 240, LC, .7 * kL); });
  put_(Q.CORTES[2] - 6, () => { tabHazSK(t, [Q.HAZ[0][0], -Q.HAZ[0][1], Q.ZF - 6], [Q.HAZ[1][0], -Q.HAZ[1][1], Q.HAZ[1][2]], 300, dia, .55 * kL, 3); tabGloSK(Q.HAZ[1][0], -Q.HAZ[1][1] - 30, Q.HAZ[1][2], 380, mixc(LC, ORO, .5), .3 * kL, .5); });
  /* la montaña: siete cortes, de atrás adelante, y los destellos de cada uno */
  Q.CORTES.forEach((z, i) => put_(z, () => { decBillSK(T_.cortes[i], 0, 0, z); if (kB > .01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const s = PS(z);
      for (let j = 0; j < 11; j++) { const h = q => hsh(i * 13 + j, q + 5), X = (h(1) - .5) * 2700, al = T_.perfil(X, i) - 10 - h(2) * 70; if (al < 16) continue; const tw = Math.pow(Math.max(0, Math.sin(t * (1.2 + h(3) * 2.2) + h(4) * 40)), 14) * kB; if (tw < .04) continue;
        const p = PJ(X, -al, z), L = (10 + 22 * h(5)) * tw * s, g2 = Math.max(1 / U, 2.2 * s); ctx.fillStyle = cssc(h(6) < .6 ? [255, 226, 150] : [255, 255, 255], tw); ctx.fillRect(p[0] - L, p[1] - g2 / 2, L * 2, g2); ctx.fillRect(p[0] - g2 / 2, p[1] - L, g2, L * 2); ctx.fillRect(p[0] - L * .3, p[1] - L * .3, L * .6, L * .6); }
      ctx.restore(); } }));
  /* los botones sueltos de alrededor del Ratón, que suben y bajan con su respiración */
  for (let b = 0; b < 3; b++) put_([1262, 1132, 1002][b], () => { for (let i = b; i < 33; i += 3) { const h = q => hsh(i + 2.2, q + 60), an = PI + (i + .5) / 33 * PI, x = Math.cos(an) * (500 + h(1) * 60), z = [1255, 1125, 995][b] + 0 * an, w = .4 + h(2) * .6, al = tabTesoroAltoSK(x, z - 14) + 14 + resp * 15 * w + Math.max(0, Math.sin(t * 2.1 + i)) * resp * (1 - resp) * 8;
      tabBotonDibSK(x + (x < 0 ? -1 : 1) * resp * 9 * w, al, z - 1, { ci: Math.floor(h(3) * 11), k: .9 + h(4) * .4, giro: PI / 2 + (h(5) - .5) * .5 + resp * (h(6) - .5) * .35, ap: .55 + h(7) * .3 }); } });
  /* el brazo de porcelana, delante */
  put_(Q.BRAZO[2], () => { const p = PJ(Q.BRAZO[0], 0, Q.BRAZO[2]), s = PS(Q.BRAZO[2]); ctx.fillStyle = 'rgba(6,4,8,.3)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 250 * s, 26 * s, 0, 0, TAU); ctx.fill(); decBillSK(tabCosaSK('brazo'), Q.BRAZO[0] - 40, 44, Q.BRAZO[2], { rot: -.04, px: 0, py: -126 }); tabBotonDibSK(Q.BRAZO[0] - 300, 0, Q.BRAZO[2] - 2, { ci: 3, tumbado: true }); tabBotonDibSK(Q.BRAZO[0] + 250, 0, Q.BRAZO[2] - 30, { ci: 7, tumbado: true, k: 1.2 }); });
  /* los botones por colores: del revoltijo del pie de la montaña a seis filas */
  { const CI = [0, 8, 3, 2, 1, 4]; for (let c = 0; c < 6; c++) put_(Q.ORDEN[2] - 110 + c * 44, () => { for (let j = 0; j < 8; j++) { const i = c * 8 + j, h = q => hsh(i + 9.1, q + 77), u = sm(clamp(ord * 1.7 - (h(4) * .7))), xs = -820 + h(1) * 1640, zs = 700 + h(2) * 70, xg = Q.ORDEN[0] - 259 + j * 74, zg = Q.ORDEN[2] - 110 + c * 44, x = lerp(xs, xg, u), z = lerp(zs, zg, u);
      tabBotonDibSK(x, lerp(tabTesoroAltoSK(xs, zs) + 6, 0, u) + Math.sin(u * PI) * 46, z, { ci: CI[c], tumbado: u < .02 || u > .98, giro: u * 9, ap: .3 + .5 * Math.abs(Math.sin(u * 14)), k: 1.05 }); } }); }
  if ((o.motas ?? 1) > 0) tabMotasSK(put_, t, { ax: 3600, y0: -1300, y1: -6, z0: 500, z1: 1600 }, { n: Math.round(110 * (o.motas ?? 1)), col: mixc(LC, [255, 240, 200], .4), haces: [{ x: -120, z: 1300, r: 330 }] });
  const fin = decCierreSK(o, { tono: mixc([226, 226, 250], [255, 232, 200], dia), vig: .9 });
  const luz = (x, y, z) => { const ko = .5 * Math.exp(-Math.pow(Math.hypot(x, (z - 1150) * 1.4) / 1500, 2)), kh = .9 * kL * Math.exp(-Math.pow(Math.hypot(x - Q.HAZ[1][0], z - Q.HAZ[1][2]) / 380, 2)) * clamp((-y) / 300); return kh > ko ? { k: Math.max(.22, kh), col: mixc(LC, ORO, .3) } : { k: Math.max(.22, ko), col: ORO }; };
  const D = { fin, luz, altoSK: tabTesoroAltoSK, respira: resp, dia, cepo: Q.CEPO, anilla: Q.ANILLA, raton: Q.RATON, ojo: Q.OJO, pliego: Q.PLIEGO, camino: Q.CAMINO, engancha: Q.ENGANCHA, llegan: Q.LLEGAN, suelo: Q.SUELO, brazo: Q.BRAZO, orden: Q.ORDEN, cosas: Q.COSAS };
  D.opcSK = (x, z, ex) => { const y = tabTesoroAltoSK(x, z), L = luz(x, -y - 80, z); return { y, luz: clamp(.46 + L.k * .54), borde: { col: mixc(L.col, [255, 255, 255], .2), a: .3 + L.k * .4, lado: 'arriba' }, sombraCol: '8,5,6', sombraA: y > 4 ? .3 : .45, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   3 · EL RELLANO (tabRellanoSK): a mitad de camino entre los dos pisos. Y GIRA: la casa entera es una caja de música.
   PLANTA (cm; la cámara mira a +z): el suelo de parqué va de x −1500 a 1500 y de z −500 a 1750; al fondo (z 1750) LA PARED de papel pintado de
     florecitas (cada flor mide media persona), con su rodapié (170 de alto) y un riel de cuadros a 1210.
     · EL AGUJERO por donde salen del tabique: roído en el rodapié, en x −1240 (230 × 270). Se sale por D.agujero = [−1240, 1730].
     · LA TIRA DE PAPEL que arranca Brusca: de x −940 a −460, de 70 a 1180 de alto. o.papel 0…1 la despega DE ABAJO ARRIBA (la tira va de la raja a
       la boca de Brusca, o.boca = [x, alto, z]; de serie [−800, 80, 1640]); de 1 a 2 se suelta y cae hecha un gurruño. Debajo, el yeso y LA PLACA
       DE LATÓN (400 × 530, de 110 a 640 de alto, centro x −700): «CUERDA GENERAL · Una llave para toda la casa», con LA CERRADURA del tamaño de
       una puerta (210 de alto: más que SKI). D.cerradura = [−700, 300, 1750] (el centro del ojo: ahí entra la Llave, a 300 de alto);
       D.suelo.gira = [−700, 1640] (SKI girándola). La placa es de K3: o.placaLz (un lienzo de 400 × 530 cm a cualquier resolución) sustituye a la mía.
     · A LA IZQUIERDA (x −1500) se acaba el suelo: el hueco de la escalera que baja. BARANDILLA DE PALILLOS con un LÁPIZ de pasamanos (a 330),
       dos CARRETES de hilo de pilastras y, entre ellos (z 640…900), LA ESCALA de cerillas por donde suben los soldados: D.escala [[x, alto, z]…].
     · A LA DERECHA (x 1500), el primer ESCALÓN del tramo que sube: una pared de 520 con su alfombra roja; arriba, la huella (D.escalon: cinco
       sitios en el borde, a 520 de alto) y otro escalón. Las muñecas bajan por UN LIBRO apoyado de rampa junto a la pared (de (1500, alto 520) a
       (780, alto 0), z 1440…1720): D.rampa [[x, alto, z]…]; D.altoSK(x, z) la sabe.
     · EL DISCO: centro (0, 900), radio 690. Es una rueda calada: el CUBO (radio 100: los dos jefes), el ARO DE DENTRO (radio 250…350: 6 parejas
       en r 300), el ARO DE FUERA (560…680: 13 parejas en r 620) y seis radios; cada pareja, en su platillo de latón con dos tornillos. Por lo
       calado se ve EL MECANISMO, 130 cm más abajo: delante, el CILINDRO CON PÚAS y EL PEINE; detrás, tres engranajes; a los lados, el barrilete
       del muelle y el volante; y todo alrededor, por la rendija del borde, la corona dentada que lo arrastra.
       o.mec 0…1: 0, el suelo está CERRADO (un medallón de marquetería: no se sospecha nada; se puede pisar entero) · 1, las tapas se han abierto
       y sube la luz dorada del mecanismo. De serie, 1 si o.giro no es 0. o.giro (rad): lo que ha girado el disco (y todo lo atornillado a él).
       tabParejasSK(giro, o) → las 20 parejas (ver abajo). Antes de girar, los ejércitos: D.filas.soldados / D.filas.munecas (20 sitios cada uno,
       [x, z, dir]; el primero es el del jefe: nariz con nariz en el centro).
   LA LUZ: o.dia 0 → de noche: azul, con el haz de la luna (la claraboya) sobre el disco · 1 → la lámpara encendida (el clic): ámbar.
   o: { giro (0), mec, dia (0), papel (0…2), boca, placaLz, luna (1), motas (1), items, post, tono }
   D: { fin, luz, luzSK, altoSK, opcSK, centro [x, z], radio, giro, mec, agujero, tira {x0, x1, alto0, alto1}, placa {x, z, ancho, alto0, alto1},
        cerradura, escala, escalon, rampa, filas {soldados, munecas}, jefes {coronel, marquesa}, suelo {ski, brusca, pliego, gira, monton},
        parejas (las de este cuadro) }
   ===================================================================== */
const TAB_RELLANO_SK = { X0: -1500, X1: 1500, Z0: -500, ZF: 1750, TOP: 1500, C: [0, 900], R: 690, HOYO: 734, MEC: 130, ANILLOS: [[620, 13], [300, 6], [0, 1]], PLATO: 54,
  AGUJERO: { x: -1240, ancho: 230, alto: 270 }, TIRA: { x0: -940, x1: -460, alto0: 70, alto1: 1180 }, PLACA: { x: -700, ancho: 400, alto0: 110, alto1: 640 }, CERRADURA: [-700, 300, 1750],
  ESCALON: { x: 1500, alto: 520, huella: 420 }, LIBRO: { x0: 780, x1: 1500, z0: 1440, z1: 1720, alto: 520 }, HUECO: [640, 900],
  SUELO: { ski: [-1000, 560], brusca: [-860, 1640], pliego: [-1160, 640], gira: [-700, 1640], monton: [-1000, 420] } };
const tabPlatoAngSK = (an, j) => j / TAB_RELLANO_SK.ANILLOS[an][1] * TAU + (an === 0 ? .2 : 0);
/* LAS PAREJAS: tabParejasSK(giro, o) → 20 × { i, anillo (0 fuera · 1 dentro · 2 el cubo), x, z (el centro de su platillo), ang, fi (lo que ha girado la
   pareja sobre sí misma), s: [x, z, dir] (el soldado), m: [x, z, dir] (la muñeca) }. Giran con el disco y, a la vez, cada pareja sobre su platillo
   (o.vals vueltas por vuelta del disco: de serie −2, como un planetario; o.sep 44: de cada uno al centro del platillo). La 19 es la del cubo:
   el Coronel y la Marquesa. dir es hacia dónde mira cada uno (al otro). Sirve también con el disco parado (giro 0). */
function tabParejasSK(giro = 0, o = {}) { const Q = TAB_RELLANO_SK, vals = o.vals ?? -2, sep = o.sep ?? 44, R = []; let i = 0;
  Q.ANILLOS.forEach(([r, n], an) => { for (let j = 0; j < n; j++, i++) { const a = tabPlatoAngSK(an, j) + giro, x = Q.C[0] + r * Math.cos(a), z = Q.C[1] + r * Math.sin(a), fi = i * 2.4 + giro * (an === 2 ? 2 : vals), dx = sep * Math.cos(fi), dz = sep * .8 * Math.sin(fi);
      R.push({ i, anillo: an, j, x, z, ang: a, fi, s: [x + dx, z + dz, dx > 0 ? -1 : 1], m: [x - dx, z - dz, dx > 0 ? 1 : -1] }); } }); return R; }
function tabFlorPixSK(lx, ly, v) { if (typeof domFlorPixSK === 'function') return domFlorPixSK(lx, ly, v); const r = Math.hypot(lx, ly), an = Math.atan2(ly, lx); if (r < 1.6) return [252, 226, 150]; if (r < 4.6 + 1.4 * Math.cos(5 * an)) return v < .5 ? [226, 138, 152] : [156, 182, 216]; if (Math.abs(lx) < .6 && ly > 4 && ly < 9) return [88, 124, 100]; return null; }
/* un engranaje visto desde arriba (R px de radio, n dientes, con radios y calados) */
function tabEngranajeLzSK(R, n, rad = 5, corona = false) { const LA = TAB_LATON_SK; return decPixSK(R * 2, R * 2, (x, y) => { const dx = x - R + .5, dy = y - R + .5, r = Math.hypot(dx, dy) / R, th = Math.atan2(dy, dx), diente = Math.sin(n * th) > 0;
    if (corona) { if (r > (diente ? 1 : .975) || r < .93) return null; return decRampaSK(LA, .34 + (diente ? .22 : 0) + ((dx + dy) < 0 ? .12 : -.08), x, y); }
    if (r > (diente ? 1 : .86)) return null; if (r > .8) return decRampaSK(LA, .5 + (diente ? .1 : 0) + ((dx + dy) < 0 ? .14 : -.1), x, y); if (r > .74) return decRampaSK(LA, .3, x, y);
    if (r < .2) return r < .07 ? [40, 30, 24] : decRampaSK(LA, .62 + ((dx + dy) < 0 ? .12 : -.1), x, y);
    const a = ((th / TAU * rad) % 1 + 1) % 1; if (Math.abs(a - .5) < .12 + .03 / r) return decRampaSK(LA, .46 + (a < .5 ? .1 : -.08), x, y); return null; }); }
function tabRellanoPintaSK() {
  if (TAB_SK.rellano) return TAB_SK.rellano; const Q = TAB_RELLANO_SK, PQ = TAB_PARQUET_SK, LA = TAB_LATON_SK, AC = TAB_ACERO_SK, [cx, cz] = Q.C;
  /* LA PARED (4 cm por píxel, de x −2100 a 2100): papel pintado de florecitas a rayas, rodapié, riel, el agujero roído; arriba, la negrura */
  const WX = 2100, pared = decPixSK(WX * 2 / 4, Q.TOP / 4, (x, y) => { const X = -WX + x * 4 + 2, Y = Q.TOP - y * 4 - 2, G = Q.AGUJERO; let c;
    const dxa = X - G.x, ar = Math.hypot(dxa / (G.ancho / 2), Y / G.alto) * (1 + (hsh(Math.floor(Math.atan2(Y, dxa) * 9), 3) - .5) * .2); if (ar < 1) return ar > .86 ? [150, 118, 82] : [12, 9, 11];
    if (Y < 170) { c = Y > 158 ? [200, 192, 172] : Y > 148 ? [250, 246, 232] : Y < 8 ? [150, 140, 124] : mixc([236, 230, 212], [214, 206, 186], clamp(N2(X * .01, Y * .2) * .5 + .3)); if (ar < 1.12) c = mixc(c, [150, 118, 82], .6); }
    else if (Y > 1210 && Y < 1250) c = decRampaSK(PQ, Y > 1240 ? .7 : Y < 1218 ? .2 : .45, x, y);
    else { const raya = Math.floor((X + 4000) / 160) % 2, base = Y > 1250 ? [206, 196, 172] : raya ? [236, 226, 198] : [228, 216, 186]; c = base; if (Math.abs(((X + 4000) % 160) - 80) > 77 && Y < 1210) c = shc(base, -.08);
      if (Y < 1210) { const fy = Math.floor(Y / 150), ox = (fy % 2) * 80, fx = Math.floor((X + 4000 + ox) / 160), f = tabFlorPixSK((X + 4000 + ox - fx * 160 - 80) / 4, -(Y - fy * 150 - 80) / 4, hsh(fx, fy)); if (f) c = f; }
      c = mixc(c, [150, 130, 110], clamp(FBM(X * .003, Y * .003) * .3)); }
    return mixc(c, [10, 9, 16], Math.pow(clamp((Y - 700) / 900), 1.4) * .8); });
  /* lo de debajo de la tira: yeso y manchas de cola (4 cm por píxel) y LA PLACA (1 cm por píxel) */
  const Tq = Q.TIRA, debajo = decPixSK((Tq.x1 - Tq.x0) / 4, (Tq.alto1 - Tq.alto0) / 4, (x, y) => { const X = x * 4, Y = y * 4, e = Math.min(X, Tq.x1 - Tq.x0 - X), m = hsh(Math.floor(Y / 16), 7) * 22; if (e < 8 + m && hsh(Math.floor(Y / 8), Math.floor(X / 8)) > .4) return null;
    return mixc(decRampaSK(TAB_YESO_SK, .62 + N2(X * .02, Y * .02) * .3 + N2(X * .2, Y * .2) * .06, x, y), [190, 160, 110], clamp(N2(X * .012 + 5, Y * .03) * .7)); });
  const Pq = Q.PLACA, PW = Pq.ancho, PH = Pq.alto1 - Pq.alto0, placa = decLienzoSK(PW, PH, g => { const gr = g.createLinearGradient(0, 0, PW, PH); gr.addColorStop(0, cssc(LA[5])); gr.addColorStop(.45, cssc(LA[4])); gr.addColorStop(1, cssc(LA[2])); g.fillStyle = cssc(LA[1]); g.fillRect(0, 0, PW, PH); g.fillStyle = gr; g.fillRect(6, 6, PW - 12, PH - 12);
    g.strokeStyle = cssc(LA[2]); g.lineWidth = 3; g.strokeRect(20, 20, PW - 40, PH - 40); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,250,220,${.03 + hsh(i, 2) * .05})`; g.fillRect(8, 8 + hsh(i, 1) * (PH - 16), PW - 16, 1); }
    for (const [sx, sy] of [[38, 38], [PW - 38, 38], [38, PH - 38], [PW - 38, PH - 38]]) { g.fillStyle = cssc(LA[1]); g.beginPath(); g.arc(sx, sy, 11, 0, TAU); g.fill(); g.fillStyle = cssc(LA[5]); g.beginPath(); g.arc(sx - 1, sy - 1, 9, 0, TAU); g.fill(); g.fillStyle = cssc(LA[1]); g.fillRect(sx - 8, sy - 1.5, 16, 3); }
    const txt = (s, y, f) => { g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = cssc(LA[6]); g.fillText(s, PW / 2 + 1.5, y + 1.5); g.fillStyle = cssc([40, 24, 12]); g.fillText(s, PW / 2, y); };
    txt('CUERDA', 84, '700 62px "Cinzel", "Playfair Display", serif'); txt('GENERAL', 150, '700 62px "Cinzel", "Playfair Display", serif'); g.fillStyle = cssc(LA[1]); g.fillRect(70, 190, PW - 140, 3); txt('Una llave para toda la casa', 216, '700 23px "Playfair Display", serif');
    /* la cerradura, del tamaño de una puerta: el ojo a (alto 300 − alto0) del pie de la placa */ const ky = PH - (Q.CERRADURA[1] - Pq.alto0); g.fillStyle = cssc(LA[6]); g.beginPath(); g.arc(PW / 2, ky - 34, 64, 0, TAU); g.fill(); g.fillStyle = cssc(LA[1]); g.beginPath(); g.arc(PW / 2, ky - 34, 60, 0, TAU); g.fill();
    g.fillStyle = 'rgb(8,5,6)'; g.beginPath(); g.arc(PW / 2, ky - 40, 44, 0, TAU); g.fill(); g.beginPath(); g.moveTo(PW / 2 - 22, ky - 20); g.lineTo(PW / 2 + 22, ky - 20); g.lineTo(PW / 2 + 40, ky + 150); g.lineTo(PW / 2 - 40, ky + 150); g.closePath(); g.fill(); g.strokeStyle = cssc(LA[6]); g.lineWidth = 3; g.beginPath(); g.moveTo(PW / 2 + 23, ky - 18); g.lineTo(PW / 2 + 41, ky + 150); g.lineTo(PW / 2 - 41, ky + 150); g.stroke(); });
  /* EL SUELO FIJO (5 cm por píxel): tablas barnizadas de 300 de ancho hacia el fondo, con el hoyo del disco y su embellecedor de latón */
  const suelo = decPixSK((Q.X1 - Q.X0) / 5, (Q.ZF - Q.Z0) / 5, (x, y) => { const X = Q.X0 + x * 5 + 2.5, Z = Q.ZF - y * 5 - 2.5, r = Math.hypot(X - cx, Z - cz); if (r < Q.HOYO) return null; if (r < Q.HOYO + 26) return decRampaSK(LA, r < Q.HOYO + 5 ? .25 : .55 + ((X - cx + Z - cz) < 0 ? -.1 : .14), x, y);
    const tb = Math.floor((X + 3000) / 300), u = (X + 3000) % 300, off = hsh(tb, 3) * 900, seg = Math.floor((Z + 3000 + off) / 1100), vz = (Z + 3000 + off) % 1100;
    let v = .42 + hsh(tb, seg) * .2 + (tabMaderaPixSK(u - 150, Z + tb * 700, 4) - .5) * .55 - (u < 6 ? .3 : 0) - (vz < 6 ? .3 : 0) + clamp(1 - Math.abs(Z - 1500) / 260) * .07 - (Z > 1690 ? (Z - 1690) / 60 * .2 : 0); return decRampaSK(PQ, v, x, y); });
  /* EL ESCALÓN de la derecha (5 cm por píxel; 2250 × 520): madera con la veta como surcos, la alfombra roja y su varilla */
  const riser = decPixSK((Q.ZF - Q.Z0) / 5, Q.ESCALON.alto / 5, (x, y) => { const u = x * 5 + 2.5, Y = Q.ESCALON.alto - y * 5 - 2.5, Z = Q.Z0 + u; if (Y > 488) return decRampaSK(PQ, Y > 508 ? .9 : .66, x, y); if (Y > 470) return decRampaSK(PQ, .16, x, y);
    if (Z > 380 && Z < 1420) { const e = Math.min(Z - 380, 1420 - Z); if (Y < 26 && Y > 10) return decRampaSK(LA, .5 + (Y > 20 ? .3 : -.1), x, y); if (e < 60) return e < 12 || e > 48 ? [226, 190, 96] : [120, 22, 34]; const d = (Math.floor(Z / 60) + Math.floor(Y / 60)) % 2, q = Math.hypot((Z % 60) - 30, (Y % 60) - 30); return q < 12 ? [226, 190, 96] : d ? [168, 34, 44] : [150, 28, 40]; }
    return decRampaSK(PQ, .4 + (tabMaderaPixSK(Y - 260, u, 6) - .5) * .7 - (Y < 12 ? .2 : 0), x, y); });
  /* EL DISCO (3 cm por píxel): abierto (la rueda calada) y cerrado (el medallón de marquetería) */
  const DN = Math.ceil(Q.R * 2 / 3), disco = abierto => decPixSK(DN, DN, (x, y) => { const X = (x - DN / 2 + .5) * 3, Z = (DN / 2 - y - .5) * 3, r = Math.hypot(X, Z), th = Math.atan2(Z, X); if (r > Q.R) return null; if (r > Q.R - 12) return decRampaSK(LA, .5 + ((X + Z) < 0 ? -.14 : .18), x, y);
    /* los platillos de las parejas, con sus dos tornillos */
    for (let an = 0; an < 3; an++) { const [rr, n] = Q.ANILLOS[an], st = TAU / n, a0 = Math.round((th - tabPlatoAngSK(an, 0)) / st) * st + tabPlatoAngSK(an, 0), px = rr * Math.cos(a0), pz = rr * Math.sin(a0), d = Math.hypot(X - px, Z - pz), R0 = an === 2 ? 84 : Q.PLATO;
      if (d < R0) { if (d > R0 - 5) return decRampaSK(LA, .2, x, y); const tx = -Math.sin(a0), tz = Math.cos(a0), q = (X - px) * tx + (Z - pz) * tz, w = (X - px) * tz - (Z - pz) * tx; if (Math.hypot(Math.abs(q) - R0 * .68, w) < 7) return Math.abs(w) < 1.6 ? [40, 28, 16] : decRampaSK(LA, .86, x, y); return decRampaSK(LA, .56 + Math.sin(d * .9) * .05 + ((X - px + Z - pz) < 0 ? -.08 : .1), x, y); } }
    const cubo = r < 100, aroD = r > 250 && r < 350, aroF = r > 560, sp = ((th / TAU * 6 - .5) % 1 + 1) % 1, radio = Math.abs(sp - .5) * TAU / 6 * r < 24 && r >= 100 && r <= 560;
    if (abierto && !(cubo || aroD || aroF || radio)) return null;
    const borde = abierto && (Math.abs(r - 100) < 5 || Math.abs(r - 250) < 5 || Math.abs(r - 350) < 5 || Math.abs(r - 560) < 5 || (r > 100 && r < 560 && Math.abs(Math.abs(sp - .5) * TAU / 6 * r - 21) < 3)); if (borde) return decRampaSK(LA, .4 + ((X + Z) < 0 ? -.1 : .2), x, y);
    /* la marquetería: cuñas de dos maderas, filetes, y en el centro una rosa de los vientos */
    const w24 = Math.floor(((th / TAU + 1) % 1) * 24), filete = Math.abs(r - 380) < 5 || Math.abs(r - 530) < 5 || Math.abs(r - 232) < 4; if (filete && !abierto) return decRampaSK(PQ, .12, x, y);
    if (r < 232 && !abierto) { const t8 = ((th / TAU * 8) % 1 + 1) % 1 - .5, rs = 226 * (1 - Math.abs(t8) * 1.5); if (r < rs) return decRampaSK(PQ, (t8 < 0 ? .86 : .3) + N2(X * .05, Z * .05) * .06, x, y); return decRampaSK(PQ, .52 + N2(X * .02, Z * .02) * .1, x, y); }
    const cu = ((th / TAU + 1) % 1) * 24 % 1; return decRampaSK(PQ, (w24 % 2 ? .62 : .4) + (r > 380 && r < 530 && !abierto ? (w24 % 2 ? -.2 : .2) : 0) + N2(r * .012 + w24 * 5, th * 9) * .12 - (cu < .03 ? .2 : 0), x, y); });
  /* EL MECANISMO (4 cm por píxel, 1600 × 1600 cm, a 130 por debajo del suelo): la platina con el peine, y las piezas que se mueven aparte */
  const MN = 400, mc = v => v / 4, base = decPixSK(MN, MN, (x, y) => { const X = (x - MN / 2 + .5) * 4, Z = (MN / 2 - y - .5) * 4, r = Math.hypot(X, Z); if (r > 790) return [10, 7, 7];
    /* el peine: la barra debajo del aro de dentro (z −300) y las púas hacia el cilindro (hasta z −432), más largas a la izquierda (los graves) */
    if (Math.abs(X) < 520 && Z < -262 && Z > -330) return decRampaSK(AC, Z > -272 ? .8 : .45 + (Math.hypot(((X + 520) % 130) - 65, Z + 296) < 10 ? -.3 : 0), x, y);
    if (Math.abs(X) < 510 && Z <= -330) { const k = Math.floor((X + 510) / 20), largo = 104 - k * .9, u = (X + 510) % 20; if (Z > -330 - largo && u > 3) return decRampaSK(AC, .62 + (u < 7 ? .26 : u > 16 ? -.22 : 0) + (Z < -330 - largo + 8 ? .2 : 0), x, y); }
    let v = .22 + N2(X * .01, Z * .01) * .06 + (Math.sin(r * .09) > .92 ? .08 : 0) + (Math.abs(r - 700) < 14 ? -.1 : 0); if (Math.hypot(Math.abs(X) - 610, Math.abs(Z) - 300) < 22) return decRampaSK(AC, .6 + ((X + Z) % 9 < 2 ? -.3 : 0), x, y); return decRampaSK(LA, v, x, y); });
  /* el cilindro (1100 × 120, eje a z −495): su brillo de bulto y la tira de púas que corre por debajo */
  const cilW = mc(1100), cilH = mc(124), cil = decPixSK(cilW, cilH, (x, y) => { const v = (y + .5) / cilH, s = Math.sin(v * PI); return decRampaSK(LA, .12 + s * .6 + (Math.abs(v - .36) < .07 ? .22 : 0) - (x % 34 === 0 ? .14 : 0), x, y); });
  const puas = decPixSK(cilW, 64, (x, y) => { const h = hsh(Math.floor(x / 2), Math.floor(y / 2)); if (h > .9 && x % 2 === 0 && y % 2 === 0) return [255, 246, 206]; if (hsh(Math.floor(x / 2), Math.floor((y - 1) / 2)) > .9 && x % 2 === 0 && y % 2 === 1) return [60, 38, 14]; return null; });
  /* el barrilete del muelle (una espiral) y el volante (dos aspas) */
  const muelle = decPixSK(52, 52, (x, y) => { const dx = x - 25.5, dy = y - 25.5, r = Math.hypot(dx, dy), th = Math.atan2(dy, dx); if (r > 26) return null; if (r > 23) return decRampaSK(LA, .5 + ((dx + dy) < 0 ? .2 : -.14), x, y); const e = ((r - th / TAU * 5) % 5 + 5) % 5; return e < 2.2 ? decRampaSK(AC, .5 + ((dx + dy) < 0 ? .2 : -.1), x, y) : [20, 14, 14]; });
  const volante = decLienzoSK(44, 44, g => { g.fillStyle = cssc(LA[4]); g.fillRect(2, 19, 40, 6); g.fillStyle = cssc(LA[5]); g.fillRect(2, 19, 40, 2); g.fillStyle = cssc(LA[2]); g.beginPath(); g.arc(22, 22, 6, 0, TAU); g.fill(); g.fillStyle = cssc(LA[5]); g.fillRect(0, 14, 9, 16); g.fillRect(35, 14, 9, 16); });
  const A = { pared: decTexSK(pared, 4), WX, debajo: decTexSK(debajo, 4), placa, suelo: decTexSK(suelo, 5), riser: decTexSK(riser, 5), abierto: disco(true), cerrado: disco(false), DN, base, cil, puas, muelle, volante, MN,
    eng: [tabEngranajeLzSK(46, 22, 5), tabEngranajeLzSK(31, 15, 4), tabEngranajeLzSK(19, 9, 3), tabEngranajeLzSK(27, 13, 5)], corona: tabEngranajeLzSK(mc(Q.HOYO) + 3, 84, 0, true) };
  /* los dos lienzos de trabajo (se repintan en cada cuadro): el disco girado y el mecanismo */
  A.discoT = decTexSK(mk(DN, DN), 3); A.mecT = decTexSK(mk(MN, MN), 4); return (TAB_SK.rellano = A);
}
function tabRellanoSK(put_, t, o = {}) {
  const Q = TAB_RELLANO_SK, A = tabRellanoPintaSK(), [cx, cz] = Q.C, giro = o.giro ?? 0, mec = clamp(o.mec ?? (giro ? 1 : 0)), dia = clamp(o.dia ?? 0), LC = tabLuzColSK(dia), papel = clamp(o.papel ?? 0, 0, 2), ORO = [255, 206, 110], E = Q.ESCALON, LB = Q.LIBRO;
  lightsBegin(); T0(); fill('rgb(10,9,16)');
  /* la pared del fondo y, a la izquierda, el hueco de la escalera (se ve el escalón de abajo) */
  decNitSK(() => vplane(A.pared, [-A.WX, Q.ZF], [A.WX, Q.ZF], -Q.TOP, 0));
  decPolySK([[-2300, E.alto, Q.ZF], [Q.X0, E.alto, Q.ZF], [Q.X0, E.alto, Q.Z0], [-2300, E.alto, Q.Z0]], 'rgb(34,20,14)'); decPolySK([[Q.X0, 0, Q.ZF], [Q.X0, 0, Q.Z0], [Q.X0, E.alto, Q.Z0], [Q.X0, E.alto, Q.ZF]], 'rgb(58,34,20)');
  /* la tira arrancada: lo de debajo (el yeso y la placa) asoma de abajo arriba */
  const Tq = Q.TIRA, Pq = Q.PLACA, u1 = clamp(papel), raja = lerp(Tq.alto0, Tq.alto1, u1), boca = o.boca || [-800, 80, 1640];
  if (u1 > 0) { const P_ = poly3([[Tq.x0, -raja, Q.ZF], [Tq.x1, -raja, Q.ZF], [Tq.x1, -Tq.alto0, Q.ZF], [Tq.x0, -Tq.alto0, Q.ZF]]); if (P_) { ctx.save(); ctx.clip(P_); ctx.imageSmoothingEnabled = false; vplane(A.debajo, [Tq.x0, Q.ZF], [Tq.x1, Q.ZF], -Tq.alto1, -Tq.alto0); ctx.imageSmoothingEnabled = true;
      const a = PJ(Pq.x - Pq.ancho / 2, -Pq.alto1, Q.ZF), b = PJ(Pq.x + Pq.ancho / 2, -Pq.alto0, Q.ZF); ctx.fillStyle = 'rgba(20,12,8,.4)'; ctx.fillRect(a[0] + 6 * PS(Q.ZF), a[1] + 8 * PS(Q.ZF), b[0] - a[0], b[1] - a[1]); ctx.drawImage(o.placaLz || A.placa, a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); } }
  /* el mecanismo, por los calados (solo con las tapas abiertas) */
  const R2 = Q.R, MW = A.MN * 2;
  if (mec > .01) { const g = A.mecT.g, N = A.MN, c = N / 2, m = v => v / 4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(A.base, 0, 0); g.imageSmoothingEnabled = false;
    /* el cilindro: las púas corren con el giro */ const cy0 = c + m(495) - A.cil.height / 2, cx0 = c - A.cil.width / 2, off = (((giro * 190) % 64) + 64) % 64; g.drawImage(A.cil, cx0, cy0); g.save(); g.beginPath(); g.rect(cx0, cy0 + 2, A.cil.width, A.cil.height - 4); g.clip(); g.drawImage(A.puas, cx0, cy0 + off - 64); g.drawImage(A.puas, cx0, cy0 + off); g.restore();
    /* las púas del peine que acaban de sonar */ if (giro) for (let k = 0; k < 7; k++) { const n = Math.floor(hsh(k, Math.floor(giro * 14 + k * .37)) * 51), largo = 104 - n * .9; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(c + m(-510 + n * 20 + 4), c + m(330), m(14), m(largo) + Math.sin(giro * 90 + k) * 1.2); }
    g.imageSmoothingEnabled = true; const rueda = (img, X, Z, an) => { g.save(); g.translate(c + m(X), c - m(Z)); g.rotate(an); g.drawImage(img, -img.width / 2, -img.height / 2); g.restore(); };
    rueda(A.eng[0], -150, 455, -giro * 3); rueda(A.eng[1], 150, 470, giro * 3 * 22 / 15 + .2); rueda(A.eng[2], 340, 380, -giro * 3 * 22 / 9); rueda(A.eng[3], 0, 0, -giro * 6); rueda(A.muelle, -455, 0, giro * .35); rueda(A.volante, 455, 0, giro * 31); rueda(A.corona, 0, 0, -giro);
    g.fillStyle = `rgba(8,5,6,${1 - mec * .62})`; g.fillRect(0, 0, N, N);
    decNitSK(() => negPlanoSK(A.mecT, { x0: cx - MW, x1: cx + MW, z0: cz - MW, z1: cz + MW }, Q.MEC, o.pasoMec ?? 16));
    /* la pared del hoyo: el canto del suelo, por el lado de lejos */ ctx.fillStyle = 'rgb(30,18,12)'; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const an = i / 24 * PI, p = PJ(cx + Math.cos(an) * Q.HOYO, 0, cz + Math.sin(an) * Q.HOYO); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } for (let i = 24; i >= 0; i--) { const an = i / 24 * PI, p = PJ(cx + Math.cos(an) * Q.HOYO, Q.MEC, cz + Math.sin(an) * Q.HOYO); ctx.lineTo(p[0], p[1]); } ctx.fill(); }
  /* el suelo fijo y el escalón de la derecha */
  decNitSK(() => negPlanoSK(A.suelo, { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.ZF }, 0, o.pasoSuelo ?? 12));
  /* el disco: se gira en su lienzo y se tiende en el suelo */
  { const g = A.discoT.g, N = A.DN; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, N, N); g.imageSmoothingEnabled = !!giro; g.translate(N / 2, N / 2); g.rotate(-giro); if (mec > .01) { g.globalAlpha = 1; g.drawImage(A.abierto, -N / 2, -N / 2); } if (mec < .99) { g.globalAlpha = 1 - mec; g.drawImage(A.cerrado, -N / 2, -N / 2); } g.globalAlpha = 1;
    decNitSK(() => negPlanoSK(A.discoT, { x0: cx - R2, x1: cx + R2, z0: cz - R2, z1: cz + R2 }, 0, o.pasoDisco ?? 12)); }
  put_(Q.ZF + 3, () => { decParedSK(A.riser, E.x, Q.Z0, Q.ZF, -E.alto, 0, 1, { lejos: 6000 }); if (CAM.y < -E.alto) decPolySK([[E.x, -E.alto, Q.ZF], [E.x + E.huella, -E.alto, Q.ZF], [E.x + E.huella, -E.alto, Q.Z0], [E.x, -E.alto, Q.Z0]], 'rgb(150,98,54)'); decParedSK(A.riser, E.x + E.huella, Q.Z0, Q.ZF, -E.alto * 2, -E.alto, 1, { lejos: 6000 }); });
  /* el libro de rampa: la tapa (inclinada) y el canto de las hojas, que mira a la cámara */
  put_(LB.z0 + 1, () => { decPolySK([[LB.x0, 0, LB.z1], [LB.x1, -LB.alto, LB.z1], [LB.x1, -LB.alto, LB.z0], [LB.x0, 0, LB.z0]], 'rgb(132,30,40)'); decPolySK([[LB.x0 + 60, -43, LB.z1 - 40], [LB.x1 - 60, -LB.alto + 43, LB.z1 - 40], [LB.x1 - 60, -LB.alto + 43, LB.z0 + 40], [LB.x0 + 60, -43, LB.z0 + 40]], 'rgb(160,44,50)');
    decPolySK([[LB.x0, 0, LB.z0], [LB.x1, -LB.alto, LB.z0], [LB.x1, -LB.alto + 110, LB.z0], [LB.x0 + 150, 0, LB.z0]], 'rgb(236,226,200)'); ctx.strokeStyle = 'rgba(150,130,100,.6)'; ctx.lineWidth = Math.max(.6 / U, 2 * PS(LB.z0)); ctx.beginPath(); for (let i = 1; i < 6; i++) { const a = PJ(LB.x0 + i * 25, 0, LB.z0), b = PJ(LB.x1, -LB.alto + i * 18, LB.z0); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    const a = PJ(LB.x0, 0, LB.z0), b = PJ(LB.x1, -LB.alto, LB.z0); ctx.strokeStyle = 'rgb(226,190,96)'; ctx.lineWidth = Math.max(1 / U, 5 * PS(LB.z0)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
  /* la tira de papel en el aire (de la raja a la boca de Brusca) y, suelta, hecha un gurruño en el suelo */
  if (papel > 0) put_(boca[2] - 4, () => { const cae = clamp(papel - 1), pa = PJ(Tq.x0, -raja, Q.ZF - 2), pb = PJ(Tq.x1, -raja, Q.ZF - 2), bm = [boca[0], lerp(-boca[1], -8, cae * cae), boca[2]], q0 = PJ(bm[0] - 46, bm[1], bm[2]), q1 = PJ(bm[0] + 46, bm[1], bm[2]), comba = (1 - cae) * 60 * PS(boca[2]) * (1 + .2 * Math.sin(t * 3));
    if (cae < 1) { const ya = lerp(pa[1], q0[1] - 200 * PS(boca[2]), cae), k = 1 - cae * .7; ctx.fillStyle = 'rgb(206,196,170)'; ctx.beginPath(); ctx.moveTo(lerp(q0[0], pa[0], k), ya); ctx.lineTo(lerp(q1[0], pb[0], k), ya); ctx.quadraticCurveTo((pb[0] + q1[0]) / 2 + comba, (ya + q1[1]) / 2, q1[0], q1[1]); ctx.lineTo(q0[0], q0[1]); ctx.quadraticCurveTo((pa[0] + q0[0]) / 2 + comba, (ya + q0[1]) / 2, lerp(q0[0], pa[0], k), ya); ctx.fill();
      ctx.strokeStyle = 'rgba(120,104,84,.6)'; ctx.lineWidth = Math.max(.6 / U, 2 * PS(boca[2])); ctx.stroke(); }
    else { const s = PS(boca[2]); ctx.fillStyle = 'rgb(206,196,170)'; ctx.beginPath(); ctx.ellipse(q0[0] + 46 * s, q0[1] - 16 * s, 80 * s, 24 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(226,138,152)'; ctx.fillRect(q0[0] + 10 * s, q0[1] - 30 * s, 12 * s, 10 * s); ctx.fillRect(q0[0] + 70 * s, q0[1] - 22 * s, 10 * s, 9 * s); } });
  /* la barandilla de palillos con su lápiz, los carretes y la escala de cerillas */
  { const bx = Q.X0 + 26, HU = Q.HUECO; for (let z = Q.Z0 + 60; z < Q.ZF; z += 115) if (z < HU[0] - 40 || z > HU[1] + 40) tabCosaPonSK(put_, 'palillo', bx, 0, z); tabCosaPonSK(put_, 'carrete', bx, 0, HU[0] - 20); tabCosaPonSK(put_, 'carrete', bx, 0, HU[1] + 20);
    for (const [za, zb] of [[Math.max(Q.Z0 + 20, CAM.z + 40), HU[0] - 20], [HU[1] + 20, Q.ZF - 4]]) if (zb > za) put_(zb, () => { decPolySK([[bx, -362, za], [bx, -362, zb], [bx, -330, zb], [bx, -330, za]], 'rgb(246,206,80)'); decPolySK([[bx, -330, za], [bx, -330, zb], [bx, -300, zb], [bx, -300, za]], 'rgb(196,146,34)'); });
    put_((HU[0] + HU[1]) / 2, () => { ctx.lineCap = 'round'; for (const z of [HU[0] + 50, HU[1] - 50]) { const a = PJ(Q.X0 - 130, 520, z), b = PJ(Q.X0 + 6, -210, z), s = PS(z); ctx.strokeStyle = 'rgb(222,196,148)'; ctx.lineWidth = Math.max(1 / U, 15 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.fillStyle = 'rgb(186,40,44)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 13 * s, 17 * s, .2, 0, TAU); ctx.fill(); }
      for (let i = 0; i < 6; i++) { const yy = 440 - i * 110, xx = Q.X0 - 115 + i * 20.5, a = PJ(xx, yy, HU[0] + 50), b = PJ(xx, yy, HU[1] - 50); ctx.strokeStyle = i % 2 ? 'rgb(232,208,158)' : 'rgb(214,188,138)'; ctx.lineWidth = Math.max(1 / U, 10 * PS(HU[0] + 50)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }); }
  /* un botón perdido y un dedal junto a la pared: la escala */
  tabBotonSK(put_, 520, 0, 1700, { ci: 1, k: 1.5, giro: .3 }); tabCosaPonSK(put_, 'dedal', 1300, 0, 300); tabBotonSK(put_, -330, 0, 60, { ci: 0, tumbado: true, k: 1.3 });
  /* la luz que sube del mecanismo: columnas doradas que giran con el disco, y motas */
  if (mec > .01) { for (let k = 0; k < 6; k++) { const an = giro + k * TAU / 6, x = cx + Math.cos(an) * 455, z = cz + Math.sin(an) * 455; put_(z, () => tabGloSK(x, -90, z, 210, ORO, .2 * mec * (.8 + .2 * Math.sin(t * 3 + k)), 1.7)); }
    put_(cz, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 44; i++) { const h = q => hsh(i + 1.7, q + 30), per = 2.4 + h(1) * 2, u = ((t / per + h(2)) % 1), rr = 360 + h(3) * 210, an = giro * 1.3 + h(4) * TAU + u * 1.2, z = cz + Math.sin(an) * rr; const p = PJ(cx + Math.cos(an) * rr, -u * 520, z), q = Math.max(1 / U, (2 + h(5) * 2.4) * PS(z)); ctx.fillStyle = cssc(ORO, mec * (1 - u) * .8); ctx.fillRect(p[0], p[1], q, q); } ctx.restore(); }); }
  if ((o.motas ?? 1) > 0) tabMotasSK(put_, t, { ax: 3400, y0: -1100, y1: -6, z0: 0, z1: 1700 }, { n: Math.round(70 * (o.motas ?? 1)), col: mixc(LC, [255, 255, 255], .4), haces: [{ x: cx, z: cz, r: 620 }] });
  const kLuna = (o.luna ?? 1) * (1 - dia), fin = decCierreSK(o, { tono: mixc([214, 224, 255], [255, 236, 208], dia), vig: .7, antesLuz: () => { tint([84, 100, 180], .64 * (1 - dia)); if (dia > .02) tint([255, 232, 196], .28 * dia);
    /* la luna por la claraboya (de noche), la lámpara (de día) y el resplandor del mecanismo */ T0(); if (kLuna > .02) { tabHazSK(t, [cx + 900, -1900, cz + 200], [cx, 0, cz], 700, 0, .3 * kLuna, 1); decCharcoSK(cx, 0, cz, 760, TAB_NOCHE_SK, .3 * kLuna); }
    if (dia > .02) decCharcoSK(cx, 0, cz, 1300, [255, 226, 170], .34 * dia); if (mec > .01) { decCharcoSK(cx, Q.MEC * .2, cz, Q.R * 1.12, ORO, .34 * mec * (.9 + .1 * Math.sin(t * 2.2))); tabGloSK(cx, -160, cz, 900, ORO, .13 * mec, .6); } } });
  const luz = (x, y, z) => { const d = Math.hypot(x - cx, z - cz), km = mec * .8 * clamp(1.25 - d / 900), kl = kLuna * .5 * clamp(1.2 - d / 800); return km > kl && km > dia * .7 ? { k: Math.max(.3, km), col: ORO } : { k: Math.max(.3, dia * .9, kl), col: LC }; };
  const enLibro = (x, z) => x > LB.x0 && x < LB.x1 && z > LB.z0 - 10 && z < LB.z1, altoSK = (x, z) => x >= E.x + E.huella ? E.alto * 2 : x >= E.x ? E.alto : enLibro(x, z) ? (x - LB.x0) / (LB.x1 - LB.x0) * LB.alto : 0;
  const filas = sg => Array.from({ length: 20 }, (_, i) => i === 0 ? [cx + sg * 55, cz, -sg] : [cx + sg * (150 + Math.floor((i - 1) / 4) * 125 + ((i - 1) % 2) * 30), cz - 190 + ((i - 1) % 4) * 125, -sg]);
  const D = { fin, luz, altoSK, centro: Q.C, radio: Q.R, giro, mec, dia, agujero: [Q.AGUJERO.x, Q.ZF - 20], tira: Tq, placa: { x: Pq.x, z: Q.ZF, ancho: Pq.ancho, alto0: Pq.alto0, alto1: Pq.alto1 }, cerradura: Q.CERRADURA, suelo: Q.SUELO,
    escala: [[Q.X0 + 60, 0, 770], [Q.X0 - 40, -200, 770], [Q.X0 - 80, -420, 770]], escalon: [460, 680, 900, 1120, 1340].map(z => [E.x + 70, E.alto, z]), rampa: [0, 1, 2, 3].map(i => [LB.x0 + 110 + i * 170, (110 + i * 170) / (LB.x1 - LB.x0) * LB.alto, 1580]),
    filas: { soldados: filas(-1), munecas: filas(1) }, jefes: { coronel: [cx - 55, cz], marquesa: [cx + 55, cz] }, parejas: tabParejasSK(giro, o) };
  D.opcSK = (x, z, ex) => { const L = luz(x, -80, z); return { y: altoSK(x, z), luz: 1, borde: { col: mixc(L.col, [255, 255, 255], .2), a: .22 + L.k * .4, lado: 'arriba' }, sombraCol: '8,6,12', sombraA: .4, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   4 · EL SIGUIENTE SALTO, DE PASADA (tabPasadaSK): el almacén del capítulo 5 otra vez, un instante (SKSAL.almacen, .frasco, .pelusa).
   tabPasadaSK(put_, t, o) con o.sitio:
   · 'frascos' (de serie): el pasillo de los frascos (almFrascosSK de 26_almacen.js) con «Hombro dcho.» ya lleno y escrito, y UN FRASCO NUEVO,
     «Antebrazo dcho.» (skuggi · n.º 7), en la balda de abajo de la estantería de la derecha, en el hueco que quedaba entre la caja de «Índice dcho.»
     (z 700) y «Pierna izq.» (z 880): su pie en (183, −110, 790) (D.recip.antebrazo; la etiqueta, D.etiqueta.antebrazo). almFrascosSK no
     admite un frasco más: se dibuja ENCIMA con el frasco vacío del almacén (almFrascoVacioSK), el éter de setFrascoBrillaSK y almEtiquetaSK.
     o.llena (t0: se llena solo, como el de Hombro; de serie ya está lleno) · o.escribe (t0: la etiqueta se escribe sola en 2,2 s; de serie, escrita)
   · 'vacias': la sala de las baldas vacías (almVaciasSK) con las estanterías del capítulo 5 OTRA VEZ DE PIE, y una pelusa (huePelusaSK de
     16_huecos.js) debajo de la primera de la fila 0, en D.pelusa = [x, alto, z], que los ve pasar: o.mira (−1 | 0 | 1) o o.pasa = [t0, t1]
     (mira de izquierda a derecha en ese rato) y o.pelusa (false: sin ella).
   El resto de opciones van al decorado del almacén (polvo, luces, items, post, tono…). D: el de almFrascosSK / almVaciasSK y lo de arriba.
   ===================================================================== */
const TAB_PASADA_SK = { ANTEBRAZO: ['Antebrazo dcho.', 183, -110, 790, 'skuggi · n.º 7'], PELUSA: [-60, 0, 726] };
function tabPasadaSK(put_, t, o = {}) {
  const Q = TAB_PASADA_SK, sitio = o.sitio || 'frascos';
  if (sitio === 'vacias') {
    const mira = o.mira ?? (o.pasa ? [-1, 0, 1][Math.min(2, Math.floor(clamp((t - o.pasa[0]) / Math.max(.01, o.pasa[1] - o.pasa[0])) * 3))] : 0);
    const mio = (p2, tt, D) => { const P_ = Q.PELUSA; D.pelusa = P_; if (o.pelusa === false) return; if (typeof huePelusaSK === 'function') huePelusaSK(p2, tt, P_[0], P_[2], { y: P_[1], tam: 2, mira, osc: .25, anim: 'quieta', sem: 3 });
      else p2(P_[2], () => { const p = PJ(P_[0], -P_[1] - 9, P_[2]), s = PS(P_[2]); ctx.fillStyle = 'rgb(120,112,110)'; ctx.beginPath(); ctx.arc(p[0], p[1], 9 * s, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(p[0] + (mira * 3 - 3) * s, p[1] - 2 * s, 2 * s, 2 * s); ctx.fillRect(p[0] + (mira * 3 + 1) * s, p[1] - 2 * s, 2 * s, 2 * s); }); };
    if (o.items) return almVaciasSK(put_, t, { ...o, items: (p2, tt, D) => { mio(p2, tt, D); o.items(p2, tt, D); } });
    const D = almVaciasSK(put_, t, o); mio(put_, t, D); return D; }
  /* los frascos: Hombro dcho. lleno y escrito desde el capítulo 5; el nuevo, encima */
  const A = Q.ANTEBRAZO, [ax, ay, az] = [A[1], A[2], A[3]], aL = o.llena == null ? 99 : t - o.llena, lleno = aL < 0 ? 0 : clamp(1 - Math.exp(-6 * aL) * Math.cos(11 * aL), 0, 1.12), escr = o.escribe == null ? 1 : clamp((t - o.escribe) / 2.2);
  const mio = (p2, tt, D) => { D.recip = D.recip || {}; D.etiqueta = D.etiqueta || {}; D.recip.antebrazo = [ax, ay, az]; D.etiqueta.antebrazo = [ax, ay - 26, az - 1]; D.antebrazo = { llena: clamp(lleno), escrita: escr };
    p2(az - 3, () => { if (az - CAM.z < 15 || typeof almFrascoVacioSK !== 'function') return; const s = PS(az), p = PJ(ax, ay, az); decBillSK(almFrascoVacioSK(), ax, ay, az);
      if (lleno > 0 && typeof setFrascoBrillaSK === 'function') { const S = setFrascoBrillaSK(), yl = Math.round(lerp(39, 13, Math.min(1.06, lleno))), L = p[0] - 19.5 * s, Tp = p[1] - 52 * s; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(S.c, 0, yl, 30, 40 - yl, L, Tp + yl * 1.3 * s, 39 * s, (40 - yl) * 1.3 * s);
        ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(200,160,255,${.7 * clamp(lleno)})`; ctx.fillRect(L + 5 * s, Tp + yl * 1.3 * s, 29 * s, 1.3 * s);
        for (let k = 0; k < 10; k++) { const h = q => hsh(k + 41, q), an = tt * (1 + h(1)) + h(2) * TAU, rr = 6 + h(3) * 5, q = PJ(ax - 1 + Math.cos(an) * rr, ay - 6 - h(4) * 26 * clamp(lleno) + Math.sin(tt * 2 + k) * 2, az - 1), r = Math.max(1 / U, 1.4 * s); ctx.fillStyle = `rgba(190,140,255,${clamp(lleno) * (.4 + .5 * Math.sin(tt * 3 + k))})`; ctx.fillRect(q[0], q[1], r, r); }
        ctx.restore(); if (typeof LGT === 'function') { const kk = clamp(lleno) * (1 + 1.6 * Math.exp(-Math.max(0, aL) * 3)); LGT(p[0], p[1] - 18 * s, 120 * s, '180,120,255', .4 * kk); LGF(p[0], p[1] - 18 * s, 22 * s, '210,170,255', .32 * kk); } }
      if (typeof almEtiquetaSK === 'function') almEtiquetaSK(A[0], ax, ay - 26, az - 1, 33, { alto: 12, sub: A[4], rot: -.04, u: escr }); }); };
  const q = { ...o, llena: o.llenaHombro ?? -100, escribe: o.escribeHombro ?? -100 };
  if (o.items) return almFrascosSK(put_, t, { ...q, items: (p2, tt, D) => { mio(p2, tt, D); o.items(p2, tt, D); } });
  const D = almFrascosSK(put_, t, q); mio(put_, t, D); return D;
}

/* =====================================================================
   5 · LA FORJA, DE UN VISTAZO (tabForjaSK): el gancho del capítulo 7. Piedra negra, calor, luz roja que sube de abajo, martillos a compás y,
   recortada contra el fuego, de espaldas, LA SILUETA DE BRANN (el minotauro capitán de la Compañía Gris: aquí solo la silueta, horneada; 330 de
   alto con los cuernos, el doble que SKI, con la capa rota y el martillo de guerra apoyado en el suelo).
   PLANTA (cm; la cámara mira a +z): una CORNISA de basalto (el suelo, y 0) de x −3600 a 3600 y de z −400 a 1900; ahí se acaba: debajo, LA SIMA,
     con la lava a 900 cm por debajo del borde (de z 1900 a 3400), y al fondo (z 3400) la PARED de columnas de basalto, encendida desde abajo.
     · BRANN, de espaldas, al borde: sus pies en (140, 1780) (D.brann). o.brann 0…1 (de serie 1): lo que se le ve; o.respira (true).
     · LOS MARTINETES (seis, de la Compañía Gris): martillos de viga que caen sobre sus yunques, al borde de la cornisa, A COMPÁS (o.bpm, de
       serie 100; o.t0 el primer golpe): los pares en la parte y los impares a contratiempo. D.yunques [[x, z]…]; D.golpes(ta, tb) → [{t, k, x, z}]
       (los golpes de ese rato, para el sonido); D.compas {bpm, t0}. En cada golpe, un fogonazo y un abanico de chispas.
     · ATERRIZAN en (−60, 700) SKI, (−330, 620) Brusca y (190, 640) Pliego (D.suelo); o.aterriza (t0): tres soplos de ceniza en esos sitios.
     · Columnas de basalto a los lados (x ±1500…2600) como pilares de catedral, con el canto encendido.
   o: { brann (1), respira, bpm (100), t0 (0), chispas (1), aterriza (t0), calor (1: la fuerza de la luz), items, post, tono }
   D: { fin, luz, luzSK, altoSK → 0, opcSK, brann [x, z], yunques, golpes(ta, tb), compas, suelo {ski, brusca, pliego}, borde (z 1900) }
   ===================================================================== */
const TAB_FORJA_SK = { X: 3600, Z0: -400, BORDE: 1900, ZF: 3400, LAVA: 900, TOP: 2800, BRANN: [140, 1780], BPM: 100,
  YUNQUES: [[-2350, 1760], [-1500, 1800], [-760, 1840], [900, 1840], [1620, 1800], [2420, 1760]], SUELO: { ski: [-60, 700], brusca: [-330, 620], pliego: [190, 640] },
  COLUMNAS: [[-2600, 900, 300], [-1700, 380, 230], [1800, 420, 240], [2700, 1000, 320]], FUEGO: [255, 104, 40], ORO: [255, 196, 96] };
/* la silueta de Brann de espaldas (2 cm por píxel, 140 × 170: 280 × 340 cm) y su contorno encendido */
function tabBrannLzSK() {
  if (TAB_SK.brann) return TAB_SK.brann; const W_ = 140, H_ = 170, NEG = 'rgb(12,5,5)';
  const c = decLienzoSK(W_, H_, g => { g.fillStyle = NEG; const P = pts => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
    /* los cuernos: dos medias lunas gruesas que salen a los lados y suben */ for (const s of [-1, 1]) { const X = v => 70 + s * v; g.beginPath(); g.moveTo(X(6), 34); g.quadraticCurveTo(X(52), 36, X(58), 2); g.lineTo(X(54), 1); g.quadraticCurveTo(X(42), 20, X(6), 20); g.closePath(); g.fill();
      /* la oreja, de lado, debajo del cuerno */ P([[X(14), 30], [X(32), 31], [X(36), 35], [X(14), 38]]); }
    /* la cabeza (de nuca), el cuello de toro y los hombros enormes */ g.beginPath(); g.ellipse(70, 30, 15, 16, 0, 0, TAU); g.fill();
    P([[56, 36], [84, 36], [96, 48], [126, 56], [132, 66], [8, 66], [14, 56], [44, 48]]);
    /* la capa, de los hombros al suelo, con el bajo roto */ { const bajo = [[132, 66], [128, 100], [124, 136]]; for (let i = 0; i <= 16; i++) { const x = 124 - i * 6.5, y = 138 + (i % 2 ? 8 : 0) + Math.round(hsh(i, 4) * 6); bajo.push([x, y]); } bajo.push([14, 130], [10, 96], [8, 66]); P(bajo); }
    /* los brazos, que asoman por debajo de la capa, y el martillo de guerra apoyado en el suelo a la derecha */ P([[126, 70], [136, 92], [134, 118], [126, 120], [124, 96]]); P([[14, 70], [4, 94], [8, 118], [16, 118], [16, 96]]);
    P([[129, 108], [133, 108], [137, 162], [133, 162]]); P([[122, 152], [140, 150], [140, 170], [120, 170]]); P([[118, 156], [122, 154], [122, 168], [118, 166]]);
    /* las piernas de toro (la corva hacia atrás), las pezuñas y el rabo con su borla */ P([[44, 134], [64, 134], [62, 150], [64, 166], [42, 170], [46, 152]]); P([[76, 134], [96, 134], [94, 152], [98, 170], [76, 166], [78, 150]]);
    g.fillRect(68, 136, 4, 22); g.beginPath(); g.ellipse(70, 160, 5, 7, 0, 0, TAU); g.fill(); });
  decDuroSK(c, 110);
  /* el contorno: los píxeles del borde que miran a la luz (arriba y a los lados) */
  const g = c.getContext('2d'), d = g.getImageData(0, 0, W_, H_).data, A = (x, y) => x < 0 || y < 0 || x >= W_ || y >= H_ ? 0 : d[(y * W_ + x) * 4 + 3];
  const rim = decPixSK(W_, H_, (x, y) => { if (!A(x, y)) return null; let e = 0; for (const [dx, dy, w] of [[0, -1, 1], [-1, 0, .8], [1, 0, .8], [0, -2, .6], [-2, 0, .5], [2, 0, .5], [-1, -1, .7], [1, -1, .7]]) if (!A(x + dx, y + dy)) e = Math.max(e, w); if (!e) return null; const k = e * (.55 + .45 * clamp(1 - y / H_ * 1.2)); return [255, Math.round(150 + 80 * k), Math.round(80 + 60 * k), Math.round(255 * k)]; });
  return (TAB_SK.brann = { sil: decSprSK(c, 2), rim: decSprSK(rim, 2) }); }
function tabForjaPintaSK() {
  if (TAB_SK.forja) return TAB_SK.forja; const Q = TAB_FORJA_SK, B = TAB_BASALTO_SK;
  /* las losas de basalto de la cornisa (6 cm por píxel): celdas irregulares, juntas negras, y el rojo que sube del borde */
  const cmS = 6, celda = (X, Z) => { const gx = Math.floor(X / 170), gz = Math.floor(Z / 130); let d1 = 1e9, d2 = 1e9, id = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const a = gx + i, b = gz + j, cx = (a + .15 + hsh(a, b) * .7) * 170, cz = (b + .15 + hsh(b, a + 9) * .7) * 130, dd = Math.hypot(X - cx, (Z - cz) * 1.2); if (dd < d1) { d2 = d1; d1 = dd; id = a * 31 + b; } else if (dd < d2) d2 = dd; } return [d2 - d1, id]; };
  const suelo = decPixSK(Q.X * 2 / cmS, (Q.BORDE - Q.Z0) / cmS, (x, y) => { const X = -Q.X + x * cmS + 3, Z = Q.BORDE - y * cmS - 3, [e, id] = celda(X, Z), rojo = Math.pow(clamp(1 - (Q.BORDE - Z) / 1500), 2.2);
    if (e < 7) return mixc([4, 2, 3], [180, 50, 20], rojo * .5 * clamp(1 - e / 7));
    const v = .3 + hsh(id, 3) * .16 + N2(X * .02, Z * .02) * .08 + (e < 12 ? .1 : 0) + FBM(X * .006, Z * .006) * .1; let c = decRampaSK(B, v * .7, x, y); c = mixc(c, [120, 36, 18], rojo * .55); if (Z > Q.BORDE - 40) c = mixc(c, [255, 120, 40], clamp((Z - Q.BORDE + 40) / 40) * .7); return c; });
  /* la pared del fondo (8 cm por píxel): columnas de basalto, como tubos de órgano, encendidas desde abajo, con vetas que brillan */
  const cmW = 8, WX = 5200, YT = Q.TOP, YB = Q.LAVA, muro = decPixSK(WX * 2 / cmW, (YT + YB) / cmW, (x, y) => { const X = -WX + x * cmW + 4, Y = YT - y * cmW - 4, col = Math.floor((X + 9000) / 110), u = ((X + 9000) % 110) / 110, top = -400 + hsh(col, 2) * 1400 + (Math.abs(X) < 1400 ? -300 : 0);
    const abajo = clamp((-Y + 200) / (YB + 1200)), luz = Math.pow(abajo, 1.4); let v = .2 + .26 * Math.sin(u * PI) - (u < .06 ? .16 : 0) + N2(X * .01, Y * .004) * .05 + (hsh(col, Math.floor(Y / 260)) < .12 && ((Y % 260) + 260) % 260 < 10 ? -.12 : 0);
    if (Y > top) v = .06 + N2(X * .006, Y * .006) * .06; let c = decRampaSK(B, v, x, y);
    c = mixc(c, [220, 66, 22], luz * .85 * (u > .5 ? .75 : 1)); if (u < .05 && Y < top) c = mixc(c, [255, 150, 60], Math.pow(luz, 1.6) * .8); return mixc(c, [6, 2, 2], Math.pow(clamp((Y - 600) / 2200), 1.2) * .9); });
  /* la lava (10 cm por píxel): costras negras sobre amarillo y naranja */
  const lava = decPixSK(Q.X * 2 / 10, (Q.ZF - Q.BORDE) / 10, (x, y) => { const X = x * 10, Z = y * 10, n = FBM(X * .004, Z * .006) + N2(X * .02, Z * .03) * .3; if (n > .18) return mixc([40, 10, 6], [90, 20, 8], clamp((n - .18) * 3)); return mixc([255, 236, 140], [230, 70, 16], clamp(.4 + n * 2.4)); });
  return (TAB_SK.forja = { suelo: decTexSK(suelo, cmS), muro: decTexSK(muro, cmW), lava: decTexSK(lava, 10), WX }); }
/* el compás de los martinetes: la fase del martillo k a t (0 justo en el golpe) */
const tabForjaFaseSK = (t, k, bpm, t0) => { const u = (t - t0) * bpm / 60 + (k % 2 ? .5 : 0) + (k === 4 ? .25 : 0); return [u - Math.floor(u), Math.floor(u)]; };
function tabMartineteSK(put_, t, k, x, z, bpm, t0, kC) {
  const Q = TAB_FORJA_SK, [f, nG] = tabForjaFaseSK(t, k, bpm, t0), sube = f < .08 ? .04 * Math.sin(f / .08 * PI) : f < .78 ? sm((f - .08) / .7) : 1 - Math.pow((f - .78) / .22, 2), an = -.05 - sube * .78, dg = f * 60 / bpm, sg = x < 0 ? -1 : 1;
  const px = x - sg * 230, PY = -182, L = 230;
  put_(z, () => { if (z - CAM.z < 40) return; const s = PS(z), F = Q.FUEGO, rim = cssc(mixc([20, 8, 6], F, .7 * kC));
    /* el yunque sobre su tocón */ decPolySK([[x - 60, 0, z], [x + 60, 0, z], [x + 44, -60, z], [x - 44, -60, z]], 'rgb(14,7,6)'); decPolySK([[x - 82, -60, z], [x + 82, -60, z], [x + 70, -96, z], [x - 96, -92, z]], 'rgb(18,9,8)'); decPolySK([[x - 96, -92, z], [x + 70, -96, z], [x + 70, -100, z], [x - 96, -96, z]], rim);
    /* el poste y la viga, y la cabeza del martillo */ decPolySK([[px - 18, 0, z + 20], [px + 18, 0, z + 20], [px + 14, PY - 30, z + 20], [px - 14, PY - 30, z + 20]], 'rgb(12,6,5)');
    const hX = px + sg * Math.cos(an) * L, hY = PY + Math.sin(an) * L, a = PJ(px, PY, z + 10), b = PJ(hX, hY, z + 10); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgb(16,8,7)'; ctx.lineWidth = Math.max(1 / U, 26 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = rim; ctx.lineWidth = Math.max(.6 / U, 4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1] + 9 * s); ctx.lineTo(b[0], b[1] + 9 * s); ctx.stroke();
    const hw = 76 * s, hh = 90 * s, hb = PJ(hX, hY, z + 10); ctx.save(); ctx.translate(hb[0], hb[1]); ctx.fillStyle = 'rgb(20,10,8)'; ctx.fillRect(-hw / 2, -hh * .1, hw, hh); ctx.fillStyle = rim; ctx.fillRect(-hw / 2, hh * .9 - 4 * s, hw, 4 * s); ctx.restore();
    /* el fogonazo y las chispas del último golpe */ if (dg < .5) { const fl = Math.exp(-dg * 9); tabGloSK(x, -110, z - 4, 260, Q.ORO, .7 * fl * kC); ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 18; i++) { const h = q => hsh(i + nG * 3.1 + k * 17, q + 40), vx = (h(1) - .5) * 900, vy = -300 - h(2) * 700, vz = (h(3) - .5) * 400, tt = dg * (.8 + h(4) * .4); if (tt > .45) continue; const q = PJ(x - 10 + vx * tt, -100 + vy * tt + 1200 * tt * tt, z - 6 + vz * tt), q2 = PJ(x - 10 + vx * (tt - .02), -100 + vy * (tt - .02) + 1200 * (tt - .02) * (tt - .02), z - 6 + vz * tt), al = 1 - tt / .45;
        ctx.strokeStyle = cssc(h(5) < .5 ? [255, 230, 150] : [255, 150, 60], al); ctx.lineWidth = Math.max(.8 / U, 2.6 * s); ctx.beginPath(); ctx.moveTo(q2[0], q2[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } ctx.restore(); } }); }
function tabForjaSK(put_, t, o = {}) {
  const Q = TAB_FORJA_SK, A = tabForjaPintaSK(), Br = tabBrannLzSK(), kC = clamp(o.calor ?? 1), bpm = o.bpm ?? Q.BPM, t0 = o.t0 ?? 0, F = Q.FUEGO, fl = .88 + .08 * Math.sin(t * 7.3) + .04 * Math.sin(t * 17.1);
  lightsBegin(); T0(); fill('rgb(6,2,2)');
  /* la pared del fondo, la lava y la cornisa */
  decNitSK(() => vplane(A.muro, [-A.WX, Q.ZF], [A.WX, Q.ZF], -Q.TOP, Q.LAVA));
  decNitSK(() => negPlanoSK(A.lava, { x0: -Q.X, x1: Q.X, z0: Q.BORDE, z1: Q.ZF }, Q.LAVA, 6));
  tabGloSK(0, 300, 2700, 3000, F, .5 * kC * fl, .55); tabGloSK(0, 700, 2400, 1700, Q.ORO, .3 * kC * fl, .4);
  decNitSK(() => negPlanoSK(A.suelo, { x0: -Q.X, x1: Q.X, z0: Q.Z0, z1: Q.BORDE }, 0, 8));
  /* el resplandor del borde y las pavesas que suben de la sima */
  put_(Q.BORDE + 4, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const n = Math.round(110 * (o.chispas ?? 1));
    for (let i = 0; i < n; i++) { const h = q => hsh(i + 5.5, q + 70), per = 3 + h(1) * 4, u = ((t / per + h(2)) % 1), x = (h(3) - .5) * 6000 + Math.sin(t * (.6 + h(4)) + h(5) * 9) * 60, z = Q.BORDE + 60 + h(6) * 1300, y = 600 - u * 2600; const p = PJ(x, y, z), r = Math.max(.8 / U, (2 + h(7) * 3) * PS(z)), al = Math.sin(u * PI) * (.5 + .5 * Math.sin(t * 9 + i)); if (al < .05) continue; ctx.fillStyle = cssc(h(8) < .4 ? [255, 220, 140] : [255, 120, 50], al * kC); ctx.fillRect(p[0], p[1], r, r); }
    ctx.restore(); });
  /* las columnas de basalto de los lados: la cara oscura y el canto encendido hacia el fuego */
  for (const [cx, cz, r] of Q.COLUMNAS) put_(cz, () => { const sg = cx < 0 ? 1 : -1, xa = cx - r / 2, xb = cx + r / 2; decPolySK([[xa, 0, cz], [xb, 0, cz], [xb, -Q.TOP - 400, cz], [xa, -Q.TOP - 400, cz]], 'rgb(10,5,5)');
    const xe = sg > 0 ? xb : xa; decPolySK([[xe - sg * 26, 0, cz], [xe, 0, cz], [xe, -Q.TOP - 400, cz], [xe - sg * 26, -Q.TOP - 400, cz]], cssc(mixc([30, 10, 8], F, .55 * kC * fl))); decPolySK([[xe - sg * 60, 0, cz], [xe - sg * 26, 0, cz], [xe - sg * 26, -Q.TOP - 400, cz], [xe - sg * 60, -Q.TOP - 400, cz]], cssc(mixc([14, 6, 5], F, .2 * kC)));
    decCharcoSK(cx, 0, cz - 40, r * 1.2, [0, 0, 0], 0); });
  /* los martinetes, a compás */
  Q.YUNQUES.forEach(([x, z], k) => tabMartineteSK(put_, t, k, x, z, bpm, t0, kC));
  /* BRANN, de espaldas, recortado contra el fuego */
  const kB = clamp(o.brann ?? 1); if (kB > .01) { const [bx, bz] = Q.BRANN, rs = o.respira === false ? 0 : Math.sin(t * 1.4) * .006;
    put_(bz + 30, () => tabGloSK(bx, -170, bz + 40, 520, mixc(F, Q.ORO, .4), .55 * kB * kC * fl, 1.1));
    put_(bz, () => { if (bz - CAM.z < 30) return; const p = PJ(bx, 0, bz), s = PS(bz); ctx.fillStyle = `rgba(4,1,1,${.6 * kB})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], 150 * s, 18 * s, 0, 0, TAU); ctx.fill();
      decBillSK(Br.sil, bx, 0, bz, { a: kB, k: 1 + rs }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; decBillSK(Br.rim, bx, 0, bz, { a: kB * kC * clamp(fl + .1), k: 1 + rs }); ctx.restore(); }); }
  /* los soplos de ceniza al aterrizar */
  if (o.aterriza != null && t >= o.aterriza && t < o.aterriza + 1.6) { const a = t - o.aterriza; for (const [sx, sz] of Object.values(Q.SUELO)) put_(sz - 30, () => { for (let i = 0; i < 14; i++) { const h = q => hsh(i + sx * .01, q + 3), an = h(1) * PI, v = 140 + h(2) * 160, d = v * (1 - Math.exp(-a * 3)) / 3 * 2.2, p = PJ(sx + Math.cos(an) * d * 1.6 * (h(3) < .5 ? -1 : 1), -10 - Math.sin(an) * d * .5 - a * 30, sz + (h(4) - .5) * 80), r = (16 + a * 30) * PS(sz); ctx.fillStyle = `rgba(70,58,56,${.5 * (1 - a / 1.6)})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); } }); }
  const golpes = (ta, tb) => { const R = []; Q.YUNQUES.forEach(([x, z], k) => { const off = (k % 2 ? .5 : 0) + (k === 4 ? .25 : 0); for (let n = Math.ceil((ta - t0) * bpm / 60 + off); ; n++) { const tg = t0 + (n - off) * 60 / bpm; if (tg >= tb) break; if (tg >= ta) R.push({ t: tg, k, x, z }); } }); return R.sort((a, b) => a.t - b.t); };
  const fin = decCierreSK(o, { tono: [255, 214, 196], vig: 1.05, antesLuz: () => tint([255, 140, 110], .22 * kC) });
  const luz = (x, y, z) => { const k = .25 + .75 * kC * Math.exp(-Math.pow((Q.BORDE + 300 - z) / 1100, 2)); return { k, col: F }; };
  const D = { fin, luz, altoSK: () => 0, brann: Q.BRANN, yunques: Q.YUNQUES, golpes, compas: { bpm, t0 }, suelo: Q.SUELO, borde: Q.BORDE };
  D.opcSK = (x, z, ex) => { const L = luz(x, -80, z); return { y: 0, luz: clamp(.3 + L.k * .35), borde: { col: [255, 140, 70], a: .4 + L.k * .5, lado: 'arriba' }, sombraCol: '2,0,0', sombraA: .55, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   LOS ENCUADRES (TAB_ENC_SK[sitio][plano] = [x, z, ps, yc, sy, cz, cy (, tx)]: los argumentos de cEnc y el desplazamiento lateral del punto de
   fuga, como ALM_ENC_SK). camSet(tabCamSK(TAB_ENC_SK.rellano.gira)); entre dos: camSet(tabCamSK(a, b, u)). Para el TRAVELLING del tabique:
   const c = tabCamSK(TAB_ENC_SK.dentro.persigue); c.x += avance; camSet(c) (sin fin: el tabique se repite cada 640 y la decoración cada 3840).
   ===================================================================== */
const TAB_ENC_SK = {
  dentro: {
    general: [0, 590, .62, -560, 40, -500, -220],                       /* el hueco, a lo ancho: las columnas de catedral, la gente abajo, pequeña */
    llegan: [-80, 640, 1.05, -200, 40, -250, -150],                     /* por el agujero del rodapié (x 0) */
    persigue: [0, 590, 1.0, -240, 60, -300, -120],                      /* el travelling: SKI corriendo por el carril, de lado (c.x += avance) */
    contra: [0, 590, .9, -650, -160, 0, -40],                           /* contrapicado desde el suelo: los montantes subiendo a la negrura */
    haz: [190, 620, 1.7, -140, 30, 0, -120],                            /* un personaje en el haz de luz de una rendija (tramo 1: x 810) */
    raso: [0, 600, 1.6, -60, 140, 100, -30] },                          /* a ras de suelo: la escala (un botón como un escudo) */
  nave: {
    general: [0, 1100, .9, -420, 0, -300, -170],                        /* el hueco hacia el fondo, estrecho y altísimo */
    huyen: [0, 700, 1.3, -150, 60, -100, -150],                         /* corren hacia la cámara; detrás, el Ratón llenándolo entero */
    arriba: [0, 1300, .75, -900, -200, 0, -60] },                       /* contrapicado: las pilastras y los travesaños como arcos */
  tesoro: {
    general: [0, 1250, .48, -420, 60, -1000, -260],                     /* la montaña entera, brillando, con los tres al pie */
    pie: [-600, 900, .95, -300, 60, -300, -180],                        /* llegan: el pie de la montaña y la ladera por donde suben */
    suben: [-850, 1050, 1.25, -420, 40, 100, -380],                     /* de puntillas por la ladera izquierda (D.camino) */
    cima: [0, 1200, 1.35, -600, 40, 250, -760],                         /* la meseta: el cepo con la Llave y el Ratón enroscado (algo picado) */
    engancha: [-330, 1170, 1.25, -590, 40, 150, -660],                  /* SKI en D.engancha, la anilla a 470 cm */
    pliego: [430, 1100, 2.2, -620, 60, 500, -700],                      /* Pliego sentado en lo alto del montón */
    brazo: [520, 716, 2.6, -70, 40, 300, -120],                         /* el brazo de porcelana, de cerca */
    orden: [-260, 630, 1.25, -20, 40, -200, -480] },                    /* los botones por colores (picado) */
  rellano: {
    general: [0, 900, .58, -260, 80, -1300, -820],                      /* el rellano entero: el disco, la pared, la barandilla y el escalón */
    gira: [0, 900, .68, 40, 30, -500, -1500],                           /* EL PLANO BONITO: picado sobre el disco girando, el mecanismo debajo */
    cenital: [0, 900, .62, 0, 0, 100, -2600],                           /* casi desde arriba: la caja de música entera */
    mecanismo: [0, 470, 1.9, 60, 120, -150, -460],                      /* asomados al borde: el cilindro con púas y el peine */
    pareja: [300, 900, 1.6, -100, 60, 100, -380],                       /* una pareja en su platillo, de cerca */
    ejercitos: [0, 900, .85, -140, 60, -500, -420],                     /* antes de girar: los dos ejércitos frente a frente */
    pared: [-700, 1700, .95, -420, 20, 400, -320],                      /* la tira de papel y la placa */
    placa: [-700, 1750, 1.55, -390, 0, 900, -360],                      /* la placa de la cuerda general */
    cerradura: [-700, 1750, 2.6, -300, 30, 1200, -260],                 /* SKI metiendo la Llave en la cerradura */
    agujero: [-1150, 1700, 1.3, -170, 60, 700, -160],                   /* salen del tabique por el agujero del rodapié */
    escala: [-1350, 770, 1.35, -160, 40, -150, -200],                   /* los soldados suben por la escala de cerillas */
    escalon: [1000, 1450, 1.0, -330, 40, 300, -300] },                  /* las muñecas bajan por el libro del escalón */
  pasada: {
    frascos: [-170, 760, 4.07, -175, 0, 330, -175, -1225],              /* los recipientes (el de ALM_ENC_SK.frascos.cinco) con el nuevo */
    antebrazo: [-90, 800, 5.6, -128, 0, 600, -120, -1450],              /* el frasco nuevo «Antebrazo dcho.» */
    vacias: [100, 760, 1.05, -150, 30, -250, -130],                     /* las estanterías otra vez de pie */
    pelusa: [-60, 726, 4.5, -20, 60, 450, -30] },                         /* la pelusa que los ve pasar */
  forja: {
    general: [0, 1800, .5, -380, 40, -500, -240],                       /* la cornisa, la sima, los martinetes y Brann, pequeño contra el fuego */
    aterrizan: [-60, 700, 1.15, -150, 120, -100, -160],                 /* aterrizan en la piedra negra (Brann al fondo, por encima) */
    brann: [140, 1780, 1.25, -190, 40, 500, -60],                       /* Brann de espaldas, contrapicado, contra el fuego */
    reconoce: [-20, 900, 1.1, -200, 80, 150, -150],                     /* por encima del hombro de SKI (en D.suelo.ski), Brann al fondo */
    yunque: [-760, 1840, 2.2, -150, 60, 900, -160] },                   /* un martinete y sus chispas */
};

/* =====================================================================
   BANCO DE PRUEBAS (pruebas/tabique.js): tabPruebaSK(sitio, t, o). sitio: 'dentro' | 'nave' | 'tesoro' | 'rellano' | 'pasada' | 'forja' |
   'caida' | 'cosas'. o.plano (nombre del encuadre o el encuadre), o.plano2 + o.u (entre dos), o.pan (travelling: cm que se suman a x, o a z en la
   nave), o.ski / o.brusca / o.pliego: [[x, z, opciones]…], o.figs: [[que, x, z, opciones]…] (los juguetes: los de K3 si existen, si no tabFiguraSK),
   o.parejas (true: las 20 parejas del rellano), o.cepo (el cepo y la Llave en sus anclas del tesoro), o.raton (el Ratón enroscado: ancla del tesoro),
   o.lluvia (opciones de tabLluviaSK), o.marcas (los sitios de D, rotulados) y las opciones del decorado
   ===================================================================== */
function tabJugueteSK(put_, t, que, x, z, o = {}) {
  if (que === 'soldado' && typeof jugSoldadoSK === 'function') return jugSoldadoSK(put_, t, x, z, { anim: 'firme', ...o });
  if (que === 'coronel' && typeof jugCoronelSK === 'function') return jugCoronelSK(put_, t, x, z, o);
  if (que === 'muneca' && typeof jugMunecaSK === 'function') return jugMunecaSK(put_, t, x, z, o);
  if (que === 'marquesa' && typeof jugMarquesaSK === 'function') return jugMarquesaSK(put_, t, x, z, o);
  const f = { coronel: 'soldado', marquesa: 'muneca' }[que] || que; return tabFiguraSK(put_, t, f, x, z, { alto: o.y, dir: o.dir, k: o.k, sem: o.sem }); }
function tabPruebaSK(sitio, t, o = {}) {
  const E = TAB_ENC_SK[sitio] || {}, enc = p => (p && typeof p === 'object') ? p : E[p], pl = enc(o.plano) || Object.values(E)[0];
  if (pl) { const c = o.plano2 ? tabCamSK(pl, enc(o.plano2), o.u ?? .5) : tabCamSK(pl); if (o.pan) { if (sitio === 'nave') c.z += o.pan; else c.x += o.pan; } camSet(c); }
  if (sitio === 'caida') { tabCaidaSK(t, o.t0 ?? t - 1, { dur: 3 }); return; }
  if (sitio === 'cosas') { fill('rgb(70,60,54)'); lightsBegin(); T0(); const P0 = poly3([[-3000, 0, 4000], [3000, 0, 4000], [3000, 0, CAM.z + 20], [-3000, 0, CAM.z + 20]]); if (P0) { ctx.fillStyle = 'rgb(150,120,90)'; ctx.fill(P0); }
    const L = ['dedal', 'lapiz', 'dado', 'puzle', 'puzle2', 'zapato', 'brazo', 'moneda', 'pendiente', 'aguja', 'cerilla', 'alfiler', 'ficha', 'carrete', 'palillo'];
    L.forEach((n, i) => tabCosaPonSK(put, n, -1300 + (i % 8) * 360, 0, 900 + Math.floor(i / 8) * 400)); for (let i = 0; i < 11; i++) tabBotonSK(put, -1300 + i * 120, 0, 650, { ci: i }); tabBotonSK(put, 1200, 0, 640, { ci: 3, k: 1.6 });
    ['soldado', 'muneca', 'cepo', 'llave', 'raton'].forEach((q, i) => tabFiguraSK(put, t, q, [-1100, -700, -100, 500, 400][i], [1800, 1800, 1700, 1700, 2600][i], { alto: q === 'llave' ? 20 : 0 }));
    if (typeof skiSK === 'function') skiSK(put, t, 0, 640, { ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(600) : {}), dir: -1 });
    flush(); postFx(T, { tone: [255, 240, 226], vig: .6, paper: .03 }); return; }
  const fn = { dentro: tabDentroSK, nave: tabDentroSK, tesoro: tabTesoroSK, rellano: tabRellanoSK, pasada: tabPasadaSK, forja: tabForjaSK }[sitio]; if (!fn) return;
  const q = { ...o }; if (sitio === 'nave') q.vista = 'nave';
  return fn(put, t, { ...q, items: (put_, tt, D) => {
    const sk = (x, z, so = {}) => typeof skiSK === 'function' && skiSK(put_, tt, x, z, { ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(600) : {}), ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [x, z, so] of o.ski || []) sk(x, z, so);
    for (const [x, z, so = {}] of o.brusca || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [x, z, so = {}] of o.pliego || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'pliego', x, z, { ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [que, x, z, so = {}] of o.figs || []) tabJugueteSK(put_, tt, que, x, z, { ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    if (o.parejas && D.parejas) for (const P of D.parejas) { tabJugueteSK(put_, tt, P.anillo === 2 ? 'coronel' : 'soldado', P.s[0], P.s[1], { dir: P.s[2], sem: P.i, cuerda: o.cuerda, anim: 'baila' }); tabJugueteSK(put_, tt, P.anillo === 2 ? 'marquesa' : 'muneca', P.m[0], P.m[1], { dir: P.m[2], sem: P.i, cuerda: o.cuerda, anim: 'baila' }); }
    if (o.ejercitos && D.filas) { D.filas.soldados.forEach(([x, z, d], i) => tabJugueteSK(put_, tt, i ? 'soldado' : 'coronel', x, z, { dir: d, sem: i })); D.filas.munecas.forEach(([x, z, d], i) => tabJugueteSK(put_, tt, i ? 'muneca' : 'marquesa', x, z, { dir: d, sem: i })); }
    if (o.cepo && D.cepo) { tabFiguraSK(put_, tt, 'cepo', D.cepo[0], D.cepo[2], { alto: D.cepo[1] }); tabFiguraSK(put_, tt, 'llave', D.cepo[0] + 10, D.cepo[2] - 4, { alto: D.cepo[1] + 26 }); }
    if (o.raton && D.raton) tabFiguraSK(put_, tt, 'raton', D.raton.x, D.raton.z + 60, { alto: D.raton.alto - 30, dir: -1 });
    if (o.ratonPersigue) tabFiguraSK(put_, tt, 'raton', o.ratonPersigue[0], o.ratonPersigue[1], { dir: o.ratonPersigue[2] ?? 1, k: o.ratonPersigue[3] ?? 1 });
    if (o.lluvia) tabLluviaSK(put_, tt, o.lluvia);
    if (o.brilla) tabBrillaSK(put_, tt, o.brilla);
    if (o.marcas) put_(CAM.z + 20, () => { ctx.save(); ctx.font = '700 15px monospace'; ctx.textAlign = 'center'; const mk_ = (p, s, c) => { if (!p || p[2] - CAM.z < 30) return; const q2 = PJ(p[0], -p[1], p[2]); ctx.fillStyle = c; ctx.fillRect(q2[0] - 3, q2[1] - 3, 6, 6); ctx.fillText(s, q2[0], q2[1] - 8); };
      for (const k in D.suelo || {}) mk_([D.suelo[k][0], 0, D.suelo[k][1]], k, '#fff');
      for (const k of ['entrada', 'salida', 'engancha', 'llegan', 'agujero', 'brann']) if (D[k]) mk_([D[k][0], 0, D[k][1]], k, '#5f5');
      for (const k of ['cepo', 'anilla', 'pliego', 'brazo', 'ojo', 'cerradura', 'pelusa']) if (Array.isArray(D[k]) && D[k].length === 3) mk_(D[k], k, '#f55');
      (D.camino && Array.isArray(D.camino) ? D.camino : []).forEach((p, i) => mk_([p[0], D.altoSK ? D.altoSK(p[0], p[1]) : 0, p[1]], 'c' + i, '#8f8'));
      (D.escala || []).forEach((p, i) => mk_([p[0], -p[1], p[2]], 'e' + i, '#fa0')); (D.escalon || []).forEach((p, i) => mk_(p, 's' + i, '#fa0')); (D.rampa || []).forEach((p, i) => mk_(p, 'r' + i, '#fa0'));
      (D.yunques || []).forEach((p, i) => mk_([p[0], 0, p[1]], 'y' + i, '#fa0')); (D.haces || []).forEach((p, i) => mk_([p.x, 0, p.z], 'h' + i, '#ff5')); ctx.restore(); });
  } });
}
/* =====================================================================
   LA CARGA: solo en el capítulo 6 (en los demás, este archivo no pinta nada: todo es perezoso)
   ===================================================================== */
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Clavando montantes por dentro de la pared…', () => { if (!tabEsCap6SK()) return; tabDentroPintaSK(); tabTesoroPintaSK(); }],
  ['Dando cuerda a la casa…', () => { if (!tabEsCap6SK()) return; tabRellanoPintaSK(); tabForjaPintaSK(); tabBrannLzSK(); }]);

/* =====================================================================
   SKI · LOS NEGOCIADOS DE BAJAMAR (capítulo 4, «Precio por kilo») Y EL ALMACÉN DEL FINAL · agente E2 · prefijo neg / NEG_
   Cinco interiores bajo el agua (un ministerio viejo: sillería verde botella, latón, madera hinchada, archivadores hasta el techo, coral
   por los rincones) y el almacén de siempre con lo que estrena este final. Cada sitio lleva su ficha (planta, opciones, D) encima de su
   función:
     aduanaSK       la báscula del tamaño de una plaza: el plato, la esfera con su aguja (o.aguja), la campana y las luces (o.alarma)
     depositoSK     la estantería de los lotes con el sitio de SKI entre el 30 y el 32; la puerta por la que entra una sombra (o.sombra)
     ventanillasSK  el muro de ventanillas (huecos de verdad), el marcador (o.turno), el dispensador y la puerta de Estoque (o.puerta)
     subastasSK     el estrado, las gradas, la primera fila, la pista del duelo, la columna de expedientes (o.clava), el reloj (o.hora) y
                    la sirena (o.sirena)
     selloSK        la catedral: el Sello Mayor (o.cara, o.cae), el acta, la rueda, la palanca y la soga (o.cabo)
     almacenSK      envuelto: o.pieIzq, o.dePie, o.polvo, o.hueco (negHuecoSK). Sin esas opciones, el de siempre.
   EL CONTRATO (el de 23_varadero.js): camSet(cEnc(...NEG_ENC_SK.sitio.plano)) → D = xxxSK(put, t, o) → personajes → flush(); D.fin();
   o con o.items: (put_, t, D) => {…} lo hace todo el decorado. D trae fin, luz(x, y, z) → {k, col}, luzSK(x, y, z) (el o.luz de skiSK /
   monstruoSK), altoSK(x, z) (el alto del suelo ahí: el plato, la mesa del sello, las gradas…), opcSK(x, z, extra) → {y, luz, borde,
   sombraCol, sombraA} listo para skiSK / monstruoSK (lo pintado y lo pisado salen de la misma tabla), y los SITIOS de cada sala
   (coordenadas [x, z] en el suelo o [x, alto, z] con el alto en cm hacia arriba: y del motor = −alto). Las mismas tablas están en
   NEG_ADUANA_SK, NEG_DEPOSITO_SK, NEG_VENT_SK, NEG_SUB_SK, NEG_SELLO_SK y NEG_ALMACEN_SK.
   Opciones comunes de los cinco interiores: luces (0…1 los farolillos), rayos (0…1 los haces de las vidrieras), causticas (0…1), agua
   (0…1 motas y burbujas), grado (0…1 el tinte verde botella, dentro del tono del postFx), velo (0…1, de serie 0: el velo de E1), aguaPropia
   (true: el respaldo de aquí aunque exista bajAguaSK), temblor ([[t0, x, z, k]…], como tiembleSK), items, post, tono.
   TODO es función de t (aguja, campana, alarma, sombra, turno, puerta, hojas de la columna, sirena, dado, tinta, soga, motas, burbujas).
   EL AGUA es la de E1 (bajAguaSK, 24_bajamar.js: cáusticas sobre el suelo, motas y burbujas por capas, sin sus rayos de superficie); si
   no existe o falla, el respaldo de aquí (negCausticasSK, negMotasSK). Los haces de luz van en la capa de luz del motor (media resolución).
   LA CARGA: en el capítulo 4 (typeof SKBAJ !== 'undefined') se pinta todo al cargar (~1,8 s); en otro capítulo, nada hasta el primer uso.
   OJO (lección): con la cámara DENTRO de la sala, hplane reparte sus 140 tiras hasta 12 cm delante de la cámara y lo horneado en el suelo
   (una alfombra, un aro) sale movido: aquí los suelos van con negPlanoSK (tiras de 8 unidades de pantalla).
   Banco de pruebas: negPruebaSK(sitio, t, {plano, ski, brusca, pliego, sitios…}); hoja: cap4/pruebas/negociados.js → out/hoja_negociados.png
   ===================================================================== */
const NEG_SK = {};                                    /* lo pintado (la primera vez que se usa, o en la carga del capítulo 4) */
const PAL_NEG_SK = {
  piedra: [[8, 22, 34], [14, 38, 52], [24, 58, 72], [40, 82, 94], [64, 110, 118], [98, 142, 142], [142, 178, 170]],      /* la sillería de Bajamar: verde botella azulado */
  madera: [[14, 18, 22], [28, 32, 34], [48, 48, 44], [74, 68, 54], [104, 90, 66], [136, 118, 84], [170, 150, 108]],     /* madera hinchada, con verdín */
  laton: [[44, 30, 16], [88, 60, 24], [140, 100, 36], [190, 146, 54], [228, 190, 90], [250, 226, 146], [255, 246, 210]],
  coral: [[92, 34, 52], [146, 54, 66], [196, 84, 82], [230, 126, 106], [246, 176, 148], [255, 220, 196]],
  papel: [[96, 110, 108], [140, 150, 138], [184, 186, 160], [216, 212, 182], [238, 232, 206], [250, 246, 228]],
  tinta: [[8, 16, 56], [16, 34, 110], [28, 60, 170], [56, 100, 214], [110, 156, 240]],
  botella: [[4, 22, 24], [8, 40, 38], [16, 62, 54], [30, 90, 74], [56, 124, 98], [100, 164, 130]],
  vidrio: [[20, 70, 90], [40, 120, 136], [80, 170, 176], [140, 214, 208], [210, 246, 234]],
  hierro: [[10, 14, 20], [22, 28, 36], [40, 48, 58], [66, 76, 86], [100, 112, 120]],
  caucho: [[60, 14, 18], [104, 24, 28], [150, 40, 40], [190, 66, 58], [224, 110, 92]],
  terciopelo: [[40, 8, 24], [78, 14, 36], [120, 26, 50], [160, 46, 66]],
};
const NEG_AMBAR_SK = [255, 186, 84], NEG_AGUA_SK = [120, 220, 214], NEG_TINTA_SK = [36, 76, 190];
const NEG_CARGA_SK = { on: false };
const negEsCap4SK = () => NEG_CARGA_SK.on || typeof SKBAJ !== 'undefined';
/* texto en la letra pixel de la serie, centrado en cx (y: el borde de arriba de la celda de 11 filas; las mayúsculas empiezan 2 filas más abajo) */
const negAnchoSK = (s, p) => s.length * 6 * p - p;
function negTextoSK(g, s, cx, y, p, col, somb) { if (typeof pxText !== 'function') return; const x = Math.round(cx - negAnchoSK(s, p) / 2); if (somb) pxText(g, s, x + p, y + p, p, somb); pxText(g, s, x, y, p, col); }
/* cuánto avanza una cosa de 0 a 1 entre t0 y t0 + d (suave); sin t0, 0 */
const negSegSK = (t, t0, d) => t0 == null ? 0 : sm(clamp((t - t0) / d));
/* un sprite pintado con primitivas SIN endurecer el alfa (cristales y vidrios translúcidos) */
function negLienzoSK(w, h, f) { const c = mk(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = false; f(g, w, h, (x, y, ww, hh, col) => { g.fillStyle = typeof col === 'string' ? col : cssc(col); g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(ww)), Math.max(1, Math.round(hh))); }); return c; }

/* ---------- materiales por píxel (X, Y en cm; x, y en píxeles, para el tramado) ---------- */
/* sillería: hiladas de bloques con la junta hundida y el canto con luz */
function negSillarSK(X, Y, x, y, v0, bw = 130, bh = 64) {
  const fila = Math.floor(Y / bh), off = (fila & 1) * bw * .5, col = Math.floor((X + off) / bw), u = X + off - col * bw, v = Y - fila * bh;
  let val = v0 + (hsh(col, fila) - .5) * .13 + N2(X * .06, Y * .06) * .05 + N2(X * .007, Y * .009) * .12;
  if (u < 3 || v < 3) val -= .16; else if (u > bw - 6 || v > bh - 6) val += .05;
  if (hsh(col * 3 + 1, fila * 7) < .08 && N2(X * .1, Y * .1) > .55) val -= .1;          /* un bloque comido por el agua */
  return decRampaSK(PAL_NEG_SK.piedra, val, x, y); }
/* un frente de archivador: cajones de cw × ch con su ranura, la tarjeta en su marco de latón y el tirador (Y hacia arriba) */
function negCajonSK(X, Y, x, y, v0, cw = 64, ch = 42, pal = PAL_NEG_SK.madera) {
  const c = Math.floor(X / cw), f = Math.floor(Y / ch), u = X - c * cw, v = Y - f * ch, du = Math.abs(u - cw / 2), h = hsh(c, f + 40);
  if (u < 2.5 || v < 2.5) return decRampaSK(pal, v0 - .34, x, y);
  if (u > cw - 4.5 || v < 5) return decRampaSK(pal, v0 - .14, x, y);
  if (v > ch * .52 && v < ch * .84 && du < cw * .27) { if (v > ch * .78 || v < ch * .58 || du > cw * .22) return decRampaSK(PAL_NEG_SK.laton, .5 + (v > ch * .78 ? .2 : 0), x, y);
    return h < .12 ? decRampaSK(pal, v0 - .25, x, y) : decRampaSK(PAL_NEG_SK.papel, .7 + h * .2 - ((Math.floor(X / 3) + c) % 3 === 0 && v < ch * .72 ? .35 : 0), x, y); }
  if (v > ch * .22 && v < ch * .36 && du < cw * .13) return decRampaSK(PAL_NEG_SK.laton, v > ch * .31 ? .78 : .4, x, y);
  return decRampaSK(pal, v0 + (h - .5) * .12 + N2(X * .25, Y * .03) * .06 + (v > ch - 5 ? .1 : 0), x, y); }
/* tablas de madera hinchada (a lo largo de X), con verdín en las juntas */
function negTablaSK(X, Y, x, y, v0, tw = 30, pal = PAL_NEG_SK.madera) {
  const tb = Math.floor(Y / tw), e = Y / tw - tb, off = hsh(tb, 5) * 300, sg = Math.floor((X + off) / 260), ex = (X + off) / 260 - sg;
  let val = v0 + (hsh(tb, sg) - .5) * .14 + N2(X * .02, Y * .2 + tb * 3) * .08 - (e < .08 ? .25 : 0) - (ex < .012 ? .2 : 0);
  if (e < .16 && N2(X * .03, tb * 9) > .58) return decRampaSK(PAL_NEG_SK.botella, .5 + N2(X * .2, Y * .2) * .3, x, y);
  return decRampaSK(pal, val, x, y); }
/* el hueco de una ventana ojival (dx desde su eje, dy desde su base; ancho w, alto h): > 0 dentro (la distancia al borde) */
function negOjivaSK(dx, dy, w, h) { const h0 = h - w * .866; if (dy < 0) return dy; if (dy <= h0) return Math.min(w / 2 - Math.abs(dx), dy + .01); return w - Math.hypot(Math.abs(dx) + w / 2, dy - h0); }
/* una vidriera de impresos: cada paño (pw × ph) es un formulario: cabecera, renglones, casillas y, a veces, un sello. u, v en cm desde la esquina de abajo */
const NEG_PANOS_SK = [[250, 232, 176], [196, 232, 226], [250, 206, 170], [214, 240, 196], [236, 214, 240], [255, 244, 214]];
function negVidrieraSK(u, v, x, y, sem = 0, pw = 60, ph = 84) {
  const c = Math.floor(u / pw), f = Math.floor(v / ph), a = u - c * pw, b = ph - (v - f * ph), h = q => hsh(c * 7 + sem, f * 3 + q);
  if (a < 3 || b < 3) return [14, 26, 34];                                                           /* el emplomado */
  let col = NEG_PANOS_SK[Math.floor(h(1) * NEG_PANOS_SK.length)]; const T = PAL_NEG_SK.tinta, tipo = h(2);
  if (b < 14) return tipo < .25 ? [190, 60, 56] : T[2];                                              /* la cabecera */
  if (tipo > .7 && Math.hypot(a - pw * .68, b - ph * .66) < pw * .22) { const d = Math.hypot(a - pw * .68, b - ph * .66) / (pw * .22); return d > .78 || (d < .5 && d > .3) ? (h(4) < .3 ? [200, 60, 60] : T[3]) : col; }   /* el sello */
  if (b > 20 && b < ph - 10 && a > 7 && a < pw - 6) { const r = Math.floor((b - 20) / 9), e = (b - 20) - r * 9;
    if (e > 6 && a < pw - 6 - h(r + 5) * pw * .4) return mixc(col, T[1], .75);                                         /* los renglones */
    if (tipo < .5 && r % 2 === 0 && a < 16 && e < 6 && (e < 1.5 || e > 4.2 || a < 9 || a > 13.5)) return mixc(col, T[1], .75); }   /* las casillas */
  return mixc(col, [255, 255, 255], N2(u * .08, v * .08) * .25); }

/* ---------- piezas comunes ---------- */
/* el farolillo de rape: un globo de vidrio ámbar en su jaula de latón, colgado de una cadena (1,5 cm por píxel) */
function negFarolPintaSK() {
  if (NEG_SK.farol) return NEG_SK.farol; const L = PAL_NEG_SK.laton;
  const c = decPiezaSK(26, 40, (g, w, h, F) => { F(11, 0, 4, 4, L[2]); F(8, 4, 10, 3, L[3]); F(6, 7, 14, 2, L[1]);
    for (let y = 0; y < 22; y++) { const r = Math.round(11 * Math.sin(clamp((y + 2) / 24) * PI) ** .7); for (let x = -r; x <= r; x++) F(13 + x, 9 + y, 1, 1, decRampaSK([[150, 80, 20], [220, 130, 40], [255, 186, 84], [255, 226, 150], [255, 248, 220]], .75 - Math.hypot(x + 3, y - 9) / 16, x + 20, y)); }
    for (const dx of [-8, -3, 3, 8]) for (let y = 0; y < 22; y++) { const r = 11 * Math.sin(clamp((y + 2) / 24) * PI) ** .7; if (Math.abs(dx) < r) F(13 + dx, 9 + y, 1, 1, L[1]); }
    F(4, 19, 18, 1, L[2]); F(7, 31, 12, 2, L[2]); F(10, 33, 6, 3, L[3]); F(12, 36, 2, 4, L[1]); });
  return (NEG_SK.farol = decSprSK(c, 1.5, .5)); }
/* F = { x, y (la base del farol), y0 (de dónde cuelga), z, i }: la cadena, el farol y su luz (k 0…1) */
function negFarolSK(t, F, k = 1) {
  if (F.z - CAM.z < 20) return; const S = negFarolPintaSK(), sw = Math.sin(t * .7 + F.i * 2.1) * 5, s = PS(F.z), a = PJ(F.x, F.y0, F.z), b = PJ(F.x + sw, F.y - 60, F.z), fl = k * (.9 + .1 * Math.sin(t * 2.3 + F.i * 5));
  ctx.strokeStyle = 'rgb(60,44,24)'; ctx.lineWidth = Math.max(1 / U, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  decBillSK(S, F.x + sw, F.y, F.z); const c = PJ(F.x + sw, F.y - 30, F.z);
  if (fl > .02) { LGT(c[0], c[1], (F.r ?? 420) * s, '255,180,90', .42 * fl); LGF(c[0], c[1], 46 * s, '255,226,160', .5 * fl); } }
/* un poste de cola (latón, con su bola) y la cuerda de terciopelo entre dos postes */
function negPosteSK(x, z, alto = 92) { if (z - CAM.z < 20) return; const L = PAL_NEG_SK.laton; sombraContacto(x - 9, x + 9, z - 6, z + 6, { round: true, a: .4, r: 8 });
  cil3([x, 0, z], [x, -5, z], 12, L[1], { shine: .4 }); cil3([x, -5, z], [x, -alto, z], 3.2, L[3], { shine: .9 }); const p = PJ(x, -alto - 5, z), s = PS(z);
  ctx.fillStyle = cssc(L[4]); ctx.beginPath(); ctx.arc(p[0], p[1], 6.5 * s, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(L[6]); ctx.fillRect(p[0] - 3.5 * s, p[1] - 3.5 * s, Math.max(1 / U, 2 * s), Math.max(1 / U, 2 * s)); }
function negCuerdaSK(a, b, alto = 84, col = PAL_NEG_SK.terciopelo[2], cae = 20) { if (Math.min(a[1], b[1]) - CAM.z < 20) return; const p = PJ(a[0], -alto, a[1]), q = PJ(b[0], -alto, b[1]), m = PJ((a[0] + b[0]) / 2, -alto + cae * 2, (a[1] + b[1]) / 2), s = PS((a[1] + b[1]) / 2);
  ctx.lineCap = 'round'; for (const [c2, w, dy] of [[shc(col, -.45), 5.4, .8], [col, 4, 0], [shc(col, .3), 1.2, -1.1]]) { ctx.strokeStyle = cssc(c2); ctx.lineWidth = Math.max(1 / U, w * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] + dy * s); ctx.quadraticCurveTo(m[0], m[1] + dy * s, q[0], q[1] + dy * s); ctx.stroke(); } }
/* una mata de coral (abanico de ramas) y un alga que se mece: se pintan una vez por variante (2 cm por píxel) */
function negCoralPintaSK(i) {
  const key = 'coral' + i; if (NEG_SK[key]) return NEG_SK[key]; const r = mulberry32(300 + i * 17), C = [PAL_NEG_SK.coral, [[70, 30, 80], [116, 50, 120], [160, 84, 160], [206, 130, 196], [236, 186, 226]], [[120, 70, 20], [180, 110, 30], [226, 160, 50], [250, 206, 100], [255, 236, 170]]][i % 3];
  const c = decPiezaSK(60, 70, (g, w, h, F) => { const rama = (x, y, an, L, gr, n) => { for (let k = 0; k < L; k++) { const px = x + Math.cos(an) * k, py = y + Math.sin(an) * k; F(px - gr / 2, py, Math.max(1, gr), 1, decRampaSK(C, .35 + (1 - k / L) * .1 + (px < 30 ? .25 : 0) + r() * .1, Math.round(px), Math.round(py))); }
      const ex = x + Math.cos(an) * L, ey = y + Math.sin(an) * L; if (n > 0) { rama(ex, ey, an - .35 - r() * .4, L * (.6 + r() * .25), Math.max(1, gr - 1), n - 1); rama(ex, ey, an + .35 + r() * .4, L * (.6 + r() * .25), Math.max(1, gr - 1), n - 1); } else { F(ex - 1, ey - 1, 3, 3, C[4]); } };
    rama(30, 69, -PI / 2 + (r() - .5) * .2, 18, 5, 3); rama(22, 69, -PI / 2 - .5, 10, 3, 2); rama(40, 69, -PI / 2 + .55, 12, 3, 2); });
  return (NEG_SK[key] = decSprSK(c, 2, .5)); }
function negAlgaSK(t, x, z, alto = 160, sem = 0, col = PAL_NEG_SK.botella) { if (z - CAM.z < 30) return; const s = PS(z), n = 9; ctx.lineCap = 'round';
  for (let j = 0; j < 3; j++) { const h = q => hsh(sem * 7 + j, q), bx = x + (j - 1) * 9, L = alto * (.6 + h(1) * .4); ctx.strokeStyle = cssc(col[2 + j]); ctx.lineWidth = Math.max(1 / U, (5 - j) * s); ctx.beginPath();
    for (let k = 0; k <= n; k++) { const u = k / n, p = PJ(bx + Math.sin(t * .8 + u * 3 + h(2) * 9) * 16 * u + (h(3) - .5) * 20 * u, -L * u, z); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); } }
/* un tubo neumático de latón con vidrio a lo largo de x (de x0 a x1, a la altura y, en z), por el que viajan cápsulas con expedientes */
function negTuboSK(t, x0, x1, y, z, o = {}) { if (z - CAM.z < 30) return; const r = o.r ?? 13, L = PAL_NEG_SK.laton, a = PJ(x0, y, z), b = PJ(x1, y, z), s = PS(z), rr = r * s;
  ctx.fillStyle = 'rgba(120,200,200,.28)'; ctx.fillRect(a[0], a[1] - rr, b[0] - a[0], rr * 2); ctx.fillStyle = 'rgba(220,255,250,.4)'; ctx.fillRect(a[0], a[1] - rr * .7, b[0] - a[0], Math.max(1 / U, rr * .28)); ctx.fillStyle = 'rgba(6,30,40,.4)'; ctx.fillRect(a[0], a[1] + rr * .55, b[0] - a[0], rr * .45);
  const paso = o.paso ?? 240; for (let x = Math.ceil(x0 / paso) * paso; x <= x1; x += paso) { const p = PJ(x, y, z); ctx.fillStyle = cssc(L[2]); ctx.fillRect(p[0] - 5 * s, p[1] - rr * 1.25, 10 * s, rr * 2.5); ctx.fillStyle = cssc(L[4]); ctx.fillRect(p[0] - 5 * s, p[1] - rr * 1.25, 3 * s, rr * 2.5); }
  const n = o.n ?? 2, vel = o.vel ?? 260, Lg = x1 - x0; for (let i = 0; i < n; i++) { const dir = (o.dir ?? 1), u = ((t * vel / Lg * dir + hsh(i, (o.sem ?? 1) + y)) % 1 + 1) % 1, cx = x0 + u * Lg, p = PJ(cx, y, z);
    ctx.fillStyle = cssc(L[3]); ctx.fillRect(p[0] - 16 * s, p[1] - rr * .72, 32 * s, rr * 1.44); ctx.fillStyle = cssc(PAL_NEG_SK.papel[4]); ctx.fillRect(p[0] - 10 * s, p[1] - rr * .72, 20 * s, rr * 1.44); ctx.fillStyle = cssc(PAL_NEG_SK.tinta[2]); ctx.fillRect(p[0] - 6 * s, p[1] - rr * .2, 12 * s, Math.max(1 / U, rr * .3)); } }

/* =====================================================================
   EL AGUA DE LOS INTERIORES. El agua de todo el capítulo es bajAguaSK (E1, 24_bajamar.js): si existe, las capas de delante la usan;
   si no, este respaldo. Lo propio de los interiores va siempre: los haces que bajan de las vidrieras, las cáusticas del suelo
   (dos capas pintadas una vez por sala, que se cruzan), las motas en suspensión (nada cae: todo se posa) y las burbujas.
   ===================================================================== */
function negCausticaPintaSK(wcm, hcm, sem) {
  const cm = 8, P = 104, c = decPixSK(wcm / cm, hcm / cm, (x, y) => { const u = x / P * TAU, v = y / P * TAU, a = Math.sin(u * 2 + Math.sin(v * 3 + sem) * 1.2) + Math.sin(v * 2 + Math.sin(u * 3 + sem * 1.7) * 1.2), b = Math.sin((u + v) * 3 + Math.sin(u * 2 - v + sem) * 1.5),
    k = Math.max(1 - Math.min(1, Math.abs(a) * 1.5), (1 - Math.min(1, Math.abs(b) * 2.4)) * .7); if (k < .42) return null; return [190, 255, 236, Math.round(255 * Math.min(1, (k - .42) * 1.7))]; });
  return decTexSK(c, cm); }
/* C = [capaA, capaB] (negCausticaPintaSK), R = {x0, x1, z0, z1, y}: se dibuja justo después del suelo */
function negCausticasSK(t, C, R, k = 1) {
  if (k <= .01 || !C) return; const f = .5 + .5 * Math.sin(t * .9), dx = Math.sin(t * .31) * 46, dz = Math.cos(t * .27) * 34, y = R.y ?? -.4;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = false;
  hplane(C[0], R.x0 + dx, R.x1 + dx, R.z0 + dz, R.z1 + dz, y, { a: .2 * k * (.3 + .7 * f), n: 36, noclip: true });
  hplane(C[1], R.x0 - dx, R.x1 - dx, R.z0 - dz, R.z1 - dz, y, { a: .2 * k * (1 - .7 * f), n: 36, noclip: true }); ctx.restore(); }
/* haces de luz que bajan por el agua: [x, y0 (arriba), z, ancho, dx (cuánto se van de lado al bajar), y1 (hasta dónde; 0), color]. Van a la
   capa de luz del motor (media resolución, se compone una vez al final): no cuestan una pasada de pantalla */
function negRayosSK(t, L, k = 1) {
  if (k <= .01 || !lca) return; LUSE[0] = LDIRTY[0] = 1;
  L.forEach(([x, y0, z, w, dx = 0, y1 = 0, col = NEG_AGUA_SK], i) => { if (z - CAM.z < 60) return; const a = k * (.7 + .3 * Math.sin(t * .6 + i * 1.7)), sw = Math.sin(t * .23 + i) * w * .12,
    P = poly3([[x - w / 2, y0, z], [x + w / 2, y0, z], [x + dx + w * .9 + sw, y1, z], [x + dx - w * .9 + sw, y1, z]]); if (!P) return; const p0 = PJ(x, y0, z), p1 = PJ(x + dx, y1, z), g = lca.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
    g.addColorStop(0, cssc(col, .2 * a)); g.addColorStop(.7, cssc(col, .07 * a)); g.addColorStop(1, cssc(col, 0)); lca.fillStyle = g; lca.fill(P); }); }
/* motas en suspensión en una caja B = {x0, x1, y0, y1, z0, z1}: bajan muy despacio y derivan; repartidas en o.bandas de profundidad */
function negMotasSK(put_, t, B, n = 70, o = {}) {
  const col = o.col || [190, 240, 230], bandas = o.bandas || 2;
  for (let b = 0; b < bandas; b++) put_(lerp(B.z0, B.z1, (b + .5) / bandas), () => { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = b; i < n; i += bandas) { const h = q => hsh(i + (o.sem || 0) * 53, q), z = lerp(B.z0, B.z1, (b + h(3)) / bandas); if (z - CAM.z < 30) continue;
      const x = lerp(B.x0, B.x1, h(1)) + Math.sin(t * (.2 + h(4) * .2) + h(5) * 9) * 40, y = lerp(B.y0, B.y1, (h(2) + t * (.004 + h(6) * .006)) % 1) + Math.sin(t * .3 + h(7) * 7) * 16, p = PJ(x, y, z), r = Math.max(1 / U, (1.2 + h(8) * 2.2) * PS(z));
      ctx.fillStyle = cssc(col, (.12 + .3 * h(9)) * (.6 + .4 * Math.sin(t * 1.3 + h(10) * 30)) * (o.a ?? 1)); ctx.fillRect(p[0], p[1], r, r); } ctx.restore(); }); }
/* un hilo de burbujas que sube desde (x, y, z): o = { n (6), alto (500), r (5), vel (70 cm/s), ancho (30), a, sem }. Sin estado */
function negBurbujasSK(put_, t, x, y, z, o = {}) {
  const n = o.n ?? 6, alto = o.alto ?? 500, r0 = o.r ?? 5, vel = o.vel ?? 70;
  put_(z - (o.dz ?? 0), () => { if (z - CAM.z < 30) return; const s = PS(z); ctx.save(); ctx.lineWidth = Math.max(1 / U, 1.1 * s);
    for (let i = 0; i < n; i++) { const h = q => hsh(i + (o.sem ?? x) * .37, q), per = alto / vel * (.8 + h(1) * .5), u = ((t / per + h(2)) % 1 + 1) % 1, r = r0 * (.5 + h(3)) * (1 + u * .6), bx = x + (h(4) - .5) * (o.ancho ?? 30) + Math.sin(t * 2.2 + h(5) * 9 + u * 9) * 7 * u, p = PJ(bx, y - u * alto, z), a = clamp(u * 8) * clamp((1 - u) * 4) * (o.a ?? 1), rr = Math.max(1.2 / U, r * s);
      ctx.strokeStyle = `rgba(210,250,246,${.6 * a})`; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, TAU); ctx.stroke(); ctx.fillStyle = `rgba(240,255,252,${.7 * a})`; const q = Math.max(1 / U, rr * .35); ctx.fillRect(p[0] - rr * .5, p[1] - rr * .5, q, q); } ctx.restore(); }); }
/* EL AGUA DE UNA SALA: las cáusticas sobre el suelo R = {x0, x1, z0, z1, y} (se llama con el suelo ya pintado), las motas y las burbujas
   por capas en la lista de profundidad (dentro de la caja B = {x0, x1, y0 (techo), y1, z0, z1}) y el velo final. Con el agua de E1
   (bajAguaSK), la suya (sin sus rayos de superficie: aquí la luz entra por las vidrieras); si no, este respaldo. → { velo(k) }
   o: { agua (1: motas y burbujas; 0 las quita), causticas (1), prof (.6: el color del velo de E1), aguaPropia (true: siempre el respaldo) } */
function negAguaSK(put_, t, o, R, B, clave) {
  const k = o.agua ?? 1, kc = o.causticas ?? 1;
  if (typeof bajAguaSK === 'function' && o.aguaPropia !== true) { try { const A = bajAguaSK(t, { put: put_, prof: o.prof ?? .6, suelo: kc > .01 ? R : null, causticas: kc, rayos: 0, particulas: k, burbujas: k * .7, suelo0: -4, techo: B.y0, sem: 5 }); return { velo: g => A.velo(g), baj: true }; } catch (e) { /* si su firma cambia, el respaldo */ } }
  if (kc > .01) { const C = NEG_SK['cau' + clave] || (NEG_SK['cau' + clave] = [negCausticaPintaSK(R.x1 - R.x0, R.z1 - R.z0, 1), negCausticaPintaSK(R.x1 - R.x0, R.z1 - R.z0, 4.2)]); negCausticasSK(t, C, R, kc); }
  if (k > .01) negMotasSK(put_, t, { ...B, z0: Math.max(B.z0, CAM.z + 150) }, 90, { bandas: 3, a: k });
  return { velo: () => {} }; }
/* EL CIERRE DE UN NEGOCIADO: lo propio de la sala (def.antesLuz) y las luces. El grado verde botella (o.grado 0…1) va dentro del tono del
   postFx (no cuesta una pasada; el lienzo del tono se rehace si el grado cambia: mejor fijo por plano). o.velo (0…1; de serie 0) añade
   además el velo de profundidad de E1 (soft-light a pantalla completa, ~1 ms) */
function negCierreSK(t, o, AG, def = {}) {
  const g = Math.round(clamp(o.grado ?? 1) * 20) / 20, tn = def.tono || [212, 244, 255], gc = def.gradoCol || [150, 214, 222], ga = (def.gradoA ?? .24) * g, tono = o.tono || tn.map((v, i) => Math.round(v * (1 - ga + ga * gc[i] / 255)));
  return decCierreSK({ ...o, tono }, { vig: .8, ...def, tono, antesLuz: () => { if (def.antesLuz) def.antesLuz(); if (AG.baj && (o.velo ?? 0) > .01) AG.velo(o.velo); } }); }
/* la luz de un personaje bajo el agua, en el formato de o.luz de skiSK / monstruoSK: k (0…1: cuánta luz le llega) y el color de la sala */
const negLuzSK = (k, col = NEG_AGUA_SK, a = .1) => [clamp(.62 + k * .38), { col, a: a * (.5 + k), modo: 'screen' }];
/* lo que hay que pasarle a skiSK / monstruoSK para que pise y se vea: { y (el alto del suelo ahí), luz, borde (filo de agua), sombraCol, sombraA } */
function negOpcSK(D, x, z, ex = {}) { const y = D.altoSK ? D.altoSK(x, z) : 0; return { y, luz: D.luzSK(x, -y - 80, z), borde: { col: [200, 255, 240], a: .38, lado: 'arriba' }, sombraCol: '4,16,26', sombraA: .34, ...ex }; }
/* ---------- salas ---------- */
/* las texturas de una sala R = {x0, x1, z0, z1, top} pintadas por píxel EN COORDENADAS DEL MUNDO: F.fondo(X, Y, x, y) (Y: alto sobre el suelo;
   devolver null deja un hueco), F.lado(z, Y, der, x, y), F.suelo(X, z, x, y), F.techo(X, z, x, y). cm: {fondo: 3, lado: 4, suelo: 4, techo: 12}
   → { sala (para setSalaSK), c {fondo, suelo, izq, der}: los lienzos, pf(X, Y) / ps(X, z): el píxel del lienzo del fondo / del suelo } */
function negSalaPintaSK(R, F, cm = {}) {
  const H_ = -R.top, Wd = R.x1 - R.x0, L = R.z1 - R.z0, cf = cm.fondo ?? 3, cl = cm.lado ?? 4, cs = cm.suelo ?? 4;
  const fondo = setTexPintaSK(Wd, H_, cf, (X, Yd, x, y) => F.fondo(X + R.x0, H_ - Yd, x, y)), lado = der => setTexPintaSK(L, H_, cl, (Zc, Yd, x, y) => F.lado(der ? R.z1 - Zc : R.z0 + Zc, H_ - Yd, der, x, y)), izq = lado(false), der = lado(true);
  const suelo = setTexPintaSK(Wd, L, cs, (X, Zd, x, y) => F.suelo(X + R.x0, R.z1 - Zd, x, y)), techo = F.techo ? setTexPintaSK(Wd, L, cm.techo ?? 12, (X, Zd, x, y) => F.techo(X + R.x0, R.z1 - Zd, x, y)) : null;
  return { sala: { suelo: suelo.T, techo: techo && techo.T, fondo: fondo.T, izq: izq.T, der: der.T }, c: { fondo: fondo.c, suelo: suelo.c, izq: izq.c, der: der.c },
    pf: (X, Y) => [Math.round((X - R.x0) / cf), Math.round((H_ - Y) / cf)], ps: (X, z) => [Math.round((X - R.x0) / cs), Math.round((R.z1 - z) / cs)] }; }
/* una estantería pintada (fondos y paredes): celdas de cw × ch con su montante, su balda y un bulto en cada una (caja con etiqueta, barril,
   legajos atados, frascos). u, v en cm (v hacia arriba) */
function negEstanteSK(u, v, x, y, v0 = .4, cw = 120, ch = 110, sem = 0) {
  const c = Math.floor(u / cw), f = Math.floor(v / ch), a = u - c * cw, b = v - f * ch, M = PAL_NEG_SK.madera, h = q => hsh(c * 5 + sem, f * 3 + q);
  if (a < 7) return decRampaSK(M, v0 + .1 - (a > 5 ? .2 : 0), x, y);
  if (b < 8) return decRampaSK(M, v0 + (b > 6 ? .22 : .04), x, y);
  const tipo = Math.floor(h(1) * 6), w = cw * (.5 + h(2) * .32), al = (ch - 14) * (.45 + h(3) * .5), x0 = 7 + (cw - 7 - w) * h(4), du = a - x0, dv = b - 8;
  if (tipo < 5 && du > 0 && du < w && dv < al) { const e = Math.min(du, w - du, al - dv);
    if (tipo === 0 || tipo === 4) { if (dv > al * .3 && dv < al * .62 && du > w * .3 && du < w * .7) return decRampaSK(PAL_NEG_SK.papel, .3 + v0 * .8 - ((Math.floor(du / 2.5) % 3 === 0 && dv < al * .5) ? .3 : 0), x, y);
      return decRampaSK(M, v0 + .12 + (h(5) - .5) * .14 - (e < 3 ? .2 : 0) - (Math.floor(dv / 14) !== Math.floor((dv + 2.5) / 14) ? .14 : 0), x, y); }
    if (tipo === 1) { const q = du / w; return decRampaSK(Math.abs(dv / al - .25) < .05 || Math.abs(dv / al - .75) < .05 ? PAL_NEG_SK.laton : M, v0 + .3 - Math.abs(q - .35) * .6, x, y); }
    if (tipo === 2) { if (Math.abs(du - w / 2) < 2) return decRampaSK(PAL_NEG_SK.coral, .4, x, y); return decRampaSK(PAL_NEG_SK.papel, .1 + v0 * .7 + (Math.floor(dv / 5) % 2) * .14 - (e < 2 ? .2 : 0), x, y); }
    { const k = Math.floor(du / (w / 3)), q = (du - k * w / 3) / (w / 3), hh = al * (.6 + hsh(k + c, f) * .4); if (dv < hh && q > .12 && q < .88) return dv > hh - 5 ? decRampaSK(PAL_NEG_SK.laton, .4, x, y) : decRampaSK(PAL_NEG_SK.botella, .3 + v0 * .7 - Math.abs(q - .35) * .7, x, y); } }
  return decRampaSK(PAL_NEG_SK.botella, .08 + v0 * .16 - dv / ch * .08, x, y); }
/* una etiqueta de cartón colgada de su cordel (1 cm por píxel), con el texto en tinta: «LOTE 30» */
function negTagSK(txt, col) { const key = 'tag' + txt; if (NEG_SK[key]) return NEG_SK[key]; const w = negAnchoSK(txt, 1) + 9, Pp = PAL_NEG_SK.papel;
  const c = decPiezaSK(w, 22, (g, ww, h, F) => { F(w / 2, 0, 1, 7, [150, 120, 90]); F(0, 7, w, 15, Pp[4]); F(0, 7, w, 1, Pp[5]); F(0, 21, w, 1, Pp[2]); F(w - 1, 7, 1, 15, Pp[2]); F(w / 2 - 1, 8, 3, 2, [40, 30, 30]); negTextoSK(g, txt, w / 2 + .5, 9, 1, cssc(col || PAL_NEG_SK.tinta[1])); });
  return (NEG_SK[key] = decSprSK(c, 1, .5)); }
/* un suelo o un techo de sala: hplane con las tiras que hacen falta. (hplane reparte como mucho 140 tiras entre el fondo y 12 cm delante de
   la cámara: con la cámara DENTRO de la sala cada tira mide medio cuadro y lo horneado en el suelo, una alfombra o un aro, se va de sitio;
   aquí se piden tiras de 8 unidades de pantalla (16 en el techo): las que caen fuera del cuadro no se pintan) */
function negPlanoSK(T, R, y, paso = 8) { const zn = Math.max(R.z0, CAM.z + 12); if (zn >= R.z1 || Math.abs(y - CAM.y) < .5) return; const n = clamp(Math.ceil(Math.abs(PJ(0, y, zn)[1] - PJ(0, y, R.z1)[1]) / paso), 4, 8000); hplane(T, R.x0, R.x1, R.z0, R.z1, y, { n }); }
/* setSalaSK con esos planos */
function negSalaSK(put_, S, R) {
  decNitSK(() => { negPlanoSK(S.suelo, R, 0); if (S.techo) negPlanoSK(S.techo, R, R.top, 16); });
  put_(R.z1 + 2, () => decNitSK(() => vplane(S.fondo, [R.x0, R.z1], [R.x1, R.z1], R.top, 0)));
  put_(R.z1 + 1, () => decNitSK(() => { decParedSK(S.izq, R.x0, R.z0, R.z1, R.top, 0, 1); if (S.der) decParedSK(S.der, R.x1, R.z0, R.z1, R.top, 0, -1); })); }

/* =====================================================================
   1 · LA ADUANA (aduanaSK): una sala altísima con una báscula de latón del tamaño de una plaza.
   Planta (cm): suelo y 0, x −1200…1200, z −1200…2400 (la cámara, dentro: cz ≥ −1150); techo −1500. EL PLATO de la báscula, un disco de latón
   en el suelo (PLATO: centro (0, 1150), radio 380, alto 34: quien se pesa va con y: D.plato.alto, o con D.opcSK). Detrás, la columna y LA
   ESFERA (centro (0, −880, 1720), radio 330) con su aguja, la campana encima y las dos luces rojas. El pupitre de don Lenguado a la derecha
   del plato (PUPITRE; él detrás, en LENGUADO; quien declara, en DECLARA). La cola entre cuerdas a la izquierda (COLA: 14 sitios en dos calles),
   las dos galerías del fondo con barandilla (GALERIA: 12 sitios [x, alto 430, z]) y los mirones de la derecha (MIRONES). El trío espera en PASO.
   o: { aguja (0…1: dónde marca; la zona roja «ÉTER» empieza en .8; ver negAgujaSK y negPesaSK), tiembla (0…1: temblor añadido de la aguja),
        alarma (t0: la campana se pone a dar bandazos y las luces rojas laten; alarmaFin: cuándo calla, de serie t0 + 8), peso (0…1: el plato
        cede 6 cm), luces (0…1, los farolillos; 1), rayos (1), causticas (1), agua, grado, temblor, items, post, tono }
   D: { fin, luz, luzSK, altoSK(x, z), opcSK(x, z, ex), plato {x, z, r, alto}, esfera, pupitre, lenguado, declara, paso, cola, galeria,
        mirones, faroles, alarma (0…1: cuánto suena ahora) }
   ===================================================================== */
const NEG_ADUANA_SK = { X0: -1200, X1: 1200, Z0: -1200, Z1: 2400, TECHO: -1500,
  PLATO: { x: 0, z: 1150, r: 380, alto: 34 }, ESFERA: { x: 0, y: -880, z: 1720, r: 330 }, CAMPANA: [0, -1350, 1720], ALARMAS: [[-290, -1170, 1720], [290, -1170, 1720]],
  PUPITRE: { x0: 540, x1: 800, z0: 850, z1: 930, alto: 104 }, LENGUADO: [670, 1000], DECLARA: [440, 800], PASO: [[-330, 520], [-460, 490], [-580, 540]],
  COLA: [], GALERIA: [], MIRONES: [[980, 1500], [1090, 1370], [900, 1720], [1050, 1840]], POSTES: [],
  FAROLES: [{ x: -660, y0: -1500, y: -560, z: 900, i: 0 }, { x: 660, y0: -1500, y: -560, z: 760, i: 1 }, { x: -840, y0: -1500, y: -600, z: 1900, i: 2 }, { x: 840, y0: -1500, y: -600, z: 1900, i: 3 }],
  VENTANAS: [600, 960], CARTELES: ['DECLARE SU EQUIPAJE', 'PESE · PAGUE · PASE'] };
(() => { const Q = NEG_ADUANA_SK; for (let i = 0; i < 7; i++) { Q.COLA.push([-480 - i * 100, 700]); } for (let i = 0; i < 7; i++) Q.COLA.push([-1080 + i * 100, 860]);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) Q.GALERIA.push([s * (520 + i * 122), 430, 2310]);
  for (const z of [620, 780, 940]) for (let x = -1140; x <= -420; x += 240) Q.POSTES.push([x, z]); })();
/* la aguja de una pesada «de éter»: sube, duda temblando y, al final, SALTA a la zona roja (el salto llega en t0 + dur, 2,6 s de serie: es
   cuando suena la campana). o: { de (0), duda (.34), hasta (.93), dur } */
function negAgujaSK(t, t0, o = {}) {
  const v0 = o.de ?? 0; if (t0 == null || t < t0) return v0; const a = t - t0, d = o.dur ?? 2.6, v1 = o.duda ?? .34, v2 = o.hasta ?? .93, ts = d - .3;
  if (a < ts) { const u = a / ts; return lerp(v0, v1, sm(clamp(u * 2.2))) + Math.sin(a * 23) * .012 * clamp(u * 3) + (u > .6 ? Math.sin(a * 41) * .022 * (u - .6) / .4 : 0); }
  const b = a - ts; return Math.min(1.03, v2 + (v1 - v2) * Math.exp(-b * 7) * Math.cos(b * 24)) + (b < 1.4 ? Math.sin(b * 60) * .005 : 0); }
/* una pesada corriente: la aguja sube a v y se queda, con un rebote */
function negPesaSK(t, t0, v = .2, de = 0) { if (t0 == null || t < t0) return de; const a = t - t0; return v + (de - v) * Math.exp(-a * 5) * Math.cos(a * 13); }
function negAduanaPintaSK() {
  if (NEG_SK.aduana) return NEG_SK.aduana; const Q = NEG_ADUANA_SK, P = PAL_NEG_SK, H_ = -Q.TECHO, LZ = Q.Z1 - Q.Z0, L = P.laton;
  /* el vidrio de una ventana: la luz del agua de fuera, más clara arriba, con el emplomado en rombos */
  const vidrio = (dx, dy, x, y, alto) => { if (Math.abs(dx) < 4 || Math.abs(((dx + dy * .6) % 60 + 60) % 60) < 3 || Math.abs(((dx - dy * .6) % 60 + 60) % 60) < 3) return [16, 40, 52]; return decRampaSK(P.vidrio, .45 + dy / alto * .5 + N2(dx * .05, dy * .03) * .2, x, y); };
  /* ---- el fondo (3 cm por píxel) ---- */
  const fondo = setTexPintaSK(2400, H_, 3, (X, Yd, x, y) => { const Xw = X - 1200, Y = H_ - Yd, ax = Math.abs(Xw);
    /* el nicho de la báscula: un arco ojival enorme con el fondo de azulejo verde botella */
    { const d = negOjivaSK(Xw, Y, 840, 1420); if (d > 0) { if (d < 12) return decRampaSK(L, .62 - d / 30, x, y); if (d < 20) return decRampaSK(L, .2, x, y);
        const u = ((Xw + 4000) % 56) / 56, v = (Y % 56) / 56, jt = u < .07 || v < .07; return decRampaSK(P.botella, (jt ? .1 : .3 + hsh(Math.floor((Xw + 4000) / 56), Math.floor(Y / 56)) * .14) - d / 2600 + (Y < 40 ? -.1 : 0) + (!jt && u + v < .5 ? .08 : 0), x, y); }
      if (d > -30) return decRampaSK(P.piedra, .78 + d / 80, x, y); }
    /* las ventanas ojivales de encima de las galerías */
    for (const vx of Q.VENTANAS) { const d = negOjivaSK(ax - vx, Y - 560, 200, 640); if (d > 0) { if (d < 9) return decRampaSK(P.piedra, .2, x, y); return vidrio(ax - vx, Y - 560, x, y, 640); } if (d > -18) return decRampaSK(P.piedra, .8 + d / 50, x, y); }
    /* bajo las galerías: tres arcos de archivadores a cada lado */
    if (Y < 398 && ax > 432) { const k = Math.floor((ax - 432) / 256), cx = 432 + k * 256 + 128, d = negOjivaSK(ax - cx, Y, 208, 372); if (d > 0) { if (d < 7) return decRampaSK(L, .5, x, y); return negCajonSK(ax - cx + 104, Y, x, y, .34 - (Y > 300 ? (Y - 300) / 300 : 0), 52, 40); } if (d > -10) return decRampaSK(P.piedra, .7, x, y); }
    /* el friso (las letras van después) y la cornisa de latón */
    if (Y > 1262 && Y < 1352 && ax > 430) return decRampaSK(P.piedra, .2 + (Y > 1344 || Y < 1270 ? .34 : 0) + N2(X * .1, Y * .1) * .04, x, y);
    if (Y > 398 && Y < 412) return decRampaSK(L, .4, x, y);
    return negSillarSK(X, Y, x, y, .52 - Y / H_ * .26 - (Y < 36 ? .14 : 0) - Math.pow(ax / 1200, 4) * .1); });
  { const g = fondo.c.getContext('2d'), yy = Math.round((H_ - 1352) / 3) + 5; for (const [s, cx] of [['TODO PESA', -815], ['TODO PAGA', 815]]) negTextoSK(g, s, Math.round((cx + 1200) / 3), yy, 2, cssc(L[4]), 'rgb(6,16,24)'); }
  /* ---- las paredes de los lados (4 cm por píxel): archivadores entre pilastras, la cornisa, ojos de buey y un tubo ---- */
  const lado = der => setTexPintaSK(LZ, H_, 4, (Zc, Yd, x, y) => { const Y = H_ - Yd, z = der ? Q.Z1 - Zc : Q.Z0 + Zc, zz = z + 1200, k = Math.floor(zz / 600), u = zz - k * 600;
    if (u < 76) { const e = u / 76; return decRampaSK(P.piedra, .6 - Math.abs(e - .35) * .5 - Y / H_ * .25 + (Y % 240 < 6 ? -.15 : 0) - (Y < 30 ? .12 : 0), x, y); }
    if (Y < 520) return negCajonSK(u - 76, Y, x, y, .36 - (Y > 400 ? (Y - 400) / 500 : 0) - (z > 2100 ? .1 : 0), 65.5, 43.3);
    if (Y < 556) return decRampaSK(L, Y > 548 ? .75 : Y < 526 ? .2 : .45, x, y);
    { const d = Math.hypot(u - 338, Y - 880); if (d < 104) { if (d > 86) return decRampaSK(L, .55 - (Y - 880) / 300 + (d > 100 ? -.3 : 0), x, y); if (Math.abs(u - 338) < 4 || Math.abs(Y - 880) < 4) return [16, 40, 52]; return decRampaSK(P.vidrio, .5 + (Y - 880) / 200 + N2(z * .04, Y * .04) * .2, x, y); } }
    if (Math.abs(Y - 660) < 13) return Math.abs(u - 338) < 16 ? decRampaSK(L, .6, x, y) : decRampaSK(P.vidrio, .3 + (Y - 660) / 30, x, y);
    return negSillarSK(zz, Y, x, y, .46 - Y / H_ * .3); });
  const izq = lado(false), der = lado(true);
  /* ---- el suelo (4 cm por píxel): losas grandes, el aro de latón graduado alrededor del plato, la raya de «espere» y las luces horneadas ---- */
  const PL = Q.PLATO, suelo = setTexPintaSK(2400, LZ, 4, (X, Zd, x, y) => { const Xw = X - 1200, z = Q.Z1 - Zd, lx = Math.floor((Xw + 2000) / 200), lz = Math.floor((z + 2000) / 200), u = (Xw + 2000) / 200 - lx, v = (z + 2000) / 200 - lz, r = Math.hypot(Xw - PL.x, z - PL.z);
    let val = .44 + (hsh(lx, lz) - .5) * .14 + N2(Xw * .03, z * .03) * .06 + N2(Xw * .004, z * .004) * .1 - (u < .02 || v < .02 ? .2 : 0) - Math.pow(Math.abs(Xw) / 1200, 6) * .2 - (z > 2330 ? .12 : 0);
    let c = decRampaSK(P.piedra, val, x, y);
    if (r > 404 && r < 476) { const an = Math.atan2(z - PL.z, Xw - PL.x), tk = (an / TAU * 72 % 1 + 1) % 1; c = decRampaSK(L, (r < 410 || r > 470 ? .22 : .46 + N2(an * 40, r * .1) * .1) + (tk < .1 && r > 430 ? -.25 : 0) + (Math.floor(an / TAU * 72 + 72) % 6 === 0 && tk < .2 && r > 416 ? -.25 : 0), x, y); }
    else if (r <= 404) c = decRampaSK(P.piedra, val - .14 - (r > 384 ? .12 : 0), x, y);
    if (Xw > -1130 && Xw < -420 && Math.abs(z - 560) < 5) c = decRampaSK(L, .55, x, y);                                    /* la raya de la cola */
    /* las luces horneadas: ámbar bajo los farolillos, agua bajo las ventanas del fondo */
    for (const F of Q.FAROLES) { const d = Math.hypot(Xw - F.x, (z - F.z) * 1.1) / 520; if (d < 1) c = mixc(c, [255, 190, 100], (1 - d) * (1 - d) * .3); }
    for (const s of [-1, 1]) for (const vx of Q.VENTANAS) { const d = Math.hypot((Xw - s * vx * .8) / 200, (z - 1960) / 380); if (d < 1) c = mixc(c, [150, 240, 226], (1 - d) * .26); }
    return c; });
  { const g = suelo.c.getContext('2d'); negTextoSK(g, 'ESPERE SU TURNO', Math.round((-780 + 1200) / 4), Math.round((Q.Z1 - 540) / 4) - 3, 2, cssc(L[3])); }
  const techo = setTexPintaSK(2400, LZ, 12, (X, Zd, x, y) => { const Xw = X - 1200, z = Q.Z1 - Zd, u = ((z + 1200) % 600) / 600; return decRampaSK(P.piedra, .12 + (u < .1 ? .1 : 0) + (Math.abs(Math.abs(Xw) - 600) < 30 ? .08 : 0) - Math.abs(Xw) / 1200 * .06, x, y); });
  /* ---- el plato (2,5 cm por píxel): latón torneado, con aros, remaches y el centro gastado de tanto pesar ---- */
  const plato = decPixSK(304, 304, (x, y) => { const X = (x - 151.5) * 2.5, Z = (y - 151.5) * 2.5, r = Math.hypot(X, Z), an = Math.atan2(Z, X); if (r > PL.r) return null;
    let v = .52 + Math.sin(an * 2 - .9) * .16 + Math.sin(r * .9) * .025 + N2(an * 30, r * .05) * .05 - (r < 150 ? (150 - r) / 150 * .12 : 0);
    if (r > PL.r - 8) v = .78; else if (r > PL.r - 16) v = .26; else if (Math.abs(r - 300) < 3 || Math.abs(r - 150) < 2.5) v -= .22; else if (Math.abs(r - 306) < 2 || Math.abs(r - 154) < 2) v += .14;
    if (Math.abs(r - 340) < 7 && Math.abs(((an / TAU * 24 % 1) + 1) % 1 - .5) < .07) v = Math.hypot(X, Z) % 7 < 3 ? .9 : .3;
    if (r < 22) v = r < 16 ? .7 : .2; if (N2(X * .05 + 9, Z * .05) > .7 && r < 280) v -= .08;
    return decRampaSK(L, v, x, y); });
  /* ---- la cabeza de la báscula (2,5 cm por píxel): el tambor de latón, la esfera esmaltada y el yugo de la campana ---- */
  const cab = decPixSK(320, 336, (x, y) => { const X = (x - 159.5) * 2.5, Y = (y - 191.5) * 2.5, r = Math.hypot(X, Y), an = Math.atan2(X, -Y), ax = Math.abs(X);
    if (r > 362) { /* el yugo de hierro de la campana y los soportes de las luces de alarma */
      if (Y < -300 && Y > -478) { const w = 150 - (-300 - Y) * .28, hueco = Math.hypot(X / 86, (Y + 330) / 128) < 1; if (ax < w && !hueco) return decRampaSK(P.hierro, .5 - ax / w * .3 + (Y < -470 ? .3 : 0) + (ax > w - 5 ? -.2 : 0), x, y); }
      { const d = Math.hypot(ax - 290, Y + 290); if (d < 48) return Y > -280 ? decRampaSK(L, .5 - (ax - 290) / 100, x, y) : d > 42 ? [60, 12, 16] : decRampaSK([[70, 10, 16], [120, 20, 24], [170, 40, 40]], .5 - (X - Math.sign(X) * 290 + 10) / 60 - (Y + 300) / 80, x, y); }
      return null; }
    if (r > 330) { let v = .5 + Math.cos(an + .7) * .26 + N2(an * 20, r * .2) * .05; if (r > 356) v -= .3; else if (r < 336) v -= .26; else if (Math.abs(((an / TAU * 24 % 1) + 1) % 1 - .5) < .1 && Math.abs(r - 346) < 5) v += .3; return decRampaSK(L, v, x, y); }
    /* la esfera: esmalte crema, la escala de 0 a 8 y la zona roja del final */
    const E = [[150, 150, 130], [196, 194, 168], [226, 222, 196], [240, 236, 214]], vv = (an + 2.2) / 4.4; let c = decRampaSK(E, .78 - Math.max(0, r - 250) / 240 + (X + Y) * -.0004 + N2(X * .03, Y * .03) * .08 - (Y < -200 && r > 290 ? .2 : 0), x, y);
    if (vv >= -.005 && vv <= 1.005) { const m = vv * 80, dm = Math.abs(m - Math.round(m)) / 80 * 4.4 * r, M = vv * 8, dM = Math.abs(M - Math.round(M)) / 8 * 4.4 * r;
      if (r > 236 && r < 258) c = vv > .8 ? decRampaSK([[150, 26, 30], [200, 44, 40]], .5 + N2(X * .1, Y * .1) * .4, x, y) : (r > 254 ? [40, 40, 50] : c);
      if (r > 258 && r < 300 && dM < 3.2) c = vv > .8 ? [150, 26, 30] : [30, 30, 44]; else if (r > 274 && r < 300 && dm < 1.5) c = vv > .8 ? [170, 40, 40] : [60, 60, 70]; }
    if (r < 40) c = decRampaSK(L, .6 - r / 80, x, y);
    return c; });
  { const g = cab.getContext('2d'), tin = 'rgb(30,30,44)'; for (let k = 0; k <= 8; k++) { const an = -2.2 + 4.4 * k / 8, px = 159.5 + Math.sin(an) * 205 / 2.5, py = 191.5 - Math.cos(an) * 205 / 2.5; pxText(g, String(k), Math.round(px - 5), Math.round(py - 11), 2, k > 6 ? 'rgb(170,30,34)' : tin); }
    negTextoSK(g, 'ÉTER', 160 + 34, 192 + 24, 2, 'rgb(170,30,34)'); negTextoSK(g, 'CONTRASTADA', 160, 192 + 62, 1, tin); negTextoSK(g, 'ADUANA DE BAJAMAR', 160, 192 - 52, 1, tin); negTextoSK(g, 'KG', 160, 192 - 36, 2, tin);
    /* la gota negra del éter, junto a su letrero */
    g.fillStyle = 'rgb(24,14,34)'; g.beginPath(); g.moveTo(160 + 34, 192 + 6); g.quadraticCurveTo(160 + 44, 192 + 20, 160 + 34, 192 + 22); g.quadraticCurveTo(160 + 24, 192 + 20, 160 + 34, 192 + 6); g.fill(); g.fillStyle = 'rgb(150,90,220)'; g.fillRect(160 + 31, 192 + 15, 2, 3); }
  /* ---- la barandilla de las galerías (2 cm por píxel): balaustres torneados de coral, con hueco entre ellos ---- */
  const baranda = decPiezaSK(385, 50, (g, w, h, F) => { F(0, 0, w, 5, L[3]); F(0, 0, w, 1, L[5]); F(0, 5, w, 2, L[1]); F(0, h - 5, w, 5, P.piedra[3]); F(0, h - 5, w, 1, P.piedra[5]);
    for (let x = 4; x < w - 6; x += 14) for (let yy = 7; yy < h - 5; yy++) { const u = (yy - 7) / (h - 12), ww = Math.round(2 + 3 * Math.abs(Math.sin(u * PI * 2.5)) + (u > .85 ? 2 : 0)); F(x + 3 - ww / 2, yy, ww, 1, decRampaSK(P.coral, .5 + (ww > 4 ? .15 : 0), x, yy)); F(x + 3 - ww / 2, yy, 1, 1, P.coral[4]); }
    for (let x = 0; x < w; x += 77) { F(x, 0, 6, h, P.piedra[3]); F(x, 0, 1, h, P.piedra[5]); F(x + 5, 0, 1, h, P.piedra[1]); } });
  /* ---- los carteles colgados bajo las galerías (2 cm por píxel) ---- */
  const cartel = s => decPiezaSK(366, 52, (g, w, h, F) => { F(40, 0, 2, 10, L[1]); F(w - 42, 0, 2, 10, L[1]); F(0, 10, w, h - 10, P.madera[2]); F(2, 12, w - 4, h - 14, P.tinta[1]); F(2, 12, w - 4, 1, P.tinta[3]); F(0, 10, w, 2, L[3]); F(0, h - 2, w, 2, L[1]); for (const xx of [4, w - 7]) { F(xx, 14, 3, 3, L[4]); F(xx, h - 7, 3, 3, L[4]); }
    negTextoSK(g, s, w / 2, 16, 3, cssc(P.papel[5]), 'rgb(4,10,40)'); });
  /* ---- el pupitre de don Lenguado: frente de cuarterones con el escudo de la balanza, y lo de encima (1,5 cm por píxel) ---- */
  const PU = Q.PUPITRE, pw = PU.x1 - PU.x0, frente = setTexPintaSK(pw, PU.alto, 1.5, (X, Yd, x, y) => { const Y = PU.alto - Yd, M = P.madera; if (Y > 96) return decRampaSK(L, Y > 101 ? .75 : .4, x, y); if (Y < 9) return decRampaSK(M, .15, x, y);
    const k = Math.floor(X / (pw / 3)), u = X - k * pw / 3, e = Math.min(u, pw / 3 - u, Y - 9, 96 - Y); let c = decRampaSK(M, (e < 3 ? .3 : e < 9 ? .62 : e < 11 ? .34 : .5) + N2(X * .04, Y * .3) * .07, x, y);
    if (k === 1) { const dx = X - pw / 2, dy = Y - 52; if (Math.hypot(dx, dy) < 30) { c = decRampaSK(L, Math.hypot(dx, dy) > 26 ? .3 : .5 - dx / 90, x, y); if ((Math.abs(dx) < 1.6 && dy > -18 && dy < 20) || (Math.abs(dy - 14) < 1.5 && Math.abs(dx) < 19) || (Math.abs(dy + 18) < 1.5 && Math.abs(dx) < 9)) c = P.tinta[1]; for (const s of [-1, 1]) if (Math.hypot(dx - s * 17, (dy - 2) * 1.6) < 8 && dy < 3) c = P.tinta[1]; } }
    return c; });
  const tablero = setTexPintaSK(pw, PU.z1 - PU.z0, 1.5, (X, Zd, x, y) => decRampaSK(P.madera, .64 + N2(X * .05, Zd * .3) * .1 - (Zd < 3 || Zd > PU.z1 - PU.z0 - 3 ? .2 : 0), x, y));
  const encima = decPiezaSK(150, 60, (g, w, h, F) => { const b = h - 1, Pp = P.papel;
    /* un montón de impresos, el libro del reglamento, el tintero con su pluma, el tampón y el flexo-rape */
    for (let i = 0; i < 9; i++) F(6 + (i % 3), b - 2 - i * 2, 40, 2, i % 2 ? Pp[4] : Pp[3]); F(8, b - 20, 36, 1, P.tinta[2]); F(10, b - 17, 20, 1, P.tinta[1]);
    F(52, b - 12, 34, 12, [110, 26, 36]); F(52, b - 12, 34, 2, [170, 50, 60]); F(54, b - 9, 30, 6, Pp[4]); F(52, b - 3, 34, 3, [80, 16, 26]); F(60, b - 12, 4, 12, L[3]);
    F(94, b - 9, 11, 9, [24, 28, 50]); F(96, b - 11, 7, 2, [50, 56, 90]); for (let i = 0; i < 22; i++) F(100 + i * .5, b - 11 - i, 2, 1, i > 15 ? Pp[5] : Pp[3]);
    F(112, b - 5, 16, 5, P.madera[2]); F(113, b - 6, 14, 2, P.tinta[2]); F(117, b - 16, 6, 10, L[3]); F(115, b - 18, 10, 3, L[4]);
    F(140, b - 3, 9, 3, L[2]); for (let i = 0; i < 30; i++) F(144 - Math.sin(i / 30 * PI) * 10, b - 3 - i, 2, 1, L[3]); F(126, b - 40, 16, 9, [255, 206, 120]); F(124, b - 42, 20, 3, L[2]); F(128, b - 37, 8, 4, [255, 246, 210]); });
  return (NEG_SK.aduana = { sala: { suelo: suelo.T, techo: techo.T, fondo: fondo.T, izq: izq.T, der: der.T }, plato: decTexSK(plato, 2.5), cab: decSprSK(cab, 2.5, .5), baranda: decSprSK(baranda, 2, .5),
    carteles: Q.CARTELES.map(s => decSprSK(cartel(s), 2, .5)), frente: frente.T, tablero: tablero.T, encima: decSprSK(encima, 1.5, .5) }); }
/* una forma plana en el plano z, girada ang alrededor de (cx, cy): pts = [[lx, ly], …] en cm → Path2D en pantalla */
function negFormaSK(cx, cy, z, ang, pts) { const P = new Path2D(), c = Math.cos(ang), s = Math.sin(ang); pts.forEach(([lx, ly], i) => { const p = PJ(cx + lx * c - ly * s, cy + lx * s + ly * c, z); i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1]); }); P.closePath(); return P; }
function aduanaSK(put_, t, o = {}) {
  const Q = NEG_ADUANA_SK, A = negAduanaPintaSK(), P = PAL_NEG_SK, L = P.laton, kF = clamp(o.luces ?? 1); lightsBegin(); T0();
  if (o.temblor) tiembleSK(t, o.temblor);
  const al = o.alarma != null && t >= o.alarma ? t - o.alarma : -1, fin_ = o.alarmaFin ?? (o.alarma != null ? o.alarma + 8 : 0), kAl = al >= 0 ? clamp(al * 5) * clamp(1 - (t - fin_) / .8) : 0;
  const peso = clamp(o.peso ?? 0), PL = { ...Q.PLATO, alto: Q.PLATO.alto - 6 * peso }, E = Q.ESFERA;
  fill('rgb(4,14,22)');
  const R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }; negSalaSK(put_, A.sala, R); const AG = negAguaSK(put_, t, o, R, { x0: -1100, x1: 1100, y0: -1300, y1: -20, z0: -400, z1: 2300 }, 'adu');
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 70, d: 80, a: .4 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 60, d: 60, a: .34 }); rinconSombra([Q.X1, Q.Z1], [Q.X1, Q.Z0], { h: 60, d: 60, a: .34 });
  /* los haces que bajan de las ventanas del fondo y de la linterna del techo, sobre el plato */
  const ky = o.rayos ?? 1; put_(Q.Z1 - 6, () => negRayosSK(t, [[-960, -1180, Q.Z1 - 8, 180, 420], [-600, -1180, Q.Z1 - 8, 180, 300], [600, -1180, Q.Z1 - 8, 180, -300], [960, -1180, Q.Z1 - 8, 180, -420]], ky));
  put_(PL.z + PL.r + 60, () => negRayosSK(t, [[-150, -1500, PL.z + 200, 330, 90], [240, -1500, PL.z + 120, 240, -120]], ky * .8));
  /* las galerías del fondo: la losa, la barandilla (delante de quien mira) y los carteles colgados */
  for (const s of [-1, 1]) { const x0 = s < 0 ? -1200 : 432, x1 = s < 0 ? -432 : 1200, cx = (x0 + x1) / 2;
    put_(2221, () => { box3({ x0, x1, y0: -430, y1: -398, z0: 2222, z1: Q.Z1 }, { front: decRampaSK(P.piedra, .62, 0, 0), bottom: decRampaSK(P.piedra, .1, 0, 0), top: decRampaSK(P.piedra, .5, 0, 0), left: decRampaSK(P.piedra, .3, 0, 0), right: decRampaSK(P.piedra, .3, 0, 0) });
      const a = PJ(x0, -398, 2222), b = PJ(x1, -398, 2222), sc = PS(2222); ctx.fillStyle = 'rgba(2,10,16,.5)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 22 * sc); });
    put_(2219, () => { decBillSK(A.baranda, cx, -430, 2220); decBillSK(A.carteles[s < 0 ? 0 : 1], cx, -292, 2216); }); }
  /* la báscula: la caja del mecanismo, la columna, la cabeza con su esfera, la aguja, la campana y las luces de alarma */
  put_(E.z + 2, () => { if (E.z - CAM.z < 40) return; sombraContacto(-120, 120, E.z - 90, E.z + 40, { a: .5, r: 30 });
    box3({ x0: -110, x1: 110, y0: -70, y1: 0, z0: E.z - 80, z1: E.z + 30 }, { front: L[2], top: L[3], left: L[1], right: L[1] }); box3({ x0: -64, x1: 64, y0: -84, y1: 0, z0: PL.z + PL.r - 30, z1: E.z - 80 }, { front: L[1], top: L[2], left: L[1], right: L[1] });
    cil3([0, -70, E.z], [0, E.y + 300, E.z], 44, L[3], { shine: .8 }); for (const yy of [-90, -330, E.y + 392]) cil3([0, yy, E.z], [0, yy - 20, E.z], 54, L[4], { shine: .9 });
    decBillSK(A.cab, E.x, E.y + 362.5, E.z - 2);
    const s = PS(E.z - 3), c = PJ(E.x, E.y, E.z - 3);
    /* la aguja: de 0 (abajo a la izquierda) a 1 (abajo a la derecha), pasando por arriba; tiembla sola en cuanto pesa algo */
    const v = o.aguja ?? 0, an = -2.2 + 4.4 * clamp(v, -.02, 1.04) + Math.sin(t * 37) * .006 * (clamp(v * 8) + (o.tiembla ?? 0) * 4) + Math.sin(t * 53) * .01 * (o.tiembla ?? 0) + (kAl > 0 ? Math.sin(t * 70) * .008 * kAl : 0);
    ctx.fillStyle = 'rgba(20,20,30,.25)'; ctx.fill(negFormaSK(E.x + 6, E.y + 9, E.z - 3, an, [[-9, 60], [-4, -282], [0, -296], [4, -282], [9, 60]]));
    ctx.fillStyle = 'rgb(26,22,34)'; ctx.fill(negFormaSK(E.x, E.y, E.z - 3, an, [[-9, 60], [-4, -282], [0, -296], [4, -282], [9, 60]])); ctx.fill(negFormaSK(E.x, E.y, E.z - 3, an, [[-20, 44], [20, 44], [14, 84], [-14, 84]]));
    ctx.fillStyle = 'rgb(200,40,40)'; ctx.fill(negFormaSK(E.x, E.y, E.z - 3, an, [[-4, -236], [-3.6, -282], [0, -296], [3.6, -282], [4, -236]]));
    ctx.fillStyle = cssc(L[3]); ctx.beginPath(); ctx.arc(c[0], c[1], 24 * s, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(L[5]); ctx.beginPath(); ctx.arc(c[0] - 6 * s, c[1] - 6 * s, 8 * s, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(L[1]); ctx.beginPath(); ctx.arc(c[0], c[1], 7 * s, 0, TAU); ctx.fill();
    /* la campana, colgada del yugo: con la alarma da bandazos y el badajo va a destiempo */
    { const [bx, by] = Q.CAMPANA, be = kAl * .6 * Math.sin(al * TAU * 3.1), bd = kAl * .85 * Math.sin(al * TAU * 3.1 - 1.1), F = pts => negFormaSK(bx, by, E.z - 4, be, pts), p0 = PJ(bx, by, E.z - 4), g = ctx.createLinearGradient(p0[0] - 60 * s, 0, p0[0] + 60 * s, 0);
      g.addColorStop(0, cssc(L[2])); g.addColorStop(.3, cssc(L[5])); g.addColorStop(.55, cssc(L[3])); g.addColorStop(1, cssc(L[1]));
      ctx.fillStyle = cssc(P.hierro[1]); ctx.fill(negFormaSK(bx, by, E.z - 4, bd, [[-3, 70], [3, 70], [4, 132], [9, 140], [9, 152], [-9, 152], [-9, 140], [-4, 132]]));
      ctx.fillStyle = g; ctx.fill(F([[-10, 0], [10, 0], [14, 10], [28, 22], [36, 62], [46, 96], [66, 116], [66, 126], [-66, 126], [-66, 116], [-46, 96], [-36, 62], [-28, 22], [-14, 10]]));
      ctx.fillStyle = cssc(L[1]); ctx.fill(F([[-66, 118], [66, 118], [66, 126], [-66, 126]])); ctx.fillStyle = cssc(L[6], .8); ctx.fill(F([[-26, 30], [-20, 30], [-30, 92], [-38, 92]]));
      if (kAl > .05) { ctx.strokeStyle = `rgba(255,236,170,${.7 * kAl})`; ctx.lineWidth = Math.max(1 / U, 4 * s); for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const u = ((al * 3.1 + k / 3) % 1), rr = (90 + u * 150) * s, cc = PJ(bx, by + 110, E.z - 4); ctx.globalAlpha = (1 - u); ctx.beginPath(); ctx.arc(cc[0], cc[1], rr, sd > 0 ? -.6 : PI - .6, sd > 0 ? .6 : PI + .6); ctx.stroke(); } ctx.globalAlpha = 1; } }
    /* las luces rojas: laten a contratiempo y tiñen la sala */
    Q.ALARMAS.forEach(([lx, ly], i) => { const pu = kAl * (.5 + .5 * Math.sin(al * TAU * 2.2 + i * PI)), p = PJ(lx, ly, E.z - 4); if (pu < .02) return; ctx.fillStyle = `rgba(255,${70 + 120 * pu | 0},${50 + 90 * pu | 0},${.9 * pu})`; ctx.beginPath(); ctx.arc(p[0], p[1] - 6 * s, 34 * s, PI, TAU); ctx.fill();
      LGT(p[0], p[1], 1500 * s, '255,40,30', .5 * pu); LGF(p[0], p[1], 150 * s, '255,120,90', .7 * pu); }); });
  /* el plato: la sombra, el canto y la cara de arriba */
  put_(PL.z + PL.r + 1, () => { sombraContacto(PL.x - PL.r, PL.x + PL.r, PL.z - PL.r, PL.z + PL.r, { round: true, a: .55, r: 26 });
    const n = 26, pts = []; for (let i = 0; i <= n; i++) { const an = PI + i / n * PI, x = PL.x + Math.cos(an) * PL.r, z = PL.z + Math.sin(an) * PL.r; if (z - CAM.z < 20) return; pts.push(PJ(x, 0, z)); } for (let i = n; i >= 0; i--) { const an = PI + i / n * PI; pts.push(PJ(PL.x + Math.cos(an) * PL.r, -PL.alto, PL.z + Math.sin(an) * PL.r)); }
    const a = PJ(PL.x - PL.r, 0, PL.z), b = PJ(PL.x + PL.r, 0, PL.z), g = ctx.createLinearGradient(a[0], 0, b[0], 0); g.addColorStop(0, cssc(L[1])); g.addColorStop(.28, cssc(L[4])); g.addColorStop(.5, cssc(L[2])); g.addColorStop(.85, cssc(L[1])); g.addColorStop(1, cssc(L[0]));
    ctx.fillStyle = g; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill();
    decNitSK(() => hplane(A.plato, PL.x - PL.r, PL.x + PL.r, PL.z - PL.r, PL.z + PL.r, -PL.alto)); });
  /* el pupitre de don Lenguado */
  { const PU = Q.PUPITRE; put_(PU.z0, () => { if (PU.z0 - CAM.z < 20) return; sombraContacto(PU.x0, PU.x1, PU.z0, PU.z1, { a: .5, r: 16 }); const M = P.madera;
    box3({ x0: PU.x0, x1: PU.x1, y0: -PU.alto, y1: 0, z0: PU.z0, z1: PU.z1 }, { front: A.frente, top: A.tablero, left: M[2], right: M[1] }); decBillSK(A.encima, (PU.x0 + PU.x1) / 2, -PU.alto, (PU.z0 + PU.z1) / 2);
    const p = PJ(PU.x1 - 22, -PU.alto - 52, PU.z0 + 40), s = PS(PU.z0); LGT(p[0], p[1], 170 * s, '255,190,100', .35 * kF); }); }
  /* la cola: postes de latón y cuerdas de terciopelo, en dos calles */
  for (const [x, z] of Q.POSTES) { put_(z, () => negPosteSK(x, z)); if (x < -430) put_(z - .5, () => negCuerdaSK([x, z], [x + 240, z])); }
  /* coral y algas por los rincones */
  for (const [x, z, i] of [[-1130, 2300, 0], [1120, 2280, 1], [-1150, 1300, 2], [1150, 300, 0], [-1140, 180, 1], [380, 2330, 2]]) put_(z, () => { if (z - CAM.z < 30) return; decBillSK(negCoralPintaSK(i), x, 0, z, { k: 1.5 + i * .3 }); });
  for (const [x, z, h] of [[-1060, 2330, 260], [1040, 2340, 220], [1150, 1540, 190], [-1160, 700, 170]]) put_(z, () => negAlgaSK(t, x, z, h, x));
  /* los farolillos de rape */
  for (const F of Q.FAROLES) put_(F.z - 1, () => negFarolSK(t, F, kF));
  /* la luz de las ventanas y del plato */
  for (const s of [-1, 1]) for (const vx of Q.VENTANAS) { const p = PJ(s * vx, -900, Q.Z1), sc = PS(Q.Z1); LGT(p[0], p[1], 420 * sc, '150,240,230', .3 * ky); }
  { const p = PJ(PL.x, -PL.alto, PL.z), sc = PS(PL.z); LGT(p[0], p[1], 700 * sc, '255,226,150', .16); }
  for (const [x, z] of [[-900, 1500], [760, 1960], [-240, 2260]]) negBurbujasSK(put_, t, x, 0, z, { n: 5, alto: 900, sem: x });
  const fin = negCierreSK(t, o, AG, { antesLuz: () => { if (kAl > 0) tint([255, 90, 80], .1 * kAl * (.5 + .5 * Math.sin(al * TAU * 2.2)), 'multiply'); } });
  const luz = (x, y, z) => ({ k: clamp(.75 - Math.hypot(x - PL.x, z - PL.z) / 2600) , col: kAl > .3 ? [255, 120, 100] : [200, 240, 230] });
  const luzSK = (x, y, z) => { const k = clamp(.9 - Math.hypot(x - PL.x, z - PL.z) / 2400); return kAl > .05 ? [clamp(.62 + k * .38), { col: [255, 70, 60], a: .16 * kAl, modo: 'screen' }] : negLuzSK(k); };
  const altoSK = (x, z) => Math.hypot(x - PL.x, z - PL.z) < PL.r - 4 ? PL.alto : 0;
  const D = { fin, luz, luzSK, altoSK, plato: PL, esfera: E, pupitre: Q.PUPITRE, lenguado: Q.LENGUADO, declara: Q.DECLARA, paso: Q.PASO, cola: Q.COLA, galeria: Q.GALERIA, mirones: Q.MIRONES, faroles: Q.FAROLES, alarma: kAl };
  D.opcSK = (x, z, ex) => negOpcSK(D, x, z, ex);
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   2 · EL DEPÓSITO DE DECOMISOS (depositoSK): estanterías hasta el techo con cosas etiquetadas, y en medio la ESTANTERÍA DE LOS LOTES, exenta
   y sin trasera (se ve a quien pasa por detrás: la Recolectora le da la vuelta), con el sitio de SKI entre el lote 30 (la dentadura) y el
   32 (el timón). Al fondo, la puerta grande: un arco abierto a un pasillo de verdad, por el que entra una sombra.
   Planta (cm): x −900…900, z −900…2000, techo −700. LA ISLA: x −366…366, z 1000…1080; baldas a 125, 265 y 405 de alto (132 de hueco: SKI cabe
   de pie y sentado). EL SITIO DE SKI: BALDA {x 0, alto 125, z 1040; borde 1000: el canto de delante, por donde cuelgan las piernas}.
   LA PUERTA: arco de 440 × 560 en la pared del fondo (z 2000), eje x −590; detrás, el pasillo hasta z 2900.
   o: { sombra (0…1: la sombra que entra: apaga la luz del umbral y alarga por el suelo, hacia la sala, la sombra de un bulto con chistera;
        silueta: false deja solo el oscurecimiento), luces (1), rayos (1), causticas, agua, grado, temblor, items, post, tono }
   D: { fin, luz, luzSK, altoSK, opcSK, balda {x, alto, z, borde, techo}, lotes {30: [x, alto, z], 32: […]}, puerta {x, z, ancho, alto,
        fuera [x, z], umbral [x, z]}, ronda [[x, z] × 4: el camino alrededor de la isla], frente [x, z], isla {x0, x1, z0, z1} }
   ===================================================================== */
const NEG_DEPOSITO_SK = { X0: -900, X1: 900, Z0: -900, Z1: 2000, TECHO: -700, ISLA: { x0: -366, x1: 366, z0: 1000, z1: 1080, baldas: [125, 265, 405], tope: 530 },
  BALDA: { x: 0, alto: 125, z: 1040, borde: 1000, techo: 257 }, LOTES: { 30: [-240, 125, 1040], 32: [240, 125, 1040] },
  PUERTA: { x: -590, z: 2000, ancho: 440, alto: 560, fondo: 2900, fuera: [-590, 2320], umbral: [-590, 1880] }, RONDA: [[-560, 880], [560, 880], [560, 1220], [-560, 1220]], FRENTE: [0, 800],
  FAROLES: [{ x: -520, y0: -700, y: -400, z: 760, i: 0, r: 520 }, { x: 560, y0: -700, y: -420, z: 1500, i: 1, r: 520 }, { x: 260, y0: -700, y: -470, z: 880, i: 2, r: 420 }] };
function negDepositoPintaSK() {
  if (NEG_SK.deposito) return NEG_SK.deposito; const Q = NEG_DEPOSITO_SK, P = PAL_NEG_SK, M = P.madera, L = P.laton, PT = Q.PUERTA, R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO };
  const S = negSalaPintaSK(R, {
    fondo: (X, Y, x, y) => { const d = negOjivaSK(X - PT.x, Y, PT.ancho, PT.alto); if (d > 0) return null;
      if (d > -34) { const k = Math.floor((Y + Math.abs(X - PT.x) * .3) / 60); return decRampaSK(P.piedra, .62 + d / 90 + (hsh(k, 3) - .5) * .12 - (((Y + Math.abs(X - PT.x) * .3) % 60) < 3 ? .2 : 0), x, y); }
      if (Y > 596) return decRampaSK(P.piedra, .2 + (Y > 690 || Y < 604 ? .26 : 0) + N2(X * .1, Y * .1) * .04, x, y);
      if (Math.abs(X - PT.x) < PT.ancho / 2 + 110 && Y < 596) return negSillarSK(X + 900, Y, x, y, .44 - Y / 1600, 110, 56);
      return negEstanteSK(X + 900, Y, x, y, .34 - Y / 2600 - Math.pow(Math.abs(X) / 900, 4) * .1, 120, 108, 0); },
    lado: (z, Y, der, x, y) => { const zz = z + 900, u = zz % 720; if (u < 60) return decRampaSK(P.piedra, .5 - Math.abs(u / 60 - .4) * .4 - Y / 2000, x, y);
      if (Y > 596) return decRampaSK(P.piedra, .2 + (Y < 604 ? .26 : 0), x, y); return negEstanteSK(u - 60, Y, x, y, .34 - Y / 2400 - (z > 1700 ? .08 : 0), 110, 108, (der ? 9 : 4) + Math.floor(zz / 720) * 3); },
    suelo: (X, z, x, y) => { let c = negTablaSK(z * .98 + X * .02, X, x, y, .4 + N2(X * .004, z * .004) * .12 - Math.pow(Math.abs(X) / 900, 6) * .2 - (z > 1940 ? .1 : 0), 34);
      for (const F of Q.FAROLES) { const d = Math.hypot(X - F.x, (z - F.z) * 1.1) / 460; if (d < 1) c = mixc(c, [255, 190, 100], (1 - d) * (1 - d) * .34); }
      return c; },
    techo: (X, z, x, y) => decRampaSK(M, .1 + ((z + 900) % 360 < 40 ? .12 : 0) + (Math.abs(X) % 300 < 20 ? .05 : 0), x, y) });
  { const g = S.c.fondo.getContext('2d'), [px, py] = S.pf(0, 690); negTextoSK(g, 'DEPÓSITO DE DECOMISOS', px, py + 8, 2, cssc(L[4]), 'rgb(6,16,24)'); }
  /* las cosas decomisadas (2 cm por píxel) */
  const O = {}, HI = P.hierro;
  O.dent = decPiezaSK(44, 30, (g, w, h, F) => { const E = [[150, 60, 80], [200, 96, 110], [236, 140, 150]], D = [[190, 190, 170], [236, 234, 214], [255, 252, 240]];
    F(4, 3, 36, 7, E[1]); F(8, 1, 28, 3, E[1]); F(8, 1, 28, 1, E[2]); F(4, 3, 4, 1, E[2]); F(36, 3, 4, 1, E[2]); F(4, 20, 36, 7, E[1]); F(8, 26, 28, 3, E[0]); F(3, 14, 38, 2, [60, 20, 30]);
    for (let i = 0; i < 7; i++) { F(5 + i * 5, 9, 4, 5, D[1]); F(5 + i * 5, 9, 1, 5, D[2]); F(5 + i * 5, 16, 4, 5, D[1]); F(5 + i * 5, 20, 4, 1, D[0]); } F(25, 9, 4, 5, L[4]); F(25, 9, 1, 5, L[6]); });
  O.timon = decPiezaSK(58, 58, (g, w, h) => { g.translate(29, 29); g.lineCap = 'round'; for (const [col, lw, dx] of [[M[1], 6, 0], [M[4], 3, -1]]) { g.strokeStyle = cssc(col); g.lineWidth = lw; g.beginPath(); g.arc(dx, dx, 19, 0, TAU); g.stroke(); for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + .2; g.beginPath(); g.moveTo(dx, dx); g.lineTo(dx + Math.cos(a) * 27, dx + Math.sin(a) * 27); g.stroke(); } }
    g.fillStyle = cssc(L[3]); g.beginPath(); g.arc(0, 0, 6, 0, TAU); g.fill(); g.fillStyle = cssc(L[5]); g.fillRect(-3, -3, 3, 3); for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + .2; g.fillStyle = cssc(M[5]); g.fillRect(Math.round(Math.cos(a) * 26) - 2, Math.round(Math.sin(a) * 26) - 2, 4, 4); } });
  O.casco = decPiezaSK(38, 42, (g, w, h, F) => { for (let y = 0; y < 32; y++) for (let x = 0; x < 38; x++) { const r = Math.hypot(x - 18.5, y - 17); if (r < 16.5) F(x, y, 1, 1, decRampaSK(L, .62 - Math.hypot(x - 12, y - 10) / 30, x, y)); }
    for (let y = 8; y < 26; y++) for (let x = 10; x < 28; x++) { const r = Math.hypot(x - 18.5, y - 17); if (r < 8.5) F(x, y, 1, 1, r > 6.5 ? L[5] : decRampaSK(P.vidrio, .3 + (17 - y) / 20 - (x - 18) / 30, x, y)); } F(15, 13, 2, 3, [230, 255, 250]);
    F(2, 32, 34, 4, L[2]); F(2, 32, 34, 1, L[4]); F(0, 36, 38, 6, L[1]); F(0, 36, 38, 1, L[3]); for (let x = 3; x < 36; x += 6) F(x, 38, 2, 2, L[5]); F(16, 0, 5, 2, L[4]); });
  O.jaula = decPiezaSK(38, 52, (g, w, h, F) => { F(17, 0, 4, 2, L[4]); F(16, 2, 6, 2, L[2]); for (let k = 0; k < 7; k++) { const x = 3 + k * 5.3; for (let y = 4; y < 46; y++) { const u = clamp((y - 4) / 12), xx = 19 + (x - 19) * Math.sin(u * PI / 2); F(xx, y, 1, 1, k === 2 ? L[5] : L[3]); } }
    F(2, 22, 34, 1, L[2]); F(1, 45, 36, 3, L[2]); F(1, 45, 36, 1, L[4]); F(3, 48, 32, 4, L[1]); F(12, 36, 14, 2, M[3]); F(18, 30, 2, 6, M[2]); });
  O.ancla = decPiezaSK(70, 100, (g, w, h) => { g.translate(35, 50); g.rotate(.16); g.lineCap = 'round'; for (const [col, lw, dx] of [[HI[1], 8, 0], [HI[3], 3, -1.5]]) { g.strokeStyle = cssc(col); g.fillStyle = cssc(col); g.lineWidth = lw; g.beginPath(); g.moveTo(dx, -36); g.lineTo(dx, 40); g.stroke(); g.beginPath(); g.arc(dx, 14, 27, .12 * PI, .88 * PI); g.stroke();
      g.beginPath(); g.moveTo(dx - 22, -26); g.lineTo(dx + 22, -26); g.stroke(); g.lineWidth = lw * .6; g.beginPath(); g.arc(dx, -42, 6, 0, TAU); g.stroke(); if (lw > 4) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 30, 16); g.lineTo(s * 19, 30); g.lineTo(s * 31, 33); g.closePath(); g.fill(); } }
    g.fillStyle = cssc(P.coral[2]); for (const [x, y] of [[-4, 30], [3, 5], [-25, 22], [20, 26]]) g.fillRect(x, y, 4, 3); });
  O.caja = decPiezaSK(50, 40, (g, w, h, F) => { F(0, 0, w, h, M[2]); for (let i = 0; i < 5; i++) { F(0, i * 8, w, 1, M[0]); F(0, i * 8 + 1, w, 1, M[4]); } F(0, 0, 5, h, M[3]); F(w - 5, 0, 5, h, M[1]); F(0, 0, w, 2, M[5]); F(17, 13, 18, 12, P.papel[4]); F(19, 16, 12, 1, P.tinta[1]); F(19, 19, 9, 1, P.tinta[1]); F(27, 20, 6, 4, [190, 60, 56]); });
  O.barril = decPiezaSK(34, 44, (g, w, h, F) => { for (let y = 0; y < h; y++) { const b = Math.round(3 * Math.sin(y / h * PI)), x0 = 3 - b, ww = w - 6 + b * 2, aro = y === 6 || y === 7 || y === h - 8 || y === h - 7 || y === 21; for (let x = x0; x < x0 + ww; x++) F(x, y, 1, 1, decRampaSK(aro ? HI : M, (aro ? .6 : .56) - Math.abs((x - x0) / ww - .32) * .7 - ((x - x0) % 6 === 0 && !aro ? .12 : 0), x, y)); } });
  O.baul = decPiezaSK(56, 36, (g, w, h, F) => { F(0, 8, w, h - 8, [70, 40, 36]); F(2, 0, w - 4, 10, [96, 56, 46]); F(2, 0, w - 4, 2, [140, 90, 70]); F(0, 8, w, 2, L[2]); for (const x of [8, 26, 44]) { F(x, 0, 4, h, L[2]); F(x, 0, 1, h, L[4]); } F(24, 9, 8, 8, L[3]); F(27, 12, 2, 3, [20, 14, 14]); F(0, h - 3, w, 3, [40, 24, 24]); });
  O.botellas = decPiezaSK(40, 34, (g, w, h, F) => { [[2, 26, P.botella], [12, 32, P.vidrio], [23, 22, P.botella], [31, 28, [[70, 40, 20], [120, 70, 30], [170, 110, 50], [210, 160, 90]]]].forEach(([x, al, C], i) => { F(x + 2, h - al, 3, 8, C[2]); F(x + 2, h - al - 2, 3, 2, M[5]); F(x, h - al + 7, 7, al - 7, C[2]); F(x, h - al + 7, 2, al - 7, C[3]); F(x + 5, h - al + 7, 2, al - 7, C[1]); F(x + 1, h - al / 2, 5, 6, P.papel[4]); }); });
  O.reloj = decPiezaSK(30, 44, (g, w, h, F) => { F(3, 0, 24, h, M[2]); F(3, 0, 2, h, M[4]); F(25, 0, 2, h, M[1]); F(0, 0, w, 3, M[4]); F(0, h - 4, w, 4, M[1]); for (let y = 5; y < 23; y++) for (let x = 6; x < 24; x++) { const r = Math.hypot(x - 14.5, y - 13.5); if (r < 8.5) F(x, y, 1, 1, r > 7 ? L[3] : P.papel[5]); } F(14, 8, 1, 6, [20, 20, 30]); F(14, 13, 5, 1, [20, 20, 30]); F(13, 26, 4, 12, L[3]); F(11, 36, 8, 5, L[4]); });
  const spr = {}; for (const k in O) spr[k] = decSprSK(O[k], 2, .5);
  const balda = setTexPintaSK(732, 80, 2, (X, Zd, x, y) => negTablaSK(X, Zd, x, y, .6 - (Zd < 3 ? .2 : 0), 27));
  return (NEG_SK.deposito = { sala: S.sala, spr, balda: balda.T }); }
/* lo que hay en la isla: [sprite, x, alto de la balda, etiqueta, k] */
const NEG_LOTES_SK = [['dent', -240, 125, 'LOTE 30', 1.15], ['timon', 240, 125, 'LOTE 32', 1], ['casco', -240, 265, 'LOTE 27', 1.2], ['jaula', 0, 265, 'LOTE 28', 1.1, -84], ['reloj', 236, 265, 'LOTE 29', 1.15],
  ['baul', -230, 405, 'LOTE 24', 1], ['botellas', 10, 405, 'LOTE 25', 1.3], ['caja', 240, 405, 'LOTE 26', 1], ['barril', -260, 0, 'LOTE 33', 1.15], ['caja', -170, 0, null, 1], ['caja', 20, 0, 'LOTE 34', 1.2], ['barril', 215, 0, null, 1], ['botellas', 290, 0, 'LOTE 35', 1.2]];
function depositoSK(put_, t, o = {}) {
  const Q = NEG_DEPOSITO_SK, A = negDepositoPintaSK(), P = PAL_NEG_SK, M = P.madera, kF = clamp(o.luces ?? 1), IS = Q.ISLA, PT = Q.PUERTA, so = clamp(o.sombra ?? 0); lightsBegin(); T0();
  if (o.temblor) tiembleSK(t, o.temblor);
  fill('rgb(3,10,16)');
  const R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }; negSalaSK(put_, A.sala, R); const AG = negAguaSK(put_, t, o, R, { x0: -850, x1: 850, y0: -660, y1: -20, z0: -400, z1: 1950 }, 'dep');
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 60, d: 70, a: .4 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 50, d: 50, a: .34 }); rinconSombra([Q.X1, Q.Z1], [Q.X1, Q.Z0], { h: 50, d: 50, a: .34 });
  /* la luz fría que entra por la puerta y se tumba en el suelo; con la sombra, la tapa un bulto con chistera que crece hacia la sala */
  { const x0 = PT.x - PT.ancho / 2, x1 = PT.x + PT.ancho / 2, Lz = 900, a = PJ(PT.x, 0, PT.z), b = PJ(PT.x + 60, 0, PT.z - Lz), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, `rgba(150,236,226,${.3 * (1 - so * .7)})`); g.addColorStop(1, 'rgba(150,236,226,0)');
    const Pl = poly3([[x0, -.5, PT.z], [x1, -.5, PT.z], [x1 + 230, -.5, PT.z - Lz], [x0 - 110, -.5, PT.z - Lz]]); if (Pl) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fill(Pl); ctx.restore(); }
    if (so > .01 && o.silueta !== false) { const Ls = 820 * so, pt = ([u, v]) => [PT.x + u * (1 + v * .5) + v * Ls * .12, -.6, PT.z - v * Ls],
        Ps = poly3([[-180, 0], [-172, .18], [-146, .34], [-104, .45], [-128, .49], [-128, .55], [-76, .55], [-68, 1], [68, 1], [76, .55], [128, .55], [128, .49], [104, .45], [146, .34], [172, .18], [180, 0]].map(pt));
      if (Ps) { ctx.fillStyle = `rgba(2,6,14,${.74 * clamp(so * 2.5)})`; ctx.fill(Ps); } } }
  /* el pasillo de detrás de la puerta (se ve por el hueco del muro) */
  put_(Q.Z1 + 6, () => { const x0 = PT.x - 250, x1 = PT.x + 250, zf = PT.fondo, k = 1 - so * .8;
    decPolySK([[x0, -640, zf], [x1, -640, zf], [x1, 0, zf], [x0, 0, zf]], cssc(mixc([6, 22, 30], [40, 110, 116], .5 * k)));
    { const c = PJ(PT.x, -330, zf), s = PS(zf), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 300 * s); g.addColorStop(0, `rgba(190,255,240,${.75 * k})`); g.addColorStop(.4, `rgba(110,220,210,${.4 * k})`); g.addColorStop(1, 'rgba(60,160,160,0)'); const Pw = poly3([[PT.x - 90, -520, zf - 1], [PT.x + 90, -520, zf - 1], [PT.x + 90, -150, zf - 1], [PT.x - 90, -150, zf - 1]]); if (Pw) { ctx.fillStyle = g; ctx.fill(Pw); ctx.strokeStyle = 'rgb(8,26,34)'; ctx.lineWidth = Math.max(1 / U, 9 * s); ctx.stroke(Pw); const m = PJ(PT.x, -520, zf - 1), n = PJ(PT.x, -150, zf - 1); ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(n[0], n[1]); ctx.stroke(); } }
    for (const [xa, col] of [[x0, [10, 34, 44]], [x1, [6, 24, 32]]]) decPolySK([[xa, -640, Q.Z1], [xa, -640, zf], [xa, 0, zf], [xa, 0, Q.Z1]], cssc(mixc([3, 12, 18], col, .4 + .6 * k)));
    { const a = PJ(PT.x, 0, zf), b = PJ(PT.x, 0, Q.Z1), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([8, 28, 36], [80, 170, 164], .7 * k))); g.addColorStop(1, cssc(mixc([6, 20, 28], [30, 80, 84], .6 * k))); const Pf = poly3([[x0, 0, zf], [x1, 0, zf], [x1, 0, Q.Z1], [x0, 0, Q.Z1]]); if (Pf) { ctx.fillStyle = g; ctx.fill(Pf); } }
    decPolySK([[x0, -640, zf], [x1, -640, zf], [x1, -640, Q.Z1], [x0, -640, Q.Z1]], 'rgb(3,10,16)'); });
  /* el umbral se oscurece con la sombra */
  if (so > .01) put_(Q.Z1 + 2.5, () => { const Pd = poly3([[PT.x - 230, -PT.alto - 10, Q.Z1 + 1], [PT.x + 230, -PT.alto - 10, Q.Z1 + 1], [PT.x + 230, 0, Q.Z1 + 1], [PT.x - 230, 0, Q.Z1 + 1]]); if (Pd) { ctx.fillStyle = `rgba(2,5,12,${.86 * so})`; ctx.fill(Pd); } });
  { const p = PJ(PT.x, -300, Q.Z1), s = PS(Q.Z1); LGT(p[0], p[1], 620 * s, '150,240,230', .4 * (1 - so * .9) * (o.rayos ?? 1)); }
  /* la isla: los montantes y las baldas (detrás de lo que guardan), las cosas con su etiqueta y los montantes de delante */
  put_(IS.z1 + 1, () => { if (IS.z0 - CAM.z < 30) return; sombraContacto(IS.x0 - 10, IS.x1 + 10, IS.z0 - 16, IS.z1 + 10, { a: .5, r: 22 });
    for (const x of [-360, -120, 120, 360]) box3({ x0: x - 6, x1: x + 6, y0: -IS.tope, y1: 0, z0: IS.z1 - 12, z1: IS.z1 }, { front: M[1], left: M[1], right: M[0] });
    for (const a of IS.baldas) decNitSK(() => box3({ x0: IS.x0, x1: IS.x1, y0: -a, y1: -a + 9, z0: IS.z0, z1: IS.z1 }, { top: A.balda, front: M[4], bottom: M[0], left: M[2], right: M[1] }));
    box3({ x0: IS.x0 - 8, x1: IS.x1 + 8, y0: -IS.tope - 16, y1: -IS.tope, z0: IS.z0 - 6, z1: IS.z1 }, { front: M[3], bottom: M[0], top: M[4], left: M[2], right: M[1] }); });
  NEG_LOTES_SK.forEach(([k, x, alto, tag, esc, dx], i) => { put_(1046 - i * .01, () => { if (IS.z0 - CAM.z < 30) return; const p = PJ(x, -alto, 1046), s = PS(1046); ctx.fillStyle = 'rgba(4,10,14,.4)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 46 * esc * s, 5 * s, 0, 0, TAU); ctx.fill(); decBillSK(A.spr[k], x, -alto, 1046, { k: esc }); });
    if (tag) put_(IS.z0 - .6, () => { if (IS.z0 - CAM.z < 30) return; decBillSK(negTagSK(tag), x + (dx ?? (alto === 125 ? 62 : 40)), -alto + 30 + (alto ? 0 : -60), IS.z0 - 1); }); });
  put_(IS.z0 - .6, () => { if (IS.z0 - CAM.z < 30) return; decBillSK(negTagSK('LOTE 31'), 84, -125 + 30, IS.z0 - 1); });
  put_(IS.z0 - .5, () => { if (IS.z0 - CAM.z < 30) return; for (const x of [-360, -120, 120, 360]) { box3({ x0: x - 8, x1: x + 8, y0: -IS.tope, y1: 0, z0: IS.z0, z1: IS.z0 + 14 }, { front: M[4], left: M[2], right: M[1] }); box3({ x0: x - 8, x1: x - 4, y0: -IS.tope, y1: 0, z0: IS.z0 - .5, z1: IS.z0 }, { front: M[5] }); } });
  /* el ancla apoyada en el costado de la isla, y bultos sueltos por la sala */
  put_(1012, () => { if (1012 - CAM.z < 30) return; sombraContacto(400, 520, 990, 1030, { round: true, a: .4, r: 12 }); decBillSK(A.spr.ancla, 462, 0, 1012, { k: 1 }); decBillSK(negTagSK('LOTE 36'), 500, -96, 1011); });
  for (const [k, x, z, esc] of [['caja', -780, 1700, 1.5], ['barril', -700, 1560, 1.4], ['caja', 760, 1820, 1.6], ['baul', 700, 600, 1.4], ['barril', 800, 1240, 1.5], ['caja', -800, 420, 1.5], ['botellas', -690, 330, 1.4], ['caja', 250, 1880, 1.4], ['barril', 120, 1900, 1.3]])
    put_(z, () => { if (z - CAM.z < 30) return; sombraContacto(x - 40 * esc, x + 40 * esc, z - 14, z + 10, { a: .4, r: 12 }); decBillSK(A.spr[k], x, 0, z, { k: esc }); });
  for (const [x, z, i] of [[-850, 1900, 1], [850, 1950, 0], [-860, 900, 2], [860, 200, 1]]) put_(z, () => { if (z - CAM.z < 30) return; decBillSK(negCoralPintaSK(i), x, 0, z, { k: 1.3 }); });
  for (const [x, z, h] of [[820, 1930, 200], [-840, 1300, 160], [-150, 1960, 150]]) put_(z, () => negAlgaSK(t, x, z, h, x));
  for (const F of Q.FAROLES) put_(F.z - 1, () => negFarolSK(t, F, kF));
  for (const [x, z] of [[-640, 1500], [620, 900]]) negBurbujasSK(put_, t, x, 0, z, { n: 4, alto: 640, sem: x });
  const fin = negCierreSK(t, o, AG, { vig: .86 });
  const kL = (x, z) => { let k = .25 + .3 * (1 - so) * clamp(1 - Math.hypot(x - PT.x, z - PT.z) / 1500); for (const F of Q.FAROLES) k += .5 * kF * clamp(1 - Math.hypot(x - F.x, z - F.z) / 700); return clamp(k); };
  const luz = (x, y, z) => ({ k: kL(x, z), col: [220, 220, 190] }), luzSK = (x, y, z) => negLuzSK(kL(x, z), mixc(NEG_AMBAR_SK, NEG_AGUA_SK, .5), .08);
  const altoSK = (x, z) => x > IS.x0 && x < IS.x1 && z > IS.z0 - 14 && z < IS.z1 + 4 ? Q.BALDA.alto : 0;
  const D = { fin, luz, luzSK, altoSK, balda: Q.BALDA, lotes: Q.LOTES, puerta: { x: PT.x, z: PT.z, ancho: PT.ancho, alto: PT.alto, fuera: PT.fuera, umbral: PT.umbral }, ronda: Q.RONDA, frente: Q.FRENTE, isla: IS, faroles: Q.FAROLES };
  D.opcSK = (x, z, ex) => negOpcSK(D, x, z, ex);
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   3 · EL PASILLO DE VENTANILLAS (ventanillasSK): una sala larga (a lo largo de x) con el muro de ventanillas al fondo (z 900). Cada ventanilla
   es un HUECO DE VERDAD en el muro: el funcionario va DETRÁS (dentro: [x, alto 60, 990], sobre la tarima de la trastienda) y el muro lo
   recorta; el cliente, delante (cliente: [x, 800]); el mostrador sobresale 32 cm a 100 de alto.
   Planta (cm): x −2000…1500, z −900…900, techo −620. Ventanillas (VENT): la 1 (x −1500, cerrada), la 3 (−1000), la 9 (−500), EL NEGOCIADO 14
   (x 0: hueco de 220 × 152 con el arco: el pez globo cabe deshinchado (57 cm) e hinchado al 2 (161 cm) NO: el muro lo recorta), la 8 de doña Octavia (x 600, doble: 340 de ancho) y la 5
   (1150, cerrada: «VUELVA AYER»). El MARCADOR de turno cuelga entre la 9 y la 14; el DISPENSADOR de números, a la izquierda (x −1560).
   LA PUERTA de don Estoque está en la pared de la derecha (x 1500, z 490…750, 330 de alto): se entra de perfil, hacia −x, la espada por
   delante; la pared de este lado se pinta por delante de quien aún está fuera (fuera: [1720, 620]) y por detrás de quien ya entró.
   o: { turno (el número del marcador; 17), turnoT (t0 en que cambió a ese número: las cifras caen como en un panel de aeropuerto),
        puerta (0…1 abierta, o t0: se abre de golpe en .25 s y rebota; de serie, cerrada), luces (1), rayos, causticas, agua, grado, temblor,
        items, post, tono }
   D: { fin, luz, luzSK, altoSK, opcSK, vent {3: {x, n, ancho, hueco {x0, x1, y0, y1 (altos)}, dentro [x, alto, z], cliente [x, z],
        mostrador {x0, x1, alto, z0, z1}}, 9: …, 14: …, 8: …}, funcionarios [[x, alto, z] × 4], cola [[x, z]…: los que esperan detrás de cada
        cliente], marcador {x, y, z}, dispensador {x, z, boca [x, alto, z]}, puerta {x, z, ancho, alto, fuera [x, z], dentro [x, z], abierta} }
   ===================================================================== */
const NEG_VENT_SK = { X0: -2000, X1: 1500, Z0: -900, Z1: 900, TECHO: -620, TRAS: 1150, TARIMA: 60,
  VENT: [{ n: 1, x: -1500, ancho: 180, y0: 100, y1: 260, cerrada: 'CERRADO' }, { n: 3, x: -1000, ancho: 180, y0: 100, y1: 260 }, { n: 9, x: -500, ancho: 180, y0: 100, y1: 260 },
    { n: 14, x: 0, ancho: 220, y0: 100, y1: 252, rot: 'NEGOCIADO 14' }, { n: 8, x: 600, ancho: 340, y0: 100, y1: 270 }, { n: 5, x: 1150, ancho: 180, y0: 100, y1: 260, cerrada: 'VUELVA AYER' }],
  MARCADOR: { x: -250, y: -505, z: 720 }, DISPENSADOR: { x: -1560, z: 770, boca: [-1560, 104, 768] }, PUERTA: { x: 1500, z: 620, z0: 490, z1: 750, ancho: 260, alto: 330, fuera: [1720, 620], dentro: [1280, 620] },
  FAROLES: [{ x: -1250, y0: -620, y: -400, z: 470, i: 0, r: 520 }, { x: 260, y0: -620, y: -400, z: 330, i: 1, r: 520 }, { x: 750, y0: -620, y: -400, z: 470, i: 2, r: 520 }],
  AVISOS: [[-1250, ['COJA', 'NÚMERO']], [-750, ['SIN NÚMERO', 'NO HAY', 'TURNO']], [320, ['IMPRESO', 'B-12 BIS:', 'EN LA 9']], [880, ['RECLAME', 'EN LA 14']]] };
function negVentPintaSK() {
  if (NEG_SK.vent) return NEG_SK.vent; const Q = NEG_VENT_SK, P = PAL_NEG_SK, M = P.madera, L = P.laton, PT = Q.PUERTA, R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }, H_ = -Q.TECHO;
  const pared = (zz, Y, x, y, sem) => { const u = ((zz % 600) + 600) % 600; if (Y > 520) return decRampaSK(P.piedra, .2 + (Y < 528 || Y > 612 ? .3 : 0), x, y); if (u < 70) return decRampaSK(P.piedra, .58 - Math.abs(u / 70 - .4) * .4 - Y / 1800, x, y); if (Y < 400) return negCajonSK(u - 70, Y, x, y, .24 - (Y > 300 ? (Y - 300) / 500 : 0), 66.25, 44.4, PAL_NEG_SK.madera.slice(0, 5)); if (Y < 412) return decRampaSK(L, .45, x, y); return negSillarSK(zz, Y, x, y, .42 - Y / 2000, 110, 54); };
  const S = negSalaPintaSK(R, {
    fondo: (X, Y, x, y) => { if (Y > 520) return decRampaSK(P.piedra, .2 + (Y < 528 || Y > 612 ? .3 : 0) + N2(X * .1, Y * .1) * .04, x, y); if (Y > 506) return decRampaSK(L, Y > 514 ? .7 : .4, x, y);
      for (const V of Q.VENT) { const dx = X - V.x, ad = Math.abs(dx), hw = V.ancho / 2; if (ad > hw + 60) continue; const yt = V.y1 - Math.pow(ad / hw, 2) * 30;
        if (ad < hw && Y > V.y0 && Y < yt) { const e = Math.min(hw - ad, Y - V.y0, yt - Y); if (e < 5) return decRampaSK(L, .7 - e / 12, x, y);
          if (V.cerrada) { const b = (Y - V.y0) % 15; return decRampaSK(P.hierro, .52 + (b < 3 ? -.3 : b > 12 ? .22 : 0) + N2(X * .05, Y * .3) * .06, x, y); }
          if (Y > yt - 36) return (ad % 15 < 3 || Y < yt - 33) ? decRampaSK(L, .42, x, y) : null; return null; }
        if (Y > V.y0 - 14 && Y < V.y1 + 18 && ad < hw + 18) return decRampaSK(M, .66 - (ad > hw + 14 || Y > V.y1 + 14 ? .22 : 0) - (Y < V.y0 ? .1 : 0) + N2(X * .3, Y * .04) * .07, x, y);
        if (Y > V.y1 + 34 && Y < V.y1 + 104 && ad < (V.n > 9 ? 62 : 44)) { const e = Math.min((V.n > 9 ? 62 : 44) - ad, Y - V.y1 - 34, V.y1 + 104 - Y); return e < 5 ? decRampaSK(L, .7 - e / 10, x, y) : decRampaSK(P.tinta, .3 + N2(X * .1, Y * .1) * .1, x, y); }
        if (Y <= V.y0 - 14 && ad < hw + 18) { const k = Math.floor((dx + hw + 18) / ((V.ancho + 36) / (V.ancho > 250 ? 3 : 2))), w2 = (V.ancho + 36) / (V.ancho > 250 ? 3 : 2), u = dx + hw + 18 - k * w2, e = Math.min(u, w2 - u, Y - 10, V.y0 - 14 - Y); return decRampaSK(M, (e < 3 ? .26 : e < 10 ? .6 : e < 12 ? .3 : .46) + N2(X * .04, Y * .3) * .07 - (Y < 10 ? .2 : 0), x, y); } }
      if (Y < 132) return negTablaSK(Y * 2 + 700, X, x, y, .42 - (Y < 9 ? .2 : 0), 26); if (Y < 142) return decRampaSK(L, Y > 138 ? .66 : .36, x, y);
      return negSillarSK(X + 2000, Y, x, y, .54 - Y / 1500 - Math.pow(Math.abs(X + 250) / 1750, 4) * .08, 120, 60); },
    lado: (z, Y, der, x, y) => pared(z + 900, Y, x, y, der ? 3 : 0),
    suelo: (X, z, x, y) => { const lx = Math.floor((X + 3000) / 100), lz = Math.floor((z + 3000) / 100), u = (X + 3000) / 100 - lx, v = (z + 3000) / 100 - lz, osc = (lx + lz) & 1, paso = Math.exp(-Math.pow((z - 760) / 130, 2)) * .1;
      let c = decRampaSK(osc ? P.botella : P.piedra, (osc ? .46 : .6) + (hsh(lx, lz) - .5) * .1 + N2(X * .03, z * .03) * .06 - paso - (u < .03 || v < .03 ? .2 : 0) - (z > 840 ? .12 : 0) - Math.pow(Math.abs(z) / 900, 8) * .1, x, y);
      for (const F of Q.FAROLES) { const d = Math.hypot(X - F.x, (z - F.z) * 1.1) / 520; if (d < 1) c = mixc(c, [255, 190, 100], (1 - d) * (1 - d) * .3); }
      for (const V of Q.VENT) if (!V.cerrada) { const d = Math.hypot((X - V.x) / (V.ancho * .9), (z - 900) / 260); if (d < 1) c = mixc(c, [255, 214, 140], (1 - d) * .32); }
      return c; },
    techo: (X, z, x, y) => decRampaSK(P.piedra, .1 + ((X + 2000) % 500 < 40 ? .1 : 0) + (Math.abs(z) % 450 < 24 ? .06 : 0), x, y) });
  /* los números en su placa, los rótulos y los avisos */
  { const g = S.c.fondo.getContext('2d'), oro = cssc(L[5]), som = 'rgb(4,10,40)';
    for (const V of Q.VENT) { const [px, py] = S.pf(V.x, V.y1 + 104); negTextoSK(g, String(V.n), px + 1, py + 1, 2, oro, som);
      if (V.rot) { const [qx, qy] = S.pf(V.x, V.y1 + 142); g.fillStyle = cssc(M[1]); g.fillRect(qx - 44, qy, 88, 11); g.fillStyle = cssc(L[3]); g.fillRect(qx - 44, qy, 88, 1); negTextoSK(g, V.rot, qx + 1, qy, 1, oro); }
      if (V.cerrada) { const [qx, qy] = S.pf(V.x, 205), w = negAnchoSK(V.cerrada, 1) + 8; g.fillStyle = cssc(P.papel[4]); g.fillRect(qx - w / 2, qy, w, 13); g.fillStyle = cssc(P.papel[2]); g.fillRect(qx - w / 2, qy + 12, w, 1); negTextoSK(g, V.cerrada, qx + 1, qy + 1, 1, 'rgb(170,30,34)'); } }
    for (const [X, lin] of Q.AVISOS) { const [px, py] = S.pf(X, 400), w = 70, h = 12 + lin.length * 10; g.fillStyle = cssc(M[1]); g.fillRect(px - w / 2 - 2, py - 2, w + 4, h + 4); g.fillStyle = cssc(P.papel[4]); g.fillRect(px - w / 2, py, w, h); g.fillStyle = cssc(P.papel[2]); g.fillRect(px - w / 2, py + h - 1, w, 1); g.fillStyle = 'rgb(170,30,34)'; g.fillRect(px - w / 2 + 3, py + 3, w - 6, 2);
      lin.forEach((s, i) => negTextoSK(g, s, px + 1, py + 6 + i * 10, 1, cssc(P.tinta[1]))); }
    for (const [s, X] of [['VUELVA USTED MAÑANA', -1100], ['NEGOCIADO DE ASUNTOS VARIOS', 350]]) { const [px, py] = S.pf(X, 600); negTextoSK(g, s, px, py + 4, 2, cssc(L[4]), 'rgb(6,16,24)'); } }
  /* la pared de la derecha en dos trozos: el del fondo (z 490…900, con el hueco de la puerta) y el de delante (z −900…490) */
  const derF = setTexPintaSK(Q.Z1 - PT.z0, H_, 4, (Zc, Yd, x, y) => { const z = Q.Z1 - Zc, Y = H_ - Yd, e = Math.min(z - PT.z0, PT.z1 - z); if (z < PT.z1 + 24 && Y < PT.alto + 24) { if (z < PT.z1 && Y < PT.alto) return null; return decRampaSK(M, .64 - (Y > PT.alto + 18 || z > PT.z1 + 18 ? .2 : 0), x, y); } if (Y > PT.alto + 44 && Y < PT.alto + 96 && z < PT.z1 - 20 && z > PT.z0 + 30) return decRampaSK(P.tinta, .3, x, y); return pared(z + 900, Y, x, y, 3); });
  { const g = derF.c.getContext('2d'); negTextoSK(g, 'DUELOS', Math.round((Q.Z1 - 620) / 4) - 1, Math.round((H_ - PT.alto - 96) / 4) + 1, 1, cssc(L[5])); }
  const derC = setTexPintaSK(PT.z0 - Q.Z0, H_, 4, (Zc, Yd, x, y) => { const z = PT.z0 - Zc, Y = H_ - Yd; if (z > PT.z0 - 24 && Y < PT.alto + 24) return decRampaSK(M, .64 - (z < PT.z0 - 18 ? .2 : 0), x, y); return pared(z + 900, Y, x, y, 3); });
  /* la trastienda que se ve por cada hueco (2 cm por píxel): archivadores, un perchero y un calendario */
  const tras = setTexPintaSK(420, 300, 2, (X, Yd, x, y) => { const Y = 300 - Yd; if (X > 300 && X < 372 && Y > 150 && Y < 240) { const e = Math.min(X - 300, 372 - X, Y - 150, 240 - Y); return e < 3 ? decRampaSK(M, .3, x, y) : Y > 218 ? [180, 50, 50] : decRampaSK(P.papel, .8 - ((Math.floor(X / 8) + Math.floor(Y / 9)) % 2) * .12, x, y); } return negCajonSK(X, Y, x, y, .3 + Y / 1400, 60, 40); });
  /* el mostrador (latón gastado), el marcador de turno, el dispensador y la hoja de la puerta */
  const most = setTexPintaSK(340, 32, 2, (X, Zd, x, y) => decRampaSK(M, .7 + N2(X * .05, Zd * .3) * .1 - (Zd > 28 ? .25 : 0), x, y));
  const marc = decPiezaSK(150, 86, (g, w, h, F) => { F(20, 0, 3, 12, L[1]); F(w - 23, 0, 3, 12, L[1]); F(0, 12, w, h - 12, M[1]); F(3, 15, w - 6, h - 18, [12, 16, 26]); F(0, 12, w, 3, L[3]); F(0, h - 3, w, 3, L[1]); F(0, 12, 3, h - 12, L[2]); F(w - 3, 12, 3, h - 12, L[1]); negTextoSK(g, 'SU TURNO', w / 2 + 1, 17, 2, cssc(L[5])); F(42, 42, 66, 38, [4, 6, 12]); F(42, 60, 66, 1, [40, 44, 60]); });
  const disp = decPiezaSK(40, 70, (g, w, h, F) => { F(8, 26, 24, 40, L[2]); F(8, 26, 5, 40, L[4]); F(27, 26, 5, 40, L[1]); F(4, 64, 32, 6, L[1]); F(4, 64, 32, 1, L[3]); for (let y = 0; y < 24; y++) { const r = Math.round(16 * Math.sqrt(1 - Math.pow((23 - y) / 24, 2))); for (let x = -r; x <= r; x++) F(20 + x, 2 + y, 1, 1, decRampaSK(P.caucho, .6 - Math.hypot(x + 6, y - 8) / 26, x + 40, y)); }
    F(10, 20, 20, 4, [20, 14, 18]); F(13, 21, 14, 14, P.papel[5]); F(13, 34, 14, 1, P.papel[2]); F(15, 24, 10, 1, P.tinta[1]); F(15, 27, 7, 1, P.tinta[1]); F(12, 42, 16, 14, P.tinta[0]); F(18, 0, 4, 3, L[4]); });
  { const g = disp.getContext('2d'); negTextoSK(g, 'Nº', 20.5, 43, 1, cssc(L[5])); }
  const hoja = setTexPintaSK(130, 330, 2, (X, Yd, x, y) => { const Y = 330 - Yd, e = Math.min(X, 130 - X, Y, 330 - Y), d = Math.hypot(X - 65, Y - 230); if (d < 34) return d > 28 ? decRampaSK(L, .6, x, y) : decRampaSK(P.vidrio, .3 + (Y - 230) / 80, x, y); if (e < 6) return decRampaSK(L, .5, x, y); const q = Math.min(Math.abs(Y - 100) - 60, 0) + Math.min(X - 20, 110 - X, 0); return decRampaSK(P.terciopelo, .5 + (q < 0 ? 0 : .16) + N2(X * .2, Y * .03) * .08, x, y); });
  return (NEG_SK.vent = { sala: S.sala, derF: derF.T, derC: derC.T, tras: tras.T, most: most.T, marc: decSprSK(marc, 2, .5), disp: decSprSK(disp, 2, .5), hoja: hoja.T }); }
/* un letrero de letra pixel como sprite (cm por píxel de letra), guardado por texto */
function negLetreroSK(txt, cm, col) { const key = 'let' + txt + '|' + cm + '|' + col; if (NEG_SK[key]) return NEG_SK[key]; const w = negAnchoSK(txt, 1) + 2, c = decLienzoSK(w, 11, g => { if (typeof pxText === 'function') pxText(g, txt, 1, 0, 1, col); }); return (NEG_SK[key] = decSprSK(c, cm, .5)); }
function ventanillasSK(put_, t, o = {}) {
  const Q = NEG_VENT_SK, A = negVentPintaSK(), P = PAL_NEG_SK, M = P.madera, L = P.laton, kF = clamp(o.luces ?? 1), PT = Q.PUERTA; lightsBegin(); T0();
  if (o.temblor) tiembleSK(t, o.temblor);
  const ab = o.puerta == null ? 0 : o.puerta > 1 ? (t < o.puerta ? 0 : 1 + .22 * Math.exp(-(t - o.puerta - .25) * 5) * Math.cos((t - o.puerta - .25) * 16) * (t > o.puerta + .25 ? 1 : 0) - (t < o.puerta + .25 ? 1 - sm((t - o.puerta) / .25) : 0)) : clamp(o.puerta);
  fill('rgb(3,10,16)');
  const R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO };
  decNitSK(() => { negPlanoSK(A.sala.suelo, R, 0); negPlanoSK(A.sala.techo, R, R.top, 16); });
  const AG = negAguaSK(put_, t, o, R, { x0: -1900, x1: 1400, y0: -580, y1: -20, z0: -400, z1: 860 }, 'ven');
  put_(R.z1 + 2, () => decNitSK(() => vplane(A.sala.fondo, [R.x0, R.z1], [R.x1, R.z1], R.top, 0)));
  put_(R.z1 + 1, () => decNitSK(() => { decParedSK(A.sala.izq, R.x0, R.z0, R.z1, R.top, 0, 1); decParedSK(A.derF, R.x1, PT.z0, R.z1, R.top, 0, -1); }));
  put_(PT.z0 - 1, () => decNitSK(() => decParedSK(A.derC, R.x1, R.z0, PT.z0, R.top, 0, -1)));
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 50, d: 60, a: .4 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 50, d: 50, a: .34 });
  /* detrás de la puerta: el pasillo de los duelos (oscuro, con una luz al fondo) y las dos hojas, que abren hacia fuera */
  put_(R.z1 + 1.6, () => { const x1 = Q.X1 + 420; decPolySK([[Q.X1, -PT.alto - 20, PT.z1 + 30], [x1, -PT.alto - 20, PT.z1 + 30], [x1, 0, PT.z1 + 30], [Q.X1, 0, PT.z1 + 30]], 'rgb(6,20,28)');
    decPolySK([[Q.X1, 0, PT.z1 + 30], [x1, 0, PT.z1 + 30], [x1, 0, PT.z0 - 30], [Q.X1, 0, PT.z0 - 30]], 'rgb(14,40,46)'); decPolySK([[x1, -PT.alto - 20, PT.z0 - 30], [x1, -PT.alto - 20, PT.z1 + 30], [x1, 0, PT.z1 + 30], [x1, 0, PT.z0 - 30]], 'rgb(30,84,88)');
    if (ab > .02) { const p = PJ(x1, -200, PT.z), s = PS(PT.z); LGT(p[0], p[1], 300 * s, '150,240,230', .5 * clamp(ab)); } });
  put_(R.z1 + 1.3, () => { const an = clamp(ab, 0, 1.3) * 1.75; for (const [zh, sg] of [[PT.z0, 1], [PT.z1, -1]]) { const ex = Q.X1 + Math.sin(an) * 130, ez = zh + sg * Math.cos(an) * 130; decNitSK(() => vplane(A.hoja, sg > 0 ? [ex, ez] : [Q.X1, zh], sg > 0 ? [Q.X1, zh] : [ex, ez], -PT.alto, 0)); } });
  /* las ventanillas: la trastienda por el hueco, la luz de dentro y el mostrador */
  for (const V of Q.VENT) { if (!V.cerrada) { put_(Q.TRAS + 2, () => { decNitSK(() => vplane(A.tras, [V.x - 210, Q.TRAS], [V.x + 210, Q.TRAS], -330, -30)); const Pv = poly3([[V.x - 210, -330, Q.TRAS - 1], [V.x + 210, -330, Q.TRAS - 1], [V.x + 210, -30, Q.TRAS - 1], [V.x - 210, -30, Q.TRAS - 1]]); if (Pv) { ctx.fillStyle = 'rgba(255,190,110,.12)'; ctx.fill(Pv); } });
      const p = PJ(V.x, -200, Q.Z1), s = PS(Q.Z1); LGT(p[0], p[1], (V.ancho + 150) * s, '255,200,120', .34 * kF); }
    put_(Q.Z1 - 33, () => { if (Q.Z1 - CAM.z < 60) return; const hw = V.ancho / 2 + 16; decNitSK(() => box3({ x0: V.x - hw, x1: V.x + hw, y0: -V.y0 - 2, y1: -V.y0 + 7, z0: Q.Z1 - 32, z1: Q.Z1 }, { top: A.most, front: L[3], bottom: M[0], left: M[2], right: M[1] }));
      const a = PJ(V.x - hw, -V.y0 + 7, Q.Z1 - 32), b = PJ(V.x + hw, -V.y0 + 7, Q.Z1 - 32), sc = PS(Q.Z1 - 32); ctx.fillStyle = 'rgba(2,8,12,.4)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 20 * sc); }); }
  /* el tubo neumático por lo alto del muro, con sus cápsulas */
  put_(Q.Z1 - 4, () => { negTuboSK(t, -1960, 1460, -468, Q.Z1 - 6, { n: 4, vel: 300, paso: 250 }); negTuboSK(t, -1960, 1460, -440, Q.Z1 - 6, { n: 3, vel: 220, dir: -1, sem: 4, paso: 250 }); });
  /* el marcador de turno: las cifras caen al cambiar */
  { const MK = Q.MARCADOR; put_(MK.z, () => { if (MK.z - CAM.z < 40) return; const n = o.turno ?? 17, u = o.turnoT == null ? 1 : clamp((t - o.turnoT) / .42), bal = o.turnoT != null && t > o.turnoT ? Math.exp(-(t - o.turnoT) * 3) * Math.sin((t - o.turnoT) * 14) * .02 : 0;
      for (const dx of [-110, 110]) { const a = PJ(MK.x + dx, Q.TECHO, MK.z), b = PJ(MK.x + dx, MK.y - 62, MK.z); ctx.strokeStyle = 'rgb(60,44,24)'; ctx.lineWidth = Math.max(1 / U, 3 * PS(MK.z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      decBillSK(A.marc, MK.x, MK.y + 86, MK.z, { rot: bal, py: -172 }); const cif = (s, f) => { if (f <= .02) return; const S2 = negLetreroSK(String(s).padStart(2, '0'), 7, 'rgb(255,214,120)'), p = PJ(MK.x, MK.y + 34, MK.z - 1); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, f); ctx.translate(-p[0], -p[1]); decBillSK(S2, MK.x + 3, MK.y + 34 + 44, MK.z - 1); ctx.restore(); };
      if (u >= 1) cif(n, 1); else if (u < .45) cif(n - 1, 1 - u / .45); else cif(n, (u - .45) / .55);
      const p = PJ(MK.x, MK.y + 30, MK.z), s = PS(MK.z); LGT(p[0], p[1], 190 * s, '255,200,110', .3 * (u < 1 ? 1.6 : 1)); }); }
  /* el dispensador de números */
  { const DI = Q.DISPENSADOR; put_(DI.z, () => { if (DI.z - CAM.z < 30) return; sombraContacto(DI.x - 34, DI.x + 34, DI.z - 12, DI.z + 10, { round: true, a: .42, r: 10 }); decBillSK(A.disp, DI.x, 0, DI.z); }); }
  /* los separadores de cola delante de cada ventanilla abierta: dos postes y su cuerda */
  for (const x of [-1250, -750, -250, 300, 900]) { for (const z of [600, 780]) put_(z, () => negPosteSK(x, z)); put_(599, () => negCuerdaSK([x, 600], [x, 780])); }
  for (const [x, z, i] of [[-1950, 860, 0], [1440, -260, 1], [-1940, 100, 2], [1100, 868, 2]]) put_(z, () => { if (z - CAM.z < 30) return; decBillSK(negCoralPintaSK(i), x, 0, z, { k: 1.3 }); });
  for (const [x, z, h] of [[-1900, 840, 210], [1420, 860, 180], [-1760, 870, 150]]) put_(z, () => negAlgaSK(t, x, z, h, x));
  for (const F of Q.FAROLES) put_(F.z - 1, () => negFarolSK(t, F, kF));
  for (const [x, z] of [[-1700, 500], [1000, 300]]) negBurbujasSK(put_, t, x, 0, z, { n: 4, alto: 560, sem: x });
  const fin = negCierreSK(t, o, AG, { vig: .8 });
  const kL = (x, z) => { let k = .34; for (const V of Q.VENT) if (!V.cerrada) k += .4 * clamp(1 - Math.hypot(x - V.x, z - 900) / 520); for (const F of Q.FAROLES) k += .4 * kF * clamp(1 - Math.hypot(x - F.x, z - F.z) / 700); return clamp(k); };
  const luz = (x, y, z) => ({ k: kL(x, z), col: [255, 226, 180] }), luzSK = (x, y, z) => negLuzSK(kL(x, z), mixc(NEG_AMBAR_SK, NEG_AGUA_SK, .4), .08);
  const altoSK = (x, z) => z > Q.Z1 && x < Q.X1 ? Q.TARIMA : 0, vent = {}, funcionarios = [], cola = [];
  for (const V of Q.VENT) if (!V.cerrada) { vent[V.n] = { x: V.x, n: V.n, ancho: V.ancho, hueco: { x0: V.x - V.ancho / 2, x1: V.x + V.ancho / 2, y0: V.y0, y1: V.y1 }, dentro: [V.x, Q.TARIMA, 990], cliente: [V.x, 800], mostrador: { x0: V.x - V.ancho / 2 - 16, x1: V.x + V.ancho / 2 + 16, alto: V.y0 + 2, z0: Q.Z1 - 32, z1: Q.Z1 } }; funcionarios.push([V.x, Q.TARIMA, 990]); if (V.n !== 14) cola.push([V.x + 40, 640], [V.x - 30, 500]); }
  cola.push([-1420, 560], [-1640, 420], [1040, 520], [420, 380], [-120, 300]);
  const D = { fin, luz, luzSK, altoSK, vent, funcionarios, cola, marcador: Q.MARCADOR, dispensador: Q.DISPENSADOR, puerta: { x: PT.x, z: PT.z, ancho: PT.ancho, alto: PT.alto, fuera: PT.fuera, dentro: PT.dentro, abierta: clamp(ab) }, faroles: Q.FAROLES };
  D.opcSK = (x, z, ex) => negOpcSK(D, x, z, ex);
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   4 · LA SALA DE SUBASTAS, que es también la de los duelos (subastasSK).
   Planta (cm): x −1500…1500, z −900…2300, techo −900. LA PISTA del duelo: una alfombra de terciopelo con ribete de latón, x −560…560,
   z 880…1120 (se pelea de perfil en z 1000; las marcas de «en guardia» en x ±200). En su extremo izquierdo, LA COLUMNA DE EXPEDIENTES del
   árbitro (x −650, z 1000; 124 de ancho, 330 de alto: el árbitro va encima, en [−650, alto 330, 1000]; la espada de Estoque se clava en su
   cara derecha, x −588, a cualquier alto hasta 330: de serie CLAVA [−588, alto 112, 1000]). Al fondo, EL ESTRADO (x ±380, z 1500…1820, alto 90) con el mostrador del subastador
   (x ±170, z 1500…1560, alto 200 desde el suelo; él detrás, en [0, alto 90, 1640]), el caballete del lote y el mazo. A los lados del estrado,
   LAS GRADAS (4 escalones de 70 cm; GRADAS: 56 sitios [x, alto, z]). Delante, LA PRIMERA FILA de butacas mirando a la pista (z 1330;
   BUTACAS: [x, alto 46, z] del asiento); en el hueco de la derecha (x 250…740, medio millar de centímetros de babosa), la Recolectora
   (RECOLECTORA [520, 1330]) con su tarro al lado, en una butaca (TARRO [800, alto 46, 1326]). Arriba, EL RELOJ (centro (0, −650, 2298), radio 120) y LA SIRENA del desayuno (a su derecha).
   o: { hora (horas con decimales: 11.75 = las doce menos cuarto), sirena (t0: la bocina tiembla, da anillos y la sala late en ámbar;
        sirenaFin: de serie t0 + 6), clava (t0: la columna se cimbrea y sueltan papeles), lote (el número del caballete; sin él, vacío),
        mazo (false: lo tiene alguien en la mano), luces (1), rayos (1), causticas, agua, grado, temblor, items, post, tono }
   D: { fin, luz, luzSK, altoSK, opcSK, pista {x0, x1, z0, z1, z, guardia [x, x]}, columna {x, z, ancho, alto, cima [x, alto, z],
        clava [x, alto, z], cimbreo (rad, ahora)}, estrado {x0, x1, z0, z1, alto}, mostrador {x0, x1, z0, z1, alto}, subastador [x, alto, z],
        mazo [x, alto, z], caballete [x, alto, z], gradas, butacas, recolectora [x, z], tarro [x, alto, z], reloj {x, y, z, r},
        sirena (0…1, ahora) }
   ===================================================================== */
const NEG_SUB_SK = { X0: -1500, X1: 1500, Z0: -900, Z1: 2300, TECHO: -900, PISTA: { x0: -560, x1: 560, z0: 880, z1: 1120, z: 1000, guardia: [-200, 200] },
  COLUMNA: { x: -650, z: 1000, ancho: 124, alto: 330, cima: [-650, 330, 1000], clava: [-588, 112, 1000] }, ESTRADO: { x0: -380, x1: 380, z0: 1500, z1: 1820, alto: 90 },
  MOSTRADOR: { x0: -170, x1: 170, z0: 1500, z1: 1560, alto: 200 }, SUBASTADOR: [0, 90, 1640], MAZO: [84, 200, 1530], CABALLETE: [-285, 90, 1600], GRADAS: [], BUTACAS: [], FILA: 1330,
  RECOLECTORA: [520, 1330], TARRO: [800, 46, 1326], RELOJ: { x: 0, y: -650, z: 2298, r: 120 }, SIRENA: [330, -690, 2296], VENTANAS: [-800, 800],
  FAROLES: [{ x: -700, y0: -900, y: -520, z: 700, i: 0, r: 600 }, { x: 700, y0: -900, y: -520, z: 700, i: 1, r: 600 }, { x: -520, y0: -900, y: -560, z: 1700, i: 2, r: 600 }, { x: 520, y0: -900, y: -560, z: 1700, i: 3, r: 600 }] };
(() => { const Q = NEG_SUB_SK; for (const s of [-1, 1]) for (let k = 0; k < 4; k++) for (let i = 0; i < 7; i++) Q.GRADAS.push([s * (500 + i * 134 + (k & 1) * 50), 70 * (k + 1), 1590 + 190 * k]);
  for (const x of [-940, -790, -640, -490, -340, 800, 950]) Q.BUTACAS.push([x, 46, 1326]); })();
function negSubPintaSK() {
  if (NEG_SK.sub) return NEG_SK.sub; const Q = NEG_SUB_SK, P = PAL_NEG_SK, M = P.madera, L = P.laton, R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }, PI_ = Q.PISTA, RJ = Q.RELOJ;
  const S = negSalaPintaSK(R, {
    fondo: (X, Y, x, y) => { const ax = Math.abs(X);
      if (Y > 790) return decRampaSK(P.piedra, .2 + (Y < 800 || Y > 890 ? .3 : 0) + N2(X * .1, Y * .1) * .04, x, y);
      { const d = Math.hypot(X - RJ.x, Y + RJ.y); if (d < RJ.r + 22) { if (d > RJ.r) return decRampaSK(L, .7 - (d - RJ.r) / 30 - (Y + RJ.y) / 600, x, y); const an = Math.atan2(X - RJ.x, Y + RJ.y), m = (an / TAU * 12 % 1 + 1) % 1, m5 = (an / TAU * 60 % 1 + 1) % 1;
          if (d > RJ.r - 22 && (m < .06 || m > .94)) return [30, 30, 44]; if (d > RJ.r - 10 && (m5 < .12 || m5 > .88)) return [70, 70, 84]; return decRampaSK([[150, 150, 130], [196, 194, 168], [226, 222, 196], [240, 236, 214]], .8 - d / 500 + N2(X * .04, Y * .04) * .08, x, y); } }
      { const d = negOjivaSK(X, Y - 90, 620, 640); if (d > 0 && Math.hypot(X - RJ.x, Y + RJ.y) > RJ.r + 22) { if (d < 10) return decRampaSK(L, .6 - d / 24, x, y); const pl = Math.sin(X * .12) * .5 + .5; return decRampaSK(P.terciopelo, .3 + pl * .4 - (Y - 90) / 1800 + (Y < 130 ? -.12 : 0), x, y); } if (d > -22 && Y > 90) return decRampaSK(P.piedra, .76 + d / 60, x, y); }
      for (const vx of Q.VENTANAS) { const d = negOjivaSK(ax - Math.abs(vx), Y - 330, 230, 440); if (d > 0) { if (d < 8) return decRampaSK(P.piedra, .2, x, y); const c = negVidrieraSK(ax - Math.abs(vx) + 115, Y - 330, x, y, X < 0 ? 0 : 5, 57.5, 80); return mixc(c, [20, 60, 70], .2 + (1 - (Y - 330) / 440) * .25); } if (d > -18) return decRampaSK(P.piedra, .8 + d / 50, x, y); }
      if (ax > 380 && Y < 300) return negCajonSK(ax - 380, Y, x, y, .26 - Y / 1600, 62, 42); if (Y < 312 && Y >= 300 && ax > 380) return decRampaSK(L, .45, x, y);
      return negSillarSK(X + 1500, Y, x, y, .5 - Y / 2200 - Math.pow(ax / 1500, 4) * .1, 130, 62); },
    lado: (z, Y, der, x, y) => { const zz = z + 900, u = zz % 640; if (Y > 790) return decRampaSK(P.piedra, .2 + (Y < 800 ? .3 : 0), x, y); if (u < 76) return decRampaSK(P.piedra, .58 - Math.abs(u / 76 - .4) * .4 - Y / 2400 - (Y % 240 < 6 ? .14 : 0), x, y);
      if (Y < 440) return negCajonSK(u - 76, Y, x, y, .26 - (Y > 330 ? (Y - 330) / 500 : 0), 62.6, 44, M.slice(0, 5)); if (Y < 454) return decRampaSK(L, .45, x, y);
      { const d = Math.hypot(u - 358, Y - 620); if (d < 92) { if (d > 76) return decRampaSK(L, .5 - (Y - 620) / 300, x, y); if (Math.abs(u - 358) < 4 || Math.abs(Y - 620) < 4) return [16, 40, 52]; return decRampaSK(P.vidrio, .45 + (Y - 620) / 200, x, y); } }
      return negSillarSK(zz, Y, x, y, .42 - Y / 2600); },
    suelo: (X, z, x, y) => { let c;
      if (X > PI_.x0 && X < PI_.x1 && z > PI_.z0 && z < PI_.z1) { const e = Math.min(X - PI_.x0, PI_.x1 - X, z - PI_.z0, PI_.z1 - z); if (e < 8) c = decRampaSK(L, .6, x, y); else if (e < 14) c = decRampaSK(P.terciopelo, .1, x, y); else if (e > 22 && e < 26) c = decRampaSK(L, .4, x, y);
        else if (Math.abs(X) < 3 || ((Math.abs(Math.abs(X) - 200) < 3) && Math.abs(z - 1000) < 70)) c = decRampaSK(L, .5, x, y); else c = decRampaSK(P.terciopelo, .56 + N2(X * .02, z * .05) * .2 + N2(X * .3, z * .3) * .08 - Math.exp(-Math.pow((z - 1000) / 40, 2)) * .1, x, y); }
      else { c = negTablaSK(X, z, x, y, .46 + N2(X * .004, z * .004) * .12 - Math.pow(Math.abs(X) / 1500, 6) * .2 - (z > 2240 ? .1 : 0), 36); const e = Math.max(PI_.x0 - X, X - PI_.x1, PI_.z0 - z, z - PI_.z1); if (e < 14) c = mixc(c, [4, 10, 14], .4 * (1 - e / 14)); }
      for (const F of Q.FAROLES) { const d = Math.hypot(X - F.x, (z - F.z) * 1.1) / 600; if (d < 1) c = mixc(c, [255, 190, 100], (1 - d) * (1 - d) * .3); }
      for (const vx of Q.VENTANAS) { const d = Math.hypot((X - vx * .8) / 230, (z - 1900) / 420); if (d < 1) c = mixc(c, [150, 240, 226], (1 - d) * .22); }
      return c; },
    techo: (X, z, x, y) => decRampaSK(P.piedra, .12 + ((z + 900) % 640 < 60 ? .1 : 0) + (Math.abs(Math.abs(X) - 700) < 30 ? .08 : 0), x, y) });
  { const g = S.c.fondo.getContext('2d'), [px, py] = S.pf(0, 880); negTextoSK(g, 'SALA DE SUBASTAS Y DUELOS', px, py + 6, 2, cssc(L[4]), 'rgb(6,16,24)');
    for (let k = 1; k <= 12; k++) { const an = k / 12 * TAU, [qx, qy] = S.pf(RJ.x + Math.sin(an) * (RJ.r - 40), -RJ.y + Math.cos(an) * (RJ.r - 40)); if (k % 3 === 0) negTextoSK(g, String(k), qx + 1, qy - 5, 1, 'rgb(30,30,44)'); }
    const [ex, ey] = S.pf(0, 470); negTextoSK(g, '¿QUIÉN DA MÁS?', ex, ey, 2, cssc(L[5]), 'rgb(30,6,16)'); }
  /* la columna de expedientes (2 cm por píxel): legajos atados, carpetas y hojas que asoman */
  const col = decPiezaSK(74, 166, (g, w, h, F) => { let y = h, i = 0; const Pp = P.papel; while (y > 4) { const al = 7 + Math.round(hsh(i, 3) * 8), dx = Math.round((hsh(i, 5) - .5) * 8), x0 = 6 + dx, ww = 62, tipo = hsh(i, 7); y -= al;
      if (tipo < .3) { const C = [[120, 96, 70], [160, 130, 92], [196, 166, 120]]; F(x0, y, ww, al, C[1]); F(x0, y, ww, 1, C[2]); F(x0, y + al - 1, ww, 1, C[0]); F(x0 + 8, y + 2, 14, al - 4, Pp[4]); }
      else if (tipo < .45) { const C = [[60, 90, 120], [90, 124, 150], [130, 164, 186]]; F(x0, y, ww, al, C[1]); F(x0, y, ww, 1, C[2]); F(x0, y + al - 1, ww, 1, C[0]); F(x0 + ww - 20, y + 2, 12, 2, Pp[5]); }
      else { for (let k = 0; k < al; k++) F(x0 + (k % 3 === 0 ? 1 : 0), y + k, ww - (k % 2), 1, k % 3 === 2 ? Pp[2] : k % 3 ? Pp[4] : Pp[5]); F(x0 + ww / 2 - 1, y, 2, al, P.coral[2]); if (hsh(i, 9) < .5) F(x0 + ww - 3, y + 2, 8, 2, Pp[5]); else F(x0 - 5, y + 3, 7, 2, Pp[4]); }
      F(x0, y, 2, al, [255, 255, 255, .0]); i++; }
    F(8, 0, 58, 5, P.terciopelo[2]); F(8, 0, 58, 1, P.terciopelo[3]); F(6, 4, 62, 2, L[3]); });
  /* la butaca de frente (2 cm por píxel) */
  const but = decPiezaSK(46, 58, (g, w, h, F) => { const T = P.terciopelo; for (let y = 0; y < 34; y++) { const r = y < 8 ? Math.round(Math.sqrt(1 - Math.pow((8 - y) / 8, 2)) * 17) : 17; for (let x = -r; x <= r; x++) F(23 + x, y, 1, 1, decRampaSK(T, .62 - Math.abs(x + 4) / 40 - y / 120 + (Math.abs(x) === r || y === 0 ? .2 : 0), x + 30, y)); }
    for (const [bx, by] of [[15, 12], [31, 12], [23, 22]]) F(bx, by, 2, 2, L[4]); F(2, 22, 6, 20, M[2]); F(2, 22, 6, 2, L[3]); F(38, 22, 6, 20, M[1]); F(38, 22, 6, 2, L[3]); F(6, 33, 34, 9, T[2]); F(6, 33, 34, 2, T[3]); F(4, 42, 38, 5, M[2]); F(4, 42, 38, 1, L[2]); F(6, 47, 4, 11, M[1]); F(36, 47, 4, 11, M[1]); });
  /* el frente del mostrador (con el escudo del mazo), el del estrado y el de una grada (2 cm por píxel) */
  const MO = Q.MOSTRADOR, mw = MO.x1 - MO.x0, mos = setTexPintaSK(mw, 110, 2, (X, Yd, x, y) => { const Y = 110 - Yd; if (Y > 102) return decRampaSK(L, Y > 106 ? .75 : .4, x, y); if (Y < 8) return decRampaSK(M, .15, x, y);
    const k = Math.floor(X / (mw / 3)), u = X - k * mw / 3, e = Math.min(u, mw / 3 - u, Y - 8, 102 - Y); let c = decRampaSK(M, (e < 3 ? .3 : e < 9 ? .64 : e < 11 ? .34 : .52) + N2(X * .04, Y * .3) * .07, x, y);
    if (k === 1) { const dx = X - mw / 2, dy = Y - 56, d = Math.hypot(dx, dy); if (d < 34) { c = decRampaSK(L, d > 30 ? .3 : .5 - dx / 90, x, y); const a = dx * .7 + dy * .7, b = -dx * .7 + dy * .7; if ((Math.abs(b) < 3 && a > -22 && a < 12) || (Math.abs(a - 14) < 7 && Math.abs(b) < 12)) c = P.tinta[1]; } }
    return c; });
  const ES = Q.ESTRADO, est = setTexPintaSK(ES.x1 - ES.x0, ES.alto, 2, (X, Yd, x, y) => { const Y = ES.alto - Yd, u = X % 95, e = Math.min(u, 95 - u, Y - 6, ES.alto - 8 - Y); if (Y > ES.alto - 6) return decRampaSK(L, Y > ES.alto - 3 ? .7 : .4, x, y); if (Y < 6) return decRampaSK(M, .14, x, y); return decRampaSK(P.terciopelo, (e < 3 ? .16 : e < 8 ? .6 : .4) + N2(X * .05, Y * .2) * .08, x, y); });
  const gra = setTexPintaSK(1000, 70, 2, (X, Yd, x, y) => { const Y = 70 - Yd, u = X % 134, e = Math.min(u, 134 - u, Y - 4, 62 - Y); if (Y > 64) return decRampaSK(M, Y > 67 ? .8 : .56, x, y); return decRampaSK(M, (e < 3 ? .2 : e < 8 ? .46 : .34) + N2(X * .04, Y * .3) * .07, x, y); });
  /* el mazo sobre su taco, el caballete del lote y la bocina de la sirena */
  const mazo = decPiezaSK(34, 18, (g, w, h, F) => { F(4, 13, 20, 5, M[2]); F(4, 13, 20, 1, M[4]); F(6, 3, 12, 10, M[3]); F(6, 3, 12, 2, M[5]); F(6, 6, 12, 1, L[4]); F(6, 10, 12, 1, L[4]); F(18, 7, 15, 2, M[4]); F(30, 6, 4, 4, L[3]); });
  const cab = decPiezaSK(50, 76, (g, w, h, F) => { for (let i = 0; i < 70; i++) { F(10 + i * .1, 6 + i, 2, 1, M[3]); F(38 - i * .1, 6 + i, 2, 1, M[2]); } F(4, 8, 42, 34, M[1]); F(6, 10, 38, 30, P.papel[4]); F(6, 10, 38, 1, P.papel[5]); F(4, 42, 42, 3, M[4]); negTextoSK(g, 'LOTE', 25.5, 11, 1, cssc(P.tinta[1])); });
  const boc = decPiezaSK(60, 44, (g, w, h, F) => { for (let x = 0; x < 44; x++) { const r = Math.round(4 + Math.pow(x / 44, 2.2) * 17); for (let y = -r; y <= r; y++) F(10 + x, 22 + y, 1, 1, decRampaSK(L, .62 - (y + r * .4) / (r * 2.4) + (x > 40 ? .15 : 0), x, y + 30)); } F(0, 16, 12, 12, P.hierro[2]); F(0, 16, 12, 2, P.hierro[4]); F(54, 2, 3, 40, L[5]); });
  return (NEG_SK.sub = { sala: S.sala, col: decSprSK(col, 2, .5), but: decSprSK(but, 2, .5), mos: mos.T, est: est.T, gra: gra.T, mazo: decSprSK(mazo, 2, .5), cab: decSprSK(cab, 2, .5), boc: decSprSK(boc, 2, .2) }); }
function subastasSK(put_, t, o = {}) {
  const Q = NEG_SUB_SK, A = negSubPintaSK(), P = PAL_NEG_SK, M = P.madera, L = P.laton, kF = clamp(o.luces ?? 1), CO = Q.COLUMNA, ES = Q.ESTRADO, MO = Q.MOSTRADOR, RJ = Q.RELOJ; lightsBegin(); T0();
  if (o.temblor) tiembleSK(t, o.temblor);
  const si = o.sirena != null && t >= o.sirena ? t - o.sirena : -1, sFin = o.sirenaFin ?? (o.sirena != null ? o.sirena + 6 : 0), kS = si >= 0 ? clamp(si * 6) * clamp(1 - (t - sFin) / .8) : 0;
  const cl = o.clava != null && t >= o.clava ? t - o.clava : -1, cim = cl >= 0 ? .075 * Math.exp(-cl * 1.5) * Math.sin(cl * 9.5 + PI) : 0;
  fill('rgb(4,12,20)');
  const R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }; negSalaSK(put_, A.sala, R); const AG = negAguaSK(put_, t, o, R, { x0: -1400, x1: 1400, y0: -860, y1: -20, z0: -400, z1: 2200 }, 'sub');
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 60, d: 70, a: .4 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 50, d: 50, a: .34 }); rinconSombra([Q.X1, Q.Z1], [Q.X1, Q.Z0], { h: 50, d: 50, a: .34 });
  const ky = o.rayos ?? 1; put_(Q.Z1 - 6, () => negRayosSK(t, [[-800, -760, Q.Z1 - 8, 200, 380], [800, -760, Q.Z1 - 8, 200, -380]], ky));
  /* el reloj (las agujas) y la sirena del desayuno */
  put_(Q.Z1 - 1, () => { const h = o.hora ?? 11.75, s = PS(RJ.z), c = PJ(RJ.x, RJ.y, RJ.z);
    ctx.fillStyle = 'rgb(26,22,34)'; ctx.fill(negFormaSK(RJ.x, RJ.y, RJ.z, (h % 12) / 12 * TAU, [[-6, 14], [-5, -62], [0, -72], [5, -62], [6, 14]])); ctx.fill(negFormaSK(RJ.x, RJ.y, RJ.z, (h % 1) * TAU, [[-4, 18], [-3, -92], [0, -102], [3, -92], [4, 18]]));
    ctx.fillStyle = cssc(L[3]); ctx.beginPath(); ctx.arc(c[0], c[1], 9 * s, 0, TAU); ctx.fill();
    const [sx, sy, sz] = Q.SIRENA, tb = kS * Math.sin(si * 50) * .05; decBillSK(A.boc, sx - 24, sy + 44, sz, { rot: -.5 + tb, px: 0, py: -44 });
    if (kS > .03) { const cc = PJ(sx + 50, sy - 20, sz); ctx.strokeStyle = `rgba(255,220,140,${.75 * kS})`; ctx.lineWidth = Math.max(1 / U, 5 * s); for (let k = 0; k < 4; k++) { const u = (si * 2.4 + k / 4) % 1; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(cc[0], cc[1], (40 + u * 260) * s, -1.1, .5); ctx.stroke(); } ctx.globalAlpha = 1;
      LGT(cc[0], cc[1], 1700 * s, '255,170,60', .5 * kS * (.55 + .45 * Math.sin(si * TAU * 1.7))); LGF(cc[0], cc[1], 130 * s, '255,220,150', .6 * kS); } });
  /* las gradas: cuatro escalones a cada lado del estrado */
  for (const s of [-1, 1]) for (let k = 3; k >= 0; k--) { const z0 = 1500 + 190 * k, x0 = s < 0 ? -1480 : 440, x1 = s < 0 ? -440 : 1480; put_(z0 + 189, () => { if (z0 - CAM.z < 40) return; decNitSK(() => box3({ x0, x1, y0: -70 * (k + 1), y1: -70 * k, z0, z1: z0 + 190 }, { front: A.gra, top: M[2], left: M[1], right: M[1] })); }); }
  /* el estrado, el mostrador con su mazo y el caballete del lote */
  put_(ES.z1, () => { if (ES.z0 - CAM.z < 40) return; sombraContacto(ES.x0 - 10, ES.x1 + 10, ES.z0 - 20, ES.z0 + 10, { a: .45, r: 22 }); decNitSK(() => box3({ x0: ES.x0, x1: ES.x1, y0: -ES.alto, y1: 0, z0: ES.z0, z1: ES.z1 }, { front: A.est, top: M[3], left: M[1], right: M[1] }));
    const [cx, ca, cz] = Q.CABALLETE; decBillSK(A.cab, cx, -ca, cz, { k: 1.25 }); if (o.lote != null) decBillSK(negLetreroSK(String(o.lote), 5, 'rgb(170,30,34)'), cx + 2, -ca - 106, cz - 1); });
  put_(MO.z0 - .5, () => { if (MO.z0 - CAM.z < 40) return; decNitSK(() => box3({ x0: MO.x0, x1: MO.x1, y0: -MO.alto, y1: -ES.alto, z0: MO.z0 - 12, z1: MO.z1 }, { front: A.mos, top: M[4], left: M[2], right: M[1] })); if (o.mazo !== false) decBillSK(A.mazo, Q.MAZO[0], -MO.alto, Q.MAZO[2], { k: 1.2 });
    const p = PJ(0, -MO.alto - 60, MO.z0), s = PS(MO.z0); LGT(p[0], p[1], 360 * s, '255,200,120', .3 * kF); });
  /* la primera fila de butacas */
  for (const [x, , z] of Q.BUTACAS) put_(z + 6, () => { if (z - CAM.z < 40) return; sombraContacto(x - 44, x + 44, z - 14, z + 20, { a: .4, r: 12 }); decBillSK(A.but, x, 0, z + 4); });
  /* la columna de expedientes: se cimbrea cuando le clavan algo, y suelta hojas que se quedan flotando */
  put_(CO.z + 1, () => { if (CO.z - CAM.z < 40) return; sombraContacto(CO.x - 70, CO.x + 70, CO.z - 20, CO.z + 16, { a: .5, r: 16 }); decBillSK(A.col, CO.x, 0, CO.z, { rot: cim, k: 1 }); });
  if (cl >= 0 && cl < 7) put_(CO.z - 2, () => { const s = PS(CO.z - 2), [hx, ha] = CO.clava; for (let i = 0; i < 11; i++) { const h = q => hsh(i, q + 200), e = (1 - Math.exp(-cl * 1.6)) / 1.6, vx = -60 - h(1) * 260 + (i % 3 === 0 ? 320 : 0), vy = -120 - h(2) * 260, x = hx - 30 + vx * e + Math.sin(cl * 1.3 + h(3) * 9) * 18, y = -ha - h(4) * 120 + vy * e + cl * 9, a = clamp(cl * 8) * clamp((7 - cl) / 2), an = h(5) * 6 + cl * (h(6) - .5) * 3, p = PJ(x, y, CO.z - 2);
      ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(an); ctx.scale(1, .45 + .55 * Math.abs(Math.sin(cl * 1.7 + h(7) * 6))); ctx.globalAlpha = a; ctx.fillStyle = cssc(P.papel[i % 2 ? 5 : 4]); ctx.fillRect(-13 * s, -9 * s, 26 * s, 18 * s); ctx.fillStyle = cssc(P.tinta[1]); ctx.fillRect(-9 * s, -5 * s, 14 * s, 1.6 * s); ctx.fillRect(-9 * s, -1 * s, 18 * s, 1.6 * s); ctx.restore(); } });
  for (const [x, z, i] of [[-1440, 2240, 0], [1440, 2200, 1], [-1450, 1200, 2], [1450, 300, 0], [-1440, 100, 1]]) put_(z, () => { if (z - CAM.z < 30) return; decBillSK(negCoralPintaSK(i), x, 0, z, { k: 1.5 }); });
  for (const [x, z, h] of [[-1400, 1320, 220], [1400, 1300, 200], [1420, 760, 170]]) put_(z, () => negAlgaSK(t, x, z, h, x));
  for (const F of Q.FAROLES) put_(F.z - 1, () => negFarolSK(t, F, kF));
  for (const s of [-1, 1]) { const p = PJ(s * 800, -560, Q.Z1), sc = PS(Q.Z1); LGT(p[0], p[1], 460 * sc, '170,240,220', .32 * ky); }
  for (const [x, z] of [[-1200, 1300], [1100, 500]]) negBurbujasSK(put_, t, x, 0, z, { n: 4, alto: 760, sem: x });
  const fin = negCierreSK(t, o, AG, { antesLuz: () => { if (kS > 0) tint([255, 190, 110], .08 * kS * (.5 + .5 * Math.sin(si * TAU * 1.7)), 'multiply'); } });
  const kL = (x, z) => { let k = .36; for (const F of Q.FAROLES) k += .45 * kF * clamp(1 - Math.hypot(x - F.x, z - F.z) / 900); return clamp(k); };
  const luz = (x, y, z) => ({ k: kL(x, z), col: [255, 226, 180] }), luzSK = (x, y, z) => kS > .05 ? [clamp(.62 + kL(x, z) * .38), { col: [255, 170, 60], a: .14 * kS, modo: 'screen' }] : negLuzSK(kL(x, z), mixc(NEG_AMBAR_SK, NEG_AGUA_SK, .45), .08);
  const altoSK = (x, z) => { if (z >= ES.z0 && z <= ES.z1 && x >= ES.x0 && x <= ES.x1) return ES.alto; if (z >= 1500 && z < 2260 && Math.abs(x) >= 440) return 70 * (Math.floor((z - 1500) / 190) + 1); return 0; };
  const D = { fin, luz, luzSK, altoSK, pista: Q.PISTA, columna: { ...CO, cimbreo: cim }, estrado: ES, mostrador: MO, subastador: Q.SUBASTADOR, mazo: Q.MAZO, caballete: Q.CABALLETE, gradas: Q.GRADAS, butacas: Q.BUTACAS, recolectora: Q.RECOLECTORA, tarro: Q.TARRO, reloj: RJ, sirena: kS, faroles: Q.FAROLES };
  D.opcSK = (x, z, ex) => negOpcSK(D, x, z, ex);
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   5 · LA SALA DEL SELLO (selloSK): una catedral de la burocracia. Una nave (a lo largo de z) con arcos apuntados, paredes de archivadores
   hasta las vidrieras de impresos, un rosetón al fondo y, bajo él, EL SELLO MAYOR: una prensa del tamaño de una casa.
   Planta (cm): x −1100…1100, z −900…3000, techo −1700. EL SELLO, en el eje x 0, z 2250 (EJE): dos columnas de latón (x ±430) y la viga
   (alto 1150…1280); de ella cuelga el pistón con EL DADO, un prisma de 560 (x ±280) × 200 × 200 que gira sobre su eje x con LA RUEDA:
   dos caras de goma (las letras en relieve, AL REVÉS, entintadas) y dos placas esmaltadas que dicen qué goma mira abajo.
     o.cara: 0 = DENEGADO abajo (placa roja al frente) … 1 = APROBADO abajo (placa azul al frente); a medias se ve pasar la goma.
     o.cae:  t0 del tirón de soga: el dado toma aire (.1 s), cae (.35 s), ¡PLOM! en t0 + NEG_SELLO_SK.GOLPE (.45 s: tiembla la sala y sale
             una nube de tinta que se queda colgada en el agua), aprieta medio segundo y sube en 1,6 s dejando la palabra en azul, enorme,
             en el acta (la de la cara que miraba abajo; o.marca: 'DENEGADO' | 'APROBADO' es la que ya había antes de este golpe).
   LA MESA (platina): x ±330, z 2070…2430, alto 40; EL ACTA encima (x ±230, z 2120…2380). EL PISOTÓN: SKI de pie sobre el borde izquierdo
   de la mesa, un pelo por detrás del eje (PISOTON.ski [−318, 2262], alto 40) y su pie bajo la punta del dado (PISOTON.pie
   [−276, alto 40, 2262]): el dado se pinta por delante de él. LA RUEDA, en la columna derecha a la altura de SKI (RUEDA {x 430, alto 115,
   z 2192, r 58}; quien la gira, en RUEDA.ski [352, 2170]). LA PALANCA, a la derecha (consola x 560…720, z 2040…2120, alto 100: encima
   duerme doña Octavia; PALANCA {x 640, alto 100, z 2080}; o.palanca 0…1 la vuelca). LA SOGA cuelga de la viga por la izquierda: su cabo,
   en CABO [−560, alto 90, 2120] (o.cabo: [x, alto, z] lo lleva a donde lo tengan cogido: los dientes de Brusca; la soga se tensa).
   o: { cara, cae, marca, cabo, palanca, luces (1), rayos (1), causticas, agua, grado, temblor, items, post, tono }
   D: { fin, luz, luzSK, altoSK, opcSK, eje [x, z], mesa {x0, x1, z0, z1, alto}, papel {x0, x1, z0, z1, alto}, dado {x0, x1, z0, z1, bajo
        (alto de su cara de abajo, ahora), abajo (0…1: cuánto ha bajado)}, golpe (el instante del ¡PLOM!, o null), pisoton {ski, pie},
        rueda {x, alto, z, r, ski}, palanca {x, alto, z, pomo [x, alto, z]}, cabo [x, alto, z], soga [x, alto, z] (de dónde cuelga),
        frente [x, z], nave [[x, z]…: sitios en el pasillo central], palabra ('DENEGADO' | 'APROBADO' | null: lo que hay ahora en el acta) }
   ===================================================================== */
const NEG_SELLO_SK = { X0: -1100, X1: 1100, Z0: -900, Z1: 3000, TECHO: -1700, EJE: [0, 2250], GOLPE: .45, REPOSO: 520, VIGA: 1150,
  MESA: { x0: -330, x1: 330, z0: 2070, z1: 2430, alto: 40 }, PAPEL: { x0: -230, x1: 230, z0: 2120, z1: 2380, alto: 41 }, DADO: { x0: -280, x1: 280, z0: 2150, z1: 2350, lado: 200 },
  PISOTON: { ski: [-318, 2262], pie: [-276, 40, 2262] }, RUEDA: { x: 430, alto: 115, z: 2192, r: 58, ski: [352, 2170] }, PALANCA: { x: 640, alto: 100, z: 2080, x0: 560, x1: 720, z0: 2040, z1: 2120 },
  SOGA: [-500, 1150, 2180], CABO: [-560, 90, 2120], FRENTE: [0, 1960], NAVE: [[-120, 1500], [130, 1300], [-60, 1000], [100, 700]], ARCOS: [700, 1500, 2640],
  FAROLES: [{ x: -620, y0: -1700, y: -640, z: 1100, i: 0, r: 620 }, { x: 620, y0: -1700, y: -640, z: 1100, i: 1, r: 620 }, { x: -640, y0: -1700, y: -700, z: 1960, i: 2, r: 620 }, { x: 640, y0: -1700, y: -700, z: 1960, i: 3, r: 620 }] };
/* cuánto ha bajado el dado (0 arriba … 1 apretando el papel) en el instante a = t − t0 del tirón */
function negSelloCaeSK(a) { const G = NEG_SELLO_SK.GOLPE; if (a == null || a < 0) return 0; if (a < .1) return -.035 * Math.sin(a / .1 * PI / 2); if (a < G) { const u = (a - .1) / (G - .1); return -.035 + 1.035 * u * u; } if (a < G + .5) return 1 + .012 * Math.exp(-(a - G) * 14) * Math.sin((a - G) * 60); return 1 - sm(clamp((a - G - .5) / 1.6)); }
function negSelloPintaSK() {
  if (NEG_SK.sello) return NEG_SK.sello; const Q = NEG_SELLO_SK, P = PAL_NEG_SK, M = P.madera, L = P.laton, R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }, H_ = -Q.TECHO, T = P.tinta;
  const roseton = (X, Y, x, y) => { const dx = X, dy = Y - 1210, d = Math.hypot(dx, dy); if (d > 318) return null; if (d > 300) return decRampaSK(P.piedra, .3 + (d - 300) / 40, x, y); const an = Math.atan2(dx, dy), sec = Math.floor((an / TAU + .5) * 12), fs = ((an / TAU + .5) * 12) % 1;
    if (d < 52) return d > 44 ? [14, 26, 34] : decRampaSK(T, .7 - d / 90, x, y); if (fs < .035 || fs > .965 || Math.abs(d - 170) < 5) return [14, 26, 34];
    const col = NEG_PANOS_SK[(sec * 5 + (d > 170 ? 2 : 0)) % NEG_PANOS_SK.length], q = (d > 170 ? d - 175 : d - 52); if (q < 16) return sec % 3 === 0 ? [190, 60, 56] : T[2]; if (q % 16 > 11 && fs > .2 && fs < .8 - hsh(sec, Math.floor(q / 16)) * .3) return mixc(col, T[1], .75);
    if (d > 240 && sec % 4 === 1 && Math.hypot(fs - .5, (d - 262) / 80) < .24) return T[3]; return mixc(col, [255, 255, 255], N2(X * .08, Y * .08) * .25); };
  const S = negSalaPintaSK(R, {
    fondo: (X, Y, x, y) => { const ax = Math.abs(X); if (Y > 1560) return decRampaSK(P.piedra, .2 + (Y < 1570 || Y > 1650 ? .3 : 0) + N2(X * .1, Y * .1) * .04, x, y);
      { const c = roseton(X, Y, x, y); if (c) return c; }
      { const d = negOjivaSK(ax - 600, Y - 420, 230, 900); if (d > 0) { if (d < 8) return decRampaSK(P.piedra, .2, x, y); const c = negVidrieraSK(ax - 600 + 115, Y - 420, x, y, X < 0 ? 2 : 7, 57.5, 82); return mixc(c, [20, 60, 70], .15 + (1 - (Y - 420) / 900) * .2); } if (d > -20) return decRampaSK(P.piedra, .82 + d / 50, x, y); }
      { const d = negOjivaSK(X, Y, 760, 860); if (d > 0) { if (d < 12) return decRampaSK(L, .6 - d / 26, x, y); return decRampaSK(T, .16 + Math.sin(X * .11) * .07 - Y / 4000 + N2(X * .05, Y * .05) * .05, x, y); } if (d > -26) return decRampaSK(P.piedra, .78 + d / 70, x, y); }
      if (Y < 400 && ax > 380) return negCajonSK(ax - 380, Y, x, y, .26 - Y / 2000, 60, 44.4); if (Y < 412 && ax > 380) return decRampaSK(L, .45, x, y);
      return negSillarSK(X + 1100, Y, x, y, .5 - Y / 3600 - Math.pow(ax / 1100, 4) * .1, 130, 64); },
    lado: (z, Y, der, x, y) => { const zz = z + 900, k = Math.floor(zz / 780), u = zz - k * 780; if (Y > 1560) return decRampaSK(P.piedra, .2 + (Y < 1570 ? .3 : 0), x, y);
      if (u < 90) return decRampaSK(P.piedra, .62 - Math.abs(u / 90 - .4) * .5 - Y / 4000 - (Y % 260 < 7 ? .15 : 0) + (Math.abs(Y - 640) < 16 ? .2 : 0), x, y);
      { const d = negOjivaSK(u - 435, Y - 840, 260, 660); if (d > 0) { if (d < 8) return decRampaSK(P.piedra, .2, x, y); const c = negVidrieraSK(u - 435 + 130, Y - 840, x, y, k * 3 + (der ? 1 : 0), 65, 82); return mixc(c, [20, 60, 70], .2); } if (d > -18) return decRampaSK(P.piedra, .8 + d / 50, x, y); }
      if (Y < 780) { if (Math.abs(Y - 392) < 7) return decRampaSK(L, Y > 392 ? .7 : .4, x, y); if (u > 610 && u < 660 && (u < 616 || u > 654 || Y % 34 < 5)) return decRampaSK(M, .7, x, y); return negCajonSK(u - 90, Y, x, y, .25 - (Y > 500 ? (Y - 500) / 900 : 0) - (z > 2700 ? .08 : 0), 62.7, 43.5, M.slice(0, 5)); }
      if (Y < 794) return decRampaSK(L, .45, x, y); return negSillarSK(zz, Y, x, y, .42 - Y / 4200); },
    suelo: (X, z, x, y) => { const lx = Math.floor((X + 3000) / 150), lz = Math.floor((z + 3000) / 150), u = (X + 3000) / 150 - lx, v = (z + 3000) / 150 - lz, osc = (lx + lz) & 1, ax = Math.abs(X);
      let c = decRampaSK(P.piedra, (osc ? .34 : .62) + (hsh(lx, lz) - .5) * .1 + N2(X * .03, z * .03) * .06 - (u < .02 || v < .02 ? .2 : 0) - Math.pow(ax / 1100, 6) * .2 - (z > 2940 ? .12 : 0), x, y);
      if (ax < 170 && z < 2010) c = ax > 160 ? decRampaSK(L, .55, x, y) : ax > 150 ? decRampaSK(T, .1, x, y) : decRampaSK(T, .34 + N2(X * .03, z * .02) * .14 + N2(X * .3, z * .3) * .06 - Math.exp(-Math.pow(X / 50, 2)) * .08, x, y);
      { const e = Math.max(ax - 330, Math.abs(z - 2250) - 180); if (e > 0 && e < 40) c = e > 26 && e < 34 ? decRampaSK(L, .5, x, y) : mixc(c, [4, 10, 14], .45 * (1 - e / 40)); }
      for (const F of Q.FAROLES) { const d = Math.hypot(X - F.x, (z - F.z) * 1.1) / 560; if (d < 1) c = mixc(c, [255, 190, 100], (1 - d) * (1 - d) * .26); }
      for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const d = Math.hypot((X - s * 560) / 300, (z - (-465 + k * 780)) / 200); if (d < 1) c = mixc(c, NEG_PANOS_SK[(k * 2 + (s > 0 ? 1 : 0)) % 6], (1 - d) * .3); }
      { const d = Math.hypot(X / 330, (z - 1840) / 230); if (d < 1) c = mixc(c, [170, 220, 255], (1 - d) * .3); }
      return c; },
    techo: (X, z, x, y) => { const u = ((z + 900) % 780) / 780, ax = Math.abs(X) / 1100; return decRampaSK(P.piedra, .1 + (u < .08 ? .12 : 0) + (Math.abs(u - .54 - (ax - .5) * .8) < .03 || Math.abs(u - .54 + (ax - .5) * .8) < .03 ? .1 : 0) + (ax < .03 ? .1 : 0), x, y); } }, { fondo: 3, lado: 5, suelo: 5 });
  { const g = S.c.fondo.getContext('2d'), [px, py] = S.pf(0, 1650); negTextoSK(g, 'NADA EXISTE HASTA QUE SE SELLA', px, py + 5, 2, cssc(L[4]), 'rgb(6,16,24)'); }
  /* un arco de la nave (5 cm por píxel): de la imposta (640) a la bóveda; los pilares van aparte */
  const arco = decPixSK(440, 212, (x, y) => { const X = (x - 219.5) * 5, Y = 1700 - y * 5, ax = Math.abs(X), dy = Y - 640, lim = dy < 1022 ? -62 + Math.sqrt(1022 * 1022 - dy * dy) : -1, e = ax - lim; if (e < 0) return null;
    if (e < 60) return decRampaSK(P.piedra, .7 - e / 110 + (Math.floor((Math.atan2(dy, ax + 62)) * 14) % 2 ? .06 : 0), x, y); if (e < 72) return decRampaSK(L, .5, x, y); return decRampaSK(P.piedra, .34 + N2(X * .02, Y * .02) * .1 - (Y > 1660 ? .12 : 0) + ((Y % 64 < 5) ? -.1 : 0), x, y); });
  const pilar = setTexPintaSK(140, 640, 4, (X, Yd, x, y) => { const Y = 640 - Yd, e = X / 140; let v = .66 - Math.abs(e - .36) * .9 - (Y % 160 < 5 ? .14 : 0); if (Y > 590) return decRampaSK(L, .7 - Math.abs(e - .36) * .8 - (Y < 600 ? .2 : 0), x, y); if (Y < 50) v += .08 - (Y < 8 ? .2 : 0); return decRampaSK(P.piedra, v + N2(X * .05, Y * .05) * .05, x, y); });
  /* las cuatro caras del dado (2 cm por píxel): dos placas esmaltadas y dos gomas con la palabra al revés */
  const placa = (txt, E) => decLienzoSK(280, 100, g => { g.imageSmoothingEnabled = false; for (let y = 0; y < 100; y++) for (let x = 0; x < 280; x++) { const e = Math.min(x, 279 - x, y, 99 - y); g.fillStyle = cssc(e < 7 ? decRampaSK(L, .72 - e / 14 - y / 400, x, y) : e < 10 ? decRampaSK(L, .2, x, y) : decRampaSK(E, .5 - y / 260 + N2(x * .1, y * .1) * .12, x, y)); g.fillRect(x, y, 1, 1); }
    for (const [bx, by] of [[14, 14], [262, 14], [14, 82], [262, 82]]) { g.fillStyle = cssc(L[5]); g.fillRect(bx, by, 4, 4); g.fillStyle = cssc(L[1]); g.fillRect(bx + 2, by + 2, 2, 2); } negTextoSK(g, txt, 140, 28, 4, cssc(P.papel[5]), 'rgba(0,0,0,.45)'); });
  const goma = txt => decLienzoSK(280, 100, g => { g.imageSmoothingEnabled = false; for (let y = 0; y < 100; y++) for (let x = 0; x < 280; x++) { const e = Math.min(x, 279 - x, y, 99 - y); g.fillStyle = cssc(decRampaSK(P.caucho, (e < 5 ? .3 : e < 9 ? .62 : .44) + N2(x * .12, y * .12) * .12 - y / 500, x, y)); g.fillRect(x, y, 1, 1); }
    const c2 = decLienzoSK(280, 100, g2 => { negTextoSK(g2, txt, 141, 29, 4, cssc(P.caucho[0])); negTextoSK(g2, txt, 140, 28, 4, cssc(T[2])); g2.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 300; i++) { g2.fillStyle = cssc(hsh(i, 3) < .5 ? T[3] : T[1]); g2.fillRect(Math.floor(hsh(i, 1) * 280), Math.floor(hsh(i, 2) * 100), 2, 2); } });
    g.save(); g.translate(280, 0); g.scale(-1, 1); g.drawImage(c2, 0, 0); g.restore(); });
  const caras = [placa('DENEGADO', [[90, 14, 20], [140, 26, 30], [186, 46, 44], [220, 84, 70]]), goma('APROBADO'), placa('APROBADO', T), goma('DENEGADO')].map(c => decTexSK(c, 2));
  /* el acta (2 cm por píxel): un impreso con sus casillas; y la misma con cada palabra estampada en azul, enorme y un poco torcida */
  const acta = marca => decLienzoSK(230, 130, g => { g.imageSmoothingEnabled = false; const Pp = P.papel; g.fillStyle = cssc(Pp[5]); g.fillRect(0, 0, 230, 130); g.fillStyle = cssc(Pp[3]); g.fillRect(0, 128, 230, 2); g.fillRect(228, 0, 2, 130);
    g.fillStyle = cssc(T[1]); g.fillRect(8, 6, 214, 2); negTextoSK(g, 'ACTA · JUICIO POR ESGRIMA · LOTE 31', 115, 9, 1, cssc(T[1])); g.fillRect(8, 21, 214, 1);
    for (let i = 0; i < 9; i++) { g.fillStyle = cssc(mixc(Pp[5], T[1], .5)); g.fillRect(12, 30 + i * 10, 150 - hsh(i, 5) * 60, 1); g.strokeStyle = cssc(T[1]); g.lineWidth = 1; g.strokeRect(190.5, 26.5 + i * 10, 6, 6); } g.fillStyle = 'rgb(190,60,56)'; g.fillRect(12, 118, 60, 1);
    if (marca) { const c2 = decLienzoSK(230, 60, g2 => { negTextoSK(g2, marca, 115, 8, 4, cssc(T[2])); g2.strokeStyle = cssc(T[2]); g2.lineWidth = 3; g2.strokeRect(12.5, 6.5, 205, 47); g2.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) g2.fillRect(Math.floor(hsh(i, 11) * 230), Math.floor(hsh(i, 12) * 60), 2, 1 + (i % 2)); });
      g.save(); g.translate(115, 70); g.rotate(-.07); g.globalAlpha = .92; g.drawImage(c2, -115, -30); g.restore(); } });
  const actas = { '': decTexSK(acta(null), 2), DENEGADO: decTexSK(acta('DENEGADO'), 2), APROBADO: decTexSK(acta('APROBADO'), 2) };
  /* la viga (con su rótulo), el frente de la mesa, la rueda, la consola de la palanca y la mancha de tinta */
  const viga = setTexPintaSK(1040, 130, 2, (X, Yd, x, y) => { const Y = 130 - Yd, e = Math.min(X, 1040 - X, Y, 130 - Y); let v = .5 - Y / 600 + N2(X * .02, Y * .1) * .06; if (e < 8) v = .74 - e / 16; else if (e < 12) v = .2; if (Math.abs(((X + 20) % 80) - 40) < 4 && (Math.abs(Y - 22) < 4 || Math.abs(Y - 108) < 4)) v = .85; return decRampaSK(L, v, x, y); });
  { const g = viga.c.getContext('2d'); negTextoSK(g, 'SELLO MAYOR', 261, 12, 4, 'rgb(30,20,8)'); negTextoSK(g, 'SELLO MAYOR', 260, 11, 4, cssc(L[6])); }
  const mesa = setTexPintaSK(660, 40, 2, (X, Yd, x, y) => { const Y = 40 - Yd, u = X % 110, e = Math.min(u, 110 - u, Y - 3, 36 - Y); if (Y > 36) return decRampaSK(L, .7, x, y); return decRampaSK(P.hierro, (e < 3 ? .2 : e < 7 ? .62 : .44) + N2(X * .05, Y * .2) * .08 + (Math.hypot(u - 55, Y - 20) < 4 ? .3 : 0), x, y); });
  const rueda = decPiezaSK(64, 64, (g, w, h) => { g.translate(32, 32); g.lineCap = 'round'; for (const [col, lw, dx] of [[L[1], 7, 0], [L[4], 3, -1]]) { g.strokeStyle = cssc(col); g.lineWidth = lw; g.beginPath(); g.arc(dx, dx, 24, 0, TAU); g.stroke(); for (let k = 0; k < 6; k++) { const a = k * TAU / 6; g.beginPath(); g.moveTo(dx, dx); g.lineTo(dx + Math.cos(a) * 24, dx + Math.sin(a) * 24); g.stroke(); } }
    g.fillStyle = cssc(L[3]); g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.fill(); g.fillStyle = cssc(L[6]); g.fillRect(-3, -3, 3, 3); g.fillStyle = cssc(P.caucho[2]); g.beginPath(); g.arc(0, -24, 5, 0, TAU); g.fill(); });
  const consola = setTexPintaSK(160, 100, 2, (X, Yd, x, y) => { const Y = 100 - Yd, e = Math.min(X, 160 - X, Y, 100 - Y), d = Math.hypot(X - 52, Y - 56); if (Y > 94) return decRampaSK(L, .7, x, y); if (d < 26) return d > 22 ? decRampaSK(L, .6, x, y) : (Math.abs(Math.atan2(X - 52, Y - 56) - .6) < .12 && d > 5 ? [170, 30, 34] : decRampaSK(P.papel, .86 - d / 90, x, y)); if (X > 96 && X < 140 && Y > 34 && Y < 80) return (Y % 12 < 3) ? decRampaSK(P.hierro, .2, x, y) : decRampaSK(P.hierro, .5, x, y); return decRampaSK(M, (e < 4 ? .3 : e < 9 ? .62 : .48) + N2(X * .04, Y * .3) * .07, x, y); });
  const tinta = decLienzoSK(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(30,64,180,.9)'); gr.addColorStop(.5, 'rgba(36,76,190,.5)'); gr.addColorStop(1, 'rgba(40,90,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  const pendon = decPiezaSK(60, 170, (g, w, h, F) => { F(0, 0, w, 4, L[3]); for (let y = 4; y < h; y++) { const cut = y > h - 20 ? Math.abs((y - (h - 20))) : 0; for (let x = 2; x < w - 2; x++) { if (cut && Math.abs(x - 30) < cut * 1.4) continue; F(x, y, 1, 1, decRampaSK(T, .4 + Math.sin(x * .4) * .1 - y / 700 + (x < 5 || x > w - 6 ? .3 : 0), x, y)); } }
    for (let y = 30; y < 74; y++) for (let x = 8; x < 52; x++) { const d = Math.hypot(x - 30, y - 52); if (d < 20 && (d > 16 || (d < 11 && d > 8))) F(x, y, 1, 1, L[4]); } });
  return (NEG_SK.sello = { sala: S.sala, arco: decSprSK(arco, 5, .5), pilar: pilar.T, caras, actas, viga: viga.T, mesa: mesa.T, rueda: decSprSK(rueda, 2, .5), consola: consola.T, tinta, pendon: decSprSK(pendon, 2.5, .5) }); }
function selloSK(put_, t, o = {}) {
  const Q = NEG_SELLO_SK, A = negSelloPintaSK(), P = PAL_NEG_SK, M = P.madera, L = P.laton, kF = clamp(o.luces ?? 1), [ex, ez] = Q.EJE, ME = Q.MESA, PA = Q.PAPEL, RU = Q.RUEDA, PL = Q.PALANCA; lightsBegin(); T0();
  const a = o.cae != null ? t - o.cae : null, tG = o.cae != null ? o.cae + Q.GOLPE : null, baja = negSelloCaeSK(a), ag = tG != null ? t - tG : -1, cara = clamp(o.cara ?? 0);
  tiembleSK(t, (o.temblor || []).concat(tG != null ? [[tG, ex, ez, 1.5]] : []));
  const bajo = lerp(Q.REPOSO, PA.alto + 2, baja), yc = -(bajo + 100), fi = cara * PI + (ag > 0 && ag < .5 ? 0 : Math.sin(t * .9) * .004);
  const palabra = ag >= 0 ? (cara >= .5 ? 'APROBADO' : 'DENEGADO') : (o.marca || null);
  fill('rgb(3,10,18)');
  const R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }; negSalaSK(put_, A.sala, R); const AG = negAguaSK(put_, t, o, R, { x0: -1000, x1: 1000, y0: -1500, y1: -20, z0: -400, z1: 2900 }, 'sel');
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 70, d: 80, a: .4 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 60, d: 60, a: .34 }); rinconSombra([Q.X1, Q.Z1], [Q.X1, Q.Z0], { h: 60, d: 60, a: .34 });
  /* la luz de las vidrieras: haces de colores que cruzan la nave, y el del rosetón sobre el sello */
  const ky = o.rayos ?? 1; for (let k = 0; k < 5; k++) { const z = -465 + k * 780; if (z < CAM.z + 200) continue; put_(z, () => negRayosSK(t, [[-1080, -1300, z, 230, 520, 0, NEG_PANOS_SK[(k * 2) % 6]], [1080, -1300, z, 230, -520, 0, NEG_PANOS_SK[(k * 2 + 1) % 6]]], ky * .8)); }
  put_(Q.Z1 - 6, () => negRayosSK(t, [[0, -1250, Q.Z1 - 8, 420, 0, 0, [170, 220, 255]], [-600, -1100, Q.Z1 - 8, 200, 260], [600, -1100, Q.Z1 - 8, 200, -260]], ky));
  /* los arcos de la nave: pilares, arco y un pendón a cada lado */
  for (const z of Q.ARCOS) put_(z, () => { if (z - CAM.z < 60) return; for (const s of [-1, 1]) { sombraContacto(s < 0 ? -1100 : 960, s < 0 ? -960 : 1100, z - 30, z + 10, { a: .45, r: 18 }); decNitSK(() => vplane(A.pilar, [s < 0 ? -1100 : 960, z], [s < 0 ? -960 : 1100, z], -640, 0)); }
    decBillSK(A.arco, 0, -640, z); for (const s of [-1, 1]) decBillSK(A.pendon, s * 900, -640 + 425 + Math.sin(t * .6 + z) * 3, z - 3, { rot: Math.sin(t * .5 + z + s) * .02, py: -425 }); });
  /* la mesa del sello (platina) y el acta */
  put_(ME.z1 + 1, () => { if (ME.z0 - CAM.z < 40) return; sombraContacto(ME.x0 - 14, ME.x1 + 14, ME.z0 - 24, ME.z1 + 10, { a: .5, r: 26 }); decNitSK(() => { box3({ x0: ME.x0, x1: ME.x1, y0: -ME.alto, y1: 0, z0: ME.z0, z1: ME.z1 }, { front: A.mesa, top: P.hierro[3], left: P.hierro[2], right: P.hierro[1] });
      hplane(A.actas[palabra && (ag < 0 || ag > .5) ? palabra : (ag >= 0 ? (o.marca || '') : '')], PA.x0, PA.x1, PA.z0, PA.z1, -PA.alto); });
    if (baja > .05) { const sh = poly3([[-280, -PA.alto - .2, 2150], [280, -PA.alto - .2, 2150], [280, -PA.alto - .2, 2350], [-280, -PA.alto - .2, 2350]]); if (sh) { ctx.fillStyle = `rgba(4,8,16,${.5 * clamp(baja)})`; ctx.fill(sh); } } });
  /* la máquina: columnas, viga, pistón, horquilla y el dado */
  put_(ez + 5, () => { if (ez - CAM.z < 60) return; const yV = -Q.VIGA;
    for (const s of [-1, 1]) { sombraContacto(s * 430 - 70, s * 430 + 70, ez - 60, ez + 50, { round: true, a: .5, r: 18 }); cil3([s * 430, 0, ez], [s * 430, -60, ez], 78, L[1], { shine: .5 }); cil3([s * 430, -60, ez], [s * 430, yV, ez], 52, L[3], { shine: .85 }); for (const yy of [-80, -400, -760, yV + 30]) cil3([s * 430, yy, ez], [s * 430, yy - 26, ez], 62, L[4], { shine: .9 }); }
    decNitSK(() => box3({ x0: -520, x1: 520, y0: yV - 130, y1: yV, z0: ez - 60, z1: ez + 60 }, { front: A.viga, bottom: L[0], left: L[1], right: L[1], top: L[2] }));
    cil3([0, yV, ez], [0, yc - 180, ez], 44, L[3], { shine: .9 }); cil3([0, yV, ez], [0, yV + 50, ez], 70, L[2], { shine: .6 });
    /* la horquilla */
    decPolySK([[-316, yc - 196, ez], [316, yc - 196, ez], [316, yc - 150, ez], [-316, yc - 150, ez]], cssc(L[2])); decPolySK([[-316, yc - 196, ez], [316, yc - 196, ez], [316, yc - 186, ez], [-316, yc - 186, ez]], cssc(L[4]));
    for (const s of [-1, 1]) { decPolySK([[s * 284, yc - 150, ez], [s * 316, yc - 150, ez], [s * 316, yc + 34, ez], [s * 284, yc + 34, ez]], cssc(L[s < 0 ? 3 : 1])); const p = PJ(s * 300, yc, ez - 2), sc = PS(ez - 2); ctx.fillStyle = cssc(L[5]); ctx.beginPath(); ctx.arc(p[0], p[1], 20 * sc, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(L[1]); ctx.beginPath(); ctx.arc(p[0], p[1], 8 * sc, 0, TAU); ctx.fill(); }
    /* el dado: las caras que miran a la cámara */
    const esq = (al, s) => [-Math.sin(al) * 100 - Math.cos(al) * 100 * s, -Math.cos(al) * 100 + Math.sin(al) * 100 * s];
    for (const lado of [-1, 1]) if ((lado < 0 ? CAM.x < -280 : CAM.x > 280)) { const pts = []; for (let k = 0; k < 4; k++) { const al = fi + PI / 4 + k * PI / 2; pts.push([lado * 280, yc - Math.sin(al) * 141, ez - Math.cos(al) * 141]); } decPolySK(pts, cssc(L[2])); }
    for (let k = 0; k < 4; k++) { const al = k * PI / 2 - fi, ny = -Math.sin(al), nz = -Math.cos(al), cy2 = yc + ny * 100, cz2 = ez + nz * 100; if (ny * (CAM.y - cy2) + nz * (CAM.z - cz2) <= 0) continue;
      const [uy, uz] = esq(al, 1), [dy, dz] = esq(al, -1), Aq = [-280, yc + uy, ez + uz], Bq = [280, yc + uy, ez + uz], Cq = [280, yc + dy, ez + dz], Dq = [-280, yc + dy, ez + dz];
      decNitSK(() => quad3T(A.caras[k], Aq, Bq, Cq, Dq, { nu: 6, nv: 2 })); const som = (1 - Math.max(0, -nz)) * .42 + (ny > .5 ? .2 : 0); if (som > .02) decPolySK([Aq, Bq, Cq, Dq], `rgba(6,10,20,${som})`); } });
  /* la nube de tinta del golpe: sale por los cuatro lados del dado y se queda colgada */
  if (ag >= 0 && ag < 6) put_(Q.DADO.z0 - 30, () => { const s0 = PS(Q.DADO.z0), e = (1 - Math.exp(-ag * 2.2)) / 2.2, al = clamp(ag * 12) * clamp((6 - ag) / 3.5); ctx.save();
    for (let i = 0; i < 10; i++) { const h = q => hsh(i, q + 300), an = i / 10 * TAU + h(1) * .3, dx = Math.cos(an), dz = Math.sin(an), x = dx * (280 + 480 * e * (.6 + h(2) * .6)), z = ez + dz * (100 + 300 * e * (.5 + h(3) * .6)), y = -PA.alto - 10 - (20 + h(4) * 90) * ag * .5 - 30 * e, r = (60 + 150 * e + 10 * ag) * (.7 + h(5) * .6), p = PJ(x, y, Math.max(z, CAM.z + 50)), s = PS(Math.max(z, CAM.z + 50));
      ctx.globalAlpha = al * (.42 + .3 * h(6)); ctx.drawImage(A.tinta, p[0] - r * s, p[1] - r * s * .62, r * 2 * s, r * 1.24 * s); }
    if (ag < .35) { const p = PJ(0, -PA.alto, Q.DADO.z0), u = ag / .35; ctx.globalAlpha = (1 - u) * .8; ctx.strokeStyle = 'rgb(200,230,255)'; ctx.lineWidth = Math.max(1 / U, 7 * s0 * (1 - u)); ctx.beginPath(); ctx.ellipse(p[0], p[1], (300 + 500 * u) * s0, (30 + 70 * u) * s0, 0, 0, TAU); ctx.stroke(); } ctx.restore(); });
  /* la rueda (gira con la cara) y su cadena columna arriba */
  put_(RU.z - 1, () => { if (RU.z - CAM.z < 40) return; const p = PJ(RU.x, -RU.alto, RU.z), q = PJ(RU.x + 26, -Q.VIGA, RU.z), s = PS(RU.z); ctx.strokeStyle = cssc(P.hierro[2]); ctx.lineWidth = Math.max(1 / U, 4 * s); ctx.setLineDash([6 * s, 4 * s]); ctx.lineDashOffset = -cara * 300 * s; ctx.beginPath(); ctx.moveTo(p[0] + 26 * s, p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.setLineDash([]);
    decBillSK(A.rueda, RU.x, -RU.alto + 64, RU.z, { rot: cara * TAU * 1.5, py: -64 }); });
  /* la consola de la palanca */
  put_(PL.z0 - .5, () => { if (PL.z0 - CAM.z < 40) return; sombraContacto(PL.x0 - 8, PL.x1 + 8, PL.z0 - 14, PL.z1 + 8, { a: .45, r: 14 }); decNitSK(() => box3({ x0: PL.x0, x1: PL.x1, y0: -PL.alto, y1: 0, z0: PL.z0, z1: PL.z1 }, { front: A.consola, top: M[4], left: M[2], right: M[1] }));
    const an = lerp(-.45, .45, clamp(o.palanca ?? 0)), b = [PL.x + 44, -PL.alto, PL.z0 + 30], e2 = [b[0] + Math.sin(an) * 118, b[1] - Math.cos(an) * 118, b[2]]; cil3(b, e2, 5, L[3], { shine: .9 }); const p = PJ(...e2), s = PS(e2[2]); ctx.fillStyle = cssc(P.caucho[2]); ctx.beginPath(); ctx.arc(p[0], p[1], 13 * s, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(P.caucho[4]); ctx.fillRect(p[0] - 7 * s, p[1] - 7 * s, 4 * s, 4 * s); });
  /* la soga: de la viga al cabo (o a donde la tengan cogida); floja hace panza, tirante no */
  { const C = o.cabo || Q.CABO, S0 = Q.SOGA; put_(C[2] - .3, () => { if (C[2] - CAM.z < 40) return; const p = PJ(S0[0], -S0[1], S0[2]), q = PJ(C[0], -C[1], C[2]), s = PS(C[2]), d = Math.hypot(C[0] - S0[0], C[1] - S0[1], C[2] - S0[2]), pan = clamp((1075 - d) / 200) * 70, m = [(p[0] + q[0]) / 2 - pan * s * .8 + Math.sin(t * .8) * 4 * s * (pan / 70), (p[1] + q[1]) / 2 + pan * s * .3];
    ctx.lineCap = 'round'; for (const [col, w, dx] of [[[70, 52, 30], 9, 0], [[168, 136, 84], 6, 0], [[220, 196, 140], 2, -1.5]]) { ctx.strokeStyle = cssc(col); ctx.lineWidth = Math.max(1 / U, w * s); ctx.beginPath(); ctx.moveTo(p[0] + dx * s, p[1]); ctx.quadraticCurveTo(m[0] + dx * s, m[1], q[0] + dx * s, q[1]); ctx.stroke(); }
    ctx.fillStyle = cssc(P.caucho[2]); ctx.beginPath(); ctx.arc(q[0], q[1], 9 * s, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(P.caucho[1]); ctx.fillRect(q[0] - 6 * s, q[1] + 6 * s, 12 * s, 22 * s); ctx.fillStyle = cssc(L[4]); ctx.fillRect(q[0] - 7 * s, q[1] + 5 * s, 14 * s, 3 * s); }); }
  for (const [x, z, i] of [[-1040, 2940, 0], [1040, 2900, 1], [-1050, 1900, 2], [1050, 1000, 0], [-1040, 300, 1]]) put_(z, () => { if (z - CAM.z < 30) return; decBillSK(negCoralPintaSK(i), x, 0, z, { k: 1.6 }); });
  for (const [x, z, h] of [[-1000, 2500, 260], [1010, 2440, 230], [1020, 1700, 190]]) put_(z, () => negAlgaSK(t, x, z, h, x));
  for (const F of Q.FAROLES) put_(F.z - 1, () => negFarolSK(t, F, kF));
  { const p = PJ(0, -1210, Q.Z1), sc = PS(Q.Z1); LGT(p[0], p[1], 700 * sc, '170,220,255', .4 * ky); const q = PJ(0, -200, ez), s2 = PS(ez); LGT(q[0], q[1], 620 * s2, '150,200,255', .22 * ky); if (ag >= 0 && ag < .4) LGF(q[0], q[1] + 150 * s2, 900 * s2, '200,230,255', .5 * (1 - ag / .4)); }
  for (const [x, z] of [[-800, 1900], [760, 800], [-300, 2700]]) negBurbujasSK(put_, t, x, 0, z, { n: 5, alto: 1100, sem: x });
  if (ag >= 0 && ag < 2.5) for (const s of [-1, 1]) negBurbujasSK(put_, t, s * 300, -60, ez - 80, { n: 8, alto: 500, vel: 150, sem: s * 7 + 3, a: clamp((2.5 - ag) / 1.5) });
  const fin = negCierreSK(t, o, AG, { vig: .84, gradoA: .2 });
  const kL = (x, z) => { let k = .36 + .3 * clamp(1 - Math.hypot(x - ex, z - ez) / 900); for (const F of Q.FAROLES) k += .4 * kF * clamp(1 - Math.hypot(x - F.x, z - F.z) / 800); return clamp(k); };
  const luz = (x, y, z) => ({ k: kL(x, z), col: [200, 226, 255] }), luzSK = (x, y, z) => negLuzSK(kL(x, z), [170, 214, 250], .09);
  const altoSK = (x, z) => x > ME.x0 && x < ME.x1 && z > ME.z0 && z < ME.z1 ? ME.alto : 0, pom = lerp(-.45, .45, clamp(o.palanca ?? 0));
  const D = { fin, luz, luzSK, altoSK, eje: Q.EJE, mesa: ME, papel: PA, dado: { ...Q.DADO, bajo, abajo: clamp(baja) }, golpe: tG, pisoton: Q.PISOTON, rueda: RU, palanca: { x: PL.x, alto: PL.alto, z: PL.z, pomo: [PL.x + 44 + Math.sin(pom) * 118, PL.alto + Math.cos(pom) * 118, PL.z0 + 30] },
    cabo: o.cabo || Q.CABO, soga: Q.SOGA, frente: Q.FRENTE, nave: Q.NAVE, palabra, faroles: Q.FAROLES };
  D.opcSK = (x, z, ex2) => negOpcSK(D, x, z, ex2);
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   6 · EL ALMACÉN DEL FINAL (sin tocar 20_decorados.js, 21_setas.js ni 22_dunas.js: almacenSK se envuelve otra vez aquí). Sin ninguna de
   estas opciones hace exactamente lo de antes (los capítulos 1 a 3 no cambian).
   - o.pieIzq: true | t0 | {x, y, z, t0, sub}: el frasco nuevo «Pie izq.», reluciente (cristal recién hecho, éter vivo dentro desde t0), en
     la balda de los otros y por delante (de serie en NEG_ALMACEN_SK.PIE = [180, −200, 700]). Si la escena no pasa o.frascos, se ponen los
     de los capítulos 1 a 3 («Pierna izq. (parcial)», «Hombro izq.», «Mano dcha.»).
   - o.dePie: true: el almacén como sitio donde se está de pie. Solo queda encendida UNA lámpara (la de z 810, encima de donde aterrizan),
     el pasillo sigue sin fin y sin luz al fondo: la niebla lila se cambia por negrura (a 2000 cm de la cámara ya no se ve nada).
   - o.polvo: 0…1: el polvo del suelo (una capa gris sobre las tablas, más espesa junto a las estanterías). La huella (huellaSK, K2) y el
     rastro (recRastroSK, K2) se dibujan encima: D.huella [x, z] y D.rastro [[x, z]…] dicen dónde.
   - o.hueco: true | {x, y, z, k, a}: UN HUECO (negHuecoSK) sentado en una balda alta del fondo (de serie [188, −470, 1500]).
   D gana: suelo {ski [x, z], brusca, pliego}, lampara (la z de la que queda), pie [x, y, z], huella [x, z], rastro [[x, z]…],
   hueco [x, y, z], opcSK(x, z, ex).
   ===================================================================== */
const NEG_ALMACEN_SK = { SKI: [-30, 760], BRUSCA: [80, 700], PLIEGO: [-110, 690], LAMPARA: 810, PIE: [180, -200, 700], HUELLA: [-6, 690], RASTRO: [[70, 600], [104, 900], [30, 1250], [110, 1600], [150, 2100], [120, 2900]], HUECO: [188, -470, 1500] };
/* UN HUECO: una figura negra con forma de persona, sentada en el canto de una balda (x, y: el canto; z), las piernas colgando, la cabeza
   caída. Quieta. No tiene cara. Es de éter y está hueca: por la raja del pecho se ve lo que hay detrás. El borde apenas se adivina (un filo
   violeta por debajo, del lado de la lámpara), lleva detrás un vaho frío que la recorta, y unas motas pálidas caen despacio HACIA ella.
   o: { k (1: una persona de 170 cm), a (1), frio (1: el vaho), zPut (a qué profundidad de la lista se pinta; de serie z − 2) } */
function negHuecoPintaSK() {
  if (NEG_SK.hueco) return NEG_SK.hueco; const w = 64, h = 104;
  const dentro = (x, y) => { const e = (cx, cy, rx, ry) => Math.pow((x - cx) / rx, 2) + Math.pow((y - cy) / ry, 2) < 1;
        if (e(31, 18, 9.5, 11)) return true;                                                                                    /* la cabeza, caída */
    if (y >= 22 && y < 30 && Math.abs(x - 32) < 8 + (y - 22) * 1.5) return true;                                              /* el cuello y los hombros */
    if (y >= 30 && y < 58 && Math.abs(x - 32) < 19 - (y - 30) * .22) return true;                                             /* el tronco, vencido */
    for (const s of [-1, 1]) { if (y >= 28 && y < 57 && Math.abs(x - (32 + s * (20 + (y - 28) * .08))) < 3.4) return true;      /* los brazos, hasta el canto */
      if (e(32 + s * 21.5, 57, 4, 3)) return true; if (e(32 + s * 11, 58, 10, 7.5)) return true;                              /* las manos y las rodillas */
      if (y >= 58 && y < 90 && Math.abs(x - (32 + s * 11)) < 4.6 - (y - 58) * .03) return true;                                /* las piernas, colgando */
      if (e(32 + s * 11 - s * 1.5, 92, 5.5, 4.5)) return true; }                                                                    /* los pies */
    return false; };
  const raja = (x, y) => y >= 31 && y <= 49 && Math.abs(x - 32) < 2.6 * (1 - Math.pow((y - 40) / 9.5, 2));
  const c = decPixSK(w, h, (x, y) => { if (raja(x, y)) return hsh(x, y) < .16 ? [120, 90, 200, 255] : [20 + (49 - y), 10, 44 + (49 - y) * 2, 255]; if (!dentro(x, y)) return null; const iz = !dentro(x - 1, y) && !raja(x - 1, y), ab = !dentro(x, y + 1) && !raja(x, y + 1);
    if (iz && ab) return [96, 64, 160, 255]; if (ab) return [64, 40, 112, 255]; if (iz) return [40, 24, 74, 255]; return [1, 0, 3, 255]; });
  return (NEG_SK.hueco = decSprSK(c, 2, .5)); }
function negHuecoSK(put_, t, x, y, z, o = {}) {
  const S = negHuecoPintaSK(), k = (o.k ?? 1) * .82, a = o.a ?? 1; if (a <= .01) return;
  const f = () => { if (z - CAM.z < 20) return; const s = PS(z) * k, fr = (o.frio ?? 1) * a; ctx.save();
    /* el frío: un vaho azulado detrás, para que el negro se recorte (va en el lienzo, no en la capa de luz: la figura queda negra) */
    if (fr > .01) { const p = PJ(x - 8 * k, y - 40 * k, z), R = 210 * s, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], R); g.addColorStop(0, `rgba(92,110,190,${.3 * fr})`); g.addColorStop(.5, `rgba(70,84,160,${.13 * fr})`); g.addColorStop(1, 'rgba(60,70,150,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - R, p[1] - R, R * 2, R * 2); }
    ctx.globalAlpha = a; decBillSK(S, x - 8 * k, y + 92 * k, z, { k }); ctx.globalAlpha = 1;
    /* las motas que caen hacia ella (muy pocas, muy despacio) */
    ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const h = q => hsh(i, q + 500), per = 7 + h(1) * 6, u = ((t / per + h(2)) % 1 + 1) % 1, an = h(3) * TAU, r0 = 90 + h(4) * 70, r = r0 * (1 - u) * (1 - u), p = PJ(x - 8 * k + Math.cos(an) * r * k, y - 60 * k + Math.sin(an) * r * .8 * k, z - 1), q = Math.max(1 / U, 1.6 * s);
      ctx.fillStyle = `rgba(170,150,230,${a * .5 * Math.sin(u * PI)})`; ctx.fillRect(p[0], p[1], q, q); } ctx.restore(); };
  if (put_) put_(o.zPut ?? z - 2, f); else f(); }
function negPolvoPintaSK() { if (NEG_SK.polvo) return NEG_SK.polvo; const c = decPixSK(100, 360, (x, y) => { const X = x * 4 - 200, v = .46 + FBM(x * .09, y * .09) * .5 + N2(x * .7, y * .7) * .22 + Math.pow(Math.abs(X) / 200, 2) * .4 - Math.exp(-Math.pow(X / 60, 2)) * .1; if (v < .36) return null; return [196, 188, 192, Math.round(clamp((v - .36) * 1.5) * 230)]; }); return (NEG_SK.polvo = decTexSK(c, 4)); }
if (typeof almacenSK === 'function') { const negAlmacenOrigSK = almacenSK;
  almacenSK = function (put_, t, o = {}) {
    if (o.pieIzq == null && !o.dePie && !o.polvo && !o.hueco) return negAlmacenOrigSK(put_, t, o);
    const N = NEG_ALMACEN_SK, q = { ...o }, pol = clamp(+o.polvo || 0);
    if (o.pieIzq != null && o.pieIzq !== false) { const pi = typeof o.pieIzq === 'object' ? o.pieIzq : { t0: typeof o.pieIzq === 'number' ? o.pieIzq : null };
      q.frascos = (o.frascos || ['Pierna izq. (parcial)', { txt: 'Hombro izq.' }, { txt: 'Mano dcha.' }]).concat([{ txt: 'Pie izq.', nuevo: true, brilla: pi.t0 ?? true, x: pi.x ?? N.PIE[0], y: pi.y ?? N.PIE[1], z: pi.z ?? N.PIE[2], sub: pi.sub ?? 'skuggi · n.º 5' }]); }
    if (o.dePie) q.niebla = 0;
    const hu = o.hueco ? (o.hueco === true ? {} : o.hueco) : null, HP = hu ? [hu.x ?? N.HUECO[0], hu.y ?? N.HUECO[1], hu.z ?? N.HUECO[2]] : N.HUECO;
    const extra = (put2, tt, D) => {
      if (D) Object.assign(D, { suelo: { ski: N.SKI, brusca: N.BRUSCA, pliego: N.PLIEGO }, lampara: N.LAMPARA, pie: N.PIE, huella: N.HUELLA, rastro: N.RASTRO, hueco: HP, opcSK: (x, z, ex) => ({ y: 0, luz: clamp(.5 + D.luz(x, -80, z).k * .6), ...ex }) });
      /* el polvo: encima de las tablas (que ya están pintadas) y debajo de todo lo demás */
      if (pol > .01) put2(1e7, () => { const T = negPolvoPintaSK(), k0 = Math.floor(Math.max(0, CAM.z) / 1440); ctx.save(); ctx.globalAlpha = .8 * pol; for (let k = k0; k <= k0 + 2; k++) negPlanoSK(T, { x0: -200, x1: 200, z0: k * 1440, z1: (k + 1) * 1440 }, -.3); ctx.restore(); ctx.globalAlpha = 1; });
      /* la negrura del fondo: lo mismo que la niebla de siempre, en negro y más cerca */
      if (o.dePie) { const DN = 900; put2(CAM.z + DN, () => { const vp = toPx([CAM.tx, CAM.ty]), XS = 200, ax = XS * FOC * CAM.zoom * U, ayD = Math.abs(CAM.y) * FOC * CAM.zoom * U, ayU = Math.max(300, 700 + CAM.y) * FOC * CAM.zoom * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
        for (const [ay, y0, y1] of [[ayD, vp[1], H], [ayU, 0, vp[1]]]) { ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, y1 - y0); ctx.clip(); ctx.translate(vp[0], vp[1]); ctx.scale(ax / DN, ay / DN); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
          for (const [d, a] of [[6000, 1], [2600, 1], [2000, .96], [1500, .72], [1150, .3], [DN, 0]]) g.addColorStop(DN / d, `rgba(3,2,6,${a})`); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); }
        ctx.restore(); T0(); }); }
      /* los cantos de las baldas, por tramos y apagándose con la distancia (los de siempre llegan hasta el fondo y se pintan delante de todo) */
      if (o.dePie && typeof ALMACEN_SK !== 'undefined') { const Qa = ALMACEN_SK, paso = 300; for (let za = Math.floor((CAM.z + 14) / paso) * paso; za < CAM.z + 2000; za += paso) { const z0 = Math.max(za, CAM.z + 14, 0), z1 = za + paso; if (z1 <= z0) continue;
          put2(z1, () => { const osc = clamp((z0 - CAM.z - 600) / 1200); for (const yb of Qa.BALDAS) for (const sd of [-1, 1]) decPolySK([[sd * Qa.XS, yb, z0], [sd * (Qa.XS - 12), yb, z0], [sd * (Qa.XS - 12), yb, z1], [sd * Qa.XS, yb, z1]], cssc(mixc(CAM.y < yb ? [84, 60, 42] : [20, 14, 12], [4, 3, 6], osc))); }); } }
      if (hu) negHuecoSK(put2, tt, HP[0], HP[1], HP[2], { zPut: o.dePie ? Math.min(HP[2] - 2, CAM.z + 898) : undefined, ...hu }); };
    const items0 = o.items; q.items = items0 ? (p2, tt, D) => { extra(p2, tt, D); items0(p2, tt, D); } : undefined;
    const L = typeof ALMACEN_SK !== 'undefined' ? ALMACEN_SK.LAMPARAS : null, L0 = L ? { ...L } : null; if (o.dePie && L) { L.z0 = N.LAMPARA; L.paso = 1e7; }
    /* en dePie, los cantos de siempre no se apuntan en la lista: es el único put a esa profundidad exacta */
    const zCanto = Math.max(CAM.z + 40, 0) + 2; let quitado = false; const put3 = o.dePie ? (z, f) => { if (!quitado && z === zCanto) { quitado = true; return; } put_(z, f); } : put_;
    let D; try { D = negAlmacenOrigSK(put3, t, q); } finally { if (L0) Object.assign(L, L0); }
    if (!q.items) extra(put_, t, D); return D;
  };
}

/* =====================================================================
   ENCUADRES Y BANCO DE PRUEBAS
   NEG_ENC_SK[sitio][plano] = argumentos de cEnc(x, z, ps, yc, sy, cz, cy) (también copiados en DEC_ENC_SK). negPruebaSK(sitio, t, o) dibuja el
   decorado con o.plano, a SKI en o.ski [[x, z, {opciones de skiSK}], …] (y o.brusca, o.pliego) pisando donde diga D.opcSK, y con o.sitios: true
   un figurante de cartón en cada sitio publicado (para ver los huecos; los peces de verdad son de K1).
   ===================================================================== */
const NEG_ENC_SK = {
  aduana: { general: [0, 1150, .66, -600, -40, -1150, -260], plato: [0, 1150, 1.6, -150, 60, 80, -190], aguja: [0, 1720, 1.15, -900, 0, 420, -760], pupitre: [600, 950, 1.9, -110, 70, 150, -130],
    cola: [-760, 780, 1.3, -110, 90, -350, -150], galeria: [-815, 2300, 1.05, -480, 0, 700, -380], contra: [0, 1150, .95, -520, -170, -150, -30], sube: [-140, 1100, 1.7, -110, 90, 100, -120] },
  ventanillas: { general: [-480, 900, .7, -270, -50, -800, -220], v3: [-1000, 900, 1.5, -200, 10, 150, -180], v9: [-500, 900, 1.5, -200, 10, 150, -180], v14: [0, 900, 1.25, -230, 0, 0, -200], v8: [600, 900, 1.25, -220, 0, 0, -190],
    marcador: [-250, 720, 2.1, -500, 0, 60, -430], puerta: [1180, 620, 1.1, -200, 30, -420, -170], dispensador: [-1500, 780, 1.7, -150, 40, 60, -150] },
  subastas: { general: [0, 1000, .62, -330, -20, -840, -260], pista: [0, 1000, 1.02, -170, 50, -180, -170], columna: [-560, 1000, 1.45, -230, 30, 130, -200], estrado: [0, 1560, 1.3, -340, 0, 480, -290],
    butacas: [640, 1330, 1.35, -150, 40, 380, -160], vacia: [0, 1000, .72, -300, 0, -720, -240], mostrador: [0, 1530, 2.2, -250, 0, 950, -240] },
  sello: { catedral: [0, 2250, .43, -640, -30, -850, -300], sello: [0, 2250, .76, -600, 0, 900, -330], acta: [0, 2250, 1.7, -60, 40, 1550, -720], rueda: [400, 2192, 2.3, -130, 20, 1500, -150], palanca: [640, 2080, 2.2, -150, 20, 1400, -160],
    contra: [-100, 2250, .88, -560, -110, 1500, -40], vidrieras: [0, 3000, .5, -1050, 0, 300, -700], pisoton: [-200, 2250, 1.55, -190, 50, 1350, -210] },
  almacen: { pie: [110, 700, 4.2, -215, 20, 410, -200], dePie: [-10, 760, 1.2, -150, 70, 130, -140], huella: [-30, 830, 2.4, -30, 120, 480, -170], hueco: [60, 1500, .9, -340, -60, 180, -190], huecoCerca: [120, 1500, 2.4, -500, 10, 1020, -540] },
  deposito: { general: [-90, 1040, .92, -290, 0, -420, -220], balda: [0, 1040, 2.5, -190, 0, 480, -180], puerta: [-590, 2000, 1.15, -270, 20, 200, -190], lotes: [0, 1040, 1.45, -260, 0, 150, -210], vuelta: [260, 1040, 1.2, -230, 20, -100, -170] },
};
/* un figurante de cartón (para las pruebas): un pez de pie con corbata, liso, en (x, alto, z) */
function negFiguranteSK(put_, t, x, alto, z, i = 0, o = {}) {
  put_(z, () => { if (z - CAM.z < 30) return; const s = PS(z), h = q => hsh(i, q + 40), col = [[70, 130, 150], [150, 110, 90], [110, 140, 100], [130, 110, 150]][i % 4], k = o.k ?? (.85 + h(1) * .3), bob = Math.sin(t * 1.3 + i) * 3, p = PJ(x, -alto - 62 * k + bob, z);
    if (alto < 5) sombraContacto(x - 22, x + 22, z - 8, z + 8, { round: true, a: .35, r: 8 });
    ctx.fillStyle = cssc(shc(col, -.5)); ctx.beginPath(); ctx.ellipse(p[0], p[1], 31 * k * s, 60 * k * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(col); ctx.beginPath(); ctx.ellipse(p[0], p[1], 28 * k * s, 57 * k * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = cssc(shc(col, .35)); ctx.beginPath(); ctx.ellipse(p[0] - 8 * k * s, p[1] - 14 * k * s, 13 * k * s, 30 * k * s, 0, 0, TAU); ctx.fill();
    const d = (o.dir ?? (h(2) < .5 ? -1 : 1)); ctx.fillStyle = '#fff'; ctx.fillRect(p[0] + (d * 10 - 5) * k * s, p[1] - 36 * k * s, 10 * k * s, 10 * k * s); ctx.fillStyle = '#102'; ctx.fillRect(p[0] + (d * 12 - 2) * k * s, p[1] - 33 * k * s, 4 * k * s, 5 * k * s);
    ctx.fillStyle = cssc([[170, 40, 50], [30, 60, 150], [200, 160, 60]][i % 3]); ctx.fillRect(p[0] - 3 * k * s, p[1] - 8 * k * s, 6 * k * s, 34 * k * s); });
}
function negPruebaSK(sitio, t, o = {}) {
  const E = { ...(typeof DEC_ENC_SK !== 'undefined' ? DEC_ENC_SK[sitio] : null), ...NEG_ENC_SK[sitio] }, pl = (o.plano && typeof o.plano === 'object') ? o.plano : E[o.plano] || Object.values(E)[0]; camSet(Array.isArray(pl) ? cEnc(...pl) : pl); fill('#000');
  const fn = { aduana: aduanaSK, deposito: typeof depositoSK === 'function' ? depositoSK : null, ventanillas: typeof ventanillasSK === 'function' ? ventanillasSK : null, subastas: typeof subastasSK === 'function' ? subastasSK : null,
    sello: typeof selloSK === 'function' ? selloSK : null, almacen: typeof almacenSK === 'function' ? almacenSK : null }[sitio];
  if (!fn) return; const bur = typeof burbujaSK === 'function' ? (o.burbuja ?? .8) : undefined;
  fn(put, t, { ...o, items: (put_, tt, D) => { if (o.extra) o.extra(put_, tt, D);
    /* de pega, mientras no estén la huella y el rastro de K2 */
    if (sitio === 'almacen' && o.huella && D.huella && typeof huellaSK !== 'function') put_(1e6, () => { const [hx, hz] = D.huella, P = poly3([[-9, 0], [-11, 14], [-6, 26], [4, 28], [9, 16], [7, 0], [3, -14], [-5, -14]].map(([a, b]) => [hx + a, -.5, hz + b])); if (P) { ctx.fillStyle = 'rgba(40,28,24,.6)'; ctx.fill(P); } });
    if (sitio === 'almacen' && o.rastro && D.rastro && typeof recRastroSK !== 'function') put_(1e6 - 1, () => { ctx.save(); ctx.strokeStyle = 'rgba(190,230,220,.3)'; ctx.lineCap = 'round'; ctx.beginPath(); D.rastro.forEach(([x, z], i) => { if (z - CAM.z < 30) return; const p = PJ(x, -.4, z); ctx.lineWidth = 46 * PS(z) * .3; i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore(); }); const op = (x, z, ex) => D.opcSK ? D.opcSK(x, z, ex) : { luz: D.luzSK ? D.luzSK(x, -80, z) : undefined, ...ex };
    for (const [x, z, so = {}] of o.ski || []) if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { parches: ['pecho', 'brazo', 'hombro', 'manoD'], espada: 'ganga', agua: sitio !== 'almacen', burbuja: bur || undefined, ...op(x, z), ...so });
    for (const [x, z, so = {}] of o.brusca || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { anim: 'masticar', ...op(x, z), ...so });
    for (const [x, z, so = {}] of o.pliego || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'pliego', x, z, { ...op(x, z), ...so });
    if (o.sitios) { let i = 0; for (const key of [].concat(o.sitios === true ? ['cola', 'galeria', 'mirones', 'gradas', 'butacas', 'funcionarios'] : o.sitios)) for (const p of D[key] || []) { const [x, a, z] = p.length > 2 ? p : [p[0], D.altoSK ? D.altoSK(p[0], p[1]) : 0, p[1]]; negFiguranteSK(put_, tt, x, a, z, i++); } } } });
}
/* =====================================================================
   LAS CARGAS: en el capítulo 4 se pinta todo en la carga (en otro capítulo, cada sitio se pinta la primera vez que se usa)
   ===================================================================== */
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Contrastando la báscula…', () => { if (!negEsCap4SK()) return; negFarolPintaSK(); negAduanaPintaSK(); }],
  ['Etiquetando los decomisos…', () => { if (!negEsCap4SK()) return; negDepositoPintaSK(); }],
  ['Abriendo las ventanillas (algunas)…', () => { if (!negEsCap4SK()) return; negVentPintaSK(); }],
  ['Apilando expedientes para el árbitro…', () => { if (!negEsCap4SK()) return; negSubPintaSK(); }],
  ['Entintando el Sello Mayor…', () => { if (!negEsCap4SK()) return; negSelloPintaSK(); negHuecoPintaSK(); negPolvoPintaSK(); }]);
for (const s in NEG_ENC_SK) if (typeof DEC_ENC_SK !== 'undefined') DEC_ENC_SK[s] = { ...(DEC_ENC_SK[s] || {}), ...NEG_ENC_SK[s] };

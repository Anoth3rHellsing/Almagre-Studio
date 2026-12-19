/* =====================================================================
   SKI · LA VENTANILLA ABIERTA, EL PASILLO DE LOS FRASCOS ENCENDIDOS Y EL ESPEJO (capítulo 8, «La factura»; el capítulo 7 acaba delante de la
   ventanilla) · agente E7 · prefijo ven / VEN_ · sufijo SK
   Con la madera, el polvo y las lámparas del almacén (26_almacen.js y almacenSK, que no se tocan: se envuelven).
     venVentanillaSK  la ventanilla de la nave del capítulo 5 (almNaveSK), ahora ABIERTA: persiana subida, cartel limpio PEDIDOS · ABIERTO, luz cálida
                      de dentro, el mostrador de madera gastada con su timbre, el cristal con el papel, la puerta sin pomo que se abre (o.puerta) y,
                      detrás, el despacho (casilleros, rollos, el ábaco, el calendario en el que siempre es JUEVES). Dos vistas: desde fuera (la de la
                      nave) y el contraplano desde dentro (o.vista: 'dentro').
     venPasilloSK     el pasillo de los frascos (almacenSK) con LOS ONCE RECIPIENTES DE SKI en fila, uno por tramo, que se encienden (o.encendidos)
                      cada uno con la luz de su mundo, y el camino de la factura por el suelo
     venFondoSK       el fondo del pasillo, en penumbra, con el espejo tapado (venEspejoSK): la sábana resbala (o.sabana) y en el trozo que queda al
                      aire se reflejan los once frascos, colocados de arriba abajo, casi con la forma de alguien (o.reflejo)
   EL CONTRATO (el de toda la serie): camSet(venCamSK(VEN_ENC_SK.sitio.plano)) → D = venXxxSK(put, t, o) → personajes → flush(); D.fin();
   o con o.items: (put_, t, D) => {…} y el decorado lo cierra todo. D trae fin, luz(x, y, z) → {k, col}, luzSK, altoSK, opcSK(x, z, extra) y los sitios.
   Coordenadas: x a lo ancho, z al fondo, suelo y 0; los «altos» van en cm hacia arriba (y del motor = −alto). Todo es función de t.
   La carga: nada en los capítulos que no son el 7 ni el 8 (lo pintado es perezoso; en el 7 y el 8 se adelanta en LOAD_SERIE_SK).
   Banco de pruebas: venPruebaSK(sitio, t, o); hoja: cap8/pruebas/ventanilla.js → out/hoja_ventanilla.png
   ===================================================================== */
const VEN_SK = {};
const venEsCapSK = () => typeof SKCOT !== 'undefined' || typeof SKRUE !== 'undefined';
/* la cámara de un encuadre ([x, z, ps, yc, sy, cz, cy, tx], como ALM_ENC_SK): venCamSK(e) o venCamSK(a, b, u) entre dos */
function venCamSK(e, b, u) { return almCamSK(e, b, u); }
/* un encuadre dicho de otra manera: la cámara en (cx, calto, cz) y el punto (x, alto, z) en (sx, sy) de pantalla con ps unidades por cm a esa profundidad */
function venEncSK(cx, calto, cz, x, alto, z, ps, sx = 0, sy = 0) { return [cx, z, ps, -alto, sy, cz, -calto, sx - (x - cx) * ps]; }
/* ilumina un color horneado: k (0…1,3) de luz cálida de bombilla y amb (lo que queda sin ella) */
function venLuzColSK(c, k, amb = .34, col = [255, 198, 128]) { const f = amb + k; return [clamp(c[0] * f * (.7 + .3 * col[0] / 255) + k * 10, 0, 255), clamp(c[1] * f * (.7 + .3 * col[1] / 255) + k * 6, 0, 255), clamp(c[2] * f * (.7 + .3 * col[2] / 255), 0, 255)]; }

/* =====================================================================
   1 · LA VENTANILLA (venVentanillaSK)
   Es la de la nave del capítulo 5 (ALM_NAVE_SK, coordenadas A: la pared de la balda en z 1650, la cámara mira hacia +z), ABIERTA:
     LA VENTANILLA: el hueco de siempre, x 948…1072, de 96 a 192 de alto (D.ventanilla). La persiana, enrollada arriba (190…201 de alto, vuela 9 cm).
       Encima, el cartel de siempre en el mismo sitio, limpio: PEDIDOS · ABIERTO (1010, 211). Un CRISTAL de 122 a 192 de alto, con la rendija de abajo
       (96…122) para pasar papeles y monedas. En el cristal, el papel «Vuelvo en un momento.» (D.papel; lo pinto en blanco con garabatos: el texto
       legible es el inserto de K8, que puede quitar el mío con o.papel: false y poner el suyo en el ancla).
     EL MOSTRADOR: una tabla de pino gastada a 96 de alto (5 de grueso) que atraviesa la pared: x 930…1090, de z 1610 (el canto, delante) a 1702
       (dentro). Dos ménsulas debajo. EL TIMBRE en (1042, 96, 1630) (D.timbre; o.timbre: false lo quita, o.timbre: 0…1 es el botón bajando).
     LA PUERTA SIN POMO: x 778…882, 214 de alto (D.puerta). o.puerta 0…1: se abre HACIA DENTRO (0 cerrada, la del capítulo 5; 1, abierta 100°),
       con bisagra en x 778. Por la rendija de abajo sale luz cálida.
     EL DESPACHO, detrás: x 760…1190, de z 1662 (la pared tiene 12 de grueso) a 1910, 250 de alto, suelo a 0, una bombilla con pantalla en
       (1010, 224, 1790). En la pared del fondo: los CASILLEROS (x 870…1070, 104…228 de alto), los cajones de abajo, el CALENDARIO (x 1086…1128,
       138…196) en el que pone JUEVES, el ÁBACO en su repisa (x 1088…1150, 104…128) y, a la izquierda, baldas con ROLLOS. En las paredes de los
       lados, legajos y cajas.
     LA RECOLECTORA DETRÁS DEL MOSTRADOR (la pinta K9): de pie en D.sitios.recolectora (1010, 1760), con o.k ≈ .6 (mide 285 y la ventanilla
       tiene 96 de hueco: a .6 se le ve de 96 a 171 de alto, el 44 % de arriba, y la chistera llega a 201: la puede cortar el dintel según la
       cámara). Se pinta DENTRO del recorte: con putD = D.putDentro(put_), todo lo que se ponga con putD se dibuja recortado al hueco de la
       ventanilla (y al de la puerta, si está abierta) y en su sitio de la lista (después del despacho y antes del canto del mostrador y del
       cristal). D.recorte() hace el mismo ctx.clip a mano (dentro de un save/restore). En la vista 'dentro', putDentro es put_ tal cual.
   o: { vista ('fuera' | 'dentro': el contraplano, con almNaveSK vista 'domino' detrás), nave (0…1, de serie .45: cuánta luz azul le queda a la
        nave; 0 = solo la ventanilla encendida en el almacén oscuro, el final del capítulo 7), dentro (0…1: la bombilla del despacho; 1),
        persiana (0…1: 1 subida; 0 echada, como en el capítulo 5), puerta (0…1), timbre (true | false | 0…1), papel (true | false), motas (1),
        polvo (t0 del polvo del aterrizaje del capítulo 7; de serie, SKCAI.aterrizan si existe), items, post, tono, y las de almNaveSK }
   D: el de almNaveSK (en la vista en curso), más { ventanilla {x0, x1, y0, y1, z, x}, puerta {x0, x1, alto, z, abierta}, mostrador {x0, x1, alto,
        z0, z1}, timbre [x, alto, z], papel [x, alto, z, ancho, alto], cartel [x, alto, z], calendario [x, alto, z], abaco [x, alto, z], bombilla,
        cristal (alto del borde de abajo), sitios {huelga {ski, brusca, pliego}, mostrador {ski, pliego, brusca}, recolectora, puerta, blup, dentro},
        bajos [[x, alto, z]…] (la ratonera bajo el mostrador: pelusas), factura [[x, alto, z]…] (el camino del rollo: por el mostrador hacia el
        canto, cae al suelo y sigue por la nave hasta perderse), recorte(), putDentro(put_), abierta, aterrizan (los del capítulo 7) }
   Todo lo que da D viene en las coordenadas de la vista en curso (en 'dentro': xB = −xA, zB = 1560 − zA, como almNaveSK; D.m(xA, zA) convierte).
   ===================================================================== */
const VEN_V_SK = { ZF: 1650, G: 12, ZB: 1560, LUZ: [255, 198, 128],
  VENT: { x0: 948, x1: 1072, y0: 96, y1: 192, x: 1010 }, PUERTA: { x0: 778, x1: 882, alto: 214 },
  CUARTO: { x0: 760, x1: 1190, z1: 1910, alto: 250 }, MOST: { x0: 930, x1: 1090, alto: 96, grueso: 5, z0: 1610, z1: 1702 },
  CRISTAL: 122, PERSIANA: { x0: 940, x1: 1080, y0: 190, y1: 201, vuela: 9 }, CARTEL: [1010, 211, 116, 22],
  TIMBRE: [1042, 96, 1630], PAPEL: [981, 166, 1649.2, 26, 18], BOMBILLA: [1010, 224, 1790], CALENDARIO: [1107, 167, 1909], ABACO: [1119, 116, 1905],
  RATONERA: [1056, 11, 9],
  SITIOS: { huelga: { ski: [985, 1588], brusca: [1125, 1548], pliego: [892, 1500] }, mostrador: { ski: [1002, 1578], pliego: [900, 1566], brusca: [1128, 1500] },
    recolectora: [1010, 1760], puerta: [830, 1700], blup: [836, 1585], dentro: { ski: [1010, 1575] } },
  FACTURA: [[1010, 96, 1694], [1010, 96, 1612], [1008, 40, 1596], [1004, 0, 1572], [985, 0, 1400], [930, 0, 1100], [820, 0, 700], [700, 0, 200], [655, 0, -400], [650, 0, -1100], [660, 0, -1600]],
  ATERRIZAN: { ski: [960, 1420], pim: [1060, 1440] } };
/* lo pintado del despacho (1 cm por píxel donde se lee; 2 en lo demás) */
function venDespachoPintaSK() {
  if (VEN_SK.desp) return VEN_SK.desp; const V = VEN_V_SK, C = V.CUARTO, zi = V.ZF + V.G, M = almRampaSK('pino'), [bx, by, bz] = V.BOMBILLA, PAP = [222, 212, 186], PO = ALM_POLVO_SK;
  const kb = (X, Y, Z) => { const d = Math.hypot(X - bx, (Y - by) * 1.15, Z - bz); return .95 / (1 + Math.pow(d / 125, 2)); };
  const tabla = (X, Y, x, y, w = 18) => decRampaSK(M, .3 + hsh(Math.floor(X / w), 2) * .1 + N2(X * .2, Y * .02) * .06 - (((X % w) + w) % w < 1.1 ? .16 : 0), x, y);
  /* la pared del fondo (z 1910), de x 760 a 1190 y de 0 a 250 de alto */
  const fondo = decPixSK(C.x1 - C.x0, C.alto, (x, y) => { const X = C.x0 + x + .5, Y = C.alto - y - .5; let c;
    if (X >= 870 && X < 1072 && Y >= 104 && Y < 228) { /* los casilleros: 10 × 7 */ const cw = 20.2, ch = 124 / 7, i = Math.floor((X - 870) / cw), j = Math.floor((Y - 104) / ch), u = X - 870 - i * cw, v = Y - 104 - j * ch;
      if (u < 2 || v < 2 || X > 1070 || Y > 226) c = decRampaSK(M, .52 + (v < 2 && v > 1 ? .12 : 0) - (u < 1 ? .1 : 0), x, y);
      else { const h = hsh(i * 7 + j, 3), uu = u - 2, vv = v - 2, ww = cw - 2, hh = ch - 2; c = decRampaSK(M, .08 + vv / hh * .04, x, y);
        if (vv < 2.2 && uu > ww * .3 && uu < ww * .7) c = vv < .8 ? [120, 96, 50] : [176, 146, 84];                                 /* el tarjetero de latón */
        else if (h < .46) { const alto = 3 + hsh(i, j) * 9; if (vv > 2.2 && vv < alto && uu > 1 && uu < ww - 1.5) c = mixc(PAP, PO, .25 + hsh(i + 3, j) * .3).map((q, n) => q - (Math.floor(vv) % 2 ? 18 : 0) - n * 2); }
        else if (h < .64) { for (const cx of [ww * .3, ww * .72]) { const d = Math.hypot(uu - cx, vv - 6.5); if (d < 4.2) c = d < 1 ? [70, 56, 40] : d > 3.4 ? [150, 136, 110] : mixc(PAP, PO, .2); } }
        else if (h < .74) { if (vv > 2.2 && vv < 10 && uu > 2 && uu < ww - 2) c = Math.abs(uu - ww / 2) < 1 ? [150, 40, 36] : [180, 160, 120]; } } }
    else if (X >= 870 && X < 1150 && Y >= 8 && Y < 94) { /* los cajones: 3 × 5 */ const i = Math.floor((X - 870) / 56), j = Math.floor((Y - 8) / 28.67), u = X - 870 - i * 56, v = Y - 8 - j * 28.67;
      if (u < 1.5 || v < 1.5) c = decRampaSK(M, .14, x, y); else if (Math.abs(u - 28) < 6 && Math.abs(v - 9) < 1.4) c = v > 9 ? [130, 104, 54] : [196, 166, 94];
      else if (Math.abs(u - 28) < 7 && v > 15 && v < 21) c = (v > 15.6 && v < 20.4 && Math.abs(u - 28) < 6.4) ? [214, 204, 178] : [150, 120, 70];
      else c = decRampaSK(M, .44 + hsh(i, j) * .06 + N2(X * .1, Y * .4) * .05 + (v > 26 ? .1 : 0), x, y); }
    else if (X >= 1086 && X < 1128 && Y >= 138 && Y < 196) { /* el calendario de taco: siempre es jueves */ const u = X - 1086, v = 196 - Y;
      if (v < 9) c = v < 1 ? [90, 30, 30] : [156, 44, 40]; else if (v > 54) c = [180, 172, 150]; else c = mixc([236, 230, 214], PO, .08 + v / 60 * .12);
      if (v > 1 && v < 4 && (Math.abs(u - 10) < 1.4 || Math.abs(u - 32) < 1.4)) c = [40, 30, 30]; if (v > 50 && v < 54 && hsh(Math.floor(u / 2), 4) < .5) c = [210, 204, 186]; }
    else if (X >= 1086 && X < 1152 && Y >= 100 && Y < 130) { /* el ábaco de frascos pequeños, en su repisa */ const u = X - 1086, v = Y - 100;
      if (v < 4) c = decRampaSK(M, v > 3 ? .62 : .36, x, y); else if (u < 3 || u > 63 || v > 27) c = decRampaSK(M, .4, x, y);
      else { const fila = Math.round((v - 9) / 7); c = [30, 22, 22]; if (fila >= 0 && fila < 3 && Math.abs(v - 9 - fila * 7) < .7) c = [150, 126, 70];
        if (fila >= 0 && fila < 3) { const n = 3 + Math.floor(hsh(fila, 8) * 5), k = Math.floor((u - 4) / 5.2), du = u - 4 - k * 5.2, enIzq = k < n; if (k >= 0 && k < 11 && du < 4 && Math.abs(v - 9 - fila * 7) < 2.8) { const xk = enIzq ? k : k; if (enIzq || k > 7) c = du < .8 ? [200, 220, 220] : v - 9 - fila * 7 > 0 ? [24, 14, 40] : [110, 130, 140]; } } } }
    else if (X < 864 && Y < 232) { /* las baldas de rollos */ const b = Math.floor((Y - 6) / 56), v = Y - 6 - b * 56;
      if (v < 3) c = decRampaSK(M, v > 2 ? .66 : .4, x, y); else if (v < 3.5) c = [16, 12, 12];
      else { const r = 4.6, row = Math.floor((v - 3) / (r * 1.75)), off = row % 2 ? r : 0, cx = Math.round((X - 762 - off) / (r * 2)) * r * 2 + 762 + off, cy = 3 + r + row * r * 1.75, d = Math.hypot(X - cx, v - cy);
        c = decRampaSK(M, .06, x, y); if (d < r && v < 46 - hsh(b, Math.round(cx)) * 18 && X > 763 && X < 862) c = d < 1 ? [60, 46, 36] : d > r - 1 ? [140, 126, 100] : mixc(PAP, PO, .15 + hsh(cx, b) * .3); } }
    else c = Y < 6 ? decRampaSK(M, .12, x, y) : tabla(X, Y, x, y);
    return venLuzColSK(c, kb(X, Y, C.z1)); });
  { const g = fondo.getContext('2d'); if (typeof pxText === 'function') pxText(g, 'JUEVES', 1089 - C.x0, C.alto - 192 + 9, 1, 'rgb(120,30,30)'); }
  /* las paredes de los lados (2 cm por píxel; de z 1662 a 1910): baldas con legajos (izquierda) y con cajas y rollos (derecha) */
  const lado = (X, sem) => decPixSK(Math.round((C.z1 - zi) / 2), C.alto / 2, (x, y) => { const Z = zi + x * 2 + 1, Y = C.alto - y * 2 - 1, b = Math.floor((Y - 10) / 52), v = Y - 10 - b * 52; let c;
    if (Y < 10) c = decRampaSK(M, .12, x, y); else if (Y > 218) c = tabla(Z, Y, x, y, 22);
    else if (v < 3) c = decRampaSK(M, .6, x, y); else { const w = 6 + hsh(Math.floor(Z / 7), b + sem) * 4, k = Math.floor(Z / w), hh = 22 + hsh(k, b * 3 + sem) * 22, tipo = hsh(k + sem, b);
      c = decRampaSK(M, .07, x, y); if (v < hh && tipo < .78) c = sem ? (tipo < .4 ? mixc([132, 100, 66], PO, .2) : mixc(PAP, PO, .3)) : [[96, 52, 40], [64, 70, 52], [110, 90, 60], [70, 56, 80]][Math.floor(tipo * 5) % 4].map(q => q * (.8 + .4 * ((Z % w) / w)));
      if (v < hh && tipo < .78 && Math.abs(v - hh * .6) < 2.5) c = [200, 190, 160]; }
    return venLuzColSK(c, kb(X, Y, Z)); });
  /* el suelo (2 cm por píxel) y el techo */
  const suelo = decPixSK((C.x1 - C.x0) / 2, (C.z1 - V.ZF) / 2, (x, y) => { const X = C.x0 + x * 2 + 1, Z = C.z1 - y * 2 - 1, tb = Math.floor(X / 22), u = ((X % 22) + 22) % 22;
    const c = decRampaSK(M, .3 + hsh(tb, Math.floor((Z + hsh(tb, 1) * 400) / 300)) * .14 - (u < 1.2 ? .16 : 0) + N2(X * .02, Z * .05) * .05, x, y); return venLuzColSK(mixc(c, PO, .12 + N2(X * .05, Z * .05) * .1), kb(X, 0, Z) * 1.1); });
  const techo = decPixSK((C.x1 - C.x0) / 4, (C.z1 - V.ZF) / 4, (x, y) => { const X = C.x0 + x * 4 + 2, Z = C.z1 - y * 4 - 2; return venLuzColSK(decRampaSK(M, .16 + (Math.floor(Z / 30) % 2 ? .03 : 0), x, y), kb(X, C.alto, Z) * .7, .2); });
  /* la cara de dentro de la pared de delante (la que se ve en el contraplano; los huecos se recortan al pintar): u = 0 en x 1190 */
  const frente = decPixSK((C.x1 - C.x0) / 2, C.alto / 2, (x, y) => { const X = C.x1 - x * 2 - 1, Y = C.alto - y * 2 - 1; let c = Y < 8 ? decRampaSK(M, .14, x, y) : tabla(X, Y, x, y, 20);
    if (X > 1110 && X < 1150 && Y > 120 && Y < 170) { const e = Math.min(X - 1110, 1150 - X, Y - 120, 170 - Y); c = e < 2 ? decRampaSK(M, .5, x, y) : mixc([150, 120, 80], PAP, .3); if (e > 4 && hsh(Math.floor(X / 6), Math.floor(Y / 8)) < .45) c = mixc(PAP, PO, .2); }   /* un tablón con papeles clavados */
    return venLuzColSK(c, kb(X, Y, zi)); });
  /* la hoja de la puerta (1 cm por píxel), la del capítulo 5: tablas y dos travesaños, sin pomo */
  const P = V.PUERTA, hoja = decPixSK(P.x1 - P.x0, P.alto, (x, y) => { const X = x + .5, Y = P.alto - y - .5, tb = Math.floor(X / 26), u = X % 26, trav = (Y > 36 && Y < 52) || (Y > 158 && Y < 174);
    if (trav) return decRampaSK(M, .5 + N2(X * .03, Y * .4) * .1 - ((Y > 50 && Y < 52) || Y > 172 ? .2 : 0), x, y); return decRampaSK(M, .38 + hsh(tb, 9) * .1 + N2(X * .3 + tb * 9, Y * .025) * .12 - (u < 1.2 ? .22 : 0), x, y); });
  /* el mostrador (1 cm por píxel): pino gastado, más oscuro y liso donde se apoyan los codos, arañazos de monedas y un cerco */
  const Mo = V.MOST, mos = decPixSK(Mo.x1 - Mo.x0, Mo.z1 - Mo.z0, (x, y) => { const X = Mo.x0 + x + .5, Z = Mo.z1 - y - .5, tb = Math.floor((Z - Mo.z0) / 15), u = (Z - Mo.z0) % 15;
    let v = .5 + hsh(tb, 4) * .1 + N2(X * .02 + tb * 3, Z * .3) * .1 - (u < 1 ? .2 : 0) - Math.exp(-Math.pow((X - 1005) / 45, 2) - Math.pow((Z - 1630) / 14, 2)) * .14 + (Z < Mo.z0 + 1.5 ? .16 : 0);
    if (hsh(Math.floor(X * 1.3), Math.floor(Z * .7)) < .012) v += .18; const rc = Math.hypot(X - 958, Z - 1626); if (Math.abs(rc - 4.5) < .5) v -= .16;
    const c = decRampaSK(M, v, x, y); return Z > V.ZF ? venLuzColSK(c, kb(X, Mo.alto, Z)) : venLuzColSK(c, .35 + kb(X, Mo.alto, Z) * .5, .5); });
  const canto = decPixSK(Mo.x1 - Mo.x0, Mo.grueso, (x, y) => decRampaSK(M, y === 0 ? .82 : .46 - y * .05 + N2(x * .1, y) * .06, x, y));
  /* el cartel limpio y la persiana enrollada */
  const [, , cw, ch] = V.CARTEL, cartel = decLienzoSK(cw, ch, g => { g.fillStyle = 'rgb(230,224,202)'; g.fillRect(0, 0, cw, ch); g.fillStyle = 'rgb(70,66,70)'; g.fillRect(0, 0, cw, 1); g.fillRect(0, ch - 1, cw, 1); g.fillRect(0, 0, 1, ch); g.fillRect(cw - 1, 0, 1, ch);
    g.fillStyle = 'rgb(50,46,50)'; g.fillRect(4, 10, 2, 2); g.fillRect(cw - 6, 10, 2, 2); const tinta = 'rgb(38,92,54)'; if (typeof pxText === 'function') { pxText(g, 'PEDIDOS', 7, 6, 1, tinta); pxText(g, 'ABIERTO', 66, 6, 1, tinta); } g.fillStyle = tinta; g.fillRect(57, 10, 3, 3); });
  const PE = V.PERSIANA, persiana = decPixSK(PE.x1 - PE.x0, PE.y1 - PE.y0, (x, y) => { const v = Math.sin(((y + .5) / (PE.y1 - PE.y0)) * PI); return [60 + 74 * v + (x % 7 < 1 ? -16 : 0), 66 + 72 * v, 68 + 62 * v]; });
  const lamas = decPixSK(V.VENT.x1 - V.VENT.x0, V.VENT.y1 - V.VENT.y0, (x, y) => { const lam = y % 8; return mixc(decRampaSK(almRampaSK('hielo'), .3 + (lam > 5.5 ? .2 : lam < 1.4 ? -.16 : 0) + lam * .012, x, y), [96, 112, 140], .35); });
  /* el muro del fondo del pasillo (2 cm por píxel, x −270…270, 0…700 de alto): tablas viejas, polvo y telarañas en las esquinas */
  return (VEN_SK.desp = { fondo: decTexSK(fondo, 1), izq: decTexSK(lado(C.x0, 0), 2), der: decTexSK(lado(C.x1, 1), 2), suelo: decTexSK(suelo, 2), techo: decTexSK(techo, 4), frente: decTexSK(frente, 2),
    hoja: decTexSK(hoja, 1), mos: decTexSK(mos, 1), canto: decTexSK(canto, 1), cartel: decTexSK(cartel, 1), persiana: decTexSK(persiana, 1), lamas: decTexSK(lamas, 1),
    sueloB: almGiraSK(decTexSK(suelo, 2)), techoB: almGiraSK(decTexSK(techo, 4)) });
}
/* el timbre de recepción: (x, alto, z) del pie; baja 0…1 (el botón apretado). Se pinta al momento (dentro de un put) */
function venTimbreSK(x, alto, z, baja = 0) {
  if (z - CAM.z < 12) return; const s = PS(z), b = PJ(x, -alto, z), dy = baja * 1.4 * s;
  ctx.fillStyle = 'rgba(20,12,6,.45)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 7.5 * s, 1.8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(56,36,22)'; ctx.fillRect(b[0] - 6.4 * s, b[1] - 1.8 * s, 12.8 * s, 1.8 * s); ctx.fillStyle = 'rgb(92,64,40)'; ctx.fillRect(b[0] - 6.4 * s, b[1] - 1.8 * s, 12.8 * s, .5 * s);
  const g = ctx.createLinearGradient(b[0] - 5 * s, 0, b[0] + 5 * s, 0); g.addColorStop(0, 'rgb(116,84,30)'); g.addColorStop(.32, 'rgb(250,216,124)'); g.addColorStop(.55, 'rgb(196,150,62)'); g.addColorStop(1, 'rgb(96,66,22)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(b[0], b[1] - 1.8 * s, 5.2 * s, 4.6 * s, 0, PI, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(66,46,22)'; ctx.fillRect(b[0] - .8 * s, b[1] - 8.4 * s + dy, 1.6 * s, 2.4 * s - dy); ctx.fillStyle = 'rgb(150,116,60)'; ctx.fillRect(b[0] - 1.6 * s, b[1] - 8.8 * s + dy, 3.2 * s, .8 * s);
  ctx.fillStyle = 'rgba(255,240,180,.85)'; ctx.beginPath(); ctx.arc(b[0] - 1.8 * s, b[1] - 4.8 * s, .9 * s, 0, TAU); ctx.fill();
}
/* el papel del cristal, por delante (garabatos que no se leen: el texto es el inserto de K8) o por detrás (en blanco, al trasluz) */
function venPapelSK(x, alto, z, w, h, detras) {
  if (z - CAM.z < 12) return; const s = PS(z), p = PJ(x, -alto, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.04);
  ctx.fillStyle = detras ? 'rgba(206,196,170,.82)' : 'rgb(214,200,160)'; ctx.fillRect(-w / 2 * s, -h / 2 * s, w * s, h * s);
  ctx.fillStyle = 'rgba(196,188,192,.4)'; ctx.fillRect(-w / 2 * s, -h / 2 * s, w * s, h * .35 * s);                                  /* el polvo de siglos, más espeso arriba */
  ctx.fillStyle = 'rgba(150,130,90,.6)'; ctx.fillRect(-w / 2 * s, -h / 2 * s, 3 * s, 2 * s); ctx.fillRect(w / 2 * s - 3 * s, -h / 2 * s, 3 * s, 2 * s);   /* los trozos de cinta */
  if (!detras && s * w > 14) { ctx.strokeStyle = 'rgba(34,30,44,.75)'; ctx.lineWidth = Math.max(.5 / U, .55 * s); for (let r = 0; r < 3; r++) { const y0 = (-h * .18 + r * h * .22) * s, L = w * (r === 2 ? .42 : .78); ctx.beginPath();
    for (let i = 0; i <= 24; i++) { const u = i / 24, xx = (-w * .39 + u * L) * s, yy = y0 + Math.sin(u * 31 + r * 2) * .9 * s - (hsh(i, r) < .2 ? 1.2 * s : 0); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
  ctx.restore();
}
function venVentanillaSK(put_, t, o = {}) {
  const V = VEN_V_SK, A = venDespachoPintaSK(), vB = o.vista === 'dentro', nave = clamp(o.nave ?? .45), kD = clamp(o.dentro ?? 1), pu = clamp(o.puerta ?? 0), pers = clamp(o.persiana ?? 1);
  const ZF = V.ZF, zi = ZF + V.G, C = V.CUARTO, VE = V.VENT, P = V.PUERTA, Mo = V.MOST, LUZ = V.LUZ, LS = LUZ.join(','), osc = 1 - nave;
  const mx = x => vB ? -x : x, mz = z => vB ? V.ZB - z : z, m = (x, z) => [mx(x), mz(z)], m3 = p => [mx(p[0]), p[1], mz(p[2])];
  const kDent = kD * (.92 + .08 * parpadeo(t, 31, 'bombilla'));
  /* el oscuro de la nave: un multiply a pantalla entera en su sitio de la lista (todo lo de detrás de la pared, o de la nave lejana en el contraplano) */
  const negro = cssc(mixc([255, 255, 255], [30, 36, 58], osc * .92)), oscurece = () => { if (osc < .02) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = negro; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); };
  /* la balda y los cajones de la nave van delante de ese multiply: se oscurecen uno a uno, justo después de pintarse (su silueta exacta) */
  const NQ = ALM_NAVE_SK, NB = NQ.BALDA, sil = pts => { const q = pts.filter(p => p[2] - CAM.z > 10).map(p => PJ(p[0], p[1], p[2])); if (q.length < 3) return; const h = venCascoSK(q); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = negro; ctx.beginPath(); h.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const caja = (x0, x1, a0, a1, z0, z1) => [[x0, -a0, z0], [x1, -a0, z0], [x0, -a1, z0], [x1, -a1, z0], [x0, -a0, z1], [x1, -a0, z1], [x0, -a1, z1], [x1, -a1, z1]];
  const sombras = { [NB.z1 - 1]: caja(NB.x0, NB.x1, 62, NB.alto, NB.z0 + 12, NB.z1), [NB.z0]: caja(NB.x0, NB.x1, NB.alto - NB.canto, NB.alto, NB.z0, NB.z0 + 1) };
  NQ.CAJONES.forEach(cj => { sombras[cj.z1] = caja(cj.x0, cj.x1, cj.a0, cj.a1, cj.z0, cj.z1); });
  const putN = (!vB && osc > .02) ? (z, f) => { const s = sombras[z]; put_(z, s ? () => { f(); sil(s); } : f); } : put_;
  const qN = { ...o, vista: vB ? 'domino' : 'balda', haces: (o.haces ?? 1) * nave, lampara: (o.lampara ?? 1) * nave, motas: (o.motas ?? 1) * (.3 + .7 * nave), rendija: 0, tono: o.tono || [236, 228, 236] };
  delete qN.items;
  /* los recortes (en la vista de fuera: el hueco de la ventanilla y, si está abierta, el de la puerta, en el plano de la pared) */
  const rect = (x0, x1, a0, a1, z) => poly3([[mx(x0), -a1, mz(z)], [mx(x1), -a1, mz(z)], [mx(x1), -a0, mz(z)], [mx(x0), -a0, mz(z)]]);
  const recorteV = () => { const R = rect(VE.x0, VE.x1, VE.y0, VE.y1, ZF); if (R) ctx.clip(R); return !!R; };
  const recorteT = () => { const R = new Path2D(), a = rect(VE.x0, VE.x1, VE.y0, VE.y1, ZF); if (a) R.addPath(a); if (pu > .005) { const b = rect(P.x0, P.x1, 0, P.alto, ZF); if (b) R.addPath(b); } ctx.clip(R); };
  const mio = (p2, tt, D) => {
    const zW = mz(ZF), sg = vB ? -1 : 1;                           /* profundidad de lista de la pared de fuera en la vista en curso */
    if (!vB) {
      p2(ZF + 1.95, oscurece);
      /* 1 · el despacho, visto por los huecos */
      p2(ZF + 1.9, () => { ctx.save(); recorteT(); venCuartoSK(t, A, false, kDent, pu); ctx.restore(); });
      /* 3 · lo de delante de lo de dentro: el mostrador por dentro y las jambas del hueco */
      p2(ZF + 1.5, () => { ctx.save(); if (recorteV()) { venMostradorSK(A, false, true); venJambasSK(VE.x0, VE.x1, VE.y0, VE.y1, false, kDent); } ctx.restore();
        if (pu > .005) { ctx.save(); const b = rect(P.x0, P.x1, 0, P.alto, ZF); if (b) { ctx.clip(b); venJambasSK(P.x0, P.x1, 0, P.alto, false, kDent); } ctx.restore(); } });
      /* 4 · el cristal, el papel, la persiana, el cartel, la ratonera y la luz que sale por debajo de la puerta */
      p2(ZF + 1.2, () => { venCristalSK(false, kDent); if (o.papel !== false) venPapelSK(V.PAPEL[0], V.PAPEL[1], ZF - .8, V.PAPEL[3], V.PAPEL[4], false);
        venPersianaSK(A, pers); vplane(A.cartel, [V.CARTEL[0] - 58, ZF - .7], [V.CARTEL[0] + 58, ZF - .7], -V.CARTEL[1] - 11, -V.CARTEL[1] + 11);
        const [rx, ra, rw] = V.RATONERA, r0 = PJ(rx - rw / 2, -ra, ZF - .5), r1 = PJ(rx + rw / 2, 0, ZF - .5); ctx.fillStyle = 'rgb(6,5,8)'; ctx.beginPath(); ctx.moveTo(r0[0], r1[1]); ctx.lineTo(r0[0], r0[1] + (r1[1] - r0[1]) * .4); ctx.quadraticCurveTo((r0[0] + r1[0]) / 2, r0[1] - (r1[1] - r0[1]) * .3, r1[0], r0[1] + (r1[1] - r0[1]) * .4); ctx.lineTo(r1[0], r1[1]); ctx.closePath(); ctx.fill();
        if (pu < .995) { const a = PJ(P.x0 + 3, -2.4, ZF - .6), b = PJ(P.x1 - 3, 0, ZF - .6); ctx.fillStyle = `rgba(255,206,140,${.8 * kDent * (1 - pu)})`; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
        /* el cartel y la persiana, a oscuras con la nave (les llega solo un poco de la luz de la ventanilla, desde abajo) */
        if (osc > .02) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .6; ctx.fillStyle = negro; const PE = V.PERSIANA;
          for (const R of [rect(V.CARTEL[0] - 60, V.CARTEL[0] + 60, V.CARTEL[1] - 12, V.CARTEL[1] + 12, ZF - .7), rect(PE.x0, PE.x1, PE.y0, PE.y1, ZF - PE.vuela)]) if (R) ctx.fill(R); ctx.restore(); } });
      /* la luz de dentro en el suelo de la nave: la ventanilla proyectada desde la bombilla, por encima del canto del mostrador; y la de la puerta */
      p2(ZF + 1.85, () => { venCharcoVentanaSK(kDent, pers); if (pu > .005) decCharcoSK(P.x0 + 52, 0, ZF - 70, 130, LUZ, .32 * pu * kDent); });
    } else {
      /* el contraplano: la nave lejana a oscuras (multiply antes de la gente de fuera), y el despacho alrededor de la cámara */
      p2(400, oscurece);
      p2(mz(zi) - .01, () => { venCuartoSK(t, A, true, kDent, pu); });
      p2(mz(ZF) - .05, () => { venCristalSK(true, kDent); if (o.papel !== false) venPapelSK(mx(V.PAPEL[0]), V.PAPEL[1], mz(ZF - .2), V.PAPEL[3], V.PAPEL[4], true); });
      p2(mz(Mo.z0) + .5, () => venMostradorSK(A, true, false));
      p2(mz(ZF) - 5, () => { venJambasSK(VE.x0, VE.x1, VE.y0, VE.y1, true, kDent); if (pu > .005) venJambasSK(P.x0, P.x1, 0, P.alto, true, kDent); });
      p2(mz(Mo.z1) + .5, () => venMostradorSK(A, true, true));
      LGT(...PJ(mx(VE.x), -150, mz(ZF)), 260 * PS(mz(ZF)), LS, .16 * kDent);
    }
    /* el mostrador por fuera (canto, tabla y ménsulas) y el timbre */
    if (!vB) p2(ZF - .6, () => venMostradorSK(A, false, false));
    if (o.timbre !== false) { const [tx, ta, tz] = V.TIMBRE, p = m3([tx, ta, tz]); p2(p[2] - .5 * sg, () => venTimbreSK(p[0], ta, p[2], typeof o.timbre === 'number' ? o.timbre : 0)); }
    /* la luz: la bombilla, el hueco que brilla y el aire con motas en el haz */
    if (!vB) { const c = PJ(VE.x, -150, ZF), s = PS(ZF); LGT(c[0], c[1], 150 * s, LS, .3 * kDent * pers); LGT(c[0], c[1] + 40 * s, 360 * s, LS, .12 * kDent * pers); }
    if ((o.motas ?? 1) > 0 && !vB) almMotasSK(p2, t, { x0: 860, x1: 1180, y0: -230, y1: -8, z0: Math.max(CAM.z + 60, 1100), z1: 1640 }, { n: Math.round(46 * (o.motas ?? 1)), col: [255, 214, 170], haces: [{ x: 1010, z: 1380, r: 300, col: [255, 214, 160] }], sem: 8, cerca: 0 });
    /* el polvo del aterrizaje (el capítulo 7) */
    const t0p = o.polvo !== undefined ? o.polvo : (typeof psrMarcasSK === 'function' && psrMarcasSK().CAI ? psrMarcasSK().CAI.aterrizan : null);
    if (t0p != null && typeof almPolvoSK === 'function') { const a1 = m(...V.ATERRIZAN.ski), a2 = m(...V.ATERRIZAN.pim); almPolvoSK(p2, tt, a1[0], a1[1], { t0: t0p, largo: 180, r: 120, n: 10 }); almPolvoSK(p2, tt, a2[0], a2[1], { t0: t0p + .15, largo: 120, r: 90, n: 7, sem: 3 }); }
    /* lo que da D */
    const luzN = D.luz, kVent = (x, y, z) => { const xa = mx(x), za = mz(z); if (za > ZF) return kDent * clamp(1.1 - Math.hypot(xa - V.BOMBILLA[0], za - V.BOMBILLA[2]) / 260); const d = Math.hypot((xa - VE.x) / 1.5, ZF - 40 - za) / 330; return kDent * pers * clamp(1 - d) * .9 * (za > 700 ? 1 : 0); };
    D.luz = (x, y, z) => { const L = luzN(x, y, z), kv = kVent(x, y, z), kn = L.k * (.25 + .75 * nave); return kv > kn ? { k: kv, col: LUZ } : { k: kn, col: L.col }; };
    D.luzSK = (x, y, z) => { const L = D.luz(x, y ?? -80, z); return L && L.k > .02 ? { col: L.col, a: Math.min(.6, L.k * .55), modo: 'screen' } : undefined; };
    D.opcSK = (x, z, ex) => { const L = D.luz(x, -80, z), fuera = mz(z) < ZF, base = vB && fuera ? .5 : lerp(.26, .5, nave), y = D.altoSK ? D.altoSK(x, z) : 0;
      return { y, luz: clamp(base + L.k * .55), borde: { col: L.col === LUZ ? [255, 214, 160] : [190, 222, 255], a: .3 + L.k * .35, lado: 'arriba' }, sombraCol: '4,6,14', sombraA: .42, ...ex }; };
    const sit = {}; for (const k in V.SITIOS) { const s = V.SITIOS[k]; sit[k] = Array.isArray(s) ? m(...s) : Object.fromEntries(Object.entries(s).map(([q, p]) => [q, m(...p)])); }
    Object.assign(D, { vistaVen: vB ? 'dentro' : 'fuera', m, ventanilla: { x0: Math.min(mx(VE.x0), mx(VE.x1)), x1: Math.max(mx(VE.x0), mx(VE.x1)), y0: VE.y0, y1: VE.y1, z: mz(ZF), x: mx(VE.x) },
      puerta: { x0: Math.min(mx(P.x0), mx(P.x1)), x1: Math.max(mx(P.x0), mx(P.x1)), alto: P.alto, z: mz(ZF), abierta: pu, bisagra: m(P.x0, zi) },
      mostrador: { x0: Math.min(mx(Mo.x0), mx(Mo.x1)), x1: Math.max(mx(Mo.x0), mx(Mo.x1)), alto: Mo.alto, z0: Math.min(mz(Mo.z0), mz(Mo.z1)), z1: Math.max(mz(Mo.z0), mz(Mo.z1)), canto: mz(Mo.z0) },
      timbre: m3(V.TIMBRE), papel: [...m3([V.PAPEL[0], V.PAPEL[1], ZF - .8]), V.PAPEL[3], V.PAPEL[4]], cartel: m3([V.CARTEL[0], V.CARTEL[1], ZF - 1]), calendario: m3(V.CALENDARIO), abaco: m3(V.ABACO), bombilla: m3(V.BOMBILLA), cristal: V.CRISTAL,
      sitios: sit, bajos: [[1056, 3, 1647], [1046, 2, 1636], [1068, 2, 1630], [944, 2, 1638]].map(m3), factura: V.FACTURA.map(m3),
      recorte: () => vB ? true : (recorteT(), true), putDentro: q => vB ? q : (z, f) => q(ZF + 1.6 + (mz(z) - ZF) * 1e-4, () => { ctx.save(); recorteT(); f(); ctx.restore(); }),
      abierta: { x: mx(VE.x), z: mz(ZF), ancho: VE.x1 - VE.x0, y0: VE.y0, y1: VE.y1, mostrador: m3([VE.x, Mo.alto, (Mo.z0 + ZF) / 2]), timbre: m3(V.TIMBRE), cartel: m3([V.CARTEL[0], V.CARTEL[1], ZF - 1]) },
      aterrizan: { ski: m(...V.ATERRIZAN.ski), pim: m(...V.ATERRIZAN.pim) } });
  };
  if (o.items) return almNaveSK(putN, t, { ...qN, items: (p2, tt, D) => { mio(p2, tt, D); o.items(p2, tt, D); } });
  const D = almNaveSK(putN, t, qN); mio(put_, t, D); return D;
}
/* el casco convexo de unos puntos de pantalla (para oscurecer la silueta exacta de una caja) */
function venCascoSK(P) { const q = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of q) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = q.length - 1; i >= 0; i--) { const p = q[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
/* el despacho por dentro (vB: en las coordenadas del contraplano). En la vista de fuera va recortado a los huecos; en la de dentro, la cara de dentro
   de la pared de delante se pinta con los dos huecos vaciados */
function venCuartoSK(t, A, vB, k, pu) {
  const V = VEN_V_SK, C = V.CUARTO, zi = V.ZF + V.G, P = V.PUERTA, VE = V.VENT, mx = x => vB ? -x : x, mz = z => vB ? V.ZB - z : z;
  ctx.save(); ctx.imageSmoothingEnabled = false;
  if (!vB) { hplane(A.suelo, C.x0, C.x1, V.ZF, C.z1, 0); hplane(A.techo, C.x0, C.x1, V.ZF, C.z1, -C.alto); vplane(A.fondo, [C.x0, C.z1], [C.x1, C.z1], -C.alto, 0);
    if (CAM.x > C.x0) vplane(A.izq, [C.x0, zi], [C.x0, C.z1], -C.alto, 0); if (CAM.x < C.x1) vplane(A.der, [C.x1, C.z1], [C.x1, zi], -C.alto, 0); }
  else { hplane(A.sueloB, -C.x1, -C.x0, mz(C.z1), mz(V.ZF), 0); hplane(A.techoB, -C.x1, -C.x0, mz(C.z1), mz(V.ZF), -C.alto);
    if (CAM.x > -C.x1) vplane(A.der, [-C.x1, mz(C.z1)], [-C.x1, mz(zi)], -C.alto, 0); if (CAM.x < -C.x0) vplane(A.izq, [-C.x0, mz(zi)], [-C.x0, mz(C.z1)], -C.alto, 0);
    /* la cara de dentro de la pared, con los huecos */
    const R = new Path2D(); R.rect(-SW, -1000, SW * 2, 2000); const h1 = poly3([[mx(VE.x0), -VE.y1, mz(zi)], [mx(VE.x1), -VE.y1, mz(zi)], [mx(VE.x1), -VE.y0, mz(zi)], [mx(VE.x0), -VE.y0, mz(zi)]]); if (h1) R.addPath(h1);
    if (pu > .005) { const h2 = poly3([[mx(P.x0), -P.alto, mz(zi)], [mx(P.x1), -P.alto, mz(zi)], [mx(P.x1), 0, mz(zi)], [mx(P.x0), 0, mz(zi)]]); if (h2) R.addPath(h2); }
    ctx.save(); ctx.clip(R, 'evenodd'); vplane(A.frente, [-C.x1, mz(zi)], [-C.x0, mz(zi)], -C.alto, 0); ctx.restore(); }
  /* la hoja de la puerta, girando hacia dentro sobre la bisagra de x 778 */
  if (pu > .005 || vB) { const th = pu * 1.75, e = [P.x0 + (P.x1 - P.x0) * Math.cos(th), zi + (P.x1 - P.x0) * Math.sin(th)];
    if (pu > .005 || vB) { vplane(A.hoja, [mx(P.x0), mz(zi)], [mx(e[0]), mz(e[1])], -P.alto, 0); const q = PJ(mx(e[0]), -P.alto, mz(e[1])), r = PJ(mx(e[0]), 0, mz(e[1])); ctx.fillStyle = 'rgb(40,28,20)'; ctx.fillRect(q[0] - .8 * PS(mz(e[1])), q[1], 1.6 * PS(mz(e[1])), r[1] - q[1]); } }
  /* la bombilla con su pantalla de chapa */
  const [bx, ba, bz] = V.BOMBILLA, X = mx(bx), Z = mz(bz); if (Z - CAM.z > 14) { const s = PS(Z), c = PJ(X, -ba, Z), top = PJ(X, -C.alto, Z);
    ctx.strokeStyle = 'rgb(30,26,24)'; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(c[0], c[1] - 6 * s); ctx.stroke();
    ctx.fillStyle = 'rgb(44,58,52)'; ctx.beginPath(); ctx.moveTo(c[0] - 3 * s, c[1] - 7 * s); ctx.lineTo(c[0] + 3 * s, c[1] - 7 * s); ctx.lineTo(c[0] + 13 * s, c[1] + 2 * s); ctx.lineTo(c[0] - 13 * s, c[1] + 2 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = cssc(mixc([90, 86, 80], [255, 240, 200], k)); ctx.beginPath(); ctx.ellipse(c[0], c[1] + 2 * s, 13 * s, 2.6 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = cssc([255, 250, 226], .95 * k); ctx.beginPath(); ctx.arc(c[0], c[1] + 3.4 * s, 3.4 * s, 0, TAU); ctx.fill(); LGT(c[0], c[1] + 4 * s, 70 * s, '255,210,150', .45 * k); }
  ctx.restore();
}
/* el mostrador: la parte de fuera (z 1610…1650, con canto y ménsulas) o la de dentro (1650…1702). vB: en el contraplano */
function venMostradorSK(A, vB, dentro) {
  const V = VEN_V_SK, Mo = V.MOST, mx = x => vB ? -x : x, mz = z => vB ? V.ZB - z : z, y = -Mo.alto, z0 = dentro ? V.ZF : Mo.z0, z1 = dentro ? Mo.z1 : V.ZF;
  const xa = Math.min(mx(Mo.x0), mx(Mo.x1)), xb = Math.max(mx(Mo.x0), mx(Mo.x1));
  ctx.save(); ctx.imageSmoothingEnabled = false;
  /* las ménsulas, debajo de la parte de fuera (antes que la tabla: desde arriba no se ven) */
  if (!dentro && CAM.y > y) for (const xs of [Mo.x0 + 22, Mo.x1 - 22]) { const X = mx(xs), P = poly3([[X, y + Mo.grueso, mz(Mo.z0 + 4)], [X, y + Mo.grueso, mz(V.ZF)], [X, y + 40, mz(V.ZF)]]); if (P) { ctx.fillStyle = 'rgb(48,32,22)'; ctx.fill(P); ctx.strokeStyle = 'rgba(120,90,60,.6)'; ctx.lineWidth = Math.max(.5 / U, .6 * PS(mz(V.ZF))); ctx.stroke(P); } }
  /* la tabla entera en su textura (girada en el contraplano), recortada al trozo que toca (el de fuera o el de dentro) */
  if (CAM.y < y) { const P = poly3([[mx(Mo.x0), y, mz(z1)], [mx(Mo.x1), y, mz(z1)], [mx(Mo.x1), y, mz(z0)], [mx(Mo.x0), y, mz(z0)]]);
    if (P) { ctx.save(); ctx.clip(P); const T = vB ? (VEN_SK.mosB || (VEN_SK.mosB = almGiraSK(A.mos))) : A.mos; hplane(T, xa, xb, Math.min(mz(Mo.z0), mz(Mo.z1)), Math.max(mz(Mo.z0), mz(Mo.z1)), y); ctx.restore(); } }
  else { const P = poly3([[mx(Mo.x0), y + Mo.grueso, mz(z1)], [mx(Mo.x1), y + Mo.grueso, mz(z1)], [mx(Mo.x1), y + Mo.grueso, mz(z0)], [mx(Mo.x0), y + Mo.grueso, mz(z0)]]); if (P) { ctx.fillStyle = 'rgb(30,20,14)'; ctx.fill(P); } }
  /* los cantos de los lados (los dos: el de la cámara tapa al otro, y son 5 cm) */
  for (const xs of [Mo.x0, Mo.x1]) { const X = mx(xs), P = poly3([[X, y, mz(z0)], [X, y, mz(z1)], [X, y + Mo.grueso, mz(z1)], [X, y + Mo.grueso, mz(z0)]]); if (P) { ctx.fillStyle = 'rgb(70,48,32)'; ctx.fill(P); } }
  const zc = dentro ? Mo.z1 : Mo.z0; if ((mz(zc) > CAM.z + 8) && (dentro ? vB : !vB)) vplane(A.canto, [Math.min(mx(Mo.x0), mx(Mo.x1)), mz(zc)], [Math.max(mx(Mo.x0), mx(Mo.x1)), mz(zc)], y, y + Mo.grueso);
  ctx.restore();
}
/* las jambas de un hueco (el grueso de la pared, de z 1650 a 1662): lados y dintel, con la luz de dentro */
function venJambasSK(x0, x1, a0, a1, vB, k) {
  const V = VEN_V_SK, z0 = V.ZF, z1 = V.ZF + V.G, mx = x => vB ? -x : x, mz = z => vB ? V.ZB - z : z, col = v => cssc(venLuzColSK(mixc([110, 78, 50], [70, 50, 36], v), k * .7, .4));
  const L = poly3([[mx(x0), -a1, mz(z0)], [mx(x0), -a1, mz(z1)], [mx(x0), -a0, mz(z1)], [mx(x0), -a0, mz(z0)]]), R = poly3([[mx(x1), -a1, mz(z0)], [mx(x1), -a1, mz(z1)], [mx(x1), -a0, mz(z1)], [mx(x1), -a0, mz(z0)]]);
  const T = poly3([[mx(x0), -a1, mz(z0)], [mx(x1), -a1, mz(z0)], [mx(x1), -a1, mz(z1)], [mx(x0), -a1, mz(z1)]]);
  if (L && CAM.x > Math.min(mx(x0), mx(x1)) - 1e4) { ctx.fillStyle = col(.2); ctx.fill(L); } if (R) { ctx.fillStyle = col(.5); ctx.fill(R); } if (T && CAM.y > -a1) { ctx.fillStyle = col(.8); ctx.fill(T); }
}
/* el cristal de la ventanilla (de 122 a 192 de alto): un velo frío, dos brillos, el polvo de abajo y su junquillo de latón */
function venCristalSK(vB, k) {
  const V = VEN_V_SK, VE = V.VENT, mx = x => vB ? -x : x, z = vB ? V.ZB - V.ZF + .4 : V.ZF - .4, a0 = V.CRISTAL, a1 = VE.y1;
  const P = poly3([[mx(VE.x0), -a1, z], [mx(VE.x1), -a1, z], [mx(VE.x1), -a0, z], [mx(VE.x0), -a0, z]]); if (!P) return;
  ctx.save(); ctx.fillStyle = 'rgba(190,214,226,.07)'; ctx.fill(P); ctx.clip(P); const s = PS(z), p = PJ(mx(VE.x0), -a1, z), q = PJ(mx(VE.x1), -a0, z);
  ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(220,236,255,.07)'; for (const [u, w] of [[.18, 16], [.36, 6], [.74, 10]]) { const x = lerp(p[0], q[0], u); ctx.beginPath(); ctx.moveTo(x, p[1]); ctx.lineTo(x + w * s, p[1]); ctx.lineTo(x + w * s - 30 * s, q[1]); ctx.lineTo(x - 30 * s, q[1]); ctx.closePath(); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over'; const g = ctx.createLinearGradient(0, q[1], 0, q[1] - 14 * s); g.addColorStop(0, 'rgba(196,188,192,.34)'); g.addColorStop(1, 'rgba(196,188,192,0)'); ctx.fillStyle = g; ctx.fillRect(Math.min(p[0], q[0]), q[1] - 14 * s, Math.abs(q[0] - p[0]), 14 * s);
  ctx.restore(); const b0 = PJ(mx(VE.x0), -a0, z), b1 = PJ(mx(VE.x1), -a0 + 1.2, z); ctx.fillStyle = 'rgb(150,120,64)'; ctx.fillRect(Math.min(b0[0], b1[0]), b0[1], Math.abs(b1[0] - b0[0]), Math.max(.8 / U, b1[1] - b0[1]));
}
/* la persiana: enrollada arriba (pers 1) o bajando delante del hueco (pers < 1) */
function venPersianaSK(A, pers) {
  const V = VEN_V_SK, PE = V.PERSIANA, VE = V.VENT, z = V.ZF - PE.vuela, zf = V.ZF - .3;
  if (pers < .995) { const a = lerp(VE.y0, VE.y1, pers); vplane(A.lamas, [VE.x0, zf], [VE.x1, zf], -VE.y1, -a, { v0: 1 - (VE.y1 - a) / (VE.y1 - VE.y0) }); }
  if (CAM.y > -PE.y0) decPolySK([[PE.x0, -PE.y0, z], [PE.x1, -PE.y0, z], [PE.x1, -PE.y0, V.ZF], [PE.x0, -PE.y0, V.ZF]], 'rgb(30,32,36)');
  else decPolySK([[PE.x0, -PE.y1, z], [PE.x1, -PE.y1, z], [PE.x1, -PE.y1, V.ZF], [PE.x0, -PE.y1, V.ZF]], 'rgb(96,100,104)');
  vplane(A.persiana, [PE.x0, z], [PE.x1, z], -PE.y1, -PE.y0);
}
/* la luz de la ventanilla en el suelo de la nave: la forma del hueco proyectada desde la bombilla (la parte de encima del canto del mostrador) */
function venCharcoVentanaSK(k, pers) {
  if (k * pers < .02) return; const V = VEN_V_SK, VE = V.VENT, Mo = V.MOST, [bx, ba, bz] = V.BOMBILLA;
  const yc = ba - (ba - Mo.alto) * (bz - V.ZF) / (bz - Mo.z0), ya = Math.max(yc, VE.y0), yb = lerp(VE.y0, VE.y1, pers);
  if (yb <= ya) return; const hit = (x, a) => { const f = ba / (ba - a), z = bz + (V.ZF - bz) * f; return [bx + (x - bx) * f, 0, z]; };
  const P = [hit(VE.x0, yb), hit(VE.x1, yb), hit(VE.x1, ya), hit(VE.x0, ya)], Q = poly3(P); if (!Q) return;
  const n = PJ(bx, 0, P[2][2]), f = PJ(bx, 0, P[0][2]); ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, n[1], 0, f[1]);
  g.addColorStop(0, `rgba(255,196,124,${.3 * k * pers})`); g.addColorStop(.55, `rgba(255,190,120,${.13 * k * pers})`); g.addColorStop(1, 'rgba(255,186,120,0)'); ctx.fillStyle = g; ctx.fill(Q);
  /* el travesaño del cristal, en sombra */ const s0 = hit(VE.x0, V.CRISTAL + 1.2), s1 = hit(VE.x1, V.CRISTAL + 1.2), s2 = hit(VE.x1, V.CRISTAL), s3 = hit(VE.x0, V.CRISTAL); if (V.CRISTAL > ya && V.CRISTAL < yb) { const S = poly3([s0, s1, s2, s3]); if (S) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(120,110,120,.5)'; ctx.fill(S); } }
  ctx.restore();
}

/* =====================================================================
   2 · EL PASILLO DE LOS FRASCOS, ENCENDIÉNDOSE (venPasilloSK)
   El pasillo cálido y violeta del capítulo 5 (almacenSK, con polvo y sus lámparas de campana cada 540 desde z 270; niebla al fondo), con LOS ONCE
   RECIPIENTES DE SKI EN FILA, UNO POR TRAMO, en la balda de la DERECHA a 110 de alto (la cara de SKI): el i (0…10) en x 188, z = 850 + 180·i,
   en el orden de la factura (facturaSK(): 1 «Costado dcho.», 2 «Pierna izq. (parcial)», 3 «Antebrazo izq.», 4 «Hombro izq.», 5 la caja de «Índice
   dcho.», 6 «Mano dcha.», 7 «Pie izq.», 8 «Hombro dcho.», 9 «Antebrazo dcho.», 10 «Pierna dcha.») y el 11, «Oreja izq.» (desde SKVER.etiqueta).
   Cada uno lleva su etiqueta por delante (el texto de facturaSK, y debajo el mundo, con un dibujito de su color). ENCENDIDO, se le ve la luz de su
   mundo desde dentro y la echa en la balda, la pared y lo que tenga delante: Hvítmark, azul de hielo; las setas, verde y violeta; las dunas, ámbar;
   Bajamar, turquesa; el almacén, cálido de lámpara; la Casa, rosa de papel pintado; la Fragua, rojo de fuego; la oreja, rosa pálido.
   o: { encendidos (número 0…11: los n primeros encendidos, la parte decimal es el siguiente encendiéndose; o una lista de 11 valores 0…1,5; de serie
        venEncendidosSK(t), que sale de facturaSK()[i].t2 y SKVER.etiqueta, con su destello al encenderse), brillo (1), oreja (true/false: el 11 en
        su sitio; de serie, si ya está encendido), sinEtiqueta ([i…] o (i) → bool: no pinto esa etiqueta, la pinta K8 girada), lamparas (0…1: las
        lámparas del pasillo; 1), niebla (1), polvo (1), fondo (true: el muro del fondo y el espejo, ver venFondoSK), items, post, tono }
   D: el de almacenSK, más { frascos [11] [x, alto, z] (el pie de cada recipiente), tapas [11] [x, alto, z] (lo más alto), etiquetas [11] [x, alto, z]
        (el centro de la etiqueta; mide 30 × 12), colores [11] [r, g, b], encendidos [11] 0…1,5, delante(i) → [x, z] (SKI delante del frasco i, de cara
        a él: dir 1), pliego(i) → [x, z] (Pliego, en la factura, leyendo la línea i), factura [[x, z]…] (el camino de la factura por el suelo, de
        z −300 a 4200: alfombra de 38 de ancho), facturaLinea(i) → [x, z] (dónde cae en el suelo la línea i: delante de su frasco), sitios {ski,
        pliego, brusca, pelusas [[x, z]…]} }
   ===================================================================== */
const VEN_P_SK = { X: 188, ALTO: 110, Z0: 850, PASO: 180, N: 11, ANCHO_FACTURA: 38,
  TIPOS: ['ancho', 'alto', 'med', 'med', 'caja', 'med', 'med', 'med', 'med', 'alto', 'peq'],
  ETIQ: ['Costado dcho.', 'Pierna izq. (parcial)', 'Antebrazo izq.', 'Hombro izq.', 'Índice dcho.', 'Mano dcha.', 'Pie izq.', 'Hombro dcho.', 'Antebrazo dcho.', 'Pierna dcha.', 'Oreja izq.'],
  MUNDO: ['Hvítmark', 'Hvítmark', 'Hvítmark', 'Las setas', 'Las dunas', 'Las dunas', 'Bajamar', 'Este almacén', 'La Casa', 'La Fragua', 'Este almacén'],
  CAP: [1, 1, 1, 2, 3, 3, 4, 5, 6, 7, 8],
  COL: { 1: [150, 206, 255], 2: [130, 236, 150], 3: [255, 178, 76], 4: [60, 226, 210], 5: [255, 206, 140], 6: [255, 150, 196], 7: [255, 86, 40], 8: [255, 190, 196] },
  COL2: { 2: [196, 120, 255] },
  TAM: { peq: [22, 28], med: [28, 44], alto: [30, 58], ancho: [38, 46], caja: [26, 18] } };
/* los encendidos en cada instante, de los tiempos del capítulo: 0 apagado, 1 encendido, y un destello (hasta 1,6) al encenderse */
function venEncendidosSK(t) {
  const L = typeof facturaSK === 'function' && typeof SKCOT !== 'undefined' ? facturaSK() : null, r = new Array(11).fill(0), dest = a => a < 0 ? 0 : (a < .12 ? a / .12 : 1) * (1 + .6 * Math.exp(-a * 3.2));
  if (L) L.forEach((l, i) => { if (i < 10) r[i] = dest(t - l.t2); }); if (typeof SKVER !== 'undefined' && SKVER.etiqueta != null) r[10] = dest(t - SKVER.etiqueta); return r;
}
function venColorSK(i, t = 0) { const P = VEN_P_SK, c = P.COL[P.CAP[i]], c2 = P.COL2[P.CAP[i]]; return c2 ? mixc(c, c2, .5 + .5 * Math.sin(t * .9 + i)) : c; }
/* un recipiente: cristal, tapa de corcho y lo de dentro (éter negro con reflejo morado y una forma oscura, sin detalle); la caja de cartón para el índice.
   Devuelve { S (sprite a 1,3 cm por píxel, base en el pie), G (la máscara de lo de dentro, blanca: se tiñe y se suma para encenderlo), w, h (cm) } */
function venFrascoPintaSK(tipo) {
  const key = 'fr' + tipo; if (VEN_SK[key]) return VEN_SK[key]; const [w, h] = VEN_P_SK.TAM[tipo], cx = (w - 1) / 2;
  if (tipo === 'caja') { const c = decPixSK(w, h, (x, y) => { if (y < 3) { const sk = 3 - y; if (x < sk || x > w - 1) return null; return x > w - 6 ? [150, 110, 70] : [196, 156, 104]; } if (x > w - 6) return (y % 5 === 0 ? [120, 86, 56] : [140, 102, 64]);
      return Math.abs(x - 9) < 1.5 && y < 7 ? [214, 200, 160] : decRampaSK([[150, 110, 70], [178, 136, 88], [200, 160, 108]], .5 + N2(x * .4, y * .4) * .3 - y * .02, x, y); });
    const g = decPixSK(w, h, (x, y) => (y === 3 && x < w - 5) || (x === w - 6 && y > 2) || (y < 3 && x === 3 - y) ? [255, 255, 255, 230] : null);
    return (VEN_SK[key] = { S: decSprSK(c, 1.3, .5), G: g, w: w * 1.3, h: h * 1.3 }); }
  const cuello = Math.round(h * .16), tapa = 4, nivel = Math.round(h * .3), forma = (x, y) => { const u = (x - cx) / (w * .5), v = (y - h * .62) / (h * .3); return u * u * 1.5 + v * v < .55 + .12 * Math.sin(y * .35 + x * .2); };
  const dentro = (x, y) => { const hom = y < cuello + tapa + 4 ? 1 - Math.pow((cuello + tapa + 4 - y) / 6, 2) * .45 : 1; return Math.abs((x - cx) / (w * .5 - .5)) <= hom && y >= tapa && y < h - 1; };
  const c = decPixSK(w, h, (x, y) => { if (y < 2) return Math.abs(x - cx) < w * .32 ? (y === 0 ? [150, 110, 72] : [104, 74, 48]) : null; if (y < tapa) return Math.abs(x - cx) < w * .27 ? [186, 196, 192] : null;
    if (!dentro(x, y) && y < h - 1) return null; const borde = !dentro(x - 1, y) || !dentro(x + 1, y) || y === h - 1; if (borde) return [150, 182, 178];
    if (x - cx < -w * .26 && y > cuello + tapa && y < h - 4) return [214, 236, 234];
    if (y < tapa + nivel * .4) return [62, 74, 80]; if (forma(x, y)) return decRampaSK([[6, 4, 10], [14, 8, 22]], .5 + N2(x * .4, y * .3) * .4, x, y);
    return decRampaSK([[14, 8, 24], [30, 16, 52], [58, 34, 96], [120, 80, 180]], .32 + N2(x * .3, y * .2) * .26 - (x - cx) / w * .3 + (y === Math.round(tapa + nivel * .4) ? .5 : 0), x, y); });
  const g = decPixSK(w, h, (x, y) => { if (!dentro(x, y) || y < tapa + nivel * .4) return null; const d = Math.hypot((x - cx) / (w * .5), (y - h * .6) / (h * .45)); return [255, 255, 255, Math.round(255 * clamp(1 - d * .75) * (forma(x, y) ? .35 : 1))]; });
  return (VEN_SK[key] = { S: decSprSK(c, 1.3, .5), G: g, w: w * 1.3, h: h * 1.3 });
}
/* la máscara teñida de un color (horneada por color; los colores de las setas se cuantizan) */
function venTinteSK(G, col, key) { const k = key + col.map(v => Math.round(v / 24)).join(','); return VEN_SK[k] || (VEN_SK[k] = decLienzoSK(G.width, G.height, g => { g.drawImage(G, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssc(col); g.fillRect(0, 0, G.width, G.height); })); }
/* el dibujito del mundo en la etiqueta, a pantalla (px, py: su centro; s: px por cm) */
function venIconoSK(cap, px, py, s, col) {
  const q = Math.max(.5 / U, s * .9), F = (x, y, w = 1, h = 1) => ctx.fillRect(px + x * q, py + y * q, w * q, h * q); ctx.fillStyle = cssc(mixc(col, [40, 30, 30], .35));
  if (cap === 1) { F(-2, 0, 5); F(0, -2, 1, 5); F(-1, -1); F(1, 1); F(1, -1); F(-1, 1); }                                   /* un copo */
  else if (cap === 2) { F(-2, -1, 5, 2); F(0, 1, 1, 2); ctx.fillStyle = 'rgb(240,240,240)'; F(-1, -1); F(1, -1); }            /* una seta */
  else if (cap === 3) { F(-3, 1, 7); F(-2, 0, 4); F(1, -3, 2, 2); }                                                          /* una duna y el sol */
  else if (cap === 4) { F(-3, 0, 2); F(-1, -1, 2); F(1, 0, 2); F(3, -1, 1); F(-3, 2, 7); }                                     /* una ola */
  else if (cap === 5 || cap === 8) { F(-2, 0, 5, 1); F(-1, -1, 3, 1); F(0, -3, 1, 2); F(0, 1); }                              /* una lámpara de campana */
  else if (cap === 6) { F(0, -2); F(-1, -1, 3); F(0, 0); F(-2, 2); F(2, 2); F(0, 2); }                                         /* la flor del papel pintado */
  else if (cap === 7) { F(-2, -2, 4, 2); F(0, 0, 1, 3); }                                                                    /* un martillo */
}
function venPasilloSK(put_, t, o = {}) {
  const P = VEN_P_SK, N = P.N, enc0 = o.encendidos ?? venEncendidosSK(t), br = o.brillo ?? 1, fondo = o.fondo ? venFondoGeoSK(o) : null;
  const encI = Array.from({ length: N }, (_, i) => Array.isArray(enc0) ? clamp(enc0[i] || 0, 0, 1.6) : clamp(enc0 - i, 0, 1)), oreja = o.oreja ?? encI[10] > 0;
  const sinE = Array.isArray(o.sinEtiqueta) ? (i => o.sinEtiqueta.includes(i)) : typeof o.sinEtiqueta === 'function' ? o.sinEtiqueta : () => false;
  const zf = i => P.Z0 + P.PASO * i, alturaFr = i => venFrascoPintaSK(P.TIPOS[i]).h, cols = Array.from({ length: N }, (_, i) => venColorSK(i, t));
  const fac = [], zFac = fondo && fondo.e ? fondo.e.z - 60 : 4200; for (let z = -300; z <= zFac; z += 60) fac.push([-8 + 14 * Math.sin(z * .0021 + .6) + 6 * Math.sin(z * .0057), z]);
  /* las lámparas que quedan detrás del muro del fondo no se apuntan (sus brillos y sus conos saldrían por delante del muro) */
  const fuera = new Set(); if (fondo) for (let z = 270; z < CAM.z + 3400; z += 540) if (z > VEN_F_SK.LUZ_HASTA) fuera.add(z);
  /* y los cantos de las baldas, que almacenSK tira de una vez hasta CAM.z + 6400 (se pintan casi al final), no pasan por delante del muro */
  const zCantos = Math.max(CAM.z + 40, 0) + 2, sinMuro = f => () => { const R = new Path2D(); R.rect(-SW, -1000, SW * 2, 2000); const M = poly3([[-270, -700, fondo.Z], [270, -700, fondo.Z], [270, 0, fondo.Z], [-270, 0, fondo.Z]]); if (M) R.addPath(M);
    ctx.save(); ctx.clip(R, 'evenodd'); f(); ctx.restore(); };
  const putF = fondo ? (z, f) => { if (fuera.has(z)) return; put_(z, z === zCantos ? sinMuro(f) : f); } : put_;
  const mio = (p2, tt, D) => {
    for (let i = 0; i < N; i++) { if (i === 10 && !oreja) continue; const tipo = P.TIPOS[i], F = venFrascoPintaSK(tipo), x = P.X, z = zf(i), y = -P.ALTO, k = encI[i] * br, col = cols[i];
      if (fondo && z > fondo.Z - 20) continue;
      p2(z - 3, () => { if (z - CAM.z < 15) return; const s = PS(z); if (k > .01) decCharcoSK(x - 24, y, z, 60, col, .32 * Math.min(1, k)); decBillSK(F.S, x, y, z);
        if (k > .01) { const p = PJ(x, y, z), T = venTinteSK(F.G, col, 'g' + tipo), T2 = venTinteSK(F.G, mixc(col, [255, 255, 255], .45), 'g' + tipo); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = false;
          ctx.globalAlpha = clamp(k); ctx.drawImage(T, p[0] - F.w / 2 * s, p[1] - F.h * s, F.w * s, F.h * s); ctx.globalAlpha = clamp(k * .6); ctx.drawImage(T2, p[0] - F.w / 2 * s, p[1] - F.h * s, F.w * s, F.h * s); if (tipo !== 'caja') { for (let q = 0; q < 7; q++) { const h = qq => hsh(q + i * 17, qq), an = tt * (.6 + h(1)) + h(2) * TAU, r = F.w * .22 * h(3), pp = PJ(x + Math.cos(an) * r, y - F.h * (.25 + .45 * h(4)) + Math.sin(tt * 1.7 + q) * 2, z - 1);
            ctx.fillStyle = cssc(mixc(col, [255, 255, 255], .5), .5 * clamp(k) * (.5 + .5 * Math.sin(tt * 2.3 + q))); ctx.fillRect(pp[0], pp[1], Math.max(1 / U, 1.3 * s), Math.max(1 / U, 1.3 * s)); } } ctx.restore();
          /* el brillo: pequeño y de su color (los diez juntos al fondo del pasillo no deben quemarse en blanco), más flojo cuanto más lejos */
          const c = PJ(x, y - F.h * .55, z), cs = col.join(','), kd = Math.min(1.4, k) * clamp(1.25 - (z - CAM.z) / 1800, .45, 1); LGT(c[0], c[1], 115 * s, cs, .42 * kd); LGT(c[0], c[1], 32 * s, cs, .34 * kd); if (k > 1) LGF(c[0], c[1], 50 * s, cs, .45 * (k - 1)); }
        /* la etiqueta, por delante */
        if (!sinE(i)) { const ya = y + (tipo === 'caja' ? -F.h * .5 : -F.h * .5), wl = 30; almEtiquetaSK(P.ETIQ[i], x - 1, ya, z - 1, wl, { alto: 12, sub: P.MUNDO[i], rot: (hsh(i, 2) - .5) * .06 });
          const pe = PJ(x - 1 - wl * .36, ya + 3.2, z - 1); if (s * wl > 24) venIconoSK(P.CAP[i], pe[0], pe[1], s * .9, P.COL[P.CAP[i]]); } }); }
    /* lo que da D */
    const luz0 = D.luz;
    D.luz = (x, y, z) => { let L = luz0(x, y, z), k = L.k * (o.fondo ? .6 : 1), col = L.col; for (let i = 0; i < N; i++) { if (encI[i] <= .01 || (i === 10 && !oreja)) continue; const kk = Math.min(1, encI[i] * br) * .85 * Math.exp(-Math.pow(Math.hypot(x - P.X, (y + P.ALTO + 30) * .6, z - zf(i)) / 140, 2)); if (kk > k) { k = kk; col = cols[i]; } } return { k, col }; };
    D.luzSK = (x, y, z) => { const L = D.luz(x, y ?? -80, z); return L && L.k > .02 ? { col: L.col, a: Math.min(.6, L.k * .55), modo: 'screen' } : undefined; };
    D.opcSK = (x, z, ex) => { const L = D.luz(x, -80, z); return { y: 0, luz: clamp((o.fondo ? .32 : .48) + L.k * .6), borde: { col: mixc(L.col, [255, 255, 255], .3), a: .3 + L.k * .4, lado: 'arriba' }, sombraCol: '4,3,6', sombraA: .5, ...ex }; };
    D.altoSK = () => 0;
    Object.assign(D, { frascos: Array.from({ length: N }, (_, i) => [P.X, P.ALTO, zf(i)]), tapas: Array.from({ length: N }, (_, i) => [P.X, P.ALTO + alturaFr(i), zf(i)]),
      etiquetas: Array.from({ length: N }, (_, i) => [P.X - 1, P.ALTO + alturaFr(i) * .5, zf(i) - 1]), colores: cols, encendidos: encI,
      delante: i => [118, zf(i) - 14], pliego: i => [fac[Math.round((zf(i) - 80 + 300) / 60)][0] - 10, zf(i) - 80], factura: fac, facturaAncho: P.ANCHO_FACTURA,
      facturaLinea: i => [fac[Math.round((zf(i) + 300) / 60)][0], zf(i) - 10],
      sitios: { ski: [118, zf(0) - 14], pliego: [-20, zf(0) - 90], brusca: [-90, zf(0) - 260], pelusas: [[-60, zf(0) - 330], [-30, zf(0) - 380], [-70, zf(0) - 430], [-40, zf(0) - 480], [-80, zf(0) - 530]] } });
    if (fondo) venFondoPonSK(p2, tt, D, fondo, o);
  };
  const q = { polvo: o.polvo ?? 1, luces: o.lamparas ?? (o.fondo ? .45 : 1), niebla: o.niebla ?? 1, post: o.post, tono: o.tono, grado: o.grado };
  if (o.items) return almacenSK(putF, t, { ...q, items: (p2, tt, D) => { mio(p2, tt, D); o.items(p2, tt, D); } });
  const D = almacenSK(putF, t, q); mio(put_, t, D); return D;
}

/* =====================================================================
   3 · EL FONDO DEL PASILLO Y EL ESPEJO (venFondoSK, venEspejoSK)
   venFondoSK(put_, t, o) es el pasillo de venPasilloSK que se acaba: un muro de tablas viejas en z 3150, en penumbra (la negrura del almacén de pie,
   las lámparas casi apagadas: la luz es la de los frascos), y el espejo de pie tapado con una sábana, de cara a los frascos (mirando a −z).
   El espejo (venEspejoSK; o.espejo: {x, z} o false; de serie en (−20, 2980), delante del muro): marco de madera de 78 × 206 sobre un pie con
   ruedas; la luna, de 64 × 176 (de 24 a 200 de alto). La sábana lo tapa todo y cae hasta el suelo. o.sabana 0…1: resbala por la esquina de
   arriba a la derecha (desde donde la mira la cámara); el trozo de luna que queda al aire es el triángulo de arriba a la izquierda (a 1: baja un
   80 % por la izquierda y un 36 % por la derecha). EN ESE TROZO SE REFLEJAN LOS ONCE FRASCOS, PEQUEÑOS Y LEJOS, COLOCADOS POR ORDEN DE ARRIBA
   ABAJO, CASI CON LA FORMA DE ALGUIEN: la oreja arriba (donde iría la cabeza no hay nada); los dos hombros; los antebrazos y el costado; la mano y
   la caja del índice; las dos piernas; el pie. Cada uno en su balda (seis rayas de balda y dos largueros, muy tenues): se lee como una estantería
   y como una figura. o.reflejo 0…1: cuánto se ven (aparecen de arriba abajo); cada uno con la luz de su mundo si está encendido.
   o: los de venPasilloSK (encendidos, brillo…) más { espejo ({x, z, sabana, reflejo} o false), sabana, reflejo, lamparas (de serie .25), items, post }
   D: el de venPasilloSK, más { espejo {x, z, ancho, alto, luna [x0, a0, x1, a1], empuje [x, z] (donde lo empuja la Recolectora: detrás, a la
        cámara), figura [11] [x, alto, z] (dónde se ve cada frasco en la luna), expuesto (0…1)}, muro (z), sitios.empuja [x, z] }
   venEspejoSK(put_, t, x, z, o) pinta solo el espejo (para moverlo mientras lo empujan): o.sabana, o.reflejo, o.encendidos, o.luz (0…1), o.zPut.
   ===================================================================== */
const VEN_F_SK = { Z: 3150, ESPEJO: [-20, 2980], LUZ_HASTA: 2400, MARCO: { ancho: 78, alto: 206, luna: [-32, 24, 32, 200], pie: 18 },
  /* la figura, en la luna: [frasco, du (× alto de la figura; + a la derecha de quien mira, que es la izquierda de la figura), balda (0…5)] */
  FIGURA: [[10, .075, 0], [3, .12, 1], [7, -.12, 1], [2, .17, 2], [0, -.05, 2], [8, -.17, 2], [5, -.19, 3], [4, -.13, 3], [1, .06, 4], [9, -.06, 4], [6, .075, 5]],
  BALDAS: [.13, .3, .47, .63, .88, 1] };
function venFondoGeoSK(o) { const F = VEN_F_SK, e = o.espejo === false ? null : { x: (o.espejo && o.espejo.x) ?? F.ESPEJO[0], z: (o.espejo && o.espejo.z) ?? F.ESPEJO[1], sabana: (o.espejo && o.espejo.sabana) ?? o.sabana ?? 0, reflejo: (o.espejo && o.espejo.reflejo) ?? o.reflejo ?? 0 }; return { Z: F.Z, e }; }
function venFondoPintaSK() {
  if (VEN_SK.fondo) return VEN_SK.fondo; const M = almRampaSK('pino');
  const muro = decPixSK(270, 350, (x, y) => { const X = -270 + x * 2 + 1, Y = 700 - y * 2 - 1, tb = Math.floor((X + 400) / 24), u = ((X + 400) % 24);
    let c = decRampaSK(M, .26 + hsh(tb, 5) * .08 + N2(X * .2, Y * .015 + tb) * .07 - (u < 1.5 ? .16 : 0) - (Y < 10 ? .1 : 0), x, y); c = mixc(c, ALM_POLVO_SK, clamp(.12 + N2(X * .04, Y * .04) * .14));
    for (const sx of [-1, 1]) { const dx = 200 - sx * X, dy = 640 - Y; if (dx > 0 && dy > 0 && dx < 90 && dy < 90) { const r = Math.hypot(dx, dy), an = Math.atan2(dy, dx); if ((Math.abs((r % 16) - 8) < .7 || Math.abs(((an * 7 / PI) % 1 + 1) % 1 - .5) < .03) && r < 85) c = mixc(c, [210, 206, 214], .5); } }
    return mixc(c, [4, 3, 6], clamp((Y - 260) / 380) * .9); });
  /* la sábana: tela vieja con pliegues verticales y polvo (1 cm por píxel, 100 × 230) */
  const tela = decPixSK(100, 230, (x, y) => { const v = .5 + .22 * Math.sin(x * .41 + Math.sin(y * .02) * 2) + .12 * Math.sin(x * 1.3 + y * .01) + N2(x * .1, y * .05) * .1 - y / 230 * .1;
    return mixc(mixc([120, 114, 104], [206, 200, 186], clamp(v)), ALM_POLVO_SK, .15 + N2(x * .05, y * .05) * .1); });
  return (VEN_SK.fondo = { muro: decTexSK(muro, 2), tela });
}
/* la figura de la luna en coordenadas de la luna (u 0…1 de izquierda a derecha, v 0…1 de arriba abajo): dónde va cada frasco y cuánto mide */
function venFiguraSK() { const F = VEN_F_SK, fh = .5, v0 = .05, uc = .3; return F.FIGURA.map(([i, du, b]) => ({ i, u: uc + du * fh * (176 / 64), v: v0 + F.BALDAS[b] * fh, b })); }
function venEspejoSK(put_, t, x, z, o = {}) {
  const F = VEN_F_SK, Mq = F.MARCO, A = venFondoPintaSK(), sab = clamp(o.sabana ?? 0), refl = clamp(o.reflejo ?? 0), luzK = clamp(o.luz ?? .55), enc = o.encendidos ?? venEncendidosSK(t);
  const encI = Array.from({ length: 11 }, (_, i) => Array.isArray(enc) ? clamp(enc[i] || 0, 0, 1.3) : clamp(enc - i, 0, 1));
  const [lx0, la0, lx1, la1] = Mq.luna, dl = .8 * sab, dr = .36 * sab;
  const f = () => { if (z - CAM.z < 20) return; const s = PS(z), Pp = (xx, a) => PJ(x + xx, -a, z), osc = cssc([4, 3, 8], 1 - luzK);
    ctx.save(); ctx.imageSmoothingEnabled = false;
    /* el pie con sus ruedas y el marco */
    const w2 = Mq.ancho / 2; for (const sx of [-1, 1]) { const a = Pp(sx * (w2 - 6), Mq.pie + 2), b = Pp(sx * (w2 + 8), 0); ctx.fillStyle = 'rgb(46,30,20)'; ctx.beginPath(); ctx.moveTo(a[0] - 3 * s, a[1]); ctx.lineTo(a[0] + 3 * s, a[1]); ctx.lineTo(b[0] + 2 * s, b[1] - 3 * s); ctx.lineTo(b[0] - 2 * s, b[1] - 3 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgb(20,16,14)'; ctx.beginPath(); ctx.arc(b[0], b[1] - 2 * s, 2.4 * s, 0, TAU); ctx.fill(); }
    const m0 = Pp(-w2, Mq.alto), m1 = Pp(w2, Mq.pie); ctx.fillStyle = 'rgb(70,46,30)'; ctx.fillRect(m0[0], m0[1], m1[0] - m0[0], m1[1] - m0[1]); ctx.fillStyle = 'rgb(110,76,48)'; ctx.fillRect(m0[0], m0[1], m1[0] - m0[0], 1.6 * s); ctx.fillRect(m0[0], m0[1], 1.6 * s, m1[1] - m0[1]);
    ctx.fillStyle = 'rgb(36,24,16)'; ctx.fillRect(m1[0] - 1.8 * s, m0[1], 1.8 * s, m1[1] - m0[1]);
    /* la luna: oscura, con un brillo frío; en el trozo al aire, el reflejo */
    const q0 = Pp(lx0, la1), q1 = Pp(lx1, la0), lw = q1[0] - q0[0], lh = q1[1] - q0[1], L = (u, v) => [q0[0] + u * lw, q0[1] + v * lh];
    const g0 = ctx.createLinearGradient(q0[0], q0[1], q1[0], q1[1]); g0.addColorStop(0, 'rgb(26,28,40)'); g0.addColorStop(.5, 'rgb(10,10,18)'); g0.addColorStop(1, 'rgb(16,16,26)'); ctx.fillStyle = g0; ctx.fillRect(q0[0], q0[1], lw, lh);
    if (sab > .005) { ctx.save(); ctx.beginPath(); const e = [L(0, 0), L(1, 0), L(1, dr), L(0, dl)]; e.forEach((p, n) => n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
      ctx.fillStyle = 'rgba(160,170,210,.06)'; ctx.fillRect(q0[0], q0[1], lw, lh);
      if (refl > .005) { const Fg = venFiguraSK(), fh = .5 * lh, kj = fh / 420;
        /* las rayas de balda y los largueros: una estantería que es también una figura */
        ctx.strokeStyle = `rgba(150,110,80,${.2 * refl})`; ctx.lineWidth = Math.max(.5 / U, .5 * s); for (const b of F.BALDAS) { const v = .05 + b * .5, a = L(.3 - .27, v), c = L(.3 + .27, v); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); }
        for (const du of [-.27, .27]) { const a = L(.3 + du, .02), c = L(.3 + du, .56); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); }
        for (const f2 of Fg) { const ap = clamp(refl * 1.6 - f2.v * 1.2); if (ap <= .01) continue; const Fr = venFrascoPintaSK(VEN_P_SK.TIPOS[f2.i]), p = L(f2.u, f2.v), sc = kj * lh / 176 * 176 / (Mq.luna[3] - Mq.luna[1]) * 1, ww = Fr.w * s * .16, hh = Fr.h * s * .16, k = Math.min(1, encI[f2.i]) * ap, col = venColorSK(f2.i, t);
          ctx.globalAlpha = ap * .8; ctx.drawImage(Fr.S.c, p[0] - ww / 2, p[1] - hh, ww, hh); ctx.globalAlpha = 1;
          if (k > .01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k * .9; ctx.drawImage(venTinteSK(Fr.G, mixc(col, [255, 255, 255], .2), 'g' + VEN_P_SK.TIPOS[f2.i]), p[0] - ww / 2, p[1] - hh, ww, hh); ctx.restore(); LGT(p[0], p[1] - hh / 2, 18 * s, col.join(','), .35 * k); } } }
      ctx.restore(); }
    /* la sábana: tapa el resto de la luna y el marco, y cae hasta el suelo, más ancha abajo; la esquina caída hace un pliegue */
    const Eb = Pp(-w2 - 10, 0), Ec = Pp(w2 + 12, 0), T1 = Pp(-w2 - 2, Mq.alto + 2), T2 = Pp(w2 + 2, Mq.alto + 2), eL = L(0, dl), eR = L(1, dr), aL = [m0[0] - 2 * s, eL[1]], aR = [m1[0] + 2 * s, eR[1]];
    const path = new Path2D(); if (sab > .005) { path.moveTo(aL[0], aL[1]); path.lineTo(eL[0], eL[1]); path.lineTo(eR[0], eR[1]); path.lineTo(aR[0], aR[1]); } else { path.moveTo(T1[0], T1[1] - 2 * s); path.quadraticCurveTo((T1[0] + T2[0]) / 2, T1[1] - 6 * s, T2[0], T2[1] - 2 * s); }
    path.lineTo(Ec[0], Ec[1]); for (let k = 8; k >= 0; k--) { const u = k / 8, xx = lerp(Eb[0], Ec[0], u), yy = Eb[1] + Math.sin(u * 13) * 1.6 * s; path.lineTo(xx, yy); } path.closePath();
    ctx.save(); ctx.clip(path); ctx.imageSmoothingEnabled = true; ctx.drawImage(A.tela, Eb[0], T1[1] - 8 * s, Ec[0] - Eb[0], Eb[1] - T1[1] + 8 * s);
    if (sab > .005) { const g = ctx.createLinearGradient(0, Math.min(eL[1], eR[1]), 0, Math.max(eL[1], eR[1]) + 24 * s); g.addColorStop(0, 'rgba(250,246,236,.25)'); g.addColorStop(.3, 'rgba(20,16,20,.45)'); g.addColorStop(1, 'rgba(20,16,20,0)'); ctx.fillStyle = g; ctx.fillRect(Eb[0], Math.min(eL[1], eR[1]), Ec[0] - Eb[0], Math.abs(eL[1] - eR[1]) + 24 * s); }
    ctx.fillStyle = osc; ctx.fillRect(Eb[0] - 20, T1[1] - 20, Ec[0] - Eb[0] + 40, Eb[1] - T1[1] + 40); ctx.restore();
    /* el borde de la sábana, que se lee contra la luna */ if (sab > .005) { ctx.strokeStyle = `rgba(230,224,210,${.3 + .4 * luzK})`; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.beginPath(); ctx.moveTo(aL[0], aL[1]); ctx.lineTo(eL[0], eL[1]); ctx.lineTo(eR[0], eR[1]); ctx.lineTo(aR[0], aR[1]); ctx.stroke(); }
    ctx.restore(); };
  if (put_) put_(o.zPut ?? z - 1, f); else f();
  const fig = venFiguraSK().map(f2 => [x + lerp(lx0, lx1, f2.u), lerp(la1, la0, f2.v), z - .5]);
  return { x, z, ancho: Mq.ancho, alto: Mq.alto, luna: [x + lx0, la0, x + lx1, la1], empuje: [x, z - 60], figura: fig, expuesto: sab };
}
function venFondoPonSK(p2, t, D, G, o) {
  const A = venFondoPintaSK(), Z = G.Z;
  /* el muro, y lo poco que alumbra */
  p2(Z + 1, () => { if (Z - CAM.z < 20) return; ctx.save(); ctx.imageSmoothingEnabled = false; vplane(A.muro, [-270, Z], [270, Z], -700, 0); ctx.restore(); });
  /* la penumbra: el suelo se apaga hacia el fondo (también los charcos de las lámparas que ya no se ven) y, detrás del espejo, velos negros */
  p2(Z + .5, () => { const z0 = Math.max(VEN_F_SK.LUZ_HASTA - 200, CAM.z + 40); if (z0 >= Z) return; const P = poly3([[-280, 0, Z], [280, 0, Z], [280, 0, z0], [-280, 0, z0]]); if (!P) return;
    const yn = PJ(0, 0, z0)[1], yf = PJ(0, 0, Z)[1], g = ctx.createLinearGradient(0, yn, 0, yf); g.addColorStop(0, 'rgba(6,4,8,0)'); g.addColorStop(.5, 'rgba(6,4,8,.75)'); g.addColorStop(1, 'rgba(6,4,8,.92)'); ctx.fillStyle = g; ctx.fill(P); });
  const zv = G.e ? G.e.z + 25 : VEN_F_SK.LUZ_HASTA; if (zv < Z - 20) almNieblaSK(p2, { z0: zv, z1: Z - 10, n: 2, col: [4, 3, 6], a: .75, suave: 40 });
  if (G.e) { const e = G.e, R = venEspejoSK(p2, t, e.x, e.z, { sabana: e.sabana, reflejo: e.reflejo, encendidos: D.encendidos, luz: .5 }); D.espejo = R; D.sitios.empuja = [e.x, e.z - 70]; }
  D.muro = Z;
}
function venFondoSK(put_, t, o = {}) { return venPasilloSK(put_, t, { ...o, fondo: true, espejo: o.espejo ?? {} }); }

/* =====================================================================
   LOS ENCUADRES · VEN_ENC_SK[sitio][plano] = [x, z, ps, yc, sy, cz, cy, tx] (como ALM_ENC_SK; venCamSK(e) o venCamSK(a, b, u))
     ventanilla (vista de fuera, coordenadas de la nave): general (el final del capítulo 7: la ventanilla encendida en el almacén oscuro, con o.nave 0),
       huelga (SKI sentado debajo de la ventanilla, Brusca y Pliego), dos (el dos planos a través del mostrador: SKI de espaldas a la izquierda y la
       Recolectora dentro), mostrador (SKI de pie ante el mostrador, de frente a la ventanilla), picado (el mostrador desde arriba: monedas, impreso,
       frasco), timbre (el corto del timbre), puerta (la puerta sin pomo y la ventanilla), cartel (PEDIDOS · ABIERTO y el papel del cristal)
     dentro (con o.vista 'dentro', coordenadas del contraplano): contra (SKI enmarcado por la ventanilla, desde detrás del mostrador), recolectora (por
       encima del hombro de la Recolectora)
     pasillo: general, diez (los diez encendidos hasta donde llega la luz: SKCOT.diez), entrada (el principio, con la factura entrando), frascos[i]
       (SKI delante del frasco i: el travelling del cotejo es venCamSK(frascos[i], frascos[i + 1], u)), etiquetas[i] (el corto de la etiqueta i)
     fondo: general (el pasillo hasta el espejo), empuja (la Recolectora lo lleva al fondo), espejo (el espejo tapado), reflejo (el trozo de luna)
   ===================================================================== */
const VEN_ENC_SK = {
  ventanilla: {
    general: venEncSK(420, 170, -520, 1010, 150, 1650, .78, 380, -60),
    huelga: venEncSK(1000, 110, 960, 1000, 104, 1600, 2.35, 0, 20),
    dos: venEncSK(1150, 130, 1280, 1010, 140, 1650, 2.9, 190, -40),
    mostrador: venEncSK(820, 125, 1130, 1000, 120, 1620, 2.4, 60, 30),
    picado: venEncSK(1010, 250, 1470, 1010, 96, 1640, 6.2, 0, 150),
    timbre: venEncSK(1030, 116, 1510, 1042, 100, 1630, 13, 0, 30),
    puerta: venEncSK(905, 120, 1060, 900, 118, 1650, 2.15, -40, 0),
    cartel: venEncSK(1004, 175, 1330, 1004, 190, 1650, 5.2, 0, 0) },
  dentro: {
    contra: venEncSK(-990, 132, -330, -1010, 146, -90, 5.6, 0, -10),
    recolectora: venEncSK(-950, 190, -340, -1010, 130, -10, 3.4, -60, 40) },
  pasillo: {
    general: venEncSK(-40, 140, 120, 30, 120, 1500, 1.05, 60, -30),
    diez: venEncSK(70, 112, 560, 188, 130, 1900, .82, 170, 0),
    entrada: venEncSK(0, 150, -300, 0, 60, 700, 1.4, 0, 120),
    frascos: Array.from({ length: 11 }, (_, i) => venEncSK(-150, 122, 850 + 180 * i - 250, 160, 112, 850 + 180 * i, 2.55, 300, -10)),
    etiquetas: Array.from({ length: 11 }, (_, i) => venEncSK(40, 132, 850 + 180 * i - 70, 187, 110 + VEN_P_SK.TAM[VEN_P_SK.TIPOS[i]][1] * 1.3 * .5, 850 + 180 * i - 1, 15, 0, 0)) },
  fondo: {
    general: venEncSK(-30, 150, 1650, 0, 110, 2980, 1.2, 40, -30),
    empuja: venEncSK(-120, 140, 1500, 0, 120, 2400, 1.3, 80, -20),
    espejo: venEncSK(-30, 128, 2620, -20, 112, 2980, 3.2, 0, 0),
    reflejo: venEncSK(-36, 160, 2780, -30, 160, 2979, 8.5, 0, 30) },
};

/* =====================================================================
   BANCO DE PRUEBAS (cap8/pruebas/ventanilla.js): venPruebaSK(sitio, t, o). sitio: 'ventanilla' | 'dentro' | 'pasillo' | 'fondo'.
   o.plano (nombre del encuadre, o el encuadre), o.plano2 + o.u, o.frasco / o.frasco2 (para frascos/etiquetas: el índice), o.ski / o.brusca / o.pliego /
   o.recolectora: [[x, z, opciones]…], o.marcas (los sitios), y las del decorado
   ===================================================================== */
function venPruebaSK(sitio, t, o = {}) {
  const E = VEN_ENC_SK[sitio] || {}, enc = (p, i) => Array.isArray(p) && typeof p[0] === 'number' ? p : (Array.isArray(E[p]) && typeof E[p][0] !== 'number' ? E[p][i ?? 0] : E[p]);
  const pl = enc(o.plano, o.frasco) || Object.values(E)[0]; camSet(o.plano2 ? venCamSK(pl, enc(o.plano2, o.frasco2 ?? o.frasco), o.u ?? .5) : venCamSK(pl));
  const fn = { ventanilla: venVentanillaSK, dentro: venVentanillaSK, pasillo: venPasilloSK, fondo: venFondoSK }[sitio]; if (!fn) return;
  const q = { ...o }; if (sitio === 'dentro') q.vista = 'dentro';
  fn(put, t, { ...q, items: (put_, tt, D) => {
    for (const [x, z, so = {}] of o.ski || []) if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(tt) : {}), ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [x, z, so = {}] of o.brusca || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [x, z, so = {}] of o.pliego || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'pliego', x, z, { ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [x, z, so = {}] of o.recolectora || []) if (typeof recolectoraSK === 'function') recolectoraSK(D.putDentro ? D.putDentro(put_) : put_, tt, x, z, { ...(D.opcSK ? D.opcSK(x, z) : {}), k: .6, chistera: false, ...so });
    if (o.huecos && typeof huecoSK === 'function' && D.nichos) D.nichos.forEach((p, i) => { if (i < 9) huecoSK(put_, tt, i, p[0], p[2], { y: p[1], dir: 1 }); });
    if (o.marcas) put_(CAM.z + 20, () => { ctx.save(); ctx.font = '700 15px monospace'; ctx.textAlign = 'center'; const mk_ = (p, s, c) => { if (!p || p[2] - CAM.z < 30) return; const q2 = PJ(p[0], -p[1], p[2]); ctx.fillStyle = c; ctx.fillRect(q2[0] - 3, q2[1] - 3, 6, 6); ctx.fillText(s, q2[0], q2[1] - 8); };
      const S = D.sitios || {}; for (const k in S) { const v = S[k]; if (Array.isArray(v) && typeof v[0] === 'number') mk_([v[0], 0, v[1]], k, '#fff'); else if (Array.isArray(v)) v.forEach((p, i) => mk_([p[0], 0, p[1]], k[0] + i, '#aaf')); else if (v) for (const k2 in v) mk_([v[k2][0], 0, v[k2][1]], k + '.' + k2, '#ff5'); }
      for (const k of ['timbre', 'papel', 'cartel', 'calendario', 'abaco', 'bombilla']) if (D[k]) mk_(D[k], k, '#f55');
      (D.bajos || []).forEach((p, i) => mk_(p, 'b' + i, '#f80')); (D.factura || []).forEach((p, i) => mk_(p.length === 3 ? p : [p[0], 0, p[1]], i % 4 ? '' : 'f' + i, '#8f8'));
      (D.etiquetas || []).forEach((p, i) => mk_(p, 'e' + i, '#5ff')); if (D.espejo) D.espejo.figura.forEach((p, i) => mk_(p, '', '#f5f')); ctx.restore(); }); } });
}
/* =====================================================================
   LA CARGA: solo en los capítulos 7 y 8 (en los demás, todo es perezoso y no se pinta nunca)
   ===================================================================== */
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Abriendo la ventanilla…', () => { if (!venEsCapSK()) return; venDespachoPintaSK(); }],
  ['Poniendo los frascos en fila…', () => { if (typeof SKCOT === 'undefined') return; for (const k in VEN_P_SK.TAM) venFrascoPintaSK(k); venFondoPintaSK(); }]);

/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · LA PASARELA, LA RUEDA, EL TUBO, LA COMPUERTA, EL LAGO DE LAVA Y LA CAÍDA · agente E6 · prefijo psr / PSR_
     psrPasarelaSK  la pasarela de hierro pegada a la compuerta de bronce, a 26 m sobre el lago de lava: la rueda (o.giro), el tubo de vidrio
                    con la lava subiendo por sus cinco marcas (o.lava), la escalera por donde sube la Compañía, el marco de la compuerta al rojo
                    (donde SKI apoya la pierna), la barandilla; o.alba 0…1 (noche de fuego → azul → el rayo rosa) y o.rota 0…1 (el tramo del
                    lado de Brann se parte, cede y cae: el hueco y el borde del que cuelga Brann)
     psrLagoSK      lo mismo con el lago en primer plano: para el picado sobre Brann colgando y el contrapicado desde la lava
     psrCaidaSK     la caída: el túnel de mundos de la serie, CALLADO (más lento, más oscuro, sin destellos), y «mucho rato» casi en negro
     psrLlegadaSK   la llegada al almacén y la ventanilla abierta (venVentanillaSK de ../src/32_ventanilla.js si existe; si no, un respaldo
                    sobre almNaveSK con la persiana subida, PEDIDOS · ABIERTO y el timbre en el mostrador)
   EL CONTRATO (el de la serie): camSet(psrCamSK(PSR_ENC_SK.pasarela.general)) → D = psrPasarelaSK(put, t, o) → personajes con
     skiSK(put, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), anim, dir }) → flush(); D.fin();   (o con o.items: (put_, t, D) => {…}).
   Coordenadas (cm): x a lo ancho, z hacia el fondo (la cámara mira a +z, hacia la compuerta), y del motor hacia abajo con la pasarela en 0;
     los «altos» que devuelve D (y o.y de skiSK / monstruoSK) van en cm HACIA ARRIBA. La lava está a 2600 por debajo (alto −2600).
   TODO es función de t; sin ctx.filter; lo pintado se pinta una vez en la carga (LOAD_SK: este archivo solo vive en cap7).
   Banco de pruebas: psrPruebaSK(sitio, t, o) · hoja: cap7/pruebas/pasarela.js → pruebas/out/hoja_pasarela.png
   ---------------------------------------------------------------------
   PLANTA (cm). Casa con el cráter de E5 (FRA_GEO_SK, 22_fragua.js). La compuerta es una presa en la pared del fondo del cráter: del lado de la
   ciudad baja 22 m hasta los yunques; del lado del lago (el de estos planos) baja hasta la lava. La pasarela va pegada a esa cara, con el piso
   10 cm por encima de la cresta, volada sobre el lago, a 26 m de la lava. La cámara mira a +z, desde el lago hacia la compuerta y la ciudad.
   DEL MAPA DE E5 A ESTE (y vuelta): x = 300 − x_mapa · z = 12100 − z_mapa · alto = −1510 − y_mapa (y_mapa = −1510 − alto). psrMapaSK(x, alto, z).
     (Mirando desde el lago, la x del mapa va al revés: la rueda de E5 en x 300 es aquí x 0; su tubo en x 520 es aquí x −220.)
     LA COMPUERTA: la cara del lago en z 1000 (z_mapa 11100), de x −2200 a 2800 (x_mapa 2500…−2500); la cresta, a ras del piso de la pasarela
       (y_mapa −1500); baja 2600 hasta la lava. Bronce remachado con largueros cada 300 y montantes cada 230; suda y abajo está al rojo.
       LAS TORRES de sillería: x −2760…−2200 y 2800…3360 (560: las de E5), suben 600 por encima de la pasarela. Fuera, la roca del cráter.
       Por encima de la cresta, entre las torres, se ve el cráter: la pared de la cornisa al fondo (z 12800 = z_mapa −700), la ciudad abajo
       (alto −3710 = y_mapa +2200; z 1200…11600) con su canal de lava (z 5900) y LA BOCA del cráter, que hace de cielo (elipse a alto 2790 =
       y_mapa −4300, centro x 300, z 5600 = (0, 6500) del mapa, radios 2400 × 2000): negra con dos estrellas → azul → rosa.
       EL MARCO (AL ROJO, donde SKI apoya la pierna): la jamba de bronce de la boca de la esclusa, x 920…1000, sobresale de z 840 a 1000, de la
       lava a 120 por encima de la pasarela. D.marco. La jamba izquierda (fría): x −1230…−1150, hasta z 880.
     LA PASARELA: chapa estriada de hierro, de x −2400 a 3000 (x_mapa 2700…−2700, las de E5), de z 760 (el borde, con barandilla) a 1000 (la
       compuerta); 34 de canto. (E5 la pone en z_mapa 10960…11200, encima de la cresta; aquí va en z_mapa 11100…11340, en la cara del lago:
       desde la ciudad no se nota, queda detrás de la cresta.) Ménsulas de hierro debajo cada 230 (salvo en el tramo que se rompe).
       EL BALCÓN DE LA RUEDA: un semicírculo de radio 330 con centro en (0, 760), hacia la cámara (z 430…760), con su barandilla.
       LA RUEDA (la de E5: alto 90, radio 70): la peana en (0, 720) con la caja de engranajes de 50 a 118 de alto; la rueda, como un timón
         (llanta de radio 58, ocho radios con puño que llegan a 70), en el plano z 684. o.giro (rad) la gira.
       EL TUBO DE VIDRIO (el de E5: x_mapa 520, y_mapa −1520…−1760): en (−220, 978), de 10 a 250 de alto; marcas I…V a 50, 90, 130, 170 y 210.
       LA ESCALERA: baja desde el rellano (x −2400) hacia la izquierda, pegada a la torre y a la roca (z 880…1000): 30 peldaños de 35 × 21,3,
         hasta x −3450 y alto −640. D.escalera(u): u 0 abajo … 1 arriba.
       EL TRAMO QUE SE ROMPE: x 360…760 (el lado de Brann). La terraza: x 760…3000, con el marco en 920…1000.
     EL LAGO: la lava en alto −2600 (y_mapa +1090: 26 m por debajo de la pasarela, 11 m por encima del suelo de la ciudad, contra el dique), de x
       −8000 a 8000 y de z −6000 a la compuerta. Respira, tiene costras que se abren y el calor la deforma. (E5 pone el lago en y_mapa −1380, casi
       lleno; con eso Brann colgaría con los pies en la lava: aquí manda la caída, y desde la ciudad el lago no se ve.)
   SITIOS (D): ver D.suelo / D.corro / D.fila / D.canon / D.escalera / D.borde / D.caen y la tabla del informe. Los resume psrSitiosSK().
   ===================================================================== */
const PSR_SK = {};                                    /* lo pintado */
const psrEsCap7SK = () => typeof SKRUE !== 'undefined';
const PSR_Q_SK = {
  ZF: 1000, Z0: 760, GRUESO: 34, LAVA: 2600, X0: -2400, X1: 3000, TRAMO: [360, 760],
  GX0: -2200, GX1: 2800, CRESTA: -10, TORRES: [[-2760, -2200], [2800, 3360]], TORRE: 600, ROCA: [[-6000, -2760], [3360, 6600]],
  MARCO: { x0: 920, x1: 1000, z0: 840, alto: 120 }, MARCO_I: { x0: -1230, x1: -1150, z0: 880, alto: 120 },
  BALCON: { x: 0, z: 760, r: 330 },
  PEANA: { x: 0, z: 720, ancho: 56, fondo: 56, alto: 112, caja: [72, 50, 118] }, RUEDA: { x: 0, z: 684, alto: 90, r: 58, R: 70 },
  TUBO: { x: -220, z: 978, a0: 10, a1: 250, r: 13, marcas: [50, 90, 130, 170, 210] },
  ESC: { x0: -2400, paso: 35, sube: 640 / 30, n: 30, z0: 880, z1: 1000 },
  MENSULAS: Array.from({ length: 23 }, (_, i) => -2285 + i * 230).filter(x => x < 330 || x > 790),
  FONDO: { z: 12800, x0: -16000, x1: 16000, borde: 3300, pie: 3710 },
  CIUDAD: { x0: -4200, x1: 4800, z0: 1200, z1: 11600, alto: -3710, canal: 5900 }, BOCA: { x: 300, z: 5600, alto: 2790, rx: 2400, rz: 2000 },
  MAPA: { x: 300, z: 12100, y: -1510 },
  LAGO: { x0: -8000, x1: 8000, z0: -6000 },
  IMPACTO: [420, 0, 830], PLOF: [560, 900],
  RAYO: { desde: [1100, 2790, 4800], a: [880, 0, 880], r0: 420, r1: 170 },
  COL: { lava: [255, 120, 46], rojo: [255, 64, 26], azul: [150, 180, 255], rosa: [255, 168, 196] },
};
/* las rampas (oscuro → claro) */
const PSR_BRONCE_SK = [[18, 11, 8], [38, 22, 13], [62, 38, 20], [92, 58, 30], [126, 84, 42], [164, 116, 58], [204, 156, 84], [238, 204, 136]];
const PSR_HIERRO_SK = [[8, 7, 9], [18, 15, 17], [30, 25, 26], [44, 37, 36], [62, 52, 48], [86, 72, 62], [118, 98, 80], [160, 134, 104]];
const PSR_ROCA_SK = [[6, 5, 7], [14, 11, 13], [24, 19, 20], [38, 29, 28], [56, 41, 36], [80, 56, 44], [110, 74, 52]];
const PSR_LAVA_SK = [[26, 6, 5], [58, 12, 7], [104, 22, 9], [160, 42, 12], [214, 84, 18], [246, 136, 36], [255, 196, 84], [255, 240, 186]];
const psrSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
/* las marcas de las escenas, con guarda (el decorado funciona también fuera del capítulo, en el banco) */
/* de estas coordenadas a las del mapa de E5 (FRA_GEO_SK): [x_mapa, y_mapa, z_mapa]; y de vuelta */
const psrMapaSK = (x, alto, z) => [PSR_Q_SK.MAPA.x - x, PSR_Q_SK.MAPA.y - alto, PSR_Q_SK.MAPA.z - z];
const psrDeMapaSK = (xm, ym, zm) => [PSR_Q_SK.MAPA.x - xm, PSR_Q_SK.MAPA.y - ym, PSR_Q_SK.MAPA.z - zm];
const psrMarcasSK = () => ({ RUE: typeof SKRUE !== 'undefined' ? SKRUE : null, CAI: typeof SKCAI !== 'undefined' ? SKCAI : null });

/* =====================================================================
   LO PINTADO (una vez, en la carga del capítulo 7; fuera, al primer uso): la compuerta, el marco, la chapa de la pasarela, la roca, la pared
   lejana, el lago, la peana, la rueda y el tubo. Todo en píxeles con tramado (decRampaSK), con la luz de la lava ya horneada desde abajo.
   ===================================================================== */
/* la luz de la lava sobre una pared, según lo alto (Y del motor: 0 en la pasarela, 2600 en la lava): oscura en medio, roja abajo */
const psrLuzLavaSK = Y => ({ k: .56 + .2 * clamp((Y + 650) / 900) + .55 * Math.exp(-(PSR_Q_SK.LAVA - Y) / 520), rojo: .85 * Math.exp(-(PSR_Q_SK.LAVA - Y) / 240) });
/* el bronce de la compuerta en (X, Y): largueros, montantes, remaches, sudor y verdín. Devuelve el valor 0…1 de la rampa y el verdín */
function psrBronceVSK(X, Y) {
  const Q = PSR_Q_SK, C = -Q.CRESTA;
  if (Y < C + 44) { const u = Y - C; if (u < 4) return [.86, 0]; if (u > 38) return [.12, 0]; const rv = Math.abs(((X % 24) + 24) % 24 - 12) < 2.4 && Math.abs(u - 22) < 2.4; return [rv ? (u > 22 ? .78 : .3) : .56 - u * .004 + N2(X * .02, u * .2) * .05, 0]; }   /* la cornisa de la cresta */
  const g = ((Y - (C + 250)) % 300 + 300) % 300;                                                            /* un larguero cada 300 */
  if (g < 26) { const rv = (g < 7 || g > 19) && Math.abs(((X % 18) + 18) % 18 - 9) < 2.2; if (rv) return [g > 19 ? .74 : .52, 0];
    return [g < 3 ? .16 : g > 22 ? .72 : .46 + (g - 3) * .009 + N2(X * .01, Y * .3) * .04, 0]; }
  const m = ((X - Q.GX0 - 115) % 230 + 230) % 230;                                                          /* un montante cada 230 */
  if (m < 18) return [m < 3 ? .58 : m > 15 ? .2 : .42, 0];
  if (g < 34 || g > 292) return [.24, 0];                                                                    /* la junta junto al larguero */
  const rvm = (m < 26 || m > 222) && Math.abs(((Y % 20) + 20) % 20 - 10) < 2.2; if (rvm) return [.6, 0];      /* remaches del montante */
  const sud = N2(X * .07, Y * .0016) + N2(X * .21, Y * .004) * .4, moj = sud > .32 ? .07 : 0, brillo = sud > .3 && sud < .34 ? .16 : 0;
  const ver = clamp((N2(X * .004 + 7, Y * .005) - .18) * 2.2) * (g > 60 ? 1 : .3);
  return [.36 + N2(X * .012, Y * .0045) * .07 + N2(X * .09, Y * .05) * .025 - moj + brillo - (g < 46 ? .05 : 0), ver];
}
function psrBronceColSK(X, Y, x, y, frio) { const [v, ver] = psrBronceVSK(X, Y), L = psrLuzLavaSK(Y); let c = decRampaSK(PSR_BRONCE_SK, v * L.k, x, y);
  if (ver > .05) c = mixc(c, [56, 96, 80], ver * .45); if (!frio && L.rojo > .02) c = mixc(c, [255, 92, 34], L.rojo); return c; }
/* el marco (la jamba) en (u a lo ancho 0…1, Y): bronce macizo con pernos; al rojo de la pasarela para abajo (frio: la jamba izquierda) */
function psrMarcoColSK(u, Y, ancho, x, y, frio) {
  const L = psrLuzLavaSK(Y), bo = ((Y % 60) + 60) % 60, perno = Math.abs(bo - 30) < 4 && (Math.abs(u * ancho - 14) < 4 || Math.abs(u * ancho - (ancho - 14)) < 4);
  let v = perno ? (bo > 30 ? .74 : .3) : .44 + (u < .06 ? .16 : u > .94 ? -.14 : 0) + N2(u * 3, Y * .01) * .05 - (Math.abs(bo - 30) < 6 ? .04 : 0);
  let c = decRampaSK(PSR_BRONCE_SK, v * L.k, x, y); if (frio) return L.rojo > .02 ? mixc(c, [255, 92, 34], L.rojo) : c;
  /* al rojo: hierro a 600 °C desde un poco por encima de la pasarela, más vivo hacia abajo, con vetas más claras */
  const h = clamp((Y + 160) / 260) * (.62 + .2 * clamp(Y / 2400)) + (N2(u * 4, Y * .02) * .08), q = clamp(h + L.rojo * .4);
  if (q > .01) c = mixc(c, q > .7 ? [255, 120, 40] : [214, 46, 20], clamp(q * (perno ? .7 : 1)));
  return c;
}
/* la chapa estriada de la pasarela en (X, Zd): rombos en relieve, juntas cada 120 con remaches, el camino gastado, hollín */
function psrChapaVSK(X, Zd) {
  const Q = PSR_Q_SK, jx = ((X % 120) + 120) % 120; if (jx < 2.5) return .08; if (jx < 7 && Math.abs(((Zd % 16) + 16) % 16 - 8) < 2.4) return .5;
  if (Zd > Q.ZF - 8) return Zd > Q.ZF - 3 ? .1 : .26;                                                        /* el carril de pernos contra la compuerta */
  if (Zd < Q.Z0 + 6 && Zd > 0) return .5;                                                                    /* el labio del borde */
  const a = X + Zd * 1.0, b = X - Zd * 1.0, rombo = (((a % 9) + 9) % 9) < 2.6 && (((b % 18) + 18) % 18) < 7, gast = clamp(1 - Math.abs(Zd - 880) / 80) * .6;
  return .22 + (rombo ? .14 * (1 - gast) : 0) + gast * .06 + N2(X * .02, Zd * .02) * .05 - clamp(N2(X * .006 + 3, Zd * .01) - .3) * .12;
}
/* el canto de la pasarela (34 de alto): labio, una fila de remaches y el ala de abajo, iluminada por la lava */
function psrCantoColSK(X, Yc, x, y) { const r = Math.abs(((X % 16) + 16) % 16 - 8) < 2.2 && Math.abs(Yc - 12) < 2.2;
  const v = Yc < 3 ? .62 : r ? .66 : Yc > 26 ? .54 + (Yc - 26) * .03 : .3 + Yc * .004 + N2(X * .03, Yc) * .04; const c = decRampaSK(PSR_HIERRO_SK, v, x, y); return Yc > 24 ? mixc(c, [255, 120, 50], .35 * (Yc - 24) / 10) : c; }
/* la roca negra del cráter: columnas de basalto, estratos, hollín y el resplandor de abajo */
function psrRocaColSK(X, Y, x, y) { const L = psrLuzLavaSK(Y), col = Math.abs(N2(X * .012, Y * .0011)) < .05 || Math.abs(N2(X * .006 + 9, Y * .0007)) < .03, est = Math.abs(((Y + N2(X * .003, 1) * 90) % 170 + 170) % 170 - 85) < 3;
  let v = .3 + FBM(X * .006, Y * .006, 3) * .22 + N2(X * .05, Y * .05) * .05 - (col ? .16 : 0) - (est ? .08 : 0); let c = decRampaSK(PSR_ROCA_SK, v * L.k, x, y);
  if (L.rojo > .02) c = mixc(c, [220, 70, 26], L.rojo * .8); return c; }
function psrPintaSK() {
  if (PSR_SK.ok) return PSR_SK; const Q = PSR_Q_SK, C = -Q.CRESTA, GW = Q.GX1 - Q.GX0;
  /* LA COMPUERTA: arriba (de la cresta a 600 por debajo de la pasarela) a 2,5 cm por píxel; abajo, hasta la lava, a 8 */
  PSR_SK.gate1 = decTexSK(decPixSK(GW / 2.5, (600 - C) / 2.5, (x, y) => psrBronceColSK(Q.GX0 + x * 2.5 + 1.2, C + y * 2.5 + 1.2, x, y)), 2.5);
  PSR_SK.gate2 = decTexSK(decPixSK(GW / 8, (Q.LAVA - 600) / 8, (x, y) => psrBronceColSK(Q.GX0 + x * 8 + 4, 600 + y * 8 + 4, x, y)), 8);
  /* EL MARCO al rojo (la jamba derecha): la cara de delante (80 de ancho) y el costado (160), a 4 cm por píxel; y la jamba izquierda, fría */
  const MH = Q.LAVA + Q.MARCO.alto, M = Q.MARCO, MI = Q.MARCO_I;
  PSR_SK.marcoF = decTexSK(decPixSK((M.x1 - M.x0) / 4, MH / 4, (x, y) => psrMarcoColSK((x + .5) / ((M.x1 - M.x0) / 4), -M.alto + y * 4 + 2, M.x1 - M.x0, x, y)), 4);
  PSR_SK.marcoL = decTexSK(decPixSK((Q.ZF - M.z0) / 4, MH / 4, (x, y) => psrMarcoColSK((x + .5) / ((Q.ZF - M.z0) / 4), -M.alto + y * 4 + 2, Q.ZF - M.z0, x, y)), 4);
  PSR_SK.marcoIF = decTexSK(decPixSK((MI.x1 - MI.x0) / 4, MH / 4, (x, y) => psrMarcoColSK((x + .5) / ((MI.x1 - MI.x0) / 4), -MI.alto + y * 4 + 2, MI.x1 - MI.x0, x, y, true)), 4);
  PSR_SK.marcoIL = decTexSK(decPixSK((Q.ZF - MI.z0) / 4, MH / 4, (x, y) => psrMarcoColSK((x + .5) / ((Q.ZF - MI.z0) / 4), -MI.alto + y * 4 + 2, Q.ZF - MI.z0, x, y, true)), 4);
  /* LA CHAPA de la pasarela (2 cm por píxel), en tres piezas: hasta el tramo, el tramo, la terraza. Y el balcón (transparente fuera del semicírculo) */
  const chapa = (x0, x1) => decTexSK(decPixSK((x1 - x0) / 2, (Q.ZF - Q.Z0) / 2, (x, y) => { const X = x0 + x * 2 + 1, Zd = Q.ZF - y * 2 - 1, c = decRampaSK(PSR_HIERRO_SK, psrChapaVSK(X, Zd), x, y);
    return Zd < Q.Z0 + 30 ? mixc(c, [120, 70, 40], .12 * (1 - (Zd - Q.Z0) / 30)) : c; }), 2);
  PSR_SK.chapaA = chapa(Q.X0, Q.TRAMO[0]); PSR_SK.chapaT = chapa(Q.TRAMO[0], Q.TRAMO[1]); PSR_SK.chapaB = chapa(Q.TRAMO[1], Q.X1);
  const B = Q.BALCON; PSR_SK.balcon = decTexSK(decPixSK(B.r, B.r / 2, (x, y) => { const X = -B.r + x * 2 + 1, Zd = B.z - y * 2 - 1, d = Math.hypot(X, B.z - Zd); if (d > B.r + 1) return null;
    const v = d > B.r - 7 ? .5 : (Math.abs(((Math.atan2(X, B.z - Zd) * 9 / PI) % 1 + 1) % 1 - .5) < .012 && d < B.r - 10 ? .1 : psrChapaVSK(X * 1.0 + 7, Zd + 300)); return decRampaSK(PSR_HIERRO_SK, v, x, y); }), 2);
  PSR_SK.canto = [[Q.X0, Q.TRAMO[0]], [Q.TRAMO[0], Q.TRAMO[1]], [Q.TRAMO[1], Q.X1]].map(([a, b]) => decTexSK(decPixSK((b - a) / 2, Q.GRUESO / 2, (x, y) => psrCantoColSK(a + x * 2 + 1, y * 2 + 1, x, y)), 2));
  /* LA ROCA de los dos lados (5 cm por píxel cerca de la pasarela, 12 hacia la lava) */
  const roca = (x0, x1, y0, y1, cm) => decTexSK(decPixSK((x1 - x0) / cm, (y1 - y0) / cm, (x, y) => psrRocaColSK(x0 + x * cm + cm / 2, y0 + y * cm + cm / 2, x, y)), cm);
  const [RI, RD] = Q.ROCA; PSR_SK.rocaD = [roca(RD[0], RD[1], -1600, 700, 6), roca(RD[0], RD[1], 700, Q.LAVA, 12)]; PSR_SK.rocaI = [roca(RI[0], RI[1], -1600, 700, 6), roca(RI[0], RI[1], 700, Q.LAVA, 12)];
  /* LAS TORRES de sillería que flanquean la compuerta (las de E5; 4 cm por píxel): sillares de 70 × 45 con su llaga, la albardilla arriba y la lava abajo */
  PSR_SK.torre = decTexSK(decPixSK(560 / 4, (Q.TORRE + Q.LAVA) / 4, (x, y) => { const X = x * 4 + 2, Y = -Q.TORRE + y * 4 + 2, L = psrLuzLavaSK(Y), f = Math.floor((Y + Q.TORRE) / 45), hx = ((X + (f % 2) * 35) % 70 + 70) % 70, hy = ((Y + Q.TORRE) % 45 + 45) % 45;
    if (Y < -Q.TORRE + 22) return decRampaSK(PSR_ROCA_SK, (Y < -Q.TORRE + 5 ? .9 : .55) * L.k, x, y);
    const llaga = hx < 4 || hy < 4; let c = decRampaSK(PSR_ROCA_SK, (llaga ? .22 : .5 + hsh(Math.floor((X + (f % 2) * 35) / 70), f) * .14 + N2(X * .05, Y * .05) * .05 - (hy > 38 ? .06 : 0)) * L.k * (X < 10 || X > 550 ? .8 : 1), x, y);
    return L.rojo > .02 ? mixc(c, [220, 70, 26], L.rojo * .8) : c; }), 4);
  /* LA CIUDAD DE YUNQUES, abajo (40 cm por píxel): suelo de escoria, una fila de yunques encendidos cada 240 (las de E5), la avenida y el canal de lava */
  { const CI = Q.CIUDAD; PSR_SK.ciudad = decTexSK(decPixSK((CI.x1 - CI.x0) / 40, (CI.z1 - CI.z0) / 40, (x, y) => { const X = CI.x0 + x * 40 + 20, Z = CI.z1 - y * 40 - 20, zm = Q.MAPA.z - Z, xm = Q.MAPA.x - X;
      const dc = Math.abs(Z - CI.canal - 160 * Math.sin(X / 1100)); if (dc < 90) return decRampaSK(PSR_LAVA_SK, .66 + N2(X * .01, Z * .02) * .2 - (dc > 60 ? .2 : 0), x, y);
      if (Math.abs(xm) < 120) return decRampaSK(PSR_ROCA_SK, .5 + N2(X * .02, Z * .02) * .08, x, y);
      const fila = ((zm % 240) + 240) % 240 < 40, yunque = fila && ((xm % 176) + 176) % 176 < 40;
      if (yunque) return hsh(Math.floor(xm / 176), Math.floor(zm / 240)) > .35 ? [255, 150, 60] : [120, 60, 30];
      return mixc(decRampaSK(PSR_ROCA_SK, .26 + FBM(X * .002, Z * .002, 2) * .14 + (fila ? .06 : 0), x, y), [150, 50, 20], clamp(.5 - dc / 1400)); }), 40); }
  /* LA PARED LEJANA del cráter, la de la cornisa (40 cm por píxel): basalto con terrazas y fraguas, el resplandor de la Fragua abajo y arriba el embudo */
  const F = Q.FONDO; PSR_SK.fondo = decTexSK(decPixSK((F.x1 - F.x0) / 40, (F.borde + F.pie) / 40, (x, y) => { const X = F.x0 + x * 40 + 20, Y = -F.borde + y * 40 + 20, borde = -F.borde + 260 + N2(X * .0009, 3) * 420 + N2(X * .004, 5) * 120;
    if (Y < borde) return null; const u = clamp((Y + F.borde) / (F.borde + F.pie)), ter = Math.abs(((Y + N2(X * .0015, 2) * 200) % 520 + 520) % 520 - 260) < 22;
    let c = decRampaSK(PSR_ROCA_SK, .2 + FBM(X * .0012, Y * .002, 3) * .2 + (ter ? .12 : 0) + u * u * .35, x, y); c = mixc(c, [170, 60, 22], clamp(u * u * .9));
    if (ter && u > .25 && hsh(Math.floor(X / 80), Math.floor(Y / 520)) > .82) c = [255, 170, 70]; if (Y < borde + 30) c = mixc(c, [10, 8, 12], .6); return c; }), 40);
  /* EL LAGO (16 cm por píxel): costras negras en placas, grietas encendidas y charcos de lava viva; junto a la compuerta, más viva */
  const L = Q.LAGO; PSR_SK.lago = decTexSK(decPixSK((L.x1 - L.x0) / 16, (Q.ZF - L.z0) / 16, (x, y) => { const X = L.x0 + x * 16 + 8, Z = Q.ZF - y * 16 - 8;
    const gr1 = Math.abs(N2(X * .0042, Z * .0042)), gr2 = Math.abs(N2(X * .011 + 5, Z * .011)), pool = FBM(X * .0011 + 3, Z * .0013, 3) + (Z > 700 ? (Z - 700) / 600 : 0);
    let v; if (pool > .3) v = .62 + N2(X * .01, Z * .01) * .14 + (pool - .3) * .5; else if (gr1 < .035 || gr2 < .03) v = .66 + (.035 - Math.min(gr1, gr2)) * 6; else v = .1 + N2(X * .02, Z * .02) * .05 + gr1 * .1 + (gr2 < .07 ? .1 : 0);
    return decRampaSK(PSR_LAVA_SK, v, x, y); }), 16);
  /* LA PEANA de la rueda (1 cm por píxel): la columna, la caja de engranajes con su placa, y un cerrojo */
  const P = Q.PEANA, [cw, c0, c1] = P.caja; PSR_SK.peana = decTexSK(decPixSK(cw, c1, (x, y) => { const X = x - cw / 2 + .5, A = c1 - y - .5, enCol = Math.abs(X) < P.ancho / 2;
    if (A < c0) { if (!enCol) return null; const rv = Math.abs(Math.abs(X) - 22) < 1.6 && ((A | 0) % 14) < 2; return decRampaSK(PSR_HIERRO_SK, (rv ? .66 : .34 + (Math.abs(X) > 24 ? (X < 0 ? .14 : -.14) : 0) + N2(X * .2, A * .05) * .05) + (A < 10 ? .1 : 0), x, y); }
    const bo = A > c1 - 6 || A < c0 + 5 || Math.abs(X) > cw / 2 - 4, placa = Math.abs(X) < 20 && Math.abs(A - (c0 + 24)) < 8, rv = (Math.abs(Math.abs(X) - (cw / 2 - 2)) < 1.4 || A > c1 - 3) && ((x + (A | 0)) % 9) < 2;
    if (placa) return Math.abs(X) > 18 || Math.abs(A - (c0 + 24)) > 6 ? [120, 80, 34] : decRampaSK(PSR_BRONCE_SK, .74 + N2(X * .3, A * .3) * .06, x, y);
    return decRampaSK(PSR_HIERRO_SK, rv ? .7 : bo ? .52 : .36 + N2(X * .1, A * .1) * .05, x, y); }), 1);
  { const g = PSR_SK.peana.g; if (typeof pxText === 'function') pxText(g, 'ALBA', cw / 2 - 11, c1 - c0 - 30, 1, 'rgb(60,34,16)'); }
  /* LA RUEDA (1 cm por píxel; se dibuja girada con o.giro): llanta de hierro con tachuelas de bronce, ocho radios con su puño y el cubo */
  const R = Q.RUEDA, RS = Math.ceil(R.R * 2 + 8); PSR_SK.rueda = decPixSK(RS, RS, (x, y) => { const dx = x - RS / 2 + .5, dy = y - RS / 2 + .5, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
    const sp = Math.abs(Math.sin(a * 4)) * d;                                                               /* distancia al radio más cercano */
    if (d < 15) return d > 12.5 ? [70, 44, 22] : decRampaSK(PSR_BRONCE_SK, .78 - d * .02 + (dy < -4 ? .1 : 0), x, y);                                    /* el cubo */
    if (d > R.r - 13 && d < R.r) { const tach = Math.abs(((a / TAU * 40) % 1 + 1) % 1 - .5) < .12 && Math.abs(d - (R.r - 6.5)) < 2; return tach ? decRampaSK(PSR_BRONCE_SK, .86, x, y) : d > R.r - 1.5 || d < R.r - 12 ? [24, 14, 10] : decRampaSK(PSR_BRONCE_SK, (d > R.r - 3.5 ? .66 : .5) + (dy > 0 ? .12 : 0) + N2(a * 6, d * .3) * .06, x, y); }
    if (d <= R.r - 13) return sp < 3.6 ? (sp > 2.6 ? [24, 14, 10] : decRampaSK(PSR_BRONCE_SK, (sp < 1 ? .7 : .5) + (dy > 0 ? .1 : 0), x, y)) : null;                                                  /* los radios */
    if (d >= R.r && d < R.R) { const u = (d - R.r) / (R.R - R.r), w = 2.6 + 2.6 * Math.sin(u * PI) + (u > .85 ? 1.2 : 0); return sp < w ? decRampaSK(PSR_BRONCE_SK, .44 + (sp < w * .4 ? .2 : 0) + (u > .85 ? .1 : 0), x, y) : null; }   /* el puño torneado */
    return null; });
  /* EL TUBO DE VIDRIO (1 cm por píxel): el fondo (la pared de detrás, oscura, vista a través del vidrio) y el frente (los brillos del vidrio,
     las abrazaderas de bronce de las cinco marcas, el casquillo de arriba, el de abajo y las plaquitas con su número, a la derecha) */
  const T = Q.TUBO, TW = 64, TH = T.a1 - T.a0 + 40; PSR_SK.tuboFondo = decPixSK(T.r * 2, T.a1 - T.a0, (x, y) => mixc(decRampaSK(PSR_BRONCE_SK, .2 + Math.abs(x - T.r) / T.r * -.06, x, y), [20, 10, 8], .5));
  PSR_SK.tuboFrente = decPixSK(TW, TH, (x, y) => { const X = x - T.r - 6 + .5, A = T.a1 + 20 - y - .5, enT = Math.abs(X) < T.r + .5;
    if (A > T.a1) { if (Math.abs(X) < T.r + 4 && A < T.a1 + 14) return decRampaSK(PSR_BRONCE_SK, .5 + (X < 0 ? .12 : -.08) + (A > T.a1 + 11 ? .2 : 0), x, y); if (Math.abs(X) < 6 && A < T.a1 + 20) return decRampaSK(PSR_BRONCE_SK, .62, x, y); return null; }
    if (A < T.a0) { if (Math.abs(X) < T.r + 5 && A > T.a0 - 16) return decRampaSK(PSR_BRONCE_SK, .46 + (X < 0 ? .12 : -.08) + (A < T.a0 - 13 ? -.1 : 0), x, y); if (Math.abs(X) < 5) return decRampaSK(PSR_BRONCE_SK, .38, x, y); return null; }
    for (let i = 0; i < 5; i++) { const am = T.marcas[i];
      if (Math.abs(A - am) < 2.5 && Math.abs(X) < T.r + 3) return decRampaSK(PSR_BRONCE_SK, .58 + (A > am ? .14 : 0), x, y);                                      /* la abrazadera */
      if (X > T.r + 2 && X < T.r + 6 && Math.abs(A - am) < 1.2) return [90, 60, 30];                                                                         /* el brazo */
      if (X >= T.r + 6 && X < T.r + 6 + 20 && Math.abs(A - am) < 6) return Math.abs(A - am) > 4.8 || X > T.r + 24.8 || X < T.r + 7 ? [96, 64, 30] : decRampaSK(PSR_BRONCE_SK, .76, x, y); }
    if (!enT) return null; const u = X / T.r; if (u < -.62 && u > -.86) return [255, 236, 210, 120]; if (u > .55 && u < .66) return [255, 220, 190, 70]; if (Math.abs(u) > .93) return [140, 110, 90, 150]; return null; });
  { const g = PSR_SK.tuboFrente.getContext('2d'); if (typeof pxText === 'function') ['I', 'II', 'III', 'IV', 'V'].forEach((s, i) => pxText(g, s, Math.round(2 * T.r + 21 - (s.length * 6 - 1) / 2), T.a1 + 20 - T.marcas[i] - 4, 1, 'rgb(48,26,12)')); }
  /* manchas de luz horneadas (para no crear degradados en cada cuadro) */
  const blob = (col, d) => decLienzoSK(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, cssc(col, 1)); gr.addColorStop(d ?? .45, cssc(col, .38)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  PSR_SK.blobLava = blob([255, 150, 60]); PSR_SK.blobRojo = blob([255, 70, 30]); PSR_SK.blobRosa = blob([255, 176, 200]); PSR_SK.blobHumo = blob([60, 50, 50], .6); PSR_SK.blobVapor = blob([236, 230, 226], .5); PSR_SK.blobBlanco = blob([255, 250, 236], .3);
  PSR_SK.ok = true; return PSR_SK;
}

/* =====================================================================
   LAS PIEZAS QUE SE DIBUJAN EN CADA CUADRO
   ===================================================================== */
/* la lava respira: 0…1, lento y sin repetirse a la vista (función de t) */
const psrRespiraSK = t => .5 + .28 * Math.sin(t * .9) + .14 * Math.sin(t * 2.3 + 1.3) + .08 * Math.sin(t * 5.1 + .4);
/* el cielo (la boca del cráter): negra con dos estrellas (alba 0) → azul (0,5) → rosa (1). En pantalla, anclado a donde cae el borde del cráter */
function psrCieloSK(t, alba) {
  const n = clamp(alba / .5), r = clamp((alba - .5) / .5), F = PSR_Q_SK.FONDO, yr = PJ(0, -F.borde, F.z)[1];
  const arriba = mixc(mixc([3, 3, 8], [20, 34, 82], n), [92, 84, 156], r), abajo = mixc(mixc([12, 7, 10], [64, 92, 150], n), [252, 170, 168], r);
  ctx.save(); const g = ctx.createLinearGradient(0, yr - 700, 0, yr + 60); g.addColorStop(0, cssc(arriba)); g.addColorStop(1, cssc(abajo)); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 2, -520, SW + 4, 1040);
  /* las dos estrellas (y unas pocas más, muy débiles, que se van con el alba) */
  const ke = 1 - clamp(alba / .45); if (ke > .01) { const zE = 90000;
    for (const [rx, ry, b, i] of [[-.34, -1.34, 1, 0], [.21, -1.5, .85, 1], [-.05, -1.7, .25, 2], [.5, -1.45, .2, 3], [-.62, -1.6, .2, 4], [.04, -1.28, .18, 5]]) {
      const p = PJ(CAM.x + rx * (zE - CAM.z), CAM.y + ry * (zE - CAM.z), zE); if (p[1] > yr - 4 || Math.abs(p[0]) > SW / 2) continue; const tw = .75 + .25 * Math.sin(t * (1.3 + i * .7) + i * 2), a = ke * b * tw, px = 1.6 / U;
      ctx.fillStyle = `rgba(250,244,230,${a})`; ctx.fillRect(p[0] - px / 2, p[1] - px / 2, px, px); if (b > .5) { ctx.fillStyle = `rgba(220,226,255,${a * .5})`; ctx.fillRect(p[0] - px * 1.5, p[1] - px / 2, px * 3, px); ctx.fillRect(p[0] - px / 2, p[1] - px * 1.5, px, px * 3); } } }
  ctx.restore();
}
/* EL CRÁTER DE E5, por encima de la cresta: la pared lejana (la de la cornisa), la cornisa, la ciudad de yunques abajo con su canal, el
   resplandor de la Fragua y el humo de las chimeneas (o el fondo que se pase en o.fondo). Todo recortado a la abertura por llamante. */
function psrFondoSK(t, D, o) {
  const Q = PSR_Q_SK, F = Q.FONDO, CI = Q.CIUDAD, fondo = o.fondo || (typeof fraFondoSK === 'function' ? fraFondoSK : null);
  if (fondo) { fondo(t, D); return; }
  decNitSK(() => vplane(PSR_SK.fondo, [F.x0, F.z], [F.x1, F.z], -F.borde, F.pie));
  /* el resplandor de la Fragua contra la pared (respira con ella) */
  const p0 = PJ(Q.MAPA.x, 2600, F.z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(.2 + .1 * D.respira) * (1 - .5 * D.alba); const w = 9000 * PS(F.z), h = 3000 * PS(F.z); ctx.drawImage(PSR_SK.blobLava, p0[0] - w, p0[1] - h * .7, w * 2, h * 1.4); ctx.restore();
  /* la cornisa de E5 (x_mapa −2600…2100, z_mapa −700…500, y_mapa 0): una repisa contra la pared, con el canto encendido */
  const yc = -(Q.MAPA.y - 0), xa = Q.MAPA.x - 2100, xb = Q.MAPA.x + 2600, za = Q.MAPA.z - 500;
  if (CAM.y < yc) decPolySK([[xa, yc, za], [xb, yc, za], [xb, yc, F.z], [xa, yc, F.z]], 'rgb(46,28,24)');
  const FW = F.x1 - F.x0, FH = F.borde + F.pie; decNitSK(() => vplane(PSR_SK.fondo, [xa, za], [xb, za], yc, F.pie, { u0: (xa - F.x0) / FW, u1: (xb - F.x0) / FW, v0: (yc + F.borde) / FH, v1: 1 })); decPolySK([[xa, yc, za], [xb, yc, za], [xb, F.pie, za], [xa, F.pie, za]], 'rgba(20,10,10,.35)'); decPolySK([[xa, yc, za], [xb, yc, za], [xb, yc + 30, za], [xa, yc + 30, za]], 'rgb(150,66,30)');
  psrCiudadSK(t, D);
  /* el humo de tres chimeneas de la ciudad, con la base encendida, que sube hacia la boca */
  ctx.save(); ctx.imageSmoothingEnabled = true;
  for (let c = 0; c < 3; c++) { const x0 = [-1500, 1100, 3300][c], z = [9400, 7600, 8600][c], s = PS(z); if (z - CAM.z < 100) continue;
    for (let k = 0; k < 4; k++) { const u = ((t * .016 + k / 4 + c * .13) % 1), y = F.pie - 300 - u * 6200, r = (160 + u * 900) * s, p = PJ(x0 + Math.sin(u * 5 + c) * 260 + u * 400, y, z);
      if (p[1] + r < -520 || p[1] - r > 520 || Math.abs(p[0]) - r > SW / 2) continue; ctx.globalAlpha = .34 * Math.sin(u * PI) * (1 - .4 * D.alba); ctx.drawImage(PSR_SK.blobHumo, p[0] - r, p[1] - r, r * 2, r * 2); }
    const b = PJ(x0, F.pie - 200, z), rb = 520 * s; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .22 * (.6 + .4 * D.respira); ctx.drawImage(PSR_SK.blobLava, b[0] - rb, b[1] - rb, rb * 2, rb * 2); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore();
}
/* LA CIUDAD DE YUNQUES de E5, abajo, por tiras de pantalla (un suelo de «modo 7»); solo hasta la línea de la cresta, que es lo que se ve */
function psrCiudadSK(t, D) {
  const Q = PSR_Q_SK, CI = Q.CIUDAD, T = PSR_SK.ciudad, Yp = -CI.alto, dy = Yp - CAM.y; if (dy < 20) return;
  const K = FOC * CAM.zoom, zN = Math.max(CI.z0, CAM.z + 24); if (zN >= CI.z1) return;
  const Yc = PJ(0, -Q.CRESTA, Q.ZF)[1] + 2, Yf = CAM.ty + dy * K / (CI.z1 - CAM.z), Yn = Math.min(522, Yc, CAM.ty + dy * K / (zN - CAM.z)); if (Yf > 520 || Yn <= Yf) return;
  const iw = T.c.width, ih = T.c.height, LW = CI.x1 - CI.x0, LD = CI.z1 - CI.z0; ctx.save(); ctx.imageSmoothingEnabled = false;
  for (let Y = Math.max(-522, Yf); Y < Yn;) { const hb = clamp((Y - Yf) * .08 + 1.4, 1.4, 6), Y2 = Math.min(Yn, Y + hb), za = CAM.z + dy * K / Math.max(.01, Y - CAM.ty), zb = CAM.z + dy * K / Math.max(.01, Y2 - CAM.ty), s = K / ((za + zb) / 2 - CAM.z);
    const xl = CAM.x + (-SW / 2 - 2 - CAM.tx) / s, xr = CAM.x + (SW / 2 + 2 - CAM.tx) / s, u0 = (xl - CI.x0) / LW * iw, u1 = (xr - CI.x0) / LW * iw, v0 = clamp((CI.z1 - za) / LD * ih, 0, ih - .5), v1 = clamp((CI.z1 - zb) / LD * ih, v0 + .3, ih), cu0 = Math.max(0, u0), cu1 = Math.min(iw, u1);
    if (cu1 > cu0) { const X0 = -SW / 2 - 2 + (cu0 - u0) / (u1 - u0) * (SW + 4), X1 = -SW / 2 - 2 + (cu1 - u0) / (u1 - u0) * (SW + 4); ctx.drawImage(T.c, cu0, v0, Math.max(.5, cu1 - cu0), Math.max(.3, v1 - v0), X0, Y, X1 - X0, Y2 - Y + .5); }
    Y = Y2; }
  /* la calima de la Fragua: la ciudad lejana se pierde en un velo encendido */
  const g = ctx.createLinearGradient(0, Yf, 0, Yn); g.addColorStop(0, `rgba(120,40,20,${.5 - .2 * D.alba})`); g.addColorStop(1, 'rgba(120,40,20,0)'); ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 2, Math.max(-522, Yf), SW + 4, Yn - Math.max(-522, Yf));
  ctx.restore();
}
/* la compuerta, las torres de sillería, las rocas de los lados y el sudor del bronce (todo en el fondo: se pinta antes de la lista) */
function psrCompuertaSK(t, D) {
  const Q = PSR_Q_SK, C = -Q.CRESTA, A = PSR_SK, [RI, RD] = Q.ROCA, [TI, TD] = Q.TORRES;
  decNitSK(() => { for (const [T, x0, x1] of [[A.rocaD, RD[0], RD[1]], [A.rocaI, RI[0], RI[1]]]) { vplane(T[0], [x0, Q.ZF + 2], [x1, Q.ZF + 2], -1600, 700); vplane(T[1], [x0, Q.ZF + 2], [x1, Q.ZF + 2], 700, Q.LAVA); }
    for (const [x0, x1] of [TI, TD]) vplane(A.torre, [x0, Q.ZF + 1], [x1, Q.ZF + 1], -Q.TORRE, Q.LAVA);
    vplane(A.gate1, [Q.GX0, Q.ZF], [Q.GX1, Q.ZF], C, 600); vplane(A.gate2, [Q.GX0, Q.ZF], [Q.GX1, Q.ZF], 600, Q.LAVA); });
  /* lo de encima de las rocas: más roca, lisa, que se pierde en el humo; y más allá, la pared que cierra el lago (lisa: es lejos o es noche) */
  for (const [x0, x1] of [RD, RI]) decPolySK([[x0, -4200, Q.ZF + 2], [x1, -4200, Q.ZF + 2], [x1, -1600, Q.ZF + 2], [x0, -1600, Q.ZF + 2]], 'rgb(14,10,12)');
  for (const [x0, x1] of [[RD[1], 12000], [-12000, RI[0]]]) { decPolySK([[x0, -6000, Q.ZF + 3], [x1, -6000, Q.ZF + 3], [x1, -1600, Q.ZF + 3], [x0, -1600, Q.ZF + 3]], 'rgb(14,10,12)'); decPolySK([[x0, -1600, Q.ZF + 3], [x1, -1600, Q.ZF + 3], [x1, Q.LAVA, Q.ZF + 3], [x0, Q.LAVA, Q.ZF + 3]], 'rgb(34,16,12)'); }
  /* las albardillas de las torres cogen el color del cielo con el alba */
  if (D.alba > .3) { const col = D.alba > .9 ? Q.COL.rosa : Q.COL.azul; for (const [x0, x1] of [TI, TD]) decPolySK([[x0, -Q.TORRE, Q.ZF], [x1, -Q.TORRE, Q.ZF], [x1, -Q.TORRE + 6, Q.ZF], [x0, -Q.TORRE + 6, Q.ZF]], cssc(col, .5 * clamp((D.alba - .3) / .4))); }
  /* el sudor: gotas que bajan despacio por las planchas y brillan con la luz de abajo */
  const s = PS(Q.ZF), n = 60, px = Math.max(1 / U, 1.6 * s); ctx.save();
  for (let i = 0; i < n; i++) { const x = Q.GX0 + 40 + hsh(i, 1) * (Q.GX1 - Q.GX0 - 80), sp = 7 + hsh(i, 2) * 9, L = 260 + hsh(i, 4) * 300, u = ((t * sp + hsh(i, 3) * L) % L) / L, y = C + 70 + hsh(i, 5) * 1100 + u * L, p = PJ(x, y, Q.ZF);
    if (p[1] < -520 || p[1] > 520 || Math.abs(p[0]) > SW / 2) continue; const a = Math.sin(u * PI) * (.45 + .4 * clamp(y / 900));
    ctx.fillStyle = `rgba(255,214,150,${a})`; ctx.fillRect(p[0] - px / 2, p[1], px, px * 2.4); ctx.fillStyle = `rgba(60,30,14,${a * .6})`; ctx.fillRect(p[0] - px / 2, p[1] - px * 5, px, px * 5); }
  ctx.restore();
}
/* EL LAGO: un plano a la altura de la lava pintado por TIRAS horizontales de pantalla (como un suelo de «modo 7»): cada tira desplazada un poco
   en x según el tiempo y su profundidad, que es el calor que lo deforma; encima respira, se abren costras y salen burbujas. Coste: 1–3 ms. */
function psrLagoPlanoSK(t, D, o) {
  const Q = PSR_Q_SK, L = Q.LAGO, T = PSR_SK.lago, dy = Q.LAVA - CAM.y; if (dy < 20) return;
  const K = FOC * CAM.zoom, zN = Math.max(L.z0, CAM.z + 24); if (zN >= Q.ZF) return;
  const Yf = CAM.ty + dy * K / (Q.ZF - CAM.z), Yn = Math.min(522, CAM.ty + dy * K / (zN - CAM.z)); if (Yf > 520 || Yn < -520) return;
  const iw = T.c.width, ih = T.c.height, LW = L.x1 - L.x0, LD = Q.ZF - L.z0, y0 = Math.max(-522, Yf), cal = o.calor ?? 1;
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.fillStyle = 'rgb(40,8,6)'; ctx.fillRect(-SW / 2 - 2, y0, SW + 4, Yn - y0);
  for (let Y = y0; Y < Yn;) { const hb = clamp((Y - Yf) * .06 + 1.4, 1.4, 7), Y2 = Math.min(Yn, Y + hb), za = CAM.z + dy * K / Math.max(.01, Y - CAM.ty), zb = CAM.z + dy * K / Math.max(.01, Y2 - CAM.ty), zm = (za + zb) / 2, s = K / (zm - CAM.z);
    const wob = (Math.sin(t * 2.1 + zm * .011) * 4 + Math.sin(t * 3.4 - zm * .027) * 2) * cal, xl = CAM.x + (-SW / 2 - 2 - CAM.tx) / s + wob, xr = CAM.x + (SW / 2 + 2 - CAM.tx) / s + wob;
    const u0 = (xl - L.x0) / LW * iw, u1 = (xr - L.x0) / LW * iw, v0 = clamp((Q.ZF - za) / LD * ih, 0, ih - .5), v1 = clamp((Q.ZF - zb) / LD * ih, v0 + .3, ih), cu0 = Math.max(0, u0), cu1 = Math.min(iw, u1);
    if (cu1 > cu0) { const X0 = -SW / 2 - 2 + (cu0 - u0) / (u1 - u0) * (SW + 4), X1 = -SW / 2 - 2 + (cu1 - u0) / (u1 - u0) * (SW + 4); ctx.drawImage(T.c, cu0, v0, Math.max(.5, cu1 - cu0), Math.max(.3, v1 - v0), X0, Y, X1 - X0, Y2 - Y + .5); }
    Y = Y2; }
  /* respira: un velo encendido que sube y baja, más vivo en el horizonte (la lava lejana se ve por el brillo) */
  const g = ctx.createLinearGradient(0, Yf, 0, Yn); g.addColorStop(0, `rgba(255,170,70,${.34 + .14 * D.respira})`); g.addColorStop(.25, `rgba(255,110,40,${.1 + .08 * D.respira})`); g.addColorStop(1, `rgba(255,90,30,${.04 + .05 * D.respira})`);
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 2, y0, SW + 4, Yn - y0);
  /* costras que se abren y burbujas (en el mundo, en sitios fijos; cada una con su ciclo) */
  const nC = o.lago ? 16 : 9;
  for (let i = 0; i < nC; i++) { const x = CAM.x + (hsh(i, 11) - .5) * 5000, z = Math.min(Q.ZF - 40, CAM.z + 500 + hsh(i, 12) * 4200), per = 6 + hsh(i, 13) * 6, u = ((t + hsh(i, 14) * per) % per) / per, ab = Math.sin(clamp(u / .7) * PI);
    if (z - CAM.z < 60 || ab < .02) continue; const p = PJ(x, Q.LAVA, z), s = PS(z), r = (70 + hsh(i, 15) * 120) * s * (.5 + .5 * ab), ry = r * clamp(dy / (z - CAM.z), .04, 1); if (p[1] < -520 || p[1] > 520 || Math.abs(p[0]) - r > SW / 2) continue;
    ctx.globalAlpha = .7 * ab; ctx.drawImage(PSR_SK.blobBlanco, p[0] - r, p[1] - ry, r * 2, ry * 2); ctx.globalAlpha = .5 * ab; ctx.drawImage(PSR_SK.blobLava, p[0] - r * 2, p[1] - ry * 2, r * 4, ry * 4); }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < (o.lago ? 10 : 5); i++) { const x = CAM.x + (hsh(i, 21) - .5) * 3600, z = Math.min(Q.ZF - 30, CAM.z + 400 + hsh(i, 22) * 3000), per = 2.2 + hsh(i, 23) * 2.5, u = ((t + hsh(i, 24) * per) % per) / per; if (z - CAM.z < 60) continue;
    const p = PJ(x, Q.LAVA, z), s = PS(z), fl = clamp(dy / (z - CAM.z), .05, 1); if (Math.abs(p[0]) > SW / 2 + 20 || p[1] < -520 || p[1] > 520) continue;
    if (u < .7) { const r = 22 * s * Math.sqrt(u / .7); ctx.fillStyle = 'rgba(255,190,90,.8)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, Math.max(r * fl, r * .35), 0, PI, TAU); ctx.fill(); }
    else { const e = (u - .7) / .3, r = 22 * s * (1 + e * 2.4); ctx.strokeStyle = `rgba(255,214,120,${.8 * (1 - e)})`; ctx.lineWidth = Math.max(1 / U, 2.5 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * fl, 0, 0, TAU); ctx.stroke(); } }
  /* el plof del tramo que cae (D.plof) */
  if (D.plof != null && t >= D.plof && t < D.plof + 6) { const e = t - D.plof, [x, z] = Q.PLOF, p = PJ(x, Q.LAVA, z), s = PS(z), fl = clamp(dy / (z - CAM.z), .05, 1);
    ctx.globalCompositeOperation = 'lighter'; const rf = 500 * s * (1 + e); ctx.globalAlpha = clamp(1 - e / 1.4) * .9; ctx.drawImage(PSR_SK.blobBlanco, p[0] - rf, p[1] - rf * fl - 60 * s, rf * 2, rf * 2 * fl + 120 * s);
    ctx.globalAlpha = 1; for (let k = 0; k < 3; k++) { const ee = e - k * .35; if (ee < 0 || ee > 2.2) continue; const r = (120 + ee * 420) * s; ctx.strokeStyle = `rgba(255,${200 - k * 40},90,${.85 * (1 - ee / 2.2)})`; ctx.lineWidth = Math.max(1 / U, (6 - k * 1.5) * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * fl, 0, 0, TAU); ctx.stroke(); }
    for (let k = 0; k < 26; k++) { const v = 300 + hsh(k, 31) * 700, an = hsh(k, 32) * TAU, ee = e * 1.1, hx = Math.cos(an) * v * .5 * ee, hz = Math.sin(an) * v * .4 * ee, hy = -v * ee + 490 * ee * ee; if (hy > 0) continue;
      const q = PJ(x + hx, Q.LAVA + hy, z + hz), sz = Math.max(1.2 / U, (6 + hsh(k, 33) * 8) * PS(z + hz)); ctx.fillStyle = k % 3 ? 'rgb(255,200,90)' : 'rgb(255,120,40)'; ctx.fillRect(q[0] - sz / 2, q[1] - sz / 2, sz, sz); }
    ctx.globalCompositeOperation = 'source-over'; const kc = clamp(e / .8) * clamp((6 - e) / 2.5); if (kc > .01) { ctx.globalAlpha = kc * .75; ctx.fillStyle = 'rgb(20,8,6)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 220 * s, 220 * s * fl, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; } }
  ctx.restore();
}
/* la barandilla: postes cada ≤ 115 y dos pasamanos (a 102 y 52), por tramos rectos; cada tramo va a la lista en su z.
   pts: [[x, z]…] (o [x, alto, z] para un tramo torcido); o.f(p) transforma cada punto 3D (el tramo que cae) */
function psrBarandaSK(put_, pts, o = {}) {
  const P = pts.map(p => p.length === 3 ? p : [p[0], 0, p[1]]), f = o.f || (q => q), zP = o.zPut;
  for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (PSR_SK.sinBaranda && Math.min(a[2], b[2]) < 830) continue; const L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(1, Math.ceil(L / 115)), zm = zP ?? (a[2] + b[2]) / 2 - 1;
    put_(zm, () => { const pt = (u, al) => f([lerp(a[0], b[0], u), lerp(a[1], b[1], u) - al, lerp(a[2], b[2], u)]), s = PS(f([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2])[2]), lw = Math.max(1 / U, 4.5 * s);
      const linea = (p, q, col, w) => { if (Math.min(p[2], q[2]) - CAM.z < 12) return; const A = PJ(p[0], p[1], p[2]), B = PJ(q[0], q[1], q[2]); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); };
      ctx.save(); ctx.lineCap = 'square';
      for (let k = (i === 0 ? 0 : 1); k <= n; k++) { const u = k / n; linea(pt(u, 0), pt(u, 104), 'rgb(26,20,20)', lw); linea(pt(u, 0), pt(u, 40), 'rgba(220,96,40,.5)', lw * .45); }
      for (const al of [102, 52]) { linea(pt(0, al), pt(1, al), 'rgb(30,23,22)', lw * (al > 60 ? 1.15 : .8)); linea(pt(0, al - 2.5), pt(1, al - 2.5), 'rgba(236,120,50,.55)', lw * .4); }
      ctx.restore(); }); }
}
/* LA PASARELA: la chapa (la tapa, al fondo de la lista), el canto (delante de la gente), las ménsulas, el balcón y su barandilla, y por debajo */
function psrPasarelaPiezasSK(put_, t, D) {
  const Q = PSR_Q_SK, A = PSR_SK, B = Q.BALCON, G = Q.GRUESO, z0 = Q.Z0, zf = Q.ZF, [x3, x4] = Q.TRAMO, entero = D.rota < .15, arriba = CAM.y < -.5, abajo = CAM.y > G + .5;
  put_(zf + 2, () => decNitSK(() => { if (!arriba) return; negPlanoSK(A.chapaA, { x0: Q.X0, x1: x3, z0, z1: zf }, 0, 6); negPlanoSK(A.chapaB, { x0: x4, x1: Q.X1, z0, z1: zf }, 0, 6); if (entero) negPlanoSK(A.chapaT, { x0: x3, x1: x4, z0, z1: zf }, 0, 6);
    negPlanoSK(A.balcon, { x0: -B.r, x1: B.r, z0: B.z - B.r, z1: B.z }, 0, 6); }));
  /* el canto (de frente) y, desde abajo, la panza con sus vigas */
  put_(z0 + .5, () => decNitSK(() => { vplane(A.canto[0], [Q.X0, z0], [x3, z0], 0, G); vplane(A.canto[2], [x4, z0], [Q.X1, z0], 0, G); if (entero) vplane(A.canto[1], [x3, z0], [x4, z0], 0, G);
    if (abajo) for (const [a, b] of [[Q.X0, x3], [x4, Q.X1]].concat(entero ? [[x3, x4]] : [])) { decPolySK([[a, G, z0], [b, G, z0], [b, G, zf], [a, G, zf]], 'rgb(16,11,11)'); for (const zv of [800, 880, 960]) decPolySK([[a, G, zv - 6], [b, G, zv - 6], [b, G + 18, zv], [a, G + 18, zv]], 'rgb(70,34,20)'); } }));
  /* el balcón: el canto curvo (catorce caras), la panza y los dos jabalcones que lo sostienen */
  const N = 14, pB = a => [B.x + Math.sin(a) * B.r, B.z - Math.cos(a) * B.r];
  for (let i = 0; i < N; i++) { const a0 = -PI / 2 + i / N * PI, a1 = a0 + PI / N, p = pB(a0), q = pB(a1), zm = (p[1] + q[1]) / 2;
    put_(zm - .5, () => { const nx = Math.sin((a0 + a1) / 2), nz = -Math.cos((a0 + a1) / 2), ve = (CAM.x - (p[0] + q[0]) / 2) * nx + (CAM.z - zm) * nz > 0; if (!ve) return;
      decPolySK([[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 14, q[1]], [p[0], 14, p[1]]], 'rgb(40,32,30)'); decPolySK([[p[0], 14, p[1]], [q[0], 14, q[1]], [q[0], G, q[1]], [p[0], G, p[1]]], 'rgb(118,60,32)');
      decPolySK([[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 2.5, q[1]], [p[0], 2.5, p[1]]], 'rgb(96,82,72)'); }); }
  put_(B.z - B.r - 2, () => { if (abajo) { const pts = []; for (let i = 0; i <= N; i++) { const p = pB(-PI / 2 + i / N * PI); pts.push([p[0], G, p[1]]); } decPolySK(pts, 'rgb(18,12,12)'); }
    for (const sx of [-1, 1]) { const top = [sx * 230, G, B.z - 236], bot = [sx * 180, 620, zf]; const w = 7; decPolySK([[top[0] - w, top[1], top[2]], [top[0] + w, top[1], top[2]], [bot[0] + w, bot[1], bot[2]], [bot[0] - w, bot[1], bot[2]]], 'rgb(34,24,22)');
      decPolySK([[top[0] - w, top[1] + 4, top[2]], [top[0] + w, top[1] + 4, top[2]], [bot[0] + w, bot[1] + 4, bot[2]], [bot[0] - w, bot[1] + 4, bot[2]]], 'rgba(220,100,40,.45)'); } });
  /* las ménsulas (cada 230, salvo en el tramo que se rompe): un triángulo de hierro de la compuerta al canto, de canto, con el ala iluminada */
  for (const xm of Q.MENSULAS) { if (Math.abs(xm) < B.r - 20) continue; put_(z0 + 6, () => { const sx = CAM.x < xm ? -5 : 5;
    decPolySK([[xm + sx, G, z0 + 8], [xm + sx, G, zf], [xm + sx, 300, zf]], 'rgb(22,16,16)'); decPolySK([[xm - 5, G, z0 + 8], [xm + 5, G, z0 + 8], [xm + 5, 300, zf], [xm - 5, 300, zf]], 'rgb(150,70,34)'); }); }
  /* la barandilla: el frente, el balcón, el rellano de la escalera y la terraza (la del tramo va con el tramo) */
  const arco = []; for (let i = 0; i <= 12; i++) { const a = -PI / 2 + i / 12 * PI, r = B.r - 6; arco.push([B.x + Math.sin(a) * r, B.z - Math.cos(a) * r]); }
  psrBarandaSK(put_, [[Q.X0, 880], [Q.X0, z0 + 4], [-B.r + 6, z0 + 4]]); psrBarandaSK(put_, arco); psrBarandaSK(put_, [[B.r - 6, z0 + 4], [x3, z0 + 4]]);
  if (D.rota < .55) psrBarandaSK(put_, [[x4, z0 + 4], [Q.X1, z0 + 4], [Q.X1, zf - 10]]);
  else { psrBarandaSK(put_, [[880, z0 + 4], [Q.X1, z0 + 4], [Q.X1, zf - 10]]); }
}
/* LA ESCALERA: 30 peldaños pegados a la torre y a la roca, del rellano (x −2400) hacia abajo a la izquierda, sin barandilla (vértigo) */
function psrEscaleraSK(put_, t) {
  const E = PSR_Q_SK.ESC; if (CAM.x - E.x0 > 5200 && PS(E.z0) < .3) return;
  put_(E.z0 + 1, () => { const s = PS(E.z0); for (let k = 0; k < E.n; k++) { const xa = E.x0 - (k + 1) * E.paso, xb = E.x0 - k * E.paso, y = (k + 1) * E.sube, pa = PJ(xa, y, E.z0); if (pa[0] > SW / 2 + 40 || PJ(xb, y, E.z0)[0] < -SW / 2 - 40) continue;
      if (CAM.y < y) decPolySK([[xa, y, E.z1], [xb, y, E.z1], [xb, y, E.z0], [xa, y, E.z0]], k % 2 ? 'rgb(50,40,38)' : 'rgb(56,44,40)');
      decPolySK([[xa, y, E.z0], [xb, y, E.z0], [xb, y + E.sube + 30, E.z0], [xa, y + E.sube + 30, E.z0]], 'rgb(34,26,24)'); decPolySK([[xa, y, E.z0], [xb, y, E.z0], [xb, y + 2.5, E.z0], [xa, y + 2.5, E.z0]], 'rgb(120,96,80)'); }
    /* la zanca de debajo, con su canto encendido */
    const xb = E.x0 - E.n * E.paso; decPolySK([[E.x0, 34, E.z0], [xb, E.n * E.sube + 30, E.z0], [xb, E.n * E.sube + 140, E.z0], [E.x0, 140, E.z0]], 'rgb(22,16,16)'); decPolySK([[E.x0, 134, E.z0], [xb, E.n * E.sube + 134, E.z0], [xb, E.n * E.sube + 140, E.z0], [E.x0, 140, E.z0]], 'rgb(160,74,34)'); });
}
/* LA RUEDA Y SU PEANA; y el TUBO de la lava */
function psrRuedaSK(put_, t, D) {
  const Q = PSR_Q_SK, P = Q.PEANA, R = Q.RUEDA, A = PSR_SK, [cw, c0, c1] = P.caja, zA = P.z - P.fondo / 2, zB = P.z + P.fondo / 2;
  /* la peana: los costados (lisos, con la luz de abajo) y la cara de delante (pintada) */
  put_(P.z, () => { const sx = CAM.x < 0 ? -1 : 1, xc = sx * P.ancho / 2, xk = sx * cw / 2;
    decPolySK([[xc, -c0, zA], [xc, -c0, zB], [xc, 0, zB], [xc, 0, zA]], 'rgb(30,24,24)'); decPolySK([[xc, -24, zA], [xc, -24, zB], [xc, 0, zB], [xc, 0, zA]], 'rgb(96,48,28)');
    decPolySK([[xk, -c1, zA - 6], [xk, -c1, zB + 6], [xk, -c0, zB + 6], [xk, -c0, zA - 6]], 'rgb(36,28,28)'); decPolySK([[-cw / 2, -c0, zA - 6], [cw / 2, -c0, zA - 6], [cw / 2, -c0, zB + 6], [-cw / 2, -c0, zB + 6]], 'rgb(130,64,32)');
    if (CAM.y < -c1) decPolySK([[-cw / 2, -c1, zA - 6], [cw / 2, -c1, zA - 6], [cw / 2, -c1, zB + 6], [-cw / 2, -c1, zB + 6]], 'rgb(74,60,52)');
    decNitSK(() => vplane(A.peana, [-cw / 2, zA - 6.5], [cw / 2, zA - 6.5], -c1, 0)); });
  /* la rueda: el sprite girado (o.giro), y la luz de la lava en la mitad de abajo de la llanta, que no gira */
  put_(R.z, () => { if (R.z - CAM.z < 20) return; const c = PJ(R.x, -R.alto, R.z), s = PS(R.z), RS = A.rueda.width; if (Math.abs(c[0]) - RS * s > SW / 2) return;
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(c[0], c[1]); ctx.rotate(D.giro); ctx.drawImage(A.rueda, -RS / 2 * s, -RS / 2 * s, RS * s, RS * s); ctx.restore();
    ctx.save(); ctx.strokeStyle = `rgba(255,128,52,${.5 + .2 * D.respira})`; ctx.lineWidth = Math.max(1 / U, 2.2 * s); ctx.beginPath(); ctx.arc(c[0], c[1], (R.r - 1) * s, .15 * PI, .85 * PI); ctx.stroke();
    ctx.lineWidth = Math.max(1 / U, 1.4 * s); ctx.beginPath(); ctx.arc(c[0], c[1], 14 * s, .2 * PI, .8 * PI); ctx.stroke(); ctx.restore(); });
  /* el tubo: el fondo, la lava hasta su marca (con el menisco encendido y burbujas que suben), el frente (vidrio, abrazaderas, números) */
  const T = Q.TUBO; put_(T.z, () => { if (T.z - CAM.z < 20) return; const s = PS(T.z), h = T.a0 + clamp(D.lava, 0, 5) * 50 * (T.marcas[4] - T.a0) / 250;
    decNitSK(() => vplane(decTexSK(A.tuboFondo, 1), [T.x - T.r, T.z], [T.x + T.r, T.z], -T.a1, -T.a0));
    const p0 = PJ(T.x - T.r + 1.5, -h, T.z), p1 = PJ(T.x + T.r - 1.5, -T.a0, T.z); ctx.save(); ctx.fillStyle = 'rgb(232,96,22)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]);
    ctx.fillStyle = 'rgb(255,176,60)'; ctx.fillRect(p0[0] + (p1[0] - p0[0]) * .28, p0[1], (p1[0] - p0[0]) * .32, p1[1] - p0[1]); ctx.fillStyle = 'rgb(150,36,12)'; ctx.fillRect(p0[0], p0[1], (p1[0] - p0[0]) * .14, p1[1] - p0[1]); ctx.fillRect(p1[0] - (p1[0] - p0[0]) * .14, p0[1], (p1[0] - p0[0]) * .14, p1[1] - p0[1]);
    ctx.fillStyle = 'rgb(255,236,170)'; ctx.fillRect(p0[0], p0[1], p1[0] - p0[0], Math.max(1 / U, 2.5 * s));
    for (let k = 0; k < 4; k++) { const u = ((t * (.22 + hsh(k, 41) * .2) + hsh(k, 42)) % 1), y = lerp(-T.a0 - 6, -h + 4, u), q = PJ(T.x + (hsh(k, 43) - .5) * 12, y, T.z), r = Math.max(.8 / U, 2.2 * s); if (h - T.a0 < 12) break; ctx.fillStyle = 'rgba(255,240,180,.85)'; ctx.fillRect(q[0] - r / 2, q[1] - r / 2, r, r); }
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .3 + .12 * D.respira; const g = 60 * s, m = PJ(T.x, -h + 20, T.z); ctx.drawImage(A.blobLava, m[0] - g, m[1] - g, g * 2, g * 2); ctx.restore();
    decNitSK(() => vplane(decTexSK(A.tuboFrente, 1), [T.x - T.r - 6, T.z - 1], [T.x - T.r - 6 + A.tuboFrente.width, T.z - 1], -(T.a1 + 20), -(T.a1 + 20) + A.tuboFrente.height));
    /* el caño de abajo, que baja a la lava por dentro de la pasarela */
    decPolySK([[T.x - 4, -T.a0 + 16, T.z - 2], [T.x + 4, -T.a0 + 16, T.z - 2], [T.x + 4, 0, T.z - 2], [T.x - 4, 0, T.z - 2]], 'rgb(70,46,26)'); });
}
/* LAS JAMBAS: el MARCO al rojo (la derecha, donde SKI apoya la pierna) y la izquierda, fría; con su resplandor que respira y el vapor del tssss */
function psrMarcosSK(put_, t, D) {
  const Q = PSR_Q_SK, A = PSR_SK, M = Q.MARCO, MI = Q.MARCO_I;
  put_(M.z0, () => { decNitSK(() => { vplane(A.marcoF, [M.x0, M.z0], [M.x1, M.z0], -M.alto, Q.LAVA); if (CAM.x < M.x0) vplane(A.marcoL, [M.x0, Q.ZF], [M.x0, M.z0], -M.alto, Q.LAVA); });
    if (CAM.y < -M.alto) decPolySK([[M.x0, -M.alto, Q.ZF], [M.x1, -M.alto, Q.ZF], [M.x1, -M.alto, M.z0], [M.x0, -M.alto, M.z0]], 'rgb(120,86,48)');
    /* el calor: un resplandor rojo que late a la altura de la pasarela y abajo */
    const s = PS(M.z0), c = PJ((M.x0 + M.x1) / 2, 40, M.z0), k = .3 + .16 * D.respira + .05 * Math.sin(t * 7.3); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(k);
    ctx.drawImage(A.blobRojo, c[0] - 170 * s, c[1] - 260 * s, 340 * s, 520 * s); ctx.restore(); });
  put_(MI.z0, () => { decNitSK(() => { vplane(A.marcoIF, [MI.x0, MI.z0], [MI.x1, MI.z0], -MI.alto, Q.LAVA); if (CAM.x > MI.x1) vplane(A.marcoIL, [MI.x1, MI.z0], [MI.x1, Q.ZF], -MI.alto, Q.LAVA); }); });
  /* el vapor del tssss: bocanadas desde donde la pierna toca el marco, mientras está apoyada (D.tsss: [t0, t1]) */
  const ts = D.tsss; if (ts && t >= ts[0] && t < ts[1] + 3) { const [px, pa, pz] = D.borde.pie; put_(pz - 8, () => { ctx.save(); ctx.imageSmoothingEnabled = true;
    for (let k = 0; k < 9; k++) { const per = 1.4 + hsh(k, 51) * .8, u = ((t - ts[0]) / per + hsh(k, 52)) % 1, t0k = t - u * per; if (t0k < ts[0] || t0k > ts[1]) continue; const r = (8 + u * 46) * PS(pz), q = PJ(px - 6 + (hsh(k, 53) - .5) * 20 - u * 18, -(pa + u * 120), pz - 4);
      ctx.globalAlpha = .55 * Math.sin(u * PI) * (k % 2 ? 1 : .7); ctx.drawImage(A.blobVapor, q[0] - r, q[1] - r, r * 2, r * 2); } ctx.restore(); }); }
}

/* =====================================================================
   LO QUE SE ROMPE: el tramo del lado de Brann (x 360…760). o.rota 0…1:
     0 … .15  entero (el disparo le da en x 420: fogonazo, humo, chispas y una mancha de quemado; eso va por tiempo, D.disparo)
     .15 … .35  se parte: una grieta encendida junto al balcón, y el extremo de ese lado se vence 4° (los remaches saltan)
     .35 … .55  cede: gira sobre su arista derecha (la de la terraza) hasta 78°, como una trampilla: Brann resbala por ella
     .55 … .6   se arranca (la bisagra se rompe): Brann se queda agarrado al borde de la terraza
     .6 … 1     cae los 26 m (2,2 s, con la gravedad de verdad) girando, y en 1 llega a la lava (el plof: D.plof)
   psrRotaSK(t) da o.rota con las marcas del guion (SKRUE.disparo, parte, cede, cuelga) y psrTiemposSK() los instantes.
   ===================================================================== */
const PSR_CAE_SK = 2.2, PSR_SUELTA_SK = .25;
function psrTiemposSK() { const R = psrMarcasSK().RUE; if (!R) return null; const suelta = R.cuelga + PSR_SUELTA_SK;
  return { disparo: R.disparo, parte: R.parte, cede: R.cede, cuelga: R.cuelga, suelta, plof: +(suelta + PSR_CAE_SK).toFixed(3), apoya: R.apoya, crac: R.crac, planta: R.planta, caen: R.caen, alba: R.alba }; }
function psrRotaSK(t) { const R = psrMarcasSK().RUE; if (!R || t < R.disparo) return 0; const s = R.cuelga + PSR_SUELTA_SK;
  if (t < R.parte) return .15 * psrSegSK(t, R.disparo, R.parte); if (t < R.cede) return .15 + .2 * psrSegSK(t, R.parte, R.cede); if (t < R.cuelga) return .35 + .2 * psrSegSK(t, R.cede, R.cuelga);
  if (t < s) return .55 + .05 * psrSegSK(t, R.cuelga, s); return Math.min(1, .6 + .4 * (t - s) / PSR_CAE_SK); }
/* la postura del tramo: giro th (rad, sobre la arista de abajo de la terraza: x 760, y 34) y caída dy (cm) */
function psrTramoPoseSK(r) {
  if (r < .15) return { th: 0, dy: 0, dz: 0 }; if (r < .35) return { th: (r - .15) / .2 * .07, dy: 0, dz: 0 };
  if (r < .55) { const u = (r - .35) / .2; return { th: .07 + u * u * 1.29, dy: 0, dz: 0 }; } if (r < .6) { const u = (r - .55) / .05; return { th: 1.36 + u * .12, dy: u * 8, dz: 0 }; }
  const tau = (r - .6) / .4 * PSR_CAE_SK; return { th: 1.48 + tau * .8, dy: 8 + 490 * tau * tau, dz: -tau * 26 };
}
/* un punto del tramo (en sus coordenadas de siempre) ya girado y caído */
function psrTramoPtoSK(P, X, Y, Z) { const dx = X - PSR_Q_SK.TRAMO[1], dy = Y - PSR_Q_SK.GRUESO, c = Math.cos(P.th), s = Math.sin(P.th); return [PSR_Q_SK.TRAMO[1] + dx * c + dy * s, PSR_Q_SK.GRUESO - dx * s + dy * c + P.dy, Z + P.dz]; }
function psrTramoSK(put_, t, D) {
  const Q = PSR_Q_SK, [x3, x4] = Q.TRAMO, z0 = Q.Z0, zf = Q.ZF, G = Q.GRUESO, r = D.rota, P = psrTramoPoseSK(r), f = (X, Y, Z) => psrTramoPtoSK(P, X, Y, Z);
  if (r >= 1 || f(x3, 0, z0)[1] > Q.LAVA + 200) return;
  const ve = (n, p) => (CAM.x - p[0]) * n[0] + (CAM.y - p[1]) * n[1] + (CAM.z - p[2]) * n[2] > 0, c = Math.cos(P.th), s = Math.sin(P.th);
  const quemado = D.disparo != null && t >= D.disparo, k = r < .15 ? 0 : 1;                                           /* entero, la tapa y el canto los pinta la pasarela */
  put_(zf + 1.5, () => {
    if (k) { const nT = [-s, -c, 0], nB = [s, c, 0], nL = [-c, s, 0];
      if (ve(nB, f(x3, G, 880))) decPolySK([f(x3, G, z0), f(x4, G, z0), f(x4, G, zf), f(x3, G, zf)], 'rgb(20,13,12)');
      if (ve(nL, f(x3, 17, 880))) { const pts = [f(x3, 0, zf), f(x3, 0, z0), f(x3, G, z0), f(x3, G, zf)]; decPolySK(pts, 'rgb(46,30,24)'); }
      /* de canto (casi colgando) la tapa es una raya: un polígono liso en vez de triángulos con textura casi degenerados (son carísimos) */
      const area = Q4 => { const S = Q4.map(p => PJ(...p)); let A = 0; for (let i = 0; i < 4; i++) { const a = S[i], b = S[(i + 1) % 4]; A += a[0] * b[1] - b[0] * a[1]; } return Math.abs(A / 2); };
      if (ve(nT, f(x3 + 200, 0, 880))) { const Q4 = [f(x3, 0, zf), f(x4, 0, zf), f(x4, 0, z0), f(x3, 0, z0)]; if (area(Q4) > 900) decNitSK(() => quad3T(PSR_SK.chapaT, ...Q4, { nu: 4, nv: 3 })); else decPolySK(Q4, 'rgb(64,46,38)'); }
      if (CAM.z < z0) decNitSK(() => quad3T(PSR_SK.canto[1], f(x3, 0, z0), f(x4, 0, z0), f(x4, G, z0), f(x3, G, z0), { nu: 4, nv: 1 })); }
    /* el quemado del cañonazo y la grieta (en la tapa, giran con ella) */
    if (quemado && CAM.y < f(420, 0, 830)[1]) { const pts = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, rr = 38 * (.75 + .4 * hsh(i, 61)); pts.push(f(420 + Math.cos(a) * rr, -.6, 830 + Math.sin(a) * rr * 1.3)); } decPolySK(pts, 'rgba(12,8,8,.8)'); }
    if (r >= .15 && r < .6) { const kk = clamp((r - .15) / .06), pts = []; for (let i = 0; i <= 10; i++) { const z = lerp(z0, zf, i / 10); pts.push(f(382 + (i % 2 ? 9 : -6) + hsh(i, 62) * 6, -.8, z)); }
      ctx.save(); ctx.lineJoin = 'round'; for (const [col, w] of [['rgba(255,120,40,.8)', 4], ['rgb(255,226,150)', 1.6]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1 / U, w * PS(880)); ctx.beginPath(); pts.slice(0, Math.max(2, Math.round(kk * 11))).forEach((p, i) => { const q = PJ(...p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); } ctx.restore(); }
  });
  /* la barandilla del tramo: mientras está casi a nivel va delante de la gente (z 764); al ceder, con el tramo */
  psrBarandaSK(put_, [[x3, z0 + 4], [x4, z0 + 4]], { f: p => f(p[0], p[1], p[2]), zPut: r < .35 ? z0 + 3 : zf + 1.4 });
}
/* los bordes del hueco, desde que se arranca: los dientes de chapa del lado del balcón (aún calientes del cañonazo) y la bisagra rota del lado
   de la terraza, de la que cuelga Brann (D.borde.mano) */
function psrBordesSK(put_, t, D) {
  if (D.rota < .55) return; const Q = PSR_Q_SK, [x3, x4] = Q.TRAMO, z0 = Q.Z0, zf = Q.ZF, G = Q.GRUESO, cal = D.cede != null ? clamp(1 - (t - D.cede) / 25) : .3;
  put_(z0 + .3, () => { const pts = [[x3, 0, zf]]; for (let i = 0; i <= 12; i++) { const z = lerp(zf, z0, i / 12), d = (i % 2 ? 22 : 5) + hsh(i, 71) * 10; pts.push([x3 + d, d * .25, z]); } pts.push([x3, 0, z0]);
    if (CAM.y < 0) decPolySK(pts, 'rgb(40,32,30)'); ctx.save(); ctx.strokeStyle = `rgba(255,${120 + 80 * cal},60,${.35 + .5 * cal})`; ctx.lineWidth = Math.max(1 / U, 2 * PS(880)); ctx.beginPath(); pts.forEach((p, i) => { const q = PJ(...p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore();
    decPolySK([[x3, 0, z0], [x3 + 26, 4, z0], [x3 + 20, 64, z0 - 3], [x3 + 2, G, z0]], 'rgb(36,26,24)');
    /* la bisagra arrancada: una pestaña de chapa doblada hacia abajo, con sus remaches */
    for (const [za, zb] of [[790, 850], [905, 975]]) { decPolySK([[x4, G - 2, za], [x4, G - 2, zb], [x4 - 16, G + 50, zb], [x4 - 22, G + 44, za]], 'rgb(52,40,36)'); decPolySK([[x4 - 16, G + 44, za], [x4 - 16, G + 50, zb], [x4 - 22, G + 50, zb], [x4 - 22, G + 44, za]], 'rgb(170,86,40)'); }
    decPolySK([[x4, 0, zf], [x4, 0, z0], [x4 - 4, 3, z0], [x4 - 4, 3, zf]], 'rgb(110,96,86)'); });
}
/* el cañonazo (D.disparo): fogonazo, humo que sube y se abre, chispas y trozos de chapa (todo función de t) */
function psrDisparoSK(put_, t, D) {
  if (D.disparo == null || t < D.disparo || t > D.disparo + 4) return; const e = t - D.disparo, [x, y, z] = PSR_Q_SK.IMPACTO;
  put_(z - 12, () => { const s = PS(z), c = PJ(x, y - 20, z); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    if (e < .35) { const k = 1 - e / .35, rf = (120 + e * 600) * s; ctx.globalAlpha = k; ctx.drawImage(PSR_SK.blobBlanco, c[0] - rf, c[1] - rf, rf * 2, rf * 2); ctx.drawImage(PSR_SK.blobLava, c[0] - rf * 2, c[1] - rf * 2, rf * 4, rf * 4); }
    ctx.globalAlpha = 1; for (let k = 0; k < 18; k++) { const v = 280 + hsh(k, 81) * 520, an = -PI * (.1 + .8 * hsh(k, 82)), ee = Math.min(e, 1.2), hx = Math.cos(an) * v * ee * (hsh(k, 83) < .5 ? -1 : 1), hy = Math.sin(an) * v * ee + 490 * ee * ee, a = clamp(1 - e / 1.1);
      if (a < .02) break; const q = PJ(x + hx, y + hy, z - 30 + hsh(k, 84) * 60), q2 = PJ(x + hx * .93, y + hy * .93 - 4, z); ctx.strokeStyle = `rgba(255,${190 + 60 * hsh(k, 85)},120,${a})`; ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(q2[0], q2[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    ctx.globalCompositeOperation = 'source-over';
    for (let k = 0; k < 7; k++) { const v = 200 + hsh(k, 86) * 260, an = -PI * (.25 + .5 * hsh(k, 87)), ee = Math.min(e, 3), hx = Math.cos(an) * v * ee, hy = Math.sin(an) * v * ee + 490 * ee * ee; const q = PJ(x + hx, y + hy, z - 20), w = (6 + hsh(k, 88) * 8) * s;
      if (q[1] > 520) continue; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(e * (4 + k)); ctx.fillStyle = 'rgb(30,24,22)'; ctx.fillRect(-w, -w * .4, w * 2, w * .8); ctx.restore(); }
    ctx.imageSmoothingEnabled = true; for (let k = 0; k < 6; k++) { const ee = e - k * .08; if (ee < 0) continue; const r = (50 + ee * 90 + k * 14) * s, q = PJ(x + (hsh(k, 89) - .5) * 80 + ee * 30, y - 30 - ee * 70 - k * 10, z - 10);
      ctx.globalAlpha = clamp(.7 * (1 - ee / 3.6)); ctx.drawImage(PSR_SK.blobHumo, q[0] - r, q[1] - r, r * 2, r * 2); }
    ctx.restore(); });
}
/* las ascuas que suben del lago (cientos de chispas en bucle, a la lista cada una en su z: los personajes las tapan) */
function psrAscuasSK(put_, t, D, n = 70) {
  const Q = PSR_Q_SK;
  for (let i = 0; i < n; i++) { const z = 260 + hsh(i, 91) * 900, per = 9 + hsh(i, 92) * 9, u = ((t / per + hsh(i, 93)) % 1), y = Q.LAVA - u * 3500, x = CAM.x + (hsh(i, 94) - .5) * 3400 + Math.sin(t * .8 + i) * 40 + u * 120;
    if (z - CAM.z < 40) continue; const s = PS(z), p = PJ(x, y, z); if (p[1] < -520 || p[1] > 520 || Math.abs(p[0]) > SW / 2) continue;
    put_(z, () => { const a = Math.sin(u * PI) * (.55 + .45 * Math.sin(t * 9 + i * 3)), w = Math.max(1 / U, (2 + hsh(i, 95) * 2.5) * s); ctx.fillStyle = `rgba(255,${150 + 90 * hsh(i, 96)},70,${clamp(a)})`; ctx.fillRect(p[0] - w / 2, p[1] - w / 2, w, w); }); }
}
/* EL RAYO DEL ALBA: entra por la boca del cráter de E5, pasa rozando la cresta y cruza hasta la terraza (D.rayo 0…1), con el polvo dentro y su mancha en el suelo */
function psrRayoSK(t, D) {
  const k = D.rayo; if (k < .01) return; const RY = PSR_Q_SK.RAYO, A = RY.desde, B = RY.a, u = sm(k), Bx = [lerp(A[0], B[0], .25 + .75 * u), lerp(-A[1], B[1], .25 + .75 * u), lerp(A[2], B[2], .25 + .75 * u)];
  const pa = PJ(A[0], -A[1], A[2]), pb = PJ(...Bx), dx = pb[0] - pa[0], dy = pb[1] - pa[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, ra = RY.r0 * PS(A[2]), rb = RY.r1 * PS(Bx[2]);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(pa[0], pa[1], pb[0], pb[1]); g.addColorStop(0, `rgba(255,170,200,${.05 * k})`); g.addColorStop(.7, `rgba(255,180,206,${.2 * k})`); g.addColorStop(1, `rgba(255,200,214,${.2 * k * clamp((u - .8) / .2)})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pa[0] + nx * ra, pa[1] + ny * ra); ctx.lineTo(pb[0] + nx * rb, pb[1] + ny * rb); ctx.lineTo(pb[0] - nx * rb, pb[1] - ny * rb); ctx.lineTo(pa[0] - nx * ra, pa[1] - ny * ra); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = .5 * k; ctx.beginPath(); ctx.moveTo(pa[0] + nx * ra * .4, pa[1] + ny * ra * .4); ctx.lineTo(pb[0] + nx * rb * .45, pb[1] + ny * rb * .45); ctx.lineTo(pb[0] - nx * rb * .45, pb[1] - ny * rb * .45); ctx.lineTo(pa[0] - nx * ra * .4, pa[1] - ny * ra * .4); ctx.closePath(); ctx.fillStyle = `rgba(255,190,210,${.12 * k * clamp((u - .7) / .3)})`; ctx.fill();
  ctx.globalAlpha = 1; if (u > .9) decCharcoSK(B[0], 0, B[2], 230, [255, 176, 200], .55 * k);
  /* el polvo en el rayo */
  for (let i = 0; i < 46; i++) { const v = (hsh(i, 101) + t * (.008 + hsh(i, 102) * .01)) % 1; if (v > .25 + .75 * u) continue; const w = (hsh(i, 103) - .5) * 1.6, p = [lerp(pa[0], pb[0], v) + nx * w * lerp(ra, rb, v) + Math.sin(t * .7 + i) * 3, lerp(pa[1], pb[1], v) + ny * w * lerp(ra, rb, v) + Math.cos(t * .5 + i) * 3];
    const a = k * (.5 + .5 * Math.sin(t * 2 + i * 1.7)) * .8, sz = Math.max(1 / U, 1.4 / U); ctx.fillStyle = `rgba(255,236,240,${a})`; ctx.fillRect(p[0], p[1], sz, sz); }
  ctx.restore();
}

/* =====================================================================
   1 · LA PASARELA (psrPasarelaSK) y 2 · EL LAGO (psrLagoSK)
   o: { alba 0…1 (de serie albaSK(t)), lava 0…5 (lavaSK(t)), rota 0…1 (psrRotaSK(t)), giro (rad, la rueda; 0), rayo 0…1 (de serie, de SKRUE.alba
        − 0,2 a + 1,4; fuera del capítulo, del alba), disparo (t0 del cañonazo; SKRUE.disparo), plof (t0 del tramo en la lava; psrTiemposSK().plof),
        tsss ([t0, t1]: el vapor donde la pierna toca el marco; [SKRUE.apoya, SKRUE.caen]), calor (1: cuánto deforma el calor la lava),
        ascuas (70), fondo ((t, D) => … : otro fondo por encima de la cresta; si existe fraFondoSK, ese), items, post, tono, vig }
   D: { fin, luz(x, y, z) → {k, col}, luzSK, altoSK(x, z), opcSK(x, z, extra) (y, luz, borde, sombra: listo para skiSK / monstruoSK), alba, lava,
        rota, rayo, respira, hueco (x0, x1: o null mientras no se ha roto), enHueco(x, z), y los SITIOS (ver psrSitiosSK) }
   ===================================================================== */
function psrSitiosSK() {
  const Q = PSR_Q_SK, R = Q.RUEDA, E = Q.ESC;
  return {
    /* la guardia: SKI y Pim sentados al pie de la rueda (de espaldas a la peana); SKI de pie delante de ella (mira a la escalera) */
    suelo: { skiSentado: [-50, 664], pimSentado: [52, 662], skiDePie: [0, 590], pliego: [-330, 560], brusca: [-150, 600], rescoldo: [-980, 640], chispa: [-900, 610] },
    /* el corro de la pelea: un círculo de radio 190 alrededor de la peana (0, 720); corro(a) con a en rad (0 delante, PI/2 a la derecha) */
    corro: a => [Math.sin(a) * 190, 720 - Math.cos(a) * 190],
    /* la fila ante Pliego (seis trasgos, el primero junto a SKI; caen hacia la izquierda, −x, en dominó: filaClacsSK()) */
    fila: [0, 1, 2, 3, 4, 5].map(i => [-430 - 72 * i, 566]), filaHacia: -1, filaEmpuja: [-370, 566],
    /* la Compañía cuando llega y se ríe (doce sitios, al lado de la escalera y alrededor del balcón) y Brann al fondo, haciendo cuentas */
    compania: [[-1180, 900], [-1080, 800], [-980, 930], [-900, 820], [-800, 900], [-720, 790], [-640, 930], [-560, 820], [-480, 900], [-430, 640], [-360, 860], [-260, 960]],
    brann: { cuentas: [610, 900], llega: [-900, 860] },
    /* el cañón de campaña: apunta a +x, al tramo (el impacto, en x 420) */
    canon: { x: -640, z: 880, dir: 1, impacto: Q.IMPACTO.slice() },
    /* la escalera: escalera(u) → [x, alto, z] (u 0 abajo … 1 arriba, en el rellano), para la fila que sube */
    escalera: u => { const k = (1 - clamp(u)) * E.n; return [E.x0 - k * E.paso - E.paso / 2 * (u < 1 ? 1 : 0), -k * E.sube, 930]; },
    /* EL BORDE del que cuelga Brann (el lado de la terraza del hueco, x 760): la mano de Brann, SKI tumbado (cabeza hacia el hueco, pies al marco)
       y el pie de SKI contra el marco al rojo; luego, donde caen los dos de espaldas, y Ganga en el suelo */
    borde: { x: Q.TRAMO[1], mano: [764, 0, 880], brann: [722, 880], ski: [838, 880], skiCabeza: [778, 12, 880], pie: [918, 22, 880], lado: -1 },
    caen: { ski: [880, 850], brann: [1090, 880] }, ganga: [820, 812],
    marco: { x0: Q.MARCO.x0, x1: Q.MARCO.x1, z0: Q.MARCO.z0, z1: Q.ZF, cara: [Q.MARCO.x0, 0, 900] },
    rueda: { x: R.x, z: R.z, alto: R.alto, r: R.r, peana: [Q.PEANA.x, Q.PEANA.z] }, tubo: { x: Q.TUBO.x, z: Q.TUBO.z, alto: lava => Q.TUBO.a0 + clamp(lava, 0, 5) * 50 },
    hueco: Q.TRAMO.slice(), impacto: Q.IMPACTO.slice(), plof: [Q.PLOF[0], -Q.LAVA, Q.PLOF[1]],
  };
}
function psrPasarelaSK(put_, t, o = {}) {
  psrPintaSK(); const Q = PSR_Q_SK, M = psrMarcasSK(), R = M.RUE, TT = psrTiemposSK();
  const alba = clamp(o.alba ?? (R && typeof albaSK === 'function' ? albaSK(t) : 0)), lava = clamp(o.lava ?? (R && typeof lavaSK === 'function' ? lavaSK(t) : 1), 0, 5), rota = clamp(o.rota ?? psrRotaSK(t));
  const rayo = clamp(o.rayo ?? (R ? sm(psrSegSK(t, R.alba - .2, R.alba + 1.4)) : clamp((alba - .985) / .015))), respira = psrRespiraSK(t);
  const D = { ...psrSitiosSK(), alba, lava, rota, rayo, respira, giro: o.giro ?? 0, disparo: o.disparo ?? (TT ? TT.disparo : null), plof: o.plof ?? (TT ? TT.plof : null), cede: TT ? TT.cede : null,
    tsss: o.tsss ?? (TT ? [TT.apoya, TT.caen] : null), lago: !!o.lago };
  D.hueco = rota >= .35 ? Q.TRAMO.slice() : null; D.enHueco = (x, z) => !!D.hueco && x > D.hueco[0] && x < D.hueco[1] && z > Q.Z0 && z < Q.ZF;
  const cab = o.cab ?? (PSR_SK.cab && CAM.x === 0 && CAM.y === 0 && CAM.z === 0 ? PSR_SK.cab : null), Rc = cab ? psrCabRotSK(cab) : null; D.cab = cab;
  D.ponSK = (x, alto, z) => { if (!Rc) return { x, z, y: alto }; const r = Rc(x, -alto, z); return { x: r[0], z: r[2], y: -r[1] }; };
  lightsBegin(); T0();
  if (cab) psrLagoCabSK(put_, t, D, o);
  else { const sZ = PS(Q.ZF), yTop = CAM.y + (-520 - CAM.ty) / sZ;                       /* lo más alto que se ve en el plano de la compuerta */
    if (yTop < -Q.CRESTA + 10 || o.fondo) { const yc = PJ(0, -Q.CRESTA, Q.ZF)[1], yr = PJ(0, -4200, Q.ZF)[1], yt = PJ(0, -Q.TORRE, Q.ZF)[1], xa = PJ(Q.GX0, 0, Q.ZF)[0], xb = PJ(Q.GX1, 0, Q.ZF)[0], xA = PJ(Q.TORRES[0][0], 0, Q.ZF)[0], xB = PJ(Q.TORRES[1][1], 0, Q.ZF)[0];
      ctx.save(); ctx.fillStyle = 'rgb(14,10,12)'; ctx.fillRect(-SW / 2 - 2, Math.max(-522, yr), SW + 4, 1044);        /* solo se pinta el cielo y la Fragua por encima de la cresta (y de las rocas) */
      ctx.beginPath(); ctx.rect(-SW / 2 - 4, -524, SW + 8, Math.max(0, yr + 526)); ctx.rect(xA, -524, Math.max(0, xB - xA), Math.max(0, yt + 526)); ctx.rect(xa, -524, Math.max(0, xb - xa), Math.max(0, yc + 528)); ctx.clip(); psrCieloSK(t, alba); psrFondoSK(t, D, o); ctx.restore(); T0(); } else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(14,10,12)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
    psrCompuertaSK(t, D); psrLagoPlanoSK(t, D, o);
    psrPasarelaPiezasSK(put_, t, D); psrEscaleraSK(put_, t); psrRuedaSK(put_, t, D); psrMarcosSK(put_, t, D); psrTramoSK(put_, t, D); psrBordesSK(put_, t, D); psrDisparoSK(put_, t, D); psrAscuasSK(put_, t, D, o.ascuas ?? 70); }
  /* la luz: la de la lava, de abajo (respira); roja junto al marco; rosa dentro del rayo; y la del tubo */
  const LC = Q.COL, luz = (x, y, z) => { let k = .3 + .12 * respira, col = LC.lava; const dm = Math.hypot(Math.max(0, Q.MARCO.x0 - x, x - Q.MARCO.x1), Math.max(0, Q.MARCO.z0 - z)), km = .78 * Math.exp(-Math.pow(dm / 140, 2)) * (y > -260 ? 1 : .5);
    if (km > k) { k = km; col = LC.rojo; } if (rayo > .01) { const kr = .85 * rayo * Math.exp(-Math.pow(Math.hypot(x - Q.RAYO.a[0], z - Q.RAYO.a[2]) / 230, 2)); if (kr > k * .8) { k = Math.max(k, kr); col = LC.rosa; } }
    const kt = .4 * Math.exp(-Math.pow(Math.hypot(x - Q.TUBO.x, z - Q.TUBO.z) / 110, 2)); if (kt > k) { k = kt; col = LC.lava; } return { k, col }; };
  const altoSK = (x, z) => { const E = Q.ESC; if (x < E.x0 && x > E.x0 - E.n * E.paso && z > E.z0 - 10) return -Math.ceil((E.x0 - x) / E.paso) * E.sube; return 0; };
  D.luz = luz; D.altoSK = altoSK;
  D.opcSK = (x, z, ex) => { const L = luz(x, -80, z), ka = clamp((alba - .35) / .3), roja = L.col === LC.rojo, rosa = L.col === LC.rosa;
    const ld = x < Q.MARCO.x0 && roja ? 'der' : 'izq', lo = ld === 'der' ? 'izq' : 'der';
    const borde = [{ col: roja ? [255, 104, 48] : [255, 150, 74], a: roja ? .95 : .66 + .15 * respira, lado: ld }, { col: [255, 132, 60], a: .2, lado: lo },
      { col: rosa || alba > .97 ? [255, 206, 222] : [160, 190, 250], a: .45 + .25 * ka + (rosa ? .2 : 0), lado: 'arriba' }];
    return { y: altoSK(x, z), luz: [clamp(.86 + .1 * alba + L.k * .06), { col: L.col, a: Math.min(.07, L.k * .08), modo: 'screen' }], borde, sombraCol: '12,4,2', sombraA: cab ? 0 : .5, ...ex }; };
  D.fin = decCierreSK(o, { tono: alba > .9 ? [255, 236, 238] : alba > .4 ? [240, 238, 250] : [255, 234, 216], vig: .7 + .1 * clamp(1 - alba / .35), antesLuz: () => psrLucesSK(t, D) });
  return decConItemsSK(D, put_, t, o);
}
/* lo que va encima de todo antes del postFx: la lava que alumbra desde abajo, la noche arriba (o el azul, o el rosa) y el rayo */
function psrLucesSK(t, D) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  let g = ctx.createLinearGradient(0, H, 0, H * .55); g.addColorStop(0, `rgba(255,96,30,${(.22 + .08 * D.respira) * (1 - .35 * D.alba)})`); g.addColorStop(1, 'rgba(255,96,30,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, H * .55, W, H * .45);
  if (D.alba > .35) { const k = clamp((D.alba - .35) / .4) * .14, col = D.alba > .9 ? PSR_Q_SK.COL.rosa : PSR_Q_SK.COL.azul; g = ctx.createLinearGradient(0, 0, 0, H * .5); g.addColorStop(0, cssc(col, k)); g.addColorStop(1, cssc(col, 0)); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .5); }
  ctx.restore(); T0(); if (!D.cab) psrRayoSK(t, D);
}
/* el lago en primer plano (el picado y el contrapicado): la misma pasarela con más costras abiertas y burbujas */
function psrLagoSK(put_, t, o = {}) { return psrPasarelaSK(put_, t, { ...o, lago: true }); }

/* =====================================================================
   ENCUADRES (PSR_ENC_SK): [x, z, ps, yc, sy, cz, cy (, tx)] = los argumentos de cEnc más el desplazamiento del punto de fuga.
   camSet(psrCamSK(PSR_ENC_SK.pasarela.general)) · psrCamSK(a, b, u) mueve la cámara entre dos.
   ===================================================================== */
const PSR_ENC_SK = {
  pasarela: {
    general: [0, 760, .64, -60, 70, -1500, -330],            /* la pelea entera: de la escalera a la terraza, la compuerta que sube y que baja */
    vertigo: [100, 900, .21, 700, -40, -4200, -1400],         /* la altura: la pasarela arriba, la compuerta que baja 26 m y la lava abajo */
    guardia: [10, 664, 2.05, -60, 120, 60, -92],              /* de noche: SKI y Pim sentados al pie de la rueda; el tubo a la derecha */
    guardiaAncho: [60, 700, 1.15, -100, 110, -300, -150],     /* la guardia con la compuerta y la escalera a lo lejos */
    depie: [0, 600, 1.7, -80, 60, -200, -110],               /* SKI de pie delante de la rueda */
    contraRueda: [0, 684, 1.45, -135, 180, 330, -20, 0],     /* contrapicado de la rueda desde el suelo: la compuerta y la boca encima */
    tubo: [240, 978, 3.3, -170, 0, 640, -170],               /* el tubo y sus cinco marcas */
    tuboRueda: [130, 860, 1.9, -150, 40, 380, -150],          /* la rueda y el tubo juntos */
    escalera: [-2820, 930, .92, -220, 40, -1960, -290],        /* la fila que sube */
    fila: [-560, 566, 1.55, -60, 70, -320, -100],             /* la fila ante Pliego (y el dominó) */
    corro: [0, 720, 1.05, -70, 80, -480, -230],               /* la persecución alrededor de la rueda */
    canon: [-360, 820, 1.15, -70, 60, -620, -140],            /* el cañón y la pasarela al fondo */
    cuentas: [600, 900, 1.6, -150, 40, 120, -170],            /* Brann al fondo, haciendo cuentas */
    hueco: [520, 860, .9, 40, 20, -900, -280],               /* el tramo que cae y el hueco en medio */
    borde: [790, 880, 1.9, 0, 30, 270, -130],                /* SKI asomado al borde, Brann colgando */
    marco: [870, 880, 3.4, 30, 40, 560, -40],                /* EL PLANO: la pierna contra el marco al rojo (el tssss y el crac) */
    marcoAncho: [840, 880, 2.2, 20, 60, 400, -70],           /* la palanca: SKI entero, Brann y el marco */
    caen: [960, 865, 1.15, -20, 90, 120, -120],                /* caen los dos de espaldas en la terraza */
    alba: [520, 860, .78, -160, 0, -1100, -60],              /* el rayo rosa que entra y cruza hasta la terraza */
  },
  lago: {
    picado: { cab: [770, -380, 700, 1.2], zoom: 1, ty: 0 },        /* EL PLANO (cámara inclinada 69° abajo): SKI asomado arriba, Brann colgando, la compuerta que baja y la lava */
    picadoAlto: { cab: [760, -950, 560, 1.22], zoom: .9, ty: 0 },  /* el mismo, más alto: el lago entero debajo */
    contra: { cab: [740, 2300, 660, -1.47], zoom: 2.4, ty: 0 },     /* EL PLANO (83° arriba, desde la lava): Brann colgando contra la chimenea del lago */
    contraLejos: { cab: [620, 2350, -1800, -.75], zoom: .85, ty: 0 }, /* desde la lava, más lejos: la pasarela entera arriba y la compuerta */
    raso: [400, 600, .5, 2500, 200, -1400, 2360],              /* a ras de la lava, hacia la compuerta */
  },
};
function psrCamSK(e, b, u) {
  if (e && e.cab) { const k = b && b.cab ? (u ?? 0) : 0, L = (p, q) => lerp(p, q ?? p, k), bb = b && b.cab ? b : {};
    PSR_SK.cab = e.cab.map((v, i) => L(v, bb.cab ? bb.cab[i] : v)); return { x: 0, y: 0, z: 0, zoom: L(e.zoom ?? 1, bb.zoom), tx: L(e.tx || 0, bb.tx), ty: L(e.ty || 0, bb.ty) }; }
  PSR_SK.cab = null; if (!Array.isArray(e)) return e; const q = b ? e.map((v, i) => lerp(v, b[i] ?? v, u ?? 0)) : e, c = cEnc(q[0], q[1], q[2], q[3], q[4], q[5], q[6]); c.tx = (b ? lerp(e[7] || 0, b[7] || 0, u ?? 0) : e[7]) || 0; return c; }

/* =====================================================================
   2b · EL LAGO CON LA CÁMARA INCLINADA: el motor no inclina la cámara, así que para EL PICADO (mirando abajo, Brann colgando, la lava al fondo)
   y EL CONTRAPICADO desde la lava (mirando arriba: Brann contra la boca del cráter) se gira EL MUNDO alrededor de la cámara: cada punto pasa
   por psrCabRotSK y la cámara del motor queda en el origen mirando a +z. Lo que se pinta así: el lago, la compuerta y sus rocas, el fondo de
   más allá de la cresta, la boca del cráter, el marco al rojo, las ménsulas, las losas de la pasarela (con el hueco), el balcón y la barandilla.
   (La rueda, el tubo y la escalera no salen en estos planos.) Los personajes se ponen con D.ponSK(x, alto, z) → {x, z, y} (ver psrPasarelaSK).
   El encuadre es un objeto: { cab: [x, y, z, cabeceo], zoom, tx, ty } (y de la cámara hacia abajo, como el motor: −380 = 3,8 m sobre el piso;
   cabeceo en radianes: + mira abajo, − mira arriba). camSet(psrCamSK(PSR_ENC_SK.lago.picado)) deja la cámara en el origen y apunta el giro.
   ===================================================================== */
function psrCabRotSK(c) { const [px, py, pz, ph] = c, cs = Math.cos(ph), sn = Math.sin(ph); return (x, y, z) => { const dy = y - py, dz = z - pz; return [x - px, dy * cs - dz * sn, dy * sn + dz * cs]; }; }
/* planos por tiras con la cámara inclinada: con cabeceo (sin alabeo), las líneas de z constante de un plano horizontal y las de y constante de un
   plano de z constante siguen siendo filas de pantalla; cada fila es una tira de textura escalada (drawImage sin recorte, lo más barato que hay).
   psrTirasHCabSK(T, c, {x0, x1, z0, z1, y}, wob): la fila 0 de la textura es z1 (el fondo). psrTirasVCabSK(T, c, {x0, x1, y0, y1, z}). */
function psrTirasCabSK(T, c, R, vert, wob = 0, t = 0) {
  const [px, py, pz, ph] = c, K = FOC * CAM.zoom, cs = Math.cos(ph), sn = Math.sin(ph), iw = T.c.width, ih = T.c.height, LW = R.x1 - R.x0;
  const d0 = vert ? R.z - pz : R.y - py; if (Math.abs(d0) < 2) return;
  /* para la fila Y: s = profundidad (a lo largo del eje de la cámara) y w = la coordenada que varía en la textura (z del plano horizontal, y del vertical) */
  const fila = Y => { const v = (Y - CAM.ty) / K, Dy = v * cs + sn, Dz = -v * sn + cs, s = d0 / (vert ? Dz : Dy); if (!(s > 2) || !isFinite(s)) return null; return { s, w: vert ? py + s * Dy : pz + s * Dz }; };
  const w0 = vert ? R.y0 : R.z1, w1 = vert ? R.y1 : R.z0, WD = w1 - w0;
  ctx.save(); ctx.imageSmoothingEnabled = false;
  for (let Y = -522; Y < 522;) { const A = fila(Y); if (!A) { Y += 3; continue; } const fa = (A.w - w0) / WD; if (fa < -.002 || fa > 1.002) { Y += Math.max(1.4, Math.min(6, 1.4 + 1600 / A.s)); continue; }
    const hb = clamp(1.4 + 1800 / A.s, 1.4, 6), Y2 = Math.min(522, Y + hb), B = fila(Y2) || A, s = (A.s + B.s) / 2, wm = (A.w + B.w) / 2;
    const wb = wob ? (Math.sin(t * 2.1 + wm * .011) * 4 + Math.sin(t * 3.4 - wm * .027) * 2) * wob : 0, xl = px + (-SW / 2 - 2 - CAM.tx) * s / K + wb, xr = px + (SW / 2 + 2 - CAM.tx) * s / K + wb;
    const u0 = (xl - R.x0) / LW * iw, u1 = (xr - R.x0) / LW * iw, v0 = clamp(fa * ih, 0, ih - .3), v1 = clamp((B.w - w0) / WD * ih, 0, ih), cu0 = Math.max(0, u0), cu1 = Math.min(iw, u1);
    const va = Math.min(v0, v1), vb = Math.max(v0, v1, va + .3);
    if (cu1 > cu0) { const X0 = -SW / 2 - 2 + (cu0 - u0) / (u1 - u0) * (SW + 4), X1 = -SW / 2 - 2 + (cu1 - u0) / (u1 - u0) * (SW + 4); ctx.drawImage(T.c, cu0, va, Math.max(.3, cu1 - cu0), Math.min(ih, vb) - va, X0, Y, X1 - X0, Y2 - Y + .5); }
    Y = Y2; }
  ctx.restore();
}
const psrTirasHCabSK = (T, c, R, wob, t) => psrTirasCabSK(T, c, R, false, wob, t), psrTirasVCabSK = (T, c, R) => psrTirasCabSK(T, c, R, true);
/* la pared de la compuerta (el plano z = ZF: rocas, compuerta y la roca lisa de más allá) por filas de pantalla: con cabeceo, sus líneas
   de y constante también son filas; tres o cuatro tiras de textura por fila en vez de cientos de triángulos recortados */
function psrParedTirasCabSK(t, c) {
  const Q = PSR_Q_SK, A = PSR_SK, [px, py, pz, ph] = c, dz = Q.ZF - pz; if (dz < 20) return;
  const K = FOC * CAM.zoom, cs = Math.cos(ph), sn = Math.sin(ph), C = -Q.CRESTA, OSC = 'rgb(16,10,11)', TIB = 'rgb(30,14,11)';
  const fila = Y => { const v = (Y - CAM.ty) / K, Dz = -v * sn + cs; if (Dz <= 1e-4) return null; const s = dz / Dz; return { s, y: py + s * (v * cs + sn) }; };
  const X = (x, s) => CAM.tx + (x - px) * K / s;
  ctx.save(); ctx.imageSmoothingEnabled = false;
  const tira = (T, x0, x1, yA, yB, r0, r1, Y, Y2) => { const sA = r0.s, sB = r1.s, sm_ = (sA + sB) / 2, Xa = Math.max(-SW / 2 - 2, X(x0, sm_)), Xb = Math.min(SW / 2 + 2, X(x1, sm_)); if (Xb <= Xa) return;
    if (!T) { ctx.fillRect(Xa, Y, Xb - Xa, Y2 - Y + .5); return; }
    const iw = T.c.width, ih = T.c.height, u0 = (px + (Xa - CAM.tx) * sm_ / K - x0) / (x1 - x0) * iw, u1 = (px + (Xb - CAM.tx) * sm_ / K - x0) / (x1 - x0) * iw;
    const v0 = clamp((r0.y - yA) / (yB - yA) * ih, 0, ih - .3), v1 = clamp((r1.y - yA) / (yB - yA) * ih, v0 + .3, ih); ctx.drawImage(T.c, u0, v0, Math.max(.3, u1 - u0), v1 - v0, Xa, Y, Xb - Xa, Y2 - Y + .5); };
  for (let Y = -522; Y < 522;) { const r0 = fila(Y); if (!r0) { Y += 3; continue; } const hb = clamp(2 + 1600 / r0.s, 2, 6), Y2 = Math.min(522, Y + hb), r1 = fila(Y2) || r0, y = (r0.y + r1.y) / 2;
    if (y > Q.LAVA || y < -6000) { Y = Y2; continue; }
    const roca = y >= -1600, b = y >= 700 ? 1 : 0, yR = b ? [700, Q.LAVA] : [-1600, 700], [RI, RD] = Q.ROCA;
    ctx.fillStyle = roca ? TIB : OSC; tira(null, -12000, RI[0], 0, 1, r0, r1, Y, Y2); tira(null, RD[1], 12000, 0, 1, r0, r1, Y, Y2);
    if (roca) { tira(A.rocaI[b], RI[0], RI[1], yR[0], yR[1], r0, r1, Y, Y2); tira(A.rocaD[b], RD[0], RD[1], yR[0], yR[1], r0, r1, Y, Y2); } else { ctx.fillStyle = OSC; tira(null, RI[0], RI[1], 0, 1, r0, r1, Y, Y2); tira(null, RD[0], RD[1], 0, 1, r0, r1, Y, Y2); }
    if (y >= -Q.TORRE) for (const [x0, x1] of Q.TORRES) tira(A.torre, x0, x1, -Q.TORRE, Q.LAVA, r0, r1, Y, Y2);
    if (y >= C) { if (y < 600) tira(A.gate1, Q.GX0, Q.GX1, C, 600, r0, r1, Y, Y2); else tira(A.gate2, Q.GX0, Q.GX1, 600, Q.LAVA, r0, r1, Y, Y2); }
    /* la lava alumbra la pared desde abajo: cuanto más cerca de ella, más */
    const kL = clamp((y - 900) / (Q.LAVA - 900)); if (kL > .02) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,96,30,${.42 * kL * kL})`; ctx.fillRect(-SW / 2 - 2, Y, SW + 4, Y2 - Y + .5); ctx.globalCompositeOperation = 'source-over'; }
    Y = Y2; }
  ctx.restore();
}
function psrLagoCabSK(put_, t, D, o) {
  const Q = PSR_Q_SK, A = PSR_SK, c = D.cab, R = psrCabRotSK(c), [px, py, pz] = c, r3 = p => R(p[0], p[1], p[2]), G = Q.GRUESO, z0 = Q.Z0, zf = Q.ZF, [x3, x4] = Q.TRAMO;
  const qT = (T, a, b, cc, d, op) => { const P = [r3(a), r3(b), r3(cc), r3(d)], q = { ...op };
    if (P.every(p => p[2] > 12)) { const S = P.map(p => PJ(...p)), xs = S.map(s => s[0]), ys = S.map(s => s[1]);                 /* lo que mide en pantalla decide cuántas celdas */
      if (Math.max(...xs) < -SW / 2 || Math.min(...xs) > SW / 2 || Math.max(...ys) < -520 || Math.min(...ys) > 520) return;
      q.nu = clamp(Math.ceil((Math.max(...xs) - Math.min(...xs)) / 420), 1, op.nu); q.nv = clamp(Math.ceil((Math.max(...ys) - Math.min(...ys)) / 300), 1, op.nv); }
    decNitSK(() => quad3T(T, P[0], P[1], P[2], P[3], q)); };
  const fp = (pts, col) => { const P = poly3(pts.map(r3)); if (P) { ctx.fillStyle = col; ctx.fill(P); } return P; };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(12,7,7)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  /* arriba, la chimenea del lago (la cueva del lago se abre al cielo, como el cráter): el cielo del alba (negro con dos estrellas → azul → rosa) */
  if (c[3] < 0) { const al = D.alba, col = al < .35 ? mixc([10, 9, 22], [30, 40, 84], al / .35) : al < .9 ? mixc([30, 40, 84], [92, 124, 196], (al - .35) / .55) : mixc([92, 124, 196], [238, 160, 180], (al - .9) / .1);
    const pts = []; for (let i = 0; i < 32; i++) { const a = i / 32 * TAU; pts.push([Math.cos(a) * 5200, -9000, -1800 + Math.sin(a) * 4300]); } fp(pts, cssc(col));
    if (al < .6) for (const [sx, sz, k] of [[-900, -600, 1], [1300, -2600, .8]]) { const m = R(sx, -9000, sz); if (m[2] < 10) continue; const p = PJ(...m); ctx.fillStyle = `rgba(255,250,236,${(1 - al / .6) * k})`; ctx.fillRect(p[0] - 1.5 / U, p[1] - 1.5 / U, 3 / U, 3 / U); } }
  /* más allá de la cresta: la pared lejana del cráter de E5 */
  const F = Q.FONDO; if (c[3] < .3) psrTirasVCabSK(A.fondo, c, { x0: F.x0, x1: F.x1, y0: -F.borde, y1: F.pie, z: F.z });
  /* y por encima de la compuerta, LA BOCA DEL CRÁTER de E5 (y_mapa −4300, centro (0, 6500), 2400 × 2000): el cielo, rodeado de la roca del embudo */
  if (c[3] < .3) { const Bo = Q.BOCA, al = D.alba, col = al < .35 ? mixc([10, 9, 22], [30, 40, 84], al / .35) : al < .9 ? mixc([30, 40, 84], [92, 124, 196], (al - .35) / .55) : mixc([92, 124, 196], [238, 160, 180], (al - .9) / .1);
    const pts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; pts.push([Bo.x + Math.cos(a) * Bo.rx * (1 + .04 * Math.sin(a * 5)), -Bo.alto, Bo.z + Math.sin(a) * Bo.rz * (1 + .04 * Math.cos(a * 3))]); }
    const P = fp(pts, cssc(col)); if (P) { ctx.save(); ctx.strokeStyle = 'rgba(160,70,34,.5)'; ctx.lineWidth = 2 / U; ctx.stroke(P); ctx.restore(); } }
  /* el lago: el trozo que puede verse, con su respiración */
    if (py < Q.LAVA - 10) { const L = Q.LAGO; psrTirasHCabSK(A.lago, c, { x0: L.x0, x1: L.x1, z0: L.z0, z1: zf, y: Q.LAVA }, o.calor ?? 1, t);
    const m = R(px, Q.LAVA, Math.min(zf - 150, pz + 600)); if (m[2] > 10) { const p = PJ(...m), s = PS(m[2]) * 2600; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .22 + .14 * D.respira; ctx.drawImage(A.blobLava, p[0] - s, p[1] - s, s * 2, s * 2); ctx.restore(); }
    if (D.plof != null && t >= D.plof && t < D.plof + 2.5) { const u = (t - D.plof) / 2.5, m2 = R(Q.PLOF[0], Q.LAVA, Q.PLOF[1]); if (m2[2] > 10) { const p = PJ(...m2), s = PS(m2[2]) * (120 + 260 * u); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (1 - u) * .9; ctx.drawImage(A.blobBlanco || A.blobLava, p[0] - s, p[1] - s, s * 2, s * 2); ctx.restore(); } } }
  /* las rocas y la compuerta (la pared de detrás de todo) */
  psrParedTirasCabSK(t, c);
  /* el marco al rojo (de −alto a la lava) y su resplandor */
  const M = Q.MARCO; psrTirasVCabSK(A.marcoF, c, { x0: M.x0, x1: M.x1, y0: -M.alto, y1: Q.LAVA, z: M.z0 });
  if (px < M.x0) qT(A.marcoL, [M.x0, -M.alto, zf], [M.x0, -M.alto, M.z0], [M.x0, Q.LAVA, M.z0], [M.x0, Q.LAVA, zf], { nu: 1, nv: 6 });
  { const m = R((M.x0 + M.x1) / 2, 40, M.z0); if (m[2] > 10) { const p = PJ(...m), s = PS(m[2]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(.3 + .16 * D.respira); ctx.drawImage(A.blobRojo, p[0] - 200 * s, p[1] - 260 * s, 400 * s, 520 * s); ctx.restore(); } }
  /* las ménsulas bajo las losas */
  for (const xm of Q.MENSULAS) { if (Math.abs(xm) < Q.BALCON.r - 20 || (xm > x3 && xm < x4)) continue; fp([[xm - 5, G, z0 + 8], [xm + 5, G, z0 + 8], [xm + 5, 300, zf], [xm - 5, 300, zf]], 'rgb(74,36,22)'); }
  /* las losas: la de la rueda, la terraza y (si aún no ha caído) el tramo; con su panza, su canto, sus extremos y su piso */
  const losas = [[Q.X0, x3, A.chapaA, A.canto[0]], [x4, Q.X1, A.chapaB, A.canto[2]]].concat(D.rota < .35 ? [[x3, x4, A.chapaT, A.canto[1]]] : []);
  const pinta = () => { for (const [xa, xb, Tc, Tk] of losas) {
      if (py > G) { fp([[xa, G, z0], [xb, G, z0], [xb, G, zf], [xa, G, zf]], 'rgb(40,18,13)'); for (const zv of [800, 880, 960]) fp([[xa, G, zv - 5], [xb, G, zv - 5], [xb, G + 16, zv], [xa, G + 16, zv]], 'rgb(96,44,24)'); }
      if (pz < z0) psrTirasVCabSK(Tk, c, { x0: xa, x1: xb, y0: 0, y1: G, z: z0 });
      if (px > xb) fp([[xb, 0, z0], [xb, 0, zf], [xb, G, zf], [xb, G, z0]], xb === x3 && D.rota >= .35 ? 'rgb(150,70,34)' : 'rgb(70,36,24)');
      if (px < xa) fp([[xa, 0, z0], [xa, 0, zf], [xa, G, zf], [xa, G, z0]], xa === x4 && D.rota >= .35 ? 'rgb(150,70,34)' : 'rgb(70,36,24)');
      if (py < 0) psrTirasHCabSK(Tc, c, { x0: xa, x1: xb, z0, z1: zf, y: 0 }); }
    const B = Q.BALCON; if (py < 0) psrTirasHCabSK(A.balcon, c, { x0: -B.r, x1: B.r, z0: B.z - B.r, z1: B.z, y: 0 });
    else { const pts = []; for (let i = 0; i <= 14; i++) { const a = -PI / 2 + i / 14 * PI; pts.push([B.x + Math.sin(a) * B.r, G, B.z - Math.cos(a) * B.r]); } fp(pts, 'rgb(34,16,12)'); }
    /* el borde roto, al rojo (se enfría en 25 s) */
    if (D.rota >= .35 && D.cede != null) { const k = clamp(1 - (t - D.cede) / 25); if (k > .02) for (const xe of [x3, x4]) { const a = R(xe, 2, z0), b = R(xe, 2, zf); if (Math.min(a[2], b[2]) < 12) continue; const pa = PJ(...a), pb = PJ(...b);
      ctx.save(); ctx.strokeStyle = `rgba(255,150,60,${.8 * k})`; ctx.lineWidth = Math.max(1 / U, 3 * PS((a[2] + b[2]) / 2)); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke(); ctx.restore(); } } };
  /* desde arriba, las losas van antes que los personajes (SKI tumbado encima); desde abajo, después (lo de encima queda tapado) */
  if (py < 0) pinta(); else put_(2, pinta);
  /* la barandilla (lo que queda) */
  const f = p => R(p[0], p[1], p[2]), B = Q.BALCON;
  psrBarandaSK(put_, [[B.r - 6, z0 + 4], [x3, z0 + 4]], { f, zPut: 1 }); psrBarandaSK(put_, D.rota < .55 ? [[x4, z0 + 4], [Q.X1, z0 + 4]] : [[880, z0 + 4], [Q.X1, z0 + 4]], { f, zPut: 1 });
}

/* Brann colgado del borde con su anclaje de verdad: pide a ciaSK (K5) dónde cae la mano del borde (R.an.borde) con un put_ vacío y lo pone
   de modo que esa mano quede en D.borde.mano. Devuelve lo que devuelve ciaSK (o null si la Compañía no está cargada). */
function psrCuelgaSK(put_, t, D, o = {}) {
  if (typeof ciaSK !== 'function') return null; const M0 = (D.borde && D.borde.mano) || [764, 0, 880], P = D.ponSK ? D.ponSK(M0[0], M0[1], M0[2]) : { x: M0[0], z: M0[2], y: M0[1] }, q = { anim: 'cuelga', dir: -1, ...o };
  const R0 = ciaSK(() => { }, t, 'brann', 0, P.z, { ...q, sombra: false }), a = R0 && R0.an && (R0.an.borde || R0.an.munecaN); if (!a) return null;
  return ciaSK(put_, t, 'brann', P.x - a[0], P.z + .5, { ...(D.opcSK ? D.opcSK(M0[0], M0[2]) : {}), ...q, y: P.y - a[1], sombra: false });
}

/* =====================================================================
   3 · LA CAÍDA (psrCaidaSK): el túnel de la serie, pero CALLADO: más lento, oscuro, sin fogonazos ni rayas; SKI pequeño, cayendo;
   desde SKCAI.rato (el «mucho rato») casi negro. Lo pinta todo (y su postFx): psrCaidaSK(t, o) → D.
   o: { t0 (de serie SKCAI.cae), rato, fin (SKCAI.aterrizan), vel (.35), oscuro (0…1: se calcula del tiempo), ski (false: sin SKI), items((put_, t, D) …: en
        vez de SKI), skiOpc (opciones para skiSK) }
   D: { a (segundos de caída), oscuro, ski: [x, z] (donde está SKI con la cámara del túnel: PSR_ENC_SK.caida.ski) }
   ===================================================================== */
function psrCaidaSK(t, o = {}) {
  decTunelPaintSK(); const M = psrMarcasSK(), C = M.CAI, t0 = o.t0 ?? (C ? C.cae : t), rato = o.rato ?? (C ? C.rato : t0 + 24), tf = o.fin ?? (C ? C.aterrizan : rato + 11.5);
  const a = Math.max(0, t - t0), vel = o.vel ?? .35, osc = clamp(o.oscuro ?? (t < rato ? lerp(.8, .9, sm(psrSegSK(t, t0, rato))) : lerp(.9, .965, sm(psrSegSK(t, rato, rato + 3))) - .06 * sm(psrSegSK(t, tf - 1.6, tf))));
  const cx = W * .5 + Math.sin(a * .31) * W * .02, cy = H * .5 + Math.cos(a * .27) * H * .02, R0 = Math.hypot(W, H) * .6, K = DEC_SK.tunel, N = 12, fase = a * vel;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(3,2,6)'; ctx.fillRect(0, 0, W, H); ctx.imageSmoothingEnabled = false;
  for (let i = N; i >= 0; i--) { const d = (i - (fase % 1) + 1) / N * 3.2 + .05, d2 = d + 3.2 / N, r1 = R0 / d, r0 = R0 / d2; if (r0 > R0 * 3) continue;
    const mi = ((Math.floor(fase) - i) % 7 + 7) % 7, rot = a * (.12 + mi * .01) + i * .19, fog = clamp((d - .9) / 2.2), k = clamp(osc + (1 - osc) * fog * .9); if (k > .975) continue;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r1 * 1.005, 0, TAU); ctx.arc(cx, cy, r0, 0, TAU, true); ctx.clip(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.globalAlpha = 1 - k; ctx.drawImage(K[mi], -r1, -r1, r1 * 2, r1 * 2); ctx.restore(); }
  /* el fondo del túnel: ni blanco ni luz; un rescoldo morado, el del éter, que casi no se ve */
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R0 * .3); g.addColorStop(0, `rgba(96,64,150,${.3 * (1 - osc)})`); g.addColorStop(1, 'rgba(96,64,150,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.restore(); T0();
  const D = { a, oscuro: osc, ski: [0, 600] };
  camSet(psrCamSK(PSR_ENC_SK.caida.ski)); lightsBegin(); T0();
  if (o.items) o.items(put, t, D);
  else if (o.ski !== false && typeof skiSK === 'function') { const dr = Math.sin(a * .5) * 6, k = 1 - osc;
    skiSK(put, t, D.ski[0] + dr, D.ski[1], { ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(t) : {}), anim: 'caida', dir: 1, y: 40 + Math.sin(a * .7) * 4, luz: clamp(.2 + .5 * k), borde: [{ col: [150, 110, 220], a: .25 + .3 * k, lado: 'arriba' }], sombraA: 0, ...(o.skiOpc || {}) }); }
  flush(); postFx(T, { tone: [214, 206, 236], vig: .9, paper: .03 }); return D;
}

/* =====================================================================
   4 · LA LLEGADA (psrLlegadaSK): aterrizan en el almacén, delante de la ventanilla ABIERTA (persiana subida, cartel limpio PEDIDOS · ABIERTO,
   un timbre en el mostrador). La pinta ../src/32_ventanilla.js (venVentanillaSK) si existe; si no, la nave del cap. 5 (almNaveSK) con la ventanilla
   abierta encima, a 1 cm por píxel. Contrato de la serie: D = psrLlegadaSK(put_, t, o) → personajes → flush(); D.fin()  (o con o.items).
   o: las de almNaveSK, más polvo (t0 del polvo del aterrizaje; de serie SKCAI.aterrizan), propia (true: la mía aunque exista la de 32_ventanilla)
   D: el de almNaveSK, más D.abierta = { x, z, ancho, y0, y1, mostrador: [x, alto, z], timbre: [x, alto, z], cartel: [x, alto, z] } y D.aterrizan
      { ski: [x, z], pim: [x, z] } (donde caen, de cara a la ventanilla)
   ===================================================================== */
const PSR_VEN_SK = { x: 1010, z: 1650, ancho: 124, y0: 96, y1: 192, cartel: 211, mostrador: 26, timbre: [1042, 1630] };
function psrVentanillaPintaSK() {
  const P = PSR_SK; if (P.ven) return P.ven; const V = PSR_VEN_SK, w = V.ancho, h = V.y1 - V.y0;
  /* dentro: un cuartito con una bombilla, baldas con legajos y nadie */
  const dentro = decPixSK(w, h, (x, y) => { const X = x / w, Y = y / h, r = Math.hypot(X - .62, (Y - .18) * 1.4), k = clamp(.55 - r * .9) + .06;
    if (Y > .28 && Y < .31 || Y > .62 && Y < .65) return [30 + 60 * k, 22 + 44 * k, 14 + 24 * k];
    if ((Y > .14 && Y < .28 || Y > .48 && Y < .62) && hsh(Math.floor(x / 5), Math.floor(y / 26)) > .45) return [70 * k + 18, 60 * k + 16, 44 * k + 14];
    return [16 + 90 * k, 12 + 66 * k, 10 + 40 * k]; });
  /* la persiana enrollada arriba (chapa ondulada) y el cartel limpio */
  const rollo = decPixSK(w + 8, 16, (x, y) => { const v = Math.sin((y / 16) * PI); return [70 + 70 * v + (x % 9 < 1 ? -20 : 0), 76 + 70 * v, 74 + 60 * v]; });
  const cartel = decLienzoSK(116, 22, g => { g.fillStyle = 'rgb(232,226,204)'; g.fillRect(0, 0, 116, 22); g.fillStyle = 'rgb(70,66,70)'; g.fillRect(0, 0, 116, 1); g.fillRect(0, 21, 116, 1); g.fillRect(0, 0, 1, 22); g.fillRect(115, 0, 1, 22);
    g.fillRect(4, 10, 2, 2); g.fillRect(110, 10, 2, 2); const tinta = 'rgb(40,92,52)'; if (typeof pxText === 'function') { pxText(g, 'PEDIDOS', 12, 6, 1, tinta); pxText(g, 'ABIERTO', 63, 6, 1, tinta); } g.fillStyle = tinta; g.fillRect(56, 10, 3, 3); });
  const tabla = decPixSK(w + 20, V.mostrador, (x, y) => { const v = .5 + N2(x * .08, y * .5) * .3; return [70 + 60 * v, 46 + 40 * v, 26 + 22 * v]; });
  return (P.ven = { dentro: decTexSK(dentro, 2), rollo: decTexSK(rollo, 1), cartel: decTexSK(cartel, 1), tabla: decTexSK(tabla, 1) });
}
function psrVentanillaSK(put_, t, o = {}) {
  const A = psrVentanillaPintaSK(), V = PSR_VEN_SK, x0 = V.x - V.ancho / 2, x1 = V.x + V.ancho / 2, z = V.z - .6, zM = V.z - V.mostrador;
  put_(V.z - .5, () => { vplane(A.dentro, [x0, z], [x1, z], -V.y1, -V.y0);
    vplane(A.rollo, [x0 - 4, z - 1], [x1 + 4, z - 1], -V.y1 - 14, -V.y1 + 2);
    vplane(A.cartel, [V.x - 58, z - .4], [V.x + 58, z - .4], -V.cartel - 11, -V.cartel + 11);
    /* la luz de la bombilla que sale por el hueco, al suelo */
    const p = PJ(V.x, -V.y0 + 40, V.z - 60); if (p) LGT(p[0], p[1], 170 * PS(V.z - 60), '255,200,130', .28); });
  /* el mostrador: una tabla que sale de la pared bajo la ventanilla, y el timbre encima */
  put_(zM, () => { const T = poly3([[x0 - 10, -V.y0, V.z], [x1 + 10, -V.y0, V.z], [x1 + 10, -V.y0, zM], [x0 - 10, -V.y0, zM]]); if (T) { ctx.fillStyle = 'rgb(134,96,58)'; ctx.fill(T); }
    vplane(A.tabla, [x0 - 10, zM], [x1 + 10, zM], -V.y0, -V.y0 + 4);
    const [tx, tz] = V.timbre, s = PS(tz), b = PJ(tx, -V.y0, tz); if (!b || s <= 0) return;
    ctx.fillStyle = 'rgba(20,12,6,.5)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 7 * s, 1.6 * s, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(60,40,24)'; ctx.fillRect(b[0] - 6 * s, b[1] - 1.6 * s, 12 * s, 1.6 * s);
    const g = ctx.createLinearGradient(b[0] - 5 * s, 0, b[0] + 5 * s, 0); g.addColorStop(0, 'rgb(120,88,30)'); g.addColorStop(.35, 'rgb(250,214,120)'); g.addColorStop(1, 'rgb(110,76,24)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(b[0], b[1] - 1.6 * s, 5 * s, 4.6 * s, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(70,50,24)'; ctx.fillRect(b[0] - .7 * s, b[1] - 8 * s, 1.4 * s, 2.2 * s);
    ctx.fillStyle = 'rgb(255,236,170)'; ctx.beginPath(); ctx.arc(b[0] - 1.6 * s, b[1] - 4.6 * s, .9 * s, 0, TAU); ctx.fill(); });
}
function psrLlegadaSK(put_, t, o = {}) {
  if (typeof venVentanillaSK === 'function' && !o.propia) return venVentanillaSK(put_, t, o);
  const C = psrMarcasSK().CAI, V = PSR_VEN_SK, t0 = o.polvo ?? (C ? C.aterrizan : null), at = { ski: [960, 1420], pim: [1060, 1440] };
  const extra = (p, tt, D) => { psrVentanillaSK(p, tt, o); if (t0 != null && typeof almPolvoSK === 'function') { almPolvoSK(p, tt, at.ski[0], at.ski[1], { t0, largo: 180, r: 120, n: 10 }); almPolvoSK(p, tt, at.pim[0], at.pim[1], { t0: t0 + .15, largo: 120, r: 90, n: 7, sem: 3 }); }
    D.abierta = { x: V.x, z: V.z, ancho: V.ancho, y0: V.y0, y1: V.y1, mostrador: [V.x, V.y0, V.z - V.mostrador / 2], timbre: [V.timbre[0], V.y0, V.timbre[1]], cartel: [V.x, V.cartel, V.z - 1] }; D.aterrizan = at; };
  if (o.items) return almNaveSK(put_, t, { ...o, items: (p, tt, D) => { extra(p, tt, D); o.items(p, tt, D); } });
  const D = almNaveSK(put_, t, o); extra(put_, t, D); return D;
}

/* encuadres de la caída y de la llegada (la llegada, en las coordenadas de la nave del almacén: ALM_NAVE_SK) */
PSR_ENC_SK.caida = { ski: [0, 600, .9, -60, 40, 0, -60] };
PSR_ENC_SK.llegada = {
  aterrizan: [980, 1430, 1.5, -90, 60, 500, -110],         /* caen delante de la ventanilla: polvo, estanterías, la ventanilla al fondo */
  ventanilla: [1010, 1650, 4.4, -150, 0, 1180, -150],      /* la ventanilla abierta: PEDIDOS · ABIERTO y el timbre (el capítulo 8 empieza aquí) */
  timbre: [1042, 1630, 9, -100, 40, 1494, -112],            /* el timbre en el mostrador */
};

/* =====================================================================
   BANCO DE PRUEBAS: psrPruebaSK(sitio, t, o) · sitio 'pasarela' | 'lago' | 'caida' | 'llegada'
   o: plano (nombre en PSR_ENC_SK[sitio] o array), plano2 + u, ski / brann / pim / trasgos: [[x, z, opciones]], cuelga (Brann del borde),
      marcas (los sitios, en verde), y las del decorado (alba, lava, rota, giro…)
   ===================================================================== */
function psrPruebaSK(sitio, t, o = {}) {
  if (sitio === 'caida') { psrCaidaSK(t, o); return; }
  if (sitio === 'vacio') { fill('rgb(20,12,10)'); lightsBegin(); T0(); decCierreSK({}, { tono: [255, 214, 182], vig: .78 })(); return; }   /* la referencia: lo que cuesta un cuadro sin decorado */
  const E = PSR_ENC_SK[sitio] || {}, enc = p => Array.isArray(p) ? p : E[p], pl = enc(o.plano) || Object.values(E)[0]; if (pl) camSet(o.plano2 ? psrCamSK(pl, enc(o.plano2), o.u ?? .5) : psrCamSK(pl));
  const fn = { pasarela: psrPasarelaSK, lago: psrLagoSK, llegada: psrLlegadaSK }[sitio]; if (!fn) return;
  const per = (put_, tt, D, id, L) => { for (const [x0, z0, so = {}] of L || []) { const q = { ...(D.opcSK ? D.opcSK(x0, z0) : {}), ...so }, P = D.ponSK ? D.ponSK(x0, q.y || 0, z0) : { x: x0, z: z0, y: q.y }, x = P.x, z = P.z; q.y = P.y;
    if (id === 'ski') { if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(tt) : {}), ...q }); }
    else if (typeof ciaSK === 'function') ciaSK(put_, tt, id, x, z, q); else if (typeof monstruoSK === 'function') monstruoSK(put_, tt, id === 'trasgo' ? 'trasgo1' : id, x, z, q); } };
  fn(put, t, { ...o, items: (put_, tt, D) => {
    per(put_, tt, D, 'ski', o.ski); per(put_, tt, D, 'brann', o.brann); per(put_, tt, D, 'pim', o.pim); per(put_, tt, D, 'trasgo', o.trasgos);
    if (o.cuelga) psrCuelgaSK(put_, tt, D, typeof o.cuelga === 'object' ? o.cuelga : {});
    if (o.marcas) put_(CAM.z + 20, () => { ctx.save(); ctx.font = '700 15px monospace'; ctx.textAlign = 'center'; const mk_ = (p, s, c) => { if (!p || p[2] - CAM.z < 30) return; const q2 = PJ(p[0], -p[1], p[2]); ctx.fillStyle = c; ctx.fillRect(q2[0] - 3, q2[1] - 3, 6, 6); ctx.fillText(s, q2[0], q2[1] - 6); };
      const par = p => Array.isArray(p) && typeof p[0] === 'number' && typeof p[1] === 'number', lista = v => Array.isArray(v) ? v : typeof v === 'function' ? [0, 1, 2, 3, 4, 5].map(i => { try { return v(i); } catch (e) { return null; } }) : [];   /* D.fila es una lista aquí y una función en almNaveSK */
      const S = D.suelo && typeof D.suelo === 'object' ? D.suelo : {}; for (const k in S) if (par(S[k])) mk_([S[k][0], 0, S[k][1]], k, '#fff'); lista(D.fila).forEach((p, i) => { if (par(p)) mk_([p[0], 0, p[1]], 'f' + i, '#fa0'); }); lista(D.compania).forEach((p, i) => { if (par(p)) mk_([p[0], 0, p[1]], 'c' + i, '#5ff'); });
      const p3 = p => Array.isArray(p) && p.length >= 3 && p.slice(0, 3).every(v => typeof v === 'number');
      if (typeof D.corro === 'function') for (let i = 0; i < 8; i++) { const p = D.corro(i / 8 * TAU); if (par(p)) mk_([p[0], 0, p[1]], '', '#f5f'); }
      if (D.borde && typeof D.borde === 'object') { if (p3(D.borde.mano)) mk_(D.borde.mano, 'mano', '#f55'); if (p3(D.borde.pie)) mk_(D.borde.pie, 'pie', '#f55'); if (par(D.borde.ski)) mk_([D.borde.ski[0], 0, D.borde.ski[1]], 'ski', '#f55'); }
      if (D.canon && typeof D.canon.x === 'number') mk_([D.canon.x, 0, D.canon.z], 'cañón', '#ff5'); if (D.brann && par(D.brann.cuentas)) mk_([D.brann.cuentas[0], 0, D.brann.cuentas[1]], 'brann', '#ff5');
      if (typeof D.escalera === 'function') for (const u of [0, .5, 1]) { const p = D.escalera(u); if (p3(p)) mk_(p, 'e' + u, '#8f8'); }
      if (D.abierta && p3(D.abierta.timbre)) mk_(D.abierta.timbre, 'timbre', '#f55'); if (D.aterrizan && par(D.aterrizan.ski)) mk_([D.aterrizan.ski[0], 0, D.aterrizan.ski[1]], 'ski', '#fff'); ctx.restore(); });
  } });
}

/* =====================================================================
   LA CARGA: solo en el capítulo 7 (en otro, nada: todo es perezoso)
   ===================================================================== */
if (typeof LOAD_SK !== 'undefined' && typeof SKRUE !== 'undefined') LOAD_SK.push(['Encendiendo la lava de la compuerta…', () => { psrPintaSK(); psrVentanillaPintaSK(); decTunelPaintSK(); }]);

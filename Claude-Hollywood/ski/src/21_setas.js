/* =====================================================================
   LAS DESVENTURAS DE SKI · EL MUNDO DE LAS SETAS (capítulo 2, agente E)
   Mundos 2.5D del motor Escenarios pintados como pixel art, con el mismo contrato y los mismos ayudantes que los decorados del
   capítulo 1 (20_decorados.js: decPixSK, decRampaSK, decTexSK, decSprSK, decBillSK, decFondoSK, decCharcoSK, decCierreSK…). Cada
   superficie y cada seta es un lienzo de píxeles pintado UNA vez en la carga; de día, luz cálida de pan recién hecho y esporas
   doradas que flotan; de noche, el azul bioluminiscente (cada seta tiene su capa de brillo, que se enciende con o.encienden).

   EL CONTRATO (igual que en el capítulo 1):
     camSet(cEnc(...SET_ENC_SK.bosque.general));          ← la escena pone la cámara ANTES
     const D = bosqueSetasSK(put, t, o);                  ← pinta el fondo y mete sus piezas en la lista put_
     skiSK(put, t, x, z, { luz: D.luzSK(x, -80, z) });    ← la escena mete a los personajes
     flush(); D.fin();                                    ← fin(): velo de noche, luces (LGT/LGF) y postFx
   o, en una sola llamada:  bosqueSetasSK(put, t, { ...o, items: (put_, t, D) => {...} })  (hace flush y fin ella sola).
   Todos devuelven D = { fin(), luz(x, y, z) → {k, col}, luzSK(x, y, z) → {col, a, modo} | undefined (para o.luz de skiSK/monstruoSK),
   ...sus sitios }. Opciones comunes: o.noche (0…1; true = 1), o.encienden (t0: las setas se encienden una a una, en ~3 s),
   o.brillo (0…1: fuerza el brillo azul), o.esporas (0…2, densidad de las esporas; 1 por defecto), o.post (false), o.tono, o.grado,
   o.actores [[x, z, alto], …] (sombras suaves en el suelo). Sin estado (todo es función de t). Sin ctx.filter en los cuadros.

   COORDENADAS (y hacia abajo, suelo = 0; 1 unidad = 1 cm; SKI mide ~122 hasta la cabeza):
   · BOSQUE_SK (bosqueSetasSK): suelo de musgo y 0, x ±8000, z hasta 22000. Setas como torres (hasta 52 m) y medianas alrededor.
       La seta del aterrizaje (sombrero botable) en BOSQUE_SK.SOMBRERO = {x −40, z 1500, y −742, r 190} (y = lo alto del sombrero;
       r = radio donde se puede caer de pie). Otros dos sombreros, más bajos, en BOSQUE_SK.SOMBREROS[1] y [2] (escalones).
       El musgo donde cae de espaldas: BOSQUE_SK.MUSGO [300, 1400]. La seta pequeña que «no habla»: BOSQUE_SK.CHICA [470, 1330]
       (mide 34). El sendero hacia la aldea sale de z 900 y se curva hacia (700, 5200) (medio ancho setAnchoSendaSK, ~95–190; más allá
       del plano de cerca es una cinta en perspectiva exacta, setSendaSK). El suelo llega al horizonte (flancos y falda, setFaldaSK). El tronco hueco del Hongo, por fuera:
       BOSQUE_SK.TRONCO [−1150, 2750] (la puerta, en (−1150, 2690), de 150 × 190, mirando a cámara).
   · ALDEA_SK (aldeaSetasSK): plaza de tierra apisonada y 0, centro ALDEA_SK.PLAZA (0, 1900), radio 1000; casitas al pie de las setas.
       El cartel «BIENBENIDOS, FORASTEROS» (la B tachada y una V fina encima, de Pliego) en ALDEA_SK.CARTEL (−330, 760), la tabla de
       y −140 a −232 (CARTEL_Y). El libro de visitas en su atril: ALDEA_SK.LIBRO (260, 820), hojas a y −112 (o.firma t0: SKI firma, ~1,6 s).
       La cocina comunal: ALDEA_SK.COCINA (980, 1900); la olla, ALDEA_SK.OLLA {w 230, h 150, y −30}. Un fogón más en la calle: COCINA2.
       La calle de la huida: ALDEA_SK.CALLE {z 700 (acera z 590…820), x −4600…8600}; CALLE_FRENTE (x ±140 frente a la plaza).
       El callejón: ALDEA_SK.CALLEJON {x 6000, x0 5830, x1 6170, z 900…2380}. Los taburetes de la calle (setitas que se aplastan con
       o.botes [[x, alto, k 0…1], …]): ALDEA_SK.BOTES, en x 4800 / 5150 / 5500 (alto 130 / 190 / 150). La casa de la huida: CASA_HUIDA
       (−2400, 900). El mirador (sombrero bajo y ancho para sentarse al anochecer): ALDEA_SK.MIRADOR {x −1650, z 1300, y −300, r 300}
       (y se recalcula del sombrero pintado). PUERTAS [[x, z], …] (primero las de la plaza), CASA_MAYOR (−260, 2700), TEJADOS [{x, z, y, r}]
       y FAROLES se llenan al pintar (la primera vez que se dibuja). Opciones: o.noche, o.encienden, o.brillo, o.ventanas (0…1, luz de las
       ventanas), o.firma, o.botes, o.esporas, o.rayos. D: puertas, tejados, mirador, botes, noche.
   · CASA_SK (casaMayorSK): interior, suelo y 0, x ±520, z 0…900 (pared del fondo en z 900, techo en y −360: la cara de abajo del
       sombrero, con sus láminas). La mesa de té en (0, 520), redonda, r 95, tablero a y −72. El sillón de la Mayor en (−190, 560);
       la silla de SKI en (170, 500). La lámpara en (0, −290, 520) (o.lampara 0…1). Ventanas redondas en la pared del fondo (x ±300).
       La puerta, en la pared derecha (x 520, z 300). La trampilla, en el suelo: CASA_SK.TRAMPILLA = {x −40, z 300, w 110, d 90};
       o.trampilla (t0, o {t0, t1} para cerrarla, o una función t → 0…1). Pliego sube por ella (y de 0 a −10 cuando asoma).
       D: trampilla (el rectángulo), abierta (0…1), mesa.
   · TRONCO_SK (troncoHuecoSK): interior del tronco hueco del Hongo, suelo y 0, x ±560, z −60…1000, techo y −380. La mecedora en
       TRONCO_SK.MECEDORA (150, 640) (asiento a y −46); o.mece (0…1, de serie 1: se mece sola). La cesta de ovillos en (−260, 600) y
       ovillos sueltos por el suelo. Bufandas colgadas de siete perchas en la pared del fondo (TRONCO_SK.PERCHAS, y −170; z 1000).
       La estufa en (−420, 860); la ventana redonda (320, −200) en el fondo. Sitio para pelear: PELEA x −380…380, z 260…620.
       La puerta en (−80, 80). D: mece(t) (ángulo), mecedora, asiento, perchas.
   · SOTANO_SK (sotanoContratosSK): sótano, suelo y 0, x ±620, z 0…1500, techo en y −330. Estanterías hasta el techo en las tres
       paredes (cientos de contratos, algún sombrero y unas botas de forastero). El escritorio de Pliego: SOTANO_SK.ESCRITORIO
       (120, 860; tablero a y −78) con su vela (VELA, o.vela 0…1). La argolla de la cadena en el suelo: SOTANO_SK.ARGOLLA (−40, 900).
       o.cadena = [x, y, z] (donde está Pliego; de serie, junto al escritorio) y o.rompe (t0: la cadena salta y caen los eslabones).
       La trampilla del techo: SOTANO_SK.TRAMPILLA {x −400, z 1080, w 120, d 170}; la escalera (3D, diez peldaños de 33 × 36, ESCALERA)
       baja HACIA la cámara de ESC0 (−400, −330, 1165: el borde del fondo del hueco) a ESC1 (−400, 0, 805: el pie); se llega al suelo en
       z ESCALERA.pie (770). o.trampilla (t0) la abre: luz desde arriba. Para bajar peldaño a peldaño: setBajadaSK(a, o) → {x, h, z, k, fase…};
       para que el techo tape a quien asoma por el hueco: ctx.save(); setBajoTechoSK(z); … ctx.restore() (D.bajada, D.bajoTecho).
   · PUENTE_SK (puenteRaicesSK): el barranco corre en z; el puente cruza en x de PUENTE_SK.A (−900, z 800) a PUENTE_SK.B (900, 800),
       a y 0 en los extremos, con su comba (y +40 en el centro) y 90 de ancho. Las orillas (suelo y 0) acaban en x −900 / 900; el mar de
       esporas, a y +760 (SIMA). D.tablero(x) → y del tablero en x (o null si ahí no hay puente: después del corte); D.forma = {pts, th, cuelga} en este t.
       o.cortes [t, t, t]: las tres raíces del anclaje B se rompen una a una; o.corte (t0): el puente se descuelga, colgado del lado A.
       o.caidas [[t, x, z], …]: algo cae en las esporas (salpicadura mullida). o.alba (0…1) aclara la noche. En la orilla de allá:
       la Seta Mayor PUENTE_SK.MAYOR (1260, 760), Brusca BRUSCA (1130, 860), el tocón TRONCO (1700, 980), la raíz donde se sienta SKI
       RAIZ (1320, 720) y el Hongo HONGO (1720, 1000).
   · DESIERTO_SK (desiertoAsomaSK): dunas al sol, arena y 0, z hasta 30000. Lo que nada bajo la arena (una joroba de 300 de alto con
       ocho púas) cruza de x −3000 a 3000 en z 2600 (o.asoma t0, o.dur 3.4; o.x0, o.x1, o.z para cambiarlo). D.bicho(t) → {x, k (0…1: cuánto asoma), u} o
       null. SKI, si hace falta, en DESIERTO_SK.SKI (−260, 700).
   ENCUADRES: SET_ENC_SK[sitio][plano] = argumentos de cEnc (también en DEC_ENC_SK, sin pisar los del capítulo 1):
     bosque: general, sombrero, botes, musgo, chica, contrapicado, sendero, tronco · aldea: general, cartel, libro, cocina, tejados,
     mirador, calle, callejon, botes, casa · casa: general, trampilla, mesa, ventana · tronco: general, mecedora, perchas, pelea ·
     sotano: general, escritorio, escalera, estantes · puente: general, barranco, orilla, tablero · desierto: general, cerca ·
     almacen: hombro (los dos frascos, uno sobre otro).
   Prueba sin escenas: window.__prueba = t => setPruebaSK('bosque', t, { plano: 'general', noche: 1 }); hoja: cap2/pruebas/setas.js.
   LO QUE CUESTA (ms de CPU por cuadro a 1280×720, mediana, en esta máquina; la trinchera del capítulo 1 da ~15 y el almacén ~33
   medidos igual): bosque día ~17, noche ~20; mientras o.encienden enciende las setas (~3 s) se dibuja dos veces: ~40–70 (sendero, mirador);
   aldea día ~24, noche ~28, calle ~27; casa ~16; tronco ~15; sótano ~14; puente ~21 (tablero de cerca ~30); desierto ~11.
   La noche cuesta más que el día por la capa de brillo; las setas ya encendidas usan un sprite con la luz horneada (E.lit).
   La primera vez que se dibuja cada sitio se pinta (de 0,3 a 2 s); en el capítulo 2 se pinta en la carga.
   EL ALMACÉN (de 20_decorados.js) aprende o.frascos desde aquí, sin tocar su archivo: ver el final («almacenSK · o.frascos»).
   ===================================================================== */
const SET_SK = {};                                   /* lo pintado en la carga */
const PAL_SET_SK = {
  cieloD: [[104, 164, 196], [138, 186, 206], [184, 210, 204], [228, 222, 188], [252, 224, 168], [255, 236, 198]],
  cieloN: [[2, 5, 16], [5, 10, 28], [8, 20, 42], [12, 32, 56], [20, 50, 72], [36, 82, 96]],
  musgo: [[30, 48, 20], [50, 74, 28], [80, 106, 38], [118, 140, 50], [164, 172, 68], [212, 204, 108]],
  tierra: [[66, 42, 28], [100, 68, 42], [136, 98, 60], [176, 136, 88], [210, 176, 122], [236, 212, 160]],
  piedra: [[70, 64, 60], [104, 96, 88], [140, 132, 118], [180, 170, 150], [214, 204, 180]],
  pie: [[106, 80, 64], [150, 118, 90], [196, 164, 128], [228, 204, 166], [248, 234, 206], [255, 248, 230]],
  pieN: [[6, 12, 28], [10, 20, 42], [16, 32, 58], [26, 48, 78], [40, 68, 100], [58, 92, 124]],
  laminas: [[50, 32, 26], [82, 56, 40], [120, 88, 62], [162, 126, 90], [200, 168, 124]],
  laminasN: [[3, 6, 16], [6, 12, 26], [10, 20, 38], [16, 30, 52]],
  capN: [[5, 10, 26], [8, 18, 40], [14, 28, 58], [22, 42, 80], [34, 60, 104], [50, 82, 130]],
  madera: [[44, 26, 18], [70, 44, 28], [102, 66, 40], [138, 94, 58], [176, 130, 84], [210, 170, 116]],
  maderaN: [[4, 6, 14], [8, 12, 24], [12, 20, 36], [20, 30, 50], [30, 44, 66]],
  corteza: [[38, 28, 22], [60, 44, 32], [86, 64, 46], [116, 90, 64], [150, 120, 86]],
  caps: {
    caramelo: [[74, 34, 18], [118, 58, 26], [164, 92, 40], [206, 132, 60], [236, 176, 96], [252, 216, 150]],
    pan: [[92, 52, 24], [140, 84, 36], [190, 124, 58], [224, 166, 90], [244, 204, 136], [255, 232, 180]],
    teja: [[84, 28, 22], [134, 48, 32], [184, 78, 46], [222, 118, 70], [246, 164, 108], [255, 206, 160]],
    miel: [[96, 64, 14], [150, 104, 24], [200, 148, 40], [234, 190, 76], [250, 222, 128], [255, 244, 190]],
    avellana: [[56, 38, 28], [90, 62, 42], [128, 92, 62], [166, 126, 86], [204, 166, 118], [232, 204, 160]],
    crema: [[130, 100, 70], [176, 146, 108], [214, 190, 150], [236, 218, 186], [248, 238, 214], [255, 250, 236]],
    rosa: [[96, 44, 56], [144, 74, 88], [192, 112, 120], [228, 158, 156], [248, 200, 192], [255, 232, 222]],
  },
  /* los colores del brillo (de noche) */
  cian: [120, 226, 255], turquesa: [110, 255, 214], violeta: [184, 150, 255], ambar: [255, 196, 110], luciernaga: [214, 255, 130],
};
const SET_ORO_SK = [255, 222, 150], SET_NIEBLA_D_SK = [246, 224, 182], SET_NIEBLA_N_SK = [10, 26, 46];
/* el día y la noche de un decorado: n (0…1) y el brillo de cada cosa i (con o.encienden, una a una) */
const setNocheSK = o => o.noche === true ? 1 : clamp(o.noche ?? 0);
function setBrilloSK(t, o, i, n) {
  if (o.brillo != null) return clamp(o.brillo);
  if (o.encienden != null) { const a = t - o.encienden - hsh(i, 41) * 2.6; if (a < 0) return 0; const k = sm(clamp(a / .5)); return a < .35 ? k * (Math.floor(a * 30) % 3 ? 1 : .25) : k; }
  return sm(clamp((n - .45) / .4));
}
/* un lienzo con niebla horneada (source-atop: solo donde ya hay algo) */
function setNieblaSK(c, col, a) { const o = mk(c.width, c.height), g = o.getContext('2d'); g.drawImage(c, 0, 0); if (a > 0) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = cssc(col, a); g.fillRect(0, 0, c.width, c.height); } return o; }
/* un lienzo multiplicado por un color (la versión de noche de un suelo pintado de día) */
function setMultSK(c, col, extra) { const o = mk(c.width, c.height), g = o.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = cssc(col); g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-over'; if (extra) extra(g, o.width, o.height); return o; }
/* escribir en cuatro búferes a la vez (día, noche, brillo, luces): una sola pasada por píxel */
function setBufSK(w, h) { const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h); return { c, g, im, d: im.data }; }
function setPonSK(B, k, col, a = 255) { if (!col) return; B.d[k] = col[0]; B.d[k + 1] = col[1]; B.d[k + 2] = col[2]; B.d[k + 3] = a; }
const setFinBufSK = B => { B.g.putImageData(B.im, 0, 0); return B.c; };

/* =====================================================================
   EL CIELO DE LAS SETAS: de día, un cielo de miel con el sol a la izquierda y nubes de algodón; de noche, azul hondo, estrellas,
   dos lunas pequeñas y una aurora verde muy suave. setCieloSK(t, { noche, lunas, aurora }) a pantalla completa, anclado al horizonte.
   ===================================================================== */
function setCielosPintaSK() {
  if (SET_SK.cielo) return; const r = mulberry32(2201), w = 480, h = 300;
  const dia = decPixSK(w, h, (x, y) => { const u = y / (h * .82), sol = Math.hypot((x - 120) / 1.3, y - 70) / 210;
    let v = .1 + .9 * Math.pow(clamp(u), 1.35) + N2(x * .04, y * .07) * .035 + Math.max(0, .45 - sol) * .9; return decRampaSK(PAL_SET_SK.cieloD, v, x, y); });
  /* nubes de algodón con la panza dorada */
  const gd = dia.getContext('2d');
  for (let i = 0; i < 9; i++) { const cx = 30 + r() * 420, cy = 40 + r() * 120, cw = 40 + r() * 70; for (let j = 0; j < 14; j++) { const px = cx + (r() - .5) * cw, py = cy + (r() - .5) * cw * .18, rr = 6 + r() * 10;
    for (let yy = -rr; yy <= rr; yy++) for (let xx = -rr * 1.6; xx <= rr * 1.6; xx++) { const d = Math.hypot(xx / 1.6, yy) / rr; if (d > 1) continue; const X = Math.round(px + xx), Y = Math.round(py + yy); if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
      const lit = clamp(.75 - yy / rr * .45 + (decDitSK(X, Y) - .5) * .2); gd.fillStyle = cssc(decRampaSK([[236, 200, 168], [250, 226, 196], [255, 244, 226], [255, 252, 244]], lit, X, Y), d > .85 ? .55 : .92); gd.fillRect(X, Y, 1, 1); } } }
  const noche = decPixSK(w, h, (x, y) => { const u = y / (h * .82); return decRampaSK(PAL_SET_SK.cieloN, .02 + .98 * Math.pow(clamp(u), 1.5) + N2(x * .05, y * .08) * .04, x, y); });
  const gn = noche.getContext('2d');
  /* la aurora: dos cortinas verdes que se deshacen hacia arriba */
  for (let x = 0; x < w; x++) for (let y = 30; y < 170; y++) { const c0 = 95 + Math.sin(x * .021 + 1) * 26 + Math.sin(x * .053) * 10, d = y - c0; if (d < -55 || d > 14) continue;
    const a = (d < 0 ? Math.pow(1 + d / 55, 2) : 1 - d / 14) * (.5 + .5 * Math.sin(x * .11 + Math.sin(x * .03) * 3)) * .3; if (a > decDitSK(x, y) * .6 + .04) { gn.fillStyle = cssc(mixc([60, 200, 150], [120, 160, 255], clamp(-d / 55)), a); gn.fillRect(x, y, 1, 1); } }
  for (let i = 0; i < 520; i++) { const x = r() * w | 0, y = Math.pow(r(), 1.5) * 230 | 0, b = r(); gn.fillStyle = cssc(b > .9 ? [255, 240, 210] : [180, 214, 255], .3 + b * .6); gn.fillRect(x, y, 1, 1); }
  /* dos lunas: una grande y pálida, otra pequeña y verdosa */
  const luna = (R_, cols, sx, sy) => decPixSK(R_ * 2 + 2, R_ * 2 + 2, (x, y) => { const dx = x - R_ - .5, dy = y - R_ - .5, d = Math.hypot(dx, dy); if (d > R_) return null; const sh = Math.hypot(x - R_ - .5 + sx, y - R_ - .5 + sy) < R_ * .95 ? 0 : 1;
    const cr = N2(x * .4, y * .4) > .3 ? .15 : 0; return decRampaSK(cols, (sh ? .85 : .25) - cr - d / R_ * .15, x, y); });
  SET_SK.cielo = { dia, noche, luna1: luna(12, [[70, 96, 120], [140, 170, 190], [210, 230, 236], [246, 252, 250]], -4, 3), luna2: luna(5, [[60, 110, 90], [120, 190, 150], [200, 255, 220]], 2, -1) };
}
function setCieloSK(t, o = {}) {
  setCielosPintaSK(); const C = SET_SK.cielo, n = setNocheSK(o), hy = decHorSK(), sh = H * 1.3, top = hy - sh * .8, par = -CAM.x * .004 * U;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  if (n < 1) { ctx.fillStyle = cssc(PAL_SET_SK.cieloD[0]); ctx.fillRect(0, 0, W, Math.max(0, top + 2)); ctx.drawImage(C.dia, -W * .05 + par, top, W * 1.1, sh); }
  if (n > 0) { ctx.globalAlpha = n; ctx.fillStyle = cssc(PAL_SET_SK.cieloN[0]); ctx.fillRect(0, 0, W, Math.max(0, top + 2)); ctx.drawImage(C.noche, -W * .05 + par, top, W * 1.1, sh);
    /* estrellas que titilan y las lunas */
    const p = Math.max(1, Math.round(H / 360)); for (let i = 0; i < 30; i++) { const x = ((hsh(i, 11) * W * 1.2 + par) % W + W) % W, y = top + Math.pow(hsh(i, 12), 1.4) * sh * .5, tw = .5 + .5 * Math.sin(t * (1.3 + hsh(i, 13) * 3) + i);
      ctx.fillStyle = cssc([220, 240, 255], n * tw * .85); ctx.fillRect(x | 0, y | 0, p, p); }
    if (o.lunas !== false) { const px = Math.max(2, Math.round(H / 260)), lx = W * (o.lunaX ?? .78) + par * 2, ly = hy - H * (o.lunaY ?? .6);
      const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 120 * px); g.addColorStop(0, `rgba(150,210,230,${.22 * n})`); g.addColorStop(1, 'rgba(150,210,230,0)'); ctx.fillStyle = g; ctx.fillRect(lx - 120 * px, ly - 120 * px, 240 * px, 240 * px);
      ctx.drawImage(C.luna1, Math.round(lx - 13 * px), Math.round(ly - 13 * px), 26 * px, 26 * px); ctx.drawImage(C.luna2, Math.round(lx - 52 * px), Math.round(ly + 10 * px), 12 * px, 12 * px); }
    ctx.globalAlpha = 1; }
  ctx.restore(); T0();
}

/* =====================================================================
   LAS SETAS EN PÍXELES. setSetaPintaSK(d) pinta una especie en cuatro lienzos de una pasada: día, noche (la base azul oscura), brillo
   (lo que se enciende: motas del sombrero, láminas, el canto y puntitos del pie) y luces (ventanas y puerta de las casitas, cálidas).
   Forma (cm): pie de alto H con su bulbo (sb) y su grosor (sw), torcido lean; sombrero de radio R y alto ch sobre el borde, con las
   láminas vistas desde abajo (gd: el alto de la elipse de debajo). Tipos: cupula, plana, conica, parasol. Luz del sol arriba a la
   izquierda y contraluz dorado en el canto derecho. d.casa = { puerta: [ancho, alto], ventanas: [[u (−1…1 del pie), y, r], …] }.
   ===================================================================== */
function setSetaPintaSK(d) {
  const cm = d.cm, R = d.R, H = d.H, gd = d.gd ?? R * .16, ch = d.ch, lean = d.lean || 0, seed = d.seed || 1, r = mulberry32(seed * 7919 + 3);
  const P = PAL_SET_SK.caps[d.pal || 'pan'], glow = PAL_SET_SK[d.glow || 'cian'], e = R * .045;
  const wcm = 2 * (R * 1.04 + Math.abs(lean) + 4 * cm), hcm = H + gd + ch + e + 6 * cm, w = Math.ceil(wcm / cm), h = Math.ceil(hcm / cm), cx = w / 2;
  const xsAt = Y => lean * Math.pow(clamp(Y / H), 1.6) + Math.sin(Y * .004 + seed) * d.sw * .08, xc = xsAt(H);
  const rsAt = Y => d.sw * (1 - .1 * Y / H) + (d.sb - d.sw) * Math.exp(-Y / Math.max(H * .1, 6)) + N2(Y * .02, seed) * d.sw * .05;
  const prof = q => { const s = Math.sqrt(Math.max(0, 1 - q * q)); switch (d.tipo) { case 'plana': return ch * Math.pow(s, .3) * (.85 + .15 * s); case 'conica': return ch * (Math.pow(1 - Math.abs(q), 1.15) * .9 + .1 * s);
    case 'parasol': return ch * (.5 * Math.pow(s, .45) + .5 * Math.exp(-q * q / .03)); default: return ch * Math.pow(s, .62); } };
  /* las motas (verrugas) del sombrero en (q, v) y su radio en cm */
  const manchas = []; for (let i = 0; i < (d.manchas || 0); i++) { const v = .12 + r() * .8, q = (r() * 2 - 1) * (1 - v * .45); manchas.push([q, v, R * (.05 + r() * .06)]); }
  const ventanas = d.casa ? d.casa.ventanas || [] : [], puerta = d.casa && d.casa.puerta;
  const BD = setBufSK(w, h), BN = setBufSK(w, h), BB = setBufSK(w, h), BL = d.casa ? setBufSK(w, h) : null;
  const L = PAL_SET_SK.laminas, LN = PAL_SET_SK.laminasN, PI_ = PAL_SET_SK.pie, PN = PAL_SET_SK.pieN, CN = PAL_SET_SK.capN, M = PAL_SET_SK.musgo, MD = PAL_SET_SK.madera, MDN = PAL_SET_SK.maderaN;
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
    const X = (px + .5 - cx) * cm, Y = (h - py - .5) * cm, k = (py * w + px) * 4, q = (X - xc) / R, inq = Math.abs(q) < 1;
    let cD = null, cN = null, cB = null, aB = 255, cL = null;
    const s = inq ? Math.sqrt(1 - q * q) : 0, drop = R * (d.caida ?? .05) * Math.pow(Math.max(0, (Math.abs(q) - .72) / .28), 2), yN = H + gd * s - drop, yF = H - gd * s - drop * .6, yT = yN + prof(q) + e;
    const xs = xsAt(Math.min(Y, H)), rs = rsAt(Math.min(Y, H)), u = (X - xs) / rs, enPie = Y < H + 1 && Math.abs(u) < 1;
    const ya = d.anillo ? d.anillo * H : -1e9, enAnillo = d.anillo && Y < ya && Y > ya - H * .07 - (Math.abs(N2(X * .2, seed)) * H * .03) && Math.abs(X - xs) < rsAt(ya) * (1.28 + (ya - Y) / (H * .07) * .18);
    if (inq && Y >= yN && Y <= yT) {
      /* el sombrero por fuera */
      const v = (Y - yN) / Math.max(1, yT - yN), top = yT - Y < 1.6 * cm, borde = Y - yN < 1.5 * cm;
      let lam = .5 - .3 * q * (1 - v * .3) + .26 * v - (v < .14 ? (.14 - v) * 2.4 : 0) + Math.exp(-((q + .36) ** 2) / .025 - ((v - .7) ** 2) / .05) * .28 + N2(X * .02 + seed, Y * .03) * .08 + N2(X * .09, Y * .09) * .04;
      if (d.grietas && Math.abs(N2(X * .011 + seed, Y * .028)) < .022 && v > .15) lam -= .28;
      if (d.escamas && v > .2) { const sc = ((X * .06 + (Math.floor(Y * .05) % 2) * .5) % 1 + 1) % 1; if (sc < .18 && hsh(Math.floor(X * .06), Math.floor(Y * .05)) < .7) lam -= .2; }
      let mancha = 0; for (const [mq, mv, mr] of manchas) { const dq = (q - mq) * R / Math.max(.35, Math.sqrt(1 - mq * mq)), dv = (v - mv) * (yT - yN), dd = Math.hypot(dq, dv * 1.25) / mr; if (dd < 1) { mancha = dv < -mr * .45 ? 2 : 1; break; } }
      cD = decRampaSK(P, lam, px, py); cN = decRampaSK(CN, lam * .9, px, py);
      if (mancha === 1) { cD = decRampaSK(PAL_SET_SK.caps.crema, .55 + lam * .5, px, py); cN = decRampaSK(CN, .75, px, py); cB = glow; aB = 235; }
      else if (mancha === 2) { cD = decRampaSK(P, lam - .35, px, py); cN = decRampaSK(CN, .3, px, py); cB = glow; aB = 150; }
      else if (N2(X * .045 + 9, Y * .07) > .38 && v > .2) { cB = glow; aB = 50; }
      if (top && q > -.15) { cD = mixc(cD, SET_ORO_SK, .55); if (!cB) { cB = glow; aB = 70; } }
      if (borde) { cD = decRampaSK(P, lam - .3, px, py); cN = decRampaSK(CN, .2, px, py); cB = glow; aB = 210; }
    } else if (inq && Y >= yF && Y < yN && !(Y < H && enPie)) {
      /* las láminas, vistas desde abajo (las de delante, arriba; las del fondo, detrás del pie) */
      const ev = (Y - H) / Math.max(1, gd * s + 1), th = Math.atan2(ev * s, q), rho = Math.hypot(q, ev * s), line = ((th * (d.laminas || 34) / PI) % 1 + 1) % 1 < .38;
      const lam = .22 + rho * .5 + (Y >= H ? .1 : -.08) - (line ? .16 : 0) + N2(X * .1, Y * .1) * .04;
      cD = decRampaSK(L, lam, px, py); cN = decRampaSK(LN, lam * .9, px, py);
      if (!line) { cB = glow; aB = Math.round(110 + 120 * rho); } else { cB = glow; aB = 40; }
      if (Y > yN - 1.2 * cm) { cD = decRampaSK(P, .2, px, py); cN = decRampaSK(CN, .15, px, py); cB = glow; aB = 220; }
    } else if (enAnillo) {
      /* el anillo (la falda) del pie */
      const ua = (X - xs) / (rsAt(ya) * 1.4), lam = .55 - ua * .3 - (ya - Y) / (H * .07) * .25 + (hsh(Math.floor(X / cm / 2), 3) < .3 ? -.15 : 0);
      cD = decRampaSK(PAL_SET_SK.caps.crema, lam, px, py); cN = decRampaSK(PN, lam * .8, px, py); if ((ya - Y) > H * .055) { cB = glow; aB = 120; }
    } else if (enPie) {
      /* el pie: cilindro con fibras, la sombra del sombrero, el contraluz y el musgo de abajo */
      const sh = Math.sqrt(Math.max(0, 1 - u * u)); let lam = .36 + .44 * sh - .2 * u + N2(u * 7 + seed, Y * .012) * .09 + N2(X * .2, Y * .05) * .03;
      const zs = H - Math.min(R * .45, H * .5); if (Y > zs) lam -= (Y - zs) / (H - zs) * .38;
      cD = decRampaSK(PI_, lam, px, py); cN = decRampaSK(PN, lam * .85, px, py);
      if (u > .8 && Y < zs) cD = mixc(cD, SET_ORO_SK, .38);
      if (hsh(px, py + seed) < .006 && Y > 30) { cB = glow; aB = 200; }
      const musgo = 14 + rs * .25 + N2(X * .05, seed) * 26 + (Math.abs(u) > .7 ? 10 : 0); if (Y < musgo) { const mv = .3 + (musgo - Y) / musgo * .25 + N2(X * .15, Y * .15) * .3; cD = decRampaSK(M, mv, px, py); cN = decRampaSK(PAL_SET_SK.pieN, mv * .5, px, py); if (hsh(px * 3, py) < .03) { cB = PAL_SET_SK.turquesa; aB = 230; } }
      /* la casita: puerta y ventanas */
      if (puerta) { const [pw, ph] = puerta, dxp = X - xs, arcoY = ph - pw / 2, dentro = Math.abs(dxp) < pw / 2 && (Y < arcoY || Math.hypot(dxp, Y - arcoY) < pw / 2), marco = Math.abs(dxp) < pw / 2 + 2.2 * cm && (Y < arcoY || Math.hypot(dxp, Y - arcoY) < pw / 2 + 2.2 * cm) && Y < ph + 2.2 * cm;
        if (dentro) { const tb = Math.floor((dxp + pw) / (pw / 4)), lamP = .45 + hsh(tb, 5) * .2 - ((((dxp + pw) / (pw / 4)) % 1) < .12 ? .25 : 0) + N2(X * .2, Y * .03) * .08;
          cD = decRampaSK(MD, lamP, px, py); cN = decRampaSK(MDN, lamP * .8, px, py); cB = null; if (Math.hypot(dxp - pw * .3, Y - ph * .42) < 2.2 * cm) { cD = [230, 190, 90]; cN = [90, 80, 60]; }
          if (Math.abs(dxp) > pw / 2 - 1.2 * cm || (Y > arcoY && Math.hypot(dxp, Y - arcoY) > pw / 2 - 1.2 * cm)) { cL = PAL_SET_SK.ambar; } }
        else if (marco) { cD = decRampaSK(MD, .25, px, py); cN = decRampaSK(MDN, .3, px, py); cB = null; }
        if (Y < 6 * cm && Math.abs(dxp) < pw * .75) { cD = decRampaSK(PAL_SET_SK.piedra, .5 + N2(X * .2, 1) * .3 - (Y > 4 * cm ? 0 : .15), px, py); cN = decRampaSK(PN, .3, px, py); cB = null; } }
      for (const [vu, vy, vr] of ventanas) { const vx = xs + vu * rs, dv = Math.hypot(X - vx, Y - vy); if (dv > vr + 2 * cm) continue;
        if (dv > vr) { cD = decRampaSK(MD, .3 + (Y > vy ? .2 : 0), px, py); cN = decRampaSK(MDN, .35, px, py); cB = null; }
        else { const cruz = Math.abs(X - vx) < cm * .9 || Math.abs(Y - vy) < cm * .9; cD = cruz ? decRampaSK(MD, .35, px, py) : (X - vx) - (Y - vy) > vr * .3 ? [190, 214, 222] : decRampaSK([[30, 40, 52], [52, 70, 84], [84, 108, 120]], .4 + (Y - vy) / vr * .3, px, py);
          cN = cruz ? decRampaSK(MDN, .3, px, py) : [18, 22, 40]; cB = null; if (!cruz) cL = mixc(PAL_SET_SK.ambar, [255, 236, 180], clamp(1 - dv / vr) * .6); } }
    }
    if (cD) { setPonSK(BD, k, cD); setPonSK(BN, k, cN); if (cB && aB > 0) setPonSK(BB, k, cB, aB); if (cL && BL) setPonSK(BL, k, cL); }
  }
  /* el tope (lo alto del sombrero) y el radio para caer de pie, en cm relativos a la base */
  const huecos = d.casa ? { puerta: puerta ? [xsAt(puerta[1] * .5), puerta[1], puerta[0]] : null, ventanas: ventanas.map(([vu, vy, vr]) => [xsAt(vy) + vu * rsAt(vy), vy, vr]) } : null;
  return { dia: setFinBufSK(BD), noche: setFinBufSK(BN), brillo: setFinBufSK(BB), luces: BL ? setFinBufSK(BL) : null, cm, w, h, ax: .5, top: [xc, H + gd + prof(0) + e], R, H, glow, huecos };
}
/* la especie lista para el mundo: sprites (decSprSK) en día (tres nieblas), noche (tres nieblas), brillo y luces */
function setEspecieSK(key, d) {
  SET_SK.esp = SET_SK.esp || {}; if (SET_SK.esp[key]) return SET_SK.esp[key];
  const p = setSetaPintaSK(d), S = c => decSprSK(c, p.cm, .5), NV = [0, .3, .58], NN = [0, .35, .62];
  /* la noche ya encendida (noche + brillo en un solo lienzo): con el brillo entero, la seta es un solo dibujo y no dos */
  const lit = decLienzoSK(p.noche.width, p.noche.height, g => { g.drawImage(p.noche, 0, 0); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .9; g.drawImage(p.brillo, 0, 0); });
  return (SET_SK.esp[key] = { dia: NV.map(a => S(setNieblaSK(p.dia, SET_NIEBLA_D_SK, a))), noche: NN.map(a => S(setNieblaSK(p.noche, SET_NIEBLA_N_SK, a))), lit: NN.map(a => S(setNieblaSK(lit, SET_NIEBLA_N_SK, a * .8))), brillo: S(p.brillo), luces: p.luces ? S(p.luces) : null, top: p.top, R: p.R, H: p.H, glow: p.glow, huecos: p.huecos, d }); }
/* las especies del bosque y de la aldea (cm: H alto del pie, sw/sb grosor y bulbo, R radio del sombrero, ch su alto, gd las láminas) */
const SET_ESPECIES_SK = {
  heroe: { cm: 2.6, H: 520, sw: 46, sb: 74, R: 330, ch: 170, gd: 36, tipo: 'cupula', pal: 'caramelo', manchas: 16, anillo: .7, seed: 3, lean: 18 },
  torre1: { cm: 10, H: 3300, sw: 170, sb: 270, R: 1350, ch: 560, gd: 280, tipo: 'cupula', pal: 'pan', grietas: 1, seed: 11, lean: -120 },
  torre2: { cm: 12, H: 4300, sw: 210, sb: 320, R: 1750, ch: 380, gd: 320, tipo: 'plana', pal: 'miel', manchas: 26, seed: 12, lean: 160, glow: 'turquesa' },
  torre3: { cm: 8, H: 2600, sw: 140, sb: 210, R: 900, ch: 950, gd: 160, tipo: 'conica', pal: 'teja', manchas: 20, seed: 13, lean: 60 },
  parasol: { cm: 10, H: 3900, sw: 115, sb: 210, R: 1550, ch: 300, gd: 190, tipo: 'parasol', pal: 'avellana', escamas: 1, anillo: .8, seed: 14, lean: -90 },
  media1: { cm: 4, H: 900, sw: 70, sb: 104, R: 430, ch: 230, gd: 60, tipo: 'cupula', pal: 'teja', manchas: 14, seed: 21, lean: -30 },
  media2: { cm: 5, H: 1350, sw: 82, sb: 124, R: 620, ch: 210, gd: 90, tipo: 'plana', pal: 'pan', grietas: 1, seed: 22, lean: 50, glow: 'turquesa' },
  media3: { cm: 4, H: 720, sw: 50, sb: 82, R: 270, ch: 380, gd: 40, tipo: 'conica', pal: 'rosa', manchas: 10, seed: 23, lean: 20, glow: 'violeta' },
  media4: { cm: 4, H: 600, sw: 64, sb: 96, R: 380, ch: 160, gd: 70, tipo: 'cupula', pal: 'miel', manchas: 18, anillo: .65, seed: 24, lean: -24 },
  chica: { cm: 2.6, H: 22, sw: 5, sb: 7, R: 15, ch: 10, gd: 3, tipo: 'cupula', pal: 'caramelo', manchas: 3, seed: 31 },
};

/* =====================================================================
   LAS ESPORAS QUE FLOTAN (setEsporasSK): en capas de profundidad, como la nieve del capítulo 1 pero sin peso: suben y bajan muy
   despacio, giran con el aire y titilan. De día, oro; de noche, cian (brillan). Las de delante, grandes y desenfocadas (bokeh).
   o = { k (densidad, 1), put (la lista), cae (cm/s hacia abajo, 6; la lluvia del aterrizaje: 60), noche (0…1), viento (cm/s, 12) }
   ===================================================================== */
const SET_CAPAS_ESP_SK = [{ d: 170, n: 5, r: 3.2, bok: 1 }, { d: 340, n: 10, r: 2.2, bok: .6 }, { d: 700, n: 30, r: 1.5 }, { d: 1400, n: 50, r: 1.3 }, { d: 2800, n: 80, r: 1.1 }, { d: 6000, n: 110, r: 1 }];
function setBokehSK(col) { const key = 'bok' + col.join(','); if (SET_SK[key]) return SET_SK[key]; return (SET_SK[key] = decLienzoSK(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, cssc(col, .9)); gr.addColorStop(.5, cssc(col, .6)); gr.addColorStop(.85, cssc(col, .2)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); })); }
function setCapaEsporasSK(t, L, i, o) {
  const n = Math.round(L.n * (o.k ?? 1) * (W * H > 1e6 ? 1.2 : 1)); if (n < 1) return; const sc = FOC * CAM.zoom / L.d * U, nk = clamp(o.noche ?? 0), cae = o.cae ?? 6, wind = o.viento ?? 12;
  const mg = 40, SPX = W + mg * 2, SPY = H + mg * 2, cD = [255, 214, 120], cN = PAL_SET_SK.cian, col = mixc(cD, cN, nk), bok = L.bok ? setBokehSK(nk > .5 ? cN : cD) : null;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = nk > .3 ? 'lighter' : 'source-over';
  for (let j = 0; j < n; j++) { const h = q => hsh(j + i * 613, q), r = L.r * (.6 + h(3) * .8) * sc, vv = (cae * (.7 + h(5) * .6) + Math.sin(t * .3 + h(4) * 9) * 4) * sc;
    const y = (((h(2) * SPY + t * vv + Math.sin(t * (.5 + h(6) * .5) + h(7) * 9) * 10 * sc - CAM.y * sc * .0) % SPY) + SPY) % SPY - mg;
    const x = (((h(1) * SPX + t * wind * sc + Math.sin(t * (.4 + h(8) * .6) + h(9) * 9) * 14 * sc - CAM.x * sc) % SPX) + SPX) % SPX - mg, tw = .55 + .45 * Math.sin(t * (1.5 + h(10) * 3) + j);
    const a = (L.bok ? .5 : .45 + h(11) * .45) * tw * (o.a ?? 1);
    if (bok) { const s = Math.max(3, r * 2.8); ctx.globalAlpha = a * .8; ctx.drawImage(bok, x - s / 2, y - s / 2, s, s); }
    else { const s = Math.max(1, Math.round(r * 1.3)); ctx.fillStyle = cssc(h(12) < .12 ? [255, 250, 230] : col, a); ctx.fillRect(Math.round(x), Math.round(y), s, s); } }
  ctx.restore(); T0();
}
function setEsporasSK(t, o = {}) {
  if ((o.k ?? 1) < .01) return; SET_CAPAS_ESP_SK.forEach((L, i) => { if (o.put) o.put(CAM.z + L.d, () => setCapaEsporasSK(t, L, i, o)); else setCapaEsporasSK(t, L, i, o); });
}
/* rayos de sol entre los sombreros (en la lista, cada uno en su z): list = [[x, z, ancho, fase], …] */
function setRayosSK(put_, t, list, k, o = {}) {
  if (k < .01) return; for (const [x, z, w, ph] of list) put_(z, () => { if (z - CAM.z < 60) return; const kk = k * (.65 + .35 * Math.sin(t * .4 + ph)), sw = Math.sin(t * .25 + ph) * 30, y0 = o.y0 ?? -3200, dx = o.dx ?? 900;
    const P = poly3([[x - w / 2 + sw, y0, z], [x + w / 2 + sw, y0, z], [x + w * .9 + dx, 0, z - 200], [x - w * .9 + dx, 0, z - 200]]); if (!P) return;
    const a = PJ(x, y0, z), b = PJ(x + dx, 0, z), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, cssc(o.col || [255, 232, 170], .2 * kk)); g.addColorStop(.6, cssc(o.col || [255, 232, 170], .1 * kk)); g.addColorStop(1, cssc(o.col || [255, 232, 170], 0));
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); });
}
/* una seta del mundo: inst = {x, z, e (especie), k (escala), f (niebla 0…2), flip, i}. Día/noche cruzados y la capa de brillo (b 0…1) */
function setSetaSK(inst, n, b, o = {}) {
  const E = SET_SK.esp[inst.e], k = inst.k ?? 1, f = inst.f ?? 0, bo = { k, sx: inst.flip ? -1 : undefined }; if (inst.z - CAM.z < 15) return;
  if (o.sombra) sombraContacto(inst.x - E.d.sb * k, inst.x + E.d.sb * k, inst.z - E.d.sb * k * .7, inst.z + E.d.sb * k * .7, { round: true, a: .5, r: E.d.sb * k * .8 });
  const encendida = b > .97 && n > .5;
  if (n < 1) decBillSK(E.dia[f], inst.x, 0, inst.z, bo);
  if (n > 0) decBillSK((encendida ? E.lit : E.noche)[f], inst.x, 0, inst.z, { ...bo, a: n });
  if (b > .01 && !encendida) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; decBillSK(E.brillo, inst.x, 0, inst.z, { ...bo, a: clamp(b * (1 - f * .3)) }); ctx.restore(); }
  if (o.luces > .01 && E.luces) { ctx.save(); ctx.globalCompositeOperation = n > .5 ? 'source-over' : 'screen'; decBillSK(E.luces, inst.x, 0, inst.z, { ...bo, a: clamp(o.luces) }); ctx.restore(); }
}
/* el tope de una seta del mundo: {x, y, z, r} (lo alto del sombrero y el radio donde se cae de pie) */
function setTopeSK(inst) { const E = SET_SK.esp[inst.e] || setEspecieSK(inst.e, SET_ESPECIES_SK[inst.e]), k = inst.k ?? 1; return { x: inst.x + E.top[0] * k * (inst.flip ? -1 : 1), y: -E.top[1] * k, z: inst.z, r: E.R * k * .58 }; }

/* =====================================================================
   EL TELÓN: el bosque lejano, cuatro hileras de setas-torre que se pierden en la bruma dorada (de noche, azul, con puntos que brillan).
   960 × 320 píxeles, el horizonte en la fila 280. Se pinta por columnas: cada hilera guarda qué setas pasan por cada columna.
   ===================================================================== */
function setTelonPintaSK() {
  if (SET_SK.telon) return; const w = 960, h = 320, hr = 280, r = mulberry32(2301), caps = Object.values(PAL_SET_SK.caps);
  const capas = [{ f: .8, n: 34, s: .42 }, { f: .62, n: 24, s: .62 }, { f: .44, n: 16, s: .9 }, { f: .28, n: 11, s: 1.25 }].map(L => {
    const S = []; for (let i = 0; i < L.n; i++) { const x = r() * (w + 120) - 60, sc = L.s * (.7 + r() * .6), alto = (70 + r() * 110) * sc, R_ = (24 + r() * 40) * sc, tipo = r() < .2 ? 2 : r() < .45 ? 1 : 0;
      S.push({ x, sw: (4 + r() * 4) * sc, alto, R: R_, ch: R_ * (tipo === 2 ? 1.1 : tipo === 1 ? .28 : .55), tipo, lean: (r() - .5) * 20 * sc, pal: caps[(r() * caps.length) | 0], glow: r() < .5 ? PAL_SET_SK.cian : r() < .5 ? PAL_SET_SK.turquesa : PAL_SET_SK.violeta, seed: r() * 99 }); }
    const col = Array.from({ length: w }, () => []); S.forEach((m, k) => { for (let x = Math.floor(m.x - m.R - 4); x <= Math.ceil(m.x + m.R + 4); x++) if (x >= 0 && x < w) col[x].push(k); }); return { ...L, S, col }; });
  const hazeD = y => mixc([238, 214, 170], [255, 236, 196], clamp((y - 150) / 130)), hazeN = y => mixc([8, 20, 40], [24, 56, 76], clamp((y - 150) / 130));
  const BD = setBufSK(w, h), BN = setBufSK(w, h), BB = setBufSK(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y * w + x) * 4, Y = hr - y;
    let hit = null;
    for (let li = capas.length - 1; li >= 0 && !hit; li--) { const L = capas[li]; for (const mi of L.col[x]) { const m = L.S[mi], top = m.alto, xc = m.x + m.lean, q = (x - xc) / m.R;
      if (Math.abs(q) < 1) { const s = Math.sqrt(1 - q * q), prof = m.tipo === 2 ? m.ch * (1 - Math.abs(q)) : m.tipo === 1 ? m.ch * Math.pow(s, .3) : m.ch * Math.pow(s, .6), yb = top - m.R * .12 * s;
        if (Y >= yb && Y <= top + prof) { hit = { L, m, parte: 'cap', v: (Y - yb) / Math.max(1, top + prof - yb), q }; break; }
        if (Y < top && Y >= yb - m.R * .16 * s) { hit = { L, m, parte: 'lam', q }; break; } }
      const xs = m.x + m.lean * Math.pow(clamp(Y / top), 1.5), sw = m.sw * (1 + Math.exp(-Y / 8) * .8); if (Y >= -2 && Y < top && Math.abs(x - xs) < sw) { hit = { L, m, parte: 'pie', u: (x - xs) / sw }; break; } } }
    if (!hit) { if (y >= hr) { const v = (y - hr) / (h - hr); setPonSK(BD, k, mixc(hazeD(hr), [150, 150, 80], v * .4)); setPonSK(BN, k, mixc(hazeN(hr), [6, 16, 26], v * .6)); } continue; }
    const { L, m } = hit; let cD, cN, b = 0;
    if (hit.parte === 'cap') { const lam = .45 - hit.q * .3 + hit.v * .3 + (hit.v > .92 && hit.q > 0 ? .3 : 0); cD = decRampaSK(m.pal, lam, x, y); cN = decRampaSK(PAL_SET_SK.capN, lam * .8, x, y); b = hsh(x, y + m.seed) < .05 ? 1 : hit.v < .12 ? .6 : 0; }
    else if (hit.parte === 'lam') { cD = decRampaSK(PAL_SET_SK.laminas, .4, x, y); cN = decRampaSK(PAL_SET_SK.laminasN, .5, x, y); b = .45; }
    else { const lam = .5 - hit.u * .3; cD = decRampaSK(PAL_SET_SK.pie, lam, x, y); cN = decRampaSK(PAL_SET_SK.pieN, lam * .7, x, y); b = hsh(x * 3, y) < .02 ? 1 : 0; }
    const f = L.f + (y > hr - 30 ? (y - hr + 30) / 30 * .15 : 0);
    setPonSK(BD, k, mixc(cD, hazeD(y), f)); setPonSK(BN, k, mixc(cN, hazeN(y), f * .85)); if (b > 0) setPonSK(BB, k, m.glow, Math.round(255 * b * (1 - L.f * .6))); }
  /* la bruma baja sobre el horizonte */
  const nieb = (B, col, a) => { const g = B.g; g.putImageData(B.im, 0, 0); for (let y = hr - 56; y < hr; y++) { const k = y < hr - 22 ? 1 - (hr - 22 - y) / 34 : 1 - (y - hr + 22) / 26; for (let x = 0; x < w; x++) if (k * a * (.7 + .3 * N2(x * .03, y * .2)) > decDitSK(x, y)) { g.fillStyle = cssc(col, .5); g.fillRect(x, y, 1, 1); } } return B.c; };
  SET_SK.telon = { dia: nieb(BD, [255, 238, 200], .55), noche: nieb(BN, [30, 70, 92], .4), brillo: setFinBufSK(BB), hr: hr / h };
}
function setTelonSK(t, n, b, o = {}) {
  setTelonPintaSK(); const T = SET_SK.telon, op = { hr: T.hr, span: o.span ?? 2.4, cx: .5, dist: o.dist ?? 90000, relleno: n > .5 ? 'rgb(8,18,30)' : 'rgb(196,182,120)' };
  if (n < 1) decFondoSK(T.dia, op); if (n > 0) decFondoSK(T.noche, { ...op, a: n, relleno: null }); if (b > .01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; decFondoSK(T.brillo, { ...op, a: b * .8, relleno: null }); ctx.restore(); }
}

/* =====================================================================
   EL SUELO DE MUSGO (bosque): tres planos (cerca a 2,6 cm por píxel, medio a 7, lejos a 24). Musgo con matas, manchas de sol que
   se cuelan entre los sombreros, las sombras de las setas cercanas horneadas, el sendero de tierra con sus losas, florecitas y
   esporas caídas. La noche se saca del día (multiplicado en azul) con puntitos de musgo que brillan.
   ===================================================================== */
function setSueloPintaSK(R, cm, f, extra) {
  const w = Math.round((R.x1 - R.x0) / cm), h = Math.round((R.z1 - R.z0) / cm);
  const c = decPixSK(w, h, (x, y) => f(R.x0 + (x + .5) * cm, R.z1 - (y + .5) * cm, x, y, cm));
  if (extra) extra(c.getContext('2d'), w, h);
  return c;
}
/* la noche de un suelo: azul, con puntitos que brillan (cian y turquesa) */
function setSueloNocheSK(c, dens = .0016, seed = 5) { const r = mulberry32(seed); return setMultSK(c, [44, 74, 124], (g, w, h) => { const n = Math.round(w * h * dens);
  for (let i = 0; i < n; i++) { const x = r() * w | 0, y = r() * h | 0, c2 = r() < .6 ? PAL_SET_SK.cian : PAL_SET_SK.turquesa; g.fillStyle = cssc(c2, .5 + r() * .5); g.fillRect(x, y, 1, 1); if (r() < .15) { g.fillStyle = cssc(c2, .3); g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } } }); }
const setSenderoXSK = Z => 40 + Math.sin(Z * .0012) * 150 + Math.max(0, Z - 1300) * .14;
/* el medio ancho del sendero (se abre un poco a lo lejos, como los caminos de verdad) */
const setAnchoSendaSK = Z => 96 + N2(Z * .01, 3) * 28 + Math.max(0, Z - 3000) * .005;
function setMusgoSK(X, Z, x, y, cm, sombras, senda = true, fino = true) {
  const M = PAL_SET_SK.musgo; let v = .42 + FBM(X * .0025, Z * .0025, 3) * .22 + (fino ? N2(X * .03, Z * .03) * .08 : 0) + (cm < 5 ? N2(X * .2, Z * .2) * .06 : 0);
  if (N2(X * .012 + 3, Z * .012) > .22) v += .13;
  const sol = N2(X * .0018 + 11, Z * .0022 + 4); let oro = sol > .18 ? clamp((sol - .18) * 4) : 0;
  for (const [sx, sz, sr] of sombras) { const d = Math.hypot(X - sx, (Z - sz) * 1.35) / sr; if (d < 1) { v -= .26 * (1 - d * d); oro *= d; } }
  let c = decRampaSK(M, v + oro * .12, x, y); if (oro > 0) c = mixc(c, [236, 214, 120], oro * .35);
  /* el sendero: tierra pisada con losas redondas */
  const xp = setSenderoXSK(Z), dp = Math.abs(X - xp) - setAnchoSendaSK(Z);
  if (senda && dp < 0 && Z > 700) { c = decRampaSK(PAL_SET_SK.tierra, .42 + N2(X * .05, Z * .05) * .15 + (dp > -10 ? -.15 : 0), x, y);
    const cz = Math.floor(Z / 70), sx = xp + (hsh(cz, 7) - .5) * 70, sz = cz * 70 + 35, ds = Math.hypot(X - sx, (Z - sz) * 1.2) / (20 + hsh(cz, 8) * 8);
    if (ds < 1) c = decRampaSK(PAL_SET_SK.piedra, .62 - ds * .3 + (Z - sz > 6 ? .12 : 0) + N2(X * .3, Z * .3) * .08, x, y); else if (ds < 1.25) c = decRampaSK(PAL_SET_SK.tierra, .15, x, y); }
  else if (senda && dp < 14 && Z > 700) c = decRampaSK(M, v - .18, x, y);
  /* florecitas, tréboles y esporas caídas (solo cerca) */
  if (cm < 5) { const fx = Math.floor(X / 9), fz = Math.floor(Z / 9), hf = hsh(fx, fz); if (hf < .014 && dp > 10) { const ux = X - fx * 9 - 4.5, uz = Z - fz * 9 - 4.5; if (Math.abs(ux) < 3 && Math.abs(uz) < 3) c = Math.abs(ux) < 1.5 && Math.abs(uz) < 1.5 ? [250, 220, 90] : [[255, 250, 240], [250, 180, 200], [200, 210, 255], [255, 236, 150]][Math.floor(hf * 1000) % 4]; }
    if (hsh(x, y + 7) < .003) c = [255, 226, 140]; }
  return c;
}

/* LA FALDA DEL HORIZONTE: el suelo más allá del plano lejano (z 24000) hasta la raya del horizonte, en pantalla y de una pasada: del color del
   borde lejano del musgo (muestreado al pintar) a la bruma del pie del telón. Sin ella, entre el césped y los pies de las setas lejanas quedaba
   una banda beige plana (el relleno del telón) y las setas parecían flotar. Va después del telón y antes de los planos del suelo. */
function setFaldaSK(n, zLej = 24000) {
  const F = SET_SK.falda; if (!F || CAM.y >= 0) return; const hz = decHorSK(), yl = Math.max(hz + 2, decPxSK(CAM.x, 0, zLej)[1]); if (hz >= H) return;
  const lej = mixc(F.dia, F.noche, n), bru = mixc(F.bruD, F.bruN, n), g = ctx.createLinearGradient(0, hz, 0, yl);
  g.addColorStop(0, cssc(mixc(lej, bru, .7))); g.addColorStop(.3, cssc(mixc(lej, bru, .35))); g.addColorStop(1, cssc(lej));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = g; ctx.fillRect(0, Math.floor(hz), W, H - Math.floor(hz) + 1); ctx.restore(); T0(); }
/* EL SENDERO MÁS ALLÁ DEL PLANO DE CERCA: una cinta en el suelo en perspectiva exacta (poly3 con su z en cada punto), con el borde de musgo
   pisado, las losas redondas hasta z 7000 y la bruma de lejos (la misma del plano lejano); se pierde en la distancia hacia z 20000. */
const SET_SENDA_SK = { z0: 2870, z1: 20500, tierra: [140, 100, 62], borde: [62, 84, 32], piedra: [182, 172, 152], losa: [104, 76, 50] };
function setSendaSK(n) {
  const Q = SET_SENDA_SK, za = Math.max(Q.z0, CAM.z + 16); if (za >= Q.z1 || CAM.y >= -1) return;
  const ancho = setAnchoSendaSK, noche = c => mixc(c, [c[0] * 44 / 255, c[1] * 74 / 255, c[2] * 124 / 255], n), niebla = z => clamp((z - 6000) / 16000) * .6;
  const col = (c, z) => noche(mixc(c, SET_NIEBLA_D_SK, niebla(z)));
  const Yz = z => PJ(CAM.x, 0, z)[1], Ya = Yz(za), Yb = Yz(Q.z1); if (Ya - Yb < .5) return;
  const zs = []; for (let z = za; z < Q.z1; z += Math.max(30, (z - CAM.z) * .025)) zs.push(z); zs.push(Q.z1);
  const cinta = (extra, c, alfa) => { ctx.beginPath(); zs.forEach((z, i) => { const p = PJ(setSenderoXSK(z) - ancho(z) - extra, 0, z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
    for (let i = zs.length - 1; i >= 0; i--) { const z = zs[i], p = PJ(setSenderoXSK(z) + ancho(z) + extra, 0, z); ctx.lineTo(p[0], p[1]); } ctx.closePath();
    const g = ctx.createLinearGradient(0, Ya, 0, Yb); for (const z of [za, 4000, 6000, 9000, 12000, 15000, 18000, Q.z1]) { if (z < za) continue; g.addColorStop(clamp((Ya - Yz(z)) / (Ya - Yb)), cssc(col(c, z), alfa * (1 - sm(clamp((z - 12500) / 8000))))); }
    ctx.fillStyle = g; ctx.fill(); };
  cinta(14, Q.borde, .55); cinta(0, Q.tierra, 1);
  /* las losas: cada 70 cm, como en el plano de cerca */
  for (let cz = Math.ceil((za - 35) / 70); cz * 70 + 35 < 7000; cz++) { const sz = cz * 70 + 35, sx = setSenderoXSK(sz) + (hsh(cz, 7) - .5) * 70, r = 20 + hsh(cz, 8) * 8, d = sz - CAM.z, s = PS(sz);
    const rx = r * s, ry = Math.max(.3 / U, rx * -CAM.y / d * 1.2); if (rx * U < .7) break; const p = PJ(sx, 0, sz);
    ctx.fillStyle = cssc(col(Q.losa, sz)); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx * 1.25, ry * 1.25, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = cssc(col(Q.piedra, sz)); ctx.beginPath(); ctx.ellipse(p[0], p[1] - ry * .15, rx, ry, 0, 0, TAU); ctx.fill(); }
}

/* =====================================================================
   LAS PIEZAS DEL BOSQUE: el tocón hueco del Hongo (por fuera), helechos, rocas con musgo y setitas en corro
   ===================================================================== */
function setToconPintaSK() {
  /* 560 × 700 cm a 2,6: corteza con surcos, raíces que se abren en el pie, el borde roto con musgo, yesqueros en repisa y la puerta en
     arco con su luz dentro, una ventanita redonda, la bufanda colgada de un muñón y un buzón */
  const cm = 2.6, w = 216, h = 272, cx = w / 2, BD = setBufSK(w, h), BN = setBufSK(w, h), BL = setBufSK(w, h), C = PAL_SET_SK.corteza, CN = PAL_SET_SK.maderaN, M = PAL_SET_SK.musgo;
  const rad = Y => 190 + 60 * Math.exp(-Y / 70) + N2(Y * .01, 4) * 10, topY = X => 610 + N2(X * .02, 9) * 60 + Math.sin(X * .05) * 18 - Math.max(0, Math.abs(X) - 120) * .4;
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { const X = (px + .5 - cx) * cm, Y = (h - py - .5) * cm, k = (py * w + px) * 4;
    const rr = rad(Y), raiz = Y < 60 && Math.abs(Math.sin(X * .022 + 1)) > .7 && Math.abs(X) < rr + 70 - Y; if (!(Math.abs(X) < rr || raiz) || Y > topY(X)) continue;
    const u = X / rr, sh = Math.sqrt(Math.max(0, 1 - u * u)); let lam = .32 + .4 * sh - .22 * u + (((X / 11 + N2(Y * .01, X * .02) * 3) % 1 + 1) % 1 < .25 ? -.18 : 0) + N2(X * .1, Y * .02) * .08;
    let cD = decRampaSK(C, lam, px, py), cN = decRampaSK(CN, lam * .8, px, py), cL = null;
    if (Y > topY(X) - 22 - N2(X * .1, 2) * 10) { cD = decRampaSK(M, .45 + (Y - topY(X) + 22) / 22 * .3, px, py); cN = decRampaSK(PAL_SET_SK.pieN, .3, px, py); }
    if (Y < 30 + N2(X * .05, 3) * 20) { cD = decRampaSK(M, .35 + N2(X * .2, Y * .2) * .3, px, py); cN = decRampaSK(PAL_SET_SK.pieN, .25, px, py); }
    /* los yesqueros (el Hongo es uno): repisas semicirculares en el tronco */
    for (const [yx, yy, yr] of [[-150, 380, 44], [-120, 300, 30], [140, 450, 52], [160, 360, 34], [-60, 540, 26]]) { const dy = Y - yy, dx = X - yx; if (dy > 0 && dy < yr * .45 && Math.abs(dx) < yr * Math.sqrt(1 - dy / (yr * .45))) { const v = .5 + dy / (yr * .45) * .35 - Math.abs(dx) / yr * .2;
      cD = decRampaSK(PAL_SET_SK.caps.avellana, v + (((dy / 4) | 0) % 2 ? .08 : 0), px, py); if (dy < 3) cD = decRampaSK(PAL_SET_SK.caps.crema, .6, px, py); cN = decRampaSK(PAL_SET_SK.capN, v * .7, px, py); } }
    /* la puerta en arco (hueca: luz cálida dentro) */
    const pw = 150, ph = 190, dx = X - 0, ay = ph - pw / 2; const dentro = Math.abs(dx) < pw / 2 && (Y < ay || Math.hypot(dx, Y - ay) < pw / 2), marco = Math.abs(dx) < pw / 2 + 8 && (Y < ay || Math.hypot(dx, Y - ay) < pw / 2 + 8);
    if (dentro) { const fondo = clamp(1 - Y / ph); cD = decRampaSK([[30, 18, 12], [70, 40, 20], [150, 90, 40], [230, 160, 80]], .25 + fondo * .45 + N2(X * .1, Y * .1) * .1, px, py); cN = decRampaSK([[10, 8, 12], [40, 24, 16], [90, 56, 30]], .3 + fondo * .4, px, py); cL = mixc(PAL_SET_SK.ambar, [255, 230, 170], fondo * .5); }
    else if (marco) { cD = decRampaSK(C, .12, px, py); cN = decRampaSK(CN, .15, px, py); }
    /* la ventanita redonda */
    const dv = Math.hypot(X - 110, Y - 300); if (dv < 30) { if (dv > 24) { cD = decRampaSK(PAL_SET_SK.madera, .4, px, py); cN = decRampaSK(CN, .4, px, py); } else { const cruz = Math.abs(X - 110) < 2 || Math.abs(Y - 300) < 2; cD = cruz ? decRampaSK(PAL_SET_SK.madera, .3, px, py) : [214, 160, 90]; cN = cruz ? [20, 16, 20] : [160, 110, 60]; if (!cruz) cL = PAL_SET_SK.ambar; } }
    setPonSK(BD, k, cD); setPonSK(BN, k, cN); if (cL) setPonSK(BL, k, cL); }
  /* la bufanda colgada de un muñón (rayas de colores) y el buzón */
  for (const B of [BD, BN]) { const g = B.g; g.putImageData(B.im, 0, 0); const noche = B === BN, F = (x, y, ww, hh, col) => { g.fillStyle = cssc(noche ? mixc(col, [10, 20, 40], .7) : col); g.fillRect(x, y, ww, hh); };
    F(cx + 58, 120, 14, 3, [70, 48, 34]); for (let i = 0; i < 26; i++) F(cx + 60 + (i > 13 ? 4 : 0), 122 + i, 6, 1, [[200, 70, 60], [240, 200, 110], [90, 140, 110], [230, 230, 220]][Math.floor(i / 3) % 4]); F(cx + 59, 148, 2, 3, [200, 70, 60]); F(cx + 63, 148, 2, 3, [240, 200, 110]);
    F(cx - 92, 205, 3, 40, [70, 48, 34]); F(cx - 100, 196, 20, 12, [150, 60, 50]); F(cx - 100, 196, 20, 2, [190, 90, 70]); F(cx - 82, 198, 2, 6, [220, 200, 90]); B.im = g.getImageData(0, 0, w, h); B.d = B.im.data; }
  return { dia: decSprSK(setFinBufSK(BD), cm, .5), noche: decSprSK(setFinBufSK(BN), cm, .5), luces: decSprSK(setFinBufSK(BL), cm, .5) };
}
/* helecho, roca con musgo y corro de setitas: piezas pequeñas (con su versión de noche) */
function setPiezasPintaSK() {
  const r = mulberry32(2401), cm = 2.6;
  const helecho = (seed, alto) => { const rr = mulberry32(seed), w = 70, h = Math.round(alto / cm), c = mk(w, h), g = c.getContext('2d'); g.lineCap = 'round';
    for (let f = 0; f < 7; f++) { const a0 = -PI / 2 + (f - 3) * .32 + (rr() - .5) * .2, L_ = h * (.65 + rr() * .35); let x = w / 2, y = h, ang = a0; for (let s = 0; s < 14; s++) { const nx = x + Math.cos(ang) * L_ / 14, ny = y + Math.sin(ang) * L_ / 14;
      g.strokeStyle = cssc(decRampaSK(PAL_SET_SK.musgo, .35 + s / 14 * .4, s, f)); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke();
      const lf = (1 - s / 14) * 7 + 1.5; for (const sd of [-1, 1]) { g.strokeStyle = cssc(decRampaSK(PAL_SET_SK.musgo, .4 + s / 14 * .35 + (sd > 0 ? .12 : 0), s, sd)); g.beginPath(); g.moveTo(nx, ny); g.lineTo(nx + Math.cos(ang + sd * 1.25) * lf, ny + Math.sin(ang + sd * 1.25) * lf); g.stroke(); }
      x = nx; y = ny; ang += .07 * Math.sign(a0 + PI / 2 || 1); } }
    return decDuroSK(c); };
  const roca = seed => { const rr = mulberry32(seed), w = 60, h = 34; return decPixSK(w, h, (x, y) => { const u = (x - w / 2) / (w / 2), top = h * (.15 + .25 * Math.abs(u) + N2(x * .1, seed) * .15); if (Math.abs(u) > .97 || y < top) return null;
    const v = .65 - (y - top) / (h - top) * .45 - u * .2 + N2(x * .2, y * .2) * .08; return y - top < 4 + N2(x * .3, 1) * 3 ? decRampaSK(PAL_SET_SK.musgo, .45 + N2(x * .2, y) * .2, x, y) : decRampaSK(PAL_SET_SK.piedra, v, x, y); }); };
  const S = c => decSprSK(c, cm, .5), N = c => S(setMultSK(c, [44, 74, 124]));
  const hel = [helecho(11, 110), helecho(12, 80), helecho(13, 140)], roc = [roca(21), roca(22)];
  const mini = [setSetaPintaSK({ cm, H: 30, sw: 4, sb: 6, R: 12, ch: 18, gd: 2, tipo: 'conica', pal: 'crema', seed: 41, glow: 'turquesa' }), setSetaPintaSK({ cm, H: 18, sw: 5, sb: 6, R: 16, ch: 8, gd: 3, tipo: 'cupula', pal: 'teja', manchas: 4, seed: 42 }),
    setSetaPintaSK({ cm, H: 40, sw: 5, sb: 8, R: 20, ch: 9, gd: 4, tipo: 'plana', pal: 'miel', seed: 43, glow: 'violeta' })];
  SET_SK.piezas = { helecho: hel.map(c => ({ dia: S(c), noche: N(c) })), roca: roc.map(c => ({ dia: S(c), noche: N(c) })), mini: mini.map(p => ({ dia: decSprSK(p.dia, cm, .5), noche: decSprSK(p.noche, cm, .5), brillo: decSprSK(p.brillo, cm, .5) })) };
}
/* una pieza pequeña: P = {dia, noche, brillo?}; n noche, b brillo */
function setPiezaSK(P, x, z, n, b, o = {}) { if (z - CAM.z < 15) return; if (n < 1) decBillSK(P.dia, x, 0, z, o); if (n > 0) decBillSK(P.noche, x, 0, z, { ...o, a: n }); if (b > .01 && P.brillo) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; decBillSK(P.brillo, x, 0, z, { ...o, a: b }); ctx.restore(); } }

/* =====================================================================
   1 · EL BOSQUE DE SETAS (bosqueSetasSK): setas gigantes como torres, esporas doradas que flotan, musgo y luz de pan recién hecho;
   de noche, las setas brillan en azul. El sombrero del aterrizaje (botable) y el tocón del Hongo.
   o: { noche, encienden, brillo, esporas (1; la lluvia de esporas del aterrizaje: 3), cae (cm/s, 6; la lluvia: 45), rayos (1), items,
        actores, post, tono, grado }.  D.sombreros = [{x, y, z, r}, …] (el primero, el del aterrizaje), D.tronco = [x, z] (la puerta).
   ===================================================================== */
const BOSQUE_SK = { X0: -8000, X1: 8000, Z1: 22000, SOMBRERO: null, SOMBREROS: [], MUSGO: [300, 1400], CHICA: [470, 1330], TRONCO: [-1150, 2750], PUERTA_TRONCO: [-1150, 2690] };
/* las setas del bosque: las de cerca a mano, las del fondo sembradas (siempre las mismas) */
const SET_BOSQUE_A_MANO_SK = [{ x: -40, z: 1500, e: 'heroe' }, { x: 380, z: 1600, e: 'media4', k: .62 }, { x: 640, z: 1520, e: 'media3', k: .5 },
  { x: -820, z: 2100, e: 'media1', k: 1 }, { x: 1250, z: 2300, e: 'media2', k: .9 }, { x: -1900, z: 3600, e: 'torre1', k: .8 }, { x: 900, z: 3300, e: 'torre3', k: .9 },
  { x: 2400, z: 4400, e: 'parasol', k: .9 }, { x: -560, z: 4300, e: 'media2', k: 1.2, flip: 1 }, { x: -1500, z: 1250, e: 'media3', k: .9, flip: 1 }, { x: 1700, z: 1400, e: 'media1', k: .8, flip: 1 },
  { x: 200, z: 5600, e: 'torre2', k: .8 }, { x: -2900, z: 2400, e: 'media4', k: 1.4 }, { x: 2900, z: 2600, e: 'media3', k: 1.5 }];
function setBosqueListaSK() {
  if (SET_SK.bosqueLista) return SET_SK.bosqueLista; const r = mulberry32(2501), L = SET_BOSQUE_A_MANO_SK.map((m, i) => ({ ...m, i }));
  const torres = ['torre1', 'torre2', 'torre3', 'parasol', 'media2'];
  for (let i = 0; i < 46; i++) { const z = 5000 + Math.pow(r(), .8) * 15000, x = (r() * 2 - 1) * (1500 + z * .75); if (Math.abs(x - setSenderoXSK(z)) < 500) continue; L.push({ x, z, e: torres[(r() * torres.length) | 0], k: .6 + r() * .7, flip: r() < .5, i: 100 + i }); }
  L.forEach(m => { m.f = m.z < 3000 ? 0 : m.z < 7500 ? 1 : 2; });
  return (SET_SK.bosqueLista = L);
}
function setBosquePintaSK() {
  if (SET_SK.bosque) return; setCielosPintaSK(); setTelonPintaSK(); for (const k in SET_ESPECIES_SK) setEspecieSK(k, SET_ESPECIES_SK[k]); if (!SET_SK.piezas) setPiezasPintaSK();
  const L = setBosqueListaSK(), sombras = L.filter(m => m.z < 6000).map(m => { const E = SET_SK.esp[m.e], k = m.k ?? 1; return [m.x + E.R * k * .28, m.z - E.R * k * .12, E.R * k * .95]; }).concat([[BOSQUE_SK.TRONCO[0] + 90, BOSQUE_SK.TRONCO[1], 330]]);
  const cerca = setSueloPintaSK({ x0: -1500, x1: 1500, z0: 600, z1: 2900 }, 2.6, (X, Z, x, y, cm) => setMusgoSK(X, Z, x, y, cm, sombras));
  /* el sendero, más allá del plano de cerca, no va en las texturas (en tiras de hplane salía en zigzag): es una cinta en perspectiva exacta (setSendaSK) */
  const medio = setSueloPintaSK({ x0: -4200, x1: 4200, z0: -1000, z1: 6200 }, 7, (X, Z, x, y, cm) => setMusgoSK(X, Z, x, y, cm, sombras, false));
  const lejos = setSueloPintaSK({ x0: -16000, x1: 16000, z0: 6000, z1: 24000 }, 24, (X, Z, x, y, cm) => mixc(setMusgoSK(X, Z, x, y, cm, [], false), SET_NIEBLA_D_SK, clamp((Z - 6000) / 16000) * .6));
  /* los flancos: el musgo a los lados del plano medio (x ±4200…±16000) hasta donde empieza el lejano; sin ellos, en los planos altos quedaban
     dos triángulos sin suelo abajo a los lados */
  const flanco = (x0, x1) => setSueloPintaSK({ x0, x1, z0: -3000, z1: 6000 }, 16, (X, Z, x, y, cm) => setMusgoSK(X, Z, x, y, cm, [], false, false));
  const fI = flanco(-16000, -4200), fD = flanco(4200, 16000), lejosN = setSueloNocheSK(lejos, .001, 7);
  /* el color del borde lejano del musgo (para la falda del horizonte) */
  const borde = c => { const d = c.getContext('2d').getImageData(0, 0, c.width, 4).data; let r = 0, g = 0, b = 0, k = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0) { r += d[i]; g += d[i + 1]; b += d[i + 2]; k++; } return [r / k, g / k, b / k].map(Math.round); };
  SET_SK.falda = { dia: borde(lejos), noche: borde(lejosN), bruD: [252, 234, 194], bruN: [26, 62, 82] };
  SET_SK.bosque = { cerca: { dia: decTexSK(cerca, 2.6), noche: decTexSK(setSueloNocheSK(cerca, .0016, 5), 2.6) }, medio: { dia: decTexSK(medio, 7), noche: decTexSK(setSueloNocheSK(medio, .002, 6), 7) },
    lejos: { dia: decTexSK(lejos, 24), noche: decTexSK(lejosN, 24) }, flancoI: { dia: decTexSK(fI, 16), noche: decTexSK(setSueloNocheSK(fI, .001, 8), 16) },
    flancoD: { dia: decTexSK(fD, 16), noche: decTexSK(setSueloNocheSK(fD, .001, 9), 16) }, tocon: setToconPintaSK() };
  /* los sombreros botables */
  BOSQUE_SK.SOMBREROS = [L[0], L[1], L[2]].map(setTopeSK); BOSQUE_SK.SOMBRERO = BOSQUE_SK.SOMBREROS[0];
}
/* las piezas pequeñas del bosque: [tipo, índice, x, z, escala] */
const SET_BOSQUE_PIEZAS_SK = [['helecho', 0, -380, 1320, 1], ['helecho', 2, 820, 1700, 1.1], ['helecho', 1, -620, 1650, .9], ['helecho', 0, 1050, 1250, 1.2], ['helecho', 2, -1150, 1900, 1.3], ['helecho', 1, 260, 2100, 1],
  ['roca', 0, -250, 1180, 1.2], ['roca', 1, 700, 1260, .9], ['roca', 0, -900, 2500, 1.6], ['roca', 1, 1500, 2000, 1.5],
  ['mini', 0, 520, 1310, 1], ['mini', 1, 500, 1345, 1], ['mini', 2, -320, 1250, 1], ['mini', 1, -300, 1270, .8], ['mini', 0, 900, 1500, 1.2], ['mini', 2, 120, 1250, .9], ['mini', 1, -700, 1450, 1.1], ['mini', 0, -1000, 2650, 1.5], ['mini', 2, -1290, 2700, 1.4]];
function bosqueSetasSK(put_, t, o = {}) {
  setBosquePintaSK(); const B = SET_SK.bosque, Q = BOSQUE_SK, n = setNocheSK(o), bG = setBrilloSK(t, o, 0, n), L = setBosqueListaSK(); lightsBegin(); T0();
  setCieloSK(t, { noche: n }); setTelonSK(t, n, bG); setFaldaSK(n);
  /* el suelo: lejos, los flancos, medio y cerca (este, nítido); luego el sendero */
  const suelo = (T, x0, x1, z0, z1, a) => hplane(T, x0, x1, z0, z1, 0, a < 1 ? { a } : {});
  for (const [P, R_, nit] of [[B.lejos, [-16000, 16000, 6000, 24000]], [B.flancoI, [-16000, -4200, -3000, 6000]], [B.flancoD, [4200, 16000, -3000, 6000]], [B.medio, [-4200, 4200, -1000, 6200]], [B.cerca, [-1500, 1500, 600, 2900], 1]]) {
    if (R_[1] < CAM.x - 2.2 * (R_[3] - CAM.z) / Math.max(.05, CAM.zoom) || R_[0] > CAM.x + 2.2 * (R_[3] - CAM.z) / Math.max(.05, CAM.zoom)) continue;
    const f = () => { if (n < 1) suelo(P.dia, ...R_, 1); if (n > 0) suelo(P.noche, ...R_, n); }; nit ? decNitSK(f) : f(); }
  setSendaSK(n);
  /* las setas, cada una en su z */
  const brillos = [];
  for (const m of L) { if (m.z - CAM.z < 15) continue; const b = setBrilloSK(t, o, m.i, n); put_(m.z, () => setSetaSK(m, n, b, { sombra: m.z < 3200 }));
    if (b > .02 && m.f < 2) brillos.push([m, b]); }
  /* el tocón del Hongo: su puerta da luz cálida (siempre un poco; de noche, más) */
  { const [tx, tz] = Q.TRONCO, T = B.tocon; put_(tz, () => { if (tz - CAM.z < 15) return; sombraContacto(tx - 260, tx + 260, tz - 120, tz + 120, { round: true, a: .5, r: 60 }); if (n < 1) decBillSK(T.dia, tx, 0, tz); if (n > 0) decBillSK(T.noche, tx, 0, tz, { a: n });
    ctx.save(); ctx.globalCompositeOperation = 'screen'; decBillSK(T.luces, tx, 0, tz, { a: .35 + .65 * n }); ctx.restore(); const p = PJ(tx, -90, tz - 30); LGT(p[0], p[1], 260 * PS(tz), '255,170,90', .25 + .35 * n); }); }
  /* las piezas pequeñas */
  const PZ = SET_SK.piezas; for (const [tp, i, x, z, k] of SET_BOSQUE_PIEZAS_SK) put_(z, () => setPiezaSK(PZ[tp][i], x, z, n, tp === 'mini' ? setBrilloSK(t, o, x, n) : 0, { k }));
  /* la seta pequeña que no habla */
  put_(Q.CHICA[1], () => { const E = SET_SK.esp.chica; sombraContacto(Q.CHICA[0] - 8, Q.CHICA[0] + 8, Q.CHICA[1] - 6, Q.CHICA[1] + 6, { round: true, a: .4, r: 6 }); setSetaSK({ x: Q.CHICA[0], z: Q.CHICA[1], e: 'chica', k: 1.5 }, n, setBrilloSK(t, o, 7, n)); });
  /* rayos de sol entre los sombreros y su brillo en el suelo */
  setRayosSK(put_, t, [[-900, 3200, 260, 0], [600, 4200, 380, 2], [-200, 2600, 180, 4], [1800, 5200, 420, 1]], (o.rayos ?? 1) * (1 - n), { dx: 1100 });
  /* las esporas, por capas en la lista */
  setEsporasSK(t, { put: put_, k: o.esporas ?? 1, noche: n, cae: o.cae });
  /* las luces del brillo (LGT, después del velo de noche): las setas de cerca y medias */
  for (const [m, b] of brillos) { const E = SET_SK.esp[m.e], tp = setTopeSK(m), d = m.z - CAM.z; if (d < 60 || d > 9000) continue; const p = PJ(tp.x, tp.y + E.R * (m.k ?? 1) * .25, m.z), s = PS(m.z);
    LGT(p[0], p[1], Math.min(E.R * (m.k ?? 1) * 1.6 * s, 700), E.glow.join(','), .2 * b * (m.f ? .6 : 1)); }
  if (n > .05) for (const [x, z] of [[-700, 1500], [900, 1700], [-300, 2600], [400, 1300]]) decCharcoSK(x, 0, z, 380, [80, 200, 255], .12 * n * bG);
  const fin = decCierreSK(o, { tono: mixc([255, 240, 214], [196, 220, 255], n), vig: lerp(.55, .78, n), antesLuz: () => { const g = o.grado ?? 1; if (n > 0) tint([70, 100, 170], .38 * n * g); if (n < 1) tint([255, 226, 170], .08 * (1 - n) * g, 'soft-light'); } });
  const luz = (x, y, z) => { let k = .3 * (1 - n), col = [255, 214, 150];
    for (const [m, b] of brillos) { if (m.f) continue; const E = SET_SK.esp[m.e], R_ = E.R * (m.k ?? 1), d = Math.hypot(x - m.x, z - m.z) / (R_ * 1.8); const kk = b * clamp(1 - d) * .65; if (kk > k) { k = kk; col = E.glow; } }
    return { k, col }; };
  return decConItemsSK({ fin, luz, sombreros: Q.SOMBREROS, sombrero: Q.SOMBRERO, tronco: Q.PUERTA_TRONCO, noche: n }, put_, t, o);
}

/* =====================================================================
   2 · LA ALDEA DE LAS SETAS (aldeaSetasSK): casitas en los pies de las setas, con puerta en arco y ventanas redondas; la plaza de tierra
   apisonada con su corro de piedras; la calle mayor que la cruza por delante (z 700) y se alarga hacia el este (la huida) hasta el callejón
   sin salida; el cartel «BIENBENIDOS, FORASTEROS» (la B tachada y una V fina encima, de otra mano); el libro de visitas en su atril (los
   nombres tachados; o.firma: SKI firma); la cocina comunal (la olla enorme al fuego, bajo una seta parasol); faroles de luciérnagas y
   banderines de hojas. De noche: ventanas cálidas, faroles verdes y las setas en azul.
   o: { noche, encienden, brillo, ventanas (0…1: la luz de las casas; de serie, con la noche), firma (t0), botes ([[x, alto, aplasta 0…1], …]:
        los taburetes de la calle), esporas (.6), rayos, items, actores, post, tono, grado }
   ===================================================================== */
const ALDEA_SK = {
  PLAZA: [0, 1900], R: 1000, CARTEL: [-330, 760], CARTEL_Y: [-140, -232], LIBRO: [260, 820], LIBRO_Y: -112, COCINA: [980, 1900], OLLA: { w: 230, h: 150, y: -30 },
  PUERTAS: [], CASA_MAYOR: [-260, 2700], TEJADOS: [], MIRADOR: { x: -1650, z: 1300, y: -300, r: 300 }, FAROLES: [],
  CALLE: { z: 700, z0: 590, z1: 820, x0: -4600, x1: 8600 }, CALLE_FRENTE: { x: 0, x0: -140, x1: 140 },
  CALLEJON: { x: 6000, x0: 5830, x1: 6170, z0: 900, z1: 2380 }, BOTES: [], COCINA2: [4300, 1250], CASA_HUIDA: [-2400, 900],
};
/* las especies de las casas (puerta [ancho, alto] y ventanas [u, y, r]) y las de la calle */
const SET_CASAS_SK = {
  casa1: { cm: 2.6, H: 420, sw: 74, sb: 102, R: 300, ch: 160, gd: 40, tipo: 'cupula', pal: 'teja', manchas: 12, seed: 51, lean: 10, casa: { puerta: [84, 150], ventanas: [[.55, 262, 17]] } },
  casa2: { cm: 2.6, H: 470, sw: 80, sb: 108, R: 360, ch: 90, gd: 44, tipo: 'plana', pal: 'pan', grietas: 1, seed: 52, lean: -14, glow: 'turquesa', casa: { puerta: [84, 152], ventanas: [[-.52, 300, 17], [.48, 214, 14]] } },
  mayor: { cm: 2.6, H: 560, sw: 100, sb: 140, R: 430, ch: 260, gd: 62, tipo: 'cupula', pal: 'caramelo', manchas: 18, anillo: .84, seed: 53, lean: 8, casa: { puerta: [98, 172], ventanas: [[-.56, 300, 20], [.56, 300, 20], [0, 400, 15]] } },
  casa3: { cm: 2.6, H: 390, sw: 72, sb: 98, R: 260, ch: 300, gd: 34, tipo: 'conica', pal: 'rosa', manchas: 9, seed: 54, lean: 16, glow: 'violeta', casa: { puerta: [80, 146], ventanas: [[.5, 250, 15]] } },
  casa4: { cm: 2.6, H: 440, sw: 78, sb: 104, R: 320, ch: 170, gd: 46, tipo: 'cupula', pal: 'miel', manchas: 14, anillo: .78, seed: 55, lean: -10, casa: { puerta: [84, 150], ventanas: [[-.5, 282, 18]] } },
  casa5: { cm: 2.6, H: 410, sw: 74, sb: 100, R: 330, ch: 80, gd: 40, tipo: 'plana', pal: 'avellana', escamas: 1, seed: 56, lean: 12, casa: { puerta: [82, 148], ventanas: [[.5, 270, 16], [-.45, 200, 13]] } },
  casa6: { cm: 2.6, H: 500, sw: 82, sb: 110, R: 300, ch: 360, gd: 40, tipo: 'conica', pal: 'caramelo', manchas: 12, seed: 57, lean: -18, glow: 'turquesa', casa: { puerta: [84, 150], ventanas: [[-.5, 330, 16], [.5, 250, 16]] } },
  mirador: { cm: 2.6, H: 180, sw: 70, sb: 104, R: 430, ch: 60, gd: 40, tipo: 'plana', pal: 'crema', manchas: 8, seed: 58, lean: 6 },
  bote: { cm: 2.6, H: 92, sw: 20, sb: 30, R: 64, ch: 28, gd: 10, tipo: 'cupula', pal: 'teja', manchas: 5, seed: 59 },
  toldo: { cm: 3.5, H: 560, sw: 42, sb: 70, R: 560, ch: 70, gd: 50, tipo: 'parasol', pal: 'avellana', escamas: 1, anillo: .82, seed: 60, lean: 12 },
};
/* el sitio de cada casa: [x, z, especie, k, flip] — la plaza (a mano), la calle mayor, el callejón y el fondo (sembrados, siempre iguales) */
function setAldeaListaSK() {
  if (SET_SK.aldeaLista) return SET_SK.aldeaLista; const r = mulberry32(2601), L = [], C = ALDEA_SK.CALLE, J = ALDEA_SK.CALLEJON;
  const pon = (x, z, e, k = 1, flip = false, papel = 'calle') => L.push({ x, z, e, k, flip, papel, i: 300 + L.length });
  pon(-980, 1900, 'casa1', 1, false, 'plaza'); pon(-560, 2380, 'casa2', 1, true, 'plaza'); pon(-260, 2700, 'mayor', 1, false, 'mayor'); pon(420, 2520, 'casa3', 1, false, 'plaza');
  pon(760, 2200, 'casa4', 1, true, 'plaza'); pon(1150, 2560, 'casa5', 1, false, 'plaza'); pon(-1650, 1300, 'mirador', 1, false, 'mirador'); pon(1010, 2130, 'toldo', 1, true, 'toldo');
  pon(ALDEA_SK.CASA_HUIDA[0], ALDEA_SK.CASA_HUIDA[1] + 20, 'mayor', .92, true, 'calle');
  const tipos = ['casa1', 'casa2', 'casa3', 'casa4', 'casa5', 'casa6'];
  for (let x = C.x0 + 200; x < C.x1; x += 380 + r() * 170) for (const [z0, dz, f] of [[1080, 90, 0], [1640, 200, 1]]) { const z = z0 + r() * dz;
    if (x > -1450 && x < 1600 && z < 3000) continue; if (x > -2150 && x < -1100 && z < 1500) continue; if (Math.abs(x - ALDEA_SK.COCINA2[0]) < 420 && z < 1500) continue; if (x > J.x0 - 260 && x < J.x1 + 260 && z < 2600) continue; if (Math.abs(x - ALDEA_SK.CASA_HUIDA[0]) < 360 && z < 1400) continue;
    pon(x, z, tipos[(r() * tipos.length) | 0], .88 + r() * .3, r() < .5); }
  for (let z = J.z0 + 40; z < J.z1; z += 330 + r() * 40) { pon(J.x0 - 90, z, tipos[(r() * 6) | 0], .95 + r() * .15, r() < .5, 'callejon'); pon(J.x1 + 90, z + 60, tipos[(r() * 6) | 0], .95 + r() * .15, r() < .5, 'callejon'); }
  pon(J.x, J.z1 + 140, 'casa2', 1.15, false, 'callejon');
  for (let i = 0; i < 22; i++) { const z = 3100 + r() * 2600, x = -4200 + r() * 12500; if (Math.abs(x - 620) < 600 && z < 3500) continue; pon(x, z, tipos[(r() * 6) | 0], .9 + r() * .4, r() < .5, 'fondo'); }
  L.forEach(m => { m.f = m.z < 3600 ? 0 : 1; });
  return (SET_SK.aldeaLista = L);
}
/* las sombras y los caminos, repartidos en celdas de 500 cm (cada píxel del suelo mira solo los de su celda) */
const SET_VACIO_SK = { sombras: [], caminos: [] }, setCeldaSK = (X, Z) => (Math.floor(X / 500) + 200) * 1000 + Math.floor(Z / 500) + 200;
function setCeldasSK(sombras, caminos) { const C = {}, add = (k, x0, x1, z0, z1, it) => { for (let x = Math.floor(x0 / 500); x <= Math.floor(x1 / 500); x++) for (let z = Math.floor(z0 / 500); z <= Math.floor(z1 / 500); z++) { const key = (x + 200) * 1000 + z + 200; (C[key] = C[key] || { sombras: [], caminos: [] })[k].push(it); } };
  for (const s of sombras) add('sombras', s[0] - s[2], s[0] + s[2], s[1] - s[2], s[1] + s[2], s); for (const c of caminos) add('caminos', Math.min(c[0], c[2]) - 60, Math.max(c[0], c[2]) + 60, Math.min(c[1], c[3]) - 60, Math.max(c[1], c[3]) + 60, c); return C; }
/* el suelo de la aldea: musgo, la calle mayor empedrada, la plaza de tierra con su corro de piedras, los caminos a las puertas, el callejón y
   el enlosado de la cocina; las sombras de las casas horneadas */
function setAldeaSueloSK(X, Z, x, y, cm, S) {
  const M = PAL_SET_SK.musgo, T_ = PAL_SET_SK.tierra, P = PAL_SET_SK.piedra, Q = ALDEA_SK, C = Q.CALLE, J = Q.CALLEJON;
  let v = .44 + FBM(X * .0025, Z * .0025, 3) * .2 + N2(X * .03, Z * .03) * .08 + (cm < 5 ? N2(X * .2, Z * .2) * .05 : 0); if (N2(X * .012 + 3, Z * .012) > .22) v += .12;
  const sol = N2(X * .0018 + 11, Z * .0022 + 4); let oro = sol > .2 ? clamp((sol - .2) * 4) : 0, sombra = 0;
  const cel = S.celdas[setCeldaSK(X, Z)] || SET_VACIO_SK;
  for (const [sx, sz, sr] of cel.sombras) { const d = Math.hypot(X - sx, (Z - sz) * 1.35) / sr; if (d < 1) { sombra = Math.max(sombra, 1 - d * d); } } oro *= 1 - sombra;
  let c = decRampaSK(M, v + oro * .1 - sombra * .24, x, y); if (oro > 0) c = mixc(c, [236, 214, 120], oro * .3);
  const tierra = (k, base = .5) => decRampaSK(T_, base + N2(X * .04, Z * .04) * .12 + N2(X * .2, Z * .2) * .05 - sombra * .22 + oro * .08 + k, x, y);
  /* la calle mayor: tierra con cantos redondos sueltos y el borde de hierba */
  const ec = Math.abs(Z - C.z) - (112 + N2(X * .006, 2) * 22);
  if (ec < 0 && X > C.x0 - 300 && X < C.x1 + 300) { c = tierra(0, .52); const gx = Math.floor(X / 34), gz = Math.floor(Z / 30), h = hsh(gx, gz + 400); if (h < .45) { const cx = (gx + .2 + hsh(gx, gz + 401) * .6) * 34, cz = (gz + .25 + hsh(gx, gz + 402) * .5) * 30, d = Math.hypot((X - cx) / (9 + h * 12), (Z - cz) / (7 + h * 8));
      if (d < 1) c = decRampaSK(P, .66 - d * .3 + (Z - cz > 3 ? .1 : -.05) - sombra * .25 + N2(X * .3, Z * .3) * .06, x, y); else if (d < 1.25) c = tierra(-.25); } }
  else if (ec < 16 && X > C.x0 - 300 && X < C.x1 + 300) c = decRampaSK(M, v - .16 - sombra * .2, x, y);
  /* la calle de frente (x 0) hasta la plaza y la plaza: tierra apisonada, un corro de losas y el remolino de piedrecitas del centro */
  const [px0, pz0] = Q.PLAZA, rp = Math.hypot(X - px0, (Z - pz0) * 1.05), bordeP = Q.R * .95 + N2(Math.atan2(Z - pz0, X - px0) * 3, 7) * 90;
  if ((rp < bordeP) || (Math.abs(X) < 140 + N2(Z * .01, 3) * 20 && Z > C.z && Z < pz0)) { c = tierra(0, .56 - clamp(rp / bordeP) * .08);
    const an = Math.atan2(Z - pz0, X - px0), anl = ((an / TAU * 26) % 1 + 1) % 1; if (rp > 250 && rp < 318 && anl > .08 && anl < .92) c = decRampaSK(P, .62 + (rp > 300 ? -.18 : rp < 262 ? .12 : 0) + N2(X * .2, Z * .2) * .08 - sombra * .25, x, y);
    else if (rp < 80) { const ring = (rp / 16 + an / TAU * 2) % 1; if (ring < .45) c = decRampaSK(P, .5 + ring * .3, x, y); } }
  /* los caminitos de cada puerta (hacia la calle o hacia la plaza) con tres losas */
  for (const [dx, dz, tx, tz] of cel.caminos) { const ux = tx - dx, uz = tz - dz, L2 = ux * ux + uz * uz, f = clamp(((X - dx) * ux + (Z - dz) * uz) / L2), qx = dx + ux * f, qz = dz + uz * f, d = Math.hypot(X - qx, Z - qz);
    if (d < 46 + N2(f * 9, dx) * 10) { c = tierra(.02, .6); const k = Math.round(f * 4), lx = dx + ux * k / 4, lz = dz + uz * k / 4; if (k > 0 && k < 4 && Math.hypot(X - lx, (Z - lz) * 1.3) < 26) c = decRampaSK(P, .7 + N2(X * .3, Z * .3) * .08, x, y); } }
  /* el callejón (húmedo, más oscuro) */
  if (Math.abs(X - J.x) < 160 + N2(Z * .01, 5) * 20 && Z > C.z && Z < J.z1 + 100) c = mixc(tierra(-.08, .42), [60, 70, 50], .2);
  /* el enlosado de la cocina y el hollín alrededor del fuego */
  for (const [kx, kz] of [Q.COCINA, Q.COCINA2]) { const dk = Math.hypot(X - kx, (Z - kz) * 1.2); if (dk < 300) { const gx = Math.floor(X / 52 + (Math.floor(Z / 40) % 2) * .5), gz = Math.floor(Z / 40), e = (X / 52 + (Math.floor(Z / 40) % 2) * .5) % 1, ez = (Z / 40) % 1;
    c = (e < .08 || ez < .1) ? tierra(-.3) : decRampaSK(P, .5 + hsh(gx, gz) * .25 - sombra * .2 + N2(X * .2, Z * .2) * .05, x, y); if (dk < 140) c = mixc(c, [40, 30, 28], (1 - dk / 140) * .6); } }
  /* florecitas, esporas caídas y tréboles (solo cerca) */
  if (cm < 5 && c === c) { const fx = Math.floor(X / 11), fz = Math.floor(Z / 11), hf = hsh(fx + 7, fz); if (hf < .01) { const ux = X - fx * 11 - 5.5, uz = Z - fz * 11 - 5.5; if (Math.abs(ux) < 3 && Math.abs(uz) < 3 && ec > 20 && rp > bordeP + 20) c = Math.abs(ux) < 1.5 && Math.abs(uz) < 1.5 ? [250, 220, 90] : [[255, 250, 240], [250, 180, 200], [200, 210, 255]][Math.floor(hf * 1000) % 3]; }
    if (hsh(x, y + 9) < .002) c = [255, 226, 140]; }
  return c;
}

/* ---------- LAS PIEZAS DE LA ALDEA (pintadas una vez): el cartel, el atril y el libro, la olla y su fuego, el fogón, el farol y la mesa ---------- */
/* pincel: rectángulos de color con una función de luz (para día y noche a la vez: se pinta el día y la noche sale multiplicada) */
const setNocheDeSK = c => setMultSK(c, [44, 74, 124]);
function setCartelPintaSK() {
  /* 2 cm por píxel: 190 × 124 (380 × 248 cm). La tabla (tres tablones) de y −144 a −224; los postes con musgo; las letras pintadas en crema con
     sombra; la segunda B tachada a brochazos y, encima, una V fina de tinta azul oscura (la mano de Pliego) con su signo de inserción. */
  const w = 190, h = 124, cm = 2, c = mk(w, h), g = c.getContext('2d'), M = PAL_SET_SK.madera, by0 = h - 116, by1 = h - 70;   /* tabla: de 232 a 140 cm */
  const px = (x, y, col) => { g.fillStyle = cssc(col); g.fillRect(x, y, 1, 1); };
  /* los postes (con la corteza y el musgo de abajo) */
  for (const x0 of [16, 166]) for (let y = by0 - 6; y < h; y++) for (let x = x0; x < x0 + 8; x++) { const u = (x - x0) / 7; let v = .25 + .5 * Math.sin(u * PI) - u * .15 + N2(x * .5, y * .08) * .1; if (y > h - 10 - N2(x, 3) * 5) { px(x, y, decRampaSK(PAL_SET_SK.musgo, .35 + N2(x * .4, y * .4) * .3, x, y)); continue; } px(x, y, decRampaSK(M, v, x, y)); }
  /* los tablones, con su veta, juntas oscuras, clavos y el canto de arriba con musgo y una setita */
  for (let y = by0; y < by1; y++) for (let x = 8; x < w - 8; x++) { const tb = Math.floor((y - by0) / ((by1 - by0) / 3)), junta = ((y - by0) % Math.round((by1 - by0) / 3)) === 0 && y > by0;
    let v = .52 + hsh(tb, 3) * .12 + N2(x * .05 + tb * 7, y * .7) * .14 - (x < 10 || x > w - 11 ? .2 : 0) + (y === by0 ? .18 : 0) - (y === by1 - 1 ? .2 : 0); if (junta) v = .08;
    px(x, y, decRampaSK(M, v, x, y)); }
  for (const [x, y] of [[20, by0 + 3], [20, by1 - 4], [170, by0 + 3], [170, by1 - 4]]) { px(x, y, [60, 56, 54]); px(x + 1, y, [150, 140, 130]); }
  for (let x = 8; x < w - 8; x++) { const hm = Math.max(0, Math.round(1.5 + N2(x * .15, 4) * 3)); for (let k = 0; k < hm; k++) px(x, by0 - 1 - k + (k ? 0 : 1), decRampaSK(PAL_SET_SK.musgo, .45 + k * .12 + N2(x * .3, k) * .2, x, k)); }
  /* la setita que crece en la esquina y una enredadera en el poste */
  for (let y = 0; y < 7; y++) for (let x = -5; x <= 5; x++) { const yy = by0 - 3 - y, q = x / 5; if (y > 2 && Math.abs(q) < Math.sqrt(1 - ((y - 2) / 5) ** 2)) px(154 + x, yy, decRampaSK(PAL_SET_SK.caps.teja, .5 - q * .3 + (y - 2) * .06, x, y)); else if (y <= 2 && Math.abs(x) < 1.5) px(154 + x, yy, [236, 220, 190]); }
  px(152, by0 - 7, [255, 240, 220]); px(156, by0 - 8, [255, 240, 220]);
  for (let y = by1; y < h - 8; y++) { const x = 20 + Math.round(Math.sin(y * .35) * 2); px(x, y, decRampaSK(PAL_SET_SK.musgo, .55, x, y)); if (y % 5 === 0) { px(x + 1, y, decRampaSK(PAL_SET_SK.musgo, .75, x, y)); px(x - 1, y - 1, decRampaSK(PAL_SET_SK.musgo, .65, x, y)); } }
  /* las letras: crema con sombra de un píxel (escala 2: cada píxel de letra son 4 cm) */
  const L1 = 'BIENBENIDOS,', L2 = 'FORASTEROS', x1 = Math.round(w / 2 - L1.length * 6), x2 = Math.round(w / 2 - L2.length * 6), y1 = by0 + 5 - 4, y2 = by0 + 27 - 4;
  if (typeof pxText === 'function') { pxText(g, L1, x1 + 1, y1 + 1, 2, 'rgb(64,38,24)'); pxText(g, L2, x2 + 1, y2 + 1, 2, 'rgb(64,38,24)'); pxText(g, L1, x1, y1, 2, 'rgb(246,232,196)'); pxText(g, L2, x2, y2, 2, 'rgb(246,232,196)'); }
  /* la B tachada: dos brochazos oscuros en cruz (la segunda B, índice 4) */
  const bx = x1 + 4 * 12, bt = y1 + 4; for (let i = -2; i < 16; i++) { const xx = Math.round(bx - 2 + i * 14 / 16), yy = Math.round(bt + 15 - i); px(xx, yy, [120, 30, 26]); px(xx + 1, yy, [150, 44, 34]); }
  /* la V fina encima, de otra mano (tinta azul muy oscura, de un píxel) y el signo de inserción debajo */
  const vx = bx + 5, vy = by0; for (let i = 0; i <= 4; i++) { px(vx - 4 + i, vy + i, [24, 26, 60]); px(vx + 4 - i, vy + i, [24, 26, 60]); } px(vx - 5, vy - 1, [24, 26, 60]); px(vx + 5, vy - 1, [24, 26, 60]);
  const sd = setNocheDeSK(c); return { dia: decSprSK(c, cm, .5), noche: decSprSK(sd, cm, .5) };
}
/* los nombres del libro de visitas (forasteros que ya no están; todos tachados) */
const SET_NOMBRES_SK = ['Bjarni', 'Ulla K.', 'Tor Alto', 'Sigrun', 'Halvard', 'Einar', 'Ragna', 'Oddny', 'Leif', 'Ylva', 'Gunnar', 'Asta'];
function setLibroPintaSK() {
  /* el atril (2 cm por píxel) y el libro abierto (0,5 cm por píxel: 136 × 72 = 68 × 36 cm, legible de cerca), el tintero y la pluma */
  const A = decPiezaSK(50, 60, (g, w, h, F) => { const M = PAL_SET_SK.madera;
    for (let y = 8; y < h; y++) { const ww = y < 14 ? 20 : y > h - 6 ? 18 : 5; for (let x = 25 - ww; x < 25 + ww; x++) { const u = (x - 25 + ww) / (2 * ww); F(x, y, 1, 1, decRampaSK(M, .3 + .45 * Math.sin(u * PI) - u * .15 + N2(x * .4, y * .1) * .1, x, y)); } }
    for (let x = 4; x < 46; x++) F(x, 7, 1, 2, decRampaSK(M, .75, x, 7)); for (let x = 7; x < 43; x++) F(x, h - 2, 1, 2, decRampaSK(PAL_SET_SK.musgo, .4 + N2(x * .3, 2) * .2, x, 0)); });
  const w = 136, h = 72, c = mk(w, h), g = c.getContext('2d'), px = (x, y, col, a = 1) => { g.fillStyle = cssc(col, a); g.fillRect(x, y, 1, 1); };
  /* la tapa (cuero granate) y las hojas un poco curvadas, el lomo oscuro en medio */
  for (let y = 4; y < h; y++) for (let x = 0; x < w; x++) { const u = (x - w / 2) / (w / 2), curva = Math.round(4 * (1 - Math.abs(u)) ** 2 - 4 * Math.abs(u) ** 6); const top = 6 + curva, bot = h - 3 + Math.round(2 * Math.abs(u));
    if (y < top - 2 || y > bot + 2) continue; if (y < top || y > bot || Math.abs(u) > .97) { px(x, y, decRampaSK([[70, 20, 22], [110, 34, 30], [150, 56, 44]], .5 + N2(x * .3, y * .3) * .3, x, y)); continue; }
    const lomo = Math.abs(u) < .03, sh = clamp(1 - Math.abs(u) * 14) * .3 + (Math.abs(u) > .9 ? (Math.abs(u) - .9) * 3 : 0); px(x, y, lomo ? [120, 96, 70] : decRampaSK([[196, 176, 140], [226, 210, 176], [244, 234, 206], [252, 246, 228]], .78 - sh + N2(x * .08, y * .08) * .08 - (y - top) * .002, x, y)); }
  /* los renglones: 7 nombres en la izquierda, 5 en la derecha y un hueco (el de SKI); cada nombre tachado con una raya */
  const pon = (s, x, y, tachado) => { if (typeof pxText !== 'function') return; pxText(g, s, x, y - 2, 1, 'rgb(52,40,44)'); if (tachado) { const L = s.length * 6 - 1; for (let i = -1; i <= L; i++) { px(x + i, y + 3 + (i % 9 === 0 ? 1 : 0), [130, 40, 34]); } } };
  for (let i = 0; i < 7; i++) pon(SET_NOMBRES_SK[i], 6 + (i % 2) * 3, 10 + i * 8, true);
  for (let i = 0; i < 5; i++) pon(SET_NOMBRES_SK[7 + i], 74 + (i % 2) * 2, 10 + i * 8, true);
  for (let i = 0; i < 6; i++) for (let x = 72; x < 130; x++) if (hsh(x, i) > .15) px(x, 18 + i * 8, [200, 186, 160], .5);
  /* el tintero y la pluma, sobre la tapa (a la derecha) */
  const T_ = decPiezaSK(16, 30, (g2, w2, h2, F) => { F(3, 20, 10, 9, [30, 30, 40]); F(4, 19, 8, 2, [60, 62, 80]); F(5, 21, 2, 6, [90, 96, 120]); F(6, 18, 4, 1, [20, 20, 30]);
    for (let i = 0; i < 18; i++) { F(8 + Math.round(i * .25), 18 - i, 1, 1, [236, 230, 214]); if (i > 4) { F(9 + Math.round(i * .25), 18 - i, 2, 1, [250, 246, 236]); F(6 + Math.round(i * .25), 18 - i, 2, 1, [220, 214, 200]); } } });
  return { atril: { dia: decSprSK(A, 2, .5), noche: decSprSK(setNocheDeSK(A), 2, .5) }, libro: { dia: decSprSK(c, .5, .5), noche: decSprSK(setNocheDeSK(c), .5, .5), c }, tintero: { dia: decSprSK(T_, .6, .5), noche: decSprSK(setNocheDeSK(T_), .6, .5) },
    firma: setFirmaSK() };
}
/* la firma de SKI: «SKI» a pulso y un garabato debajo, como una lista de píxeles en el orden en que se escriben (columna a columna) */
function setFirmaSK() {
  const c = mk(60, 16), g = c.getContext('2d'); if (typeof pxText === 'function') pxText(g, 'SKI', 2, -1, 1, '#fff', { shake: 7 });
  for (let x = 1; x < 30; x++) { const y = 11 + Math.round(Math.sin(x * .5) * 1.4 + x * .05); g.fillStyle = '#fff'; g.fillRect(x, y, 1, 1); }
  const d = g.getImageData(0, 0, 60, 16).data, L = []; for (let x = 0; x < 60; x++) for (let y = 0; y < 16; y++) if (d[(y * 60 + x) * 4 + 3] > 100) L.push([x, y]); return L;
}
function setOllaPintaSK() {
  /* la olla (2,6 cm por píxel): 100 × 70 (260 × 182 cm). Hierro negro, panza ancha, el borde con el reflejo del fuego, las asas de anilla, la sopa
     naranja que asoma (el caldo, con tropezones) y el cucharón apoyado. El fuego debajo: piedras y troncos (las llamas se pintan en vivo). */
  const w = 100, h = 76, c = mk(w, h), g = c.getContext('2d'), px = (x, y, col) => { g.fillStyle = cssc(col); g.fillRect(x, y, 1, 1); }, H_ = [[14, 14, 18], [26, 26, 32], [42, 42, 50], [66, 64, 72], [100, 96, 100]];
  const cx = w / 2, top = 10, bot = 64, Rw = 44;
  for (let y = top; y < bot; y++) { const v = (y - top) / (bot - top), r = Rw * (.88 + .12 * Math.sin(v * PI * .9 + .2)) * (v > .85 ? Math.sqrt(1 - ((v - .85) / .15) ** 2 * .7) : 1);
    for (let x = Math.ceil(cx - r); x < cx + r; x++) { const u = (x - cx) / r, sh = Math.sqrt(Math.max(0, 1 - u * u)); let l = .2 + .32 * sh - .18 * u + (v < .1 ? .12 : 0) + N2(x * .3, y * .3) * .06;
      let col = decRampaSK(H_, l, x, y); if (u > .55 && v > .2 && v < .8) col = mixc(col, [255, 140, 60], (u - .55) * .7); if (v > .7) col = mixc(col, [255, 120, 40], (v - .7) * .9 * (1 - Math.abs(u))); px(x, y, col); } }
  /* la boca: el canto (elipse) y la sopa */
  for (let y = top - 6; y < top + 6; y++) for (let x = cx - Rw - 3; x < cx + Rw + 3; x++) { const e = Math.hypot((x - cx) / (Rw + 2), (y - top) / 6); if (e > 1) continue;
    if (e > .82) px(x, y, decRampaSK(H_, .7 - (y - top) * .05 + (x > cx ? .1 : 0), x, y)); else { const b = N2(x * .25, y * .5); px(x, y, b > .35 ? [200, 120, 60] : b < -.3 ? [120, 140, 60] : decRampaSK([[150, 60, 26], [196, 92, 40], [228, 130, 60], [250, 176, 96]], .5 + b * .6 + (y - top) * .03, x, y)); } }
  /* las asas y el cucharón */
  for (const sd of [-1, 1]) for (let a = 0; a < 20; a++) { const an = a / 20 * TAU, x = Math.round(cx + sd * (Rw + 3) + Math.cos(an) * 4), y = Math.round(top + 12 + Math.sin(an) * 5); px(x, y, H_[3]); }
  for (let i = 0; i < 10; i++) { const x = Math.round(cx + 16 + i * .55), y = Math.round(top - 1 - i * 1.0); px(x, y, [120, 84, 52]); px(x + 1, y, [160, 118, 76]); }
  /* las piedras y los troncos de debajo */
  for (let i = 0; i < 9; i++) { const sx = 10 + i * 10 + (i % 2) * 3, sy = h - 6, rr = 4 + (i % 3); for (let y = -rr; y <= rr; y++) for (let x = -rr - 2; x <= rr + 2; x++) if (Math.hypot(x / (rr + 2), y / rr) < 1 && sy + y < h) px(sx + x, sy + y, decRampaSK(PAL_SET_SK.piedra, .55 - y / rr * .3 + N2(x, y + i) * .1, x, y)); }
  for (const [x0, x1, y] of [[22, 64, 66], [38, 82, 68]]) for (let x = x0; x < x1; x++) for (let k = 0; k < 4; k++) px(x, y + k - 2, decRampaSK(PAL_SET_SK.madera, .3 + (k === 1 ? .3 : 0) + N2(x * .3, k) * .1, x, k));
  /* el fogón de la calle (más pequeño): la misma olla a la mitad, sobre un horno de piedra con la boca encendida */
  const f = mk(70, 80), gf = f.getContext('2d'); gf.imageSmoothingEnabled = false;
  for (let y = 30; y < 80; y++) for (let x = 6; x < 64; x++) { const u = (x - 35) / 29, dome = y > 30 + 18 * (1 - Math.sqrt(Math.max(0, 1 - u * u))); if (!dome) continue; const b = Math.floor(x / 7 + (Math.floor(y / 5) % 2) * .5), jun = (x / 7 + (Math.floor(y / 5) % 2) * .5) % 1 < .14 || y % 5 === 0;
    gf.fillStyle = cssc(jun ? [70, 50, 40] : decRampaSK(PAL_SET_SK.piedra, .45 + hsh(b, Math.floor(y / 5)) * .3 - u * .15, x, y)); gf.fillRect(x, y, 1, 1); }
  for (let y = 54; y < 80; y++) for (let x = 24; x < 46; x++) { const u = (x - 35) / 11; if (y < 54 + 11 * (1 - Math.sqrt(Math.max(0, 1 - u * u)))) continue; gf.fillStyle = cssc(mixc([255, 150, 60], [90, 30, 14], clamp((y - 56) / 30) * .5 + Math.abs(u) * .5)); gf.fillRect(x, y, 1, 1); }
  gf.drawImage(c, 0, 0, w, 64, 14, 2, 42, 27);
  const L = mk(w, h), gl = L.getContext('2d'); gl.fillStyle = 'rgb(255,150,60)'; gl.fillRect(cx - 30, h - 12, 60, 8);
  return { olla: { dia: decSprSK(c, 2.6, .5), noche: decSprSK(setNocheDeSK(c), 2.6, .5), luz: decSprSK(L, 2.6, .5) }, fogon: { dia: decSprSK(f, 2.6, .5), noche: decSprSK(setNocheDeSK(f), 2.6, .5) } };
}
function setMesaPintaSK() {
  /* la mesa larga de la cocina con cuencos y una hogaza, y la leñera (2,6 cm por píxel) */
  const mesa = decPiezaSK(110, 40, (g, w, h, F) => { const M = PAL_SET_SK.madera; for (let x = 2; x < w - 2; x++) { F(x, 12, 1, 4, decRampaSK(M, .62 + N2(x * .1, 1) * .1, x, 0)); F(x, 16, 1, 2, decRampaSK(M, .3, x, 1)); }
    for (const x of [8, 98]) for (let y = 18; y < h; y++) F(x, y, 4, 1, decRampaSK(M, .4 + (y % 7 === 0 ? -.1 : 0), x, y));
    for (const x of [16, 40, 70, 88]) { F(x, 7, 12, 5, [150, 96, 60]); F(x + 1, 6, 10, 1, [200, 140, 90]); F(x + 2, 7, 8, 1, [210, 110, 50]); }
    F(52, 5, 14, 7, [196, 136, 70]); F(54, 4, 10, 1, [230, 180, 110]); F(55, 6, 2, 1, [250, 220, 160]); F(60, 7, 2, 1, [250, 220, 160]); });
  const lena = decPiezaSK(60, 34, (g, w, h, F) => { for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - (r % 2); i++) { const x = 4 + i * 9 + (r % 2) * 4, y = h - 8 - r * 7; F(x, y, 8, 7, [96, 66, 44]); F(x + 1, y + 1, 6, 5, [190, 150, 100]); F(x + 3, y + 3, 2, 1, [140, 100, 64]); } });
  return { mesa: { dia: decSprSK(mesa, 2.6, .5), noche: decSprSK(setNocheDeSK(mesa), 2.6, .5) }, lena: { dia: decSprSK(lena, 2.6, .5), noche: decSprSK(setNocheDeSK(lena), 2.6, .5) } };
}
function setFarolPintaSK() {
  /* el farol de luciérnagas (2 cm por píxel; 190 cm): poste de rama, el brazo con su gancho y el tarro de cristal (las luciérnagas, en vivo) */
  const c = decPiezaSK(40, 96, (g, w, h, F) => { const M = PAL_SET_SK.madera;
    for (let y = 8; y < h; y++) { const x = 12 + Math.round(Math.sin(y * .09) * 1.5); F(x, y, 4, 1, decRampaSK(M, .4 + N2(y * .2, 1) * .15, x, y)); F(x + 3, y, 1, 1, decRampaSK(M, .15, x, y)); if (y > h - 8) F(x - 2, y, 8, 1, decRampaSK(PAL_SET_SK.musgo, .4 + N2(y, 3) * .2, x, y)); }
    for (let x = 13; x < 32; x++) F(x, 9 + Math.round(Math.sin((x - 13) / 19 * PI) * -2), 1, 2, decRampaSK(M, .55, x, 0));
    F(30, 11, 1, 4, [60, 56, 54]);
    /* el tarro: cristal, tapa de corcho, cuerda */
    for (let y = 16; y < 32; y++) for (let x = 25; x < 36; x++) { const u = (x - 30.5) / 5.5; if (y === 16 || y === 31 || Math.abs(u) > .95) F(x, y, 1, 1, [150, 190, 180]); else if (x === 27) F(x, y, 1, 1, [220, 245, 240]); }
    F(26, 14, 9, 2, [176, 130, 80]); F(25, 16, 11, 1, [110, 140, 130]); });
  const cristal = decLienzoSK(40, 96, g => { g.fillStyle = 'rgba(150,200,190,.22)'; g.fillRect(26, 17, 9, 14); });
  return { dia: decSprSK(c, 2, .3125 + .0), noche: decSprSK(setNocheDeSK(c), 2, .3125), cristal: decSprSK(cristal, 2, .3125) };
}
function setAldeaPintaSK() {
  if (SET_SK.aldea) return; setBosquePintaSK(); for (const k in SET_CASAS_SK) setEspecieSK(k, SET_CASAS_SK[k]);
  const Q = ALDEA_SK, L = setAldeaListaSK();
  /* los sitios: puertas (las de la plaza primero, en el orden de la cabecera), tejados, el mirador y los taburetes */
  const puerta = m => { const E = SET_SK.esp[m.e]; if (!E.huecos || !E.huecos.puerta) return null; return [m.x + E.huecos.puerta[0] * m.k * (m.flip ? -1 : 1), m.z - 4]; };
  const plaza = L.filter(m => m.papel === 'plaza' || m.papel === 'mayor'), orden = [[-560, 2380], [420, 2520], [-980, 1900], [760, 2200], [1150, 2560]];
  Q.PUERTAS = orden.map(([x, z]) => puerta(plaza.find(m => m.x === x && m.z === z))).concat(L.filter(m => m.papel === 'calle' || m.papel === 'callejon').map(puerta).filter(Boolean));
  Q.CASA_MAYOR = puerta(L.find(m => m.papel === 'mayor')); Q.CASA_HUIDA = puerta(L.find(m => m.e === 'mayor' && m.papel === 'calle'));
  Q.TEJADOS = L.filter(m => m.papel !== 'fondo' && m.papel !== 'toldo').map(m => ({ ...setTopeSK(m), papel: m.papel }));
  { const m = L.find(m => m.papel === 'mirador'), tp = setTopeSK(m); Q.MIRADOR = { x: tp.x, z: tp.z, y: tp.y, r: tp.r }; }
  Q.BOTES = [[4800, 130], [5150, 190], [5500, 150]].map(([x, hh]) => { const E = SET_SK.esp.bote, k = hh / E.top[1]; return { x, z: Q.CALLE.z, y: -hh, r: E.R * k * .6, k }; });
  Q.FAROLES = [[-700, 1320], [640, 1300], [-1150, 2350], [1300, 2300], [150, 2900], [-1500, 1450]];
  for (let x = Q.CALLE.x0 + 300; x < Q.CALLE.x1; x += 760) if (x < -1500 || x > 1700) Q.FAROLES.push([x + (x > 5000 && x < 6500 ? 300 : 0), Q.CALLE.z1 + 30]);
  Q.FAROLES.push([Q.CALLEJON.x0 + 20, 1500], [Q.CALLEJON.x1 - 20, 2100]);
  /* el suelo: la plaza y la calle (cerca, 4 cm), lo de alrededor (medio, 10 cm) y el lejano del bosque */
  const sombras = L.filter(m => m.papel !== 'fondo').map(m => { const E = SET_SK.esp[m.e], k = m.k; return [m.x + E.R * k * .25, m.z - E.R * k * .1, E.R * k * .9]; });
  const caminos = []; for (const m of L) { if (m.papel === 'fondo' || m.papel === 'mirador' || m.papel === 'toldo') continue; const p = puerta(m); if (!p) continue;
    const enPlaza = Math.hypot(p[0] - Q.PLAZA[0], p[1] - Q.PLAZA[1]) < 1300 && m.papel !== 'calle'; caminos.push(enPlaza ? [p[0], p[1], lerp(p[0], Q.PLAZA[0], .3), lerp(p[1], Q.PLAZA[1], .3)] : m.papel === 'callejon' ? [p[0], p[1], Q.CALLEJON.x, p[1] - 40] : [p[0], p[1], p[0], Q.CALLE.z + 60]); }
  const S = { celdas: setCeldasSK(sombras, caminos) }, R2 = { x0: -9000, x1: 13000, z0: -1000, z1: 6400 };
  const parche = (R_, cm, sem) => { const c = setSueloPintaSK(R_, cm, (X, Z, x, y, cm_) => setAldeaSueloSK(X, Z, x, y, cm_, S)); return { dia: decTexSK(c, cm), noche: decTexSK(setSueloNocheSK(c, .0012 * cm / 4, sem), cm), R: R_ }; };
  SET_SK.aldea = { cerca: [parche({ x0: -1800, x1: 1900, z0: 300, z1: 3300 }, 4, 8), parche({ x0: 1900, x1: 6900, z0: 300, z1: 2700 }, 4, 9), parche({ x0: -4800, x1: -1800, z0: 300, z1: 1600 }, 4, 10)], medio: parche(R2, 14, 11),
    cartel: setCartelPintaSK(), libro: setLibroPintaSK(), cocina: setOllaPintaSK(), mesa: setMesaPintaSK(), farol: setFarolPintaSK() };
}
/* las luciérnagas de un farol (en vivo): n puntitos dentro del tarro que se encienden por turnos */
function setLuciernagasSK(t, x, z, k, seed) {
  const s = PS(z); let lit = 0; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) { const h = q => hsh(i + seed * 13, q), on = .5 + .5 * Math.sin(t * (1.6 + h(1) * 2.4) + h(2) * 9), a = k * Math.pow(on, 2.2); lit += a / 7; if (a < .03) continue;
    const xx = x + 36 + (h(3) - .5) * 12 + Math.sin(t * (.9 + h(4)) + i) * 3, yy = -144 + (h(5) - .5) * 20 + Math.cos(t * (.7 + h(6)) + i) * 4, p = PJ(xx, yy, z - 1), r = Math.max(1, 2.4 * s);
    ctx.fillStyle = cssc(PAL_SET_SK.luciernaga, a); ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); ctx.fillStyle = cssc([255, 255, 220], a * .7); ctx.fillRect(p[0] - r / 4, p[1] - r / 4, r / 2, r / 2); }
  ctx.restore(); return lit;
}
/* los banderines de hojas: una cuerda combada de a a b (puntos [x, y, z]) con hojas que se mecen */
function setBanderinesSK(t, a, b, n, sem) {
  const col = [[120, 160, 60], [214, 170, 60], [200, 110, 50], [150, 180, 70], [230, 140, 60]], pts = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * PI) * 60 + Math.sin(t * 1.3 + sem) * 4 * Math.sin(u * PI), lerp(a[2], b[2], u)]); }
  const q = pts.map(p => PJ(...p)), s = PS((a[2] + b[2]) / 2); if (Math.max(...q.map(p => p[0])) < -SW / 2 || Math.min(...q.map(p => p[0])) > SW / 2) return;
  ctx.strokeStyle = cssc(mixc([90, 70, 50], [20, 26, 40], n)); ctx.lineWidth = Math.max(1 / U, .9 * s); ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  for (let i = 1; i < 24; i++) { const p = q[i], sw = Math.sin(t * (2 + hsh(i, sem) * 1.5) + i) * .25, L = 22 * s, Wd = 9 * s, c = mixc(col[(i + sem) % col.length], [24, 34, 60], n * .82);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw); ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(Wd, L * .45, 0, L); ctx.quadraticCurveTo(-Wd, L * .45, 0, 0); ctx.fill();
    ctx.strokeStyle = cssc(mixc(c, [40, 30, 20], .4)); ctx.lineWidth = Math.max(.5 / U, .4 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, L * .9); ctx.stroke(); ctx.restore(); }
}
/* las cuerdas de banderines: de casa a casa por la plaza y de farol a farol por la calle */
function setAldeaCuerdasSK() {
  if (SET_SK.aldeaCuerdas) return SET_SK.aldeaCuerdas; const Q = ALDEA_SK, L = [], tope = (x, z) => { const m = setAldeaListaSK().find(m => m.x === x && m.z === z), tp = setTopeSK(m); return [m.x, -SET_SK.esp[m.e].H * m.k * .82, m.z]; };
  const P = [tope(-980, 1900), tope(-560, 2380), tope(-260, 2700), tope(420, 2520), tope(760, 2200)]; for (let i = 0; i < P.length - 1; i++) L.push([P[i], P[i + 1]]);
  L.push([[-700 + 2, -172, 1320], [640 + 2, -172, 1300]]);
  const F = Q.FAROLES.filter(f => f[1] > Q.CALLE.z && f[1] < 900).sort((a, b) => a[0] - b[0]); for (let i = 0; i < F.length - 1; i++) if (F[i + 1][0] - F[i][0] < 1000) L.push([[F[i][0] + 2, -172, F[i][1]], [F[i + 1][0] + 2, -172, F[i + 1][1]]]);
  return (SET_SK.aldeaCuerdas = L);
}
function aldeaSetasSK(put_, t, o = {}) {
  setAldeaPintaSK(); const A = SET_SK.aldea, Q = ALDEA_SK, n = setNocheSK(o), bG = setBrilloSK(t, o, 0, n), ven = clamp(o.ventanas ?? (.12 + .88 * sm(clamp((n - .25) / .5))));
  lightsBegin(); T0(); setCieloSK(t, { noche: n }); setTelonSK(t, n, bG); setFaldaSK(n);
  /* el suelo */
  { const B = SET_SK.bosque.lejos; if (n < 1) hplane(B.dia, -16000, 16000, 6400, 24000, 0); if (n > 0) hplane(B.noche, -16000, 16000, 6400, 24000, 0, { a: n }); }
  for (const [P, nit] of [[A.medio], ...A.cerca.map(c => [c, 1])]) { const R_ = P.R, f = () => { if (n < 1) hplane(P.dia, R_.x0, R_.x1, R_.z0, R_.z1, 0); if (n > 0) hplane(P.noche, R_.x0, R_.x1, R_.z0, R_.z1, 0, { a: n }); }; nit ? decNitSK(f) : f(); }
  /* las setas-torre del fondo (las del bosque, lejos) */
  const brillos = [], luces = [];
  for (const m of setBosqueListaSK()) { if (m.z < 6500) continue; const b = setBrilloSK(t, o, m.i, n); put_(m.z, () => setSetaSK(m, n, b)); }
  /* las casas: la seta, la luz de sus ventanas y de su puerta; los taburetes de la calle se aplastan con o.botes */
  const L = setAldeaListaSK(), botes = o.botes || [];
  for (const m of L) { const d = m.z - CAM.z; if (d < 15 || d > 16000) continue; const E = SET_SK.esp[m.e], b = setBrilloSK(t, o, m.i, n), lv = ven * (m.papel === 'fondo' ? .7 : 1) * (.85 + .15 * Math.sin(t * 2.1 + m.i));
    put_(m.z, () => setSetaSK(m, n, b, { sombra: d < 5000, luces: E.luces ? lv : 0 }));
    if (b > .02 && d < 9000) brillos.push([m, b]);
    if (E.huecos && lv > .05 && d < 7000) { const sx = m.flip ? -1 : 1; for (const [vx, vy, vr] of E.huecos.ventanas) luces.push([m.x + vx * m.k * sx, -vy * m.k, m.z - 2, vr * m.k * 5, '255,176,90', .34 * lv]);
      if (E.huecos.puerta) luces.push([m.x + E.huecos.puerta[0] * m.k * sx, -60 * m.k, m.z - 8, 150 * m.k, '255,160,80', .12 * lv * n]); } }
  Q.BOTES.forEach((B, i) => { const E = SET_SK.esp.bote, bo = botes[i], ap = bo ? clamp(bo[2] ?? 0) : 0, b = setBrilloSK(t, o, 900 + i, n);
    put_(B.z, () => { if (B.z - CAM.z < 15) return; sombraContacto(B.x - 30 * B.k, B.x + 30 * B.k, B.z - 20, B.z + 20, { round: true, a: .45, r: 10 });
      const P = PJ(B.x, 0, B.z), s = PS(B.z) * B.k, bx = E.dia[0].box, sy = 1 - .22 * ap, sx = 1 + .14 * ap, img = n < .5 ? E.dia[0].c : E.noche[0].c;
      ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(img, P[0] + bx[0] * s * sx, P[1] + bx[1] * s * sy, (bx[2] - bx[0]) * s * sx, (bx[3] - bx[1]) * s * sy);
      if (b > .02) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = b; ctx.drawImage(E.brillo.c, P[0] + bx[0] * s * sx, P[1] + bx[1] * s * sy, (bx[2] - bx[0]) * s * sx, (bx[3] - bx[1]) * s * sy); } ctx.restore(); }); });
  /* el cartel */
  { const [x, z] = Q.CARTEL, C = A.cartel; put_(z, () => { if (z - CAM.z < 15) return; sombraContacto(x - 170, x + 170, z - 20, z + 20, { a: .4, r: 30 }); if (n < 1) decBillSK(C.dia, x, 0, z); if (n > 0) decBillSK(C.noche, x, 0, z, { a: n }); }); }
  /* el libro de visitas en su atril, el tintero y la firma (o.firma: t0; ~1,6 s) */
  { const [x, z] = Q.LIBRO, B = A.libro; put_(z, () => { if (z - CAM.z < 15) return; sombraContacto(x - 40, x + 40, z - 22, z + 22, { round: true, a: .45, r: 14 });
      for (const [S, yy, xx] of [[B.atril, 0, x], [B.libro, -108, x], [B.tintero, -110, x + 30]]) { if (n < 1) decBillSK(S.dia, xx, yy, z - (S === B.atril ? 0 : 1)); if (n > 0) decBillSK(S.noche, xx, yy, z - (S === B.atril ? 0 : 1), { a: n }); }
      if (o.firma != null && t >= o.firma) { const u = clamp((t - o.firma) / 1.6), N = Math.floor(B.firma.length * u), s = PS(z) * .5, p0 = PJ(x - 34 + 74 * .5, -108 - 36 + 50 * .5, z - 2);
        ctx.fillStyle = cssc(mixc([40, 34, 70], [150, 170, 220], n * .5)); const r = Math.max(1, s * 1.1); for (let i = 0; i < N; i++) { const [fx, fy] = B.firma[i]; ctx.fillRect(p0[0] + fx * s, p0[1] + fy * s, r, r); }
        if (u < 1 && N > 0) { const [fx, fy] = B.firma[N - 1], q = [p0[0] + fx * s, p0[1] + fy * s]; ctx.strokeStyle = 'rgb(240,236,226)'; ctx.lineWidth = Math.max(1, 1.2 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + 14 * s, q[1] - 30 * s); ctx.stroke(); } } }); }
  /* la cocina comunal: la olla al fuego bajo la seta parasol, la mesa, la leña, el vapor; y el fogón de la calle */
  { const [x, z] = Q.COCINA, C = A.cocina.olla; put_(z, () => { if (z - CAM.z < 15) return; sombraContacto(x - 140, x + 140, z - 40, z + 40, { round: true, a: .5, r: 30 }); if (n < 1) decBillSK(C.dia, x, 0, z); if (n > 0) decBillSK(C.noche, x, 0, z, { a: n });
      ctx.save(); ctx.globalCompositeOperation = 'screen'; decBillSK(C.luz, x, 0, z, { a: .8 }); ctx.restore(); });
    put_(z - 30, () => { decFuegoSK(t, x - 30, -2, z - 30, 70, 46, { seed: 1, r: 560, k: 1.1 }); decFuegoSK(t, x + 34, -2, z - 30, 56, 38, { seed: 2, luz: false }); decChispasSK(t, x, -40, z - 30, { n: 8, h: 220 }); });
    put_(z - 20, () => decHumoSK(t, x - 10, -200, z - 20, { col: [255, 250, 240], a: .32 - .18 * n, n: 9, per: 5, h: 520, r0: 30, r: 150, wx: 120 }));
    const M = A.mesa; put_(z - 260, () => { const xx = x + 300, zz = z - 260; if (zz - CAM.z < 15) return; sombraContacto(xx - 140, xx + 140, zz - 30, zz + 30, { a: .4, r: 14 }); if (n < 1) decBillSK(M.mesa.dia, xx, 0, zz); if (n > 0) decBillSK(M.mesa.noche, xx, 0, zz, { a: n }); });
    put_(z + 150, () => { const xx = x - 230, zz = z + 150; if (n < 1) decBillSK(M.lena.dia, xx, 0, zz); if (n > 0) decBillSK(M.lena.noche, xx, 0, zz, { a: n }); }); }
  { const [x, z] = Q.COCINA2, F = A.cocina.fogon; put_(z, () => { if (z - CAM.z < 15) return; sombraContacto(x - 90, x + 90, z - 30, z + 30, { round: true, a: .45, r: 20 }); if (n < 1) decBillSK(F.dia, x, 0, z); if (n > 0) decBillSK(F.noche, x, 0, z, { a: n });
      const p = PJ(x, -30, z - 2); LGT(p[0], p[1], 300 * PS(z), '255,150,60', .4); });
    put_(z - 5, () => decHumoSK(t, x - 5, -210, z - 5, { col: [255, 250, 240], a: .24 - .12 * n, n: 6, per: 5, h: 400, r0: 20, r: 110, wx: 90, seed: 7 })); }
  /* los faroles de luciérnagas */
  const kF = clamp(.35 + .65 * sm(clamp((n - .2) / .5))); Q.FAROLES.forEach(([x, z], i) => { const b = o.encienden != null ? setBrilloSK(t, o, 500 + i, n) : kF, F = A.farol; put_(z, () => { if (z - CAM.z < 15) return;
    if (n < 1) decBillSK(F.dia, x, 0, z); if (n > 0) decBillSK(F.noche, x, 0, z, { a: n }); const lit = setLuciernagasSK(t, x, z, Math.max(.25, b), i); decBillSK(F.cristal, x, 0, z - 1);
    if (n > .1) { const p = PJ(x + 36, -144, z - 2), s = PS(z); LGT(p[0], p[1], 320 * s, '200,255,140', (.15 + .35 * lit) * n * b); LGF(p[0], p[1], 40 * s, '230,255,190', .3 * n * b); } });
    if (n > .2 && b > .05) decCharcoSK(x + 36, 0, z - 10, 170, [170, 230, 120], .16 * n * b); });
  /* los banderines */
  setAldeaCuerdasSK().forEach(([a, b], i) => put_(Math.min(a[2], b[2]) - 5, () => setBanderinesSK(t, a, b, n, i)));
  /* esporas y rayos */
  setRayosSK(put_, t, [[-600, 3200, 260, 0], [700, 3600, 340, 2], [2600, 2800, 300, 1]], (o.rayos ?? 1) * (1 - n) * .8, { dx: 1100 });
  setEsporasSK(t, { put: put_, k: o.esporas ?? .6, noche: n, cae: o.cae });
  /* las luces: ventanas y puertas (después del velo), las setas que brillan */
  for (const [x, y, z, r, col, a] of luces) { if (z - CAM.z < 30) continue; const p = PJ(x, y, z), s = PS(z); LGT(p[0], p[1], r * s, col, a); }
  for (const [m, b] of brillos) { const E = SET_SK.esp[m.e], tp = setTopeSK(m); if (m.z - CAM.z < 60) continue; const p = PJ(tp.x, tp.y + E.R * m.k * .25, m.z), s = PS(m.z); LGT(p[0], p[1], Math.min(E.R * m.k * 1.3 * s, 420), E.glow.join(','), .14 * b); }
  { const [x, z] = Q.COCINA; if (n > .05) decCharcoSK(x, 0, z - 60, 520, [255, 150, 70], .2 * n); }
  const fin = decCierreSK(o, { tono: mixc([255, 238, 210], [196, 216, 255], n), vig: lerp(.55, .78, n), antesLuz: () => { const g = o.grado ?? 1; if (n > 0) tint([70, 100, 170], .36 * n * g); if (n < 1) tint([255, 226, 170], .08 * (1 - n) * g, 'soft-light'); } });
  const luz = (x, y, z) => { let k = .3 * (1 - n), col = [255, 214, 150];
    for (const [fx, fz] of Q.FAROLES) { const d = Math.hypot(x - fx - 36, z - fz) / 420, kk = (1 - d) * .55 * n; if (kk > k) { k = kk; col = [200, 255, 150]; } }
    { const d = Math.hypot(x - Q.COCINA[0], z - Q.COCINA[1]) / 700, kk = (1 - d) * (.35 + .3 * n); if (kk > k) { k = kk; col = [255, 160, 80]; } }
    return { k: Math.max(0, k), col }; };
  return decConItemsSK({ fin, luz, puertas: Q.PUERTAS, tejados: Q.TEJADOS, mirador: Q.MIRADOR, botes: Q.BOTES, noche: n }, put_, t, o);
}

/* =====================================================================
   LOS INTERIORES (la casa de la Seta Mayor, el tronco hueco del Hongo, el sótano de los contratos): una sala de tres paredes (suelo, fondo,
   paredes de los lados y techo, texturas de píxeles pintadas una vez) con sus muebles de pie (sprites) en la lista de profundidad.
   setSalaSK(S, R): R = { x0, x1, z0, z1, top } y S = { suelo, fondo, izq, der, techo } (texturas decTexSK).
   ===================================================================== */
function setTexPintaSK(wcm, hcm, cm, fn) { const c = decPixSK(Math.round(wcm / cm), Math.round(hcm / cm), (x, y) => fn(x * cm, y * cm, x, y)); return { c, T: decTexSK(c, cm) }; }
function setSalaSK(put_, S, R) {
  decNitSK(() => { hplane(S.suelo, R.x0, R.x1, R.z0, R.z1, 0); if (S.techo) hplane(S.techo, R.x0, R.x1, R.z0, R.z1, R.top); });
  put_(R.z1 + 2, () => decNitSK(() => vplane(S.fondo, [R.x0, R.z1], [R.x1, R.z1], R.top, 0)));
  put_(R.z1 + 1, () => decNitSK(() => { decParedSK(S.izq, R.x0, R.z0, R.z1, R.top, 0, 1); decParedSK(S.der, R.x1, R.z0, R.z1, R.top, 0, -1); }));
}
/* cuánto está abierta una trampilla: v = t0 (se abre en .6 s) | {t0, t1} (y se cierra en t1) | función t → 0…1 */
function setAbreSK(t, v, dur = .6) { if (v == null || v === false) return 0; if (typeof v === 'function') return clamp(v(t)); if (typeof v === 'number') return sm(clamp((t - v) / dur));
  return sm(clamp((t - v.t0) / dur)) * (v.t1 != null ? 1 - sm(clamp((t - v.t1) / (dur * .7))) : 1); }
/* una trampilla en el suelo (o en el techo, y = top): el hueco oscuro y la tapa que gira sobre su bisagra del fondo; o.luz = color de lo de abajo */
function setTrampillaSK(Tr, a, y = 0, o = {}) {
  const { x, z, w, d } = Tr, zh = z + d / 2, sg = y < 0 ? 1 : -1, th = a * PI * .58;
  if (a > .01) { const P = poly3([[x - w / 2, y - .4 * sg, z - d / 2], [x + w / 2, y - .4 * sg, z - d / 2], [x + w / 2, y - .4 * sg, zh], [x - w / 2, y - .4 * sg, zh]]); if (P) { ctx.fillStyle = 'rgb(10,8,10)'; ctx.fill(P);
    if (o.luz) { const c = PJ(x, y, z), s = PS(z), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], w * s * .7); g.addColorStop(0, cssc(o.luz, .5 * a)); g.addColorStop(1, cssc(o.luz, 0)); ctx.save(); ctx.clip(P); ctx.fillStyle = g; ctx.fill(P); ctx.restore(); }
    /* los dos primeros peldaños que asoman */
    if (y === 0) for (let k = 1; k <= 2; k++) { const zz = zh - k * d * .3, yy = y + sg * k * 20; const Q = poly3([[x - w * .42, yy, zz], [x + w * .42, yy, zz], [x + w * .42, yy, zz - 6], [x - w * .42, yy, zz - 6]]); if (Q) { ctx.fillStyle = cssc(mixc([120, 86, 56], o.luz || [60, 40, 30], .3), .9 - k * .25); ctx.fill(Q); } } } }
  if (o.sinTapa) return;
  /* la tapa: de la bisagra (zh) a su canto libre */
  const ez = zh - d * Math.cos(th), ey = y - sg * d * Math.sin(th), pts = [[x - w / 2, y - .6 * sg, zh], [x + w / 2, y - .6 * sg, zh], [x + w / 2, ey - .6 * sg, ez], [x - w / 2, ey - .6 * sg, ez]];
  const P = poly3(pts); if (!P) return; const cara = Math.cos(th) > 0 ? 1 : 0, M = PAL_SET_SK.madera;
  ctx.fillStyle = cssc(decRampaSK(M, cara ? .5 - a * .15 : .28, 0, 0)); ctx.fill(P);
  /* tablas y la anilla (por la cara de arriba) o los travesaños (por debajo) */
  ctx.strokeStyle = cssc(M[0], .8); ctx.lineWidth = Math.max(1 / U, 1.2 * PS(z)); for (let k = 1; k < 4; k++) { const u = k / 4, a3 = PJ(lerp(x - w / 2, x + w / 2, u), y - sg, zh), b3 = PJ(lerp(x - w / 2, x + w / 2, u), ey - sg, ez); ctx.beginPath(); ctx.moveTo(a3[0], a3[1]); ctx.lineTo(b3[0], b3[1]); ctx.stroke(); }
  if (cara) { const c = PJ(x, lerp(y, ey, .75) - sg, lerp(zh, ez, .75)), s = PS(z); ctx.strokeStyle = 'rgb(70,66,70)'; ctx.lineWidth = Math.max(1 / U, 2 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], 7 * s, 4 * s, 0, 0, TAU); ctx.stroke(); }
  else { ctx.strokeStyle = cssc(M[1]); ctx.lineWidth = Math.max(1 / U, 5 * PS(z)); for (const u of [.25, .75]) { const a3 = PJ(x - w / 2 + 6, lerp(y, ey, u) - sg, lerp(zh, ez, u)), b3 = PJ(x + w / 2 - 6, lerp(y, ey, u) - sg, lerp(zh, ez, u)); ctx.beginPath(); ctx.moveTo(a3[0], a3[1]); ctx.lineTo(b3[0], b3[1]); ctx.stroke(); } }
}
/* un haz de luz de ventana (trapecio con degradado, en pantalla): de la ventana (x, y, z, r) al suelo, hacia la cámara */
function setRayoVentanaSK(x, y, z, r, col, k, dz = 520, dx = 140) {
  if (k < .01) return; const P = poly3([[x - r, y - r, z - 2], [x + r, y - r, z - 2], [x + r * 1.8 + dx, 0, z - dz], [x - r * 1.8 + dx, 0, z - dz]]); if (!P) return; const a = PJ(x, y, z), b = PJ(x + dx, 0, z - dz);
  const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, cssc(col, .22 * k)); g.addColorStop(1, cssc(col, 0)); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(P); ctx.restore();
  const p = PJ(x + dx, 0, z - dz * .9), s = PS(z - dz * .9); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(p[0], p[1]); ctx.scale(1, .3); const g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.4 * s); g2.addColorStop(0, cssc(col, .3 * k)); g2.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g2; ctx.fillRect(-r * 2.4 * s, -r * 2.4 * s, r * 4.8 * s, r * 4.8 * s); ctx.restore();
}
/* pared de yeso del pie de la seta (fibras verticales), con zócalo de madera abajo; v: luz base */
function setYesoSK(X, Y, x, y, v = .62, H_ = 360) {
  const fib = N2(X * .08, Y * .004) * .07 + N2(X * .3, Y * .02) * .03, alto = Y / H_; let c = decRampaSK(PAL_SET_SK.pie, v + fib - alto * .12 + (alto > .9 ? -(alto - .9) * 2 : 0), x, y);
  if (Y < 80) { const tb = Math.floor(X / 26), e = (X / 26) % 1; c = decRampaSK(PAL_SET_SK.madera, (e < .07 ? .15 : .5 + hsh(tb, 2) * .15) + N2(X * .02, Y * .2) * .08 + (Y > 74 ? .2 : 0), x, y); }
  return c;
}

/* =====================================================================
   3 · LA CASA DE LA SETA MAYOR (casaMayorSK): sala redonda dentro del pie de la seta, yeso crema con fibras, zócalo de madera, dos ventanas
   redondas al fondo (de día, haces de luz de miel; de noche, azul con estrellas), estante con tarros, el retrato de la Mayor, ramilletes de
   hierbas, la alfombra trenzada, la mesa de té enana (mantel de cuadros con puntilla, tetera-seta, tazas y galletas), el sillón de terciopelo de
   la Mayor y el taburete de SKI; en el techo, las láminas del sombrero. La trampilla en el suelo (o.trampilla).
   o: { noche, trampilla (t0 | {t0, t1} | t → 0…1), lampara (0…1; de serie, con la noche), items, post, tono }
   ===================================================================== */
const CASA_SK = { X0: -520, X1: 520, Z0: 0, Z1: 900, TECHO: -360, MESA: [0, 520], MESA_R: 95, MESA_Y: -72, SILLON: [-190, 560], SILLA: [170, 500], TRAMPILLA: { x: -40, z: 300, w: 110, d: 90 },
  VENTANAS: [[-300, -190, 900, 46], [300, -190, 900, 46]], LAMPARA: [0, -290, 520], PUERTA: [520, 300] };
function setCasaPintaSK() {
  if (SET_SK.casa) return; const Q = CASA_SK, cm = 2;
  const ventanas = (X, Y, noche) => { for (const [vx, vy, , vr] of Q.VENTANAS) { const dx = X - (vx + 520), dy = Y + vy, d = Math.hypot(dx, dy); if (d < vr + 8) { if (d > vr) return decRampaSK(PAL_SET_SK.madera, .35 + (dy < 0 ? .15 : 0), X, Y);
      const cruz = Math.abs(dx) < 2.5 || Math.abs(dy) < 2.5; if (cruz) return decRampaSK(PAL_SET_SK.madera, .45, X, Y); return noche ? (hsh(Math.floor(X / 2), Math.floor(Y / 2)) < .03 ? [220, 230, 255] : mixc([14, 28, 60], [40, 70, 110], clamp(-dy / vr * .5 + .5))) : mixc([255, 236, 190], [200, 226, 220], clamp(-dy / vr * .5 + .5)); } } return null; };
  const fondo = noche => setTexPintaSK(1040, 360, cm, (X, Yd, x, y) => { const Y = 360 - Yd, v = ventanas(X, Y, noche); if (v) return v;
    /* el estante con tarros y libros (sobre la mesa, al centro) */
    if (Y > 196 && Y < 202 && Math.abs(X - 520) < 150) return decRampaSK(PAL_SET_SK.madera, Y > 200 ? .7 : .35, x, y);
    if (Y >= 202 && Y < 238 && Math.abs(X - 520) < 140) { const k = Math.floor((X - 380) / 18), h = 18 + hsh(k, 5) * 18; if (Y < 202 + h && (X - 380) % 18 > 3) { const tipo = hsh(k, 6); return tipo < .5 ? mixc([[150, 200, 180], [220, 170, 90], [200, 120, 110], [170, 150, 210]][k % 4], [255, 255, 255], (X % 18) < 6 ? .35 : 0) : decRampaSK([[90, 40, 30], [60, 80, 60], [50, 50, 90], [120, 90, 40]][k % 4], .5 + ((X % 18) < 6 ? .3 : 0), x, y); } }
    /* el retrato de la Mayor (marco dorado oval): una seta con gafas, muy digna */
    { const dx = X - 520, dy = Y - 290, e = Math.hypot(dx / 36, dy / 44); if (e < 1.18) { if (e > 1) return decRampaSK([[120, 90, 30], [190, 150, 60], [240, 210, 120]], .5 + (dy > 0 ? .3 : -.1), x, y);
      if (dy > 4 && Math.abs(dx) < 30 * Math.sqrt(Math.max(0, 1 - ((dy - 4) / 34) ** 2)) * 1.1) return decRampaSK(PAL_SET_SK.caps.caramelo, .45 + dy / 60 - dx / 90, x, y);
      if (dy <= 4 && Math.abs(dx) < 14) { if (dy > -10 && dy < -2 && (Math.hypot(dx - 6, dy + 6) < 4 || Math.hypot(dx + 6, dy + 6) < 4)) return Math.hypot(dx - 6, dy + 6) < 2.4 || Math.hypot(dx + 6, dy + 6) < 2.4 ? [240, 240, 250] : [40, 30, 30]; return decRampaSK(PAL_SET_SK.pie, .7 - dx / 40, x, y); }
      return decRampaSK([[60, 70, 60], [90, 100, 80]], .5 + dy / 90, x, y); } }
    /* ramilletes de hierbas colgados de una viga */
    if (Y > 318 && Y < 324) return decRampaSK(PAL_SET_SK.madera, .3 + (Y > 322 ? .3 : 0), x, y);
    for (const hx of [120, 200, 840, 920]) { const dx = X - hx, dy = 318 - Y; if (dy > 0 && dy < 46 && Math.abs(dx) < 3 + dy * .22 && hsh(x, y) < .8) return decRampaSK(hx % 3 ? PAL_SET_SK.musgo : [[90, 60, 80], [150, 100, 140], [200, 160, 200]], .35 + N2(X * .3, Y * .3) * .3, x, y); }
    return setYesoSK(X, Y, x, y, .64); });
  const lado = (puerta) => setTexPintaSK(900, 360, cm, (Zc, Yd, x, y) => { const Y = 360 - Yd;
    if (puerta) { const dz = Zc - 300, ay = 170 - 50; if (Math.abs(dz) < 58 && (Y < ay || Math.hypot(dz, Y - ay) < 58)) { if (Math.abs(dz) > 52 || (Y > ay && Math.hypot(dz, Y - ay) > 52)) return decRampaSK(PAL_SET_SK.madera, .25, x, y); const tb = Math.floor((dz + 60) / 26);
        return Math.hypot(dz - 30, Y - 80) < 4 ? [220, 180, 80] : decRampaSK(PAL_SET_SK.madera, .42 + hsh(tb, 3) * .15 - ((dz + 60) % 26 < 2 ? .2 : 0) + N2(Zc * .2, Y * .03) * .06, x, y); }
      /* el perchero con la capa y el sombrerito de la Mayor */
      if (Math.abs(Zc - 520) < 70 && Y > 196 && Y < 202) return decRampaSK(PAL_SET_SK.madera, .5, x, y);
      if (Math.abs(Zc - 490) < 22 && Y > 120 && Y < 198) return decRampaSK([[80, 30, 40], [130, 50, 60], [170, 80, 80]], .4 + N2(Zc * .2, Y * .05) * .3 - Math.abs(Zc - 490) / 60, x, y); }
    else { /* el aparador con platos */
      if (Math.abs(Zc - 520) < 110 && Y < 150) { if (Y > 144) return decRampaSK(PAL_SET_SK.madera, .7, x, y); if (Y > 90 && Y < 140) { const k = Math.floor((Zc - 410) / 36), cx = 410 + k * 36 + 18, d = Math.hypot(Zc - cx, (Y - 115) * 1.2); if (d < 15) return d < 11 ? [240, 236, 226] : [90, 120, 170]; return decRampaSK(PAL_SET_SK.madera, .25, x, y); }
        return decRampaSK(PAL_SET_SK.madera, .4 + ((Zc - 410) % 55 < 2 ? -.2 : 0) + N2(Zc * .1, Y * .05) * .06, x, y); } }
    return setYesoSK(Zc, Y, x, y, .56); });
  const suelo = setTexPintaSK(1040, 900, cm, (X, Zd, x, y) => { const Xw = X - 520, Zw = 900 - Zd, M = PAL_SET_SK.madera, tb = Math.floor(Xw / 20 + 100), e = ((Xw / 20) % 1 + 1) % 1, junta = ((Zw + hsh(tb, 1) * 300) % 300) < 2;
    let c = decRampaSK(M, (e < .06 || junta ? .2 : .55 + hsh(tb, 2) * .12) + N2(Xw * .05, Zw * .01) * .08, x, y);
    /* la alfombra trenzada (anillos) bajo la mesa */
    const [mx, mz] = Q.MESA, dr = Math.hypot(Xw - mx, (Zw - mz) * 1.0); if (dr < 175) { const anillo = Math.floor(dr / 9); c = dr > 170 ? decRampaSK(M, .2, x, y) : decRampaSK([[[120, 40, 34], [170, 70, 50], [210, 110, 70]], [[150, 120, 60], [200, 170, 90], [236, 210, 140]], [[220, 210, 190], [240, 234, 220], [252, 248, 240]]][anillo % 3], .5 + N2(Xw * .3, Zw * .3) * .3 + (hsh(Math.floor(Math.atan2(Zw - mz, Xw - mx) * 18), anillo) < .5 ? .1 : -.1), x, y); }
    /* el marco de la trampilla (la tapa cerrada está pintada en el suelo) */
    const T_ = Q.TRAMPILLA, dx = Math.abs(Xw - T_.x) - T_.w / 2, dz = Math.abs(Zw - T_.z) - T_.d / 2; if (dx < 3 && dz < 3) { if (dx > -2 || dz > -2) return [40, 26, 18]; const t2 = Math.floor((Xw - T_.x + 60) / 27.5); c = decRampaSK(M, .42 + hsh(t2, 9) * .1 - (((Xw - T_.x + 60) % 27.5) < 2 ? .2 : 0), x, y); if (Math.hypot(Xw - T_.x, (Zw - T_.z + 20) * 1.6) < 8 && Math.hypot(Xw - T_.x, (Zw - T_.z + 20) * 1.6) > 5) c = [70, 66, 70]; }
    return c; });
  const techo = setTexPintaSK(1040, 900, 3, (X, Zd, x, y) => { const Xw = X - 520, Zw = 900 - Zd, an = Math.atan2(Zw - 450, Xw), r = Math.hypot(Xw, Zw - 450), l = ((an * 46 / PI) % 1 + 1) % 1 < .3;
    if (r < 60) return decRampaSK(PAL_SET_SK.pie, .4 + N2(X * .1, Zd * .1) * .1, x, y); return decRampaSK(PAL_SET_SK.laminas, .5 + r / 1600 - (l ? .2 : 0) + N2(X * .05, Zd * .05) * .05, x, y); });
  /* los muebles (1,6 cm por píxel) */
  const mesa = decPiezaSK(150, 66, (g, w, h, F) => { const cx = w / 2, cy = 26, rx = 64, ry = 16;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.hypot((x - cx) / rx, (y - cy) / ry);
      if (y >= cy && Math.abs(x - cx) < rx * (1 - (y - cy) * .004) && y < cy + 26 + Math.round(Math.sin(x * .7) * 2)) { const u = (x - cx) / rx; F(x, y, 1, 1, ((Math.floor(x / 7) + Math.floor(y / 7)) % 2) ? decRampaSK([[150, 40, 40], [196, 64, 56], [222, 96, 80]], .5 - u * .4, x, y) : decRampaSK([[200, 190, 176], [236, 230, 216], [252, 250, 244]], .55 - u * .4, x, y)); if (y > cy + 22 && hsh(x, 3) < .6) F(x, y, 1, 1, [250, 248, 240]); }
      else if (e < 1) F(x, y, 1, 1, ((Math.floor(x / 7) + Math.floor(y / 3.5)) % 2) ? decRampaSK([[170, 50, 46], [210, 80, 66]], .6 - (x - cx) / rx * .3, x, y) : decRampaSK([[230, 224, 210], [250, 246, 236]], .6 - (x - cx) / rx * .3, x, y)); }
    for (const lx of [cx - 50, cx + 46]) F(lx, cy + 26, 4, h - cy - 26, [96, 64, 40]);
    /* la tetera-seta, dos tazas, el plato de galletas y el azucarero */
    const tx = cx - 10; F(tx - 9, cy - 16, 18, 14, [236, 226, 206]); F(tx - 8, cy - 15, 3, 12, [255, 250, 240]); F(tx + 9, cy - 13, 6, 3, [236, 226, 206]); F(tx + 13, cy - 15, 2, 3, [236, 226, 206]); F(tx - 13, cy - 12, 4, 6, [210, 200, 180]);
    for (let y = 0; y < 9; y++) { const ww = Math.round(12 * Math.sqrt(1 - (y / 9) ** 2)); F(tx - ww, cy - 17 - y, ww * 2, 1, decRampaSK(PAL_SET_SK.caps.teja, .4 + y * .06, y, 0)); } F(tx - 5, cy - 24, 3, 2, [255, 240, 230]); F(tx + 3, cy - 22, 2, 2, [255, 240, 230]);
    for (const [ux, sd] of [[cx - 42, 1], [cx + 30, -1]]) { F(ux - 7, cy - 2, 14, 2, [226, 220, 210]); F(ux - 5, cy - 8, 10, 6, [240, 236, 226]); F(ux - 4, cy - 8, 8, 1, [150, 90, 50]); F(ux + sd * 5, cy - 7, 2, 3, [240, 236, 226]); }
    F(cx + 8, cy - 2, 22, 3, [220, 214, 204]); for (let i = 0; i < 6; i++) F(cx + 9 + i * 3.4, cy - 5 - (i % 2) * 2, 4, 3, [196, 140, 70]); for (let i = 0; i < 6; i++) F(cx + 10 + i * 3.4, cy - 5 - (i % 2) * 2, 1, 1, [110, 60, 30]);
    F(cx - 30, cy - 7, 8, 7, [140, 170, 210]); F(cx - 29, cy - 9, 6, 2, [180, 200, 230]); });
  const sillon = decPiezaSK(66, 80, (g, w, h, F) => { const V = [[70, 20, 30], [110, 34, 44], [150, 50, 60], [190, 84, 90]];
    for (let y = 0; y < 46; y++) { const ww = Math.round(30 * Math.sqrt(Math.max(0, 1 - ((y - 26) / 26) ** 2))); for (let x = -ww; x < ww; x++) F(33 + x, y + 4, 1, 1, decRampaSK(V, .5 - x / 70 - y * .004 + (hsh(Math.floor((x + 40) / 8), Math.floor(y / 8)) < .3 ? -.1 : 0), x, y)); }
    for (let i = 0; i < 10; i++) F(10 + i * 5, 10 + Math.round(Math.abs(i - 4.5) * 1.6), 2, 2, [255, 230, 220]);
    F(6, 46, 54, 18, V[2]); F(6, 46, 54, 3, V[3]); F(2, 38, 10, 28, V[1]); F(54, 38, 10, 28, V[1]); F(2, 38, 10, 3, V[3]); F(54, 38, 10, 3, V[3]);
    for (const lx of [8, 54]) F(lx, 64, 4, 16, [80, 52, 34]); F(10, 64, 46, 3, [96, 64, 40]); });
  const taburete = decPiezaSK(40, 32, (g, w, h, F) => { for (let y = 0; y < 10; y++) { const ww = Math.round(19 * Math.sqrt(1 - ((y - 10) / 10) ** 2)); for (let x = -ww; x < ww; x++) F(20 + x, y, 1, 1, decRampaSK(PAL_SET_SK.caps.miel, .5 - x / 50 + y * .03, x, y)); }
    F(4, 10, 32, 2, [170, 120, 70]); F(14, 12, 12, 20, [236, 220, 190]); F(14, 12, 3, 20, [255, 246, 226]); F(12, 29, 16, 3, [200, 180, 150]); for (const [x, y] of [[10, 3], [24, 2], [30, 6]]) F(x, y, 3, 2, [255, 244, 226]); });
  const maceta = decPiezaSK(26, 34, (g, w, h, F) => { F(5, 20, 16, 14, [170, 90, 60]); F(4, 20, 18, 3, [196, 110, 74]); F(7, 22, 3, 10, [210, 130, 90]);
    for (const [mx, my, mr, col] of [[9, 12, 6, PAL_SET_SK.caps.teja], [17, 8, 5, PAL_SET_SK.caps.miel], [13, 15, 4, PAL_SET_SK.caps.rosa]]) { F(mx - 1, my, 2, 21 - my, [236, 226, 206]); for (let y = 0; y < mr; y++) { const ww = Math.round(mr * Math.sqrt(1 - (y / mr) ** 2)); F(mx - ww, my - y, ww * 2, 1, decRampaSK(col, .45 + y / mr * .3, y, mx)); } } });
  const S = c => decSprSK(c, 1.6, .5);
  SET_SK.casa = { sala: { suelo: suelo.T, fondo: fondo(false).T, fondoN: fondo(true).T, izq: lado(false).T, der: lado(true).T, techo: techo.T }, mesa: S(mesa), sillon: S(sillon), taburete: S(taburete), maceta: S(maceta) };
}
function casaMayorSK(put_, t, o = {}) {
  setCasaPintaSK(); const Q = CASA_SK, C = SET_SK.casa, n = setNocheSK(o), lam = clamp(o.lampara ?? (.35 + .65 * n)), a = setAbreSK(t, o.trampilla); lightsBegin(); T0();
  fill('rgb(30,20,16)');
  const R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }; setSalaSK(put_, n > .5 ? { ...C.sala, fondo: C.sala.fondoN } : C.sala, R);
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 40, d: 40, a: .35 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 30, d: 30, a: .3 }); rinconSombra([Q.X1, Q.Z1], [Q.X1, Q.Z0], { h: 30, d: 30, a: .3 });
  /* la trampilla (abierta: el hueco, la luz de la vela de abajo y la tapa) */
  put_(Q.TRAMPILLA.z + Q.TRAMPILLA.d / 2 + 1, () => { if (a > .005) setTrampillaSK(Q.TRAMPILLA, a, 0, { luz: [255, 170, 90] }); });
  /* los muebles: el sillón, la mesa de té, el taburete de SKI, macetas */
  const mueble = (S, x, z, sh) => put_(z, () => { if (z - CAM.z < 15) return; if (sh) sombraContacto(x - sh, x + sh, z - sh * .45, z + sh * .45, { round: true, a: .45, r: 14 }); decBillSK(S, x, 0, z); });
  mueble(C.sillon, Q.SILLON[0], Q.SILLON[1] + 20, 50); mueble(C.mesa, Q.MESA[0], Q.MESA[1], 100); mueble(C.taburete, Q.SILLA[0], Q.SILLA[1] + 20, 28);
  mueble(C.maceta, -440, 820, 18); mueble(C.maceta, 430, 840, 18);
  /* la lámpara de luciérnagas colgada sobre la mesa */
  { const [lx, ly, lz] = Q.LAMPARA; put_(lz - 2, () => { if (lz - CAM.z < 15) return; const s = PS(lz), p0 = PJ(lx, Q.TECHO, lz), p = PJ(lx, ly, lz); ctx.strokeStyle = 'rgb(60,40,30)'; ctx.lineWidth = Math.max(1 / U, 1 * s); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
    ctx.fillStyle = 'rgba(160,210,200,.35)'; ctx.fillRect(p[0] - 11 * s, p[1], 22 * s, 28 * s); ctx.fillStyle = 'rgb(176,130,80)'; ctx.fillRect(p[0] - 12 * s, p[1] - 3 * s, 24 * s, 4 * s);
    setLuciernagasSK(t, lx - 36, lz + 1, .35 + .65 * lam, 77); LGT(p[0], p[1] + 14 * s, 420 * s, '255,200,120', .4 * lam); LGF(p[0], p[1] + 14 * s, 50 * s, '230,255,190', .4 * lam); }); }
  /* las ventanas: haces de luz de miel (día) o el azul de la noche */
  for (const [vx, vy, vz, vr] of Q.VENTANAS) { put_(vz - 3, () => setRayoVentanaSK(vx, vy, vz, vr, n > .5 ? [120, 160, 255] : [255, 214, 140], n > .5 ? .5 : 1, 620, vx > 0 ? -120 : 120));
    const p = PJ(vx, vy, vz), s = PS(vz); LGT(p[0], p[1], 260 * s, n > .5 ? '90,130,220' : '255,220,150', n > .5 ? .25 : .45); }
  decCharcoSK(Q.MESA[0], 0, Q.MESA[1] - 40, 300, [255, 200, 120], .22 * lam);
  if (n < .5) put_(500, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 24; i++) { const h = q => hsh(i, q), x = -300 + h(1) * 600 + Math.sin(t * .3 + i) * 20, y = -40 - h(2) * 280 + Math.sin(t * .2 + h(3) * 9) * 15, z = 500 + h(4) * 380, p = PJ(x, y, z), r = Math.max(1, 1.6 * PS(z));
    ctx.fillStyle = `rgba(255,230,170,${.35 * (.5 + .5 * Math.sin(t * 2 + i))})`; ctx.fillRect(p[0], p[1], r, r); } ctx.restore(); });
  const fin = decCierreSK(o, { tono: mixc([255, 230, 196], [214, 210, 240], n), vig: .7, antesLuz: () => { if (n > 0) tint([90, 100, 150], .3 * n); tint([255, 214, 160], .1, 'soft-light'); } });
  const luz = (x, y, z) => { const d = Math.hypot(x - Q.MESA[0], z - Q.MESA[1]) / 600; return { k: Math.max(.25, (1 - d) * .55 * (n > .5 ? lam : 1)), col: [255, 206, 140] }; };
  return decConItemsSK({ fin, luz, trampilla: Q.TRAMPILLA, abierta: a, mesa: [Q.MESA[0], Q.MESA_Y, Q.MESA[1]] }, put_, t, o);
}

/* =====================================================================
   4 · EL TRONCO HUECO DEL HONGO (troncoHuecoSK): por dentro, madera en anillos y vetas, cuarenta años de punto: ovillos en cestas, bufandas
   colgadas en la pared del fondo (tres perchas con bufanda y las demás vacías), la mecedora (o.mece: 0…1, se mece sola), una estufita de
   hierro con su fuego, una ventana redonda y la puerta por la que se entra.
   o: { noche, mece (1), items, post, tono }
   ===================================================================== */
const TRONCO_SK = { X0: -560, X1: 560, Z0: -60, Z1: 1000, TECHO: -380, CENTRO: [0, 500], R: 560, MECEDORA: [150, 640], ASIENTO: -46, CESTA: [-260, 600], PUERTA: [-80, 80], FONDO: 1000,
  PERCHAS: [[-330, -170], [-250, -170], [-170, -170], [-90, -170], [-10, -170], [70, -170], [150, -170]], ESTUFA: [-420, 860], VENTANA: [320, -200, 1000, 50], PELEA: [-380, 380, 260, 620] };
function setTroncoPintaSK() {
  if (SET_SK.tronco) return; const Q = TRONCO_SK, cm = 2, C = PAL_SET_SK.corteza, M = PAL_SET_SK.madera;
  /* la madera de dentro: vetas verticales curvas, nudos, y los anillos en el suelo */
  const veta = (X, Y, x, y, v0) => { const w = X + N2(Y * .004, X * .01) * 60 + Math.sin(Y * .02 + X * .01) * 6, l = ((w / 14) % 1 + 1) % 1; let v = v0 + (l < .2 ? -.12 : 0) + N2(X * .05, Y * .01) * .1;
    const kx = Math.floor(X / 180), ky = Math.floor(Y / 140), nx = kx * 180 + 90 + hsh(kx, ky) * 60, ny = ky * 140 + 70, dn = Math.hypot((X - nx) / 1.2, Y - ny); if (hsh(kx, ky + 7) < .35 && dn < 16) v = .15 + (dn % 5 < 1.5 ? .2 : 0); return decRampaSK(M, v, x, y); };
  const fondo = setTexPintaSK(1120, 380, cm, (X, Yd, x, y) => { const Y = 380 - Yd, Xw = X - 560;
    /* la ventana redonda */
    { const [vx, vy, , vr] = Q.VENTANA, d = Math.hypot(Xw - vx, Y + vy); if (d < vr + 7) { if (d > vr) return decRampaSK(M, .3, x, y); const cruz = Math.abs(Xw - vx) < 2.5 || Math.abs(Y + vy) < 2.5; return cruz ? decRampaSK(M, .4, x, y) : mixc([170, 210, 150], [255, 236, 190], clamp((Y + vy) / vr * .5 + .5)); } }
    /* la balda de las perchas (de y 170) */
    if (Y > 172 && Y < 178 && Xw > -380 && Xw < 200) return decRampaSK(M, Y > 176 ? .7 : .3, x, y);
    for (const [px_] of Q.PERCHAS) if (Math.abs(Xw - px_) < 2 && Y > 162 && Y < 174) return [70, 60, 56];
    /* las tres bufandas colgadas (rayas): la primera azul y crema, la segunda mostaza y teja, la tercera verde y lila */
    const bf = [[Q.PERCHAS[0][0], [[60, 90, 150], [230, 220, 196]]], [Q.PERCHAS[1][0], [[220, 170, 60], [190, 90, 60]]], [Q.PERCHAS[2][0], [[90, 140, 90], [170, 140, 200]]]];
    for (const [bx, cols] of bf) { const dx = Xw - bx; for (const sd of [-1, 1]) { const cx_ = sd * 9, largo = 120 + (sd > 0 ? 18 : 0); if (Math.abs(dx - cx_) < 7 && Y < 166 && Y > 166 - largo) { const r_ = Math.floor((166 - Y) / 10) % 2; if (166 - Y > largo - 8) return hsh(x, y) < .5 ? cols[0] : null; return mixc(cols[r_], [0, 0, 0], (Math.abs(dx - cx_) > 5 ? .2 : 0) + (N2(X * .5, Y * .5) > .3 ? .08 : 0)); } } }
    /* los estantes de ovillos (a la derecha) */
    if (Xw > 240 && Xw < 480 && Y > 80 && Y < 300) { const fy = Math.floor((Y - 80) / 55), yy = (Y - 80) % 55; if (yy < 5) return decRampaSK(M, yy > 3 ? .7 : .3, x, y); const k = Math.floor((Xw - 240) / 30), cx_ = 240 + k * 30 + 15, cy_ = 80 + fy * 55 + 5 + 13, d = Math.hypot(Xw - cx_, Y - cy_);
      if (d < 13) { const col = [[200, 70, 60], [240, 200, 110], [90, 140, 110], [120, 120, 200], [230, 160, 180], [240, 236, 220]][(k + fy * 2) % 6]; return mixc(col, [0, 0, 0], (Math.sin((Xw - cx_) * .9 + (Y - cy_) * .5) > .5 ? .2 : 0) + (Xw - cx_ > 6 ? .15 : 0)); } return decRampaSK(C, .2, x, y); }
    return veta(X, Y, x, y, .42 - (Y > 330 ? (Y - 330) / 50 * .2 : 0) + (Y < 20 ? -.15 : 0)); });
  const lado = setTexPintaSK(1060, 380, cm, (Zc, Yd, x, y) => veta(Zc + 200, 380 - Yd, x, y, .36));
  const suelo = setTexPintaSK(1120, 1060, cm, (X, Zd, x, y) => { const Xw = X - 560, Zw = 1000 - Zd, r = Math.hypot(Xw - 40, Zw - 700) + N2(Xw * .01, Zw * .01) * 30, ring = (r / 22) % 1;
    let c = decRampaSK(M, .48 + (ring < .15 ? -.15 : 0) + N2(Xw * .04, Zw * .04) * .08 + (r < 30 ? -.2 : 0), x, y);
    /* la alfombra de trapo, ovalada, delante de la mecedora */
    /* ovillos sueltos por el suelo, con su hebra */
    for (const [ox, oz, col] of [[-120, 300, [200, 70, 60]], [260, 420, [240, 200, 110]], [-330, 760, [90, 140, 110]], [380, 760, [120, 120, 200]]]) { const d = Math.hypot(Xw - ox, (Zw - oz) * 1.4); if (d < 11) return mixc(col, [0, 0, 0], (Math.sin((Xw - ox) * .9 + Zw * .5) > .5 ? .25 : 0) + (Zw < oz ? .15 : 0));
      if (Math.abs(Zw - oz - Math.sin((Xw - ox) * .03) * 30 + 10) < 1.2 && Xw > ox && Xw < ox + 160) return col; }
    const da = Math.hypot((Xw - 60) / 1.4, Zw - 560); if (da < 130) c = decRampaSK([[[70, 90, 120], [110, 140, 170]], [[170, 90, 70], [210, 130, 100]], [[200, 180, 120], [236, 220, 170]]][Math.floor(da / 14) % 3], .5 + N2(Xw * .3, Zw * .3) * .4, x, y);
    return c; });
  const techo = setTexPintaSK(1120, 1060, 4, (X, Zd, x, y) => { const r = Math.hypot(X - 560, 1060 - Zd - 500); return decRampaSK(C, .25 + ((r / 30) % 1 < .3 ? -.1 : 0) + N2(X * .02, Zd * .02) * .1 - r / 2400, x, y); });
  /* la mecedora (1,6 cm), la cesta de ovillos con agujas, la estufa */
  const mece = decPiezaSK(70, 84, (g, w, h, F) => { const W_ = [[60, 36, 22], [96, 62, 38], [140, 96, 60], [180, 134, 88]];
    for (let i = 0; i < 6; i++) F(14 + i * 8, 6, 3, 44, decRampaSK(W_, .55, i, 0)); F(10, 2, 50, 5, W_[2]); F(10, 2, 50, 2, W_[3]);
    F(6, 46, 58, 6, W_[2]); F(6, 46, 58, 2, W_[3]); F(14, 40, 42, 7, [170, 70, 60]); F(16, 40, 38, 2, [210, 110, 90]);
    for (const lx of [10, 56]) F(lx, 52, 4, 24, W_[1]); for (let x = 0; x < 70; x++) { const y = 76 + Math.round(((x - 35) / 35) ** 2 * 5); F(x, y, 1, 3, W_[x % 9 < 1 ? 0 : 2]); } });
  const cesta = decPiezaSK(56, 40, (g, w, h, F) => { for (let y = 14; y < 40; y++) { const ww = 22 + Math.round((y - 14) * .2); for (let x = -ww; x < ww; x++) F(28 + x, y, 1, 1, decRampaSK([[110, 76, 40], [160, 116, 64], [200, 160, 96]], .5 + (((x + y) % 4) < 2 ? .2 : -.1) - x / 80, x, y)); }
    for (const [cx, cy, r, col] of [[18, 12, 8, [200, 70, 60]], [30, 9, 9, [240, 200, 110]], [42, 13, 7, [90, 140, 110]], [24, 16, 6, [120, 120, 200]]]) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d <= r) F(cx + x, cy + y, 1, 1, mixc(col, [0, 0, 0], (Math.sin(x * .9 + y * .5) > .5 ? .2 : 0) + (x > r * .4 ? .15 : 0))); }
    for (let i = 0; i < 18; i++) { F(20 + i, 6 - i * .35, 1, 1, [200, 200, 210]); F(34 + i * .5, 2 + i * .2, 1, 1, [200, 200, 210]); } });
  const estufa = decPiezaSK(50, 120, (g, w, h, F) => { const K = [[20, 20, 24], [40, 40, 46], [70, 68, 74]]; F(20, 0, 10, 60, K[1]); F(22, 0, 2, 60, K[2]); F(6, 60, 38, 46, K[1]); F(6, 60, 6, 46, K[2]); F(4, 58, 42, 4, K[2]); F(10, 104, 4, 16, K[0]); F(36, 104, 4, 16, K[0]);
    F(14, 74, 22, 20, [60, 24, 14]); for (let i = 0; i < 6; i++) F(15 + i * 3.6, 75, 2, 18, K[0]); });
  const S = c => decSprSK(c, 1.6, .5);
  SET_SK.tronco = { sala: { suelo: suelo.T, fondo: fondo.T, izq: lado.T, der: lado.T, techo: techo.T }, mece: S(mece), cesta: S(cesta), estufa: S(estufa) };
}
function troncoHuecoSK(put_, t, o = {}) {
  setTroncoPintaSK(); const Q = TRONCO_SK, C = SET_SK.tronco, n = setNocheSK(o); lightsBegin(); T0(); fill('rgb(26,16,10)');
  setSalaSK(put_, C.sala, { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO });
  /* la curva del tronco: las esquinas se oscurecen (sombras) para que la sala se lea redonda */
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 60, d: 50, a: .4 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 380, d: 80, a: .4 }); rinconSombra([Q.X1, Q.Z1], [Q.X1, Q.Z0], { h: 380, d: 80, a: .4 });
  /* la mecedora, que se mece (el Hongo se sienta en ella: su asiento a y −46; la escena puede leer D.mece(t) → ángulo) */
  const mece = tt => Math.sin(tt * 2.1) * .07 * (o.mece ?? 1);
  { const [x, z] = Q.MECEDORA; put_(z + 10, () => { if (z - CAM.z < 15) return; sombraContacto(x - 55, x + 55, z - 25, z + 25, { round: true, a: .45, r: 16 }); decBillSK(C.mece, x, 0, z + 10, { rot: mece(t), px: 0, py: -4 }); }); }
  { const [x, z] = Q.CESTA; put_(z, () => { sombraContacto(x - 45, x + 45, z - 22, z + 22, { round: true, a: .45, r: 12 }); decBillSK(C.cesta, x, 0, z); }); }
  { const [x, z] = Q.ESTUFA; put_(z, () => { sombraContacto(x - 40, x + 40, z - 25, z + 25, { a: .5, r: 14 }); decBillSK(C.estufa, x, 0, z); }); put_(z - 2, () => decFuegoSK(t, x, -30, z - 2, 24, 22, { seed: 3, r: 380, k: .9 })); }
  /* la ventana: luz de bosque (día) o de luna (noche) */
  { const [vx, vy, vz, vr] = Q.VENTANA; put_(vz - 3, () => setRayoVentanaSK(vx, vy, vz, vr, n > .5 ? [120, 170, 255] : [255, 226, 160], n > .5 ? .5 : .9, 700, -160)); const p = PJ(vx, vy, vz), s = PS(vz); LGT(p[0], p[1], 240 * s, n > .5 ? '100,140,230' : '255,230,170', .35); }
  { const [x, z] = Q.ESTUFA; decCharcoSK(x + 40, 0, z - 100, 260, [255, 160, 80], .2); }
  /* lo demás de la casa del Hongo: la lámpara de luciérnagas, el taburete, macetas con setitas */
  if (typeof setCasaPintaSK === 'function') { setCasaPintaSK(); const K = SET_SK.casa; for (const [S, x, z] of [[K.taburete, 330, 600], [K.maceta, -480, 940], [K.maceta, 470, 930], [K.maceta, -300, 960]]) put_(z, () => { if (z - CAM.z < 15) return; sombraContacto(x - 24, x + 24, z - 12, z + 12, { round: true, a: .4, r: 10 }); decBillSK(S, x, 0, z); }); }
  { const lx = 40, ly = -300, lz = 620; put_(lz - 2, () => { if (lz - CAM.z < 15) return; const s = PS(lz), p0 = PJ(lx, Q.TECHO, lz), p = PJ(lx, ly, lz); ctx.strokeStyle = 'rgb(50,34,24)'; ctx.lineWidth = Math.max(1 / U, 1 * s); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
    ctx.fillStyle = 'rgba(160,210,200,.35)'; ctx.fillRect(p[0] - 11 * s, p[1], 22 * s, 28 * s); ctx.fillStyle = 'rgb(176,130,80)'; ctx.fillRect(p[0] - 12 * s, p[1] - 3 * s, 24 * s, 4 * s);
    setLuciernagasSK(t, lx - 36, lz + 1, .9, 78); LGT(p[0], p[1] + 14 * s, 460 * s, '255,210,130', .35); LGF(p[0], p[1] + 14 * s, 50 * s, '230,255,190', .35); }); }
  /* motas en el aire */
  put_(600, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 20; i++) { const h = q => hsh(i + 50, q), x = -400 + h(1) * 800 + Math.sin(t * .3 + i) * 20, y = -40 - h(2) * 300 + Math.sin(t * .2 + h(3) * 9) * 15, z = 300 + h(4) * 600, p = PJ(x, y, z), r = Math.max(1, 1.5 * PS(z));
    ctx.fillStyle = `rgba(255,220,160,${.3 * (.5 + .5 * Math.sin(t * 2 + i))})`; ctx.fillRect(p[0], p[1], r, r); } ctx.restore(); });
  const fin = decCierreSK(o, { tono: [255, 228, 196], vig: .74, antesLuz: () => { if (n > 0) tint([90, 100, 150], .25 * n); tint([255, 200, 150], .12, 'soft-light'); } });
  const luz = (x, y, z) => { const d = Math.hypot(x - Q.ESTUFA[0], z - Q.ESTUFA[1]) / 800; return { k: Math.max(.22, (1 - d) * .5), col: [255, 190, 120] }; };
  return decConItemsSK({ fin, luz, mece, mecedora: Q.MECEDORA, asiento: Q.ASIENTO, perchas: Q.PERCHAS }, put_, t, o);
}

/* =====================================================================
   5 · EL SÓTANO DE LOS CONTRATOS (sotanoContratosSK): bóveda de tierra con vigas de raíz, estanterías hasta el techo en las tres paredes,
   llenas de contratos (rollos con lazo y lacre, legajos atados, cajas), con los sombreros y las botas de los forasteros que ya no están; el
   escritorio de Pliego con su vela, el tintero y una pila de contratos; la argolla en el suelo y la cadena hasta Pliego (o.cadena = [x, y, z];
   o.rompe: t0, la cadena salta y caen los eslabones); la escalera que baja de la trampilla del techo (o.trampilla: t0, cae la luz de arriba).
   o: { noche (1), trampilla, cadena, rompe, vela (1), items, post, tono }
   ===================================================================== */
const SOTANO_SK = { X0: -620, X1: 620, Z0: 0, Z1: 1500, TECHO: -330, ESCRITORIO: [120, 860], TABLERO: -78, ARGOLLA: [-40, 900], TRAMPILLA: { x: -400, z: 1080, w: 120, d: 170 },
  ESC0: [-400, -330, 1165], ESC1: [-400, 0, 805], VELA: [170, -78, 850],
  /* la escalera de verdad (3D): diez peldaños de 33 de alto y 36 de huella, de 120 de ancho, que bajan HACIA la cámara: el de arriba (el 9, a ras
     del techo) en el borde del fondo del hueco (z 1129…1165) y el primero (el 0) en z 805…841; el pie de la escalera, en el suelo, en z ~770 */
  ESCALERA: { x: -400, w: 120, n: 10, alto: 33, huella: 36, z0: 805, pie: 770, arriba: 1290 } };
/* BAJAR LA ESCALERA, peldaño a peldaño: a = segundos desde que echa a andar arriba (en el piso de la casa, z o.desde ?? 1290, detrás del hueco);
   o.entra (s hasta el borde del hueco, .4), o.paso (s por peldaño, .22), o.bote (cm de saltito en cada peldaño: los bajitos botan), o.pie (s
   andando del pie de la escalera a z ESCALERA.pie). → { x, h (alto de los pies sobre el suelo del sótano), z, k (peldaño que pisa, 10 = arriba,
   −1 = el suelo), f (0…1 dentro del paso), fase: 'arriba' | 'peldaño' | 'abajo', dur (lo que dura todo), paso (nº de paso, para los pies) } */
function setBajadaSK(a, o = {}) {
  const E = SOTANO_SK.ESCALERA, n = E.n, entra = o.entra ?? .4, paso = o.paso ?? .22, pieT = o.pie ?? .25, desde = o.desde ?? E.arriba, cen = j => E.z0 + j * E.huella + E.huella / 2;
  const dur = entra + n * paso + pieT, x = E.x;
  if (a < entra) { const u = clamp(a / entra); return { x, h: n * E.alto, z: lerp(desde, cen(n - 1), u), k: n, f: u, fase: 'arriba', dur, paso: u * 2 }; }
  const b = a - entra, m = Math.min(n - 1, Math.floor(b / paso));
  if (b < n * paso) { const f = clamp((b - m * paso) / paso), j = n - 1 - m, hA = (j + 1) * E.alto, hB = j * E.alto, zA = cen(j), zB = j > 0 ? cen(j - 1) : E.z0 - E.huella / 2;
    /* primero el cuerpo avanza y luego cae al peldaño de abajo (y un saltito, si bota) */
    const cae = sm(clamp((f - .3) / .6)); return { x, h: lerp(hA, hB, cae) + (o.bote || 0) * Math.sin(PI * f), z: lerp(zA, zB, sm(f)), k: j, f, fase: 'peldaño', dur, paso: 2 + m + f }; }
  const u = clamp((b - n * paso) / pieT); return { x, h: 0, z: lerp(E.z0 - E.huella / 2, E.pie, u), k: -1, f: u, fase: 'abajo', dur, paso: 2 + n + u };
}
/* el techo tapa lo que está por encima de él (salvo por el hueco de la trampilla, si está abierta): recorte para dibujar a alguien en la
   profundidad z que asoma por el hueco o baja por él. ctx.save() antes y ctx.restore() después. */
function setBajoTechoSK(z, abierta = 1) {
  const Q = SOTANO_SK, T2 = Q.TRAMPILLA, y0 = PJ(0, Q.TECHO, Math.max(z, CAM.z + 20))[1], X = SW / 2 + 40, ori = P => { let A = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; A += a[0] * b[1] - b[0] * a[1]; } return A < 0 ? P.slice().reverse() : P; };
  const L = [ori([[-X, y0], [X, y0], [X, 700], [-X, 700]])];
  if (abierta > .01) { const q = clipNear([[T2.x - T2.w / 2, Q.TECHO, T2.z - T2.d / 2], [T2.x + T2.w / 2, Q.TECHO, T2.z - T2.d / 2], [T2.x + T2.w / 2, Q.TECHO, T2.z + T2.d / 2], [T2.x - T2.w / 2, Q.TECHO, T2.z + T2.d / 2]]); if (q.length > 2) L.push(ori(pj3(q))); }
  ctx.clip(pPolys(L));
}
function setSotanoPintaSK() {
  if (SET_SK.sotano) return; const Q = SOTANO_SK, cm = 2, M = PAL_SET_SK.madera, T_ = PAL_SET_SK.tierra;
  /* una estantería llena: baldas cada 52 cm, en cada hueco rollos (con lazo rojo y lacre), legajos atados, cajas; de vez en cuando un sombrero o
     unas botas de forastero. f(X, Y) con X a lo largo de la pared */
  const PAP = [[150, 130, 96], [196, 178, 140], [226, 212, 176], [244, 236, 210]];
  const estante = (X, Y, x, y, sem) => { if (Y < 6) return decRampaSK(M, .2, x, y); const fy = Math.floor((Y - 6) / 52), yy = (Y - 6) % 52; if (yy < 4) return decRampaSK(M, yy > 2 ? .62 : .28, x, y);
    const k = Math.floor(X / 64), xx = X - k * 64; if (xx < 4) return decRampaSK(M, .35 + (xx < 1.5 ? .2 : 0), x, y);
    const tipo = hsh(k + sem, fy), hh = yy - 4;
    if (tipo < .06 && fy > 0) { /* un sombrero de forastero (de ala ancha) */ const cx_ = 32, dx = xx - cx_; if (hh < 4 && Math.abs(dx) < 26) return decRampaSK([[50, 40, 36], [80, 64, 52], [110, 90, 70]], .5 - dx / 60, x, y); if (hh >= 4 && hh < 22 && Math.abs(dx) < 13 - hh * .1) return decRampaSK([[50, 40, 36], [80, 64, 52], [110, 90, 70]], .45 - dx / 40 + (hh < 7 ? -.2 : 0), x, y); return decRampaSK(T_, .1, x, y); }
    if (tipo < .1 && fy === 0) { /* unas botas */ for (const bx of [16, 40]) { const dx = xx - bx; if (Math.abs(dx) < 8 && hh < 30 || (hh < 7 && dx > -8 && dx < 15)) return decRampaSK([[40, 28, 22], [70, 48, 34], [100, 72, 50]], .5 - dx / 30 + (hh < 2 ? -.2 : 0), x, y); } return decRampaSK(T_, .1, x, y); }
    if (tipo < .45) { /* rollos de pie y tumbados, con su lazo */ const tumb = hsh(k + sem, fy + 9) < .5;
      if (tumb) { const r = 6, fila = Math.floor(hh / (r * 2)), cy_ = fila * r * 2 + r, col = Math.floor((xx - 4 + (fila % 2) * r) / (r * 2)), cx_ = col * r * 2 + r + 4 - (fila % 2) * r, d = Math.hypot(xx - cx_, hh - cy_); if (fila > 3 || d > r) return decRampaSK(T_, .08, x, y);
        return d < 2 ? decRampaSK(PAP, .3, x, y) : d < 4 && (d % 2 < 1) ? decRampaSK(PAP, .5, x, y) : decRampaSK(PAP, .7 - (hh - cy_) / 20, x, y); }
      const ww = 7, col = Math.floor((xx - 4) / (ww + 1)), alto = 30 + hsh(col, k + fy) * 14, ex = (xx - 4) % (ww + 1); if (hh > alto || ex >= ww) return decRampaSK(T_, .08, x, y);
      if (Math.abs(hh - alto * .5) < 2) return hsh(col, 3) < .5 ? [170, 40, 40] : [60, 50, 100]; if (hh > alto - 3 && ex > 1 && ex < 5) return decRampaSK(PAP, .3, x, y); return decRampaSK(PAP, .5 + (ex < 2 ? .2 : ex > 5 ? -.2 : 0) + N2(xx, hh * .2) * .1, x, y); }
    if (tipo < .75) { /* legajos apilados, atados con cordel, con lacres */ const capa = Math.floor(hh / 4), dx = xx - 32, ancho = 24 - (capa % 3) * 2; if (Math.abs(dx) > ancho || hh > 40) return decRampaSK(T_, .08, x, y);
      if (Math.abs(dx - 6) < 1) return [150, 120, 80]; if (hh % 4 === 0) return decRampaSK(PAP, .25, x, y); if (hsh(capa, k) < .2 && Math.abs(dx + 10) < 3 && hh % 4 === 2) return [170, 30, 30]; return decRampaSK(PAP, .55 + (capa % 2) * .1 - dx / 80, x, y); }
    /* cajas con etiqueta */ const dx = xx - 32; if (Math.abs(dx) < 26 && hh < 38) { if (Math.abs(dx) < 8 && Math.abs(hh - 22) < 4) return decRampaSK(PAP, .7, x, y); return decRampaSK([[80, 56, 36], [120, 86, 54], [160, 120, 76]], .5 - dx / 70 + (hh > 35 ? .2 : 0), x, y); } return decRampaSK(T_, .08, x, y); };
  const tierraM = (X, Y, x, y, v) => decRampaSK(T_, v + N2(X * .02, Y * .02) * .12 + N2(X * .1, Y * .1) * .05, x, y);
  const fondo = setTexPintaSK(1240, 330, cm, (X, Yd, x, y) => { const Y = 330 - Yd; if (Y > 300) return tierraM(X, Y, x, y, .2); return estante(X + 10, Y, x, y, 0); });
  const lado = sem => setTexPintaSK(1500, 330, cm, (Zc, Yd, x, y) => { const Y = 330 - Yd; if (Y > 300) return tierraM(Zc, Y, x, y, .2); if (sem === 1 && Zc > 740 && Zc < 1200) return tierraM(Zc, Y, x, y, .25); return estante(Zc + sem * 300, Y, x, y, sem * 50); });
  const suelo = setTexPintaSK(1240, 1500, cm, (X, Zd, x, y) => { const Xw = X - 620, Zw = 1500 - Zd; let c = tierraM(X, Zd, x, y, .3); if (hsh(Math.floor(X / 3), Math.floor(Zd / 3)) < .01) c = decRampaSK(PAP, .5, x, y);
    /* papeles caídos y la argolla */ const dpa = N2(Xw * .02 + 5, Zw * .02); if (dpa > .5 && ((Xw * .7 + Zw * .3) % 26 + 26) % 26 < 18) c = decRampaSK(PAP, .4 + dpa * .3, x, y);
    const [ax, az] = Q.ARGOLLA, da = Math.hypot(Xw - ax, (Zw - az) * 1.3); if (da < 12) c = da > 8 ? [90, 86, 90] : da > 5 ? [40, 38, 42] : c; if (da < 4) c = [60, 58, 62]; return c; });
  const techo = setTexPintaSK(1240, 1500, 4, (X, Zd, x, y) => { const Zw = 1500 - Zd, viga = (Zw % 300) < 26; let c = tierraM(X, Zd, x, y, .14); if (viga) c = decRampaSK(PAL_SET_SK.corteza, .3 + N2(X * .02, Zw * .2) * .2, x, y);
    const Xw = X - 620, T2 = Q.TRAMPILLA; if (Math.abs(Xw - T2.x) < T2.w / 2 + 6 && Math.abs(Zw - T2.z) < T2.d / 2 + 6) c = Math.abs(Xw - T2.x) > T2.w / 2 || Math.abs(Zw - T2.z) > T2.d / 2 ? [30, 20, 14] : decRampaSK(M, .3 + (((Xw + 200) % 24) < 2 ? -.15 : 0), x, y); return c; });
  /* el escritorio (1,6 cm): tablero con cajones, la pila de contratos, el tintero y la vela (la llama, en vivo); la escalera (2 cm) */
  const mesa = decPiezaSK(120, 70, (g, w, h, F) => { F(4, 18, 112, 6, M[3]); F(4, 18, 112, 2, M[4]); F(8, 24, 30, 46, M[2]); F(82, 24, 30, 46, M[2]); for (const y of [30, 44, 58]) { F(10, y, 26, 10, M[1]); F(21, y + 4, 4, 2, [200, 170, 80]); F(84, y, 26, 10, M[1]); F(95, y + 4, 4, 2, [200, 170, 80]); }
    F(38, 24, 44, 4, M[1]); for (let i = 0; i < 9; i++) F(14 + (i % 3), 17 - i * 2, 24, 2, i % 2 ? PAP[2] : PAP[3]); F(20, 0, 2, 17, [150, 120, 80]); F(46, 12, 20, 6, PAP[3]); F(48, 13, 14, 1, [90, 80, 80]); F(48, 15, 12, 1, [90, 80, 80]); F(66, 14, 3, 1, [170, 30, 30]);
    F(70, 10, 6, 8, [30, 30, 40]); F(71, 9, 4, 2, [50, 50, 60]); F(74, 0, 1, 10, [236, 230, 214]); F(75, 1, 2, 6, [250, 246, 236]);
    F(92, 12, 10, 6, [150, 150, 160]); F(90, 16, 14, 2, [120, 120, 130]); F(95, 2, 4, 10, [250, 240, 210]); F(95, 2, 4, 2, [255, 255, 240]); });
  /* la escalera: la huella (una tabla con la veta a lo ancho, gastada en el centro y con el canto claro delante) y la tabica (más oscura) */
  const E = Q.ESCALERA, huella = setTexPintaSK(E.w, E.huella, 2, (X, Y, x, y) => { const gast = Math.exp(-Math.pow((X - E.w / 2) / 26, 2)) * .1, veta = N2(X * .02, Y * .35) * .1 + (((Y / 6) | 0) % 2 ? .03 : 0);
      return decRampaSK(M, (Y > E.huella - 5 ? .72 : Y < 2 ? .22 : .5) + gast + veta, x, y); }),
    tabica = setTexPintaSK(E.w, E.alto, 2, (X, Y, x, y) => decRampaSK(M, (Y < 2 ? .12 : Y > E.alto - 3 ? .18 : .3) + N2(X * .03, Y * .3) * .08 + (X < 6 || X > E.w - 6 ? -.08 : 0), x, y));
  const S = (c, k = 1.6) => decSprSK(c, k, .5);
  SET_SK.sotano = { sala: { suelo: suelo.T, fondo: fondo.T, izq: lado(1).T, der: lado(2).T, techo: techo.T }, mesa: S(mesa), huella: huella.T, tabica: tabica.T };
}
/* la cadena: eslabones de a (argolla, en el suelo) a b, combada; rota: los eslabones de la mitad caen (u 0…1 desde o.rompe) */
function setCadenaSK(a, b, t, rompe) {
  const N = 20, s = PS((a[2] + b[2]) / 2), r = Math.max(1, 3.4 * s), u = rompe != null && t >= rompe ? clamp((t - rompe) / .7) : -1, L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  for (let i = 0; i <= N; i++) { const f = i / N; let x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f) + Math.sin(f * PI) * L * .18, z = lerp(a[2], b[2], f);
    if (u >= 0 && f > .4 && f < .62) { const k = hsh(i, 5); x += (k - .5) * 60 * u; y = Math.min(0, y + 260 * u * u + 30 * u); z -= 10 * u; } else if (u >= 0 && f >= .62) { y = lerp(y, 0, u * .6); }
    const p = PJ(x, y, z); ctx.strokeStyle = i % 2 ? 'rgb(110,106,112)' : 'rgb(70,68,74)'; ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); if (i % 2) ctx.ellipse(p[0], p[1], r * 1.4, r * .7, .3, 0, TAU); else ctx.ellipse(p[0], p[1], r * .5, r, .3, 0, TAU); ctx.stroke(); }
}
/* la escalera en 3D: cada peldaño en su z de la lista (la tabica en su z, la huella en el fondo de su huella), así quien baja queda entre el
   peldaño que pisa y el de delante; las zancas (tablas a lo largo, a los lados) por tramos y el pasamanos del lado de la sala */
function setEscaleraSK(put_, C) {
  const Q = SOTANO_SK, E = Q.ESCALERA, x0 = E.x - E.w / 2, x1 = E.x + E.w / 2, M = PAL_SET_SK.madera, zk = k => E.z0 + k * E.huella, hk = k => k * E.alto;
  const pend = E.alto / E.huella, L = z => E.alto + (z - E.z0) * pend, zI = E.z0 - 36, zF = zk(E.n), arr = z => Math.min(-Q.TECHO, L(z) + 10), aba = z => Math.max(0, L(z) - 44);
  const zanca = (x, za, zb, col, filo) => { const P = poly3([[x, -arr(za), za], [x, -arr(zb), zb], [x, -aba(zb), zb], [x, -aba(za), za]]); if (!P) return; ctx.fillStyle = col; ctx.fill(P);
    if (filo) { const p = PJ(x, -arr(za), za), q = PJ(x, -arr(zb), zb); ctx.strokeStyle = filo; ctx.lineWidth = Math.max(1 / U, 2.4 * PS(za)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } };
  const cerca = CAM.x > E.x ? x1 : x0, lejos = CAM.x > E.x ? x0 : x1, ve = CAM.x > x1 || CAM.x < x0;
  /* la zanca del otro lado (asoma por debajo de los peldaños) */
  put_(zF + 2, () => { if (zF - CAM.z < 15) return; zanca(lejos, zI, zF, cssc(M[0])); });
  for (let k = 0; k < E.n; k++) { const z = zk(k), h0 = hk(k), h1 = hk(k + 1);
    /* la tabica (de cara) */
    put_(z, () => { if (z - CAM.z < 15) return; decNitSK(() => vplane(C.tabica, [x0, z], [x1, z], -h1, -h0)); });
    /* la huella (solo si se ve por arriba) */
    put_(zk(k + 1) - .1, () => { if (z - CAM.z < 15 || CAM.y > -h1) return; decNitSK(() => hplane(C.huella, x0, x1, z, zk(k + 1), -h1)); });
    /* la zanca de este lado y el pasamanos, a tramos */
    put_(z - .05, () => { if (z - CAM.z < 15) return; const za = k ? z : zI, zb = zk(k + 1); if (ve) zanca(cerca, za, zb, cssc(M[1]), cssc(M[3]));
      const pa = PJ(x1, -(L(za) + 92), za), pb = PJ(x1, -(L(zb) + 92), zb); ctx.save(); setBajoTechoSK(zb); ctx.strokeStyle = cssc(M[2]); ctx.lineWidth = Math.max(1 / U, 4 * PS(za)); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
      ctx.strokeStyle = cssc(M[4]); ctx.lineWidth = Math.max(.6 / U, 1.2 * PS(za)); ctx.beginPath(); ctx.moveTo(pa[0], pa[1] - 1.5 * PS(za)); ctx.lineTo(pb[0], pb[1] - 1.5 * PS(za)); ctx.stroke();
      if (k % 3 === 0) { const b0 = PJ(x1 - 3, -L(za) + 4, za), b1 = PJ(x1 - 3, -(L(za) + 92), za); ctx.strokeStyle = cssc(M[1]); ctx.lineWidth = Math.max(1 / U, 3 * PS(za)); ctx.beginPath(); ctx.moveTo(b0[0], b0[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke(); }
      ctx.restore(); }); }
  /* el poste del pie */
  put_(zI - .1, () => { if (zI - CAM.z < 15) return; const s = PS(zI), b = PJ(x1, 0, zI), q = PJ(x1, -(L(zI) + 100), zI); ctx.fillStyle = cssc(M[1]); ctx.fillRect(b[0] - 3.5 * s, q[1], 7 * s, b[1] - q[1]); ctx.fillStyle = cssc(M[3]); ctx.fillRect(b[0] - 3.5 * s, q[1], 2 * s, b[1] - q[1]); ctx.fillRect(b[0] - 5 * s, q[1] - 4 * s, 10 * s, 4 * s); });
}
/* el haz que cae del hueco del techo hasta el pie de la escalera: la envolvente de los dos rectángulos (el hueco y la mancha del suelo) */
function setHazSK(T2, techo, a) {
  const E = SOTANO_SK.ESCALERA, zA = E.pie - 20, pts = [[T2.x - T2.w / 2, techo, T2.z - T2.d / 2], [T2.x + T2.w / 2, techo, T2.z - T2.d / 2], [T2.x + T2.w / 2, techo, T2.z + T2.d / 2], [T2.x - T2.w / 2, techo, T2.z + T2.d / 2],
    [T2.x - 100, 0, zA], [T2.x + 100, 0, zA], [T2.x + 100, 0, zA + 190], [T2.x - 100, 0, zA + 190]];
  if (pts.some(p => p[2] - CAM.z < 20)) return; const P = pj3(pts).sort((p, q) => p[0] - q[0] || p[1] - q[1]), cr = (o, a2, b) => (a2[0] - o[0]) * (b[1] - o[1]) - (a2[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
  for (const p of P) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
  const H_ = lo.slice(0, -1).concat(hi.slice(0, -1)), p0 = PJ(T2.x, techo, T2.z), p1 = PJ(T2.x, 0, zA + 95), g = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
  g.addColorStop(0, `rgba(255,220,160,${.32 * a})`); g.addColorStop(.7, `rgba(255,220,160,${.1 * a})`); g.addColorStop(1, 'rgba(255,220,160,0)');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fill(pPolys([H_])); ctx.restore();
}
function sotanoContratosSK(put_, t, o = {}) {
  setSotanoPintaSK(); const Q = SOTANO_SK, C = SET_SK.sotano, a = setAbreSK(t, o.trampilla, .8), vela = clamp(o.vela ?? 1); lightsBegin(); T0(); fill('rgb(10,8,10)');
  setSalaSK(put_, C.sala, { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO });
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 60, d: 60, a: .45 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 80, d: 60, a: .4 }); rinconSombra([Q.X1, Q.Z1], [Q.X1, Q.Z0], { h: 80, d: 60, a: .4 });
  /* la trampilla del techo (abierta: el hueco, detrás de todo lo de la sala, para que lo que asoma por él se vea) y la escalera que baja de ella */
  put_(Q.Z1 + .5, () => { if (a > .005) setTrampillaSK(Q.TRAMPILLA, a, Q.TECHO, { luz: [255, 220, 160], sinTapa: true }); });
  setEscaleraSK(put_, C);
  if (a > .01) { const T2 = Q.TRAMPILLA; put_(T2.z - T2.d / 2 - 1, () => setHazSK(T2, Q.TECHO, a));
    const p = PJ(T2.x, Q.TECHO, T2.z); LGT(p[0], p[1], 500 * PS(T2.z), '255,220,160', .5 * a); decCharcoSK(T2.x, 0, Q.ESCALERA.z0 + 20, 240, [255, 220, 160], .3 * a); }
  /* el escritorio con la vela; la argolla y la cadena hasta Pliego */
  { const [x, z] = Q.ESCRITORIO; put_(z, () => { if (z - CAM.z < 15) return; sombraContacto(x - 95, x + 95, z - 30, z + 30, { a: .5, r: 16 }); decBillSK(C.mesa, x, 0, z); }); }
  { const [vx, vy, vz] = Q.VELA; put_(vz - 1, () => { if (vz - CAM.z < 15 || vela < .01) return; const p = PJ(vx - 1, vy - 18, vz), s = PS(vz), fl = .85 + .15 * Math.sin(t * 13) * Math.sin(t * 5.7);
    ctx.fillStyle = `rgba(255,190,90,${vela})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 3 * s, 2.2 * s * fl, 5 * s * fl, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,250,220,${vela})`; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 2 * s, 1 * s, 2.4 * s, 0, 0, TAU); ctx.fill();
    LGT(p[0], p[1], 520 * s * fl, '255,170,90', .55 * vela * fl); LGF(p[0], p[1], 40 * s, '255,220,150', .5 * vela); });
    decCharcoSK(vx, 0, vz - 60, 380, [255, 170, 90], .22 * vela); }
  const cad = o.cadena === false ? null : o.cadena || [Q.ESCRITORIO[0] - 40, -30, Q.ESCRITORIO[1] - 30], [ax, az] = Q.ARGOLLA;
  if (cad) put_(Math.min(az, cad[2]) - 2, () => setCadenaSK([ax, -2, az], cad, t, o.rompe));
  /* polvo en la luz */
  put_(700, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const h = q => hsh(i + 90, q), x = -400 + h(1) * 800 + Math.sin(t * .25 + i) * 20, y = -20 - h(2) * 280 + Math.sin(t * .2 + h(3) * 9) * 15, z = 500 + h(4) * 700, p = PJ(x, y, z), r = Math.max(1, 1.4 * PS(z));
    ctx.fillStyle = `rgba(255,210,150,${.22 * (.5 + .5 * Math.sin(t * 2 + i)) * (.4 + .6 * vela)})`; ctx.fillRect(p[0], p[1], r, r); } ctx.restore(); });
  const fin = decCierreSK(o, { tono: [214, 208, 236], vig: .88, antesLuz: () => { tint([60, 70, 120], .45); tint([255, 190, 140], .08, 'soft-light'); } });
  const luz = (x, y, z) => { const [vx, , vz] = Q.VELA, d = Math.hypot(x - vx, z - vz) / 700; let k = (1 - d) * .55 * vela, col = [255, 180, 100]; const T2 = Q.TRAMPILLA, d2 = Math.hypot(x - T2.x, z - T2.z - 150) / 500, k2 = (1 - d2) * .6 * a; if (k2 > k) { k = k2; col = [255, 220, 160]; } return { k: Math.max(.08, k), col }; };
  return decConItemsSK({ fin, luz, abierta: a, escritorio: Q.ESCRITORIO, argolla: Q.ARGOLLA, escalera: Q.ESCALERA, bajada: setBajadaSK, bajoTecho: z => setBajoTechoSK(z, a) }, put_, t, o);
}

/* =====================================================================
   6 · EL PUENTE DE RAÍCES SOBRE EL BARRANCO DE ESPORAS (puenteRaicesSK): el barranco corre en z; sus paredes son tierra en vetas con raíces
   colgando y setitas que brillan; abajo, un mar de esporas mullidas (cúmulos que respiran, oro de día y cian de noche). El puente cruza en x:
   tablero de raíces trenzadas, dos pasamanos de raíz y sus anclajes (raíces gordas en arco) en cada orilla. En la orilla de allá: la raíz donde
   se sienta SKI, el tocón del Hongo y unas setas. o.cortes = [t, t, t]: las tres raíces del anclaje B se rompen una a una (¡CRAC!); o.corte (t0):
   el puente se descuelga del lado B y queda colgando del A, contra su pared. o.caidas [[t, x, z], …]: salpicaduras de esporas.
   o: { noche, alba (0…1), corte, cortes, caidas, encienden, brillo, esporas, items, actores, post, tono }.  D.tablero(x) → y del tablero (o null).
   ===================================================================== */
const PUENTE_SK = { Z: 800, X0: -900, X1: 900, SIMA: 760, COMBA: 40, ANCHO: 90, A: [-900, 800], B: [900, 800], MAYOR: [1260, 760], BRUSCA: [1130, 860], TRONCO: [1700, 980], RAIZ: [1320, 720], HONGO: [1720, 1000] };
function setPuentePintaSK() {
  if (SET_SK.puente) return; setBosquePintaSK(); const Q = PUENTE_SK, T_ = PAL_SET_SK.tierra, M = PAL_SET_SK.musgo;
  /* las orillas (6 cm): musgo, el borde de tierra que se desmorona y raíces que asoman */
  const orilla = (x0, x1) => setSueloPintaSK({ x0, x1, z0: -2400, z1: 9000 }, 6, (X, Z, x, y) => { const borde = Math.min(Math.abs(Math.abs(X) - 900), 400), e = borde + N2(Z * .01, X * .001) * 40;
    let c = setMusgoSK(X + 20000, Z, x, y, 6, []); if (e < 60) c = decRampaSK(T_, .35 + e / 200 + N2(X * .1, Z * .1) * .1, x, y); else if (e < 90) c = mixc(c, T_[2], (90 - e) / 30 * .6);
    if (e < 140 && Math.abs(Math.sin(Z * .013 + N2(Z * .01, 2) * 3)) < .08) c = decRampaSK(PAL_SET_SK.corteza, .5, x, y); return c; });
  const izq = orilla(-6000, -900), der = orilla(900, 6000);
  /* las paredes del barranco (z 0…9000, de y 0 a 800; 6 cm): vetas de tierra, raíces colgando, setitas en repisa (con su brillo) */
  const pared = (sem, noche) => decPixSK(1500, 134, (x, y) => { const Z = x * 6, Y = y * 6, capa = Math.floor((Y + N2(Z * .002, sem) * 60) / 40);
    let v = .34 + hsh(capa, sem) * .16 - Y / 800 * .3 + N2(Z * .02, Y * .05) * .1 - (Y > 30 && Y < 70 ? (70 - Y) / 40 * .25 : 0); if (Y < 30) return decRampaSK(M, .4 + N2(Z * .05, sem) * .2, x, y);
    const rx = Z % 260, raiz = Math.abs(rx - 130 + Math.sin(Y * .02 + Z) * 12) < 5 + (Y < 200 ? 3 : 0) && hsh(Math.floor(Z / 260), sem) < .6 && Y < 140 + hsh(Math.floor(Z / 260), 9) * 500;
    if (raiz) return decRampaSK(PAL_SET_SK.corteza, .45 + (rx - 130) / 30, x, y);
    const sx = Math.floor(Z / 180), sy = 120 + hsh(sx, sem + 3) * 500, dx = Z - sx * 180 - 90, dy = Y - sy; if (hsh(sx, sem + 4) < .5 && dy > -10 && dy < 0 && Math.abs(dx) < 20 * Math.sqrt(1 + dy / 10)) return noche ? decRampaSK([[20, 60, 90], [60, 160, 200], [150, 240, 255]], .6 + dy / -20, x, y) : decRampaSK(PAL_SET_SK.caps.miel, .6 + dy / -25, x, y);
    let c = decRampaSK(T_, v, x, y); if (noche) { c = mixc(c, [8, 16, 32], .82 - clamp(Y / 800) * .2); if (Y > 500) c = mixc(c, [40, 120, 160], (Y - 500) / 300 * .35); if (hsh(x, y + sem) < .005) c = PAL_SET_SK.cian; } else c = mixc(c, [250, 230, 190], clamp((Y - 250) / 550) * .55); return c; });
  /* el mar de esporas visto desde arriba (8 cm): cúmulos redondos de pelusa, oro y crema (día) o cian y azul (noche) */
  const mar = noche => decPixSK(240, 1425, (x, y) => { const X = -960 + x * 8, Z = 9000 - y * 8, gx = Math.floor(X / 90), gz = Math.floor(Z / 70); let best = 9, sh = 0;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const cx = (gx + i) * 90 + 45 + (hsh(gx + i, gz + j) - .5) * 50, cz = (gz + j) * 70 + 35 + (hsh(gx + i, gz + j + 9) - .5) * 40, r = 55 + hsh(gx + i, gz + j + 3) * 40, d = Math.hypot(X - cx, (Z - cz) * 1.3) / r; if (d < best) { best = d; sh = (X - cx) / r * .5 - (Z - cz) / r * .4; } }
    const v = clamp(1 - best) * .7 + .15 - sh * .4 + N2(X * .2, Z * .2) * .08; const fade = clamp((Z - 2500) / 6500);
    let c = noche ? decRampaSK([[8, 20, 40], [20, 60, 90], [60, 140, 170], [140, 220, 240]], v, x, y) : decRampaSK([[170, 140, 90], [214, 186, 130], [240, 220, 170], [255, 244, 214]], v, x, y);
    if (noche && hsh(x, y) < .006) c = [200, 255, 255]; return mixc(c, noche ? SET_NIEBLA_N_SK : SET_NIEBLA_D_SK, fade * .6); });
  /* un cúmulo (bola de pelusa) en píxeles, para los de cerca: día, noche y brillo */
  const bola = decPixSK(60, 48, (x, y) => { const dx = (x - 30) / 29, dy = (y - 30) / 24, d = Math.hypot(dx, dy) + N2(x * .3, y * .3) * .08; if (d > 1 || y > 46) return null; const v = .55 - dx * .25 - dy * .35 + (d > .9 ? .1 : 0) + N2(x * .5, y * .5) * .08; return decRampaSK([[190, 160, 110], [226, 204, 150], [246, 232, 196], [255, 250, 232]], v, x, y); });
  const bolaN = decPixSK(60, 48, (x, y) => { const dx = (x - 30) / 29, dy = (y - 30) / 24, d = Math.hypot(dx, dy) + N2(x * .3, y * .3) * .08; if (d > 1 || y > 46) return null; const v = .5 - dx * .2 - dy * .3 + (d > .85 ? .25 : 0); return decRampaSK([[10, 30, 56], [30, 80, 120], [80, 170, 210], [170, 240, 255]], v, x, y); });
  /* los anclajes (raíces gordas en arco, 2,6 cm) y la raíz donde se sienta SKI */
  const ancla = decPiezaSK(110, 110, (g, w, h, F) => { /* raíces gordas que salen del suelo y se retuercen hacia el punto donde se ata el pasamanos (arriba a la derecha) */
    for (let k = 0; k < 7; k++) { const x0 = 6 + k * 13, y0 = h - 3, x1 = 100, y1 = h - 40 - (k % 3) * 8, cx = (x0 + x1) / 2 - 10 + k * 3, cy = h - 60 - k * 5, th = 6.5 - k * .5;
      for (let s = 0; s <= 50; s++) { const u = s / 50, x = (1 - u) ** 2 * x0 + 2 * u * (1 - u) * cx + u * u * x1, y = (1 - u) ** 2 * y0 + 2 * u * (1 - u) * cy + u * u * y1, tt = th * (1.3 - u * .6);
        for (let j = -tt; j <= tt; j++) F(x, y + j, 2, 1, decRampaSK(PAL_SET_SK.corteza, .6 - j / tt * .3 + (s % 7 < 1 ? -.18 : 0) + N2(x * .2, y * .2) * .08, x, j)); } }
    for (let x = 4; x < 104; x++) F(x, h - 4 - Math.round(N2(x * .2, 1) * 3), 1, 4, decRampaSK(M, .4 + N2(x, 2) * .2, x, 0)); });
  const raiz = decPiezaSK(120, 50, (g, w, h, F) => { for (let s = 0; s < 120; s++) { const x = s, y = 44 - Math.sin(s / 120 * PI) * 30 + Math.sin(s * .2) * 2, th = 6 + Math.sin(s / 120 * PI) * 2; for (let j = -th; j <= th; j++) F(x, y + j, 1, 1, decRampaSK(PAL_SET_SK.corteza, .5 - j / th * .3 + (s % 11 < 1 ? -.2 : 0), x, j)); if (s % 17 === 0) F(x, y - th - 2, 3, 2, decRampaSK(M, .55, s, 0)); } });
  const S = (c, k) => decSprSK(c, k, .5);
  SET_SK.puente = { izq: { dia: decTexSK(izq, 6), noche: decTexSK(setSueloNocheSK(izq, .0014, 21), 6) }, der: { dia: decTexSK(der, 6), noche: decTexSK(setSueloNocheSK(der, .0014, 22), 6) },
    pared: { dia: [decTexSK(pared(1, false), 6), decTexSK(pared(2, false), 6)], noche: [decTexSK(pared(1, true), 6), decTexSK(pared(2, true), 6)] }, mar: { dia: decTexSK(mar(false), 8), noche: decTexSK(mar(true), 8) },
    bola: { dia: S(bola, 4), noche: S(bolaN, 4) }, ancla: { dia: S(ancla, 2.6), noche: S(setMultSK(ancla, [80, 110, 160]), 2.6) }, raiz: { dia: S(raiz, 2.6), noche: S(setNocheDeSK(raiz), 2.6) },
    cumulos: Array.from({ length: 40 }, (_, i) => ({ x: -820 + hsh(i, 1) * 1640, z: 200 + Math.pow(hsh(i, 2), 1.3) * 5000, k: .8 + hsh(i, 3) * 1.6 })) };
}
/* el puente en un instante: los puntos del tablero (de A a B) según el corte. Devuelve { pts: [[x, y, z]…], th, cuelga } */
function setPuenteFormaSK(t, o) {
  const Q = PUENTE_SK, L = Q.X1 - Q.X0, tc = o.corte != null && t >= o.corte ? t - o.corte : -1, base = PI / 2;
  const th = tc < 0 ? 0 : Math.min(base * 1.04, base - base * Math.exp(-2.4 * tc) * Math.cos(5 * tc)), pts = [];
  for (let i = 0; i <= 36; i++) { const s = i / 36, along = s * L, down = Q.COMBA * 4 * s * (1 - s) * (1 - Math.min(1, th / base)) + (tc >= 0 ? Math.sin(s * PI * 3 + tc * 9) * 8 * Math.exp(-2 * tc) * s : 0);
    pts.push([Q.X0 + along * Math.cos(th) - down * Math.sin(th) * 0, along * Math.sin(th) + down, Q.Z]); }
  return { pts, th, cuelga: tc >= 0 };
}
function puenteRaicesSK(put_, t, o = {}) {
  setPuentePintaSK(); const P = SET_SK.puente, Q = PUENTE_SK, alba = clamp(o.alba || 0), n = setNocheSK(o) * (1 - alba * .6), bG = setBrilloSK(t, o, 0, n), F = setPuenteFormaSK(t, o); lightsBegin(); T0();
  setCieloSK(t, { noche: n, lunaX: .3 }); setTelonSK(t, n, bG);
  /* las orillas (lejos: el musgo del bosque) y el barranco: el mar de esporas y sus paredes */
  const capa = (T2, x0, x1, z0, z1, y = 0) => { if (n < 1) hplane(T2.dia, x0, x1, z0, z1, y); if (n > 0) hplane(T2.noche, x0, x1, z0, z1, y, { a: n }); };
  { const B = SET_SK.bosque.lejos; capa(B, -16000, -900, 9000, 24000); capa(B, 900, 16000, 9000, 24000); }
  /* EL BARRANCO, todo de una vez y recortado a su boca (lo que hay dentro solo se ve por ella): el mar de esporas, las paredes, los cúmulos
     de pelusa que respiran (y su brillo), las salpicaduras (o.caidas) y la bruma que sube */
  { const zb = Math.max(CAM.z + 15, -2400), boca = CAM.y < -5 ? poly3([[Q.X0, 0, zb], [Q.X1, 0, zb], [Q.X1, 0, 9000], [Q.X0, 0, 9000]]) : null; ctx.save(); if (boca) ctx.clip(boca);
    decNitSK(() => { capa(P.mar, -960, 960, -2400, 9000, Q.SIMA); const W_ = n > .5 ? P.pared.noche : P.pared.dia; decParedSK(W_[0], Q.X0, -2400, 8400, 0, 804, 1, { lejos: 9000 }); decParedSK(W_[1], Q.X1, -2400, 8400, 0, 804, -1, { lejos: 9000 }); });
    const cs = P.cumulos.map((c, i) => [c, i]).sort((a, b) => b[0].z - a[0].z);
    for (const [c, i] of cs) { if (c.z - CAM.z < 30) continue; const k = c.k * (1 + .04 * Math.sin(t * 1.3 + i)), y = Q.SIMA + 20 - Math.sin(t * .9 + i) * 6; if (n < 1) decBillSK(P.bola.dia, c.x, y, c.z, { k }); if (n > 0) decBillSK(P.bola.noche, c.x, y, c.z, { k, a: n });
      if (n > .2 && c.z < 3000) { const p = PJ(c.x, y - 60 * k, c.z); LGT(p[0], p[1], 160 * k * PS(c.z), '90,210,255', .14 * n * bG); } }
    for (const [tc, cx, cz] of o.caidas || []) { const a = t - tc; if (a < 0 || a > 3 || cz - CAM.z < 20) continue; const s = PS(cz); ctx.save(); ctx.globalCompositeOperation = n > .5 ? 'lighter' : 'source-over';
      for (let i = 0; i < 60; i++) { const h = q => hsh(i + Math.round(tc * 7), q), an = h(1) * TAU, v = 120 + h(2) * 260, up = 300 + h(3) * 420, x = cx + Math.cos(an) * v * a, z = cz + Math.sin(an) * v * a * .4, y = Q.SIMA - up * a + 420 * a * a, p = PJ(x, Math.min(Q.SIMA, y), z), r = Math.max(1, (2 + h(4) * 4) * s);
        ctx.fillStyle = cssc(n > .5 ? [150, 230, 255] : [255, 230, 170], (1 - a / 3) * .9); ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }
      const p = PJ(cx, Q.SIMA, cz), R = (60 + a * 260) * s; ctx.strokeStyle = cssc(n > .5 ? [150, 230, 255] : [255, 240, 200], .5 * (1 - a / 3)); ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], R, R * .25, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    { const zz = Math.max(CAM.z + 40, 300), a = PJ(0, Q.SIMA, zz), b = PJ(0, 120, zz), xa = PJ(Q.X0, 400, zz), xb = PJ(Q.X1, 400, zz), col = n > .5 ? [60, 150, 200] : [255, 236, 190], g = ctx.createLinearGradient(0, a[1], 0, b[1]);
      g.addColorStop(0, cssc(col, .35)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(xa[0] - 400, b[1], xb[0] - xa[0] + 800, a[1] - b[1]); }
    ctx.restore(); }
  decNitSK(() => { capa(P.izq, -6000, -900, -2400, 9000); capa(P.der, 900, 6000, -2400, 9000); });
  /* los anclajes en cada orilla y el tablero con sus pasamanos */
  const anc = (x, z, flip) => put_(z, () => { if (z - CAM.z < 15) return; if (n < 1) decBillSK(P.ancla.dia, x, 0, z, { sx: flip ? -1 : undefined }); if (n > 0) decBillSK(P.ancla.noche, x, 0, z, { a: n, sx: flip ? -1 : undefined }); });
  anc(Q.X0 - 40, Q.Z + 60, false); anc(Q.X0 - 40, Q.Z - 60, false); anc(Q.X1 + 40, Q.Z + 60, true); anc(Q.X1 + 40, Q.Z - 60, true);
  const cortes = o.cortes || [], rotas = cortes.filter(tc => t >= tc).length;
  const col = k => mixc(decRampaSK(PAL_SET_SK.corteza, k + n * .15, 0, 0), [30, 50, 80], n * .4);
  const tabla = (zLado) => { const pts = F.pts, s = PS(Q.Z); for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; if (Math.min(y0, y1) > Q.SIMA + 10) continue;
      const P2 = poly3([[x0, y0, Q.Z - 45], [x1, y1, Q.Z - 45], [x1, y1, Q.Z + 45], [x0, y0, Q.Z + 45]]); if (P2) { ctx.fillStyle = cssc(col(.45 + (i % 3) * .06 + (i % 2 ? -.04 : 0))); ctx.fill(P2); }
      const P3 = poly3([[x0, y0, Q.Z - 45], [x1, y1, Q.Z - 45], [x1, y1 + 12, Q.Z - 45], [x0, y0 + 12, Q.Z - 45]]); if (P3) { ctx.fillStyle = cssc(col(.22)); ctx.fill(P3); }
      if (i % 2 === 0) { const a = PJ(x0, y0, Q.Z - 45), b = PJ(x0, y0, Q.Z + 45); ctx.strokeStyle = cssc(col(.15)); ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      if (i % 5 === 2) { const m = PJ((x0 + x1) / 2, (y0 + y1) / 2 - 1, Q.Z - 20); ctx.fillStyle = cssc(mixc([110, 150, 60], [20, 60, 70], n)); ctx.fillRect(m[0], m[1] - 2 * s, 8 * s, 3 * s); } } };
  const pasamano = (zz) => { const pts = F.pts, s = PS(zz), th = F.th; ctx.strokeStyle = cssc(col(.4)); ctx.lineWidth = Math.max(1.5, 5 * s); ctx.lineCap = 'round'; ctx.beginPath();
    pts.forEach(([x, y], i) => { const hy = y - 85 * Math.cos(th) + 10 * Math.sin(i / 36 * PI), hx = x + 85 * Math.sin(th) * 0, p = PJ(hx, Math.min(Q.SIMA, hy), zz); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    ctx.lineWidth = Math.max(1, 2 * s); ctx.strokeStyle = cssc(col(.3)); for (let i = 1; i < pts.length - 1; i += 2) { const [x, y] = pts[i]; if (y > Q.SIMA) continue; const a = PJ(x, y, zz), b = PJ(x, Math.min(Q.SIMA, y - 85 * Math.cos(th) + 10 * Math.sin(i / 36 * PI)), zz); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + 4 * s, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke(); } };
  /* de noche, bichitos de luz posados en los pasamanos (cian) y el canto del tablero que coge la luna */
  const luces = zz => { if (n < .2) return; const s = PS(zz); ctx.save(); ctx.globalCompositeOperation = 'lighter'; F.pts.forEach(([x, y], i) => { if (i % 3 || y > Q.SIMA) return; const on = .5 + .5 * Math.sin(t * (1.3 + hsh(i, zz) * 2) + i), p = PJ(x, y - 85 * Math.cos(F.th) + 10 * Math.sin(i / 36 * PI) - 4, zz), r = Math.max(1.5, 3.5 * s);
    ctx.fillStyle = cssc([170, 250, 255], n * on * .9); ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); if (on > .7 && zz < Q.Z) LGT(p[0], p[1], 70 * s, '120,230,255', .25 * n); }); ctx.restore(); };
  put_(Q.Z + 46, () => { pasamano(Q.Z + 45); luces(Q.Z + 45); }); put_(Q.Z + 44, () => tabla()); put_(Q.Z - 46, () => { pasamano(Q.Z - 45); luces(Q.Z - 45); });
  /* las raíces del anclaje B que se cortan una a una (antes del descuelgue): tres cabos; los rotos cuelgan */
  if (!F.cuelga) put_(Q.Z - 50, () => { for (let k = 0; k < 3; k++) { const z = Q.Z - 40 + k * 40, a = PJ(Q.X1 - 10, 0, z), b = PJ(Q.X1 + 60, -30 - k * 10, z), s = PS(z); ctx.strokeStyle = cssc(col(.35)); ctx.lineWidth = Math.max(1, 5 * s); ctx.beginPath();
    if (k < rotas) { ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - 14 * s, b[1] + 26 * s); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + 8 * s, a[1] + 20 * s); } else { ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + 10 * s, b[0], b[1]); } ctx.stroke(); } });
  /* la orilla de allá: la raíz de SKI, el tocón del Hongo (con su luz), setas medianas */
  { const [x, z] = Q.RAIZ; put_(z, () => { if (z - CAM.z < 15) return; if (n < 1) decBillSK(P.raiz.dia, x, 0, z); if (n > 0) decBillSK(P.raiz.noche, x, 0, z, { a: n }); }); }
  { const [tx, tz] = Q.TRONCO, T2 = SET_SK.bosque.tocon; put_(tz, () => { if (tz - CAM.z < 15) return; sombraContacto(tx - 260, tx + 260, tz - 120, tz + 120, { round: true, a: .5, r: 60 }); if (n < 1) decBillSK(T2.dia, tx, 0, tz); if (n > 0) decBillSK(T2.noche, tx, 0, tz, { a: n });
    ctx.save(); ctx.globalCompositeOperation = 'screen'; decBillSK(T2.luces, tx, 0, tz, { a: .3 + .7 * n }); ctx.restore(); const p = PJ(tx, -90, tz - 30); LGT(p[0], p[1], 300 * PS(tz), '255,170,90', .2 + .4 * n); }); }
  const setas = [{ x: -1500, z: 1500, e: 'media1', k: .9, i: 1 }, { x: -2300, z: 2600, e: 'torre1', k: .5, i: 2 }, { x: -1250, z: 400, e: 'media3', k: .7, i: 3, flip: 1 }, { x: 2200, z: 1700, e: 'media2', k: .9, i: 4 }, { x: 2600, z: 3000, e: 'torre3', k: .7, i: 5 },
    { x: 1500, z: 300, e: 'media4', k: .6, i: 6, flip: 1 }, { x: -3200, z: 4800, e: 'parasol', k: .6, i: 7 }, { x: 3600, z: 5200, e: 'torre2', k: .5, i: 8 }];
  const brillos = []; for (const m of setas) { const b = setBrilloSK(t, o, m.i, n); put_(m.z, () => setSetaSK(m, n, b, { sombra: m.z < 3000 })); if (b > .02) brillos.push([m, b]); }
  for (const m of setBosqueListaSK()) { if (m.z < 9000 || Math.abs(m.x) < 1400) continue; put_(m.z, () => setSetaSK(m, n, setBrilloSK(t, o, m.i, n))); }
  setEsporasSK(t, { put: put_, k: o.esporas ?? .8, noche: n, cae: o.cae ?? 3 });
  for (const [m, b] of brillos) { const E = SET_SK.esp[m.e], tp = setTopeSK(m); const p = PJ(tp.x, tp.y + E.R * m.k * .25, m.z); LGT(p[0], p[1], Math.min(E.R * m.k * 1.4 * PS(m.z), 500), E.glow.join(','), .2 * b); }
  if (n > .05) decCharcoSK(0, Q.SIMA - 2, 1600, 900, [80, 200, 255], .22 * n * bG);
  const fin = decCierreSK(o, { tono: mixc(mixc([255, 240, 214], [196, 220, 255], n), [255, 210, 200], alba * .5), vig: lerp(.55, .8, n), antesLuz: () => { const g = o.grado ?? 1; if (n > 0) tint([70, 100, 170], .36 * n * g); if (alba > 0) tint([255, 190, 170], .12 * alba, 'soft-light'); if (n < 1) tint([255, 226, 170], .08 * (1 - n) * g, 'soft-light'); } });
  const luz = (x, y, z) => { let k = .3 * (1 - n), col = [255, 214, 150]; if (n > .3) { const kk = clamp(1 - Math.abs(x) / 1200) * .35 * n; if (kk > k) { k = kk; col = [120, 220, 255]; } } const d = Math.hypot(x - Q.TRONCO[0], z - Q.TRONCO[1]) / 700, k2 = (1 - d) * .5 * n; if (k2 > k) { k = k2; col = [255, 170, 90]; } return { k, col }; };
  const tablero = x => { if (F.cuelga && F.th > .05) return null; if (x < Q.X0 || x > Q.X1) return 0; const s = (x - Q.X0) / (Q.X1 - Q.X0); return Q.COMBA * 4 * s * (1 - s); };
  return decConItemsSK({ fin, luz, tablero, forma: F, noche: n }, put_, t, o);
}

/* =====================================================================
   7 · EL DESIERTO (desiertoAsomaSK, para el capítulo 3): dunas al sol, arena con ondas, rocas y un costillar blanqueado; y algo enorme que
   nada bajo la arena: un lomo que levanta la duna, deja un surco y una nube de arena, y saca un momento una hilera de púas oscuras.
   o: { asoma (t0), dur (3.4), x0 (−3000), x1 (3000), z (2600), items, post, tono }.  D.bicho(t) → {x, k} (dónde está y cuánto asoma).
   ===================================================================== */
const DESIERTO_SK = { Z: 2600, X0: -3000, X1: 3000, DUR: 3.4, SKI: [-260, 700] };
function setDesiertoPintaSK() {
  if (SET_SK.desierto) return; const r = mulberry32(2701), A = [[150, 96, 52], [196, 136, 74], [226, 172, 104], [244, 204, 140], [252, 230, 184]];
  const suelo = setSueloPintaSK({ x0: -8000, x1: 8000, z0: -400, z1: 6000 }, 6, (X, Z, x, y) => { const on = Math.sin(X * .028 + N2(X * .002, Z * .004) * 6 + Z * .006) * .5 + .5; return decRampaSK(A, .5 + (on > .8 ? .14 : on < .15 ? -.12 : 0) + FBM(X * .001, Z * .001, 3) * .2 + N2(X * .05, Z * .05) * .05, x, y); });
  const lejos = setSueloPintaSK({ x0: -24000, x1: 24000, z0: 6000, z1: 30000 }, 30, (X, Z, x, y) => mixc(decRampaSK(A, .55 + FBM(X * .0004, Z * .0004, 3) * .25, x, y), [252, 236, 210], clamp((Z - 6000) / 24000) * .7));
  /* las dunas del fondo (telón 960 × 260; horizonte en 230): tres hileras de crestas con su cara en sombra */
  const w = 960, h = 260, hr = 230, crestas = [[.7, 30, 160, .55], [.45, 60, 110, .4], [.25, 90, 70, .2]].map(([f, alto, per, sem]) => ({ f, alto, per, sem }));
  const tel = decPixSK(w, h, (x, y) => { let col = null; for (const L of crestas) { const top = hr - L.alto * (.5 + .5 * Math.sin(x / L.per + L.sem * 9) * Math.sin(x / (L.per * .37) + L.sem)) - L.alto * .3; if (y >= top) { const sl = Math.cos(x / L.per + L.sem * 9); col = mixc(decRampaSK(A, .5 + (sl > 0 ? .25 : -.15) + (y - top) * .002, x, y), [255, 238, 214], L.f); } }
    return col || (y > hr ? mixc(A[3], [255, 238, 214], .5) : null); });
  const roca = decPiezaSK(70, 40, (g, w2, h2, F) => { for (let y = 0; y < h2; y++) for (let x = 0; x < w2; x++) { const u = (x - 35) / 35, top = h2 * (.2 + .5 * Math.abs(u) ** 1.5 + N2(x * .1, 3) * .2); if (y < top || Math.abs(u) > .98) continue; F(x, y, 1, 1, decRampaSK([[90, 56, 44], [140, 90, 66], [190, 130, 96], [226, 176, 130]], .7 - (y - top) / h2 * .6 - u * .2 + N2(x * .3, y * .3) * .1, x, y)); } });
  const huesos = decPiezaSK(90, 46, (g, w2, h2, F) => { for (let k = 0; k < 7; k++) { const cx = 12 + k * 11; for (let s = 0; s < 30; s++) { const an = PI * (1 + s / 30 * .9), x = cx + Math.cos(an) * 10 + s * .2, y = 44 + Math.sin(an) * (30 - k * 2); F(x, y, 2, 2, decRampaSK([[190, 176, 150], [230, 220, 196], [250, 246, 232]], .6 - s / 60, x, y)); } }
    for (let x = 6; x < 86; x++) F(x, 42 + Math.round(Math.sin(x * .1)), 1, 3, [220, 206, 180]); });
  const S = (c, k) => decSprSK(c, k, .5);
  SET_SK.desierto = { suelo: decTexSK(suelo, 6), lejos: decTexSK(lejos, 30), telon: tel, roca: S(roca, 4), huesos: S(huesos, 3) };
}
function desiertoAsomaSK(put_, t, o = {}) {
  setDesiertoPintaSK(); const Dz = SET_SK.desierto, Q = DESIERTO_SK, dur = o.dur ?? Q.DUR, z = o.z ?? Q.Z, x0 = o.x0 ?? Q.X0, x1 = o.x1 ?? Q.X1; lightsBegin(); T0();
  /* el cielo de horno: blanco junto al horizonte, azul pálido arriba, el sol enorme */
  { const hy = decHorSK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, 'rgb(120,170,210)'); g.addColorStop(.7, 'rgb(214,226,220)'); g.addColorStop(1, 'rgb(255,244,220)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hy + 2));
    const sx = W * .72, sy = hy - H * .55, sr = H * .07, gs = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 6); gs.addColorStop(0, 'rgba(255,255,240,1)'); gs.addColorStop(.18, 'rgba(255,250,220,.9)'); gs.addColorStop(.2, 'rgba(255,240,200,.45)'); gs.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = gs; ctx.fillRect(sx - sr * 6, sy - sr * 6, sr * 12, sr * 12); ctx.restore(); T0(); }
  decFondoSK(Dz.telon, { hr: 230 / 260, span: 2.6, dist: 80000, relleno: 'rgb(236,200,150)' });
  hplane(Dz.lejos, -24000, 24000, 6000, 30000, 0); decNitSK(() => hplane(Dz.suelo, -8000, 8000, -400, 6000, 0));
  /* rocas y huesos */
  for (const [S, x, zz, k] of [[Dz.roca, -1400, 1500, 1.4], [Dz.roca, 1900, 3800, 2], [Dz.huesos, 900, 1300, 1.2], [Dz.roca, -3400, 4600, 2.6], [Dz.roca, 500, 900, .6]]) put_(zz, () => { sombraContacto(x - 120 * k, x + 120 * k, zz - 30 * k, zz + 30 * k, { a: .4, r: 20, col: [120, 70, 40] }); decBillSK(S, x, 0, zz, { k }); });
  /* el bicho: dónde está y cuánto asoma (sube, cruza, se hunde) */
  const bicho = tt => { if (o.asoma == null) return null; const u = (tt - o.asoma) / dur; if (u < 0 || u > 1.25) return null; return { x: lerp(x0, x1, Math.min(1, u)), k: sm(clamp(u / .15)) * (1 - sm(clamp((u - .85) / .3))), u }; };
  const B = bicho(t);
  if (B && B.k > .005) {
    /* el surco detrás (con sus dos rebordes), la nube de arena y el lomo que levanta la duna; las púas, un momento */
    put_(z + 60, () => { const xa = Math.max(x0, B.x - 2600), s = PS(z); for (const [dz, col, w2] of [[-70, [255, 230, 180], 10], [70, [140, 90, 50], 14], [0, [170, 116, 66], 40]]) { const pts = []; for (let i = 0; i <= 24; i++) { const xx = lerp(xa, B.x - 200, i / 24), fade = i / 24; pts.push(PJ(xx, -.5, z + dz + Math.sin(xx * .004) * 30)); }
      ctx.strokeStyle = cssc(col, .6 * B.k); ctx.lineWidth = Math.max(1, w2 * s); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); } });
    put_(z + 5, () => decHumoSK(t, B.x - 500, -60, z + 5, { col: [226, 186, 130], a: .45 * B.k, n: 14, per: 2.4, h: 420, r0: 90, r: 380, wx: -700, seed: 11 }));
    put_(z, () => { const s = PS(z), hump = xx => 300 * B.k * Math.exp(-(((xx - B.x) / 520) ** 2)) + 110 * B.k * Math.exp(-(((xx - B.x + 800) / 600) ** 2)), pts = [];
      for (let i = 0; i <= 50; i++) { const xx = B.x - 1700 + i * 60; pts.push([xx, -hump(xx)]); }
      const P2 = new Path2D(); pts.forEach(([xx, yy], i) => { const p = PJ(xx, yy, z); i ? P2.lineTo(p[0], p[1]) : P2.moveTo(p[0], p[1]); }); const e = PJ(B.x + 1300, 0, z), b0 = PJ(B.x - 1700, 0, z); P2.lineTo(e[0], e[1] + 4 * s); P2.lineTo(b0[0], b0[1] + 4 * s); P2.closePath();
      const top = PJ(B.x, -300 * B.k, z), bot = PJ(B.x, 0, z), g = ctx.createLinearGradient(top[0] - 300 * s, top[1], top[0] + 300 * s, bot[1]); g.addColorStop(0, 'rgb(252,226,176)'); g.addColorStop(.5, 'rgb(226,170,104)'); g.addColorStop(1, 'rgb(170,110,60)'); ctx.fillStyle = g; ctx.fill(P2);
      /* las grietas del lomo y la arena que resbala */
      ctx.strokeStyle = `rgba(120,70,36,${.5 * B.k})`; ctx.lineWidth = Math.max(1, 2 * s); for (let k = -5; k <= 5; k++) { const xx = B.x + k * 90 + Math.sin(t * 3 + k) * 6, a = PJ(xx, -hump(xx) + 4, z), b = PJ(xx + 20, -hump(xx) * .4, z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      const pu = clamp(Math.sin(clamp((B.u - .3) / .4) * PI)); if (pu > .02) for (let k = 0; k < 8; k++) { const xx = B.x - 420 + k * 110, hb = hump(xx), alto = (70 + 110 * Math.sin(k / 7 * PI)) * pu, a = PJ(xx - 34, -hb + 10, z), b = PJ(xx + 22, -hb - alto, z), c = PJ(xx + 40, -hb + 10, z);
        ctx.fillStyle = 'rgb(54,36,44)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.fill(); ctx.fillStyle = 'rgba(150,110,140,.7)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo((a[0] + b[0]) / 2 + 2, (a[1] + c[1]) / 2); ctx.fill(); }
      /* la arena que salta por delante */
      ctx.fillStyle = `rgba(250,220,170,${.8 * B.k})`; for (let i = 0; i < 40; i++) { const h = q => hsh(i, q), per = .6 + h(1) * .5, u = ((t + h(2) * per) % per) / per, xx = B.x + 420 + h(3) * 260 + u * 300, yy = -u * (220 + h(4) * 200) + u * u * 320, p = PJ(xx, Math.min(0, yy), z - 10), r = Math.max(1, (2 + h(5) * 3) * s); ctx.fillRect(p[0], p[1], r, r); } });
  }
  /* el aire que tiembla (bandas de calor muy suaves sobre el horizonte) y el polvo */
  put_(20000, () => { const hy = PJ(0, 0, 20000)[1]; ctx.save(); ctx.globalAlpha = .12; ctx.fillStyle = 'rgb(255,250,236)'; for (let i = 0; i < 4; i++) ctx.fillRect(-SW / 2, hy - 6 - i * 7 + Math.sin(t * 3 + i) * 2, SW, 2); ctx.restore(); });
  const fin = decCierreSK(o, { tono: [255, 236, 206], vig: .5, antesLuz: () => tint([255, 220, 170], .1, 'soft-light') });
  const luz = () => ({ k: .45, col: [255, 226, 170] });
  return decConItemsSK({ fin, luz, bicho, noche: 0 }, put_, t, o);
}

/* =====================================================================
   EL ALMACÉN APRENDE o.frascos (sin tocar 20_decorados.js): almacenSK se envuelve aquí. Sin o.frascos, hace exactamente lo de antes (el
   capítulo 1 no cambia). o.frascos = lista de frascos visibles: 'Pierna izq. (parcial)' (el de siempre: enciende o.frasco) o cualquier otro
   rótulo (texto o {txt, x, y, z, brilla (true | t0), sub}): se pone en la balda de encima del de siempre, uno tras otro hacia el fondo (de
   serie el primero en [186, −200, 820]: el encuadre SET_ENC_SK.almacen.hombro los ve a los dos, uno sobre otro); «brilla» le da éter violeta vivo dentro (se mueve) y su luz.
   ===================================================================== */
function setFrascoBrillaSK() {
  if (SET_SK.frascoNuevo) return SET_SK.frascoNuevo;
  const c = decPixSK(30, 40, (x, y) => { const cx = 14.5, u = (x - cx) / 13; if (y < 2) return Math.abs(x - cx) < 10 ? (y === 0 ? [150, 110, 72] : [104, 74, 48]) : null; if (y < 5) return Math.abs(x - cx) < 8 ? [190, 200, 196] : null;
    const hombro = y < 11 ? 1 - Math.pow((11 - y) / 6, 2) * .45 : 1; if (Math.abs(u) > hombro || y > 38) return null; if (Math.abs(u) > hombro - .1 || y === 38) return [176, 206, 200];
    if (y > 14) { const v = .3 + N2(x * .3, y * .2) * .3 - u * .2; return decRampaSK([[16, 8, 28], [40, 20, 70], [90, 50, 150], [170, 120, 230]], v, x, y); } return (x - cx) < -6 ? [230, 246, 244] : [150, 186, 186]; });
  return (SET_SK.frascoNuevo = decSprSK(c, 1.3, .5));
}
if (typeof almacenSK === 'function') { const setAlmacenOrigSK = almacenSK;
  almacenSK = function (put_, t, o = {}) {
    if (!o.frascos || !o.frascos.length) return setAlmacenOrigSK(put_, t, o);
    const Q = typeof ALMACEN_SK !== 'undefined' ? ALMACEN_SK : { FRASCO: [186, -110, 820] }, viejo = 'Pierna izq. (parcial)', otros = [];
    for (const f of o.frascos) { const txt = typeof f === 'string' ? f : f.txt; if (txt === viejo) continue; otros.push(typeof f === 'string' ? { txt } : f); }
    const tiene = o.frascos.some(f => (typeof f === 'string' ? f : f.txt) === viejo), q = { ...o, frasco: o.frasco || (tiene ? true : undefined) };
    const extra = (put2, tt) => otros.forEach((f, i) => { const x = f.x ?? Q.FRASCO[0], y = f.y ?? Q.FRASCO[1] - 90, z = f.z ?? Q.FRASCO[2] + i * 50, br = f.brilla === true ? 1 : typeof f.brilla === 'number' ? sm(clamp((tt - f.brilla) / .8)) : 0;
      put2(z - 3, () => { if (z - CAM.z < 15) return; decBillSK(setFrascoBrillaSK(), x, y, z); const s = PS(z);
        if (br > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 14; k++) { const h = qq => hsh(k + i * 31, qq), an = tt * (1 + h(1)) + h(2) * TAU, rr = 6 + h(3) * 5, p = PJ(x - 1 + Math.cos(an) * rr, y - 15 - (h(4) * 20) + Math.sin(tt * 2 + k) * 2, z - 1), r = Math.max(1, 1.4 * s);
          ctx.fillStyle = `rgba(190,140,255,${br * (.4 + .5 * Math.sin(tt * 3 + k))})`; ctx.fillRect(p[0], p[1], r, r); } ctx.restore();
          const p = PJ(x, y - 18, z); LGT(p[0], p[1], 110 * s, '180,120,255', .45 * br); LGF(p[0], p[1], 20 * s, '210,170,255', .35 * br); }
        decEtiquetaSK(f.txt, x, y - 26, z - 1, Math.max(26, f.txt.length * 2.6), { alto: 12, sub: f.sub ?? 'skuggi · n.º 3', rot: .03 }); }); });
    const items0 = o.items; q.items = items0 ? (p2, tt, D) => { extra(p2, tt); items0(p2, tt, D); } : undefined;
    if (q.items) return setAlmacenOrigSK(put_, t, q);
    /* sin items: la escena hará flush y fin; los frascos van ya a la lista */
    const D = setAlmacenOrigSK(put_, t, q); extra(put_, t); return D;
  };
}

/* =====================================================================
   ENCUADRES Y BANCO DE PRUEBAS
   SET_ENC_SK[sitio][plano] = argumentos de cEnc(x, z, ps, yc, sy, cz, cy) (también copiados en DEC_ENC_SK). setPruebaSK(sitio, t, o)
   dibuja el decorado con o.plano, a SKI (y Brusca) en o.ski [[x, z, {opciones de skiSK}], …] con la luz del decorado.
   ===================================================================== */
const SET_ENC_SK = {
  bosque: { general: [0, 1500, .5, -900, 120, -2600, -260], sombrero: [-40, 1500, 2.2, -760, 60, 700, -700], botes: [120, 1460, 1.15, -420, 40, 200, -380], musgo: [300, 1400, 2.6, -40, 140, 700, -30],
    chica: [400, 1360, 3.4, -50, 90, 950, -40], contrapicado: [100, 1500, .9, -800, -390, -300, -20], sendero: [120, 1800, .9, -200, 160, -500, -150], tronco: [-1050, 2700, 1.1, -300, 60, 1100, -150] },
  aldea: { general: [0, 1900, .5, -250, 120, -1300, -300], cartel: [-330, 760, 2.4, -184, 10, 60, -150], libro: [260, 820, 7, -128, 10, 690, -160], cocina: [980, 1900, 1.1, -160, 80, 800, -200],
    tejados: [-200, 2400, .55, -480, 60, -400, -700], mirador: [-1620, 1300, 1.5, -400, 60, 300, -480], calle: [300, 700, .8, -150, 140, -900, -150], callejon: [6000, 1500, 1.35, -150, 40, 450, -150],
    botes: [5150, 700, 1.1, -170, 90, -200, -160], casa: [-260, 2700, 1.0, -230, 100, 1350, -160] },
  casa: { general: [0, 560, 1.05, -150, 90, -420, -175], trampilla: [-40, 300, 2.6, -30, 120, -180, -230], mesa: [40, 540, 2.2, -100, 80, 0, -130], ventana: [-200, 860, 1.6, -200, 0, 100, -160] },
  tronco: { general: [0, 600, 1.0, -160, 90, -500, -170], mecedora: [150, 640, 2.6, -70, 60, 120, -110], perchas: [-170, 1000, 2.0, -150, 40, 420, -150], pelea: [0, 440, 1.5, -80, 110, 40, -120] },
  sotano: { general: [0, 900, .95, -150, 80, -350, -170], escritorio: [80, 860, 2.4, -60, 90, 260, -110], escalera: [-380, 640, 1.2, -170, 60, -280, -150], estantes: [300, 1500, 1.3, -170, 30, 500, -160] },
  puente: { general: [0, 800, .55, -40, 120, -1300, -260], barranco: [0, 2600, .5, 360, -40, -700, -340], orilla: [1250, 820, 1.3, -100, 90, 0, -150], tablero: [0, 800, 1.6, -60, 110, 260, -120] },
  desierto: { general: [-260, 2600, .5, -100, 120, -400, -160], cerca: [600, 2600, .9, -80, 80, 400, -120] },
  almacen: { hombro: [150, 820, 3.2, -160, 20, 520, -150] },
};
function setPruebaSK(sitio, t, o = {}) {
  const E = SET_ENC_SK[sitio] || {}, pl = (o.plano && typeof o.plano === 'object') ? o.plano : E[o.plano] || Object.values(E)[0]; camSet(Array.isArray(pl) ? cEnc(...pl) : pl); fill('#000');
  const fn = { bosque: bosqueSetasSK, aldea: typeof aldeaSetasSK === 'function' ? aldeaSetasSK : null, casa: typeof casaMayorSK === 'function' ? casaMayorSK : null, tronco: typeof troncoHuecoSK === 'function' ? troncoHuecoSK : null,
    sotano: typeof sotanoContratosSK === 'function' ? sotanoContratosSK : null, puente: typeof puenteRaicesSK === 'function' ? puenteRaicesSK : null, desierto: typeof desiertoAsomaSK === 'function' ? desiertoAsomaSK : null }[sitio];
  if (!fn) return; const sk = o.ski || [];
  fn(put, t, { ...o, actores: sk.map(([x, z]) => [x, z, 140, 40]), items: (put_, tt, D) => { if (o.extra) o.extra(put_, tt, D);
    /* so.y = alto en cm sobre el suelo (positivo hacia arriba, como en skiSK) */
    for (const [x, z, so = {}] of sk) { const y = so.y ?? 0; if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { parches: ['pecho', 'brazo'], ...so, luz: D.luzSK(x, -y - 80, z) }); else put_(z, () => pxDraw('ski', { vista: 'tres4', anim: 'reposo', i: 0 }, x, y, z)); }
    for (const [x, z, so = {}] of o.brusca || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { anim: 'masticar', ...so, luz: D.luzSK(x, -(so.y ?? 0) - 50, z) }); } });
}
/* =====================================================================
   LAS CARGAS: se pinta todo en la carga del capítulo 2 (en otro capítulo, cada decorado se pinta la primera vez que se usa)
   ===================================================================== */
const SET_CARGA_SK = { on: false };
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Brotando las setas…', () => { if (typeof SKATE === 'undefined' && !SET_CARGA_SK.on) return; setBosquePintaSK(); }],
  ['Abriendo las puertas de la aldea…', () => { if (typeof SKATE === 'undefined' && !SET_CARGA_SK.on) return; setAldeaPintaSK(); }],
  ['Poniendo la mesa del té…', () => { if (typeof SKATE === 'undefined' && !SET_CARGA_SK.on) return; setCasaPintaSK(); setTroncoPintaSK(); setSotanoPintaSK(); }],
  ['Trenzando el puente de raíces…', () => { if (typeof SKATE === 'undefined' && !SET_CARGA_SK.on) return; setPuentePintaSK(); setDesiertoPintaSK(); }]);
for (const s in SET_ENC_SK) if (typeof DEC_ENC_SK !== 'undefined') DEC_ENC_SK[s] = { ...(DEC_ENC_SK[s] || {}), ...SET_ENC_SK[s] };

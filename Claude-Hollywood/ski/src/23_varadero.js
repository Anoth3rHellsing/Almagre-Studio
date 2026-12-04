/* =====================================================================
   LAS DESVENTURAS DE SKI · VARADERO, LA CALAVERA Y LA BARRIGA DE LA VIEJA (capítulo 3, agente E2)
   Mundos 2.5D del motor Escenarios pintados como pixel art, con el contrato y los ayudantes de 20_decorados.js y 21_setas.js
   (decPixSK, decRampaSK, decTexSK, decSprSK, decBillSK, decFondoSK, decParedSK, decCierreSK, decConItemsSK, setSalaSK…). Todo lo
   estático se pinta UNA vez (la primera vez que se usa, o en la carga del capítulo 3) y la luz del sol va HORNEADA en el suelo: las sombras
   de las costillas, de la calavera, de los toldos y de los puestos. Sin ctx.filter en los cuadros; todo es función de t.

   EL CONTRATO (el de siempre):
     camSet(cEnc(...VAR_ENC_SK.varadero.calle));          ← la escena pone la cámara ANTES
     const D = varaderoSK(put, t, o);                     ← pinta el fondo y mete sus piezas en la lista put_
     skiSK(put, t, x, z, { luz: D.luzSK(x, -80, z) });    ← la escena mete a los personajes
     flush(); D.fin();                                    ← fin(): luces (LGT/LGF), grado y postFx
   o, en una sola llamada:  varaderoSK(put, t, { ...o, items: (put_, t, D) => {...} })  (hace flush y fin ella sola).
   D = { fin(), luz(x, y, z) → {k, col}, luzSK(x, y, z) → {col, a, modo} | undefined (o.luz de skiSK/monstruoSK), ...sus sitios }.
   Opciones comunes: o.post (false), o.tono ([r,g,b]), o.grado (1: fuerza del grado de color), o.temblor ([[t, fuerza], …], tiembleSK),
   o.actores [[x, z, alto, ancho], …] (sombra de sol en el suelo, para quien no la trae).

   COORDENADAS (y hacia abajo, suelo = 0; 1 unidad = 1 cm; SKI mide ~122 hasta la cabeza). La cámara mira siempre hacia +z.
   · VARADERO_SK (varaderoSK): el esqueleto de la ballena está tendido a lo largo de z, con la CALAVERA delante (mirando a la duna, hacia −z) y
       las costillas detrás, como una nave de arcos. Suelo de arena y 0 en todas partes.
       - La calavera: la cara en z 0 (VARADERO_SK.CALAVERA {x 0, z 0, ancho 2800, alto 1900}); su puerta (la de la oficina de caravanas) en
         CALAVERA_PUERTA (0, −10), de 300 × 400; las cuencas de los ojos (ventanas) en x ±640, y −1080.
       - Las costillas: VARADERO_SK.COSTILLAS = [{z, k, A (medio ancho al pie), B (alto del arco)}, …], once arcos de z 1500 a 6300 (cada 480).
         El arco más grande mide 2100 × 1450; dentro hay sitio de sobra.
       - La calle del mercado: VARADERO_SK.CALLE {x0 −360, x1 360, z0 1300, z1 6500}: la gente va por ahí. Se entra por el hueco
         entre la calavera y el primer arco: la ENTRADA (−1500, 1150) (lado izquierdo de la calavera).
       - Los puestos: VARADERO_SK.PUESTOS (se llenan al pintar): {x, z, lado (−1 izq / 1 der), tipo, mostrador {x0,x1,z0,z1,y},
         vendedor [x, z] (detrás del mostrador: para un extra de K1), cliente [x, z] (delante, en la calle)}. Tipos: frutas, cantaros,
         telas, alfombras, especias, gotas (el del agua en frascos). VARADERO_SK.EXTRAS: sitios libres para extras [x, z, dir, papel].
       - El puesto de Tenazas (en el hueco entre los arcos 4 y 5, a la derecha): VARADERO_SK.TENAZAS = { x 420, z 3700 (donde va SU
         CONCHA-olla, que dibuja K1: es el puesto), mostrador {x0 150, x1 540, z0 3480, z1 3550, y −95} (de frente a la calle: SKI le
         habla por delante), cliente [−40, 3300] (SKI), toldo {x0 70, x1 660, z0 3440, z1 3880, y −300…−390} (rayado, con tres faroles),
         cartel «2ª MANO · 3ª MANO · 4ª PINZA» colgado del canto del toldo en (365, −300, 3438) }.
       - El cartel de la entrada «VARADERO · SE ACEPTAN GOTAS · NO SE FÍA»: VARADERO_SK.CARTEL {x −1850, z −350}: la tabla de y −348 a
         −530 sobre dos postes (en x −1850 ± 192); la tablilla «NO SE FÍA», torcida y colgada debajo, se mece de (−1850, −164 … −352).
       - La duna de delante (el plano general): VARADERO_SK.DUNA {z −3600}: la cresta en y 0 (la arena de delante es la misma); SKI y
         compañía, en (x −400…400, z −3400…−2800).
       Opciones: o.hora ('dia' | 'tarde': grado de oro y faroles más vivos), o.viento (1: toldos y banderines), o.faroles (0…1; de serie
       .55 de día, 1 de tarde), o.polvo (1: motas en los haces de sol), o.calima (1: el aire que tiembla en el horizonte).
       D: costillas, calle, puestos, tenazas, cartel, calavera, extras, faroles, sombraEn(x, z) → 0…1 (1 = a la sombra).
   · VAR_CALAVERA_SK (calaveraSK): la oficina de caravanas, dentro del cráneo (ver su cabecera, más abajo). Suelo y 0, x ±700, z 0…1800,
       techo −820. Las cuencas (ventanas) y la nariz (la puerta) en la pared del fondo; MOSTRADOR {x0 −140, x1 380, z0 870, z1 930, y −105},
       PATRONA (140, 1010), CLIENTE (SKI) (−120, 760), PLIEGO (−10, 720), BRUSCA (−330, 690); TABLON {x −560, z 1100, y −370…−70}.
       Son los sitios de respaldo de 50_mercado.js (MER_SK.CAL), para que sus planos valgan. o.vista 'fuera': el cráneo por fuera.
   · VAR_BARRIGA_SK (barrigaSK): dentro de la Vieja (ver su cabecera). Las medidas del respaldo de 60_ballena.js (BAL_SK.BA): x ±720,
       techo −900, z hasta 4200; CAMPANILLA (0, 2700) con la punta a y −240; JUGO los mismos charcos; EMPUNADURA (210, 1180); SKI (−160, 1250).
   ENCUADRES: VAR_ENC_SK[sitio][plano] = argumentos de cEnc (también copiados en DEC_ENC_SK):
     varadero: general (desde lo alto de la duna: la calavera y los arcos por encima), frente (la calavera de frente, desde la duna), lado
               (de tres cuartos, desde la izquierda), duna (más cerca, la ladera), cartel, entrada, calle, mercado (más ancho), puestos, tenazas,
               puesto (de frente al de Tenazas, más cerca), calavera (la cara de la calavera y su puerta), alto (picado sobre los toldos),
               contra (contrapicado de los arcos y los faroles)
     calavera: general, mostrador, tablon, ventanas, mapa (la pared izquierda), pizarra (la derecha), puerta
     barriga: general, oscuro, cosas, charco, empunadura, campanilla, fondo, suelo
   Prueba sin escenas: window.__prueba = t => varPruebaSK('varadero', t, { plano: 'calle' }); hoja: cap3/pruebas/varadero.js.
   LO QUE CUESTA: ver la tabla al final del informe de E2 y la de pruebas/varadero.js (ms por cuadro).
   ===================================================================== */
const VAR_SK = {};                                    /* lo pintado en la carga */
const PAL_VAR_SK = {
  hueso: [[64, 46, 40], [104, 80, 66], [150, 122, 96], [196, 170, 132], [228, 208, 170], [248, 236, 206], [255, 250, 234]],
  huesoS: [[44, 34, 46], [70, 56, 66], [104, 86, 90], [140, 118, 112]],            /* el hueso a la sombra (relleno del cielo, frío) */
  arena: [[140, 82, 44], [184, 118, 64], [214, 152, 90], [236, 184, 120], [248, 212, 156], [255, 234, 194]],
  arenaS: [[86, 58, 62], [114, 80, 78], [146, 106, 96], [172, 132, 114]],            /* la arena a la sombra (violeta cálido) */
  madera: [[50, 30, 22], [82, 52, 34], [118, 80, 50], [156, 112, 70], [194, 150, 100], [226, 190, 140]],
  barro: [[86, 50, 34], [126, 76, 48], [166, 108, 66], [200, 142, 92], [228, 178, 124]],
  cielo: [[64, 132, 188], [104, 164, 206], [150, 196, 222], [196, 222, 232], [232, 240, 236], [255, 250, 238]],
  cieloT: [[70, 60, 120], [140, 80, 120], [214, 110, 96], [246, 160, 90], [255, 206, 130], [255, 236, 190]],
  vidrio: [[20, 40, 110], [36, 80, 170], [70, 130, 220], [130, 190, 250], [210, 236, 255]],
};
/* las telas de los toldos: [claro, oscuro] (las rayas alternan) */
const VAR_TELAS_SK = [[[236, 164, 44], [252, 236, 200]], [[190, 52, 56], [246, 226, 196]], [[40, 160, 168], [240, 232, 210]], [[60, 74, 160], [238, 200, 90]],
  [[214, 92, 138], [250, 228, 220]], [[156, 186, 64], [244, 236, 200]], [[226, 110, 50], [92, 50, 90]], [[250, 216, 120], [196, 80, 50]]]
  .map(par => par.map(c => c.map((v, i) => Math.round(v * .8 + [206, 172, 130][i] * .2))));   /* tela vieja, con el sol de muchos años: algo apagada */
const VAR_SOL_SK = { dx: .5, dz: .22, col: [255, 244, 222] };   /* el sol: por cada cm que baja la luz, avanza .5 en x y .22 en z (viene de arriba a la izquierda, por detrás de la cámara) */
const VAR_AZUL_SK = [120, 180, 255];
/* texto en la letra pixel de la serie (pxText) con lo que le falta: «ª» (una a voladita con su raya) */
function varTextoSK(g, s, x, y, p, col) {
  if (typeof pxText !== 'function') return; let i0 = 0;
  for (let i = 0; i <= s.length; i++) { if (i < s.length && s[i] !== 'ª') continue; if (i > i0) pxText(g, s.slice(i0, i), x + i0 * 6 * p, y, p, col);
    if (i < s.length) { g.fillStyle = col; const X = x + i * 6 * p, Y = y + 2 * p, R = ['.XXX.', '....X', '.XXXX', 'X...X', '.XXXX', '.....', 'XXXXX'];
      R.forEach((row, j) => { for (let q = 0; q < 5; q++) if (row[q] === 'X') g.fillRect(Math.round(X + q * p), Math.round(Y + j * p), p, p); }); }
    i0 = i + 1; }
}
const varAnchoTextoSK = (s, p) => s.length * 6 * p - p;
/* un cuadrilátero 3D con textura (toldos, velas): p00 → p10 es u, p00 → p01 es v; se pinta en n tiras a lo largo de v, recortadas al
   cuadrilátero de verdad (como vplane en escorzo) */
function varQuadSK(T, p00, p10, p01, p11, n = 6, o = {}) {
  const zm = CAM.z + 14; if (Math.min(p00[2], p10[2], p01[2], p11[2]) < zm) return;
  const A = PJ(...p00), B = PJ(...p10), C = PJ(...p01), D_ = PJ(...p11);
  if (Math.max(A[0], B[0], C[0], D_[0]) < -SW / 2 || Math.min(A[0], B[0], C[0], D_[0]) > SW / 2 || Math.max(A[1], B[1], C[1], D_[1]) < -520 || Math.min(A[1], B[1], C[1], D_[1]) > 520) return;
  if (o.a !== undefined) ctx.globalAlpha = o.a; const e = 1 / U;
  for (let i = 0; i < n; i++) { const f0 = i / n, f1 = (i + 1) / n, L = f => [lerp(p00[0], p01[0], f), lerp(p00[1], p01[1], f), lerp(p00[2], p01[2], f)], R_ = f => [lerp(p10[0], p11[0], f), lerp(p10[1], p11[1], f), lerp(p10[2], p11[2], f)];
    const a = PJ(...L(f0)), b = PJ(...R_(f0)), c = PJ(...L(f1)), d = PJ(...R_(f1)), cx = (a[0] + b[0] + c[0] + d[0]) / 4, cy = (a[1] + b[1] + c[1] + d[1]) / 4, ex = p => { const l = Math.hypot(p[0] - cx, p[1] - cy) || 1; return [p[0] + (p[0] - cx) / l * e, p[1] + (p[1] - cy) / l * e]; };
    ctx.save(); ctx.beginPath(); [a, b, d, c].map(ex).forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.clip();
    texStrip(T, 0, 1, f0, f1, a, b, c, .8); ctx.restore(); }
  ctx.globalAlpha = 1;
}
/* un polígono 2D (px de pantalla del mundo) relleno: pts ya proyectados */
function varPoliSK(P, col) { if (P.length < 3) return; ctx.fillStyle = col; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); }
/* cuánto avanza una cosa de 0 a 1 entre t0 y t0 + d (suave) */
const varSegSK = (t, t0, d) => t0 == null ? 0 : sm(clamp((t - t0) / d));

/* =====================================================================
   EL CIELO DEL DESIERTO Y LAS DUNAS DEL FONDO (pintados una vez): de día, azul arriba y blanco de horno junto al horizonte, con velos de
   cirros; de tarde, oro y rosa. El telón: cuatro hileras de dunas con la cresta afilada (cara al sol clara, la otra en sombra), cada una
   más pálida por la calima, y un cerro de mesa muy lejos.
   ===================================================================== */
function varCieloPintaSK() {
  if (VAR_SK.cielo) return; const w = 480, h = 300;
  const pinta = (R, sol) => { const c = decPixSK(w, h, (x, y) => { const u = y / (h * .86), d = Math.hypot((x - sol[0]) / 1.4, y - sol[1]) / 260;
    return decRampaSK(R, .06 + .94 * Math.pow(clamp(u), 1.25) + N2(x * .03, y * .06) * .03 + Math.max(0, .35 - d) * .7, x, y); });
    /* cirros: velos largos y finos, más claros por abajo */
    const g = c.getContext('2d'), r = mulberry32(3301);
    for (let i = 0; i < 16; i++) { const cx = r() * w, cy = 20 + r() * 150, L = 60 + r() * 140, inc = (r() - .5) * .12;
      for (let k = 0; k < L; k++) { const x = Math.round(cx + k - L / 2), y = Math.round(cy + (k - L / 2) * inc + Math.sin(k * .05 + i) * 3), a = Math.sin(k / L * PI) * (.12 + r() * .1);
        if (x < 0 || x >= w) continue; g.fillStyle = `rgba(255,252,244,${a})`; g.fillRect(x, y, 1, 1); if (k % 3) g.fillRect(x, y + 1, 1, 1); } }
    return c; };
  VAR_SK.cielo = { dia: pinta(PAL_VAR_SK.cielo, [420, 40]), tarde: pinta(PAL_VAR_SK.cieloT, [60, 250]) };
}
function varCieloSK(t, o = {}) {
  varCieloPintaSK(); const C = VAR_SK.cielo, ta = o.hora === 'tarde' ? 1 : 0, hy = decHorSK(), sh = H * 1.3, top = hy - sh * .86, par = -CAM.x * .003 * U;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = cssc(ta ? PAL_VAR_SK.cieloT[0] : PAL_VAR_SK.cielo[0]); ctx.fillRect(0, 0, W, Math.max(0, top + 2)); ctx.drawImage(ta ? C.tarde : C.dia, -W * .05 + par, top, W * 1.1, sh);
  /* el resplandor de horno junto al horizonte (o el sol bajo de la tarde) */
  const g = ctx.createLinearGradient(0, hy - H * .25, 0, hy + 2); g.addColorStop(0, 'rgba(255,250,236,0)'); g.addColorStop(1, ta ? 'rgba(255,200,130,.55)' : 'rgba(255,252,240,.6)'); ctx.fillStyle = g; ctx.fillRect(0, hy - H * .25, W, H * .25 + 2);
  if (ta) { const sx = W * .12 + par * 2, sy = hy - H * .08, r = H * .05, gs = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 7); gs.addColorStop(0, 'rgba(255,250,220,1)'); gs.addColorStop(.14, 'rgba(255,230,160,.95)'); gs.addColorStop(.16, 'rgba(255,190,110,.5)'); gs.addColorStop(1, 'rgba(255,160,90,0)');
    ctx.fillStyle = gs; ctx.fillRect(sx - r * 7, sy - r * 7, r * 14, r * 14); }
  ctx.restore(); T0();
}
function varTelonPintaSK() {
  if (VAR_SK.telon) return; const w = 1200, h = 260, hr = 236, A = PAL_VAR_SK.arena;
  const capas = [[.86, 18, 60, 3.1, 0], [.66, 34, 110, 1.7, 1], [.44, 50, 170, 4.3, 2], [.22, 72, 260, 6.9, 3]].map(([f, alto, per, sem, i]) => ({ f, alto, per, sem, i }));
  const cresta = (L, x) => hr - L.alto * (.55 + .45 * Math.sin(x / L.per + L.sem) * Math.sin(x / (L.per * .41) + L.sem * 2)) - L.alto * .25 - FBM(x * .01 + L.sem, 1, 2) * L.alto * .25;
  const pinta = (haze, sombra, luz) => decPixSK(w, h, (x, y) => {
    /* el cerro de mesa, lejísimos */
    let col = null; const mx = Math.abs(x - 860), mt = hr - 46 + (mx > 70 ? (mx - 70) * 1.4 : 0) + N2(x * .1, 2) * 2; if (y >= mt && y < hr) col = mixc(mixc(sombra, luz, x < 860 ? .25 : .55), haze, .78);
    for (const L of capas) { const top = cresta(L, x); if (y < top) continue; const dd = cresta(L, x + 1) - top, cara = dd < 0 ? 1 : 0, prof = (y - top) / 40;
      let c = cara ? decRampaSK(A, .72 - prof * .3 + N2(x * .05, y * .1) * .06, x, y) : mixc(sombra, decRampaSK(A, .3, x, y), .35 + prof * .2);
      if (y - top < 1) c = mixc(c, luz, .4); col = mixc(c, haze, L.f * (1 - clamp((y - top) / 60) * .2)); }
    if (y >= hr) col = mixc(decRampaSK(A, .62, x, y), haze, .35);
    return col; });
  VAR_SK.telon = { dia: pinta([250, 236, 220], [150, 104, 110], [255, 232, 190]), tarde: pinta([255, 200, 150], [120, 70, 90], [255, 214, 150]), hr: hr / h };
}
function varTelonSK(t, o = {}) {
  varTelonPintaSK(); const T = VAR_SK.telon; decFondoSK(o.hora === 'tarde' ? T.tarde : T.dia, { hr: T.hr, span: 2.8, dist: 90000, relleno: o.hora === 'tarde' ? 'rgb(236,160,100)' : 'rgb(240,200,150)' });
}

/* =====================================================================
   LAS COSTILLAS: cada par es un arco en un plano z = cte (de frente a la cámara: un sprite es exacto) más su grosor (el intradós, que se ve
   desde dentro, y el trasdós, que se ve desde fuera, como tiras de polígonos sombreados por su normal). La vértebra en lo alto, y entre
   arco y arco más vértebras: la columna. Arco base (k = 1): pie en x ±1050, alto 1450, 4 cm por píxel. varArcoPtSK(s) es la línea media
   del lado derecho (s 0 = el pie, 1 = arriba, en x 0); varArcoGrSK(s) su grosor en el plano.
   ===================================================================== */
const VAR_ARCO_SK = { A: 1050, B: 1450, D: 56, CM: 4, HX: 1200, HY: 1820 };
function varArcoPtSK(s) { const th = (1 - s) * PI / 2; return [VAR_ARCO_SK.A * (Math.sin(th) + .14 * Math.sin(2 * th)), -VAR_ARCO_SK.B * Math.pow(Math.cos(th), .8)]; }
const varArcoGrSK = s => 72 - 30 * s + 22 * Math.exp(-s * 14);
function varArcoNSK(s) { const e = .002, a = varArcoPtSK(Math.max(0, s - e)), b = varArcoPtSK(Math.min(1, s + e)), tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1; return [-ty / l, tx / l]; }   /* la normal hacia fuera */
/* el borde de dentro y el de fuera (lado derecho; el izquierdo es el espejo), 26 puntos */
function varArcoBordesSK() {
  if (VAR_SK.bordes) return VAR_SK.bordes; const inn = [], out = [], nn = [];
  for (let i = 0; i <= 25; i++) { const s = Math.min(.985, i / 25), c = varArcoPtSK(s), n = varArcoNSK(s), w = varArcoGrSK(s) / 2; inn.push([c[0] - n[0] * w, c[1] - n[1] * w]); out.push([c[0] + n[0] * w, c[1] + n[1] * w]); nn.push(n); }
  return (VAR_SK.bordes = { inn, out, nn });
}
/* el hueso: v (0…1 de luz) con poros, vetas, grietas y la arena pegada abajo; Y = alto en cm (negativo hacia arriba) */
function varHuesoColSK(v, X, Y, px, py, sem, pal = PAL_VAR_SK.hueso) {
  v += N2(X * .012 + sem, Y * .03) * .1 + N2(X * .09, Y * .05 + sem) * .04; if (hsh(px * 1.3 + sem, py) < .03) v -= .14;
  let c = decRampaSK(pal, v, px, py); const ar = -Y < 150 + N2(X * .02, sem) * 70; if (ar) c = mixc(c, PAL_VAR_SK.arena[2], clamp((150 + N2(X * .02, sem) * 70 + Y) / 120) * .6);
  return c;
}
/* pinta un arco: variante 0 (entero), 1 (otro desgaste), 2 (la costilla izquierda rota a media altura). pal = rampa del hueso */
function varArcoPintaSK(vari, pal = PAL_VAR_SK.hueso, sem = 0, sinVert = false) {
  const Q = VAR_ARCO_SK, cm = Q.CM, w = Math.round(Q.HX * 2 / cm), h = Math.round(Q.HY / cm), N = w * h, S = new Float32Array(N).fill(-1), Aa = new Float32Array(N), Sd = new Int8Array(N), L = [-.47, -.88];
  for (const sg of [1, -1]) { const sMax = vari === 2 && sg < 0 ? .6 : .995;
    for (let s = 0; s <= sMax + .03; s += .0006) { const c = varArcoPtSK(Math.min(s, .995)), n = varArcoNSK(Math.min(s, .995)), w2 = (varArcoGrSK(s) + N2(s * 9 + sem, sg * 3 + vari) * 7) / 2;
      for (let a = -1; a <= 1; a += .04) { if (s > sMax + .03 * (.5 + .5 * Math.sin(a * 11 + sem))) continue; const X = sg * (c[0] + n[0] * a * w2), Y = c[1] + n[1] * a * w2, px = Math.round((X + Q.HX) / cm), py = Math.round((Y + Q.HY) / cm);
        if (px < 0 || py < 0 || px >= w || py >= h) continue; const k = py * w + px; S[k] = s; Aa[k] = a; Sd[k] = sg; } } }
  const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { const k = py * w + px, X = px * cm - Q.HX, Y = py * cm - Q.HY; let col = null;
    /* la vértebra de arriba: cuerpo, arco neural con su agujero, apófisis espinosa y transversas */
    const vb = sinVert ? null : varVertebraSK(X, Y + Q.B + 10); if (vb) col = decRampaSK(pal, vb.v + N2(X * .05, Y * .05) * .06, px, py);
    else if (S[k] >= 0) { const s = S[k], a = Aa[k], sg = Sd[k], n = varArcoNSK(Math.min(s, .995)), nx = n[0] * sg, ny = n[1];
      let v = .44 + .34 * (a * (nx * L[0] + ny * L[1]) * .8 + .3); if (Math.abs(a) > .84) v += a * (nx * L[0] + ny * L[1]) > 0 ? .12 : -.16;
      if (-Y < 260) v -= (1 - (-Y) / 260) * .2;
      if (Math.abs(N2(s * 55 + sg * 13 + sem, a * .9 + 3)) < .016 && Math.abs(a) < .8) v = .1;                           /* grietas */
      if (s > .97 && vari !== 2) v -= .1;
      if (vari === 2 && sg < 0 && s > .55) v -= .1;                                                                         /* el cabo roto, astillado */
      col = varHuesoColSK(v, X, Y, px, py, sem + sg * 5, pal); }
    if (!col) continue; const q = k * 4; d[q] = col[0]; d[q + 1] = col[1]; d[q + 2] = col[2]; d[q + 3] = 255; }
  varContornoSK(d, w, h);
  g.putImageData(im, 0, 0); return decSprSK(c, cm, .5);
}
/* la vértebra (cm relativos al centro del cuerpo): {v} o null */
function varVertebraSK(X, Y) {
  const L = [-.47, -.88];
  { const u = X / 125, v = Y / 88, r = u * u + v * v; if (r < 1) { const z = Math.sqrt(1 - r); return { v: .38 + .4 * (u * L[0] * .7 + v * L[1] * .7 + z * .35) }; } }
  { const u = X / 78, v = (Y + 92) / 60, r = u * u + v * v, ui = X / 34, vi = (Y + 96) / 28; if (r < 1 && ui * ui + vi * vi > 1) return { v: .5 + .3 * (u * L[0] + v * L[1]) * .6 - (vi < 0 ? .05 : 0) }; }
  { const lean = (-140 - Y) * .1, wd = 30 - (-140 - Y) * .07; if (Y < -130 && Y > -360 && Math.abs(X - lean) < wd) { const u = (X - lean) / wd; return { v: .5 - u * .22 + (Y < -340 ? .1 : 0) }; } }
  { const ww = 20 - Math.abs(X) * .035; if (Math.abs(Y + 8) < ww && Math.abs(X) < 250 && Math.abs(X) > 100) return { v: .52 - (Y + 8) / ww * .2 }; }
  return null;
}
/* el contorno de píxel: un borde oscuro donde lo opaco toca lo transparente por abajo o por la derecha (lado de la sombra), claro arriba a la izquierda */
function varContornoSK(d, w, h, osc = [44, 30, 30], cla = null) {
  const op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0, M = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!op(x, y)) continue; if (!op(x + 1, y) || !op(x, y + 1)) M[y * w + x] = 1; else if (cla && (!op(x - 1, y) || !op(x, y - 1))) M[y * w + x] = 2; }
  for (let i = 0; i < M.length; i++) { if (!M[i]) continue; const q = i * 4, c = M[i] === 1 ? osc : cla; d[q] = lerp(d[q], c[0], .7); d[q + 1] = lerp(d[q + 1], c[1], .7); d[q + 2] = lerp(d[q + 2], c[2], .7); }
}
/* una vértebra suelta (la columna entre arcos y las de la cola) */
function varVertebraPintaSK(pal = PAL_VAR_SK.hueso, sem = 0) {
  const cm = 4, w = 130, h = 118, c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { const X = px * cm - w * cm / 2, Y = py * cm - (h * cm - 100), vb = varVertebraSK(X * 1.0, Y); if (!vb) continue;
    const col = varHuesoColSK(vb.v, X, -500, px, py, sem, pal), q = (py * w + px) * 4; d[q] = col[0]; d[q + 1] = col[1]; d[q + 2] = col[2]; d[q + 3] = 255; }
  varContornoSK(d, w, h); g.putImageData(im, 0, 0); const S = decSprSK(c, cm, .5); S.box = [S.box[0], S.box[1] + 100, S.box[2], S.box[3] + 100]; return S;   /* el origen, en el centro del cuerpo */
}
/* la duna pequeña que se amontona al pie de un hueso (o contra un puesto) */
function varMontonPintaSK(sem) {
  const cm = 4, w = 110, h = 26, A = PAL_VAR_SK.arena;
  return decSprSK(decPixSK(w, h, (x, y) => { const u = (x - w / 2) / (w / 2), top = h * (1 - Math.pow(1 - Math.abs(u) ** 1.6, 1.4)) * .9 + N2(x * .08, sem) * 3; if (y < top || Math.abs(u) > 1) return null;
    const lado = u < 0 ? .12 : -.08; return decRampaSK(A, .6 + lado - (y - top) / h * .25 + (y - top < 1 ? .15 : 0) + N2(x * .3, y * .3) * .05, x, y); }), cm, .5);
}
/* un arco en el mundo: k (escala), fl (espejo), S (sprite), pal (rampa para el grosor); dibuja el grosor y el sprite. Devuelve false si no se ve */
function varArcoSK(S, z, k, fl, o = {}) {
  if (z - CAM.z < 30) return false; const B = varArcoBordesSK(), D = VAR_ARCO_SK.D * k, pal = o.pal || PAL_VAR_SK.hueso, sx = o.sx ?? 1, L = [-.47, -.88], kx = k * sx;
  const P = PJ(0, 0, z), sc = PS(z); if (P[0] + 1200 * kx * sc < -SW / 2 || P[0] - 1200 * kx * sc > SW / 2) return false;
  /* el grosor: tiras entre el borde de delante (z) y el de detrás (z + D), en cuatro tonos por la luz */
  const bins = [new Path2D(), new Path2D(), new Path2D(), new Path2D()], bins2 = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
  for (const sg of [1, -1]) for (const [E, sgn, bb] of [[B.inn, -1, bins], [B.out, 1, bins2]]) { const sMax = o.rota && sg < 0 ? 15 : 25;
    for (let i = 0; i < sMax; i++) { const a = E[i], b = E[i + 1], n = B.nn[i], lit = clamp((sg * n[0] * sgn * L[0] + n[1] * sgn * L[1]) * 1.1), bin = Math.min(3, Math.floor(lit * 4));
      const p0 = PJ(sg * a[0] * kx, a[1] * k, z), p1 = PJ(sg * b[0] * kx, b[1] * k, z), p2 = PJ(sg * b[0] * kx, b[1] * k, z + D), p3 = PJ(sg * a[0] * kx, a[1] * k, z + D), Pp = bb[bin];
      Pp.moveTo(p0[0], p0[1]); Pp.lineTo(p1[0], p1[1]); Pp.lineTo(p2[0], p2[1]); Pp.lineTo(p3[0], p3[1]); Pp.closePath(); } }
  const tonos = [.18, .3, .48, .66]; for (let i = 0; i < 4; i++) { ctx.fillStyle = cssc(decRampaSK(pal, tonos[i], 0, 0)); ctx.fill(bins[i]); ctx.fill(bins2[i]); }
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(P[0], 0); ctx.scale(fl ? -1 : 1, 1); ctx.translate(-P[0], 0); bill(S, 0, 0, z, { k, sx: sx !== 1 ? sx : undefined }); ctx.restore();   /* sx ensancha (la barriga, cuando aprieta) */
  return true;
}

/* =====================================================================
   1 · VARADERO: el sitio (todo lo que la escena y K1 necesitan saber está aquí; ver la cabecera)
   ===================================================================== */
const VARADERO_SK = {
  CALAVERA: { x: 0, z: 0, ancho: 2800, alto: 1900, prof: 1100 }, CALAVERA_PUERTA: [0, -10], CALAVERA_OJOS: [[-640, -1080], [640, -1080]],
  COSTILLAS: [.86, .93, .98, 1, 1, .98, .95, .9, .84, .77, .7].map((k, i) => ({ i, z: 1500 + i * 480, k, A: Math.round(VAR_ARCO_SK.A * k), B: Math.round(VAR_ARCO_SK.B * k), vari: i === 8 ? 2 : i % 3 === 1 ? 1 : 0, fl: i % 2 === 1 })),
  CALLE: { x0: -360, x1: 360, z0: 1300, z1: 6500 }, ENTRADA: [-1500, 1150], CARTEL: { x: -1850, z: -350, y0: -166, y1: -348, tablilla: [-1850, -164, -352] }, DUNA: { z: -3600 },
  TENAZAS: { x: 420, z: 3700, mostrador: { x0: 150, x1: 540, z0: 3480, z1: 3550, y: -95 }, cliente: [-40, 3300], toldo: { x0: 70, x1: 660, z0: 3440, z1: 3880, y0: -300, y1: -390 }, cartel: [365, -300, 3438] },
  PUESTOS: [], EXTRAS: [], FAROLES: [], VELAS: [], TOLDOS: [], CORTINAS: [],
};
/* los puestos, los toldos, las cortinas del fondo, las velas sobre la calle y los faroles (sembrados, siempre iguales) */
function varAldeaListaSK() {
  const Q = VARADERO_SK; if (Q.PUESTOS.length) return; const C = Q.COSTILLAS, r = mulberry32(3401), tipos = ['frutas', 'cantaros', 'telas', 'alfombras', 'especias', 'gotas', 'frutas', 'cantaros', 'telas', 'especias'];
  for (let i = 0; i < C.length - 1; i++) for (const lado of [-1, 1]) { const za = C[i].z + VAR_ARCO_SK.D * C[i].k, zb = C[i + 1].z, Am = Math.min(C[i].A, C[i + 1].A), tela = (i * 2 + (lado > 0 ? 1 : 0)) * 3 % VAR_TELAS_SK.length;
    const tenazas = i === 4 && lado > 0, vacio = (i === 0 && lado < 0) || (i === 9 && lado > 0) || (i === 6 && lado < 0);
    Q.TOLDOS.push({ x0: lado * Am * .9, x1: lado * 400, z0: za, z1: zb, y0: -400 - (i % 3) * 14, y1: -300 + (i % 2) * 8, tela, lado, i, sinPalos: tenazas, sinPaloZ1: i === 3 && lado > 0 });
    if (i % 3 !== 2 || lado < 0) Q.CORTINAS.push({ x: lado * Am * .88, z0: za + 10, z1: zb - 10, y0: -400 - (i % 3) * 14, tela: (tela + 3) % VAR_TELAS_SK.length, lado, alfombra: i % 4 === 1 });
    if (tenazas || vacio) { if (vacio) Q.EXTRAS.push([lado * 560, (za + zb) / 2, -lado, 'curioso']); continue; }
    const tipo = tipos[(i * 2 + (lado > 0 ? 3 : 0)) % tipos.length], m = { x0: lado > 0 ? 430 : -650, x1: lado > 0 ? 650 : -430, z0: za + 70, z1: zb - 60, y: -92 };
    Q.PUESTOS.push({ x: lado * 540, z: (za + zb) / 2, lado, tipo, mostrador: m, vendedor: [lado * 760, (za + zb) / 2 + 20], cliente: [lado * 300, (za + zb) / 2 - 40], tela, i, sem: r() * 99 }); }
  /* los extras de la calle: los que pasean (por el centro) y los que miran los puestos */
  for (let i = 0; i < 9; i++) Q.EXTRAS.push([(r() - .5) * 500, 1700 + i * 520 + r() * 200, r() < .5 ? -1 : 1, 'paseante']);
  /* las velas de tela sobre la calle (de un arco al siguiente, muy altas): dan la sombra fresca y la luz de color */
  for (const i of [1, 3, 5, 7]) Q.VELAS.push({ z0: C[i].z + 70, z1: C[i + 1].z - 10, x0: -C[i].A * .62, x1: C[i].A * .62, y: -C[i].B * .62, comba: 70, tela: (i * 5 + 2) % VAR_TELAS_SK.length });
  /* los faroles de vidrio azul: dos por arco, colgados de una cadena; uno a cada lado de la puerta de la calavera; tres en el toldo de Tenazas */
  for (const c of C) for (const sg of [-1, 1]) { if ((c.i + (sg > 0 ? 1 : 0)) % 2 && c.i > 1) continue; const yb = -c.B * .5, xa = sg * c.A * .68; Q.FAROLES.push({ x: xa, y: yb, z: c.z + 20, y0: yb - 160, i: Q.FAROLES.length }); }
  Q.FAROLES.push({ x: -260, y: -330, z: -14, y0: -420, i: Q.FAROLES.length }, { x: 260, y: -330, z: -14, y0: -420, i: Q.FAROLES.length + 1 });
  const T = Q.TENAZAS.toldo; for (const x of [T.x0 + 40, (T.x0 + T.x1) / 2, T.x1 - 40]) Q.FAROLES.push({ x, y: T.y0 + 76, z: T.z0 + 6, y0: T.y0 + 6, i: Q.FAROLES.length, chico: 1 });
}

/* =====================================================================
   LA CALAVERA (de frente, 5 cm por píxel; la cara en z 0): bóveda ancha, las cuencas de los ojos con su marco de madera (ventanas de la
   oficina), los arbotantes de la mandíbula hasta la arena, el morro en medio con la puerta y el rótulo CARAVANAS, la gota azul pintada en la
   frente, tablones clavados en las grietas, una escalera de mano, un balcón, el tubo de la estufa y la veleta.
   ===================================================================== */
function varCalaveraPintaSK() {
  if (VAR_SK.calavera) return VAR_SK.calavera; const cm = 5, w = 600, h = 400, X0 = -1500, Y0 = -2000, H_ = PAL_VAR_SK.hueso, M = PAL_VAR_SK.madera, L = [-.5, -.86], OJ = VARADERO_SK.CALAVERA_OJOS;
  const c = decPixSK(w, h, (px, py) => { const X = px * cm + X0, Y = py * cm + Y0, ax = Math.abs(X), sx = Math.sign(X) || 1;
    /* la puerta: arco de madera, tachuelas, un ventanuco */
    if (ax < 150 && Y > -400 && (Y > -250 || Math.hypot(X, Y + 250) < 150)) { const marco = ax > 136 || (Y < -250 && Math.hypot(X, Y + 250) > 136);
      if (marco) return decRampaSK(M, .22, px, py); const tb = Math.floor((X + 150) / 30), e = ((X + 150) % 30); if (Math.hypot(X - 70, Y + 160) < 7) return [210, 170, 80];
      if (Math.abs(X) < 34 && Y > -320 && Y < -260) return Math.abs(X) < 3 || Math.abs(Y + 290) < 3 ? decRampaSK(M, .3, px, py) : [44, 30, 30];
      if ((Y + 360) % 90 < 8 && (X + 150) % 30 > 12 && (X + 150) % 30 < 18) return [70, 60, 56];
      return decRampaSK(M, (e < 4 ? .2 : .5 + hsh(tb, 3) * .15) + N2(X * .02, Y * .006 + tb) * .1 - (Y > -40 ? .1 : 0), px, py); }
    /* las cuencas: ventanas con marco de madera, cruz, y dentro la oficina en penumbra (estantes, un farol azul) */
    for (const [ox, oy] of OJ) { const dx = X - ox, dy = Y - oy, e = Math.hypot(dx / 250, dy / 200);
      if (e < 1.02) { if (e > .9 || Math.abs(dx) < 9 || Math.abs(dy) < 9) return decRampaSK(M, .35 + (dy < 0 ? .12 : -.05) + (e > .96 ? -.15 : 0), px, py);
        const fondo = mixc([34, 24, 28], [70, 46, 40], clamp(.5 - dy / 400)); if (Math.abs(dy - 60) < 6 || Math.abs(dy + 50) < 5) return [80, 54, 40];
        if (dy > -50 && dy < 60 && hsh(Math.floor(dx / 14), Math.floor(dy / 20) + ox) < .4) return decRampaSK([[110, 60, 40], [150, 96, 60], [190, 140, 90]], hsh(Math.floor(dx / 14), 2), px, py);
        if (Math.hypot(dx - sx * 90, dy + 110) < 16) return mixc(PAL_VAR_SK.vidrio[3], [255, 255, 255], .3);
        return fondo; }
      if (e < 1.32) { const lit = -(dx / 250 * L[0] + dy / 200 * L[1]); return varHuesoColSK(.5 - lit * .3 + (dy < -120 ? .1 : 0), X, Y, px, py, 11); } }
    /* la bóveda (con la cresta del occipital) */
    let parte = null, v = .5;
    { const u = X / 1120, q = (Y + 1170) / 720, r = u * u + q * q; if (r < 1 && Y < -640) { const z = Math.sqrt(1 - r); parte = 'boveda'; v = .42 + .4 * (u * L[0] * .8 + q * L[1] * .8 + z * .3); if (Y < -1700 && ax < 60) v += .1; } }
    /* la placa de la cara (de la bóveda al morro y a los arbotantes) */
    if (!parte && Y >= -900 && Y < -600 && ax < 1060 - (Y + 900) * .3) { parte = 'cara'; v = .5 - X / 4000 + (Y > -660 ? -.12 : 0); }
    /* el morro: una columna ancha que baja hasta la arena, redonda (luz por la izquierda) */
    const mw = 470 + (Y + 900) * .11; if (Y > -940 && ax < mw) { const u = X / mw; parte = 'morro'; v = .5 - u * .3 + Math.sqrt(Math.max(0, 1 - u * u)) * .14 - (Y > -120 ? .1 : 0); }
    /* los arbotantes (la mandíbula de arriba) hasta la arena */
    { const tt = (Y + 840) / 840; if (tt >= 0 && tt <= 1.02) { const cx = 960 + 470 * Math.pow(tt, 1.5), wd = 150 - 50 * tt, u = (ax - cx) / (wd / 2); if (Math.abs(u) < 1) { parte = 'arbo'; v = .5 - sx * u * .24 + (tt < .1 ? .1 : 0); } } }
    if (!parte) {
      /* entre el morro y los arbotantes: la sombra de dentro, con cajas y cántaros guardados */
      if (Y > -660 && ax > mw - 4 && ax < 1300 && Y > -840 + (ax > 960 ? (ax - 960) * 1.6 : 0) - 100) { if (Y > -180 && hsh(Math.floor(X / 60), 7) < .6) { const k = Math.floor(X / 60); if (Y > -60 - hsh(k, 8) * 140) return decRampaSK([[40, 26, 24], [70, 44, 34], [104, 66, 44]], .3 + hsh(k, 9) * .4 + (X % 60 < 6 ? -.2 : 0), px, py); }
        /* una balda con tarros y odres, redes colgadas; abajo, la luz de la arena que rebota dentro */
        if (Y > -336 && Y < -326) return decRampaSK(PAL_VAR_SK.madera, Y > -330 ? .55 : .3, px, py);
        if (Y >= -400 && Y < -336) { const k = Math.floor(X / 44), w = 12 + hsh(k, 4) * 6, h = 30 + hsh(k, 5) * 30; if (Math.abs(((X % 44) + 44) % 44 - 22) < w && Y > -336 - h) return mixc([[150, 90, 60], [70, 110, 160], [190, 160, 110], [120, 80, 60]][((k % 4) + 4) % 4], [0, 0, 0], .35 + (((X % 44) + 44) % 44 > 26 ? .15 : 0)); }
        if (Y < -420 && Y > -600 && (Math.abs(Math.sin((X + Y) * .12)) < .08 || Math.abs(Math.sin((X - Y) * .12)) < .08) && Math.sin(X * .004) > 0) return [96, 70, 50];
        const fb = clamp((Y + 660) / 660); return mixc(mixc([34, 22, 24], [132, 88, 58], Math.pow(fb, 1.6) * .85), [0, 0, 0], N2(X * .02, Y * .02) * .2); }
      return null; }
    /* la gota azul pintada en la frente (desconchada) y los tablones de las grietas */
    { const dx = X, dy = Y + 1480, r = Math.hypot(dx, dy + 30); if ((r < 92 && dy > -50) || (dy <= -50 && dy > -200 && ax < (dy + 200) * .62)) { if (N2(X * .03, Y * .03) > -.25) return mixc(dx < -30 && dy > -40 && dy < 20 ? [200, 230, 255] : [60, 120, 200], decRampaSK(H_, v, px, py), .25); } }
    for (const [tx, ty, tw, th, ang] of [[-520, -1560, 220, 46, -.18], [380, -1380, 170, 40, .12], [-860, -760, 140, 40, .3]]) { const ux = (X - tx) * Math.cos(ang) + (Y - ty) * Math.sin(ang), uy = -(X - tx) * Math.sin(ang) + (Y - ty) * Math.cos(ang);
      if (Math.abs(ux) < tw / 2 && Math.abs(uy) < th / 2) { if (Math.abs(Math.abs(ux) - tw / 2 + 14) < 5 && Math.abs(uy) < 5) return [60, 54, 50]; const tb = Math.floor((uy + th / 2) / 20); return decRampaSK(M, .45 + hsh(tb, tx) * .15 - ((uy + th / 2) % 20 < 3 ? .2 : 0) - (uy > th / 2 - 5 ? .15 : 0), px, py); } }
    /* grietas */
    if (Math.abs(N2(X * .006 + 7, Y * .004)) < .012 && (parte === 'boveda' || parte === 'morro')) v = .12;
    return varHuesoColSK(v, X, Y, px, py, 13); });
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  /* la escalera de mano hasta el ojo izquierdo y el balcón de tablas bajo el derecho */
  const P = (X, Y) => [Math.round((X - X0) / cm), Math.round((Y - Y0) / cm)];
  { const [a0, b0] = P(-1080, 0), [a1, b1] = P(-860, -900); for (const dx of [0, 14]) { g.fillStyle = cssc(M[2]); for (let i = 0; i <= 60; i++) { const f = i / 60; g.fillRect(Math.round(lerp(a0, a1, f)) + dx, Math.round(lerp(b0, b1, f)), 2, 2); } }
    for (let k = 1; k < 12; k++) { const f = k / 12, x = Math.round(lerp(a0, a1, f)), y = Math.round(lerp(b0, b1, f)); g.fillStyle = cssc(M[3]); g.fillRect(x, y, 15, 2); g.fillStyle = cssc(M[1]); g.fillRect(x, y + 2, 15, 1); } }
  { const [bx, by] = P(470, -890); g.fillStyle = cssc(M[3]); g.fillRect(bx, by, 72, 4); g.fillStyle = cssc(M[1]); g.fillRect(bx, by + 4, 72, 2); for (let k = 0; k < 7; k++) { g.fillStyle = cssc(M[2]); g.fillRect(bx + 2 + k * 11, by - 14, 2, 14); } g.fillStyle = cssc(M[3]); g.fillRect(bx, by - 16, 72, 2);
    for (const k of [0, 1]) { g.fillStyle = cssc(M[1]); for (let i = 0; i < 18; i++) g.fillRect(bx + 4 + k * 60 - Math.round(i * .4 * (k ? -1 : 1)), by + 6 + i, 2, 1); }
    /* una maceta de cactus y una sábana tendida */
    g.fillStyle = 'rgb(170,90,60)'; g.fillRect(bx + 56, by - 8, 8, 8); g.fillStyle = 'rgb(70,130,70)'; g.fillRect(bx + 58, by - 18, 4, 10); g.fillRect(bx + 55, by - 15, 3, 2); g.fillRect(bx + 63, by - 16, 2, 3); }
  /* el rótulo CARAVANAS sobre la puerta */
  { const [rx, ry] = P(-170, -520); g.fillStyle = cssc(M[1]); g.fillRect(rx - 1, ry - 1, 70, 17); g.fillStyle = cssc(M[3]); g.fillRect(rx, ry, 68, 15); g.fillStyle = cssc(M[4]); g.fillRect(rx, ry, 68, 1);
    varTextoSK(g, 'CARAVANAS', rx + 7, ry + 1, 1, 'rgb(60,36,24)'); for (const [x, y] of [[2, 2], [65, 2], [2, 12], [65, 12]]) { g.fillStyle = 'rgb(90,80,74)'; g.fillRect(rx + x, ry + y, 1, 1); } }
  /* el tubo de la estufa (sale del orificio nasal derecho) */
  { const [tx, ty] = P(250, -880); g.fillStyle = 'rgb(60,56,58)'; g.fillRect(tx, ty - 34, 6, 36); g.fillStyle = 'rgb(110,104,100)'; g.fillRect(tx + 1, ty - 34, 1, 36); g.fillStyle = 'rgb(40,36,40)'; g.fillRect(tx - 2, ty - 37, 10, 4); }
  const d = g.getImageData(0, 0, w, h); varContornoSK(d.data, w, h, [50, 34, 34]); g.putImageData(d, 0, 0);
  return (VAR_SK.calavera = { S: decSprSK(c, cm, .5), c, cm, X0, Y0, w, h, alfa: varAlfaSK(c), chimenea: [262, -1060, -8] });
}
/* la máscara de un lienzo (para las sombras horneadas): Uint8Array con 1 donde es opaco */
function varAlfaSK(c) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, M = new Uint8Array(c.width * c.height); for (let i = 0; i < M.length; i++) M[i] = d[i * 4 + 3] > 0 ? 1 : 0; return { M, w: c.width, h: c.height }; }

/* =====================================================================
   LAS PIEZAS DE VARADERO (pintadas una vez): el farol de vidrio azul, los mostradores (frente de tela y tablero), lo que se vende (frutas
   raras, cántaros, rollos de tela, alfombras, sacos de especias, frascos de gotas), el cartel de la entrada, el de Tenazas, los postes.
   ===================================================================== */
function varFarolPintaSK(chico) {
  /* 1,5 cm por píxel; 22 × 40: argolla, sombrerete de latón, cuatro paneles de vidrio azul con su emplomado y la llamita dentro */
  const k = chico ? .75 : 1, w = 22, h = 40, c = mk(w, h), g = c.getContext('2d'), F = (x, y, ww, hh, col) => { g.fillStyle = cssc(col); g.fillRect(x, y, ww, hh); }, Lt = [[70, 50, 30], [130, 96, 50], [190, 150, 80], [236, 206, 130]];
  F(9, 0, 4, 1, Lt[1]); F(8, 1, 1, 3, Lt[1]); F(13, 1, 1, 3, Lt[1]); F(9, 4, 4, 1, Lt[1]);
  for (let y = 5; y < 11; y++) { const ww = 4 + (y - 5) * 2; F(11 - ww / 2, y, ww, 1, Lt[y < 8 ? 3 : 2]); } F(3, 11, 16, 2, Lt[1]);
  for (let y = 13; y < 33; y++) for (let x = 4; x < 18; x++) { const marco = x === 4 || x === 17 || x === 11 || y === 13 || y === 32 || y === 22; if (marco) { F(x, y, 1, 1, Lt[x === 4 ? 2 : 1]); continue; }
    const u = (x - 4) / 13, v = (y - 13) / 19; F(x, y, 1, 1, decRampaSK(PAL_VAR_SK.vidrio, .55 + (u < .35 ? .25 : -.1) - Math.abs(v - .5) * .4 + (x === 6 && y < 28 ? .35 : 0), x, y)); }
  F(3, 33, 16, 2, Lt[1]); F(6, 35, 10, 2, Lt[2]); F(9, 37, 4, 3, Lt[1]);
  const S = decSprSK(c, 1.5 * k, .5); S.box = [S.box[0], 0, S.box[2], h * 1.5 * k]; return S;   /* cuelga de su argolla: el origen, arriba */
}
/* un lienzo de tela rayada (toldos, velas): u = a lo ancho (las rayas), v = a lo largo; con el canto festoneado abajo si fest */
function varTelaPintaSK(tela, w, h, o = {}) {
  const [A, B] = VAR_TELAS_SK[tela], rw = o.raya ?? 6;
  return decPixSK(w, h, (x, y) => { const fe = o.fest ? (y > h - 6 && Math.hypot(((x % 10) - 5) / 5, (y - (h - 6)) / 6) > 1) : false; if (fe) return null;
    const ray = Math.floor((x + (o.off || 0)) / rw) % 2, v = .5 + N2(x * .1, y * .05) * .08 + Math.sin(y * .25 + x * .02) * .04 - (y > h - 8 ? .1 : 0);
    let c = mixc(ray ? B : A, [0, 0, 0], .15 - v * .3); if (hsh(x, y) < .015) c = mixc(c, [255, 255, 255], .2); if (o.fest && y >= h - 8 && y < h - 6) c = mixc(c, [40, 20, 20], .3);
    return c; });
}
/* las piezas: mostradores (textura de su frente de tela y de su tablero), mercancías y carteles */
function varPiezasPintaSK() {
  if (VAR_SK.piezas) return VAR_SK.piezas; const M = PAL_VAR_SK.madera, r = mulberry32(3501);
  /* el frente del mostrador: tablas con un faldón de tela rayada colgado (2 cm por píxel) */
  const frente = VAR_TELAS_SK.map((_, i) => decTexSK(decPixSK(110, 46, (x, y) => { const [A, B] = VAR_TELAS_SK[i]; if (y < 5) return decRampaSK(M, y < 2 ? .75 : .4, x, y);
    const fest = y > 30 && Math.hypot(((x % 12) - 6) / 6, (y - 30) / 10) > 1.05; if (fest || y > 40) return decRampaSK(M, .35 + hsh(Math.floor(x / 9), 3) * .15 - (x % 9 === 0 ? .2 : 0), x, y);
    const ray = Math.floor(x / 6) % 2; return mixc(ray ? B : A, [0, 0, 0], .12 + (y > 26 ? .1 : 0) - Math.sin(x * .5) * .05); }), 2));
  const tablero = decTexSK(decPixSK(110, 60, (x, y) => decRampaSK(M, .5 + hsh(Math.floor(y / 6), 5) * .15 - (y % 6 === 0 ? .25 : 0) + N2(x * .1, y * .3) * .08, x, y)), 2);
  /* las mercancías (2 cm por píxel, de pie en el tablero) */
  const S = (c, cm = 2) => decSprSK(c, cm, .5);
  const fruta = (pal, R, n, sem) => S(decPiezaSK(60, 34, (g, w, h, F) => { const rr = mulberry32(sem); F(4, h - 6, 52, 6, decRampaSK(M, .55, 0, 0)); F(4, h - 6, 52, 1, decRampaSK(M, .8, 0, 0));
    for (let i = 0; i < n; i++) { const cx = 10 + rr() * 40, cy = h - 8 - (i > n * .6 ? R * 1.4 : 0) - rr() * 3; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y) / R; if (d > 1) continue; F(cx + x, cy + y, 1, 1, decRampaSK(pal, .65 - x / R * .25 - y / R * .25 + (d > .85 ? -.15 : 0), x, y)); }
      F(cx - 1, cy - R - 1, 2, 2, [70, 110, 50]); } }));
  const frutas = [fruta([[90, 20, 50], [150, 40, 90], [200, 80, 140], [240, 150, 190]], 4, 14, 1), fruta([[120, 80, 10], [190, 140, 30], [240, 200, 70], [255, 236, 150]], 3, 18, 2), fruta([[40, 70, 30], [70, 120, 50], [120, 170, 80], [190, 220, 130]], 5, 10, 3), fruta([[110, 40, 20], [180, 80, 40], [230, 130, 60], [255, 190, 120]], 4, 13, 4)];
  const cantaro = (sem, alto) => S(decPiezaSK(26, 44, (g, w, h, F) => { const B_ = PAL_VAR_SK.barro, hh = alto;
    for (let y = 0; y < hh; y++) { const v = y / hh, rr = v < .12 ? 4 : v < .22 ? 4 + (v - .12) * 40 : 8 + Math.sin((v - .22) / .78 * PI) * 3.5; for (let x = -Math.round(rr); x < rr; x++) F(13 + x, h - hh + y, 1, 1, decRampaSK(B_, .55 - x / rr * .3 + (v < .12 ? .1 : 0) + (Math.abs(v - .5) < .03 ? -.2 : 0), x, y)); }
    if (sem % 2) F(13 - 6, h - hh * .55, 12, 2, [60, 120, 170]); }), 2.4);
  const rollo = (tela) => S(decPiezaSK(30, 40, (g, w, h, F) => { const [A, B] = VAR_TELAS_SK[tela]; for (let y = 0; y < 36; y++) for (let x = 0; x < 14; x++) F(8 + x, 4 + y, 1, 1, mixc(Math.floor(y / 4) % 2 ? A : B, [0, 0, 0], .1 + (x > 10 ? .2 : x < 3 ? -.05 : 0))); F(8, 2, 14, 3, mixc(A, [255, 255, 255], .2)); }));
  const saco = (col) => S(decPiezaSK(26, 26, (g, w, h, F) => { for (let y = 0; y < 18; y++) { const rr = 9 + Math.sin(y / 18 * PI) * 2; for (let x = -rr; x < rr; x++) F(13 + x, 8 + y, 1, 1, decRampaSK([[110, 80, 50], [160, 120, 80], [200, 166, 116]], .5 - x / 20, x, y)); }
    for (let y = 0; y < 6; y++) for (let x = -8 + y; x < 8 - y; x++) F(13 + x, 9 - y, 1, 1, decRampaSK(col, .5 - x / 12 + y * .05, x, y)); }));
  const especias = [saco([[120, 30, 10], [190, 60, 20], [236, 110, 40]]), saco([[150, 110, 10], [220, 180, 30], [250, 220, 90]]), saco([[60, 80, 30], [100, 130, 50], [150, 170, 80]]), saco([[90, 40, 60], [140, 70, 100], [190, 120, 150]])];
  const gotas = S(decPiezaSK(64, 30, (g, w, h, F) => { F(2, h - 5, 60, 5, decRampaSK(M, .5, 0, 0)); for (let k = 0; k < 3; k++) for (let i = 0; i < 9 - k * 2; i++) { const x = 6 + k * 3 + i * 6, y = h - 13 - k * 7; F(x, y, 5, 8, [150, 200, 230]); F(x + 1, y + 2, 3, 5, decRampaSK(PAL_VAR_SK.vidrio, .65, i, k)); F(x + 1, y - 2, 3, 2, [140, 100, 60]); F(x + 1, y + 2, 1, 3, [230, 250, 255]); } }), 1.4);
  const alfombra = tela => decTexSK(decPixSK(60, 100, (x, y) => { const [A, B] = VAR_TELAS_SK[tela], u = Math.abs(x - 30), v = Math.abs(y - 50), borde = u > 25 || v > 45, rombo = (u + v) % 16 < 3;
    if (y > 96 && x % 3 === 0) return [236, 226, 200]; if (y > 96) return null; return borde ? mixc(A, [40, 20, 30], .4 + ((x + y) % 4 < 2 ? .1 : 0)) : rombo ? B : mixc(A, [80, 30, 40], .25 + ((u * v) % 7 < 2 ? .15 : 0)); }), 2);
  /* el cartel de la entrada (2 cm por píxel): VARADERO en grande, SE ACEPTAN GOTAS debajo, dos gotas pintadas; postes de madera de barco */
  const cartel = varCartelEntradaPintaSK();
  const tenazas = varCartelTenazasPintaSK();
  const poste = decTexSK(decPixSK(8, 160, (x, y) => decRampaSK(M, .3 + (x < 3 ? .3 : x > 5 ? -.1 : .1) + N2(x * .3, y * .08) * .1, x, y)), 2);
  const monton = [0, 1, 2].map(i => varMontonPintaSK(i * 7 + 2));
  return (VAR_SK.piezas = { frente, tablero, frutas, cantaro: [cantaro(1, 40), cantaro(2, 30), cantaro(3, 36)], rollos: [0, 1, 2, 3, 4, 5, 6, 7].map(rollo), especias, gotas, alfombras: [0, 1, 2, 3, 4, 5, 6, 7].map(alfombra),
    cartel, tenazas, poste, monton, farol: varFarolPintaSK(false), farolChico: varFarolPintaSK(true), telas: VAR_TELAS_SK.map((_, i) => decTexSK(varTelaPintaSK(i, 96, 70, { fest: true }), 6)), velas: VAR_TELAS_SK.map((_, i) => decTexSK(varTelaPintaSK(i, 120, 80, { raya: 10 }), 12)),
    cortinas: VAR_TELAS_SK.map((_, i) => decTexSK(varTelaPintaSK(i, 80, 84, { raya: 4, off: i }), 5)) });
}
/* el cartel de la entrada: «VARADERO» / «· SE ACEPTAN GOTAS ·» y, colgada debajo y torcida, la tablilla roja «NO SE FÍA» (la tablilla es otro sprite) */
function varCartelEntradaPintaSK() {
  const M = PAL_VAR_SK.madera, w = 200, h = 140, c = mk(w, h), g = c.getContext('2d'), px = (x, y, col) => { g.fillStyle = cssc(col); g.fillRect(x, y, 1, 1); };
  /* tablones (tres), con veta, juntas, clavos, el canto comido por la arena */
  const by0 = 6, by1 = 76;
  for (let y = by0; y < by1; y++) for (let x = 4; x < w - 4; x++) { const tb = Math.floor((y - by0) / 24), yy = (y - by0) % 24; let v = .5 + hsh(tb, 3) * .14 + N2(x * .04 + tb * 7, y * .6) * .13 + (yy === 0 ? -.3 : yy === 1 ? .15 : 0) - (y === by1 - 1 ? .2 : 0);
    if (x < 6 || x > w - 7) v -= .15; px(x, y, decRampaSK(M, v, x, y)); }
  for (let x = 4; x < w - 4; x++) for (let k = 0; k < 2; k++) if (N2(x * .2, 5) > -.1 + k * .3) px(x, by0 - 1 - k + 1, decRampaSK(PAL_VAR_SK.arena, .7, x, k));
  for (const [x, y] of [[10, 10], [w - 11, 10], [10, by1 - 6], [w - 11, by1 - 6], [10, 34], [w - 11, 34]]) { px(x, y, [70, 64, 60]); px(x + 1, y, [170, 160, 150]); }
  /* los postes (madera de barco, con una argolla) */
  for (const x0 of [22, w - 30]) for (let y = 0; y < h; y++) for (let x = x0; x < x0 + 8; x++) { if (y >= by0 && y < by1) continue; const u = (x - x0) / 7; px(x, y, decRampaSK(M, .28 + .45 * Math.sin(u * PI) - u * .15 + N2(x * .5, y * .07) * .1, x, y)); }
  /* las letras: VARADERO (escala 3) en crema con sombra; la segunda línea en azul */
  const L1 = 'VARADERO', L2 = '· SE ACEPTAN GOTAS ·', x1 = Math.round(w / 2 - varAnchoTextoSK(L1, 3) / 2), x2 = Math.round(w / 2 - varAnchoTextoSK(L2, 1) / 2);
  varTextoSK(g, L1, x1 + 1, by0 + 4, 3, 'rgb(70,40,26)'); varTextoSK(g, L1, x1, by0 + 3, 3, 'rgb(250,236,200)');
  varTextoSK(g, L2, x2 + 1, by0 + 50, 1, 'rgb(40,30,40)'); varTextoSK(g, L2, x2, by0 + 49, 1, 'rgb(150,210,255)');
  /* dos gotas pintadas a los lados de la segunda línea */
  for (const gx of [x2 - 12, x2 + varAnchoTextoSK(L2, 1) + 6]) for (let y = 0; y < 9; y++) for (let x = 0; x < 7; x++) { const dx = x - 3, dy = y - 5, ok = dy > -1 ? Math.hypot(dx, dy) < 3.3 : Math.abs(dx) < (dy + 6) * .55; if (ok) px(gx + x, by0 + 50 + y, dx < 0 && dy < 1 ? [200, 236, 255] : [70, 140, 220]); }
  /* la tablilla «NO SE FÍA»: roja, a brochazos, con su cuerda */
  const t = mk(76, 22), gt = t.getContext('2d'); for (let y = 2; y < 22; y++) for (let x = 0; x < 76; x++) { gt.fillStyle = cssc(decRampaSK(M, .55 + N2(x * .06, y * .4) * .14 - (y === 21 ? .2 : 0) + (y === 2 ? .15 : 0), x, y)); gt.fillRect(x, y, 1, 1); }
  varTextoSK(gt, 'NO SE FÍA', 11, 4, 1, 'rgb(90,20,20)'); varTextoSK(gt, 'NO SE FÍA', 10, 3, 1, 'rgb(214,52,40)');
  for (let i = 0; i < 10; i++) { gt.fillStyle = 'rgba(214,52,40,.7)'; gt.fillRect(10 + i * 5 + (i % 2), 15 + (i % 3), 1, 2 + (i % 2)); }   /* chorretones de pintura */
  return { S: decSprSK(c, 2.6, .5), tablilla: decSprSK(t, 2.6, .5), tablilla_c: t };
}
/* el cartel de Tenazas «2ª MANO · 3ª MANO · 4ª PINZA» (1 cm por píxel; letras de 14 cm), de cartón grueso, colgado de dos cordeles */
function varCartelTenazasPintaSK() {
  const txt = '2ª MANO · 3ª MANO · 4ª PINZA', w = varAnchoTextoSK(txt, 2) + 24, h = 40, c = mk(w, h + 14), g = c.getContext('2d');
  for (let y = 14; y < h + 14; y++) for (let x = 0; x < w; x++) { const borde = x < 2 || x > w - 3 || y < 16 || y > h + 11, v = .62 + N2(x * .05, y * .2) * .08 + (borde ? -.15 : 0) - (hsh(x, y) < .02 ? .1 : 0);
    g.fillStyle = cssc(decRampaSK([[120, 80, 50], [170, 124, 80], [206, 164, 112], [232, 200, 150]], v, x, y)); g.fillRect(x, y, 1, 1); }
  /* una esquina rota y un remiendo de cinta */
  g.clearRect(w - 9, h + 7, 9, 7); g.fillStyle = 'rgba(240,236,220,.85)'; g.fillRect(8, 16, 14, 5);
  varTextoSK(g, txt, 13, 16, 2, 'rgb(240,220,180)'); varTextoSK(g, txt, 12, 15, 2, 'rgb(40,30,50)');
  /* los cordeles hasta el canto del toldo */
  g.fillStyle = 'rgb(110,90,60)'; for (const x0 of [16, w - 18]) for (let y = 0; y < 15; y++) g.fillRect(x0 + Math.round(Math.sin(y * .4) * .6), y, 1, 1);
  const S = decSprSK(c, 1, .5); S.box = [S.box[0], 0, S.box[2], c.height]; return S;   /* cuelga: el origen, arriba */
}

/* =====================================================================
   EL SUELO DE VARADERO CON EL SOL HORNEADO: la sombra de cada cosa (sus máscaras o sus planos, proyectados con VAR_SOL_SK) se pinta en la
   arena una vez. Bajo los toldos y las velas la sombra es de color (la tela deja pasar la luz) y rayada como la tela.
   varSombraSK(X, Z) → [k (0…1, cuánto tapa), tinte [r,g,b] | null]
   ===================================================================== */
function varSombraSK(X, Z) {
  const Q = VARADERO_SK, dx = VAR_SOL_SK.dx, dz = VAR_SOL_SK.dz, AR = VAR_ARCO_SK, M = VAR_SK.mascaras; let k = 0, tinte = null;
  if (X < -2300 || X > 3000 || Z < -360 || Z > 9800) return VAR_SOMBRA_NADA_SK;   /* fuera de aquí no cae sombra de nada */
  const Sc = varSombraCacheSK();
  /* las costillas (dos muestras en su grueso: penumbra) */
  for (const c of Q.COSTILLAS) { if (Z < c.z || Z > c.z + AR.D * c.k + dz * 1900 * c.k) continue; let n = 0;
    for (let q = 0; q < 2; q++) { const zr = q ? c.z + AR.D * c.k - 8 : c.z + 8, h = (Z - zr) / dz; if (h < 0 || h > 1850 * c.k) continue; let lx = (X - dx * h) / c.k; if (c.fl) lx = -lx; if (varMascaraEnSK(M.arcos[c.vari], lx, -h / c.k, AR.CM, -AR.HX, -AR.HY)) n++; }
    k = Math.max(k, n / 2); if (k >= 1) return VAR_SOMBRA_LLENA_SK; }
  /* la columna (vértebras entre arcos) y la cola */
  { const C = Q.COSTILLAS, z0 = C[0].z, z1 = C[C.length - 1].z; for (let q = 0; q < 2; q++) { const kk = q ? .7 : .86, hv = 1460 * kk, zc = Z - dz * hv; if (zc < z0 || zc > z1) continue; const i = Math.min(C.length - 2, Math.floor((zc - z0) / 480)), kz = lerp(C[i].k, C[i + 1].k, (zc - C[i].z) / 480), h2 = 1460 * kz, zc2 = Z - dz * h2;
    if (zc2 >= z0 && zc2 <= z1 && Math.abs(X - dx * h2) < 120 * kz) return VAR_SOMBRA_LLENA_SK; } }
  if (Z > 6400) for (const v of VAR_COLA_SK) { const h = -v.y, cx = v.x + dx * h, cz = v.z + dz * h; if (Math.hypot((X - cx) / (120 * v.k), (Z - cz) / (60 * v.k)) < 1) { k = Math.max(k, .9); break; } }
  /* la calavera (su cara, empujada hacia atrás lo que mide de hondo; arriba, menos) */
  { const S = VAR_SK.calavera; if (Z > -10 && Z < 1600 && X > -1500 && X < 2500) for (let h = 0; h < 1950; h += 30) { const zs = Z - dz * h; if (zs < 0) break; if (zs > 1100 * (1 - h / 2300)) continue; if (varMascaraEnSK(S.alfa, X - dx * h, -h, S.cm, S.X0, S.Y0)) return VAR_SOMBRA_LLENA_SK; } }
  /* los mostradores (y lo que tienen encima) */
  for (const P of Q.PUESTOS) { const m = P.mostrador; if (X < m.x0 - 10 || X > m.x1 + 120 || Z < m.z0 || Z > m.z1 + 60) continue; const hm = P.tipo === 'cantaros' || P.tipo === 'telas' ? 150 : 110;
    for (let q = 0; q < 4; q++) { const h = q < 3 ? 10 + q * 40 : hm, x = X - dx * h, z = Z - dz * h; if (x > m.x0 && x < m.x1 && z > m.z0 && z < m.z1) { k = Math.max(k, .95); break; } } }
  { const m = Q.TENAZAS.mostrador; if (X > m.x0 - 10 && X < m.x1 + 60 && Z > m.z0 && Z < m.z1 + 30) for (let q = 0; q < 3; q++) { const h = q === 2 ? 95 : 10 + q * 40, x = X - dx * h, z = Z - dz * h; if (x > m.x0 && x < m.x1 && z > m.z0 && z < m.z1) { k = Math.max(k, .95); break; } } }
  /* las cortinas del fondo de los puestos (telas colgadas: tapan casi todo) */
  for (const c of Q.CORTINAS) { const h = (X - c.x) / dx; if (h < 0 || h > -c.y0) continue; const z = Z - dz * h; if (z > c.z0 && z < c.z1) { k = Math.max(k, .82); tinte = VAR_TELAS_SK[c.tela][0]; } }
  /* el cartel de la entrada y sus postes */
  { const C = Q.CARTEL, h = (Z - C.z) / dz; if (h > 0 && h < 370) { const x = X - dx * h; if ((h > -C.y0 && h < -C.y1 && Math.abs(x - C.x) < 250) || Math.abs(Math.abs(x - C.x) - 192) < 11) k = Math.max(k, .95); } }
  if (k > .9) return [k, null];
  /* los toldos y las velas: sombra de color, con rayas (sus cuadriláteros proyectados, una vez) */
  for (const T of Sc.toldos) { if (X < T.bx0 || X > T.bx1 || Z < T.bz0 || Z > T.bz1 || !varEnQuadSK(T.P, X, Z)) continue;
    const zt = Z - dz * T.hm, f = (zt - T.z0) / Math.max(1, T.z1 - T.z0), ray = Math.floor(f * 16) % 2, kk = ray ? .62 : .8; if (kk > k) { k = kk; tinte = ray ? T.B : T.A; } }
  for (const V of Q.VELAS) { const h = -V.y + V.comba * .6, x = X - dx * h, z = Z - dz * h; if (x > V.x0 && x < V.x1 && z > V.z0 && z < V.z1) { const f = (x - V.x0) / (V.x1 - V.x0), ray = Math.floor(f * 12) % 2, [A, B] = VAR_TELAS_SK[V.tela]; const kk = ray ? .55 : .72; if (kk > k) { k = kk; tinte = ray ? B : A; } } }
  return k > 0 ? [k, tinte] : VAR_SOMBRA_NADA_SK;
}
const VAR_SOMBRA_NADA_SK = [0, null], VAR_SOMBRA_LLENA_SK = [1, null];
function varMascaraEnSK(A, lx, ly, cm, x0, y0) { const px = Math.floor((lx - x0) / cm), py = Math.floor((ly - y0) / cm); return px >= 0 && py >= 0 && px < A.w && py < A.h && A.M[py * A.w + px]; }
function varEnQuadSK(P, x, z) { let s = 0; for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) & 3], c = (b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0]); if (c === 0) continue; if (s === 0) s = Math.sign(c); else if (Math.sign(c) !== s) return false; } return true; }
/* los toldos proyectados en la arena (cuadrilátero y su caja), una vez */
function varSombraCacheSK() {
  if (VAR_SK.sombraCache) return VAR_SK.sombraCache; const Q = VARADERO_SK, dx = VAR_SOL_SK.dx, dz = VAR_SOL_SK.dz, pr = (x, y, z) => [x + dx * -y, z + dz * -y];
  const uno = T => { const P = [pr(T.x0, T.y0, T.z0), pr(T.x1, T.y1, T.z0), pr(T.x1, T.y1, T.z1), pr(T.x0, T.y0, T.z1)], xs = P.map(p => p[0]), zs = P.map(p => p[1]), [A, B] = VAR_TELAS_SK[T.tela];
    return { P, bx0: Math.min(...xs), bx1: Math.max(...xs), bz0: Math.min(...zs), bz1: Math.max(...zs), hm: -(T.y0 + T.y1) / 2, z0: T.z0, z1: T.z1, A, B }; };
  const Tz = Q.TENAZAS.toldo; return (VAR_SK.sombraCache = { toldos: [...Q.TOLDOS.map(uno), uno({ x0: Tz.x0, x1: Tz.x1, y0: Tz.y0, y1: Tz.y0, z0: Tz.z0, z1: Tz.z1, tela: 1 })] });
}
/* la cola: vértebras que bajan hasta la arena y se tuercen a la derecha */
const VAR_COLA_SK = Array.from({ length: 12 }, (_, j) => ({ x: j * j * 5, y: -Math.max(0, 1060 - j * 96), z: 6560 + j * 250, k: .62 - j * .035 }));
/* el color de la arena en (X, Z) (cm: cm por píxel; px, py: el píxel, para el tramado) */
function varArenaSK(X, Z, px, py, cm) {
  const Q = VARADERO_SK, A = PAL_VAR_SK.arena, fino = cm < 8;
  /* ondas del viento (la cresta clara, el valle en sombra) y las manchas grandes */
  const on = Math.sin(X * .045 + N2(X * .002, Z * .003) * 6 + Z * .012), rip = on > .82 ? .14 : on < -.4 ? -.07 : 0;
  let v = .56 + FBM(X * .0007, Z * .0009, 3) * .22 + (fino ? rip : rip * .5) + N2(X * .02, Z * .02) * .04;
  /* la calle (pisada, más lisa, con las rodadas de las bolas de los escarabajos) y el camino que baja de la duna */
  const enCalle = Math.abs(X) < 430 + N2(Z * .004, 3) * 60 && Z > 1250 && Z < 6700;
  const cx = Z < 1150 ? lerp(-1500, 0, clamp((-Z + 1150) / 4700)) + Math.sin(Z * .0012) * 220 : -1500, enCamino = Z < 1300 && Z > -4600 && Math.abs(X - cx) < 170 + N2(Z * .003, 9) * 50;
  if (enCalle || enCamino) { v = .5 + N2(X * .01, Z * .01) * .05 - (fino ? rip * .3 : 0);
    if (enCalle) for (let q = 0; q < 2; q++) { const rx = q ? 160 : -200; const d = Math.abs(X - rx - Math.sin(Z * .002 + rx) * 60); if (d < 22) v -= .08 * (1 - d / 22); else if (d < 30) v += .05; }
    if (fino) { const fx = Math.floor(X / 26), fz = Math.floor(Z / 34), hf = hsh(fx + 31, fz); if (hf < .16) { const ux = X - (fx + .5) * 26, uz = Z - (fz + .5) * 34; if (Math.hypot(ux / 6, uz / 9) < 1) v -= .1; } } }
  let c = decRampaSK(A, v, px, py);
  /* los montones de arena al pie de cada costilla (lisos, claros) */
  for (const cc of Q.COSTILLAS) { const dzz = Z - cc.z - 20; if (Math.abs(dzz) > 200) continue; for (let sg = -1; sg <= 1; sg += 2) { const d = Math.hypot((X - sg * cc.A) / 230, dzz / 150); if (d < 1) c = decRampaSK(A, .66 + (1 - d) * .12 - (X - sg * cc.A) / 2000, px, py); } }
  /* bajo los puestos: esteras de palma; en el de las gotas, la arena mojada */
  if (fino) for (const P of Q.PUESTOS) { const m = P.mostrador; if (Z > m.z0 - 20 && Z < m.z1 + 20 && X * P.lado > 420 && X * P.lado < 940) { const e = (Math.floor(X / 8) + Math.floor(Z / 8)) % 2; c = mixc(c, e ? [200, 160, 96] : [170, 128, 72], .55); if (Math.abs(X * P.lado - 940) < 6) c = mixc(c, [120, 80, 50], .5); }
    if (P.tipo === 'gotas' && Math.hypot(X - P.x + P.lado * 160, (Z - P.z) * .7) < 120 + N2(X * .03, Z * .03) * 40) c = mixc(c, [140, 96, 70], .45); }
  /* huesos de dátil, paja, un higo aplastado (de cerca) */
  if (fino && (enCalle || enCamino) && hsh(px * 7, py * 3) < .004) c = hsh(px, py) < .5 ? [110, 70, 40] : [230, 210, 140];
  /* el sol horneado */
  const [k, ti] = varSombraSK(X, Z);
  if (k > 0) { let s = decRampaSK(PAL_VAR_SK.arenaS, v * 1.05 + .05, px, py); if (ti) s = mixc(s, mixc(ti, [60, 40, 50], .35), .4); c = mixc(c, s, k); }
  /* la calima: lejos, más pálido */
  if (Z > 9000) c = mixc(c, [250, 232, 206], clamp((Z - 9000) / 40000) * .8);
  return c;
}
function varSueloPintaSK() {
  if (VAR_SK.suelo) return VAR_SK.suelo; varAldeaListaSK(); varCalaveraPintaSK();
  VAR_SK.arcos = [0, 1, 2].map(i => varArcoPintaSK(i, PAL_VAR_SK.hueso, i * 17));
  VAR_SK.mascaras = { arcos: VAR_SK.arcos.map(S => varAlfaSK(S.c)) };
  const reg = (R, cm) => ({ T: decTexSK(setSueloPintaSK(R, cm, (X, Z, x, y, cm_) => varArenaSK(X, Z, x, y, cm_)), cm), R });
  return (VAR_SK.suelo = { cerca: reg({ x0: -1700, x1: 1700, z0: -4300, z1: 7000 }, 5), medio: reg({ x0: -9000, x1: 9000, z0: -9000, z1: 14000 }, 20), lejos: reg({ x0: -60000, x1: 60000, z0: 14000, z1: 80000 }, 100) });
}

/* =====================================================================
   varaderoSK(put_, t, o): el pueblo en el esqueleto. Ver la cabecera (coordenadas y opciones).
   ===================================================================== */
/* un farol azul colgado de su cadena: k = cuánto luce (0…1) */
function varFarolSK(t, F, k, P) {
  const z = F.z; if (z - CAM.z < 20) return; const s = PS(z), sw = Math.sin(t * (1.1 + hsh(F.i, 3) * .6) + F.i) * .05, L = F.y - F.y0, bx = F.x + Math.sin(sw) * L, by = F.y0 + Math.cos(sw) * L;
  const a = PJ(F.x, F.y0, z), b = PJ(bx, by, z); ctx.strokeStyle = 'rgb(70,58,50)'; ctx.lineWidth = Math.max(1 / U, 1.4 * s); ctx.setLineDash([Math.max(1 / U, 3 * s), Math.max(1 / U, 2 * s)]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]);
  const S = F.chico ? P.farolChico : P.farol; decBillSK(S, bx, by, z, { rot: sw, px: 0, py: 0 });
  const hh = (S.box[3] - S.box[1]) * .55, p = PJ(bx, by + hh, z), fl = .85 + .15 * Math.sin(t * 9 + F.i * 2) * Math.sin(t * 3.1 + F.i);
  LGT(p[0], p[1], 240 * s, '110,170,255', .38 * k * fl); LGF(p[0], p[1], 26 * s, '200,230,255', .5 * k * fl);
}
/* una cuerda de banderines de tela (triángulos), de a a b, combada */
function varBanderinesSK(t, a, b, sem, vto) {
  const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * PI) * 90 + Math.sin(t * 1.4 + sem) * 6 * vto * Math.sin(u * PI), lerp(a[2], b[2], u)]); }
  const q = pts.map(p => PJ(...p)), s = PS((a[2] + b[2]) / 2); if (Math.max(...q.map(p => p[0])) < -SW / 2 || Math.min(...q.map(p => p[0])) > SW / 2 || (a[2] + b[2]) / 2 - CAM.z < 40) return;
  ctx.strokeStyle = 'rgb(90,66,46)'; ctx.lineWidth = Math.max(1 / U, 1 * s); ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  for (let i = 1; i < 20; i++) { const p = q[i], sw = Math.sin(t * (2.2 + hsh(i, sem) * 1.6) + i) * .3 * vto, L = 36 * s, Wd = 13 * s, c = VAR_TELAS_SK[(i + sem) % VAR_TELAS_SK.length][i % 3 ? 0 : 1];
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw); ctx.fillStyle = cssc(c); ctx.beginPath(); ctx.moveTo(-Wd, 0); ctx.lineTo(Wd, 0); ctx.lineTo(0, L); ctx.closePath(); ctx.fill();
    ctx.fillStyle = cssc(mixc(c, [0, 0, 0], .3)); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Wd, 0); ctx.lineTo(0, L); ctx.closePath(); ctx.fill(); ctx.restore(); }
}
/* un palo (de un punto del suelo a otro del aire) */
function varPaloSK(x0, y0, z0, x1, y1, z1, r = 4, col = [96, 64, 40]) { if (Math.min(z0, z1) - CAM.z < 15) return; const a = PJ(x0, y0, z0), b = PJ(x1, y1, z1), s = PS((z0 + z1) / 2); ctx.strokeStyle = cssc(col); ctx.lineWidth = Math.max(1 / U, r * 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = cssc(mixc(col, [255, 230, 190], .3)); ctx.lineWidth = Math.max(.5 / U, r * .6 * s); ctx.beginPath(); ctx.moveTo(a[0] - r * .5 * s, a[1]); ctx.lineTo(b[0] - r * .5 * s, b[1]); ctx.stroke(); }
/* un mostrador: tablero, frente de tela y el costado que da a la calle (con su sombra de contacto) */
function varMostradorSK(m, Tf, Tt, lado) {
  if (m.z1 - CAM.z < 15) return; sombraContacto(m.x0, m.x1, m.z0, m.z1, { a: .35, r: 12 });
  decNitSK(() => { if (CAM.y < m.y) hplane(Tt, m.x0, m.x1, Math.max(m.z0, CAM.z + 14), m.z1, m.y); if (m.z0 - CAM.z > 14) vplane(Tf, [m.x0, m.z0], [m.x1, m.z0], m.y, 0);
    if (lado > 0 && CAM.x < m.x0) decParedSK(Tf, m.x0, m.z0, m.z1, m.y, 0, 1); if (lado < 0 && CAM.x > m.x1) decParedSK(Tf, m.x1, m.z0, m.z1, m.y, 0, -1); });
}
function varaderoSK(put_, t, o = {}) {
  const Sg = varSueloPintaSK(), P = varPiezasPintaSK(), K = varCalaveraPintaSK(), Q = VARADERO_SK, tarde = o.hora === 'tarde' ? 1 : 0, vto = o.viento ?? 1, kF = clamp(o.faroles ?? (tarde ? 1 : .55)); lightsBegin(); T0();
  if (o.temblor) tiembleSK(t, o.temblor);
  varCieloSK(t, o); varTelonSK(t, o);
  /* el suelo: lejos, medio y cerca (nítido) */
  { const L = Sg.lejos; hplane(L.T, L.R.x0, L.R.x1, L.R.z0, L.R.z1, 0); }
  decNitSK(() => { for (const G of [Sg.medio, Sg.cerca]) hplane(G.T, G.R.x0, G.R.x1, G.R.z0, G.R.z1, 0); });
  /* la calima: bandas de aire caliente sobre el horizonte */
  if ((o.calima ?? 1) > 0) put_(30000, () => { const hy = PJ(0, 0, 30000)[1]; ctx.save(); ctx.globalAlpha = .1 * (o.calima ?? 1); ctx.fillStyle = 'rgb(255,250,236)'; for (let i = 0; i < 5; i++) ctx.fillRect(-SW / 2, hy - 5 - i * 6 + Math.sin(t * 3 + i * 1.7) * 2, SW, 1.6 + (i % 2)); ctx.restore(); });
  /* LA CALAVERA (su cara en z 0), el humo de la estufa, la bandera y su veleta */
  put_(Q.CALAVERA.z + 20, () => { if (Q.CALAVERA.z - CAM.z < 20) return; decBillSK(K.S, 0, 0, Q.CALAVERA.z);
    const [cx, cy, cz] = K.chimenea; decHumoSK(t, cx, cy, cz, { col: [236, 228, 216], a: .3, n: 8, per: 5, h: 500, r0: 20, r: 120, wx: 260, seed: 5 });
    /* la bandera: un mástil en lo alto de la bóveda y un trapo azul con una gota blanca que ondea */
    const mx = -60, my0 = -1880, my1 = -2160, s = PS(cz); varPaloSK(mx, my0, cz - 4, mx, my1, cz - 4, 3, [90, 70, 50]);
    const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10, w = Math.sin(t * 5 - u * 4) * 14 * u * vto; pts.push(PJ(mx + u * 150, my1 + 4 + w, cz - 4)); } for (let i = 10; i >= 0; i--) { const u = i / 10, w = Math.sin(t * 5 - u * 4 + .4) * 14 * u * vto; pts.push(PJ(mx + u * 150, my1 + 84 + w * 1.1, cz - 4)); }
    varPoliSK(pts, 'rgb(52,96,170)'); const gp = PJ(mx + 70, my1 + 44 + Math.sin(t * 5 - 1.9) * 8 * vto, cz - 5); ctx.fillStyle = 'rgb(236,244,255)'; ctx.fillRect(gp[0] - 6 * s, gp[1] - 10 * s, 12 * s, 16 * s); });
  /* las COSTILLAS (y la arena amontonada al pie), la columna entre arcos y la cola */
  const C = Q.COSTILLAS;
  C.forEach((c, i) => { put_(c.z + VAR_ARCO_SK.D * c.k * .5, () => varArcoSK(VAR_SK.arcos[c.vari], c.z, c.k, c.fl, { rota: c.vari === 2 }));
    put_(c.z - 25, () => { for (const sg of [-1, 1]) decBillSK(P.monton[(i + (sg > 0 ? 1 : 0)) % 3], sg * c.A * 1.02, 0, c.z - 25, { k: 1.25 }); });
    if (i < C.length - 1) for (let j = 1; j < 5; j++) { const z = c.z + j * 96, k = lerp(c.k, C[i + 1].k, j / 5); put_(z, () => { if (z - CAM.z > 300) decBillSK(VAR_SK.vert, 0, -1460 * k, z, { k }); }); } });
  if (!VAR_SK.vert) VAR_SK.vert = varVertebraPintaSK(PAL_VAR_SK.hueso, 3);
  for (const v of VAR_COLA_SK) put_(v.z, () => { decBillSK(VAR_SK.vert, v.x, v.y + 80 * v.k, v.z, { k: v.k }); if (v.y > -200) decBillSK(P.monton[v.z % 3 | 0], v.x + 40, 0, v.z - 10, { k: .7 }); });
  /* LOS PUESTOS: toldo, cortina (o alfombras colgadas) del fondo, mostrador con su género y los palos */
  for (const T of Q.TOLDOS) { if (T.z1 - CAM.z < 20) continue; const yl = T.y1 + Math.sin(t * 2.3 + T.i * 1.7 + T.lado) * 5 * vto, Tx = P.telas[T.tela];
    put_(T.z0 + 1, () => { varQuadSK(Tx, [T.x0, T.y0, T.z0], [T.x0, T.y0, T.z1], [T.x1, yl, T.z0], [T.x1, yl, T.z1], 7); ctx.save(); ctx.globalCompositeOperation = 'lighter'; varQuadSK(Tx, [T.x0, T.y0, T.z0], [T.x0, T.y0, T.z1], [T.x1, yl, T.z0], [T.x1, yl, T.z1], 3, { a: .14 }); ctx.restore();
      /* sin palos en el hueco de Tenazas, ni el trasero del puesto de al lado: quedaban justo delante de él desde la calle */
      if (!T.sinPalos) { varPaloSK(T.x1, 0, T.z0 + 14, T.x1, yl, T.z0 + 14, 4); if (!T.sinPaloZ1) varPaloSK(T.x1, 0, T.z1 - 14, T.x1, yl, T.z1 - 14, 4); } }); }
  for (const Cc of Q.CORTINAS) put_(Cc.z1, () => { if (Cc.z1 - CAM.z < 20) return; const Tc = Cc.alfombra ? P.alfombras[Cc.tela] : P.cortinas[Cc.tela], dir = Cc.lado < 0 ? 1 : -1; if ((Cc.lado < 0 && CAM.x > Cc.x) || (Cc.lado > 0 && CAM.x < Cc.x)) decNitSK(() => decParedSK(Tc, Cc.x, Cc.z0, Cc.z1, Cc.y0 + 30, 0, dir)); });
  for (const Pu of Q.PUESTOS) { const m = Pu.mostrador; put_(m.z0 + 2, () => { varMostradorSK(m, P.frente[Pu.tela], P.tablero, Pu.lado);
      /* el género, encima del tablero (de atrás adelante) */
      const xm = (m.x0 + m.x1) / 2, n = Math.max(2, Math.floor((m.z1 - m.z0) / 90)); for (let j = n - 1; j >= 0; j--) { const z = m.z0 + 40 + j * (m.z1 - m.z0 - 70) / Math.max(1, n - 1), h = q => hsh(j + Pu.i * 13, q), x = xm + (h(1) - .5) * 60;
        if (Pu.tipo === 'frutas') decBillSK(P.frutas[(j + Pu.i) % 4], x, m.y, z); else if (Pu.tipo === 'cantaros') { decBillSK(P.cantaro[j % 3], x - 30, m.y, z); decBillSK(P.cantaro[(j + 1) % 3], x + 34, m.y, z + 10, { k: .9 }); }
        else if (Pu.tipo === 'telas') { decBillSK(P.rollos[(j * 3 + Pu.i) % 8], x - 26, m.y, z); decBillSK(P.rollos[(j * 3 + Pu.i + 1) % 8], x + 22, m.y, z + 6); }
        else if (Pu.tipo === 'especias') { decBillSK(P.especias[j % 4], x - 24, m.y, z); decBillSK(P.especias[(j + 2) % 4], x + 24, m.y, z + 4); } else if (Pu.tipo === 'gotas') decBillSK(P.gotas, x, m.y, z);
        else decBillSK(P.rollos[(j + 4) % 8], x, m.y, z); }
      });
    if (Pu.tipo === 'cantaros') for (let j = 0; j < 3; j++) { const zj = m.z0 + 40 + j * 70; put_(zj, () => { if (zj - CAM.z > 20) decBillSK(P.cantaro[j % 3], m.x0 + (Pu.lado > 0 ? -60 : m.x1 - m.x0 + 60), 0, zj, { k: 1.4 }); }); } }
  /* LAS VELAS sobre la calle (dos medias, combadas; vistas por debajo, de trasluz) */
  for (const V of Q.VELAS) { if (V.z1 - CAM.z < 20) continue; const cb = V.comba + Math.sin(t * 1.2 + V.z0 * .01) * 10 * vto, T = P.velas[V.tela];
    put_(V.z0, () => { for (const [xa, xb] of [[V.x0, 0], [0, V.x1]]) { const ya = xa === 0 ? V.y + cb : V.y, yb = xb === 0 ? V.y + cb : V.y; varQuadSK(T, [xa, ya, V.z0], [xb, yb, V.z0], [xa, ya, V.z1], [xb, yb, V.z1], 6);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; varQuadSK(T, [xa, ya, V.z0], [xb, yb, V.z0], [xa, ya, V.z1], [xb, yb, V.z1], 2, { a: .2 }); ctx.restore(); }
      const s = PS(V.z0); ctx.strokeStyle = 'rgb(110,90,64)'; ctx.lineWidth = Math.max(1 / U, 1.2 * s); for (const [x, y] of [[V.x0, V.y], [V.x1, V.y]]) { const a = PJ(x, y, V.z0), b = PJ(x * 1.25, y - 90, V.z0); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }); }
  /* LOS BANDERINES: en zigzag, de un arco al siguiente */
  for (let i = 0; i < C.length - 1; i++) { const a = C[i], b = C[i + 1], sg = i % 2 ? 1 : -1, ya = -a.B * .74, yb = -b.B * .74; put_(a.z + 40, () => varBanderinesSK(t, [sg * a.A * .55, ya, a.z + 40], [-sg * b.A * .55, yb, b.z - 20], i * 3, vto)); }
  /* EL PUESTO DE TENAZAS: el toldo rayado (de frente), los palos, el mostrador y el cartel colgado del canto */
  { const Tz = Q.TENAZAS, T = Tz.toldo, m = Tz.mostrador, y0 = T.y0 + Math.sin(t * 2.1) * 3 * vto;
    put_(T.z0 - 1, () => { varQuadSK(P.telas[1], [T.x0, T.y1, T.z1], [T.x1, T.y1, T.z1], [T.x0, y0, T.z0], [T.x1, y0, T.z0], 6); ctx.save(); ctx.globalCompositeOperation = 'lighter'; varQuadSK(P.telas[1], [T.x0, T.y1, T.z1], [T.x1, T.y1, T.z1], [T.x0, y0, T.z0], [T.x1, y0, T.z0], 2, { a: .12 }); ctx.restore();
      for (const x of [T.x0 + 12, T.x1 - 12]) varPaloSK(x, 0, T.z0 + 6, x, y0, T.z0 + 6, 5, [110, 74, 44]); for (const x of [T.x0 + 12, T.x1 - 12]) varPaloSK(x, 0, T.z1 - 6, x, T.y1, T.z1 - 6, 5, [90, 60, 36]); });
    put_(m.z0 + 1, () => { varMostradorSK(m, P.frente[1], P.alfombras[1], 0); });
    put_(T.z0 - 3, () => { const [x, y, z] = Tz.cartel, sw = Math.sin(t * 1.7) * .03 * vto; decBillSK(P.tenazas, x, y0 + 2, z - 2, { rot: sw, px: 0, py: 0 }); }); }
  /* EL CARTEL DE LA ENTRADA y la tablilla «NO SE FÍA» (torcida, se mece) */
  { const Ct = Q.CARTEL; put_(Ct.z, () => { if (Ct.z - CAM.z < 20) return; sombraContacto(Ct.x - 230, Ct.x + 230, Ct.z - 14, Ct.z + 14, { a: .35, r: 20 }); decBillSK(P.cartel.S, Ct.x, 0, Ct.z);
    const ang = .12 + Math.sin(t * 1.3) * .05 * vto, [tx, ty, tz] = Ct.tablilla, s = PS(tz), hh = P.cartel.tablilla.box[1];
    const a = PJ(tx - 70, ty - 2, tz), b = PJ(tx + 70, ty - 2, tz), ca = PJ(tx - 70 * Math.cos(ang) - 8, ty + 70 * Math.sin(ang) + 8, tz - 1), cb = PJ(tx + 70 * Math.cos(ang) + 2, ty - 70 * Math.sin(ang) + 4, tz - 1);
    ctx.strokeStyle = 'rgb(120,96,66)'; ctx.lineWidth = Math.max(1 / U, 1.2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(ca[0], ca[1]); ctx.moveTo(b[0], b[1]); ctx.lineTo(cb[0], cb[1]); ctx.stroke();
    decBillSK(P.cartel.tablilla, tx, ty - hh + 6, tz - 1, { rot: ang, px: 0, py: hh - 6 }); }); }
  /* LOS FAROLES de vidrio azul */
  for (const F of Q.FAROLES) put_(F.z - 1, () => varFarolSK(t, F, kF, P));
  /* motas de polvo que brillan donde da el sol (en la calle) */
  if ((o.polvo ?? 1) > 0) put_(CAM.z + 600, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 70; i++) { const h = q => hsh(i, q + 50), per = 7 + h(1) * 6, u = ((t + h(2) * per) % per) / per, x = -500 + h(3) * 1000 + Math.sin(t * .4 + i) * 40, y = -30 - h(4) * 420 + Math.sin(t * .5 + h(5) * 9) * 30, z = CAM.z + 200 + h(6) * 1600;
      if (z - CAM.z < 40) continue; const p = PJ(x, y, z), r = Math.max(1 / U, 1.6 * PS(z)); ctx.fillStyle = `rgba(255,240,210,${.5 * Math.sin(u * PI) * (o.polvo ?? 1)})`; ctx.fillRect(p[0], p[1], r, r); } ctx.restore(); });
  /* los actores: su sombra de sol en la arena (si la escena la pide) */
  if (o.actores) for (const [x, z, h = 140, w = 40] of o.actores) put_(z + 1, () => decSombrasSK({ x: x - 1e5 * VAR_SOL_SK.dx, y: -1e5, z: z - 1e5 * VAR_SOL_SK.dz, k: 1 }, [[x, z, h, w]], { a: .4, col: '90,60,70', max: 400 }));
  const fin = decCierreSK(o, { tono: tarde ? [255, 214, 170] : [255, 240, 220], vig: tarde ? .7 : .55, antesLuz: () => { const g = o.grado ?? 1; if (tarde) { tint([255, 170, 100], .22 * g, 'soft-light'); tint([255, 214, 170], .3 * g); } else tint([255, 226, 180], .1 * g, 'soft-light'); } });
  const sombraEn = (x, z) => varSombraSK(x, z)[0];
  const luz = (x, y, z) => { const k = sombraEn(x, z); let L = { k: tarde ? .4 : .5 * (1 - k * .7), col: tarde ? [255, 190, 120] : [255, 240, 210] }; for (const F of Q.FAROLES) { const d = Math.hypot(x - F.x, z - F.z) / 380; if (d < 1 && (1 - d) * .5 * kF > L.k) L = { k: (1 - d) * .5 * kF, col: VAR_AZUL_SK }; } return L; };
  const luzSK = (x, y, z) => { const k = sombraEn(x, z), L = luz(x, y, z); return k > .3 ? [1 - .22 * k, { col: L.col === VAR_AZUL_SK ? VAR_AZUL_SK : [150, 170, 230], a: .14, modo: 'screen' }] : { col: L.col, a: tarde ? .22 : .16, modo: 'screen' }; };
  return decConItemsSK({ fin, luz, luzSK, sombraEn, costillas: C, calle: Q.CALLE, puestos: Q.PUESTOS, tenazas: Q.TENAZAS, cartel: Q.CARTEL, calavera: Q.CALAVERA, extras: Q.EXTRAS, faroles: Q.FAROLES }, put_, t, o);
}

/* =====================================================================
   LA OFICINA DE CARAVANAS, DENTRO DEL CRÁNEO (calaveraSK)
   Planta (cm): suelo y 0, x −700…700, z −500…1800 (la cámara se pone dentro); techo (la bóveda) y −820. La pared del fondo (z 1800) es la cara por dentro: las dos
   cuencas de los ojos son ventanas (VENTANAS [x, y, rx, ry]) y el hueco de la nariz es la puerta, abierta al sol (PUERTA). El mostrador va
   de x −140 a 380 (z 870…930, alto 105) con la Patrona detrás (PATRONA); SKI delante (CLIENTE) y Pliego a su lado. EL TABLÓN de los
   desaparecidos se tiene en pie sobre dos postes a la izquierda (TABLON: centro x −560, z 1100; el tablero de y −370 a −70). El mapa del Mar
   de Dunas en la pared izquierda (MAPA) y la pizarra de salidas en la derecha (PIZARRA). Dos faroles de vidrio azul (FAROLES).
   o: { vista ('fuera': el cráneo por fuera, es varaderoSK), luz (0…1, la de las ventanas; 1), faroles (0…1; .6), polvo (1), temblor,
        items, post, tono }
   ===================================================================== */
const VAR_CALAVERA_SK = { X0: -700, X1: 700, Z0: -500, Z1: 1800, TECHO: -820,
  VENTANAS: [[-380, -560, 200, 160], [380, -560, 200, 160]], PUERTA: { x: 0, alto: 300, ancho: 230 },
  TABLON: { x: -560, z: 1100, y0: -370, y1: -70, ancho: 400 }, MOSTRADOR: { x0: -140, x1: 380, z0: 870, z1: 930, y: -105 },
  PATRONA: [140, 1010], CLIENTE: [-120, 760], PLIEGO: [-10, 720], BRUSCA: [-330, 690],
  MAPA: { x: -700, z0: 420, z1: 1080, y0: -470, y1: -170 }, PIZARRA: { x: 700, z0: 560, z1: 1180, y0: -460, y1: -190 },
  FAROLES: [{ x: 120, y0: -820, y: -600, z: 900, i: 0 }, { x: -560, y0: -820, y: -560, z: 1020, i: 1, chico: true }, { x: 520, y0: -820, y: -560, z: 1500, i: 2, chico: true }],
  CAJAS: [[560, 1500, 1], [610, 1600, 0], [-610, 1580, 2], [-600, 400, 1]] };
/* el hueso por dentro: poroso, con suturas, más oscuro arriba (la bóveda) y en las esquinas */
function varHuesoDentroSK(X, Y, x, y, v0, alto = 820) {
  const por = N2(X * .09, Y * .09) * .035 + (hsh(Math.floor(X / 4), Math.floor(Y / 4)) < .02 ? -.1 : 0) + N2(X * .012, Y * .012) * .1 + N2(X * .003, Y * .004) * .08;
  let v = v0 + por - Math.pow(Y / alto, 2) * .3;
  /* las suturas: líneas en zigzag */
  const s1 = Math.abs(Y - 560 - Math.sin(X * .04) * 14 - N2(X * .02, 1) * 40), s2 = Math.abs(X - 300 - Math.sin(Y * .05) * 10 - N2(Y * .02, 2) * 50);
  if ((s1 < 1.6 && Y > 700 ? 1 : 0) || (s2 < 1.4 && Y > 640)) v -= .22;
  return decRampaSK(PAL_VAR_SK.hueso, v, x, y);
}
function varCalaveraSalaPintaSK() {
  if (VAR_SK.sala) return VAR_SK.sala; const Q = VAR_CALAVERA_SK, H_ = -Q.TECHO, M = PAL_VAR_SK.madera, cm = 2;
  /* lo de fuera, visto por las ventanas y la puerta: cielo blanco de calor y la duna al sol */
  const fuera = (X, Y, x, y, hz) => { if (Y > hz + N2(X * .006, 4) * 40) { const u = clamp((Y - hz) / 300); return mixc([255, 246, 222], [176, 212, 236], u); }
    const dd = hz - Y; return decRampaSK(PAL_VAR_SK.arena, .86 - dd / 900 + N2(X * .02, Y * .05) * .06 + (Math.sin(X * .05 + Y * .3) > .8 ? .06 : 0), x, y); };
  const fondo = setTexPintaSK(1400, H_, cm, (X, Yd, x, y) => { const Y = H_ - Yd, Xw = X - 700;
    /* las cuencas: borde de hueso grueso, marco de madera en cruz y un vidrio azul */
    for (const [vx, vy, rx, ry] of Q.VENTANAS) { const dx = Xw - vx, dy = Y + vy, e = Math.hypot(dx / rx, dy / ry) + N2(Math.atan2(dy, dx) * 2, vx) * .08;
      if (e < 1.16) { if (e > 1) return decRampaSK(PAL_VAR_SK.hueso, .9 - (e - 1) * 3 + (dy > 0 ? .1 : -.1), x, y);
        if (e > .93) return decRampaSK(PAL_VAR_SK.hueso, .28 + (dy < 0 ? .12 : 0), x, y);
        if (Math.abs(dx) < 5 || Math.abs(dy) < 5 || (e > .86 && e < .93)) return decRampaSK(M, .45 + (dy > 0 ? .12 : 0), x, y);
        let c = fuera(X, Y, x, y, -vy - 40); if (dx * Math.sign(vx) > 0 && dy > 0) c = mixc(c, VAR_AZUL_SK, .45); return c; } }
    /* la puerta: el hueco de la nariz (corazón al revés), con la luz de fuera */
    { const P = Q.PUERTA, u = Y / P.alto, half = P.ancho / 2 * (u < .55 ? 1 - Math.pow(u / .55, 2) * .05 : Math.sqrt(Math.max(0, 1 - (u - .55) / .45)) * .95) * (1 + .12 * Math.cos(Xw / P.ancho * PI * 2) * (u > .8 ? 1 : 0)), d = Math.abs(Xw) - half;
      if (u < 1 && d < 14) { if (d > 0) return decRampaSK(PAL_VAR_SK.hueso, .86 - d / 30, x, y); if (d > -5) return decRampaSK(PAL_VAR_SK.hueso, .3, x, y);
        /* una cortina de cuentas a medio recoger */
        if (Math.abs(Xw + half * .7) < half * .25 && Math.floor(Y / 6) % 2 && (Math.floor(Xw / 4) % 2)) return [[200, 80, 60], [80, 140, 200], [230, 190, 90]][Math.floor(Y / 12) % 3];
        return fuera(X, Y, x, y, 70); } }
    /* el letrero de encima de la puerta (la letra se pinta luego) */
    if (Y > 330 && Y < 392 && Math.abs(Xw) < 190) return decRampaSK(M, (Y > 386 || Y < 336 ? .3 : .62) + N2(X * .3, Y * .05) * .06 - (Math.abs(Xw) > 186 ? .2 : 0), x, y);
    /* ganchos con odres y una cuerda a la izquierda de la puerta; a la derecha, un estante con tarros */
    if (Xw > -330 && Xw < -170) { if (Y > 268 && Y < 274) return decRampaSK(M, .55, x, y); for (const ox of [-300, -250, -200]) { const d = Math.hypot((Xw - ox) / 20, (Y - 210) / 48); if (d < 1) return decRampaSK(PAL_VAR_SK.barro, .62 - (Xw - ox) / 40 + (Y - 210) / 120, x, y); if (Math.abs(Xw - ox) < 2 && Y > 250 && Y < 270) return [80, 60, 40]; } }
    if (Xw > 170 && Xw < 340) { if (Y > 238 && Y < 246) return decRampaSK(M, Y > 243 ? .7 : .35, x, y); if (Y >= 246 && Y < 290) { const k = Math.floor((Xw - 170) / 28), cx = 170 + k * 28 + 14, w = 9 + hsh(k, 3) * 4, h = 22 + hsh(k, 4) * 18; if (Math.abs(Xw - cx) < w && Y < 246 + h) return mixc([[90, 140, 200], [200, 120, 80], [230, 210, 160], [120, 170, 120]][k % 4], [255, 255, 255], Xw - cx < -w * .4 ? .3 : 0); } }
    /* la sombra de contacto del suelo y la de la bóveda */
    return varHuesoDentroSK(X, Y, x, y, .58 - (Y < 30 ? (30 - Y) / 30 * .2 : 0) - Math.pow(Math.abs(Xw) / 700, 3) * .2, H_); });
  /* el letrero: CARAVANAS y, debajo, SALIDAS · LLEGADAS */
  { const g = fondo.c.getContext('2d'), s1 = 'CARAVANAS', p = 3, x0 = Math.round(700 / cm - varAnchoTextoSK(s1, p) / 2), y0 = Math.round((H_ - 392) / cm) - 1;
    varTextoSK(g, s1, x0 + 1, y0 + 1, p, 'rgb(40,24,16)'); varTextoSK(g, s1, x0, y0, p, 'rgb(250,232,190)'); }
  /* las paredes: z a lo largo (izquierda: de z 0 a 1800; derecha: al revés) */
  const LZ = Q.Z1 - Q.Z0, lado = der => setTexPintaSK(LZ, H_, 3, (Zc, Yd, x, y) => { const Y = H_ - Yd, z = der ? Q.Z1 - Zc : Q.Z0 + Zc;
    if (!der) { const Mp = Q.MAPA; if (z > Mp.z0 && z < Mp.z1 && Y > -Mp.y1 && Y < -Mp.y0) { const u = (z - Mp.z0) / (Mp.z1 - Mp.z0), v = (Y + Mp.y1) / (Mp.y1 - Mp.y0), bd = Math.min(u, 1 - u, v * .5, (1 - v) * .5);
        if (bd < .012) return [120, 80, 50]; let c = decRampaSK([[150, 110, 70], [200, 166, 118], [232, 210, 164], [246, 232, 196]], .62 + N2(z * .03, Y * .03) * .2 - (bd < .04 ? .25 : 0), x, y);
        /* las dunas en curvas de nivel, el camino de las caravanas (rayas rojas), el pozo y una ballena pintada */
        const cn = Math.sin(z * .03 + N2(z * .006, Y * .006) * 8 + Y * .02); if (Math.abs(cn) < .06) c = mixc(c, [150, 110, 70], .6);
        const rt = Y + Mp.y1 - 150 - Math.sin(u * 9) * 40 - u * 60; if (Math.abs(rt) < 3 && Math.floor(z / 14) % 2) c = [190, 50, 40];
        if (Math.hypot((u - .7) * 600, (v - .35) * 300) < 14) c = mixc(c, [60, 120, 190], .8);
        { const wx = (u - .3) * 660, wy = (v - .62) * 300; if (Math.hypot(wx / 46, wy / 18) < 1 || (wx > 40 && wx < 66 && Math.abs(wy) < (wx - 40) * .6)) c = mixc(c, [70, 60, 70], .7); }
        if (Math.abs((u - .86) * 660) < 9 && Math.abs((v - .78) * 300) < 9 && Math.abs(Math.abs((u - .86) * 660) - Math.abs((v - .78) * 300)) < 2.5) c = [190, 40, 40];
        return c; }
      /* estante con mapas enrollados y una lámpara apagada, al fondo */
      if (z > 1250 && z < 1700) { if (Y > 300 && Y < 308) return decRampaSK(M, Y > 305 ? .7 : .3, x, y); if (Y >= 308 && Y < 350) { const k = Math.floor((z - 1250) / 24), w = 9; if (Math.abs((z - 1250) % 24 - 12) < w) return decRampaSK([[150, 120, 80], [210, 186, 140], [240, 226, 190]], .5 + ((z - 1250) % 24 - 12) / 20 + (Y > 344 ? .1 : 0) + (k % 3) * .05, x, y); } } }
    else { const Pz = Q.PIZARRA; if (z > Pz.z0 && z < Pz.z1 && Y > -Pz.y1 && Y < -Pz.y0) { const bd = Math.min(z - Pz.z0, Pz.z1 - z, Y + Pz.y1, -Pz.y0 - Y); if (bd < 10) return decRampaSK(M, .4 + (bd < 3 ? -.15 : 0), x, y);
        return decRampaSK([[24, 34, 30], [36, 48, 42], [52, 64, 58], [70, 82, 76]], .4 + N2(z * .02, Y * .02) * .3 + (hsh(x, y) < .05 ? .2 : 0), x, y); }
      /* las perchas con capas de viaje */
      if (z > 1300 && z < 1700 && Y > 180 && Y < 420) { for (const hz_ of [1360, 1480, 1600]) { const dz = z - hz_; if (Math.abs(dz) < 2.5 && Y > 400 && Y < 418) return [70, 56, 50]; const w = 30 + (400 - Y) * .12; if (Math.abs(dz) < w && Y < 400 && Y > 200 + hsh(hz_, 1) * 40) return decRampaSK([[[110, 60, 40], [160, 96, 60], [200, 140, 90]], [[50, 70, 100], [80, 110, 150], [130, 160, 200]], [[120, 110, 70], [170, 160, 110], [210, 200, 150]]][(hz_ / 120) % 3 | 0], .5 - dz / w * .3 + N2(z * .1, Y * .04) * .1, x, y); } } }
    return varHuesoDentroSK(z + (der ? 900 : 0), Y, x, y, .5 - (z > 1600 ? (z - 1600) / 200 * .15 : 0) - (z < -300 ? (-300 - z) / 200 * .2 : 0) - (Y < 30 ? .12 : 0), H_); });
  const izq = lado(false), der = lado(true);
  /* la pizarra: SALIDAS y las rutas en tiza (en la pared derecha, la textura va de z 1800 a 0) */
  { const g = der.c.getContext('2d'), Pz = Q.PIZARRA, cm3 = 3, X = z => Math.round((Q.Z1 - z) / cm3), Yp = y => Math.round((H_ + y) / cm3), x0 = X(Pz.z1) + 6, tiza = 'rgb(236,236,222)', roja = 'rgb(240,150,130)';
    const L = [['SALIDAS', tiza], ['PUERTO SECO   3', tiza], ['LAS SALINAS   5', tiza], ['EL POZO HONDO 4', tiza], ['VARADERO SUR 2', roja]];
    L.forEach(([s, col], i) => varTextoSK(g, s, x0, Yp(Pz.y0) + 6 + i * 16, i ? 1 : 2, col));
    g.fillStyle = roja; g.fillRect(x0 - 2, Yp(Pz.y0) + 6 + 3 * 16 + 3, varAnchoTextoSK('EL POZO HONDO 4', 1) + 4, 1); varTextoSK(g, 'CANCELADA', x0 + 30, Yp(Pz.y0) + 6 + 3 * 16 + 9, 1, roja);
    varTextoSK(g, 'NO SE FIA', x0, Yp(Pz.y1) - 14, 1, 'rgb(255,220,120)'); }
  /* el suelo: hueso del paladar, arena que entra por la puerta, la alfombra larga hasta el mostrador */
  const suelo = setTexPintaSK(1400, LZ, 2.5, (X, Zd, x, y) => { const Xw = X - 700, Zw = Q.Z1 - Zd, Mo = Q.MOSTRADOR;
    let c = varHuesoDentroSK(Xw * 1.3, Zw * .4 + 200, x, y, .5 - Math.pow(Math.abs(Xw) / 700, 4) * .2);
    /* las tablas de la tarima detrás del mostrador */
    if (Zw > Mo.z0 && Zw < 1500 && Xw > Mo.x0 - 60 && Xw < Mo.x1 + 60) { const tb = Math.floor(Zw / 22), e = (Zw / 22) % 1; c = decRampaSK(M, (e < .08 ? .15 : .5 + hsh(tb, 3) * .12) + N2(Xw * .02, Zw * .1) * .06, x, y); }
    /* la arena: un abanico desde la puerta y montoncitos en las esquinas */
    const da = Math.hypot(Xw * .8, (1800 - Zw) * 1.2) + N2(Xw * .01, Zw * .01) * 120; if (da < 420) c = mixc(c, decRampaSK(PAL_VAR_SK.arena, .7 - da / 1600, x, y), clamp((420 - da) / 160));
    for (const [ax, az] of [[-700, -200], [700, 100], [-700, 1800], [700, 1800]]) { const d = Math.hypot(Xw - ax, (Zw - az) * .8) + N2(Xw * .02, Zw * .02) * 50; if (d < 220) c = mixc(c, decRampaSK(PAL_VAR_SK.arena, .55, x, y), clamp((220 - d) / 80)); }
    /* la alfombra: de la entrada (cámara) al mostrador, con flecos */
    if (Math.abs(Xw - 60) < 170 && Zw > 120 && Zw < 820) { const ex = Math.abs(Xw - 60), A = [150, 54, 40], C2 = [214, 160, 80], dib = Math.abs(((ex + Math.abs(((Zw - 470) % 120 + 120) % 120 - 60)) % 60) - 30) < 6;
      c = ex > 160 ? mixc(A, [40, 20, 20], .4) : ex > 140 || dib ? mixc(C2, [255, 240, 210], .2) : decRampaSK([mixc(A, [0, 0, 0], .3), A, mixc(A, [255, 220, 180], .25)], .5 + N2(Xw * .2, Zw * .2) * .3, x, y); }
    if (Math.abs(Xw - 60) < 160 && ((Zw > 106 && Zw < 120) || (Zw > 820 && Zw < 834)) && Math.floor(Xw / 4) % 2) c = [230, 210, 170];
    /* la luz de las ventanas en el suelo (horneada: dos manchas cálidas) */
    for (const s of [-1, 1]) { const d = Math.hypot((Xw - s * 300) / 260, (Zw - 1180) / 300); if (d < 1) c = mixc(c, [255, 236, 196], (1 - d) * .35); }
    return c; });
  const techo = setTexPintaSK(1400, LZ, 5, (X, Zd, x, y) => { const Xw = X - 700, Zw = Q.Z1 - Zd, r_ = Math.hypot(Xw / 700, (Zw - 700) / 1100); return varHuesoDentroSK(Xw * .8 + Zw * .3, 760 + Zw * .05, x, y, .62 - r_ * .3 - (Math.abs(Math.sin(Math.atan2(Zw - 700, Xw) * 5)) < .03 ? .12 : 0), H_); });
  /* el mostrador: frente de tablas con una gota pintada y el tablero gastado */
  const frente = setTexPintaSK(520, 105, 1.5, (X, Yd, x, y) => { const Y = 105 - Yd; if (Y > 96) return decRampaSK(M, Y > 102 ? .8 : .45, x, y); if (Y < 8) return decRampaSK(M, .2, x, y);
    const tb = Math.floor(X / 40), e = (X / 40) % 1; let c = decRampaSK(M, (e < .05 ? .15 : .44 + hsh(tb, 7) * .14) + N2(X * .03, Y * .2) * .08, x, y);
    const dx = Math.abs(X - 260), dr = Math.hypot(X - 260, Y - 40), en = r_ => dr < r_ || (Y > 40 && Y < 40 + r_ * 2 && dx < r_ * (40 + r_ * 2 - Y) / (r_ * 2)); if (en(20)) c = en(16) ? mixc(VAR_AZUL_SK, [255, 255, 255], X < 254 && Y > 40 && Y < 56 ? .4 : 0) : [40, 50, 70];
    return c; });
  const tablero = setTexPintaSK(520, 60, 1.5, (X, Zd, x, y) => decRampaSK(M, .62 + N2(X * .05, Zd * .3) * .1 + ((X / 60) % 1 < .03 ? -.25 : 0) + (Math.hypot(X - 330, Zd - 30) < 14 ? -.18 : 0), x, y));
  /* lo de encima del mostrador: el libro de registro abierto, el tintero y la pluma, el sello, la campanilla y la balanza de gotas (1,25 cm) */
  const encima = decPiezaSK(420, 60, (g, w, h, F) => { const b = h - 1;
    F(20, b - 6, 90, 6, [236, 226, 200]); F(20, b - 7, 90, 1, [180, 160, 130]); F(64, b - 8, 2, 8, [150, 120, 90]); for (let i = 0; i < 6; i++) { F(26, b - 5 + i, 30, 1, i % 2 ? [236, 226, 200] : [140, 130, 120]); F(72, b - 5 + i, 30, 1, i % 2 ? [236, 226, 200] : [140, 130, 120]); } F(16, b - 3, 98, 3, [120, 40, 34]);
    F(126, b - 12, 12, 12, [40, 40, 60]); F(128, b - 14, 8, 2, [60, 60, 80]); for (let i = 0; i < 26; i++) F(132 + i * .4, b - 14 - i, 2, 1, i > 18 ? [240, 240, 240] : [220, 200, 160]);
    F(160, b - 14, 16, 14, [110, 70, 40]); F(158, b - 4, 20, 4, [150, 60, 50]); F(165, b - 22, 6, 9, [200, 160, 90]);
    for (let y = 0; y < 14; y++) { const ww = Math.round(11 * Math.sqrt(1 - (y / 14) ** 2)); F(210 - ww, b - 2 - y, ww * 2, 1, decRampaSK([[150, 110, 40], [210, 170, 70], [250, 220, 130]], .5 - y * .02 + (ww > 8 ? .1 : 0), y, 0)); } F(208, b - 18, 4, 3, [120, 90, 30]); F(198, b - 2, 24, 2, [110, 80, 30]);
    /* la balanza: brazo, platillos y unas gotas azules en uno */
    F(300, b - 50, 3, 50, [150, 120, 60]); F(290, b - 3, 24, 3, [120, 90, 50]); F(262, b - 50, 80, 3, [180, 150, 80]);
    for (const [px, dy] of [[270, 0], [334, 6]]) { F(px - 1, b - 48, 1, 26 + dy, [120, 100, 70]); F(px + 1, b - 48, 1, 26 + dy, [120, 100, 70]); F(px - 12, b - 22 + dy, 26, 3, [190, 150, 70]); }
    for (const [gx, gy] of [[262, 26], [270, 27], [278, 26], [266, 29]]) { F(gx, b - gy, 5, 4, [80, 150, 230]); F(gx + 1, b - gy, 2, 1, [200, 230, 255]); }
    /* la jarra de gotas (la caja de la oficina) */
    F(370, b - 30, 30, 30, [200, 220, 230]); F(372, b - 34, 26, 4, [150, 120, 80]); for (let i = 0; i < 14; i++) F(374 + (i * 7) % 24, b - 4 - Math.floor(i / 4) * 5, 5, 4, [60, 130, 220]); F(372, b - 28, 4, 24, [240, 250, 255]); });
  /* el tablón de los desaparecidos (1,25 cm por píxel): tablero de cañas sobre dos postes, seis carteles y restos de otros */
  const tablon = varTablonPintaSK();
  return (VAR_SK.sala = { sala: { suelo: suelo.T, techo: techo.T, fondo: fondo.T, izq: izq.T, der: der.T }, frente: frente.T, tablero: tablero.T, encima: decSprSK(encima, 1.25, .5), tablon }); }
/* EL TABLÓN: 400 × 370 cm con los postes; los carteles «DESAPARECIDO» con la cara de cada uno (el sexto, con cara de no esperárselo) */
function varTablonPintaSK() {
  const cm = 1.25, w = 320, h = 296, M = PAL_VAR_SK.madera, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(911);
  const F = (x, y, ww, hh, col) => { g.fillStyle = typeof col === 'string' ? col : cssc(col); g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(ww)), Math.max(1, Math.round(hh))); };
  /* los postes y el tablero (de y 70 a 370 cm: en píxeles, de 240 a 0) */
  for (const px of [22, w - 30]) { F(px, 40, 8, h - 40, M[2]); F(px, 40, 2, h - 40, M[4]); F(px + 6, 40, 2, h - 40, M[1]); F(px - 3, h - 4, 14, 4, M[1]); }
  for (let y = 0; y < 242; y++) for (let x = 6; x < w - 6; x++) { const k = Math.floor(x / 9), e = x % 9; F(x, y, 1, 1, decRampaSK(PAL_VAR_SK.barro, .5 + (e < 1 ? -.3 : e > 7 ? .12 : 0) + hsh(k, 5) * .15 + N2(x * .1, y * .02) * .1 - (y < 4 || y > 237 ? .25 : 0), x, y)); }
  F(4, 0, w - 8, 5, M[1]); F(4, 238, w - 8, 5, M[1]); F(4, 0, w - 8, 2, M[3]);
  /* papeles viejos debajo (esquinas que asoman) */
  for (let i = 0; i < 9; i++) { const x = 10 + r() * (w - 60), y = 8 + r() * 200, ww = 30 + r() * 30; F(x, y, ww, 34, mixc([220, 200, 160], [150, 120, 80], r() * .5)); }
  const caras = [
    /* 1 · el ojo gordo (un cíclope de gelatina) */
    (cx, cy, P) => { for (let y = -18; y <= 18; y++) for (let x = -20; x <= 20; x++) if (Math.hypot(x / 20, y / 18) < 1) P(cx + x, cy + y, Math.hypot(x / 20, y / 18) > .9 ? 2 : 0); for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) if (Math.hypot(x, y) < 8) P(cx + x, cy + y - 3, Math.hypot(x, y) < 3.5 ? 2 : Math.hypot(x, y) > 7 ? 2 : 0); for (let x = -6; x <= 6; x++) P(cx + x, cy + 11 + Math.round(Math.abs(x) * .3), 2); },
    /* 2 · el peludo de los colmillos y cuernos */
    (cx, cy, P) => { for (let y = -16; y <= 20; y++) for (let x = -22; x <= 22; x++) { const d = Math.hypot(x / 22, y / 18); if (d < 1) P(cx + x, cy + y, (x + y * 3) % 5 === 0 ? 2 : 1); } for (let i = 0; i < 12; i++) { P(cx - 16 - i * .6, cy - 14 - i, 2); P(cx - 15 - i * .6, cy - 14 - i, 2); P(cx + 16 + i * .6, cy - 14 - i, 2); P(cx + 15 + i * .6, cy - 14 - i, 2); }
      for (const s of [-1, 1]) { P(cx + s * 8, cy - 4, 2); P(cx + s * 8 + 1, cy - 4, 2); P(cx + s * 8, cy - 3, 2); for (let i = 0; i < 7; i++) { P(cx + s * 7, cy + 6 + i, 0); P(cx + s * 8, cy + 6 + i, 0); } } for (let x = -10; x <= 10; x++) P(cx + x, cy + 6, 2); },
    /* 3 · el lagarto del turbante */
    (cx, cy, P) => { for (let y = -6; y <= 10; y++) for (let x = -24; x <= 14; x++) if (Math.hypot((x + 4) / 20, y / 9) < 1) P(cx + x, cy + y, 0); for (let x = -24; x <= 14; x++) { P(cx + x, cy - 6 - Math.round(Math.max(0, 1 - Math.abs(x + 4) / 20) * 2), 2); P(cx + x, cy + 10, 2); }
      for (let y = -22; y <= -6; y++) for (let x = -10; x <= 12; x++) if (Math.hypot((x - 1) / 12, (y + 12) / 10) < 1) P(cx + x, cy + y, ((x + y) & 3) ? 1 : 2); P(cx + 6, cy - 2, 2); P(cx + 7, cy - 2, 2); for (let x = -22; x <= -4; x++) P(cx + x, cy + 3, 2); },
    /* 4 · el escarabajo de la bola */
    (cx, cy, P) => { for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) if (Math.hypot(x, y) < 12) P(cx - 10 + x, cy + 4 + y, Math.hypot(x, y) > 11 || (x === 0) ? 2 : 1); for (let y = -16; y <= 16; y++) for (let x = -16; x <= 16; x++) { const d = Math.hypot(x, y); if (d < 16 && d > 14.6) P(cx + 14 + x, cy + y, 2); }
      for (let i = 0; i < 6; i++) { P(cx - 16 - i, cy - 10 - i, 2); P(cx - 6 + i * .5, cy - 12 - i, 2); } P(cx - 14, cy - 2, 2); P(cx - 6, cy - 2, 2); },
    /* 5 · la seta (de las del capítulo 2, perdida en el desierto) */
    (cx, cy, P) => { for (let y = -20; y <= 0; y++) for (let x = -22; x <= 22; x++) if (Math.hypot(x / 22, (y + 2) / 18) < 1 && y < 0) P(cx + x, cy + y, ((x * x + y * 7) % 9) < 2 ? 2 : 1); for (let x = -22; x <= 22; x++) P(cx + x, cy, 2);
      for (let y = 1; y <= 18; y++) { P(cx - 10, cy + y, 2); P(cx + 10, cy + y, 2); } P(cx - 4, cy + 6, 2); P(cx + 4, cy + 6, 2); for (let x = -3; x <= 3; x++) P(cx + x, cy + 12 - (Math.abs(x) < 2 ? 1 : 0), 2); },
    /* 6 · EL QUE NO SE LO ESPERABA: ojos de plato, cejas arriba, la boca en O */
    (cx, cy, P) => { for (let y = -18; y <= 20; y++) for (let x = -18; x <= 18; x++) { const d = Math.hypot(x / 18, y / 20); if (d < 1 && d > .9) P(cx + x, cy + y, 2); }
      for (const s of [-1, 1]) { for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x, y); if (d < 6 && d > 4.8) P(cx + s * 8 + x, cy - 4 + y, 2); } P(cx + s * 8, cy - 4, 2); P(cx + s * 8 + 1, cy - 4, 2);
        for (let i = 0; i < 7; i++) P(cx + s * (4 + i), cy - 15 - Math.round(Math.sin(i / 6 * PI) * 3), 2); }
      for (let y = -6; y <= 6; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x / 5, y / 6); if (d < 1) P(cx + x, cy + 11 + y, d > .7 ? 2 : 1); }
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) P(cx + s * (20 + i * 2), cy - 12 + i * 3, 2); } ];
  const pos = [[26, 10], [122, 6], [218, 12], [24, 126], [120, 122], [220, 124]];
  pos.forEach(([px, py], i) => { const pw = 76, ph = 108, rot = (hsh(i, 9) - .5) * .08 + (i === 5 ? .1 : 0), cx = px + pw / 2, cy = py + ph / 2;
    g.save(); g.translate(cx, cy); g.rotate(rot); g.translate(-cx, -cy);
    const papel = i === 5 ? [246, 236, 206] : mixc([236, 222, 186], [206, 186, 140], hsh(i, 2) * .7); F(px + 2, py + 2, pw, ph, 'rgba(40,20,10,.35)'); F(px, py, pw, ph, papel);
    for (let k = 0; k < 40; k++) F(px + r() * pw, py + r() * ph, 1, 1, mixc(papel, [140, 110, 70], .4));
    if (i === 2) { g.fillStyle = cssc(PAL_VAR_SK.barro[2]); g.beginPath(); g.moveTo(px + pw, py + ph - 26); g.lineTo(px + pw - 22, py + ph); g.lineTo(px + pw, py + ph); g.fill(); }
    varTextoSK(g, 'DESAPARECIDO', px + 3, py + 3, 1, 'rgb(150,30,26)'); F(px + 3, py + 13, pw - 6, 1, 'rgb(150,30,26)');
    F(px + 6, py + 16, pw - 12, 58, mixc(papel, [255, 255, 255], .3)); F(px + 6, py + 16, pw - 12, 1, [120, 100, 80]); F(px + 6, py + 73, pw - 12, 1, [120, 100, 80]);
    const tinta = ['rgb(250,246,230)', 'rgb(170,150,120)', 'rgb(46,34,30)']; caras[i](cx, py + 45, (x, y, k) => F(x, y, 1, 1, tinta[k]));
    varTextoSK(g, i === 5 ? 'NO LO VIO' : 'RECOMPENSA', px + 3 + (i === 5 ? 11 : 4), py + 79, 1, 'rgb(46,34,30)'); varTextoSK(g, i === 5 ? 'VENIR' : ['3 GOTAS', '5 GOTAS', '2 GOTAS', '4 GOTAS', '1 GOTA'][i], px + 3 + (i === 5 ? 23 : 14), py + 92, 1, i === 5 ? 'rgb(46,34,30)' : 'rgb(30,80,160)');
    F(cx - 1, py + 2, 3, 3, [150, 150, 160]); F(cx, py + 2, 1, 1, [230, 230, 240]); g.restore(); });
  return { ...decSprSK(c, cm, .5) };
}
function calaveraSK(put_, t, o = {}) {
  if (o.vista === 'fuera') return varaderoSK(put_, t, { ...o, vista: undefined });
  const Q = VAR_CALAVERA_SK, C = varCalaveraSalaPintaSK(), P = varPiezasPintaSK(), luzV = clamp(o.luz ?? 1), kF = clamp(o.faroles ?? .6), polvo = o.polvo ?? 1; lightsBegin(); T0();
  if (o.temblor) tiembleSK(t, o.temblor);
  fill('rgb(40,28,22)');
  const R = { x0: Q.X0, x1: Q.X1, z0: Q.Z0, z1: Q.Z1, top: Q.TECHO }; setSalaSK(put_, C.sala, R);
  rinconSombra([Q.X0, Q.Z1], [Q.X1, Q.Z1], { h: 50, d: 50, a: .35 }); rinconSombra([Q.X0, Q.Z0], [Q.X0, Q.Z1], { h: 40, d: 40, a: .3 }); rinconSombra([Q.X1, Q.Z1], [Q.X1, Q.Z0], { h: 40, d: 40, a: .3 });
  /* el mostrador y lo de encima */
  const Mo = Q.MOSTRADOR; put_(Mo.z0, () => { varMostradorSK(Mo, C.frente, C.tablero, 1); if (Mo.z0 - CAM.z > 20) decBillSK(C.encima, (Mo.x0 + Mo.x1) / 2, Mo.y, (Mo.z0 + Mo.z1) / 2); });
  /* el tablón, sobre sus postes, con su sombra */
  { const T = Q.TABLON; put_(T.z, () => { if (T.z - CAM.z < 20) return; sombraContacto(T.x - 200, T.x + 200, T.z - 30, T.z + 60, { a: .3, r: 20 }); decBillSK(C.tablon, T.x, 0, T.z); }); }
  /* cajas y cántaros por los rincones */
  for (const [x, z, k] of Q.CAJAS) put_(z, () => { if (z - CAM.z < 20) return; sombraContacto(x - 60, x + 60, z - 30, z + 30, { a: .4, r: 14 }); box3({ x0: x - 55, x1: x + 55, y0: -90 - k * 10, y1: 0, z0: z - 40, z1: z + 40 }, { front: decRampaSK(PAL_VAR_SK.madera, .42 + k * .05, 0, 0), top: decRampaSK(PAL_VAR_SK.madera, .62, 0, 0), left: decRampaSK(PAL_VAR_SK.madera, .3, 0, 0), right: decRampaSK(PAL_VAR_SK.madera, .3, 0, 0) });
    if (k !== 1) decBillSK(P.cantaro[k % 3], x + 10, -90 - k * 10, z); });
  for (const [x, z, i] of [[-520, 1680, 0], [-430, 1700, 1], [470, 300, 2], [-640, 260, 1]]) put_(z, () => { if (z - CAM.z < 20) return; sombraContacto(x - 30, x + 30, z - 14, z + 14, { round: true, a: .4, r: 10 }); decBillSK(P.cantaro[i], x, 0, z); });
  /* los haces de luz de las cuencas y de la puerta, con polvo que flota */
  for (const [vx, vy, , ry] of Q.VENTANAS) { put_(Q.Z1 - 3, () => setRayoVentanaSK(vx, vy, Q.Z1, ry * .8, [255, 226, 170], luzV, 760, -vx * .35)); const p = PJ(vx, vy, Q.Z1), s = PS(Q.Z1); LGT(p[0], p[1], 520 * s, '255,224,170', .5 * luzV); }
  { const p = PJ(0, -120, Q.Z1), s = PS(Q.Z1); LGT(p[0], p[1], 420 * s, '255,230,180', .45 * luzV); put_(Q.Z1 - 4, () => setRayoVentanaSK(0, -150, Q.Z1, 110, [255, 230, 180], .7 * luzV, 600, 0)); }
  decCharcoSK(0, 0, 1350, 600, [255, 220, 160], .25 * luzV);
  if (polvo > 0) put_(1200, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 46; i++) { const h = q => hsh(i, q + 70), s_ = h(0) < .5 ? -1 : 1, u = h(1), x = s_ * 380 * (1 - u) + s_ * u * 120 + Math.sin(t * .3 + i) * 30, y = lerp(-560, -40, u) + Math.sin(t * .25 + h(3) * 9) * 20, z = Q.Z1 - u * 700, p = PJ(x, y, z), rr = Math.max(1 / U, 1.6 * PS(z));
    if (z - CAM.z < 20) continue; ctx.fillStyle = `rgba(255,236,190,${.35 * polvo * luzV * (.5 + .5 * Math.sin(t * 1.7 + i))})`; ctx.fillRect(p[0], p[1], rr, rr); } ctx.restore(); });
  /* los faroles de vidrio azul */
  for (const F of Q.FAROLES) put_(F.z - 1, () => varFarolSK(t, F, kF, P));
  const fin = decCierreSK(o, { tono: [255, 226, 190], vig: .78, antesLuz: () => { tint([255, 200, 150], .12, 'soft-light'); tint([120, 90, 80], .12, 'multiply'); } });
  /* la luz: cálida de las ventanas al fondo, más a la sombra cerca de la cámara */
  const luz = (x, y, z) => ({ k: clamp(.25 + z / Q.Z1 * .45) * luzV, col: [255, 214, 160] });
  const luzSK = (x, y, z) => { const k = clamp(.3 + z / Q.Z1 * .5) * luzV; return [.86 + k * .1, { col: [255, 210, 150], a: .1 + .14 * k, modo: 'screen' }]; };
  return decConItemsSK({ fin, luz, luzSK, mostrador: Mo, tablon: Q.TABLON, patrona: Q.PATRONA, cliente: Q.CLIENTE, ventanas: Q.VENTANAS, faroles: Q.FAROLES }, put_, t, o);
}

/* =====================================================================
   LA BARRIGA DE LA VIEJA (barrigaSK): una cueva viva. Las mismas medidas que el respaldo de la escena (BAL_SK.BA de 60_ballena.js), para
   que sus cámaras y sus sitios valgan: suelo de carne y 0, paredes en x ±720, techo y −900, de z 0 (la boca, detrás de la cámara) a 4200.
   Las costillas son vigas (arcos de hueso forrados de carne) en VIGAS; las algas brillan en verde (ALGAS [x, y, z, r]) con una luz que
   recorre la cueva; los charcos de jugo (JUGO [x, z, r]) burbujean; lo tragado en años (COSAS); la empuñadura de la espada vieja de SKI
   la dibuja K2 en EMPUNADURA; LA CAMPANILLA cuelga al fondo (CAMPANILLA: de y0 a la punta y1) delante del cuello de la garganta (GARGANTA).
   o: { luz (0…1: las algas encendidas; si no, o.algas: t0 en que se encienden, de cerca a lejos, en 2,8 s; de serie 1),
        traga (t0: el suelo corre hacia el fondo, una ola de carne lo recorre en 2,2 s), contrae (t0: tres apretones, t0, t0 + 1,1 y
        t0 + 2,2, el último un temblor), estornudo (t0; de serie contrae + 4: el aire sale de lo hondo hacia la cámara),
        cosas (true: lo tragado; si la escena dibuja lo suyo, balCosasSK, de serie no), temblor, items, post, tono }
   D: { fin, luz, luzSK, campanilla(t) → {x, y, z, r, ang, clava: [x, y, z]}, traga(t) → {k, dz, ola}, aprieta(t) → 0…1, algas (0…1),
        vigas, jugo, cosas, empunadura }
   ===================================================================== */
const VAR_BARRIGA_SK = { X: 720, TECHO: -900, Z0: -800, Z1: 4200, VIGAS: [300, 720, 1140, 1560, 1980, 2400, 2820, 3240, 3660],
  JUGO: [[60, 1150, 120], [-380, 1700, 160], [300, 2300, 180], [-120, 2900, 140]], CAMPANILLA: { x: 0, z: 2700, y0: -900, y1: -240, r: 110 }, GARGANTA: 3050,
  EMPUNADURA: [210, 1180], SKI: [-160, 1250],
  COSAS: { cantaros: [[-420, 1500, 0, .3], [-360, 1560, 1, -1.3], [470, 2600, 2, 0], [-520, 2200, 0, 1.5]], carreta: [-330, 2050], cartel: [420, 1820], espinas: [280, 1380], bota: [-210, 1640] },
  ALGAS: [] };
/* las algas: matas en las paredes (x ±720), en el techo y al pie de las paredes; las mismas se pintan en las texturas */
(() => { const r = mulberry32(4242), A = VAR_BARRIGA_SK.ALGAS; for (let i = 0; i < 34; i++) { const z = 150 + r() * 3900, s = r(); if (s < .62) A.push([(r() < .5 ? -1 : 1) * 720, -60 - r() * 780, z, 50 + r() * 70]);
  else if (s < .82) A.push([(r() - .5) * 1300, -900, z, 60 + r() * 80]); else A.push([(r() < .5 ? -1 : 1) * (560 + r() * 140), 0, z, 40 + r() * 60]); } })();
const PAL_CARNE_SK = { carne: [[22, 6, 12], [40, 12, 20], [62, 20, 30], [90, 32, 42], [124, 50, 58], [160, 76, 80], [196, 110, 110]],
  hueso: [[34, 12, 18], [60, 26, 32], [92, 50, 52], [128, 80, 76], [164, 116, 102], [196, 152, 132], [222, 190, 170]],
  alga: [[20, 70, 40], [40, 130, 70], [90, 200, 110], [170, 250, 170], [230, 255, 220]], jugo: [[40, 52, 12], [78, 100, 22], [130, 160, 40], [196, 226, 110]] };
/* la carne: pliegues, venas, brillo mojado; una mata de algas si (X, Y, Z) cae en una */
function varCarneSK(u, v, x, y, v0, alg) {
  const C = PAL_CARNE_SK, f = Math.sin(u * .045 + N2(u * .004, v * .006) * 7), pl = f > .75 ? .16 : f < -.5 ? -.12 : 0, vena = Math.abs(N2(u * .012, v * .012) - .5) < .012;
  let c = decRampaSK(C.carne, v0 + pl + N2(u * .03, v * .03) * .1 + FBM(u * .003, v * .003, 2) * .14, x, y);
  if (vena) c = mixc(c, [110, 40, 90], .6);
  if (f > .95 && hsh(x * 3, y * 5) < .05) c = [220, 150, 150];
  /* las algas: hebras que cuelgan y puntitos que brillan alrededor */
  if (alg) { const a = alg(); if (a > 0) { const e = Math.abs(Math.sin(u * .22 + N2(u * .02, v * .04) * 9)), fil = e < a * .5 && N2(u * .05, v * .02) < a + .2; if (fil) c = decRampaSK(C.alga, clamp(.15 + a * 1.1 - e + (hsh(x, y) < .05 ? .35 : 0)), x, y); else if (hsh(x * 7, y * 3) < a * .07) c = C.alga[3]; else if (a > .2) c = mixc(c, C.alga[0], (a - .2) * .5); } }
  return c;
}
function varBarrigaPintaSK() {
  if (VAR_SK.barriga) return VAR_SK.barriga; const Q = VAR_BARRIGA_SK, A = Q.ALGAS, H_ = -Q.TECHO, L = Q.Z1 - Q.Z0;
  /* cuánto alga hay en un punto (para pintarla donde se enciende la luz) */
  const alga = (fx, fy, fz) => () => { let a = 0; for (const [x, y, z, r] of A) { const d = Math.hypot(fx(x) , fy(y), fz(z)) / r; if (d < 1.4) a = Math.max(a, (1.4 - d) / 1.4); } return a * .9; };
  const pared = s => setTexPintaSK(L, H_, 4, (Zc, Yd, x, y) => { const z = s > 0 ? Q.Z1 - Zc : Q.Z0 + Zc, Y = H_ - Yd;
    return varCarneSK(z, Y * 1.6, x, y, .42 - Math.pow(Y / H_, 2) * .15 - (Y < 40 ? .12 : 0) - clamp((z - 3300) / 900) * .3, alga(ax => ax * s > 0 ? 0 : 999, ay => ay + Y, az => az - z)); });
  const izq = pared(-1), der = pared(1);
  const techo = setTexPintaSK(Q.X * 2, L, 6, (X, Zd, x, y) => { const Xw = X - Q.X, z = Q.Z1 - Zd; return varCarneSK(Xw * 1.4 + 900, z, x, y, .36 - Math.abs(Xw) / Q.X * .1 - clamp((z - 3300) / 900) * .3, alga(ax => ax - Xw, ay => ay === -900 ? 0 : 999, az => az - z)); });
  /* el suelo: pliegues a lo ancho (el que traga), los charcos de jugo, arena tragada, espinas y monedas viejas */
  const suelo = setTexPintaSK(Q.X * 2, L, 4, (X, Zd, x, y) => { const Xw = X - Q.X, z = Q.Z1 - Zd;
    let c = varCarneSK(z * 1.2 + 4000, Xw * .7, x, y, .46 - Math.pow(Math.abs(Xw) / Q.X, 3) * .18 - clamp((z - 3300) / 900) * .3, alga(ax => ax - Xw, ay => ay === 0 ? 0 : 999, az => az - z));
    const ar = N2(Xw * .004, z * .003); if (ar > .62) c = mixc(c, decRampaSK(PAL_VAR_SK.arena, .45 + (ar - .62) * 1.5, x, y), clamp((ar - .62) * 6) * .8);
    for (const [jx, jz, jr] of Q.JUGO) { const d = Math.hypot(Xw - jx, (z - jz) * 1.3) / (jr * (1 + (N2(Xw * .01, z * .01) - .5) * .3)); if (d < 1.15) { if (d > 1) { c = mixc(c, [150, 170, 60], .35); break; }
      c = decRampaSK(PAL_CARNE_SK.jugo, .4 + (1 - d) * .3 + (Math.sin(Xw * .08 + z * .05) > .93 && hsh(x, y) < .5 ? .35 : 0) - (z > jz + jr * .2 ? .12 : 0), x, y); break; } }
    if (hsh(Math.floor(Xw / 40), Math.floor(z / 40)) < .012) { const ux = ((Xw % 40) + 40) % 40 - 20, uz = ((z % 40) + 40) % 40 - 20; if (Math.abs(uz - ux * .3) < 1.2 && Math.abs(ux) < 16) c = [220, 210, 186]; if (Math.hypot(ux, uz) < 4) c = hsh(Xw, z) < .5 ? [210, 170, 70] : [80, 140, 210]; }
    return c; });
  const fondo = setTexPintaSK(Q.X * 2, H_, 6, (X, Yd, x, y) => { const Xw = X - Q.X, Y = H_ - Yd, e = Math.hypot(Xw / 420, (Y - 330) / 330); return varCarneSK(Xw + 9000, Y, x, y, .15 + clamp(e - .6) * .2, null); });
  /* las costillas forradas de carne (dos variantes) */
  const arcos = [varArcoPintaSK(0, PAL_CARNE_SK.hueso, 41, true), varArcoPintaSK(1, PAL_CARNE_SK.hueso, 58, true)];
  /* lo tragado: la carreta volcada, el cartel de una caravana, las espinas de un pez, una bota (1,5 cm) */
  const M = PAL_VAR_SK.madera;
  const carreta = decPiezaSK(170, 110, (g, w, h, F) => { for (let i = 0; i < 6; i++) F(20 + i * 2, 30 + i * 10, 120, 9, decRampaSK(M, .4 + hsh(i, 2) * .2, i, 0)); F(18, 28, 6, 70, M[1]); F(138, 28, 6, 70, M[1]);
    for (const [cx, cy, R] of [[40, 82, 26], [140, 72, 22]]) for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y); if (d < R && (d > R - 4 || Math.abs(x) < 2 || Math.abs(y) < 2 || Math.abs(x - y) < 2)) F(cx + x, cy + y, 1, 1, decRampaSK(M, d > R - 4 ? .3 : .5, x, y)); }
    F(140, 66, 30, 4, M[2]); });
  const cartel = decPiezaSK(130, 120, (g, w, h, F) => { F(60, 30, 8, 90, M[1]); F(61, 30, 2, 90, M[3]); F(4, 6, 122, 40, M[3]); F(4, 6, 122, 3, M[4]); F(4, 43, 122, 3, M[1]); for (let k = 0; k < 4; k++) F(4, 15 + k * 8, 122, 1, M[2]);
    varTextoSK(g, 'CARAVANAS', 10, 7, 1, 'rgb(60,36,24)'); varTextoSK(g, 'DEL SUR', 22, 23, 1, 'rgb(140,40,30)'); F(108, 30, 14, 6, M[3]); });
  const espinas = decPiezaSK(120, 40, (g, w, h, F) => { const c = [226, 216, 196]; F(14, 22, 92, 3, c); for (let i = 0; i < 11; i++) { const x = 22 + i * 7, l = 14 - Math.abs(i - 5) * 1.2; for (let k = 0; k < l; k++) { F(x - k * .3, 22 - k, 1, 1, c); F(x - k * .3, 25 + k, 1, 1, c); } }
    for (let y = -10; y <= 10; y++) for (let x = 0; x < 14; x++) if (Math.hypot(x - 6, y) < 10 - x * .3 && Math.hypot(x - 6, y) > 7 - x * .3) F(102 + x, 23 + y, 1, 1, c); F(106, 18, 3, 3, [40, 20, 20]);
    for (let k = 0; k < 10; k++) { F(4 + k, 22 - k, 1, 1, c); F(4 + k, 25 + k, 1, 1, c); } });
  const bota = decPiezaSK(60, 56, (g, w, h, F) => { const B = [[50, 30, 20], [90, 56, 34], [130, 86, 52]]; F(8, 4, 24, 40, B[1]); F(8, 4, 5, 40, B[2]); F(8, 36, 46, 14, B[1]); F(30, 36, 24, 4, B[2]); F(6, 48, 50, 6, B[0]); F(6, 2, 28, 4, B[0]);
    for (let i = 0; i < 5; i++) F(22, 10 + i * 6, 6, 1, [200, 190, 160]); });
  return (VAR_SK.barriga = { sala: { suelo: suelo.T, techo: techo.T, fondo: fondo.T, izq: izq.T, der: der.T }, arcos, carreta: decSprSK(carreta, 1.5, .5), cartel: decSprSK(cartel, 1.5, .5), espinas: decSprSK(espinas, 1.5, .5), bota: decSprSK(bota, 1.5, .5) }); }
/* los tiempos de la barriga */
function varTragaSK(t, t0) { if (t0 == null || t < t0) return { k: 0, dz: 0, ola: -1e4 }; const a = t - t0, u = clamp(a / 2.2); return { k: Math.sin(PI * clamp(a / 2.6)), dz: 300 * sm(clamp(a / 2.6)), ola: lerp(-300, 4500, u) }; }
function varAprietaSK(t, t0) { if (t0 == null || t < t0) return 0; let k = 0; for (const [d, A, w] of [[0, 1, .7], [1.1, 1, .7], [2.2, .5, 1.4]]) { const a = t - t0 - d; if (a >= 0 && a < w) k = Math.max(k, A * Math.sin(PI * a / w) * (d === 2.2 ? .6 + .4 * Math.sin(a * 40) : 1)); } return k; }
function varCampanillaSK(t, o = {}) {
  const C = VAR_BARRIGA_SK.CAMPANILLA, L = C.y1 - C.y0, ap = varAprietaSK(t, o.contrae), es = o.estornudo != null && t >= o.estornudo ? t - o.estornudo : -1, tr = varTragaSK(t, o.traga).k;
  const ang = .05 * Math.sin(t * 1.3) + .02 * Math.sin(t * 3.1) + ap * .12 * Math.sin(t * 9) + tr * .18 * Math.sin(t * 4) + (es >= 0 ? -.5 * Math.exp(-es * 2.2) * Math.cos(es * 8) : 0);
  const at = u => [C.x + Math.sin(ang) * L * u, C.y0 + Math.cos(ang) * L * u];
  const [cx, cy] = at(.86), [tx, ty] = at(1); return { x: tx, y: ty, z: C.z, r: C.r, ang, en: at, clava: [cx, cy, C.z - 40] };
}
function barrigaSK(put_, t, o = {}) {
  const Q = VAR_BARRIGA_SK, B = varBarrigaPintaSK(), P = varPiezasPintaSK(); lightsBegin(); T0();
  const est = o.estornudo ?? (o.contrae != null ? o.contrae + 4 : null), oo = { ...o, estornudo: est };
  const luz = clamp(typeof o.luz === 'number' ? o.luz : o.algas != null ? sm(clamp((t - o.algas) / 2.8)) : 1);
  const algaK = z => clamp(typeof o.luz === 'number' ? o.luz : o.algas != null ? sm(clamp((t - o.algas - z / Q.Z1 * 1.6) / 1.2)) : 1);
  const tr = varTragaSK(t, o.traga), ap = varAprietaSK(t, o.contrae), es = est != null && t >= est ? t - est : -1, sq = 1 - ap * .1;
  if (o.temblor) tiembleSK(t, o.temblor);
  fill('rgb(8,2,4)');
  /* la sala (el suelo corre con lo que traga; las paredes aprietan) */
  const X = Q.X * sq; decNitSK(() => { hplane(B.sala.suelo, -X, X, Q.Z0 + tr.dz, Q.Z1 + tr.dz, 0); hplane(B.sala.techo, -X, X, Q.Z0, Q.Z1, Q.TECHO); });
  put_(Q.Z1 + 2, () => decNitSK(() => vplane(B.sala.fondo, [-X, Q.Z1], [X, Q.Z1], Q.TECHO, 0)));
  put_(Q.Z1 + 1, () => decNitSK(() => { decParedSK(B.sala.izq, -X, Q.Z0, Q.Z1, Q.TECHO, 0, 1, { lejos: 6000 }); decParedSK(B.sala.der, X, Q.Z0, Q.Z1, Q.TECHO, 0, -1, { lejos: 6000 }); }));
  /* la ola de carne que corre por el suelo al tragar */
  if (tr.k > 0) put_(Q.Z1, () => { for (const [dz, col, a] of [[0, [200, 110, 110], .35], [90, [20, 4, 8], .5]]) { const z0 = tr.ola + dz - 60, z1 = tr.ola + dz + 60; if (z1 - CAM.z < 20) continue; const Pp = poly3([[-X, -.5, Math.max(z0, CAM.z + 15)], [X, -.5, Math.max(z0, CAM.z + 15)], [X, -.5, z1], [-X, -.5, z1]]); if (Pp) { ctx.fillStyle = cssc(col, a * tr.k); ctx.fill(Pp); } } });
  /* el cuello de la garganta: un arco de carne con el agujero negro en medio */
  put_(Q.GARGANTA, () => { const z = Q.GARGANTA; if (z - CAM.z < 30) return; const s = PS(z), a = PJ(-X, Q.TECHO, z), b = PJ(X, 0, z), c = PJ(0, -330, z), rx = 420 * s * (1 - ap * .25), ry = 330 * s * (1 - ap * .2);
    const g = ctx.createRadialGradient(c[0], c[1], rx * .9, c[0], c[1], rx * 2.2); g.addColorStop(0, 'rgb(96,30,42)'); g.addColorStop(1, 'rgb(30,8,14)');
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.ellipse(c[0], c[1], rx, ry, 0, 0, TAU); ctx.fillStyle = g; ctx.fill('evenodd');
    ctx.strokeStyle = 'rgba(230,150,150,.35)'; ctx.lineWidth = Math.max(1 / U, 6 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1] + 4 * s, rx + 8 * s, ry + 8 * s, 0, PI * 1.05, PI * 1.95); ctx.stroke();
    for (let i = 0; i < 9; i++) { const an = PI + i / 8 * PI, r1 = 1.05 + hsh(i, 3) * .3; ctx.strokeStyle = 'rgba(20,4,8,.5)'; ctx.beginPath(); ctx.moveTo(c[0] + Math.cos(an) * rx * 1.02, c[1] + Math.sin(an) * ry * 1.02); ctx.lineTo(c[0] + Math.cos(an) * rx * r1 * 1.4, c[1] + Math.sin(an) * ry * r1 * 1.4); ctx.stroke(); }
    ctx.restore(); });
  /* las costillas-vigas */
  Q.VIGAS.forEach((z, i) => { const d = Math.exp(-Math.pow((z - tr.ola) / 400, 2)) * tr.k; put_(z, () => varArcoSK(B.arcos[i % 2], z, .6, i % 2 === 1, { pal: PAL_CARNE_SK.hueso, sx: 1.14 * sq * (1 - d * .1) * (1 + (es >= 0 ? .02 * Math.sin(es * 30) * Math.exp(-es * 2) : 0)) })); });
  /* los hilos de baba que cuelgan del techo */
  put_(Q.Z1 - 10, () => { ctx.save(); for (let i = 0; i < 14; i++) { const h = q => hsh(i, q + 300), z = 400 + h(1) * 3200, x = (h(2) - .5) * 1100 * sq, Lb = 80 + h(3) * 260 + Math.sin(t * .7 + i) * 20, sw = Math.sin(t * 1.1 + i * 2) * 12 + (es >= 0 ? -60 * Math.exp(-es * 2) : 0);
      if (z - CAM.z < 30) continue; const a = PJ(x, Q.TECHO, z), b = PJ(x + sw, Q.TECHO + Lb, z), s = PS(z); ctx.strokeStyle = 'rgba(220,180,170,.35)'; ctx.lineWidth = Math.max(1 / U, 2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0], (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke();
      ctx.fillStyle = 'rgba(236,210,200,.6)'; ctx.beginPath(); ctx.ellipse(b[0], b[1], 4 * s, 6 * s, 0, 0, TAU); ctx.fill(); } ctx.restore(); });
  /* los charcos de jugo: brillo y burbujas */
  for (const [jx, jz, jr] of Q.JUGO) { const z = jz + tr.dz; put_(z + jr, () => { if (z - CAM.z < 30) return; ctx.save(); for (let k = 0; k < 7; k++) { const h = q => hsh(k + jx, q), per = 1.2 + h(1) * 1.6, u = ((t + h(2) * per) % per) / per, bx = jx + (h(3) - .5) * jr * 1.2, bz = z + (h(4) - .5) * jr * .8, s = PS(bz), p = PJ(bx, -1, bz), r = (3 + h(5) * 6) * s * (u < .85 ? .4 + u : 1.4);
      if (u < .85) { ctx.fillStyle = 'rgba(220,250,150,.55)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - r * .5, r, r * .8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,230,.8)'; ctx.fillRect(p[0] - r * .4, p[1] - r, Math.max(1 / U, r * .3), Math.max(1 / U, r * .3)); }
      else { ctx.strokeStyle = `rgba(230,255,180,${(1 - u) * 4})`; ctx.lineWidth = Math.max(1 / U, s); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.8, r * .6, 0, 0, TAU); ctx.stroke(); } } ctx.restore(); });
    const p = PJ(jx, 0, z), s = PS(z); LGT(p[0], p[1], jr * 2.2 * s, '190,240,90', .1 * (.4 + .6 * luz)); }
  /* lo tragado en años */
  const cosas = o.cosas ?? (typeof balCosasSK !== 'function'), Cs = Q.COSAS, cae = (x, z, S, rot, k = 1) => { const zz = z + tr.dz; put_(zz, () => { if (zz - CAM.z < 20) return; sombraContacto(x - 60 * k, x + 60 * k, zz - 20, zz + 20, { round: true, a: .5, r: 14 }); decBillSK(S, x, 0, zz, { k, rot, px: 0, py: 0 }); }); };
  if (cosas) { for (const [x, z, i, rot] of Cs.cantaros) cae(x, z, P.cantaro[i], rot * .3); cae(...Cs.carreta, B.carreta, -.12, 1.2); cae(...Cs.cartel, B.cartel, .35); cae(...Cs.espinas, B.espinas, 0); cae(...Cs.bota, B.bota, -.4); }
  /* LA CAMPANILLA */
  const Cp = varCampanillaSK(t, oo), Cc = Q.CAMPANILLA; put_(Cc.z, () => { const z = Cc.z; if (z - CAM.z < 30) return; const s = PS(z), Lc = Cc.y1 - Cc.y0, pts = [];
    const w = u => (u < .45 ? lerp(120, 62, sm(u / .45)) : 62 + 50 * Math.sin(clamp((u - .45) / .55) * PI * .62)) * (1 - ap * .15), dir = [Math.sin(Cp.ang), Math.cos(Cp.ang)], nrm = [dir[1], -dir[0]];
    for (let i = 0; i <= 24; i++) { const u = i / 24, [x, y] = Cp.en(u), ww = u > .92 ? w(u) * Math.sqrt(Math.max(0, 1 - ((u - .92) / .08) ** 2)) : w(u), q = PJ(x + nrm[0] * ww, y + nrm[1] * ww, z); pts.push(q); }
    for (let i = 24; i >= 0; i--) { const u = i / 24, [x, y] = Cp.en(u), ww = u > .92 ? w(u) * Math.sqrt(Math.max(0, 1 - ((u - .92) / .08) ** 2)) : w(u), q = PJ(x - nrm[0] * ww, y - nrm[1] * ww, z); pts.push(q); }
    const [mx, my] = Cp.en(.75), c = PJ(mx, my, z), g = ctx.createRadialGradient(c[0] - 30 * s, c[1] - 40 * s, 10 * s, c[0], c[1], 260 * s); g.addColorStop(0, 'rgb(220,110,120)'); g.addColorStop(.5, 'rgb(160,50,70)'); g.addColorStop(1, 'rgb(70,14,30)');
    ctx.save(); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.clip();
    /* el brillo mojado (una raya a la izquierda) y dos venas */
    ctx.strokeStyle = 'rgba(255,220,220,.55)'; ctx.lineWidth = 6 * s; ctx.beginPath(); for (let i = 3; i <= 22; i++) { const u = i / 24, [x, y] = Cp.en(u), q = PJ(x + nrm[0] * w(u) * .55, y + nrm[1] * w(u) * .55, z); i === 3 ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]); } ctx.stroke();
    ctx.strokeStyle = 'rgba(90,20,60,.6)'; ctx.lineWidth = 2 * s; for (const sd of [-.3, .25]) { ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 24, [x, y] = Cp.en(u), q = PJ(x + nrm[0] * w(u) * (sd + Math.sin(u * 12 + sd * 9) * .12), y, z); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
    ctx.restore(); const tp = PJ(Cp.x, Cp.y, z); LGT(tp[0], tp[1], 260 * s, '255,140,150', .12 * (.4 + luz * .6)); });
  /* las algas: luz verde que recorre la cueva (y se enciende de cerca a lejos) */
  Q.ALGAS.forEach(([x, y, z, r], i) => { if (z - CAM.z < 30) return; const k = algaK(z) * (.55 + .45 * Math.sin(t * 1.6 - z * .0025 + i * .7)) * (1 + ap * .6) * (es >= 0 && es < .6 ? 1 + Math.sin(es * 40) * .4 : 1), xx = Math.sign(x) * Math.min(Math.abs(x), X), p = PJ(xx, y, z), s = PS(z);
    LGT(p[0], p[1], r * 5 * s, '90,255,140', .34 * k); LGF(p[0], p[1], r * .9 * s, '200,255,200', .16 * k); });
  /* el estornudo: el aire sale de lo hondo hacia la cámara (rayas de polvo) */
  if (es >= 0 && es < 2.4) put_(CAM.z + 40, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const a = es; for (let i = 0; i < 70; i++) { const h = q => hsh(i, q + 600), z1 = Q.GARGANTA - ((a * 2600 + h(1) * 3000) % 3000), z0 = z1 + 260 + h(2) * 300, x = (h(3) - .5) * 1300, y = -40 - h(4) * 780;
      if (z1 - CAM.z < 20) continue; const p0 = PJ(x, y, z0), p1 = PJ(x * 1.05, y, z1), s = PS(z1); ctx.strokeStyle = `rgba(255,236,206,${.22 * clamp(1 - a / 2.4)})`; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); } ctx.restore(); });
  const fin = decCierreSK(oo, { tono: [200, 255, 214], vig: .86, antesLuz: () => { tint([60, 40, 50], (1 - luz) * .6 + .3, 'multiply'); tint([30, 40, 34], (1 - luz) * .6, 'multiply'); if (ap > 0) tint([120, 20, 30], ap * .2, 'multiply'); } });
  const luzF = (x, y, z) => ({ k: luz * .6, col: [120, 255, 160] });
  const luzSK = (x, y, z) => [.42 + .4 * luz - ap * .1, { col: [120, 255, 160], a: .08 + .2 * luz * (.7 + .3 * Math.sin(t * 1.6 - z * .0025)), modo: 'screen' }];
  return decConItemsSK({ fin, luz: luzF, luzSK, algas: luz, campanilla: tt => varCampanillaSK(tt, oo), traga: tt => varTragaSK(tt, o.traga), aprieta: tt => varAprietaSK(tt, o.contrae), vigas: Q.VIGAS, jugo: Q.JUGO, cosas: Q.COSAS, empunadura: Q.EMPUNADURA }, put_, t, oo);
}

/* =====================================================================
   ENCUADRES Y BANCO DE PRUEBAS
   VAR_ENC_SK[sitio][plano] = argumentos de cEnc(x, z, ps, yc, sy, cz, cy) (también copiados en DEC_ENC_SK). varPruebaSK(sitio, t, o) dibuja
   el decorado con o.plano y a SKI en o.ski [[x, z, {opciones de skiSK}], …] con la luz del decorado (y o.brusca, o.pliego).
   ===================================================================== */
const VAR_ENC_SK = {
  varadero: { general: [0, 1000, .22, -700, 120, -8000, -3200], frente: [300, 0, .25, -820, 10, -4300, -420], lado: [-4000, 2000, .2, -700, 40, -5000, -900], duna: [-200, -2900, 1.0, -110, 140, -4100, -260], cartel: [-1750, -350, 1.7, -230, 30, -1300, -150],
    entrada: [-900, 600, .55, -500, 60, -2600, -170], calle: [0, 3600, .62, -330, 40, 1500, -165], mercado: [0, 3300, .42, -560, 30, 1450, -190],
    puestos: [300, 2700, 1.05, -120, 70, 1700, -150], tenazas: [250, 3500, 1.25, -150, 80, 2700, -150], puesto: [330, 3480, 1.9, -170, 40, 3000, -150],
    calavera: [0, 0, .55, -520, 40, -2200, -170], alto: [0, 3200, .5, -400, 120, 1500, -1200], contra: [0, 3200, .5, -900, -200, 1700, -60] },
  calavera: { general: [0, 1200, .7, -300, -20, -500, -190], mostrador: [120, 900, 1.5, -110, 60, 200, -140], tablon: [-560, 1100, 2.1, -220, 0, 500, -210],
    ventanas: [0, 1800, .62, -470, -40, 300, -300], mapa: [350, 900, .6, -330, -20, -400, -300], pizarra: [-350, 900, .6, -330, -20, -400, -300],
    puerta: [60, 1400, 1.1, -200, 60, 500, -140] },
  barriga: { general: [0, 2000, .5, -380, 40, -300, -160], oscuro: [-160, 1250, 2.2, -40, 40, 700, -60], cosas: [-620, 1900, 1.25, -80, 90, 600, -110],
    charco: [-380, 1700, 1.8, -10, 80, 900, -70], empunadura: [210, 1180, 4, -10, 60, 1000, -40], campanilla: [0, 2700, .9, -560, 0, 1500, -320],
    fondo: [0, 3000, .55, -450, 20, 600, -300], suelo: [0, 1500, 1.0, 0, 200, 300, -60] },
};
function varPruebaSK(sitio, t, o = {}) {
  const E = VAR_ENC_SK[sitio] || {}, pl = (o.plano && typeof o.plano === 'object') ? o.plano : E[o.plano] || Object.values(E)[0]; camSet(Array.isArray(pl) ? cEnc(...pl) : pl); fill('#000');
  const fn = { varadero: varaderoSK, calavera: calaveraSK, barriga: barrigaSK }[sitio];
  if (!fn) return; const sk = o.ski || [];
  fn(put, t, { ...o, actores: sitio === 'varadero' ? sk.map(([x, z]) => [x, z, 130, 40]) : undefined, items: (put_, tt, D) => { if (o.extra) o.extra(put_, tt, D);
    for (const [x, z, so = {}] of sk) { const y = so.y ?? 0; if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { parches: ['pecho', 'brazo', 'hombro'], ...so, luz: D.luzSK(x, -y - 80, z) }); }
    for (const [x, z, so = {}] of o.brusca || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { anim: 'masticar', ...so, luz: D.luzSK(x, -50, z) });
    for (const [x, z, so = {}] of o.pliego || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'pliego', x, z, { ...so, luz: D.luzSK(x, -50, z) }); } });
}
/* =====================================================================
   LAS CARGAS: en el capítulo 3 se pinta todo en la carga (en otro capítulo, cada sitio se pinta la primera vez que se usa)
   ===================================================================== */
const VAR_CARGA_SK = { on: false };
const varEsCap3SK = () => VAR_CARGA_SK.on || typeof SKVAR !== 'undefined';
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Varando la ballena…', () => { if (!varEsCap3SK()) return; varCieloPintaSK(); varTelonPintaSK(); varSueloPintaSK(); varPiezasPintaSK(); if (!VAR_SK.vert) VAR_SK.vert = varVertebraPintaSK(PAL_VAR_SK.hueso, 3); }],
  ['Clavando carteles de desaparecidos…', () => { if (!varEsCap3SK()) return; varCalaveraSalaPintaSK(); }],
  ['Encendiendo las algas…', () => { if (!varEsCap3SK()) return; varBarrigaPintaSK(); }]);
for (const s in VAR_ENC_SK) if (typeof DEC_ENC_SK !== 'undefined') DEC_ENC_SK[s] = { ...(DEC_ENC_SK[s] || {}), ...VAR_ENC_SK[s] };

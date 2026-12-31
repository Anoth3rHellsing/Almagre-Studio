/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · LA FRAGUA HONDA · agente E5 · prefijo fra / FRA_
   El interior de un volcán: piedra negra (basalto en columnas), luz roja y naranja que sube de abajo, humo, chispas que suben y cientos de
   ascuas a compás. Tres mundos 2.5D del motor y UN SOLO MAPA para los dos primeros (las mismas coordenadas: lo que se ve desde la cornisa es
   la Fragua de verdad, y se puede cortar de un plano a otro sin que nada salte):
     fraCornisaSK   la cornisa de llegada (o.vista 'abismo': mirando a la Fragua, la silueta contra el fuego; o.vista 'pared': el contraplano,
                    la pared con el túnel, la boca oscura donde acampa la Compañía y la fila de tarros)
     fraHondaSK     la Fragua Honda desde arriba: la ciudad de yunques, el canal de lava, chimeneas, terrazas, la compuerta de bronce que suda,
                    la pasarela con la rueda y el tubo (lejos), y la boca del cráter, que hace de cielo
     fraSueloSK     la fragua a ras de suelo: calles de yunques (los sitios del coro de K6), el puesto de Rescoldo (yunque, fuego, fuelle, pila,
                    el yunque libre), el pozo de la escoria y la campana; al fondo y arriba, la compuerta y la boca (es el mismo cráter)
   EL CONTRATO (el de toda la serie): camSet(fraCamSK(FRA_ENC_SK.sitio.plano)) → D = fraXxxSK(put, t, o) → personajes → flush(); D.fin();
   o con o.items: (put_, t, D) => {…} lo hace todo el decorado. D trae fin, luz(x, y, z) → {k, col}, luzSK, altoSK(x, z), opcSK(x, z, extra)
   (→ {y, luz, borde, sombraCol, sombraA} listo para skiSK / monstruoSK: el fuego desde abajo y, con el alba, el azul frío desde arriba) y los SITIOS.
   Coordenadas: x a lo ancho, z hacia el fondo, y hacia abajo (suelo = 0); los «altos» van en cm hacia arriba (y del motor = −alto).
   Todos admiten o.alba 0…1 (albaSK(t)): la boca del cráter (negra con dos estrellas → azul → rosa), el azul frío de arriba y el rayo rosa;
   y o.lava (lavaSK(t): el tubo junto a la rueda). Todo es función de t (las ascuas y las chispas van a compás: fraGolpeSK).
   Banco de pruebas: fraPruebaSK(sitio, t, o); hoja: cap7/pruebas/fragua.js → pruebas/out/hoja_fragua.png
   ===================================================================== */
const FRA_SK = {};                                   /* lo pintado en la carga (LOAD_SK) o, si alguien lo usa antes, la primera vez */
/* ---------- EL MAPA (cm). Origen: el suelo de la cornisa (y 0), en el centro de su borde a lo ancho; la Fragua queda hacia +z, 22 m más abajo ----------
   CORNISA   un saliente de basalto pegado a la pared del cráter: x −2600…2100 (a la izquierda de −2100 se estrecha en la senda que da la vuelta
             al cráter, por donde llega la caravana), z −700 (la pared, con el túnel y la boca del campamento) … 500 (EL BORDE: la caída).
   CIUDAD    el fondo del cráter: suelo a y +2200 (FONDO), x −4500…4500, z 500…10900. Filas de yunques cada 240 cm, en manzanas, con una avenida
             en x 0 que lleva a la compuerta y un canal de lava que la cruza a lo ancho (z ≈ 6200) con tres puentes.
   PAREDES   basalto en columnas: las de los lados, a plomo en x ±4500 de y +2200 a y −800 (ALTO_PARED); de ahí se cierran en embudo hasta
             x ±3000 en el techo (y −4300, TECHO); la del fondo en z 11000, con el mismo embudo.
   COMPUERTA de bronce, del tamaño de una muralla: x −2500…2500, cara en z 10900, de y +700 (su pie, sobre el dique de sillería) a y −1500
             (LA CRESTA, 15 m por encima de la cornisa: el lago de lava está detrás y más alto que la ciudad). Flanqueada por dos torres de sillería.
   PASARELA  de hierro remachado, encima de la cresta y volada sobre el lago: x −2700…2700, z 10960…11200, piso a y −1510, baranda de 100.
             LA RUEDA en (300, −1600, 11080), radio 70; EL TUBO de vidrio en x 520, de y −1520 a −1760. El lago de lava, a y −1380, detrás (z > 11100).
             (Son lejos: las de cerca, con su geometría, las hace E6 en src/24_pasarela.js. Estas medidas son las que tienen que casar.)
   BOCA      la boca del cráter, en el techo: una elipse a y −4300 con centro (0, 6500), radios 2400 (x) × 2000 (z).
   SUELO     el origen de fraSueloSK cae en la ciudad en (−400, +2200, 2400): x_local = x − (−400), z_local = z − 2400, y_local = y − 2200. */
const FRA_GEO_SK = {
  BORDE: 500, EMBUDO: { y: -800, x: 3000 }, CORNISA: { x0: -2600, x1: 2100, z0: -700, z1: 500, senda: -2100 }, FONDO: 2200, TECHO: -4300, LADO: 4500, MURO: 11000,
  CIUDAD: { x0: -4500, x1: 4500, z0: 500, z1: 10900 }, BANDAS: [500, 2600, 5000, 8000, 10900],
  COMPUERTA: { x0: -2500, x1: 2500, z: 10900, z1: 11100, y0: -1500, y1: 700, torre: 560 },
  PASARELA: { x0: -2700, x1: 2700, z0: 10960, z1: 11200, y: -1510, baranda: 100 }, RUEDA: [300, -1600, 11080, 70], TUBO: [520, -1520, 11080, 240], LAGO: -1380,
  BOCA: { x: 0, z: 6500, rx: 2400, rz: 2000, y: -4300 }, SUELO: { x: -400, z: 2400 },
  CANAL: { z: 6200, puentes: [-2600, 0, 1900] },
  CHIMENEAS: [[-3300, 3400, 1100], [-2100, 7600, 1500], [-900, 9300, 1300], [1500, 4200, 1200], [2700, 8200, 1600], [3600, 5600, 1000]],
};
/* ---------- LAS PALETAS: el basalto (de negro a encendido por el fuego), la lava, el bronce y su cardenillo, y el éter (la escoria) ---------- */
const FRA_ROCA_SK = [[5, 4, 6], [11, 8, 10], [19, 12, 13], [30, 17, 16], [44, 22, 19], [62, 28, 21], [86, 36, 23], [116, 46, 25], [152, 62, 28], [194, 88, 36], [232, 128, 52]];
const FRA_LAVA_SK = [[40, 6, 4], [96, 14, 6], [160, 30, 8], [214, 62, 12], [246, 108, 24], [255, 160, 50], [255, 212, 110], [255, 244, 196]];
const FRA_BRONCE_SK = [[20, 12, 8], [42, 26, 14], [70, 44, 20], [104, 66, 28], [140, 92, 38], [178, 124, 54], [214, 162, 82], [240, 206, 130]];
const FRA_CARDENILLO_SK = [44, 92, 76], FRA_FUEGO_SK = [255, 132, 52], FRA_ASCUA_SK = [255, 170, 60], FRA_AZUL_SK = [120, 160, 230], FRA_ROSA_SK = [255, 170, 186];
const fraSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
const fraModSK = (a, n) => ((a % n) + n) % n;

/* ---------- EL ALBA: fraCieloSK(a) → { boca [r,g,b] (el color del cielo en la boca del cráter), estrellas 0…1, azul 0…1 (la luz fría que baja), rosa 0…1
   (el rayo) }. 0 = noche cerrada, negra, con dos estrellas · .5 = azul · 1 = rosa, con el rayo (en SKRUE.alba) ---------- */
function fraCieloSK(a) {
  a = clamp(a ?? 0); const N = [6, 6, 15], A = [40, 74, 140], L = [124, 122, 196], R = [250, 166, 176];
  const boca = a < .5 ? mixc(N, A, sm(a / .5)) : a < .86 ? mixc(A, L, (a - .5) / .36) : mixc(L, R, (a - .86) / .14);
  return { a, boca, estrellas: clamp(1 - a / .42), azul: clamp((a - .15) / .5) * (1 - clamp((a - .9) / .1) * .3), rosa: clamp((a - .9) / .1) };
}
/* ---------- EL COMPÁS: los martillos son la percusión del capítulo. fraGolpeSK(t, fase) → 0…1: 1 en el instante del golpe, y se apaga (la ascua del
   ojo y la de la fragua se avivan, salta la chispa). fase 0…1 desfasa (las filas, como una ola). FRA_PULSO_SK.per: el periodo (0,6 s: 100 por minuto)
   si no hay el de K6 (tizPulsoSK, que ya sigue a m7PulsoSK de C7); con o.pulso: (t, fase) → 0…1 cada decorado usa el que se le dé ---------- */
const FRA_PULSO_SK = { per: .6 };
function fraGolpeSK(t, fase = 0, o) { if (o && typeof o.pulso === 'function') return o.pulso(t, fase); if (typeof tizPulsoSK === 'function') { const p = tizPulsoSK(t - fase * FRA_PULSO_SK.per); return Math.exp(-p.fase * 7); } const u = fraModSK(t / FRA_PULSO_SK.per - fase, 1); return Math.exp(-u * 7); }

/* =====================================================================
   LO QUE SE PINTA UNA VEZ
   ===================================================================== */
function fraLienzoSK(w, h, f) { return decLienzoSK(Math.max(1, Math.round(w)), Math.max(1, Math.round(h)), f); }
function fraBlobSK(col) { const key = 'blob' + col.join(','); return FRA_SK[key] || (FRA_SK[key] = fraLienzoSK(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, cssc(col, 1)); gr.addColorStop(.4, cssc(col, .42)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); })); }
/* una tira vertical de degradado (para velos, resplandores y el azul de arriba): de col (alfa a0) arriba a col (alfa a1) abajo */
function fraTiraSK(col, a0, a1) { const key = 'tira' + col.join(',') + a0 + ',' + a1; return FRA_SK[key] || (FRA_SK[key] = fraLienzoSK(2, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, cssc(col, a0)); gr.addColorStop(1, cssc(col, a1)); g.fillStyle = gr; g.fillRect(0, 0, w, h); })); }
/* ocho cuadros de fuego en píxeles (12 × 18): el fuego de las fraguas sin pintar un lienzo por cuadro */
function fraFuegosSK() {
  if (FRA_SK.fuegos) return FRA_SK.fuegos; const cw = 12, ch = 18;
  return (FRA_SK.fuegos = Array.from({ length: 8 }, (_, k) => decPixSK(cw, ch, (i, j) => { const t = k * .125, u = (i - cw / 2 + .5) / (cw / 2), v = 1 - j / ch, n = N2(i * .5 + 3, j * .45 + t * 7 * 6) * .5 + N2(i * .9 + 9, j * .9 + t * 13 * 6) * .25;
    const f = (1 - Math.abs(u) * (1.1 + v * 1.2)) * (1 - v * .9) + n * .55 - v * .2; if (f < .12) return null; return decRampaSK(FRA_LAVA_SK, clamp(.3 + (f - .12) * 1.5), i, j); })));
}
function fraFuegoSK(t, x, y, z, w, h, sem = 0, a = 1) { if (z - CAM.z < 12) return; const F = fraFuegosSK(), s = PS(z), p = PJ(x, y, z), img = F[Math.floor(t * 12 + sem * 5) & 7]; if (p[0] + w * s < -SW / 2 || p[0] - w * s > SW / 2) return;
  ctx.save(); ctx.imageSmoothingEnabled = false; if (a < 1) ctx.globalAlpha = a; ctx.drawImage(img, p[0] - w * s / 2, p[1] - h * s, w * s, h * s); ctx.restore(); }
/* una textura: f(X, Y) en cm → color; recorta en bandas (para que la niebla por profundidad tape solo lo de detrás) */
function fraTexSK(c, cm) { return decTexSK(c, cm); }
function fraCorteSK(c, x0, x1) { const w = Math.max(1, Math.round(x1 - x0)); return fraLienzoSK(w, c.height, g => g.drawImage(c, Math.round(x0), 0, w, c.height, 0, 0, w, c.height)); }
function fraCorteVSK(c, y0, y1) { const h = Math.max(1, Math.round(y1 - y0)); return fraLienzoSK(c.width, h, g => g.drawImage(c, 0, Math.round(y0), c.width, h, 0, 0, c.width, h)); }

/* el basalto en columnas, visto de frente (U a lo largo de la pared, A el alto sobre el suelo del cráter, en cm) → v 0…1 de la rampa FRA_ROCA_SK.
   Las columnas (prismas de 50–90 cm) con su cara de luz y su cara de sombra, juntas horizontales, y la luz del fuego que sube de abajo */
function fraBasaltoSK(U, A, sem = 0) {
  const ond = N2(A * .0016 + sem, U * .0004) * 1.2, cw = 66, q = (U + 20000) / cw + ond, ci = Math.floor(q), fu = q - ci, seg = Math.floor((A + hsh(ci, sem) * 300) / (150 + hsh(ci, sem + 1) * 230)), fs = fraModSK((A + hsh(ci, sem) * 300), 150 + hsh(ci, sem + 1) * 230);
  let v = .1 + hsh(ci, seg + sem) * .05 + (fu < .14 ? .07 : fu > .84 ? -.06 : 0) - (fs < 6 ? .05 : 0) + N2(U * .02, A * .02) * .025;
  return v;
}
/* la Fragua Honda: el suelo de la ciudad (12 cm por píxel), las paredes (16), la compuerta (6) y la lista de ascuas; y la cornisa (3,5) y su pared (3) */
const FRA_CIUDAD_SK = { CM: 12, FILA: 240, Z0: 900, Z1: 10500, MANZANA: 1100, PASO: 176, N: 5, FORJA: 30 };
function fraCanalZSK(X) { return FRA_GEO_SK.CANAL.z + 300 * Math.sin(X / 1100) + 120 * Math.sin(X / 430 + 1); }
/* ¿hay un yunque en la manzana? (el mismo criterio para pintarlo en el suelo y para su ascua) → la x del yunque o null */
function fraYunquesCiudadSK() {
  if (FRA_SK.yunques) return FRA_SK.yunques; const Q = FRA_CIUDAD_SK, G = FRA_GEO_SK, L = [];
  for (let r = 0, z = Q.Z0; z <= Q.Z1; r++, z += Q.FILA) for (let b = -5; b <= 4; b++) for (let c = 0; c < Q.N; c++) {
    const x = b * Q.MANZANA + c * Q.PASO + 88 + (r % 2) * 170; if (Math.abs(x) < 300 || Math.abs(x) > 4250 || Math.abs(z - fraCanalZSK(x)) < 200 || z > 10350 || hsh(x * .01 + 3, r) < .12) continue;
    if (Math.abs(x - (G.CHIMENEAS.find(ch => Math.abs(ch[1] - z) < 160)?.[0] ?? 1e9)) < 140) continue;
    L.push([x, z, r * .11 + hsh(c, r) * .05]); }
  return (FRA_SK.yunques = L);
}
function fraPintaHondaSK() {
  if (FRA_SK.honda) return FRA_SK.honda; const G = FRA_GEO_SK, Q = FRA_CIUDAD_SK, CI = G.CIUDAD, R = FRA_ROCA_SK, LV = FRA_LAVA_SK, cm = Q.CM;
  const yq = fraYunquesCiudadSK(), porFila = new Map(); for (const [x, z] of yq) { const k = Math.round((z - Q.Z0) / Q.FILA); if (!porFila.has(k)) porFila.set(k, []); porFila.get(k).push(x); }
  /* EL SUELO DE LA CIUDAD: losas de basalto, calles, la avenida, el canal de lava con sus puentes y, en cada manzana, los yunques con su fragua
     encendida y su charco de luz */
  const W_ = (CI.x1 - CI.x0) / cm, H_ = (CI.z1 - CI.z0) / cm;
  const suelo = decPixSK(W_, H_, (x, y) => { const X = CI.x0 + (x + .5) * cm, Z = CI.z1 - (y + .5) * cm;
    let v = .11 + N2(X * .004, Z * .004) * .05 + N2(X * .03, Z * .03) * .025, calor = 0;
    if (Math.abs(X) < 260) { v += .05 + (fraModSK(Z, 120) < 10 || Math.abs(X) > 240 ? -.05 : 0); }                                   /* la avenida, enlosada */
    const zc = fraCanalZSK(X), dc = Math.abs(Z - zc);
    for (const bx of G.CANAL.puentes) if (Math.abs(X - bx) < 110 && dc < 120) return decRampaSK(R, .2 + (Math.abs(X - bx) > 92 ? .25 : 0) + (dc > 100 ? -.08 : 0), x, y);   /* los puentes */
    if (dc < 64) return decRampaSK(LV, clamp(.55 + (1 - dc / 64) * .4 + N2(X * .02 + 7, Z * .05) * .25 - (N2(X * .05, Z * .08) > .3 ? .35 : 0)), x, y);   /* la lava, con costras */
    if (dc < 420) calor += Math.pow(1 - dc / 420, 2) * .55;
    const k = Math.round((Z - Q.Z0) / Q.FILA), zr = Q.Z0 + k * Q.FILA, dz = Z - zr, fila = porFila.get(k);
    if (fila) for (const xa of fila) { const dx = X - xa; if (Math.abs(dx) > 120) continue;
      if (dx > -26 && dx < 8 && dz > -12 && dz < 10) return decRampaSK(R, dz < -6 ? .5 : .1, x, y);                                      /* el yunque */
      const fx = dx - Q.FORJA; if (Math.abs(fx) < 15 && Math.abs(dz) < 13) return Math.abs(fx) < 8 && Math.abs(dz) < 7 ? decRampaSK(LV, .6 + hsh(x, y) * .3, x, y) : decRampaSK(R, .42, x, y);   /* la fragua */
      calor += Math.exp(-Math.pow(Math.hypot(fx, dz) / 75, 2)) * .5; }
    if (Z > 10300) calor += (Z - 10300) / 600 * .3;                                                                                   /* el pie de la compuerta: vapor y gotas */
    return decRampaSK(R, v + Math.min(.62, calor), x, y); });
  const bandas = []; for (let i = 0; i < G.BANDAS.length - 1; i++) { const za = G.BANDAS[i], zb = G.BANDAS[i + 1]; bandas.push({ z0: za, z1: zb, T: fraTexSK(fraCorteVSK(suelo, (CI.z1 - zb) / cm, (CI.z1 - za) / cm), cm) }); }
  /* LAS PAREDES: basalto en columnas, encendido abajo y negro arriba; terrazas con puertas (fraguas en la roca) a 900, 1900 y 2900 de alto */
  const ALT = G.FONDO - G.TECHO, terr = [900, 1900, 2900];
  const roca = (U, A, sem, terrazas) => { let v = fraBasaltoSK(U, A, sem), calor = .5 * Math.exp(-A / 700) + .2 * Math.exp(-A / 2400);
    if (terrazas) for (const T of terr) { const d = A - T; if (d > -10 && d < 10) { v += d > 4 ? .2 : .05; calor += .1; } else if (d < -10 && d > -60) v -= .04 * (1 + d / 60);
      const pu = fraModSK(U + T * 1.7, 470), dx = pu - 235; if (d > 10 && d < 120 && Math.abs(dx) < 34 && (d < 86 || Math.hypot(dx, d - 86) < 34) && hsh(Math.floor((U + T * 1.7) / 470), T) > .35) return decRampaSK(LV, .18 + (1 - d / 120) * .5, 0, 0);
      if (d > 0 && d < 300) calor += Math.exp(-Math.pow((pu - 235) / 120, 2)) * Math.exp(-d / 120) * .25; }
    v = (v + Math.min(.6, calor)) * (1 - clamp((A - 3000) / 3500) * .82); if (A > ALT - 90 - N2(U * .004, 3) * 140) v *= .35; return v; };
  const C = G.COMPUERTA, gAlt0 = G.FONDO - C.y1, gAlt1 = G.FONDO - C.y0;
  const muroC = decPixSK((2 * G.LADO) / 16, ALT / 16, (x, y) => { const U = -G.LADO + (x + .5) * 16, A = ALT - (y + .5) * 16, au = Math.abs(U);
    if (au < C.x1 + C.torre + 60 && A < gAlt1 + 360) { const sill = (bw, bh) => { const row = Math.floor(A / bh), off = row % 2 ? bw / 2 : 0, ju = fraModSK(U + off, bw) < 6 || fraModSK(A, bh) < 5; return ju; };   /* el dique y las torres: sillería */
      if (au > C.x1 + 10) { const j = sill(120, 70); return decRampaSK(R, .2 + hsh(Math.floor((U + (Math.floor(A / 70) % 2) * 60) / 120), Math.floor(A / 70)) * .07 - (j ? .08 : 0) + .45 * Math.exp(-A / 900) + (au > C.x1 + C.torre + 20 ? -.1 : 0), x, y); }
      if (A < gAlt0) { const j = sill(160, 90); return decRampaSK(R, .26 + hsh(Math.floor(U / 160), Math.floor(A / 90)) * .07 - (j ? .1 : 0) + .4 * Math.exp(-A / 600) + (A > gAlt0 - 40 ? -.12 : 0), x, y); }
      if (A < gAlt1) return [10, 6, 6]; }
    const r = roca(U, A, 5, au > 3400); return Array.isArray(r) ? r : decRampaSK(R, r, x, y); });
  const lado = decPixSK((G.MURO + 800) / 16, ALT / 16, (x, y) => { const U = -800 + (x + .5) * 16, A = ALT - (y + .5) * 16, r = roca(U, A, 11, true); return Array.isArray(r) ? r : decRampaSK(R, r, x, y); });
  const lados = []; for (let i = 0; i < G.BANDAS.length - 1; i++) { const za = i ? G.BANDAS[i] : -800, zb = i === G.BANDAS.length - 2 ? G.MURO : G.BANDAS[i + 1]; lados.push({ z0: za, z1: zb, T: fraTexSK(fraCorteSK(lado, (za + 800) / 16, (zb + 800) / 16), 16) }); }
  /* LA COMPUERTA (6 cm por píxel): planchas de bronce martilladas, costillas cada 450, vigas remachadas, la junta del medio, cardenillo, regueros
     de sudor; el pie, al rojo de la ciudad; la cresta, encendida por el lago de detrás */
  const GW = (C.x1 - C.x0) / 6, GH = (C.y1 - C.y0) / 6, B = FRA_BRONCE_SK;
  const puerta = decPixSK(GW, GH, (x, y) => { const U = C.x0 + (x + .5) * 6, A = (C.y1 - C.y0) - (y + .5) * 6, top = C.y1 - C.y0;
    let v = .42 + N2(U * .05, A * .05) * .05 + N2(U * .004, A * .006) * .06, pat = 0, roj = .35 * Math.exp(-A / 420), crest = Math.exp(-(top - A) / 120);
    const cr = fraModSK(U + C.x1, 450); if (cr < 30) v += cr < 10 ? .16 : cr > 22 ? -.16 : .06;
    for (const g of [300, 800, 1300, 1800, top - 40]) { const d = A - g; if (Math.abs(d) < 42) { v += d > 30 ? .16 : d < -32 ? -.14 : .07; if (Math.abs(d) < 26 && fraModSK(U, 60) < 9 && Math.abs(d) > 8) v += .2; }
      if (d < -42 && d > -400) { const rs = fraModSK(U, 60); if (rs < 9 && N2(U * .3, g) > -.1) pat += Math.exp((d + 42) / 160) * .6; } }
    if (Math.abs(U) < 7) v -= .22;
    if (N2(U * .006 + 4, A * .01) > .22) pat += .35;
    const sud = N2(U * .09, A * .0025 + 9); if (sud > .3) { v -= .07; if (fraModSK(U, 6) < 2) v += .1; }
    let c = decRampaSK(B, v, x, y); if (pat > 0) c = mixc(c, FRA_CARDENILLO_SK, clamp(pat) * .55);
    c = mixc(c, [255, 90, 40], clamp(roj) * .45); return mixc(c, [255, 170, 80], clamp(crest) * .6); });
  return (FRA_SK.honda = { bandas, lados, muro: fraTexSK(muroC, 16), puerta: fraTexSK(puerta, 6) });
}
/* LA CORNISA: el suelo (3,5 cm por píxel; transparente fuera del saliente), la pared del contraplano (3) y la cara de la caída (6) */
const FRA_PARED_SK = { X0: -2100, X1: 2600, ALTO: 1100, TUNEL: { x: 1300, ancho: 360, alto: 320 }, CAMPO: { x0: -1000, x1: -200, alto: 240 }, TARROS: { x0: -1870, paso: 120, n: 7, z: 580 } };
function fraPintaCornisaSK() {
  if (FRA_SK.cornisa) return FRA_SK.cornisa; const G = FRA_GEO_SK, C = G.CORNISA, R = FRA_ROCA_SK, LV = FRA_LAVA_SK, cm = 3.5, P = FRA_PARED_SK;
  /* el suelo: losas de basalto rotas, hollín, la senda gastada del túnel al borde y, junto al borde, la luz que sube y grietas al rojo */
  const borde = X => G.BORDE - 20 - (N2(X * .01, 1.7) * .5 + .5) * 70 - (X < C.senda ? 0 : 0);
  const suelo = decPixSK((C.x1 - C.x0) / cm, (C.z1 - C.z0) / cm, (x, y) => { const X = C.x0 + (x + .5) * cm, Z = C.z1 - (y + .5) * cm, zb = borde(X);
    if (Z > zb) return null; if (X < C.senda && Z > -150 - N2(X * .01, 4) * 60) return null; if (X > C.x1 - 40 - N2(Z * .02, 2) * 30) return null;
    const row = Math.floor((Z + 2000) / 70), off = (row % 2) * 45 + hsh(row, 3) * 30, cx = Math.floor((X + 4000 + off) / 92), dx = fraModSK(X + 4000 + off, 92), dz = fraModSK(Z + 2000, 70);
    let v = .15 + hsh(cx, row) * .06 + N2(X * .01, Z * .01) * .04 - (dx < 4 || dz < 4 ? .07 : 0) + (dx > 86 || dz > 64 ? .03 : 0);
    const e = clamp((Z - (zb - 700)) / 700), sx = -1300 + (Z + 700) / 1200 * 1300; v += e * e * .42 + Math.exp(-Math.pow((X - sx) / 160, 2)) * .05;
    if (Z < -520) v -= (-520 - Z) / 180 * .1;
    if (e > .72 && Math.abs(N2(X * .02, Z * .03)) < .014 + (zb - Z < 60 ? .02 : 0)) return decRampaSK(LV, .35 + e * .45, x, y);                /* grietas al rojo */
    if (zb - Z < 9) return decRampaSK(R, .75 + hsh(x, 3) * .2, x, y);                                                                    /* el labio, encendido */
    return decRampaSK(R, v, x, y); });
  /* la pared (vista desde la Fragua: en coordenadas del contraplano, x de −2100 a 2600): basalto con el fuego desde abajo, la boca del campamento
     y el túnel (transparentes: detrás va la negrura) */
  const T = P.TUNEL, K = P.CAMPO;
  const pared = decPixSK((P.X1 - P.X0) / 3, P.ALTO / 3, (x, y) => { const X = P.X0 + (x + .5) * 3, A = P.ALTO - (y + .5) * 3, dt = X - T.x;
    if (Math.abs(dt) < T.ancho / 2 && (A < T.alto - T.ancho / 2 || Math.hypot(dt, A - (T.alto - T.ancho / 2)) < T.ancho / 2)) return null;
    const kx = (X - K.x0) / (K.x1 - K.x0); if (kx > 0 && kx < 1 && A < K.alto * (1 - Math.pow(Math.abs(kx - .5) * 2, 3) * .5) + N2(X * .02, 5) * 20) return null;
    let v = fraBasaltoSK(X, A + 400, 21) + .5 * Math.exp(-A / 320) + .14;
    const rT = Math.hypot(dt, Math.max(0, A - (T.alto - T.ancho / 2))) - T.ancho / 2; if (rT < 26 && rT > 0) v -= .1 * (1 - rT / 26);
    return decRampaSK(R, v * (1 - clamp((A - 600) / 600) * .6), x, y); });
  /* la cara de la caída, de la cornisa al fondo (se ve desde el contraplano, por debajo del borde): x de −2100 a 2600, 2200 de alto */
  const cara = decPixSK(4700 / 6, G.FONDO / 6, (x, y) => { const X = -2100 + (x + .5) * 6, A = G.FONDO - (y + .5) * 6; return decRampaSK(R, (fraBasaltoSK(X, A, 31) + .62 * Math.exp(-A / 650) + .12) * (A > G.FONDO - 60 ? .6 : 1), x, y); });
  return (FRA_SK.cornisa = { suelo: fraTexSK(suelo, cm), sueloB: almGiraSK(fraTexSK(suelo, cm)), pared: fraTexSK(pared, 3), cara: fraTexSK(cara, 6), borde });
}

/* LA FRAGUA A RAS DE SUELO (coordenadas propias: ver la ficha de fraSueloSK). Las filas de yunques, el puesto, el pozo, la campana */
const FRA_SUELO_SK = {
  X0: -3600, X1: 4400, Z0: -1000, Z1: 2600, CM: 5, FILAS: [140, 640, 880, 1120, 1360, 1600, 1840, 2080, 2320, 2560], PASO: 180, FORJA: 60,
  CALLE: { z0: 300, z1: 540, z: 420 }, CALLEJONES: [-1900, 1300],
  PUESTO: { yunque: [-20, 780], rescoldo: [-110, 750], fragua: { x: -260, z: 885, x0: -330, x1: -190, z0: 850, z1: 920, alto: 74 }, fuelle: { x: -420, z: 880 },
    pila: { x: -210, z: 700, x0: -260, x1: -160, z0: 682, z1: 718, alto: 48 }, asiento: [330, 700], ski: [140, 640], chispa: [-462, 872],
    YUNQUE_ALTO: 18, ASIENTO_ALTO: 15 },   /* los dos yunques en celdas de K6 (REP_CELL_SK, 2,6 cm): cara a 47 y a 39 cm */
  POZO: { x: -780, z: 700, r: 120, paleros: [[-640, 640, -1], [-930, 640, 1], [-700, 860, -1]], monton: [-560, 830] },
  CAMPANA: { x: 950, z: 1500, alto: 330 }, BRUSCA: [-1650, 470], MANDIL: [-1560, 640],
  CAMINO: [[-2400, 420], [-1600, 420], [-780, 440], [-200, 470], [260, 620]],
};
/* las unidades (yunque + fragua + Tizne) de las filas: el mismo criterio para pintar su luz en el suelo y para dibujarlas */
function fraUnidadesSK() {
  if (FRA_SK.unidades) return FRA_SK.unidades; const Q = FRA_SUELO_SK, L = [], M = new Map(), Pz = Q.PUESTO, Po = Q.POZO, Ca = Q.CAMPANA;
  Q.FILAS.forEach((z, r) => { for (let c = 0; c < 45; c++) { const x = -3510 + c * Q.PASO + (r % 2) * 90;
    if (Q.CALLEJONES.some(a => Math.abs(x - a) < 150) || (x > -620 && x < 540 && z > 540 && z < 1100) || Math.hypot(x - Po.x, z - Po.z) < 290 || (Math.abs(x - Ca.x) < 260 && Math.abs(z - Ca.z) < 230)) continue;
    if (hsh(c * .7 + 1, r * 1.3) < .1) continue;
    if (FRA_GEO_SK.CHIMENEAS.some(([cx, cz]) => Math.hypot(x - (cx - FRA_GEO_SK.SUELO.x), z - (cz - FRA_GEO_SK.SUELO.z)) < 170)) continue;
    const u = { x, z, r, c, v: Math.floor(hsh(c, r + 5) * 3), fase: r * .11 + c * .013 }; L.push(u); M.set(r * 100 + c, u); } });
  L.M = M; return (FRA_SK.unidades = L);
}
/* los sprites de pixel (2 cm por píxel, la retícula de los personajes): la unidad (tocón, yunque, fragua de piedra con brasas, cubo), el yunque
   grande de Rescoldo, el yunque libre y el montón de escoria */
function fraPintaSpritesSK() {
  if (FRA_SK.spr) return FRA_SK.spr; const R = FRA_ROCA_SK, LV = FRA_LAVA_SK, MAD = [[22, 14, 12], [40, 26, 20], [62, 40, 28], [92, 58, 38], [130, 86, 54]], HI = [[14, 12, 16], [26, 24, 30], [44, 40, 48], [80, 66, 64], [170, 104, 64], [236, 150, 84]];
  const yunque = (g, x0, base, alto, w, sem, luzDer) => { const H_ = alto, top = base + H_; for (let y = 0; y < 30; y++) for (let x = 0; x < w + 10; x++) { const X = x - 5, Y = y + base;
      /* la cara (de top−3 a top), la cintura (más estrecha) y el pie; el cuerno a la izquierda */
      let dentro = false, k = .3; if (Y >= top - 3 && Y < top) { dentro = X >= 0 && X < w || (X < 0 && X > -5 && Y >= top - 2 - Math.floor((-X) / 2) && Y < top); k = Y === top - 1 ? .9 : .45; }
      else if (Y >= base + 2 && Y < top - 3) { dentro = X >= 3 && X < w - 3; k = .25; } else if (Y >= base && Y < base + 2) { dentro = X >= 1 && X < w - 1; k = .2; }
      if (!dentro) continue; if (luzDer && X >= w - 2 - (Y < top - 3 ? 3 : 0)) k += .45; g(x0 + X, Y, decRampaSK(HI, k + (hsh(X + sem, Y) - .5) * .08, X, Y)); } };
  const tocon = (g, x0, w, alto, sem) => { for (let y = 0; y < alto; y++) for (let x = 0; x < w; x++) { let k = .45 + (x === 0 ? -.2 : x === w - 1 ? .25 : 0) + (fraModSK(x + Math.floor(hsh(sem, y) * 3), 3) === 0 ? -.12 : 0); if (y === alto - 1) k = .8; g(x0 + x, y, decRampaSK(MAD, k, x, y)); } };
  const lienzo = (w, h, f) => { const P = new Map(); f((x, y, c) => { if (x >= 0 && x < w && y >= 0 && y < h) P.set(x + ',' + y, c); }); return decPixSK(w, h, (x, yy) => P.get(x + ',' + (h - 1 - yy)) || null); };
  /* la unidad: 70 × 40 px (140 × 80 cm); el centro del yunque en px 20 (ax 20/70); la boca de la fragua en px 50 (60 cm a la derecha) */
  const unidad = v => lienzo(70, 40, g => {   /* solo la fragua y el cubo: el yunque y el Tizne los pone el coro (K6, o el relleno) */
    for (let y = 0; y < 20; y++) for (let x = 36; x < 64; x++) { const X = x - 36, bl = (fraModSK(X + (Math.floor(y / 4) % 2) * 3, 7) === 0) || y % 4 === 0, boca = X > 7 && X < 20 && y > 3 && y < 11;
      if (y > 17 + (X < 2 || X > 25 ? 1 : 0)) continue; if (boca) { g(x, y, decRampaSK(LV, .45 + (y - 3) / 10 * .35 + hsh(x, y) * .1, x, y)); continue; }
      g(x, y, decRampaSK(R, .2 + (bl ? -.08 : hsh(Math.floor(X / 7), Math.floor(y / 4) + v) * .08) + (X < 3 ? .32 : 0) + (y > 15 ? .25 : 0) + (X > 6 && X < 21 && (y === 3 || y === 11) ? .3 : 0), x, y)); }
    for (let x = 38; x < 62; x++) g(x, 18, decRampaSK(LV, .5 + hsh(x, 7) * .4, x, 18));
    for (let y = 0; y < 9; y++) for (let x = 64; x < 70; x++) g(x, y, y === 8 ? [60, 40, 40] : y === 7 && x > 64 && x < 69 ? [150, 70, 50] : decRampaSK(HI, .3 + (y === 2 || y === 6 ? .2 : 0) + (x === 64 ? .3 : 0), x, y)); });
  const spr = { unidad: [0, 1, 2].map(v => decSprSK(unidad(v), 2, 20 / 70)), U_FORJA: 60, U_ALTO: 38,
    yunqueG: decSprSK(lienzo(36, 26, g => { tocon(g, 9, 18, 13, 3); yunque(g, 4, 13, 10, 28, 9, true); }), 2, .5),
    yunque: decSprSK(lienzo(32, 22, g => { tocon(g, 9, 14, 11, 7); yunque(g, 5, 11, 8, 22, 4, false); }), 2, .5),
    monton: decSprSK(decPixSK(60, 20, (x, y) => { const u = (x - 29.5) / 30, h = (1 - u * u) * 19 * (.85 + N2(x * .3, 2) * .2); if (19 - y > h) return null; const e = N2(x * .4, y * .4);
      return e > .38 ? [120 + (e - .38) * 300, 70, 190] : decRampaSK(FRA_ESCORIA_SK, .25 + (19 - y) / 19 * .3 + e * .3, x, y); }), 2, .5) };
  return (FRA_SK.spr = spr);
}
const FRA_ESCORIA_SK = [[4, 2, 8], [10, 5, 16], [20, 10, 32], [40, 20, 66], [74, 40, 120]];
function fraPintaSueloSK() {
  if (FRA_SK.suelo) return FRA_SK.suelo; const Q = FRA_SUELO_SK, R = FRA_ROCA_SK, LV = FRA_LAVA_SK, U = fraUnidadesSK(), cm = Q.CM, Pz = Q.PUESTO, Po = Q.POZO;
  const fila = z => { let b = 0, d = 1e9; Q.FILAS.forEach((zr, r) => { const dd = Math.abs(z - zr); if (dd < d) { d = dd; b = r; } }); return b; };
  const T = decPixSK((Q.X1 - Q.X0) / cm, (Q.Z1 - Q.Z0) / cm, (x, y) => { const X = Q.X0 + (x + .5) * cm, Z = Q.Z1 - (y + .5) * cm;
    const row = Math.floor((Z + 3000) / 64), off = (row % 2) * 32 + hsh(row, 9) * 20, cx = Math.floor((X + 6000 + off) / 76), dx = fraModSK(X + 6000 + off, 76), dz = fraModSK(Z + 3000, 64);
    let v = .13 + hsh(cx, row) * .05 + N2(X * .006, Z * .006) * .05 - (dx < 3 || dz < 3 ? .06 : 0) + (Z > Q.CALLE.z0 && Z < Q.CALLE.z1 ? .04 : 0), calor = 0;
    const r0 = fila(Z); for (const r of [r0 - 1, r0, r0 + 1]) { if (r < 0 || r >= Q.FILAS.length) continue; const zr = Q.FILAS[r], c0 = Math.round((X - (-3510 + (r % 2) * 90)) / Q.PASO);
      for (const c of [c0 - 1, c0, c0 + 1]) { const u = U.M.get(r * 100 + c); if (!u) continue; const fx = X - (u.x + Q.FORJA), fz = Z - (zr + 4); calor += Math.exp(-(fx * fx + fz * fz * 2.2) / 11000) * .55;
        if (Math.abs(X - u.x) < 34 && Math.abs(Z - zr) < 22) calor -= .25 * (1 - Math.abs(Z - zr) / 22); } }                         /* la sombra de la unidad */
    calor += Math.exp(-Math.pow(Math.hypot(X - Pz.fragua.x, (Z - Pz.fragua.z) * 1.4) / 300, 2)) * .65;
    const dp = Math.hypot(X - Po.x, (Z - Po.z) * 1.3); if (dp < Po.r + 70) { v -= .08 * (1 - Math.max(0, dp - Po.r) / 70); if (N2(X * .05, Z * .05) > .25) return mixc(decRampaSK(R, v, x, y), [30, 14, 50], .5); }
    if (Math.abs(N2(X * .012 + 3, Z * .012)) < .008 && N2(X * .003, Z * .003) > .2) return decRampaSK(LV, .3 + calor * .4, x, y);         /* grietas al rojo */
    if (hsh(x * .37, y * .91) > .997) return mixc([40, 20, 70], [120, 70, 190], hsh(x, y));                                           /* motas de escoria */
    return decRampaSK(R, v + Math.min(.6, calor), x, y); });
  return (FRA_SK.suelo = { T: fraTexSK(T, cm) });
}

/* =====================================================================
   EL CRÁTER (lo que comparten la cornisa, la Fragua desde arriba y el suelo): el techo con la boca, las paredes, el suelo de la ciudad con sus
   ascuas, la compuerta, la pasarela, las chimeneas, el humo, las chispas, la niebla por bandas y el rayo rosa. Todo en el MAPA de la cornisa;
   S = { x, y, z } desplaza la cámara si el que llama trabaja en otras coordenadas (el suelo); S.desde: la z del mapa desde la que se pinta el suelo
   de la ciudad (el suelo de cerca lo pone quien llama)
   ===================================================================== */
function fraCraterSK(put_, t, o, S = { x: 0, y: 0, z: 0 }) {
  const G = FRA_GEO_SK, A = fraPintaHondaSK(), cie = fraCieloSK(o.alba), C = G.COMPUERTA, P = G.PASARELA, F = G.FONDO, desde = S.desde ?? G.BANDAS[0];
  const mov = S.x || S.y || S.z, envuelve = f => mov ? () => { const cx = CAM.x, cy = CAM.y, cz = CAM.z; CAM.x += S.x; CAM.y += S.y; CAM.z += S.z; try { f(); } finally { CAM.x = cx; CAM.y = cy; CAM.z = cz; } } : f;
  /* LA CACHÉ: lo quieto del cráter (techo, paredes, suelo, compuerta, chimeneas, velos) se pinta una vez por encuadre y se guarda; en los cuadros
     siguientes con la misma cámara (y el mismo alba, en pasos de 1/50) se copia de un golpe. Lo que se mueve (ascuas, chispas, humo, gotas, la
     rueda, el rayo) va encima. Solo lo que está más lejos que S.corte (600: lo de quien llama queda por delante) entra en la caché. o.cache false la quita */
  const corte = S.corte ?? 600, cache = o.cache !== false, quietos = [], dz = S.z || 0;
  const Pm = (zM, f) => put_(zM - dz, envuelve(f));
  const Ps = (zM, f) => { if (cache && zM - dz > corte) quietos.push([zM - dz, f]); else Pm(zM, f); };
  const Pa = (zM, f) => { const k = zM - dz; put_(cache && k > corte ? corte + 1e-6 * k : k, envuelve(f)); };
  const vivo = !cache;
  /* EL TECHO Y LA BOCA: el cielo del capítulo (negro con dos estrellas, azul, rosa) con su borde encendido desde abajo */
  Ps(G.MURO + 100, () => { const B = G.BOCA, T_ = G.TECHO, EX = G.EMBUDO.x, Pq = poly3([[-EX, T_, -800], [EX, T_, -800], [EX, T_, G.MURO], [-EX, T_, G.MURO]]); if (Pq) { ctx.fillStyle = 'rgb(9,5,6)'; ctx.fill(Pq); }
    const ring = (k, y) => Array.from({ length: 56 }, (_, i) => { const a = i / 56 * TAU, w = 1 + N2(i * .4, 3) * .06; return [B.x + Math.cos(a) * B.rx * k * w, y, B.z + Math.sin(a) * B.rz * k * w]; });
    const Pb = poly3(ring(1, T_)); if (!Pb) return; const s = PS(B.z);
    ctx.save(); ctx.strokeStyle = 'rgba(150,50,20,.5)'; ctx.lineWidth = Math.max(1 / U, 240 * s); ctx.stroke(Pb); ctx.strokeStyle = 'rgba(230,110,40,.55)'; ctx.lineWidth = Math.max(1 / U, 70 * s); ctx.stroke(Pb);
    ctx.fillStyle = cssc(cie.boca); ctx.fill(Pb); ctx.clip(Pb);
    const c = PJ(B.x, T_, B.z); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .35 + .35 * cie.azul; const r = B.rx * s * 1.1; ctx.drawImage(fraBlobSK(mixc(cie.boca, [255, 255, 255], .35)), c[0] - r, c[1] - r * .6, r * 2, r * 1.2); ctx.globalAlpha = 1;
    if (cie.estrellas > .01) for (const [sx, sz, sem] of [[-760, 7300, 1], [880, 5900, 2]]) { const p = PJ(sx, T_, sz), k = cie.estrellas * (vivo ? .75 + .25 * Math.sin(t * 3.1 + sem * 4) : .9), q = Math.max(1.5 / U, 2.2 / U); ctx.fillStyle = `rgba(240,240,255,${k})`; ctx.fillRect(p[0] - q / 2, p[1] - q / 2, q, q); ctx.fillStyle = `rgba(200,210,255,${k * .4})`; ctx.fillRect(p[0] - q * 1.5, p[1] - q / 6, q * 3, q / 3); ctx.fillRect(p[0] - q / 6, p[1] - q * 1.5, q / 3, q * 3); }
    ctx.restore(); });
  /* LA PARED DEL FONDO, con el dique y las torres, y el resplandor de la ciudad en su pie */
  Ps(G.MURO + 2, () => { const E = G.EMBUDO, Pc = poly3([[-G.LADO, F, G.MURO], [G.LADO, F, G.MURO], [G.LADO, E.y, G.MURO], [E.x, G.TECHO, G.MURO], [-E.x, G.TECHO, G.MURO], [-G.LADO, E.y, G.MURO]]); ctx.save(); if (Pc) ctx.clip(Pc); vplane(A.muro, [-G.LADO, G.MURO], [G.LADO, G.MURO], G.TECHO, F); ctx.restore(); const a = PJ(-G.LADO, F - 1800, G.MURO), b = PJ(G.LADO, F, G.MURO); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .55; ctx.imageSmoothingEnabled = true; ctx.drawImage(fraTiraSK(FRA_FUEGO_SK, 0, .5), a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); });
  /* EL LAGO, detrás de la cresta: no se ve (está más alto que la cornisa), pero su resplandor sube por encima de la compuerta */
  Ps(G.MURO + 1, () => { const c = PJ(0, C.y0, C.z1), s = PS(C.z1), rx = (C.x1 - C.x0) * .75 * s, ry = 1100 * s; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.imageSmoothingEnabled = true; ctx.globalAlpha = vivo ? .8 + .1 * Math.sin(t * 1.7) : .85; ctx.drawImage(fraBlobSK([255, 120, 40]), c[0] - rx, c[1] - ry, rx * 2, ry * 2); ctx.restore(); });
  Pa(G.MURO + 1, () => { const img = decTintadoSK([60, 24, 18]); ctx.save(); for (let i = 0; i < 6; i++) { const u = fraModSK(t / 9 + i / 6, 1), x = lerp(C.x0, C.x1, hsh(i, 4)) + u * 300, p = PJ(x, C.y0 - 120 - u * 900, C.z1 + 100), r = (260 + u * 500) * PS(C.z1); ctx.globalAlpha = .4 * Math.sin(u * PI); ctx.drawImage(img, p[0] - r, p[1] - r, r * 2, r * 2); } ctx.restore(); });
  /* LA PASARELA, LA RUEDA Y EL TUBO (lejos: siluetas contra el resplandor del lago) */
  Pa(G.MURO + .5, () => fraPasarelaLejosSK(t, o));
  /* LAS PAREDES DE LOS LADOS y EL SUELO DE LA CIUDAD, por bandas (la niebla de cada banda tapa solo lo de detrás) */
  const E = G.EMBUDO, v0 = (E.y - G.TECHO) / (F - G.TECHO);
  A.lados.forEach(L => { Ps(L.z1 - 1, () => { for (const sg of [-1, 1]) { const za = Math.max(L.z0, CAM.z + 14); if (za < L.z1) { const Pr = poly3([[sg * G.LADO, E.y, za], [sg * G.LADO, E.y, L.z1], [sg * E.x, G.TECHO, L.z1], [sg * E.x, G.TECHO, za]]);
        if (Pr) { const a = PJ(sg * G.LADO, E.y, L.z1), b = PJ(sg * E.x, G.TECHO, L.z1), g = ctx.createLinearGradient(0, b[1], 0, a[1]); g.addColorStop(0, 'rgb(7,4,5)'); g.addColorStop(1, 'rgb(26,12,11)'); ctx.fillStyle = g; ctx.fill(Pr); } }
      decParedSK(L.T, sg * G.LADO, L.z0, L.z1, E.y, F, sg, { lejos: 15000, v0 }); } }); });
  const asc = fraAscuasBandasSK();
  A.bandas.forEach((Bd, i) => { if (Bd.z0 < desde) return; Ps(Bd.z1 - 1, () => hplane(Bd.T, G.CIUDAD.x0, G.CIUDAD.x1, Bd.z0, Bd.z1, F)); Pa(Bd.z1 - 1.5, () => fraAscuasSK(t, asc[i], F, o)); });
  /* LA COMPUERTA: bronce que suda, con el pie al rojo; las gotas que bajan y el vapor donde caen */
  Ps(C.z + 1, () => { vplane(A.puerta, [C.x0, C.z], [C.x1, C.z], C.y0, C.y1);
    if (CAM.y < C.y0) decPolySK([[C.x0, C.y0, C.z], [C.x1, C.y0, C.z], [C.x1, C.y0, C.z1], [C.x0, C.y0, C.z1]], 'rgb(196,120,60)'); });
  Pa(C.z + .5, () => {
    const s = PS(C.z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 46; i++) { const per = 2.2 + hsh(i, 2) * 3, u = fraModSK(t / per + hsh(i, 3), 1), x = lerp(C.x0 + 40, C.x1 - 40, hsh(i, 1)), y0 = C.y0 + 120 + hsh(i, 4) * 900, y = lerp(y0, C.y1, u * u);
      const p = PJ(x, y, C.z - 3), L = Math.max(1.2 / U, (18 + u * 40) * s), w = Math.max(.8 / U, 7 * s); ctx.fillStyle = `rgba(255,${170 + (1 - u) * 60 | 0},120,${.55 * Math.sin(Math.min(1, u * 6) * PI / 2)})`; ctx.fillRect(p[0] - w / 2, p[1] - L, w, L); }
    ctx.restore();
    for (let i = 0; i < 3; i++) decHumoSK(t, C.x0 + 700 + i * 1800, F - 10, C.z - 60, { col: [150, 110, 100], a: .22, h: 900, r: 300, r0: 60, wx: 90, n: 4, per: 5, seed: 40 + i }); });
  /* LAS CHIMENEAS de la ciudad, con su humo */
  for (const [x, z, h] of G.CHIMENEAS) { Ps(z, () => fraChimeneaSK(t, x, z, h, F, 'cuerpo')); Pa(z - .5, () => fraChimeneaSK(t, x, z, h, F, 'humo')); }
  /* LA NIEBLA (humo rojizo) en las juntas de las bandas y LAS CHISPAS que suben por el aire del cráter */
  for (const zv of [5000, 8000]) if (zv > desde) Ps(zv, () => fraVeloSK(zv, F, [52, 18, 13], .1 + (o.humo ?? 0) * .1));
  [[1200, 4200], [4200, 7600], [7600, 10600]].forEach(([za, zb], i) => { if (zb > desde) Pa(zb - 2, () => fraChispasCraterSK(t, za, zb, F, i)); });
  /* EL RAYO ROSA del alba: entra por la boca y baja hasta la pasarela */
  if (cie.rosa > .01) Pa(C.z - 40, () => fraRayoSK(t, cie.rosa));
  if (cache) { quietos.sort((a, b) => b[0] - a[0]); const clave = [CAM.x, CAM.y, CAM.z, CAM.zoom, CAM.tx, CAM.ty, W, H, SHX, SHY, S.x, S.y, S.z, desde, corte, Math.round(cie.a * 50), Math.round((o.humo ?? 0) * 20)].join(',');
    put_(corte + .03, () => { const Ca = FRA_SK.cacheCr || (FRA_SK.cacheCr = { c: null, clave: '' });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (Ca.clave === clave && Ca.c) { ctx.drawImage(Ca.c, 0, 0); ctx.restore(); T0(); return; } ctx.restore();
      for (const [, f] of quietos) envuelve(f)();
      if (!Ca.c || Ca.c.width !== W || Ca.c.height !== H) Ca.c = mk(W, H); const g = Ca.c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.drawImage(cv, 0, 0); g.globalCompositeOperation = 'source-over'; Ca.clave = clave; }); }
  return cie;
}
/* la pasarela vista de lejos: piso, baranda, postes, la rueda (o.giro: vueltas) y el tubo con la lava (o.lava: 0…5 marcas) */
function fraPasarelaLejosSK(t, o) {
  const G = FRA_GEO_SK, P = G.PASARELA, [rx, ry, rz, rr] = G.RUEDA, [tx, ty, tz, th] = G.TUBO; if (rz - CAM.z < 100) return; const s = PS(rz), lw = w => Math.max(.7 / U, w * s);
  ctx.save(); ctx.lineCap = 'round'; const hierro = 'rgb(22,13,12)';
  if (CAM.y < P.y) decPolySK([[P.x0, P.y, P.z0], [P.x1, P.y, P.z0], [P.x1, P.y, P.z1], [P.x0, P.y, P.z1]], 'rgb(46,30,26)');
  decPolySK([[P.x0, P.y, P.z0], [P.x1, P.y, P.z0], [P.x1, P.y + 26, P.z0], [P.x0, P.y + 26, P.z0]], hierro);
  ctx.strokeStyle = hierro; ctx.lineWidth = lw(7); ctx.beginPath();
  for (const z of [P.z0, P.z1]) for (const yy of [P.y - P.baranda, P.y - P.baranda / 2]) { const a = PJ(P.x0, yy, z), b = PJ(P.x1, yy, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  for (let x = P.x0; x <= P.x1; x += 200) for (const z of [P.z0, P.z1]) { const a = PJ(x, P.y, z), b = PJ(x, P.y - P.baranda, z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.stroke();
  /* la escalera por donde sube la Compañía (por la torre izquierda) */
  ctx.lineWidth = lw(5); ctx.beginPath(); for (let i = 0; i <= 12; i++) { const a = PJ(G.COMPUERTA.x0 - 60 - i * 26, P.y + i * 120, G.COMPUERTA.z - 20), b = PJ(G.COMPUERTA.x0 - 220 - i * 26, P.y + i * 120, G.COMPUERTA.z - 20); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
  /* la rueda: aro, ocho radios con sus cabillas y el cubo */
  const c = PJ(rx, ry, rz), R = rr * s, g = (o.giro || 0) * TAU; ctx.strokeStyle = 'rgb(30,18,14)'; ctx.lineWidth = lw(9); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, TAU); ctx.stroke(); ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = g + i / 8 * TAU; ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + Math.cos(a) * R * 1.25, c[1] + Math.sin(a) * R * 1.25); } ctx.lineWidth = lw(6); ctx.stroke();
  const pie = PJ(rx, P.y, rz); ctx.lineWidth = lw(12); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(pie[0], pie[1]); ctx.stroke(); ctx.fillStyle = 'rgb(120,70,40)'; ctx.beginPath(); ctx.arc(c[0], c[1], Math.max(.8 / U, 9 * s), 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,150,70,.5)'; ctx.lineWidth = lw(3); ctx.beginPath(); ctx.arc(c[0], c[1], R, PI * .1, PI * .9); ctx.stroke();
  /* el tubo de vidrio con la lava por sus marcas */
  const lava = clamp((o.lava ?? 1) / 5), a = PJ(tx - 9, ty - th, tz), b = PJ(tx + 9, ty, tz), hy = b[1] - a[1];
  ctx.fillStyle = 'rgba(30,20,24,.85)'; ctx.fillRect(a[0], a[1], b[0] - a[0], hy); ctx.fillStyle = cssc(FRA_LAVA_SK[6]); ctx.fillRect(a[0], b[1] - hy * lava, b[0] - a[0], hy * lava);
  ctx.strokeStyle = 'rgba(230,220,210,.7)'; ctx.lineWidth = lw(2.5); ctx.strokeRect(a[0], a[1], b[0] - a[0], hy); for (let k = 1; k < 5; k++) { const yk = b[1] - hy * k / 5; ctx.beginPath(); ctx.moveTo(a[0], yk); ctx.lineTo(a[0] + (b[0] - a[0]) * .5, yk); ctx.stroke(); }
  if (lava > 0) { const p = PJ(tx, ty - th * lava, tz); ctx.globalCompositeOperation = 'lighter'; const r = 70 * s; ctx.globalAlpha = .5; ctx.drawImage(fraBlobSK(FRA_FUEGO_SK), p[0] - r, p[1] - r, r * 2, r * 2); }
  ctx.restore();
}
/* una chimenea de ladrillo negro con la boca encendida y su humo */
function fraChimeneaSK(t, x, z, h, F, parte) {
  if (z - CAM.z < 40) return; const s = PS(z), b0 = PJ(x, F, z), b1 = PJ(x, F - h, z), w0 = 150 * s, w1 = 96 * s; if (b0[0] + w0 < -SW / 2 || b0[0] - w0 > SW / 2) { if (parte === 'cuerpo') return; decHumoSK(t, x, F - h, z, { col: [34, 24, 24], a: .35, h: 1800, r: 380, r0: 50, wx: 260, n: 5, per: 7, seed: x * .01 }); return; }
  if (parte !== 'humo') { ctx.save(); const g = ctx.createLinearGradient(0, b1[1], 0, b0[1]); g.addColorStop(0, 'rgb(14,9,10)'); g.addColorStop(.75, 'rgb(40,18,14)'); g.addColorStop(1, 'rgb(120,46,22)'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(b0[0] - w0, b0[1]); ctx.lineTo(b1[0] - w1, b1[1]); ctx.lineTo(b1[0] + w1, b1[1]); ctx.lineTo(b0[0] + w0, b0[1]); ctx.fill();
  ctx.fillStyle = 'rgba(255,120,50,.35)'; ctx.beginPath(); ctx.moveTo(b0[0] + w0 * .55, b0[1]); ctx.lineTo(b1[0] + w1 * .55, b1[1]); ctx.lineTo(b1[0] + w1, b1[1]); ctx.lineTo(b0[0] + w0, b0[1]); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.35)'; for (let k = 1; k < 6; k++) { const yk = lerp(b0[1], b1[1], k / 6), wk = lerp(w0, w1, k / 6); ctx.fillRect(b0[0] - wk, yk, wk * 2, Math.max(1 / U, 14 * s)); }
  ctx.fillStyle = 'rgb(255,150,60)'; ctx.fillRect(b1[0] - w1 * 1.15, b1[1] - 2 * s, w1 * 2.3, Math.max(1 / U, 10 * s)); ctx.restore(); } if (parte === 'cuerpo') return;
  decHumoSK(t, x, F - h, z, { col: [34, 24, 24], a: .4, h: 1800, r: 380, r0: 50, wx: 260, n: 5, per: 7, seed: x * .01 });
  const p = PJ(x, F - h, z), r = 140 * s; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .45 + .2 * fraGolpeSK(t, x * .001); ctx.drawImage(fraBlobSK(FRA_FUEGO_SK), p[0] - r, p[1] - r, r * 2, r * 2); ctx.restore();
}
/* las ascuas de la ciudad, por bandas: [x de la fragua, z, fase] */
function fraAscuasBandasSK() { if (FRA_SK.ascuas) return FRA_SK.ascuas; const G = FRA_GEO_SK, L = fraYunquesCiudadSK(); return (FRA_SK.ascuas = G.BANDAS.slice(0, -1).map((za, i) => L.filter(([, z]) => z >= za && z < G.BANDAS[i + 1]).map(([x, z, f]) => [x + FRA_CIUDAD_SK.FORJA, z, f]))); }
function fraAscuasSK(t, L, F, o) {
  if (!L || !L.length) return; const img = fraBlobSK(FRA_FUEGO_SK), xl = SW / 2 + 4, vivas = new Path2D(), brasas = new Path2D(), saltan = new Path2D(); let nb = 0;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [x, z, f] of L) { const dz = z - CAM.z; if (dz < 40) continue; const s = PS(z), p = PJ(x, F - 6, z); if (p[0] < -xl || p[0] > xl || p[1] < -520 || p[1] > 520) continue;
    const g = fraGolpeSK(t, f, o), q = Math.max(1.1 / U, (8 + 10 * g) * s);
    if (g > .22) { const r = (40 + 50 * g) * s; if (r > 1.2 / U) { ctx.globalAlpha = .28 + .4 * g; ctx.drawImage(img, p[0] - r, p[1] - r * .7, r * 2, r * 1.4); } }
    (g > .5 ? vivas : brasas).rect(p[0] - q / 2, p[1] - q / 2, q, q); nb++;
    if (g > .55) { const k = 1 - g, sp = PJ(x - 22 + k * 30, F - 30 - k * 90, z); saltan.rect(sp[0], sp[1], q * .7, q * .7); } }
  ctx.globalAlpha = 1; if (nb) { ctx.fillStyle = 'rgb(255,150,60)'; ctx.fill(brasas); ctx.fillStyle = 'rgb(255,236,170)'; ctx.fill(vivas); ctx.fillStyle = 'rgba(255,220,150,.9)'; ctx.fill(saltan); }
  ctx.restore();
}
/* un velo de humo a la profundidad z: tapa lo que queda detrás, por encima de la raya del suelo (y = F) a esa distancia (espeso en la raya y
   desvaneciéndose 700 unidades hacia arriba: no se pinta la pantalla entera), con el borde deshecho */
function fraVeloSK(z, F, col, a) { if (z - CAM.z < 40 || a < .005) return; const yl = Math.min(520, PJ(0, F, z)[1]), e = 80; if (yl < -520) return;
  const hv = Math.min(700, yl - e + 522); ctx.save(); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true; if (hv > 0) ctx.drawImage(fraTiraSK(col, 0, 1), -SW / 2 - 2, yl - e - hv, SW + 4, hv); ctx.drawImage(fraTiraSK(col, 1, 0), -SW / 2 - 2, yl - e, SW + 4, e);
  ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 1; ctx.drawImage(fraTiraSK(FRA_FUEGO_SK, 0, .12), -SW / 2 - 2, yl - 160, SW + 4, 160); ctx.restore(); }
/* chispas que suben por el aire del cráter, de za a zb */
function fraChispasCraterSK(t, za, zb, F, i, n = 40) {
  const P = [new Path2D(), new Path2D(), new Path2D(), new Path2D()], COL = ['rgb(255,230,150)', 'rgb(255,176,90)', 'rgb(255,120,50)', 'rgb(220,70,20)'];
  for (let k = 0; k < n; k++) { const h = q => hsh(k + i * 97, q), per = 5 + h(1) * 6, u = fraModSK(t / per + h(2), 1), z = lerp(za, zb, h(3)); if (z - CAM.z < 50) continue;
    const x = -3800 + h(4) * 7600 + Math.sin(u * 7 + h(5) * 9) * 160 + u * 400, y = F - 100 - u * (2600 + h(6) * 1600), p = PJ(x, y, z); if (Math.abs(p[0]) > SW / 2 || Math.abs(p[1]) > 520) continue;
    if (Math.sin(t * 9 + k) < -.6) continue; const q = Math.max(1 / U, 9 * PS(z)); P[Math.min(3, Math.floor(u * 4))].rect(p[0], p[1], q, q); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let j = 0; j < 4; j++) { ctx.globalAlpha = .85 - j * .18; ctx.fillStyle = COL[j]; ctx.fill(P[j]); } ctx.restore();
}
/* el rayo rosa: de la boca del cráter a la pasarela, con polvo dentro */
function fraRayoSK(t, k) {
  const G = FRA_GEO_SK, a = [-900, G.TECHO, 7000], b = [G.RUEDA[0], G.RUEDA[1] + 60, G.RUEDA[2] - 80], w0 = 420, w1 = 640;
  const Pq = poly3([[a[0] - w0, a[1], a[2]], [a[0] + w0, a[1], a[2]], [b[0] + w1, b[1], b[2]], [b[0] - w1, b[1], b[2]]]); if (!Pq) return; const pa = PJ(...a), pb = PJ(...b);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(pa[0], pa[1], pb[0], pb[1]); g.addColorStop(0, cssc(FRA_ROSA_SK, .5 * k)); g.addColorStop(.7, cssc(FRA_ROSA_SK, .3 * k)); g.addColorStop(1, cssc([255, 220, 220], .55 * k)); ctx.fillStyle = g; ctx.fill(Pq);
  ctx.clip(Pq); for (let i = 0; i < 40; i++) { const u = fraModSK(hsh(i, 1) + t * .02 * (1 + hsh(i, 2)), 1), x = lerp(a[0], b[0], u) + (hsh(i, 3) - .5) * lerp(w0, w1, u) * 1.6, y = lerp(a[1], b[1], u) + Math.sin(t * .5 + i) * 30, z = lerp(a[2], b[2], u), p = PJ(x, y, z), q = Math.max(1 / U, 10 * PS(z));
    ctx.fillStyle = `rgba(255,236,240,${.5 * k * (.5 + .5 * Math.sin(t * 2 + i))})`; ctx.fillRect(p[0], p[1], q, q); }
  ctx.restore();
}
/* el cierre: el azul frío que baja de la boca con el alba y el rosa del rayo, sobre todo el cuadro (antes de las luces) */
function fraAlbaVeloSK(cie, k = 1) {
  if (cie.azul > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = clamp(.42 * cie.azul * k); ctx.imageSmoothingEnabled = true; ctx.drawImage(fraTiraSK(FRA_AZUL_SK, 1, 0), 0, 0, W, H * .85); ctx.restore(); T0(); }
  if (cie.rosa > .01) tint(FRA_ROSA_SK.join(','), .1 * cie.rosa, 'screen');
}

/* =====================================================================
   LA LUZ PARA LOS PERSONAJES: el fuego desde abajo (cálido, de frente o por detrás según el plano) y, con el alba, el azul frío desde arriba
   ===================================================================== */
function fraOpcSK(L, cie, contra, ex) {
  /* segunda vuelta: SKI es negro, morado y blanco. El fuego recorta la silueta por UN lado, el frío de la boca por arriba, y casi nada de baño */
  const k = clamp(L.k), az = cie ? cie.azul : 0, lado = L.lado || 'der', otro = lado === 'der' ? 'izq' : 'der';
  const borde = [{ col: [255, 160, 78], a: clamp(.62 + .34 * k), lado }, { col: [255, 120, 60], a: contra ? .34 + .2 * k : .16, lado: otro }, { col: [156, 186, 246], a: .42 + .3 * az, lado: 'arriba' }];
  const luz = [(contra ? lerp(.84, .92, k) : lerp(.9, 1, k)) + .04 * az, { col: FRA_FUEGO_SK, a: .03 + .05 * k, modo: 'screen' }];
  return { y: 0, luz, borde, sombraCol: '10,4,4', sombraA: contra ? .3 : .45, ...ex };
}
function fraFinSK(o, cie, def = {}) { return decCierreSK(o, { tono: [255, 232, 214], vig: .74, ...def, antesLuz: () => { if (def.antesLuz) def.antesLuz(); fraAlbaVeloSK(cie); } }); }
/* un rótulo de prueba (o.marcas) en un punto [x, alto, z] */
function fraMarcaSK(p, s, c) { if (!p || p[2] - CAM.z < 20) return; const q = PJ(p[0], -(p[1] || 0), p[2]); ctx.fillStyle = c; ctx.fillRect(q[0] - 3, q[1] - 3, 6, 6); ctx.fillText(s, q[0], q[1] - 8); }

/* =====================================================================
   1 · LA CORNISA · fraCornisaSK(put_, t, o) → D
   o.vista 'abismo' (de serie: mirando a la Fragua; la cámara en la cornisa, hacia +z) | 'pared' (el contraplano: la pared con el túnel, la boca del
   campamento y la fila de tarros; en coordenadas del contraplano xB = −x, zB = −z, la cámara sobre el vacío mirando hacia la pared).
   o: { alba, lava, giro (la rueda, lejos), ojos (0…1: ojos en el fondo del campamento, relleno barato; los trasgos de verdad los pone K5),
        humo, pulso, items, post, tono }
   D: { fin, luz, luzSK, altoSK → 0, opcSK(x, z, ex), vista, m(x, z) (del mapa a las coordenadas de la vista y al revés: es su propia inversa),
        borde(x) (la z del labio en el mapa), sitios: { silueta, ski, brann, brusca, pliego, borde {ski, brann}, compania [[x, z]…], tarros [[x, z]…],
        caravana [[x, z]…] (de la senda a donde para), recolectora, tunel, campo }, cie } (los sitios, en las coordenadas de la vista)
   ===================================================================== */
const FRA_CORNISA_SK = {
  abismo: { silueta: [0, 430], ski: [-250, 150], brann: [120, 380], brusca: [-520, 40], pliego: [-420, -120],
    borde: { ski: [240, 440], brann: [-150, 410], brusca: [520, 400], pliego: [-560, 380] },
    compania: [[300, -560], [520, -500], [760, -560], [980, -480], [420, -380], [680, -330], [900, -300], [1100, -380], [240, -250], [560, -200], [820, -180], [1060, -220]],
    caravana: [[-2600, -400], [-1800, -400], [-900, -380], [-300, -360]], recolectora: [-300, -360], ogro: [700, -250] },
  pared: { ski: [250, 60], brann: [-120, -80], brusca: [620, 0], pliego: [-40, -200], borde: { ski: [-240, -440], brann: [150, -410] },
    compania: [[-600, 640], [-820, 600], [-380, 600], [-700, 520], [-480, 500], [-900, 470], [-260, 460], [-600, 400], [-780, 340], [-420, 330], [-980, 300], [-180, 280]],
    caravana: [[2600, 400], [1800, 400], [900, 380], [300, 360]], recolectora: [300, 360], ogro: [-700, 250] },
};
function fraCornisaSK(put_, t, o = {}) {
  const G = FRA_GEO_SK, Co = fraPintaCornisaSK(), C = G.CORNISA, P = FRA_PARED_SK, vB = o.vista === 'pared';
  lightsBegin(); T0(); fill('rgb(4,2,3)');
  let cie;
  if (!vB) {
    /* EL ABISMO: todo el cráter (el mismo mapa) y, delante, la cornisa */
    cie = fraCraterSK(put_, t, o);
    put_(G.BORDE + 60, () => { /* chispas y vaho que suben por delante del borde (detrás del suelo de la cornisa: asoman por encima del labio) */
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 46; k++) { const h = q => hsh(k, q + 70), per = 3 + h(1) * 4, u = fraModSK(t / per + h(2), 1), z = 540 + h(3) * 500; if (z - CAM.z < 30) continue;
        const x = -2400 + h(4) * 4600 + Math.sin(u * 6 + h(5) * 9) * 60, y = 500 - u * (900 + h(6) * 900), p = PJ(x, y, z), q = Math.max(1 / U, 5 * PS(z));
        ctx.fillStyle = cssc(mixc([255, 236, 170], [255, 80, 20], u), (1 - u) * .85); ctx.fillRect(p[0], p[1], q, q * (1 + (1 - u) * 1.5)); }
      ctx.restore();
      for (let i = 0; i < 2; i++) decHumoSK(t, -1200 + i * 2200, 300, 640, { col: [90, 40, 30], a: .12, h: 700, r: 300, r0: 120, wx: 60, n: 5, per: 6, seed: 80 + i }); });
    put_(G.BORDE + 2, () => { /* la luz que sube por la caída, por encima del labio */
      const a = PJ(C.x0, -520, G.BORDE), b = PJ(C.x1, 30, G.BORDE); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.imageSmoothingEnabled = true; ctx.globalAlpha = .55 + .08 * Math.sin(t * 1.3);
      ctx.drawImage(fraTiraSK(FRA_FUEGO_SK, 0, .65), a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); });
    put_(G.BORDE, () => { hplane(Co.suelo, C.x0, C.x1, C.z0, C.z1, 0); });
    put_(G.BORDE - 1, () => vplane(Co.cara, [C.x1, G.BORDE], [C.x1, C.z0], -P.ALTO, 0, { u0: 0, u1: .25, v0: 0, v1: .5, strips: true, n: 16 }));
  } else {
    /* EL CONTRAPLANO (xB = −x, zB = −z): la caída (de cerca), el suelo, la pared con el túnel y la boca del campamento, y lo negro de detrás */
    cie = fraCieloSK(o.alba);
    const zP = -C.z0, zF = -(G.BORDE - 60);
    put_(zP + 400, () => { /* el fondo de la boca del campamento: una lumbre que casi no alumbra y, si o.ojos, ojos que parpadean en lo oscuro */
      const K = P.CAMPO, a = PJ(K.x0, -K.alto, zP + 300), b = PJ(K.x1, 0, zP + 300); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .5 + .1 * Math.sin(t * 5.3) * Math.sin(t * 2.1);
      const r = (b[0] - a[0]) * .35, c = PJ((K.x0 + K.x1) / 2 + 120, -30, zP + 300); ctx.drawImage(fraBlobSK([140, 56, 24]), c[0] - r, c[1] - r * .6, r * 2, r * 1.2); ctx.restore();
      const n = Math.round(clamp(o.ojos ?? 0) * 22); for (let i = 0; i < n; i++) { const x = lerp(K.x0 + 80, K.x1 - 80, hsh(i, 31)), z = zP + 60 + hsh(i, 32) * 220, al = 40 + hsh(i, 33) * 90, bl = fraModSK(t / (2.5 + hsh(i, 34) * 3) + hsh(i, 35), 1) < .06;
        if (bl) continue; const p = PJ(x, -al, z), s = PS(z), q = Math.max(1 / U, 3.4 * s), d = 7 * s; ctx.fillStyle = `rgba(255,${200 + hsh(i, 36) * 50 | 0},120,${.75 * (1 - (z - zP) / 400)})`; ctx.fillRect(p[0] - d - q / 2, p[1], q, q); ctx.fillRect(p[0] + d - q / 2, p[1], q, q); } });
    put_(zP + 300, () => { /* el túnel: negro, con un resplandor muy al fondo */
      const T = P.TUNEL, c = PJ(T.x, -T.alto * .4, zP + 900), r = T.ancho * PS(zP + 900); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .25; ctx.drawImage(fraBlobSK([90, 40, 30]), c[0] - r, c[1] - r, r * 2, r * 2); ctx.restore(); });
    put_(zP + 1, () => { vplane(Co.pared, [P.X0, zP], [P.X1, zP], -P.ALTO, 0);
      const a = PJ(P.X0, -P.ALTO - 300, zP), b = PJ(P.X1, -P.ALTO, zP); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(fraTiraSK([4, 2, 3], 1, 0), a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); });
    put_(zP, () => { hplane(Co.sueloB, -C.x1, -C.x0, -C.z1, -C.z0, 0); });
    put_(zF, () => { vplane(Co.cara, [-2100, zF], [2600, zF], 0, G.FONDO); });
    put_(zF + 1, () => vplane(Co.cara, [-C.x1, zP], [-C.x1, -G.BORDE], -P.ALTO, 0, { u0: .25, u1: 0, v0: 0, v1: .5, strips: true, n: 16 }));
    put_(zF - 1, () => { /* lo que sube de la Fragua: humo rojizo y chispas por delante de la caída */
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 40; k++) { const h = q => hsh(k, q + 90), per = 3 + h(1) * 4, u = fraModSK(t / per + h(2), 1), z = zF - 60 - h(3) * 500; if (z - CAM.z < 30) continue;
        const x = -2000 + h(4) * 4500 + Math.sin(u * 6 + h(5) * 9) * 60, y = 1600 - u * (2600 + h(6) * 900), p = PJ(x, y, z), q = Math.max(1 / U, 5 * PS(z)); ctx.fillStyle = cssc(mixc([255, 236, 170], [255, 80, 20], u), (1 - u) * .8); ctx.fillRect(p[0], p[1], q, q * 1.6); }
      ctx.restore(); for (let i = 0; i < 2; i++) decHumoSK(t, -900 + i * 2200, 1400, zF - 200, { col: [80, 34, 26], a: .14, h: 1600, r: 360, r0: 160, wx: 60, n: 5, per: 7, seed: 90 + i }); });
  }
  const m = (x, z) => vB ? [-x, -z] : [x, z], S = FRA_CORNISA_SK[vB ? 'pared' : 'abismo'];
  const luz = (x, y, z) => { const zm = vB ? -z : z, k = clamp(.25 + .75 * Math.pow(clamp((zm + 500) / 1000), 1.6)); return { k, col: FRA_FUEGO_SK }; };
  const D = { fin: fraFinSK(o, cie, vB ? { despues: () => { } } : {}), luz, altoSK: () => 0, vista: vB ? 'pared' : 'abismo', m, cie,
    borde: x => Co.borde(vB ? -x : x) * (vB ? -1 : 1),
    sitios: { ...S, tarros: Array.from({ length: P.TARROS.n }, (_, i) => vB ? [P.TARROS.x0 + i * P.TARROS.paso, P.TARROS.z] : [-(P.TARROS.x0 + i * P.TARROS.paso), -P.TARROS.z]),
      tunel: vB ? [P.TUNEL.x, -C.z0 - 10] : [-P.TUNEL.x, C.z0 + 10], campo: vB ? [(P.CAMPO.x0 + P.CAMPO.x1) / 2, -C.z0 - 10] : [-(P.CAMPO.x0 + P.CAMPO.x1) / 2, C.z0 + 10] } };
  D.opcSK = (x, z, ex) => fraOpcSK(luz(x, -80, z), cie, !vB, ex);
  /* la luz del fuego: desde el borde (de cara en el contraplano), y un resplandor por la caída */
  put_(CAM.z + 15, () => { const e = PJ(0, 0, vB ? -G.BORDE : G.BORDE); if (vB) LGT(0, 560, SW * .8, '255,120,50', .2); else LGT(e[0], e[1] - 40, SW * .55, '255,120,50', .16); });
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   2 · LA FRAGUA HONDA DESDE ARRIBA · fraHondaSK(put_, t, o) → D
   El mismo mapa que la cornisa: la cámara puede estar en la cornisa, detrás de ella y en alto (el plano general) o volando sobre la ciudad.
   o: { alba, lava (0…5: el tubo), giro (la rueda), humo (0…1: más niebla), pulso, cornisa (true: el saliente en primer término), items, post, tono }
   D: { fin, luz, luzSK, altoSK, opcSK, cie, compuerta {x0, x1, z, y0, y1, cresta [x, alto, z]}, pasarela {x0, x1, z0, z1, y}, rueda [x, y, z, r],
        tubo [x, y, z, alto], lago (y), boca {x, z, rx, rz, y}, ciudad {x0, x1, z0, z1, y}, chimeneas, canal, cornisa {borde}, suelo (el origen de
        fraSueloSK en este mapa), sitios (los de la cornisa, vista abismo) }  · y = la del motor (hacia abajo); los «alto» en cm hacia arriba
   ===================================================================== */
function fraHondaSK(put_, t, o = {}) {
  const G = FRA_GEO_SK, C = G.COMPUERTA; lightsBegin(); T0(); fill('rgb(4,2,3)');
  const cie = fraCraterSK(put_, t, o);
  if (o.cornisa !== false && CAM.z < G.BORDE) { const Co = fraPintaCornisaSK(), Cc = G.CORNISA; put_(G.BORDE + 2, () => { const a = PJ(Cc.x0, -400, G.BORDE), b = PJ(Cc.x1, 30, G.BORDE); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .5; ctx.imageSmoothingEnabled = true; ctx.drawImage(fraTiraSK(FRA_FUEGO_SK, 0, .6), a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); });
    put_(G.BORDE, () => hplane(Co.suelo, Cc.x0, Cc.x1, Cc.z0, Cc.z1, 0)); }
  put_(CAM.z + 15, () => { const p = PJ(0, G.FONDO, 6000); LGT(p[0], p[1], SW * .6, '255,110,40', .16); });
  const luz = (x, y, z) => ({ k: z < G.BORDE + 10 ? clamp(.25 + .75 * Math.pow(clamp((z + 500) / 1000), 1.6)) : .7, col: FRA_FUEGO_SK });
  const D = { fin: fraFinSK(o, cie), luz, altoSK: (x, z) => z > G.BORDE ? -G.FONDO : 0, cie,
    compuerta: { x0: C.x0, x1: C.x1, z: C.z, y0: C.y0, y1: C.y1, cresta: [0, -C.y0, C.z] }, pasarela: { ...G.PASARELA }, rueda: G.RUEDA.slice(), tubo: G.TUBO.slice(), lago: G.LAGO,
    boca: { ...G.BOCA }, ciudad: { ...G.CIUDAD, y: G.FONDO }, chimeneas: G.CHIMENEAS, canal: G.CANAL, cornisa: { borde: x => fraPintaCornisaSK().borde(x) }, suelo: { x: G.SUELO.x, y: G.FONDO, z: G.SUELO.z }, sitios: FRA_CORNISA_SK.abismo };
  D.opcSK = (x, z, ex) => fraOpcSK(luz(x, -80, z), cie, true, ex);
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   3 · LA FRAGUA A RAS DE SUELO · fraSueloSK(put_, t, o) → D
   Coordenadas propias (cm): el suelo de la ciudad en y 0; es el mapa con el origen en (−400, +2200, 2400): x = xMapa + 400, z = zMapa − 2400.
   Las filas de yunques en z FRA_SUELO_SK.FILAS (140 delante de la calle; 640…2560 detrás), cada 180 a lo ancho; la CALLE por donde baja SKI,
   z 300…540; el puesto de Rescoldo en x −420…330, z 640…920; el pozo en (−780, 700); la campana en (950, 1500). Al fondo, la compuerta (z 8500),
   la pasarela y, arriba, la boca.
   o: { alba, lava, giro, humo, pulso, coro (true: el coro de K6, tizCoroSK, en D.coro; false: nadie; si K6 no está, un relleno),
        coroOp (lo que se pase a tizCoroSK), sinCoro ([i…] índices de D.coro que no se ponen, p. ej. el sitio donde va un Tizne con nombre),
        utileria (true: el yunque grande, el libre, el fuelle y la pila son los de K6, tizUtilSK; false o sin K6: los míos),
        fuego (1: el de la fragua de Rescoldo; 0 apagada), fuelle (0…1 cerrado → abierto, o una función de t; de serie respira solo si o.soplando),
        soplando (true: el fuelle va y viene solo), vapor (t0: la pila suelta el vapor), pozo (1: el brillo violeta; o.blup t0: una burbuja que revienta),
        campana (t0: la campana suena: se mece y se apaga), items, post, tono }
   D: { fin, luz, luzSK, altoSK(x, z) (38 sobre el yunque libre), opcSK, cie, coro [{x, z, dir, y, fila, fase, yunque [x, z], forja [x, z]}],
        unidades, filas, calle {z0, z1, z}, camino [[x, z]…] (la bajada de SKI por la calle hasta el puesto), puesto {yunque, rescoldo, fragua,
        fuelle, pila, asiento, ski, chispa, boca = fuego [x, alto, z] (la boca de la fragua: Ganga), agua [x, alto, z] (la superficie de la pila), cara / caraLibre
        [x, alto, z] (las caras de los yunques), fuelleBoca, fuelleMango [x, alto, z]},
        pozo {x, z, r, paleros, monton}, campana {x, z, alto, boca [x, alto, z]}, brusca, mandil, compuerta, pasarela, rueda, tubo, boca (en estas
        coordenadas) }
   ===================================================================== */
function fraSueloSK(put_, t, o = {}) {
  const G = FRA_GEO_SK, Q = FRA_SUELO_SK, Pz = Q.PUESTO, Po = Q.POZO, Ca = Q.CAMPANA, A = fraPintaSueloSK(), SP = fraPintaSpritesSK(), U_ = fraUnidadesSK();
  const SX = G.SUELO.x, SZ = G.SUELO.z;
  lightsBegin(); T0(); fill('rgb(4,2,3)');
  const cie = fraCraterSK(put_, t, o, { x: SX, y: G.FONDO, z: SZ, desde: 5000, corte: Q.Z1 + 2 });
  /* el suelo de cerca */
  put_(Q.Z1 + 1, () => hplane(A.T, Q.X0, Q.X1, Q.Z0, Q.Z1, 0));
  /* la niebla de cerca (humo de las fraguas) */
  for (const [zv, a] of [[2550, .14]]) put_(zv, () => fraVeloSK(zv, 0, [60, 22, 16], a + (o.humo ?? 0) * .08));
  /* LAS FRAGUAS DEL CORO: la de piedra con su fuego (a la derecha de cada yunque), y el resplandor a compás */
  const ola = (o.coroOp && o.coroOp.ola) ?? .07, golpe = u => fraGolpeSK(t - u.r * ola, 0, o);
  const filas = new Map(); for (const u of U_) { if (u.z - CAM.z < 15) continue; if (!filas.has(u.z)) filas.set(u.z, []); filas.get(u.z).push(u); }
  for (const [zf, L] of filas) put_(zf + 2, () => { const s = PS(zf), xl = SW / 2 + 90 * s, img = fraBlobSK(FRA_FUEGO_SK);
    for (const u of L) { const p = PJ(u.x + Q.FORJA, 0, zf); if (p[0] < -xl || p[0] > xl || p[1] < -540) continue; bill(SP.unidad[u.v], u.x, 0, zf + 2); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const u of L) { const p = PJ(u.x + Q.FORJA, -14, zf); if (p[0] < -xl || p[0] > xl || p[1] < -540) continue; const g = golpe(u), r = (60 + 40 * g) * s; ctx.globalAlpha = .3 + .35 * g; ctx.drawImage(img, p[0] - r, p[1] - r * .8, r * 2, r * 1.6); }
    ctx.restore(); if (s > .45) { const FF = fraFuegosSK(); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .9; for (const u of L) { const p = PJ(u.x + Q.FORJA, -16, zf + 1); if (p[0] < -xl || p[0] > xl) continue; const w = 18 * s, h = (16 + 10 * golpe(u)) * s; ctx.drawImage(FF[Math.floor(t * 12 + (u.c + u.r) * 5) & 7], p[0] - w / 2, p[1] - h, w, h); } ctx.restore(); } });
  /* EL CORO (K6): sitios a la izquierda de cada yunque, mirando a la derecha (el yunque lo pone tizCoroSK, delante del Tizne) */
  const coro = U_.map(u => ({ x: u.x - 30, z: u.z - 6, dir: 1, y: 0, fila: u.r, fase: u.fase, yunque: [u.x, u.z], forja: [u.x + Q.FORJA, u.z] }));
  const quita = new Set(o.sinCoro || []), coroV = coro.filter((c, i) => !quita.has(i));
  if (o.coro !== false) {
    if (typeof tizCoroSK === 'function') tizCoroSK(put_, t, { sitios: coroV.map(c => [c.x, c.z, c.dir, c.y]), ...(o.coroOp || {}) });
    else { const filasC = new Map(); for (const c of coroV) { if (c.z - CAM.z < 15) continue; if (!filasC.has(c.z)) filasC.set(c.z, []); filasC.get(c.z).push(c); }
      for (const [zc, L] of filasC) put_(zc - .3, () => { for (const c of L) { bill(SP.yunque, c.yunque[0], 0, zc + 5); fraTizneSK(t, c.x, zc, golpe({ r: c.fila })); } }); }
  }
  /* EL PUESTO DE RESCOLDO */
  fraPuestoSK(put_, t, o, SP);
  /* EL POZO DE LA ESCORIA y el montón */
  fraPozoSK(put_, t, o);
  put_(Po.monton[1], () => bill(SP.monton, Po.monton[0], 0, Po.monton[1]));
  /* LA CAMPANA */
  fraCampanaSK(put_, t, o);
  /* chispas que suben del suelo */
  put_(2598, () => fraChispasCraterSK(t, 300, 2600, 0, 7, 50));
  put_(CAM.z + 15, () => { const f = PJ(Pz.fragua.x, -90, Pz.fragua.z), k = clamp(o.fuego ?? 1); LGT(f[0], f[1], 700 * PS(Pz.fragua.z), '255,140,60', .17 * k * (.9 + .1 * Math.sin(t * 7))); });
  /* la luz: la fragua más cercana del coro y la de Rescoldo */
  const luz = (x, y, z) => { let k = .3, lado = 'der'; const r = Q.FILAS.reduce((b, zr, i) => Math.abs(z - zr) < Math.abs(z - Q.FILAS[b]) ? i : b, 0), c0 = Math.round((x - (-3510 + (r % 2) * 90)) / Q.PASO);
    for (const c of [c0 - 1, c0, c0 + 1]) { const u = U_.M.get(r * 100 + c); if (!u) continue; const d = Math.hypot(x - u.x - Q.FORJA, (z - u.z) * 1.5), kk = .55 * Math.exp(-d * d / 40000); if (kk > k - .3) lado = x < u.x + Q.FORJA ? 'der' : 'izq'; k += kk; }
    const df = Math.hypot(x - Pz.fragua.x, (z - Pz.fragua.z) * 1.3), kf = .8 * clamp(o.fuego ?? 1) * Math.exp(-df * df / 160000); if (kf > .15) lado = x < Pz.fragua.x ? 'der' : 'izq'; k += kf; return { k: clamp(k), col: FRA_FUEGO_SK, lado }; };
  const K6 = fraK6SK(o), cel = fraCeldaSK(), aAs = K6 ? Math.round(Pz.ASIENTO_ALTO * cel) : 38, aYu = K6 ? Math.round(Pz.YUNQUE_ALTO * cel) : 46;
  const altoSK = (x, z) => Math.abs(x - Pz.asiento[0]) < 24 && Math.abs(z - Pz.asiento[1]) < 14 ? aAs : 0;
  const L2 = (p, dz = 0) => [p[0], p[1] + dz], aS = ([x, y, z]) => [x - SX, -(y - G.FONDO), z - SZ];
  const D = { fin: fraFinSK(o, cie), luz, altoSK, cie, coro, unidades: U_, filas: Q.FILAS, calle: { ...Q.CALLE }, camino: Q.CAMINO.map(p => p.slice()),
    puesto: { yunque: L2(Pz.yunque), rescoldo: L2(Pz.rescoldo), fragua: { ...Pz.fragua }, fuelle: { ...Pz.fuelle }, pila: { ...Pz.pila }, asiento: L2(Pz.asiento), ski: L2(Pz.ski), chispa: L2(Pz.chispa),
      boca: [Pz.fragua.x, Pz.fragua.alto + 6, Pz.fragua.z - 20], fuego: [Pz.fragua.x, Pz.fragua.alto + 6, Pz.fragua.z - 20], agua: [Pz.pila.x, K6 ? Math.round(8 * cel) : Pz.pila.alto - 6, Pz.pila.z],
      cara: [Pz.yunque[0], aYu, Pz.yunque[1]], caraLibre: [Pz.asiento[0], aAs, Pz.asiento[1]], fuelleBoca: [Pz.fuelle.x + 8 * cel, Math.round(1.4 * cel), Pz.fuelle.z], fuelleMango: [Pz.fuelle.x - 12 * cel, Math.round(5 * cel), Pz.fuelle.z] },
    pozo: { x: Po.x, z: Po.z, r: Po.r, paleros: Po.paleros.map(p => p.slice()), monton: Po.monton.slice() }, campana: { x: Ca.x, z: Ca.z, alto: Ca.alto, boca: [Ca.x, Ca.alto - 110, Ca.z] },
    brusca: Q.BRUSCA.slice(), mandil: Q.MANDIL.slice(),
    compuerta: { x0: G.COMPUERTA.x0 - SX, x1: G.COMPUERTA.x1 - SX, z: G.COMPUERTA.z - SZ, cresta: aS([0, G.COMPUERTA.y0, G.COMPUERTA.z]), pie: aS([0, G.COMPUERTA.y1, G.COMPUERTA.z]) },
    pasarela: { x0: G.PASARELA.x0 - SX, x1: G.PASARELA.x1 - SX, z0: G.PASARELA.z0 - SZ, z1: G.PASARELA.z1 - SZ, alto: G.FONDO - G.PASARELA.y }, rueda: aS(G.RUEDA), tubo: aS(G.TUBO),
    boca: { x: G.BOCA.x - SX, z: G.BOCA.z - SZ, alto: G.FONDO - G.BOCA.y } };
  D.opcSK = (x, z, ex) => { const L = luz(x, -80, z); return { ...fraOpcSK(L, cie, false, ex), y: altoSK(x, z), ...ex }; };
  return decConItemsSK(D, put_, t, o);
}
/* un Tizne de relleno (si K6 no está): bulto de hollín de 56 cm, el ojo-ascua, el martillo arriba y abajo a compás */
function fraTizneSK(t, x, z, g) {
  if (z - CAM.z < 20) return; const s = PS(z), p = PJ(x, 0, z), w = 34 * s, h = 52 * s, q = Math.max(1 / U, 2 * s); if (p[0] < -SW / 2 - 60 || p[0] > SW / 2 + 60) return;
  ctx.fillStyle = 'rgb(16,10,10)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - h * .45, w / 2, h * .5, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,110,40,.5)'; ctx.fillRect(p[0] - w * .4, p[1] - q * 2, w * .8, q * 2);
  ctx.fillStyle = g > .5 ? 'rgb(255,226,150)' : 'rgb(240,120,40)'; ctx.fillRect(p[0] + w * .12, p[1] - h * .72, q * 2.5, q * 2.5);
  const a = -1.2 + (1 - g) * 1.6, sx = p[0] + w * .3, sy = p[1] - h * .55, L = 30 * s; ctx.strokeStyle = 'rgb(30,20,18)'; ctx.lineWidth = Math.max(1 / U, 5 * s); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a) * L, sy + Math.sin(a) * L); ctx.stroke();
  ctx.fillStyle = 'rgb(60,50,50)'; ctx.fillRect(sx + Math.cos(a) * L - 5 * s, sy + Math.sin(a) * L - 4 * s, 10 * s, 8 * s);
}
/* el puesto: la fragua de piedra con su campana de humos, el fuelle (con Chispa: o.fuelle), la pila de agua (o.vapor), el yunque grande y el libre */
const fraK6SK = o => typeof tizUtilSK === 'function' && o.utileria !== false;
const fraCeldaSK = () => typeof REP_CELL_SK !== 'undefined' ? REP_CELL_SK : 2.6;
function fraPuestoSK(put_, t, o, SP) {
  const Pz = FRA_SUELO_SK.PUESTO, F = Pz.fragua, Pi = Pz.pila, k = clamp(o.fuego ?? 1), K6 = fraK6SK(o);
  /* la fragua: un cubo de piedra (cara, lado, encimera con las brasas), la campana de humos encima y el tiro que se pierde arriba */
  put_(F.z1, () => { const al = -F.alto, R = FRA_ROCA_SK;
    decPolySK([[F.x0 + 20, -420, F.z0 + 30], [F.x1 - 20, -420, F.z0 + 30], [F.x1 - 30, -640, F.z0 + 40], [F.x0 + 30, -640, F.z0 + 40]], 'rgb(16,10,10)'); decPolySK([[F.x0 + 10, -640, F.z0 + 40], [F.x1 - 10, -640, F.z0 + 40], [F.x1 - 10, -665, F.z0 + 40], [F.x0 + 10, -665, F.z0 + 40]], 'rgb(30,18,16)');
    decPolySK([[F.x0 - 30, al - 200, F.z0 - 10], [F.x1 + 30, al - 200, F.z0 - 10], [F.x1 - 20, -420, F.z0 + 30], [F.x0 + 20, -420, F.z0 + 30]], 'rgb(30,18,16)');
    const hood = decPolySK([[F.x0 - 30, al - 200, F.z0 - 10], [F.x1 + 30, al - 200, F.z0 - 10], [F.x1 + 30, al - 170, F.z0 - 10], [F.x0 - 30, al - 170, F.z0 - 10]], cssc(mixc([40, 22, 18], [255, 140, 60], .5 * k)));
    ctx.strokeStyle = 'rgb(26,16,14)'; ctx.lineWidth = Math.max(1 / U, 6 * PS(F.z0)); ctx.beginPath(); for (const x of [F.x0 - 22, F.x1 + 22]) { const a = PJ(x, al, F.z0 - 8), b = PJ(x, al - 190, F.z0 - 8); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
    decPolySK([[F.x1, al, F.z0], [F.x1, al, F.z1], [F.x1, 0, F.z1], [F.x1, 0, F.z0]], cssc(R[3]));
    decPolySK([[F.x0, al, F.z1], [F.x1, al, F.z1], [F.x1, al, F.z0], [F.x0, al, F.z0]], cssc(mixc(R[3], [255, 120, 40], .7 * k)));
    const fr = decPolySK([[F.x0, al, F.z0], [F.x1, al, F.z0], [F.x1, 0, F.z0], [F.x0, 0, F.z0]], cssc(R[4]));
    if (fr) { ctx.save(); ctx.clip(fr); ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = Math.max(1 / U, 3 * PS(F.z0)); ctx.beginPath(); for (let y = -18; y > al; y -= 18) { const a = PJ(F.x0, y, F.z0), b = PJ(F.x1, y, F.z0); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
      const b0 = PJ(F.x0, -8, F.z0), b1 = PJ(F.x1, 0, F.z0); ctx.fillStyle = cssc([255, 120, 50], .35 * k); ctx.fillRect(b0[0], b0[1], b1[0] - b0[0], b1[1] - b0[1]); ctx.restore(); }
    if (k > .02) { fraFuegoSK(t, F.x - 30, al - 2, F.z, 60, 60 + 20 * fraGolpeSK(t, .5, o), 3, k); fraFuegoSK(t, F.x + 25, al - 2, F.z + 5, 50, 50, 7, k * .9);
      const p = PJ(F.x, al - 30, F.z), r = 160 * PS(F.z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .5 * k * (.85 + .15 * Math.sin(t * 9)); ctx.drawImage(fraBlobSK(FRA_FUEGO_SK), p[0] - r, p[1] - r, r * 2, r * 2); ctx.restore(); }
    decHumoSK(t, F.x, -670, F.z + 40, { col: [40, 26, 24], a: .3, h: 900, r: 140, r0: 40, wx: 40, n: 5, per: 5, seed: 7 }); });
  /* el fuelle: dos tablas de madera unidas por el cuero; se abre y se cierra (o.fuelle 0…1) */
  const fu = Pz.fuelle, ab = typeof o.fuelle === 'function' ? clamp(o.fuelle(t)) : o.fuelle != null ? clamp(o.fuelle) : o.soplando ? .5 + .5 * Math.sin(t * 3.2) : .7;
  if (K6) tizUtilSK(put_, t, 'fuelle', fu.x, 0, fu.z, { u: 1 - ab, dir: 1 });
  else put_(fu.z, () => { const L = 130, h0 = 26, ang = .05 + .3 * ab, x0 = fu.x - L / 2, y0 = -h0, tip = [F.x0 - 8, -48];
    const P0 = PJ(x0, y0, fu.z), P1 = PJ(fu.x + L / 2, y0 - 4, fu.z), up = [x0 + L * Math.cos(ang), y0 - L * Math.sin(ang)], P2 = PJ(up[0], up[1], fu.z), N = PJ(tip[0], tip[1], fu.z);
    ctx.save(); ctx.fillStyle = 'rgb(70,40,28)'; ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(P2[0], P2[1]); ctx.lineTo(P1[0], P1[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgb(110,70,44)'; ctx.lineWidth = Math.max(1 / U, 6 * PS(fu.z)); ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(P1[0], P1[1]); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(P2[0], P2[1]); ctx.stroke();
    ctx.strokeStyle = 'rgb(50,40,40)'; ctx.lineWidth = Math.max(1 / U, 8 * PS(fu.z)); ctx.beginPath(); ctx.moveTo(P1[0], P1[1]); ctx.lineTo(N[0], N[1]); ctx.stroke();
    const pa = PJ(fu.x - L / 2 - 20, y0 - 10, fu.z); ctx.lineWidth = Math.max(1 / U, 5 * PS(fu.z)); ctx.strokeStyle = 'rgb(90,56,36)'; ctx.beginPath(); ctx.moveTo(P2[0], P2[1]); ctx.lineTo(pa[0], pa[1] - 40 * PS(fu.z) * ab); ctx.stroke();
    const b0 = PJ(fu.x - 30, 0, fu.z), b1 = PJ(fu.x + 30, y0, fu.z); ctx.fillStyle = 'rgb(40,24,18)'; ctx.fillRect(b0[0], b1[1], b1[0] - b0[0], b0[1] - b1[1]); ctx.restore(); });
  /* la pila: una artesa de piedra con el agua negra que refleja el fuego; con o.vapor, el vapor sube */
  if (K6) { tizUtilSK(put_, t, 'pila', Pi.x, 0, Pi.z, { dir: 1 }); if (o.vapor != null) put_(Pi.z - 12, () => { const u = t - o.vapor; if (u > 0 && u < 6) decHumoSK(t, Pi.x, -8 * fraCeldaSK(), Pi.z - 10, { col: [230, 220, 216], a: .5 * Math.exp(-u / 2.2), h: 260, r: 70, r0: 30, wx: 30, n: 8, per: 1.6, seed: 3 }); }); }
  else put_(Pi.z1, () => { const al = -Pi.alto, R = FRA_ROCA_SK;
    decPolySK([[Pi.x1, al, Pi.z0], [Pi.x1, al, Pi.z1], [Pi.x1, 0, Pi.z1], [Pi.x1, 0, Pi.z0]], cssc(R[2]));
    decPolySK([[Pi.x0, al, Pi.z1], [Pi.x1, al, Pi.z1], [Pi.x1, al, Pi.z0], [Pi.x0, al, Pi.z0]], cssc(R[4]));
    const w = decPolySK([[Pi.x0 + 8, al + 3, Pi.z1 - 8], [Pi.x1 - 8, al + 3, Pi.z1 - 8], [Pi.x1 - 8, al + 3, Pi.z0 + 8], [Pi.x0 + 8, al + 3, Pi.z0 + 8]], 'rgb(14,12,22)');
    if (w) { ctx.save(); ctx.clip(w); const p = PJ(Pi.x - 20, al, Pi.z); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .35 + .1 * Math.sin(t * 2.3); const r = 50 * PS(Pi.z); ctx.drawImage(fraBlobSK(FRA_FUEGO_SK), p[0] - r * 1.5, p[1] - r * .5, r * 3, r); ctx.restore(); }
    decPolySK([[Pi.x0, al, Pi.z0], [Pi.x1, al, Pi.z0], [Pi.x1, 0, Pi.z0], [Pi.x0, 0, Pi.z0]], cssc(R[3]));
    if (o.vapor != null) { const u = t - o.vapor; if (u > 0 && u < 6) decHumoSK(t, Pi.x, al - 4, Pi.z - 10, { col: [230, 220, 216], a: .5 * Math.exp(-u / 2.2), h: 260, r: 70, r0: 30, wx: 30, n: 8, per: 1.6, seed: 3 }); } });
  /* los yunques: el de Rescoldo (cara a 46) y el libre (cara a 38: el asiento de SKI) */
  if (K6) { tizUtilSK(put_, t, 'yunqueGrande', Pz.yunque[0], 0, Pz.yunque[1], { alto: Pz.YUNQUE_ALTO, dir: 1 }); tizUtilSK(put_, t, 'yunque', Pz.asiento[0], 0, Pz.asiento[1], { alto: Pz.ASIENTO_ALTO, dir: -1 }); return; }
  put_(Pz.yunque[1], () => bill(SP.yunqueG, Pz.yunque[0], 0, Pz.yunque[1]));
  put_(Pz.asiento[1], () => bill(SP.yunque, Pz.asiento[0], 0, Pz.asiento[1]));
}
/* el pozo de la escoria: un brocal de piedra, lo negro de dentro con su brillo violeta que corre, y las burbujas (o.blup: t0 de la que revienta) */
function fraPozoSK(put_, t, o) {
  const Po = FRA_SUELO_SK.POZO, r = Po.r, ring = (rr, y = 0) => Array.from({ length: 40 }, (_, i) => { const a = i / 40 * TAU; return [Po.x + Math.cos(a) * rr, y, Po.z + Math.sin(a) * rr * .8]; });
  put_(Po.z + r, () => { const ext = decPolySK(ring(r + 26, -10), 'rgb(40,24,22)'); const ins = decPolySK(ring(r, -10), 'rgb(4,2,8)'); if (!ins) return;
    ctx.save(); ctx.clip(ins); ctx.globalCompositeOperation = 'lighter'; const k = clamp(o.pozo ?? 1), c = PJ(Po.x, 0, Po.z), s = PS(Po.z);
    for (let i = 0; i < 4; i++) { const ph = t * (.25 + i * .07) + i * 1.7, x = c[0] + Math.cos(ph) * r * .5 * s, y = c[1] + Math.sin(ph * 1.3) * r * .25 * s, rr = (50 + 20 * Math.sin(t + i)) * s;
      ctx.globalAlpha = .22 * k; ctx.drawImage(fraBlobSK([150, 80, 255]), x - rr * 1.6, y - rr * .5, rr * 3.2, rr); }
    for (let i = 0; i < 6; i++) { const per = 2.4 + hsh(i, 5) * 2, u = fraModSK(t / per + hsh(i, 6), 1), x = c[0] + (hsh(i, 7) - .5) * r * 1.2 * s, y = c[1] + (hsh(i, 8) - .5) * r * .5 * s, q = (4 + u * 8) * s;
      ctx.globalAlpha = .5 * k * Math.sin(u * PI); ctx.strokeStyle = 'rgb(180,130,255)'; ctx.lineWidth = Math.max(1 / U, 1.5 * s); ctx.beginPath(); ctx.ellipse(x, y, q, q * .5, 0, 0, TAU); ctx.stroke(); }
    if (o.blup != null) { const u = (t - o.blup) / .6; if (u > 0 && u < 1) { ctx.globalAlpha = 1 - u; ctx.strokeStyle = 'rgb(210,170,255)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); ctx.ellipse(c[0], c[1], (10 + u * 60) * s, (5 + u * 30) * s, 0, 0, TAU); ctx.stroke(); } }
    ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(160,100,255,.35)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.stroke(ins); ctx.restore();
    if (ext) { ctx.save(); ctx.strokeStyle = 'rgba(255,140,70,.35)'; ctx.lineWidth = Math.max(1 / U, 4 * s); ctx.stroke(ext); ctx.restore(); }
    decHumoSK(t, Po.x, -10, Po.z, { col: [60, 30, 90], a: .16, h: 260, r: 100, r0: 60, wx: 30, n: 4, per: 5, seed: 11 }); });
}
/* la campana: dos postes de hierro, el yugo y la campana de bronce; con o.campana (t0) se mece y se apaga */
function fraCampanaSK(put_, t, o) {
  const Ca = FRA_SUELO_SK.CAMPANA; put_(Ca.z, () => { const s = PS(Ca.z), top = -Ca.alto, hierro = 'rgb(24,16,14)'; if (Ca.z - CAM.z < 20) return;
    ctx.save(); ctx.strokeStyle = hierro; ctx.lineWidth = Math.max(1 / U, 12 * s); ctx.beginPath(); for (const dx of [-110, 110]) { const a = PJ(Ca.x + dx, 0, Ca.z), b = PJ(Ca.x + dx * .8, top, Ca.z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } const y0 = PJ(Ca.x - 130, top, Ca.z), y1 = PJ(Ca.x + 130, top, Ca.z); ctx.moveTo(y0[0], y0[1]); ctx.lineTo(y1[0], y1[1]); ctx.stroke();
    const u = o.campana != null ? t - o.campana : -1, ang = u > 0 ? .5 * Math.exp(-u / 2.5) * Math.sin(u * 4.2) : 0, piv = PJ(Ca.x, top + 8, Ca.z);
    ctx.translate(piv[0], piv[1]); ctx.rotate(ang); const H = 100 * s, Wb = 46 * s; const g = ctx.createLinearGradient(-Wb, 0, Wb, 0); g.addColorStop(0, 'rgb(60,34,18)'); g.addColorStop(.6, 'rgb(170,110,50)'); g.addColorStop(1, 'rgb(240,170,90)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-Wb * .45, 10 * s); ctx.quadraticCurveTo(-Wb * .6, H * .6, -Wb, H); ctx.lineTo(Wb, H); ctx.quadraticCurveTo(Wb * .6, H * .6, Wb * .45, 10 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(30,16,10)'; ctx.fillRect(-Wb, H - 4 * s, Wb * 2, 6 * s); ctx.fillStyle = 'rgb(90,56,30)'; ctx.beginPath(); ctx.arc(Math.sin(-ang) * 20 * s, H + 4 * s, 7 * s, 0, TAU); ctx.fill();
    if (u > 0 && u < 3) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .3 * Math.exp(-u); ctx.drawImage(fraBlobSK([255, 200, 120]), -Wb * 2, -H * .3, Wb * 4, H * 1.6); }
    ctx.restore(); });
}

/* =====================================================================
   LOS ENCUADRES: [x, z, ps, yc, sy, cz, cy (, tx)] como en cEnc (el punto (x, yc, z) cae en pantalla en sy con escala ps; la cámara en z cz, y cy).
   cornisa (vista abismo) y cornisaB (vista pared, en sus coordenadas) · honda (el mapa) · suelo (sus coordenadas). La cámara no se inclina: el
   «picado» es una cámara alta con el horizonte arriba.
   ===================================================================== */
const FRA_ENC_SK = {
  cornisa: {
    general: [0, 0, .4, 0, 380, -2400, -1200],            /* la cornisa con la Fragua debajo y la boca arriba: el plano del capítulo 6 */
    silueta: [0, 430, .9, -120, 120, -700, -60],          /* contraluz: la silueta con cuernos (Brann en sitios.silueta) contra el fuego */
    grupo: [-150, 150, 1.1, -80, 160, -600, -150],        /* SKI, Brann, Brusca y Pliego en la cornisa */
    borde: [0, 430, .7, -60, 330, -900, -900],            /* desde detrás y en alto: los del borde y la Fragua entera a sus pies */
    asoma: [240, 440, 1.5, -100, 200, -150, -260],        /* SKI asomado al borde, de espaldas */
    caravana: [-1200, -380, .7, -80, 140, -2400, -200],   /* la senda: llega la caravana */
  },
  cornisaB: {
    general: [200, 400, .45, -300, 120, -2200, -400],     /* la pared con el túnel, el campamento y los tarros */
    ojos: [-600, 640, 1.1, -120, 60, -700, -140],         /* la boca del campamento: los ojos en lo oscuro */
    tarros: [-1500, 580, 1.0, -120, 100, -800, -200],     /* la fila de tarros contra la pared */
    tunel: [1300, 690, .9, -200, 40, -900, -160],         /* la boca del túnel */
    grupo: [200, 0, 1.0, -80, 160, -1200, -180],          /* SKI y los suyos, de cara, con el fuego de frente */
  },
  honda: {
    general: [0, 6000, .12, 2200, 330, -2600, -2600],     /* LA FRAGUA HONDA: la ciudad, la compuerta, la boca (desde detrás de la cornisa, en alto) */
    picado: [0, 3000, .2, 2200, 450, 300, -300],          /* desde el borde, mirando abajo: la ciudad a los pies */
    ciudad: [-800, 4200, .3, 2200, 300, 1200, 600],       /* volando sobre los yunques: cientos de ascuas a compás */
    compuerta: [0, 10900, .16, 300, 60, 3500, 0],         /* la compuerta de bronce que suda, con la pasarela encima */
    pasarela: [300, 11080, .55, -1600, 0, 8200, -1500],   /* la pasarela y la rueda (lejos: de cerca es de E6) */
    boca: [0, 6500, .18, -4300, -200, 1500, 1000],        /* la boca del cráter, el cielo del capítulo (con el alba, el rayo) */
  },
  suelo: {
    general: [0, 700, .5, 0, 250, -1200, -700],           /* las calles de yunques, el puesto y el pozo; al fondo la compuerta */
    bajaA: [-2300, 420, 1.3, -80, 160, -200, -350],       /* travelling: SKI baja por la calle entre los yunques (A → B) */
    bajaB: [-500, 450, 1.3, -80, 160, -170, -350],
    puesto: [0, 700, 1.4, -70, 150, 150, -260],           /* el puesto de Rescoldo: SKI, Rescoldo, el fuego, la pila */
    puesto2: [-120, 800, 2.4, -60, 120, 420, -150],       /* de cerca: el yunque de Rescoldo y la boca de la fragua */
    asiento: [300, 700, 2.0, -80, 150, 330, -160],        /* SKI sentado en el yunque libre */
    pozo: [-780, 680, 1.3, -40, 200, 100, -300],          /* el pozo de la escoria (SKI pasa cerca) */
    contra: [-1200, 700, 1.2, -100, 0, 200, -40],         /* a ras de suelo entre las fraguas del coro */
    campana: [950, 1500, .9, -250, 40, 400, -300],        /* la campana */
    picado: [0, 1100, .45, 0, 300, -900, -1400],          /* el coro desde arriba */
  },
};
function fraCamSK(e, b, u) { if (!Array.isArray(e)) return e; const q = b ? e.map((v, i) => lerp(v, b[i] ?? v, u ?? 0)) : e, c = cEnc(q[0], q[1], q[2], q[3], q[4], q[5], q[6]); c.tx = (b ? lerp(e[7] || 0, b[7] || 0, u ?? 0) : e[7]) || 0; return c; }

/* =====================================================================
   EL BANCO DE PRUEBAS: fraPruebaSK(sitio, t, o) · sitio 'cornisa' | 'cornisaB' | 'honda' | 'suelo'
   o: { plano, plano2, u (el travelling), ski/brann/brusca/pliego [[x, z, o]…], marcas, y las opciones del decorado }
   ===================================================================== */
function fraPruebaSK(sitio, t, o = {}) {
  const E = FRA_ENC_SK[sitio] || {}, enc = p => (p && typeof p === 'object') ? p : E[p], pl = enc(o.plano) || Object.values(E)[0]; if (pl) camSet(o.plano2 ? fraCamSK(pl, enc(o.plano2), o.u ?? .5) : fraCamSK(pl));
  const fn = { cornisa: fraCornisaSK, cornisaB: fraCornisaSK, honda: fraHondaSK, suelo: fraSueloSK }[sitio]; if (!fn) return;
  const q = { alba: 0, ...o }; if (sitio === 'cornisaB') q.vista = 'pared';
  fn(put, t, { ...q, items: (put_, tt, D) => {
    const op = (x, z, so) => ({ ...(D.opcSK ? D.opcSK(x, z) : {}), ...so });
    for (const [x, z, so = {}] of o.ski || []) if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { ...(typeof skiEstadoSK === 'function' ? skiEstadoSK(250) : {}), ...op(x, z, so) });
    for (const id of ['brann', 'brusca', 'pliego']) for (const [x, z, so = {}] of o[id] || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, id, x, z, op(x, z, so));
    if (o.marcas) put_(CAM.z + 20, () => { ctx.save(); ctx.font = '700 14px monospace'; ctx.textAlign = 'center'; const S = D.sitios || {};
      for (const k of ['silueta', 'ski', 'brann', 'brusca', 'pliego', 'recolectora', 'ogro', 'tunel', 'campo']) if (S[k]) fraMarcaSK([S[k][0], 0, S[k][1]], k, '#5f5');
      for (const k in S.borde || {}) fraMarcaSK([S.borde[k][0], 0, S.borde[k][1]], 'b·' + k, '#ff5');
      (S.compania || []).forEach((p, i) => fraMarcaSK([p[0], 0, p[1]], 'c' + i, '#5ff')); (S.tarros || []).forEach((p, i) => fraMarcaSK([p[0], 0, p[1]], 't' + i, '#f5f')); (S.caravana || []).forEach((p, i) => fraMarcaSK([p[0], 0, p[1]], 'v' + i, '#fa0'));
      if (D.puesto) { for (const k of ['yunque', 'rescoldo', 'asiento', 'ski', 'chispa']) fraMarcaSK([D.puesto[k][0], 0, D.puesto[k][1]], k, '#5f5'); fraMarcaSK(D.puesto.boca, 'boca', '#f55'); fraMarcaSK(D.puesto.agua, 'agua', '#5ff');
        D.camino.forEach((p, i) => fraMarcaSK([p[0], 0, p[1]], 'k' + i, '#fa0')); fraMarcaSK([D.pozo.x, 0, D.pozo.z], 'pozo', '#f5f'); D.pozo.paleros.forEach((p, i) => fraMarcaSK([p[0], 0, p[1]], 'p' + i, '#f5f')); fraMarcaSK(D.campana.boca, 'campana', '#f55');
        fraMarcaSK([D.brusca[0], 0, D.brusca[1]], 'brusca', '#5f5'); fraMarcaSK([D.mandil[0], 0, D.mandil[1]], 'mandil', '#5f5'); fraMarcaSK(D.rueda, 'rueda', '#f55'); fraMarcaSK(D.compuerta.cresta, 'cresta', '#f55');
        D.coro.forEach((c, i) => { if (i % 9 === 0) fraMarcaSK([c.x, 0, c.z], String(i), '#888'); }); }
      if (D.compuerta && D.compuerta.cresta && !D.puesto) { fraMarcaSK(D.compuerta.cresta, 'cresta', '#f55'); fraMarcaSK([D.rueda[0], -D.rueda[1], D.rueda[2]], 'rueda', '#f55'); fraMarcaSK([D.tubo[0], -D.tubo[1], D.tubo[2]], 'tubo', '#f55'); }
      ctx.restore(); });
  } });
}

/* =====================================================================
   LA CARGA (solo en el capítulo 7; en los demás, todo es perezoso)
   ===================================================================== */
if (typeof LOAD_SK !== 'undefined' && typeof SKRUE !== 'undefined') LOAD_SK.push(
  ['Encendiendo la Fragua Honda (cientos de yunques)…', () => { fraPintaHondaSK(); fraAscuasBandasSK(); fraFuegosSK(); }],
  ['Ennegreciendo la cornisa…', () => { fraPintaCornisaSK(); }],
  ['Barriendo la escoria de las calles…', () => { fraPintaSueloSK(); fraPintaSpritesSK(); }]);

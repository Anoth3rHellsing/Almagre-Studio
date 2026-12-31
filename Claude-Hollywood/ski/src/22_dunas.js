/* =====================================================================
   LAS DESVENTURAS DE SKI · 22 · EL MAR DE DUNAS (capítulo 3) · prefijo dun / camp / oas / ciu, sufijo SK
   Decorados del capítulo 3, con el contrato de 20_decorados.js: cada uno es fn(put_, t, o) → D = { fin, luz(x, y, z) → {k, col}, luzSK, … }
   y con o.items(put_, t, D) hace flush y D.fin() (como trincheraSK, almacenSK…). Encuadres en DUN_ENC_SK (también en DEC_ENC_SK).
   Unidades del motor: 1 = 1 cm, y hacia abajo (el suelo llano en y 0), la cámara mira hacia +z.

   dunasSK(put_, t, o)   EL MAR DE DUNAS. Un campo de alturas analítico por sitio (dunas con barlovento suave y cara de avalancha a 31°),
     con la LUZ del suelo pintada al cargar en mapas de un byte con sus reducciones (ondas, sombras arrojadas, regueros, huellas de
     escarabajo) y el suelo entero —llano y dunas, con su volumen— trazado en cada cuadro por dunSueloSK: un campo de alturas por columnas,
     de cerca a lejos, en un lienzo de H/360 por píxel; el color sale de una tabla suave (rampa de la hora × bruma por distancia). Así no hay
     tiras ni triángulos afines: ni parches de borde recto, ni saltos de trama, ni bandas (antes: tres hplane + una malla de 16 × 13).
     Lo que queda detrás o debajo de una duna lo tapa (las dunas se repintan por tramos de distancia en la lista de profundidad).
     Las crestas están redondeadas (DUN_FILO_SK cm a cada lado) para que lo pintado y lo que pisa quien camina sean la misma altura.
     o.sitio: 'ladera' (escena 1: la duna de la croqueta) · 'cresta' (la cresta larga de la caravana) · 'llanura' (el llano del amanecer, el
       hundimiento) · también 'campamento' y 'oasis' (mejor con sus funciones).
     o.hora: 'dia' (blanco de calor, sol duro de lado, calima) · 'amanecer' (rosa y frío, sombras largas) · 'tarde' (oro, sol bajo de frente,
       contraluz y rayos) · 'noche' (azul, con el cielo de estrellas de campCieloSK).
     o.aleta: el surco de una aleta que cruza la arena (estela en V, abultamiento, polvo): t0 (trayectoria por defecto del sitio,
       DUN_ALETA_SK), {t0, pts: [[dt, x, z, k], …]} o [[t, x, z, k], …] absolutos (k: 0 hundida … 1 fuera). D.aleta(t) → {x, z, k, alto, ang,
       dir: [dx, dz], v} para que el de la aleta (aletaSK) la dibuje encima, en su sitio y con su rumbo.
     o.hundimiento: {t, x, z, r, dur, cierra, durCierra, hondo, giro} (o lista): un embudo de arena que gira y traga (GLUP: r 80, dur .5;
       la Vieja: r 900). o.ola: {t, x, z, v, alto, dura}: la ola de arena que sale del hundimiento; D.olaAlto(x, z, t).
     o.brilla (t0), o.brillaX, o.brillaZ: la arena brilla (el siguiente salto). o.varadero: true | false | {x, z} (en 'ladera', por
       defecto en DUN_LADERA_SK.VARADERO, pequeño en el horizonte). o.viento, o.calima, o.destellos (0…1), o.sol {az, el}, o.grado,
       o.rayos, o.actores [[x, z, alto, ancho]] (sombras sobre la arena, siguiendo el relieve), o.antesLuz, o.items, o.post, o.tono.
     D: alto(x, z) → cm hacia arriba; alSol(x, z) → 0…1; opcSK(x, z, extra) → opciones de skiSK / monstruoSK para estar de pie en la arena
       ({y, luz, borde, sombraCol, sombraA, sombra: false si y > 4}); aleta(t); olaAlto(x, z, t); sombras(lista); sol (px del sol);
       ladera | cresta | llanura (sus coordenadas).
     Coordenadas: DUN_LADERA_SK {CRESTA [x, z, alto], PIE, ESPADA, BRUSCA, PLIEGO, VARADERO} y dunLaderaSK(u) → [x, z, alto] (u 0 la cresta …
       1 el pie: el camino de la croqueta); dunCrestaSK(x) → [x, z, alto] (la caravana por la cresta, x de −6000 a 6000);
       DUN_LLANURA_SK {CARAVANA {z, x0, x1}, HUNDE [x, z], ALETA_DESDE, DUNA}; dunAlturaSK(x, z, sitio), dunPendienteSK(x, z, sitio).
   campamentoSK(put_, t, o)   LA NOCHE: el cielo enorme (campCieloSK: vía láctea, miles de estrellas, fugaces), la hoguera, las bolas de la
     caravana en corro, tiendas, cactus; el de entrenar con o.rama (t0: le corta el brazo, cae) y o.puas (t0 | {t, dir}). Ver CAMP_SK.
   oasisSK(put_, t, o)   EL OASIS DE LA GOTA AL ATARDECER: la charca que refleja el cielo y el sol, palmeras a contraluz que se mecen, rocas,
     juncos y la piedra de enderezar (OASIS_SK.PIEDRA). o.brilla (t0) para el siguiente salto. Ver OASIS_SK.
   ciudadHundidaSK(put_, t, o)   EL VISTAZO AL CAPÍTULO 4: la ciudad bajo el agua, farolas, rayos, burbujas y la cola de peces con corbata
     delante de la VENTANILLA. Ver CIUDAD_SK.
   almacenSK + o.cajas: [{txt: 'Índice dcho.'}] y el cristal nuevo de «Mano dcha.» (ver más abajo; sin eso, el almacén de siempre).

   Coste medido (CPU, 1280 × 720, con la luz y el acabado; pruebas/dunas.js): 6–15 ms de JS por cuadro las dunas (21–40 con el
   rasterizado, que antes eran 36–60: el suelo ya no pasa por drawImage de tiras), 5–8 el campamento, 5–7 el oasis,
   5 la ciudad. Nada lee la pantalla (un drawImage del lienzo principal sobre sí mismo cuesta ~40 ms en CPU: la calima y el reflejo del
   oasis se pintan sin copiarla). Lo pesado se pinta una vez: en el capítulo 3, en la carga (LOAD_SERIE_SK, seis pasos: 19 s medidos con
   la máquina muy cargada); en otro capítulo, la primera vez que se usa cada sitio (0,2–1 s).
   ===================================================================== */
const DUN_SK = { suelo: {}, rejilla: {}, sombra: {}, cielo: {}, telon: {}, lejos: {} };      /* lo pintado (cada cosa la primera vez que se usa) */
/* ---------- las horas: el sol (acimut desde +z hacia +x y altura, en grados), la luz y la paleta de la arena ---------- */
const DUN_HORA_SK = {
  dia: { az: -62, el: 38, amb: .26, dif: .74, rizo: .7,
    arena: [[146, 66, 46], [192, 98, 54], [224, 134, 72], [242, 170, 98], [250, 204, 140], [255, 230, 186], [255, 248, 228]],
    bruma: [255, 244, 228], cielo: [[118, 160, 204], [150, 186, 216], [190, 212, 226], [222, 230, 228], [244, 242, 230], [255, 250, 238], [255, 254, 248]],
    luz: { k: .42, col: [255, 238, 208] }, borde: { col: [255, 250, 230], a: .45, lado: 'arribaIzq' }, sombraCol: '122,62,58', sombraA: .42, sombraLarga: [150, 80, 90], tono: [255, 240, 218] },
  amanecer: { az: -30, el: 5, amb: .34, dif: .78, rizo: 1,
    arena: [[50, 46, 92], [82, 70, 120], [130, 94, 136], [186, 124, 140], [230, 158, 150], [255, 196, 170], [255, 230, 208]],
    bruma: [246, 190, 178], cielo: [[34, 38, 86], [62, 58, 116], [108, 82, 142], [166, 106, 150], [218, 136, 150], [248, 172, 152], [255, 210, 170]],
    luz: { k: .4, col: [255, 178, 168] }, borde: { col: [255, 196, 170], a: .6, lado: 'izq' }, sombraCol: '60,52,110', sombraA: .4, sombraLarga: [70, 60, 130], tono: [255, 230, 228] },
  tarde: { az: 14, el: 7, amb: .36, dif: .82, rizo: 1,
    arena: [[50, 24, 44], [88, 40, 50], [140, 64, 50], [194, 100, 52], [236, 146, 66], [255, 190, 104], [255, 228, 164]],
    bruma: [255, 194, 118], cielo: [[52, 72, 128], [94, 98, 140], [150, 116, 128], [204, 134, 108], [240, 160, 92], [255, 190, 110], [255, 222, 150]],
    luz: { k: .5, col: [255, 178, 96], contraluz: true }, borde: { col: [255, 206, 120], a: .85, lado: 'arriba' }, sombraCol: '70,30,50', sombraA: .45, sombraLarga: [80, 34, 60], tono: [255, 228, 196] },
  noche: { az: -40, el: 55, amb: .62, dif: .32, rizo: .45,
    arena: [[6, 8, 20], [12, 16, 34], [20, 26, 50], [30, 38, 68], [44, 54, 90], [64, 74, 114], [94, 104, 146]],
    bruma: [22, 30, 60], cielo: null,
    luz: { k: .14, col: [130, 150, 220] }, borde: { col: [150, 170, 255], a: .25, lado: 'arriba' }, sombraCol: '4,6,16', sombraA: .4, sombraLarga: [6, 8, 22], tono: [210, 220, 255] },
};
const dunHoraSK = h => DUN_HORA_SK[h] ? h : 'dia';
/* la dirección del sol: hacia él (x, arriba, z) */
function dunSolDirSK(P, o = {}) { const az = (o.sol?.az ?? P.az) * PI / 180, el = (o.sol?.el ?? P.el) * PI / 180; return [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)]; }

/* =====================================================================
   LOS SITIOS: cada uno es un campo de alturas (dunas con su cresta, su ladera de barlovento suave y su cara de avalancha a 31°)
   sobre un llano en y 0. Una duna = { x, z (centro de la cresta), ang (dirección de la cresta en el plano x-z, grados: 0 = a lo largo de +x,
   90 = hacia el fondo), lado (1: la cara de avalancha mira a la derecha de la cresta según ang; para ang 0, hacia la cámara), len (media
   longitud), h (alto en el centro), ws (ancho de la ladera suave), curva (los cuernos se doblan hacia la cara de avalancha), serp (la cresta
   serpentea, cm) }.
   cerca: la textura de cerca (cm por píxel); en ella va horneada la luz de cada hora (sombras arrojadas incluidas).
   ===================================================================== */
const DUN_TAN_SK = .6;        /* la cara de avalancha: tan 31° */
const DUN_FILO_SK = 40;       /* el radio (cm, en planta) con que se redondea el filo de la cresta */
const DUN_SITIOS_SK = {
  ladera: { cerca: { x0: -4800, x1: 4800, z0: -600, z1: 6600, cm: 6 }, rizo: 1,
    dunas: [{ x: -700, z: 2700, ang: 37, lado: 1, len: 2900, h: 640, ws: 2300, curva: 800, serp: 60, sem: 1 },
      { x: 2900, z: 5300, ang: 18, lado: 1, len: 2400, h: 430, ws: 1900, curva: 600, serp: 80, sem: 2 },
      { x: -3000, z: 900, ang: 64, lado: 1, len: 800, h: 120, ws: 700, curva: 200, serp: 0, sem: 3 }],
    huellas: [[-4200, 300, 3600, 1400, 11], [600, -400, 1800, 3000, 12]] },
  cresta: { cerca: { x0: -7000, x1: 7000, z0: -600, z1: 6000, cm: 7 }, rizo: 1,
    dunas: [{ x: 0, z: 2700, ang: 0, lado: 1, len: 11000, h: 430, ws: 2400, curva: 0, serp: 160, sem: 4 },
      { x: 1800, z: 5200, ang: -6, lado: 1, len: 7000, h: 620, ws: 2000, curva: 400, serp: 120, sem: 5 }],
    huellas: [[-6500, 600, 6500, 800, 13]] },
  llanura: { cerca: { x0: -5000, x1: 5000, z0: -600, z1: 9000, cm: 8 }, rizo: .22,
    dunas: [{ x: -400, z: 7600, ang: 2, lado: 1, len: 9000, h: 230, ws: 1500, curva: 0, serp: 200, sem: 6 }], huellas: [] },
  campamento: { cerca: { x0: -4200, x1: 4200, z0: -600, z1: 7000, cm: 6 }, rizo: .8, liso: [0, 1500, 1500],
    dunas: [{ x: 300, z: 5000, ang: -8, lado: 1, len: 5200, h: 520, ws: 1700, curva: 900, serp: 100, sem: 7 },
      { x: -3300, z: 2400, ang: 78, lado: -1, len: 2600, h: 360, ws: 1500, curva: 500, serp: 60, sem: 8 }],
    huellas: [[-3000, 300, 2400, 1900, 14]] },
  oasis: { cerca: { x0: -4200, x1: 4200, z0: -600, z1: 7000, cm: 6 }, rizo: .7, liso: [200, 2300, 1700],
    dunas: [{ x: -600, z: 5300, ang: 4, lado: 1, len: 5600, h: 720, ws: 1800, curva: 900, serp: 140, sem: 9 },
      { x: 3200, z: 2900, ang: 104, lado: 1, len: 2200, h: 420, ws: 1400, curva: 400, serp: 40, sem: 10 }],
    huellas: [[-3600, 400, 600, 1300, 15]] },
};
/* prepara una duna (sus ejes) la primera vez */
function dunPrepSK(D) { if (D.rx != null) return D; const a = D.ang * PI / 180; D.rx = Math.cos(a); D.rz = Math.sin(a); D.mx = D.rz * (D.lado || 1); D.mz = -D.rx * (D.lado || 1); return D; }
/* el alto de la cresta a lo largo (s) y el desplazamiento de la cresta (cuernos y serpenteo) */
const dunCrestaHSK = (D, s) => { const e = 1 - (s / D.len) ** 2; return e <= 0 ? 0 : D.h * Math.pow(e, .55) * (1 + .1 * Math.sin(s * .0013 + D.sem * 3) + .05 * Math.sin(s * .0041 + D.sem)); };
const dunCrestaDSK = (D, s) => (D.curva || 0) * (s / D.len) ** 2 + (D.serp || 0) * Math.sin(s * .0009 + D.sem * 2);
/* una duna en (x, z): alto (cm, hacia arriba) */
function dunUnaSK(D, x, z) {
  const dx = x - D.x, dz = z - D.z, s = dx * D.rx + dz * D.rz; if (Math.abs(s) >= D.len) return 0;
  const hc = dunCrestaHSK(D, s); if (hc <= 0) return 0; const d = dx * D.mx + dz * D.mz - dunCrestaDSK(D, s);
  let w = hc; if (d < 0) { const ws = D.ws * Math.sqrt(hc / D.h), u = -d / ws; if (u >= 1) return 0; w = hc * (1 - u * u * (3 - 2 * u)); if (d <= -DUN_FILO_SK) return w; }
  /* la cara de avalancha: recta a 31° con el pie suave (softplus); el filo de la cresta, redondeado (±DUN_FILO_SK cm: baja como mucho 6 cm):
     así la rejilla con que se pinta y este alto que pisan los personajes coinciden también en el filo */
  const r = DUN_FILO_SK, v = w - (d < r ? (d + r) * (d + r) / (4 * r) : d) * DUN_TAN_SK, e = 28; return v > 6 * e ? v : e * Math.log1p(Math.exp(v / e));
}
function dunSitioSK(k) { const S = DUN_SITIOS_SK[k] || DUN_SITIOS_SK.ladera; S.dunas.forEach(dunPrepSK); S.hmax = Math.max(1, ...S.dunas.map(d => d.h * 1.12)); return S; }
/* EL ALTO DEL SUELO en (x, z) de un sitio: cm hacia arriba (0 en el llano). Para poner a alguien encima: skiSK(…, { y: dunAlturaSK(x, z, 'ladera') }) */
function dunAlturaSK(x, z, sitio = 'ladera') { const S = dunSitioSK(sitio); let h = 0; for (const D of S.dunas) { const v = dunUnaSK(D, x, z); if (v > h) h = v; } return h; }
/* la pendiente (dh/dx, dh/dz) */
function dunPendienteSK(x, z, sitio = 'ladera') { const e = 12; return [(dunAlturaSK(x + e, z, sitio) - dunAlturaSK(x - e, z, sitio)) / (2 * e), (dunAlturaSK(x, z + e, sitio) - dunAlturaSK(x, z - e, sitio)) / (2 * e)]; }
/* un punto de la cresta de una duna (i, s a lo largo): [x, z, alto] */
function dunCrestaPuntoSK(sitio, i, s) { const D = dunSitioSK(sitio).dunas[i], d = dunCrestaDSK(D, s), x = D.x + D.rx * s + D.mx * d, z = D.z + D.rz * s + D.mz * d; return [x, z, dunAlturaSK(x, z, sitio)]; }

/* ---------- la rejilla de alturas de un sitio (20 cm): cubre TODAS sus dunas (se salen del rectángulo de cerca), con sus pendientes, su
   curvatura (el filo de la cresta, el pie) y, por fila, hasta dónde llegan las dunas (para no recorrer el llano al pintar cada cuadro) ---------- */
function dunRejillaSK(sk) {
  if (DUN_SK.rejilla[sk]) return DUN_SK.rejilla[sk]; const S = dunSitioSK(sk), C = S.cerca, st = 20; let bx0 = C.x0, bx1 = C.x1, bz0 = C.z0, bz1 = C.z1;
  for (let q = 0; q < S.dunas.length; q++) { const D = S.dunas[q]; for (let i = 0; i <= 32; i++) { const s = -D.len + 2 * D.len * i / 32, hc = Math.max(1, dunCrestaHSK(D, s)), dd = dunCrestaDSK(D, s);
    for (let e = 0; e < 2; e++) { const d = (e ? hc / DUN_TAN_SK + 320 : -D.ws * Math.sqrt(hc / D.h) - 40) + dd, x = D.x + D.rx * s + D.mx * d, z = D.z + D.rz * s + D.mz * d; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (z < bz0) bz0 = z; if (z > bz1) bz1 = z; } } }
  const x0 = Math.floor((bx0 - 240) / st) * st, z0 = Math.floor((bz0 - 240) / st) * st, nx = Math.ceil((bx1 + 240 - x0) / st) + 1, nz = Math.ceil((bz1 + 240 - z0) / st) + 1, n = nx * nz, h = new Float32Array(n);
  const rx0 = new Float32Array(nz), rx1 = new Float32Array(nz), rmax = new Float32Array(nz); let zA = 1e9, zB = -1e9;
  for (let j = 0; j < nz; j++) { let a = 1e9, b = -1e9, m = 0; for (let i = 0; i < nx; i++) { const v = dunAlturaSK(x0 + i * st, z0 + j * st, sk); h[j * nx + i] = v; if (v > .3) { if (i < a) a = i; b = i; if (v > m) m = v; } }
    rx0[j] = a > b ? 1e9 : x0 + (a - 1) * st; rx1[j] = a > b ? -1e9 : x0 + (b + 1) * st; rmax[j] = m; if (a <= b) { if (z0 + j * st < zA) zA = z0 + j * st; zB = z0 + j * st; } }
  const gx = new Float32Array(n), gz = new Float32Array(n), cv = new Float32Array(n);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = i > 0 ? i - 1 : 0, b = i < nx - 1 ? i + 1 : i, c = j > 0 ? j - 1 : 0, d = j < nz - 1 ? j + 1 : j, k = j * nx + i;
    gx[k] = (h[j * nx + b] - h[j * nx + a]) / ((b - a) * st); gz[k] = (h[d * nx + i] - h[c * nx + i]) / ((d - c) * st); cv[k] = h[j * nx + b] + h[j * nx + a] + h[d * nx + i] + h[c * nx + i] - 4 * h[k]; }
  return (DUN_SK.rejilla[sk] = { x0, z0, st, nx, nz, h, gx, gz, cv, rx0, rx1, rmax, zA: zA - st, zB: zB + st, x1: x0 + (nx - 1) * st, z1: z0 + (nz - 1) * st });
}
function dunMuestraSK(G, A, x, z) {
  let fx = (x - G.x0) / G.st, fz = (z - G.z0) / G.st; if (fx < 0) fx = 0; if (fz < 0) fz = 0; if (fx > G.nx - 1.001) fx = G.nx - 1.001; if (fz > G.nz - 1.001) fz = G.nz - 1.001;
  const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * G.nx + i; return (A[k] * (1 - u) + A[k + 1] * u) * (1 - v) + (A[k + G.nx] * (1 - u) + A[k + G.nx + 1] * u) * v;
}
/* las sombras arrojadas por las dunas con el sol de una hora: se camina hacia el sol por la rejilla (0 = al sol, 1 = a la sombra, con penumbra) */
function dunSombraRejSK(sk, hora) {
  const key = sk + '|' + hora; if (DUN_SK.sombra[key]) return DUN_SK.sombra[key]; const G = dunRejillaSK(sk), S = dunSitioSK(sk), L = dunSolDirSK(DUN_HORA_SK[hora]), lh = Math.hypot(L[0], L[2]) || 1, ux = L[0] / lh, uz = L[2] / lh, tanE = L[1] / lh, out = new Float32Array(G.nx * G.nz);
  for (let j = 0; j < G.nz; j++) for (let i = 0; i < G.nx; i++) { const x = G.x0 + i * G.st, z = G.z0 + j * G.st, h0 = G.h[j * G.nx + i]; let occ = 0, d = 25;
    while (d < 9000) { const ry = h0 + d * tanE; if (ry > S.hmax) break; const X = x + ux * d, Z = z + uz * d; if (X < G.x0 || X > G.x1 || Z < G.z0 || Z > G.z1) break; const hp = dunMuestraSK(G, G.h, X, Z), q = (hp - ry) / (18 + d * .02); if (q > occ) { occ = q; if (occ >= 1) break; } d += 22 + d * .045; }
    out[j * G.nx + i] = occ > 1 ? 1 : occ; }
  return (DUN_SK.sombra[key] = out);
}

/* =====================================================================
   PINTAR LA ARENA (una vez por sitio y hora). No se pinta color: se guarda, por cada trozo de suelo, CUÁNTA LUZ recibe (un byte: la
   pendiente de las dunas, las ondas del viento, la sombra arrojada, los regueros de la cara de avalancha, el filo de la cresta) en un mapa
   visto desde arriba, con sus reducciones a la mitad (para lo lejano). El color se pone al dibujar cada cuadro (dunSueloSK), con la rampa
   de la hora y la bruma de la distancia: así no hay tramas que bailen ni trozos cosidos.
   Las ondas: perfil asimétrico (barlovento largo, sotavento corto), λ 72 cm; su fase se dobla con la altura (rodean las dunas).
   ===================================================================== */
const DUN_BAYER_SK = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
function dunRampaSK(R, v, x, y) { v = clamp(v) * (R.length - 1); const i = Math.floor(v), f = v - i; return R[Math.min(R.length - 1, f > DUN_BAYER_SK[(y & 3) * 4 + (x & 3)] ? i + 1 : i)]; }
/* la bruma con la distancia (z del mundo; las cámaras miran hacia +z desde z ≈ 0) */
const dunBrumaKSK = (Z, hora) => hora === 'noche' ? Math.pow(clamp((Z - 2500) / 30000), .8) * .75 : Math.pow(clamp((Z - 2500) / 26000), .9) * .85;
const dunRizoZSK = Z => clamp(1 - (Z - 3200) / 5000, .2, 1);
const DUN_ONDA_H_SK = 1 / 110;      /* cuánto dobla la altura la fase de las ondas (vueltas por cm de alto) */
/* en qué duna cae (x, z) y dónde: [s a lo largo de la cresta, d desde la cresta (+ = cara de avalancha), alto de la cresta ahí, semilla] */
const DUN_SD_SK = [0, 0, 1, 0];
function dunSDSK(S, x, z) { let best = 0; const Q = DUN_SD_SK;
  for (let k = 0; k < S.dunas.length; k++) { const D = S.dunas[k], dx = x - D.x, dz = z - D.z, s = dx * D.rx + dz * D.rz; if (s >= D.len || s <= -D.len) continue; const hc = dunCrestaHSK(D, s); if (hc <= 0) continue;
    const v = dunUnaSK(D, x, z); if (v > best) { best = v; Q[0] = s; Q[1] = dx * D.mx + dz * D.mz - dunCrestaDSK(D, s); Q[2] = hc; Q[3] = D.sem; } }
  return best; }
/* las reducciones a la mitad de un mapa de bytes */
function dunMipsSK(d, w, h, cm, n) { const L = [{ d, w, h, cm }];
  for (let k = 1; k < n && w > 16 && h > 16; k++) { const w2 = w >> 1, h2 = h >> 1, e = new Uint8Array(w2 * h2);
    for (let y = 0; y < h2; y++) { const a = 2 * y * w, b = a + w, c = y * w2; for (let x = 0; x < w2; x++) e[c + x] = (d[a + 2 * x] + d[a + 2 * x + 1] + d[b + 2 * x] + d[b + 2 * x + 1] + 2) >> 2; }
    L.push({ d: e, w: w2, h: h2, cm: cm * 2 }); d = e; w = w2; h = h2; cm *= 2; }
  return L; }
/* R = {x0, x1, z0, z1, cm, rizo, niveles}; sk = el sitio (con sus dunas) o nada (el llano) → el mapa {x0, x1, z0, z1, cm, L: [niveles]} */
function dunPintaArenaSK(R, hora, sk) {
  const P = DUN_HORA_SK[hora], L = dunSolDirSK(P), L0 = L[0], L1 = L[1], L2 = L[2], cm = R.cm, w = Math.round((R.x1 - R.x0) / cm), h = Math.round((R.z1 - R.z0) / cm), d = new Uint8Array(w * h);
  const S = sk ? dunSitioSK(sk) : null, G = sk ? dunRejillaSK(sk) : null, SH = sk ? dunSombraRejSK(sk, hora) : null, li = S ? S.liso : null, rizo = P.rizo * (R.rizo ?? 1), amb = P.amb, dif = P.dif, HK = DUN_ONDA_H_SK, Q = DUN_SD_SK;
  /* los ruidos lentos (la deriva de las ondas, su fuerza, las manchas de tono), en una retícula del mundo de 48 cm: la misma en todos los
     mapas, para que las ondas casen de un mapa al de al lado */
  const cs = cm > 48 ? cm * 4 : 48, lx0 = Math.floor(R.x0 / cs) * cs, lz0 = Math.floor(R.z0 / cs) * cs, cw = Math.ceil((R.x1 - lx0) / cs) + 2, ch = Math.ceil((R.z1 - lz0) / cs) + 2;
  const n1 = new Float32Array(cw * ch), n3 = new Float32Array(cw * ch), n4 = new Float32Array(cw * ch), r1 = new Float32Array(cw), r3 = new Float32Array(cw), r4 = new Float32Array(cw);
  for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) { const X = lx0 + i * cs, Z = lz0 + j * cs, k = j * cw + i; n1[k] = N2(X * .0013, Z * .0017) * 1.1 + N2(X * .005, Z * .004) * .3; n3[k] = N2(X * .0011 + 7, Z * .0013); n4[k] = N2(X * .0007, Z * .0009); }
  const nx = G ? G.nx : 0, st = G ? G.st : 1, rH = new Float32Array(nx + 1), rX = new Float32Array(nx + 1), rZ = new Float32Array(nx + 1), rS = new Float32Array(nx + 1), rC = new Float32Array(nx + 1);
  const gi0 = G ? Math.max(0, Math.floor((R.x0 - G.x0) / st) - 1) : 0, gi1 = G ? Math.min(nx - 1, Math.ceil((R.x1 - G.x0) / st) + 1) : 0;
  for (let y = 0; y < h; y++) { const Z = R.z1 - (y + .5) * cm, rz = dunRizoZSK(Z) * rizo, row = y * w;
    { const fz = (Z - lz0) / cs, j0 = fz | 0, v = fz - j0, a = j0 * cw, b = a + cw; for (let i = 0; i < cw; i++) { r1[i] = n1[a + i] + (n1[b + i] - n1[a + i]) * v; r3[i] = n3[a + i] + (n3[b + i] - n3[a + i]) * v; r4[i] = n4[a + i] + (n4[b + i] - n4[a + i]) * v; } }
    let enG = false; if (G) { const fz = (Z - G.z0) / st; if (fz >= 0 && fz < G.nz - 1) { enG = true; const j0 = fz | 0, v = fz - j0, a = j0 * nx, b = a + nx, gh = G.h, ggx = G.gx, ggz = G.gz, gcv = G.cv;
      for (let i = gi0; i <= gi1; i++) { rH[i] = gh[a + i] + (gh[b + i] - gh[a + i]) * v; rX[i] = ggx[a + i] + (ggx[b + i] - ggx[a + i]) * v; rZ[i] = ggz[a + i] + (ggz[b + i] - ggz[a + i]) * v; rS[i] = SH[a + i] + (SH[b + i] - SH[a + i]) * v; rC[i] = gcv[a + i] + (gcv[b + i] - gcv[a + i]) * v; } } }
    for (let x = 0; x < w; x++) { const X = R.x0 + (x + .5) * cm; let gx = 0, gz = 0, sh = 0, hh = 0, cv = 0, rk = 1;
      if (enG) { const fx = (X - G.x0) / st; if (fx >= 0 && fx < nx - 1) { const i = fx | 0, u = fx - i; hh = rH[i] + (rH[i + 1] - rH[i]) * u; sh = rS[i] + (rS[i + 1] - rS[i]) * u;
        if (hh > .3) { gx = rX[i] + (rX[i + 1] - rX[i]) * u; gz = rZ[i] + (rZ[i + 1] - rZ[i]) * u; cv = rC[i] + (rC[i + 1] - rC[i]) * u; } } }
      const g2 = gx * gx + gz * gz;
      if (hh > 2) { rk = 1.1 - Math.sqrt(g2) * 1.8; rk = rk < 0 ? 0 : rk > 1 ? 1 : rk; rk *= hh > 60 ? .8 : hh < 20 ? 1 : 1 - (hh - 20) * .005; }
      else if (li) { let q = (Math.hypot(X - li[0], (Z - li[1]) * 1.3) - li[2] * .5) / (li[2] * .5); q = q < 0 ? 0 : q > 1 ? 1 : q; rk = q * q * (3 - 2 * q) * .85 + .15; }
      rk *= rz;
      /* los ruidos lentos */
      const fl = (X - lx0) / cs, li0 = fl | 0, lu = fl - li0, wv = r1[li0] + (r1[li0 + 1] - r1[li0]) * lu, na = r3[li0] + (r3[li0 + 1] - r3[li0]) * lu, nt = r4[li0] + (r4[li0 + 1] - r4[li0]) * lu;
      /* las ondas: la fase sube con la altura, así las líneas rodean el relieve */
      const ph = (X * .9 + Z * .42) / 72 + wv + hh * HK, f = ph - Math.floor(ph), dr = (f < .72 ? 1 / .72 : -1 / .28) * .15 * rk * (.55 + .45 * na);
      let ox = .9 + 72 * HK * gx, oz = .42 + 72 * HK * gz; const ol = 1 / Math.sqrt(ox * ox + oz * oz); ox *= ol; oz *= ol;
      const ax = gx + dr * ox, az = gz + dr * oz, nl = 1 / Math.sqrt(ax * ax + 1 + az * az); let lam = (-ax * L0 + L1 - az * L2) * nl; if (lam < 0) lam = 0;
      let q = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; q = Math.imul(q ^ (q >>> 13), 1274126177); q = (q ^ (q >>> 16)) & 1023;
      let v = amb * (.72 + .28 * nl) + dif * lam * (1 - sh * .92) + nt * .05 + (q / 1023 - .5) * .035;
      /* la cara de avalancha: regueros ladera abajo (en las coordenadas de su duna: no se tuercen), más clara hacia el pie (la luz que
         devuelve el llano); el filo de la cresta, encendido donde le da el sol, y el pie, un pelo más oscuro */
      if (g2 > .1225 && S) { const gl = Math.sqrt(g2); let stp = (gl - .35) / .2; if (stp > 1) stp = 1; if (dunSDSK(S, X, Z) > 0) { let u = Q[1] * DUN_TAN_SK / Q[2]; u = u < 0 ? 0 : u > 1 ? 1 : u;
        v += (N2(Q[0] * .03 + Q[3] * 9, Q[1] * .0035) * .06 + N2(Q[0] * .011, Q[1] * .008 + Q[3] * 5) * .035 + .07 * u - .03) * stp; } }
      if (cv < -.4) { let c = -cv / 3.5; if (c > 1) c = 1; let lt = lam * 2; if (lt > 1) lt = 1; v += c * .1 * dif * lt * (1 - sh); } else if (cv > 1) { let c = cv / 12; if (c > 1) c = 1; v -= c * .035; }
      d[row + x] = v <= 0 ? 0 : v >= 1 ? 255 : v * 255 + .5 | 0; } }
  return { x0: R.x0, x1: R.x0 + w * cm, z0: R.z1 - h * cm, z1: R.z1, cm, w, h, L: dunMipsSK(d, w, h, cm, R.niveles ?? 5) };
}
/* el llano a media distancia y el lejano, por hora (sin dunas) */
function dunLejosSK(hora) {
  if (DUN_SK.lejos[hora]) return DUN_SK.lejos[hora];
  const M = dunPintaArenaSK({ x0: -16000, x1: 16000, z0: -3000, z1: 16000, cm: 20, rizo: .8, niveles: 5 }, hora), F = dunPintaArenaSK({ x0: -70000, x1: 70000, z0: 16000, z1: 90000, cm: 160, rizo: 0, niveles: 3 }, hora);
  return (DUN_SK.lejos[hora] = { M, F });
}
/* la arena de un sitio a una hora: el mapa de cerca (C: con las ondas que se alisan donde se pisa y las huellas de los escarabajos que
   pasaron) y el del sitio entero (M: todas sus dunas, a un tercio de detalle), los dos con las sombras arrojadas */
function dunCercaSK(sk, hora) {
  const key = sk + '|' + hora; if (DUN_SK.suelo[key]) return DUN_SK.suelo[key]; const S = dunSitioSK(sk), G = dunRejillaSK(sk), cl = S.cerca;
  const C = dunPintaArenaSK({ ...cl, rizo: S.rizo, niveles: 6 }, hora, sk), cmM = cl.cm * 3, M = dunPintaArenaSK({ x0: G.x0 + 20, x1: G.x0 + 20 + Math.floor((G.x1 - G.x0 - 40) / cmM) * cmM, z0: G.z0 + 20, z1: G.z0 + 20 + Math.floor((G.z1 - G.z0 - 40) / cmM) * cmM, cm: cmM, rizo: S.rizo, niveles: 4 }, hora, sk);
  /* las huellas: dos hileras de puntitos que serpentean (escarabajos, de noche o de madrugada): un hoyito oscuro y su borde claro */
  const d = C.L[0].d, w = C.w, h = C.h;
  for (let q = 0; q < (S.huellas || []).length; q++) { const [xa, za, xb, zb, sem] = S.huellas[q], n = Math.round(Math.hypot(xb - xa, zb - za) / 9), dx = (xb - xa) / n, dz = (zb - za) / n, ln = Math.hypot(dx, dz);
    for (let i = 0; i < n; i++) { const u = i / n, mx = Math.sin(u * 9 + sem) * 260 + Math.sin(u * 23 + sem * 2) * 60, x = xa + dx * i + (-dz / ln) * mx, z = za + dz * i + (dx / ln) * mx; if (dunAlturaSK(x, z, sk) > 30) continue;
      for (let sd = -1; sd <= 1; sd += 2) { if ((i + (sd > 0 ? 1 : 0)) % 2) continue; const qx = x + (-dz / ln) * sd * 9, qz = z + (dx / ln) * sd * 9, px = Math.round((qx - C.x0) / C.cm), py = Math.round((C.z1 - qz) / C.cm); if (px < 0 || px >= w - 1 || py < 0 || py >= h - 1) continue;
        const k = py * w + px; d[k] = d[k] * .5; d[k + 1] = d[k + 1] * .62; d[k + w] = Math.min(255, d[k + w] * 1.1 + 12); d[k + w + 1] = Math.min(255, d[k + w + 1] * 1.08 + 8); } } }
  if ((S.huellas || []).length) C.L = dunMipsSK(d, w, h, C.cm, 6);
  return (DUN_SK.suelo[key] = { C, M });
}

/* =====================================================================
   EL CIELO DE CADA HORA (lienzo 480 × 300, el horizonte en la fila 246): degradado tramado, nubes y el sol se pinta en vivo
   ===================================================================== */
function dunCieloPintaSK(hora) {
  if (DUN_SK.cielo[hora]) return DUN_SK.cielo[hora]; const P = DUN_HORA_SK[hora], w = 480, h = 300, hr = 246, r = mulberry32(3301 + hora.length);
  const c = decPixSK(w, h, (x, y) => { const u = clamp(y / hr); let v = Math.pow(u, hora === 'dia' ? 1.9 : 1.5) + N2(x * .03, y * .05) * .025; if (y > hr) v = 1; v = clamp(v + (DUN_BAYER_SK[(y & 3) * 4 + (x & 3)] - .5) * .03) * (P.cielo.length - 1); const i = Math.min(P.cielo.length - 2, Math.floor(v)); return mixc(P.cielo[i], P.cielo[i + 1], v - i); }), g = c.getContext('2d');
  const banda = (cy, alto, largo, cols, seed, a = 1) => { for (let x = 0; x < w; x++) for (let y = Math.max(0, cy - alto); y < Math.min(hr - 2, cy + alto); y++) {
    const v = FBM(x * .012 * (300 / largo) + seed, y * .09, 4) * 1.4 + .2 - Math.abs(y - cy - N2(x * .01, seed) * alto * .5) / alto; if (v < .1) continue;
    const lit = clamp((cy - y) / alto * -.6 + .5 + (v - .1) * 1.2); g.fillStyle = cssc(dunRampaSK(cols, lit, x, y), (v > .2 ? .9 : .45) * a); g.fillRect(x, y, 1, 1); } };
  if (hora === 'dia') { /* cirros: velos blancos muy altos, deshilachados por el viento */ for (let x = 0; x < w; x++) for (let y = 10; y < 150; y++) { const v = FBM(x * .006 + y * .012, y * .05, 4) * 1.6 + N2(x * .05, y * .4) * .25 - .28 - Math.abs(y - 70 - N2(x * .004, 1) * 50) / 90; if (v < .05) continue; g.fillStyle = `rgba(255,255,252,${Math.min(.55, v * 1.1)})`; g.fillRect(x, y, 1, 1); } }
  if (hora === 'amanecer') { banda(200, 10, 220, [[110, 70, 120], [190, 110, 140], [250, 170, 160], [255, 220, 190]], 3); banda(170, 7, 160, [[90, 64, 116], [160, 96, 140], [236, 150, 160]], 9, .85); banda(214, 5, 300, [[150, 90, 120], [230, 140, 140], [255, 200, 170]], 5, .8);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(240,230,255,${.3 + r() * .5})`; g.fillRect(r() * w | 0, Math.pow(r(), 2) * 80 | 0, 1, 1); } }
  if (hora === 'tarde') { banda(150, 8, 260, [[96, 70, 110], [170, 100, 110], [240, 150, 100], [255, 214, 140]], 2); banda(196, 6, 200, [[120, 70, 90], [200, 110, 90], [255, 170, 90], [255, 230, 160]], 6, .9); banda(110, 5, 140, [[90, 80, 120], [160, 120, 130], [230, 170, 130]], 11, .6); }
  return (DUN_SK.cielo[hora] = { c, hr });
}
/* el telón de dunas de una hora: tres capas (lejos, media, cerca) de 1600 × 300 con el horizonte en la fila 270. Cada capa, dos crestas
   asimétricas (barlovento largo a la izquierda, cara de avalancha corta a la derecha); la cara que mira al sol, clara; a contraluz, oscura
   con el filo encendido; la bruma se las come con la distancia */
const DUN_CAPAS_SK = [{ alto: 15, per: 130, niebla: .66, sem: 1, dist: 160000, span: 3.2 }, { alto: 28, per: 190, niebla: .45, sem: 2, dist: 70000, span: 3.2 }, { alto: 50, per: 280, niebla: .24, sem: 3, dist: 30000, span: 3.3 }];
function dunTelonSK(hora) {
  if (DUN_SK.telon[hora]) return DUN_SK.telon[hora]; const P = DUN_HORA_SK[hora], L = dunSolDirSK(P), w = 3200, h = 90, hr = 80, A = P.arena, br = P.bruma, contra = L[2] > .6 && L[1] < .4;
  const capas = DUN_CAPAS_SK.map((C, ci) => {
    const perfil = (x, j) => { const per = C.per * (1 + j * .35), ph = x / per + N2(x * .004, C.sem + j * 7) * .9 + j * .37, f = ph - Math.floor(ph), cyc = Math.floor(ph), amp = .45 + .55 * hsh(cyc, C.sem * 13 + j);
      const sh = f < .78 ? Math.pow(f / .78, 1.25) : Math.pow((1 - f) / .22, .8); return { y: hr - (C.alto * (1 - j * .38)) * (.25 + .75 * sh * amp) - j * C.alto * .12 - N2(x * .03, j + C.sem) * 2, sotav: f >= .78 }; };
    const c = decPixSK(w, h, (x, y) => { let col = null;
      for (let j = 1; j >= 0; j--) { const p = perfil(x, j); if (y < p.y) continue; const p2 = perfil(x + 1, j), sl = (p.y - p2.y), nx = clamp(-sl * .8, -1, 1), ny = 1, nz = -.55, nl = Math.hypot(nx, ny, nz);
        let lam = Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / nl), v = P.amb * .9 + P.dif * lam + (y - p.y) * .006 + N2(x * .08, y * .4) * .04 - j * .03;
        if (contra && y - p.y < 1.6) v = 1.05; else if (!contra && y - p.y < 1 && lam > .3) v += .12;
        col = mixc(dunRampaSK(A, v, x, y), br, clamp(C.niebla + j * .12 + (y - p.y) / (C.alto * 3) * .2)); }
      if (!col && y >= hr) col = mixc(A[4], br, C.niebla + .2); return col; });
    return { c, C };
  });
  return (DUN_SK.telon[hora] = capas);
}
/* Varadero en el horizonte: las costillas de una ballena gigante saliendo de la arena (un arco de huesos), con toldos de colores,
   faroles azules y banderines. Lienzo de 220 × 96 (45 cm por píxel: 99 m de largo, 40 de alto) */
function dunVaraderoPintaSK(hora) {
  const key = 'varadero' + hora; if (DUN_SK[key]) return DUN_SK[key]; const P = DUN_HORA_SK[hora], L = dunSolDirSK(P), w = 220, h = 96, r = mulberry32(4401);
  const c = mk(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = false; const F = (x, y, ww, hh, col) => { g.fillStyle = typeof col === 'string' ? col : cssc(col); g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(ww)), Math.max(1, Math.round(hh))); };
  const hueso = [[150, 130, 120], [206, 190, 170], [240, 230, 214], [255, 250, 240]], lado = L[0] > 0 ? 1 : -1, contra = L[2] > .6;
  /* la arena amontonada alrededor (duna baja) */
  for (let x = 0; x < w; x++) { const top = h - 6 - 6 * Math.sin(x / w * PI) - N2(x * .1, 3) * 2; for (let y = Math.round(top); y < h; y++) F(x, y, 1, 1, dunRampaSK(P.arena, .55 + (y - top) * .01, x, y)); }
  /* la columna vertebral y las costillas (arcos que se estrechan hacia la cola) */
  const n = 11; for (let i = 0; i < n; i++) { const u = i / (n - 1), cx = 30 + u * 150, alto = 78 * (1 - u * .55) * (1 - Math.pow(Math.abs(u - .25), 2) * .6), ancho = 16 * (1 - u * .4);
    for (const sd of [-1, 1]) for (let k = 0; k <= 40; k++) { const a = k / 40, x = cx + sd * ancho * Math.sin(a * PI * .5) * (1 - a * .35), y = h - 8 - alto * Math.sin(a * PI * .5 + .2) / Math.sin(PI * .5 + .2) * (1 - (1 - a) * .02), gros = 2.2 - a * .8;
      const lit = contra ? .15 : clamp(.45 + sd * lado * .35); F(x - gros / 2, y, gros, 2, dunRampaSK(hueso, lit + (k % 9 === 0 ? .2 : 0), x | 0, y | 0)); if (contra) F(x - gros / 2, y - 1, gros, 1, [255, 214, 150]); } }
  for (let x = 30; x < 182; x++) { const u = (x - 30) / 150, y = h - 8 - 78 * (1 - u * .55) * (1 - Math.pow(Math.abs(u - .25), 2) * .6); F(x, y - 2, 1, 3, contra ? [70, 50, 60] : dunRampaSK(hueso, .7, x, y | 0)); }
  /* la calavera, delante: un bloque de hueso con dos cuencas encendidas */
  g.fillStyle = cssc(contra ? [80, 56, 66] : hueso[2]); g.beginPath(); g.moveTo(6, h - 6); g.lineTo(4, h - 30); g.quadraticCurveTo(10, h - 56, 34, h - 52); g.lineTo(40, h - 8); g.fill(); F(4, h - 30, 30, 2, contra ? [255, 200, 140] : hueso[3]);
  F(14, h - 42, 6, 5, [40, 30, 40]); F(15, h - 41, 4, 3, [140, 200, 255]); F(26, h - 40, 5, 4, [40, 30, 40]); F(27, h - 39, 3, 2, [140, 200, 255]);
  /* los toldos entre las costillas, las casitas y los faroles azules */
  const tol = [[214, 70, 60], [40, 150, 150], [236, 180, 50], [150, 80, 160], [230, 120, 60], [60, 120, 200]];
  for (let i = 0; i < 9; i++) { const x = 40 + i * 15 + r() * 5, y = h - 22 - r() * 30 * (1 - i / 12), ww = 9 + r() * 6, col = tol[i % tol.length]; F(x, y, ww, 3, contra ? shc(col, -.45) : col); F(x, y + 3, ww, 1, shc(col, -.5));
    for (let q = 0; q < ww; q += 3) F(x + q, y + 3, 1, 2, contra ? shc(col, -.5) : shc(col, -.2)); }
  for (let i = 0; i < 12; i++) { const x = 36 + r() * 140, y = h - 10 - r() * 8; F(x, y - 4, 4 + r() * 4, 5, contra ? [80, 52, 60] : [200, 160, 120]); }
  for (let i = 0; i < 10; i++) F(40 + r() * 130, h - 14 - r() * 34, 1, 1, [150, 210, 255]);
  /* banderines en lo alto de las costillas */ for (let i = 0; i < 6; i++) { const x = 44 + i * 22, y = h - 8 - 78 * (1 - (x - 30) / 150 * .55) - 6; F(x, y, 1, 6, [90, 70, 60]); F(x + 1, y, 3, 2, tol[(i * 2) % tol.length]); }
  return (DUN_SK[key] = { c, w, h });
}

/* =====================================================================
   EN VIVO: el cielo, el sol, los telones, el suelo, las dunas de cerca (malla con la textura horneada), el viento y la calima
   ===================================================================== */
function dunCieloSK(t, hora) {
  const C = dunCieloPintaSK(hora), P = DUN_HORA_SK[hora], hy = decHorSK(), sh = H * 1.3, top = hy - sh * (C.hr / 300), par = clamp(-CAM.x * .003 * U, -W * .045, W * .045);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  if (top > 0) { ctx.fillStyle = cssc(P.cielo[0]); ctx.fillRect(0, 0, W, top + 2); } ctx.drawImage(C.c, -W * .05 + par, top, W * 1.1, sh);
  ctx.restore(); T0();
}
/* dónde cae el sol en pantalla (px): se escala como los telones (zoom^½), así el sol y las dunas lejanas casan en un teleobjetivo */
function dunSolPxSK(L) { if (L[2] < .12) return null; const k = FOC * Math.pow(CAM.zoom, .5); return toPx([CAM.tx + L[0] / L[2] * k, CAM.ty - L[1] / L[2] * k]); }
function dunSolDibSK(t, hora, sp) {
  if (!sp || hora === 'noche') return; const k = FOC * Math.pow(CAM.zoom, .5) * U, bajo = hora !== 'dia', r = (bajo ? .034 : .02) * k;
  if (sp[1] < -r * 30 || sp[0] < -W || sp[0] > W * 2) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  const col = hora === 'dia' ? [255, 252, 236] : hora === 'amanecer' ? [255, 190, 160] : [255, 200, 120], g = ctx.createRadialGradient(sp[0], sp[1], r * .6, sp[0], sp[1], r * (bajo ? 14 : 22));
  g.addColorStop(0, cssc(col, .95)); g.addColorStop(.12, cssc(col, .45)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(sp[0] - r * 22, sp[1] - r * 22, r * 44, r * 44);
  ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingEnabled = false; const px = Math.max(2, Math.round(H / 260));
  for (let y = -r; y < r; y += px) { const ww = Math.sqrt(Math.max(0, r * r - y * y)), u = (y + r) / (2 * r); ctx.fillStyle = cssc(hora === 'dia' ? [255, 255, 250] : mixc([255, 250, 226], hora === 'amanecer' ? [255, 170, 150] : [255, 150, 70], u * .8));
    ctx.fillRect(Math.round(sp[0] - ww), Math.round(sp[1] + y), Math.round(ww * 2), px); }
  ctx.restore(); T0();
}
function dunTelonesSK(t, hora, o, entre) {
  const capas = dunTelonSK(hora); capas.forEach((K, i) => { decFondoSK(K.c, { hr: 270 / 300, span: K.C.span, dist: K.C.dist }); if (i === 1 && entre) entre(); });
}
/* Varadero en el horizonte: o.varadero = true | {x, z} (por defecto el del sitio) */
function dunVaraderoSK(hora, V) {
  if (!V) return; const S = dunVaraderoPintaSK(hora), z = V.z ?? 42000, x = V.x ?? 9000; if (z - CAM.z < 1000) return; const s = PS(z), p = PJ(x, 0, z), w = S.w * 45 * s, h = S.h * 45 * s; if (p[0] + w / 2 < -SW / 2 || p[0] - w / 2 > SW / 2) return;
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = V.a ?? 1; ctx.drawImage(S.c, p[0] - w / 2, p[1] - h + 1.5 * s * 45, w, h); ctx.restore();
}
/* =====================================================================
   EL SUELO, CADA CUADRO (dunSueloSK): el llano y las dunas se dibujan a la vez, píxel a píxel, en un lienzo pequeño (un píxel suyo = 2 de
   pantalla a 720p, como el cielo) que se amplía sin suavizar. Así la perspectiva es exacta en cada píxel: no hay polígonos, ni tiras, ni
   costuras, ni trozos a distinta escala, y el perfil de las crestas es el del campo de alturas (el mismo que pisan los personajes).
     1 · el llano: cada fila de píxeles es una distancia; su luz sale del mapa del sitio (o del llano lejano), del nivel que toca a esa
         distancia (lejos, las reducciones: sin moaré), y de cerca se interpola y se le añade el grano.
     2 · las dunas: se camina de cerca a lejos por las filas del mundo que tienen duna (paso fino donde la pantalla lo pide) y cada columna
         sube su arena hasta donde llega (lo que queda detrás de una cresta no se pinta).
     3 · lo que tapa: una duna tapa a quien pasa por detrás (o a lo que se dibuja debajo de ella). Las dunas se parten en rebanadas de
         distancia (cada una, un 10 % más lejos) y cada rebanada se vuelve a pintar en la lista de profundidad (put_), en su distancia.
   Coste (CPU, 1280 × 720): 2–4 ms.
   ===================================================================== */
const DUN_REN_SK = { c: null, det: null, lut: {}, cam: [NaN], filas: 360 };
function dunLienzoSK(nx) { const B = DUN_REN_SK, px = Math.max(1, Math.round(H / DUN_REN_SK.filas)), m = 6, rw = Math.ceil(W / px) + 2 * m, rh = Math.ceil(H / px) + 2 * m;
  if (!B.det) { const e = new Int8Array(65536); let q = 12345; for (let i = 0; i < 65536; i++) { q = Math.imul(q ^ (q >>> 15), 1 | q) + 0x6D2B79F5 | 0; let v = q ^ (q + Math.imul(q ^ (q >>> 7), 61 | q)); e[i] = ((v ^ (v >>> 14)) & 255) - 128; } B.det = e; }
  if (!B.rowH || B.rowH.length < nx + 2) B.rowH = new Float32Array(nx + 2);
  if (B.c && B.rw === rw && B.rh === rh && B.px === px) return B;
  const c = mk(rw, rh), g = c.getContext('2d'), im = g.createImageData(rw, rh);
  B.c = c; B.g = g; B.im = im; B.o = new Uint32Array(im.data.buffer); B.rw = rw; B.rh = rh; B.px = px; B.m = m; B.yb = new Int16Array(rw); B.jl = new Float32Array(rw); B.yK = new Int16Array(66 * rw); B.yB = new Int16Array(66 * rw); B.cam = [NaN]; B.ks = 0; B.pat = null; return B; }
/* la rampa de la hora, continua (256 luces × 64 brumas) → el color de cada píxel */
function dunLutSK(hora) { const B = DUN_REN_SK; if (B.lut[hora]) return B.lut[hora]; const P = DUN_HORA_SK[hora], A = P.arena, br = P.bruma, n = A.length - 1, T = new Uint32Array(64 * 256);
  for (let b = 0; b < 64; b++) { const bk = b / 63 * .85; for (let v = 0; v < 256; v++) { const x = v / 255 * n, i = Math.min(n - 1, x | 0), f = x - i, r = lerp(lerp(A[i][0], A[i + 1][0], f), br[0], bk), g = lerp(lerp(A[i][1], A[i + 1][1], f), br[1], bk), bl = lerp(lerp(A[i][2], A[i + 1][2], f), br[2], bk);
    T[b << 8 | v] = (255 << 24 | Math.round(bl) << 16 | Math.round(g) << 8 | Math.round(r)) >>> 0; } }
  return (B.lut[hora] = T); }
/* un trozo de fila del llano [i0, i1) en la distancia z, de un mapa: X = X0 + i·dX */
function dunTiraSK(o, off, i0, i1, M, pie, X0, dX, z, lut, lo, det) {
  let lv = 0; if (pie > M.cm * 1.4) { lv = Math.round(Math.log2(pie / M.cm)); if (lv >= M.L.length) lv = M.L.length - 1; }
  const T = M.L[lv], cm = T.cm, w = T.w, h = T.h, td = T.d;
  if (dX < cm * .6) { let fz = (M.z1 - z) / cm - .5; if (fz < 0) fz = 0; else if (fz > h - 1.001) fz = h - 1.001; const r0 = fz | 0, wz = fz - r0, a = r0 * w, b = a + w, gs = dX < 1.6 ? .5 : .25, ga = dX < 2.5 ? .042 : dX < 4 ? .042 * (4 - dX) / 1.5 : 0, zr = ((z * gs) & 255) << 8, wm = w - 1.001;
    let X = X0 + i0 * dX; const k = 1 / cm, x0 = M.x0;
    for (let i = i0; i < i1; i++, X += dX) { if (o[off + i] !== 0) continue; let fx = (X - x0) * k - .5; if (fx < 0) fx = 0; else if (fx > wm) fx = wm; const c0 = fx | 0, wx = fx - c0, t0 = td[a + c0] + (td[a + c0 + 1] - td[a + c0]) * wx, t1 = td[b + c0] + (td[b + c0 + 1] - td[b + c0]) * wx;
      const v = t0 + (t1 - t0) * wz + det[((X * gs) & 255) | zr] * ga; o[off + i] = lut[lo | (v <= 0 ? 0 : v >= 255 ? 255 : v | 0)]; }
    return; }
  let tz = ((M.z1 - z) / cm) | 0; if (tz < 0) tz = 0; else if (tz >= h) tz = h - 1; const base = tz * w, dt = dX / cm; let tf = (X0 + i0 * dX - M.x0) / cm;
  for (let i = i0; i < i1; i++, tf += dt) { if (o[off + i] !== 0) continue; let tx = tf | 0; if (tx < 0) tx = 0; else if (tx >= w) tx = w - 1; o[off + i] = lut[lo | td[base + tx]]; }
}
function dunSueloSK(put_, sk, hora) {
  const G = dunRejillaSK(sk), B = dunLienzoSK(G.nx), TS = dunCercaSK(sk, hora), LJ = dunLejosSK(hora), lut = dunLutSK(hora), det = B.det, o = B.o, rw = B.rw, rh = B.rh, px = B.px;
  const MC = TS.C, MM = TS.M, ML = LJ.M, MF = LJ.F, Ub = U / px, f = FOC * CAM.zoom * Ub, camH = -CAM.y, cxb = W / (2 * px) + B.m, jh = CAM.ty * Ub + H / (2 * px) + B.m, kx = .5 - cxb - CAM.tx * Ub, A = camH * f, cz = CAM.z, cx = CAM.x, noche = hora === 'noche';
  const yK = B.yK, yB = B.yB, KM = 64, rK = 1.1, dA = Math.max(12, G.zA - cz), dB = Math.min(G.zB, G.z1 - G.st) - cz, Q = B.cam;
  /* la misma cámara que el cuadro anterior (plano fijo): vale lo pintado */
  if (!(Q[0] === cx && Q[1] === CAM.y && Q[2] === cz && Q[3] === CAM.zoom && Q[4] === CAM.tx && Q[5] === CAM.ty && Q[6] === TS && Q[7] === W && Q[8] === H)) {
  Q[0] = cx; Q[1] = CAM.y; Q[2] = cz; Q[3] = CAM.zoom; Q[4] = CAM.tx; Q[5] = CAM.ty; Q[6] = TS; Q[7] = W; Q[8] = H;
  o.fill(0);
  /* 2 · las dunas, de cerca a lejos (antes que el llano: así el llano solo pinta lo que ellas dejan libre) */
  const yb = B.yb, jl = B.jl, rowH = B.rowH, GH = G.h, nx = G.nx, st = G.st, gx0 = G.x0, gz0 = G.z0, RX0 = G.rx0, RX1 = G.rx1, kst = 1 / st;
  yb.fill(rh); let ks = 1;
  if (dB > dA) { yB.fill(0); yK.fill(rh, 0, rw); let d = dA, dPrev = d, paso = 2.4 * d / f, pa = 1, pb = 0, prevK = 0, Tn = dA * rK, filas = 0;
    const cmC = MC.cm, cmM = MM.cm, nC = MC.L.length - 1, nM = MM.L.length - 1, cX0 = MC.x0, cX1 = MC.x1;
    while (d < dB && filas++ < 4000) {
      while (d >= Tn && ks < KM) { yK.set(yb, ks * rw); ks++; Tn *= rK; }
      const z = cz + d, s = f / d, dX = d / f, X0 = cx + kx * dX, fino = 2.4 * dX, pMax = camH > 1 ? Math.max(fino, Math.min(d * d / A, fino * 8)) : fino * 4, pMin = Math.max(1, fino * .4), pSalta = Math.max(fino * 8, Math.min(d * .04, 40));
      const gr = (z - gz0) * kst, r0 = gr | 0, fz = gr - r0, xa = Math.min(RX0[r0], RX0[r0 + 1]), xb = Math.max(RX1[r0], RX1[r0 + 1]);
      let i0 = Math.floor((xa - X0) / dX), i1 = Math.ceil((xb - X0) / dX); if (i0 < 0) i0 = 0; if (i1 > rw - 1) i1 = rw - 1;
      /* la fila no tiene duna a la vista */
      if (xb < xa || i1 < i0) { pa = 1; pb = 0; prevK = 0; dPrev = d; paso = pMax; d += paso; continue; }
      /* las alturas de la fila (entre dos filas de la rejilla) y la más alta que se ve */
      let g0 = Math.floor((X0 + i0 * dX - gx0) * kst), g1 = Math.ceil((X0 + i1 * dX - gx0) * kst) + 1, hv = 0; if (g0 < 0) g0 = 0; if (g1 > nx - 1) g1 = nx - 1;
      { const a = r0 * nx, b = a + nx; for (let g = g0; g <= g1; g++) { const v = GH[a + g] + (GH[b + g] - GH[a + g]) * fz; rowH[g] = v; if (v > hv) hv = v; } }
      /* toda la fila por debajo (o por encima) de la pantalla: se salta a zancadas */
      if (jh + (camH - hv) * s >= rh + 1 || jh + camH * s < -1) { prevK = jh + camH * s < -1 ? 2 : 1; pa = 1; pb = 0; dPrev = d; paso = Math.min(pSalta, Math.max(paso * 1.6, fino)); d += paso; continue; }
      const jDef = prevK === 1 ? rh + 4 : prevK === 2 ? -4 : jh + camH * f / dPrev, dd = d - dPrev, lo = ((noche ? Math.pow(clamp((z - 2500) / 30000), .8) * .75 : Math.pow(clamp((z - 2500) / 26000), .9) * .85) / .85 * 63 + .5 | 0) << 8, ko = ks * rw;
      let lC = 0, lM = 0; if (dX > cmC * .7) { lC = Math.round(Math.log2(dX * 1.4 / cmC)); if (lC > nC) lC = nC; } if (dX > cmM * .7) { lM = Math.round(Math.log2(dX * 1.4 / cmM)); if (lM > nM) lM = nM; }
      const enCz = z >= MC.z0 && z < MC.z1, gs = dX < 1.6 ? .5 : .25, ga = dX < 2.5 ? .042 : dX < 4 ? .042 * (4 - dX) / 1.5 : 0;
      let mD = 0;
      for (let i = i0; i <= i1; i++) { const Xr = X0 + i * dX; let gf = (Xr - gx0) * kst; if (gf < 0) gf = 0; else if (gf > nx - 1.001) gf = nx - 1.001; const gi = gf | 0, hh = rowH[gi] + (rowH[gi + 1] - rowH[gi]) * (gf - gi), j = jh + (camH - hh) * s;
        const cont = i >= pa && i <= pb, jp = cont ? jl[i] : jDef; jl[i] = j; const ybi = yb[i];
        if (j >= ybi + .5 || hh < .3) continue;
        const jt = j < -.5 ? 0 : j + .5 | 0; let jb = jp >= rh ? rh : jp < 0 ? 0 : jp + .5 | 0; if (jb > ybi) jb = ybi; if (jt < ybi) yb[i] = jt; if (jb <= jt) continue; if (jb > yB[ko + i]) yB[ko + i] = jb;
        const D_ = jp - j; if (cont && D_ > mD) mD = D_;
        /* el mapa y su nivel: más borroso cuanto más de canto se ve el suelo (un píxel abarca mucho fondo) */
        const iD = 1 / D_, rr = dd * iD / dX, mas = rr < 2.8 ? 0 : rr < 11 ? 1 : 2, xk = (i + kx) / f; let M, l;
        if (enCz && Xr >= cX0 && Xr < cX1) { M = MC; l = lC + mas; if (l > nC) l = nC; } else { M = MM; l = lM + mas; if (l > nM) l = nM; }
        /* la posición en el mapa es lineal en la fila de pantalla: fx = fa + jj·fb, fy = fc + jj·fe */
        const T = M.L[l], td = T.d, w = T.w, h = T.h, ic = 1 / T.cm, e = dd * iD, dt0 = d - (.5 - j) * e, fb = -xk * e * ic, fe = e * ic;
        if (dX < T.cm * .6) { const wm = w - 1.001, hm = h - 1.001, fa = (cx + xk * dt0 - M.x0) * ic - .5, fc = (M.z1 - cz - dt0) * ic - .5, kg = T.cm * gs;
          for (let jj = jt; jj < jb; jj++) { let fx = fa + jj * fb, fy = fc + jj * fe; if (fx < 0) fx = 0; else if (fx > wm) fx = wm; if (fy < 0) fy = 0; else if (fy > hm) fy = hm;
            const c0 = fx | 0, q0 = fy | 0, wx = fx - c0, a = q0 * w + c0, t0 = td[a] + (td[a + 1] - td[a]) * wx, t1 = td[a + w] + (td[a + w + 1] - td[a + w]) * wx, v = t0 + (t1 - t0) * (fy - q0) + det[((fx * kg) & 255) | (((fy * kg) & 255) << 8)] * ga;
            o[jj * rw + i] = lut[lo | (v <= 0 ? 0 : v >= 255 ? 255 : v | 0)]; } }
        else { const fa = (cx + xk * dt0 - M.x0) * ic, fc = (M.z1 - cz - dt0) * ic;
          for (let jj = jt; jj < jb; jj++) { let tx = fa + jj * fb | 0, tz = fc + jj * fe | 0; if (tx < 0) tx = 0; else if (tx >= w) tx = w - 1; if (tz < 0) tz = 0; else if (tz >= h) tz = h - 1; o[jj * rw + i] = lut[lo | td[tz * w + tx]]; } } }
      pa = i0; pb = i1; prevK = 0; dPrev = d;
      let k = mD > 0 ? 1.8 / mD : 1.6; if (k > 1.6) k = 1.6; else if (k < .35) k = .35; paso *= k; if (paso > pMax) paso = pMax; if (paso < pMin) paso = pMin; d += paso; }
    yK.set(yb, ks * rw); }
  B.ks = ks;
  /* 1 · el llano, fila a fila (de la más cercana a la del horizonte), donde no haya duna pintada */
  if (A > 0) for (let jj = rh - 1; jj >= 0; jj--) { const dj = jj + .5 - jh; if (dj <= 0) break; const d = A / dj, z = cz + d; if (z >= MF.z1) break; if (d < 12) continue;
    const dX = d / f, X0 = cx + kx * dX, e = d / camH, pie = dX * (e < 1 ? 1 : e > 16 ? 4 : Math.sqrt(e)), lo = ((noche ? Math.pow(clamp((z - 2500) / 30000), .8) * .75 : Math.pow(clamp((z - 2500) / 26000), .9) * .85) / .85 * 63 + .5 | 0) << 8, off = jj * rw;
    const enC = z >= MC.z0 && z < MC.z1, enM = z >= MM.z0 && z < MM.z1, enL = z >= ML.z0 && z < ML.z1; let i = 0;
    while (i < rw) { const X = X0 + (i + .01) * dX; let M, xe = 1e12;
      if (enC && X >= MC.x0 && X < MC.x1) { M = MC; xe = MC.x1; } else { if (enC && X < MC.x0) xe = MC.x0;
        if (enM && X >= MM.x0 && X < MM.x1) { M = MM; if (MM.x1 < xe) xe = MM.x1; } else { if (enM && X < MM.x0 && MM.x0 < xe) xe = MM.x0;
          if (enL && X >= ML.x0 && X < ML.x1) { M = ML; if (ML.x1 < xe) xe = ML.x1; } else { M = MF; if (enL && X < ML.x0 && ML.x0 < xe) xe = ML.x0; } } }
      let ie = Math.ceil((xe - X0) / dX); if (!(ie < rw)) ie = rw; if (ie <= i) ie = i + 1;
      dunTiraSK(o, off, i, ie, M, pie, X0, dX, z, lut, lo, det); i = ie; } }
  B.g.putImageData(B.im, 0, 0); B.pat = null; }
  /* a la pantalla */
  const ks = B.ks, ox = Math.round(SHX) - B.m * px, oy = Math.round(SHY) - B.m * px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(B.c, ox, oy, rw * px, rh * px); ctx.restore(); T0();
  /* 3 · lo que tapa: cada rebanada de duna (de lejos a cerca) se vuelve a pintar en la lista, en su distancia */
  if (ks >= 1 && dB > dA) { let pat = B.pat, Tk = dA * Math.pow(rK, ks);
    for (let k = ks; k >= 1; k--) { Tk /= rK; const a = k * rw, b = a - rw; let ia = -1, ib = -1;
      for (let i = 0; i < rw; i++) { let bot = yK[b + i]; if (yB[a + i] < bot) bot = yB[a + i]; if (bot > yK[a + i]) { if (ia < 0) ia = i; ib = i; } }
      if (ia < 0) continue; const n = ib - ia + 1, top = new Int16Array(n), bt = new Int16Array(n);
      for (let i = 0; i < n; i++) { const t = yK[a + ia + i]; let bot = yK[b + ia + i]; if (yB[a + ia + i] < bot) bot = yB[a + ia + i]; top[i] = t; bt[i] = bot > t ? bot : t; }
      if (!pat) pat = B.pat = ctx.createPattern(B.c, 'no-repeat'); const pt = pat, i0 = ia;
      put_(cz + Tk * rK, () => { ctx.save(); ctx.setTransform(px, 0, 0, px, ox, oy); ctx.imageSmoothingEnabled = false; ctx.fillStyle = pt; ctx.beginPath(); let i = 0;
        while (i < n) { if (bt[i] <= top[i]) { i++; continue; } let e = i; while (e < n && bt[e] > top[e]) e++;
          ctx.moveTo(i0 + i, top[i]); for (let q = i; q < e; q++) { if (q > i && top[q] !== top[q - 1]) { ctx.lineTo(i0 + q, top[q - 1]); ctx.lineTo(i0 + q, top[q]); } } ctx.lineTo(i0 + e, top[e - 1]); ctx.lineTo(i0 + e, bt[e - 1]);
          for (let q = e - 1; q > i; q--) { if (bt[q] !== bt[q - 1]) { ctx.lineTo(i0 + q, bt[q]); ctx.lineTo(i0 + q, bt[q - 1]); } } ctx.lineTo(i0 + i, bt[i]); ctx.closePath(); i = e; }
        ctx.fill(); ctx.restore(); }); } }
}
/* la arena que vuela: granos rasantes (saltación) hacia +x, el humo de arena que sale de las crestas y velos lejanos */
function dunVientoSK(put_, t, sk, hora, k) {
  if (k < .02) return; const P = DUN_HORA_SK[hora], S = dunSitioSK(sk), col = P.arena[5], colS = P.arena[3], z0 = Math.max(CAM.z + 120, -500);
  /* los granos que corren a ras de suelo, en tres franjas de profundidad */
  for (const [za, zb, n] of [[0, 900, 70], [900, 2200, 90], [2200, 5200, 90]]) put_(z0 + (za + zb) / 2, () => { ctx.save(); const nn = Math.round(n * k);
    for (let i = 0; i < nn; i++) { const h = q => hsh(i + za * .01, q), per = .9 + h(1) * 1.3, u = ((t + h(2) * per) % per) / per, z = z0 + za + h(3) * (zb - za), s = PS(z), half = (SW / 2 + 60) / s;
      const x = CAM.x - half + ((h(4) * 2 * half + t * (380 + h(5) * 260)) % (2 * half)), hh = dunAlturaSK(x, z, sk), y = -hh - (2 + h(6) * 14) - Math.sin(u * PI) * 10, p = PJ(x, y, z), L = (16 + h(7) * 30) * s * k;
      ctx.fillStyle = cssc(h(8) < .3 ? colS : col, Math.sin(u * PI) * (.35 + h(9) * .35)); ctx.fillRect(p[0] - L, p[1], L, Math.max(1 / U, 1.3 * s)); } ctx.restore(); });
  /* las crestas humean: arena que sale de la cresta, cruza el aire y cae por la cara de avalancha */
  const puff = decTintadoSK(col); S.dunas.forEach((D, di) => { if (D.h < 180) return; const ns = 26;
    put_(D.z + 30, () => { ctx.save();
      for (let i = 0; i < ns * 3; i++) { const h = q => hsh(i + di * 71, q), s = (h(1) * 2 - 1) * D.len * .85, hc = dunCrestaHSK(D, s); if (hc < 120) continue; const dd = dunCrestaDSK(D, s), cx = D.x + D.rx * s + D.mx * dd, cz = D.z + D.rz * s + D.mz * dd;
        const per = 1.4 + h(2) * 1.6, u = ((t + h(3) * per) % per) / per, gx = 1, dl = u * (120 + h(4) * 160) * k, x = cx + gx * dl * .7 + D.mx * dl * .5, z = cz + D.mz * dl * .5, y = -hc - 6 - Math.sin(u * PI) * (26 + h(5) * 40) * k + u * u * 30;
        if (z - CAM.z < 40) continue; const p = PJ(x, y, z), sc = PS(z), r = Math.max(1 / U, (1.2 + h(6) * 2) * sc); ctx.fillStyle = cssc(col, Math.sin(u * PI) * .7 * k); ctx.fillRect(p[0], p[1], r * (1 + u * 3), r); }
      /* el velo: humo de arena muy tenue a lo largo de la cresta */
      for (let i = 0; i < 9; i++) { const h = q => hsh(i + di * 31, q + 50), per = 3 + h(1) * 2, u = ((t + h(2) * per) % per) / per, s = (h(3) * 2 - 1) * D.len * .7, hc = dunCrestaHSK(D, s); if (hc < 150) continue;
        const dd = dunCrestaDSK(D, s), x = D.x + D.rx * s + D.mx * (dd + u * 140) + u * 260, z = D.z + D.rz * s + D.mz * (dd + u * 140), y = -hc - 10 - u * 50; if (z - CAM.z < 60) continue; const p = PJ(x, y, z), rr = (60 + u * 160) * PS(z);
        ctx.globalAlpha = .16 * Math.sin(u * PI) * k; ctx.drawImage(puff, p[0] - rr, p[1] - rr * .5, rr * 2, rr); }
      ctx.restore(); }); });
  /* velos de arena lejanos que barren el llano */
  put_(14000, () => { const pf = decTintadoSK(mixc(col, P.bruma, .4)); ctx.save(); for (let i = 0; i < 10; i++) { const h = q => hsh(i, q + 90), z = 6000 + h(1) * 9000, per = 14 + h(2) * 10, u = ((t + h(3) * per) % per) / per, s = PS(z), half = (SW / 2 + 400) / s, x = CAM.x - half + u * 2 * half, p = PJ(x, -60, z), rr = (500 + h(4) * 700) * s;
    ctx.globalAlpha = .12 * Math.sin(u * PI) * k; ctx.drawImage(pf, p[0] - rr * 1.6, p[1] - rr * .45, rr * 3.2, rr * .7); } ctx.restore(); });
}
/* la calima del mediodía: el aire que tiembla sobre el horizonte (se copian filas del propio cuadro con un vaivén) y el espejismo: una
   franja del color del cielo que se mece justo bajo el horizonte. Va en la lista a z 12000: solo tiembla lo lejano */
function dunCalimaSK(put_, t, k, P) {
  if (k < .02) return; put_(12000, () => { const hy = Math.round(decHorSK()), bh = Math.round(H * .05 * k), rh = Math.max(2, Math.round(H / 260)); if (hy < -bh || hy > H + bh) return;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    /* el espejismo: el cielo bajo el horizonte */
    const g = ctx.createLinearGradient(0, hy - 2, 0, hy + bh * .8); g.addColorStop(0, cssc(P.cielo[5], .75 * k)); g.addColorStop(1, cssc(P.cielo[5], 0)); ctx.fillStyle = g;
    for (let y = hy - 2; y < hy + bh * .8; y += rh) { const off = Math.sin(t * 2.3 + y * .21) * 6 * k + Math.sin(t * 5.1 + y * .5) * 2; ctx.fillRect(off, y, W, rh); }
    /* el temblor: hilos de luz que tiemblan sobre el horizonte (sin copiar la pantalla: leerla cuesta ~40 ms por cuadro) */
    for (let y = hy - bh * .6; y < hy + bh * .3; y += rh * 2) { const f = 1 - Math.abs(y - hy) / bh, a = (.05 + .07 * Math.sin(t * 6.1 + y * .9)) * f * k; if (a <= 0) continue;
      ctx.fillStyle = cssc(P.bruma, a); for (let x = (Math.sin(t * 1.7 + y) * 40) % 80 - 80; x < W; x += 80 + (y % 3) * 20) ctx.fillRect(x + Math.sin(t * 4 + y * .3 + x * .01) * 6, y, 46, Math.max(1, rh - 1)); }
    ctx.restore(); T0(); });
}
/* destellos de los cristales de la arena al sol (de cerca) */
function dunDestellosSK(put_, t, sk, k) {
  if (k < .02) return; put_(CAM.z + 6000, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 60; i++) { const h = q => hsh(i, q + 120), z = CAM.z + 250 + h(1) * 3200, s = PS(z), half = (SW / 2) / s, x = CAM.x - half + h(2) * 2 * half, tw = Math.sin(t * (2 + h(3) * 5) + h(4) * 40); if (tw < .7) continue;
      const p = PJ(x, -dunAlturaSK(x, z, sk), z), r = Math.max(1 / U, 1.6 * s) * (tw - .7) * 3.3; ctx.fillStyle = `rgba(255,255,240,${k})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); if (tw > .95) { ctx.fillRect(p[0] - r * 2, p[1] - .4 / U, r * 4, .8 / U); } }
    ctx.restore(); });
}
/* sombras de quien está en la arena: largas con el sol bajo, cortas al mediodía; siguen el relieve. lista [[x, z, alto, ancho], …] */
function dunSombrasSK(put_, sk, hora, lista, o = {}) {
  if (!lista || !lista.length) return; const P = DUN_HORA_SK[hora], L = dunSolDirSK(P, o), lh = Math.hypot(L[0], L[2]) || 1, ux = -L[0] / lh, uz = -L[2] / lh, tanE = L[1] / lh, col = P.sombraLarga, A = o.a ?? (hora === 'noche' ? .25 : .5);
  for (const [x, z, alto = 140, ancho = 40] of lista) { if (z - CAM.z < 20) continue; const len = Math.min(2600, alto / Math.max(.05, tanE)), px = -uz * ancho / 2, pz = ux * ancho / 2;
    /* en una duna, la sombra que cae hacia la cámara se pinta después de las rebanadas de duna que pisa (si no, la duna la taparía) */
    const enDuna = uz < 0 && (dunAlturaSK(x, z, sk) > 1 || dunAlturaSK(x + ux * len, z + uz * len, sk) > 1);
    put_(enDuna ? z + uz * len - 1 : z + 2, () => { const n = 8, izq = [], der = []; for (let i = enDuna ? 1 : 0; i <= n; i++) { const f = i / n, w = 1 - f * .45, X = x + ux * len * f, Z = z + uz * len * f; if (Z - CAM.z < 15) break; const y = -dunAlturaSK(X, Z, sk) - .5;
        izq.push(PJ(X - px * w, y, Z - pz * w)); der.push(PJ(X + px * w, y, Z + pz * w)); } if (izq.length < 2) return;
      const pts = izq.concat(der.reverse()), a = izq[0], b = izq[izq.length - 1], g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, cssc(col, A)); g.addColorStop(.75, cssc(col, A * .45)); g.addColorStop(1, cssc(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill();
      /* el contacto */ if (!enDuna) { const y0 = -dunAlturaSK(x, z, sk); sombraContacto(x - ancho * .4, x + ancho * .4, z - 8, z + 8, { y: y0, r: 12, a: A * .9, col, round: true }); } });
    if (enDuna) put_(z + 2, () => { const y0 = -dunAlturaSK(x, z, sk); sombraContacto(x - ancho * .4, x + ancho * .4, z - 8, z + 8, { y: y0, r: 12, a: A * .9, col, round: true }); }); }
}

/* =====================================================================
   LA ALETA QUE CRUZA LA ARENA (el surco; la aleta la pone K2 encima con D.aleta(t)). Trayectoria por fotogramas clave [t, x, z, k]
   (k: cuánto asoma, 0…1); entre medias, Catmull-Rom. Detrás deja un surco (canal oscuro y dos rebordes claros que la arena va borrando
   en ~5 s), delante empuja un lomo de arena, a los lados abre una estela en V y salpica; arriba, polvo.
   ===================================================================== */
function dunAletaClavesSK(o, sk) {
  const A = o.aleta; if (A == null || A === false) return null; let K;
  if (Array.isArray(A)) K = A.map(q => q.slice()); else { const t0 = typeof A === 'number' ? A : A.t0 ?? 0, pts = (typeof A === 'object' && A.pts) || (DUN_ALETA_SK[sk] || DUN_ALETA_SK.ladera)(o); K = pts.map(([dt, x, z, k]) => [t0 + dt, x, z, k ?? 1]); }
  return K.sort((a, b) => a[0] - b[0]);
}
function dunAletaEnSK(K, t) {
  if (!K || t < K[0][0] || t > K[K.length - 1][0]) return null; let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
  const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], u = (t - b[0]) / Math.max(1e-6, c[0] - b[0]);
  const cr = (p0, p1, p2, p3) => .5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u);
  const x = cr(a[1], b[1], c[1], d[1]), z = cr(a[2], b[2], c[2], d[2]), k = lerp(b[3], c[3], sm(u)); return { x, z, k };
}
/* la aleta en t: {x, z, alto (del suelo ahí, cm), k (0…1), ang (rumbo en el plano x-z, rad: 0 = +x), dir (1 si va hacia +x), v (cm/s)} */
function dunAletaSK(K, t, sk) {
  const A = dunAletaEnSK(K, t); if (!A) return null; const B = dunAletaEnSK(K, Math.min(t + .05, K[K.length - 1][0])) || A, C = dunAletaEnSK(K, Math.max(t - .05, K[0][0])) || A, dx = B.x - C.x, dz = B.z - C.z, dt = Math.max(.01, Math.min(t + .05, K[K.length - 1][0]) - Math.max(t - .05, K[0][0]));
  return { x: A.x, z: A.z, k: A.k, alto: dunAlturaSK(A.x, A.z, sk), ang: Math.atan2(dz, dx), dir: dx >= 0 ? 1 : -1, v: Math.hypot(dx, dz) / dt };
}
/* ¿queda (x, y, z) detrás de una duna, visto desde la cámara? (se camina del punto hacia la cámara; para marcas del suelo que cruzan una cresta) */
function dunTapadoSK(sk, x, y, z) { const dx = CAM.x - x, dy = CAM.y - y, dz = CAM.z - z, L = Math.hypot(dx, dy, dz); if (L < 60) return false;
  for (let k = 0, s = 30; k < 11 && s < L - 20; k++, s *= 1.5) { const u = s / L; if (dunAlturaSK(x + dx * u, z + dz * u, sk) > -(y + dy * u) + 3) return true; } return false; }
function dunSurcoSK(put_, t, K, sk, hora) {
  if (!K) return; const P = DUN_HORA_SK[hora], Ls = dunSolDirSK(P), AR = P.arena, tau = 5, dt = .06, tA = Math.max(K[0][0], t - tau), tB = Math.min(t, K[K.length - 1][0]); if (tB <= tA) return;
  /* las muestras del surco (de la más vieja a la cabeza) */
  const M = []; for (let te = tA; te <= tB + 1e-6; te += dt) { const q = dunAletaSK(K, te, sk); if (q) M.push({ ...q, te }); } const Hd = dunAletaSK(K, tB, sk); if (Hd) M.push({ ...Hd, te: tB }); if (M.length < 2) return;
  for (let i = 0; i < M.length; i++) M[i].tap = M[i].alto > 1 && dunTapadoSK(sk, M[i].x, -M[i].alto - 5, M[i].z);
  /* en tramos cortos, cada uno en su profundidad */
  const tramo = 4; for (let i0 = 0; i0 < M.length - 1; i0 += tramo) { const seg = M.slice(i0, Math.min(M.length, i0 + tramo + 1)), zmin = Math.min(...seg.map(m => m.z));
    put_(zmin - 1, () => { for (let i = 0; i < seg.length - 1; i++) { const m = seg[i], n = seg[i + 1], age = t - m.te, kk = Math.min(m.k, n.k); if (kk < .05 || m.tap || n.tap) continue; const fade = Math.pow(clamp(1 - age / tau), 1.4) * clamp(kk * 1.6); if (fade < .02) continue;
        const ax = Math.cos(m.ang), az = Math.sin(m.ang), bx = Math.cos(n.ang), bz = Math.sin(n.ang), sp = 1 + age * .25, wc = 34 * kk * sp, wb = 70 * kk * sp;
        const Pp = (q, cx, cz, off, dy) => { const X = q.x - cz * off, Z = q.z + cx * off; return Z - CAM.z < 15 ? null : PJ(X, -dunAlturaSK(X, Z, sk) + dy, Z); };
        const quad = (o0, o1, dy, col, a) => { const p = [Pp(m, ax, az, o0, dy), Pp(n, bx, bz, o0, dy), Pp(n, bx, bz, o1, dy), Pp(m, ax, az, o1, dy)]; if (p.some(q => !q)) return; ctx.fillStyle = cssc(col, a); ctx.beginPath(); p.forEach((q, j) => j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill(); };
        /* dos lomos claros, el canal en sombra y, encima, la pared que mira al sol (lado: el borde del que cuelga la pared en sombra) */
        const lado = -az * Ls[0] + ax * Ls[2] > 0 ? 1 : -1;
        quad(-wb, -wc * .9, -4, AR[5], .5 * fade); quad(wc * .9, wb, -4, AR[5], .5 * fade); quad(-wc, wc, -.6, AR[2], .8 * fade); quad(lado * wc * .1, lado * wc, -.5, AR[1], .75 * fade); quad(-lado * wc * .25, -lado * wc, -.5, AR[4], .6 * fade); } });
  }
  /* la cabeza: lomo de arena delante, estela en V, salpicaduras y polvo */
  const h = M[M.length - 1]; if (h.k < .05 || h.z - CAM.z < 30) return; const ax = Math.cos(h.ang), az = Math.sin(h.ang), vk = clamp(h.v / 500) * h.k;
  put_(h.z + 4, () => { const s = PS(h.z), y0 = -h.alto;
    /* la estela en V: dos rebordes que se abren hacia atrás */
    for (const sd of [-1, 1]) { const an = h.ang + PI + sd * .38, L = 420 * vk, pts = []; for (let i = 0; i <= 10; i++) { const f = i / 10, X = h.x + Math.cos(an) * L * f, Z = h.z + Math.sin(an) * L * f; if (Z - CAM.z < 15) break; pts.push(PJ(X, -dunAlturaSK(X, Z, sk) - 5 * (1 - f), Z)); }
      if (pts.length > 1) { ctx.lineCap = 'round'; ctx.strokeStyle = cssc(AR[5], .7 * vk); ctx.lineWidth = Math.max(1 / U, 9 * s); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
        ctx.strokeStyle = cssc(AR[2], .5 * vk); ctx.lineWidth = Math.max(1 / U, 4 * s); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0] + sd * 2 * s, p[1] + 3 * s) : ctx.moveTo(p[0] + sd * 2 * s, p[1] + 3 * s)); ctx.stroke(); } }
    /* el lomo que empuja delante */
    const c = PJ(h.x + ax * 60, y0 - 10 * h.k, h.z + az * 60); ctx.fillStyle = cssc(AR[5], .85 * h.k); ctx.beginPath(); ctx.ellipse(c[0], c[1], 80 * s * h.k, 16 * s * h.k, 0, PI, TAU); ctx.fill(); ctx.fillStyle = cssc(AR[3], .7 * h.k); ctx.beginPath(); ctx.ellipse(c[0], c[1], 80 * s * h.k, 7 * s * h.k, 0, 0, PI); ctx.fill();
    /* salpicaduras: granos que saltan a los lados y caen */
    for (let i = 0; i < 46; i++) { const r = q => hsh(i, q + 7), per = .7 + r(1) * .5, u = ((t + r(2) * per) % per) / per, te = t - u * per; const q = dunAletaEnSK(K, Math.max(K[0][0], te)); if (!q || q.k < .1) continue;
      const sd = r(3) < .5 ? -1 : 1, vl = (90 + r(4) * 170) * vk, vu = (150 + r(5) * 260) * vk, a = u * per, X = q.x - az * sd * vl * a + ax * 40, Z = q.z + ax * sd * vl * a + az * 40, Y = -dunAlturaSK(q.x, q.z, sk) - (vu * a - 490 * a * a); if (Y > -dunAlturaSK(X, Z, sk) || Z - CAM.z < 20) continue;
      const p = PJ(X, Y, Z), rr = Math.max(1 / U, (2 + r(6) * 3) * PS(Z)); ctx.fillStyle = cssc(r(7) < .4 ? AR[3] : AR[5], .9); ctx.fillRect(p[0], p[1], rr, rr); }
    /* la aleta de repuesto, si K2 aún no ha traído la suya (aletaSK) */
    if (typeof aletaSK !== 'function' && h.k > .05) { const b = PJ(h.x - ax * 70, y0, h.z - az * 70), f = PJ(h.x + ax * 80, y0, h.z + az * 80), tp = PJ(h.x - ax * 60, y0 - 190 * h.k, h.z - az * 60);
      ctx.fillStyle = 'rgb(84,54,50)'; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo(tp[0] - (f[0] - b[0]) * .1, tp[1] + 20 * s, tp[0], tp[1]); ctx.quadraticCurveTo((tp[0] + f[0]) / 2 + 10 * s, (tp[1] + f[1]) / 2, f[0], f[1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = cssc(AR[5], .8); ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); ctx.moveTo(tp[0], tp[1]); ctx.quadraticCurveTo((tp[0] + f[0]) / 2 + 10 * s, (tp[1] + f[1]) / 2, f[0], f[1]); ctx.stroke(); }
  });
  put_(h.z - 6, () => decHumoSK(t, h.x - ax * 120, -h.alto - 20, h.z - az * 120, { col: AR[4], a: .38 * vk, n: 8, per: 1.8, h: 220, r0: 40, r: 200, wx: -ax * 300, seed: 21 }));
}
/* =====================================================================
   EL HUNDIMIENTO: la arena se va por un embudo que gira (para el GLUP de la espada, r ~70, y para donde sale la Vieja, r ~900).
   o.hundimiento = {t, x, z, r, dur (1,2), cierra (t: se cierra), hondo (cm)} o una lista. Remolino en espiral, granos que se escurren,
   el borde levantado y polvo.
   ===================================================================== */
function dunHundeSK(put_, t, Hs, sk, hora) {
  if (!Hs) return; const AR = DUN_HORA_SK[hora].arena;
  for (const h of [].concat(Hs)) { const a = t - h.t; if (a < 0) continue; const R = h.r ?? 120, dur = h.dur ?? 1.2, kc = h.cierra != null ? 1 - sm(clamp((t - h.cierra) / (h.durCierra ?? 1.5))) : 1, k = sm(clamp(a / dur)) * kc; if (k < .01) continue;
    const hondo = (h.hondo ?? R * .35) * k, rr = R * (.35 + .65 * k), x = h.x, z = h.z, y0 = -dunAlturaSK(x, z, sk), giro = t * (h.giro ?? 1.6);
    put_(z + rr + 2, () => { if (z - CAM.z < 40) return; const s = PS(z), anillo = (q, dy) => Array.from({ length: 28 }, (_, i) => { const an = i / 28 * TAU; return [x + Math.cos(an) * rr * q, y0 + dy, z + Math.sin(an) * rr * q]; });
      /* el borde levantado y la cubeta: anillos de fuera adentro, cada uno más hondo y más oscuro */
      const B = poly3(anillo(1.18, -4 * k)); if (B) { ctx.fillStyle = cssc(AR[5], .6 * k); ctx.fill(B); }
      for (let i = 0; i <= 6; i++) { const q = 1 - i / 6 * .9, P_ = poly3(anillo(q, hondo * (1 - q * q))); if (!P_) continue; ctx.fillStyle = cssc(dunRampaSK(AR, .62 - i * .09, i, 0), 1); ctx.fill(P_); }
      /* la espiral: brazos que giran hacia el centro */
      ctx.lineCap = 'round'; for (let b = 0; b < 7; b++) { const pts = []; for (let j = 0; j <= 14; j++) { const q = 1 - j / 14 * .92, an = b / 7 * TAU + giro + (1 - q) * 2.8; pts.push(PJ(x + Math.cos(an) * rr * q, y0 + hondo * (1 - q * q) - .5, z + Math.sin(an) * rr * q)); }
        ctx.strokeStyle = cssc(AR[1], .55 * k); ctx.lineWidth = Math.max(1 / U, rr * .05 * s); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
        ctx.strokeStyle = cssc(AR[5], .45 * k); ctx.lineWidth = Math.max(1 / U, rr * .025 * s); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1] - rr * .03 * s) : ctx.moveTo(p[0], p[1] - rr * .03 * s)); ctx.stroke(); }
      /* el ojo oscuro del embudo */ const O = poly3(anillo(.12, hondo)); if (O) { ctx.fillStyle = cssc(AR[0], .95); ctx.fill(O); }
      /* granos que se escurren girando hacia dentro */
      for (let i = 0; i < 50; i++) { const r = q => hsh(i, q + 33 + h.t), per = .9 + r(1), u = ((t + r(2) * per) % per) / per, q = 1.1 - u, an = r(3) * TAU + giro * 1.3 + u * 3, p = PJ(x + Math.cos(an) * rr * q, y0 + hondo * (1 - q * q) - 1, z + Math.sin(an) * rr * q), sz = Math.max(1 / U, (1.6 + r(4) * 2) * s * Math.sqrt(R / 120));
        ctx.fillStyle = cssc(AR[r(5) < .5 ? 5 : 3], .8 * k * (1 - u)); ctx.fillRect(p[0], p[1], sz, sz); } });
    if (R > 300) put_(z - rr, () => decHumoSK(t, x, y0 - 30, z - rr * .6, { col: AR[4], a: .3 * k, n: 12, per: 3, h: 500, r0: rr * .3, r: rr * .8, wx: 200, seed: 31 })); }
}
/* =====================================================================
   LA OLA DE ARENA: o.ola = {t, x, z, v (cm/s, 1100), alto (160), dura (3)}: un anillo de arena que se levanta y corre hacia fuera.
   D.olaAlto(x, z, t) → cm que levanta la ola en ese punto (para revolcar a quien pille).
   ===================================================================== */
function dunOlaAltoSK(O, x, z, t) { let hh = 0; for (const w of [].concat(O || [])) { const a = t - w.t; if (a < 0 || a > (w.dura ?? 3)) continue; const R = (w.v ?? 1100) * a + (w.r0 ?? 300), A = (w.alto ?? 160) * Math.exp(-a / ((w.dura ?? 3) * .45)), d = Math.hypot(x - w.x, (z - w.z) * 1.05) - R; hh = Math.max(hh, A * Math.exp(-((d / 110) ** 2)) * (d < 0 ? 1 : .7)); } return hh; }
function dunOlaSK(put_, t, O, sk, hora) {
  if (!O) return; const AR = DUN_HORA_SK[hora].arena;
  for (const w of [].concat(O)) { const a = t - w.t, dura = w.dura ?? 3; if (a < 0 || a > dura) continue; const R = (w.v ?? 1100) * a + (w.r0 ?? 300), A = (w.alto ?? 160) * Math.exp(-a / (dura * .45)), fade = 1 - sm(clamp((a - dura * .6) / (dura * .4))), n = 36;
    /* el anillo en trozos (cada uno en su profundidad) */
    for (let i = 0; i < n; i++) { const a0 = i / n * TAU, a1 = (i + 1) / n * TAU, zc = w.z + Math.sin((a0 + a1) / 2) * R; if (zc - CAM.z < 30) continue;
      put_(zc, () => { const pt = (an, dr, dy) => { const X = w.x + Math.cos(an) * (R + dr), Z = w.z + Math.sin(an) * (R + dr); return PJ(X, -dunAlturaSK(X, Z, sk) + dy, Z); };
        const quad = (p, col, al) => { ctx.fillStyle = cssc(col, al); ctx.beginPath(); p.forEach((q, j) => j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill(); };
        quad([pt(a0, -200, 0), pt(a1, -200, 0), pt(a1, 0, -A), pt(a0, 0, -A)], AR[2], .8 * fade); quad([pt(a0, 0, -A), pt(a1, 0, -A), pt(a1, 140, 0), pt(a0, 140, 0)], AR[4], .85 * fade);
        /* la espuma de arena en la cresta */ const s = PS(zc); for (let j = 0; j < 6; j++) { const an = lerp(a0, a1, hsh(i, j)), u = ((t * 2 + hsh(i, j + 9)) % 1), p = pt(an, 30 * u, -A - u * A * .9); ctx.fillStyle = cssc(AR[5], (1 - u) * fade); const r = Math.max(1 / U, 4 * s); ctx.fillRect(p[0], p[1], r, r); } }); } }
}

/* =====================================================================
   LOS SITIOS CON NOMBRE (coordenadas para las escenas; se calculan del campo de alturas al cargar)
   ===================================================================== */
const DUN_LADERA_SK = (() => { const D = dunPrepSK(DUN_SITIOS_SK.ladera.dunas[0]), [cx, cz, ca] = dunCrestaPuntoSK('ladera', 0, -420), L = ca / DUN_TAN_SK + 160;
  const pie = [cx + D.mx * L, cz + D.mz * L], esp = [pie[0] + D.mx * 220 - D.rx * 160, pie[1] + D.mz * 220 - D.rz * 160];
  return { CRESTA: [cx, cz, ca], PIE: pie, ESPADA: esp, BRUSCA: [pie[0] - D.rx * 260 + D.mx * 60, pie[1] - D.rz * 260 + D.mz * 60], PLIEGO: [pie[0] + D.rx * 200 + D.mx * 120, pie[1] + D.rz * 200 + D.mz * 120],
    BAJA: [D.mx, D.mz], RIDGE: [D.rx, D.rz], VARADERO: { x: -13000, z: 40000 } }; })();
/* el camino de la croqueta: u 0 (la cresta) … 1 (el pie) → [x, z, alto]; recto ladera abajo, con un pelín de deriva */
function dunLaderaSK(u) { const Q = DUN_LADERA_SK, [cx, cz] = Q.CRESTA, L = Math.hypot(Q.PIE[0] - cx, Q.PIE[1] - cz), d = clamp(u) * L, w = Math.sin(clamp(u) * PI) * 60, x = cx + Q.BAJA[0] * d + Q.RIDGE[0] * w, z = cz + Q.BAJA[1] * d + Q.RIDGE[1] * w; return [x, z, dunAlturaSK(x, z, 'ladera')]; }
const DUN_CRESTA_SK = { Z: 2700, CARAVANA: [-2600, 2600], SOL: 'tarde' };
/* la cresta larga del sitio 'cresta' en x: [x, z, alto] (la caravana va por aquí, de −6000 a 6000) */
function dunCrestaSK(x) { const D = dunPrepSK(DUN_SITIOS_SK.cresta.dunas[0]), s = (x - D.x) * D.rx, dd = dunCrestaDSK(D, s), X = D.x + D.rx * s + D.mx * dd, Z = D.z + D.rz * s + D.mz * dd; return [X, Z, dunAlturaSK(X, Z, 'cresta')]; }
const DUN_LLANURA_SK = { CARAVANA: { z: 1900, x0: -2400, x1: 2400 }, HUNDE: [500, 3300], ALETA_DESDE: [-300, 9800], DUNA: [-400, 7600] };
/* las trayectorias de la aleta por defecto: [dt, x, z, k] desde o.aleta (t0) */
const DUN_ALETA_SK = {
  ladera: o => { const [ex, ez] = o.espada || DUN_LADERA_SK.ESPADA; return [[0, ex + 3000, ez + 2300, 0], [.9, ex + 2500, ez + 1900, 1], [3.4, ex + 1100, ez + 800, 1], [5.5, ex + 120, ez + 70, 1], [5.85, ex, ez, .3], [6.3, ex - 60, ez + 20, .25], [7.2, ex - 300, ez + 200, .9], [9.4, ex - 2400, ez + 1900, 1], [10.4, ex - 3200, ez + 2500, 0]]; },
  llanura: o => { const [ox, oz] = o.objetivo || [0, DUN_LLANURA_SK.CARAVANA.z + 500], [sx, sz] = DUN_LLANURA_SK.ALETA_DESDE; return [[0, sx, sz, 0], [.7, lerp(sx, ox, .08), lerp(sz, oz, .08), 1], [5.6, lerp(sx, ox, .86), lerp(sz, oz, .86), 1], [6.4, ox, oz, .15]]; },
  cresta: () => [[0, -5000, 4200, 0], [.8, -4300, 4000, 1], [6, 2000, 3800, 1], [7, 3000, 3900, 0]],
  campamento: () => [[0, -3000, 3600, 0], [.8, -2400, 3400, 1], [6, 2600, 3200, 1], [7, 3400, 3300, 0]],
  oasis: () => [[0, -3000, 3600, 0], [.8, -2400, 3400, 1], [6, 2600, 3200, 1], [7, 3400, 3300, 0]],
};

/* =====================================================================
   dunasSK(put_, t, o): EL MAR DE DUNAS
   ===================================================================== */
function dunMundoSK(put_, t, o, sk, hora) {
  const S = dunSitioSK(sk), P = DUN_HORA_SK[hora], L = dunSolDirSK(P, o), C = S.cerca; lightsBegin(); T0();
  /* el cielo y el sol; los telones de dunas (Varadero entre la capa media y la cercana); el suelo */
  if (hora === 'noche') { if (typeof campCieloSK === 'function') campCieloSK(t, o); else fill('rgb(6,8,20)'); } else dunCieloSK(t, hora);
  const sp = hora === 'noche' ? null : dunSolPxSK(L); dunSolDibSK(t, hora, sp);
  const vd = o.varadero === false ? null : o.varadero === true || o.varadero == null && sk === 'ladera' ? DUN_LADERA_SK.VARADERO : typeof o.varadero === 'object' ? o.varadero : null;
  dunTelonesSK(t, hora, o, () => dunVaraderoSK(hora, vd)); if (o.trasTelones) o.trasTelones();
  /* el suelo entero (el llano y las dunas, con su volumen), y en la lista lo que las dunas tapan */
  dunSueloSK(put_, sk, hora);
  /* ¿cuánto asoma el sol sobre las dunas? 0…1 (si lo tapa una duna, ni rayos ni destello de lente: cruzaban la ladera como una raya) */
  let solVe = 1; if (sp) { const B = DUN_REN_SK, r = H * .03; let n = 0; if (B.o) for (let q = 0; q < 9; q++) { const i = Math.round((sp[0] - SHX + (q % 3 - 1) * r) / B.px) + B.m, j = Math.round((sp[1] - SHY + ((q / 3 | 0) - 1) * r) / B.px) + B.m; if (i >= 0 && i < B.rw && j >= 0 && j < B.rh && B.o[j * B.rw + i] !== 0) n++; } solVe = 1 - n / 9; }
  /* el aire: viento, calima, destellos */
  const vk = o.viento ?? { dia: 1, amanecer: .35, tarde: .7, noche: .25 }[hora]; dunVientoSK(put_, t, sk, hora, vk);
  if (hora === 'dia' || hora === 'tarde') dunCalimaSK(put_, t, o.calima ?? (hora === 'dia' ? 1 : .35), P);
  dunDestellosSK(put_, t, sk, o.destellos ?? { dia: 1, tarde: .45, amanecer: .25, noche: 0 }[hora]);
  /* la aleta, el hundimiento y la ola; las sombras de quien esté */
  const K = dunAletaClavesSK(o, sk); dunSurcoSK(put_, t, K, sk, hora); dunHundeSK(put_, t, o.hundimiento, sk, hora); dunOlaSK(put_, t, o.ola, sk, hora);
  dunSombrasSK(put_, sk, hora, o.actores, o);
  /* el velo blanco del mediodía sobre el horizonte: va en la lista, lejos (las dunas de cerca lo tapan; antes cruzaba la ladera como una banda) */
  if (hora === 'dia') put_(11500, () => { const g = o.grado ?? 1, hy = decHorSK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const gr = ctx.createLinearGradient(0, 0, 0, Math.max(H * .2, hy + H * .05));
    gr.addColorStop(0, `rgba(255,250,236,${.1 * g})`); gr.addColorStop(.75, 'rgba(255,250,236,0)'); gr.addColorStop(.97, `rgba(255,246,226,${.25 * g})`); gr.addColorStop(1, 'rgba(255,246,226,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, Math.max(H * .2, hy + H * .05)); ctx.restore(); });
  /* el acabado de cada hora */
  const fin = decCierreSK(o, { tono: P.tono, vig: hora === 'noche' ? .8 : .55, antesLuz: () => { const g = o.grado ?? 1, hy = decHorSK();
    if (hora === 'dia') { tint([255, 226, 190], .1 * g, 'soft-light');
      if (sp) { const q = decU(sp); LGF(q[0], q[1], 900, '255,250,230', .35); } }
    if (hora === 'amanecer') { tint([255, 196, 206], .16 * g, 'soft-light'); tint([236, 226, 255], .06 * g); if (sp) { const q = decU(sp); LGT(q[0], q[1], 1400, '255,170,150', .45); LGF(q[0], q[1], 260, '255,220,190', .45); } }
    if (hora === 'tarde') { tint([255, 196, 120], .2 * g, 'soft-light'); if (sp) { const q = decU(sp); LGT(q[0], q[1], 1600, '255,170,80', .5); LGF(q[0], q[1], 320, '255,226,160', .55); if (solVe > 0) decRayosSolSK(t, sp, (o.rayos ?? .8) * solVe * clamp(1 - Math.abs(sp[0] / W - .5) * 1.4)); } }
    if (o.antesLuz) o.antesLuz(); } });
  /* la luz de quien esté en (x, z): la de la hora si le da el sol; en la cara en sombra (o a la sombra de otra duna), la de la sombra */
  const SH = dunSombraRejSK(sk, hora), G = dunRejillaSK(sk), sol = (x, z) => { if (hora === 'noche') return 1; const [gx, gz] = dunPendienteSK(x, z, sk), nl = 1 / Math.sqrt(gx * gx + 1 + gz * gz), lam = Math.max(0, (-gx * L[0] + L[1] - gz * L[2]) * nl);
    return clamp((lam - .12) / .3) * (1 - dunMuestraSK(G, SH, x, z) * .92); };
  const luz = (x, y, z) => { const k = sol(x, z); return k > .85 ? { ...P.luz } : { k: lerp(.5, P.luz.k, k), col: mixc(P.sombraLarga, P.luz.col, k).map(Math.round) }; };
  const alto = (x, z) => dunAlturaSK(x, z, sk);
  const D = { fin, luz, sitio: sk, hora, sol: sp, alSol: sol, alto, cerca: C, aleta: tt => dunAletaSK(K, tt ?? t, sk), olaAlto: (x, z, tt) => dunOlaAltoSK(o.ola, x, z, tt ?? t), sombras: lista => dunSombrasSK(put_, sk, hora, lista, o) };
  /* las opciones de skiSK / monstruoSK para alguien en (x, z): de pie en la arena (y), con la luz, el filo de luz y su sombra */
  D.opcSK = (x, z, ex = {}) => { const y = alto(x, z), Lz = D.luzSK ? D.luzSK(x, -y - 80, z) : undefined; return { y, luz: Lz, borde: { ...P.borde, a: P.borde.a * (.35 + .65 * sol(x, z)) }, sombraCol: P.sombraCol, sombraA: P.sombraA, ...(y > 4 ? { sombra: false } : {}), ...ex }; };
  if (sk === 'ladera') D.ladera = DUN_LADERA_SK; if (sk === 'cresta') D.cresta = dunCrestaSK; if (sk === 'llanura') D.llanura = DUN_LLANURA_SK;
  return D;
}
function dunasSK(put_, t, o = {}) { const sk = DUN_SITIOS_SK[o.sitio] ? o.sitio : 'ladera', D = dunMundoSK(put_, t, o, sk, dunHoraSK(o.hora || 'dia'));
  if (o.brilla != null) { const bx = o.brillaX ?? 0, bz = o.brillaZ ?? 1500, kb = dunBrillaSK(put_, t, o.brilla, bx, bz, sk), base = D.luz; D.brilla = tt => dunBrillaKSK(tt ?? t, o.brilla);
    D.luz = (x, y, z) => { const k = kb * clamp(1.3 - Math.hypot(x - bx, z - bz) / 320); return k > .1 ? { k: Math.min(1, k), col: [150, 255, 200] } : base(x, y, z); }; }
  return decConItemsSK(D, put_, t, o); }

/* =====================================================================
   SPRITES CON DOS LUCES (de noche y a la luz de un fuego): fn(x, y) → {c: albedo [r,g,b], nx, ny (la normal en el plano del sprite: x a la
   derecha, y hacia arriba), a (0…1: ocupa o no)}. Se pintan de una pasada tres lienzos: noche (luz de estrellas, azul), luzI y luzD (el
   fuego a la izquierda o a la derecha del objeto, cálido). En vivo: la noche y encima la luz con su alfa (lo que alumbra el fuego).
   ===================================================================== */
function dunDosLucesSK(w, h, cm, fn, o = {}) {
  const B = [0, 1, 2].map(() => setBufSK(w, h)), amb = o.amb || [64, 80, 128], fue = o.fuego || [255, 160, 90], dia = o.dia ? setBufSK(w, h) : null;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = fn(x, y); if (!q || !q.c) continue; const k = (y * w + x) * 4, n = [q.nx || 0, q.ny || 0], nz = Math.sqrt(Math.max(.05, 1 - n[0] * n[0] - n[1] * n[1])), a = q.a ?? 255, c = q.c;
    const nn = (.55 + .45 * n[1]) * (q.oc ?? 1); setPonSK(B[0], k, [c[0] * amb[0] / 255 * nn * 1.5, c[1] * amb[1] / 255 * nn * 1.5, c[2] * amb[2] / 255 * nn * 1.5], a);
    for (const [i, sx] of [[1, -1], [2, 1]]) { const lam = Math.max(0, n[0] * sx * .95 + n[1] * .1 + nz * .3) * (q.oc ?? 1), f = .12 + lam * 1.2; setPonSK(B[i], k, [Math.min(255, c[0] * fue[0] / 255 * f + c[0] * .08), Math.min(255, c[1] * fue[1] / 255 * f + c[1] * .06), Math.min(255, c[2] * fue[2] / 255 * f + c[2] * .1)], a); }
    if (q.brilla) setPonSK(B[0], k, q.brilla, a);
    if (dia) { const lam = Math.max(0, n[0] * .5 + n[1] * .4 + nz * .75), f = .45 + lam * .7; setPonSK(dia, k, [Math.min(255, c[0] * f * 1.1), Math.min(255, c[1] * f * 1.02), Math.min(255, c[2] * f * .92)], a); } }
  const S = c => decSprSK(c, cm, o.ax ?? .5); return { noche: S(setFinBufSK(B[0])), luzI: S(setFinBufSK(B[1])), luzD: S(setFinBufSK(B[2])), dia: dia ? S(setFinBufSK(dia)) : null, cm, w, h };
}
/* un objeto con dos luces en el mundo: k = lo que le da el fuego (0…1), lado = de dónde viene (−1 izquierda, 1 derecha) */
function dunDosLucesDibSK(P, x, y, z, k, lado, o = {}) { if (z - CAM.z < 12) return; decBillSK(P.noche, x, y, z, o); if (k > .02) decBillSK(lado < 0 ? P.luzI : P.luzD, x, y, z, { ...o, a: clamp(k) * (o.a ?? 1) }); }

/* =====================================================================
   EL CACTUS: tronco de costillas con sus púas, brazos en codo. Cada brazo es su propio lienzo (para el que cae).
   ===================================================================== */
function dunCactusPintaSK(sem, alto, brazos, cm = 2.6, o = {}) {
  const wpx = Math.round(150 / cm), hpx = Math.round((alto + 20) / cm), tw = Math.round(36 / cm * (o.grueso ?? 1)), cx = Math.round(wpx / 2), base = hpx - 1;
  const verde = [[22, 42, 34], [38, 68, 46], [60, 96, 58], [90, 126, 74], [128, 158, 100]];
  /* la columna (redondeada arriba), con costillas verticales; u = −1…1 a lo ancho */
  const col = (x, y, x0, y0, ancho, largo, horiz) => { const L = horiz ? x - x0 : y0 - y, Wd = ancho / 2, u = horiz ? (y - (y0)) / Wd : (x - x0) / Wd; if (L < 0 || L > largo + Wd || Math.abs(u) > 1) return null;
    if (L > largo) { const dd = Math.hypot(u, (L - largo) / Wd); if (dd > 1) return null; }
    const rib = Math.cos(u * 7.5), v = .5 + rib * .22 - Math.abs(u) * .22 + N2(x * .2, y * .2) * .05, c = dunRampaSK(verde, v, x, y), spine = rib > .92 && ((horiz ? x : y) % 3 === 0);
    return { c: spine ? [236, 226, 196] : c, nx: horiz ? 0 : u, ny: horiz ? -u * .8 : .2, oc: 1 }; };
  const arms = brazos.map(([lado, ya, sale, sube, gros = .7]) => ({ lado, ya: Math.round(ya / cm), sale: Math.round(sale / cm), sube: Math.round(sube / cm), aw: Math.round(tw * gros) }));
  const tronco = dunDosLucesSK(wpx, hpx, cm, (x, y) => { const q = col(x, y, cx, base, tw, base - Math.round(tw / 2) - 2, false); if (q) return q;
    for (let i = 0; i < arms.length; i++) { if (o.soloIzq && i === 0) continue; const r2 = dunBrazoPxSK(arms[i], x, y, cx, base, tw, col); if (r2) return r2; } return null; }, { dia: true, ax: .5 });
  const sueltos = arms.map(A => { const ww = A.sale + A.aw * 2 + 4, hh = A.sube + A.aw + 4, pz = { x: A.lado > 0 ? 1 : ww - 2, y: hh - A.aw / 2 - 2 };
    const S = dunDosLucesSK(ww, hh, cm, (x, y) => { const X = A.lado > 0 ? x - 1 : ww - 2 - x, Y = y; return dunBrazoPxSK({ ...A, lado: 1 }, X + cx + tw / 2, Y - (hh - A.aw / 2 - 2) + base - A.ya, cx, base, tw, col); }, { dia: true, ax: 0 });
    return { S, A, pivote: pz, ww, hh }; });
  return { tronco, brazos: sueltos, arms, cm, tw, alto, wpx, hpx };
}
/* un brazo: sale de lado a la altura ya, codo redondeado y sube (en píxeles del sprite del tronco) */
function dunBrazoPxSK(A, x, y, cx, base, tw, col) {
  const y0 = base - A.ya, xs = cx + A.lado * tw / 2, codoX = xs + A.lado * A.sale, aw = A.aw;
  const h1 = A.lado > 0 ? (x >= xs - 1 && x <= codoX) : (x <= xs + 1 && x >= codoX); if (h1 && Math.abs(y - y0) <= aw / 2) return col(x, y, A.lado > 0 ? xs - 1 : codoX, y0, aw, Math.abs(codoX - xs) + 1, true) || { c: [70, 110, 66], nx: 0, ny: (y0 - y) / aw };
  const q = col(x, y, codoX, y0 + aw / 2, aw, A.sube, false); if (q) return q;
  const dd = Math.hypot(x - codoX, y - y0) / (aw / 2); if (dd <= 1) return { c: [70, 110, 66], nx: (x - codoX) / aw, ny: -(y - y0) / aw * .5 }; return null;
}
/* =====================================================================
   LAS BOLAS DE LA CARAVANA (cántaros envueltos en barro, 170 cm), LAS TIENDAS Y LA HOGUERA
   ===================================================================== */
function dunBolaPintaSK(sem) {
  const cm = 3, R = 85, w = Math.round(R * 2 / cm) + 4, h = Math.round(R * 2 / cm) + 14, cx = w / 2, cy = h - R / cm - 2, r = mulberry32(sem), cuellos = [[-.35, .2], [.1, .32], [.42, .12]].map(([u, v]) => [cx + u * R / cm, cy - Math.sqrt(1 - u * u) * R / cm * .92 + v * 6]);
  const barro = [[86, 58, 40], [120, 84, 56], [150, 110, 76], [176, 136, 96], [204, 166, 120]], cuerda = [[90, 64, 40], [134, 98, 60], [170, 132, 84]], terra = [[120, 56, 36], [168, 86, 50], [206, 124, 74]];
  return dunDosLucesSK(w, h, cm, (x, y) => { const dx = (x - cx) / (R / cm), dy = (y - cy) / (R / cm), d = Math.hypot(dx, dy);
    if (d > 1) return null; const nz = Math.sqrt(1 - d * d);
    const grieta = Math.abs(N2(x * .25 + sem, y * .25)) < .03, banda = Math.abs(dy * .9 + dx * .35) < .07 || Math.abs(dx * .95 - dy * .25) < .065, nudo = Math.hypot(dx - .05, dy + .05) < .12;
    let c = dunRampaSK(barro, .55 + N2(x * .12, y * .12) * .2 - (grieta ? .35 : 0), x, y); if (banda || nudo) c = dunRampaSK(cuerda, .6 + Math.sin((x + y) * 1.6) * .3, x, y);
    if (!banda && !nudo && hsh(x * 3 + sem, y * 5) < .05) c = [214, 186, 120]; if (dy > .8) c = shc(c, -.25); return { c, nx: dx, ny: -dy, oc: .75 + .25 * nz }; }, { ax: .5 });
}
function dunTiendaPintaSK(sem, col1, col2) {
  const cm = 3, w = 60, h = 46, r = mulberry32(sem);
  return dunDosLucesSK(w, h, cm, (x, y) => { const u = (x - w / 2) / (w / 2), top = 4 + Math.abs(u) * 38 + (Math.abs(u) < .04 ? -1 : 0); if (y < top || y > h - 2 || Math.abs(u) > .98) return null;
    const puerta = Math.abs(u) < .22 - (h - 2 - y) * 0 && y > 18 + Math.abs(u) * 50; if (puerta) return { c: [26, 18, 20], nx: 0, ny: 0, oc: .4 };
    const raya = Math.floor((x + (y > 30 ? 1 : 0)) / 6) % 2 === 0, c = raya ? col1 : col2, plie = Math.sin(x * .9) * .08; return { c: shc(c, plie - (y > h - 5 ? .25 : 0)), nx: u > 0 ? .55 : -.55, ny: .5 }; }, { ax: .5 });
}
function dunHogueraPintaSK() {
  /* piedras en corro y troncos cruzados, vistos de 3/4 (lienzo 70 × 28, 2,6 cm) */
  const cm = 2.6, w = 70, h = 28, r = mulberry32(5501), piedras = Array.from({ length: 11 }, (_, i) => { const an = i / 11 * TAU; return [35 + Math.cos(an) * 28, 16 + Math.sin(an) * 8, 4 + r() * 2.5]; });
  return dunDosLucesSK(w, h, cm, (x, y) => { for (const [px, py, pr] of piedras) { const d = Math.hypot(x - px, (y - py) * 1.4); if (d < pr) return { c: dunRampaSK([[60, 56, 60], [100, 94, 96], [140, 132, 128]], .6 - (y - py) / pr * .4, x, y), nx: (x - px) / pr, ny: -(y - py) / pr, oc: .9 }; }
    for (const [ax, ay, bx, by] of [[18, 22, 52, 12], [20, 11, 54, 21], [30, 24, 40, 8]]) { const L = Math.hypot(bx - ax, by - ay), t = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (L * L), d = Math.abs((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / L; if (t > 0 && t < 1 && d < 2.2) return { c: t > .3 && t < .7 ? [40, 20, 16] : dunRampaSK([[60, 40, 30], [96, 66, 44], [130, 92, 60]], .5 - d * .2, x, y), nx: 0, ny: 1 - d / 2.2, brilla: t > .35 && t < .65 && d < 1 ? [255, 120 + 80 * hsh(x, y) | 0, 40] : null }; }
    const dc = Math.hypot((x - 35) / 22, (y - 16) / 6); if (dc < 1) return { c: dunRampaSK([[30, 24, 26], [50, 40, 40], [80, 60, 50]], .3 + N2(x * .4, y * .4) * .3, x, y), nx: 0, ny: 1, brilla: hsh(x * 3, y) < .1 ? [255, 110, 40] : null }; return null; }, { ax: .5 });
}
/* =====================================================================
   EL CIELO DEL DESIERTO DE NOCHE: enorme, con la vía láctea (un arco con su núcleo cálido junto al horizonte y las calles de polvo oscuro),
   miles de estrellas de colores, alguna con cruz, el resplandor del horizonte y estrellas fugaces. Lienzo 640 × 400, horizonte en la fila 360.
   ===================================================================== */
function campCieloPintaSK() {
  if (DUN_SK.cieloN) return DUN_SK.cieloN; const w = 640, h = 400, hr = 360, r = mulberry32(6601), R = [[2, 3, 10], [4, 6, 16], [6, 10, 24], [10, 16, 34], [16, 24, 46], [26, 36, 62], [40, 52, 82]];
  const via = (x, y) => { const yc = hr - 30 - Math.pow(x / w, .9) * 330 + Math.sin(x * .008) * 20, d = (y - yc) * .8; return d; };
  const c = decPixSK(w, h, (x, y) => { const u = clamp(y / hr), d = via(x, y), core = Math.exp(-(((x - 150) / 140) ** 2) - (((y - 280) / 90) ** 2));
    let v = Math.pow(u, 2.2) * .85 + N2(x * .02, y * .03) * .02; const b = Math.exp(-((d / (46 + core * 30)) ** 2)) * (.55 + .45 * FBM(x * .018, y * .022, 4) * 1.6), polvo = clamp(FBM(x * .03 + 4, y * .03, 4) * 2.2 - .05) * Math.exp(-(((d - 6 + N2(x * .02, 2) * 18) / 16) ** 2));
    let col = dunRampaSK(R, v, x, y); const lum = clamp(b - polvo * .9); if (lum > .03) col = mixc(col, mixc([120, 130, 180], [236, 206, 170], core), clamp(lum * (.55 + core * .5)));
    if (y > hr - 30) col = mixc(col, [40, 54, 84], clamp((y - hr + 30) / 34) * .7); return col; }), g = c.getContext('2d');
  /* las estrellas: muchas en la banda, más pequeñas */
  for (let i = 0; i < 5200; i++) { const x = r() * w, y = r() * hr, d = via(x, y), enBanda = Math.exp(-((d / 50) ** 2)); if (r() > .22 + enBanda * .78) continue; const b = Math.pow(r(), 2.4), tipo = r();
    const cc = tipo > .97 ? [255, 170, 120] : tipo > .9 ? [255, 230, 170] : tipo > .55 ? [210, 224, 255] : [240, 244, 255]; g.fillStyle = cssc(cc, (.18 + b * .82) * (1 - clamp((y - hr + 40) / 50) * .7)); g.fillRect(x | 0, y | 0, 1, 1); }
  /* las grandes, con cruz */
  const grandes = []; for (let i = 0; i < 16; i++) { const x = 10 + r() * (w - 20), y = 8 + Math.pow(r(), 1.3) * (hr - 80), cc = r() > .7 ? [255, 226, 180] : [214, 230, 255]; grandes.push([x | 0, y | 0]); g.fillStyle = cssc(cc); g.fillRect(x | 0, y | 0, 1, 1); g.fillStyle = cssc(cc, .45); g.fillRect((x | 0) - 1, y | 0, 3, 1); g.fillRect(x | 0, (y | 0) - 1, 1, 3); if (r() > .5) { g.fillStyle = cssc(cc, .18); g.fillRect((x | 0) - 2, y | 0, 5, 1); g.fillRect(x | 0, (y | 0) - 2, 1, 5); } }
  return (DUN_SK.cieloN = { c, w, h, hr, grandes });
}
function campCieloSK(t, o = {}) {
  const C = campCieloPintaSK(), hy = decHorSK(), sh = H * 1.55, top = hy - sh * (C.hr / C.h), sw = sh * C.w / C.h, par = clamp(-CAM.x * .002 * U, -(sw - W) / 2, (sw - W) / 2), x0 = (W - sw) / 2 + par;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; if (top > 0) { ctx.fillStyle = 'rgb(2,3,10)'; ctx.fillRect(0, 0, W, top + 2); } ctx.drawImage(C.c, x0, top, sw, sh);
  /* centelleo: las grandes laten y alguna pequeña parpadea */
  const k = sh / C.h, p = Math.max(1, Math.round(k)); C.grandes.forEach(([x, y], i) => { const tw = .5 + .5 * Math.sin(t * (1.7 + hsh(i, 1) * 2.5) + i * 3); ctx.fillStyle = `rgba(255,250,240,${.55 * tw})`; ctx.fillRect(Math.round(x0 + (x + .5) * k - p / 2), Math.round(top + (y + .5) * k - p / 2), p, p); });
  for (let i = 0; i < 40; i++) { const x = hsh(i, 61) * C.w, y = hsh(i, 62) * C.hr * .9, tw = Math.sin(t * (3 + hsh(i, 63) * 4) + i); if (tw < .6) continue; ctx.fillStyle = `rgba(230,236,255,${(tw - .6) * 1.6})`; ctx.fillRect(Math.round(x0 + x * k), Math.round(top + y * k), p, p); }
  /* estrellas fugaces: cada ~6 s, alguna (o las de o.fugaces: [t, …]) */
  const fug = o.fugaces === false ? [] : Array.isArray(o.fugaces) ? o.fugaces : (() => { const L = [], n = Math.floor(t / 6.3); for (let j = n - 1; j <= n; j++) if (hsh(j, 71) < .55) L.push(j * 6.3 + hsh(j, 72) * 4); return L; })();
  fug.forEach((tf, j) => { const a = t - tf, dur = .7; if (a < 0 || a > dur) return; const sx = hsh(Math.round(tf * 10), 73) * C.w, sy = 30 + hsh(Math.round(tf * 10), 74) * 140, dx = 1, dy = .45, L = 70, u = a / dur, hx = sx + dx * L * u * 1.6, hy2 = sy + dy * L * u * 1.6, al = Math.sin(u * PI);
    for (let q = 0; q < 26; q++) { const f = q / 26, X = hx - dx * f * 34, Y = hy2 - dy * f * 34; ctx.fillStyle = `rgba(240,246,255,${al * (1 - f) * .9})`; ctx.fillRect(Math.round(x0 + X * k), Math.round(top + Y * k), p, p); } });
  ctx.restore(); T0();
}

/* =====================================================================
   campamentoSK(put_, t, o): LA NOCHE EN EL DESIERTO. Una hondonada entre dunas, el cielo enorme, la hoguera, las bolas de la caravana en
   corro detrás del fuego, tres tiendas pequeñas y cactus (el de entrenar, delante a la izquierda).
   Planta (cm): suelo y 0; la hoguera en CAMP_SK.FUEGO (0, 1400). El cactus de entrenar en CAMP_SK.CACTUS (−560, 1250): 260 de alto, tronco
   de 36 de ancho; su brazo derecho sale a 120 de alto (CAMP_SK.RAMA = [x, y, z] del corte) y o.rama (t0) se lo corta: un instante quieto,
   resbala y cae a la arena hacia +x. o.puas (t0 | {t, dir}): el cactus devuelve las púas (salen hacia dir: −1 izquierda, por defecto).
   Las bolas en corro (radio 900 alrededor de (0, 1600), por detrás del fuego); o.bolas: false las quita (si K1 pone las suyas).
   Las tiendas en CAMP_SK.TIENDAS. Sitio para entrenar: x −1100…−200, z 900…1500 (SKI frente al cactus en (−760, 1250)).
   o: { rama, puas, fuego (0…1, 1), bolas, fugaces (false | [t…]), viento, actores, items, post, tono }
   D: fuego(t) → brillo 0…1, rama(t) → {x, y, z, rot} del brazo que cae (o null), cactus, opcSK(x, z) con la luz del fuego y el filo.
   ===================================================================== */
const CAMP_SK = { FUEGO: [0, 1400], CACTUS: [-560, 1250], RAMA: null, ENTRENA: [-760, 1250], BOLAS_C: [0, 1650, 980], TIENDAS: [[-820, 2500, 0], [560, 2620, 1], [1350, 2150, 2]],
  CACTOS: [[1500, 3100, 1, 1.25], [-1700, 3300, 2, 1.5], [2500, 1700, 3, .95], [-2700, 1500, 1, 1.1], [600, 4300, 2, 1.7], [-3200, 4100, 3, 1.9], [3300, 3800, 1, 1.6]] };
function campPintaSK() {
  if (DUN_SK.camp) return DUN_SK.camp;
  const cactus = dunCactusPintaSK(7701, 260, [[1, 120, 34, 72, .72], [-1, 160, 26, 52, .6]]), otros = [dunCactusPintaSK(7702, 300, [[1, 140, 40, 90], [-1, 110, 30, 70]], 3.5), dunCactusPintaSK(7703, 240, [[-1, 100, 30, 80]], 3.5), dunCactusPintaSK(7704, 200, [], 3.5)];
  const bolas = [0, 1, 2].map(i => dunBolaPintaSK(7801 + i)), tiendas = [[[214, 196, 160], [170, 72, 60]], [[200, 186, 150], [60, 120, 130]], [[220, 200, 164], [190, 140, 50]]].map(([a, b], i) => dunTiendaPintaSK(7901 + i, a, b)), hoguera = dunHogueraPintaSK();
  const A = cactus.arms[0]; CAMP_SK.RAMA = [CAMP_SK.CACTUS[0] + cactus.tw / 2 * cactus.cm, -A.ya * cactus.cm, CAMP_SK.CACTUS[1] - 2];
  return (DUN_SK.camp = { cactus, otros, bolas, tiendas, hoguera });
}
/* el brillo del fuego en t (sin estado): dos ruidos y un chisporroteo */
const campFuegoKSK = (t, k = 1) => k * (.82 + .1 * Math.sin(t * 11.3) * Math.sin(t * 4.1 + 1) + .08 * N2(t * 6, 3));
/* el brazo que cae: {x, y (alto del pivote, cm hacia arriba), z, rot} o null si sigue en su sitio */
function campRamaSK(t, t0) {
  if (t0 == null || t < t0) return null; const a = t - t0, [rx, ry, rz] = CAMP_SK.RAMA, alto = -ry;
  if (a < .32) return { x: rx, y: alto, z: rz, rot: 0, corte: clamp(a / .1) };
  if (a < .42) { const u = (a - .32) / .1; return { x: rx + u * 3, y: alto - u * 4, z: rz, rot: u * .06, corte: 1 }; }
  const b = a - .42, tc = Math.sqrt((alto - 4) * 2 / 980) * 1.1; if (b < tc) { const u = b / tc; return { x: rx + 3 + u * 40, y: Math.max(8, alto - 4 - 490 * b * b), z: rz - u * 10, rot: .06 + u * u * 1.45, corte: 1 }; }
  const c = b - tc, bote = c < .25 ? Math.sin(c / .25 * PI) * 10 : 0; return { x: rx + 43 + Math.min(c, .3) * 30, y: 8 + bote, z: rz - 10, rot: 1.51 + (c < .25 ? Math.sin(c / .25 * PI) * .12 : 0), corte: 1 };
}
function campamentoSK(put_, t, o = {}) {
  const Pt = campPintaSK(), Q = CAMP_SK, [fx, fz] = Q.FUEGO, fk = clamp(o.fuego ?? 1), fl = campFuegoKSK(t, fk);
  const D = dunMundoSK(put_, t, { viento: .25, destellos: 0, ...o, items: undefined }, 'campamento', 'noche');
  const luzF = (x, z) => fl * .8 * clamp(1.1 - Math.hypot(x - fx, (z - fz) * 1.2) / 1500), lado = x => x < fx ? 1 : -1;
  /* el suelo alrededor del fuego: el charco de luz y el corro ennegrecido */
  put_(fz + 400, () => { decCharcoSK(fx, 0, fz, 1500, [255, 140, 60], .42 * fl); decCharcoSK(fx, 0, fz, 520, [255, 190, 110], .38 * fl); sombraContacto(fx - 90, fx + 90, fz - 26, fz + 26, { r: 30, a: .55, col: [10, 6, 8], round: true }); });
  /* la hoguera: piedras y troncos, el fuego en píxeles, chispas y un hilo de humo */
  put_(fz, () => { dunDosLucesDibSK(Pt.hoguera, fx, 0, fz + 4, Math.min(1, fl * 1.2), 1); if (fk > .01) { decFuegoSK(t, fx, -14, fz, 72 * (.7 + .3 * fk), 120 * fk * (.92 + .08 * Math.sin(t * 9)), { k: fk, r: 900, seed: 3 }); decFuegoSK(t + .37, fx + 14, -10, fz - 3, 40, 70 * fk, { k: fk * .5, r: 300, seed: 7, luz: false }); } });
  if (fk > .01) { put_(fz - 2, () => decChispasSK(t, fx, -60, fz, { n: 16, h: 380, wx: 50, seed: 2 })); put_(fz + 1, () => decHumoSK(t, fx + 10, -150, fz + 1, { col: [40, 36, 48], a: .3, n: 9, per: 5, h: 900, r0: 18, r: 140, wx: 260, seed: 9 })); }
  /* las bolas en corro, detrás del fuego */
  if (o.bolas !== false) { const [bx, bz, br] = Q.BOLAS_C; for (let i = 0; i < 7; i++) { const an = PI * (.08 + i / 6 * .84), x = bx - Math.cos(an) * br, z = bz + Math.sin(an) * br * .75, k = luzF(x, z);
    put_(z, () => { sombraContacto(x - 75, x + 75, z - 20, z + 20, { r: 30, a: .5, col: [6, 6, 14], round: true }); dunDosLucesDibSK(Pt.bolas[i % 3], x, 3, z, k * 1.1, lado(x), { sx: i % 2 ? -1 : 1 }); }); } }
  /* las tiendas: una con luz dentro */
  Q.TIENDAS.forEach(([x, z, i]) => put_(z, () => { sombraContacto(x - 80, x + 80, z - 30, z + 30, { r: 26, a: .5, col: [6, 6, 14] }); dunDosLucesDibSK(Pt.tiendas[i], x, 0, z, luzF(x, z) * 1.1, lado(x));
    if (i === 1) { const p = PJ(x, -40, z - 2), s = PS(z); LGT(p[0], p[1], 120 * s, '255,190,110', .5 * (.9 + .1 * Math.sin(t * 7))); ctx.fillStyle = `rgba(255,190,110,${.55 + .1 * Math.sin(t * 7)})`; ctx.fillRect(p[0] - 10 * s, p[1] - 14 * s, 20 * s, 30 * s); } }));
  /* los cactus de fondo y el de entrenar (con su brazo, que cae con o.rama) */
  Q.CACTOS.forEach(([x, z, i, k]) => put_(z, () => { const P = Pt.otros[i % 3]; sombraContacto(x - 30 * k, x + 30 * k, z - 12, z + 12, { r: 18, a: .4, col: [6, 6, 14], round: true }); dunDosLucesDibSK(P.tronco, x, 2, z, luzF(x, z), lado(x), { k }); }));
  const [cx, cz] = Q.CACTUS, R_ = campRamaSK(t, o.rama), kc = luzF(cx, cz) * .75;
  put_(cz, () => { const C = Pt.cactus; sombraContacto(cx - 26, cx + 26, cz - 10, cz + 10, { r: 16, a: .55, col: [6, 6, 14], round: true });
    if (!R_) dunDosLucesDibSK(C.tronco, cx, 2, cz, kc, lado(cx));
    else { /* sin el brazo derecho: el tronco limpio (un lienzo sin brazos) y el brazo suelto */
      if (!C.sinBrazo) C.sinBrazo = dunCactusPintaSK(7701, 260, [[1, 120, 34, 72, .72], [-1, 160, 26, 52, .6]], 2.6, { soloIzq: true });
      dunDosLucesDibSK(C.sinBrazo.tronco, cx, 2, cz, kc, lado(cx));
      /* la herida del corte: un óvalo verde claro en el costado */ const p = PJ(Q.RAMA[0], Q.RAMA[1], cz - 3), s = PS(cz), A = C.arms[0]; ctx.fillStyle = 'rgb(190,214,140)'; ctx.fillRect(p[0] - 1.5 * s, p[1] - A.aw * C.cm / 2 * s, 3 * s, A.aw * C.cm * s); if (R_.corte < 1) { ctx.fillStyle = `rgba(255,255,230,${1 - R_.corte})`; ctx.fillRect(p[0] - 4 * s, p[1] - A.aw * C.cm * s, 8 * s, A.aw * C.cm * 2 * s); } } });
  if (R_) put_(R_.z - 1, () => { const B = Pt.cactus.brazos[0], S = B.S, s = PS(R_.z), cm = S.cm, p = PJ(R_.x, -R_.y, R_.z); if (R_.z - CAM.z < 12) return; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(p[0], p[1]); ctx.rotate(R_.rot);
    const dx = -B.pivote.x * cm * s, dy = -B.pivote.y * cm * s, ww = B.ww * cm * s, hh = B.hh * cm * s; ctx.drawImage(S.noche.c, dx, dy, ww, hh); if (kc > .02) { ctx.globalAlpha = clamp(kc); ctx.drawImage((lado(cx) < 0 ? S.luzI : S.luzD).c, dx, dy, ww, hh); } ctx.restore();
    if (R_.y < 12) sombraContacto(R_.x - 10, R_.x + 70, R_.z - 10, R_.z + 10, { r: 14, a: .45, col: [6, 6, 14] }); });
  /* las púas que devuelve el cactus */
  for (const pu of [].concat(o.puas ?? [])) { const tp = typeof pu === 'number' ? pu : pu.t, dir = (typeof pu === 'object' && pu.dir) || -1, a = t - tp; if (a < 0 || a > 1.2) continue;
    put_(cz - 20, () => { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 34; i++) { const h = q => hsh(i, q + tp), v = 380 + h(1) * 420, an = (h(2) - .5) * 1.2, y0 = -40 - h(3) * 200, tt = Math.min(a, .5), X = cx + dir * (14 + v * Math.cos(an) * tt), Y = Math.min(-2, y0 + v * Math.sin(an) * tt + 490 * tt * tt), Z = cz - 6 + (h(4) - .5) * 40;
      const p = PJ(X, Y, Z), q = PJ(X - dir * 9 * Math.cos(an), Y - 9 * Math.sin(an), Z), s = PS(Z); ctx.strokeStyle = `rgba(236,226,196,${clamp(1.3 - a)})`; ctx.lineWidth = Math.max(.6 / U, 1.2 * s); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); } ctx.restore(); }); }
  /* luciérnagas no: polillas alrededor del fuego */
  put_(fz - 30, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const an = t * (1.2 + hsh(i, 5)) + i * 2, r = 60 + hsh(i, 6) * 60, p = PJ(fx + Math.cos(an) * r, -170 - Math.sin(an * 1.7) * 40, fz + Math.sin(an) * r * .5), s = PS(fz); ctx.fillStyle = `rgba(255,220,170,${.6 * fl})`; ctx.fillRect(p[0], p[1], Math.max(1 / U, 2 * s), Math.max(1 / U, 1.4 * s)); } ctx.restore(); });
  /* el fuego alumbra el aire: la luz grande, con su latido */
  { const p = PJ(fx, -60, fz), s = PS(fz); LGT(p[0], p[1], 1700 * s, '255,130,50', .5 * fl); LGT(p[0], p[1], 520 * s, '255,190,110', .45 * fl); }
  /* la luz de cada uno: la noche azul o el fuego si está cerca, y el filo del lado del fuego */
  const base = D.luz; D.luz = (x, y, z) => { const k = luzF(x, z); return k > .14 ? { k: Math.min(1, k * 1.1), col: [255, 150, 70] } : base(x, y, z); }; D.luzSK = undefined;
  D.fuego = tt => campFuegoKSK(tt ?? t, fk); D.rama = tt => campRamaSK(tt ?? t, o.rama); D.cactus = { x: cx, z: cz, alto: 260, rama: Q.RAMA }; D.campamento = Q;
  const op = D.opcSK; D.opcSK = (x, z, ex = {}) => { const q = op(x, z, ex), k = luzF(x, z); return { ...q, borde: k > .1 ? { col: [255, 170, 80], a: Math.min(.9, k), lado: x < fx ? 'der' : 'izq' } : q.borde, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   EL BRILLO DE LA ARENA (el siguiente salto): o.brilla (t0) en cualquier sitio de dunas; o.brillaX / o.brillaZ (por defecto, en el oasis
   OASIS_SK.BRILLA; en los demás, (0, 1500)). La arena se enciende en verde agua desde el centro: un charco de luz, anillos que se abren como
   en el agua, los granos que chispean y motas que suben. Radio o.brillaR (180). Devuelve el brillo 0…1 en t (para la luz de quien esté).
   ===================================================================== */
function dunBrillaKSK(t, t0) { return t0 == null || t < t0 ? 0 : sm(clamp((t - t0) / 1.2)); }
function dunBrillaSK(put_, t, t0, bx, bz, sk, R0 = 180) {
  const kb = dunBrillaKSK(t, t0); if (kb <= 0) return 0; const a = t - t0, R = R0 * (.3 + .7 * kb), y0 = -dunAlturaSK(bx, bz, sk);
  put_(bz + R + 20, () => { const s = PS(bz), c = PJ(bx, y0, bz); ctx.save(); ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], R * s * 1.7); g.addColorStop(0, `rgba(170,255,210,${.75 * kb})`); g.addColorStop(.45, `rgba(120,240,200,${.35 * kb})`); g.addColorStop(1, 'rgba(120,240,200,0)');
    ctx.translate(c[0], c[1]); ctx.scale(1, .32); ctx.translate(-c[0], -c[1]); ctx.fillStyle = g; ctx.fillRect(c[0] - R * s * 1.7, c[1] - R * s * 1.7, R * s * 3.4, R * s * 3.4); ctx.restore();
    /* los anillos que se abren, como en el agua */
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const u = ((a * .8 + i / 3) % 1), rr = R * (.2 + u * 1.1), P = poly3(Array.from({ length: 36 }, (_, j) => { const an = j / 36 * TAU; return [bx + Math.cos(an) * rr, y0 - .5, bz + Math.sin(an) * rr * .9]; }));
      if (P) { ctx.strokeStyle = `rgba(170,255,220,${.5 * kb * (1 - u)})`; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.stroke(P); } }
    /* los granos que chispean */
    for (let i = 0; i < 90; i++) { const h = q => hsh(i, q + 300), an = h(1) * TAU, rr = R * Math.sqrt(h(2)) * 1.1, tw = Math.sin(t * (4 + h(3) * 6) + h(4) * 30); if (tw < .3) continue; const p = PJ(bx + Math.cos(an) * rr, y0 - .5, bz + Math.sin(an) * rr * .9), r = Math.max(1 / U, 2.2 * s);
      ctx.fillStyle = `rgba(200,255,230,${kb * (tw - .3)})`; ctx.fillRect(p[0] - r / 2, p[1] - r / 2, r, r); }
    ctx.restore(); LGT(c[0], c[1], R * 3.2 * s, '150,255,200', .6 * kb); });
  put_(bz - R - 10, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 34; i++) { const per = 1.2 + hsh(i, 1), u = ((t + hsh(i, 2) * per) % per) / per, an = hsh(i, 3) * TAU, rr = R * .9 * Math.sqrt(hsh(i, 4)), p = PJ(bx + Math.cos(an) * rr, y0 - u * 190, bz + Math.sin(an) * rr * .8), sz = Math.max(1 / U, 2.4 * PS(bz));
    ctx.fillStyle = `rgba(170,255,210,${kb * (1 - u)})`; ctx.fillRect(p[0], p[1], sz, sz); } ctx.restore(); });
  return kb;
}

/* =====================================================================
   oasisSK(put_, t, o): EL OASIS DE LA GOTA AL ATARDECER (sitio 'oasis', hora 'tarde', el sol bajo de frente y algo a la derecha).
   Planta (cm): la charca en OASIS_SK.AGUA = [x, z, rx, rz] (250, 2700, 820, 360), agua quieta que refleja el cielo y el sol (un camino de
   destellos) y las palmeras de la orilla de atrás; palmeras a contraluz con las copas que se mecen, juncos, matas, rocas y la piedra de
   enderezar en OASIS_SK.PIEDRA = [x, z, alto] (−620, 1500, 62): la cara de arriba, plana, a y = −62 (SKI de rodillas en OASIS_SK.SKI).
   o: { brilla (t0), brillaX, brillaZ (por defecto OASIS_SK.BRILLA), viento (las copas, 1), espejo (false: sin reflejo), actores, items, post, tono }
   D: agua (la charca), piedra, palmas, brilla(t) → 0…1, opcSK(x, z) (de pie en la arena, con la luz del brillo si lo hay).
   ===================================================================== */
const OASIS_SK = { AGUA: [250, 2650, 860, 470], PIEDRA: [-620, 1500, 62], SKI: [-700, 1440], CRUZ: [-500, 1420], BRILLA: [-420, 1380],
  PALMAS: [[-480, 3080, 640, -.1, 0], [720, 3170, 560, .16, 1], [1180, 2980, 720, .24, 2], [-1000, 2640, 500, -.2, 1], [1760, 3480, 600, .1, 0], [-1560, 3420, 690, -.05, 2], [2350, 2600, 540, .2, 1], [-2300, 2300, 470, -.24, 0]],
  ROCAS: [[-260, 2270, 58, 0], [1040, 2400, 44, 1], [-1150, 2120, 36, 2], [1620, 2050, 70, 0], [-1900, 1600, 50, 1], [300, 1650, 26, 2]] };
/* la orilla: el contorno de la charca en el plano (irregular) */
const oasOrillaSK = (k = 1) => Array.from({ length: 44 }, (_, i) => { const an = i / 44 * TAU, [x, z, rx, rz] = OASIS_SK.AGUA, r = k * (1 + .1 * Math.sin(3 * an + 1) + .06 * Math.sin(5 * an + 2) + .04 * Math.sin(9 * an)); return [x + Math.cos(an) * rx * r, z + Math.sin(an) * rz * r]; });
/* la palmera: el tronco (curvo, de escamas, con el filo de oro del lado del sol) y la copa aparte (que se mece) */
function oasTroncoPintaSK(alto, lean, sem) {
  const cm = 4, hp = Math.round(alto / cm), off = Math.abs(lean) * hp, wp = Math.round(off + 18), c0 = lean >= 0 ? 9 : wp - 9;
  const osc = [[30, 20, 26], [52, 34, 34], [78, 52, 44], [104, 72, 52]], oro = [[200, 120, 60], [255, 180, 96], [255, 220, 150]];
  const c = decPixSK(wp, hp, (x, y) => { const u = 1 - y / hp, cx = c0 + lean * hp * u * u * Math.sign(1), hw = (4.6 - 1.6 * u) * (1 + .12 * Math.sin(u * 40 + sem)), d = (x - cx) / hw; if (Math.abs(d) > 1) return null;
    const ring = ((y + d * d * 3 + sem * 3) % 4) < 1.1, esc = ((y + (x % 2) * 2) % 4) === 0, v = .55 + d * .25 - (ring ? .3 : 0) + (esc ? .1 : 0) + N2(x * .5, y * .3) * .08;
    let col = dunRampaSK(osc, v, x, y); if (d > .45) col = mixc(col, dunRampaSK(oro, (d - .45) * 1.6 + (ring ? -.3 : 0), x, y), clamp((d - .45) / .45) * .9); return col; });
  return { c, g: c.getContext('2d'), box: [-c0 * cm, -hp * cm, (wp - c0) * cm, 0], top: [lean * alto, -alto] };
}
function oasCopaPintaSK(sem, R = 360) {
  const cm = 4, w = Math.round(R * 2.3 / cm), h = Math.round(R * 1.7 / cm), cx = w / 2, cy = h * .36, r = mulberry32(sem), c = mk(w, h), g = c.getContext('2d'), n = 13, frondas = [];
  for (let i = 0; i < n; i++) { const an = i / n * TAU + r() * .3, L = R / cm * (.75 + r() * .3), dx = Math.cos(an), dz = Math.sin(an), sube = .35 + r() * .25, cae = .9 + r() * .5;
    frondas.push({ an, pts: Array.from({ length: 22 }, (_, j) => { const s = j / 21; return [cx + dx * L * s, cy - dz * L * s * .28 - L * sube * s + L * cae * s * s * (.6 + .4 * Math.abs(dx))]; }), dz, L }); }
  frondas.sort((a, b) => b.dz - a.dz);   /* las de atrás primero */
  const pinta = (col, ox, oy, lw) => { g.strokeStyle = col; g.lineCap = 'round'; for (const F of frondas) { g.lineWidth = lw * 1.4; g.beginPath(); F.pts.forEach(([x, y], j) => j ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy)); g.stroke(); g.lineWidth = lw;
    for (let j = 2; j < 21; j++) { const [x, y] = F.pts[j], [x2, y2] = F.pts[j + 1], tx = x2 - x, ty = y2 - y, tl = Math.hypot(tx, ty) || 1, s = j / 21, l = F.L * .26 * Math.sqrt(Math.sin(s * PI)) * (1 - s * .3);
      for (const sd of [-1, 1]) { const nx = -ty / tl * sd, ny = tx / tl * sd, ex = x + (nx * .7 + tx / tl * -.3) * l, ey = y + (ny * .7 + .55) * l; g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(ex + ox, ey + oy); g.stroke(); } } } };
  pinta('rgb(255,184,96)', 1, -1, 1.1); pinta('rgb(24,30,24)', 0, 0, 1.1);
  /* algunas hojas de un verde más claro y los racimos de dátiles */
  g.globalAlpha = .45; pinta('rgb(54,62,38)', 0, .5, .6); g.globalAlpha = 1;
  for (let k = 0; k < 3; k++) { const bx = cx + (k - 1) * 7, by = cy + 5 + (k % 2) * 3; for (let j = 0; j < 9; j++) { g.fillStyle = j % 3 ? 'rgb(150,70,36)' : 'rgb(230,140,60)'; g.fillRect(Math.round(bx + (j % 3) - 1), Math.round(by + Math.floor(j / 3)), 1, 1); } }
  g.fillStyle = 'rgb(60,40,34)'; g.fillRect(Math.round(cx) - 3, Math.round(cy) - 2, 6, 5);
  return { c, g, box: [-cx * cm, -cy * cm, (w - cx) * cm, (h - cy) * cm] };
}
/* una roca (o la piedra de enderezar, plana arriba) a contraluz: oscura, con el filo de oro arriba a la derecha */
function oasRocaPintaSK(alto, sem, plana = false) {
  const cm = 2.5, w = Math.round(alto * 2.4 / cm), h = Math.round(alto / cm) + 2, r = mulberry32(sem), cx = w / 2, R = w / 2 - 1;
  const osc = [[34, 24, 34], [58, 40, 48], [88, 60, 58], [124, 88, 70], [168, 118, 80]], oro = [[220, 140, 70], [255, 190, 110], [255, 226, 160]];
  const c = decPixSK(w, h, (x, y) => { const dx = (x - cx) / R, an = Math.atan2(-(h - 1 - y), dx), rr = .82 + .12 * Math.sin(an * 3 + sem) + .06 * Math.sin(an * 7 + sem * 2), dy = (h - 1 - y) / (h - 1);
    if (Math.hypot(dx, dy) > rr) return null; if (plana && dy > .62) return null; const nx = dx / rr, ny = dy / rr, top = plana && dy > .54;
    let v = .3 + nx * .22 + ny * .2 + N2(x * .3 + sem, y * .3) * .14 + (hsh(x, y + sem) - .5) * .06; if (top) v = .62 + N2(x * .4, y) * .06; const grieta = Math.abs(N2(x * .12 + sem, y * .2)) < .025;
    let col = dunRampaSK(osc, v - (grieta ? .25 : 0), x, y); const filo = clamp((nx * .7 + ny * .6 - .5) * 2.4) * (top ? .5 : 1); if (filo > 0) col = mixc(col, dunRampaSK(oro, filo, x, y), filo * .85); if (top && dy > .59) col = mixc(col, oro[1], .6); return col; });
  return decSprSK(c, cm, .5);
}
/* una mata de hierba o los juncos de la orilla (contraluz: oscuros con las puntas de oro) */
function oasMataPintaSK(sem, alto = 50, n = 14, ancho = 60) {
  const cm = 2, w = Math.round(ancho / cm) + 6, h = Math.round(alto / cm) + 2, r = mulberry32(sem), c = mk(w, h), g = c.getContext('2d');
  for (let i = 0; i < n; i++) { const x0 = w / 2 + (r() - .5) * ancho / cm * .5, L = h * (.5 + r() * .5), dx = (r() - .5) * w * .6, col = r() > .5 ? 'rgb(44,56,34)' : 'rgb(64,72,40)';
    g.strokeStyle = col; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, h); g.quadraticCurveTo(x0 + dx * .3, h - L * .6, x0 + dx, h - L); g.stroke(); g.fillStyle = 'rgb(255,196,110)'; g.fillRect(Math.round(x0 + dx), Math.round(h - L), 1, 1); }
  return decSprSK(c, cm, .5);
}
function oasPintaSK() {
  if (DUN_SK.oasis) return DUN_SK.oasis; const Q = OASIS_SK;
  const troncos = Q.PALMAS.map(([x, z, h, lean], i) => oasTroncoPintaSK(h, lean, i + 1)), copas = [0, 1, 2].map(i => oasCopaPintaSK(8101 + i, 330 + i * 30));
  const rocas = [0, 1, 2].map(i => oasRocaPintaSK(60, 8201 + i)), piedra = oasRocaPintaSK(Q.PIEDRA[2] / .62, 8211, true), matas = [0, 1, 2].map(i => oasMataPintaSK(8301 + i, 40 + i * 14)), juncos = oasMataPintaSK(8311, 110, 22, 50);
  /* las matas y los juncos: en la orilla y alrededor (posiciones fijas) */
  const r = mulberry32(8401), orilla = oasOrillaSK(1.04), plantas = [];
  orilla.forEach(([x, z], i) => { if (r() < .55) plantas.push([x + (r() - .5) * 40, z + (r() - .5) * 20, r() < .6 ? 'junco' : 'mata', r()]); });
  for (let i = 0; i < 40; i++) { const an = r() * TAU, d = 1.15 + r() * .9, [ax, az, rx, rz] = Q.AGUA; plantas.push([ax + Math.cos(an) * rx * d, az + Math.sin(an) * rz * d * 1.5, 'mata', r()]); }
  return (DUN_SK.oasis = { troncos, copas, rocas, piedra, matas, juncos, plantas });
}
/* un sprite reflejado en el agua: el mismo, boca abajo, con el pie en (x, y, z) */
function oasEspejoSK(S, x, y, z, o = {}) { if (z - CAM.z < 12) return; const s = PS(z) * (o.k ?? 1), p = PJ(x, y, z), b = S.box; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(p[0], p[1]); ctx.scale(o.sx ?? 1, -1); if (o.rot) ctx.rotate(-o.rot);
  ctx.drawImage(S.c, b[0] * s, b[1] * s, (b[2] - b[0]) * s, (b[3] - b[1]) * s); ctx.restore(); }
function oasisSK(put_, t, o = {}) {
  const Pt = oasPintaSK(), Q = OASIS_SK, [ax, az, arx, arz] = Q.AGUA, vk = o.viento ?? 1, sway = (i, tt) => (Math.sin(tt * .9 + i * 1.7) * .035 + Math.sin(tt * 2.3 + i) * .012) * vk;
  const D = dunMundoSK(put_, t, { ...o, items: undefined }, 'oasis', 'tarde'), sp = D.sol;
  /* las sombras largas de las palmeras, hacia la cámara (el sol bajo, de frente) */
  put_(40000, () => { ctx.save(); for (const [x, z, h, lean] of Q.PALMAS) { const L = Math.min(2600, h * 4.2), ex = x - L * .22, ez = z - L, P = poly3([[x - 16, -.3, z], [x + 16, -.3, z], [ex + 8, -.3, ez], [ex - 8, -.3, ez]]), cr = PJ(ex, -.3, ez), s = PS(ez);
      if (P) { ctx.fillStyle = 'rgba(80,34,60,.28)'; ctx.fill(P); } if (ez - CAM.z > 20) { ctx.fillStyle = 'rgba(80,34,60,.22)'; ctx.beginPath(); ctx.ellipse(cr[0], cr[1], 260 * s, 50 * s, 0, 0, TAU); ctx.fill(); } } ctx.restore(); });
  /* la tierra húmeda alrededor y la charca */
  put_(az + arz * 1.3 + 30, () => { const P1 = poly3(oasOrillaSK(1.14).map(([x, z]) => [x, -.2, z])); if (P1) { ctx.fillStyle = 'rgba(70,30,30,.38)'; ctx.fill(P1); }
    const P = poly3(oasOrillaSK(1).map(([x, z]) => [x, -.4, z])); if (!P) return; ctx.save(); ctx.clip(P); ctx.fillStyle = 'rgb(40,46,70)'; ctx.fill(P);
    /* el reflejo del cielo (y de los telones), boca abajo sobre el horizonte */
    if (o.espejo !== false) { const C = dunCieloPintaSK('tarde'), hy = decHorSK(), sh = H * 1.3, top = hy - sh * (C.hr / 300), par = clamp(-CAM.x * .003 * U, -W * .045, W * .045); ctx.save(); ctx.setTransform(1, 0, 0, -1, 0, 2 * hy); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .9;
      ctx.drawImage(C.c, -W * .05 + par, top, W * 1.1, sh); ctx.globalAlpha = 1;
      /* el sol reflejado y, junto a la orilla de atrás, el reflejo oscuro de las dunas */ if (sp) { const g = ctx.createRadialGradient(sp[0], sp[1], 0, sp[0], sp[1], H * .25); g.addColorStop(0, 'rgba(255,236,180,.9)'); g.addColorStop(.1, 'rgba(255,200,120,.45)'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(sp[0] - H * .25, sp[1] - H * .25, H * .5, H * .5); ctx.globalCompositeOperation = 'source-over'; }
      const df = toPx(PJ(ax, 0, az + arz))[1] - hy, g2 = ctx.createLinearGradient(0, hy - df - H * .06, 0, hy - df + 2); g2.addColorStop(0, 'rgba(120,52,46,0)'); g2.addColorStop(1, 'rgba(120,52,46,.75)'); ctx.fillStyle = g2; ctx.fillRect(0, hy - df - H * .06, W, H * .06 + 2); ctx.restore(); }
    /* las palmeras de la orilla de atrás, reflejadas (con su vaivén) */
    Q.PALMAS.forEach(([x, z, h, lean, cv], i) => { if (z < az - arz * .2 || Math.abs(x - ax) > arx * 1.6) return; const Tr = Pt.troncos[i], rot = sway(i, t); ctx.globalAlpha = .7; oasEspejoSK(Tr, x, 0, z); oasEspejoSK(Pt.copas[cv], x + Tr.top[0], -Tr.top[1], z, { rot }); ctx.globalAlpha = 1; });
    /* el agua oscurece hacia la orilla de delante (se ve el fondo) y se aclara hacia el fondo (refleja más) */
    { const pf = PJ(ax, 0, az + arz), pn = PJ(ax, 0, az - arz * 1.1), g = ctx.createLinearGradient(0, pf[1], 0, pn[1]); g.addColorStop(0, 'rgba(40,40,70,0)'); g.addColorStop(1, 'rgba(40,40,70,.5)'); ctx.fillStyle = g; ctx.fill(P); }
    /* las arrugas del agua: rayitas claras que van y vienen */
    ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 46; i++) { const h = q => hsh(i, q + 500), zz = az - arz + h(1) * arz * 2, xx = ax + (h(2) - .5) * arx * 2 + Math.sin(t * .4 + i) * 30, p = PJ(xx, -.5, zz), s = PS(zz), w = (40 + h(3) * 90) * s, a = .2 + .2 * Math.sin(t * (1 + h(4)) + i);
      ctx.fillStyle = `rgba(255,214,160,${a})`; ctx.fillRect(p[0] - w / 2, p[1], w, Math.max(1 / U, 1.5 * s)); } ctx.restore();
    /* el camino de destellos del sol */
    if (sp) { const sx = decU(sp)[0], pf = PJ(ax, 0, az + arz * 1.1), pn = PJ(ax, 0, az - arz * 1.1); ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 70; i++) { const h = q => hsh(i, q + 600), v = h(1), y = lerp(pf[1], pn[1], v), ww = (6 + v * 40) * (.5 + h(2)), x = sx + (h(3) - .5) * (20 + v * 120), tw = Math.sin(t * (3 + h(4) * 5) + h(5) * 20); if (tw < .2) continue;
        ctx.fillStyle = `rgba(255,226,160,${(tw - .2) * (.9 - v * .4)})`; ctx.fillRect(x - ww / 2, y, ww, Math.max(1 / U, 2 + v * 2)); } ctx.restore(); }
    ctx.restore();
    /* el filo de la orilla: la arena mojada y la línea de luz donde el agua toca la orilla de atrás */
    ctx.save(); ctx.strokeStyle = 'rgba(60,26,30,.6)'; ctx.lineWidth = Math.max(1 / U, 6 * PS(az)); ctx.stroke(P); ctx.restore(); });
  /* las palmeras: tronco y copa (que se mece) */
  Q.PALMAS.forEach(([x, z, h, lean, cv], i) => put_(z, () => { const Tr = Pt.troncos[i]; sombraContacto(x - 30, x + 30, z - 10, z + 10, { r: 14, a: .5, col: [40, 16, 30], round: true });
    decBillSK(Tr, x, 0, z); decBillSK(Pt.copas[cv], x + Tr.top[0], Tr.top[1], z, { rot: sway(i, t), sx: i % 2 ? -1 : 1 }); }));
  /* las rocas, la piedra de enderezar, las matas y los juncos */
  Q.ROCAS.forEach(([x, z, h, i]) => put_(z, () => { sombraContacto(x - h, x + h, z - h * .3, z + h * .3, { r: h * .4, a: .55, col: [40, 16, 30], round: true }); decBillSK(Pt.rocas[i], x, 1, z, { k: h / 60, sx: i % 2 ? -1 : 1 }); }));
  { const [x, z, h] = Q.PIEDRA; put_(z, () => { sombraContacto(x - h * 1.3, x + h * 1.3, z - h * .5, z + h * .5, { r: h * .5, a: .6, col: [40, 16, 30], round: true }); decBillSK(Pt.piedra, x, 2, z); }); }
  Pt.plantas.forEach(([x, z, tipo, q], i) => { if (Math.hypot((x - ax) / arx, (z - az) / arz) < .98) return; put_(z, () => { const S = tipo === 'junco' ? Pt.juncos : Pt.matas[i % 3], rot = Math.sin(t * 1.3 + i) * .04 * vk; decBillSK(S, x, 0, z, { k: .7 + q * .6, rot, sx: i % 2 ? -1 : 1 }); }); });
  /* el siguiente salto: la arena brilla */
  const bx = o.brillaX ?? Q.BRILLA[0], bz = o.brillaZ ?? Q.BRILLA[1], kb = dunBrillaSK(put_, t, o.brilla, bx, bz, 'oasis');
  const base = D.luz; D.luz = (x, y, z) => { const k = kb * clamp(1.3 - Math.hypot(x - bx, z - bz) / 320); return k > .1 ? { k: Math.min(1, k), col: [150, 255, 200] } : base(x, y, z); }; D.luzSK = undefined;
  D.agua = Q.AGUA; D.piedra = { x: Q.PIEDRA[0], z: Q.PIEDRA[1], y: -Q.PIEDRA[2], ski: Q.SKI }; D.palmas = Q.PALMAS; D.brilla = tt => dunBrillaKSK(tt ?? t, o.brilla); D.oasis = Q;
  const op = D.opcSK; D.opcSK = (x, z, ex = {}) => { const q = op(x, z, ex), k = kb * clamp(1.3 - Math.hypot(x - bx, z - bz) / 320); return k > .1 ? { ...q, borde: { col: [170, 255, 210], a: Math.min(.9, k), lado: 'abajo' }, ...ex } : q; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   ciudadHundidaSK(put_, t, o): UN VISTAZO AL CAPÍTULO 4 (unos 5 s, mientras caen): una ciudad hundida bajo el agua. Agua verde azulada con
   niebla, rayos de luz que bajan de la superficie y se mecen, cáusticas en el suelo, casas viejas de piedra con ventanas cálidas (alguna),
   farolas encendidas, algas, burbujas, nieve marina y una cola de peces con corbata delante de una VENTANILLA.
   Planta (cm): el suelo en y 0, la plaza de z 600 a 7000; la ventanilla en CIUDAD_SK.VENTANILLA (420, 2600) (la boca a y −120); la cola,
   CIUDAD_SK.COLA: [x, y, z] de cada pez, del primero (en la ventanilla) al último. Farolas en CIUDAD_SK.FAROLAS.
   o: { peces (7, hasta 9), burbujas (1), rayos (1), actores, items, post, tono }
   D: luz (verde agua; cálida cerca de las farolas), ventanilla, cola, farolas.
   ===================================================================== */
const CIUDAD_SK = { VENTANILLA: [420, 2600], FAROLAS: [[-880, 1500], [900, 1700], [-860, 3300], [960, 3600], [-300, 4800]], COLA: null,
  CASAS: [[-1500, 2700, 0], [-650, 2950, 1], [420, 2700, 'v'], [1450, 2850, 2], [-2300, 3900, 3], [-900, 4300, 2], [700, 4100, 0], [1900, 4500, 1], [-1600, 5600, 1], [200, 5900, 3], [1500, 6200, 0], [-400, 7000, 2]] };
CIUDAD_SK.COLA = Array.from({ length: 9 }, (_, i) => [CIUDAD_SK.VENTANILLA[0] - 140 - i * 125, -95 + (i % 2) * 8, CIUDAD_SK.VENTANILLA[1] - 140 - i * 70]);
const CIU_AGUA_SK = { alto: [70, 168, 172], medio: [24, 92, 112], hondo: [6, 26, 44], niebla: [30, 96, 112] };
/* la niebla del agua con la distancia (0…1) */
const ciuNieblaSK = z => clamp((z - 900) / 6500) * .85;
/* un sprite y su silueta del color de la niebla (para fundirlo con la distancia sin ctx.filter) */
function ciuSprSK(c, cm, ax = .5) { const S = decSprSK(c, cm, ax), n = decLienzoSK(c.width, c.height, g => { g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssc(CIU_AGUA_SK.niebla); g.fillRect(0, 0, c.width, c.height); }); S.niebla = n; return S; }
function ciuBillSK(S, x, y, z, o = {}) { if (z - CAM.z < 12) return; decBillSK(S, x, y, z, o); const f = ciuNieblaSK(z) * (o.niebla ?? 1); if (f > .02) decBillSK({ ...S, c: S.niebla }, x, y, z, { ...o, a: f }); }
/* una casa vieja de piedra: muros de sillares, arcos, ventanas (algunas encendidas), cornisa, tejado o cúpula, lapas y algas */
function ciuCasaPintaSK(sem, w, h, o = {}) {
  const cm = 5, wp = Math.round(w / cm), hp = Math.round(h / cm), r = mulberry32(sem), tono = [[[70, 104, 120], [98, 134, 146], [130, 164, 170], [168, 196, 196]], [[96, 92, 112], [128, 120, 136], [160, 150, 160], [196, 186, 186]], [[84, 104, 96], [114, 136, 120], [146, 166, 146], [184, 200, 176]], [[104, 96, 92], [136, 126, 116], [170, 158, 140], [206, 194, 170]]][sem % 4];
  const techo = o.cupula ? 'cupula' : r() > .5 ? 'dos' : 'plano', th = techo === 'plano' ? 3 : Math.round(wp * .32), cuerpo = hp - th, pisos = Math.max(2, Math.round(cuerpo / 56)), ph = cuerpo / pisos, cols = Math.max(2, Math.round(wp / 30)), luz = Array.from({ length: pisos * cols }, () => r() < .28);
  const torre = !o.ventanilla && r() > .7;
  const c = decPixSK(wp, hp, (x, y) => { const u = (x + .5) / wp, yb = hp - 1 - y;
    /* el tejado */
    if (y < th) { if (techo === 'dos') { const lim = th * Math.abs(u - .5) * 2; if (y < lim) return null; return dunRampaSK([[50, 60, 80], [80, 84, 100], [110, 108, 120]], .3 + (u < .5 ? .3 : 0) + ((x + y) % 3 === 0 ? .1 : 0), x, y); }
      if (techo === 'cupula') { const dx = (u - .5) * 2, lim = th * (1 - Math.sqrt(Math.max(0, 1 - dx * dx))); if (y < lim || Math.abs(dx) > .8) return null; return dunRampaSK([[40, 90, 90], [70, 130, 120], [110, 170, 150]], .3 + (1 - Math.abs(dx)) * .5 - (x % 4 === 0 ? .15 : 0), x, y); }
      return dunRampaSK(tono, .7, x, y); }
    /* la fachada: sillares, cornisas entre pisos, ventanas en arco */
    const py = y - th, fl = Math.floor(py / ph), fy = py - fl * ph, cl = Math.floor(u * cols), fx = u * cols - cl, enVentana = Math.abs(fx - .5) < .22 && fy > ph * .3 && fy < ph * .88, arco = fy < ph * .42 ? Math.hypot((fx - .5) / .22, (fy - ph * .42) / (ph * .14)) <= 1 : true;
    if (o.ventanilla && fl === pisos - 1) { /* la planta baja de la ventanilla: la boca, más ancha, con rejas y luz */
      const vx = Math.abs(u - .5); if (vx < .2 && fy > ph * .25 && fy < ph * .8) { const reja = x % 4 === 0; return reja ? [40, 40, 44] : dunRampaSK([[190, 150, 80], [240, 200, 120], [255, 236, 170]], .5 + (fy / ph) * .4, x, y); }
      if (vx < .24 && fy > ph * .2 && fy < ph * .85) return [50, 50, 58]; }
    if (enVentana && arco) { const on = luz[fl * cols + cl]; return on ? dunRampaSK([[200, 140, 60], [255, 200, 110], [255, 234, 170]], .4 + fy / ph * .5, x, y) : dunRampaSK([[8, 28, 40], [16, 44, 56]], .5, x, y); }
    if (fy < 1.2) return dunRampaSK(tono, .85, x, y);
    const fila = Math.floor(py / 4), sill = ((x + (fila % 2) * 4) % 8 === 0) || py % 4 === 0;
    let v = .35 + (1 - y / hp) * .3 + N2(x * .2 + sem, y * .2) * .12 - (sill ? .12 : 0) + (u < .1 || u > .9 ? -.08 : 0); if (Math.abs(N2(x * .07 + sem, y * .05)) < .02) v -= .25;
    let col = dunRampaSK(tono, v, x, y); const alga = N2(x * .15 + sem * 3, y * .08) + yb / hp * -.8; if (alga > .35) col = dunRampaSK([[30, 70, 50], [50, 100, 60], [80, 130, 70]], alga - .2, x, y); if (hsh(x * 7 + sem, y * 3) < .012) col = [210, 210, 200]; return col; });
  const S = ciuSprSK(c, cm, .5); S.pisos = pisos; S.ph = ph * cm; S.w = w; S.h = h; S.th = th * cm; return S;
}
function ciuPezPintaSK(sem) {
  const cm = 1.6, w = 52, h = 34, r = mulberry32(sem), cuerpos = [[[200, 120, 60], [240, 170, 80], [255, 210, 130]], [[90, 120, 180], [130, 170, 220], [190, 210, 240]], [[160, 160, 170], [200, 200, 206], [236, 236, 236]], [[200, 90, 90], [236, 130, 120], [255, 180, 160]], [[110, 150, 90], [150, 190, 110], [200, 220, 150]]][sem % 5];
  const corbata = [[200, 40, 50], [40, 70, 160], [220, 180, 40], [60, 140, 80], [120, 50, 140]][(sem * 3) % 5], raya = sem % 2;
  const c = decPixSK(w, h, (x, y) => { const cx = 30, cy = 14, dx = (x - cx) / 18, dy = (y - cy) / 10, d = Math.hypot(dx, dy * (dx > 0 ? 1 : 1.1));
    /* la corbata: el nudo bajo la cabeza y la pala que cuelga */
    const kx = 38, ky = 22; if (Math.abs(x - kx) <= 1 && y >= ky && y <= ky + 2) return corbata.map(v => v * .8); if (y > ky + 2 && y < ky + 11) { const half = 1 + (y - ky - 2) * .25; if (Math.abs(x - kx - (y - ky) * .15) <= half) return (x + y) % 3 === 0 && raya ? [240, 230, 210] : corbata; }
    if (Math.abs(x - kx) <= 3 && y >= ky - 1 && y <= ky) return [240, 240, 236];   /* el cuello de la camisa */
    /* la cola */ if (x < 13 && x > 1) { const half = (13 - x) * .75; if (Math.abs(y - cy) <= half && !(Math.abs(y - cy) < half * .4 && x < 6)) return dunRampaSK(cuerpos, .3 + (y - cy) / 30, x, y); }
    if (d > 1) { /* la aleta de arriba */ if (y < cy - 8 && y > cy - 14 && x > 22 && x < 34 && (y - (cy - 14)) > (x - 22) * .5) return dunRampaSK(cuerpos, .4, x, y); return null; }
    if (Math.hypot(x - 41, y - 11) < 3) return Math.hypot(x - 41.6, y - 11) < 1.6 ? [20, 20, 26] : [250, 250, 244];   /* el ojo */
    if (x > 45 && Math.abs(y - 16) < 1 && x < 48) return [80, 40, 40];   /* la boca */
    const v = .7 - dy * .35 - (dx < -.6 ? .1 : 0) + (Math.sin(x * .9) > .7 && dy < .3 ? .12 : 0); return dunRampaSK(cuerpos, v, x, y); });
  return ciuSprSK(c, cm, .5);
}
function ciuFarolaPintaSK() {
  const cm = 3, w = 24, h = 120, c = decPixSK(w, h, (x, y) => { const cx = 12;
    if (y < 14) { const half = y < 4 ? 3 + y : 7 - (y - 4) * .1; if (Math.abs(x - cx) > half) return null; if (y < 3) return [30, 34, 40]; return (x - cx + y) % 5 === 0 ? [40, 40, 44] : dunRampaSK([[230, 170, 80], [255, 220, 140], [255, 248, 210]], 1 - y / 14, x, y); }
    if (y < 17) return Math.abs(x - cx) <= 6 ? [30, 34, 40] : null;
    if (y > h - 8) return Math.abs(x - cx) <= 4 - (h - 1 - y) * 0 ? [36, 42, 50] : null;
    if (Math.abs(x - cx) <= 1 + (y > h - 30 ? 1 : 0)) return x > cx ? [70, 84, 96] : [30, 36, 44]; if (y > 30 && y < 34 && Math.abs(x - cx) <= 3) return [40, 46, 56]; return null; });
  return ciuSprSK(c, cm, .5);
}
function ciuAlgaPintaSK(sem) { const cm = 3, w = 20, h = 70, r = mulberry32(sem), c = mk(w, h), g = c.getContext('2d'); for (let k = 0; k < 4; k++) { const x0 = 6 + r() * 8, L = h * (.5 + r() * .5); g.strokeStyle = k % 2 ? 'rgb(40,110,70)' : 'rgb(70,140,80)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(x0, h); for (let y = h; y > h - L; y -= 3) g.lineTo(x0 + Math.sin(y * .15 + k) * 3, y); g.stroke(); } return ciuSprSK(c, cm, .5); }
function ciuRotuloPintaSK(txt) { const c = decLienzoSK(txt.length * 7 + 8, 13, (g, w, h) => { g.fillStyle = 'rgb(30,60,70)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(220,190,110)'; g.fillRect(0, 0, w, 1); g.fillRect(0, h - 1, w, 1); g.font = 'bold 10px monospace'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = 'rgb(255,226,150)'; g.fillText(txt, w / 2, h / 2 + 1); });
  /* sin grises: el texto a dos tonos (píxel) */ const g = c.getContext('2d'), im = g.getImageData(0, 0, c.width, c.height), d = im.data; for (let k = 0; k < d.length; k += 4) { const on = d[k] > 120; d[k] = on ? 255 : 30; d[k + 1] = on ? 226 : 60; d[k + 2] = on ? 150 : 70; } g.putImageData(im, 0, 0); return decSprSK(c, 2.2, .5); }
function ciuSueloPintaSK() {
  const cm = 6, w = 400, h = 400, c = decPixSK(w, h, (x, y) => { const X = x * cm, Z = y * cm, bx = Math.floor((X + (Math.floor(Z / 40) % 2) * 20) / 40), junta = (X + (Math.floor(Z / 40) % 2) * 20) % 40 < 5 || Z % 40 < 5, arena = clamp(N2(X * .002, Z * .003) * 1.6 + .2);
    const v = .4 + N2(bx * 3.1, Math.floor(Z / 40) * 1.7) * .15 - (junta ? .18 : 0); let col = dunRampaSK([[30, 60, 70], [50, 86, 92], [74, 112, 112], [104, 140, 132]], v, x, y); if (arena > .45) col = dunRampaSK([[120, 140, 120], [150, 164, 136], [180, 186, 150]], .3 + (arena - .45) + N2(X * .02, Z * .02) * .1, x, y); return col; });
  const ca = decPixSK(200, 200, (x, y) => { const v = Math.abs(Math.sin(N2(x * .045, y * .045) * 9) * Math.sin(N2(x * .03 + 5, y * .03) * 7)); return v < .12 ? [180, 255, 240] : null; });
  return { T: decTexSK(c, cm), C: decTexSK(ca, 8) };
}
function ciuPintaSK() {
  if (DUN_SK.ciudad) return DUN_SK.ciudad;
  const casas = CIUDAD_SK.CASAS.map(([x, z, k], i) => k === 'v' ? ciuCasaPintaSK(9101, 760, 1100, { ventanilla: true }) : ciuCasaPintaSK(9001 + i * 7 + (k || 0), 560 + (i * 137 % 5) * 90, 760 + (i * 89 % 4) * 200, { cupula: i % 5 === 3 }));
  return (DUN_SK.ciudad = { casas, peces: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ciuPezPintaSK(9201 + i)), farola: ciuFarolaPintaSK(), algas: [0, 1, 2].map(i => ciuAlgaPintaSK(9301 + i)), rotulo: ciuRotuloPintaSK('VENTANILLA'), suelo: ciuSueloPintaSK(),
    lejos: decLienzoSK(800, 120, (g, w, h) => { const r = mulberry32(9401); g.fillStyle = cssc(mixc(CIU_AGUA_SK.niebla, CIU_AGUA_SK.medio, .4)); let x = 0; while (x < w) { const bw = 20 + r() * 50, bh = 30 + r() * 80; g.fillRect(x, h - bh, bw, bh); if (r() > .6) { g.beginPath(); g.arc(x + bw / 2, h - bh, bw / 2, PI, TAU); g.fill(); } if (r() > .8) g.fillRect(x + bw * .4, h - bh - 40, bw * .2, 40); x += bw + r() * 10; } }) });
}
function ciudadHundidaSK(put_, t, o = {}) {
  const Pt = ciuPintaSK(), Q = CIUDAD_SK, A = CIU_AGUA_SK; lightsBegin(); T0();
  /* el agua: del verde claro de arriba al azul hondo; la luz de la superficie arriba, que tiembla */
  const hy = decHorSK(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(A.alto)); g.addColorStop(clamp(hy / H - .05, .05, .9), cssc(A.niebla)); g.addColorStop(1, cssc(A.hondo)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  for (let i = 0; i < 16; i++) { const y = H * .02 + i * 3, a = .1 * (1 - i / 16); ctx.fillStyle = `rgba(220,255,250,${a})`; for (let x = 0; x < W; x += 24) { const w2 = 10 + 8 * Math.sin(t * 1.3 + x * .02 + i); ctx.fillRect(x + Math.sin(t * .8 + i + x * .01) * 8, y, Math.max(0, w2), 2); } } ctx.restore();
  /* la ciudad del fondo (perfil sin detalle, perdido en la niebla) */
  { const p = PJ(0, 0, 9000), s = PS(9000), w = 22000 * s, h = w * Pt.lejos.height / Pt.lejos.width; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .7; ctx.drawImage(Pt.lejos, p[0] - w / 2, p[1] - h, w, h); ctx.restore(); }
  /* el suelo de adoquines con arena, las cáusticas que se mueven, y la niebla del suelo */
  decNitSK(() => hplane(Pt.suelo.T, -6000, 6000, 200, 9000, 0));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const ox = Math.sin(t * .6) * 60, oz = Math.cos(t * .5) * 50; hplane(Pt.suelo.C, -6000 + ox, 6000 + ox, 200 + oz, 9000 + oz, -.3, { a: .09 }); hplane(Pt.suelo.C, -6100 - ox * .7, 5900 - ox * .7, 260 - oz, 9060 - oz, -.4, { a: .06 }); ctx.restore();
  { const p0 = PJ(0, 0, 9000), p1 = PJ(0, 0, 1500); ctx.save(); const g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, cssc(A.niebla, .95)); g.addColorStop(1, cssc(A.niebla, 0)); ctx.fillStyle = g; ctx.fillRect(-SW, p0[1] - 2, SW * 2, p1[1] - p0[1] + 2); ctx.restore(); }
  /* las casas */
  Q.CASAS.forEach(([x, z, k], i) => put_(z, () => { const S = Pt.casas[i]; sombraContacto(x - S.w / 2, x + S.w / 2, z - 40, z + 40, { r: 40, a: .4, col: [4, 16, 26] }); ciuBillSK(S, x, 0, z);
    /* las ventanas encendidas dan luz */ if (k === 'v') { const p = PJ(x, -S.ph * .5, z - 5), s = PS(z); LGT(p[0], p[1], 500 * s, '255,210,130', .5 * (1 - ciuNieblaSK(z)));
      decBillSK(Pt.rotulo, x, -S.ph * 1.04 + 14, z - 6, { k: 1.4 }); } }));
  /* las farolas: el poste, la luz y su halo en el agua */
  Q.FAROLAS.forEach(([x, z], i) => { put_(z, () => { ciuBillSK(Pt.farola, x, 0, z, { niebla: .6 }); const p = PJ(x, -330, z), s = PS(z), f = 1 - ciuNieblaSK(z) * .6, fl = .92 + .08 * Math.sin(t * 9 + i * 2) * Math.sin(t * 3.1 + i);
    LGT(p[0], p[1], 900 * s, '255,200,110', .55 * f * fl); LGF(p[0], p[1], 120 * s, '255,236,180', .6 * f * fl); decCharcoSK(x, 0, z, 500, [255, 200, 120], .3 * f); }); });
  /* las algas */
  for (let i = 0; i < 26; i++) { const h = q => hsh(i, q + 700), x = (h(1) - .5) * 5200, z = 900 + h(2) * 5000; if (Math.abs(x) < 300 && z < 3000) continue; put_(z, () => { ciuBillSK(Pt.algas[i % 3], x, 0, z, { k: .8 + h(3) * 1.4, rot: Math.sin(t * .9 + i) * .08, sx: i % 2 ? -1 : 1 }); }); }
  /* la cola de peces con corbata, mirando a la ventanilla (meciéndose, alguno impaciente) */
  const np = o.peces ?? 7; Q.COLA.slice(0, np).forEach(([x, y, z], i) => put_(z, () => { const by = Math.sin(t * 2 + i * 1.3) * 5, imp = i === 3 ? Math.max(0, Math.sin(t * 5)) * 8 : 0; sombraContacto(x - 30, x + 30, z - 10, z + 10, { r: 14, a: .25, col: [4, 16, 26], round: true });
    ciuBillSK(Pt.peces[i], x + imp, y + by, z, { k: 1, rot: Math.sin(t * 2 + i) * .04, niebla: .7 }); }));
  /* los rayos de la superficie: franjas inclinadas que se mecen (por delante de lo lejano) */
  const rayos = (zz, a0) => put_(zz, () => { if ((o.rayos ?? 1) < .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 7; i++) { const h = q => hsh(i, q + 800 + zz), cx = W * (h(1) * 1.2 - .1) + Math.sin(t * .35 + i) * W * .02, w0 = W * (.02 + h(2) * .05), w1 = w0 * 2.4, sk = W * .18, a = a0 * (.5 + .5 * Math.sin(t * (.5 + h(3) * .6) + i * 2)) * (o.rayos ?? 1);
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(200,255,240,${a})`); g.addColorStop(.8, 'rgba(200,255,240,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - w0, 0); ctx.lineTo(cx + w0, 0); ctx.lineTo(cx + w1 + sk, H); ctx.lineTo(cx - w1 + sk, H); ctx.fill(); } ctx.restore(); T0(); });
  rayos(6500, .16); rayos(1200, .08);
  /* burbujas que suben (de las farolas, de los peces) y la nieve marina */
  put_(CAM.z + 200, () => { ctx.save(); const kb = o.burbujas ?? 1;
    for (let i = 0; i < Math.round(40 * kb); i++) { const h = q => hsh(i, q + 900), per = 3 + h(1) * 4, u = ((t + h(2) * per) % per) / per, src = i % 3 === 0 ? Q.COLA[i % Q.COLA.length] : [(h(3) - .5) * 4000, 0, 900 + h(4) * 4000], z = src[2], x = src[0] + Math.sin(u * 12 + i) * 12, y = (src[1] || 0) - 20 - u * 1400, p = PJ(x, y, z), s = PS(z), r = (3 + h(5) * 6) * s;
      if (z - CAM.z < 20) continue; ctx.strokeStyle = `rgba(220,255,250,${.6 * (1 - u)})`; ctx.lineWidth = Math.max(.6 / U, r * .3); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.stroke(); ctx.fillStyle = `rgba(255,255,255,${.7 * (1 - u)})`; ctx.fillRect(p[0] - r * .4, p[1] - r * .5, r * .35, r * .35); }
    for (let i = 0; i < 90; i++) { const h = q => hsh(i, q + 950), z = 400 + h(1) * 5000, s = PS(z), half = (SW / 2) / s, x = CAM.x - half + ((h(2) * 2 * half + t * (8 + h(3) * 14)) % (2 * half)), y = -1400 + ((h(4) * 1500 + t * (20 + h(5) * 30)) % 1500), p = PJ(x, y, z), r = Math.max(.8 / U, 2.2 * s);
      ctx.fillStyle = `rgba(220,240,230,${.35 + h(6) * .3})`; ctx.fillRect(p[0], p[1], r, r); } ctx.restore(); });
  const fin = decCierreSK(o, { tono: [190, 236, 230], vig: .75, antesLuz: () => { tint([60, 160, 170], .12, 'soft-light'); if (o.antesLuz) o.antesLuz(); } });
  const luz = (x, y, z) => { let k = .45, col = [120, 220, 210]; for (const [fx, fz] of Q.FAROLAS) { const kk = clamp(1.2 - Math.hypot(x - fx, z - fz) / 600) * .7; if (kk > k * .8) { k = kk; col = [255, 206, 130]; } } return { k, col }; };
  const vS = Pt.casas[Q.CASAS.findIndex(c => c[2] === 'v')], D = { fin, luz, ventanilla: { x: Q.VENTANILLA[0], y: -Math.round(vS.ph * .5), z: Q.VENTANILLA[1] }, cola: Q.COLA, farolas: Q.FAROLAS };
  D.opcSK = (x, z, ex = {}) => ({ y: 0, luz: D.luzSK ? D.luzSK(x, -80, z) : undefined, borde: { col: [200, 255, 240], a: .45, lado: 'arriba' }, sombraCol: '4,16,26', sombraA: .3, ...ex });
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   EL ALMACÉN, PARA EL FINAL DEL CAPÍTULO 3 (sin tocar 20_decorados.js ni 21_setas.js: almacenSK se envuelve otra vez aquí).
   - o.frascos ya existe (21_setas.js): ['Pierna izq. (parcial)', {txt: 'Hombro izq.'}, {txt: 'Mano dcha.', brilla: true}] pone el de
     siempre, el del capítulo 2 y el nuevo en la balda de encima (Hombro en z 820). El nuevo, si no trae z, va delante (z 760, que se lea). Aquí se
     añade a los frascos con {nuevo: true} (y a «Mano dcha.» siempre) el cristal recién hecho: un destello que lo recorre y un brillo en el filo.
   - o.cajas (nuevo): [{txt: 'Índice dcho.', x, y, z}] cajitas de cartón con su etiqueta en una estantería, por defecto detrás de los
     frascos en DUN_CAJA_SK = [184, −200, 960] (una tras otra hacia el fondo).
   Sin o.cajas ni frascos nuevos, almacenSK hace exactamente lo de antes (capítulos 1 y 2 iguales).
   ===================================================================== */
const DUN_CAJA_SK = [184, -200, 960];
function dunCajaPintaSK() {
  if (DUN_SK.caja) return DUN_SK.caja; const c = decPixSK(22, 15, (x, y) => { if (y < 3) { const sk = 3 - y; if (x < sk || x > 21) return null; return x > 16 ? [150, 110, 70] : [196, 156, 104]; }
    if (x > 16) return (y % 5 === 0 ? [120, 86, 56] : [140, 102, 64]); const cinta = Math.abs(x - 8) < 1.5 && y < 7; return cinta ? [214, 200, 160] : decRampaSK([[150, 110, 70], [178, 136, 88], [200, 160, 108]], .5 + N2(x * .4, y * .4) * .3 - y * .02, x, y); });
  return (DUN_SK.caja = decSprSK(c, 1.3, .55));
}
if (typeof almacenSK === 'function') { const dunAlmacenOrigSK = almacenSK;
  almacenSK = function (put_, t, o = {}) {
    const cajas = o.cajas || [], viejo = 'Pierna izq. (parcial)', esNuevo = f => typeof f === 'object' && (f.nuevo || f.txt === 'Mano dcha.') || f === 'Mano dcha.';
    if (!cajas.length && !(o.frascos || []).some(esNuevo)) return dunAlmacenOrigSK(put_, t, o);
    const Q = typeof ALMACEN_SK !== 'undefined' ? ALMACEN_SK : { FRASCO: [186, -110, 820] };
    /* el nuevo, si no dice dónde, va delante de los otros en la misma balda (que se lea), no detrás */
    const frascos = (o.frascos || []).map(f => { if (!esNuevo(f)) return f; const q = typeof f === 'string' ? { txt: f } : f; return q.z == null ? { ...q, z: Q.FRASCO[2] - 60, x: q.x ?? Q.FRASCO[0] - 6 } : q; });
    const otros = frascos.filter(f => (typeof f === 'string' ? f : f.txt) !== viejo).map(f => typeof f === 'string' ? { txt: f } : f), nuevos = otros.map((f, i) => ({ f, i })).filter(({ f }) => esNuevo(f));
    const extra = (put2, tt) => {
      /* el cristal nuevo: un destello que lo cruza cada pocos segundos y el filo que brilla */
      for (const { f, i } of nuevos) { const x = f.x ?? Q.FRASCO[0], y = f.y ?? Q.FRASCO[1] - 90, z = f.z ?? Q.FRASCO[2] + i * 50;
        put2(z - 3.5, () => { if (z - CAM.z < 15) return; const s = PS(z), u = (tt * .45 + i * .3) % 1, p = PJ(x - 14 + u * 28, y - 26 + u * 10, z - 2); ctx.save(); ctx.globalCompositeOperation = 'lighter';
          const a = Math.sin(u * PI); ctx.fillStyle = `rgba(255,255,255,${.6 * a})`; ctx.fillRect(p[0] - .8 * s, p[1] - 9 * s, 1.6 * s, 18 * s); ctx.fillRect(p[0] - 6 * s, p[1] - .8 * s, 12 * s, 1.6 * s);
          const q = PJ(x - 9, y - 30, z - 2); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(q[0], q[1], 1.3 * s, 14 * s); ctx.restore(); }); }
      /* las cajitas */
      cajas.forEach((cj, i) => { const x = cj.x ?? DUN_CAJA_SK[0], y = cj.y ?? DUN_CAJA_SK[1], z = cj.z ?? DUN_CAJA_SK[2] + i * 40; put2(z - 3, () => { if (z - CAM.z < 15) return; decBillSK(dunCajaPintaSK(), x, y, z);
        decEtiquetaSK(cj.txt, x - 2, y - 10, z - 1, Math.max(19, cj.txt.length * 1.9), { alto: 8, sub: cj.sub ?? 'skuggi', rot: -.02 }); }); }); };
    const items0 = o.items, q = { ...o, frascos, items: items0 ? (p2, tt, D) => { extra(p2, tt); items0(p2, tt, D); } : undefined };
    if (q.items) return dunAlmacenOrigSK(put_, t, q);
    const D = dunAlmacenOrigSK(put_, t, q); extra(put_, t); return D;
  };
}

/* =====================================================================
   ENCUADRES Y BANCO DE PRUEBAS
   DUN_ENC_SK[sitio][plano] = argumentos de cEnc(x, z, ps, yc, sy, cz, cy) (también copiados en DEC_ENC_SK). dunPruebaSK(sitio, t, o)
   dibuja el decorado con o.plano y a SKI (y Brusca) en o.ski [[x, z, {opciones de skiSK}], …] de pie en la arena, con la luz del decorado.
   ===================================================================== */
const DUN_ENC_SK = {
  dunas: { cielo: [0, 6000, .14, -900, -200, -1200, -160], general: [-300, 2400, .42, -260, 150, -1800, -170], rueda: [-500, 1900, .62, -300, 70, -900, -110], pie: [-150, 1500, 2.2, -70, 120, 200, -60],
    aleta: [600, 1900, .55, -60, 200, -900, -150], vaina: [-260, 1400, 3.2, -90, 60, 500, -110], horizonte: [-9000, 40000, .07, -300, -40, -600, -300], espada: [-150, 1500, 3.4, -40, 120, 700, -60] },
  cresta: { silueta: [-1200, 2700, .55, -480, -80, -900, -60], larga: [0, 2700, .28, -400, -30, -2500, -90], pie: [-2600, 2600, 1.6, -500, -60, 400, -120] },
  llanura: { general: [0, 2600, .4, -120, 200, -2200, -150], caravana: [0, 1900, 1.0, -90, 140, -300, -110], horizonte: [-300, 6000, .5, -160, 120, -1600, -120], hunde: [500, 3300, .55, -200, 160, -700, -200] },
  campamento: { general: [-100, 1600, .62, -110, 240, -700, -150], cielo: [0, 4000, .2, -200, 400, -700, -120], cactus: [-620, 1250, 2.1, -130, 40, 500, -110], fuego: [-200, 1400, 1.5, -90, 120, 200, -120] },
  oasis: { general: [250, 2600, .5, 0, 260, -900, -520], piedra: [-640, 1500, 2.4, -70, 110, 600, -110], agua: [300, 2600, .9, 0, 200, 0, -420] },
  ciudad: { general: [0, 3000, .42, -300, 60, -900, -260], ventanilla: [0, 2400, 1.1, -120, 60, 400, -140], cae: [0, 3000, .32, -200, 160, -1400, -1500] },
  almacen: { mano: [100, 790, 4.2, -215, 20, 500, -200], caja: [110, 960, 5.5, -210, 0, 700, -200] },
};
function dunPruebaSK(sitio, t, o = {}) {
  const E = DUN_ENC_SK[sitio] || {}, pl = (o.plano && typeof o.plano === 'object') ? o.plano : E[o.plano] || Object.values(E)[0]; camSet(Array.isArray(pl) ? cEnc(...pl) : pl); fill('#000');
  const fn = { dunas: dunasSK, cresta: (p, tt, q) => dunasSK(p, tt, { sitio: 'cresta', hora: 'tarde', ...q }), llanura: (p, tt, q) => dunasSK(p, tt, { sitio: 'llanura', hora: 'amanecer', ...q }),
    campamento: typeof campamentoSK === 'function' ? campamentoSK : null, oasis: typeof oasisSK === 'function' ? oasisSK : null, ciudad: typeof ciudadHundidaSK === 'function' ? ciudadHundidaSK : null }[sitio];
  if (!fn) return; const sk = o.ski || [];
  fn(put, t, { ...o, actores: (o.actores || []).concat(sk.map(([x, z]) => [x, z, 130, 36])), items: (put_, tt, D) => { if (o.extra) o.extra(put_, tt, D);
    for (const [x, z, so = {}] of sk) { const q = D.opcSK ? D.opcSK(x, z, so) : { luz: D.luzSK && D.luzSK(x, -80, z), ...so }; if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { parches: ['pecho', 'brazo'], ...q }); }
    for (const [x, z, so = {}] of o.brusca || []) { const q = D.opcSK ? D.opcSK(x, z, so) : so; if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { anim: 'masticar', ...q }); } } });
}
/* =====================================================================
   LAS CARGAS: en el capítulo 3 se pinta en la carga lo que usa la película; en otro capítulo, nada (cada sitio se pinta la primera vez que se usa)
   ===================================================================== */
const DUN_CARGA_SK = { on: false };
const dunEsCap3SK = () => { try { return DUN_CARGA_SK.on || typeof SKVIE !== 'undefined' && typeof SKGAN !== 'undefined'; } catch (e) { return false; } };
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Levantando las dunas…', () => { if (!dunEsCap3SK()) return; dunCieloPintaSK('dia'); dunTelonSK('dia'); dunLejosSK('dia'); dunCercaSK('ladera', 'dia'); dunVaraderoPintaSK('dia'); }],
  ['Poniendo el sol de la tarde…', () => { if (!dunEsCap3SK()) return; dunCieloPintaSK('tarde'); dunTelonSK('tarde'); dunLejosSK('tarde'); dunCercaSK('cresta', 'tarde'); }],
  ['Esperando el amanecer…', () => { if (!dunEsCap3SK()) return; dunCieloPintaSK('amanecer'); dunTelonSK('amanecer'); dunLejosSK('amanecer'); dunCercaSK('llanura', 'amanecer'); }],
  ['Encendiendo la hoguera…', () => { if (!dunEsCap3SK()) return; campCieloPintaSK(); dunTelonSK('noche'); dunLejosSK('noche'); dunCercaSK('campamento', 'noche'); campPintaSK(); }],
  ['Llenando el oasis…', () => { if (!dunEsCap3SK()) return; dunCercaSK('oasis', 'tarde'); oasPintaSK(); }],
  ['Hundiendo una ciudad…', () => { if (!dunEsCap3SK()) return; ciuPintaSK(); }]);
for (const s in DUN_ENC_SK) if (typeof DEC_ENC_SK !== 'undefined') DEC_ENC_SK[s] = { ...(DEC_ENC_SK[s] || {}), ...DUN_ENC_SK[s] };

/* =====================================================================
   LAS DESVENTURAS DE SKI · 24 · BAJAMAR (capítulo 4, «Precio por kilo») · prefijo baj, sufijo SK
   El agua de todo el capítulo y los exteriores bajo el mar: la caída por mar abierto, el fondo con el quiosco de burbujas, la ciudad de
   Bajamar y el borde del abismo. Mundos 2.5D del motor: 1 = 1 cm, y hacia abajo (suelo en y 0, negativo = arriba), la cámara mira a +z.
   En los sitios publicados, «alto» son cm sobre el suelo, hacia ARRIBA (el o.y de skiSK / monstruoSK); una «y» es la del motor.

   EL CONTRATO (como 22_dunas.js y 23_varadero.js): fn(put_, t, o) → D = { fin, luz, luzSK, opcSK, …sitios }; o.items(put_, t, D) mete a los
   personajes; D.opcSK(x, z, extra) da sus opciones (pie en el suelo o extra.y, luz del sitio, filo de luz de arriba, color de la sombra).
   Todo es función de t y de la cámara. Los suelos son LLANOS (y 0): lo pintado y lo pisado coinciden.

   EL AGUA (la usan también los interiores y las escenas)
     bajAguaSK(t, o) → A        por capas: cáusticas en el suelo (en el acto), rayos de detrás (a 3200 cm de la cámara), motas y burbujas
                                en seis capas de distancia (190 … 5200 cm), rayos de delante (en la capa de luz) y A.velo() (el tinte final,
                                en antesLuz). Con o.put cada capa entra en la lista de profundidad: queda detrás o delante de cada personaje.
                                Sin o.put: o.capas 'detras' | 'delante' | 'todas' (corte en o.corte, 600 cm). Opciones, en su cabecera.
     bajBurbujasSK(put_, t, x, y, z, o)   un chorro o una ráfaga de burbujas en un punto (estelas con o.camino, golpes con o.t0 y o.dir).
     bajArenaSK(put_, t, x, z, o)         la nube de arena de algo que se posa (o.t0).
     bajColSK(prof) → {arriba, niebla, abajo, tinte} · BAJ_PROF_SK (.72: Bajamar) · bajNieSK(z): cuánto se pierde algo a esa distancia.
     bajSprSK / bajBillSK: un sprite con su silueta de niebla y su capa de luces (lo encendido atraviesa la niebla), para atrezo propio.
   LOS SITIOS
     marAbiertoSK   BAJ_MAR_SK     la superficie es y 0 y la y es la profundidad. D.opcSK(x, z, p, extra). o.chof, o.prof.
     fondoSK        BAJ_FONDO_SK   la arena y el QUIOSCO (mostrador y −96; burbujero [260, 1552]; cliente [150, 1385]). o.polvo, o.globos.
     bajamarSK      BAJ_CIUDAD_SK  la avenida (x ±450, z 150…5000), la PUERTA (z 300), DISPENSADOR, TABLON, MARCADOR, VENTANILLA, ADUANA
                    BAJ_COLAS_SK   (z 5200), FAROLAS (la 0 ronca), TUBOS, CUERDAS; las colas: numero, ventanilla, vertical, calle, diagonal,
                                   tubo → bajColaSK(nombre, n, sep, desde) o D.cola(…) = [{x, alto, z, mira, i}]. o.turno, o.ticket, o.hora.
     bordeSK        BAJ_BORDE_SK   la meseta y el acantilado; la farola-rape grande en [190, 1480]; D.asiento [x, alto, z] (se mueve con el
                                   ronquido); BRUSCA [−270, 1240], PLIEGO [−50, 1370]. o.brilla t0.
     bajRonquidoSK(t) → {a, k, inhala, sopla, per}: el ronquido (ciclo de 3,8 s: BAJ_RONCA_SK), el mismo para el dibujo y para el sonido.
   ENCUADRES: BAJ_ENC_SK[sitio][plano] = argumentos de cEnc (copiados en DEC_ENC_SK):
     mar: chof, bajo, medio, hondo, fila (y bajMarEncSK(p, ps, dx, sy) para seguir la caída a la profundidad p)
     fondo: general, llegan, quiosco, cartel, ciudad, ras
     bajamar: revelacion, puerta, entrada, cartel, general, numero, calle, colas, vertical, dispensador, marcador, tablon, papel,
              ventanilla, farola, aduana
     borde: general, ski, abismo, ciudad, brusca, alto
   BANCO DE PRUEBAS: bajPruebaSK(sitio, t, o) (o.plano, o.ski, o.brusca, o.pliego, o.puestos, o.sentado) → cap4/pruebas/bajamar.js

   RENDIMIENTO (1280 × 720, ms de JS por cuadro con window.__perf; hoja pruebas/out/hoja_bajamar.png):
     mar 2–4 ms · fondo 5–8 · bajamar 7–11 (13 con el tablón en primer término) · borde 4–8.
   Y UN TOPE QUE NO ES DE JS: cada lienzo DISTINTO que se dibuja en un cuadro cuenta (ancho × alto × 4 bytes: texturas, sprites y sus capas
   de niebla y de luces, los búferes de luz, el propio cuadro). Por encima de ~30 MB por cuadro el navegador se pasa de su caché y el cuadro
   salta de ~8 a ~40 ms de golpe (medido: 29 MB → 10 ms; 33 MB → 42 ms). Estos decorados gastan, solos: mar 7 MB · fondo 14 · bajamar 12–18 ·
   borde 12. Lo que queda hasta ~28 es para el reparto de la escena. Por eso los edificios llevan la niebla y las luces a media resolución,
   la segunda fila va a 8 cm por píxel y el telón lejano a 12 (pruebas/bajamar.js da los MB de cada encuadre).
   LA CARGA: en el capítulo 4 (existe SKBAJ) se pinta todo en la carga (~1,5 s); en otro capítulo nada: cada sitio se pinta al usarlo.
   ===================================================================== */
const BAJ_SK = {};                                    /* lo pintado (cada cosa la primera vez que se usa, o en la carga del capítulo 4) */
const PAL_BAJ_SK = {
  piedra: [[26, 44, 66], [40, 64, 86], [60, 88, 106], [86, 114, 128], [118, 144, 150], [156, 178, 176], [198, 214, 204]],
  coralR: [[70, 30, 62], [112, 44, 76], [160, 64, 88], [204, 96, 100], [234, 138, 122], [250, 186, 156], [255, 226, 200]],     /* coral rosa y salmón */
  coralM: [[40, 30, 84], [62, 46, 116], [92, 68, 150], [128, 100, 180], [170, 140, 206], [212, 190, 230]],                    /* coral malva */
  coralN: [[84, 40, 30], [128, 62, 34], [176, 92, 40], [216, 130, 56], [242, 174, 90], [255, 216, 140]],                      /* coral naranja */
  botella: [[8, 30, 34], [14, 48, 48], [22, 70, 64], [34, 96, 82], [54, 124, 102], [88, 154, 126], [136, 188, 158]],          /* verde botella: los archivadores */
  laton: [[52, 34, 18], [92, 62, 24], [138, 98, 34], [184, 138, 50], [222, 180, 76], [246, 218, 124], [255, 244, 190]],
  arena: [[58, 84, 96], [84, 110, 112], [114, 136, 126], [148, 162, 140], [182, 188, 156], [212, 212, 174], [236, 232, 196]],
  losa: [[18, 40, 58], [28, 56, 74], [42, 76, 92], [60, 98, 108], [84, 122, 126], [112, 146, 142]],
  alga: [[6, 30, 34], [10, 50, 44], [18, 76, 54], [32, 104, 62], [58, 134, 74], [98, 166, 92], [150, 200, 120]],
  algaR: [[50, 16, 40], [84, 26, 50], [124, 40, 60], [164, 62, 72], [200, 96, 92]],                                            /* alga roja */
  madera: [[28, 26, 34], [46, 40, 44], [70, 58, 54], [98, 80, 66], [130, 108, 84], [164, 140, 108]],                           /* madera hinchada */
  ambar: [[120, 60, 20], [190, 104, 30], [240, 156, 50], [255, 200, 96], [255, 232, 160], [255, 250, 220]],
  roca: [[12, 22, 40], [20, 36, 56], [32, 54, 74], [48, 76, 92], [70, 100, 110], [100, 128, 130]],
  papel: [[150, 160, 150], [190, 196, 178], [220, 222, 198], [240, 238, 216]],
};
const BAJ_TINTA_SK = [36, 58, 150], BAJ_AMBAR_SK = [255, 196, 104], BAJ_ROJO_SK = [196, 60, 66];
/* ---------- el agua según la profundidad (0: bajo la superficie … 1: el fondo oscuro; Bajamar está a .72) ---------- */
const BAJ_COL_SK = [
  { p: 0, arriba: [132, 222, 214], niebla: [56, 158, 180], abajo: [16, 92, 134], tinte: [70, 190, 200] },
  { p: .4, arriba: [58, 156, 180], niebla: [30, 110, 146], abajo: [10, 56, 100], tinte: [50, 160, 190] },
  { p: .72, arriba: [34, 116, 150], niebla: [20, 82, 118], abajo: [6, 34, 66], tinte: [40, 140, 180] },
  { p: 1, arriba: [14, 62, 100], niebla: [8, 44, 78], abajo: [2, 12, 34], tinte: [30, 100, 170] }];
function bajColSK(prof) { const L = BAJ_COL_SK; let i = 0; while (i < L.length - 2 && prof > L[i + 1].p) i++; const a = L[i], b = L[i + 1], u = clamp((prof - a.p) / (b.p - a.p));
  return { arriba: mixc(a.arriba, b.arriba, u), niebla: mixc(a.niebla, b.niebla, u), abajo: mixc(a.abajo, b.abajo, u), tinte: mixc(a.tinte, b.tinte, u) }; }
const BAJ_PROF_SK = .72;                               /* la profundidad de Bajamar (para bajAguaSK en los interiores) */
const BAJ_NIEBLA_SK = bajColSK(BAJ_PROF_SK).niebla;    /* el color con que se pierde lo lejano en la ciudad */
/* cuánto se pierde algo a z (0…1), con la distancia a la cámara */
const bajNieSK = (z, k = 1) => Math.pow(clamp((z - CAM.z - 650) / 7400), .82) * .93 * k;
/* texto en la letra pixel de la serie (5 × 7, avance 6; mayúsculas con tilde: dos filas más arriba) */
const bajAnchoSK = (s, p = 1) => s.length * 6 * p - p;
function bajTextoSK(g, s, x, y, p, col, o = {}) { if (typeof pxText !== 'function') return; const c = typeof col === 'string' ? col : cssc(col), w = bajAnchoSK(s, p), x0 = o.centro ? Math.round(x - w / 2) : x;
  if (o.sombra) pxText(g, s, x0 + p, y + p, p, typeof o.sombra === 'string' ? o.sombra : cssc(o.sombra)); pxText(g, s, x0, y, p, c); }
/* un sprite con su silueta de niebla (para perderlo con la distancia sin ctx.filter) y, si se da, su capa de luces (lo que brilla a través de la niebla) */
function bajSprSK(c, cm, ax = .5, luces = null, media = false) { const S = decSprSK(c, cm, ax), w = media ? Math.ceil(c.width / 2) : c.width, h = media ? Math.ceil(c.height / 2) : c.height;
  S.nie = decLienzoSK(w, h, g => { g.imageSmoothingEnabled = true; g.drawImage(c, 0, 0, w, h); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssc(BAJ_NIEBLA_SK); g.fillRect(0, 0, w, h); });
  if (luces) S.luces = media ? bajMedioSK(luces) : luces; S.media = media; return S; }
/* un lienzo a la mitad (para las capas de niebla y de luces de las piezas grandes, y para lo que solo se ve de lejos): cada lienzo DISTINTO
   que se dibuja en un cuadro cuenta para el tope de ~30 MB (ancho × alto × 4) a partir del cual el cuadro pasa de ~8 a ~40 ms */
function bajMedioSK(c) { return decLienzoSK(Math.ceil(c.width / 2), Math.ceil(c.height / 2), (g, w, h) => { g.imageSmoothingEnabled = true; g.drawImage(c, 0, 0, w, h); }); }
function bajBillSK(S, x, y, z, o = {}) { if (z - CAM.z < 12) return; ctx.save(); ctx.imageSmoothingEnabled = false; bill(S, x, y, z, o); const f = bajNieSK(z, o.niebla ?? 1); if (S.media) ctx.imageSmoothingEnabled = true;
  if (f > .02 && S.nie) bill({ c: S.nie, box: S.box }, x, y, z, { ...o, a: f * (o.a ?? 1) });
  if (S.luces && (o.luces ?? 1) > .01) { ctx.globalCompositeOperation = 'lighter'; bill({ c: S.luces, box: S.box }, x, y, z, { ...o, a: (o.luces ?? 1) * (.16 + .84 * f) * (o.a ?? 1) }); }
  ctx.restore(); }
/* contorno oscuro alrededor de lo pintado (un píxel), para que una pieza se recorte sobre el azul */
function bajContornoSK(c, col = [8, 22, 38]) { const w = c.width, h = c.height, g = c.getContext('2d'), im = g.getImageData(0, 0, w, h), d = im.data, A = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) A[i] = d[i * 4 + 3] > 40 ? 1 : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (A[i]) continue; if ((x > 0 && A[i - 1]) || (x < w - 1 && A[i + 1]) || (y > 0 && A[i - w]) || (y < h - 1 && A[i + w])) { d[i * 4] = col[0]; d[i * 4 + 1] = col[1]; d[i * 4 + 2] = col[2]; d[i * 4 + 3] = 255; } }
  g.putImageData(im, 0, 0); return c; }

/* =====================================================================
   EL AGUA DE TODO EL CAPÍTULO
   ===================================================================== */
/* un rayo de luz: una cuña blanda (estrecha arriba, ancha abajo) que se apaga al bajar */
function bajRayoPintaSK() { if (BAJ_SK.rayo) return BAJ_SK.rayo; const w = 96, h = 256;
  return (BAJ_SK.rayo = decPixSK(w, h, (x, y) => { const v = (y + .5) / h, hw = lerp(.22, 1, v) * w / 2, u = Math.abs(x + .5 - w / 2) / hw; if (u >= 1) return null;
    const a = Math.pow(Math.cos(u * PI / 2), 1.6) * sm(v / .1) * Math.pow(1 - v, 1.25) * (.8 + .2 * Math.sin(u * 9 + v * 3)); return [206, 246, 238, Math.round(150 * a)]; })); }
/* las cáusticas: una red de líneas de luz (bordes de Voronoi ondulados), que se repite sin costura */
function bajCausPintaSK() { if (BAJ_SK.caus) return BAJ_SK.caus; const N = 384, G = 12, P = new Float32Array(G * G * 2); for (let i = 0; i < G * G; i++) { P[i * 2] = hsh(i, 71); P[i * 2 + 1] = hsh(i, 72); }
  const c = decPixSK(N, N, (px, py) => { const a = px / N * TAU, b = py / N * TAU, X = (px / N + .022 * Math.sin(b * 3 + 1) + .012 * Math.sin(a * 5 + b * 2)) * G, Y = (py / N + .022 * Math.sin(a * 2 + 2) + .012 * Math.sin(b * 4 - a * 3)) * G, cx = Math.floor(X), cy = Math.floor(Y); let f1 = 9, f2 = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const gx = cx + i, gy = cy + j, k = (((gy % G) + G) % G) * G + (((gx % G) + G) % G), dx = gx + P[k * 2] - X, dy = gy + P[k * 2 + 1] - Y, d = Math.sqrt(dx * dx + dy * dy); if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d; }
    const e = f2 - f1, v = Math.pow(clamp(1 - e / .16), 1.7) * .85 + clamp(1 - e / .5) * .16; return v < .02 ? null : [196, 255, 240, Math.round(255 * Math.min(1, v))]; });
  return (BAJ_SK.caus = decTexSK(c, 10)); }
/* una burbuja en píxeles: aro, brillo arriba a la izquierda y reflejo abajo */
function bajBurbPintaSK() { if (BAJ_SK.burb) return BAJ_SK.burb;
  return (BAJ_SK.burb = [5, 8, 12, 18, 28].map(n => decPixSK(n, n, (x, y) => { const R = n / 2 - .5, dx = x + .5 - n / 2, dy = y + .5 - n / 2, d = Math.hypot(dx, dy); if (d > R + .35) return null;
    if (d > R - (n > 12 ? 1.25 : .95)) return dx + dy > R * .5 ? [150, 214, 226, 235] : [226, 250, 250, 245];
    if (n >= 8 && Math.hypot(dx + R * .42, dy + R * .45) < Math.max(.8, R * .2)) return [255, 255, 255, 255];
    if (n >= 12 && d > R * .62 && dx > 0 && dy > 0 && dx + dy > R * .95) return [200, 244, 244, 120];
    return [170, 226, 236, n > 12 ? 30 : 46]; }))); }
const bajBurbDeSK = px => { const B = bajBurbPintaSK(); return px < 6.5 ? B[0] : px < 10 ? B[1] : px < 15 ? B[2] : px < 23 ? B[3] : B[4]; };
/* dibuja una burbuja de radio r (unidades de pantalla) en p */
function bajBurbDibSK(p, r, a = 1) { const px = r * 2 * U; if (px < 1.6) { ctx.fillStyle = `rgba(214,246,246,${.8 * a})`; ctx.fillRect(p[0] - r, p[1] - r, Math.max(r * 2, 1 / U), Math.max(r * 2, 1 / U)); return; }
  ctx.globalAlpha = a; ctx.drawImage(bajBurbDeSK(px), p[0] - r, p[1] - r, r * 2, r * 2); }

/* los RAYOS desde la superficie: cuñas que salen de un punto (o.origen, px de pantalla; muy arriba = casi paralelos) y tiemblan.
   o: { k, n, origen, sem, ancho, luz: true → en la capa de luz a media resolución (barato; queda por delante de todo) } */
function bajRayosSK(t, o = {}) {
  const k = o.k ?? 1; if (k < .01) return; const S = bajRayoPintaSK(), n = o.n ?? 6, O = o.origen || [W * .28, -H * 1.3], sem = (o.sem ?? 0) * 17, enLuz = o.luz && typeof lca !== 'undefined' && lca, g = enLuz ? lca : ctx, e = enLuz ? .5 : 1;
  g.save(); g.globalCompositeOperation = 'lighter'; if (enLuz) { LUSE[0] = LDIRTY[0] = 1; }
  for (let i = 0; i < n; i++) { const h = q => hsh(i + sem, q + 40), xm = W * (-.18 + 1.36 * ((i + h(1) * .8) / n)) + Math.sin(t * (.1 + h(2) * .1) + h(3) * 9) * W * .035, an = Math.atan2(xm - O[0], H * .5 - O[1]), ca = Math.cos(an);
    const a = k * (.3 + .7 * (.5 + .5 * Math.sin(t * (.35 + h(4) * .5) + h(5) * 9))) * (.55 + .45 * h(6)); if (a < .012) continue;
    const d0 = Math.max(0, -O[1]) * .85 / ca, L = (H - O[1]) / ca * (.82 + .3 * h(7)) - d0, w = W * (.045 + .075 * h(8)) * (o.ancho ?? 1);
    g.setTransform(e, 0, 0, e, enLuz ? SHX / 2 : 0, enLuz ? SHY / 2 : 0); g.translate(O[0], O[1]); g.rotate(-an); g.globalAlpha = Math.min(1, a); g.drawImage(S, -w, d0, w * 2, L); }
  g.restore(); if (enLuz) { g.setTransform(U / 2, 0, 0, U / 2, W / 4 + SHX / 2, H / 4 + SHY / 2); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1; } else T0(); }

/* un plano horizontal con textura, como hplane, pero repartiendo las tiras solo en lo que cae en pantalla (un techo o un suelo muy cerca de la
   cámara, vistos casi de canto) y sin recorte: para capas de luz (la superficie desde abajo, las cáusticas). o: { a, paso (9) } */
function bajPlanoSK(T, x0, x1, z0, z1, y, o = {}) {
  const dy = y - CAM.y; if (Math.abs(dy) < .5) return; const K = FOC * CAM.zoom, zn = Math.max(z0, CAM.z + 12); if (zn >= z1) return;
  const Ya = PJ(0, y, z1)[1], Yn = PJ(0, y, zn)[1], Yb = dy < 0 ? Math.max(Yn, -530) : Math.min(Yn, 530); if (dy < 0 ? Ya < Yb : Ya > Yb) return;
  const n = Math.max(3, Math.min(120, Math.ceil(Math.abs(Yb - Ya) / (o.paso ?? 9)))), img = T.c, sw = img.width, sh = img.height, Xr = SW / 2 + 6 - CAM.tx;
  ctx.save(); if (o.a !== undefined) ctx.globalAlpha = o.a;
  const snap = Y => (Math.round(Y * U + H / 2 + SHY) - H / 2 - SHY) / U;
  for (let i = 0; i < n; i++) { const Y0 = snap(lerp(Ya, Yb, i / n)), Y1 = snap(lerp(Ya, Yb, (i + 1) / n)); if (Y0 === Y1) continue; const za = clamp(CAM.z + dy * K / (Y0 - CAM.ty), zn, z1), zb = clamp(CAM.z + dy * K / (Y1 - CAM.ty), zn, z1), sa = PS(za), sb = PS(zb);
    const xl = Math.max(x0, CAM.x + (-SW / 2 - 6 - CAM.tx) / Math.min(sa, sb)), xr = Math.min(x1, Math.max(CAM.x + Xr / sa, xl + (Xr - (xl - CAM.x) * sb) / sa)); if (xr <= xl) continue;
    const p0 = PJ(xl, y, za), p2 = PJ(xl, y, zb), q = PJ(xr, y, zb), w1 = Math.max(q[0] - p2[0], PJ(xr, y, za)[0] - p0[0]);
    const sx = (xl - x0) / (x1 - x0) * sw, sy = (z1 - za) / (z1 - z0) * sh, w = Math.max(.5, (xr - xl) / (x1 - x0) * sw), h = Math.max(.5, (za - zb) / (z1 - z0) * sh);
    ctx.setTransform(U * w1 / w, 0, U * (p2[0] - p0[0]) / h, U * (p2[1] - p0[1]) / h, U * p0[0] + W / 2 + SHX, U * p0[1] + H / 2 + SHY); ctx.drawImage(img, sx, sy, Math.min(w, sw - sx), Math.min(h, sh - sy), 0, 0, Math.min(w, sw - sx), Math.min(h, sh - sy)); }
  ctx.restore(); }
/* las CÁUSTICAS sobre un plano horizontal R = {x0, x1, z0, z1, y}: dos redes de luz que se cruzan despacio (se llama con el suelo ya pintado y
   antes de lo que tiene encima). La red se estira sobre R: de 3000 a 7000 cm de lado queda bien. o.k (1) */
function bajCausticasSK(t, R, o = {}) { const k = o.k ?? 1; if (k < .01 || !R) return; const T = bajCausPintaSK(), y = (R.y ?? 0) - .4, ox = Math.sin(t * .23) * 150 + Math.sin(t * .071 + 1) * 220, oz = Math.cos(t * .19) * 120 + Math.sin(t * .057) * 180, w = R.x1 - R.x0, d = R.z1 - R.z0;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true;
  bajPlanoSK(T, R.x0 + ox, R.x1 + ox, R.z0 + oz, R.z1 + oz, y, { a: .2 * k });
  bajPlanoSK(T, R.x0 - w * .13 - ox * .7, R.x1 + w * .13 - ox * .7, R.z0 - d * .1 - oz * .8, R.z1 + d * .1 - oz * .8, y, { a: .15 * k });
  ctx.restore(); }

/* las PARTÍCULAS en suspensión y las BURBUJAS sueltas que suben, por capas de distancia a la cámara: [distancia, motas, tamaño (cm), burbujas] */
const BAJ_CAPAS_SK = [[190, 6, 5, 0], [400, 12, 3.2, 1], [780, 22, 2.3, 3], [1500, 34, 1.8, 5], [2800, 46, 1.5, 6], [5200, 54, 1.3, 5]];
function bajCapaSK(t, k, kp, kb, o) {
  const [d, n, r0, nb] = BAJ_CAPAS_SK[k], z = CAM.z + d, s = PS(z), x0 = CAM.x + (-SW / 2 - CAM.tx) / s - 12, x1 = CAM.x + (SW / 2 - CAM.tx) / s + 12, y0 = CAM.y + (-500 - CAM.ty) / s - 12, y1 = CAM.y + (500 - CAM.ty) / s + 12;
  const Px = d * 1.95, Py = d * 1.15, suelo = o.suelo0 ?? 1e9, techo = o.techo ?? -1e9, bok = k < 2 ? decNieveBokehSK() : null, sem = k * 37 + (o.sem ?? 0);
  ctx.save();
  const np = Math.round(n * kp); for (let i = 0; i < np; i++) { const h = q => hsh(i + sem, q + 60), bx = h(1) * Px + t * (5 + h(3) * 9) * (o.corriente ?? 1), by = h(2) * Py + t * (2 + h(4) * 4) + Math.sin(t * (.3 + h(5) * .4) + h(6) * 9) * 9, r = Math.max(bok ? 0 : 1 / U, r0 * (.6 + h(7) * .9) * s), al = .22 + h(8) * .4;
    for (let X = bx + Math.ceil((x0 - bx) / Px) * Px; X < x1; X += Px) for (let Y = by + Math.ceil((y0 - by) / Py) * Py; Y < y1; Y += Py) { if (Y > suelo || Y < techo) continue; const p = PJ(X, Y, z);
      if (bok) { ctx.globalAlpha = al * .32; ctx.drawImage(bok, p[0] - r * 1.6, p[1] - r * 1.6, r * 3.2, r * 3.2); } else { ctx.fillStyle = `rgba(206,236,228,${al})`; ctx.fillRect(p[0], p[1], r, r); } } }
  const nbb = Math.round(nb * kb); for (let i = 0; i < nbb; i++) { const h = q => hsh(i + sem, q + 90), v = 70 + h(3) * 80, bx = h(1) * Px, by = h(2) * Py - t * v, r = (2.2 + h(4) * 4.5) * s;
    for (let X = bx + Math.ceil((x0 - bx) / Px) * Px; X < x1; X += Px) for (let Y = by + Math.ceil((y0 - by) / Py) * Py; Y < y1; Y += Py) { if (Y > suelo || Y < techo) continue; const p = PJ(X + Math.sin(Y * .03 + h(5) * 9) * 7, Y, z); bajBurbDibSK(p, r, .5 + h(6) * .35); } }
  ctx.restore();
}
/* el fondo de agua a pantalla completa: la columna que va de la luz de arriba a lo oscuro de abajo, con la bruma en el horizonte, y el
   temblor de la luz de la superficie en lo alto (o.brillo 0…1) */
function bajFondoAguaSK(t, C, o = {}) {
  const hy = clamp(decHorSK() / H, .04, .96), br = o.brillo ?? 0; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(C.arriba)); g.addColorStop(clamp(hy - .02, .03, .95), cssc(C.niebla)); g.addColorStop(Math.min(1, hy + .45), cssc(C.abajo)); g.addColorStop(1, cssc(mixc(C.abajo, [0, 4, 14], .35))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (br > .01) { const e = H / 720; for (let i = 0; i < 14; i++) { const y = (4 + i * 3.4) * e, a = .11 * br * (1 - i / 14); ctx.fillStyle = `rgba(226,255,248,${a})`; for (let x = -20 * e; x < W; x += 26 * e) { const w2 = (11 + 9 * Math.sin(t * 1.3 + x * .021 / e + i)) * e; if (w2 > 0) ctx.fillRect(x + Math.sin(t * .8 + i + x * .011 / e) * 8 * e, y, w2, 2 * e); } } }
  ctx.restore(); T0(); }
/* el tinte de profundidad (se pone al final, antes de las luces): un velo en soft-light del color del agua */
function bajVeloSK(C, prof, k = 1) { if (k > .01) tint(C.tinte, (.1 + .1 * prof) * k, 'soft-light'); }

/* =====================================================================
   bajAguaSK(t, o) → A: EL AGUA, por capas. Todo es función de t y de la cámara; nada lee la pantalla.
     o.put        la lista de profundidad (put): cada capa se mete a su distancia de la cámara, así queda por detrás o por delante de los
                  personajes. Sin o.put se pinta en el acto lo que diga o.capas: 'todas' | 'detras' | 'delante' (el corte, o.corte cm: 600).
     o.prof       0…1 la profundidad (color, fuerza de los rayos): BAJ_PROF_SK (.72) es Bajamar; 0, bajo la superficie; 1, lo hondo.
     o.fondo      true: pinta antes la columna de agua a pantalla completa (mar abierto; un interior no lo quiere). o.brillo: el temblor de arriba.
     o.suelo      {x0, x1, z0, z1, y} (o lista): las cáusticas sobre ese plano (se pintan EN EL ACTO: llama con el suelo ya pintado).
     o.rayos, o.causticas, o.particulas, o.burbujas, o.tinte   0…1 (1) la fuerza de cada cosa (0 la quita).
     o.origen     [px, py] de pantalla de donde salen los rayos (por defecto arriba a la izquierda, fuera de cuadro: [W·.28, −H·1.3]).
     o.zRayos     distancia a la cámara de los rayos de detrás (3200). o.suelo0 / o.techo: la y por debajo / por encima de la cual no hay motas
                  ni burbujas (el suelo: 0; el techo de una sala: −820…). o.fuentes: [[x, y, z, {…}], …] chorros continuos (bajBurbujasSK).
     A = { prof, col {arriba, niebla, abajo, tinte}, velo(k): el tinte final (llámalo en antesLuz, o después de flush) }
     Coste (1280 × 720): todo junto, 2–4 ms por cuadro; la mitad son las cáusticas y los
     rayos de detrás. En MB de lienzos (ver la cabecera): 1,5 (la red de cáusticas, el rayo y las burbujas).
   ===================================================================== */
function bajAguaSK(t, o = {}) {
  const prof = clamp(o.prof ?? BAJ_PROF_SK), C = bajColSK(prof), put_ = o.put, capas = o.capas || 'todas', corte = o.corte ?? 600, kr = (o.rayos ?? 1) * (1 - prof * .5), kp = o.particulas ?? 1, kb = o.burbujas ?? 1, det = capas !== 'delante', del = capas !== 'detras';
  if (o.fondo) bajFondoAguaSK(t, C, { brillo: o.brillo ?? (1 - prof) });
  if (o.suelo && (o.causticas ?? 1) > .01) for (const R of [].concat(o.suelo)) bajCausticasSK(t, R, { k: (o.causticas ?? 1) * (1 - prof * .35) });
  const ej = (z, f) => { if (put_) put_(z, f); else f(); };
  if (kr > .01 && det) ej(CAM.z + (o.zRayos ?? 3200), () => bajRayosSK(t, { k: kr * .62, n: 5, origen: o.origen, sem: 1 + (o.sem ?? 0) }));
  for (let k = BAJ_CAPAS_SK.length - 1; k >= 0; k--) { const d = BAJ_CAPAS_SK[k][0]; if (d > corte ? !det : !del) continue; if (kp > .01 || kb > .01) ej(CAM.z + d, () => bajCapaSK(t, k, kp, kb, o)); }
  if (o.fuentes) for (const [x, y, z, q] of o.fuentes) bajBurbujasSK(put_, t, x, y, z, q);
  if (kr > .01 && del) ej(CAM.z + 16, () => bajRayosSK(t, { k: kr * .5, n: 4, origen: o.origen, sem: 2 + (o.sem ?? 0), luz: true, ancho: 1.5 }));
  return { prof, col: C, velo: (k = 1) => bajVeloSK(C, prof, k * (o.tinte ?? 1)) };
}
/* =====================================================================
   bajBurbujasSK(put_, t, x, y, z, o): UN CHORRO DE BURBUJAS en un punto del mundo (y del motor: negativa hacia arriba; para la mano o la
   cabeza que devuelve skiSK, R.mano = [x, alto, z] → y = −alto). Sin estado: cada burbuja nace, sube temblando, crece un poco y se deshace.
     o.t0     el instante del golpe (una ráfaga); sin t0 es un chorro continuo (o.per: cada cuánto se repite una burbuja, 2,4 s).
     o.dur    cuánto dura la ráfaga (.5 s) · o.n (14) cuántas · o.alto (260 cm) cuánto suben antes de deshacerse · o.ancho (30) de dónde salen
     o.r (5 cm) el radio de las grandes · o.v (110 cm/s) la velocidad de subida · o.dir [vx, vy] cm/s el empujón inicial (se frena): un tajo,
     un golpe, alguien que cae · o.camino [[t, x, y, z], …]: nacen a lo largo de un recorrido (la estela de una espada: pásale la punta en
     varios instantes) · o.a (1) · o.sem · put_: la lista (se mete en z − .5) o null para pintarlo en el acto.
   Coste: ~.02 ms por burbuja viva.
   ===================================================================== */
function bajBurbujasSK(put_, t, x, y, z, o = {}) {
  const n = o.n ?? 14, C = o.camino, cont = o.t0 == null && !C, t0 = C ? C[0][0] : o.t0 ?? 0, dur = C ? Math.max(.01, C[C.length - 1][0] - t0) : o.dur ?? .5, alto = o.alto ?? 260, v0 = o.v ?? 110, per = o.per ?? 2.4, vidaMax = alto / (v0 * .6);
  if (!cont && (t < t0 || t > t0 + dur + vidaMax)) return; const zz = C ? C[0][3] : z;
  const f = () => { ctx.save(); for (let i = 0; i < n; i++) { const h = q => hsh(i + (o.sem ?? 0) * 13, q + 120), v = v0 * (.6 + h(2) * .8), vida = alto / v * (.7 + h(3) * .3); let a, X = x, Y = y, Z = z;
      if (cont) a = ((t + h(1) * per) % per + per) % per; else { const tb = t0 + h(1) * dur; a = t - tb; if (C) { let j = 0; while (j < C.length - 2 && tb > C[j + 1][0]) j++; const u = clamp((tb - C[j][0]) / Math.max(.001, C[j + 1][0] - C[j][0])); X = lerp(C[j][1], C[j + 1][1], u); Y = lerp(C[j][2], C[j + 1][2], u); Z = lerp(C[j][3], C[j + 1][3], u); } }
      if (a < 0 || a > vida || Z - CAM.z < 14) continue; const e = (1 - Math.exp(-3.2 * a)) / 3.2, u = a / vida, an = h(4) * TAU, rr = (o.ancho ?? 30) * Math.sqrt(h(5)) * .5;
      const px = X + Math.cos(an) * rr + (o.dir ? o.dir[0] * e : 0) + Math.sin(a * (4 + h(6) * 3) + h(7) * 9) * (3 + 9 * u), py = Y + Math.sin(an) * rr * .4 + (o.dir ? o.dir[1] * e : 0) - v * (a - e * .6), r = (o.r ?? 5) * (.35 + h(8) * .75) * (.8 + .5 * u) * PS(Z);
      bajBurbDibSK(PJ(px, py, Z), r, (o.a ?? 1) * Math.min(1, a * 10) * (1 - u * u * u)); }
    ctx.restore(); };
  if (put_) put_(zz - .5, f); else f();
}
/* la ARENA que se levanta cuando algo se posa en el fondo (nada cae: todo se posa): una nube baja que se abre y tarda en asentarse.
   o: { t0, r (70 cm), n (9), col, y (0, el suelo), dura (3 s) } */
function bajArenaSK(put_, t, x, z, o = {}) {
  const a = t - (o.t0 ?? 0), dura = o.dura ?? 3; if (a < 0 || a > dura) return; const f = () => { if (z - CAM.z < 20) return; const img = decTintadoSK(o.col || [196, 204, 176]), s = PS(z), R = o.r ?? 70, n = o.n ?? 9, y0 = o.y ?? 0; ctx.save();
    for (let i = 0; i < n; i++) { const h = q => hsh(i + (o.sem ?? 0) * 7, q + 150), e = 1 - Math.exp(-2.4 * a), dir = h(1) < .5 ? -1 : 1, px = x + dir * (R * .2 + R * 1.2 * h(2) * e), py = y0 - 6 - (10 + 46 * h(3)) * e + a * 3, r = R * (.3 + .5 * h(4)) * (.5 + e) * s, p = PJ(px, py, z);
      ctx.globalAlpha = .5 * Math.min(1, a * 8) * Math.pow(1 - a / dura, 1.4); ctx.drawImage(img, p[0] - r, p[1] - r * .7, r * 2, r * 1.4); }
    ctx.globalAlpha = 1; for (let i = 0; i < n * 2; i++) { const h = q => hsh(i + (o.sem ?? 0) * 7, q + 170), e = 1 - Math.exp(-3 * a), px = x + (h(1) - .5) * R * 2.6 * e, py = y0 - 4 - h(2) * 70 * e + Math.max(0, a - .5) * 14 * h(3), p = PJ(px, Math.min(y0 - 1, py), z), r = Math.max(1 / U, 2 * s);
      ctx.fillStyle = `rgba(226,230,200,${.8 * (1 - a / dura)})`; ctx.fillRect(p[0], p[1], r, r); }
    ctx.restore(); };
  if (put_) put_(z - 1, f); else f();
}

/* =====================================================================
   marAbiertoSK(put_, t, o): LA CAÍDA POR MAR ABIERTO. No hay suelo: la SUPERFICIE está en y 0 y la y del motor es la profundidad en cm
   (hacia abajo). La cámara mira hacia +z, como siempre; desde abajo se ve la superficie como un techo de luz que tiembla, con el sol.
   Quien se hunde va en (x, z) a una profundidad p: D.opcSK(x, z, p, extra) da sus opciones de skiSK / monstruoSK ({y: −p, sin sombra de
   suelo, la luz azul que crece al bajar y el filo de luz de arriba}).
     BAJ_MAR_SK: SUP 0 (la superficie) · HONDO 4200 (cm: o.prof = 1) · FONDO 4800 (la arena: no se llega; se corta a fondoSK) ·
       CHOF [0, 1500] (x, z donde entran) · SKI [0, 1500] · BRUSCA [−300, 1650] · PLIEGO [330, 1560] · MIRONES [[620, 1640], [700, 1700]]
       (los dos peces que miran pasar a Pliego: a su profundidad) · BANCOS, MEDUSAS (lo que da la escala al bajar).
     o.chof   t0 del ¡CHOF! (en BAJ_MAR_SK.CHOF), o una lista [{t, x, z, k}] (uno por cada uno que cae; k = tamaño): el fogonazo, la corona
              de espuma en la superficie, el penacho de burbujas que baja y vuelve a subir.
     o.prof   0…1: lo hondo que está el plano (color del agua, fuerza de los rayos). Si no se da, sale de la cámara: CAM.y / HONDO.
     o.rayos, o.bancos, o.medusas, o.particulas, o.burbujas (0…1), o.items, o.post, o.tono, o.temblor.
   D: { fin, luz, luzSK, prof, opcSK(x, z, p, extra), sup (0), hondo }.
   Encuadres: BAJ_ENC_SK.mar (chof, bajo, medio, hondo) y bajMarEncSK(p, ps, dx): el que sigue a quien va por la profundidad p.
   ===================================================================== */
const BAJ_MAR_SK = { SUP: 0, HONDO: 4200, FONDO: 4800, CHOF: [0, 1500], SOL: [-420, 900], SKI: [0, 1500], BRUSCA: [-300, 1650], PLIEGO: [330, 1560], MIRONES: [[620, 1640], [700, 1700]],
  MEDUSAS: [[-1500, 520, 3300, 0, 1.2], [1250, 900, 2500, 1, 1], [-820, 1480, 2300, 2, .9], [1900, 1750, 4100, 0, 1.5], [-2100, 2250, 3600, 1, 1.3], [760, 2700, 2500, 2, 1], [-1050, 3150, 2900, 0, 1.1], [1500, 3500, 3400, 1, 1.4], [-560, 3900, 2400, 2, .9]],
  BANCOS: [{ x: 0, y: 640, z: 4300, n: 46, r: 560, v: 60, sem: 1 }, { x: 1500, y: 1650, z: 3300, n: 38, r: 420, v: -74, sem: 2 }, { x: -800, y: 2650, z: 3900, n: 52, v: 64, sem: 3, fila: true }, { x: 600, y: 3500, z: 2900, n: 30, r: 380, v: -52, sem: 4 }] };
/* el encuadre que sigue a quien va por la profundidad p (ps: escala; dx: la x de la cámara; sy: dónde cae en pantalla) */
const bajMarEncSK = (p, ps = .9, dx = 0, sy = 0) => [dx, 1500, ps, p - 60, sy, 1500 - 1100 / Math.max(.3, ps), p - 20];
function bajMarPintaSK() {
  if (BAJ_SK.mar) return BAJ_SK.mar; const T = bajCausPintaSK(), N = 768;
  /* la superficie vista desde abajo: la red de luz repetida, con manchas anchas y los bordes perdidos */
  const sup = decLienzoSK(N, N, g => { g.fillStyle = g.createPattern(T.c, 'repeat'); g.fillRect(0, 0, N, N); g.globalCompositeOperation = 'lighter'; const r = mulberry32(4107);
    for (let i = 0; i < 26; i++) { const x = r() * N, y = r() * N, R = 40 + r() * 110, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, 'rgba(210,255,246,.2)'); gr.addColorStop(1, 'rgba(210,255,246,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
    g.globalCompositeOperation = 'destination-in'; const gr = g.createRadialGradient(N / 2, N / 2, N * .25, N / 2, N / 2, N * .5); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, N, N); });
  const sol = decLienzoSK(256, 256, g => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,244,1)'); gr.addColorStop(.12, 'rgba(236,255,244,.85)'); gr.addColorStop(.4, 'rgba(170,244,236,.32)'); gr.addColorStop(1, 'rgba(120,230,230,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
  /* las medusas: campana translúcida con su borde, puntos de luz y los hilos */
  const med = [[[255, 170, 200], [255, 226, 236]], [[150, 220, 255], [226, 246, 255]], [[196, 170, 255], [236, 226, 255]]].map(([c1, c2], q) => { const w = 30, h = 46; return decSprSK(decPixSK(w, h, (x, y) => { const cx = w / 2, dx = (x + .5 - cx) / 13, dy = (y - 15) / 14;
    if (y <= 15) { const d = Math.hypot(dx, dy); if (d > 1) return null; if (d > .84) return [...c2, 230]; if (Math.hypot(dx + .3, dy + .45) < .2) return [255, 255, 255, 220]; return [...c1, Math.abs(dx) % .4 < .06 ? 170 : 110]; }
    if (y <= 18) return Math.abs(dx) < 1 && (x + q) % 3 !== 0 ? [...c2, 200] : null;
    const k = Math.round((x - 3) / 4), hx = 3 + k * 4 + Math.round(Math.sin(y * .32 + k * 1.7 + q) * 1.6), L = 20 + ((k * 7 + q * 3) % 5) * 5; if (k >= 0 && k <= 6 && x === hx && y - 18 < L) return [...c1, Math.round(190 * (1 - (y - 18) / L)) + 30]; return null; }), 3, .5); });
  return (BAJ_SK.mar = { sup: decTexSK(sup, 12.5), sol, med });
}
/* un banco de peces lejano (siluetas): en nube o en fila de a uno */
function bajBancoSK(t, B, C, k) {
  if (B.z - CAM.z < 200) return; const span = 11000, cx = B.x + ((((t + 60) * B.v + B.sem * 2300) % span) + span) % span - span / 2, dir = B.v > 0 ? 1 : -1, osc = mixc(C.abajo, [4, 16, 34], .35), n = Math.round(B.n * k); ctx.save();
  for (let j = 0; j < n; j++) { const h = q => hsh(j + B.sem * 31, q + 200); let x, y, z = B.z;
    if (B.fila) { x = cx - dir * j * 52; y = B.y + Math.sin(x * .0042 + t * .3) * 130 + Math.sin(x * .011) * 30; }
    else { const an = h(1) * TAU, rr = Math.sqrt(h(2)) * B.r; x = cx + Math.cos(an) * rr + Math.sin(t * .7 + h(3) * 9) * 40; y = B.y + Math.sin(an) * rr * .34 + Math.sin(t * 1.1 + x * .006) * 26; z = B.z + (h(4) - .5) * B.r; }
    const s = PS(z), p = PJ(x, y, z); if (p[0] < -SW / 2 - 20 || p[0] > SW / 2 + 20 || p[1] < -520 || p[1] > 520) continue; const L = (B.fila ? 30 : 22 + h(5) * 12) * s, hh = Math.max(1 / U, L * .36), fl = Math.sin(t * 2.3 + h(6) * 40) > .9;
    ctx.fillStyle = fl ? 'rgba(190,236,236,.8)' : cssc(osc, .75 - .3 * bajNieSK(z)); ctx.fillRect(p[0] - L / 2, p[1] - hh / 2, L, hh); ctx.fillRect(p[0] - dir * (L / 2 + L * .28), p[1] - hh * .75 + (Math.sin(t * 9 + j) > 0 ? hh * .2 : 0), L * .3, hh * 1.5);
    if (B.fila && L * U > 5) { ctx.fillStyle = 'rgba(150,40,50,.8)'; ctx.fillRect(p[0] + dir * L * .18, p[1] + hh * .5, Math.max(1 / U, L * .12), hh * .8); } }
  ctx.restore();
}
/* el ¡CHOF! de un cuerpo que entra en e = {t, x, z, k}: corona de espuma, nube blanca y penacho de burbujas que baja y vuelve a subir */
function bajChofSK(put_, t, e) {
  const a = t - e.t; if (a < -.02 || a > 5.2 || e.z - CAM.z < 40) return; const k = e.k ?? 1, x = e.x, z = e.z;
  if (a < .6) { const p = PJ(x, 40, z), s = PS(z), f = Math.exp(-a * 6); LGF(p[0], p[1], 520 * k * s, '226,255,250', .75 * f); LGT(p[0], p[1], 1500 * k * s, '150,236,236', .4 * f); }
  put_(z + 420, () => { const s = PS(z), c = PJ(x, .6, z), ap = clamp(Math.abs(CAM.y) / Math.max(60, z - CAM.z) * 1.05, .04, 1); ctx.save();
    /* la mancha blanca de la entrada en la superficie (vista desde abajo) y los anillos de espuma que se abren */
    { const R = k * (120 + 360 * (1 - Math.exp(-2.2 * a))) * s, al = Math.min(1, a * 12) * Math.pow(clamp(1 - a / 2.4), 1.2); if (al > .01) { ctx.globalAlpha = al; ctx.drawImage(bajMarPintaSK().sol, c[0] - R, c[1] - R * ap, R * 2, R * 2 * ap); ctx.globalAlpha = 1; } }
    for (let j = 0; j < 4; j++) { const aj = a - j * .2; if (aj <= 0) continue; const R = k * (60 + (560 - j * 40) * (1 - Math.exp(-1.4 * aj))), al = clamp(1 - aj / (3 - j * .5)); if (al <= 0) continue;
      const P = poly3(Array.from({ length: 48 }, (_, i) => { const an = i / 48 * TAU, rr = R * (1 + .025 * Math.sin(an * 11 + j * 2 + e.t * 3) + .02 * Math.sin(an * 23 + aj * 2)); return [x + Math.cos(an) * rr, .6, z + Math.sin(an) * rr]; })); if (!P) continue;
      ctx.strokeStyle = `rgba(244,255,252,${al * (j ? .4 : .7)})`; ctx.lineWidth = Math.max(1.5 / U, (20 - j * 4) * k * s * (.35 + .65 * al)); ctx.setLineDash([(14 + j * 9 + 20 * hsh(j, e.t)) * s, (9 + j * 6) * s]); ctx.lineDashOffset = (aj * 24 + j * 31) * s; ctx.stroke(P); }
    ctx.setLineDash([]);
    /* espumarajos sueltos en la superficie */
    for (let i = 0; i < 40; i++) { const h = q => hsh(i + e.t * 5, q + 210), an = h(1) * TAU, R = k * (40 + 560 * h(2)) * (1 - Math.exp(-1.6 * a)), al = clamp(1 - a / (1.6 + 1.6 * h(3))); if (al <= 0) continue; const p = PJ(x + Math.cos(an) * R, .6, z + Math.sin(an) * R), r = (5 + 9 * h(4)) * k * PS(z + Math.sin(an) * R);
      ctx.fillStyle = `rgba(246,255,252,${al * .8})`; ctx.fillRect(p[0] - r, p[1] - r * ap, r * 2, Math.max(1 / U, r * 2 * ap)); }
    ctx.restore(); });
  put_(z - 1, () => { const s = PS(z), img = decTintadoSK([232, 252, 250]); ctx.save();
    /* la nube de espuma bajo la entrada */
    for (let i = 0; i < 11; i++) { const h = q => hsh(i + e.t * 7, q + 230), ee = 1 - Math.exp(-2.2 * a), an = h(1) * TAU, px = x + Math.cos(an) * 190 * k * h(2) * ee, py = 20 + (40 + 260 * h(3)) * k * ee * Math.exp(-a * .35), r = (70 + 110 * h(4)) * k * (.5 + ee) * s, p = PJ(px, py, z);
      ctx.globalAlpha = .55 * Math.min(1, a * 9) * Math.pow(clamp(1 - a / 2.6), 1.3); ctx.drawImage(img, p[0] - r, p[1] - r, r * 2, r * 2); }
    /* el penacho */
    const n = Math.round(84 * k); for (let i = 0; i < n; i++) { const h = q => hsh(i + e.t * 13, q + 250), ang = (h(1) - .5) * 1.1, v0 = (520 + 1300 * h(2)) * Math.sqrt(k), ee = (1 - Math.exp(-3.4 * a)) / 3.4, sube = a > .25 ? 100 * Math.pow(a - .25, 1.12) * (.55 + .9 * h(4)) : 0, y = Math.cos(ang) * v0 * ee - sube; if (y < 3) continue;
      const zz = z + (h(3) - .5) * v0 * ee * .5, px = x + Math.sin(ang) * v0 * ee * .8 + Math.sin(a * (3 + h(5) * 4) + h(6) * 9) * (4 + 10 * a), r = (3 + 15 * h(7) * h(7)) * k * (.8 + .12 * a) * PS(zz);
      bajBurbDibSK(PJ(px, y, zz), r, clamp(y / 30) * clamp(1.15 - a / 4.6)); }
    ctx.restore(); });
}
function marAbiertoSK(put_, t, o = {}) {
  const Q = BAJ_MAR_SK, Pt = bajMarPintaSK(); lightsBegin(); T0(); if (o.temblor && typeof tiembleSK === 'function') tiembleSK(t, o.temblor);
  const prof = clamp(o.prof ?? CAM.y / Q.HONDO), C = bajColSK(prof), kS = Math.exp(-Math.max(0, CAM.y) / 1500), kr = (o.rayos ?? 1) * Math.pow(1 - prof, 1.2);
  /* la columna de agua; arriba, más clara cuanto más cerca de la superficie */
  bajFondoAguaSK(t, { ...C, arriba: mixc(C.arriba, [170, 240, 228], kS * .55) }, { brillo: 0 });
  /* la superficie desde abajo (un techo en y 0): dos redes de luz que se cruzan, y la bruma que la pierde hacia el horizonte */
  if (kS > .03 && CAM.y > 4) { const ox = Math.sin(t * .31) * 210 + t * 22 % 800, oz = Math.cos(t * .27) * 170, kF = clamp(1.4 - CAM.y / 900);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; bajPlanoSK(Pt.sup, -5200 + ox, 4400 + ox, -900 + oz, 8700 + oz, 0, { a: .62 * kS }); bajPlanoSK(Pt.sup, -4300 - ox * .8, 5300 - ox * .8, -300 - oz, 9900 - oz, 0, { a: .44 * kS });
    /* de cerca, la red fina (olas pequeñas) */
    if (kF > .02) { const fx = Math.round(CAM.x / 1500) * 1500 + Math.sin(t * .5) * 60, fz = CAM.z + 1300 + Math.cos(t * .43) * 50; bajPlanoSK(Pt.sup, fx - 1700, fx + 1700, fz - 1700, fz + 1700, 0, { a: .5 * kS * kF }); }
    ctx.restore();
    const hy = decHorSK(); if (hy > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const y0 = Math.max(0, hy - H * .16), g = ctx.createLinearGradient(0, y0, 0, hy); g.addColorStop(0, cssc(C.niebla, 0)); g.addColorStop(1, cssc(C.niebla, .96)); ctx.fillStyle = g; ctx.fillRect(0, y0, W, hy - y0 + 1); ctx.restore(); T0(); } }
  /* el sol: su mancha en la superficie, delante y arriba; de ahí salen los rayos */
  const sp = PJ(CAM.x + Q.SOL[0], 0, CAM.z + Q.SOL[1]), sps = PS(CAM.z + Q.SOL[1]), spx = toPx(sp);
  if (kS > .03 && sp[1] > -1700) { const R = 760 * sps * (.7 + .5 * (1 - kS)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, kS * 1.1) * (.9 + .1 * Math.sin(t * 2.3)); ctx.drawImage(Pt.sol, sp[0] - R, sp[1] - R * .5, R * 2, R); ctx.restore(); }
  const origen = [spx[0], Math.min(spx[1], -H * .12)];
  if (kr > .01) { put_(CAM.z + 2900, () => bajRayosSK(t, { k: kr * .8, n: 7, origen, sem: 3 })); put_(CAM.z + 18, () => bajRayosSK(t, { k: kr * .55, n: 5, origen, sem: 4, luz: true, ancho: 1.4 })); }
  /* lo que da la escala al bajar: bancos de peces y medusas, cada cosa a su profundidad */
  const kbk = o.bancos ?? 1; if (kbk > .01) for (const B of Q.BANCOS) put_(B.z, () => bajBancoSK(t, B, C, kbk));
  if ((o.medusas ?? 1) > .01) Q.MEDUSAS.forEach(([x, y, z, q, k], i) => put_(z, () => { if (z - CAM.z < 60) return; const S = Pt.med[q], s = PS(z) * k, ph = t * (1.1 + hsh(i, 5) * .5) + i * 2, pu = Math.sin(ph), p = PJ(x + Math.sin(t * .17 + i) * 60, y - 14 * Math.sin(ph - 1.2) - ((t * 5 + i * 40) % 160), z);
    if (p[1] < -620 || p[1] > 560 || Math.abs(p[0]) > SW / 2 + 80) return; const w = 90 * s * (1 + .13 * pu), h = 138 * s * (1 - .1 * pu); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = (.62 - .3 * bajNieSK(z)) * (o.medusas ?? 1); ctx.drawImage(S.c, p[0] - w / 2, p[1] - h * .33, w, h); ctx.restore();
    LGT(p[0], p[1], 150 * s, q === 0 ? '255,170,200' : q === 1 ? '150,220,255' : '196,170,255', .1 * (1 - bajNieSK(z))); }));
  /* los ¡CHOF! */
  const chofs = o.chof == null ? [] : [].concat(o.chof).map(c => typeof c === 'number' ? { t: c, x: Q.CHOF[0], z: Q.CHOF[1], k: 1 } : { x: Q.CHOF[0], z: Q.CHOF[1], k: 1, ...c });
  for (const e of chofs) bajChofSK(put_, t, e);
  /* las motas y las burbujas sueltas (nada por encima de la superficie) */
  bajAguaSK(t, { put: put_, prof, rayos: 0, techo: 2, particulas: o.particulas, burbujas: o.burbujas, sem: 5 });
  const fin = decCierreSK(o, { tono: mixc([214, 246, 240], [176, 214, 240], Math.round(prof * 8) / 8).map(Math.round), vig: .62 + .2 * Math.round(prof * 8) / 8,   /* a escalones: postFx rehace su viñeta (~10 ms) cada vez que cambia el tono */
     antesLuz: () => { bajVeloSK(C, prof, o.tinte ?? 1); if (o.antesLuz) o.antesLuz(); } });
  const kd = p => clamp(p / Q.HONDO), luz = (x, y, z) => ({ k: .5 - .25 * kd(y), col: mixc([170, 240, 236], [70, 130, 200], kd(y)) });
  const D = { fin, luz, prof, sup: Q.SUP, hondo: Q.HONDO, chofs };
  D.opcSK = (x, z, p = 0, ex = {}) => { const u = kd(p); return { y: -p, sombra: false, luz: [1 - .26 * u, { col: mixc([90, 200, 214], [40, 100, 190], u), a: .1 + .12 * u, modo: 'screen' }], borde: { col: [200, 250, 240], a: .6 * (1 - .65 * u), lado: 'arriba' }, ...ex }; };
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   PIEZAS QUE COMPARTEN LOS SITIOS: algas, rocas, corales, el telón de la ciudad lejana
   ===================================================================== */
/* pintar en un lienzo de píxeles: un rectángulo liso y un rectángulo tramado con una rampa (fv(i, j) → 0…1, en píxeles del rectángulo) */
function bajRSK(g, x, y, w, h, col) { g.fillStyle = typeof col === 'string' ? col : cssc(col, col[3] ?? 1); g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
function bajTramaSK(g, x, y, w, h, R, fv) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w < 1 || h < 1) return; const im = g.createImageData(w, h), d = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = decRampaSK(R, fv(i, j), x + i, y + j), k = (j * w + i) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255; }
  g.putImageData(im, x, y); }
/* un alga gigante (kelp): el tallo que serpentea, las hojas alternas con su vejiga y la punta. cm por píxel: 4 */
function bajKelpPintaSK(sem, alto = 700, roja = false) {
  const cm = 4, w = 56, h = Math.round(alto / cm), r = mulberry32(sem), P = roja ? PAL_BAJ_SK.algaR : PAL_BAJ_SK.alga, n = P.length - 1, sx = y => w / 2 + Math.sin(y * .05 + sem) * 6 * (1 - y / h * .3) + Math.sin(y * .13 + sem * 2) * 2;
  const c = decLienzoSK(w, h, g => { const pt = (x, y, k) => { g.fillStyle = cssc(P[clamp(Math.round(k), 0, n)]); g.fillRect(Math.round(x), Math.round(y), 1, 1); };
    /* las hojas (de abajo arriba; las de detrás, más oscuras) */
    let lado = r() < .5 ? -1 : 1; for (let y = h - 8; y > 6; y -= 5 + r() * 5) { lado = -lado; const u = 1 - y / h, L = (13 + r() * 9) * (1 - u * .45), x0 = sx(y), cae = .25 + r() * .5, tono = 2 + r() * 1.6 + u * 1.2;
      for (let l = 0; l < L; l++) { const f = l / L, anc = Math.max(1, Math.round((1 - Math.abs(f - .42) * 1.7) * 3.4)), px = x0 + lado * (1 + l), py = y - l * cae - Math.sin(f * PI) * 3 + f * f * 5; for (let q = 0; q < anc; q++) pt(px, py + q - anc / 2, tono + (q === 0 ? 1.2 : q === anc - 1 ? -1 : 0) - (lado < 0 ? .6 : 0)); }
      pt(x0 + lado, y - 1, n); pt(x0 + lado, y, n - 1); }
    /* el tallo */
    for (let y = h - 1; y > 3; y--) { const x = sx(y); pt(x, y, 1); pt(x + 1, y, 2.6); }
    for (let l = 0; l < 6; l++) { pt(sx(4) + l * .4, 4 - l * .7, 4); } });
  const S = bajSprSK(c, cm, .5); S.tramos = Math.max(4, Math.round(h / 22)); S.amp = alto * .045; return S;
}
/* una mata de pradera marina (cintas) */
function bajMataPintaSK(sem, alto = 110, n = 12, ancho = 70) {
  const cm = 2.6, w = Math.round(ancho / cm) + 12, h = Math.round(alto / cm), r = mulberry32(sem), P = PAL_BAJ_SK.alga;
  const c = decLienzoSK(w, h, g => { for (let k = 0; k < n; k++) { const x0 = 6 + r() * (w - 12), L = h * (.45 + r() * .55), cur = (r() - .5) * 14, tono = 1 + Math.floor(r() * 4), an = r() < .3 ? 2 : 1;
      for (let l = 0; l < L; l++) { const f = l / L; g.fillStyle = cssc(P[Math.min(P.length - 1, tono + (f > .7 ? 1 : 0))]); g.fillRect(Math.round(x0 + cur * f * f), h - 1 - l, f > .85 ? 1 : an, 1); } } });
  const S = bajSprSK(c, cm, .5); S.tramos = 3; S.amp = alto * .07; return S;
}
/* una roca con su luz de arriba, estratos, lapas y verdín (o.coral: con ramas de coral encima) */
function bajRocaPintaSK(sem, w, h, o = {}) {
  const cm = o.cm ?? 4, wp = Math.round(w / cm), hp = Math.round(h / cm), R = o.pal || PAL_BAJ_SK.roca, r = mulberry32(sem), jo = r() * 9;
  const c = decPixSK(wp, hp, (x, y) => { const u = (x + .5) / wp * 2 - 1, v = (hp - y - .5) / hp, borde = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.3)), .46) * (.82 + .2 * N2(x * .12 + jo, sem) + .12 * N2(x * .31, sem + 4)); if (v > borde) return null;
    const dn = v / Math.max(.05, borde); let l = .18 + dn * .62 + N2(x * .14 + jo, y * .14) * .2 - Math.abs(u) * .12; if (Math.abs(N2(x * .09 + jo, y * .22 + sem)) < .035) l -= .2; if (v < .1) l -= (.1 - v) * 2.4;
    const verdin = N2(x * .1 + sem, y * .16) + dn * 1.1 - .9; if (verdin > 0 && !o.limpia) return decRampaSK(PAL_BAJ_SK.alga, .25 + verdin * .7 + dn * .2, x, y);
    if (hsh(x * 5 + sem, y * 3) < .012) return [200, 214, 206]; return decRampaSK(R, l, x, y); });
  if (o.coral) { const g = c.getContext('2d'); for (let k = 0; k < (o.coral === true ? 3 : o.coral); k++) bajCoralRamaSK(g, wp * (.2 + r() * .6), hp * (.34 + r() * .2), 5 + r() * 5, -PI / 2 + (r() - .5) * .5, [PAL_BAJ_SK.coralR, PAL_BAJ_SK.coralN, PAL_BAJ_SK.coralM][(sem + k) % 3], r, 3); }
  return bajSprSK(bajContornoSK(c, [6, 18, 32]), cm, .5);
}
/* una rama de coral que se bifurca (sobre un lienzo de píxeles) */
function bajCoralRamaSK(g, x, y, L, an, P, r, n) {
  for (let l = 0; l < L; l++) { const px = x + Math.cos(an) * l, py = y + Math.sin(an) * l; g.fillStyle = cssc(P[2]); g.fillRect(Math.round(px), Math.round(py), n > 1 ? 2 : 1, 1); g.fillStyle = cssc(P[4]); g.fillRect(Math.round(px), Math.round(py), 1, 1); }
  const ex = x + Math.cos(an) * L, ey = y + Math.sin(an) * L; if (n <= 0) { g.fillStyle = cssc(P[P.length - 1]); g.fillRect(Math.round(ex), Math.round(ey), 1, 1); return; }
  bajCoralRamaSK(g, ex, ey, L * (.62 + r() * .2), an - .35 - r() * .4, P, r, n - 1); bajCoralRamaSK(g, ex, ey, L * (.62 + r() * .2), an + .35 + r() * .4, P, r, n - 1); if (r() < .4) bajCoralRamaSK(g, ex, ey, L * .6, an + (r() - .5) * .3, P, r, n - 1);
}
/* una mata de coral suelta (ramas) y un coral cerebro (media bola con surcos) */
function bajCoralPintaSK(sem, alto = 90, P = PAL_BAJ_SK.coralR) { const cm = 2.6, w = Math.round(alto * 1.3 / cm), h = Math.round(alto / cm), r = mulberry32(sem);
  return bajSprSK(bajContornoSK(decLienzoSK(w, h, g => { for (let k = 0; k < 3; k++) bajCoralRamaSK(g, w * (.34 + k * .16), h - 1, h * (.24 + r() * .1), -PI / 2 + (k - 1) * .3, P, r, 3); }), P[0]), cm, .5); }
function bajCerebroPintaSK(sem, w = 120, P = PAL_BAJ_SK.coralM) { const cm = 2.6, wp = Math.round(w / cm), hp = Math.round(w * .62 / cm);
  return bajSprSK(bajContornoSK(decPixSK(wp, hp, (x, y) => { const u = (x + .5) / wp * 2 - 1, v = (hp - y - .5) / hp, d = Math.hypot(u, v); if (d > 1) return null; const surco = Math.sin(N2(x * .16 + sem, y * .16) * 16 + u * 5) > .55; return decRampaSK(P, .25 + v * .55 - Math.abs(u) * .15 - (surco ? .22 : 0) + (v < .1 ? -.2 : 0), x, y); }), P[0]), cm, .5); }
/* dibuja un alga meciéndose: el sprite por tramos, cada uno un poco más desplazado que el de abajo (sin estado; función de t) */
function bajAlgaSK(S, x, z, t, o = {}) {
  if (z - CAM.z < 14) return; const s = PS(z) * (o.k ?? 1), p = PJ(x, o.y ?? 0, z), b = S.box, w = (b[2] - b[0]) * s, h = -b[1] * s; if (p[0] + w < -SW / 2 || p[0] - w > SW / 2 || p[1] - h > 520) return;
  const hpx = h * U, n = o.entero ? 1 : Math.max(2, Math.min(S.tramos || 4, 7, Math.ceil(hpx / 26))), ch = S.c.height, amp = (o.amp ?? S.amp ?? 12) * s, ph = t * (o.vel ?? .75) + (o.fase ?? x * .013 + z * .004), f = (o.niebla ?? 1) * bajNieSK(z), sx = o.sx ?? 1, flip = sx < 0, A = o.a ?? 1;
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = A;
  if (o.entero) { const sh = (Math.sin(ph) * .6 + (o.corr ?? .25)) * amp / h; ctx.translate(p[0], p[1]); ctx.transform(flip ? -1 : 1, 0, -sh, 1, 0, 0); ctx.drawImage(S.c, -w / 2, -h, w, h); ctx.restore(); return; }
  const soloNie = f > .93, img = soloNie ? S.nie : S.c;
  for (let i = 0; i < n; i++) { const u = (i + 1) / n, dx = (Math.sin(ph - u * 2.4) * u * u + (o.corr ?? .25) * u * u) * amp, y0 = Math.round(ch * (1 - (i + 1) / n)), y1 = Math.round(ch * (1 - i / n)), X = p[0] - w / 2 + dx, Y = p[1] - h * (i + 1) / n, hh = h / n + .6 / U;
    if (flip) { ctx.save(); ctx.translate(X + w, Y); ctx.scale(-1, 1); ctx.drawImage(img, 0, y0, S.c.width, y1 - y0, 0, 0, w, hh); if (!soloNie && f > .02) { ctx.globalAlpha = f * A; ctx.drawImage(S.nie, 0, y0, S.c.width, y1 - y0, 0, 0, w, hh); } ctx.restore(); }
    else { ctx.drawImage(img, 0, y0, S.c.width, y1 - y0, X, Y, w, hh); if (!soloNie && f > .02) { ctx.globalAlpha = f * A; ctx.drawImage(S.nie, 0, y0, S.c.width, y1 - y0, X, Y, w, hh); ctx.globalAlpha = A; } } }
  ctx.restore();
}
/* la silueta oscura de un alga para el primer término (desenfocada una vez) */
function bajSiluetaSK(S, col = [4, 22, 34], px = 3) { const c = decLienzoSK(S.c.width, S.c.height, g => { g.drawImage(S.c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cssc(col); g.fillRect(0, 0, S.c.width, S.c.height); }), B = decBorrosoSK(c, px), m = px * 2 / S.d;
  return { c: B, g: null, box: [S.box[0] - m, S.box[1] - m, S.box[2] + m, m], d: S.d, tramos: S.tramos, amp: S.amp, nie: B }; }
/* EL TELÓN DE BAJAMAR A LO LEJOS: tres filas de siluetas (torres de coral, cúpulas, archivadores, agujas) cada vez más perdidas, con sus
   ventanillas encendidas y los farolillos de los rapes (en otra capa, que brilla a través de la niebla). 8 cm por píxel: 12000 × 2560 cm */
function bajTelonPintaSK() {
  if (BAJ_SK.telon) return BAJ_SK.telon; const w = 1500, h = 320, cm = 8, r = mulberry32(5501), luces = mk(w, h), gl = luces.getContext('2d');
  const c = decLienzoSK(w, h, g => { for (let L = 0; L < 3; L++) { const col = mixc(BAJ_NIEBLA_SK, [6, 26, 50], [.2, .38, .58][L]), cl = mixc(col, [70, 150, 170], .3), hk = [1, .78, .56][L]; let x = -20;
      while (x < w) { const tipo = r(), bw = Math.round((tipo < .2 ? 12 + r() * 10 : 26 + r() * 44) * (.8 + L * .15)), bh = Math.round((tipo < .2 ? 170 + r() * 120 : 70 + r() * 170) * hk), y0 = h - bh; g.fillStyle = cssc(col); g.fillRect(x, y0, bw, bh);
        if (tipo < .2) { for (let k = 0; k < 14; k++) g.fillRect(x + k * bw / 28, y0 - 14 + k, bw - k * bw / 14, 1); g.fillRect(x + bw / 2 - 1, y0 - 26, 2, 12); }                                                /* aguja */
        else if (tipo < .45) { g.beginPath(); g.arc(x + bw / 2, y0, bw / 2, PI, TAU); g.fill(); g.fillRect(x + bw / 2 - 1, y0 - bw / 2 - 8, 2, 8); }                                                              /* cúpula */
        else if (tipo < .7) { for (let k = 0; k < 5; k++) { const cx = x + (k + .5) * bw / 5, rr = bw * (.14 + r() * .1), hh = 6 + r() * 22; g.fillRect(cx - rr * .5, y0 - hh, rr, hh); g.beginPath(); g.arc(cx, y0 - hh, rr * .8, 0, TAU); g.fill(); } }   /* coral */
        else { g.fillRect(x - 1, y0 - 2, bw + 2, 3); g.fillStyle = cssc(cl, .5); for (let yy = y0 + 8; yy < h - 4; yy += 11) g.fillRect(x + 2, yy, bw - 4, 1); }                                                    /* archivador */
        g.fillStyle = cssc(cl, .8); g.fillRect(x, y0, bw, 1); g.fillStyle = cssc(cl, .35); g.fillRect(x, y0, 1, bh);
        /* ventanillas encendidas y un farolillo */
        for (let yy = y0 + 7; yy < h - 8; yy += 8) for (let xx = x + 4; xx < x + bw - 4; xx += 6) if (r() < .17 + L * .06) { gl.fillStyle = `rgba(255,${190 + (r() * 40 | 0)},110,${.45 + L * .2})`; gl.fillRect(xx, yy, 2, 3); }
        if (r() < .5) { const lx = x + bw + 3, ly = h - 16 - r() * 10, gr = gl.createRadialGradient(lx, ly, 0, lx, ly, 13); gr.addColorStop(0, `rgba(255,214,130,${.5 + L * .15})`); gr.addColorStop(1, 'rgba(255,190,100,0)'); gl.fillStyle = gr; gl.fillRect(lx - 13, ly - 13, 26, 26); gl.fillStyle = 'rgba(255,240,190,.9)'; gl.fillRect(lx, ly, 1, 1); g.fillStyle = cssc(col); g.fillRect(lx, ly, 1, h - ly); }
        x += bw + Math.round(r() * (18 - L * 6)) - 2; }
      /* tubos entre edificios */
      g.fillStyle = cssc(cl, .6); for (let k = 0; k < 9; k++) { const tx = r() * w, ty = h - 40 - r() * 120 * hk, tw = 40 + r() * 120; g.fillRect(tx, ty, tw, 1); }
      /* la bruma entre fila y fila */
      const gr = g.createLinearGradient(0, h * .35, 0, h); gr.addColorStop(0, cssc(BAJ_NIEBLA_SK, 0)); gr.addColorStop(1, cssc(BAJ_NIEBLA_SK, .3)); g.fillStyle = gr; g.globalCompositeOperation = 'source-atop'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; } });
  const red = k => decLienzoSK(1000, 214, g => { g.imageSmoothingEnabled = true; g.drawImage(k, 0, 0, 1000, 214); });   /* a 12 cm por píxel: siempre se ve de lejos */
  return (BAJ_SK.telon = { c: red(c), luces: red(luces), w: w * cm, h: h * cm });
}
function bajTelonSK(t, x, z, o = {}) { if (z - CAM.z < 600) return; const P = bajTelonPintaSK(), s = PS(z) * (o.k ?? 1), p = PJ(x, o.y ?? 0, z), w = P.w * s, h = P.h * s;
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.drawImage(P.c, p[0] - w / 2, p[1] - h, w, h); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (o.luces ?? 1) * (.82 + .18 * Math.sin(t * 1.9) * Math.sin(t * .7)); ctx.drawImage(P.luces, p[0] - w / 2, p[1] - h, w, h); ctx.restore(); }
/* la bruma que se posa sobre el suelo hacia el horizonte (de z0, opaca, a z1, nada) */
function bajBrumaSueloSK(col, z0, z1, a = .95, y = 0) { const p0 = PJ(0, y, z0), p1 = PJ(0, y, z1); if (p1[1] <= p0[1]) return; ctx.save(); const g = ctx.createLinearGradient(0, p0[1], 0, p1[1]); g.addColorStop(0, cssc(col, a)); g.addColorStop(1, cssc(col, 0)); ctx.fillStyle = g; ctx.fillRect(-SW, p0[1] - 2, SW * 2, p1[1] - p0[1] + 2); ctx.restore(); }

/* =====================================================================
   fondoSK(put_, t, o): EL FONDO JUNTO A LA CIUDAD. Arena clara con sus ondas (suelo LLANO: y 0 en todas partes), rocas con coral, un bosque
   de algas a los lados y el QUIOSCO DE BURBUJAS; Bajamar, al fondo, entre las algas, con sus luces.
     BAJ_FONDO_SK.QUIOSCO = { x 260, z 1540 (el centro), mostrador {x0 110, x1 410, z0 1470, z1 1516, y −96} (el tablero; el frente da a la
       cámara, en z 1470), burbujero [260, 1552] (el caballito, DETRÁS del mostrador: se le ve de y −96 para arriba, hasta el toldo en y −214),
       cliente [150, 1385] (SKI, delante), techo −250, rotulo (BURBUJAS, sobre el toldo: y −296…−361), cartel (CORTESÍA 15 MIN, colgado del
       toldo: y −212…−184), bomba [470, 1545] (la máquina de latón), globos (las burbujas atadas como globos: se mecen) }.
     BAJ_FONDO_SK: SKI [150, 1385] · BRUSCA [−330, 1450] · PLIEGO [−90, 1330] (donde tocan fondo: llegan desde arriba con o.y, el alto) ·
       SENAL [−760, 2300] (el poste «BAJAMAR →») · CIUDAD {x −900, z 10500} · CAMINO: por donde se va a la ciudad (x −900 … −500, z ≥ 2600).
     o.polvo  [{t, x, z, r}]: la arena que levantan al posarse (bajArenaSK) · o.globos (1) · o.rayos, o.causticas, o.particulas, o.burbujas ·
     o.ciudad (1: la ciudad lejana y sus luces) · o.items, o.post, o.tono, o.temblor.
   D: { fin, luz, luzSK, opcSK(x, z, extra) (de pie en la arena; con extra.y, flotando a ese alto), quiosco, suelo (0), sitios }.
   ===================================================================== */
const BAJ_FONDO_PROF_SK = .6;
const BAJ_FONDO_SK = { SUELO: 0, QUIOSCO: { x: 260, z: 1540, mostrador: { x0: 110, x1: 410, z0: 1470, z1: 1516, y: -96 }, burbujero: [260, 1552], cliente: [150, 1385], techo: -250, toldo: -214, rotulo: [260, -329, 1468], cartel: [260, -198, 1466], bomba: [470, 1545],
    globos: [[118, -250, 1466, -1], [402, -250, 1466, 1], [404, -96, 1468, 1], [112, -96, 1468, -1]] },
  SKI: [150, 1385], BRUSCA: [-330, 1450], PLIEGO: [-90, 1330], SENAL: [-760, 2300], CIUDAD: { x: -900, z: 10500 }, CAMINO: { x0: -900, x1: -500, z0: 2600 },
  ROCAS: [[-1500, 2100, 0], [1250, 2500, 1], [-2300, 3500, 2], [1900, 3900, 0], [760, 1150, 3], [-1150, 1250, 3], [2500, 2000, 1], [-560, 3300, 2], [1350, 5200, 2], [-3000, 5400, 1]],
  KELP: [] };
(() => { const r = mulberry32(5601), K = BAJ_FONDO_SK.KELP;   /* el bosque: dos masas a los lados y al fondo, con un claro por donde se ve la ciudad (x −1500…−300) */
  for (let i = 0; i < 46; i++) { const lado = i % 2 ? 1 : -1, z = 1700 + r() * 5200, x = lado > 0 ? 700 + r() * 3200 + (z - 1700) * .1 : -1500 - r() * 2600 - (z - 1700) * .12; K.push([x, z, i % 5, .8 + r() * .7]); }
  for (let i = 0; i < 9; i++) K.push([-200 + r() * 900, 4200 + r() * 2600, i % 5, .9 + r() * .5]); K.push([-1750, 1250, 1, 1.25], [-2150, 1500, 3, 1.1], [1500, 1350, 2, 1.2], [2050, 1650, 0, 1.3]); })();
/* la arena: ondas, manchas, conchas y alguna estrella de mar (X, Z en cm; devuelve [r, g, b]) */
function bajArenaPxSK(X, Z, x, y, fino) {
  const n1 = N2(X * .0011, Z * .0015), n2 = N2(X * .0052 + 9, Z * .0068), rz = Math.sin((Z + n1 * 520 + Math.sin(X * .0034) * 70) * .078 + n2 * 2.4); let v = .56 + n1 * .26 + rz * .1 + n2 * .1;
  if (fino) { const g = hsh(x * 3.1 + 7, y * 1.7); if (g < .01) v += .34; else if (g > .992) v -= .3; if (rz > .86) v += .08; }
  const hierba = N2(X * .0023 + 40, Z * .0031) - .3; if (hierba > 0) { const k = Math.min(1, hierba * 4); return mixc(decRampaSK(PAL_BAJ_SK.arena, v - k * .16, x, y), decRampaSK(PAL_BAJ_SK.alga, .5 + n2 * .3, x, y), k * (hsh(x, y + 77) < .5 ? .34 : .2)); }
  return decRampaSK(PAL_BAJ_SK.arena, v, x, y);
}
function bajFondoPintaSK() {
  if (BAJ_SK.fondo) return BAJ_SK.fondo; const Rc = { x0: -2700, x1: 2700, z0: -420, z1: 5100 }, Rl = { x0: -14000, x1: 14000, z0: -1500, z1: 15000 }, P = {};
  const cerca = setSueloPintaSK(Rc, 6, (X, Z, x, y) => bajArenaPxSK(X, Z, x, y, true), (g, w, h) => {
    /* estrellas de mar, conchas y piedras, pintadas en planta */
    const r = mulberry32(5611), at = (X, Z) => [(X - Rc.x0) / 6, (Rc.z1 - Z) / 6];
    for (let i = 0; i < 70; i++) { const [x, y] = at(Rc.x0 + r() * 5400, Rc.z0 + r() * 5500), q = r(); if (q < .25) { const col = cssc([[214, 96, 80], [236, 150, 70], [170, 100, 180]][i % 3]); g.fillStyle = col; for (let k = 0; k < 5; k++) { const an = k / 5 * TAU + i; for (let l = 0; l < 5; l++) g.fillRect(Math.round(x + Math.cos(an) * l), Math.round(y + Math.sin(an) * l * .8), l < 2 ? 2 : 1, 1); } }
      else if (q < .6) { g.fillStyle = 'rgb(232,226,204)'; g.fillRect(x, y, 3, 2); g.fillStyle = 'rgb(170,160,150)'; g.fillRect(x, y + 2, 3, 1); g.fillStyle = 'rgb(250,246,232)'; g.fillRect(x, y, 1, 1); }
      else { g.fillStyle = cssc(PAL_BAJ_SK.roca[2 + (i % 3)]); g.fillRect(x, y, 4 + (i % 3), 3); g.fillStyle = cssc(PAL_BAJ_SK.roca[5]); g.fillRect(x, y, 3, 1); g.fillStyle = 'rgba(20,40,60,.45)'; g.fillRect(x - 1, y + 3, 6, 1); } } });
  P.cerca = { T: decTexSK(cerca, 6), R: Rc };
  P.lejos = { T: decTexSK(setSueloPintaSK(Rl, 28, (X, Z, x, y) => bajArenaPxSK(X, Z, x, y, false)), 28), R: Rl };
  P.kelp = [bajKelpPintaSK(5621, 760), bajKelpPintaSK(5622, 560), bajKelpPintaSK(5623, 900), bajKelpPintaSK(5624, 640, true), bajKelpPintaSK(5625, 430)];
  P.sil = [bajSiluetaSK(P.kelp[2]), bajSiluetaSK(P.kelp[0])];
  P.matas = [bajMataPintaSK(5631, 110, 12), bajMataPintaSK(5632, 70, 9, 50), bajMataPintaSK(5633, 150, 14, 90)];
  P.rocas = [bajRocaPintaSK(5641, 520, 300, { coral: 3 }), bajRocaPintaSK(5642, 760, 420, { coral: 2 }), bajRocaPintaSK(5643, 380, 520, {}), bajRocaPintaSK(5644, 220, 110, { coral: 1, cm: 2.6 })];
  P.corales = [bajCoralPintaSK(5651, 100, PAL_BAJ_SK.coralR), bajCoralPintaSK(5652, 76, PAL_BAJ_SK.coralN), bajCoralPintaSK(5653, 120, PAL_BAJ_SK.coralM), bajCerebroPintaSK(5654, 130), bajCerebroPintaSK(5655, 90, PAL_BAJ_SK.coralN)];
  Object.assign(P, bajQuioscoPintaSK());
  return (BAJ_SK.fondo = P);
}
/* EL QUIOSCO DE BURBUJAS (2,6 cm por píxel, como los personajes): la trasera (tablas, baldas con frascos de burbujas), el frente (mostrador,
   postes, toldo a rayas con su festón y el rótulo BURBUJAS encima), el cartelito CORTESÍA 15 MIN, la bomba de latón y la señal del camino */
function bajQuioscoPintaSK() {
  const cm = 2.6, MAD = PAL_BAJ_SK.madera, LAT = PAL_BAJ_SK.laton, w = 132, hF = 148, x0 = 8, x1 = 124, yS = hF - 1, yM = yS - 37, yT = yS - 96, cx = 66;   /* yM: el tablero (−96 cm); yT: el techo (−250) */
  const tablas = (g, x, y, ww, hh, osc) => bajTramaSK(g, x, y, ww, hh, MAD, (i, j) => .5 - osc + ((i % 9) === 0 ? -.22 : 0) + N2(i * .3, j * .08 + x) * .16 + (j < 1 ? .2 : 0) - j / hh * .14);
  const trasera = decLienzoSK(w, 100, g => { tablas(g, x0 + 2, 4, x1 - x0 - 4, 96, .16); bajRSK(g, x0 + 2, 4, x1 - x0 - 4, 96, [8, 20, 40, .38]);
    for (const [by, n] of [[30, 6], [56, 7]]) { bajRSK(g, x0 + 6, by, x1 - x0 - 12, 2, MAD[4]); bajRSK(g, x0 + 6, by + 2, x1 - x0 - 12, 1, MAD[1]);
      for (let k = 0; k < n; k++) { const jx = x0 + 12 + k * ((x1 - x0 - 24) / (n - 1)), rr = 4 + (k * 7 + by) % 4; g.drawImage(bajBurbPintaSK()[rr > 5 ? 3 : 2], Math.round(jx - rr), by - rr * 2, rr * 2, rr * 2); bajRSK(g, jx - 2, by - 1, 4, 1, LAT[4]); } }
    for (const px of [x0 + 2, x1 - 5]) { bajTramaSK(g, px, 2, 3, 98, LAT, (i, j) => .3 + i * .22); } });
  const frente = decLienzoSK(w, hF + 34, g => { const oy = 34;
    /* el mostrador: tablas, canto del tablero de latón, una placa */
    tablas(g, x0, oy + yM, x1 - x0, 37, 0); bajTramaSK(g, x0 - 2, oy + yM - 2, x1 - x0 + 4, 3, LAT, (i, j) => .78 - j * .22 + (i % 13 === 0 ? -.2 : 0)); bajRSK(g, x0, oy + yM + 1, x1 - x0, 1, [10, 20, 36, .5]);
    bajRSK(g, cx - 22, oy + yM + 9, 44, 15, LAT[2]); bajRSK(g, cx - 21, oy + yM + 10, 42, 13, [26, 54, 70]); bajTextoSK(g, 'AIRE', cx, oy + yM + 11, 1, LAT[5], { centro: true });
    for (let k = 0; k < 7; k++) { const bx = x0 + 3 + ((k * 37) % (x1 - x0 - 8)); bajRSK(g, bx, oy + yS - 3 - (k % 3), 2 + k % 2, 2, [176, 190, 180]); }
    bajRSK(g, x0, oy + yS, x1 - x0, 1, [10, 24, 40]);
    /* los postes de delante */
    for (const px of [x0, x1 - 4]) { bajTramaSK(g, px, oy + yT, 4, yM - yT - 2, LAT, (i, j) => .28 + i * .2 + (j % 16 === 0 ? .2 : 0)); }
    /* el toldo: el faldón a rayas con festón y, encima, el techo que sube */
    for (let x = x0 - 6; x < x1 + 6; x++) { const raya = Math.floor((x - x0 + 6) / 8) % 2, col = raya ? [206, 84, 86] : [238, 226, 198], fe = 11 + Math.round(Math.abs(Math.sin((x - x0 + 6) / 8 * PI)) * 4);
      for (let y = 0; y < fe; y++) bajRSK(g, x, oy + yT + y, 1, 1, mixc(col, [20, 50, 90], .1 + y * .022 + ((x + y) % 2 ? .04 : 0)));
      const hh = 16 - Math.round(Math.abs(x - cx) * .1); for (let y = 1; y <= hh; y++) bajRSK(g, x + Math.round((cx - x) * y / 90), oy + yT - y, 1, 1, mixc(col, [170, 240, 236], .12 + y * .012)); }
    bajRSK(g, x0 - 6, oy + yT, x1 - x0 + 12, 1, [250, 244, 226]);
    /* el rótulo, sobre el techo */
    const ry = oy + yT - 43; bajRSK(g, cx - 54, ry, 108, 25, LAT[1]); bajTramaSK(g, cx - 53, ry + 1, 106, 23, [[16, 44, 66], [22, 58, 82], [30, 74, 98]], (i, j) => .5 + N2(i * .2, j * .3) * .4); bajRSK(g, cx - 53, ry + 1, 106, 1, LAT[5]); bajRSK(g, cx - 53, ry + 23, 106, 1, LAT[3]);
    bajTextoSK(g, 'BURBUJAS', cx, ry + 2, 2, [255, 236, 170], { centro: true, sombra: [10, 26, 44] });
    for (const sx of [cx - 50, cx + 46]) { bajRSK(g, sx, ry + 25, 3, 5, LAT[2]); }
    for (let k = 0; k < 9; k++) g.drawImage(bajBurbPintaSK()[k % 2], cx - 56 + k * 13.5, ry - 6 - (k % 2) * 2); });
  const cartel = decLienzoSK(97, 15, g => { bajRSK(g, 0, 0, 97, 15, LAT[2]); bajRSK(g, 1, 1, 95, 13, [236, 230, 204]); bajRSK(g, 1, 13, 95, 1, [190, 184, 160]); bajTextoSK(g, 'CORTESÍA 15 MIN', 48, 2, 1, BAJ_TINTA_SK, { centro: true }); });
  /* la bomba: un depósito de latón con su manómetro, la rueda y el tubo que sube */
  const bomba = decLienzoSK(40, 70, g => { bajTramaSK(g, 8, 26, 24, 42, LAT, (i, j) => .25 + Math.sin(i / 24 * PI) * .55 + (j % 14 === 0 ? -.2 : 0) + (i < 6 ? .1 : 0)); bajTramaSK(g, 10, 20, 20, 6, LAT, (i, j) => .3 + Math.sin(i / 20 * PI) * .5 + (3 - j) * .05); bajRSK(g, 6, 67, 28, 3, LAT[1]);
    bajRSK(g, 18, 4, 3, 17, LAT[3]); bajRSK(g, 19, 4, 1, 17, LAT[5]); bajRSK(g, 18, 2, 12, 3, LAT[3]); bajRSK(g, 28, 0, 3, 3, LAT[4]);
    for (let a = 0; a < 20; a++) { const an = a / 20 * TAU; bajRSK(g, 20 + Math.cos(an) * 6, 40 + Math.sin(an) * 6, 1, 1, LAT[1]); } bajRSK(g, 16, 36, 9, 9, [240, 238, 220]); bajRSK(g, 20, 40, 4, 1, BAJ_ROJO_SK); bajRSK(g, 20, 37, 1, 4, [30, 30, 40]);
    for (let a = 0; a < 12; a++) { const an = a / 12 * TAU; bajRSK(g, 33 + Math.cos(an) * 5, 54 + Math.sin(an) * 5, 1, 1, BAJ_ROJO_SK); } bajRSK(g, 32, 53, 3, 3, LAT[5]); });
  const senal = decLienzoSK(76, 96, g => { bajTramaSK(g, 36, 14, 4, 82, MAD, (i, j) => .3 + i * .14); for (let k = 0; k < 50; k++) bajRSK(g, 4 + k + (k > 40 ? (k - 40) * 0 : 0), 4, 1, 17, MAD[3 + (k % 7 === 0 ? -1 : 0)]);
    for (let k = 0; k < 9; k++) { bajRSK(g, 54 + k, 4 - 0 + k, 1, 17 - k * 2, MAD[3]); } bajRSK(g, 4, 4, 50, 1, MAD[5]); bajRSK(g, 4, 20, 50, 1, MAD[1]); bajTextoSK(g, 'BAJAMAR', 9, 5, 1, [236, 240, 220]);
    bajRSK(g, 12, 30, 52, 13, MAD[2]); bajRSK(g, 12, 30, 52, 1, MAD[4]); bajTextoSK(g, 'COLA 200 M', 38, 31, 1, [255, 214, 130], { centro: true, sombra: MAD[0] });
    for (let k = 0; k < 5; k++) bajRSK(g, 34 + (k * 3) % 8, 88 + k, 2, 2, PAL_BAJ_SK.alga[3]); });
  return { qTras: bajSprSK(trasera, cm, .5), qFrente: bajSprSK(bajContornoSK(frente), cm, .5), qCartel: decSprSK(cartel, cm, .5), bomba: bajSprSK(bajContornoSK(bomba), cm, .5), senal: bajSprSK(bajContornoSK(senal), cm, .5) };
}
/* un manojo de burbujas atadas como globos en (x, y, z): se mecen con el agua. lado: hacia dónde se abren */
function bajGlobosSK(t, x, y, z, lado, sem, k = 1) {
  if (z - CAM.z < 20) return; const s = PS(z), a = PJ(x, y, z); ctx.save(); ctx.imageSmoothingEnabled = false;
  for (let i = 0; i < 4; i++) { const h = q => hsh(i + sem * 9, q + 300), L = (70 + h(1) * 190) * k, r = (13 + h(2) * 22) * k, sw = Math.sin(t * (.5 + h(3) * .4) + h(4) * 9) * .16 + lado * (.12 + h(5) * .3), bx = x + Math.sin(sw) * L, by = y - Math.cos(sw) * L, b = PJ(bx, by, z), m = PJ(x + Math.sin(sw) * L * .35, y - L * .55, z);
    ctx.strokeStyle = 'rgba(214,236,230,.55)'; ctx.lineWidth = Math.max(1 / U, .9 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(m[0], m[1], b[0], b[1] + r * s); ctx.stroke(); bajBurbDibSK(b, r * s, .95); ctx.globalAlpha = 1; }
  ctx.restore();
}
function fondoSK(put_, t, o = {}) {
  const Q = BAJ_FONDO_SK, P = bajFondoPintaSK(), K = Q.QUIOSCO, prof = BAJ_FONDO_PROF_SK, C = bajColSK(prof); lightsBegin(); T0(); if (o.temblor && typeof tiembleSK === 'function') tiembleSK(t, o.temblor);
  bajFondoAguaSK(t, C, { brillo: .55 });
  /* la ciudad, al fondo, y el resplandor de sus farolas */
  const kc = o.ciudad ?? 1; if (kc > .01) { bajTelonSK(t, Q.CIUDAD.x, Q.CIUDAD.z, { a: .85 * kc, luces: kc }); const p = PJ(Q.CIUDAD.x, -500, Q.CIUDAD.z), s = PS(Q.CIUDAD.z); LGT(p[0], p[1], 5200 * s, '255,190,110', .2 * kc); }
  /* la arena: lejos (suave) y cerca (nítida), la bruma del horizonte y las cáusticas */
  { const L = P.lejos; hplane(L.T, L.R.x0, L.R.x1, L.R.z0, L.R.z1, 0); } decNitSK(() => { const G = P.cerca; hplane(G.T, G.R.x0, G.R.x1, G.R.z0, G.R.z1, 0); });
  bajBrumaSueloSK(C.niebla, 14000, 2600, .96);
  /* las rocas, los corales y las matas */
  Q.ROCAS.forEach(([x, z, q], i) => put_(z, () => { const S = P.rocas[q], w = (S.box[2] - S.box[0]) * .42; sombraContacto(x - w, x + w, z - 30, z + 30, { r: 46, a: .42, col: [10, 30, 50] }); bajBillSK(S, x, 3, z, { sx: i % 2 ? -1 : 1 });
    for (let k = 0; k < 3; k++) { const h = q2 => hsh(i * 7 + k, q2 + 310), mx = x + (h(1) - .5) * w * 3.2, mz = z - 20 - h(2) * 60; bajAlgaSK(P.matas[(i + k) % 3], mx, mz, t, { niebla: 1 }); if (k < 2) bajBillSK(P.corales[(i * 2 + k) % 5], x + (h(3) - .5) * w * 3.6, 0, z - 34 - k * 22); } }));
  for (let i = 0; i < 34; i++) { const h = q => hsh(i, q + 320), x = (h(1) - .5) * 5000, z = 700 + h(2) * 3600; if (Math.abs(x - 260) < 330 && Math.abs(z - 1500) < 260) continue; put_(z, () => { if (i % 3 === 0) bajBillSK(P.corales[i % 5], x, 0, z, { k: .7 + h(3) * .6 }); else bajAlgaSK(P.matas[i % 3], x, z, t, { k: .7 + h(3) * .7 }); }); }
  /* el bosque de algas (cada una en su z) y dos siluetas en primer término */
  Q.KELP.forEach(([x, z, q, k], i) => put_(z, () => bajAlgaSK(P.kelp[q], x, z, t, { k, sx: i % 2 ? -1 : 1 })));
  put_(CAM.z + 260, () => { const zf = CAM.z + 260, s = PS(zf), xl = CAM.x + (-SW / 2 - CAM.tx) / s, xr = CAM.x + (SW / 2 - CAM.tx) / s; bajAlgaSK(P.sil[0], xl + 22, zf, t, { k: .36, entero: true, a: .92, amp: 9 }); bajAlgaSK(P.sil[1], xr - 16, zf, t, { k: .3, entero: true, a: .92, sx: -1, amp: 9 }); });
  /* la señal del camino */
  put_(Q.SENAL[1], () => { const [x, z] = Q.SENAL; sombraContacto(x - 14, x + 14, z - 8, z + 8, { r: 16, a: .35, col: [10, 30, 50], round: true }); bajBillSK(P.senal, x, 0, z); });
  /* EL QUIOSCO: trasera, tablero, frente con el toldo y el rótulo, el cartel que cuelga, la bomba y los globos */
  { const m = K.mostrador, kg = o.globos ?? 1;
    put_(K.z + 70, () => { sombraContacto(m.x0 - 8, m.x1 + 8, m.z0, K.z + 70, { r: 40, a: .45, col: [10, 30, 50] }); bajBillSK(P.qTras, K.x, 0, K.z + 70, { niebla: 0 }); });
    put_(m.z0 + .5, () => { if (CAM.y < m.y) { const Pp = poly3([[m.x0 - 4, m.y, m.z1], [m.x1 + 4, m.y, m.z1], [m.x1 + 4, m.y, m.z0], [m.x0 - 4, m.y, m.z0]]); if (Pp) { ctx.fillStyle = cssc(PAL_BAJ_SK.laton[3]); ctx.fill(Pp); } }
      bajBillSK(P.qFrente, K.x, 0, m.z0, { niebla: 0 }); const [cx, cy, cz] = K.cartel, sw = Math.sin(t * 1.1) * .035; decBillSK(P.qCartel, cx, cy + 20, cz, { rot: sw, px: 0, py: -39 });
      /* el farolillo del quiosco: una burbuja con luz, colgada del toldo */
      const lp = PJ(K.x + 96, K.toldo + 22, m.z0), s = PS(m.z0), fl = .9 + .1 * Math.sin(t * 7) * Math.sin(t * 2.3); bajBurbDibSK(lp, 9 * s, 1); ctx.globalAlpha = 1; ctx.fillStyle = 'rgb(255,226,150)'; ctx.fillRect(lp[0] - 3 * s, lp[1] - 3 * s, 6 * s, 6 * s); LGT(lp[0], lp[1], 330 * s, '255,196,110', .5 * fl); LGF(lp[0], lp[1], 40 * s, '255,236,180', .6 * fl); });
    put_(K.bomba[1], () => { const [bx, bz] = K.bomba; sombraContacto(bx - 30, bx + 30, bz - 14, bz + 14, { r: 18, a: .4, col: [10, 30, 50], round: true }); bajBillSK(P.bomba, bx, 0, bz, { niebla: 0 }); });
    bajBurbujasSK(put_, t, K.bomba[0] + 24, -182, K.bomba[1], { n: 7, per: 2.2, alto: 520, r: 5, ancho: 6, sem: 3 });
    if (kg > .01) K.globos.forEach(([gx, gy, gz, lado], i) => put_(gz - 1 - i * .1, () => bajGlobosSK(t, gx, gy, gz, lado, i + 1, kg))); }
  /* la arena que se levanta */
  for (const e of o.polvo || []) bajArenaSK(put_, t, e.x, e.z, { t0: e.t, r: e.r, sem: e.x });
  /* el agua: cáusticas en la arena (ya pintada), rayos, motas y burbujas */
  const A = bajAguaSK(t, { put: put_, prof, suelo: { x0: -2800, x1: 2800, z0: 200, z1: 5400, y: 0 }, suelo0: 0, rayos: o.rayos, causticas: o.causticas, particulas: o.particulas, burbujas: o.burbujas, origen: [W * .34, -H * 1.1], sem: 7 });
  const fin = decCierreSK(o, { tono: [196, 236, 236], vig: .7, antesLuz: () => { A.velo(); if (o.antesLuz) o.antesLuz(); } });
  const luz = (x, y, z) => { const d = Math.hypot(x - (K.x + 96), z - K.mostrador.z0) / 420; return d < 1 ? { k: .3 + .35 * (1 - d), col: mixc([120, 220, 226], [255, 206, 130], 1 - d) } : { k: .34, col: [120, 220, 226] }; };
  const D = { fin, luz, quiosco: K, suelo: 0, sitios: Q, agua: A };
  D.opcSK = (x, z, ex = {}) => ({ y: 0, luz: D.luzSK ? D.luzSK(x, -80, z) : undefined, borde: { col: [196, 250, 240], a: .5, lado: 'arriba' }, sombraCol: '8,30,52', sombraA: .32, ...ex });
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   LAS PIEZAS DE BAJAMAR (pintadas una vez): torres de coral con ventanillas, archivadores gigantes, casas de piedra (las del vistazo del
   capítulo 3), la aduana, la torre del reloj, la puerta con su cartel, el dispensador, el marcador, el tablón, los rapes-farola…
   Lo que brilla (ventanillas, farolillos, letras) se pinta con alfa 254: bajLucesDeSK lo separa en la capa de luces del sprite, que se
   suma por encima de la niebla (así una ventana lejana sigue encendida cuando su edificio ya es una silueta).
   ===================================================================== */
function bajLuzRSK(g, x, y, w, h, col) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w < 1 || h < 1) return; g.clearRect(x, y, w, h); g.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},0.996)`; g.fillRect(x, y, w, h); }
function bajLucesDeSK(c, halo = 2, calidas = false) {
  const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data, L = mk(w, h), gl = L.getContext('2d'), im = gl.createImageData(w, h), e = im.data; let n = 0;
  for (let i = 0; i < w * h; i++) { const k = i * 4, a = d[k + 3]; if (a === 254 || a === 253 || (calidas && a === 255 && d[k] > 190 && d[k] - d[k + 2] > 70 && d[k + 1] > 120)) { e[k] = d[k]; e[k + 1] = d[k + 1]; e[k + 2] = d[k + 2]; e[k + 3] = 255; n++; } }
  if (!n) return null; gl.putImageData(im, 0, 0); if (halo > 0) { const B = decBorrosoSK(L, halo); gl.globalCompositeOperation = 'lighter'; gl.globalAlpha = .9; gl.drawImage(B, -halo * 2, -halo * 2); gl.drawImage(B, -halo * 2, -halo * 2); } return L; }
/* el sprite de un edificio: contorno, capa de luces y niebla a media resolución; lejos: todo a la mitad (la segunda fila) */
function bajEdifSprSK(c, cm, contorno, halo, extra = {}, lejos = false, L0 = null) { bajContornoSK(c, contorno); let L = L0 || bajLucesDeSK(c, halo);
  if (lejos) { c = bajMedioSK(c); if (L) L = bajMedioSK(L); cm *= 2; } return Object.assign(bajSprSK(c, cm, .5, L, !lejos), extra, { cm }); }
/* texto que BRILLA (alfa 254), centrado en cx; y: lo alto de la celda de 11 filas (la mayúscula empieza 2 filas más abajo) */
function bajTextoLuzSK(g, txt, cx, y, p, col, col2) { if (typeof pxText !== 'function') return; const w = bajAnchoSK(txt, p) + 2, h = 11 * p, t2 = mk(w, h), g2 = t2.getContext('2d'); bajTextoSK(g2, txt, 1, 0, p, '#fff'); const d = g2.getImageData(0, 0, w, h).data, x0 = Math.round(cx - w / 2); y = Math.round(y);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 100) bajLuzRSK(g, x0 + i, y + j, 1, 1, col2 ? mixc(col, col2, clamp((j - 2 * p) / (7 * p))) : col); }
/* una placa con su marco de latón y el texto centrado (cx, y de arriba); devuelve [ancho, alto]. o: { fondo, col, marco, luz (las letras brillan) } */
function bajPlacaSK(g, txt, cx, y, p = 1, o = {}) { const LAT = PAL_BAJ_SK.laton, w = bajAnchoSK(txt, p) + 6 * p, h = 11 * p, x = Math.round(cx - w / 2); y = Math.round(y);
  bajRSK(g, x - 1, y - 1, w + 2, h + 2, o.marco || LAT[2]); bajRSK(g, x, y, w, h, o.fondo || [16, 46, 66]); bajRSK(g, x, y, w, 1, o.canto || LAT[5]); bajRSK(g, x, y + h - 1, w, 1, o.marco || LAT[1]);
  if (o.luz) bajTextoLuzSK(g, txt, cx, y, p, o.col || [255, 226, 150]); else bajTextoSK(g, txt, cx, y, p, o.col || [255, 226, 150], { centro: true, sombra: o.sombra });
  return [w + 2, h + 2]; }
/* una ventanilla en arco, encendida o no, con su repisa (sobre un lienzo) */
function bajVentanaSK(g, x, y, w, h, on, sem = 0) { const LAT = PAL_BAJ_SK.laton; x = Math.round(x); y = Math.round(y);
  for (let j = 0; j < h; j++) { const q = j < w / 2 ? Math.round(w / 2 - Math.sqrt(Math.max(0, (w / 2) ** 2 - (w / 2 - j - .5) ** 2))) : 0, ww = w - q * 2; if (ww < 1) continue;
    if (on) bajLuzRSK(g, x + q, y + j, ww, 1, mixc([255, 190, 96], [255, 236, 170], j / h)); else bajRSK(g, x + q, y + j, ww, 1, mixc([8, 26, 42], [14, 44, 60], j / h)); }
  if (on && w >= 6) { bajRSK(g, x + (w >> 1), y + 1, 1, h - 1, [120, 70, 30]); if ((sem & 3) === 1) bajRSK(g, x + 1, y + h - 4, 3, 4, [70, 44, 40]); }
  bajRSK(g, x - 1, y + h, w + 2, 1, LAT[4]); bajRSK(g, x - 1, y + h + 1, w + 2, 1, [10, 24, 40, .5]); }

/* UNA TORRE DE CORAL: un tronco vivo que se estrecha y ondula, coronado por dedos; anillos entre piso y piso y, en cada piso, sus
   ventanillas en arco con repisa. Bultos laterales con su ojo de buey. 4 cm por píxel. o: { rotulo, puerta (true) } */
function bajTorrePintaSK(sem, w, h, P = PAL_BAJ_SK.coralR, o = {}) {
  const cm = 4, wp = Math.round(w / cm), hp = Math.round(h / cm), r = mulberry32(sem), cx = wp / 2, piso = 19, top = Math.round(wp * .42), npis = Math.floor((hp - top - 30) / piso), AMB = PAL_BAJ_SK.ambar;
  const half = y => wp * (.3 + .1 * (y / hp) + .03 * Math.sin((hp - y) * .045 + sem) + .016 * Math.sin((hp - y) * .19 + sem * 2));
  const cols = Math.max(2, Math.floor(wp * .56 / 13)), luz = []; for (let i = 0; i < (npis + 1) * cols; i++) luz.push(r() < .46);
  const dedos = []; for (let i = 0; i < 5; i++) dedos.push([cx + (i - 2) * wp * .14 + (r() - .5) * 3, top * (.5 + r() * .5) + (i === 2 ? top * .12 : 0), wp * (.062 + r() * .03)]);
  const bultos = []; for (let i = 0; i < 3; i++) { const yb = top + 40 + r() * (hp - top - 110), lado = i % 2 ? 1 : -1; bultos.push([cx + lado * half(yb) * .98, yb, wp * (.12 + r() * .05), 10 + r() * 6, lado]); }
  const c = decPixSK(wp, hp, (x, y) => { const dx = x + .5 - cx;
    if (y < top) { for (let i = 0; i < 5; i++) { const D = dedos[i], yt = top - D[1], ddx = x + .5 - D[0]; if (y < yt || Math.abs(ddx) > D[2]) continue; if (y < yt + D[2] && Math.hypot(ddx, y - (yt + D[2])) > D[2]) continue;
        return decRampaSK(P, .6 - ddx / D[2] * .24 + (hsh(x + sem, y * 3) < .1 ? .14 : 0) - (y - yt < 2 ? -.2 : 0) + ((y - yt) % 7 === 0 ? -.1 : 0), x, y); } return null; }
    const hf = half(y), u = dx / hf;
    if (Math.abs(dx) > hf) { for (let i = 0; i < 3; i++) { const B = bultos[i], bu = (x + .5 - B[0]) / B[2], bv = (y + .5 - B[1]) / B[3], d = Math.hypot(bu, bv); if (d > 1) continue; if (Math.hypot(bu, bv) < .34) return [255, 214, 120, 254]; if (d < .5) return decRampaSK(PAL_BAJ_SK.laton, .5 - bv * .3, x, y); return decRampaSK(P, .56 - bv * .28 - bu * B[4] * -.1 - (d > .86 ? .16 : 0), x, y); } return null; }
    const py = y - top, fl = Math.floor(py / piso), fy = py - fl * piso;
    let v = .55 - u * .22 - Math.abs(u * u * u) * .24 + (1 - y / hp) * .14 + N2(x * .17 + sem, y * .17) * .13; if (hsh(x * 3 + sem, y * 5) < .06) v -= .15; if (Math.abs(N2(x * .06 + sem, y * .02)) < .025) v -= .14;
    if (fy < 2) return decRampaSK(P, v + (fy < 1 ? .2 : -.16), x, y);
    if (fl < npis && fl >= 0) { const cw = hf * 1.56 / cols, q = (dx + hf * .78) / cw, ci = Math.floor(q), ax = Math.abs(q - ci - .5) * cw; if (ci >= 0 && ci < cols && fy >= 5 && fy <= 15) { const arco = fy < 8 ? Math.hypot(ax, fy - 8) <= 3.3 : ax <= 3.3;
        if (arco && fy < 14) { if (!luz[fl * cols + ci]) return fy < 7 ? [8, 24, 40] : [12, 36, 54]; return ax < .6 && fy > 7 ? [150, 90, 40, 254] : [...decRampaSK(AMB, .34 + (fy - 5) / 22, x, y), 254]; }
        if (fy >= 14 && ax <= 4.4) return fy === 14 ? PAL_BAJ_SK.laton[5] : P[1]; if ((fy < 8 ? Math.hypot(ax, fy - 8) : ax) <= 4.4) v -= .2; } }
    const yb = hp - y, alg = N2(x * .13 + sem * 3, y * .07) - yb / 42; if (alg > -.12 && yb < 64) return decRampaSK(PAL_BAJ_SK.alga, .3 + alg + (1 - yb / 64) * .1, x, y);
    return decRampaSK(P, v, x, y); });
  const g = c.getContext('2d'), LAT = PAL_BAJ_SK.laton;
  if (o.puerta !== false) { const dw = 15, dh = 24, dx = Math.round(cx - dw / 2), dy = hp - dh - 2; bajRSK(g, dx - 2, dy - 2, dw + 4, dh + 4, P[1]); bajVentanaSK(g, dx, dy, dw, dh - 1, false); bajLuzRSK(g, dx + 4, dy + 5, dw - 8, 4, [255, 214, 130]); bajRSK(g, dx - 2, hp - 3, dw + 4, 3, PAL_BAJ_SK.piedra[4]); }
  if (o.rotulo) bajPlacaSK(g, o.rotulo, cx, hp - 46, 1, { luz: true });
  return bajEdifSprSK(c, cm, [14, 16, 40], 2, { w, h, piso: piso * cm, y0: top * cm }, o.fila === 2);
}
/* UN ARCHIVADOR GIGANTE: chapa verde botella, cajones con su tirador de latón y su tarjetero; algunos son ventanillas encendidas y uno
   está a medio abrir, con los expedientes asomando. Remaches, óxido y verdín. 4 cm por píxel. o: { rotulo, cols, cajon (px) } */
function bajArchivoPintaSK(sem, w, h, o = {}) {
  const cm = 4, wp = Math.round(w / cm), hp = Math.round(h / cm), r = mulberry32(sem), B = o.pal || PAL_BAJ_SK.botella, LAT = PAL_BAJ_SK.laton, nc = o.cols ?? (wp > 118 ? 3 : 2), base = 9, cab = 15, ch = o.cajon ?? 27, nf = Math.max(2, Math.floor((hp - base - cab - 8) / ch)), y0 = hp - base - nf * ch, cw = (wp - 8) / nc, ab = 1 + Math.floor(r() * Math.max(1, nf - 2)), abc = Math.floor(r() * nc);
  const c = decLienzoSK(wp, hp, g => {
    bajTramaSK(g, 0, y0 - cab, wp, hp - (y0 - cab) - 3, B, (x, y) => .44 - (x / wp - .5) * .3 + N2(x * .09 + sem, y * .05) * .1 - (x < 2 ? -.2 : x > wp - 3 ? .22 : 0));
    /* la cornisa y la tapa */
    bajTramaSK(g, -0, y0 - cab - 5, wp, 5, B, (x, y) => .82 - y * .07 + N2(x * .2, sem) * .08); bajRSK(g, 0, y0 - cab, wp, 1, B[1]); bajRSK(g, 2, y0 - 2, wp - 4, 1, B[1]); bajRSK(g, 2, y0 - 1, wp - 4, 1, B[5]);
    /* los cajones */
    for (let f = 0; f < nf; f++) for (let k = 0; k < nc; k++) { const x = Math.round(4 + k * cw), y = y0 + f * ch, ww = Math.round(cw) - 1, hh = ch - 2, sal = f === ab && k === abc, tipo = r(), dy = sal ? 3 : 0;
      if (sal) { bajRSK(g, x, y, ww, 4, [6, 18, 22]); for (let q = 0; q < ww - 5; q += 3) bajRSK(g, x + 2 + q, y - 3 - (q * 7 % 5), 2, 6 + (q * 7 % 5), PAL_BAJ_SK.papel[1 + (q % 3)]); bajLuzRSK(g, x + 2, y + 2, ww - 4, 1, [255, 214, 130]); }
      bajTramaSK(g, x, y + dy + 1, ww, hh - 1, B, (i, j) => (sal ? .66 : .56) - (k / nc - .4) * .2 - j / hh * .16 + N2((x + i) * .1 + sem, (y + j) * .1) * .08 + (i === 0 || j === 0 ? .16 : 0) - (i === ww - 1 || j === hh - 2 ? .22 : 0));
      bajRSK(g, x, y + dy + hh, ww, 1, [4, 14, 18, sal ? .8 : .55]);
      const mx = x + (ww >> 1);
      if (tipo < .3 && !sal && f < nf - 1) bajVentanaSK(g, mx - 4, y + 6, 9, 12, true, sem + f + k);                                       /* un cajón que es ventanilla */
      else { bajRSK(g, mx - 6, y + dy + 5, 13, 7, LAT[3]); bajRSK(g, mx - 5, y + dy + 6, 11, 5, PAL_BAJ_SK.papel[3]); bajRSK(g, mx - 3, y + dy + 8, 4 + (f * 3 + k) % 4, 1, BAJ_TINTA_SK);
        bajRSK(g, mx - 5, y + dy + hh - 8, 11, 3, LAT[4]); bajRSK(g, mx - 5, y + dy + hh - 6, 11, 1, LAT[1]); bajRSK(g, mx - 5, y + dy + hh - 8, 11, 1, LAT[6]); } }
    /* la base: el zócalo y la puerta (un cajón de abajo que es portal) */
    bajTramaSK(g, 1, hp - base, wp - 2, base - 2, B, (x, y) => .2 + N2(x * .1, y * .3) * .08); bajRSK(g, 0, hp - 3, wp, 3, PAL_BAJ_SK.piedra[3]); bajRSK(g, 0, hp - 3, wp, 1, PAL_BAJ_SK.piedra[5]);
    { const dw = 15, dh = 23, dx = Math.round(4 + cw * (nc >> 1) + cw / 2 - dw / 2 - (nc % 2 ? 0 : cw / 2)), dyy = hp - 3 - dh; bajRSK(g, dx - 2, dyy - 2, dw + 4, dh + 2, LAT[2]); bajVentanaSK(g, dx, dyy, dw, dh - 1, false); bajLuzRSK(g, dx + 4, dyy + 5, dw - 8, 4, [255, 214, 130]); }
    /* remaches, óxido y verdín */
    for (let y = y0 - cab + 3; y < hp - 6; y += 9) { bajRSK(g, 1, y, 1, 1, B[6]); bajRSK(g, wp - 2, y, 1, 1, B[4]); }
    const im = g.getImageData(0, 0, wp, hp), d = im.data; for (let y = y0 - cab - 5; y < hp; y++) for (let x = 0; x < wp; x++) { const k = (y * wp + x) * 4; if (d[k + 3] !== 255) continue; const ox = N2(x * .21 + sem * 5, y * .035) + N2(x * .5, y * .5 + sem) * .3, yb = hp - y, vd = N2(x * .12 + sem * 2, y * .07) - yb / 50;
        let col = null; if (ox > .44) col = decRampaSK([[70, 40, 30], [110, 62, 36], [150, 90, 44]], ox * 1.4 - .4, x, y); if (vd > -.06 && yb < 70) col = decRampaSK(PAL_BAJ_SK.alga, .3 + vd, x, y); if (col) { d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; } }
    g.putImageData(im, 0, 0);
    if (o.rotulo) bajPlacaSK(g, o.rotulo, wp / 2, y0 - cab + 2, 1, { luz: true });
    /* coral en la azotea */
    for (let k = 0; k < 3; k++) bajCoralRamaSK(g, wp * (.15 + r() * .7), y0 - cab - 5, 5 + r() * 5, -PI / 2 + (r() - .5) * .5, [PAL_BAJ_SK.coralR, PAL_BAJ_SK.coralN, PAL_BAJ_SK.coralM][(sem + k) % 3], r, 3); });
  return bajEdifSprSK(c, cm, [4, 14, 22], 2, { w, h, cajon: ch * cm, y0: (hp - y0) * cm }, o.fila === 2);
}
/* UNA CASA DE PIEDRA de las que se vieron al final del capítulo 3 (ciuCasaPintaSK, de 22_dunas.js: sillares, ventanas en arco, tejado o
   cúpula), con su placa y coral en el alero. 5 cm por píxel. o: { ventanilla, cupula, rotulo } */
function bajCasaPintaSK(sem, w, h, o = {}) {
  if (typeof ciuCasaPintaSK !== 'function') return bajArchivoPintaSK(sem, w, h, o); const S0 = ciuCasaPintaSK(sem, w, h, o), c = S0.c, g = c.getContext('2d'), wp = c.width, hp = c.height, r = mulberry32(sem + 3), th = Math.round(S0.th / 5), ph = S0.ph / 5;
  if (o.rotulo) bajPlacaSK(g, o.rotulo, wp / 2, o.ventanilla ? hp - ph - 4 : th + ph - 6, 1, {}); const L = bajLucesDeSK(c, 2, true);
  for (let k = 0; k < 4; k++) bajCoralRamaSK(g, wp * (.08 + r() * .84), th + 2 + r() * 3, 4 + r() * 5, -PI / 2 + (r() - .5) * .7, [PAL_BAJ_SK.coralR, PAL_BAJ_SK.coralN, PAL_BAJ_SK.coralM][(sem + k) % 3], r, 3);
  bajRSK(g, 0, hp - 2, wp, 2, PAL_BAJ_SK.piedra[2]);
  return bajEdifSprSK(c, 5, [10, 22, 36], 2, { w, h, piso: S0.ph, th: S0.th }, o.fila === 2, L);
}
/* LA ADUANA: un frontón de ministerio (escalinata, seis columnas, friso DECLARE SU EQUIPAJE, la balanza de latón en el tímpano) con el
   portal encendido. 4 cm por píxel: 1720 × 1060 cm. La puerta: x ±150, alto 400 */
function bajAduanaPintaSK() {
  const cm = 4, wp = 430, hp = 265, PI_ = PAL_BAJ_SK.piedra, LAT = PAL_BAJ_SK.laton, cx = wp / 2, yF = 78, yC = 106, yS = hp - 16;   /* yF: el friso; yC: arranque de las columnas; yS: la escalinata */
  const c = decLienzoSK(wp, hp, g => {
    /* el muro del fondo, en sombra */
    bajTramaSK(g, 22, yC - 2, wp - 44, yS - yC + 2, PI_, (x, y) => .22 + N2(x * .1, y * .1) * .08 - ((y % 9) === 0 || ((x + ((y / 9 | 0) % 2) * 9) % 18) === 0 ? .06 : 0) + y / 400);
    /* ventanales entre columnas */
    for (let k = 0; k < 6; k++) { if (k === 2 || k === 3) continue; const vx = 22 + (k + .5) * (wp - 44) / 6; bajVentanaSK(g, vx - 9, yC + 22, 18, 78, k % 2 === 0, k); }
    /* el portal: un arco con la sala encendida dentro */
    { const dw = 76, dh = 100, dx = cx - dw / 2, dy = yS - dh; bajRSK(g, dx - 5, dy - 5, dw + 10, dh + 5, PI_[5]); bajRSK(g, dx - 3, dy - 3, dw + 6, dh + 3, PI_[2]);
      for (let j = 0; j < dh; j++) { const q = j < dw / 2 ? Math.round(dw / 2 - Math.sqrt(Math.max(0, (dw / 2) ** 2 - (dw / 2 - j - .5) ** 2))) : 0; bajLuzRSK(g, dx + q, dy + j, dw - q * 2, 1, mixc([255, 176, 84], [255, 232, 160], Math.pow(j / dh, .8))); }
      for (let k = 1; k < 4; k++) bajRSK(g, dx + k * dw / 4, dy + 12, 1, dh - 12, [150, 86, 40]); bajRSK(g, dx + 6, dy + 44, dw - 12, 2, [150, 86, 40]);
      /* la báscula, dentro, a contraluz */
      bajRSK(g, cx - 1, yS - 58, 3, 58, [96, 52, 30]); bajRSK(g, cx - 22, yS - 56, 45, 2, [96, 52, 30]); bajRSK(g, cx - 26, yS - 40, 14, 2, [96, 52, 30]); bajRSK(g, cx + 13, yS - 34, 14, 2, [96, 52, 30]); bajRSK(g, cx - 20, yS - 55, 1, 15, [96, 52, 30]); bajRSK(g, cx + 20, yS - 55, 1, 21, [96, 52, 30]);
      bajPlacaSK(g, 'ADUANA', cx, dy - 22, 2, { luz: true }); }
    /* las columnas: fuste estriado, basa y capitel */
    for (let k = 0; k < 6; k++) { const x0 = Math.round(34 + k * (wp - 68 - 22) / 5), cw = 22; if (k === 2 || k === 3) { /* las del centro, apartadas del portal */ }
      const xx = k === 2 ? x0 - 12 : k === 3 ? x0 + 12 : x0;
      bajTramaSK(g, xx, yC + 6, cw, yS - yC - 12, PI_, (i, j) => .3 + Math.sin((i + .5) / cw * PI) * .5 - (i % 4 === 3 ? .1 : 0) + N2((xx + i) * .2, j * .04) * .08 + (1 - j / (yS - yC)) * .1 - (i > cw * .7 ? .12 : 0));
      bajTramaSK(g, xx - 3, yC, cw + 6, 6, PI_, (i, j) => .86 - j * .08); bajTramaSK(g, xx - 3, yS - 6, cw + 6, 6, PI_, (i, j) => .7 - j * .07); bajRSK(g, xx - 3, yC + 6, cw + 6, 1, PI_[1]); }
    /* el entablamento, el friso con las letras y el frontón */
    bajTramaSK(g, 12, yF, wp - 24, yC - yF, PI_, (x, y) => .66 - y / (yC - yF) * .22 + N2(x * .1, y * .2) * .06 + (y < 2 ? .16 : 0) - (y > yC - yF - 3 ? .2 : 0));
    bajPlacaSK(g, 'DECLARE SU EQUIPAJE', cx, yF + 3, 2, { luz: true, fondo: [12, 38, 58] });
    for (let y = 8; y < yF; y++) { const hw = (y - 8) / (yF - 8) * (wp / 2 - 6); bajTramaSK(g, cx - hw, y, hw * 2, 1, PI_, (i, j) => (y > yF - 5 || i < 3 || i > hw * 2 - 4 ? .8 : .46 + N2((cx - hw + i) * .08, y * .1) * .1 - (cx - hw + i - cx) / wp * .2)); }
    /* la balanza del tímpano y el reloj */
    { const by = 34; bajRSK(g, cx - 1, by, 3, 34, LAT[4]); bajRSK(g, cx - 30, by + 3, 61, 2, LAT[5]); bajRSK(g, cx - 3, by - 3, 7, 4, LAT[5]); for (const s of [-1, 1]) { bajRSK(g, cx + s * 29, by + 5, 1, 14, LAT[3]); bajRSK(g, cx + s * 29 - 8, by + 19, 17, 2, LAT[5]); bajRSK(g, cx + s * 29 - 6, by + 21, 13, 1, LAT[2]); } bajRSK(g, cx - 8, by + 34, 17, 2, LAT[3]); }
    /* la escalinata */
    for (let k = 0; k < 4; k++) bajTramaSK(g, k * 3, yS + k * 4, wp - k * 6, 4, PI_, (x, y) => .72 - k * .08 - y * .1 + N2(x * .1, k) * .06);
    /* verdín y coral en los aleros */
    const r = mulberry32(5731); for (let k = 0; k < 9; k++) { const u = r(), x = 12 + u * (wp - 24), y = yF - (1 - Math.abs(u - .5) * 2) * 0; bajCoralRamaSK(g, x, 8 + Math.abs(x - cx) / (wp / 2 - 6) * (yF - 8) + 1, 4 + r() * 6, -PI / 2 + (r() - .5) * .6, [PAL_BAJ_SK.coralR, PAL_BAJ_SK.coralN, PAL_BAJ_SK.coralM][k % 3], r, 3); }
    for (let k = 0; k < 500; k++) { const x = r() * wp, y = yF + r() * (hp - yF); if (N2(x * .05, y * .03) > .1) bajRSK(g, x, y, 1 + (k % 2), 1, PAL_BAJ_SK.alga[2 + (k % 3)]); } });
  return bajEdifSprSK(c, cm, [8, 20, 34], 3, { w: wp * cm, h: hp * cm });
}
/* LA TORRE DEL RELOJ: un fuste de piedra con troneras y, arriba, la esfera (las agujas se dibujan en cada cuadro). 4 cm por píxel */
function bajRelojPintaSK() {
  const cm = 4, wp = 96, hp = 400, PI_ = PAL_BAJ_SK.piedra, LAT = PAL_BAJ_SK.laton, cx = wp / 2, yE = 74, R = 31;
  const c = decLienzoSK(wp, hp, g => {
    bajTramaSK(g, 18, yE + 30, wp - 36, hp - yE - 30, PI_, (x, y) => .5 - (x / (wp - 36) - .5) * .34 + N2(x * .12, y * .1) * .1 - ((y % 8) === 0 || ((x + ((y / 8 | 0) % 2) * 8) % 16) === 0 ? .1 : 0));
    for (let y = yE + 70; y < hp - 60; y += 52) bajVentanaSK(g, cx - 4, y, 8, 16, (y / 52 | 0) % 2 === 0, y);
    bajTramaSK(g, 6, yE - 40, wp - 12, 80, PI_, (x, y) => .6 - (x / (wp - 12) - .5) * .3 + N2(x * .12, y * .12) * .08 + (y < 2 ? .2 : 0) - (y > 76 ? .2 : 0));
    for (let y = -R - 3; y <= R + 3; y++) for (let x = -R - 3; x <= R + 3; x++) { const d = Math.hypot(x, y); if (d > R + 3) continue; if (d > R) bajRSK(g, cx + x, yE + y, 1, 1, LAT[d > R + 1.6 ? 2 : 5]); else bajLuzRSK(g, cx + x, yE + y, 1, 1, mixc([226, 240, 214], [176, 214, 200], d / R)); }
    for (let k = 0; k < 12; k++) { const an = k / 12 * TAU; bajLuzRSK(g, cx + Math.sin(an) * (R - 4) - (k % 3 ? 0 : .5), yE - Math.cos(an) * (R - 4) - (k % 3 ? 0 : .5), k % 3 ? 1 : 2, k % 3 ? 1 : 2, [30, 50, 70]); }
    for (let y = 0; y < 36; y++) { const hw = y / 36 * (wp / 2 - 2); bajTramaSK(g, cx - hw, yE - 76 + y, hw * 2, 1, PAL_BAJ_SK.botella, (i) => .7 - i / Math.max(1, hw * 2) * .4 - ((y % 5) === 0 ? .15 : 0)); } bajRSK(g, cx - 1, yE - 90, 2, 16, LAT[4]); bajRSK(g, cx - 3, yE - 92, 6, 3, LAT[5]);
    const r = mulberry32(5741); for (let k = 0; k < 4; k++) bajCoralRamaSK(g, 18 + r() * (wp - 36), yE + 42, 4 + r() * 4, -PI / 2 + (r() - .5), [PAL_BAJ_SK.coralR, PAL_BAJ_SK.coralM][k % 2], r, 2);
    for (let k = 0; k < 260; k++) { const x = 18 + r() * (wp - 36), y = hp - r() * r() * 200; bajRSK(g, x, y, 1, 2, PAL_BAJ_SK.alga[2 + (k % 3)]); } });
  return bajEdifSprSK(c, cm, [8, 20, 34], 3, { w: wp * cm, h: hp * cm, cara: (hp - yE) * cm, r: R * cm });
}
/* LA PUERTA DE LA CIUDAD (2,6 cm por píxel: 1248 × 702 cm): dos pilares de piedra y coral y, encima, el cartel:
   BAJAMAR / CAPITAL ADMINISTRATIVA DEL FONDO. El paso: x ±470, alto 484. La placa COJA NÚMERO cuelga aparte (se mece) */
function bajPuertaPintaSK() {
  const cm = 2.6, wp = 480, hp = 270, PI_ = PAL_BAJ_SK.piedra, LAT = PAL_BAJ_SK.laton, pw = 58, yD = 84;
  const c = decLienzoSK(wp, hp, g => { const r = mulberry32(5751);
    for (const x0 of [0, wp - pw]) { bajTramaSK(g, x0 + 3, yD - 6, pw - 6, hp - yD + 6, PI_, (x, y) => .52 - (x / pw - .5) * .36 + N2((x0 + x) * .09, y * .09) * .12 - ((y % 11) === 0 || ((x + ((y / 11 | 0) % 2) * 10) % 20) === 0 ? .12 : 0) - (y < 8 ? .14 : 0));
      bajTramaSK(g, x0, hp - 12, pw, 12, PI_, (x, y) => .66 - y * .03); bajTramaSK(g, x0, yD - 6, pw, 7, PI_, (x, y) => .8 - y * .05);
      bajVentanaSK(g, x0 + pw / 2 - 6, yD + 34, 12, 20, true, x0); bajVentanaSK(g, x0 + pw / 2 - 5, yD + 92, 10, 16, x0 > 0, 3);
      for (let k = 0; k < 4; k++) bajCoralRamaSK(g, x0 + 6 + r() * (pw - 12), hp - 12 - r() * 40, 5 + r() * 6, -PI / 2 + (r() - .5) * .8, [PAL_BAJ_SK.coralR, PAL_BAJ_SK.coralN, PAL_BAJ_SK.coralM][k % 3], r, 3);
      for (let k = 0; k < 160; k++) { const x = x0 + 3 + r() * (pw - 6), y = hp - r() * r() * 150; bajRSK(g, x, y, 1, 2, PAL_BAJ_SK.alga[2 + (k % 3)]); } }
    /* el cartel */
    bajRSK(g, 0, 6, wp, yD - 6, LAT[1]); bajTramaSK(g, 3, 9, wp - 6, yD - 12, [[10, 34, 54], [14, 46, 68], [20, 60, 84], [28, 74, 98]], (x, y) => .5 + N2(x * .05, y * .12) * .5 - y / 200); bajRSK(g, 0, 6, wp, 2, LAT[5]); bajRSK(g, 0, yD - 2, wp, 2, LAT[2]); bajRSK(g, 3, 9, wp - 6, 1, [6, 20, 34]);
    for (let x = 8; x < wp - 4; x += 18) { bajRSK(g, x, 11, 2, 2, LAT[5]); bajRSK(g, x, yD - 6, 2, 2, LAT[4]); }
    bajTextoSK(g, 'BAJAMAR', wp / 2 + 3, 2 + 3, 6, [6, 18, 32], { centro: true }); bajTextoLuzSK(g, 'BAJAMAR', wp / 2, 2, 6, [255, 244, 196], [255, 196, 104]);
    bajTextoSK(g, 'CAPITAL ADMINISTRATIVA DEL FONDO', wp / 2, 58, 2, [196, 232, 226], { centro: true, sombra: [6, 18, 32] });
    /* las bombillas (burbujas con luz) y el coral del alero */
    for (let x = 10; x < wp; x += 23) { bajLuzRSK(g, x, 2, 3, 3, [255, 232, 160]); bajRSK(g, x + 1, 5, 1, 1, LAT[2]); }
    for (let k = 0; k < 12; k++) bajCoralRamaSK(g, r() * wp, 7, 4 + r() * 5, -PI / 2 + (r() - .5) * .8, [PAL_BAJ_SK.coralR, PAL_BAJ_SK.coralN, PAL_BAJ_SK.coralM][k % 3], r, 2); });
  const coja = decLienzoSK(150, 40, g => { bajRSK(g, 20, 0, 1, 9, LAT[3]); bajRSK(g, 129, 0, 1, 9, LAT[3]); bajRSK(g, 4, 9, 142, 30, LAT[2]); bajRSK(g, 6, 11, 138, 26, [236, 230, 204]); bajRSK(g, 6, 35, 138, 2, [190, 184, 160]); bajTextoSK(g, 'COJA NÚMERO', 75, 13, 2, BAJ_TINTA_SK, { centro: true });
    bajRSK(g, 4, 9, 142, 1, LAT[5]); });
  return { puerta: bajEdifSprSK(c, cm, [8, 20, 34], 3, { paso: (hp - yD) * cm }), coja: decSprSK(coja, cm, .5) };
}
/* EL DISPENSADOR DE NÚMEROS (2,6 cm por píxel): una columna de latón con su rollo, la boca de la que asoma el papelito, la manivela, el
   piloto rojo y, en lo alto, la placa COJA NÚMERO. La boca: 112 cm de alto */
function bajDispensadorPintaSK() {
  const cm = 2.6, wp = 80, hp = 104, LAT = PAL_BAJ_SK.laton, cx = 40;
  const c = decLienzoSK(wp, hp, g => {
    bajRSK(g, cx - 1, 14, 3, 26, LAT[2]); bajRSK(g, cx, 14, 1, 26, LAT[5]);
    bajPlacaSK(g, 'COJA NÚMERO', cx, 1, 1, { fondo: [236, 230, 204], col: BAJ_TINTA_SK, marco: LAT[3] });
    bajTramaSK(g, cx - 17, 38, 34, 62, LAT, (i, j) => .22 + Math.sin((i + .5) / 34 * PI) * .56 + (j % 20 === 0 ? -.2 : 0) + (j < 2 ? .2 : 0) + N2(i * .3, j * .3) * .05);
    for (let y = 0; y < 8; y++) { const hw = 17 - (7 - y) * 1.6; bajTramaSK(g, cx - hw, 31 + y, hw * 2, 1, LAT, (i) => .3 + Math.sin((i + .5) / (hw * 2) * PI) * .56); }
    bajLuzRSK(g, cx - 2, 26, 5, 5, [255, 90, 80]); bajRSK(g, cx - 1, 27, 2, 2, [255, 200, 180]); bajRSK(g, cx - 3, 31, 7, 1, LAT[2]);
    /* la ventanita del rollo y la boca */
    bajRSK(g, cx - 11, 44, 22, 12, LAT[1]); bajRSK(g, cx - 10, 45, 20, 10, [14, 40, 56]); for (let a = 0; a < 24; a++) { const an = a / 24 * TAU; bajRSK(g, cx + Math.cos(an) * 4, 50 + Math.sin(an) * 4, 1, 1, [236, 232, 214]); } bajRSK(g, cx - 1, 49, 2, 2, LAT[4]); bajRSK(g, cx + 4, 50, 6, 1, [236, 232, 214]);
    bajRSK(g, cx - 9, 60, 18, 3, [20, 14, 10]); bajRSK(g, cx - 10, 59, 20, 1, LAT[6]);
    bajRSK(g, cx - 13, 68, 26, 13, LAT[1]); bajRSK(g, cx - 12, 69, 24, 11, [16, 46, 66]); bajTextoSK(g, 'TURNO', cx, 69, 1, [255, 226, 150], { centro: true });
    /* la manivela */
    bajRSK(g, cx + 17, 56, 6, 2, LAT[3]); bajRSK(g, cx + 22, 50, 2, 8, LAT[4]); bajRSK(g, cx + 21, 47, 4, 4, BAJ_ROJO_SK);
    bajTramaSK(g, cx - 20, 98, 40, 6, LAT, (i, j) => .5 - j * .07 + Math.sin(i / 40 * PI) * .2); for (let k = 0; k < 6; k++) bajRSK(g, cx - 18 + k * 7, 96 + (k % 2), 2, 3, PAL_BAJ_SK.alga[3]); });
  const papel = decLienzoSK(10, 12, g => { bajRSK(g, 0, 0, 10, 12, [240, 238, 220]); bajRSK(g, 0, 11, 10, 1, [196, 190, 170]); bajRSK(g, 2, 3, 6, 1, BAJ_TINTA_SK); bajRSK(g, 2, 6, 5, 2, BAJ_TINTA_SK); bajRSK(g, 9, 0, 1, 12, [210, 206, 190]); });
  return { disp: bajSprSK(bajContornoSK(c, [20, 16, 14]), cm, .5, bajLucesDeSK(c, 3)), papel: decSprSK(papel, cm, .5) };
}
/* EL MARCADOR DE TURNO (2,6 cm por píxel: 312 × 146 cm): TURNO y el número (aparte, en cada cuadro) */
function bajMarcadorPintaSK() { const cm = 2.6, LAT = PAL_BAJ_SK.laton;
  const c = decLienzoSK(120, 56, g => { bajRSK(g, 0, 0, 120, 56, LAT[1]); bajTramaSK(g, 1, 1, 118, 54, LAT, (i, j) => .56 - j / 54 * .3 + (i < 2 || j < 2 ? .3 : 0) + N2(i * .2, j * .2) * .06); bajRSK(g, 5, 5, 110, 46, LAT[0]); bajRSK(g, 6, 6, 108, 44, [6, 16, 24]);
    bajTextoSK(g, 'TURNO', 60, 6, 1, [255, 196, 104], { centro: true }); for (const x of [3, 115]) for (const y of [3, 51]) bajRSK(g, x, y, 2, 2, LAT[6]); bajRSK(g, 30, 19, 60, 1, [30, 44, 50]); });
  return bajSprSK(c, cm, .5); }
const bajNumeroSK = n => { const k = 'num' + n; if (!BAJ_SK[k]) { const s = String(n), w = bajAnchoSK(s, 4) + 2; BAJ_SK[k] = decSprSK(decLienzoSK(w, 30, g => { bajTextoSK(g, s, 1, -7, 4, [255, 214, 120]); g.globalCompositeOperation = 'source-atop'; for (let y = 2; y < 30; y += 4) bajRSK(g, 0, y, w, 1, [200, 130, 50, .5]); }), 2.6, .5); } return BAJ_SK[k]; };
/* EL TABLÓN DE AVISOS (2,6 cm por píxel: 400 × 330 cm): el impreso grande, legible en un inserto, entre papeles con sus sellos */
function bajTablonPintaSK() {
  const cm = 2.6, wp = 154, hp = 127, MAD = PAL_BAJ_SK.madera, LAT = PAL_BAJ_SK.laton, PAP = PAL_BAJ_SK.papel;
  const c = decLienzoSK(wp, hp, g => { const r = mulberry32(5761);
    for (const x of [10, wp - 14]) bajTramaSK(g, x, 14, 4, hp - 14, MAD, (i, j) => .3 + i * .12);
    bajTramaSK(g, 2, 12, wp - 4, 88, MAD, (i, j) => .42 + ((j % 11) === 0 ? -.18 : 0) + N2(i * .06, j * .4) * .14); bajRSK(g, 2, 12, wp - 4, 1, MAD[5]); bajRSK(g, 2, 99, wp - 4, 1, MAD[0]);
    for (let x = -2; x < wp + 2; x++) { const y = Math.round(Math.abs(x - wp / 2) * .1); bajRSK(g, x, y, 1, 4, PAL_BAJ_SK.botella[x % 9 === 0 ? 2 : 4]); bajRSK(g, x, y, 1, 1, PAL_BAJ_SK.botella[6]); }
    bajPlacaSK(g, 'AVISOS', wp / 2, 14, 1, {});
    /* los papeles de los lados */
    for (let k = 0; k < 6; k++) { const px = k < 3 ? 5 : wp - 31, py = 28 + (k % 3) * 23 + (k * 5) % 4, pw = 24 + (k * 7) % 4, ph = 19; bajRSK(g, px + 1, py + 1, pw, ph, [10, 16, 24, .5]); bajRSK(g, px, py, pw, ph, PAP[1 + (k % 3)]); for (let l = 0; l < 4; l++) bajRSK(g, px + 3, py + 4 + l * 3, pw - 6 - ((k + l) * 5) % 9, 1, [90, 100, 130]); if (k % 2) for (let a = 0; a < 14; a++) { const an = a / 14 * TAU; bajRSK(g, px + pw - 8 + Math.cos(an) * 4, py + ph - 7 + Math.sin(an) * 4, 1, 1, BAJ_ROJO_SK); } bajRSK(g, px + pw / 2, py, 2, 2, LAT[5]); }
    /* EL IMPRESO: lo que lee Pliego */
    { const px = 32, py = 27, pw = 90, ph = 70; bajRSK(g, px + 2, py + 2, pw, ph, [10, 16, 24, .55]); bajRSK(g, px, py, pw, ph, [244, 240, 220]); bajRSK(g, px, py + ph - 1, pw, 1, [200, 194, 172]); bajRSK(g, px + pw / 2 - 1, py - 1, 3, 3, BAJ_ROJO_SK);
      const L = ['PERMISO DE', 'RESPIRACIÓN', 'DE FORASTERO']; for (let i = 0; i < 3; i++) bajTextoSK(g, L[i], px + pw / 2, py + 4 + i * 10, 1, BAJ_TINTA_SK, { centro: true });
      bajRSK(g, px + 8, py + 36, pw - 16, 1, BAJ_TINTA_SK); bajTextoSK(g, 'IMPRESO B-12', px + pw / 2, py + 39, 1, [30, 34, 60], { centro: true }); bajTextoSK(g, 'POR TRIPLICADO', px + pw / 2, py + 51, 1, BAJ_ROJO_SK, { centro: true });
      for (let a = 0; a < 20; a++) { const an = a / 20 * TAU; bajRSK(g, px + pw - 9 + Math.cos(an) * 5, py + 9 + Math.sin(an) * 5, 1, 1, [60, 90, 170]); } }
    for (let k = 0; k < 8; k++) bajRSK(g, 8 + (k * 19) % (wp - 16), hp - 3 - (k % 3), 2, 3, PAL_BAJ_SK.alga[3]); });
  return bajSprSK(bajContornoSK(c, [14, 14, 22]), cm, .5);
}
/* los rótulos sueltos con su poste (SILENCIO, ADUANA…) y el poste de las cuerdas de cola (100 cm) */
function bajRotuloPintaSK(txt, o = {}) { const cm = 2.6, w = bajAnchoSK(txt, 1) + 12, alto = o.alto ?? 70, LAT = PAL_BAJ_SK.laton;
  const c = decLienzoSK(w, alto, g => { if (!o.colgado) { bajRSK(g, w / 2 - 1, 12, 3, alto - 12, LAT[2]); bajRSK(g, w / 2, 12, 1, alto - 12, LAT[4]); bajRSK(g, w / 2 - 4, alto - 2, 9, 2, LAT[1]); } bajPlacaSK(g, txt, w / 2, 1, 1, o);
    if (o.flecha) { const fx = o.flecha > 0 ? w - 8 : 2; for (let k = 0; k < 4; k++) bajRSK(g, fx + (o.flecha > 0 ? k : 3 - k), 15 + k, 1, 7 - k * 2, LAT[5]); } });
  return bajSprSK(bajContornoSK(c, [14, 14, 22]), cm, .5); }
function bajPostePintaSK() { const cm = 2.6, LAT = PAL_BAJ_SK.laton; return bajSprSK(bajContornoSK(decLienzoSK(10, 40, g => { bajTramaSK(g, 4, 5, 3, 33, LAT, (i, j) => .4 + i * .2 + (j % 12 === 0 ? .2 : 0)); bajTramaSK(g, 3, 0, 5, 5, LAT, (i, j) => .5 + (2 - Math.abs(i - 2)) * .16 - j * .05); bajTramaSK(g, 1, 37, 9, 3, LAT, (i, j) => .45 - j * .1); }), [20, 16, 14]), cm, .5); }
/* UN RAPE DORMIDO (mira a la derecha; L cm de largo): la boca caída con los dientes de abajo fuera, el ojo cerrado, y la caña con su
   farolillo encendido. S.farol [dx, alto] y S.boca [dx, alto] (cm desde el apoyo: el centro de la panza), S.lomo (alto del lomo) */
function bajRapePintaSK(L = 150, cm = 2.6, sem = 1) {
  const s = L / cm, W = Math.round(s * 1.5), H = Math.round(s) + 4, rx = s * .5, ry = s * .27, cx = Math.round(s * .56), cy = H - 1 - ry * .82, R = [[40, 30, 52], [66, 48, 72], [100, 70, 90], [140, 102, 108], [182, 140, 126], [220, 186, 156]], Bz = [[110, 96, 110], [156, 140, 140], [200, 186, 170], [228, 218, 196]];
  const perfil = u => Math.sqrt(Math.max(0, 1 - u * u)) * (u < 0 ? .46 + .54 * (1 + u) : 1);
  const c = decPixSK(W, H, (x, y) => { const u = (x + .5 - cx) / rx, v = (y + .5 - cy) / ry;
    if (u < -.86) { const ut = (-.86 - u) / .42; if (ut > 1) return null; const hf = .14 + ut * .52; if (Math.abs(v - .1) > hf) return null; return decRampaSK(R, .34 + (Math.floor((v - .1) / hf * 4 + 8) % 2 ? .14 : 0) - ut * .1, x, y); }
    if (u > 1) return null; const hh = perfil(u), top = -hh, bot = hh * .82, fu = (u + .12) / .3, fv = (v - .5) / .36, aleta = fu * fu + fv * fv < 1 && v > .2;
    if (v < top || v > bot) return aleta && v > bot ? decRampaSK(R, .52 + ((x + y) % 3 === 0 ? .14 : 0), x, y) : null;
    const vm = .16 + (u - .25) * .3 + Math.sin(u * 9) * .03; if (u > .1 && u < .985) { if (Math.abs(v - vm) < .075) return [22, 14, 28]; if (v < vm && v > vm - .24 && (x % 3) === 0 && u > .2) return [240, 236, 214]; }
    { const eu = (u - .46) / .16, ev = (v + .4) / .2, d = Math.hypot(eu, ev); if (ev > -.1 && Math.abs(d - 1) < .3) return [20, 14, 26]; if (d < 1.6 && ev <= -.1) return decRampaSK(R, .78 - d * .1, x, y); }
    if (aleta) return decRampaSK(R, .56 + ((x + y) % 3 === 0 ? .14 : 0) - (fu * fu + fv * fv > .66 ? .22 : 0), x, y);
    const dn = (v - top) / Math.max(.05, bot - top); if (dn > .7 && u > -.6) return decRampaSK(Bz, .9 - (dn - .7) * 2.6 + N2(x * .3, y * .3) * .15, x, y);
    let l = .72 - dn * .62 + N2(x * .19 + sem, y * .19) * .2 + (u > .6 ? .05 : 0); if (hsh(x * 3 + sem, y * 7) < .04) l += .2; if (N2(x * .11 + 7, y * .11 + sem) > .3) l -= .16;
    return decRampaSK(R, l, x, y); });
  const g = c.getContext('2d'), LAT = PAL_BAJ_SK.laton, gr = Math.max(1, Math.round(s / 60));
  for (let k = 0; k < 4; k++) { const u = -.55 + k * .2, bx = cx + u * rx, by = cy - perfil(u) * ry, Ls = s * (.07 + (k % 2) * .03); for (let l = 0; l < Ls; l++) bajRSK(g, bx - l * .5, by - l, gr, 1, R[l > Ls * .6 ? 4 : 2]); }
  const p0 = [cx + rx * .42, cy - ry * .9], p1 = [cx + rx * 1.0, cy - ry * 3.3], p2 = [cx + rx * 1.55, cy - ry * 1.8];
  for (let i = 0; i <= 80; i++) { const q = i / 80, a = (1 - q) * (1 - q), b = 2 * q * (1 - q), d = q * q, px = a * p0[0] + b * p1[0] + d * p2[0], py = a * p0[1] + b * p1[1] + d * p2[1]; bajRSK(g, px, py, gr + (q < .3 ? 1 : 0), gr, R[2]); bajRSK(g, px, py, 1, 1, R[4]); }
  const fw = Math.max(5, Math.round(s * .11)) | 1, fh = Math.round(fw * 1.4), fx = Math.round(p2[0] - fw / 2), fy = Math.round(p2[1] + s * .05);
  bajRSK(g, p2[0], p2[1], gr, s * .05 + 1, LAT[2]); bajRSK(g, fx + 1, fy - 1, fw - 2, 1, LAT[3]); bajRSK(g, fx, fy, fw, 1, LAT[5]);
  bajLuzRSK(g, fx + 1, fy + 1, fw - 2, fh - 2, [255, 208, 110]); bajLuzRSK(g, fx + 2, fy + 2, fw - 4, Math.max(1, fh - 5), [255, 246, 204]);
  bajRSK(g, fx, fy + 1, 1, fh - 2, LAT[2]); bajRSK(g, fx + fw - 1, fy + 1, 1, fh - 2, LAT[2]); bajRSK(g, fx + (fw >> 1), fy + 1, 1, fh - 2, LAT[3]); bajRSK(g, fx, fy + fh - 1, fw, 1, LAT[2]); bajRSK(g, fx + 1, fy + fh, fw - 2, 1, LAT[1]);
  return Object.assign(bajSprSK(bajContornoSK(c, [10, 10, 28]), cm, cx / W, bajLucesDeSK(c, Math.max(2, Math.round(s / 24)))), { L, farol: [(p2[0] - cx) * cm, (H - (fy + fh / 2)) * cm], boca: [rx * .96 * cm, (H - (cy + ry * .34)) * cm], lomo: (H - (cy - ry * .97)) * cm, asiento: [rx * .12 * cm, (H - (cy - ry * .97)) * cm] });
}
/* el poste de la farola: hierro con coral y, arriba, el nido de algas donde duerme el rape (alto: 300 cm) */
function bajFarolPostePintaSK(alto = 300) { const cm = 2.6, wp = 46, hp = Math.round(alto / cm) + 6, r = mulberry32(5771), FE = [[14, 26, 40], [24, 42, 58], [40, 64, 80], [64, 92, 104], [96, 126, 132]];
  const c = decLienzoSK(wp, hp, g => { bajTramaSK(g, 20, 10, 6, hp - 16, FE, (i, j) => .25 + i * .13 + (j % 26 === 0 ? .25 : 0)); bajTramaSK(g, 15, hp - 10, 16, 10, FE, (i, j) => .5 - j * .04 + Math.sin(i / 16 * PI) * .2); bajTramaSK(g, 17, hp - 16, 12, 6, FE, (i, j) => .4 + Math.sin(i / 12 * PI) * .3);
    /* la repisa y el nido */
    bajTramaSK(g, 4, 8, 38, 4, FE, (i, j) => .7 - j * .12); for (let k = 0; k < 5; k++) bajRSK(g, 8 + k * 7, 12, 1, 3 + (k % 2) * 2, FE[2]);
    for (let x = 2; x < 44; x++) { const hh = 3 + Math.round(Math.sin(x / 46 * PI) * 3 + r() * 2); for (let y = 0; y < hh; y++) bajRSK(g, x, 8 - y, 1, 1, PAL_BAJ_SK.alga[2 + ((x + y * 3) % 3) + (y === hh - 1 ? 1 : 0)]); }
    for (let k = 0; k < 3; k++) bajCoralRamaSK(g, 21 + r() * 4, hp - 14 - k * 30 - r() * 20, 4 + r() * 4, (k % 2 ? 0 : PI) + (r() - .5) * .8, [PAL_BAJ_SK.coralR, PAL_BAJ_SK.coralN][k % 2], r, 2); });
  return Object.assign(bajSprSK(bajContornoSK(c, [6, 14, 26]), cm, .5), { alto: (hp - 8) * cm }); }

/* =====================================================================
   bajamarSK(put_, t, o): BAJAMAR, CAPITAL ADMINISTRATIVA DEL FONDO. Una avenida a lo largo de +z (la Gran Vía de las Colas: x −450…450,
   z 150…5000, suelo LLANO en y 0), con la puerta y su cartel en z 300, edificios a los dos lados en bastidores escalonados (torres de
   coral con ventanillas, archivadores gigantes, las casas de piedra del vistazo del capítulo 3), una segunda fila más alta y perdida,
   la torre del reloj, tubos neumáticos por encima (las cápsulas viajan con t), los rapes-farola (el primero de la izquierda RONCA) y, al
   fondo de la calle, la ADUANA. Detrás de todo, el telón de la ciudad lejana.
   Todo lo que otros colocan está en BAJ_CIUDAD_SK y BAJ_COLAS_SK (cm; «alto» = cm sobre el suelo, hacia arriba: es el o.y de skiSK/monstruoSK).
   o.turno   17 | { n: 18, de: 17, t0 }: el marcador (con t0 hace el cambio: medio giro, destello).
   o.ticket  0…1 (1) cuánto asoma el papelito de la boca del dispensador · o.hora (11.67) la del reloj de la torre (horas, con decimales)
   o.ronca   0…1 (1) el ronquido del rape (bajRonquidoSK(t) da su fase, para el sonido) · o.lejanos (1) las colas pintadas de lejos
   o.algas   0…1 (1) las algas de la entrada (la revelación) · o.capsulas (1) · o.rayos, o.causticas, o.particulas, o.burbujas
   o.items, o.post, o.tono, o.temblor.
   D: { fin, luz, luzSK, opcSK(x, z, extra) (extra.y: el alto, si flota), suelo (0), sitios (BAJ_CIUDAD_SK), colas (BAJ_COLAS_SK),
        cola(nombre, n, sep, desde) → [{x, alto, z, mira, i}], ronquido (bajRonquidoSK(t)), agua }.
   ===================================================================== */
const BAJ_CIUDAD_SK = {
  SUELO: 0, CALLE: { x0: -450, x1: 450, z0: 150, z1: 5000 }, ACERA: 620,
  PUERTA: { x: 0, z: 300, x0: -470, x1: 470, alto: 484, cartel: [0, -593, 300], coja: [0, -430, 297] },
  DISPENSADOR: { x: -270, z: 860, boca: [-270, -112, 852], cliente: [-185, 838], rotulo: [-270, -255, 858] },
  TABLON: { x: 290, z: 900, k: .72, papel: [290, -122, 896], lector: [290, 815] },
  MARCADOR: { x: 0, y: -420, z: 1500, w: 312, h: 146, numero: [0, -433, 1499] },
  VENTANILLA: { x: 950, z: 1500, boca: [950, -120, 1494] },
  ADUANA: { x: 0, z: 5200, puerta: { x0: -150, x1: 150, alto: 400 }, rotulo: [0, -690, 5200] },
  RELOJ: { x: 1750, z: 3200 }, SILENCIO: [-410, 812],
  FAROLAS: [[-520, 760, 1], [520, 1650, -1], [-520, 2200, 1], [520, 2850, -1], [-520, 3400, 1], [520, 4050, -1], [-520, 4500, 1], [520, 4800, -1]], RONCA: 0, FAROL_ALTO: 307,
  /* [tipo, x, z, ancho, alto, semilla, opciones] */
  EDIFICIOS: [
    ['casa', -960, 640, 620, 560, 11, { rotulo: 'NEGOCIADO 3' }], ['archivo', -900, 1260, 500, 1040, 12, { rotulo: 'ARCHIVO' }], ['torre', -930, 2000, 560, 1500, 13, { pal: 'coralR', rotulo: 'VENTANILLAS' }],
    ['casa', -1000, 2750, 700, 700, 14, { cupula: true, rotulo: 'NEGOCIADO 7' }], ['archivo', -960, 3450, 600, 1300, 15, { rotulo: 'REGISTRO' }], ['torre', -900, 4150, 520, 1250, 16, { pal: 'coralM' }], ['casa', -950, 4750, 640, 620, 17, {}],
    ['torre', 930, 720, 500, 1150, 21, { pal: 'coralN', rotulo: 'NEGOCIADO 1' }], ['casa', 950, 1500, 680, 620, 22, { ventanilla: true, rotulo: 'VENTANILLA' }], ['archivo', 940, 2150, 560, 1200, 23, { rotulo: 'NEGOCIADO 14' }],
    ['torre', 980, 2850, 600, 1700, 24, { pal: 'coralR' }], ['casa', 960, 3600, 660, 680, 25, { cupula: true, rotulo: 'NEGOCIADO 9' }], ['archivo', 920, 4300, 540, 1000, 26, {}], ['torre', 900, 4800, 480, 1300, 27, { pal: 'coralM' }],
    ['torre', -1760, 1050, 700, 2000, 31, { pal: 'coralM', fila: 2 }], ['archivo', -1900, 2400, 800, 1900, 32, { fila: 2, cajon: 34 }], ['torre', -1720, 3700, 760, 2400, 33, { pal: 'coralR', fila: 2 }], ['archivo', -2700, 3100, 900, 2300, 34, { fila: 2, cajon: 36 }],
    ['archivo', 1720, 1350, 760, 1700, 35, { fila: 2, cajon: 34 }], ['torre', 2000, 2450, 700, 2300, 36, { pal: 'coralN', fila: 2 }], ['archivo', 1680, 4100, 720, 2000, 37, { fila: 2, cajon: 34 }], ['torre', 2700, 3400, 800, 2700, 38, { pal: 'coralM', fila: 2 }],
    ['torre', -1500, 5300, 600, 1900, 39, { pal: 'coralR', fila: 2 }], ['torre', 1450, 5350, 640, 2100, 40, { pal: 'coralN', fila: 2 }]],
  /* los tubos neumáticos: [a, b, cápsulas, velocidad cm/s] (y del motor: negativa hacia arriba). El de z 1500 sostiene el marcador; sobre el de z 2300 se hace cola */
  TUBOS: [[[-630, -600, 420], [-630, -600, 4900], 5, 250], [[630, -600, 4900], [630, -600, 420], 5, 210], [[-630, -600, 1500], [630, -600, 1500], 2, 180], [[630, -600, 2300], [-630, -600, 2300], 2, 150], [[-630, -600, 3600], [630, -600, 3600], 2, 200],
    [[630, -600, 420], [630, -2700, 420], 3, 330], [[-630, -600, 4900], [-630, -2700, 4900], 3, 300], [[-630, -600, 1230], [-630, -330, 1230], 1, 120], [[630, -600, 2120], [630, -330, 2120], 1, 120], [[-630, -600, 3420], [-630, -330, 3420], 1, 120], [[630, -600, 4270], [630, -330, 4270], 1, 120]],
  TUBO_R: 19,
  /* las cuerdas de cola: cada una, una fila de postes [x, z] (de 100 cm) unidos por la maroma */
  CUERDAS: [[[-440, 1200], [-290, 1200], [-140, 1200]], [[-440, 1300], [-290, 1300], [-140, 1300]], [[-440, 1400], [-290, 1400], [-140, 1400]], [[350, 1486], [520, 1486], [690, 1486], [860, 1486]],
    [[-200, 2500], [-200, 2900], [-200, 3300], [-200, 3700], [-200, 4100], [-200, 4500], [-200, 4900]]],
};
/* LAS COLAS: pts [[x, alto, z], …] desde la CABEZA de la cola hacia atrás; mira: hacia dónde miran (±1 en x) cuando la cola no va en x.
   bajColaSK(nombre, n, sep, desde) reparte n puestos cada sep cm. Las lejanas (o.lejanos) ya vienen pintadas y no usan estos puestos. */
const BAJ_COLAS_SK = {
  numero: { pts: [[-185, 0, 838], [-150, 0, 1000], [-150, 0, 1150], [-420, 0, 1150], [-420, 0, 1250], [-150, 0, 1250], [-150, 0, 1350], [-420, 0, 1350]], mira: -1 },   /* para coger número: del dispensador al zigzag de cuerdas */
  ventanilla: { pts: [[860, 0, 1450], [300, 0, 1450], [300, 0, 1180]], mira: 1 },                    /* la del vistazo: a ras de suelo, hacia la ventanilla de la casa */
  vertical: { pts: [[-640, 40, 1940], [-640, 1240, 1940]], mira: -1 },                               /* hacia ARRIBA, pegada a la torre de coral de la izquierda */
  calle: { pts: [[-110, 0, 2500], [-110, 0, 4900]], mira: 1 },                                       /* la larga, calle abajo, hasta la aduana (junto a la cuerda) */
  diagonal: { pts: [[-640, 720, 3390], [260, 30, 2700]], mira: -1 },                                 /* cruza la calle subiendo hasta un cajón-ventanilla del Registro */
  tubo: { pts: [[-430, 622, 2300], [430, 622, 2300]], mira: -1 },                                    /* de pie sobre el tubo que cruza la calle */
};
function bajColaSK(nombre, n = 8, sep = 95, desde = 0) { const Q = BAJ_COLAS_SK[nombre], out = []; if (!Q) return out; const P = Q.pts; let i = 0, acc = 0;
  for (let k = 0; k < n; k++) { const s = desde + k * sep; let L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1], P[i + 1][2] - P[i][2]); while (i < P.length - 2 && s > acc + L) { acc += L; i++; L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1], P[i + 1][2] - P[i][2]); }
    if (s > acc + L + 1) break; const u = clamp((s - acc) / (L || 1)), dx = P[i][0] - P[i + 1][0]; out.push({ x: lerp(P[i][0], P[i + 1][0], u), alto: lerp(P[i][1], P[i + 1][1], u), z: lerp(P[i][2], P[i + 1][2], u), mira: Math.abs(dx) > 20 ? Math.sign(dx) : Q.mira ?? 1, i: k }); }
  return out; }
/* EL RONQUIDO del rape-farola (para dibujarlo y para que suene a la vez): un ciclo de 3,8 s. inhala 0…1,7 s (el pecho se llena: k 0→1, el
   farolillo sube); sopla desde 1,9 s (sopla: segundos desde que empieza; salen tres burbujas cada vez mayores) */
const BAJ_RONCA_SK = { per: 3.8, inhala: 1.7, sopla: 1.9 };
function bajRonquidoSK(t, fase = 0) { const R = BAJ_RONCA_SK, a = (((t + fase) % R.per) + R.per) % R.per, k = a < R.inhala ? sm(clamp(a / R.inhala)) : a < R.sopla ? 1 : 1 - sm(clamp((a - R.sopla) / (R.per - R.sopla - .2)));
  return { a, k, inhala: a < R.inhala, sopla: a >= R.sopla ? a - R.sopla : -1, per: R.per }; }
/* el suelo de la ciudad: la calzada de losas al tresbolillo con arena en las juntas, el bordillo, la acera de adoquín y, fuera, la arena */
function bajLosaPxSK(X, Z, x, y, fino) {
  const ax = Math.abs(X), n1 = N2(X * .0016, Z * .0016), n2 = N2(X * .009 + 5, Z * .009);
  if (Z < 150 + n1 * 160 - Math.max(0, 300 - ax) * .5 || ax > 1500 + n1 * 400 || Z > 5600) return bajArenaPxSK(X, Z, x, y, fino);
  if (ax < 470) { const fz = Math.floor(Z / 50), lx = X + (fz & 1) * 40 + 4000, fx = Math.floor(lx / 80), jx = lx - fx * 80, jz = Z - fz * 50, junta = fino && (jx < 6 || jz < 6), hs = hsh(fx, fz);
    const ar = N2(X * .004 + 20, Z * .003) - .34 + Math.pow(ax / 470, 4) * .34 + Math.max(0, 420 - Z) * .0016; if (ar > 0 && (junta || ar > .1 || !fino)) return decRampaSK(PAL_BAJ_SK.arena, .42 + ar * .9 + n2 * .2, x, y);
    return decRampaSK(PAL_BAJ_SK.losa, .66 + (hs - .5) * .3 + n1 * .2 + n2 * .1 - (junta ? .24 : fino ? 0 : .05) + (fino && jz > 6 && jz < 12 ? .08 : 0) - (hs > .93 ? .16 : 0), x, y); }
  if (ax < 486) return decRampaSK(PAL_BAJ_SK.piedra, .8 + n2 * .12 - (fino && Math.floor(Z / 60) * 60 > Z - 6 ? .3 : 0), x, y);
  if (ax < 640 + n2 * 30) { const a = Math.floor(X / 24), b = Math.floor(Z / 24), junta = fino && ((X - a * 24) < 4 || (Z - b * 24) < 4); return decRampaSK(PAL_BAJ_SK.piedra, .42 + (hsh(a, b) - .5) * .22 + n1 * .16 - (junta ? .18 : 0), x, y); }
  const c = bajArenaPxSK(X, Z, x, y, fino); return mixc(c, PAL_BAJ_SK.losa[2], .34 + n2 * .2);
}
function bajCiudadPintaSK() {
  if (BAJ_SK.ciudad) return BAJ_SK.ciudad; const Q = BAJ_CIUDAD_SK, P = {}, Rc = { x0: -1560, x1: 1560, z0: -420, z1: 4300 }, Rl = { x0: -8000, x1: 8000, z0: -4000, z1: 10000 };
  P.cerca = { T: decTexSK(setSueloPintaSK(Rc, 6, (X, Z, x, y) => bajLosaPxSK(X, Z, x, y, true)), 6), R: Rc };
  P.lejos = { T: decTexSK(setSueloPintaSK(Rl, 28, (X, Z, x, y) => bajLosaPxSK(X, Z, x, y, false)), 28), R: Rl };
  P.edif = Q.EDIFICIOS.map(([tipo, x, z, w, h, sem, o]) => tipo === 'torre' ? bajTorrePintaSK(sem, w, h, PAL_BAJ_SK[o.pal || 'coralR'], o) : tipo === 'archivo' ? bajArchivoPintaSK(sem, w, h, o) : bajCasaPintaSK(sem, w, h, o));
  P.aduana = bajAduanaPintaSK(); P.reloj = bajRelojPintaSK(); Object.assign(P, bajPuertaPintaSK(), bajDispensadorPintaSK()); P.marcador = bajMarcadorPintaSK(); P.tablon = bajTablonPintaSK();
  P.silencio = bajRotuloPintaSK('SILENCIO', { alto: 62 }); P.rAduana = bajRotuloPintaSK('ADUANA', { alto: 84, flecha: 1 }); P.rFila = bajRotuloPintaSK('FILA ÚNICA', { alto: 58 });
  P.posteC = bajPostePintaSK(); P.rape = bajRapePintaSK(176, 2.6, 1); P.rape2 = bajRapePintaSK(160, 2.6, 5); P.poste = bajFarolPostePintaSK(300);
  /* los peces de las colas lejanas (los del vistazo) */
  P.peces = []; if (typeof ciuPezPintaSK === 'function') for (let i = 0; i < 6; i++) { const S = ciuPezPintaSK(101 + i * 7); P.peces.push({ c: S.c, box: S.box, nie: S.niebla || null }); }
  /* los tubos, en tramos de 450 cm (cada uno a su z) */
  P.tubos = []; Q.TUBOS.forEach(([a, b, n, v], li) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), np = Math.max(1, Math.ceil(L / 450)), Ln = { L, n, v, f: li * 137 };
    for (let k = 0; k < np; k++) { const u0 = k / np, u1 = (k + 1) / np; P.tubos.push({ a: [lerp(a[0], b[0], u0), lerp(a[1], b[1], u0), lerp(a[2], b[2], u0)], b: [lerp(a[0], b[0], u1), lerp(a[1], b[1], u1), lerp(a[2], b[2], u1)], s0: u0 * L, s1: u1 * L, Ln, r: Q.TUBO_R }); } });
  const F = bajFondoPintaSK(); P.kelp = F.kelp; P.sil = F.sil; P.matas = F.matas; P.corales = F.corales; P.rocas = F.rocas;
  /* las algas de la entrada y de las afueras */
  P.algas = []; { const r = mulberry32(5781); for (let i = 0; i < 34; i++) { const z = -2100 + r() * 2250, lado = i % 2 ? 1 : -1; P.algas.push([lado * (420 + r() * r() * 2600 + Math.max(0, z + 400) * .5), z, i % 5, .8 + r() * .8]); }
    for (let i = 0; i < 8; i++) P.algas.push([(r() - .5) * 620, -2120 + r() * 520, i % 5, .7 + r() * .5]); for (let i = 0; i < 16; i++) { const lado = i % 2 ? 1 : -1; P.algas.push([lado * (2300 + r() * 2400), 300 + r() * 5200, i % 5, 1 + r() * .9]); } }
  return (BAJ_SK.ciudad = P);
}
/* un tramo de tubo neumático: vidrio con sus aros de latón y, si le toca, la cápsula que pasa */
function bajTuboSK(t, P, kc = 1) {
  const zn = CAM.z + 40; let a = P.a, b = P.b; if (a[2] < zn && b[2] < zn) return; if (a[2] < zn) { const u = (zn - a[2]) / (b[2] - a[2]); a = [lerp(a[0], b[0], u), lerp(a[1], b[1], u), zn]; } else if (b[2] < zn) { const u = (zn - b[2]) / (a[2] - b[2]); b = [lerp(b[0], a[0], u), lerp(b[1], a[1], u), zn]; }
  const pa = PJ(a[0], a[1], a[2]), pb = PJ(b[0], b[1], b[2]), sa = PS(a[2]), sb = PS(b[2]), dx = pb[0] - pa[0], dy = pb[1] - pa[1], d = Math.hypot(dx, dy); if (d < .4) return;
  if (Math.max(pa[0], pb[0]) < -SW / 2 - 60 || Math.min(pa[0], pb[0]) > SW / 2 + 60 || Math.max(pa[1], pb[1]) < -560 || Math.min(pa[1], pb[1]) > 560) return;
  const nx = -dy / d, ny = dx / d, r = P.r, f = bajNieSK((a[2] + b[2]) / 2), N = BAJ_NIEBLA_SK, ra = r * sa, rb = r * sb, LAT = PAL_BAJ_SK.laton;
  ctx.beginPath(); ctx.moveTo(pa[0] + nx * ra, pa[1] + ny * ra); ctx.lineTo(pb[0] + nx * rb, pb[1] + ny * rb); ctx.lineTo(pb[0] - nx * rb, pb[1] - ny * rb); ctx.lineTo(pa[0] - nx * ra, pa[1] - ny * ra); ctx.closePath();
  ctx.fillStyle = cssc(mixc([130, 214, 220], N, f * .7), .24); ctx.fill(); ctx.lineJoin = 'round'; ctx.strokeStyle = cssc(mixc([196, 240, 236], N, f * .75), .75); ctx.lineWidth = Math.max(1 / U, r * .15 * (sa + sb) / 2); ctx.stroke();
  if (f < .7) { ctx.strokeStyle = `rgba(255,255,255,${.34 * (1 - f)})`; ctx.beginPath(); ctx.moveTo(pa[0] + nx * ra * .45, pa[1] + ny * ra * .45); ctx.lineTo(pb[0] + nx * rb * .45, pb[1] + ny * rb * .45); ctx.stroke(); }
  const L = P.s1 - P.s0, A = P.a, B = P.b; ctx.strokeStyle = cssc(mixc(LAT[4], N, f * .8)); ctx.lineCap = 'butt';
  for (let s = Math.ceil(P.s0 / 225) * 225; s < P.s1; s += 225) { const u = (s - P.s0) / L, wz = lerp(A[2], B[2], u); if (wz < zn) continue; const p = PJ(lerp(A[0], B[0], u), lerp(A[1], B[1], u), wz), sc = PS(wz), rr = r * 1.22 * sc; ctx.lineWidth = Math.max(1.4 / U, 10 * sc); ctx.beginPath(); ctx.moveTo(p[0] + nx * rr, p[1] + ny * rr); ctx.lineTo(p[0] - nx * rr, p[1] - ny * rr); ctx.stroke(); }
  if (kc > .01) { const Ln = P.Ln; for (let k = 0; k < Ln.n; k++) { const s = (((t * Ln.v + k * Ln.L / Ln.n + Ln.f) % Ln.L) + Ln.L) % Ln.L; if (s < P.s0 || s >= P.s1) continue; const u = (s - P.s0) / L, wz = lerp(A[2], B[2], u); if (wz < zn) continue;
      const p = PJ(lerp(A[0], B[0], u), lerp(A[1], B[1], u), wz), sc = PS(wz), cl = Math.max(20 * sc, 1.5 / U), cr = Math.max(r * .6 * sc, 1 / U); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(dy, dx)); ctx.globalAlpha = kc;
      ctx.fillStyle = cssc(mixc(LAT[5], N, f * .6)); ctx.fillRect(-cl, -cr, cl * 2, cr * 2); ctx.fillStyle = cssc(mixc(BAJ_ROJO_SK, N, f * .6)); ctx.fillRect(-cl * .34, -cr, cl * .68, cr * 2); ctx.fillStyle = cssc(mixc(LAT[2], N, f * .6)); ctx.fillRect(-cl, cr * .3, cl * 2, cr * .7); ctx.restore(); } }
}
/* la maroma entre dos postes (cae un poco en el centro) */
function bajMaromaSK(a, b) { const y = -92, pa = PJ(a[0], y, a[1]), pb = PJ(b[0], y, b[1]), zm = (a[1] + b[1]) / 2, pm = PJ((a[0] + b[0]) / 2, y + 34, zm), s = PS(zm), f = bajNieSK(zm);
  ctx.lineCap = 'round'; ctx.strokeStyle = cssc(mixc([150, 36, 54], BAJ_NIEBLA_SK, f)); ctx.lineWidth = Math.max(1.6 / U, 5 * s); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.quadraticCurveTo(pm[0], pm[1], pb[0], pb[1]); ctx.stroke();
  if (f < .6) { ctx.strokeStyle = cssc(mixc([226, 96, 104], BAJ_NIEBLA_SK, f), .8); ctx.lineWidth = Math.max(1 / U, 1.6 * s); ctx.beginPath(); ctx.moveTo(pa[0], pa[1] - 1.2 * s); ctx.quadraticCurveTo(pm[0], pm[1] - 1.2 * s, pb[0], pb[1] - 1.2 * s); ctx.stroke(); } }
/* UN RAPE-FAROLA en (x, z) mirando a lado (±1): el poste, el rape dormido en su nido (respira; con o.ronca, ronca) y la luz del farolillo.
   Devuelve dónde está el farolillo [x, y, z]. o: { ronca 0…1, fase, alto, S (otro rape), k (escala del rape) } */
function bajFarolaSK(put_, t, x, z, lado, o = {}) {
  const P = bajCiudadPintaSK(), S = o.S || P.rape, alto = o.alto ?? P.poste.alto, ron = o.ronca ?? 0, R = bajRonquidoSK(t, o.fase ?? 0), resp = ron > .01 ? R.k * ron : .5 + .5 * Math.sin(t * 1.15 + x * .01 + z * .003), kk = (o.k ?? 1) * (1 + (ron > .01 ? .05 : .022) * resp);
  const fx = x + lado * S.farol[0] * kk, fy = -alto - S.farol[1] * kk;
  put_(z, () => { const f = bajNieSK(z), s = PS(z); if (o.poste !== false) { sombraContacto(x - 20, x + 20, z - 12, z + 12, { r: 20, a: .42, col: [8, 24, 44], round: true }); bajBillSK(P.poste, x, 0, z); }
    bajBillSK(S, x, -alto, z, { sx: lado, k: kk });
    const p = PJ(fx, fy, z), fl = (.88 + .12 * Math.sin(t * 5.3 + x) * Math.sin(t * 1.7 + z)) * (ron > .01 ? .72 + .28 * R.k : 1);
    const nf = (1 - f) * (1 - f); LGT(p[0], p[1], 470 * s, '255,184,96', (.13 + .22 * nf) * fl); LGF(p[0], p[1], 56 * s, '255,232,170', (.2 + .26 * nf) * fl); if (f < .7 && o.suelo !== false) { const q = PJ(fx, -6, z); LGT(q[0], q[1], 300 * s, '255,188,100', .2 * fl * nf); } });
  if (ron > .01 && R.sopla >= 0) put_(z - 1, () => { const s = PS(z); for (let i = 0; i < 3; i++) { const a = R.sopla - i * .24; if (a < 0 || a > 1.5) continue; const bx = x + lado * (S.boca[0] * kk + 12 + a * 30 + Math.sin(a * 5 + i) * 7), by = -alto - S.boca[1] * kk - 6 - a * 78; bajBurbDibSK(PJ(bx, by, z), (5 + i * 3.5 + a * 5) * s * ron, clamp(1.5 - a) * Math.min(1, a * 8)); } ctx.globalAlpha = 1; });
  return [fx, fy, z];
}
function bajamarSK(put_, t, o = {}) {
  const Q = BAJ_CIUDAD_SK, P = bajCiudadPintaSK(), prof = BAJ_PROF_SK, C = bajColSK(prof), N = C.niebla; lightsBegin(); T0(); if (o.temblor && typeof tiembleSK === 'function') tiembleSK(t, o.temblor);
  bajFondoAguaSK(t, C, { brillo: .4 });
  /* la ciudad lejana y su resplandor */
  bajTelonSK(t, 0, 9800, { a: .8, luces: .9 }); { const p = PJ(0, -500, 9800), s = PS(9800); LGT(p[0], p[1], 5200 * s, '255,190,110', .16); }
  /* el suelo */
  { const L = P.lejos; hplane(L.T, L.R.x0, L.R.x1, L.R.z0, L.R.z1, 0); } decNitSK(() => { const G = P.cerca; hplane(G.T, G.R.x0, G.R.x1, G.R.z0, G.R.z1, 0); });
  bajBrumaSueloSK(N, CAM.z + 11000, CAM.z + 2400, .96);
  /* los edificios */
  Q.EDIFICIOS.forEach(([tipo, x, z, w, h, sem, eo], i) => put_(z, () => { const S = P.edif[i]; if (eo.fila !== 2) sombraContacto(x - w * .46, x + w * .46, z - 50, z + 10, { r: 60, a: .5, col: [6, 22, 40] }); bajBillSK(S, x, 0, z, { niebla: eo.fila === 2 ? 1.12 : 1 }); }));
  put_(Q.ADUANA.z, () => { const A = Q.ADUANA; bajBillSK(P.aduana, A.x, 0, A.z); const p = PJ(A.x, -200, A.z), s = PS(A.z); LGT(p[0], p[1], 640 * s, '255,186,100', .3); });
  put_(Q.RELOJ.z, () => { const R = Q.RELOJ, S = P.reloj; bajBillSK(S, R.x, 0, R.z, { niebla: 1.05 }); const p = PJ(R.x, -S.cara, R.z), s = PS(R.z), h = o.hora ?? 11.67, am = (h % 1) * TAU, ah = (h % 12) / 12 * TAU; LGT(p[0], p[1], 520 * s, '200,240,220', .22);
    ctx.strokeStyle = 'rgb(20,36,56)'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.4 / U, 9 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.sin(am) * S.r * .82 * s, p[1] - Math.cos(am) * S.r * .82 * s); ctx.stroke(); ctx.lineWidth = Math.max(1.8 / U, 13 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + Math.sin(ah) * S.r * .52 * s, p[1] - Math.cos(ah) * S.r * .52 * s); ctx.stroke(); });
  /* la puerta, con su cartel y la placa que cuelga */
  put_(Q.PUERTA.z, () => { const G = Q.PUERTA; for (const sx of [-1, 1]) sombraContacto(sx * 550 - 80, sx * 550 + 80, G.z - 30, G.z + 20, { r: 40, a: .5, col: [6, 22, 40] }); bajBillSK(P.puerta, G.x, 0, G.z, { niebla: .8 });
    const p = PJ(0, -640, G.z), s = PS(G.z); LGT(p[0], p[1], 760 * s, '255,214,140', .3); decBillSK(P.coja, G.coja[0], G.coja[1] + 52, G.coja[2], { rot: Math.sin(t * .9) * .03, px: 0, py: -104 }); });
  /* las farolas */
  Q.FAROLAS.forEach(([x, z, lado], i) => bajFarolaSK(put_, t, x, z, lado, { ronca: i === Q.RONCA ? (o.ronca ?? 1) : 0, S: i % 3 === 2 ? P.rape2 : P.rape }));
  put_(Q.SILENCIO[1], () => { const [x, z] = Q.SILENCIO; bajBillSK(P.silencio, x, 0, z); }); put_(2460, () => bajBillSK(P.rAduana, 400, 0, 2460)); put_(1092, () => bajBillSK(P.rFila, -85, 0, 1092));
  /* los tubos y las cuerdas */
  for (const Tb of P.tubos) put_((Tb.a[2] + Tb.b[2]) / 2 + .3, () => bajTuboSK(t, Tb, o.capsulas ?? 1));
  for (const fila of Q.CUERDAS) for (let k = 0; k < fila.length; k++) { const a = fila[k], b = fila[k + 1]; put_(a[1], () => { sombraContacto(a[0] - 7, a[0] + 7, a[1] - 5, a[1] + 5, { r: 8, a: .35, col: [8, 24, 44], round: true }); bajBillSK(P.posteC, a[0], 0, a[1]); }); if (b) put_((a[1] + b[1]) / 2 - .2, () => bajMaromaSK(a, b)); }
  /* el dispensador, el tablón y el marcador */
  put_(Q.DISPENSADOR.z, () => { const D0 = Q.DISPENSADOR, tk = clamp(o.ticket ?? 1); sombraContacto(D0.x - 46, D0.x + 46, D0.z - 20, D0.z + 16, { r: 22, a: .45, col: [8, 24, 44], round: true }); bajBillSK(P.disp, D0.x, 0, D0.z, { niebla: 0 });
    if (tk > .02) { const s = PS(D0.z), p = PJ(D0.boca[0], D0.boca[1], D0.z), w = 26 * s, hh = 31 * s * tk; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(P.papel.c, 0, 12 * (1 - tk), 10, 12 * tk, p[0] - w / 2, p[1], w, hh); ctx.restore(); }
    const p = PJ(D0.x, -196, D0.z), s = PS(D0.z); LGF(p[0], p[1], 26 * s, '255,90,80', .5 + .3 * Math.sin(t * 3)); });
  put_(Q.TABLON.z, () => { const B = Q.TABLON; sombraContacto(B.x - 130, B.x + 130, B.z - 6, B.z + 14, { r: 20, a: .4, col: [8, 24, 44] }); bajBillSK(P.tablon, B.x, 0, B.z, { niebla: 0, k: B.k }); });
  put_(Q.MARCADOR.z - .2, () => { const M = Q.MARCADOR, tu = o.turno ?? 17, Tn = typeof tu === 'object' ? tu : { n: tu }, s = PS(M.z); let n = Tn.n, ky = 1, fl = 0; if (Tn.t0 != null) { const a = (t - Tn.t0) / .42; if (a < 0) n = Tn.de ?? Tn.n - 1; else if (a < 1) { if (a < .5) { n = Tn.de ?? Tn.n - 1; ky = 1 - a * 2; } else ky = a * 2 - 1; } fl = Math.exp(-Math.max(0, a - .5) * 2.2) * (a > .5 ? 1 : 0); }
    ctx.strokeStyle = cssc(PAL_BAJ_SK.laton[3]); ctx.lineWidth = Math.max(1.2 / U, 4 * s); for (const dx of [-120, 120]) { const a0 = PJ(M.x + dx, -600, M.z), a1 = PJ(M.x + dx, M.y - M.h + 2, M.z); ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke(); }
    bajBillSK(P.marcador, M.x, M.y, M.z, { niebla: .5 }); const S = bajNumeroSK(n), b = S.box, p = PJ(M.numero[0], M.numero[1], M.z), w = (b[2] - b[0]) * s, hh = -b[1] * s; ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(S.c, p[0] - w / 2, p[1] - hh / 2 - hh * ky / 2, w, hh * ky); ctx.restore();
    LGT(p[0], p[1] - hh / 2, 250 * s, '255,196,104', .32 + fl * .5); LGF(p[0], p[1] - hh / 2, 90 * s, '255,214,130', .22 + fl * .6); });
  /* el coral y las matas al pie de los edificios, las algas de la entrada y de las afueras */
  for (let i = 0; i < 46; i++) { const h = q => hsh(i, q + 520), lado = i % 2 ? 1 : -1, z = 380 + h(1) * 4700, x = lado * (505 + h(2) * 130); if (z - CAM.z > 260) put_(z, () => { if (i % 3 === 0) bajBillSK(P.corales[i % 5], x, 0, z, { k: .8 + h(3) * .7 }); else bajAlgaSK(P.matas[i % 3], x, z, t, { k: .7 + h(3) * .6 }); }); }
  const ka = o.algas ?? 1; if (ka > .01) P.algas.forEach(([x, z, q, k], i) => { const d = z - CAM.z; if (d < 330) return;   /* las de muy cerca, fuera; las de cerca, siluetas desenfocadas (el primer término de la revelación) */
    if (d < 760) { if (i % 2 === 0) put_(z, () => bajAlgaSK(P.sil[i % 2 ? 1 : (i >> 1) % 2], x, z, t, { k: k * .9, entero: true, a: .9 * ka, sx: i % 4 ? -1 : 1, amp: 16 })); return; }
    put_(z, () => bajAlgaSK(P.kelp[q], x, z, t, { k, sx: i % 2 ? -1 : 1, a: ka < 1 ? ka : undefined })); });
  /* las colas lejanas, pintadas (los peces del vistazo): calle abajo, torre arriba, sobre un tubo y en diagonal */
  if ((o.lejanos ?? 1) > .01 && P.peces.length) { const pez = (i, x, alto, z, mira) => { const kl = (o.lejanos ?? 1) * clamp((z - CAM.z - 1500) / 700); if (kl > .02) put_(z, () => { const S = P.peces[i % P.peces.length], f = bajNieSK(z), y = -alto - 30 + Math.sin(t * 1.3 + i * 1.7) * 5; ctx.save(); ctx.imageSmoothingEnabled = false; bill(f > .9 && S.nie ? { c: S.nie, box: S.box } : S, x, y, z, { sx: mira, k: 1.5, a: kl }); if (f > .02 && f <= .9 && S.nie) bill({ c: S.nie, box: S.box }, x, y, z, { sx: mira, k: 1.5, a: f * kl }); ctx.restore(); }); };
    for (let i = 0; i < 11; i++) pez(i, -110 + (i % 2) * 14, 10, 3760 + i * 112, 1); for (let i = 0; i < 13; i++) pez(i + 20, 655, 70 + i * 112, 2800, 1); for (let i = 0; i < 8; i++) pez(i + 40, -400 + i * 112, 622, 3600 - 2, -1); for (let i = 0; i < 9; i++) pez(i + 60, -250 - i * 48, 60 + i * 96, 3900 + i * 26, -1); }
  /* el agua */
  const A = bajAguaSK(t, { put: put_, prof, suelo: { x0: -1700, x1: 1700, z0: Math.max(-2600, CAM.z), z1: 5300, y: 0 }, suelo0: 0, rayos: (o.rayos ?? 1) * 1.55, causticas: o.causticas, particulas: o.particulas, burbujas: o.burbujas, origen: [W * .3, -H * 1.2], sem: 11 });
  const fin = decCierreSK(o, { tono: [190, 232, 236], vig: .72, antesLuz: () => { A.velo(); if (o.antesLuz) o.antesLuz(); } });
  const FA = Q.FAROLAS, luz = (x, y, z) => { let m = 0; for (let i = 0; i < FA.length; i++) { const d = Math.hypot(x - (FA[i][0] + FA[i][2] * 96), z - FA[i][1]) / 460; if (d < 1 && 1 - d > m) m = 1 - d; } return { k: .32 + m * .34, col: mixc([116, 214, 226], [255, 206, 130], m) }; };
  const D = { fin, luz, suelo: 0, sitios: Q, colas: BAJ_COLAS_SK, cola: bajColaSK, ronquido: bajRonquidoSK(t), agua: A };
  D.opcSK = (x, z, ex = {}) => ({ y: 0, luz: D.luzSK ? D.luzSK(x, -80, z) : undefined, borde: { col: [190, 246, 240], a: .45, lado: 'arriba' }, sombraCol: '8,28,50', sombraA: .34, ...ex });
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   bordeSK(put_, t, o): EL BORDE DE LA CIUDAD SOBRE EL ABISMO. La meseta de Bajamar (suelo LLANO, y 0) se acaba en un acantilado: el canto
   (BAJ_BORDE_SK.CANTO, en planta) viene de la izquierda, hace un saliente y se pierde hacia el fondo; a la derecha y por delante, el vacío:
   el azul que cae a negro, con algo lejano que brilla muy abajo. En la punta del saliente, sobre una roca, la FAROLA-RAPE GRANDE, que
   ronca, con el farolillo colgando sobre el abismo: SKI se sienta en su lomo (D.asiento, que sube y baja con el ronquido). Detrás, a la
   izquierda, la ciudad con sus luces (los mismos edificios de bajamarSK) y el telón lejano. La cámara va SOBRE el vacío, mirando al saliente.
     BAJ_BORDE_SK: FAROLA {x 190, z 1480, lado 1 (mira a +x, al abismo)} · ASIENTO [208, 306, 1480] (x, alto, z: en reposo) · BRUSCA [−270, 1240]
       (pasta en una pradera de cintas) · PLIEGO [−50, 1370] · ROTULO «NO ASOMARSE» · BRILLO [2500, 2300, 7000] (x, y del motor —abajo—, z).
     o.brilla  t0: el fondo empieza a brillar (sube en 3,5 s: el abismo se enciende desde abajo, el acantilado y la meseta se iluminan,
               D.luz pasa a venir de abajo) · o.brillaCol ([196, 246, 255]) · o.ronca 0…1 (1) · o.rayos, o.particulas, o.burbujas ·
     o.items, o.post, o.tono, o.temblor.
   D: { fin, luz, luzSK, opcSK(x, z, extra), suelo (0), sitios (BAJ_BORDE_SK), asiento [x, alto, z] (en este instante), farol [x, y, z],
        brilla (0…1), ronquido, dentro(x, z) (si ese punto es meseta), agua }.
   ===================================================================== */
const BAJ_BORDE_SK = {
  SUELO: 0, PROF: .8,
  CANTO: [[-6000, 400], [-3600, 430], [-1500, 520], [-560, 700], [-150, 1000], [150, 1220], [300, 1470], [210, 1800], [330, 2300], [130, 3200], [-60, 5000], [-240, 6200]],
  FAROLA: { x: 190, z: 1480, lado: 1, pedestal: 150 }, ASIENTO: [208, 306, 1480], BRUSCA: [-270, 1240], PLIEGO: [-50, 1370], ROTULO: [-390, 1060], BRILLO: [2500, 2300, 7000],
  /* [índice en BAJ_CIUDAD_SK.EDIFICIOS, x, z] */
  EDIFICIOS: [[0, -1500, 2300], [9, -700, 2900], [2, -2300, 2700], [4, -1350, 3500], [10, -400, 4100], [3, -2500, 4000], [14, -3300, 3300], [15, -1900, 4700], [17, -900, 5300], [16, -3400, 5200]],
  FAROLAS: [[-760, 2050, 1], [-250, 3300, 1], [-1700, 1500, -1]],
  POSTES: [[-1500, 640], [-1180, 700], [-860, 760], [-560, 840]],
};
/* el canto se trocea en tramos de ~260 cm con un poco de desorden (sin estado: una vez, al cargar el módulo): más caras, menos regla */
(() => { const K = BAJ_BORDE_SK.CANTO, out = [K[0]]; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.min(7, Math.round(L / (b[1] > 2600 ? 520 : 260)))), nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L;
    for (let k = 1; k <= n; k++) { const u = k / n, j = k < n ? (hsh(i * 13 + k, 700) - .5) * (b[1] > 2600 ? 110 : 64) : 0; out.push([Math.round(lerp(a[0], b[0], u) + nx * j), Math.round(lerp(a[1], b[1], u) + nz * j)]); } } BAJ_BORDE_SK.CANTO = out; })();
function bajBordeDentroSK(X, Z) { const P = BAJ_BORDE_SK.CANTO, n = P.length + 1; let dentro = false;   /* la meseta: el canto y, por detrás, hasta x −6000 y z 6200 */
  for (let i = 0, j = n - 1; i < n; j = i++) { const ax = i < P.length ? P[i][0] : -6000, az = i < P.length ? P[i][1] : 6200, bx = j < P.length ? P[j][0] : -6000, bz = j < P.length ? P[j][1] : 6200; if ((az > Z) !== (bz > Z) && X < (bx - ax) * (Z - az) / (bz - az) + ax) dentro = !dentro; }
  return dentro; }
function bajBordeDistSK(X, Z) { const P = BAJ_BORDE_SK.CANTO; let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const ax = P[i][0], az = P[i][1], dx = P[i + 1][0] - ax, dz = P[i + 1][1] - az, u = clamp(((X - ax) * dx + (Z - az) * dz) / (dx * dx + dz * dz)), d = Math.hypot(X - ax - dx * u, Z - az - dz * u); if (d < m) m = d; } return m; }
function bajBordePintaSK() {
  if (BAJ_SK.borde) return BAJ_SK.borde; const P = {}, Rc = { x0: -1100, x1: 420, z0: 560, z1: 2500 }, Rl = { x0: -6000, x1: 400, z0: 380, z1: 6200 };
  const px = (fino) => (X, Z, x, y) => { if (!bajBordeDentroSK(X, Z)) return null; const d = bajBordeDistSK(X, Z), n2 = N2(X * .011, Z * .011), n3 = N2(X * .04 + 9, Z * .04);
    if (d < 70 + n2 * 50) return decRampaSK(PAL_BAJ_SK.roca, .5 + (d < 12 ? .34 : 0) + n3 * .2 + n2 * .14 - (Math.abs(N2(X * .02, Z * .05)) < .03 ? .2 : 0), x, y);
    const c = bajArenaPxSK(X, Z, x, y, fino), ciudad = clamp((Z - 1900 - X * .25) / 700) * clamp((-X - 200) / 500); if (ciudad > .3 + n2 * .4) return bajLosaPxSK(clamp(X % 900, -440, 440), Z, x, y, fino); return mixc(c, PAL_BAJ_SK.roca[3], .22 + n3 * .12); };
  P.cerca = { T: decTexSK(setSueloPintaSK(Rc, 5, px(true)), 5), R: Rc }; P.lejos = { T: decTexSK(setSueloPintaSK(Rl, 14, px(false)), 14), R: Rl };
  P.rapeG = bajRapePintaSK(330, 2.6, 9); P.pedestal = bajRocaPintaSK(5801, 300, 176, { cm: 2.6, coral: 2 }); P.noasomarse = bajRotuloPintaSK('NO ASOMARSE', { alto: 60 }); P.fin = bajRotuloPintaSK('FIN DE BAJAMAR', { alto: 78 });
  /* las agujas de roca de lo hondo: siluetas afiladas, desenfocadas una vez, que se deshacen por abajo */
  P.agujas = [5811, 5812, 5813].map(sem => { const r = mulberry32(sem), c = decLienzoSK(72, 200, g => { g.fillStyle = cssc(BAJ_NIEBLA_SK); for (let k = 0; k < 4; k++) { const cx = 36 + (r() - .5) * 34, top = k === 0 ? 4 : 30 + r() * 80, w0 = 10 + r() * 12; g.beginPath(); g.moveTo(cx - 2, top); for (let y = top; y <= 200; y += 12) g.lineTo(cx + w0 * (.2 + (y - top) / 120) + (r() - .5) * 7, y); for (let y = 200; y >= top; y -= 12) g.lineTo(cx - w0 * (.2 + (y - top) / 120) + (r() - .5) * 7, y); g.closePath(); g.fill(); }
      g.globalCompositeOperation = 'destination-in'; const gr = g.createLinearGradient(0, 70, 0, 200); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 72, 200); }); return decSprSK(decBorrosoSK(c, 2), 12, .5); });
  /* una chispa: lo que brilla abajo */
  P.chispa = decLienzoSK(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(210,245,255,.6)'); gr.addColorStop(1, 'rgba(160,220,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(31, 8, 2, 48); g.fillRect(8, 31, 48, 2); });
  return (BAJ_SK.borde = P);
}
function bordeSK(put_, t, o = {}) {
  const Q = BAJ_BORDE_SK, P = bajBordePintaSK(), PC = bajCiudadPintaSK(), prof = Q.PROF, C = bajColSK(prof), N = C.niebla; lightsBegin(); T0(); if (o.temblor && typeof tiembleSK === 'function') tiembleSK(t, o.temblor);
  const kb = o.brilla != null ? sm(clamp((t - o.brilla) / 3.5)) : 0, bc = o.brillaCol || [196, 246, 255], bcs = bc.join(','), late = .86 + .14 * Math.sin(t * 2.3) * Math.sin(t * .9 + 1);
  /* el agua de arriba y el abismo: del horizonte para abajo, el azul cae a negro */
  bajFondoAguaSK(t, C, { brillo: .3 });
  const abismo = (a0) => { const yh = CAM.ty, g = ctx.createLinearGradient(0, yh - 280, 0, yh + 640), c1 = mixc(C.abajo, [4, 20, 44], .3); g.addColorStop(0, cssc(c1, 0)); g.addColorStop(.2, cssc(c1, .3 * a0)); g.addColorStop(.36, cssc(c1, .78 * a0)); g.addColorStop(.52, cssc(mixc([3, 13, 34], bc, kb * .2), .95 * a0)); g.addColorStop(.74, cssc(mixc([2, 8, 24], bc, kb * .32), a0)); g.addColorStop(1, cssc(mixc([0, 3, 12], bc, kb * .6), a0)); ctx.fillStyle = g; ctx.fillRect(-SW, yh - 280, SW * 2, 1500); };
  abismo(1);
  /* agujas de roca que suben de lo hondo, muy lejos (siluetas), y el negro que se las come por abajo */
  { const Ag = [[2300, 2300, 6400, 3.4, 0, .5], [4300, 2700, 8200, 4.6, 1, .4], [900, 3000, 4700, 2.6, 2, .5], [3300, 3300, 5600, 3, 0, .42], [6200, 2600, 9500, 5.4, 2, .3], [1700, 3900, 3600, 2.2, 1, .38]]; ctx.save(); ctx.imageSmoothingEnabled = true;
    for (const [x, y, z, k, q, a] of Ag) if (z - CAM.z > 600) bill(P.agujas[q], x, y, z, { k, a }); ctx.restore();
    const yh = CAM.ty, g = ctx.createLinearGradient(0, yh + 60, 0, yh + 560); g.addColorStop(0, 'rgba(1,6,20,0)'); g.addColorStop(1, cssc(mixc([0, 3, 12], bc, kb * .5), .96)); ctx.fillStyle = g; ctx.fillRect(-SW, yh + 60, SW * 2, 1200); }
  /* lo que brilla abajo, lejos; con o.brilla, sube y lo llena todo */
  { const B = Q.BRILLO, p = PJ(B[0], B[1], B[2]), tw = .6 + .4 * Math.sin(t * 1.7) * Math.sin(t * .63 + 2), r0 = 34 + 10 * tw; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .55 + .35 * tw; ctx.drawImage(P.chispa, p[0] - r0, p[1] - r0, r0 * 2, r0 * 2); ctx.restore();
    LGT(p[0], p[1], 150 + 900 * kb, bcs, (.2 + .1 * tw) * (1 - kb) + .5 * kb * late); if (kb > .01) { LGT(p[0] * .4, 560, 1500 * kb, bcs, .7 * kb * late); LGF(p[0] * .4, 620, 900 * kb, '255,255,255', .5 * kb * late); } }
  /* la ciudad lejana, a la izquierda */
  bajTelonSK(t, -6700, 9400, { a: .7, luces: .9 }); { const p = PJ(-4200, -500, 9400), s = PS(9400); LGT(p[0], p[1], 4200 * s, '255,190,110', .14); }
  /* el acantilado: las caras que dan a la cámara, de lejos a cerca, con sus estratos */
  { const K = Q.CANTO, caras = []; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if ((b[0] - a[0]) * (CAM.z - a[1]) - (b[1] - a[1]) * (CAM.x - a[0]) < 0 && Math.max(a[1], b[1]) > CAM.z + 20) caras.push(i); }
    caras.sort((i, j) => (K[j][1] + K[j + 1][1]) - (K[i][1] + K[i + 1][1]));
    for (const i of caras) { const a = K[i], b = K[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nz = -(b[0] - a[0]) / L, nx = (b[1] - a[1]) / L, lz = clamp(.5 - nz * .34 + nx * .2), zm = (a[1] + b[1]) / 2, f = bajNieSK(zm), H0 = 2600;
      const Pw = poly3([[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H0, b[1]], [a[0], H0, a[1]]]); if (!Pw) continue; const y0 = Math.min(PJ(a[0], 0, Math.max(a[1], CAM.z + 14))[1], PJ(b[0], 0, Math.max(b[1], CAM.z + 14))[1]), y1 = y0 + 760 * Math.max(.25, PS(Math.max(zm, CAM.z + 200))) + 200;
      const g = ctx.createLinearGradient(0, y0, 0, y1), top = mixc(mixc(PAL_BAJ_SK.roca[2], PAL_BAJ_SK.roca[5], lz), N, f); g.addColorStop(0, cssc(top)); g.addColorStop(.1, cssc(mixc(top, [10, 24, 46], .45))); g.addColorStop(.5, cssc(mixc(mixc([5, 14, 34], N, f * .5), bc, kb * .3))); g.addColorStop(1, cssc(mixc([1, 5, 16], bc, kb * .62))); ctx.fillStyle = g; ctx.fill(Pw);
      /* estratos: cornisas claras y vetas oscuras */
      for (let k = 0; k < 6; k++) { const yy = 18 + k * k * 30 + hsh(i, k) * 46, hh = 7 + hsh(i + 3, k) * 12, Ps = poly3([[a[0], yy, a[1]], [b[0], yy, b[1]], [b[0], yy + hh, b[1]], [a[0], yy + hh, a[1]]]); if (!Ps) continue; ctx.fillStyle = k % 2 ? `rgba(2,8,20,${.34 - k * .03})` : cssc(mixc(PAL_BAJ_SK.roca[5], N, f), (.3 - k * .034) * (.5 + lz)); ctx.fill(Ps); }
      for (let k = 0; k < 2; k++) { const u = .2 + hsh(i, k + 30) * .6, gx = lerp(a[0], b[0], u), gz = lerp(a[1], b[1], u), w = 5 + hsh(i, k + 40) * 7, d = 160 + hsh(i, k + 50) * 420, Pg = poly3([[gx - w, 8, gz], [gx + w, 8, gz], [gx + w * .2 + (hsh(i, k + 60) - .5) * 60, d, gz]]); if (Pg) { ctx.fillStyle = 'rgba(2,8,20,.5)'; ctx.fill(Pg); } }
      if (zm - CAM.z > 240 && f < .6) { const u = .25 + hsh(i, 80) * .5, gx = lerp(a[0], b[0], u), gz = lerp(a[1], b[1], u); if (hsh(i, 81) < .6) bajBillSK(PC.corales[i % 5], gx, 30 + hsh(i, 82) * 120, gz - 1, { k: .7 + hsh(i, 83) * .6 }); else bajAlgaSK(PC.matas[i % 3], gx, gz - 1, t, { y: 20 + hsh(i, 82) * 90, k: .8 }); }
      const Pc = poly3([[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 9, b[1]], [a[0], 9, a[1]]]); if (Pc) { ctx.fillStyle = cssc(mixc(PAL_BAJ_SK.roca[5], N, f), .9); ctx.fill(Pc); } } }
  /* la meseta: lejos, cerca, sus cáusticas (recortadas a la meseta) y la bruma */
  { const L = P.lejos; hplane(L.T, L.R.x0, L.R.x1, L.R.z0, L.R.z1, 0); } decNitSK(() => { const G = P.cerca; hplane(G.T, G.R.x0, G.R.x1, G.R.z0, G.R.z1, 0); });
  { const K = Q.CANTO, pts = K.filter(p => p[1] > CAM.z - 400).map(p => [p[0], 0, p[1]]).concat([[-6000, 0, 6200]]), Pm = poly3(pts); if (Pm) { ctx.save(); ctx.clip(Pm); if ((o.causticas ?? 1) > .01) bajCausticasSK(t, { x0: -4200, x1: 600, z0: 300, z1: 5200, y: 0 }, { k: (o.causticas ?? 1) * .7 }); bajBrumaSueloSK(N, CAM.z + 10000, CAM.z + 2300, .95);
      if (kb > .01) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(${bcs},${.2 * kb * late})`; ctx.fillRect(-SW, -600, SW * 2, 1300); } ctx.restore(); } }
  /* la ciudad, detrás: los edificios de Bajamar y dos farolas */
  for (const [ie, x, z] of Q.EDIFICIOS) { const S = PC.edif[ie], E = BAJ_CIUDAD_SK.EDIFICIOS[ie]; if (S) put_(z, () => { sombraContacto(x - E[3] * .46, x + E[3] * .46, z - 50, z + 10, { r: 60, a: .5, col: [4, 16, 34] }); bajBillSK(S, x, 0, z); }); }
  Q.FAROLAS.forEach(([x, z, lado], i) => bajFarolaSK(put_, t, x, z, lado, { S: i % 2 ? PC.rape2 : PC.rape }));
  put_(Q.ROTULO[1], () => bajBillSK(P.noasomarse, Q.ROTULO[0], 0, Q.ROTULO[1])); put_(1830, () => bajBillSK(P.fin, -80, 0, 1830));
  Q.POSTES.forEach((a, k) => { const b = Q.POSTES[k + 1]; put_(a[1], () => { sombraContacto(a[0] - 7, a[0] + 7, a[1] - 5, a[1] + 5, { r: 8, a: .35, col: [6, 20, 40], round: true }); bajBillSK(PC.posteC, a[0], 0, a[1]); }); if (b) put_((a[1] + b[1]) / 2 - .2, () => bajMaromaSK(a, b)); });
  /* el canto: rocas, coral y cintas que lo rompen; y la pradera donde pasta Brusca */
  { const K = Q.CANTO; for (let i = 1; i < K.length - 2; i++) for (let k = 0; k < 1; k++) { const h = q => hsh(i * 9 + k, q + 610), u = (k + h(1)) / 4, x = lerp(K[i][0], K[i + 1][0], u), z = lerp(K[i][1], K[i + 1][1], u), nx = -(K[i + 1][1] - K[i][1]), nz = K[i + 1][0] - K[i][0], nl = Math.hypot(nx, nz), d = 26 + h(2) * 70, X = x + nx / nl * d, Z = z + nz / nl * d;
      if (Math.hypot(X - Q.FAROLA.x, Z - Q.FAROLA.z) < 190 || Z - CAM.z < 200) continue; put_(Z, () => { if (h(3) < .34) bajBillSK(PC.rocas[3], X, 2, Z, { k: .5 + h(4) * .6, sx: h(5) < .5 ? -1 : 1 }); else if (h(3) < .62) bajBillSK(PC.corales[(i + k) % 5], X, 0, Z, { k: .7 + h(4) * .7 }); else bajAlgaSK(PC.matas[(i + k) % 3], X, Z, t, { k: .7 + h(4) * .6 }); }); }
    for (let k = 0; k < 9; k++) { const h = q => hsh(k, q + 640), X = Q.BRUSCA[0] - 150 + h(1) * 300, Z = Q.BRUSCA[1] + 20 + h(2) * 110; put_(Z, () => bajAlgaSK(PC.matas[k % 3], X, Z, t, { k: .6 + h(3) * .5 })); } }
  /* LA FAROLA-RAPE GRANDE, en la punta, sobre su roca */
  const F = Q.FAROLA; put_(F.z + .5, () => { sombraContacto(F.x - 120, F.x + 120, F.z - 40, F.z + 30, { r: 40, a: .5, col: [4, 16, 34], round: true }); bajBillSK(P.pedestal, F.x, 4, F.z, { niebla: 0 }); });
  const ron = o.ronca ?? 1, R = bajRonquidoSK(t), kk = 1 + .045 * R.k * ron, farol = bajFarolaSK(put_, t, F.x, F.z, F.lado, { S: P.rapeG, alto: F.pedestal - 8, ronca: Math.max(.011, ron), poste: false, suelo: false });
  const asiento = [F.x + F.lado * P.rapeG.asiento[0] * kk, F.pedestal - 8 + P.rapeG.asiento[1] * kk, F.z - 2];
  /* el agua */
  const A = bajAguaSK(t, { put: put_, prof, rayos: (o.rayos ?? 1) * 1.2, causticas: 0, particulas: o.particulas, burbujas: (o.burbujas ?? 1) * .6, origen: [-W * .1, -H * 1.2], sem: 17 });
  /* el tono del postFx NO se anima (cada tono nuevo cuesta ~10 ms: se recalcula): el resplandor va con un tinte */
  const fin = decCierreSK(o, { tono: [170, 214, 236], vig: .8, antesLuz: () => { A.velo(); if (kb > .01) tint(bc, .17 * kb * late, 'screen'); if (o.antesLuz) o.antesLuz(); } });
  const luz = (x, y, z) => { const d = Math.hypot(x - farol[0], z - farol[2]) / 520, m = d < 1 ? 1 - d : 0; return { k: .3 + m * .3 + kb * .34, col: mixc(mixc([104, 196, 226], [255, 206, 130], m), bc, kb * .8) }; };
  const D = { fin, luz, suelo: 0, sitios: Q, asiento, farol, brilla: kb, ronquido: R, dentro: bajBordeDentroSK, agua: A };
  D.opcSK = (x, z, ex = {}) => ({ y: 0, luz: D.luzSK ? D.luzSK(x, -80, z) : undefined, borde: kb > .05 ? { col: bc, a: .3 + .5 * kb, lado: 'abajo' } : { col: [176, 236, 240], a: .4, lado: 'arriba' }, sombraCol: '6,22,44', sombraA: .34, ...ex });
  return decConItemsSK(D, put_, t, o);
}

/* =====================================================================
   ENCUADRES Y BANCO DE PRUEBAS
   BAJ_ENC_SK[sitio][plano] = argumentos de cEnc(x, z, ps, yc, sy, cz, cy) (también copiados en DEC_ENC_SK). bajPruebaSK(sitio, t, o) dibuja
   el decorado con o.plano y a SKI en o.ski [[x, z, {opciones de skiSK; p: profundidad en 'mar'}], …] con D.opcSK (y o.brusca, o.pliego).
   ===================================================================== */
const BAJ_ENC_SK = {
  mar: { chof: [0, 1500, .5, 150, -170, 0, 460], bajo: bajMarEncSK(700, .8), medio: bajMarEncSK(1900, .9), hondo: bajMarEncSK(3700, .9), fila: [-300, 3900, .5, 2650, 0, 600, 2500] },
  bajamar: { revelacion: [0, 300, .4, -360, 60, -2300, -160], puerta: [0, 300, .62, -330, 60, -900, -170], entrada: [0, 1500, .36, -560, 40, -700, -240], general: [0, 2300, .3, -420, 60, -500, -1050], numero: [0, 2000, .5, -330, 60, 400, -170],
    calle: [0, 3000, .5, -370, 70, 800, -210], colas: [-60, 2600, .45, -470, 40, 950, -230], vertical: [-470, 1940, .5, -640, 0, 1290, -60], cartel: [0, 300, 1.05, -560, 0, -1100, -260], dispensador: [-235, 860, 1.5, -135, 30, -60, -120],
    marcador: [0, 1500, 1.8, -490, 0, 500, -330], tablon: [290, 900, 1.7, -125, 20, 100, -100], papel: [290, 896, 4.6, -122, 0, 380, -122], ventanilla: [640, 1450, .95, -170, 40, 800, -130], aduana: [0, 5200, .55, -440, 40, 3500, -200],
    farola: [-440, 760, 1.25, -340, 0, 330, -230] },
  borde: { general: [330, 1480, .6, -250, 30, -350, -300], ski: [215, 1480, 1.0, -330, 0, 600, -330], abismo: [900, 1480, .42, 150, 0, -300, -560], ciudad: [-600, 2600, .4, -420, 40, 250, -300], brusca: [-200, 1260, 1.25, -70, 60, 640, -100], alto: [200, 1480, .3, -500, 0, -900, -900] },
  fondo: { general: [0, 1500, .55, -220, 60, -500, -170], llegan: [0, 1450, .5, -420, 0, -900, -260], quiosco: [240, 1480, 1.35, -170, 0, 500, -150], cartel: [260, 1468, 2.6, -280, 0, 900, -200], ciudad: [-700, 3000, .4, -500, 0, 300, -200], ras: [100, 1420, 1.1, -60, 150, 400, -40] },
};
function bajPruebaSK(sitio, t, o = {}) {
  const E = BAJ_ENC_SK[sitio] || {}, pl = (o.plano && typeof o.plano === 'object') ? o.plano : E[o.plano] || Object.values(E)[0]; camSet(Array.isArray(pl) ? cEnc(...pl) : pl); fill('#000');
  const fn = { mar: marAbiertoSK, fondo: typeof fondoSK === 'function' ? fondoSK : null, bajamar: typeof bajamarSK === 'function' ? bajamarSK : null, borde: typeof bordeSK === 'function' ? bordeSK : null }[sitio];
  if (!fn) return; const sk = o.ski || [], op = (D, x, z, so) => D.opcSK ? (sitio === 'mar' ? D.opcSK(x, z, so.p ?? 0, so) : D.opcSK(x, z, so)) : so;
  fn(put, t, { ...o, items: (put_, tt, D) => { if (o.extra) o.extra(put_, tt, D);
    if (o.puestos && D.cola && typeof bajCiudadPintaSK === 'function') { const Pz = bajCiudadPintaSK().peces, Nq = o.puestos === true ? { numero: 14, ventanilla: 9, vertical: 12, calle: 12, diagonal: 11, tubo: 9 } : o.puestos; let q = 0;   /* figurantes de prueba en los puestos de las colas */
      for (const nom in Nq) for (const c of D.cola(nom, Nq[nom])) { const S = Pz[(q++) % Math.max(1, Pz.length)]; if (S) put_(c.z, () => { if (c.alto < 50) sombraContacto(c.x - 26, c.x + 26, c.z - 9, c.z + 9, { r: 12, a: .4, col: [8, 24, 44], round: true }); decBillSK(S, c.x, -c.alto - 22 + Math.sin(tt * 1.3 + c.i) * 4, c.z, { sx: c.mira, k: 1.15 }); }); } }
    if (o.sentado && D.asiento && typeof skiSK === 'function') skiSK(put_, tt, D.asiento[0], D.asiento[2], D.opcSK(0, 0, { y: D.asiento[1], parches: ['pecho', 'brazo', 'hombro', 'manoD'], espada: 'ganga', ...(o.sentado === true ? {} : o.sentado) }));
    for (const [x, z, so = {}] of sk) if (typeof skiSK === 'function') skiSK(put_, tt, x, z, { parches: ['pecho', 'brazo', 'hombro', 'manoD'], espada: 'ganga', ...op(D, x, z, so) });
    for (const [x, z, so = {}] of o.brusca || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'brusca', x, z, { anim: 'masticar', ...op(D, x, z, so) });
    for (const [x, z, so = {}] of o.pliego || []) if (typeof monstruoSK === 'function') monstruoSK(put_, tt, 'pliego', x, z, op(D, x, z, so)); } });
}
/* =====================================================================
   LAS CARGAS: en el capítulo 4 se pinta todo en la carga; en otro capítulo, nada (cada sitio se pinta la primera vez que se usa)
   ===================================================================== */
const BAJ_CARGA_SK = { on: false };
const bajEsCap4SK = () => { try { return BAJ_CARGA_SK.on || typeof SKBAJ !== 'undefined'; } catch (e) { return false; } };
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(
  ['Llenando el mar…', () => { if (!bajEsCap4SK()) return; bajRayoPintaSK(); bajCausPintaSK(); bajBurbPintaSK(); bajMarPintaSK(); }],
  ['Montando el quiosco de burbujas…', () => { if (!bajEsCap4SK()) return; bajTelonPintaSK(); bajFondoPintaSK(); }],
  ['Abriendo las ventanillas de Bajamar…', () => { if (!bajEsCap4SK()) return; bajCiudadPintaSK(); }],
  ['Despertando a los rapes…', () => { if (!bajEsCap4SK()) return; bajBordePintaSK(); }]);
for (const s in BAJ_ENC_SK) if (typeof DEC_ENC_SK !== 'undefined') DEC_ENC_SK[s] = { ...(DEC_ENC_SK[s] || {}), ...BAJ_ENC_SK[s] };

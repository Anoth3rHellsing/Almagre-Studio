/* =====================================================================
   SKI · CAPÍTULO 7 · LA INTEGRACIÓN: lo que se arregla al juntar las piezas (prefijo ig7)
   · LAS LUCES DE LOS SPRITES, EN UNA SOLA COPIA. repLucesSK (../src/10_reparto.js) pinta cada capa de luz del sprite (o.luz, o.borde, o.sil) como
     una copia escalada más del sprite, encima de la que ya ha pegado pxBlit. Sin GPU, en un primer plano a ras de suelo (SKI con 3–4 capas, Rescoldo
     y Chispa con 5) eso eran ~13 de los ~33 ms del cuadro (pruebas/piezas.js 310 repLucesSK). Aquí las capas se componen al tamaño del sprite
     (unos cientos de píxeles: casi gratis) y el resultado se pega una vez, con la misma geometría que repTintaSK. El dibujo es el mismo: los
     píxeles del sprite son opacos y las máscaras de borde caen dentro del sprite, así que componer «screen» o «source-over» sobre el sprite o
     sobre la pantalla da lo mismo. Con una sola capa, o si el sprite va con alfa (o.a < 1), se usa la de siempre.
     Habría que llevarlo a ../src/10_reparto.js para toda la serie (ver el informe de integración).
   ===================================================================== */
const IG7_LUZ_SK = { base: typeof repLucesSK === 'function' ? repLucesSK : null, A: null, M: null, n: 0 };
function ig7LienzoSK(k, w, h) { const c = IG7_LUZ_SK[k]; if (c && c.width >= w && c.height >= h) return c; return IG7_LUZ_SK[k] = mk(Math.max(w, c ? c.width : 0, 128), Math.max(h, c ? c.height : 0, 128)); }
if (IG7_LUZ_SK.base) repLucesSK = function (c, fx, fy, cell, flip, o) {
  const capas = [];
  for (const l of [].concat(o.luz ?? [])) { if (typeof l === 'number') { if (l < .99) capas.push([null, [6, 8, 20], 1 - l, 'source-over']); }
    else if (l && l.col) capas.push([null, l.col, l.a ?? .4, l.modo || 'screen']); }
  for (const b of [].concat(o.borde ?? [])) { if (!b) continue; let lado = b.lado || 'arriba'; if (flip) lado = { izq: 'der', der: 'izq', arribaIzq: 'arribaDer', arribaDer: 'arribaIzq' }[lado] || lado;
    capas.push([lado, b.col || [255, 255, 255], b.a ?? .7, b.modo || 'screen', b.grosor || 1]); }
  if (o.sil) capas.push([null, o.sil, 1, 'source-over']);
  const vivas = capas.filter(k => k[2] >= .02);
  if (vivas.length < 2 || (o.a != null && o.a < 1)) return IG7_LUZ_SK.base(c, fx, fy, cell, flip, o);
  const w = c.width, h = c.height, A = ig7LienzoSK('A', w, h), M = ig7LienzoSK('M', w, h), g = A.getContext('2d'), gm = M.getContext('2d');
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.drawImage(c, 0, 0);
  for (const [lado, col, a, modo, grosor] of vivas) {
    gm.globalCompositeOperation = 'source-over'; gm.clearRect(0, 0, w, h); gm.drawImage(lado ? repBordeSK(c, lado, grosor) : c, 0, 0);
    gm.globalCompositeOperation = 'source-in'; gm.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; gm.fillRect(0, 0, w, h);
    g.globalCompositeOperation = modo; g.globalAlpha = a; g.drawImage(M, 0, 0, w, h, 0, 0, w, h); }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  const cx = (c.foot ?? w / 2) + .5, sx = flip ? -1 : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.translate(Math.round(fx - cx * cell * sx), Math.round(fy - h * cell)); ctx.scale(sx, 1); ctx.drawImage(A, 0, 0, w, h, 0, 0, w * cell, h * cell);
  ctx.restore(); T0(); IG7_LUZ_SK.n++; };

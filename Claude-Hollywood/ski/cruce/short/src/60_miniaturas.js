/* =====================================================================
   SKI · ESPECIAL DE CRUCE · LAS MINIATURAS (YouTube, 1920×1080), dibujadas con el motor
   Con ?mini=<nombre> la página no reproduce el short: dibuja una miniatura. El fondo es un cuadro de la película llamado con su hora
   (la escena a pelo, sin bocadillos; con zum si hace falta), oscurecido donde va el texto; encima, la frase con la letra de la serie y el
   LOGO NUEVO (el de la cabecera: «LAS DESVENTURAS DE» y SKI en pixel con la I-espada, logoSKS en 50_short.js), no el de Cinzel del capítulo 1.
   pruebas/miniaturas.js abre la página a 1920×1080 (deviceScaleFactor 1) y guarda los píxeles del lienzo.
   Sufijo: MSK.
   ===================================================================== */
const MINI_MSK = (() => { try { return new URLSearchParams(location.search).get('mini'); } catch (e) { return null; } })();
/* el zum de la miniatura: [k, cx, cy] (cx, cy: el punto de la pantalla que se queda quieto, en unidades) */
let ZUM_MSK = null;
{ const camSetM = camSet; camSet = function (o) { camSetM(o); if (!MINI_MSK || !ZUM_MSK) return; const [k, cx, cy] = ZUM_MSK;
    CAM.zoom *= k; CAM.tx = (CAM.tx ?? 0) * k + cx * (1 - k); CAM.ty = (CAM.ty ?? 0) * k + cy * (1 - k); }; }
/* una escena a su hora, sin bocadillos, con zum opcional */
function fondoMSK(fn, ft, zum) { T_TP = ft; POS = {}; ZUM_MSK = zum || null; try { fn(ft); } finally { ZUM_MSK = null; } }
/* el logo de la serie (logoSKS) para las miniaturas: s = escala (1 a 720 de alto); (x, y) = el borde y el centro del SKI */
function logoMSK(x, y, s, o = {}) { const cell = Math.max(2, Math.round(12 * s)); return logoSKS(x, y, cell, { izq: o.align !== 'right' && o.align !== 'center', der: o.align === 'right' }); }
/* una sombra que oscurece una zona para que el texto se lea (lado: 'izq', 'der', 'arriba', 'abajo') */
function velaMSK(lado, a = .8, f = .55) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); let g;
  if (lado === 'izq') g = ctx.createLinearGradient(0, 0, W * f, 0); else if (lado === 'der') g = ctx.createLinearGradient(W, 0, W * (1 - f), 0);
  else if (lado === 'arriba') g = ctx.createLinearGradient(0, 0, 0, H * f); else g = ctx.createLinearGradient(0, H, 0, H * (1 - f));
  g.addColorStop(0, `rgba(4,6,12,${a})`); g.addColorStop(.6, `rgba(4,6,12,${a * .55})`); g.addColorStop(1, 'rgba(4,6,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un marco fino para que la miniatura no se funda con el fondo oscuro de YouTube */
function marcoMSK(col = 'rgba(255,186,84,.85)') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const b = Math.max(3, Math.round(H / 150)); ctx.fillStyle = col; ctx.fillRect(0, 0, W, b); ctx.fillRect(0, H - b, W, b); ctx.fillRect(0, 0, b, H); ctx.fillRect(W - b, 0, b, H); ctx.restore(); T0(); }
/* unas líneas de texto con la letra de la serie: L = [[texto, estilo, escala], …], alineadas a x (o.align), desde y hacia abajo; la celda
   base es la mayor que deja la línea más ancha (con su escala) en ancho px */
function frasesMSK(L, x, y, ancho, o = {}) { let base = Math.min(o.max ?? 99, Math.floor(ancho / Math.max(...L.map(([s, e, k]) => cabAnchoSK(s, e || 'ambar') * (k || 1)))));
  if (o.alto) base = Math.min(base, Math.floor(o.alto / L.reduce((a, [, , k = 1]) => a + k * (10 + (o.aire ?? 2.5)), 0)));
  let yy = y; for (const [s, e = 'ambar', k = 1, brillo] of L) { const c = Math.max(2, Math.round(base * k)), h = 10 * c; yy += h / 2;
    letraSKS(s, x, yy, c, e, { izq: o.align === 'left', der: o.align === 'right', brillo: brillo || (e === 'ambar' ? 'rgba(255,140,40,.7)' : null) }); yy += h / 2 + c * (o.aire ?? 2.5); } return yy; }
/* aclarar una zona (los cuadros de noche se pierden en pequeño): una luz de color y un contraste suave; (x, y) en fracciones de W y H, r en fracción de H */
function claraMSK(x, y, r, col, a) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [op, k] of [['color-dodge', a], ['soft-light', a * 1.2]]) { ctx.globalCompositeOperation = op; const g = ctx.createRadialGradient(W * x, H * y, 0, W * x, H * y, H * r);
  g.addColorStop(0, `rgba(${col},${k})`); g.addColorStop(.6, `rgba(${col},${k * .6})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0(); }
const MINIS_MSK = {
  /* A · «Peligro: máximo.»: SKI y Ramiro cara a cara, encima de la espada, en el bar en blanco y negro (la recomendada) */
  cara: () => { const s = H / 720; fondoMSK(sceneTresSK, 198.6, [.84, 300, 500]); velaMSK('arriba', .85, .5);
    frasesMSK([['PELIGRO:', 'hueso', .8], ['MÁXIMO.', 'ambar', 1.1]], W * .04, H * .05, W * .5, { align: 'left', aire: 1.6, alto: H * .36 });
    logoMSK(W * .97, H * .895, s * .6, { align: 'right' }); marcoMSK(); },
  /* B · «¿Sabes pelear?»: espalda con espalda, de noche, rodeados de SKIs de papel */
  pelea: () => { const s = H / 720; fondoMSK(scenePeleaSK, 443.9, [.95, 0, 500]); claraMSK(.48, .66, .75, '170,150,130', .35); velaMSK('arriba', .85, .4);
    frasesMSK([['¿SABES PELEAR?', 'ambar', 1]], W / 2, H * .06, W * .92, { align: 'center' });
    logoMSK(W * .04, H * .87, s * .75); marcoMSK(); },
  /* C · «Aquí el raro eres tú.»: la plaza al sol, y los vecinos de Almagre que miran a SKI */
  raro: () => { const s = H / 720; fondoMSK(sceneEstanqueSK, 151, [1.6, 503, 500]); velaMSK('der', .62, .6);
    frasesMSK([['AQUÍ EL RARO', 'hueso', .75], ['ERES TÚ.', 'ambar', 1.15]], W * .955, H * .07, W * .5, { align: 'right', aire: 2.2, alto: H * .42 });
    logoMSK(W * .97, H * .915, s * .5, { align: 'right' }); marcoMSK(); },
  /* EL SHORT · «Esta máscara nunca se equivoca» (su gancho): la máscara de cerca y, delante, la foto del pato; con el filo verde agua */
  short: () => { const s = H / 720; fondoMSK(sceneRuinasSK, 61.9, [1.1, 4300, 4200]); ruiFotoPantallaCR(0, W * .76, H * .37, H * .7, .06); velaMSK('abajo', .9, .4);
    frasesMSK([['ESTA MÁSCARA', 'hueso', .7], ['NUNCA SE EQUIVOCA', 'ambar', 1]], W * .045, H * .74, W * .91, { align: 'left', aire: 1.6, alto: H * .25 });
    logoMSK(W * .965, H * .83, s * .45, { align: 'right' }); marcoMSK('rgba(122,240,208,.85)'); },
  /* de prueba: un cuadro cualquiera, sin texto (pruebas/fotos.js): window.__foto = [escena, hora, zum] */
  foto: () => { if (!window.__foto) { fill('#000'); return; } const [fn, ft, z] = window.__foto; fondoMSK(globalThis[fn], ft, z || null); },
};
function drawMSK() { const n = window.__mini || MINI_MSK, f = MINIS_MSK[n]; if (f) f(); else { fill('#000'); letraSKS('miniatura sin definir: ' + n, W / 2, H / 2, 4, 'hueso'); } }

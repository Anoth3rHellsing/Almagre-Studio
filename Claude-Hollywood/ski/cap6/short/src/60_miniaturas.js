/* =====================================================================
   SKI · CAPÍTULO 6 · LAS MINIATURAS (YouTube, 1280×720), dibujadas con el motor
   Con ?mini=<nombre> la página no reproduce el short: dibuja una miniatura. El fondo es un cuadro de la película llamado con su hora
   (la escena a pelo, sin bocadillos; con zum si hace falta), oscurecido donde va el texto; encima, la frase con la letra de la serie y el
   LOGO NUEVO (el de la cabecera: «LAS DESVENTURAS DE» y SKI en pixel con la I-espada, logoSKS en 50_short.js), no el de Cinzel del capítulo 1.
   pruebas/miniaturas.js abre la página a 1280×720 (deviceScaleFactor 1) y guarda los píxeles del lienzo.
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
/* aclarar una zona (los cuadros de noche se pierden en pequeño): una luz de color sumada en 'screen' y un contraste suave; (x, y) y r en fracciones de W y H */
function claraMSK(x, y, r, col, a) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const [op, k] of [['color-dodge', a], ['soft-light', a * 1.2]]) { ctx.globalCompositeOperation = op; const g = ctx.createRadialGradient(W * x, H * y, 0, W * x, H * y, H * r);
  g.addColorStop(0, `rgba(${col},${k})`); g.addColorStop(.6, `rgba(${col},${k * .6})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0(); }
/* dos cuadros en uno, partidos por un tajo en diagonal (el del logo): el primero a la izquierda, el segundo a la derecha; con su filo violeta */
function partidaMSK(izq, der, x0 = .56, x1 = .44) { izq(); const c = mk(W, H), g = c.getContext('2d'); g.drawImage(cv, 0, 0); der(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * x0, 0); ctx.lineTo(W * x1, H); ctx.lineTo(0, H); ctx.closePath(); ctx.clip(); ctx.drawImage(c, 0, 0); ctx.restore();
  for (const [col, w] of [['rgba(20,8,34,.9)', H / 36], ['rgb(150,92,232)', H / 72], ['rgb(240,226,255)', H / 200]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(W * x0 + 4, -9); ctx.lineTo(W * x1 - 4, H + 9); ctx.stroke(); } ctx.restore(); T0(); }
const MINIS_MSK = {
  /* A · «Cobro de los dos.»: un solo SKI partido por el tajo: medio en el té, con la Marquesa, y medio en el Regimiento, con el Coronel (la recomendada) */
  dos: () => { const s = H / 720; partidaMSK(() => fondoMSK(sceneArribaSK, 253.5, [.95, -3600, 2233]), () => fondoMSK(sceneRegimientoSK, 103.5, [3.9, -191, 80]), .53, .47); velaMSK('abajo', .95, .45);
    frasesMSK([['COBRO DE LOS DOS.', 'ambar', 1]], W / 2, H * .79, W * .92, { align: 'center' }); logoMSK(W * .04, H * .15, s * .55); marcoMSK(); },
  /* B · «Tiene usted mala cara.»: Brusca en la fila de la revista, con el gorro de papel de SKI, y el Coronel, que no nota nada */
  cabra: () => { const s = H / 720; fondoMSK(sceneEnredoSK, 324.3, [1.25, -120, -680]); claraMSK(.72, .5, .75, '150,150,165', .4); velaMSK('izq', .85, .5);
    frasesMSK([['TIENE', 'hueso', .95], ['USTED', 'hueso', .95], ['MALA', 'ambar', 1.15], ['CARA.', 'ambar', 1.15]], W * .045, H * .06, W * .38, { align: 'left', aire: 2, alto: H * .6 }); logoMSK(W * .045, H * .86, s * .8); marcoMSK(); },
  /* C · «¡Casi me mata!» · «Jugando.»: la canica, grande como una casa, y SKI delante con los brazos en alto */
  canica: () => { const s = H / 720; const ono = abaOnoSK; abaOnoSK = () => {}; try { fondoMSK(sceneGrandeSK, 46.8, [1.6, 1084, -55]); } finally { abaOnoSK = ono; } claraMSK(.3, .55, .8, '150,150,175', .4); velaMSK('der', .7, .5);
    frasesMSK([['¡CASI ME', 'hueso', .8], ['MATA!', 'hueso', .8], ['JUGANDO.', 'ambar', 1]], W * .96, H * .07, W * .4, { align: 'right', aire: 2 }); logoMSK(W * .955, H * .86, s * .8, { align: 'right' }); marcoMSK(); },
  /* EL SHORT · «¿Qué lleva en la cabeza?»: SKI en la puerta del té con el gorro de papel del otro bando, con el filo verde agua */
  short: () => { const s = H / 720; fondoMSK(sceneEnredoSK, 347.3, [1.5, -587, -118]); velaMSK('izq', .85, .6);
    frasesMSK([['¿QUÉ LLEVA', 'hueso', .8], ['EN LA', 'hueso', .8], ['CABEZA?', 'ambar', 1.1]], W * .045, H * .09, W * .5, { align: 'left', aire: 2.5, alto: H * .56 }); logoMSK(W * .045, H * .86, s * .8); marcoMSK('rgba(122,240,208,.85)'); },
  /* de prueba: un cuadro cualquiera, sin texto (pruebas/fotos.js): window.__foto = [escena, hora, zum] */
  foto: () => { if (!window.__foto) { fill('#000'); return; } const [fn, ft, z] = window.__foto; fondoMSK(globalThis[fn], ft, z || null); },
};
function drawMSK() { const n = window.__mini || MINI_MSK, f = MINIS_MSK[n]; if (f) f(); else { fill('#000'); letraSKS('miniatura sin definir: ' + n, W / 2, H / 2, 4, 'hueso'); } }

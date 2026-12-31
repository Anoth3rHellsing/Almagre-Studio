/* =====================================================================
   SKI · CAPÍTULO 9 · LAS MINIATURAS (YouTube, 1280×720), dibujadas con el motor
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
const MINIS_MSK = {
  /* A · «Ni una palabra.»: SKI, con la boca abierta y sin decir nada, delante del topillo del cartel de SHHH (la recomendada) */
  palabra: () => { const s = H / 720; fondoMSK(scenePuertaSK, 174.05, [.66, 345, -138]); velaMSK('izq', .9, .56); velaMSK('abajo', .35, .25);
    frasesMSK([['NI UNA', 'hueso', 1], ['PALABRA.', 'ambar', 1]], W * .045, H * .12, W * .365, { align: 'left', aire: 2.5, alto: H * .5 });
    logoMSK(W * .045, H * .86, s * .8); marcoMSK(); },
  /* B · «Cuarenta años de retraso.»: doña Lirona de cerca, con las manos juntas, y el paquete encima de la mesa */
  retraso: () => { const s = H / 720; fondoMSK(sceneLironaSK, 67, [1.2, -400, -215]); velaMSK('izq', .9, .6); velaMSK('abajo', .3, .25);
    frasesMSK([['CUARENTA', 'ambar', 1], ['AÑOS DE', 'hueso', .8], ['RETRASO.', 'ambar', 1]], W * .045, H * .09, W * .4, { align: 'left', aire: 2.2, alto: H * .52 });
    logoMSK(W * .045, H * .86, s * .8); marcoMSK(); },
  /* C · «Un cofre entra en una taberna.»: Grímr cuenta un chiste; SKI y Pliego, que es un cofre, esperan el final */
  hablo: () => { const s = H / 720; fondoMSK(sceneTravesiaSK, 237, [1.12, 1400, -60]); velaMSK('der', .9, .56); velaMSK('abajo', .3, .25);
    frasesMSK([['UN COFRE', 'ambar', 1], ['ENTRA EN UNA', 'hueso', .7], ['TABERNA.', 'ambar', 1]], W * .955, H * .1, W * .372, { align: 'right', aire: 2.5, alto: H * .56 });
    logoMSK(W * .955, H * .86, s * .8, { align: 'right' }); marcoMSK(); },
  /* EL SHORT · «¿Puedes estar callado?» (el gancho del short): SKI asomado al hueco de la puerta, hablando, con el filo verde agua */
  short: () => { const s = H / 720; fondoMSK(scenePuertaSK, 153.2, [1.12, 2400, 60]); velaMSK('der', .92, .58); velaMSK('abajo', .35, .3);
    frasesMSK([['¿PUEDES', 'hueso', .75], ['ESTAR', 'hueso', .75], ['CALLADO?', 'ambar', 1]], W * .955, H * .1, W * .4, { align: 'right', aire: 2.5, alto: H * .56 });
    logoMSK(W * .955, H * .86, s * .8, { align: 'right' }); marcoMSK('rgba(122,240,208,.85)'); },
  /* de prueba: un cuadro cualquiera, sin texto (pruebas/fotos.js): window.__foto = [escena, hora, zum] */
  foto: () => { if (!window.__foto) { fill('#000'); return; } const [fn, ft, z] = window.__foto; fondoMSK(globalThis[fn], ft, z || null); },
};
function drawMSK() { const n = window.__mini || MINI_MSK, f = MINIS_MSK[n]; if (f) f(); else { fill('#000'); letraSKS('miniatura sin definir: ' + n, W / 2, H / 2, 4, 'hueso'); } }

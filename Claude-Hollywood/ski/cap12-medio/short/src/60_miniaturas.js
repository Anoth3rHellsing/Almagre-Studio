/* =====================================================================
   SKI · CAPÍTULO 12 ½ · LAS MINIATURAS (YouTube, 1280×720), dibujadas con el motor
   Con ?mini=<nombre> la página no reproduce el short: dibuja una miniatura. El fondo es una hora de la película vista desde la cámara que haga falta
   (CARTON.mira, sin bocadillos), oscurecida donde va el texto; encima, la frase con la letra de la serie y el logo (logoSKS en 50_short.js).
   pruebas/miniaturas.js abre la página a 1280×720 (deviceScaleFactor 1) y guarda los píxeles del lienzo.
   Ninguna lleva la cara de SKI ilustrada de cerca: siempre es su muñeco de cartón.   Sufijo: MSK.
   ===================================================================== */
let MINI_MSK = (() => { try { return new URLSearchParams(location.search).get('mini'); } catch (e) { return null; } })();
/* una hora de la película, desde otra cámara: cam = { ojo, mira, fov, foco, apertura } (lo que falte, lo de la toma de esa hora) */
function fondoMSK(ft, cam) { T_TP = ft; POS = {}; CARTON.mira(cam ? () => cam : null); try { CARTON.pinta(ft); } finally { CARTON.mira(null); } T0(); }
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
  /* A · «Todo es de papel. Usted también.»: Doña Doblez se lo dice a SKI (la recomendada) */
  papel: () => { const s = H / 720; fondoMSK(71.4, { ojo: [-178, 96, -280], mira: [-173, 96, 140], fov: 34 }); velaMSK('izq', .93, .6); velaMSK('abajo', .3, .25);
    frasesMSK([['TODO ES', 'hueso', .8], ['DE PAPEL.', 'hueso', .8], ['USTED', 'ambar', 1.05], ['TAMBIÉN.', 'ambar', 1.05]], W * .04, H * .06, W * .4, { align: 'left', aire: 2, alto: H * .62 });
    logoMSK(W * .04, H * .86, s * .8); marcoMSK(); },
  /* B · «¿Eg uté e quien tiga?»: el dragón, con la boca atascada y su lengüeta de «TIRE» */
  dragon: () => { const s = H / 720; fondoMSK(309.2, { ojo: [-142, 150, -84], mira: [-166, 226, 300], fov: 52 }); velaMSK('der', .9, .56); velaMSK('abajo', .3, .25);
    frasesMSK([['¿EG UTÉ', 'hueso', .8], ['E QUIEN', 'hueso', .8], ['TIGA?', 'ambar', 1.3]], W * .965, H * .08, W * .4, { align: 'right', aire: 2, alto: H * .62 });
    logoMSK(W * .965, H * .86, s * .8, { align: 'right' }); marcoMSK(); },
  /* C · «Llueve. Y somos de papel.»: SKI tapa a Doña Doblez con el cuerpo, y la cabra, al lado */
  techo: () => { const s = H / 720; fondoMSK(219.8, { ojo: [12, 60, -250], mira: [7, 66, 130], fov: 40 }); velaMSK('der', .9, .56); velaMSK('arriba', .35, .3);
    frasesMSK([['LLUEVE.', 'hueso', 1], ['Y SOMOS', 'hueso', .8], ['DE PAPEL.', 'ambar', 1]], W * .965, H * .09, W * .4, { align: 'right', aire: 2.5, alto: H * .58 });
    logoMSK(W * .965, H * .86, s * .8, { align: 'right' }); marcoMSK(); },
  /* EL SHORT · el gancho: SKI, de canto, mirándose en la fuente; con el filo verde agua */
  short: () => { const s = H / 720; fondoMSK(82.5, { ojo: [-191, 172, 253], mira: [-81, 90, 431], fov: 36 }); velaMSK('izq', .93, .6); velaMSK('abajo', .3, .25);
    frasesMSK([['TODO ES', 'hueso', .8], ['DE PAPEL.', 'hueso', .8], ['ÉL', 'ambar', 1.05], ['TAMBIÉN.', 'ambar', 1.05]], W * .04, H * .06, W * .4, { align: 'left', aire: 2, alto: H * .62 });
    logoMSK(W * .04, H * .86, s * .8); marcoMSK('rgba(122,240,208,.85)'); },
  /* de prueba: un cuadro cualquiera, sin texto (pruebas/fotos.js): window.__foto = [hora, cámara] */
  foto: () => { if (!window.__foto) { fill('#000'); return; } fondoMSK(...window.__foto); },
};
function drawMSK() { const n = window.__mini || MINI_MSK, f = MINIS_MSK[n]; if (f) f(); else { fill('#000'); letraSKS('miniatura sin definir: ' + n, W / 2, H / 2, 4, 'hueso'); } }

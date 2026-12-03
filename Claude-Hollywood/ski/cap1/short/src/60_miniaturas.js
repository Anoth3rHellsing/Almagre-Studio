/* =====================================================================
   SKI · CAPÍTULO 1 · LAS MINIATURAS (YouTube, 1280×720), dibujadas con el motor
   Con ?mini=<nombre> la página no reproduce el short: dibuja una miniatura. El fondo es un cuadro de la película llamado con su hora
   (la escena a pelo, sin bocadillos), oscurecido donde va el texto; encima, la frase en grande y el logo de la serie.
   pruebas/miniaturas.js abre la página a 1280×720 (deviceScaleFactor 1) y guarda los píxeles del lienzo.
   Sufijo: MSK.
   ===================================================================== */
const MINI_MSK = (() => { try { return new URLSearchParams(location.search).get('mini'); } catch (e) { return null; } })();
/* el logo de la serie: «LAS DESVENTURAS DE» y «SKI» grande en ámbar, con la máscara encendida al lado */
function logoMSK(x, y, s, o = {}) { const al = o.align || 'left', px = 40 * s;
  const w1 = rotuloSKS('LAS DESVENTURAS DE', x, y, px, 'rgb(236,232,226)', { align: al, borde: px * .2 });
  const w2 = rotuloSKS('SKI', al === 'left' ? x : al === 'right' ? x : x, y + px * 1.45, px * 2.2, 'rgb(255,186,84)', { align: al, brillo: 'rgba(255,140,40,.8)', borde: px * .3 });
  if (o.mascara !== false) { const cell = Math.max(2, Math.round(4.2 * s)), mx = al === 'left' ? x + w2 + 24 * s + 7 * cell : al === 'right' ? x - w2 - 24 * s - 7 * cell : x + w2 / 2 + 20 * s + 7 * cell;
    ruiMascaraSK(mx, y + px * 1.4, cell, 1); }
  return { w: Math.max(w1, w2) }; }
/* una sombra que oscurece una zona para que el texto se lea (lado: 'izq', 'der', 'arriba', 'abajo') */
function velaMSK(lado, a = .8, f = .55) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); let g;
  if (lado === 'izq') g = ctx.createLinearGradient(0, 0, W * f, 0); else if (lado === 'der') g = ctx.createLinearGradient(W, 0, W * (1 - f), 0);
  else if (lado === 'arriba') g = ctx.createLinearGradient(0, 0, 0, H * f); else g = ctx.createLinearGradient(0, H, 0, H * (1 - f));
  g.addColorStop(0, `rgba(4,6,12,${a})`); g.addColorStop(.6, `rgba(4,6,12,${a * .55})`); g.addColorStop(1, 'rgba(4,6,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un marco fino para que la miniatura no se funda con el fondo oscuro de YouTube */
function marcoMSK(col = 'rgba(255,186,84,.85)') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const b = Math.max(3, Math.round(H / 150)); ctx.fillStyle = col; ctx.fillRect(0, 0, W, b); ctx.fillRect(0, H - b, W, b); ctx.fillRect(0, 0, b, H); ctx.fillRect(W - b, 0, b, H); ctx.restore(); T0(); }
/* EL LOGO NUEVO de la serie (el de la cabecera, ../../src/40_cabecera.js): «LAS DESVENTURAS DE» y SKI en pixel con la I-espada mordida,
   el tajo en diagonal y su filo violeta, como queda al final de la cabecera (la misma función que logoSKS en ../../cap2/short/src/50_short.js).
   (x, cy) = borde izquierdo y centro del SKI; cell = la celda del logo. Solo lo usa la miniatura «presNuevo». */
function logoNuevoMSK(x, cy, cell) { const Lg = cabLogoPintaSK(), img = Lg.entM, lw = img.width * cell, lh = img.height * cell, m = Lg.ent.m;
  const x0 = Math.round(x), y0 = Math.round(cy - lh / 2), [c0, p] = CAB_LOGO_SK.corte, dl = Math.hypot(1, p), dx = Math.round(.6 / dl * cell), dy = Math.round(.6 * p / dl * cell);
  const YL = X => y0 + (c0 + p * ((X - x0) / cell - m) + m) * cell;
  cabPxSK(() => { cabBrilloSK(x0 + lw / 2, cy, lw * .75, '255,150,60', .35);
    const X0 = x0 - W, X1 = x0 + lw + W, media = (abajo, ox, oy) => { ctx.save(); ctx.beginPath(); ctx.moveTo(X0, YL(X0)); ctx.lineTo(X1, YL(X1)); ctx.lineTo(X1, abajo ? H * 3 : -H * 3); ctx.lineTo(X0, abajo ? H * 3 : -H * 3); ctx.closePath(); ctx.clip(); ctx.drawImage(img, x0 + ox, y0 + oy, lw, lh); ctx.restore(); };
    media(true, 0, 0); media(false, dx, dy);
    const X = i => x0 + (i + m) * cell, Y = i => y0 + (c0 + p * i + m) * cell; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(190,130,255,.3)'; ctx.lineWidth = Math.max(2, cell * .35);
    ctx.beginPath(); ctx.moveTo(X(-1), Y(-1)); ctx.lineTo(X(Lg.w + 1), Y(Lg.w + 1)); ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; });
  const sc = Math.max(2, Math.round(cell * .3)); cabTextoSK('LAS DESVENTURAS DE', x0 + lw / 2, y0 - sc * 4, sc, 'ambar', { brillo: ['rgba(255,140,40,.6)', sc * 2] }); }
const MINIS_MSK = {
  /* A con el logo nuevo (la misma imagen y la misma frase; solo cambia el logo) */
  presNuevo: () => { const s = H / 720; T_TP = 104; POS = {}; sceneContabilidadSK(104); velaMSK('izq', .85, .62); velaMSK('arriba', .5, .3);
    const L = ['¿ME ESTÁS', 'HACIENDO UN', 'PRESUPUESTO?'], px = cabeSKS(L, 92 * s, W * .56);
    L.forEach((t, i) => rotuloSKS(t, W * .04, H * (.17 + i * .155), i === 2 ? px * 1.08 : px, i === 2 ? 'rgb(255,190,92)' : 'rgb(244,240,232)', { align: 'left', brillo: i === 2 ? 'rgba(255,140,40,.7)' : null }));
    const c = Math.round(10 * s); logoNuevoMSK(W * .965 - cabLogoPintaSK().entM.width * c, H * .865, c); marcoMSK(); },   // abajo a la derecha: a la izquierda tapaba a SKI en la nieve
  /* A · «¿Me estás haciendo un presupuesto?»: Brann, enorme, mira a SKI tirado en la nieve */
  pres: () => { const s = H / 720; T_TP = 104; POS = {}; sceneContabilidadSK(104); velaMSK('izq', .85, .62); velaMSK('arriba', .5, .3);
    const L = ['¿ME ESTÁS', 'HACIENDO UN', 'PRESUPUESTO?'], px = cabeSKS(L, 92 * s, W * .56);
    L.forEach((t, i) => rotuloSKS(t, W * .04, H * (.17 + i * .155), i === 2 ? px * 1.08 : px, i === 2 ? 'rgb(255,190,92)' : 'rgb(244,240,232)', { align: 'left', brillo: i === 2 ? 'rgba(255,140,40,.7)' : null }));
    logoMSK(W * .04, H * .74, s * .95); marcoMSK(); },
  /* B · «Se anota.»: SKI con la máscara puesta y el éter en el pecho */
  mascara: () => { const s = H / 720; T_TP = 236; POS = {}; sceneEterSK(236); velaMSK('der', .9, .6);
    rotuloSKS('SE', W * .955, H * .2, 120 * s, 'rgb(244,240,232)', { align: 'right' });
    rotuloSKS('ANOTA.', W * .955, H * .2 + 128 * s, 150 * s, 'rgb(255,186,84)', { align: 'right', brillo: 'rgba(255,140,40,.85)' });
    logoMSK(W * .955, H * .7, s * .95, { align: 'right' }); marcoMSK(); },
  /* C · «¡Le estoy cansando!»: el duelo torpe con el Escarchero */
  combate: () => { const s = H / 720; T_TP = 85.5; POS = {}; sceneNadieSK(85.5); velaMSK('arriba', .85, .42); velaMSK('abajo', .7, .32);
    const px = cabeSKS(['¡LE ESTOY CANSANDO!'], 96 * s, W * .92); rotuloSKS('¡LE ESTOY CANSANDO!', W / 2, H * .13, px, 'rgb(255,190,92)', { brillo: 'rgba(255,140,40,.7)' });
    logoMSK(W * .04, H * .8, s * .85); marcoMSK(); },
  /* EL SHORT · «El peor mercenario de Hvítmark»: la espada clavada en la nieve (el gancho del short) */
  short: () => { const s = H / 720, ft = +(window.__tmini || 66.9); T_TP = ft; POS = {}; sceneNadieSK(ft); velaMSK('arriba', .85, .3); velaMSK('abajo', .75, .36);
    const px = cabeSKS(['EL PEOR MERCENARIO'], 100 * s, W * .92); rotuloSKS('EL PEOR MERCENARIO', W / 2, H * .12, px, 'rgb(255,190,92)', { brillo: 'rgba(255,140,40,.7)' });
    rotuloSKS('DE HVÍTMARK', W * .96, H * .87, px * .78, 'rgb(244,240,232)', { align: 'right' });
    logoMSK(W * .04, H * .8, s * .85); marcoMSK('rgba(122,240,208,.85)'); },
};
function drawMSK() { const n = window.__mini || MINI_MSK, f = MINIS_MSK[n]; if (f) f(); else { fill('#000'); rotuloSKS('miniatura sin definir: ' + n, W / 2, H / 2, H / 20, '#fff'); } }

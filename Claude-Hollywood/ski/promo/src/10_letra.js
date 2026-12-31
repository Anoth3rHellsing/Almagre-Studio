/* =====================================================================
   SKI · LA IMAGEN PROMOCIONAL · LA LETRA Y EL LOGO DE LA SERIE
   Copias (con nombres propios) de letraSKS y logoSKS del short del capítulo 2 (ski/cap2/short/src/50_short.js), que aquí no se carga.
   Lo de abajo es lo mismo; solo cambia el sufijo (PRS) y que el logo puede ir sin brillo o con otro alfa.
   ===================================================================== */
/* una línea de la letra de la serie (cabTextoSK): (x, cy) es el centro, o el borde izquierdo (o.izq) o derecho (o.der). Devuelve el ancho en px */
function letraPRS(txt, x, cy, cell, estilo = 'ambar', o = {}) { const w = cabAnchoSK(txt, estilo) * cell, cx = o.izq ? x + w / 2 : o.der ? x - w / 2 : x;
  cabTextoSK(txt, cx, cy, cell, estilo, { a: o.a ?? 1, brillo: o.brillo ? [o.brillo, cell * 2.2] : null }); return w; }
/* la celda más grande (entera) para que la línea más ancha quepa en ancho px */
const celdaPRS = (lineas, ancho, max = 99, estilo = 'ambar') => Math.max(1, Math.min(max, Math.floor(ancho / Math.max(...lineas.map(s => cabAnchoSK(s, estilo))))));
/* el tamaño del logo con celda cell: { w, h } (el SKI), el alto del rótulo de encima (arriba) y el total */
function logoMedidasPRS(cell) { const Lg = cabLogoPintaSK(), lw = Lg.entM.width * cell, lh = Lg.entM.height * cell, sc = Math.max(2, Math.round(cell * .3));
  return { w: lw, h: lh, arriba: sc * 11, total: lh + sc * 11, sc }; }
/* EL LOGO DE LA SERIE: «LAS DESVENTURAS DE» en ámbar y «SKI» en pixel (la I es una espada mordida por Brusca), con el tajo en diagonal que
   deja la mitad de arriba un pelo corrida y el filo violeta. (x, cy) = el centro del SKI (o.izq / o.der: x es su borde). */
function logoPRS(x, cy, cell, o = {}) { const Lg = cabLogoPintaSK(), img = o.entero ? Lg.ent : Lg.entM, lw = img.width * cell, lh = img.height * cell, m = Lg.ent.m;
  const x0 = Math.round(o.izq ? x : o.der ? x - lw : x - lw / 2), y0 = Math.round(cy - lh / 2), [c0, p] = CAB_LOGO_SK.corte, dl = Math.hypot(1, p), d = .6;
  const dx = Math.round(d / dl * cell), dy = Math.round(d * p / dl * cell), YL = X => y0 + (c0 + p * ((X - x0) / cell - m) + m) * cell, a = o.a ?? 1;
  cabPxSK(() => { ctx.globalAlpha = a; if (o.brillo !== false) cabBrilloSK(x0 + lw / 2, cy, lw * .75, '255,150,60', o.brilloA ?? .35);
    const X0 = x0 - W, X1 = x0 + lw + W, media = (abajo, ox, oy) => { ctx.save(); ctx.beginPath(); ctx.moveTo(X0, YL(X0)); ctx.lineTo(X1, YL(X1)); ctx.lineTo(X1, abajo ? H * 3 : -H * 3); ctx.lineTo(X0, abajo ? H * 3 : -H * 3); ctx.closePath(); ctx.clip(); ctx.drawImage(img, x0 + ox, y0 + oy, lw, lh); ctx.restore(); };
    media(true, 0, 0); media(false, dx, dy);
    const X = i => x0 + (i + m) * cell, Y = i => y0 + (c0 + p * i + m) * cell; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(190,130,255,.3)'; ctx.lineWidth = Math.max(2, cell * .35);
    ctx.beginPath(); ctx.moveTo(X(-1), Y(-1)); ctx.lineTo(X(Lg.w + 1), Y(Lg.w + 1)); ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; });
  const sc = Math.max(2, Math.round(cell * .3)), ty = y0 - sc * 4; cabTextoSK('LAS DESVENTURAS DE', x0 + lw / 2, ty, sc, 'ambar', { a, brillo: ['rgba(255,140,40,.6)', sc * 2] });
  return { w: lw, h: lh, arriba: ty - sc * 7, x0, y0 }; }

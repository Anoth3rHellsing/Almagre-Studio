/* =====================================================================
   SKI · CAPÍTULO 2 · EL SHORT VERTICAL (9:16) · «Nunca firmes sin leer»
   Tres tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. Las firmas (La Seta Mayor): «Firme aquí, aquí, y aquí. Y aquí, abajo, en la letra pequeña.», las cuatro firmas sin leer,
        «...No lo ha leído.» · «¿Hace falta?» · «Nunca hace falta. Hasta que hace falta.» (el gancho, con su rótulo desde el cuadro 0);
     2. El Hongo (El tronco hueco): «...Otro.» · «¡En guardia, monstruo!» · «Siéntate, chaval.», el combate cómico (el Hongo no se levanta)
        y «¿Has firmado algo?» · «...Un contrato. Cuatro veces.»;
     3. La cláusula catorce (El sótano): «se compromete a ser la cena.» · «...¿La cena de quién?» · «De todos. Hay salsa.»
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal»). Nada de después del sótano: ni la cena,
   ni la huida, ni el puente, ni el contrato comido.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo leen sonEscenaSK, para saber qué escena suena, y la carga de 60_huida.js,
   que calienta un cuadro de cada plano con drawSeqSK) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKATE', 'sceneAterrizajeSK', 'Aterrizaje'], ['SKALD', 'sceneAldeaSK', 'La aldea'], ['SKMAY', 'sceneMayorSK', 'La Seta Mayor'],
  ['SKTRO', 'sceneTroncoSK', 'El tronco hueco'], ['SKNOC', 'sceneAnochecerSK', 'El anochecer'], ['SKSOT', 'sceneSotanoSK', 'El sótano'],
  ['SKCEN', 'sceneCenaSK', 'La cena'], ['SKHUI', 'sceneHuidaSK', 'Huir es una técnica'], ['SKPUE', 'scenePuenteSK', 'El puente de raíces'],
  ['SKQUE', 'sceneQuedaSK', 'Lo que queda'], ['SKSAL2', 'sceneSaltoSK', 'El siguiente salto'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKATE, SKALD, SKMAY, SKTRO, SKNOC, SKSOT, SKCEN, SKHUI, SKPUE, SKQUE, SKSAL2, SKFIN };
const SEQ_SK = ESCENAS_SK.map(([q, fn]) => [Q_SK[q].A, globalThis[fn]]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const kSKS = () => W / 1080;
const CARTEL_SKS = 5.2;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (ver las listas de aldPlanoSK de cada escena) */
const TRAMOS_SKS = (() => { const M = SKMAY, T = SKTRO, S = SKSOT, tCi = aldSonSK('SKMAY', 'salta', M.cierra - .2) + .2;
  const L = [[M.contrato - .1, tCi - .6, sceneMayorSK, 'Las firmas'],              // plano «pli» (Pliego dicta el contrato) → hasta el plano «cierra»
    [T.otro - .1, T.leiste - .1, sceneTroncoSK, 'El Hongo'],                           // «...Otro.» → hasta «¿Lo leíste?»
    [S.clausula - .15, S.noponia - .15, sceneSotanoSK, 'La cláusula catorce']];      // «Cláusula catorce.» → hasta «Eso no lo ponía.»
  let s = 0; return L.map(([a, b, fn, nombre]) => { const T_ = { a, b, fn, nombre, s0: s, s1: s + (b - a) }; s = T_.s1; return T_; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short (en el cartel, la de los créditos: su sala y su mezcla) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : SKFIN.creditos + 1 + (t - (DUR_SKS - CARTEL_SKS)); };
/* el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short */
const DLG_SKS = [].concat(...TRAMOS_SKS.map(T => DLG.filter(d => d.t >= T.a && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* EL ENCUADRE A MANO: [desde, hasta, c, k, ym] en la hora de la película. c = centro de la ventana vertical dentro del plano 16:9 (unidades de
   pantalla, + a la derecha); k = acercarse (> 1) o alejarse (< 1); ym = la altura que se queda quieta al cambiar k (500 = el borde de abajo:
   lo que se gana al alejarse sale por arriba, donde hay pared, y no por debajo del suelo).
   · En la casa de la Mayor el reencuadre automático se alejaba para meter a Pliego y a SKI y enseñaba lo de debajo del suelo (negro); en el
     primer plano de Pliego, el cofre llenaba la ventana y su tapa (los ojos) quedaba debajo del bocadillo, que en vertical va arriba.
   · En el tronco, «¡En guardia!» se alejaba para meter a Brusca y al Hongo, y la pelea saltaba de uno a otro: va entera en un plano.
   · En el sótano, SKI quedaba cortado en el borde y el cofre, cortado y oscuro: un poco más lejos se le ve entero, con su vela. */
const ENCUADRE_SKS = (() => { const M = SKMAY, T = SKTRO, S = SKSOT, tF = aldSonSK('SKMAY', 'firmas', [M.firma1]), tCi = aldSonSK('SKMAY', 'salta', M.cierra - .2) + .2;
  return [[M.contrato - .2, M.contrato + 3.6, -205, 1.12, 120], [M.contrato + 3.6, M.contrato + 5.6, 40, 1, 0], [M.contrato + 5.6, tF[0] - .4, -150, .72, 500],
    [M.noleido - .1, M.falta - .15, -150, .72, 500], [M.nunca - .15, tCi - .6, -205, 1.12, 120],
    /* el tronco: «¡En guardia!» (se alejaba para meter a Brusca y al Hongo) y la pelea entera en un plano, para ver que el Hongo ni se levanta */
    [T.guardia - .15, T.sientate - .15, -89, 1, 0], [T.combate - .1, T.culo + 1.1, 0, .6, 500],
    /* el sótano: SKI (se quedaba cortado en el borde) y el cofre */
    [S.clausula - .15, S.cena - .1, -36, 1, 0], [S.cena - .1, S.dequien - .15, 110, .8, 500], [S.dequien - .15, S.salsa - .1, -36, 1, 0], [S.salsa - .1, S.noponia - .15, 110, .8, 500]]; })();
{ const camSetV = camSet; camSet = function (o) { const ft = T_TP, F = ENCUADRE_SKS.find(([a, b]) => ft >= a && ft < b);
    if (!F || !vertOn() || MINI_MSK) return camSetV(o);
    camSetH(o); if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom]; VERT.ci++;
    const [, , c0, k = 1, ym = 0] = F, hw = SW / 2, HW = 1000 * 16 / 9 / 2, L = Math.max(0, HW - hw / k), c = clamp(c0, -L, L);
    VERT.tx0 = CAM.tx; VERT.ty0 = CAM.ty; VERT.k = k;
    if (k !== 1) { CAM.zoom *= k; CAM.ty = VERT.ty0 * k + ym * (1 - k); }
    VERT.TY = CAM.ty; CAM.tx = -(c - VERT.tx0) * k; VERT.T = CAM.tx; }; }

/* EL INSERTO DEL CONTRATO EN VERTICAL: el de la película (aldInsertoSK) se compone para 16:9 con medidas de alto, y en vertical salía
   cortado y con las firmas montadas. Aquí, el mismo papel compuesto para 9:16: las tres firmas una debajo de otra y la de la letra pequeña
   abajo, con la misma pluma, los mismos tiempos y la misma deriva. En horizontal (y en las miniaturas) se usa el de la película. */
{ const insH = aldInsertoSK; aldInsertoSK = function (t, S, tF) { if (!vertOn() || MINI_MSK) return insH(t, S, tF); insertoVSKS(t, S, tF); }; }
function insertoVSKS(t, S, tF) { const a = clamp((t - (S.firma1 - .35)) / .2) * clamp((S.noleido - .05 - t) / .2); if (a <= 0) return; const u = W / 1080, v = 1.7 * u;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = '#ead9b4'; ctx.fillRect(0, 0, W, H);
  const ox = W * .5 + Math.sin(t * .7) * 4 * u, oy = H * .5 - (t - S.firma1) * 12 * u, sc = 1 + (t - S.firma1) * .02;
  ctx.translate(ox, oy); ctx.scale(sc, sc); ctx.rotate(-.025);
  ctx.fillStyle = 'rgba(160,120,70,.16)'; for (let i = 0; i < 200; i++) ctx.fillRect((hsh(i, 1) - .5) * W * 1.2, (hsh(i, 2) - .5) * H * 1.2, (20 + 80 * hsh(i, 3)) * v, Math.max(1, u * 1.4));
  const x0 = -W * .42, p1 = Math.max(2, Math.round(6 * u)), p2 = Math.max(2, Math.round(4 * u));
  pxText(ctx, 'CONTRATO DE SERVICIOS', x0, -H * .37, p1, '#4a2a18'); pxText(ctx, 'MODALIDAD: HOSPITALIDAD COMPLETA', x0, -H * .37 + 100 * u, p2, '#6a4a30');
  ctx.fillStyle = 'rgba(70,46,30,.55)'; for (let i = 0; i < 9; i++) ctx.fillRect(x0, -H * .26 + i * 34 * u, W * (.62 + .2 * hsh(i, 4)), 7 * u);
  /* las líneas de firma: aquí, aquí, aquí… y la de la letra pequeña */
  const L = [[x0, H * .0, 1], [x0, H * .12, 1], [x0, H * .24, 1], [W * .02, H * .38, .45]];
  L.forEach(([x, y, k], i) => { ctx.fillStyle = '#4a2a18'; ctx.fillRect(x, y, W * .62 * k, Math.max(1, 3 * u * k)); pxText(ctx, 'FIRME AQUÍ', x, y + 12 * u * k, Math.max(1, Math.round(p2 * k)), '#7a5a40');
    if (i === 3) { ctx.fillStyle = 'rgba(70,46,30,.6)'; for (let j = 0; j < 5; j++) ctx.fillRect(x - W * .14, y - (36 - j * 6) * u, W * .62, Math.max(1, u * 1.2)); }
    const g = aldTSK(t, tF[i], tF[i] + .42 * (k < 1 ? .7 : 1)); if (g > 0) { ctx.strokeStyle = '#1e1e50'; ctx.lineWidth = Math.max(1, 2.6 * v * k); ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.floor(34 * g);
      const P = f => [x + 6 * v * k + f * W * .55 * k, y - (10 + Math.sin(f * 24 + i) * 7 + Math.sin(f * 7) * 5) * v * k];
      for (let j = 0; j <= n; j++) { const [xx, yy] = P(j / 34); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
      if (g < 1) { const [xx, yy] = P(n / 34); ctx.fillStyle = '#f4f0e8'; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 70 * v, yy - 90 * v); ctx.lineTo(xx + 80 * v, yy - 84 * v); ctx.closePath(); ctx.fill(); } } });
  ctx.restore();
  /* el borde (viñeta de papel) */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * .5; const gr = ctx.createRadialGradient(W / 2, H / 2, W * .45, W / 2, H / 2, H * .62); gr.addColorStop(0, 'rgba(60,30,10,0)'); gr.addColorStop(1, 'rgba(60,30,10,1)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* LA LETRA DE LA SERIE (la de la cabecera, ../../src/40_cabecera.js): una línea en pixel, centrada (o.izq / o.der: x es el borde), con resplandor */
function letraSKS(txt, x, cy, cell, estilo = 'ambar', o = {}) { const w = cabAnchoSK(txt, estilo) * cell, cx = o.izq ? x + w / 2 : o.der ? x - w / 2 : x;
  cabTextoSK(txt, cx, cy, cell, estilo, { a: o.a ?? 1, brillo: o.brillo ? [o.brillo, cell * 2.2] : null }); return w; }
/* la celda más grande (entera) para que la línea más ancha quepa en ancho px */
const celdaSKS = (lineas, ancho, max = 99, estilo = 'ambar') => Math.max(2, Math.min(max, Math.floor(ancho / Math.max(...lineas.map(s => cabAnchoSK(s, estilo))))));
/* EL LOGO DE LA SERIE, como queda al final de la cabecera: «LAS DESVENTURAS DE» en ámbar y «SKI» en pixel (la I es una espada, mordida
   por Brusca), con el tajo en diagonal que deja la mitad de arriba un pelo corrida y el filo violeta. cell = la celda del logo; (x, cy) es el
   centro del SKI (o.izq / o.der: x es su borde). Devuelve { w, h, arriba } (ancho y alto del SKI en px y la y de lo más alto del rótulo). */
function logoSKS(x, cy, cell, o = {}) { const Lg = cabLogoPintaSK(), img = o.entero ? Lg.ent : Lg.entM, lw = img.width * cell, lh = img.height * cell, m = Lg.ent.m;
  const x0 = Math.round(o.izq ? x : o.der ? x - lw : x - lw / 2), y0 = Math.round(cy - lh / 2), [c0, p] = CAB_LOGO_SK.corte, dl = Math.hypot(1, p), d = .6;
  const dx = Math.round(d / dl * cell), dy = Math.round(d * p / dl * cell), YL = X => y0 + (c0 + p * ((X - x0) / cell - m) + m) * cell, a = o.a ?? 1;
  cabPxSK(() => { ctx.globalAlpha = a; if (o.brillo !== false) cabBrilloSK(x0 + lw / 2, cy, lw * .75, '255,150,60', .35);
    const X0 = x0 - W, X1 = x0 + lw + W, media = (abajo, ox, oy) => { ctx.save(); ctx.beginPath(); ctx.moveTo(X0, YL(X0)); ctx.lineTo(X1, YL(X1)); ctx.lineTo(X1, abajo ? H * 3 : -H * 3); ctx.lineTo(X0, abajo ? H * 3 : -H * 3); ctx.closePath(); ctx.clip(); ctx.drawImage(img, x0 + ox, y0 + oy, lw, lh); ctx.restore(); };
    media(true, 0, 0); media(false, dx, dy);
    const X = i => x0 + (i + m) * cell, Y = i => y0 + (c0 + p * i + m) * cell; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(190,130,255,.3)'; ctx.lineWidth = Math.max(2, cell * .35);
    ctx.beginPath(); ctx.moveTo(X(-1), Y(-1)); ctx.lineTo(X(Lg.w + 1), Y(Lg.w + 1)); ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; });
  const sc = Math.max(2, Math.round(cell * .3)), ty = y0 - sc * 4; cabTextoSK('LAS DESVENTURAS DE', x0 + lw / 2, ty, sc, 'ambar', { a, brillo: ['rgba(255,140,40,.6)', sc * 2] });
  return { w: lw, h: lh, arriba: ty - sc * 7, x0 }; }

/* EL GANCHO: el rótulo sobre el plano, puesto desde el cuadro 0 (es lo que se ve al pasar el dedo), y se va al llegar el contrato */
function ganchoSKS(t) { const a = 1 - sm(clamp((t - 3.0) / .35)); if (a <= 0) return;
  const c1 = celdaSKS(['NUNCA FIRMES'], W * .88, 16, 'hueso'), c2 = Math.min(Math.round(c1 * 1.3), celdaSKS(['SIN LEER'], W * .88)), y0 = H * .78, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1 * 1.4, bot = y0 + h1 * .6 + h2 * 1.6, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1 * .5);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.25, `rgba(6,6,12,${.66 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.66 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 1.5); ctx.restore(); T0();
  letraSKS('NUNCA FIRMES', W / 2, y0 - h1 * .55, c1, 'hueso', { a }); letraSKS('SIN LEER', W / 2, y0 + h1 * .55 + h2 * .5, c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' }); }

/* EL CARTEL: la losa de fondo, esporas doradas que suben, la máscara que se enciende, el logo de la serie, el capítulo y la llamada al episodio */
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  const L = huiPiedraPintaSK(), s = Math.max(W / L.width, H / L.height); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = .55; ctx.drawImage(L, (W - L.width * s) / 2, (H - L.height * s) / 2, L.width * s, L.height * s); ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* las esporas doradas del bosque, que suben despacio */ for (let i = 0; i < 70; i++) { const P = 6 + hsh(i, 1) * 6, ph = (t / P + hsh(i, 2)) % 1, x = (hsh(i, 3) * W + Math.sin(t * 1.1 + i) * 22 * k + W) % W, y = H * 1.02 - ph * H * 1.05, r = Math.round((2 + hsh(i, 4) * 4) * k);
    ctx.fillStyle = `rgba(255,${200 + 40 * hsh(i, 6) | 0},120,${(.2 + .5 * hsh(i, 5)) * Math.sin(ph * PI)})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .4) / .6)), u3 = sm(clamp((a - 1.2) / .5)), u4 = sm(clamp((a - 1.9) / .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(170,166,176)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .07); ctx.restore(); T0();
  /* la máscara, que se enciende */
  if (u1 > 0) { cabMascaraSK(W / 2, H * .19, Math.max(4, Math.round(15 * k)), .7 + .3 * u2, (.55 + .45 * Math.sin(a * 2.4 + 1) ** 2) * u2, 'neutro', { a: u1 });
    lightsBegin(); T0(); LGF(0, (H * .19 - H / 2) / U, H * .28 / U, '255,160,60', .22 * u2); lightsComp(1); }
  const cl = Math.floor(W * .8 / cabLogoPintaSK().ent.width); logoSKS(W / 2, H * .42, cl, { a: u2 });
  const ct = celdaSKS(['2 · PRIMER CONTRATO'], W * .86, 9, 'tallado'); letraSKS('2 · PRIMER CONTRATO', W / 2, H * .565, ct, 'luz', { a: u3, brillo: 'rgba(255,140,40,.8)' });
  rotuloSKS('EPISODIO COMPLETO', W / 2, H * .72, 104 * k, 'rgb(122,240,208)', { a: u4 });
  rotuloSKS('EN EL CANAL', W / 2, H * .72 + 100 * k, 104 * k, 'rgb(122,240,208)', { a: u4 });
  fadeTo('#000', 1 - segSKS(a, 0, .3)); }
/* un texto grande con borde (px de dispositivo), centrado en cx; devuelve el ancho (Bebas Neue: la llamada de los shorts) */
function rotuloSKS(txt, cx, cy, px, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.font = `${o.peso ?? 400} ${px}px ${o.fuente || '"Bebas Neue", sans-serif'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(txt, cx + px * .05, cy + px * .07);
  ctx.lineWidth = o.borde ?? px * .14; ctx.strokeStyle = 'rgb(8,8,14)'; ctx.strokeText(txt, cx, cy); ctx.fillStyle = col; ctx.fillText(txt, cx, cy); const w = ctx.measureText(txt).width; ctx.restore(); T0(); return w; }

/* el short entero: el tramo de la película a su hora (o el cartel), el gancho encima del primer tramo y un pestañeo a negro en los cortes */
function drawSKS(t) { const T = tramoSKS(t); if (!T) { POS = {}; cartelSKS(t); return; }
  const ft = t - T.s0 + T.a; T_TP = ft; T.fn(ft);
  const i = TRAMOS_SKS.indexOf(T); fadeTo('#000', Math.max(i ? 1 - segSKS(t, T.s0, T.s0 + .22) : 0, segSKS(t, T.s1 - .18, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y la música del cartel */
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); sonCreditosSK(E, at, c0 + .35, .952, 4); return E; }
/* EL NIVEL POR TRAMO: en la película, la casa de la Mayor suena bajita (−16,9 LUFS en el tramo) y el sótano fuerte (−11,1); seguidos en
   50 s, el salto se nota. Cada tramo lleva una ganancia detrás del compresor (la de MEZCLA_SK.post de su escena × la suya), que cambia en el
   corte, con su pestañeo a negro. Medido con pruebas/audio.js: los tramos y el cartel, de −13,4 a −15,2 LUFS (el Hongo, el más bajo, por su pico). */
const NIVEL_SKS = [1.28, .87, .76];   // el Hongo, un pelo abajo: el ¡TONC! del bastón deja picos entre muestras de hasta +0,2 dBTP
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = T ? NIVEL_SKS[TRAMOS_SKS.indexOf(T)] ?? 1 : 1;
  M.post.gain.setTargetAtTime((MEZCLA_SK.post[sonEscenaSK(horaSKS(t))] ?? 1) * g, n, .05); }

/* =====================================================================
   SKI · CAPÍTULO 6 · EL SHORT VERTICAL (9:16) · «¿Cobrar de dos bandos?»
   Cinco tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. El de abajo: el Coronel Hojalata lo contrata (el gancho, con su rótulo desde el cuadro 0) y se queda sin cuerda a media frase: «Sin ella,
        mis hombres se p... se pa». El ordenanza lo sacude: «...se paran. Tráigamela. Pago el doble.» · «¿El doble de qué?» · «De lo que paguen ellas.»;
     2. La de arriba: la Marquesa le pide lo mismo. «Nos la robaron los de abajo.» · «Pago el doble.» · «¿El doble de qué?» · «De lo que paguen ellos.»;
     3. Los viajes: la ráfaga del montaplatos (los viajes 10 a 22), con la casa abierta por la mitad, compuesta en vertical (casaSKS);
     4. La servilleta: entra en el té con el gorro del otro bando puesto. Los ojos, el desmayo, «¿Qué lleva en la cabeza?» · «...Una servilleta. Es
        moda de fuera.»;
     5. El camuflaje: y en la revista, con el tapete del té. «¿Y eso?» · «Camuflaje.» · «¿De qué?» · «De mesa.» · «...Ingenioso.»
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal»). Nada de lo de después: ni quién
   tiene la Llave, ni el rellano, ni el vals, ni la paga.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKGRA', 'sceneGrandeSK', 'Es grande'], ['SKREG', 'sceneRegimientoSK', 'El Regimiento'], ['SKCOR', 'sceneArribaSK', 'Las de arriba'],
  ['SKENR', 'sceneEnredoSK', 'El enredo'], ['SKROD', 'sceneRodapieSK', 'El rodapié'], ['SKTES', 'sceneTesoroSK', 'El tesoro'],
  ['SKREL', 'sceneRellanoSK', 'El rellano'], ['SKCOB', 'scenePagaSK', 'La paga'],
  ['SKSAL', 'sceneSaltoSK', 'El siguiente salto'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKGRA, SKREG, SKCOR, SKENR, SKROD, SKTES, SKREL, SKCOB, SKSAL, SKFIN };
const SEQ_SK = ESCENAS_SK.map(([q, fn]) => [Q_SK[q].A, globalThis[fn]]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t); DLG2.sort((a, b) => a.t - b.t);
const kSKS = () => W / 1080;
const CARTEL_SKS = 4.6;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (ver las listas K de sceneRegimientoSK, corSalPlanosSK y enrPlanosSK) */
const TRAMOS_SKS = (() => { const R = SKREG, C = SKCOR, E = SKENR;
  const L = [[ABA_REG_SK.aparte[1] + .06, R.ellasE + .1, sceneRegimientoSK, 'El de abajo'],   // plano «aparte» → «De lo que paguen ellas.»
    [C.llave, C.ellosE + .1, sceneArribaSK, 'La de arriba'],                                    // plano «dos» → «De lo que paguen ellos.»
    [enrViajesSK().find(v => v.n === 10).t, enrFinRafagaSK() + .12, sceneEnredoSK, 'Los viajes'],  // los viajes 10 a 22 del montaplatos, cada uno más corto (la casa en corte)
    [E.error1, E.servilletaE + .1, sceneEnredoSK, 'La servilleta'],                             // plano «puerta»: entra en el té con el gorro del Regimiento → «...Una servilleta. Es moda de fuera.»
    [E.yeso - .1, E.ingeniosoE + .1, sceneEnredoSK, 'El camuflaje']];                           // y abajo, con el tapete del té: «¿Y eso?» → «...Ingenioso.»
  let s = 0; return L.map(([a, b, fn, nombre]) => { const T_ = { a, b, fn, nombre, s0: s, s1: s + (b - a) }; s = T_.s1; return T_; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short (en el cartel, la de los créditos: su sala y su mezcla) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : SKFIN.creditos + 1 + (t - (DUR_SKS - CARTEL_SKS)); };
/* el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short (tr: su tramo, para que
   ningún bocadillo se quede puesto al otro lado de un corte: 99_film.js les recorta el final) */
const DLG_SKS = [].concat(...TRAMOS_SKS.map((T, tr) => DLG.filter(d => d.t >= T.a && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100, tr }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* EL ENCUADRE A MANO: [desde, hasta, c, k, ym] en la hora de la película. c = centro (un número o una función de la hora) de la ventana vertical dentro del plano 16:9 (unidades de
   pantalla, + a la derecha); k = acercarse (> 1) o alejarse (< 1); ym = la altura que se queda quieta al cambiar k (500 = el borde de abajo:
   lo que se gana al alejarse sale por arriba, donde hay cielo, y no por debajo del suelo). */
const ENCUADRE_SKS = (() => { const R = SKREG, C = SKCOR, E = SKENR;
  const cor = [60, .88, 500];   // el Coronel de cara, con el hombro de SKI delante (plano «corA»): entero y por debajo de su bocadillo
  return [/* el gancho: SKI y el Coronel, de cerca */ [R.casa - 1, R.robaron - .1, -90, 2, 60], [R.robaron - .1, R.sepa + 1.5, ...cor],
    /* el Coronel, que se queda sin cuerda: la cara y, después, la llave de la espalda */ [R.sepa + 1.5, R.sepaP - 1.9, 40, .76, 500], [R.sepaP - 1.9, R.sepaP + .1, -330, .76, 500],
    [R.doble + .4, R.deque - .1, ...cor], [R.ellas - .1, R.cuanto - .1, ...cor],
    /* el té: los dos sentados; la Marquesa cuando habla (el automático se iba con SKI y la dejaba fuera); SKI, con ella al lado */
    [C.llave - .1, C.llave + 3.4, -90, 1.25, 60], [C.llave + 3.4, C.deque - .1, -300, .8, 500], [C.deque - .1, C.ellos - .1, -150, .85, 500], [C.ellos - .1, C.semiran, -240, .85, 500],
    /* el gorro en el té: la puerta, los ojos, la que se desmaya, la Marquesa, y SKI con el gorro entero debajo del bocadillo */
    [E.error1, E.error1 + .75, -180, 1.4, 200], [E.error1 + .75, E.cabeza - .1, 0, 1, 0], [E.cabeza - .1, E.servilleta - .4, -400, 1.05, 200], [E.servilleta - .4, E.baja4, 50, .88, 500],
    /* el tapete en la revista: plano y contraplano */
    [E.yeso - .1, E.camuflaje - .1, -140, .85, 500], [E.camuflaje - .1, E.deque - .1, -60, .85, 500], [E.deque - .1, E.demesa - .1, -140, .85, 500], [E.demesa - .1, E.ingenioso - .1, -60, .85, 500], [E.ingenioso - .1, E.clavo, 0, .95, 500]]; })();
let LLANO_SKS = false;   /* mientras se pinta la casa en corte, la cámara va a pelo (casaSKS) */
{ const camSetV = camSet; camSet = function (o) { if (LLANO_SKS) return camSetH(o); const ft = T_TP, F = ENCUADRE_SKS.find(([a, b]) => ft >= a && ft < b);
    if (!F || !vertOn() || MINI_MSK) return camSetV(o);
    camSetH(o); if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom]; VERT.ci++;
    const [, , c0, k = 1, ym = 0] = F, hw = SW / 2, HW = 1000 * 16 / 9 / 2, L = Math.max(0, HW - hw / k), c = clamp(typeof c0 === 'function' ? c0(ft) : c0, -L, L);
    VERT.tx0 = CAM.tx; VERT.ty0 = CAM.ty; VERT.k = k;
    if (k !== 1) { CAM.zoom *= k; CAM.ty = VERT.ty0 * k + ym * (1 - k); }
    VERT.TY = CAM.ty; CAM.tx = -(c - VERT.tx0) * k; VERT.T = CAM.tx; }; }

/* LA CASA EN CORTE, EN VERTICAL (los viajes): secCasaSK (../src/54_seccion.js) compone las dos salas a lo ancho de un 16:9, y en 9:16 quedaban en miniatura o
   con la gente recortada. Aquí se pinta la misma casa, viva, con otras medidas: más cerca, corrida a la derecha (SHX), las salas más estrechas y sus
   cámaras puestas para que la Marquesa y el Coronel queden junto al hueco del montaplatos; así caben en una columna la cesta y, a su lado, la
   Corte encima del Regimiento, y SKI se ve en los tres sitios. Por arriba se remata con el tejado y por abajo con la alfombra. */
const SEC16_SKS = { SALA: SEC_SK.SALA, camU: SEC_SK.camU, camD: SEC_SK.camD }, SALA_SKS = [-322, 210];
function secMedidasSKS() { if (!vertOn() || MINI_MSK) { Object.assign(SEC_SK, SEC16_SKS); return; }
  const r = SW / (1000 * 16 / 9) * (SEC16_SKS.SALA[1] - SEC16_SKS.SALA[0]) / (SALA_SKS[1] - SALA_SKS[0]), c = (q, x, m) => [x, q[1], q[2] * r * m, q[3], q[4] * r, q[5], q[6]];
  Object.assign(SEC_SK, { SALA: SALA_SKS, camU: c(SEC16_SKS.camU, -853, 1.1), camD: c(SEC16_SKS.camD, 3773, 1.25) }); }
{ const F = LOAD_SK.find(q => /casa de mu/.test(q[0])); if (F) { const f0 = F[1]; F[1] = () => { secMedidasSKS(); LLANO_SKS = vertOn() && !MINI_MSK; try { return f0(); } finally { LLANO_SKS = false; } }; } }
const secCasaH = secCasaSK;
secCasaSK = function (t, zum) { secMedidasSKS(); if (!vertOn() || MINI_MSK) return secCasaH(t, zum); casaSKS(t); };
function casaSKS(t) { const z = 2.05, k = z * SW / 1280, sx = SHX, sy = SHY, cx = 310, cy = -30; LLANO_SKS = true; SHX = Math.round(cx * k * U); SHY = Math.round(cy * k * U);
  try { secCasaH(t, z); T0(); const X = x => x * k, Y = y => y * k;
    /* el tejado, y el cielo que falta a su izquierda */ ctx.fillStyle = '#1b2766'; ctx.fillRect(X(-1100), Y(-1100), X(1500) - X(-1100), Y(-376) - Y(-1100)); for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(226,234,255,${.35 + .5 * hsh(i, 5)})`; ctx.fillRect(X(-660 + 640 * hsh(i, 1)), Y(-860 + 480 * hsh(i, 2)), 2.5, 2.5); }
    for (let f = 0; f < 6; f++) { const y0 = -376 - f * 38, x0 = -700 + f * 44; for (let i = 0; i < 20; i++) { const x = x0 + i * 52 + (f & 1) * 26; if (x > 120) break; secCajaSK(X(x), Y(y0), X(x + 48), Y(y0 + 34), (i + f) % 3 ? '#a8413c' : '#8e322f'); secCajaSK(X(x), Y(y0 + 29), X(x + 48), Y(y0 + 34), '#5f2024'); } }
    /* la alfombra */ const L = [['#2f5f94', '#3f78b4'], ['#8a1f34', '#b23348'], ['#b88a2c', '#dcae4a'], ['#2f5f94', '#3f78b4']]; for (let f = 0; f < 4; f++) for (let i = -4; i < 16; i++) { const x = -680 + i * 52 + (f & 1) * 26, y = 372 + f * 46 + 8 * hsh(i, f); secCajaSK(X(x), Y(y), X(x + 50), Y(y + 90), L[f][0]); secCajaSK(X(x + 4), Y(y - 6), X(x + 46), Y(y + 14), L[f][1]); }
    /* los rótulos de las salas, que en el 16:9 quedan fuera */ const placa = (x, y, s, col) => { const w = s.length * 18 + 22; secCajaSK(X(x - w / 2 - 3), Y(y - 18), X(x + w / 2 + 3), Y(y + 18), '#f6d9a0'); secCajaSK(X(x - w / 2), Y(y - 15), X(x + w / 2), Y(y + 15), col); secTxtSK(s, X(x), Y(y), 3 * k, '#fff4dc'); };
    placa(-100, -284, 'LA CORTE', '#b4507e'); placa(-118, 314, 'REGIMIENTO', '#a8282c');
  } finally { LLANO_SKS = false; SHX = sx; SHY = sy; T0(); } }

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

/* el primer cuadro (el que se ve al pasar el dedo) caía en un parpadeo de SKI: el primer medio segundo va con los ojos abiertos */
{ const skiV = skiSK; skiSK = function (put_, t, x, z, o = {}) { const q = !MINI_MSK && t >= TRAMOS_SKS[0].a && t < TRAMOS_SKS[0].a + .5 && !o.expr ? { ...o, expr: 'neutro' } : o; return skiV(put_, t, x, z, q); }; }

/* EL GANCHO: el rótulo sobre el plano, puesto desde el cuadro 0 (es lo que se ve al pasar el dedo), y se va cuando el Coronel ha dicho «Una.» */
const GANCHO_SKS = 3.0;
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .35)); if (a <= 0) return;
  const c1 = celdaSKS(['¿COBRAR DE'], W * .8, 16, 'hueso'), c2 = Math.min(Math.round(c1 * 1.3), celdaSKS(['DOS BANDOS?'], W * .88)), y0 = H * .78, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1 * 1.4, bot = y0 + h1 * .6 + h2 * 1.6, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1 * .5);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.25, `rgba(6,6,12,${.66 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.66 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 1.5); ctx.restore(); T0();
  letraSKS('¿COBRAR DE', W / 2, y0 - h1 * .55, c1, 'hueso', { a }); letraSKS('DOS BANDOS?', W / 2, y0 + h1 * .55 + h2 * .5, c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' }); }

/* EL CARTEL: el papel pintado de la Casa, de noche, y una lluvia de botones (la paga); la máscara que se enciende, el logo de la serie, el capítulo y la
   llamada al episodio */
const BOTON_COL_SKS = [[214, 58, 48], [240, 232, 214], [58, 128, 168], [232, 178, 60], [150, 74, 140], [90, 150, 96]];
function botonSKS(x, y, r, col, rot, a) { const u = Math.max(1, Math.round(r / 5)), R = 5, c = Math.abs(Math.cos(rot)), g = ctx; g.globalAlpha = a;   /* de frente (c = 1) a de canto (c = 0), en pixel */
  for (let j = -R; j <= R; j++) { const w = Math.round(Math.sqrt(R * R + 4 - j * j) * Math.max(.22, c)); if (!(w > 0)) continue; const X = Math.round(x), Y = Math.round(y) + j * u;
    g.fillStyle = 'rgb(14,10,18)'; g.fillRect(X - (w + 1) * u, Y, (2 * w + 3) * u, u); g.fillStyle = `rgb(${col.map(v => Math.round(v * (j < -2 ? 1 : j < 3 ? .82 : .6))).join(',')})`; g.fillRect(X - w * u, Y, (2 * w + 1) * u, u); }
  if (c > .45) { g.fillStyle = 'rgb(20,12,20)'; const d = Math.max(1, Math.round(1.6 * c)); for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.fillRect(Math.round(x) + (i * d - (i > 0 ? 0 : 0)) * u, Math.round(y) + j * u, u, u); }
  g.globalAlpha = 1; }
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  const P = casPapelPintaSK(), e = Math.max(1, Math.round(W / 540)) * 2; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  for (let y = 0; y < H; y += P.height * e) for (let x = 0; x < W; x += P.width * e) ctx.drawImage(P, x, y, P.width * e, P.height * e);
  ctx.fillStyle = 'rgba(12,14,44,.8)'; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(4,4,14,.35)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) { const T_ = 3.2 + hsh(i, 1) * 3, ph = (t / T_ + hsh(i, 2)) % 1, y = -H * .05 + ph * H * 1.1, x = hsh(i, 3) * W + Math.sin(t * 1.3 + i * 2.3) * 10 * k;
    botonSKS(x, y, (14 + hsh(i, 4) * 16) * k, BOTON_COL_SKS[i % 6], t * (1.5 + 2 * hsh(i, 5)) + i, (.55 + .25 * hsh(i, 6)) * (y > H * .53 && y < H * .6 || y > H * .67 && y < H * .82 ? .3 : 1)); }   /* detrás de los rótulos, casi apagados */
  ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .4) / .6)), u3 = sm(clamp((a - 1) / .45)), u4 = sm(clamp((a - 1.5) / .45));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(170,166,176)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .07); ctx.restore(); T0();
  /* la máscara, que se enciende */
  if (u1 > 0) { cabMascaraSK(W / 2, H * .19, Math.max(4, Math.round(15 * k)), .7 + .3 * u2, (.55 + .45 * Math.sin(a * 2.4 + 1) ** 2) * u2, 'neutro', { a: u1 });
    lightsBegin(); T0(); LGF(0, (H * .19 - H / 2) / U, H * .28 / U, '255,160,60', .22 * u2); lightsComp(1); }
  const cl = Math.floor(W * .8 / cabLogoPintaSK().ent.width); logoSKS(W / 2, H * .42, cl, { a: u2 });
  const ct = celdaSKS(['6 · PAGA DOBLE'], W * .86, 9, 'tallado'); letraSKS('6 · PAGA DOBLE', W / 2, H * .565, ct, 'luz', { a: u3, brillo: 'rgba(255,140,40,.8)' });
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
  const ft = t - T.s0 + T.a; T_TP = ft; T.fn(ft); }
/* el pestañeo a negro de los cortes: se pinta DESPUÉS de los bocadillos (99_film.js), que si no se quedan encendidos sobre el negro */
function pestanaSKS(t) { const T = tramoSKS(t); if (!T) return; const i = TRAMOS_SKS.indexOf(T); fadeTo('#000', Math.max(i ? 1 - segSKS(t, T.s0, T.s0 + .22) : 0, segSKS(t, T.s1 - .18, T.s1))); }
/* las líneas de cada tramo: solo se pinta la lista del tramo en curso (un bocadillo entra 0,12 s antes de su línea y salía encima del tramo anterior) */
const DLG_TRAMO_SKS = TRAMOS_SKS.map((T, i) => DLG_SKS.filter(d => d.tr === i));
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y la música del cartel */
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); sonCreditosSK(E, at, c0 + .35, .952, 4); return E; }
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la de MEZCLA6_SK.post de su escena × la suya), que cambia en el
   corte, con su pestañeo a negro. Se mide con pruebas/audio.js: sin esto salían a −13,7, −14,5, −14,3 y −13,6 LUFS (y el cartel a −13,6). */
const NIVEL_SKS = [.96, .955, .995, .917, .927, .95];   // los cinco tramos y el cartel
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = T ? NIVEL_SKS[TRAMOS_SKS.indexOf(T)] ?? 1 : (NIVEL_SKS[TRAMOS_SKS.length] ?? 1);
  M.post.gain.setTargetAtTime((MEZCLA6_SK.post[sonEscenaSK(horaSKS(t))] ?? 1) * g, n, .05); }

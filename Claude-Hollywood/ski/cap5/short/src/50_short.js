/* =====================================================================
   SKI · CAPÍTULO 5 · EL SHORT VERTICAL (9:16) · «No te apoyes ahí.»
   Tres tramos de la película, uno detrás de otro, con sus diálogos y su sonido exactos, que juntos cuentan un chiste entero (el del dominó):
     1. Clac: SKI se apoya con toda la chulería en una estantería vacía. «Peores salas de espera he visto. En Bajamar había que coger núm...» ·
        ¡CLAC! · caen en fila y las pelusas huyen por delante · «...Ya parará.» · «No. El pasillo no se acaba.» (el gancho, con su rótulo desde el cuadro 0);
     2. Vuelve: SKI escucha con la mano en la oreja: «¿Eso no se había ido por allí? ¿Por qué suena por delante?» · «El pasillo es redondo.» ·
        «Has dicho que no se acababa.» · «Los redondos no se acaban.» · «Entonces lo que se cae... vuelve.» · «¿Cuánto tarda?» · «Se está anotando.»
     3. Estampida: vuelve. Las pelusas pasan por encima de todos · «Peligro. Detrás.» · «¿Para quién?» · «Para el inventario.» · «¿¡Y para mí!?» ·
        «También. Se anotaría.»
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal», sobre la fila caída). Nada de lo de después: ni
   quiénes son los nueve, ni la llegada de las estanterías, ni la fila de los diez, ni la salida.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Lo que 99_pelicula.js de este capítulo lleva de más es el bocadillo doble («Silencio.» y «Hace frío.» a dos voces: DLG2, DOBLE_SK): ninguno
   cae en estos tramos, así que aquí no se copia (99_film.js solo afina DLG2, por si una escena lo mira).
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKINV', 'sceneInventarioSK', 'Cerrado por inventario'], ['SKPAR', 'scenePartidaSK', 'Partida doble'], ['SKPAS', 'scenePaseoSK', 'El paseo'],
  ['SKVIS', 'sceneVisitaSK', 'La visita'], ['SKBUL', 'sceneBultosSK', 'Los bultos'], ['SKDOC', 'sceneDocumentacionSK', 'Documentación'],
  ['SKVUE', 'sceneVueltaSK', 'La vuelta'], ['SKNUE', 'sceneNueveSK', 'Nueve bultos'], ['SKDEC', 'sceneDecimoSK', 'El décimo sitio'],
  ['SKSAL', 'sceneSaltoSK', 'El siguiente salto'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKINV, SKPAR, SKPAS, SKVIS, SKBUL, SKDOC, SKVUE, SKNUE, SKDEC, SKSAL, SKFIN };
const SEQ_SK = ESCENAS_SK.map(([q, fn]) => [Q_SK[q].A, globalThis[fn]]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t); DLG2.sort((a, b) => a.t - b.t);
const kSKS = () => W / 1080;
const CARTEL_SKS = 5.2;
/* los tramos: [desde, hasta] en la hora de la película (ver las listas de planos de invVaciasSK e invPsCajasSK en 50_inventario.js) */
const TRAMOS_SKS = (() => { const S = SKINV, P = SKPAS, D = SKDOC;
  const L = [[S.apoya + .85, S.noacabaE - .15, sceneInventarioSK, 'Clac'],     // plano «apoyo» (SKI ya delante de la estantería, para que salga desde el cuadro 0) → «No. El pasillo no se acaba.»
    [P.escucha + .6, P.anotandoE + .05, scenePaseoSK, 'Vuelve'],                // SKI, con la mano en la oreja → «Se está anotando.»
    [D.estampida, D.anotariaE + .1, sceneDocumentacionSK, 'Estampida']];        // la manada, de frente → «También. Se anotaría.»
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
   lo que se gana al alejarse sale por arriba, donde hay cielo, y no por debajo del suelo); el sexto valor, si está, cambia la cámara (x: dónde se pone). */
const ENCUADRE_SKS = (() => { const S = SKINV, P = SKPAS, D = SKDOC, e = D.estampida;
  return [/* SKI y la estantería en la que se apoya, por encima del rótulo */ [S.apoya, S.clac + .4, -60, .8, -150],
    /* SKI de espaldas y la fila que cae hacia la niebla */ [S.clac + .4, S.domino + 1.35, -110, .7, 300],
    /* la carrera: la que cae a la izquierda y las pelusas que huyen, a la derecha */ [S.domino + 1.35, S.miran, -10, .66, 300],
    /* las caras: SKI y Brusca */ [S.miran, S.parara - .1, 0, 1.05, 300, { x: -225 }], [S.parara - .1, S.noacaba - .1, 0, .9, 500],
    /* SKI con la mano en la oreja (la máscara y la cara enteras) */ [P.escucha, P.pordelante + 1.2, -20, .9, 500], [P.acababa - .1, P.redondos - .1, 0, .88, 500],
    /* el pasillo redondo: el grupo, con la cámara puesta delante de él (o.x) y no con la imagen corrida: el suelo solo se construye a lo ancho de la
       pantalla y, con la ventana tan lejos del centro, salía un triángulo negro por abajo */
    [P.redondo - .1, P.acababa - .1, 0, 1, 0, { x: -352 }], [P.anotando - .1, P.END, 0, 1, 0, { x: -352 }], [P.tarda - .1, P.anotando - .1, 20, .9, 500],
    /* la estampida: de perfil (la de la taza, la madre con la cría, la que tropieza), el río con SKI a saltitos, las tres últimas, los clacs del fondo */
    [e + 1.1, e + 2.45, 60, .72, 200], [e + 2.45, D.peligro, -185, 1.1, 300], [D.peligro, D.peligro + 1.1, -170, .75, 300], [D.peligro + 1.1, D.paraquien, -235, 1, 300],
    /* SKI pregunta y la máscara contesta */ [D.paraquien, D.inventario, -40, .92, 500], [D.inventario, D.parami, 0, .85, 500], [D.parami, D.anotaria, -80, 1.1, 300], [D.anotaria, D.tapa, 0, .85, 500]]; })();
/* mientras se hornea el fondo del cartel, la cámara no se reencuadra (sin personajes no hay a quién seguir) */
let FONDO_SKS = false;
{ const camSetV = camSet; camSet = function (o) { if (FONDO_SKS) return camSetH(o); const ft = T_TP, F = ENCUADRE_SKS.find(([a, b]) => ft >= a && ft < b);
    if (!F || !vertOn() || MINI_MSK) return camSetV(o);
    camSetH(F[5] ? { ...o, ...F[5] } : o); if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom]; VERT.ci++;
    const [, , c0, k = 1, ym = 0] = F, hw = SW / 2, HW = 1000 * 16 / 9 / 2, L = Math.max(0, HW - hw / k), c = clamp(typeof c0 === 'function' ? c0(ft) : c0, -L, L);
    VERT.tx0 = CAM.tx; VERT.ty0 = CAM.ty; VERT.k = k;
    if (k !== 1) { CAM.zoom *= k; CAM.ty = VERT.ty0 * k + ym * (1 - k); }
    VERT.TY = CAM.ty; CAM.tx = -(c - VERT.tx0) * k; VERT.T = CAM.tx; }; }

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

/* EL GANCHO: el rótulo sobre el plano, puesto desde el cuadro 0 (es lo que se ve al pasar el dedo); se va justo antes del CLAC, que lo contesta */
const GANCHO_SKS = 3.45;
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .3)); if (a <= 0) return;
  const c1 = celdaSKS(['NO TE'], W * .5, 16, 'hueso'), c2 = celdaSKS(['APOYES AHÍ.'], W * .88, 18), y0 = H * .81, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1 * 1.4, bot = y0 + h1 * .6 + h2 * 1.6, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1 * .5);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.25, `rgba(6,6,12,${.7 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.7 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 1.5); ctx.restore(); T0();
  letraSKS('NO TE', W / 2, y0 - h1 * .55, c1, 'hueso', { a }); letraSKS('APOYES AHÍ.', W / 2, y0 + h1 * .55 + h2 * .5, c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' }); }

/* EL CARTEL: la fila de estanterías caídas que se pierde en la niebla, polvo que baja, la máscara que se enciende, el logo de la serie, el
   capítulo (que cae con un clac) y la llamada al episodio. El fondo es un cuadro quieto de la película: se hornea una vez por tamaño. */
const FONDO_X_SKS = {};
function fondoCartelSKS() { const k = W + 'x' + H; if (FONDO_X_SKS[k]) return FONDO_X_SKS[k]; const T = T_TP; FONDO_SKS = true;
  try { T_TP = SKINV.noacaba + 2.6; sceneInventarioSK(T_TP); } finally { FONDO_SKS = false; T_TP = T; POS = {}; }
  const c = mk(W, H); c.getContext('2d').drawImage(ctx.canvas, 0, 0); return FONDO_X_SKS[k] = c; }
const TITULO_SKS = 1.25;   /* cuándo cae el título, desde que empieza el cartel */
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(), F = fondoCartelSKS(), g = a - TITULO_SKS, gol = g >= 0 && g < .5 ? Math.exp(-g / .09) * H * .006 : 0, sx = gol * Math.sin(g * 83), sy = gol * Math.cos(g * 71); fill('#05060a');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const z = 1.03 + .02 * (a / CARTEL_SKS); ctx.drawImage(F, W / 2 - W * z / 2 + sx, H * .6 - H * .6 * z + sy, W * z, H * z);
  ctx.fillStyle = 'rgba(8,8,20,.62)'; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * .45, H * .15, W / 2, H * .47, H * .72); v.addColorStop(0, 'rgba(4,4,10,.1)'); v.addColorStop(1, 'rgba(4,4,10,.85)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* el polvo del almacén: motas que bajan despacio, meciéndose */
  for (let i = 0; i < 80; i++) { const P = 9 + hsh(i, 1) * 9, ph = (t / P + hsh(i, 2)) % 1, y = -H * .05 + ph * H * 1.1, x = hsh(i, 3) * W + Math.sin(t * .8 + i * 2.3) * 22 * k, r = Math.max(2, Math.round((2 + hsh(i, 4) * 4) * k)), al = (.14 + .36 * hsh(i, 5)) * Math.sin(ph * PI);
    ctx.fillStyle = `rgba(222,226,240,${al})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .4) / .6)), u3 = clamp(g / .06), u4 = sm(clamp((a - 1.9) / .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(190,188,200)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .07); ctx.restore(); T0();
  /* la máscara, que se enciende */
  if (u1 > 0) { cabMascaraSK(W / 2, H * .19, Math.max(4, Math.round(15 * k)), .7 + .3 * u2, (.55 + .45 * Math.sin(a * 2.4 + 1) ** 2) * u2, 'neutro', { a: u1 });
    lightsBegin(); T0(); LGF(0, (H * .19 - H / 2) / U, H * .28 / U, '255,160,60', .22 * u2); lightsComp(1); }
  const cl = Math.floor(W * .8 / cabLogoPintaSK().ent.width); logoSKS(W / 2, H * .42, cl, { a: u2 });
  const ct = celdaSKS(['5 · LOS HUECOS'], W * .86, 11, 'tallado'), cae = g < 0 ? 1 : 1 - clamp(g / .06); letraSKS('5 · LOS HUECOS', W / 2 + sx, H * .565 + sy - cae * H * .02, ct, 'luz', { a: u3, brillo: 'rgba(255,140,40,.8)' });
  rotuloSKS('EPISODIO COMPLETO', W / 2, H * .72, 104 * k, 'rgb(122,240,208)', { a: u4 });
  rotuloSKS('EN EL CANAL', W / 2, H * .72 + 100 * k, 104 * k, 'rgb(122,240,208)', { a: u4 });
  fadeTo('#000', 1 - segSKS(a, 0, .3)); }
/* un texto grande con borde (px de dispositivo), centrado en cx; devuelve el ancho (Bebas Neue: la llamada de los shorts) */
function rotuloSKS(txt, cx, cy, px, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.font = `${o.peso ?? 400} ${px}px ${o.fuente || '"Bebas Neue", sans-serif'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(txt, cx + px * .05, cy + px * .07);
  ctx.lineWidth = o.borde ?? px * .14; ctx.strokeStyle = 'rgb(8,8,14)'; ctx.strokeText(txt, cx, cy); ctx.fillStyle = col; ctx.fillText(txt, cx, cy); const w = ctx.measureText(txt).width; ctx.restore(); T0(); return w; }


/* EL ANILLO A PLUMA («Los redondos no se acaban» · «Entonces lo que se cae... vuelve»): balAnilloSK estira su dibujo (320×180, BAL_SK.c) a todo el lienzo, y en
   vertical salía un óvalo de pie con los de abajo estirados y el bocadillo encima de las estanterías. Aquí se recoloca el mismo dibujo, ya
   pintado a su hora, a lo ancho y por debajo del bocadillo; el papel sigue por arriba y por abajo en espejo, sin costura. */
const ANILLO_SKS = [SKPAS.redondos - .1, SKPAS.tarda - .1];
function anilloSKS(ft) { const c = BAL_SK.c, P = BAL_SK.papel, [a, b] = ANILLO_SKS, u = clamp((ft - a) / (b - a)), s = W / 284 * lerp(1, 1.04, u), w = 320 * s, h = 180 * s * 1.6, x = W / 2 - w / 2, y = H * .55 - h * .44;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; 
  const espejo = y0 => { ctx.save(); ctx.translate(0, y0 + h); ctx.scale(1, -1); ctx.drawImage(P, x, 0, w, h + 1); ctx.restore(); };
  espejo(y - h); espejo(y + h - 1); ctx.drawImage(c, x, y, w, h); ctx.fillStyle = `rgba(20,14,16,${1 - clamp((ft - a) / .25)})`; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * .55, H * .28, W / 2, H * .55, H * .66); v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, 'rgba(40,20,10,.72)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* el short entero: el tramo de la película a su hora (o el cartel), el gancho encima del primer tramo y un pestañeo a negro en los cortes */
function drawSKS(t) { const T = tramoSKS(t); if (!T) { POS = {}; cartelSKS(t); return; }
  const ft = t - T.s0 + T.a; T_TP = ft; T.fn(ft); if (ft >= ANILLO_SKS[0] && ft < ANILLO_SKS[1]) anilloSKS(ft);
  const i = TRAMOS_SKS.indexOf(T); fadeTo('#000', Math.max(i ? 1 - segSKS(t, T.s0, T.s0 + .22) : 0, segSKS(t, T.s1 - .18, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y la música del cartel */
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); at(c0 + TITULO_SKS, a => m5ClacSK(a, .1, 1, .55, { s: 5, grande: true }));
  sonCreditosSK(E, at, c0 + .35, SON_SK.SKFIN.creditos.compas, 4); return E; }
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la de MEZCLA5_SK.post de su escena × la suya), que cambia en el
   corte, con su pestañeo a negro. Se mide con pruebas/audio.js. El primero se queda en −15: con más, el pico del CLAC pasa de −1 dBTP en algunos
   renders (cambia de uno a otro). */
const NIVEL_SKS = [.97, .87, .97, .95];   // los tres tramos y el cartel
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = T ? NIVEL_SKS[TRAMOS_SKS.indexOf(T)] ?? 1 : (NIVEL_SKS[TRAMOS_SKS.length] ?? 1);
  M.post.gain.setTargetAtTime((MEZCLA5_SK.post[sonEscenaSK(horaSKS(t))] ?? 1) * g, n, .05); }

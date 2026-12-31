/* =====================================================================
   SKI · CAPÍTULO 8 · EL SHORT VERTICAL (9:16) · «¿Cuánto cuesta guardar una mano?»
   Tres tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. El almacenaje: la ventanilla de PEDIDOS. «No se admiten pedidos nuevos si el titular no está al corriente de pago.» · «¿Al corriente de
        qué?» · «Del almacenaje.» · suelta el rollo, que rueda por el suelo y se pierde por el pasillo · «La factura.» · «¿Me estáis cobrando por
        guardar lo que me habéis quitado?» · «Guardar cuesta, querido. Hay que quitar el polvo.» (el gancho, con su rótulo desde el cuadro 0);
     2. El cotejo: Pliego lee dos líneas. «Índice derecho. Las dunas.» · «Un cactus. Empezó él.» · «Mano derecha, entera. Las dunas.» · «Por una
        caravana. Y por una espada normal.»;
     3. El total: «Siete estancias, diez piezas, polvo aparte. Total...» · a Pliego se le cae la lengua · «No tengo eso.» · «Se admite pago en
        especie.» · y SKI parpadea.
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal»). Nada de lo de después: ni con qué paga, ni la
   pregunta, ni el pedido, ni el final.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKHUE', 'sceneHuelgaSK', 'Huelga'], ['SKMOS', 'sceneVentanillaSK', 'La ventanilla'], ['SKCOT', 'sceneCotejarSK', 'Cotejar'],
  ['SKABO', 'scenePagarSK', 'Pagar'], ['SKVER', 'sceneVerloSK', 'Verlo'], ['SKPRE', 'scenePreguntaSK', 'La pregunta'], ['SKPED', 'scenePedidoSK', 'El pedido'],
  ['SKSIT', 'sceneSitioSK', 'El décimo sitio'], ['SKSAL', 'sceneSaltoSK', 'El siguiente salto'], ['SKFIN', 'sceneFinSK', 'Se anota'], ['SKESP', 'sceneEspejoSK', 'El espejo']];
const Q_SK = { SKINT, SKHUE, SKMOS, SKCOT, SKABO, SKVER, SKPRE, SKPED, SKSIT, SKSAL, SKFIN, SKESP };
const SEQ_SK = ESCENAS_SK.map(([q, fn]) => [Q_SK[q].A, globalThis[fn]]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
/* TODO SUENA COMO EN LA PRIMERA MITAD: el cartel toma la mezcla de los créditos, que en la película ya llevan el lado izquierdo ensordecido
   (sordoSK, de 05_base.js). En el short no se ha llegado ahí: se queda en 0. */
sordoSK = () => 0;
const kSKS = () => W / 1080;
const CARTEL_SKS = 4.8;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (hlgPlanosMosSK, cotPlanosSK y aboAboPlanosSK) */
const TRAMOS_SKS = (() => { const M = SKMOS, C = SKCOT, S = SKABO;
  const L = [[M.corriente - .09, M.ofendidas - .28, sceneVentanillaSK, 'El almacenaje'],   // plano «recV» → «Hay que quitar el polvo.»
    [C.muchoE + .28, C.pie - .28, sceneCotejarSK, 'El cotejo'],                             // plano «trav» → «Y por una espada normal.»
    [S.total + .01, S.hambre - .03, scenePagarSK, 'El total']];                             // plano «recM» → «Se admite pago en especie.» y SKI, que parpadea (en vertical, la hoja tapa la mirada de hambre que viene después)
  let s = 0; return L.map(([a, b, fn, nombre]) => { const T_ = { a, b, fn, nombre, s0: s, s1: s + (b - a) }; s = T_.s1; return T_; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short (en el cartel, la de los créditos: su sala y su mezcla) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : SKFIN.creditos + 1 + (t - (DUR_SKS - CARTEL_SKS)); };
/* el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short (tr: su tramo, para que
   ningún bocadillo se quede puesto al otro lado de un corte: 99_film.js les recorta el final) */
/* (la primera línea espera a 0,4 s: el cuadro 0, que es lo que se ve al pasar el dedo, sale sin un bocadillo a medio abrir) */
const DLG_SKS = [].concat(...TRAMOS_SKS.map((T, tr) => DLG.filter(d => d.t >= T.a - .02 && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, t: Math.round(Math.max(.4, d.t - T.a + T.s0) * 100) / 100, tr }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* EL ENCUADRE A MANO: [desde, hasta, c, k, ym, dy] en la hora de la película. c = centro (un número o una función de la hora) de la ventana vertical dentro del plano 16:9
   (unidades de pantalla, + a la derecha); k = acercarse (> 1) o alejarse (< 1), también una función de la hora si hace falta; ym = la altura que se queda quieta al cambiar k
   (500 = el borde de abajo: lo que se gana al alejarse sale por arriba, donde hay techo, y no por debajo del suelo); dy = bajar la imagen, para que la cabeza quede por debajo
   del bocadillo. */
const ENCUADRE_SKS = (() => { const M = SKMOS, C = SKCOT, S = SKABO, recC = [-112, .85, 420, 30], ski = [-60, .86, 500];
  const va = ft => sm(clamp((ft - C.manoE - .2) / 1.0));
  return [/* la ventanilla: la Recolectora de cerca, con los ojos por debajo de su bocadillo y la cabeza por encima del gancho; SKI, de cuerpo entero */
    [M.corriente - .1, M.deque - .12, 70, 1.02, 0, 30], [M.deque - .12, M.almacenaje - .12, ...ski], [M.almacenaje - .12, M.suelta - .3, ...recC],
    /* el rollo que cae: SKI y el papel; y el que se va por el almacén, hasta la esquina */
    [M.suelta - .3, M.cae + 1, -70, .8, 500], [M.cae + 1, M.factura - .12, -62, 1, 0],
    [M.factura - .12, M.cobrando - .12, ...recC], [M.cobrando - .12, M.polvo - .12, ...ski], [M.polvo - .12, M.ofendidas - .25, ft => lerp(-12, -66, sm(clamp((ft - M.polvo) / 1.6))), .95, 420, 20],
    /* el cotejo: Pliego, que lee, y SKI, los dos; la caja encendida; y la mano: la ventana va de Pliego al frasco que se enciende */
    [C.muchoE + .1, C.indiceE + .55, -140, .7, 500], [C.indiceE + .55, C.cactusE + .2, 55, .95, 0],
    [C.cactusE + .2, C.pie, ft => lerp(-172, 185, va(ft)), ft => lerp(.68, 1, va(ft)), 500],
    /* el total: los dos cuando habla ella (el automático se quedaba con SKI y una puerta); la hoja que se vuelve; los dos leyendo; la lengua de Pliego */
    [S.total, S.gira - .3, -85, .6, 420], [S.gira - .3, S.lee, -60, .74, 330], [S.lee, S.lenguacae, -95, .8, 500], [S.lenguacae, S.notengo, 60, .85, 500],
    [S.notengo, S.especie, -60, .9, 500], [S.especie, S.hambre, -95, .6, 420]]; })();
{ const camSetV = camSet; camSet = function (o) { const ft = T_TP, F = ENCUADRE_SKS.find(([a, b]) => ft >= a && ft < b);
    if (!F || !vertOn() || MINI_MSK) return camSetV(o);
    camSetH(o); if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom]; VERT.ci++;
    const [, , c0, k0 = 1, ym = 0, dy = 0] = F, k = typeof k0 === 'function' ? k0(ft) : k0, hw = SW / 2, HW = 1000 * 16 / 9 / 2, L = Math.max(0, HW - hw / k), c = clamp(typeof c0 === 'function' ? c0(ft) : c0, -L, L);
    VERT.tx0 = CAM.tx; VERT.ty0 = CAM.ty; VERT.k = k;
    if (k !== 1) { CAM.zoom *= k; CAM.ty = VERT.ty0 * k + ym * (1 - k); }
    CAM.ty += dy; VERT.TY = CAM.ty; CAM.tx = -(c - VERT.tx0) * k; VERT.T = CAM.tx; }; }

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

/* EL GANCHO: el rótulo sobre el plano, puesto desde el cuadro 0 (es lo que se ve al pasar el dedo) */
const GANCHO_SKS = 3.4;
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .35)); if (a <= 0) return;
  const c1 = celdaSKS(['¿CUÁNTO CUESTA'], W * .88, 16, 'hueso'), c2 = Math.min(Math.round(c1 * 1.35), celdaSKS(['GUARDAR', 'UNA MANO?'], W * .86)), y0 = H * .765, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1, bot = y0 + h1 * .7 + h2 * 2.6, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.2, `rgba(6,6,12,${.7 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.7 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 2); ctx.restore(); T0();
  letraSKS('¿CUÁNTO CUESTA', W / 2, y0, c1, 'hueso', { a });
  ['GUARDAR', 'UNA MANO?'].forEach((s, i) => letraSKS(s, W / 2, y0 + h1 * .75 + h2 * (.5 + i * 1.18), c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' })); }

/* EL CARTEL: la losa de fondo, el polvo del almacén que baja por la luz cálida, la máscara que se enciende, el logo de la serie, el capítulo y la
   llamada al episodio */
const CAP_SKS = '8 · LA FACTURA';
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  const L = sitLosaPintaSK(), s = Math.max(W / L.width, H / L.height); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = .55; ctx.drawImage(L, (W - L.width * s) / 2, (H - L.height * s) / 2, L.width * s, L.height * s); ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* el almacén: un velo pardo y motas de polvo que bajan despacio, meciéndose, como si alguien no hubiera pagado para que las quitaran */ ctx.fillStyle = 'rgba(60,34,16,.26)'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { const P = 9 + hsh(i, 1) * 9, ph = (t / P + hsh(i, 2)) % 1, y = -H * .05 + ph * H * 1.1, x = hsh(i, 3) * W + Math.sin(t * .7 + i * 2.3) * 26 * k, r = Math.max(2, Math.round((3 + hsh(i, 4) * 5) * k)), al = (.12 + .34 * hsh(i, 5)) * Math.sin(ph * PI);
    ctx.fillStyle = i % 5 ? `rgba(226,196,150,${al})` : `rgba(190,140,255,${al})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .4) / .6)), u3 = sm(clamp((a - 1.2) / .5)), u4 = sm(clamp((a - 1.9) / .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(170,166,176)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .07); ctx.restore(); T0();
  /* la máscara, que se enciende */
  if (u1 > 0) { cabMascaraSK(W / 2, H * .19, Math.max(4, Math.round(15 * k)), .7 + .3 * u2, (.55 + .45 * Math.sin(a * 2.4 + 1) ** 2) * u2, 'neutro', { a: u1 });
    lightsBegin(); T0(); LGF(0, (H * .19 - H / 2) / U, H * .28 / U, '255,160,60', .22 * u2); lightsComp(1); }
  const cl = Math.floor(W * .8 / cabLogoPintaSK().ent.width); logoSKS(W / 2, H * .42, cl, { a: u2 });
  const ct = celdaSKS([CAP_SKS], W * .86, 9, 'tallado'); letraSKS(CAP_SKS, W / 2, H * .565, ct, 'luz', { a: u3, brillo: 'rgba(255,140,40,.8)' });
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
  /* el órgano del almacén, que en la película ya venía sonando al empezar el primer tramo y el tercero: su acorde, hasta el siguiente (a 172,2 y 359,7 s) */
  { const [T1, , T3] = TRAMOS_SKS; m8OrganoSK(E, [.03, 172.2 - T1.a], .5, { k0: 0, atk: .5, sinCruje: true }); m8OrganoSK(E, [T3.s0 + .03, 359.7 - T3.a + T3.s0], .45, { k0: 0, atk: .5, sinCruje: true }); }
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); sonCreditosSK(E, at, c0 + .35, .952, 4); return E; }
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la de MEZCLA8_SK.post de su escena × la suya), que cambia en el
   corte, con su pestañeo a negro. Se mide con pruebas/audio.js: sin esto salían a −13,0, −13,4 y −13,9 LUFS (y el cartel a −11,7). */
const NIVEL_SKS = [.9, .93, .99, .77];   // los tres tramos y el cartel
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = T ? NIVEL_SKS[TRAMOS_SKS.indexOf(T)] ?? 1 : (NIVEL_SKS[TRAMOS_SKS.length] ?? 1);
  M.post.gain.setTargetAtTime((MEZCLA8_SK.post[sonEscenaSK(horaSKS(t))] ?? 1) * g, n, .05); }

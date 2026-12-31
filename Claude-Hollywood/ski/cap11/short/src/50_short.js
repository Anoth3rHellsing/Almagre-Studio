/* =====================================================================
   SKI · CAPÍTULO 11 · EL SHORT VERTICAL (9:16) · «Eso no se pregunta.»
   Tres tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. La pregunta: «¿Quién se ha muerto?» · a un caballero se le cae el monóculo en la copa · «Mi marido.» · «Vaya. ¿De qué?» · «De un disgusto.» ·
        «¿Qué disgusto?» · «...De bolitas.» · se desmaya uno · «¿Bolitas de naft...?» · se desmayan tres;
     2. Los nervios: detrás del perchero. «¿Qué le pasa a esto?» · «Estás nervioso.» · «No estoy nervioso.» · la mano tira el paragüero · «Hace lo que tú
        haces por dentro.» · «¿Y no puede hacerlo por dentro?» · «No. Lo siento mucho.»;
     3. La cena: «¿Se ha comido usted mi capa?» · el salón se vuelve · el Barón sorbe el hilo · «...No sé de qué me habla.» · «Aquí no se come. Se charla.» ·
        (salto, dentro del mismo plano fijo: sin la pregunta de Grímr, que SKI repite) «¿Y a qué hora se cena?» · «A ninguna. Sería reconocerlo.» ·
        «Qué lástima.»
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal»). Nada posterior al minuto 4:28 de la película.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); aquí ENCUADRE_SKS lo pone a mano en todos, y PPX_SKS mueve la ventana en
   los primeros planos. Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKPCH', 'scenePerchaSK', 'Percha'], ['SKANT', 'sceneEsteSK', 'Este'], ['SKGRD', 'sceneNotaSK', 'Se te nota'],
  ['SKGRN', 'sceneSalonSK', 'No he visto nada'], ['SKVLS', 'sceneValsSK', 'Uno, dos, tres'], ['SKBLC', 'sceneBalconSK', 'Entretenidas'], ['SKRDJ', 'sceneRendijaSK', 'La Rendija'],
  ['SKQEM', 'sceneQuemanSK', 'Se queman'], ['SKBRR', 'sceneBaileSK', '¿Me concede este baile?'], ['SKNTB', 'sceneNotabaSK', 'Lo que se notaba'], ['SKSPR', 'sceneTodosSK', 'Si lo supieran todos'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKPCH, SKANT, SKGRD, SKGRN, SKVLS, SKBLC, SKRDJ, SKQEM, SKBRR, SKNTB, SKSPR, SKFIN };
const SEQ_SK = ESCENAS_SK.map(([q, fn]) => [Q_SK[q].A, globalThis[fn]]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
/* la película prepara cada plano de «Este» un pelo antes del corte; aquí ya vienen todos de la carga (y su cámara estorbaría al reencuadre) */
perAdelantaSK = () => {};
const kSKS = () => W / 1080;
const CARTEL_SKS = 4.7;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (perAntPlanosSK, notPlanosSK, graPlanosSK). sigue: el tramo continúa
   el anterior (salto dentro del mismo plano fijo: sin pestañeo a negro, y cuenta como el mismo) */
const TRAMOS_SKS = (() => { const N = SKANT, D = SKGRD, G = SKGRN;
  const L = [[N.muerto - .11, N.desmayo3 + 1.92, sceneEsteSK, 'La pregunta'],        // plano «muerto» → los tres desmayados, en el suelo
    [D.quepasa - .1, D.sientoE - .38, sceneNotaSK, 'Los nervios'],                    // plano fijo «pompas», ya empezado → «Lo siento mucho.»
    [G.capa - .19, G.cena - .21, sceneSalonSK, 'La cena'],                            // plano «capa» → «Se charla.»
    [G.cenaS - .13, G.END - 1.02, sceneSalonSK, 'La cena, sigue', true]];              // plano fijo «cena», ya empezado → «Qué lástima.» (y se corta antes de que nadie mire arriba)
  let s = 0; return L.map(([a, b, fn, nombre, sigue]) => { const T_ = { a, b, fn, nombre, sigue: !!sigue, s0: s, s1: s + (b - a) }; s = T_.s1; return T_; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short (en el cartel, la de los créditos: su sala y su mezcla) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : Math.min(SKFIN.END - .1, SKFIN.creditos + .2 + (t - (DUR_SKS - CARTEL_SKS))); };
/* el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short (tr: su tramo, para que
   ningún bocadillo se quede puesto al otro lado de un corte: 99_film.js les recorta el final) */
/* (la primera línea espera a 0,4 s: el cuadro 0, que es lo que se ve al pasar el dedo, sale sin un bocadillo a medio abrir) */
const DLG_SKS = [].concat(...TRAMOS_SKS.map((T, tr) => DLG.filter(d => d.t >= T.a - .02 && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, t: Math.round(Math.max(.4, d.t - T.a + T.s0) * 100) / 100, tr }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* EL ENCUADRE A MANO: [desde, hasta, c, k, ym, dy] en la hora de la película. c = centro (un número o una función de la hora) de la ventana vertical dentro del plano 16:9
   (unidades de pantalla, + a la derecha); k = acercarse (> 1) o alejarse (< 1), también una función de la hora si hace falta; ym = la altura que se queda quieta al cambiar k
   (500 = el borde de abajo: lo que se gana al alejarse sale por arriba, donde hay techo, y no por debajo del suelo); dy = bajar la imagen, para que la cabeza quede por debajo
   del bocadillo. */
const ENCUADRE_SKS = (() => { const N = SKANT, D = SKGRD, G = SKGRN;
  return [
    /* la pregunta */
    [N.muerto - .2, N.monoculo - .08, -285, 1, 0], [N.monoculo - .08, N.monoculo + .6, 0, .8, 500],
    [N.marido - .12, N.deque - .14, -75, 1, 0], [N.deque - .14, N.disgusto - .13, 330, .85, 500], [N.disgusto - .13, N.quedisgusto - .13, 20, .69, 500],
    [N.quedisgusto - .13, N.bolitas - .13, 480, .85, 500], [N.bolitas - .13, N.desmayo1 - .04, -66, .85, 500], [N.desmayo1 - .04, N.naft - .12, -250, .75, 500],
    [N.naft - .12, N.desmayo3 - .02, 160, .85, 500], [N.desmayo3 - .02, N.desmayo3 + 1.95, -85, .67, 500],
    /* los nervios */
    [D.perchero + 1.85, D.nervioso - .2, -110, .9, 500], [D.nervioso - .2, D.noestoy - .2, 85, 1, 500], [D.noestoy - .2, D.estira - .02, 0, .9, 500],
    [D.estira - .02, D.siempre - .2, 35, .78, 500], [D.siempre - .2, D.dentro - .2, -139, .9, 500], [D.dentro - .2, D.pordentro - .2, 330, .85, 500],
    [D.pordentro - .2, D.siento - .2, -110, .9, 500], [D.siento - .2, D.ati - .2, 430, 1, 500],
    /* la cena */
    [G.capa - .2, G.calla + .5, 0, .66, 500], [G.calla + .5, G.calla + 1.05, -110, .64, 500], [G.calla + 1.05, G.calla + 1.55, 0, .7, 500],
    [G.charla - .2, G.cena - .2, -10, .9, 500], [G.cena - .2, G.ninguna - .2, -160, .85, 500], [G.lastima - .2, G.END, 235, .66, 500]]; })();
{ const camSetV = camSet; camSet = function (o) { const ft = T_TP, F = ENCUADRE_SKS.find(([a, b]) => ft >= a && ft < b);
    if (!F || !vertOn() || MINI_MSK) return camSetV(o);
    camSetH(o); if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom]; VERT.ci++;
    const [, , c0, k0 = 1, ym = 0, dy = 0] = F, k = typeof k0 === 'function' ? k0(ft) : k0, hw = SW / 2, HW = 1000 * 16 / 9 / 2, L = Math.max(0, HW - hw / k), c = clamp(typeof c0 === 'function' ? c0(ft) : c0, -L, L);
    VERT.tx0 = CAM.tx; VERT.ty0 = CAM.ty; VERT.k = k;
    if (k !== 1) { CAM.zoom *= k; CAM.ty = VERT.ty0 * k + ym * (1 - k); }
    CAM.ty += dy; VERT.TY = CAM.ty; CAM.tx = -(c - VERT.tx0) * k; VERT.T = CAM.tx; }; }
/* LOS PRIMEROS PLANOS (320 × 180): de los 320 de ancho, en vertical se ven 98. [desde, hasta, cuántos píxeles del dibujo a la derecha del centro (número o función)] */
const PPX_SKS = (() => { const N = SKANT, G = SKGRN; return [
  [N.monoculo + .6, N.marido - .12, ft => lerp(-6, 26, sm(clamp((ft - N.monoculo - 1.1) / .5)))], [G.calla + 1.55, G.charla - .2, 8], [G.ninguna - .2, G.lastima - .2, -4]]; })();
function ppxSKS(e) { if (!vertOn() || MINI_MSK) return 0; const F = PPX_SKS.find(([a, b]) => T_TP >= a && T_TP < b); return F ? Math.round((typeof F[2] === 'function' ? F[2](T_TP) : F[2]) * e) : 0; }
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
const GANCHO_SKS = 2.5;
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .35)); if (a <= 0) return;
  const c1 = celdaSKS(['ESO NO SE'], W * .7, 15, 'hueso'), c2 = celdaSKS(['PREGUNTA.'], W * .9), y0 = H * .79, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1, bot = y0 + h1 * .7 + h2 * 1.3, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.2, `rgba(6,6,12,${.7 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.7 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 2); ctx.restore(); T0();
  letraSKS('ESO NO SE', W / 2, y0, c1, 'hueso', { a });
  ['PREGUNTA.'].forEach((s, i) => letraSKS(s, W / 2, y0 + h1 * .75 + h2 * (.5 + i * 1.18), c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' })); }

/* EL CARTEL: los abrigos de fondo, la pelusa y el polvo de ala que bajan por la luz cálida, la máscara que se enciende, el logo de la serie, el capítulo y la
   llamada al episodio */
const CAP_SKS = '11 · ETIQUETA';
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  const L = notAbrigosPpSK(), s = Math.ceil(Math.max(W / L.width, H / L.height) - .01); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = .8; ctx.drawImage(L, Math.round((W - L.width * s) / 2), Math.round((H - L.height * s) / 2), L.width * s, L.height * s); ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* el ropero: un velo burdeos y motas doradas que bajan despacio, meciéndose */ ctx.fillStyle = 'rgba(52,12,20,.3)'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { const P = 9 + hsh(i, 1) * 9, ph = (t / P + hsh(i, 2)) % 1, y = -H * .05 + ph * H * 1.1, x = hsh(i, 3) * W + Math.sin(t * .7 + i * 2.3) * 26 * k, r = Math.max(2, Math.round((3 + hsh(i, 4) * 5) * k)), al = (.12 + .34 * hsh(i, 5)) * Math.sin(ph * PI);
    ctx.fillStyle = i % 5 ? `rgba(255,214,130,${al})` : `rgba(190,140,255,${al})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } ctx.restore(); T0();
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

/* el short entero: el tramo de la película a su hora, con su luz (18_luz.js), o el cartel; y un pestañeo a negro en los cortes entre tramos */
function drawSKS(t) { const T = tramoSKS(t); if (!T) { POS = {}; T_TP = SKFIN.END; luzEmpiezaSK(SKFIN.END); luzCierraSK(SKFIN.END); cartelSKS(t); return; }
  const ft = t - T.s0 + T.a, i = TRAMOS_SKS.indexOf(T), sig = TRAMOS_SKS[i + 1]; T_TP = ft; luzEmpiezaSK(ft); T.fn(ft); luzCierraSK(ft);
  fadeTo('#000', Math.max(i && !T.sigue ? 1 - segSKS(t, T.s0, T.s0 + .22) : 0, sig && sig.sigue ? 0 : segSKS(t, T.s1 - .18, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y la música del cartel. Ninguna nota larga venía sonando al
   empezar un tramo (la etiqueta se corta antes de «¿Quién se ha muerto?», y de puntillas y el murmullo son notas sueltas): no hay nada que recrear */
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - (T.sigue ? 0 : .05) && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); sonCreditosSK(E, at, c0 + .35, .952, 4); return E.map(([t, f]) => [Math.max(0, t), f]); }
/* LOS DOS OÍDOS IGUALES (como en el short del 8): la película lleva el lado izquierdo ensordecido; en un short suelto parecería un fallo del móvil. */
MEZCLA11_SK.sordo.db = 0; MEZCLA11_SK.sordo.nivel = 1;
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la de MEZCLA11_SK.nivel() a su hora × la suya), que cambia en el
   corte, con su pestañeo a negro. Se mide con pruebas/audio.js */
const NIVEL_SKS = [.785, .93, 1.035, .895, .99];   // los cuatro trozos y el cartel
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = NIVEL_SKS[T ? TRAMOS_SKS.indexOf(T) : TRAMOS_SKS.length] ?? 1, h = horaSKS(t), L = MEZCLA11_SK.nivel();
  let i = 0; while (i < L.length - 1 && h >= L[i + 1][0]) i++; const cl = t > 2.35 && t < 3.4 ? .8 : 1; M.post.gain.setTargetAtTime(L[i][2] * g * cl, n, .05); }   /* cl: el «clin» del monóculo, dos decibelios abajo (su pico verdadero pasaba de −1 dBTP) */
/* LA CARGA: solo lo que sale. En vez de los setenta pasos del capítulo (el baile, la Rendija, la barra…), se pintan una vez los planos del short: así
   quedan hechos los decorados y las posturas de todos. Lo demás se pinta solo si alguien lo pide. Con ?carga=todo, la del capítulo entero (para comparar) */
const CARGA_SKS = (() => { const L = [], textos = ['Colgando abrigos…', 'Pasando lista a la nobleza…', 'Desmayando a tres caballeros…', 'Escondiendo la mano…', 'Levantando un paragüero…', 'Pidiendo perdón por dentro…', 'Buscando un trozo de capa…', 'Preguntando por la cena…', 'Mirando al techo…'];
  const pasos = []; for (const T of TRAMOS_SKS) for (let t = T.s0 + .02; t < T.s1; t += .16) pasos.push(t); const n = Math.ceil(pasos.length / textos.length);
  textos.forEach((s, i) => L.push([s, () => { UTE_SK.fijando = true; ctx.save(); try { for (const t of pasos.slice(i * n, (i + 1) * n)) { VERT.ci = 0; POS = {}; drawSKS(t); } } finally { UTE_SK.fijando = false; ctx.restore(); T0(); POS = {}; VERT.cam0 = null; } }])); return L; })();

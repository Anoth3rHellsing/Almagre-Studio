/* =====================================================================
   SKI · CAPÍTULO 9 · EL SHORT VERTICAL (9:16) · «¿Puedes estar callado?»
   Cuatro tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. El encargo: en la casita. «No se puede hablar.» · «¿Mucho rato?» · los tres le miran · «¿Qué?» · «Nada.» · «Puedo estar callado. Estoy callado
        muchísimas veces.» · «Una.» · «¿Cuándo?» · «Estabas inconsciente.» (el gancho, con su rótulo desde el cuadro 0);
     2. La puerta: «Últimas palabras.» · «Son esas.» · «No, no, que me quedan. Tengo aquí varias. Para empezar, ¿quién...» y la puerta le cierra la frase;
     3. Dentro: «No puedes contestar.» · SKI asiente · «...Interesante.» · «Entonces hoy hablo yo.»;
     4. El chiste: «Un cofre entra en una taberna.» · SKI se para en seco · «No sé cómo sigue. Nunca lo has terminado.»
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal»). Nada posterior al minuto 4:02 de la película.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo leen sonEscenaSK, para saber qué escena suena, e ig9EnsayaSK) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKAVI', 'sceneAvisoSK', 'Aviso'], ['SKLIR', 'sceneLironaSK', 'Cuarenta años'], ['SKPTA', 'scenePuertaSK', 'La puerta de fieltro'],
  ['SKTRA', 'sceneTravesiaSK', 'Hoy hablo yo'], ['SKCRO', 'sceneCoroSK', 'El coro'], ['SKLUN', 'sceneLunasSK', 'Dos lunas'], ['SKNAN', 'sceneNanaSK', 'La nana'],
  ['SKMIN', 'sceneMinutoSK', 'Un minuto'], ['SKPUM', 'sceneCuentaSK', 'Lo que cuenta'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKAVI, SKLIR, SKPTA, SKTRA, SKCRO, SKLUN, SKNAN, SKMIN, SKPUM, SKFIN };
const SEQ_SK = ESCENAS_SK.map(([q, fn]) => [Q_SK[q].A, globalThis[fn]]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
/* la oreja sorda de SKI: en la película, el lado izquierdo de la mezcla va apagado (m9SordoSK, 65_musica.js). En el short no se ha contado y sonaría a fallo:
   se queda en 0 (como sordoSK en el short del 8). La voz de cerca de Grímr sigue a la izquierda: eso es a propósito (MEZCLA9_SK.cerca.pan) */
m9SordoSK = () => 0;
/* EL TAMAÑO FIJO POR PLANO (ig9EscalaSK, 97_integracion.js) busca su plano por la hora del reproductor y compara con el tamaño del encuadre 16:9: aquí la
   hora es la de la película (T_TP) y se descuenta lo que acerca o aleja la ventana vertical (o el zum de la miniatura) */
ig9EscalaSK = function (id, z, k) { const L = IG9_CELDA_SK.on && IG9_CELDA_SK.L[id]; if (!L || z - CAM.z <= 15) return k; const zo = MINI_MSK ? (ZUM_MSK ? ZUM_MSK[0] : 1) : vertOn() ? VERT.k : 1;
  for (const q of L) { if (T_TP < q[0]) break; if (T_TP >= q[1]) continue; const r = ELENCO[id].cell * k * PS(z) / (q[2] * zo); if (r > .8 && r < 1.25) return k / r; } return k; };
const kSKS = () => W / 1080;
const CARTEL_SKS = 4.8;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (aviCasaPlanosSK, traPlanosPtaSK y traPlanosSK) */
const TRAMOS_SKS = (() => { const I = SKLIR, P = SKPTA, S = SKTRA;
  const L = [[I.nohablar - .2, I.inconsciente + 1.95, sceneLironaSK, 'El encargo'],   // plano «nohablar» → «Estabas inconsciente.» (el corte a «todos»)
    [P.ultimas - .1, P.cierra + 1.3, scenePuertaSK, 'La puerta'],                      // plano «ultimas» → la puerta, cerrada, y un momento de nada
    [S.nopuedes - .16, S.calle, sceneTravesiaSK, 'Dentro'],                            // plano «nopuedes» → «Entonces hoy hablo yo.»
    [S.taberna - .16, S.senala - .1, sceneTravesiaSK, 'El chiste']];                   // plano «taberna» → «Nunca lo has terminado.»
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
const ENCUADRE_SKS = (() => { const I = SKLIR, P = SKPTA, S = SKTRA;
  return [/* el encargo: doña Lirona de cerca, con la boca por encima del gancho; SKI, que pregunta; los tres que le miran; la cabra; y Pliego */
    [I.nohablar - .25, I.rato - .22, -125, .95, 0, -55], [I.rato - .22, I.miran - .1, -45, .8, 0], [I.miran - .1, I.miran + 1.1, -30, .5, 200, 30], [I.miran + 1.1, I.que - .2, 185, .95, 0],
    [I.que - .2, I.nada - .2, -105, .85, 0], [I.nada - .2, I.callado - .22, 40, .85, 100],
    /* SKI, que se defiende; Grímr; los demás, esperando; y el remate */
    [I.callado - .22, I.una - .2, -120, .68, 100], [I.una - .2, I.cuando - .2, -70, .8, 0], [I.cuando - .2, I.inconsciente - .2, -60, .5, 200], [I.inconsciente - .2, I.inconsciente + 2, -75, .68, 100],
    /* la puerta: SKI de cuerpo entero; el cofre; y la puerta entera, con la cara por debajo del bocadillo */
    [P.ultimas - .15, P.sonesas - .16, 40, .62, 0], [P.sonesas - .16, P.mequedan - .14, 60, .8, 100], [P.mequedan - .14, P.sube, -5, .82, 0, 118],
    /* dentro: SKI y su pizarra; los dos (y la cabra); y la avenida, que ya acierta sola */
    [S.nopuedes - .2, S.asiente - .3, -45, .85, 0, 60], [S.asiente - .3, S.interesante - .1, -60, .62, 200], [S.interesante - .1, S.hablo - .12, -105, .62, 200, 20],
    /* el chiste */
    [S.taberna - .2, S.para - .1, -20, .86, 0, 60], [S.para - .1, S.sigue - .16, -120, .66, 200, 20], [S.sigue - .16, S.sigue + 2.4, -90, .58, 200, 30], [S.sigue + 2.4, S.senala, -95, .86, 0, 60]]; })();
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
  const c1 = celdaSKS(['¿PUEDES ESTAR'], W * .88, 16, 'hueso'), c2 = Math.min(Math.round(c1 * 1.7), celdaSKS(['CALLADO?'], W * .86)), y0 = H * .765, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1, bot = y0 + h1 * .7 + h2 * 1.4, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.2, `rgba(6,6,12,${.7 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.7 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 2); ctx.restore(); T0();
  letraSKS('¿PUEDES ESTAR', W / 2, y0, c1, 'hueso', { a });
  ['CALLADO?'].forEach((s, i) => letraSKS(s, W / 2, y0 + h1 * .75 + h2 * (.5 + i * 1.18), c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' })); }

/* EL CARTEL: los estantes de Sordina, desenfocados, al fondo, el polvo de libro que baja por la luz cálida, la máscara que se enciende, el logo de la serie, el capítulo y la
   llamada al episodio */
const CAP_SKS = '9 · EL MUNDO CALLADO';
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  utiFondoSK({ noche: 0 }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(14,8,10,.55)'; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* el polvo de libro, que baja despacio, meciéndose, sin hacer ruido */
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
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - .08 && ft < T.b) E.push([Math.max(0, ft - T.a + T.s0), fn]);   /* -.08: la piedra de Grímr suena 0,22 s antes de su línea, un pelo antes del corte */
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); sonCreditosSK(E, at, c0 + .35, .952, 4); return E; }
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la de MEZCLA9_SK.nivel a esa hora × la suya), que cambia en el corte, con su
   pestañeo a negro. Se mide con pruebas/audio.js. Los dos de dentro van muy bajos en la película (el silencio es suyo); aquí se suben al nivel de los demás */
const NIVEL_SKS = [.77, .785, 2.95, 3.1, .63];   // los cuatro tramos y el cartel
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = NIVEL_SKS[T ? TRAMOS_SKS.indexOf(T) : TRAMOS_SKS.length] ?? 1, ft = horaSKS(t), L = MEZCLA9_SK.nivel(); let i = 0; while (i < L.length - 1 && ft >= L[i + 1][0]) i++;
  M.post.gain.setTargetAtTime(L[i][2] * g, n, .05); }

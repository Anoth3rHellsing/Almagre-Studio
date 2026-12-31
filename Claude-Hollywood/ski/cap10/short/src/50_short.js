/* =====================================================================
   SKI · CAPÍTULO 10 · EL SHORT VERTICAL (9:16) · «Le pagan por hablar»
   Tres momentos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. La lumbre: «¿Y qué come?» · «Conversación.» · «Me pagan por hablar.» · «Tenía que pasar.» · y el chiste del cofre, que la hace subir de golpe;
     2. El hombro: tink, tink · «¿Por qué suena?» · «El éter se endurece. Con el frío.» · «Te lo he dicho tres veces.» · «...Cuatro.»;
     3. El interrogatorio: «¿Qué hay debajo del puerto?» · nieve, hielo, agua · «¿Y... debajo?» · «Peces.»
   Y el cartel (la máscara, el logo de la serie, el título, «episodio completo en el canal» y un farol). Nada de lo de después, ni de lo que calla el puerto.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKNVE', 'sceneTresSK', 'En tres'], ['SKMUL', 'sceneMuelleSK', 'Frío hace'], ['SKCAN', 'sceneCandilSK', 'Candil'],
  ['SKHIE', 'sceneHieloSK', 'No te hablo'], ['SKAGB', 'sceneAbrigoSK', 'El abrigo'], ['SKTJD', 'sceneTejadosSK', 'Los tejados'], ['SKFAR', 'sceneFaroSK', 'El Faro Nuevo'],
  ['SKTIN', 'sceneTrineoSK', 'No soy un trineo'], ['SKLOM', 'sceneEspaldaSK', 'La espalda'], ['SKDSH', 'sceneDeshieloSK', 'El deshielo'], ['SKFRI', 'sceneComoSK', '¿Cómo es?'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKNVE, SKMUL, SKCAN, SKHIE, SKAGB, SKTJD, SKFAR, SKTIN, SKLOM, SKDSH, SKFRI, SKFIN };
const SEQ_SK = ESCENAS_SK.map(([q, fn]) => [Q_SK[q].A, globalThis[fn]]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t); DLG2.sort((a, b) => a.t - b.t);
const kSKS = () => W / 1080;
const CARTEL_SKS = 4.5;
/* los tramos: [desde, hasta, escena, nombre, pegado] en la hora de la película, cortados en cortes de plano (canPlanosFaroSK, canPlanosHieloSK, ABR_PL_SK).
   pegado: sigue al anterior sin el pestañeo a negro (es la misma conversación, con menos aire) */
const TRAMOS_SKS = (() => { const C = SKCAN, S = SKHIE, A = SKAGB;
  const L = [[C.quecome + .05, C.mirada, sceneCandilSK, 'La lumbre'],                  // plano «oiga», ya con los ojos abiertos → «Conversación.»
    [C.pagan, C.diecinueve - .05, sceneCandilSK, 'Me pagan por hablar', true],   // plano «ski» → «Tenía que pasar.» (sin la mirada de en medio)
    [C.hola - .33, C.facil - .16, sceneCandilSK, 'El cofre', true],              // plano «agacha», ya agachado → «¡Le gusta! ¡Por fin alguien!»
    [S.nudillos + .22, S.arrima, sceneHieloSK, 'El hombro'],                     // plano «nudillos» (tink, tink) → «...Cuatro.»
    [A.ocultando - .18, A.golpe + .42, sceneAbrigoSK, 'El interrogatorio']];     // plano «oculta» → «¡Ahora sale lo de los peces!» y el puñetazo en la mesa
  let s = 0; return L.map(([a, b, fn, nombre, pegado]) => { const T_ = { a, b, fn, nombre, pegado: !!pegado, s0: s, s1: s + (b - a) }; s = T_.s1; return T_; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short (en el cartel, la de los créditos: su sala y su mezcla) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : SKFIN.creditos + 1 + (t - (DUR_SKS - CARTEL_SKS)); };
/* el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short (tr: su tramo, para que
   ningún bocadillo se quede puesto al otro lado de un corte: 99_film.js les recorta el final; tp: su hora en la película, para la voz) */
/* (la primera línea espera a 0,3 s: el cuadro 0, que es lo que se ve al pasar el dedo, sale sin un bocadillo a medio abrir) */
const DLG_SKS = [].concat(...TRAMOS_SKS.map((T, tr) => DLG.filter(d => d.t >= T.a - .06 && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, tp: d.t, t: Math.round(Math.max(.3, d.t - T.a + T.s0) * 100) / 100, tr }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* LOS PLANOS DEL ESPEJO. En la película, la pregunta del puerto, la última y su respuesta se ven en un inserto con la cara ilustrada de SKI (15_skicerca.js). Aquí no: la misma tienda y el mismo
   diálogo, con el muñeco, de cerca. Solo cambia la imagen; ni un tiempo se mueve. */
const espejoSKS = (cam, o = {}) => (t, P) => abrTiendaSK(t, casCamSK(cam, [cam[0] + (o.va ?? 8), ...cam.slice(1)], P.u), { reflejo: abrReflejoSK(46, 672, { baja: 34, ski: o.ski }), ...o.tienda }, (put_, t, D) => { abrCareoSK(put_, t, D, { pli: false, bru: false, ...o.careo }); });
const debajo2SKS = ABR_FN_SK.debajo2;
Object.assign(ABR_FN_SK, { debajo: espejoSKS([52, 722, 5.6, -102, 30, 0, -104]),
  /* la segunda pregunta: la película tiene a SKI en el borde del cuadro; en vertical se le ve preguntar, y la respuesta es su plano de siempre */
  debajo2: (t, P) => t < SKAGB.hielo - .13 ? espejoSKS([24, 722, 6.3, -106, 30, 0, -106])(t, P) : debajo2SKS(t, P),
  cercaPp: (t, P) => { const cam = [84, 715, 8.6, -103, 20, 0, -103]; abrTiendaSK(t, casCamSK(cam, [90, ...cam.slice(1)], P.u), { reflejo: abrReflejoSK(58, 690, { baja: 34 }), sillaS: false }, (put_, t, D) => { const S = D.piezas.sillaS, dx = 70; put_(S.zs, () => farPonSK(S, [['base', 1], ['farol', D.pesos.farol]], { dx })); abrCareoSK(put_, t, D, { dx, ski: { anim: 'interrogaCerca', u: 1 }, pli: false, bru: false }); }); },
  peces: (t, P) => ABR_FN_SK.cercaPp(t, P) });

/* EL ENCUADRE A MANO: [desde, hasta, c, k, ym, dy] en la hora de la película. c = centro (un número o una función de la hora) de la ventana vertical dentro del plano 16:9
   (unidades de pantalla, + a la derecha); k = acercarse (> 1) o alejarse (< 1), también una función de la hora si hace falta; ym = la altura que se queda quieta al cambiar k
   (500 = el borde de abajo: lo que se gana al alejarse sale por arriba, donde hay techo, y no por debajo del suelo); dy = bajar la imagen, para que la cabeza quede por debajo
   del bocadillo. */
const ENCUADRE_SKS = (() => { const C = SKCAN, S = SKHIE, A = SKAGB; return [
    /* la lumbre: SKI y el farol, los dos; Candil, que es bajito, subido por encima del gancho, con la lumbre delante; Pliego, el automático */
    [C.quecome - .1, C.conversacion - .12, -72, .8, 500], [C.conversacion - .12, C.mirada, -60, .85, 500, -150], [C.pagan - .1, C.pasar - .12, 45, .8, 500],
    /* el chiste: sitio para la llamarada, y para que SKI se caiga hacia atrás */
    [C.hola - .4, C.legusta - .12, -100, .7, 500], [C.legusta - .12, C.facil, -30, .82, 500],
    /* la bahía: SKI y su farol enteros, y la nieve por debajo de los pies */
    [S.nudillos + 1.55, S.endurece - .06, 60, .58, 500, -110], [S.endurece - .06, S.podias - .06, -147, .51, 500, -120], [S.podias - .06, S.tres - .06, 77, .7, 500, -100],
    [S.tres - .06, S.cuando - .06, -147, .51, 500, -120], [S.cuando - .06, S.cuatro - .06, -60, .6, 500, -100], [S.cuatro - .06, S.arrima, -150, .5, 500, -130],
    /* el interrogatorio: los dos (él y su reflejo) al empezar y al final; en medio, plano y contraplano: SKI pregunta, el espejo contesta */
    [A.ocultando - .3, A.debajo - .19, 0, .5, 500, -70], [A.debajo - .19, A.nieve - .15, -520, .85, 500], [A.nieve - .15, A.debajo2 - .18, 400, .8, 500],
    [A.debajo2 - .18, A.hielo - .13, -430, .9, 500], [A.hielo - .13, A.debajo3 - .18, 330, .8, 500],
    [A.debajo3 - .18, A.cerca - .19, 40, .45, 500, -70], [A.cerca - .19, A.debajo4 - .19, 30, .58, 500, -60], [A.debajo4 - .19, A.debajo4E + .29, -58, .5, 500, -60],
    [A.debajo4E + .29, A.peces - .19, -60, .6, 500], [A.peces - .19, A.pecesS - .16, 290, 1, 0], [A.pecesS - .16, A.golpe - .16, -20, .85, 500], [A.golpe - .16, A.golpe + 1, -75, .7, 500]]; })();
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
const GANCHO_SKS = 3.3;
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .35)); if (a <= 0) return;
  const c1 = celdaSKS(['LE PAGAN'], W * .6, 99, 'hueso'), c2 = celdaSKS(['POR HABLAR'], W * .88), y0 = H * .775, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1, bot = y0 + h1 * .7 + h2 * 1.3, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.25, `rgba(6,6,12,${.74 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.74 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 2); ctx.restore(); T0();
  letraSKS('LE PAGAN', W / 2, y0, c1, 'hueso', { a }); letraSKS('POR HABLAR', W / 2, y0 + h1 * .7 + h2 * .5, c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' }); }

/* EL CARTEL: la losa helada de la serie, la nieve que cae, la máscara que se enciende, el logo, el capítulo, la llamada al episodio y, abajo, un farol
   con su lumbre, que es la única luz cálida */
const CAP_SKS = '10 · HACE FRÍO';
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  const L = friLosaSK(), s = Math.max(W / L.width, H / L.height) * 1.2; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = .5; ctx.drawImage(L, (W - L.width * s) / 2, (H - L.height * s) / 2, L.width * s, L.height * s); ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(10,20,46,.25)'); v.addColorStop(1, 'rgba(2,4,14,.85)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* la nieve, en tres distancias: cae despacio y se deja llevar */
  for (let i = 0; i < 130; i++) { const q = i % 3, P = [11, 8, 5.5][q] * (.85 + .3 * hsh(i, 1)), ph = (t / P + hsh(i, 2)) % 1, y = -H * .04 + ph * H * 1.08, x = ((hsh(i, 3) + .12 * ph) * W * 1.2 + Math.sin(t * .8 + i * 2.3) * 22 * k) % (W * 1.1) - W * .05, r = Math.max(2, Math.round((4 + 3.5 * q) * k)), al = [.3, .5, .75][q];
    ctx.fillStyle = `rgba(${q ? '226,238,255' : '150,176,220'},${al})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .4) / .6)), u3 = sm(clamp((a - 1.2) / .5)), u4 = sm(clamp((a - 1.9) / .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(176,184,200)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .07); ctx.restore(); T0();
  /* la máscara, que se enciende; y el farol, abajo */
  if (u1 > 0) { cabMascaraSK(W / 2, H * .185, Math.max(4, Math.round(15 * k)), .7 + .3 * u2, (.55 + .45 * Math.sin(a * 2.4 + 1) ** 2) * u2, 'neutro', { a: u1 });
    lightsBegin(); T0(); LGF(0, (H * .185 - H / 2) / U, H * .28 / U, '255,160,60', .22 * u2); LGF(0, (H * .885 - H / 2) / U, H * .2 / U, '255,150,60', .42 * u1 * (1 + .06 * Math.sin(t * 9) + .04 * Math.sin(t * 23))); lightsComp(1); }
  { const S = utdLumbreHumorSK(t, { L: .62 }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u1; ctx.imageSmoothingEnabled = false; const e = Math.max(1, Math.round(3 * k)); utdFarolPxSK(ctx, t, S, W / 2, Math.round(H * .955), e, { ancla: 'pie', hielo: .5 }); ctx.restore(); T0(); }
  const cl = Math.floor(W * .8 / cabLogoPintaSK().ent.width); logoSKS(W / 2, H * .41, cl, { a: u2 });
  const ct = celdaSKS([CAP_SKS], W * .86, 11, 'tallado'); letraSKS(CAP_SKS, W / 2, H * .55, ct, 'luz', { a: u3, brillo: 'rgba(255,140,40,.8)' });
  rotuloSKS('EPISODIO COMPLETO', W / 2, H * .69, 104 * k, 'rgb(122,240,208)', { a: u4 });
  rotuloSKS('EN EL CANAL', W / 2, H * .69 + 100 * k, 104 * k, 'rgb(122,240,208)', { a: u4 });
  fadeTo('#000', 1 - segSKS(a, 0, .3)); }
/* un texto grande con borde (px de dispositivo), centrado en cx; devuelve el ancho (Bebas Neue: la llamada de los shorts) */
function rotuloSKS(txt, cx, cy, px, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.font = `${o.peso ?? 400} ${px}px ${o.fuente || '"Bebas Neue", sans-serif'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(txt, cx + px * .05, cy + px * .07);
  ctx.lineWidth = o.borde ?? px * .14; ctx.strokeStyle = 'rgb(8,8,14)'; ctx.strokeText(txt, cx, cy); ctx.fillStyle = col; ctx.fillText(txt, cx, cy); const w = ctx.measureText(txt).width; ctx.restore(); T0(); return w; }

/* el short entero: el tramo de la película a su hora, con su luz (o el cartel), y un pestañeo a negro en los cortes entre momentos */
function drawSKS(t) { const T = tramoSKS(t); luzEmpiezaSK(horaSKS(t)); if (!T) { POS = {}; cartelSKS(t); return; }
  const ft = t - T.s0 + T.a; T_TP = ft; T.fn(ft); luzCierraSK(ft);
  const i = TRAMOS_SKS.indexOf(T), N = TRAMOS_SKS[i + 1]; fadeTo('#000', Math.max(i && !T.pegado ? 1 - segSKS(t, T.s0, T.s0 + .22) : 0, N && N.pegado ? 0 : segSKS(t, T.s1 - .18, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y la música del cartel */
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  /* el armonio del farero, que en la película ya venía sonando al empezar: el acorde que empezó a los 147,49 s (el sexto de su vuelta), hasta el siguiente */
  { const c = FRIO_SK.parejas.flatMap(p => p.ac.map(x => x[1])).map(sonAcordeSK)[5], d = SKCAN.aburra + 1.9 * 2 - TRAMOS_SKS[0].a; if (d > .1) E.push([.03, x => sonConBusSK('sala', () => sonArmonioSK([c.r + 12, c.n[0], c.n[1]], x, d, .55, { atk: .12, rel: .35 }))]); }
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); sonCreditosSK(E, at, c0 + .35, .952, 4); return E; }
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la que la película tiene en ese momento, MEZCLA10_SK.nivel, × la suya), que cambia en el
   corte. Se mide con pruebas/audio.js. */
/* en la película, el lado izquierdo de la mezcla suena ensordecido (MEZCLA10_SK.sordo). El short no lo lleva: los dos lados iguales. Se quita al
   cargar, antes de que arranque el audio; lo que está panoramizado a propósito sigue en su sitio. */
MEZCLA10_SK.sordo.db = 0; MEZCLA10_SK.sordo.nivel = 1;
const NIVEL_SKS = [.94, .83, .73, 1, .78, .975];   // los cinco tramos y el cartel
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post || !M10_NIV_SK) return; const T = tramoSKS(t), i = T ? TRAMOS_SKS.indexOf(T) : TRAMOS_SKS.length, h = horaSKS(t), po = M10_NIV_SK.reduce((v, q) => h >= q[0] ? q[2] : v, 1);
  M.post.gain.setTargetAtTime(po * (NIVEL_SKS[i] ?? 1), n, .05); }

/* LA CARGA: solo lo que sale. Lo de las demás escenas se quita (los dibujos se pintan solos si alguien los pide) y los ensayos, que recorrían escenas enteras, se quedan en los tramos */
function cargaSKS() { const fuera = ['Despertando a las morsas…', 'Diciéndoles que no miren arriba…', 'Subiéndole el gorro a Boya…', 'Congelando bigotes…', 'Buscando la gorra de doña Amarra…', 'Humedeciéndole los ojos…', 'Mirando a SKI de cerca…', 'Un poco más de cerca…', 'Pidiéndole que no parpadee…', 'Ha parpadeado…',
    'Helando la espalda…', 'Poniéndose los guantes…', 'Abriendo la mano…', 'Interrogando a un espejo…', 'Buscando un frasco ancho…', 'Atracando el que no se mueve…', 'Cavando agujeros con forma…', 'Volcando un barco…', 'Quitando telarañas a la linterna…',
    'despertando a la Señora…', 'partiendo la cornisa…', 'atrancando los portones…', 'enterrando el pueblo…', 'Haciendo cuatro agujeros…', 'Repitiendo que hace frío…', 'Diciendo que no hay trampa…', 'Contando hasta tres…', 'Ofendiéndose…', 'Llamando al sospechoso…', 'Quitando nieve de los tejados…', 'Contando ventanas…',
    'Pidiéndole un cuento a la lumbre…', 'Devolviéndole los colores al puerto…', 'Buscando la tranca…', 'Poniendo la espalda…', 'Deshelando a SKI…', 'Aprendiendo a tiritar…', 'Poniéndose la mano en la nieve…', 'Dejando de notarla…', 'Más seguido…'];
  for (const s of fuera) if (!LOAD_SK.some(q => q[0] === s)) console.warn('short · no está la carga «' + s + '»');
  const [c1, c2, c3, h1, a1] = TRAMOS_SKS, corta = { 'Dándole charla a la lumbre…': () => [c1, c2, c3].forEach(T => canHornoSK(T.a, T.b, canSkiFaroSK)), 'Pisando el hielo…': () => { canHornoSK(h1.a, h1.b, canSkiHieloSK); utdBarreSK([[utdNudillosPintaSK, SKHIE.nudillos + .1, SKHIE.nudillos + 1.5, .2]]); },
    'Bajando la luz para el interrogatorio…': () => abrPrecargaSK(ABR_PL_SK.filter(([, a]) => a >= a1.a - .01 && a < a1.b - .01), sceneAbrigoSK, a1.b, .16) };
  return LOAD_SK.filter(q => !fuera.includes(q[0])).map(q => corta[q[0]] ? [q[0], corta[q[0]]] : q); }

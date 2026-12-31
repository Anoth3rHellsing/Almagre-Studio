/* =====================================================================
   SKI · CAPÍTULO 12 · EL SHORT VERTICAL (9:16) · «Nunca ha estado aquí»
   Tres tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. Otra vez: «Bienvenido otra vez.» · «¿Otra vez?» · «La última vez era usted más alto.» · la huele · «Tiene la cena hecha.» · «...Es la humedad.
        Encoge.» · «Yo de esto no doy fe.» · «No des fe. Da conversación.» (el gancho, con su rótulo desde el cuadro 0);
     2. La de siempre: «¿Y la rodilla?» · «Ahí va.» · «Era la otra.» · «Cántenos la de siempre.» · la canta · «Igual que entonces.»;
     3. La cena: «¿Y a qué hora se cena?» · «Cuando esté.» · «¿Qué le falta?» · «El perejil.» · todos asienten, nadie se sienta y a SKI le suenan las tripas.
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal»). Nada posterior al minuto 3:57.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKPRE', 'scenePrestadaSK', 'Prestada'], ['SKOTR', 'sceneOtraSK', 'Otra vez'], ['SKSIE', 'sceneSiempreSK', 'El de siempre'],
  ['SKFAL', 'sceneFaltaSK', 'Falta una'], ['SKTOC', 'sceneTocSK', 'Toc, toc'], ['SKPAS', 'scenePasosSK', 'Los pasos de otro'], ['SKPER', 'scenePerejilSK', 'El perejil'],
  ['SKBLA', 'sceneBlancaSK', 'La Blanca'], ['SKSOP', 'sceneSopaSK', 'La sopa'], ['SKCOM', 'sceneComoSK', 'Cómo era'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKPRE, SKOTR, SKSIE, SKFAL, SKTOC, SKPAS, SKPER, SKBLA, SKSOP, SKCOM, SKFIN };
DLG.sort((a, b) => a.t - b.t);
const kSKS = () => W / 1080;
const CARTEL_SKS = 5.4;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (preOtrPlanosSK, siePlanosSK y falPlanosSK); el primero empieza dentro
   del primer plano de Doña Calma, con la sonrisa ya puesta */
const TRAMOS_SKS = (() => { const O = SKOTR, I = SKSIE, F = SKFAL;
  const L = [[O.otravez - .26, O.conversacionE + .08, sceneOtraSK, 'Otra vez'],     // plano «reconoce» → «No des fe. Da conversación.»
    [I.rodilla - .19, I.boton - .17, sceneSiempreSK, 'La de siempre'],               // plano «rodilla» → «Igual que entonces.»
    [F.polvo + 2.76, F.cucharero - .12, sceneFaltaSK, 'La cena']];                   // plano «surco» → todos asienten y suenan las tripas
  let s = 0; return L.map(([a, b, fn, nombre]) => { const T_ = { a, b, fn, nombre, s0: s, s1: s + (b - a) }; s = T_.s1; return T_; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short. En el cartel, un rato en el que nadie habla dentro de la posada (los créditos de la película están en silencio
   y su mezcla lo cortaría todo) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : Math.min(SKFAL.llevo - .4, SKFAL.cucharero + .1 + (t - (DUR_SKS - CARTEL_SKS))); };
/* el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short (tr: su tramo, para que
   ningún bocadillo se quede puesto al otro lado de un corte: 99_film.js les recorta el final) */
const DLG_SKS = [].concat(...TRAMOS_SKS.map((T, tr) => DLG.filter(d => d.t >= T.a - .02 && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, t: Math.round(Math.max(.4, d.t - T.a + T.s0) * 100) / 100, tr }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* EL ENCUADRE A MANO: [desde, hasta, c, k, ym, dy] en la hora de la película. c = centro (un número o una función de la hora) de la ventana vertical dentro del plano 16:9
   (unidades de pantalla, + a la derecha); k = acercarse (> 1) o alejarse (< 1), también una función de la hora si hace falta; ym = la altura que se queda quieta al cambiar k
   (500 = el borde de abajo: lo que se gana al alejarse sale por arriba, donde hay techo, y no por debajo del suelo); dy = bajar la imagen, para que la cabeza quede por debajo
   del bocadillo. */
const ENCUADRE_SKS = (() => { const O = SKOTR, I = SKSIE, F = SKFAL, alza = PRE_O_SK.alza - .05;
  return [/* otra vez: SKI en el suelo, de cerca; y los dos en cuanto hablan los dos */
    [O.otraS - .12, O.masalto - .12, -44, .95, 420, 50], [O.masalto - .12, O.huele - .1, 60, .62, 470], [O.huele - .1, alza, -36, .95, 420, 40], [alza, O.cena - .1, -60, .75, 400],
    [O.cena - .1, O.humedad - .12, -80, .58, 500], [O.humedad - .12, O.nodoyfe - .12, 120, .66, 500], [O.nodoyfe - .12, O.conversacion - .12, 270, .64, 500], [O.conversacion - .12, O.conversacionE + .1, -5, .66, 500],
    /* la rodilla: la caracola y él, hasta que cambia de pierna */
    [I.rodilla - .2, I.ahiva - .15, 50, .66, 500], [I.ahiva - .15, I.laotra - .2, 30, .7, 500], [I.laotra - .2, I.laotra + .85, 50, .5, 420], [I.laotra + .85, I.pide - .05, -60, .8, 500],
    /* la canción: las tres, él, las tres, Brusca, las tres, y todos */
    [I.pide - .05, I.canta - .2, 0, .6, 200], [I.canta - .2, I.canta + 2, 10, 1.2, 446], [I.canta + 2, I.canta + 3.2, -100, .74, 250], [I.canta + 3.2, I.canta + 4.9, -40, .6, 300],
    [I.canta + 4.9, I.igual + 1.05, 90, .57, 200], [I.igual + 1.05, I.boton - .15, 60, .58, 300],
    /* la cena: los dos; ella; los dos; la mesa entera; y las tripas */
    [F.polvo + 2.75, F.cuando - .2, -60, .62, 500], [F.cuando - .2, F.lefalta - .2, -100, .8, 500], [F.lefalta - .2, F.asienten - .15, 10, .72, 450], [F.asienten - .15, F.asienten + 1.65, 160, .55, 200],
    [F.asienten + 1.65, F.cucharero, 20, .7, 500]]; })();
{ const camSetV = camSet; camSet = function (o) { const ft = T_TP, F = ENCUADRE_SKS.find(([a, b]) => ft >= a && ft < b);
    if (!F || !vertOn() || MINI_MSK) return camSetV(o);
    camSetH(o); if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom]; VERT.ci++;
    const [, , c0, k0 = 1, ym = 0, dy = 0] = F, k = typeof k0 === 'function' ? k0(ft) : k0, hw = SW / 2, HW = 1000 * 16 / 9 / 2, L = Math.max(0, HW - hw / k), c = clamp(typeof c0 === 'function' ? c0(ft) : c0, -L, L);
    VERT.tx0 = CAM.tx; VERT.ty0 = CAM.ty; VERT.k = k;
    if (k !== 1) { CAM.zoom *= k; CAM.ty = VERT.ty0 * k + ym * (1 - k); }
    CAM.ty += dy; VERT.TY = CAM.ty; CAM.tx = -(c - VERT.tx0) * k; VERT.T = CAM.tx; }; }
/* el primer plano de Doña Calma no pasa por la cámara (es una pila de capas centrada, y a la altura del lienzo vertical solo cabía un ojo): aquí se pinta más pequeño, con la
   cara entera, y se baja, para que arriba quepan el rótulo y su bocadillo. Los px del dibujo van a 7 de los de 1080 de ancho. [desde, hasta, corrido (en px del dibujo), alto (0…1: su centro)] */
const PRIMEROS_SKS = [[SKOTR.reconoce - .05, SKOTR.otraS - .12, 12, .68]];
{ const pilaSKS = calPilaPpSK; calPilaPpSK = function (o, fondo, capas) { const F = vertOn() && !MINI_MSK && PRIMEROS_SKS.find(([a, b]) => T_TP >= a && T_TP < b); if (!F) return pilaSKS(o, fondo, capas);
    const e0 = Math.max(1, Math.ceil(Math.max(H / 180, W / 320) - .01)), k = W * 7 / 1080 / e0, g = ctx, s = g.setTransform, X = W / 2 + F[2] * k * e0, Y = H * F[3];
    pilaSKS({ ...o, sube: 0 }, fondo, []);   /* el fondo, a su tamaño */
    g.setTransform = function (a, b, c, d, x, y) { return a === 1 && d === 1 && !x && !y ? s.call(g, k, 0, 0, k, X - Math.round(W / 2) * k, Y - Math.round(H / 2) * k) : s.apply(g, arguments); };
    try { return pilaSKS({ ...o, sube: 0 }, null, capas); } finally { delete g.setTransform; T0(); } }; }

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
const GANCHO_SKS = 2.55;
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .22)); if (a <= 0) return;
  const c1 = celdaSKS(['NUNCA HA ESTADO'], W * .88, 16, 'hueso'), c2 = celdaSKS(['AQUÍ.'], W * .56), y0 = H * .08, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const bot = y0 + h1 * .95 + h2 * 1.2, g = ctx.createLinearGradient(0, 0, 0, bot + h1);
  g.addColorStop(0, `rgba(10,6,8,${.6 * a})`); g.addColorStop(.7, `rgba(10,6,8,${.6 * a})`); g.addColorStop(1, 'rgba(10,6,8,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, bot + h1); ctx.restore(); T0();
  letraSKS('NUNCA HA ESTADO', W / 2, y0, c1, 'hueso', { a });
  letraSKS('AQUÍ.', W / 2, y0 + h1 * .95 + h2 * .5, c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' }); }
/* los bocadillos; el primero, mientras está el rótulo, un poco más abajo (como en ../src/97_integracion.js: se suma a cada setTransform mientras dura el dibujo) */
const BAJA_SKS = [SKOTR.otraS - .12 - TRAMOS_SKS[0].a, .182];
function bocadillosSKS(t) { const pinta = () => bocDraw(DLG_SKS, t, { anchor: d => POS[d.who] ?? 0 }); if (t >= BAJA_SKS[0] || !portrait()) return pinta(); const g = ctx, s = g.setTransform, dy = Math.round(H * BAJA_SKS[1]);
  g.setTransform = function (a, b, c, d, x, y) { return typeof a === 'number' ? s.call(g, a, b, c, d, x, y + dy) : s.apply(g, arguments); }; try { pinta(); } finally { delete g.setTransform; T0(); } }

/* EL CARTEL: la posada por fuera al caer la tarde, oscurecida, con motas de luz que suben despacio; la máscara que se enciende, el logo de la serie, el capítulo y la
   llamada al episodio. El fondo es un cuadro de la película (SKOTR.concha), pintado una vez por tamaño */
const CAP_SKS = '12 · EL ANTERIOR';
let POSADA_SKS = null;
function posadaSKS() { if (POSADA_SKS && POSADA_SKS.width === W && POSADA_SKS.height === H) return POSADA_SKS; const ft = SKOTR.concha + 3, tp = T_TP, pos = POS; T_TP = ft; POS = {};
  luzEmpiezaSK(ft); sceneOtraSK(ft); luzCierraSK(ft); POSADA_SKS = mk(W, H); POSADA_SKS.getContext('2d').drawImage(cv, 0, 0); T_TP = tp; POS = pos; return POSADA_SKS; }
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(), F = posadaSKS(); fill('#0a0608');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(F, 0, 0); ctx.fillStyle = 'rgba(18,8,14,.62)'; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.7)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const P = 11 + hsh(i, 1) * 9, ph = (t / P + hsh(i, 2)) % 1, y = H * 1.04 - ph * H * 1.08, x = hsh(i, 3) * W + Math.sin(t * .6 + i * 2.3) * 24 * k, r = Math.max(2, Math.round((3 + hsh(i, 4) * 4) * k)), al = (.12 + .34 * hsh(i, 5)) * Math.sin(ph * PI);
    ctx.fillStyle = `rgba(255,214,140,${al})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .4) / .6)), u3 = sm(clamp((a - 1.2) / .5)), u4 = sm(clamp((a - 1.9) / .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(190,180,176)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .07); ctx.restore(); T0();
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

/* una escena a su hora, con la luz del capítulo (18_luz.js), como en ../src/99_pelicula.js */
function escenaSKS(fn, ft) { T_TP = ft; luzEmpiezaSK(ft); fn(ft); luzCierraSK(ft); }
/* el short entero: el tramo de la película a su hora (o el cartel), el gancho encima del primer tramo y un pestañeo a negro en los cortes */
function drawSKS(t) { const T = tramoSKS(t); if (!T) { POS = {}; cartelSKS(t); return; }
  escenaSKS(T.fn, t - T.s0 + T.a);
  const i = TRAMOS_SKS.indexOf(T); fadeTo('#000', Math.max(i ? 1 - segSKS(t, T.s0, T.s0 + .22) : 0, segSKS(t, T.s1 - .18, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y la música del cartel. Ninguna nota larga viene sonando de antes al
   empezar un tramo: la guitarra del segundo cambia de compás una décima después del corte */
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  const c0 = DUR_SKS - CARTEL_SKS; E.push([c0 + .05, a => sonGrimrSK(a, .45, 2.2)]);
  /* «la de siempre», la que SKI acaba de destrozar, bien tocada: su última frase, con las dos notas del final */
  m12TocaSK(E, { t0: c0 + .2, compas: 1.3, forma: [[12, 4]], v: 1, bus: 'mesa', capas: () => ({ mel: ['guitarra', 'acordeon'], melV: .9, segunda: 'acordeon', segV: .4, um: 1, pa: .5, contra: 'caja', conV: .5, llama: 'guit', cucharas: .5 }) });
  return E; }
/* LOS DOS OÍDOS IGUALES (como en el short del 8): la película lleva el lado izquierdo ensordecido; en un short suelto parecería un fallo del móvil. */
MEZCLA12_SK.sordo.db = 0; MEZCLA12_SK.sordo.nivel = 1;
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la de MEZCLA12_SK.nivel() a esa hora × la suya), que cambia en el
   corte, con su pestañeo a negro. Se mide con pruebas/audio.js */
const NIVEL_SKS = [.945, .74, .82, .61];   // los tres tramos y el cartel
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = NIVEL_SKS[T ? TRAMOS_SKS.indexOf(T) : TRAMOS_SKS.length] ?? 1, ft = horaSKS(t), L = MEZCLA12_SK.nivel(); let i = 0; while (i < L.length - 1 && ft >= L[i + 1][0]) i++;
  M.post.gain.setTargetAtTime(L[i][2] * g, n, .05); }

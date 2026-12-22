/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · EL SHORT VERTICAL (9:16) · «Esta máscara nunca se equivoca»
   Cuatro tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. La foto: el rótulo «ESTA MÁSCARA NUNCA SE EQUIVOCA» desde el cuadro 0, sobre la máscara. «Peligro.» · SKI desenvaina y gira · «¿Dónde?» ·
        «En la foto.» · la foto de un pato con sombrero · «...Es un pato.» · «Máximo.» · «Tú lo que tienes es miedo a los patos.» · «...Respeto.»;
     2. El estanque: el pato de la foto, a un palmo. «Máximo.» · «Lleva sombrero.» · «Por eso.» · «Lagos.» · «¿Qué lagos? Esto es un estanque.»;
     3. La fuente: tres golpes que no dan, el pato pisa la espada, SKI tira, SKI hace equilibrios, SKI lo consigue y ¡PAF!, ¡CHOF!;
     4. Espalda con espalda, rodeados: «¿Sabes pelear?» · «Cobro por ello.» · «No he preguntado eso.» · y el molino.
   Y el cartel (la máscara con el sombrero de Ramiro, el logo de la serie, el título y «episodio completo en el canal»). Nada de lo de
   después: ni quién es el de papel, ni cómo cae el gigante (no sale), ni la silla, ni el vale, ni el final.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Cabecera'], ['SKRUI', 'sceneRuinasSK', 'No hay nadie'], ['SKEST', 'sceneEstanqueSK', 'Peligro máximo'], ['SKTRE', 'sceneTresSK', 'Tres maneras'],
  ['SKSIL', 'sceneSillaSK', 'La silla libre'], ['SKPEL', 'scenePeleaSK', 'La pelea'], ['SKFAL', 'sceneFaltaSK', 'Lo que falta'], ['SKVAL', 'sceneValeSK', 'Vale por una silla'], ['SKDIE', 'sceneDiezSK', 'Las diez y pico'], ['SKFIN', 'sceneFinSK', 'No se anota']];
const Q_SK = { SKINT, SKRUI, SKEST, SKTRE, SKSIL, SKPEL, SKFAL, SKVAL, SKDIE, SKFIN };
DLG.sort((a, b) => a.t - b.t); DLG2.sort((a, b) => a.t - b.t);
const kSKS = () => W / 1080;
const CARTEL_SKS = 5.2;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (ver las listas K de sceneRuinasSK, estEstanqueSK y
   trePlazaSK, y peaPlanosE) */
const TRAMOS_SKS = (() => { const R = SKRUI, E = SKEST, S = SKTRE, P = SKPEL;
  const L = [[R.peligro - .01, R.cartel - .02, sceneRuinasSK, 'La foto'],               // plano «maskA» (pasada la sonrisa de «Por fin uno fácil.») → «...Respeto.»
    [E.pato - .04, E.ramiro - .12, sceneEstanqueSK, 'El estanque'],                       // plano «palmo» → «¿Qué lagos? Esto es un estanque.»
    [S.estocada - .29, S.dos - .42, sceneTresSK, 'La fuente'],                            // plano «esq» → SKI, sentado en la fuente
    [P.rodean + .01, P.mareo - .02, scenePeleaSK, 'Espalda con espalda']];                // plano «rodean» → el último golpe del molino
  let s = 0; return L.map(([a, b, fn, nombre]) => { const T_ = { a, b, fn, nombre, s0: s, s1: s + (b - a) }; s = T_.s1; return T_; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short (en el cartel, la de los créditos: su sala y su mezcla) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : SKFIN.creditos + 1 + (t - (DUR_SKS - CARTEL_SKS)); };
/* el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short (tr: su tramo, para que
   ningún bocadillo se quede puesto al otro lado de un corte: 99_film.js les recorta el final). La primera línea espera a ESPERA_SKS: el cuadro 0,
   que es lo que se ve al pasar el dedo, sale sin un bocadillo a medio abrir (su voz espera lo mismo: eventsSKS). */
const ESPERA_SKS = .4;
const DLG_SKS = [].concat(...TRAMOS_SKS.map((T, tr) => DLG.filter(d => d.t >= T.a && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, t: Math.round(Math.max(ESPERA_SKS, d.t - T.a + T.s0) * 100) / 100, tr }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* EL ENCUADRE A MANO: [desde, hasta, c, k, ym, dy] en la hora de la película. c = centro (un número o una función de la hora) de la ventana
   vertical dentro del plano 16:9 (unidades de pantalla, + a la derecha); k = acercarse (> 1) o alejarse (< 1), también una función de la hora si
   hace falta; ym = la altura que se queda quieta al cambiar k (500 = el borde de abajo); dy = bajar la imagen, para que la cabeza quede por
   debajo del bocadillo. */
const ENCUADRE_SKS = (() => { const R = SKRUI, E = SKEST, S = SKTRE, P = SKPEL;
  return [
    /* las ruinas: la máscara entera, por encima del gancho; SKI, que gira; la mariposa en la punta de la espada; la foto; y los dos que discuten */
    [R.peligro - .1, R.desenvaina - .05, -119, .66, -500, 15], [R.desenvaina - .05, R.mariposa - .25, -30, .72, -100], [R.mariposa - .25, R.enlafoto - .08, 120, .67, 420],
    [R.enlafoto - .08, R.foto - .05, -15, .74, 0], [R.esunpato - .08, R.maximo - .08, 150, .8, 350, 10], [R.maximo - .08, R.miedo - .1, 10, .74, 0], [R.miedo - .1, R.respeto - .08, -250, .88, 300], [R.respeto - .08, R.cartel, -20, .74, 0],
    /* el estanque: SKI y el pato, juntos en cuanto se puede; la máscara y el pato, de cerca y enteros */
    [E.pato - .05, E.maximo - .1, ft => lerp(75, -5, sm(clamp((ft - E.pato) / .8))), .76, 260], [E.maximo - .1, E.sombrero - .1, -110, .9, -500, -60], [E.sombrero - .1, E.poreso - .1, -30, .8, 250],
    [E.poreso - .1, E.lagos - .55, -30, .85, 200], [E.lagos - .55, E.quelagos - .1, 10, .9, 200], [E.quelagos - .1, E.ramiro - .1, 190, .63, 50],
    /* la fuente: los dos siempre que haya golpe; SKI, solo, mientras hace equilibrios y lo celebra; el pato, que lo mira */
    [S.estocada - .3, S.alto - .05, 5, .58, 350], [S.alto - .05, S.alto + .4, -60, .7, 350], [S.alto + .4, S.pisa - .08, 25, .7, 400], [S.pisa - .08, S.tira - .05, 45, .56, 400], [S.tira - .05, S.sueltaD - .22, -5, .72, 400],
    [S.sueltaD - .22, S.sueltaD + .06, 45, .6, 400], [S.sueltaD + .06, S.logra - .02, 50, .75, 450], [S.logra - .02, S.logra + .85, 60, .8, 300], [S.logra + .85, S.patada - .3, 15, .82, 300],
    [S.patada - .3, S.patada + .6, -20, .62, 420], [S.patada + .6, S.chof + .75, 60, .72, 450], [S.chof + .75, S.dos, -170, .6, 300],
    /* la pelea: rodeados; el pato; SKI; los dos; y el molino con sitio a los lados para ver volar a los de papel */
    [P.rodean, P.pelear - .15, 40, .63, 250], [P.pelear - .15, P.cobroporello - .1, 40, .9, 300], [P.cobroporello - .1, P.eso - .05, -20, .8, 500, 20], [P.eso - .05, P.molinoA, 40, .65, 250], [P.molinoA, P.molino, -50, .75, 330], [P.molino, P.mareo + .1, 0, .5, 250],
  ]; })();
/* los rótulos de golpe (¡PAF!, ¡CHOF!, ¡ÑEEEC!) miden por el alto del cuadro: en vertical se salían y tapaban a SKI */
{ const onoV = treOnoSK; treOnoSK = (s_, t, t0, x, h, z, o = {}) => onoV(s_, t, t0, x, vertOn() ? h * 1.15 : h, z, vertOn() ? { ...o, k: (o.k ?? 1) * .55 } : o); }
/* la foto en primer plano también mide por el alto: en vertical, por el ancho */
{ const fotoV = ruiFotoPantallaCR; ruiFotoPantallaCR = (t, x, y, h, rot = 0) => fotoV(t, x, y, vertOn() ? W * .98 : h, rot); }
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

/* EL GANCHO: el rótulo sobre el plano, puesto desde el cuadro 0 (es lo que se ve al pasar el dedo). Dice de quién es la voz de piedra y pone
   la regla que el resto del short comprueba; se va cuando SKI desenvaina */
const GANCHO_SKS = 2.9;
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .3)); if (a <= 0) return;
  const c1 = celdaSKS(['ESTA MÁSCARA'], W * .84, 16, 'hueso'), c2 = celdaSKS(['SE EQUIVOCA'], W * .88), c0 = Math.round(c2 * 1.25), h1 = 10 * c1, h2 = 10 * c2, h0 = 10 * c0, y0 = H * .7;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1, bot = y0 + h1 * .75 + h0 * 1.15 + h2 * 1.3, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.2, `rgba(6,6,12,${.74 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.74 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 2); ctx.restore(); T0();
  letraSKS('ESTA MÁSCARA', W / 2, y0, c1, 'hueso', { a }); letraSKS('NUNCA', W / 2, y0 + h1 * .75 + h0 * .5, c0, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' });
  letraSKS('SE EQUIVOCA', W / 2, y0 + h1 * .75 + h0 * 1.15 + h2 * .5, c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' }); }

/* EL SOMBRERO DE RAMIRO: el de su propio sprite (el mismo recorte que peleaSombreroTN de «Operación Tóner»), en px de dispositivo; (cx, y) = el
   centro del borde de abajo del ala */
function sombreroSKS(cx, y, cell, a = 1, rot = 0) { if (a <= 0) return; const src = elencoCanvas('ramiro', { spy: true, feet: true }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = a; ctx.translate(Math.round(cx), Math.round(y)); if (rot) ctx.rotate(rot); ctx.drawImage(src, 3, 2, 14, 5, -7 * cell, -5 * cell, 14 * cell, 5 * cell); ctx.restore(); T0(); }

/* EL CARTEL: la losa del especial de fondo y pétalos del clavel que caen, la máscara que se enciende (y el sombrero del pato, que le cae
   encima), el logo de la serie, el título en dos líneas y la llamada al episodio */
const SOMBRERO_SKS = 1.0;   // cuándo aterriza el sombrero en la máscara (segundos de cartel)
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  const L = utiLosaCR(), s = Math.max(W / L.width, H / L.height) * 1.12; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = .6; ctx.drawImage(L, (W - L.width * s) / 2, (H - L.height * s) / 2, L.width * s, L.height * s); ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* los pétalos del clavel de Almagre: cuadrados rojos que caen despacio, meciéndose */
  for (let i = 0; i < 34; i++) { const P = 6 + hsh(i, 1) * 6, ph = (t / P + hsh(i, 2)) % 1, y = -H * .05 + ph * H * 1.1, x = hsh(i, 3) * W + Math.sin(t * 1.3 + i * 2.3) * 34 * k, r = Math.max(2, Math.round((4 + hsh(i, 4) * 5) * k)), vu = Math.abs(Math.sin(t * 2 + i)), al = .5 * Math.sin(ph * PI);
    ctx.fillStyle = i % 3 ? `rgba(196,44,54,${al})` : `rgba(236,96,92,${al})`; ctx.fillRect(Math.round(x), Math.round(y), Math.max(2, Math.round(r * (.6 + 1.4 * vu))), r); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .4)), u2 = sm(clamp((a - .3) / .5)), u3 = sm(clamp((a - 1.2) / .4)), u4 = sm(clamp((a - 1.9) / .4));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(170,166,176)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .055); ctx.restore(); T0();
  /* la máscara, que se enciende, y el sombrero que le cae */
  const cm = Math.max(4, Math.round(15 * k)), my = H * .2;
  if (u1 > 0) { cabMascaraSK(W / 2, my, cm, .7 + .3 * u2, (.55 + .45 * Math.sin(a * 2.4 + 1) ** 2) * u2, 'neutro', { a: u1 });
    lightsBegin(); T0(); LGF(0, (my - H / 2) / U, H * .28 / U, '255,160,60', .22 * u2); lightsComp(1);
    const ca = clamp((a - SOMBRERO_SKS + .45) / .45), re = a > SOMBRERO_SKS ? Math.exp(-(a - SOMBRERO_SKS) * 9) * Math.sin((a - SOMBRERO_SKS) * 26) : 0;
    sombreroSKS(W / 2, my - 4 * cm - (1 - ca * ca) * H * .22 - Math.abs(re) * cm * 1.4, cm, clamp(ca * 4), (1 - ca) * -.5 + re * .08 + .05 * ca); }
  const cl = Math.floor(W * .8 / cabLogoPintaSK().ent.width); logoSKS(W / 2, H * .425, cl, { a: u2 });
  letraSKS('CON RAMIRO LAGOS', W / 2, H * .548, celdaSKS(['CON RAMIRO LAGOS'], W * .62, 9, 'hueso'), 'hueso', { a: u3 });
  const L1 = ['EL HOMBRE DE LA', 'ESPADA BARATA'], ct = celdaSKS(L1, W * .84, 12, 'tallado'); L1.forEach((s_, i) => letraSKS(s_, W / 2, H * .59 + i * ct * 11.5, ct, 'luz', { a: u3, brillo: 'rgba(255,140,40,.8)' }));
  rotuloSKS('EPISODIO COMPLETO', W / 2, H * .755, 104 * k, 'rgb(122,240,208)', { a: u4 });
  rotuloSKS('EN EL CANAL', W / 2, H * .755 + 100 * k, 104 * k, 'rgb(122,240,208)', { a: u4 });
  fadeTo('#000', 1 - segSKS(a, 0, .25)); }
/* un texto grande con borde (px de dispositivo), centrado en cx; devuelve el ancho (Bebas Neue: la llamada de los shorts) */
function rotuloSKS(txt, cx, cy, px, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.font = `${o.peso ?? 400} ${px}px ${o.fuente || '"Bebas Neue", sans-serif'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(txt, cx + px * .05, cy + px * .07);
  ctx.lineWidth = o.borde ?? px * .14; ctx.strokeStyle = 'rgb(8,8,14)'; ctx.strokeText(txt, cx, cy); ctx.fillStyle = col; ctx.fillText(txt, cx, cy); const w = ctx.measureText(txt).width; ctx.restore(); T0(); return w; }

/* el short entero: el tramo de la película a su hora (o el cartel) y un pestañeo a negro en los cortes */
function drawSKS(t) { const T = tramoSKS(t); if (!T) { POS = {}; cartelSKS(t); return; }
  const ft = t - T.s0 + T.a; T_TP = ft; T.fn(ft);
  const i = TRAMOS_SKS.indexOf(T); fadeTo('#000', Math.max(i ? 1 - segSKS(t, T.s0, T.s0 + .16) : 0, segSKS(t, T.s1 - .14, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short, y la música del cartel. LAS VOCES: la
   música del especial (mcVocesCR) mira FILM.bleeps a la hora de la película y calla las letras del «...Cuac.», que hace sonar ella. Por eso FILM.bleeps son los de la película, y aquí se pasan al short, ya marcados, los que caen en sus líneas. */
function eventsSKS() { const E = [], P = filmEventsSK();
  for (const T of TRAMOS_SKS) { for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
    for (const b of FILM.bleeps) if (!b.mute && b.t >= T.a && b.t < T.b) { const n = { ...b, t: b.t - T.a + T.s0 + (b.t < SKRUI.peligroE ? ESPERA_SKS - SKRUI.peligro + TRAMOS_SKS[0].a : 0) }; E.push([n.t, a => bleep(a, n)]); } }
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); at(c0 + SOMBRERO_SKS, a => thump(a, .5, 90)); sonCreditosSK(E, at, c0 + .35, .952, 4); return E; }
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la de MEZCLA_CR.post de su escena × la suya), que cambia en el
   corte, con su pestañeo a negro. Se mide con pruebas/audio.js. */
const NIVEL_SKS = [.92, .89, 1.18, .955, .955];   // los cuatro tramos y el cartel
/* los golpes de la fuente son los picos de todo el short (la fuente va subida, que es casi todo silencio): cada uno lleva un respiro de un
   cuarto de segundo, [hora de la película, ganancia], para no pasar de −1 dBTP */
const GOLPES_SKS = [[SKTRE.estocada + .42, .8], [SKTRE.barre + .36, .76], [SKTRE.alto + .6, .8], [SKTRE.pisa, .82], [SKTRE.patada + .3, .76], [SKTRE.chof, .66]];
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = T ? NIVEL_SKS[TRAMOS_SKS.indexOf(T)] ?? 1 : (NIVEL_SKS[TRAMOS_SKS.length] ?? 1), ft = horaSKS(t);
  const gv = T ? (GOLPES_SKS.find(([h]) => ft > h - .16 && ft < h + .1) || [0, 1])[1] : 1;
  M.post.gain.setTargetAtTime((MEZCLA_CR.post[sonEscenaSK(horaSKS(t))] ?? 1) * g * gv, n, gv < 1 ? .03 : .05); }

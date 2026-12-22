/* =====================================================================
   SKI · CAPÍTULO 7 · EL SHORT VERTICAL (9:16) · «¿Qué le dirías a tu exjefe?»
   Tres tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. El discurso: SKI desenvaina delante del capitán que lo dejó tirado (el gancho, con su rótulo desde el cuadro 0). «Llevo seis mundos
        pensando lo que te iba a decir cuando...» · Brann abre el cuaderno: «SKI. Tres pagas y una disculpa. Consta.» · le da la bolsa ·
        «...Me has estropeado el discurso.» · «¿Era largo?» · «Tenía tres partes.» · «¿Y la disculpa?» · «Este trimestre no hay partida para
        disculpas.»;
     2. La Compañía: los trasgos salen de la oscuridad. «¡Es SKI!» «¡Está vivo!» «¡Me debes una ronda!» y se le echan encima;
     3. La vacante: «Me falta un hombre en la rueda. El último que tuve se me quedó en una loma.» · «...Era yo.» · «Por eso sé que el puesto
        está libre.»
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal»). Nada de lo de después: ni la fragua, ni lo que
   pasa en la rueda, ni las cuentas, ni el tarro, ni la caída.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js); donde no acierta, ENCUADRE_SKS lo pone a mano.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKTPD', 'scenePagasSK', 'Tres pagas y una disculpa'], ['SKENC', 'sceneEncargoSK', 'El encargo'], ['SKGUA', 'sceneGuardiaSK', 'La guardia'],
  ['SKRUE', 'sceneRuedaSK', 'Que nadie la toque'], ['SKCUE', 'sceneContabilidadSK', 'Contabilidad'], ['SKTAR', 'sceneTarroSK', 'El tarro de vuelta'],
  ['SKCAI', 'sceneCaidaSK', 'La caída'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKINT, SKTPD, SKENC, SKGUA, SKRUE, SKCUE, SKTAR, SKCAI, SKFIN };
const SEQ_SK = ESCENAS_SK.map(([q, fn]) => [Q_SK[q].A, globalThis[fn]]);
function drawSeqSK(t) { let i = 0; while (i < SEQ_SK.length - 1 && t >= SEQ_SK[i + 1][0]) i++; SEQ_SK[i][1](t); }
DLG.sort((a, b) => a.t - b.t);   /* DLG2 y LABELS están vacías en este capítulo */
const kSKS = () => W / 1080;
const CARTEL_SKS = 5.2;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (ver pagTpdPlanosSK y pagEncPlanosSK) */
const TRAMOS_SKS = (() => { const S = SKTPD, R = SKENC;
  const L = [[S.desenvaina - .04, S.ojos - .03, scenePagasSK, 'El discurso'],       // plano «des» (SKI desenvaina) → «...no hay partida para disculpas.»
    [S.esski - .39, S.ogro - .28, scenePagasSK, 'La Compañía'],                        // plano «salen» → se le echan encima (antes de que el ogro lo levante)
    [R.cierra + 1.31, R.custodiar - .13, sceneEncargoSK, 'La vacante']];               // plano «dosE» → «Por eso sé que el puesto está libre.»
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

/* EL ENCUADRE A MANO: [desde, hasta, c, k, ym, dy] en la hora de la película. c = centro (un número o una función de la hora) de la ventana vertical dentro del plano 16:9
   (unidades de pantalla, + a la derecha); k = acercarse (> 1) o alejarse (< 1); ym = la altura que se queda quieta al cambiar k (500 = el borde de
   abajo); dy = bajar la imagen (unidades de pantalla): los bocadillos van arriba y la cabeza de quien habla tiene que quedar por debajo. */
const ENCUADRE_SKS = (() => { const S = SKTPD, R = SKENC, E = .1;
  return [/* SKI desenvaina y Brann, de espaldas, entero: «Brann Hollvard.» */ [S.desenvaina - .05, S.gira, 74, .52, 0, 40],
    /* Brann se acerca hasta la punta de la espada, mientras habla SKI (los dos juntos, sin Brusca) */ [S.discurso - E, S.discurso + 3.8, -12, 1, 200, 60],
    /* SKI de cerca con la espada en alto, el resto del discurso */ [S.discurso + 3.8, S.cuaderno - .05, 30, .84, 420, 40],
    /* la bolsa, de mano a mano: los dos enteros */ [S.saca - .3, S.pesa - .05, 35, .8, 420, 50],
    /* la pesa */ [S.pesa - .05, S.estropeado - E, -110, .86, 420, 20],
    [S.estropeado - E, S.largo - E, -10, .84, 420, 40], [S.partes - E, S.partida - E, -10, .84, 420, 40],
    /* los trasgos salen a la luz (hacia la izquierda) */ [S.esski - .4, S.encima, ft => lerp(-190, -60, sm(clamp((ft - S.esski) / 2.6))), 1.3, 0, 110],
    /* se le echan encima: Brann, SKI y el ogro */ [S.encima, S.ogro - .25, -20, 1.2, 300, 125],
    /* la vacante: SKI, Pliego y Brann en el mismo cuadro */ [R.cierra + 1.3, R.loma + 2.4, 8, .6, 300, 60],
    /* «Por eso sé que el puesto está libre.» */ [R.libre - E, R.custodiar - E, 0, 1.2, 350, 20]]; })();
{ const camSetV = camSet; camSet = function (o) { const ft = T_TP, F = ENCUADRE_SKS.find(([a, b]) => ft >= a && ft < b);
    if (!F || !vertOn() || MINI_MSK) return camSetV(o);
    camSetH(o); if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom]; VERT.ci++;
    const [, , c0, k = 1, ym = 0, dy = 0] = F, hw = SW / 2, HW = 1000 * 16 / 9 / 2, L = Math.max(0, HW - hw / k), c = clamp(typeof c0 === 'function' ? c0(ft) : c0, -L, L);
    VERT.tx0 = CAM.tx; VERT.ty0 = CAM.ty; VERT.k = k;
    if (k !== 1) CAM.zoom *= k; CAM.ty = VERT.ty0 * k + ym * (1 - k) + dy;
    VERT.TY = CAM.ty; CAM.tx = -(c - VERT.tx0) * k; VERT.T = CAM.tx; }; }
/* LA PÁGINA DEL CUADERNO: pensada para el 16:9, en vertical se salía por los lados. Se pinta más pequeña (que quepa a lo ancho) y un poco girada */
{ const insertoV = ciaInsertoSK; ciaInsertoSK = function (t, que, o = {}) { return insertoV(t, que, vertOn() && !MINI_MSK ? { ...o, esc: .9 * W / (H * .96), y: .52, rot: -.02 } : o); }; }

/* LOS PRIMEROS PLANOS DIBUJADOS APARTE (dt7SK: ../src/55_detalle.js y 57_detalle2.js) no usan la cámara: son una rejilla de 160 × 90 que en vertical se
   recortaba por el centro (a Brann le faltaban los cuernos, y el bocadillo caía encima del casco o de la frente). Aquí se vuelven a dibujar en una rejilla ALTA
   de ALTO_SKS.w × ALTO_SKS.h: el mismo dibujo, con el fondo prolongado por arriba (sitio para el bocadillo) y por abajo; se ve la cabeza entera.
   dy = las filas de más por encima. Las miniaturas (16:9) usan el lienzo de siempre. */
const ALTO_SKS = { w: 112, h: 199, dy: 84, c: null, g: null, on: false };
{ const lienzoV = dt7LienzoSK, fondoV = dt7FondoSK;
  dt7FondoSK = function (p, t, f) { if (!ALTO_SKS.on || f !== 'puerta') return fondoV(p, t, f); const { R } = p, y0 = -ALTO_SKS.dy, y1 = ALTO_SKS.h - ALTO_SKS.dy;
    dt7FranjasSK((c, x, y, w, h) => R(c, x, y + y0, w, h), [[16, 12, 24], [30, 20, 36], [58, 30, 40], [110, 48, 38], [176, 80, 40], [120, 48, 30]], 0, y1 - y0);   /* desde la fila 0: su trama no admite filas negativas */
    R('rgb(44,22,20)', 92, 6, 66, 46); R('rgb(176,108,40)', 94, 8, 62, 42); R('rgb(212,142,58)', 94, 8, 62, 2); for (let i = 1; i < 6; i++) R('rgb(132,76,30)', 94 + i * 10, 10, 1, 40); for (let i = 1; i < 5; i++) R('rgb(132,76,30)', 94, 8 + i * 8, 62, 1);
    for (let i = 0; i < 26; i++) R(i % 2 ? 'rgb(255,190,90)' : 'rgb(240,140,60)', hsh(i, 43) * 160, 58 + hsh(i, 44) * 50, 2, 1); dt7AscuasSK(R, t, 34, 0, 160, y0, y1, 45); };
  dt7LienzoSK = function (n, t, st = {}) { if (!vertOn() || MINI_MSK) return lienzoV(n, t, st); const Q = ALTO_SKS;
    if (!Q.c) { Q.c = mk(Q.w, Q.h); Q.g = Q.c.getContext('2d', { willReadFrequently: true }); Q.g.imageSmoothingEnabled = false; }
    const g = Q.g, ox = Math.round(Q.w / 2 - (n === 'skiCara' ? st.x ?? 78 : n === 'brannCara' ? st.x ?? 80 : n === 'bolsa' ? 76 : 80)); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, Q.w, Q.h);
    Q.on = true; g.setTransform(1, 0, 0, 1, ox, Q.dy); try { DT7_FN_SK[n](dt7PluSK(g), t, st); } finally { Q.on = false; g.setTransform(1, 0, 0, 1, 0, 0); }
    if (n === 'skiCara') g.drawImage(Q.c, 0, Q.dy + 88, Q.w, 1, 0, Q.dy + 89, Q.w, Q.h - Q.dy - 89);   /* la capa sigue hasta abajo */
    return Q.c; };
  const planoV = dt7SK; dt7SK = function (n, t, st = {}) { return planoV(n, t, n === 'bolsa' && vertOn() && !MINI_MSK ? { ...st, zoom: 1.3, sy: -16 } : st); }; }   /* la bolsa, más cerca */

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
const GANCHO_SKS = 3.0;
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .35)); if (a <= 0) return;
  const c1 = celdaSKS(['¿QUÉ LE DIRÍAS'], W * .88, 16, 'hueso'), c2 = celdaSKS(['A TU EXJEFE?'], W * .92, 16), y0 = H * .78, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = y0 - h1 * 1.4, bot = y0 + h1 * .6 + h2 * 1.6, g = ctx.createLinearGradient(0, top - h1, 0, bot + h1 * .5);
  g.addColorStop(0, 'rgba(6,6,12,0)'); g.addColorStop(.25, `rgba(6,6,12,${.66 * a})`); g.addColorStop(.85, `rgba(6,6,12,${.66 * a})`); g.addColorStop(1, 'rgba(6,6,12,0)');
  ctx.fillStyle = g; ctx.fillRect(0, top - h1, W, bot - top + h1 * 1.5); ctx.restore(); T0();
  letraSKS('¿QUÉ LE DIRÍAS', W / 2, y0 - h1 * .55, c1, 'hueso', { a }); letraSKS('A TU EXJEFE?', W / 2, y0 + h1 * .55 + h2 * .5, c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' }); }

/* EL CARTEL: la losa de fondo al rojo, ascuas que suben, la máscara que se enciende, el logo de la serie, el capítulo y la llamada al episodio */
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  const L = caiLosaPintaSK(), s = Math.max(W / L.width, H / L.height); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = .55; ctx.drawImage(L, (W - L.width * s) / 2, (H - L.height * s) / 2, L.width * s, L.height * s); ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  /* la Fragua: el resplandor de la lava desde abajo y ascuas que suben, meciéndose */
  const gl = ctx.createLinearGradient(0, H, 0, H * .35); gl.addColorStop(0, `rgba(255,96,24,${.42 + .05 * Math.sin(t * 1.7)})`); gl.addColorStop(.5, 'rgba(190,50,16,.16)'); gl.addColorStop(1, 'rgba(120,30,10,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) { const P = 4 + hsh(i, 1) * 6, ph = (t / P + hsh(i, 2)) % 1, y = H * 1.04 - ph * H * (.6 + .55 * hsh(i, 6)), x = hsh(i, 3) * W + Math.sin(t * 1.3 + i * 2.3) * 22 * k, r = Math.max(2, Math.round((3 + hsh(i, 4) * 6) * k)), al = (.35 + .6 * hsh(i, 5)) * Math.sin(ph * PI);
    ctx.fillStyle = `rgba(255,${Math.round(190 - 110 * ph)},${Math.round(90 - 60 * ph)},${al})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); ctx.fillStyle = `rgba(255,110,30,${al * .25})`; ctx.fillRect(Math.round(x) - r, Math.round(y) - r, r * 3, r * 3); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .4) / .6)), u3 = sm(clamp((a - 1.2) / .5)), u4 = sm(clamp((a - 1.9) / .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(170,166,176)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .07); ctx.restore(); T0();
  /* la máscara, que se enciende */
  if (u1 > 0) { cabMascaraSK(W / 2, H * .19, Math.max(4, Math.round(15 * k)), .7 + .3 * u2, (.55 + .45 * Math.sin(a * 2.4 + 1) ** 2) * u2, 'neutro', { a: u1 });
    lightsBegin(); T0(); LGF(0, (H * .19 - H / 2) / U, H * .28 / U, '255,160,60', .22 * u2); lightsComp(1); }
  const cl = Math.floor(W * .8 / cabLogoPintaSK().ent.width); logoSKS(W / 2, H * .42, cl, { a: u2 });
  const ct = celdaSKS(['7 · LA COMPAÑÍA GRIS'], W * .86, 9, 'tallado'); letraSKS('7 · LA COMPAÑÍA GRIS', W / 2, H * .565, ct, 'luz', { a: u3, brillo: 'rgba(255,140,40,.8)' });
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
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); sonCreditosSK(E, at, c0 + .35, SON_SK.SKFIN.creditos.compas, 4); return E; }
/* EL NIVEL POR TRAMO: cada tramo lleva una ganancia detrás del compresor (la de MEZCLA7_SK.post de su escena × la suya), que cambia en el
   corte, con su pestañeo a negro. Se mide con pruebas/audio.js. */
const NIVEL_SKS = [.945, .66, 1.02, .955];   // los tres tramos y el cartel (sin esto: −13,5, −10,4, −14,2 y −13,6 LUFS)
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = T ? NIVEL_SKS[TRAMOS_SKS.indexOf(T)] ?? 1 : (NIVEL_SKS[TRAMOS_SKS.length] ?? 1);
  M.post.gain.setTargetAtTime((MEZCLA7_SK.post[sonEscenaSK(horaSKS(t))] ?? 1) * g, n, .05); }

/* =====================================================================
   SKI · CAPÍTULO 12 ½ · EL SHORT VERTICAL (9:16) · «Todo es de papel. Él también»
   Cuatro trozos de la película con sus diálogos y su sonido exactos, cortados en sus cortes de plano:
     1. De papel: «¡Visita! Pise flojito, que se marca.» · «¿Es todo de papel?» · «Todo. Usted también.» · «¿Yo? Qué va.» · se gira y es un canto · «¿Decía?» ·
        el reflejo · «Tengo una goma.» · «Te queda bien.» (el gancho, con su rótulo desde el cuadro 0);
     2. La tía Factura: «¿Este lado arriba?» · «¡Es del papel! ¡Miradle el cartón!» · «Señora, yo soy de madera.» · «¿Y la madera qué es?»;
     3. El abuelo: «Tú eres igualito que tu» · «¿Que mi qué? ¿Que mi QUÉ?» (corte seco: es la misma escena);
     4. El dragón: «¿Eg uté e quien tiga?» · «¿Qué?» · «¡De ga gengüeta!» · tira · «...Ay. Gracias.».
   Y el cartel (la máscara, el logo de la serie, el título y «episodio completo en el canal»). Ni la nube, ni las cuentas de Grímr, ni nada posterior al 5:19.
   Los encuadres en vertical están en carton/90_encuadre.js.   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película, igual que en ../../src/99_pelicula.js (lo lee sonEscenaSK, para saber qué escena suena) */
const cartonSK = t => CARTON.pinta(t);
const ESCENAS_SK = [
  ['SKINT', 'sceneIntroSK', 'Intro'], ['SKMIT', 'sceneMitadSK', 'La mitad'], ['SKRET', 'cartonSK', 'Retiro lo dicho'], ['SKFAM', 'cartonSK', 'La familia'], ['SKPAL', 'cartonSK', 'De palabra'], ['SKTEC', 'cartonSK', 'De techo'],
  ['SKMAR', 'cartonSK', 'El mar'], ['SKCAS', 'cartonSK', 'El castillo'], ['SKBCO', 'cartonSK', 'En blanco'], ['SKPA1', 'cartonSK', 'Paso uno'], ['SKSOL', 'cartonSK', 'Al sol'], ['SKPA7', 'cartonSK', 'Paso siete'],
  ['SKCAE', 'sceneCaeSK', 'Si se me cae'], ['SKTAR', 'sceneTarjetaSK', 'Igual']];
const Q_SK = { SKINT, SKMIT, SKRET, SKFAM, SKPAL, SKTEC, SKMAR, SKCAS, SKBCO, SKPA1, SKSOL, SKPA7, SKCAE, SKTAR };
DLG.sort((a, b) => a.t - b.t);
const kSKS = () => W / 1080;
const CARTEL_SKS = 5.4;
/* los tramos: [desde, hasta] en la hora de la película; seco: entra por corte, sin pestañeo */
const TRAMOS_SKS = (() => { const R = SKRET, F = SKFAM, C = SKCAS;
  const L = [[R.visita - .08, R.goma - .05, 'De papel'], [F.arriba - .3, F.abretapa - .16, 'La tía Factura'], [F.igualito - .11, F.dedicas - .15, 'El abuelo', true], [C.dragon + 1.72, C.tira2 - .19, 'El dragón']];
  let s = 0; return L.map(([a, b, nombre, seco]) => { const T_ = { a, b, nombre, seco, s0: s, s1: s + (b - a) }; s = T_.s1; return T_; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short. En el cartel, un rato del pueblo en el que nadie habla (el ambiente sigue; los créditos de la película están en silencio) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : Math.min(SKRET.retiro - .3, SKRET.clac + 1.2 + (t - (DUR_SKS - CARTEL_SKS))); };
/* (en vertical, «ABUELO PERGAMINO» no cabe entre los dos rollos)
   el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short (tr: su tramo; 99_film.js les recorta el final) */
const DLG_SKS = [].concat(...TRAMOS_SKS.map((T, tr) => DLG.filter(d => d.t >= T.a - .02 && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, ...(d.who === 'pergamino' ? { nombre: 'EL ABUELO' } : null), t: Math.round(Math.max(.4, d.t - T.a + T.s0) * 100) / 100, tr }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* «½» no está en la letra de la cabecera (el cartón lleva el suyo): el mismo dibujo, en sus siete filas */
CAB_LETRAS_SK['½'] = '.#.....#.../##....#..../.#...#...../.#..#..###./...#.....#./..#.....#../.#.....####';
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
const GANCHO_SKS = 1.62;   // hasta que habla Doña Doblez, que sale en el mismo sitio
function ganchoSKS(t) { const a = 1 - sm(clamp((t - GANCHO_SKS) / .22)); if (a <= 0) return;
  const c1 = celdaSKS(['TODO ES DE PAPEL.'], W * .9, 16, 'hueso'), c2 = celdaSKS(['ÉL TAMBIÉN.'], W * .78), y0 = H * .075, h1 = 10 * c1, h2 = 10 * c2;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const bot = y0 + h1 * 1.1 + h2 * 1.1, g = ctx.createLinearGradient(0, 0, 0, bot + h1);
  g.addColorStop(0, `rgba(10,6,8,${.72 * a})`); g.addColorStop(.7, `rgba(10,6,8,${.66 * a})`); g.addColorStop(1, 'rgba(10,6,8,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, bot + h1); ctx.restore(); T0();
  letraSKS('TODO ES DE PAPEL.', W / 2, y0, c1, 'hueso', { a });
  letraSKS('ÉL TAMBIÉN.', W / 2, y0 + h1 * 1.1 + h2 * .5, c2, 'ambar', { a, brillo: 'rgba(255,140,40,.75)' }); }
function bocadillosSKS(t) { bocDraw(DLG_SKS, t, { anchor: d => POS[d.who] ?? 0 }); }

/* EL CARTEL: el pueblo de papel de noche, con papelillos que caen girando; la máscara que se enciende, el logo de la serie, el capítulo y la llamada al episodio.
   El fondo es un cuadro de la película visto desde otro sitio, pintado una vez por tamaño */
const CAP_SKS = '12 ½ · PAPEL MOJADO';
let PUEBLO_SKS = null;
function puebloSKS() { if (PUEBLO_SKS && PUEBLO_SKS.width === W && PUEBLO_SKS.height === H) return PUEBLO_SKS; const pos = POS; POS = {}; CARTON.mira(() => ({ ojo: [0, 230, -1020], mira: [0, 205, 200], fov: 26 })); try { CARTON.pinta(SKRET.retiro - .5); } finally { CARTON.mira(null); }
  PUEBLO_SKS = mk(W, H); PUEBLO_SKS.getContext('2d').drawImage(cv, 0, 0); POS = pos; return PUEBLO_SKS; }
const PAPELILLOS_SKS = [[232, 92, 78], [255, 214, 120], [120, 214, 190], [168, 132, 226], [255, 246, 230]];
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(), F = puebloSKS(); fill('#0a0608');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(F, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(92,70,128)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(14,8,20,.5)'; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.7)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) { const P = 6 + hsh(i, 1) * 6, ph = (t / P + hsh(i, 2)) % 1, y = -H * .04 + ph * H * 1.08, x = hsh(i, 3) * W + Math.sin(t * .9 + i * 2.3) * 40 * k, r = (7 + hsh(i, 4) * 8) * k, g = Math.abs(Math.cos(t * (1.6 + hsh(i, 6)) + i)), c = PAPELILLOS_SKS[i % 5], p = Math.max(1, Math.round(3 * k)), q = z => Math.round(z / p) * p;
    ctx.globalAlpha = .75 * Math.sin(ph * PI) ** .5; ctx.fillStyle = `rgb(${c.map(z => Math.round(z * (.62 + .3 * g))).join()})`; ctx.fillRect(q(x - r), q(y - r * g), q(2 * r), Math.max(p, q(2 * r * g))); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .4) / .6)), u3 = sm(clamp((a - 1.2) / .5)), u4 = sm(clamp((a - 1.9) / .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(200,190,190)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .07); ctx.restore(); T0();
  if (u1 > 0) cabMascaraSK(W / 2, H * .19, Math.max(4, Math.round(15 * k)), .7 + .3 * u2, (.55 + .45 * Math.sin(a * 2.4 + 1) ** 2) * u2, 'neutro', { a: u1 });
  const cl = Math.floor(W * .8 / cabLogoPintaSK().ent.width); logoSKS(W / 2, H * .42, cl, { a: u2 });
  const ct = celdaSKS([CAP_SKS], W * .9, 9, 'tallado'); letraSKS(CAP_SKS, W / 2, H * .565, ct, 'luz', { a: u3, brillo: 'rgba(255,140,40,.8)' });
  rotuloSKS('EPISODIO COMPLETO', W / 2, H * .72, 104 * k, 'rgb(122,240,208)', { a: u4 });
  rotuloSKS('EN EL CANAL', W / 2, H * .72 + 100 * k, 104 * k, 'rgb(122,240,208)', { a: u4 });
  fadeTo('#000', 1 - segSKS(a, 0, .3)); }
/* un texto grande con borde (px de dispositivo), centrado en cx; devuelve el ancho (Bebas Neue: la llamada de los shorts) */
function rotuloSKS(txt, cx, cy, px, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.font = `${o.peso ?? 400} ${px}px ${o.fuente || '"Bebas Neue", sans-serif'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(txt, cx + px * .05, cy + px * .07);
  ctx.lineWidth = o.borde ?? px * .14; ctx.strokeStyle = 'rgb(8,8,14)'; ctx.strokeText(txt, cx, cy); ctx.fillStyle = col; ctx.fillText(txt, cx, cy); const w = ctx.measureText(txt).width; ctx.restore(); T0(); return w; }


/* el short entero: el tramo de la película a su hora (o el cartel), y un pestañeo a negro en los cortes que cambian de sitio */
function drawSKS(t) { const T = tramoSKS(t); if (!T) { POS = {}; cartelSKS(t); return; }
  T_TP = t - T.s0 + T.a; CARTON.pinta(T_TP); T0();
  const i = TRAMOS_SKS.indexOf(T), sig = TRAMOS_SKS[i + 1]; fadeTo('#000', Math.max(i && !T.seco ? 1 - segSKS(t, T.s0, T.s0 + .22) : 0, sig && sig.seco ? 0 : segSKS(t, T.s1 - .18, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y la música del cartel */
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  const c0 = DUR_SKS - CARTEL_SKS; E.push([c0 + .05, a => sonGrimrSK(a, .45, 2.2)]);
  /* el vals del capítulo: su última media vuelta, con la banda entera, y se acaba */
  m13TocaSK(E, { t0: c0 + .25, q: .3, forma: [['A', 4, 4]], v: 1, bus: 'pueblo', capas: b => ({ mel: ['caja', 'acordeon'], melV: 1, segunda: 'organillo', segV: .4, um: 'tuba', umV: .9, pa: 'acordeon', paV: .6, carton: .6 }) });
  return E; }
/* LOS DOS OÍDOS IGUALES (como en el short del 12): la película lleva el lado izquierdo ensordecido; en un short suelto parecería un fallo del móvil */
MEZCLA13_SK.sordo.db = 0; MEZCLA13_SK.sordo.nivel = 1;
/* EL NIVEL POR TRAMO: una ganancia detrás del compresor (la de MEZCLA13_SK.nivel() a esa hora × la suya). Se mide con pruebas/audio.js */
const NIVEL_SKS = [.86, .91, .8, .99, .84];   // los cuatro tramos y el cartel
function nivelSKS(t, n) { const M = MUS_SK; if (!M.post) return; const T = tramoSKS(t), g = NIVEL_SKS[T ? TRAMOS_SKS.indexOf(T) : TRAMOS_SKS.length] ?? 1, ft = horaSKS(t), L = MEZCLA13_SK.nivel(); let i = 0; while (i < L.length - 1 && ft >= L[i + 1][0]) i++;
  M.post.gain.setTargetAtTime(L[i][2] * g, n, .05); }

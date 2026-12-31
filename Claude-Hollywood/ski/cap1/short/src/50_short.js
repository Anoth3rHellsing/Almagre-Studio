/* =====================================================================
   SKI · CAPÍTULO 1 · EL SHORT VERTICAL (9:16) · «El peor mercenario de Hvítmark»
   Tres tramos de la película, uno detrás de otro, cortados en sus cortes de plano y con sus diálogos y su sonido exactos:
     1. Tierra de nadie: SKI tira de la espada clavada, «¡Esto es una técnica!», el tropiezo y «¡Se llama caída controlada!» (el gancho, con su rótulo desde el cuadro 0);
     2. Contabilidad: Brann saca el cuaderno. «¿Me estás haciendo un presupuesto?» · «Nada personal, SKI. Es contabilidad.» · «Que conste.»;
     3. Las ruinas: «Te estás muriendo.» · «Eso es un poco directo para una primera cita.» · «¿Cuánto cobras?» · «Se anota.» · «Es el único que hay.»
   Y el cartel (la máscara, el título y «episodio completo en el canal»). Nada de después de la máscara: ni el éter, ni el engaño, ni la sala de espera.
   El motor reencuadra cada plano en vertical por su cuenta (25_vertical.js): sigue a quien habla y corta donde corta la película.
   Sufijo de todo lo de aquí: SKS.
   ===================================================================== */
/* el montaje de la película (lo lee sonEscenaSK de ski/src/30_musica.js para saber qué escena suena): igual que en ../src/99_pelicula.js */
const ESCENAS_SK = [
  ['SKTRI', 'sceneTrincheraSK', 'Frío de abrir'], ['SKPAG', 'scenePagaSK', 'La paga'], ['SKNAD', 'sceneNadieSK', 'Tierra de nadie'],
  ['SKCON', 'sceneContabilidadSK', 'Contabilidad'], ['SKARR', 'sceneArrastreSK', 'Arrastrarse'], ['SKRUI', 'sceneRuinasSK', 'Las ruinas'],
  ['SKETE', 'sceneEterSK', 'El éter'], ['SKPIM', 'scenePimSK', 'El trasgo'], ['SKENG', 'sceneEnganoSK', 'El engaño'],
  ['SKSAL', 'sceneSalaSK', 'La sala de espera'], ['SKFIN', 'sceneFinSK', 'Se anota']];
const Q_SK = { SKTRI, SKPAG, SKNAD, SKCON, SKARR, SKRUI, SKETE, SKPIM, SKENG, SKSAL, SKFIN };
const kSKS = () => W / 1080;
const CARTEL_SKS = 5.2;
/* los tramos: [desde, hasta] en la hora de la película, cortados en cortes de plano (ver los guePlanoSK / ruiPlanoSK de cada escena) */
const TRAMOS_SKS = (() => { const N = SKNAD, C = SKCON, R = SKRUI;
  const L = [[N.tecnica - .2, N.caidaE - .2 + .3, sceneNadieSK, 'La técnica'],         // plano «tecnica» (SKI tira de la espada clavada) → hasta el plano «duelo»
    [C.mira + 1.75 + .45, C.apunta - .1, sceneContabilidadSK, 'El presupuesto'],        // Brann vuelve a mirar a SKI → hasta el inserto del cuaderno
    [R.muriendo - .2, R.mira, sceneRuinasSK, 'La máscara']];                             // «Te estás muriendo» → hasta que SKI se mira la pierna
  let s = 0; return L.map(([a, b, fn, nombre]) => { const T = { a, b, fn, nombre, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_SKS = TRAMOS_SKS[TRAMOS_SKS.length - 1].s1 + CARTEL_SKS;
const tramoSKS = t => t < 0 ? TRAMOS_SKS[0] : TRAMOS_SKS.find(T => t >= T.s0 && t < T.s1) || null;
const segSKS = (t, a, b) => clamp((t - a) / (b - a));
/* la hora de la película que corresponde a la del short (en el cartel, la de los créditos: su sala y su mezcla) */
const horaSKS = t => { const T = tramoSKS(t); return T ? t - T.s0 + T.a : SKFIN.creditos + 1 + (t - (DUR_SKS - CARTEL_SKS)); };
/* el guion del short: las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short */
const DLG_SKS = [].concat(...TRAMOS_SKS.map(T => DLG.filter(d => d.t >= T.a && d.t < T.b - .3).map(d => ({ ...d, face: { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 }))));
DLG_SKS.sort((a, b) => a.t - b.t);

/* EL ENCUADRE A MANO: en los primeros planos de SKI tirado en la nieve, el reencuadre automático se iba al grupo más grande (Brann y los
   trasgos) y dejaba a SKI cortado en el borde mientras hablaba. En esos planos la ventana vertical va al centro del plano 16:9, que es
   donde la película puso a SKI. [desde, hasta] en la hora de la película; dx corre la ventana (unidades de pantalla, + a la derecha). */
const CENTRO_SKS = (() => { const C = SKCON; return [[C.presupuesto - .15, C.presupuesto + 3.0, 0], [C.conste + 3.6, C.queconste - .2, 0]]; })();
{ const camSetV = camSet; camSet = function (o) { const ft = T_TP, F = CENTRO_SKS.find(([a, b]) => ft >= a && ft < b);
    if (!F || !vertOn() || MINI_MSK) return camSetV(o);
    camSetH(o); if (!VERT.cam0) VERT.cam0 = [CAM.x, CAM.z, CAM.zoom]; VERT.ci++;
    const hw = SW / 2, HW = 1000 * 16 / 9 / 2, L = Math.max(0, HW - hw), c = clamp(F[2], -L, L);
    VERT.tx0 = CAM.tx; VERT.ty0 = VERT.TY = CAM.ty; VERT.k = 1; CAM.tx = VERT.tx0 - c; VERT.T = CAM.tx; }; }
/* un texto grande con borde (px de dispositivo), centrado en cx; devuelve el ancho */
function rotuloSKS(txt, cx, cy, px, col, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.font = `${o.peso ?? 700} ${px}px ${o.fuente || '"Cinzel", serif'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.sombra !== false) { ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(txt, cx + px * .05, cy + px * .07); }
  ctx.lineWidth = o.borde ?? px * .16; ctx.strokeStyle = o.bordeCol || 'rgb(8,8,14)'; ctx.strokeText(txt, cx, cy);
  if (o.brillo) { ctx.shadowColor = o.brillo; ctx.shadowBlur = px * .35; } ctx.fillStyle = col; ctx.fillText(txt, cx, cy); const w = ctx.measureText(txt).width; ctx.restore(); T0(); return w; }
/* el tamaño de letra para que la línea más ancha quepa en ancho px */
function cabeSKS(lineas, px, ancho, fuente = '"Cinzel", serif', peso = 700) { ctx.save(); ctx.font = `${peso} ${px}px ${fuente}`; const w = Math.max(...lineas.map(s => ctx.measureText(s).width)); ctx.restore(); return w > ancho ? px * ancho / w : px; }

/* EL GANCHO: el rótulo sobre la nieve, puesto desde el cuadro 0 (es lo que se ve al pasar el dedo), y se va al llegar la primera frase */
function ganchoSKS(t) { const k = kSKS(), L = ['EL PEOR', 'MERCENARIO', 'DE HVÍTMARK'], px = cabeSKS(L, 128 * k, W * .88), a = 1 - sm(clamp((t - 3.0) / .35));
  if (a <= 0) return; const y0 = H * .7, dy = px * 1.08;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, y0 - dy * 1.6, 0, y0 + dy * 2.6); g.addColorStop(0, 'rgba(6,8,16,0)'); g.addColorStop(.3, `rgba(6,8,16,${.62 * a})`); g.addColorStop(.8, `rgba(6,8,16,${.62 * a})`); g.addColorStop(1, 'rgba(6,8,16,0)');
  ctx.fillStyle = g; ctx.fillRect(0, y0 - dy * 1.6, W, dy * 4.2); ctx.restore(); T0();
  L.forEach((s, i) => rotuloSKS(s, W / 2, y0 + (i - .5) * dy, px * (i === 1 ? 1 : .78), i === 1 ? 'rgb(255,190,92)' : 'rgb(240,236,228)', { a, brillo: i === 1 ? 'rgba(255,140,40,.7)' : null })); }

/* EL CARTEL: la losa de Grímr de fondo, la máscara que se enciende, el título tallado y la llamada al episodio */
function cartelSKS(t) { const a = t - (DUR_SKS - CARTEL_SKS), k = kSKS(); fill('#05060a');
  const L = ruiPiedraPintaSK(), s = Math.max(W / L.width, H / L.height); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = .55; ctx.drawImage(L, (W - L.width * s) / 2, (H - L.height * s) / 2, L.width * s, L.height * s); ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H * .42, H * .1, W / 2, H * .45, H * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  /* nieve que cae delante */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 70; i++) { const P = 5 + hsh(i, 1) * 5, ph = (t / P + hsh(i, 2)) % 1, x = (hsh(i, 3) * W + Math.sin(t * 1.3 + i) * 18 * k) % W, y = ph * H * 1.05 - H * .02, r = Math.round((2 + hsh(i, 4) * 4) * k);
    ctx.fillStyle = `rgba(220,228,244,${.25 + .45 * hsh(i, 5)})`; ctx.fillRect(Math.round(x), Math.round(y), r, r); } ctx.restore(); T0();
  const u1 = sm(clamp(a / .5)), u2 = sm(clamp((a - .5) / .6)), u3 = sm(clamp((a - 1.3) / .5)), u4 = sm(clamp((a - 2.0) / .5));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = u1; ctx.font = `${30 * k}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(170,166,176)'; ctx.fillText('ALMAGRE STUDIOS', W / 2, H * .085); ctx.restore(); T0();
  /* la máscara, que se enciende */
  if (u1 > 0) { ruiMascaraSK(W / 2, H * .27, Math.max(4, Math.round(18 * k)), .55 + .45 * Math.sin(a * 2.4 + 1) ** 2 * u2, { a: u1 });
    lightsBegin(); T0(); LGF(0, (H * .27 - H / 2) / U, H * .3 / U, '255,160,60', .25 * u2); lightsComp(1); }
  const px = cabeSKS(['LAS DESVENTURAS'], 96 * k, W * .9);
  rotuloSKS('LAS DESVENTURAS', W / 2, H * .47, px, 'rgb(236,232,226)', { a: u2 });
  rotuloSKS('DE SKI', W / 2, H * .47 + px * 1.45, px * 1.7, 'rgb(255,186,84)', { a: u2, brillo: 'rgba(255,140,40,.8)' });
  rotuloSKS('1 · Fuego de cobertura', W / 2, H * .64, 54 * k, 'rgb(214,206,196)', { a: u3, peso: 400 });
  rotuloSKS('EPISODIO COMPLETO', W / 2, H * .75, 92 * k, 'rgb(122,240,208)', { a: u4, fuente: '"Bebas Neue", sans-serif', peso: 400 });
  rotuloSKS('EN EL CANAL', W / 2, H * .75 + 88 * k, 92 * k, 'rgb(122,240,208)', { a: u4, fuente: '"Bebas Neue", sans-serif', peso: 400 });
  fadeTo('#000', 1 - segSKS(a, 0, .3)); }

/* el short entero: el tramo de la película a su hora (o el cartel), el gancho encima del primer tramo y un pestañeo a negro en los cortes */
function drawSKS(t) { const T = tramoSKS(t); if (!T) { POS = {}; cartelSKS(t); return; }
  const ft = t - T.s0 + T.a; T_TP = ft; T.fn(ft);
  const i = TRAMOS_SKS.indexOf(T); fadeTo('#000', Math.max(i ? 1 - segSKS(t, T.s0, T.s0 + .22) : 0, segSKS(t, T.s1 - .18, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y la música del cartel */
function eventsSKS() { const E = [], P = filmEventsSK(); for (const T of TRAMOS_SKS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  const c0 = DUR_SKS - CARTEL_SKS, at = (t, f) => E.push([t, f]);
  at(c0 + .05, a => sonGrimrSK(a, .8, 2.6)); sonCreditosSK(E, at, c0 + .35, .952, 4); return E; }

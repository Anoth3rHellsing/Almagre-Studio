/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · director DC2 · 52_noventa.js (prefijo nov)
   · sceneNoventaSK(t)   SKNOV  98,9–208,2  «A noventa días»: la tele del escaparate, el siete, Rejilla, la Torre y la planta cien
   · novTiemposSK()      los instantes finos para la música ({ SKNOV: {…} }, con las claves que lee mcTiemposCR de 65_musica.js)
   LOS SITIOS Y LO QUE PASA:
     LA PLAZA (Kronotek)   los tres pasan por delante del escaparate; la tele se enciende sola (SKNOV.tele), ding-dong y el anuncio de Sinergia
                           en inserto (utiAnuncioInsertoCR), cortado con la cara de SKI. «Retirar un pato…» con la tele a su izquierda. En
                           «...Respeto.» pasan los tres patitos por delante, a ras de suelo (plano a la altura del pato: SKI cortado por el pecho).
     EL SIETE              por dentro, como en «Dr. No Consta»: el plano de la fila y el de la ventanilla; el bus se va poniendo gris (de .3 a .78)
                           según se acerca a Rejilla. Brusca va de pie en el asiento del pasillo; Pliego, sentado delante.
     REJILLA               bajan del siete bajo la lluvia (desde aquí SKI va mojado: skiEstadoSK); el siete se va.
     LA TORRE              el plano de situación (torreCR, la banda de la planta 100 encendida): sube el ascensor.
     LA PLANTA CIEN        a oscuras, con el cono de la lámpara. LA SILLA DE DIRECCIÓN, junto al ventanal, está DE ESPALDAS (mirando la lluvia):
                           la megafonía habla desde la lámpara. En SKNOV.cartulina LA SILLA SE DA LA VUELTA y en ella está la Copia: SKI salta.
                           Plano y contraplano de las tres frases devueltas (la barra del escáner pasa por la cartulina y no cambia nada), cada vez
                           más cerca. Pliego derretido, el cuadruplicado en la lengua, el atasco (ding, ding, ding: tres planos quietos y la
                           lámpara que parpadea), el vale en inserto y LAS FIRMAS en inserto: el contrato por cuadruplicado en la lengua de
                           Pliego; SKI firma con el índice de éter y la Copia con el boli que lleva pegado con celo a la esquina.
   Cada parte tiene su LISTA DE PLANOS ([t0, plano, empuje]): el plano solo elige la cámara (y si es un inserto); dónde está cada uno sale del
   tiempo, así que lo que pasa entre dos cortes casa. Todo es función de t y de las marcas de 07_dialogos.js; nada guarda estado; sin ctx.filter.
   SKI siempre con skiCR (que mete skiEstadoSK); en los decorados grises (siete, Rejilla, planta cien) SKI, Brusca y Pliego se repintan en o.color.
   CONTINUIDAD: entra desde la plaza (SKEST acaba en la plaza con Brusca y el clavel); sale de la planta cien con el contrato firmado y el vale
   en la mano de SKI (SKTRE empieza en el Bar Tequila). La Copia se queda en la silla de Dirección, junto al ventanal (NOV_SK.cien.silla).
   ===================================================================== */
const NOV_SK = {
  plaza: { tele: 1420, ski: [1540, 2110], pliego: [1632, 2066], brusca: [1745, 2134], patitos: 2036 },
  cien: { ski: [300, 630], pliego: [212, 588], brusca: [80, 706], silla: [655, 876], giro: -.55, asiento: 47 },
};
const novSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano en t: L = [[t0, nombre, empuje]…] → { n, a, b, k, u } */
function novPlanoSK(t, L) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : a + 5;
  return { n: L[i][1], a, b, k: L[i][2] ?? 1.03, i, u: novSegSK(t, a, b) }; }
/* la cámara del plano: C[n] = argumentos de cEnc (x, z, px por cm, altura, sy, z de la cámara, altura de la cámara) o una función (t, P) que los da;
   el empuje lento (de 1 a P.k) hasta el corte. o.tiembla: px de temblor */
function novCamSK(t, P, C, o = {}) { let c = C[P.n]; if (typeof c === 'function') c = c(t, P); const q = cEnc(...c), k = lerp(1, P.k, sm(P.u));
  q.zoom *= k; q.ty = (q.ty ?? 0) * k; q.tx = (q.tx ?? 0) * k; const sh = o.tiembla || 0; if (sh > .01) { q.tx += Math.sin(t * 71) * sh; q.ty += Math.cos(t * 57) * sh * .7; } camSet(q); return q; }
/* el instante en que una línea de la megafonía (o de quien sea) llega a `sub` (el mismo cálculo que dialogos.py: letras por segundo del ánimo,
   y las pausas de comas y de puntos) */
function novLetraSK(k, sub) { const t0 = SKNOV[k], d = DLG.find(q => Math.abs(q.t - t0) < .02); if (!d) return t0; const cps = (MOODS[d.mood] && MOODS[d.mood].cps) || 22, j = d.txt.indexOf(sub); let t = t0;
  for (let i = 0; i < Math.max(0, j); i++) { const ch = d.txt[i]; t += 1 / cps; if (ch === ',') t += .14; if ('.!?'.includes(ch) && d.txt[i + 1] === ' ') t += .3; } return t; }
const novEnSK = (t, k, cola = .1) => t >= SKNOV[k] && t < SKNOV[k + 'E'] + cola;
/* los instantes que no son marcas (los publica novTiemposSK) */
let NOV_T_SK = null;
function novTSK() { if (NOV_T_SK) return NOV_T_SK; const S = SKNOV, cps = (MOODS.megafonia && MOODS.megafonia.cps) || 14;
  return NOV_T_SK = { nomina: S.anuncio + 21 / cps, llueveP: S.llueve + 26 / cps, cabra: novLetraSK('baul', 'Cabra'), baul: novLetraSK('baul', 'Baúl'), torre: S.cien - .3, dentro: S.cien + 1.4,
    gira: [S.cartulina + .12, S.cartulina + 1.3], lengua: S.lengua + .3, firma: [S.firma + .2, S.firma + 1.1], esquina: [S.firmacopia + .45, S.firmacopia + 1.45] }; }

/* =====================================================================
   1 · LA PLAZA: EL ESCAPARATE DE KRONOTEK Y EL ANUNCIO
   ===================================================================== */
function novPlazaSK(t) { const S = SKNOV, Q = NOV_SK.plaza, T = novTSK();
  const L = [[S.A, 'gen', 1.05], [S.dingdong, 'insA', 1], [T.nomina, 'oyen', 1.04], [S.tarea, 'insB', 1], [S.tareaE + .12, 'gen2', 1.04], [T.llueveP, 'insC', 1],
    [S.llueveE + .15, 'cerca', 1.03], [S.maximo3 - .15, 'mascara', 1.05], [S.miedo - .2, 'cerca', 1.03], [S.respeto - .35, 'bajo', 1.02]];
  const P = novPlanoSK(t, L);
  if (P.n.startsWith('ins')) { fill('#16181c'); utiAnuncioInsertoCR(t, { empuja: P.u, marco: P.n !== 'insC' }); return; }
  const C = { gen: CAM_CR.tele, gen2: [1560, 2200, 1.75, -120, 50, 1420, -120], oyen: [1500, 2150, 3.3, -118, 0, 1770, -118], cerca: [1490, 2150, 3.4, -122, 0, 1760, -125],
    mascara: [1525, 2110, 6.4, -128, 0, 1880, -140], bajo: [1530, 2075, 4.8, -70, 0, 1790, -22] };
  novCamSK(t, P, C); fill('#bcd');
  /* entran andando por la derecha y se paran delante del escaparate cuando suena el ding-dong */
  const uS = novSegSK(t, S.A, S.A + 2.3), uP = novSegSK(t, S.A + .12, S.A + 2.5), uB = novSegSK(t, S.A + .35, S.A + 2.95);
  const sx = lerp(Q.ski[0] + 180, Q.ski[0], uS), px = lerp(Q.pliego[0] + 190, Q.pliego[0], uP), bx = lerp(Q.brusca[0] + 200, Q.brusca[0], uB);
  const expr = t >= S.facil && t < S.facilE + .4 ? 'risa' : t >= S.miedo && t < S.miedoE + .3 ? 'sarcasmo' : undefined;
  const pasan = t >= S.respeto - .35, uPat = novSegSK(t, S.respeto - .45, S.siete), patx = lerp(Q.ski[0] + 200, Q.ski[0] - 60, uPat);
  const R = plazaCR((put_, t, A) => {
    const Tv = utiTeleCR(put_, t, { x: Q.tele, apagada: t < S.tele + .12 }); if (Tv && Tv.pantalla) megafoniaCR(...Tv.pantalla);
    skiCR(put_, t, sx, Q.ski[1], { anim: uS < 1 ? 'andar' : pasan ? 'miraPie' : 'reposo', dir: -1, expr });
    skcPliegoCR(put_, t, px, Q.pliego[1], { anim: uP < 1 ? 'andar' : 'reposo', dir: -1 });
    skcBruscaCR(put_, t, bx, Q.brusca[1], { anim: uB < 1 ? 'andar' : 'masticar', dir: -1 });
    if (pasan) patitosCR(put_, t, patx, Q.patitos, { n: 3, anda: true, flip: true, paso: 30 });
  }, t, { gente: 0 });
  /* la luz de la tele en la cara de quien la mira (una vez encendida): un velo frío que late con los paneles */
  if (t >= S.tele + .12 && t < S.llueveE + 2) { const pan = utiAnuncioPanelCR(t), a = .05 + .04 * Math.exp(-pan.e * 4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(150,170,200,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  postFx(t, R.tono); }

/* =====================================================================
   2 · EL SIETE (de Almagre a Rejilla) Y LA CALLE DE REJILLA
   ===================================================================== */
function novSieteSK(t) { const S = SKNOV, P = novPlanoSK(t, [[S.siete, 'fila', 1.04], [S.siete + 1.35, 'ventanilla', 1.05]]);
  novCamSK(t, P, { fila: CAM_CR.siete, ventanilla: [-70, 460, 5.4, -96, 0, -40, -110] }); fill('#99a');
  const gris = lerp(.3, .78, sm(novSegSK(t, S.siete, S.rejilla))); let AA = null;
  const trio = (put_, t, A) => { const b = A.bote, q = A.asiento(1, 'v');
    skiCR(put_, t, A.ventanilla[0], A.ventanilla[2], { anim: 'sentadoBorde', y: A.ventanilla[1] + b, papel: false, dir: -1 });
    skcBruscaCR(put_, t, A.pasillo[0], A.pasillo[2], { y: A.pasillo[1] + b, dir: -1, anim: 'masticar' });
    skcPliegoCR(put_, t, q[0], q[2], { y: q[1] + b, dir: -1 }); };
  const R = sieteCR((put_, t, A) => { AA = A; trio(put_, t, A); }, t, { gris, color: (put_, t) => { if (AA) trio(put_, t, AA); } });
  postFx(t, R.tono); }
function novRejillaSK(t) { const S = SKNOV, a = S.rejilla;
  camSet((() => { const q = cEnc(1700, 722, 2.7, -92, 0, 220, -120), k = lerp(1, 1.04, sm(novSegSK(t, a, S.cien))); q.zoom *= k; q.ty *= k; return q; })()); fill('#556');
  /* acaban de bajar: echan a andar hacia la derecha bajo la lluvia; la puerta se cierra y el siete se va */
  const u = novSegSK(t, a, a + 2.4), puerta = 1 - sm(novSegSK(t, a + 1.05, a + 1.4)), sale = sm(novSegSK(t, a + 1.45, a + 2.6));
  const trio = (put_, t) => { skiCR(put_, t, lerp(1610, 1800, u), 726, { anim: 'andar', dir: 1 }); skcBruscaCR(put_, t, lerp(1500, 1680, novSegSK(t, a + .2, a + 2.6)), 740, { anim: 'andar', dir: 1 });
    skcPliegoCR(put_, t, lerp(1700, 1880, novSegSK(t, a - .1, a + 2.3)), 706, { anim: 'andar', dir: 1 }); };
  const R = rejillaCR((put_, t) => trio(put_, t), t, { bus: { puerta, sale }, letrero: '7  REJILLA', lluvia: 1.2, color: trio });
  postFx(t, R.tono); }
function novTorreSK(t) { fill('#223'); const R = torreCR(t, { lluvia: .9 }); postFx(t, R.tono); }

/* =====================================================================
   3 · LA PLANTA CIEN
   ===================================================================== */
/* la lámpara (la voz de la megafonía): parpadea en el atasco (un apagón en cada ding y temblando hasta que vuelve) */
function novLamparaSK(t) { const S = SKNOV; let k = 1.3;
  for (const d of [S.ding1, S.ding2, S.ding3]) { const e = t - d; if (e >= 0 && e < .3) k = Math.min(k, lerp(.25, 1.3, sm(e / .3))); }
  if (t >= S.cuadrup + 1.2 && t < S.ding1) k *= .92 + .08 * Math.sin(t * 41);
  if (t >= S.ding3 + .3 && t < S.vuelve) k = Math.min(k, .75 + .25 * (Math.sin(t * 53) > .2 ? 1 : .3));
  if (t >= S.vuelve && t < S.vuelve + .25) k = lerp(.4, 1.3, sm((t - S.vuelve) / .25)); return k; }
/* la silla de Dirección: de espaldas (mira por el ventanal) hasta la cartulina; entonces se da la vuelta */
function novGiroSK(t) { const g0 = NOV_SK.cien.giro, [a, b] = novTSK().gira, u = novSegSK(t, a, b); return g0 + Math.PI * (1 - (u < 1 ? sm(u) * (1 + .06 * Math.sin(u * Math.PI)) : 1)); }
/* el reparto en la planta cien (SKI, Pliego y Brusca), con la animación de cada momento */
function novTrioCienSK(put_, t) { const S = SKNOV, Q = NOV_SK.cien, T = novTSK();
  /* SKI: entra andando; mira a la silla (a la derecha) salvo cuando habla con Pliego */
  const uE = novSegSK(t, T.dentro - .1, T.dentro + 1.55), sx = lerp(Q.ski[0] - 130, Q.ski[0], uE);
  const conPliego = (t >= S.precio - .1 && t < S.noventa - .25) || (t >= S.redactado - .2 && t < S.cuadrupE - .3) || (t >= S.derretido + .3 && t < S.cartulina);
  let anim = uE < 1 ? 'andar' : 'reposo', o = {};
  if (t >= S.salto && t < S.salto + .6) { anim = 'salto'; o.t0 = S.salto; }
  else if (t >= S.elmismo && t < S.elmismoE + .6) { anim = 'senala'; o.t0 = S.elmismo; }
  else if (t >= S.buenas && t < S.buenas + .9) { anim = 'mano'; o.t0 = S.buenas; }
  else if (t >= S.riendo && t < S.riendoCE + .2) anim = 'cruz';
  else if (t >= S.ding1 - .2 && t < S.vuelve) anim = 'cruz';
  else if (t >= S.esunacopia && t < S.esunacopiaE + .2) anim = 'escucha';
  const expr = (t >= S.salto && t < S.elmismoE + .4) || (t >= S.cobro && t < S.cobroE + .3) ? 'alarma' : (t >= S.riendo && t < S.riendoCE + .3) || (t >= S.departe && t < S.departeE + .3) ? 'sarcasmo' : undefined;
  const R = skiCR(put_, t, sx, Q.ski[1], { anim, dir: conPliego ? -1 : 1, expr, ...o });
  /* el vale en la mano, desde «Hecho.» */
  if (t >= S.hecho - .2 && R && R.mano) utiValeCR(put_, t, R.mano[0] + 6, R.mano[1] + 4, R.mano[2] - 2, { k: .9 });
  /* Pliego: «Notario.», derretido, encantado, el contrato y el cuadruplicado en la lengua */
  const uP = novSegSK(t, T.dentro - .2, T.dentro + 1.6), px = lerp(Q.pliego[0] - 120, Q.pliego[0], uP); let pa = uP < 1 ? 'andar' : 'reposo', po = {};
  if (t >= S.derretido && t < S.cartulina + .6) pa = 'derretido';
  else if (t >= S.redactado && t < S.redactadoE + .5) { pa = 'encantado'; po.t0 = S.redactado; }
  else if (t >= S.siempre && t < T.lengua) { pa = 'contrato'; po.t0 = S.siempre; }
  else if (t >= T.lengua) { pa = 'cuadruplicado'; po.t0 = T.lengua; }
  skcPliegoCR(put_, t, px, Q.pliego[1], { anim: pa, dir: 1, ...po });
  /* Brusca: rumia; «Cabra: consta.», digna; en el atasco mira a cámara rumiando */
  const uB = novSegSK(t, T.dentro, T.dentro + 1.8), bx = lerp(Q.brusca[0] - 140, Q.brusca[0], uB);
  const ba = uB < 1 ? 'andar' : (t >= T.cabra && t < S.notario) ? 'digna' : (t >= S.ding1 && t < S.vuelve + .5) ? 'masticaMira' : 'masticar';
  skcBruscaCR(put_, t, bx, Q.brusca[1], { anim: ba, dir: 1 });
  return R; }
/* la Copia en la silla de Dirección (gira con ella: o.peonza) y devolviendo cada frase (la barra del escáner pasa y no cambia nada) */
function novCopiaSK(put_, t) { const S = SKNOV, Q = NOV_SK.cien, g = novGiroSK(t), [x, z] = Q.silla, s = Math.sin(g), c = Math.cos(g);
  let scan; for (const k of ['buenasC', 'vengoC', 'riendoC']) if (t >= S[k] - .05 && t < S[k + 'E'] + .1) scan = novSegSK(t, S[k], S[k + 'E']);
  if (Math.cos(g - Q.giro) < -.05) return null;   /* de espaldas: el respaldo la tapa */
  return copiaCR(put_, t, x + 7 * s, z - 7 * c, { y: Q.asiento, peonza: g / TAU, flip: true, pose: 'stand', poseDe: 'stand', ...(scan !== undefined ? { scan } : {}) }); }

/* LOS INSERTOS DE LA MESA: el vale que sale y el contrato (por cuadruplicado, en la lengua de Pliego) con las dos firmas */
function novLuzMesaSK() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#1c1d22'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W * .5, H * .42, H * .05, W * .5, H * .5, H * .85); g.addColorStop(0, 'rgba(120,122,130,.9)'); g.addColorStop(1, 'rgba(20,20,24,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function novValeSK(t) { const S = SKNOV, u = novSegSK(t, S.vale, S.vale + .45); novLuzMesaSK(); utiValeInsertoCR(t, { y: lerp(1.25, .5, sm(u)), rot: lerp(.12, -.04, sm(u)), w: 760 }); }
function novContratoSK(t) { const S = SKNOV, T = novTSK(), k = H / 560, cx = W * .5, cy = H * .45, w = 640 * k, h = 430 * k, rot = -.025;
  novLuzMesaSK(); const g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  /* la lengua de Pliego, que lo sujeta desde abajo */
  g.fillStyle = 'rgb(196,92,118)'; g.beginPath(); g.moveTo(cx - 44 * k, H + 4); g.quadraticCurveTo(cx - 52 * k, cy + h * .42, cx - 20 * k, cy + h * .36); g.lineTo(cx + 26 * k, cy + h * .36); g.quadraticCurveTo(cx + 54 * k, cy + h * .44, cx + 46 * k, H + 4); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,190,205,.35)'; g.fillRect(cx - 8 * k, cy + h * .44, 6 * k, H - cy - h * .44);
  g.translate(cx, cy); g.rotate(rot);
  /* las cuatro copias (por cuadruplicado), abiertas en abanico */
  for (let i = 3; i >= 0; i--) { g.save(); g.translate(i * 9 * k, i * 7 * k); g.rotate(i * .018); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(-w / 2 + 6 * k, -h / 2 + 8 * k, w, h);
    g.fillStyle = i ? `rgb(${226 - i * 8},${224 - i * 8},${214 - i * 8})` : 'rgb(240,237,226)'; g.fillRect(-w / 2, -h / 2, w, h); g.restore(); }
  const tinta = 'rgb(52,54,62)', gris = 'rgb(120,122,130)', X0 = -w / 2 + 34 * k;
  if (typeof utiLogoSinergiaCR === 'function') utiLogoSinergiaCR(g, w / 2 - 70 * k, -h / 2 + 52 * k, 16 * k, [120, 122, 130], false);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = gris; g.font = `700 ${Math.round(15 * k)}px "Space Mono", monospace`; g.fillText('SINERGIA S.A. · DIRECCIÓN · PLANTA CIEN', X0, -h / 2 + 34 * k);
  g.fillStyle = tinta; g.font = `${Math.round(50 * k)}px "Bebas Neue", sans-serif`; g.fillText('CONTRATO DE ENCARGO', X0, -h / 2 + 84 * k);
  g.font = `${Math.round(21 * k)}px "Space Mono", monospace`; [['Tarea:', 'retirar un ánade.'], ['Plazo:', 'hoy.'], ['Honorarios:', 'al contado.'], ['', '(Un vale de comedor.)']].forEach(([a, b], i) => {
    const y = -h / 2 + (128 + i * 34) * k; g.fillStyle = gris; g.fillText(a, X0, y); g.fillStyle = tinta; g.fillText(b, X0 + 170 * k, y); });
  g.fillStyle = gris; g.font = `${Math.round(14 * k)}px "Space Mono", monospace`; g.fillText('Ejemplar 1 de 4 · por cuadruplicado · no doblar', X0, h / 2 - 22 * k);
  /* las dos líneas de firma */
  const L1 = [X0, h / 2 - 66 * k], L2 = [w / 2 - 260 * k, h / 2 - 66 * k], lw = 220 * k; g.fillStyle = tinta;
  g.fillRect(L1[0], L1[1], lw, 2 * k); g.fillRect(L2[0], L2[1], lw, 2 * k); g.fillStyle = gris; g.font = `${Math.round(15 * k)}px "Space Mono", monospace`; g.fillText('El autónomo', L1[0], L1[1] + 20 * k); g.fillText('Dirección', L2[0], L2[1] + 20 * k);
  /* LA FIRMA DE SKI: «SKI» a mano, con tinta de éter (negra con reflejo morado), que se escribe de izquierda a derecha detrás del índice */
  const uS = novSegSK(t, T.firma[0], T.firma[1]); let punta = null;
  if (uS > 0) { g.save(); g.font = `700 ${Math.round(64 * k)}px "Caveat", cursive`; const tx = 'SKI', tw = g.measureText(tx).width, x0 = L1[0] + 30 * k, y0 = L1[1] - 8 * k;
    g.beginPath(); g.rect(x0 - 10 * k, y0 - 70 * k, (tw + 20 * k) * uS, 90 * k); g.clip(); g.fillStyle = 'rgb(84,52,150)'; g.fillText(tx, x0 + 1.5 * k, y0 + 1.5 * k); g.fillStyle = 'rgb(18,12,30)'; g.fillText(tx, x0, y0);
    g.restore(); g.strokeStyle = 'rgb(18,12,30)'; g.lineWidth = 3 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + 6 * k, y0 + 10 * k); g.lineTo(x0 + 6 * k + (tw + 30 * k) * clamp((uS - .75) / .25), y0 + 4 * k); if (uS > .75) g.stroke();
    if (uS < 1) punta = [x0 + tw * uS, y0 - 18 * k + Math.sin(uS * 26) * 10 * k]; }
  /* LA FIRMA DE DIRECCIÓN (la de la Copia): el garabato de UTI_FIRMA_CR, con el boli azul */
  const uC = novSegSK(t, T.esquina[0], T.esquina[1]), Fx = L2[0] + 18 * k, Fy = L2[1] - 26 * k, Fw = 190 * k; let boli = null;
  if (uC > 0 && typeof utiFirmaTrazoCR === 'function') utiFirmaTrazoCR(g, Fx, Fy, Fw, uC, 3 * k, UTI_TINTA_CR.boli);
  { const Pf = typeof UTI_FIRMA_CR !== 'undefined' ? UTI_FIRMA_CR : [[0, 0], [1, 0]], n = (Pf.length - 1) * uC, i = Math.min(Pf.length - 2, Math.floor(n)), f = n - i; boli = [Fx + lerp(Pf[i][0], Pf[i + 1][0], f) * Fw, Fy + lerp(Pf[i][1], Pf[i + 1][1], f) * Fw * .5]; }
  g.restore();
  /* EL ÍNDICE DE ÉTER (la mano derecha de SKI es de éter): entra por abajo a la izquierda, escribe y se va */
  const enF = sm(novSegSK(t, S.firma - .05, T.firma[0])) * (1 - sm(novSegSK(t, T.firma[1] + .1, T.firma[1] + .5)));
  if (enF > .01) { const tip = punta || [L1[0] + 230 * k, L1[1] - 30 * k], [qx, qy] = novGiraSK(tip, cx, cy, rot), off = (1 - enF) * 260 * k; novDedoSK(qx - off * .5, qy + off, k); }
  /* LA ESQUINA DE LA COPIA con el boli pegado con celo: entra por arriba a la derecha, firma y se va */
  const enC = sm(novSegSK(t, S.firmacopia, T.esquina[0])) * (1 - sm(novSegSK(t, T.esquina[1] + .15, T.esquina[1] + .6)));
  if (enC > .01) { const [qx, qy] = novGiraSK(boli, cx, cy, rot), off = (1 - enC) * 320 * k; novEsquinaSK(qx + off, qy - off * .8, k, t); }
  T0(); }
const novGiraSK = ([x, y], cx, cy, r) => [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)];
/* el índice de éter: negro, con el canto morado y un brillo; la punta en (x, y) */
function novDedoSK(x, y, k) { const g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(x, y); g.rotate(-.55);
  g.fillStyle = 'rgb(18,12,30)'; g.beginPath(); g.roundRect(-11 * k, 0, 22 * k, 150 * k, 11 * k); g.fill(); g.beginPath(); g.roundRect(-30 * k, 120 * k, 64 * k, 140 * k, 18 * k); g.fill();
  g.strokeStyle = 'rgb(112,58,168)'; g.lineWidth = 2.5 * k; g.beginPath(); g.roundRect(-11 * k, 0, 22 * k, 150 * k, 11 * k); g.stroke();
  g.fillStyle = 'rgba(178,160,255,.55)'; g.fillRect(-6 * k, 12 * k, 3 * k, 60 * k); g.restore(); }
/* la esquina de la Copia (plástico gris con su canto, la tinta del pato asomando y el sello) con el boli azul pegado con dos tiras de celo; la
   punta del boli en (x, y) */
function novEsquinaSK(x, y, k, t) { const g = ctx; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(x, y); g.rotate(.62);
  /* el boli (va por debajo del plástico y asoma por la punta) */
  g.fillStyle = 'rgb(38,52,120)'; g.fillRect(-5 * k, -210 * k, 10 * k, 200 * k); g.fillStyle = 'rgb(220,222,228)'; g.beginPath(); g.moveTo(-5 * k, -10 * k); g.lineTo(5 * k, -10 * k); g.lineTo(0, 0); g.closePath(); g.fill();
  /* la cartulina plastificada */
  g.fillStyle = 'rgb(196,198,204)'; g.beginPath(); g.roundRect(-30 * k, -330 * k, 280 * k, 300 * k, 10 * k); g.fill(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3 * k; g.stroke();
  g.fillStyle = 'rgba(60,62,72,.85)'; g.beginPath(); g.ellipse(120 * k, -170 * k, 60 * k, 44 * k, 0, 0, TAU); g.fill(); g.fillRect(70 * k, -250 * k, 90 * k, 26 * k);   /* el pato impreso, asomando */
  g.strokeStyle = 'rgba(170,40,50,.75)'; g.lineWidth = 4 * k; g.strokeRect(40 * k, -110 * k, 170 * k, 46 * k); g.fillStyle = 'rgba(170,40,50,.75)'; g.font = `700 ${Math.round(26 * k)}px "Space Mono", monospace`; g.textAlign = 'center'; g.fillText('COMPULSADA', 125 * k, -78 * k);
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(-20 * k, -320 * k); g.lineTo(60 * k, -320 * k); g.lineTo(-20 * k, -200 * k); g.closePath(); g.fill();   /* el brillo del plástico */
  /* las dos tiras de celo */
  for (const [yy, r] of [[-60, .1], [-130, -.08]]) { g.save(); g.translate(0, yy * k); g.rotate(r); g.fillStyle = 'rgba(236,232,200,.55)'; g.fillRect(-26 * k, -9 * k, 52 * k, 18 * k); g.restore(); }
  g.restore(); }

function novCienSK(t) { const S = SKNOV, Q = NOV_SK.cien, T = novTSK();
  const L = [[T.dentro, 'ancho', 1.04], [S.humano - .25, 'ski', 1.03], [S.baul - .2, 'silla', 1.03], [T.cabra - .05, 'brusca', 1.02], [T.baul - .05, 'pliego', 1.02],
    [S.triplicado - .2, 'lampara', 1.04], [S.derretido - .2, 'pliegoSki', 1.03], [S.cartulina, 'silla', 1.07], [S.salto - .12, 'dos', 1.02], [S.sinpeligro - .2, 'copia', 1.03],
    [S.elmismo - .2, 'ski', 1.03], [S.esunacopia - .2, 'dos', 1.03], [S.buenas - .2, 'ski', 1.02], [S.buenasC - .15, 'copia', 1.02], [S.vengo - .2, 'skiCerca', 1.02],
    [S.vengoC - .15, 'copiaCerca', 1.02], [S.riendo - .2, 'skiMuy', 1.02], [S.riendoC - .15, 'copiaMuy', 1.02], [S.precio - .2, 'pliegoSki', 1.03], [S.noventa - .2, 'trio', 1.04],
    [S.cobro - .2, 'ski', 1.03], [S.seira - .2, 'sillaLamp', 1.03], [S.redactado - .2, 'pliegoSki', 1.04], [T.lengua - .4, 'pliego', 1.04], [S.cuadrup - .2, 'lampara', 1.03],
    [S.ding1 - .02, 'ancho', 1], [S.ding2 - .02, 'skiQuieto', 1], [S.ding3 - .02, 'brusca', 1], [S.vuelve, 'lampara', 1.02], [S.alcontado + .4, 'trio', 1.03],
    [S.vale, 'vale', 1], [S.hecho - .15, 'skiVale', 1.03], [S.firma - .05, 'contrato', 1]];
  const P = novPlanoSK(t, L);
  if (P.n === 'vale') { novValeSK(t); return; }
  if (P.n === 'contrato') { novContratoSK(t); return; }
  const Z = Q.ski[1], C = { ancho: [400, 740, 1.4, -105, 30, -180, -145], trio: [290, 650, 2.7, -84, 20, 90, -115],
    ski: [330, Z, 4.0, -122, 0, 300, -122], skiCerca: [320, Z, 5.4, -132, 0, 330, -136], skiMuy: [312, Z, 7.6, -134, 0, 360, -140], skiQuieto: [318, Z, 4.6, -128, 0, 300, -128], skiVale: [330, Z, 4.0, -118, 0, 300, -118],
    copia: [Q.silla[0], Q.silla[1], 5.0, -78, 0, 560, -90], copiaCerca: [Q.silla[0], Q.silla[1], 6.8, -80, 0, 600, -90], copiaMuy: [Q.silla[0], Q.silla[1], 9.2, -82, 0, 640, -90],
    silla: [Q.silla[0] - 20, Q.silla[1], 3.4, -80, 0, 420, -100], sillaLamp: [520, 820, 2.4, -120, 0, 300, -110], lampara: [380, 760, 2.2, -215, 0, 260, -40],
    brusca: [120, 706, 4.0, -78, 0, 420, -95], pliego: [228, 588, 5.0, -50, 0, 350, -70], pliegoSki: [262, 610, 3.5, -92, 0, 300, -100], dos: [480, 760, 3.0, -92, 20, 260, -120] };
  novCamSK(t, P, C); fill('#000');
  const R = cienCR((put_, t, A) => { novTrioCienSK(put_, t); novCopiaSK(put_, t); megafoniaCR(...A.megafonia); }, t,
    { lamp: novLamparaSK(t), silla: { x: Q.silla[0], z: Q.silla[1], giro: novGiroSK(t) }, lluvia: 1, color: (put_, t) => novTrioCienSK(put_, t) });
  postFx(t, R.tono); }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneNoventaSK(t) { T_TP = t; const S = SKNOV, T = novTSK();
  if (t < S.siete) return novPlazaSK(t);
  if (t < S.rejilla) return novSieteSK(t);
  if (t < T.torre) return novRejillaSK(t);
  if (t < T.dentro) return novTorreSK(t);
  return novCienSK(t); }

/* LOS INSTANTES FINOS PARA LA MÚSICA (65_musica.js, mcTiemposCR: SON_SK.SKNOV) */
function novTiemposSK() { const S = SKNOV, T = novTSK(), r = x => Math.round(x * 100) / 100;
  return { SKNOV: { tele: r(S.tele + .12), dingdong: S.dingdong, siete: [S.siete, S.rejilla], cien: r(T.torre + .1), dingdong2: r(S.visita - 1.3), salto: S.salto, derretido: r(S.derretido + .4),
    lengua: r(T.lengua), dings: [S.ding1, S.ding2, S.ding3], vuelve: S.vuelve, vale: r(S.vale + .05), firma: T.firma.map(r), firmacopia: T.esquina.map(r) } }; }

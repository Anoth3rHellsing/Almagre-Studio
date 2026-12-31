/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · 5 LO DEL AIRE (SKAIR, 105,8 s) · director de escenas D46 · prefijo air / AIR_
   La idea: A ELLOS LES PARECE EL MEJOR TRUCO DEL MUNDO; A ÉL, NADA. Y con su mano pasa al revés. La cámara vive a la altura de los pequeños: SKI es un gigante de negro que echa nubes.
     1 · el aire. Nadie sabe empezar; lo rompe el vaho. Tres preguntas, y la tercera no tiene respuesta. Bruto llora. El aro: SKI sopla, sube, y se deshace en los ocho ojos. Pfff.
     2 · los charcos. Primero se ve hecho sin mirar (escalera, cubo, almohada: cada uno justo a tiempo). Luego, SKI mandando. La mano contesta.
     3 · la mano. «¿Y qué tal está?» Se para todo. Y lo prueba: rascar, saludar, llamar, robar, y el barro; cada golpe un plano, y cada plano más corto.
     4 · Grímr. Los pequeños se van durmiendo a los pies de SKI. Él solo quiere saber cuántas horas. Las runas se quedan encendidas.
   Cómo está hecho: una lista de planos (airPlanosSK: [desde, nombre, encuadre, opciones]) y AIR_HACE_SK[nombre](P, t, D, p), que pone a los actores. Los que empiezan por mayúscula son a pantalla completa: las caras de K28.
   Ningún plano enseña la cara de SKI de cerca.
   Los instantes finos, para la música: airTiemposSK() (al final).
   ===================================================================== */
const airUSK = (t, a, b) => b13Cl((t - a) / Math.max(1e-3, b - a)), airEnSK = (t, a, b) => t >= a && t < b;
/* cuándo se dice una palabra de una réplica (con las letras de verdad si ya están medidas; si no, a ojo) */
function airPalabraSK(k, txt) { const t0 = SKAIR[k], d = DLG.find(q => Math.abs(q.t - t0) < .02), i = d ? Math.max(0, d.txt.indexOf(txt)) : 0; if (!d) return t0; return d.rev && d.rev[i] !== undefined ? d.t + d.rev[i] : d.t + i / 17; }

/* ---- los instantes de las cosas que pasan (todo cuelga de una marca) ---- */
const airEscaleraSK = () => SKAIR.charcos + .9, airCuboSK = () => SKAIR.charcos + 2.9, airAlmohadaSK = () => SKAIR.charcos + 4.7;
const airTortaSK = () => SKAIR.manotazo + .3;         /* la mano llega a la máscara */
const airRascaSK = () => SKAIR.prueba + 1.05, airToctocSK = () => [SKAIR.llama + .6, SKAIR.llama + .86], airRobaSK = () => SKAIR.galleta + .5, airComeSK = () => airRobaSK() + .78, airBarroSK = () => SKAIR.barro + .5;

/* ---- los planos ---- */
/* encuadre: [X, Z, unidades por cm (el cuadro mide 1920 × 1080), alto de la cámara, pie, dx], como los de 22_orilla.js. tierra: de espaldas al agua, lo que ve SKI */
const AIR_TIERRA_SK = 640;   /* de espaldas al agua, un trozo de barro sin trastos detrás */
function airPlanosSK() { const A = SKAIR, X = AIR_TIERRA_SK, g = airPalabraSK('arriba', '¡ARRIBA'); return [
  [A.A, 'fila', [120, 84, 7.5, 24, 400, 0], { lado: 'abajo' }],
  [A.humo - 1.35, 'humo', [X, 150, 7.5, 22, 330, 0], { tierra: 1, lado: 'arriba' }],
  [A.esaire - .2, 'esaire', [98, 132, 5.35, 20, 520, 66], { lado: 'abajo' }],
  [A.paraque - .16, 'paraque', [245, 94, 9.6, 24, 330, 0], { lado: 'arriba' }],
  [A.metermas - .16, 'metermas', [X, 150, 5.35, 230, 150, 0], { tierra: 1, lado: 'abajo' }],
  [A.sequeda - .1, 'sequeda', [X - 4, 150, 8.55, 24, 330, 0], { tierra: 1, lado: 'arriba' }],
  [A.sequedaE + .25, 'piensa', [120, 84, 5.35, 26, 440, 0], { lado: 'arriba' }],
  [A.dormido - .12, 'Bruto', null, { cara: 'bruto', lado: 'abajo', sube: -56 }],
  [A.llora - .1, 'llora', [X, 150, 7.5, 22, 330, 0], { tierra: 1, lado: 'arriba' }],
  [A.decadas - .15, 'decadas', [-14, 112, 7.5, 34, 240, 16], { lado: 'abajo' }],
  [A.aro - .04, 'sopla', [190, 120, 4.27, 30, 390, 0], { lado: 'abajo' }],
  [A.aro + 3.5, 'aroSube', [120, 84, 5.35, 26, 400, 0], { lado: 'abajo' }],
  [A.aro + 5.0, 'Cuatro', null, { cara: 'cuatro', lado: 'abajo' }],
  [A.pfff - .05, 'pfff', [X - 6, 150, 7.5, 22, 290, 0], { tierra: 1, lado: 'arriba' }],
  [A.otravez - .45, 'Otra', null, { cara: 'otraVez', lado: 'abajo', sube: -56, ep: 6.4 }],
  [A.otravezE + .4, 'vuelven', [X - 8, 150, 7.5, 22, 290, 0], { tierra: 1, lado: 'arriba' }],
  [A.charcos, 'escalera', [220, 96, 6.4, 34, 340, 0], {}],
  [A.charcos + 2.35, 'cubo', [240, 96, 7.5, 34, 350, 0], {}],
  [A.charcos + 4.15, 'almohada', [206, 96, 6.4, 34, 340, 0], {}],
  [A.estira - .1, 'estira', [112, 132, 4.27, 40, 400, 30], { lado: 'abajo' }],
  [g - .08, 'grita', [112, 132, 6.4, 90, 556, 10], { lado: 'abajo' }],
  [A.peligro - .22, 'peligro', [120, 84, 6.4, 24, 390, 0], { lado: 'abajo' }],
  [A.grita - .3, 'Tara', null, { cara: 'tara', lado: 'abajo', sube: -56, ep: 4.5 }],
  [A.caso - .16, 'caso', [98, 132, 5.35, 20, 520, 50], { lado: 'abajo' }],
  [A.anos - .16, 'Neto', null, { cara: 'neto', lado: 'abajo', sube: -28 }],
  [A.cuenta - .12, 'cuenta', [120, 84, 6.4, 24, 390, 0], { lado: 'abajo' }],
  [A.oye + .5, 'examen', [112, 132, 5.35, 70, 500, 8], { lado: 'abajo' }],
  [A.quetal - .15, 'Quetal', null, { cara: 'queTal', lado: 'abajo', sube: -56, ep: 6.4 }],
  [A.quien - .16, 'quien', [112, 132, 5.35, 70, 500, 8], { lado: 'abajo' }],
  [A.lamano - .16, 'Lamano', null, { cara: 'laMano', lado: 'abajo', sube: -56, ep: 6.6 }],
  [A.nunca - .1, 'nunca', [112, 132, 6.4, 90, 540, 8], { lado: 'abajo' }],
  [A.acompana - .2, 'Acompana', null, { cara: 'acompana', lado: 'abajo', sube: -56, ep: 6.2 }],
  [A.prueba, 'rasca', [-112, 120, 4.27, 44, 340, 0], {}],
  [A.saluda - .1, 'saluda', [-120, 120, 5.35, 60, 460, 26], {}],
  [A.llama - .02, 'llama', [186, 120, 4.27, 44, 340, 0], {}],
  [A.galleta - .1, 'galleta', [180, 120, 5.35, 66, 500, 0], {}],
  [A.galleta + 1.95, 'corre', [130, 84, 5.35, 26, 380, 0], {}],
  [A.barro - .1, 'barro', [150, 120, 4.27, 26, 330, 0], {}],
  [A.acompanado - .3, 'acompanado', [190, 112, 7.5, 22, 330, 0], { lado: 'arriba' }],
  [A.siesta - .1, 'siesta', [120, 84, 5.35, 26, 440, 0], { lado: 'arriba' }],
  [A.dieciseis - .3, 'dieciseis', [206, 96, 8.55, 24, 330, 0], { lado: 'arriba' }],
  [A.runas - .05, 'runas', [186, 110, 5.35, 40, 390, 0], { noche: 1 }]]; }
function airPlanoSK(t) { const L = airPlanosSK(); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, o] = L[i]; return { n, a, b: i < L.length - 1 ? L[i + 1][0] : SKAIR.END, A, i, e: t - a, ...(o || {}) }; }

/* =====================================================================
   1 · QUIÉN ESTÁ
   ===================================================================== */
/* SKI con lo suyo: la bruma detrás, su luz, la cara y el vaho */
function airSkiSK(P, t, D, x, z, q = {}) { luzHaloSK(P, x, z, t, q.halo || {}); const R = ski13SK(P, t, x, z, { ...skiEstadoSK(t), ...D.opcSK(x, z), dir: 1, ...q }); if (!q.sinCara) luzCaraSK(R, t, { k: .5 }); if (q.vaho !== false) sk13VahoSK(P, t, R, { escala: q.escVaho ?? 1.25 }); return R; }
function airPeqSK(P, t, D, id, x, z, q = {}) { return peqSK(P, t, id, x, z, { ...luzActorSK(x, z, t, { alto: 20 + (q.y || 0) }), ...q }); }
/* los cuatro en fila. De frente, de izquierda a derecha: Bruto, Merma, Neto, Tara (como en el primer plano del aro); de espaldas, al revés. q: opciones, o (id) → opciones */
const AIR_FILA_SK = { bruto: -78, merma: -26, neto: 18, tara: 66 }, AIR_IDS_SK = ['bruto', 'merma', 'neto', 'tara'];
function airFilaSK(P, t, D, X, Z, q, o = {}) { const R = {}; for (const id of AIR_IDS_SK) { const e = typeof q === 'function' ? q(id) : q; if (!e) continue; const x = X + AIR_FILA_SK[id] * (o.atras ? -1 : 1) * (o.k ?? 1) + (e.dx || 0), z = Z + (id === 'merma' ? -7 : id === 'neto' ? 4 : 0) * (o.atras ? -1 : 1) + (e.dz || 0); R[id] = airPeqSK(P, t, D, id, x, z, e); } return R; }
/* de espaldas, con la cabeza hacia arriba: donde está él */
const airAtrasSK = (q = {}) => id => ({ vista: 'espalda', anim: 'mira', ...(typeof q === 'function' ? q(id) : q) });
/* cuántas runas: mientras habla Grímr, y al final un buen rato, latiendo despacio */
function airRunaSK(t) { const A = SKAIR; let k = 0; for (const [a, b] of [[A.peligro, A.peligroE], [A.horas, A.horasE]]) k = Math.max(k, b13Tr(t, a - .1, a + .12) * (1 - b13Tr(t, b + .25, b + .7))); if (t > A.runas - .4) k = Math.max(k, b13Tr(t, A.runas - .4, A.runas + .5) * (.86 + .14 * Math.sin((t - A.runas) * 2.4))); return k; }
const airRunasSK = t => { const k = airRunaSK(t); return k > .05 ? { runas: k } : {}; };

/* =====================================================================
   2 · LO QUE HACE CADA PLANO
   ===================================================================== */
const AIR_SKI_LADO_SK = [98, 132], AIR_SKI_FONDO_SK = [120, 196], AIR_ATRAS_SK = [120, 84], AIR_FRENTE_SK = [AIR_TIERRA_SK, 150];
const airDetrasSK = (P, t, D, q) => airFilaSK(P, t, D, AIR_ATRAS_SK[0], AIR_ATRAS_SK[1], airAtrasSK(q), { atras: 1 });
const airDelanteSK = (P, t, D, q, o) => airFilaSK(P, t, D, AIR_FRENTE_SK[0], AIR_FRENTE_SK[1], q, o);
/* hacia dónde miran de frente: a la cabeza del gigante, arriba y a la izquierda; con el vaho, un poco más allá */
const AIR_ARRIBA_SK = [-.5, .95];
const AIR_HACE_SK = {
  /* 1 · nadie sabe empezar */
  fila(P, t, D) { airSkiSK(P, t, D, ...AIR_SKI_FONDO_SK, { anim: 'mira4', vista: 'frente' }); const e = t - SKAIR.fila; airDetrasSK(P, t, D, id => id === 'tara' && airEnSK(t, SKAIR.fila + .9, SKAIR.fila + 2.1) ? { vista: 'tres4atras', dir: 1, anim: 'mirando', hacia: 0 } : id === 'neto' && e > 1.3 && e < 2.2 ? { vista: 'tres4atras', dir: -1, anim: 'mirando', hacia: 0 } : id === 'bruto' && e > 1.9 ? { vista: 'tres4atras', dir: -1, anim: 'mirando', hacia: 0 } : {}); },
  humo(P, t, D) { const v = vahoSK(t)[0], u = v ? v.u : 0, m = [-.5 + .9 * b13Su(u * 1.4), .95]; airDelanteSK(P, t, D, id => ({ vista: 'frente', anim: id === 'neto' && t > SKAIR.humo - .1 && t < SKAIR.humoE ? 'habla' : 'mira', mira: m })); /* la nubecita, que les llega de fuera de cuadro */ sk13VahoSK(P, t, { boca: [AIR_FRENTE_SK[0] - 112, 74, 176], vista: 'tres4', dir: 1, k: 1 }, { escala: 1.7 }); },
  esaire(P, t, D) { airSkiSK(P, t, D, ...AIR_SKI_LADO_SK, { anim: 'mira4' }); },
  paraque(P, t, D) { const A = SKAIR; airPeqSK(P, t, D, 'neto', 236, 98, { dir: -1, anim: t > A.paraqueE - .5 ? 'asiente' : 'mira' }); airPeqSK(P, t, D, 'tara', 288, 94, { dir: -1, anim: t < A.paraqueE ? 'habla' : 'mira', mira: AIR_ARRIBA_SK }); airPeqSK(P, t, D, 'merma', 196, 88, { dir: -1, anim: 'mira' }); },
  /* por encima de su hombro: los cuatro, ahí abajo. La nube del «más» es de hablar (no está en respirosSK: no suena) */
  metermas(P, t, D) { const [X, Z] = AIR_FRENTE_SK, z = 60, u = (t - SKAIR.metermas + .12) / 2.8; airFilaSK(P, t, D, X + 42, Z, { vista: 'frente', anim: 'mira', mira: [-.6 + .5 * b13Su(u * 2), .95] }); const R = airSkiSK(P, t, D, X - 70, z, { vista: 'espalda', anim: 'reposo', vaho: false }); sk13VahoSK(P, t, { ...R, boca: [R.boca[0] + 14, R.boca[1] - 12, z + 30], vista: 'tres4', dir: 1 }, { L: u > 0 && u < 1 ? [{ u, f: 1, id: 901 }] : [], escala: 1.7 }); },
  sequeda(P, t, D) { const A = SKAIR; airDelanteSK(P, t, D, id => id === 'neto' ? { vista: 'frente', anim: 'habla', mira: AIR_ARRIBA_SK, dz: -14 } : id === 'bruto' ? { vista: 'frente', anim: 'mira', cabeza: 20 } : { vista: 'frente', anim: 'mirando', hacia: id === 'tara' ? -1 : 1 }); },
  piensa(P, t, D) { const A = SKAIR; airSkiSK(P, t, D, ...AIR_SKI_FONDO_SK, t < A.nolose - .1 ? { anim: 'piensa13', dur: 0, i: Math.floor((t - A.sequedaE) / .3) % 10 } : { anim: 'nadaQueDecir', t0: A.nolose - .1 }); airDetrasSK(P, t, D); },
  llora(P, t, D) { const A = SKAIR, la = t > A.lacaja - .25; airDelanteSK(P, t, D, id => id === 'bruto' ? { vista: 'frente', anim: 'llora', habla: false } : id === 'neto' ? { vista: 'frente', dx: 10, anim: la ? 'habla' : 'mirando', hacia: -1, ...(la ? { vista: 'tres4', dir: 1 } : {}) } : id === 'tara' ? { vista: 'frente', dx: 12, anim: 'aguantaRisa' } : { vista: 'frente', dx: 8, dz: -10, anim: 'mirando', hacia: -1 }); },
  decadas(P, t, D) { pliego13SK(P, t, -14, 112, { ...luzActorSK(-14, 112, t), anim: 'quieto', dir: 1 }); },
  /* el aro */
  sopla(P, t, D) { const R = airSkiSK(P, t, D, ...AIR_SKI_LADO_SK, { anim: 'soplaAro' }), q = aroSK(t, 'ski'), B = R.boca; if (q) { const m = b13Su(q.u * 2.1); airAroSK(P, t, B[0] + 14 + 118 * m, B[1] + 12 * m, 116, q, { r: 7 + 50 * q.r, ancho: .56 + .1 * m }); }
    for (const [id, x, z] of [['bruto', 246, 104], ['neto', 292, 96], ['tara', 332, 102], ['merma', 202, 92]]) airPeqSK(P, t, D, id, x, z, { dir: -1, anim: 'boquiabierto', antes: id === 'bruto' ? 'solloza' : 'mira', t0: SKAIR.aro + 2.25 + { bruto: .25, neto: .16, tara: .08, merma: 0 }[id] }); },
  /* de frente y enorme: SKI, dentro del aro */
  aroSube(P, t, D) { const R = airSkiSK(P, t, D, ...AIR_SKI_FONDO_SK, { anim: 'mira4', vista: 'frente', vaho: false }), q = aroSK(t, 'ski'); if (q) airAroSK(P, t, 120, 112 + 16 * q.sube, 140, q, { r: 24 + 53 * q.r, ancho: 1 }); airDetrasSK(P, t, D, { anim: 'pasmo' }); },
  pfff(P, t, D) { airDelanteSK(P, t, D, { vista: 'frente', anim: 'pfff', antes: 'pasmo' }); },
  vuelven(P, t, D) { const A = SKAIR; airDelanteSK(P, t, D, id => id === 'merma' ? { vista: 'frente', anim: 'mira' } : { vista: 'frente', anim: 'giraA', antes: 'nada', t0: A.vuelven + { neto: 0, tara: .16, bruto: .42 }[id], hacia: id === 'bruto' ? 1 : -1 }); },
  /* 2 · los charcos: jugando, sin mirar */
  escalera(P, t, D) { const t0 = airEscaleraSK(), e = t - t0, X = 196, u = e < 0 ? 0 : peqHechoSK(t, t0, .4), C = peqCharcoSK(P, t, 'tara', X, 100, { ...luzActorSK(X, 100, t), u, a: 90, corre: e < 0 ? 1 : 0 });
    const s = b13Cl((e - .1) / 1.1) * 3, n = Math.min(2, Math.floor(s)), f = s - Math.floor(s), q = C.pasos; let p = [b13Keys([[-1.2, X - 150], [0, X - 24]], e, true), 0, 100], y = 0; if (e > .1) { const a = n ? q[n - 1] : [X - 24, 0, 100], b = q[n], k = s >= 3 ? 1 : b13Su(f * 1.5); p = [a[0] + (b[0] - a[0]) * k, 0, 100]; y = a[1] + (b[1] - a[1]) * k + 7 * Math.sin(Math.PI * k); }
    airPeqSK(P, t, D, 'tara', p[0], 99, { y, anim: e < 0 ? 'corre' : s < 3 ? 'juega' : 'rie', dir: 1, vista: e < .1 ? 'lado' : 'tres4' }); airSkiSK(P, t, D, 300, 196, { anim: 'mira4', dir: -1 }); },
  cubo(P, t, D) { const t0 = airCuboSK(), e = t - t0, u = e < 0 ? 0 : peqHechoSK(t, t0, .4), X = 244, C = peqCharcoSK(P, t, 'neto', X, 100, { ...luzActorSK(X, 100, t), u, corre: e < 0 ? .4 : 0 }), x = b13Keys([[-.6, X - 44], [0, X - 26], [.1, X - 22], [.42, X]], e), y = e < .1 ? 0 : e < .42 ? 20 * b13Su((e - .1) / .3) + 9 * Math.sin(Math.PI * b13Cl((e - .1) / .32)) : C.cima[1] - .5; airPeqSK(P, t, D, 'neto', x, 99, { y, anim: e < .42 ? 'desliza' : 'reposo', dir: 1 }); airSkiSK(P, t, D, 160, 196, { anim: 'mira4' }); },
  almohada(P, t, D) { const t0 = airAlmohadaSK(), cae = t0 - .5, e = t - t0, u = e < 0 ? 0 : peqHechoSK(t, t0, .34), X = 214, C = peqCharcoSK(P, t, 'bruto', X, 100, { ...luzActorSK(X, 100, t), u, hunde: .5 * b13Tr(e, .1, .3), corre: 0 }); airPeqSK(P, t, D, 'bruto', X - 6, 99, { y: e < 0 ? 0 : Math.min(10, 10 * e / .2), anim: 'caeRedondo', antes: 'reposo', t0: cae, dir: 1 }); airSkiSK(P, t, D, 110, 196, { anim: 'mira4' }); },
  estira(P, t, D) { const A = SKAIR; airSkiSK(P, t, D, ...AIR_SKI_LADO_SK, t > A.estira + .3 ? { anim: 'mandon', i: Math.floor((t - A.estira) / .32) % 6 } : { anim: 'mira4' }); airTaraJuegaSK(P, t, D); },
  grita(P, t, D) { const to = airTortaSK(), g = airPalabraSK('arriba', '¡ARRIBA'); airSkiSK(P, t, D, ...AIR_SKI_LADO_SK, t >= to - .4 ? { anim: 'manotazo', t0: to - .4 } : { anim: 'mandon', i: 6 + Math.floor((t - g + .08) / .16) % 4 }); airTaraJuegaSK(P, t, D); },
  peligro(P, t, D) { airSkiSK(P, t, D, ...AIR_SKI_FONDO_SK, { anim: 'manotazo', i: 10, ...airRunasSK(t) }); airDetrasSK(P, t, D, { anim: 'pasmo' }); },
  /* «para que me haga caso»… y la mano se encoge de hombros */
  caso(P, t, D) { const c = airPalabraSK('caso', 'caso') + .1; airManoSK(P, t, airSkiSK(P, t, D, ...AIR_SKI_LADO_SK, t < c ? { anim: 'mandon', i: Math.floor((t - SKAIR.caso) / .32 + 8) % 2 } : { anim: 'rasca', i: 0, ...(t > c + .3 ? { expr: 'abajo' } : {}) }), t < c ? 0 : .8); },
  cuenta(P, t, D) { const A = SKAIR; airSkiSK(P, t, D, ...AIR_SKI_FONDO_SK, { anim: 'examen', i: airDedoSK(t) }); airDetrasSK(P, t, D, { anim: 'fila' }); },
  examen(P, t, D) { airSkiSK(P, t, D, ...AIR_SKI_LADO_SK, { anim: 'examen', i: airDedoSK(t) }); },
  quien(P, t, D) { airSkiSK(P, t, D, ...AIR_SKI_LADO_SK, { anim: 'examen', i: 13 }); },
  /* no se lo ha preguntado nunca: abre la boca, no sale nada, y se mira la mano */
  nunca(P, t, D) { const n = SKAIR.nunca; airManoSK(P, t, airSkiSK(P, t, D, ...AIR_SKI_LADO_SK, t < n + .85 ? { anim: 'nadaQueDecir', i: t < n + .1 ? 7 : 0 } : { anim: 'rasca', i: airEnSK(t, n + 1.55, n + 1.75) || airEnSK(t, n + 1.9, n + 2.05) ? 2 : 0, expr: airEnSK(t, n + 1.3, n + 1.42) ? 'parpadeo' : 'abajo' }), t < n + .85 ? 0 : .8); },
  /* 3 · la prueba. Va de izquierda a derecha: la cabra, el caño, el tarro, las galletas, y al barro */
  rasca(P, t, D) { const A = SKAIR, r = airRascaSK(), q = airTiraSK(t, 0); airBruscaSK(P, t, D, -150, 126, { anim: t > r ? 'rascada' : 'quieta', dir: -1 }); airManoSK(P, t, airSkiSK(P, t, D, q.x, 120, { dir: -1, ...(q.u <= 0 ? { anim: 'miraManos', i: 9 } : q.u < 1 ? { anim: 'llevado', recorrido: q.rec } : { anim: 'rasca', t0: r }) })); },
  saluda(P, t, D) { airCanoSK(P, t, -62, 158, 122); const R = airManoSK(P, t, airSkiSK(P, t, D, -132, 120, { anim: 'saluda' }), .9); airOndasSK(P, t, R.manoD); },
  llama(P, t, D) { const q = airTiraSK(t, 1); airTarrosSK(P, t, D); airManoSK(P, t, airSkiSK(P, t, D, q.x, 120, q.u < 1 ? { anim: 'llevado', recorrido: q.rec } : { anim: 'llama', t0: airToctocSK()[0] - .26 })); },
  galleta(P, t, D) { const t0 = airRobaSK() - .45, i = Math.min(9, Math.max(0, Math.floor((t - t0) / .15))), x = 205; airTarrosSK(P, t, D); airBruscaSK(P, t, D, x - 130, 128, { anim: t < airComeSK() - .5 ? 'quieta' : 'galleta', dir: 1, t0: airComeSK() - .5 }); const d = i > 4 ? -1 : 1, R = airManoSK(P, t, airSkiSK(P, t, D, x, 120, { anim: 'roba', i, dir: d })), o = [, , [2, 1], [3, 9.5], [3, 9.5], [3, 8.5], [2, 5], [2, 5], [2, 5]][i]; if (o && t < airComeSK()) airGalletaSK(P, R.manoD[0] + d * o[0] * SKI.cell, R.manoD[1] + o[1] * SKI.cell, 119); airMigasSK(P, t, R.manoD, airComeSK()); },
  corre(P, t, D) { const q = airTiraSK(t, 2); airManoSK(P, t, airSkiSK(P, t, D, q.x, 150, { anim: 'llevado', recorrido: q.rec })); airDetrasSK(P, t, D, id => ({ anim: 'mira', cabeza: -b13Cl((q.x - 130) / 160, -1, 1) * 50 })); },
  barro(P, t, D) { const b = airBarroSK(), q = airTiraSK(t, 3), cae = t >= b - .13, R = airSkiSK(P, t, D, q.x, 120, cae ? { anim: 'caraBarro', t0: b - .13, vaho: false, sinCara: 1 } : { anim: 'llevado', recorrido: q.rec }); if (!cae) airManoSK(P, t, R); airSalpicaSK(P, t, 160, 118, b); },
  acompanado(P, t, D) { const A = SKAIR; airSkiSK(P, t, D, 150, 120, { anim: 'caraBarro', i: 99, vaho: false, sinCara: 1 }); airPeqSK(P, t, D, 'neto', b13Keys([[A.acompanadoE - .3, 330], [A.seguido - .1, 236]], t), 100, { dir: -1, anim: t < A.seguido - .1 ? 'desliza' : 'corrige' }); },
  /* 4 · Grímr */
  siesta(P, t, D) { airSkiSK(P, t, D, ...AIR_SKI_FONDO_SK, { anim: 'mira4', vista: 'frente', ...airRunasSK(t) }); const [X, Z] = AIR_ATRAS_SK; airDetrasSK(P, t, D, id => id === 'bruto' ? null : {}); airSiestaSK(P, t, D, X + 80, Z); },
  dieciseis(P, t, D) { airSiestaSK(P, t, D, 184, 102); airPeqSK(P, t, D, 'neto', 242, 94, { dir: -1, anim: 'corrige', mira: AIR_ARRIBA_SK }); },
  runas(P, t, D) { const A = SKAIR, R = airSkiSK(P, t, D, 100, 130, { anim: 'mira4', ...airRunasSK(t) }), k = airRunaSK(t); if (R.cara) luzFocoSK(R.cara[0] + 4, R.cara[1], R.cara[2] - 4, 120, { col: [255, 190, 104], k: .5 * k, aire: .34 * k, colAire: LUZ_COL_SK.ambar }); airSiestaSK(P, t, D, 196, 106); for (const [id, x, d] of [['neto', 250, .5], ['tara', 288, 1.3]]) airPeqSK(P, t, D, id, x, 98, { anim: t > A.runas + d ? 'duerme' : 'reposo', dir: -1 }); airPeqSK(P, t, D, 'merma', 152, 92, { anim: 'mira', dir: -1 }); } };
/* Tara, al fondo, sube y baja por su escalera mientras él manda. No la mira nadie, y ella tampoco */
function airTaraJuegaSK(P, t, D) { const X = 232, Z = 172, C = peqCharcoSK(P, t, 'tara', X, Z, { ...luzActorSK(X, Z, t), u: 1, a: 90 }), T = .5, f = ((t - SKAIR.estira) / T % 4 + 4) % 4, i = Math.floor(f), k = b13Su((f - i) * 1.4), H_ = [[X - 26, 0], ...C.pasos.map(q => [q[0], q[1]])], L = [0, 1, 2, 3, 2], a = [H_[0], H_[1], H_[2], H_[3]][i], b = i < 3 ? H_[i + 1] : H_[0]; airPeqSK(P, t, D, 'tara', a[0] + (b[0] - a[0]) * k, Z - 1, { y: a[1] + (b[1] - a[1]) * k + (i < 3 ? 7 : 22) * Math.sin(Math.PI * k), anim: 'juega', dir: i < 3 ? 1 : -1 }); }
/* Bruto, a la siesta en su almohada */
function airSiestaSK(P, t, D, x, z, q = {}) { peqCharcoSK(P, t, 'bruto', x, z + 1, { u: 1, hunde: .5, ...luzActorSK(x, z, t) }); return airPeqSK(P, t, D, 'bruto', x, z, { y: 10, anim: 'tumbado', dir: -1, ...q }); }
/* LA MANO: es la que manda, así que se la ve: un resplandor violeta por detrás del brazo */
function airManoSK(P, t, R, k = .5) { if (R && R.manoD && R.hombroD) luzManoSK(P, t, [R.hombroD, R.manoD], { k, w: 18 }); return R; }
/* un caño que cuelga: al que se saluda. No contesta */
function airCanoLzSK() { return utiCacheSK('airCano', () => { const w = 46, h = 150, [c, g] = utiLzSK(w + 4, h + 4), M = [[34, 34, 66], [54, 56, 100], [80, 84, 136], [114, 120, 172], [158, 166, 208]]; utiPixSK(g, 2, 2, w, h, (x, y) => { const X = x - 2, Y = y - 2, u = (X + .5 - w / 2) / (w / 2), bo = h - 12, ce = 5 * Math.sqrt(Math.max(0, 1 - u * u)); if (Y < bo - 12) { if (Math.abs(u) > .84) return null; const v = u / .84; return utiRampaSK(M, .5 - v * .42 + (v < -.86 ? -.3 : 0) + (Y % 46 > 42 ? -.18 : 0), x, y, .7); } const yb = bo - 5 + ce, ya = bo - 5 - ce; if (Y > yb + 2) return null; if (Y > ya + 1 && Y < yb - 1 && Math.abs(u) < .88) return M[0].map(q => q * .55 | 0); return utiRampaSK(M, .72 - u * .4, x, y, .7); }); utiContornoSK(c, [18, 16, 40]); return utiEtqSK(c, 1.3, (w + 4) / 2, h - 8); }); }
function airCanoSK(P, t, x, alto, z) { utiEnMundoSK(P, airCanoLzSK(), x, alto, z, { ...luzActorSK(x, z, t, { alto }) }); }
/* EL ARO: un rosco de nubes pequeñas, con el blanco y las sombras del vaho de siempre; ruedan despacio hacia dentro, como en los aros de humo. (x, alto, z): el centro. q: el de aroSK. o.r: el radio, en cm · o.ancho: cuánto se le ve de frente (1: redondo).
   Se deshace por trozos: cada nube encoge a su hora y se va un poco hacia arriba */
const AIR_ARO_SK = {}, AIR_ARO_COL_SK = [[122, 128, 198], [166, 176, 222], [212, 220, 242], [250, 251, 255]];
function airAroSK(P, t, x, alto, z, q, o = {}) { const cm = SKI.cell / 2, N = 72, an = o.ancho ?? 1, rx = o.r * an / cm, ry = o.r / cm, gordo = (o.gordo ?? 1) * (3 + 5.2 * Math.min(1, o.r / 60)) / cm, des = b13Tr(q.u, .53, 1), B = [];
  for (let i = 0; i < N; i++) { const h = hsh(i, 21), a = (i + .4 * (h - .5)) / N * 6.2832 + t * .16, vive = 1 - b13Su((des * 1.5 - h * .7) / .55); if (vive < .06) continue; const ro = .5 + .5 * Math.sin(t * 2.6 + i * 2.4), p = 1 + (ro - .5) * .1, r = gordo * (.62 + .3 * hsh(i, 22) + .22 * (.5 + .5 * Math.sin(i * .87 + 1)) + .1 * ro) * (an < .9 ? .82 + .18 * Math.abs(Math.sin(a)) : 1) * (.35 + .65 * vive); B.push([Math.cos(a) * rx * p, Math.sin(a) * ry * p - (1 - vive) * 14 / cm * h - des * 5 * Math.sin(i * 1.7), r]); }
  if (!B.length) return; const m = Math.ceil(gordo * 1.5) + 2, W2 = Math.ceil(rx * 1.06) + m, H2 = Math.ceil(ry * 1.06) + m + (des > 0 ? Math.ceil(14 / cm) : 0), w = W2 * 2 + 1, h = H2 * 2 + 1; luzFocoSK(x, alto, z, o.r * 1.9 + 16, { col: [216, 220, 255], k: .42 * q.a, aire: .16 * q.a, colAire: [176, 172, 255], actor: 0 });
  P(z, () => { if (z - CAM.z < 20) return; let c = AIR_ARO_SK.c; if (!c || c.width < w || c.height < h) { c = AIR_ARO_SK.c = mk(Math.max(w, c ? c.width : 180), Math.max(h, c ? c.height : 180)); AIR_ARO_SK.g = c.getContext('2d'); } const g = AIR_ARO_SK.g, im = g.createImageData(w, h), d = im.data, D1 = new Float32Array(w * h).fill(9), D2 = new Float32Array(w * h).fill(9);
    for (const [X, Y, r] of B) for (let j = Math.max(0, Math.floor(Y + H2 - r - 1)); j <= Math.min(h - 1, Y + H2 + r + 1); j++) for (let i = Math.max(0, Math.floor(X + W2 - r - 1)); i <= Math.min(w - 1, X + W2 + r + 1); i++) { const k = j * w + i, a = i - W2 - X, b = j - H2 - Y; D1[k] = Math.min(D1[k], Math.hypot(a, b) - r); D2[k] = Math.min(D2[k], Math.hypot(a + r * .2, b + r * .3) - r * .72); }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, e = D1[k]; if (e > 0) continue; const by = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][(j & 3) * 4 + (i & 3)] / 16, l = D2[k] / gordo; if (e > -1.2 && by > .7) continue; const n = l < -.28 + .2 * by ? 3 : l < .02 + .22 * by ? 2 : e < -1.3 ? 1 : 0, C = AIR_ARO_COL_SK[n], f = k * 4; d[f] = C[0]; d[f + 1] = C[1]; d[f + 2] = C[2]; d[f + 3] = [150, 200, 232, 250][n]; }
    g.clearRect(0, 0, c.width, c.height); g.putImageData(im, 0, 0); const p = toPx(PJ(x, -alto, z)), s = Math.max(1, Math.round(cm * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = Math.min(1, q.u * 14) * (1 - .5 * b13Tr(q.u, .8, 1)); ctx.drawImage(c, 0, 0, w, h, Math.round(p[0] - w * s / 2), Math.round(p[1] - h * s / 2), w * s, h * s); ctx.restore(); T0(); }); }
/* LOS TIRONES: [desde, hasta, x0, x1]. La mano tira, él se queda, ella vuelve a tirar; los pies van con lo recorrido */
const airTirasSK = () => { const A = SKAIR; return [[A.prueba + .55, airRascaSK() - .05, -14, -80], [A.llama, airToctocSK()[0] - .28, 60, 150], [A.galleta + 1.95, A.barro - .1, -30, 330], [A.barro - .1, airBarroSK() - .13, -20, 120]]; }, AIR_PASO_SK = 67.6;   /* cm por zancada: cuatro cuadros de «llevado» */
function airTiraSK(t, n) { const [a, b, x0, x1] = airTirasSK()[n], L = Math.abs(x1 - x0), N = Math.max(1, Math.round(L / AIR_PASO_SK)), u = airUSK(t, a, b), k = u - .75 * Math.sin(u * N * 6.2832) / (N * 6.2832); return { u: t < a ? 0 : t >= b ? 1 : Math.max(1e-6, u), x: x0 + (x1 - x0) * k, rec: L * k }; }
/* cuándo pisa */
function airPasosSK() { const O = []; airTirasSK().forEach(([a, b, x0, x1], n) => { const N = Math.max(1, Math.round(Math.abs(x1 - x0) / AIR_PASO_SK)); for (let i = 0; i < N; i++) O.push(+(a + (b - a) * (i + .5) / N).toFixed(3)); }); return O; }
/* lo que lleva la mano: la galleta, a píxeles de medio SKI. Y las migas, y las rayitas de saludar */
function airPixSK(P, x, alto, z, fn) { P(z, () => { if (z - CAM.z < 20) return; const p = toPx(PJ(x, -alto, z)), s = Math.max(1, Math.round(SKI.cell / 2 * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); fn((i, j, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(p[0] / s + i) * s, Math.round(p[1] / s + j) * s, w * s, h * s); }); ctx.restore(); T0(); }); }
const AIR_GALLETA_SK = ['...ooooo...', '..obbbbbo..', '.obbcbbbbo.', 'obbbbbbcbdo', 'obcbbbbbbdo', 'obbbbcbbbdo', 'obbbbbbbcdo', 'obbcbbbbddo', '.obbbbcbdo.', '..odddddo..', '...ooooo...'], AIR_GCOL_SK = { o: '#3a2032', b: '#e8b070', c: '#5c3226', d: '#b87848' };
function airGalletaSK(P, x, alto, z) { airPixSK(P, x, alto, z, r => AIR_GALLETA_SK.forEach((l, j) => { for (let i = 0; i < l.length; i++) if (l[i] !== '.') r(i - 5, j - 5, 1, 1, AIR_GCOL_SK[l[i]]); })); }
function airMigasSK(P, t, M, t0) { const e = t - t0; if (e < 0 || e > .6 || !M) return; airPixSK(P, M[0] - 10, M[1] + 6, 118, r => { for (let i = 0; i < 9; i++) { const vx = (hsh(i, 31) - .5) * 34, vy = -14 - 22 * hsh(i, 32); r(Math.round(vx * e), Math.round(vy * e + 90 * e * e), 1 + (i % 3 === 0), 1, i % 2 ? '#e8b070' : '#b87848'); } }); }
function airOndasSK(P, t, M) { if (!M) return; const f = Math.floor(t * 8) % 2; airPixSK(P, M[0], M[1] + 4, 118, r => { for (const [R, a0, a1] of [[15 + f * 2, -.95, .35], [21 + f * 2, -.8, .2]]) for (let a = a0; a < a1; a += .5 / R) r(Math.round(Math.cos(a) * R), Math.round(Math.sin(a) * R), 1, 1, R < 18 ? 'rgb(226,220,255)' : 'rgb(160,150,226)'); }); }
/* qué dedo toca: tres mientras ensaya, y luego uno por cada cosa que sabe */
function airDedoSK(t) { const A = SKAIR, L = t < A.oye - .1 ? [A.cuenta + .4, A.cuenta + .9, A.cuenta + 1.4] : airCosasSK(); let n = 0; for (const a of L) if (t >= a) n++; const s = Math.floor((t - A.cuenta + 9) / .3) % 4; return Math.max(0, n - 1) * 4 + (n ? s : 3); }
const airCosasSK = () => ['Oye', 'Se endurece', 'Se me nota', 'Y se acuerda'].map(s => airPalabraSK('oye', s));
function airBruscaSK(P, t, D, x, z, q) { return brusca13SK(P, t, x, z, { ...luzActorSK(x, z, t), ...q }); }
/* las cajas de la orilla: en la baja, un tarro; en la alta, las galletas */
function airCajaLzSK(w, h) { return utiCacheSK('airCaja|' + w + '|' + h, () => { const [c, g] = utiLzSK(w + 4, h + 4), M = [[58, 44, 62], [92, 68, 74], [132, 98, 86], [172, 134, 104], [208, 172, 132]]; utiPixSK(g, 2, 2, w, h, (x, y) => { const X = x - 2, Y = y - 2, ta = Math.floor(Y / 11), j = Y % 11; if (X < 5 || X > w - 6) return utiRampaSK(M, .62 - (X > w - 6 ? .24 : 0) + (hsh(X, Math.floor(Y / 5)) - .5) * .12 - (X === 4 || X === w - 6 ? .3 : 0), x, y, .7); return utiRampaSK(M, .56 - X / w * .26 + (hsh(Math.floor(X / 7), Y + ta * 31) - .5) * .16 - (j === 0 ? .4 : j === 1 ? -.16 : 0), x, y, .7); }); for (const [X, Y] of [[4, 6], [w - 2, 6], [4, h - 5], [w - 2, h - 5]]) utiRSK(g, X, Y, 1, 1, '#e8dcc0'); utiContornoSK(c, [30, 22, 40]); return utiEtqSK(c, 1.3, (w + 4) / 2, h + 3); }); }
function airTarrosSK(P, t, D) { const x = 206, z = 128, lz = luzActorSK(x, z, t), [a, b] = airToctocSK(), e = t > b ? t - b : t > a ? t - a : 9, tb = e < .3 ? Math.sin(e * 60) * .05 * (1 - e / .3) : 0; utiEnMundoSK(P, airCajaLzSK(44, 30), x, 0, z, { ...lz }); utiTarroSK(P, t, 'tara', x, 40, z - 1, { etq: false, rot: tb, ...lz }); utiEnMundoSK(P, airCajaLzSK(38, 54), 266, 0, z, { ...lz }); utiGalletasSK(P, t, 266, 71, z - 1, { n: t < airRobaSK() ? 4 : 3, ...lz }); }
/* el barro que salta */
function airSalpicaSK(P, t, x, z, t0) { const e = t - t0; if (e < 0 || e > .9) return; P(z - 20, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const s = PS(z) * U, c = Math.max(1, Math.round(SKI.cell * s)); for (let i = 0; i < 26; i++) { const a = hsh(i, 3), v = 90 + 130 * hsh(i, 5), an = Math.PI * (.1 + .8 * a), X = x + (hsh(i, 9) - .5) * 50 + Math.cos(an) * v * e, Y = Math.sin(an) * v * e - 260 * e * e; if (Y < 0) continue; const p = toPx(PJ(X, -Y, z)), n = hsh(i, 7) > .6 ? 2 : 1; ctx.fillStyle = ['rgb(96,84,120)', 'rgb(140,126,158)', 'rgb(66,56,92)'][i % 3]; ctx.fillRect(Math.round(p[0] / c) * c, Math.round(p[1] / c) * c, c * n, c * n); } ctx.restore(); T0(); }); }

/* =====================================================================
   3 · LA ESCENA
   ===================================================================== */
function sceneAireSK(t) { const p = airPlanoSK(t);
  if (p.cara) peqCaraSK(t, p.cara, { sube: p.sube || 0, pan: p.pan || 0, ...(p.ep ? { e: p.ep } : {}) });
  else { lightsBegin(); T0(); const x = p.A[0] + (p.A[5] || 0) * .4; oriOrillaSK(put, t, { plano: p.A, hasta: p.hasta, u: p.hasta ? airUSK(t, p.a, p.b) : 0, tierra: p.tierra, ...(p.noche ? { amb: { amb: 'poso', k: 1 - .34 * b13Tr(t, p.a + .3, p.b - .3) } } : {}), vivos: p.tierra ? [] : [[x, oriOrillaZSK(x, nivelSK(t)) + 170, 330 + 130 / p.A[2], .85]], items: (P, tt, D) => { if (AIR_HACE_SK[p.n]) AIR_HACE_SK[p.n](P, tt, D, p); } }); flush(); lightsComp(1); }
  if (p.lado) { const y = p.lado === 'arriba' ? H : 0; for (const w of ['ski', 'grimr', 'pliego', ...AIR_IDS_SK]) POS[w] = y; } }

/* ---- la carga ---- */
/* solo los cuadros que hornean algo de más de 50 ms (medido): [fracción del plano…]. Lo demás cabe en su propio cuadro */
const AIR_HORNO_SK = { fila: [.01, .4], humo: [.01], metermas: [.01], sequeda: [.01], piensa: [.01], Bruto: [.01], llora: [.01, .1, .18], sopla: [.01, .1], Cuatro: [.01, .17], escalera: [.01, .5], almohada: [.1, .26, .34], cuenta: [.01], nunca: [.01], dieciseis: [.01], runas: [.01] };
function airCargaSK(de, a) { const pos = POS, cam = { ...CAM }, L = airPlanosSK(); POS = {}; try { L.forEach((P, i) => { if (i < de || i >= a) return; const d = (i + 1 < L.length ? L[i + 1][0] : SKAIR.END) - P[0]; for (const f of AIR_HORNO_SK[P[1]] || []) { const t = P[0] + f * d; luzEmpiezaSK(t); sceneAireSK(t); luzCierraSK(t); } }); } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
LOAD_SK.push(['Aguantando la respiración…', () => airCargaSK(0, 13)], ['Llevándose de la mano…', () => airCargaSK(13, 99)]);

/* =====================================================================
   4 · LOS INSTANTES, PARA LA MÚSICA
   ===================================================================== */
function airTiemposSK() { const A = SKAIR, q = arosSK().ski, tr = airTirasSK(); return { SKAIR: {
  /* 1 · respirar */
  bocanadas: respirosSK().filter(r => r.sale >= A.A && r.sale < A.END && r.modo !== 'aro' && r.modo !== 'coge').map(r => +(r.sale + .1).toFixed(3)),   /* cada nubecita, cuando asoma por la máscara */
  mirones: [A.fila + .9, A.fila + 1.3, A.fila + 1.9],   /* nadie sabe empezar: Tara se vuelve a Neto, Neto a Tara, Bruto a todos */
  piensa: [A.sequedaE + .25, A.nolose - .1],             /* SKI lo piensa de verdad: silencio */
  llora: [A.llora, A.lacaja + 1],                        /* los dos chorros de Bruto */
  aroCoge: respirosSK().find(r => r.modo === 'aro' && r.t > A.aro - 1).t,                                /* mete aire, hondo */
  aro: q.t, aroCrece: A.aro + 3.5, aroSeDeshace: q.t + .53 * q.dur, aroFin: q.t + q.dur,   /* sale por la boca · llena el cuadro · empieza a romperse · ya no está */
  boquiabiertos: [A.aro + 2.25, A.aro + 2.5],            /* se les abre la boca: de Merma a Bruto */
  pfff: pfffSK().slice(0, 4).map(p => p.t),              /* Tara, Neto, Bruto y, cuando ya nadie lo esperaba, Merma */
  vuelven: [A.vuelven, A.vuelven + .16, A.vuelven + .42],/* se giran a mirarla: Neto, Tara, Bruto */
  /* 2 · los charcos */
  charcos: [airEscaleraSK(), airCuboSK(), airAlmohadaSK()],   /* el charco empieza a tomar forma: escalera (Tara, .4 s) · cubo (Neto, .4) · almohada (Bruto, .34) */
  escalones: [0, 1, 2].map(i => airEscaleraSK() + .1 + (i + .67) * 1.1 / 3),   /* Tara pisa cada peldaño */
  cuboArriba: airCuboSK() + .42, brutoCae: airAlmohadaSK(),
  estira: A.estira + .3, ordenes: [A.arriba, airPalabraSK('arriba', '...Arriba'), airPalabraSK('arriba', '¡ARRIBA')],   /* extiende la mano · cada «arriba» */
  manotazo: airTortaSK(), encoge: airPalabraSK('caso', 'caso') + .1,   /* la mano en la máscara · la mano se encoge de hombros */
  dedos: [A.cuenta + .4, A.cuenta + .9, A.cuenta + 1.4, ...airCosasSK()],
  miraMano: A.nunca + .85, dedoSolo: [A.nunca + 1.55, A.nunca + 1.9],   /* se la mira · un dedo se mueve, él no ha sido */
  /* 3 · la prueba */
  tirones: tr.map(q => q[0]), pasos: airPasosSK(),       /* la mano arranca · cada pisada de él, detrás */
  rasca: [airRascaSK(), A.saluda - .1], saluda: A.saluda + .3, llama: airToctocSK(), galleta: airRobaSK(), come: airComeSK(),
  vuela: airBarroSK() - .13, barro: airBarroSK(),        /* los pies dejan el suelo · la cara llega al barro */
  corrige: A.seguido - .1,
  /* 4 · Grímr */
  runas: A.runas, duermen: [A.runas + .5, A.runas + 1.3] } }; }   /* las runas se quedan encendidas hasta el corte · Neto y Tara también caen */

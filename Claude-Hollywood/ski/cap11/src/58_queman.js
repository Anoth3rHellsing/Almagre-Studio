/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · LA RENDIJA Y SE QUEMAN (agente D34) · prefijo que / QUE_
   sceneRendijaSK (SKRDJ: el apagón, la raya de luz, las muchachas que suben) · sceneQuemanSK (SKQEM: alguien lo dice) · queTiemposSK (para la música)
   Prueba: SK_TAG=d34 node pruebas/que.js → pruebas/out/hoja_que-*.png

   LO QUE CUENTAN LOS PLANOS Y NADIE DICE
     La alfombra de luz parte el salón en dos y NADIE LA PISA: se arriman a ella hasta la punta del zapato, bailan a los dos lados y la rodean. El primero que la pisa es SKI, y entonces habla.
     El éter deja un reguero de gotas por el suelo oscuro que se acaba justo en el borde de la luz. Dentro no hay ninguna (queRegueroSK).
     Arriba, las muchachas; abajo, quienes las miran. Se corta de lo uno a lo otro cuando alguien miente.
   LOS SITIOS (cm): la puerta, al fondo (z 4000); la luz cae por x 0, y a la altura de la pista mide 2 m y medio de ancho.
     A la izquierda de la raya, SKI (QUE_SKI0_SK) y la Condesa a su lado; a la derecha, las Popelín y el Barón. En «Se queman», SKI está dentro (QUE_SKI1_SK); los demás no se han movido.
     Arriba, en la barra (renBarraSK), van en fila: rosa, trigo, GASA, lila, cielo. Al acabar, las cuatro están sentadas detrás de Gasa, como las encuentra SKBRR (x −90 … −390).
   La cámara está quieta en todos los planos.
   ===================================================================== */
const QUE_SKI0_SK = [-205, 1450], QUE_SKI1_SK = [0, 1450], QUE_CON_SK = [-318, 1476], QUE_BAR_SK = [212, 1440];
const queClSK = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, queTrSK = (t, a, b) => b11Tr(t, a, b);
/* el plano que toca. L: [[desde, nombre, encuadre], …] */
function quePlanoSK(t, L) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, q] = L[i], b = i < L.length - 1 ? L[i + 1][0] : a + 4; return { n, q, a, b, i, e: t - a, u: queClSK((t - a) / Math.max(.01, b - a)) }; }
/* el segundo en que se empieza a escribir una frase de la línea que empieza en t0 */
function queFraseSK(t0, frase) { const d = DLG.find(q => Math.abs(q.t - t0) < .02), i = d ? d.txt.indexOf(frase) : -1; if (i < 0) return t0; if (d.rev && d.rev[i] !== undefined) return d.t + d.rev[i]; const cps = (MOODS[d.mood] || MOODS.normal).cps || 22; let t = d.t; for (let k = 0; k < i; k++) t += 1 / cps + (d.txt[k] === ',' ? .14 : '.!?'.includes(d.txt[k]) && d.txt[k + 1] === ' ' ? .3 : 0); return t; }

/* ---------- LA GENTE ---------- */
/* los cuarenta del salón, menos los que estorban a quien tiene nombre. min: a cuánto de la raya empiezan */
const queGenteSK = (min = 0, max = 9999) => nobReparteSK(SAL_NOBLES_SK).filter(g => Math.abs(g.x) >= min && Math.abs(g.x) <= max && !(g.x > 280 && g.x < 520 && g.z < 1420) && !(g.x < -240 && g.x > -500 && g.z < 1500));
/* los de la primera fila: cinco a la derecha de la raya, arrimados a ella (dir −1 miran a la izquierda, hacia la luz) */
const QUE_FILA_SK = [[232, 1330, -1, 1], [334, 1420, -1, 10], [452, 1350, -1, 7], [560, 1440, -1, 16], [676, 1370, -1, 0]].map(([x, z, dir, q], i) => ({ q, x, z, dir, sem: i * 3 + 1 }));
/* y los de la izquierda, los que comen cortinas */
const QUE_CORRO_SK = [[-392, 1400, 1, 13], [-500, 1470, 1, 2], [-612, 1395, 1, 6], [-724, 1465, 1, 21]].map(([x, z, dir, q], i) => ({ q, x, z, dir, sem: i * 5 + 2 }));
let QUE_DOM_SK = null;   /* EL DOMINÓ: la lista entera, con cuándo cae cada uno; los del suelo siguen ahí hasta el final */
function queDominoSK() { if (QUE_DOM_SK) return QUE_DOM_SK; const L = nobDominoSK(queGenteSK(300).concat([{ q: 1, x: 262, z: 1660, dir: -1, sem: 61 }, { q: 14, x: -268, z: 1690, dir: 1, sem: 62 }]), SKQEM.domino, { dura: 4.1, desde: QUE_SKI1_SK }); L.ultimo = L.find(g => g.anim === 'desmayaFino'); return QUE_DOM_SK = L; }

/* ---------- PIEZAS ---------- */
/* el salón a oscuras con sus personajes: f(D, A), A(x, z) la luz de cada uno */
function queSalaSK(t, cam, f, o = {}) { camSet(salCamSK(cam)); salSalonSK(put, t, { ...o, items: (p, q, D) => f(D, (x, z) => luzActorSK(x, z, t, { alto: 90 + D.suelo(x, z) })) }); }
function queSkiSK(t, x, z, o = {}) { const R = ski11SK(put, t, x, z, { ...skiEstadoSK(t), ...luzSkiSK(x, z, t), ...o }); luzCaraSK(R, t, { k: .42 }); return R; }
const queCondesaSK = (t, A, o = {}) => damCondesaSK(put, t, QUE_CON_SK[0], QUE_CON_SK[1], { ...A(...QUE_CON_SK), dir: 1, ...o });
/* EL REGUERO: las gotas que ha ido dejando. Se acaba en el borde de la luz */
const QUE_GOTAS_SK = [[-318, 1392, 9], [-286, 1418, 6], [-262, 1404, 10], [-231, 1424, 7], [-204, 1412, 12], [-176, 1426, 7], [-152, 1414, 9]];
function queRegueroSK(t, n = QUE_GOTAS_SK.length) { QUE_GOTAS_SK.slice(0, n).forEach(([x, z, r], i) => sk11CharcoSK(put, t, x, z, { r, sem: i + 1, ondas: false })); }
/* OJOS EN LO OSCURO: con las velas apagadas y la puerta sin abrir, solo se ven los ojos, y todos miran al mismo sitio */
function queOjosSK(t, Rs, k) { if (k < .02) return; luzBrillaSK(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < Rs.length; i++) { const R = Rs[i], P = R && (R.ojos || R.cabeza); if (!P || P[2] - CAM.z < 40) continue; const nace = .25 * nobHashSK(i, 5), q = queClSK((k - nace) / .3); if (q <= 0 || (t * .31 + nobHashSK(i, 9)) % 1 < .035) continue; const s = PS(P[2]) * U, p = toPx(PJ(P[0], -P[1], P[2])), r = Math.max(1.5, 5.2 * s), d = 10 * s, vx = Math.max(-1, Math.min(1, -P[0] / 500)) * r * .35; ctx.globalAlpha = q; for (const l of [-1, 1]) { const x = p[0] + l * d; ctx.fillStyle = '#f4e6b8'; ctx.fillRect(Math.round(x - r), Math.round(p[1] - r), Math.round(2 * r), Math.round(2 * r)); ctx.fillStyle = '#160e1c'; ctx.fillRect(Math.round(x - r * .45 + vx), Math.round(p[1] - r * .8), Math.max(1, Math.round(r * .9)), Math.max(1, Math.round(r))); } } ctx.restore(); T0(); }); }
/* el vals de antes: los que bailan acaban el paso que estaban dando (la música ya se ha cortado) */
function queValsColaSK(t) { const v = valsesSK()[0], q = Math.min(t, SKRDJ.A + .42) - v.t0, n = Math.floor(q / v.compas), u = q / v.compas - n, b = Math.min(2, Math.floor(u * 3)); return { ...v, n, u, b, ub: u * 3 - b }; }
/* una muchacha en la barra o en los cajones, con la luz de E15 */
const queChicaSK = (t, D, q, x, z, o = {}) => damPoneSK(put, t, q, x, z, { ...D.opcSK(x, z), pos: false, sem: 3 * (typeof q === 'number' ? q : 7), ...o });
const QUE_CINCO_SK = [0, 1, 'gasa', 2, 3];

/* =====================================================================
   1 · LA RENDIJA
   ===================================================================== */
const QUE_CAM_SK = {
  gala: [0, 1500, .86, -190, 110, -500, -210], puerta: [0, 3000, .36, -860, 40, 200, -210], cinco: [370, 2062, 2.3, -96, -10, 700, -150], paso: [330, 1390, 1.8, -90, 40, 200, -150],
  anuncia: [-210, 1140, 1.75, -100, -60, -200, -150], orquesta: [1080, 1420, 1.9, -130, 40, 200, -160], alto: [0, 1500, 1.02, -70, 70, -300, -430], panuelos: [390, 1390, 2.3, -92, -10, 300, -150], nota: [150, 1400, 1.6, -90, 10, 100, -150],
  peligro: [-150, 1450, 2.5, -84, -50, 300, -140], aplaude: [-300, 1450, 1.7, -90, 20, 200, -150], dos: [-256, 1460, 2.7, -88, -56, 300, -140], pisa: [-90, 1450, 3.3, -44, 40, 500, -70],
};
function quePlanosRendijaSK() { const R = SKRDJ; return [
  [R.A, 'gala', QUE_CAM_SK.gala], [R.abre - .12, 'puerta', QUE_CAM_SK.puerta], [R.abre + 3.4, 'cinco', QUE_CAM_SK.cinco], [R.paso - .5, 'paso', QUE_CAM_SK.paso],
  [R.elvals - .2, 'anuncia', QUE_CAM_SK.anuncia], [R.suben, 'orquesta', QUE_CAM_SK.orquesta], [R.suben + 1.9, 'suben', null], [R.suben + 4.2, 'alto', QUE_CAM_SK.alto],
  [R.bonitas - .2, 'abanicos', null], [R.panuelos, 'panuelos', QUE_CAM_SK.panuelos], [R.panuelos + 1.9, 'nota', QUE_CAM_SK.nota], [R.peligro - .2, 'peligro', QUE_CAM_SK.peligro], [R.todoelmundo - .2, 'andan', null],
  [R.condesa - .05, 'aplaude', QUE_CAM_SK.aplaude], [R.condesa + 1.9, 'antena', null], [R.nolodice - .2, 'dos', QUE_CAM_SK.dos],
  [R.primera - .1, 'primera', null], [R.primera + 2.2, 'aire', QUE_CAM_SK.orquesta], [R.primera + 3.15, 'pisa', QUE_CAM_SK.pisa]]; }
/* las muchachas suben a saltitos: uno en el primer tiempo de cada compás. → cajones subidos por la primera */
function queSaltoSK(t) { const v = valsSK(t) || { n: 0, u: 0 }, f = queClSK(v.u / .5); return { n: v.n, f }; }
/* los bocadillos, siempre abajo; arriba, en los planos en que abajo está lo que hay que ver */
const QUE_ARRIBA_SK = /^(andan|perdido)$/;
function queBocaSK(n) { for (const w of ['ski', 'grimr', 'condesa', 'gasa', 'dobladillo', 'popelin', 'popelin2', 'baron', 'pliego']) POS[w] = QUE_ARRIBA_SK.test(n) ? H : 0; }
function sceneRendijaSK(t) { queRendijaSK(t); queBocaSK(quePlanoSK(Math.max(t, SKRDJ.A), quePlanosRendijaSK()).n); }
function sceneQuemanSK(t) { queQuemanSK(t); queBocaSK(quePlanoSK(Math.max(t, SKQEM.A), quePlanosQuemanSK()).n); }
function queRendijaSK(t) { T_TP = t; t = Math.max(t, SKRDJ.A); const R = SKRDJ, P = quePlanoSK(t, quePlanosRendijaSK()), n = P.n;
  /* el crujido: un tirón seco, un temblor que se apaga, y otro cuando cede la puerta */
  const g = (a, k, d) => { const s = t - a; return s < 0 ? 0 : k * Math.exp(-s / d); }, te = g(R.crujido + .05, 9, .4) + g(R.abre, 7, .3); if (te > .3) { SHX = Math.round(Math.sin(t * 71) * te * H / 720); SHY = Math.round(Math.cos(t * 93) * te * .7 * H / 720); }
  if (n === 'gala') { const L = queGenteSK(); queSalaSK(t, P.q, (D, A) => { const osc = t > R.crujido + .5, Rs = nobGenteSK(put, t, L.map(q => ({ ...q, anim: t > R.crujido + .35 ? 'sinRespirar' : q.sem % 3 ? 'charla' : 'aplaude', ...(t > R.crujido + .35 ? { t0: R.crujido + .35 } : {}) })), { actor: A, hacia: [0, 4000] });
      const v = queValsColaSK(t), Q = nobBaileSK(put, t, { cx: 0, cz: 1480, rx: 400, rz: 300, n: 6, actor: A, vals: v }).concat(nobBaileSK(put, t, { cx: 0, cz: 1480, rx: 130, rz: 120, n: 2, fase: 1, sentido: -1, actor: A, vals: v })); nobOrquestaSK(put, t, D.sitios.grillos, { actor: A, vals: t < R.A + .42 ? v : null });
      if (osc) queOjosSK(t, Rs.concat(Q), queClSK((t - R.crujido - .75) / .7)); }); return; }
  if (n === 'puerta') { const L = queGenteSK(180); queSalaSK(t, P.q, (D, A) => { const Rs = nobGenteSK(put, t, L.map(q => ({ ...q, anim: 'vuelto', t0: R.crujido })), { actor: A, hacia: [0, 4000] }); queOjosSK(t, Rs, 1 - queClSK((t - R.abre) / .3)); }); return; }
  if (n === 'cinco') { queSalaSK(t, P.q, (D, A) => { D.sitios.cinco.forEach(([x], i) => { const z = 1990, q = QUE_CINCO_SK[i]; damPoneSK(put, t, q, x, z, { ...A(x, z), dir: -1, vista: 'tres', pos: false, sem: i * 3, anim: q === 'gasa' ? 'antenas' : 'dePie', ant: q === 'gasa' ? undefined : .1, ala: q === 'gasa' ? .7 * queTrSK(t, P.a + .7, P.a + 1.9) : .1, ojos: q === 'gasa' ? 'luz' : 'abiertos' }); }); }); return; }
  if (n === 'paso') { queSalaSK(t, P.q, (D, A) => { nobGenteSK(put, t, nobTodosSK(QUE_FILA_SK, 'pasoAdelante', R.paso + .25, { antes: 'reposo', tarde: 3, retraso: .55 }), { actor: A, hacia: [0, 4000] }); nobGenteSK(put, t, queGenteSK(300).filter(q => q.x > 0 && q.z > 1700), { actor: A, hacia: [0, 4000], anim: 'reposo' }); }); return; }
  if (n === 'anuncia') { queSalaSK(t, P.q, (D, A) => { const x = -230, z = 1140; nobPoneSK(put, t, 'dobladillo', x, z, { ...A(x, z), dir: 1, anim: 'anuncia', t0: R.elvals - .15 }); nobGenteSK(put, t, queGenteSK(300).filter(q => q.x < 0), { actor: A, hacia: [0, 4000], anim: 'reposo' }); }); return; }
  if (n === 'orquesta' || n === 'aire') { queSalaSK(t, P.q, (D, A) => { nobOrquestaSK(put, t, D.sitios.grillos, { actor: A, anim: n === 'aire' ? 'cogeAire' : 'toca', ...(n === 'aire' ? { t0: P.a } : {}) }); }); return; }
  if (n === 'suben') { camSet(renEncSK(-2170, -700, 900)); const D = renCajonesSK(put, t, {}), s = queSaltoSK(t), v0 = valsSK(P.a) || { n: 0 }, N = REN_CAJ_SK.N - REN_CAJ_SK.XC / REN_CAJ_SK.PASO; QUE_CINCO_SK.forEach((q, i) => { const base = 11.5 - i * 1.0 | 0, k = base + (s.n - v0.n) + s.f * .999, [x, y] = renCaminoSK(k / N); queChicaSK(t, D, q, x, REN_BARRA_SK.Z - 8, { y, dir: 1, anim: s.f > 0 && s.f < 1 ? 'sube' : 'dePie', ...(s.f > 0 && s.f < 1 ? { u: s.f * .5 } : {}), vista: 'perfil', ant: q === 'gasa' ? .6 : .1 }); }); flush(); return; }
  if (n === 'alto') { queSalaSK(t, P.q, (D, A) => { nobBaileSK(put, t, { cx: -350, cz: 1500, rx: 170, rz: 330, n: 5, actor: A }); nobBaileSK(put, t, { cx: 350, cz: 1500, rx: 170, rz: 330, n: 5, sentido: -1, fase: 2.4, actor: A }); nobGenteSK(put, t, queGenteSK(300).filter(q => Math.abs(q.x) > 700 || q.z > 2100), { actor: A, anim: 'aplaude' }); }); return; }
  if (n === 'abanicos') { nobAbanicosPpSK(t, { u: 0, sube: -40, luz: 'penumbra', miran: t > R.quealtoE - .2 }); return; }
  if (n === 'panuelos' || n === 'nota') { queSalaSK(t, P.q, (D, A) => { nobGenteSK(put, t, nobTodosSK(QUE_FILA_SK, 'panuelo', R.panuelos + .45, { antes: 'reposo', esc: .05 }), { actor: A }); if (n === 'nota') queSkiSK(t, -190, 1370, { anim: 'reposo', dir: 1 }); }); return; }
  if (n === 'peligro') { queSalaSK(t, P.q, (D, A) => { queCondesaSK(t, A, { anim: 'dePie', mira: [.2, -.6] }); queSkiSK(t, QUE_SKI0_SK[0], QUE_SKI0_SK[1], { anim: t < R.yalose - .1 ? 'deLado' : 'inmovil', dir: 1 }); queRegueroSK(t, 5); }); return; }
  if (n === 'andan') { camSet({ x: 0, y: -640, z: 240, zoom: 1, tx: 0, ty: -330 }); const D = renHaciaSK(put, t, { pareja: null }); QUE_CINCO_SK.forEach((q, i) => { const av = 34 * P.e, z = [1780, 1500, 1280, 1110, 970][i] + av * .8; queChicaSK(t, D, q, 0, z, { dir: 1, vista: 'espalda', anim: 'anda', paso: av + i * 13, ala: .25, ant: q === 'gasa' ? .5 : 0 }); }); flush(); return; }
  if (n === 'aplaude') { queSalaSK(t, P.q, (D, A) => { queCondesaSK(t, A, { anim: 'aplaude' }); queSkiSK(t, QUE_SKI0_SK[0], QUE_SKI0_SK[1], { anim: 'reposo', dir: -1 }); nobGenteSK(put, t, QUE_CORRO_SK, { actor: A, anim: 'aplaude' }); queRegueroSK(t, 6); }); return; }
  if (n === 'antena') { damAntenaPpSK(t, { ...QUE_FRIO_SK, k: queTrSK(t, P.a + .25, P.a + .5) }); return; }
  if (n === 'dos') { queSalaSK(t, P.q, (D, A) => { queCondesaSK(t, A, { anim: 'dePie', dir: 1, mira: [.3, -.3] }); queSkiSK(t, QUE_SKI0_SK[0], QUE_SKI0_SK[1], { anim: t < R.nolodiceE ? 'discurso' : 'inmovil', dir: -1 }); nobGenteSK(put, t, QUE_CORRO_SK.slice(1), { actor: A, anim: 'aplaude' }); queRegueroSK(t, 6); }); return; }
  if (n === 'primera') { quePrimeraSK(t, { abre: P.a + .55 }); return; }
  /* pisa */ queSalaSK(t, P.q, (D, A) => { const u = queClSK(P.u * 1.12), x = QUE_SKI0_SK[0] + (QUE_SKI1_SK[0] - 20 - QUE_SKI0_SK[0]) * u, z = QUE_SKI0_SK[1]; queSkiSK(t, x, z, u < 1 ? { anim: 'andar', dir: 1, recorrido: x + 400 } : { anim: 'reposo', dir: 1 }); luzSombraSK(put, x, z, t); queRegueroSK(t); });
}
const QUE_FRIO_SK = { fondo: 'barra', luz: [{ col: [70, 66, 120], a: .42, modo: 'multiply' }], borde: [{ col: [240, 246, 255], a: .95, lado: 'der', grosor: 2 }] };
/* LA PRIMERA, al final de la barra: abre las alas. (En «Se queman» lo oye, y las cierra.) */
function quePrimeraSK(t, o = {}) { camSet(renEncSK(1010, 110, 660, { ty: 50 })); const D = renBarraSK(put, t, { pareja: null, sombra: 0 }), ab = o.cierra ? 1 - queTrSK(t, o.cierra, o.cierra + .8) : o.abre ? queTrSK(t, o.abre, o.abre + .9) : 1, at = o.cierra ? 34 * queTrSK(t, o.cierra + .7, o.cierra + 1.5) : 0;
  [[0, 1168 - at], [1, 1030], ['gasa', 912], [2, 800]].forEach(([q, x], i) => queChicaSK(t, D, q, x, REN_BARRA_SK.Z, { dir: 1, vista: 'tres', ...(i ? { anim: 'dePie', ant: q === 'gasa' ? .5 : -.1, ...(o.cierra ? { ojos: q === 'gasa' ? 'luz' : 'triste', ant: -.5 } : {}) } : { anim: ab > .02 ? 'alas' : 'dePie', ala: ab, ant: o.cierra ? .7 - 1.5 * (1 - ab) : .7 * ab, ...(o.cierra ? { ojos: ab < .6 ? 'triste' : 'abiertos', palida: ab < .5 } : { ojos: 'luz' }) }) })); flush(); }

/* =====================================================================
   2 · SE QUEMAN
   ===================================================================== */
const QUE_CAMQ_SK = {
  dice: [0, 1450, 1.85, -84, -40, 200, -130], zi: [1130, 1470, 2.3, -120, 30, 300, -150], vuelto: [0, 1500, .98, -110, 70, -300, -220], solo: [40, 1450, 2.5, -84, -60, 300, -130], aplaudis: [330, 1390, 1.9, -90, 0, 200, -150], nadie: [0, 1500, .56, -120, 250, -700, -110],
  baron: [130, 1440, 2.35, -80, -60, 300, -140], cortinas: [-330, 1440, 1.75, -84, -60, 200, -140], comen: [-555, 1430, 2.4, -88, -30, 300, -140], naftalina: [30, 1450, 2.0, -84, -60, 300, -130], domino: [0, 1500, 1.02, -90, 90, -200, -230],
  retirado: [-150, 1400, 1.9, -84, -50, 200, -160], pues: [0, 1450, 2.6, -84, -50, 300, -120], manga: [26, 1450, 5.2, -4, 10, 700, -56], pliego: [-1000, 1320, 3.3, -52, 60, 300, -100] };
function quePlanosQuemanSK() { const Q = SKQEM, U_ = queDominoSK().ultimo; return [
  [Q.A, 'dice', QUE_CAMQ_SK.dice], [Q.zi, 'zi', QUE_CAMQ_SK.zi], [Q.vuelto, 'vuelto', QUE_CAMQ_SK.vuelto], [Q.perdon - .2, 'perdon', null], [Q.discurso - .17, 'solo', QUE_CAMQ_SK.solo],
  [queFraseSK(Q.discurso, 'No llegan') - .08, 'oyen', null], [queFraseSK(Q.discurso, 'y lo sab') - .62, 'techo', null], [queFraseSK(Q.discurso, 'y aplaud') - .1, 'aplaudis', QUE_CAMQ_SK.aplaudis],
  [Q.zumba, 'nadie', QUE_CAMQ_SK.nadie], [Q.zumba + 1.6, 'cierra', null], [Q.nosedice - .2, 'baron', QUE_CAMQ_SK.baron], [Q.cortinas - .2, 'cortinas', QUE_CAMQ_SK.cortinas], [queFraseSK(Q.cortinas, 'comiendo') - .3, 'comen', QUE_CAMQ_SK.comen],
  [Q.naftalina - .2, 'naftalina', QUE_CAMQ_SK.naftalina], [Q.domino, 'domino', QUE_CAMQ_SK.domino], [U_.t0 + .3, 'ultimo', [U_.x + (U_.x < 0 ? 190 : -190), U_.z, 2.0, -80, 40, U_.z - 1100, -150]],
  [Q.retirado - .2, 'retirado', QUE_CAMQ_SK.retirado], [Q.perdido - .2, 'perdido', null], [Q.pues - .2, 'pues', QUE_CAMQ_SK.pues], [Q.seca - .1, 'seca', QUE_CAMQ_SK.pues], [Q.seca + 1.9, 'manga', QUE_CAMQ_SK.manga],
  [Q.sientan, 'sientan', null], [Q.quierover - .2, 'quierover', null], [Q.alas - .1, 'alas', null]]; }
/* los que están en el salón mientras SKI habla: la gente vuelta hacia él, la Condesa, las Popelín y el Barón. o: { anim, con, pop, bar } */
/* LA CREMALLERA SE QUEDA A LA MITAD: el cursor sube, se para en seco y tiembla */
function queZiPintaSK(t) { const e = t - SKQEM.zi, u = queCl1SK(e / .3), y = Math.round(150 - 66 * (1 - Math.pow(1 - u, 2.2)) + (e > .3 ? 2.2 * Math.exp(-(e - .3) * 7) * Math.sin(e * 90) : 0));
  uteInsertoSK(t, {}, q => { const g = q.g; q.D(uteFondoLzSK('noche')); uteGloSK(g, 20, 70, 170, .55, '206,214,255');
    const ab = Y => Y > y ? Math.min(34, (Y - y) * .55) : 0; for (let Y = 0; Y < 180; Y++) { const a = Math.round(ab(Y)), R = (x, w, c) => q.R(x, Y, w, 1, c); for (const s of [-1, 1]) { const x0 = 160 + s * a, L = s < 0 ? x0 - 40 : x0 + 6; R(L, 34, (Y >> 1) % 2 ? '#7c1f34' : '#8c2a3e'); R(s < 0 ? L : L + 32, 2, '#c8566a'); R(s < 0 ? L + 25 : L + 8, 1, '#5a1426'); if ((Y + (s > 0 ? 3 : 0)) % 6 < 3) { R(s < 0 ? x0 - 8 : x0 - (a ? 0 : 2), a ? 8 : 10, (Y + (s > 0 ? 3 : 0)) % 6 ? '#b98a3c' : '#ffe6a0'); } } }
    /* el cursor y su tirador, que se queda colgando */ const w = e > .3 ? .5 * Math.exp(-(e - .3) * 3.2) * Math.sin((e - .3) * 19) : -.25; q.R(147, y - 13, 26, 24, '#4a3014'); q.R(148, y - 12, 24, 22, '#c8963c'); q.R(150, y - 11, 20, 3, '#fff0b4'); q.R(150, y + 4, 20, 4, '#8a5e24'); q.R(155, y - 5, 10, 7, '#6a4418');
    for (let k = 0; k < 34; k++) { const x = 160 + Math.sin(w) * k, Y = y + k * Math.cos(w), an = k < 6 ? 3 : k < 28 ? 7 : 5; q.R(x - an, Y, 2 * an, 2, '#4a3014'); q.R(x - an + 1, Y, 2 * an - 2, 2, k > 14 && k < 24 ? '#8a5e24' : '#e0b050'); q.R(x - an + 1, Y, 2, 2, '#fff0b4'); }
    if (e > .3 && e < .62) { g.globalAlpha = 1 - (e - .3) / .32; for (const [a, b] of [[-30, -16], [-34, 0], [-28, 14], [30, -16], [34, 0], [28, 14]]) q.R(160 + a * (1 + (e - .3) * 1.6) - 3, y + b, 7, 2, '#fff6d8'); g.globalAlpha = 1; } }); }
/* los que se caen, un punto más claros que el resto: se tienen que ver */
const queClaraSK = (t, D) => (x, z) => luzActorSK(x, z, t, { alto: 90 + D.suelo(x, z), sombra: .3, filo: .8 });
const queCl1SK = x => x < 0 ? 0 : x > 1 ? 1 : x;
function queCorteSK(t, A, o = {}) { const Q = SKQEM, h = { actor: A, hacia: QUE_SKI1_SK }; nobGenteSK(put, t, t >= Q.domino ? queDominoSK() : nobTodosSK(queGenteSK(300), 'vuelto', Q.vuelto + .12, { antes: 'sinRespirar', esc: .06 }), h);
  if (o.con !== false) queCondesaSK(t, A, { anim: 'dePie', pos: false, ...(o.con || {}) }); if (o.pop !== false) nobPopelinSK(put, t, 420, 1330, { ...A(420, 1330), pos: false, hacia: QUE_SKI1_SK, anim: t < Q.perdon ? 'reposo' : 'seMiran' }); if (o.bar !== false) nobBaronSK(put, t, QUE_BAR_SK[0], QUE_BAR_SK[1], { ...A(...QUE_BAR_SK), dir: -1, pos: false, ...(o.bar || {}) }); }
function queQuemanSK(t) { T_TP = t; t = Math.max(t, SKQEM.A); const Q = SKQEM, P = quePlanoSK(t, quePlanosQuemanSK()), n = P.n, [sx, sz] = QUE_SKI1_SK;
  const ski = (o = {}) => { luzSombraSK(put, sx, sz, t); return queSkiSK(t, sx, sz, { anim: 'brazoCaido', dir: 1, ...o }); };
  if (n === 'dice') { queSalaSK(t, P.q, (D, A) => { ski({ anim: 'discurso' }); queCondesaSK(t, A, { anim: t < Q.sequemanE - .5 ? 'aplaude' : 'dePie', pos: false }); nobBaronSK(put, t, 250, 1440, { ...A(250, 1440), dir: -1, pos: false }); nobGenteSK(put, t, queGenteSK(300).filter(g => g.z > 1500), { actor: A, anim: 'panueloQ' }); queRegueroSK(t); }); return; }
  if (n === 'zi' && t < Q.zi + .8) { queZiPintaSK(t); return; }
  if (n === 'zi') { queSalaSK(t, P.q, (D, A) => { nobOrquestaSK(put, t, D.sitios.grillos, { actor: A, anim: 'media', t0: Q.zi, hacia: QUE_SKI1_SK }); }); return; }
  if (n === 'vuelto') { queSalaSK(t, P.q, (D, A) => { ski(); queCorteSK(t, A); }); return; }
  if (n === 'perdon') { nobAbanicosPpSK(t, { t0: P.a - .1, sube: -40, luz: 'penumbra' }); return; }
  if (n === 'solo') { queSalaSK(t, P.q, (D, A) => { ski({ anim: 'discurso' }); queCorteSK(t, A, { pop: false }); }); return; }
  if (n === 'oyen') { quePrimeraSK(t, {}); return; }
  if (n === 'techo') { nobTechoPpSK(t, { t0: P.a + .06, sube: -48, luz: 'penumbra' }); return; }
  if (n === 'aplaudis') { queSalaSK(t, P.q, (D, A) => { const f = Q.discursoE - .9; nobGenteSK(put, t, QUE_FILA_SK.map((g, i) => t < f + i * .22 ? { ...g, anim: 'aplaude' } : { ...g, anim: 'sueloMira', t0: f + i * .22 }), { actor: A }); }); return; }
  if (n === 'nadie') { queSalaSK(t, P.q, (D, A) => { ski(); queCorteSK(t, A); }); return; }
  if (n === 'cierra') { quePrimeraSK(t, { cierra: P.a + .3 }); return; }
  if (n === 'baron') { queSalaSK(t, P.q, (D, A) => { ski({ anim: 'brazoCaido' }); queCorteSK(t, A, { pop: false, con: false, bar: { habla: t > Q.nosedice && t < Q.nosediceE - .5 } }); }); return; }
  if (n === 'cortinas' || n === 'comen') { const pi = queFraseSK(Q.cortinas, 'cortinas') - .1; queSalaSK(t, P.q, (D, A) => { ski({ anim: 'discurso', dir: -1 }); nobGenteSK(put, t, QUE_CORRO_SK.map((g, i) => t < pi + i * .06 ? { ...g, anim: 'comeCortina' } : i === 1 ? { ...g, anim: t < Q.suelta + .1 ? 'pillado' : 'suelta', t0: t < Q.suelta + .1 ? pi : Q.suelta + .1 } : { ...g, anim: 'pillado', t0: pi + i * .06 }), { actor: A, hacia: QUE_SKI1_SK }); }); return; }
  if (n === 'naftalina') { queSalaSK(t, P.q, (D, A) => { ski({ anim: 'discurso' }); queCorteSK(t, A, { pop: false, con: false }); }); return; }
  if (n === 'domino') { queSalaSK(t, P.q, (D, A) => { ski({ dir: t < P.a + 1.2 ? 1 : -1 }); queCorteSK(t, queClaraSK(t, D)); }); return; }
  if (n === 'ultimo') { queSalaSK(t, P.q, (D, A) => { queCorteSK(t, queClaraSK(t, D), { con: false, pop: false, bar: false }); }); return; }
  if (n === 'retirado') { queSalaSK(t, P.q, (D, A) => { const x = -262, z = 1340; queCorteSK(t, A, { con: false, pop: false, bar: false }); ski({ dir: -1 }); nobPoneSK(put, t, 'dobladillo', x, z, { ...A(x, z), dir: 1 }); }); return; }
  if (n === 'perdido') { camSet(salCamSK(QUE_CAMQ_SK.pliego)); salRetratosSK(put, t, { items: (p, q, D) => { const [x, z] = D.sitios.pliego; pliego11SK(put, t, x, z, { ...D.opcSK(x, z), dir: 1, jarron: 1, anim: t < Q.perdidoE - .6 && t > Q.perdido ? 'jarronHabla' : 'jarron' }); } }); return; }
  if (n === 'pues') { queSalaSK(t, P.q, (D, A) => { ski({ anim: t < Q.puesE - .5 ? 'discurso' : 'brazoCaido' }); queCorteSK(t, A, { pop: false, con: false, bar: false }); }); return; }
  if (n === 'seca' || n === 'manga') { queSalaSK(t, P.q, (D, A) => { ski(n === 'seca' ? { anim: 'miraManga', u: queClSK((t - Q.seca - .3) / 1.4) * .999 } : { anim: 'estira11', u: .16 + .1 * queTrSK(t, P.a + .1, P.a + .6) }); /* el brazo que chorreaba, estirado sobre el suelo blanco: no cae nada */ queRegueroSK(t); if (n === 'seca') queCorteSK(t, A, { pop: false, con: false, bar: false }); }); return; }
  if (n === 'sientan') { camSet(renEncSK(-150, 90, 760, { ty: 30 })); const D = renBarraSK(put, t, { pareja: null, sombra: 0 }); [0, 1, 2, 3].forEach((q, i) => { const x = D.sitios.muchachas[i][0]; queChicaSK(t, D, q, x, REN_BARRA_SK.Z, { dir: 1, da: 18 - i * 6, anim: q === 1 ? 'lloraBalcon' : 'sentadaBalcon', palida: true, ant: -.7 }); }); queChicaSK(t, D, 'gasa', 0, REN_BARRA_SK.Z, { dir: 1, vista: 'tres', anim: 'dePie', ant: .5, ojos: 'luz' }); flush(); return; }
  if (n === 'quierover') { damNingunaPpSK(t, { animo: 'cuenta', fondo: 'barra', sube: -56, luz: [{ col: [150, 160, 220], a: .3, modo: 'multiply' }], borde: [{ col: [244, 248, 255], a: 1, lado: 'der', grosor: 2 }] }); return; }
  /* alas: Gasa, sola, de espaldas, y la luz */ camSet({ x: 0, y: -150, z: 900, zoom: 1, tx: 0, ty: 40 }); const D = renHaciaSK(put, t, { pareja: null }), z = 1430; queChicaSK(t, D, 'gasa', 0, z, { dir: 1, vista: 'espalda', anim: t < Q.alas + .7 ? 'dePie' : 'alas', ala: queTrSK(t, Q.alas + .7, Q.alas + 2.3), ant: .2 + .7 * queTrSK(t, Q.alas + .5, Q.alas + 1.6) }); flush();
}
/* el nombre del plano (para las hojas) */
const queNombrePlanoSK = t => t < SKQEM.A ? quePlanoSK(t, quePlanosRendijaSK()).n : quePlanoSK(t, quePlanosQuemanSK()).n;
/* PARA LA MÚSICA (segundos). SKRDJ: crujido [empieza, acaba] · abre (el filo de luz) · pasos (cada zapato que se arrima; el cuarto llega tarde) · panuelos (cada pañuelo).
   SKQEM: zi (la cremallera, a la mitad) · vuelto (se vuelven todos) · suelta (la cortina, en el suelo) · domino (cada batacazo; el último, con pañuelo) · sientan · alas [empieza a abrirlas, abiertas]. */
function queTiemposSK() { const R = SKRDJ, Q = SKQEM; return {
  SKRDJ: { crujido: [R.crujido + .05, R.abre + 1.6], abre: R.abre, pasos: [.55, .6, .65, 1.1].map(d => R.paso + .25 + d), panuelos: [0, 1, 2, 3, 4].map(i => R.panuelos + .6 + .05 * nobHashSK(i, 71) + .04 * i) },
  SKQEM: { zi: Q.zi, vuelto: Q.vuelto + .12, suelta: Q.suelta + .77, domino: queDominoSK().golpes.slice().sort((a, b) => a - b), sientan: Q.sientan + .05, alas: [Q.alas + .7, Q.alas + 2.3] } }; }
/* EL ENSAYO, en la carga: el primer cuadro de cada plano y uno de en medio, para que el corte no tropiece horneando posturas */
function queEnsayaSK(L, fin, pinta) { ctx.save(); for (let i = 0; i < L.length; i++) { const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : fin; for (const t of [a + .04, (a + b) / 2]) { try { if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(t); pinta(t); } catch (e) { console.warn('que · carga ' + t.toFixed(2) + ': ' + e.message); } } } ctx.restore(); T0(); SHX = SHY = 0; POS = {}; }
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(['Apagando las velas…', () => queEnsayaSK(quePlanosRendijaSK(), SKRDJ.END, sceneRendijaSK)], ['Planchando pañuelos…', () => queEnsayaSK(quePlanosQuemanSK(), SKQEM.END, sceneQuemanSK)]);

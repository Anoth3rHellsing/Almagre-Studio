/* =====================================================================
   DR. NO CONSTA · ESPALDA CON ESPALDA y LOS BECARIOS (agente G2, segunda versión) · el clímax emocional de la temporada
   sceneRejillaDN (DNREJ, 275,55–323,9 s):
     siete    EL SIETE POR DENTRO (sieteDN de B; lo de la primera versión de F): Ramiro en la ventanilla, la Copia en el pasillo con el vaso del
              clavel; en «En Rejilla llueve siempre.» se inclina hasta el vaso y se lleva el clavel bajo el celo de su esquina.
     arco     EL VESTÍBULO (vestibuloBecasDN de B2): entran por el fondo (la fachada) y vienen hacia cámara; el arco pita dos veces (EXPULSADO,
              EXPULSADA). Plano general desde abajo: tres pisos de becarios en las pasarelas miran. «Visitas no autorizadas: dos…»
     imprime  EL ARCO IMPRIME: la cortina de luz baja y de él salen RAMIROS GRISES DE ATAQUE (copiaAtaqueDN de P, imprime), uno detrás de otro, que
              se ponen en cola a los dos lados. Ramiro y la Copia se dan la espalda: «Espalda con espalda.» «Espalda con espalda.»
     pelea    (10 s) LAS PATADAS DOBLES: diez golpes de Ramiro hacia la izquierda en la rejilla de la música (SON_DN.DNREJ.golpes, golpesK: canto
              ¡PAF!, voladora ¡ZAS!, giro ¡PLAF!); la Copia devuelve el mismo 0,07 s después hacia la derecha. Cada copia golpeada sale despedida,
              gira, cae y se arruga en una bola de papel. El arco sigue imprimiendo (imprimeMas: tres copias por cada chuc). Tres veces les pega
              una copia a ellos (se tambalean): la pelea empieza bien y se pone fea.
     rodean   las copias que quedan avanzan a pasos (SON_DN.DNREJ.pasos) y los arrinconan contra el mostrador de seguridad: un corro de doce.
              «...Son demasiados.»
   sceneBecariosDN (DNBECAS, 323,9–382,75 s):
     miran    el corro, desde arriba; los becarios en las pasarelas. «Fase dos. Copiar plantilla. Los originales, al archivo.» (la megafonía)
     murmullo los becarios se miran entre ellos y murmuran.
     (Blas)   en la primera pasarela: da un paso hasta la barandilla: «Pregunta cuatrocientas cuarenta y siete.» «¿Por qué tenemos que copiar
              Almagre?» · «Para que nada cambie.» (plano general) · SILENCIO: los becarios, quietos.
     recuerdan dos becarios: «Cuando no había Dirección, fichábamos igual.» · «Y nos llegaban aviones de papel.» (con el recuerdo: un avión de
              papel rosa que cruza un cielo de Almagre, «Desde Rejilla, con amor»; becaRecuerdoDN) · Blas, con un avión en la mano: «...A mí me ha
              cambiado una torrija.»
     aviones  EL PLANO GRANDE: desde el suelo, todos los pisos lanzan (becariosDN 'lanzan' + avionesDN, los mismos números) y cruza la bandada de
              TRES MIL (bandadaPantMN, en color, por encima del gris). Las copias del corro miran arriba y manotean; Blas: «¡Las esquinas!»
     ventanas los becarios despegan la esquina del plástico de todas las ventanas a la vez (o.esquinas de vestibuloBecasDN, una ventana por crec)
     llueve   ENTRA LA LLUVIA de Rejilla a cortinas (o.lluvia): las copias del corro, que son de papel, se deshacen una tras otra en los chofs.
     luchan   (7 s) los becarios bajan por la escalera de la izquierda con sus cajas y sus paraguas y pelean CON Ramiro y la Copia: Ramiro y la
              Copia, a patadas dobles contra las copias nuevas que siguen saliendo del arco (SON_DN.DNBECAS.golpes); los becarios empujan con la
              caja a las que quedan del corro hasta la lluvia (golpesBecas: ¡CHOF!). «En Rejilla llueve siempre.» · Blas, ya abajo: «Cuatrocientas
              cuarenta y ocho. ¿Suben al tejado?» · «A atascarnos.»
     camino   los becarios abren un pasillo hasta el ascensor del tejado; Ramiro y la Copia lo recorren; el ascensor se abre (ascensor).
   Los instantes son los de SON_DN (65_musica.js, de C2), leídos con guarda; si faltan, rejTiemposDN hace las mismas cuentas desde las marcas.
   Lo de otros módulos (vestibuloBecasDN, peleaDN, becariosDN, avionesDN, copiaAtaqueDN, sieteDN, blasMT, bandadaPantMN, tejClavelDN…) va con guarda.
   Todo es función de t (las listas de golpes y los caminos se calculan una vez; nada guarda estado entre cuadros); nunca ctx.filter.
   Ayudas: rej…DN (las dos escenas y el siete), beca…DN (solo DNBECAS).
   ===================================================================== */
/* LOS SITIOS (cm). F: la pelea en el centro del vestíbulo (delante del arco, a su izquierda): Ramiro en F.rx mirando a la izquierda, la Copia en
   F.cx mirando a la derecha, espalda con espalda. M: contra el mostrador de seguridad (su cara está en z 560). ARCO: de donde salen las copias.
   ENTRA: por dónde entran (del fondo hacia cámara). BLAS: su sitio en la primera pasarela del fondo. ESC: la escalera de la izquierda (arriba,
   abajo). ASC: el ascensor del tejado. GAP: lo que hay entre una copia y la siguiente en la cola */
const REJ_DN = { F: { rx: -172, cx: -132, z: 400 }, M: { rx: -486, cx: -446, z: 540 }, ARCO: [0, 520], GAP: 62,
  ENTRA: { ram: [[0, -30, 660], [.5, -18, 520], [1.25, -172, 400]], cop: [[0, 20, 740], [1.2, 8, 520], [2.1, -132, 400]] },
  BLAS: [-40, 380, 1336], ESC: { top: [-815, 380, 900], bot: [-815, 0, 230] }, ASC: [0, 1440],
  CLAVEL: { nivel: .8, mustio: .25, lado: 1, petalos: 3, tallo: .8 }, VASO_DX: 24 };
let REJ_T_DN = null;

/* ---------- los instantes ---------- */
const rejSonDN = (esc, k, def) => { const Z = typeof SON_DN !== 'undefined' && SON_DN ? SON_DN[esc] : null, v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const rejR2DN = v => Math.round(v * 100) / 100;
const REJ_TIPOS_DN = ['canto', 'voladora', 'giro'];
function rejTiemposDN() { if (REJ_T_DN) return REJ_T_DN; const R = DNREJ, B = DNBECAS, r2 = rejR2DN, q = .375, neg = (a0, ks) => ks.map(k => r2(a0 + k * q)), mas = (a, L) => L.map(d => r2(a + d));
  const G = (k, d) => rejSonDN('DNREJ', k, d), GB = (k, d) => rejSonDN('DNBECAS', k, d), a0R = R.espalda2E + .1, a0B = B.aviones + .2;
  const T = { pita: G('arco', mas(R.arco, [.5, 1.2])), imprime: G('imprime', r2(R.imprime + .1)), nacen: G('nacen', mas(R.imprime, [.3, .9, 1.5, 2.1, 2.7])),
    golpes: G('golpes', neg(a0R, [2, 4, 6, 9, 11, 14, 16, 19, 21, 24])), golpesK: G('golpesK', [0, 1, 0, 2, 0, 1, 0, 0, 2, 1]),
    imprimeMas: G('imprimeMas', Array.from({ length: 9 }, (_, i) => r2(R.pelea + .2 + i * 1.5))), rodean: G('rodean', r2(R.rodean + .2)),
    pasos: G('pasos', Array.from({ length: 9 }, (_, i) => r2(R.rodean + .2 + i * .32))),
    avionesB: (GB('aviones', [r2(a0B), r2(a0B + 5.5)]))[0], crecs: GB('crecs', mas(B.ventanas, [.3, .8, 1.25, 1.7, 2.1, 2.5, 2.9, 3.25])), llueve: GB('llueve', r2(B.llueve + .05)),
    chofs: GB('chofs', mas(B.llueve, [.9, 1.3, 1.6, 2.0, 2.5, 2.9, 3.4])), golpesB: GB('golpes', neg(a0B, [35, 37, 39, 42, 44, 46, 49, 51])), golpesKB: GB('golpesK', [1, 0, 2, 0, 1, 0, 0, 2]),
    golpesBecas: GB('golpesBecas', neg(a0B, [36, 40, 43, 47, 50])), ascensor: GB('ascensor', r2(B.END - .9)) };
  T.fase1 = rejArmaDN({ F: REJ_DN.F, golpes: T.golpes, K: T.golpesK, chucs: [...T.nacen.map(t => [t, 1]), ...T.imprimeMas.map(t => [t, 3])], resto: 12, pre: 'a',
    ataques: [[T.golpes[2] + .46, 1, 'ramiro'], [T.golpes[6] + .46, 0, 'copia'], [T.golpes[8] + .45, 1, 'ramiro']] });
  T.fase2 = rejArmaDN({ F: REJ_DN.M, golpes: T.golpesB, K: T.golpesKB, chucs: [], pre: 'b', resto: 0 });
  return REJ_T_DN = T; }

/* ---------- LA PELEA ARMADA: quién sale del arco, cuándo, por dónde va a la cola y a quién le pega quién ----------
   o.F (dónde están Ramiro y la Copia), o.golpes y o.K (los de Ramiro: la Copia devuelve el mismo 0,07 s después hacia el otro lado), o.chucs:
   [[t, cuántas]] (los instantes en que el arco imprime: cada uno saca hasta `cuántas` copias, a .3 s una de otra; si faltan, cada copia sale 2,2 s
   antes de que la necesiten), o.resto: cuántas copias más salen después (las que acaban rodeándolos), o.ataques: [[t, lado, a quién]] (una copia
   de la cola de ese lado le pega a Ramiro o a la Copia, que se tambalea). Devuelve { G (la lista de golpes de peleaDN), V: [{ id, lado, k, ts, tn,
   antes }] (las víctimas), X: [{ id, ts, i }] (las que sobran: el corro) } */
function rejArmaDN(o) { const F = o.F, Gt = o.golpes, n = Gt.length, V = [], X = [], huecos = [];
  for (const [t, c] of o.chucs) for (let j = 0; j < c; j++) huecos.push(rejR2DN(t + j * .3));
  huecos.sort((a, b) => a - b); let h = 0;
  for (let k = 0; k < n; k++) for (let s = 0; s < 2; s++) { const tn = Gt[k], lim = tn - 1.9; let ts;
    if (h < huecos.length && huecos[h] <= lim) ts = huecos[h++]; else ts = rejR2DN(tn - 2.3);
    V.push({ id: o.pre + (2 * k + s), lado: s, k, ts, tn }); }
  for (const v of V) v.antes = V.filter(u => u.lado === v.lado && u.k < v.k).map(u => u.tn);
  for (let i = 0; i < (o.resto ?? 0); i++) { const ts = h < huecos.length ? huecos[h++] : rejR2DN(Gt[n - 1] + .6 + i * .35); X.push({ id: o.pre + 'x' + i, ts, i }); }
  const G = [];
  for (let k = 0; k < n; k++) { const tipo = REJ_TIPOS_DN[o.K[k] ?? 0] || 'canto'; G.push({ t: Gt[k], quien: 'ramiro', a: o.pre + (2 * k), tipo, copia: o.pre + (2 * k + 1), dtCopia: .07, final: 'arruga' }); }
  /* las copias que les pegan a ellos: la primera de la cola de ese lado arremete */
  for (const [t, s, a] of o.ataques || []) { const v = V.find(u => u.lado === s && u.tn > t + .35); if (v) G.push({ t: rejR2DN(t), quien: v.id, a, tipo: 'canto', cae: false, empuje: 26 }); }
  G.sort((a, b) => a.t - b.t);
  return { G, V, X, F, pre: o.pre }; }

/* DÓNDE ESTÁ UNA VÍCTIMA en t: sale del arco (imprime .9 s), va a su sitio en la cola de su lado (que avanza cada vez que cae la de delante) y
   llega al sitio del golpe .15 s antes de que le peguen. Devuelve [x, z, anda] */
function rejColaDN(t, v, F) { const sg = v.lado ? 1 : -1, sx = v.lado ? F.cx + 70 : F.rx - 50, G = REJ_DN.GAP, jz = (hsh(v.k * 2 + v.lado, 3.3) - .5) * 50;
  let slot = 1 - sm(clamp((t - (v.tn - .6)) / .42)); for (const a of v.antes) slot += 1 - sm(clamp((t - (a + .12)) / .42));
  slot = Math.min(slot, 4.2); const qx = sx + sg * G * slot, qz = F.z + jz * Math.min(1, slot), A = REJ_DN.ARCO, t0 = v.ts + .9;
  if (t < t0) return [A[0], A[1], 0];
  const d = Math.hypot(qx - A[0], qz - A[1]), dur = Math.max(.35, d / 300), u = (t - t0) / dur;
  if (u < 1) { const w = sm(u); return [lerp(A[0], qx, w), lerp(A[1], qz, w), 1]; }
  return [qx, qz, Math.abs(slot - Math.round(slot)) > .08 ? 1 : 0]; }

/* EL CORRO: la i-ésima de las n copias que los rodean contra el mostrador (en una elipse por delante y a los lados) */
function rejCorroDN(i, n = 12) { const M = REJ_DN.M, cx = (M.rx + M.cx) / 2, a = PI * (i + .5) / n, rx = 170 + (i % 2) * 22, rz = 128 + (i % 3) * 10;
  return [cx + Math.cos(a) * rx, M.z + 6 - Math.sin(a) * rz]; }
/* dónde esperan las que sobran mientras dura la pelea (a los lados, detrás de las colas) */
function rejEsperaDN(i) { const F = REJ_DN.F, s = i % 2 ? 1 : -1, r = Math.floor(i / 2); return [s > 0 ? F.cx + 120 + r * 46 : F.rx - 120 - r * 46, F.z + 120 + (r % 2) * 50]; }
/* el avance a pasos (uno por paso de la música): 0…1 */
function rejPasosDN(t, P) { let n = 0; for (const p of P) { if (t >= p + .2) n++; else if (t > p) { n += sm((t - p) / .2); break; } else break; } return n / P.length; }

/* ---------- ayudas de cámara (las mismas cuentas que la escena del tejado) ---------- */
/* encuadra el punto (x, altura h, z) en la y de pantalla sy con ps unidades por cm; o.d (distancia), o.alt (altura de la cámara), o.dx */
const rejCamDN = (x, z, ps, h, sy, o = {}) => cEncXCB(x, z, ps, -h, sy, x + (o.dx ?? 0), z - (o.d ?? 420), -(o.alt ?? 70));
const rejEmpujaDN = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k });
/* el plano que toca: L = [[t0, cámara (o función de t), empuje]…], con un empuje lento hasta el corte siguiente */
function rejPlanoDN(t, L) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, c, k = 1.03] = L[i], b = i < L.length - 1 ? L[i + 1][0] : a + 5, cam = typeof c === 'function' ? c(t) : c;
  return { i, a, b, cam: rejEmpujaDN(cam, lerp(1, k, sm(seg(t, a, b)))) }; }
/* el temblor de los golpes: L = instantes, f = fuerza */
function rejTiemblaDN(c, t, L, f = 1) { let a = 0; for (const h of L) { const d = t - h; if (d >= 0 && d < .5) a += f * Math.exp(-d * 9); } if (a < .01) return c; const k = Math.floor(t * 40);
  return { ...c, tx: (c.tx ?? 0) + (hsh(k, 1) - .5) * 16 * a, ty: (c.ty ?? 0) + (hsh(k, 2) - .5) * 11 * a }; }
const rejSitioDN = (n, d) => typeof SITIOS_DN !== 'undefined' && SITIOS_DN.cam && SITIOS_DN.cam[n] ? cEnc(...SITIOS_DN.cam[n]) : d;
const rejSitio2DN = (n, d) => typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.cam && SITIOS2_DN.cam[n] ? cEnc(...SITIOS2_DN.cam[n]) : d;

/* ---------- ayudas de dibujo ---------- */
const rejPasoDN = (t, hz = 11) => Math.floor(t * hz) % 2 ? 'walk1' : 'walk0';
/* un camino por tramos K = [[t, x, z]…] → { x, z, anda } */
function rejRutaDN(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], anda: 0 }; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const u = (t - a[0]) / (b[0] - a[0]); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), anda: 1 }; } }
  const e = K[K.length - 1]; return { x: e[1], z: e[2], anda: 0 }; }
/* el clavel en color en la esquina de la Copia (lo pinta la escena del tejado, tejClavelDN; con guarda) */
const rejClavelDN = (t, x, z, o = {}) => { if (typeof tejClavelDN === 'function') tejClavelDN(t, x, z, o); };
/* Ramiro (ramDueloTN de «Operación Tóner», o ramiroMQ) */
function rejRamDN(put_, t, x, z, o = {}) { if (typeof ramDueloTN === 'function') return ramDueloTN(put_, t, x, o.y ?? 0, z, o); if (typeof ramiroMQ === 'function') return ramiroMQ(put_, t, x, z, { flip: o.flip }); return null; }
function rejCopiaDN(put_, t, x, z, o = {}) { if (typeof copiaMT === 'function') return copiaMT(put_, t, x, z, o); if (typeof copiaCV === 'function') return copiaCV(put_, t, x, z, o); return null; }
/* el decorado: el vestíbulo de B2 (o el arco de B si no está) */
function rejVestDN(t, o) { if (typeof vestibuloBecasDN === 'function') return vestibuloBecasDN(t, o);
  if (typeof arcoDN === 'function') return arcoDN(t, { pita: o.pita, items: o.items, color: o.color });
  fill('#3a3c44'); if (o.items) { o.items(put, t); flush(); } return null; }
const rejTonoDN = () => typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.tono ? SITIOS2_DN.tono.vestibulo : { tone: [222, 224, 232], vig: .52 };
const rejSitiosBecDN = () => typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.sitios && SITIOS2_DN.sitios.VESTIBULO ? SITIOS2_DN.sitios.VESTIBULO.becarios.sitios : [];
/* los becarios de las pasarelas (becariosDN de P; si no está, vecTP 'becario' en unos pocos sitios) */
function rejBecasDN(put_, t, o) { if (typeof becariosDN === 'function') return becariosDN(put_, t, o);
  const S = o.sitios || []; for (let i = 0; i < S.length; i += 6) { const p = S[i]; if (typeof vecTP === 'function') vecTP(put_, t, 'becario', {}, p[0], p[2], { y: p[1] }); } return null; }
function rejBlasDN(put_, t, f, x, z, o) { if (typeof blasMT === 'function') return blasMT(put_, t, f, x, z, o); if (typeof vecTP === 'function') vecTP(put_, t, ELENCO.blas ? 'blas' : 'becario', f, x, z, o); return null; }
/* las copias de ataque que no salen en la lista de golpes (el corro) */
function rejAtaqueDN(put_, t, x, y, z, o) { if (typeof copiaAtaqueDN === 'function') return copiaAtaqueDN(put_, t, x, y, z, o);
  if (typeof vecTP === 'function' && !(o.imprime != null && t < o.imprime) && !(o.moja != null && t > o.moja + 1)) vecTP(put_, t, 'ramiro', { spy: true, feet: true }, x, z, { flip: o.flip }); return null; }

/* ---------- la pelea: arma el reparto de peleaDN en t ---------- */
/* A = la pelea armada (rejArmaDN) · RC(t) → { r: [x, z], c: [x, z], rp, cp } dónde están Ramiro y la Copia y su postura de reposo ·
   extra(Q): añade o cambia a quien haga falta. Devuelve Q */
function rejRepartoDN(t, A, RC, o = {}) { const P = RC(t), Q = {};
  Q.ramiro = { tipo: 'ramiro', x: P.r[0], z: P.r[1], dir: -1, mira: -1, pose: P.rp, o: { wet: o.mojados ? 1 : 0, cansado: P.cansado ?? 0, ...(P.ro || {}) } };
  Q.copia = { tipo: 'copia', x: P.c[0], z: P.c[1], dir: 1, mira: 1, pose: P.cp, o: { clavel: 1, mojada: o.mojados ? .8 : 0, ...(P.co || {}) } };
  for (const v of A.V) { if (t < v.ts - .05) continue; const [x, z, anda] = rejColaDN(t, v, A.F), mira = v.lado ? 'copia' : 'ramiro';
    Q[v.id] = { tipo: 'ataque', x, z, mira, imprime: v.ts, pose: anda ? rejPasoDN(t + v.k * .13, 12) : 'guard', o: o.victima ? o.victima(v, t) : {} }; }
  if (o.extra) o.extra(Q, t);
  return Q; }

/* =========================== EL SIETE =========================== */
function rejSieteDN(t) { const S = DNREJ, Q = REJ_DN, BM = typeof BUS_MN !== 'undefined' ? BUS_MN : null;
  const Va = BM ? BM.asiento(2, 'v') : [-54, 460], Pa = BM ? BM.asiento(2, 'p') : [-158, 384], bote = typeof busBoteMN === 'function' ? busBoteMN(t) : 0, Y0 = BM ? BM.Y : 38;
  const rx = Va[0], rz = Va[1], cx = Pa[0], cz = Pa[1], vx = cx + Q.VASO_DX, vz = cz - 4;
  /* el clavel: del vaso al celo, en la última línea (se inclina hasta el vaso: tac en .5) */
  const eA = S.siempre + .55, eB = eA + 1.3, eu = seg(t, eA, eB), pasa = eA + .65, enCelo = t >= pasa, cl = sm(seg(t, pasa, pasa + .3));
  /* Ramiro mira a la Copia cuando le habla; en «En Rejilla llueve siempre» mira por la ventanilla */
  const ramMira = (t >= S.porque - .5 && t < S.eco5E) || (t >= S.atodos - .4 && t < S.riegaE + .2);
  const C = { siete: rejSitioDN('siete', rejCamDN(15, 420, 2.9, 86, -10, { d: 480, alt: 140 })), dos: rejSitioDN('sieteDos', rejCamDN(-106, 420, 5, 74, 30, { d: 480, alt: 125 })),
    ram: rejSitioDN('sieteRamiro', rejCamDN(-2, 460, 6.4, 70, 30, { d: 560, alt: 105 })), cop: rejSitioDN('sieteCopia', rejCamDN(-154, 384, 6.2, 70, 30, { d: 484, alt: 105 })) };
  const P = rejPlanoDN(t, [[S.A, C.siete, 1.07], [S.porque - .2, C.ram, 1.03], [S.eco5 - .25, C.cop, 1.03], [S.clavel - .3, C.dos, 1.05], [S.atodos - .25, C.ram, 1.03], [S.riega - .25, C.cop, 1.03], [S.siempre - .3, C.dos, 1.04]]);
  camSet(P.cam); fill('#000');
  const gris = lerp(.3, .78, sm(seg(t, S.A, S.arco)));
  const vaso = clavel => { if (typeof vasoMT === 'function') vasoMT(vx, Y0 + bote, vz, { ...Q.CLAVEL, t, ...(clavel ? {} : { clavel: false }) }); };
  const cOpts = { y: Y0 + bote, flip: false, clavel: enCelo ? cl : 0, ...(eu > 0 && eu < 1 ? { endereza: eu, hasta: [vx + 2, Y0 + bote + 24, cz] } : {}) };
  if (typeof sieteDN === 'function') sieteDN(t, { gris,
    items: put_ => { if (typeof ramiroMQ === 'function') ramiroMQ(put_, t, rx, rz, { sentado: 1, y: Y0 + bote, flip: ramMira });
      rejCopiaDN(put_, t, cx, cz, cOpts); put_(vz, () => vaso(!enCelo)); },
    color: put_ => { put_(() => { vaso(!enCelo); if (enCelo && !(eu > 0 && eu < 1)) rejClavelDN(t, cx, cz, { y: Y0 + bote, clavel: cl }); }); } });
  else fill('#2a2e38');
  postFx(t, typeof TONO_DN !== 'undefined' ? TONO_DN.siete : { tone: [232, 234, 240], vig: .6 });
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); fadeTo('#000', seg(t, S.arco - .3, S.arco - .02)); }

/* =========================== EL VESTÍBULO: LA PELEA =========================== */
/* dónde están Ramiro y la Copia en DNREJ (entran, se paran, se dan la espalda, pelean, reculan hasta el mostrador) */
function rejRCDN(t, T) { const S = DNREJ, Q = REJ_DN, F = Q.F, M = Q.M, a0 = S.arco;
  const R = rejRutaDN(t, Q.ENTRA.ram.map(([d, x, z]) => [a0 + d, x, z])), C = rejRutaDN(t, Q.ENTRA.cop.map(([d, x, z]) => [a0 + d, x, z]));
  /* espalda con espalda: hasta «espalda» miran al arco (de cara a cámara: de lado, hacia la derecha); en «espalda» Ramiro se gira a la izquierda */
  const re = t >= S.espalda + .2, ce = t >= S.espalda2 + .3, rec = seg(t, T.rodean + .1, T.rodean + 2.4), w = sm(rec);
  let r = [R.x, R.z], c = [C.x, C.z], rp = R.anda ? rejPasoDN(t) : (t > S.seguridad ? 'guard' : 'stand'), cp = 'guard';
  if (rec > 0) { r = [lerp(F.rx, M.rx, w), lerp(F.z, M.z, w)]; c = [lerp(F.cx, M.cx, w), lerp(F.z, M.z, w)]; if (rec < 1) rp = rejPasoDN(t, 8); }
  /* hasta «Espalda con espalda.» se miran de frente (Ramiro a la derecha, la Copia a la izquierda); luego cada uno se da la vuelta */
  return { r, c, rp, cp, rFlip: re, cFlip: !ce, anda: R.anda, canda: C.anda,
    cansado: sm(seg(t, T.golpes[T.golpes.length - 1], S.demasiados)) * .8 }; }

function sceneRejillaDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNREJ;
  if (t < S.arco) return rejSieteDN(t);
  const T = rejTiemposDN(), Q = REJ_DN, F = Q.F, M = Q.M, A = T.fase1, RC = rejRCDN(t, T), lucha = t >= S.pelea - .9;
  /* LAS CÁMARAS */
  const mid = (F.rx + F.cx) / 2, mM = (M.rx + M.cx) / 2;
  const C = { entra: rejCamDN(-40, 520, 2.1, 70, 60, { d: 520, alt: 150 }),
    general: rejSitio2DN('vestibuloBecas', rejCamDN(0, 1000, .42, 560, 30, { d: 1900, alt: 400 })),
    arco: rejCamDN(-70, 470, 2.4, 60, 70, { d: 520, alt: 130 }), espaldaR: rejCamDN(mid - 10, F.z, 4.8, 30, 150, { d: 360, alt: 70 }), espaldaC: rejCamDN(mid + 8, F.z, 4.8, 34, 150, { d: 360, alt: 74 }),
    medio: rejCamDN(mid + 20, F.z, 3.1, 40, 170, { d: 440, alt: 120 }), izq: rejCamDN(F.rx - 90, F.z, 3.8, 35, 170, { d: 400, alt: 90 }), der: rejCamDN(F.cx + 110, F.z, 3.8, 35, 170, { d: 400, alt: 90 }),
    escala: rejCamDN(-60, 700, 1.05, 260, 150, { d: 1150, alt: 230 }), corro: rejCamDN(mM + 20, M.z - 40, 2.2, 0, 170, { d: 620, alt: 420 }),
    demasiados: rejCamDN(mM - 4, M.z - 30, 3.3, 30, 60, { d: 420, alt: 360 }) };
  const g = T.golpes, P = rejPlanoDN(t, [[S.arco, C.entra, 1.04], [S.seguridad - .3, C.general, 1.05], [S.imprime - .1, C.arco, 1.04], [S.espalda - .2, C.espaldaR, 1.03], [S.espalda2 - .2, C.espaldaC, 1.03],
    [S.pelea - .9, C.medio, 1.02], [g[2] + .4, C.izq, 1.03], [g[4] + .45, C.escala, 1.03], [g[5] + .5, C.der, 1.02], [g[7] + .45, C.medio, 1.05], [T.rodean - .1, C.corro, 1.06], [S.demasiados - .3, C.demasiados, 1.04]]);
  camSet(rejTiemblaDN(P.cam, t, lucha ? [...g, ...A.G.filter(x => x.quien !== 'ramiro').map(x => x.t)] : [], P.cam.zoom > 1.5 ? .8 : .5)); fill('#000');
  /* la pelea */
  const corroU = rejPasosDN(t, T.pasos);
  const reparto = rejRepartoDN(t, A, () => ({ r: RC.r, c: RC.c, rp: RC.rp, cp: RC.cp, cansado: RC.cansado }), {
    extra: Q2 => { for (const x of A.X) { if (t < x.ts - .05) continue; const E = rejEsperaDN(x.i), K = rejCorroDN(x.i), t0 = x.ts + .9, A0 = REJ_DN.ARCO;
      const llega = sm(clamp((t - t0) / .9)), p0 = [lerp(A0[0], E[0], llega), lerp(A0[1], E[1], llega)], p = [lerp(p0[0], K[0], corroU), lerp(p0[1], K[1], corroU)], anda = (t > t0 && llega < 1) || (corroU > 0 && corroU < 1 && (t * 3.1) % 1 < .7);
      Q2[x.id] = { tipo: 'ataque', x: p[0], z: p[1], mira: p[0] < (RC.r[0] + RC.c[0]) / 2 ? 'ramiro' : 'copia', imprime: x.ts, pose: anda ? rejPasoDN(t + x.i * .17, 12) : 'guard', o: {} }; } } });
  /* fuera de la pelea, Ramiro y la Copia van a mano (entran y se giran) */
  if (!lucha) { reparto.ramiro.mira = RC.rFlip ? -1 : 1; reparto.ramiro.dir = reparto.ramiro.mira; reparto.copia.mira = RC.cFlip ? -1 : 1; reparto.copia.dir = reparto.copia.mira;
    reparto.ramiro.guardia = RC.rp !== 'stand'; reparto.ramiro.pose = RC.rp; }
  let PL = null;
  const scan = (() => { let s = 0; const L = [...A.V, ...A.X]; for (const v of L) { const e = t - v.ts; if (e >= 0 && e < .9) s = Math.max(s, e / .9); } return s; })();
  const est = t < S.seguridad ? 'miran' : t < S.pelea ? 'miran+murmuran' : (i, b) => (hsh(i, 5) < .4 ? 'sorpresa' : 'miran');
  const V = rejVestDN(t, { pita: T.pita, arco: { scan: scan > 0 && scan < 1 ? scan : 0 }, gris: .9,
    items: put_ => {
      rejBecasDN(put_, t, { sitios: rejSitiosBecDN(), estado: est, mira: [mid, F.z], semilla: 3 });
      if (typeof peleaDN === 'function') { PL = peleaDN(t, A.G, reparto); peleaDibujaDN(put_, t, PL); }
      else { rejRamDN(put_, t, RC.r[0], RC.r[1], { flip: RC.rFlip }); rejCopiaDN(put_, t, RC.c[0], RC.c[1], { flip: RC.cFlip, clavel: 1 }); } },
    color: put_ => { put_(() => { if (PL && typeof peleaFxDN === 'function') peleaFxDN(t, PL, { k: 1.1 });
      const Cs = PL && PL.de.copia; if (Cs && !Cs.vuela && !Cs.yace && !(Cs.golpe && Cs.golpe.u > 0 && Cs.golpe.u < 1)) rejClavelDN(t, Cs.base[0] + (Cs.x - Cs.base[0]), Cs.z, { anda: RC.canda && !lucha ? 1 : 0 }); }); } });
  postFx(t, rejTonoDN());
  POS.megafonia = H; POS.gris = H;
  fadeTo('#000', 1 - seg(t, S.arco, S.arco + .35)); }

/* =========================== LOS BECARIOS =========================== */
let BECA_T_DN = null;
/* los dos becarios que hablan: [x, desde, hasta] (en la primera pasarela del fondo) */
const BECA_HABLAN_DN = S => [[-470, S.fichabamos, S.fichabamosE], [440, S.aviones1, S.aviones1E]];
/* los tiempos propios de DNBECAS (una vez) */
function becaTiemposDN() { if (BECA_T_DN) return BECA_T_DN; const T = rejTiemposDN(), B = DNBECAS, A = T.fase1;
  /* el corro: las copias que quedan al final de DNREJ (A.X), en su sitio del corro; las 7 primeras se deshacen en los chofs (el orden: las de en medio,
     que son las que más lluvia cogen); las otras 5 las empujan los becarios a la lluvia (golpesBecas) */
  const orden = A.X.map(x => x.i).sort((a, b) => Math.abs(a - 5.5) - Math.abs(b - 5.5)), moja = {}, empuja = {};
  orden.slice(0, 7).forEach((i, j) => { moja[i] = T.chofs[j] ?? (T.llueve + 1 + j * .4); });
  orden.slice(7).forEach((i, j) => { empuja[i] = T.golpesBecas[j] ?? (B.luchan + .9 + j * 1.3); });
  /* los que bajan por la escalera de la izquierda: N, uno cada `paso` cm, a `vel` cm/s, desde t0; abajo, cada uno va a su sitio alrededor de la pelea */
  const baja = { t0: B.luchan - .4, n: 26, paso: 42, vel: 340, via: [-700, 720] };
  baja.sitio = i => { const M = REJ_DN.M, sd = i % 2 ? 1 : -1, r = Math.floor(i / 2), c = r % 4, f = Math.floor(r / 4);
    return [sd < 0 ? M.rx - 150 - c * 52 - f * 18 : M.cx + 150 + c * 52 + f * 18, M.z + 110 + f * 62 + (hsh(i, 4.4) - .5) * 24]; };
  /* el pasillo hasta el ascensor: los que bajaron se ponen en dos filas, desde la punta del mostrador hasta el fondo */
  const pas = []; for (let k = 0; k < 13; k++) { const u = k / 12, x = lerp(-270, -40, u), z = lerp(620, 1270, u); pas.push([x - 108, z], [x + 108, z]); }
  /* los golpes de la lucha: los de Ramiro y la Copia (fase2) y los empujones de los becarios hasta la lluvia ('agua': ¡CHOF!) */
  const golB = T.fase2.G.concat(Object.entries(empuja).map(([i, te]) => ({ t: te, a: A.pre + 'x' + i, tipo: 'agua' }))).sort((a, b) => a.t - b.t);
  /* las bolas de papel que dejó la pelea de DNREJ (donde cayó cada víctima: su sitio del golpe + lo lejos que sale despedida + lo que rueda) */
  const LJ = { canto: 90, voladora: 210, giro: 200 }, bolas = A.V.map(v => { const F = REJ_DN.F, sg = v.lado ? 1 : -1, sx = v.lado ? F.cx + 70 : F.rx - 50, tipo = REJ_TIPOS_DN[T.golpesK[v.k] ?? 0] || 'canto';
    return [sx + sg * ((LJ[tipo] ?? 120) + 18), F.z + (hsh(v.k, 6.1) - .5) * 20, hsh(v.k * 2 + v.lado, 3.3)]; });
  return BECA_T_DN = { ...T, moja, empuja, baja, pasillo: pas, golB, bolas }; }

/* el becario i de los que bajan: [x, h, z, anda] */
function becaBajaDN(t, i, Bj) { const E = REJ_DN.ESC, d = Bj.vel * (t - Bj.t0) - i * Bj.paso, Ls = Math.hypot(E.top[1] - E.bot[1], E.top[2] - E.bot[2]);
  if (d <= 0) return [E.top[0] - 20 - Math.min(160, -d * .6), E.top[1], E.top[2] + Math.min(240, -d), 0];
  if (d < Ls) { const u = d / Ls; return [E.top[0], lerp(E.top[1], E.bot[1], u), lerp(E.top[2], E.bot[2], u), 1]; }
  /* abajo, por detrás de la punta del mostrador (W): así no pasan por delante de Ramiro y la Copia */
  const S = Bj.sitio(i), W = Bj.via || [E.bot[0], E.bot[2]], P = [[E.bot[0], E.bot[2]], W, S]; let d2 = d - Ls;
  for (let k = 1; k < P.length; k++) { const a = P[k - 1], b = P[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d2 < l) { const u = d2 / Math.max(1, l); return [lerp(a[0], b[0], u), 0, lerp(a[1], b[1], u), 1]; } d2 -= l; }
  return [S[0], 0, S[1], 0]; }

/* EL RECUERDO: un avión de papel rosa que cruza un cielo de Almagre (en una viñeta arriba a la derecha), con «Desde Rejilla, con amor» */
function becaRecuerdoDN(t, t0, t1) { const a = Math.min(clamp((t - t0) / .4), clamp((t1 - t) / .4)); if (a <= .01) return; const k = H / 1000, w = 560 * k, h = 330 * k, x0 = W - w - 60 * k, y0 = 70 * k, u = clamp((t - t0) / (t1 - t0));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(20,16,24,.45)'; ctx.fillRect(x0 + 10 * k, y0 + 12 * k, w, h);
  ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.save(); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, 'rgb(122,178,226)'); g.addColorStop(.7, 'rgb(250,214,170)'); g.addColorStop(1, 'rgb(244,190,150)'); ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  /* los tejados de Almagre al fondo y el sol */
  ctx.fillStyle = 'rgba(255,240,200,.85)'; ctx.beginPath(); ctx.arc(x0 + w * .78, y0 + h * .62, 38 * k, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(176,92,70)'; ctx.beginPath(); ctx.moveTo(x0, y0 + h); for (let i = 0; i <= 12; i++) { const xx = x0 + i * w / 12, hh = h * (.16 + .1 * hsh(i, 3)); ctx.lineTo(xx, y0 + h - hh); ctx.lineTo(xx + w / 24, y0 + h - hh - 18 * k * hsh(i, 5)); } ctx.lineTo(x0 + w, y0 + h); ctx.fill();
  ctx.fillStyle = 'rgb(214,176,120)'; ctx.fillRect(x0 + w * .18, y0 + h * .44, 26 * k, h * .4); ctx.beginPath(); ctx.moveTo(x0 + w * .18 - 6 * k, y0 + h * .44); ctx.lineTo(x0 + w * .18 + 13 * k, y0 + h * .34); ctx.lineTo(x0 + w * .18 + 32 * k, y0 + h * .44); ctx.fill();
  /* el avión */
  const px = x0 + lerp(-.1, 1.05, u) * w, py = y0 + h * (.5 - .22 * Math.sin(u * PI)) + Math.sin(u * 9) * 8 * k;
  if (typeof avionPantMN === 'function') { avionPantMN(px, py, 150 * k, -.08 + Math.cos(u * 9) * .06, { col: 2, rumbo: .25, elev: .5 }); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; }   /* (avionPantMN deja puesta la transformación del mundo) */
  else { ctx.fillStyle = 'rgb(250,190,210)'; ctx.beginPath(); ctx.moveTo(px + 70 * k, py); ctx.lineTo(px - 60 * k, py - 26 * k); ctx.lineTo(px - 40 * k, py + 20 * k); ctx.fill(); }
  ctx.globalAlpha = a * clamp((u - .25) / .2); ctx.fillStyle = 'rgb(200,70,120)'; ctx.font = `700 ${Math.round(34 * k)}px "Caveat", cursive`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('Desde Rejilla, con amor', x0 + 24 * k, y0 + 50 * k);
  ctx.restore();
  ctx.globalAlpha = a; ctx.strokeStyle = 'rgb(250,246,236)'; ctx.lineWidth = 6 * k; ctx.strokeRect(x0, y0, w, h); ctx.restore(); T0(); }

function sceneBecariosDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNBECAS, T = becaTiemposDN(), Q = REJ_DN, M = Q.M, A = T.fase1, A2 = T.fase2;
  const mM = (M.rx + M.cx) / 2, B = Q.BLAS, llueve = T.llueve, luchan = S.luchan, av0 = T.avionesB, sitios = rejSitiosBecDN();
  /* ---- cámaras ---- */
  const C = { corro: rejCamDN(mM + 20, M.z - 40, 2.2, 0, 170, { d: 620, alt: 420 }), general: rejSitio2DN('vestibuloBecas', rejCamDN(0, 1000, .42, 560, 30, { d: 1900, alt: 400 })),
    pisos: rejSitio2DN('vestibuloPisos', rejCamDN(0, 1300, .62, 700, 20, { d: 1700, alt: 500 })),
    pasarela: rejCamDN(-260, 1360, 2.6, 420, 120, { d: 560, alt: 470 }), blas: rejCamDN(B[0] + 30, B[2] - 20, 5.4, B[1] + 34, 130, { d: 380, alt: B[1] + 60 }),
    becario: rejCamDN(-440, 1302, 6.2, 410, 40, { d: 330, alt: 430 }), becario2: rejCamDN(495, 1302, 6.2, 410, 40, { d: 330, alt: 430, dx: -55 }),
    copias: rejCamDN(mM + 10, M.z - 30, 3.2, 40, 160, { d: 430, alt: 170 }), ventana: rejSitio2DN('vestibuloVentana', rejCamDN(-420, 1500, 1.4, 570, 0, { d: 700, alt: 500 })),
    lucha: rejCamDN(mM + 80, M.z - 20, 1.45, 60, 150, { d: 820, alt: 240 }), ramiro: rejCamDN(M.rx + 6, M.z, 5.2, 30, 60, { d: 340, alt: 280 }),
    trio: rejCamDN(mM - 44, M.z, 3.8, 30, 80, { d: 380, alt: 300 }), camino: rejCamDN(-190, 860, 1.4, 40, 20, { d: 940, alt: 430, dx: 30 }), aviones: rejCamDN(0, 1300, .74, 640, -10, { d: 1550, alt: 430 }) };
  const L = [[S.A, C.corro, 1.04], [S.fase - .2, C.pisos, 1.06], [S.murmullo - .1, C.pasarela, 1.04], [S.p447 - .3, C.blas, 1.03], [S.nada - .2, C.general, 1.03], [S.nadaE + .1, C.pasarela, 1.05],
    [S.fichabamos - .25, C.becario, 1.03], [S.aviones1 - .2, C.becario2, 1.02], [S.torrija - .25, C.blas, 1.04], [S.aviones - .1, C.aviones, 1.08], [av0 + 2.6, C.copias, 1.03], [S.esquinas - .25, C.blas, 1.02],
    [S.ventanas - .1, C.ventana, 1.04], [S.llueve - .1, C.general, 1.03], [T.chofs[1] - .3, C.copias, 1.03], [luchan - .2, C.lucha, 1.03], [luchan + 3.4, C.trio, 1.03], [S.llueve2 - .2, C.ramiro, 1.03],
    [S.p448 - .3, C.trio, 1.03], [S.atascarnos - .2, C.ramiro, 1.03], [S.camino - .1, C.camino, 1.05]];
  const P = rejPlanoDN(t, L), lucha = t >= luchan - .2 && t < S.camino;
  camSet(rejTiemblaDN(P.cam, t, lucha ? T.golpesB : [], .6)); fill('#000');
  /* ---- Ramiro y la Copia: en el mostrador; en `camino`, hacia el ascensor ---- */
  const cam0 = S.camino + .2, ca = seg(t, cam0, S.END), Ka = [[cam0, M.rx, M.z], [cam0 + 1.2, -300, 500], [cam0 + 2.2, -250, 660], [S.END + 2, -110, 1000]], Kc = [[cam0 + .1, M.cx, M.z], [cam0 + 1.1, -240, 480], [cam0 + 2.1, -195, 630], [S.END + 2, -60, 960]];
  const Ra = rejRutaDN(t, Ka), Ca = rejRutaDN(t, Kc), mojados = t > llueve + .3;
  const RC = () => ({ r: [Ra.x, Ra.z], c: [Ca.x, Ca.z], rp: Ra.anda ? rejPasoDN(t, 9) : 'guard', cp: 'guard', cansado: lerp(.8, 0, sm(seg(t, S.A, S.recuerdan))) });
  /* ---- el corro (las copias que quedan de DNREJ) ---- */
  const mira = av0 - .2 < t && t < llueve + 2 ? 1 : 0;
  const reparto = rejRepartoDN(t, A2, RC, { mojados, extra: Q2 => {
    for (const x of A.X) { const K = rejCorroDN(x.i), m = T.moja[x.i], e = T.empuja[x.i], arriba = mira && hsh(x.i, 9) < .7;
      const o = { eye: arriba ? 'w' : 'f' }; if (m != null) o.moja = m;
      Q2[x.id] = { tipo: 'ataque', x: K[0], z: K[1], mira: K[0] < mM ? 'ramiro' : 'copia', pose: arriba ? ((t * 2 + x.i) % 1 < .5 ? 'block' : 'guard') : 'guard', o, imprime: x.ts }; } } });
  const golB = T.golB;
  /* ---- los becarios ---- */
  const vida = sm(seg(t, S.recuerdan, S.aviones)), alegre = t >= luchan - .5;
  const estPas = t < S.fase ? 'miran' : t < S.murmullo ? 'miran+sorpresa' : t < S.nadaE ? 'murmuran' : t < S.recuerdan + 1 ? 'miran' : t < S.aviones ? 'miran' : t < S.ventanas ? 'lanzan' : t < llueve ? 'alegres' : 'alegres+paraguas';
  const avOpts = { sitios, aviones: { t0: av0, n: 520, lanza: 3.2, semilla: 2 } };
  const Bj = T.baja, bajan = t >= Bj.t0 - 1;
  /* ---- Blas: en la pasarela; baja con los primeros por la escalera ---- */
  const blasBaja = t >= Bj.t0 + .2, bl = blasBaja ? becaBajaDN(t, -1.2, { ...Bj, sitio: () => [M.rx - 66, M.z - 4] }) : null;
  const blasPaso = sm(seg(t, S.p447 - .6, S.p447 - .1)), blasZ = B[2] - 30 * blasPaso;
  const blasF = { nombre: true, wide: (t >= S.porquecopiar && t < S.porquecopiarE + .3) || (t >= S.esquinas - .1 && t < S.esquinasE + .5), happy: (t >= S.torrija && t < S.torrijaE + .4) || t >= S.p448 };
  let PL = null;
  const V = rejVestDN(t, { esquinas: clamp(rejPasosDN(t, T.crecs) * 1.05), lluvia: t >= llueve ? 1 : 0, lluvia0: llueve, gris: lerp(.9, .74, sm(seg(t, llueve, luchan + 2))),
    items: put_ => {
      rejBecasDN(put_, t, { sitios, estado: estPas, mira: [mM, M.z], vida, semilla: 3, aviones: avOpts.aviones,
        hueco: (x, z, i) => (Math.abs(x - B[0]) < 50 && Math.abs(z - B[2]) < 60) || (bajan && x < -700 && z > 200 && z < 960) || BECA_HABLAN_DN(S).some(([bx]) => Math.abs(x - bx) < 100 && z > 1290 && z < 1370) });
      if (t >= av0 - .1 && typeof avionesDN === 'function') avionesDN(t, av0, { put_, becarios: { sitios }, n: 520, lanza: 3.2, semilla: 2, hacia: [mM + 200, 160, 760], radio: 520, vuelo: 2.2, fin: 'cae', k: 1.25, posados: t < llueve + 1.2 });
      /* los que bajan */
      /* (en `camino`, se apartan y hacen el pasillo hasta el ascensor) */
      if (bajan) { const L2 = [], pu = sm(seg(t, S.camino - .4, S.camino + 1.1)); for (let i = 0; i < Bj.n; i++) { const p = becaBajaDN(t, i, Bj), q = T.pasillo[i % T.pasillo.length]; L2.push(pu > 0 ? [lerp(p[0], q[0], pu), lerp(p[1], 0, pu), lerp(p[2], q[1], pu)] : [p[0], p[1], p[2]]); }
        rejBecasDN(put_, t, { sitios: L2, semilla: 7, mira: pu > .9 ? [-150] : [mM, M.z], vida: 1, estado: (i, b) => { const p = becaBajaDN(t, i, Bj); return pu > 0 && pu < 1 ? 'andan+caja' : p[3] ? 'empujan+caja' : (i % 3 === 0 ? 'alegres+vida+paraguas' : i % 3 === 1 ? 'empujan+vida+caja' : 'alegres+vida'); } }); }
      /* las bolas de papel de la primera pelea */
      if (typeof pelBolaDN === 'function') for (const [bx, bz, h] of T.bolas) put_(bz - .3, () => pelBolaDN(bx, 0, bz, 10, h, 1 + h * 2, 1));
      /* los dos becarios que hablan (en la primera pasarela del fondo, uno a cada lado): con boca */
      if (t >= S.fichabamos - 1 && t < S.aviones1E + .6 && typeof vecTP === 'function') for (const [bx, a, b] of BECA_HABLAN_DN(S)) { const hab = t >= a && t < b - .25 && Math.floor(t * 8) % 2 === 0;
        vecTP(put_, t, 'becario', { talk: hab, happy: t > S.aviones1 && bx > 0, wide: bx < 0 && t < a + 1.2 }, bx, 1300, { y: 380, flip: bx > 0, who: 'nadie', k: 1.22 }); }
      /* Blas */
      if (bl) rejBlasDN(put_, t, blasF, bl[0], bl[2], { y: bl[1], anda: bl[3], flip: true });
      else rejBlasDN(put_, t, blasF, B[0], blasZ, { y: B[1], flip: false, anda: blasPaso > 0 && blasPaso < 1 ? 1 : 0, lleva: t >= S.torrija - .5 && t < av0 + .3 ? 'avion' : null });
      /* los becarios que empujan a las copias del corro hasta la lluvia (uno por golpe de becario) */
      for (const [i, te] of Object.entries(T.empuja)) { const K = rejCorroDN(+i), sg = K[0] < mM ? -1 : 1, u = sm(seg(t, te - 1.6, te - .25)), x = K[0] + sg * lerp(220, 34, u), z = K[1] + lerp(-60, 0, u);
        const va = sm(seg(t, te + .35, te + 1.05));
        if (t > te - 1.8 && t < S.camino - .1) rejBecasDN(put_, t, { sitios: [[x + (t > te ? sg * 30 * sm(seg(t, te, te + .4)) : 0) + sg * 230 * va, 0, z + 150 * va]], semilla: 11 + +i, mira: [K[0]], vida: 1, estado: t < te + .5 ? 'empujan+caja' : 'alegres+paraguas' }); }
      if (typeof peleaDN === 'function') { PL = peleaDN(t, t >= luchan - .2 ? golB : [], reparto); peleaDibujaDN(put_, t, PL, { opc: { ramiro: { wet: mojados ? 1 : 0 } } }); }
      else { rejRamDN(put_, t, Ra.x, Ra.z, { flip: true }); rejCopiaDN(put_, t, Ca.x, Ca.z, { flip: false, clavel: 1 }); } },
    color: put_ => { put_(() => {
      if (PL && typeof peleaFxDN === 'function') peleaFxDN(t, PL, { k: 1.1 });
      /* el ¡CHOF! de cada copia del corro que se deshace con la lluvia */
      if (typeof onoDN === 'function') for (const [i, m] of Object.entries(T.moja)) if (t >= m && t < m + .9) { const K = rejCorroDN(+i); onoDN('¡CHOF!', t, m, K[0], 40, K[1], { k: .95, col: '#cfe8ff' }); }
      const Cs = PL && PL.de.copia; if (Cs && !Cs.vuela && !Cs.yace && !(Cs.golpe && Cs.golpe.u > 0 && Cs.golpe.u < 1)) rejClavelDN(t, Cs.x, Cs.z, { anda: Ca.anda });
      /* LA BANDADA: tres mil aviones de papel que cruzan el vestíbulo, en color */
      if (t >= av0 + .4 && t < S.esquinas - .25 && typeof bandadaPantMN === 'function') bandadaPantMN(t, av0 + .4, { n: 3000, dur: 3.0, de: [-.3, .3, .2, 1.05], hacia: [1, -.32], prof: .8, seed: 11, min: 9, max: 170, fin: 4.4 });
      if (t >= S.aviones1 - .1 && t < S.aviones1E + .3) becaRecuerdoDN(t, S.aviones1 - .1, S.aviones1E + .3); }); } });
  postFx(t, rejTonoDN());
  POS.megafonia = H; POS.gris = H; POS.becario = H * .3; }

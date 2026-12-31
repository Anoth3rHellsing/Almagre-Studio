/* =====================================================================
   ALTA VOZ · SINERGIA (23:20) · agente F2
   sceneSinergiaAV (AVSIN): LA SECUENCIA DE LOS SIFONES. «Una escena tipo John Wick al entrar a Sinergia contra las copias, hasta que se quedan
   sin agua.» Rejilla de noche, bajo la lluvia. Los seis (Ramiro, la Copia, Lina con su paraguas rosa ignífugo y el farol de Piloto debajo,
   Dúplex y Botones) cruzan la calle de la Torre; arriba, la cúpula del Gran Escáner se calienta: COPIANDO ALMAGRE 41 %. El vestíbulo de noche
   es una galería de mármol pulido (el suelo lo refleja todo: es un segundo pase de cámara por debajo del suelo, volteado). El arco de visitas
   pita a cada uno (EXPULSADO, EXPULSADA… y otra vez EXPULSADO por el farol de Lina: Piloto también cuenta). La voz, por la bocina: «Visitas no
   autorizadas: seis. Imprimiendo seguridad.» El arco imprime Ramiros grises, uno detrás de otro.
   LA SECUENCIA (24 compases del thriller de C3, cada chorro en su corchea): Ramiro y la Copia espalda con espalda avanzan despacio por el mármol
   hacia el atrio; cada ¡PSSST! deshace a un gris (¡CHOF!, gotas de tinta en el aire y la tinta que corre por las juntas de las losas); recargan
   agitando (chss-chss); patada, chorro, patada; dos giros sobre el charco; un gris se rasga en dos de una patada (¡RRAS!). Los grises son de
   papel y caen enseguida: lo que los pierde es que son muchos. Las ventanitas bajan: ½ (inserto), ¼ (inserto). Botones lleva la cuenta en su
   pantallita; Dúplex, detrás: «Por triplicado, querido.» Al final de la galería, el pasillo se llena de grises y los dos entran de espaldas en
   EL ATRIO de los tres pisos (vestibuloBecasDN, a oscuras: una sola luz sobre ellos): «¿Cuánto te queda?» «...¿Cuánto te queda?» «Poco.»
   Pfff. Pfff. VACÍO. Los grises salen de la oscuridad a la luz: doce, veinte, más. «...Son demasiados.» Y dan todos un paso a la vez.
   PLANOS (sngPlanosAV; los de tiempo fijo, con las marcas de AVSIN y SON_AV.AVSIN): calle (948,7: la calle de lado, la fachada con el
     vestíbulo encendido, los seis andando por la acera mojada) · calle2 (952,4: de cerca, el paraguas y el farol, el reflejo en los charcos) ·
     torre (cupula: la ciudad de K3 con zum hacia arriba y la cúpula que brilla sobre SINERGIA) · consola (957,5: COPIANDO ALMAGRE 41 %, la
     potencia que sube) · arco (vestibulo: los seis salen del arco hacia cámara, un pitido cada uno) · bocina (963,9) · miran (966,3) · imprime
     (968,9: el arco imprime cinco grises; la pareja recula) · duelo (sifon: CONTRAPICADO a ras de suelo, el techo y sus luces encima; el primer
     chorro) · trav1 (977,4: TRAVELLING LATERAL con las columnas de delante pasando) · giro (984,8: a ras del charco) · dos (987,2: la patada
     que rasga en dos) · trav2 (989,2) · medio (inserto: la ventanita llega a ½) · lenta1 y lenta1b (CÁMARA LENTA: el gris de cerca, el chorro
     entra por el borde y se deshace en tinta; luego la Copia disparando) · reflejo (996,7: la cámara a ras del mármol, medio cuadro es el
     reflejo) · cenital (1001,4: DESDE EL TECHO, bajando y girando: los charcos de tinta, los grises que son rayas de papel) · duplex (1007:
     «Por triplicado, querido», Botones con la cuenta) · trav3 (sifon2) · giro2 (contrapicado) · cuarto (inserto ¼) · lenta2 · marea (1018,8:
     la galería se llena de grises) · retirada (1024,2: entran de espaldas por el portal del atrio) · atrio · cuanto · vacio (inserto: pfff,
     pfff, VACÍO; y los dos que se miran) · rodean (la grúa sube: el cerco) · demasiados · paso (golpeFinal: todos un paso a la vez).
   USA (con guarda y con respaldo): SON_AV.AVSIN (C3, 67_musica3.js: pulso, expulsa, imprime, disparosTodos, patadas, rasgaDos, giros, agita,
     agitaCopia, lentas, nivel, nivelCopia, pfff, grises, golpeFinal; sin ellos, las mismas cuentas desde las marcas con el patrón del thriller) ·
     sifonAV, cupulaAV, torreCaeAV (K3) · ramiroGrisAV, kitGrisLienzoAV, kitCuadroAV, kitTumbadoAV, vozBocinaAV (K) · ramDueloTN, kfJoints,
     copiaMT, vecTP, paraguasLinaCB, pilotoFarolAV, relojFicharMN, arcoEscaner (con VE.ARCO prestado), sitArcoRojoDN, vestibuloBecasDN,
     onoDN, pelBlitDN, pelSalpicaDN, lluviaTN, vePiedra, veAcero, matMarble…
   PUBLICA: SNG_AV (los sitios: la calle, el vestíbulo, la ruta de los dos y, en SNG_AV.A, dónde acaban en el atrio para la escena siguiente),
     sngTauAV(t) (el tiempo del mundo, con las cámaras lentas) y sngCoreoAV() (la coreografía: cada gris con su entrada, su chorro o su patada).
   Las ayudas de este archivo empiezan por «sng» y acaban en AV. Todo es función de t (y del tiempo del mundo τ, que también lo es); sin
   ctx.filter: lo borroso del reflejo es una copia a media resolución.
   ===================================================================== */

/* ---------- los sitios (cm; la cámara mira hacia +z; las alturas, hacia arriba) ---------- */
const SNG_AV = {
  LENTO: .373,                                                       /* la cámara lenta: .28 s de chorro en .75 s (lo que C3 estira el sonido) */
  /* LA CALLE DE LA TORRE: la fachada en z 1700; la acera de 1250 a 1700, 12 cm por encima de la calzada; la puerta giratoria en x 640 */
  C: { ZF: 1700, ZA: 1250, ACERA: 12, PUERTA: 640, X0: -2800, X1: 2800, FAROLAS: [-1000, 1880], ZFAR: 1330, ZP: 1430 },
  /* EL VESTÍBULO DE NOCHE: una galería de mármol a lo largo de x. La puerta giratoria de la calle al fondo a la izquierda, con el arco de
     visitas delante (mirando a cámara); el mostrador; el reloj de fichar; las letras; dos ascensores; el portal del ATRIO al fondo a la
     derecha; las columnas de delante (z 20) pasan por delante en los travellings */
  V: { X0: -1800, X1: 1900, Z0: -500, ZB: 1100, ALTO: 560, PUERTA: [-1290, -1010], ARCO: { x: -1150, z: 640, w: 120, h: 190 },
    MOS: { x0: -560, x1: -320, z0: 950, z1: 1030, alto: 100 }, RELOJ: { x: -40, z: 1060 }, BOCINA: [-760, 420, 1092],
    ASC: [430, 730], ATRIO: [1180, 1760, 470], COLS: [-1450, -750, -50, 650, 1350], COLZ: 20, COLW: 64,
    PILAS: [-1650, -870, -210, 250, 930, 1840], LETRAS: [200, 440] },
  /* LA RUTA DE LOS DOS (el centro de la pareja, en tiempo del mundo: dentro de las cámaras lentas, τ va a .373) */
  RUTA: [[969.2, -1065, 480], [972.16, -700, 420], [977.4, -640, 430], [984.9, -300, 440], [985.6, -280, 440], [991.8, 60, 460], [993.63, 110, 465],
    [996.71, 160, 470], [1001.4, 420, 470], [1007.0, 760, 480], [1009.1, 830, 480], [1013.4, 1020, 500], [1014.2, 1040, 500], [1016.36, 1120, 510],
    [1017.27, 1140, 512], [1018.81, 1180, 520], [1024.0, 1330, 600], [1029.0, 1430, 830], [1031.2, 1470, 990]],
  /* el séquito, detrás de la pareja (desde el duelo) */
  SEQ: { lina: [-70, 380], duplex: [110, 450], botones: [-250, 430] },
  /* LA ENTRADA: [quién, el instante del pitido (índice de expulsa), parada 1 (x, z), parada 2 = el duelo (x, z)] */
  ENTRA: { ramiro: [0, -1020, 470], copia: [1, -1110, 500], lina: [2, -1250, 470], duplex: [4, -1340, 545], botones: [5, -960, 575] },
  /* EL ATRIO (vestibuloBecasDN: x ±1100, z −300…1500; su arco en (0, 520)): entran corriendo por la derecha y se plantan en H. Para la escena
     siguiente: Ramiro en H.x + 24, la Copia en H.x − 28, el séquito detrás; el cerco de grises alrededor, de 120 a 420 cm */
  A: { H0: [760, 160], H: [-300, 320], SEQ: { lina: [-90, 230], duplex: [70, 280], botones: [-230, 260] } } };
const SNG_X_AV = {};                                                 /* lo pintado una vez (y los lienzos del reflejo) */
const sngR2AV = v => Math.round(v * 100) / 100;
const sngFnAV = n => { try { return typeof globalThis[n] === 'function' ? globalThis[n] : null; } catch (e) { return null; } };

/* ---------- SON_AV.AVSIN (C3: 67_musica3.js se declara después y se rellena al cargar; aquí solo se lee al dibujar) ---------- */
function sngSonAV(k, def) { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV.AVSIN : null; } catch (e) { Z = null; } const v = Z && Z[k] != null ? Z[k] : null;
  return v != null && (!Array.isArray(v) || v.length) ? v : def; }
/* el respaldo: el mismo patrón del thriller que C3 (24 compases, ocho corcheas: R Ramiro · C la Copia · B los dos · K patada · k patada de la
   Copia · D la que rasga en dos · A, a agitan · G giro) */
const SNG_PATRON_AV = ['........', '....R...', '..C.K.R.', 'C..CR.B.', 'A.C.R.k.', 'R.G.R.C.', 'a.D.R.C.', 'R.C.R..C', '....R...', '..C...K.', 'B.R.C.K.', 'Aa..R.C.', 'R.C..RC.', 'K.R.C.R.',
  'R......C', 'A..R.C.R', 'RC.k.R.G', 'C.R.B.R.', '..R...C.', 'R.C.R.K.', 'Aa.R.C.R', 'C.R.C.R.', 'R.C.R.C.', 'R...C...'];
let SNG_T_AV = null;
function sngTiemposAV() { if (SNG_T_AV) return SNG_T_AV; const N = AVSIN, r2 = sngR2AV, G = sngSonAV, pu = G('pulso', null) || {};
  const sA = +(pu.a0 ?? N.sifon), cp = +(pu.compas ?? (N.atrio - sA) / 24), q = cp / 4, e8 = q / 2, tS = (c, e) => r2(sA + c * cp + e * e8);
  const fT = [], fP = [], fD = [], fG = [], fA = [], fa = [];
  SNG_PATRON_AV.forEach((s, c) => [...s].forEach((ch, e) => { const t = tS(c, e);
    if (ch === 'R' || ch === 'B') fT.push([t, 'ramiro']); if (ch === 'C') fT.push([t, 'copia']); if (ch === 'B') fT.push([r2(t + .07), 'copia']);
    if (ch === 'A') fA.push(t); if (ch === 'a') fa.push(r2(t + e8 * .5)); if (ch === 'K' || ch === 'D') fP.push([t, 'ramiro']); if (ch === 'k') fP.push([t, 'copia']); if (ch === 'D') fD.push(t); if (ch === 'G') fG.push(t); }));
  const num = L => (Array.isArray(L) ? L : [L]).map(Number).filter(Number.isFinite).sort((a, b) => a - b), par = L => L.map(v => [+v[0], v[1]]).filter(v => Number.isFinite(v[0])).sort((a, b) => a[0] - b[0]);
  const medio = r2(tS(7, 7) + e8 * .6), cuarto = r2(tS(17, 7) + e8 * .6), pfff = num(G('pfff', [r2(N.vacio + .15), r2(N.vacio + .95)]));
  const cada = (t0, n, p) => Array.from({ length: n }, (_, k) => r2(t0 + k * p));
  return SNG_T_AV = { sA, cp, q, e8, lentas: G('lentas', [[tS(8, 0), tS(10, 0)], [tS(18, 0), tS(19, 0)]]).map(v => [+v[0], +v[1]]),
    todos: par(G('disparosTodos', fT.sort((a, b) => a[0] - b[0]))), patadas: par(G('patadas', fP)), dos: num(G('rasgaDos', fD)), giros: num(G('giros', fG)),
    agita: num(G('agita', fA)), agitaC: num(G('agitaCopia', fa)), nivel: G('nivel', [[N.A, 1], [medio, .5], [cuarto, .25], [pfff[0], 0]]),
    nivelC: G('nivelCopia', [[N.A, 1], [r2(medio + .25), .5], [r2(cuarto + .25), .25], [pfff[1], 0]]), pfff,
    expulsa: num(G('expulsa', cada(tS(-5, 0), 6, q))), imprime: num(G('imprime', cada(r2(sA - 5 * q), 5, q).concat([2, 4, 6, 11, 13, 15, 17, 20, 22].map(c => tS(c, 1))))),
    escaner: G('escaner', [r2(N.cupula + .2), r2(N.vestibulo + .6)]), grises: num(G('grises', cada(r2(N.rodean + .3), 15, .32))), golpeFinal: +G('golpeFinal', r2(N.demasiadosE + .25)),
    rodean: G('rodean', [N.rodean, N.demasiados]) }; }
/* EL TIEMPO DEL MUNDO: dentro de cada cámara lenta corre a SNG_AV.LENTO; al acabar, salta (siempre hay un corte ahí) */
function sngTauAV(t) { for (const [a, b] of sngTiemposAV().lentas) if (t >= a && t < b) return a + (t - a) * SNG_AV.LENTO; return t; }
const sngLentaAV = t => { for (const [a, b] of sngTiemposAV().lentas) if (t >= a && t < b) return { a, b, u: (t - a) / (b - a) }; return null; };
/* el ¡CHOF! en el mundo: .28 s después del chorro; si el chorro sale dentro de una lenta, sin pasarse de su final */
function sngChofWAV(te) { const w = sngTauAV(te); for (const [a, b] of sngTiemposAV().lentas) if (te >= a && te < b) return Math.min(w + .28, a + (b - a) * SNG_AV.LENTO - .05); return w + .28; }

/* ---------- LA PAREJA, EL SÉQUITO Y SUS CAMINOS ---------- */
/* una ruta de claves [τ, x, z]: entre clave y clave, a medio camino entre lineal y suave (paran un poco en cada una) */
function sngRutaAV(τ, K = SNG_AV.RUTA) { if (τ <= K[0][0]) return [K[0][1], K[0][2], 0]; const n = K.length - 1; if (τ >= K[n][0]) return [K[n][1], K[n][2], 0];
  let i = 0; while (i < n - 1 && τ >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u0 = (τ - a[0]) / Math.max(1e-3, b[0] - a[0]), u = lerp(u0, sm(u0), .55);
  return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), Math.hypot(b[1] - a[1], b[2] - a[2]) / Math.max(.05, b[0] - a[0])]; }
const sngPasoAV = (τ, f = 7, s = 0) => Math.floor(τ * f + s) % 2 ? 'walk1' : 'walk0';
/* el giro sobre el charco: θ de 0 a π en cada giro (.55 s) */
function sngGiroAV(τ) { let th = 0, en = 0; for (const g of sngTiemposAV().giros) { const w = sngTauAV(g), u = seg(τ, w - .05, w + .5); th += PI * sm(u); if (u > 0 && u < 1) en = 1; } return { th, en }; }
/* Ramiro y la Copia, espalda con espalda: r (Ramiro), c (la Copia), dr (hacia dónde mira Ramiro; la Copia, al revés), anda (cm/s), h (el centro).
   Antes del duelo, cada uno por su camino de entrada */
function sngParejaAV(τ) { const T = sngTiemposAV(), E = SNG_AV.ENTRA, A = SNG_AV.RUTA[0];
  if (τ < A[0]) { const r = sngEntraAV('ramiro', τ), c = sngEntraAV('copia', τ); return { r: [r.x, r.z], c: [c.x, c.z], dr: r.dir, dc: c.dir, anda: Math.max(r.anda, c.anda), h: [(r.x + c.x) / 2, (r.z + c.z) / 2], entra: true, rr: r, cc: c }; }
  const H = sngRutaAV(τ), G = sngGiroAV(τ), co = Math.cos(G.th), si = Math.sin(G.th), dr = co >= 0 ? 1 : -1;
  return { r: [H[0] + 24 * co, H[1] - 17 * si], c: [H[0] - 28 * co, H[1] + 19 * si], dr, dc: -dr, anda: H[2], h: [H[0], H[1]], gira: G.en, th: G.th }; }
/* el camino de entrada de cada uno: de la puerta giratoria (z 1060) al arco, que cruza en su pitido; luego a su parada 1; al imprimir el arco
   (969,1) recula hasta la parada 2 (la de la pareja o la del séquito). Lina se queda medio segundo en el arco (pita otra vez: el farol) */
function sngEntraAV(quien, τ) { const T = sngTiemposAV(), E = SNG_AV.ENTRA[quien], V = SNG_AV.V, A = V.ARCO, ta = T.expulsa[E[0]] ?? (959.9 + E[0] * .61), v = 100, r2 = SNG_AV.RUTA[1], t2 = r2[0];
  const q2 = quien === 'ramiro' ? [r2[1] + 24, r2[2]] : quien === 'copia' ? [r2[1] - 28, r2[2]] : [r2[1] + SNG_AV.SEQ[quien][0], r2[2] + SNG_AV.SEQ[quien][1]];
  const pausa = quien === 'lina' ? .62 : 0, t1 = ta + pausa + Math.hypot(E[1] - A.x, E[2] - A.z) / v, ti = T.imprime[0] ?? 969.1;
  const K = [[ta - (1060 - A.z) / v, A.x + (quien === 'duplex' ? -8 : 0), 1060], [ta, A.x, A.z], [ta + pausa, A.x, A.z - 4], [t1, E[1], E[2]], [ti + .1, E[1], E[2]], [t2, q2[0], q2[1]]];
  const P = sngRutaAV(τ, K), a = sngRutaAV(τ - .05, K), dx = P[0] - a[0], dz = P[1] - a[1], mueve = Math.hypot(dx, dz) > .4;
  const dir = τ < ta + pausa ? (quien === 'copia' || quien === 'lina' ? -1 : 1) : τ < 964 ? (dx > .1 ? 1 : dx < -.1 ? -1 : (E[1] > A.x ? 1 : -1)) : τ < ti + .1 ? -1 : (quien === 'copia' ? -1 : 1);
  return { x: P[0], z: P[1], dir, anda: mueve ? 100 : 0 }; }
/* el séquito: en la entrada por su camino; desde el duelo, detrás de la pareja con un poco de retraso */
function sngSequitoAV(quien, τ, atrio) { if (atrio) { const H = sngAtrioHAV(τ), o = SNG_AV.A.SEQ[quien], h1 = sngAtrioHAV(τ - .5); return { x: h1[0] + o[0], z: h1[1] + o[1], dir: H[0] > h1[0] + 2 ? 1 : -1, anda: Math.hypot(H[0] - h1[0], H[1] - h1[1]) > 3 ? 1 : 0 }; }
  if (τ < SNG_AV.RUTA[1][0]) return sngEntraAV(quien, τ);
  const o = SNG_AV.SEQ[quien], lag = quien === 'lina' ? .5 : quien === 'duplex' ? .8 : .65, H = sngRutaAV(Math.max(SNG_AV.RUTA[1][0], τ - lag)), H2 = sngRutaAV(Math.max(SNG_AV.RUTA[1][0], τ - lag - .1));
  return { x: H[0] + o[0], z: H[1] + o[1], dir: H[0] - H2[0] > .3 ? 1 : H[0] - H2[0] < -.3 ? -1 : (quien === 'botones' ? 1 : -1), anda: H[2] > 6 ? 1 : 0 }; }
/* EL ATRIO: entran corriendo de espaldas y se plantan */
function sngAtrioHAV(τ) { const A = SNG_AV.A, a = AVSIN.atrio, u = sm(seg(τ, a, a + 2.4)); return [lerp(A.H0[0], A.H[0], 1 - Math.pow(1 - u, 1.6)), lerp(A.H0[1], A.H[1], u), u > 0 && u < 1 ? 1 : 0]; }

/* ---------- LA COREOGRAFÍA: cada gris, de dónde sale y cómo acaba (una vez) ----------
   G = { i, tipo: 'chof' | 'patada' | 'dos' | 'sigue', quien (a quién ataca), w (el chorro o la patada, mundo), wc (el ¡CHOF! o el golpe), hit [x, z]
   (dónde está cuando le dan), dir (hacia dónde mira), vuela (hacia dónde sale despedido), ent [x, z], t0 (aparece), imp (si lo imprime el
   arco), tLlega, s (semilla) }. Los de la marea final ('sigue') no tienen chorro: van detrás de la pareja y la cercan a distancia */
let SNG_C_AV = null;
function sngCoreoAV() { if (SNG_C_AV) return SNG_C_AV; const T = sngTiemposAV(), V = SNG_AV.V, A = V.ARCO, tau = sngTauAV, L = [], rr = (i, j) => hsh(i * 1.37 + 5.1, j + 71.3);
  T.todos.forEach(([te, quien], i) => { const w = tau(te), P = sngParejaAV(w), S = quien === 'ramiro' ? P.r : P.c, d = quien === 'ramiro' ? P.dr : -P.dr, dist = 232 + 70 * rr(i, 1);
    const cerca = te < 977.4, hz = cerca ? S[1] + 90 : clamp(S[1] + (rr(i, 2) - .4) * 200, 250, 900), hx = S[0] + d * (cerca ? 175 : Math.sqrt(Math.max(175 * 175, dist * dist - (hz - S[1]) ** 2)));
    L.push({ i, tipo: 'chof', quien, te, w, wc: sngChofWAV(te), hit: [hx, hz], dir: -d, vuela: d, s: rr(i, 3) }); });
  T.patadas.forEach(([te, quien], j) => { const w = tau(te), P = sngParejaAV(w), S = quien === 'ramiro' ? P.r : P.c, d = quien === 'ramiro' ? P.dr : -P.dr;
    L.push({ i: 200 + j, tipo: T.dos.some(x => Math.abs(x - te) < .06) ? 'dos' : 'patada', quien, te, w, wc: w, hit: [S[0] + d * (quien === 'copia' ? 52 : 40), S[1] + (rr(j, 5) - .5) * 20], dir: -d, vuela: d, s: rr(j, 6) }); });
  L.sort((a, b) => a.wc - b.wc);
  /* las entradas: los cinco primeros de la izquierda los imprime el arco (el duelo); los de después, si llegan a tiempo; los demás vienen de
     fuera de cuadro, de los ascensores o del atrio */
  const prints = T.imprime.map(p => tau(p)), usado = new Set();
  for (const p of prints) { const g = L.find(g => g.hit && !usado.has(g) && g.hit[0] < sngParejaAV(g.w).h[0] && g.wc - (p + .9) > Math.hypot(g.hit[0] - A.x, g.hit[1] - A.z) / 190 + .35 && g.wc - p < 13);
    if (g) { usado.add(g); g.imp = p; g.ent = [A.x, A.z - 6]; g.t0 = p; g.tLlega = g.wc - (g.tipo === 'chof' ? .3 + .4 * g.s : .12); }
    else L.push({ i: 300 + L.length, tipo: 'sigue', imp: p, ent: [A.x, A.z - 6], t0: p, tLlega: p + 14, wc: 1e9, w: 1e9, s: hsh(p, 9), dir: 1 }); }
  for (const g of L) { if (g.ent) continue; const P = sngParejaAV(g.w), side = Math.sign(g.hit[0] - P.h[0]) || 1, h = g.s;
    let ent; if (side > 0 && P.h[0] < 250 && h < .35) ent = [V.ASC[h < .17 ? 0 : 1], V.ZB - 30]; else if (side > 0 && P.h[0] > 500 && h < .4) ent = [lerp(V.ATRIO[0], V.ATRIO[1], .3 + h), V.ZB - 30];
    else ent = [g.hit[0] + side * (760 + 420 * h), clamp(g.hit[1] + (hsh(g.i, 4) - .5) * 600, 160, 1000)];
    const v = 130 + 70 * hsh(g.i, 5); g.ent = ent; g.tLlega = g.wc - (g.tipo === 'chof' ? .25 + .45 * h : .1); g.t0 = g.tLlega - Math.hypot(g.hit[0] - ent[0], g.hit[1] - ent[1]) / v; }
  /* LA MAREA: los que siguen llegando por la galería (del arco, de los ascensores y de fuera de cuadro) y cercan a la pareja a distancia */
  for (let k = 0; k < 26; k++) { const h = hsh(k, 41), t0 = 1009 + k * .72 + h * .6, src = k % 4, ent = src === 0 ? [A.x, A.z - 6] : src === 1 ? [V.ASC[k % 2], V.ZB - 30] : src === 2 ? [V.X0 - 200, 300 + 600 * h] : [lerp(V.ATRIO[0], V.ATRIO[1], h), V.ZB - 30];
    L.push({ i: 400 + k, tipo: 'sigue', imp: src === 0 ? t0 : null, ent, t0, tLlega: t0 + 7 + 3 * h, wc: 1e9, w: 1e9, s: h, dir: 1, ang: (k * 2.39) % TAU, rad: 260 + 200 * hsh(k, 43) }); }
  /* los del duelo: los cinco primeros (los del arco) se plantan en fila delante; y que miren a su presa */
  return SNG_C_AV = { L, rojos: L.filter(g => g.tipo !== 'sigue'), tirosR: L.filter(g => g.tipo === 'chof' && g.quien === 'ramiro').sort((a, b) => a.w - b.w),
    tirosC: L.filter(g => g.tipo === 'chof' && g.quien === 'copia').sort((a, b) => a.w - b.w), patR: L.filter(g => g.tipo !== 'chof' && g.tipo !== 'sigue' && g.quien === 'ramiro'),
    patC: L.filter(g => g.tipo !== 'chof' && g.tipo !== 'sigue' && g.quien === 'copia'), agR: T.agita.map(tau), agC: T.agitaC.map(tau) }; }
/* el estado de un gris en τ (o null si aún no ha salido): { x, z, dir, p, fase: 'imprime' | 'anda' | 'quieto' | 'fin', eye } */
function sngGrisEstAV(G, τ) { if (τ < G.t0) return null; const S = { G, x: G.ent[0], z: G.ent[1], dir: G.dir, p: 'guard', fase: 'quieto', eye: 'f' };
  if (G.imp != null && τ < G.imp + .9) { S.fase = 'imprime'; S.dir = 1; return S; }
  const a0 = G.imp != null ? G.imp + .9 : G.t0;
  if (G.tipo === 'sigue') { const H = sngRutaAV(Math.min(τ, 1031)), u = sm(seg(τ, a0, G.tLlega)), ang = G.ang ?? G.s * TAU, rad = G.rad ?? 320, tg = [H[0] - Math.abs(Math.cos(ang)) * rad - 60, clamp(H[1] + Math.sin(ang) * rad * .6, 180, 1060)];
    S.x = lerp(G.ent[0], tg[0], u); S.z = lerp(G.ent[1], tg[1], u); S.dir = H[0] >= S.x ? 1 : -1; S.p = u < .98 ? sngPasoAV(τ, 6, G.s * 3) : 'guard'; S.fase = u < .98 ? 'anda' : 'quieto'; return S; }
  if (τ < G.tLlega) { const u = seg(τ, a0, G.tLlega); S.x = lerp(G.ent[0], G.hit[0], u); S.z = lerp(G.ent[1], G.hit[1], u); S.fase = 'anda'; S.p = sngPasoAV(τ, 6.5, G.s * 3); S.dir = G.hit[0] >= G.ent[0] ? 1 : -1; if (Math.abs(G.hit[0] - G.ent[0]) < 30) S.dir = G.dir; }
  else { S.x = G.hit[0]; S.z = G.hit[1]; S.p = τ > G.wc - .5 && G.tipo !== 'chof' ? 'punchN' : 'guard'; }
  if (G.tipo === 'chof' && τ > G.wc - .28 && τ < G.wc) S.eye = 'w';
  if (τ >= G.wc) S.fase = 'fin';
  return S; }

/* ---------- LAS POSES DE LA PAREJA Y EL NIVEL DE LAS VENTANITAS ---------- */
/* el nivel: cada chorro gasta lo suyo, de modo que en las marcas de C3 la ventanita marca ½ y ¼; al final queda «poco»; en el pfff, vacío */
function sngNivelAV(quien, τ) { const C = sngCoreoAV(), T = sngTiemposAV(), tiros = quien === 'ramiro' ? C.tirosR : C.tirosC, N = (quien === 'ramiro' ? T.nivel : T.nivelC).map(v => [sngTauAV(+v[0]), +v[1]]);
  const anc = [[-1e9, 1]].concat(N.filter(v => v[1] > 0 && v[1] < 1)).concat([[sngTauAV(AVSIN.atrio), .07]]), pf = sngTauAV(T.pfff[quien === 'ramiro' ? 0 : 1] ?? AVSIN.vacio);
  if (τ >= pf + .05) return 0;
  let v = 1; for (let k = 0; k + 1 < anc.length; k++) { const [a, va] = anc[k], [b, vb] = anc[k + 1], dent = tiros.filter(g => g.w >= a && g.w < b), n = dent.length || 1;
    for (const [j, g] of dent.entries()) { const u = clamp((τ - g.w) / (j === dent.length - 1 && b < 1e8 && b - g.w > .55 ? b - g.w : .55)); if (u <= 0) return v; v -= (va - vb) / n * u; if (u < 1) return v; } v = vb; if (τ < b) return v; }
  return v; }
/* lo de Ramiro en τ: { p, eye, dispara: [w], hacia, agita: [w…] } */
function sngRamPoseAV(τ, P) { const C = sngCoreoAV(); let p = P.anda > 8 ? sngPasoAV(τ, 7) : 'guard', eye = 'f';
  const prev = C.tirosR.filter(g => g.w <= τ + .14).pop(), next = C.tirosR.find(g => g.w > τ + .14);
  if (prev && τ - prev.w < .6) p = 'punchN'; else if (next && next.w - τ < .3) p = 'punchN'; else if (prev && next && next.w - prev.w < 1.25) p = 'punchN';
  for (const a of C.agR) if (τ >= a && τ < a + .9) p = Math.floor((τ - a) * 11) % 2 ? 'shake' : 'shake2';
  for (const g of C.patR) if (τ >= g.w - .26 && τ < g.w + .32) p = τ < g.w - .07 ? 'crane' : 'kick';
  if (P.gira) p = 'spinK';
  const act = prev && τ - prev.w < .95 ? prev : null;
  return { p, eye, dispara: act ? [act.w] : [], hacia: act ? [act.hit[0], 27, act.hit[1]] : null, agita: C.agR.filter(a => τ >= a && τ < a + .95) }; }
function sngCopPoseAV(τ, P) { const C = sngCoreoAV(), prev = C.tirosC.filter(g => g.w <= τ).pop(), act = prev && τ - prev.w < .95 ? prev : null;
  const k = C.patC.find(g => τ >= g.w - .28 && τ < g.w + .3), ag = C.agC.filter(a => τ >= a && τ < a + .95);
  return { dispara: act ? [act.w] : [], hacia: act ? [act.hit[0], 27, act.hit[1]] : null, agita: ag, empuja: k ? clamp((τ - (k.w - .25)) / .5) : null, vibra: ag.length ? .35 : 0 }; }
/* las articulaciones de Ramiro por pose (en caché) */
function sngManoAV(p, x, z, flip) { const key = p; let J = (SNG_X_AV.jnt || (SNG_X_AV.jnt = new Map())).get(key);
  if (J === undefined) { J = typeof kfJoints === 'function' ? (kfJoints({ p, coat: 1, hat: 1, eye: 'f' }).tipN || null) : null; SNG_X_AV.jnt.set(key, J); }
  if (!J) return [x + (flip ? -16 : 16), 26]; const cell = J[3], fx = typeof KFS !== 'undefined' ? KFS.FOOT : 14;
  return [x + (J[0] - fx) * cell * (flip ? -1 : 1), (J[2] - J[1] - .5) * cell]; }

/* =========================== LOS PERSONAJES =========================== */
/* RAMIRO con su sifón (en la pelea, con la ventanita que baja); devuelve la y en pantalla de su cabeza */
function sngRamiroAV(put_, t, τ, x, z, o = {}) { const flip = o.dir < 0, fr = o.pose || { p: 'guard' }, p = fr.p, y = o.y ?? 0;
  if (typeof ramDueloTN === 'function') ramDueloTN(put_, τ, x, y, z, { p, eye: fr.eye ?? 'f', flip, wet: o.wet, cansado: o.cansado, hat: 1 });
  else if (typeof vecTP === 'function') vecTP(put_, τ, 'ramiro', { spy: true, feet: true }, x, z, { flip, y });
  if (o.sifon !== false && typeof sifonAV === 'function') { const M = sngManoAV(p, x, z, flip);
    sifonAV(put_, τ, M[0], M[1] + y, z - .7, { quien: 'ramiro', flip, k: .78, nivel: o.nivel ?? 1, dispara: fr.dispara, hacia: fr.hacia, agita: fr.agita, zs: z - .7, ono: o.ono }); }
  return toPx(PJ(x, -(y + 40), z))[1]; }
/* LA COPIA con su sifón entre dos esquinas */
function sngCopiaAV(put_, t, τ, x, z, o = {}) { const flip = o.dir < 0, fr = o.pose || {}, y = o.y ?? 0, dir = flip ? -1 : 1, WC = typeof PAT_CV !== 'undefined' ? PAT_CV.WC : 54.6;
  if (typeof copiaMT === 'function') copiaMT(put_, τ, x, z, { flip, y, clavel: 1, pose: 'guard', ...(o.anda ? { anda: 1, fase: τ / .14 } : {}), ...(fr.empuja != null ? { empuja: fr.empuja, alcance: 22 } : {}),
    ...(o.peonza ? { peonza: o.peonza } : {}), ...(fr.vibra ? { vibra: fr.vibra } : {}), ...(o.mojada ? { mojada: o.mojada } : {}) });
  if (o.sifon !== false && typeof sifonAV === 'function' && !(o.peonza > .02 && o.peonza < .48)) sifonAV(put_, τ, x + dir * (WC / 2 + 3.5), y + 27, z - .9, { quien: 'copia', flip, k: .82, nivel: o.nivel ?? 1, dispara: fr.dispara, hacia: fr.hacia, agita: fr.agita, zs: z - .9, ono: o.ono });
  return toPx(PJ(x, -(y + 52), z))[1]; }
/* LINA con el paraguas rosa ignífugo abierto y el farol de Piloto colgando debajo (o.lluvia: en la calle) */
function sngLinaAV(put_, t, τ, x, z, o = {}) { const dir = o.dir < 0 ? -1 : 1, y = o.y ?? 0;
  if (typeof vecTP === 'function') vecTP(put_, τ, 'linaI', { ...(o.anda && typeof andarTP === 'function' ? andarTP(τ, .17) : {}), ...(o.f || {}) }, x, z, { flip: dir < 0, y, who: 'linaI' });
  put_(z - 1.2, () => { if (typeof pilotoFarolAV === 'function') pilotoFarolAV(τ, x - dir * 15, y + 33, z - 1.2, { cuelga: true, k: .8, lluvia: o.lluvia ?? 0, rot: Math.sin(τ * 3.1) * .08 * (o.anda ? 1 : .3) });
    const p = PJ(x - dir * 15, -(y + 22), z - 1.2); LGT(p[0], p[1], 140 * PS(z), '255,190,110', .3 + .05 * Math.sin(τ * 13)); });
  put_(z - 1.5, () => { if (typeof paraguasLinaCB === 'function') paraguasLinaCB(x + dir * 6, y + 30, z - 1.5, .78); });
  return toPx(PJ(x, -(y + 66), z))[1]; }
/* DÚPLEX (la barra de luz parpadea con cada gris que cae: los cuenta) y BOTONES (la cuenta en su pantallita) */
function sngDuplexAV(put_, t, τ, x, z, o = {}) { const f = { ...(o.f || {}) }; if (o.scan) f.scan = true;
  if (typeof vecTP === 'function') vecTP(put_, τ, 'duplex', f, x, z, { flip: o.dir < 0, y: o.y ?? 0, who: 'duplex' }); return toPx(PJ(x, -((o.y ?? 0) + 92), z))[1]; }
function sngBotonesAV(put_, t, τ, x, z, o = {}) { if (typeof vecTP === 'function') vecTP(put_, τ, 'botones', { disp: o.disp ?? '--', ...(o.f || {}) }, x, z, { flip: o.dir < 0, y: o.y ?? 0, who: 'botones' }); return toPx(PJ(x, -((o.y ?? 0) + 118), z))[1]; }
/* cuántos grises van (para Botones): los chorros, las patadas y el que se rasga en dos que ya han pasado */
function sngCuentaAV(τ) { const C = sngCoreoAV(); let n = 0; for (const g of C.rojos) if (g.wc <= τ) n++; return n; }

/* =========================== LOS GRISES =========================== */
const SNG_GRISL_AV = { c: null };
function sngGrisLienzoAV(p = 'guard') { const C = typeof kitCuadroAV === 'function' ? kitCuadroAV({ p }) : { id: 'ramiroKF', fr: { p, coat: 1, hat: 1, eye: 'f' } };
  if (typeof kitGrisLienzoAV === 'function') return { c: kitGrisLienzoAV(C.id, C.fr), id: C.id }; return { c: elencoCanvas('ramiroKF', { p, coat: 1, hat: 1, eye: 'f' }), id: 'ramiroKF' }; }
function sngGrisAV(put_, τ, S) { const G = S.G, o = { p: S.p, flip: S.dir < 0, eye: S.eye };
  if (S.fase === 'imprime') o.imprime = G.imp;
  if (G.tipo === 'chof') o.moja = G.wc;
  if (G.tipo === 'patada') { o.cae = { t0: G.wc, dir: G.vuela, lejos: 140 + 70 * G.s, alto: 42 + 20 * G.s, dur: .6 }; o.rasgas = [G.wc + .01]; if (τ >= G.wc) o.p = 'tuck'; }
  if (G.tipo === 'dos' && τ >= G.wc) return sngDosAV(put_, τ, S.x, S.z, G);
  if (typeof ramiroGrisAV === 'function') ramiroGrisAV(put_, τ, S.x, S.z, o); else if (typeof copiaAtaqueDN === 'function') copiaAtaqueDN(put_, τ, S.x, 0, S.z, { ...o, who: 'gris', cae: undefined }); }
/* EL GRIS QUE SE RASGA EN DOS: el lienzo cortado por una línea en zigzag (con su fibra blanca), dos mitades que salen volando y caen planas */
function sngDosLienzosAV() { if (SNG_X_AV.dos) return SNG_X_AV.dos; const B = sngGrisLienzoAV('guard'), c = B.c, w = c.width, h = c.height, r = mulberry32(6470), pts = [];
  for (let i = 0; i <= 12; i++) pts.push([i / 12 * w, h * (.28 + .42 * i / 12) + (r() - .5) * 3.2]);
  const mitad = arriba => { const m = mk(w, h), g = m.getContext('2d'); g.save(); g.beginPath(); g.moveTo(0, arriba ? 0 : h); g.lineTo(0, pts[0][1]); for (const p of pts) g.lineTo(p[0], p[1]); g.lineTo(w, arriba ? 0 : h); g.closePath(); g.clip(); g.drawImage(c, 0, 0); g.restore();
    const im = g.getImageData(0, 0, w, h), d = im.data; for (const p of pts) for (let dx = -1; dx <= 1; dx++) { const X = Math.round(p[0]) + dx, Y = Math.round(p[1] + (arriba ? -1 : 1)); if (X < 0 || X >= w || Y < 0 || Y >= h) continue; const q = (Y * w + X) * 4; if (d[q + 3] > 10) { d[q] = d[q + 1] = 246; d[q + 2] = 240; } }
    g.putImageData(im, 0, 0); m.foot = c.foot; m.src = c.src || c; return m; };
  return SNG_X_AV.dos = { A: mitad(true), B: mitad(false), id: B.id }; }
function sngDosAV(put_, τ, x, z, G) { const D = sngDosLienzosAV(), e = τ - G.wc, d = G.vuela, u = clamp(e / .7), cell = pxCell(D.id, z);
  put_(z - .3, () => { if (z - CAM.z < 15) return;
    if (u < 1) { const ya = 30 + 90 * u * (1 - u) * 2.2 - 30 * u, yb = Math.max(0, 14 * (1 - u) - 14 * u * u);
      pelBlitDN(D.A, x + d * 120 * u, Math.max(0, ya - 26 * u), z - .2, cell, { flip: G.dir < 0, rot: d * 3.2 * u, a: 1 });
      pelBlitDN(D.B, x + d * 46 * u, yb, z, cell, { flip: G.dir < 0, rot: -d * 1.1 * u, a: 1 }); }
    else if (typeof kitTumbadoAV === 'function') { kitTumbadoAV(D.A, x + d * 120, 0, z - 6, cell, d, 1, 1.5, G.dir < 0); kitTumbadoAV(D.B, x + d * 46, 0, z + 4, cell, -d, 1, 1, G.dir > 0); }
    if (typeof onoDN === 'function') { onoDN('¡RRRAS!', τ, G.wc, x, 70, z - 2, { col: '#fff3dc', k: 1.5, dur: .8, bote: true }); onoDN('¡ZAS!', τ, G.wc - .02, x - d * 20, 40, z - 2, { col: '#ffe14a', k: .9, dur: .45 }); } });
  /* las fibras que vuelan en el corte */
  put_(z - 1, () => { if (e > .8 || z - CAM.z < 15) return; ctx.save(); for (let i = 0; i < 16; i++) { const a = hsh(i, 61) * TAU, v = 40 + 90 * hsh(i, 62), p = PJ(x + d * 40 * u + Math.cos(a) * v * e, -(30 + Math.sin(a) * v * e - 120 * e * e), z - 1), s = PS(z);
    ctx.fillStyle = `rgba(246,244,236,${1 - e / .8})`; ctx.fillRect(p[0], p[1], 2.4 * s, .9 * s); } ctx.restore(); }); }
/* LAS GOTAS DE TINTA que salen del gris al deshacerse (en cámara lenta se ven volar una a una) */
function sngGotasAV(put_, τ, G) { const e = τ - G.wc; if (e < 0 || e > 1.1) return; const x = G.hit[0], z = G.hit[1];
  for (let i = 0; i < 24; i++) { const h = j => hsh(G.i * 7.3 + i, j + 90), an = h(1) * TAU, v = 70 + 150 * h(2), vy = 60 + 150 * h(3), px = x + Math.cos(an) * v * e, pz = z + Math.sin(an) * v * e * .5, py = 28 + vy * e - 480 * e * e;
    if (py < 0) continue; put_(pz - .5, () => { if (pz - CAM.z < 15) return; const p = PJ(px, -py, pz), s = PS(pz), r = (1.8 + 3.2 * h(4)) * s; ctx.fillStyle = 'rgba(16,18,30,.94)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], Math.max(.6 / U, r * (1 + .6 * Math.abs(Math.cos(an)))), Math.max(.6 / U, r), 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(180,190,220,.5)'; ctx.fillRect(p[0] - r * .4, p[1] - r * .5, Math.max(.5 / U, r * .35), Math.max(.5 / U, r * .35)); }); } }

/* =========================== LA TINTA EN EL MÁRMOL =========================== */
/* cada gris deshecho deja su charco (crece en un segundo) y la tinta corre por las juntas de las losas (cada 100 cm): dos o tres regueros que
   se alargan unos segundos. Devuelve, para el cenital, la misma geometría: [{ pts: [[x, z]…], a }…] */
function sngTintaGeoAV(τ) { const C = sngCoreoAV(), R = [];
  for (const g of C.rojos) { if (g.tipo !== 'chof') continue; const e = τ - g.wc; if (e < 0) continue; const [x, z] = g.hit, s = g.s, rad = (26 + 22 * s) * (1 - Math.exp(-e * 3.2)), P = [];
    for (let i = 0; i < 18; i++) { const an = i / 18 * TAU, wob = 1 + .22 * Math.sin(an * 3 + s * 9) + .12 * Math.sin(an * 5 + s * 4); P.push([x + Math.cos(an) * rad * wob, z + Math.sin(an) * rad * .62 * wob]); }
    R.push({ pts: P, a: .9 });
    /* los regueros: a la junta más cercana en x y en z, y por ella */
    const jx = Math.round(x / 100) * 100, jz = Math.round(z / 100) * 100, n = 2 + (s > .55 ? 1 : 0);
    for (let k = 0; k < n; k++) { const h = hsh(g.i, k + 30), L = (60 + 150 * h) * (1 - Math.exp(-Math.max(0, e - .3) * .7)); if (L < 2) continue; const w0 = 2.2 + 1.4 * h, Q = [];
      if (k === 0) { const sg = h > .5 ? 1 : -1; Q.push([jx - w0, z], [jx + w0, z], [jx + w0 * .3, z + sg * L], [jx - w0 * .3, z + sg * L]); }
      else if (k === 1) { const sg = h > .5 ? 1 : -1; Q.push([x, jz - w0 * .6], [x, jz + w0 * .6], [x + sg * L, jz + w0 * .2], [x + sg * L, jz - w0 * .2]); }
      else { const sg = h > .5 ? 1 : -1; Q.push([jx - w0 * .7, jz], [jx + w0 * .7, jz], [jx + w0 * .2, jz - sg * L * .7], [jx - w0 * .2, jz - sg * L * .7]); }
      R.push({ pts: Q, a: .74 }); } }
  return R; }
function sngTintaAV(τ) { const L = sngTintaGeoAV(τ); for (const q of L) { if (q.pts.length === 4 && Math.min(...q.pts.map(p => p[1])) - CAM.z < 150) continue; const P = poly3(q.pts.map(p => [p[0], -.35, p[1]])); if (!P) continue; ctx.fillStyle = `rgba(16,18,28,${q.a})`; ctx.fill(P); }
  /* el brillo de la tinta mojada: un filo claro en el borde de los charcos (los de cerca) */
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const q of L) { if (q.pts.length < 10) continue; const P = poly3(q.pts.slice(9, 15).map(p => [p[0], -.4, p[1]])); if (!P) continue; ctx.strokeStyle = 'rgba(150,164,200,.28)'; ctx.lineWidth = Math.max(.6 / U, 1.2 * PS(q.pts[12][1])); ctx.stroke(P); }
  ctx.restore(); T0(); }

/* =========================== EL REFLEJO =========================== */
/* el reflejo en el suelo pulido: se dibuja la sala con la cámara por debajo del suelo (el mismo punto, simétrico), se guarda a media
   resolución (así sale suave, sin filtro) y se pega volteado sobre la línea del horizonte. Lo que tapa el reflejo (paredes, techo, gente) se
   dibuja después, encima */
function sngVaciaAV() { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.restore(); T0(); }
function sngCapturaAV() { const w = Math.ceil(W / 2), h = Math.ceil(H / 2); let c = SNG_X_AV.rf; if (!c || c.width !== w || c.height !== h) c = SNG_X_AV.rf = mk(w, h);
  const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'copy'; g.drawImage(cv, 0, 0, W, H, 0, 0, w, h); g.globalCompositeOperation = 'source-over'; return c; }
function sngEspejoAV(dibuja) { const cy = CAM.y; sngVaciaAV(); CAM.y = -cy; try { lightsBegin(); T0(); dibuja(); } finally { CAM.y = cy; } sngCapturaAV(); fill('#0d0f15'); }
function sngReflejaAV(a, o = {}) { const c = SNG_X_AV.rf; if (!c || a <= .01) return; const Y0 = CAM.ty * U + H / 2 + SHY;
  ctx.save(); ctx.setTransform(1, 0, 0, -1, 0, 2 * Y0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0, W, H);
  /* el mojado (la calle): estelas verticales del reflejo */
  if (o.estela) for (const [dy, k] of [[.012, .5], [.03, .3], [.055, .18]]) { ctx.globalAlpha = a * k; ctx.drawImage(c, 0, -H * dy, W, H * (1 + dy)); }
  ctx.restore(); T0(); }

/* LA NOCHE: un degradado vertical que multiplica todo el cuadro (arriba más oscuro), antes de componer las luces */
function sngNocheAV(a, b, c, m = .55) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, cssc(a)); g.addColorStop(m, cssc(b)); g.addColorStop(1, cssc(c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* =========================== EL VESTÍBULO DE NOCHE =========================== */
function sngLucesAV() { if (SNG_X_AV.luces) return SNG_X_AV.luces; const L = []; for (let x = -1600; x <= 1800; x += 340) for (const z of [180, 520, 860]) L.push([x, z]); return SNG_X_AV.luces = L; }
function sngSalaPintaAV() { const X = SNG_X_AV; if (X.sala) return; const V = SNG_AV.V, w = V.X1 - V.X0, d = V.ZB - V.Z0, Xs = x => x - V.X0, Ys = z => V.ZB - z;
  /* el suelo: losas de mármol claro de un metro, cada una con su tono y su veta; las juntas oscuras (por ellas corre la tinta); una cenefa de
     mármol negro junto a la pared; el brillo de las luces del techo, horneado y suave */
  { const T = matMarble(w, d, { seed: 6411, c: [186, 190, 199], d: .55, veins: 140 }), g = T.g, r = mulberry32(6412);
    for (let x = 0; x < w; x += 100) for (let y = 0; y < d; y += 100) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '50,54,66'},${.02 + r() * .06})`; g.fillRect(x, y, 100, 100); }
    g.fillStyle = 'rgb(44,46,54)'; g.fillRect(0, 0, w, 60); g.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 90; i++) { g.fillRect(r() * w, r() * 60, 6 + r() * 30, .6); }
    g.fillStyle = 'rgba(62,64,76,.62)'; for (let x = 0; x <= w; x += 100) g.fillRect(x - .7, 60, 1.4, d); for (let y = 100; y <= d; y += 100) g.fillRect(0, y - .7, w, 1.4);
    g.fillStyle = 'rgba(255,255,255,.22)'; for (let y = 100; y <= d; y += 100) g.fillRect(0, y + .7, w, .5);
    g.save(); g.globalCompositeOperation = 'screen'; for (const [lx, lz] of sngLucesAV()) { const cx = Xs(lx), cy = Ys(lz) + 26, rg = g.createRadialGradient(cx, cy, 0, cx, cy, 90); rg.addColorStop(0, 'rgba(226,234,255,.26)'); rg.addColorStop(1, 'rgba(226,234,255,0)'); g.save(); g.translate(cx, cy); g.scale(1.3, .7); g.translate(-cx, -cy); g.fillStyle = rg; g.fillRect(cx - 90, cy - 90, 180, 180); g.restore(); } g.restore();
    X.piso = T; }
  X.fondo = typeof vePiedra === 'function' ? vePiedra(w, V.ALTO, 6413, [124, 127, 138]) : matWash(w, V.ALTO, [150, 152, 160], { d: .5 });
  X.lado = typeof vePiedra === 'function' ? vePiedra(d, V.ALTO, 6414, [108, 111, 122]) : matWash(d, V.ALTO, [138, 140, 148], { d: .5 });
  /* el techo: placas grises con las luminarias (encendidas: es lo que brilla en el mármol) */
  { const T = tex(w, d, .3), g = T.g; g.fillStyle = 'rgb(60,64,76)'; g.fillRect(0, 0, w, d); g.strokeStyle = 'rgba(34,36,44,.7)'; g.lineWidth = 1.6;
    for (let x = 0; x <= w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, d); g.stroke(); } for (let y = 0; y <= d; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (const [lx, lz] of sngLucesAV()) { const cx = Xs(lx), cy = Ys(lz), rg = g.createRadialGradient(cx, cy, 10, cx, cy, 120); rg.addColorStop(0, 'rgba(236,242,255,.5)'); rg.addColorStop(1, 'rgba(236,242,255,0)'); g.fillStyle = rg; g.fillRect(cx - 120, cy - 120, 240, 240);
      g.fillStyle = 'rgb(70,72,80)'; g.fillRect(cx - 64, cy - 28, 128, 56); g.fillStyle = 'rgb(246,250,255)'; g.fillRect(cx - 60, cy - 24, 120, 48); g.fillStyle = 'rgba(200,210,230,.6)'; for (let k = -2; k <= 2; k++) g.fillRect(cx + k * 24 - .8, cy - 24, 1.6, 48); }
    X.techo = T; }
  X.col = matMarble(V.COLW, V.ALTO, { seed: 6415, c: [214, 216, 222], d: 1, veins: 10 });
  X.acero = typeof veAcero === 'function' ? veAcero(240, 52) : null;
  X.sala = true; }
/* lo de la pared del fondo, encima de la piedra (sin profundidad): la puerta giratoria con la calle y la lluvia detrás, las letras, los dos
   ascensores con su indicador, y el portal del atrio (al fondo se ven las pasarelas de los tres pisos, a oscuras) */
function sngFondoAV(t, τ, o) { const V = SNG_AV.V, z = V.ZB - .6, s = PS(V.ZB);
  if (V.ZB - CAM.z < 30) return;
  /* la puerta giratoria: la noche de fuera (azul, con la lluvia y una farola) y las cuatro hojas que giran */
  { const [x0, x1] = V.PUERTA, a = PJ(x0, -270, z), b = PJ(x1, 0, z), cx = (x0 + x1) / 2, R = (x1 - x0) / 2, gr = ctx.createLinearGradient(0, a[1], 0, b[1]);
    gr.addColorStop(0, 'rgb(12,16,30)'); gr.addColorStop(.7, 'rgb(30,36,56)'); gr.addColorStop(1, 'rgb(46,52,72)'); ctx.fillStyle = 'rgb(58,60,68)'; ctx.fillRect(a[0] - 12 * s, a[1] - 12 * s, b[0] - a[0] + 24 * s, b[1] - a[1] + 12 * s); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip(); const lp = PJ(cx + 70, -200, z), rg = ctx.createRadialGradient(lp[0], lp[1], 0, lp[0], lp[1], 90 * s); rg.addColorStop(0, 'rgba(255,214,150,.6)'); rg.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = rg; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      ctx.strokeStyle = 'rgba(190,206,236,.35)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.beginPath(); for (let i = 0; i < 26; i++) { const xx = lerp(a[0], b[0], hsh(i, 31)), yy = a[1] + ((t * 700 * s + hsh(i, 32) * 900) % ((b[1] - a[1]) + 40 * s)) - 20 * s; ctx.moveTo(xx, yy); ctx.lineTo(xx - 4 * s, yy + 22 * s); } ctx.stroke();
      const vel = o.giraPuerta ?? .5; for (let k = 0; k < 4; k++) { const an = τ * vel + k * PI / 2, xx = cx + Math.cos(an) * R, p = PJ(xx, -260, z), q = PJ(xx, 0, z), f = Math.sin(an); ctx.fillStyle = `rgba(200,214,236,${.12 + .2 * Math.max(0, f)})`; ctx.fillRect(p[0] - 1.5 * s, p[1], 3 * s, q[1] - p[1]); }
      ctx.restore(); ctx.fillStyle = 'rgba(200,210,230,.6)'; ctx.font = `${Math.max(3, 11 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const e = PJ(cx, -290, z); ctx.fillText('ENTRADA · VISITAS', e[0], e[1]); }
  /* las letras de acero: SINERGIA S.A. y el lema */
  { const p = PJ(V.LETRAS[0], -V.LETRAS[1], z), gr = ctx.createLinearGradient(0, p[1] - 34 * s, 0, p[1] + 34 * s); gr.addColorStop(0, 'rgb(96,100,112)'); gr.addColorStop(.45, 'rgb(170,174,186)'); gr.addColorStop(.55, 'rgb(70,72,82)'); gr.addColorStop(1, 'rgb(54,56,64)');
    ctx.font = `${Math.max(4, 74 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(20,22,30,.45)'; ctx.fillText('SINERGIA S.A.', p[0] + 3 * s, p[1] + 4 * s); ctx.fillStyle = gr; ctx.fillText('SINERGIA S.A.', p[0], p[1]);
    ctx.fillStyle = 'rgb(66,68,78)'; ctx.font = `600 ${Math.max(3, 15 * s)}px "Josefin Sans", sans-serif`; ctx.fillText('Torre central · 100 plantas · jornada idéntica', p[0], p[1] + 50 * s); }
  /* los ascensores: marco, puertas de acero (o.ascensor[i]: 0…1 abiertas) y el indicador */
  V.ASC.forEach((cx, i) => { const op = clamp((o.ascensor || [])[i] ?? 0), a = PJ(cx - 80, -240, z), b = PJ(cx + 80, 0, z), w = b[0] - a[0];
    ctx.fillStyle = 'rgb(64,66,76)'; ctx.fillRect(a[0] - 10 * s, a[1] - 10 * s, w + 20 * s, b[1] - a[1] + 10 * s); ctx.fillStyle = 'rgb(236,226,196)'; ctx.fillRect(a[0], a[1], w, b[1] - a[1]);
    for (const [x0, ww] of [[a[0], w / 2 * (1 - op)], [a[0] + w / 2 + w / 2 * op, w / 2 * (1 - op)]]) { if (ww < .5) continue; const gr = ctx.createLinearGradient(x0, 0, x0 + ww, 0); gr.addColorStop(0, 'rgb(140,144,156)'); gr.addColorStop(.45, 'rgb(190,194,206)'); gr.addColorStop(1, 'rgb(126,130,142)'); ctx.fillStyle = gr; ctx.fillRect(x0, a[1], ww, b[1] - a[1]); }
    const n = PJ(cx, -258, z); ctx.fillStyle = 'rgb(26,26,30)'; ctx.fillRect(n[0] - 20 * s, n[1] - 9 * s, 40 * s, 18 * s); ctx.fillStyle = 'rgb(255,170,60)'; ctx.font = `700 ${Math.max(3, 12 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(op > .02 ? '0' : String(Math.max(0, 37 - Math.floor(Math.max(0, τ - 960) * (1.3 + i * .4))) % 100), n[0], n[1]); });
  /* el portal del atrio: el hueco alto con el atrio a oscuras al fondo (las pasarelas y su luz), y el rótulo */
  { const [x0, x1, hh] = V.ATRIO, a = PJ(x0, -hh, z), b = PJ(x1, 0, z), gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgb(14,16,24)'); gr.addColorStop(.6, 'rgb(30,34,46)'); gr.addColorStop(1, 'rgb(64,68,82)');
    ctx.fillStyle = 'rgb(66,68,78)'; ctx.fillRect(a[0] - 16 * s, a[1] - 16 * s, b[0] - a[0] + 32 * s, b[1] - a[1] + 16 * s); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const zz = V.ZB + 900, s2 = PS(zz); ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
    for (const hp of [380, 760, 1140]) { const p = PJ((x0 + x1) / 2, -hp, zz); ctx.fillStyle = 'rgba(170,180,200,.5)'; ctx.fillRect(a[0], p[1], b[0] - a[0], Math.max(1, 3 * s2)); ctx.fillStyle = 'rgba(200,214,236,.12)'; ctx.fillRect(a[0], p[1] - 100 * s2, b[0] - a[0], 100 * s2); }
    const fl = PJ((x0 + x1) / 2, 0, zz), lg = ctx.createRadialGradient(fl[0], fl[1], 0, fl[0], fl[1], 260 * s2); lg.addColorStop(0, 'rgba(206,216,236,.35)'); lg.addColorStop(1, 'rgba(206,216,236,0)'); ctx.fillStyle = lg; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore();
    const r = PJ((x0 + x1) / 2, -hh - 34, z); ctx.fillStyle = 'rgb(150,154,166)'; ctx.font = `${Math.max(3, 30 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ATRIO · PLANTILLA', r[0], r[1]); } }
/* el arco de visitas (arcoEscaner de «Desde Rejilla», puesto aquí: se le presta VE.ARCO un momento), con su rojo cuando pita (sitArcoRojoDN) */
function sngArcoAV(t, o = {}) { if (typeof arcoEscaner !== 'function' || typeof VE === 'undefined') return; const A0 = VE.ARCO; VE.ARCO = SNG_AV.V.ARCO;
  try { arcoEscaner(t, { scan: o.scan ?? 0, done: o.done }); if (o.pita && typeof sitArcoRojoDN === 'function') sitArcoRojoDN(t, o.pita, o.txt || 'EXPULSADO'); } finally { VE.ARCO = A0; } }
/* lo que pasa en el arco en t: { pita, txt, scan, done } (los pitidos de la entrada y las impresiones) */
function sngArcoEstAV(t, τ) { const T = sngTiemposAV(), R = {}, txts = ['EXPULSADO', 'EXPULSADA', 'EXPULSADA', 'EXPULSADO', 'EXPULSADA', 'EXPULSADO'];
  T.expulsa.forEach((t0, i) => { const e = t - t0; if (e >= 0 && e < 1.3) { R.pita = { i, e }; R.txt = txts[i] || 'EXPULSADO'; } });
  for (const p of T.imprime) { const w = sngTauAV(p), e = τ - w; if (e >= 0 && e < .9) R.scan = e / .9; if (e >= .9 && e < 1.5) R.done = true; }
  return R; }
/* una columna de delante: mármol, con su basa y su capitel de acero */
function sngColumnaAV(x) { const V = SNG_AV.V, w = V.COLW / 2, z0 = V.COLZ - w, z1 = V.COLZ + w; if (z1 - CAM.z < 12) return; const X = SNG_X_AV;
  box3({ x0: x - w, x1: x + w, y0: -V.ALTO, y1: 0, z0, z1 }, { front: X.col, left: [150, 152, 160], right: [134, 136, 144] });
  box3({ x0: x - w - 5, x1: x + w + 5, y0: -18, y1: 0, z0: z0 - 5, z1: z1 + 5 }, { front: [70, 72, 80], left: [56, 58, 66], right: [56, 58, 66], top: [96, 98, 106] });
  box3({ x0: x - w - 4, x1: x + w + 4, y0: -V.ALTO, y1: -V.ALTO + 24, z0: z0 - 4, z1: z1 + 4 }, { front: [120, 124, 136], left: [100, 104, 114], right: [100, 104, 114], bottom: [90, 92, 100] }); }
/* EL VESTÍBULO: o.items(put_, t) (la gente), o.refl (0…1: el reflejo en el mármol), o.cols (false: sin las columnas de delante), o.arco
   (lo de sngArcoEstAV), o.ascensor ([a, b]), o.giraPuerta, o.fx(t) */
function sngSalaAV(t, τ, o = {}) { sngSalaPintaAV(); const V = SNG_AV.V, X = SNG_X_AV, rf = o.refl ?? .3;
  const paredes = () => { vplane(X.fondo, [V.X0, V.ZB], [V.X1, V.ZB], -V.ALTO, 0); sngFondoAV(t, τ, o);
    const zc = Math.max(V.Z0, CAM.z + 20), us = (zc - V.Z0) / (V.ZB - V.Z0);
    if (CAM.x - V.X0 < 2600 && zc < V.ZB) vplane(X.lado, [V.X0, zc], [V.X0, V.ZB], -V.ALTO, 0, { u0: us }); if (V.X1 - CAM.x < 2600 && zc < V.ZB) vplane(X.lado, [V.X1, V.ZB], [V.X1, zc], -V.ALTO, 0, { u1: 1 - us });
    if (CAM.y > -V.ALTO + 5) hplane(X.techo, V.X0, V.X1, V.Z0, V.ZB, -V.ALTO);
    if (typeof rinconSombra === 'function') rinconSombra([V.X0, V.ZB], [V.X1, V.ZB], { h: 40, d: 40, a: .32 });
    if (typeof zocalo3D === 'function') zocalo3D([V.X0, V.ZB], [V.X1, V.ZB], { h: 14, d: 1.4, col: [54, 56, 64], sombra: true }); };
  const cosas = (put_) => {
    for (const x of V.PILAS) put_(V.ZB - 12, () => box3({ x0: x - 26, x1: x + 26, y0: -V.ALTO, y1: 0, z0: V.ZB - 14, z1: V.ZB }, { front: [176, 178, 186], left: [140, 142, 150], right: [140, 142, 150] }));
    /* el mostrador de SEGURIDAD (acero cepillado, encimera de granito, dos monitores) */
    { const M = V.MOS; put_(M.z0, () => { if (typeof sombraContacto === 'function') sombraContacto(M.x0, M.x1, M.z0, M.z1, { r: 18, a: .45 });
      box3({ x0: M.x0, x1: M.x1, y0: -M.alto + 8, y1: 0, z0: M.z0, z1: M.z1 }, { front: X.acero || [96, 100, 110], top: [96, 98, 106], left: [70, 72, 80], right: [70, 72, 80] });
      box3({ x0: M.x0 - 6, x1: M.x1 + 6, y0: -M.alto, y1: -M.alto + 8, z0: M.z0 - 6, z1: M.z1 }, { front: [40, 40, 46], top: [62, 62, 70], left: [36, 36, 42], right: [36, 36, 42] });
      for (const mx of [M.x0 + 40, M.x1 - 40]) box3({ x0: mx - 20, x1: mx + 20, y0: -M.alto - 32, y1: -M.alto, z0: M.z0 + 22, z1: M.z0 + 46 }, { front: [40, 46, 56], top: [70, 72, 80], left: [50, 52, 60], right: [50, 52, 60] });
      const p = PJ((M.x0 + M.x1) / 2, -M.alto + 28, M.z0 - 1), s = PS(M.z0); ctx.fillStyle = 'rgb(214,200,170)'; ctx.font = `${Math.max(3, 13 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SEGURIDAD', p[0], p[1]); }); }
    put_(V.RELOJ.z - 30, () => { if (typeof relojFicharMN === 'function') relojFicharMN(τ, V.RELOJ.x, V.RELOJ.z, { hour: 23.33 }); });
    put_(V.BOCINA[2] - 2, () => { if (typeof vozBocinaAV === 'function') vozBocinaAV(t, V.BOCINA[0], V.BOCINA[1], V.BOCINA[2], {}); });
    /* las plantas de plástico gris en sus maceteros */
    for (const x of [-1720, 1060, 1840]) put_(V.ZB - 50, () => { const z = V.ZB - 50, p = PJ(x, 0, z), s = PS(z); if (z - CAM.z < 20) return; if (typeof sombraContacto === 'function') sombraContacto(x - 22, x + 22, z - 20, z + 20, { r: 10, a: .4, round: true });
      if (typeof cil3 === 'function') cil3([x, 0, z], [x, -40, z], 20, [78, 80, 88], { shine: .6 }); ctx.fillStyle = 'rgb(122,128,124)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(p[0] + (i - 4) * 7 * s, p[1] - (52 + (4 - Math.abs(i - 4)) * 13) * s, 6 * s, 22 * s, (i - 4) * .26, 0, TAU); ctx.fill(); } });
    put_(V.ARCO.z + 12, () => sngArcoAV(t, o.arco || {}));
    if (o.cols !== false) for (const x of V.COLS) put_(V.COLZ - V.COLW / 2, () => sngColumnaAV(x));
    if (o.items) o.items(put_, t); };
  if (rf > 0) sngEspejoAV(() => { paredes(); cosas(put); flush(); });
  else fill('#0d0f15');
  lightsBegin(); T0();
  hplane(X.piso, V.X0, V.X1, V.Z0, V.ZB, 0);
  sngReflejaAV(rf);
  sngTintaAV(τ);
  paredes(); cosas(put); flush();
  sngNocheAV([84, 90, 116], [206, 210, 226], [150, 156, 178], .58);
  for (const [lx, lz] of sngLucesAV()) { if (lz - CAM.z < 40) continue; const p = PJ(lx, 0, lz), s = PS(lz); if (p[0] < -SW / 2 - 300 * s || p[0] > SW / 2 + 300 * s) continue; LGT(p[0], p[1] - 30 * s, 230 * s, '214,226,255', .07); }
  lightsComp(0);
  if (o.fx) o.fx(t); }

/* =========================== LA CALLE DE LA TORRE =========================== */
function sngCallePintaAV() { const X = SNG_X_AV; if (X.calle) return; const C = SNG_AV.C, w = C.X1 - C.X0, hF = 3200, r = mulberry32(6401);
  /* la fachada: la planta baja de cristal (el vestíbulo encendido por dentro) y encima la retícula de ventanas, unas frías, otras apagadas,
     alguna cálida (las de los que se quedan); la marquesina de acero */
  { const T = tex(w, hF, .22), g = T.g, Y = y => hF - y; g.fillStyle = 'rgb(26,29,40)'; g.fillRect(0, 0, w, hF);
    for (let yb = 620; yb < hF; yb += 340) { g.fillStyle = 'rgb(38,42,56)'; g.fillRect(0, Y(yb + 10), w, 10);
      for (let x = 20; x < w; x += 170) { const q = r(), col = q < .5 ? [206, 220, 244] : q < .86 ? [36, 42, 60] : [238, 204, 150], a = q < .86 && q >= .5 ? 1 : .9;
        g.fillStyle = 'rgb(18,20,28)'; g.fillRect(x - 3, Y(yb + 250), 136, 236); g.fillStyle = cssc(col, a); g.fillRect(x, Y(yb + 244), 130, 226);
        if (q < .5) { g.fillStyle = 'rgba(150,164,196,.5)'; g.fillRect(x, Y(yb + 90), 130, 72); g.fillStyle = 'rgba(80,90,120,.4)'; g.fillRect(x + 62, Y(yb + 244), 6, 226); } } }
    const gl = g.createLinearGradient(0, Y(560), 0, Y(0)); gl.addColorStop(0, 'rgb(128,140,166)'); gl.addColorStop(.5, 'rgb(170,182,206)'); gl.addColorStop(1, 'rgb(96,106,128)'); g.fillStyle = gl; g.fillRect(0, Y(560), w, 560);
    g.fillStyle = 'rgba(40,44,58,.9)'; for (let x = 0; x < w; x += 150) g.fillRect(x, Y(560), 8, 560); g.fillRect(0, Y(300), w, 5);
    g.fillStyle = 'rgba(255,255,255,.5)'; for (let x = 0; x < w; x += 340) g.fillRect(x + 40, Y(520), 120, 18);
    g.fillStyle = 'rgb(70,74,86)'; g.fillRect(0, Y(600), w, 40); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, Y(600), w, 3);
    X.fachada = T; }
  X.asfalto = matAsphalt(w, 1800, { seed: 6402, c: [30, 32, 40], d: .4 });
  { const T = tex(w, 460, .4), g = T.g; g.fillStyle = 'rgb(70,72,82)'; g.fillRect(0, 0, w, 460); g.strokeStyle = 'rgba(30,32,40,.7)'; g.lineWidth = 1.5; for (let x = 0; x < w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 460); g.stroke(); } for (let y = 0; y < 460; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < .5 ? '210,214,226' : '20,22,30'},${r() * .2})`; g.fillRect(r() * w, r() * 460, 1.5, 1.5); } X.acera = T; }
  X.calle = true; }
/* la calle: o.items(put_, t), o.fx */
function sngCalleAV(t, o = {}) { sngCallePintaAV(); const C = SNG_AV.C, X = SNG_X_AV, ac = C.ACERA;
  const fachada = (put_) => { vplane(X.fachada, [C.X0, C.ZF], [C.X1, C.ZF], -3200, 0);
    /* la puerta giratoria, las letras sobre la marquesina */
    const s = PS(C.ZF), z = C.ZF - 1, px = C.PUERTA, a = PJ(px - 150, -300, z), b = PJ(px + 150, -ac, z); ctx.fillStyle = 'rgb(46,50,62)'; ctx.fillRect(a[0] - 8 * s, a[1] - 8 * s, b[0] - a[0] + 16 * s, b[1] - a[1] + 8 * s); const gr = ctx.createLinearGradient(0, a[1], 0, b[1]); gr.addColorStop(0, 'rgb(236,240,250)'); gr.addColorStop(1, 'rgb(196,204,222)'); ctx.fillStyle = gr; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    for (let k = 0; k < 4; k++) { const an = t * .9 + k * PI / 2, xx = px + Math.cos(an) * 140, p = PJ(xx, -290, z), q = PJ(xx, -ac, z); ctx.fillStyle = `rgba(60,66,84,${.35 + .4 * Math.max(0, Math.sin(an))})`; ctx.fillRect(p[0] - 2 * s, p[1], 4 * s, q[1] - p[1]); }
    const L = PJ(px, -680, z), g2 = ctx.createLinearGradient(0, L[1] - 50 * s, 0, L[1] + 50 * s); g2.addColorStop(0, 'rgb(150,156,170)'); g2.addColorStop(.5, 'rgb(230,234,244)'); g2.addColorStop(1, 'rgb(110,116,130)');
    ctx.font = `${Math.max(4, 110 * s)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = g2; ctx.fillText('SINERGIA S.A.', L[0], L[1]); LGT(L[0], L[1], 520 * s, '200,214,255', .25);
    for (let xx = C.X0 + 150; xx < C.X1; xx += 300) { const q = PJ(xx, -40, C.ZF - 60); if (q[0] < -SW / 2 - 400 * s || q[0] > SW / 2 + 400 * s) continue; LGT(q[0], q[1], 330 * s, '190,206,240', .16); } };
  const farolas = (put_) => { for (const fx of C.FAROLAS) put_(C.ZFAR, () => { const z = C.ZFAR; if (z - CAM.z < 20) return; if (typeof cil3 === 'function') cil3([fx, -ac, z], [fx, -520, z], 7, [40, 44, 54], { shine: .5 });
    const h = PJ(fx - 50, -520, z), s = PS(z); ctx.fillStyle = 'rgb(36,40,50)'; ctx.fillRect(h[0], h[1] - 6 * s, 60 * s, 10 * s); const l = PJ(fx - 44, -510, z); ctx.fillStyle = 'rgb(255,236,196)'; ctx.fillRect(l[0], l[1], 24 * s, 6 * s);
    /* el cono de luz con la lluvia dentro */ const b0 = PJ(fx - 34 - 170, -ac, z), b1 = PJ(fx - 34 + 170, -ac, z); ctx.save(); ctx.globalCompositeOperation = 'screen'; const cg = ctx.createLinearGradient(0, l[1], 0, b0[1]); cg.addColorStop(0, 'rgba(255,226,170,.32)'); cg.addColorStop(1, 'rgba(255,226,170,.03)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(l[0] + 24 * s, l[1]); ctx.lineTo(b1[0], b1[1]); ctx.lineTo(b0[0], b0[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,236,200,.45)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.beginPath(); for (let i = 0; i < 30; i++) { const u = hsh(i, fx), yy = ((t * 900 + hsh(i, 3) * 520) % 520), xx = lerp(l[0], lerp(b0[0], b1[0], u), yy / 520); const yp = l[1] + (b0[1] - l[1]) * yy / 520; ctx.moveTo(xx, yp); ctx.lineTo(xx - 3 * s, yp + 18 * s); } ctx.stroke(); ctx.restore();
    LGT(l[0] + 12 * s, l[1], 420 * s, '255,214,150', .5); const f = PJ(fx - 34, -ac, z); LGT(f[0], f[1], 300 * s, '255,214,150', .3); }); };
  const dibuja = (espejo) => { fachada(put); farolas(put); if (o.items) o.items(put, t); flush(); };
  sngEspejoAV(() => dibuja(true));
  lightsBegin(); T0();
  hplane(X.asfalto, C.X0, C.X1, -600, C.ZA, 0); hplane(X.acera, C.X0, C.X1, C.ZA, C.ZF, -ac);
  sngReflejaAV(.5, { estela: true });
  /* los charcos: el reflejo, más nítido */
  { const c = SNG_X_AV.rf, Y0 = CAM.ty * U + H / 2 + SHY, PP = new Path2D(); for (const [cx, cz, rx] of [[-600, 900, 260], [500, 1060, 340], [1500, 820, 220], [-1500, 1150, 200], [200, 600, 300]]) { const P = poly3(Array.from({ length: 16 }, (_, i) => { const an = i / 16 * TAU; return [cx + Math.cos(an) * rx * (1 + .2 * Math.sin(an * 3 + cx)), -.2, cz + Math.sin(an) * rx * .3]; })); if (P) PP.addPath(P); } ctx.save(); ctx.clip(PP); ctx.setTransform(1, 0, 0, -1, 0, 2 * Y0); ctx.globalAlpha = .55; ctx.drawImage(c, 0, 0, W, H); ctx.restore(); T0(); }
  /* el bordillo */ { const P = poly3([[C.X0, -ac, C.ZA], [C.X1, -ac, C.ZA], [C.X1, 0, C.ZA], [C.X0, 0, C.ZA]]); if (P) { ctx.fillStyle = 'rgb(96,98,108)'; ctx.fill(P); } }
  fachada(put); farolas(put); if (o.items) o.items(put, t); flush();
  sngNocheAV([46, 52, 84], [170, 178, 206], [104, 112, 142], .6);
  lightsComp(0);
  /* las salpicaduras de la lluvia en el suelo */
  ctx.save(); ctx.strokeStyle = 'rgba(214,222,240,.45)'; for (let i = 0; i < 70; i++) { const per = .55 + hsh(i, 3) * .5, u = ((t / per + hsh(i, 4)) % 1), x = C.X0 + hsh(i, 5) * (C.X1 - C.X0), z = -100 + hsh(i, 6) * 1700, y = z > C.ZA ? -ac : 0; if (z - CAM.z < 40) continue; const p = PJ(x, y, z), s = PS(z), rr = (2 + 14 * u) * s; ctx.globalAlpha = 1 - u; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.beginPath(); ctx.ellipse(p[0], p[1], rr, rr * .3, 0, 0, TAU); ctx.stroke(); } ctx.restore(); T0();
  if (o.fx) o.fx(t); }

/* =========================== LA TORRE, LA CÚPULA Y LA CONSOLA =========================== */
/* la ciudad de K3 (torreCaeAV, encendida y con lluvia) con un zum hacia lo alto, y encima la cúpula de cristal que se calienta */
function sngTorreAV(t, a, b) { const u = eio(seg(t, a, b)), k = lerp(1.05, 3.3, u), Tc = sngFnAV('torreCaeAV');
  if (Tc) Tc(t, { t0: 1e9, cae: 1e9, k, tx: .5, lluvia: 1 }); else fill('#1a1e2c');
  const K = typeof KT_CIU_AV !== 'undefined' ? KT_CIU_AV : { H: 900, TOP: 96, TW: 150 }, sc = (H / K.H) * k, cx = W * .5, top = K.TOP * sc, w = K.TW * sc * .66, h = K.TW * sc * .34, cal = sm(seg(t, a + .3, b));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  const hg = ctx.createRadialGradient(cx, top - h * .5, 0, cx, top - h * .5, w * 2.2); hg.addColorStop(0, `rgba(120,230,255,${.3 + .25 * cal})`); hg.addColorStop(1, 'rgba(120,230,255,0)'); ctx.fillStyle = hg; ctx.fillRect(cx - w * 2.2, top - h * .5 - w * 2.2, w * 4.4, w * 4.4);
  ctx.beginPath(); ctx.ellipse(cx, top - 1, w / 2, h, 0, PI, TAU); ctx.closePath(); const dg = ctx.createLinearGradient(0, top - h, 0, top); dg.addColorStop(0, `rgba(170,240,255,${.35 + .3 * cal})`); dg.addColorStop(1, `rgba(90,190,230,${.25 + .2 * cal})`); ctx.fillStyle = dg; ctx.fill();
  ctx.strokeStyle = `rgba(220,250,255,${.4 + .3 * cal})`; ctx.lineWidth = Math.max(1, w * .012); ctx.stroke(); for (let i = 1; i < 6; i++) { const an = PI + i / 6 * PI; ctx.beginPath(); ctx.moveTo(cx, top - h); ctx.lineTo(cx + Math.cos(an) * w / 2, top + Math.sin(an) * h * 0 - 1); ctx.stroke(); }
  /* la barra del escáner, que barre por dentro */ const bx = cx + Math.sin(t * 2.6) * w * .4; ctx.fillStyle = `rgba(230,255,255,${.5 * cal})`; ctx.fillRect(bx - w * .02, top - h * .85, w * .04, h * .85);
  ctx.restore(); T0(); }
/* la consola dentro de la cúpula: COPIANDO ALMAGRE 41 % (cupulaAV de K3, desde fuera, con el cristal y la lluvia por delante) */
function sngConsolaAV(t, a, b) { const u = sm(seg(t, a, b)), cu = sngFnAV('cupulaAV'); camSet(cEnc(-322, 690, lerp(4.4, 5.4, u), -112, 0, 300, -112)); fill('#0b0d14');
  if (cu) cu(t, { pct: 41, power: lerp(.55, 1, u), haz: .5 + .5 * u }); else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(140,255,190)'; ctx.font = `${H / 14}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('COPIANDO ALMAGRE 41 %', W / 2, H / 2); ctx.restore(); T0(); } }

/* =========================== EL CENITAL =========================== */
/* desde el techo, girando despacio y bajando: el mármol, los charcos y los regueros de tinta, los grises (son papel: desde arriba, una raya
   con su sombra; los caídos, el pato impreso en el suelo), Ramiro (la fedora), la Copia (una raya blanca: es una cartulina), los chorros, el
   paraguas rosa de Lina con el farol que calienta el suelo, Dúplex y Botones. u: 0…1 a lo largo del plano */
function sngCenitalAV(t, τ, u) { sngSalaPintaAV(); const V = SNG_AV.V, X = SNG_X_AV, C = sngCoreoAV(), P = sngParejaAV(τ), cx = P.h[0] + 30, cz = P.h[1] + 90, kp = H / lerp(560, 390, eio(u)), th = lerp(.42, .1, u);
  fill('#0a0b10'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, H / 2); ctx.rotate(th); ctx.scale(kp, kp); ctx.translate(-cx, cz);
  const Pz = z => -z, px = 1 / kp;
  ctx.drawImage(X.piso.c, V.X0, -V.ZB, V.X1 - V.X0, V.ZB - V.Z0);
  /* la luz de las lámparas sobre el suelo */ ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [lx, lz] of sngLucesAV()) { const g = ctx.createRadialGradient(lx, Pz(lz), 0, lx, Pz(lz), 190); g.addColorStop(0, 'rgba(210,222,255,.18)'); g.addColorStop(1, 'rgba(210,222,255,0)'); ctx.fillStyle = g; ctx.fillRect(lx - 190, Pz(lz) - 190, 380, 380); } ctx.restore();
  /* la tinta */ for (const q of sngTintaGeoAV(τ)) { ctx.beginPath(); q.pts.forEach((p, i) => i ? ctx.lineTo(p[0], Pz(p[1])) : ctx.moveTo(p[0], Pz(p[1]))); ctx.closePath(); ctx.fillStyle = `rgba(14,16,26,${q.a})`; ctx.fill(); }
  /* la pared del fondo, las columnas, el arco, el mostrador */
  ctx.fillStyle = 'rgb(52,54,62)'; ctx.fillRect(V.X0 - 200, Pz(V.ZB + 200), V.X1 - V.X0 + 400, 200); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(V.X0, Pz(V.ZB), V.X1 - V.X0, 40);
  const caja = (x0, x1, z0, z1, c) => { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x0 + 10, Pz(z1) + 14, x1 - x0, z1 - z0); ctx.fillStyle = c; ctx.fillRect(x0, Pz(z1), x1 - x0, z1 - z0); };
  for (const x of V.COLS) caja(x - 32, x + 32, V.COLZ - 32, V.COLZ + 32, 'rgb(186,188,196)');
  { const A = V.ARCO; caja(A.x - 74, A.x - 60, A.z - 12, A.z + 12, 'rgb(96,100,112)'); caja(A.x + 60, A.x + 74, A.z - 12, A.z + 12, 'rgb(96,100,112)'); ctx.fillStyle = 'rgba(220,180,50,.8)'; ctx.fillRect(A.x - 80, Pz(A.z - 64), 160, 6); }
  { const M = V.MOS; caja(M.x0, M.x1, M.z0, M.z1, 'rgb(84,86,96)'); }
  /* un papel de pie, desde arriba: una raya con su sombra (y la fedora impresa, más oscura, en medio) */
  const raya = (x, z, L, col, rot = 0, a = 1) => { ctx.save(); ctx.translate(x, Pz(z)); ctx.rotate(rot); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-L / 2 + 6, -1.5 + 9, L, 9); ctx.fillStyle = col; ctx.fillRect(-L / 2, -1.6, L, 3.2); ctx.fillStyle = 'rgba(40,40,48,.75)'; ctx.fillRect(-7, -1.6, 14, 3.2); ctx.restore(); };
  const plano = (c, x, z, rot, a = 1) => { if (!c) return; ctx.save(); ctx.translate(x, Pz(z)); ctx.rotate(rot); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = false; const k = 2.6; ctx.drawImage(c, -c.width * k / 2, -c.height * k / 2, c.width * k, c.height * k); ctx.restore(); };
  const B = sngGrisLienzoAV('tuck').c, D = sngDosLienzosAV();
  for (const G of C.L) { const S = sngGrisEstAV(G, τ); if (!S) continue; if (Math.abs(S.x - cx) > 1600 || Math.abs(S.z - cz) > 1200) continue; const e = τ - G.wc;
    if (S.fase === 'imprime') { raya(S.x, S.z, 44 * (τ - G.imp) / .9, 'rgb(220,240,255)'); continue; }
    if (S.fase !== 'fin') { raya(S.x + Math.sin(τ * 9 + G.s * 7) * (S.fase === 'anda' ? 1.5 : 0), S.z, 44, 'rgb(208,210,218)'); continue; }
    if (G.tipo === 'chof') { const a = clamp(e / .6); if (a < 1) raya(S.x, S.z, 44 * (1 - a * .6), 'rgb(120,124,140)', 0, 1 - a); ctx.save(); ctx.translate(S.x + 8, Pz(S.z)); ctx.rotate(G.s * 3); ctx.fillStyle = `rgba(150,154,166,${a})`; ctx.fillRect(-10.5, -14.8, 21, 29.7); ctx.restore(); continue; }
    if (G.tipo === 'patada') { const a = clamp(e / .6), L = 140 + 70 * G.s, x = S.x + G.vuela * L * a; if (a < 1) raya(x, S.z, 44, 'rgb(208,210,218)', G.vuela * a * 6); else plano(B, x, S.z, G.s * 2 - 1); continue; }
    if (G.tipo === 'dos') { const a = clamp(e / .7); if (a < 1) { raya(S.x + G.vuela * 120 * a, S.z, 22, 'rgb(208,210,218)', a * 5); raya(S.x + G.vuela * 46 * a, S.z + 6, 22, 'rgb(208,210,218)', -a * 3); } else { plano(D.A, S.x + G.vuela * 120, S.z - 6, 1.2); plano(D.B, S.x + G.vuela * 46, S.z + 4, -.6); } } }
  /* el séquito: el paraguas rosa (con el farol calentando el suelo), Dúplex (su tapa), Botones (su gorra) */
  { const L = sngSequitoAV('lina', τ), g = ctx.createRadialGradient(L.x, Pz(L.z), 0, L.x, Pz(L.z), 160); g.addColorStop(0, 'rgba(255,190,110,.35)'); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(L.x - 160, Pz(L.z) - 160, 320, 320); ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.arc(L.x + 10, Pz(L.z) + 14, 44, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(232,110,150)'; ctx.beginPath(); ctx.arc(L.x, Pz(L.z), 44, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(150,50,90,.8)'; ctx.lineWidth = 1.4; ctx.beginPath(); for (let i = 0; i < 8; i++) { ctx.moveTo(L.x, Pz(L.z)); ctx.lineTo(L.x + Math.cos(i * PI / 4) * 44, Pz(L.z) + Math.sin(i * PI / 4) * 44); } ctx.stroke(); ctx.fillStyle = 'rgb(246,180,200)'; ctx.beginPath(); ctx.arc(L.x - 12, Pz(L.z) - 12, 14, 0, TAU); ctx.fill();
    const Dp = sngSequitoAV('duplex', τ); caja(Dp.x - 46, Dp.x + 46, Dp.z - 28, Dp.z + 28, 'rgb(214,214,210)'); ctx.fillStyle = 'rgb(60,66,78)'; ctx.fillRect(Dp.x - 36, Pz(Dp.z) - 16, 72, 20); ctx.fillStyle = 'rgba(150,240,255,.5)'; ctx.fillRect(Dp.x - 34, Pz(Dp.z) - 14, 68 * ((τ * 1.3) % 1), 16);
    const Bt = sngSequitoAV('botones', τ); caja(Bt.x - 38, Bt.x + 38, Bt.z - 8, Bt.z + 8, 'rgb(214,168,72)'); ctx.fillStyle = 'rgb(200,42,54)'; ctx.beginPath(); ctx.ellipse(Bt.x, Pz(Bt.z), 20, 12, 0, 0, TAU); ctx.fill(); }
  /* los chorros, desde arriba */
  const chorro = (g, desde) => { const ue = τ - g.w; if (ue < 0 || ue > .6) return; const Lh = Math.hypot(g.hit[0] - desde[0], g.hit[1] - desde[1]), fr = Math.min(Lh, ue * 1500), tl = ue > .3 ? Math.min(Lh, (ue - .3) * 1500) : 0; if (fr <= tl) return;
    const ux = (g.hit[0] - desde[0]) / Lh, uz = (g.hit[1] - desde[1]) / Lh, a = [desde[0] + ux * tl, Pz(desde[1] + uz * tl)], b = [desde[0] + ux * fr, Pz(desde[1] + uz * fr)];
    ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(160,210,240,.35)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(246,252,255,.95)'; ctx.lineWidth = 3.4; ctx.stroke();
    ctx.fillStyle = 'rgba(236,248,255,.9)'; for (let j = 0; j < 10; j++) { ctx.beginPath(); ctx.arc(b[0] + (hsh(j, 1) - .5) * 14, b[1] + (hsh(j, 2) - .5) * 14, 1.6 + hsh(j, 3) * 2, 0, TAU); ctx.fill(); } };
  /* la pareja: Ramiro (la fedora, el pico asomando hacia donde mira, los hombros de la gabardina, el sifón) y la Copia (una raya blanca) */
  { const [rx, rz] = P.r, d = P.dr, [qx, qz] = P.c, dc = -d, sR = [rx + d * 18, rz - 4], sC = [qx + dc * 32, qz - 3];
    for (const g of C.tirosR) chorro(g, sR); for (const g of C.tirosC) chorro(g, sC);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(rx + 9, Pz(rz) + 13, 19, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(206,174,120)'; ctx.beginPath(); ctx.ellipse(rx - d * 5, Pz(rz), 17, 12, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgb(246,170,40)'; ctx.beginPath(); ctx.moveTo(rx + d * 12, Pz(rz) - 4); ctx.lineTo(rx + d * 22, Pz(rz)); ctx.lineTo(rx + d * 12, Pz(rz) + 4); ctx.fill();
    ctx.fillStyle = 'rgb(112,92,70)'; ctx.beginPath(); ctx.ellipse(rx, Pz(rz), 15, 13, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(150,124,92)'; ctx.beginPath(); ctx.ellipse(rx, Pz(rz), 9, 7.5, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(60,46,36)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rx, Pz(rz), 9.5, 8, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(80,62,46,.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(rx - d * 6, Pz(rz)); ctx.lineTo(rx + d * 6, Pz(rz)); ctx.stroke();
    ctx.fillStyle = 'rgb(44,112,72)'; ctx.beginPath(); ctx.arc(sR[0], Pz(sR[1]), 5, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(226,232,240)'; ctx.beginPath(); ctx.arc(sR[0], Pz(sR[1]), 2.6, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(qx, Pz(qz)); ctx.rotate(P.th || 0); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-27 + 8, -1.6 + 12, 54.6, 8); ctx.fillStyle = 'rgb(240,244,248)'; ctx.fillRect(-27.3, -1.8, 54.6, 3.6); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(-20, -1.8, 10, 1); ctx.restore();
    ctx.fillStyle = 'rgb(44,112,72)'; ctx.beginPath(); ctx.arc(sC[0], Pz(sC[1]), 5, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(226,232,240)'; ctx.beginPath(); ctx.arc(sC[0], Pz(sC[1]), 2.6, 0, TAU); ctx.fill(); }
  ctx.restore(); T0();
  /* las onomatopeyas, derechas en pantalla */
  const enP = (x, z) => { const dx = (x - cx) * kp, dy = -(z - cz) * kp, c = Math.cos(th), s = Math.sin(th); return [W / 2 + dx * c - dy * s, H / 2 + dx * s + dy * c]; };
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  for (const G of C.rojos) { const e = τ - G.wc; if (e < 0 || e > .7) continue; const q = enP(G.hit[0], G.hit[1]), k = H / 720, sz = (26 + 14 * Math.sin(clamp(e / .2) * PI)) * k, txt = G.tipo === 'chof' ? '¡CHOF!' : G.tipo === 'dos' ? '¡RRAS!' : '¡PAF!';
    ctx.globalAlpha = 1 - clamp((e - .45) / .25); ctx.font = `${sz}px "Bebas Neue", sans-serif`; ctx.strokeStyle = 'rgb(20,22,34)'; ctx.lineWidth = sz * .18; ctx.strokeText(txt, q[0], q[1] - 20 * k - e * 30 * k); ctx.fillStyle = G.tipo === 'chof' ? 'rgb(206,234,255)' : 'rgb(255,226,74)'; ctx.fillText(txt, q[0], q[1] - 20 * k - e * 30 * k); }
  ctx.restore(); T0(); }

/* =========================== LOS INSERTOS DE LA VENTANITA =========================== */
/* el sifón en primer plano (o los dos, uno al lado del otro) sobre el vestíbulo desenfocado (luces en bokeh): la ventanita llena el cuadro */
function sngBokehAV(t, tono = [30, 34, 46]) { fill(cssc(tono)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 22; i++) { const x = (hsh(i, 1) * 1.2 - .1) * W + Math.sin(t * .4 + i) * 6, y = (hsh(i, 2) * .9) * H, r = (.05 + .09 * hsh(i, 3)) * H, g = ctx.createRadialGradient(x, y, r * .7, x, y, r); g.addColorStop(0, `rgba(${hsh(i, 4) < .2 ? '255,200,140' : '200,214,255'},${.07 + .08 * hsh(i, 5)})`); g.addColorStop(1, 'rgba(200,214,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); }
function sngInsertoAV(t, τ, quienes, o = {}) { if (typeof sifonAV !== 'function') { fill('#000'); return; } sngBokehAV(t); const n = quienes.length;
  const marcas = []; camSet(n > 1 ? cEnc(0, 300, o.ps ?? 11, 2, -10, 0, 0) : cEnc(-2.4, 300, o.ps ?? 26, 2, 0, 0, 0)); lightsBegin(); T0();
  quienes.forEach((q, i) => { const x = n > 1 ? (i ? 15 : -15) : 0, fr = q === 'ramiro' ? sngRamPoseAV(τ, sngParejaAV(τ)) : sngCopPoseAV(τ, sngParejaAV(τ)), pf = sngTauAV(sngTiemposAV().pfff[q === 'ramiro' ? 0 : 1] ?? 1e9);
    const dis = o.pfff ? [pf] : fr.dispara, nv = o.nivel != null ? o.nivel : sngNivelAV(q, τ); sifonAV(put, τ, x, 0, 300 + i * .1, { quien: null, flip: q === 'copia', k: 1, nivel: nv, dispara: dis, hacia: o.pfff ? null : (fr.hacia ? [x + (q === 'copia' ? -300 : 300), 14, 300] : null), agita: [], ang: o.ang ?? 0, ono: o.ono });
    marcas.push([x, q === 'copia' ? -1 : 1, nv]); });
  flush(); lightsComp(0);
  /* la marca, grande, al lado del agua (la chapa de la Tetera dice LLENO · ½ · VACÍO; aquí se lee): ½, ¼ o VACÍO, que parpadea en rojo */
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  for (const [x, d, nv] of marcas) { const yl = 2.2 + 15.6 * nv - 12, p = toPx(PJ(x + d * 2.2, -yl, 300)), q0 = toPx(PJ(x - d * 2.75, 9.8, 300)), q1 = toPx(PJ(x - d * 2.75, -5.8, 300)), k = H / 720;
    const txt = nv <= .03 ? 'VACÍO' : nv < .15 ? '' : nv < .37 ? '¼' : nv < .75 ? '½' : 'LLENO', rojo = nv <= .03, on = !rojo || Math.floor(t * 3) % 2 === 0, fs = (rojo ? 46 : 70) * k * (n > 1 ? .8 : 1);
    ctx.strokeStyle = rojo ? 'rgba(255,80,60,.8)' : 'rgba(250,226,150,.8)'; ctx.lineWidth = 2.4 * k; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + d * 34 * k, p[1]); ctx.stroke();
    ctx.font = `${fs}px "Bebas Neue", sans-serif`; ctx.textAlign = d > 0 ? 'left' : 'right'; const tx = p[0] + d * 42 * k, ty = rojo ? (q0[1] + q1[1]) / 2 + (n > 1 ? 120 * k : 0) : p[1];
    ctx.strokeStyle = 'rgba(14,12,10,.85)'; ctx.lineWidth = fs * .14; ctx.strokeText(txt, tx, ty); ctx.fillStyle = rojo ? (on ? 'rgb(255,64,48)' : 'rgb(140,30,26)') : 'rgb(246,214,120)'; ctx.fillText(txt, tx, ty); }
  ctx.restore(); T0(); }

/* =========================== EL ATRIO =========================== */
/* el cerco: grises que salen de la oscuridad (por el arco del atrio, por las escaleras, por la puerta de la galería) y se plantan alrededor en
   anillos; cada paso de C3 (grises) trae a otro grupo; en golpeFinal, todos dan un paso a la vez */
let SNG_CERCO_AV = null;
function sngCercoAV() { if (SNG_CERCO_AV) return SNG_CERCO_AV; const T = sngTiemposAV(), A = SNG_AV.A, L = [], pasos = T.grises.length ? T.grises : [AVSIN.rodean + 1];
  const n = 54; for (let i = 0; i < n; i++) { const h = j => hsh(i, j + 140), anillo = i < 12 ? 0 : i < 24 ? 1 : i < 38 ? 2 : 3, rad = [150, 215, 290, 370][anillo] + h(1) * 34, ang = (i * 2.399 + h(2) * .4) % TAU;
    const llega = i < 5 ? AVSIN.atrio + 2.6 + i * 1.3 : pasos[Math.min(pasos.length - 1, Math.floor((i - 5) / (n - 5) * pasos.length))] + h(3) * .1, src = i < 5 ? 0 : h(4) < .35 ? 1 : h(4) < .6 ? 2 : 3;
    const ent = src === 0 ? [1300, 250 + 200 * h(5)] : src === 1 ? [0, 520] : src === 2 ? [-900 - 200 * h(5), 900] : [lerp(-800, 800, h(5)), 1460];
    L.push({ i, ang, rad, llega, ent, t0: llega - (i < 5 ? 1.8 : 1.1 + h(6) * .6), imp: src === 1 ? llega - 1.6 : null, s: h(7) }); }
  return SNG_CERCO_AV = L; }
function sngCercoEstAV(g, τ) { if (τ < g.t0) return null; const Hp = SNG_AV.A.H, T = sngTiemposAV(), paso = sm(seg(τ, T.golpeFinal - .05, T.golpeFinal + .2)), r = g.rad * (1 - .16 * paso);
  const tg = [Hp[0] + Math.cos(g.ang) * r, Hp[1] + Math.sin(g.ang) * r * .62], a0 = g.imp != null ? g.imp + .9 : g.t0, u = seg(τ, a0, g.llega);
  if (g.imp != null && τ < g.imp + .9) return { x: 0, z: 520, dir: 1, p: 'guard', fase: 'imprime', G: g };
  const x = lerp(g.ent[0], tg[0], sm(u)), z = lerp(g.ent[1], tg[1], sm(u)); return { x, z, dir: Hp[0] >= x ? 1 : -1, p: u < 1 ? sngPasoAV(τ, 7, g.s * 3) : paso > 0 && paso < 1 ? 'walk1' : 'guard', fase: u < 1 ? 'anda' : 'quieto', G: g }; }
function sngAtrioAV(t, τ, o = {}) { const VB = sngFnAV('vestibuloBecasDN');
  if (VB) VB(t, { gris: 0, items: (put_, tt) => { if (o.items) o.items(put_, tt); } }); else { fill('#20232e'); if (o.items) { o.items(put, t); flush(); } }
  /* la noche: todo a oscuras menos el círculo de luz sobre los dos (multiplica por un degradado radial) */
  const Hp = o.centro || SNG_AV.A.H, p = toPx(PJ(Hp[0], -10, Hp[1])), r = Math.max(W, H * 1.2) * (o.luz ?? .42);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; const g = ctx.createRadialGradient(p[0], p[1] - r * .2, r * .1, p[0], p[1] - r * .2, r * 1.15); g.addColorStop(0, 'rgb(252,248,240)'); g.addColorStop(.5, 'rgb(142,148,172)'); g.addColorStop(1, 'rgb(54,60,86)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'screen'; const c = ctx.createRadialGradient(p[0], p[1] - r * .9, 0, p[0], p[1] - r * .3, r * .7); c.addColorStop(0, 'rgba(200,214,240,.16)'); c.addColorStop(1, 'rgba(200,214,240,0)'); ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* =========================== LOS PLANOS =========================== */
function sngCorteAV(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : AVSIN.END, k: K[i][2] ?? 1.03 }; }
function sngPlanosAV() { if (SNG_X_AV.planos) return SNG_X_AV.planos; const S = AVSIN, T = sngTiemposAV(), L = T.lentas, l1 = L[0] || [991.8, 996.71], l2 = L[1] || [1016.36, 1018.81];
  return SNG_X_AV.planos = [[S.A, 'calle', 1.05], [952.35, 'calle2', 1.03], [S.cupula, 'torre', 1], [957.45, 'consola', 1], [S.vestibulo, 'arco', 1.03], [963.9, 'bocina', 1.05], [966.3, 'miran', 1.04],
    [968.9, 'imprime', 1.03], [S.sifon, 'duelo', 1.08], [977.35, 'trav1', 1], [984.75, 'giro', 1.04], [987.15, 'dos', 1.03], [989.2, 'trav2', 1], [l1[0] - .32, 'medio', 1.06],
    [l1[0] + .45, 'lenta1', 1.04], [sngR2AV(l1[0] + (l1[1] - l1[0]) * .54), 'lenta1b', 1.03], [l1[1], 'reflejo', 1.04], [1001.38, 'cenital', 1], [1006.95, 'duplex', 1.04], [S.sifon2, 'trav3', 1], [1013.25, 'giro2', 1.05], [l2[0] - .48, 'cuarto', 1.06],
    [l2[0], 'lenta2', 1.07], [l2[1], 'marea', 1.02], [1024.2, 'retirada', 1.02], [S.atrio, 'atrio', 1.03], [S.cuanto - .15, 'cuanto', 1.05], [S.pocoE + .3, 'vacio', 1.04],
    [S.rodean, 'rodean', 1], [S.demasiados - .1, 'demasiados', 1.06], [T.golpeFinal - .1, 'paso', 1]]; }

/* =========================== LA ESCENA =========================== */
function sceneSinergiaAV(t) { if (typeof T_TP !== 'undefined') T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = AVSIN, T = sngTiemposAV(), τ = sngTauAV(t), P0 = sngCorteAV(t, sngPlanosAV()), u = seg(t, P0.a, P0.b), cab = {};
  const empuje = c => { const k = lerp(1, P0.k, sm(u)); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; };
  const n = P0.n, Pj = sngParejaAV(τ), lenta = sngLentaAV(t);
  /* ---------- LA CALLE ---------- */
  if (n === 'calle' || n === 'calle2') { const C = SNG_AV.C, x0 = t => lerp(-260, 560, seg(t, S.A, S.cupula)), xR = x0(t), y = C.ACERA, z = C.ZP;
    camSet(empuje(n === 'calle' ? cEnc(250, z, 1.05, -330, 40, 150, -30) : cEnc(xR - 160, z, 2.4, -46, 120, 760, -24)));
    const walkers = (put_) => { const fila = [['ramiro', 0], ['copia', 92], ['lina', 205], ['duplex', 330], ['botones', 455]];
      for (const [q, d] of fila) { const x = xR - d, zz = z + (q === 'lina' ? 30 : q === 'duplex' ? 50 : q === 'botones' ? 40 : 0);
        if (q === 'ramiro') cab.ramiro = sngRamiroAV(put_, t, t, x, zz, { dir: 1, y, pose: { p: sngPasoAV(t, 6.4) }, wet: true });
        else if (q === 'copia') cab.copia = sngCopiaAV(put_, t, t, x, zz, { dir: 1, y, anda: true, mojada: .8 });
        else if (q === 'lina') cab.lina = sngLinaAV(put_, t, t, x, zz, { dir: 1, y, anda: true, lluvia: 1 });
        else if (q === 'duplex') cab.duplex = sngDuplexAV(put_, t, t, x, zz, { dir: 1, y });
        else cab.botones = sngBotonesAV(put_, t, t, x, zz, { dir: 1, y, disp: '--' }); } };
    sngCalleAV(t, { items: walkers });
    if (typeof lluviaTN === 'function') lluviaTN(t, 1.15, { viento: .14, a: .9 });
    postFx(t, { tone: [206, 216, 240], vig: .62 }); fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); return sngPosAV(cab); }
  /* ---------- LA TORRE Y LA CONSOLA ---------- */
  if (n === 'torre') { sngTorreAV(t, P0.a, P0.b); postFx(t, { tone: [214, 222, 240], vig: .6 }); return; }
  if (n === 'consola') { sngConsolaAV(t, P0.a, P0.b); postFx(t, { tone: [214, 226, 240], vig: .62 }); return; }
  /* ---------- LOS INSERTOS ---------- */
  if (n === 'medio' || n === 'cuarto') { sngInsertoAV(t, τ, ['ramiro'], { ps: 30, ono: false }); postFx(t, { tone: [210, 220, 238], vig: .7 }); return; }
  if (n === 'vacio') { const ins = t < (T.pfff[1] ?? S.vacio + 1) + 1.1; if (ins) { sngInsertoAV(t, τ, ['ramiro', 'copia'], { ps: 17, pfff: true }); postFx(t, { tone: [210, 216, 236], vig: .72 }); return; } }
  /* ---------- EL CENITAL ---------- */
  if (n === 'cenital') { sngCenitalAV(t, τ, u); postFx(t, { tone: [212, 220, 240], vig: .66 }); return; }
  /* ---------- EL ATRIO ---------- */
  if (['atrio', 'cuanto', 'vacio', 'rodean', 'demasiados', 'paso'].includes(n)) { sngEscenaAtrioAV(t, τ, P0, u, cab); return sngPosAV(cab); }
  /* ---------- EL VESTÍBULO ---------- */
  const C = sngCoreoAV(), V = SNG_AV.V, Hh = Pj.h, cam = sngCamVestAV(t, τ, n, P0, u, Pj);
  camSet(empuje(cam));
  const arco = sngArcoEstAV(t, τ), quien = q => q === 'ramiro' || q === 'copia';
  const items = (put_) => {
    /* la pareja */
    if (τ < SNG_AV.RUTA[0][0]) { const r = Pj.rr, c = Pj.cc; cab.ramiro = sngRamiroAV(put_, t, τ, r.x, r.z, { dir: r.dir, pose: { p: r.anda ? sngPasoAV(τ, 6.4) : 'guard' }, wet: τ < 966, nivel: 1 });
      cab.copia = sngCopiaAV(put_, t, τ, c.x, c.z, { dir: c.dir, anda: c.anda > 0, nivel: 1 }); }
    else { const fr = sngRamPoseAV(τ, Pj), fc = sngCopPoseAV(τ, Pj), pe = Pj.gira ? (Pj.th % PI) / PI * .5 : 0;
      cab.ramiro = sngRamiroAV(put_, t, τ, Pj.r[0], Pj.r[1], { dir: Pj.dr, pose: fr, nivel: sngNivelAV('ramiro', τ) });
      cab.copia = sngCopiaAV(put_, t, τ, Pj.c[0], Pj.c[1], { dir: -Pj.dr, pose: fc, anda: Pj.anda > 8 && !fc.dispara.length, peonza: pe, nivel: sngNivelAV('copia', τ) });
      /* el giro: la salpicadura del charco */
      for (const g of T.giros) { const w = sngTauAV(g); if (typeof pelSalpicaDN === 'function' && τ > w && τ < w + .9) put_(Hh[1] - 30, () => pelSalpicaDN(τ, w + .05, Hh[0], 0, Hh[1] - 10, 1.4)); } }
    /* el séquito */
    { const L = sngSequitoAV('lina', τ), D = sngSequitoAV('duplex', τ), B = sngSequitoAV('botones', τ), cuenta = sngCuentaAV(τ), ult = C.rojos.filter(g => g.wc <= τ).pop();
      cab.lina = sngLinaAV(put_, t, τ, L.x, L.z, { dir: L.dir, anda: L.anda > 0, f: τ > S.sifon ? { wide: true } : {} });
      cab.duplex = sngDuplexAV(put_, t, τ, D.x, D.z, { dir: D.dir, scan: ult && τ - ult.wc < .25, f: Math.abs(t - S.triplicado - .7) < 1.5 ? { happy: true } : {} });
      cab.botones = sngBotonesAV(put_, t, τ, B.x, B.z, { dir: B.dir, disp: τ > S.sifon ? String(Math.min(99, cuenta)).padStart(2, '0') : '--', f: ult && τ - ult.wc < .3 ? { wide: true } : {} }); }
    /* los grises (los que caen en cuadro) */
    for (const G of C.L) { const st = sngGrisEstAV(G, τ); if (!st) continue; if (st.z - CAM.z < 20) continue; const p = PJ(st.x, 0, st.z), s = PS(st.z); if (p[0] < -SW / 2 - 260 * s || p[0] > SW / 2 + 260 * s) continue;
      sngGrisAV(put_, τ, st); if (G.tipo === 'chof') sngGotasAV(put_, τ, G); }
  };
  const asc = [0, 1].map(i => { let a = 0; for (const G of C.L) if (G.ent && Math.abs(G.ent[0] - V.ASC[i]) < 1 && G.ent[1] > V.ZB - 40) a = Math.max(a, sm(seg(τ, G.t0 - .9, G.t0 - .3)) * (1 - sm(seg(τ, G.t0 + 1.2, G.t0 + 2)))); return a; });
  const refl = n === 'reflejo' ? .55 : n === 'cenital' ? 0 : .3;
  sngSalaAV(t, τ, { items, refl, cols: ['trav1', 'trav2', 'trav3', 'marea'].includes(n), arco, ascensor: asc, giraPuerta: t < 963 ? 1.6 : .3 });
  /* las onomatopeyas de los chofs, encima (sifonAV pone las suyas) */
  if (lenta) { if (typeof slowVig === 'function') slowVig(.9); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = .35; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  postFx(t, { tone: [210, 218, 236], vig: .58 });
  if (n === 'arco' && t < S.vestibulo + .5) fadeTo('#000', 1 - seg(t, S.vestibulo, S.vestibulo + .35));
  
  sngPosAV(cab); if (n === 'miran') POS.megafonia = H * .9; }
/* las cámaras del vestíbulo (cEnc: x, z del sujeto, escala en el sujeto, la y que va a sy, sy, z e y de la cámara) */
function sngCamVestAV(t, τ, n, P0, u, Pj) { const V = SNG_AV.V, Hh = Pj.h, A = V.ARCO, S = AVSIN;
  switch (n) {
    case 'arco': return cEnc(A.x + 30, 560, 3.1, -75, 60, -60, -32);
    case 'bocina': return cEnc(V.BOCINA[0] + 6, V.BOCINA[2], 9.5, -V.BOCINA[1] + 6, -20, 760, -V.BOCINA[1] + 30);
    case 'miran': return cEnc(-1090, 500, 3.5, -45, 175, 220, -14);
    case 'imprime': return cEnc(lerp(-1010, -900, u), 560, 2.3, -70, 90, -80, -30);
    case 'duelo': return cEnc(Hh[0] - 6, Hh[1], 3.9, 0, 310, Hh[1] - 105, -7);
    case 'trav1': case 'trav2': case 'trav3': { const lado = n === 'trav2' ? -1 : 1, dx = lado * lerp(170, -170, u); return cEnc(Hh[0] + dx, Hh[1], 2.6, -36, 100, -420, -40); }
    case 'giro': return cEnc(Hh[0], Hh[1], 4.0, -10, 210, Hh[1] - 330, -11);
    case 'giro2': return cEnc(Hh[0] - 10, Hh[1], 4.0, 0, 335, Hh[1] - 112, -6);
    case 'dos': { const g = sngCoreoAV().rojos.find(g => g.tipo === 'dos'), x = g ? (g.hit[0] + Pj.r[0]) / 2 : Hh[0]; return cEnc(x + 20, Hh[1], 4.8, -30, 50, Hh[1] - 220, -26); }
    case 'lenta1': case 'lenta2': case 'lenta1b': case 'lenta2b': { const C = sngCoreoAV(), L = sngLentaAV(t) || { a: P0.a, b: P0.b }, gs = C.rojos.filter(g => g.tipo === 'chof' && g.te >= L.a && g.te < L.b), b = n.endsWith('b');
      const g = b ? gs[gs.length - 1] : gs[0]; if (!g) return cEnc(Hh[0], Hh[1], 3.4, -30, 80, Hh[1] - 300, -28);
      const Pg = sngParejaAV(g.w), sh = g.quien === 'ramiro' ? Pg.r : Pg.c;
      /* a: el gris de cerca, el chorro entra por el borde y se deshace en cámara lenta · b: quien dispara, con su gris al otro lado del cuadro */
      if (!b) return cEnc(g.hit[0] - g.vuela * 34 + lerp(-8, 8, u), g.hit[1], 6.2, -26, 40, g.hit[1] - 200, -24);
      return cEnc(lerp(sh[0], g.hit[0], .5), (sh[1] + g.hit[1]) / 2, 3.5, -28, 70, (sh[1] + g.hit[1]) / 2 - 260, -22); }
    case 'reflejo': return cEnc(Hh[0] + lerp(-70, 50, u), Hh[1], 4.0, 0, 30, Hh[1] - 330, -3);
    case 'duplex': { const D = sngSequitoAV('duplex', τ); return cEnc(D.x - 150, D.z, 2.7, -60, 175, Hh[1] + 40, -46); }
    case 'marea': return cEnc(Hh[0] - 300, Hh[1] + 100, 1.3, -40, 230, -560, -290);
    case 'retirada': return cEnc(lerp(Hh[0] - 120, 1430, u), lerp(Hh[1], 800, u), lerp(2.2, 1.6, u), -50, 130, -200, -34);
    default: return cEnc(Hh[0], Hh[1], 2, -40, 60, Hh[1] - 400, -40); } }
/* EL ATRIO: los planos de la llegada, el «¿Cuánto te queda?», el VACÍO, el cerco y «...Son demasiados.» */
function sngEscenaAtrioAV(t, τ, P0, u, cab) { const S = AVSIN, T = sngTiemposAV(), A = SNG_AV.A, Ha = sngAtrioHAV(τ), n = P0.n, Hf = A.H;
  const cams = { atrio: cEnc(Ha[0] + 140, 420, 1.6, -150, 110, -300, -22), cuanto: cEnc(Hf[0] - 2, Hf[1], 5.0, -32, 95, Hf[1] - 120, -28), vacio: cEnc(Hf[0], Hf[1], 4.2, -30, 110, Hf[1] - 120, -26),
    rodean: (() => { const w = eio(u); return cEnc(Hf[0], Hf[1] + 60 * w, lerp(2.6, .95, w), lerp(-30, 0, w), lerp(110, 250, w), lerp(Hf[1] - 140, Hf[1] - 1150, w), lerp(-36, -760, w)); })(),
    demasiados: cEnc(Hf[0] + 24, Hf[1], 8.2, -40, 40, Hf[1] - 95, -38), paso: cEnc(Hf[0], Hf[1] + 60, .92, 0, 250, Hf[1] - 1150, -800) };
  const c = cams[n] || cams.atrio, k = lerp(1, P0.k, sm(u)); camSet({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k });
  const corre = Ha[2] > 0, items = (put_) => {
    const pr = sngRamPoseAV(Math.min(τ, sngTauAV(S.atrio) - .01), { anda: 0 }), pf = T.pfff, pfR = pf[0] ?? S.vacio + .15, pfC = pf[1] ?? S.vacio + .95;
    const pR = { p: corre ? sngPasoAV(τ, 9) : (τ > pfR - .1 && τ < pfR + .8) ? 'punchN' : (τ > S.rodean ? 'guard' : 'stand'), eye: τ > S.rodean ? 'w' : 'f', dispara: τ >= pfR ? [pfR] : [], hacia: null, agita: [] };
    cab.ramiro = sngRamiroAV(put_, t, τ, Ha[0] + 24, Ha[1], { dir: corre ? -1 : 1, pose: pR, nivel: sngNivelAV('ramiro', τ), cansado: τ > S.atrio + 2.4 && τ < S.rodean ? .5 : 0 });
    cab.copia = sngCopiaAV(put_, t, τ, Ha[0] - 28, Ha[1], { dir: -1, anda: corre, pose: { dispara: τ >= pfC ? [pfC] : [], hacia: null, agita: [] }, nivel: sngNivelAV('copia', τ) });
    for (const q of ['lina', 'duplex', 'botones']) { const Q = sngSequitoAV(q, τ, true); if (q === 'lina') cab.lina = sngLinaAV(put_, t, τ, Q.x, Q.z, { dir: Q.dir, anda: Q.anda, f: { wide: true } });
      else if (q === 'duplex') cab.duplex = sngDuplexAV(put_, t, τ, Q.x, Q.z, { dir: Q.dir, f: { wide: τ > S.rodean } }); else cab.botones = sngBotonesAV(put_, t, τ, Q.x, Q.z, { dir: Q.dir, disp: String(Math.min(99, sngCuentaAV(τ))).padStart(2, '0'), f: τ > S.rodean ? { arms: 'up', wide: true } : {} }); }
    for (const g of sngCercoAV()) { const st = sngCercoEstAV(g, τ); if (!st) continue; if (st.z - CAM.z < 75) continue;
      if (typeof ramiroGrisAV === 'function') ramiroGrisAV(put_, τ, st.x, st.z, { p: st.p, flip: st.dir < 0, eye: 'f', ...(st.fase === 'imprime' ? { imprime: g.imp } : {}) }); } };
  sngAtrioAV(t, τ, { items, luz: n === 'rodean' || n === 'paso' ? .5 : n === 'atrio' ? .3 : .42, centro: Ha });
  postFx(t, { tone: [206, 214, 236], vig: .66 });
  if (n === 'paso' && t > T.golpeFinal - .1 && t < T.golpeFinal + .25) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,255,255,${.12 * (1 - seg(t, T.golpeFinal, T.golpeFinal + .25))})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); } }
/* POS: la y de la cabeza de quien habla (para los bocadillos) */
function sngPosAV(cab) { for (const k in cab) if (Number.isFinite(cab[k])) POS[k] = cab[k]; }

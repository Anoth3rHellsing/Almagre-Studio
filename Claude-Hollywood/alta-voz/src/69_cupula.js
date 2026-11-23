/* =====================================================================
   ALTA VOZ · LA CÚPULA (23:52) · agente F5
   sceneCupulaAV (AVCUP): el tejado de la Torre Sinergia, de noche y con lluvia a mares. Dentro de la cúpula, seco y caliente, el Gran Escáner
     zumba sobre sus barriles de tinta: COPIANDO ALMAGRE 88 %. LA PELEA FINAL: la Copia 3 copia cada golpe antes de que acabe y lo devuelve
     mejor; Ramiro choca siete veces contra el cristal (el mismo panel se va rajando: a la séptima revienta) y ella lo pisa contra el cristal:
     94 %. Piloto, que lo ha visto todo desde su farol, lo hace rodar hasta él: «...¿Enciendo?» «...Hoy sí.» Salta a la tinta y la llama corre
     (azul, amarilla, blanca). Ramiro sale por el cristal roto a la lluvia y vuelve empapado: «Un pato mojado no se quema». Se mete de un salto
     en el fuego; la Copia 3 lo copia, el mismo salto, en seco, y arde de dentro afuera, copiándole hasta el final, sin un ruido: «...Cuec.».
     La Copia, que ha subido: «...Contigo.» «¡Al agua!»: la cruza en volandas y la tira al depósito, que da vueltas como un disco: «...Esta sí.»
     99 %. «...¿Ya?» «Ya.»: Piloto cruza la lluvia como un cometa hasta su farol. Un segundo sin nada. LA EXPLOSIÓN DE TINTA (la flor de chispas,
     Rejilla entera la ve, un folio que arde y se apaga). En la planta 100 arden las bobinas: «Parte de incidencias... ...una... ...¿por...
     qué...?»; la luz roja se apaga y nadie contesta. El depósito revienta: la ola los lleva hasta el borde, y caen por la fachada surfeando
     sobre la Copia entre la cascada y la lluvia, hasta que el Gran Sifón se les pone debajo: «¿Con gas o sin gas, agente?» «...Del estanque.»
   Lo de otros, con guarda y con respaldo: cupulaAV, copiaCalorAV, ramiroMojadoAV, granSifonAV, maquinaVozAV, torreCaeAV (K3); copia3AV, kitCuecAV,
     pilotoFarolAV (K); SON_AV.AVCUP (C3); peleaDN y compañía (Dr. No Consta); ramDueloTN, ramiroCV, copiaCV, farolCV, patLlamaCV…
   LO QUE ESTA ESCENA LE HACE A LA CÚPULA DE K3, solo durante su llamada (cupDecoAV), y por qué:
     · EL FUEGO EMPIEZA DONDE CAE Piloto: cupulaAV lo hace correr desde su nodo fijo (LIN[0][0]); le presto una red con las mismas líneas medida
       desde el nodo (344, 980), junto al cristal roto (cupRedAV), y recortada delante de la cámara (si trae o.inicio, se lo paso también).
     · su tinta calcula el grosor con PS(800): con la cámara más allá de z 800 el trazo se hacía enorme (bandas por la pantalla); lo acoto
       (cupTintaFinaAV). Su haz del escáner, igual con la cámara cerca de la barra: o.haz 0 en esos planos.
     · en los planos cortos del fuego le resto luz a la capa LGT (cupLuzMenosAV) y bajo su lluvia «de dentro» (gotas pegadas al objetivo).
   Las ayudas de este archivo empiezan por «cup» y acaban en AV. Todo es función de t; nada de ctx.filter por cuadro.
   ===================================================================== */

/* ---------- la geografía (cm; la cámara mira hacia +z; la cúpula de K3: centro (0, 900), radio 560, alto 470) ----------
   la puerta de la escalera (la caseta) detrás a la izquierda · el escáner en el centro · la consola delante a la izquierda · el panel que se
   rompe (el 0 de K3) a la derecha, hacia el depósito · el depósito fuera, a la derecha · el borde del tejado en x 1500 */
const CUP_X_AV = { C: [0, 900], RR: 560, HD: 470,
  ENTRA: [[-150, 585], [330, 652]], FAROL0: [380, 640], SIT: [518, 880], PIN: [484, 878], INICIO: [344, 980], ROLL_FIN: [536, 846],
  HOLE_IN: [516, 968], HOLE_OUT: [612, 990], FUERA: [652, 966], C3_HOLE: [488, 918], MOJADO_R: [494, 936],
  FUEGO_R: [392, 1030], FUEGO_C: [292, 1030], ESPERA_C: [190, 960], PUERTA: [-385, 1174], COPIA_D: [-360, 960], RAM_D: [-272, 942],
  LANZA: [655, 978], MIRA_T: [905, 984], JUNTO: [962, 992], FRENTE_T: [1034, 950], BORDE: [1446, 958], TANQUE: [1060, 294, 1060],
  /* los siete choques contra el cristal (grados: 0 = +x) y dónde está la pelea antes de cada uno (Ramiro; la Copia 3, 92 cm a su izquierda) */
  ANG: [-25, 9, -65, -15, -58, 9, 1.5], S: [[300, 720], [400, 800], [330, 640], [360, 720], [360, 620], [400, 815], [430, 830]], OFF: [-92, -6],
  TOP_P: [340, 205, 1088], FACH: 1514, FALL_X: 1548, FALL_Z: 960 };
const cupR2AV = v => Math.round(v * 100) / 100;
const cupNumAV = L => (Array.isArray(L) ? L : [L]).map(s => typeof s === 'number' ? s : Array.isArray(s) ? s[0] : s && s.t).filter(Number.isFinite);
/* un punto del cristal de la cúpula: ángulo (grados), metido hacia dentro d cm, a la altura h */
function cupVidrioAV(a, d = 0, h = 0) { const X = CUP_X_AV, r = a * PI / 180, R = X.RR * Math.sqrt(Math.max(0, 1 - (h / X.HD) ** 2)) - d; return [X.C[0] + R * Math.cos(r), h, X.C[1] + R * Math.sin(r)]; }
/* una ruta [[t, x, z, y?]…] → { x, z, y, dir (hacia dónde va), mueve } */
function cupRutaAV(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] ?? 0, dir: 0, mueve: false }; const n = K.length - 1; if (t >= K[n][0]) return { x: K[n][1], z: K[n][2], y: K[n][3] ?? 0, dir: 0, mueve: false };
  let i = 0; while (i < n - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = (t - a[0]) / Math.max(1e-3, b[0] - a[0]); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] ?? 0, b[3] ?? 0, u), dir: Math.sign(b[1] - a[1]), mueve: Math.hypot(b[1] - a[1], b[2] - a[2]) > 2, u }; }
const cupPasoAV = (t, f = 10) => Math.floor(t * f) % 2 ? 'walk1' : 'walk0';

/* ---------- SON_AV.AVCUP (C3, 67_musica3.js: se declara antes y se rellena al cargar; solo se lee al dibujar) ---------- */
function cupSonAV(k, def) { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV.AVCUP : null; } catch (e) { Z = null; } const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }

/* ---------- LOS INSTANTES (una vez: los de C3 si están; si no, la misma rejilla de LA PELEA GORDA) ---------- */
let CUP_T_AV = null;
function cupTiemposAV() { if (CUP_T_AV) return CUP_T_AV; const K = AVCUP, G = cupSonAV, r2 = cupR2AV, o = (k, d) => { const v = G(k, null); return v && typeof v === 'object' && !Array.isArray(v) ? { ...d, ...v } : d; };
  const go = G('gorda', null), g0 = go && go.a0 ? +go.a0 : K.pelea, cp = go && go.compas ? +go.compas : (K.llama - g0) / 38, q = go && go.q ? +go.q : cp / 4, nG = (b, beat = 0) => r2(g0 + b * cp + beat * q);
  const bG = [2, 6, 9, 11, 14, 18, 21, 23, 26, 30, 33, 35, 38, 41, 43, 46, 49, 51, 54, 57, 59, 62, 65, 67, 70, 73, 75, 78, 81, 83, 86, 89, 91, 94, 97, 99, 102];
  const KG = [0, 3, 1, 4, 5, 7, 2, 6, 3, 0, 4, 1, 7, 5, 6, 2, 1, 4, 0, 3, 6, 2, 7, 5, 4, 1, 3, 0, 2, 6, 5, 7, 0, 3, 1, 4, 5], acI = [2, 5, 9, 13, 18, 22, 28], crI0 = [4, 10, 15, 21, 27, 32, 36];
  const golpes = cupNumAV(G('golpes', bG.map(b => r2(g0 + b * q)))).filter(t => t > K.pelea - .5 && t < K.pisa + 1), n = golpes.length;
  const g3a = cupNumAV(G('golpes3', golpes.map(t => r2(t - q / 2)))), g3 = golpes.map((t, i) => Number.isFinite(g3a[i]) && Math.abs(g3a[i] - t) < .6 ? g3a[i] : r2(t - q / 2));
  const Ka = G('golpesK', KG), Kk = golpes.map((t, i) => { const v = Array.isArray(Ka) ? +Ka[i] : NaN; return Number.isFinite(v) && v >= 0 && v < 8 ? v : KG[i % KG.length]; });
  const aca = G('aciertos', null), ac = golpes.map((t, i) => Array.isArray(aca) && aca.length === n ? !!aca[i] : acI.includes(i));
  let cr = cupNumAV(G('cristal', crI0.filter(i => i < n).map(i => r2(golpes[i] + q)))).filter(t => t > K.pelea && t < K.pisa + .5).slice(0, 7);
  if (cr.length < 7) cr = crI0.filter(i => i < n).map(i => r2(golpes[i] + q)).slice(0, 7);
  const crI = cr.map(c => { let b = -1; golpes.forEach((t, i) => { if (t <= c + .01 && (b < 0 || t > golpes[b])) b = i; }); return b; });
  crI.forEach(i => { if (i >= 0) ac[i] = false; });
  const lv0 = cupNumAV(G('levanta', cr.map(t => r2(t + 3 * q)))), lev = cr.map((t, j) => Number.isFinite(lv0[j]) && lv0[j] > t ? lv0[j] : r2(t + 3 * q));
  const pct = (G('pct', null) || [[r2(K.dentro + .2), 88], [nG(2), 89], [nG(7), 90], [nG(12), 91], [nG(17), 92], [nG(22), 93], [nG(26, 3), 94], [r2(K.llama + 3.2), 95], [r2(K.salta + 2.4), 96], [r2(K.cuec3 + 1.2), 97], [r2(K.estasiE + .2), 98], [r2(K.consola + .1), 99]])
    .filter(p => Array.isArray(p) && Number.isFinite(+p[0])).map(p => [+p[0], +p[1]]).sort((a, b) => a[0] - b[0]);
  const ras = cupNumAV(G('rasgas', golpes.filter((t, i) => ac[i]).map(t => r2(t + .02))));
  const ll = o('llama', { a: K.llama, azul: r2(K.llama + .15), amarilla: r2(K.llama + 2.15), blanca: r2(K.llama + 4.15), barriles: r2(K.llama + 5.5) });
  const mo = o('moja', { sale: r2(K.moja + .15), vuelve: r2(K.moja + 2.5) }), dep = o('deposito', { cruje: r2(K.deposito + .15), revienta: r2(K.deposito + 1.6) }), si = o('sifon', { recoge: r2(K.sifon + .35) });
  const fa = G('farol', [r2(K.farol + .1), r2(K.farol + 1.7)]), sil = G('silencio', [K.silencio, K.explosion]);
  const T = { q, cp, g0, golpes, g3, K: Kk, ac, cr, crI, lev, pct, ras, llama: ll, moja: mo, deposito: dep, sifon: si,
    pelea: K.pelea, pisa: +G('pisa', nG(26, 3)), farol: Array.isArray(fa) && fa.length > 1 ? [+fa[0], +fa[1]] : [r2(K.farol + .1), r2(K.farol + 1.7)], abre: +G('abre', r2(K.abre + .3)),
    salta: +G('salta', r2(K.salta + .25)), salta3: +G('salta3', r2(K.salta + .37)), cuec3: +G('cuec3', r2(K.cuec3 + .05)), puerta: +G('puerta', r2(K.puerta + .1)),
    tira: +G('tira', K.tira), plaf: +G('plaf', r2(K.tira + 1.6)), consola: +G('consola', r2(K.consola + .1)), cierra: +G('cierra', r2(K.cierra + .55)),
    silencio: Array.isArray(sil) && sil.length > 1 ? [+sil[0], +sil[1]] : [K.silencio, K.explosion], explosion: +G('explosion', K.explosion) };
  /* la entrada (antes de la pelea) y lo que se deriva */
  const D = K.dentro; Object.assign(T, { e0: D - .3, e1: D + 2.0, deja: [D + 2.5, D + 3.0], bang: D + 3.15, f0: K.pelea - .25 });
  T.cr6 = cr[cr.length - 1]; T.libre = ll.a + .9; T.c3turn = ll.a + .1;
  T.saltoR = [T.salta - .15, T.salta + .45]; T.saltoC = [T.salta3 - .15, T.salta3 + .45];
  T.agarra = K.alagua + .45; T.lanza = Math.min(T.plaf - .45, K.tira + 1.1);
  T.pilotoSale = ll.a - .75; T.pilotoVuelve = [T.cierra - .62, T.cierra - .06];
  T.revienta = +dep.revienta; T.sobreTabla = T.revienta + .62; T.alBorde = T.revienta + 1.4; T.cae = K.caen;
  return CUP_T_AV = T; }
const cupPctAV = (t, T) => { let v = 88; for (const [a, p] of T.pct) { if (a <= t) v = p; else break; } return v; };

/* =========================== LA PELEA: EL PLAN =========================== */
/* los ocho golpes de C3 (golpesK): 0 canto o puño · 1 voladora · 2 giro · 3 aletazo doble · 4 cabezazo · 5 barrido · 6 fedora bumerán · 7 agarra y rasga */
const CUP_K_AV = { tipo: ['puno', 'voladora', 'giro', 'canto', 'puno', 'patada', 'canto', 'puno'], ono: [null, null, null, '¡FLAP-FLAP!', '¡TOC!', '¡ZAS!', '¡TOC!', '¡RAS!'] };
let CUP_P_AV = null;
/* → { rb(t), cb(t) (dónde están Ramiro y la Copia 3: la Copia 3 va a saltos, como un vídeo al que le faltan cuadros), L (la lista de peleaDN),
   G (los puntos de cada choque, por dentro), V (en el cristal), fed (la fedora), whiff (los golpes de Ramiro que no llegan) } */
function cupPlanAV(T) { if (CUP_P_AV) return CUP_P_AV; const X = CUP_X_AV, nC = T.cr.length, G = X.ANG.map(a => cupVidrioAV(a, 17)), V = X.ANG.map(a => cupVidrioAV(a, 0, 30)), Sx = X.S;
  const rb = t => { let j = 0; while (j < nC && t >= T.cr[j]) j++; if (j === 0) return Sx[0]; if (j >= nC) return X.SIT; const g = [G[j - 1][0] - 6, G[j - 1][2]], l = T.lev[j - 1] + (X.ANG[j - 1] < -40 ? .9 : .3); if (t < l) return g;
    const u = sm((t - l) / 2.2), s = Sx[Math.min(j, Sx.length - 1)]; return [lerp(g[0], s[0], u), lerp(g[1], s[1], u)]; };
  const cb = t => { const tq = Math.floor((t - .1) * 7) / 7, r = rb(tq); return [r[0] + X.OFF[0], r[1] + X.OFF[1]]; };
  const L = [], whiff = [];
  T.golpes.forEach((t, i) => { const k = T.K[i] ?? 0, tipo = k === 0 ? (i % 2 ? 'canto' : 'puno') : CUP_K_AV.tipo[k], ono = CUP_K_AV.ono[k], t3 = T.g3[i];
    if (T.ac[i]) { L.push({ t, kt: k, quien: 'ramiro', a: 'c3', tipo, cae: false, empuje: 42, ono: '¡RAS!', onoCol: '#f4f4ee' }); return; }
    L.push({ t, kt: k, quien: 'ramiro', a: null, dir: -1, tipo, max: 0, ono: '' }); whiff.push(t);
    L.push({ t: t3, kt: k, quien: 'c3', a: 'ramiro', tipo, cae: false, empuje: T.crI.includes(i) ? 6 : 30, ...(ono ? { ono } : {}), k: 1.15 }); });
  /* LA FEDORA: la primera vez que Ramiro la lanza, la Copia 3 la caza y SE LA PONE; la segunda se la devuelve a la cabeza (¡TOC!) y se le queda
     puesta, torcida; las demás se la devuelve al vuelo. [sale (de quién), llega, vuelve (a la cabeza de Ramiro), puesta] */
  const k6 = T.golpes.map((t, i) => i).filter(i => T.K[i] === 6 && !T.crI.includes(i)), fed = [];
  k6.forEach((i, n) => { const t = T.golpes[i], t3 = T.g3[i];
    if (n === 0) fed.push({ de: 'r', a0: t - .62, a1: t - .36, queda: true, hasta: k6[1] != null ? T.g3[k6[1]] - .32 : 1e9 });
    else if (n === 1) fed.push({ de: 'c', a0: t3 - .32, a1: t3, cae: t3 + .3 });
    else { fed.push({ de: 'r', a0: t - .62, a1: t - .36 }); fed.push({ de: 'c', a0: t - .3, a1: t3, cae: t3 + .3 }); } });
  return CUP_P_AV = { rb, cb, L, G, V, fed, whiff }; }
/* ¿lleva Ramiro su fedora en t? */
function cupSombreroAV(t, PL) { const F = PL.fed; for (let i = 0; i < F.length; i++) { const f = F[i]; if (f.de !== 'r') continue; const v = F.slice(i + 1).find(g => g.de === 'c'), fin = v ? v.cae : 1e9; if (t >= f.a0 && t < fin) return 0; } return 1; }
/* la pose de cada golpe nuevo, encima del estado de peleaDN (aletazo doble, cabezazo, barrido, fedora, agarra y rasga) */
function cupPoseKAV(S, k, t, t0) { const a = S.fase === 'ant';
  if (k === 3) S.p = a ? 'flap2' : Math.floor((t - t0 + .2) * 16) % 2 ? 'flap' : 'flap2';
  else if (k === 4) { S.p = a ? 'stand' : 'bowDeep'; if (!a) S.rot = (S.rot || 0) + (S.dir || 1) * .12; }
  else if (k === 5) { S.p = 'crouch'; S.rot = (S.rot || 0) - (S.dir || 1) * .18; S.y -= 6; }
  else if (k === 6) S.p = a ? 'tie' : 'reach';
  else if (k === 7) S.p = a ? 'reach' : 'chopDn'; }
/* EL CHOQUE: desde el golpe de ella, Ramiro vuela de espaldas contra el cristal, se aplasta, resbala y se queda sentado hasta que se levanta.
   Si ella le pega otra vez contra el cristal, se aplasta otra vez; si él le acierta desde el suelo, patada tumbado. → estado o null */
function cupChoqueAV(t, T, PL) { const nC = T.cr.length;
  for (let j = 0; j < nC; j++) { const i = T.crI[j], c = T.cr[j], t3 = i >= 0 ? T.g3[i] : c - .53, ult = j === nC - 1, lv = ult ? 1e9 : T.lev[j]; if (t < t3 || t >= (ult ? c + .55 : lv + .38)) continue;
    const g = PL.G[j], a = PL.rb(t3 - .02), base = { flip: true, choque: j, cansado: .7 };
    if (t < c) { const u = seg(t, t3, c), e = 1 - (1 - u) * (1 - u); return { ...base, x: lerp(a[0], g[0], e), y: Math.sin(u * PI) * 38 + u * 24, z: lerp(a[1], g[2], e), p: 'tuck', eye: 'w', rot: -TAU * .85 * u }; }
    const e = t - c; let re = null; for (let m = 0; m < T.golpes.length; m++) { const tm = T.g3[m]; if (!T.ac[m] && !T.crI.includes(m) && tm > c + .05 && tm < lv && t >= tm && t < tm + .14) re = tm; }
    if (e < .14 || re != null) return { ...base, x: g[0], y: re != null ? 20 : 24, z: g[2], p: 'block', eye: 's', sx: .66, sy: 1.1, rot: .1, tiembla: 1 };
    if (e < .55) { const u = seg(e, .14, .55); return { ...base, x: g[0] - 4 * u, y: 24 * (1 - u * u), z: g[2], p: u < .5 ? 'tuck' : 'sit', eye: 's', rot: .15 * (1 - u) }; }
    for (let m = 0; m < T.golpes.length; m++) { const tm = T.golpes[m]; if (T.ac[m] && tm > c + .4 && tm < lv && t >= tm - .22 && t < tm + .25) return { ...base, x: g[0] - 4, y: 4, z: g[2], p: t < tm ? 'tuck' : 'kick', eye: 'f', rot: t < tm ? .3 : -.55 }; }
    if (t < lv) { const u = (t - c) * 1.7; return { ...base, x: g[0] - 4, y: 0, z: g[2], p: 'sit', eye: (u % 1) < .5 ? 's' : 'o', cansado: .95, estrellas: t - c < 1.3 }; }
    return { ...base, x: g[0] - 4, y: 0, z: g[2], p: 'crouch', eye: 'f', cansado: .9 }; }
  return null; }

/* =========================== QUIÉN ESTÁ DÓNDE =========================== */
/* RAMIRO en t → { x, y, z, p, eye, flip, rot, hat, cansado, sx, sy, tiembla, moj (empapado: ramiroMojadoAV), cv (con ramiroCV y el farol),
   farol ('mano' | 'espalda' | 'pecho' | null), piloto (las opciones del farol), vapor, sacude, beak } o null */
function cupRamAV(t, T, PL, PEL) { const X = CUP_X_AV, K = AVCUP, nC = T.cr.length, cr6 = T.cr6, R = (x, z, p, o = {}) => ({ x, y: 0, z, p, eye: 'f', flip: true, hat: 1, ...o });
  if (t < T.e0) return null;
  /* 1 · ENTRA con el farol: cruza la cúpula, mira el escáner, deja el farol en el suelo; el portazo; se vuelve y se pone en guardia */
  if (t < T.f0) { const A = X.ENTRA[0], B = X.ENTRA[1];
    if (t < T.e1) { const u = seg(t, T.e0, T.e1); return R(lerp(A[0], B[0], u), lerp(A[1], B[1], u), 'stand', { cv: true, anda: true, flip: false, eye: 'o' }); }
    if (t < T.deja[0]) return R(B[0], B[1], 'stand', { cv: true, flip: false, eye: 'o' });
    if (t < T.deja[1]) return R(B[0] + 12 * seg(t, T.deja[0], T.deja[0] + .2), B[1], t < T.deja[1] - .15 ? 'crouch' : 'stand', { flip: false, eye: 'o' });
    if (t < T.bang + .2) return R(B[0] + 12, B[1], 'stand', { flip: false, eye: 'o' });
    const S0 = X.S[0], u = sm(seg(t, T.bang + .55, T.bang + 1.3)); return R(lerp(B[0] + 12, S0[0], u), lerp(B[1], S0[1], u), u > 0 && u < 1 ? cupPasoAV(t) : t > T.bang + .4 ? 'guard' : 'stand', { eye: t < T.bang + .5 ? 'w' : 'f' }); }
  /* 2 · LA PELEA */
  if (t < cr6 + .55) { const C = cupChoqueAV(t, T, PL), can = clamp(.15 + .65 * seg(t, T.pelea, T.pisa) + .05 * T.cr.filter(c => c < t).length, 0, .95), hat = cupSombreroAV(t, PL);
    if (C) return { y: 0, hat, ...C, cansado: Math.max(can, C.cansado || 0) };
    if (PEL && PEL.de.ramiro) { const S = PEL.de.ramiro, g = PEL.golpes.find(q => q.quien === 'ramiro' && q.t === S.golpeT); if (g && g.kt != null && /ant|golpe|pega/.test(S.fase)) cupPoseKAV(S, g.kt, t, g.t);
      for (const f of PL.fed) if (f.de === 'r' && t >= f.a0 - .1 && t < f.a1 - .05) S.p = 'reach';
      const b0 = PL.rb(t - .06), b1 = PL.rb(t + .06), anda = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]) > 3 && S.fase === 'quieto';
      return { x: S.x, y: S.y, z: S.z, p: anda ? cupPasoAV(t, 12) : S.p, eye: S.eye, flip: (S.dir ?? -1) < 0, rot: S.rot || 0, sx: S.sx, sy: S.sy, tiembla: S.tiembla, hat, cansado: can }; }
    const b = PL.rb(t); return R(b[0], b[1], 'guard', { cansado: can, hat }); }
  /* 3 · PISADO contra el cristal, junto al hueco (resbala hasta el sitio) */
  const Si = X.SIT, g6 = PL.G[nC - 1], fl = K.llama;
  if (t < T.libre) { const u = sm(seg(t, cr6 + .55, cr6 + .9)), x = lerp(g6[0] - 4, Si[0], u), z = lerp(g6[2], Si[1], u);
    let eye = t < T.pisa + 1.2 ? 's' : 'o', flip = true, p = 'sit';
    if (t > K.enciendo + 1.3 && t < K.enciendo + 2.3) { flip = false; eye = 'o'; }   /* mira la lluvia, por el cristal roto… */
    if (t >= K.enciendo + 2.3 && t < K.hoysi - .3) { flip = true; eye = 'f'; }   /* …y luego la tinta, al otro lado */
    if (t > K.hoysi - .5) eye = 'f';
    if (t > K.enciendo - .2 && t < K.enciendo + 1.3) { flip = false; eye = 'o'; }
    if (t > K.hoysi - .3) flip = false;
    if (t > T.abre - .35 && t < T.abre + .55) p = 'seiza';
    if (t > T.pisa - .2 && t < T.pisa + .4) eye = 'w';
    return R(x, z, p, { eye, flip, cansado: .9, rot: -.08 }); }
  /* 4 · SE SUELTA: patada al pie que lo pisa, rueda, se levanta, coge el farol vacío */
  if (t < K.moja) { const a = T.libre, Fp = X.ROLL_FIN;
    if (t < a + .2) return R(Si[0], Si[1], 'tuck', { eye: 'f', rot: .3 });
    if (t < a + .42) return R(Si[0], Si[1], 'kick', { eye: 'f', rot: -.5, y: 4 });
    if (t < a + .85) { const u = seg(t, a + .42, a + .85); return R(lerp(Si[0], 504, u), lerp(Si[1], 896, u), 'tuck', { rot: TAU * u, y: Math.sin(u * PI) * 10 }); }
    if (t < a + 1.15) return R(504, 896, 'crouch');
    if (t < a + 1.7) return R(504, 896, 'guard', { flip: true });
    if (t < a + 2.15) { const u = sm(seg(t, a + 1.7, a + 2.0)); return R(lerp(504, Fp[0] + 16, u), lerp(896, Fp[1] + 6, u), t < a + 2.0 ? cupPasoAV(t) : 'reach', { flip: true }); }
    const u = sm(seg(t, a + 2.6, a + 3.2)); return R(lerp(Fp[0] + 16, 505, u), lerp(Fp[1] + 6, 930, u), u > 0 && u < 1 ? cupPasoAV(t) : 'guard', { farol: 'espalda', flip: !(u > 0 && u < 1) }); }
  /* 5 · A LA LLUVIA por el cristal roto, y vuelve EMPAPADO */
  const mo = T.moja; if (t < K.mojado - .02) { const H = X.HOLE_OUT, Fu = X.FUERA, I = X.HOLE_IN;
    if (t < mo.sale - .15) return R(505, 930, 'guard', { farol: 'espalda', flip: false });
    if (t < mo.sale + .35) { const u = seg(t, mo.sale - .15, mo.sale + .35); return R(lerp(505, H[0], u), lerp(930, H[1], u), u < .2 ? 'crouch' : 'tuck', { y: Math.sin(u * PI) * 34, flip: false, farol: 'espalda', rot: -.3 * Math.sin(u * PI) }); }
    if (t < mo.sale + .7) { const u = seg(t, mo.sale + .35, mo.sale + .7); return R(lerp(H[0], Fu[0], u), lerp(H[1], Fu[1], u), cupPasoAV(t), { flip: false, farol: 'espalda' }); }
    const moj = t > mo.sale + .95, sac = seg(t, mo.sale + 1.35, mo.sale + 1.95);
    if (t < mo.vuelve - .45) return R(Fu[0], Fu[1], moj ? (sac > 0 && sac < 1 ? 'flap2' : 'flap') : 'flap', { flip: false, farol: 'espalda', moj, sacude: sac, eye: moj ? 's' : 'f', wet: !moj });
    if (t < mo.vuelve + .2) { const u = seg(t, mo.vuelve - .45, mo.vuelve + .2); return R(lerp(Fu[0], I[0], u), lerp(Fu[1], I[1], u), u < .3 ? 'crouch' : 'tuck', { y: Math.sin(u * PI) * 30, moj: true, farol: 'espalda', flip: true }); }
    const u = sm(seg(t, mo.vuelve + .2, mo.vuelve + .5)); return R(lerp(I[0], X.MOJADO_R[0], u), lerp(I[1], X.MOJADO_R[1], u), 'farol', { moj: true, farol: 'mano', anda: u > 0 && u < 1, vapor: .5 }); }
  /* 6 · «Un pato mojado no se quema» y SE METE DE UN SALTO EN EL FUEGO */
  const M = X.MOJADO_R, F = X.FUEGO_R, [s0, s1] = T.saltoR;
  if (t < s0 - .3) return R(M[0], M[1], 'farol', { moj: true, farol: 'mano', vapor: .75 });
  if (t < s0) return R(M[0], M[1], 'crouch', { moj: true, farol: 'espalda', vapor: .75 });
  if (t < s1) { const u = seg(t, s0, s1); return R(lerp(M[0], F[0], u), lerp(M[1], F[1], u), u < .7 ? 'kick' : 'tuck', { y: Math.sin(u * PI) * 58, moj: true, farol: 'espalda', vapor: .6, rot: u < .7 ? 0 : .2 }); }
  /* 7 · EN EL FUEGO, mientras ella arde (baja la guardia; ella la baja con él) */
  const baja = K.arde + 1.1, pu = T.puerta;
  if (t < pu + .35) return R(F[0], F[1], t < s1 + .2 ? 'crouch' : t < baja ? 'guard' : 'stand', { moj: true, farol: 'espalda', vapor: 1, eye: t > baja + .6 ? (((t - baja) % 2.8) < .2 ? 's' : 'o') : 'f' });
  /* 8 · LA COPIA: corre hacia ella; «¡Al agua!»; la coge en volandas; la cruza por el fuego y sale por el cristal roto; la tira al depósito */
  const D = X.RAM_D;
  const va = [[pu + .25, F[0], F[1]], [pu + .5, 430, 900], [pu + .8, 300, 800], [K.contigo - .25, -180, 790], [K.contigo + .3, D[0], D[1]]];
  if (t < K.contigo + .3) { if (t < pu + .25) return R(F[0], F[1], 'stand', { moj: true, farol: 'espalda', vapor: 1, eye: 'w' }); const r = cupRutaAV(t, va); return R(r.x, r.z, cupPasoAV(t, 16), { moj: true, farol: 'espalda', vapor: .8, rot: .12 * (r.dir || 1), flip: r.dir < 0 }); }
  if (t < T.agarra) return R(D[0], D[1], 'stand', { moj: true, farol: 'espalda', vapor: .7, eye: t > K.alagua - .1 ? 'w' : 'o' });
  if (t < K.tira) return R(D[0], D[1], t < T.agarra + .2 ? 'reach' : 'tie', { moj: true, farol: 'espalda', vapor: .7, flip: t < T.agarra + .35 });
  const cut = K.tira + .78, ruta = [[K.tira, D[0], D[1]], [K.tira + .3, -180, 790], [cut - .01, 140, 790], [cut, X.HOLE_IN[0], X.HOLE_IN[1]], [cut + .12, X.HOLE_OUT[0], X.HOLE_OUT[1], 14], [T.lanza - .2, X.LANZA[0], X.LANZA[1]]];
  if (t < T.lanza - .2) { const r = cupRutaAV(t, ruta); return R(r.x, r.z, 'tie', { y: r.y + (Math.floor(t * 14) % 2 ? 2 : 0), moj: true, farol: 'espalda', flip: false, vapor: .4, lleva: 1 }); }
  if (t < T.lanza + .35) return R(X.LANZA[0], X.LANZA[1], t < T.lanza ? 'chopUp' : 'chopDn', { moj: true, farol: 'espalda', flip: false, lleva: t < T.lanza ? 1 : 0 });
  /* 9 · espera al pie del depósito; «Ya.»: levanta el farol abierto; Piloto vuelve; lo cierra y lo aprieta contra el pecho; se agacha */
  const MT = X.MIRA_T, J = X.JUNTO, pv = T.pilotoVuelve;
  if (t < K.consola) { const u = sm(seg(t, T.lanza + .45, T.lanza + 1.3)); return R(lerp(X.LANZA[0], MT[0], u), lerp(X.LANZA[1], MT[1], u), u > 0 && u < 1 ? cupPasoAV(t) : 'stand', { moj: true, farol: 'espalda', flip: false, eye: 'o' }); }
  if (t < T.cierra + .1) return R(MT[0], MT[1], 'farol', { moj: true, farol: 'mano', flip: true, eye: t > K.ya - .2 ? 'f' : 'o', piloto: { salta: t >= pv[1] ? 1 : 0, entra: pv[1], lluvia: 1 } });
  if (t < T.cierra + .4) return R(MT[0], MT[1], 'flap2', { moj: true, farol: 'pecho', flip: true, eye: 's' });
  if (t < K.deposito) { const u = sm(seg(t, T.cierra + .4, T.cierra + .95)); return R(lerp(MT[0], J[0], u), lerp(MT[1], J[1], u), u < 1 ? (u > 0 ? cupPasoAV(t) : 'flap2') : 'crouch', { moj: true, farol: 'pecho', flip: false, eye: t > K.explosion - .1 && t < K.explosion + 2.5 ? 's' : 'o' }); }
  /* 10 · EL DEPÓSITO: se levanta, mira cómo cruje; revienta: la ola lo arrastra, cae encima de la Copia y la lleva como una tabla hasta el borde */
  const Fr = X.FRENTE_T, rv = T.revienta, B = X.BORDE;
  if (t < rv) { const u = sm(seg(t, K.deposito + .5, K.deposito + 1.1)); return R(lerp(J[0], Fr[0], u), lerp(J[1], Fr[1], u), t < K.deposito + .45 ? 'crouch' : u > 0 && u < 1 ? cupPasoAV(t) : 'stand', { moj: true, farol: 'pecho', flip: false, eye: t > T.deposito.cruje ? 'w' : 'o' }); }
  if (t < T.sobreTabla) { const u = seg(t, rv, T.sobreTabla); return R(lerp(Fr[0], 1170, u), lerp(Fr[1], 960, u), 'tuck', { y: 30 + Math.sin(u * PI) * 60, moj: true, farol: 'pecho', flip: false, rot: TAU * 1.2 * u, eye: 'w' }); }
  const tb = cupTablaAV(t, T); return R(tb.x, tb.z, tb.alBorde ? (t > K.caen - .6 ? 'crouch' : 'guard') : 'crouch', { y: tb.y + 3, moj: true, farol: 'mano', flip: false, eye: t > T.alBorde + .6 && t < T.alBorde + 1.6 ? 'w' : 'f', rot: tb.rot * .6 }); }
/* la Copia como tabla, sobre la lámina de agua: de donde la deja la ola al borde del tejado; allí se queda atascada contra el pretil y, al
   final, el agua la vuelca → { x, y, z, rot, alBorde } */
function cupTablaAV(t, T) { const B = CUP_X_AV.BORDE, a = T.sobreTabla - .25, u = sm(seg(t, a, T.alBorde)), al = t >= T.alBorde, vu = seg(t, AVCUP.caen - .5, AVCUP.caen);
  return { x: lerp(1120, B[0], u) + (al ? Math.sin(t * 7) * 2 : 0) + vu * 50, y: 16 + (al ? 26 * sm(seg(t, T.alBorde, T.alBorde + .4)) : 0) + vu * 40, z: B[1], rot: al ? -.22 - .7 * vu + .03 * Math.sin(t * 5) : 0, alBorde: al }; }

/* LA COPIA 3 en t → { x, y, z, p, eye, flip, rot, arde, anda, eco: [x, z] (de dónde viene saltando), sombrero } o null */
function cupC3AV(t, T, PL, PEL) { const X = CUP_X_AV, K = AVCUP, R = (x, z, p, o = {}) => ({ x, y: 0, z, p, eye: 'f', flip: false, ...o });
  if (t < T.bang) return null;
  /* 1 · el portazo: sale de la escalera y cruza la cúpula a saltos hasta él */
  if (t < T.f0) { const P = X.PUERTA, S0 = X.S[0], D = [S0[0] + X.OFF[0], S0[1] + X.OFF[1]], n = Math.min(4, Math.max(0, Math.floor((t - T.bang - .45) / .24) + 1)), f = n / 4, f0 = Math.max(0, n - 1) / 4;
    return R(lerp(P[0], D[0], f), lerp(P[1], D[1], f), n >= 4 ? 'guard' : 'stand', { eco: n > 0 && n < 5 ? [lerp(P[0], D[0], f0), lerp(P[1], D[1], f0), T.bang + .45 + (n - 1) * .24] : null }); }
  const nC = T.cr.length, cr6 = T.cr6;
  /* 2 · LA PELEA (peleaDN, tipo 'ataque'), y su base salta tras él */
  if (t < cr6 + .5) { const S = PEL && PEL.de.c3; if (!S) { const b = PL.cb(t); return R(b[0], b[1], 'guard'); }
    const g = PEL.golpes.find(q => q.quien === 'c3' && q.t === S.golpeT); if (g && g.kt != null && /ant|golpe|pega/.test(S.fase)) cupPoseKAV(S, g.kt, t, g.t);
    for (const f of PL.fed) if (f.de === 'r' && t >= f.a1 - .1 && t < f.a1 + .2) S.p = 'reach';
    const tq = Math.floor((t - .1) * 7) / 7, a = PL.cb(tq - 1 / 7), b = PL.cb(tq), salto = Math.hypot(b[0] - a[0], b[1] - a[1]) > 30;
    return { x: S.x, y: S.y, z: S.z, p: S.p, eye: S.eye, flip: (S.dir ?? 1) < 0, rot: S.rot || 0, sx: S.sx, sy: S.sy, tiembla: S.tiembla, eco: salto ? [a[0], a[1], tq] : null }; }
  /* 3 · LO PISA: dos saltos hasta él; levanta el pie y lo planta en su pecho */
  const Pn = X.PIN;
  if (t < T.c3turn) { const a0 = cr6 + .55, n = t < a0 ? 0 : t < a0 + .3 ? 1 : 2, b0 = PL.cb(cr6 + .45), f = n / 2;
    const x = lerp(b0[0], Pn[0], f), z = lerp(b0[1], Pn[1], f), p = t < T.pisa - .35 ? 'stand' : t < T.pisa ? 'crane' : 'kick';
    return R(x, z, p, { rot: p === 'kick' ? .05 : 0, y: p === 'kick' ? 2 : 0, eco: n > 0 && t < a0 + .75 ? [lerp(b0[0], Pn[0], (n - 1) / 2), lerp(b0[1], Pn[1], (n - 1) / 2), n === 1 ? a0 : a0 + .3] : null }); }
  /* 4 · la llama: mira la luz; la patada la suelta; recula; COPIA A RAMIRO COGIENDO EL FAROL (con las alas vacías) */
  if (t < T.moja.sale + .2) { const a = T.libre;
    if (t < a + .42) return R(Pn[0], Pn[1], 'stand', { flip: true, eye: 'o' });
    if (t < a + .8) { const u = seg(t, a + .42, a + .8); return R(Pn[0] - 40 * sm(u), Pn[1], 'block', { flip: false, tiembla: 1 - u, eye: 'w' }); }
    const cog = t > a + 2.0 + .22 && t < a + 2.0 + .6; return R(Pn[0] - 40, Pn[1], cog ? 'reach' : 'guard', { flip: false }); }
  /* 5 · Ramiro sale a la lluvia: ella va detrás hasta el hueco… y se para a un dedo del agua; luego vuelve a saltos al otro lado del fuego */
  const mo = T.moja, Ch = X.C3_HOLE, E = X.ESPERA_C;
  if (t < mo.vuelve - .5) { const n = t < mo.sale + .45 ? 0 : t < mo.sale + .65 ? 1 : 2, f = n / 2, A = [Pn[0] - 40, Pn[1]]; return R(lerp(A[0], Ch[0], f), lerp(A[1], Ch[1], f), t > mo.sale + 1.2 && t < mo.sale + 1.5 ? 'reach' : 'stand', { eye: t > mo.sale + 1.5 ? 'f' : 'o', eco: n === 1 || (n === 2 && t < mo.sale + .9) ? [lerp(A[0], Ch[0], (n - 1) / 2), lerp(A[1], Ch[1], (n - 1) / 2), mo.sale + .25 + n * .2] : null }); }
  if (t < T.saltoC[0] - .3) { const n = Math.min(3, Math.max(0, Math.floor((t - (mo.vuelve - .5)) / .18) + 1)), f = n / 3; return R(lerp(Ch[0], E[0], f), lerp(Ch[1], E[1], f), n >= 3 ? 'guard' : 'stand', { eco: n > 0 && n < 4 && t < mo.vuelve + .3 ? [lerp(Ch[0], E[0], (n - 1) / 3), lerp(Ch[1], E[1], (n - 1) / 3), mo.vuelve - .5 + (n - 1) * .18] : null }); }
  /* 6 · EL MISMO SALTO, LA MISMA PATADA… EN SECO; y arde de dentro afuera, copiándole hasta el final */
  const [s0, s1] = T.saltoC, F = X.FUEGO_C;
  if (t < s0) return R(E[0], E[1], 'crouch');
  if (t < s1) { const u = seg(t, s0, s1); return R(lerp(E[0], F[0], u), lerp(E[1], F[1], u), u < .7 ? 'kick' : 'tuck', { y: Math.sin(u * PI) * 58, rot: u < .7 ? 0 : -.2 }); }
  const arde = cupArdeAV(t, T); if (arde >= 1) return null;
  const baja = K.arde + 1.1 + .25; return R(F[0], F[1], t < s1 + .2 ? 'crouch' : t < baja ? 'guard' : 'stand', { arde, eye: 'f', tiembla: arde > .5 ? .2 : 0 }); }
const cupArdeAV = (t, T) => { const K = AVCUP; if (t < T.saltoC[1]) return 0; return clamp(.05 * seg(t, T.saltoC[1] + .5, K.arde) + .75 * sm(seg(t, K.arde, T.cuec3)) + .2 * seg(t, T.cuec3, T.cuec3 + .7)); };

/* LA COPIA (plastificada) en t → { x, y, z, flip, calor, anda, modo: 'pie' | 'lleva' | 'vuela' | 'agua' | 'tabla', rot, peonza } o null */
function cupCopiaAV(t, T, Rm) { const X = CUP_X_AV, K = AVCUP; if (t < T.puerta - .05) return null;
  const P = X.PUERTA, D = X.COPIA_D, calor = clamp(.12 + .62 * seg(t, T.puerta + .3, K.alagua + .3));
  if (t < T.agarra + .15) { const u = seg(t, T.puerta + .3, K.contigo - .1); return { x: lerp(P[0], D[0], u), y: 0, z: lerp(P[1], D[1], u), flip: false, calor, anda: u > 0 && u < 1, modo: 'pie' }; }
  if (t < T.lanza && Rm) return { x: Rm.x + 3, y: (Rm.y || 0) + 58, z: Rm.z - .5, flip: false, calor: calor * (1 - seg(t, K.tira + .8, T.lanza)), rot: PI / 2, modo: 'lleva' };
  const Tq = X.TANQUE; if (t < T.plaf) { const u = seg(t, T.lanza, T.plaf), A = [X.LANZA[0] + 3, 104, X.LANZA[1]]; return { x: lerp(A[0], Tq[0], u), y: lerp(A[1], Tq[1] + 10, u) + Math.sin(u * PI) * 230, z: lerp(A[2], Tq[2] - 10, u), flip: false, calor: 0, peonza: u * 2.4, rot: PI / 2 + u * .4, modo: 'vuela' }; }
  if (t < T.revienta + .1) return { x: Tq[0], y: Tq[1], z: Tq[2], modo: 'agua' };
  if (t < T.sobreTabla - .25) { const u = seg(t, T.revienta + .1, T.sobreTabla - .25); return { x: lerp(Tq[0], 1120, u), y: lerp(200, 16, u) + Math.sin(u * PI) * 50, z: lerp(Tq[2] - 60, X.BORDE[1], u), flip: false, rot: PI / 2 + u * TAU, modo: 'vuela' }; }
  const tb = cupTablaAV(t, T); return { x: tb.x, y: tb.y, z: tb.z, flip: false, rot: PI / 2 + tb.rot, modo: 'tabla' }; }

/* EL FAROL EN EL SUELO (cuando no lo lleva Ramiro) → { x, y, z, rot, salta (1: Piloto dentro), puerta (0…1: la puertecita abierta), miedo } o null */
function cupFarolAV(t, T) { const X = CUP_X_AV; if (t < T.deja[1] - .15 || t >= T.libre + 2.0) return null; const [a, b] = T.farol, F0 = X.FAROL0, F1 = X.ROLL_FIN;
  const miedo = T.cr.some(c => t > c - .6 && t < c + 1.2) || (t > T.pisa - .3 && t < a);
  if (t < a) { const tam = t > a - .45 ? Math.sin((t - (a - .45)) * 30) * .14 * seg(t, a - .45, a) : 0; return { x: F0[0], y: 0, z: F0[1], rot: tam, salta: 1, miedo, puerta: 0 }; }
  if (t < b) { const u = seg(t, a, b), e = 1 - (1 - u) * (1 - u), tip = sm(seg(u, 0, .12)), up = sm(seg(u, .78, 1)), cx = lerp(F0[0], F1[0], e) + Math.sin(e * PI) * 40, cz = lerp(F0[1], F1[1], e) - Math.sin(e * PI) * 30;
    const rot = (PI / 2) * tip * (1 - up) + (up > 0 && up < 1 ? Math.sin(up * PI * 2) * .25 * (1 - up) : 0) + Math.sin(u * 40) * .06 * (1 - up); return { x: cx, y: 7 * tip * (1 - up), z: cz, rot, salta: 1, puerta: 0, rueda: u }; }
  const pa = clamp((t - T.abre) / .25), sale = t >= T.pilotoSale; return { x: F1[0], y: 0, z: F1[1], rot: 0, salta: sale ? 0 : 1, puerta: pa, miedo: false }; }
/* Piloto suelto: salta a la tinta; corre con el frente del fuego; en lo alto de la llama; el cometa de vuelta → { x, y, z, h (cm), modo } o null */
function cupPilotoAV(t, T, lla) { const X = CUP_X_AV, K = AVCUP, a = T.pilotoSale, b = K.llama, F1 = X.ROLL_FIN, I = X.INICIO, Tp = X.TOP_P, [v0, v1] = T.pilotoVuelve;
  if (t < a || t >= v1) return null;
  if (t < b) { const u = seg(t, a, b); return { x: lerp(F1[0], I[0], u), y: 9 + Math.sin(u * PI) * 70, z: lerp(F1[1], I[1], u), h: 13, modo: 'salta', u }; }
  if (t < b + 1.6) { const d = lla * cupRedAV().Dmax, R0 = [[344, 980], [340, 1090]], s = clamp(d / 110), u = seg(t, b + 1.1, b + 1.6);
    return { x: lerp(R0[0][0], R0[1][0], s), y: lerp(2, Tp[1], u * u), z: lerp(R0[0][1], R0[1][1], s), h: 14 + 10 * u, modo: 'corre' }; }
  if (t < v0) return { x: Tp[0], y: Tp[1] + Math.sin(t * 2.3) * 3, z: Tp[2], h: 22, modo: 'cima' };
  const u = seg(t, v0, v1), D = [X.MIRA_T[0] - 18, 52, X.MIRA_T[1] - 2]; return { x: lerp(Tp[0], D[0], u), y: lerp(Tp[1], D[1], u) + Math.sin(u * PI) * 140, z: lerp(Tp[2], D[2], u), h: 22 - 8 * u, modo: 'cometa', u }; }
/* cuánto lleva corrido el fuego (0…1, para cupulaAV o.llama) */
const cupLlamaAV = (t, T) => t < AVCUP.llama ? 0 : clamp((t - AVCUP.llama) / Math.max(1, T.llama.barriles - AVCUP.llama)) * .985 + .015 * seg(t, T.llama.barriles, T.consola);

/* =========================== LA RED DE TINTA DESDE DONDE CAE Piloto =========================== */
/* las mismas líneas de K3 (KT_CUP_AV.LIN), partidas en tramos y medidas por la red (Dijkstra) desde el nodo más cercano a CUP_X_AV.INICIO, con el
   formato de su caché (KIT3_AV.cupL: { L: [{ pts, ds }], Dmax, bar }); solo se presta durante la llamada a cupulaAV */
let CUP_RED_AV = null;
function cupRedAV() { if (CUP_RED_AV) return CUP_RED_AV; const KC = typeof KT_CUP_AV !== 'undefined' ? KT_CUP_AV : null; if (!KC || !Array.isArray(KC.LIN)) return CUP_RED_AV = { L: [], Dmax: 1100, bar: [], ok: false };
  const key = p => p[0] + ',' + p[1], N = new Map(), E = new Map(), add = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); for (const [p, q] of [[a, b], [b, a]]) { if (!E.has(key(p))) E.set(key(p), []); E.get(key(p)).push([key(q), d]); } };
  for (const pts of KC.LIN) { pts.forEach(p => N.set(key(p), p)); for (let i = 1; i < pts.length; i++) add(pts[i - 1], pts[i]); }
  let s = null, bd = 1e9; for (const [k, p] of N) { const d = Math.hypot(p[0] - CUP_X_AV.INICIO[0], p[1] - CUP_X_AV.INICIO[1]); if (d < bd) { bd = d; s = k; } }
  const D = new Map([[s, 0]]), Q = [s], seen = new Set(); while (Q.length) { Q.sort((a, b) => D.get(a) - D.get(b)); const u = Q.shift(); if (seen.has(u)) continue; seen.add(u); for (const [v, w] of E.get(u) || []) { const nd = D.get(u) + w; if (!D.has(v) || nd < D.get(v)) { D.set(v, nd); Q.push(v); } } }
  const L = []; for (const pts of KC.LIN) for (let i = 1; i < pts.length; i++) { let a = pts[i - 1], b = pts[i]; let da = D.get(key(a)) ?? 1e4, db = D.get(key(b)) ?? 1e4; if (da > db) { [a, b] = [b, a]; [da, db] = [db, da]; } L.push({ pts: [a, b], ds: [da, db] }); }
  const Dmax = Math.max(...[...D.values()]), bar = (KC.BAR || []).map(b => { let best = 1e9; for (const [k, p] of N) { const dd = Math.hypot(p[0] - b[0], p[1] - b[1]); if (dd < 60) best = Math.min(best, (D.get(k) ?? 1e4) + dd); } return best < 1e9 ? best : Dmax; });
  return CUP_RED_AV = { L, Dmax, bar, ok: true, inicio: N.get(s) }; }
/* la cúpula de K3, con la red prestada (y o.inicio, si K3 ya lo admite), o el respaldo */
function cupRedCorteAV(R, m) { const zc = CAM.z + m, L = []; for (const l of R.L) { const [a, b] = l.pts, [da, db] = l.ds; if (a[1] < zc && b[1] < zc) continue;
    if (a[1] >= zc && b[1] >= zc) { L.push(l); continue; } const f = (zc - a[1]) / (b[1] - a[1]), c = [lerp(a[0], b[0], f), zc], dc = lerp(da, db, f); L.push(a[1] < zc ? { pts: [c, b], ds: [dc, db] } : { pts: [a, c], ds: [da, dc] }); }
  return { L, Dmax: R.Dmax, bar: R.bar }; }
function cupTintaFinaAV(put_) { const cap = 11 * FOC * CAM.zoom / 150; if (PS(800) * 11 <= cap) return;
  put_(1461.5, () => { const st = CanvasRenderingContext2D.prototype.stroke; ctx.stroke = function (...a) { if (this.lineWidth > cap) this.lineWidth = cap; return st.apply(this, a); }; });
  put_(1460.5, () => { if (Object.prototype.hasOwnProperty.call(ctx, 'stroke')) delete ctx.stroke; }); }
function cupDecoAV(t, o, margen = 25) { if (typeof cupulaAV !== 'function') return cupRespaldoAV(t, o); const it = o.items; o = { ...o, items: (put_, tt) => { cupTintaFinaAV(put_); if (it) it(put_, tt); } };
  const R = cupRedAV(), nativo = /o\.inicio/.test(String(cupulaAV)), presta = R.ok && typeof KIT3_AV !== 'undefined' && typeof ktCupRedAV === 'function', viejo = presta ? KIT3_AV.cupL : null;
  if (presta) { const K0 = ktCupRedAV(); if (!K0 || !Array.isArray(K0.L) || !Array.isArray(K0.bar) || K0.bar.length !== R.bar.length) return cupulaAV(t, o); KIT3_AV.cupL = cupRedCorteAV(R, margen); }
  try { return cupulaAV(t, nativo ? { ...o, inicio: CUP_X_AV.INICIO } : o); } finally { if (presta) KIT3_AV.cupL = viejo; if (Object.prototype.hasOwnProperty.call(ctx, 'stroke')) delete ctx.stroke; } }
/* menos luz de fuego en la capa de luces (los planos cortos junto a las llamas se quemaban): se le resta una fracción antes de componerla */
function cupLuzMenosAV(k) { if (k <= .01 || typeof lca === 'undefined' || !lca) return; lca.save(); lca.setTransform(1, 0, 0, 1, 0, 0); lca.globalCompositeOperation = 'destination-out'; lca.globalAlpha = clamp(k); lca.fillStyle = '#000'; lca.fillRect(0, 0, LCA.width, LCA.height); lca.restore(); }
/* EL RESPALDO (si K3 no está): el suelo de grava, una cúpula de líneas, el escáner de «Desde Rejilla», la lluvia */
function cupRespaldoAV(t, o) { lightsBegin(); T0(); if (typeof DRX !== 'undefined' && !DRX.tjFloor && typeof tejadoPaint === 'function') tejadoPaint();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(8,10,16)'); g.addColorStop(1, 'rgb(40,46,62)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  if (typeof DRX !== 'undefined' && DRX.tjFloor) hplane(DRX.tjFloor, -1500, 1500, -900, 1700, 0);
  const lla = clamp(o.llama ?? 0), est = o.estalla != null && t >= o.estalla, ll = o.lluvia ?? 1;
  if (!est) put(900 + 560, () => { ctx.strokeStyle = 'rgba(170,220,240,.35)'; ctx.lineWidth = Math.max(1 / U, 2 * PS(900)); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.beginPath(); for (let j = 0; j <= 8; j++) { const el = j / 8 * PI / 2, p = PJ(Math.cos(el) * 560 * Math.cos(a), -470 * Math.sin(el), 900 + Math.cos(el) * 560 * Math.sin(a)); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); } });
  if (lla > 0 && !est) put(900, () => { const c = PJ(0, -60, 900); LGT(c[0], c[1], 600 * PS(900), '255,170,80', .5 * lla); });
  if (o.items) o.items(put, t); flush(); ssVeil('70,80,110', .45); if (o.fx) o.fx(t); lightsComp(0); lightsComp(1);
  if (ll > .02 && typeof lluviaTN === 'function') lluviaTN(t, ll, { viento: .18, a: .7 });
  return { centro: [0, 0, 900], dentro: false, sacude: est ? 22 * Math.exp(-(t - o.estalla) * 2.6) : 0 }; }

/* =========================== LOS ACTORES EN LA CÚPULA =========================== */
/* RAMIRO, con lo que toque: seco (ramDueloTN), con el farol en la mano al entrar (ramiroCV), empapado (ramiroMojadoAV) */
function cupDibRamAV(put_, t, r) { if (!r || r.z - CAM.z < 15) return; const dir = r.flip ? -1 : 1, k = r.k ?? 1;
  if (r.moj && typeof ramiroMojadoAV === 'function') { const conF = r.farol === 'mano' || r.farol === 'espalda', p = r.farol === 'mano' ? (r.anda ? 'farol1' : 'farol') : r.p === 'farol' ? 'stand' : r.p;
    ramiroMojadoAV(put_, t, r.x, r.z, { y: r.y, p, flip: r.flip, eye: r.eye, hat: r.hat ?? 1, rot: r.rot, farol: conF, piloto: { salta: 0, ...(r.piloto || {}) }, vapor: r.vapor ?? 0, sacude: r.sacude ?? 0, lluvia: r.lluviaF ?? 0, charco: r.y > 2 ? 0 : .6, k });
    if (r.farol === 'pecho') cupFarolPechoAV(put_, t, r); return; }
  if (r.cv && typeof ramiroCV === 'function') { ramiroCV(put_, t, r.x, r.z, { farol: true, anda: !!r.anda, flip: r.flip, piloto: { ojos: true, luz: .7 }, f: { spy: true } }); return; }
  const o = { p: r.p === 'farol' ? 'stand' : r.p, eye: r.eye, flip: r.flip, rot: r.rot, hat: r.hat ?? 1, cansado: r.cansado ?? 0, wet: !!(r.wet || r.moj), sx: r.sx, sy: r.sy, tiembla: r.tiembla };
  if (typeof ramDueloTN === 'function') ramDueloTN(put_, t, r.x, r.y, r.z, o); else put_(r.z - .3, () => pxDraw('ramiro', { spy: true }, r.x, r.y, r.z, { flip: r.flip }));
  if (r.farol === 'espalda') put_(r.z - .25 + .02, () => { if (typeof pilotoFarolAV === 'function') pilotoFarolAV(t, r.x - dir * 22, r.y + 31, r.z - .2, { cuelga: true, rot: .1 * dir * Math.sin(t * 3), salta: 0 }); });
  if (r.farol === 'pecho') cupFarolPechoAV(put_, t, r);
  if (r.estrellas) put_(r.z - .6, () => { const c = toPx(PJ(r.x, -(r.y + 44), r.z)), u = PS(r.z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 3; i++) { const a = t * 6 + i * TAU / 3; ctx.fillStyle = 'rgba(255,240,170,.9)'; const px = c[0] + Math.cos(a) * 9 * u, py = c[1] + Math.sin(a) * 3 * u, s = Math.max(2, 1.6 * u); ctx.fillRect(px - s / 2, py - s * 1.5, s, s * 3); ctx.fillRect(px - s * 1.5, py - s / 2, s * 3, s); } ctx.restore(); T0(); }); }
/* el farol apretado contra el pecho (Piloto dentro, la luz azul en su cara) */
function cupFarolPechoAV(put_, t, r) { const dir = r.flip ? -1 : 1; put_(r.z - .45, () => { if (typeof pilotoFarolAV === 'function') pilotoFarolAV(t, r.x + dir * 7, r.y + 9, r.z - .4, { salta: 1, k: .9, rot: -.12 * dir, lluvia: r.lluviaF ?? 0 }); }); }
/* LA COPIA 3: copia3AV + su eco de tóner al saltar + lo que se le ha rasgado + la fedora de Ramiro, si se la ha quedado */
function cupDibC3AV(put_, t, c, T, PL, luz) { if (!c || c.z - CAM.z < 15) return; const dir = c.flip ? -1 : 1;
  if (c.eco && t - c.eco[2] < .2) { const a = 1 - (t - c.eco[2]) / .2; put_(c.eco[1] - .1, () => { const [fx, fy] = pxFoot(c.eco[0], 0, c.eco[1]), u = PS(c.eco[1]) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .35 * a; ctx.fillStyle = 'rgb(14,14,20)'; ctx.fillRect(fx - 12 * u, fy - 46 * u, 24 * u, 46 * u); for (let i = 0; i < 5; i++) { ctx.fillRect(fx - 14 * u + hsh(i, 3) * 6 * u, fy - (8 + i * 8) * u, 28 * u * hsh(i, 4), 1.6 * u); } ctx.restore(); T0(); }); }
  const o = { y: c.y, p: c.p, eye: c.eye ?? 'f', flip: c.flip, rot: c.rot, arde: c.arde ?? 0, tiembla: c.tiembla, sx: c.sx, sy: c.sy, luz };
  if (typeof copia3AV === 'function') copia3AV(put_, t, c.x, c.z, o); else if (typeof copiaAtaqueDN === 'function') copiaAtaqueDN(put_, t, c.x, c.y, c.z, { p: c.p, flip: c.flip, rot: c.rot });
  /* LO RASGADO: cada acierto de Ramiro le deja un borde blanco (una tira, una esquina, un agujero) que se le queda */
  const rs = T.ras.filter(r => r <= t), ar = c.arde ?? 0; if (rs.length && ar < .6) put_(c.z - .45, () => { const [fx, fy] = pxFoot(c.x, c.y, c.z), u = PS(c.z) * U, sp = [[-5, 41, 0], [6, 19, 1], [-7, 7, 2], [9, 30, 0], [1, 25, 2], [-9, 33, 1], [4, 5, 0]];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(fx, fy); ctx.rotate(c.rot || 0); ctx.globalAlpha = 1 - ar / .6; ctx.lineJoin = 'miter';
    rs.forEach((r, i) => { const [dx, dy, tp] = sp[i % sp.length], x = dx * u * dir, y = -dy * u; ctx.strokeStyle = 'rgb(236,234,228)'; ctx.fillStyle = 'rgba(10,10,14,.9)'; ctx.lineWidth = Math.max(1, .9 * u);
      if (tp === 1) { ctx.beginPath(); ctx.moveTo(x - 4 * u, y - 3 * u); for (let k = 0; k < 6; k++) ctx.lineTo(x - 4 * u + k * 1.6 * u, y - 3 * u + (k % 2 ? 2.2 : 0) * u + k * 1.1 * u); ctx.stroke(); }
      else if (tp === 2) { ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, rr = (1.8 + hsh(i * 9 + k, 2) * 1.4) * u; k ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else { ctx.beginPath(); ctx.moveTo(x - 5 * u, y); for (let k = 1; k <= 7; k++) ctx.lineTo(x - 5 * u + k * 1.45 * u, y + (k % 2 ? -1.4 : 1.2) * u); ctx.stroke(); } });
    ctx.restore(); T0(); });
  /* la fedora de Ramiro, encima de la suya impresa */
  const f = PL && PL.fed.find(f => f.queda && t >= f.a1 && t < f.hasta); if (f && typeof sombreroTN === 'function') put_(c.z - .5, () => sombreroTN(c.x + dir * 1, c.y + 47 + (c.p === 'crouch' ? -6 : 0), c.z - .4, (c.rot || 0) - .12 * dir, 1.05)); }
/* LA FEDORA BUMERÁN en vuelo (entre las cabezas de los dos) */
function cupFedoraVueloAV(put_, t, PL, r, c) { if (!r || !c || typeof sombreroTN !== 'function') return; for (const f of PL.fed) { if (t < f.a0 || t > f.a1) continue; const u = seg(t, f.a0, f.a1), A = f.de === 'r' ? [r.x, r.y + 47, r.z] : [c.x, c.y + 47, c.z], B = f.de === 'r' ? [c.x, c.y + 47, c.z] : [r.x, r.y + 47, r.z];
    const p = [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * PI) * 26, lerp(A[2], B[2], u) - Math.sin(u * PI) * 18]; put_(p[2] - 3, () => sombreroTN(p[0], p[1], p[2], (t - f.a0) * 28, 1)); }
  for (const f of PL.fed) if (f.cae && t > f.a1 && t < f.cae) { const u = seg(t, f.a1, f.cae), p = [r.x, r.y + 47 + Math.sin(u * PI) * 22, r.z - 1]; put_(p[2] - 3, () => sombreroTN(p[0], p[1], p[2], (1 - u) * 3, 1)); } }
/* EL FAROL EN EL SUELO, con Piloto (y la puertecita que Ramiro le abre) */
function cupDibFarolAV(put_, t, F) { if (!F || F.z - CAM.z < 15) return; put_(F.z - .2, () => { if (typeof pilotoFarolAV === 'function') pilotoFarolAV(t, F.x, F.y, F.z, { rot: F.rot, salta: F.salta, miedo: F.miedo }); else if (typeof farolCV === 'function') farolCV(F.x, F.y, F.z, { rot: F.rot, llama: F.salta });
    if (F.puerta > 0) { const c = toPx(PJ(F.x, -(F.y + 8.8), F.z - 3)), u = PS(F.z) * U, a = F.puerta; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(c[0] - 5 * u, c[1]); ctx.scale(Math.cos(a * 2.2), 1);
      const g = ctx.createRadialGradient(-1 * u, -1 * u, 0, 0, 0, 5 * u); g.addColorStop(0, 'rgb(250,220,140)'); g.addColorStop(1, 'rgb(150,104,40)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(5 * u, 0, 5.2 * u, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(96,66,26)'; ctx.lineWidth = Math.max(1, .8 * u); ctx.stroke(); ctx.restore(); T0(); } }); }
/* Piloto suelto: la llamita azul con sus ojos (y su estela de chispas) */
function cupDibPilotoAV(put_, t, P) { if (!P || P.z - CAM.z < 15) return; put_(P.z - 3, () => { const c = toPx(PJ(P.x, -P.y, P.z)), u = PS(P.z) * U, h = P.h * u;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; if (P.modo === 'salta' || P.modo === 'cometa') for (let i = 1; i < 12; i++) { const q = toPx(PJ(P.x - (P.modo === 'cometa' ? 1 : -1) * i * (P.modo === 'cometa' ? 16 : 6), -(P.y + i * (P.modo === 'cometa' ? 2.5 : -1.5)), P.z)); ctx.fillStyle = `rgba(110,170,255,${.5 * (1 - i / 12)})`; ctx.beginPath(); ctx.arc(q[0] + (hsh(i, 2) - .5) * 4 * u, q[1] + (hsh(i, 3) - .5) * 4 * u, Math.max(1, (3 - i * .2) * u), 0, TAU); ctx.fill(); }
  ctx.globalCompositeOperation = 'source-over'; if (typeof patLlamaCV === 'function') patLlamaCV(t, c[0], c[1] + h * .1, h, 1, { ojos: true, happy: P.modo === 'cometa' && P.u > .6 }); else { ctx.fillStyle = 'rgb(120,170,255)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] - h / 2, h * .25, h / 2, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); T0(); const q = PJ(P.x, -(P.y + P.h * .5), P.z); LGF(q[0], q[1], 40 * PS(P.z), '120,170,255', .6); LGT(q[0], q[1], 160 * PS(P.z), '110,150,255', .35); }); }
/* LA COPIA (plastificada): de pie con el calor, en volandas, volando como un disco, flotando, de tabla */
function cupDibCopiaAV(put_, t, c) { if (!c) return; if (c.modo === 'agua') { if (CAM.y > -(c.y + 12)) return; const D = c, putA = (z, f) => put_(Math.min(z, 990), f);
    putA(990, () => { const P = poly3([[D.x - 72, -D.y, D.z - 52], [D.x + 72, -D.y, D.z - 52], [D.x + 72, -D.y, D.z + 52], [D.x - 72, -D.y, D.z + 52]]); if (!P) return; ctx.fillStyle = 'rgb(40,70,100)'; ctx.fill(P); ctx.save(); ctx.clip(P);
      for (let i = 0; i < 26; i++) { const u = (t * 1.6 + hsh(i, 1)) % 1, q = PJ(D.x + (hsh(Math.floor(t * 1.6 + hsh(i, 1)), i) - .5) * 140, -D.y, D.z + (hsh(i, 3) - .5) * 100), s = PS(D.z); ctx.strokeStyle = `rgba(200,226,250,${.5 * (1 - u)})`; ctx.lineWidth = Math.max(.6 / U, .8 * s); ctx.beginPath(); ctx.ellipse(q[0], q[1], (1 + u * 9) * s, (.4 + u * 3) * s, 0, 0, TAU); ctx.stroke(); } ctx.restore(); });
    if (typeof copiaCalorAV === 'function') copiaCalorAV(putA, t, c.x, c.z - 50, { agua: cupTiemposAV().plaf, aguaY: c.y + 1, calor: .5, flip: false }); return; }
  if (c.z - CAM.z < 15) return;
  if (c.modo === 'pie') { if (typeof copiaCalorAV === 'function') copiaCalorAV(put_, t, c.x, c.z, { calor: c.calor, flip: c.flip }); else if (typeof copiaMT === 'function') copiaMT(put_, t, c.x, c.z, { flip: c.flip, anda: c.anda ? 1 : 0 }); return; }
  const o = { flip: c.flip, y: c.y, rot: c.rot ?? 0, peonza: c.peonza ?? 0, shadow: c.modo === 'tabla', mojada: c.modo === 'tabla' ? 1 : 0, gotas: c.modo === 'tabla' ? 1 : 0 };
  if (typeof copiaCV === 'function') copiaCV(put_, t, c.x - (c.flip ? -1 : 1) * 27, c.z, o); else if (typeof copiaMT === 'function') copiaMT(put_, t, c.x, c.z, o); }

/* =========================== EFECTOS EN EL MUNDO =========================== */
/* LAS GRIETAS DEL CRISTAL: cada choque deja la suya en el punto donde da Ramiro (y se van sumando); las del panel que revienta se van con él */
function cupGrietasAV(put_, t, T, PL) { T.cr.forEach((c, j) => { if (t < c) return; const ult = j === T.cr.length - 1, P = PL.V[j], panel0 = CUP_X_AV.ANG[j] > -1; if (panel0 && t >= T.cr6 && !ult) return; if (ult) return;
    if (P[2] - CAM.z < 90) return; put_(P[2] - 4, () => { const p = PJ(P[0], -P[1], P[2]), s = PS(P[2]), e = clamp((t - c) / .08), n = 9 + j, R = (20 + 6 * T.cr.filter((x, i) => i <= j && CUP_X_AV.ANG[i] === CUP_X_AV.ANG[j]).length) * s * e;
      ctx.save(); ctx.strokeStyle = 'rgba(236,246,255,.6)'; ctx.lineWidth = Math.max(.6 / U, .7 * s); ctx.beginPath();
      for (let i = 0; i < n; i++) { let a = i / n * TAU + hsh(j, i) * .5, x = p[0], y = p[1]; ctx.moveTo(x, y); for (let m = 0; m < 4; m++) { a += (hsh(i * 5 + m, j + 7) - .5) * .8; const L = R * (.2 + .25 * hsh(i, m + j)); x += Math.cos(a) * L; y += Math.sin(a) * L * .9; ctx.lineTo(x, y); } }
      for (const f of [.3, .62]) { ctx.moveTo(p[0] + R * f, p[1]); for (let i = 1; i <= n; i++) { const a = i / n * TAU, rr = R * f * (.85 + .3 * hsh(i, j + f * 9)); ctx.lineTo(p[0] + Math.cos(a) * rr, p[1] + Math.sin(a) * rr * .9); } } ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(p[0], p[1], 2.4 * s, 0, TAU); ctx.fill(); ctx.restore(); }); }); }
/* LAS TIRAS que saltan de la Copia 3 en cada acierto (¡RAS!), revolotean y se quedan en el suelo */
function cupTirasAV(put_, t, T, PL) { T.ras.forEach((r, i) => { if (t < r || t > r + 60) return; const b = PL.cb(r); for (let j = 0; j < 3; j++) { const h = q => hsh(i * 7 + j, q + 61), dur = .5 + h(1) * .3, e = clamp((t - r) / dur), x1 = b[0] - 30 - h(2) * 60, z1 = b[1] + (h(3) - .5) * 70;
    const x = lerp(b[0], x1, e), z = lerp(b[1], z1, e), y = lerp(28 + h(4) * 16, .4, e) + Math.sin(e * PI) * (36 + h(5) * 26); if (z - CAM.z < 15) continue;
    put_(z - .2, () => { const q = PJ(x, -y, z), s = PS(z), rot = e < 1 ? (t - r) * (8 + h(6) * 8) : h(7) * 6; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(rot); ctx.scale(1, e < 1 ? Math.cos(rot * 1.3) : .45); ctx.fillStyle = h(8) < .5 ? 'rgb(70,70,78)' : 'rgb(46,46,54)'; ctx.strokeStyle = 'rgb(220,220,214)'; ctx.lineWidth = Math.max(.6 / U, .6 * s);
      if (j === 0) { ctx.fillRect(-7 * s, -1.6 * s, 14 * s, 3.2 * s); ctx.strokeRect(-7 * s, -1.6 * s, 14 * s, 3.2 * s); } else { ctx.beginPath(); ctx.moveTo(-6 * s, -5 * s); ctx.lineTo(6 * s, -5 * s); ctx.lineTo(-6 * s, 6 * s); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); }); } }); }
/* el fuego a los pies (la tinta que salpican al caer en ella): un corro de lenguas de K3 (o las nuestras) */
function cupCorroAV(put_, t, x, z, r, k, sem) { if (k <= .01 || z - CAM.z < 20) return; put_(z - 2, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const n = 9; for (let i = 0; i < n; i++) { const a = PI * (1.05 + .9 * i / (n - 1)) + sem * .1, px = x + Math.cos(a) * r * (.7 + .3 * hsh(i, sem)), pz = z - Math.sin(a) * r * .5, hh = (8 + 16 * hsh(i, sem + 1)) * k;
    if (typeof ktLlamaAV === 'function') ktLlamaAV(t, px, .5, pz, hh, 8 + 6 * k, .5 + .4 * k, i * 13 + sem); else { const p = PJ(px, 0, pz), s = PS(pz), f = .8 + .2 * Math.sin(t * 13 + i); ctx.fillStyle = 'rgba(255,170,60,.7)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - hh * s * f / 2, 5 * s, hh * s * f / 2, 0, 0, TAU); ctx.fill(); } }
    ctx.restore(); const c = PJ(x, -30, z); LGT(c[0], c[1], 200 * PS(z), '255,170,70', .25 * k); }); }
/* el vapor de Ramiro al meterse en el fuego (¡TSSS!) */
function cupVaporAV(put_, t, x, y, z, k) { if (k <= .01 || z - CAM.z < 15) return; put_(z - 1.5, () => { for (let i = 0; i < 10; i++) { const u = ((t * .8 + i / 10) % 1), px = x + (hsh(i, 21) - .5) * 40 + Math.sin(u * 5 + i) * 10, py = y + 10 + u * 110, q = PJ(px, -py, z - .5), r = (8 + u * 30) * PS(z), g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); g.addColorStop(0, `rgba(240,244,250,${.45 * k * (1 - u)})`); g.addColorStop(1, 'rgba(240,244,250,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); } }); }
/* la ceniza que sube de la Copia 3 (después de su último «Cuec») */
function cupCenizaAV(put_, t, T) { const a = T.cuec3 - .2, e = t - a; if (e < 0 || e > 4) return; const F = CUP_X_AV.FUEGO_C; put_(F[1] - 1, () => { for (let i = 0; i < 40; i++) { const u = clamp((e - hsh(i, 1) * .6) / (2.5 + hsh(i, 2) * 1.5)); if (u <= 0 || u >= 1) continue; const q = PJ(F[0] + (hsh(i, 3) - .5) * 40 + Math.sin(u * 6 + i) * 14, -(10 + hsh(i, 4) * 40 + u * 220), F[1]), s = PS(F[1]);
  ctx.fillStyle = u < .3 ? `rgba(255,${180 + 60 * hsh(i, 5) | 0},100,${1 - u})` : `rgba(60,58,58,${.8 * (1 - u)})`; ctx.fillRect(q[0], q[1], Math.max(1, 2.4 * s), Math.max(1, 1.6 * s)); } }); }
/* la lluvia que entra por el cristal roto y el charco que hace */
function cupLluviaHuecoAV(put_, t, T) { if (t < T.cr6) return; const a = cupVidrioAV(1, 4), b = cupVidrioAV(17, 4); put_(Math.min(a[2], b[2]) - 6, () => { const s = PS(a[2]), e = clamp((t - T.cr6) / 3);
  const P = poly3(Array.from({ length: 16 }, (_, i) => { const an = i / 16 * TAU; return [520 + Math.cos(an) * 40 * e, -.4, 960 + Math.sin(an) * 70 * e]; })); if (P) { ctx.fillStyle = 'rgba(120,150,190,.3)'; ctx.fill(P); ctx.strokeStyle = 'rgba(220,236,255,.3)'; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.stroke(P); }
  for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1, q = PJ(515 + hsh(Math.floor(t * 1.5 + i / 3), i) * 20, -.5, 950 + hsh(Math.floor(t * 1.5), i + 3) * 50); ctx.strokeStyle = `rgba(230,240,255,${.5 * (1 - u)})`; ctx.lineWidth = Math.max(.5 / U, .6 * s); ctx.beginPath(); ctx.ellipse(q[0], q[1], (1 + u * 9) * s, (.4 + u * 2.6) * s, 0, 0, TAU); ctx.stroke(); } }); }
/* los folios que arden y caen bajo la lluvia, alrededor de Ramiro (después de la explosión) */
function cupFoliosAV(put_, t, T, x0, z0, n = 16) { const e = t - T.explosion - .9; if (e < 0) return; for (let i = 0; i < n; i++) { const h = q => hsh(i, q + 90), t0 = h(1) * 6, u = (e - t0) / (3.5 + h(2) * 2); if (u < 0 || u > 1) continue; const x = x0 + (h(3) - .5) * 600 + Math.sin(u * 7 + i) * 50, z = z0 + (h(4) - .3) * 300, y = 520 * (1 - u) + 4;
    if (z - CAM.z < 20) continue; put_(z, () => { if (typeof ktFolioArdeAV === 'function') ktFolioArdeAV(x, y, z, u * 6 + i, Math.sin(u * 5 + i) * .9, 10.5, clamp(u * 1.4), clamp(1.4 - u)); else { const p = PJ(x, -y, z), s = PS(z); ctx.fillStyle = `rgba(255,170,80,${1 - u})`; ctx.fillRect(p[0] - 8 * s, p[1] - 10 * s, 16 * s, 20 * s); } }); } }

/* =========================== LOS PLANOS =========================== */
/* una cámara: (cx, altura ch, cz) mirando a +z; el punto (x, altura h, z) cae en pantalla en (sx, sy) con ps unidades por cm a esa profundidad */
function cupCamAV(cx, ch, cz, x, h, z, ps, sx = 0, sy = 0) { const zoom = ps * (z - cz) / FOC; return { x: cx, y: -ch, z: cz, zoom, tx: sx - (x - cx) * ps, ty: sy - (-h + ch) * ps }; }
const cupMezclaCamAV = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), z: lerp(A.z, B.z, u), zoom: A.zoom * Math.pow(B.zoom / A.zoom, u), tx: lerp(A.tx, B.tx, u), ty: lerp(A.ty, B.ty, u) });
/* la cámara que sigue la pelea: entre los dos (sus bases, no sus golpes), a d cm, dentro de la cúpula */
function cupSigueAV(t, PL, d, ps, h = 32, sx = 0, sy = 50, dx = 0, en = .5) { const r = PL.rb(t), c = PL.cb(t), m = [lerp(c[0], r[0], en), lerp(c[1], r[1], en)]; let cx = m[0] + dx, cz = m[1] - d; const rr = Math.hypot(cx, cz - 900);
  if (rr > 530) { const f = 530 / rr; cx *= f; cz = 900 + (cz - 900) * f; } return cupCamAV(cx, h, cz, m[0], 28, m[1], ps, sx, sy); }
/* la lista de planos: [desde, nombre, tipo] (tipo: 'cup' el tejado · 'torre' Rejilla de lejos · 'folio' · 'cien' la planta 100 · 'cae' la fachada) */
let CUP_PL_AV = null;
function cupPlanosAV(T) { if (CUP_PL_AV) return CUP_PL_AV; const K = AVCUP, g = T.g0, cr = T.cr, L = [
  [K.A - .1, 'ext'], [K.lluvia + 2.26, 'deposito0'], [K.dentro, 'dentro'], [T.e1 - .1, 'mira'], [T.bang - .05, 'aparece'],
  [K.pelea - .3, 'f_ancho'], [g + 2.7, 'f_medio'], [cr[0] - .82, 'f_cristal1'], [g + 6.0, 'f_rasga'], [g + 7.0, 'f_piloto'], [g + 7.8, 'f_fedora'], [g + 9.9, 'f_pct'], [g + 10.5, 'f_medio3'],
  [cr[1] - .62, 'f_cristal2'], [cr[1] + 1.25, 'f_suelo'], [g + 14.8, 'f_sombrero'], [cr[2] - .62, 'f_lente'], [cr[2] + 1.2, 'f_cansado'], [g + 19.0, 'f_medio4'], [cr[3] - .8, 'f_cristal3'],
  [g + 23.7, 'f_ancho2'], [g + 26.0, 'f_cerca'], [cr[4] - .7, 'f_lente2'], [cr[4] + 1.2, 'f_medio5'], [cr[5] - 1.2, 'f_cristal4'], [cr[5] + .8, 'f_medio6'], [cr[6] - .85, 'f_rompe'],
  [T.pisa - .4, 'pisa'], [T.pisa + 1.9, 'pisa_cara'], [T.pisa + 3.8, 'pisa_ancho'], [K.farol - .1, 'farol'], [K.enciendo - .1, 'enciendo'], [K.enciendo + 1.35, 'pov_lluvia'],
  [K.hoysi - .1, 'hoysi'], [K.abre - .05, 'abre'], [T.pilotoSale - .1, 'salta_piloto'], [K.llama + .45, 'corre_fuego'], [K.llama + 2.2, 'red'], [K.llama + 4.5, 'barriles'],
  [K.moja, 'sale'], [K.moja + 1.1, 'empapa'], [T.moja.vuelve - .1, 'vuelve'], [K.mojado - .1, 'mojado'], [K.salta - .15, 'salto'], [K.salta + 1.65, 'llamas_r'], [K.salta + 3.45, 'llamas_c'],
  [K.arde, 'arde1'], [K.arde + 2.25, 'arde_cara'], [K.arde + 4.25, 'ramiro_mira'], [K.cuec3 - .15, 'cuec'], [K.puerta, 'puerta'], [K.puerta + .9, 'gira'], [K.contigo - .1, 'contigo'], [K.alagua - .1, 'alagua'],
  [K.tira - .05, 'corre'], [K.tira + .78, 'lanza'], [K.tira + 2.65, 'espera'], [K.estasi - .1, 'estasi'], [K.consola - .1, 'consola'], [K.consola + 1.9, 'horno'], [K.ya - .1, 'ya'], [K.ya2 - .1, 'ya2'],
  [K.cierra - .1, 'cometa'], [K.cierra + .9, 'abrazo'], [K.silencio, 'silencio'], [K.explosion, 'estalla'], [K.explosion + 1.7, 'ciudad', 'torre'], [K.explosion + 3.7, 'ramiro_exp'], [K.explosion + 5.95, 'folio', 'folio'],
  [K.bobinas, 'cien1', 'cien'], [K.muere1 - .1, 'cien2', 'cien'], [K.muere2 - .1, 'cien3', 'cien'], [K.muere3 - .1, 'cien4', 'cien'], [K.nadie, 'cien5', 'cien'],
  [K.deposito, 'cruje'], [T.revienta - .1, 'ola'], [T.alBorde + .15, 'borde'], [K.caen, 'torre_cae', 'cae'], [K.caen + 2.3, 'surf', 'cae'], [K.sifon, 'sifon', 'cae'], [K.congas - .1, 'conde', 'cae'],
  [K.estanque - .2, 'estanque', 'cae'], [K.estanqueE + .2, 'fin', 'cae']];
  return CUP_PL_AV = L.map(([a, n, tipo]) => ({ a, n, tipo: tipo || 'cup' })).sort((p, q) => p.a - q.a); }
function cupPlanoAV(t, T) { const L = cupPlanosAV(T); let i = 0; while (i < L.length - 1 && t >= L[i + 1].a) i++; const b = i < L.length - 1 ? L[i + 1].a : AVCUP.END; return { ...L[i], b, u: clamp((t - L[i].a) / Math.max(.1, b - L[i].a)) }; }
/* la cámara de cada plano del tejado (u: 0…1 dentro del plano) */
function cupCamaraAV(P, t, T, PL, st) { const K = AVCUP, X = CUP_X_AV, u = P.u, e = sm(u), C = cupCamAV, M = (A, B) => cupMezclaCamAV(A, B, e), r = st.R;
  switch (P.n) {
    case 'ext': return M(C(290, 160, -650, 290, 150, 900, .74, 0, 20), C(330, 150, -600, 330, 140, 900, .86, 0, 20));
    case 'deposito0': return M(C(880, 30, 600, 1060, 210, 1060, 1.5, 120, -30), C(900, 34, 640, 1060, 200, 1060, 1.65, 120, -30));
    case 'dentro': return M(C(-210, 70, 430, 40, 120, 820, 1.9, 0, -10), C(-160, 66, 440, 80, 110, 820, 2.05, 0, -10));
    case 'mira': return M(C(300, 36, 470, 345, 40, 650, 4.4, 40, 70), C(300, 34, 480, 350, 42, 650, 4.8, 40, 70));
    case 'aparece': return M(C(330, 56, 480, 0, 60, 900, 1.75, -120, -30), C(325, 54, 488, 20, 60, 880, 1.85, -120, -30));
    case 'f_ancho': return M(C(170, 62, 440, 254, 30, 717, 3.9, -20, 70), C(176, 60, 446, 260, 30, 717, 4.2, -20, 70));
    case 'f_medio': return cupSigueAV(t, PL, 250, 4.9, 30, 0, 70);
    case 'f_cristal1': return M(C(330, 46, 470, 430, 30, 680, 3.9, 40, 50), C(334, 44, 476, 440, 30, 680, 4.3, 40, 50));
    case 'f_rasga': return C(350, 34, 520, 445, 30, 668, 5.6, 20, 60);
    case 'f_piloto': return C(380, 18, 540, 380, 14, 640, 8.6, -260, 130);
    case 'f_fedora': return cupSigueAV(t, PL, 250, 4.6, 30, 0, 60);
    case 'f_pct': return M(C(-320, 117, 600, -320, 117, 700, 6.6, 0, 0), C(-320, 117, 608, -320, 117, 700, 7.2, 0, 0));
    case 'f_medio3': return cupSigueAV(t, PL, 240, 5.2, 30, 0, 60);
    case 'f_cristal2': return M(C(330, 50, 700, 480, 40, 940, 3.5, 60, 40), C(336, 48, 706, 486, 40, 940, 3.8, 60, 40));
    case 'f_suelo': return C(470, 30, 760, 490, 22, 960, 5.0, 0, 80);
    case 'f_sombrero': return cupSigueAV(t, PL, 250, 5.0, 32, 0, 60);
    case 'f_lente': return M(C(236, 30, 250, 236, 40, 420, 4.8, 0, 30), C(236, 30, 262, 236, 38, 420, 5.4, 0, 30));
    case 'f_cansado': return C(229, 34, 300, 229, 34, 409, 8.6, 30, 40);
    case 'f_medio4': return cupSigueAV(t, PL, 260, 4.6, 30, 0, 60);
    case 'f_cristal3': return M(C(350, 40, 600, 470, 30, 745, 4.0, 40, 50), C(354, 38, 606, 474, 30, 745, 4.4, 40, 50));
    case 'f_ancho2': return M(C(300, 90, 120, 330, 60, 680, 2.0, 0, 30), C(300, 84, 160, 330, 58, 670, 2.2, 0, 30));
    case 'f_cerca': { const c = PL.cb(t); return C(c[0] + 10, 38, c[1] - 112, c[0], 40, c[1], 9.6, -60, 10); }
    case 'f_lente2': return M(C(330, 15, 280, 300, 30, 440, 4.2, 40, 70), C(326, 15, 290, 300, 30, 440, 4.6, 40, 70));
    case 'f_medio5': return cupSigueAV(t, PL, 240, 5.0, 30, 0, 60);
    case 'f_cristal4': return M(C(380, 40, 700, 480, 30, 950, 4.0, 40, 30), C(384, 40, 706, 484, 30, 950, 4.3, 40, 30));
    case 'f_medio6': return cupSigueAV(t, PL, 200, 6.0, 30, 0, 60, 0, .6);
    case 'f_rompe': return M(C(720, 40, 700, 545, 50, 915, 4.6, -120, 20), C(726, 40, 708, 545, 46, 915, 5.0, -120, 20));
    case 'pisa': return M(C(400, 15, 720, 490, 30, 880, 4.4, 0, 40), C(404, 15, 728, 492, 30, 880, 4.8, 0, 40));
    case 'pisa_cara': return M(C(505, 30, 770, 506, 32, 878, 8.2, 0, 20), C(505, 30, 776, 506, 32, 878, 9.0, 0, 20));
    case 'pisa_ancho': return M(C(-100, 120, 420, 300, 60, 850, 1.95, 120, 60), C(-80, 116, 430, 300, 60, 850, 2.1, 120, 60));
    case 'farol': { const F = st.F || { x: 536, z: 846 }; return C(F.x - 70, 16, F.z - 150, F.x, 12, F.z, 4.6, -100, 120); }
    case 'enciendo': return M(C(530, 18, 770, 536, 16, 846, 8.6, -60, 60), C(530, 18, 774, 536, 16, 846, 9.4, -60, 60));
    case 'pov_lluvia': return M(C(420, 45, 760, 553, 50, 990, 3.4, 120, -20), C(424, 46, 766, 553, 50, 990, 3.8, 120, -20));
    case 'hoysi': return M(C(520, 36, 762, 518, 38, 880, 11.6, 40, 10), C(520, 36, 766, 518, 38, 880, 12.8, 40, 10));
    case 'abre': return C(520, 24, 770, 528, 22, 860, 6.8, 0, 40);
    case 'salta_piloto': return C(380, 30, 700, 410, 20, 920, 3.5, 0, 40);
    case 'corre_fuego': return M(C(430, 30, 760, 420, 25, 900, 4.0, 0, 60), C(432, 30, 768, 420, 25, 900, 4.4, 0, 60));
    case 'red': return M(C(-60, 140, 400, 100, 60, 900, 1.55, 0, 40), C(-40, 150, 410, 100, 60, 900, 1.65, 0, 40));
    case 'barriles': return M(C(470, 60, 760, 280, 70, 1100, 2.1, 0, 0), C(468, 62, 766, 280, 70, 1100, 2.3, 0, 0));
    case 'sale': return C(780, 50, 760, 600, 40, 980, 3.1, -100, 30);
    case 'empapa': return M(C(652, 40, 860, 652, 35, 966, 7.6, 0, 40), C(652, 40, 866, 652, 35, 966, 8.4, 0, 40));
    case 'vuelve': return C(380, 40, 760, 505, 35, 950, 4.4, 0, 40);
    case 'mojado': return M(C(470, 38, 830, 494, 34, 936, 6.8, 120, 30), C(472, 38, 836, 494, 34, 936, 7.6, 120, 30));
    case 'salto': return C(450, 60, 800, 342, 40, 1010, 2.8, 0, 40);
    case 'llamas_r': return M(C(420, 36, 920, 392, 34, 1030, 8.4, 60, 20), C(421, 36, 924, 392, 34, 1030, 9.2, 60, 20));
    case 'llamas_c': return M(C(270, 36, 920, 292, 36, 1030, 8.8, -60, 20), C(271, 36, 924, 292, 36, 1030, 9.6, -60, 20));
    case 'arde1': return M(C(342, 46, 905, 342, 34, 1030, 4.4, 0, 50), C(342, 46, 912, 342, 34, 1030, 4.8, 0, 50));
    case 'arde_cara': return M(C(282, 40, 950, 292, 40, 1030, 12, -30, 0), C(283, 40, 954, 292, 40, 1030, 13, -30, 0));
    case 'ramiro_mira': return M(C(402, 36, 952, 392, 36, 1030, 11, 60, 10), C(401, 36, 956, 392, 36, 1030, 12, 60, 10));
    case 'cuec': return C(300, 42, 905, 292, 34, 1030, 6.0, 0, 30);
    case 'puerta': return M(C(-400, 60, 940, -385, 92, 1176, 2.9, 0, 0), C(-400, 60, 948, -385, 92, 1176, 3.2, 0, 0));
    case 'gira': return C(0, 60, 600, 0, 40, 820, 2.6, 0, 40);
    case 'contigo': return M(C(-420, 50, 850, -360, 40, 960, 6.4, -60, 30), C(-420, 50, 856, -360, 40, 960, 7.0, -60, 30));
    case 'alagua': return C(-200, 36, 830, -272, 36, 942, 9.4, 60, 10);
    case 'corre': { const x = r ? clamp(r.x, -380, 420) : 0; return C(x, 60, 560, x, 50, 800, 3.0, 0, 30); }
    case 'lanza': return C(720, 60, 760, 800, 120, 1000, 2.4, 0, 0);
    case 'espera': return M(C(860, 20, 880, 905, 40, 984, 4.6, 0, 130), C(862, 20, 884, 905, 40, 984, 5.0, 0, 130));
    case 'estasi': return M(C(1060, 430, 900, 1060, 294, 1060, 3.0, 0, 40), C(1060, 426, 906, 1060, 294, 1060, 3.3, 0, 40));
    case 'consola': return M(C(-320, 117, 600, -320, 117, 700, 6.2, 0, 0), C(-320, 117, 610, -320, 117, 700, 7.0, 0, 0));
    case 'horno': return M(C(-50, 150, 400, 150, 120, 950, 1.45, 0, 0), C(-40, 146, 410, 150, 120, 950, 1.55, 0, 0));
    case 'ya': return M(C(300, 170, 980, 340, 210, 1088, 8.6, 0, 40), C(302, 172, 984, 340, 210, 1088, 9.4, 0, 40));
    case 'ya2': return M(C(960, 38, 880, 905, 36, 984, 8.6, -40, 20), C(958, 38, 884, 905, 36, 984, 9.4, -40, 20));
    case 'cometa': return C(700, 120, 640, 640, 120, 1030, 2.4, 0, 0);
    case 'abrazo': return M(C(990, 30, 880, 962, 30, 990, 7.6, 20, 40), C(990, 28, 884, 962, 28, 990, 8.4, 20, 40));
    case 'silencio': return M(C(300, 160, -500, 500, 150, 950, .98, 0, 40), C(300, 160, -490, 500, 150, 950, 1.0, 0, 40));
    case 'estalla': return M(C(300, 160, -490, 500, 150, 950, 1.0, 0, 40), C(300, 150, -560, 500, 220, 950, .86, 0, 40));
    case 'ramiro_exp': return M(C(1010, 40, 860, 962, 30, 990, 5.8, 40, 60), C(1012, 40, 866, 962, 30, 990, 6.3, 40, 60));
    case 'cruje': return M(C(980, 30, 820, 1040, 120, 1010, 2.5, 0, 0), C(982, 30, 826, 1040, 120, 1010, 2.7, 0, 0));
    case 'ola': return C(1250, 80, 600, 1250, 60, 960, 2.0, 0, 40);
    case 'borde': return M(C(1330, 40, 840, 1460, 30, 958, 4.8, -60, 40), C(1334, 40, 846, 1460, 30, 958, 5.3, -60, 40));
  }
  return C(0, 150, -400, 0, 150, 900, 1, 0, 0); }

/* =========================== EL TEJADO (cada cuadro) =========================== */
function cupTejadoAV(t, T, P) { const K = AVCUP, X = CUP_X_AV, PL = cupPlanAV(T);
  /* EL SEGUNDO DE SILENCIO: todo se queda casi quieto (la lluvia, el fuego) */
  const [s0, s1] = T.silencio, tw = t >= s0 && t < s1 ? s0 + (t - s0) * .12 : t;
  const enPelea = t >= T.f0 - .1 && t < T.cr6 + .6, PEL = enPelea && typeof peleaDN === 'function' ? peleaDN(t, PL.L, { ramiro: { tipo: 'ramiro', pos: tt => PL.rb(tt), mira: 'c3' }, c3: { tipo: 'ataque', pos: tt => PL.cb(tt), mira: 'ramiro' } }) : null;
  const lla = cupLlamaAV(t, T), R = cupRamAV(t, T, PL, PEL), C3 = cupC3AV(t, T, PL, PEL), CO = cupCopiaAV(t, T, R), F = cupFarolAV(t, T), Pi = cupPilotoAV(t, T, lla);
  const st = { R, C3, CO, F, Pi }; camSet(cupCamaraAV(P, t, T, PL, st)); fill('#000');
  const sac = t > T.explosion && t < T.explosion + 2.6 ? 22 * Math.exp(-(t - T.explosion) * 2.6) : T.cr.some(c => t > c && t < c + .25) ? 5 : (t > T.revienta && t < T.revienta + .5 ? 8 : 0);
  SHX = sac ? Math.sin(t * 61) * sac * H / 1000 : 0; SHY = sac ? Math.cos(t * 53) * sac * H / 1000 : 0; T0();
  const fuera = R && Math.hypot(R.x, R.z - 900) > 545, lluR = fuera ? 1 : 0; if (R) R.lluviaF = lluR;
  const puerta = t < T.bang ? 0 : t < T.bang + .15 ? seg(t, T.bang, T.bang + .15) : t < T.bang + 1.2 ? 1 : t < T.bang + 1.5 ? 1 - seg(t, T.bang + 1.2, T.bang + 1.5) : t < T.puerta ? 0 : seg(t, T.puerta, T.puerta + .3);
  const items = (put_, tt) => {
    cupGrietasAV(put_, t, T, PL); cupLluviaHuecoAV(put_, t, T);
    cupDibFarolAV(put_, t, F); cupDibPilotoAV(put_, t, Pi);
    cupDibRamAV(put_, t, R); cupDibC3AV(put_, t, C3, T, PL, lla > 0 ? [255, 170, 90, .4 * lla] : .3); cupDibCopiaAV(put_, t, CO);
    if (enPelea) { cupFedoraVueloAV(put_, t, PL, R, C3); cupTirasAV(put_, t, T, PL); } else if (t < T.libre + 30) cupTirasAV(put_, t, T, PL);
    /* el fuego a sus pies, desde que caen en la tinta */
    if (t > T.saltoR[1] - .05 && t < K.tira + .6) cupCorroAV(put_, t, X.FUEGO_R[0], X.FUEGO_R[1], 34, clamp((t - T.saltoR[1] + .05) / .3) * (1 - seg(t, K.puerta + 2, K.tira + .6) * .5), 1);
    if (t > T.saltoC[1] - .05 && t < K.tira + .6) cupCorroAV(put_, t, X.FUEGO_C[0], X.FUEGO_C[1], 34, clamp((t - T.saltoC[1] + .05) / .3), 3);
    if (R && R.moj && (R.vapor ?? 0) > .55 && t < K.tira) cupVaporAV(put_, t, R.x, R.y, R.z, (R.vapor - .5) * 2);
    cupCenizaAV(put_, t, T);
    if (t > T.explosion) cupFoliosAV(put_, t, T, X.JUNTO[0], X.JUNTO[1] + 120, 30);
    /* el agua que se escapa por las costuras del depósito cuando cruje */
    if (t > T.deposito.cruje && t < T.revienta) put_(X.TANQUE[2] - 60, () => { const D = X.TANQUE, e = t - T.deposito.cruje; for (let i = 0; i < 6; i++) { if (e < i * .2) continue; const ay = 200 + (hsh(i, 1) - .5) * 90, ax = D[0] + (hsh(i, 2) - .5) * 130, a = PJ(ax, -ay, D[2] - 56), b = PJ(ax + (hsh(i, 3) - .5) * 30, -ay + 60, D[2] - 140), s = PS(D[2] - 56);
      ctx.strokeStyle = 'rgba(190,220,250,.8)'; ctx.lineWidth = Math.max(.6 / U, 2.2 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(lerp(a[0], b[0], .5), a[1] - 6 * s, b[0], b[1]); ctx.stroke(); } });
  };
  const fuegoCerca = /^(llamas_r|llamas_c|arde1|arde_cara|ramiro_mira|cuec|mojado|salto|barriles|alagua|contigo|corre|puerta)$/.test(P.n), menos = lla > .02 && t < T.explosion ? (fuegoCerca ? .55 : .3) : 0;
  const R0 = cupDecoAV(tw, { pct: cupPctAV(t, T), roto: T.cr6, llama: lla, estalla: T.explosion, deposito: T.revienta - .14, puerta, lluvia: fuegoCerca && Math.hypot(CAM.x, CAM.z - 900) < 540 ? .35 : 1, power: t < T.explosion ? 1 : 0, haz: CAM.z > 640 || Math.hypot(CAM.x, CAM.z - 889) < 300 ? 0 : .5, items, fx: () => cupLuzMenosAV(menos) }, fuegoCerca ? 110 : 25);
  if (fuegoCerca && lla > .05 && t < T.explosion) tint('150,134,140', .3);
  /* los golpes de la pelea (sin los que Ramiro da al aire) */
  if (PEL && typeof peleaFxDN === 'function') { const fx = PEL.fx.filter(f => !PL.whiff.some(w => Math.abs(f.t0 - w) < .001)); peleaFxDN(t, { ...PEL, fx }, { k: Math.min(1.2, 3.4 / Math.max(.1, PS(760))) }); }
  cupOnosAV(t, T, PL, st);
  /* MEDIANOCHE MENOS UNO: en la pantalla de la consola, la hora (de las 23:52 a las 23:59, minuto a minuto, con el porcentaje) */
  if (t < T.explosion) { const Cn = typeof KT_CUP_AV !== 'undefined' ? KT_CUP_AV.CON : { x: -320, z: 690 }, p = PJ(Cn.x + 50, -146, Cn.z + 9.6), s = PS(Cn.z); if (s * U > 1.2 && Cn.z - CAM.z > 30) {
    const mm = Math.min(59, 52 + Math.floor((cupPctAV(t, T) - 88) * 7 / 11)), parp = mm === 59 && Math.floor(t * 2) % 2; ctx.save(); ctx.fillStyle = parp ? 'rgba(255,120,110,.95)' : 'rgba(120,255,170,.9)'; ctx.font = `700 ${Math.max(3, 6 * s)}px "Space Mono", monospace`; ctx.textAlign = 'right'; ctx.textBaseline = 'top'; ctx.fillText('23:' + mm, p[0], p[1]); ctx.restore(); } }
  return { R0, st }; }
/* las onomatopeyas que no son de la pelea */
function cupOnosAV(t, T, PL, st) { const K = AVCUP, X = CUP_X_AV, O = (s, t0, x, y, z, o) => { if (typeof onoDN === 'function' && t >= t0 && t < t0 + (o.dur ?? .8)) onoDN(s, t, t0, x, y, z, o); };
  T.cr.forEach((c, j) => { const V = PL.V[j]; O(j === T.cr.length - 1 ? '¡CRASH!' : '¡CRAC!', c, V[0] - 14, V[1] + 30, V[2] - 6, { col: '#e8f4ff', k: j === T.cr.length - 1 ? 1.25 : .95, dur: .7, bote: true }); });
  O('¡PAF!', T.libre + .38, X.PIN[0] - 20, 26, X.PIN[1] - 4, { col: '#ffe14a', k: .8, dur: .6 });
  if (st.F && st.F.puerta > 0) O('clic', T.abre, X.ROLL_FIN[0] + 6, 22, X.ROLL_FIN[1] - 4, { col: '#ffe9b0', k: .45, dur: .5 });
  O('¡TSSSS!', T.saltoR[1], X.FUEGO_R[0] + 10, 70, X.FUEGO_R[1] - 4, { col: '#eef4ff', k: .8, dur: 1.1, sube: 30 });
  O('¡FUUUM!', K.llama + .02, X.INICIO[0], 40, X.INICIO[1] - 4, { col: '#9cc8ff', k: .9, dur: .7 });
  O('clic', T.cierra, X.MIRA_T[0] - 20, 60, X.MIRA_T[1] - 4, { col: '#ffe9b0', k: .5, dur: .5 });
  O('¡PLAF!', T.plaf, X.TANQUE[0], X.TANQUE[1] + 40, X.TANQUE[2] - 70, { col: '#e8f4ff', k: 1.1, dur: .9, bote: true });
  if (t > T.plaf && t < T.plaf + 1.2 && typeof onoDN === 'function') { const e = t - T.plaf, D = X.TANQUE, p = PJ(D[0], -(D[1] + 10), D[2] - 56), s = PS(D[2] - 56); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 22; i++) { const an = -PI * (.1 + .8 * hsh(i, 9)), v = (90 + 160 * hsh(i, 10)) * s * U, q = toPx(p); ctx.fillStyle = `rgba(220,240,255,${.85 * (1 - e / 1.2)})`; ctx.fillRect(q[0] + Math.cos(an) * v * e, q[1] + Math.sin(an) * v * e + 420 * s * U * e * e, Math.max(2, 3 * s * U), Math.max(2, 3 * s * U)); } ctx.restore(); T0(); }
  O('¡CRRRAC!', T.deposito.cruje, X.TANQUE[0], 240, X.TANQUE[2] - 70, { col: '#d8e0ea', k: .9, dur: .9, tiembla: true });
  if (st.C3 && t >= T.cuec3 - .05 && t < Math.min(T.cuec3 + 2.4, AVCUP.puerta) && typeof kitCuecAV === 'function') { const c = st.C3; kitCuecAV(t, T.cuec3, c.x, (c.y || 0) + 48, c.z, { txt: '...Cuec.', dur: 2.4, lado: -1, k: .9 }); }
  else if (!st.C3 && t >= T.cuec3 && t < Math.min(T.cuec3 + 2.4, AVCUP.puerta) && typeof kitCuecAV === 'function') kitCuecAV(t, T.cuec3, X.FUEGO_C[0], 48, X.FUEGO_C[1], { txt: '...Cuec.', dur: 2.4, lado: -1, k: .9 }); }

/* =========================== LA PLANTA 100: ARDEN LAS BOBINAS =========================== */
/* el Club a oscuras: la pared de botellas alrededor del nicho abierto (pintada una vez), la moqueta; la máquina de K3 (maquinaVozAV) ardiendo */
const CUP_TEX_AV = {};
function cupEstantesTexAV() { if (CUP_TEX_AV.est) return CUP_TEX_AV.est; const T = tex(900, 420, 2), g = T.g, r = mulberry32(6901);
  g.fillStyle = 'rgb(30,20,18)'; g.fillRect(0, 0, 900, 420); for (let y = 40; y < 420; y += 92) { g.fillStyle = 'rgb(58,38,28)'; g.fillRect(0, y + 70, 900, 8); g.fillStyle = 'rgba(255,220,170,.08)'; g.fillRect(0, y + 70, 900, 2);
    for (let x = 6; x < 894;) { const w = 9 + r() * 9, h = 34 + r() * 30, c = [[60, 90, 60], [110, 60, 30], [70, 50, 80], [140, 120, 70], [40, 60, 90]][Math.floor(r() * 5)]; g.fillStyle = cssc(c, .85); g.fillRect(x, y + 70 - h, w, h); g.fillRect(x + w * .3, y + 70 - h - 10, w * .4, 11);
      g.fillStyle = 'rgba(255,240,210,.22)'; g.fillRect(x + w * .2, y + 70 - h + 4, 1.6, h - 8); x += w + 2 + r() * 5; } }
  g.fillStyle = 'rgb(176,140,70)'; g.font = '700 24px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('CLUB SINERGIA · 1962', 450, 26); if (typeof wcTex === 'function') wcTex(g, T.c.width, T.c.height, .2, .2); return CUP_TEX_AV.est = T; }
function cupMoquetaTexAV() { if (CUP_TEX_AV.moq) return CUP_TEX_AV.moq; const T = tex(800, 600, 1), g = T.g, r = mulberry32(6902); g.fillStyle = 'rgb(66,22,26)'; g.fillRect(0, 0, 800, 600);
  for (let y = 0; y < 600; y += 40) for (let x = (y / 40 % 2) * 20; x < 800; x += 40) { g.fillStyle = 'rgba(120,70,40,.25)'; g.beginPath(); g.moveTo(x, y + 10); g.lineTo(x + 10, y); g.lineTo(x + 20, y + 10); g.lineTo(x + 10, y + 20); g.closePath(); g.fill(); }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < .5 ? '20,6,8' : '110,50,46'},.25)`; g.fillRect(r() * 800, r() * 600, 2, 2); } return CUP_TEX_AV.moq = T; }
/* el fuego de la máquina: la chispa que baja del tejado por el cable, las llamas de la cinta y el humo bajo el techo; (MX, Z): el pie del espejo */
function cupCienFuegoAV(t, MX, Z, baja, arde, apaga, humo = 1) { const NH = 292;
  if (baja > 0 && baja < 1) { const p = PJ(MX - 40, -(NH + 34 - 84 * baja), Z + 60), s = PS(Z); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 30 * s); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(.3, 'rgba(255,170,60,.7)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 30 * s, p[1] - 30 * s, 60 * s, 60 * s); ctx.restore(); }
  if (arde > .05) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { const x = MX - 90 + hsh(i, 4) * 180, h = (20 + 50 * hsh(i, 5)) * arde * (1 - .6 * apaga); if (typeof ktLlamaAV === 'function') ktLlamaAV(t, x, 120 + hsh(i, 6) * 20, Z + 28, h, 8, .4 + .4 * arde, i); } ctx.restore(); }
  { const a = arde * .6 * humo; if (a > .02) for (let i = 0; i < 6; i++) { const q = PJ(MX + (hsh(i, 1) - .5) * 400 + Math.sin(t * .3 + i) * 40, -(250 + hsh(i, 2) * 60), Z - 40), r = (120 + 80 * hsh(i, 3)) * PS(Z), g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); g.addColorStop(0, `rgba(30,26,28,${a})`); g.addColorStop(1, 'rgba(30,26,28,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); } } }
/* sus luces (en la capa de luz: la chispa y el fuego de la cinta) */
function cupCienLucesAV(MX, Z, baja, arde, apaga) { if (baja > 0 && baja < 1) { const p = PJ(MX - 40, -(326 - 84 * baja), Z + 60); LGT(p[0], p[1], 200 * PS(Z), '255,170,80', .5); }
  if (arde > .05) { const c = PJ(MX, -150, Z + 30); LGT(c[0], c[1], 500 * PS(Z), '255,150,60', .45 * arde * (1 - .7 * apaga)); } }
/* LA PLANTA 100 DE F4 (cienClubAV: el Club con la máquina en el extremo izquierdo de la botellería, CIE_AV.MAQ, el espejo abierto contra la pared
   lateral, la barra desde x −390); si no está, la nuestra de respaldo (la pared de botellas, la moqueta y la máquina en (0, 1300)). Las cámaras
   se dan respecto al pie del espejo y se mueven con él */
function cupCienAV(t, T, P) { const K = AVCUP, u = P.u, e = sm(u), C = cupCamAV, M = (A, B) => cupMezclaCamAV(A, B, e);
  const club = typeof cienClubAV === 'function' && typeof CIE_AV !== 'undefined' && Array.isArray(CIE_AV.MAQ), MX = club ? CIE_AV.MAQ[0] : 0, Z = club ? CIE_AV.MAQ[1] : 1300, dz = Z - 1300;
  const c = (cx, ch, cz, x, h, z, ps, sx, sy) => C(cx + MX, ch, cz + dz, x + MX, h, z + dz, ps, sx, sy);
  const cams = { cien1: club ? M(C(-410, 34, 760, MX, 130, Z + 30, 1.7, -40, -60), C(-418, 32, 800, MX, 130, Z + 30, 1.95, -40, -60)) : M(c(0, 140, 560, 0, 140, 1330, 1.2, 0, 10), c(0, 140, 580, 0, 140, 1330, 1.35, 0, 10)),
    cien2: M(c(0, 156, 1130, 0, 156, 1330, 3.4, 0, 30), c(0, 156, 1140, 0, 156, 1330, 3.8, 0, 30)),
    cien3: M(c(-40, 80, 1170, -40, 74, 1330, 5.0, 0, 0), c(-40, 80, 1176, -40, 74, 1330, 5.4, 0, 0)), cien4: M(c(0, 231, 1170, 0, 231, 1330, 5.4, 0, 0), c(0, 231, 1180, 0, 231, 1330, 7.6, 0, 0)),
    cien5: M(c(0, 92, 1160, 0, 85, 1330, 5.0, 0, -30), c(0, 90, 1180, 0, 85, 1330, 7.2, 0, -20)) };
  camSet(cams[P.n] || cams.cien1); SHX = SHY = 0; T0();
  /* el fuego baja del tejado por el cable (TEJADO · CONSOLA) y prende la cinta; la máquina se muere con la voz */
  const b0 = K.bobinas, baja = seg(t, b0 + .2, b0 + 1.5), arde = sm(seg(t, b0 + 1.2, K.muere3 + .6)), apaga = seg(t, K.nadie, K.nadie + 2.5), muere = K.muere1 - .3, mD = Math.max(4, K.nadie + 1.4 - muere), menos = P.n === 'cien1' ? .1 : P.n === 'cien4' ? .65 : .5, humo = P.n === 'cien1' || P.n === 'cien2' ? 1 : .3;
  let R = null;
  if (club) { fill('#05040a');
    R = cienClubAV(t, { maq: { espejo: .82, arde, muere, muereDur: mD }, rojo: 1, items: put_ => put_(Z - 1, () => cupCienFuegoAV(t, MX, Z, baja, arde, apaga, humo)), fx: () => { cupCienLucesAV(MX, Z, baja, arde, apaga); cupLuzMenosAV(menos); } });
    lightsComp(1); }
  else { fill('#000'); lightsBegin(); T0();
    const ES = cupEstantesTexAV(), NW = 131, NH = 292; hplane(cupMoquetaTexAV(), -900, 900, 600, Z, 0);
    for (const [x0, x1, y0, y1] of [[-900, -NW, -420, 0], [NW, 900, -420, 0], [-NW, NW, -420, -NH]]) { const P3 = poly3([[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]]); if (P3) { ctx.save(); ctx.clip(P3); const a = PJ(-900, -420, Z), b = PJ(900, 0, Z); ctx.drawImage(ES.c, a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); } }
    if (typeof maquinaVozAV === 'function') R = maquinaVozAV(t, 0, 0, Z, { espejo: 1, arde, muere, muereDur: mD });
    else { const a = PJ(-105, -250, Z + 30), b = PJ(105, 0, Z + 30); ctx.fillStyle = 'rgb(40,48,46)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); const o = PJ(0, -231, Z + 30); ctx.fillStyle = `rgba(255,40,30,${1 - seg(t, K.nadie, K.nadie + 1)})`; ctx.beginPath(); ctx.arc(o[0], o[1], 9 * PS(Z), 0, TAU); ctx.fill(); POS.megafonia = toPx(o)[1]; }
    cupCienFuegoAV(t, MX, Z, baja, arde, apaga, humo); cupCienLucesAV(MX, Z, baja, arde, apaga);
    cupLuzMenosAV(menos); ssVeil('90,70,80', .3); lightsComp(0); lightsComp(1); }
  if (P.n !== 'cien1' && P.n !== 'cien4' && R) POS.megafonia = H * .18;
  return R; }

/* =========================== REJILLA DE LEJOS: LA FLOR DE TINTA =========================== */
/* EL MUNDO DE FUERA (la Torre por fuera, la ciudad, la caída): la Torre es una caja de 100 plantas de 380 cm, con el tejado en y = 0 (y crece
   hacia abajo, como en el motor); la fachada del depósito es el plano x = CUP_X_AV.FACH. Las ventanas se pintan cada cuadro, solo las que se ven */
const CUP_TORRE_AV = { X0: -1514, X1: 1514, Z0: -900, Z1: 1700, PISO: 380, PISOS: 100, BAHIA: 150 };
function cupCieloNocheAV(t, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(6,8,14)'); g.addColorStop(.55, 'rgb(20,24,36)'); g.addColorStop(1, 'rgb(40,44,60)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 8; i++) { const xx = ((hsh(i, 1) * 1.4 - .2) * W + t * 8 * (1 + hsh(i, 2))) % (W * 1.4) - W * .2, yy = H * (.08 + hsh(i, 3) * .5), rw = W * (.25 + hsh(i, 4) * .3), gc = ctx.createRadialGradient(xx, yy, 0, xx, yy, rw); gc.addColorStop(0, 'rgba(60,66,86,.3)'); gc.addColorStop(1, 'rgba(60,66,86,0)'); ctx.save(); ctx.translate(xx, yy); ctx.scale(1, .3); ctx.translate(-xx, -yy); ctx.fillStyle = gc; ctx.fillRect(xx - rw, yy - rw, 2 * rw, 2 * rw); ctx.restore(); }
  /* la ciudad, abajo y lejos (la de K3, si está) */ const Cc = typeof ktCiudadAV === 'function' ? ktCiudadAV() : null; if (Cc && o.ciudad !== false) { const hz = o.hz ?? H * .72; ctx.globalAlpha = o.ciudadA ?? .9; ctx.drawImage(Cc.lit, 0, Cc.H * .25, Cc.W, Cc.H * .75, -W * .15, hz, W * 1.3, Math.max(10, H - hz + H * .05)); ctx.globalAlpha = 1; }
  if (o.glow) { const [gx, gy, gr, ga] = o.glow; const gg = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr); gg.addColorStop(0, `rgba(255,170,80,${ga})`); gg.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0(); }
/* la Torre (las dos caras que ven nuestras cámaras: la de delante, z = Z0, y la del depósito, x = X1) con sus ventanas encendidas */
function cupTorreCarasAV(t, o = {}) { const K = CUP_TORRE_AV, yMax = K.PISO * K.PISOS, apag = o.apagadas ?? 0;
  const cara = (pts, col) => { const P = poly3(pts); if (P) { ctx.fillStyle = col; ctx.fill(P); } };
  cara([[K.X0, 0, K.Z0], [K.X1, 0, K.Z0], [K.X1, yMax, K.Z0], [K.X0, yMax, K.Z0]], 'rgb(30,34,46)');
  if (CAM.x > K.X1) cara([[K.X1, 0, K.Z0], [K.X1, 0, K.Z1], [K.X1, yMax, K.Z1], [K.X1, yMax, K.Z0]], 'rgb(22,25,36)');
  /* los pisos que se ven: del borde de arriba de la pantalla al de abajo (a la profundidad media de la cara) */
  const zM = CAM.x > K.X1 ? Math.max(CAM.z + 60, K.Z1) : K.Z0, s = Math.min(PS(zM), PS(K.Z0)), yTop = CAM.y + (-(H / 2) / U - CAM.ty) / s, yBot = CAM.y + ((H / 2) / U - CAM.ty) / s, f0 = clamp(Math.floor(yTop / K.PISO) - 1, 0, K.PISOS), f1 = clamp(Math.ceil(yBot / K.PISO) + 1, 0, K.PISOS);
  const paso = Math.max(1, Math.round(1.2 / Math.max(.02, K.PISO * s / 40)));
  for (let f = f0; f < f1; f += paso) { const y0 = f * K.PISO + 70, y1 = y0 + 220;
    /* la cara de delante */ for (let x = K.X0 + 60; x < K.X1 - 100; x += K.BAHIA) { const lit = hsh(f * .37 + x * .011, 3.1) < .55 && hsh(f, x) > apag, a = PJ(x, y0, K.Z0 - 1), b = PJ(x + 110, y1, K.Z0 - 1); if (b[0] < -(W / 2) / U - 50 || a[0] > (W / 2) / U + 50) continue; ctx.fillStyle = lit ? (hsh(f, x * .3) < .1 ? 'rgb(240,214,160)' : 'rgb(190,206,232)') : 'rgb(40,46,62)'; ctx.fillRect(a[0], a[1], Math.max(.6 / U, b[0] - a[0]), Math.max(.6 / U, b[1] - a[1])); }
    /* la del depósito, en perspectiva */ if (CAM.x > K.X1) for (let z = K.Z0 + 60; z < K.Z1 - 100; z += K.BAHIA) { if (z - CAM.z < 30) continue; const lit = hsh(f * .41 + z * .013, 4.7) < .55 && hsh(f + 7, z) > apag, Q = poly3([[K.X1 + 1, y0, z], [K.X1 + 1, y0, z + 110], [K.X1 + 1, y1, z + 110], [K.X1 + 1, y1, z]]); if (!Q) continue; ctx.fillStyle = lit ? 'rgb(150,168,198)' : 'rgb(36,40,56)'; ctx.fill(Q); if (PS(z) * U > 1.5) { ctx.strokeStyle = 'rgba(20,22,30,.85)'; ctx.lineWidth = Math.max(1 / U, 7 * PS(z)); ctx.stroke(Q); { const m0 = PJ(K.X1 + 1.5, (y0 + y1) / 2, z), m1 = PJ(K.X1 + 1.5, (y0 + y1) / 2, z + 110); ctx.lineWidth = Math.max(1 / U, 4 * PS(z)); ctx.beginPath(); ctx.moveTo(m0[0], m0[1]); ctx.lineTo(m1[0], m1[1]); ctx.stroke(); } if (lit) { const G = poly3([[K.X1 + 1.6, y0 + 10, z + 10], [K.X1 + 1.6, y0 + 10, z + 40], [K.X1 + 1.6, y1 - 10, z + 30], [K.X1 + 1.6, y1 - 10, z + 6]]); if (G) { ctx.fillStyle = 'rgba(230,240,255,.18)'; ctx.fill(G); } } } }
    /* la línea del forjado */ const A = PJ(K.X0, y0 - 70, K.Z0 - 1), B = PJ(K.X1, y0 - 70, K.Z0 - 1); ctx.fillStyle = 'rgb(50,54,68)'; ctx.fillRect(A[0], A[1], B[0] - A[0], Math.max(.6 / U, 12 * PS(K.Z0))); }
  /* el rótulo SINERGIA de arriba (en la cara de delante) */ { const p = PJ(0, 200, K.Z0 - 2), s2 = PS(K.Z0); if (s2 * U > .02) { ctx.fillStyle = 'rgba(214,226,246,.9)'; ctx.font = `${Math.max(2, 150 * s2)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SINERGIA', p[0], p[1]); } } }
/* lo que queda de la cúpula ardiendo en lo alto (visto desde fuera, por encima del borde del tejado) */
function cupCimaArdeAV(t, T, k = 1) { const e = t - T.explosion; if (e < 0) return; const s = PS(900), c = PJ(0, -180, 900), a = clamp(1 - e / 60) * k;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const x = -500 + hsh(i, 1) * 1000, h = (120 + 220 * hsh(i, 2)) * (.8 + .2 * Math.sin(t * 9 + i)), p = PJ(x, 0, 900), w = (60 + 40 * hsh(i, 3)) * s, g = ctx.createLinearGradient(0, p[1], 0, p[1] - h * s); g.addColorStop(0, `rgba(255,200,110,${.7 * a})`); g.addColorStop(1, 'rgba(255,90,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p[0], p[1] - h * s / 2, w / 2, h * s / 2, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); LGT(c[0], c[1], 1800 * s, '255,150,60', .45 * a);
  for (let i = 0; i < 12; i++) { const u = ((t * .05 + i / 12) % 1), q = PJ(-200 + hsh(i, 5) * 400 + u * 900, -(300 + u * 5000), 900), r = (300 + u * 1400) * s, g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); g.addColorStop(0, `rgba(24,22,26,${.6 * (1 - u) * a})`); g.addColorStop(1, 'rgba(24,22,26,0)'); ctx.fillStyle = g; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); } }
/* LA FLOR: los pétalos de chispas y los folios ardiendo que suben y caen, alrededor de lo alto de la Torre (en el mundo) */
function cupFlorAV(t, T, k = 1) { const e = t - T.explosion; if (e < 0 || e > 9) return; const E = [0, -260, 900], s0 = PS(900);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rf = (700 + 3000 * (1 - Math.exp(-e * 2.2))) * s0 * k, al = clamp(1 - e / 5), c = PJ(E[0], E[1], E[2]);
  if (al > 0) { const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], rf); g.addColorStop(0, `rgba(255,250,230,${al})`); g.addColorStop(.25, `rgba(255,200,110,${al * .85})`); g.addColorStop(.6, `rgba(230,90,30,${al * .4})`); g.addColorStop(1, 'rgba(120,30,10,0)'); ctx.fillStyle = g; ctx.fillRect(c[0] - rf, c[1] - rf, 2 * rf, 2 * rf); }
  for (let i = 0; i < 320; i++) { const h = n => hsh(i, 700 + n), pet = Math.floor(h(1) * 13), an = -PI / 2 + (pet - 6) * .26 + (h(2) - .5) * .12, v = (1400 + 3800 * h(3)) * k, ee = Math.min(e, 5), dd = v * (1 - Math.exp(-ee * 1.1)) / 1.1, px = E[0] + Math.cos(an) * dd, py = E[1] + Math.sin(an) * dd + 300 * ee * ee, life = clamp(1 - e / (3 + 3 * h(5)));
    if (life <= 0) continue; const p = PJ(px, py, E[2]), q = PJ(px - Math.cos(an) * 60, py - Math.sin(an) * 60 + 120 * ee, E[2]), col = life > .6 ? '255,250,220' : life > .3 ? '255,200,90' : '255,120,40'; ctx.strokeStyle = `rgba(${col},${life})`; ctx.lineWidth = Math.max(1.4 / U, 12 * s0); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
  for (let i = 0; i < 60; i++) { const h = n => hsh(i, 800 + n), u = clamp(e / (5 + 4 * h(1))), x = E[0] + (h(2) - .5) * 3000 * Math.min(1, e) + Math.sin(e * 1.3 + i) * 200, y = E[1] - 2400 * Math.sin(Math.min(1, e / 1.5) * PI / 2) * h(3) + u * u * 5000, p = PJ(x, y, E[2] + (h(4) - .5) * 600), sp = PS(E[2]);
    if (u >= 1) continue; ctx.fillStyle = u < .6 ? `rgba(255,${150 + 80 * h(5) | 0},70,${1 - u})` : `rgba(80,60,50,${1 - u})`; ctx.fillRect(p[0], p[1], Math.max(1 / U, 22 * sp), Math.max(1 / U, 28 * sp)); }
  ctx.restore(); }
/* el plano de Rejilla: la Torre entera de lejos, la ciudad, y la flor de tinta en lo alto */
function cupCiudadAV(t, T, P) { const e = sm(P.u), cam = cupMezclaCamAV(cupCamAV(-2600, -1500, -40000, 0, -1500, -900, .064, 0, 40), cupCamAV(-2500, -1400, -40000, 0, -1700, -900, .07, 0, 40), e); camSet(cam); fill('#000'); lightsBegin(); T0(); SHX = SHY = 0;
  const top = toPx(PJ(0, -260, 900)), ee = t - T.explosion; cupCieloNocheAV(t, { hz: H * .62, ciudadA: 1, glow: ee > 0 ? [top[0], top[1], H * (.4 + .3 * clamp(ee / 2)), .45 * clamp(1 - ee / 8)] : null });
  cupTorreCarasAV(t, {}); cupCimaArdeAV(t, T, 1.4); cupFlorAV(t, T, 1.9); ssVeil('70,80,110', .25); lightsComp(0); lightsComp(1); if (typeof lluviaTN === 'function') lluviaTN(t, 1, { viento: .18, a: .55 }); }

/* =========================== EL FOLIO QUE ARDE (inserto) =========================== */
/* un folio de la copia de Almagre (la plaza en gris, con su rótulo de máquina) que baja ardiendo en la lluvia, se apaga y cae en un charco */
function cupFolioTexAV() { if (CUP_TEX_AV.folio) return CUP_TEX_AV.folio; const w = 420, h = 594, c = mk(w, h), g = c.getContext('2d'), r = mulberry32(6903);
  g.fillStyle = 'rgb(240,238,232)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(40,40,48,.85)'; g.font = '700 22px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('COPIANDO ALMAGRE', w / 2, 44); g.font = '700 40px "Space Mono", monospace'; g.fillText('99 %', w / 2, 92);
  /* la plaza, fotocopiada: la torre del reloj, los tejados, la fuente */
  g.fillStyle = 'rgba(70,70,78,.75)'; g.fillRect(70, 140, 280, 4); for (let i = 0; i < 7; i++) { const x = 60 + i * 44, hh = 70 + r() * 60; g.fillRect(x, 330 - hh, 40, hh); g.beginPath(); g.moveTo(x - 4, 330 - hh); g.lineTo(x + 20, 300 - hh); g.lineTo(x + 44, 330 - hh); g.fill(); }
  g.fillRect(190, 150, 46, 180); g.beginPath(); g.arc(213, 190, 16, 0, TAU); g.fillStyle = 'rgba(220,220,214,.9)'; g.fill(); g.fillStyle = 'rgba(70,70,78,.75)'; g.fillRect(100, 400, 220, 30); g.beginPath(); g.ellipse(210, 400, 110, 22, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(70,70,78,.4)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.moveTo(0, r() * h); g.lineTo(w, r() * h); g.stroke(); }
  g.fillStyle = 'rgba(40,40,48,.7)'; g.font = '16px "Space Mono", monospace'; g.fillText('ORIGINAL: AL ARCHIVO', w / 2, 500); g.fillText('SINERGIA S.A. · DIRECCIÓN', w / 2, 528); return CUP_TEX_AV.folio = c; }
function cupFolioAV(t, T, P) { const u = P.u, c = cupFolioTexAV(), e = t - P.a, d = P.b - P.a; fill('rgb(10,10,16)'); SHX = SHY = 0; T0(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el fondo: la lluvia y las luces del fuego, desenfocadas (redondeles) */
  for (let i = 0; i < 18; i++) { const x = hsh(i, 1) * W, y = hsh(i, 2) * H * .8, r = H * (.03 + hsh(i, 3) * .07), g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,${140 + 80 * hsh(i, 4) | 0},70,${.25 * (1 - u * .6)})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  /* el charco de abajo */ const yc = H * .9; ctx.fillStyle = 'rgba(40,46,62,.9)'; ctx.fillRect(0, yc, W, H - yc); for (let i = 0; i < 9; i++) { const ph = (t * .9 + i / 9) % 1, x = hsh(Math.floor(t * .9 + i / 9), i) * W; ctx.strokeStyle = `rgba(200,214,236,${.4 * (1 - ph)})`; ctx.lineWidth = Math.max(1, H / 600); ctx.beginPath(); ctx.ellipse(x, yc + H * .04, ph * H * .06, ph * H * .012, 0, 0, TAU); ctx.stroke(); }
  /* el folio: baja meciéndose; el borde quemado avanza; la lluvia lo apaga (sale humo); toca el agua */
  const fy = lerp(H * .3, yc - H * .16, sm(u)), fx = W * .5 + Math.sin(e * 1.8) * W * .08, rot = Math.sin(e * 1.5) * .35, fw = H * .42, fh = fw * 1.414, quema = clamp(.15 + u * .55), apaga = seg(u, .55, .85);
  ctx.save(); ctx.translate(fx, fy); ctx.rotate(rot); ctx.scale(1, .55 + .45 * Math.abs(Math.cos(e * 1.1))); const path = new Path2D(); const N = 48;
  for (let i = 0; i <= N; i++) { const a = i / N * TAU, bx = Math.cos(a) * fw * .62, by = Math.sin(a) * fh * .62, x = clamp(bx, -fw / 2, fw / 2), y = clamp(by, -fh / 2, fh / 2), m = 1 - quema * (.55 + .45 * N2(i * .7, 3.3)) * (.6 + .4 * Math.sin(a * 3 + 1)); i ? path.lineTo(x * m, y * m) : path.moveTo(x * m, y * m); }
  ctx.save(); ctx.clip(path); ctx.drawImage(c, -fw / 2, -fh / 2, fw, fh); const gq = ctx.createRadialGradient(0, 0, fw * .2, 0, 0, fw * .75); gq.addColorStop(0, 'rgba(60,40,20,0)'); gq.addColorStop(1, `rgba(40,24,12,${.6 + .3 * quema})`); ctx.fillStyle = gq; ctx.fillRect(-fw, -fh, 2 * fw, 2 * fh); ctx.restore();
  ctx.lineWidth = Math.max(2, H / 180); ctx.strokeStyle = `rgba(255,${150 + 60 * Math.sin(t * 20) | 0},60,${1 - apaga})`; ctx.stroke(path); ctx.strokeStyle = `rgba(30,20,16,${.8})`; ctx.lineWidth = Math.max(1, H / 400); ctx.stroke(path);
  ctx.restore(); if (apaga > 0) for (let i = 0; i < 8; i++) { const ph = ((t * .7 + i / 8) % 1), x = fx + (hsh(i, 9) - .5) * fw, y = fy - ph * H * .3, r = H * (.02 + ph * .06), g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(200,200,206,${.3 * apaga * (1 - ph)})`); g.addColorStop(1, 'rgba(200,200,206,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  ctx.restore(); T0(); if (typeof lluviaTN === 'function') lluviaTN(t, 1.1, { viento: .12, a: .75 }); }

/* =========================== LA CAÍDA POR LA FACHADA, Y EL GRAN SIFÓN =========================== */
/* cuánto han caído (cm, hacia abajo desde el borde del tejado) y dónde están → { x, y (abajo), z, sobre (encima del Gran Sifón) } */
function cupCaidaAV(t, T) { const X = CUP_X_AV, K = AVCUP, tau = Math.max(0, t - K.caen), lnd = T.sifon.recoge, y = tau * 300 + tau * tau * 160, sal = seg(t, lnd - 1.25, lnd), xs = X.FALL_X + (2500 - X.FALL_X) * (1 - (1 - sal) * (1 - sal));
  if (t < lnd) return { x: xs, y, z: lerp(X.FALL_Z, 1299, sm(sal)), sobre: false }; const S = cupSifonPosAV(t, T); return { x: S.x - 200, y: -(S.yy + 246 * .99) , z: S.z - 1, sobre: true }; }
/* el Gran Sifón: sube desde abajo, se pone debajo de ellos y se los lleva → { x, yy (altura, hacia arriba), z } */
function cupSifonPosAV(t, T) { const K = AVCUP, lnd = T.sifon.recoge, tau = lnd - K.caen, yL = tau * 300 + tau * tau * 160, yyL = -yL - 246, a = seg(t, K.sifon - 1.2, lnd), e = 1 - Math.pow(1 - a, 3), d = Math.max(0, t - lnd);
  const bota = t > lnd && t < lnd + 1.2 ? -Math.exp(-(t - lnd) * 4) * Math.sin((t - lnd) * 16) * 40 : 0; return { x: lerp(4200, 2700, e) + d * 160, yy: lerp(yyL - 2400, yyL, e) + d * 46 + bota, z: 1300 }; }
/* Ramiro (empapado, con el farol) de pie sobre la Copia, que hace de tabla */
function cupSurfistasAV(put_, t, T, F, o = {}) { const X = CUP_X_AV, K = AVCUP, rot = o.rot ?? -.35, sobre = F.sobre, h = -F.y, zz = F.z;
  /* la tabla */ if (typeof copiaCV === 'function') copiaCV(put_, t, F.x - 27, zz + .5, { flip: false, y: h, rot: sobre ? PI / 2 : PI / 2 + rot, mojada: 1, gotas: 1, shadow: false });
  const R = { x: F.x + (sobre ? -4 : Math.sin(rot) * 10), y: h + (sobre ? 8 : 10), z: zz - .5, p: sobre ? (t > K.estanque - .3 ? 'stand' : 'sit') : (Math.floor(t * 3) % 2 ? 'crouch' : 'guard'), eye: sobre ? 'o' : 'f', flip: false, moj: true, farol: sobre ? 'pecho' : 'mano', rot: sobre ? 0 : rot * .6, lluviaF: 1 };
  if (typeof ramiroMojadoAV === 'function') ramiroMojadoAV(put_, t, R.x, R.z, { y: R.y, p: R.farol === 'mano' ? 'farol' : R.p, flip: false, eye: R.eye, rot: R.rot, farol: R.farol === 'mano', piloto: { salta: 1, lluvia: 1 }, lluvia: 1, charco: 0, shadow: false });
  else if (typeof ramDueloTN === 'function') ramDueloTN(put_, t, R.x, R.y, R.z, { p: R.p, wet: true, rot: R.rot, shadow: false });
  if (R.farol === 'pecho') cupFarolPechoAV(put_, t, R); return R; }
/* la cascada por la fachada: la lámina que baja pegada a la pared, con su espuma (en el mundo) */
function cupCascadaAV(t, yA, yB, zc = 960, ancho = 300) { const X = CUP_X_AV; if (CAM.x < X.FACH) return; ctx.save(); ctx.lineCap = 'round';
  /* la lámina: dos velos de agua, uno pegado a la pared y otro un poco fuera, y la espuma en el borde de arriba */
  for (const [dx, al] of [[4, .22], [30, .16]]) { const P = poly3([[X.FACH + dx, yA, zc - ancho / 2], [X.FACH + dx, yA, zc + ancho / 2], [X.FACH + dx, yB, zc + ancho / 2], [X.FACH + dx, yB, zc - ancho / 2]]); if (P) { ctx.fillStyle = `rgba(190,216,242,${al})`; ctx.fill(P); } }
  { const P = poly3([[X.FACH - 4, yA - 70, zc - ancho / 2], [X.FACH - 4, yA - 70, zc + ancho / 2], [X.FACH + 40, yA + 60, zc + ancho / 2], [X.FACH + 40, yA + 60, zc - ancho / 2]]); if (P) { ctx.fillStyle = 'rgba(230,242,252,.5)'; ctx.fill(P); } }
  for (let i = 0; i < 46; i++) { const z = zc + (hsh(i, 1) - .5) * ancho, x = X.FACH + 6 + hsh(i, 2) * 50, L = 300 + hsh(i, 3) * 500, ph = ((t * (1.6 + hsh(i, 4)) + hsh(i, 5)) % 1), ys = yA + ph * (yB - yA) * .02 + ((t * 2600 + hsh(i, 6) * 8000) % Math.max(1, yB - yA));
    if (z - CAM.z < 30) continue; const a = PJ(x, ys, z), b = PJ(x + 4, ys + L, z); ctx.strokeStyle = `rgba(206,228,248,${.25 + .35 * hsh(i, 7)})`; ctx.lineWidth = Math.max(1.6 / U, (6 + 10 * hsh(i, 8)) * PS(z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.restore(); }
/* la lluvia vista cayendo con ellos: las gotas suben */
function cupLluviaSubeAV(t, k = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(210,222,240,${.45 * k})`; ctx.lineWidth = Math.max(1, H / 900); ctx.beginPath();
  for (let i = 0; i < 160; i++) { const x = hsh(i, 1) * W * 1.1 - W * .05, y = H * 1.1 - ((t * H * (1.2 + hsh(i, 2) * .6) + hsh(i, 3) * H * 1.2) % (H * 1.2)), L = H * (.04 + hsh(i, 4) * .05); ctx.moveTo(x, y); ctx.lineTo(x + L * .12, y + L); } ctx.stroke(); ctx.restore(); T0(); }
function cupCaeAV(t, T, P) { const K = AVCUP, X = CUP_X_AV, u = P.u, e = sm(u), C = cupCamAV, F = cupCaidaAV(t, T), S = cupSifonPosAV(t, T), M = (A, B) => cupMezclaCamAV(A, B, e), sobre = F.sobre;
  let cam; switch (P.n) {
    case 'torre_cae': cam = C(3300, -F.y - 60 + 300 * (1 - e), -1500, X.FALL_X, -F.y - 60, X.FALL_Z, 1.0 + .3 * e, -260, 60); break;
    case 'surf': cam = C(F.x + 1400, -F.y + 30, 200, F.x, -F.y + 20, X.FALL_Z, 2.6 + .5 * e, -200, 10); break;
    case 'sifon': cam = M(C(F.x + 60, -F.y + 30, 900, F.x + 40, -F.y + 10, 1250, 3.2, 0, 10), C(F.x + 60, -F.y + 30, 910, F.x + 40, -F.y + 10, 1250, 3.6, 0, 10)); break;
    case 'conde': { const cx = S.x - 609, cy = S.yy - 282; cam = M(C(cx + 40, cy + 20, S.z - 260, cx - 10, cy - 10, S.z, 9.0, 0, 60), C(cx + 30, cy + 20, S.z - 250, cx - 10, cy - 10, S.z, 9.8, 0, 60)); break; }
    case 'estanque': cam = M(C(F.x + 30, -F.y + 30, F.z - 230, F.x, -F.y + 24, F.z, 6.6, 30, 30), C(F.x + 30, -F.y + 30, F.z - 220, F.x, -F.y + 24, F.z, 7.2, 30, 30)); break;
    default: cam = M(C(S.x - 1500, S.yy / 2, -9000, 1900, S.yy / 2, 1300, .095, 0, 0), C(S.x - 1300, S.yy / 2, -9600, 2000, S.yy / 2, 1300, .085, 0, 0)); }
  camSet(cam); fill('#000'); lightsBegin(); T0(); SHX = SHY = 0;
  const top = toPx(PJ(0, -260, 900)); cupCieloNocheAV(t, { hz: H * .78, ciudadA: .8, glow: [top[0], top[1], H * .5, .22] });
  cupTorreCarasAV(t, {}); cupCimaArdeAV(t, T, 1);
  /* la cascada: desde el borde del tejado hasta muy abajo; se agota poco a poco */ cupCascadaAV(t, 0, 12000 + (t - K.caen) * 2600, X.FALL_Z, 320);
  const L = []; const pp = (z, f) => L.push([z, f]);
  if (t > K.sifon - 1.3 && typeof granSifonAV === 'function') pp(S.z, () => { const R = granSifonAV(t, S.x, S.yy, S.z, { k: .3, foco: P.n === 'sifon' ? .55 - .4 * e : .3, luz: 1 }); if (P.n === 'conde' && R && R.conde) POS.conde = toPx(PJ(R.conde[0], -R.conde[1] - 30, R.conde[2]))[1]; });
  cupSurfistasAV(pp, t, T, F, { rot: -.35 + .1 * Math.sin(t * 2.3) });
  L.sort((a, b) => b[0] - a[0]); for (const [, f] of L) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  /* ¡BOING! al caer en el Sifón */ if (typeof onoDN === 'function' && t > T.sifon.recoge && t < T.sifon.recoge + .9) onoDN('¡BOING!', t, T.sifon.recoge, F.x, -F.y + 40, F.z - 4, { col: '#9ff0c0', k: P.n === 'sifon' ? 2.2 : 1, dur: .9, bote: true });
  ssVeil('70,80,110', .3); lightsComp(0); lightsComp(1);
  if (P.n === 'surf' || P.n === 'torre_cae') cupLluviaSubeAV(t, P.n === 'surf' ? 1 : .6); else if (typeof lluviaTN === 'function') lluviaTN(t, 1, { viento: .2, a: .6 });
  if (P.n === 'conde' && POS.conde == null) POS.conde = H * .62; }

/* =========================== LA ESCENA =========================== */
LOAD_AV.push(['Llenando la cúpula de tinta…', () => { cupRedAV(); cupFolioTexAV(); cupEstantesTexAV(); cupMoquetaTexAV(); if (typeof ktCiudadAV === 'function') ktCiudadAV(); if (typeof ktSifonNocheAV === 'function') ktSifonNocheAV(); if (typeof DRX !== 'undefined' && !DRX.tjFloor && typeof tejadoPaint === 'function') tejadoPaint(); }]);
function sceneCupulaAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const K = AVCUP, T = cupTiemposAV(), P = cupPlanoAV(t, T);
  let res = null; try {
    if (P.tipo === 'cien') cupCienAV(t, T, P); else if (P.tipo === 'torre') cupCiudadAV(t, T, P); else if (P.tipo === 'folio') cupFolioAV(t, T, P); else if (P.tipo === 'cae') cupCaeAV(t, T, P);
    else res = cupTejadoAV(t, T, P);
  } finally { SHX = 0; SHY = 0; T0(); }
  /* los bocadillos: la cabeza de quien habla, cuando su plano no la marca solo */
  if (res && res.st) { const st = res.st, hp = (x, y, z) => toPx(PJ(x, -y, z))[1];
    if (st.Pi && st.Pi.z - CAM.z > 15) POS.octavo = hp(st.Pi.x, st.Pi.y + st.Pi.h, st.Pi.z);
    if (P.n === 'estasi') POS.copia = hp(1060, 300, 1060);
    if (P.n === 'contigo' && st.CO) POS.copia = hp(st.CO.x, 60, st.CO.z); }
  /* la luz: fría bajo la lluvia; caliente con el fuego; blanca en la explosión */
  const lla = cupLlamaAV(t, T), cal = P.tipo === 'cup' ? clamp(lla * 1.4) * (t < T.explosion ? 1 : clamp(1 - (t - T.explosion) / 10)) : 0;
  postFx(t, { tone: [236, 238, 252], vig: .5 });
  if (cal > .02 && P.tipo === 'cup') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = .18 * cal; ctx.fillStyle = 'rgb(255,150,70)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  /* EL SEGUNDO DE SILENCIO: el cuadro se queda casi blanco de calor, sin un ruido */
  const [s0, s1] = T.silencio; if (t >= s0 && t < s1) { const u = seg(t, s0, s1); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .1 + .25 * u; ctx.fillStyle = 'rgb(255,236,210)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
  /* los fundidos: entra desde la planta 100; sale a «Rejilla, sola» */
  fadeTo('#000', 1 - seg(t, K.A, K.A + .45)); fadeTo('#000', seg(t, K.END - 1.1, K.END - .05));
  /* entre la flor y el folio, y al ir a la planta 100: un parpadeo de negro */
  if (t >= K.bobinas && t < K.bobinas + .35) fadeTo('#000', .9 * (1 - seg(t, K.bobinas, K.bobinas + .35))); }

/* =====================================================================
   SKI · CAPÍTULO 2 «PRIMER CONTRATO» · ESCENAS 7–12 (agente D2): LA CENA, LA HUIDA, EL PUENTE, LO QUE QUEDA, EL SALTO Y LA TARJETA FINAL
   sceneCenaSK (SKCEN)   El sótano. La trampilla se abre y cae luz; los aldeanos bajan la escalera con antorchas de luciérnaga (la Seta Mayor
     delante, la guardia de amanitas, el rebozuelo con su cucharón, los níscalos). Plano y contraplano Mayor/SKI; «Pero firmaste.» y todos dan un
     paso; Pliego, bajito, desde el suelo. «Una. Huir.» · «¿Eso es legal?» · «No. Pero es rápido.»: SKI recoge a Pliego en brazos y ARRANCA.
   sceneHuidaSK (SKHUI)  La persecución por la aldea de noche, en diez tramos con su plano cada uno (nunca el mismo obstáculo dos veces):
     la puerta (travelling lateral) · de frente (SKI corre hacia la cámara: «¡Esto es una técnica!») · las amanitas: ESQUIVA, RUEDA por debajo
     de la lanza lanzando a Pliego por el aire, lo caza, y las dos lanzas chocan entre ellas · los baches (dos en uno, muy cerca: Pliego se queja)
     · «¡Huir es una técnica!» · las REDES de micelio desde un tejado: se enreda, forcejea, corta hacia arriba y la red les cae a los níscalos
     · el CUCHARÓN bumerán: lo esquiva, sonríe, y vuelve por detrás: ¡CLONC! «¡Ay!» y vuelve a la mano del cocinero · los sombreros: tres botes
     y se queda botando sin saber adónde («¡Izquierda! ¡No, mi izquierda!»: Pliego va al revés en sus brazos) · el callejón sin salida, de
     espaldas, frenazo, media vuelta: «¡Tu izquierda es mi derecha!» · EL HOMBRO: una amanita le alcanza, pausa de impacto, el éter brota y
     cubre (primer plano), Brusca tumba a la amanita de un cabezazo sin dejar de masticar, «Hombro izquierdo. Se anota.» · «¡Huir bien es un
     arte!» · el barranco de esporas y el puente de raíces (plano general).
   scenePuenteSK (SKPUE) El combate de verdad, en un puente estrecho (de uno en uno): esquiva · tajo horizontal al aire · tropiezo que desvía la
     lanza sin querer · estocada que paran y le empujan al borde · la segunda amanita salta por encima de la primera · tajo que se clava en las
     raíces (tirones) y al soltarse se cae de culo y la lanza pasa por encima · rueda bajo la lanza · tajo hacia arriba que le quita la lanza ·
     el golpe grande de arriba: PARADA LIMPIA (¡CLANG!, pausa de impacto larga) y CONTRA: la lanza en dos. SKI se queda mirando la espada (plano
     bajo con bandas de cine, esporas doradas): «...Oh.» Retrocede a la orilla, corta las raíces (tres ¡CRAC!) y el puente se descuelga: la
     guardia rebota en el barranco blando. Media vuelta: la Seta Mayor le espera con el contrato. Pliego lee el párrafo dos; Brusca se lo come.
   sceneQuedaSK (SKQUE)  Lo que queda: dos brillos en lo oscuro (las gafas) y el Hongo, sentado en el tronco, tejiendo. La bufanda («La cuarta»),
     que SKI lleva ya hasta el final. Los aldeanos al otro lado del barranco: «...Sopa.» SKI se sienta en una raíz con Pliego; el contrato nuevo
     se escribe en la lengua de Pliego, SKI firma sin leer y se lo quita a Brusca justo a tiempo.
   sceneSaltoSK (SKSAL2) El suelo brilla, Pliego se cierra de golpe (¡CLAC!), «Peligro.», caen: el túnel, el almacén (Pliego cae de tapa), el
     inventario, el INSERTO del frasco nuevo «Hombro izq.» (éter violeta, legible), y el desierto con algo enorme que nada bajo la arena.
   sceneFinSK (SKFIN)    La piedra tallada: ÉTER: 5 % · Se anota. y los créditos «2 · Primer contrato» (portada del capítulo 1, aquí con prefijo hui).
   Lo de los demás se llama con guarda y un respaldo sencillo: skiSK, monstruoSK, eterFxSK, espadaSK y lo nuevo de K (Pliego, la Seta Mayor,
   níscalos, amanitas, el rebozuelo, el Hongo) · aldeaSetasSK, sotanoContratosSK, puenteRaicesSK, desiertoAsomaSK, almacenSK, tunelMundosSK (E)
   · SON_SK (C). SKI lleva siempre la máscara, los parches del pecho y del antebrazo, el del HOMBRO desde la huida (ELENCO.huiSkiSK: el cuadro de
   K más el parche sellado en el hombro izquierdo y la bufanda) y la bufanda desde «La cuarta». Ayudas: hui…SK. Todo es función de t; sin ctx.filter.
   Publica huiTiemposSK() (los instantes de todo lo que suena), como gueTiemposSK del capítulo 1.
   ===================================================================== */

/* LOS SITIOS (cm; y hacia abajo, suelo 0; la cámara mira hacia +z). Los del sótano y el puente son los de E (21_setas.js: SOTANO_SK, PUENTE_SK),
   copiados de su cabecera para el respaldo; en la carga, huiSitiosSK los lee de sus objetos si existen.
   SÓTANO: x −620…620, z 0…1500, techo a 330; la escalera baja de la trampilla del techo (ESC_A = [x, alto, z]) al suelo (ESC_B); el escritorio
     de Pliego en MESA. SKI en SKI, Pliego a su lado en el suelo (la cadena ya rota), Brusca detrás; la Mayor se planta en MAY.
   ALDEA (de noche, la de la huida, propia: una calle larga para la persecución): la calle mayor corre por x en z 700; la calle de frente por z
     en x 0; el callejón en x 6000 (z 900…2300, sin salida); la casa de la Mayor en (−2400, 860); la cocina comunal en (4300, 1250); los
     sombreros para botar en z 700, x 4800/5150/5500.
   PUENTE: el barranco corre por z; las orillas acaban en x ±900; el puente de raíces cruza en z 800 de −900 a 900 (combeado 40 cm); el
     mar de esporas en y 760. En la orilla de allá: la Mayor (1260, 760), Brusca, el tronco del Hongo y la raíz donde se sienta SKI.
   (PUENTE_SK de E usa estos mismos números; si cambian, huiSitiosSK los lee en la carga, pero los tiempos de los rebotes que se publican
   para el sonido salen de SIMA antes de la carga: si E cambia SIMA, cámbiese aquí también.) */
const HUI_SK = {
  SOT: { SKI: [-40, 740], PLI: [60, 720], BRU: [230, 880], MAY: [-250, 760], ESC_A: [-420, 330, 420], ESC_B: [-420, 0, 860], TECHO: 330,
    X0: -620, X1: 620, Z0: 0, Z1: 1500, MESA: [120, 860], TRAMPA: [-480, -360, 360, 480] },
  ALD: { Z: 700, MAYOR: [-2400, 900], COCINA: [4300, 1250], BOTE: [[4800, 130], [5150, 190], [5500, 150]], CALLE_X: 0, CALLEJON: 6000, FONDO_CJ: 2300 },
  PUE: { Z: 800, X0: -900, X1: 900, SIMA: 760, COMBA: 40, MAYOR: [1260, 640], BRUSCA: [1130, 690], TRONCO: [1700, 980], RAIZ: [1320, 720], HONGO: [1720, 910] },
};
/* los sitios de E, si están (formatos [x, z], [x, y, z] u {x, y, z}): se leen en la carga */
function huiSitiosSK() { const xz = p => Array.isArray(p) ? (p.length > 2 ? [p[0], p[2]] : [p[0], p[1]]) : p && p.x != null ? [p.x, p.z] : null, num = v => typeof v === 'number' && isFinite(v);
  try { if (typeof SOTANO_SK !== 'undefined') { const E = SOTANO_SK, Q = HUI_SK.SOT, m = xz(E.ESCRITORIO); if (m) Q.MESA = m; if (num(E.TECHO)) Q.TECHO = Math.abs(E.TECHO);
    for (const k of ['X0', 'X1', 'Z0', 'Z1']) if (num(E[k])) Q[k] = E[k];
    if (Array.isArray(E.ESC0) && E.ESC0.length > 2) Q.ESC_A = [E.ESC0[0], Math.abs(E.ESC0[1]), E.ESC0[2]]; if (Array.isArray(E.ESC1) && E.ESC1.length > 2) Q.ESC_B = [E.ESC1[0], 0, E.ESC1[2]];
    const tr = E.TRAMPILLA; if (tr && tr.x != null) Q.TRAMPA = [tr.x - (tr.w || 120) / 2, tr.x + (tr.w || 120) / 2, tr.z - (tr.d || 100) / 2, tr.z + (tr.d || 100) / 2]; } } catch (e) { }
  try { if (typeof PUENTE_SK !== 'undefined') { const E = PUENTE_SK, Q = HUI_SK.PUE, a = xz(E.A), b = xz(E.B);
    if (a && b) { Q.X0 = a[0]; Q.X1 = b[0]; Q.Z = a[1]; } for (const k of ['Z', 'X0', 'X1', 'COMBA']) if (num(E[k])) Q[k] = E[k]; if (num(E.SIMA)) Q.SIMA = Math.abs(E.SIMA); else if (num(E.ESPORAS)) Q.SIMA = Math.abs(E.ESPORAS);
    for (const k of ['MAYOR', 'BRUSCA', 'TRONCO', 'RAIZ', 'HONGO']) { const v = xz(E[k]); if (v) Q[k] = v; }
    /* el tocón es un cartel en z TRONCO: el Hongo, sentado delante de su puerta (si queda detrás, el tocón lo tapa) */
    if (Q.HONGO[1] > Q.TRONCO[1] - 60) Q.HONGO = [Q.TRONCO[0] + 20, Q.TRONCO[1] - 70];
    /* la Mayor y Brusca, delante de la raíz (un cartel en z RAIZ: detrás, las tapa) */
    if (Q.MAYOR[1] > Q.RAIZ[1] - 60) Q.MAYOR = [Q.MAYOR[0], Q.RAIZ[1] - 80]; if (Q.BRUSCA[1] > Q.RAIZ[1] - 20) Q.BRUSCA = [Q.BRUSCA[0], Q.RAIZ[1] - 30]; } } catch (e) { }
  try { if (typeof ALDEA_SK !== 'undefined') { const E = ALDEA_SK, Q = HUI_SK.ALD; if (E.CALLE && num(E.CALLE.z)) Q.Z = E.CALLE.z; if (E.CALLEJON && num(E.CALLEJON.x)) Q.CALLEJON = E.CALLEJON.x;
    const c2 = xz(E.COCINA2), cm = xz(E.CASA_HUIDA); if (c2) Q.COCINA = c2; if (cm) Q.MAYOR = cm;
    if (Array.isArray(E.BOTES) && E.BOTES.length >= 3 && E.BOTES[0].x != null) Q.BOTE = E.BOTES.slice(0, 3).map(B => [B.x, Math.abs(B.y)]); } } catch (e) { } }
const huiSegSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const huiEnSK = (t, a, b) => t >= a && t < b;
/* el plano que toca: K = [[t0, 'nombre'], …] → { n, a, b, u, i } */
function huiPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 4; return { n: K[i][1], a, b, u: clamp((t - a) / (b - a)), i }; }
const huiMezSK = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), z: lerp(A.z, B.z, u), zoom: A.zoom * Math.pow(B.zoom / A.zoom, u), tx: lerp(A.tx ?? 0, B.tx ?? 0, u), ty: lerp(A.ty ?? 0, B.ty ?? 0, u) });
const huiEncSK = c => Array.isArray(c) ? cEnc(...c) : c;
/* C[n] = [A, B, ease?] (A y B: argumentos de cEnc), unos argumentos de cEnc, o una función (t, P) que da cualquiera de los dos */
function huiCamSK(t, P, C) { let c = C[P.n]; if (typeof c === 'function') c = c(t, P); let cam;
  if (Array.isArray(c) && Array.isArray(c[0])) cam = huiMezSK(huiEncSK(c[0]), huiEncSK(c[1] || c[0]), (c[2] || sm)(P.u)); else cam = huiEncSK(c);
  camSet(cam); return cam; }
/* el empujón de cámara en los golpes fuertes (un 7 % que se suelta en una décima): G = [[t, …, fuerza], …] (fuerza en G[6]) */
function huiEmpujeSK(t, G) { let pu = 0; for (const g of G) { const a = t - g[0]; if (a >= 0 && a < .4 && (g[6] ?? 0) >= .3) pu = Math.max(pu, g[6] * Math.exp(-a / .07)); }
  if (pu > .005) { CAM.zoom *= 1 + .07 * pu; CAM.ty *= 1 + .07 * pu; } }
/* temblor sin estado (px): L = [[t0, fuerza], …] */
function huiTiembleSK(t, L) { let k = 0; for (const [t0, f] of L) { const a = t - t0; if (a >= 0 && a < .8) k += f * Math.exp(-a * 7); }
  k = Math.min(1.4, k) * H / 720; SHX = Math.sin(t * 91) * 9 * k; SHY = Math.cos(t * 77) * 7 * k; }
/* un recorrido: K = [[t, x, z, y?], …] (lin: velocidad constante) → { x, z, y, mueve, dir } */
function huiRutaSK(t, K, lin = true) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], y: K[0][3] || 0, mueve: false, dir: 0 };
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t < b[0]) { const f = (t - a[0]) / Math.max(.01, b[0] - a[0]), u = lin ? f : sm(f);
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), y: lerp(a[3] || 0, b[3] || 0, u), mueve: Math.hypot(b[1] - a[1], b[2] - a[2]) > 1, dir: Math.sign(b[1] - a[1]) }; } }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], y: L[3] || 0, mueve: false, dir: 0 }; }
/* EL PARÓN (pausa de impacto): la acción se queda quieta d segundos en cada golpe (la cámara, las esporas y el temblor siguen) */
function huiParonSK(t, L) { for (const [a, d] of L) if (t >= a && t < a + d) return a; return t; }
/* el cuadro de un movimiento de una vez desde t0 (se queda en el último) y lo que dura */
const huiMovSK = (t, t0, anim, vista = 'tres4') => { const L = SKI.ANIM[vista][anim], dt = SKI.ANIM_T[vista][anim]; return clamp(Math.floor((t - t0) / dt), 0, L.length - 1); };
const huiDurSK = (anim, vista = 'tres4') => SKI.ANIM[vista][anim].length * SKI.ANIM_T[vista][anim];
const huiDespSK = (anim, dir = 1) => ((SKI.DESPLAZA && SKI.DESPLAZA.tres4 || {})[anim] || 0) * SKI.cell * dir;
/* la velocidad de correr sin patinar (cm/s) */
const HUI_V_SK = () => SKI.AVANCE.tres4.correr * SKI.cell / SKI.ANIM_T.tres4.correr;
/* un instante de SON_SK[esc][k] (C) o el de reserva */
function huiSonSK(esc, k, def) { let Z = null; try { Z = typeof SON_SK !== 'undefined' && SON_SK ? SON_SK[esc] : null; } catch (e) { Z = null; } const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
/* la y en pantalla (px) de un punto del mundo (h = alto en cm sobre el suelo), para POS */
const huiYSK = (x, h, z) => toPx(PJ(x, -h, z))[1];
const huiKSK = id => typeof REP_ANIM_SK !== 'undefined' && !!REP_ANIM_SK[id];
const huiFnSK = n => typeof globalThis[n] === 'function' ? globalThis[n] : null;

/* ===================================================================== SKI: MÁSCARA, PARCHES (PECHO, ANTEBRAZO Y HOMBRO) Y LA BUFANDA =====================================================================
   ELENCO.huiSkiSK.frame(o): el cuadro de K (ELENCO.ski: parches 'pecho,brazo', sinEspada) más, en 3/4 de pie, o.hombro (el parche de éter
   sellado en el hombro izquierdo, que se mueve con el cuadro: el hombro lejano de ski34 está en (29 + dx, 24 + dy)) y o.bufanda (la cuarta
   bufanda del Hongo: rayas mostaza y teja en el cuello y una punta que cae por delante). */
const HUI_PAL_SKI_SK = { F: [178, 66, 50], I: [228, 180, 90], i: [122, 44, 38], k: [158, 118, 58] };
const HUI_HOMBRO_SK = ['.Ee.', 'EqEE', 'EEuE', '.eE.'];
function huiSkiFrameSK(o = {}) {
  const { hombro, bufanda, ...r } = o, B = typeof ELENCO !== 'undefined' && ELENCO.ski && ELENCO.ski.frame !== huiSkiFrameSK ? ELENCO.ski : SKI, g = B.frame(r), vista = r.vista || 'tres4';
  if ((!hombro && !bufanda) || vista !== 'tres4') return g;
  const L = r.anim && SKI.ANIM[vista] ? SKI.ANIM[vista][r.anim] : null, i = r.i ?? 0, F = L ? (L[((i % L.length) + L.length) % L.length] || {}) : r;
  if (F.tumbado || F.bola) return g;
  const X = r.dx ?? F.dx ?? 0, Y = r.dy ?? F.dy ?? 0, set = (x, y, c) => { const row = g[SKI_OY + y], gx = SKI_OX + x; if (!row || row[gx] === undefined || row[gx] === '.' || row[gx] === 'K') return; row[gx] = c; };
  if (bufanda) { for (let y = 21; y <= 23; y++) for (let x = 16; x <= 29; x++) set(x + X, y + Y, y === 23 ? ((x & 1) ? 'i' : 'F') : ((x + 2 * y) % 6 < 3 ? 'I' : 'F'));
    for (let y = 24; y <= 30; y++) { set(20 + X, y + Y, y % 3 ? 'I' : 'F'); set(21 + X, y + Y, y % 3 ? 'F' : 'i'); } set(20 + X, 31 + Y, 'k'); set(21 + X, 31 + Y, 'k'); }
  if (hombro) HUI_HOMBRO_SK.forEach((row, j) => { for (let a = 0; a < 4; a++) if (row[a] !== '.') set(27 + X + a, 23 + Y + j, row[a]); });
  return g; }
if (typeof ELENCO !== 'undefined' && ELENCO.ski) ELENCO.huiSkiSK = Object.assign(Object.create(ELENCO.ski), { pal: { ...ELENCO.ski.pal, ...HUI_PAL_SKI_SK }, frame: huiSkiFrameSK });
const HUI_UNA_SK = ['tajo', 'golpe', 'eter', 'caida', 'levantarse', 'tajoH', 'estocada', 'tajoArriba', 'parada', 'contra', 'esquiva', 'rodar', 'tropiezo', 'recibe'];
/* SKI en el mundo. o: anim, i (cuadro fijo) o t0, vista, dir, expr, sinEspada, hombro, bufanda, k, y (alto), rot, a, luz/borde, una/loop, lento,
   zs (z de orden), sombra, encima(R) (lo que va pegado a él, en la misma pasada: Pliego en brazos, la red). Devuelve R = { x, z, y, dir, F, cab }
   y anota POS.ski. Sin ELENCO.huiSkiSK (no debería pasar), skiSK de K tal cual. */
function huiSkiSK(put_, t, x, z, o = {}) { o = huiNocheLuzSK(o);
  const vista = SKI.ANIM[o.vista] ? o.vista : 'tres4', A = SKI.ANIM[vista], anim = A[o.anim] ? o.anim : 'reposo', L = A[anim], T = SKI.ANIM_T[vista][anim] * (o.lento || 1), n = L.length;
  const una = o.loop === true ? false : (o.una ?? HUI_UNA_SK.includes(anim));
  let i = o.i ?? Math.floor(Math.max(0, t - (o.t0 ?? 0)) / T); i = una ? clamp(i, 0, n - 1) : ((i % n) + n) % n;
  const F = L[i] || {}, tumb = !!F.tumbado, k = o.k ?? 1, y = o.y ?? 0, dir = o.dir === -1 ? -1 : 1, cab = y + (tumb ? 8 : 47) * SKI.cell * k;
  const R = { x, z, y, dir, F, i, anim, vista, k, cab, tumb };
  if (z - CAM.z > 15) POS.ski = huiYSK(x, cab, z);
  if (!ELENCO.huiSkiSK) { if (typeof skiSK === 'function') skiSK(put_, t, x, z, { ...o, anim, i, parches: ['pecho', 'brazo'] }); return R; }
  if (z - CAM.z < 15) return R;
  const f = { vista, anim, i, parches: 'pecho,brazo' }; if (o.expr) f.expr = o.expr; if (o.sinEspada) f.sinEspada = 1; if (o.hombro) f.hombro = 1; if (o.bufanda) f.bufanda = 1;
  put_(o.zs ?? z - .3, () => { const E = ELENCO.huiSkiSK, c = elencoCanvas('huiSkiSK', f), cell = pxCell('huiSkiSK', z, k), [fx, fy0] = pxFoot(x, y, z), suelo = E.suelo ?? SKI.PIES[1], fy = fy0 + (c.height - 1 - suelo) * cell;
    if (o.sombra !== false && y < 60) pxShadow('huiSkiSK', x, z, y, { w: (tumb ? 30 : 16) * k, col: o.sombraCol || '16,20,44', a: .34 });
    pxBlit(c, fx, fy, cell, { flip: dir < 0, a: o.a, rot: o.rot });
    if (!o.rot && (o.luz || o.borde) && typeof repLucesSK === 'function') repLucesSK(c, fx, fy, cell, dir < 0, o);
    if (o.encima) o.encima(R, { fx, fy, cell }); });
  return R; }
/* dónde va lo que lleva en brazos (Pliego): delante de la tripa, con el cuadro (dx, dy) → [x, alto, z] */
function huiBrazosSK(R) { const F = R.F || {}, X = (F.dx || 0) + (R.anim === 'correr' ? 2 : 1), Y = F.dy || 0; return [R.x + R.dir * (X + 3) * SKI.cell * R.k, R.y + (60 - 41 - Y) * SKI.cell * R.k, R.z - 3]; }
/* el hombro izquierdo en el mundo (para el éter que brota): [x, alto, z] */
function huiHombroSK(R) { const F = R.F || {}, X = F.dx || 0, Y = F.dy || 0; return [R.x + R.dir * (29 + X - 22) * SKI.cell * R.k, R.y + (60 - 24 - Y) * SKI.cell * R.k, R.z - 2]; }

/* ===================================================================== EL REPARTO NUEVO (K) CON SU RESPALDO =====================================================================
   huiMonSK(put_, t, id, x, z, o): el de K (monstruoSK con REP_ANIM_SK[id], o la función propia de cada uno si la da) o un respaldo de píxel.
   ids míos: pliego, mayor, niscalo (o.var 0…3: níscalos y champiñones), amanita, cocinero, hongo, brusca. o.anim puede ser una lista de
   preferencias (la primera que tenga K). o.quien: la clave de POS (de serie el id); o.pos false: no anota POS (los de bulto). */
const HUI_FN_K_SK = { pliego: 'pliegoSK', mayor: 'setaMayorSK', hongo: 'hongoSK', amanita: 'amanitaSK', niscalo: 'niscaloSK', cocinero: 'cocineroSK' };
/* los nombres de animación que uso → los de K (si el mío no lo tiene) */
const HUI_ALIAS_SK = { habla: 'hablar', mareo: 'mareada', coge: 'recoge', hurra: 'aplaude', salta: 'aplaude', caer: 'cae', tendido: 'cae', enBrazos: 'brazos', cargado: 'brazos', mirar: 'mira' };
function huiElegirSK(A, want) { for (const w of [].concat(want || 'reposo')) { if (A[w]) return w; const al = HUI_ALIAS_SK[w]; if (al && A[al]) return al; } return A.reposo ? 'reposo' : Object.keys(A)[0]; }
/* el id de K para los míos: amanita (var 0/1) → amanita1/2; niscalo (var 0) → niscalo, (var 1…4) → aldeano1…4 */
function huiIdKSK(id, o) { const v = o.var || 0; if (id === 'amanita') return 'amanita' + (1 + v % 2); if (id === 'niscalo' && v % 5) return 'aldeano' + (v % 5); return id; }
function huiMonSK(put_, t, id, x, z, o = {}) {
  const kid = typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK[huiIdKSK(id, o)] ? huiIdKSK(id, o) : id, A = typeof REP_ANIM_SK !== 'undefined' ? REP_ANIM_SK[kid] : null;
  if (A && typeof monstruoSK === 'function' && typeof ELENCO !== 'undefined' && ELENCO[kid]) {
    const q = huiNocheLuzSK({ ...o, anim: huiElegirSK(A, o.anim) }); if (o.pos === false) q.pos = false; if (!o.quien) q.quien = id; delete q.var; if (id === 'niscalo' && q.antorcha == null) q.antorcha = true;
    const f = typeof seresSK === 'function' ? seresSK : monstruoSK; return f(put_, t, kid, x, z, q) || { cabeza: [x, 100, z], pies: [x, 0, z] }; }
  const fn = huiFnSK(HUI_FN_K_SK[id] || '');
  if (fn) { const q = { ...o, anim: [].concat(o.anim || 'reposo')[0] }; return fn(put_, t, x, z, q) || { cabeza: [x, 100, z], pies: [x, 0, z] }; }
  return huiMonFbSK(put_, t, id, x, z, o); }
/* EL RESPALDO: figuras de píxel hechas con elipses y rectángulos (contorno K), en la retícula de SKI (2,6 cm), solo para que las escenas se
   prueben antes de que llegue el reparto. Partes: ['e', cx, cy, rx, ry, c, c2] (c2: la sombra de abajo a la derecha) · ['r', x0, y0, x1, y1, c] */
function huiFiguraSK(w, h, partes) { const g = Array.from({ length: h }, () => Array(w).fill('.'));
  for (const P of partes) { if (P[0] === 'r') { for (let y = P[2]; y <= P[4]; y++) for (let x = P[1]; x <= P[3]; x++) if (g[y] && g[y][x] !== undefined) g[y][x] = P[5]; continue; }
    const [, cx, cy, rx, ry, c, c2] = P; for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { if (!g[y] || g[y][x] === undefined) continue; const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1) g[y][x] = c2 && (x - cx) / rx + (y - cy) / ry > .55 ? c2 : c; } }
  const o = g.map(r => r.slice()); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g[y + b] && g[y + b][x + a] && g[y + b][x + a] !== '.' && g[y + b][x + a] !== 'K')) o[y][x] = 'K'; return o; }
const HUI_FB_PAL_SK = { K: [30, 22, 26], S: [226, 214, 190], s: [168, 152, 130], O: [222, 110, 48], o: [160, 70, 34], C: [236, 230, 214], c: [184, 172, 150], R: [204, 44, 44], r: [140, 26, 32],
  W: [250, 246, 236], B: [150, 112, 72], b: [104, 74, 46], V: [120, 70, 140], v: [80, 44, 100], Y: [236, 182, 60], y: [176, 122, 30], G: [140, 122, 100], g: [96, 82, 66], H: [176, 160, 130], h: [120, 104, 84],
  L: [96, 60, 38], l: [64, 38, 26], M: [214, 170, 80], m: [150, 112, 50], P: [238, 226, 196], p: [190, 170, 130], N: [70, 48, 30], E: [20, 14, 18], A: [120, 200, 230] };
function huiFbFrameSK(o = {}) { const id = o.id, ph = o.ph || 0, ab = o.abre || 0;
  if (id === 'pliego') { const P = [['r', 3, 11, 20, 18, 'L'], ['r', 3, 17, 20, 18, 'l'], ['r', 3, 11, 4, 18, 'M'], ['r', 19, 11, 20, 18, 'M'], ['r', 10, 13, 13, 15, 'M'], ['r', 11, 14, 12, 14, 'E']];
    const ly = 9 - ab * 3; P.push(['r', 2, ly - 3, 21, ly, 'B'], ['r', 2, ly, 21, ly, 'b'], ['r', 2, ly - 3, 3, ly, 'M'], ['r', 20, ly - 3, 21, ly, 'M']);
    if (ab) { P.push(['r', 4, ly + 1, 19, 10, 'E']); for (let x = 4; x <= 19; x += 2) P.push(['r', x, ly + 1, x, ly + 1, 'W'], ['r', x + 1, 10, x + 1, 10, 'W']); }
    if (o.lengua) P.push(['r', 21, 9, 30, 11, 'P'], ['r', 22, 10, 29, 10, 'p']);
    if (!o.cerrado) P.push(['r', 7, 12, 8, 13, 'W'], ['r', 15, 12, 16, 13, 'W'], ['r', 8, 13, 8, 13, 'E'], ['r', 16, 13, 16, 13, 'E']);
    P.push(['r', 5, 19, 6, 20 - ph, 'l'], ['r', 17, 19, 18, 19 + ph, 'l']); return huiFiguraSK(32, 22, P); }
  if (id === 'niscalo') { const v = o.var || 0, cap = v % 2 ? ['C', 'c'] : ['O', 'o'];
    return huiFiguraSK(30, 36, [['e', 15, 26, 5, 8, 'S', 's'], ['e', 11 + ph, 34, 2, 1.5, 's'], ['e', 19 - ph, 34, 2, 1.5, 's'], ['e', 15, 15 - v % 3, 12 - v, 6, cap[0], cap[1]], ['r', 6 + v, 19 - v % 3, 24 - v, 19 - v % 3, cap[1]], ['r', 12, 23, 12, 24, 'E'], ['r', 17, 23, 17, 24, 'E']]); }
  if (id === 'amanita') { const P = [['e', 17, 42, 6, 14, 'S', 's'], ['e', 17, 34, 9, 2, 'S', 's'], ['e', 13 + ph, 56, 2.5, 1.5, 's'], ['e', 21 - ph, 56, 2.5, 1.5, 's'], ['e', 17, 19, 16, 9, 'R', 'r'], ['r', 3, 24, 31, 25, 'r']];
    for (const [a, b] of [[9, 15], [17, 13], [24, 17], [13, 20], [21, 21], [6, 20], [28, 21]]) P.push(['r', a, b, a + 1, b + 1, 'W']); P.push(['r', 14, 38, 14, 39, 'E'], ['r', 20, 38, 20, 39, 'E'], ['r', 13, 36, 15, 36, 'E'], ['r', 19, 36, 21, 36, 'E']); return huiFiguraSK(34, 58, P); }
  if (id === 'mayor') { const P = [['e', 15, 38, 6, 7, 'S', 's'], ['e', 15, 33, 10, 5, 'V', 'v'], ['e', 15, 17, 8, 13, 'B', 'b'], ['e', 12 + ph, 45, 2, 1.2, 's'], ['e', 18 - ph, 45, 2, 1.2, 's'], ['r', 25, 26, 25, 45, 'N']];
    for (let j = 0; j < 9; j++) P.push(['r', 10 + (j % 3) * 4 + (j % 2), 8 + Math.floor(j / 3) * 6, 11 + (j % 3) * 4 + (j % 2), 9 + Math.floor(j / 3) * 6, 'b']); P.push(['r', 13, 36, 13, 36, 'E'], ['r', 17, 36, 17, 36, 'E']); return huiFiguraSK(30, 47, P); }
  if (id === 'cocinero') return huiFiguraSK(32, 44, [['e', 16, 34, 6, 9, 'S', 's'], ['e', 16, 36, 5, 6, 'W', 'C'], ['e', 12 + ph, 43, 2, 1, 's'], ['e', 20 - ph, 43, 2, 1, 's'], ['e', 16, 17, 13, 6, 'Y', 'y'], ['e', 16, 13, 9, 3, 'y'], ['r', 14, 29, 14, 30, 'E'], ['r', 18, 29, 18, 30, 'E']]);
  if (id === 'hongo') return huiFiguraSK(66, 52, [['e', 33, 30, 30, 15, 'G', 'g'], ['e', 33, 22, 27, 8, 'H', 'h'], ['e', 33, 38, 24, 6, 'g'], ['e', 26, 27, 4, 4, 'W'], ['e', 40, 27, 4, 4, 'W'], ['r', 26, 27, 26, 27, 'E'], ['r', 40, 27, 40, 27, 'E'], ['r', 30, 27, 36, 27, 'K'], ['r', 29, 33, 37, 33, 'h'], ['e', 33, 47, 22, 4, 'L', 'l']]);
  return huiFiguraSK(30, 36, [['e', 15, 20, 10, 14, 'G', 'g']]); }
if (typeof ELENCO !== 'undefined') ELENCO.huiFbSK = { pal: HUI_FB_PAL_SK, cell: 2.6, foot: 15, frame: huiFbFrameSK };
const HUI_FB_ALTO_SK = { pliego: [32, 22, 16, 16], niscalo: [30, 36, 15, 26], amanita: [34, 58, 17, 44], mayor: [30, 47, 15, 38], cocinero: [32, 44, 16, 34], hongo: [66, 52, 33, 30] };
function huiMonFbSK(put_, t, id, x, z, o = {}) {
  const [w, h, ft, cabPx] = HUI_FB_ALTO_SK[id] || [30, 36, 15, 26], k = o.k ?? 1, y = o.y ?? 0, dir = o.dir === -1 ? -1 : 1, an = [].concat(o.anim || 'reposo')[0];
  const mueve = /andar|correr|corre|anda/.test(an), ph = mueve ? Math.floor(Math.max(0, t - (o.t0 || 0)) * (an === 'correr' ? 12 : 7)) % 2 : 0;
  const habla = typeof DLG !== 'undefined' && DLG.some(d => d.who === (o.quien || id) && t >= d.t && t < d.t + (d.tw ?? 1));
  const f = { id, ph, var: o.var || 0, abre: Math.round(o.abre ?? (habla && Math.floor(t * 9) % 2 ? 1 : /abre|habla|lengua|escribe|ofrece/.test(an) ? 1 : 0)), lengua: o.lengua ?? (/lengua|escribe|lee|ofrece/.test(an) ? 1 : 0), cerrado: an === 'cerrado' || an === 'golpe' ? 1 : 0 };
  const R = { cabeza: [x, y + cabPx * 2.6 * k, z], pies: [x, y, z], mano: [x + dir * w * .4 * 2.6 * k, y + h * .45 * 2.6 * k, z - 1] };
  if (o.pos !== false && z - CAM.z > 15) POS[o.quien || id] = huiYSK(x, y + (h - (h - cabPx) * .4) * 2.6 * k, z);
  if (z - CAM.z < 15) return R;
  put_(o.zs ?? z - .3, () => { const c = elencoCanvas('huiFbSK', f), cell = pxCell('huiFbSK', z, k), [fx, fy] = pxFoot(x, y, z);
    if (o.sombra !== false && y < 60) pxShadow('huiFbSK', x, z, y, { w: w * .6 * k, col: '16,20,44', a: .3 });
    pxBlit(c, fx, fy + cell, cell, { flip: dir < 0, a: o.a, rot: o.rot });
    if (!o.rot && (o.luz || o.borde) && typeof repLucesSK === 'function') repLucesSK(c, fx, fy + cell, cell, dir < 0, o); });
  return R; }
/* Pliego en brazos de SKI: va AL REVÉS (mira hacia atrás, hacia los que les persiguen: por eso su izquierda es la derecha de SKI) y se queja
   de los baches (abre la tapa en cada bache). R: lo que devuelve huiSkiSK. o: habla, cerrado, mira (1: mira hacia donde mira SKI) */
function huiPliegoBrazosSK(put_, t, R, o = {}) { const [x, h, z] = huiBrazosSK(R), salta = R.anim === 'correr' ? (R.i % 3 === 0 ? 2.6 : 0) : 0;
  return huiMonSK(put_, t, 'pliego', x, z, { anim: o.anim || (o.cerrado ? ['cerrado', 'golpe', 'brazos'] : ['brazos', 'enBrazos', 'cargado', 'reposo']), t0: o.t0 ?? 0, dir: o.mira ? R.dir : -R.dir, y: h + salta, k: .9, zs: R.z - 3.2, sombra: false, luz: o.luz, abre: o.abre }); }

/* ===================================================================== LA UTILERÍA =====================================================================
   todo en el mundo (dentro de put_), en unidades de pantalla; y = alto en cm sobre el suelo (positivo hacia arriba) */
/* la lanza de una amanita: del puño (x0, y0) a la punta (x1, y1), en z */
function huiLanzaSK(x0, y0, x1, y1, z, o = {}) { if (z - CAM.z < 15) return; const s = PS(z), a = PJ(x0, -y0, z), b = PJ(x1, -y1, z), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
  ctx.lineCap = 'butt'; ctx.strokeStyle = 'rgb(92,62,40)'; ctx.lineWidth = Math.max(1.2 / U, 4.5 * s); ctx.beginPath(); ctx.moveTo(a[0] - ux * 30 * s, a[1] - uy * 30 * s); ctx.lineTo(b[0] - ux * 18 * s, b[1] - uy * 18 * s); ctx.stroke();
  ctx.strokeStyle = 'rgba(200,170,120,.6)'; ctx.lineWidth = Math.max(.5 / U, 1.4 * s); ctx.beginPath(); ctx.moveTo(a[0] - ux * 30 * s, a[1] - uy * 30 * s - 1.2 * s); ctx.lineTo(b[0] - ux * 18 * s, b[1] - uy * 18 * s - 1.2 * s); ctx.stroke();
  if (o.rota) return; ctx.fillStyle = 'rgb(206,212,222)'; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - ux * 22 * s - uy * 6 * s, b[1] - uy * 22 * s + ux * 6 * s); ctx.lineTo(b[0] - ux * 22 * s + uy * 6 * s, b[1] - uy * 22 * s - ux * 6 * s); ctx.fill();
  ctx.fillStyle = 'rgb(204,44,44)'; ctx.fillRect(b[0] - ux * 26 * s - 3 * s, b[1] - uy * 26 * s - 3 * s, 6 * s, 6 * s); }
/* el cucharón del rebozuelo (gira con rot) */
function huiCucharonSK(x, y, z, rot, k = 1) { if (z - CAM.z < 15) return; const s = PS(z) * k, p = PJ(x, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.strokeStyle = 'rgb(120,84,50)'; ctx.lineWidth = Math.max(1 / U, 4 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-26 * s, 0); ctx.lineTo(18 * s, 0); ctx.stroke();
  ctx.fillStyle = 'rgb(170,170,178)'; ctx.beginPath(); ctx.ellipse(26 * s, 0, 11 * s, 9 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(90,90,100)'; ctx.beginPath(); ctx.ellipse(27 * s, 1 * s, 7 * s, 5.5 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(22 * s, -6 * s, 4 * s, 2 * s); ctx.restore(); }
/* la red de micelio: una malla blanca que envuelve un bulto (x, z, alto h); u 0…1 lo cerrada que está; tc: cuándo la cortan (se parte en dos y cae) */
function huiRedSK(t, x, z, h, u, tc, o = {}) { if (z - CAM.z < 15 || u <= 0) return; const s = PS(z), cort = tc != null && t >= tc, a = cort ? t - tc : 0, w = 70 * (o.k || 1);
  ctx.strokeStyle = `rgba(236,240,226,${cort ? clamp(1 - a / 1.6) : .9})`; ctx.lineWidth = Math.max(.6 / U, 1.6 * s); ctx.fillStyle = 'rgba(236,240,226,.85)';
  for (const lado of cort ? [-1, 1] : [0]) { const cae = cort ? 300 * a * a : 0, gira = cort ? lado * a * 1.2 : 0, ox = cort ? lado * (20 + 60 * a) : 0;
    const P = (i, j) => { const th = (lado === 0 ? i / 8 : (lado < 0 ? i / 16 : .5 + i / 16)) * PI, rr = w * (1 - .15 * Math.sin(j * 1.3 + t * 3) * (1 - u)), xx = x + ox + Math.cos(th + PI) * rr * lerp(.4, 1, u), yy = h * u * (j / 4) + Math.sin(th) * 14 + 6, wob = Math.sin(t * 7 + i + j) * 3 * (1 - u);
      const q = PJ(xx + wob, -(yy - cae), z - 4 + Math.sin(th) * 8); if (!gira) return q; const c = PJ(x + ox, -(h * .5 - cae), z); return [c[0] + (q[0] - c[0]) * Math.cos(gira) - (q[1] - c[1]) * Math.sin(gira), c[1] + (q[0] - c[0]) * Math.sin(gira) + (q[1] - c[1]) * Math.cos(gira)]; };
    const ni = lado === 0 ? 8 : 8; for (let j = 0; j <= 4; j++) { ctx.beginPath(); for (let i = 0; i <= ni; i++) { const q = P(i, j); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
    for (let i = 0; i <= ni; i++) { ctx.beginPath(); for (let j = 0; j <= 4; j++) { const q = P(i, j); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
    for (let i = 0; i <= ni; i += 2) for (let j = 1; j <= 4; j += 2) { const q = P(i, j), r = Math.max(1 / U, 2.6 * s); ctx.fillRect(q[0] - r / 2, q[1] - r / 2, r, r); } } }
/* la antorcha de luciérnaga: un palo con un tarro de luz verde amarilla que late (y su luz en LGT) */
function huiAntorchaSK(t, x, y, z, sd = 0, k = 1) { if (z - CAM.z < 15) return; const s = PS(z) * k, a = PJ(x, -y, z), b = PJ(x + 6, -(y + 46 * k), z), fl = .8 + .2 * Math.sin(t * 9 + sd * 3) * Math.sin(t * 4.3 + sd);
  ctx.strokeStyle = 'rgb(70,48,30)'; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.fillStyle = 'rgba(180,230,200,.35)'; ctx.fillRect(b[0] - 7 * s, b[1] - 16 * s, 14 * s, 16 * s); ctx.fillStyle = 'rgb(110,80,50)'; ctx.fillRect(b[0] - 8 * s, b[1] - 18 * s, 16 * s, 3 * s);
  for (let i = 0; i < 4; i++) { const px = b[0] + Math.sin(t * (3 + i) + i * 2 + sd) * 4 * s, py = b[1] - 8 * s + Math.cos(t * (2.4 + i) + i) * 5 * s; ctx.fillStyle = `rgba(230,255,140,${.6 + .4 * Math.sin(t * 11 + i + sd)})`; ctx.fillRect(px - 1.4 * s, py - 1.4 * s, 2.8 * s, 2.8 * s); }
  LGT(b[0], b[1] - 8 * s, Math.max(20, 230 * s), '200,255,150', .42 * fl); LGF(b[0], b[1] - 8 * s, Math.max(6, 30 * s), '230,255,170', .5 * fl); }
/* el contrato original (rollo con lacre) · rot · abierto 0…1 (se desenrolla y se ven las líneas) */
function huiRolloSK(x, y, z, o = {}) { if (z - CAM.z < 15) return; const s = PS(z) * (o.k || 1), p = PJ(x, -y, z), ab = o.abierto || 0; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot || 0);
  if (ab > .02) { const h = 34 * ab * s; ctx.fillStyle = 'rgb(240,228,196)'; ctx.fillRect(-10 * s, 0, 20 * s, h); ctx.fillStyle = 'rgba(60,40,40,.55)'; for (let i = 1; i < 9 * ab; i++) ctx.fillRect(-7 * s, i * 3.6 * s, (8 + 6 * hsh(i, 3)) * s, .9 * s); }
  ctx.fillStyle = 'rgb(228,212,174)'; ctx.fillRect(-12 * s, -4 * s, 24 * s, 8 * s); ctx.fillStyle = 'rgb(190,170,130)'; ctx.fillRect(-12 * s, 2 * s, 24 * s, 2 * s);
  ctx.fillStyle = 'rgb(176,30,40)'; ctx.beginPath(); ctx.arc(0, 4 * s, 4 * s, 0, TAU); ctx.fill(); ctx.fillRect(-1.5 * s, 6 * s, 3 * s, 7 * s); ctx.restore(); }
/* el contrato nuevo (una hoja): lineas 0…1 escritas, firma 0…1 (garabato de SKI) */
function huiHojaSK(x, y, z, o = {}) { if (z - CAM.z < 15) return; const s = PS(z) * (o.k || 1), p = PJ(x, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(o.rot || 0);
  ctx.fillStyle = 'rgba(20,14,20,.25)'; ctx.fillRect(-11 * s, -13 * s, 24 * s, 30 * s); ctx.fillStyle = 'rgb(244,234,206)'; ctx.fillRect(-12 * s, -15 * s, 24 * s, 30 * s);
  ctx.fillStyle = 'rgba(70,44,40,.7)'; const n = Math.floor(9 * (o.lineas ?? 1)); for (let i = 0; i < n; i++) ctx.fillRect(-9 * s, (-11 + i * 2.6) * s, (i === 0 ? 10 : 12 + 6 * hsh(i, 7)) * s, .8 * s);
  ctx.fillStyle = 'rgba(70,44,40,.45)'; for (let i = 0; i < 3; i++) ctx.fillRect(-9 * s, (9 + i * 1.3) * s, 18 * s, .4 * s);
  if (o.firma > 0) { ctx.strokeStyle = 'rgb(30,30,60)'; ctx.lineWidth = Math.max(.6 / U, 1 * s); ctx.beginPath(); const N = Math.floor(14 * o.firma); for (let i = 0; i <= N; i++) { const xx = (-8 + i * 1.2) * s, yy = (6 + Math.sin(i * 1.7) * 1.6 - (i % 4 === 1 ? 1.5 : 0)) * s; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  if (o.sello) { ctx.fillStyle = 'rgb(176,30,40)'; ctx.beginPath(); ctx.arc(7 * s, 10 * s, 3 * s, 0, TAU); ctx.fill(); }
  ctx.restore(); }
/* la bufanda en las manos del Hongo (doblada y colgando): rayas mostaza y teja */
function huiBufandaSK(x, y, z, o = {}) { if (z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z), L = o.largo ?? 60, c = SKI.cell * s;
  for (let i = 0; i < L / 2.6; i++) { const col = (i % 6) < 3 ? 'rgb(228,180,90)' : 'rgb(178,66,50)', yy = p[1] + i * c, xx = p[0] + Math.sin(i * .25 + (o.t || 0) * 2) * 2 * s; ctx.fillStyle = col; ctx.fillRect(xx - 4 * c, yy, 8 * c, c + .3); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(xx + 2 * c, yy, 2 * c, c + .3); }
  ctx.fillStyle = 'rgb(158,118,58)'; for (let i = 0; i < 4; i++) ctx.fillRect(p[0] - 4 * c + i * 2.2 * c, p[1] + L / 2.6 * c, c, 2 * c); }
/* la pluma de escribir */
function huiPlumaSK(x, y, z, rot) { if (z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  ctx.fillStyle = 'rgb(240,240,236)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-6 * s, -14 * s, -2 * s, -26 * s); ctx.quadraticCurveTo(4 * s, -14 * s, 0, 0); ctx.fill(); ctx.strokeStyle = 'rgb(40,40,60)'; ctx.lineWidth = Math.max(.5 / U, .8 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1 * s, 4 * s); ctx.stroke(); ctx.restore(); }

/* ===================================================================== LOS GOLPES CON PESO =====================================================================
   el destello, la estrella de cómic, lo que salta (esporas doradas, astillas de raíz, hilos de micelio) y la onomatopeya pegada al mundo.
   G = [t0, tipo, x, y (alto), z, 'TEXTO', fuerza 0…1] · tipos: metal, golpe, madera, red, aire, esporas, cuchara, bocado */
function huiOnoSK(s, t, t0, x, y, z, o = {}) { const a = t - t0, dur = o.dur ?? .7; if (!s || a < 0 || a > dur || z - CAM.z < 15) return; const p = toPx(PJ(x, -(y + a * 16), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 60), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03); ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.rotate(o.rot ?? -.1);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, '#1a1020'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#fff'); }
  ctx.restore(); T0(); }
const HUI_COL_SK = { metal: '#ffe7a6', golpe: '#ffd25a', madera: '#f0c890', red: '#eef4e6', aire: '#dff2ff', esporas: '#ffe9a0', cuchara: '#ffd25a', bocado: '#ffffff', eter: '#d8c8ff' };
function huiGolpeSK(t, G) { const [t0, tipo, x, y, z, txt, f] = G, a = t - t0; if (a < 0 || a > .9 || z - CAM.z < 15) return; const s = PS(z), p = PJ(x, -y, z), u = s;
  ctx.save(); ctx.lineCap = 'round';
  if (tipo === 'aire') { const e = clamp(a / .2), al = clamp(1 - (a - .1) / .25); for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(230,244,255,${al * .8})`; ctx.lineWidth = Math.max(1 / U, 2 * u); ctx.beginPath(); const yy = p[1] + (i - 1) * 10 * u; ctx.moveTo(p[0] + (50 - 120 * e) * u, yy); ctx.lineTo(p[0] + 50 * u, yy); ctx.stroke(); } }
  else if (tipo !== 'esporas' && tipo !== 'red') {
    if (a < .14) { const R = (9 + 15 * clamp(a / .05)) * u * (1 + .6 * f), n = 10; ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const an = i / (n * 2) * TAU + t0 * 5, r = (i % 2 ? .42 : 1) * R * (i % 2 ? 1 : .8 + .4 * hsh(i, t0)); ctx[i ? 'lineTo' : 'moveTo'](p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); } ctx.closePath();
      ctx.fillStyle = '#1a1020'; ctx.fill(); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(.82, .82); ctx.translate(-p[0], -p[1]); ctx.fillStyle = tipo === 'golpe' || tipo === 'cuchara' ? '#ffd25a' : tipo === 'madera' ? '#f6d8a8' : '#fff6d6'; ctx.fill(); ctx.restore();
      LGF(p[0], p[1], 70 * u * (1 + f), '255,236,190', .55 * (1 - a / .14)); }
    const e = clamp(a / .28); if (e < 1) for (let i = 0; i < 9; i++) { const an = i / 9 * TAU + t0 * 3, r0 = (14 + e * 30) * u, r1 = r0 + (8 + 10 * hsh(i, t0)) * u * (1 - e * .5);
      ctx.strokeStyle = `rgba(255,252,236,${1 - e})`; ctx.lineWidth = Math.max(1 / U, 2.2 * u); ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(an) * r0, p[1] + Math.sin(an) * r0); ctx.lineTo(p[0] + Math.cos(an) * r1, p[1] + Math.sin(an) * r1); ctx.stroke(); } }
  /* lo que salta: parábolas sin estado, en píxeles del tamaño de los de SKI */
  if (tipo !== 'aire') { const n = tipo === 'esporas' ? 26 : 12, cell = Math.max(1, Math.round(SKI.cell * s * U * 1.3)), cols = tipo === 'esporas' ? ['#ffe9a0', '#f2c45a', '#fff6d0'] : tipo === 'madera' ? ['#c89a60', '#6b4a30', '#f0c890'] : tipo === 'red' ? ['#eef4e6', '#c8d0c0'] : tipo === 'metal' ? ['#fff6d6', '#ffd25a'] : ['#ffe9a0', '#d8c8ff'];
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) { const an = -PI / 2 + (hsh(i, t0 * 7) - .5) * 2.4, v = (120 + 260 * hsh(i, t0 * 3)) * (.6 + f), tt = Math.min(a, .9), gr = tipo === 'esporas' ? 140 : 490;
      const q = toPx(PJ(x + Math.cos(an) * v * tt * .6, -(y + Math.max(-y, -Math.sin(an) * v * tt - gr * tt * tt)), z - 3)); if (a > .8) continue;
      ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = clamp(1 - a / .8); ctx.fillRect(Math.round(q[0] / cell) * cell, Math.round(q[1] / cell) * cell, cell, cell); } ctx.restore(); }
  ctx.restore(); T0();
  huiOnoSK(txt, t, t0 + .02, x, y + 34, z, { col: HUI_COL_SK[tipo], k: .9 + f * .6, rot: (hsh(t0, 2) - .5) * .4, dur: .5 + .3 * f }); }
/* las esporas que flotan a pantalla completa (sin estado), en tres capas: col 'r,g,b', n, vel (sube si negativa) */
function huiEsporasSK(t, o = {}) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = o.n ?? 90, col = o.col || '150,200,255', sd = o.seed || 3;
  for (let i = 0; i < n; i++) { const d = .35 + hsh(i, sd) * .9, v = (o.vel ?? 14) * d, x = ((hsh(i, sd + 1) * W * 1.2 + Math.sin(t * .6 + i) * 22 * d + (o.viento ?? 6) * t * d) % (W * 1.2) + W * 1.2) % (W * 1.2) - W * .1, y = ((hsh(i, sd + 2) * H * 1.2 + t * v * H / 720) % (H * 1.2) + H * 1.2) % (H * 1.2) - H * .1;
    const s = Math.max(1, Math.round(d * 2.6 * H / 720)), tw = .55 + .45 * Math.sin(t * 2.3 + i * 1.7); ctx.globalAlpha = (o.a ?? .7) * d * tw; ctx.fillStyle = `rgb(${col})`; ctx.fillRect(Math.round(x), Math.round(y), s, s); }
  ctx.restore(); T0(); }
/* bandas de cine (2,39:1) para los planos épicos: k 0…1 */
function huiBandasSK(k) { if (k <= 0) return; const h = Math.round(H * .118 * k); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, h); ctx.fillRect(0, H - h, W, h); ctx.restore(); T0(); }
/* habla Grímr: el brillo ámbar de los ojos de la máscara (lo pinta POS.grimr: el bocadillo sale de SKI) */
const huiGrimrSK = () => { POS.grimr = POS.ski ?? H * .3; };

/* ===================================================================== LOS DECORADOS: EL DE E O MI RESPALDO =====================================================================
   huiMundoSK(t, 'aldeaSetasSK', huiAldeaFbSK, o, items, extra): con el contrato de E (la escena pone la cámara antes; el decorado pinta el fondo
   y mete sus piezas; items(put_, D) mete a los personajes; flush(); D.fin() compone las luces y el postFx). Devuelve D (con D.luz si es el de E). */
function huiMundoSK(t, nombreE, fb, o, items, extra = {}) {
  const fE = huiFnSK(nombreE); fill(extra.bg || '#05070d');
  if (fE) { const D = fE(put, t, { ...o }) || {}; if (items) items(put, D); flush(); if (D.fin) D.fin(extra.antesLuz ? { despues: extra.antesLuz } : {}); else { if (extra.antesLuz) extra.antesLuz(); lightsComp(0); lightsComp(1); } return D; }
  lightsBegin(); T0(); const D = fb(put, t, o) || {}; if (items) items(put, D); flush();
  if (D.tinte) tint(D.tinte[0], D.tinte[1]); if (extra.antesLuz) extra.antesLuz(); lightsComp(0); lightsComp(1); postFx(t, { tone: extra.tono || D.tono || [200, 214, 255], vig: .74 }); return D; }
/* la luz del decorado sobre alguien (formato de K), si la da */
/* LA NOCHE LEGIBLE: de noche, los personajes llevan algo de luz propia (sube sus sombras) y el contorno azul de las setas (arriba y del lado
   izquierdo), para que se separen del fondo. HUI_NOCHE_SK (0…1) lo pone cada escena al empezar su cuadro. */
let HUI_NOCHE_SK = 0, HUI_TARDE_SK = [];
function huiNocheLuzSK(o) { const k = HUI_NOCHE_SK; if (k <= 0 || o.noche === false) return o; const q = { ...o };
  q.luz = [].concat(o.luz ?? []).concat([{ col: [96, 120, 170], a: .16 * k, modo: 'screen' }]);
  if (q.borde == null) q.borde = [{ col: [178, 232, 255], a: .75 * k, lado: 'arriba', grosor: 1 }, { col: [120, 186, 255], a: .35 * k, lado: 'izq', grosor: 1 }];
  return q; }
const huiLuzSK = (D, x, z, y = -80) => { if (!D) return undefined; if (D.luzSK) return D.luzSK(x, y, z); if (!D.luz) return undefined; const L = D.luz(x, y, z); return L && L.k > .02 ? { col: L.col, a: Math.min(.45, L.k * .45), modo: 'screen' } : undefined; };
/* un lienzo de píxeles (el decPixSK de E si está) */
function huiPixSK(w, h, fn) { if (typeof decPixSK === 'function') return decPixSK(w, h, fn); const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = fn(x, y); if (!v) continue; const k = (y * w + x) * 4; d[k] = v[0]; d[k + 1] = v[1]; d[k + 2] = v[2]; d[k + 3] = v[3] ?? 255; } g.putImageData(im, 0, 0); return c; }
/* un sprite de pie (base en y 0) de un lienzo de píxeles a cm cm por píxel */
const huiSprSK = (c, cm = 2.6, ax = .5) => ({ c, box: [-c.width * cm * ax, -c.height * cm, c.width * cm * (1 - ax), 0] });
function huiBillSK(S, x, y, z, o = {}) { if (z - CAM.z < 12) return; ctx.save(); ctx.imageSmoothingEnabled = false; bill(S, x, y, z, o); ctx.restore(); }
/* un plano de frente (z constante): el lienzo c de (x0, y0) a (x1, y1) */
function huiFrenteSK(c, x0, y0, x1, y1, z, a = 1) { if (z - CAM.z < 12) return; const p = PJ(x0, y0, z), q = PJ(x1, y1, z); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a; ctx.drawImage(c, p[0], p[1], q[0] - p[0], q[1] - p[1]); ctx.restore(); }
function huiQuadSK(P, col) { const Q = poly3(P); if (Q) { ctx.fillStyle = col; ctx.fill(Q); } return Q; }
const HUI_X_SK = {};

/* ----- LO QUE SE PINTA UNA VEZ: casas-seta de noche, setas torre, la cocina, el sótano, el puente, las orillas, el tronco, el desierto ----- */
const HUI_CAPS_SK = [[64, 58, 138], [36, 92, 132], [112, 58, 112], [52, 108, 118], [90, 70, 150]];
function huiCasaPintaSK(sd, mayor) { const r = mulberry32(900 + sd), w = mayor ? 90 : 72, h = mayor ? 136 : 112, cx = w / 2, capY = mayor ? 54 : 40, capRX = w / 2 - 1, capRY = mayor ? 46 : 26 + (r() * 6 | 0);
  const cap = HUI_CAPS_SK[sd % HUI_CAPS_SK.length], stem = [126, 136, 168], spots = []; for (let i = 0; i < 14; i++) { const a = r() * PI, d = .3 + r() * .65; spots.push([cx + Math.cos(a) * capRX * d, capY - Math.sin(a) * capRY * d, 1 + (r() * 2 | 0)]); }
  const win = [cx + (r() < .5 ? -1 : 1) * (8 + r() * 4), capY + 20 + r() * 10], doorH = 26;
  const c = huiPixSK(w, h, (x, y) => {
    const dx = (x + .5 - cx) / capRX, dy = (y + .5 - capY) / capRY;
    if (mayor && y < capY + 4 && Math.abs(x + .5 - cx) < capRX * Math.pow(Math.max(0, (y - (capY - capRY)) / capRY), .7) * .55 + 2 && y > capY - capRY) { const pit = (Math.floor(x / 4) + Math.floor(y / 5)) % 2 && (x % 4 && y % 5); return pit ? [74, 56, 44] : [148, 118, 86]; }
    if (!mayor && y <= capY + 3 && dx * dx + dy * dy <= 1 && y <= capY + 3) { if (y >= capY) return (x & 1) ? [30, 26, 54] : [44, 40, 74];
      for (const [sx, sy, sr] of spots) if (Math.hypot(x - sx, y - sy) < sr) return [190, 236, 255];
      const l = -dx * .6 - dy * .8; return l > .55 ? shc(cap, .25) : l > -.2 ? cap : shc(cap, -.35); }
    const sw = (mayor ? 18 : 13) + (y - capY) * .1 + (y > h - 8 ? (y - h + 8) * .8 : 0); if (y > capY && Math.abs(x + .5 - cx) <= sw) {
      if (Math.abs(x + .5 - cx) < 7 && (y >= h - doorH + 7 || Math.hypot(x + .5 - cx, y - (h - doorH + 7)) < 7)) return x === Math.round(cx) ? [255, 190, 100] : (x % 3 ? [76, 50, 36] : [56, 36, 26]);
      if (Math.hypot(x + .5 - win[0], y + .5 - win[1]) < 4.5) return (Math.abs(x + .5 - win[0]) < .8 || Math.abs(y + .5 - win[1]) < .8) ? [80, 52, 36] : [255, 196, 110];
      const e = (x + .5 - cx) / sw; return e < -.75 ? [170, 182, 214] : e > .55 ? shc(stem, -.35) : ((x * 7 + y * 3) % 23 === 0 ? shc(stem, -.15) : stem); }
    return null; });
  return { S: huiSprSK(c), win: [(win[0] - cx) * 2.6, (h - win[1]) * 2.6], cap: [0, (h - capY + capRY * .5) * 2.6], w: w * 2.6 }; }
function huiTorrePintaSK(sd) { const r = mulberry32(700 + sd), w = 64, h = 250, cx = 32, capY = 26, cap = HUI_CAPS_SK[(sd + 2) % HUI_CAPS_SK.length];
  const sp = []; for (let i = 0; i < 18; i++) sp.push([cx + (r() - .5) * 56, capY - r() * 20, 1 + (r() * 2 | 0)]);
  return huiSprSK(huiPixSK(w, h, (x, y) => { const dx = (x + .5 - cx) / 31, dy = (y + .5 - capY) / 24;
    if (y <= capY + 2 && dx * dx + dy * dy <= 1) { for (const [a, b, s] of sp) if (Math.hypot(x - a, y - b) < s) return [170, 226, 255]; return y > capY ? [26, 24, 48] : (-dx * .6 - dy * .8 > .4 ? shc(cap, .15) : shc(cap, -.25)); }
    const sw = 4 + (y - capY) * .02 + (y > h - 10 ? (y - h + 10) * .9 : 0); if (y > capY && Math.abs(x + .5 - cx) <= sw) return (x + .5 - cx) / sw < -.4 ? [96, 104, 140] : [62, 66, 96]; return null; }), 6); }
function huiSetaBotePintaSK(sd) { const cap = [[206, 70, 60], [214, 150, 60], [150, 90, 170]][sd % 3]; return huiPixSK(60, 16, (x, y) => { const dx = (x + .5 - 30) / 29, dy = (y + .5 - 13) / 12; if (dx * dx + dy * dy > 1 || y > 13) return null;
  if (y >= 12) return [60, 40, 40]; if (Math.hypot(x - 18, y - 6) < 2 || Math.hypot(x - 36, y - 4) < 2.4 || Math.hypot(x - 46, y - 9) < 1.6) return [250, 244, 230]; return -dx * .5 - dy > .5 ? shc(cap, .2) : cap; }); }
function huiCocinaPintaSK() { return huiSprSK(huiPixSK(70, 52, (x, y) => { const dx = (x + .5 - 35) / 30, dy = (y + .5 - 26) / 20;
  if (y > 44) return (x % 7 < 2) ? [120, 60, 30] : (Math.sin(x * 1.3) > .3 ? [255, 150, 60] : [200, 70, 30]);
  if (dx * dx + dy * dy <= 1 && y >= 12) return y < 15 ? [70, 70, 80] : (dx < -.6 ? [90, 90, 100] : [44, 44, 52]);
  if (y < 12 && y > 2 && Math.abs(x - 35) < 26 && ((x + y * 3) % 9 < 3)) return [200, 190, 150, 120]; return null; })); }
/* el sótano: el fondo de baldas llenas de contratos (rollos de frente y legajos), pintado una vez */
function huiSotanoPintaSK() { const w = 500, h = 130, r = mulberry32(4242);
  const rollos = []; for (let b = 0; b < 5; b++) for (let x = 4; x < w - 4;) { const k = r(), rw = k < .7 ? 5 : 9 + (r() * 8 | 0); rollos.push([x, b, k < .7 ? 'r' : 'l', rw, r()]); x += rw + (r() < .15 ? 6 : 1); }
  const c = huiPixSK(w, h, (x, y) => { const b = Math.floor(y / 26), yy = y % 26; if (yy >= 23) return yy === 23 ? [120, 84, 52] : [60, 40, 28];
    return (x % 40 < 2) ? [50, 34, 24] : [34, 24, 22]; });
  const g = c.getContext('2d'); for (const [x, b, tipo, rw, q] of rollos) { const y0 = b * 26; if (tipo === 'r') { for (let k = 0; k < 4; k++) { const cy = y0 + 20 - k * 5; if (q * 4 < k) break; g.fillStyle = q > .5 ? 'rgb(226,212,176)' : 'rgb(208,190,150)'; g.fillRect(x, cy - 2, 5, 5); g.fillStyle = 'rgb(120,96,70)'; g.fillRect(x + 2, cy, 1, 1); } }
    else { const n = 3 + (q * 5 | 0); for (let k = 0; k < n; k++) { g.fillStyle = k % 2 ? 'rgb(214,200,166)' : 'rgb(190,174,140)'; g.fillRect(x, y0 + 22 - k * 3, rw, 2); } if (q > .7) { g.fillStyle = 'rgb(170,30,40)'; g.fillRect(x + rw / 2 - 1, y0 + 22 - n * 3, 3, 3); } } }
  return c; }
/* el puente de raíces (1800 cm × 156 cm, combeado): raíces trenzadas, la baranda, las raicillas que cuelgan y el musgo que brilla */
function huiPuentePintaSK() { const w = 692, h = 60, r = mulberry32(5150), musgo = []; for (let i = 0; i < 60; i++) musgo.push([r() * w, r()]);
  return huiPixSK(w, h, (x, y) => { const u = x / (w - 1), yc = 36 + 15 * Math.sin(PI * u), yr = yc - 24 + 3 * Math.sin(PI * u * 3);
    if (Math.abs(y - yc) <= 5) { const tw = Math.sin(x * .19 + (y - yc) * 1.1) + Math.sin(x * .07 - (y - yc) * .6); for (const [mx, q] of musgo) if (Math.abs(x - mx) < 2 && y < yc - 3 + q * 2) return [120, 200, 230];
      return y - yc < -3 ? [150, 110, 70] : tw > .8 ? [110, 78, 50] : tw > -.6 ? [86, 60, 40] : [60, 40, 28]; }
    if (Math.abs(y - yr) <= 1.5) return Math.sin(x * .3) > 0 ? [100, 72, 46] : [76, 52, 34];
    if (x % 58 < 3 && y > yr && y < yc - 4) return [80, 56, 36];
    if (y > yc + 5 && (x * 13 % 17 === 0) && y < yc + 6 + (x * 7 % 19)) return [70, 50, 36];
    return null; }); }
/* la raíz donde se sienta SKI y el tronco del Hongo */
function huiTroncoPintaSK() { return huiSprSK(huiPixSK(110, 34, (x, y) => { const dx = (x + .5 - 55) / 54, dy = (y + .5 - 20) / 13; if (dx * dx + dy * dy > 1 || y < 6) return null;
  if (x > 100 && y < 26) return [150, 120, 84]; const v = Math.sin(y * 1.5 + x * .05); return dy < -.5 ? [120, 92, 60] : v > .5 ? [84, 60, 40] : [64, 44, 30]; })); }
function huiRaizPintaSK() { return huiSprSK(huiPixSK(80, 22, (x, y) => { const yc = 6 + Math.pow((x - 40) / 40, 2) * 12; if (Math.abs(y - yc) > 3.5 + (x < 8 || x > 72 ? 3 : 0)) return null; return y - yc < -1.5 ? [128, 96, 62] : Math.sin(x * .4 + y) > .3 ? [86, 60, 40] : [66, 46, 32]; })); }
/* el desierto (capítulo 3): dunas al mediodía, calor; el bulto que nada se pinta encima en cada cuadro */
function huiDesiertoPintaSK() { const w = 320, h = 180; return huiPixSK(w, h, (x, y) => {
  const d1 = 92 + 10 * Math.sin(x * .02 + 1) + 4 * Math.sin(x * .07), d2 = 118 + 14 * Math.sin(x * .013 + 3) + 5 * Math.sin(x * .05 + 1), d3 = 150 + 8 * Math.sin(x * .02 + 5);
  if (y < d1) { const u = y / d1; if (Math.hypot(x - 250, y - 34) < 12) return [255, 250, 220]; if (Math.hypot(x - 250, y - 34) < 18) return [255, 236, 180]; return [lerp(120, 250, u), lerp(170, 220, u), lerp(220, 180, u)]; }
  const dit = ((x & 1) ^ (y & 1)) ? .04 : -.04;
  if (y < d2) { const k = (y - d1) / (d2 - d1) + dit; return k < .25 ? [236, 196, 132] : k < .7 ? [222, 176, 112] : [196, 148, 92]; }
  if (y < d3) { const k = (y - d2) / (d3 - d2) + dit; return k < .2 ? [246, 206, 140] : k < .6 ? [228, 182, 116] : [204, 156, 98]; }
  const k = (y - d3) / (h - d3) + dit; return k < .3 ? [250, 214, 150] : [232, 188, 120]; }); }
function huiPintaSK() { if (HUI_X_SK.listo) return HUI_X_SK; const X = HUI_X_SK;
  X.casas = [0, 1, 2, 3, 4, 5, 6, 7].map(i => huiCasaPintaSK(i)); X.casaMayor = huiCasaPintaSK(9, true); X.torres = [0, 1, 2].map(huiTorrePintaSK);
  X.botes = [0, 1, 2].map(huiSetaBotePintaSK); X.cocina = huiCocinaPintaSK(); X.sotano = huiSotanoPintaSK(); X.puente = huiPuentePintaSK();
  X.tronco = huiTroncoPintaSK(); X.raiz = huiRaizPintaSK(); X.desierto = huiDesiertoPintaSK();
  /* la aldea: dos hileras de casas a lo largo de la calle mayor (z 700), las de la calle de frente (x 0) y las paredes del callejón (x 6000) */
  const r = mulberry32(31), L = [];
  for (let x = -3800; x < 7800; x += 330 + r() * 160) { for (const [z0, dz] of [[1060, 120], [1560, 220], [2300, 400]]) { const z = z0 + r() * dz;
    if (Math.abs(x) < 420 && z < 4400) continue; if (x > 5700 && x < 6350 && z < 2500) continue; if (Math.abs(x - 4300) < 380 && z < 1500) continue; if (Math.abs(x + 2400) < 300 && z < 1300) continue; L.push([x, z, (r() * 8) | 0, .85 + r() * .4]); } }
  for (let z = 1000; z < 4400; z += 330 + r() * 120) for (const sd of [-1, 1]) L.push([sd * (340 + r() * 60), z, (r() * 8) | 0, .9 + r() * .3]);
  for (let z = 950; z < 2300; z += 340) for (const xx of [5800, 6200]) L.push([xx + (xx < 6000 ? -20 : 20), z, (r() * 8) | 0, 1.05]);
  X.aldea = L;
  X.torresAldea = []; for (let i = 0; i < 26; i++) X.torresAldea.push([-9000 + i * 720 + r() * 400, 6000 + r() * 7000, i % 3, 1.4 + r() * 1.6]);
  X.listo = true; return X; }

/* ----- LA ALDEA DE NOCHE (respaldo de aldeaSetasSK con o.noche) ----- */
function huiCieloNocheSK(t, o = {}) { const hz = PJ(0, 0, 20000)[1], g = ctx.createLinearGradient(0, -520, 0, hz + 30); g.addColorStop(0, 'rgb(6,8,24)'); g.addColorStop(.75, 'rgb(20,34,70)'); g.addColorStop(1, o.calido ? 'rgb(70,62,96)' : 'rgb(40,62,104)');
  ctx.fillStyle = g; ctx.fillRect(-SW / 2 - 10, -520, SW + 20, hz + 560);
  ctx.fillStyle = 'rgba(230,236,255,.8)'; for (let i = 0; i < 70; i++) { const x = (hsh(i, 1) - .5) * SW, y = -500 + hsh(i, 2) * (hz + 420), tw = .5 + .5 * Math.sin(t * (1 + hsh(i, 3) * 2) + i); if (y > hz - 20) continue; ctx.globalAlpha = .3 + .6 * tw * hsh(i, 4); ctx.fillRect(x, y, 1.6, 1.6); } ctx.globalAlpha = 1;
  const m = [SW * .3, -330]; ctx.fillStyle = 'rgba(226,232,255,.9)'; ctx.beginPath(); ctx.arc(m[0], m[1], 26, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(10,14,34)'; ctx.beginPath(); ctx.arc(m[0] + 10, m[1] - 6, 23, 0, TAU); ctx.fill(); LGT(m[0], m[1], 260, '150,170,255', .18); }
function huiSueloSK(col0, col1, zMax = 16000) { const hz = PJ(0, 0, zMax)[1], g = ctx.createLinearGradient(0, hz, 0, 520); g.addColorStop(0, col0); g.addColorStop(1, col1); huiQuadSK([[-30000, 0, CAM.z + 12], [30000, 0, CAM.z + 12], [30000, 0, zMax], [-30000, 0, zMax]], g); }
function huiAldeaFbSK(put_, t, o = {}) { const X = huiPintaSK(), Q = HUI_SK.ALD;
  huiCieloNocheSK(t); huiSueloSK('rgb(20,34,52)', 'rgb(34,48,60)');
  /* las calles: la mayor (z 600…800), la de frente (x ±150) y el callejón: tierra apisonada más clara, con piedras */
  huiQuadSK([[-30000, -.3, Math.max(CAM.z + 12, 590)], [30000, -.3, Math.max(CAM.z + 12, 590)], [30000, -.3, 820], [-30000, -.3, 820]], 'rgb(52,58,76)');
  huiQuadSK([[-150, -.4, Math.max(CAM.z + 12, 800)], [150, -.4, Math.max(CAM.z + 12, 800)], [150, -.4, 4400], [-150, -.4, 4400]], 'rgb(50,56,74)');
  huiQuadSK([[5880, -.4, Math.max(CAM.z + 12, 800)], [6120, -.4, Math.max(CAM.z + 12, 800)], [6120, -.4, 2350], [5880, -.4, 2350]], 'rgb(46,50,68)');
  /* las piedras de la calle, alrededor de la cámara */
  ctx.fillStyle = 'rgba(90,96,120,.6)'; for (let i = 0; i < 120; i++) { const x = CAM.x - 2500 + ((hsh(i, 5) * 5000 + 1e6 - CAM.x) % 5000), z = 600 + hsh(i, 6) * 220; if (z - CAM.z < 30) continue; const p = PJ(x, 0, z), s = PS(z); ctx.fillRect(p[0] - 9 * s, p[1] - 2 * s, 18 * s, 4 * s); }
  /* las setas torre del fondo, en silueta azul */
  for (const [x, z, v, k] of X.torresAldea) put_(z, () => huiBillSK(X.torres[v], x, 0, z, { k }));
  /* las casas-seta: ventana encendida y el brillo de las motas de su sombrero */
  for (const [x, z, v, k] of X.aldea) { if (z - CAM.z < 40 || z - CAM.z > 9000) continue; const C = X.casas[v]; put_(z, () => { huiBillSK(C.S, x, 0, z, { k });
    const s = PS(z), w = PJ(x + C.win[0] * k, -C.win[1] * k, z); LGT(w[0], w[1], 90 * s, '255,180,90', .45); const cp = PJ(x, -C.cap[1] * k, z); LGT(cp[0], cp[1], 160 * s, '120,190,255', .16); }); }
  { const [mx, mz] = Q.MAYOR, C = X.casaMayor; put_(mz, () => { huiBillSK(C.S, mx, 0, mz, { k: 1.1 }); const s = PS(mz), w = PJ(mx + C.win[0] * 1.1, -C.win[1] * 1.1, mz); LGT(w[0], w[1], 110 * s, '255,180,90', .5); const d = PJ(mx, -40, mz); LGT(d[0], d[1], 160 * s, '255,190,110', .5); }); }
  /* la cocina comunal: la olla al fuego */
  { const [cx, cz] = Q.COCINA; put_(cz, () => { huiBillSK(X.cocina, cx, 0, cz, { k: 1.3 }); const s = PS(cz), p = PJ(cx, -20, cz), fl = .8 + .2 * Math.sin(t * 13) * Math.sin(t * 5.1); LGT(p[0], p[1], 420 * s, '255,140,60', .55 * fl); }); }
  /* los faroles de luciérnaga a lo largo de la calle mayor, y las setas de primer término (pasan por delante en los travellings) */
  for (let x = -4200; x < 8000; x += 700) put_(560, () => huiAntorchaSK(t, x, 0, 560, x * .01, 2.2));
  for (let x = -4000; x < 8000; x += 1150) { const z = 260 + hsh(x, 1) * 80; put_(z, () => { if (z - CAM.z < 30) return; const a = PJ(x - 22, -900, z), b = PJ(x + 22, 0, z); ctx.fillStyle = 'rgb(14,18,32)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }); }
  /* el fondo del callejón: un pie de seta enorme */
  put_(Q.FONDO_CJ, () => { const a = PJ(5880, -1400, Q.FONDO_CJ), b = PJ(6120, 0, Q.FONDO_CJ); ctx.fillStyle = 'rgb(88,96,128)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(60,66,92)'; ctx.fillRect(a[0] + (b[0] - a[0]) * .7, a[1], (b[0] - a[0]) * .3, b[1] - a[1]); });
  if (o.botes) for (const [i, [bx, bh, sq]] of o.botes.entries()) put_(Q.Z + 30, () => huiSetaBoteSK(X.botes[i % 3], bx, bh, Q.Z + 30, sq));
  return { tono: [196, 210, 255], luz: (x, y, z) => ({ k: .25, col: [150, 200, 255] }) }; }
/* la seta baja sobre la que se bota (sq: lo que se aplasta, 0…1) */
function huiSetaBoteSK(c, x, h, z, sq = 0) { if (z - CAM.z < 15) return; const s = PS(z), a = PJ(x - 12, -h + 10, z), b = PJ(x + 12, 0, z); ctx.fillStyle = 'rgb(200,206,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(140,146,170)'; ctx.fillRect(a[0] + (b[0] - a[0]) * .65, a[1], (b[0] - a[0]) * .35, b[1] - a[1]);
  const w = 156 * (1 + .12 * sq) * s, hh = 42 * (1 - .35 * sq) * s, p = PJ(x, -h, z); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, p[0] - w / 2, p[1] - hh * .8, w, hh); ctx.restore(); }

/* ----- EL SÓTANO (respaldo de sotanoContratosSK) ----- */
function huiSotanoFbSK(put_, t, o = {}) { const X = huiPintaSK(), Q = HUI_SK.SOT, Y = -Q.TECHO, tr = o.trampilla != null ? sm(huiSegSK(t, o.trampilla, o.trampilla + .6)) : 0;
  fill('#07050a');
  /* el suelo de tablas y el techo de vigas */
  huiQuadSK([[Q.X0, 0, Math.max(CAM.z + 12, Q.Z0 - 400)], [Q.X1, 0, Math.max(CAM.z + 12, Q.Z0 - 400)], [Q.X1, 0, Q.Z1], [Q.X0, 0, Q.Z1]], 'rgb(52,36,28)');
  ctx.strokeStyle = 'rgba(20,12,10,.7)'; ctx.lineWidth = .8; for (let x = Q.X0; x < Q.X1; x += 34) { const a = PJ(x, 0, Math.max(CAM.z + 14, 200)), b = PJ(x, 0, Q.Z1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  huiQuadSK([[Q.X0, Y, Math.max(CAM.z + 12, 100)], [Q.X1, Y, Math.max(CAM.z + 12, 100)], [Q.X1, Y, Q.Z1], [Q.X0, Y, Q.Z1]], 'rgb(26,18,16)');
  for (let z = 300; z < Q.Z1; z += 200) huiQuadSK([[Q.X0, Y, z], [Q.X1, Y, z], [Q.X1, Y + 18, z], [Q.X0, Y + 18, z]], 'rgb(40,28,22)');
  /* la trampilla: el hueco del techo, y la tapa que se abre hacia arriba */
  const [tx0, tx1, tz0, tz1] = Q.TRAMPA; if (tr > 0) { huiQuadSK([[tx0, Y - .5, tz0], [tx1, Y - .5, tz0], [tx1, Y - .5, tz1], [tx0, Y - .5, tz1]], `rgba(255,220,150,${.75 * tr})`); }
  /* las paredes: el fondo (las baldas de contratos), la de la izquierda y la de la derecha */
  put_(Q.Z1 + 5, () => huiFrenteSK(X.sotano, Q.X0, Y, Q.X1, 0, Q.Z1));
  put_(Q.Z1 + 6, () => { huiQuadSK([[Q.X0, Y, Math.max(CAM.z + 12, 100)], [Q.X0, Y, Q.Z1], [Q.X0, 0, Q.Z1], [Q.X0, 0, Math.max(CAM.z + 12, 100)]], 'rgb(30,22,20)'); huiQuadSK([[Q.X1, Y, Math.max(CAM.z + 12, 100)], [Q.X1, Y, Q.Z1], [Q.X1, 0, Q.Z1], [Q.X1, 0, Math.max(CAM.z + 12, 100)]], 'rgb(34,24,22)'); });
  /* la escalera (de la trampilla al suelo), con sus peldaños */
  { const A = Q.ESC_A, B = Q.ESC_B, dx = A[0] - B[0], dz = A[2] - B[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L * 60, nz = dx / L * 60, h = A[1], P = u => [lerp(B[0], A[0], u), -h * u, lerp(B[2], A[2], u)];
    put_(Math.max(A[2], B[2]) + 40, () => { for (let i = 8; i >= 0; i--) { const p = P(i / 9), q = P((i + 1) / 9), y = q[1];
        huiQuadSK([[p[0] - nx, y, p[2] - nz], [p[0] + nx, y, p[2] + nz], [q[0] + nx, y, q[2] + nz], [q[0] - nx, y, q[2] - nz]], 'rgb(92,66,46)');
        huiQuadSK([[p[0] - nx, p[1], p[2] - nz], [p[0] + nx, p[1], p[2] + nz], [p[0] + nx, y, p[2] + nz], [p[0] - nx, y, p[2] - nz]], 'rgb(58,40,30)'); }
      for (const sd of [-1, 1]) huiQuadSK([[B[0] + sd * nx, 0, B[2] + sd * nz], [A[0] + sd * nx, -h, A[2] + sd * nz], [A[0] + sd * nx, -h + 22, A[2] + sd * nz], [B[0] + sd * nx, 14, B[2] + sd * nz]], 'rgb(70,48,34)'); }); }
  /* el escritorio de Pliego, la vela y la cadena rota */
  { const [mx, mz] = Q.MESA; put_(mz, () => { huiQuadSK([[mx - 90, -78, mz - 40], [mx + 90, -78, mz - 40], [mx + 90, -78, mz + 40], [mx - 90, -78, mz + 40]], 'rgb(96,66,44)'); huiQuadSK([[mx - 90, -78, mz - 40], [mx + 90, -78, mz - 40], [mx + 90, -60, mz - 40], [mx - 90, -60, mz - 40]], 'rgb(66,44,30)');
    for (const dx of [-80, 80]) huiQuadSK([[mx + dx - 5, -60, mz - 38], [mx + dx + 5, -60, mz - 38], [mx + dx + 5, 0, mz - 38], [mx + dx - 5, 0, mz - 38]], 'rgb(56,38,26)');
    const v = PJ(mx + 50, -96, mz), s = PS(mz), fl = .85 + .15 * Math.sin(t * 17) * Math.sin(t * 7); ctx.fillStyle = 'rgb(236,226,200)'; ctx.fillRect(v[0] - 3 * s, v[1], 6 * s, 16 * s); ctx.fillStyle = 'rgb(255,210,120)'; ctx.fillRect(v[0] - 2 * s, v[1] - 6 * s * fl, 4 * s, 6 * s * fl);
    LGT(v[0], v[1] - 4 * s, 380 * s, '255,170,90', .5 * fl); LGF(v[0], v[1] - 4 * s, 26 * s, '255,230,170', .6);
    ctx.fillStyle = 'rgb(190,176,140)'; for (let i = 0; i < 5; i++) { const p = PJ(mx - 60 + i * 14, -80 - i * 1.4, mz - 10); ctx.fillRect(p[0], p[1], 26 * s, 3 * s); } }); }
  put_(Q.PLI[1] - 2, () => { const s = PS(Q.PLI[1]); ctx.strokeStyle = 'rgb(120,120,130)'; ctx.lineWidth = Math.max(1 / U, 3 * s); for (let i = 0; i < 6; i++) { const p = PJ(Q.MESA[0] - 70 - i * 13, -2, Q.PLI[1] + 140 - i * 20); ctx.strokeRect(p[0], p[1] - 4 * s, 9 * s, 5 * s); } });
  /* la luz de la trampilla: un haz que baja hasta el suelo, con polvo */
  if (tr > 0) put_(Q.ESC_A[2] - 100, () => { const P = poly3([[tx0, Y, tz0], [tx1, Y, tz0], [tx1 + 260, 0, tz0 - 260], [tx0 + 200, 0, tz0 - 260]]); if (P) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,214,150,${.16 * tr})`; ctx.fill(P); ctx.restore(); }
    const c = PJ((tx0 + tx1) / 2 + 160, -40, tz0 - 160); LGT(c[0], c[1], 560 * PS(tz0), '255,200,130', .4 * tr);
    for (let i = 0; i < 30; i++) { const u = (hsh(i, 2) + t * .05 * (1 + hsh(i, 3))) % 1, x = lerp(tx0, tx1 + 200, hsh(i, 4)) + u * 120, y = Y + u * Q.TECHO, z = tz0 - 30 - hsh(i, 5) * 200, p = PJ(x, y, z), s = PS(z); ctx.fillStyle = `rgba(255,230,180,${.5 * tr * Math.sin(u * PI)})`; ctx.fillRect(p[0], p[1], 2.4 * s, 2.4 * s); } });
  return { tono: [255, 226, 200], luz: (x, y, z) => ({ k: .3 + .3 * tr * clamp(1 - Math.abs(x - Q.ESC_A[0]) / 900), col: [255, 200, 140] }) }; }

/* ----- EL PUENTE DE RAÍCES SOBRE EL BARRANCO DE ESPORAS (respaldo de puenteRaicesSK con o.corte) -----
   huiPuenteSK(t, t0): el ángulo del puente (0 entero; tras el corte se descuelga girando sobre la orilla de acá y se mece) */
function huiPuenteAngSK(t, t0) { if (t0 == null || t < t0) return 0; const a = t - t0, caida = 1.32 * sm(clamp(a / .9)) * (a < .9 ? sm(a / .9) : 1); return caida + (a > .9 ? -.12 * Math.exp(-(a - .9) * 1.6) * Math.cos((a - .9) * 7) : 0); }
/* la altura del tablero del puente (cm sobre el suelo; negativa: por debajo) en x, entero o descolgado */
function huiPuenteYSK(x, t, t0) { const Q = HUI_SK.PUE, L = Q.X1 - Q.X0, d = clamp(x - Q.X0, 0, L), comba = -Q.COMBA * Math.sin(PI * d / L), th = huiPuenteAngSK(t, t0);
  if (!th) return comba; return -Math.sin(th) * d + comba * Math.cos(th); }
/* el tablero entero tiene comba (la parábola de E): lo que pisa el puente baja con él (cm; negativa: por debajo de las orillas) */
function huiCombaSK(x) { const Q = HUI_SK.PUE, s = (x - Q.X0) / (Q.X1 - Q.X0); return s > 0 && s < 1 ? -Q.COMBA * 4 * s * (1 - s) : 0; }
function huiPuenteXSK(x, t, t0) { const Q = HUI_SK.PUE, d = clamp(x - Q.X0, 0, Q.X1 - Q.X0), th = huiPuenteAngSK(t, t0); return Q.X0 + Math.cos(th) * d; }
function huiPuenteFbSK(put_, t, o = {}) { const X = huiPintaSK(), Q = HUI_SK.PUE, sima = Q.SIMA, zF = 14000;
  huiCieloNocheSK(t, { calido: o.alba });
  /* el bosque de setas torre al otro lado, en azul */
  for (const [x, z, v, k] of X.torresAldea) put_(z, () => huiBillSK(X.torres[v], x * .9, 0, z, { k: k * 1.1 }));
  /* las dos orillas (el suelo de musgo) y las paredes del barranco */
  for (const sd of [-1, 1]) { const xe = sd * Q.X1, xf = sd * 30000; huiQuadSK([[Math.min(xe, xf), 0, CAM.z + 12], [Math.max(xe, xf), 0, CAM.z + 12], [Math.max(xe, xf), 0, zF], [Math.min(xe, xf), 0, zF]], sd < 0 ? 'rgb(24,38,52)' : 'rgb(26,42,54)'); }
  /* el fondo del barranco: el mar de esporas que brilla dorado */
  { const hz = PJ(0, sima, zF)[1], g = ctx.createLinearGradient(0, hz, 0, 520); g.addColorStop(0, 'rgb(22,18,34)'); g.addColorStop(.5, 'rgb(58,44,48)'); g.addColorStop(1, 'rgb(104,78,52)'); huiQuadSK([[Q.X0, sima, CAM.z + 12], [Q.X1, sima, CAM.z + 12], [Q.X1, sima, zF], [Q.X0, sima, zF]], g);
    /* los cúmulos de esporas: manchas doradas que laten, más apagadas a lo lejos */
    for (let i = 0; i < 46; i++) { const z = 300 + Math.pow(hsh(i, 7), 1.6) * 7000, x = lerp(Q.X0 + 60, Q.X1 - 60, hsh(i, 8)); if (z - CAM.z < 30) continue; const p = PJ(x, sima - 8, z), s = PS(z), k = (.5 + .5 * Math.sin(t * .8 + i * 2.1)) * clamp(1.4 - z / 6000);
      ctx.fillStyle = `rgba(255,${200 + 30 * hsh(i, 9) | 0},120,${.22 * k})`; ctx.beginPath(); ctx.ellipse(p[0], p[1], (60 + 80 * hsh(i, 10)) * s, (14 + 18 * hsh(i, 11)) * s, 0, 0, TAU); ctx.fill(); }
    for (let z = 600; z < 9000; z *= 1.45) { const p = PJ(0, sima - 30, z); LGT(p[0], p[1], 700 * PS(z), '255,200,110', .16); } }
  for (const sd of [-1, 1]) { const x = sd * Q.X1; put_(zF - 10, () => { const g = ctx.createLinearGradient(0, PJ(x, 0, 2000)[1], 0, PJ(x, sima, 2000)[1]); g.addColorStop(0, 'rgb(40,36,46)'); g.addColorStop(1, 'rgb(110,84,56)');
    huiQuadSK([[x, 0, CAM.z + 12], [x, 0, zF], [x, sima, zF], [x, sima, CAM.z + 12]], g); huiQuadSK([[x, 0, CAM.z + 12], [x, 0, zF], [x, 14, zF], [x, 14, CAM.z + 12]], 'rgb(70,96,70)');
    ctx.strokeStyle = 'rgba(80,60,40,.8)'; ctx.lineWidth = 1.2; for (let i = 0; i < 18; i++) { const z = 400 + i * 260 + hsh(i, sd) * 120; if (z - CAM.z < 30) continue; const a = PJ(x, 0, z), b = PJ(x, 120 + hsh(i, 3) * 300, z + 60); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + 6, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke(); } }); }
  /* las motas de esporas que suben del barranco */
  put_(Q.Z - 200, () => { ctx.fillStyle = 'rgb(255,230,150)'; for (let i = 0; i < 70; i++) { const per = 5 + hsh(i, 1) * 5, u = ((t + hsh(i, 2) * per) % per) / per, x = Q.X0 + 40 + hsh(i, 3) * (Q.X1 - Q.X0 - 80) + Math.sin(t + i) * 30, z = 500 + hsh(i, 4) * 2200; if (z - CAM.z < 30) continue;
    const p = PJ(x, sima - u * (sima + 300), z), s = PS(z); ctx.globalAlpha = Math.sin(u * PI) * .8; ctx.fillRect(p[0], p[1], 3 * s, 3 * s); } ctx.globalAlpha = 1; });
  /* EL PUENTE: el lienzo combeado puesto en el plano z de Q.Z, girando sobre la orilla de acá si se corta */
  const th = huiPuenteAngSK(t, o.corte), L = Q.X1 - Q.X0, cm = L / X.puente.width;
  put_(Q.Z + 60, () => { if (Q.Z + 60 - CAM.z < 15) return; const a = PJ(Q.X0, 0, Q.Z + 60), s = PS(Q.Z + 60); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.translate(a[0], a[1]); ctx.rotate(th); ctx.drawImage(X.puente, 0, -36 * cm * s, L * s, X.puente.height * cm * s); ctx.restore();
    /* los cabos rotos que cuelgan de la orilla de allá */
    if (o.corte != null && t >= o.corte - .9) { const b = PJ(Q.X1, 0, Q.Z + 60); ctx.strokeStyle = 'rgb(86,60,40)'; ctx.lineWidth = Math.max(1 / U, 7 * s); for (let i = 0; i < 3; i++) { const cort = t >= (o.cortes || [])[i]; if (!cort) continue; const a2 = t - o.cortes[i], L2 = (60 + 30 * i) * Math.min(1, a2 * 3);
      ctx.beginPath(); ctx.moveTo(b[0], b[1] + i * 5 * s); ctx.quadraticCurveTo(b[0] - 10 * s, b[1] + (L2 * .5 + i * 5) * s, b[0] + Math.sin(t * 3 + i) * 6 * s, b[1] + (L2 + i * 5) * s); ctx.stroke(); } } });
  /* el tronco del Hongo y la raíz de SKI, en la orilla de allá */
  put_(Q.TRONCO[1], () => huiBillSK(X.tronco, Q.TRONCO[0], 0, Q.TRONCO[1]));
  put_(Q.RAIZ[1] + 10, () => huiBillSK(X.raiz, Q.RAIZ[0], 0, Q.RAIZ[1] + 10));
  for (let i = 0; i < 14; i++) { const x = (i % 2 ? 1 : -1) * (1100 + hsh(i, 1) * 2600), z = 1300 + hsh(i, 2) * 2400; put_(z, () => huiBillSK(X.casas[i % 8].S, x, 0, z, { k: .9 + hsh(i, 3) * .5 })); }
  return { tono: o.alba ? [236, 214, 230] : [206, 214, 255], luz: (x, y, z) => ({ k: .3, col: [255, 210, 140] }), ang: th }; }

/* ===================================================================== 7 · LA CENA (SKCEN) =====================================================================
   La trampilla se abre, cae la luz; bajan la Mayor, las dos amanitas, el rebozuelo y los níscalos con antorchas, y se plantan. Con «Pero firmaste.»
   dan un paso todos a la vez. Con «No. Pero es rápido.» SKI coge a Pliego en brazos y arranca, Brusca delante. */
/* [id, var, retraso, x final, z final] (sin x final: se quedan en la escalera, a esa fracción de la bajada) */
/* (la escalera de E baja hacia la cámara de la trampilla del fondo, x −400, z 1165 → 805: los sitios finales quedan a su derecha, sin pisarla) */
const HUI_CENA_SK = [['mayor', 0, 0, -250, 760], ['amanita', 0, .45, -235, 905], ['amanita', 1, .85, -130, 940], ['cocinero', 0, 1.25, -200, 1040], ['niscalo', 0, 1.6, -90, 1080], ['niscalo', 1, 1.95, null, .5], ['niscalo', 2, 2.35, null, .8]];
/* los bajitos botan en cada peldaño (cm) */
const HUI_CENA_BOTE_SK = { mayor: 3, amanita: 0, cocinero: 5, niscalo: 7 };
/* bajar: la escalera de E peldaño a peldaño (setBajadaSK: entran por el hueco, pisan cada peldaño y llegan al pie); de respaldo, en línea recta */
function huiCenaBajaSK(a, id) { const Q = HUI_SK.SOT, A = Q.ESC_A, B = Q.ESC_B;
  if (typeof setBajadaSK === 'function') { const b = setBajadaSK(a, { paso: .14, entra: .35, pie: .2, bote: HUI_CENA_BOTE_SK[id] || 0 }); return { x: b.x, z: b.z, y: b.h, dur: b.dur, en: b.fase !== 'abajo' || b.f < 1, pie: [b.x, typeof SOTANO_SK !== 'undefined' ? SOTANO_SK.ESCALERA.pie : B[2]] }; }
  const u = clamp(a / 1.6); return { x: lerp(A[0], B[0], u), z: lerp(A[2], B[2], u), y: A[1] * (1 - u), dur: 1.6, en: u < 1, pie: [B[0], B[2]] }; }
function huiCenaAldeanoSK(t, S, fila) { const [id, v, d, xf, zf] = fila, t0 = S.antorchas - .7 + d;
  if (t < t0) return null; const b0 = huiCenaBajaSK(0, id), bajar = b0.dur, P = b0.pie;
  /* los que se quedan en la escalera: se paran en el peldaño de esa fracción de la bajada (con su antorcha) */
  if (xf == null) { const pasos = Math.round(10 * zf), aStop = (typeof setBajadaSK === 'function' ? .35 + pasos * .14 : zf * bajar), a = Math.min(aStop, t - t0); return { id, v, ...huiCenaBajaSK(a, id), anim: t - t0 < aStop ? 'andar' : 'reposo', dir: 1, t0 }; }
  if (t < t0 + bajar) return { id, v, ...huiCenaBajaSK(t - t0, id), anim: 'andar', dir: 1, t0 };
  /* del pie, primero hacia la sala (rodeando la esquina de la escalera) y luego a su sitio */
  const W2 = [P[0] + 120, P[1] - 10], d1 = Math.hypot(W2[0] - P[0], W2[1] - P[1]), d2 = d1 + Math.hypot(xf - W2[0], zf - W2[1]), t1 = t0 + bajar + d2 / 130, paso = 40 * sm(huiSegSK(t, S.firmaste, S.firmaste + .5));
  if (t < t1) { const s2 = (t - t0 - bajar) * 130, u = clamp(s2 / d1), u2 = clamp((s2 - d1) / Math.max(1, d2 - d1)), x = s2 < d1 ? lerp(P[0], W2[0], u) : lerp(W2[0], xf, u2), z = s2 < d1 ? lerp(P[1], W2[1], u) : lerp(W2[1], zf, u2);
    return { id, v, x, z, y: 0, anim: 'andar', dir: s2 < d1 ? 1 : Math.sign(xf - W2[0]) || 1, t0 }; }
  return { id, v, x: xf + paso, z: zf, y: 0, anim: t < S.firmaste + .5 && t > S.firmaste ? 'andar' : 'reposo', dir: 1, t0 }; }
/* quien asoma por el hueco del techo o baja por él: lo que queda por encima del techo lo tapa el techo (salvo por el hueco abierto) */
function huiCenaTechoSK(put_, D, A) { if (!A || !(A.y > 90) || !D || typeof D.bajoTecho !== 'function') return put_; return (z, f) => put_(z, () => { ctx.save(); D.bajoTecho(A.z); f(); ctx.restore(); }); }
function sceneCenaSK(t) { T_TP = t; SHX = 0; SHY = 0; HUI_NOCHE_SK = 0; const S = SKCEN, Q = HUI_SK.SOT, [sx, sz] = Q.SKI, [lx, lz] = Q.PLI, [bx, bz] = Q.BRU, [mx, mz] = Q.MAY, V = HUI_V_SK();
  const tTrampa = huiSonSK('SKCEN', 'trampilla', S.trampilla + .15), tCoge = S.rapidoE + .05, tCorre = S.arranca;
  const P = huiPlanoSK(t, [[S.A, 'techo'], [S.antorchas - .1, 'escalera'], [S.mesa - .2, 'mayor'], [S.leido - .2, 'ski'], [S.incomodo - .2, 'mayor2'], [S.bastante - .15, 'skiC'],
    [S.firmaste - .2, 'grupo'], [S.cuatroveces - .2, 'pliego'], [S.legal - .2, 'dos'], [S.huir - .15, 'pliego2'], [S.eslegal - .1, 'skiC'], [S.rapido - .15, 'dos2'], [S.arranca - .25, 'sale']]);
  const C = {
    techo: [[-200, 740, 1.9, -170, 10, 160, -120], [-210, 740, 2.0, -175, 10, 170, -120]],
    escalera: [[-330, 760, 1.5, -140, 40, 60, -130], [-290, 760, 1.6, -140, 40, 90, -130]],
    mayor: [[mx + 10, mz, 5.0, -80, 30, mz - 330, -80], [mx + 10, mz, 5.3, -80, 30, mz - 320, -80]], mayor2: [[mx + 10, mz, 5.8, -78, 20, mz - 300, -78], [mx + 10, mz, 6.1, -78, 20, mz - 290, -78]],
    ski: [[sx - 30, sz, 3.8, -112, 30, sz - 340, -110], [sx - 30, sz, 4.0, -112, 30, sz - 330, -110]], skiC: [[sx, sz, 5.4, -120, 20, sz - 300, -118], [sx, sz, 5.7, -120, 20, sz - 290, -118]],
    grupo: [[-170, 820, 2.0, -95, 50, 200, -100], [-150, 820, 2.25, -95, 50, 220, -100]],
    pliego: [[lx - 10, lz, 8.5, -30, 60, lz - 250, -34], [lx - 10, lz, 9.0, -30, 60, lz - 245, -34]], pliego2: [[lx, lz, 9.5, -30, 60, lz - 240, -34], [lx, lz, 10, -30, 60, lz - 235, -34]],
    dos: [[sx + 40, sz, 3.4, -70, 40, sz - 380, -70], [sx + 40, sz, 3.5, -70, 40, sz - 375, -70]], dos2: [[sx + 20, sz, 3.0, -70, 40, sz - 400, -70], [sx + 10, sz, 3.0, -70, 40, sz - 400, -70]],
    sale: [[-200, 820, 1.35, -140, 40, 0, -150], [-260, 820, 1.35, -140, 40, 0, -150]] };
  huiCamSK(t, P, C);
  /* SKI: mira a los aldeanos (a la izquierda); se agacha a por Pliego, lo levanta y corre hacia la escalera */
  const ski = t < tTrampa + .3 ? { anim: 'reposo', t0: S.A, expr: 'sarcasmo', dir: 1 } : t < tCoge ? { anim: 'reposo', t0: S.A, dir: -1, expr: t >= S.legal && t < S.legalE ? 'alarma' : t >= S.leido && t < S.bastanteE + .4 ? 'sarcasmo' : t >= S.eslegal && t < S.eslegalE ? 'alarma' : t >= tTrampa + .3 && t < S.mesa ? 'alarma' : undefined }
    : t < tCorre ? { anim: 'caida', i: 0, dir: -1, expr: 'alarma' } : { anim: 'correr', t0: tCorre, dir: -1, expr: 'alarma' };
  /* corre hacia el pie de la escalera (la de E: x −400, z ~770) */
  const pieE = typeof SOTANO_SK !== 'undefined' && SOTANO_SK.ESCALERA ? [SOTANO_SK.ESCALERA.x, SOTANO_SK.ESCALERA.pie] : [Q.ESC_B[0], Q.ESC_B[2]];
  const xS = t < tCorre ? sx : sx - V * (t - tCorre), zS = t < tCorre ? sz : sz + (pieE[1] - sz) * clamp((sx - xS) / Math.max(1, sx - pieE[0]));
  huiMundoSK(t, 'sotanoContratosSK', huiSotanoFbSK, { trampilla: tTrampa, noche: true }, (put_, D) => {
    const R = huiSkiSK(put_, t, xS, zS, { ...ski, luz: huiLuzSK(D, xS, zS) });
    /* Pliego: en el suelo con su cadena rota; desde «rápido», en brazos */
    if (t < tCoge) huiMonSK(put_, t, 'pliego', lx, lz, { anim: t >= S.cuatroveces && t < S.cuatrovecesE ? ['habla', 'reposo'] : 'reposo', t0: S.A, dir: -1, luz: huiLuzSK(D, lx, lz) });
    else if (t < tCorre) { const u = sm(huiSegSK(t, tCoge, tCorre)), [ax, ah, az] = huiBrazosSK({ ...R, F: SKI.ANIM.tres4.reposo[0], anim: 'reposo', i: 0 }); huiMonSK(put_, t, 'pliego', lerp(lx, ax, u), lerp(lz, az, u), { anim: 'reposo', dir: 1, y: ah * u, zs: az - 2 }); }
    else huiPliegoBrazosSK(put_, t, R, {});
    /* Brusca, masticando; con la huida, delante y sin prisa */
    const bxx = t < S.arranca - .5 ? bx : bx - 160 * (t - S.arranca + .5), bzz = t < S.arranca - .5 ? bz : bz - (t - S.arranca + .5) * 40;
    huiMonSK(put_, t, 'brusca', bxx, bzz, { anim: t < S.arranca - .5 ? 'masticar' : 'andar', t0: S.A, dir: -1, lento: t < S.arranca - .5 ? 1 : .45, luz: huiLuzSK(D, bxx, bzz) });
    /* los aldeanos: bajan, se plantan, dan el paso; los níscalos con su antorcha */
    for (const fila of HUI_CENA_SK) { const A = huiCenaAldeanoSK(t, S, fila); if (!A) continue; const quien = A.id === 'niscalo' ? (A.v === 0 ? 'niscalo' : 'aldea') : A.id;
      const putA = huiCenaTechoSK(put_, D, A), R2 = huiMonSK(putA, t, A.id, A.x, A.z, { anim: A.anim, t0: A.t0, dir: A.dir, y: A.y, var: A.v, quien, pos: A.id === 'mayor' || (A.id === 'niscalo' && A.v === 0) || undefined, luz: huiLuzSK(D, A.x, A.z), lento: A.anim === 'andar' ? .9 : 1 });
      if (A.id === 'niscalo' && !huiKSK('niscalo')) putA(A.z - 2, () => huiAntorchaSK(t, A.x + 26 * A.dir, A.y + 40, A.z - 2, A.v + 1, 1));
      if (A.id === 'amanita' && !huiKSK('amanita1')) putA(A.z - 2, () => huiLanzaSK(A.x + 20, A.y + 70, A.x + 30, A.y + 250, A.z - 2));
      if (A.id === 'cocinero' && !huiKSK('cocinero')) putA(A.z - 2, () => huiCucharonSK(A.x + 30, A.y + 70, A.z - 2, -1.2)); }
  }, { tono: [255, 226, 200] });
  if (P.n === 'techo' || P.n === 'escalera' || P.n === 'sale') { if (P.n !== 'sale') POS.ski = H * .78; }
  if (['mayor', 'mayor2'].includes(P.n) && t >= S.leido) POS.ski = H * .82;
  if (P.n === 'pliego' || P.n === 'pliego2') POS.ski = 0;
  huiGrimrSK();
  fadeTo('#000', 1 - huiSegSK(t, S.A, S.A + .35)); }

/* ===================================================================== 8 · HUIR ES UNA TÉCNICA (SKHUI) =====================================================================
   Diez tramos, cada uno con su sitio, su plano y su obstáculo. Todo sale de las marcas de 07_dialogos.js. T = huiHuiTSK() (en caché). */
let HUI_HUIT_SK = null;
function huiHuiTSK() { if (HUI_HUIT_SK) return HUI_HUIT_SK; const S = SKHUI, V = HUI_V_SK(), T = {};
  T.sale = S.corre + .15; T.frente = S.corre + 2.6; T.am = S.amanitas; T.baches = S.baches - .2; T.redes = S.redes - .14; T.cuch = S.cucharon - .14; T.tej = S.tejados - .05;
  T.cj = S.callejon - .05; T.hom = S.hombro - .07; T.close = S.hombro + .63; T.sigue = S.hombroG - .07; T.arte = S.arte - .17; T.pue = S.puente - .06;
  /* las amanitas: esquiva (lanza 1), rueda bajo el barrido (Pliego al aire), se levanta; las lanzas chocan entre ellas */
  T.amX0 = 480; T.esq = S.amanitas + 1.14; T.xEsq = T.amX0 + V * (T.esq - S.amanitas); T.estoca1 = T.esq - .12; T.rodar = T.esq + .75; T.xRod = T.xEsq + huiDespSK('esquiva') + V * (T.rodar - T.esq - huiDurSK('esquiva'));
  T.barre = T.rodar + .12; T.lanza = T.rodar - .02; T.caza = T.rodar + .62; T.xLev = T.xRod + 300 + huiDespSK('rodar'); T.corre2 = T.rodar + huiDurSK('rodar'); T.choque = T.corre2 + .25; T.A1 = T.xEsq + 260; T.A2 = T.A1 + 300;
  /* los baches */ T.bache = [S.baches - .25 + .9, S.baches - .25 + 2.1];
  /* las redes */ T.rx0 = 2700; T.lanzaRed = T.redes + .3; T.atrapa = T.redes + .75; T.xRed = T.rx0 + V * (T.atrapa - T.redes); T.bajan = T.atrapa + .45; T.corta = S.cucharon - 1.75; T.rasga = T.corta + .14; T.sigueRed = T.corta + .55;
  /* el cucharón: lo lanza, lo esquiva, vuelve por detrás (¡CLONC!) y vuelve a la mano */
  T.cx0 = 3700; T.tira = T.cuch + .3; T.esqC = T.cuch + 1.0; T.xEsqC = T.cx0 + V * (T.esqC - T.cuch); T.correC = T.esqC + huiDurSK('esquiva'); T.xCorreC = T.xEsqC + huiDespSK('esquiva');
  T.clonc = S.ay - .1; T.xClonc = T.xCorreC + V * (T.clonc - T.correC); T.recoge = T.clonc + .75;
  /* los sombreros: tres botes y botar en el sitio */
  T.tx0 = 4380; T.salto = T.tej + .2; T.botes = [T.tej + .75, T.tej + 1.4, T.tej + 2.05, T.tej + 2.6, T.tej + 3.15, T.tej + 3.7, T.tej + 4.2]; T.bajaCj = T.tej + 4.65;
  /* el callejón */ T.aterrizaCj = T.cj + .2; T.correCj = T.cj + .38; T.frena = S.derecha - .7; T.gira = S.derecha - .42; T.vuelve = S.derechaE - .15;
  /* el hombro */ T.hx0 = 6200; T.sale3 = T.hom - .1; T.estoca3 = T.hom + .28; T.parada3 = T.hom + .2; T.hiere = T.hom + .44; T.eter = T.hom + .72; T.eterDur = 2.4; T.cabezazo = T.hom + 1.1;
  T.golpes = [[T.estoca1 + .12, 'aire', T.xEsq + 30, 120, 690, '¡FSSH!', 0], [T.barre + .14, 'aire', T.xRod + 140, 110, 690, '', 0], [T.choque, 'madera', T.A1 + 130, 150, 700, '¡TOC!', .45],
    [T.bache[0], 'esporas', 0, 0, 700, '', .15], [T.bache[1], 'esporas', 0, 0, 700, '', .15], [T.atrapa, 'red', T.xRed, 80, 700, '¡FLOP!', .35], [T.rasga, 'red', T.xRed + 20, 130, 696, '¡RAS!', .5],
    [T.esqC + .15, 'aire', T.xEsqC, 150, 690, '¡FIUU!', 0], [T.clonc, 'cuchara', T.xClonc - 6, 140, 696, '¡CLONC!', .8], [T.hiere, 'golpe', 0, 100, 696, '¡ZAS!', .6], [T.cabezazo, 'golpe', 0, 80, 700, '¡TONC!', .3]];
  T.paron = [[T.choque, .06], [T.atrapa, .05], [T.rasga, .08], [T.clonc, .12], [T.hiere, .16]];
  return (HUI_HUIT_SK = T); }
/* la ruta del cucharón: [t, x, alto, z] por la cocina, la cabeza de SKI (que lo esquiva), la vuelta grande y la cabeza otra vez */
function huiCucharonPosSK(t, T) { const [cx, cz] = HUI_SK.ALD.COCINA, K = [[T.tira, cx - 150, 110, cz - 100], [T.esqC + .15, T.xEsqC + 10, 165, 702], [T.esqC + .9, T.xEsqC - 520, 330, 560], [T.esqC + 1.7, T.xEsqC - 200, 420, 900],
    [T.clonc - .45, T.xClonc - 380, 210, 760], [T.clonc, T.xClonc - 6, 140, 698], [T.clonc + .35, lerp(T.xClonc, cx, .5), 330, 900], [T.recoge, cx - 130, 110, cz - 100]];
  if (t < K[0][0] || t > K[K.length - 1][0]) return null; let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const P = j => K[clamp(j, 0, K.length - 1)], u = (t - K[i][0]) / (K[i + 1][0] - K[i][0]), cr = (a, b, c, d) => .5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  return { x: cr(P(i - 1)[1], P(i)[1], P(i + 1)[1], P(i + 2)[1]), y: cr(P(i - 1)[2], P(i)[2], P(i + 1)[2], P(i + 2)[2]), z: cr(P(i - 1)[3], P(i)[3], P(i + 1)[3], P(i + 2)[3]), rot: (t - T.tira) * 19 }; }
/* dónde está SKI y qué hace en cada instante de SKHUI (una sola función de t: todos los planos la comparten) */
function huiSkiHuidaSK(t) { const S = SKHUI, T = huiHuiTSK(), V = HUI_V_SK(), a = huiParonSK(t, T.paron), Z = HUI_SK.ALD.Z, M = (anim, t0) => ({ anim, i: huiMovSK(a, t0, anim) });
  let o;
  if (a < T.frente) o = { x: -2400 + V * Math.max(0, a - T.sale), z: Z + (a < T.sale + .3 ? 120 * (1 - (a - T.sale) / .3) : 0), anim: 'correr', t0: T.sale, expr: 'alarma' };
  else if (a < T.am) o = { x: 0, z: 2700 - V * (a - T.frente), anim: 'huida', t0: T.frente, vista: 'frente', expr: 'alarma' };
  else if (a < T.esq) o = { x: T.amX0 + V * (a - T.am), anim: 'correr', t0: T.am, expr: 'alarma' };
  else if (a < T.esq + huiDurSK('esquiva')) o = { x: T.xEsq, ...M('esquiva', T.esq), expr: 'alarma' };
  else if (a < T.rodar) o = { x: T.xEsq + huiDespSK('esquiva') + V * (a - T.esq - huiDurSK('esquiva')), anim: 'correr', t0: T.esq, expr: 'sarcasmo' };
  else if (a < T.corre2) o = { x: T.xRod + 300 * sm(huiSegSK(a, T.rodar + .08, T.rodar + .4)), ...M('rodar', T.rodar), expr: 'alarma', vuela: true };
  else if (a < T.baches) o = { x: T.xLev + V * (a - T.corre2), anim: 'correr', t0: T.corre2, expr: a < T.choque + .5 ? 'risa' : 'alarma' };
  else if (a < T.redes) { const hop = T.bache.reduce((k, b) => Math.max(k, Math.sin(clamp((a - b + .12) / .34) * PI)), 0); o = { x: 2000 + V * (a - T.baches), y: 18 * hop, anim: 'correr', t0: T.baches, expr: hop > .3 ? 'dolor' : 'alarma' }; }
  else if (a < T.atrapa) o = { x: T.rx0 + V * (a - T.redes), anim: 'correr', t0: T.redes, expr: 'alarma' };
  else if (a < T.corta) { const k = Math.floor((a - T.atrapa) / .22) % 4; o = { x: T.xRed + [0, -3, 2, -1][k], anim: ['golpe', 'tropiezo', 'guardia', 'golpe'][k], i: [1, 1, 1, 2][k], expr: k % 2 ? 'dolor' : 'alarma', red: true }; }
  else if (a < T.sigueRed) o = { x: T.xRed, ...M('tajoArriba', T.corta), expr: 'alarma' };
  else if (a < T.cuch) o = { x: T.xRed + V * (a - T.sigueRed), anim: 'correr', t0: T.sigueRed, expr: 'risa' };
  else if (a < T.esqC) o = { x: T.cx0 + V * (a - T.cuch), anim: 'correr', t0: T.cuch, expr: 'alarma' };
  else if (a < T.correC) o = { x: T.xEsqC, ...M('esquiva', T.esqC), expr: 'alarma' };
  else if (a < T.clonc) o = { x: T.xCorreC + V * (a - T.correC), anim: 'correr', t0: T.correC, expr: 'sarcasmo' };
  else if (a < T.clonc + .3) o = { x: T.xClonc + 60 * huiSegSK(a, T.clonc, T.clonc + .3), ...M('recibe', T.clonc), expr: 'dolor' };
  else if (a < T.tej) o = { x: T.xClonc + 60 + V * .8 * (a - T.clonc - .3), anim: 'correr', t0: T.clonc, expr: 'dolor' };
  else if (a < T.cj) { const B = T.botes, hs = HUI_SK.ALD.BOTE, top = i => hs[Math.min(i, 2)][1] + 6, xs = i => hs[Math.min(i, 2)][0];
    if (a < T.salto) o = { x: T.tx0 + V * (a - T.tej), anim: 'correr', t0: T.tej, expr: 'alarma' };
    else if (a < B[0]) { const u = huiSegSK(a, T.salto, B[0]); o = { x: lerp(T.tx0 + V * (T.salto - T.tej), xs(0), u), y: lerp(0, top(0), u) + 110 * 4 * u * (1 - u), anim: 'correr', i: 1, expr: 'alarma' }; }
    else if (a < T.bajaCj) { let k = 0; while (k < B.length - 1 && a >= B[k + 1]) k++; const u = huiSegSK(a, B[k], B[k + 1] ?? T.bajaCj), alto = k < 2 ? 120 : 70 - k * 6, x0 = xs(k), x1 = k < 2 ? xs(k + 1) : xs(2);
      const pisa = a - B[k] < .09; o = { x: lerp(x0, x1, u), y: lerp(top(k), top(k + 1), u) + alto * 4 * u * (1 - u), anim: pisa ? 'caida' : 'correr', i: pisa ? 0 : 1, expr: 'alarma', dir: k >= 2 ? (k % 2 ? -1 : 1) : 1, bote: k }; }
    else { const u = huiSegSK(a, T.bajaCj, T.cj); o = { x: xs(2) + 300 * u, y: top(2) + 80 * u - 400 * u * u, anim: 'correr', i: 1, expr: 'alarma' }; } }
  else if (a < T.hom) { const X = HUI_SK.ALD.CALLEJON;
    if (a < T.aterrizaCj) o = { x: X, z: 950, y: 260 * (1 - huiSegSK(a, T.cj, T.aterrizaCj)), anim: 'reposo', vista: 'espalda', i: 0 };
    else if (a < T.correCj) o = { x: X, z: 950, anim: 'caida', i: 0, expr: 'alarma' };
    else if (a < T.frena) o = { x: X, z: 950 + 980 * huiSegSK(a, T.correCj, T.frena), anim: 'alejarse', vista: 'espalda', t0: T.correCj, lento: .55 };
    else if (a < T.gira) o = { x: X, z: 1930 + 25 * sm(huiSegSK(a, T.frena, T.gira)), anim: 'reposo', vista: 'espalda', i: 0 };
    else if (a < T.vuelve) o = { x: X, z: 1955, anim: 'reposo', vista: 'frente', t0: T.gira, expr: 'alarma' };
    else o = { x: X + 90 * huiSegSK(a, T.vuelve, T.hom), z: 1955 - 1100 * huiSegSK(a, T.vuelve, T.hom + .4), anim: 'huida', vista: 'frente', t0: T.vuelve, expr: 'alarma' }; }
  else if (a < T.parada3) o = { x: T.hx0 + V * (a - T.sale3), anim: 'correr', t0: T.sale3, expr: 'alarma' };
  else if (a < T.hiere) o = { x: T.hx0 + V * (T.parada3 - T.sale3), ...M('parada', T.parada3), expr: 'alarma' };
  else if (a < T.close) o = { x: T.hx0 + V * (T.parada3 - T.sale3), anim: 'recibe', i: Math.min(1, huiMovSK(a, T.hiere, 'recibe')), expr: 'dolor' };
  else if (a < T.sigue) o = { x: T.hx0 + V * (T.parada3 - T.sale3) - 8, anim: 'reposo', i: 0, expr: a < T.eter + 1 ? 'alarma' : a < T.eter + 1.8 ? 'dolor' : 'triste' };
  else if (a < T.pue) o = { x: T.hx0 + 120 + V * (a - T.sigue), anim: 'correr', t0: T.sigue, expr: a >= S.arte - .1 ? 'risa' : 'sarcasmo' };
  else o = { x: -1650 + V * (a - T.pue), z: HUI_SK.PUE.Z, anim: 'correr', t0: T.pue, expr: 'risa' };
  o.z = o.z ?? Z; o.a = a; o.T = T; o.hombro = a >= T.eter + T.eterDur - .1; return o; }
/* las amanitas: la lanza (puño → punta) según lo que hacen */
function huiLanzaPoseSK(x, dir, modo, u = 0, y = 0) { const hx = x + dir * 18, hy = y + 78;
  if (modo === 'estoca') { const L = 120 + 120 * u; return [hx - dir * 40, hy + 12, hx + dir * L, hy + 22]; }
  if (modo === 'barre') { const an = lerp(-.9, 1.1, u); return [hx, hy + 8, hx + dir * Math.cos(an) * 200, hy + 8 + Math.sin(an) * 60]; }
  if (modo === 'guardia') return [hx - dir * 30, hy - 10, hx + dir * 150, hy + 70];
  if (modo === 'alto') return [hx - dir * 10, hy + 60, hx - dir * 60 * u + dir * 40, hy + 60 + 200];
  if (modo === 'baja') { const an = lerp(1.75, .05, u); return [hx, hy + 60, hx + dir * Math.cos(an) * 220, hy + 60 + Math.sin(an) * 220]; }
  return [hx, hy - 30, hx + dir * 12, hy + 175]; }
const huiLanzaKSK = () => typeof REP_ANIM_SK !== 'undefined' && !!REP_ANIM_SK.amanita1;
function huiAmanitaSK(put_, t, x, z, o = {}) { const R = huiMonSK(put_, t, 'amanita', x, z, { ...o, anim: o.anim || 'reposo', sinLanza: true });
  if (o.lanza && !huiLanzaKSK()) { const L = o.lanza; put_(z - 1.5, () => huiLanzaSK(L[0], L[1], L[2], L[3], z - 1.5, { rota: o.rota })); } return R; }
function sceneHuidaSK(t) { T_TP = t; SHX = 0; SHY = 0; HUI_NOCHE_SK = 1; const S = SKHUI, T = huiHuiTSK(), K = huiSkiHuidaSK(t), a = K.a, V = HUI_V_SK(), Z = HUI_SK.ALD.Z;
  const P = huiPlanoSK(t, [[S.A, 'puerta'], [T.frente, 'frente'], [T.am, 'amanitas'], [T.baches, 'baches'], [T.redes, 'redes'], [T.cuch, 'cucharon'], [T.tej, 'tejados'], [T.cj, 'callejon'],
    [T.hom, 'hombro'], [T.close, 'eter'], [T.sigue, 'sigue'], [T.arte, 'arte'], [T.pue, 'puente']]);
  const sx = tt => huiSkiHuidaSK(tt).x, C = {
    puerta: tt => [Math.max(-2350, sx(tt) + 120), Z, 2.4, -100, 50, Z - 700, -120],
    frente: tt => { const k = huiSkiHuidaSK(tt); return [20, k.z, 2.3, -95, 70, k.z - 560, -110]; },
    amanitas: tt => [lerp(T.amX0 + 380, T.xLev + 120, sm(huiSegSK(tt, T.am + .4, T.choque + .6))), Z, 2.45, -100, 55, Z - 760, -120],
    baches: tt => [sx(tt) + 30, Z, 3.6, -80, 40, Z - 380, -80],
    redes: tt => [lerp(T.rx0 + 200, T.xRed + 60, sm(huiSegSK(tt, T.redes, T.atrapa))) + (tt > T.sigueRed ? V * .6 * (tt - T.sigueRed) : 0), Z, 2.45, -120, 55, Z - 800, -140],
    cucharon: tt => [lerp(T.cx0 + 260, T.xClonc - 40, sm(huiSegSK(tt, T.cuch, T.clonc))), Z, 2.3, -120, 50, Z - 700, -150],
    /* los botes: la cámara sigue a SKI (y sube con él, suavizada) */
    tejados: tt => { const yy = [-.3, 0, .3].reduce((m, d) => m + (huiSkiHuidaSK(tt + d).y || 0), 0) / 3, k = huiSkiHuidaSK(tt); return [k.x + 80, Z, 2.5, -(yy * .8 + 100), 50, Z - 650, -(yy * .8 + 110)]; },
    /* el callejón: la cámara se queda en la boca (fuera de los faroles y de la niebla de dentro) y sigue a SKI con tele */
    callejon: tt => { const k = huiSkiHuidaSK(tt), z = clamp(k.z, 950, 1960); return [HUI_SK.ALD.CALLEJON, z, 2.6, -90, 50, 640, -120]; },
    hombro: tt => [lerp(T.hx0 + 120, T.hx0 + 260, huiSegSK(tt, T.hom, T.close)), Z, 2.9, -100, 50, Z - 480, -105],
    eter: tt => { const k = huiSkiHuidaSK(tt); return [k.x + 16, Z, 8.4, -95, 40, Z - 220, -95]; },
    sigue: tt => [sx(tt) + 120, Z, 2.8, -95, 50, Z - 600, -110],
    arte: tt => [sx(tt) + 130, Z, 2.6, -100, 45, Z - 700, -125],
    /* el puente: un general corto (el barranco) y enseguida a su lado, en plano medio */
    puente: tt => [sx(tt) + 150, HUI_SK.PUE.Z, lerp(2.2, 2.8, sm(huiSegSK(tt, T.pue + .4, T.pue + 1.6))), -80, 60, HUI_SK.PUE.Z - 380, -120] };
  huiCamSK(t, P, C); huiEmpujeSK(t, T.golpes.map(g => [g[0], 0, 0, 0, 0, 0, g[6]])); huiTiembleSK(t, T.golpes.filter(g => g[6] >= .3).map(g => [g[0], g[6] * .8]));
  const enPuente = P.n === 'puente', Lz = (tt, d) => { const k = huiSkiHuidaSK(tt); return k; };
  /* los que persiguen: un grupo con antorchas que sale por la puerta de la Mayor y corre detrás (más despacio) */
  const turba = (put_, D, x0, t0, z0 = Z, dir = 1, n = 5, vel = 175) => { for (let i = 0; i < n; i++) { const id = ['niscalo', 'amanita', 'niscalo', 'cocinero', 'niscalo'][i % 5], d = i * .35 + hsh(i, 4) * .2, x = x0 + dir * vel * Math.max(0, t - t0 - d) - dir * i * 60, z = z0 + 60 + (i % 3) * 70;
    if (t < t0 + d) continue; huiMonSK(put_, t, id, x, z, { anim: ['correr', 'andar'], t0: t0 + d, dir, var: i % 4, pos: false, lento: .5, luz: huiLuzSK(D, x, z) });
    if (id === 'niscalo' && !huiKSK('niscalo')) put_(z - 2, () => huiAntorchaSK(t, x + dir * 20, 40, z - 2, i, 1)); } };
  const items = (put_, D) => {
    const skiO = { anim: K.anim, i: K.i, t0: K.t0, vista: K.vista, dir: K.dir ?? 1, expr: K.expr, y: (K.y || 0) + (P.n === 'puente' ? huiCombaSK(K.x) : 0), lento: K.lento, hombro: K.hombro, luz: huiLuzSK(D, K.x, K.z) };
    /* en el callejón, SKI y Pliego se pintan después de las luces (los faroles verdes, sumados encima, los lavaban): con su propio tinte de noche */
    const tarde = P.n === 'callejon', putS = tarde ? (z, f) => HUI_TARDE_SK.push([z, f]) : put_, nocheT = { col: [70, 100, 170], a: .3, modo: 'multiply' };
    if (tarde) skiO.luz = [nocheT].concat(skiO.luz ?? []);
    const R = huiSkiSK(putS, t, K.x, K.z, skiO);
    /* Pliego: en brazos (al revés); por el aire mientras SKI rueda; cerrado dentro de la red */
    if (K.vuela || (a >= T.rodar - .02 && a < T.caza)) { const u = huiSegSK(a, T.rodar - .02, T.caza), x = lerp(T.xRod + 20, T.xLev + 10, u), y = lerp(60, 58, u) + 320 * 4 * u * (1 - u);
      huiMonSK(put_, t, 'pliego', x, K.z - 3, { anim: ['cerrado', 'golpe', 'reposo'], y, rot: u * TAU * 1.5, sombra: true, k: .9 }); }
    else if (K.vista !== 'espalda' && K.vista !== 'frente') huiPliegoBrazosSK(putS, t, R, { luz: tarde ? nocheT : undefined, cerrado: K.red || (a >= T.bache[0] - .1 && a < T.bache[0] + .3) });
    else if (K.vista === 'frente') huiMonSK(putS, t, 'pliego', K.x + 8, K.z - 6, { anim: ['brazos', 'reposo'], y: 58 + (K.y || 0), dir: 1, k: .9, sombra: false, luz: tarde ? nocheT : undefined });
    /* Brusca, siempre delante y tan tranquila (trota con las patas, pero no corre) */
    if (P.n !== 'eter' && P.n !== 'callejon') { const bx = P.n === 'frente' ? 230 : P.n === 'puente' ? -300 + 130 * (t - T.pue) : K.x + 380 + 40 * Math.sin(t * .7), bz = P.n === 'frente' ? K.z - 260 : P.n === 'puente' ? HUI_SK.PUE.Z + 30 : Z + 40;
      if (P.n !== 'hombro' && P.n !== 'sigue') huiMonSK(put_, t, 'brusca', bx, bz, { anim: 'andar', t0: 0, dir: P.n === 'frente' ? -1 : 1, lento: .35, luz: huiLuzSK(D, bx, bz), y: P.n === 'puente' ? huiCombaSK(bx) : 0 }); }
    /* --- los tramos --- */
    if (P.n === 'puerta') turba(put_, D, -2420, T.sale + 1.1, Z);
    if (P.n === 'frente') { for (let i = 0; i < 6; i++) { const id = ['niscalo', 'amanita', 'cocinero', 'niscalo', 'amanita', 'niscalo'][i], z = K.z + 480 + i * 90 + Math.sin(i * 2) * 40, x = (i % 2 ? 1 : -1) * (60 + i * 18);
      huiMonSK(put_, t, id, x, z, { anim: ['correr', 'andar'], t0: i * .2, dir: i % 2 ? -1 : 1, var: i, pos: false, lento: .5, luz: huiLuzSK(D, x, z) }); if (id === 'niscalo' && !huiKSK('niscalo')) put_(z - 2, () => huiAntorchaSK(t, x + 20, 40, z - 2, i, 1)); } }
    if (P.n === 'amanitas') { const salta = u => Math.sin(clamp(u) * PI) * 60, u1 = huiSegSK(t, T.am + .05, T.am + .45), u2 = huiSegSK(t, T.am + .2, T.am + .6), cho = t >= T.choque, tb = huiSegSK(t, T.choque, T.choque + .5);
      const z1 = lerp(980, 650, u1), z2 = lerp(1040, 760, u2), x1 = T.A1 - (cho ? 30 * tb : 0), x2 = T.A2 + (cho ? 40 * tb : 0);
      const L1 = t < T.estoca1 ? huiLanzaPoseSK(x1, -1, 'guardia') : t < T.estoca1 + .4 ? huiLanzaPoseSK(x1, -1, 'estoca', sm(huiSegSK(t, T.estoca1, T.estoca1 + .12)) * (1 - huiSegSK(t, T.estoca1 + .25, T.estoca1 + .4))) : t < T.barre ? huiLanzaPoseSK(x1, -1, 'guardia') : t < T.choque ? huiLanzaPoseSK(x1, -1, 'barre', huiSegSK(t, T.barre, T.barre + .25)) : huiLanzaPoseSK(x1, 1, 'barre', 1 - .3 * tb);
      const L2 = t < T.choque - .2 ? huiLanzaPoseSK(x2, -1, 'guardia') : huiLanzaPoseSK(x2, -1, 'barre', clamp(.3 + huiSegSK(t, T.choque - .2, T.choque)));
      huiAmanitaSK(put_, t, x1, z1, { y: salta(u1), anim: cho ? ['mareo', 'reposo'] : 'reposo', dir: cho ? 1 : -1, lanza: L1, rot: cho ? .25 * Math.sin(tb * PI) : 0, quien: 'amanita', luz: huiLuzSK(D, x1, z1) });
      huiAmanitaSK(put_, t, x2, z2, { y: salta(u2), anim: cho ? ['mareo', 'reposo'] : 'reposo', dir: -1, lanza: L2, rot: cho ? -.2 * Math.sin(tb * PI) : 0, pos: false, luz: huiLuzSK(D, x2, z2) });
      turba(put_, D, T.amX0 - 900, T.am + 1.8, Z); }
    if (P.n === 'baches') for (const b of T.bache) { const xb = 2000 + V * (b - .12 - T.baches) + 40; put_(Z - 10, () => { const p = PJ(xb, 0, Z - 10), s = PS(Z - 10); ctx.fillStyle = 'rgb(70,50,36)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 34 * s, 9 * s, 0, PI, TAU); ctx.fill(); ctx.fillStyle = 'rgb(110,80,52)'; ctx.fillRect(p[0] - 26 * s, p[1] - 8 * s, 30 * s, 2 * s); }); }
    if (P.n === 'redes') { const X = huiPintaSK(), hx = 3150, hz = 1080; put_(hz, () => huiBillSK(X.casas[2].S, hx, 0, hz, { k: 1 }));
      for (let i = 0; i < 2; i++) { const salta = t >= T.bajan + i * .15, u = huiSegSK(t, T.bajan + i * .15, T.bajan + i * .15 + .5), xb = hx - 40 + i * 70, tierra = huiSegSK(t, T.bajan + .6, T.corta), xg = lerp(xb, T.xRed + 120 + i * 60, tierra);
        const enRed = t >= T.rasga + .25, x = salta ? (u < 1 ? lerp(xb, xb - 60, u) : xg) : xb, y = salta ? (u < 1 ? lerp(300, 0, u) + 90 * Math.sin(u * PI) : 0) : 300, z = salta ? lerp(hz - 20, Z + 20 + i * 30, u) : hz - 20;
        huiMonSK(put_, t, 'niscalo', x, z, { anim: enRed ? ['enredado', 'reposo'] : tierra > 0 && tierra < 1 ? 'correr' : 'reposo', t0: T.bajan, dir: -1, y, var: i, quien: i ? 'aldea' : 'niscalo', pos: i ? false : undefined, rot: enRed ? .3 * Math.sin(t * 12 + i) : 0, luz: huiLuzSK(D, x, z) });
        if (enRed) { if (typeof redMicelioSK === 'function') redMicelioSK(put_, t, x, y, z - 3, { modo: 'enreda', w: 56, h: 74, k: .8 }); else put_(z - 3, () => huiRedSK(t, x, z - 3, 70, 1, null, { k: .6 })); } }
      /* la red: vuela desde el tejado, envuelve, se corta y cae en dos mitades */
      if (typeof redMicelioSK === 'function') { /* la red de K: vuela desde el tejado, envuelve a SKI (y a Pliego) y, cortada, se suelta y cae */
        if (t >= T.lanzaRed && t < T.atrapa) redMicelioSK(put_, t, T.xRed, 90, Z - 3, { modo: 'vuela', t0: T.lanzaRed, dur: T.atrapa - T.lanzaRed, desde: [hx - 40, 300, hz], r: 60 });
        else if (t >= T.atrapa && t < T.rasga) redMicelioSK(put_, t, T.xRed, 0, Z - 4, { modo: 'enreda', w: 110, h: 165 });
        else if (t >= T.rasga && t < T.rasga + 1.4) redMicelioSK(put_, t, T.xRed, 80, Z - 4, { modo: 'cortada', t0: T.rasga, dur: 1.2, r: 62 }); }
      else { if (t >= T.lanzaRed && t < T.atrapa) put_(Z - 3, () => { const u = huiSegSK(t, T.lanzaRed, T.atrapa); huiRedSK(t, lerp(hx - 40, T.xRed, u), lerp(hz, Z - 3, u), 40 + 40 * u, .25, null); });
        if (t >= T.atrapa && t < T.rasga + 1.6) put_(Z - 4, () => huiRedSK(t, T.xRed, Z - 4, 150, sm(huiSegSK(t, T.atrapa, T.atrapa + .2)), T.rasga)); } }
    if (P.n === 'cucharon') { const [cx, cz] = HUI_SK.ALD.COCINA, lanza = t >= T.tira - .2 && t < T.tira + .2, coge = t >= T.recoge - .1 && t < T.recoge + .4;
      huiMonSK(put_, t, 'cocinero', cx - 150, cz - 100, { anim: lanza ? ['lanza', 'reposo'] : coge ? ['coge', 'reposo'] : 'reposo', t0: lanza ? T.tira - .2 : T.recoge - .1, dir: -1, luz: huiLuzSK(D, cx - 150, cz - 100), rot: lanza ? -.15 : 0, cucharon: t < T.tira || t >= T.recoge });
      /* el cucharón en vuelo: mi trayectoria (esquiva, ¡CLONC! y vuelta a la mano); el dibujo, el de K si está */
      const Cu = huiCucharonPosSK(t, T), kc = typeof cucharonSK === 'function' && huiKSK('cocinero');
      if (Cu && Cu.y > 0 && t > T.tira && t < T.recoge) { if (kc) cucharonSK(put_, t, Cu.x, Cu.y, Cu.z - 2, { giro: Cu.rot, k: 1.2 }); else put_(Cu.z - 2, () => huiCucharonSK(Cu.x, Cu.y, Cu.z - 2, Cu.rot, 1.3)); }
      else if (!kc && (t < T.tira || t > T.recoge)) put_(cz - 104, () => huiCucharonSK(cx - 120, 70, cz - 104, -1.1, 1.3));
      turba(put_, D, T.cx0 - 700, T.cuch + .5, Z, 1, 4); }
    if (P.n === 'tejados') { for (let i = 0; i < 5; i++) { const id = i % 2 ? 'amanita' : 'niscalo', x = 4650 + i * 210, z = Z + 140 + (i % 2) * 60, sal = Math.max(0, Math.sin(t * 7 + i * 1.7)) * 30;
        huiMonSK(put_, t, id, x, z, { anim: ['salta', 'hurra', 'reposo'], t0: i * .3, dir: K.x < x ? -1 : 1, var: i, y: sal, pos: id === 'niscalo' && i === 0 ? undefined : false, quien: 'niscalo', luz: huiLuzSK(D, x, z) }); if (id === 'niscalo' && !huiKSK('niscalo')) put_(z - 2, () => huiAntorchaSK(t, x + 20, 40 + sal, z - 2, i, 1)); } }
    if (P.n === 'callejon') { const u = huiSegSK(t, T.vuelve - .6, T.vuelve); if (u > 0) huiMonSK(put_, t, 'niscalo', 5930 + 40 * (1 - u), 900, { anim: 'reposo', dir: 1, var: 0, pos: false, luz: huiLuzSK(D, 5930, 900) }); }
    if (P.n === 'hombro' || P.n === 'sigue') { const xa = T.hx0 + V * (T.parada3 - T.sale3) + 170, u = huiSegSK(t, T.sale3 - .3, T.sale3 + .1), za = lerp(960, Z + 20, u), cae = t >= T.cabezazo, tc = huiSegSK(t, T.cabezazo, T.cabezazo + .3);
      const L = t < T.estoca3 ? huiLanzaPoseSK(xa, -1, 'guardia') : t < T.cabezazo ? huiLanzaPoseSK(xa, -1, 'estoca', sm(huiSegSK(t, T.estoca3, T.hiere))) : null;
      huiAmanitaSK(put_, t, xa + (cae ? 40 * tc : 0), za, { anim: cae ? ['tendido', 'caer', 'reposo'] : 'reposo', dir: -1, lanza: L, rot: cae ? -PI / 2 * tc : 0, quien: 'amanita', luz: huiLuzSK(D, xa, za) });
      if (cae) { if (!L) put_(za + 6, () => huiLanzaSK(xa - 140, 4, xa + 100, 6, za + 6)); const bx = xa + 70, bz = za + 30; huiMonSK(put_, t, 'brusca', bx, bz, { anim: 'masticar', t0: 0, dir: -1, luz: huiLuzSK(D, bx, bz) }); }
      else if (t >= T.cabezazo - .5) { const u2 = huiSegSK(t, T.cabezazo - .5, T.cabezazo), bx = lerp(xa + 400, xa + 60, u2), bz = za + 30; huiMonSK(put_, t, 'brusca', bx, bz, { anim: 'andar', t0: 0, dir: -1, lento: .35, luz: huiLuzSK(D, bx, bz) }); } }
    if (P.n === 'arte') turba(put_, D, K.x - 1300, T.arte, Z, 1, 5, 200);
    if (P.n === 'puente') { for (let i = 0; i < 4; i++) { const x = -2600 + 190 * Math.max(0, t - T.pue - 1.2 - i * .3) - i * 70, z = HUI_SK.PUE.Z + 40 + (i % 2) * 60; if (t < T.pue + 1.2 + i * .3) continue; huiMonSK(put_, t, i % 2 ? 'amanita' : 'niscalo', x, z, { anim: ['correr', 'andar'], t0: T.pue, dir: 1, var: i, pos: false, lento: .5 }); } }
    /* el éter que brota del hombro: la herida (sin gore: un tajo oscuro) y el éter que la cubre (eterFxSK de K), sobre SKI */
    if (a >= T.hiere && a < T.eter + T.eterDur + .5 && P.n !== 'puente') { const [hx, hh, hz] = huiHombroSK(R); put_(K.z - 3.5, () => { if (typeof eterFxSK === 'function') eterFxSK(hx, hh, hz, T.eter, { t, r: 4, dur: T.eterDur, herida: true, queda: false, k: 1 });
      else { const s = PS(hz), p = PJ(hx, -hh, hz), u = huiSegSK(t, T.eter, T.eter + T.eterDur); ctx.fillStyle = u > 0 ? `rgba(30,18,50,${.9})` : 'rgb(116,26,38)'; ctx.beginPath(); ctx.arc(p[0], p[1], (u > 0 ? 3 + 6 * Math.min(1, u * 2) : 3) * s, 0, TAU); ctx.fill(); if (u > 0) LGF(p[0], p[1], 40 * s, '150,100,255', .5 * Math.sin(u * PI)); } }); }
    /* los golpes */
    for (const G of T.golpes) { if (t < G[0] || t > G[0] + .9) continue; const g = G.slice(); if (!g[2]) { g[2] = K.x + (g[1] === 'golpe' && g[5] === '¡TONC!' ? 260 : 26); } if (g[5] === '¡TONC!' && P.n !== 'hombro' && P.n !== 'eter') continue; put_(g[4] - 8, () => huiGolpeSK(t, g)); }
  };
  if (enPuente) huiMundoSK(t, 'puenteRaicesSK', huiPuenteFbSK, { noche: true, grado: .6 }, items);
  else { HUI_TARDE_SK = []; huiMundoSK(t, 'aldeaSetasSK', huiAldeaFbSK, { noche: true, grado: .6, botes: P.n === 'tejados' ? HUI_SK.ALD.BOTE.map(([x, h], i) => [x, h, K.bote != null && Math.min(K.bote, 2) === i ? clamp(1 - (K.a - T.botes[K.bote]) / .2) : 0]) : null }, items,
    { antesLuz: () => { const L = HUI_TARDE_SK.sort((p, q) => q[0] - p[0]); HUI_TARDE_SK = []; for (const [, f] of L) f(); T0(); } }); }
  huiEsporasSK(t, { n: 60, col: '140,200,255', vel: -6, a: .5 });
  if (P.n === 'eter') { slowVig(.6); }
  if (['puerta', 'amanitas', 'cucharon', 'tejados', 'arte', 'puente'].includes(P.n) && !(P.n === 'tejados' && t >= S.izquierda - .2)) { if (P.n === 'puente' || P.n === 'arte') POS.ski = H * .25; }
  if (P.n === 'callejon') POS.pliego = POS.ski;
  huiGrimrSK(); if (P.n === 'sigue') POS.grimr = POS.ski;
  fadeTo('#000', 1 - huiSegSK(t, S.A, S.A + .12)); }

/* ===================================================================== UTILERÍA DE K CON RESPALDO =====================================================================
   el contrato (contratoSK de K: 'original' | 'nuevo' | 'hoja'…) o mi rollo / mi hoja; la bufanda (bufandaSK de K) o la mía */
function huiContratoSK(put_, t, x, y, z, o = {}) { const f = huiFnSK('contratoSK'); if (f) { f(put_, t, x, y, z, { tipo: o.tipo || 'original', giro: o.rot || 0, arruga: o.arruga || 0, k: o.k || 1, dir: o.dir, firma: o.firma, escrito: o.lineas }); return; }
  put_(z, () => o.tipo === 'original' ? huiRolloSK(x, y, z, o) : huiHojaSK(x, y, z, o)); }
function huiBufandaKSK(put_, t, x, y, z, o = {}) { const f = huiFnSK('bufandaSK'); if (f) { f(put_, t, x, y, z, { modo: o.modo || 'colgada', k: o.k || 1, dir: o.dir }); return; } put_(z, () => huiBufandaSK(x, y, z, { ...o, t })); }
/* SKI por una coreografía: L = [[t0, anim, {dx, hasta, dir, expr, i, y, rot…}], …]; cada tramo dura hasta el siguiente. El desplazamiento es el de
   SKI.DESPLAZA (por dir) a lo largo del movimiento, o o.dx repartido de t0 a o.hasta (o al siguiente). → { x, anim, t0, dir, … } */
function huiCoreoSK(t, x0, L, dir0 = 1) { let x = x0, dir = dir0;
  for (let i = 0; i < L.length; i++) { const [a, anim, o = {}] = L[i], b = i < L.length - 1 ? L[i + 1][0] : 1e9; if (o.dir) dir = o.dir;
    const una = HUI_UNA_SK.includes(anim) && SKI.ANIM.tres4[anim], D = o.dx ?? (una ? huiDespSK(anim, dir) : 0), dur = o.dx != null ? Math.min(b, o.hasta ?? b) - a : (una ? huiDurSK(anim) : 0);
    if (t < b || i === L.length - 1) { const u = dur > 0 ? clamp((t - a) / dur) : 1; return { ...o, x: x + D * u, anim, t0: a, dir }; } x += D; }
  return { x, anim: 'reposo', t0: 0, dir }; }

/* ===================================================================== 9 · EL PUENTE DE RAÍCES (SKPUE) =====================================================================
   SKI cruza con Pliego en brazos; «¡Alto en nombre de la cena!»; deja a Pliego en la orilla y se planta.
   EL COMBATE (13,5 s, de S.combate a S.parada; ningún golpe se repite; SKI torpe hasta el final; los tiempos, desde S.combate):
     0,00 la amanita 1 avanza girando la lanza (el molinete; crujen las tablas) · 1,25 barrido bajo: SKI lo salta hacia atrás (¡FIUU!) ·
     2,05 tajo de SKI, que ella para con el asta atravesada (¡TOC!; a él le vibran las manos) · 2,75 la 1 se agacha y la 2 salta por encima: la
     estocada larga desde el aire; a SKI se le levanta una tabla (¡CRAC!), tropieza, la lanza le pasa por encima y su espadazo a ciegas la desvía
     (¡CLINC!) · 3,85 primer plano: SKI, muy satisfecho de sí mismo, y un sombrero que entra por la izquierda (¡BOING!): el cabezazo lo lanza contra la
     barandilla de raíces, que se comba (¡ÑIIC!) y lo devuelve · 4,98 sale despedido en estocada contra el sombrero (¡PLOF!, esporas) · 5,55 la 1 se
     tambalea en el borde (¡CRIIIC!) y la 2 la engancha con el asta y la salva · 7,05 tajo de SKI: la 2 se agacha y la espada se clava en las tablas
     (¡TONC!) · 8,00 al soltarla, de culo, y la estocada de la 2 le pasa por encima (¡FIUU!) · 9,06 rueda y la 2 le pincha los talones tres veces
     (¡TAC! ¡TOC! ¡TUNC!: se le queda clavada) · 10,00 tajo arriba a la lanza clavada, que salta y le da en el sombrero (¡PONG!): la 2 da una vuelta
     en el aire · 10,85 se miran · 11,35 el grito, ¡TUM!, y la carga a saltitos de las dos · 12,95 la 2 salta: el ataque combinado ·
     13,50 LA PARADA Y CONTRA limpias (¡CLANG! con parón; ¡CHAS!): la 1 se queda con media lanza (la punta sale volando) y la 2 sin nada (su lanza
     gira y cae al barranco); se miran las manos.
   Se mira la espada (plano bajo, bandas, esporas doradas). «...Oh.» Corre a la orilla y corta las raíces (¡CRAC! ×3): la 1 carga con su palo, la 2
   huye; el puente se descuelga y caen al mar de esporas, y rebotan. Al otro lado, la Seta Mayor con el original; Pliego cita la cláusula catorce;
   Brusca se come el original; «...ingerido.» */
let HUI_PUET_SK = null;
/* el tramo de una coreografía que toca en t: L = [[t0, anim, {…}], …] (vale el último que ha empezado) → { anim, t0, … } */
function huiPueAmTramoSK(t, L) { let j = 0; while (j < L.length - 1 && t >= L[j + 1][0]) j++; const [t0, anim, o = {}] = L[j]; return { ...o, anim, t0 }; }
function huiPueTSK() { if (HUI_PUET_SK) return HUI_PUET_SK; const S = SKPUE, T = {}, V = HUI_V_SK(), c = S.combate, Q = HUI_SK.PUE, Z = Q.Z;
  T.x0 = -120; T.frena = S.alto + .21; T.xFrena = T.x0 + V * (T.frena - S.A); T.gira = S.alto + .5; T.deja = S.alto + .75; T.guardia = S.altoE - .5;
  /* EL COMBATE (los golpes, en el cuadro en que tocan) */
  T.mol = c; T.cruje = [c + .45, c + .95]; T.barre = c + 1.25; T.fiuu1 = T.barre + .24; T.esq = c + 1.33;
  T.tajoH = c + 2.05; T.toc = T.tajoH + .16; T.bloq = T.toc - .14; T.vibra = T.toc + .1;
  T.agacha = c + 2.75; T.salto = c + 2.8; T.despega = T.salto + .28; T.aterriza = T.salto + .63; T.trop = c + 3.12; T.crac = T.trop + .06; T.clinc = T.trop + .3; T.fiuu2 = T.clinc - .07;
  T.cerca = c + 3.85; T.cabe = c + 4.0; T.boing = T.cabe + .48; T.baranda = T.boing + .37; T.estoc = c + 4.98; T.plof = T.estoc + .16;
  T.tamb = c + 5.55; T.criic = c + 5.85; T.engancha = c + 6.45; T.tiron = c + 6.8; T.salva = c + 7.0;
  T.tajo = c + 7.05; T.tonc = T.tajo + .18; T.clava = T.tonc + .07; T.ataca2 = c + 8.0; T.suelta = c + 8.08; T.fiuu3 = T.ataca2 + .15;
  T.pincha = c + 9.05; T.pinchazos = [.1, .3, .5].map(d => T.pincha + d); T.rodar = c + 9.06; T.tira = T.pincha + .6; T.vuelve = c + 9.62;
  T.arriba = c + 10.0; T.pong = T.arriba + .16; T.vuelta = T.pong + .56; T.miran = c + 10.85; T.grito = c + 11.35; T.pisan = c + 11.45; T.cargaA = c + 11.9; T.salta2 = c + 12.95;
  T.saltitos = []; for (let s = T.cargaA + .25; s < T.salta2; s += .25) T.saltitos.push(s);
  T.parada = S.parada; T.clang = S.parada + .06; T.paronD = .18; T.contra = S.parada + .38; T.chas = T.contra + .14; T.manos = T.chas + .45;
  T.corre = S.ohE - .45; T.llega = S.corta - .1; T.corta1 = S.corta; T.corta2 = S.corta + .5; T.cortes = [S.corta + .17, S.corta + .62, S.corta + .92]; T.cae = S.corta + 1.07;
  T.caida = [T.cae + .15, T.cae + .3]; T.g = 980; T.mira2 = S.otro_lado + .17;
  T.carga = S.corta + .2;
  /* la coreografía de SKI (dir 1: mira a la derecha; -1: a las amanitas) */
  T.L = [[S.A, 'correr', { dx: T.xFrena - T.x0, hasta: T.frena, expr: 'risa' }], [T.frena, 'reposo', { dx: 15, hasta: T.frena + .2, i: 0, expr: 'alarma', derrapa: true }], [T.gira, 'reposo', { dir: -1, expr: 'alarma' }],
    [T.guardia, 'guardia', { expr: 'sarcasmo' }], [c, 'guardia', { expr: 'alarma' }], [T.esq, 'esquiva', { expr: 'alarma' }], [T.esq + .45, 'guardia', { expr: 'sarcasmo' }],
    [T.tajoH, 'tajoH', { dx: -30, hasta: T.toc, expr: 'sarcasmo' }], [T.tajoH + .56, 'guardia', { expr: 'dolor' }], [T.trop, 'tropiezo', { expr: 'alarma' }], [T.trop + .7, 'guardia', { expr: 'risa' }],
    [T.boing, 'golpe', { dx: 45, hasta: T.baranda, expr: 'dolor' }], [T.estoc, 'estocada', { dx: -50, hasta: T.plof, expr: 'sarcasmo' }], [T.estoc + .56, 'guardia', { expr: 'sarcasmo' }],
    [T.tamb + .3, 'guardia', { expr: 'alarma' }], [T.tajo, 'tajo', { expr: 'sarcasmo' }], [T.clava, 'espadaAtascada', { expr: 'alarma' }], [T.suelta, 'recibe', { expr: 'alarma' }],
    [T.rodar, 'rodar', { dir: 1, expr: 'alarma' }], [T.rodar + .48, 'guardia', { expr: 'alarma' }], [T.vuelve, 'guardia', { dir: -1, dx: -50, hasta: T.arriba - .04, expr: 'sarcasmo' }],
    [T.arriba, 'tajoArriba', { expr: 'sarcasmo' }], [T.arriba + .5, 'guardia', { expr: 'sarcasmo' }], [T.grito, 'guardia', { expr: 'alarma' }], [T.parada, 'parada', { expr: 'alarma' }],
    [T.contra, 'contra', {}], [T.contra + .4, 'contra', { i: 4 }], [T.corre, 'correr', { dir: 1, dx: 0, expr: 'alarma' }], [T.llega, 'reposo', { dir: -1, expr: 'alarma' }], [T.corta1, 'tajoH', { expr: 'sarcasmo' }],
    [T.corta2, 'tajo', { expr: 'sarcasmo' }], [T.corta2 + .45, 'reposo', { expr: 'alarma', i: 0 }], [T.cae + 2.2, 'reposo', { expr: 'risa' }], [T.mira2, 'reposo', { dir: 1, expr: 'sarcasmo' }]];
  /* dónde acaba la carrera: hasta la orilla (x 740) */
  const xc = huiCoreoSK(T.corre - .01, T.x0, T.L).x; T.xCorre = xc; T.L[T.L.findIndex(L => L[0] === T.corre)][2].dx = (HUI_SK.PUE.X1 + 40) - xc; T.L[T.L.findIndex(L => L[0] === T.corre)][2].hasta = T.llega;
  T.paron = [[T.toc, .07], [T.clinc, .05], [T.boing, .1], [T.plof, .06], [T.tonc, .06], [T.pong, .05], [T.clang, T.paronD]];
  const xs = tt => huiCoreoSK(tt, T.x0, T.L).x; T.xSki = tt => xs(huiParonSK(tt, T.paron));
  /* LAS AMANITAS: a1 (la del bigote) y a2 (la joven). Ruta [[t, x, z], …] (suave entre claves) y coreografía [[t0, anim, {…}], …], atadas a donde está SKI */
  T.a1 = 380; T.a2 = 200; T.llegaA = S.combate - .15;
  const xg = xs(c), xP = xs(T.parada), xK1 = xP - 112, xK2 = xP - 192;
  T.r1 = [[T.llegaA, T.a1, Z], [c + .05, T.a1, Z], [T.barre - .05, xg - 110, Z], [T.fiuu1 - .06, xg - 110, Z], [T.fiuu1 + .04, xg - 100, Z], [T.bloq, xg - 110, Z], [T.toc, xg - 112, Z], [T.toc + .12, xg - 122, Z],
    [T.aterriza + .3, xg - 122, Z], [T.cabe - .05, xg - 145, Z], [T.boing - .1, xg - 145, Z], [T.boing, xs(T.boing) - 90, Z], [T.boing + .3, xs(T.plof) - 95, Z], [T.plof, xs(T.plof) - 95, Z],
    [T.tamb, xs(T.plof) - 125, Z - 34], [T.tiron, xs(T.plof) - 125, Z - 34], [T.salva, xs(T.plof) - 142, Z - 4], [T.miran - .3, xs(T.plof) - 160, Z], [T.cargaA, xs(T.plof) - 160, Z],
    [T.parada - .16, xK1, Z], [T.chas, xK1, Z], [T.chas + .4, xK1 - 28, Z]];
  T.r2 = [[T.llegaA, T.a2, Z + 50], [c + .6, T.a2, Z + 50], [c + 2.4, xg - 215, Z + 20], [T.despega, xg - 215, Z + 20], [T.aterriza, xs(T.aterriza) - 100, Z + 10], [T.aterriza + .6, xs(T.aterriza) - 190, Z + 40],
    [T.tamb + .3, xs(T.aterriza) - 190, Z + 40], [T.engancha - .05, xs(T.plof) - 92, Z + 5], [T.tiron, xs(T.plof) - 92, Z + 5], [T.salva, xs(T.plof) - 78, Z], [T.tajo + .05, xs(T.plof) - 78, Z], [T.tonc, xs(T.plof) - 102, Z],
    [T.ataca2, xs(T.plof) - 102, Z], [T.ataca2 + .2, xs(T.plof) - 94, Z], [T.ataca2 + .55, xs(T.plof) - 94, Z],
    [T.pincha, xs(T.pinchazos[0]) - 75, Z], ...T.pinchazos.map(tp => [tp, xs(tp) - 69, Z]), [T.pong, xs(T.pinchazos[2]) - 69, Z], [T.vuelta, 350, Z - 15], [T.grito, 350, Z - 15], [T.cargaA, 360, Z - 20],
    [T.salta2, xK2, Z - 22], [T.parada - .16, xK2 + 25, Z - 22], [T.chas, xK2 + 25, Z - 22], [T.chas + .4, xK2 - 30, Z - 18]];
  const comb = [[T.grito, 'combinado', { i: 0 }], [T.grito + .1, 'combinado', { i: 1 }], [T.cargaA, 'combinado', { i: 2 }], [T.parada - .16, 'combinado', { i: 3 }], [T.parada, 'combinado', { i: 4 }], [T.clang + .02, 'combinado', { i: 5 }],
    [T.chas, 'recibe', {}], [T.manos, 'manos', {}]];
  T.L1 = [[T.llegaA, 'corta', { expr: 'enfado' }], [T.mol, 'molinete', {}], [T.barre, 'barrido', {}], [T.barre + .56, 'reposo', { expr: 'enfado' }], [T.bloq, 'bloqueo', {}], [T.agacha, 'agacha', {}],
    [T.aterriza + .1, 'reposo', { expr: 'enfado' }], [T.cabe, 'cabezazo', {}], [T.plof, 'recibe', {}], [T.tamb, 'tambalea', {}], [T.tiron, 'reposo', { expr: 'sorpresa' }], [T.salva + .4, 'reposo', { expr: 'mareo' }],
    [T.salva + 1.4, 'reposo', { expr: 'enfado' }], [T.miran, 'reposo', { dir: -1, expr: 'parpadeo' }], [T.miran + .2, 'reposo', { dir: -1, expr: 'serio' }], ...comb];
  T.L2 = [[T.llegaA, 'corta', { expr: 'enfado' }], [c + .6, 'andar', {}], [c + 2.4, 'reposo', { expr: 'enfado' }], [T.salto, 'salto', {}], [T.aterriza + .12, 'reposo', { expr: 'enfado' }], [T.tamb + .3, 'andar', {}],
    [T.engancha, 'corta', { expr: 'enfado' }], [T.tiron, 'tira', { i: 1 }], [T.salva, 'reposo', { expr: 'serio' }], [T.tajo + .05, 'agacha', {}], [T.tonc + .25, 'reposo', { expr: 'enfado' }],
    [T.ataca2, 'ataca', {}], [T.ataca2 + .55, 'andar', {}], [T.pincha, 'pincha', {}], [T.tira, 'tira', {}], [T.pong, 'cae', {}], [T.vuelta, 'rebota', {}], [T.vuelta + .32, 'reposo', { expr: 'mareo' }],
    [T.miran + .2, 'reposo', { expr: 'parpadeo' }], [T.miran + .4, 'reposo', { expr: 'enfado' }], ...comb];
  /* la carga, cuando el puente ya se está cortando: la 1 carga con su palo y la 2 huye */
  T.xM = [T.r1[T.r1.length - 1][1], T.r2[T.r2.length - 1][1]]; T.zM = [Z, Z - 18]; T.vC = [170, -150];
  /* las caídas y los rebotes: [cuándo toca las esporas, …] y dónde */
  const caeEn = k => T.caida[k] + Math.sqrt(2 * (HUI_SK.PUE.SIMA + 40) / T.g), dur = h => 2 * Math.sqrt(2 * h / T.g);
  T.rebota = [0, 1].map(k => { const L = [caeEn(k)]; for (const h of [150, 60, 20]) L.push(L[L.length - 1] + dur(h)); return L; });
  T.splash = [0, 1].map(k => [T.rebota[k][0], T.xM[k] + T.vC[k] * (T.caida[k] - T.carga) - 40 * Math.sign(T.vC[k]), T.zM[k]]);
  /* Brusca y el original */
  T.mira = S.parrafoE - 1.4; T.va = S.parrafoE - .8; T.come = S.come; T.traga = S.ingerido - .2; T.mayorLlega = S.otro_lado + 1.0; T.seVa = S.preciosa2E - .8;
  HUI_PUET_SK = T;
  /* los golpes: [t, tipo, x, alto, z, 'TEXTO', fuerza, propio (suena con lo suyo, no con el genérico)] */
  const A = (tt, k) => huiPueAmSK(tt, k) || { x: xs(tt) - 110, y: 0, z: Z };
  T.golpes = [[T.fiuu1, 'aire', A(T.fiuu1, 0).x + 75, 18, Z - 8, '¡FIUU!', 0], [T.toc, 'madera', (xs(T.toc) + A(T.toc, 0).x) / 2 + 12, 80, Z - 8, '¡TOC!', .5],
    [T.crac, 'madera', xs(T.crac) + 6, 6, Z - 8, '¡CRAC!', .35, true], [T.fiuu2, 'aire', xs(T.fiuu2) + 20, 128, Z - 8, '¡FIUU!', 0], [T.clinc, 'metal', xs(T.clinc) - 42, 118, Z - 8, '¡CLINC!', .5],
    [T.boing, 'golpe', xs(T.boing) - 22, 100, Z - 8, '¡BOING!', .7, true], [T.baranda, 'madera', xs(T.baranda) + 25, 40, Z - 44, '¡ÑIIC!', .3, true], [T.plof, 'esporas', A(T.plof, 0).x + 6, 100, Z - 8, '¡PLOF!', .5, true],
    [T.criic, 'madera', A(T.criic, 0).x - 10, 62, Z - 44, '¡CRIIIC!', .25, true], [T.tonc, 'madera', xs(T.tonc) - 70, 30, Z - 8, '¡TONC!', .6], [T.fiuu3, 'aire', xs(T.fiuu3) - 5, 85, Z - 8, '¡FIUU!', 0],
    ...T.pinchazos.map((tp, j) => [tp, 'madera', A(tp, 1).x + 50, 8, Z - 8, ['¡TAC!', '¡TOC!', '¡TUNC!'][j], .22 + .1 * j, true]),
    [T.pong, 'golpe', A(T.pong, 1).x + 18, 118, Z - 8, '¡PONG!', .6, true], [T.pisan, 'madera', (A(T.pisan, 0).x + A(T.pisan, 1).x) / 2, 4, Z + 12, '¡TUM!', .4, true],
    [T.clang, 'metal', xs(T.clang) - 48, 118, Z - 8, '¡CLANG!', 1], [T.chas, 'madera', xs(T.chas) - 62, 112, Z - 8, '¡CHAS!', .9],
    [T.cortes[0], 'madera', Q.X1 + 4, 20, Z - 8, '¡CRAC!', .6], [T.cortes[1], 'madera', Q.X1 + 4, 30, Z - 8, '¡CRAC!', .7], [T.cortes[2], 'madera', Q.X1 + 4, 10, Z - 8, '¡CRAC!', .8]];
  /* las tablas que crujen o saltan: [t, x, z, fuerza, modo ('cruje' | 'salta')] */
  T.tablas = [[T.cruje[0], A(T.cruje[0], 0).x + 8, Z, .45, 'cruje'], [T.cruje[1], A(T.cruje[1], 0).x - 8, Z, .55, 'cruje'], [T.crac, xs(T.crac) + 6, Z, 1, 'salta'],
    [T.pisan, (A(T.pisan, 0).x + A(T.pisan, 1).x) / 2, Z + 12, .9, 'cruje'], ...T.saltitos.map((s, j) => [s, A(s, j % 2).x, A(s, j % 2).z, .3, 'cruje'])];
  /* lo que vuela tras el ¡CHAS!: la punta de la lanza de a1 y la lanza entera de a2 (al barranco): [x0, alto0, z0, vx, vy, vz, giro0, vgiro] */
  const P1 = A(T.chas, 0), P2 = A(T.chas, 1);
  T.vuelan = [{ parte: 'punta', p: [P1.x + 95, 150, Z - 4], v: [70, 380, -85], g: [-.6, 15] }, { parte: 'entera', p: [P2.x + 30, 105, Z + 22], v: [105, 520, -75], g: [.4, 9] }];
  T.vuelan.forEach(F => { const a = -.5 * T.g, b = F.v[1], cc = F.p[1] + Q.SIMA + 60; F.dur = (-b - Math.sqrt(b * b - 4 * a * cc)) / (2 * a); });
  return T; }
/* la amanita del puente: dónde está y qué hace (k 0: a1, 1: a2) → { x, y, z, anim, t0, i, dir, expr, arma, rot, ta (el tiempo de su cuadro) } */
function huiPueAmSK(t, k) { const S = SKPUE, T = huiPueTSK(), Q = HUI_SK.PUE, Z = Q.Z + (k ? 50 : 0), xF = k ? T.a2 : T.a1, ent = S.alto - 1.9 + k * .25;
  if (t < ent) return null;
  if (t < T.llegaA) { const u = huiSegSK(t, ent, T.llegaA); return { x: lerp(Q.X0 - 400, xF, u), y: 0, z: Z, anim: 'correr', dir: 1, ta: t }; }
  const arma = t < T.chas ? 'lanza' : k ? 'ninguna' : 'rota';
  if (t < T.carga) { const a = huiParonSK(t, T.paron), R = huiRutaSK(a, k ? T.r2 : T.r1, false), M = huiPueAmTramoSK(a, k ? T.L2 : T.L1);
    let y = 0, rot;
    if (k && a >= T.despega && a < T.aterriza) y += 70 * Math.sin(PI * huiSegSK(a, T.despega, T.aterriza));
    if (k && a >= T.pong && a < T.vuelta) y += 45 * Math.sin(PI * huiSegSK(a, T.pong, T.vuelta));
    if (a >= T.cargaA && a < T.parada - .16 && !(k && a >= T.salta2)) y += 9 * Math.abs(Math.sin(PI * (a - T.cargaA + k * .12) / .25));
    if (k && a >= T.salta2 && a < T.parada + .3) y += 70 * Math.sin(PI * huiSegSK(a, T.salta2, T.parada + .3));
    if (a >= T.chas && a < T.chas + .3) y += 14 * Math.sin(PI * huiSegSK(a, T.chas, T.chas + .3));
    return { x: R.x, y, z: R.z, anim: M.anim, t0: M.t0, i: M.i, dir: M.dir || 1, expr: M.expr, arma, rot, ta: a }; }
  /* LA CARGA (no se enteran de que el puente se corta), LA CAÍDA y LOS REBOTES */
  const zc = T.zM[k], v = T.vC[k], dk = Math.sign(v), x0 = T.xM[k], tf = T.caida[k], xc = x0 + v * (Math.min(t, tf) - T.carga);
  if (t < tf) return { x: xc, y: huiPuenteYSK(xc, t, T.cae), z: zc, anim: k ? 'huye' : 'correr', t0: T.carga, dir: dk, arma, expr: k ? undefined : 'enfado', ta: t };
  const R = T.rebota[k], h0 = huiPuenteYSK(xc, tf, T.cae), xx = xc - 40 * dk * huiSegSK(t, tf, R[0]);
  if (t < R[0]) { const a = t - tf; return { x: xx, y: h0 - .5 * T.g * a * a, z: zc, anim: ['cae', 'reposo'], t0: tf, dir: dk, rot: a * (k ? -7 : 6), arma, cayendo: true, ta: t }; }
  const base = -HUI_SK.PUE.SIMA; let j = 0; while (j < R.length - 1 && t >= R[j + 1]) j++; const hs = [150, 60, 20, 0][j], a = t - R[j], d = j < R.length - 1 ? R[j + 1] - R[j] : 1, u = clamp(a / d);
  const y = base + (hs ? hs * 4 * u * (1 - u) : 0);
  return { x: xx, y, z: zc, anim: j >= 3 ? ['mareada', 'reposo'] : ['rebota', 'reposo'], t0: R[j], dir: dk, rot: j < 3 ? (k ? -1 : 1) * u * TAU * .5 : 0, arma, expr: 'mareo', abajo: true, ta: t }; }
/* la pinta: el sprite de K con su arma (lanza, rota o ninguna); sin K, el respaldo con la lanza de palo */
function huiPueAmPintaSK(put_, t, k, D) { const A = huiPueAmSK(t, k); if (!A) return null; const T = huiPueTSK(); if (t < T.carga) A.y += huiCombaSK(A.x);
  huiMonSK(put_, A.ta ?? t, 'amanita', A.x, A.z, { anim: A.anim, t0: A.t0, i: A.i, dir: A.dir, y: A.y, rot: A.rot || undefined, expr: A.expr, arma: A.arma, var: k, quien: 'amanita', pos: k ? false : undefined, luz: huiLuzSK(D, A.x, A.z), sombra: !A.abajo && !A.cayendo });
  if (!huiLanzaKSK() && A.arma !== 'ninguna') { const L = huiLanzaPoseSK(A.x, A.dir, 'guardia', 0, A.y); put_(A.z - 1.5, () => huiLanzaSK(L[0], L[1], L[2], L[3], A.z - 1.5, { rota: A.arma === 'rota' })); }
  return A; }
/* una tabla del puente que cruje (se hunde un poco) o salta (se levanta por un extremo y vuelve), en el mundo: G = [t0, x, z, fuerza, modo] */
function huiTablaSK(t, G) { const [t0, x, z, f, modo] = G, a = t - t0; if (a < 0 || a > .7 || z - CAM.z < 15) return; const s = PS(z), y0 = huiCombaSK(x) + 1;
  const ang = modo === 'salta' ? .55 * f * Math.sin(Math.min(1, a / .12) * PI / 2) * Math.exp(-Math.max(0, a - .12) * 7) : 0, hund = modo === 'cruje' ? -3 * f * Math.sin(a * 30) * Math.exp(-a * 6) : 0;
  const L = 34, A = PJ(x - L, -(y0 + hund), z - 2), B = PJ(x - L + Math.cos(ang) * 2 * L, -(y0 + hund + Math.sin(ang) * 2 * L), z - 2);
  ctx.save(); ctx.lineCap = 'butt'; ctx.strokeStyle = 'rgb(58,38,26)'; ctx.lineWidth = Math.max(1.5 / U, 9 * s); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
  ctx.strokeStyle = 'rgb(124,88,58)'; ctx.lineWidth = Math.max(1 / U, 6 * s); ctx.beginPath(); ctx.moveTo(A[0], A[1] - 1.5 * s); ctx.lineTo(B[0], B[1] - 1.5 * s); ctx.stroke(); ctx.restore(); }
/* la barandilla de raíces que se comba hacia la cámara y devuelve a quien se le echa encima (x, alto 0–85, en la z de delante) y los bichitos que
   se espantan: G = [t0, x, fuerza] */
function huiBarandaSK(t, G, z) { const [t0, x, f] = G, a = t - t0; if (a < -.05 || a > .9 || z - CAM.z < 15) return; const s = PS(z), b = f * 18 * Math.sin(Math.max(0, a) * 22) * Math.exp(-Math.max(0, a) * 5);
  ctx.save(); ctx.lineCap = 'round'; for (const [h, w, c] of [[82, 7, 'rgb(64,44,32)'], [82, 4, 'rgb(122,90,62)'], [48, 4, 'rgb(64,44,32)']]) { ctx.strokeStyle = c; ctx.lineWidth = Math.max(1 / U, w * s); ctx.beginPath();
    for (let i = 0; i <= 12; i++) { const u = i / 12, xx = x - 70 + 140 * u, p = PJ(xx, -(huiCombaSK(xx) + h - b * .25 * Math.sin(PI * u)), z - b * Math.sin(PI * u)); ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]); } ctx.stroke(); }
  ctx.restore(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const cell = Math.max(1, Math.round(SKI.cell * s * U));
  for (let i = 0; i < 7; i++) { const an = -PI / 2 + (hsh(i, 7) - .5) * 2.6, v = 90 + 120 * hsh(i, 9), aa = Math.max(0, a), q = toPx(PJ(x + Math.cos(an) * v * aa, -(80 + -Math.sin(an) * v * aa + Math.sin(aa * 30 + i) * 6), z - 3));
    ctx.globalAlpha = clamp(1 - aa / .9) * (Math.sin(t * 40 + i) > -.3 ? 1 : .3); ctx.fillStyle = i % 2 ? '#9ff0ff' : '#e6fff6'; ctx.fillRect(Math.round(q[0]), Math.round(q[1]), cell, cell); }
  ctx.restore(); T0(); }
function scenePuenteSK(t) { T_TP = t; SHX = 0; SHY = 0; HUI_NOCHE_SK = 1; const S = SKPUE, T = huiPueTSK(), Q = HUI_SK.PUE, Z = Q.Z, a = huiParonSK(t, T.paron), K = huiCoreoSK(a, T.x0, T.L), V = HUI_V_SK();
  const xS = K.x, xm = (tt, k = 0) => { const A = huiPueAmSK(tt, k); return A ? (T.xSki(tt) + A.x) / 2 : T.xSki(tt) - 60; };
  const P = huiPlanoSK(t, [[S.A, 'llegan'], [S.alto - .1, 'alto'], [S.combate - .1, 'combate'], [T.barre - .08, 'barre'], [T.agacha - .05, 'salto'], [T.cerca, 'cerca'], [T.boing + .12, 'golpe'],
    [T.tamb - .05, 'borde'], [T.tajo - .1, 'atasca'], [T.rodar - .05, 'rueda'], [T.miran - .1, 'reagrupa'], [T.cargaA - .05, 'carga'], [T.parada - .12, 'parada'], [T.manos + .05, 'manos'],
    [S.mira, 'mira'], [T.corre - .05, 'corre'], [T.llega - .05, 'corta'], [T.cae - .05, 'cae'], [T.rebota[0][0] - .25, 'rebotan'], [S.otro_lado - .2, 'otro'], [S.uncontrato - .15, 'mayor'],
    [S.parrafo - .15, 'tres'], [T.mira - .3, 'brusca'], [S.come - .12, 'come'], [S.ingerido - .12, 'tres2'], [S.noloponia - .12, 'mayor2'], [S.preciosa2 - .12, 'tres3'], [T.seVa - .3, 'final']]);
  const [mx0, mz0] = Q.MAYOR, xP0 = Q.X1 + 140, zP0 = Q.RAIZ[1] - 20;
  const bandas = P.n === 'mira' ? sm(huiSegSK(t, S.mira, S.mira + .5)) * (1 - huiSegSK(t, T.corre - .3, T.corre)) : 0;
  const C = {
    /* llegan: un general corto y en seguida con SKI en plano medio; ¡alto!: las dos amanitas, en plano medio (cámara por delante de la seta (−1250, 400)) */
    llegan: tt => [xS + 90, Z, lerp(2.3, 2.8, sm(huiSegSK(tt, S.A, S.A + 1.2))), -85, 60, Z - 380, -120],
    alto: tt => { const A1 = huiPueAmSK(tt, 0), A2 = huiPueAmSK(tt, 1), xa = A1 && A2 ? (A1.x + A2.x) / 2 : 300; return [xa + 30, Z + 20, 2.7, -95, 50, Z - 380, -125]; },
    /* EL COMBATE: generales para leer dónde está cada uno, medios para los golpes, un primer plano para la cara de SKI */
    combate: [[xm(S.combate) - 20, Z, 2.05, -85, 70, Z - 640, -95], [xm(T.barre) - 10, Z, 2.3, -85, 70, Z - 640, -95]],
    barre: [[xm(T.fiuu1) + 10, Z, 3.3, -45, 80, Z - 400, -28], [xm(T.toc) + 10, Z, 3.5, -50, 80, Z - 400, -30]],
    salto: [[xm(T.aterriza, 1) - 30, Z, 2.35, -100, 70, Z - 560, -85], [xm(T.aterriza, 1) - 20, Z, 2.5, -100, 70, Z - 560, -85]],
    cerca: [[T.xSki(T.cerca) - 18, Z, 8.4, -112, 0, Z - 210, -108], [T.xSki(T.cerca) - 22, Z, 9.2, -112, 0, Z - 210, -108]],
    golpe: [[T.xSki(T.baranda) - 40, Z - 15, 3.0, -80, 60, Z - 440, -60], [T.xSki(T.plof) - 50, Z - 15, 3.2, -80, 60, Z - 440, -60]],
    borde: [[xm(T.tamb) - 40, Z - 25, 3.4, -55, 70, Z - 420, -25], [xm(T.tiron) - 40, Z - 25, 3.6, -55, 70, Z - 420, -25]],
    atasca: [[T.xSki(T.tajo) - 70, Z, 2.7, -70, 60, Z - 420, -90], [T.xSki(T.tajo) - 80, Z, 2.9, -70, 60, Z - 420, -90]],
    rueda: tt => [lerp(xm(tt, 1), T.xSki(T.vuelve), .35), Z, 2.7, -75, 60, Z - 460, -100],
    reagrupa: [[395, Z, 3.3, -75, 60, Z - 400, -70], [400, Z, 3.5, -75, 60, Z - 400, -70]],
    carga: [[xm(T.cargaA) - 10, Z, 2.55, -75, 80, Z - 430, -30], [xm(T.parada) - 10, Z, 2.95, -80, 80, Z - 430, -32]],
    parada: [[xm(T.parada), Z, 3.0, -100, 40, Z - 400, -100], [xm(T.parada), Z, 3.3, -100, 40, Z - 400, -100]],
    manos: [[(huiPueAmSK(T.manos, 0).x + huiPueAmSK(T.manos, 1).x) / 2, Z + 12, 3.9, -62, 30, Z - 290, -70], [(huiPueAmSK(T.manos, 0).x + huiPueAmSK(T.manos, 1).x) / 2, Z + 12, 4.2, -62, 30, Z - 290, -70]],
    mira: [[T.xSki(S.mira) - 10, Z, 5.6, -96, -40, Z - 250, -25], [T.xSki(S.mira) - 10, Z, 6.4, -96, -40, Z - 250, -25]],
    corre: tt => [lerp(T.xCorre, Q.X1, .5), Z, 1.7, -80, 80, Z - 700, -130],
    corta: [[Q.X1 - 40, Z, 2.4, -70, 70, Z - 480, -100], [Q.X1 - 60, Z, 2.5, -70, 70, Z - 480, -100]],
    cae: [[80, Z, .62, 120, 30, Z - 1700, -260], [40, Z, .55, 200, 10, Z - 1700, -260]],
    rebotan: [[470, Z, 2.1, Q.SIMA - 70, 80, Z - 700, Q.SIMA - 300], [460, Z, 2.2, Q.SIMA - 80, 60, Z - 700, Q.SIMA - 300]],
    otro: [[1130, Q.RAIZ[1], 2.2, -80, 60, 340, -115], [1150, Q.RAIZ[1], 2.35, -80, 60, 340, -115]],
    /* la orilla de allá (la Mayor y Brusca delante de la raíz; la cámara, por detrás de la seta de (1500, 300)): */
    mayor: [[mx0 + 10, mz0, 3.8, -88, 30, mz0 - 300, -92], [mx0 + 10, mz0, 4.1, -88, 30, mz0 - 300, -92]],
    pliego: [[xP0, zP0, 6.2, -40, 50, zP0 - 240, -45], [xP0, zP0, 6.6, -40, 50, zP0 - 240, -45]],
    tres: [[(xP0 + mx0) / 2 + 10, mz0 + 30, 2.8, -62, 40, mz0 - 300, -95], [(xP0 + mx0) / 2 + 10, mz0 + 30, 2.95, -62, 40, mz0 - 300, -95]],
    tres2: [[(xP0 + mx0) / 2 + 20, mz0 + 30, 2.75, -62, 40, mz0 - 300, -95], [(xP0 + mx0) / 2 + 20, mz0 + 30, 2.85, -62, 40, mz0 - 300, -95]],
    tres3: [[(xP0 + mx0) / 2 + 10, mz0 + 30, 2.6, -62, 40, mz0 - 300, -95], [(xP0 + mx0) / 2 - 10, mz0 + 30, 3.05, -60, 45, mz0 - 300, -93]],
    brusca: [[mx0 - 60, mz0 + 20, 3.0, -70, 50, mz0 - 300, -90], [mx0 - 50, mz0 + 20, 3.2, -70, 50, mz0 - 300, -90]],
    come: [[mx0 - 40, mz0, 4.2, -75, 40, mz0 - 280, -85], [mx0 - 40, mz0, 4.6, -75, 40, mz0 - 280, -85]],
    mayor2: [[mx0 + 5, mz0, 5.0, -98, 10, mz0 - 280, -100], [mx0 + 5, mz0, 5.4, -98, 10, mz0 - 280, -100]],
    final: [[870, Z, 1.4, -80, 90, Z - 800, -140], [900, Z, 1.25, -80, 90, Z - 850, -150]] };
  huiCamSK(t, P, C); huiEmpujeSK(t, T.golpes); huiTiembleSK(t, T.golpes.filter(g => g[6] >= .5).map(g => [g[0], g[6] * .7]).concat([[T.cae, .9], [T.cae + .5, .5]]));
  const items = (put_, D) => {
    /* SKI */
    /* el cabezazo lo echa contra la barandilla de delante (z −36), que se comba y lo devuelve */
    const bar = sm(huiSegSK(a, T.boing, T.baranda)) * (1 - sm(huiSegSK(a, T.baranda + .05, T.plof))), zSk = (t < T.cae + 2 ? Z : lerp(Z, Q.RAIZ[1] - 40, sm(huiSegSK(t, T.cae + 2, T.cae + 2.8)))) - 36 * bar;
    const R = huiSkiSK(put_, a, xS, zSk, { y: t < T.cae ? huiCombaSK(xS) : 0, anim: K.anim, i: K.i, t0: K.t0, dir: K.dir, expr: K.expr, hombro: true, luz: huiLuzSK(D, xS, zSk) });
    /* Pliego: en brazos hasta que lo deja en la orilla; ahí, asustado, luego pedante */
    const xP = xP0, zP = zP0;
    if (a < T.deja) huiPliegoBrazosSK(put_, t, R, { cerrado: a >= T.frena && a < T.frena + .3 });
    else if (a < T.deja + .35) { const u = huiSegSK(a, T.deja, T.deja + .35); huiMonSK(put_, t, 'pliego', lerp(xS + 30, xP, u), lerp(Z - 3, zP, u), { anim: ['asustado', 'cerrado'], y: 60 * (1 - u) + 30 * Math.sin(u * PI), dir: -1 }); }
    else { const hab = t >= S.parrafo && t < S.parrafoE || t >= S.ingerido && t < S.ingeridoE + .2 || t >= S.preciosa2 && t < S.preciosa2E;
      huiMonSK(put_, t, 'pliego', xP, zP, { anim: t < S.mira ? ['asustado', 'cerrado'] : hab ? ['hablar', 'habla', 'reposo'] : 'reposo', t0: S.parrafo, dir: t < S.otro_lado ? -1 : 1, expr: t < S.mira ? 'miedo' : t >= S.ingerido && t < S.noloponia ? 'contento' : 'pedante', luz: huiLuzSK(D, xP, zP) }); }
    /* las amanitas */
    huiPueAmPintaSK(put_, t, 0, D); huiPueAmPintaSK(put_, t, 1, D);
    /* tras el ¡CHAS!: la punta de la lanza de a1 y la lanza entera de a2, girando, al barranco */
    for (const F of T.vuelan) { const u = a - T.chas; if (u < 0 || u > F.dur) continue; const x = F.p[0] + F.v[0] * u, y = F.p[1] + F.v[1] * u - .5 * T.g * u * u, z = F.p[2] + F.v[2] * u, g = F.g[0] + F.g[1] * u;
      if (typeof lanzaVuelaSK === 'function') lanzaVuelaSK(put_, t, x, y, z, { parte: F.parte, giro: g, sombra: false, luz: huiLuzSK(D, x, z) });
      else put_(z, () => { const l = F.parte === 'entera' ? 110 : 55; huiLanzaSK(x - Math.cos(g) * l, y - Math.sin(g) * l, x + Math.cos(g) * l, y + Math.sin(g) * l, z, { rota: F.parte === 'asta' }); }); }
    /* las tablas que crujen o saltan y la barandilla que se comba */
    for (const G of T.tablas) if (G[4] === 'salta' && a >= G[0] && a < G[0] + .7) put_(G[2] - 2, () => huiTablaSK(a, G));
    if (a >= T.boing && a < T.baranda + .9) put_(Z - 47, () => huiBarandaSK(a, [T.baranda, T.xSki(T.baranda), 1], Z - 46));
    if (a >= T.tamb && a < T.criic + .9) put_(Z - 47, () => huiBarandaSK(a, [T.criic, huiPueAmSK(T.criic, 0).x, .5], Z - 46));
    /* la Seta Mayor (llega al otro lado con el original), Brusca (se lo come) */
    const [mx, mz] = Q.MAYOR, llegaM = huiSegSK(t, S.otro_lado - .6, T.mayorLlega), xM = t < T.seVa ? lerp(mx + 260, mx, sm(llegaM)) : mx + 120 * (t - T.seVa), comido = huiSegSK(t, T.come, T.traga);
    if (t >= S.otro_lado - .6) { const anM = t >= T.seVa ? 'andar' : llegaM < 1 ? 'andar' : t >= S.uncontrato && t < S.uncontratoE + .4 ? ['contrato', 'reposo'] : t >= T.come && t < S.noloponiaE ? ['sorpresa', 'reposo'] : 'reposo';
      const R2 = huiMonSK(put_, t, 'mayor', xM, mz, { anim: anM, t0: S.otro_lado, dir: t >= T.seVa ? 1 : -1, contrato: t < T.come, tetera: false, expr: t >= T.come && t < S.noloponiaE ? 'sorpresa' : t >= S.noloponia ? 'abiertos' : 'siniestro', luz: huiLuzSK(D, xM, mz), lento: .8 });
      if (t < T.come && !huiKSK('mayor')) { const al = t >= S.uncontrato && t < S.uncontratoE + .4 ? 30 : 0; huiContratoSK(put_, t, xM - 34, 70 + al, mz - 3, { tipo: 'original', abierto: al ? 1 : 0 }); } }
    /* Brusca: detrás de Pliego (no lo tapa) y, para comer, a la izquierda de la Mayor (la cabeza llega al contrato; el cuerpo no la tapa) */
    const bx0 = Q.BRUSCA[0] + 40, bz0 = Q.RAIZ[1] - 5, xB = t < T.va ? bx0 : lerp(bx0, mx - 110, sm(huiSegSK(t, T.va, T.come - .1))), zB = lerp(bz0, mz - 5, huiSegSK(t, T.va, T.come - .1));
    const anB = t < T.mira ? 'masticar' : t < T.va ? 'mirar' : t < T.come - .1 ? 'andar' : t < T.traga + .9 ? ['come', 'masticar'] : t < S.preciosa2 ? 'masticar' : 'reposo';
    huiMonSK(put_, t, 'brusca', xB, zB, { anim: anB, t0: t < T.come - .1 ? 0 : T.come - .1, dir: t < T.mira ? -1 : 1, papel: t >= T.come ? 1 - comido : 0, contrato: t >= T.come - .1 && t < T.traga ? 1 - comido : 0, lento: anB === 'andar' ? .5 : 1, luz: huiLuzSK(D, xB, zB) });
    /* el bocado: los trocitos de papel, la onomatopeya */
    if (t >= T.come && t < T.come + .9) put_(zB - 5, () => huiGolpeSK(t, [T.come, 'bocado', xB + 40, 60, zB - 5, '¡ÑAM!', .4]));
    if (t >= T.traga && t < T.traga + .8) put_(zB - 5, () => huiOnoSK('¡GLUP!', t, T.traga, xB + 30, 70, zB - 5, { col: '#ffffff', k: .9 }));
    /* los golpes del combate, en su sitio (x de SKI o de la amanita) */
    for (const G of T.golpes) { if (t < G[0] || t > G[0] + .9 || !G[5]) continue; put_(G[4], () => huiGolpeSK(t, G)); }
    /* el destello de la contra: la espada que brilla (y las esporas doradas que se levantan) */
    if (t >= T.chas - .05 && t < S.oh) put_(Z - 9, () => { const [hx, hh, hz] = huiHombroSK(R), p = PJ(hx - 70 * K.dir * -1, -(hh - 10), hz), s = PS(hz), k = clamp(1 - (t - T.chas) / 2.5) * (.6 + .4 * Math.sin(t * 9)); LGF(p[0], p[1], 90 * s, '255,230,160', .55 * k); });
  };
  huiMundoSK(t, 'puenteRaicesSK', huiPuenteFbSK, { noche: true, grado: .6, corte: T.cae, cortes: T.cortes, caidas: T.splash }, items);
  if (P.n === 'mira') huiEsporasSK(t, { n: 80, col: '255,214,130', vel: -10, a: .8, seed: 9 }); else huiEsporasSK(t, { n: 50, col: '255,220,150', vel: -8, a: .45 });
  huiBandasSK(bandas);
  if (['cae', 'rebotan'].includes(P.n)) POS.ski = H * .2;
  if (P.n === 'alto' && t >= S.alto) POS.amanita = POS.amanita ?? H * .4;
  huiGrimrSK(); fadeTo('#000', 1 - huiSegSK(t, S.A, S.A + .15)); }

/* ===================================================================== 10 · LO QUE QUEDA (SKQUE) =====================================================================
   La orilla de allá, de noche. A oscuras, el brillo de unas gafas: el Hongo, sentado en su tronco, tejiendo («Ya era hora.»). «Toma. La cuarta.»:
   SKI se pone la bufanda. «...Gracias.» Al otro lado del barranco, los aldeanos con sus antorchas: «...¿Entonces no hay cena?» «Hay sopa.» «...Sopa.»
   SKI se sienta en una raíz; Pliego le presenta su contrato nuevo («Márgenes: generosos»). «...Firmo.» «¿Sin leer?» «Contigo, sí.» Y Brusca, que
   va a por el contrato, y SKI se lo quita de la boca. */
let HUI_QUET_SK = null;
function huiQueTSK() { if (HUI_QUET_SK) return HUI_QUET_SK; const S = SKQUE, Q = HUI_SK.PUE, T = {};
  T.x0 = Q.RAIZ[0] + 40; T.anda = S.horaE - .6; T.xH = Q.HONGO[0] - 150; T.llega = T.anda + (T.xH - T.x0) / 110; T.da = S.cuarta + .6; T.coge = S.cuarta + 1.0; T.pone = T.coge + .25; T.puesta = T.coge + .8;
  T.vuelve = S.sopa2 - .6; T.sienta = S.sienta; T.xR = Q.RAIZ[0]; T.ofrece = S.nuevo + .6; T.firma0 = S.firmo + .25; T.firma1 = S.firmo + .95; T.va = S.brusca - .3; T.muerde = S.brusca + .35; T.aparta = S.brusca + .4;
  T.glint = [S.A + .35, S.A + 1.0]; T.luz = S.hongo + .6; return (HUI_QUET_SK = T); }
function sceneQuedaSK(t) { T_TP = t; SHX = 0; SHY = 0; HUI_NOCHE_SK = 1; const S = SKQUE, T = huiQueTSK(), Q = HUI_SK.PUE, Z = Q.Z, [hx, hz] = Q.HONGO, [rx, rz] = Q.RAIZ;
  const P = huiPlanoSK(t, [[S.A, 'oscuro'], [S.hora - .15, 'hongo'], [T.anda - .2, 'dos'], [S.cuarta - .15, 'cuarta'], [S.gracias - .15, 'gracias'], [S.aldeanos - .15, 'aldeanos'], [S.sopa - .15, 'hongo2'],
    [S.sopa2 - .15, 'aldea2'], [S.sienta - .5, 'sienta'], [S.nuevo - .1, 'nuevo'], [S.pequena - .12, 'ski'], [S.siempre - .12, 'pliego'], [S.firmo - .12, 'firma'], [S.sinleer - .12, 'dos2'], [S.brusca - .25, 'brusca']]);
  /* SKI: va hasta el Hongo, coge la bufanda, se la pone; vuelve a la raíz y se sienta */
  let xS, zS, dir = 1, an = 'reposo', t0 = S.A, i, y = 0, expr; const zA = rz + 40, zH = hz - 40;
  if (t < T.anda) { xS = T.x0; zS = zA; } else if (t < T.llega) { const u = huiSegSK(t, T.anda, T.llega); xS = lerp(T.x0, T.xH, u); zS = lerp(zA, zH, u); an = 'andar'; t0 = T.anda; } else if (t < T.vuelve) { xS = T.xH; zS = zH; }
  else if (t < T.sienta - .25) { const u = huiSegSK(t, T.vuelve, T.sienta - .25); xS = lerp(T.xH, T.xR, u); zS = lerp(zH, rz, u); an = 'andar'; t0 = T.vuelve; dir = -1; } else { xS = T.xR; zS = rz; an = 'recibe'; i = t < T.sienta + .2 ? 4 : 6; y = 26; dir = 1; }
  expr = t >= S.gracias && t < S.aldeanos ? 'triste' : t >= S.pequena && t < S.pequenaE + .3 ? 'sarcasmo' : t >= S.contigo && t < S.brusca ? 'risa' : t >= T.aparta && t < T.aparta + 1.2 ? 'alarma' : t >= S.firmo && t < S.firmoE ? 'neutro' : undefined;
  const conBuf = t >= T.puesta;
  const C = {
    oscuro: [[hx - 20, hz, 4.4, -110, 10, hz - 330, -100], [hx - 20, hz, 4.7, -110, 10, hz - 330, -100]],
    hongo: [[hx - 30, hz, 3.4, -100, 40, hz - 420, -100], [hx - 30, hz, 3.6, -100, 40, hz - 420, -100]],
    dos: [[(T.x0 + hx) / 2, hz, 1.9, -90, 70, hz - 520, -110], [(T.xH + hx) / 2, hz, 2.2, -90, 70, hz - 520, -110]],
    cuarta: [[(T.xH + hx) / 2, hz, 3.2, -95, 40, hz - 440, -105], [(T.xH + hx) / 2, hz, 3.5, -95, 40, hz - 440, -105]],
    gracias: [[T.xH, hz - 40, 6.4, -112, -10, hz - 270, -112], [T.xH, hz - 40, 7.0, -112, -10, hz - 270, -112]],
    aldeanos: [[-1330, 1220, 1.6, -60, 70, 1250 - 560, -110], [-1310, 1220, 1.7, -60, 70, 1250 - 560, -110]],
    hongo2: [[hx - 30, hz, 3.8, -100, 40, hz - 400, -100], [hx - 30, hz, 4.0, -100, 40, hz - 400, -100]],
    aldea2: [[-1200, 1250, 2.2, -60, 60, 1250 - 600, -90], [-1200, 1250, 2.4, -60, 60, 1250 - 600, -90]],
    sienta: [[rx + 100, rz, 2.2, -70, 70, rz - 380, -115], [rx + 90, rz, 2.35, -70, 70, rz - 380, -115]],
    nuevo: [[rx + 60, rz, 3.0, -75, 50, rz - 390, -85], [rx + 60, rz, 3.3, -75, 50, rz - 390, -85]],
    ski: [[rx, rz, 6.2, -100, 0, rz - 240, -100], [rx, rz, 6.6, -100, 0, rz - 240, -100]],
    pliego: [[rx + 100, rz - 10, 7, -36, 40, rz - 10 - 220, -40], [rx + 100, rz - 10, 7.4, -36, 40, rz - 10 - 220, -40]],
    firma: [[rx + 52, rz - 10, 7.5, -38, 30, rz - 10 - 200, -40], [rx + 52, rz - 10, 8.0, -38, 30, rz - 10 - 200, -40]],
    dos2: [[rx + 60, rz, 3.4, -75, 50, rz - 390, -85], [rx + 60, rz, 3.5, -75, 50, rz - 390, -85]],
    brusca: [[rx + 90, rz, 2.4, -70, 70, rz - 390, -100], [rx + 80, rz, 2.5, -70, 70, rz - 390, -100]] };
  /* (E planta setas medianas en (−1250, 400) y (1500, 300): las cámaras de esta escena se quedan por detrás de ellas, nunca dentro) */
  huiCamSK(t, P, C);
  const items = (put_, D) => {
    const R = huiSkiSK(put_, t, xS, zS, { anim: an, t0, i, dir, y, expr, bufanda: conBuf, hombro: true, luz: huiLuzSK(D, xS, zS) });
    /* el Hongo: teje; da la bufanda; mira por encima de las gafas */
    const anH = t >= T.da - .4 && t < T.coge + .2 ? ['da', 'reposo'] : t >= S.sopa && t < S.sopaE ? ['mira', 'reposo'] : 'teje';
    huiMonSK(put_, t, 'hongo', hx, hz, { anim: anH, t0: anH === 'teje' ? 0 : t < S.sopa ? T.da - .4 : S.sopa, dir: -1, y: 34, expr: t >= S.cuarta && t < S.graciasE ? 'tierno' : t < S.hora ? 'cansado' : 'grunon', luz: huiLuzSK(D, hx, hz) });
    /* la bufanda: en el regazo del Hongo, en su mano, en la de SKI y puesta */
    if (t < T.coge) huiBufandaKSK(put_, t, hx - 60 - (t >= T.da - .4 ? 50 * sm(huiSegSK(t, T.da - .4, T.da)) : 0), 58 + (t >= T.da - .4 ? 30 * sm(huiSegSK(t, T.da - .4, T.da)) : 0), hz - 6, { modo: 'colgada', largo: t < T.da - .4 ? 30 : 60 });
    else if (t < T.puesta) { const u = sm(huiSegSK(t, T.pone, T.puesta)); huiBufandaKSK(put_, t, xS + 18 - 10 * u, 76 + 40 * u, zS - 4, { modo: 'colgada', largo: 60 - 30 * u }); }
    /* Pliego y Brusca, en la raíz con SKI */
    const xP = rx + 100, zP = rz - 10, hab = t >= S.nuevo && t < S.nuevoE || t >= S.siempre && t < S.siempreE || t >= S.sinleer && t < S.sinleerE;
    if (t >= S.aldeanos) { const llega = huiSegSK(t, T.vuelve, T.sienta), xp = lerp(xP + 200, xP, llega);
      huiMonSK(put_, t, 'pliego', xp, zP, { anim: llega < 1 ? 'andar' : t >= T.ofrece && t < T.firma1 + .3 ? ['ofrecer', 'lengua', 'reposo'] : hab ? ['hablar', 'habla', 'reposo'] : 'reposo', t0: llega < 1 ? T.vuelve : T.ofrece, dir: -1,
        expr: t >= S.sinleer && t < S.sinleerE ? 'sorpresa' : t >= S.contigo ? 'contento' : 'pedante', lengua: t >= T.ofrece && t < T.firma1 + .3 ? 1 : 0, lenguaModo: 'ofrece', firma: huiSegSK(t, T.firma0, T.firma1), escrito: 1, luz: huiLuzSK(D, xp, zP) }); }
    else huiMonSK(put_, t, 'pliego', xP + 200, zP, { anim: 'reposo', dir: -1, pos: t >= S.hongo ? undefined : false, luz: huiLuzSK(D, xP + 200, zP) });
    const xB = t < T.va ? rx - 140 : lerp(rx - 140, rx + 10, sm(huiSegSK(t, T.va, T.muerde))), zB = rz + 30;
    huiMonSK(put_, t, 'brusca', xB, zB, { anim: t < T.va ? 'reposo' : t < T.muerde ? 'andar' : t < T.muerde + .3 ? ['come', 'masticar'] : 'masticar', t0: t < T.muerde ? T.va : T.muerde, dir: 1, lento: .5, luz: huiLuzSK(D, xB, zB) });
    /* el contrato nuevo: en la lengua de Pliego (respaldo: la hoja), firmado; SKI se lo quita a Brusca */
    if (!huiKSK('pliego') && t >= T.ofrece && t < T.aparta) huiContratoSK(put_, t, xP - 46, 34, zP - 4, { tipo: 'nuevo', firma: huiSegSK(t, T.firma0, T.firma1), lineas: 1, k: 1.3 });
    if (t >= T.firma0 - .1 && t < T.firma1 + .2) put_(zP - 6, () => huiPlumaSK(xP - 50 + 20 * huiSegSK(t, T.firma0, T.firma1) + Math.sin(t * 40) * 2, 40 + Math.abs(Math.sin(t * 22)) * 3, zP - 6, .5));
    if (t >= T.aparta) { const u = sm(huiSegSK(t, T.aparta, T.aparta + .3)); huiContratoSK(put_, t, lerp(xP - 46, xS + 22, u), lerp(34, 80, u) + 8 * Math.sin(u * PI), zS - 4, { tipo: 'nuevo', firma: 1, lineas: 1, k: 1.3, rot: .3 * (1 - u) }); }
    /* LOS ALDEANOS al otro lado del barranco, con sus antorchas */
    for (let k = 0; k < 7; k++) { const id = ['niscalo', 'amanita', 'cocinero', 'niscalo', 'niscalo', 'amanita', 'niscalo'][k], x = -1020 - k * 95 - (k % 2) * 30, z = 1120 + (k % 3) * 80, quien = k === 0 ? 'niscalo' : k === 3 ? 'aldea' : null;
      huiMonSK(put_, t, id, x, z, { anim: t >= S.sopa2 && t < S.sopa2E + .5 ? ['siniestro', 'reposo'] : 'reposo', dir: 1, var: k, quien: quien || id, pos: quien ? undefined : false, expr: t >= S.sopa2 ? 'triste' : 'neutro', antorcha: id === 'niscalo', arma: id === 'amanita' ? (k === 1 ? 'rota' : 'ninguna') : undefined, luz: huiLuzSK(D, x, z) });
      if (id === 'niscalo' && !huiKSK('niscalo')) put_(z - 2, () => huiAntorchaSK(t, x + 20, 40, z - 2, k, 1)); }
    /* las gafas en lo oscuro y las luciérnagas que se encienden alrededor del Hongo */
    const luci = huiSegSK(t, S.hongo, S.hongo + 2.2); if (luci > 0) put_(hz + 40, () => { for (let k = 0; k < 14; k++) { if (hsh(k, 3) > luci) continue; const p = PJ(hx - 220 + hsh(k, 1) * 440 + Math.sin(t * .8 + k) * 20, -(40 + hsh(k, 2) * 220 + Math.sin(t * 1.3 + k * 2) * 12), hz + 40 + hsh(k, 4) * 200), s = PS(hz + 40);
      const f = .6 + .4 * Math.sin(t * 5 + k * 3); ctx.fillStyle = `rgba(230,255,160,${f})`; ctx.fillRect(p[0] - 1.6 * s, p[1] - 1.6 * s, 3.2 * s, 3.2 * s); LGT(p[0], p[1], 120 * s, '210,255,150', .22 * f); } });
  };
  const D = huiMundoSK(t, 'puenteRaicesSK', huiPuenteFbSK, { noche: true, grado: .6, corte: SKPUE.corta + 1.07, alba: false }, items);
  /* a oscuras: solo el brillo de las gafas (dos destellos); luego las luciérnagas lo descubren */
  const osc = .93 * (1 - sm(huiSegSK(t, T.luz, T.luz + 1.6))); if (osc > 0) { fadeTo('#000', osc);
    for (const g of T.glint) { const a = t - g; if (a < 0 || a > .5) continue; const p = toPx(PJ(hx - 10, -(34 + 104), hz - 20)), s = PS(hz) * U, k = Math.sin(a / .5 * PI);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,250,220,${k})`; for (const dx of [-9, 9]) { ctx.fillRect(p[0] + dx * s - 7 * s, p[1] - 1 * s, 14 * s, 2 * s); ctx.fillRect(p[0] + dx * s - 1 * s, p[1] - 7 * s, 2 * s, 14 * s); }
      const gg = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 40 * s); gg.addColorStop(0, `rgba(255,250,220,${.5 * k})`); gg.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = gg; ctx.fillRect(p[0] - 40 * s, p[1] - 40 * s, 80 * s, 80 * s); ctx.restore(); } }
  huiEsporasSK(t, { n: 40, col: '255,220,150', vel: -5, a: .35 });
  if (P.n === 'aldeanos' || P.n === 'aldea2') POS.ski = H * .2;
  if (P.n === 'firma') POS.ski = H * .25;
  huiGrimrSK(); fadeTo('#000', 1 - huiSegSK(t, S.A, S.A + .3)); }

/* ===================================================================== 11 · EL SIGUIENTE SALTO (SKSAL2) =====================================================================
   El suelo brilla bajo los tres. Pliego se cierra de golpe (¡CLAC!): «¡¿Qué es eso?!» «Nada. Grímr, que elige.» «Peligro.» Caen: el túnel de mundos.
   EL ALMACÉN (de E): aterrizan; Pliego de tapa. «...¿Quién lleva el inventario aquí?» «Yo.» «Pésima caligrafía.» INSERTO: la balda, y al lado de
   «Pierna izq. (parcial)», un frasco nuevo con éter violeta: «Hombro izq.». El suelo brilla otra vez: el desierto, y algo enorme que nada bajo la
   arena (una cresta y una aleta). Corte en seco. */
function huiSalTSK() { const S = SKSAL2; return { clac: S.quees + .04, cae: S.cae, tunel: S.cae + .15, aterriza: S.almacen + .25, brusca: S.almacen + .45, pliego: S.almacen + .7, vuelca: S.almacen + 1.5, brilla2: S.cae2 + .05, cae2: S.cae2 + .95, asoma: S.desierto + .45 }; }
/* EL FRASCO: la balda del almacén con los frascos de SKI; el nuevo, «Hombro izq.», con éter violeta que se mueve (se pinta una vez; el éter, cada cuadro) */
function huiFrascoPintaSK() { if (HUI_X_SK.frasco) return HUI_X_SK.frasco; const w = 900, h = 420, c = mk(w, h), g = c.getContext('2d');
  g.fillStyle = 'rgb(84,58,38)'; g.fillRect(0, 330, w, 26); g.fillStyle = 'rgb(120,86,56)'; g.fillRect(0, 330, w, 5); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 356, w, 30);
  const frasco = (x, fw, fh, liq, txt, fsz, cosa, nuevo) => { const y = 330 - fh;
    g.fillStyle = 'rgba(20,14,10,.35)'; g.fillRect(x + 6, 326, fw, 8); g.fillStyle = `rgba(${liq},.55)`; g.fillRect(x, y + fh * .18, fw, fh * .82); if (cosa) cosa(x, y, fw, fh);
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + fw * .12, y + fh * .2, fw * .08, fh * .7); g.strokeStyle = 'rgba(230,240,240,.5)'; g.lineWidth = 3; g.strokeRect(x, y + fh * .12, fw, fh * .88);
    g.fillStyle = 'rgb(96,70,48)'; g.fillRect(x - 4, y, fw + 8, fh * .13); g.fillStyle = 'rgb(130,100,70)'; g.fillRect(x - 4, y, fw + 8, 4);
    if (txt) { const lw = fw * .86, lh = fsz * 2.3, lx = x + (fw - lw) / 2, ly = y + fh * .45; g.fillStyle = nuevo ? 'rgb(246,240,222)' : 'rgb(226,214,184)'; g.fillRect(lx, ly, lw, lh); g.strokeStyle = 'rgba(120,96,70,.6)'; g.lineWidth = 2; g.strokeRect(lx, ly, lw, lh);
      g.fillStyle = nuevo ? 'rgb(30,22,40)' : 'rgb(52,40,34)'; g.font = `700 ${fsz}px "Caveat", cursive`; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = txt.split('\n'); L.forEach((s, i) => g.fillText(s, x + fw / 2, ly + lh * (L.length === 1 ? .5 : .3 + i * .42))); } };
  frasco(10, 100, 150, '150,170,120', 'Clavícula', 24);
  frasco(124, 210, 280, '186,160,110', 'Pierna izq.\n(parcial)', 40, (x, y, fw, fh) => { g.fillStyle = 'rgba(110,84,70,.55)'; g.beginPath(); g.ellipse(x + fw * .52, y + fh * .7, fw * .22, fh * .2, .5, 0, TAU); g.fill(); });
  /* EL NUEVO: el cristal limpio, la etiqueta recién escrita; el líquido violeta lo pone el inserto */
  frasco(400, 200, 250, '70,40,110', 'Hombro izq.', 46, null, true);
  frasco(626, 110, 140, '170,150,110', 'Oreja dcha.', 22); frasco(752, 130, 200, '140,160,150', 'Riñón\n(otro)', 26);
  return (HUI_X_SK.frasco = c); }
function huiInsertoFrascoSK(t, S) { const F = huiFrascoPintaSK(), u = huiSegSK(t, S.frasco, S.cae2); fill('rgb(14,10,8)');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* el fondo: penumbra cálida de baldas (bokeh hecho a mano, sin filtro) */
  for (let i = 0; i < 26; i++) { const x = hsh(i, 1) * W, y = hsh(i, 2) * H * .8, r = H * (.03 + hsh(i, 3) * .07); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,${190 + hsh(i, 4) * 40 | 0},120,${.12 + .1 * hsh(i, 5)})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  /* la balda, que se acerca despacio hacia el frasco nuevo */
  const k = lerp(1, 1.12, sm(u)), fw = W * .92 * k, fh = fw * F.height / F.width, fx = W * .5 - fw * (500 / 900) - u * W * .04, fy = H * .64 - fh * .74;
  ctx.imageSmoothingEnabled = true; ctx.drawImage(F, fx, fy, fw, fh);
  /* el éter violeta: remolinos y chispas que se mueven dentro del frasco nuevo (todo función de t) */
  const jx0 = fx + fw * 400 / 900, jy0 = fy + fh * (330 - 250 * .82) / 420, jw = fw * 200 / 900, jh = fh * 250 * .82 / 420;
  ctx.save(); ctx.beginPath(); ctx.rect(jx0, jy0, jw, jh); ctx.clip(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 7; i++) { const cx = jx0 + jw * (.5 + .3 * Math.sin(t * .9 + i * 1.7)), cy = jy0 + jh * (.55 + .3 * Math.cos(t * .7 + i * 2.3)), r = jw * (.25 + .1 * Math.sin(t * 1.3 + i)), g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${170 + 40 * Math.sin(i)},120,255,.35)`); g.addColorStop(1, 'rgba(120,60,200,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  const px = Math.max(2, Math.round(H / 260)); for (let i = 0; i < 24; i++) { const v = (t * (.15 + hsh(i, 2) * .25) + hsh(i, 3)) % 1, x = jx0 + jw * (hsh(i, 4) + .08 * Math.sin(t * 2 + i)), y = jy0 + jh * (1 - v); ctx.fillStyle = `rgba(230,210,255,${.8 * Math.sin(v * PI)})`; ctx.fillRect(Math.round(x), Math.round(y), px, px); }
  ctx.restore();
  /* la etiqueta se lee: un foco que llega al frasco nuevo; la del lado en penumbra */
  const f = sm(huiSegSK(t, S.frasco + .2, S.frasco + 1.0)); ctx.fillStyle = `rgba(10,6,4,${.5 * (1 - f)})`; ctx.fillRect(0, 0, W, H);
  const lg = ctx.createRadialGradient(jx0 + jw / 2, jy0 + jh * .4, 0, jx0 + jw / 2, jy0 + jh * .4, jw * 1.3); lg.addColorStop(0, `rgba(210,170,255,${.3 * f})`); lg.addColorStop(1, 'rgba(210,170,255,0)');
  ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  postFx(t, { tone: [255, 236, 230], vig: .78 }); POS.ski = H * .2; POS.grimr = H * .2; POS.pliego = H * .2; }
/* EL DESIERTO: dunas al sol (respaldo: el lienzo pintado), y algo enorme que nada bajo la arena: la cresta que levanta arena y la aleta */
function huiDesiertoSK(t, t0) { const f = huiFnSK('desiertoAsomaSK'); if (f) { const Pc = cEnc(-260, 2600, .5, -100, 120, -400, -160); camSet(Pc); const D = f(put, t, { asoma: t0 }) || {}; flush(); if (D.fin) D.fin(); return; }
  const X = huiPintaSK(), c = X.desierto, a = t - t0; fill('#e8c48a'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  const z = 1.04 + .03 * a, ox = W / 2 - W * z / 2, oy = H / 2 - H * z / 2; ctx.drawImage(c, ox, oy, W * z, H * z);
  const k = W * z / c.width, yb = oy + 118 * k, x = ox + lerp(-40, 360, clamp(a / 3.4)) * k, cell = Math.max(2, Math.round(k));
  /* la cresta: un lomo de arena que avanza y levanta polvo; la aleta, oscura, que corta la duna */
  /* el lomo de arena (largo, con su ola de polvo) y la aleta: grandes, para que se lean a la primera */
  if (a > 0) { const m = k * 2.2, px = (X, Y, w = 1, h = 1) => ctx.fillRect(Math.round(X / cell) * cell, Math.round(Y / cell) * cell, Math.max(cell, Math.round(w / cell) * cell), Math.max(cell, Math.round(h / cell) * cell));
    ctx.fillStyle = 'rgb(206,160,96)'; for (let i = -40; i <= 22; i++) { const hh = Math.max(0, 5.5 * Math.cos(clamp((i + 9) / 31, -1, 1) * PI / 2)); px(x + i * m, yb - hh * m, m, hh * m + m); }
    ctx.fillStyle = 'rgb(248,224,176)'; for (let i = -38; i <= 20; i += 2) px(x + i * m, yb - 5.5 * Math.cos(clamp((i + 9) / 31, -1, 1) * PI / 2) * m, m, m);
    const al = clamp((a - .5) / .4) * (1 - clamp((a - 2.9) / .4)); if (al > 0) { const hA = Math.round(17 * al); for (let j = 0; j < hA; j++) { const w2 = (hA - j) * .62; ctx.fillStyle = j > hA * .55 ? 'rgb(84,58,52)' : 'rgb(58,40,36)'; px(x + 2 * m + j * .5 * m, yb - 5 * m - j * m, w2 * m, m); } }
    for (let i = 0; i < 46; i++) { const u = ((a * 1.6 + hsh(i, 1)) % 1); ctx.fillStyle = `rgba(240,210,150,${.85 * (1 - u)})`; px(x - 30 * m - u * 50 * m + hsh(i, 2) * 30 * m, yb - 4 * m - u * 16 * m * hsh(i, 3), m, m); } }
  ctx.restore(); T0(); postFx(t, { tone: [255, 236, 200], vig: .7 }); }
function sceneSaltoSK(t) { T_TP = t; SHX = 0; SHY = 0; HUI_NOCHE_SK = 1; const S = SKSAL2, T = huiSalTSK(), Q = HUI_SK.PUE, Z = Q.Z, [rx, rz] = Q.RAIZ;
  const P = huiPlanoSK(t, [[S.A, 'brilla'], [S.quees - .15, 'pliego'], [S.elige - .12, 'ski'], [S.peligro2 - .15, 'brilla2'], [S.cae, 'tunel'], [S.almacen, 'almacen'], [S.inventario - .12, 'inventario'],
    [S.yo - .12, 'yo'], [S.caligrafia - .12, 'inventario2'], [S.frasco, 'frasco'], [S.cae2, 'cae2'], [S.desierto, 'desierto']]);
  /* el inserto del frasco: mi inserto pintado (los dos rótulos legibles, uno junto a otro). El encuadre SET_ENC_SK.almacen.hombro de E deja el
     frasco cortado arriba, en una esquina; en el mundo, el frasco nuevo de E (o.frascos, con brillo) sí está en la balda en los planos del almacén */
  if (P.n === 'frasco') { huiInsertoFrascoSK(t, S); return; }
  if (P.n === 'desierto') { huiDesiertoSK(t, T.asoma); POS.ski = H * .2; huiGrimrSK(); fadeTo('#fff', 1 - huiSegSK(t, S.desierto, S.desierto + .3)); return; }
  if (P.n === 'tunel') { if (typeof tunelMundosSK === 'function') tunelMundosSK(t, T.tunel); else { fill('rgb(250,248,240)'); huiEsporasSK(t, { n: 120, col: '60,80,120', vel: 120, a: .8 }); }
    const a = t - T.tunel, cell = Math.max(2, Math.round(H / 720 * lerp(3, 8, huiSegSK(t, S.cae, S.almacen)))), ca = SKI.ANIM.tres4.caida, cv = elencoCanvas('huiSkiSK', { vista: 'tres4', anim: 'caida', i: Math.floor(a * 6) % 2 ? 0 : Math.min(2, ca.length - 1), expr: 'alarma', parches: 'pecho,brazo', hombro: 1, bufanda: 1 });
    pxBlit(cv, W * .5 + Math.sin(a * 2) * W * .05, H * .55 + cv.height * cell * .5, cell, { rot: a * 2.2 });
    /* Pliego y Brusca, dando vueltas detrás */
    for (const [k, id] of [[0, 'pliego'], [1, 'brusca']]) { const ang = a * (2.4 + k) + k * 2, px = W * (.5 + .22 * Math.cos(ang)), py = H * (.5 + .18 * Math.sin(ang)), cl = Math.max(2, cell - 1);
      const c2 = typeof ELENCO !== 'undefined' && ELENCO[id] && typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK[id] ? elencoCanvas(id, { anim: id === 'pliego' ? 'cerrado' : 'reposo', i: 0, ...(REP_ANIM_SK[id][id === 'pliego' ? 'cerrado' : 'reposo'] || REP_ANIM_SK[id].reposo || [{}])[0] }) : elencoCanvas('huiFbSK', { id: id === 'brusca' ? 'hongo' : 'pliego', cerrado: 1 });
      pxBlit(c2, px, py, cl, { rot: ang * 1.3 }); }
    POS.ski = H * .25; POS.pliego = H * .25; huiGrimrSK(); fadeTo('#fff', 1 - huiSegSK(t, S.cae, S.cae + .25)); fadeTo('#000', huiSegSK(t, S.almacen - .15, S.almacen)); return; }
  /* el sitio: el puente (con el suelo que brilla) o el almacén */
  if (P.n === 'almacen' || P.n === 'inventario' || P.n === 'yo' || P.n === 'inventario2' || P.n === 'cae2') {
    const E = typeof DEC_ENC_SK !== 'undefined' && DEC_ENC_SK.almacen ? DEC_ENC_SK.almacen : { pasillo: [-10, 640, 2.2, -60, 120, -60, -70], brilla: [10, 640, 2.2, -60, 60, -260, -110] };
    const B = typeof ALMACEN_SK !== 'undefined' ? ALMACEN_SK.BRILLA : [-10, 640], ax = B[0], az = B[1], bx = ax + 130, bz = az + 60, lx = ax + 62, lz = az - 110;
    const C = { almacen: [E.pasillo, [E.pasillo[0], E.pasillo[1], E.pasillo[2] * 1.06, ...E.pasillo.slice(3)]], inventario: [[lx, lz, 5.6, -30, 40, lz - 300, -40], [lx, lz, 5.9, -30, 40, lz - 300, -40]],
      yo: [[ax, az, 4.6, -110, 0, az - 330, -110], [ax, az, 4.9, -110, 0, az - 330, -110]], cae2: [E.brilla || E.pasillo, E.brilla || E.pasillo] }; C.inventario2 = C.inventario;
    huiCamSK(t, P, C);
    const items = (put_, D) => { const cae = huiSegSK(t, S.almacen, T.aterriza), y = 300 * (1 - cae * cae), sale = t >= T.cae2;
      if (sale) return;
      const an = t < T.aterriza ? 'caida' : t < T.aterriza + .9 ? 'levantarse' : 'reposo', ex = t >= S.yo && t < S.yoE + .4 ? 'sarcasmo' : t >= S.caligrafia && t < S.caligrafiaE + .3 ? 'risa' : t >= S.cae2 ? 'alarma' : undefined;
      huiSkiSK(put_, t, ax, az, { anim: an, i: t < T.aterriza ? 2 : undefined, t0: T.aterriza, dir: 1, y, hombro: true, bufanda: true, expr: ex ?? (t < T.aterriza + 1.4 ? 'dolor' : undefined), luz: huiLuzSK(D, ax, az) });
      const cb = huiSegSK(t, S.almacen, T.brusca); huiMonSK(put_, t, 'brusca', bx, bz, { anim: t < T.brusca + .6 ? 'reposo' : 'masticar', t0: T.brusca, dir: -1, y: 340 * (1 - cb * cb), luz: huiLuzSK(D, bx, bz) });
      const cp = huiSegSK(t, S.almacen, T.pliego), vu = huiSegSK(t, T.vuelca, T.vuelca + .3), hab = t >= S.inventario && t < S.inventarioE || t >= S.caligrafia && t < S.caligrafiaE;
      huiMonSK(put_, t, 'pliego', lx, lz, { anim: t < T.vuelca ? 'cerrado' : hab ? ['hablar', 'habla', 'reposo'] : 'reposo', t0: S.inventario, dir: -1, y: 380 * (1 - cp * cp) + 30 * Math.sin(vu * PI), rot: t < T.vuelca ? PI : PI * (1 - vu), expr: hab ? 'pedante' : t >= S.cae2 ? 'miedo' : 'enfado', luz: huiLuzSK(D, lx, lz) }); };
    HUI_NOCHE_SK = 0; const D = huiMundoSK(t, 'almacenSK', (put_, tt) => { fill('rgb(20,14,10)'); return {}; }, { brilla: T.brilla2, brillaX: ax, brillaZ: az, frasco: true, frascos: ['Pierna izq. (parcial)', { txt: 'Hombro izq.', brilla: true }], aterriza: [T.aterriza, ax, az] }, items);
    if (t >= T.cae2) fadeTo('rgb(160,255,190)', huiSegSK(t, T.cae2 - .1, S.desierto));
    if (P.n === 'inventario' || P.n === 'inventario2') POS.ski = H * .2;
    huiGrimrSK(); fadeTo('#000', 1 - huiSegSK(t, S.almacen, S.almacen + .2)); return; }
  /* EN LA ORILLA: el suelo brilla bajo la raíz */
  const C = { brilla: [[rx + 60, rz, 2.0, -70, 70, rz - 620, -110], [rx + 60, rz, 2.2, -70, 70, rz - 620, -110]], pliego: [[rx + 100, rz - 10, 6.5, -36, 40, rz - 10 - 230, -40], [rx + 100, rz - 10, 7, -36, 40, rz - 10 - 230, -40]],
    ski: [[rx, rz, 5.6, -100, 10, rz - 260, -100], [rx, rz, 6, -100, 10, rz - 260, -100]], brilla2: [[rx + 40, rz, 1.4, -60, 120, rz - 800, -260], [rx + 40, rz, 1.2, -60, 120, rz - 800, -300]] };
  huiCamSK(t, P, C); huiTiembleSK(t, [[S.peligro2 + .9, .4], [S.cae - .3, .7]]);
  const kb = sm(huiSegSK(t, S.brilla, S.brilla + 1.4)), kb2 = huiSegSK(t, S.peligro2, S.cae);
  const items = (put_, D) => {
    huiSkiSK(put_, t, rx, rz, { anim: t < S.elige - .3 ? 'recibe' : 'reposo', i: t < S.elige - .3 ? 6 : undefined, y: t < S.elige - .3 ? 26 : 0, t0: S.elige, dir: 1, expr: t >= S.elige && t < S.eligeE ? 'sarcasmo' : t >= S.peligro2 ? 'alarma' : 'neutro', hombro: true, bufanda: true, luz: huiLuzSK(D, rx, rz) });
    huiMonSK(put_, t, 'pliego', rx + 100, rz - 10, { anim: t < T.clac ? 'reposo' : t < T.clac + .35 ? ['golpe', 'cerrar', 'cerrado'] : ['asustado', 'cerrado'], t0: T.clac, dir: -1, expr: 'miedo', luz: huiLuzSK(D, rx + 100, rz - 10) });
    huiMonSK(put_, t, 'brusca', rx + 10, rz + 30, { anim: 'masticar', t0: 0, dir: 1, luz: huiLuzSK(D, rx + 10, rz + 30) });
    /* el círculo de luz verde en el suelo, que crece y late */
    put_(rz + 200, () => { if (kb <= 0) return; const R = 90 + 160 * kb + 60 * kb2, n = 40, P2 = []; for (let i = 0; i < n; i++) { const an = i / n * TAU; P2.push([rx + 30 + Math.cos(an) * R, -.5, rz + Math.sin(an) * R * .7]); }
      const Pp = poly3(P2); if (!Pp) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(110,255,170,${(.18 + .15 * Math.sin(t * 6)) * kb})`; ctx.fill(Pp); ctx.strokeStyle = `rgba(200,255,220,${.7 * kb})`; ctx.lineWidth = Math.max(1 / U, 3 * PS(rz)); ctx.stroke(Pp); ctx.restore();
      const c = PJ(rx + 30, -20, rz); LGT(c[0], c[1], 420 * PS(rz) * (1 + kb2), '120,255,180', .5 * kb);
      ctx.fillStyle = 'rgb(210,255,225)'; for (let i = 0; i < 30; i++) { const per = .8 + hsh(i, 1), u = ((t + hsh(i, 2) * per) % per) / per, an = hsh(i, 3) * TAU, rr = R * Math.sqrt(hsh(i, 4)), p = PJ(rx + 30 + Math.cos(an) * rr, -u * 160, rz + Math.sin(an) * rr * .7), s = PS(rz); ctx.globalAlpha = kb * Math.sin(u * PI); ctx.fillRect(p[0], p[1], 2.6 * s, 2.6 * s); } ctx.globalAlpha = 1; });
    if (t >= T.clac && t < T.clac + .9) put_(rz - 15, () => huiOnoSK('¡CLAC!', t, T.clac, rx + 100, 50, rz - 15, { col: '#f0c890' }));
  };
  huiMundoSK(t, 'puenteRaicesSK', huiPuenteFbSK, { noche: true, grado: .6, corte: SKPUE.corta + 1.07 }, items);
  huiEsporasSK(t, { n: 50, col: '170,255,200', vel: -14 * (1 + 3 * kb2), a: .3 + .5 * kb });
  if (P.n === 'pliego') POS.ski = H * .2;
  huiGrimrSK(); fadeTo('rgb(200,255,220)', kb2 * kb2 * .9); fadeTo('#000', 1 - huiSegSK(t, S.A, S.A + .2)); }

/* ===================================================================== 12 · SE ANOTA (SKFIN) =====================================================================
   la losa tallada (sus runas ámbar se encienden alrededor) · ÉTER: 5 % (la talla se llena de luz de izquierda a derecha) · Se anota. · los créditos
   (Las desventuras de SKI · 2 · Primer contrato · Almagre Studios). Portada de la del capítulo 1, con ayudas hui… */
function huiRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1);
  if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]);
  return L; }
function huiMascaraSK(cx, cy, cell, on, o = {}) { if (typeof SKI_MASCARA === 'undefined') return; const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); }
  ctx.restore(); T0(); }
function huiPiedraPintaSK() { if (HUI_X_SK.losa) return HUI_X_SK.losa; const w = 320, h = 180;
  const c = huiPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3);
    const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20);
  g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  return (HUI_X_SK.losa = c); }
function huiTalladoSK(txt, cx, cy, size, k, a = 1, pul = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.font = `700 ${size}px "Cinzel", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(150,160,180,.35)'; ctx.fillText(txt, cx, cy + size * .05); ctx.fillStyle = 'rgb(10,10,16)'; ctx.fillText(txt, cx, cy);
  if (k > 0) { const w = ctx.measureText(txt).width, x0 = cx - w / 2; ctx.save(); ctx.beginPath(); ctx.rect(x0 - 4, cy - size, (w + 8) * k, size * 2); ctx.clip();
    ctx.shadowColor = `rgba(255,150,50,${.9 * pul})`; ctx.shadowBlur = size * .4; ctx.fillStyle = 'rgb(255,186,84)'; ctx.fillText(txt, cx, cy); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.fillText(txt, cx, cy - size * .03); ctx.restore(); }
  ctx.restore(); T0(); }
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; HUI_NOCHE_SK = 0; const S = SKFIN, L = huiPiedraPintaSK(); fill('#000');
  const cred = huiSegSK(t, S.creditos - .2, S.creditos + .8);
  if (cred < 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; const z = lerp(1.04, 1, sm(huiSegSK(t, S.A, S.creditos))); ctx.globalAlpha = 1 - cred; ctx.drawImage(L, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z);
    const n = 22, u = huiSegSK(t, S.piedra, S.eter5 + .3);
    for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i), side = i < n / 2, j = side ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = side ? H * .1 : H * .9, R = huiRunaSK(190 + i), s = H * .03;
      ctx.lineWidth = Math.max(2, H / 240); ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of R) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
    ctx.restore(); T0();
    const pul = .85 + .15 * Math.sin(t * 3);
    huiTalladoSK('ÉTER: 5 %', W / 2, H * .45, H * .13, sm(huiSegSK(t, S.eter5, S.eter5 + 1.4)), 1 - cred, pul);
    huiTalladoSK('Se anota.', W / 2, H * .64, H * .08, sm(huiSegSK(t, S.seanota2, S.seanota2 + .9)), 1 - cred, pul);
    lightsBegin(); T0(); LGF(0, -H * .08 / U, H * .9 / U, '255,160,60', .22 * sm(huiSegSK(t, S.eter5, S.eter5 + 1.4)) * (1 - cred)); lightsComp(1); }
  if (cred > 0) { const a1 = sm(huiSegSK(t, S.creditos + .3, S.creditos + 1.3)), a2 = sm(huiSegSK(t, S.creditos + 1.2, S.creditos + 2.2)), a3 = sm(huiSegSK(t, S.creditos + 2.6, S.creditos + 3.6));
    if (a1 > 0) huiMascaraSK(W / 2, H * .2, Math.max(2, Math.round(H / 720 * 5)), .55 + .45 * Math.sin(t * 2.4) ** 2, { a: a1 });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .38);
    ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('2  ·  Primer contrato', W / 2, H * .49);
    ctx.globalAlpha = a3; ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .68);
    ctx.restore(); T0(); }
  postFx(t, { tone: [236, 232, 240], vig: .8 }); POS.grimr = H * .8;
  fadeTo('#000', 1 - huiSegSK(t, S.A, S.piedra + .2)); }

/* ===================================================================== LOS TIEMPOS PARA EL SONIDO =====================================================================
   huiTiemposSK(): lo que suena en mis escenas, por escena (como gueTiemposSK del capítulo 1). C (65_musica.js) lo lee con guarda.
   golpes = [[t, tipo, fuerza], …] (tipos: lanza, metal, golpe, madera, red, cuchara); parones = [[t, d], …]; movs = { movimiento: t } */
function huiTiemposSK() { const H2 = huiHuiTSK(), P = huiPueTSK(), Q = huiQueTSK(), Z = huiSalTSK(), r = x => +x.toFixed(2);
  const golpes = L => L.filter(g => g[1] !== 'aire' && g[1] !== 'esporas').map(g => [r(g[0]), g[1], g[6]]);
  return {
    SKCEN: { trampilla: r(SKCEN.trampilla + .15), coge: r(SKCEN.rapidoE + .05), arranca: SKCEN.arranca },
    SKHUI: { golpes: golpes(H2.golpes), parones: H2.paron.map(([a, d]) => [r(a), d]), baches: H2.bache.map(r),
      movs: { esquiva: r(H2.esq), rueda: r(H2.rodar), tajoArriba: r(H2.corta), esquiva2: r(H2.esqC), recibe: r(H2.clonc), parada: r(H2.parada3) },
      amanitas: { lanzas: [r(H2.estoca1), r(H2.barre), r(H2.choque)], esquiva: r(H2.esq), rueda: r(H2.rodar), choque: r(H2.choque), cazaPliego: r(H2.caza) },
      redes: { lanza: r(H2.lanzaRed), atrapa: r(H2.atrapa), cortes: [r(H2.rasga)] }, cucharon: { lanza: r(H2.tira), esquiva: r(H2.esqC), golpe: r(H2.clonc), vuelve: r(H2.recoge) },
      tejados: H2.botes.map(r), frenazo: r(H2.frena), hombro: r(H2.hiere), ay: r(H2.clonc), eter: { t0: r(H2.eter), dur: H2.eterDur }, cabezazo: r(H2.cabezazo) },
    SKPUE: { golpes: P.golpes.filter(g => !g[7] && g[1] !== 'aire' && g[1] !== 'esporas').map(g => [r(g[0]), g[1], g[6], g[5]]), parones: P.paron.map(([a, d]) => [r(a), d]), parada: r(P.clang), contra: r(P.chas),
      movs: { esquiva: r(P.esq), tajoH: r(P.tajoH), vibra: r(P.vibra), tropiezo: r(P.trop), estocada: r(P.estoc), tajo: r(P.tajo), espadaAtascada: r(P.clava), recibe: r(P.suelta), rodar: r(P.rodar), tajoArriba: r(P.arriba), parada: r(P.parada), contra: r(P.contra) },
      /* lo de las amanitas, con su sonido propio (65_musica: sonPueAmSK) */
      amanitas: { molinete: [r(P.mol), r(P.barre)], barrido: r(P.fiuu1), salto: [r(P.despega), r(P.aterriza)], bloqueo: r(P.toc), agacha: r(P.agacha), cabezazo: [r(P.cabe), r(P.boing)], plof: r(P.plof),
        recibe: [r(P.plof), r(P.chas)], tambalea: [r(P.tamb), r(P.tiron)], engancha: r(P.engancha), tiron: r(P.tiron), ataca: r(P.fiuu3 - .03), pincha: P.pinchazos.map(r), tira: [r(P.tira), r(P.pong)], pong: r(P.pong),
        giro: [r(P.pong), r(P.vuelta)], aterriza: r(P.vuelta), grito: r(P.grito), pisan: r(P.pisan), carga: [r(P.cargaA), r(P.parada)], saltitos: P.saltitos.map(r), salta: r(P.salta2), combinado: r(P.parada - .1), huye: r(P.carga) },
      tablas: P.tablas.map(g => [r(g[0]), g[3], g[4]]), barandilla: [[r(P.baranda), 1], [r(P.criic), .6]], golpeSki: r(P.boing),
      lanzas: { rota: r(P.chas), cae: P.vuelan.map((F, j) => [r(P.chas + .12), r(P.chas + F.dur), j ? .35 : -.25]) },
      pertiga: null, cortes: P.cortes.map(r), caen: r(P.cae), rebotes: [P.rebota[0][0], P.rebota[1][0], P.rebota[0][1], P.rebota[1][1]].map(r), rebotesTodos: P.rebota.map(L => L.map(r)),
      come: r(P.come + .05), traga: r(P.traga) },
    SKQUE: { gafas: Q.glint.map(r), bufanda: r(Q.coge), puesta: r(Q.puesta), sienta: r(Q.sienta), firma: r(Q.firma0), aparta: r(Q.aparta) },
    SKSAL2: { tapa: r(Z.clac), aterriza: r(Z.aterriza), pliegoCae: r(Z.pliego), cae2: r(Z.cae2), asoma: r(Z.asoma) },
    SKFIN: { losa: SKFIN.piedra } }; }

/* ===================================================================== LA CARGA =====================================================================
   Se pinta todo una vez (los sitios de E si existen) y se calienta un cuadro de cada plano */
LOAD_SK.push(['Tendiendo el puente de raíces…', () => { huiSitiosSK(); HUI_HUIT_SK = HUI_PUET_SK = HUI_QUET_SK = null; huiPintaSK(); huiFrascoPintaSK(); huiPiedraPintaSK();
  const P0 = POS, L = []; for (const S of [SKCEN, SKHUI, SKPUE, SKQUE, SKSAL2, SKFIN]) for (const k in S) if (typeof S[k] === 'number' && !k.endsWith('E')) L.push(S[k] + .15);
  for (const t of L) { try { POS = {}; drawSeqSK(t); } catch (e) { /* el barrido lo dirá */ } } POS = P0; }]);

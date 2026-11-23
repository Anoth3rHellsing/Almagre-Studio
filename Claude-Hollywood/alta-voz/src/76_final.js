/* =====================================================================
   ALTA VOZ · LO QUE NO SE APAGA (la canción final) Y EL CARTEL · agente G3
   sceneFinAV (AVFIN, 1651,6–1950,3): el montaje de «Lo que no se apaga» y el cartel de fin de temporada. Cada viñeta es un plano con su
   decorado de verdad y su gente; EL CORTE VA A LA MÚSICA: cada viñeta empieza en un inicio de compás (SON_AV.AVFIN.compases de C4, o la
   rejilla de respaldo: 2,4 s desde el comienzo de cada sección de la tabla de PRODUCCION.md) y nunca a mitad de frase. Los planos, sección
   a sección (los nombres de FIN_PLAN_AV):
     intro · alba: la plaza de Almagre al amanecer, vacía; el título de la canción, pequeño.
     estrofa1 · nomina: la calle de la imprenta; Don Tarifa, en la puerta de INVERSIONES, paga la primera nómina de los becarios en
       almadólares (por primera vez da algo él) · moneda: Blas y Alba con su moneda al sol · ronda: la primera ronda de A.L.M.A. de la Copia,
       con su placa de cartón, al lado de Lina, por la plaza · saludo: Severino da fe; la Copia le saluda con la fedora contra el pecho.
     estribillo1 · baron: un patito mojado se para bajo el Barón y mira a la fuente (no le mira) · seco: el sensor salta, por fin cuando
       hace falta y sin que nadie mire: el patito sale esponjoso y el Barón sonríe · niebla: el muelle con niebla de verdad · bocina: el
       Capitán Niebla suena solo, y la barca que venía a ciegas vira a tiempo.
     estrofa2 (lo que cada uno hace ahora que no le copian) · temprano: Brasa y Bruma: por una vez Teo llega antes que Rosa («ese cazo algún
       día va a llegar temprano») · rio: Tito y los becarios: «¡Buenos días, río!», con los brazos arriba · oyentes: Lola en antena: sus
       oyentes pasan de 1.204 a 4.204 (los tres mil becarios).
     hola (fijo al diálogo) · terraza: Fermín y Lina en la terraza de Molienda, a la tarde: «Hola, Lina.» (tiembla) · lina: «...Hola,
       Fermín.» · manos: inserto de la mesa: el bracito de Fermín tiembla junto al vaso HOLA, LINA · OTRA VEZ; la mano de Lina llega y se
       posa en AVFIN.manos, y deja de temblar · terraza2: los dos, quietos.
     puente · rejilla: Rejilla, vacía, al sol y sin lluvia; la última bocina, callada, con una paloma · charco: un avión de papel en un
       charco que refleja el cielo · vuela: el viento lo despega y se va hacia el sol · pertiga: Almagre, la calle de la imprenta a la hora
       azul: Anselmo, el farolero, sube con su pértiga el farol de Piloto hasta la primera farola; todos miran.
     estribillo2 · farola: EN EL GOLPE (SON_AV.AVFIN.golpes[0], 1782): Piloto pasa su llama y la farola prende (una llama no se gasta por
       encender otra) · calle: las demás farolas y las ventanas se encienden una a una, a compás; los becarios lo celebran · caras: las
       caras a la luz de la farola · anochece: la luz llega a la plaza: Tequila enciende su neón, letra a letra.
     solo · siete: a la mañana, el siete para en la plaza y baja la gente gris de Rejilla · desayuno: se sientan en la terraza de
       Molienda a desayunar despacio, y a uno se le encienden los ojos · vecinos: la plaza entera en travelling, cada uno en su sitio y
       contento (el Barón seca, el Conde sirve, Beige vende, Severino da fe, el árbol nuevo de Hortensia con Pipa).
     climax · noche: la plaza de noche con todos, bajo las guirnaldas · villanos: los de A.L.M.A. en fila · baile: Ramiro y Rosa, el
       vals · aviones: los becarios lanzan los aviones de papel al cielo de la noche.
     coda · sube: la grúa sube desde la fiesta por encima de los tejados · cielo: Almagre de noche a vista de pájaro, con sus luces.
     apaga · apagaCielo: las luces se apagan una a una… menos una · apagaCalle: la calle de la imprenta: las ventanas y las farolas se
       apagan, menos la de Piloto · sola: la farola de Piloto, sola en la noche, con su corazón azul.
     cartel · la plaza a oscuras, la farola de Piloto encendida delante del bar y el neón: RAMIRO LAGOS VOLVERÁ, letra a letra, y «(con
       alma)»; abajo, ALTA VOZ · ALMAGRE STUDIOS y FIN DE LA SEGUNDA TEMPORADA.
   USA (con guarda y con respaldo): de C4, SON_AV.AVFIN (las secciones, compases, golpes; y si las publica, zumbido/neon/sub/temporada del
     cartel) · de G1, calleImprentaAV si la publica (si no, drawCalleMO de «De molde» con los rótulos de los bajos pintados aquí) · de K,
     baronLanzaAV · de D1/D2, manHazAV y PLA_NIEBLA_AV · de películas anteriores: plazaMQ, barHoraMQ, barNeonMQ, BAR_MQ, terrazaCV (CVV),
     cocinaCV, drawRibera, cabinaPlazaMO, drawRJ, bocinaMarquesinaAV, charcoPx, avionPapel, drawPlaya, drawCalleMO, farola3D, conoLuz,
     drawCieloCB (puebloPaintCB, que la película no cargaba: lo cargo en LOAD_AV), becariosDN, avionesDN, copiaMT, placaTP, farolCV,
     paraguasLinaCB, tequilaMQ, cartDraw, cartelCondeCB, vecTP, cEnc, cEncXCB, cuTP.
   PUBLICA: finFarolaPilotoAV(t, x, z, o) (la farola que encendió Piloto, con su corazón azul: o.k 0…1, o.chispa t0, o.put_) y
     finPlanosAV() (la lista de cortes [[t, nombre, sección]…], por si el montaje o la música la quieren).
   Los bocadillos: solo hablan Fermín y Lina (POS.fermin, POS.linaI = la y en pantalla de su cabeza). Todo es función de t; sin ctx.filter.
   Las ayudas de este archivo empiezan por «fin» y acaban en AV.
   ===================================================================== */

/* ---------- utilidades ---------- */
function finSonAV(k, def) { let Z = null; try { Z = typeof SON_AV !== 'undefined' && SON_AV ? SON_AV.AVFIN : null; } catch (e) { Z = null; } const v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; }
const finR2AV = v => Math.round(v * 100) / 100;
const finSegAV = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* una cámara entre dos (la distancia y la escala, en geométrico) */
const finMezAV = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), z: lerp(A.z, B.z, u), zoom: A.zoom * Math.pow(B.zoom / A.zoom, u), tx: lerp(A.tx ?? 0, B.tx ?? 0, u), ty: lerp(A.ty ?? 0, B.ty ?? 0, u) });
/* cEnc (encuadre de frente) con guarda; c = [x, z, ps, yc, sy, cz, cy] */
const finEncAV = c => typeof cEnc === 'function' ? cEnc(...c) : { x: c[0], y: c[6] ?? -80, z: c[5] ?? 0, zoom: c[2] * (c[1] - (c[5] ?? 0)) / FOC, ty: (c[4] ?? 40) - (c[3] - (c[6] ?? -80)) * c[2] };
/* un empuje de cámara de A a B durante el plano (suave) */
const finCamAV = (P, A, B, ease = true) => camSet(finMezAV(finEncAV(A), finEncAV(B), ease ? sm(P.u) : P.u));
/* un vecino del elenco (vecTP), sin marcar POS */
function finVecAV(put_, t, id, f, x, z, o = {}) { if (typeof vecTP === 'function' && typeof ELENCO !== 'undefined' && ELENCO[id]) vecTP(put_, t, id, f || {}, x, z, { noMark: true, ...o }); }
const finAltoAV = id => (typeof ALTO !== 'undefined' && ALTO[id]) || 70;
/* la y en pantalla (px) de la cabeza de un personaje: para el bocadillo */
const finCabAV = (id, x, y, z, k = 1) => z - CAM.z < 15 ? H : toPx(PJ(x, -((y || 0) + finAltoAV(id) * .86 * k), z))[1];
const finAndaAV = (t, per = .14) => typeof andarTP === 'function' ? andarTP(t, per) : {};
const finParpaAV = (t, s) => typeof blinkAt === 'function' ? blinkAt(t, s) : false;
/* un velo de pantalla (screen: luz; multiply: sombra) y un resplandor radial en px (aditivo) */
function finVeloAV(col, a, comp = 'screen') { if (a <= .004) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = comp; ctx.globalAlpha = clamp(a); ctx.fillStyle = `rgb(${col})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
function finGlowAV(x, y, r, col, a) { if (a <= .004 || r < 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${Math.min(1, a)})`); g.addColorStop(.35, `rgba(${col},${Math.min(1, a) * .38})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); }
/* un punto del mundo en px (o null si queda detrás de la cámara) */
const finPxAV = (x, y, z) => z - CAM.z < 8 ? null : toPx(PJ(x, -y, z));
/* la luz de la mañana que entra de lado (el haz de D1 si está; si no, uno propio) */
function finHazAV(t, a = 1, x0 = .1, ang = .5) { if (typeof manHazAV === 'function') return manHazAV(t, a, x0, ang); if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  const w = W * .32, cx = W * x0, g = ctx.createLinearGradient(cx, 0, cx + w, 0); g.addColorStop(0, 'rgba(255,214,150,0)'); g.addColorStop(.5, `rgba(255,214,150,${.12 * a})`); g.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.translate(cx, 0); ctx.transform(1, 0, Math.tan(ang), 1, 0, 0); ctx.translate(-cx, 0); ctx.fillStyle = g; ctx.fillRect(cx - w * .2, 0, w * 1.4, H); ctx.restore(); T0(); }

/* =====================================================================
   LA MÚSICA: secciones, compases y golpes (de C4, con respaldo)
   ===================================================================== */
const FIN_AV = {
  /* las secciones de la tabla de PRODUCCION.md (el respaldo) */
  SEC: [['intro', 1651.96, 1660], ['estrofa1', 1660, 1690], ['estribillo1', 1690, 1720], ['estrofa2', 1720, 1743.96], ['hola', 1743.96, 1752.28], ['puente', 1752.28, 1782],
    ['estribillo2', 1782, 1812], ['solo', 1812, 1842], ['climax', 1842, 1880], ['coda', 1880, 1902.28], ['apaga', 1902.28, 1934.28], ['cartel', 1934.28, 1950.28]],
  COMPAS: 2.4,
  /* LOS SITIOS (cm). La calle de la imprenta (CM de «De molde»: fachadas en z 1500, acera de 1050 a 1500, farolas en z 1110): la farola de
     Piloto es la primera, en x −1000; las demás, en −2400, 1000 y 2400. Los bajos: INVERSIONES, PINTURAS y NOTARÍA (x del centro). */
  FAROLA: [-1000, 1110], FAROLAS: [1000, -2400, 2400], BAJOS: [[-1560, 'INVERSIONES', 'Los becarios sabemos contar'], [1020, 'PINTURAS', 'de colores'], [1880, 'NOTARÍA', 'por triplicado']],
  /* LA PLAZA (PZ: la fuente en (0, 1000)): el poste del Barón, el caño del Conde, Severino en el pretil, el carrito de Beige, el hueco del
     árbol nuevo, la parada del siete (el autobús, en (1500, 700)), la casa del bar (BAR_MQ.casa) */
  POSTE: [470, 610], CONDE: [262, 760], SEV: [-130, 780, 50], CARRITO: [-1140, 830], ARBOL: [600, 1000], BUS: [1500, 700], CASA: [2360, 2254],
  /* la farola de Piloto en el cartel: en la esquina de la calle de la imprenta, delante del bar */
  FAROLA_BAR: [2112, 2170],
  /* el muelle (el del Capitán Niebla de D1/D2) */
  NIEBLA: [-1700, 120, 3360] };
/* las secciones: { nombre: [desde, hasta] } (C4 las publica en SON_AV.AVFIN como números, pares o en .secciones; si no, la tabla) */
let FIN_S_AV = null;
function finSeccionesAV() { if (FIN_S_AV) return FIN_S_AV; const R = {}, S = finSonAV('secciones', null), A = AVFIN.A, E = AVFIN.END + .01;
  const lee = v => { if (v == null) return null; if (typeof v === 'number') return [v, null]; if (Array.isArray(v) && typeof v[0] === 'number') return [v[0], v[1] ?? null]; if (typeof v === 'object') { const a = v.a ?? v.t0 ?? v.desde ?? v.t, b = v.b ?? v.t1 ?? v.hasta ?? null; return typeof a === 'number' ? [a, b] : null; } return null; };
  FIN_AV.SEC.forEach(([n, a, b], i) => { let v = null; if (S) { if (Array.isArray(S)) { const q = S.find(e => e && (e.n === n || e.nombre === n || e[0] === n)); v = q ? lee(Array.isArray(q) ? q.slice(1) : q) : null; } else v = lee(S[n]); }
    if (!v) v = lee(finSonAV(n, null)); const ok = v && Number.isFinite(v[0]) && v[0] >= A - .5 && v[0] < E && Math.abs(v[0] - a) < 8;
    R[n] = ok ? [v[0], Number.isFinite(v[1]) ? v[1] : null] : [a, b]; });
  /* los finales que falten: el comienzo de la siguiente */
  FIN_AV.SEC.forEach(([n, , b], i) => { if (R[n][1] == null) R[n][1] = i < FIN_AV.SEC.length - 1 ? R[FIN_AV.SEC[i + 1][0]][0] : b; });
  /* el diálogo manda en la terraza (AVFIN.hola) */
  R.hola[0] = AVFIN.hola; R.estrofa2[1] = AVFIN.hola;
  return FIN_S_AV = R; }
/* los inicios de compás de la canción (C4) o la rejilla de respaldo (2,4 s desde el comienzo de cada sección) */
let FIN_C_AV = null;
function finCompasesAV() { if (FIN_C_AV) return FIN_C_AV; const S = finSeccionesAV(), c = finSonAV('compases', null);
  let L = Array.isArray(c) ? c.map(v => typeof v === 'number' ? v : v && (v.t ?? v[0])).filter(v => Number.isFinite(v) && v >= AVFIN.A && v <= AVFIN.END).sort((a, b) => a - b) : [];
  if (L.length < 30) { L = []; for (const [n] of FIN_AV.SEC) { const [a, b] = S[n]; for (let t = a; t < b - .6; t += FIN_AV.COMPAS) L.push(finR2AV(t)); } }
  return FIN_C_AV = L; }
/* el golpe de 1782 (el primero de SON_AV.AVFIN.golpes, o el comienzo del estribillo 2) */
function finGolpeAV() { const g = finSonAV('golpes', null), e2 = finSeccionesAV().estribillo2[0]; if (Array.isArray(g)) { const v = g.map(x => typeof x === 'number' ? x : x && x.t).find(x => Number.isFinite(x) && Math.abs(x - e2) < 4); if (v != null) return v; } else if (typeof g === 'number') return g; return e2; }
/* los golpes (acentos grandes) de un tramo; sin ellos, los compases */
function finGolpesAV(a, b) { const g = finSonAV('golpes', null); let L = Array.isArray(g) ? g.map(x => typeof x === 'number' ? x : x && x.t).filter(x => Number.isFinite(x) && x >= a && x < b) : []; if (!L.length) L = finCompasesAV().filter(x => x >= a && x < b); return L; }
/* los tiempos dentro de un compás (negras): para que las cosas caigan a tiempo */
function finNegrasAV(a, b) { const C = finCompasesAV(), L = []; for (let i = 0; i < C.length; i++) { const c0 = C[i], c1 = i < C.length - 1 ? C[i + 1] : c0 + FIN_AV.COMPAS; if (c1 <= a || c0 >= b) continue; const q = (c1 - c0) / 4; for (let k = 0; k < 4; k++) { const v = c0 + k * q; if (v >= a && v < b) L.push(finR2AV(v)); } } return L; }

/* EL MONTAJE: [plano, sección, dónde dentro de la sección (0…1)]; cada corte se lleva al inicio de compás más cercano */
const FIN_PLAN_AV = [
  ['alba', 'intro', 0],
  ['nomina', 'estrofa1', 0], ['moneda', 'estrofa1', .26], ['ronda', 'estrofa1', .5], ['saludo', 'estrofa1', .76],
  ['baron', 'estribillo1', 0], ['seco', 'estribillo1', .27], ['niebla', 'estribillo1', .5], ['bocina', 'estribillo1', .74],
  ['temprano', 'estrofa2', 0], ['rio', 'estrofa2', .34], ['oyentes', 'estrofa2', .67],
  ['rejilla', 'puente', 0], ['charco', 'puente', .33], ['vuela', 'puente', .62], ['pertiga', 'puente', .84],
  ['farola', 'estribillo2', 0], ['calle', 'estribillo2', .16], ['caras', 'estribillo2', .37], ['anochece', 'estribillo2', .74],
  ['siete', 'solo', 0], ['desayuno', 'solo', .33], ['vecinos', 'solo', .64],
  /* el clímax, compás a compás (c: el número de compás de la sección): planos medios de los nuestros, el vals (dos compases) y el único plano
     ancho, el de los aviones (dos compases) */
  ['farolTeo', 'climax', { c: 0 }], ['fermin', 'climax', { c: 1 }], ['copiaLina', 'climax', { c: 2 }], ['severino', 'climax', { c: 3 }], ['cuatro', 'climax', { c: 4 }],
  ['becarios', 'climax', { c: 5 }], ['baile', 'climax', { c: 6 }], ['aviones', 'climax', { c: 8 }],
  ['sube', 'coda', 0], ['cielo', 'coda', .5],
  ['apagaCielo', 'apaga', 0], ['apagaCalle', 'apaga', .4], ['sola', 'apaga', .74],
  ['cartel', 'cartel', 0]];
let FIN_P_AV = null;
function finPlanosAV() { if (FIN_P_AV) return FIN_P_AV; const S = finSeccionesAV(), C = finCompasesAV(), L = [], golpe = finGolpeAV();
  for (const [n, sec, u0] of FIN_PLAN_AV) { const [a, b] = S[sec], Cs = C.filter(c => c >= a - .01 && c < b - .3), u = typeof u0 === 'object' ? (Cs.length ? (Cs[u0.c] ?? b) - a : u0.c * (b - a) / 10) / (b - a) : u0;
    let t0 = u === 0 ? a : a + u * (b - a);
    if (typeof u0 === 'object') { L.push([finR2AV(Cs[u0.c] ?? t0), n, sec]); continue; }
    if (u > 0) { const prev = L.length ? L[L.length - 1][0] : a, cand = C.filter(c => c > a + 1.5 && c < b - 1.5 && c > prev + 2.2); if (cand.length) t0 = cand.reduce((m, c) => Math.abs(c - t0) < Math.abs(m - t0) ? c : m, cand[0]); }
    /* la pértiga: que dé tiempo a subir antes del golpe (entre 3,5 y 7 s antes) */
    if (n === 'pertiga') { const cand = C.filter(c => c > golpe - 7.2 && c < golpe - 3.4); if (cand.length) t0 = cand[0]; else t0 = golpe - 4.8; }
    if (n === 'farola') t0 = golpe;
    L.push([finR2AV(t0), n, sec]); }
  /* la terraza va al diálogo (AVFIN.hola, hola2, manos) */
  L.push([AVFIN.hola, 'terraza', 'hola'], [finR2AV(AVFIN.hola2 - .2), 'lina', 'hola'], [finR2AV(AVFIN.manos - 1.15), 'manos', 'hola'], [finR2AV(AVFIN.manos + 2.25), 'terraza2', 'hola']);
  L.sort((p, q) => p[0] - q[0]); L[0][0] = AVFIN.A;
  return FIN_P_AV = L; }
/* el plano que toca en t: { n, a, b, u (0…1), i, sec } */
function finPlanoAV(t) { const L = finPlanosAV(); let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const a = L[i][0], b = i < L.length - 1 ? L[i + 1][0] : AVFIN.END; return { n: L[i][1], sec: L[i][2], a, b, u: finSegAV(t, a, b), i }; }

/* =====================================================================
   LA FAROLA DE PILOTO (la publico): una farola fernandina de hierro, con su farol de cuatro cristales; la que enciende Piloto en el golpe
   y la única que no se apaga. Dentro, sobre la llama cálida, un corazón azul: la chispa de Piloto (una llama no se gasta por encender otra).
   finFarolaPilotoAV(t, x, z, o): o.k (0…1: encendida) · o.chispa (t0: prende con un fogonazo y chispas) · o.core (0…1: el corazón azul;
   por defecto, o.k) · o.h (la altura del pie del farol: 360) · o.k2 (escala). Pinta en el mundo (llámala dentro de la lista del decorado,
   para que su luz entre en la capa de luces). Devuelve { farol: [x, y, z] (el centro del cristal), pie: [x, 0, z] } o null.
   ===================================================================== */
function finFarolaPilotoAV(t, x, z, o = {}) { if (z - CAM.z < 14) return null; const h = o.h ?? 360, k = clamp(o.k ?? 0), cr = clamp(o.core ?? k), s = PS(z), iron = o.col || [30, 30, 34], cy = h + 20, R = { farol: [x, cy, z], pie: [x, 0, z] };
  const lw = Math.max(.6 / U, 1.3 * s);
  if (typeof sombraContacto === 'function') sombraContacto(x - 16, x + 16, z - 12, z + 12, { round: true, r: 12, a: .45 });
  if (typeof cil3 === 'function') { cil3([x, 0, z], [x, -18, z], 13, iron, { shine: .4 }); cil3([x, -18, z], [x, -40, z], 9, iron, { shine: .5 }); cil3([x, -40, z], [x, -h + 14, z], 4.4, iron, { shine: .9 });
    for (const y of [h * .5, h * .78]) cil3([x, -y, z], [x, -y - 7, z], 6.5, iron, { shine: .6 }); cil3([x, -h + 14, z], [x, -h, z], 9, iron, { shine: .6 }); }
  else { const a = PJ(x, 0, z), b = PJ(x, -h, z); ctx.strokeStyle = cssc(iron); ctx.lineWidth = 8 * s; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  /* el farol: cuatro cristales en trapecio (abajo 22, arriba 34 de ancho) de h a h + 44, el sombrerete y el remate */
  const yb = h, yt = h + 44, P_ = (dx, y) => PJ(x + dx, -y, z - 1), q = [P_(-17, yt), P_(17, yt), P_(11, yb), P_(-11, yb)];
  const vidrio = mixc([40, 50, 62], [255, 206, 128], k);
  ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = cssc(vidrio); ctx.fill();
  /* el reflejo del cristal apagado (de día) y el brillo de dentro encendido */
  if (k < .5) { ctx.fillStyle = `rgba(200,214,232,${.22 * (1 - k * 2)})`; ctx.beginPath(); const r0 = P_(-15, yt - 3), r1 = P_(-6, yt - 3), r2 = P_(-4, yb + 3), r3 = P_(-9, yb + 3); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(r1[0], r1[1]); ctx.lineTo(r2[0], r2[1]); ctx.lineTo(r3[0], r3[1]); ctx.fill(); }
  /* la llama cálida y el corazón azul */
  const c = P_(0, cy); if (k > .01) { const fl = .92 + .08 * Math.sin(t * 11) * Math.sin(t * 3.7), g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 15 * s); g.addColorStop(0, `rgba(255,236,190,${.6 * k})`); g.addColorStop(.5, `rgba(255,196,110,${.45 * k * fl})`); g.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = g; ctx.fillRect(c[0] - 16 * s, c[1] - 16 * s, 32 * s, 32 * s); }
  if (cr > .01) { const fl = 1 + .1 * Math.sin(t * 9.3) + .06 * Math.sin(t * 23), hh = 9 * s * fl, w = 3.4 * s; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = cr;
    ctx.fillStyle = 'rgba(90,150,255,.9)'; ctx.beginPath(); ctx.moveTo(c[0], c[1] - hh); ctx.quadraticCurveTo(c[0] + w * 1.6, c[1] - hh * .2, c[0], c[1] + hh * .45); ctx.quadraticCurveTo(c[0] - w * 1.6, c[1] - hh * .2, c[0], c[1] - hh); ctx.fill();
    ctx.fillStyle = 'rgba(190,220,255,.95)'; ctx.beginPath(); ctx.ellipse(c[0], c[1] + hh * .05, w * .45, hh * .32, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  /* el hierro: el marco, los montantes, el sombrerete y el remate */
  ctx.strokeStyle = cssc(iron); ctx.lineWidth = lw * 1.4; ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.stroke();
  ctx.lineWidth = lw; ctx.beginPath(); { const a = P_(0, yt), b = P_(0, yb); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke();
  ctx.fillStyle = cssc(iron); { const a = P_(-21, yt), b = P_(21, yt), cc = P_(0, yt + 17), d = P_(0, yt + 24); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(cc[0], cc[1]); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(d[0], d[1], 3.2 * s, 0, TAU); ctx.fill();
    const e0 = P_(-13, yb), e1 = P_(13, yb + 0); ctx.fillRect(e0[0], e0[1] - 1.5 * s, e1[0] - e0[0], 4 * s); }
  if (k > .01) { ctx.fillStyle = `rgba(255,236,190,${.55 * k})`; { const a = P_(-20, yt + 1), b = P_(20, yt + 1); ctx.fillRect(a[0], a[1] - .8 * s, b[0] - a[0], 1.6 * s); } }
  /* la luz: el charco en la acera, el halo y las polillas */
  if (k > .01) { if (typeof conoLuz === 'function') conoLuz({ x, y: -(yb + 6), z, r0: 14, rf: 250, yf: 0, col: [255, 200, 130], k: .5 * k, vol: .1, glow: 46 });
    if (typeof LGT === 'function') { LGT(c[0], c[1], 220 * s, '255,196,130', .34 * k); LGT(c[0], c[1], 60 * s, '140,180,255', .3 * cr); }
    for (let i = 0; i < 3; i++) { const a = t * (3 + i) + i * 2, p = PJ(x + Math.cos(a) * 20 + Math.sin(a * 1.7) * 9, -(cy + Math.sin(a * 2.3) * 12), z - 2 + Math.sin(a) * 14); ctx.fillStyle = `rgba(255,240,200,${.7 * k})`; ctx.fillRect(p[0] - s, p[1] - s, 2 * s, 1.5 * s); } }
  /* el fogonazo al prender: chispas que salen del farol */
  if (o.chispa != null && t >= o.chispa && t < o.chispa + 1.1) { const e = t - o.chispa; ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 26; i++) { const an = hsh(i, 61) * TAU, v = (40 + 90 * hsh(i, 62)) * s, d = v * e, px = c[0] + Math.cos(an) * d, py = c[1] + Math.sin(an) * d + 60 * s * e * e, a = clamp(1 - e / (.5 + .6 * hsh(i, 63)));
      ctx.fillStyle = i % 3 ? `rgba(255,220,150,${a})` : `rgba(140,190,255,${a})`; ctx.fillRect(px - 1.2 * s, py - 1.2 * s, 2.4 * s, 2.4 * s); } ctx.restore(); }
  return R; }

/* EL CORAZÓN AZUL de la farola, en pantalla (encima del velo de la noche, que lo apagaba): (x, y altura, z) el centro del farol */
function finCorazonAV(t, x, y, z, k = 1) { if (k <= .01) return; const p = finPxAV(x, y, z); if (!p) return; const s = PS(z) * U, fl = 1 + .1 * Math.sin(t * 9.3) + .06 * Math.sin(t * 23), hh = 8 * s * fl, w = 3 * s;
  finGlowAV(p[0], p[1], 26 * s, '110,160,255', .3 * k);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp(k * .95);
  ctx.fillStyle = 'rgb(60,118,240)'; ctx.beginPath(); ctx.moveTo(p[0], p[1] - hh); ctx.quadraticCurveTo(p[0] + w * 1.6, p[1] - hh * .2, p[0], p[1] + hh * .45); ctx.quadraticCurveTo(p[0] - w * 1.6, p[1] - hh * .2, p[0], p[1] - hh); ctx.fill();
  ctx.fillStyle = 'rgb(170,210,255)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + hh * .05, w * .5, hh * .32, 0, 0, TAU); ctx.fill(); ctx.restore(); T0(); }

/* el latido de la farola: se aviva con el motivo de Piloto en caja de música y con el último acorde (SON_AV.AVFIN.piloto, ultimo) */
const finLatidoAV = t => [finSonAV('ultimo', null), ...((finSonAV('piloto', []) || []).filter(v => typeof v === 'number'))].filter(v => v != null && t >= v).reduce((m, v) => Math.max(m, Math.exp(-(t - v) * 1.6)), 0);
/* LOS RÓTULOS DE LOS BAJOS de la calle de la imprenta (si no los pinta G1): un tablero sobre cada escaparate; o.luz 0…1 (encendidos de noche) */
function finRotulosAV(t, luz = 0, o = {}) { const z = 1494; if (z - CAM.z < 20) return; const s = PS(z);
  FIN_AV.BAJOS.forEach(([x, txt, sub], i) => { const w = 250, h0 = 316, h1 = 366, a = PJ(x - w / 2, -h1, z), b = PJ(x + w / 2, -h0, z); if (b[0] < -SW / 2 - 50 || a[0] > SW / 2 + 50) return;
    const on = clamp(typeof luz === 'function' ? luz(i) : luz); ctx.fillStyle = i === 2 ? 'rgb(236,226,200)' : 'rgb(244,240,230)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.strokeStyle = 'rgba(50,40,30,.7)'; ctx.lineWidth = Math.max(.6 / U, 1.6 * s); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const cx = (a[0] + b[0]) / 2, cy = a[1] + (b[1] - a[1]) * .44, fz = (b[1] - a[1]) * .5; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (i === 1) { ctx.font = `700 ${fz}px "Bebas Neue", sans-serif`; const L = txt.split(''), cols = ['#e8463c', '#f0a030', '#e8c838', '#4caa5a', '#3a8ad0', '#7a5ac8', '#d050a0', '#e8463c']; let tw = ctx.measureText(txt).width, xx = cx - tw / 2;
      L.forEach((ch, j) => { const cw = ctx.measureText(ch).width; ctx.fillStyle = cols[j % cols.length]; ctx.fillText(ch, xx + cw / 2, cy); xx += cw; }); }
    else { ctx.font = `700 ${fz * (i === 2 ? .82 : .9)}px ${i === 2 ? '"Playfair Display", serif' : '"Bebas Neue", sans-serif'}`; ctx.fillStyle = i === 2 ? 'rgb(40,34,30)' : 'rgb(36,70,140)'; ctx.fillText(txt, cx, cy); }
    ctx.font = `${fz * .3}px "Space Mono", monospace`; ctx.fillStyle = 'rgba(60,50,40,.85)'; ctx.fillText(sub, cx, a[1] + (b[1] - a[1]) * .84);
    /* de noche, encendido: el tablero brilla y deja un halo */
    if (on > .01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .28 * on; ctx.fillStyle = 'rgb(255,220,170)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.restore(); if (typeof LGT === 'function') LGT(cx, cy, 200 * s, '255,214,160', .35 * on); } }); }

/* LA CALLE DE LA IMPRENTA a cualquier hora (la de G1 si la publica: calleImprentaAV; si no, drawCalleMO de «De molde»), con LA FAROLA DE
   PILOTO en su sitio y las demás farolas a mano: o.night (0…1) · o.farolas(x) → 0…1 (cuánto luce cada farola; sin darla, las de la calle) ·
   o.piloto (las opciones de finFarolaPilotoAV, o false) · o.litP (las ventanas encendidas: las que tengan su número por debajo; bajando,
   se apagan una a una) · o.rotulos (0…1 o función i → 0…1: los rótulos de los bajos, encendidos) · o.items(put_, t) · o.fx(t) */
function finCalleAV(t, o = {}) { const F0 = typeof farola3D === 'function' ? farola3D : null, FD = typeof facadesDraw === 'function' ? facadesDraw : null, [fx, fz] = FIN_AV.FAROLA;
  if (F0) farola3D = (tt, x, z, oo = {}) => { if (Math.abs(x - fx) < 4 && Math.abs(z - fz) < 4) return; return F0(tt, x, z, o.farolas ? { ...oo, k: clamp(o.farolas(x)) } : oo); };
  if (FD && o.litP != null) facadesDraw = (L, tt, oo = {}) => FD(L, tt, { ...oo, litP: o.litP });
  const items = (put_, tt) => { put_(1495, () => finRotulosAV(tt, o.rotulos ?? 0)); if (o.piloto !== false) put_(fz, () => finFarolaPilotoAV(tt, fx, fz, o.piloto || {})); if (o.items) o.items(put_, tt); };
  const deG1 = typeof calleImprentaAV === 'function', itemsG1 = (put_, tt) => { if (o.piloto !== false) put_(fz, () => finFarolaPilotoAV(tt, fx, fz, o.piloto || {})); if (o.items) o.items(put_, tt); };
  try { if (deG1) { const fk = x => o.farolas ? clamp(o.farolas(x)) : clamp(o.night ?? 0); calleImprentaAV(t, { night: o.night ?? 0, farolas: [fk(-2400), 0, fk(1000), fk(2400)], vida: false, gente: o.gente ?? false, items: itemsG1, fx: o.fx }); }
    else if (typeof drawCalleMO === 'function') drawCalleMO(t, { lugar: 'molde', night: o.night ?? 0, vida: false, items, fx: o.fx }); else { fill('#8a8478'); items(put, t); flush(); } }
  finally { if (F0) farola3D = F0; if (FD) facadesDraw = FD; } }
/* dónde están los bajos (el centro de cada rótulo, en x; el primero, INVERSIONES): los de G1 si su calle está, si no los míos */
function finBajosAV() { if (typeof calleImprentaAV === 'function' && typeof sit2ImpPaintDN === 'function') { const I = sit2ImpPaintDN(); if (I && I.bajos && I.bajos.length) return I.bajos.map(B => B.x + B.w / 2); } return FIN_AV.BAJOS.map(b => b[0]); }

/* LA PLAZA MAYOR a la hora que se le diga (plazaMQ, que va de las 10 a las 22): o.reloj (la hora del reloj de la torre) y o.luz { sombra,
   tono, vig, lit, night } (la luz de esa hora, encima de la de plazaMQ: para el alba y la mañana); lo demás, de plazaMQ (hora, items, local, bus…) */
const FIN_LUZ_AV = { alba: { sombra: [-3.6, .8, .2], tono: [255, 206, 186], vig: .52 }, manana: { sombra: [-3.1, .95, .34], tono: [255, 234, 204], vig: .44 },
  apagada: { lit: .04, vig: .7 } };
function finPlazaAV(t, o = {}) { const H0 = typeof barHoraMQ === 'function' ? barHoraMQ : null, L = o.luz;
  if (H0 && (L || o.reloj != null)) barHoraMQ = h => { const R = H0(h); return { ...R, ...(o.reloj != null ? { hora: o.reloj } : {}), ...(L || {}) }; };
  let R = null; try { R = typeof plazaMQ === 'function' ? plazaMQ(t, o) : null; } finally { if (H0) barHoraMQ = H0; }
  if (!R) { fill('#8aa4c0'); if (typeof drawPlaza === 'function') drawPlaza(t, { ren: 1, hour: o.hora ?? 10, items: o.items, fx: o.fx }); }
  return R; }

/* ---------- utilería pequeña ---------- */
/* UN ALMADÓLAR: la moneda de Almagre (latón, con la gota y la A), de canto o de cara (o.gira 0…1), con su destello (o.brilla 0…1) */
function finMonedaAV(x, y, z, k = 1, o = {}) { const p = finPxAV(x, y, z); if (!p) return; const s = PS(z) * U * k, r = 5 * s, sx = Math.max(.15, Math.abs(Math.cos((o.gira ?? 0) * PI)));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.scale(sx, 1);
  ctx.fillStyle = 'rgb(150,104,36)'; ctx.beginPath(); ctx.arc(.4 * s, .5 * s, r, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, 'rgb(255,236,150)'); g.addColorStop(.5, 'rgb(232,180,70)'); g.addColorStop(1, 'rgb(176,120,40)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(140,96,30,.9)'; ctx.lineWidth = Math.max(1, .5 * s); ctx.beginPath(); ctx.arc(0, 0, r * .78, 0, TAU); ctx.stroke();
  if (sx > .5) { ctx.fillStyle = 'rgba(130,86,26,.9)'; ctx.font = `700 ${r * 1.05}px "Playfair Display", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A', 0, r * .08); }
  ctx.restore();
  const b = clamp(o.brilla ?? 0); if (b > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,250,220,${b})`; ctx.lineWidth = Math.max(1, .5 * s); const L = r * (1.6 + 1.6 * b);
    ctx.beginPath(); ctx.moveTo(p[0] - L, p[1] - r * .3); ctx.lineTo(p[0] + L, p[1] - r * .3); ctx.moveTo(p[0] + r * .2, p[1] - r * .3 - L); ctx.lineTo(p[0] + r * .2, p[1] - r * .3 + L); ctx.stroke(); ctx.restore(); finGlowAV(p[0] + r * .2, p[1] - r * .3, r * 3, '255,240,190', .5 * b); } }
/* EL VASO DE PAPEL de Fermín: HOLA, LINA · OTRA VEZ (x, y la altura de la mesa, z) */
function finVasoHolaAV(x, y, z, k = 1) { if (z - CAM.z < 15) return; const s = PS(z) * k, a = PJ(x - 5, -(y + 15), z), b = PJ(x + 5, -y, z), w0 = 5 * s, w1 = 3.8 * s;
  ctx.fillStyle = 'rgb(246,242,232)'; ctx.beginPath(); ctx.moveTo((a[0] + b[0]) / 2 - w0, a[1]); ctx.lineTo((a[0] + b[0]) / 2 + w0, a[1]); ctx.lineTo((a[0] + b[0]) / 2 + w1, b[1]); ctx.lineTo((a[0] + b[0]) / 2 - w1, b[1]); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,110,100,.6)'; ctx.lineWidth = Math.max(.5 / U, .4 * s); ctx.stroke(); ctx.fillStyle = 'rgb(236,110,150)'; ctx.fillRect((a[0] + b[0]) / 2 - w0 * .96, a[1] + 1.2 * s, w0 * 1.92, 1.1 * s);
  ctx.fillStyle = 'rgb(200,60,100)'; ctx.font = `700 ${Math.max(1, 2.1 * s)}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HOLA, LINA', (a[0] + b[0]) / 2, a[1] + 6 * s); ctx.font = `${Math.max(1, 1.5 * s)}px "Caveat", cursive`; ctx.fillText('otra vez', (a[0] + b[0]) / 2, a[1] + 9.4 * s); }
/* LA COPIA EN SU RONDA: copiaMT con su placa de cartón de A.L.M.A. (la que le recortó Lina) en el pecho */
function finCopiaAV(put_, t, x, z, o = {}) { const fl = o.flip ?? true; if (typeof copiaMT === 'function') copiaMT(put_, t, x, z, { clavel: 0, ...o });
  else finVecAV(put_, t, 'copia', { spy: true, shades: true }, x, z, { flip: fl });
  if (typeof placaTP === 'function' && o.placa !== false) put_(z - 3, () => placaTP(x + (fl ? -3 : 3), (o.y ?? 0) + 25, z - 3, 1.5 * (o.kp ?? 1))); }
/* LINA con su paraguas rosa (cerrado, al hombro, o abierto) */
function finLinaAV(put_, t, x, z, f, o = {}) { finVecAV(put_, t, 'linaI', f, x, z, o); if (o.paraguas && typeof paraguasLinaCB === 'function') put_(z - 1, () => paraguasLinaCB(x + (o.flip ? 6 : -6), (o.y ?? 0) + 30, z - 1, .7)); }
/* una paloma posada en (x, y altura, z), que picotea */
function finPalomaAV(t, x, y, z, i = 0) { const p = finPxAV(x, y, z); if (!p) return; const s = PS(z) * U, f = i % 2 ? -1 : 1, pk = Math.max(0, Math.sin(t * 3 + i * 2)) > .8 ? 3 : 0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(130,134,148)'; ctx.beginPath(); ctx.ellipse(p[0], p[1] - 7 * s, 11 * s, 6 * s, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(100,104,118)'; ctx.beginPath(); ctx.ellipse(p[0] - f * 9 * s, p[1] - 8 * s, 6 * s, 3 * s, -f * .3, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(118,150,140)'; ctx.beginPath(); ctx.arc(p[0] + f * 7 * s, p[1] - (12 - pk) * s, 4 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(220,140,80)'; ctx.fillRect(p[0] + f * 10 * s - (f < 0 ? 3 * s : 0), p[1] - (12 - pk) * s, 3 * s, 1.4 * s); ctx.restore(); }

/* =====================================================================
   LAS VIÑETAS (cada una: function (t, P), con P = { n, a, b, u } el plano). Pinta el decorado, la gente y la luz; marca POS si alguien habla.
   ===================================================================== */
/* ---------- INTRO · alba: la plaza al amanecer, vacía; el título pequeño ---------- */
function finTituloAV(t) { const S = finSeccionesAV().intro, a = clamp((t - (S[0] + .9)) / .9) * (1 - clamp((t - (S[1] - 1.4)) / 1.1)); if (a <= .01) return; const k = H / 1000;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.shadowColor = 'rgba(40,20,30,.55)'; ctx.shadowBlur = 8 * k;
  ctx.fillStyle = 'rgba(255,236,220,.85)'; ctx.font = `${15 * k}px "Space Mono", monospace`; if ('letterSpacing' in ctx) ctx.letterSpacing = `${4 * k}px`; ctx.fillText('CANCIÓN FINAL', W * .06, H * .86); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.fillStyle = 'rgb(255,246,236)'; ctx.font = `italic ${40 * k}px "Playfair Display", serif`; ctx.fillText('Lo que no se apaga', W * .06, H * .86 + 46 * k); ctx.restore(); T0(); }
function finAmanecerAV(t, a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, 0, 0, H * .6); g.addColorStop(0, `rgba(255,150,130,${.32 * a})`); g.addColorStop(.6, `rgba(255,190,140,${.12 * a})`); g.addColorStop(1, 'rgba(255,190,140,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .6); ctx.restore(); T0(); finGlowAV(W * .93, H * .2, H * .6, '255,186,140', .3 * a); }
function finAlbaAV(t, P) { finCamAV(P, [0, 1000, .9, -165, 30, -320, -178], [0, 1000, 1.02, -150, 34, -250, -170]); fill('#000');
  const items = put_ => { put_(787, () => finPalomaAV(t, -150, 50, 787, 1)); put_(700, () => finPalomaAV(t, 300, 0, 700, 2)); };
  /* la plaza al alba de G1 (la misma luz que «Por la mañana»); si no está, la mía */
  if (typeof plazaSolAV === 'function') { const R = plazaSolAV(t, { sol: 'alba', reloj: 7.02, items }); finHazAV(t, .5, .62, -.45); postFx(t, R && R.tono ? { ...R.tono, vig: .52 } : { tone: [255, 214, 198], vig: .52 }); }
  else { finPlazaAV(t, { hora: 10, reloj: 7.02, luz: FIN_LUZ_AV.alba, gente: 0, puesto: false, items }); finAmanecerAV(t, 1); finHazAV(t, .7, .62, -.45); postFx(t, { tone: [255, 214, 198], vig: .54 }); }
  finTituloAV(t); }

/* ---------- ESTROFA 1 · nomina / moneda: la primera nómina de los becarios, en almadólares, en la puerta de INVERSIONES ---------- */
/* Don Tarifa paga: cada negra, una moneda sale de su trampilla y salta a la mano del primero de la fila, que la levanta al sol y se va */
function finPagosAV(a, b) { return finNegrasAV(a, b).filter((v, i) => i % 2 === 0); }
function finNominaAV(t, P) { const bx = finBajosAV()[0], tx = bx - 60, tz = 1250, fz = 1262, f0 = bx + 70;
  finCamAV(P, [bx + 230, 1300, 2.15, -150, 30, 640, -120], [bx + 200, 1300, 2.35, -146, 30, 660, -118]);
  const pagos = finPagosAV(P.a + .6, P.b - .3), n = pagos.filter(v => v <= t).length, ult = pagos.filter(v => v <= t).pop();
  finCalleAV(t, { night: 0, items: put_ => {
    finVecAV(put_, t, 'tarifa', { happy: true, talk: ult != null && t - ult < .25, legL: 0, legR: 0 }, tx, tz, { flip: false });
    /* la fila: el primero (Blas o el que toque) en f0; los demás, detrás, en fila; avanzan un sitio con cada pago */
    const paso = 62, avance = ult != null ? sm(clamp((t - ult - .45) / .5)) : 0;
    if (typeof becariosDN === 'function') becariosDN(put_, t, { sitios: Array.from({ length: 9 }, (_, i) => [f0 + (i + 1 - avance) * paso + (hsh(i, 3) - .5) * 14, fz + (i % 2) * 18]), estado: 'miran+vida', mira: [tx], semilla: 11 + n, lote: false });
    /* Blas, el primero de todos (la flor amarilla en la diadema) y, ya pagada, Alba se va contando su moneda */
    if (n === 0) finVecAV(put_, t, 'blas', { nombre: true, happy: true }, f0, fz - 6, { flip: true });
    else { const e = t - pagos[0], x = f0 - 40 - 110 * clamp(e / 3); finVecAV(put_, t, 'blas', { nombre: true, happy: true, ...(e < 3 ? finAndaAV(t) : {}) }, x, fz + 40, { flip: false }); put_(fz + 38, () => finMonedaAV(x + 14, 38, fz + 38, 1.1, { brilla: .6 + .4 * Math.sin(t * 5) })); }
    /* la moneda en el aire: de la trampilla a la mano */
    if (ult != null && t - ult < .5) { const u = (t - ult) / .5, x = lerp(tx + 30, f0 - 8, u), y = lerp(52, 40, u) + Math.sin(u * PI) * 30; put_(fz - 10, () => finMonedaAV(x, y, fz - 10, 1.1, { gira: u * 3, brilla: .4 })); }
    /* ¡clinc! la trampilla destella */
    if (ult != null && t - ult < .3) put_(tz - 20, () => { const p = PJ(tx + 26, -50, tz - 20), s = PS(tz); if (typeof LGT === 'function') LGT(p[0], p[1], 60 * s, '255,230,160', .7 * (1 - (t - ult) / .3)); }); } });
  finHazAV(t, .6, .1, .5); postFx(t, { tone: [255, 244, 226], vig: .4 }); }
function finMonedaPlanoAV(t, P) { const bx = finBajosAV()[0], x0 = bx + 140, z0 = 1240;
  finCamAV(P, [x0 + 36, z0, 5.0, -36, 90, z0 - 330, -50], [x0 + 36, z0, 5.5, -40, 90, z0 - 320, -52]);
  const sube = sm(finSegAV(t, P.a + .4, P.a + 1.4)), br = clamp(Math.sin(finSegAV(t, P.a + 1.6, P.a + 3.2) * PI));
  finCalleAV(t, { night: 0, items: put_ => {
    finVecAV(put_, t, 'blas', { nombre: true, happy: true, blink: false }, x0, z0, { flip: false });
    finVecAV(put_, t, 'b48', { lazo: true, sinCorbata: true, happy: true, blush: t > P.a + 2 }, x0 + 74, z0 + 6, { flip: true });
    put_(z0 - 4, () => { finMonedaAV(x0 + 15, lerp(30, 58, sube), z0 - 4, 1.6, { brilla: br, gira: sube < 1 ? (t * 1.3) % 1 : 0 }); finMonedaAV(x0 + 58, 30, z0 + 2, 1.4, { brilla: .3 * br }); });
    if (typeof becariosDN === 'function') becariosDN(put_, t, { sitios: [[x0 - 150, z0 + 80], [x0 + 200, z0 + 90], [x0 + 300, z0 + 60]], estado: 'miran+vida', mira: [x0 + 30], semilla: 21, lote: false }); } });
  finHazAV(t, .8, .05, .5); postFx(t, { tone: [255, 242, 222], vig: .42 }); }

/* ---------- ESTROFA 1 · ronda / saludo: la primera ronda de A.L.M.A. de la Copia, con Lina, por la plaza ---------- */
function finRondaAV(t, P) { const u = P.u, x = lerp(820, -260, u), z = 690, mx = x - 30;
  camSet(finEncAV([mx + 40, 900, 1.55, -80, 50, 230, -112])); fill('#000');
  finPlazaAV(t, { hora: 10.5, reloj: 10.5, luz: FIN_LUZ_AV.manana, items: put_ => {
    finLinaAV(put_, t, x - 70, z + 10, { happy: true, talk: Math.floor(t * 3) % 4 === 0, ...finAndaAV(t, .16) }, { flip: true, y: Math.abs(Math.sin(t * 9.8)) * 2 });
    finCopiaAV(put_, t, x + 30, z, { anda: 1, flip: true });
    const [sx, sz, sy] = FIN_AV.SEV; finVecAV(put_, t, 'severino', { happy: x < 300, blink: finParpaAV(t, 5) }, sx, sz, { y: sy });
    finVecAV(put_, t, 'conde', { happy: true }, FIN_AV.CONDE[0], FIN_AV.CONDE[1], { flip: true }); if (typeof cartelCondeCB === 'function') put_(FIN_AV.CONDE[1] + 40, () => cartelCondeCB(FIN_AV.CONDE[0] + 70, 150, FIN_AV.CONDE[1] + 40, 1, {})); } });
  finHazAV(t, .7, .1, .5); postFx(t, FIN_LUZ_AV.manana.tono ? { tone: FIN_LUZ_AV.manana.tono, vig: .44 } : {}); }
function finSaludoAV(t, P) { const [sx, sz, sy] = FIN_AV.SEV, cx = -40, lx = 60, z = 700, sal = sm(finSegAV(t, P.a + 1.3, P.a + 1.9)) * (1 - sm(finSegAV(t, P.b - 1.6, P.b - .9)));
  finCamAV(P, [10, 740, 3.0, -48, 70, 380, -70], [0, 740, 3.25, -46, 70, 400, -68]);
  finPlazaAV(t, { hora: 10.5, reloj: 10.6, luz: FIN_LUZ_AV.manana, items: put_ => {
    finVecAV(put_, t, 'severino', { happy: true, blink: finParpaAV(t, 5), ...(t > P.a + .5 && t < P.a + 1.1 ? { stamp: true } : {}) }, sx, sz, { y: sy, flip: false });
    finCopiaAV(put_, t, cx, z, { flip: true, pose: sal > .5 ? 'saludo' : 'stand', placa: sal < .5 });
    finLinaAV(put_, t, lx, z + 8, { happy: sal > .3, blush: sal > .5 }, { flip: sal > .2 ? true : false }); } });
  finHazAV(t, .7, .1, .5); postFx(t, { tone: FIN_LUZ_AV.manana.tono, vig: .44 }); }

/* ---------- ESTRIBILLO 1 · baron / seco: el Barón seca a un patito que no le miraba ---------- */
function finBaronTiemposAV(P0) { const L = finPlanosAV(), i = L.findIndex(p => p[1] === 'baron'), a = i >= 0 ? L[i][0] : P0.a; const N = finNegrasAV(a + 2.6, a + 6); return { llega: a + 2.2, sensor: N[0] ?? a + 3.2, fin: (N[0] ?? a + 3.2) + 2.4, a }; }
function finPatitoAV(put_, t, x, z, o = {}) { const f = { chick: true, wet: !!o.mojado, happy: !!o.happy, ...(o.anda ? finAndaAV(t, .1) : {}) }; finVecAV(put_, t, 'patitoKF', f, x, z, { flip: o.flip, y: o.anda ? Math.abs(Math.sin(t * 20)) * 2 : 0 });
  const es = clamp(o.esponja ?? 0); if (es > .01) put_(z + .5, () => { const p = PJ(x, -10, z + .5), s = PS(z); for (let i = 0; i < 16; i++) { const an = i / 16 * TAU + .3, r = (7.5 + 2.5 * hsh(i, 4)) * s * (.7 + .3 * es); ctx.fillStyle = `rgba(${i % 3 ? '255,226,120' : '255,246,190'},${.8 * es})`; ctx.beginPath(); ctx.arc(p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r * .95, (1.4 + hsh(i, 5) * 1.2) * s * es, 0, TAU); ctx.fill(); } });
  if (o.gotas) put_(z - 1, () => { for (let i = 0; i < 4; i++) { const ph = (t * 1.6 + i * .27) % 1, p = PJ(x - 3 + i * 2, -lerp(10, 0, ph), z - 1), s = PS(z); ctx.fillStyle = `rgba(170,210,240,${.9 * o.gotas})`; ctx.fillRect(p[0] - s, p[1] - 2 * s, 2 * s, 3 * s); } }); }
function finBaronAV(t, P, cerca) { const [bx, bz] = FIN_AV.POSTE, T = finBaronTiemposAV(P), px = lerp(bx + 300, bx + 16, sm(finSegAV(t, T.a + .2, T.llega))), pz = bz + 20, anda = t < T.llega;
  const sopla = t >= T.sensor && t < T.fin, fu = sopla ? .42 * sm(finSegAV(t, T.sensor, T.sensor + .3)) * (1 - sm(finSegAV(t, T.fin - .5, T.fin))) : 0, seco = sm(finSegAV(t, T.sensor + .4, T.fin - .3)), vuelve = t > T.fin + .2;
  if (!cerca) finCamAV(P, [bx + 60, bz, 3.0, -110, 60, bz - 420, -100], [bx + 40, bz, 3.3, -110, 60, bz - 400, -96]);
  else finCamAV(P, [bx + 12, bz + 20, 3.0, -130, 10, bz - 360, -112], [bx + 14, bz + 20, 3.2, -130, 10, bz - 350, -112]);
  fill('#000');
  finPlazaAV(t, { hora: 11, reloj: 11, luz: FIN_LUZ_AV.manana, items: put_ => {
    if (typeof baronLanzaAV === 'function') baronLanzaAV(put_, t, bx, bz, { t0: T.sensor, fuerza: fu, hacia: [px, 14, pz], f: { happy: vuelve || seco > .5, blow: sopla, wide: sopla && seco < .3 } });
    else finVecAV(put_, t, 'secamanos', { happy: vuelve, blow: sopla }, bx, bz, { y: 150 });
    finPatitoAV(put_, t, px, pz, { mojado: seco < .5, anda, flip: anda ? true : vuelve ? true : false, happy: vuelve, esponja: seco, gotas: anda || (t < T.sensor) ? 1 : 0 });
    /* las gotas que se lleva el aire */
    if (sopla) put_(pz - 2, () => { for (let i = 0; i < 14; i++) { const ph = ((t - T.sensor) * 2.2 + hsh(i, 8)) % 1, p = PJ(px + 8 + ph * 120, -(12 + hsh(i, 9) * 14 - ph * 10), pz - 2), s = PS(pz); ctx.fillStyle = `rgba(190,226,250,${(1 - ph) * .9 * (1 - seco * .7)})`; ctx.fillRect(p[0], p[1], 2.4 * s, 1.2 * s); } }); } });
  finHazAV(t, .6, .2, .45); postFx(t, { tone: FIN_LUZ_AV.manana.tono, vig: .44 }); }

/* ---------- ESTRIBILLO 1 · niebla / bocina: el Capitán Niebla suena solo cuando hay niebla de verdad ---------- */
/* la niebla de verdad: más espesa hacia el horizonte, en bancos que se arrastran despacio */
function finNieblaVeloAV(t, k = 1) { if (k <= .01) return; const hz = toPx(PJ(0, 0, 1e6))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(226,232,236,${.55 * k})`); g.addColorStop(clamp(hz / H), `rgba(232,236,238,${.86 * k})`); g.addColorStop(1, `rgba(220,226,230,${.32 * k})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) { const sp = 18 + hsh(i, 2) * 26, x = ((hsh(i, 3) * (W + 900) + t * sp * H / 720) % (W + 900)) - 450, y = hz + (hsh(i, 4) - .35) * H * .5, rx = W * (.25 + hsh(i, 5) * .3), ry = H * (.05 + hsh(i, 6) * .07);
    const r = ctx.createRadialGradient(x, y, 0, x, y, rx); r.addColorStop(0, `rgba(240,242,244,${.36 * k})`); r.addColorStop(1, 'rgba(240,242,244,0)'); ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = r; ctx.fillRect(x - rx, y - rx, 2 * rx, 2 * rx); ctx.restore(); }
  ctx.restore(); T0(); }
/* la barca que venía a ciegas: una silueta con su farol; vira cuando suena la bocina */
function finBarcaAV(t, x, z, vira, k = 1) { const p = PJ(x, 0, z); if (z - CAM.z < 50) return; const s = PS(z) * k, sw = Math.sin(t * 1.3) * .03;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw); ctx.scale(vira, 1); ctx.fillStyle = 'rgba(70,78,88,.75)'; ctx.beginPath(); ctx.moveTo(-160 * s, -30 * s); ctx.lineTo(170 * s, -36 * s); ctx.lineTo(120 * s, 10 * s); ctx.lineTo(-130 * s, 10 * s); ctx.closePath(); ctx.fill();
  ctx.fillRect(-60 * s, -90 * s, 70 * s, 60 * s); ctx.fillRect(40 * s, -250 * s, 5 * s, 220 * s); ctx.restore();
  const l = PJ(x + 60 * vira, -120, z); finGlowAV(toPx(l)[0], toPx(l)[1], 60 * s * U, '255,210,150', .7); }
function finNieblaAV(t, P, cerca) { const [nx, ny, nz] = typeof PLA_NIEBLA_AV !== 'undefined' ? PLA_NIEBLA_AV : FIN_AV.NIEBLA, L = finPlanosAV(), i0 = L.findIndex(p => p[1] === 'niebla'), a0 = i0 >= 0 ? L[i0][0] : P.a;
  /* la bocina: un BUUUOOO en cada compás desde la mitad del primer plano */
  const buu = finCompasesAV().filter(c => c >= a0 + 3 && c < P.b), ub = buu.filter(c => c <= t).pop(), suena = ub != null && t - ub < 1.6, vira = ub != null ? lerp(1, -1, sm(clamp((t - buu[0] - .6) / 2.4))) : 1;
  if (!cerca) finCamAV(P, [-1680, 3340, 1.5, -220, 50, 1300, -240], [-1690, 3340, 1.62, -215, 54, 1360, -236]);
  else finCamAV(P, [-1700, nz, 3.4, -(ny + 60), 70, 2680, -(ny + 70)], [-1696, nz, 4.0, -(ny + 56), 60, 2760, -(ny + 64)]);
  fill('#000');
  const items = (put_, tt) => { finVecAV(put_, t, 'capitan', { happy: true, talk: suena, wide: suena && t - ub < .3, blink: finParpaAV(t, 3) }, nx + (suena ? Math.sin(t * 60) * 1.2 : 0), nz, { y: ny, flip: true, k: 1.4 });
    /* los faroles del muelle, encendidos en la niebla */
    for (const [fx, fz] of [[-1806, 2300], [-1594, 2700], [-1806, 3100]]) put_(fz, () => { if (typeof farola3D === 'function') farola3D(t, fx, fz, { h: 260, y: -120, k: .9, col: [40, 38, 36], luz: [255, 214, 160], rf: 120, glow: 160, vol: .12 }); });
  };
  if (typeof drawPlaya === 'function') drawPlaya(t, { ren: 1, sunset: .15, gaviotas: false, items }); else { fill('#c8d0d6'); items(put, t); flush(); }
  /* la niebla (después del decorado, debajo de lo que brilla) y la barca a ciegas */
  finNieblaVeloAV(t, cerca ? .5 : .82); finBarcaAV(t, -1700 + 1800 * vira + (t - a0) * 30 * vira, 7200, vira, 1);
  /* las ondas de la bocina, que empujan la niebla */
  if (suena) { const p = toPx(PJ(nx - 40, -(ny + 44), nz)), s = PS(nz) * U; finGlowAV(p[0], p[1], H * .14, '255,236,200', .3 * (1 - clamp((t - ub) / 1.4)));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(255,248,230,.85)'; ctx.lineWidth = Math.max(1.5, 3 * s);
    for (let i = 0; i < 5; i++) { const u = ((t - ub) * 1.2 + i / 5) % 1; ctx.globalAlpha = (1 - u) * (1 - clamp((t - ub - 1.2) / .4)); ctx.beginPath(); ctx.arc(p[0], p[1], (20 + u * 260) * s, PI * .62, PI * 1.38); ctx.stroke(); } ctx.restore(); T0(); }
  postFx(t, { tone: [236, 240, 244], vig: .5 }); }

/* ---------- ESTROFA 2 · temprano: por una vez, Teo llega antes que Rosa ---------- */
function finTempranoAV(t, P) { const e = t - P.a, R = [[0, 640, 860], [1.0, 640, 860], [2.4, 470, 680]], pr = (() => { if (e <= R[1][0]) return [R[0][1], R[0][2], false]; const u = sm(finSegAV(e, R[1][0], R[2][0])); return [lerp(R[1][1], R[2][1], u), lerp(R[1][2], R[2][2], u), u < 1]; })();
  const sorpresa = e > 2.4 && e < 4.4, ri = e > 4.2;
  finCamAV(P, [420, 684, 3.2, -44, 110, 566, -62], [430, 684, 3.5, -44, 110, 566, -60]); fill('#e8e0d4');
  const items = put_ => { finVecAV(put_, t, 'teo', { happy: true, ...(e < 2.6 ? { chop: Math.floor(t * 2.2) % 2 === 0 } : {}), blink: finParpaAV(t, 7) }, 600, 676, { flip: e > 2.5 });
    if (e > .95) finVecAV(put_, t, 'rosa', { wide: sorpresa, happy: ri, ...(pr[2] ? finAndaAV(t, .14) : {}) }, pr[0], pr[1], { flip: true, y: pr[2] ? Math.abs(Math.sin(t * 16)) * 2 : 0 });
    /* el café de Teo, humeando en la mesa */ put_(660, () => { const p = PJ(560, -62, 660), s = PS(660); ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(p[0] - 4 * s, p[1] - 7 * s, 8 * s, 7 * s); for (let i = 0; i < 2; i++) { const yy = PJ(560 + i * 3, -(70 + ((t * 18 + i * 9) % 26)), 660); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(yy[0], yy[1], 1.4 * s, 4 * s); } }); };
  if (typeof cocinaCV === 'function') cocinaCV(t, { items, piloto: { happy: true, k: 1.3 }, calor: .3, door: tt => 1.6 * sm(finSegAV(tt, P.a + .7, P.a + 1.0)) * (1 - sm(finSegAV(tt, P.a + 2.2, P.a + 2.7))) });
  else if (typeof drawCocina === 'function') drawCocina(t, { items }); else fill('#c8b8a0');
  finHazAV(t, .55, .65, -.45); postFx(t, { tone: [255, 236, 210], vig: .4 }); }

/* ---------- ESTROFA 2 · rio: «¡Buenos días, río!»: Tito, y ahora los becarios con él ---------- */
function finRioAV(t, P) { const x = -320, z = 1170, e = t - P.a, arriba = k => e > .6 + k * .45;
  finCamAV(P, [-150, 1170, 2.9, -36, 30, 900, -64], [-160, 1170, 3.2, -36, 30, 910, -62]); fill('#a8c4dc');
  const items = put_ => { finVecAV(put_, t, 'tito', { happy: true, arms: true, cheer: true, wide: e < 1.5 }, x, z, { flip: false, y: Math.abs(Math.sin(e * 6)) * 3 * clamp(1 - e / 3) });
    [['blas', { nombre: true }, -200, 1180], ['b48', { lazo: true, sinCorbata: true }, -100, 1165], ['becario', {}, 0, 1185], ['becario', { tie: 1 }, 100, 1170]].forEach(([id, f, bx, bz], k) => {
      const up = arriba(k + 1), salto = up ? Math.abs(Math.sin((e - .6 - k * .45) * 7)) * 6 * clamp(1 - (e - 1 - k * .45) / 2.4) : 0; finVecAV(put_, t, id, { ...f, happy: up, wide: !up, arms: up ? 'up' : undefined }, bx, bz, { flip: false, y: salto }); }); };
  if (typeof drawRibera === 'function') drawRibera(t, { hour: 8.5, items }); else { fill('#a8c4dc'); items(put); flush(); }
  finHazAV(t, .9, .55, -.4); postFx(t, { tone: [255, 240, 214], vig: .42 }); }

/* ---------- ESTROFA 2 · oyentes: Lola en antena; sus oyentes pasan de 1.204 a 4.204 ---------- */
function finOyentesAV(t, P) { const B = typeof CB !== 'undefined' ? CB.SEAT : { x: 20, z: 620, y: 46 }, u = sm(finSegAV(t, P.a + .8, P.b - 1.6)), n = Math.round(lerp(1204, 4204, u));
  camSet(typeof cuTP === 'function' ? finMezAV(cuTP('lola', B.x, B.z, .6, { y: B.y, d: 240 }), cuTP('lola', B.x, B.z, .78, { y: B.y, d: 240 }), sm(P.u)) : finEncAV([20, 620, 3, -90, 60, 380, -100])); fill('#2a2230');
  const f = { phones: true, happy: true, sing: Math.floor(t * 4) % 3 === 0, wide: u > .98 && t < P.b - .6 };
  if (typeof cabinaPlazaMO === 'function') cabinaPlazaMO(t, { onAir: true, listeners: n, desk: { music: true, spin: true, lines: () => false, noDeck: false }, items: put_ => { put_(B.z + 2, () => { if (typeof stool === 'function') stool(B.x, B.z + 4, 46); }); finVecAV(put_, t, 'lola', f, B.x, B.z, { y: B.y, shadow: false }); } });
  else fill('#3a2a40');
  /* el contador, grande, en la esquina: 4.204 */
  { const k = H / 1000, a = clamp((t - P.a - .6) / .4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(20,10,26,.72)'; ctx.fillRect(W - 300 * k, 40 * k, 260 * k, 92 * k); ctx.strokeStyle = 'rgb(240,120,170)'; ctx.lineWidth = 2 * k; ctx.strokeRect(W - 300 * k, 40 * k, 260 * k, 92 * k);
    ctx.fillStyle = 'rgb(255,214,230)'; ctx.font = `${16 * k}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText('RADIO MEDIALUNA 88.8 · OYENTES', W - 170 * k, 66 * k); ctx.fillStyle = 'rgb(255,250,252)'; ctx.font = `${50 * k}px "Bebas Neue", sans-serif`; ctx.fillText(n.toLocaleString('es-ES'), W - 170 * k, 118 * k); ctx.restore(); T0(); }
  finHazAV(t, .6, .05, .5); postFx(t, { tone: [255, 234, 222], vig: .45 }); }

/* ---------- HOLA · terraza / lina / manos / terraza2: Fermín y Lina en la terraza de Molienda, a la tarde ---------- */
const finTiemblaAV = t => t < AVFIN.manos ? Math.sin(t * 47) * 1.3 + Math.sin(t * 31) * .6 : 0;
function finTerrazaSitiosAV() { const Tz = typeof CVV !== 'undefined' && CVV.TERRAZA ? CVV.TERRAZA : { mesa: [-560, 520], sillas: [[-700, 500], [-640, 590], [-480, 600], [-420, 500]] }; const [mx, mz] = Tz.mesa, S = Tz.sillas;
  return { mx, mz, fx: S[1][0], fz: S[1][1], lx: S[2][0], lz: S[2][1] }; }
const finEncXAV = c => typeof cEncXCB === 'function' ? cEncXCB(...c) : finEncAV([c[0], c[1], c[2], c[3], c[4], c[6], c[7]]);
function finTerrazaAV(t, P, plano) { const Q = finTerrazaSitiosAV(), { mx, mz, fx, fz, lx, lz } = Q, cx = (fx + lx) / 2, mano = t >= AVFIN.manos;
  if (plano === 'lina') camSet(finMezAV(typeof cuTP === 'function' ? cuTP('linaI', lx, lz, .9, { y: 34, d: 300 }) : finEncAV([lx, lz, 6, -70, 70, lz - 300, -80]), typeof cuTP === 'function' ? cuTP('linaI', lx, lz, .98, { y: 34, d: 300 }) : finEncAV([lx, lz, 6.4, -70, 70, lz - 300, -80]), sm(P.u)));
  else if (plano === 'terraza2') camSet(finMezAV(finEncXAV([cx, mz, 4.4, -55, 110, cx - 20, mz - 300, -72]), finEncXAV([cx, mz, 5.2, -58, 100, cx - 14, mz - 300, -74]), sm(P.u)));
  else camSet(finMezAV(finEncXAV([cx, mz, 4.2, -55, 110, cx - 10, mz - 300, -70]), finEncXAV([cx, mz, 4.6, -55, 110, cx - 10, mz - 300, -70]), sm(P.u)));
  fill('#000');
  finPlazaAV(t, { hora: 18.2, puesto: false, items: put_ => { if (typeof terrazaCV === 'function') terrazaCV(put_, t, { tazas: 2 });
    put_(mz - 6, () => finVasoHolaAV(mx + 6, 72, mz - 6, 1));
    finVecAV(put_, t, 'fermin', { blush: true, happy: t >= AVFIN.hola + .2, wide: t >= AVFIN.hola2 && !mano, blink: mano ? finParpaAV(t, 2) : false }, fx + finTiemblaAV(t), fz + 4, { flip: false, y: 34, zs: fz - 2 });
    finVecAV(put_, t, 'linaI', { happy: t >= AVFIN.hola2 + .4, blush: t >= AVFIN.hola2 - .1, blink: finParpaAV(t, 9) }, lx, lz + 4, { flip: true, y: 34, zs: lz - 2 }); } });
  /* la luz de la tarde: baja y dorada, de lado */
  finHazAV(t, .9, .02, .55); finGlowAV(W * .02, H * .3, H * .9, '255,170,110', .16);
  postFx(t, { tone: [255, 222, 190], vig: .5 });
  POS.fermin = finCabAV('fermin', fx, 34, fz); POS.linaI = finCabAV('linaI', lx, 34, lz); }
/* EL INSERTO DE LAS MANOS (en píxel gordo, con sus sprites de verdad): a ras de la mesa de mármol, al sol de la tarde; Fermín a la izquierda y
   Lina a la derecha, cortados por el cuadro, mirándose; entre los dos, el vaso HOLA, LINA · OTRA VEZ. El bracito de Fermín, sobre la mesa,
   tiembla (y él entero); la mano de cartón de Lina cruza la mesa y se posa encima en AVFIN.manos: deja de temblar y le suben los colores */
function finManosAV(t, P) { const k = H / 1000, c = Math.max(2, Math.round(H / 34)), m = AVFIN.manos, llega = sm(finSegAV(t, m - 1.0, m)), posa = t >= m, ym = Math.round(H * .64);
  const tiem = posa ? 0 : Math.round(Math.sin(t * 38) * .7 + Math.sin(t * 23) * .4), em = sm(finSegAV(t, P.a, P.b)), dx = Math.round(em * c * 1.5);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  /* el fondo: la plaza de la tarde, desenfocada (bandas cálidas y círculos de luz) */
  { const g = ctx.createLinearGradient(0, 0, 0, ym); g.addColorStop(0, 'rgb(184,140,104)'); g.addColorStop(.6, 'rgb(222,176,128)'); g.addColorStop(1, 'rgb(196,146,108)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, ym);
    for (let i = 0; i < 16; i++) { const x = (hsh(i, 1) * 1.2 - .1) * W + dx * .3, y = hsh(i, 2) * ym * .9, r = (40 + hsh(i, 3) * 90) * k, col = i % 3 ? '255,226,170' : i % 2 ? '230,120,110' : '250,250,236', gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${col},.3)`); gr.addColorStop(.8, `rgba(${col},.16)`); gr.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gr; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
    /* la sombrilla roja y blanca, arriba, fuera de foco */ ctx.globalAlpha = .55; for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgb(236,226,214)' : 'rgb(190,60,56)'; ctx.beginPath(); ctx.moveTo(W * .5 + dx * .2, -H * .25); ctx.lineTo(W * (i / 8 * 1.6 - .3), H * .1); ctx.lineTo(W * ((i + 1) / 8 * 1.6 - .3), H * .1); ctx.fill(); } ctx.globalAlpha = 1; }
  /* los dos, detrás de la mesa (los sprites, a celdas gordas): Fermín a la izquierda mirando a la derecha; Lina a la derecha, mirando a la izquierda */
  const spr = (id, f, cx, flip) => { if (typeof elencoCanvas !== 'function' || typeof ELENCO === 'undefined' || !ELENCO[id]) return null; const cv = elencoCanvas(id, f), w = cv.width * c, h = cv.height * c, fx = (cv.foot ?? cv.width / 2) + .5;
    ctx.save(); ctx.translate(Math.round(cx), Math.round(ym + c * 5)); ctx.scale(flip ? -1 : 1, 1); ctx.drawImage(cv, -fx * c, -h, w, h); ctx.restore(); return { w, h }; };
  spr('fermin', { blush: posa, happy: posa, wide: !posa && t > AVFIN.hola2 - .2, blink: posa && finParpaAV(t, 2) }, W * .15 + tiem * c * .5 - dx, false);
  spr('linaI', { blush: true, happy: true, blink: finParpaAV(t, 9) }, W * .86 + dx, true);
  /* la mesa: el canto de mármol claro, a ras, con su brillo */
  { const g = ctx.createLinearGradient(0, ym, 0, H); g.addColorStop(0, 'rgb(246,236,222)'); g.addColorStop(.12, 'rgb(232,220,204)'); g.addColorStop(1, 'rgb(196,180,164)'); ctx.fillStyle = g; ctx.fillRect(0, ym, W, H - ym);
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(0, ym, W, Math.max(1, c * .25)); ctx.fillStyle = 'rgba(150,130,120,.16)'; for (let i = 0; i < 9; i++) ctx.fillRect(hsh(i, 8) * W, ym + (.1 + hsh(i, 7) * .8) * (H - ym), (60 + hsh(i, 9) * 200) * k, c * .25); }
  const PX = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  /* el vaso de papel, en medio: HOLA, LINA · otra vez */
  { const vx = W * .5 - 3.5 * c, vy = ym - 7.4 * c; PX(vx - c * .5, ym - c * .3, 8 * c, c * .6, 'rgba(110,80,60,.25)'); PX(vx, vy, 7 * c, 7.4 * c, 'rgb(40,30,34)'); PX(vx + c * .5, vy + c * .5, 6 * c, 6.9 * c, 'rgb(248,244,234)'); PX(vx + c * .5, vy + c * .5, 6 * c, c * .8, 'rgb(236,110,150)');
    ctx.fillStyle = 'rgb(200,60,100)'; ctx.font = `700 ${c * 1.25}px "Caveat", cursive`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HOLA, LINA', vx + 3.5 * c, vy + 3.3 * c); ctx.font = `${c * 1}px "Caveat", cursive`; ctx.fillText('otra vez', vx + 3.5 * c, vy + 5.2 * c); }
  /* el bracito de Fermín, encima de la mesa, desde su costado hasta casi el vaso (tiembla con él) */
  const fa0 = W * .15 + 9 * c - dx + tiem * c * .5, fa1 = W * .43, ay = ym + c * .6;
  PX(fa0, ay - c * 1.2, fa1 - fa0 + c, c * 2.6, 'rgb(40,24,14)'); PX(fa0, ay - c * .7, fa1 - fa0, c * 1.4, 'rgb(250,218,128)'); PX(fa0, ay + c * .3, fa1 - fa0, c * .5, 'rgb(226,182,86)'); PX(fa1 - c * .6, ay - c * .9, c * 1.2, c * 1.9, 'rgb(250,218,128)');
  PX(fa0, ay + c * 1.4, fa1 - fa0 + c, c * .5, 'rgba(110,80,60,.24)');
  /* la mano de Lina: cruza la mesa y se posa encima */
  { const la0 = W * .86 - 7 * c + dx, dest = fa1 - c * 1.6, hx = lerp(la0 - c * 2, dest, llega), hy = ay - c * .2 - (posa ? 0 : Math.sin(llega * PI) * c * 1.4);
    if (llega > 0 || posa) { PX(hx, hy - c * 1.3, la0 - hx + c, c * 2.6, 'rgb(40,30,34)'); PX(hx, hy - c * .8, la0 - hx, c * 1.5, 'rgb(218,178,124)'); PX(hx, hy + c * .3, la0 - hx, c * .4, 'rgb(184,140,90)'); PX(hx - c * .6, hy - c * 1.1, c * 2, c * 2.1, 'rgb(218,178,124)');
      PX(hx + c * 3, hy - c * 1.3, c * 1.6, c * 2.6, 'rgb(246,120,170)'); PX(hx + c * 3.5, hy - c * 1.3, c * .5, c * 2.6, 'rgb(200,80,130)'); PX(hx, hy + c * 1.4, la0 - hx, c * .5, 'rgba(110,80,60,.2)'); } }
  ctx.restore(); T0();
  /* la luz de la tarde (de la izquierda) y, al posarse, un brillo muy suave donde se tocan */
  finGlowAV(W * .02, H * .25, H * .9, '255,180,120', .2); if (posa) finGlowAV(fa1, ay, H * .25, '255,226,190', .32 * Math.exp(-(t - m) * 1.2));
  postFx(t, { tone: [255, 226, 196], vig: .5 });
  POS.fermin = H * .95; POS.linaI = H * .95; }

/* ---------- PUENTE · rejilla / charco / vuela: Rejilla, vacía, al sol y sin lluvia; un avión de papel en un charco ---------- */
function finSolAV(t, a = 1, x = .85) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = clamp(.95 * a); const g = ctx.createLinearGradient(W, 0, 0, H); g.addColorStop(0, 'rgb(255,226,160)'); g.addColorStop(1, 'rgb(150,170,210)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
  finGlowAV(W * x, -H * .05, H * .9, '255,236,190', .45 * a); finVeloAV('255,214,160', .08 * a, 'screen'); finHazAV(t, 1.1 * a, x - .25, -.42); }
const finRJAV = (t, o) => { if (typeof drawRJ === 'function') drawRJ(t, { night: 0, power: 0, wet: o.wet ?? .35, rain: 0, cars: false, walkers: false, bill2: 'no', items: o.items }); else fill('#a8acb4'); };
function finRejillaAV(t, P) { const M = typeof CIE_RJ_AV !== 'undefined' ? CIE_RJ_AV.MQ : [-600, 600];
  finCamAV(P, [700, 900, 1.05, -230, 40, -100, -170], [-460, 900, 1.15, -236, 40, -60, -174], false); fill('#000');
  finRJAV(t, { wet: .4, items: put_ => { let R = null; put_(M[1] + 30, () => { if (typeof bocinaMarquesinaAV === 'function') R = bocinaMarquesinaAV(t, M[0], 0, M[1], { luz: 0, marca: false, k: 1 }); });
    put_(M[1] - 40, () => { finPalomaAV(t, M[0] + 60, 248, M[1] - 40, 1); }); for (let i = 0; i < 3; i++) put_(700 + i * 20, () => finPalomaAV(t, 300 + i * 70 + Math.sin(t * .4 + i) * 20, 0, 700 + i * 20, i)); } });
  finSolAV(t, 1); postFx(t, { tone: [255, 246, 228], vig: .42 }); }
/* el charco con el cielo azul y una nube; el avión de papel flota (o, con o.vuela 0…1, se despega y se va) */
const FIN_CHARCO_AV = [-190, 660, 125, 32];
function finCharcoAV(t, o = {}) { const [x, z, rx, rz] = FIN_CHARCO_AV, vu = clamp(o.vuela ?? 0);
  if (typeof charcoPx === 'function') charcoPx(t, FIN_CHARCO_AV, { sky: [[96, 150, 224], [206, 224, 246]], glint: .55, wet: .4, rip: o.rip || [],
    mirror: () => { for (let i = 0; i < 4; i++) { const cx = x - rx + ((hsh(i, 2) * 2 * rx + t * 6) % (2 * rx + 80)) - 40, cz = z + (hsh(i, 3) - .5) * rz * 1.2, p = PJ(cx, -.6, cz), s = PS(z); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], (24 + hsh(i, 4) * 20) * s, (3 + hsh(i, 5) * 3) * s, 0, 0, TAU); ctx.fill(); } } });
  /* el avión: flota y cabecea; al despegar, sacude las gotas y sube */
  const A = [x + 10, 1.2 + Math.sin(t * 1.6) * .6, z], B = [x + 900, 520, z + 300];
  let q = A.concat([Math.sin(t * 1.1) * .06]); if (vu > 0 && typeof avionVuelo === 'function') q = avionVuelo(vu, A, B); else if (vu > 0) q = [lerp(A[0], B[0], vu), lerp(A[1], B[1], vu), lerp(A[2], B[2], vu), -.3];
  if (typeof avionPapel === 'function') avionPapel(q[0], q[1], q[2], q[3], [246, 244, 236], 1.7 + vu * .4);
  if (vu > 0 && vu < .3) { for (let i = 0; i < 8; i++) { const p = PJ(q[0] + (hsh(i, 1) - .5) * 30, -(q[1] - vu * 60 * hsh(i, 2)), q[2]), s = PS(q[2]); ctx.fillStyle = `rgba(200,226,250,${1 - vu / .3})`; ctx.fillRect(p[0], p[1], 1.6 * s, 2.4 * s); } } }
function finCharcoPlanoAV(t, P) { finCamAV(P, [-180, 660, 3.9, -6, 40, 420, -160], [-186, 660, 4.5, -6, 40, 430, -156]); fill('#000');
  const rip = finNegrasAV(P.a, P.b).filter((v, i) => i % 4 === 2);
  finRJAV(t, { wet: .2, items: put_ => { put_(FIN_CHARCO_AV[1], () => finCharcoAV(t, { rip })); put_(700, () => finPalomaAV(t, -40 + Math.sin(t * .3) * 30, 0, 700, 3)); } });
  finSolAV(t, .8, .7); postFx(t, { tone: [255, 246, 230], vig: .44 }); }
function finVuelaAV(t, P) { const vu = sm(finSegAV(t, P.a + .9, P.b - .2)); camSet(finMezAV(finEncAV([-186, 660, 4.5, -6, 40, 430, -156]), finEncAV([200, 900, 1.1, -220, 30, -100, -170]), sm(finSegAV(t, P.a + 1.0, P.b))));
  fill('#000'); finRJAV(t, { wet: .2, items: put_ => { put_(FIN_CHARCO_AV[1], () => finCharcoAV(t, { vuela: vu, rip: [P.a + .9] })); } });
  finSolAV(t, .9 + .4 * vu, .78); postFx(t, { tone: [255, 246, 230], vig: .42 }); }

/* ---------- PUENTE (final) · pertiga, y ESTRIBILLO 2 · farola: Anselmo sube el farol de Piloto con la pértiga; en el golpe, la farola prende ---------- */
const FIN_GENTE_AV = [['teo', {}, -860, 1240], ['rosa', {}, -770, 1262], ['ramiro', { spy: true, feet: true }, -690, 1236], ['pipa', {}, -930, 1290], ['linaI', {}, -560, 1262], ['fermin', { blush: true }, -500, 1290]];
function finPilotoSubeAV(t) { const g = finGolpeAV(), L = finPlanosAV(), i = L.findIndex(p => p[1] === 'pertiga'), a = i >= 0 ? L[i][0] : g - 4.8; return { a, g, sube: sm(finSegAV(t, a + .5, g - .6)), chispa: g - .32 }; }
/* la pértiga de Anselmo (de su mano a la punta) con el farol de Piloto colgando */
function finPertigaAV(put_, t, T) { const [fx, fz] = FIN_AV.FAROLA, ax = fx - 90, az = fz + 50, top = [fx - 30, lerp(140, 344, T.sube), fz - 8];
  finVecAV(put_, t, 'anselmo', { happy: t > T.g, wide: t > T.chispa && t < T.g + .6 }, ax, az, { flip: false });
  put_(fz + 1, () => { const a = PJ(ax + 16, -42, az - 4), b = PJ(top[0], -(top[1] + 18), top[2]), s = PS(fz); ctx.strokeStyle = 'rgb(96,70,44)'; ctx.lineWidth = Math.max(1 / U, 2.4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = 'rgb(60,56,52)'; ctx.lineWidth = Math.max(.8 / U, 1.2 * s); ctx.beginPath(); ctx.arc(b[0], b[1] + 2 * s, 3 * s, 0, PI); ctx.stroke();
    if (typeof pilotoFarolAV === 'function') pilotoFarolAV(t, top[0], top[1], top[2], { cuelga: true, k: .9, happy: true });
    else if (typeof farolCV === 'function') farolCV(top[0], top[1], top[2], { k: .9, cuelga: true, llama: 1, ojos: true, luz: .8 });
    /* la chispa: de Piloto al farol de la farola, un arco azul */
    if (t >= T.chispa && t < T.g + .05) { const u = finSegAV(t, T.chispa, T.g), p0 = [top[0], top[1] + 4], p1 = [fx, 380], px = lerp(p0[0], p1[0], u), py = lerp(p0[1], p1[1], u) + Math.sin(u * PI) * 16, q = PJ(px, -py, fz - 2);
      for (let i = 0; i < 6; i++) { const v = Math.max(0, u - i * .06), r = PJ(lerp(p0[0], p1[0], v), -(lerp(p0[1], p1[1], v) + Math.sin(v * PI) * 16), fz - 2); ctx.fillStyle = `rgba(130,180,255,${.6 * (1 - i / 6)})`; ctx.beginPath(); ctx.arc(r[0], r[1], (2.6 - i * .3) * s, 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgba(230,244,255,.95)'; ctx.beginPath(); ctx.arc(q[0], q[1], 2.2 * s, 0, TAU); ctx.fill(); if (typeof LGT === 'function') LGT(q[0], q[1], 60 * s, '130,180,255', .8); } }); }
/* la luz de la farola de Piloto en t (prende en el golpe con un parpadeo) */
const finLuzPilotoAV = t => { const g = finGolpeAV(); if (t < g) return 0; const e = t - g; return e < .3 ? [1, .4, 1, .7, 1, 1][Math.min(5, Math.floor(e / .05))] : 1; };
function finPertigaPlanoAV(t, P) { const T = finPilotoSubeAV(t), [fx, fz] = FIN_AV.FAROLA;
  const sube = sm(finSegAV(t, P.a + .3, T.g - .4)); camSet(finEncAV([lerp(-900, -985, sube), 1180, lerp(2.7, 3.2, sube), -lerp(70, 340, sube), 0, 860, -lerp(90, 300, sube)])); fill('#000');
  finCalleAV(t, { night: .62, farolas: () => 0, litP: .14, piloto: { k: finLuzPilotoAV(t), chispa: finGolpeAV() }, items: put_ => {
    finPertigaAV(put_, t, T);
    for (const [id, f, x, z] of FIN_GENTE_AV) finVecAV(put_, t, id, { ...f, wide: t > T.chispa - .5, happy: t > T.g, blink: false }, x, z, { flip: true });
    finCopiaAV(put_, t, -630, 1300, { flip: true, kp: .9 });
    if (typeof becariosDN === 'function') becariosDN(put_, t, { filas: [{ x0: -1400, x1: -300, z: 1400, n: 14, capas: 2, dcapa: [30, 0, 40], jit: 20 }], estado: t > T.g ? 'alegres+vida' : 'miran', mira: [fx, 1110], semilla: 31, lote: true }); } });
  finVeloAV('20,30,70', .08, 'multiply'); postFx(t, { tone: [206, 212, 246], vig: .56 }); }
function finFarolaPlanoAV(t, P) { const [fx, fz] = FIN_AV.FAROLA, g = finGolpeAV(), e = t - g, T = finPilotoSubeAV(t);
  camSet(finMezAV(finEncAV([fx, fz, 7.2, -382, 0, fz - 300, -330]), finEncAV([fx, fz, 4.6, -360, 30, fz - 360, -300]), sm(finSegAV(t, P.a + .8, P.b))));
  fill('#000');
  finCalleAV(t, { night: .66, farolas: () => 0, litP: .14, piloto: { k: finLuzPilotoAV(t), chispa: g }, items: put_ => finPertigaAV(put_, t, { ...T, sube: 1 }) });
  /* EL FOGONAZO: la farola prende y el cuadro se llena de luz un instante */
  const c = finPxAV(fx, 382, fz); if (c && e >= 0) { const f = Math.exp(-e * 2.6); finGlowAV(c[0], c[1], H * (.45 + .4 * f), '255,214,150', .12 + .6 * f); } finCorazonAV(t, fx, 380, fz, finLuzPilotoAV(t));
  if (e >= 0 && e < .6) fadeTo('#fff6e4', .55 * (1 - e / .6));
  postFx(t, { tone: [214, 214, 246], vig: .58 }); }

/* ---------- ESTRIBILLO 2 · calle / caras / anochece: la calle se enciende, farola a farola, a compás; la luz llega a la plaza ---------- */
/* el orden de la cascada: después de la de Piloto, las otras tres farolas, los rótulos y las ventanas (una negra cada cosa) */
let FIN_CASC_AV = null;
const finCalleXAV = u => u < .46 ? lerp(860, 1060, u / .46) : u < .58 ? lerp(1060, 2280, sm((u - .46) / .12)) : lerp(2280, 2460, (u - .58) / .42);
function finCascadaAV() { if (FIN_CASC_AV) return FIN_CASC_AV; const g = finGolpeAV(), L = finPlanosAV(), i = L.findIndex(p => p[1] === 'calle'), a = i >= 0 ? L[i][0] : g + 4.8, b = i >= 0 && L[i + 1] ? L[i + 1][0] : a + 7.5, N = finNegrasAV(a, b + 6);
  /* cuándo pasa la cámara por x (menos lo que se adelanta), llevado a la negra más cercana */
  const llega = (x, ant) => { let u = 1; for (let k = 0; k <= 60; k++) if (finCalleXAV(k / 60) >= x - ant) { u = k / 60; break; } const t0 = a + u * (b - a); return N.length ? N.reduce((m, v) => Math.abs(v - t0) < Math.abs(m - t0) ? v : m, N[0]) : t0; };
  const C = finCompasesAV().filter(c => c >= a - .01 && c < b - .3), q = (b - a) / Math.max(1, C.length) / 4;
  return FIN_CASC_AV = { farolas: { 1000: finR2AV(a + q * .6), '-2400': a + .3, 2400: finR2AV((C[1] ?? a + (b - a) / 2) + q * .6) }, rotulos: finBajosAV().map(x => llega(x, 380)), ventanas: N, a, b, g }; }
const finFarolaKAV = (t, x) => { const C = finCascadaAV(), t0 = C.farolas[x] ?? C.farolas[String(x)]; if (t0 == null || t < t0) return 0; const e = t - t0; return e < .25 ? [1, .3, 1, .6, 1][Math.min(4, Math.floor(e / .05))] : 1; };
const finVentanasAV = t => { const C = finCascadaAV(); return .14 + .46 * C.ventanas.filter(v => v <= t).length / Math.max(1, C.ventanas.length); };
const finRotuloKAV = (t, i) => { const C = finCascadaAV(); return C.rotulos[i] != null && t >= C.rotulos[i] ? 1 : 0; };
/* los que esperan debajo de cada farola: [farola, id, cara, x, z] */
const FIN_DEBAJO_AV = [[1000, 'blas', { nombre: true }, 930, 1200], [1000, 'b48', { lazo: true, sinCorbata: true }, 1010, 1214], [1000, 'becario', {}, 1080, 1236], [1000, 'becario', { tie: 1 }, 870, 1240],
  [2400, 'tito', {}, 2320, 1210], [2400, 'hortensia', {}, 2400, 1232], [2400, 'pipa', {}, 2470, 1206], [2400, 'clemencia', {}, 2550, 1236]];
function finCalleLuzAV(t, P) { const xc = finCalleXAV(P.u);
  camSet(finEncAV([xc, 1230, 1.7, -205, 10, 1230 - 430, -150])); fill('#000');
  finCalleAV(t, { night: .74, farolas: x => finFarolaKAV(t, x), litP: finVentanasAV(t), rotulos: i => finRotuloKAV(t, i), piloto: { k: 1 }, items: put_ => {
    if (typeof becariosDN === 'function') becariosDN(put_, t, { filas: [{ x0: 200, x1: 3000, z: 1370, n: 30, capas: 2, dcapa: [34, 0, 50], jit: 26 }], estado: t > finCascadaAV().farolas[1000] ? 'alegres+vida' : 'miran', mira: [xc, 1110], semilla: 41, lote: true });
    for (const [fx, id, f, x, z] of FIN_DEBAJO_AV) { const t0 = finCascadaAV().farolas[fx], e = t - t0, luz = e >= 0; finVecAV(put_, t, id, { ...f, happy: luz, wide: luz && e < .8 }, x, z, { flip: x > fx, y: luz && e < .6 ? Math.sin(e / .6 * PI) * 8 : 0 }); } } });
  /* la luz de cada farola, de verdad, sobre los de debajo (encima del velo de la noche) */
  for (const fx of [1000, 2400]) { const k = finFarolaKAV(t, fx); if (k <= .01) continue; const g = finPxAV(fx, 70, 1215), l = finPxAV(fx, 400, 1110), s = PS(1215) * U; if (g) { finGlowAV(g[0], g[1], 260 * s, '255,200,140', .34 * k); finGlowAV(g[0], g[1] + 40 * s, 170 * s, '255,214,160', .22 * k); } if (l) finGlowAV(l[0], l[1], 120 * s, '255,214,160', .4 * k); }
  finCorazonAV(t, FIN_AV.FAROLA[0], 380, FIN_AV.FAROLA[1], 1); postFx(t, { tone: [222, 214, 240], vig: .5 }); }
function finCarasAV(t, P) { const [fx, fz] = FIN_AV.FAROLA, x = lerp(-1000, -560, sm(P.u)), luz = finPxAV(fx, 382, fz);
  camSet(finEncAV([x, 1262, 4.6, -50, 20, 1262 - 300, -60])); fill('#000');
  finCalleAV(t, { night: .8, farolas: x2 => finFarolaKAV(t, x2), litP: finVentanasAV(t), rotulos: 1, piloto: { k: 1 }, items: put_ => {
    for (const [id, f, x2, z] of FIN_GENTE_AV) finVecAV(put_, t, id, { ...f, happy: id !== 'ramiro', blush: id === 'rosa' || id === 'linaI' || id === 'fermin', blink: finParpaAV(t, x2 * .01) }, x2, z, { flip: true });
    /* Teo, con el farol de Piloto en la mano */ put_(1238, () => { if (typeof pilotoFarolAV === 'function') pilotoFarolAV(t, -838, 44, 1238, { happy: true }); });
    finCopiaAV(put_, t, -630, 1300, { flip: true, kp: .9 }); } });
  /* la luz cálida de la farola, de arriba a la izquierda, en las caras */
  if (luz) finGlowAV(luz[0], luz[1], H * 1.1, '255,200,140', .22); finVeloAV('255,200,150', .06, 'screen'); postFx(t, { tone: [226, 216, 240], vig: .52 }); }
function finAnocheceAV(t, P) { const [tx, tz] = [2296, 2150], N = finNegrasAV(P.a + 1.2, P.b), letras = Array.from({ length: 7 }, (_, i) => N[i] ?? P.a + 1.2 + i * .3);
  camSet(finMezAV(finEncXAV([2330, 2234, 2.0, -160, 30, 2330, 1540, -140]), finEncXAV([2330, 2234, 2.3, -150, 30, 2330, 1580, -140]), sm(P.u))); fill('#000');
  finPlazaAV(t, { hora: 20.4, local: { estado: 'neon', neon: letras, zumba: 1 }, items: put_ => { if (typeof tequilaMQ === 'function') tequilaMQ(put_, t, { happy: t > letras[6] }, tx, tz, { flip: true, delantal: true }); else finVecAV(put_, t, 'tequila', { happy: true }, tx, tz, { flip: true }); } });
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(20.4) : { tone: [236, 226, 246], vig: .5 }); }

/* ---------- SOLO · siete / desayuno / vecinos: la gente gris de Rejilla baja del siete en Almagre… a desayunar temprano ---------- */
function finBusXAV(t, a) { const u = finSegAV(t, a, a + 2.6); return FIN_AV.BUS[0] + 2400 * (1 - sm(u)) * (1 - sm(u)); }
function finSieteAV(t, P) { const a = P.a, bx = finBusXAV(t, a), door = sm(finSegAV(t, a + 2.7, a + 3.2)), Q = finTerrazaSitiosAV(), dx = FIN_AV.BUS[0] - 550 + 86;
  finCamAV(P, [1150, 760, 1.0, -150, 40, -120, -150], [1020, 760, 1.12, -144, 40, -80, -146]); fill('#000');
  finPlazaAV(t, { hora: 10, reloj: 8.2, luz: FIN_LUZ_AV.manana, bus: { x: bx, dir: -1, door, v: t < a + 2.6 ? 600 : 0, inside: .3 }, items: put_ => {
    if (typeof terrazaCV === 'function') terrazaCV(put_, t, { tazas: 4 });
    finVecAV(put_, t, 'valeria', { happy: true, blink: finParpaAV(t, 4) }, Q.mx + 160, Q.mz + 40, { flip: false });
    if (typeof becariosDN === 'function' && t > a + 3) becariosDN(put_, t, { camino: { pts: [[dx, 690], [dx - 250, 640], [Q.mx + 380, 580], [Q.mx + 220, 560]], n: 16, paso: 58, vel: 120, t0: a + 3.2, d0: 0, fin: 'cola' }, estado: b => b.anda ? 'andan+sorpresa' : 'miran+vida', mira: [Q.mx], semilla: 51, lote: false }); } });
  finHazAV(t, .8, .1, .5); postFx(t, { tone: FIN_LUZ_AV.manana.tono, vig: .44 }); }
function finDesayunoAV(t, P) { const Q = finTerrazaSitiosAV(), { mx, mz } = Q, sorbos = finNegrasAV(P.a + 1, P.b).filter((v, i) => i % 3 === 0);
  finCamAV(P, [mx + 60, mz + 40, 2.5, -60, 90, mz - 400, -100], [mx + 40, mz + 40, 2.8, -58, 90, mz - 380, -98]); fill('#000');
  finPlazaAV(t, { hora: 10, reloj: 8.4, luz: FIN_LUZ_AV.manana, items: put_ => { if (typeof terrazaCV === 'function') terrazaCV(put_, t, { tazas: 4 });
    if (typeof becariosDN === 'function') becariosDN(put_, t, { sitios: [[Q.fx, 34, Q.fz + 4], [Q.lx, 34, Q.lz + 4], [mx - 150, 34, mz - 16], [mx + 140, 34, mz - 20], [mx - 260, 0, mz + 120], [mx + 270, 0, mz + 110], [mx + 30, 0, mz + 190]],
      estado: (i, b, tt) => tt > (sorbos[i] ?? 1e9) ? 'alegres+vida' : 'miran', mira: [mx], semilla: 61, lote: false });
    finVecAV(put_, t, 'valeria', { happy: true }, mx + 200 - 60 * sm(P.u), mz + 30, { flip: true });
    /* las tazas humeando */ put_(mz - 5, () => { for (let i = 0; i < 3; i++) { const p = PJ(mx - 20 + i * 22, -(74 + ((t * 16 + i * 7) % 22)), mz - 5), s = PS(mz); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(p[0], p[1], 1.4 * s, 4 * s); } }); } });
  finHazAV(t, .8, .1, .5); postFx(t, { tone: FIN_LUZ_AV.manana.tono, vig: .44 }); }
/* EL ÁRBOL NUEVO de la plaza (lo plantó Hortensia en el hueco del quemado): joven, con su tutor y hojas nuevas */
function finArbolAV(t, x, z) { if (z - CAM.z < 15) return; const s = PS(z); if (typeof cil3 === 'function') { cil3([x, 0, z], [x, -150, z], 4, [110, 80, 56], { shine: .3 }); cil3([x + 10, 0, z], [x + 10, -130, z], 1.6, [170, 140, 100]); }
  const c = PJ(x, -175, z); for (let i = 0; i < 26; i++) { const an = hsh(i, 1) * TAU, r = (12 + hsh(i, 2) * 40) * s, p = [c[0] + Math.cos(an) * r * 1.2, c[1] + Math.sin(an) * r * .8 + Math.sin(t * 1.4 + i) * s]; ctx.fillStyle = cssc(mixc([70, 140, 60], [150, 200, 90], hsh(i, 3))); ctx.beginPath(); ctx.ellipse(p[0], p[1], 9 * s, 6 * s, an, 0, TAU); ctx.fill(); } }
function finVecinosAV(t, P) { const xc = lerp(-1200, 1150, P.u), [bx, bz] = FIN_AV.POSTE, [cx, cz] = FIN_AV.CONDE, [sx, sz, sy] = FIN_AV.SEV, [kx, kz] = FIN_AV.CARRITO, [ax, az] = FIN_AV.ARBOL, N = finNegrasAV(P.a, P.b);
  camSet(finEncAV([xc, 820, 1.75, -80, 50, 300, -112])); fill('#000');
  finPlazaAV(t, { hora: 10.5, reloj: 9, luz: FIN_LUZ_AV.manana, items: put_ => {
    /* Beige vende helados a un gris; el sello en cada negra */ if (typeof cartDraw === 'function' && typeof NX !== 'undefined' && NX.cart) put_(kz, () => cartDraw(t, kx, kz)); finVecAV(put_, t, 'beige', { happy: true, ...(N.some(v => t >= v && t < v + .15) ? { stamp: true } : {}) }, kx - 30, kz - 70, { flip: false });
    finVecAV(put_, t, 'tempano', { happy: true }, kx - 210, kz - 20, { flip: false });
    finVecAV(put_, t, 'severino', { happy: true, blink: finParpaAV(t, 5) }, sx, sz, { y: sy });
    finVecAV(put_, t, 'conde', { happy: true, lever: Math.floor(t * 1.5) % 3 === 0 }, cx, cz, { flip: true }); if (typeof cartelCondeCB === 'function') put_(cz + 40, () => cartelCondeCB(cx + 70, 150, cz + 40, 1, {}));
    if (typeof baronLanzaAV === 'function') baronLanzaAV(put_, t, bx, bz, { t0: P.a, fuerza: .25 + .1 * Math.sin(t * 3), hacia: [bx + 40, 50, bz + 20], f: { happy: true, blow: true } });
    put_(az, () => finArbolAV(t, ax, az)); finVecAV(put_, t, 'hortensia', { happy: true }, ax + 90, az - 40, { flip: true }); finVecAV(put_, t, 'pipa', { happy: true, wide: false }, ax - 70, az - 30, { flip: false });
    finVecAV(put_, t, 'tarifa', { happy: true }, -760, 700, { flip: false }); finVecAV(put_, t, 'tito', { happy: true }, -980, 640, { flip: false }); finVecAV(put_, t, 'teo', { happy: true }, 300, 600, { flip: false }); finVecAV(put_, t, 'valeria', { love: true }, 370, 610, { flip: true });
    finVecAV(put_, t, 'paz', { happy: true, knit: true, ph: Math.floor(t * 6) % 4 }, 1200, 700, { flip: true }); finVecAV(put_, t, 'lola', { phones: true, sing: Math.floor(t * 3) % 2 === 0 }, -500, 620, { flip: false }); finVecAV(put_, t, 'clemencia', { happy: true }, 900, 760, { flip: true }); finVecAV(put_, t, 'prospero', { happy: true, sash: true }, 990, 790, { flip: true });
    if (typeof becariosDN === 'function') becariosDN(put_, t, { sitios: [[kx + 60, kz - 70], [-700 + 80, 690], [cx - 60, cz - 30], [bx + 40, bz + 30], [ax - 140, az - 20], [820, 730], [-300, 650], [140, 660]], estado: 'alegres+vida', mira: [0, 900], semilla: 71, lote: false }); } });
  finHazAV(t, .7, .15, .5); postFx(t, { tone: FIN_LUZ_AV.manana.tono, vig: .44 }); }

/* ---------- CLÍMAX · noche / villanos / baile / aviones: la plaza de noche con todos, bajo las guirnaldas ---------- */
/* las guirnaldas de bombillas, colgadas de lado a lado de la plaza (catenarias), cada bombilla con su luz */
const FIN_GUIR_AV = [[-1700, 1350, 1700, 1350, 430], [-1500, 900, 1500, 900, 400], [-1300, 520, 1300, 520, 380], [-1600, 1200, 0, 450, 420], [0, 450, 1600, 1200, 420]];
function finGuirnaldasAV(put_, t, k = 1, o = {}) { const cols = ['255,214,140', '255,150,120', '150,210,255', '255,236,170', '180,255,170'];
  if (o.bokeh) return finBokehAV(put_, t, k, cols);
  FIN_GUIR_AV.forEach(([x0, z0, x1, z1, h], j) => put_(Math.max(z0, z1) + 5, () => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 70), pts = [];
    for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u), z = lerp(z0, z1, u), y = h - 60 * 4 * u * (1 - u); if (z - CAM.z < 20) continue; pts.push([PJ(x, -y, z), PS(z), i]); }
    if (pts.length < 2) return; ctx.strokeStyle = 'rgba(30,26,30,.8)'; ctx.lineWidth = Math.max(.5 / U, .9 * pts[0][1]); ctx.beginPath(); pts.forEach(([p], i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    for (const [p, s, i] of pts) { const c = cols[(i + j) % cols.length], tw = .85 + .15 * Math.sin(t * 2 + i * 1.7 + j); ctx.fillStyle = `rgba(${c},${k})`; ctx.beginPath(); ctx.arc(p[0], p[1] + 3 * s, 2.6 * s, 0, TAU); ctx.fill(); if (i % 3 === 0 && typeof LGT === 'function') LGT(p[0], p[1] + 3 * s, Math.min(60 * s, 56 / U), c, .6 * k * tw); } })); }
/* las guirnaldas fuera de foco (para los planos medios): cada bombilla, un círculo blando y grande; sin cable */
function finBokehAV(put_, t, k, cols) { FIN_GUIR_AV.forEach(([x0, z0, x1, z1, h], j) => put_(Math.max(z0, z1) + 5, () => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 70);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u), z = lerp(z0, z1, u), y = h - 240 * u * (1 - u); if (z - CAM.z < 60) continue; const p = PJ(x, -y, z), s = PS(z), r = Math.max(2.2 / U, 9 * s);
      if (p[0] < -SW / 2 - r || p[0] > SW / 2 + r || p[1] < -520 - r || p[1] > 520 + r) continue; const c = cols[(i + j) % cols.length], tw = .8 + .2 * Math.sin(t * 2 + i * 1.7 + j), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
      g.addColorStop(0, `rgba(${c},${.55 * k * tw})`); g.addColorStop(.7, `rgba(${c},${.32 * k * tw})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); }
    ctx.restore(); })); }
/* todos, en su sitio (la noche): [id, cara, x, z, opciones] */
const FIN_TODOS_AV = [['rosa', {}, 40, 600, { flip: true }], ['ramiro', { spy: true, feet: true }, -40, 600, {}], ['linaI', { blush: true }, -300, 640, { flip: false }], ['fermin', { blush: true }, -240, 646, { flip: true }],
  ['teo', {}, 260, 660, { flip: true }], ['valeria', { love: true }, 330, 672, { flip: true }], ['pipa', {}, 560, 700, {}], ['clemencia', {}, 640, 720, { flip: true }], ['prospero', { sash: true }, 760, 740, { flip: true }],
  ['beige', { party: true }, -900, 860, {}], ['tarifa', {}, -760, 880, {}], ['duplex', {}, -610, 870, {}], ['botones', { lit: 'all' }, -470, 880, {}], ['caudal', {}, -330, 890, {}], ['tempano', {}, -1060, 870, {}],
  ['capitan', {}, -1220, 900, { k: 1.2 }], ['clavija', {}, -1380, 900, {}], ['paz', {}, -1190, 930, {}], ['rey', {}, -1160, 930, { y: 62 }], ['lola', { phones: true }, -1460, 940, {}], ['tito', {}, 1000, 760, { flip: true }],
  ['hortensia', {}, 1110, 820, { flip: true }], ['hermanaAV', {}, 880, 640, { flip: true }], ['patitoKF', { chick: true }, 840, 620, {}], ['patitoKF', { chick: true }, 812, 628, {}], ['patitoKF', { chick: true }, 786, 616, {}],
  ['blas', { nombre: true }, 1250, 640, { flip: true }], ['b48', { lazo: true, sinCorbata: true }, 1320, 650, { flip: true }], ['titular', {}, 1480, 700, { flip: true }], ['portada', {}, 1560, 710, { flip: true }], ['cicero', {}, 1650, 740, { flip: true }],
  ['severino', {}, -130, 780, { y: 50 }], ['tetera', {}, 470, 860, {}], ['anselmo', {}, -560, 700, {}]];
function finTodosAV(put_, t, o = {}) { const vals = o.vals ?? true;
  FIN_TODOS_AV.forEach(([id, f, x, z, oo], i) => { let xx = x, yy = oo.y ?? 0, ff = { happy: id !== 'ramiro', blink: finParpaAV(t, i * 1.3), ...f };
    /* el vals de Ramiro y Rosa: se mecen a compás (tres por compás) */
    if (vals && (id === 'rosa' || id === 'ramiro')) { const fase = t * PI * 2 / (FIN_AV.COMPAS * .75); xx += Math.sin(fase) * 10; yy += Math.abs(Math.sin(fase)) * 3; }
    else if (!/capitan|caudal|botones|tarifa|clavija|rey|severino|tempano/.test(id)) yy += Math.abs(Math.sin(t * 4.2 + i * .9)) * 3;
    finVecAV(put_, t, id, ff, xx, z, { ...oo, y: yy }); });
  finCopiaAV(put_, t, -380, 650, { flip: false, kp: .9 });
  put_(656, () => { if (typeof pilotoFarolAV === 'function') pilotoFarolAV(t, 238, 46, 656, { happy: true }); });
  if (typeof baronLanzaAV === 'function') baronLanzaAV(put_, t, FIN_AV.POSTE[0], FIN_AV.POSTE[1], { t0: 1e9, f: { happy: true } });
  if (typeof becariosDN === 'function' && o.becarios !== false) becariosDN(put_, t, { filas: [{ x0: -1700, x1: 1700, z: 1250, n: 40, capas: 3, dcapa: [30, 0, 60], jit: 30 }], estado: o.lanzan ? 'lanzan+vida' : 'alegres+vida', mira: [0, 700], semilla: 81, lote: true, ...(o.aviones ? { aviones: o.aviones } : {}) }); }
function finNocheAV(t, P, plano) { const items = (put_, tt) => { finGuirnaldasAV(put_, t, 1); finTodosAV(put_, t, plano === 'aviones' ? { lanzan: true, aviones: { t0: P.a + .6, n: 240, lanza: 3, semilla: 5 } } : {});
    if (plano === 'aviones' && typeof avionesDN === 'function') avionesDN(t, P.a + .6, { put_, becarios: { filas: [{ x0: -1700, x1: 1700, z: 1250, n: 40, capas: 3, dcapa: [30, 0, 60], jit: 30 }], semilla: 81 }, n: 240, hacia: [0, 520, 800], radio: 620, lanza: 3, vuelo: 2.4, fin: 'vuelan', rosa: .18, semilla: 5, k: 1.8 }); };
  if (plano === 'villanos') camSet(finEncAV([lerp(-1300, -300, sm(P.u)), 890, 2.5, -86, 30, 730, -110]));
  else if (plano === 'baile') finCamAV(P, [0, 600, 5.2, -40, 30, 300, -56], [0, 600, 5.9, -40, 30, 316, -54]);
  else if (plano === 'aviones') finCamAV(P, [0, 900, 1.0, -330, 60, -160, -80], [0, 900, .9, -380, 60, -240, -70]);
  else finCamAV(P, [0, 940, .78, -260, 40, -560, -360], [0, 820, 1.5, -90, 50, 140, -120]);
  fill('#000'); finPlazaAV(t, { hora: 21, items: (put_, tt) => { items(put_, tt); } });
  finDoradoAV(t, 1); }

/* ---------- CLÍMAX (repaso): la plaza de noche, dorada, y los planos medios de los nuestros ---------- */
/* lo que está a menos de d0 cm de la cámara no se pinta y lo que está a menos de d1 se funde (como hizo G1): ningún banco ni vecino tapa el plano */
function finCercaAV(fn, d0 = 140, d1 = 260) { const F0 = typeof flush === 'function' ? flush : null; if (!F0 || typeof DLIST === 'undefined') return fn();
  flush = function () { DLIST = DLIST.filter(e => e[0] - CAM.z >= d0).map(e => { const d = e[0] - CAM.z; if (d >= d1) return e; const a = (d - d0) / (d1 - d0), f = e[1]; return [e[0], () => { ctx.globalAlpha = a; f(); }]; }); return F0(); };
  try { return fn(); } finally { flush = F0; } }
/* la noche dorada: el tono cálido, la luz de las guirnaldas que baja de arriba y un velo de oro */
function finDoradoAV(t, k = 1) { postFx(t, { tone: [255, 222, 184], vig: .46 }); finVeloAV('255,168,88', .22 * k, 'soft-light');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(255,196,120,${.18 * k})`); g.addColorStop(.6, `rgba(255,170,90,${.05 * k})`); g.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un plano medio en la fiesta: la plaza de noche, las guirnaldas fuera de foco, los becarios al fondo y lo que se diga delante */
function finFiestaAV(t, cam, items, o = {}) { camSet(cam); fill('#000');
  finCercaAV(() => finPlazaAV(t, { hora: 21, puesto: false, items: (put_, tt) => { finGuirnaldasAV(put_, t, 1, { bokeh: true });
    if (o.fondo !== false && typeof becariosDN === 'function') becariosDN(put_, t, { filas: [{ x0: CAM.x - 800, x1: CAM.x + 800, z: 1290, n: 22, capas: 2, dcapa: [30, 0, 60], jit: 30 }], estado: 'alegres+vida', mira: [CAM.x, 700], semilla: 91, lote: true });
    items(put_, tt); } }));
  finDoradoAV(t, o.oro ?? 1); }
const finMedioAV = (P, c, k = 1.08) => finMezAV(finEncAV(c), finEncAV([c[0], c[1], c[2] * k, ...c.slice(3)]), sm(P.u));
/* la negra (lo que dura un tiempo) en t, de la música */
const finNegraAV = t => { const N = finNegrasAV(t - 3, t + 3); for (let i = 1; i < N.length; i++) if (N[i] > t) return N[i] - N[i - 1]; return .95; };
const finRebotaAV = (t, i = 0) => Math.abs(Math.sin((t / finNegraAV(t)) * PI + i * .7)) * 3;
/* un tazón con su plato y su humo (x, y, z) */
function finTazaAV(t, x, y, z, k = 1) { if (z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.fillStyle = 'rgb(236,232,222)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 6 * s, 1.6 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgb(40,30,28)'; ctx.fillRect(p[0] - 4.2 * s, p[1] - 6 * s, 8.4 * s, 6.4 * s); ctx.fillStyle = 'rgb(248,246,240)'; ctx.fillRect(p[0] - 3.6 * s, p[1] - 5.4 * s, 7.2 * s, 5.4 * s); ctx.fillStyle = 'rgb(46,110,80)'; ctx.fillRect(p[0] - 3.6 * s, p[1] - 3.4 * s, 7.2 * s, 1.4 * s); ctx.fillStyle = 'rgb(110,70,40)'; ctx.fillRect(p[0] - 3.2 * s, p[1] - 5.4 * s, 6.4 * s, 1 * s); ctx.strokeStyle = 'rgb(220,216,206)'; ctx.lineWidth = Math.max(.5 / U, .9 * s); ctx.beginPath(); ctx.arc(p[0] + 4.4 * s, p[1] - 3 * s, 1.6 * s, -PI / 2, PI / 2); ctx.stroke();
  for (let i = 0; i < 2; i++) { const q = PJ(x - 1 + i * 2, -(y + 7 + ((t * 9 + i * 5) % 12)), z); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(q[0], q[1], 1 * s, 3 * s); } }
/* c0 · Piloto en su farol, en alto: Teo lo levanta y Valeria mira */
function finFarolTeoAV(t, P) { const x = 300, z = 650, sube = sm(finSegAV(t, P.a, P.a + 1.2));
  finFiestaAV(t, finMedioAV(P, [x + 30, z, 6.6, -46, 20, z - 330, -54]), put_ => { finVecAV(put_, t, 'teo', { happy: true }, x, z, { flip: false, y: finRebotaAV(t) });
    finVecAV(put_, t, 'valeria', { love: true, happy: true }, x + 96, z + 8, { flip: true, y: finRebotaAV(t, 2) });
    put_(z - 4, () => { if (typeof pilotoFarolAV === 'function') pilotoFarolAV(t, x + 34, lerp(36, 62, sube), z - 4, { happy: true, k: 1.6 }); }); });
  const p = finPxAV(x + 34, lerp(36, 62, sube) + 14, z - 4); if (p) { finGlowAV(p[0], p[1], H * .32, '255,190,120', .22); finGlowAV(p[0], p[1], H * .06, '140,180,255', .25); } }
/* c1 · Fermín y Lina, de la mano, sin temblar */
function finFerminFiestaAV(t, P) { const x = -300, z = 640, m = Math.sin((t / finNegraAV(t)) * PI / 1.5) * 3, fx = x - 30 + m, lx = x + 30 + m;
  finFiestaAV(t, finMedioAV(P, [x, z, 8.2, -30, 10, z - 300, -40]), put_ => { finVecAV(put_, t, 'fermin', { blush: true, happy: true, arms: 'fwd', blink: finParpaAV(t, 2) }, fx, z, { flip: false });
    finVecAV(put_, t, 'linaI', { blush: true, happy: true, blink: finParpaAV(t, 9) }, lx, z + 2, { flip: true });
    /* las manos cogidas, en medio: el bracito de flan y la mano de cartón */
    put_(z - 3, () => { const s = PS(z), K = cssc(typeof PXK !== 'undefined' ? PXK : [30, 20, 24]), a = PJ(fx + 14, -24, z - 3), b = PJ(lx - 13, -24, z - 3), mid = (a[0] + b[0]) / 2; ctx.fillStyle = K; ctx.fillRect(a[0], a[1] - 2.6 * s, b[0] - a[0], 5.2 * s);
      ctx.fillStyle = 'rgb(250,218,128)'; ctx.fillRect(a[0], a[1] - 1.6 * s, mid - a[0], 3.2 * s); ctx.fillStyle = 'rgb(218,178,124)'; ctx.fillRect(mid - 1.6 * s, a[1] - 1.6 * s, b[0] - mid + 1.6 * s, 3.2 * s); ctx.fillStyle = 'rgb(246,120,170)'; ctx.fillRect(b[0] - 5 * s, a[1] - 1.6 * s, 2 * s, 3.2 * s); }); }); }
/* c2 · la Copia baila con Lina: le copia cada paso un tiempo tarde… y el último, a la vez */
function finCopiaLinaAV(t, P) { const x = -700, z = 650, q = finNegraAV(t), lag = t < P.b - q * 1.2 ? q : q * clamp((P.b - q * .2 - t) / q), paso = tt => Math.sin((tt - P.a) / q * PI), sube = tt => Math.abs(Math.sin((tt - P.a) / q * PI)) * 4;
  finFiestaAV(t, finMedioAV(P, [x, z, 7.4, -30, 10, z - 320, -42]), put_ => { finVecAV(put_, t, 'linaI', { happy: true, blink: finParpaAV(t, 9) }, x - 44 + paso(t) * 6, z + 4, { flip: false, y: sube(t) });
    finCopiaAV(put_, t, x + 40 + paso(t - lag) * 6, z, { flip: true, rot: .1 * paso(t - lag), y: sube(t - lag), kp: .9 }); }); }
/* c3 · Severino, en el pretil, con su taza: da fe */
function finSeverinoFiestaAV(t, P) { const [sx, sz, sy] = FIN_AV.SEV, q = finNegraAV(t), b = (t - P.a) / q, sorbo = b > 1.2 && b < 2.6 ? Math.sin((b - 1.2) / 1.4 * PI) : 0;
  finFiestaAV(t, finMedioAV(P, [sx + 14, sz, 8.0, -(sy + 36), 10, sz - 300, -(sy + 40)]), put_ => { finVecAV(put_, t, 'severino', { happy: true, blink: sorbo > .5 }, sx, sz, { y: sy });
    put_(sz - 3, () => finTazaAV(t, sx + 38 - 12 * sorbo, sy + 16 + 22 * sorbo, sz - 3, 1.9)); }, { fondo: false }); }
/* c4 · los de A.L.M.A.: Botones, Dúplex, el Conde y Beige, de fiesta */
function finCuatroAV(t, P) { const z = 700, L = [['botones', { lit: 'all', happy: true }, 560], ['duplex', { happy: true }, 680], ['conde', { happy: true, fizz: true }, 800], ['beige', { party: true, laugh: true }, 920]];
  finFiestaAV(t, finMedioAV(P, [740, z, 2.9, -74, 10, z - 340, -82]), put_ => { L.forEach(([id, f, x], i) => finVecAV(put_, t, id, { ...f, blink: finParpaAV(t, i * 2.3) }, x, z + (i % 2) * 10, { flip: x > 740, y: finRebotaAV(t, i) }));
    /* el Conde sirve con gas: las burbujas suben del vaso de Beige */ put_(z - 6, () => { for (let i = 0; i < 6; i++) { const ph = (t * .9 + i / 6) % 1, p = PJ(862 + Math.sin(i * 2 + t * 3) * 4, -(70 + ph * 50), z - 6), s = PS(z); ctx.fillStyle = `rgba(230,246,255,${.8 * (1 - ph)})`; ctx.beginPath(); ctx.arc(p[0], p[1], 1.4 * s, 0, TAU); ctx.fill(); } }); }); }
/* c5 · los becarios, con Blas (su flor) y Alba (su lazo) delante */
function finBecariosFiestaAV(t, P) { const x = -1500, z = 680;
  finFiestaAV(t, finMedioAV(P, [x, z, 6.4, -34, 10, z - 320, -46]), put_ => { finVecAV(put_, t, 'blas', { nombre: true, happy: true, blink: finParpaAV(t, 4) }, x - 36, z, { flip: false, y: finRebotaAV(t) });
    finVecAV(put_, t, 'b48', { lazo: true, sinCorbata: true, happy: true, blush: true }, x + 36, z + 6, { flip: true, y: finRebotaAV(t, 1) });
    if (typeof becariosDN === 'function') becariosDN(put_, t, { filas: [{ x0: x - 330, x1: x + 330, z: 780, n: 10, capas: 2, dcapa: [26, 0, 60], jit: 24 }], estado: 'alegres+vida', mira: [x, 600], semilla: 93, lote: false }); }, { fondo: true }); }
/* c6–c7 · EL VALS: Ramiro y Rosa abrazados (el abrazo de G1: el ala de él en su espalda, el brazo de masa de ella), se mecen a tres tiempos; a
   media frase ella da una vuelta bajo su ala y vuelve a apoyarse en él */
function finValsAV(t, P) { const x = 30, z = 600, q = finNegraAV(t), D = P.b - P.a, g0 = P.a + D * .4, g1 = P.a + D * .6, giro = t >= g0 && t < g1, fase = (t - P.a) / (3 * q) * TAU, mece = Math.sin(fase) * 12;
  finFiestaAV(t, finMezAV(finEncAV([x - 22, z, 8.6, -36, 0, z - 300, -44]), finEncAV([x - 22, z, 10.2, -36, 0, z - 300, -46]), sm(P.u)), put_ => {
    if (!giro) { if (typeof mnaAbrazoAV === 'function') mnaAbrazoAV(put_, t, x + mece, z, 1, { aprieta: t >= g1 ? .7 : .35, rosaF: { happy: true, blink: t >= g1 + .3 }, ramF: { spy: true, feet: true }, rim: .55 });
      else { finVecAV(put_, t, 'rosa', { happy: true }, x + mece, z, { flip: true }); finVecAV(put_, t, 'ramiro', { spy: true, feet: true }, x - 40 + mece, z - 3, {}); } }
    else { const u = finSegAV(t, g0, g1); finVecAV(put_, t, 'ramiro', { spy: true, feet: true, flap: true }, x - 46 + mece, z - 3, {});
      finVecAV(put_, t, 'rosa', { happy: true, blink: u > .3 && u < .7 }, x + 16 + Math.sin(u * PI) * 26 + mece, z, { flip: Math.floor(u * 6) % 2 === 1, y: Math.sin(u * PI) * 6 }); } }); }

/* ---------- CODA · sube / cielo: la cámara sube sobre Almagre de noche, con sus luces ---------- */
function finSubeAV(t, P) { const u = sm(finSegAV(t, P.a, P.b + .4)); camSet(finMezAV(finEncAV([0, 1000, .98, -150, 40, -260, -168]), finEncAV([0, 1500, .42, -420, 170, -2100, -1500]), u)); fill('#000');
  finPlazaAV(t, { hora: 21, items: (put_, tt) => { finGuirnaldasAV(put_, t, 1); finTodosAV(put_, t, { becarios: u < .6 }); } });
  finDoradoAV(t, 1 - .5 * u);
  /* al final, la noche se abre hacia arriba (se funde con el cielo del plano siguiente) */
  fadeTo('#1c2448', .9 * sm(finSegAV(t, P.b - .7, P.b))); }
/* LAS LUCES DEL PUEBLO VISTO DESDE ARRIBA (en metros desde la plaza): una lista fija; cada una se apaga a su hora en el apagado. La última, la
   farola de Piloto, en la boca de la calle de la imprenta, no se apaga */
let FIN_LUCES_AV = null;
function finLucesAV() { if (FIN_LUCES_AV) return FIN_LUCES_AV; const L = [], r = typeof mulberry32 === 'function' ? mulberry32(7602) : Math.random, P = typeof PUEBLO_CB !== 'undefined' ? PUEBLO_CB : null;
  for (let i = 0; L.length < 260 && i < 4000; i++) { const an = r() * TAU, d = 50 + Math.pow(r(), .8) * 520, x = Math.cos(an) * d * 1.3, z = Math.sin(an) * d * .8; if (P && z > P.costa(x) - 70) continue; L.push([x, z, .5 + r() * .5, r()]); }
  L.sort((a, b) => a[3] - b[3]); return FIN_LUCES_AV = { L, piloto: [52, -30] }; }
function finCieloAV(t, o) { const alt = o.alt; camSet({ x: o.x ?? 0, y: -2000, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#0a0e1c');
  const F0 = typeof fuegosCB === 'function' ? fuegosCB : null; if (F0) fuegosCB = () => {};
  try { if (typeof drawCieloCB === 'function' && typeof CIELOX !== 'undefined' && CIELOX.pueblo) drawCieloCB(t, { alt, nubes: .6 }); else fill('#101830'); } finally { if (F0) fuegosCB = F0; }
  const G = typeof puebloGeoCB === 'function' ? puebloGeoCB(alt) : null, proj = (x, z, h) => { if (!G) return null; const zz = G.zP + z; if (zz - CAM.z < 50) return null; return [toPx(PJ(x, G.y - h, zz)), PS(zz)]; };
  /* el pueblo se oscurece (lo de la textura) mientras las luces se van */
  finVeloAV('6,8,22', .7 * clamp(o.oscuro ?? 0), 'multiply');
  const Lz = finLucesAV(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  Lz.L.forEach(([x, z, k, ord], i) => { const a = o.luz ? o.luz(ord, i) : 1; if (a <= .01) return; const q = proj(x * 100, z * 100, 300); if (!q) return; const [p, s] = q, r = Math.max(1.1, 240 * s * U), tw = .85 + .15 * Math.sin(t * 2.3 + i);
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r * 3); g.addColorStop(0, `rgba(255,226,170,${.95 * a * k * tw})`); g.addColorStop(.3, `rgba(255,190,120,${.3 * a * k})`); g.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - r * 3, p[1] - r * 3, r * 6, r * 6); });
  /* la farola de Piloto: cálida, con su corazón azul; late despacio */
  { const q = proj(Lz.piloto[0] * 100, Lz.piloto[1] * 100, 360); if (q) { const [p, s] = q, r = Math.max(1.6, 300 * s * U), b = 1 + .12 * Math.sin(t * 2.2), A = o.piloto ?? 1;
      for (const [rr, col, a] of [[r * 7, '255,200,140', .35], [r * 3, '255,226,170', .8], [r * 1.4, '150,190,255', .9]]) { const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr * b); g.addColorStop(0, `rgba(${col},${a * A})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(p[0] - rr * b, p[1] - rr * b, 2 * rr * b, 2 * rr * b); } } }
  ctx.restore(); T0(); }
function finCieloPlanoAV(t, P) { finCieloAV(t, { alt: lerp(30, 64, sm(P.u)), x: lerp(-400, 0, sm(P.u)) }); postFx(t, { tone: [220, 224, 246], vig: .52 }); fadeTo('#1c2448', .9 * (1 - finSegAV(t, P.a, P.a + .7))); }

/* ---------- APAGA · apagaCielo / apagaCalle / sola: las luces se apagan una a una… menos la farola de Piloto ---------- */
function finApagaCieloAV(t, P) { const a = P.a + .8, b = P.b - 1.4, Lz = finLucesAV(), n = Lz.L.length;
  /* cada luz se apaga en su negra (de las de la sección, una tras otra); las últimas, más despacio */
  const N = finNegrasAV(a, b), cuando = i => { const f = Math.pow(i / n, .8); return N.length ? N[Math.min(N.length - 1, Math.floor(f * N.length))] + (i % 2) * .12 : lerp(a, b, f); };
  finCieloAV(t, { alt: lerp(64, 72, sm(P.u)), luz: (ord, i) => t < cuando(i) ? 1 : clamp(1 - (t - cuando(i)) / .35), oscuro: sm(finSegAV(t, a, b)) });
  postFx(t, { tone: [214, 220, 246], vig: lerp(.52, .66, P.u) }); }
function finApagaCalleAV(t, P) { const D = P.b - P.a, N = finNegrasAV(P.a + .6, P.b - .4), ap = (finSonAV('apagan', []) || []).map(v => Array.isArray(v) ? v[0] : v).filter(v => Number.isFinite(v) && v > P.a + 2.8 && v < P.a + D * .45);
  /* las tres farolas se apagan mientras el plano está abierto (la última, con el coro que se va); luego la cámara se acerca a la de Piloto y llega
     al encuadre con el que empieza «sola» */
  const fl = { 2400: P.a + .9, 1000: P.a + 2.6, '-2400': ap[0] ?? P.a + 4.2 }, [fx, fz] = FIN_AV.FAROLA;
  const k = x => { const t0 = fl[x] ?? fl[String(x)]; if (t0 == null || t < t0) return 1; const e = t - t0; return e < .3 ? [.4, 1, .2, .7, 0, 0][Math.min(5, Math.floor(e / .05))] : 0; };
  const litP = .5 * (1 - N.filter(v => v <= t).length / Math.max(1, N.length)), osc = sm(finSegAV(t, P.a + .5, P.b - .4)), uc = sm(finSegAV(t, P.a + D * .36, P.b));
  camSet(finMezAV(finEncAV([-700, 1300, .44, -380, 80, -200, -200]), finEncAV([fx + 60, fz, 1.7, -200, 40, fz - 620, -150]), uc)); fill('#000');
  finCalleAV(t, { night: 1, farolas: k, litP, rotulos: i => t < P.a + 1.6 + i * 1.3 ? 1 : 0, piloto: { k: 1 } });
  /* todo se va a oscuro… menos la farola de Piloto, que se vuelve a pintar encima con su luz */
  finVeloAV('8,10,30', .3 * osc, 'multiply'); const c = finPxAV(fx, 382, fz), g = finPxAV(fx, 0, fz), s = PS(fz) * U; if (c) finGlowAV(c[0], c[1], H * .45, '255,200,140', .12 + .12 * osc); if (g) finGlowAV(g[0], g[1], 240 * s, '255,190,130', .1 + .1 * osc);
  finCorazonAV(t, fx, 380, fz, 1 + .5 * finLatidoAV(t)); postFx(t, { tone: [210, 212, 244], vig: lerp(.54, .64, P.u) }); }
function finSolaAV(t, P) { const [fx, fz] = FIN_AV.FAROLA; finCamAV(P, [fx + 60, fz, 1.7, -200, 40, fz - 620, -150], [fx + 6, fz, 4.4, -372, 20, fz - 460, -300]); fill('#000');
  finCalleAV(t, { night: 1, farolas: () => 0, litP: 0, rotulos: 0, piloto: { k: 1, core: 1 } });
  finVeloAV('8,10,30', .55, 'multiply'); const late = finLatidoAV(t), c = finPxAV(fx, 382, fz);
  if (c) finGlowAV(c[0], c[1], H * .5, '255,200,140', .18 + .04 * Math.sin(t * 2.2) + .12 * late); finCorazonAV(t, fx, 380, fz, 1 + .5 * late);
  postFx(t, { tone: [206, 210, 244], vig: .72 }); fadeTo('#000', sm(finSegAV(t, P.b - 1.3, P.b - .05))); }

/* ---------- CARTEL · RAMIRO LAGOS VOLVERÁ (con alma) · FIN DE LA SEGUNDA TEMPORADA ---------- */
const FIN_CARTEL_AV = { TIT: 'RAMIRO LAGOS VOLVERÁ', SUB: '(con alma)', PIE: 'ALTA VOZ', ESTUDIO: 'ALMAGRE STUDIOS', FIN: 'FIN DE LA SEGUNDA TEMPORADA',
  NEON: [2354, 2254, 4.9, -318, 0, 1794, -200], FACHADA: [2292, 2254, 2.0, -256, -30, 1690, -170] };
let FIN_CT_AV = null;
function finCartelTiemposAV() { if (FIN_CT_AV) return FIN_CT_AV; const A = finSeccionesAV().cartel[0], r2 = finR2AV, n = FIN_CARTEL_AV.TIT.replace(/ /g, '').length, m = FIN_CARTEL_AV.SUB.replace(/ /g, '').length, zum = finSonAV('zumbido', r2(A + .8));
  const ok = (v, len) => Array.isArray(v) && v.length >= len && v.every(Number.isFinite) ? v : null;
  const neon = ok(finSonAV('neon', null), n) || Array.from({ length: n }, (_, i) => r2(zum + .5 + i * .2)), sub = ok(finSonAV('sub', null), m) || Array.from({ length: m }, (_, i) => r2(neon[n - 1] + .9 + i * .09));
  const temporada = finSonAV('temporada', r2(sub[m - 1] + 2.4)); return FIN_CT_AV = { zum, neon, sub, rotulo: r2(sub[m - 1] + .6), temporada: typeof temporada === 'number' ? temporada : r2(sub[m - 1] + 2.4) }; }
function finRotuloAV(t, T) { const u = clamp((t - T.rotulo) / .8); if (u <= 0) return; const k = H / 1000, fin = sm(clamp((t - T.temporada) / .7)), Q = FIN_CARTEL_AV;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const y0 = H * .855 - 44 * k * fin, alto = 112 * k + 92 * k * fin; ctx.globalAlpha = u * .96; ctx.fillStyle = 'rgba(6,4,10,.7)'; ctx.fillRect(W * .5 - 430 * k, y0 - 64 * k, 860 * k, alto + 8 * k);
  ctx.fillStyle = 'rgb(255,214,206)'; ctx.font = `${54 * k}px "Bebas Neue", sans-serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = `${6 * k}px`; ctx.fillText(Q.PIE, W * .5, y0); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.fillStyle = 'rgb(214,150,150)'; ctx.font = `${26 * k}px "Bebas Neue", sans-serif`; ctx.fillText(Q.ESTUDIO, W * .5, y0 + 34 * k);
  if (fin > 0) { ctx.globalAlpha = u * fin; ctx.fillStyle = 'rgba(255,214,206,.55)'; ctx.fillRect(W * .5 - 170 * k * fin, y0 + 54 * k, 340 * k * fin, Math.max(1, 1.8 * k));
    ctx.fillStyle = 'rgb(255,236,214)'; ctx.font = `${50 * k}px "Bebas Neue", sans-serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = `${5 * k}px`; ctx.fillText(Q.FIN, W * .5 + 2.5 * k, y0 + 112 * k); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; }
  ctx.restore(); T0(); }
function finCartelAV(t, P) { const T = finCartelTiemposAV(), Q = FIN_CARTEL_AV, C = typeof BAR_MQ !== 'undefined' ? BAR_MQ.casa : { x: FIN_AV.CASA[0], z: FIN_AV.CASA[1] }, [px, pz] = FIN_AV.FAROLA_BAR;
  const tVa = T.sub[0] + .2, tLlega = Math.min(AVFIN.END - 2.6, T.temporada + .2), v = sm(finSegAV(t, tVa, tLlega)), e = finSegAV(t, P.a, tVa);
  const A = Q.NEON.map((x, i) => i === 2 ? x * lerp(1, 1.04, e) : x); camSet(finMezAV(finEncAV(A), finEncAV(Q.FACHADA), v)); fill('#000');
  const par = finSonAV('parpadeos', null), lo = { estado: 'neon', texto: Q.TIT, neon: T.neon, sub: Q.SUB, subNeon: T.sub, zumba: 1, parpadeo: T.temporada, ...(Array.isArray(par) ? { chispa: par } : {}) };
  finPlazaAV(t, { hora: 22, luz: FIN_LUZ_AV.apagada, local: lo, items: put_ => put_(pz, () => finFarolaPilotoAV(t, px, pz, { k: 1, h: 300 })) });
  if (typeof carSubBrillaMQ === 'function') carSubBrillaMQ(t, lo);
  const c = finPxAV(px, 320, pz); if (c) finGlowAV(c[0], c[1], H * .3, '255,200,140', .14); finCorazonAV(t, px, 320, pz, 1);
  postFx(t, typeof tonoPlazaMQ === 'function' ? { ...tonoPlazaMQ(22), vig: .62 } : { tone: [236, 234, 255], vig: .6 });
  finRotuloAV(t, T); fadeTo('#000', 1 - finSegAV(t, P.a, P.a + .5)); fadeTo('#000', sm(finSegAV(t, AVFIN.END - 1.6, AVFIN.END - .05))); }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
const FIN_VIN_AV = { alba: finAlbaAV, nomina: finNominaAV, moneda: finMonedaPlanoAV, ronda: finRondaAV, saludo: finSaludoAV,
  baron: (t, P) => finBaronAV(t, P, false), seco: (t, P) => finBaronAV(t, P, true), niebla: (t, P) => finNieblaAV(t, P, false), bocina: (t, P) => finNieblaAV(t, P, true),
  temprano: finTempranoAV, rio: finRioAV, oyentes: finOyentesAV,
  terraza: (t, P) => finTerrazaAV(t, P, 'terraza'), lina: (t, P) => finTerrazaAV(t, P, 'lina'), manos: finManosAV, terraza2: (t, P) => finTerrazaAV(t, P, 'terraza2'),
  rejilla: finRejillaAV, charco: finCharcoPlanoAV, vuela: finVuelaAV, pertiga: finPertigaPlanoAV,
  farola: finFarolaPlanoAV, calle: finCalleLuzAV, caras: finCarasAV, anochece: finAnocheceAV,
  siete: finSieteAV, desayuno: finDesayunoAV, vecinos: finVecinosAV,
  farolTeo: finFarolTeoAV, fermin: finFerminFiestaAV, copiaLina: finCopiaLinaAV, severino: finSeverinoFiestaAV, cuatro: finCuatroAV, becarios: finBecariosFiestaAV, baile: finValsAV,
  noche: (t, P) => finNocheAV(t, P, 'noche'), villanos: (t, P) => finNocheAV(t, P, 'villanos'), aviones: (t, P) => finNocheAV(t, P, 'aviones'),
  sube: finSubeAV, cielo: finCieloPlanoAV, apagaCielo: finApagaCieloAV, apagaCalle: finApagaCalleAV, sola: finSolaAV, cartel: finCartelAV };
function sceneFinAV(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const P = finPlanoAV(t), f = FIN_VIN_AV[P.n];
  /* las caras de lado de las fachadas, en escorzo, pintadas píxel a píxel (vplaneSW) costaban la mitad del cuadro en los planos anchos de la
     plaza, la calle y Rejilla (lo midió F4 en «Rejilla, sola»): aquí van por tiras, el camino de siempre de vplane */
  const SW0 = typeof vplaneSW === 'function' ? vplaneSW : null; if (SW0) vplaneSW = undefined;
  try { if (f) f(t, P); else fill('#000'); } finally { if (SW0) vplaneSW = SW0; SHX = 0; SHY = 0; T0(); }
  if (POS.fermin == null) POS.fermin = H; if (POS.linaI == null) POS.linaI = H;
  /* entra del negro (las diez y uno acaban en negro) */
  fadeTo('#000', 1 - finSegAV(t, AVFIN.A, AVFIN.A + .9)); }
/* lo que la película no cargaba y aquí hace falta: Almagre a vista de pájaro (el pueblo de «Las burbujas son eternas», sin la bandeja) */
LOAD_AV.push(['Encendiendo Almagre desde arriba…', () => { if (typeof CIELOX !== 'undefined' && !CIELOX.pueblo && typeof puebloPaintCB === 'function') { puebloPaintCB(); if (typeof nubesPaintCB === 'function' && !CIELOX.nubes) nubesPaintCB(); if (typeof lunaPaintCB === 'function' && !CIELOX.luna) lunaPaintCB(); } }]);

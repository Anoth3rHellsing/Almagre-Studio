/* =====================================================================
   PANORAMA PARA MORDISQUEAR · LAS COSAS: la utilería y los insertos de pantalla (agente H)
   Todo lleva el sufijo MQ; las ayudas internas de este archivo empiezan por «cos» (cos…MQ) y lo que guarda, en COS_MQ. Reutiliza las ayudas de
   «Sin tiempo para marchitarse» (cosEnMT, cosInsMT, cosAbreMT, cosVeloMT, cosPapelMT, cosManoMT, cosSelloMT, cosPlasticoMT, cosOpMT), que
   entran siempre en el montaje. En el mundo, `y` es la ALTURA en cm (hacia arriba) y (x, y, z) es el punto de apoyo (el centro de la base);
   `o.k` escala, `o.a` alfa. Quien no lleva `t` en la firma lee el tiempo de `o.t` o de T_TP. Todo es función de t; nada guarda estado entre
   cuadros. Sin ctx.filter, sin capas de luz, sin multiply. Lo que se pinta una vez (el corcho con los recortes, la ficha, el letrero, los
   mechones, la paloma) se pinta en la carga (LOAD_MO).

   LA CLAVE DEL EPISODIO: EL ESQUEJE
   · macetaMQ(x, y, z, o) → { top, brote, punta: [x, y, z], hojas, migas }. La maceta de barro de «Sin tiempo para marchitarse» (15 × 13 cm, con
       su plato y la tablilla «clavel») con un esqueje de clavel de 15 cm: tres pares de hojas y un penacho. Cinco estados que se leen desde el
       plano del banco: 1 entero · .7 le falta la grande de abajo a la derecha (10:00) · .4 y la del medio a la izquierda («faltan dos hojas»,
       11:00) · .1 solo el penacho de arriba (14:00) · 0 UN PALITO PELADO, con la punta comida en media luna y los muñones de las hojas.
       Cada hoja comida deja un muñón con LA MARCA DEL MORDISCO: una media luna con las dos muescas de los dientes y el corte verde claro.
       o.hojas: SIN DAR, va sola con la película (esquejeMQ(t): los mordiscos son SON_MQ.MQDIEZ.crunch1, MQONCE.crunch2 y MQDOS.crunches (el primero deja
       el penacho; el último, el palito); si C no
         los ha puesto, nibble + 1,3 s). Lo más sencillo en una escena es NO PASARLA.
       o.hojas dada: lo que QUEDA DESPUÉS de los mordiscos de o.mordisco (instante o lista); antes de cada uno se ve una hoja más. Así valen las
         dos formas: { hojas: .7, mordisco: S.nibble1 } y { hojas: t < S.nibble1 ? 1 : .7, mordisco: S.nibble1 }.
       En el instante del mordisco: las hojas que se van tiemblan tres décimas hacia o.lado (1: hacia la derecha, donde se sienta Tequila; −1),
       desaparecen de golpe, saltan migas verdes que caen al plato y SE QUEDAN (o.migas: false las quita) y el tallo cabecea un segundo.
       `punta`: la hoja que toca comerse ahora (adonde acerca el hocico tequilaMQ). o.etiqueta ('clavel' | false), o.plato: false, o.fino.
       Ej.: macetaMQ(M[0], M[1], M[2], {})   ·   macetaMQ(mx, 34, mz, { hojas: .7, mordisco: S.nibble1, lado: 1 })
   · esquejeMQ(t) → { hojas, i (0…4), tb (el último mordisco), tn (el siguiente) }: el estado del esqueje en la película, para quien lo necesite.

   LA UTILERÍA
   · maletaMQ(x, y, z, o) → { asa }. La maleta de cartón de Tequila (34 × 24 cm), con cantoneras, dos correas, la pegatina de CIUDAD REJILLA
       y mechones de pelo que asoman por la junta (TAMPOCO CIERRA). o.rot (inclinada, al arrastrarla), o.mojada 0…1 (oscura y goteando, en
       Rejilla), o.pelo: false, o.flip.
   · llaveMQ(x, y, z, o): la llave de hierro del local (24 cm), con su etiqueta de cartón «LOCAL» colgando de un cordel. (x, y, z) es EL OJO
       (donde se agarra); o.rot (0: la tija hacia la derecha), o.destello (instante: un brillo de medio segundo), o.etiqueta (texto | false).
   · tarteraMQ(x, y, z, o) → { dentro }. La tartera de aluminio de Rosa (20 × 8 cm), con la tapa abierta detrás: lechuga, un pico de tortilla
       y un tomate cherry. o.abierta 0…1 (1), o.lechuga (hojas de lechuga que quedan: 0…2; 2), o.tortilla: false.
   · lechugaMQ(x, y, z, o) → { nudo }. Una hoja de lechuga tumbada en el suelo (13 × 10 cm). o.hilo: [x, y, z] (el otro cabo del hilo blanco:
       el asa de la regadera) · o.tenso 0…1 (0: el hilo, flojo, hace barriga) · o.alzada 0…1 (de pie: alguien la coge) · o.rot.
   · regaderaMQ(t, x, y, z, o) → { x, y, z, asa, boca, cae }. La regadera verde de la serie (la de «Algo que traer»). Colgada por el asa (si
       y > 10, o con o.colgada: true): (x, y, z) es EL GANCHO, en el canto del respaldo (bancoParadaMT: y 64, z + 11; en un extremo, x ± 52). En el suelo, de pie.
       o.cae (instante): el hilo tira, se descuelga, vuela en arco dando la vuelta y SE QUEDA BOCA ABAJO ENCIMA de o.sobre ([x, y, z]: lo alto
       de la cabeza o de la chistera de quien esté debajo), echándole el agua: el chorro mientras vuela, la cascada hasta el suelo (o.cuerpo:
       los cm que baja) y el charco al pie. Sin o.sobre, cae en el suelo a o.lado (1) × 40 cm. o.lado: hacia dónde vuela. o.agua: false (vacía).
       Ej.: const B = bancoParadaMT(bx, bz); const Rg = regaderaMQ(t, bx + 52, 64, bz + 11, { cae: S.cae, sobre: [ax, 183, az - 6] })
   · palomaMQ(t, x, y, z, o) → { x, y, z }. Una paloma de plaza en pixel (como los gorriones), de 32 cm. Sin o.flip mira a la izquierda.
       o.picotea 0…1 (agacha la cabeza a ratos), o.anda (true: cabeceo de andar), o.vuela (instante: aletea y se va, hacia donde mira y
       arriba), o.seed.
   · escaleraMQ(x, y, z, o) → { peldanos: [[x, y, z]…], arriba: [x, y, z], alto }. La escalerita de tijera, de madera (o.alto: 150 cm; 44 de
       ancho abajo, 30 arriba; un peldaño cada 30). De cara a cámara: (x, z) es el centro del pie de delante; las patas de atrás, en z + 34.
       Ordénala por z.
   · brochaMQ(x, y, z, o) → { punta }. La brocha (22 cm): (x, y, z) es el mango (donde se agarra); o.rot (0: hacia arriba), o.pintura
       ([r, g, b]: la punta mojada; de serie, crema), o.bote (true: dentro de su bote de pintura; entonces (x, y, z) es la base del bote).
   · vasoBarMQ(x, y, z, o) → { x, y, z, boca, parado }. EL VASO DE AGUA CON GAS (7,5 × 9,5 cm), EN COLOR (azul claro, con brillos blancos y un
       canto oscuro: se ve sobre el bar en gris). o.gas 0…1 (1: burbujas que suben y chispean), o.lleno (.78), o.lenteja (true: dos hojitas de
       lenteja de agua: «Del estanque»), o.desliza: { t0, de, a, dur } (de/a: x o [x, y, z]; frena solo y para justo en `a`: el agua se va
       hacia delante, chapotea al parar y deja un rastro mojado en la barra).
   · agaveMQ(x, y, z, o) → { top, pincho: [x, y, z] }. EN COLOR: maceta de barro (13 × 11 cm) con un agave pequeño de nueve hojas carnosas,
       azuladas, con dientes rojizos en los bordes y una espina en cada punta. `pincho`: la punta de la hoja de delante a la derecha (la que
       toca Ramiro). o.toca (instante: esa hoja da un respingo y salen tres rayitas de «¡ay!»), o.letrero (true: la etiqueta clavada en la
       tierra, la de letreroAgaveMQ; se lee de cerca).
   · trapoMQ(x, y, z, o): el trapo de barra, blanco con dos rayas. o.forma: 'doblado' (sobre la barra; de serie) | 'colgado' ((x, y, z) es de
       donde cuelga) | 'bola' (arrugado). o.rot.
   · pianoMQ(x, y, z, o) → { teclado: [x, y, z], top: [x, y, z] }. Un piano vertical pequeño (120 × 112 × 52), negro de laca, con el teclado
       y su atril con una partitura. (x, z): el centro de la base por delante; ordénalo por z + 26. o.toca (true: las teclas se hunden solas,
       como si sonara), o.tapa: false (cerrado).

   EN PANTALLA (después de postFx; k = H / 1000; o.x, o.y: el centro, 0…1; o.k: tamaño; o.rot; o.a; o.t0: entra en ese instante, en tres
   décimas; o.velo 0…1: oscurece lo de detrás). Devuelven su caja { x, y, w, h, rot, a } en px.
   · fichaPantMQ(t, o). La ficha de Rejilla, en gris, plastificada: SINERGIA S.A. · CIUDAD REJILLA · «EXPULSIÓN» · la foto del interesado
       (un conejo) · «Interesado: un conejo» · «Motivo: exceso de pelo» · «Observaciones: la funda no cierra» · el sello EXPULSADO. La funda
       está ABIERTA (la solapa de arriba levantada) y por los cuatro lados se sale pelo de conejo, crema y canela: LO ÚNICO EN COLOR.
       o.sello (instante: el sello cae de golpe; sin dar, ya está), o.intenta (instante o lista: alguien aprieta la funda para cerrarla: el pelo
       se aplasta y vuelve a salir más hinchado, y la solapa rebota), o.velo.
       Ej.: fichaPantMQ(t, { t0: S.funda, intenta: [S.funda + 1.2, S.funda + 2.1], velo: .55 })
   · recortesPantMQ(t, o) → la caja de la vista y { recortes: [{ id, x, y, w, h }] (en px de pantalla) }. EL CORCHO DE TEQUILA, a pantalla
       completa: catorce recortes de El Eco de Almagre (cabecera, fecha, titular grande, una foto en pixel con su pie, columnas) clavados con
       chinchetas rojas (lo único en color: el bar es blanco y negro), con las rayas de luz de las lamas y la sombra del ventilador. El del
       roscón, recortado DOS VECES. Por orden, de izquierda a derecha y de arriba abajo (ver RECORTES_MQ).
       o.pan 0…1 (de izquierda a derecha por el corcho: .5), o.panY 0…1 (.5), o.zoom (1: se ven unos tres recortes de ancho; 1.6, dos), o.foco
       (un id de RECORTES_MQ, p. ej. 'roscon': la vista se centra y se acerca a ese recorte; con 'roscon', a los dos), o.lamas 0…1 (.55),
       o.ventilador: false, o.t0, o.a. Ej. (la panorámica): recortesPantMQ(t, { pan: sm(clamp((t - S.recortes) / 9)) })
   · letreroAgaveMQ(t, o). La etiqueta de cartón de la maceta, con su cordel, a mano: «AGAVE · Se riega cuando llueve. · —Tequila» y la huella
       de una pata. o.firma: false (sin «—Tequila» ni la huella).
   · cosRecortesLienzoMQ() → el lienzo del corcho (3200 × 1800) por si B quiere ponerlo en la pared del mundo (en pequeño: son manchas).

   LO QUE CUESTA (1280 × 720, sin GPU, mínimos alternando; lo mide dist/h_coste.js → dist/capturas/h_coste.txt): macetaMQ, 0,1 ms en el plano
   del banco y 0,9 de cerca con el mordisco; agaveMQ de cerca, 2; vasoBarMQ, 0,5; regaderaMQ con el agua, 0,5; pianoMQ, 0,4; la utilería menor
   junta, 1,5; fichaPantMQ, 7 (la funda y los mechones); recortesPantMQ, 6,5 (el corcho es un lienzo de 3200 × 1800 pintado en la carga: se
   copia un trozo a pantalla completa, más las lamas, el ventilador y el viñeteado); letreroAgaveMQ, 2,7. En la carga: el corcho, 0,17 s; la ficha, 0,01.
   ===================================================================== */
const COS_MQ = {};

/* ===================================================================== AYUDAS ===================================================================== */
/* los instantes de v (número, lista u { t0 }) en orden */
function cosInstantesMQ(v) { const L = typeof v === 'number' ? [v] : Array.isArray(v) ? v : (v && typeof v === 'object' && typeof v.t0 === 'number' ? [v.t0] : []); return L.filter(q => typeof q === 'number' && isFinite(q)).sort((a, b) => a - b); }
/* un punto del dibujo local (cm; +y hacia abajo) en el mundo (y hacia arriba) */
const cosPtMQ = (x, Y, z, k, lx, ly) => [x + lx * k, Y - ly * k, z];
/* un muelle que se apaga: el cabeceo de algo que ha recibido un golpe a los `a` segundos */
const cosMuelleMQ = (a, amp, fr = 13, am = 3.2) => a < 0 ? 0 : amp * Math.exp(-am * a) * Math.sin(fr * a);
/* la maceta de barro: el plato, el cuerpo cónico, el reborde y la tierra. Escala s (1: 15 × 13 cm). Deja el origen en la tierra (devuelve su y) */
function cosBarroMQ(g, u, s, hp, fino) { const barro = (x0, x1) => { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, 'rgb(190,96,56)'); gr.addColorStop(.3, 'rgb(226,132,82)'); gr.addColorStop(.62, 'rgb(202,106,62)'); gr.addColorStop(1, 'rgb(146,66,40)'); return gr; };
  g.fillStyle = 'rgba(30,22,26,.28)'; g.beginPath(); g.ellipse(.8 * s, .5, 9 * s, 2 * s, 0, 0, TAU); g.fill();
  if (hp) { g.fillStyle = barro(-8.4 * s, 8.4 * s); g.beginPath(); g.moveTo(-8.4 * s, -hp - .2); g.lineTo(8.4 * s, -hp - .2); g.lineTo(7.2 * s, 0); g.quadraticCurveTo(0, .7, -7.2 * s, 0); g.closePath(); g.fill(); g.fillStyle = 'rgb(232,146,96)'; g.beginPath(); g.ellipse(0, -hp - .2, 8.4 * s, 1.5 * s, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(160,78,46)'; g.beginPath(); g.ellipse(0, -hp - .1, 7.4 * s, 1.15 * s, 0, 0, TAU); g.fill(); }
  g.translate(0, -hp); g.fillStyle = barro(-7 * s, 7 * s); g.beginPath(); g.moveTo(-6.6 * s, -10 * s); g.lineTo(6.6 * s, -10 * s); g.lineTo(5.1 * s, -.2); g.quadraticCurveTo(0, .7, -5.1 * s, -.2); g.closePath(); g.fill();
  g.fillStyle = 'rgba(110,44,26,.3)'; g.beginPath(); g.moveTo(-6.6 * s, -10 * s); g.lineTo(6.6 * s, -10 * s); g.lineTo(6.45 * s, -9.1 * s); g.lineTo(-6.45 * s, -9.1 * s); g.closePath(); g.fill();
  g.fillStyle = barro(-7.6 * s, 7.6 * s); g.beginPath(); g.roundRect(-7.6 * s, -12.6 * s, 15.2 * s, 2.9 * s, .5); g.fill(); g.fillStyle = 'rgba(255,214,170,.35)'; g.fillRect(-7.4 * s, -12.4 * s, 14.8 * s, .4 * s);
  if (fino) { g.fillStyle = 'rgba(255,236,214,.22)'; for (let i = 0; i < 7; i++) g.fillRect((-5 + hsh(i, 81) * 10) * s, (-8.6 + hsh(i, 82) * 7.4) * s, (.5 + hsh(i, 83)) * s, .22); }
  g.fillStyle = 'rgb(232,146,96)'; g.beginPath(); g.ellipse(0, -12.6 * s, 7.6 * s, 1.4 * s, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(66,44,32)'; g.beginPath(); g.ellipse(0, -12.45 * s, 6.7 * s, 1.08 * s, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgb(98,68,46)'; for (let i = 0; i < 10; i++) g.fillRect((-5.6 + hsh(i, 84) * 11.2) * s, -12.9 * s + hsh(i, 85) * .9, Math.max(.3, 1.2 / u), Math.max(.2, 1 / u));
  return -12.5 * s; }

/* ===================================================================== EL ESQUEJE ===================================================================== */
const COS_HOJAS_MQ = [1, .7, .4, .1, 0];
/* las hojas: [altura en el tallo 0…1, lado, largo, ancho, ángulo con la vertical, lo que se vence hacia la punta] */
const COS_HOJA_MQ = { AL: [.2, -1, 7.4, 1.35, 1.02, .5], AR: [.25, 1, 7.6, 1.35, .96, .52], BL: [.47, -1, 6.4, 1.2, .82, .46], BR: [.52, 1, 6.2, 1.2, .78, .46],
  CL: [.7, -1, 4.9, 1.05, .6, .36], CR: [.74, 1, 4.7, 1.05, .56, .36], TL: [.92, -1, 2.9, .78, .3, .2], TR: [.94, 1, 2.7, .78, .26, .2] };
/* las que siguen en la planta en cada estado (1, .7, .4, .1, 0); la punta del tallo se la come el último mordisco */
const COS_VIVAS_MQ = [['AL', 'AR', 'BL', 'BR', 'CL', 'CR', 'TL', 'TR'], ['AL', 'BL', 'BR', 'CL', 'CR', 'TL', 'TR'], ['AL', 'BR', 'CL', 'CR', 'TL', 'TR'], ['TL', 'TR'], []];
const cosEstadoMQ = h => { let i = 0, d = 9; COS_HOJAS_MQ.forEach((v, j) => { const e = Math.abs(v - h); if (e < d - 1e-6) { d = e; i = j; } }); return i; };
/* los mordiscos de la película: [instante, estado después]. De SON_MQ (los crunch de C); si no están, de las marcas */
function cosMordiscosMQ() { const S = typeof SON_MQ !== 'undefined' && SON_MQ ? SON_MQ : {}, de = (q, k, f) => { const A = Q_ESC_MQ(q).A, L = cosInstantesMQ(S[q] && S[q][k]).map(v => v < A - 1 ? v + A : v); return L.length ? L : f; };
  const b1 = de('MQDIEZ', 'crunch1', [MQDIEZ.nibble1 + 1.3]), b2 = de('MQONCE', 'crunch2', [MQONCE.nibble2 + 1.3]), b3 = de('MQDOS', 'crunches', de('MQDOS', 'crunch3', [MQDOS.nibble3 + .8, MQDOS.nibble3 + 2]));
  const L = [[b1[0], 1], [b2[0], 2]]; if (b3.length > 1) L.push([b3[0], 3], [b3[b3.length - 1], 4]); else L.push([b3[0], 4]); return L; }
const Q_ESC_MQ = q => ({ MQDIEZ, MQONCE, MQDOS })[q] || { A: 0 };
function esquejeMQ(t) { const L = COS_MQ.mord || (COS_MQ.mord = cosMordiscosMQ()); let i = 0, ip = 0, tb = null, tn = null;
  for (const [q, j] of L) { if (t >= q) { ip = i; i = j; tb = q; } else if (tn == null) tn = q; } return { hojas: COS_HOJAS_MQ[i], i, ip, tb, tn }; }
function cosEsqMQ(t, o) { if (o.hojas == null) return esquejeMQ(t); const base = cosEstadoMQ(+o.hojas), L = cosInstantesMQ(o.mordisco), fut = L.filter(q => q > t), pas = L.filter(q => q <= t), i = Math.max(0, base - fut.length);
  return { hojas: COS_HOJAS_MQ[i], i, ip: Math.max(0, i - 1), tb: pas.length && i > 0 ? pas[pas.length - 1] : null, tn: fut.length ? fut[0] : null }; }
/* el tallo: el punto a la altura f (0…1) y su inclinación */
const cosTalloPtMQ = (f, hT, bx, by) => [bx + .55 * Math.sin(f * 2.4) - .25 * f, by - hT * f];
/* UNA HOJA DE CLAVEL (lanceolada, estrecha): desde (x0, y0), con ángulo an (con la vertical: + a la derecha) que se vence `cv` hacia la punta;
   `corte` (0…1: muñón cortado ahí con la media luna del mordisco: las dos muescas de los dientes). Pinta el camino; devuelve el contorno del corte */
function cosHojaPathMQ(g, x0, y0, an, cv, L, w, corte) { const N = 9, P = [[x0, y0]], A = [an]; for (let j = 0; j < N; j++) { const a = an + cv * (j + .5) / N, p = P[j]; P.push([p[0] + Math.sin(a) * L / N, p[1] - Math.cos(a) * L / N]); A.push(an + cv * (j + 1) / N); }
  const at = f => { const q = clamp(f) * N, j = Math.min(N - 1, Math.floor(q)), e = q - j; return [lerp(P[j][0], P[j + 1][0], e), lerp(P[j][1], P[j + 1][1], e), lerp(A[j], A[j + 1], e)]; };
  const hw = f => w * .5 * Math.pow(Math.sin(PI * Math.pow(clamp(f), .72)), .85), ed = (f, sg) => { const [px, py, a] = at(f), h = hw(f) * sg; return [px + Math.cos(a) * h, py + Math.sin(a) * h]; };
  g.beginPath(); g.moveTo(x0, y0);
  if (corte == null) { for (let j = 1; j <= 12; j++) { const e = ed(j / 12, 1); g.lineTo(e[0], e[1]); } for (let j = 11; j >= 1; j--) { const e = ed(j / 12, -1); g.lineTo(e[0], e[1]); } g.closePath(); return null; }
  const c = clamp(corte, .08, 1), n = Math.max(2, Math.round(c * 12)); for (let j = 1; j <= n; j++) { const e = ed(j / n * c, 1); g.lineTo(e[0], e[1]); }
  /* la media luna: entra hacia la base, con las dos muescas de los incisivos */ const hc = Math.max(hw(c), w * .2), M = []; for (let m = 0; m <= 10; m++) { const v = 1 - 2 * m / 10, hondo = (.42 * (1 - v * v) + .1 * Math.abs(Math.sin(v * PI))) * w * 1.1, [px, py, a] = at(c), bx = px - Math.sin(a) * hondo, by = py + Math.cos(a) * hondo; M.push([bx + Math.cos(a) * hc * v, by + Math.sin(a) * hc * v]); }
  for (const p of M) g.lineTo(p[0], p[1]); for (let j = n; j >= 1; j--) { const e = ed(j / n * c, -1); g.lineTo(e[0], e[1]); } g.closePath(); return M; }
/* LA MACETA DEL ESQUEJE (ver la cabecera) */
function macetaMQ(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, t = o.t ?? T_TP, hp = o.plato === false ? 0 : 1.2, hT = 15, lado = (o.lado ?? 1) < 0 ? -1 : 1, E = cosEsqMQ(t, o), vivas = COS_VIVAS_MQ[E.i];
  const bx = 1.1, by = -12.5, sueloY = -hp - 12.5, top0 = E.i >= 4 ? .84 : 1;
  /* lo que se mueve: el temblor de las que se van a comer (tres décimas antes) y el cabeceo del tallo después */
  const aB = E.tb == null ? 9 : t - E.tb, tira = E.tn != null && E.tn - t < .32 && E.tn - t > 0 ? 1 - (E.tn - t) / .32 : 0, vanse = tira > 0 ? COS_VIVAS_MQ[E.i].filter(h => !COS_VIVAS_MQ[Math.min(4, E.i + 1)].includes(h)) : [];
  const cab = cosMuelleMQ(aB, .16 * lado, 12, 2.6) + tira * .05 * lado;
  const R = { top: cosPtMQ(x, Y, z, k, 0, sueloY), brote: cosPtMQ(x, Y, z, k, bx, -hp + by - hT * top0), hojas: E.hojas, migas: o.migas === false ? 0 : E.i };
  { const sig = COS_VIVAS_MQ[E.i].filter(h => !COS_VIVAS_MQ[Math.min(4, E.i + 1)].includes(h)), h = sig.length ? COS_HOJA_MQ[sig[0]] : null, p = cosTalloPtMQ(h ? h[0] : top0, hT, bx, by); R.punta = cosPtMQ(x, Y, z, k, p[0] + (h ? h[1] * h[2] * .5 : 0), -hp + p[1] - (h ? 1.5 : 0)); }
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.12, .9 / u), fino = o.fino ?? u / U > 5, osc = 'rgb(40,98,66)', claro = 'rgb(112,178,130)', luz = 'rgb(160,212,170)', herida = 'rgb(204,232,170)', wk = fino ? 1.3 : 2.5, olw = fino ? Math.max(lw, .16) : Math.max(lw * 1.4, .32);
    cosBarroMQ(g, u, 1, hp, fino);
    /* las migas que han caído al plato (las de todos los mordiscos que ya han pasado), del lado del conejo */
    if (R.migas && hp) { g.save(); g.fillStyle = 'rgb(96,160,104)'; for (let j = 0; j < R.migas * 4; j++) { const sx = lado * (5.4 + hsh(j, 61) * 2.6), sy = -.3 + (hsh(j, 62) - .5) * .8; if (aB < .55 && j >= (R.migas - 1) * 4) continue; g.fillRect(sx, sy, Math.max(.4, 1.3 / u), Math.max(.3, 1 / u)); } g.restore(); }
    /* la tablilla */ if (o.etiqueta !== false) { g.save(); g.translate(-5, -12.3); g.rotate(-.16); g.fillStyle = 'rgb(240,232,208)'; g.beginPath(); g.moveTo(-1.5, -7.4); g.lineTo(1.5, -7.4); g.lineTo(1.5, -1.2); g.lineTo(0, .5); g.lineTo(-1.5, -1.2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,100,70,.7)'; g.lineWidth = lw; g.stroke();
      if (fino) { g.rotate(-PI / 2); g.fillStyle = 'rgb(60,62,74)'; g.font = '700 2.3px "Caveat", cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.etiqueta ?? 'clavel', 4.2, .1, 5.6); } else { g.fillStyle = 'rgba(60,62,74,.7)'; g.fillRect(-.3, -6.6, .6, 4.6); } g.restore(); }
    /* el esqueje: todo cabecea desde la tierra; de lejos, un poco más grande (si no, no se leen los estados) */ g.save(); g.translate(bx, by); g.rotate(cab); if (!fino) g.scale(1.3, 1.3); g.translate(-bx, -by);
    const pal = E.i >= 4, cTallo = pal ? 'rgb(150,150,92)' : osc, cTalloC = pal ? 'rgb(196,190,128)' : claro;
    /* el tallo */ { g.strokeStyle = 'rgba(24,40,30,.85)'; g.lineCap = 'round'; g.lineWidth = (fino ? .72 : 1.3) + olw; g.beginPath(); for (let j = 0; j <= 12; j++) { const p = cosTalloPtMQ(j / 12 * top0, hT, bx, by); j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); g.strokeStyle = cTallo; g.lineWidth = fino ? .72 : 1.3; g.stroke(); if (fino) { g.strokeStyle = cTalloC; g.lineWidth = .26; g.stroke(); }
      /* la punta comida: la media luna arriba, el corte claro */ if (pal) { const p = cosTalloPtMQ(top0, hT, bx, by), r = fino ? .55 : .8; g.fillStyle = herida; g.beginPath(); g.ellipse(p[0], p[1], r, r * .55, -.2, 0, TAU); g.fill(); g.strokeStyle = 'rgba(24,40,30,.8)'; g.lineWidth = olw * .7; g.beginPath(); g.arc(p[0] - r * .4, p[1] - r * .9, r * .85, .3, PI - .3); g.stroke(); g.beginPath(); g.arc(p[0] + r * .5, p[1] - r * .9, r * .7, .3, PI - .3); g.stroke(); } }
    /* las hojas: las que quedan, enteras; las comidas, su muñón con el mordisco */
    for (const id of Object.keys(COS_HOJA_MQ)) { const [f, sg, L0, w0, an0, cv] = COS_HOJA_MQ[id], viva = vivas.includes(id), punta = id[0] === 'T'; if (!viva && (punta || E.i === 0 || !fino)) continue; if (f > top0 + .01) continue;
      const p = cosTalloPtMQ(f, hT, bx, by), tiembla = vanse.includes(id) ? tira * (.3 + .15 * Math.sin(t * 70)) * lado : 0, an = sg * an0 + tiembla + (viva ? Math.sin(t * 1.3 + f * 5) * .025 : 0), L = L0 * (fino ? 1 : 1.12), w = w0 * wk * (viva ? 1 : (fino ? 1 : .8));
      const M = cosHojaPathMQ(g, p[0], p[1], an, sg * cv, L, w, viva ? null : pal ? .14 : (fino ? .3 : .2)); g.fillStyle = !viva && pal ? cTalloC : claro; g.fill(); g.strokeStyle = 'rgba(24,40,30,.85)'; g.lineWidth = olw; g.stroke();
      if (viva && fino) { g.strokeStyle = luz; g.lineWidth = .14; g.beginPath(); g.moveTo(p[0], p[1]); const a2 = an + sg * cv * .5; g.quadraticCurveTo(p[0] + Math.sin(an) * L * .5, p[1] - Math.cos(an) * L * .5, p[0] + Math.sin(a2) * L * .9, p[1] - Math.cos(a2) * L * .9); g.stroke(); }
      if (M) { /* el borde del corte, verde claro: se ve que está recién mordido */ g.strokeStyle = herida; g.lineWidth = fino ? .2 : olw; g.beginPath(); M.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); } }
    g.restore();
    /* las migas del mordisco: saltan de la hoja hacia el conejo y caen al plato */
    if (aB < .9 && E.ip < E.i) { const fue = COS_VIVAS_MQ[E.ip].filter(h => !vivas.includes(h)); g.fillStyle = 'rgb(116,184,124)';
      fue.forEach((id, n) => { const [f, sg, L0] = COS_HOJA_MQ[id], p = cosTalloPtMQ(f, hT, bx, by), o0 = [p[0] + sg * L0 * .45, p[1] - L0 * .35]; for (let j = 0; j < 9; j++) { const s = j + n * 9, vx = lado * (8 + hsh(s, 71) * 16), vy = -(6 + hsh(s, 72) * 12), q = Math.min(aB, .55), xx = o0[0] + vx * q * .7, yy = o0[1] + vy * q + 60 * q * q, fy = -.3;
          const enPlato = yy > fy, fy2 = Math.abs(xx) < 8.4 ? fy : hp - .2; g.globalAlpha = (o.a ?? 1) * (aB > .55 ? 1 - (aB - .55) / .35 : 1); const sz = Math.max(.35, (fino ? .5 : .8) * (.6 + hsh(s, 73))); g.fillRect(xx, enPlato ? fy2 : yy, sz, sz * .8); } }); g.globalAlpha = o.a ?? 1; } });
  return R; }

/* ===================================================================== LA UTILERÍA ===================================================================== */
/* LA MALETA (ver la cabecera) */
function maletaMQ(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, t = o.t ?? T_TP, mo = clamp(cosOpMT(o.mojada, 0)), R = { asa: cosPtMQ(x, Y, z, k, 0, -27) };
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.12, .9 / u), W2 = 17, Hh = 24, cuero = mixc([168, 110, 64], [96, 62, 38], mo * .7), osc = shc(cuero, -.35), K = 'rgba(30,20,16,.85)';
    g.fillStyle = 'rgba(30,22,26,.3)'; g.beginPath(); g.ellipse(1, .4, W2 + 2, 2.2, 0, 0, TAU); g.fill();
    /* el asa */ g.strokeStyle = K; g.lineWidth = 2.3; g.beginPath(); g.moveTo(-5, -Hh); g.bezierCurveTo(-5, -Hh - 4.6, 5, -Hh - 4.6, 5, -Hh); g.stroke(); g.strokeStyle = cssc(shc(cuero, -.12)); g.lineWidth = 1.5; g.stroke();
    g.fillStyle = cssc(osc); g.fillRect(-6.4, -Hh - .8, 2.6, 1.6); g.fillRect(3.8, -Hh - .8, 2.6, 1.6);
    /* el cuerpo */ const gr = g.createLinearGradient(0, -Hh, 0, 0); gr.addColorStop(0, cssc(shc(cuero, .1))); gr.addColorStop(1, cssc(shc(cuero, -.14))); g.fillStyle = gr; g.beginPath(); g.roundRect(-W2, -Hh, 2 * W2, Hh, 1.6); g.fill(); g.strokeStyle = K; g.lineWidth = lw * 1.4; g.stroke();
    /* la junta de la tapa, a dos tercios */ const yj = -Hh * .66; g.strokeStyle = cssc(osc); g.lineWidth = .7; g.beginPath(); g.moveTo(-W2, yj); g.lineTo(W2, yj); g.stroke(); g.strokeStyle = 'rgba(255,230,190,.25)'; g.lineWidth = .3; g.beginPath(); g.moveTo(-W2, yj + .5); g.lineTo(W2, yj + .5); g.stroke();
    /* las correas y los cierres */ for (const sx of [-1, 1]) { g.fillStyle = cssc(shc(cuero, -.22)); g.fillRect(sx * 9.5 - 1.3, -Hh, 2.6, Hh); g.fillStyle = 'rgb(206,176,96)'; g.fillRect(sx * 9.5 - 1.6, yj - 1.2, 3.2, 2.4); g.fillStyle = 'rgba(80,60,20,.7)'; g.fillRect(sx * 9.5 - .5, yj - .5, 1, 1); }
    /* las cantoneras */ g.fillStyle = cssc(shc(cuero, -.4)); for (const [cx, cy, a] of [[-W2, -Hh, 0], [W2, -Hh, PI / 2], [W2, 0, PI], [-W2, 0, -PI / 2]]) { g.save(); g.translate(cx, cy); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.lineTo(3.4, 0); g.quadraticCurveTo(.5, .5, 0, 3.4); g.closePath(); g.fill(); g.restore(); }
    /* la pegatina de Rejilla: gris, con su cuadrícula, medio despegada */ g.save(); g.translate(-3.5, -7.2); g.rotate(-.08); g.fillStyle = 'rgb(214,216,222)'; g.fillRect(-4.6, -3, 9.2, 6); g.strokeStyle = 'rgba(80,84,96,.6)'; g.lineWidth = .18; g.beginPath(); for (let i = -4; i <= 4; i += 1.6) { g.moveTo(i, -2.6); g.lineTo(i, -.4); } for (let j = -2.6; j <= -.4; j += .7) { g.moveTo(-4.2, j); g.lineTo(4.2, j); } g.stroke();
      if (u / U > 4) { g.fillStyle = 'rgb(60,62,74)'; g.font = '700 1.25px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('CIUDAD REJILLA', 0, 1.5, 8.6); } else { g.fillStyle = 'rgba(60,62,74,.6)'; g.fillRect(-3.6, .9, 7.2, .7); } g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.moveTo(4.6, -3); g.lineTo(4.6, -1.6); g.lineTo(3.4, -3); g.closePath(); g.fill(); g.restore();
    /* el pelo, que asoma por la junta: tampoco cierra */ if (o.pelo !== false) { for (let i = 0; i < 5; i++) { const px = -13 + i * 6.4 + hsh(i, 21) * 2, sw = Math.sin(t * 1.4 + i * 1.9) * .5; for (let j = 0; j < 9; j++) { const L = 2.2 + hsh(i * 9 + j, 22) * 3, an = -1.4 + j * .35 + (hsh(i * 9 + j, 23) - .5) * .4; g.strokeStyle = j % 3 === 1 ? 'rgb(220,170,112)' : (j % 3 ? 'rgb(250,244,230)' : 'rgb(236,224,200)'); g.lineWidth = .9; g.beginPath(); g.moveTo(px, yj); g.quadraticCurveTo(px + Math.sin(an) * L * .6 + sw, yj - Math.cos(an) * L * .5, px + Math.sin(an) * L + sw * 1.4, yj - Math.cos(an) * L * .8); g.stroke(); } } }
    /* mojada: brillo de agua y gotas que caen del canto */ if (mo > .02) { g.fillStyle = `rgba(220,236,250,${.3 * mo})`; g.fillRect(-W2 + 1, -Hh + 1, 2 * W2 - 2, 1.2); for (let i = 0; i < 4; i++) { const ph = ((t * .9 + hsh(i, 24)) % 1 + 1) % 1, gx = -12 + i * 8; g.fillStyle = `rgba(206,228,248,${.85 * mo * (1 - ph)})`; g.beginPath(); g.ellipse(gx, ph * 6, .45, .7, 0, 0, TAU); g.fill(); } } });
  return R; }
/* LA LLAVE DEL LOCAL (ver la cabecera) */
function llaveMQ(x, y, z, o = {}) { const k = o.k ?? 1, t = o.t ?? T_TP;
  cosEnMT(x, y || 0, z, { ...o, rot: o.rot ?? 0 }, (g, u) => { const lw = Math.max(.12, .9 / u), hierro = 'rgb(66,64,70)', luz = 'rgba(200,204,214,.75)', K = 'rgba(16,16,20,.9)';
    /* la etiqueta, colgando del ojo por un cordel (cuelga hacia abajo aunque la llave gire) */ if (o.etiqueta !== false) { g.save(); g.rotate(-(o.rot ?? 0) + Math.sin(t * 2.1) * .12); g.strokeStyle = 'rgb(220,206,170)'; g.lineWidth = .3; g.beginPath(); g.moveTo(0, 2.4); g.lineTo(-.6, 6.4); g.stroke(); g.translate(-.6, 6.4); g.rotate(.12); g.fillStyle = 'rgb(210,180,128)'; g.beginPath(); g.moveTo(-1.6, 0); g.lineTo(1.6, 0); g.lineTo(2.6, 1.2); g.lineTo(2.6, 5.6); g.lineTo(-2.6, 5.6); g.lineTo(-2.6, 1.2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(110,80,40,.8)'; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgb(120,96,60)'; g.beginPath(); g.arc(0, .9, .35, 0, TAU); g.fill();
      if (u / U > 4) { g.rotate(-PI / 2); g.fillStyle = 'rgb(40,40,60)'; g.font = '700 1.7px "Caveat", cursive'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.etiqueta ?? 'LOCAL', -3.4, 0, 4.4); } g.restore(); }
    /* el ojo: un anillo trebolado */ g.fillStyle = hierro; g.beginPath(); for (let i = 0; i < 3; i++) { const a = -PI / 2 + i * TAU / 3 + PI; g.moveTo(Math.cos(a) * 1.7 + 2.1, Math.sin(a) * 1.7); g.arc(Math.cos(a) * 1.7, Math.sin(a) * 1.7, 2.1, 0, TAU); } g.fill(); g.strokeStyle = K; g.lineWidth = lw * 1.2; g.stroke();
    g.fillStyle = 'rgb(28,26,30)'; g.beginPath(); g.arc(0, 0, 1.5, 0, TAU); g.fill();
    /* la tija y el paletón con sus dientes */ g.fillStyle = hierro; g.fillRect(2.6, -.75, 18.4, 1.5); g.fillRect(3.2, -1.1, 1.2, 2.2); g.fillRect(5.4, -1.0, .8, 2.0); g.beginPath(); g.moveTo(16.2, .7); g.lineTo(21, .7); g.lineTo(21, 4.6); g.lineTo(20, 4.6); g.lineTo(20, 3.2); g.lineTo(19, 3.2); g.lineTo(19, 4.8); g.lineTo(17.6, 4.8); g.lineTo(17.6, 3); g.lineTo(16.2, 3); g.closePath(); g.fill();
    g.strokeStyle = K; g.lineWidth = lw; g.strokeRect(2.6, -.75, 18.4, 1.5); g.fillStyle = luz; g.fillRect(3, -.62, 17.6, .36); g.beginPath(); g.arc(-.6, -2.2, .7, 0, TAU); g.fill();
    /* el destello */ if (o.destello != null) { const a = t - o.destello; if (a >= 0 && a < .6) { const e = Math.sin(a / .6 * PI), r = 3.4 * e; g.fillStyle = `rgba(255,255,240,${.95 * e})`; g.beginPath(); g.moveTo(9, -r - .6); g.lineTo(9.4, -.4); g.lineTo(9 + r, 0); g.lineTo(9.4, .4); g.lineTo(9, r + .6); g.lineTo(8.6, .4); g.lineTo(9 - r, 0); g.lineTo(8.6, -.4); g.closePath(); g.fill(); } } }); }
/* LA TARTERA DE ROSA (ver la cabecera) */
function tarteraMQ(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, ab = clamp(cosOpMT(o.abierta, 1)), nl = clamp(Math.round(o.lechuga ?? 2), 0, 2), R = { dentro: cosPtMQ(x, Y, z, k, 0, -5) };
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.12, .9 / u), alu = [196, 200, 206], K = 'rgba(40,44,54,.8)';
    g.fillStyle = 'rgba(30,22,26,.28)'; g.beginPath(); g.ellipse(.8, .4, 11.5, 2, 0, 0, TAU); g.fill();
    /* la tapa, detrás: abierta, de pie */ if (ab > .02) { g.save(); g.translate(0, -5.6); g.scale(1, ab); const gt = g.createLinearGradient(-10, 0, 10, 0); gt.addColorStop(0, cssc(shc(alu, -.18))); gt.addColorStop(.4, cssc(shc(alu, .2))); gt.addColorStop(1, cssc(shc(alu, -.25))); g.fillStyle = gt; g.beginPath(); g.roundRect(-10, -6.8, 20, 6.8, 2.4); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-8.6, -5.9, 17.2, .5); g.restore(); }
    /* la comida */ if (ab > .3) { g.save(); g.beginPath(); g.rect(-9.6, -12, 19.2, 6.8); g.clip();
      if (o.tortilla !== false) { g.fillStyle = 'rgb(236,196,92)'; g.beginPath(); g.moveTo(1, -5.4); g.lineTo(8.4, -5.4); g.lineTo(6.6, -9.4); g.closePath(); g.fill(); g.fillStyle = 'rgb(196,140,56)'; g.fillRect(1, -5.9, 7.4, .6); g.fillStyle = 'rgba(255,240,190,.5)'; g.fillRect(4, -7.6, 1, .5); }
      g.fillStyle = 'rgb(214,44,40)'; g.beginPath(); g.arc(-1.4, -6.6, 1.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(-1.9, -7.2, .45, 0, TAU); g.fill(); g.fillStyle = 'rgb(60,130,50)'; g.fillRect(-1.6, -8.3, .5, .6);
      for (let i = 0; i < nl; i++) { const cx = -6.2 + i * 2.4, cy = -6; g.fillStyle = i ? 'rgb(150,206,92)' : 'rgb(118,186,74)'; g.beginPath(); for (let j = 0; j <= 14; j++) { const a = PI + j / 14 * PI, r = 3.1 + Math.sin(j * 2.6) * .45; j ? g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.2) : g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.2); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(40,100,40,.6)'; g.lineWidth = lw * .8; g.stroke(); g.strokeStyle = 'rgba(230,250,200,.6)'; g.lineWidth = .2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + .4, cy - 3.2); g.stroke(); }
      g.restore(); }
    /* la caja */ const gc = g.createLinearGradient(0, -6, 0, 0); gc.addColorStop(0, cssc(shc(alu, .15))); gc.addColorStop(1, cssc(shc(alu, -.22))); g.fillStyle = gc; g.beginPath(); g.moveTo(-10, -6); g.lineTo(10, -6); g.lineTo(9.4, -.8); g.quadraticCurveTo(9.2, 0, 8.4, 0); g.lineTo(-8.4, 0); g.quadraticCurveTo(-9.2, 0, -9.4, -.8); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-9.4, -5.6, 18.8, .4); g.fillStyle = 'rgba(60,64,74,.35)'; g.fillRect(-7, -3.2, 14, .3); /* los cierres */ g.fillStyle = cssc(shc(alu, -.3)); g.fillRect(-7.2, -6.6, 1.6, 2); g.fillRect(5.6, -6.6, 1.6, 2); });
  return R; }
/* LA HOJA DE LECHUGA CON SU HILO (ver la cabecera) */
function lechugaMQ(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, al = clamp(cosOpMT(o.alzada, 0)), R = { nudo: cosPtMQ(x, Y, z, k, -5.6, -.6 - al * 8) };
  /* el hilo: del nudo al otro cabo, con barriga si está flojo (en el mundo: la barriga cuelga hacia abajo) */
  if (o.hilo && z - CAM.z > 15) { const A = R.nudo, B = o.hilo, te = clamp(cosOpMT(o.tenso, 0)), d = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), sag = (1 - te) * Math.min(30, d * .22);
    ctx.save(); ctx.strokeStyle = 'rgba(250,250,244,.92)'; ctx.lineWidth = Math.max(1 / U, .28 * PS(A[2])); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 16; i++) { const f = i / 16, b = 4 * f * (1 - f), px = lerp(A[0], B[0], f), py = lerp(A[1], B[1], f) - sag * b, pz = lerp(A[2], B[2], f), p = PJ(px, -Math.max(0, py), pz); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    ctx.strokeStyle = 'rgba(60,60,60,.35)'; ctx.lineWidth = Math.max(.6 / U, .12 * PS(A[2])); ctx.stroke(); ctx.restore(); }
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.12, .9 / u), sq = lerp(.42, 1, al);
    g.fillStyle = `rgba(30,40,26,${.3 * (1 - al)})`; g.beginPath(); g.ellipse(.6, .3, 7, 1.5, 0, 0, TAU); g.fill(); g.save(); g.translate(0, -al * 8); if (o.rot) g.rotate(o.rot * (1 - al)); g.scale(1, sq);
    g.beginPath(); for (let j = 0; j <= 28; j++) { const a = j / 28 * TAU, rr = 6.2 + Math.sin(a * 7) * .55 + Math.sin(a * 13 + 1) * .3; const px = Math.cos(a) * rr * 1.05, py = Math.sin(a) * rr * .82 - 1; j ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath();
    const gr = g.createRadialGradient(-4, 0, .5, 0, -1, 7); gr.addColorStop(0, 'rgb(214,240,150)'); gr.addColorStop(.6, 'rgb(150,206,88)'); gr.addColorStop(1, 'rgb(96,170,64)'); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(46,104,40,.75)'; g.lineWidth = lw; g.stroke();
    g.strokeStyle = 'rgba(240,252,214,.85)'; g.lineWidth = .45; g.beginPath(); g.moveTo(-6, -.6); g.lineTo(5.6, -1.2); for (let i = 0; i < 4; i++) { const xx = -3.6 + i * 2.6; g.moveTo(xx, -.8); g.lineTo(xx + 1.8, -4.4 + (i % 2) * .5); g.moveTo(xx, -.8); g.lineTo(xx + 1.6, 2.6); } g.stroke(); g.restore(); });
  return R; }
/* LA REGADERA (ver la cabecera): el dibujo, en cm, con el origen en el gancho del asa; el cuerpo cuelga debajo */
function cosRegaderaMQ(g, u, lw, conAgua) { const verde = [86, 158, 108], K = 'rgba(24,46,32,.85)';
  /* el asa de arriba (la que se cuelga) */ g.strokeStyle = K; g.lineWidth = 2.1; g.beginPath(); g.moveTo(-6.4, 5.6); g.bezierCurveTo(-6.4, -.6, 6.4, -.6, 6.4, 5.6); g.stroke(); g.strokeStyle = cssc(verde); g.lineWidth = 1.4; g.stroke();
  /* el pitorro largo, con la alcachofa */ g.strokeStyle = K; g.lineWidth = 2.6; g.beginPath(); g.moveTo(6.5, 19.6); g.lineTo(23.4, 4.2); g.stroke(); g.strokeStyle = cssc(shc(verde, -.05)); g.lineWidth = 1.7; g.stroke(); g.strokeStyle = 'rgba(220,250,226,.4)'; g.lineWidth = .4; g.beginPath(); g.moveTo(7.2, 18.4); g.lineTo(22.8, 4.2); g.stroke();
  g.save(); g.translate(24.4, 3.2); g.rotate(-.83); g.fillStyle = cssc(shc(verde, -.15)); g.beginPath(); g.moveTo(-1.2, 1.1); g.lineTo(-1.2, -1.1); g.lineTo(1.6, -2.6); g.lineTo(1.6, 2.6); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgb(176,196,170)'; g.beginPath(); g.ellipse(1.6, 0, .55, 2.6, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(30,50,40,.7)'; for (let i = -2; i <= 2; i++) g.fillRect(1.45, i * .9 - .12, .3, .24); g.restore();
  /* el cuerpo */ const gr = g.createLinearGradient(-9, 0, 9, 0); gr.addColorStop(0, cssc(shc(verde, -.2))); gr.addColorStop(.35, cssc(shc(verde, .16))); gr.addColorStop(1, cssc(shc(verde, -.28))); g.fillStyle = gr; g.beginPath(); g.moveTo(-7.4, 5); g.lineTo(7.4, 5); g.lineTo(9, 23.6); g.quadraticCurveTo(9, 25, 7.6, 25); g.lineTo(-7.6, 25); g.quadraticCurveTo(-9, 25, -9, 23.6); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = lw * 1.3; g.stroke();
  g.fillStyle = cssc(shc(verde, -.32)); g.fillRect(-8.2, 13.4, 16.8, .9); g.fillRect(-8.8, 21.8, 17.8, .9); g.fillStyle = 'rgba(230,255,236,.35)'; g.fillRect(-4.6, 6.4, 1.2, 16.4);
  /* la boca de arriba: el agua dentro */ g.fillStyle = cssc(shc(verde, -.4)); g.beginPath(); g.ellipse(0, 5, 7.4, 1.4, 0, 0, TAU); g.fill(); if (conAgua) { g.fillStyle = 'rgba(150,200,236,.85)'; g.beginPath(); g.ellipse(0, 5.4, 6.2, 1, 0, 0, TAU); g.fill(); } }
function regaderaMQ(t, x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, colg = o.colgada ?? Y > 10, lado = (o.lado ?? 1) < 0 ? -1 : 1, a = o.cae == null ? -1 : t - o.cae, hay = o.agua !== false;
  /* dónde está y cómo está girada: colgada, se mece; con o.cae, se descuelga, vuela en arco dando la vuelta y se queda boca abajo encima de o.sobre */
  const S = o.sobre || [x + lado * 40, 0, z], vuelo = .62, tir = .16; let px = x, py = Y, pz = z, th = colg ? Math.sin(t * 1.7) * .03 : 0, encima = false;
  if (!colg) { py = Y + 25 * k; th = 0; }
  if (colg && a >= 0) { if (a < tir) th = lado * .5 * sm(a / tir);
    else if (a < tir + vuelo) { const q = (a - tir) / vuelo, e = sm(q), yS = S[1] - 4 * k, apex = Math.max(Y, yS) + 36 * k; px = lerp(x, S[0], e); pz = lerp(z, S[2], e); py = lerp(Y, yS, e) + 4 * q * (1 - q) * (apex - lerp(Y, yS, .5)); th = lado * lerp(.5, PI, sm(clamp(q * 1.25))); }
    else { encima = true; px = S[0]; pz = S[2]; const ab = a - tir - vuelo; py = S[1] - 4 * k + Math.max(0, Math.sin(ab * 10) * 2.2 * Math.exp(-ab * 5)) * k; th = lado * (PI + cosMuelleMQ(ab, .18, 14, 4)); } }
  const rot = (lx, ly) => [lx * Math.cos(th) - ly * Math.sin(th), lx * Math.sin(th) + ly * Math.cos(th)], mw = (lx, ly) => { const r = rot(lado * lx, ly); return [px + r[0] * k, py - r[1] * k, pz]; };
  const R = { x: px, y: py, z: pz, asa: mw(0, 0), boca: mw(0, 5), cae: a >= 0 };
  /* el agua: el chorro mientras vuela (sale por la boca, que ya mira abajo), la cascada por quien está debajo y el charco */
  if (hay && a > tir + vuelo * .35 && z - CAM.z > 15) { const ab = a - tir - vuelo, cu = o.cuerpo != null ? o.cuerpo * k : S[1], gota = (gx, gy, gz, r, al) => { const q = toPx(PJ(gx, -gy, gz)), s = PS(gz) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(196,226,250,${al})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], Math.max(.8, r * s), Math.max(1.2, r * 1.9 * s), 0, 0, TAU); ctx.fill(); ctx.restore(); };
    const fuerza = ab < 0 ? 1 : clamp(1 - (ab - .6) / 1.6), goteo = ab > 2.2 && ab < 7;
    if (fuerza > .02) { for (let i = 0; i < 26; i++) { const ph = ((t * 2.3 + hsh(i, 31)) % 1 + 1) % 1, dx = (hsh(i, 32) - .5) * 26 * k * (.4 + ph), h = S[1] - ph * ph * (cu + 6 * k), ok = h > 0; if (ok && i < 26 * fuerza && (ab > -.05 || ph < .3)) gota(S[0] + dx, h, S[2] - 3 * k, .5 + hsh(i, 33) * .5, .8 * (1 - ph * .5)); }
      /* la sábana de agua que resbala por delante (cuando ya está encima) */ if (ab > -.05) { const q0 = toPx(PJ(S[0] - 16 * k, -S[1], S[2] - 3 * k)), q1 = toPx(PJ(S[0] + 16 * k, -Math.max(0, S[1] - cu), S[2] - 3 * k)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gw = ctx.createLinearGradient(0, q0[1], 0, q1[1]); gw.addColorStop(0, `rgba(190,224,250,${.4 * fuerza})`); gw.addColorStop(1, 'rgba(190,224,250,0)'); ctx.fillStyle = gw; for (let i = 0; i < 5; i++) { const sx = lerp(q0[0], q1[0], (i + .5) / 5) + Math.sin(t * 7 + i * 2) * 2, ww = Math.max(1, (q1[0] - q0[0]) * .05); ctx.fillRect(sx - ww / 2, q0[1], ww, (q1[1] - q0[1]) * (.6 + .4 * hsh(i, 34))); } ctx.restore(); } }
    if (goteo) for (let i = 0; i < 3; i++) { const ph = ((t * 1.6 + i * .37) % 1 + 1) % 1; gota(S[0] + (i - 1) * 9 * k, S[1] - ph * cu, S[2] - 3 * k, .55, .9 * (1 - ph)); }
    /* el charco, al pie */ const ch = clamp((ab + .3) / 1.2); if (ch > 0) { const P = poly3(Array.from({ length: 16 }, (_, j) => { const an = j / 16 * TAU, rr = (22 + 6 * Math.sin(an * 3 + 1)) * k * ch; return [S[0] + Math.cos(an) * rr * 1.4, -.3, S[2] - 6 * k + Math.sin(an) * rr * .6]; })); if (P) { ctx.fillStyle = 'rgba(120,150,180,.34)'; ctx.fill(P); ctx.strokeStyle = 'rgba(230,244,255,.4)'; ctx.lineWidth = Math.max(1 / U, .4 * PS(S[2])); ctx.stroke(P); } } }
  /* el chorro en el aire, mientras vuela boca abajo */ if (hay && a > tir && a < tir + vuelo + .15 && z - CAM.z > 15) { const B = R.boca; for (let i = 0; i < 12; i++) { const age = hsh(i, 41) * .3, p = [B[0] + (hsh(i, 42) - .5) * 8 * k, B[1] - 600 * age * age - 40 * age, B[2]]; if (p[1] < S[1] - 4) continue; const q = toPx(PJ(p[0], -p[1], p[2])), s = PS(p[2]) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(196,226,250,.85)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], Math.max(.8, .6 * s), Math.max(1.2, 1.3 * s), 0, 0, TAU); ctx.fill(); ctx.restore(); } }
  cosEnMT(px, py, pz, { ...o, rot: 0, flip: false, margen: 90 }, (g, u) => { const lw = Math.max(.12, .9 / u); if (!colg) { g.fillStyle = 'rgba(30,22,26,.28)'; g.beginPath(); g.ellipse(4, 25.4, 14, 2, 0, 0, TAU); g.fill(); g.translate(0, 0); }
    g.rotate(th); g.scale(lado, 1); cosRegaderaMQ(g, u, lw, hay && !(a > tir + vuelo * .5)); });
  return R; }
/* LA PALOMA, en pixel: los cuadros se pintan una vez (mira a la izquierda; 20 × 15 celdas de 1,6 cm; los pies, abajo, en la celda 7) */
const COS_PALOMA_MQ = { K: [44, 44, 56], G: [150, 154, 170], g: [112, 116, 134], L: [198, 200, 212], N: [84, 146, 118], P: [138, 96, 150], E: [236, 146, 40], B: [70, 64, 70], b: [214, 206, 200], w: [54, 54, 66], F: [222, 112, 116] };
const COS_PALOMA_FIL_MQ = ['....KKK.............', '...KGGGK............', '..KGEGGGK...........', '.BbKGGGGK...........', '...KNNNNK...........', '...KNPNPNK..........', '...KNNNGGKKKK.......', '...KGGGGGGLLLKKK....', '..KGGGGGGLwLLwLLKKK.', '..KGGGGGGGLLLLLggggK', '...KGGGGGGGgggggKKK.', '....KKGGGGGGgKKK....', '......KKKKKKK.......', '......F...F.........', '.....FF..FF.........'];
function cosPalomaSprMQ(fr) { const K = COS_MQ.paloma || (COS_MQ.paloma = {}); if (K[fr]) return K[fr]; const rows = COS_PALOMA_FIL_MQ.map(r => r.split('')), H0 = rows.length, Wd = 20, extra = 6, c = mk(Wd, H0 + extra * 2), g = c.getContext('2d');
  if (fr === 'arriba') { for (let y = 0; y < 6; y++) for (let x = 8 + y; x < 15 + Math.min(y, 2); x++) if (x < Wd) rows[y + 1][x] = (x === 8 + y || y === 0) ? 'K' : (y < 2 ? 'w' : 'L'); for (let y = 12; y < 15; y++) rows[y] = rows[y].map(ch => ch === 'F' ? '.' : ch); }
  if (fr === 'abajo') { for (let y = 15; y < 15 + 5; y++) { if (!rows[y]) rows[y] = Array(Wd).fill('.'); for (let x = 9; x < 15 - (y - 15); x++) rows[y][x] = (x === 9 || y === 19) ? 'K' : (y > 17 ? 'w' : 'L'); } for (let y = 12; y < 15; y++) rows[y] = rows[y].map(ch => ch === 'F' ? '.' : ch); }
  rows.forEach((r, y) => r.forEach((ch, x) => { const col = COS_PALOMA_MQ[ch]; if (!col) return; g.fillStyle = cssc(col); g.fillRect(x, y + extra, 1, 1); })); c.pie = [7.5, H0 + extra]; return K[fr] = c; }
function palomaMQ(t, x, y, z, o = {}) { const k = o.k ?? 1, sd = o.seed ?? 0, fl = o.flip ? -1 : 1, av = o.vuela == null ? -1 : t - o.vuela; let X = x, Y = y || 0, Z = z, fr = 'para', inc = 0;
  if (av >= 0) { const e = av; X = x - fl * (60 * e + 40 * e * e) * k; Y = (y || 0) + (90 * e + 80 * e * e) * k; Z = z + 30 * e; fr = Math.floor(av * 14) % 2 ? 'arriba' : 'abajo'; if (av < .12) { fr = 'para'; inc = -.2; Y = y || 0; } }
  else { const pi = clamp(cosOpMT(o.picotea, 0)); if (pi > 0) { const ph = ((t * .8 + hsh(sd, 3)) % 1 + 1) % 1; if (ph < .3 * pi) inc = Math.sin(ph / (.3 * pi) * PI) * .62; } if (o.anda) inc = Math.max(inc, Math.abs(Math.sin(t * 9 + sd)) * .12); }
  const R = { x: X, y: Y, z: Z }; if (Z - CAM.z < 20) return R; const C = cosPalomaSprMQ(fr), p = toPx(PJ(X, -Y, Z)), cel = Math.max(1, Math.round(1.6 * PS(Z) * U * k)); if (p[0] < -40 * cel || p[0] > W + 40 * cel || p[1] < -40 * cel || p[1] > H + 40 * cel) return R;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.imageSmoothingEnabled = false; if (av < 0 || av < .12) { ctx.fillStyle = 'rgba(30,24,34,.25)'; ctx.fillRect(Math.round(p[0] - 6 * cel), Math.round(p[1]), 12 * cel, Math.max(1, Math.round(cel * .6))); }
  ctx.translate(Math.round(p[0]), Math.round(p[1])); ctx.scale(fl, 1); if (inc) ctx.rotate(-inc); ctx.drawImage(C, -C.pie[0] * cel, -C.pie[1] * cel, C.width * cel, C.height * cel); ctx.restore(); T0(); return R; }
/* LA ESCALERITA DE TIJERA (ver la cabecera): de madera, en 3D (los largueros, los peldaños y las patas de atrás) */
function escaleraMQ(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, al = (o.alto ?? 150) * k, w0 = 22 * k, w1 = 15 * k, zb = z + 34 * k, n = Math.max(2, Math.floor(al / (30 * k))), R = { peldanos: [], arriba: [x, Y + al, z + 6 * k], alto: al };
  for (let i = 1; i <= n; i++) { const h = Y + al * i / (n + .35); R.peldanos.push([x, i === n ? Y + al : h, z + (al * i / (n + .35)) * .1]); }
  if (z - CAM.z < 20) return R; const mad = [214, 182, 132], osc = shc(mad, -.3), K = 'rgba(50,34,20,.8)', P = (px, h, pz) => [px, -h, pz], quad = (pts, col, borde) => { const Q = poly3(pts); if (!Q) return; ctx.fillStyle = cssc(col); ctx.fill(Q); if (borde) { ctx.strokeStyle = K; ctx.lineWidth = Math.max(.7 / U, .45 * PS(z)); ctx.stroke(Q); } };
  const ztop = z + al * .1, lar = (sx, zz0, zz1, hh, col) => { const a0 = x + sx * w0, a1 = x + sx * w1, g = 2.6 * k * sx; quad([P(a0 - g, Y, zz0), P(a0 + g * .2, Y, zz0), P(a1 + g * .2, hh, zz1), P(a1 - g, hh, zz1)], col, true); };
  sombraContacto(x - w0 - 4, x + w0 + 4, z - 4, zb + 4, { r: 8, a: .32 });
  /* las patas de atrás (más oscuras) */ lar(-1, zb, ztop, al - 4 * k, shc(osc, -.1)); lar(1, zb, ztop, al - 4 * k, shc(osc, -.1)); quad([P(x - w0 * .9, Y + al * .45, zb - (zb - ztop) * .45), P(x + w0 * .9, Y + al * .45, zb - (zb - ztop) * .45), P(x + w0 * .9, Y + al * .45 + 2 * k, zb - (zb - ztop) * .45), P(x - w0 * .9, Y + al * .45 + 2 * k, zb - (zb - ztop) * .45)], shc(osc, -.15));
  /* los peldaños */ for (let i = 1; i < n; i++) { const f = i / (n + .35), hh = Y + al * f, ww = lerp(w0, w1, f), zz = z + al * f * .1; quad([P(x - ww, hh, zz), P(x + ww, hh, zz), P(x + ww, hh - 3 * k, zz), P(x - ww, hh - 3 * k, zz)], shc(mad, -.08), true); quad([P(x - ww, hh, zz), P(x + ww, hh, zz), P(x + ww, hh, zz + 7 * k), P(x - ww, hh, zz + 7 * k)], shc(mad, .12)); }
  /* los largueros de delante y la meseta de arriba */ lar(-1, z, ztop, al, mad); lar(1, z, ztop, al, mad); quad([P(x - w1 - 2 * k, Y + al, ztop - 2 * k), P(x + w1 + 2 * k, Y + al, ztop - 2 * k), P(x + w1 + 2 * k, Y + al, ztop + 12 * k), P(x - w1 - 2 * k, Y + al, ztop + 12 * k)], shc(mad, .18), true); quad([P(x - w1 - 2 * k, Y + al, ztop - 2 * k), P(x + w1 + 2 * k, Y + al, ztop - 2 * k), P(x + w1 + 2 * k, Y + al - 3 * k, ztop - 2 * k), P(x - w1 - 2 * k, Y + al - 3 * k, ztop - 2 * k)], shc(mad, -.05), true);
  /* unas gotas de pintura vieja */ for (let i = 0; i < 5; i++) { const f = hsh(i, 91), q = toPx(PJ(x + (hsh(i, 92) - .5) * 2 * lerp(w0, w1, f), -(Y + al * f), z + al * f * .1)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = i % 2 ? 'rgba(250,248,240,.8)' : 'rgba(200,48,44,.7)'; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(.8, .7 * PS(z) * U), 0, TAU); ctx.fill(); ctx.restore(); }
  return R; }
/* LA BROCHA (ver la cabecera): en su bote, las cerdas dentro de la pintura y el mango fuera */
function cosBrochaMQ(g, lw, pin, K) { g.fillStyle = 'rgb(170,104,58)'; g.beginPath(); g.roundRect(-1, -10, 2, 10.6, .9); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke(); g.fillStyle = 'rgba(255,220,180,.4)'; g.fillRect(-.6, -9.4, .4, 8.4);
  g.fillStyle = 'rgb(186,190,198)'; g.fillRect(-1.9, -12.5, 3.8, 3.2); g.strokeStyle = K; g.strokeRect(-1.9, -12.5, 3.8, 3.2); g.fillStyle = 'rgba(80,84,94,.6)'; g.fillRect(-1.9, -11.3, 3.8, .3);
  g.fillStyle = 'rgb(60,48,40)'; g.beginPath(); g.moveTo(-2, -12.5); g.lineTo(2, -12.5); g.lineTo(1.7, -17); g.quadraticCurveTo(0, -17.8, -1.7, -17); g.closePath(); g.fill(); g.fillStyle = cssc(pin); g.beginPath(); g.moveTo(-1.9, -15); g.lineTo(1.9, -15); g.lineTo(1.7, -17); g.quadraticCurveTo(0, -17.8, -1.7, -17); g.closePath(); g.fill(); }
function brochaMQ(x, y, z, o = {}) { const k = o.k ?? 1, pin = o.pintura || [244, 236, 214], bote = !!o.bote, rot = o.rot ?? 0, Y = y || 0, hB = 10;
  const R = { punta: bote ? cosPtMQ(x, Y, z, k, 2.2, -hB - 9) : cosPtMQ(x, Y, z, k, Math.sin(rot) * 17, -Math.cos(rot) * 17) };
  cosEnMT(x, Y, z, { ...o, rot: 0 }, (g, u) => { const lw = Math.max(.12, .9 / u), K = 'rgba(30,24,20,.85)';
    if (!bote) { g.rotate(rot); cosBrochaMQ(g, lw, pin, K); return; }
    g.fillStyle = 'rgba(30,22,26,.28)'; g.beginPath(); g.ellipse(.8, .4, 7.6, 1.6, 0, 0, TAU); g.fill();
    /* la pintura, la brocha metida (cabeza abajo) y el bote por delante */ g.fillStyle = cssc(shc(pin, -.08)); g.beginPath(); g.ellipse(0, -hB, 6, 1.2, 0, 0, TAU); g.fill();
    g.save(); g.translate(2.2, -hB - 9); g.rotate(PI - .2); cosBrochaMQ(g, lw, pin, K); g.restore();
    const gr = g.createLinearGradient(-6, 0, 6, 0); gr.addColorStop(0, 'rgb(150,154,162)'); gr.addColorStop(.4, 'rgb(220,224,230)'); gr.addColorStop(1, 'rgb(120,124,134)'); g.fillStyle = gr; g.beginPath(); g.moveTo(-6, -hB); g.ellipse(0, -hB, 6, 1.2, 0, PI, 0, true); g.lineTo(6, 0); g.ellipse(0, 0, 6, 1, 0, 0, PI); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke();
    g.fillStyle = cssc(pin, .95); g.beginPath(); g.moveTo(-5.9, -hB); g.lineTo(-4.4, -hB + .6); g.lineTo(-4.4, -hB + 3.6); g.quadraticCurveTo(-5.2, -hB + 4.6, -5.9, -hB + 3.4); g.closePath(); g.fill();
    g.fillStyle = 'rgb(200,48,44)'; g.fillRect(-6, -hB * .62, 12, 3); if (u / U > 4) { g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '700 1.5px "Space Mono", monospace'; g.textAlign = 'center'; g.fillText('ESMALTE', 0, -hB * .62 + 2.1, 10); } });
  return R; }
/* EL VASO CON GAS (ver la cabecera): el centro de la base, dónde está ahora y si ya se ha parado */
function cosDeslizaMQ(t, x, y, z, D) { const P = v => Array.isArray(v) ? v : [v, y, z], a = P(D.de ?? x), b = P(D.a ?? x), dist = Math.hypot(b[0] - a[0], b[2] - a[2]), T = D.dur ?? clamp(dist / 160, .55, 1.7), q = clamp((t - (D.t0 ?? 0)) / T), e = 1 - (1 - q) * (1 - q), dir = Math.sign(b[0] - a[0]) || 1;
  return { x: lerp(a[0], b[0], e), y: lerp(a[1], b[1], e), z: lerp(a[2], b[2], e), de: a, q, T, dir, v: t < (D.t0 ?? 0) ? 0 : 2 * (1 - q) * dist / T, parado: q >= 1, ap: t - (D.t0 ?? 0) - T }; }
function vasoBarMQ(x, y, z, o = {}) { const k = o.k ?? 1, t = o.t ?? T_TP, D = o.desliza ? cosDeslizaMQ(t, x, y || 0, z, o.desliza) : null, X = D ? D.x : x, Y = D ? D.y : (y || 0), Z = D ? D.z : z, gas = clamp(cosOpMT(o.gas, 1)), ll = clamp(o.lleno ?? .78), hV = 9.5;
  const R = { x: X, y: Y, z: Z, boca: [X, Y + hV * k, Z], parado: D ? D.parado : true };
  /* el rastro mojado en la barra */ if (D && t > (o.desliza.t0 ?? 0) && Z - CAM.z > 15) { const fade = D.parado ? clamp(1 - D.ap / 3) : 1; if (fade > .01) { const a = PJ(D.de[0], -(Y + .05), D.de[2]), b = PJ(X - D.dir * 3.5 * k, -(Y + .05), Z); ctx.save(); ctx.strokeStyle = `rgba(236,244,250,${.42 * fade})`; ctx.lineWidth = Math.max(.8 / U, 1.1 * PS(Z) * k); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); } }
  /* el agua se va hacia delante al frenar y chapotea al parar */ const incl = D ? (D.parado ? cosMuelleMQ(D.ap, .2, 11, 3.4) : .16 * (D.v > 0 ? 1 : 0)) * D.dir : 0, tamb = D && !D.parado && D.v > 0 ? Math.sin(t * 46) * .02 : 0;
  cosEnMT(X, Y, Z, { ...o, rot: tamb }, (g, u) => { const lw = Math.max(.12, .9 / u), yw = .9 + (hV - 1.4) * ll, rx = (yv) => lerp(3.4, 3.75, yv / hV);
    g.fillStyle = 'rgba(10,14,24,.35)'; g.beginPath(); g.ellipse(.5, .2, 4.6, 1.05, 0, 0, TAU); g.fill();
    const cuerpo = () => { g.beginPath(); g.moveTo(-3.75, -hV); g.lineTo(-3.4, -.4); g.quadraticCurveTo(-3.35, 0, -2.9, 0); g.lineTo(2.9, 0); g.quadraticCurveTo(3.35, 0, 3.4, -.4); g.lineTo(3.75, -hV); g.closePath(); };
    cuerpo(); g.fillStyle = 'rgba(170,226,244,.22)'; g.fill();
    /* el agua (azul claro), inclinada */ g.save(); cuerpo(); g.clip(); g.beginPath(); g.moveTo(-5, -yw + incl * 5); g.lineTo(5, -yw - incl * 5); g.lineTo(5, 0); g.lineTo(-5, 0); g.closePath(); const gw = g.createLinearGradient(0, -yw, 0, 0); gw.addColorStop(0, 'rgba(150,222,246,.72)'); gw.addColorStop(1, 'rgba(70,170,214,.8)'); g.fillStyle = gw; g.fill();
      /* las burbujas */ if (gas > 0) for (let i = 0; i < 16; i++) { const sp = .5 + hsh(i, 51) * .7, ph = ((t * sp + hsh(i, 52)) % 1 + 1) % 1, bx = (hsh(i, 53) - .5) * 5.6 + Math.sin(t * 3 + i) * .15, by = -1.6 - ph * (yw - 2); g.globalAlpha = (o.a ?? 1) * gas * (.5 + .5 * (1 - ph)); g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(bx, by, .16 + hsh(i, 54) * .2 + ph * .1, 0, TAU); g.fill(); }
      g.globalAlpha = o.a ?? 1; g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(-3.6, -hV, 1.6, hV); g.restore();
    /* el culo grueso */ g.save(); cuerpo(); g.clip(); g.fillStyle = 'rgba(200,240,252,.6)'; g.fillRect(-5, -1.3, 10, 1.3); g.restore();
    /* la superficie y lo que chispea */ g.fillStyle = 'rgba(214,246,255,.85)'; g.beginPath(); g.ellipse(0, -yw, rx(yw), .58, -incl * .26, 0, TAU); g.fill(); if (gas > 0) { for (let i = 0; i < 6; i++) { const ph = ((t * 2.6 + hsh(i, 55)) % 1 + 1) % 1; g.fillStyle = `rgba(255,255,255,${gas * (1 - ph)})`; g.fillRect((hsh(i, 56) - .5) * 5.4, -yw - .3 - ph * 1.6, Math.max(.16, .9 / u), Math.max(.16, .9 / u)); } }
    if (o.lenteja) { g.fillStyle = 'rgb(108,196,72)'; for (const [lx, ly] of [[-1.1, 0], [.9, .15], [.2, -.2]]) { g.beginPath(); g.ellipse(lx, -yw + ly, .62, .3, lx * .3, 0, TAU); g.fill(); } g.strokeStyle = 'rgba(30,90,30,.8)'; g.lineWidth = lw * .6; g.beginPath(); g.ellipse(-1.1, -yw, .62, .3, -.3, 0, TAU); g.stroke(); }
    /* el cristal por delante: canto oscuro (para el gris del bar) y brillos blancos */ cuerpo(); g.strokeStyle = 'rgba(20,40,56,.9)'; g.lineWidth = lw * 1.6; g.stroke(); g.strokeStyle = 'rgba(206,246,255,.95)'; g.lineWidth = lw * .8; g.stroke();
    g.strokeStyle = 'rgba(20,40,56,.8)'; g.lineWidth = lw * 1.3; g.beginPath(); g.ellipse(0, -hV, 3.75, .7, 0, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(240,252,255,.95)'; g.lineWidth = lw * .9; g.beginPath(); g.ellipse(0, -hV, 3.75, .7, 0, .1, PI - .1); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.moveTo(-2.9, -hV + 1.1); g.lineTo(-2.2, -hV + 1.1); g.lineTo(-1.95, -1.8); g.lineTo(-2.55, -1.8); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(2.2, -hV + 1.6, .42, hV - 3.6); });
  return R; }
/* EL AGAVE (ver la cabecera): las hojas [ángulo con la vertical, largo, ancho, delante (se pinta después)] */
const COS_AGAVE_MQ = [[-.16, 14.5, 3.2, 0], [.24, 14, 3.2, 0], [-.66, 13, 3.3, 0], [.72, 12.6, 3.3, 0], [-1.12, 11.4, 3.5, 1], [1.16, 11.6, 3.5, 1], [-.42, 11.2, 3.7, 1], [.46, 11.8, 3.7, 1], [.03, 9.8, 3.9, 1]];
function cosHojaAgaveMQ(g, an, L, w, lw, fino, frente, t) { const tip = [Math.sin(an) * L, -Math.cos(an) * L * (frente ? .86 : 1)], nx = Math.cos(an), ny = Math.sin(an), cv = Math.sin(an) * L * .1;
  const ed = (f, sg) => { const hw = w * .5 * (1 - f) * (f < .14 ? lerp(.75, 1, f / .14) : 1); return [tip[0] * f + nx * hw * sg + cv * f * f, tip[1] * f + ny * hw * sg + Math.abs(cv) * f * f * .4]; };
  g.beginPath(); g.moveTo(...ed(0, 1)); for (let j = 1; j <= 10; j++) g.lineTo(...ed(j / 10, 1)); for (let j = 10; j >= 0; j--) g.lineTo(...ed(j / 10, -1)); g.closePath();
  const gr = g.createLinearGradient(0, 0, tip[0], tip[1]); gr.addColorStop(0, frente ? 'rgb(132,184,166)' : 'rgb(92,140,128)'); gr.addColorStop(1, frente ? 'rgb(150,198,178)' : 'rgb(104,152,138)'); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(30,62,56,.9)'; g.lineWidth = lw; g.stroke();
  /* la huella pálida de la hoja de al lado (las agaves la tienen) */ if (fino) { g.strokeStyle = 'rgba(226,240,230,.5)'; g.lineWidth = .18; g.beginPath(); for (let j = 2; j <= 7; j++) { const a = ed(j / 10, .55); j === 2 ? g.moveTo(a[0], a[1]) : g.lineTo(a[0], a[1]); } g.stroke(); }
  /* los dientes de los bordes, rojizos */ g.fillStyle = 'rgb(122,52,40)'; for (let j = 1; j < 11; j++) for (const sg of [-1, 1]) { const f = j / 11.5, p = ed(f, sg), r = (fino ? .36 : .55) * (1 - f * .4); g.beginPath(); g.moveTo(p[0] - ny * 0 + nx * sg * r * 1.6 + Math.sin(an) * r * .6, p[1] + ny * sg * r * 1.6 - Math.cos(an) * r * .6); g.lineTo(p[0] - Math.sin(an) * r, p[1] + Math.cos(an) * r); g.lineTo(p[0] + Math.sin(an) * r, p[1] - Math.cos(an) * r); g.closePath(); g.fill(); }
  /* la espina de la punta */ const ex = tip[0] + cv, ey = tip[1] + Math.abs(cv) * .4, e2 = [ex + Math.sin(an) * .9, ey - Math.cos(an) * .9]; g.strokeStyle = 'rgb(84,34,28)'; g.lineWidth = fino ? .26 : .45; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - Math.sin(an) * .5, ey + Math.cos(an) * .5); g.lineTo(e2[0], e2[1]); g.stroke(); return e2; }
function agaveMQ(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, t = o.t ?? T_TP, hp = 1, s = .92, at = o.toca == null ? -1 : t - o.toca, sY = -hp - 12.5 * s, R = { top: cosPtMQ(x, Y, z, k, 0, sY) };
  { const [an, L] = COS_AGAVE_MQ[5]; R.pincho = cosPtMQ(x, Y, z, k, Math.sin(an) * L * 1.1 + Math.sin(an) * .9, sY - Math.cos(an) * L * .86 - .8); }
  cosEnMT(x, Y, z, o, (g, u) => { const lw = Math.max(.14, 1 / u), fino = o.fino ?? u / U > 5; g.save(); g.translate(0, cosBarroMQ(g, u, s, hp, fino));
    COS_AGAVE_MQ.forEach(([an, L, w, fr], i) => { if (fr) return; cosHojaAgaveMQ(g, an + Math.sin(t * .9 + i) * .01, L, w, lw, fino, false, t); });
    /* la etiqueta clavada, entre las hojas de atrás y las de delante */ if (o.letrero) { const C = cosLetreroMQ(), tw = 7.6, th = tw * C.height / C.width; g.save(); g.translate(-4.4, -1.2); g.rotate(-.12); g.fillStyle = 'rgb(176,140,90)'; g.fillRect(-.25, -2, .5, 5); g.translate(0, -2 - th * .5); g.rotate(.06); g.drawImage(C, -tw / 2, -th / 2, tw, th); g.restore(); }
    COS_AGAVE_MQ.forEach(([an, L, w, fr], i) => { if (!fr) return; const toca = i === 5 && at >= 0 ? cosMuelleMQ(at, .14, 30, 6) : 0; cosHojaAgaveMQ(g, an + toca + Math.sin(t * .9 + i) * .01, L, w, lw, fino, true, t); });
    /* ¡ay!: tres rayitas junto a la espina */ if (at >= 0 && at < .7) { const [an, L] = COS_AGAVE_MQ[5], px = Math.sin(an) * L * 1.08, py = -Math.cos(an) * L * .86 - 1.4, e = 1 - at / .7; g.strokeStyle = `rgba(250,250,240,${e})`; g.lineWidth = .45; g.beginPath(); for (let j = 0; j < 3; j++) { const a = -1.2 + j * .9; g.moveTo(px + Math.cos(a) * 1.4, py + Math.sin(a) * 1.4); g.lineTo(px + Math.cos(a) * (2.6 + at * 2), py + Math.sin(a) * (2.6 + at * 2)); } g.stroke(); }
    g.restore(); });
  return R; }
/* EL TRAPO DE BARRA (ver la cabecera) */
function trapoMQ(x, y, z, o = {}) { const k = o.k ?? 1, t = o.t ?? T_TP, forma = o.forma || 'doblado';
  cosEnMT(x, y || 0, z, o, (g, u) => { const lw = Math.max(.12, .9 / u), bl = 'rgb(240,238,232)', ray = 'rgb(176,40,46)', K = 'rgba(60,56,56,.7)', rayas = (x0, x1, y0, y1) => { g.fillStyle = ray; for (const f of [.18, .28]) g.fillRect(x0, lerp(y0, y1, f), x1 - x0, (y1 - y0) * .05); };
    if (forma === 'colgado') { const sw = Math.sin(t * 1.2) * .3; g.fillStyle = bl; g.beginPath(); g.moveTo(-6, 0); g.lineTo(6, 0); g.quadraticCurveTo(6.4 + sw, 9, 5.6 + sw, 17); g.lineTo(-5.4 + sw, 17.6); g.quadraticCurveTo(-6.4 + sw, 9, -6, 0); g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke(); g.save(); g.clip(); g.fillStyle = ray; g.fillRect(-7, 12.2, 14, .9); g.fillRect(-7, 13.8, 14, .9); g.fillStyle = 'rgba(80,70,70,.15)'; g.fillRect(-1, 0, 1.4, 18); g.restore(); }
    else if (forma === 'bola') { g.fillStyle = bl; g.beginPath(); for (let j = 0; j <= 16; j++) { const a = j / 16 * TAU, r = 4.6 + Math.sin(a * 5) * .7; j ? g.lineTo(Math.cos(a) * r * 1.2, -4 + Math.sin(a) * r * .8) : g.moveTo(Math.cos(a) * r * 1.2, -4 + Math.sin(a) * r * .8); } g.closePath(); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke(); g.strokeStyle = ray; g.lineWidth = .7; g.beginPath(); g.arc(-1, -4, 3, .4, 2.2); g.stroke(); g.strokeStyle = 'rgba(80,70,70,.4)'; g.lineWidth = .3; g.beginPath(); g.arc(1.4, -5, 2, 2.6, 4.4); g.stroke(); }
    else { g.fillStyle = 'rgba(20,16,20,.3)'; g.fillRect(-8.4, -.1, 17.4, .8); g.fillStyle = bl; g.beginPath(); g.roundRect(-8.4, -2.4, 16.8, 2.4, .5); g.fill(); g.strokeStyle = K; g.lineWidth = lw; g.stroke(); rayas(-8.4, 8.4, -2.4, 0); g.fillStyle = 'rgba(80,70,70,.2)'; g.fillRect(-8.4, -1.25, 16.8, .2); } }); }
/* EL PIANO VERTICAL (ver la cabecera) */
function pianoMQ(x, y, z, o = {}) { const k = o.k ?? 1, Y = y || 0, t = o.t ?? T_TP, wd = 60 * k, hh = 112 * k, dd = 52 * k, z0 = z, z1 = z + dd, yk = 70 * k, R = { teclado: [x, Y + yk, z - 14 * k], top: [x, Y + hh, z + dd / 2] };
  if (z - 30 * k - CAM.z < 20) return R; const neg = [26, 24, 28], lac = [44, 42, 48], P = (px, h, pz) => [px, -(Y + h), pz], quad = (pts, col) => { const Q = poly3(pts); if (Q) { ctx.fillStyle = cssc(col); ctx.fill(Q); } return Q; };
  sombraContacto(x - wd - 6, x + wd + 6, z - 26 * k, z1 + 4, { r: 12, a: .4 });
  /* el cuerpo y la tapa de arriba */ box3({ x0: x - wd, x1: x + wd, y0: -(Y + hh), y1: -Y, z0, z1 }, { front: neg, top: shc(lac, .1), left: shc(neg, -.2), right: shc(neg, -.2) });
  /* la parte de abajo, que sale un poco, con sus dos patas */ box3({ x0: x - wd, x1: x + wd, y0: -(Y + yk - 8 * k), y1: -(Y + 6 * k), z0: z0 - 4 * k, z1: z0 }, { front: shc(neg, .03), top: lac, left: shc(neg, -.2), right: shc(neg, -.2) });
  for (const sx of [-1, 1]) box3({ x0: x + sx * (wd - 6 * k) - 3 * k, x1: x + sx * (wd - 6 * k) + 3 * k, y0: -(Y + yk), y1: -Y, z0: z0 - 24 * k, z1: z0 - 18 * k }, { front: lac, left: shc(neg, -.2), right: shc(neg, -.2) });
  /* el teclado: el banco de teclas sale 22 cm; las blancas y las negras */ const zk0 = z0 - 22 * k, zk1 = z0 - 4 * k; box3({ x0: x - wd + 2 * k, x1: x + wd - 2 * k, y0: -(Y + yk), y1: -(Y + yk - 6 * k), z0: zk0, z1: zk1 }, { front: lac, left: shc(neg, -.2), right: shc(neg, -.2) });
  if (CAM.y < -(Y + yk)) { const nB = 30, x0 = x - wd + 6 * k, x1 = x + wd - 6 * k, kw = (x1 - x0) / nB, dn = o.toca ? i => (Math.sin(t * 7 + i * 2.3) > .86 ? .7 * k : 0) : () => 0;
    quad([P(x0, yk, zk0), P(x1, yk, zk0), P(x1, yk, zk1), P(x0, yk, zk1)], [210, 206, 196]);
    for (let i = 0; i < nB; i++) { const a = x0 + i * kw, d = dn(i), Q = poly3([P(a + .1 * k, yk + .3 * k - d, zk0 + 1 * k), P(a + kw - .1 * k, yk + .3 * k - d, zk0 + 1 * k), P(a + kw - .1 * k, yk + .3 * k - d, zk1 - 6 * k), P(a + .1 * k, yk + .3 * k - d, zk1 - 6 * k)]); if (Q) { ctx.fillStyle = d ? 'rgb(214,210,200)' : 'rgb(244,240,230)'; ctx.fill(Q); } }
    for (let i = 0; i < nB - 1; i++) { if ([2, 6, 9, 13, 16, 20, 23, 27].includes(i % 28) || i % 7 === 2 || i % 7 === 6) continue; const a = x0 + (i + 1) * kw - kw * .3; quad([P(a, yk + 1.2 * k, zk0 + 8 * k), P(a + kw * .6, yk + 1.2 * k, zk0 + 8 * k), P(a + kw * .6, yk + 1.2 * k, zk1 - 6 * k), P(a, yk + 1.2 * k, zk1 - 6 * k)], [18, 16, 20]); }
    quad([P(x0, yk + 4 * k, zk1 - 6 * k), P(x1, yk + 4 * k, zk1 - 6 * k), P(x1, yk, zk1 - 6 * k), P(x0, yk, zk1 - 6 * k)], [34, 32, 38]); }
  /* los frentes de las teclas blancas: una franja de marfil que se ve desde cualquier altura */ { const nB = 30, x0 = x - wd + 6 * k, x1 = x + wd - 6 * k, kw = (x1 - x0) / nB; for (let i = 0; i < nB; i++) { const a = x0 + i * kw; quad([P(a + .15 * k, yk + .3 * k, zk0 + .9 * k), P(a + kw - .15 * k, yk + .3 * k, zk0 + .9 * k), P(a + kw - .15 * k, yk - 1.6 * k, zk0 + .9 * k), P(a + .15 * k, yk - 1.6 * k, zk0 + .9 * k)], [236, 232, 220]); } }
  /* la tapa del teclado, levantada contra el frente, el atril y la partitura */ if (o.tapa !== false) { quad([P(x - wd + 4 * k, yk + 18 * k, z0 - .5), P(x + wd - 4 * k, yk + 18 * k, z0 - .5), P(x + wd - 4 * k, yk + 4 * k, z0 - .5), P(x - wd + 4 * k, yk + 4 * k, z0 - .5)], shc(lac, .08)); const Q = poly3([P(x - 22 * k, yk + 34 * k, z0 - 1.5), P(x + 22 * k, yk + 34 * k, z0 - 1.5), P(x + 22 * k, yk + 10 * k, z0 - 1.5), P(x - 22 * k, yk + 10 * k, z0 - 1.5)]); if (Q) { ctx.fillStyle = 'rgb(236,232,220)'; ctx.fill(Q); ctx.strokeStyle = 'rgba(40,40,40,.7)'; ctx.lineWidth = Math.max(.5 / U, .25 * PS(z)); ctx.beginPath(); for (let j = 0; j < 5; j++) { const yy = yk + 30 * k - j * 4.6 * k, a = PJ(x - 19 * k, -(Y + yy), z0 - 1.6), b = PJ(x + 19 * k, -(Y + yy), z0 - 1.6); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); } }
  /* un brillo de laca en el frente */ { const Q = poly3([P(x - wd + 8 * k, hh - 6 * k, z0 - .3), P(x - wd + 14 * k, hh - 6 * k, z0 - .3), P(x - wd + 14 * k, yk + 40 * k, z0 - .3), P(x - wd + 8 * k, yk + 40 * k, z0 - .3)]); if (Q) { ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill(Q); } }
  return R; }

/* ===================================================================== EN PANTALLA ===================================================================== */
/* LOS MECHONES: pelo de conejo, crema y canela, pintado una vez (260 × 200; la raíz abajo en medio) */
function cosMechonMQ(i) { const K = COS_MQ.mechon || (COS_MQ.mechon = []); if (K[i]) return K[i]; const c = mk(260, 200), g = c.getContext('2d'), r = mulberry32(7100 + i * 13); g.lineCap = 'round'; g.lineJoin = 'round';
  const cols = [[252, 248, 238], [244, 234, 214], [255, 253, 248], [232, 200, 154], [218, 176, 124]];
  /* la masa: pelusa suave, sin bordes (degradados), crema con un toque canela */ for (let j = 0; j < 7; j++) { const x = 130 + (r() - .5) * 80, y = 168 - r() * 70, rr = 30 + r() * 26, col = j === 3 || j === 5 ? cols[3 + (j === 5 ? 1 : 0)] : cols[j % 3], gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, cssc(col, .95)); gr.addColorStop(.55, cssc(col, .7)); gr.addColorStop(1, cssc(col, 0)); g.fillStyle = gr; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  /* las hebras: muchas, finas, sin contorno, que se abren en abanico y se rizan un poco */ for (let j = 0; j < 90; j++) { const a = (r() - .5) * 2.0, L = 60 + r() * 120, x0 = 130 + (r() - .5) * 70, cx = x0 + Math.sin(a) * L * .55 + (r() - .5) * 40, ex = x0 + Math.sin(a) * L, ey = 196 - Math.cos(a) * L * .95, col = cols[Math.floor(r() * (j % 3 ? 3 : 5))];
    g.strokeStyle = cssc(col, .55 + r() * .4); g.lineWidth = 1.6 + r() * 2.6; g.beginPath(); g.moveTo(x0, 198); g.quadraticCurveTo(cx, 196 - L * .5, ex, ey); g.stroke(); }
  for (let j = 0; j < 10; j++) { const x0 = 130 + (r() - .5) * 50, a = (r() - .5) * 1.4, L = 50 + r() * 70; g.strokeStyle = 'rgba(176,150,120,.35)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0, 198); g.quadraticCurveTo(x0 + Math.sin(a) * L * .5, 198 - L * .5, x0 + Math.sin(a) * L, 198 - Math.cos(a) * L); g.stroke(); }
  return K[i] = c; }
/* LA FICHA DE EXPULSIÓN (1100 × 760), en gris: pintada una vez */
function cosFichaMQ() { if (COS_MQ.ficha) return COS_MQ.ficha; const Wc = 1100, Hc = 760, [c, g] = cosPapelMT(Wc, Hc, [234, 235, 232], 3701), tin = 'rgb(46,48,60)', gris = 'rgb(118,120,132)', r = mulberry32(3702), BEB = px => `${px}px "Bebas Neue", sans-serif`;
  g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = tin; g.font = BEB(70); g.fillText('SINERGIA S.A.', 54, 100); g.font = '700 19px "Space Mono", monospace'; g.fillText('CIUDAD REJILLA · PARADA DEL SIETE', 57, 130);
  g.lineWidth = 4; g.strokeStyle = tin; g.strokeRect(806, 44, 246, 86); g.textAlign = 'center'; g.font = '700 25px "Space Mono", monospace'; g.fillText('MOD. EX-1', 929, 82); g.font = '17px "Space Mono", monospace'; g.fillText('N.º 2.047', 929, 112); g.fillRect(54, 152, 998, 5);
  /* la cuadrícula de fondo, muy suave (es de Rejilla) */ g.strokeStyle = 'rgba(80,84,96,.06)'; g.lineWidth = 1; g.beginPath(); for (let x = 54; x < 1054; x += 28) { g.moveTo(x, 170); g.lineTo(x, 718); } for (let y = 170; y < 720; y += 28) { g.moveTo(54, y); g.lineTo(1052, y); } g.stroke();
  /* la foto del interesado: un conejo (el de A si existe; si no, uno de pelo), en gris; el pelo no cabe ni en la foto */ { const fx = 60, fy = 186, fw = 270, fh = 320, F = mk(54, 64), q = F.getContext('2d'); q.fillStyle = 'rgb(196,198,204)'; q.fillRect(0, 0, 54, 64); q.fillStyle = 'rgb(170,172,180)'; q.fillRect(0, 44, 54, 20);
    let hecho = false; try { if (typeof ELENCO !== 'undefined' && ELENCO.tequila && typeof elencoCanvas === 'function') { const S = elencoCanvas('tequila', {}), sc = Math.min(50 / S.width, 56 / S.height); q.imageSmoothingEnabled = false; q.drawImage(S, 27 - S.width * sc / 2, 62 - S.height * sc, S.width * sc, S.height * sc); hecho = true; } } catch (e) { hecho = false; }
    if (!hecho) { const px = (x, y, w, h, v) => { q.fillStyle = `rgb(${v},${v},${v + 4})`; q.fillRect(x, y, w, h); }; px(9, 22, 36, 34, 238); px(6, 26, 42, 26, 230); px(12, 16, 30, 10, 244); px(15, 12, 8, 7, 120); px(31, 12, 8, 7, 120); px(16, 30, 22, 18, 214); px(20, 34, 4, 3, 40); px(31, 34, 4, 3, 40); px(25, 40, 5, 3, 96); px(4, 30, 4, 14, 246); px(46, 30, 4, 14, 246); px(16, 54, 22, 6, 220); }
    { const D = q.getImageData(0, 0, 54, 64), d = D.data; for (let i = 0; i < d.length; i += 4) { const v = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; d[i] = v; d[i + 1] = v; d[i + 2] = v + 3; } q.putImageData(D, 0, 0); }
    g.fillStyle = 'rgba(30,30,40,.25)'; g.fillRect(fx + 6, fy + 8, fw, fh); g.imageSmoothingEnabled = false; g.drawImage(F, fx, fy, fw, fh); g.imageSmoothingEnabled = true; g.strokeStyle = tin; g.lineWidth = 3; g.strokeRect(fx, fy, fw, fh);
    /* el pelo, que se sale del marco de la foto (en gris: es la foto) */ for (let j = 0; j < 40; j++) { const side = j % 4, u0 = r(), x0 = side < 2 ? fx + u0 * fw : (side === 2 ? fx : fx + fw), y0 = side < 2 ? (side ? fy + fh : fy) : fy + u0 * fh, nx = side < 2 ? 0 : (side === 2 ? -1 : 1), ny = side < 2 ? (side ? 1 : -1) : 0, L = 14 + r() * 26; g.strokeStyle = `rgba(${200 + r() * 40 | 0},${200 + r() * 40 | 0},${204 + r() * 40 | 0},.95)`; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0 - nx * 8, y0 - ny * 8); g.quadraticCurveTo(x0 + nx * L * .5 + (r() - .5) * 14, y0 + ny * L * .5 + (r() - .5) * 14, x0 + nx * L + (r() - .5) * 18, y0 + ny * L + (r() - .5) * 18); g.stroke(); }
    g.font = '15px "Space Mono", monospace'; g.fillStyle = gris; g.textAlign = 'center'; g.fillText('FOTO DEL INTERESADO', fx + fw / 2, fy + fh + 30); }
  /* EXPULSIÓN */ g.textAlign = 'left'; g.fillStyle = tin; g.font = BEB(178); g.fillText('EXPULSIÓN', 372, 324);
  /* los campos: a máquina */ const campo = (lab, val, y, px = 44) => { g.font = '24px "Space Mono", monospace'; g.fillStyle = gris; g.fillText(lab, 376, y); const lw = g.measureText(lab).width; g.font = `700 ${px}px "Space Mono", monospace`; g.fillStyle = tin; g.fillText(val, 376 + lw + 16, y + 2, 1040 - (376 + lw + 16)); g.fillStyle = 'rgba(46,48,60,.35)'; g.fillRect(376 + lw + 10, y + 12, 1040 - (376 + lw + 10), 2); };
  campo('Interesado:', 'un conejo', 400, 40); campo('Motivo:', 'exceso de pelo', 478, 44);
  g.font = '24px "Space Mono", monospace'; g.fillStyle = gris; g.fillText('Observaciones:', 376, 556); g.font = '700 44px "Space Mono", monospace'; g.fillStyle = tin; g.fillText('la funda no cierra', 376, 616, 664); g.fillStyle = 'rgba(46,48,60,.35)'; g.fillRect(376, 628, 664, 2);
  g.fillRect(54, 664, 998, 3); g.font = '700 21px "Space Mono", monospace'; g.fillStyle = tin; g.fillText('Destino:', 60, 708); g.font = '21px "Space Mono", monospace'; g.fillText('el siete (sale 6:30)', 182, 708); g.fillStyle = gris; g.font = '16px "Space Mono", monospace'; g.fillText('Mod. EX-1 · Plastifíquese · NO DOBLAR', 60, 740);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(40,42,54,${.05 + r() * .12})`; g.fillRect(r() * Wc, r() * Hc, 1 + r() * 2.2, 1 + r() * 1.6); }
  return COS_MQ.ficha = c; }
/* LA FICHA, EN PANTALLA (ver la cabecera) */
function fichaPantMQ(t, o = {}) { const C = cosFichaMQ(), R = cosInsMT(t, { y: .54, ...o }, 800, C.height / C.width, -.02); if (R.a <= .01) return R; if (o.velo) cosVeloMT(R.a * cosOpMT(o.velo, .5));
  /* el apretón: cada intento aplasta el pelo y lo suelta más hinchado; la solapa rebota */ const Li = cosInstantesMQ(o.intenta).filter(q => q <= t), ai = Li.length ? t - Li[Li.length - 1] : 9, prieta = ai < .22 ? Math.sin(ai / .22 * PI * .5) : ai < .9 ? 1 - sm((ai - .22) / .2) * 1.25 + cosMuelleMQ(ai - .42, .25, 16, 5) : 0;
  const hincha = 1 + Li.length * .07, sq = clamp(1 - .55 * Math.max(0, prieta)) * hincha + Math.max(0, -prieta) * .3, sol = clamp(1 - Math.max(0, prieta)) * (1 + cosMuelleMQ(ai - .3, .35, 14, 4));
  cosAbreMT(R); const m = R.w * .035, Wf = R.w + 2 * m, Hf = R.h + 2 * m, u = R.w / C.width;
  /* los mechones de abajo y de los lados, por detrás del plástico (asoman por fuera) */ const mechones = (delante) => { const L = COS_MQ.mechL || (COS_MQ.mechL = (() => { const r = mulberry32(911), A = []; for (let s = 0; s < 4; s++) { const n = s < 2 ? 7 : 5; for (let j = 0; j < n; j++) A.push({ s, f: (j + .3 + r() * .4) / n, k: .55 + r() * .55, v: Math.floor(r() * 3), ro: (r() - .5) * .7, d: r() < .45 }); } return A; })());
      for (const q of L) { if (q.d !== delante) continue; const top = q.s === 0, bot = q.s === 1, izq = q.s === 2, X = top || bot ? (q.f - .5) * Wf * .94 : (izq ? -Wf / 2 : Wf / 2), Y = top ? -Hf / 2 : bot ? Hf / 2 : (q.f - .5) * Hf * .9, an = top ? 0 : bot ? PI : izq ? -PI / 2 : PI / 2, M = cosMechonMQ(q.v), sc = R.w / 900 * q.k * (top ? 1.2 * (.85 + .3 * sol) : 1) * sq;
        ctx.save(); ctx.translate(X, Y); ctx.rotate(an + q.ro + Math.sin(t * 1.1 + q.f * 9 + q.s) * .07); ctx.scale(sc, sc); ctx.drawImage(M, -130, -192); ctx.restore(); } };
  mechones(false);
  const dentro = g => { g.fillStyle = 'rgba(14,18,34,.3)'; g.fillRect(-R.w / 2 + R.w * .008, -R.h / 2 + R.w * .011, R.w, R.h); g.drawImage(C, -R.w / 2, -R.h / 2, R.w, R.h); };
  const encima = g => { const se = o.sello == null ? 1 : clamp((t - o.sello) / .12); if (t < (o.sello ?? -1e9) || se <= 0) return; const S = cosSelloMT('EXPULSADO', [62, 64, 78], '★ SINERGIA S.A. · DIRECCIÓN ★'), tw = R.w * .3, th = tw * S.height / S.width, sc = lerp(1.8, 1, se * se); g.save(); g.translate(R.w * .3, R.h * .395); g.rotate(-.12); g.scale(sc, sc); g.globalAlpha *= clamp(se * 2.4) * .92; g.drawImage(S, -tw / 2, -th / 2, tw, th); g.restore(); };
  cosPlasticoMT(ctx, Wf, Hf, { t, a: R.a, sombra: .42, leche: .16, cel: R.w / 40, m, brillo: o.brillo, cada: 5.6, fase: .2, dentro, encima });
  /* la solapa de arriba, levantada: la funda no cierra */ { const h0 = -Hf / 2, lev = Hf * .12 * sol; ctx.save(); ctx.globalAlpha = R.a; ctx.fillStyle = 'rgba(214,230,248,.32)'; ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineWidth = Math.max(1, R.w * .004); ctx.beginPath(); ctx.moveTo(-Wf / 2 + Wf * .02, h0); ctx.lineTo(Wf / 2 - Wf * .02, h0); ctx.lineTo(Wf / 2 - Wf * .05, h0 - lev); ctx.lineTo(-Wf / 2 + Wf * .06, h0 - lev * .8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(30,46,74,.45)'; ctx.lineWidth = Math.max(1, R.w * .002); ctx.beginPath(); ctx.moveTo(-Wf / 2 + Wf * .06, h0 - lev * .8); ctx.lineTo(Wf / 2 - Wf * .05, h0 - lev); ctx.stroke(); ctx.restore(); }
  mechones(true);
  ctx.restore(); T0(); return R; }
/* EL LETRERO DEL AGAVE (900 × 520): una etiqueta de cartón de equipaje, con su agujero y el cordel, a mano */
function cosLetreroMQ(conFirma = true) { const key = conFirma ? 'letrero' : 'letrero0'; if (COS_MQ[key]) return COS_MQ[key]; const Wc = 900, Hc = 520, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(5501), forma = () => { g.beginPath(); g.moveTo(150, 20); g.lineTo(Wc - 30, 20); g.lineTo(Wc - 30, Hc - 20); g.lineTo(150, Hc - 20); g.lineTo(30, Hc - 130); g.lineTo(30, 130); g.closePath(); };
  forma(); g.fillStyle = 'rgb(212,176,124)'; g.fill(); g.save(); forma(); g.clip(); for (let i = 0; i < 700; i++) { g.strokeStyle = `rgba(${r() < .5 ? '140,104,60' : '250,226,186'},${.06 + r() * .1})`; g.lineWidth = 1.2; const x = r() * Wc, y = r() * Hc, an = r() * PI; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * (4 + r() * 12), y + Math.sin(an) * (4 + r() * 12)); g.stroke(); } g.restore();
  forma(); g.strokeStyle = 'rgba(120,84,44,.8)'; g.lineWidth = 5; g.stroke(); g.fillStyle = 'rgb(240,232,214)'; g.beginPath(); g.arc(112, Hc / 2, 34, 0, TAU); g.fill(); g.fillStyle = 'rgb(40,30,24)'; g.beginPath(); g.arc(112, Hc / 2, 17, 0, TAU); g.fill();
  /* el cordel */ g.strokeStyle = 'rgb(236,226,200)'; g.lineWidth = 6; g.beginPath(); g.moveTo(112, Hc / 2); g.bezierCurveTo(60, Hc / 2 - 60, 20, Hc / 2 - 140, 0, Hc / 2 - 170); g.moveTo(112, Hc / 2); g.bezierCurveTo(70, Hc / 2 - 20, 30, Hc / 2 - 90, 0, Hc / 2 - 120); g.stroke();
  const tin = [40, 34, 44]; cosManoMT(g, 'AGAVE', 200, 196, 156, 1, tin, { gordo: .03 }); g.strokeStyle = cssc(tin, .85); g.lineWidth = 6; g.beginPath(); g.moveTo(196, 222); g.quadraticCurveTo(400, 234, 590, 214); g.stroke();
  cosManoMT(g, 'Se riega cuando llueve.', 200, 330, 92, 1, tin, { max: 640, gordo: .018 });
  if (conFirma) { cosManoMT(g, '—Tequila', 840, 450, 86, 1, tin, { dcha: true, gordo: .02, rot: -.04 });
    /* la huella de la pata, en tinta gastada */ g.save(); g.translate(330, 432); g.rotate(-.2); g.fillStyle = 'rgba(40,34,44,.55)'; g.beginPath(); g.ellipse(0, 10, 26, 20, 0, 0, TAU); g.fill(); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(-27 + i * 18, -22 - (i === 1 || i === 2 ? 8 : 0), 8, 11, (i - 1.5) * .25, 0, TAU); g.fill(); } g.restore(); }
  return COS_MQ[key] = c; }
/* EL LETRERO, EN PANTALLA (ver la cabecera) */
function letreroAgaveMQ(t, o = {}) { const C = cosLetreroMQ(o.firma !== false), R = cosInsMT(t, o, 820, C.height / C.width, -.04); if (R.a <= .01) return R; if (o.velo) cosVeloMT(R.a * cosOpMT(o.velo, .5));
  cosAbreMT(R); ctx.rotate(Math.sin(t * 1.3) * .01); const u = R.w / C.width; ctx.scale(u, u); ctx.translate(-C.width / 2, -C.height / 2); ctx.globalAlpha = R.a; ctx.shadowColor = 'rgba(8,8,16,.42)'; ctx.shadowOffsetX = 22 * u; ctx.shadowOffsetY = 28 * u; ctx.drawImage(C, 0, 0); ctx.restore(); T0(); return R; }

/* ===================================================================== LOS RECORTES DEL ECO ===================================================================== */
/* los recortes del corcho, por orden de la serie: [id, titular (| parte la línea), fecha, pie de foto, foto, película] */
const RECORTES_MQ = [
  ['graznar', 'VECINOS GRISES:|UN PATO LES DEVUELVE|EL COLOR', 'EDICIÓN DE LA MAÑANA', 'El agente, con gabardina, ante el archivador.', 'beige', 'Licencia para graznar'],
  ['seca', 'ALGUIEN SECA|ALMAGRE', 'EDICIÓN DE LA TARDE', 'La fuente de la plaza, sin una gota.', 'fuente', 'Solo se nada dos veces'],
  ['escaner', 'EL GRAN ESCÁNER|NO COPIA ALMAGRE', 'EDICIÓN DE LA MAÑANA', 'El tejado de la torre, al amanecer.', 'escaner', 'Desde Rejilla con amor'],
  ['hielo', 'EL ESTANQUE,|A DOS GRADOS', 'SÁBADO · EDICIÓN DE INVIERNO', 'Un cubito con patas, visto de noche.', 'hielo', 'Al servicio secreto del estanque'],
  ['ascensor', 'TRES MIL BECARIOS,|PARADOS EN|EL ASCENSOR', 'EDICIÓN ESPECIAL', '«Hoy nadie sube. Nadie baja.»', 'ascensor', 'Planta 99'],
  ['oro', 'ROBAN|EL PATO DE ORO', 'EDICIÓN DE LA MAÑANA', 'El pedestal, vacío.', 'oro', 'El Pato de Oro'],
  ['presa', 'LA PRESA|NO SE ABRE', 'EDICIÓN DE LA MAÑANA', 'Los villanos echan una mano.', 'presa', 'Agua pasada'],
  ['eco', 'EL ECO FALSO,|AL DESCUBIERTO', 'EDICIÓN ESPECIAL · A MANO', 'La g mellada de 1986.', 'g', 'Gotea otro día'],
  ['arbol', 'EL ÁRBOL DE LA|PLAZA, EN LLAMAS', 'VIERNES 25 DE DICIEMBRE', 'Nochebuena: el gigante de fuego.', 'arbol', 'Vive y deja arder'],
  ['burbuja', 'MEDIO PUEBLO,|DENTRO DE|UNA BURBUJA', 'VIERNES 1 DE ENERO', '«Un vaso. Con gas.»', 'burbuja', 'Las burbujas son eternas'],
  ['roscon', 'UN ROSCÓN DE|TRES METROS', 'JUEVES 7 DE ENERO', 'Y un rey dentro, de quince centímetros.', 'roscon', 'Roscón Royale'],
  ['votos', 'REJILLA VOTA|POR PRIMERA VEZ', 'EDICIÓN DE LA MAÑANA', 'Gana un becario sin nombre: Blas.', 'urna', 'Solo para tus votos'],
  ['toner', 'RAMIRO LAGOS|CONTRA SU|FOTOCOPIA', 'VIERNES 22 DE ENERO', 'Uno se moja. El otro, no.', 'copia', 'Operación Tóner'],
  ['carnaval', 'MEDIO PUEBLO SE|DISFRAZA DE ÉL', 'MIÉRCOLES 10 DE FEBRERO', 'Martes de Carnaval en la plaza.', 'disfraces', 'Un pato nunca es suficiente']];
/* LAS FOTOS, en pixel (72 × 50 celdas, en gris): un pato (el de ELENCO.ramiro si está), y lo de cada caso */
function cosFotoMQ(tipo) { const Wp = 72, Hp = 50, c = mk(Wp, Hp), g = c.getContext('2d'), r = mulberry32(tipo.length * 131 + tipo.charCodeAt(0)), px = (x, y, w, h, v) => { g.fillStyle = `rgb(${v | 0},${v | 0},${v | 0})`; g.fillRect(x | 0, y | 0, Math.max(1, w | 0), Math.max(1, h | 0)); };
  const cielo = (v0, v1) => { for (let y = 0; y < Hp; y++) px(0, y, Wp, 1, lerp(v0, v1, y / Hp)); };
  const pato = (x, y, s = 1, o = {}) => { /* x, y: los pies */ let S = null; try { if (typeof ELENCO !== 'undefined' && ELENCO.ramiro && typeof elencoCanvas === 'function') S = elencoCanvas('ramiro', { spy: true, ...(o.f || {}) }); } catch (e) { S = null; }
    if (S) { const h = 26 * s, w = S.width * h / S.height; g.imageSmoothingEnabled = false; g.save(); if (o.flip) { g.translate(x, 0); g.scale(-1, 1); g.translate(-x, 0); } g.drawImage(S, x - w / 2, y - h, w, h); g.restore(); if (o.brillo) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x - w / 2 - 1, y - h - 1, 1, h + 2); g.fillRect(x + w / 2, y - h - 1, 1, h + 2); } return; }
    const d = s; px(x - 5 * d, y - 12 * d, 10 * d, 10 * d, o.v ?? 230); px(x - 3 * d, y - 19 * d, 7 * d, 7 * d, o.v ?? 230); px(x + 4 * d, y - 16 * d, 4 * d, 2 * d, 120); px(x + 1 * d, y - 17 * d, 1, 1, 20); px(x - 5 * d, y - 22 * d, 11 * d, 3 * d, 40); px(x - 3 * d, y - 25 * d, 7 * d, 3 * d, 40); px(x - 7 * d, y - 9 * d, 14 * d, 7 * d, 70); px(x - 2 * d, y - 2 * d, 1, 2 * d, 120); px(x + 2 * d, y - 2 * d, 1, 2 * d, 120); };
  switch (tipo) {
    case 'beige': cielo(206, 176); px(0, 38, Wp, 12, 120); px(40, 10, 22, 30, 96); for (let i = 0; i < 3; i++) { px(42, 13 + i * 9, 18, 7, 150); px(49, 15 + i * 9, 4, 2, 60); } px(46, 6, 5, 5, 70); px(54, 6, 5, 5, 70); px(8, 26, 10, 14, 150); px(10, 20, 6, 6, 150); pato(26, 41, 1); break;
    case 'fuente': cielo(240, 210); px(0, 36, Wp, 14, 150); px(14, 30, 44, 10, 110); px(18, 32, 36, 4, 70); px(33, 14, 6, 18, 120); px(28, 12, 16, 4, 100); for (let i = 0; i < 6; i++) px(18 + i * 6, 33, 2, 1, 200); px(56, 4, 8, 8, 252); pato(10, 46, .9); break;
    case 'escaner': cielo(150, 210); for (let i = 0; i < 9; i++) px(i * 8, 30 - (i % 3) * 6, 7, 30, 60 + (i % 3) * 14); px(4, 12, 64, 4, 250); for (let i = 0; i < 64; i += 3) px(4 + i, 16, 1, 18, 255 - i); px(0, 46, Wp, 4, 40); break;
    case 'hielo': cielo(40, 70); for (let i = 0; i < 30; i++) px(r() * Wp, r() * 20, 1, 1, 220); px(0, 32, Wp, 18, 196); for (let i = 0; i < 12; i++) px(r() * Wp, 34 + r() * 14, 6, 1, 236); px(30, 18, 14, 14, 236); px(31, 19, 4, 4, 255); px(33, 23, 2, 2, 30); px(39, 23, 2, 2, 30); px(32, 32, 2, 4, 236); px(40, 32, 2, 4, 236); px(36, 36, 6, 2, 120); break;
    case 'ascensor': cielo(170, 150); px(8, 4, 40, 44, 90); px(10, 6, 17, 40, 200); px(29, 6, 17, 40, 200); for (let i = 0; i < 18; i++) px(12 + (i % 6) * 5.5, 10 + Math.floor(i / 6) * 7, 4, 4, 60 + (i % 3) * 40); px(54, 8, 12, 34, 120); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) px(56 + j * 5, 10 + i * 5, 3, 3, i === 2 && j ? 255 : 210); break;
    case 'oro': cielo(226, 196); px(0, 40, Wp, 10, 150); px(22, 26, 28, 16, 100); px(20, 24, 32, 3, 130); for (let i = 0; i < 5; i++) px(26 + i * 4, 21, 2, 2, 60); px(30, 30, 12, 2, 190); px(31, 34, 10, 1, 190); for (let i = 0; i < 4; i++) { px(54 + i * 4, 44 - i * 2, 2, 1, 60); px(56 + i * 4, 46 - i * 2, 2, 1, 60); } break;
    case 'presa': cielo(120, 160); for (let i = 0; i < 70; i++) { const x = r() * Wp, y = r() * Hp; px(x, y, 1, 3, 220); } px(0, 26, Wp, 24, 70); px(10, 16, 52, 14, 150); for (let i = 0; i < 6; i++) px(12 + i * 9, 18, 6, 9, 110); px(10, 14, 52, 2, 200); pato(36, 16, .55); pato(20, 16, .45, { v: 200 }); pato(52, 16, .45, { v: 200 }); break;
    case 'g': cielo(236, 220); for (let i = 0; i < 9; i++) px(4, 4 + i * 5, 26, 2, 140); g.fillStyle = 'rgb(30,30,30)'; g.font = '700 40px "Playfair Display", serif'; g.textBaseline = 'alphabetic'; g.fillText('g', 40, 36); px(42, 36, 6, 6, 236); g.strokeStyle = 'rgb(20,20,20)'; g.lineWidth = 3; g.beginPath(); g.arc(50, 30, 13, 0, TAU); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(59, 39); g.lineTo(68, 48); g.stroke(); break;
    case 'arbol': cielo(60, 96); px(0, 42, Wp, 8, 130); for (let i = 0; i < 9; i++) { const w = 4 + i * 3; px(36 - w / 2, 8 + i * 3.6, w, 4, 20 + i * 4); } px(34, 40, 4, 4, 60); for (let i = 0; i < 26; i++) { const a = r() * TAU, d = r() * 14; px(36 + Math.cos(a) * d * .8, 14 + Math.sin(a) * d - r() * 6, 2, 3, 200 + r() * 55); } px(33, 2, 6, 8, 255); pato(12, 47, .7); break;
    case 'burbuja': cielo(200, 150); px(0, 42, Wp, 8, 110); g.strokeStyle = 'rgb(250,250,250)'; g.lineWidth = 1; for (const [bx, by, br] of [[16, 16, 9], [40, 10, 7], [58, 20, 8], [30, 30, 6]]) { g.beginPath(); g.arc(bx, by, br, 0, TAU); g.stroke(); px(bx - 2, by - 2, 4, 5, 90); px(bx - br * .5, by - br * .6, 2, 2, 255); } pato(50, 47, .75); px(60, 34, 4, 6, 220); px(60, 34, 4, 1, 255); break;
    case 'roscon': cielo(226, 200); px(0, 34, Wp, 16, 120); g.fillStyle = 'rgb(186,186,186)'; g.beginPath(); g.ellipse(36, 32, 30, 9, 0, 0, TAU); g.fill(); g.fillStyle = 'rgb(120,120,120)'; g.beginPath(); g.ellipse(36, 32, 15, 4, 0, 0, TAU); g.fill(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; px(36 + Math.cos(a) * 23, 30 + Math.sin(a) * 6.5, 3, 2, i % 3 ? 250 : 70); } px(60, 18, 6, 4, 210); px(60, 16, 1, 2, 210); px(62, 15, 1, 3, 210); px(65, 16, 1, 2, 210); pato(10, 47, .7); break;
    case 'urna': cielo(210, 180); px(0, 40, Wp, 10, 130); px(22, 18, 28, 24, 236); px(22, 18, 28, 2, 120); px(32, 20, 8, 1, 30); px(31, 8, 10, 12, 252); px(33, 11, 6, 1, 120); px(33, 14, 4, 1, 120); pato(60, 46, .7); break;
    case 'copia': cielo(196, 160); px(0, 40, Wp, 10, 110); pato(22, 46, 1); pato(50, 46, 1, { flip: true, brillo: true }); px(34, 8, 4, 2, 250); px(37, 10, 2, 2, 250); break;
    case 'disfraces': cielo(220, 186); px(0, 38, Wp, 12, 140); for (let i = 0; i < 9; i++) { const x = 4 + i * 8, y = 30 + (i % 2) * 4; px(x, y - 4, 7, 3, 40); px(x + 1, y - 7, 5, 3, 40); px(x + 1, y - 1, 5, 6, 200 - (i % 3) * 30); } pato(36, 49, .8); break;
    default: cielo(200, 160); pato(36, 46, 1); }
  /* a gris de periódico, con algo de grano */ const D = g.getImageData(0, 0, Wp, Hp), d = D.data; for (let i = 0; i < d.length; i += 4) { const v = clamp((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11 - 128) * 1.15 + 128 + (r() - .5) * 18, 8, 246); d[i] = v; d[i + 1] = v * .985; d[i + 2] = v * .955; d[i + 3] = 255; } g.putImageData(D, 0, 0);
  return c; }
/* un recorte (w px de ancho), pintado en g con el origen en su esquina de arriba a la izquierda; devuelve su alto */
function cosRecorteMQ(g, R, w, seed, pinta = true) { const [id, tit, fecha, pie, foto] = R, pad = 26, lin = tit.split('|'), BEB = px => `${px}px "Bebas Neue", sans-serif`, tin = 'rgb(28,26,26)', r = mulberry32(seed);
  const gm = COS_MQ.medir || (COS_MQ.medir = mk(4, 4).getContext('2d')); gm.font = BEB(100); const wmax = Math.max(...lin.map(s => gm.measureText(s).width)), px = Math.min(104, (w - 2 * pad) / wmax * 100), hl = lin.length * px * .9;
  const yT = 100, yF = yT + 14 + hl + 6, fw = Math.round((w - 2 * pad) * .54), fh = Math.round(fw * 50 / 72), yP = yF + fh + 26, h = Math.round(yP + 26 + r() * 18); if (!pinta) return h;
  /* el papel, recortado a tijera: los bordes no son rectos */ const borde = () => { g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= w; x += 22) g.lineTo(x, (r() - .5) * 4); for (let y = 0; y <= h; y += 22) g.lineTo(w + (r() - .5) * 4, y); for (let x = w; x >= 0; x -= 22) g.lineTo(x, h + (r() - .5) * 4); for (let y = h; y >= 0; y -= 22) g.lineTo((r() - .5) * 4, y); g.closePath(); };
  g.save(); g.translate(10, 14); g.fillStyle = 'rgba(10,8,6,.45)'; borde(); g.fill(); g.restore(); borde(); const gp = g.createLinearGradient(0, 0, w * .4, h); gp.addColorStop(0, 'rgb(232,228,216)'); gp.addColorStop(1, 'rgb(214,206,188)'); g.fillStyle = gp; g.fill(); g.save(); borde(); g.clip();
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,250' : '120,110,96'},${.05 + r() * .07})`; g.fillRect(r() * w, r() * h, 1 + r() * 2.4, 1); } { const ga = g.createRadialGradient(w * .9, h, 0, w * .9, h, w * .6); ga.addColorStop(0, 'rgba(160,130,80,.2)'); ga.addColorStop(1, 'rgba(160,130,80,0)'); g.fillStyle = ga; g.fillRect(0, 0, w, h); }
  /* la cabecera */ g.fillStyle = tin; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '700 34px "Playfair Display", serif'; g.fillText('El Eco de Almagre', w / 2, 60, w - 2 * pad); g.fillRect(pad, 70, w - 2 * pad, 3); g.font = '700 18px "Space Mono", monospace'; g.fillText(fecha + ' · 1 MONEDA', w / 2, 91, w - 2 * pad); g.fillRect(pad, 98, w - 2 * pad, 1.5);
  /* el titular */ g.textAlign = 'left'; g.font = BEB(px); lin.forEach((s, i) => g.fillText(s, pad, yT + 14 + px * .78 + i * px * .9, w - 2 * pad));
  /* la foto y su pie */ const F = cosFotoMQ(foto); g.imageSmoothingEnabled = false; g.drawImage(F, pad, yF, fw, fh); g.imageSmoothingEnabled = true; g.strokeStyle = tin; g.lineWidth = 2; g.strokeRect(pad, yF, fw, fh);
  g.font = 'italic 17px "Playfair Display", serif'; g.fillStyle = 'rgb(60,56,52)'; g.fillText(pie, pad, yF + fh + 20, w - 2 * pad);
  /* las columnas: a la derecha de la foto y debajo */ g.fillStyle = 'rgba(60,56,52,.62)'; const cx0 = pad + fw + 16, cw = w - pad - cx0; for (let y = yF + 4; y < yF + fh; y += 11) { const q = r(); if (q < .07) continue; g.fillRect(cx0, y, cw * (q > .9 ? .55 : 1), 4.4); }
  const cw2 = (w - 2 * pad - 16) / 2; for (let c = 0; c < 2; c++) for (let y = yP; y < h - 10; y += 11) { const q = r(); if (q < .07) continue; g.fillRect(pad + c * (cw2 + 16), y, cw2 * (q > .9 ? .5 : 1), 4.4); }
  g.restore(); void id; return h; }
/* una chincheta roja (lo único en color del corcho), con su sombra */
function cosChinchetaMQ(g, x, y, s = 1, col = [206, 40, 44]) { g.fillStyle = 'rgba(10,8,6,.45)'; g.beginPath(); g.ellipse(x + 9 * s, y + 12 * s, 15 * s, 11 * s, .5, 0, TAU); g.fill(); g.strokeStyle = 'rgba(140,140,150,.9)'; g.lineWidth = 3 * s; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6 * s, y + 8 * s); g.stroke();
  const gr = g.createRadialGradient(x - 5 * s, y - 6 * s, 1, x, y, 17 * s); gr.addColorStop(0, cssc(shc(col, .5))); gr.addColorStop(.5, cssc(col)); gr.addColorStop(1, cssc(shc(col, -.45))); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 15 * s, 0, TAU); g.fill(); g.fillStyle = cssc(shc(col, -.25)); g.beginPath(); g.arc(x, y, 8 * s, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x - 5 * s, y - 6 * s, 3.6 * s, 0, TAU); g.fill(); }
/* EL CORCHO (3200 × 1800), pintado una vez: el marco, el corcho, los catorce recortes (más el del roscón, otra vez) y sus chinchetas. c.R: dónde está cada uno */
const COS_CORCHO_MQ = { W: 3200, H: 1800 };
function cosRecortesLienzoMQ() { if (COS_MQ.corcho) return COS_MQ.corcho; const { W: Wc, H: Hc } = COS_CORCHO_MQ, c = mk(Wc, Hc), g = c.getContext('2d'), r = mulberry32(8801);
  /* el corcho: gris tostado, con su grano */ g.fillStyle = 'rgb(116,104,90)'; g.fillRect(0, 0, Wc, Hc); for (let i = 0; i < 70000; i++) { const v = r(); g.fillStyle = v < .5 ? `rgba(70,60,50,${.12 + r() * .2})` : `rgba(176,162,140,${.1 + r() * .18})`; g.fillRect(r() * Wc, r() * Hc, 2 + r() * 5, 2 + r() * 4); }
  /* agujeritos de chinchetas viejas */ for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(30,26,22,.6)'; g.beginPath(); g.arc(r() * Wc, r() * Hc, 1.6 + r() * 1.4, 0, TAU); g.fill(); }
  /* el marco de madera */ const mar = 54; g.fillStyle = 'rgb(58,46,38)'; g.fillRect(0, 0, Wc, mar); g.fillRect(0, Hc - mar, Wc, mar); g.fillRect(0, 0, mar, Hc); g.fillRect(Wc - mar, 0, mar, Hc); g.fillStyle = 'rgba(255,240,220,.12)'; g.fillRect(0, 0, Wc, 6); g.fillRect(0, 0, 6, Hc); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(mar, mar, Wc - 2 * mar, 10); g.fillRect(mar, mar, 10, Hc - 2 * mar);
  /* los sitios: cinco columnas, tres filas; el del roscón va dos veces (el segundo, encima y torcido) */ const cols = 5, cw = (Wc - 2 * mar) / cols, rows = 3, rh = (Hc - 2 * mar) / rows, L = [];
  const lista = []; RECORTES_MQ.forEach(R => { lista.push({ R }); if (R[0] === 'roscon') lista.push({ R, dup: true }); });
  lista.forEach((q, i) => { const cI = i % cols, rI = Math.floor(i / cols), w = Math.round(cw * (.8 + r() * .08)), x = mar + cI * cw + (cw - w) / 2 + (r() - .5) * 40, y = mar + rI * rh + 8 + (r() - .5) * 30, rot = (r() - .5) * .09 + (q.dup ? .05 : 0); L.push({ R: q.R, i, w, x, y, rot, seed: q.dup ? 900 + (i - 1) * 37 : 900 + i * 37, dup: q.dup }); });
  { const a = L.find(q => q.R[0] === 'roscon' && !q.dup), b = L.find(q => q.dup); b.w = a.w; b.seed = a.seed; b.y = a.y + 26; b.x -= 30; }
  c.R = [];
  for (const q of L) { const h = cosRecorteMQ(g, q.R, q.w, q.seed, false); g.save(); g.translate(q.x + q.w / 2, q.y + h / 2); g.rotate(q.rot); g.translate(-q.w / 2, -h / 2); cosRecorteMQ(g, q.R, q.w, q.seed); if (q.dup) { /* el segundo, recortado otra vez: un borde de tijera más torcido y una esquina doblada */ g.fillStyle = 'rgba(200,192,176,1)'; g.beginPath(); g.moveTo(q.w, h); g.lineTo(q.w - 60, h); g.lineTo(q.w, h - 60); g.closePath(); g.fill(); g.fillStyle = 'rgba(10,8,6,.35)'; g.beginPath(); g.moveTo(q.w - 60, h); g.lineTo(q.w, h - 60); g.lineTo(q.w - 8, h - 8); g.closePath(); g.fill(); } g.restore();
    c.R.push({ id: q.R[0] + (q.dup ? '2' : ''), x: q.x, y: q.y, w: q.w, h, rot: q.rot }); }
  /* una tira suelta, clavada sobre las columnas del último: el nombre, recortado de una cabecera y subrayado a boli (Tequila) */ { const w = cw - 70, x = Wc - mar - w - 10, y = Hc - mar - 120; g.save(); g.translate(x, y); g.rotate(-.05); g.fillStyle = 'rgba(10,8,6,.45)'; g.fillRect(10, 14, w, 150); g.fillStyle = 'rgb(226,222,210)'; g.fillRect(0, 0, w, 150); g.fillStyle = 'rgb(28,26,26)'; g.font = '120px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.fillText('RAMIRO LAGOS', w / 2, 116, w - 30); g.strokeStyle = 'rgba(30,40,110,.85)'; g.lineWidth = 7; g.beginPath(); g.moveTo(30, 132); g.quadraticCurveTo(w / 2, 142, w - 30, 128); g.stroke(); g.restore(); c.R.push({ id: 'nombre', x, y, w, h: 150, rot: -.05 }); }
  /* las chinchetas: una o dos por recorte */ for (const q of c.R) { const n = q.id === 'nombre' ? 2 : 1 + (hsh(q.x, q.y) < .35 ? 1 : 0); for (let j = 0; j < n; j++) { const fx = n === 1 ? .5 : (j ? .86 : .14), lx = q.w * fx - q.w / 2, ly = 22 - q.h / 2, cx = q.x + q.w / 2 + lx * Math.cos(q.rot) - ly * Math.sin(q.rot), cy = q.y + q.h / 2 + lx * Math.sin(q.rot) + ly * Math.cos(q.rot); cosChinchetaMQ(g, cx, cy, 1.15); } }
  return COS_MQ.corcho = c; }
/* EL CORCHO, EN PANTALLA (ver la cabecera) */
function recortesPantMQ(t, o = {}) { const C = cosRecortesLienzoMQ(), { W: Wc, H: Hc } = COS_CORCHO_MQ, a = clamp(o.a ?? 1) * (o.t0 == null ? 1 : clamp((t - o.t0) / .3)), asp = W / H;
  let vw = Wc * .62 / (o.zoom ?? 1), cx, cy; const pan = clamp(o.pan ?? .5), panY = clamp(o.panY ?? .5);
  if (o.foco) { const L = C.R.filter(q => q.id === o.foco || (o.foco === 'roscon' && q.id === 'roscon2')); if (L.length) { const x0 = Math.min(...L.map(q => q.x)), x1 = Math.max(...L.map(q => q.x + q.w)), y0 = Math.min(...L.map(q => q.y)), y1 = Math.max(...L.map(q => q.y + q.h)); cx = (x0 + x1) / 2; cy = (y0 + y1) / 2; vw = Math.max((x1 - x0) * 1.25, (y1 - y0) * 1.18 * asp) / (o.zoom ?? 1); } }
  vw = Math.min(vw, Wc, Hc * asp); const vh = vw / asp; if (cx == null) { cx = lerp(vw / 2, Wc - vw / 2, pan); cy = lerp(vh / 2, Hc - vh / 2, panY); } cx = clamp(cx, vw / 2, Wc - vw / 2); cy = clamp(cy, vh / 2, Hc - vh / 2);
  const sx = cx - vw / 2, sy = cy - vh / 2, s = W / vw, R = { x: W / 2, y: H / 2, w: W, h: H, rot: 0, a, recortes: C.R.map(q => ({ id: q.id, x: (q.x - sx) * s, y: (q.y - sy) * s, w: q.w * s, h: q.h * s })) }; if (a <= .01) return R;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.imageSmoothingEnabled = true; ctx.drawImage(C, sx, sy, vw, vh, 0, 0, W, H);
  /* las rayas de luz de las lamas, en diagonal, y la sombra de las aspas del ventilador que pasa */ const la = clamp(o.lamas ?? .55); if (la > 0) { ctx.save(); ctx.translate(W * .5, H * .5); ctx.rotate(-.42); const paso = H * .17, d0 = ((-sx * s * .35) % paso + paso) % paso; ctx.fillStyle = `rgba(4,4,8,${.5 * la})`; for (let i = -8; i <= 8; i++) ctx.fillRect(-W, i * paso + d0, W * 2, paso * .46); ctx.fillStyle = `rgba(255,252,240,${.07 * la})`; for (let i = -8; i <= 8; i++) ctx.fillRect(-W, i * paso + d0 + paso * .5, W * 2, paso * .4); ctx.restore(); }
  if (o.ventilador !== false) { const ph = ((t / 1.9) % 1 + 1) % 1; if (ph < .45) { const q = ph / .45; ctx.save(); ctx.translate(lerp(-W * .3, W * 1.3, q), H * .42); ctx.rotate(.5 + q * .8); const gr = ctx.createLinearGradient(-W * .08, 0, W * .08, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, 'rgba(0,0,0,.26)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(-W * .08, -H, W * .16, H * 2); ctx.restore(); } }
  /* el viñeteado del bar */ { const gv = ctx.createLinearGradient(0, 0, 0, H); gv.addColorStop(0, 'rgba(0,0,0,.35)'); gv.addColorStop(.25, 'rgba(0,0,0,0)'); gv.addColorStop(.75, 'rgba(0,0,0,0)'); gv.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = gv; ctx.fillRect(0, 0, W, H); }
  ctx.restore(); T0(); return R; }

LOAD_MO.push(['Recortando el Eco de Almagre…', () => { cosRecortesLienzoMQ(); cosFichaMQ(); cosLetreroMQ(true); cosLetreroMQ(false); for (let i = 0; i < 3; i++) cosMechonMQ(i); for (const f of ['para', 'arriba', 'abajo']) cosPalomaSprMQ(f); }]);

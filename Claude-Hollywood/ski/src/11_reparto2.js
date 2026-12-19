/* =====================================================================
   SKI · EL REPARTO DEL CAPÍTULO 2 (agente K): Pliego, la aldea de las setas, el Hongo, sus bocadillos y su utilería.
   Mismo sistema que 10_reparto.js (se concatena detrás y usa su kit: repCuadroSK, repElSK, repPolSK, repTuboSK…):
   cuadrícula de caracteres → paleta, contorno K por capa, misma escala de píxel que SKI (2,6 cm), luz de arriba a la
   izquierda. Todo es función de t; nada guarda estado entre cuadros; ningún ctx.filter.

   LOS PERSONAJES se registran en las tablas de monstruoSK (REP_ANIM_SK, REP_ANIM_T_SK, REP_UNA_SK, REP_AVANCE_SK,
   REP_EXTRA_SK y ELENCO), así que valen tal cual con
       monstruoSK(put_, t, id, x, z, o)                → { cabeza, pies, … }
   y, mejor todavía, con
       seresSK(put_, t, id, x, z, o)                   → lo mismo + puntos de enganche, el coro que habla, el brillo
   (seresSK = monstruoSK con extras: cuantiza las opciones continuas para no llenar la caché, abre la boca de los
   aldeanos cuando habla «aldea», anota POS.aldea, pinta el halo de las antorchas y devuelve dónde está cada cosa).
   Opciones comunes (las de monstruoSK): o.anim, o.t0 (cuándo empieza), o.dir (-1 = mira a la izquierda), o.expr,
   o.k (escala), o.y (alto en cm), o.a, o.luz / o.borde / o.sil (la luz de la escena), o.sombra, o.zs, o.loop / o.una,
   o.lento, o.i (cuadro fijo), o.habla (de serie: abre la boca mientras su línea de DLG se escribe), o.mira (-1: ojos a
   la izquierda), o.quien (otro nombre para POS). Las animaciones «una» se quedan en su último cuadro.
   Altura de la cabeza que anota POS[id]: la de ELENCO[id].cab (en px de sprite × 2,6 cm × k).

   · 'pliego'  · Pliego, el cofre mímico escribano (FIJO de la serie). ~24 px (cabeza: 18). Voz pedante.
       anims: reposo (tapa entreabierta, ojos que asoman) · cerrado (cofre quieto) · abrir* · cerrar* · hablar ·
              lengua* (saca la lengua de pergamino, que se desenrolla por el suelo) · escribir* (la letra aparece en la
              lengua, la recién escrita en tinta húmeda) · firmar* · sellar* (salta y deja el lacre) · ofrecer (alza la
              lengua con el contrato, como quien presenta un documento) · golpe* (se cierra de golpe, asustado) ·
              asustado (cerrado, temblando, asoma los ojos) · andar (patitas) · brazos (en brazos de SKI: patalea,
              se queja con la tapa) · encadenado (escribe, cansado, con la cadena) · rota* (la cadena se rompe).
       opciones: o.cadena (true | 'rota'), o.cadenaA ([dx, dy] px de sprite: el otro cabo, de serie [-30, 0]),
              o.escrito (0…1), o.tapa (grados), o.lengua (0…1), o.lenguaModo ('suelo' | 'ofrece' | 'colgando'),
              o.firma (0…1), o.sello (0…1), o.manos (las manos de SKI que lo sujetan).
       expr: pedante (de serie) | neutro | miedo | sorpresa | contento | enfado | parpadeo | abajo | triste.
       seresSK devuelve además R.lengua (la punta de la lengua) y R.cadena (el aro), en [x, alto, z].
   · 'mayor'   · la Seta Mayor: colmenilla anciana con chal lila y bastón. ~52 px (cab 44). Voz abuela.
       anims: reposo · andar · servir (con la tetera, el chorro de té) · palmada* · contrato (en alto, el original) ·
              sorpresa · siniestra (la sonrisa de la cena). o.tetera (false la quita), o.contrato (true: en la mano).
       expr: dulce (de serie: ojos de media luna) | abiertos | sorpresa | siniestro | parpadeo | enfado.
   · 'niscalo' (el guía, con pañuelo de hoja) y 'aldeano1'…'aldeano4' (níscalo chico, champiñón blanco,
       champiñón pardo con bigote, níscalo con zurrón). ~30 px (cab 19). Voz de pueblo; el coro es 'aldea'.
       anims: reposo · andar · correr · saluda* (se quita el sombrero) · mide (con la cinta métrica) · ofrece (brazos en
              alto, para la guirnalda) · lanza* (tira la red de micelio) · aplaude · siniestro (quietos, mirando).
       o.antorcha (true: farol de luciérnagas en la mano lejana; seresSK le pone halo), o.cinta (0…1: lo que asoma la cinta).
       expr: contento (de serie) | neutro | sorpresa | siniestro | miedo | parpadeo | triste.
       seresSK devuelve R.mano (la mano cercana), R.antorcha y R.cinta.
   · 'amanita1' (con bigote), 'amanita2' (la joven); 'amanita' es un alias de amanita1 (el que habla en DLG) · la guardia:
       amanitas rojas de lunares, con gorguera, banda y lanza. ~50 px (cab 34). seresSK anota POS.amanita.
       anims: reposo (firmes) · andar (marcial) · correr · ataca* (estocada con la lanza) · corta (la lanza atravesada:
              cortan el paso) · cae* (caen al barranco, dando vueltas) · rebota (en las esporas: aplasta y estira) ·
              mareada (sentada, con estrellas).
              EL COMBATE DEL PUENTE (* = una vez): molinete (gira la lanza delante y avanza; 8 cuadros de .06) ·
              barrido* (bajo, rasante: se carga 2 cuadros, barre en el 5.º, a +.24 s) · salto* (la estocada larga con salto: se
              agacha 3, despega en el 5.º, vuela hasta el 9.º y cae en zancada en el 10.º, a +.63 s; dy lleva un poco del vuelo, el arco lo pone la escena) ·
              bloqueo* (el asta atravesada a la altura de la cara; encaja en el 3.º, a +.14 s) · agacha (aplastada, para que
              pase otra por encima) · cabezazo* (se echa atrás, escarba, embiste con el sombrero; choca en el 7.º, a +.48 s, y
              queda mareada) · recibe* (la cabeza atrás, los brazos arriba; .4 s) · tambalea (a la pata coja en el borde,
              los brazos como aspas; bucle de .64 s) · manos (se mira las manos: vacías o con el palo; pon arma) · huye (los
              brazos al aire, pánico; avanza como correr) · pincha* (arriba y abajo, tres veces; abajo en +.1, +.3, +.5 s) · tira
              (de la lanza clavada) · combinado* (las dos a la vez: la lanza arriba y atrás, el grito, y el tajo de arriba
              abajo en el 5.º, a +.32 s).
              EL ARMA (o.arma, vale en todas): 'lanza' (de serie) | 'rota' (media lanza, astillada justo pasadas las manos) |
              'ninguna'. Pásala en o (monstruoSK la deja pasar: está en REP_EXTRA_SK) y entra en la caché del cuadro.
              expr: serio (de serie) | enfado | sorpresa | mareo | parpadeo | abajo (mirando las manos) | panico | ay (ojos
              apretados del golpe).
   · lanzaVuelaSK(put_, t, x, y, z, o) · la lanza de una amanita en el aire, girando sobre su centro: o.parte 'entera' |
       'punta' (la hoja con su trozo de asta, astillada) | 'asta' (el palo sin hoja); o.giro (rad; de serie t·10).
   · 'cocinero' · el rebozuelo cocinero: dorado, gorro de cocina, delantal y cucharón. ~50 px con el gorro (cab 34).
       anims: reposo · andar · correr · remueve (en la olla) · lanza* (tira el cucharón: se queda sin él) · recoge*
              (lo caza al volver). o.cucharon (false: sin cucharón). El cucharón en vuelo: cucharonVueloSK.
   · 'hongo'   · el Hongo: yesquero enorme y viejo, con gafas, sentado, teje. ~62 px (cab 44). Voz viejo.
       anims: reposo · teje (las agujas, la bufanda que crece) · aparta* (barre el tajo con el bastón) · desvia* (desvía la
              estocada con la punta) · barre* (el bastón por el suelo: zancadilla) · mira (por encima de las gafas) ·
              da* (le tiende la bufanda). expr: grunon (de serie) | neutro | cansado | sorpresa | parpadeo | tierno.
   · 'brusca'  · (de 10_reparto) más la animación come* (se come un contrato entero: el papel se arruga y desaparece);
       o.contrato (0…1) y o.traga (1 | 2: el bulto que baja por el cuello) para llevarlo a mano.
   · 'aldea'   · solo para el retrato del bocadillo del coro (tres aldeanos juntos); en escena, seresSK con los aldeanos.

   LA UTILERÍA (todas con put_, en [x, alto en cm, z]; las que dependen del tiempo usan t):
   · contratoSK(put_, t, x, y, z, o) · o.tipo: 'pila' (o.n hojas, 1…8, con cinta) | 'rollo' (con lacre) | 'hoja' |
       'firmado' (cuatro firmas y lacre) | 'original' (el de la Mayor: lazo y sello grande) | 'nuevo' (el de SKI);
       o.arruga (0…1), o.giro (radianes, para cuando vuela), o.k, o.dir, o.luz.
   · bufandaSK(put_, t, x, y, z, o) · la bufanda tejida (rayas rojo y verde musgo). o.modo: 'doblada' | 'colgada' |
       'puesta' (en SKI: se pinta en su x, z con y = 0, sus puntas ondean con t; o.dir, o.k, o.anim/o.t0 de SKI para
       seguir su vaivén).
   · guirnaldaSK(put_, t, x, y, z, o) · la guirnalda de hongos: o.modo 'puesta' (en SKI, igual que la bufanda) | 'suelta'.
   · cintaMedirSK(put_, t, A, B, o) · la cinta métrica de A a B ([x, alto, z]): amarilla, con rayas; o.comba (cm).
   · tazasTeSK(put_, t, x, y, z, o) · el servicio de té sobre una mesa (y = alto de la mesa): o.tazas (1…3), o.galletas
       (0…6, las que quedan), o.tetera (true), o.vapor (true: vapor que sube con t).
   · redMicelioSK(put_, t, x, y, z, o) · la red de micelio (hilos blancos que brillan, con nudos):
       o.modo 'vuela' (o.t0, o.desde [x, alto, z]: se abre en vuelo hasta x, y) | 'enreda' (sobre una figura: o.w, o.h en
       cm) | 'cortada' (o.t0: los hilos se sueltan y caen). o.dur.
   · cucharonSK(put_, t, x, y, z, o) · el cucharón suelto (o.giro). cucharonVueloSK(put_, t, t0, A, B, o): el vuelo
       de bumerán de A a B y vuelta (o.dur, de serie 1,4 s) → { pos, fase: 'ida' | 'vuelta' | 'fin', golpe: t de impacto }.
   · llevaPliegoSK(put_, t, x, z, o) · SKI corriendo (o andando) con Pliego en brazos, alineados cuadro a cuadro:
       o.anim ('correr' | 'andar' | 'reposo'), o.t0, o.dir, o.expr (SKI), o.parches, o.k, o.luz, o.pliego (las opciones de
       Pliego: anim de serie 'brazos', expr…). → { ski, pliego }. Anota POS.ski y POS.pliego.
   · espadaVuelaSK(put_, t, x, y, z, o) · la espada de SKI girando en el aire con el eje en el centro (o.giro).

   BOCADILLOS (familias nuevas de 17_bocadillos): pergamino (Pliego: pergamino enrollado con lacre), ganchillo (la Mayor:
   tapete de ganchillo con su mancha de té), corteza (el Hongo: yesca con la hebra de lana), seta (níscalo, el coro de la
   aldea, la guardia de amanitas y el cocinero, cada uno con su sombrero). Nombres: PLIEGO, LA SETA MAYOR, EL HONGO,
   NÍSCALO, LA ALDEA, AMANITA, EL COCINERO.
   PEDIDOS DEL CAPÍTULO 1: trasgo1–3 y ogro y brann 'correr'; escarchero 'embestida', 'retrocede', 'derrapa', 'puñetazo'
   (también 'punetazo'); espadaVuelaSK.
   ===================================================================== */
const REP2_TAU_SK = Math.PI * 2;
/* el paso del cuadro (opciones de animación) por un ancla rotada y escalada: para lo que cae, rueda y rebota */
function rep2TransSK(o, piv = [0, -20]) {
  const a = o.rot || 0, ca = Math.cos(a), sa = Math.sin(a), sx = o.sx ?? 1, sy = o.sy ?? 1, dx = o.dx || 0, dy = o.dy || 0;
  return p => { const x = (p[0] - piv[0]) * sx, y = (p[1] - piv[1]) * sy; return [piv[0] + x * ca - y * sa + dx, piv[1] + x * sa + y * ca + dy]; };
}
/* espejo de una fila de ojos (el ojo lejano de una pareja asimétrica) */
const rep2RevSK = r => r.split('').reverse().join('');
/* pone una pareja de ojos [izq, der] con su paleta; mira = -1 los gira */
function rep2OjosSK(g, x, y, E, gap, mira) { const L = E[0], R = E[1] || E[0].map(rep2RevSK), m = s => mira === -1 ? rep2RevSK(s) : s;
  repFilasSK(g, x, y, (mira === -1 ? R : L).map(m)); repFilasSK(g, x + L[0].length + gap, y, (mira === -1 ? L : R).map(m)); }
/* una polilínea por longitud: devuelve los puntos hasta la fracción k, y la longitud */
function rep2TramoSK(P, k) { let L = 0; const D = [0]; for (let i = 1; i < P.length; i++) { L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); D.push(L); }
  const s = L * repClampSK(k), out = [P[0]]; for (let i = 1; i < P.length; i++) { if (D[i] <= s) { out.push(P[i]); continue; }
    const u = (s - D[i - 1]) / Math.max(.001, D[i] - D[i - 1]); out.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]); break; }
  return { pts: out, L, s }; }
/* recorre una polilínea a pasos de 1 px: f(x, y, s, nx, ny) con la normal */
function rep2PorSK(P, f, paso = .5) { let s = 0; for (let i = 1; i < P.length; i++) { const A = P[i - 1], B = P[i], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < .01) continue;
  const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L; for (let d = 0; d < L; d += paso) f(A[0] + ux * d, A[1] + uy * d, s + d, -uy, ux); s += L; } }

/* =====================================================================
   PLIEGO · el cofre mímico escribano. Nogal oscuro con herrajes de latón, tapa de tonel con dos flejes, escudo de la
   cerradura y el pasador; los ojos asoman en la oscuridad de la boca, con sus quevedos de media luna; dientes de cofre
   (cuadrados) abajo y dos colmillos en cada esquina de la tapa; la lengua es una tira de pergamino que se desenrolla
   y sobre la que la letra aparece sola. La pluma va metida en el fleje (de adorno: escribe la lengua).
   El cofre se proyecta en 3/4: el frente (x de −8 a 9), el costado izquierdo y la tapa giran de verdad alrededor de la
   bisagra (P = la caja, LP = la tapa en sus coordenadas, cap = el perfil de tonel).
   Opciones de cuadro: tapa (grados), boca (+16°), dy, dx, fase (andar), cuelga (en brazos: las patas cuelgan), ojos,
   lengua (0…1), lenguaModo, escrito, firma, sello, cadena, cadenaA, manos, mov (líneas del golpe), sudor, polvo, onda.
   ===================================================================== */
const REP2_PAL_PLIEGO_SK = { K: REP_K_SK,
  a: [182, 124, 80], b: [142, 92, 58], c: [108, 66, 42], d: [76, 46, 31], e: [50, 29, 22], g: [88, 52, 34],
  O: [255, 230, 150], o: [232, 182, 84], P: [190, 134, 54], p: [132, 88, 34], q: [86, 56, 24],
  m: [104, 30, 42], n: [42, 12, 20], s: [146, 52, 64],
  T: [248, 242, 224], t: [204, 190, 162],
  Y: [252, 244, 218], y: [232, 216, 180], X: [196, 172, 130], x: [150, 124, 90],
  k: [34, 24, 30], v: [104, 62, 170],
  R: [200, 44, 50], r: [134, 26, 34], S: [244, 120, 110],
  Z: [252, 250, 244], G: [196, 220, 240],
  I: [164, 168, 182], i: [116, 120, 136], j: [72, 74, 90], h: [220, 224, 234],
  F: [252, 252, 248], f: [208, 206, 202],
  B: [52, 50, 62], u: [32, 30, 40], D: [222, 212, 190], W: [150, 206, 255] };
const REP2_OJOS_PLIEGO_SK = {   /* 3×3 en la oscuridad (Z blanco, k pupila, d párpado de madera); [izq, der] si no son simétricos */
  pedante: [['ddd', 'ZZk', 'Zkk'], ['ddd', 'ZZk', 'Zkk']], neutro: [['ZZZ', 'ZZk', 'Zkk'], ['ZZZ', 'ZZk', 'Zkk']],
  miedo: [['ZZZ', 'ZkZ', 'ZZZ']], sorpresa: [['ZZZ', 'ZkZ', 'ZZZ']], contento: [['...', '.Z.', 'Z.Z']],
  enfado: [['d..', 'Zdd', 'Zkk'], ['..d', 'ddZ', 'Zkk']], parpadeo: [['...', '...', 'ddd']], abajo: [['ddd', 'ddd', 'Zkk'], ['ddd', 'ddd', 'Zkk']],
  triste: [['..d', 'Zdd', 'Zkk'], ['d..', 'ddZ', 'Zkk']] };
const REP2_PDX_SK = -5, REP2_PDY_SK = -3, REP2_PDZ_SK = 10;
/* ---------- capítulo 5 · la lengua de Pliego que va a un punto y lo que sostiene.
   lenguaModo 'mide' (cinta métrica con rayas y uña de latón) | 'punta' (la lengua tal cual) | 'contrato' (la hoja bajo la mano que firma), los tres hacia
   o.lenguaA = [x, alto] en px de su cuadro (x hacia delante desde su centro, alto sobre su suelo; hasta 54 × 56); 'lee' (se la pone delante de los ojos);
   'pluma' (sostiene la pluma: o.pluma = [x, alto] del plumín); 'libro' (lleva el libro cerrado: o.libroP = [x, alto]). o.toque (1 · 2): chispa en la punta. */
function rep2Lengua5SK(o, modo, b, rimY, dx) {
  const cur = (P1, A, comba) => { const c = [(P1[0] + A[0]) / 2, (P1[1] + A[1]) / 2 + comba], out = []; for (let i = 0; i <= 8; i++) { const u = i / 8, v = 1 - u; out.push([v * v * P1[0] + 2 * u * v * c[0] + u * u * A[0], v * v * P1[1] + 2 * u * v * c[1] + u * u * A[1]]); } return out; };
  const pt = (q, def) => { const a = Array.isArray(q) ? q : def; return [Math.max(-40, Math.min(54, a[0])) + dx, -Math.max(-4, Math.min(56, a[1]))]; };
  if (modo === 'mide' || modo === 'punta' || modo === 'contrato') { let A = pt(o.lenguaA, modo === 'mide' ? [36, 34] : modo === 'punta' ? [30, 22] : [32, 28]); if (modo === 'contrato') A = [A[0] - 3, A[1] + 3];
    const P1 = [b[0] + 3, b[1] - 1.5]; return [b, ...cur(P1, A, modo === 'mide' ? 1.5 : 3)]; }
  if (modo === 'lee') return [b, [b[0] + 5, rimY - 1.5], [b[0] + 10, rimY - 4], [b[0] + 12, rimY - 9], [b[0] + 11, rimY - 15]];
  if (modo === 'pluma') { const N = pt(o.pluma, [22, 20]), H = [N[0] + 1, N[1] - 3], P1 = [b[0] + 4, rimY - 3]; return [b, ...cur(P1, H, H[1] < P1[1] - 6 ? -6 : -4)]; }
  if (modo === 'libro') { const B = pt(o.libroP, [16, 8]), P1 = [b[0] + 3, rimY - 3]; return [b, ...cur(P1, B, -5)]; }
  return null; }
function rep2Pliego5SK(g, o, modo, pts, tip, lk, b, rimY) {
  const PAP = 'YYyXx', x = Math.round(tip[0]), y = Math.round(tip[1]);
  if (modo === 'mide') { rep2PorSK(pts, (px, py, d) => { const q = Math.round(d); if (Math.abs(d - q) < .26 && q > 3 && q % 3 === 0) repSobreSK(g, px, py, q % 9 === 0 ? 'k' : 'x', 'YyX'); });
    repFilasSK(g, x - 1, y - 1, ['oP', 'Pp']); }
  if (modo === 'contrato' && lk > .75) { /* la hoja: el renglón de la firma queda en lenguaA (donde llega la mano que firma) */
    const ax = x + 3, ay = y - 3; repPolSK(g, [[ax - 8, ay - 9], [ax + 4, ay - 10], [ax + 5, ay + 3], [ax - 7, ay + 4]], PAP, { cur: .3, l: .3 });
    for (let j = 0; j < 4; j++) repLineaSK(g, ax - 6, ay - 8 + j * 2, ax + 2 - (j === 3 ? 4 : 0), ay - 8.3 + j * 2, j ? 'x' : 'k', 'YyX');
    repLineaSK(g, ax - 5, ay + 1, ax + 2, ay + 1, 'X', 'Yy');
    const fi = o.firma || 0; if (fi > 0) { const F = ['.v.vv.v', 'v.vv.v.'], n = Math.ceil(fi * 7); F.forEach((r, j) => { for (let i = 0; i < n; i++) if (r[i] !== '.') repPonSK(g, ax - 5 + i, ay - 1 + j, 'v'); }); }
    const se = o.sello || 0; if (se > 0) { const c = [ax + 2, ay + 1]; if (se < .5) repElSK(g, c[0], c[1] - (1 - se * 2) * 4, 1.2, 1.2, 'SRRrr'); else { repElSK(g, c[0], c[1], 2, 1.7, 'SRRrr', { l: .2 }); repPonSK(g, c[0], c[1], 'r'); } } }
  if (modo === 'lee' && lk > .8) { /* la hoja delante de los ojos; los renglones corren con o.onda */
    const ax = b[0] + 8, ay = rimY - 20, w = Math.round(((o.onda || 0) % 1) * 4); repPolSK(g, [[ax, ay], [ax + 8, ay + 1], [ax + 9, ay + 13], [ax + 1, ay + 12]], PAP, { cur: .25, l: .3 });
    for (let j = 0; j < 6; j++) { const yy = ay + 2 + j * 2 - (w % 2); if (yy > ay + 11 || yy < ay + 1) continue; repLineaSK(g, ax + 2, yy, ax + 7 - ((j + w) % 3 === 0 ? 3 : 0), yy + .2, (j + w) % 4 === 0 ? 'k' : 'x', 'YyX'); } }
  if (modo === 'pluma') { /* la pluma: el plumín abajo y la barba hacia arriba y atrás; la punta de la lengua la abraza */
    const N = [x - 1, y + 3]; repTuboSK(g, [N, [N[0] + .6, N[1] - 4], [N[0] + 1.6, N[1] - 8], [N[0] + 2.6, N[1] - 12]], [.5, 1.3, 2, .7], 'FFffx', { l: .3 }); repLineaSK(g, N[0], N[1], N[0] + 2.6, N[1] - 12, 'f', 'F'); repPonSK(g, N[0] + 3, N[1] - 7, 'x');
    repPonSK(g, N[0], N[1], 'k'); repPonSK(g, x, y, 'X'); repPonSK(g, x + 1, y - 1, 'y'); if (o.gota) repPonSK(g, N[0], N[1] + 1 + (o.gota > 1 ? 1 : 0), 'k'); }
  if (modo === 'libro') rep2TomoSK(g, x, y, 1); }
/* el libro cerrado (tapas de cuero granate, el canto de las hojas y las cantoneras de latón) y el abierto */
function rep2TomoSK(g, x, y, cinta) { repPolSK(g, [[x - 5, y - 2], [x + 5, y - 3], [x + 6, y + 2], [x - 4, y + 3]], 'SRrmn', { cur: .2, l: .1 });
  repLineaSK(g, x - 4, y + 3, x + 6, y + 2, 'F'); repLineaSK(g, x - 3, y + 4, x + 6, y + 3, 'r'); repPonSK(g, x - 5, y - 2, 'P'); repPonSK(g, x + 5, y - 3, 'P'); repPonSK(g, x + 6, y + 3, 'P');
  if (cinta) { repLineaSK(g, x, y - 3, x + 1, y + 3, 'Y'); repLineaSK(g, x + 1, y - 3, x + 2, y + 3, 'y'); } }
function rep2LibroSK(g, o, dx) { const X = 13 + dx;
  if (o.libro === 2) { rep2TomoSK(g, X + 10, -1, 0); return; }
  repPolSK(g, [[X - 1, -5], [X + 20, -5.5], [X + 23, 3], [X + 2, 3.5]], 'SRrmn', { cur: .2, l: .1 });
  repPolSK(g, [[X, -5], [X + 9.5, -5.5], [X + 11.5, 2], [X + 2, 2.5]], 'FFFfX', { cur: .15, l: .4 }); repPolSK(g, [[X + 10.5, -5.5], [X + 19, -5], [X + 22, 2.5], [X + 12.5, 2]], 'FFFfX', { cur: .15, l: .4 });
  repLineaSK(g, X + 10, -5.5, X + 12, 2, 'X');
  /* las dos columnas: el título de cada una, los renglones de ENTRA (libroEsc) y el hueco en blanco de SALE */
  repLineaSK(g, X + 2, -4, X + 7, -4, 'k', 'Ff'); repLineaSK(g, X + 12.5, -4, X + 17, -4, 'k', 'Ff');
  const n = Math.round(3 * repClampSK(o.libroEsc ?? 1)); for (let j = 0; j < n; j++) repLineaSK(g, X + 2.5 + j * .5, -2 + j * 1.5, X + 8 + j * .5 - (j === 2 ? 2 : 0), -2 + j * 1.5, j === n - 1 && (o.libroEsc ?? 1) < 1 ? 'v' : 'x', 'Ff'); }

function rep2PliegoSK(o = {}) {
  const C = repCuadroSK(100, 64, 44, 58), MAD = 'abcde', LAT = 'OoPpq', PAP = 'YYyXx', HIE = 'hIijj', ex = o.expr || o.expr0 || 'pedante';
  const x0 = -8, x1 = 9, xm = .5, anda = o.fase !== undefined && !o.cuelga, alz = anda ? 3 : o.cuelga ? 2 : 0;
  const dx = Math.round(o.dx || 0), yb = -3 - alz + Math.round(o.dy || 0), yt = yb - 10;
  const P = (x, z, h) => [x + dx + REP2_PDX_SK * z / REP2_PDZ_SK, yt + REP2_PDY_SK * z / REP2_PDZ_SK - h];
  const fi = Math.max(0, Math.min(118, (o.tapa ?? 40) + (o.boca ? 16 : 0))) * Math.PI / 180, cf = Math.cos(fi), sf = Math.sin(fi);
  const LP = (x, zl, hl) => { const dz = zl - REP2_PDZ_SK; return P(x, REP2_PDZ_SK + dz * cf + hl * sf, -dz * sf + hl * cf); };
  const cap = (x, th) => LP(x, 5 - 5 * Math.cos(th), 5.5 * Math.sin(th)), TH = repN8(13, i => i / 12 * Math.PI);
  /* la cadena: del aro del costado al otro cabo (detrás de todo lo demás si va al suelo) */
  const aro = P(x0, 5, -5), cad = o.cadena;
  if (cad) C.capa(g => { const E = o.cadenaA || [-30, 0], rota = cad === 'rota';
    const tramo = (A, B, comba, n0, n1) => { for (let i = n0; i <= n1; i++) { const u = i / 16, x = A[0] + (B[0] - A[0]) * u, y = A[1] + (B[1] - A[1]) * u + Math.sin(u * Math.PI) * comba;
      if (i % 2) { repPonSK(g, x, y, 'I'); repPonSK(g, x + 1, y, 'i'); repPonSK(g, x, y - 1, 'h'); } else { repPonSK(g, x, y, 'i'); repPonSK(g, x, y + 1, 'j'); } } };
    if (!rota) tramo(aro, E, 6, 1, 16);
    else { /* el cabo que cuelga del aro (cuatro eslabones y el abierto) y el que se queda en el suelo */
      for (let i = 1; i <= 5; i++) { const x = aro[0] - 1 - i * .4, y = aro[1] + i * 1.6; repPonSK(g, x, y, i % 2 ? 'I' : 'i'); if (i % 2) repPonSK(g, x - 1, y, 'h'); }
      repPonSK(g, aro[0] - 4, aro[1] + 9, 'I'); repPonSK(g, aro[0] - 2, aro[1] + 9, 'I');
      for (let i = 0; i <= 6; i++) { const x = E[0] + i * 1.6, y = E[1] - .2; repPonSK(g, x, y, i % 2 ? 'I' : 'i'); if (i % 2) repPonSK(g, x, y - 1, 'h'); } }
    repFilasSK(g, E[0] - 2, E[1] - 2, ['.jjj.', 'jIhIj', 'jjjjj']); });
  /* las patas: bolitas de latón en reposo; patitas de madera con uñas de latón al andar o colgando */
  const pata = (bx, by, gy, ph) => C.capa(g => {
    if (!alz) { repElSK(g, bx, by + 1.6, 1.9, 1.7, LAT); return; }
    const p = o.fase !== undefined ? repPasoSK(ph, 1.6, 1.6) : [0, 0], a = o.cuelga ? [bx + p[0] * .8 - .5, by + 4 + p[1] * .6] : [bx + p[0], gy - 1 + p[1]];
    repTuboSK(g, [[bx, by], [(bx + a[0]) / 2 + .6, (by + a[1]) / 2], a], [1.5, 1.2, 1.1], MAD); repElSK(g, a[0] + .8, a[1] + .6, 1.6, .9, LAT); });
  { const bl = P(x0 + 1.5, 10, -10), fl = P(x0 + 1.5, 0, -10), fr = P(x1 - 1.5, 0, -10), f = o.fase || 0;
    pata(bl[0], bl[1], REP2_PDY_SK, f + .25); pata(fl[0], fl[1], 0, f); pata(fr[0], fr[1], 0, f + .5); }
  /* el costado (le da la luz) con sus tablas y las cantoneras */
  C.capa(g => { repPolSK(g, [P(x0, 0, 0), P(x0, 10, 0), P(x0, 10, -10), P(x0, 0, -10)], MAD, { l: .28, cur: .45 });
    for (const h of [-3.4, -6.8]) repLineaSK(g, ...P(x0, .6, h), ...P(x0, 9.6, h), 'g', 'abcd');
    for (const z of [0, 10]) { const A = P(x0, z, 0), B = P(x0, z, -10); repLineaSK(g, A[0] + (z ? 1 : -1) * 0, A[1] + 1, B[0], B[1] - 1, z ? 'p' : 'P'); }
    repLineaSK(g, ...P(x0, .5, -9.6), ...P(x0, 9.5, -9.6), 'd', 'abcde');
    /* el aro de la cadena */
    if (cad) repFilasSK(g, aro[0] - 1, aro[1] - 1, ['.I.', 'h.i', '.i.']); });
  /* el frente: tablas, vetas, los dos flejes, el zócalo y el escudo de la cerradura */
  C.capa(g => { repPolSK(g, [P(x0, 0, 0), P(x1, 0, 0), P(x1, 0, -10), P(x0, 0, -10)], MAD, { cur: .55, l: .05 });
    for (const h of [-3.4, -6.8]) repLineaSK(g, ...P(x0 + 1, 0, h), ...P(x1 - 1, 0, h), 'g', 'abcde');
    for (const [x, h, n] of [[-5, -1.6, 3], [3, -1.8, 2], [-2, -5, 4], [6, -5.2, 2], [-6, -8.4, 3], [1, -8.6, 3]]) repLineaSK(g, ...P(x, 0, h), ...P(x + n, 0, h), 'd', 'bc');
    for (const x of [x0 + 2.5, x1 - 2.5]) { repLineaSK(g, ...P(x, 0, -.4), ...P(x, 0, -9.6), 'P', MAD); repLineaSK(g, ...P(x - 1, 0, -.4), ...P(x - 1, 0, -9.6), 'o', MAD);
      for (const h of [-2, -8]) repSobreSK(g, ...P(x, 0, h), 'O'); }
    repLineaSK(g, ...P(x0, 0, -9.4), ...P(x1, 0, -9.4), 'd'); repLineaSK(g, ...P(x0, 0, -10), ...P(x1, 0, -10), 'e');
    for (const [x, h] of [[x0, -.4], [x1, -.4], [x0, -9.4], [x1, -9.4]]) { const c = P(x, 0, h); repPonSK(g, c[0], c[1], 'P'); repPonSK(g, c[0] + (x === x0 ? 1 : -1), c[1], 'p'); repPonSK(g, c[0], c[1] + (h > -5 ? 1 : -1), 'p'); }
    const e = P(xm - 1.5, 0, -2.2); repFilasSK(g, e[0], e[1], ['oPPp', 'PkkP', 'PPkp', '.pp.']); });
  /* la boca: el hueco de la caja (paladar) y la sombra bajo la tapa; los ojos, los dientes de abajo y la lengua */
  const rimY = Math.round(yt), lidF = [LP(x0 + 1, 0, 0), LP(x1 - 1, 0, 0)], abierta = fi > .04;
  /* los ojos viven en la sombra de la tapa abierta (su cara de dentro mira a cámara en cuanto pasa de ~17°): entre los colmillos y los dientes */
  const OJ = LP(xm, 3.2, 0), ojos = () => { if (!abierta) return; C.capa(g => { const E = REP2_OJOS_PLIEGO_SK[ex] || REP2_OJOS_PLIEGO_SK.pedante, ey = Math.round(OJ[1]) - 1, xl = Math.round(OJ[0]) - 4;
    rep2OjosSK(g, xl, ey, E, 2, o.mira);
    /* los quevedos de media luna (latón), con el puente */
    for (const x of [xl, xl + 5]) { repPonSK(g, x - 1, ey + 2, 'p'); repLineaSK(g, x, ey + 3, x + 2, ey + 3, 'P'); repPonSK(g, x, ey + 3, 'o'); repPonSK(g, x + 3, ey + 2, 'p'); }
    repPonSK(g, xl + 3, ey + 1, 'P'); repPonSK(g, xl + 4, ey + 1, 'P'); }, undefined, null); };
  if (abierta) C.capa(g => { repPolSK(g, [P(x0 + 1, 0, 0), P(x1 - 1, 0, 0), P(x1 - 1, 10, 0), P(x0 + 1, 10, 0)], 'mmmns', { rim: false, borde: false });
    repPolSK(g, [P(x0 + 1, 0, 0), P(x1 - 1, 0, 0), lidF[1], lidF[0]], 'nnnnn', { rim: false, borde: false }); }, undefined, null);
  if (abierta && o.botones) rep2Pliego6SK(C, o, 'dentro', { x0, x1, xm, dx, rimY, P });
  if (abierta) C.capa(g => { for (let x = x0 + 2; x <= x1 - 2; x++) { const q = (x - x0) % 3, X = x + dx; if (q === 1) { repPonSK(g, X, rimY - 1, 's'); continue; }
    repPonSK(g, X, rimY - 1, q ? 't' : 'T'); repPonSK(g, X, rimY - 2, 'T'); } }, undefined, null);
  /* capítulo 4 · el acta tendida delante de él, en su mismo suelo (el mostrador o la mesa donde está subido): torcida (actaSesgo px) o cuadrada, y con su lacre */
  if (o.acta) C.capa(g => { const s = o.actaSesgo || 0, ACT = 'FFFfX', Q = [[12 + dx + s, -4 - (s > 1 ? 1 : 0)], [30 + dx + s, -4 + (s > 2 ? 1 : 0)], [34 + dx - s * .4, 2], [16 + dx - s * .4, 2 + (s > 1 ? 1 : 0)]];
    repPolSK(g, Q, ACT, { cur: .15, l: .4 });
    for (const [y, a, b2] of [[-3, 15, 28], [-2, 16, 29], [-1, 16, 27], [0, 17, 30], [1, 18, 26]]) for (let x = a; x <= b2; x++) if ((x * 7 + y * 3) % 5 && (y & 1 || x % 3)) repSobreSK(g, x + dx + s * (y < -1 ? .8 : .3), y, y === -3 ? 'k' : 'x', 'Ff');
    const se = o.actaSello || 0; if (se > 0) { const c = [29.5 + dx, .4]; if (se < .5) repElSK(g, c[0], c[1] - (1 - se * 2) * 9 - 3, 1.3, 1.3, 'SRRrr'); else { repElSK(g, c[0], c[1], 2.3, 1.5, 'SRRrr', { l: .2 }); repPonSK(g, c[0], c[1], 'r'); repPonSK(g, c[0] - 1, c[1] - 1, 'S'); } } });
  /* capítulo 5 · el libro de las dos columnas, delante de él y en su mismo suelo: 1 abierto (libroEsc 0…1: renglones de la columna de la izquierda) · 2 cerrado */
  if (o.libro === 1 || o.libro === 2) C.capa(g => rep2LibroSK(g, o, dx));
  /* la lengua de pergamino */
  const lk = repClampSK(o.lengua || 0), modo = o.lenguaModo || 'suelo'; let punta = null;
  if (abierta && lk > .01) C.capa(g => { const b = [xm + 1.5 + dx, rimY - 1];
    let Pth; const C5 = rep2Lengua5SK(o, modo, b, rimY, dx);
    if (C5) Pth = C5;
    else if (modo === 'ofrece') Pth = [b, [b[0] + 4, rimY - 2.6], [b[0] + 9, rimY - 4.2], [b[0] + 14, rimY - 4.4]];
    else if (modo === 'colgando') { const w = Math.sin((o.onda || 0) * REP2_TAU_SK) * 1.4; Pth = [b, [b[0] + 1.4, rimY + 2], [b[0] + 1 + w, rimY + 5.5]]; }
    else if (modo === 'flota') { /* capítulo 4: bajo el agua, la lengua sube ondeando por un lado de la boca */ const w = Math.sin((o.onda || 0) * REP2_TAU_SK) * 1.6, v = Math.cos((o.onda || 0) * REP2_TAU_SK) * 1.6, c = [b[0] + 4.5, rimY - 1];
      Pth = [c, [c[0] + 3.5, rimY - 3], [c[0] + 5 + w, rimY - 8], [c[0] + 4.5 + v, rimY - 14], [c[0] + 6 - w, rimY - 20], [c[0] + 5.5 - v, rimY - 25]]; }
    else if (modo === 'dedos') { /* capítulo 4: la lengua baja hasta el papel que tiene delante */ Pth = [b, [b[0] + 5, rimY - 3], [b[0] + 11, rimY - 1.5], [b[0] + 15.5, rimY + 3]]; }
    else Pth = [b, [b[0] + 1.2, rimY + 1.5], [b[0] + 1.8, yb - .5], [b[0] + 3.2, 1.2], [b[0] + 6, 2], [b[0] + 38, 2]];
    const T = rep2TramoSK(Pth, modo === 'suelo' || C5 ? lk : Math.min(1, lk * 1.4)), tip = T.pts[T.pts.length - 1]; punta = tip;
    repTuboSK(g, T.pts, C5 && modo !== 'lee' ? 1.25 : 1.7, PAP, { l: .2 });
    if (C5) rep2Pliego5SK(g, o, modo, T.pts, tip, lk, b, rimY);
    if (modo === 'dedos' && lk > .9) { /* tres dedos de lengua sobre el acta: dan toquecitos a los bordes */ const d = o.dedos || 0, n = d === 4 ? 0 : [0, 1, 0, 1][d % 4], lev = d === 4 ? 0 : d < 2 ? 0 : 1;
      for (const [fx, fy, q] of [[13 + n, -1, 0], [17, 1 - (d % 2 ? lev : 0), 1], [21 - n, -1, 2]]) { const F = [fx + dx, fy - (d !== 4 && d % 2 === q % 2 ? 1 : 0)]; repTuboSK(g, [tip, [(tip[0] + F[0]) / 2 + (q - 1) * 1.2, (tip[1] + F[1]) / 2 - 1], F], [1.3, 1.1, .9], PAP, { l: .2 }); repPonSK(g, F[0], F[1], 'X'); } }
    /* la letra pequeña (en el suelo: dos renglones; la recién escrita, húmeda) */
    const esc = o.escrito ?? 0, s0 = modo === 'suelo' ? 12 : 3, sw = s0 + (T.s - s0) * repClampSK(esc);
    if (modo === 'suelo' && esc > 0) for (let X = Math.ceil(b[0] + 6); X <= tip[0] - 2; X++) { const s = s0 + (X - b[0] - 6) + 1; if (s > sw) break;
      const hum = sw - s < 3 && esc < .999, w = Math.floor((X - b[0]) / 6), pal = (X - b[0]) % 6;
      for (const [row, sd] of [[1, 3], [2.4, 7]]) if (pal !== 5 && hsh(X * .37 + w, sd) < .72) repSobreSK(g, X, row, hum ? 'v' : 'k', 'YyX'); }
    if (modo === 'suelo' && (o.firma || 0) > 0 && tip[0] > b[0] + 14) { const fx = Math.round(tip[0]) - 7, F = ['.k.kk.', 'k.kk.k', '.kk..v'], n = Math.ceil(o.firma * 6);
      F.forEach((r, j) => { for (let i = 0; i < n; i++) if (r[i] !== '.') repSobreSK(g, fx + i, 1 + j * .7, o.firma < 1 && i === n - 1 ? 'v' : r[i], 'YyXk'); }); }
    if (modo === 'suelo') { /* el rollo que queda por desenrollar, en la punta */ const r = 2.2 * (1 - lk) + .9; if (lk < .999) { repElSK(g, tip[0] + 1, tip[1] - r + 1, r + .3, r, PAP, { l: .25 }); repPonSK(g, tip[0] + 1, tip[1] - r + 1, 'x'); } }
    if (modo === 'ofrece') { /* la punta se ensancha en una hoja: el contrato que presenta */ const h = [[tip[0] - 1, rimY - 7], [tip[0] + 9, rimY - 8], [tip[0] + 10, rimY + 4], [tip[0], rimY + 5]];
      repPolSK(g, h, PAP, { cur: .3, l: .3 }); const n = Math.round(5 * repClampSK(esc || 1));
      for (let j = 0; j < 5; j++) if (j < n) repLineaSK(g, tip[0] + 1, rimY - 6 + j * 2, tip[0] + 7 - (j === 4 ? 3 : 0), rimY - 6 + j * 2 - .2, 'x', 'YyX');
      repLineaSK(g, tip[0] + 1, rimY + 3, tip[0] + 5, rimY + 3, 'k', 'YyX'); }
    if ((o.sello || 0) > 0 && !C5) { const c = modo === 'ofrece' ? [tip[0] + 7, rimY + 2] : [tip[0] - 2.5, 1.2], s = o.sello;
      if (s < .5) repElSK(g, c[0], c[1] - (1 - s * 2) * 3, 1.2, 1.2, 'SRRrr'); else { repElSK(g, c[0], c[1], 2.2, 1.8, 'SRRrr', { l: .2 }); repPonSK(g, c[0], c[1], 'r'); repPonSK(g, c[0] - 1, c[1] - 1, 'S');
        if (s > .7) repPonSK(g, c[0] + 1, c[1] + 2, 'R'); } } });
  /* capítulo 5 · el toque de la punta (una chispa, sin contorno) */
  if (o.toque && punta && lk > .9) { const tp = punta; C.capa(g => { for (const [a, b2] of o.toque > 1 ? [[2, -3], [4, 0], [2, 3], [-1, -4]] : [[2, -2], [3, 1], [0, -3]]) repPonSK(g, tp[0] + a, tp[1] + b2, 'Z'); }, undefined, null); }
  /* la tapa de tonel: casco, testero, duelas, flejes, el canto de latón, la pluma y el pasador */
  const tapa = () => {
    C.capa(g => { const Q = [...TH.map(th => cap(x1, th)), ...TH.slice().reverse().map(th => cap(x0, th))]; repPolSK(g, Q, MAD, { cur: .7, l: .22 });
      for (const th of [.75, 1.45, 2.2]) repLineaSK(g, ...cap(x0 + .5, th), ...cap(x1 - .5, th), 'g', 'abcde');
      for (const x of [x0 + 2.5, x1 - 2.5]) for (let i = 1; i < TH.length; i++) { repLineaSK(g, ...cap(x, TH[i - 1]), ...cap(x, TH[i]), 'P', MAD); repLineaSK(g, ...cap(x - 1, TH[i - 1]), ...cap(x - 1, TH[i]), 'o', MAD); }
      repLineaSK(g, ...cap(x0, .12), ...cap(x1, .12), 'P', MAD); repLineaSK(g, ...cap(x0, .42), ...cap(x1, .42), 'p', MAD);
      for (const x of [x0 + 2.5, x1 - 2.5]) repSobreSK(g, ...cap(x, 1.57), 'O'); });
    C.capa(g => { repPolSK(g, TH.map(th => cap(x0, th)), MAD, { cur: .6, l: .38 }); repLineaSK(g, ...cap(x0, .15), ...cap(x0, Math.PI - .15), 'g', 'abc'); });
    /* la cara de dentro de la tapa (terciopelo en sombra: la boca), los ojos en ella y luego los colmillos */
    if (fi > .3) { C.capa(g => { repPolSK(g, [LP(x0 + .5, 0, 0), LP(x1 - .5, 0, 0), LP(x1 - .5, 10, 0), LP(x0 + .5, 10, 0)], fi > 1.2 ? 'smmnn' : 'mnnnn', { rim: false, cur: .5, l: -.2 });
      for (let x = x0 + 1; x <= x1 - 1; x++) repSobreSK(g, ...LP(x, .6, 0), 'm', 'n'); }); ojos(); }
    /* los colmillos de las esquinas de la tapa (cuadrados, hacia la boca) */
    C.capa(g => { for (const x of [x0 + 1, x0 + 2, x1 - 2, x1 - 1]) { const A = LP(x, .3, -.2), B = LP(x, .3, -1.9); repPonSK(g, A[0], A[1], 'T'); repPonSK(g, B[0], B[1], (x === x0 + 2 || x === x1 - 2) ? 't' : 'T'); } }, undefined, null);
    /* el pasador del cierre, colgando del canto */
    if (fi <= .3) C.capa(g => { const Q = [LP(xm - 1.6, -.1, .6), LP(xm + 1.6, -.1, .6), LP(xm + 1.6, -.1, -3), LP(xm - 1.6, -.1, -3)]; repPolSK(g, Q, LAT, { cur: .5 }); const c = LP(xm, -.2, -2); repPonSK(g, c[0], c[1], 'q'); });
    /* la pluma metida en el fleje lejano (si no la lleva en la lengua: o.pluma) */
    if (!o.pluma) C.capa(g => { const A = cap(x1 - 2.5, 1.35), B = [A[0] + 3, A[1] - 7], M = [A[0] + 1.6, A[1] - 3.6]; repTuboSK(g, [A, M, B], [.6, 1.4, .5], 'FFffx', { l: .3 }); repLineaSK(g, A[0], A[1], B[0], B[1], 'f', 'F'); });
  };
  tapa();
  /* las manos de SKI que lo llevan (guante cercano abajo a la izquierda; el lejano agarra la tapa por la derecha) */
  if (o.manos) C.capa(g => { const a = P(x0 + 1, 0, -10), b = P(x1, 0, -4.5); repFilasSK(g, a[0] - 2, a[1] - 2, ['.BBu', 'BBBBu', 'uBBBu', '.uuu']); repFilasSK(g, b[0] - 1, b[1] - 1, ['BBu', 'BBBu', 'uBu']); });
  /* el golpe: líneas de movimiento sobre la tapa, el polvo, el sudor del miedo */
  if (o.mov) C.capa(g => { const t0 = P(xm, 4, 9); for (const [ddx, h] of [[-7, 0], [0, -2], [7, 0]]) repLineaSK(g, t0[0] + ddx, t0[1] + h, t0[0] + ddx + (ddx > 0 ? 1 : ddx < 0 ? -1 : 0), t0[1] + h - 3, 'Z'); }, undefined, null);
  if (o.polvo) C.capa(g => { const n = o.polvo; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = (s < 0 ? x0 - 2 : x1 + 2) + s * (i * 2 + n), y = -1 - (i % 2) - (n > 1 ? 1 : 0); repPonSK(g, x, y, 'D'); if (i === 1) repPonSK(g, x + s, y - 1, 'D'); } }, undefined, null);
  if (o.sudor) C.capa(g => { const c = P(x1 + 2, 0, 3 + (o.sudor % 2)); repFilasSK(g, c[0], c[1], ['.W', 'WW', 'WZ']); }, undefined, null);
  /* capítulo 4 · el cangrejito que escupe ([x, y, cuadro]), las burbujas que se le escapan por la boca y la lágrima (que es agua de mar) */
  if (o.cangrejo) C.capa(g => { const [cx, cy, cf] = o.cangrejo; repFilasSK(g, Math.round(cx) - 3, Math.round(cy) - 3, (cf | 0) % 2 ? ['.R...R.', '.RZRZR.', 'RRRSRRR', '.r.r.r.'] : ['R.....R', 'RRZRZRR', '.RRSRR.', 'r..r..r']); });
  if (o.burb !== undefined) C.capa(g => { const B0 = [x1 - 1 + dx, rimY - 3]; for (let i = 0; i < 4; i++) { const u = ((o.burb + i / 4) % 1 + 1) % 1, y = B0[1] - u * (B0[1] + 56), x = B0[0] - i * 3.4 + Math.sin(u * 7 + i * 2.2) * 1.8;
    if (u < .18) repPonSK(g, x, y, 'G'); else if (u < .92) repFilasSK(g, Math.round(x), Math.round(y), i % 2 ? ['GZ', 'GG'] : ['.G.', 'GZG', '.G.']); else repPonSK(g, x, y, 'Z'); } }, undefined, null);
  if (o.lagrima && abierta && fi > .3) C.capa(g => { const ey = Math.round(OJ[1]) - 1, xl = Math.round(OJ[0]) - 4; repPonSK(g, xl, ey + 2, 'W'); repPonSK(g, xl - 1, ey + 3 + (o.lagrima > 1 ? 1 : 0), 'W'); if (o.lagrima > 1) { repPonSK(g, xl + 7, ey + 2, 'W'); repPonSK(g, xl + 8, ey + 3, 'W'); } }, undefined, null);
  if (o.suelta !== undefined || o.terrones !== undefined || (o.hilo && punta) || o.huele !== undefined || (o.botones && fi < 1.2)) rep2Pliego6SK(C, o, 'fuera', { x0, x1, xm, dx, rimY, P, punta });
  C.out.punta = punta; C.out.aro = aro;
  return C.out;
}
/* capítulo 6 · lo nuevo de Pliego: los botones de dentro (o.botones 0…1: el montón asoma por encima del borde), los que suelta al correr (o.suelta: fase),
   los terrones que le caen dentro (o.terrones: fase), el hilo con que se mide (o.hilo 0…1: de la punta de la lengua al suelo) y el olfateo (o.huele 0…3) */
Object.assign(REP2_PAL_PLIEGO_SK, { A: [214, 72, 64], C: [74, 128, 210], E: [236, 200, 64], H: [96, 176, 104], J: [240, 238, 226], U: [252, 252, 248], V: [206, 206, 198] });
function rep2Pliego6SK(C, o, cual, q) { const { x0, x1, xm, dx, rimY } = q, BOT = 'ACEHJ', bot = (g, x, y, n) => { repPonSK(g, x, y, BOT[n % 5]); };
  if (cual === 'dentro') { C.capa(g => { const b = repClampSK(o.botones); for (let x = x0 + 2; x <= x1 - 2; x++) { const u = (x - xm) / ((x1 - x0) / 2 - 1), hgt = Math.max(0, Math.round(b * 4.5 * (1 - u * u))) + (b > 0 ? 1 : 0);
      for (let j = 0; j < hgt; j++) { const n = Math.floor(hsh(x * 1.7 + j * 3.1, 11) * 5); bot(g, x + dx, rimY - 1 - j, n); if (hsh(x + j * 2.3, 12) < .18) repPonSK(g, x + dx, rimY - 1 - j, 'k'); } } }, undefined, null); return; }
  C.capa(g => {
    if (o.botones && (o.tapa ?? 40) < 69) { /* con la tapa entornada: los que rebosan por el canto y alguno por delante */ const b = repClampSK(o.botones);
      for (let x = x0 + 1; x <= x1 - 1; x++) { const n = Math.floor(hsh(x * 2.3, 13) * 5); bot(g, x + dx, rimY - 1, n); if (b > .5 && Math.abs(x - xm) < 5 && hsh(x, 14) < .7) bot(g, x + dx, rimY - 2, n + 2); }
      if (b > .8) for (const [a, h] of [[-3, 1], [2, 2], [5, 1]]) bot(g, Math.round(xm + a + dx), rimY + h, a + 7); }
    if (o.suelta !== undefined) for (let i = 0; i < 4; i++) { const u = ((o.suelta + i / 4) % 1 + 1) % 1, x = x0 + 1 + dx - u * 16 - i, y = Math.min(-1, rimY - 3 - u * 10 + u * u * 26); bot(g, x, y, i * 2); if (u < .5) bot(g, x + 1, y, i * 2); }
    if (o.terrones !== undefined) for (let i = 0; i < 3; i++) { const u = ((o.terrones + i / 3) % 1 + 1) % 1; if (u > .88) continue; const x = Math.round(xm + dx + (i - 1) * 3.5), y = Math.round(rimY - 22 + u * 20); repFilasSK(g, x, y, ['UV', 'VV']); }
    if (o.hilo && q.punta) { const tp = q.punta, n = Math.round(repClampSK(o.hilo) * Math.max(0, -tp[1])); for (let j = 1; j <= n; j++) repPonSK(g, tp[0] + (j % 7 === 3 ? 1 : 0), tp[1] + j, j % 3 ? 'R' : 'r'); if (n > 2) repFilasSK(g, Math.round(tp[0]) - 1, Math.round(tp[1]), ['RrR']); }
    if (o.huele !== undefined) { const N = [x1 + 2 + dx, rimY - 2], k = o.huele % 4; for (let i = 0; i < 2; i++) { const u = (k + i * 2) % 4; repPonSK(g, N[0] + u, N[1] - 1 - (u >> 1) - i * 2, u < 2 ? 'G' : 'Z'); } }
  }, undefined, null); }

/* =====================================================================
   LA SETA MAYOR · colmenilla anciana: el sombrero alto de panal (crestas claras, alvéolos hondos), el pie color crema
   con la cara arrugada y rosada, el chal lila de punto con flecos, el bastón de rama y la tetera de porcelana azul.
   Opciones: dy, dx, fase (andar), pose ('servir' | 'palmada' | 'contrato' | 'sorpresa'), k (0…1 de la pose), expr/expr0,
   boca, tetera (false), inclina (el sombrero cabecea), chorro (0…3).
   ===================================================================== */
const REP2_PAL_MAYOR_SK = { K: REP_K_SK,
  Q: [252, 246, 228], A: [238, 226, 198], B: [212, 196, 164], C: [174, 156, 124], D: [128, 110, 88],
  L: [236, 208, 150], M: [214, 180, 122], m: [176, 138, 86], n: [128, 94, 56], N: [84, 58, 38],
  W: [232, 196, 228], V: [198, 152, 200], v: [158, 110, 164], w: [116, 76, 126], x: [80, 50, 92],
  T: [150, 108, 68], t: [108, 76, 48], y: [72, 50, 34],
  E: [196, 92, 96], e: [120, 46, 56], r: [238, 150, 140], k: [40, 28, 26], Z: [252, 250, 244],
  P: [250, 250, 246], p: [208, 212, 222], b: [70, 104, 186], c: [150, 160, 182],
  O: [214, 150, 66], o: [168, 108, 40], Y: [250, 242, 214], X: [200, 184, 146], R: [200, 44, 50], H: [104, 84, 72], h: [70, 56, 50] };
const REP2_OJOS_MAYOR_SK = {
  dulce: [['.kk.', 'k..k'], ['.kk', 'k..']], abiertos: [['.kk.', 'kZkk', '.kk.'], ['kk.', 'Zkk', 'kk.']],
  sorpresa: [['kkkk', 'kZZk', 'kZkk', 'kkkk'], ['kkk', 'ZZk', 'Zkk', 'kkk']], siniestro: [['kkkk', 'Zkkk', '....'], ['kkk', 'Zkk', '...']],
  parpadeo: [['....', 'kkkk'], ['...', 'kkk']], enfado: [['k...', '.kkk', '.Zk.'], ['..k', 'kk.', 'Zk.']] };
function rep2MayorSK(o = {}) {
  const C = repCuadroSK(78, 70, 36, 66), b = o.dy || 0, X = o.dx || 0, pose = o.pose || 'reposo', k = o.k ?? 1, ex = o.expr || o.expr0 || (pose === 'sorpresa' ? 'sorpresa' : 'dulce');
  const PIE = 'QABCD', SOM = 'LMmnN', CHAL = 'WVvwx', BAS = 'TTtyy', POR = 'PPpcc';
  const S = (x, y) => [x + X, y + b], sw = o.fase !== undefined ? Math.sin(o.fase * REP2_TAU_SK) : 0, inc = o.inclina || 0;
  /* los pies: zapatitos asomando bajo el pie de la seta */
  let aN = [-4, -1], aF = [4, -1.5]; if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, 2, 1.5), p2 = repPasoSK(o.fase + .5, 2, 1.5); aN = [-4 + p1[0], -1 + p1[1]]; aF = [4 + p2[0], -1.5 + p2[1]]; }
  const zapato = a => C.capa(g => { repElSK(g, a[0] + 1, a[1], 3, 1.6, 'HHhhk'); });
  zapato(aF);
  /* el brazo lejano (la tetera, el contrato o la palmada) */
  const hF = S(8, -17), hN = S(-8, -17);
  let mF = S(11 + sw, -8), mN = S(-11 - sw, -9);
  if (pose === 'servir') mF = S(repLerpSK(11, 15, k), repLerpSK(-8, -15, k));
  if (pose === 'palmada') { mF = S(repLerpSK(11, 3, k), repLerpSK(-8, -16, k)); mN = S(repLerpSK(-11, 1, k), repLerpSK(-9, -16, k)); }
  if (pose === 'contrato') mF = S(repLerpSK(11, 14, k), repLerpSK(-8, -30, k));
  if (pose === 'sorpresa') { mF = S(repLerpSK(11, 7, k), repLerpSK(-8, -22, k)); }
  const brazo = (h, m) => C.capa(g => { const e = [(h[0] + m[0]) / 2 + (m[0] > h[0] ? 1 : -1), (h[1] + m[1]) / 2 + 1.5]; repTuboSK(g, [h, e, m], [1.9, 1.6, 1.5], PIE); repElSK(g, m[0], m[1], 1.9, 1.8, PIE, { l: .2 }); });
  /* la tetera, detrás de la mano lejana (al servir, se inclina y cae el chorro) */
  const tetera = o.tetera !== false && (pose === 'servir' || pose === 'reposo') && !o.contrato;
  brazo(hF, mF);
  if (tetera) C.capa(g => { const c = repMasSK(mF, 4, 3), ang = pose === 'servir' ? .55 * k : 0, ca = Math.cos(ang), sa = Math.sin(ang), T = p => [c[0] + p[0] * ca - p[1] * sa, c[1] + p[0] * sa + p[1] * ca];
    repTuboSK(g, [T([-4.5, -2]), T([-6.5, 0]), T([-4.5, 2])], .8, POR);                                   /* el asa */
    repTuboSK(g, [T([3.5, 1]), T([6.5, -1.5]), T([8, -3.5])], [1.2, .9, .6], POR);                         /* el pitorro */
    repElSK(g, c[0], c[1], 5, 4, POR, { l: .3 }); repElSK(g, ...T([0, -4]), 3, 1.1, POR, { l: .3 }); repPonSK(g, ...T([0, -5.4]), 'b');
    for (const [x, y] of [[-2, 0], [1, 1], [3, -1], [-1, 2]]) repSobreSK(g, ...T([x, y]), 'b', 'Pp'); repLineaSK(g, ...T([-4, -1.5]), ...T([4, -1.5]), 'b', 'Pp');
    if (pose === 'servir' && k > .7) { const s = T([8, -3.5]), q = o.chorro || 0; for (let j = 1; j <= 9; j++) repPonSK(g, s[0] + 1 + (j > 5 ? 1 : 0), s[1] + j, (j + q) % 3 ? 'O' : 'o'); } }, undefined);
  if (o.contrato || pose === 'contrato') C.capa(g => { const c = repMasSK(mF, 1, -6); repPolSK(g, [repMasSK(c, -4, -6), repMasSK(c, 4, -7), repMasSK(c, 5, 6), repMasSK(c, -3, 7)], 'YYYXX', { cur: .3, l: .2 });
    for (let j = 0; j < 4; j++) repLineaSK(g, c[0] - 2, c[1] - 4 + j * 2.4, c[0] + 3, c[1] - 4.4 + j * 2.4, 'X', 'YX'); repElSK(g, c[0] + 1.5, c[1] + 4.5, 1.6, 1.4, 'RRRRk'); });
  /* el bastón de rama, en la mano cercana (al andar, se adelanta) */
  if (pose !== 'palmada') C.capa(g => { const m = mN, pie = [m[0] - 2 + sw * 2, -0.5]; repTuboSK(g, [repMasSK(m, .5, -3), pie], .9, BAS); repElSK(g, m[0] + .5, m[1] - 3.5, 1.6, 1.2, BAS, { l: .3 }); repPonSK(g, (m[0] + pie[0]) / 2, (m[1] + pie[1]) / 2, 'y'); });
  zapato(aN);
  /* el pie de la seta: columna que se ensancha abajo como una falda */
  C.capa(g => { repPolSK(g, [S(-7, -31), S(7, -31), S(8, -12), S(10, -3), S(9, -.5), S(-9, -.5), S(-10, -3), S(-8, -12)], PIE, { cur: .75, l: .1 });
    for (const [x, y0, y1] of [[-5, -10, -2], [-1, -8, -1], [4, -11, -2]]) repLineaSK(g, ...S(x, y0), ...S(x + .5, y1), 'B', 'QAB'); });
  /* la cara: bajo el sombrero (en 3/4, a la derecha) */
  C.capa(g => { const c = S(2, -24), E = REP2_OJOS_MAYOR_SK[ex] || REP2_OJOS_MAYOR_SK.dulce;
    rep2OjosSK(g, Math.round(c[0] - 4), Math.round(c[1] - 2 - (E[0].length > 2 ? 1 : 0)), E, 2, o.mira);
    /* arrugas, mofletes, la nariz de botón y la boca */
    repPonSK(g, c[0] - 6, c[1] - 1, 'C'); repPonSK(g, c[0] + 6, c[1] - 1, 'C'); repPonSK(g, c[0] - 6, c[1], 'C');
    repLineaSK(g, c[0] - 5, c[1] + 1.4, c[0] - 3, c[1] + 1.4, 'r'); repLineaSK(g, c[0] + 4, c[1] + 1.4, c[0] + 5, c[1] + 1.4, 'r');
    repPonSK(g, c[0] + 1, c[1], 'B'); repPonSK(g, c[0] + 1, c[1] + 1, 'C');
    if (o.boca || ex === 'sorpresa') repFilasSK(g, c[0] - 1, c[1] + 2, ['.kk.', 'kEEk', '.kk.']);
    else if (ex === 'siniestro') repFilasSK(g, c[0] - 2, c[1] + 2, ['k....k', '.kkkk.']);
    else repFilasSK(g, c[0] - 1, c[1] + 2, ['k..k', '.kk.']); }, undefined, null);
  /* el chal de punto sobre los «hombros», con su pico, el broche y los flecos */
  C.capa(g => { repPolSK(g, [S(-9, -17), S(9, -17), S(10, -13), S(2, -6), S(-10, -12)], CHAL, { cur: .7 });
    for (let x = -8; x <= 9; x += 2) repSobreSK(g, ...S(x, -14 + ((x / 2) & 1)), 'v', 'WV');
    for (let i = 0; i < 7; i++) { const p = repEntreSK(S(-10, -12), S(2, -6), i / 6), q = repEntreSK(S(2, -6), S(10, -13), i / 6); repPonSK(g, p[0], p[1] + 1, 'v'); repPonSK(g, q[0], q[1] + 1, 'w'); if (i % 2) { repPonSK(g, p[0], p[1] + 2, 'w'); repPonSK(g, q[0], q[1] + 2, 'x'); } }
    repFilasSK(g, ...S(1, -16), ['.O.', 'OoO', '.o.']); });
  /* el sombrero de colmenilla: un huevo alto de panal, con el borde pegado al pie */
  C.capa(g => { const c = S(.5 + inc, -41), rot = inc * .05; repElSK(g, c[0], c[1], 9.5, 12.5, SOM, { rot, l: .15 }); repElSK(g, c[0] + inc * .6, c[1] - 9, 5.5, 6, SOM, { rot, l: .3 });
    /* los alvéolos: hoyos alargados (2×3) entre crestas; las crestas, claras del lado de la luz */
    const dentro = (x, y) => 'LMmnN'.includes(repLeeSK(g, x, y)) && repLeeSK(g, x, y) !== '.';
    for (let j = -6; j <= 5; j++) for (let i = -4; i <= 3; i++) { const x = Math.round(c[0] + i * 3.2 + ((j & 1) ? 1.6 : 0) + (hsh(i, j) - .5) * .8), y = Math.round(c[1] + j * 3.6 + (hsh(j, i) - .5) * .8);
      if (!(dentro(x - 1, y - 1) && dentro(x + 2, y - 1) && dentro(x - 1, y + 3) && dentro(x + 2, y + 3))) continue; const lit = x - c[0] < 1 && y - c[1] < 2;
      repFilasSK(g, x, y, lit ? ['nn', 'nN', 'NN'] : ['NN', 'NN', 'Nn']); repSobreSK(g, x - 1, y - 1, lit ? 'L' : 'M', 'Mmn'); repSobreSK(g, x, y - 1, lit ? 'L' : 'm', 'Mmn'); }
    repLineaSK(g, c[0] - 8, c[1] + 9.5, c[0] + 8, c[1] + 9.5, 'n', SOM); });
  brazo(hN, mN);
  return C.out;
}

/* =====================================================================
   LOS ALDEANOS · níscalos y champiñones bajitos (un mismo cuerpo con variantes): el sombrero (níscalo: naranja con anillos
   y el centro hundido; champiñón: cúpula crema con láminas rosadas; pardo: castaño con fibrillas), el pie rechoncho con la
   cara, los bracitos y unos zapatitos. Saludan quitándose el sombrero (y se les ve la calva del pie).
   Variantes (V): niscalo (el guía: pañuelo de hoja), aldeano1 (níscalo chico), aldeano2 (champiñón blanco, mofletes),
   aldeano3 (champiñón pardo con bigote), aldeano4 (níscalo con zurrón).
   Opciones: dy, dx, fase, pose ('saluda' | 'mide' | 'ofrece' | 'lanza' | 'corre' | 'aplaude'), k, expr/expr0, boca, antorcha,
   brilla (0…2: las luciérnagas), cinta (0…1), sombrero (alza del sombrero en px), red (la red en la mano).
   ===================================================================== */
const REP2_PAL_SETA_SK = { K: REP_K_SK,
  F: [250, 240, 218], A: [234, 220, 192], B: [206, 190, 158], C: [168, 150, 120], D: [124, 108, 86],
  k: [36, 26, 24], Z: [252, 250, 244], E: [190, 86, 92], N: [74, 30, 36], r: [240, 156, 140],
  H: [112, 84, 66], h: [74, 54, 44],
  T: [146, 104, 66], t: [104, 72, 46], y: [68, 46, 30],
  G: [214, 236, 214], g: [160, 190, 170], L: [250, 252, 170], l: [196, 236, 96], Y: [255, 255, 210],
  J: [252, 214, 60], j: [196, 150, 34], s: [40, 34, 30],
  U: [150, 190, 90], u: [108, 148, 62], w: [70, 102, 44],
  M: [244, 244, 236], m: [196, 206, 200], X: [150, 200, 190] };
/* los sombreros de cada clase: [borde luz medio sombra honda] + láminas + anillos */
const REP2_SOMBRERO_SK = {
  niscalo: { pal: { 1: [252, 188, 120], 2: [238, 136, 62], 3: [210, 104, 40], 4: [164, 72, 30], 5: [112, 48, 26], 6: [92, 120, 80], 7: [196, 96, 44], 8: [150, 64, 28] }, lam: '78' },
  champi: { pal: { 1: [255, 252, 244], 2: [246, 238, 224], 3: [222, 210, 192], 4: [184, 168, 148], 5: [138, 122, 106], 6: [210, 196, 182], 7: [214, 150, 140], 8: [168, 108, 104] }, lam: '78' },
  pardo: { pal: { 1: [204, 160, 120], 2: [168, 120, 82], 3: [136, 94, 62], 4: [104, 70, 46], 5: [70, 46, 32], 6: [182, 144, 108], 7: [110, 76, 60], 8: [76, 52, 44] }, lam: '78' } };
const REP2_VAR_SETA_SK = {
  niscalo: { s: 'niscalo', alto: 0, ancho: 0, panuelo: 1 }, aldeano1: { s: 'niscalo', alto: -3, ancho: -2 },
  aldeano2: { s: 'champi', alto: 0, ancho: 0, mofletes: 1 }, aldeano3: { s: 'pardo', alto: 1, ancho: 2, bigote: 1 }, aldeano4: { s: 'niscalo', alto: 1, ancho: 1, zurron: 1 } };
const REP2_OJOS_SETA_SK = {
  contento: [['.k.', 'k.k']], neutro: [['kk', 'kZ', 'kk']], sorpresa: [['kkk', 'kZk', 'kkk']], siniestro: [['kkk', 'Zkk']],
  miedo: [['kZk', 'kkk']], parpadeo: [['...', 'kkk']], triste: [['..k', 'kk.'], ['k..', '.kk']] };
function rep2AldeanoSK(o = {}, V = 'niscalo') {
  const v = REP2_VAR_SETA_SK[V] || REP2_VAR_SETA_SK.niscalo, C = repCuadroSK(70, 56, 32, 52), pose = o.pose || 'reposo', k = o.k ?? 1;
  const b = o.dy || 0, X = o.dx || 0, A = v.alto, W = v.ancho, ex = o.expr || o.expr0 || 'contento';
  const S = (x, y) => [x + X, y + b], PIE = 'FABCD', SOM = '12345', sw = o.fase !== undefined ? Math.sin(o.fase * REP2_TAU_SK) : 0;
  const lean = pose === 'corre' ? 1.5 : 0, cy = -14 - A;
  /* los zapatitos */
  const Am = pose === 'corre' ? 3.4 : 2.4, lift = pose === 'corre' ? 2.4 : 1.6;
  let aN = [-3, -1], aF = [3, -1.2]; if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, Am, lift), p2 = repPasoSK(o.fase + .5, Am, lift); aN = [-3 + p1[0], -1 + p1[1]]; aF = [3 + p2[0], -1.2 + p2[1]]; }
  const zapato = a => C.capa(g => { repTuboSK(g, [S(a[0], -4), [a[0] + X, a[1] - .6]], 1.1, PIE); repElSK(g, a[0] + .8 + X, a[1], 2.2, 1.3, 'HHhhk'); });
  zapato(aF);
  /* los brazos (hombros a media altura del pie) */
  const hF = S(5 + lean + W * .5, cy + 6), hN = S(-5 + lean - W * .5, cy + 6);
  let mF = S(8 + sw * 1.5 + W * .5, cy + 11), mN = S(-8 - sw * 1.5 - W * .5, cy + 11);
  if (pose === 'corre') { mF = S(9 - sw * 2, cy + 6 - Math.abs(sw)); mN = S(-6 + sw * 2, cy + 8); }
  if (pose === 'mide') mN = S(repLerpSK(-8, 3, k), repLerpSK(cy + 11, cy + 8, k));
  if (pose === 'ofrece') { mF = S(repLerpSK(8, 9, k), repLerpSK(cy + 11, cy - 6, k)); mN = S(repLerpSK(-8, -7, k), repLerpSK(cy + 11, cy - 5, k)); }
  if (pose === 'lanza') { mN = k < .5 ? S(repLerpSK(-8, -12, k * 2), repLerpSK(cy + 11, cy - 4, k * 2)) : S(repLerpSK(-12, 11, (k - .5) * 2), repLerpSK(cy - 4, cy + 2, (k - .5) * 2)); }
  if (pose === 'aplaude') { const q = o.palma || 0; mF = S(repLerpSK(3, 5, q), cy + 7); mN = S(repLerpSK(1, -3, q), cy + 7); }
  const conAnt = o.antorcha && pose !== 'ofrece' && pose !== 'aplaude';
  if (conAnt && pose !== 'corre') mF = S(9 + W * .5, cy + 7);
  if (conAnt && pose === 'corre') mF = S(9, cy + 2);
  const sombreroEnMano = pose === 'saluda' && k > .25;
  if (sombreroEnMano) mF = S(repLerpSK(8, 9, k), repLerpSK(cy + 11, cy - 4, Math.min(1, k * 1.3)));
  const brazo = (h, m) => C.capa(g => { const e = [(h[0] + m[0]) / 2 + (m[0] > h[0] ? .8 : -.8), (h[1] + m[1]) / 2 + 1]; repTuboSK(g, [h, e, m], [1.6, 1.3, 1.2], PIE); repElSK(g, m[0], m[1], 1.8, 1.7, PIE, { l: .2 }); });
  /* la antorcha de luciérnagas (palo y tarro de cristal con bichitos que se encienden por turnos) */
  let antP = null; const antorcha = () => C.capa(g => { const m = mF, top = [m[0] + 1, m[1] - 9]; antP = [top[0], top[1] - 3]; repTuboSK(g, [[m[0] - .5, m[1] + 4], top], .8, 'TTtyy');
    repPolSK(g, [[top[0] - 2.5, top[1] - 6], [top[0] + 2.5, top[1] - 6], [top[0] + 2, top[1]], [top[0] - 2, top[1]]], 'GGGgg', { cur: .4, l: .3 });
    repLineaSK(g, top[0] - 2.5, top[1] - 6, top[0] + 2.5, top[1] - 6, 'T'); repLineaSK(g, top[0] - 2, top[1], top[0] + 2, top[1], 't');
    const q = o.brilla || 0; [[-1, -4], [1, -2], [0, -5], [-1, -1], [1, -4]].forEach(([x, y], i) => repPonSK(g, top[0] + x, top[1] + y, (i + q) % 3 === 0 ? 'Y' : (i + q) % 3 === 1 ? 'L' : 'l')); });
  if (conAnt) antorcha();
  brazo(hF, mF);
  /* el zurrón (aldeano4), detrás del costado */
  if (v.zurron) C.capa(g => { repPolSK(g, [S(-9, cy + 7), S(-4, cy + 7), S(-4, cy + 12), S(-9, cy + 12)], 'TTtyy', { cur: .5 }); repLineaSK(g, ...S(-8, cy + 8), ...S(-5, cy + 8), 'y'); });
  zapato(aN);
  /* el pie rechoncho, con la cara */
  C.capa(g => { const w = 6 + W * .5; repPolSK(g, [S(-w + 1, cy), S(w - 1, cy), S(w + .5, cy + 6), S(w + 1, -2), S(w - 1, -.3), S(-w + 1, -.3), S(-w - 1, -2), S(-w - .5, cy + 6)], PIE, { cur: .8, l: .1 });
    repLineaSK(g, ...S(-w + 2, -3), ...S(w - 2, -3), 'B', 'FAB');
    /* la cara, lisa (sin el tramado del pie, que se comería los ojos) */
    repElSK(g, X + lean + .5, cy + 5 + b, w - 1.5, 3.6, 'AAAAA', { rim: false, borde: false });
    if (sombreroEnMano) { repElSK(g, ...S(lean, cy), w - 1, 1.6, 'FFAAB', { l: .4 }); }
    const E = REP2_OJOS_SETA_SK[ex] || REP2_OJOS_SETA_SK.contento, ey = cy + 3 - (E[0].length > 2 ? 1 : 0), ex0 = Math.round(X + lean - 2);
    rep2OjosSK(g, ex0, Math.round(ey + b), E, E[0][0].length > 2 ? 1 : 2, o.mira);
    const my = Math.round(cy + 6.5 + b), mx = Math.round(X + lean);
    if (v.mofletes || ex === 'contento') { repPonSK(g, mx - 3, my - 1, 'r'); repPonSK(g, mx + 4, my - 1, 'r'); }
    if (o.boca) repFilasSK(g, mx - 1, my, ['kkk', 'kEk', '.k.']);
    else if (ex === 'siniestro') repFilasSK(g, mx - 2, my, ['k...k', '.kkk.']);
    else if (ex === 'miedo' || ex === 'sorpresa') repFilasSK(g, mx, my, ['kk', 'kk']);
    else if (ex === 'triste') repFilasSK(g, mx - 1, my, ['.k.', 'k.k']);
    else repFilasSK(g, mx - 1, my, ['k.k', '.k.']);
    if (v.bigote) repFilasSK(g, mx - 2, my - 1, ['HHhHH', 'H...H']);
    if (v.panuelo) { repPolSK(g, [S(-w + .5, cy + 8), S(w - .5, cy + 8), S(w - 1, cy + 9.5), S(1, cy + 13), S(-w + 1, cy + 9.5)], 'UUuww', { cur: .6 }); repPonSK(g, ...S(1, cy + 11), 'w'); } });
  /* el sombrero (en la cabeza o en la mano del saludo) */
  const somb = (c, inc) => C.capa(g => { const rx = 10 + W, ry = 5 + (v.s === 'champi' ? 1.5 : 0), T = p => [c[0] + p[0], c[1] + p[1] + (inc || 0) * p[0] * .06];
    if (v.s === 'niscalo') { repPolSK(g, [T([-rx, 1]), T([-rx + 1, -2.5]), T([-rx + 4, -4.5]), T([rx - 4, -4.5]), T([rx - 1, -2.5]), T([rx, 1]), T([rx - 2, 2.5]), T([-rx + 2, 2.5])], SOM, { cur: .7, l: .15 });
      repElSK(g, ...T([0, -3.2]), rx - 4.5, 1.4, '33445', { rim: false, borde: false }); repElSK(g, ...T([0, -3.4]), rx - 7.5, .8, '44555', { rim: false, borde: false });
      for (const r of [rx - 2.5, rx - 6]) for (let i = -10; i <= 10; i++) { const a = i / 10 * 1.2; repSobreSK(g, ...T([Math.sin(a) * r, -1 + Math.cos(a) * -1.5 + (r < rx - 4 ? -1 : 0)]), '4', '123'); } }
    else if (v.s === 'champi') { repCupulaSK(g, c[0], c[1] + 1.5, rx - 1, ry + 2, SOM, { l: .2 }); repElSK(g, c[0], c[1] + 1.5, rx - .5, 1.2, '22334');
      for (const [x, y] of [[-4, -3], [3, -4], [-1, -5.5]]) repSobreSK(g, c[0] + x, c[1] + y, '3', '12'); }
    else { repCupulaSK(g, c[0], c[1] + 1, rx, ry + 1, SOM, { l: .15 }); repElSK(g, c[0], c[1] + 1, rx + .5, 1.3, '22334');
      for (let i = 0; i < 9; i++) { const x = c[0] - rx + 3 + i * (2 * rx - 6) / 8, y = c[1] - 1 - Math.round(Math.sin((i + 1) / 10 * Math.PI) * (ry - 1)); repSobreSK(g, x, y, '4', '123'); repSobreSK(g, x + 1, y + 1, '1', '23'); } }
    /* las láminas bajo el ala */
    for (let x = -rx + 2; x <= rx - 2; x += 1) { const p = T([x, v.s === 'niscalo' ? 2.4 : 2.6]); repSobreSK(g, p[0], p[1], (x & 1) ? '7' : '8'); } });
  if (sombreroEnMano) { somb(repMasSK(mF, 2, -3), -2); brazo(hF, mF); }
  else somb(S(lean, cy - 3 - (o.sombrero || 0)), lean ? .5 : 0);
  brazo(hN, mN);
  /* lo que lleva en la mano cercana: la cinta métrica (la caja y lo que asoma) o la red */
  if (pose === 'mide') C.capa(g => { const m = mN; repFilasSK(g, m[0] - 1, m[1] - 2, ['jJJj', 'JsJj', 'jjjj']); const n = Math.round(10 * (o.cinta ?? 1)); for (let i = 1; i <= n; i++) { repPonSK(g, m[0] + 2 + i, m[1] - 1, 'J'); if (i % 2 === 0) repPonSK(g, m[0] + 2 + i, m[1], 's'); } });
  if (o.red || (pose === 'lanza' && k < .5)) C.capa(g => { const m = mN; for (let i = 0; i < 5; i++) { repPonSK(g, m[0] - 2 + i, m[1] - 2 + (i % 2), 'M'); repPonSK(g, m[0] - 1 + (i % 3), m[1] - 3 - (i % 2), 'm'); } repPonSK(g, m[0], m[1] - 4, 'X'); }, undefined, null);
  C.out.mano = mN; C.out.antorcha = conAnt ? antP : null; C.out.cinta = pose === 'mide' ? [mN[0] + 3 + Math.round(10 * (o.cinta ?? 1)), mN[1] - 1] : null;
  return C.out;
}

/* =====================================================================
   LAS AMANITAS DE LA GUARDIA · altas, sombrero rojo con verrugas blancas, gorguera (el anillo de la amanita) como cuello
   de uniforme, la volva por botas, banda roja cruzada y lanza con banderín. amanita1 con bigote; amanita2, más joven.
   Todo pasa por T (rot, sx/sy, dx/dy: caer, rodar, rebotar) y por S, la pose: lean inclina el cuerpo desde los pies (una
   cizalla: cuanto más alto, más adelante; el sombrero manda en el cabezazo) y sq lo aplasta contra el suelo (agacharse, coger
   impulso). EL ARMA, o.arma: 'lanza' (de serie) · 'rota' (media lanza: el asta hasta un poco más allá de las manos, con la
   astilla clara del corte; la otra mitad vuela aparte, con lanzaVuelaSK) · 'ninguna' (las manos vacías). Vale en todas las poses.
   Opciones: dy, dx, rot, sx, sy, piv, fase, pose, k (0…1: por dónde va el movimiento), giro (el molinete, en vueltas), expr/expr0,
   boca, estrellas, arma, mira.
   Las poses de siempre: reposo · andar · corre · ataca · corta · cae · sentada. Las del combate del puente van por fotogramas clave
   (REP2_POSE_AM_SK: cada clave da lean, sq, los pies aN/aF, las manos mN/mF, la lanza de A, el regatón, a B, donde empieza la hoja,
   front (la lanza por delante del cuerpo), ex, boca, la estela, las líneas de velocidad, el sombrero aplastado, el choque, el sudor):
   barre · salto · bloqueo · agacha · cabezazo · recibe · manos · pincha · tira · combinado; y, a mano (dependen de la fase o del
   giro): molinete · tambalea · huye.
   ===================================================================== */
const REP2_PAL_AMANITA_SK = { K: REP_K_SK,
  F: [252, 248, 236], A: [238, 232, 216], B: [210, 202, 184], C: [168, 160, 142], D: [120, 112, 98],
  R: [246, 92, 78], Q: [226, 48, 40], q: [184, 30, 30], u: [132, 22, 28], U: [86, 18, 24],
  Z: [255, 255, 250], z: [222, 214, 200], k: [36, 24, 24], E: [190, 86, 92], N: [74, 30, 36],
  T: [150, 108, 68], t: [106, 74, 46], y: [70, 48, 30], S: [226, 230, 240], s: [160, 166, 182], j: [104, 108, 124],
  O: [240, 196, 90], o: [180, 130, 44], H: [92, 70, 58], Y: [255, 236, 120],
  X: [240, 214, 160], w: [255, 248, 226, 120], W: [255, 252, 238, 210], G: [170, 220, 255] };
const REP2_OJOS_AMANITA_SK = { serio: [['kkk', '.Zk', '.kk'], ['kkk', 'Zk.', 'kk.']], enfado: [['k..', '.kk', '.Zk'], ['..k', 'kk.', 'Zk.']],
  sorpresa: [['.k.', 'kZk', '.k.']], mareo: [['k.k', '.k.', 'k.k']], parpadeo: [['...', 'kkk']],
  abajo: [['...', 'kkk', '.Zk'], ['...', 'kkk', 'Zk.']], panico: [['kk.', 'ZZZ', 'ZkZ'], ['.kk', 'ZZZ', 'ZkZ']], ay: [['...', 'kk.', '..k'], ['...', '.kk', 'k..']] };
/* fotogramas clave: L = [[k, {…}], …] → la pose en k (los números y los pares [x, y] se interpolan; lo demás, el más cercano) */
function rep2ClaveSK(L, k) { if (k <= L[0][0]) return L[0][1]; const n = L.length;
  for (let i = 1; i < n; i++) if (k <= L[i][0]) { const [k0, a] = L[i - 1], [k1, b] = L[i], u = (k - k0) / Math.max(1e-6, k1 - k0), o = {};
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) { const va = a[key] ?? b[key], vb = b[key] ?? a[key];
      if (Array.isArray(va) && Array.isArray(vb) && typeof va[0] === 'number') o[key] = [repLerpSK(va[0], vb[0], u), repLerpSK(va[1], vb[1], u)];
      else if (typeof va === 'number' && typeof vb === 'number') o[key] = repLerpSK(va, vb, u); else o[key] = u < .5 ? va : vb; }
    return o; }
  return L[n - 1][1]; }
/* las poses del combate (mirando a la derecha; y hacia arriba negativa; el pie en 0) */
const REP2_POSE_AM_SK = {
  /* barrido bajo: se carga atrás agachada (la lanza a la espalda, rasante), barre por el suelo de atrás adelante y se pasa */
  barre: [[0, { lean: -1, sq: .94, aN: [-6, -1.5], aF: [5, -1.8], mN: [-2, -17], mF: [4, -18], A: [10, -20], B: [-20, -8], front: true, ex: 'enfado' }],
    [.25, { lean: -3, sq: .86, aN: [-8, -1.5], aF: [6, -1.8], mN: [-6, -14], mF: [0, -15], A: [8, -18], B: [-26, -4], front: true, ex: 'enfado' }],
    [.55, { lean: 4, sq: .84, aN: [-10, -1.5], aF: [10, -1.8], mN: [6, -11], mF: [12, -10], A: [-10, -14], B: [32, -3], front: true, ex: 'enfado', boca: 1, estela: { c: [4, -6], r: [30, 5], a0: Math.PI * .95, a1: Math.PI * .1 } }],
    [.75, { lean: 4, sq: .86, aN: [-10, -1.5], aF: [10, -1.8], mN: [7, -13], mF: [13, -13], A: [-8, -15], B: [30, -9], front: true, ex: 'enfado', boca: 1, estela: { c: [4, -6], r: [30, 5], a0: Math.PI * .55, a1: -.2 } }],
    [.9, { lean: 3, sq: .9, aN: [-9, -1.5], aF: [9, -1.8], mN: [8, -16], mF: [13, -17], A: [-6, -18], B: [26, -26], front: true, ex: 'enfado' }],
    [1, { lean: 1, sq: .97, aN: [-6, -1.5], aF: [6, -1.8], mN: [4, -18], mF: [10, -19], A: [-8, -16], B: [28, -28], front: true, ex: 'serio' }]],
  /* la estocada larga con salto: se agacha, se estira, vuela con la lanza por delante y cae en zancada, a la altura de la cara */
  salto: [[0, { mN: [-2, -20], mF: [5, -21], A: [-12, -18], B: [24, -30], front: true, ex: 'enfado' }],
    [.25, { lean: -2, sq: .8, aN: [-6, -1.5], aF: [5, -1.8], mN: [-6, -17], mF: [0, -18], A: [-18, -14], B: [18, -28], front: true, ex: 'enfado' }],
    [.4, { lean: 3, sq: 1.1, aN: [-5, -3], aF: [3, -5], mN: [0, -24], mF: [8, -25], A: [-12, -22], B: [26, -32], front: true, ex: 'enfado', boca: 1 }],
    [.6, { lean: 5, sq: .96, aN: [-8, -7], aF: [0, -8], mN: [6, -27], mF: [14, -29], A: [-8, -26], B: [36, -38], front: true, ex: 'enfado', boca: 1, lineas: 1 }],
    [.85, { lean: 6, sq: .9, aN: [-11, -1.5], aF: [12, -1.8], mN: [8, -29], mF: [17, -31], A: [-6, -28], B: [42, -40], front: true, ex: 'enfado', boca: 1, lineas: 1 }],
    [1, { lean: 3, sq: .96, aN: [-9, -1.5], aF: [10, -1.8], mN: [6, -24], mF: [14, -26], A: [-6, -22], B: [36, -32], front: true, ex: 'enfado' }]],
  /* el bloqueo con el asta: la sube atravesada a la altura de la gorguera, encaja el golpe (se le cierran los ojos) y aguanta */
  bloqueo: [[0, { mN: [-6, -22], mF: [6, -24], A: [-10, -12], B: [16, -38], front: true, ex: 'serio' }],
    [.4, { lean: -1, mN: [-4, -28], mF: [9, -29], A: [-14, -27], B: [22, -31], front: true, ex: 'enfado' }],
    [.7, { lean: -3, sq: .94, aN: [-6, -1.5], aF: [4, -1.8], mN: [-6, -27], mF: [7, -28], A: [-16, -26], B: [20, -30], front: true, ex: 'ay', choque: 1 }],
    [1, { lean: -1, mN: [-4, -28], mF: [9, -29], A: [-14, -27], B: [22, -31], front: true, ex: 'enfado' }]],
  /* agacharse (que pase la compañera por encima): aplastada, con la lanza atravesada */
  agacha: [[0, { sq: .8, lean: -1, mN: [-7, -16], mF: [6, -17], A: [-18, -16], B: [22, -18], front: true, ex: 'sorpresa' }],
    [1, { sq: .74, lean: -1, mN: [-7, -15], mF: [6, -16], A: [-18, -15], B: [22, -17], front: true, ex: 'parpadeo' }]],
  /* la embestida con el sombrero: se echa atrás, escarba con la bota, sale de cabeza (la lanza a la espalda) y el sombrero
     se aplasta contra lo que encuentra; rebota mareada */
  cabezazo: [[0, { lean: -3, mN: [-10, -20], mF: [-3, -22], A: [-12, -4], B: [2, -46], ex: 'enfado' }],
    [.2, { lean: -4, sq: .95, aF: [0, -3.5], mN: [-10, -21], mF: [-3, -23], A: [-12, -4], B: [2, -46], ex: 'enfado' }],
    [.35, { lean: -5, sq: .92, aF: [6, -1.8], mN: [-10, -20], mF: [-3, -22], A: [-12, -4], B: [2, -46], ex: 'enfado', boca: 1 }],
    [.55, { lean: 10, sq: .9, aN: [-10, -2], aF: [6, -1.8], mN: [-14, -18], mF: [-9, -20], A: [-2, -22], B: [-34, -8], ex: 'enfado', lineas: 1 }],
    [.75, { lean: 12, sq: .88, aN: [-9, -1.5], aF: [7, -1.8], mN: [-14, -18], mF: [-9, -20], A: [-2, -22], B: [-34, -8], ex: 'ay', somb: [1.22, .72], impacto: 1 }],
    [1, { lean: 3, mN: [-10, -20], mF: [-4, -22], A: [-12, -4], B: [4, -44], ex: 'mareo', somb: [.94, 1.1] }]],
  /* recibir un golpe: la cabeza atrás, los brazos al aire (la lanza se le va hacia arriba), y vuelve mareada */
  recibe: [[0, { lean: -7, sq: 1.04, mN: [-14, -30], mF: [9, -33], A: [11, -14], B: [5, -60], ex: 'sorpresa', boca: 1, choque: 1 }],
    [.35, { lean: -5, sq: 1.02, mN: [-13, -27], mF: [10, -30], A: [13, -10], B: [7, -58], ex: 'sorpresa', boca: 1 }],
    [.7, { lean: -3, sq: .95, mN: [-11, -22], mF: [10, -25], A: [14, -4], B: [8, -52], ex: 'mareo' }],
    [1, { lean: -1, sq: .98, mN: [-9, -18], mF: [9, -19], A: [10, 0], B: [10, -48], ex: 'mareo' }]],
  /* mirarse las manos (vacías, o con el palo que le queda): las sube delante del pecho y se inclina a mirarlas */
  manos: [[0, { lean: 2, mN: [1, -18], mF: [8, -19], A: [4, -6], B: [12, -46], front: true, ex: 'abajo' }],
    [.5, { lean: 3, mN: [2, -19], mF: [9, -20], A: [5, -7], B: [13, -47], front: true, ex: 'abajo' }],
    [1, { lean: 3, mN: [1, -18], mF: [8, -19], A: [4, -6], B: [12, -46], front: true, ex: 'parpadeo', sudor: 1 }]],
  /* pinchar hacia abajo (a los pies de quien rueda): arriba, abajo; la punta se clava en las tablas */
  pincha: [[0, { lean: 1, sq: 1.02, mN: [6, -34], mF: [9, -24], A: [1, -50], B: [14, -8], front: true, ex: 'enfado' }],
    [1, { lean: 3, sq: .92, aN: [-6, -1.5], aF: [7, -1.8], mN: [10, -24], mF: [13, -14], A: [6, -38], B: [19, 4], front: true, ex: 'enfado', boca: 1 }]],
  /* tirar de la lanza clavada: se echa atrás con las botas por delante */
  tira: [[0, { lean: -4, sq: .95, aN: [-8, -1.5], aF: [5, -1.8], mN: [9, -30], mF: [11, -24], A: [7, -40], B: [19, 4], front: true, ex: 'enfado' }],
    [1, { lean: -7, sq: .9, aN: [-9, -1.5], aF: [4, -1.8], mN: [9, -30], mF: [11, -24], A: [7, -40], B: [19, 4], front: true, ex: 'ay', boca: 1, sudor: 1 }]],
  /* el ataque combinado: las dos a la vez, la lanza arriba y atrás (el grito), y el golpe de arriba abajo */
  combinado: [[0, { lean: -2, sq: .92, aN: [-6, -1.5], aF: [6, -1.8], mN: [2, -30], mF: [7, -33], A: [8, -22], B: [-12, -60], front: true, ex: 'enfado' }],
    [.3, { lean: -3, sq: .9, aN: [-8, -1.5], aF: [6, -1.8], mN: [1, -31], mF: [6, -34], A: [9, -22], B: [-16, -58], front: true, ex: 'enfado', boca: 1 }],
    [.7, { lean: 4, sq: .94, aN: [-9, -1.5], aF: [9, -1.8], mN: [8, -31], mF: [14, -33], A: [-2, -26], B: [26, -62], front: true, ex: 'enfado', boca: 1, estela: { c: [6, -30], r: [27, 27], a0: -2.4, a1: -1.25 } }],
    [1, { lean: 6, sq: .9, aN: [-10, -1.5], aF: [11, -1.8], mN: [10, -30], mF: [16, -32], A: [-6, -28], B: [32, -58], front: true, ex: 'enfado', boca: 1 }]] };
/* el asta de A (regatón) a B (donde empieza la hoja) en la rejilla g: o.hasta (0…1: hasta dónde llega; si es < 1, la astilla del
   corte), o.astillaIni (la astilla al principio: la punta que vuela), o.sinHoja */
function rep2AstaSK(g, A, B, o = {}) { const d = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(d[0], d[1]) || 1, u = [d[0] / L, d[1] / L], n = [-u[1], u[0]], h = o.hasta ?? 1;
  const P1 = repMasSK(A, u[0] * L * h, u[1] * L * h); repTuboSK(g, [A, P1], .9, 'TTtyy');
  const astilla = (Q, s) => { repPonSK(g, Q[0] + u[0] * s, Q[1] + u[1] * s, 'X'); repPonSK(g, Q[0] + u[0] * 2 * s + n[0], Q[1] + u[1] * 2 * s + n[1], 'X');
    repPonSK(g, Q[0] + u[0] * 1.4 * s - n[0], Q[1] + u[1] * 1.4 * s - n[1], 'T'); repPonSK(g, Q[0] + u[0] * 2.8 * s + n[0] * .4, Q[1] + u[1] * 2.8 * s + n[1] * .4, 't'); };
  if (o.astillaIni) astilla(A, -1);
  if (h < 1 || o.sinHoja) { astilla(P1, 1); return; }
  repPolSK(g, [repMasSK(B, n[0] * 1.8, n[1] * 1.8), repMasSK(B, u[0] * 6, u[1] * 6), repMasSK(B, -n[0] * 1.8, -n[1] * 1.8)], 'SSsjj', { cur: .6 });
  /* el banderín, rojo con lunar */ const p = repMasSK(B, -u[0] * 2, -u[1] * 2), q = repMasSK(p, -u[0] * 4, -u[1] * 4), f = n[0] > 0 ? -1 : 1;
  repPolSK(g, [p, q, repMasSK(repEntreSK(p, q, .5), n[0] * 5 * f - u[0], n[1] * 5 * f - u[1])], 'RQquU', { cur: .5 }); repSobreSK(g, ...repMasSK(repEntreSK(p, q, .5), n[0] * 1.8 * f, n[1] * 1.8 * f), 'Z'); }
function rep2AmanitaSK(o = {}, V = 'amanita1') {
  const C = repCuadroSK(96, 84, 48, 72), pose = o.pose || 'reposo', k = o.k ?? 1, joven = V === 'amanita2', arma = o.arma || 'lanza', TAU = REP2_TAU_SK;
  const PIE = 'FABCD', SOM = 'RQquU', fz = o.fase, sw = fz !== undefined ? Math.sin(fz * TAU) : 0, sent = pose === 'sentada';
  /* LA POSE: P = { lean, sq, aN, aF (los pies), mN, mF (las manos), A, B (la lanza), front, ex, … } */
  let P = { lean: 0, sq: 1, aN: [-4, -1.5], aF: [4, -1.8], mN: [-9 - sw, -17], mF: [9 + sw, -16], A: null, B: null, front: false };
  const paso = (Am, lift) => { const p1 = repPasoSK(fz, Am, lift), p2 = repPasoSK(fz + .5, Am, lift); P.aN = [-4 + p1[0], -1.5 + p1[1]]; P.aF = [4 + p2[0], -1.8 + p2[1]]; };
  if (REP2_POSE_AM_SK[pose]) P = { ...P, ...rep2ClaveSK(REP2_POSE_AM_SK[pose], k) };
  else if (pose === 'corre') { paso(4, 3); Object.assign(P, { lean: 2, mF: [11, -20], mN: [9, -18], A: [-8, -10], B: [26, -30], front: true }); }
  else if (pose === 'ataca') Object.assign(P, { lean: 2 * k, aN: [-6, -1.5], aF: [repLerpSK(4, 9, k), -1.8], mF: [repLerpSK(6, 16, k), -20], mN: [repLerpSK(2, 9, k), -19],
    A: [repLerpSK(-10, 0, k), -17], B: [repLerpSK(22, 36, k), -23], front: true });
  else if (pose === 'corta') Object.assign(P, { mF: [8, -20], mN: [-8, -20], A: [-22, -20], B: [24, -20], front: true });
  else if (pose === 'cae') { const mF = [12, -38 + k * 4]; Object.assign(P, { aN: [-5, -4 - k * 4], aF: [5, -6 - k * 2], mF, mN: [-12, -36 + k * 2], A: [mF[0] - 10, mF[1] + 14], B: [mF[0] + 12, mF[1] - 16], front: true }); }
  else if (sent) Object.assign(P, { aN: [3, -1.5], aF: [9, -1.8], mF: [10, -12], mN: [-9, -11], A: [14, 0], B: [22, -32] });
  else if (pose === 'molinete') { /* la lanza gira por delante, cogida por el centro; el otro brazo, fuera, para el equilibrio; avanza */
    if (fz !== undefined) paso(2.4, 2); const a = (o.giro || 0) * TAU, c = [12, -25], u = [Math.cos(a), Math.sin(a)];
    Object.assign(P, { lean: 1, mF: c, mN: [-11, -22 - Math.round(sw)], A: [c[0] - u[0] * 24, c[1] - u[1] * 24], B: [c[0] + u[0] * 18, c[1] + u[1] * 18], front: true, ex: 'enfado',
      estela: [{ c, r: [24, 24], a0: a - 1.7, a1: a - .25 }, { c, r: [23, 23], a0: a + Math.PI - 1.7, a1: a + Math.PI - .25 }] }); }
  else if (pose === 'tambalea') { /* a la pata coja en el borde, los brazos como aspas y la lanza que se le va */
    const f = (fz || 0) * TAU, a = -Math.PI / 2 + .9 * Math.sin(f), mF = [12 + 4 * Math.cos(f + Math.PI), -31 + 6 * Math.sin(f + Math.PI)], u = [Math.cos(a), Math.sin(a)];
    Object.assign(P, { aN: [-1, -1.5], aF: [8, -6 - 2 * Math.sin(f)], mN: [-12 + 4 * Math.cos(f), -30 + 6 * Math.sin(f)], mF, A: [mF[0] - u[0] * 14, mF[1] - u[1] * 14], B: [mF[0] + u[0] * 30, mF[1] + u[1] * 30],
      front: true, ex: 'panico', boca: Math.sin(f) > 0 ? 1 : undefined, sudor: 1 }); }
  else if (pose === 'huye') { /* huir: los brazos al aire, el cuerpo por delante (y la lanza, si la hay, en alto) */
    if (fz !== undefined) paso(4, 3); Object.assign(P, { lean: 5, mN: [-13, -31 + 3 * sw], mF: [13, -33 - 3 * sw], A: [10, -18], B: [18, -62], front: true, ex: 'panico', boca: 1, sudor: 1 }); }
  else { /* reposo, andar */ if (fz !== undefined) paso(3, 2); Object.assign(P, { mF: [9, -18 + (fz !== undefined ? Math.round(sw) : 0)], A: [10, 0], B: [10, -48] }); if (arma === 'ninguna') { P.mF = [8, -15]; P.mN = [-8, -15]; } }
  const ex = o.expr || o.expr0 || P.ex || 'serio', boca = o.boca ?? P.boca, T = rep2TransSK(o, o.piv || [0, -22]), lean = P.lean || 0, sq = P.sq ?? 1;
  const S = p => T([p[0] + lean * Math.max(0, -p[1] - 4) / 30, p[1] * sq]);
  /* la estela del golpe y las líneas de velocidad (sin contorno, detrás de todo) */
  if (P.estela) C.capa(g => { for (const E of [].concat(P.estela)) { const n = 20; for (let i = 0; i <= n; i++) { const a = repLerpSK(E.a0, E.a1, i / n), p = S([E.c[0] + Math.cos(a) * E.r[0], E.c[1] + Math.sin(a) * E.r[1]]);
    repPonSK(g, p[0], p[1], i > n * .55 ? 'W' : 'w'); if (i > n * .3) { const q = S([E.c[0] + Math.cos(a) * (E.r[0] - 1.2), E.c[1] + Math.sin(a) * (E.r[1] - 1.2)]); repPonSK(g, q[0], q[1], 'w'); } } } }, undefined, null);
  if (P.lineas) C.capa(g => { for (const [y, l] of [[-36, 7], [-27, 12], [-19, 9], [-10, 6]]) { const p = S([-14 - l, y]); repLineaSK(g, p[0], p[1], p[0] + l, p[1], 'w'); } }, undefined, null);
  /* las botas (la volva) */
  const bota = a => C.capa(g => { repTuboSK(g, [S([a[0] * .7, Math.min(sent ? -3 : -8, a[1] - 4)]), S([a[0], a[1] - 1])], 2, PIE); repElSK(g, ...S([a[0] + .8, a[1]]), 3.3, 2, PIE, { rot: o.rot || 0, l: .2 }); repSobreSK(g, ...S([a[0] - 1, a[1] - 1.5]), 'C', 'FAB'); });
  /* la lanza: entera, rota (hasta un poco más allá de las manos) o ninguna */
  const lanza = () => { if (!P.A || !P.B || arma === 'ninguna') return; const A = S(P.A), B = S(P.B);
    let h = 1; if (arma === 'rota') { const d = [B[0] - A[0], B[1] - A[1]], L2 = d[0] * d[0] + d[1] * d[1] || 1, s = M => ((M[0] - A[0]) * d[0] + (M[1] - A[1]) * d[1]) / L2; h = repClampSK(Math.max(s(S(P.mN)), s(S(P.mF))) + .16, .3, .62); }
    C.capa(g => rep2AstaSK(g, A, B, { hasta: h })); };
  const mano = m => { const M = S(m); C.capa(g => { repElSK(g, M[0], M[1], 2.1, 2, PIE, { l: .2 }); if (arma === 'ninguna' && pose === 'manos') repPonSK(g, M[0] - .5, M[1] - .8, 'F'); }); };
  const brazo = (h, m) => C.capa(g => { const H = S(h), M = S(m), e = [(H[0] + M[0]) / 2 + (M[0] > H[0] ? 1 : -1), (H[1] + M[1]) / 2 + 1.5]; repTuboSK(g, [H, e, M], [2.2, 1.9, 1.8], PIE); repTuboSK(g, [H, repEntreSK(H, M, .3)], [2.6, 2.3], SOM); repElSK(g, M[0], M[1], 2.1, 2, PIE, { l: .2 }); });
  bota(P.aF);
  if (!P.front) lanza();
  brazo([6, -26], P.mF);
  bota(P.aN);
  /* el pie (tronco del uniforme), la banda cruzada, la gorguera */
  C.capa(g => { const Q = sent ? [[-6, -30], [6, -30], [8, -10], [7, -3], [-7, -3], [-8, -10]] : [[-6, -30], [6, -30], [7, -16], [8, -6], [6, -4], [-6, -4], [-8, -6], [-7, -16]];
    repPolSK(g, Q.map(S), PIE, { cur: .8, l: .1 });
    repLineaSK(g, ...S([-6, -24]), ...S([6, -12]), 'Q', 'FABCD'); repLineaSK(g, ...S([-6, -23]), ...S([6, -11]), 'q', 'FABCD');
    repFilasSK(g, ...S([0, -18]).map(Math.round), ['OO', 'oO']); });
  C.capa(g => { const c = S([0, -28]); repElSK(g, c[0], c[1], 8.5, 2.8, 'FFABC', { rot: o.rot || 0, l: .3 }); for (let x = -7; x <= 7; x += 2) repSobreSK(g, ...S([x, -26.5]), 'B', 'FAB'); });
  /* la cara bajo el ala */
  C.capa(g => { const c = S([1.5, -32]), E = REP2_OJOS_AMANITA_SK[ex] || REP2_OJOS_AMANITA_SK.serio;
    rep2OjosSK(g, Math.round(c[0] - 4), Math.round(c[1] - 1), E, 2, o.mira);
    const my = Math.round(c[1] + 2.6), mx = Math.round(c[0]);
    if (!joven) repFilasSK(g, mx - 3, my - 1, ['HHH.HHH', 'H.....H']);
    if (boca) repFilasSK(g, mx - 1, my, ['kkk', 'kEk', 'kkk']); else if (ex === 'sorpresa' || ex === 'mareo' || ex === 'panico') repFilasSK(g, mx, my, ['kk', 'kk']); else repLineaSK(g, mx - 1, my + (joven ? 0 : 1), mx + 2, my + (joven ? 0 : 1), 'k');
    if (joven) repPonSK(g, mx - 4, my, 'E'); }, undefined, null);
  /* el sombrero rojo con las verrugas (P.somb lo aplasta en el cabezazo) */
  C.capa(g => { const c = S([1, -36]), [ax, ay] = P.somb || [1, 1], rx = (joven ? 13 : 14.5) * ax, ry = (joven ? 10 : 11) * ay; repCupulaSK(g, c[0], c[1] + 1, rx, ry, SOM, { l: .15 });
    repElSK(g, c[0], c[1] + 1, rx + .5, 1.5, 'zzBBC');
    for (const [x, y, r] of [[-7, -5, 1.4], [-2, -8, 1.6], [4, -7, 1.3], [8, -3, 1.1], [-10, -1.5, 1], [1, -3.5, 1.2], [-4, -2, 1], [6, -1, .9]]) { if (joven && r < 1) continue; repElSK(g, c[0] + x * ax, c[1] + y * ay, r * 1.2, r, 'ZZZzz', { rim: false }); } });
  brazo([-6, -26], P.mN);
  if (P.front) { lanza(); mano(P.mN); mano(P.mF); }
  /* el choque (el sombrero contra algo; el asta que encaja) y el sudor */
  if (P.impacto) C.capa(g => { const c = S([1, -36]); for (const [dx, dy, l] of [[18, -8, 3], [19, -2, 4], [18, 4, 3], [15, -13, 2], [15, 9, 2]]) repLineaSK(g, c[0] + dx, c[1] + dy, c[0] + dx + l, c[1] + dy + Math.sign(dy) * l * .6, 'Y'); }, undefined, null);
  if (P.choque) C.capa(g => { const c = S([10, -30]); for (const [dx, dy] of [[4, -5], [6, 0], [4, 5]]) repLineaSK(g, c[0] + dx, c[1] + dy, c[0] + dx * 1.6, c[1] + dy * 1.6, 'Y'); }, undefined, null);
  if (P.sudor) C.capa(g => { const c = S([-14, -42]); repFilasSK(g, Math.round(c[0]), Math.round(c[1]), ['.G', 'GG', '.G']); if (pose !== 'manos') repFilasSK(g, Math.round(c[0]) + 30, Math.round(c[1]) + 3, ['G.', 'GG']); });
  if (o.estrellas !== undefined) C.capa(g => { const c = T([1, -52]); for (let i = 0; i < 3; i++) { const an = o.estrellas * .9 + i * TAU / 3, p = [c[0] + Math.cos(an) * 8, c[1] + Math.sin(an) * 2.5]; repFilasSK(g, Math.round(p[0]) - 1, Math.round(p[1]) - 1, ['.Y.', 'YYY', '.Y.']); } }, undefined, null);
  return C.out;
}
/* LA LANZA EN EL AIRE (o lo que queda de ella), girando sobre su centro: o.parte 'entera' · 'punta' (la mitad de la hoja, con la astilla
   del corte) · 'asta' (la otra mitad, astillada); o.giro en radianes */
function rep2LanzaVuelaSK(o = {}) { const C = repCuadroSK(64, 64, 32, 32), a = o.giro || 0, u = [Math.cos(a), Math.sin(a)], p = o.parte || 'entera';
  const [a0, b0] = p === 'entera' ? [-27, 21] : p === 'punta' ? [-14, 10] : [-12, 12];
  C.capa(g => rep2AstaSK(g, [u[0] * a0, u[1] * a0], [u[0] * b0, u[1] * b0], { astillaIni: p === 'punta', sinHoja: p === 'asta' })); return C.out; }
if (typeof ELENCO !== 'undefined') ELENCO.lanzaVuelaSK = { nombre: 'La lanza de una amanita (en vuelo)', rol: 'utilería', pal: REP2_PAL_AMANITA_SK, cell: REP_CELL_SK, foot: 32, suelo: 32, sombraW: 10,
  frame(o = {}) { return rep2LanzaVuelaSK(o); } };

/* =====================================================================
   EL REBOZUELO COCINERO · dorado, con el sombrero de embudo ondulado y las falsas láminas que bajan por el pie, el gorro
   de cocina encima (¡sobre el sombrero!), delantal con manchas de salsa y el cucharón de cobre.
   Opciones: dy, dx, fase, pose ('lanza' | 'recoge' | 'remueve' | 'corre'), k, expr/expr0, boca, cucharon (false).
   ===================================================================== */
const REP2_PAL_COCINERO_SK = { K: REP_K_SK,
  1: [255, 222, 120], 2: [246, 188, 70], 3: [222, 152, 46], 4: [180, 112, 32], 5: [128, 76, 24],
  F: [255, 252, 244], A: [236, 234, 226], B: [206, 204, 198], C: [164, 162, 158], D: [118, 116, 114],
  k: [40, 26, 20], Z: [252, 250, 244], E: [190, 86, 92], r: [240, 150, 120], R: [196, 66, 44], H: [120, 74, 40],
  O: [246, 178, 120], o: [214, 128, 72], P: [168, 92, 48], p: [118, 62, 34], S: [226, 230, 240], s: [150, 156, 170] };
function rep2CocineroSK(o = {}) {
  const C = repCuadroSK(84, 70, 40, 62), pose = o.pose || 'reposo', k = o.k ?? 1, b = o.dy || 0, X = o.dx || 0, ex = o.expr || o.expr0 || 'contento';
  const S = (x, y) => [x + X, y + b], DOR = '12345', DEL = 'FABCD', COB = 'OOoPp', sw = o.fase !== undefined ? Math.sin(o.fase * REP2_TAU_SK) : 0, lean = pose === 'corre' ? 1.5 : 0;
  let aN = [-3, -1], aF = [3, -1.2]; if (o.fase !== undefined) { const A = pose === 'corre' ? 3.4 : 2.4, p1 = repPasoSK(o.fase, A, 2), p2 = repPasoSK(o.fase + .5, A, 2); aN = [-3 + p1[0], -1 + p1[1]]; aF = [3 + p2[0], -1.2 + p2[1]]; }
  const zapato = a => C.capa(g => { repTuboSK(g, [S(a[0], -4), [a[0] + X, a[1] - .6]], 1.3, DOR); repElSK(g, a[0] + .8 + X, a[1], 2.4, 1.3, 'HHHkk'); });
  zapato(aF);
  const hF = S(6 + lean, -15), hN = S(-6 + lean, -15);
  let mF = S(9 + sw * 1.5, -8), mN = S(-9 - sw * 1.5, -9);
  if (pose === 'corre') { mF = S(9 - sw * 2, -13); mN = S(-7 + sw * 2, -11); }
  if (pose === 'lanza') mN = k < .4 ? S(repLerpSK(-9, -13, k / .4), repLerpSK(-9, -24, k / .4)) : S(repLerpSK(-13, 12, (k - .4) / .6), repLerpSK(-24, -14, (k - .4) / .6));
  if (pose === 'recoge') mN = S(repLerpSK(12, -6, k), repLerpSK(-22, -12, k));
  if (pose === 'remueve') { const a = (o.giro || 0) * REP2_TAU_SK; mN = S(6 + Math.cos(a) * 3, -10 + Math.sin(a) * 1.2); mF = S(9, -8); }
  const brazo = (h, m) => C.capa(g => { const e = [(h[0] + m[0]) / 2 + (m[0] > h[0] ? .9 : -.9), (h[1] + m[1]) / 2 + 1.2]; repTuboSK(g, [h, e, m], [1.8, 1.5, 1.4], DOR); repElSK(g, m[0], m[1], 1.9, 1.8, DOR, { l: .2 }); });
  brazo(hF, mF);
  zapato(aN);
  /* el pie dorado con las falsas láminas que bajan, y el delantal atado */
  C.capa(g => { repPolSK(g, [S(-6, -25), S(6, -25), S(7, -10), S(8, -2), S(6, -.3), S(-6, -.3), S(-8, -2), S(-7, -10)], DOR, { cur: .8, l: .1 });
    for (let x = -5; x <= 5; x += 2) repLineaSK(g, ...S(x, -24), ...S(x * 1.1, -16), '3', '12'); });
  C.capa(g => { repPolSK(g, [S(-5, -14), S(7, -14), S(8, -2), S(-4, -2)], DEL, { cur: .6, l: .2 }); repLineaSK(g, ...S(-6, -13), ...S(8, -13), 'C');
    repFilasSK(g, ...S(1, -9), ['R.', 'RR']); repPonSK(g, ...S(5, -5), 'R'); repPonSK(g, ...S(-2, -4), 'o');
    repLineaSK(g, ...S(-7, -13), ...S(-9, -10), 'B'); repLineaSK(g, ...S(-7, -13), ...S(-8, -9), 'C'); });
  /* la cara */
  C.capa(g => { repElSK(g, 1.5 + lean + X, -19.5 + b, 5, 3.4, '11222', { rim: false, borde: false }); const c = S(1.5 + lean, -19.5), E = REP2_OJOS_SETA_SK[ex] || REP2_OJOS_SETA_SK.contento; rep2OjosSK(g, Math.round(c[0] - 3), Math.round(c[1] - 2 - (E[0].length > 2 ? 1 : 0)), E, 2, o.mira);
    const mx = Math.round(c[0]), my = Math.round(c[1] + 2); repPonSK(g, mx - 3, my - 1, 'r'); repPonSK(g, mx + 4, my - 1, 'r');
    if (o.boca) repFilasSK(g, mx - 1, my, ['kkk', 'kEk', '.k.']); else if (ex === 'siniestro') repFilasSK(g, mx - 2, my, ['k...k', '.kkk.']); else repFilasSK(g, mx - 1, my, ['k.k', '.k.']);
  }, undefined, null);
  /* el sombrero de embudo ondulado, y el gorro de cocina encima */
  C.capa(g => { const c = S(lean, -28.5); const Q = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI; Q.push([c[0] - Math.cos(a) * 11, c[1] + 1 - Math.sin(a) * 2.6 + Math.round(Math.sin(i * 1.7) * .8)]); }
    Q.push([c[0] + 8, c[1] + 3.5], [c[0] + 3, c[1] + 4.5], [c[0] - 3, c[1] + 4.5], [c[0] - 8, c[1] + 3.5]); repPolSK(g, Q, DOR, { cur: .7, l: .2 });
    repElSK(g, c[0], c[1] - .8, 7, 1.4, '23344', { rim: false, borde: false }); for (let x = -9; x <= 9; x += 2) repSobreSK(g, c[0] + x, c[1] + 3, '4'); });
  C.capa(g => { const c = S(lean + .5, -31.5); repPolSK(g, [[c[0] - 4, c[1]], [c[0] + 4, c[1]], [c[0] + 4.5, c[1] - 5], [c[0] - 4.5, c[1] - 5]], DEL, { cur: .5, l: .3 });
    repElSK(g, c[0] - 2.5, c[1] - 7, 3.2, 3, DEL, { l: .3 }); repElSK(g, c[0] + 2.5, c[1] - 7.5, 3.2, 3, DEL, { l: .3 }); repElSK(g, c[0], c[1] - 9, 3, 2.6, DEL, { l: .35 });
    repLineaSK(g, c[0] - 4, c[1] - 1, c[0] + 4, c[1] - 1, 'B'); });
  /* el cucharón en la mano cercana */
  const conC = o.cucharon !== false && !(pose === 'lanza' && k >= .75) && !(pose === 'recoge' && k < .3);
  if (conC) C.capa(g => { const m = mN, up = pose === 'lanza' || pose === 'corre' || pose === 'recoge', a0 = up ? repMasSK(m, 0, 3) : repMasSK(m, -1, -6), a1 = up ? repMasSK(m, 1, -11) : repMasSK(m, 3, 7);
    if (pose === 'remueve') { repTuboSK(g, [repMasSK(m, -1, -3), repMasSK(m, 2, 9)], .8, 'SSssk'); }
    else { repTuboSK(g, [a0, a1], .8, 'SSssk'); const cu = up ? repMasSK(a1, 0, -2) : repMasSK(a1, 1, 2); repElSK(g, cu[0], cu[1], 2.8, 2.2, COB, { l: .2 }); repPonSK(g, cu[0] - 1, cu[1] - 1, 'O'); } });
  brazo(hN, mN);
  return C.out;
}

/* =====================================================================
   EL HONGO · yesquero enorme y viejo: un casco de pezuña con bandas (gris, castaño), el borde de crecimiento canela que le
   hace de cejas, la cara en la cara de los poros (crema), nariz de patata, gafas redondas de alambre, bigote de micelio,
   bracitos de corteza, las agujas y la bufanda que crece, el ovillo y el bastón. Sentado: no se levanta.
   Opciones: dy, pose ('teje' | 'aparta' | 'desvia' | 'barre' | 'da' | 'mira'), k, aguja (0…3), expr/expr0, boca, mece,
   bufanda (largo de la bufanda en px, de serie 8).
   ===================================================================== */
const REP2_PAL_HONGO_SK = { K: REP_K_SK,
  G: [204, 198, 188], g: [166, 160, 150], c: [128, 122, 114], d: [92, 86, 82], e: [60, 56, 54],
  U: [150, 118, 88], u: [112, 86, 64], O: [222, 180, 116], o: [180, 136, 84], w: [130, 96, 60],
  F: [240, 228, 198], f: [210, 196, 164], q: [160, 144, 116], Q: [116, 102, 84],
  k: [32, 26, 24], Z: [252, 250, 244], E: [150, 70, 70], N: [70, 30, 32],
  S: [214, 220, 230], s: [140, 146, 160],
  T: [150, 108, 68], t: [106, 74, 46], y: [70, 48, 30],
  R: [196, 62, 58], r: [140, 40, 42], V: [120, 150, 84], v: [84, 112, 58], M: [246, 244, 234], m: [210, 206, 196] };
const REP2_OJOS_HONGO_SK = { grunon: [['kkk', 'Zkk']], neutro: [['Zk', 'kk']], cansado: [['kkk', '.Zk']], sorpresa: [['Zkk', 'kkk']], parpadeo: [['...', 'kkk']], tierno: [['.k.', 'k.k']] };
function rep2HongoSK(o = {}) {
  const C = repCuadroSK(120, 82, 56, 76), pose = o.pose || 'reposo', k = o.k ?? 1, b = o.dy || 0, ex = o.expr || o.expr0 || 'grunon', mece = o.mece || 0;
  const CAS = 'GgcdeG', BAN = 'GUuwe', POR = 'FFfqQ', BRA = 'gccde', S = (x, y) => [x + mece * (-y / 60), y + b];
  /* el ovillo de lana en el suelo, detrás, con la hebra */
  C.capa(g => { repElSK(g, 26, -3, 4, 3.4, 'RRrrk', { l: .2 }); for (const [x, y] of [[24, -4], [27, -2], [25, -1], [28, -5]]) repSobreSK(g, x, y, 'r', 'R'); });
  /* el bastón: apoyado a la derecha en reposo; en la mano lejana para apartar */
  const hF = S(22, -20), hN = S(-9, -17);
  let mF = S(19, -10), mN = S(8, -10), cane = [[30, -1], [28, -30]];
  const ag = o.aguja || 0;
  if (pose === 'teje' || pose === 'reposo' || pose === 'mira') { mF = S(13 + (ag % 2), -11 - (ag % 2)); mN = S(5 - (ag % 2), -11 + (ag % 2)); }
  if (pose === 'aparta') { mF = S(repLerpSK(19, 30, k), repLerpSK(-18, -36, k)); cane = [repMasSK(mF, -5, 6), repMasSK(mF, 18 - k * 6, -14 - k * 8)]; }
  if (pose === 'desvia') { mF = S(repLerpSK(19, 29, k), -26); cane = [repMasSK(mF, -8, 2), repMasSK(mF, 20, -4 - k * 6)]; }
  if (pose === 'barre') { mF = S(repLerpSK(19, 27, k), repLerpSK(-16, -10, k)); cane = [repMasSK(mF, -4, -4), repMasSK(mF, 24, 8 - k * 2)]; }
  if (pose === 'da') { mF = S(repLerpSK(13, 34, k), repLerpSK(-11, -12, k)); mN = S(repLerpSK(5, 27, k), repLerpSK(-11, -9, k)); }
  const largo = Math.round(o.bufanda ?? 8), conBufanda = largo > 0;
  C.capa(g => { const A = cane[0], B = cane[1]; repTuboSK(g, [A, B], 1.1, 'TTtyy'); const d = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(...d), u = [d[0] / L, d[1] / L];
    /* el puño curvo */ repTuboSK(g, [B, repMasSK(B, u[0] * 2 - u[1] * 3, u[1] * 2 + u[0] * 3), repMasSK(B, -u[1] * 4, u[0] * 4)], [1.1, 1, .9], 'TTtyy'); });
  /* el brazo lejano */
  const brazo = (h, m) => C.capa(g => { const e = [(h[0] + m[0]) / 2 + (m[0] > h[0] ? 1 : -1), (h[1] + m[1]) / 2 + 2.5]; repTuboSK(g, [h, e, m], [2.6, 2.2, 2], BRA); repElSK(g, m[0], m[1], 2.6, 2.4, BRA, { l: .25 });
    repPonSK(g, (h[0] + e[0]) / 2, (h[1] + e[1]) / 2, 'e'); repPonSK(g, (e[0] + m[0]) / 2 + 1, (e[1] + m[1]) / 2, 'G'); });
  brazo(hF, mF);
  /* el cuerpo de pezuña: casco con bandas concéntricas que suben hacia atrás */
  C.capa(g => { repPolSK(g, [S(-30, -2), S(-31, -16), S(-27, -34), S(-18, -48), S(-6, -56), S(6, -58), S(14, -54), S(20, -46), S(26, -34), S(28, -24), S(26, -14), S(24, -6), S(22, -1)], CAS.slice(0, 5), { cur: .85, l: .1 });
    /* las bandas: arcos alrededor de un centro detrás y arriba */
    const cx = -6, cy = -6; for (const [r, c] of [[50, 'c'], [45, 'u'], [40, 'd'], [35, 'U'], [29, 'c'], [24, 'u'], [18, 'd']])
      for (let a = -3.05; a <= -.25; a += .012) { const x = cx + Math.cos(a) * r * 1.02, y = cy + Math.sin(a) * r * .98 + Math.sin(a * 9 + r) * .8; repSobreSK(g, ...S(x, y), c, 'GgcdeUu');
        if (c === 'u' || c === 'U') repSobreSK(g, ...S(x, y + 1), c === 'u' ? 'g' : 'c', 'Ggcd'); }
    /* la costra: grietas y motas */
    for (let i = 0; i < 40; i++) { const x = -28 + hsh(i, 2) * 52, y = -54 + hsh(i, 3) * 48; if (hsh(i, 4) < .5) repSobreSK(g, ...S(x, y), 'e', 'Ggcd'); else repSobreSK(g, ...S(x, y), 'G', 'gc'); } });
  /* el borde de crecimiento (canela) y la cara de los poros, abajo delante */
  C.capa(g => { repPolSK(g, [S(-6, -38), S(8, -42), S(20, -38), S(27, -28), S(27, -16), S(22, -12), S(10, -12), S(-2, -18), S(-8, -28)], 'OOoww', { cur: .7, l: .15 }); });
  C.capa(g => { repPolSK(g, [S(-2, -33), S(10, -36), S(21, -32), S(25, -24), S(24, -16), S(19, -11), S(9, -10), S(1, -14), S(-3, -24)], POR, { cur: .75, l: .2 });
    for (let i = 0; i < 26; i++) { const x = 0 + hsh(i, 8) * 23, y = -33 + hsh(i, 9) * 21; repSobreSK(g, ...S(x, y), 'q', 'Ff'); } });
  /* la cara: cejas de borde canela, gafas, ojos, nariz, bigote de micelio y la boca */
  C.capa(g => { const c = S(12, -26), E = REP2_OJOS_HONGO_SK[ex] || REP2_OJOS_HONGO_SK.grunon, sub = pose === 'mira' ? -2 : 0;
    const ey = Math.round(c[1] - 1 + sub), exL = Math.round(c[0] - 6), exR = Math.round(c[0] + 3);
    repFilasSK(g, exL, ey, (o.mira === -1 ? E[0].map(rep2RevSK) : E[0])); repFilasSK(g, exR, ey, (o.mira === -1 ? E[0].map(rep2RevSK) : E[0]));
    /* las cejas: matojos canela, gruñones (bajan hacia la nariz) */
    const cj = ex === 'sorpresa' ? -2 : ex === 'tierno' ? -1 : 0; repFilasSK(g, exL - 2, ey - 3 + cj, ['oOOw.', '.wwuu', '...uu']); repFilasSK(g, exR - 1, ey - 3 + cj, ['.wOOo', 'uuww.', 'uu...']);
    /* las gafas: dos aros de alambre y el puente; al mirar por encima, bajan */
    const gy = Math.round(c[1] - 2 + (pose === 'mira' ? 2 : 0));
    for (const x of [exL - 1, exR - 1]) { repFilasSK(g, x, gy, ['.ee.', 'e..e', 'e..e', '.ee.']); repSobreSK(g, x + 1, gy + 1, 'S', 'FfqQ'); }
    repLineaSK(g, exL + 3, gy + 1, exR - 1, gy + 1, 'e');
    for (const x of [exL, exR]) { repSobreSK(g, x, gy + 1, 'S', 'FfqQ'); }
    /* la nariz de patata */
    repElSK(g, c[0] + 1, c[1] + 4, 3, 2.4, 'GGgcd', { l: .25 }); repPonSK(g, c[0], c[1] + 5, 'd');
    /* el bigote de micelio, que cuelga en hebras; la boca debajo */
    const by = Math.round(c[1] + 6);
    if (o.boca) repFilasSK(g, Math.round(c[0] - 2), by + 2, ['NNNNN', '.NEN.']);
    for (let x = -7; x <= 8; x++) { const L = 2 + Math.round(hsh(x, 31) * 3) + (Math.abs(x) < 3 ? 1 : 0); for (let j = 0; j < L; j++) if (!(o.boca && Math.abs(x) < 3 && j > 1)) repPonSK(g, c[0] + x + (j > 2 ? (x > 0 ? 1 : -1) : 0), by + j, j === L - 1 ? 'q' : (x + j) % 3 ? 'M' : 'm'); } }, undefined, null);
  /* la bufanda que teje: cuelga de las agujas, a rayas (rojo y verde musgo) */
  if (conBufanda && pose !== 'barre' && pose !== 'aparta' && pose !== 'desvia') C.capa(g => { const m = pose === 'da' ? repEntreSK(mF, mN, .5) : repEntreSK(mF, mN, .5), n = pose === 'da' ? 10 : largo;
    for (let j = 0; j < n; j++) for (let i = -3; i <= 3; i++) { const c = Math.floor(j / 2) % 2 ? 'V' : 'R', sh = (i === -3 ? (c === 'V' ? 'v' : 'r') : c); repPonSK(g, m[0] + i + (pose === 'da' ? 0 : Math.round(j * .15)), m[1] + 2 + j, (i + j) % 4 === 0 ? (c === 'V' ? 'v' : 'r') : sh); }
    for (const i of [-3, -1, 1, 3]) repPonSK(g, m[0] + i, m[1] + 2 + n, 'M'); });
  /* las agujas (cruzadas en las manos) */
  if (pose === 'teje' || pose === 'reposo' || pose === 'mira') C.capa(g => { repLineaSK(g, mN[0] - 1, mN[1] + 1, mN[0] + 8, mN[1] - 6 - (ag % 2), 'S'); repLineaSK(g, mF[0] + 1, mF[1] + 1, mF[0] - 8, mF[1] - 7 + (ag % 2), 's'); }, undefined, null);
  brazo(hN, mN);
  return C.out;
}

/* =====================================================================
   LAS FICHAS Y LAS ANIMACIONES (en las tablas de 10_reparto.js: monstruoSK las usa tal cual)
   ===================================================================== */
function rep2FichaSK(id, nombre, rol, voz, pal, foot, suelo, cab, sombraW, faceRect, fn, A, T, una, avance, extra) {
  REP_ANIM_SK[id] = A; REP_ANIM_T_SK[id] = T; REP_UNA_SK[id] = una || []; REP_AVANCE_SK[id] = avance || {}; REP_EXTRA_SK[id] = extra || [];
  if (typeof ELENCO !== 'undefined') ELENCO[id] = { nombre, rol, pelicula: 'Las desventuras de SKI', voz, pal, cell: REP_CELL_SK, foot, suelo, cab, sombraW, faceRect,
    frame(o = {}) { return repDesdeAnimSK(id, o, fn); } };
}
const rep2SeisSK = [0, -1, 0, 0, -1, 0], rep2OchoSK = [0, -1, -1, 0, 0, -1, -1, 0], rep2CorreSK = [0, -2, -1, 0, -2, -1];
/* Pliego */
rep2FichaSK('pliego', 'Pliego', 'Cofre mímico escribano: pulcro, quisquilloso y pedante con las comas', { base: 330, paso: 1.03, onda: 'square' }, REP2_PAL_PLIEGO_SK, 44, 58, 18, 14, [24, 26, 60, 60], rep2PliegoSK, {
  reposo: repN8(6, i => ({ tapa: 38 + [0, 2, 4, 4, 2, 0][i], expr0: i === 5 ? 'parpadeo' : undefined })),
  cerrado: [{ tapa: 0 }],
  abrir: [{ tapa: 0 }, { tapa: 10 }, { tapa: 26 }, { tapa: 46, expr0: 'neutro' }, { tapa: 40 }],
  cerrar: [{ tapa: 40 }, { tapa: 24 }, { tapa: 8 }, { tapa: 0 }],
  hablar: [{ tapa: 36 }, { tapa: 54 }, { tapa: 44 }, { tapa: 60 }, { tapa: 40 }, { tapa: 50, expr0: 'neutro' }],
  lengua: repN8(8, i => ({ tapa: 48, lengua: (i + 1) / 8, expr0: 'neutro' })),
  escribir: repN8(10, i => ({ tapa: 44 + (i % 2) * 3, lengua: 1, escrito: (i + 1) / 10, expr0: 'abajo' })),
  firmar: repN8(6, i => ({ tapa: 46, lengua: 1, escrito: 1, firma: (i + 1) / 6, expr0: 'abajo' })),
  sellar: [{ tapa: 56, lengua: 1, escrito: 1, firma: 1, dy: -2, expr0: 'neutro' }, { tapa: 70, lengua: 1, escrito: 1, firma: 1, dy: -5, sello: .3, expr0: 'neutro' },
    { tapa: 30, lengua: 1, escrito: 1, firma: 1, dy: 0, sello: .8, polvo: 1, expr0: 'parpadeo' }, { tapa: 44, lengua: 1, escrito: 1, firma: 1, sello: 1, polvo: 2, expr0: 'contento' }, { tapa: 42, lengua: 1, escrito: 1, firma: 1, sello: 1, expr0: 'contento' }],
  ofrecer: [{ tapa: 62, lengua: 1, lenguaModo: 'ofrece', escrito: 1, expr0: 'contento' }, { tapa: 66, lengua: 1, lenguaModo: 'ofrece', escrito: 1, dy: -1, expr0: 'contento' }],
  golpe: [{ tapa: 80, expr0: 'miedo' }, { tapa: 22, expr0: 'miedo', mov: 1 }, { tapa: 0, dy: -2, mov: 1 }, { tapa: 0, polvo: 1, dx: 1 }, { tapa: 0, polvo: 2, dx: -1 }, { tapa: 0 }],
  asustado: [{ tapa: 0, dx: 1 }, { tapa: 0, dx: -1 }, { tapa: 0, dx: 1 }, { tapa: 24, expr0: 'miedo', sudor: 1 }, { tapa: 26, expr0: 'miedo', sudor: 2 }, { tapa: 0, dx: -1 }],
  andar: repN8(6, i => ({ fase: i / 6, tapa: 34 + [0, 4, 2, 0, 4, 2][i], dy: rep2SeisSK[i] })),
  brazos: repN8(6, i => ({ cuelga: 1, fase: i / 6, tapa: [30, 60, 40, 64, 34, 56][i], expr0: i < 3 ? 'enfado' : 'miedo', dy: [0, -1, 1, 0, -1, 1][i], sudor: i === 4 ? 1 : undefined })),
  encadenado: repN8(4, i => ({ cadena: true, tapa: 36 + (i % 2) * 2, lengua: 1, escrito: .5 + i * .06, expr0: i === 3 ? 'parpadeo' : 'triste' })),
  rota: [{ cadena: true, tapa: 60, expr0: 'sorpresa' }, { cadena: 'rota', tapa: 74, expr0: 'sorpresa', mov: 1 }, { cadena: 'rota', tapa: 50, expr0: 'contento' }] },
  { reposo: .35, cerrado: 1, abrir: .07, cerrar: .06, hablar: .11, lengua: .08, escribir: .12, firmar: .09, sellar: .12, ofrecer: .3, golpe: .06, asustado: .09, andar: .09, brazos: .08, encadenado: .34, rota: .12 },
  ['abrir', 'cerrar', 'lengua', 'escribir', 'firmar', 'sellar', 'golpe', 'rota'], { andar: 1.07 },
  ['cadena', 'cadenaA', 'escrito', 'tapa', 'lengua', 'lenguaModo', 'firma', 'sello', 'manos', 'onda']);
/* Pliego · capítulo 4 (Bajamar):
     plomo (6, bucle)       se llena de agua y baja a plomo: las patas colgando, la lengua ondeando hacia arriba y burbujas por la boca
     cangrejito (8, una)    algo se le mueve dentro; abre y escupe un cangrejito, que cae delante y se queda en [34, 1] px
     emocionado (4, bucle)  la lengua le tiembla, los ojos conmovidos y una lágrima («Es agua de mar.»)
     cuadra (8, una)        cuadra el acta que tiene delante con tres dedos de lengua («Los márgenes.»)
     planta (6, una)        planta el acta delante de un lengüetazo, salta y la lacra con lacre propio («Persona. Consta.»)
     cuentas (8, bucle)     hace cuentas en la lengua, mirando el papel y pensando
   Opciones de cuadro nuevas: lenguaModo 'flota' | 'dedos' (+ dedos 0…4), acta (1) + actaSesgo (px) + actaSello (0…1), cangrejo [x, y, cuadro],
   burb (0…1), lagrima (1 | 2). El acta queda tendida delante, de 12 a 34 px del centro y a la altura de sus patas (súbelo a la mesa con o.y). */
Object.assign(REP_ANIM_SK.pliego, {
  plomo: repN8(6, i => ({ cuelga: 1, tapa: 30 + [0, 2, 3, 2, 0, -1][i], lengua: 1, lenguaModo: 'flota', onda: i / 6, burb: i / 6, expr0: i === 4 ? 'parpadeo' : 'pedante' })),
  cangrejito: [{ tapa: 0, dx: 1 }, { tapa: 0, dx: -1 }, { tapa: 10, dx: 1, expr0: 'enfado' }, { tapa: 60, expr0: 'enfado', mov: 1, cangrejo: [13, -15, 0] }, { tapa: 52, expr0: 'enfado', cangrejo: [22, -13, 1] },
    { tapa: 44, expr0: 'enfado', cangrejo: [29, -5, 0] }, { tapa: 40, cangrejo: [33, 1, 1] }, { tapa: 40, cangrejo: [34, 1, 0] }],
  emocionado: repN8(4, i => ({ tapa: 54 + (i % 2) * 2, lengua: 1, lenguaModo: 'colgando', onda: i / 4, expr0: 'triste', lagrima: i < 2 ? 1 : 2 })),
  cuadra: repN8(8, i => ({ tapa: 50, lengua: 1, lenguaModo: 'dedos', dedos: [0, 1, 2, 3, 0, 1, 2, 0][i], acta: 1, actaSesgo: [3, 3, 2, 2, 1, 1, 0, 0][i], expr0: 'abajo' })),
  planta: [{ tapa: 64, lengua: 1, lenguaModo: 'ofrece', escrito: 1, dy: -1 }, { tapa: 50, lengua: 1, lenguaModo: 'dedos', dedos: 4, acta: 1, mov: 1, expr0: 'abajo' }, { tapa: 70, dy: -4, acta: 1, actaSello: .3, expr0: 'neutro' },
    { tapa: 24, acta: 1, actaSello: .8, polvo: 1, expr0: 'parpadeo' }, { tapa: 44, acta: 1, actaSello: 1, polvo: 2 }, { tapa: 40, acta: 1, actaSello: 1 }],
  cuentas: repN8(8, i => ({ tapa: 44 + (i % 2) * 3, lengua: .62, escrito: .3 + i * .1, expr0: i === 3 || i === 7 ? 'neutro' : 'abajo' })) });
Object.assign(REP_ANIM_T_SK.pliego, { plomo: .16, cangrejito: .11, emocionado: .07, cuadra: .14, planta: .11, cuentas: .16 });
REP_UNA_SK.pliego.push('cangrejito', 'cuadra', 'planta'); REP_EXTRA_SK.pliego.push('acta', 'actaSesgo', 'actaSello', 'cangrejo', 'burb', 'lagrima');
if (typeof REP_CAP4_SK !== 'undefined') REP_CAP4_SK.pliego = ['plomo', 'cangrejito', 'emocionado', 'cuadra', 'planta', 'cuentas'];
/* Pliego · capítulo 5 (Los Huecos, el almacén). La lengua que va a un punto se pide con pliegoLenguaSK (más abajo), que calcula o.lenguaA.
     encantado (6, una)     abre la tapa de golpe, de puro gusto («Es lo correcto.»)
     mide (4, bucle)        la lengua como cinta métrica hasta o.lenguaA (la punta: R.lengua); o.lengua 0…1 la saca; o.toque 1 · 2: «Presente.»
     pluma (4, bucle)       el libro abierto delante y la pluma en alto, esperando · escribe (8, bucle): escribe en el libro (o.libroEsc 0…1)
     saltitos (6, bucle)    anda a saltitos, con las patitas colgando en el aire (avanza)
     prueba (8, una)        prueba un papel (o.lenguaA) con la punta de la lengua, dos toques, y lo saborea
     contrato (6, una)      desenrolla la lengua hasta o.lenguaA con la hoja del contrato; o.firma 0…1 (la firma de SKI, en éter), o.sello
     calzo (4, bucle)       metido debajo de una pata, aguantando: aplastado, tiembla y suda; asoma los ojos
     leeLengua (6, bucle)   se pone la lengua delante de los ojos y la lee
     cierra (8, una)        guarda la pluma, cierra el libro, se lo traga y cierra la tapa
   Opciones de cuadro nuevas: lenguaModo 'mide' | 'punta' | 'contrato' | 'lee' | 'pluma' | 'libro', lenguaA, toque, pluma [x, alto] (+ gota), libro (1 · 2),
   libroEsc, libroP [x, alto]. El libro abierto queda de 12 a 36 px de su centro. */
Object.assign(REP_ANIM_SK.pliego, {
  encantado: [{ tapa: 0 }, { tapa: 16, dy: 1 }, { tapa: 100, dy: -3, mov: 1, expr0: 'contento' }, { tapa: 114, dy: -1, expr0: 'contento' }, { tapa: 84, expr0: 'contento' }, { tapa: 92, expr0: 'contento' }],
  mide: repN8(4, i => ({ tapa: 52 + (i % 2) * 2, lengua: 1, lenguaModo: 'mide', expr0: i === 3 ? 'parpadeo' : 'neutro' })),
  pluma: repN8(4, i => ({ tapa: 50, libro: 1, lengua: 1, lenguaModo: 'pluma', pluma: [19, 27 + [0, 1, 0, -1][i]], expr0: i === 3 ? 'parpadeo' : 'pedante' })),
  escribe: repN8(8, i => ({ tapa: 46 + (i % 2) * 2, libro: 1, libroEsc: (i + 1) / 8, lengua: 1, lenguaModo: 'pluma', pluma: [16 + [0, 2, 4, 5, 1, 3, 5, 6][i], 1 + (i % 2) - (i > 3 ? 1 : 0)], expr0: 'abajo' })),
  saltitos: [{ tapa: 28, dy: 1 }, { cuelga: 1, tapa: 38, dy: -1 }, { cuelga: 1, tapa: 48, dy: -4, expr0: 'neutro' }, { cuelga: 1, tapa: 42, dy: -2, expr0: 'neutro' }, { tapa: 24, dy: 1, polvo: 1 }, { tapa: 34 }],
  prueba: [.35, .7, 1, .9, 1, .5, 0, 0].map((k, i) => ({ tapa: i === 6 ? 12 : i === 7 ? 44 : 50, lengua: k, lenguaModo: 'punta', expr0: i === 6 ? 'parpadeo' : i === 7 ? 'neutro' : 'abajo', ...(i === 2 ? { toque: 1 } : i === 4 ? { toque: 2 } : {}) })),
  contrato: repN8(6, i => ({ tapa: 58 + (i % 2) * 2, lengua: (i + 1) / 6, lenguaModo: 'contrato', expr0: i === 5 ? 'contento' : 'neutro' })),
  calzo: [{ tapa: 0, dy: 2 }, { tapa: 0, dy: 2, dx: 1, sudor: 1 }, { tapa: 20, dy: 2, expr0: 'miedo' }, { tapa: 20, dy: 2, dx: -1, expr0: 'miedo', sudor: 2 }],
  leeLengua: repN8(6, i => ({ tapa: 56, lengua: 1, lenguaModo: 'lee', onda: i / 6, expr0: i === 5 ? 'parpadeo' : i % 2 ? 'neutro' : 'pedante' })),
  cierra: [{ tapa: 50, libro: 1, lengua: 1, lenguaModo: 'pluma', pluma: [22, 20] }, { tapa: 50, libro: 1 }, { tapa: 54, libro: 2, expr0: 'abajo' }, { tapa: 58, lengua: 1, lenguaModo: 'libro', libroP: [22, 2], expr0: 'abajo' },
    { tapa: 64, lengua: 1, lenguaModo: 'libro', libroP: [14, 12] }, { tapa: 70, lengua: 1, lenguaModo: 'libro', libroP: [7, 16], expr0: 'parpadeo' }, { tapa: 22, expr0: 'parpadeo', mov: 1 }, { tapa: 0, polvo: 1 }] });
Object.assign(REP_ANIM_T_SK.pliego, { encantado: .07, mide: .3, pluma: .28, escribe: .13, saltitos: .08, prueba: .11, contrato: .09, calzo: .1, leeLengua: .3, cierra: .13 });
REP_UNA_SK.pliego.push('encantado', 'prueba', 'contrato', 'cierra'); REP_AVANCE_SK.pliego.saltitos = 2.1;
REP_EXTRA_SK.pliego.push('lenguaA', 'toque', 'pluma', 'libro', 'libroEsc', 'libroP');
if (typeof REP_CAP5_SK !== 'undefined') REP_CAP5_SK.pliego = ['encantado', 'mide', 'pluma', 'escribe', 'saltitos', 'prueba', 'contrato', 'calzo', 'leeLengua', 'cierra'];
/* Pliego · capítulo 6 (la Casa). Opciones nuevas: botones (0…1), suelta (fase), terrones (fase), hilo (0…1), huele (0…3).
     mideHilo (8, una)      saca un hilo rojo con la punta de la lengua y se mide de arriba abajo, muy serio (el cabo llega al suelo en el cuadro 5)
     huele (6, bucle)       olfatea hacia delante (a otro contable), con la tapa entornada y desconfiado (capítulo 7)
     silla (6, bucle)       sentado en una silla de muñeca (súbelo con o.y), la tapa abierta de par en par y los terrones cayéndole dentro; encantado
     tesoro (6, bucle)      en lo alto del montón, la tapa entreabierta y lleno de botones hasta el borde («Es vocacional»)
     sueltaBotones (6, bucle, avanza)   corriendo, la tapa que bota y los botones que se le escapan por detrás
     pesado (6, bucle, avanza poco)     se queda atrás, cargado: andar lento, bajo, sudando
     desmayo (6, una)       de felicidad: se abre del todo, pone los ojos en blanco y se cae (la lengua colgando; gíralo con o.rot si hace falta)
     llora (4, bucle)       llora de alegría: la tapa que tiembla, los ojos contentos y lágrimas */
Object.assign(REP_ANIM_SK.pliego, {
  mideHilo: [{ tapa: 50, lengua: .5, lenguaModo: 'ofrece', expr0: 'neutro' }, { tapa: 54, lengua: 1, lenguaModo: 'colgando', hilo: .2, expr0: 'abajo' }, { tapa: 54, lengua: 1, lenguaModo: 'colgando', hilo: .45, expr0: 'abajo' },
    { tapa: 54, lengua: 1, lenguaModo: 'colgando', hilo: .7, expr0: 'abajo' }, { tapa: 54, lengua: 1, lenguaModo: 'colgando', hilo: .9, expr0: 'abajo' }, { tapa: 54, lengua: 1, lenguaModo: 'colgando', hilo: 1, expr0: 'abajo' },
    { tapa: 56, lengua: 1, lenguaModo: 'colgando', hilo: 1, expr0: 'pedante' }, { tapa: 58, lengua: 1, lenguaModo: 'colgando', hilo: 1, expr0: 'parpadeo' }],
  huele: repN8(6, i => ({ tapa: 18 + (i % 2) * 4, huele: i % 4, dx: i % 3 === 1 ? 1 : 0, expr0: i === 4 ? 'parpadeo' : 'enfado' })),
  silla: repN8(6, i => ({ tapa: 100 + (i % 2) * 6, terrones: i / 6, expr0: i === 3 ? 'parpadeo' : 'contento', ...(i === 5 ? { mov: 1 } : {}) })),
  tesoro: repN8(6, i => ({ tapa: 26 + (i % 3 === 2 ? 2 : 0), botones: 1, expr0: i === 4 ? 'parpadeo' : 'contento' })),
  sueltaBotones: repN8(6, i => ({ fase: i / 6, tapa: [20, 44, 30, 50, 24, 40][i], botones: .7, suelta: i / 6, dy: rep2CorreSK[i], expr0: 'miedo' })),
  pesado: repN8(6, i => ({ fase: i / 6, tapa: 22 + (i % 2) * 2, dy: 1, sudor: i % 3 === 0 ? 1 + (i % 2) : undefined, expr0: i === 4 ? 'parpadeo' : 'triste' })),
  desmayo: [{ tapa: 96, expr0: 'contento', mov: 1 }, { tapa: 116, dy: -2, expr0: 'contento' }, { tapa: 104, expr0: 'parpadeo', lengua: .5, lenguaModo: 'colgando' }, { tapa: 70, dx: 1, expr0: 'parpadeo', lengua: 1, lenguaModo: 'colgando', onda: .3 },
    { tapa: 36, dy: 1, expr0: 'parpadeo', lengua: 1, lenguaModo: 'colgando', onda: .6, polvo: 1 }, { tapa: 30, expr0: 'parpadeo', lengua: 1, lenguaModo: 'colgando', onda: .8 }],
  llora: repN8(4, i => ({ tapa: 60 + (i % 2) * 4, lengua: 1, lenguaModo: 'colgando', onda: i / 4, expr0: 'contento', lagrima: i % 2 ? 2 : 1, ...(i === 2 ? { mov: 1 } : {}) })) });
Object.assign(REP_ANIM_T_SK.pliego, { mideHilo: .2, huele: .14, silla: .16, tesoro: .3, sueltaBotones: .07, pesado: .16, desmayo: .14, llora: .12 });
REP_UNA_SK.pliego.push('mideHilo', 'desmayo'); Object.assign(REP_AVANCE_SK.pliego, { sueltaBotones: 3.2, pesado: .6 });
REP_EXTRA_SK.pliego.push('botones', 'suelta', 'terrones', 'hilo', 'huele');
if (typeof REP_CAP6_SK !== 'undefined') REP_CAP6_SK.pliego = ['mideHilo', 'huele', 'silla', 'tesoro', 'sueltaBotones', 'pesado', 'desmayo', 'llora'];
/* la Seta Mayor */
rep2FichaSK('mayor', 'La Seta Mayor', 'Colmenilla anciana, dulcísima; es la que manda (y la que pone la mesa)', { base: 300, paso: 1.02, onda: 'triangle' }, REP2_PAL_MAYOR_SK, 36, 66, 44, 14, [24, 20, 54, 52], rep2MayorSK, {
  reposo: [{}, { inclina: 1 }, { inclina: 1, dy: 1 }, { inclina: 0 }],
  andar: repN8(8, i => ({ fase: i / 8, dy: [0, 1, 1, 0, 0, 1, 1, 0][i], inclina: Math.round(Math.sin(i / 8 * REP2_TAU_SK)) })),
  servir: repN8(4, i => ({ pose: 'servir', k: 1, chorro: [0, 1, 2, 1][i] })),
  palmada: [{ pose: 'palmada', k: .3 }, { pose: 'palmada', k: 1, expr0: 'abiertos' }, { pose: 'palmada', k: .9, expr0: 'abiertos' }, { pose: 'palmada', k: .3 }, { tetera: false }],
  contrato: [{ pose: 'contrato', k: 1 }, { pose: 'contrato', k: 1, dy: 1 }],
  sorpresa: [{ pose: 'sorpresa', k: 1 }, { pose: 'sorpresa', k: 1, dy: -1 }],
  siniestra: [{ expr0: 'siniestro' }, { expr0: 'siniestro', inclina: 1 }] },
  { reposo: .5, andar: .16, servir: .12, palmada: .08, contrato: .5, sorpresa: .3, siniestra: .6 }, ['palmada'], { andar: 1 }, ['tetera', 'contrato']);
/* los aldeanos */
const REP2_ALDEA_SK = ['niscalo', 'aldeano1', 'aldeano2', 'aldeano3', 'aldeano4'];
const REP2_ANIM_ALDEA_SK = {
  reposo: [{}, { dy: 1 }, { dy: 1 }, { expr0: 'parpadeo' }],
  andar: repN8(8, i => ({ fase: i / 8, dy: rep2OchoSK[i] })),
  correr: repN8(6, i => ({ pose: 'corre', fase: i / 6, dy: rep2CorreSK[i] })),
  saluda: [{ pose: 'saluda', k: 0, sombrero: 1 }, { pose: 'saluda', k: .5 }, { pose: 'saluda', k: 1 }, { pose: 'saluda', k: 1, dy: 1 }],
  mide: [{ pose: 'mide', k: 1 }, { pose: 'mide', k: 1, dy: 1 }],
  ofrece: [{ pose: 'ofrece', k: 1 }, { pose: 'ofrece', k: 1, dy: -1 }],
  lanza: [{ pose: 'lanza', k: 0 }, { pose: 'lanza', k: .35, red: 1 }, { pose: 'lanza', k: .5 }, { pose: 'lanza', k: .8, boca: 1 }, { pose: 'lanza', k: 1 }],
  aplaude: repN8(4, i => ({ pose: 'aplaude', palma: [0, 1, 0, 1][i], dy: i % 2 ? -1 : 0, boca: i % 2 ? 1 : undefined })),
  siniestro: [{ expr0: 'siniestro' }, { expr0: 'siniestro', dy: 1 }] };
const REP2_ANIM_T_ALDEA_SK = { reposo: .35, andar: .1, correr: .07, saluda: .12, mide: .4, ofrece: .3, lanza: .07, aplaude: .09, siniestro: .7 };
for (const [id, nombre, rol, base] of [['niscalo', 'Níscalo', 'El guía de la aldea: amabilísimo, siempre con prisa', 430], ['aldeano1', 'Níscalo chico', 'Aldeano de la aldea de las setas', 470],
  ['aldeano2', 'Champiñón', 'Aldeano de la aldea de las setas', 450], ['aldeano3', 'Champiñón pardo', 'Aldeano de la aldea de las setas', 380], ['aldeano4', 'Níscalo del zurrón', 'Aldeano de la aldea de las setas', 410]])
  rep2FichaSK(id, nombre, rol, { base, paso: 1.05, onda: 'square' }, { ...REP2_PAL_SETA_SK, ...REP2_SOMBRERO_SK[REP2_VAR_SETA_SK[id].s].pal }, 32, 52, 19 + REP2_VAR_SETA_SK[id].alto, 11, [16, 18, 50, 50],
    o => rep2AldeanoSK(o, id), REP2_ANIM_ALDEA_SK, REP2_ANIM_T_ALDEA_SK, ['saluda', 'lanza'], { andar: 1.2, correr: 2.27 }, ['antorcha', 'brilla', 'cinta', 'red']);
/* las amanitas */
const REP2_ANIM_AMANITA_SK = {
  reposo: [{}, {}, {}, { expr0: 'parpadeo' }],
  andar: repN8(8, i => ({ fase: i / 8, dy: [0, -1, 0, 0, 0, -1, 0, 0][i] })),
  correr: repN8(6, i => ({ pose: 'corre', fase: i / 6, dy: rep2CorreSK[i], expr0: 'enfado' })),
  ataca: [{ pose: 'ataca', k: 0, expr0: 'enfado' }, { pose: 'ataca', k: .15, expr0: 'enfado' }, { pose: 'ataca', k: 1, boca: 1, expr0: 'enfado' }, { pose: 'ataca', k: 1, expr0: 'enfado' }, { pose: 'ataca', k: .5, expr0: 'enfado' }],
  corta: [{ pose: 'corta', expr0: 'enfado' }, { pose: 'corta', expr0: 'enfado', dy: 1 }],
  cae: repN8(8, i => ({ pose: 'cae', k: i < 2 ? i / 2 : 1, rot: -i / 8 * REP2_TAU_SK, expr0: 'sorpresa', boca: i % 2 ? 1 : undefined })),
  rebota: [{ sy: .62, sx: 1.3, piv: [0, 0], expr0: 'sorpresa' }, { sy: 1.18, sx: .88, piv: [0, 0], dy: -3, expr0: 'sorpresa', boca: 1 }, { sy: .9, sx: 1.08, piv: [0, 0], expr0: 'mareo' }, { piv: [0, 0], expr0: 'mareo' }],
  mareada: repN8(6, i => ({ pose: 'sentada', expr0: 'mareo', estrellas: i, sy: .8, sx: 1.06, piv: [0, 0], rot: [0, .04, .06, .04, 0, -.03][i] })),
  /* las del combate del puente (k por fotograma: anticipación, golpe y recuperación legibles) */
  molinete: repN8(8, i => ({ pose: 'molinete', giro: i / 8, fase: i / 8, dy: [0, -1, 0, 0, 0, -1, 0, 0][i] })),
  barrido: [0, .12, .25, .25, .55, .75, .75, .9, 1].map(k => ({ pose: 'barre', k })),
  salto: [0, .25, .25, .25, .4, .6, .6, .6, .6, .85, .85, .85, 1].map((k, i) => ({ pose: 'salto', k, dy: [0, 0, 0, 0, -4, -8, -10, -9, -6, 0, 0, 0, 0][i] })),
  bloqueo: [0, .4, .7, .7, 1].map(k => ({ pose: 'bloqueo', k })),
  agacha: [{ pose: 'agacha', k: 0 }, { pose: 'agacha', k: 1 }],
  cabezazo: [0, .2, .35, .2, .35, .55, .75, .75, 1, 1].map((k, i) => ({ pose: 'cabezazo', k, dx: [0, 0, 0, 0, 0, 3, 5, 5, 0, 0][i] })),
  recibe: [0, 0, .35, .7, 1].map((k, i) => ({ pose: 'recibe', k, dx: [0, -2, -3, -2, -1][i] })),
  tambalea: repN8(8, i => ({ pose: 'tambalea', fase: i / 8, rot: Math.sin(i / 8 * REP2_TAU_SK) * .2, piv: [0, 0] })),
  manos: [0, .5, .5, 1].map(k => ({ pose: 'manos', k })),
  huye: repN8(6, i => ({ pose: 'huye', fase: i / 6, dy: rep2CorreSK[i] })),
  pincha: [0, 1, 0, 1, 0, 1].map(k => ({ pose: 'pincha', k })),
  tira: [0, 1, .5, 1].map(k => ({ pose: 'tira', k })),
  combinado: [0, .3, .3, .7, 1, 1].map((k, i) => ({ pose: 'combinado', k, dy: [0, 0, -1, 0, 0, 0][i] })) };
const REP2_ANIM_T_AMANITA_SK = { reposo: .5, andar: .11, correr: .07, ataca: .07, corta: .5, cae: .07, rebota: .08, mareada: .12,
  molinete: .06, barrido: .06, salto: .07, bloqueo: .07, agacha: .3, cabezazo: .08, recibe: .08, tambalea: .08, manos: .3, huye: .07, pincha: .1, tira: .12, combinado: .08 };
for (const [id, nombre, base] of [['amanita1', 'Amanita del bigote', 210], ['amanita2', 'Amanita joven', 250], ['amanita', 'La guardia', 220]])
  rep2FichaSK(id, nombre, 'Guardia de la aldea: roja, de lunares, con lanza y muy poco humor', { base, paso: 1.02, onda: 'square' }, REP2_PAL_AMANITA_SK, 48, 72, 34, 14, [30, 14, 68, 50],
    o => rep2AmanitaSK(o, id === 'amanita2' ? 'amanita2' : 'amanita1'), REP2_ANIM_AMANITA_SK, REP2_ANIM_T_AMANITA_SK,
    ['ataca', 'rebota', 'barrido', 'salto', 'bloqueo', 'cabezazo', 'recibe', 'pincha', 'combinado'], { andar: 1.5, correr: 2.67, molinete: 1, huye: 2.67 }, ['arma']);
/* el cocinero */
rep2FichaSK('cocinero', 'El cocinero', 'Rebozuelo cocinero: delantal, gorro y un cucharón que siempre vuelve', { base: 280, paso: 1.03, onda: 'triangle' }, REP2_PAL_COCINERO_SK, 40, 62, 34, 12, [26, 20, 58, 50], rep2CocineroSK, {
  reposo: [{}, { dy: 1 }, { dy: 1 }, { expr0: 'parpadeo' }],
  andar: repN8(8, i => ({ fase: i / 8, dy: rep2OchoSK[i] })),
  correr: repN8(6, i => ({ pose: 'corre', fase: i / 6, dy: rep2CorreSK[i], expr0: 'siniestro' })),
  remueve: repN8(6, i => ({ pose: 'remueve', giro: i / 6 })),
  lanza: [{ pose: 'lanza', k: 0 }, { pose: 'lanza', k: .25 }, { pose: 'lanza', k: .4, expr0: 'siniestro' }, { pose: 'lanza', k: .7, boca: 1 }, { pose: 'lanza', k: 1 }],
  recoge: [{ pose: 'recoge', k: 0 }, { pose: 'recoge', k: .35 }, { pose: 'recoge', k: .7 }, { pose: 'recoge', k: 1, expr0: 'contento' }] },
  { reposo: .4, andar: .1, correr: .07, remueve: .12, lanza: .07, recoge: .08 }, ['lanza', 'recoge'], { andar: 1.2, correr: 2.27 }, ['cucharon']);
/* el Hongo */
rep2FichaSK('hongo', 'El Hongo', 'Yesquero enorme y viejo: gruñón, teje bufandas para los que se escapan', { base: 120, paso: 1.01, onda: 'sawtooth' }, REP2_PAL_HONGO_SK, 56, 76, 44, 40, [46, 30, 92, 72], rep2HongoSK, {
  reposo: [{ aguja: 0 }, { aguja: 0, dy: 1 }, { aguja: 0, dy: 1 }, { aguja: 0, expr0: 'parpadeo' }],
  teje: repN8(4, i => ({ pose: 'teje', aguja: i })),
  aparta: [{ pose: 'aparta', k: 0 }, { pose: 'aparta', k: .5 }, { pose: 'aparta', k: 1 }, { pose: 'aparta', k: 1, expr0: 'neutro' }],
  desvia: [{ pose: 'desvia', k: 0 }, { pose: 'desvia', k: .6 }, { pose: 'desvia', k: 1 }, { pose: 'desvia', k: .8, expr0: 'neutro' }],
  barre: [{ pose: 'barre', k: 0 }, { pose: 'barre', k: .5 }, { pose: 'barre', k: 1 }, { pose: 'barre', k: 1, expr0: 'cansado' }],
  mira: [{ pose: 'mira', expr0: 'neutro' }, { pose: 'mira', expr0: 'neutro', dy: 1 }],
  da: [{ pose: 'da', k: 0 }, { pose: 'da', k: .4 }, { pose: 'da', k: .8 }, { pose: 'da', k: 1, expr0: 'tierno' }] },
  { reposo: .6, teje: .14, aparta: .07, desvia: .07, barre: .08, mira: .8, da: .18 }, ['aparta', 'desvia', 'barre', 'da'], {}, ['bufanda', 'mece']);

/* =====================================================================
   BRUSCA · come (se come un contrato entero: lo sujeta con la boca, mastica, el papel se arruga, entra y se lo traga)
   Se envuelve ELENCO.brusca.frame (sin tocar 10_reparto.js): o.contrato 0…1 (0 = la hoja entera, 1 = ya dentro), o.traga.
   ===================================================================== */
REP_ANIM_SK.brusca.come = [{ masca: 0, contrato: 0 }, { masca: 1, contrato: .08 }, { masca: 2, contrato: .2 }, { masca: 3, contrato: .34 }, { masca: 0, contrato: .48 }, { masca: 1, contrato: .62 },
  { masca: 2, contrato: .76 }, { masca: 3, contrato: .88 }, { masca: 0, contrato: .97 }, { masca: 1, traga: 1 }, { masca: 2, traga: 2 }, { masca: 0, expr: 'parpadeo' }, { mira: 1, masca: 1 }];
REP_ANIM_T_SK.brusca.come = .15; (REP_UNA_SK.brusca = REP_UNA_SK.brusca || []).push('come'); REP_EXTRA_SK.brusca.push('contrato', 'traga');
if (typeof ELENCO !== 'undefined' && ELENCO.brusca) {
  Object.assign(ELENCO.brusca.pal, { 1: [252, 248, 232], 2: [230, 218, 188], 3: [184, 168, 132], 4: [70, 58, 66] });
  const F0 = ELENCO.brusca.frame;
  ELENCO.brusca.frame = function (o = {}) {
    const g = F0.call(this, o), L = o.anim && REP_ANIM_SK.brusca[o.anim], fr = L ? L[(((o.i || 0) % L.length) + L.length) % L.length] : {}, q = { ...fr, ...o };
    if (q.contrato === undefined && !q.traga) return g;
    const m = [0, 1, 0, -1][(q.masca || 0) % 4], frente = q.mira === 1, h = repRejSK(g[0].length, g.length, g.ox ?? 30, g.oy ?? 55);
    if (q.contrato !== undefined && q.contrato < 1) { const k = repClampSK(q.contrato), s = 1 - k, mx = (frente ? 16 : 21) + m, my = frente ? -24 : -26;
      /* la hoja: cuelga de la boca y se acorta y arruga hacia ella */
      const w = 9 * s + 2, hh = 12 * s + 2, ar = k, P = [[mx - 1, my - 1], [mx + w, my - 2 - ar * 2], [mx + w + 1 - ar * 2, my + hh - 2], [mx + 1 + ar, my + hh]];
      repPolSK(h, P, '11223', { cur: .3, l: .2 });
      for (let j = 1; j < 5 && j * 2.4 < hh - 1; j++) repLineaSK(h, mx + 1, my + j * 2.4, mx + w - 2, my + j * 2.4 - .4, k > .3 && j % 2 ? '3' : '4', '123');
      if (s > .45) repElSK(h, mx + w - 2, my + hh - 3, 1.4, 1.2, 'RRRRk');
      /* las arrugas: pliegues en zigzag que crecen */
      if (k > .15) for (let i = 0; i < 1 + k * 5; i++) { const x = mx + 1 + hsh(i, 5) * (w - 1), y = my + hsh(i, 6) * (hh - 1); repLineaSK(h, x, y, x + 1.6, y + 1.4, '3', '12'); repSobreSK(h, x + 1, y, '1', '23'); } }
    if (q.traga) { const y = q.traga === 1 ? -31 : -27, x = q.traga === 1 ? 12 : 9; repElSK(h, x, y, 2.4, 2, 'PABCD', { l: .3 }); }
    repEstampaSK(g, repContornoSK(h)); return g; };
}

/* =====================================================================
   LA UTILERÍA (fichas de ELENCO + sus funciones en el mundo)
   ===================================================================== */
const REP2_PAL_UTIL_SK = { K: REP_K_SK,
  Y: [252, 244, 218], y: [232, 216, 180], X: [196, 172, 130], x: [150, 124, 90], k: [34, 24, 30], v: [104, 62, 170],
  R: [200, 44, 50], r: [134, 26, 34], S: [244, 120, 110], C: [150, 40, 54], c: [104, 26, 40],
  A: [214, 72, 64], a: [164, 44, 44], b: [118, 30, 34], V: [128, 158, 90], w: [92, 120, 62], W: [64, 86, 44], M: [246, 240, 226], m: [210, 200, 182],
  O: [246, 196, 110], o: [206, 144, 66], P: [172, 104, 44], p: [118, 66, 30], N: [252, 188, 120], n: [214, 110, 46], Q: [244, 238, 226], q: [206, 196, 180], U: [214, 60, 50], u: [150, 32, 34], Z: [255, 255, 250],
  T: [150, 108, 68], t: [106, 74, 46], s: [226, 230, 240], j: [150, 156, 170], J: [96, 100, 116],
  G: [250, 250, 246], g: [208, 212, 222], B: [70, 104, 186], e: [150, 160, 182], H: [214, 170, 110], h: [170, 120, 66], i: [124, 82, 44] };
/* un papel (hoja, rollo, pila) en una rejilla 44×44 con el pie en el centro de abajo; giro en pasos de 1/16 de vuelta */
function rep2PapelSK(o = {}) {
  const C = repCuadroSK(44, 44, 22, 36), tipo = o.tipo || 'hoja', a = (o.giro || 0), ca = Math.cos(a), sa = Math.sin(a), ar = o.arruga || 0, PAP = 'YYyXx';
  const R = (x, y) => [x * ca - (y + 8) * sa, x * sa + (y + 8) * ca - 8];
  const hoja = (w, h, lineas, firmas, sello, lazo) => C.capa(g => { const s = 1 - ar * .7, W = w * s, Hh = h * s, j = q => (ar > 0 ? (hsh(q, 3) - .5) * ar * 3 : 0);
    const Q = [[-W / 2 + j(1), -Hh + j(2)], [W / 2 + j(3), -Hh + j(4)], [W / 2 + j(5), j(6)], [-W / 2 + j(7), j(8)]].map(p => R(...p)); repPolSK(g, Q, PAP, { cur: .3, l: .25 });
    for (let i = 0; i < lineas && ar < .8; i++) { const y = -Hh + 2 + i * 2; if (y > -2) break; repLineaSK(g, ...R(-W / 2 + 1.5, y), ...R(W / 2 - 1.5 - (i === lineas - 1 ? 3 : 0), y), 'x', 'YyX'); }
    for (let i = 0; i < firmas && ar < .5; i++) { const p = R(-W / 2 + 2 + (i % 2) * (W / 2), -3.5 + Math.floor(i / 2) * -2.5); repFilasSK(g, Math.round(p[0]), Math.round(p[1]), ['k.kk', '.k..']); }
    if (sello) { const p = R(W / 2 - 2.5, -2.5); repElSK(g, p[0], p[1], sello * 1.4, sello * 1.2, 'SRRrr', { l: .2 }); repPonSK(g, p[0], p[1], 'r'); }
    if (lazo) { const p = R(0, -2); repTuboSK(g, [R(-W / 2, -2), R(W / 2, -2)], .6, 'CCCcc'); repFilasSK(g, Math.round(p[0]) - 2, Math.round(p[1]) - 1, ['CC.CC', '.CcC.', 'C...C']); }
    for (let i = 0; i < ar * 7; i++) { const p = R(-W / 2 + hsh(i, 9) * W, -Hh + hsh(i, 8) * Hh); repLineaSK(g, p[0], p[1], p[0] + 1.6, p[1] + 1.2, 'X', 'Yy'); } });
  if (tipo === 'pila') { const n = Math.max(1, Math.min(8, o.n ?? 5)); C.capa(g => { for (let i = 0; i < n; i++) { const y = -1 - i * 1.2, dx = (hsh(i, 2) - .5) * 1.6;
      repPolSK(g, [R(-8 + dx, y), R(6 + dx, y), R(9 + dx, y - 3), R(-5 + dx, y - 3)], i === n - 1 ? 'YYyXx' : 'yyXXx', { cur: .3 }); }
    const t = -1 - (n - 1) * 1.2 - 1.5; repLineaSK(g, ...R(-1, -1), ...R(-1, t), 'C'); repLineaSK(g, ...R(-7, t + .5), ...R(8, t - 1), 'C', 'YyX'); repFilasSK(g, ...R(-2, t - 1).map(Math.round), ['C.C', '.c.']); }); }
  else if (tipo === 'rollo') C.capa(g => { repTuboSK(g, [R(-8, -2), R(8, -3)], 2.2, PAP, { l: .2 }); repElSK(g, ...R(-8, -2), 1.4, 2.2, 'yyXXx'); repPonSK(g, ...R(-8, -2), 'x'); repTuboSK(g, [R(-1, -4.6), R(-1, .4)], .6, 'CCCcc'); repElSK(g, ...R(1, -2), 1.6, 1.5, 'SRRrr'); });
  else if (tipo === 'suelo') hoja(12, 5, 2, 0, 0, 0);
  else if (tipo === 'firmado') hoja(12, 16, 5, 4, 1.4, 0);
  else if (tipo === 'original') hoja(13, 17, 6, 1, 2, 1);
  else if (tipo === 'nuevo') hoja(12, 16, 6, 2, 1.2, 0);
  else hoja(11, 15, 6, 0, 0, 0);
  return C.out;
}
/* la bufanda: rayas rojo y verde musgo, con flecos. En SKI ('puesta') la rejilla es la de SKI (sus coordenadas de dibujo) */
function rep2BufandaSK(o = {}) {
  const modo = o.modo || 'doblada', ray = (j, i) => (Math.floor(j / 2) % 2 ? ((i + j) % 4 ? 'V' : 'w') : ((i + j) % 4 ? 'A' : 'a'));
  if (modo === 'puesta') { const g = repRejSK(SKI_W, SKI_H, SKI_OX, SKI_OY), X = o.dx || 0, Y = o.dy || 0, v = o.vuelo || 0, ph = o.ondea || 0;
    /* el rollo al cuello sobre la esclavina, y las dos puntas: una cae por delante y otra vuela hacia atrás */
    for (let x = 13; x <= 31; x++) for (let y = 19; y <= 22; y++) { const r = Math.abs(x - 22) / 9; if (y === 19 && r > .85) continue; repPonSK(g, x + X, y + Y, x === 13 ? 'M' : ray(y + Math.floor(x / 3), x)); }
    for (let j = 0; j < 12; j++) for (let i = 0; i < 3; i++) repPonSK(g, 17 + i + X + Math.round(Math.sin(ph * REP2_TAU_SK + j * .5) * .6 * (j / 12)), 23 + j + Y, j === 11 ? 'M' : ray(j, i));
    const L = 8 + Math.round(v * 4); for (let j = 0; j < L; j++) for (let i = 0; i < 3; i++) { const u = j / L, x = 14 - j * (.4 + v * .9) + i * .3 * 0, y = 21 + j * (1 - v * .75) + Math.round(Math.sin(ph * REP2_TAU_SK + j * .7) * (1 + v) * u) + i;
      repPonSK(g, Math.round(x) + X, Math.round(y) + Y, j === L - 1 ? 'M' : ray(j, i)); }
    return repContornoSK(g); }
  const C = repCuadroSK(40, 40, 20, 34);
  if (modo === 'colgada') C.capa(g => { for (let j = 0; j < 22; j++) for (let i = -3; i <= 3; i++) repPonSK(g, i + Math.round(Math.sin(j * .3) * .6), -24 + j, j > 20 ? 'M' : ray(j, i)); for (const i of [-3, -1, 1, 3]) repPonSK(g, i, -1, 'm'); repLineaSK(g, -4, -25, 4, -25, 'T'); });
  else C.capa(g => { for (let j = 0; j < 3; j++) for (let x = -7; x <= 7; x++) for (let y = 0; y < 3; y++) repPonSK(g, x + j * .5, -2 - j * 3 - y, ray(j * 3 + y, x + 8));
    for (const x of [-7, -5, -3]) { repPonSK(g, x - 1, -2, 'M'); repPonSK(g, x - 1, -1, 'm'); } });
  return C.out;
}
/* la guirnalda de hongos: un cordón con setitas (níscalo, champiñón, amanita) */
function rep2GuirnaldaSK(o = {}) {
  const modo = o.modo || 'puesta', setas = (g, P) => { rep2PorSK(P, (x, y) => repPonSK(g, x, y, 'h'), .4); P.slice(1, -1).forEach((p, i) => { const c = ['NnHh', 'QqHh', 'UuZZ'][i % 3];
    repFilasSK(g, Math.round(p[0]) - 1, Math.round(p[1]) - 1, [c[0] + c[0] + c[1], '.' + c[2] + '.']); if (i % 3 === 2) repPonSK(g, Math.round(p[0]), Math.round(p[1]) - 1, 'Z'); }); };
  if (modo === 'puesta') { const g = repRejSK(SKI_W, SKI_H, SKI_OX, SKI_OY), X = o.dx || 0, Y = o.dy || 0, P = []; for (let i = 0; i <= 8; i++) { const u = i / 8; P.push([15 + u * 15 + X, 21 + Math.sin(u * Math.PI) * 10 + Y]); } setas(g, P); return repContornoSK(g); }
  const C = repCuadroSK(44, 30, 22, 26); C.capa(g => { const P = []; for (let i = 0; i <= 8; i++) { const u = i / 8; P.push([-14 + u * 28, -10 + Math.sin(u * Math.PI) * 6]); } setas(g, P); }); return C.out;
}
/* el servicio de té: tetera, tazas con su plato, el plato de galletas (o.galletas: las que quedan) */
function rep2TeSK(o = {}) {
  const C = repCuadroSK(64, 30, 30, 26), POR = 'GGgee', n = o.tazas ?? 2, ga = o.galletas ?? 4;
  if (o.tetera !== false) C.capa(g => { repTuboSK(g, [[-23, -5], [-26, -3], [-23, -1]], .7, POR); repTuboSK(g, [[-13, -4], [-10, -7], [-9, -9]], [1, .8, .6], POR); repElSK(g, -18, -4, 5, 4, POR, { l: .3 }); repElSK(g, -18, -8, 2.6, 1, POR); repPonSK(g, -18, -9, 'B');
    for (const [x, y] of [[-20, -4], [-17, -3], [-15, -5]]) repSobreSK(g, x, y, 'B', 'Gg'); });
  for (let i = 0; i < n; i++) C.capa(g => { const x = -4 + i * 9; repElSK(g, x, -1, 4.5, 1.3, POR); repPolSK(g, [[x - 3, -5], [x + 3, -5], [x + 2, -1.5], [x - 2, -1.5]], POR, { cur: .6, l: .25 }); repElSK(g, x, -5, 3, .9, 'HHhhi', { rim: false }); repTuboSK(g, [[x + 3, -4.5], [x + 4.8, -3.5], [x + 3, -2.5]], .5, POR); repSobreSK(g, x - 1, -3, 'B', 'Gg'); });
  C.capa(g => { repElSK(g, 18, -1, 6.5, 1.6, POR); for (let i = 0; i < ga; i++) { const x = 15 + (i % 3) * 3, y = -2.5 - Math.floor(i / 3) * 1.6; repElSK(g, x, y, 1.6, 1.1, 'OOoPp', { l: .2 }); repPonSK(g, x, y, 'p'); } });
  return C.out;
}
/* el cucharón suelto (para el vuelo): de cobre, con el mango de acero; giro en dieciseisavos */
function rep2CucharonSK(o = {}) { const C = repCuadroSK(28, 28, 14, 14), a = o.giro || 0, ca = Math.cos(a), sa = Math.sin(a), R = p => [p[0] * ca - p[1] * sa, p[0] * sa + p[1] * ca];
  C.capa(g => { repTuboSK(g, [R([-8, 0]), R([4, 0])], .8, 'ssjjJ'); repElSK(g, ...R([6, .5]), 3, 2.4, 'OOoPp', { rot: a, l: .2 }); repPonSK(g, ...R([5, -.5]), 'O'); repTuboSK(g, [R([-8, 0]), R([-9.5, -1.5])], .7, 'ssjjJ'); }); return C.out; }
/* la espada de SKI en vuelo, con el eje en su centro (giro en dieciseisavos) */
function rep2EspadaVuelaSK(o = {}) { const g = skiBlank(), a = o.giro || 0, u = [Math.sin(a), -Math.cos(a)], c = [22, 30];
  skiEspada(g, [Math.round(c[0] - u[0] * 13), Math.round(c[1] - u[1] * 13)], [Math.round(c[0] + u[0] * 15), Math.round(c[1] + u[1] * 15)]); return skiOutline(g); }
if (typeof ELENCO !== 'undefined') {
  const util = (id, nombre, foot, suelo, sombraW, fn, pal = REP2_PAL_UTIL_SK) => { ELENCO[id] = { nombre, rol: 'utilería', pal, cell: REP_CELL_SK, foot, suelo, sombraW, frame(o = {}) { return fn(o); } }; };
  util('contratoSK', 'Contrato', 22, 36, 8, rep2PapelSK); util('bufandaSK', 'La bufanda', 20, 34, 8, rep2BufandaSK); util('guirnaldaSK', 'La guirnalda', 22, 26, 0, rep2GuirnaldaSK);
  util('teSK', 'El té', 30, 26, 0, rep2TeSK); util('cucharonSK', 'El cucharón', 14, 14, 4, rep2CucharonSK);
  ELENCO.bufandaSkiSK = { nombre: 'La bufanda (puesta)', rol: 'utilería', pal: REP2_PAL_UTIL_SK, cell: SKI.cell, foot: SKI_OX + 22, suelo: SKI_OY + 60, frame(o = {}) { return rep2BufandaSK({ ...o, modo: 'puesta' }); } };
  ELENCO.guirnaldaSkiSK = { nombre: 'La guirnalda (puesta)', rol: 'utilería', pal: REP2_PAL_UTIL_SK, cell: SKI.cell, foot: SKI_OX + 22, suelo: SKI_OY + 60, frame(o = {}) { return rep2GuirnaldaSK({ ...o, modo: 'puesta' }); } };
  ELENCO.espadaVuelaSK = { nombre: 'La espada de SKI (en vuelo)', rol: 'utilería', pal: SKI.pal, cell: SKI.cell, foot: SKI_OX + 22, suelo: SKI_OY + 30, frame(o = {}) { return rep2EspadaVuelaSK(o); } };
}
const rep2Giro16SK = a => Math.round((((a % REP2_TAU_SK) + REP2_TAU_SK) % REP2_TAU_SK) / (REP2_TAU_SK / 16)) % 16 * (REP2_TAU_SK / 16);
const rep2Q8SK = v => Math.round(repClampSK(v) * 8) / 8;
function contratoSK(put_, t, x, y, z, o = {}) { const f = { tipo: o.tipo || 'hoja' }; if (o.n !== undefined) f.n = Math.round(o.n); if (o.arruga) f.arruga = rep2Q8SK(o.arruga); if (o.giro) f.giro = rep2Giro16SK(o.giro);
  return repPintaSK(put_, 'contratoSK', f, x, z, { ...o, y, pos: false, sombra: o.sombra ?? y < 30 }, 12); }
/* lo que va puesto en SKI sigue su cuadro: su dy, su dx y el vuelo de la capa */
function rep2DeSkiSK(t, o) { const v = o.vista || 'tres4', A = SKI.ANIM[v] || SKI.ANIM.tres4, an = A[o.anim] ? o.anim : 'reposo', L = A[an], T = SKI.ANIM_T[v][an] * (o.lento || 1);
  const una = o.loop === false || o.una === true || (o.loop !== true && o.una !== false && REP_UNA_SKI_SK.includes(an)); let i = o.i ?? Math.floor(Math.max(0, t - (o.t0 || 0)) / T); i = una ? Math.min(Math.max(0, i), L.length - 1) : ((i % L.length) + L.length) % L.length;
  const F = L[i] || {}; return { dx: F.dx || 0, dy: F.dy || 0, vuelo: Math.max(0, F.vuelo || 0), tumbado: !!F.tumbado }; }
function bufandaSK(put_, t, x, y, z, o = {}) { const modo = o.modo || 'doblada';
  if (modo === 'puesta') { const s = rep2DeSkiSK(t, o); if (s.tumbado) return null; const f = { dx: s.dx, dy: s.dy, vuelo: Math.round(s.vuelo * 4) / 4, ondea: Math.floor(t * 6) % 4 / 4 };
    return repPintaSK(put_, 'bufandaSkiSK', f, x, z, { ...o, y, zs: o.zs ?? z - .45, pos: false, sombra: false }, 40); }
  return repPintaSK(put_, 'bufandaSK', { modo }, x, z, { ...o, y, pos: false, sombra: o.sombra ?? (modo !== 'colgada' && y < 30) }, 12); }
function guirnaldaSK(put_, t, x, y, z, o = {}) { const modo = o.modo || 'puesta';
  if (modo === 'puesta') { const s = rep2DeSkiSK(t, o); if (s.tumbado) return null; return repPintaSK(put_, 'guirnaldaSkiSK', { dx: s.dx, dy: s.dy }, x, z, { ...o, y, zs: o.zs ?? z - .5, pos: false, sombra: false }, 40); }
  return repPintaSK(put_, 'guirnaldaSK', { modo }, x, z, { ...o, y, pos: false, sombra: false }, 10); }
function tazasTeSK(put_, t, x, y, z, o = {}) {
  const R = repPintaSK(put_, 'teSK', { tazas: o.tazas ?? 2, galletas: Math.round(o.galletas ?? 4), tetera: o.tetera !== false }, x, z, { ...o, y, pos: false, sombra: false }, 6);
  if (o.vapor !== false && z - CAM.z > 15) put_((o.zs ?? z - .3) - .05, () => { const k = o.k ?? 1, cell = pxCell('teSK', z, k), n = o.tazas ?? 2;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < n; i++) { const [fx, fy] = pxFoot(x + (o.dir === -1 ? -1 : 1) * (-4 + i * 9) * REP_CELL_SK * k, y + 6 * REP_CELL_SK * k, z);
      for (let j = 0; j < 4; j++) { const u = ((t * .55 + j / 4 + i * .37) % 1), xx = Math.round(fx / cell + Math.sin(u * 7 + i) * 1.2) * cell, yy = Math.round((fy - u * 9 * cell) / cell) * cell;
        ctx.fillStyle = `rgba(250,246,236,${.42 * Math.sin(u * Math.PI)})`; ctx.fillRect(xx, yy, cell, cell); } }
    ctx.restore(); T0(); });
  return R; }
function cucharonSK(put_, t, x, y, z, o = {}) { return repPintaSK(put_, 'cucharonSK', { giro: rep2Giro16SK(o.giro ?? t * 14) }, x, z, { ...o, y, pos: false, sombra: o.sombra ?? y < 60 }, 4); }
/* lanzaVuelaSK(put_, t, x, y, z, o) · la lanza de una amanita (o.parte 'entera' | 'punta' | 'asta') girando en el aire (o.giro) */
function lanzaVuelaSK(put_, t, x, y, z, o = {}) { return repPintaSK(put_, 'lanzaVuelaSK', { parte: o.parte || 'entera', giro: rep2Giro16SK(o.giro ?? t * 10) }, x, z, { ...o, y, pos: false, sombra: o.sombra ?? y < 60 }, 10); }
function espadaVuelaSK(put_, t, x, y, z, o = {}) { return repPintaSK(put_, 'espadaVuelaSK', { giro: rep2Giro16SK(o.giro ?? t * 12) }, x, z, { ...o, y, pos: false, sombra: o.sombra ?? y < 60 }, 10); }
/* el vuelo de bumerán del cucharón: de A a B por arriba y de vuelta por abajo (y un poco en profundidad) */
function cucharonVueloSK(put_, t, t0, A, B, o = {}) {
  const dur = o.dur ?? 1.4, u = (t - t0) / dur, golpe = t0 + dur / 2;
  if (u < 0) return { pos: A, fase: 'antes', golpe }; if (u > 1) return { pos: A, fase: 'fin', golpe };
  const a = u * REP2_TAU_SK, M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, ((A[2] ?? 0) + (B[2] ?? 0)) / 2], E1 = [(B[0] - A[0]) / 2, (B[1] - A[1]) / 2, ((B[2] ?? 0) - (A[2] ?? 0)) / 2];
  const alto = o.alto ?? Math.max(40, Math.abs(B[0] - A[0]) * .3), hondo = o.hondo ?? 50, c = -Math.cos(a), s = Math.sin(a);
  const pos = [M[0] + E1[0] * c, Math.max(20, M[1] + E1[1] * c + alto * s), M[2] + E1[2] * c - hondo * s];
  cucharonSK(put_, t, pos[0], pos[1], pos[2], { ...o, giro: (o.giro0 || 0) + (t - t0) * (o.vueltas ?? 16) });
  /* las estelas del giro */
  if (pos[2] - CAM.z > 15) put_(pos[2] - .1, () => { const [fx, fy] = pxFoot(pos[0], pos[1], pos[2]), cell = pxCell('cucharonSK', pos[2], o.k ?? 1); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(255,240,210,.45)';
    for (let i = 1; i <= 5; i++) { const an = (t - t0) * (o.vueltas ?? 16) - i * .35; ctx.fillRect(Math.round((fx + Math.cos(an) * 9 * cell) / cell) * cell, Math.round((fy - 4 * cell + Math.sin(an) * 9 * cell) / cell) * cell, cell, cell); } ctx.restore(); T0(); });
  return { pos, fase: u < .5 ? 'ida' : 'vuelta', golpe }; }

/* =====================================================================
   LO QUE SE PINTA EN PÍXELES DIRECTOS (sin rejilla): la cinta métrica y las redes de micelio, a celdas del tamaño de las de SKI
   ===================================================================== */
function rep2LapizSK(cell) { const P = (x, y, col, a = 1) => { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(Math.round(x / cell) * cell, Math.round(y / cell) * cell, cell, cell); };
  return { P, L(x0, y0, x1, y1, col, a = 1, salto = 1) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / cell)); for (let i = 0; i <= n; i += salto) P(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, col, a); } }; }
function cintaMedirSK(put_, t, A, B, o = {}) {
  const z = Math.min(A[2], B[2]); if (z - CAM.z < 15) return;
  put_(o.zs ?? z - .6, () => { const cell = pxCell('ski', z, o.k ?? 1), a = pxFoot(A[0], A[1], A[2]), b = pxFoot(B[0], B[1], B[2]), comba = (o.comba ?? 6) * PS(z) * U;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const D = rep2LapizSK(cell), n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / cell));
    for (let i = 0; i <= n; i++) { const u = i / n, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * comba; D.P(x, y, i % 3 === 0 ? 'rgb(40,34,30)' : 'rgb(252,214,60)'); D.P(x, y + cell, 'rgb(196,150,34)'); }
    D.P(a[0], a[1] - cell, 'rgb(196,150,34)'); D.P(a[0] - cell, a[1] - cell, 'rgb(252,214,60)'); D.P(a[0] - cell, a[1], 'rgb(196,150,34)'); D.P(a[0], a[1], 'rgb(40,34,30)');
    ctx.restore(); T0(); }); }
/* la red de micelio: radios y anillos de hilo blanco que brilla un poco, con nudos */
function redMicelioSK(put_, t, x, y, z, o = {}) {
  const modo = o.modo || 'enreda', t0 = o.t0 ?? 0, dur = o.dur ?? (modo === 'vuela' ? .7 : 1.2), u = repClampSK((t - t0) / dur);
  let c = [x, y, z], R = o.r ?? 34;
  if (modo === 'vuela') { const D = o.desde || [x - 200, y + 60, z]; if (t < t0) return; c = [D[0] + (x - D[0]) * u, D[1] + (y - D[1]) * u + Math.sin(u * Math.PI) * 50, D[2] + (z - D[2]) * u]; R = (o.r ?? 34) * (.25 + .75 * u); }
  if (modo === 'cortada' && t > t0 + dur) return;
  if (c[2] - CAM.z < 15) return;
  put_(o.zs ?? c[2] - .7, () => { const cell = pxCell('ski', c[2], o.k ?? 1), s = PS(c[2]) * U, [cx, cy] = pxFoot(c[0], c[1], c[2]), D = rep2LapizSK(cell), hilo = 'rgb(242,240,226)', luz = 'rgb(198,236,226)', nudo = 'rgb(255,255,250)';
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (modo === 'enreda') { const w = (o.w ?? 60) * s / 2, h = (o.h ?? 120) * s / 2, cy2 = cy - h;
      for (let i = 0; i < 7; i++) { const a0 = -h + (i + .5) * 2 * h / 7, ond = Math.sin(t * 3 + i) * cell * .6; D.L(cx - w, cy2 + a0 - h * .3 + ond, cx + w, cy2 + a0 + h * .3 - ond, i % 2 ? hilo : luz, .9, 1); }
      for (let i = 0; i < 5; i++) { const a0 = -w + (i + .5) * 2 * w / 5; D.L(cx + a0 - w * .2, cy2 - h, cx + a0 + w * .2, cy2 + h, hilo, .8, 1); }
      for (let i = 0; i < 9; i++) D.P(cx + (hsh(i, 1) - .5) * 2 * w, cy2 + (hsh(i, 2) - .5) * 2 * h, nudo); }
    else { const n = 8, caer = modo === 'cortada' ? u : 0;
      for (let i = 0; i < n; i++) { const a = i / n * REP2_TAU_SK + (modo === 'vuela' ? u * 2 : 0), ex = Math.cos(a) * R * s * 1.15, ey = Math.sin(a) * R * s * .8, g = caer * caer * 60 * s * (.6 + hsh(i, 4)), sx = caer * (hsh(i, 5) - .5) * 40 * s;
        D.L(cx + sx * .3, cy + g * .3, cx + ex + sx, cy + ey + g, i % 2 ? hilo : luz, 1 - caer * .8, caer > .1 ? 2 : 1); }
      for (const k of [.4, .75, 1]) for (let i = 0; i < n; i++) { const a = i / n * REP2_TAU_SK + (modo === 'vuela' ? u * 2 : 0), b = (i + 1) / n * REP2_TAU_SK + (modo === 'vuela' ? u * 2 : 0), g = caer * caer * 60 * s * (.6 + hsh(i + k, 4)), sx = caer * (hsh(i, 5) - .5) * 40 * s;
        if (caer > 0 && hsh(i, k * 10) < caer) continue; D.L(cx + Math.cos(a) * R * s * 1.15 * k + sx, cy + Math.sin(a) * R * s * .8 * k + g, cx + Math.cos(b) * R * s * 1.15 * k + sx, cy + Math.sin(b) * R * s * .8 * k + g, hilo, (1 - caer) * .95); }
      D.P(cx, cy, nudo); }
    ctx.restore(); T0(); }); }

/* =====================================================================
   EN EL MUNDO: seresSK (monstruoSK con extras) y llevaPliegoSK
   ===================================================================== */
/* el cuadro que pintará monstruoSK (mismas cuentas), para leer sus puntos de enganche */
function rep2CuadroSK(id, t, o) { const A = REP_ANIM_SK[id]; if (!A) return null; const anim = A[o.anim] ? o.anim : 'reposo', L = A[anim], T = (REP_ANIM_T_SK[id][anim] || .3) * (o.lento || 1);
  const una = o.loop === false || o.una === true || (o.loop !== true && o.una !== false && (REP_UNA_SK[id] || []).includes(anim)); let i = o.i ?? Math.floor(Math.max(0, t - (o.t0 || 0)) / T); i = una ? Math.min(Math.max(0, i), L.length - 1) : ((i % L.length) + L.length) % L.length;
  const f = { anim, i }; if (o.expr) f.expr = o.expr; if (o.vuelve) f.vuelve = 1; if (o.mira && id !== 'brusca') f.mira = o.mira; if ((o.habla ?? repHablaSK(id, t)) && Math.floor(t * 9) % 2 === 0) f.boca = 1;
  for (const key of REP_EXTRA_SK[id] || []) if (o[key] !== undefined) f[key] = key === 'papel' ? Math.round(repClampSK(o[key]) * 6) / 6 : o[key]; return f; }
function rep2MundoSK(id, x, y, z, o, p) { if (!p) return null; const k = o.k ?? 1, cm = REP_CELL_SK * k, dir = o.dir === -1 ? -1 : 1; return [x + dir * p[0] * cm, y - p[1] * cm, z - .5]; }
function seresSK(put_, t, id, x, z, o = {}) {
  const q = { ...o }, aldea = REP2_ALDEA_SK.includes(id);
  for (const key of ['escrito', 'lengua', 'firma', 'sello', 'cinta', 'contrato']) if (typeof q[key] === 'number') q[key] = Math.round(repClampSK(q[key]) * 12) / 12;
  if (typeof q.tapa === 'number') q.tapa = Math.round(q.tapa / 4) * 4; if (typeof q.bufanda === 'number') q.bufanda = Math.max(0, Math.min(16, Math.round(q.bufanda)));
  if (aldea) { if (q.habla === undefined) q.habla = repHablaSK(id, t) || repHablaSK('aldea', t); if (q.antorcha && q.brilla === undefined) q.brilla = Math.floor(t * 5 + Math.abs(x) * .013) % 3; }
  if (/^amanita\d$/.test(id) && q.habla === undefined) q.habla = repHablaSK(id, t) || repHablaSK('amanita', t);
  const R = monstruoSK(put_, t, id, x, z, q); if (!R) return null;
  if (typeof POS !== 'undefined') { if (aldea && POS[id] !== undefined && POS.aldea === undefined) POS.aldea = POS[id]; if (/^amanita\d$/.test(id) && POS[id] !== undefined && POS.amanita === undefined) POS.amanita = POS[id]; }
  const f = rep2CuadroSK(id, t, q), g = f && ELENCO[id] ? elencoCanvas(id, f).grid : null, y = q.y ?? 0;
  if (g) { if (g.punta) R.lengua = rep2MundoSK(id, x, y, z, q, g.punta); if (g.aro) R.cadena = rep2MundoSK(id, x, y, z, q, g.aro);
    if (g.mano) R.mano = rep2MundoSK(id, x, y, z, q, g.mano); if (g.cinta) R.cinta = rep2MundoSK(id, x, y, z, q, g.cinta); if (g.antorcha) R.antorcha = rep2MundoSK(id, x, y, z, q, g.antorcha); }
  /* el halo de la antorcha de luciérnagas (luz sumada, función de t) */
  if (R.antorcha && z - CAM.z > 15 && q.halo !== false) { const A = R.antorcha; put_((q.zs ?? z - .3) - .05, () => { const [fx, fy] = pxFoot(A[0], A[1], A[2]), r = 52 * (q.k ?? 1) * PS(z) * U, a = (.5 + .1 * Math.sin(t * 7 + x)) * (q.halo ?? 1);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(fx, fy, 0, fx, fy, r); gr.addColorStop(0, `rgba(200,255,120,${a})`); gr.addColorStop(.35, `rgba(150,220,90,${a * .4})`); gr.addColorStop(1, 'rgba(80,140,40,0)');
    ctx.fillStyle = gr; ctx.fillRect(fx - r, fy - r, 2 * r, 2 * r);
    /* las luciérnagas del tarro, encendidas (no las apaga la luz de la escena) */ const cell = pxCell(id, z, q.k ?? 1); ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 4; i++) { if ((Math.floor(t * 5) + i) % 3 === 0) continue; ctx.fillStyle = i % 2 ? 'rgb(236,255,150)' : 'rgb(255,255,214)';
      ctx.fillRect(Math.round(fx / cell + [-1, 1, 0, -1][i]) * cell, Math.round(fy / cell + [-1, 1, 0, -2][i]) * cell, cell, cell); }
    ctx.restore(); T0(); }); }
  return R; }
/* SKI con Pliego en brazos: los brazos de SKI lo sujetan (el cercano por debajo, con la espada hacia atrás; el lejano por encima) */
/* capítulo 5 · Pliego con la lengua hasta un punto del mundo B = [x, y, z] (la mano de SKI, su hombro, un papel…): calcula o.lenguaA con la cámara de ahora,
   para que la punta caiga en B aunque estén a distinto fondo. o.anim: 'mide' (de serie) | 'prueba' | 'contrato'; lo demás, como seresSK. Devuelve R (R.lengua: la punta). */
function pliegoLenguaSK(put_, t, x, z, B, o = {}) { const k = o.k ?? 1, dir = o.dir === -1 ? -1 : 1, q = { anim: 'mide', ...o };
  if (B && typeof pxFoot === 'function' && z - CAM.z > 15) { const cell = pxCell('pliego', z, k), P0 = pxFoot(x, o.y || 0, z), P1 = pxFoot(B[0], B[1] || 0, B[2] ?? z);
    q.lenguaA = [Math.round(dir * (P1[0] - P0[0]) / cell), Math.round((P0[1] - P1[1]) / cell)]; }
  return seresSK(put_, t, 'pliego', x, z, q); }
function llevaPliegoSK(put_, t, x, z, o = {}) {
  const v = 'tres4', anim = SKI.ANIM[v][o.anim] ? o.anim : 'correr', L = SKI.ANIM[v][anim], T = SKI.ANIM_T[v][anim] * (o.lento || 1), i = ((Math.floor(Math.max(0, t - (o.t0 || 0)) / T) % L.length) + L.length) % L.length;
  const F = L[i] || {}, X = F.dx || 0, dy = F.dy || 0, dir = o.dir === -1 ? -1 : 1, k = o.k ?? 1, cm = REP_CELL_SK * k, y = o.y ?? 0;
  const f = { vista: v, anim, i, brazoDelante: true, bC: { el: [3, 8], ha: [8, 12], tip: [X - 6, 58] }, bL: { el: [-1, 5], ha: [-3, 9] } };
  if (o.expr) f.expr = o.expr; if (o.parches) f.parches = [].concat(o.parches).join(','); if (o.sinEspada) { f.sinEspada = 1; f.bC.tip = null; }
  const S = repPintaSK(put_, 'ski', f, x, z, o, 47);
  const po = { anim: 'brazos', t0: o.t0 || 0, ...(o.pliego || {}), manos: 1, dir, k, y: y + (60 - 46 - dy - 2) * cm, zs: (o.zs ?? z - .3) - .2, sombra: false, luz: o.luz, borde: o.borde };
  const P = seresSK(put_, t, 'pliego', x + dir * (X + 3) * cm, z, po);
  return { ski: S, pliego: P }; }

/* =====================================================================
   LOS PEDIDOS DEL CAPÍTULO 1: correr para trasgos, ogro y Brann; los movimientos del Escarchero
   ===================================================================== */
REP_ANIM_TRASGO_SK.correr = repN8(6, i => ({ pose: 'corre', fase: i / 6, dy: rep2CorreSK[i], expr0: i % 3 === 0 ? 'miedo' : 'neutro' }));
for (const id of ['trasgo1', 'trasgo2', 'trasgo3']) { REP_ANIM_T_SK[id].correr = .06; REP_AVANCE_SK[id].correr = 3.33; }
REP_ANIM_SK.brann.correr = repN8(6, i => ({ fase: i / 6, capa: i / 6, vuelo: .85, dy: rep2CorreSK[i], hx: 1 })); REP_ANIM_T_SK.brann.correr = .08; REP_AVANCE_SK.brann.correr = 4.67;
REP_ANIM_SK.ogro.correr = repN8(6, i => ({ fase: i / 6, dx: Math.round(Math.sin(i / 6 * REP2_TAU_SK) * 2), dy: rep2CorreSK[i], expr0: 'sorpresa' })); REP_ANIM_T_SK.ogro.correr = .09; REP_AVANCE_SK.ogro.correr = 3.33;
{ const E = REP_ANIM_SK.escarchero;
  E.embestida = [{ rot: .1, expr0: 'enfado', bN: [[-9, -24], [-17, -20], [-22, -14]], bF: [[10, -25], [3, -19], [-2, -13]], aN: [-8, -4], aF: [6, -4] },
    { rot: .28, dx: 2, expr0: 'enfado', boca: 1, bN: [[-9, -24], [-18, -18], [-23, -11]], bF: [[10, -25], [2, -16], [-4, -10]], aN: [-12, -4], aF: [9, -6] },
    { rot: .34, dx: 5, expr0: 'enfado', boca: 1, bN: [[-9, -24], [-16, -16], [-20, -9]], bF: [[10, -25], [4, -15], [0, -8]], aN: [-6, -6], aF: [13, -4] },
    { rot: .3, dx: 7, expr0: 'enfado', boca: 1, escarcha: 1, bN: [[-9, -24], [-17, -19], [-22, -12]], bF: [[10, -25], [3, -18], [-2, -11]], aN: [-10, -4], aF: [10, -5] }];
  E.retrocede = repN8(6, i => ({ fase: 1 - i / 6, rot: -.08, dy: rep2SeisSK[i], expr0: i % 3 ? 'sorpresa' : 'neutro', brillo: i % 4 }));
  E.derrapa = [{ rot: -.15, dx: 0, expr0: 'sorpresa', aN: [4, -4], aF: [12, -4], bN: [[-9, -24], [-16, -30], [-20, -36]], bF: [[10, -25], [18, -30], [24, -34]] },
    { rot: -.25, dx: 3, expr0: 'sorpresa', boca: 1, aN: [8, -4], aF: [15, -4], escarcha: 1, bN: [[-9, -24], [-18, -28], [-24, -32]], bF: [[10, -25], [20, -28], [27, -30]] },
    { rot: -.2, dx: 5, expr0: 'sorpresa', aN: [9, -4], aF: [16, -4], escarcha: 1.6, bN: [[-9, -24], [-17, -30], [-21, -36]], bF: [[10, -25], [19, -32], [24, -38]] },
    { rot: -.06, dx: 6, expr0: 'aturdido', aN: [6, -4], aF: [14, -4], bN: [[-9, -24], [-14, -15], [-12, -7]], bF: [[10, -25], [15, -16], [14, -8]] }];
  E['puñetazo'] = [{ rot: -.12, expr0: 'enfado', bN: [[-9, -24], [-18, -24], [-22, -30]], bF: [[10, -25], [15, -17], [13, -9]] },
    { rot: .14, dx: 2, expr0: 'enfado', boca: 1, bN: [[-9, -24], [5, -25], [22, -26]], bF: [[10, -25], [15, -17], [11, -10]], arco: 1 },
    { rot: .16, dx: 3, expr0: 'enfado', boca: 1, escarcha: 1, bN: [[-9, -24], [7, -25], [24, -25]], bF: [[10, -25], [15, -17], [11, -10]] },
    { rot: .05, dx: 1, expr0: 'enfado', escarcha: 1.6, bN: [[-9, -24], [-4, -18], [4, -12]], bF: [[10, -25], [15, -17], [13, -9]] }];
  E.punetazo = E['puñetazo'];
  Object.assign(REP_ANIM_T_SK.escarchero, { embestida: .09, retrocede: .14, derrapa: .1, 'puñetazo': .08, punetazo: .08 });
  REP_AVANCE_SK.escarchero.retrocede = -2; REP_UNA_SK.escarchero.push('embestida', 'derrapa', 'puñetazo', 'punetazo'); }

/* =====================================================================
   EL CORO DE LA ALDEA (para el retrato de «LA ALDEA»): tres aldeanos juntos, cada uno con su sombrero
   ===================================================================== */
const REP2_CORO_SUB_SK = { niscalo: {}, aldeano2: { 1: 'a', 2: 'b', 3: 'c', 4: 'd', 5: 'e', 6: 'f', 7: 'i', 8: 'n' }, aldeano3: { 1: 'o', 2: 'p', 3: 'q', 4: 'v', 5: 'x', 6: 'z', 7: 'I', 8: 'O' } };
if (typeof ELENCO !== 'undefined') { const ch = REP2_SOMBRERO_SK.champi.pal, pa = REP2_SOMBRERO_SK.pardo.pal, pal = { ...REP2_PAL_SETA_SK, ...REP2_SOMBRERO_SK.niscalo.pal };
  '12345678'.split('').forEach((d, i) => { pal['abcdefin'[i]] = ch[d]; pal['opqvxzIO'[i]] = pa[d]; });
  ELENCO.aldea = { nombre: 'La aldea', rol: 'El coro de la aldea de las setas', pelicula: 'Las desventuras de SKI', voz: { base: 440, paso: 1.05, onda: 'square' }, pal,
    cell: REP_CELL_SK, foot: 50, suelo: 56, cab: 19, faceRect: [26, 22, 74, 50],
    frame(o = {}) { const out = repRejSK(100, 60, 0, 0), ex = o.expr || 'contento';
      [['aldeano2', 40, -3], ['aldeano3', 61, -2], ['niscalo', 50, 2]].forEach(([id, x0, y0]) => { const g = rep2AldeanoSK({ expr0: ex, boca: o.boca ?? 1 }, id), sub = REP2_CORO_SUB_SK[id];
        for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) { const c = g[y][x]; if (c === '.') continue; const X = x + x0 - 32, Y = y + y0; if (out[Y] && out[Y][X] !== undefined) out[Y][X] = sub[c] || c; } });
      return out; } }; }

/* =====================================================================
   LOS BOCADILLOS DE LA ALDEA (el estándar de 17_bocadillos.js con cuatro materiales nuevos)
   pergamino (Pliego: pergamino con los extremos enrollados, renglones a punta seca y el sello de lacre con su «P»)
   · ganchillo (la Seta Mayor: un tapete de ganchillo con calados, el cerco de una taza y un lazo rosa)
   · corteza (el Hongo: corteza de yesquero en bandas, con su ovillo y dos agujas clavadas)
   · seta (níscalo, la aldea, las amanitas y el cocinero: un sombrero de seta por arriba, láminas y el pie de color crema;
     variante: 'niscalo' | 'coro' | 'amanita' | 'rebozuelo').
   ===================================================================== */
if (typeof BOCADILLO_FAMILIAS !== 'undefined' && typeof BOCADILLO_KIT !== 'undefined') {
  const F = BOCADILLO_FAMILIAS, K = BOCADILLO_KIT, { R, P, caja, ovalo, disco, anillo, linea, ruido, encima, mix, osc, cla, RZ, capa, capaZ } = K;
  /* ---------- PERGAMINO (Pliego) ---------- */
  F.pergamino = { entrada: 'abre', letra: 'pluma', sonido: 'plumilla', mayus: false,
    colores() { return { papel: [242, 226, 190], tinta: [40, 28, 34], humeda: [104, 62, 170], borde: [150, 112, 70], rollo: [214, 186, 136], sombra: [176, 138, 92], linea: [222, 202, 160], lacre: [176, 36, 44], lacreL: [228, 92, 90], tabTinta: [250, 238, 210], cinta: [120, 36, 52], marca: [176, 36, 44] }; },
    medidas: () => ({ slot: { x: 11, y: 8, w: 34, h: 34 }, tx: 52, der: 14, tabX: 12, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      /* la hoja, con el borde un poco ondulado arriba y abajo */
      R(u, 5, 1, w - 10, h - 2, C.borde); R(u, 6, 2, w - 12, h - 4, C.papel);
      for (let x = 6; x < w - 6; x++) { const a = Math.round(Math.sin(x * .19) * .8 + .5); if (a > 0) { R(u, x, 1, 1, a, C.borde); P(u, x, 1 + a, C.borde); } }
      encima(u, () => { ruido(u, 0, 0, w, h, [150, 110, 60], .07, 91, .28); ruido(u, 0, 0, w, h, [255, 250, 230], .04, 92, .4);
        for (const y of [19, 32, 45]) for (let x = 50; x < w - 16; x++) if (hsh(x, y) < .8) P(u, x, y, C.linea);
        /* la mancha de agua de un siglo */ ovalo(u, w - 54, 12, 14, 6, mix(C.papel, C.sombra, .22)); ovalo(u, w - 54, 12, 12, 4, C.papel); });
      /* los dos rollos */
      for (const x0 of [0, w - 8]) { caja(u, x0, -2, 8, h + 4, 3, C.borde); caja(u, x0 + 1, -1, 6, h + 2, 2, C.rollo); R(u, x0 + 2, 0, 1, h, cla(C.rollo, .35)); R(u, x0 + 5, 0, 1, h, C.sombra);
        for (let y = 4; y < h; y += 9) R(u, x0 + 1, y, 6, 1, mix(C.rollo, C.sombra, .5)); disco(u, x0 + 4, -1, 2, C.sombra); disco(u, x0 + 4, h + 1, 2, C.sombra); P(u, x0 + 4, -1, C.borde); P(u, x0 + 4, h + 1, C.borde); }
      /* el sello de lacre con su cinta, abajo a la derecha */
      const sx = w - 22, sy = h - 8; R(u, sx - 6, sy + 2, 3, 9, C.cinta); R(u, sx + 4, sy + 2, 3, 10, C.cinta); P(u, sx - 6, sy + 11, [0, 0, 0, 0]);
      disco(u, sx, sy, 7, osc(C.lacre, .35)); disco(u, sx, sy, 6, C.lacre); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; P(u, Math.round(sx + Math.cos(a) * 6.4 - .5), Math.round(sy + Math.sin(a) * 6.4 - .5), C.lacre); }
      disco(u, sx, sy, 4, osc(C.lacre, .2)); R(u, sx - 2, sy - 3, 1, 6, C.lacreL); R(u, sx - 1, sy - 3, 2, 1, C.lacreL); R(u, sx + 1, sy - 2, 1, 2, C.lacreL); R(u, sx - 1, sy, 2, 1, C.lacreL); P(u, sx - 4, sy - 4, cla(C.lacre, .5)); },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, C.borde); R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, C.linea); R(u, s.x, s.y, s.w, s.h, [86, 54, 50]);
      for (let y = s.y + 2; y < s.y + s.h; y += 4) R(u, s.x, y, s.w, 1, [96, 62, 56]); for (const [x, y] of [[s.x - 2, s.y - 2], [s.x + s.w - 1, s.y - 2], [s.x - 2, s.y + s.h - 1], [s.x + s.w - 1, s.y + s.h - 1]]) { R(u, x, y, 3, 3, [214, 170, 80]); P(u, x + 1, y + 1, [150, 104, 40]); } },
    pestana(u, Z) { const T = Z.tab, C = Z.C; caja(u, T.x, T.y, T.w, T.h, 1, osc(C.cinta, .4)); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, 1, C.cinta); R(u, T.x + 1, T.y + 1, T.w - 2, 1, cla(C.cinta, .25));
      P(u, T.x - 1, T.y + T.h - 1, osc(C.cinta, .4)); P(u, T.x + T.w, T.y + T.h - 1, osc(C.cinta, .4)); },
    vivoAlto(Z) { /* un brillo que cruza el lacre de vez en cuando */ const k = (Z.t * .4) % 1; if (k > .2) return; const sx = Z.wu - 22, sy = Z.hu - 8, x = sx - 5 + k * 50; RZ(Z, x, sy - 3, 1, 2, [255, 210, 200], .85); RZ(Z, x + 1, sy - 2, 1, 1, [255, 255, 255], .7); } };
  /* ---------- GANCHILLO (la Seta Mayor) ---------- */
  F.ganchillo = { entrada: 'pop', letra: 'vaho', sonido: 'tintineo', mayus: false,
    colores() { return { papel: [250, 244, 230], tinta: [70, 40, 64], hilo: [232, 222, 200], sombra: [204, 190, 166], lazo: [236, 146, 170], lazoO: [186, 90, 120], te: [214, 176, 120], tabTinta: [90, 34, 60], marca: [186, 90, 120] }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 }, tx: 50, der: 10, tabX: 16, tabSube: 8 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      /* el tapete: cuerpo redondeado y un borde de ondas, con calados (agujeros de verdad) */
      caja(u, 3, 3, w - 6, h - 6, 6, C.sombra); caja(u, 4, 4, w - 8, h - 8, 5, C.papel);
      for (let x = 6; x < w - 6; x += 6) { disco(u, x + 3, 3, 3, C.sombra); disco(u, x + 3, 3, 2, C.hilo); disco(u, x + 3, h - 3, 3, C.sombra); disco(u, x + 3, h - 3, 2, C.hilo); }
      for (let y = 8; y < h - 6; y += 6) { disco(u, 3, y + 3, 3, C.sombra); disco(u, 3, y + 3, 2, C.hilo); disco(u, w - 3, y + 3, 3, C.sombra); disco(u, w - 3, y + 3, 2, C.hilo); }
      for (const [x, y] of [[3, 3], [w - 3, 3], [3, h - 3], [w - 3, h - 3]]) { disco(u, x, y, 4, C.sombra); disco(u, x, y, 3, C.hilo); }
      /* los calados: una fila de piquillos dentro del borde */
      for (let x = 9; x < w - 8; x += 6) { u.clearRect(x + 2, 1, 2, 2); u.clearRect(x + 2, h - 3, 2, 2); P(u, x + 1, 6, C.sombra); P(u, x + 4, 6, C.sombra); P(u, x + 1, h - 7, C.sombra); P(u, x + 4, h - 7, C.sombra); }
      for (let y = 11; y < h - 8; y += 6) { u.clearRect(1, y + 2, 2, 2); u.clearRect(w - 3, y + 2, 2, 2); }
      encima(u, () => { ruido(u, 0, 0, w, h, [200, 180, 150], .05, 101, .4);
        /* el cerco de la taza de té */ anillo(u, w - 30, h - 14, 9, 7, 1, mix(C.papel, C.te, .55)); anillo(u, w - 28, h - 13, 9, 7, 1, mix(C.papel, C.te, .3)); }); },
    retrato(u, Z) { const s = Z.slot, C = Z.C, cx = s.x + s.w / 2, cy = s.y + s.h / 2; ovalo(u, cx, cy, s.w / 2 + 2, s.h / 2 + 2, C.sombra); ovalo(u, cx, cy, s.w / 2 + 1, s.h / 2 + 1, C.hilo); ovalo(u, cx, cy, s.w / 2 - 1, s.h / 2 - 1, [226, 206, 214]);
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; P(u, Math.round(cx + Math.cos(a) * (s.w / 2 + 1.5) - .5), Math.round(cy + Math.sin(a) * (s.h / 2 + 1.5) - .5), C.sombra); } },
    pestana(u, Z) { const T = Z.tab, C = Z.C; caja(u, T.x, T.y, T.w, T.h, 2, C.lazoO); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 1, C.lazo);
      /* el lazo, a la izquierda de la pestaña */ const x = T.x - 2, y = T.y + 4; ovalo(u, x - 3, y, 3, 3, C.lazoO); ovalo(u, x - 3, y, 2, 2, C.lazo); ovalo(u, x + 3, y, 3, 3, C.lazoO); ovalo(u, x + 3, y, 2, 2, C.lazo); R(u, x - 1, y - 2, 3, 4, C.lazoO); R(u, x, y - 1, 1, 2, cla(C.lazo, .3)); R(u, x - 2, y + 2, 1, 4, C.lazoO); R(u, x + 2, y + 2, 1, 4, C.lazoO); },
    caraFondo(Z) { const g = Z.g, s = Z.L.slot, p = Z.p, cx = Z.x + (s.x + s.w / 2) * p, cy = Z.y + (s.y + s.h / 2) * p; g.save(); g.beginPath(); g.ellipse(cx, cy, (s.w / 2 - 1) * p, (s.h / 2 - 1) * p, 0, 0, Math.PI * 2); g.clip(); },
    caraEncima(Z) { Z.g.restore(); },
    vivoAlto(Z) { /* el vapor del té que sube del cerco */ for (let j = 0; j < 3; j++) { const k = (Z.t * .5 + j / 3) % 1; RZ(Z, Z.wu - 30 + Math.round(Math.sin(k * 6 + j) * 1.5), Z.hu - 22 - k * 10, 1, 1, [255, 255, 255], .55 * Math.sin(k * Math.PI)); } } };
  /* ---------- CORTEZA (el Hongo) ---------- */
  F.corteza = { entrada: 'cae', letra: 'sube', sonido: 'yesca', mayus: true,
    colores() { return { papel: [196, 168, 124], tinta: [36, 24, 18], banda1: [176, 146, 104], banda2: [150, 120, 84], oscuro: [84, 62, 44], borde: [232, 170, 92], lana: [204, 56, 56], lana2: [110, 140, 80], aguja: [220, 220, 228], tabTinta: [250, 236, 206], marca: [204, 56, 56] }; },
    medidas: () => ({ slot: { x: 8, y: 8, w: 34, h: 34 }, tx: 50, der: 22, tabX: 8, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z; caja(u, 0, 0, w, h, 5, C.oscuro); caja(u, 1, 1, w - 2, h - 2, 4, C.papel);
      /* las bandas de crecimiento, onduladas, y el canto color canela */
      encima(u, () => { for (let j = 0; j < 6; j++) { const y0 = 3 + j * 8; for (let x = 0; x < w; x++) { const y = y0 + Math.round(Math.sin(x * .07 + j) * 1.2); P(u, x, y, j % 2 ? C.banda1 : C.banda2); if (hsh(x, j) < .3) P(u, x, y + 1, C.banda2); } }
        ruido(u, 0, 0, w, h, [60, 40, 24], .1, 111, .35); ruido(u, 0, 0, w, h, [240, 220, 180], .05, 112, .4); R(u, 1, h - 3, w - 2, 2, C.borde); R(u, 1, h - 4, w - 2, 1, mix(C.borde, C.papel, .5)); });
      for (let x = 0; x < w; x++) if (hsh(x, 113) < .2) u.clearRect(x, 0, 1, 1);
      /* el ovillo y las agujas, a la derecha */
      const ox = w - 11, oy = h - 13; disco(u, ox, oy, 8, osc(C.lana, .4)); disco(u, ox, oy, 7, C.lana); for (let k = -6; k <= 6; k += 3) linea(u, ox + k - 3, oy - 6, ox + k + 3, oy + 6, osc(C.lana, .25)); P(u, ox - 3, oy - 4, cla(C.lana, .4)); P(u, ox - 2, oy - 4, cla(C.lana, .4));
      linea(u, ox - 6, oy - 16, ox + 3, oy + 2, osc(C.aguja, .5)); linea(u, ox - 5, oy - 16, ox + 4, oy + 2, C.aguja); disco(u, ox - 6, oy - 16, 1.5, C.borde);
      linea(u, ox + 7, oy - 17, ox - 2, oy + 1, osc(C.aguja, .5)); linea(u, ox + 8, oy - 17, ox - 1, oy + 1, C.aguja); disco(u, ox + 8, oy - 17, 1.5, C.borde);
      /* el hilo que cuelga del ovillo y la vuelta de bufanda a medio tejer */ for (let y = oy + 6; y < h + 3; y++) P(u, ox - 6 + Math.round(Math.sin(y * .6)), y, C.lana); },
    retrato(u, Z) { const s = Z.slot, C = Z.C; caja(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, 4, C.oscuro); caja(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, 3, C.borde); caja(u, s.x, s.y, s.w, s.h, 2, [58, 50, 46]); for (let y = s.y + 3; y < s.y + s.h; y += 5) R(u, s.x + 1, y, s.w - 2, 1, [66, 58, 52]); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; caja(u, T.x, T.y, T.w, T.h, 2, C.oscuro); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, 1, mix(C.oscuro, C.borde, .3)); for (let x = T.x + 2; x < T.x + T.w - 2; x += 3) P(u, x, T.y + 1, mix(C.borde, C.oscuro, .3)); },
    vivoAlto(Z) { /* las agujas tejen: un punto que sube y baja en la punta */ const k = Math.floor(Z.t * 4) % 2, ox = Z.wu - 11, oy = Z.hu - 13; RZ(Z, ox - 1, oy - 4 - k, 2, 1, [236, 92, 92]); } };
  /* ---------- SETA (la aldea) ---------- */
  const SOMB = { niscalo: [[238, 136, 62], [164, 72, 30], [252, 188, 120], [214, 110, 46]], coro: [[238, 136, 62], [150, 104, 70], [246, 238, 224], [168, 120, 82]],
    amanita: [[208, 46, 40], [124, 22, 26], [250, 120, 100], [252, 248, 236]], rebozuelo: [[244, 178, 56], [176, 112, 26], [255, 220, 120], [214, 146, 40]] };
  F.seta = { entrada: 'boing', letra: 'salta', sonido: 'boing', mayus: false,
    colores(S) { const s = SOMB[S.variante] || SOMB.niscalo; return { papel: [250, 242, 222], tinta: [52, 34, 26], som: s[0], somO: s[1], somL: s[2], mota: s[3], lamina: [222, 200, 166], borde: [140, 110, 84], tabTinta: [255, 250, 240], marca: s[0] }; },
    medidas: () => ({ slot: { x: 7, y: 8, w: 34, h: 34 }, tx: 49, ty: 8, der: 9, tabX: 10, tabSube: 9 }),
    pinta(u, Z) { const { wu: w, hu: h, C, S } = Z, v = S.variante || 'niscalo';
      /* el pie: cuerpo crema con fibras; el sombrero por arriba (un ala que sobresale) con sus láminas */
      caja(u, 2, 3, w - 4, h - 3, 4, C.borde); caja(u, 3, 4, w - 6, h - 5, 3, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [200, 170, 130], .05, 121, .35); for (let x = 8; x < w - 8; x += 11) for (let y = 10; y < h - 3; y++) if (hsh(x, y) < .4) P(u, x + Math.floor(hsh(y, x) * 2), y, mix(C.papel, C.lamina, .6)); });
      caja(u, 0, -3, w, 7, 3, C.somO); caja(u, 1, -2, w - 2, 5, 2, C.som); R(u, 4, -2, w - 8, 1, C.somL);
      for (let x = 4; x < w - 4; x += 2) P(u, x, 4, C.lamina); R(u, 3, 5, w - 6, 1, mix(C.lamina, C.borde, .4));
      if (v === 'amanita') for (let x = 8; x < w - 8; x += 13) { const y = -1 + Math.floor(hsh(x, 3) * 2); R(u, x, y, 3, 2, C.mota); P(u, x + 1, y - 1, C.mota); }
      else if (v === 'niscalo' || v === 'rebozuelo') for (let x = 6; x < w - 6; x += 9) { P(u, x, 0, C.somO); P(u, x + 1, 1, C.somO); }
      else for (let x = 0; x < w; x += 40) { R(u, x + 20, -2, 20, 5, C.mota); R(u, x + 20, -2, 20, 1, cla(C.mota, .4)); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; caja(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, 4, C.borde); caja(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, 3, C.lamina); caja(u, s.x, s.y, s.w, s.h, 3, [70, 92, 62]);
      for (let k = 0; k < 7; k++) { const x = s.x + 3 + Math.floor(hsh(k, 7) * (s.w - 6)), y = s.y + 3 + Math.floor(hsh(k, 8) * (s.h - 6)); P(u, x, y, [210, 240, 130]); } },
    pestana(u, Z) { const T = Z.tab, C = Z.C; caja(u, T.x, T.y, T.w, T.h, 3, C.somO); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 2, 2, C.som); R(u, T.x + 2, T.y + 1, T.w - 4, 1, C.somL); },
    vivoAlto(Z) { /* dos luciérnagas que rondan el retrato */ if (!Z.L.slot) return; const s = Z.L.slot; for (let j = 0; j < 2; j++) { const a = Z.t * (1.3 + j * .4) + j * 3, on = (Math.sin(Z.t * 5 + j * 2) + 1) / 2;
      RZ(Z, Math.round(s.x + s.w / 2 + Math.cos(a) * (s.w / 2 + 3)), Math.round(s.y + s.h / 2 + Math.sin(a * 1.3) * (s.h / 2 + 1)), 1, 1, [220, 255, 130], .4 + .6 * on); } } };
  if (typeof BOCADILLO_TIMBRES !== 'undefined') { const T = BOCADILLO_TIMBRES, V = () => AU.bV, h = b => hsh(b.t * 13.7, b.f * .01);
    /* el lacre: al acabar la línea, el golpe blando del sello */
    T.lacre = (at, b) => { T.plumilla && T.plumilla(at, b); if (b.fin) { noiseHit(at + .16, .07, { type: 'lowpass', f: 700, vol: .07, dest: V() }); tone(180, at + .16, .12, .03, 'sine', 120, V()); } };
    /* la yesca: crujido de madera seca, y al acabar, un toc de agujas */
    T.yesca = (at, b) => { if (h(b) < .3) noiseHit(at, .04, { type: 'bandpass', f: 700 + h(b) * 500, q: 4, vol: .03, dest: V() }); if (b.fin) { tone(2200, at + .12, .05, .012, 'triangle', null, V()); tone(2350, at + .2, .05, .012, 'triangle', null, V()); } }; }
}
if (typeof BOCADILLOS !== 'undefined') Object.assign(BOCADILLOS, {
  pliego: { fam: 'pergamino', sonido: 'lacre' }, mayor: { fam: 'ganchillo' }, hongo: { fam: 'corteza' },
  niscalo: { fam: 'seta', variante: 'niscalo' }, aldea: { fam: 'seta', variante: 'coro' }, aldeano: { fam: 'seta', variante: 'coro' },
  amanita: { fam: 'seta', variante: 'amanita' }, cocinero: { fam: 'seta', variante: 'rebozuelo' } });
if (typeof BOCADILLO_NOMBRES !== 'undefined') Object.assign(BOCADILLO_NOMBRES, {
  pliego: { es: 'PLIEGO', en: 'FOLIO' }, mayor: { es: 'LA SETA MAYOR', en: 'THE ELDER' }, hongo: { es: 'EL HONGO', en: 'THE FUNGUS' }, niscalo: { es: 'NÍSCALO', en: 'SAFFRON' },
  aldea: { es: 'LA ALDEA', en: 'THE VILLAGE' }, aldeano: { es: 'ALDEANO', en: 'VILLAGER' }, amanita: { es: 'AMANITA', en: 'AMANITA' }, cocinero: { es: 'EL COCINERO', en: 'THE COOK' } });

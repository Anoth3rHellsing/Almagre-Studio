/* =====================================================================
   DR. NO CONSTA · EL KIT DE LA PELEA Y DE LAS MULTITUDES (agente P, segunda versión)
   Todo es función de t (nada guarda estado entre cuadros); lo que se pinta una vez vive en caché perezosa (PEL_DN, PEL_BEC_DN, PEL_CAM_DN);
   nunca ctx.filter. En el mundo, y es la altura en cm (hacia arriba). Lo de otros módulos (grisDN, grisLienzoDN, copiaMT, ramDueloTN,
   impactoTN, estelaTN, cajaArchivoDN, blasMT…) se llama con guarda y tiene su reserva.

   1 · LA PELEA (cuac-fu coreografiado con una lista de golpes)
   · P = peleaDN(t, golpes, quienes, o): el estado de todos en t.
       quienes = { id: { tipo, x, z, y, pos, dir, mira, guardia, pose, vec, f, o, nace, imprime } }
         tipo: 'ramiro' (ramDueloTN) · 'copia' (copiaMT: devuelve con la postura impresa) · 'ataque' (copiaAtaqueDN: un Ramiro gris de ataque,
           pelea con las mismas poses) · 'gris' (grisDN de un vecino: vec = 'carmen' | 'teo' | 'rosa' | 'anselmo' | 'prospero' | 'ramiro'…;
           f: su cara; o: las opciones de grisDN). Sin tipo: 'ramiro' y 'copia' por su id; con vec, 'gris'; si no, 'ataque'.
         x, z, y (cm) o pos: t => [x, z] | [x, y, z] (si se mueven: la escena manda en el sitio; el golpe solo añade la arremetida)
         dir (+1 mira a la derecha, −1 a la izquierda) o mira (+1 | −1 | el id de otro): hacia dónde mira entre golpes (sin darlo, hacia su
           golpe más cercano en el tiempo) · guardia: false (de pie, no en guardia) · pose: la de reposo ('guard')
         nace / imprime (t0): para 'ataque' (nace de un folio; imprime: sale del suelo con la barra de luz) · o: opciones extra de su dibujo
       golpes = [{ t, quien, a, tipo, copia, con, cae, lejos, alto, vueltas, final, levanta, ono, empuje, queda, yCae, dz }]
         t: EL INSTANTE DEL IMPACTO (el de la música) · quien pega · a quién (un id, o null: al aire)
         tipo: 'patada' | 'voladora' | 'puno' | 'canto' | 'giro' | 'empujon' | 'agua' (regadera, sombrero: ¡CHOF!, quien lo recibe se moja)
         copia: 'id' → LA COPIA DEVUELVE EL MISMO GOLPE A LA VEZ contra ese id (true: al aire) · con: [{ quien, a, tipo, dt }] más golpes a la vez
           (el Ramiro gris que devuelve los de Ramiro: con: [{ quien: 'gris1', a: 'ramiro' }])
         cae (por defecto: las copias grises y de ataque, sí; Ramiro y la Copia, no: se tambalean) · lejos (cm), alto (cm del arco), vueltas
         final: 'arruga' (se hace una bola de papel; por defecto en las copias) | 'blanco' (se queda en blanco y queda un folio) | 'tumba' (se
           queda tumbada) | 'levanta' (se levanta a los `levanta` s: por defecto en Ramiro y la Copia)
         ono: la onomatopeya (sin darla, la del tipo: ¡PAF! ¡ZAS! ¡PLAF! ¡CHOF!) · empuje (cm que recula si no cae) · queda: true (no vuelve a
           su sitio tras la arremetida) · yCae: a qué altura cae (si sale despedido de la caja del camión a la calle: 0)
       Devuelve P = { t, de: { id: S }, fx: [...], golpes, Q }. S = { id, kind, x, y, z, base, dir, p (postura KF), eye, rot, yace (0…1), sx, sy,
         tiembla, fase ('quieto' | 'corre' | 'ant' | 'golpe' | 'pega' | 'recupera' | 'tambalea' | 'impacto' | 'vuela' | 'suelo' | 'levanta' |
         'moja'), vuela, aterriza, final, moja, golpe (de la Copia: { u, modo, alcance }), scan (de la Copia: { pose, de, u }) }.
       Ej. (la plaza, patadas dobles con la música):
         const G = peleaGolpesDN(peleaSonDN('DNOCHO', 'golpes'), [{ quien: 'ramiro', a: 'g1', tipo: 'patada', copia: 'g2' },
             { quien: 'ramiro', a: 'g3', tipo: 'puno', copia: 'g4' }, { quien: 'ramiro', a: 'g5', tipo: 'voladora', copia: 'g6' }],
             { def: [S.patada + .4, S.patada + 1.2, S.patada + 2.0] });
         const Q = { ramiro: { x: -40, z: 700 }, copia: { x: 40, z: 700 }, g1: { vec: 'teo', x: -130, z: 700 }, g2: { vec: 'carmen', x: 140, z: 700 }, … };
         items: put_ => { … P = peleaDN(t, G, Q); peleaDibujaDN(put_, t, P); }   y después del decorado (antes de postFx):  peleaFxDN(t, P);
   · peleaGolpesDN(src, plan, o) → golpes: src, los instantes de la música (SON_DN.<escena>.golpes: números, [t, tipo] u objetos { t, tipo, … });
       plan: una lista de golpes sin t (se repite en ciclo) o una función (i, t, s) → golpe. o.def: los instantes si la música no los trae;
       o.desde / o.hasta: solo los de esa ventana; o.dt: los desplaza. El tipo del plan manda; si no lo trae, el de la música.
   · peleaSonDN(escena, clave, def): SON_DN[escena][clave] con guarda.
   · peleaDibujaDN(put_, t, P, o): todos (o.solo: [ids], o.sin: [ids], o.opc: { id: opciones extra }). Por separado:
     ramiroPeleaDN(put_, t, S, o) · copiaPeleaDN(put_, t, S, o) · ataquePeleaDN(put_, t, S, E) · grisPeleaDN(put_, t, S, E)
     (S puede ser también uno hecho a mano: { x, y, z, p: 'kick', dir: 1 }).
   · peleaFxDN(t, P, o): los destellos de impacto con su onomatopeya, las estelas de quien sale volando, el polvo al caer y la salpicadura del
       agua. Después del decorado (en Rejilla, en el o.color de tejadoDN: va encima del gris). o.k (tamaño), o.sinTexto, o.estelas: false.
   · copiaAtaqueDN(put_, t, x, y, z, o): UN RAMIRO GRIS DE ATAQUE (el Ramiro de cuac-fu con gabardina pasado a fotocopia como las copias grises).
       o.p (postura KF: 'guard', 'kick', 'punchN', 'chopUp', 'spinK', 'crane', 'tuck'…), o.eye ('f' | 'w' | 's' | 'o'), o.flip (mira a la
       izquierda), o.rot, o.sx, o.sy, o.a, o.k, o.hat (0: sin fedora), o.tiembla, o.nace: t0 (cae un folio y se levanta), o.imprime: t0 (sale del
       suelo con la barra de luz, .9 s), o.moja: t0 (se empapa y queda un folio mojado), o.final: { tipo, t0, d } (lo que pone peleaDN; a mano:
       { tipo: 'arruga', t0, d: 1 } con rot: PI/2 tumbado). Devuelve { x, y, z, cabeza, estado }.
   · onoDN(s, t, t0, x, y, z, o): una onomatopeya pegada al mundo (peleaOnoTN: o.col, o.k, o.dur, o.bote, o.tiembla, o.sube).

   2 · LAS MULTITUDES
   · becariosDN(put_, t, o): MUCHOS BECARIOS (cientos) en filas, escaleras y pasarelas. Cada uno, distinto por semilla: el tono del cartón, la
       corbata y el alto (de 0 a 3 filas más de caja). Un sprite por variante, en caché; ~1 drawImage por becario.
       o.filas: [{ de: [x, y, z], a: [x, y, z], n, paso, capas, dcapa: [dx, dy, dz], jit }] (una fila de `de` a `a`: en el suelo, en una
         pasarela (y alto) o en una escalera (y y z que suben); capas: filas detrás, desplazadas dcapa (por defecto [23, 0, 40])) o la forma corta
         { x0, x1, z, y, n } · o.sitios: [[x, z] | [x, y, z]] · o.camino: { pts: [[x, z]…], n, paso (70), vel (cm/s, 80), t0, d0, y, fin: 'cola'
         (se paran en fila al llegar) | 'desaparece' } (los que andan en fila hacia un punto)
       o.estado: 'miran' | 'sorpresa' | 'murmuran' | 'lanzan' | 'empujan' | 'paraguas' | 'caja' | 'andan' | 'alegres' | 'agachan' | 'vida' (los
         ojos con brillo: ya no del todo corporativos), combinables con «+» ('andan+caja+paraguas'), o una función (i, b, t) → esa cadena
       o.mira: [x] o [x, z] (hacia dónde miran; los que empujan, empujan hacia allí) · o.vida (0…1: cuántos con brillo en los ojos)
       o.aviones: { t0, n, lanza, semilla } (los que lanzan: LOS MISMOS números que se le pasan a avionesDN, para que cada avión salga de la
         mano de su becario) · o.blas: { x, z, f, o } (Blas entre ellos con blasMT; se quita el becario que caería encima)
       o.hueco(x, z, i) → true para no dibujar a ese · o.semilla · o.k · o.a · o.lote: true (un put_ por fila en vez de uno por becario:
         más barato, para los del fondo)
       Devuelve { n (dibujados), pos: [{ x, y, z, i }] }.
       Ej.: becariosDN(put_, t, { filas: [{ x0: -900, x1: 900, z: 1300, y: 240, n: 40, capas: 2 }, { de: [-700, 0, 900], a: [-300, 200, 1200], n: 18 }],
              estado: t < S.aviones ? 'miran+murmuran' : 'lanzan+vida', mira: [0, 700], aviones: { t0: S.aviones, n: 300, lanza: 3 } })
   · avionesDN(t, t0, o): CIENTOS DE AVIONES DE PAPEL en bandada, en el mundo y con profundidad. o.n (300), o.desde: [[x, y, z]…] (de dónde
       salen: sin darlo, de o.becarios, las mismas opciones de becariosDN, a la altura de su cabeza) · o.hacia: [x, y, z] · o.radio (180) ·
       o.lanza (s: la ventana en que los lanzan, 3) · o.vuelo (s, 1.9) · o.fin: 'cae' (planean hasta el suelo, o.suelo, y se quedan; o.posados:
       false para no pintar los del suelo) | 'pasa' (siguen de largo y se pierden) | 'vuelan' (dan vueltas alrededor de o.hacia) · o.k · o.rosa
       (cuántos rosas, .12) · o.put_ (si se da, cada avión entra en la lista de profundidad del decorado; si no, se pintan ya, del fondo a
       delante) · o.semilla. Devuelve { volando, posados }.
       Ej.: items: put_ => { … avionesDN(t, S.aviones, { put_, becarios: B, n: 300, hacia: [0, 120, 800], radio: 260, lanza: 3 }); }

   3 · EL CAMIÓN
   · camionDN(t, x, z, o): EL CAMIÓN GRIS DE SINERGIA, de perfil (la cabina a la derecha; o.flip: a la izquierda), con la caja de carga abierta
       (barandilla), «ARCHIVO GENERAL · REJILLA» en el costado y cargado de cajas de ARCHIVO (cajaArchivoDN), una de ellas «ROSA MIJARES
       (ORIGINAL)», que tiembla (alguien dentro). x: el centro de la caja de carga; z: el centro a lo ancho.
       o.anda (cm/s: las ruedas giran y bota; o.recorrido: los cm andados, si la escena los lleva) · o.derrapa: t0 (se cruza hasta o.derrapaAng
         rad, .2, con humo de goma y las ruedas bloqueadas) · o.frena: t0 (cabecea, las cajas se van hacia delante) · o.palanca (0…1: el freno
         de mano, en el canto de delante de la caja) · o.cajas: false | [[u, w, nivel, etiqueta]…] · o.rosa: false | { u, w, nivel, abre: t0,
         dentro } · o.conductor: false · o.humo: false · o.put_ (las piezas van a la lista del decorado) · o.items(put_, t, R): lo que va
         ENCIMA (los luchadores, en R.en(u, w)).
       Devuelve R = { suelo (altura del piso de la caja, con el bote), en(u, w) → [x, y, z] (un sitio de la caja: u a lo largo, de R.u0 a R.u1;
         w a lo ancho, de R.w0 a R.w1, negativo hacia cámara), u0, u1, w0, w1, palanca: [x, y, z], rosa: { x, y, z, boca }, yaw, bote }.
       camionPisoDN(t, x, z, o) da el mismo R sin pintar nada (para colocar a los luchadores antes).
       LA ZONA LIBRE PARA PELEAR: u de −250 a 20, w de −90 a 0 (la carga va al fondo y en las puntas). El borde de la caja mide 8 cm y la
         barandilla 74 (por encima de Ramiro y de la Copia). Una cámara a ~2 m de alto ve el piso de la caja.

   NOTAS: · Un golpe que empieza antes de que acabe el anterior del mismo luchador espera a su impacto (se acorta la carrera): deja ≥ .6 s
     entre dos golpes de quien sea. · Dos que se pegan a la vez el uno al otro (con: [...] cruzado) arremeten cada uno la mitad. · La Copia, en
     un golpe 'giro', enseña el dorso en blanco a media vuelta (es copiaDueloTN). · Si alguien sale despedido fuera del encuadre, su bola de
     papel queda donde cae: elige `lejos` según el plano.
   COSTE (Chromium sin GPU, 1280×720, medido aislado): la pelea con 2 luchadores y 8 copias grises ≈ 1,5–2,5 ms; 300 becarios ≈ 2–2,4 ms (con
     paraguas y caja, igual: van en el mismo lienzo); 320 aviones ≈ 1,5–2 ms; el camión cargado ≈ 1,3 ms. peleaDN solo, < 0,05 ms.
       Ej.: camionDN(t, 0, 900, { put_, anda: 600, rosa: { abre: S.abre }, frena: S.freno, palanca: seg(t, S.freno - .3, S.freno),
              items: (put_, t, R) => { P = peleaDN(t, G, { ramiro: { pos: () => R.en(-150, -30) }, copia: { pos: () => R.en(-70, -30) },
                gris1: { pos: () => R.en(-10, -30), dir: -1 } }); peleaDibujaDN(put_, t, P); } })
   ===================================================================== */
const PEL_DN = {
  /* los golpes: ant (anticipación), g1 (lo que tarda en llegar), g2 (se queda tras el impacto), rec (vuelve); las posturas de cada tramo; alc (cm de
     centro a centro al pegar: si está más lejos, arremete); el modo de la Copia; la onomatopeya; cuánto sale despedido quien lo recibe */
  TIPOS: {
    patada: { ant: .26, g1: .10, g2: .14, rec: .30, pA: 'crane', pG: 'kick', pR: 'guard', alc: 44, modo: 'patada', ono: '¡PAF!', lejos: 170, alto: 42, vueltas: 1 },
    voladora: { ant: .30, g1: .30, g2: .06, rec: .46, pA: 'crouch', pG: 'kick', pR: 'tuck', alc: 40, modo: 'patada', ono: '¡ZAS!', lejos: 210, alto: 50, vueltas: 1, salto: 38 },
    puno: { ant: .20, g1: .07, g2: .14, rec: .24, pA: 'guard', pG: 'punchN', pR: 'guard', alc: 38, modo: 'canto', ono: '¡PAF!', lejos: 120, alto: 30, vueltas: 0 },
    canto: { ant: .24, g1: .08, g2: .14, rec: .26, pA: 'chopUp', pG: 'chopDn', pR: 'guard', alc: 36, modo: 'canto', ono: '¡ZAS!', lejos: 90, alto: 24, vueltas: 0 },
    giro: { ant: .22, g1: .18, g2: .14, rec: .30, pA: 'guard', pG: 'spinK', pR: 'guard', alc: 46, modo: 'giro', ono: '¡PLAF!', lejos: 200, alto: 46, vueltas: 1 },
    empujon: { ant: .24, g1: .10, g2: .16, rec: .28, pA: 'guard', pG: 'horse', pR: 'guard', alc: 34, modo: 'canto', ono: '¡PLAF!', lejos: 80, alto: 14, vueltas: 0 },
    agua: { ant: .30, g1: .10, g2: .60, rec: .30, pA: 'reach', pG: 'reach', pR: 'stand', alc: 70, modo: 'canto', ono: '¡CHOF!', lejos: 0, alto: 0, vueltas: 0, moja: true } },
  ALTO: { ramiro: 46, copia: 57, ataque: 46, gris: 56 }, ANCHO: { ramiro: 12, copia: 27, ataque: 12, gris: 24 }, ESTRELLA: .62,
  /* la Copia alcanza más (la esquina de la cartulina resbala hasta 60 cm por delante de su canto) */
  ALC_COPIA: 40, IMPRIME: .22,
  exp: new WeakMap(), gris: new Map(), flags: new Map(), bola: null };

/* =========================== LA COREOGRAFÍA =========================== */
const pelTipoDN = n => PEL_DN.TIPOS[n] || PEL_DN.TIPOS.patada;
const pelKindDN = (id, E) => E.tipo || (id === 'ramiro' ? 'ramiro' : id === 'copia' ? 'copia' : E.vec ? 'gris' : 'ataque');
function pelPosDN(E, t) { if (!E) return null; if (E.pos) { const p = E.pos(t); return p.length > 2 ? [p[0], p[1], p[2]] : [p[0], E.y ?? 0, p[1]]; } return [E.x ?? 0, E.y ?? 0, E.z ?? 600]; }
/* la lista de golpes, con los de la Copia (copia: id) y los que van a la vez (con: [...]) ya puestos, y ordenada. Una vez por lista */
function pelExpandeDN(golpes) { if (!golpes || !golpes.length) return []; let L = PEL_DN.exp.get(golpes); if (L) return L; L = [];
  for (const g of golpes) { if (!g || !Number.isFinite(g.t)) continue; const b = { tipo: 'patada', ...g }; L.push(b);
    if (g.copia !== undefined && g.copia !== false && g.copia !== null) L.push({ t: g.t + (g.dtCopia ?? 0), quien: 'copia', a: g.copia === true ? null : g.copia, tipo: g.tipoCopia || b.tipo, eco: true, cae: g.caeCopia, final: g.final, lejos: g.lejosCopia });
    for (const c of g.con || []) L.push({ tipo: b.tipo, eco: true, ...c, t: g.t + (c.dt ?? 0) }); }
  L.sort((p, q) => p.t - q.t);
  /* dos que se pegan a la vez el uno al otro: cada uno arremete la mitad (si no, se cruzan) */
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length && L[j].t - L[i].t < .08; j++) if (L[i].a && L[i].a === L[j].quien && L[j].a === L[i].quien) L[i].mutuo = L[j].mutuo = true;
  PEL_DN.exp.set(golpes, L); return L; }
/* LOS GOLPES DE LA MÚSICA → la lista de golpes */
function peleaGolpesDN(src, plan, o = {}) { let S = Array.isArray(src) && src.length ? src : (o.def || []); const out = [], dt = o.dt ?? 0;
  S = S.map(s => typeof s === 'number' ? { t: s } : Array.isArray(s) ? { t: s[0], tipo: s[1] } : { ...s }).filter(s => Number.isFinite(s.t) && (o.desde == null || s.t >= o.desde) && (o.hasta == null || s.t < o.hasta));
  S.forEach((s, i) => { const P = typeof plan === 'function' ? plan(i, s.t + dt, s) : Array.isArray(plan) && plan.length ? plan[i % plan.length] : {}; if (!P) return; const g = { ...s, ...P, t: s.t + dt + (P.dt ?? 0) }; if (!P.tipo && s.tipo) g.tipo = s.tipo; out.push(g); });
  return out.sort((a, b) => a.t - b.t); }
const peleaSonDN = (esc, k, def) => { const Z = typeof SON_DN !== 'undefined' && SON_DN ? SON_DN[esc] : null, v = Z && Z[k] != null ? Z[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
/* la arremetida de quien pega: cuánto tiene que avanzar para llegar (L), hacia dónde (dir), cuánto se acerca en z, si corre antes (dash) y el
   alcance que le queda a la esquina de la Copia */
function pelLungeDN(g, Q, id, kind) { const T = pelTipoDN(g.tipo), H = pelPosDN(Q[id], g.t), E = g.a && Q[g.a] ? Q[g.a] : null, P = E ? pelPosDN(E, g.t) : null;
  const dir = P ? (Math.sign(P[0] - H[0]) || (Q[id].dir ?? 1)) : (g.dir ?? Q[id].dir ?? 1), dist = P ? Math.abs(P[0] - H[0]) : T.alc, half = P ? (PEL_DN.ANCHO[pelKindDN(g.a, E)] ?? 12) : 12;
  const reach = (kind === 'copia' ? T.alc + PEL_DN.ALC_COPIA : T.alc) + Math.max(0, half - 12), L = Math.min(g.max ?? 280, Math.max(0, dist - reach) * (g.mutuo ? .5 : 1)), dash = L > 50 ? clamp(L / 420, .12, .55) : 0;
  return { dir, L, dz: P ? (P[2] - H[2]) * .8 : 0, dash, alcC: clamp(dist - L - 27 - half, 6, 62), P }; }
/* EL ESTADO DE UNO EN t */
function pelEstadoDN(t, id, Q, G) { const E = Q[id], kind = pelKindDN(id, E), B = pelPosDN(E, t);
  const S = { id, kind, x: B[0], y: B[1], z: B[2], base: B, dir: E.dir ?? (E.flip ? -1 : 1), p0: E.guardia === false ? 'stand' : (E.pose ?? 'guard'), eye: E.eye ?? 'f', rot: 0, yace: 0, tiembla: 0, sx: 1, sy: 1, fase: 'quieto', ys: B[1] };
  S.p = S.p0; let ev = null, fuera = null, cerca = null, dC = 9, prev = -1e9;
  for (const g of G) { if (g.t - 3 > t) break;
    if (g.quien === id) { const T = pelTipoDN(g.tipo), s0 = Math.max(prev, g.t - T.g1 - T.ant - pelLungeDN(g, Q, id, kind).dash), desde = prev; prev = g.t + T.g2; if (s0 <= t && (!ev || s0 >= ev.s0)) ev = { pega: true, g, s0, desde }; const d = Math.abs(g.t - t); if (g.a && Q[g.a] && d < dC) { dC = d; cerca = g.a; } }
    if (g.a === id) { if (g.t <= t) { if (!ev || g.t >= ev.s0) ev = { pega: false, g, s0: g.t };
        const cae = g.cae ?? (kind === 'gris' || kind === 'ataque'), fin = g.final ?? (kind === 'gris' || kind === 'ataque' ? 'arruga' : 'levanta'); if (cae && fin !== 'levanta' && !pelTipoDN(g.tipo).moja && !fuera) fuera = g; }
      const d = Math.abs(g.t - t); if (g.quien && Q[g.quien] && d < dC) { dC = d; cerca = g.quien; } } }
  /* hacia dónde mira entre golpes */
  const M = E.mira; if (typeof M === 'number') S.dir = M < 0 ? -1 : 1; else if (typeof M === 'string' && Q[M]) S.dir = Math.sign(pelPosDN(Q[M], t)[0] - B[0]) || S.dir; else if (M == null && E.dir == null && cerca) S.dir = Math.sign(pelPosDN(Q[cerca], t)[0] - B[0]) || S.dir;
  if (fuera) ev = { pega: false, g: fuera, s0: fuera.t };
  if (ev && ev.pega) pelPegaDN(t, S, ev.g, Q, kind, ev.desde); else if (ev) pelRecibeDN(t, S, ev.g, Q, kind);
  if (kind === 'copia') pelImpresoDN(t, S, id, G, E);
  return S; }
/* QUIEN PEGA: corre (si está lejos) · anticipa (se echa atrás con la postura de carga) · golpe (sale y PEGA EN g.t) · se queda · vuelve */
function pelPegaDN(t, S, g, Q, kind, desde = -1e9) { const T = pelTipoDN(g.tipo), M = pelLungeDN(g, Q, S.id, kind), dir = M.dir, L = M.L, Tm = g.t, vol = g.tipo === 'voladora';
  const a2 = Tm - T.g1, a1 = Math.min(a2 - .04, Math.max(Tm - T.g1 - T.ant, desde)), a0 = Math.min(a1, Math.max(a1 - M.dash, desde)), a4 = Tm + T.g2, a5 = a4 + T.rec + L / 600, sD = M.dash && a1 - a0 > .06 ? .8 : 0;
  if (t >= a5 && !g.queda) return; S.dir = dir; S.tipo = g.tipo; S.golpeT = Tm;
  let s = 0, pull = 0, y = 0, rot = 0, p = S.p0, back = 0;
  if (t < a1 && sD) { const u = seg(t, a0, a1); s = sD * sm(u); p = Math.floor(t * 14) % 2 ? 'walk1' : 'walk0'; S.fase = 'corre'; S.anda = 1; S.lineas = .6; }
  else if (t < a2) { const u = seg(t, a1, a2); s = sD; pull = -6 * Math.sin(u * PI * .5); p = T.pA; S.fase = 'ant'; if (vol) S.sy = 1 - .1 * Math.sin(u * PI); }
  else if (t < Tm) { const u = seg(t, a2, Tm); s = lerp(sD, 1, 1 - (1 - u) * (1 - u)); pull = -6 * (1 - u); p = T.pG; S.fase = 'golpe'; S.lineas = 1;
    if (vol) y = T.salto * Math.sin(u * PI * .8);
    if (g.tipo === 'giro' && u < .85) { if (Math.floor(u * 9) % 2) S.dir = -dir; } }
  else if (t < a4) { s = 1; p = T.pG; S.fase = 'pega'; if (vol) y = T.salto * .59; }
  else if (t < a5) { const u = seg(t, a4, a5); s = g.queda ? 1 : 1 - sm(u); p = u < .7 ? T.pR : S.p0; S.fase = 'recupera';
    if (vol) { const v = clamp(u / .55); y = T.salto * .59 * (1 - v) + 14 * Math.sin(v * PI); back = 34 * sm(v); rot = v < 1 ? -dir * .9 * Math.sin(v * PI) : 0; p = v < 1 ? 'tuck' : u < .8 ? 'crouch' : S.p0; } }
  else { s = 1; }
  S.p = p; S.x = S.base[0] + dir * (L * s + pull - back * (1 - (g.queda ? 0 : sm(seg(t, a4, a5))))); S.z = S.base[2] + M.dz * s; S.y = S.base[1] + y; S.rot = rot;
  if (kind === 'copia') S.golpe = { u: clamp((t - (Tm - .35)) / .7), modo: T.modo, alcance: M.alcC }; }
/* QUIEN RECIBE: se tambalea (cae: false) o sale despedido, gira, cae, bota y se queda (o se arruga, o se queda en blanco, o se levanta) */
function pelRecibeDN(t, S, g, Q, kind) { const T = pelTipoDN(g.tipo), H = g.quien && Q[g.quien] ? pelPosDN(Q[g.quien], g.t) : [S.base[0] - S.dir * 60, 0, S.base[2]];
  const d = Math.sign(S.base[0] - H[0]) || -S.dir, e = t - g.t; S.dir = -d; S.golpeado = g.t; S.d = d;
  if (T.moja || g.moja) { S.moja = g.t + (g.dtMoja ?? .06); S.fase = 'moja'; S.eye = 'w'; return; }
  const cae = g.cae ?? (kind === 'gris' || kind === 'ataque');
  if (!cae) { const push = g.empuje ?? (kind === 'copia' ? 22 : 30);
    if (e < .1) { const u = e / .1; S.x = S.base[0] + d * push * sm(u); S.rot = d * .2 * Math.sin(u * PI * .5); S.p = 'block'; S.tiembla = 1; S.eye = 'w'; S.sx = 1 - .1 * (1 - u); S.fase = 'tambalea'; }
    else if (e < .6) { const u = (e - .1) / .5; S.x = S.base[0] + d * push * (1 - sm(u)); S.rot = d * .2 * (1 - sm(u)); S.p = u < .6 ? 'block' : S.p0; S.tiembla = Math.exp(-u * 4); S.eye = u < .5 ? 'w' : 'f'; S.fase = 'tambalea'; }
    return; }
  const lejos = g.lejos ?? T.lejos, a = [S.base[0], S.base[1] + 6, S.base[2]], b = [S.base[0] + d * lejos, g.yCae ?? S.base[1], S.base[2] + (g.dz ?? 0)], h = g.alto ?? T.alto, dur = g.dur ?? clamp(lejos / 400, .32, .72), vu = g.vueltas ?? T.vueltas, f0 = g.t + .05, tl = f0 + dur, rFin = d * PI / 2;
  S.ys = b[1]; S.eye = 'w';
  if (e < .05) { S.sx = .82; S.sy = 1.1; S.rot = d * .12; S.tiembla = 1; S.fase = 'impacto'; S.p = 'block'; return; }
  if (t < tl) { const u = (t - f0) / dur; S.x = lerp(a[0], b[0], u); S.y = lerp(a[1], b[1], u) + Math.sin(u * PI) * h; S.z = lerp(a[2], b[2], u); S.rot = (rFin + d * TAU * vu) * (1 - (1 - u) * (1 - u)); S.vuela = { t0: f0, a, b, dur, h }; S.fase = 'vuela'; S.p = 'tuck'; S.ys = lerp(a[1] - 6, b[1], u); return; }
  const fin = g.final ?? (kind === 'gris' || kind === 'ataque' ? 'arruga' : 'levanta'), r = t - tl;
  S.x = b[0]; S.z = b[2]; S.y = b[1]; S.rot = rFin; S.yace = 1; S.fase = 'suelo'; S.aterriza = tl; S.p = 'tuck'; S.eye = 's'; if (r < .45) S.vuela = { t0: f0, a, b, dur, h };
  if (r < .26) { const v = r / .26; S.y += 8 * Math.sin(v * PI) * (1 - v * .5); S.rot = rFin + d * .25 * Math.sin(v * PI); }
  if (fin === 'levanta') { const L0 = tl + (g.levanta ?? 1.0), L1 = L0 + .45, L2 = L1 + .5;
    if (t >= L0) { const u = seg(t, L0, L1), w = seg(t, L1, L2); S.yace = 1 - sm(u); S.rot = rFin * (1 - sm(u)); S.p = u < 1 ? 'crouch' : w < 1 ? (Math.floor(t * 12) % 2 ? 'walk1' : 'walk0') : S.p0; S.eye = u < 1 ? 'o' : 'f'; S.fase = w < 1 ? 'levanta' : 'quieto';
      S.x = lerp(b[0], S.base[0], sm(w)); S.z = lerp(b[2], S.base[2], sm(w)); S.y = lerp(b[1], S.base[1], sm(w)); S.ys = S.y; if (u >= 1) { S.yace = 0; S.rot = 0; } } }
  else S.final = { tipo: fin, t0: tl + (g.espera ?? .18), d }; }
/* LO QUE LLEVA IMPRESO LA COPIA: al empezar cada golpe, la barra le imprime la postura que pega (la de Ramiro, a la vez); al rato, la guardia */
function pelImpresoDN(t, S, id, G, E) { const rep = E.pose ?? 'guard', L = []; let cur = { t0: -1e9, p: rep }, prev = cur; const ev = G.filter(g => g.quien === id);
  ev.forEach((g, i) => { const T = pelTipoDN(g.tipo); L.push([g.t - T.g1 - T.ant, T.pG]); const nx = ev[i + 1], fin = g.t + T.g2 + T.rec + .35; if (!nx || nx.t - pelTipoDN(nx.tipo).g1 - pelTipoDN(nx.tipo).ant > fin + .3) L.push([fin, rep]); });
  for (const [t0, p] of L) { if (t0 > t) break; if (p !== cur.p) { prev = cur; cur = { t0, p }; } }
  S.scan = { pose: cur.p, de: prev.p, u: clamp((t - cur.t0) / PEL_DN.IMPRIME) }; }
/* LOS DESTELLOS: uno por golpe con su onomatopeya (la de la Copia, un pelo después y más pequeña: el eco) */
function pelFxListaDN(t, G, Q, P) { for (const g of G) { if (g.t > t + .02) break; if (t - g.t > 1.2) continue; const T = pelTipoDN(g.tipo), E = g.a ? Q[g.a] : null, Hq = Q[g.quien];
    const tp = E ? pelPosDN(E, g.t) : null, hp = Hq ? pelPosDN(Hq, g.t) : null; if (!tp && !hp) continue; const tk = E ? pelKindDN(g.a, E) : null, dir = tp && hp ? (Math.sign(tp[0] - hp[0]) || 1) : (P.de[g.quien] ? P.de[g.quien].dir : 1);
    let x, y, z; if (tp) { x = tp[0] - dir * (PEL_DN.ANCHO[tk] ?? 12) * .85; y = tp[1] + (PEL_DN.ALTO[tk] ?? 50) * (T.modo === 'patada' ? .42 : .62); z = tp[2] - 4; } else { x = hp[0] + dir * T.alc; y = hp[1] + 26; z = hp[2] - 4; }
    if (T.moja || g.moja) y = (tp ? tp[1] : 0) + 36;
    P.fx.push({ t0: g.t + (g.eco ? .05 : 0), x, y, z, txt: g.ono ?? T.ono, k: (g.eco ? .82 : 1) * (g.k ?? 1), agua: !!(T.moja || g.moja), col: g.onoCol, dir }); } }
/* EL ESTADO DE TODOS */
function peleaDN(t, golpes, quienes, o = {}) { const G = pelExpandeDN(golpes), Q = quienes || {}, P = { t, de: {}, fx: [], golpes: G, Q };
  for (const id in Q) P.de[id] = pelEstadoDN(t, id, Q, G);
  pelFxListaDN(t, G, Q, P); return P; }

/* =========================== LOS DIBUJOS DE LA PELEA =========================== */
/* un lienzo gris de fotocopia (el de las copias grises de A, grisLienzoDN), guardado aquí aparte: A vacía su caché a los 400 */
function pelGrisDN(id, fr) { const key = id + JSON.stringify(fr); let c = PEL_DN.gris.get(key); if (c) return c; if (PEL_DN.gris.size > 500) PEL_DN.gris.clear();
  if (typeof grisLienzoDN === 'function') c = grisLienzoDN(id, fr);
  else { const s = elencoCanvas(id, fr); c = mk(s.width, s.height); const g = c.getContext('2d'); g.drawImage(s, 0, 0); const im = g.getImageData(0, 0, s.width, s.height), d = im.data;
    for (let y = 0; y < s.height; y++) for (let x = 0; x < s.width; x++) { const q = (y * s.width + x) * 4; if (!d[q + 3]) continue; let l = d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11; l = clamp(128 + (l - 122) * 1.6, 8, 244); if (y % 4 === 2) l *= .7; d[q] = d[q + 1] = d[q + 2] = l; }
    g.putImageData(im, 0, 0); c.foot = s.foot; c.src = s; }
  PEL_DN.gris.set(key, c); return c; }
/* un sprite con los pies en (x, y, z) que gira sobre su centro y SE APOYA en el suelo al girar (lo que baja del centro, según el ángulo):
   o.flip, o.rot, o.sx, o.sy (aplastado hacia los pies), o.a */
function pelBlitDN(c, x, y, z, cell, o = {}) { if (z - CAM.z < 15) return; cell = Math.max(1, Math.round(cell)); const [fx, fy] = pxFoot(x, y, z), w = c.width * cell, h = c.height * cell, cx = ((c.foot ?? c.width / 2) + .5) * cell;
  const B = typeof cajaTP === 'function' ? cajaTP(c.src || c) : null, hw = B ? (B.r - B.l + 1) * cell / 2 : w * .36, hv = B ? (c.height - B.top) * cell : h, half = hv / 2, r = o.rot ?? 0, sx = (o.flip ? -1 : 1) * (o.sx ?? 1), sy = o.sy ?? 1;
  const rest = Math.abs(Math.cos(r)) * half * sy + Math.abs(Math.sin(r)) * hw * Math.abs(sx);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(fx), Math.round(fy - rest)); if (r) ctx.rotate(r); ctx.scale(sx, sy);
  ctx.drawImage(c, -cx, half - h, w, h); ctx.restore(); T0(); }
/* la sombra de quien vuela o está en el suelo (se encoge con la altura) */
function pelSombraDN(x, z, ys, alto, cell, A = 1, ancho = 14) { if (z - CAM.z < 15) return; const [fx, fy] = pxFoot(x, ys, z), lift = clamp(1 - alto / 120), w = Math.round(ancho * (.5 + .5 * lift)) * cell;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(46,30,40,${.3 * lift * A})`; ctx.fillRect(Math.round(fx - w / 2), Math.round(fy - cell * .5), w, cell * 2); ctx.restore(); T0(); }
/* LA BOLA DE PAPEL en que se arruga una copia: un polígono de papel con sus pliegues y dos rayas de tóner. r en cm, rot (gira al rodar) */
function pelBolaDN(x, y, z, r, sem, rot, A = 1) { if (z - CAM.z < 15 || r < .4 || A <= .01) return; const s = PS(z), p = PJ(x, -(y + r * .85), z), R = r * s, g0 = PJ(x, -y, z);
  ctx.save(); ctx.globalAlpha = A; ctx.fillStyle = 'rgba(30,30,40,.24)'; ctx.beginPath(); ctx.ellipse(g0[0], g0[1], R * 1.15, R * .32, 0, 0, TAU); ctx.fill();
  const pts = []; for (let i = 0; i < 11; i++) { const an = i / 11 * TAU + rot, rr = R * (.74 + .34 * hsh(i, sem * 7.3)); pts.push([p[0] + Math.cos(an) * rr, p[1] + Math.sin(an) * rr * .92]); }
  ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fillStyle = 'rgb(238,238,233)'; ctx.fill(); ctx.strokeStyle = 'rgba(96,98,112,.85)'; ctx.lineWidth = Math.max(.7 / U, R * .09); ctx.stroke();
  ctx.fillStyle = 'rgba(160,162,172,.5)'; ctx.beginPath(); ctx.moveTo(pts[6][0], pts[6][1]); ctx.lineTo(pts[8][0], pts[8][1]); ctx.lineTo(p[0] + R * .1, p[1] + R * .15); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(112,114,128,.75)'; ctx.lineWidth = Math.max(.5 / U, R * .06); ctx.beginPath(); for (const i of [1, 4, 7, 9]) { ctx.moveTo(p[0] + (hsh(i, sem) - .5) * R * .5, p[1] + (hsh(i, sem + 1) - .5) * R * .5); ctx.lineTo(pts[i][0], pts[i][1]); } ctx.stroke();
  ctx.strokeStyle = 'rgba(60,62,74,.6)'; ctx.lineWidth = Math.max(.5 / U, R * .1); ctx.beginPath(); for (let i = 0; i < 2; i++) { const yy = p[1] - R * (.25 - i * .4), xx = p[0] - R * .35 + hsh(i, sem) * R * .2; ctx.moveTo(xx, yy); ctx.lineTo(xx + R * .55, yy + R * .05); } ctx.stroke();
  ctx.restore(); }
/* un folio en el suelo (el de A, grisFolioDN; si no está, un cuadrilátero) */
function pelFolioDN(x, y, z, ps, o = {}) { if (typeof grisFolioDN === 'function') return grisFolioDN(x, y, z, 0, 0, ps, o); const P = poly3([[x - 15, -y, z - 21], [x + 15, -y, z - 21], [x + 15, -y, z + 21], [x - 15, -y, z + 21]]); if (P) { ctx.save(); ctx.globalAlpha = o.a ?? 1; ctx.fillStyle = o.moja ? 'rgb(214,220,230)' : 'rgb(246,246,242)'; ctx.fill(P); ctx.restore(); } }
/* LO QUE PASA AL CAER (F = { tipo, t0, d }): 'arruga' (se aclara, se encoge y se hace una bola que rueda), 'blanco' (se queda en blanco y queda un
   folio), 'tumba' (tumbada); en el aire o antes de F.t0, el sprite tal cual */
function pelFinalDN(t, c, x, y, z, cell, F, fl, rot, k, A, S) { const u = t - F.t0, d = F.d ?? 1, sem = hsh(x * .013 + z * .007, 3.3);
  if (F.tipo === 'arruga') { const D = .5;
    if (u < D) { const v = u / D, q = Math.max(1, Math.min(4, Math.ceil(v * 5))), m = typeof grisBlancoLienzoDN === 'function' ? grisBlancoLienzoDN(c, q) : c, s = 1 - .8 * sm(v);
      pelBlitDN(m, x, y, z, cell, { flip: fl, rot: rot + d * Math.sin(v * 11) * .4 * v, sx: s, sy: s * (1 - .25 * v), a: A * (1 - sm(clamp((v - .62) / .38))) });
      if (v > .3) pelBolaDN(x, y, z, 10 * k * sm((v - .3) / .7), sem, v * 2, A);
      if (v < .5) { const p = toPx(PJ(x, -(y + 10 * k), z)), cw = Math.max(1, Math.round(cell * .8)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(244,244,240,${A * (1 - v * 2)})`; for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + sem * 6, rr = (6 + v * 40) * cw; ctx.fillRect(Math.round(p[0] + Math.cos(an) * rr), Math.round(p[1] + Math.sin(an) * rr * .7 - v * 20 * cw), cw * 2, cw); } ctx.restore(); T0(); } }
    else { const r2 = sm(clamp((u - D) / .6)); pelBolaDN(x + d * 18 * k * r2, y, z, 10 * k, sem, d * r2 * 2.6 + 1, A); }
    return; }
  if (F.tipo === 'blanco') { const T1 = .35, T2 = .6;
    if (u < T2) { const q = Math.max(1, Math.min(6, Math.ceil(u / T1 * 6))), m = typeof grisBlancoLienzoDN === 'function' ? grisBlancoLienzoDN(c, q) : c, jx = u < T1 ? Math.sin(t * 57) * .6 : 0;
      pelBlitDN(m, x + jx, y, z, cell, { flip: fl, rot, a: A * (1 - sm(clamp((u - T1) / (T2 - T1)))) }); if (u > T1) pelFolioDN(x, y + .7, z, sem * 2.6, { a: A * sm((u - T1) / (T2 - T1)) }); }
    else pelFolioDN(x, y + .7, z, sem * 2.6, { a: A });
    return; }
  pelBlitDN(c, x, y, z, cell, { flip: fl, rot, a: A }); }

/* RAMIRO PELEANDO: ramDueloTN con lo que dice S (p, eye, dir, rot, yace, tiembla, sx, sy). o: opciones extra (hat, cansado, wet, a…) */
function ramiroPeleaDN(put_, t, S, o = {}) { const oo = { p: S.p ?? 'guard', eye: S.eye ?? 'f', flip: (S.dir ?? 1) < 0, ...o };
  if (S.rot) oo.rot = (oo.rot ?? 0) + S.rot; if (S.yace) { oo.tumbado = S.yace; oo.rot = 0; oo.p = 'sit'; } if (S.tiembla) oo.tiembla = Math.max(oo.tiembla ?? 0, S.tiembla); if (S.sx !== 1 && S.sx) oo.sx = S.sx; if (S.sy !== 1 && S.sy) oo.sy = S.sy;
  if (typeof ramDueloTN === 'function') return ramDueloTN(put_, t, S.x, S.y ?? 0, S.z, oo);
  const fr = { p: oo.p, coat: 1, hat: oo.hat === 0 ? 0 : 1, eye: oo.eye }, id = ELENCO.ramiroKF ? 'ramiroKF' : 'ramiro';
  put_(S.z - .3, () => { pxShadow(id, S.x, S.z, S.y ?? 0); pelBlitDN(elencoCanvas(id, id === 'ramiroKF' ? fr : { spy: true, feet: true }), S.x, S.y ?? 0, S.z, pxCell(id, S.z), { flip: oo.flip, rot: oo.rot }); posMark('ramiro', S.x, S.y ?? 0, S.z, 46); });
  return {}; }
/* LA COPIA PELEANDO: copiaMT con la postura impresa (S.scan), el golpe de la cartulina (S.golpe), la arremetida (dx) y el tambaleo. o: las de copiaMT
   (clavel, mojada, gotas…) */
function copiaPeleaDN(put_, t, S, o = {}) { const oo = { flip: (S.dir ?? -1) < 0, y: S.y ?? 0, ...o }, bx = S.base ? S.base[0] : S.x;
  if (S.scan) { oo.pose = S.scan.pose; oo.poseDe = S.scan.de; if (S.scan.u < 1) oo.scan = S.scan.u; } else if (S.p && oo.pose == null) oo.pose = S.p;
  if (S.golpe && S.golpe.u > 0 && S.golpe.u < 1) { oo.golpe = S.golpe.u; oo.modo = S.golpe.modo; oo.alcance = S.golpe.alcance; }
  oo.dx = (oo.dx ?? 0) + (S.x - bx); if (S.tiembla) oo.vibra = Math.max(oo.vibra ?? 0, S.tiembla * .8); if (S.rot && !S.yace && S.fase !== 'vuela') oo.rot = (oo.rot ?? 0) + S.rot * .6;
  if (S.fase === 'vuela' && S.vuela) { const u = clamp((t - S.vuela.t0) / S.vuela.dur); oo.peonza = u; }
  if (S.anda) { oo.anda = 1; oo.fase = t / .14; }
  if (S.yace) oo.tumba = S.yace;
  if (typeof copiaMT === 'function') return copiaMT(put_, t, bx, S.z, oo); if (typeof copiaDueloTN === 'function') return copiaDueloTN(put_, t, bx, S.z, oo); if (typeof copiaSV === 'function') return copiaSV(put_, t, bx + oo.dx, S.z, oo); return null; }
/* UN RAMIRO GRIS DE ATAQUE (ver la cabecera) */
function copiaAtaqueDN(put_, t, x, y, z, o = {}) { const k = o.k ?? 1, fl = !!o.flip, A = o.a ?? 1, fr = { p: o.p ?? 'guard', coat: 1, hat: o.hat === 0 ? 0 : 1, eye: o.eye ?? 'f' }; if (o.beak) fr.beak = 1;
  const id = ELENCO.ramiroKF ? 'ramiroKF' : 'ramiro', R = { x, y, z, cabeza: [x, y + 46 * k, z], estado: 'de pie' }, CAE = typeof GRIS_DN !== 'undefined' ? GRIS_DN.CAE : .55, SUBE = typeof GRIS_DN !== 'undefined' ? GRIS_DN.SUBE : .8;
  if ((o.nace != null && t < o.nace) || (o.imprime != null && t < o.imprime)) { R.estado = 'antes'; return R; }
  if (z - CAM.z < 15) return R;
  const c = pelGrisDN(id, id === 'ramiroKF' ? fr : { spy: true, feet: true }), F = o.final, rot = o.rot ?? 0, ys = o.ys ?? y;
  put_(o.zs ?? z - .3, () => { const cell = pxCell(id, z, k), [fx, fy] = pxFoot(x, y, z);
    /* nace de un folio: el folio planea (.55 s) y la copia se levanta de él con la barra de luz (.8 s) */
    if (o.nace != null && t < o.nace + CAE + SUBE) { const a = t - o.nace; R.estado = 'nace';
      if (a < CAE) { if (typeof grisPlaneaDN === 'function' && typeof grisFolioDN === 'function') { const w = a / CAE, g = grisPlaneaDN(w, o.naceAlto ?? 150, 1.5, hsh(x, 4)); grisFolioDN(x + g.dx * .6 * (1 - w), g.y, z, g.ph, g.th, g.ps, { a: A }); } return; }
      const v = (a - CAE) / SUBE, sq = .05 + .95 * sm(clamp(v / .75)); pelFolioDN(x, .7, z, hsh(x, 4) * 2.6 + .8, { a: A * (1 - sm(clamp(v / .6))) });
      if (typeof grisBlitDN === 'function') grisBlitDN(c, fx, fy, cell, { flip: fl, a: A * clamp(v * 3), sq, tope: (typeof GRIS_DN !== 'undefined' ? GRIS_DN.M : 2), luz: 1 - sm(clamp((v - .7) / .3)) }); else pelBlitDN(c, x, y, z, cell, { flip: fl, sy: sq, a: A * clamp(v * 3) }); return; }
    /* imprime: sale del suelo de abajo arriba con la barra de luz */
    if (o.imprime != null && t < o.imprime + .9) { const v = (t - o.imprime) / .9; R.estado = 'nace'; if (typeof grisBlitDN === 'function') grisBlitDN(c, fx, fy, cell, { flip: fl, a: A, hasta: sm(v), luz: 1 - sm(clamp((v - .8) / .2)) }); else pelBlitDN(c, x, y, z, cell, { flip: fl, sy: sm(v), a: A }); return; }
    /* se moja: la tinta le chorrea y queda un folio mojado */
    if (o.moja != null && t >= o.moja) { const u = (t - o.moja) / 1; R.estado = u < 1 ? 'moja' : 'folio';
      if (u < 1) { const q = Math.max(1, Math.min(8, Math.ceil(u * 8))), m = typeof grisMojaLienzoDN === 'function' ? grisMojaLienzoDN(c, q) : c, P = poly3(Array.from({ length: 16 }, (_, i) => { const an = i / 16 * TAU; return [x + Math.cos(an) * (10 + u * 24) * k, -y - .6, z + Math.sin(an) * (5 + u * 10) * k]; }));
        if (P) { ctx.fillStyle = `rgba(66,70,82,${.5 * clamp(u * 2) * A})`; ctx.fill(P); } if (u > .7) pelFolioDN(x, y + .8, z, hsh(x, 4) * 2.6, { a: A * sm((u - .7) / .3), arruga: .9, moja: 1 });
        pelBlitDN(m, x, y, z, cell, { flip: fl, sy: 1 - .78 * sm(clamp((u - .15) / .85)), a: A * (1 - sm(clamp((u - .8) / .2))) }); }
      else pelFolioDN(x, y + .8, z, hsh(x, 4) * 2.6, { arruga: .9, moja: 1, a: A });
      return; }
    if (F && t >= F.t0) { R.estado = 'folio'; pelFinalDN(t, c, x, y, z, cell, F, fl, rot, k, A); return; }
    if (o.shadow !== false) pelSombraDN(x, z, ys, y - ys, cell, A);
    const jx = o.tiembla ? Math.round(Math.sin(t * 52) * 1.2 * o.tiembla) : 0; pelBlitDN(c, x + jx * .5, y, z, cell, { flip: fl, rot, sx: o.sx, sy: o.sy, a: A });
    if (o.who) posMark(o.who, x, y, z, 46 * k); });
  return R; }
/* el Ramiro gris de ataque según S (peleaDN) */
function ataquePeleaDN(put_, t, S, E = {}) { const o = E.o || {}; return copiaAtaqueDN(put_, t, S.x, S.y, S.z, { ...o, p: S.p, eye: S.eye, flip: S.dir < 0, rot: (o.rot ?? 0) + (S.rot || 0), sx: S.sx, sy: S.sy, final: S.final, tiembla: S.tiembla, ys: S.ys, nace: E.nace ?? o.nace, imprime: E.imprime ?? o.imprime, moja: S.moja ?? o.moja }); }
/* una copia gris de vecino según S: de pie, grisDN (con su arremetida y su tambaleo); al salir despedida, su mismo lienzo gris, que vuela, gira, cae
   y se arruga (o se queda en blanco) */
function grisPeleaDN(put_, t, S, E = {}) { const vec = E.vec || 'teo', f = E.f || {}, o = E.o || {}, k = o.k ?? 1;
  if (!S.vuela && !S.yace && !S.final && S.fase !== 'impacto') {
    if (typeof grisDN === 'function') return grisDN(put_, t, vec, f, S.base[0], S.z, { ...o, flip: o.flip ?? S.dir < 0, y: S.y, dx: (o.dx ?? 0) + S.x - S.base[0], rot: (o.rot ?? 0) + (S.rot || 0), ...(S.moja != null ? { moja: S.moja } : {}) });
    if (typeof vecTP === 'function') vecTP(put_, t, vec, f, S.x, S.z, { flip: S.dir < 0 }); return null; }
  const base = ELENCO[vec] ? vec : 'teo', fr = base === 'ramiro' ? { spy: true, feet: true, blink: false, talk: false, quack: false, ...f } : { blink: false, talk: false, ...f }, c = pelGrisDN(base, fr), A = o.a ?? 1;
  if (S.z - CAM.z < 15) return null;
  put_(o.zs ?? S.z - .3, () => { const cell = pxCell(base, S.z, k), fl = S.dir < 0;
    if (S.final && t >= S.final.t0) { pelFinalDN(t, c, S.x, S.y, S.z, cell, S.final, fl, S.rot, k, A, S); return; }
    pelSombraDN(S.x, S.z, S.ys ?? 0, S.y - (S.ys ?? 0), cell, A); pelBlitDN(c, S.x, S.y, S.z, cell, { flip: fl, rot: S.rot, sx: S.sx, sy: S.sy, a: A }); });
  return null; }
/* TODOS LOS DE LA PELEA. o.solo / o.sin: [ids]; o.opc: { id: opciones extra para su dibujo } */
function peleaDibujaDN(put_, t, P, o = {}) { if (!P) return; for (const id in P.de) { if (o.solo && !o.solo.includes(id)) continue; if (o.sin && o.sin.includes(id)) continue; const S = P.de[id], E = P.Q[id] || {}, ex = (o.opc && o.opc[id]) || {};
    if (S.kind === 'ramiro') ramiroPeleaDN(put_, t, S, { ...(E.o || {}), ...ex }); else if (S.kind === 'copia') copiaPeleaDN(put_, t, S, { ...(E.o || {}), ...ex });
    else if (S.kind === 'gris') grisPeleaDN(put_, t, S, { ...E, o: { ...(E.o || {}), ...ex } }); else ataquePeleaDN(put_, t, S, { ...E, o: { ...(E.o || {}), ...ex } }); } }

/* =========================== LOS EFECTOS =========================== */
/* una onomatopeya pegada al mundo */
function onoDN(s, t, t0, x, y, z, o = {}) { if (typeof peleaOnoTN === 'function') return peleaOnoTN(s, t, t0, x, y, z, o); const a = t - t0, dur = o.dur ?? .8; if (a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return;
  const p = toPx(PJ(x, -(y + a * 14), z)), px = Math.max(2, Math.round(PS(z) * U * 1.5 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12)))), w = s.length * 6 * px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16); pxText(ctx, s, Math.round(p[0] - w / 2) + px, Math.round(p[1]) + px, px, '#16121c'); pxText(ctx, s, Math.round(p[0] - w / 2), Math.round(p[1]), px, o.col ?? '#fff'); ctx.restore(); T0(); }
/* el destello de un golpe (si no está impactoTN de «Operación Tóner») */
function pelEstrellaDN(t, t0, x, y, z, k) { const a = t - t0; if (a < 0 || a > .3 || z - CAM.z < 15) return; const p = PJ(x, -y, z), s = PS(z) * k, R = (16 + 30 * Math.sqrt(a / .3)) * s, al = 1 - a / .3;
  ctx.save(); ctx.globalAlpha = al; ctx.beginPath(); for (let i = 0; i < 20; i++) { const an = i / 20 * TAU + t0 * 7, r = (i % 2 ? .45 : 1) * R; ctx[i ? 'lineTo' : 'moveTo'](p[0] + Math.cos(an) * r, p[1] + Math.sin(an) * r); } ctx.closePath(); ctx.fillStyle = '#ffe14a'; ctx.fill(); ctx.strokeStyle = '#17121c'; ctx.lineWidth = Math.max(.6 / U, 2 * s); ctx.stroke(); ctx.restore(); }
/* el polvo al caer: cinco nubecillas que se abren y se apagan */
function pelPolvoDN(t, t0, x, y, z, k = 1) { const a = t - t0; if (a < 0 || a > .7 || z - CAM.z < 15) return; const s = PS(z) * k;
  ctx.save(); for (let i = 0; i < 6; i++) { const sd = i < 3 ? -1 : 1, v = (18 + 30 * hsh(i, t0)) * (1 - Math.exp(-a * 6)), p = PJ(x + sd * v, -(y + 4 + a * 10 + hsh(i, 2) * 6), z - 2), r = (5 + a * 16) * s; ctx.fillStyle = `rgba(236,234,230,${.55 * (1 - a / .7)})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } ctx.restore(); }
/* la salpicadura del agua (regadera, sombrero lleno) */
function pelSalpicaDN(t, t0, x, y, z, k = 1) { const a = t - t0; if (a < 0 || a > .9 || z - CAM.z < 15) return; const s = PS(z) * k;
  ctx.save(); for (let i = 0; i < 16; i++) { const an = -PI / 2 + (hsh(i, 1.1) - .5) * 2.6, v = (90 + 120 * hsh(i, 2.2)) * k, p = PJ(x + Math.cos(an) * v * a, -(y + Math.sin(-an) * v * a - 260 * a * a), z - 3 + (hsh(i, 3.3) - .5) * 20), r = (2.4 + 2.6 * hsh(i, 4.4)) * s * (1 - a * .4);
    ctx.fillStyle = i % 3 ? `rgba(170,214,244,${1 - a / .9})` : `rgba(250,253,255,${1 - a / .9})`; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } ctx.restore(); }
/* LOS EFECTOS DE LA PELEA (ver la cabecera) */
function peleaFxDN(t, P, o = {}) { if (!P) return; const k = o.k ?? 1;
  for (const id in P.de) { const S = P.de[id]; if (S.vuela && o.estelas !== false && typeof estelaTN === 'function') estelaTN(t, S.vuela.t0, S.vuela.a, S.vuela.b, { dur: S.vuela.dur, h: S.vuela.h }); if (S.aterriza != null) pelPolvoDN(t, S.aterriza, S.x, S.ys ?? 0, S.z, k); }
  for (const f of P.fx) { if (t < f.t0 || t - f.t0 > .9) continue;
    if (f.agua) { pelSalpicaDN(t, f.t0, f.x, f.y, f.z, f.k * k); if (!o.sinTexto) onoDN(f.txt, t, f.t0 + .04, f.x, f.y + 34 * f.k * k, f.z, { col: f.col ?? '#bfe6ff', k: 1.3 * f.k * k, dur: .8, bote: true, rot: -.1, sube: 10 }); continue; }
    if (typeof impactoTN === 'function') impactoTN(t, f.t0, f.x, f.y, f.z, f.k * k * PEL_DN.ESTRELLA, { txt: o.sinTexto ? '' : f.txt, col: f.col });
    else { pelEstrellaDN(t, f.t0, f.x, f.y, f.z, f.k * k); if (!o.sinTexto) onoDN(f.txt, t, f.t0 + .02, f.x, f.y + 30 * f.k * k, f.z, { col: f.col ?? '#ff5a3c', k: 1.3 * f.k * k, dur: .58 }); } } }

/* =========================== LOS BECARIOS =========================== */
const PEL_BEC_DN = { TONOS: [[200, 156, 100], [184, 140, 88], [212, 172, 120], [174, 128, 80], [218, 184, 134], [192, 148, 102], [166, 132, 98]],
  CORBATAS: [[70, 72, 86], [112, 42, 50], [44, 70, 112], [60, 98, 72], [126, 104, 44], [90, 60, 110], [70, 72, 86]],
  PARAGUAS: [[42, 42, 50], [72, 76, 88], [36, 48, 86], [112, 38, 46], [62, 82, 66]],
  CARAS: ['n', 'b', 'h', 'w', 'a', 'm', 'o'], spr: new Map(), par: [], caja: [], avion: null,
  CAJAS: [['....GG...', '...GgGG..', '.K.Gg.GK.', 'KcK.g.KcK', 'KCCCCCCCK', 'KCCAACCCK', 'KCCCCCCCK', 'KKKKKKKKK'],
    ['...KKK...', '.K.KWWK.K', 'KcKKWWKcK', 'KCCCCCCCK', 'KCCCAACCK', 'KCCCCCCCK', 'KKKKKKKKK'],
    ['.KK...KK.', 'KcK...KcK', 'KCKKKKKCK', 'KCCCCCCCK', 'KCCAACCCK', 'KCCCCCCCK', 'KKKKKKKKK']],
  AVION: ['K.....', 'KWK...', 'KWWWK.', 'KWWWWK', 'KKKKK.'] };
/* UN BECARIO: v (tono y corbata), alto (0…3 filas más de caja), cara (índice de CARAS: n normal, b parpadeo, h contento, w sorpresa, a enfado,
   m murmura —la boca ancha—, o grita), patas (0 | 1 la izquierda levantada | 2 la derecha), vida (ojos con brillo). En caché */
function pelBecSprDN(v, alto, cara, patas, vida, lean = 0) { lean = Math.max(-2, Math.min(2, lean | 0)); const key = (((((v * 4 + alto) * 8 + cara) * 3 + patas) * 2) + (vida ? 1 : 0)) * 5 + lean + 2; let c = PEL_BEC_DN.spr.get(key); if (c) return c;
  const E = ELENCO.becario, cn = PEL_BEC_DN.CARAS[cara] || 'n', g = E.frame({ blink: cn === 'b', happy: cn === 'h', wide: cn === 'w', angry: cn === 'a' || cn === 'o', legL: patas === 1, legR: patas === 2 }).map(r => r.slice());
  if (cn === 'm') { g[8][9] = 'K'; g[8][10] = 'K'; } if (cn === 'o') { g[7][9] = 'K'; g[7][10] = 'K'; g[8][9] = 'K'; g[8][10] = 'K'; }
  if (vida && cn !== 'b') for (const ex of [6, 12]) if (g[5] && g[5][ex] === 'K') g[5][ex] = 'T';
  for (let j = 0; j < alto; j++) g.splice(13, 0, g[13].slice());
  /* inclinado (lean, de −2 a 2: hacia atrás o hacia delante): las filas se corren, más cuanto más arriba (sin girar el sprite: girar en cada cuadro
     cuesta tres veces más en un Chromium sin GPU) */
  const M = 4; if (lean) { const n = g.length; for (let y = 0; y < n; y++) { const sh = Math.round(lean * 1.8 * (1 - y / (n - 4))), row = g[y]; g[y] = [...Array(M + Math.max(0, sh)).fill('.'), ...row, ...Array(M - Math.max(0, sh)).fill('.')].slice(0, row.length + 2 * M); if (sh < 0) g[y] = [...Array(M + sh).fill('.'), ...row, ...Array(M - sh).fill('.')]; } }
  const tono = PEL_BEC_DN.TONOS[v % 7], pal = { ...E.pal, C: tono, c: shc(tono, -.2), R: PEL_BEC_DN.CORBATAS[v % 7] }, w = g[0].length, h = g.length; c = mk(w, h); const x = c.getContext('2d'), im = x.createImageData(w, h);
  for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) { const col = pal[g[yy][xx]]; if (!col) continue; const q = (yy * w + xx) * 4; im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = 255; }
  x.putImageData(im, 0, 0); c.foot = E.foot + (lean ? M : 0); PEL_BEC_DN.spr.set(key, c); return c; }
/* el paraguas (22 × 9 celdas, la cúpula con sus varillas y el borde en ondas) de un color */
function pelParaguasDN(ci) { if (PEL_BEC_DN.par[ci]) return PEL_BEC_DN.par[ci]; const w = 22, h = 9, col = PEL_BEC_DN.PARAGUAS[ci % 5], dk = shc(col, -.4), lt = shc(col, .25), c = mk(w, h), g = c.getContext('2d');
  const den = (x, y) => { if (y < 1 || y > 7) return false; const dx = (x + .5 - 11) / 11, dy = (8 - y - .5) / 7.4; if (dx * dx + dy * dy > 1) return false; return !(y === 7 && x % 5 === 2); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let col2 = null; if (den(x, y)) { const ax = Math.abs(x + .5 - 11); col2 = (ax > 3.6 && ax < 4.6) || (ax > 8 && ax < 9) ? dk : y < 4 && x > 3 && x < 10 ? lt : col; }
    else if (den(x - 1, y) || den(x + 1, y) || den(x, y - 1) || den(x, y + 1)) col2 = PXK; if (col2) { g.fillStyle = cssc(col2); g.fillRect(x, y, 1, 1); } }
  g.fillStyle = cssc(PXK); g.fillRect(10, 0, 2, 1); return PEL_BEC_DN.par[ci] = c; }
/* la caja de cartón que llevan al brazo (con una planta, con folios, vacía) */
function pelCajaBecDN(i) { i = ((i % 3) + 3) % 3; if (PEL_BEC_DN.caja[i]) return PEL_BEC_DN.caja[i]; const G = PEL_BEC_DN.CAJAS[i], pal = { K: PXK, C: [196, 150, 96], c: [160, 118, 72], A: [228, 210, 160], G: [98, 164, 86], g: [64, 128, 70], W: [246, 246, 240] }, c = mk(G[0].length, G.length), g = c.getContext('2d');
  G.forEach((row, y) => [...row].forEach((ch, x) => { if (pal[ch]) { g.fillStyle = cssc(pal[ch]); g.fillRect(x, y, 1, 1); } })); return PEL_BEC_DN.caja[i] = c; }
function pelAvionManoDN() { if (PEL_BEC_DN.avion) return PEL_BEC_DN.avion; const G = PEL_BEC_DN.AVION, c = mk(G[0].length, G.length), g = c.getContext('2d'); G.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '.') return; g.fillStyle = ch === 'K' ? cssc(PXK) : 'rgb(246,246,240)'; g.fillRect(x, y, 1, 1); })); return PEL_BEC_DN.avion = c; }
/* el becario con lo que lleva (el paraguas por encima, con su mango hasta media caja; la caja de cartón al brazo, delante) en un solo lienzo:
   un drawImage por becario también bajo la lluvia. En caché, por sprite */
const PEL_COMP_DN = new WeakMap();
function pelBecCompDN(c, par, caja) { let M = PEL_COMP_DN.get(c); if (!M) PEL_COMP_DN.set(c, M = new Map()); const key = par * 4 + caja + 5; let o = M.get(key); if (o) return o;
  const F = c.foot, top = par >= 0 ? 10 : 0, B = caja >= 0 ? pelCajaBecDN(caja) : null, P = par >= 0 ? pelParaguasDN(par) : null, w = Math.max(c.width, F + 4 + (B ? B.width : 0), P ? F + 18 : 0), h = c.height + top;
  o = mk(w, h); const g = o.getContext('2d'); g.drawImage(c, 0, top);
  if (B) g.drawImage(B, F + 3, h - 5 - B.height);
  if (P) { g.fillStyle = cssc(PXK); g.fillRect(F + 6, top - 2, 1, Math.round(c.height * .55) + 2); g.drawImage(P, F + 6 - 11, top - 2 - P.height + 1); }
  o.foot = F; M.set(key, o); return o; }
/* los estados en una cadena ('andan+caja') → { andan: 1, caja: 1 } (en caché) */
function pelFlagsDN(s) { if (s && typeof s === 'object') return s; s = s || 'miran'; let F = PEL_DN.flags.get(s); if (F) return F; F = {}; for (const w of s.split(/[+ ,]+/)) if (w) F[w] = 1; PEL_DN.flags.set(s, F); return F; }
/* el instante en que sale el avión j (el mismo para avionesDN y para el becario que lo lanza) */
const pelLanzaDN = (j, t0, ventana, sem = 0) => t0 + ventana * hsh(j * .618 + sem * 3.1, 7.7);
/* LOS SITIOS: filas, escaleras y pasarelas, sitios sueltos y los que andan por un camino */
function pelPuestosDN(o, t = 0) { const L = []; let i = 0;
  for (const s of o.sitios || []) { const p = s.length > 2 ? s : [s[0], 0, s[1]]; L.push({ x: p[0], y: p[1], z: p[2], i: i++ }); }
  for (const F of o.filas || []) { const A = F.de || [F.x0 ?? -400, F.y ?? 0, F.z ?? 800], B = F.a || [F.x1 ?? 400, F.y ?? 0, F.z ?? 800], n = F.n ?? Math.max(1, Math.round(Math.hypot(B[0] - A[0], B[2] - A[2]) / (F.paso ?? 46)) + 1), capas = F.capas ?? 1, dc = F.dcapa || [23, 0, 40], jit = F.jit ?? 10;
    for (let c = 0; c < capas; c++) for (let j = 0; j < n; j++) { const u = n > 1 ? j / (n - 1) : .5, id = i++; L.push({ x: lerp(A[0], B[0], u) + dc[0] * (c % 2) + (hsh(id, 1.9) - .5) * jit, y: lerp(A[1], B[1], u) + dc[1] * c, z: lerp(A[2], B[2], u) + dc[2] * c + (hsh(id, 2.9) - .5) * jit * .6, i: id, fila: F }); } }
  const C = o.camino; if (C && C.pts && C.pts.length > 1) { const P = C.pts, Ls = [0]; for (let q = 1; q < P.length; q++) Ls.push(Ls[q - 1] + Math.hypot(P[q][0] - P[q - 1][0], P[q][1] - P[q - 1][1])); const tot = Ls[Ls.length - 1], n = C.n ?? 20, paso = C.paso ?? 70, vel = C.vel ?? 80, av = vel * Math.max(0, t - (C.t0 ?? 0));
    for (let j = 0; j < n; j++) { const id = i++; let d = (C.d0 ?? 0) - j * paso + av; const lim = C.fin === 'desaparece' ? tot : tot - j * paso * .9, anda = t > (C.t0 ?? 0) && d < lim; if (d > lim) { if (C.fin === 'desaparece') continue; d = lim; }
      let x, z, dx; if (d <= 0) { const a = P[0], b = P[1], l = Ls[1] || 1; x = a[0] + (b[0] - a[0]) / l * d; z = a[1] + (b[1] - a[1]) / l * d; dx = b[0] - a[0]; }
      else { let q = 1; while (q < Ls.length - 1 && Ls[q] < d) q++; const u = (d - Ls[q - 1]) / (Ls[q] - Ls[q - 1] || 1); x = lerp(P[q - 1][0], P[q][0], u); z = lerp(P[q - 1][1], P[q][1], u); dx = P[q][0] - P[q - 1][0]; }
      L.push({ x: x + (hsh(id, 1.9) - .5) * 8, y: C.y ?? 0, z, i: id, anda, d, flip: dx < 0 }); } }
  return L; }
/* lo que hace un becario en t: su sprite, dónde, hacia dónde, lo que lleva */
function pelBecDN(t, b, F, o, sem, nTot) { const i = b.i, h1 = hsh(i * 1.37 + sem * 17.1, 2.3), h2 = hsh(i * 2.71 + sem * 5.3, 4.1), h3 = hsh(i * .73 + sem, 6.7), v = Math.floor(h1 * 7) % 7, alto = Math.floor(h2 * 4) % 4, ph = h3 * 10;
  let x = b.x, y = b.y, z = b.z, flip = b.flip ?? h2 > .5, lean = 0, sy = 1, dy = 0, cara = 0, patas = 0, mano = false;
  const M = o.mira; if (M != null && !b.anda) { const mx = Array.isArray(M) ? M[0] : M; flip = mx < x; } const sg = flip ? -1 : 1;
  if (((t + ph) % (3.1 + h1 * 1.5)) < .12) cara = 1;
  if (F.sorpresa) cara = 3; if (F.alegres) cara = 2; if (F.enfado) cara = 4;
  if (F.murmuran) { cara = cara === 1 ? 1 : (Math.floor(t * 6 + ph * 3) % 3 ? 5 : 0); lean = Math.round(Math.sin(t * 2.6 + ph) * .7); }
  if (b.anda) { patas = Math.floor(b.d / 16) % 2 + 1; dy = 2.6 * Math.abs(Math.sin(b.d / 16 * PI)); }
  if (F.empujan) { lean = 2; x += sg * 5 * Math.max(0, Math.sin(t * 9 + ph)); patas = Math.floor(t * 6 + ph) % 2 + 1; cara = Math.floor(t * 3 + ph) % 3 ? 4 : 6; }
  if (F.alegres && h2 > .35) { const s = Math.abs(Math.sin(t * 5.5 + ph)); dy += 12 * s; if (s > .5) patas = 1 + (i % 2); }
  if (F.agachan) { sy = .84; cara = 1; }
  if (F.lanzan && o.aviones) { const A = o.aviones, N = A.n ?? 300, n = Math.max(1, nTot), ven = A.lanza ?? 3; let best = null;
    for (let j = i % n; j < N; j += n) { const e = t - pelLanzaDN(j, A.t0 ?? 0, ven, A.semilla ?? 0); if (e > -.6 && e < .35 && (best == null || Math.abs(e) < Math.abs(best))) best = e; }
    if (best != null) { if (best < -.35) mano = true; else if (best < 0) { mano = true; lean = -Math.round(2 * sm((best + .35) / .35)); } else { const u = best / .35; lean = Math.round(2 * Math.sin(u * PI)); dy += 4 * Math.sin(u * PI); cara = 2; } } }
  const par = F.paraguas ? Math.floor(h3 * 5) % 5 : -1, cj = F.caja ? Math.floor(h1 * 3) % 3 : -1, c0 = pelBecSprDN(v, alto, cara, patas, F.vida || (o.vida != null && h3 < o.vida), lean);
  return { c: par >= 0 || cj >= 0 ? pelBecCompDN(c0, par, cj) : c0, x, y: y + dy, y0: y, z, flip, rot: 0, sy, mano, alto0: c0.height, a: o.a ?? 1, sw: Math.round(Math.sin(t * 1.3 + ph) * .7) }; }
/* pinta un becario (sin save/restore de más: es lo que más se repite) */
function pelBecDibDN(D, k) { const c = D.c, z = D.z; if (z - CAM.z < 20) return; const cell = pxCell('becario', z, k), [fx, fy] = pxFoot(D.x, D.y, z), w = c.width * cell, h = c.height * cell;
  if (fx + w < -40 || fx - w > W + 40 || fy - h * 1.6 > H || fy + 4 * cell < 0) return;
  const X = Math.round(fx), Y = Math.round(fy), cx = (c.foot + .5) * cell, sg = D.flip ? -1 : 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = D.a;
  { const sy0 = D.y - D.y0 > .5 ? pxFoot(D.x, D.y0, z)[1] : fy, lift = clamp(1 - (D.y - D.y0) / 60), ws = Math.round(12 * (.6 + .4 * lift)) * cell; ctx.fillStyle = `rgba(46,30,40,${.26 * lift})`; ctx.fillRect(X - ws / 2, Math.round(sy0 - cell * .5), ws, cell * 2); }
  if (D.rot) { const py = Y - h * .4; ctx.setTransform(Math.cos(D.rot), Math.sin(D.rot), -Math.sin(D.rot), Math.cos(D.rot), X, py); ctx.translate(0, Y - py); } else ctx.setTransform(1, 0, 0, 1, X, Y);
  ctx.scale(sg, D.sy); ctx.drawImage(c, -cx, -h, w, h);
  if (D.mano) { const A = pelAvionManoDN(); ctx.drawImage(A, 1 * cell, -D.alto0 * cell - 3 * cell, A.width * cell, A.height * cell); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; T0(); }
/* LOS BECARIOS (ver la cabecera) */
function becariosDN(put_, t, o = {}) { const L = pelPuestosDN(o, t), sem = o.semilla ?? 0, k = o.k ?? 1, R = { n: 0, pos: L }, bl = o.blas, est = o.estado ?? 'miran', fnE = typeof est === 'function';
  if (bl) { if (typeof blasMT === 'function') blasMT(put_, t, bl.f || {}, bl.x, bl.z, bl.o || {}); else if (typeof vecTP === 'function') vecTP(put_, t, ELENCO.blas ? 'blas' : 'becario', bl.f || {}, bl.x, bl.z, bl.o || {}); }
  const lotes = o.lote ? new Map() : null;
  for (const b of L) { if (o.hueco && o.hueco(b.x, b.z, b.i)) continue; if (bl && Math.abs(b.x - bl.x) < 42 && Math.abs(b.z - bl.z) < 36 && Math.abs(b.y) < 20) continue; if (b.z - CAM.z < 20) continue;
    const D = pelBecDN(t, b, pelFlagsDN(fnE ? est(b.i, b, t) : est), o, sem, L.length); R.n++;
    if (lotes) { const key = b.fila || b; let q = lotes.get(key); if (!q) lotes.set(key, q = []); q.push(D); } else put_(D.z - .3, () => pelBecDibDN(D, k)); }
  if (lotes) for (const q of lotes.values()) { q.sort((a, b) => b.z - a.z); const zz = q.reduce((s, D) => Math.min(s, D.z), 1e9); put_(zz - .3, () => { for (const D of q) pelBecDibDN(D, k); }); }
  return R; }

/* =========================== LOS AVIONES DE PAPEL =========================== */
const PEL_AV_DN = { cols: null };
function pelAvColDN() { if (PEL_AV_DN.cols) return PEL_AV_DN.cols; const mk_ = c => Array.from({ length: 8 }, (_, i) => cssc(c.map(v => v * (.62 + i * .054)))); return PEL_AV_DN.cols = { blanco: mk_([250, 250, 244]), rosa: mk_([252, 176, 204]), borde: 'rgba(70,72,88,.55)' }; }
/* un avión de papel en el mundo: P (centro), H (hacia dónde va), roll (alabeo), L (largo, cm). Dos alas y la quilla, sombreadas según miren arriba */
function pelAvionDN(P, H, roll, L, rosa, A) { const hl = Math.hypot(H[0], H[1], H[2]) || 1, hx = H[0] / hl, hy = H[1] / hl, hz = H[2] / hl; let sx = -hz, sz = hx; const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl;
  const ux = -sz * hy, uy = sz * hx - sx * hz, uz = sx * hy, cr = Math.cos(roll), sr = Math.sin(roll), Sx = sx * cr + ux * sr, Sy = uy * sr, Sz = sz * cr + uz * sr, Ux = ux * cr - sx * sr, Uy = uy * cr, Uz = uz * cr - sz * sr, Wd = L * .72;
  const q = (a, b, c) => { const z = P[2] + c; return z - CAM.z < 20 ? null : PJ(P[0] + a, -(P[1] + b), z); };
  const n = q(hx * L * .5, hy * L * .5, hz * L * .5), tc = q(-hx * L * .5, -hy * L * .5, -hz * L * .5), wl = q(-hx * L * .5 + Sx * Wd * .5 + Ux * Wd * .1, -hy * L * .5 + Sy * Wd * .5 + Uy * Wd * .1, -hz * L * .5 + Sz * Wd * .5 + Uz * Wd * .1),
    wr = q(-hx * L * .5 - Sx * Wd * .5 + Ux * Wd * .1, -hy * L * .5 - Sy * Wd * .5 + Uy * Wd * .1, -hz * L * .5 - Sz * Wd * .5 + Uz * Wd * .1), kl = q(-hx * L * .3 - Ux * Wd * .26, -hy * L * .3 - Uy * Wd * .26, -hz * L * .3 - Uz * Wd * .26);
  if (!n || !tc || !wl || !wr || !kl) return; const C = pelAvColDN(), pal = rosa ? C.rosa : C.blanco, lv = Math.min(7, Math.max(0, Math.round((.45 + .55 * Math.abs(Uy)) * 7)));
  if (A < 1) ctx.globalAlpha = A; const tri = (a, b, c, col) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  tri(n, tc, kl, pal[Math.max(0, lv - 4)]); tri(n, tc, wl, pal[lv]); tri(n, tc, wr, pal[Math.max(0, lv - 2)]);
  ctx.strokeStyle = C.borde; ctx.lineWidth = Math.max(.5 / U, .6 * PS(P[2])); ctx.beginPath(); ctx.moveTo(wl[0], wl[1]); ctx.lineTo(n[0], n[1]); ctx.lineTo(wr[0], wr[1]); ctx.moveTo(n[0], n[1]); ctx.lineTo(tc[0], tc[1]); ctx.stroke(); if (A < 1) ctx.globalAlpha = 1; }
/* LOS AVIONES (ver la cabecera) */
function avionesDN(t, t0, o = {}) { const e0 = t - t0, R = { volando: 0, posados: 0 }; if (e0 < 0) return R; const n = o.n ?? 300, sem = o.semilla ?? 0, k = o.k ?? 1, Lc = 30 * k, ven = o.lanza ?? 3, vb = o.vuelo ?? 1.9, fin = o.fin ?? 'cae', suelo = o.suelo ?? 0, rosa = o.rosa ?? .12;
  const src = o.desde || (o.becarios ? pelPuestosDN(o.becarios, t).map(p => [p.x, p.y + 64 * (o.becarios.k ?? 1), p.z - 6]) : [[0, 80, 600]]), Hc = o.hacia || [0, 150, 900], rad = o.radio ?? 180, L = [];
  for (let j = 0; j < n; j++) { const tl = pelLanzaDN(j, t0, ven, sem), e = t - tl; if (e < 0) continue; const P0 = src[j % src.length], a = hsh(j, 1.1 + sem), b = hsh(j, 2.3 + sem), c = hsh(j, 3.7 + sem);
    const T = [Hc[0] + Math.cos(a * TAU) * rad * Math.sqrt(b), Hc[1] + (c - .5) * 80, Hc[2] + Math.sin(a * TAU) * rad * .6 * Math.sqrt(b)], dur = vb * (.75 + .5 * hsh(j, 4.4)), rs = hsh(j, 5.9) < rosa;
    let P, H, roll;
    if (e < dur) { const u = e / dur, C1 = [(P0[0] + T[0]) / 2 + (hsh(j, 6.1) - .5) * 240, Math.max(P0[1], T[1]) + 120 + 110 * hsh(j, 6.7), (P0[2] + T[2]) / 2], m = 1 - u;
      P = [m * m * P0[0] + 2 * m * u * C1[0] + u * u * T[0], m * m * P0[1] + 2 * m * u * C1[1] + u * u * T[1], m * m * P0[2] + 2 * m * u * C1[2] + u * u * T[2]];
      H = [2 * m * (C1[0] - P0[0]) + 2 * u * (T[0] - C1[0]), 2 * m * (C1[1] - P0[1]) + 2 * u * (T[1] - C1[1]), 2 * m * (C1[2] - P0[2]) + 2 * u * (T[2] - C1[2])]; roll = .5 * Math.sin(u * PI * 2 + j) + (H[0] > 0 ? -.2 : .2); R.volando++; }
    else { const r = e - dur, H1 = [2 * (T[0] - (P0[0] + T[0]) / 2), 0, 2 * (T[2] - (P0[2] + T[2]) / 2)], hl = Math.hypot(H1[0], H1[2]) || 1, hx = H1[0] / hl, hz = H1[2] / hl;
      if (fin === 'pasa') { if (r > 1.6) continue; P = [T[0] + hx * r * 260, T[1] - r * r * 20, T[2] + hz * r * 260]; H = [hx, -.1 * r, hz]; roll = .3 * Math.sin(r * 4 + j); R.volando++; L.push([P, H, roll, rs, 1 - sm(clamp((r - 1) / .6))]); continue; }
      if (fin === 'vuelan') { const an = r * (.8 + .5 * hsh(j, 7.2)) * (hsh(j, 7.9) < .5 ? -1 : 1) + a * TAU, rr = rad * (.4 + .6 * b); P = [Hc[0] + Math.cos(an) * rr, Hc[1] + (c - .5) * 80 + 14 * Math.sin(r * 2 + j), Hc[2] + Math.sin(an) * rr * .6]; H = [-Math.sin(an), .02, Math.cos(an) * .6]; roll = .5; R.volando++; L.push([P, H, roll, rs, 1]); continue; }
      const gd = Math.max(.6, (T[1] - suelo) / 70); if (r < gd) { const u = r / gd; P = [T[0] + hx * u * 90 + Math.sin(u * PI * 3 + j) * 26, lerp(T[1], suelo + 2, u), T[2] + hz * u * 60]; H = [hx + Math.cos(u * PI * 3 + j) * .8, -.35, hz]; roll = .7 * Math.sin(u * PI * 3 + j); R.volando++; }
      else { if (o.posados === false) continue; P = [T[0] + hx * 90 + Math.sin(PI * 3 + j) * 26, suelo + .6, T[2] + hz * 60]; H = [hx, 0, hz]; roll = 0; R.posados++; L.push([P, H, roll, rs, 1, 1]); continue; } }
    L.push([P, H, roll, rs, 1]); }
  const dib = q => { if (q[5]) { const s = Lc * .5, hx = q[1][0], hz = q[1][2], A = poly3([[q[0][0] + hx * s, -q[0][1], q[0][2] + hz * s], [q[0][0] - hx * s - hz * s * .7, -q[0][1], q[0][2] - hz * s + hx * s * .7], [q[0][0] - hx * s + hz * s * .7, -q[0][1], q[0][2] - hz * s - hx * s * .7]]); if (A) { ctx.fillStyle = q[3] ? 'rgb(226,166,188)' : 'rgb(226,226,220)'; ctx.fill(A); } return; } pelAvionDN(q[0], q[1], q[2], Lc, q[3], q[4]); };
  if (o.put_) for (const q of L) o.put_(q[0][2], () => dib(q)); else { L.sort((p, q) => q[0][2] - p[0][2]); for (const q of L) dib(q); }
  return R; }

/* =========================== EL CAMIÓN DE SINERGIA =========================== */
/* las medidas en cm, a lo largo (u: hacia la cabina), a lo alto (v) y a lo ancho (w: + al fondo): la caja de carga de U0 a U1, la cabina de UC0
   a UC1, el piso de la caja a PISO, media anchura AN; ruedas de radio R en los ejes RU; el borde de la caja y la barandilla */
const PEL_CAM_DN = { U0: -330, U1: 120, UC0: 126, UC1: 312, PISO: 118, AN: 110, R: 44, RU: [-232, 236], BORDE: 8, BARANDA: 74,
  COL: { cuerpo: [132, 136, 146], osc: [96, 100, 110], claro: [176, 180, 188], chasis: [44, 46, 52], cristal: [70, 88, 108], goma: [26, 26, 30], llanta: [160, 162, 170], piso: [118, 112, 102], tubo: [54, 56, 62] },
  CAJAS: [[-290, 52, 0, 'TEO (ORIGINAL)'], [-290, 52, 1, 'ANSELMO (ORIGINAL)'], [-228, 54, 0, 'CARMEN (ORIGINAL)'], [-300, -44, 0, 'MATEO (ORIGINAL)'], [-166, 58, 0, 'LUCÍA (ORIGINAL)'],
    [-104, 60, 0, 'NORA (ORIGINAL)'], [-104, 60, 1, 'TETERA (ORIGINAL)'], [-40, 56, 0, 'IVÁN (ORIGINAL)'], [56, 56, 0, 'INÉS (ORIGINAL)']],
  ROSA: { u: 56, w: -36, nivel: 1 }, tex: {} };
/* el costado (bajo el piso de la caja) con su rótulo, y la puerta de la cabina: una vez */
function pelCamTexDN() { const X = PEL_CAM_DN.tex; if (X.costado) return X; const C = PEL_CAM_DN.COL;
  { const w = 450, h = 56, T = tex(w, h, 4), g = T.g; g.fillStyle = cssc(C.cuerpo); g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(0, 4 + i * 14, w, 1.2); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, 5.2 + i * 14, w, .8); }
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h - 3, w, 3); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, 0, w, 1.5);
    g.fillStyle = 'rgb(236,238,242)'; g.fillRect(70, 10, 300, 34); g.strokeStyle = 'rgb(54,56,66)'; g.lineWidth = 1.4; g.strokeRect(71, 11, 298, 32);
    g.fillStyle = 'rgb(40,42,52)'; g.font = '30px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ARCHIVO GENERAL · REJILLA', 220, 28.5, 284);
    g.fillStyle = 'rgb(60,62,74)'; g.fillRect(390, 16, 20, 20); g.fillStyle = 'rgb(236,238,242)'; g.fillRect(394, 20, 5, 5); g.fillRect(401, 27, 5, 5); g.font = '700 7px "Space Mono", monospace'; g.fillStyle = 'rgb(30,32,40)'; g.fillText('SINERGIA', 400, 44);
    for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(30,30,36,.5)'; g.beginPath(); g.arc(8 + i * 54, 6, 1, 0, TAU); g.fill(); }
    X.costado = T; }
  /* la cabina de lado, con la ventanilla hacia el morro: der (la cabina mira a la derecha) o no */
  for (const der of [true, false]) { const w = 186, h = 240, T = tex(w, h, 3), g = T.g, wx = der ? 56 : 30; g.fillStyle = cssc(C.cuerpo); g.fillRect(0, 0, w, h); g.fillStyle = cssc(C.osc); g.fillRect(0, h - 40, w, 40); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, h - 40, w, 2);
    g.strokeStyle = 'rgba(40,42,50,.75)'; g.lineWidth = 1.6; g.strokeRect(wx - 6, 18, 112, 178); g.fillStyle = cssc(C.cristal); g.fillRect(wx, 24, 100, 64); const gr = g.createLinearGradient(wx, 24, wx + 100, 88); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(.45, 'rgba(255,255,255,0)'); gr.addColorStop(.6, 'rgba(255,255,255,.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(wx, 24, 100, 64);
    g.fillStyle = 'rgb(40,42,50)'; g.fillRect(der ? wx - 2 : wx + 80, 110, 18, 5); g.fillStyle = 'rgb(236,238,242)'; g.font = '16px "Bebas Neue", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SINERGIA S.A.', wx + 50, 140); g.font = '700 9px "Space Mono", monospace'; g.fillText('Nº 3 · REJILLA', wx + 50, 158);
    g.fillStyle = 'rgb(214,170,60)'; g.fillRect(der ? w - 14 : 4, 30, 10, 12); g.fillStyle = 'rgb(54,56,62)'; g.fillRect(wx + 30, 196, 40, 6); X[der ? 'cabinaD' : 'cabinaI'] = T; X.ventana = [wx, wx + 100, 24, 88]; }
  return X; }
if (typeof LOAD_MO !== 'undefined') LOAD_MO.push(['Cargando el camión de Sinergia…', () => pelCamTexDN()]);
/* la postura del camión en t: el bote, el derrape (giro sobre la vertical), el cabeceo al frenar, las ruedas; y R */
function camionPisoDN(t, x, z, o = {}) { const K = PEL_CAM_DN, fl = o.flip ? -1 : 1, anda = o.anda ?? 0, Da = o.derrapa, Fr = o.frena;
  let yaw = 0, pitch = 0, tiembla = 0, bloq = null;
  if (Da != null && t >= Da) { const e = t - Da, Y = o.derrapaAng ?? .2; yaw = fl * Y * (e < .5 ? sm(e / .5) : 1 - .65 * sm(clamp((e - .5) / .9))); tiembla = e < 1.4 ? (1 - e / 1.4) : 0; bloq = Da; }
  if (Fr != null && t >= Fr) { const e = t - Fr; pitch = e < .35 ? .032 * sm(e / .35) : .032 * Math.exp(-(e - .35) * 3.5) * Math.cos((e - .35) * 8.5); if (bloq == null || Fr < bloq) bloq = Fr; tiembla = Math.max(tiembla, e < .6 ? .6 * (1 - e / .6) : 0); }
  const mov = clamp(anda / 260, 0, 1.3), bote = mov * (Math.sin(t * 15.7) * 1.1 + Math.sin(t * 6.1 + 1) * .9) + tiembla * Math.sin(t * 47) * 1.6, rec = o.recorrido ?? anda * (bloq != null ? Math.min(t, bloq) : t), ang = rec / K.R * fl;
  const cy = Math.cos(yaw), sy = Math.sin(yaw), W3 = (u, v, w) => { const uu = u * fl; return [x + uu * cy - w * sy, -(v + bote - u * pitch), z + uu * sy + w * cy]; };
  const en = (u, w) => { const p = W3(u, K.PISO, w); return [p[0], -p[1], p[2]]; };
  const tc = Fr != null && t >= Fr ? 9 * sm(clamp((t - Fr) / .3)) - 3 * sm(clamp((t - Fr - .3) / .5)) : 0;
  return { fl, yaw, pitch, bote, ang, W3, en, suelo: K.PISO + bote, u0: K.U0 + 14, u1: K.U1 - 8, w0: -K.AN + 14, w1: K.AN - 14, desliza: tc, mov, bloq, palanca: en(K.U1 - 6, -K.AN + 18).map((v, i) => i === 1 ? v + 64 : v) }; }
/* una cara plana del camión (cuatro esquinas locales) */
function pelCaraDN(R, pts, col) { const P = poly3(pts.map(p => R.W3(p[0], p[1], p[2]))); if (P) { ctx.fillStyle = typeof col === 'string' ? col : cssc(col); ctx.fill(P); } return P; }
/* una caja del camión: cara de delante (w0) siempre; la de arriba, la de detrás de la caja y la de delante de la cabina si la cámara las ve */
function pelCajaCamDN(R, u0, u1, v0, v1, w0, w1, C, o = {}) { const cam = [CAM.x, CAM.y, CAM.z], vis = (pc, n) => (cam[0] - pc[0]) * n[0] + (cam[1] - pc[1]) * n[1] + (cam[2] - pc[2]) * n[2] > 0, fl = R.fl, cy = Math.cos(R.yaw), sy = Math.sin(R.yaw);
  const nU = [fl * cy, 0, fl * sy], nW = [-sy, 0, cy], um = (u0 + u1) / 2, vm = (v0 + v1) / 2, wm = (w0 + w1) / 2;
  if (vis(R.W3(u1, vm, wm), nU)) pelCaraDN(R, [[u1, v0, w0], [u1, v0, w1], [u1, v1, w1], [u1, v1, w0]], C.d ?? shc(C.f, -.18));
  if (vis(R.W3(u0, vm, wm), nU.map(v => -v))) pelCaraDN(R, [[u0, v0, w0], [u0, v0, w1], [u0, v1, w1], [u0, v1, w0]], C.d ?? shc(C.f, -.18));
  if (C.t && CAM.y < -(v1 + R.bote)) pelCaraDN(R, [[u0, v1, w0], [u1, v1, w0], [u1, v1, w1], [u0, v1, w1]], C.t);
  if (vis(R.W3(um, vm, w0), nW.map(v => -v)) && !o.sinFrente) return pelCaraDN(R, [[u0, v0, w0], [u1, v0, w0], [u1, v1, w0], [u0, v1, w0]], C.f); return null; }
/* un panel con textura en la cara de delante (w), por tiras, leyéndose siempre de izquierda a derecha */
function pelPanelDN(R, T, ua, ub, vb, vt, w, n = 8) { for (let i = 0; i < n; i++) { const f0 = i / n, f1 = (i + 1) / n, uA = R.fl > 0 ? lerp(ua, ub, f0) : lerp(ub, ua, f0), uB = R.fl > 0 ? lerp(ua, ub, f1) : lerp(ub, ua, f1), A = R.W3(uA, vt, w), B = R.W3(uB, vt, w), Cc = R.W3(uA, vb, w);
    if (A[2] - CAM.z < 12 || B[2] - CAM.z < 12) continue; texStrip(T, f0, f1, 0, 1, PJ(...A), PJ(...B), PJ(...Cc)); } }
/* una rueda en el costado de delante: la goma, la llanta con sus tuercas que giran (o paradas, si está bloqueada) y el guardabarros */
function pelRuedaDN(R, u, w, t, lejos) { const K = PEL_CAM_DN, C = K.COL, c = R.W3(u, K.R, w), p = PJ(...c), s = PS(c[2]); if (c[2] - CAM.z < 20) return; const r = K.R * s, rx = r * Math.max(.25, Math.abs(Math.cos(R.yaw)));
  ctx.fillStyle = cssc(C.goma); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, r, 0, 0, TAU); ctx.fill(); if (lejos) return;
  ctx.fillStyle = cssc(C.llanta); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx * .56, r * .56, 0, 0, TAU); ctx.fill(); ctx.fillStyle = cssc(shc(C.llanta, -.35)); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx * .2, r * .2, 0, 0, TAU); ctx.fill();
  const borr = R.mov > .6 && R.bloq == null; ctx.fillStyle = 'rgb(60,62,70)'; for (let i = 0; i < 6; i++) { const an = R.ang + i * TAU / 6; ctx.globalAlpha = borr ? .35 : 1; ctx.beginPath(); ctx.ellipse(p[0] + Math.cos(an) * rx * .38, p[1] + Math.sin(an) * r * .38, Math.max(.6 / U, rx * .07), Math.max(.6 / U, r * .07), 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  if (borr) { ctx.strokeStyle = 'rgba(200,202,210,.5)'; ctx.lineWidth = Math.max(.6 / U, r * .05); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx * .42, r * .42, 0, R.ang, R.ang + 2.2); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = Math.max(.6 / U, r * .08); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx * .86, r * .86, 0, PI * 1.1, PI * 1.5); ctx.stroke();
  const g0 = PJ(...R.W3(u - K.R * 1.15, K.R * 1.02, w - 1)), g1 = PJ(...R.W3(u + K.R * 1.15, K.R * 1.02, w - 1)), gt = PJ(...R.W3(u, K.R * 1.38, w - 1)); ctx.strokeStyle = cssc(C.chasis); ctx.lineWidth = Math.max(1 / U, 5 * s); ctx.beginPath(); ctx.moveTo(g0[0], g0[1]); ctx.quadraticCurveTo(gt[0], gt[1] - (g0[1] - gt[1]) * .9, g1[0], g1[1]); ctx.stroke(); }
/* la barandilla de un lado (w): los postes y el pasamanos */
function pelBarandaDN(R, w, u0, u1, n) { const K = PEL_CAM_DN, v0 = K.PISO + K.BORDE, v1 = K.PISO + K.BARANDA, s = PS(R.W3((u0 + u1) / 2, v1, w)[2]); ctx.strokeStyle = cssc(K.COL.tubo); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(.8 / U, 3.2 * s); ctx.beginPath();
  for (let i = 0; i <= n; i++) { const u = lerp(u0, u1, i / n), a = PJ(...R.W3(u, v0, w)), b = PJ(...R.W3(u, v1, w)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  const a = PJ(...R.W3(u0, v1, w)), b = PJ(...R.W3(u1, v1, w)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = Math.max(.5 / U, 1.1 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1] - 1.2 * s); ctx.lineTo(b[0], b[1] - 1.2 * s); ctx.stroke(); ctx.lineCap = 'butt'; }
/* EL CAMIÓN (ver la cabecera) */
function camionDN(t, x, z, o = {}) { const K = PEL_CAM_DN, C = K.COL, R = camionPisoDN(t, x, z, o), X = pelCamTexDN(), ext = o.put_, lista = ext ? null : [], P = ext || ((zz, f) => lista.push([zz, f])), zF = z + K.AN + 6, zN = z - K.AN - 6, AN = K.AN;
  const cabX = R.W3((K.UC0 + K.UC1) / 2, 100, 0)[0], cabPrimero = R.fl > 0 ? CAM.x < cabX : CAM.x > cabX;
  /* 1 · la sombra en el suelo, las ruedas de detrás y el chasis */
  P(zF + 4, () => { const P0 = poly3([R.W3(K.U0 - 10, 0, -AN - 18), R.W3(K.UC1 + 10, 0, -AN - 18), R.W3(K.UC1 + 30, 0, AN + 30), R.W3(K.U0 + 10, 0, AN + 30)].map(p => [p[0], -.3, p[2]])); if (P0) { ctx.fillStyle = 'rgba(24,24,32,.34)'; ctx.fill(P0); }
    for (const u of K.RU) pelRuedaDN(R, u, AN - 6, t, true);
    pelCajaCamDN(R, K.U0 + 10, K.UC1 - 10, 30, 62, -AN + 22, AN - 22, { f: C.chasis, t: C.chasis }); });
  /* 2 · el piso de la caja, el borde y la barandilla de detrás */
  P(zF + 2, () => { pelCaraDN(R, [[K.U0, K.PISO, -AN], [K.U1, K.PISO, -AN], [K.U1, K.PISO, AN], [K.U0, K.PISO, AN]], C.piso);
    if (CAM.y < -(K.PISO + R.bote)) { ctx.strokeStyle = 'rgba(60,54,46,.35)'; ctx.lineWidth = Math.max(.5 / U, .8 * PS(z)); ctx.beginPath(); for (let i = 1; i < 8; i++) { const w = -AN + i * 2 * AN / 8, a = PJ(...R.W3(K.U0, K.PISO + .1, w)), b = PJ(...R.W3(K.U1, K.PISO + .1, w)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); } ctx.stroke(); }
    pelCajaCamDN(R, K.U0, K.U1, K.PISO, K.PISO + K.BORDE, AN - 4, AN, { f: C.cuerpo, t: C.claro }); pelBarandaDN(R, AN - 2, K.U0, K.U1, 6);
    pelCajaCamDN(R, K.U0, K.U0 + 4, K.PISO, K.PISO + K.BORDE, -AN, AN, { f: C.cuerpo, t: C.claro, d: C.osc }); });
  /* 3 · la cabina (antes o después de la caja de carga, según de qué lado mire la cámara) */
  P(cabPrimero ? zF + 1 : zN - 3, () => { const u0 = K.UC0, u1 = K.UC1, F = pelCajaCamDN(R, u0, u1, 46, 292, -AN + 4, AN - 4, { f: C.cuerpo, t: C.claro, d: C.osc }, { sinFrente: true });
    pelPanelDN(R, R.fl > 0 ? X.cabinaD : X.cabinaI, u0, u1, 46, 292, -AN + 4, 6);
    /* el conductor: un becario gris detrás del cristal de la ventanilla (186 cm de panel: la ventanilla, de V[0] a V[1] desde la izquierda de la pantalla) */
    if (o.conductor !== false && ELENCO.becario) { const V = X.ventana, uL = f => R.fl > 0 ? u0 + f : u1 - f, vT = 292 - V[2] * (246 / 240), vB = 292 - V[3] * (246 / 240), p = R.W3(uL((V[0] + V[1]) / 2 + 6), vB - 6, -AN + 12);
      if (p[2] - CAM.z > 20) { const c = pelBecSprDN(1, 0, Math.floor(t / 3.7) % 5 ? 0 : 1, 0, false), cell = Math.max(1, Math.round(3.3 * .9 * PS(p[2]) * U)), q = toPx(PJ(...p)), a = toPx(PJ(...R.W3(uL(V[0]), vT, -AN + 3))), b = toPx(PJ(...R.W3(uL(V[1]), vB, -AN + 3)));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), b[1] - a[1]); ctx.clip(); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = .7; ctx.translate(Math.round(q[0]), Math.round(q[1]) + c.height * cell * .55); ctx.scale(R.fl, 1); ctx.drawImage(c, -(c.foot + .5) * cell, -c.height * cell, c.width * cell, c.height * cell); ctx.restore(); T0(); } }
    /* el morro: parachoques, faros y la rejilla (se ve si la cámara está por delante) */
    { const cam = CAM.x, fx = R.W3(u1, 100, 0)[0]; if ((R.fl > 0 && cam > fx) || (R.fl < 0 && cam < fx)) { pelCaraDN(R, [[u1 + .2, 70, -AN + 14], [u1 + .2, 70, AN - 14], [u1 + .2, 120, AN - 14], [u1 + .2, 120, -AN + 14]], 'rgb(70,72,80)'); for (const w of [-AN + 26, AN - 26]) pelCaraDN(R, [[u1 + .4, 96, w - 12], [u1 + .4, 96, w + 12], [u1 + .4, 112, w + 12], [u1 + .4, 112, w - 12]], 'rgb(236,232,206)'); } }
    pelCajaCamDN(R, u1 - 6, u1 + 8, 34, 58, -AN, AN, { f: C.chasis, t: C.chasis });
    /* el tubo de escape, detrás de la cabina, y su humo hacia atrás */
    { const ex = K.UC0 + 8, a = PJ(...R.W3(ex, 150, -AN + 16)), b = PJ(...R.W3(ex, 316, -AN + 16)), s = PS(z); ctx.strokeStyle = cssc(C.tubo); ctx.lineWidth = Math.max(1 / U, 7 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      if (o.humo !== false && (R.mov > .05 || (o.ralenti ?? true))) for (let i = 0; i < 6; i++) { const ag = ((t * 1.4 + i / 6) % 1), p = R.W3(ex - ag * (30 + 260 * R.mov), 320 + ag * (40 - 20 * Math.min(1, R.mov)), -AN + 16), q = PJ(...p), r = (5 + ag * 16) * PS(p[2]); ctx.fillStyle = `rgba(120,122,132,${.22 * (1 - ag) * Math.min(1, .35 + R.mov)})`; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); } } });
  /* 4 · la carga: las cajas de ARCHIVO (y la de ROSA MIJARES, que tiembla) */
  const kc = o.kCajas ?? 1, cajas = o.cajas === false ? [] : (o.cajas || K.CAJAS), RS = o.rosa === false ? null : { ...K.ROSA, ...(o.rosa || {}) };
  const caja = (u, w, nivel, etq, extra) => { const p = R.en(u + R.desliza, w), Y = p[1] + nivel * 52 * kc; P(p[2] - 26 * kc, () => { if (typeof cajaArchivoDN === 'function') cajaArchivoDN(t, p[0], Y, p[2], { k: kc, etiqueta: etq, sombra: false, ...(extra || {}) }); else if (typeof cajaArchivo === 'function') cajaArchivo(t, p[0], Y, p[2], { shake: extra && extra.dentro ? 1 : 0 }); }); return { x: p[0], y: Y, z: p[2], boca: [p[0], Y + 52 * kc, p[2]] }; };
  for (const [u, w, nv, etq] of cajas) caja(u, w, nv, etq);
  if (RS) { for (let n = 0; n < (RS.nivel ?? 1); n++) caja(RS.u, RS.w, n, 'ANSELMO (ORIGINAL)'); R.rosa = caja(RS.u, RS.w, RS.nivel ?? 1, 'ROSA MIJARES (ORIGINAL)', { dentro: RS.dentro ?? (RS.abre == null || t < RS.abre), quien: 'rosa', abre: RS.abre, asoma: RS.asoma ?? 'mano' }); }
  /* 5 · lo que va encima (los luchadores) */
  if (o.items) o.items(P, t, R);
  /* 6 · el freno de mano, el borde y la barandilla de delante, el costado con el rótulo, las ruedas de delante */
  P(zN - 1, () => { const pu = K.U1 - 6, pw = -AN + 18, b0 = R.en(pu, pw), an = -R.fl * (.15 + 1.1 * clamp(o.palanca ?? 0)), L = 62, top = [b0[0] + Math.sin(an) * L * .5, b0[1] + Math.cos(an) * L, b0[2]], a = PJ(b0[0], -b0[1], b0[2]), b = PJ(top[0], -top[1], top[2]), s = PS(b0[2]);
    ctx.strokeStyle = 'rgb(40,40,46)'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1 / U, 3.4 * s); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = 'butt'; ctx.fillStyle = 'rgb(196,44,46)'; ctx.beginPath(); ctx.arc(b[0], b[1], 5 * s, 0, TAU); ctx.fill(); R.palanca = top; });
  P(zN - 2, () => { pelCajaCamDN(R, K.U0, K.U1, K.PISO, K.PISO + K.BORDE, -AN, -AN + 4, { f: C.cuerpo, t: C.claro, d: C.osc }); pelBarandaDN(R, -AN + 2, K.U0, K.U1, 6);
    pelCajaCamDN(R, K.U0, K.U1, 62, K.PISO, -AN, AN, { f: C.cuerpo, d: C.osc }, { sinFrente: true }); pelPanelDN(R, X.costado, K.U0, K.U1, 62, K.PISO, -AN, 10);
    for (const u of K.RU) pelRuedaDN(R, u, -AN - 4, t, false);
    /* el humo de goma al derrapar */
    if (o.derrapa != null) { const e = t - o.derrapa; if (e > 0 && e < 2.4) for (let i = 0; i < 10; i++) { const ag = ((e * 1.6 + i / 10) % 1), born = e - ag / 1.6; if (born < 0 || born > 1.3) continue; const p = R.W3(K.RU[0] + (hsh(i, 2) - .5) * 40 - R.fl * ag * 80, 10 + ag * 70, -AN - 10 + hsh(i, 3) * 30), q = PJ(...p), r = (12 + ag * 46) * PS(p[2]); ctx.fillStyle = `rgba(214,214,218,${.45 * (1 - ag)})`; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); } } });
  if (!ext) { lista.sort((a, b) => b[0] - a[0]); for (const [, f] of lista) { f(); T0(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; } }
  return R; }

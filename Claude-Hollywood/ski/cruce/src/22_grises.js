/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · LOS SKI GRISES (KC1)
   Copias de papel de SKI que saca el Gran Escáner: el cuadro de verdad del rig de SKI (ELENCO.ski4, el mismo esqueleto y las mismas poses),
   con lo que lleva en el especial (Ganga, los parches de skiEstadoSK), pasado a fotocopia: gris de tóner con el contraste de más, rayas
   de tóner cada cuatro filas, grano, motas que se salen y el canto blanco del folio por fuera. DONDE SKI LLEVA ÉTER LA COPIA TIENE UN
   AGUJERO (el éter no se copia): el pecho, el antebrazo y la mano de la espada, los dos hombros y el pie izquierdo. Por el agujero se ve
   el fondo; su borde es papel recortado (un canto blanco, mordido aquí y allá). Sin pie izquierdo, andan a la pata coja.
   Los píxeles de éter son los de su paleta ('E' negro, 'e' morado, 'q' reflejo, 'u' sombra: REP_PAL_SKI_SK / SKI_PAL): son agujero, y el
   contorno que solo bordeaba éter, también. La raja de la máscara (una 'E' metida en la máscara) se queda.
   Llevan Ganga en la vaina (manos libres: con una buscan; la otra es un agujero).

   TODO SE HORNEA UNA VEZ por (pose, defecto) y se guarda (GRI_CR.lz); pintar uno es un drawImage. Cuarenta en un plano: ver la hoja.
   Nada de ctx.filter; todo es función de t (o de o.u); nada guarda estado entre cuadros.

   EN EL MUNDO (se llaman DENTRO del pon de un decorado; y es la altura en cm, hacia arriba; miran a la derecha con dir 1):
   · grisCR(put_, t, x, z, o) · UNO. o.anim (de serie 'quieto'):
       'quieto'    de pie sobre la pierna buena, se balancea (no tiene en qué apoyar la otra)
       'cojea'     a la pata coja, saltitos con las manos por delante, buscando. o.t0 (fase), o.v (cm/s que avanza: de serie 0, en el sitio;
                   el avance va a saltos, solo en el aire), o.alto (cm del saltito, 9). Un saltito cada GRI_CR.SALTO s: aterriza en
                   t0 + n·SALTO (el «tap» de papel)
       'cae'       (o.u 0…1; cómodo en 1,6 s) el primero: un saltito, aterriza torcido, se tambalea y se cae de bruces, plano, con un rebote
       'gira'      (o.u 0…1; .4 s) gira la cabeza hacia atrás (los doce a la vez: dales la misma u)
       'agarra'    (o.u 0…1) alarga la mano buena y agarra (hasta .35), luego tira a tirones. R.mano: la mano, para anclarle el brazo de SKI.
                   Para que la mano caiga en un punto: x = punto[0] − dir·GRI_CR.AGARRE[0]·k, y la altura de la mano es GRI_CR.AGARRE[1]·k
       'empujado'  (o.u 0…1; .6 s) le empujan: se echa atrás, retrocede a saltos o.dist cm (60) y recupera, tambaleándose
       'vuela'     (o.u 0…1; .9 s) sale despedido (un ala, una patada): arco de o.lejos cm (300) y o.alto (110) hacia o.hacia (−dir de serie),
                   dando vueltas como un papel. Acaba con los pies en R.cae = [x, 0, z]: ahí, el chof
       'chof'      (o.u 0…1; 1,8 s) SE DESHACE EN LA LLUVIA: se ablanda y se encoge, la tinta se corre hacia abajo y gotea, se dobla y queda una
                   pasta de papel en el suelo (con u ≥ 1 la pasta se queda)
       'blanco'    (o.u 0…1; 1,2 s) SE QUEDA EN BLANCO: se le va el tóner de arriba abajo (una raya de luz baja por él); con 1 es un recorte
                   blanco con el canto
       'dobla'     (o.u 0…1; 1,4 s) se dobla por la mitad (la cabeza baja sobre las piernas), y otra vez de lado, y es un folio que cae y se queda
                   en el suelo. Sale en blanco (para después de 'blanco'); o.impreso: true lo dobla con la imagen
       'nace'      (o.u 0…1; 1,6 s) un folio sale de la bandeja (o.de: [x, y, z], la boca de la bandeja; sin darla, el folio ya está en el
                   suelo), cae en (x, z), se levanta, se despliega como un recortable y es un SKI gris (barrido de luz de escáner)
     Opciones comunes: o.dir (1 | −1) · o.k (SKI_K_CR) · o.y · o.a · o.zs · o.sombra (false) · o.def (el defecto de copia: 'normal' | 'claro' |
       'oscuro' | 'raya' | 'torcido' | 'corrido'; de serie, por o.sem) · o.sem (semilla: cada copia distinta; de serie, de x) · o.corbata
       (true: la del becario) · o.fase (desfase en s para cojea/quieto).
     Devuelve R = { x, y, z, pies: [x, y, z], cabeza: [x, alto, z], mano: [x, y, z] (la mano buena), pecho: [x, y, z] (el centro del agujero),
       cae (solo vuela), estado: 'antes' (nace con u < .55: aún es el folio) | 'nace' | 'de pie' | 'cae' | 'suelo' | 'chof' | 'pasta' | 'blanco' |
       'dobla' | 'folio' | 'vuela' }.
     COSTE (pruebas/grises.js, máquina compartida): la turba de 40, 4–10 ms de JS por cuadro (de 12, ~0,5); la carga lo hornea todo en
       0,8–1,4 s (81 lienzos de 26 cuadros del rig: cada cuadro del rig cuesta ~30–50 ms; un defecto más de una pose ya hecha, 2–4 ms).
       Lo que no está en la carga (otra pose de SKI.ANIM con '@anim:i') se hornea la primera vez que sale.
   · grisTurbaCR(put_, t, o) · LA TURBA, barata: o.n (12; número o función de t: de 12 a 40), o.hacia [x, z] (adónde vienen: SKI), o.zona
       { x0, x1, z0, z1 } (de dónde salen: la bandeja), o.t0 (cuando echan a andar; antes, quietos donde salieron), o.v (cm/s, 38),
       o.para (cm del objetivo donde se paran y esperan con las manos por delante, 70; hacen corro por filas de diez, cada fila 44 cm más
       afuera), o.arco (el arco del corro, en radianes: TAU·.92 de serie, todo alrededor; Math.PI, solo por el lado de donde vienen), o.semilla (1), o.fuera (lista de índices que ya no están,
       o función (i, t) → true), o.cada(i, t, m) → { anim, u… } | null (lo que hace uno en concreto: un chof, un vuela… se suma a lo suyo),
       o.gira: t0 (todos giran la cabeza en t0, .4 s), o.k, o.a. Cada uno con su fase, su defecto y su sitio.
       Devuelve { miembros: [{ i, x, z, dir, def, R }] } (el índice i es estable: el 7 es siempre el mismo).
   · grisBecarioCR(put_, t, x, z, o) · EL BECARIO: el SKI gris que se quedó, con corbata (que le tapa medio agujero del pecho) y tarjeta de
       fichar. o.anim: 'ficha' (o.u 0…1; 1,4 s: saca la tarjeta, la mete en el reloj —o.reloj: [x, y, z], la ranura; sin darla, a 40 cm delante y
       110 de alto—: CLAC en u .5, y la saca) · 'cafe' (a la pata coja con el vaso de café en la mano buena, sin derramar: como cojea, con o.v y
       o.t0) · 'sentado' (en su silla, o.y la altura del asiento —45—, tecleando con la mano que tiene) · 'mira' (o.u 0…1; 1 s: se para, mira a
       cámara, parpadea) · 'quieto' · 'cojea'. Devuelve lo de grisCR más { tarjeta, vaso, clac (u del clac) }.
   ===================================================================== */
const GRI_CR = { lz: new Map(), grid: new Map(), moja: new Map(), blanco: new Map(), M: 2, SALTO: .46, AGARRE: [53, 88],
  ETER: 'Eequ', PAPEL: [247, 246, 240], CANTO: [238, 236, 228], DEF: ['normal', 'claro', 'oscuro', 'raya', 'torcido', 'corrido'],
  DUR: { cae: 1.6, gira: .4, empujado: .6, vuela: .9, chof: 1.8, blanco: 1.2, dobla: 1.4, nace: 1.6, ficha: 1.4, mira: 1, agarra: 1.2 },
  FOLIO: [30, 42] };
/* el cuadro base de una copia: lo que SKI lleva en el especial (los parches de skiEstadoSK, pasados como los pasa skiSK) y Ganga en la vaina */
const GRI_BASE_CR = { vista: 'tres4', espada: 'envainada', lazo: 0, manosLibres: true, parches: 'pecho,brazo', hombro: 1, manoD: 1, indiceD: 1, pieI: 1, hombroD: 1 };
/* LAS POSES (coordenadas de dibujo de ski34: hombro, codo y mano relativos; rodilla, tobillo y pie absolutos). 'lejos' es la pierna del pie
   de éter: va siempre en el aire. Las manos por delante: brazoDelante. Las que empiezan por '@' son cuadros de SKI.ANIM ('@miraAtras:2') */
const GRI_POSES_CR = (() => {
  const L0 = [[26, 47], [26, 53], 'aire'], DEL = (y, y2 = y) => ({ brazoDelante: true, bC: { el: [6, 3 + y * .5], ha: [12, y] }, bL: { el: [5, 3 + y2 * .5], ha: [11, y2] } });
  return {
    quieto0: { lejos: L0, bC: { el: [0, 6], ha: [1, 11] }, bL: { el: [1, 6], ha: [1, 11] }, ojos: 'neutro' },
    quieto1: { lejos: [[26, 47], [27, 53], 'aire'], dx: 1, hx: 1, bC: { el: [0, 6], ha: [2, 11] }, bL: { el: [1, 6], ha: [2, 11] }, ojos: 'neutro', capa: .3 },
    /* la pata coja: aterriza (agachado), empuja, en el aire, bajando */
    cojea0: { dy: 2, cerca: [[21, 50], [19, 57], 'plano'], lejos: [[28, 48], [27, 54], 'aire'], ...DEL(4, 5), ojos: 'neutro', capa: 0 },
    cojea1: { dy: 0, lejos: [[27, 46], [26, 52], 'aire'], ...DEL(2, 3), ojos: 'neutro', capa: .25 },
    cojea2: { dy: -1, cerca: [[20, 47], [20, 56], 'punta'], lejos: [[28, 44], [27, 50], 'aire'], ...DEL(0, 1), ojos: 'neutro', capa: .5, vuelo: .2 },
    cojea3: { dy: 0, cerca: [[20, 48], [20, 57], 'punta'], lejos: [[28, 46], [27, 52], 'aire'], ...DEL(3, 2), ojos: 'neutro', capa: .75, vuelo: -.1 },
    /* se cae: aterriza torcido, con los brazos abiertos */
    tambalea: { dy: 1, dx: 1, cerca: [[21, 49], [20, 57], 'plano'], lejos: [[29, 46], [29, 52], 'aire'], brazoDelante: true, bC: { el: [-4, 2], ha: [-8, -2] }, bL: { el: [6, 1], ha: [11, -3] }, ojos: 'alarma', capa: .4, vuelo: -.2 },
    /* agarra: la mano buena (la lejana) muy por delante, a la altura del codo de SKI */
    alcanza: { dx: 1, lejos: [[28, 47], [28, 53], 'aire'], brazoDelante: true, bC: { el: [5, 4], ha: [10, 3] }, bL: { el: [7, 2], ha: [14, 0] }, ojos: 'neutro' },
    tira0: { dx: 0, dy: 1, cerca: [[19, 49], [18, 57], 'plano'], lejos: [[26, 47], [25, 53], 'aire'], brazoDelante: true, bC: { el: [4, 4], ha: [9, 4] }, bL: { el: [7, 2], ha: [14, 1] }, ojos: 'neutro', capa: .2 },
    tira1: { dx: -1, dy: 1, cerca: [[18, 49], [17, 57], 'plano'], lejos: [[25, 47], [24, 53], 'aire'], brazoDelante: true, bC: { el: [3, 5], ha: [8, 5] }, bL: { el: [8, 2], ha: [15, 1] }, ojos: 'alarma', capa: .5, vuelo: .15 },
    /* empujado y vuela: los brazos atrás, arriba */
    empuja: { dx: -2, dy: 1, hx: -2, cerca: [[19, 49], [17, 57], 'plano'], lejos: [[24, 46], [22, 51], 'aire'], bC: { el: [-4, 1], ha: [-8, -3] }, bL: { el: [-3, 2], ha: [-7, -2] }, ojos: 'alarma', capa: .6, vuelo: .5 },
    vuela0: { dy: -1, cerca: [[22, 47], [25, 54], 'aire'], lejos: [[27, 45], [30, 50], 'aire'], bC: { el: [-3, -3], ha: [-4, -9] }, bL: { el: [4, -3], ha: [6, -9] }, ojos: 'alarma', capa: .3, vuelo: .8 },
    /* el becario: tecleando sentado (la mano buena en el teclado), fichando y con el vaso */
    sentado0: { dy: 21, bajoSuelo: true, cerca: [[29, 59], [30, 70], 'aire'], lejos: [[33, 58], [34, 66], 'aire'], brazoDelante: true, bC: { el: [3, 6], ha: [7, 8] }, bL: { el: [6, 4], ha: [11, 6] }, ojos: 'neutro' },
    sentado1: { dy: 21, bajoSuelo: true, cerca: [[29, 59], [30, 70], 'aire'], lejos: [[33, 58], [34, 66], 'aire'], brazoDelante: true, bC: { el: [3, 6], ha: [7, 8] }, bL: { el: [6, 3], ha: [11, 4] }, ojos: 'neutro' },
    ficha: { dx: 1, lejos: L0, brazoDelante: true, bC: { el: [1, 6], ha: [3, 10] }, bL: { el: [7, 1], ha: [13, -1] }, ojos: 'neutro' },
    vaso0: { dy: 2, cerca: [[21, 50], [19, 57], 'plano'], lejos: [[28, 48], [27, 54], 'aire'], brazoDelante: true, bC: { el: [3, 5], ha: [7, 7] }, bL: { el: [6, 3], ha: [10, 2] }, ojos: 'neutro' },
    vaso1: { dy: -1, cerca: [[20, 47], [20, 56], 'punta'], lejos: [[28, 44], [27, 50], 'aire'], brazoDelante: true, bC: { el: [3, 5], ha: [7, 6] }, bL: { el: [6, 3], ha: [10, 2] }, ojos: 'neutro', capa: .5 },
    mira: { hx: 1, hy: 0, lejos: L0, bC: { el: [0, 6], ha: [1, 11] }, bL: { el: [1, 6], ha: [1, 11] }, ojos: 'neutro' },
    miraP: { hx: 1, hy: 0, lejos: L0, bC: { el: [0, 6], ha: [1, 11] }, bL: { el: [1, 6], ha: [1, 11] }, ojos: 'parpadeo' },
  };
})();
/* el cuadro de una pose, con los parches del especial (guardado por pose: los seis defectos salen del mismo) */
function griFrameCR(pose, sinEspada) { const key = pose + (sinEspada ? '|s' : ''); let g = GRI_CR.grid.get(key); if (g) return g;
  let f;
  if (pose[0] === '@') { const [an, i] = pose.slice(1).split(':'); f = { anim: an, i: +i || 0 }; } else f = { ...GRI_POSES_CR[pose] };
  g = ELENCO.ski4.frame({ ...GRI_BASE_CR, ...(sinEspada ? { espada: 'ninguna', vaina: false } : {}), ...f }); GRI_CR.grid.set(key, g); return g; }

/* ---------- EL HORNO: la pose, pasada a fotocopia con sus agujeros (en caché) ----------
   El lienzo tiene GRI_CR.M píxeles de margen por arriba y por los lados (para las motas y el canto); c.foot y c.base: la columna del pie y la
   fila del suelo dentro del lienzo. c.top: la fila más alta con tinta; c.hueco: el centro del agujero del pecho [col, fila]; c.manoI: la mano buena. */
function griLienzoCR(pose, def = 'normal', corbata = false) {
  const key = pose + '|' + def + '|' + (corbata ? 1 : 0);   /* el becario (corbata) no lleva espada: la dejó en el cajón */ let c = GRI_CR.lz.get(key); if (c) return c;
  const A = griFrameCR(pose, corbata), E = ELENCO.ski4, pal = E.pal, M = GRI_CR.M, h0 = A.length, w0 = A[0].length, w = w0 + 2 * M, h = h0 + M;
  const sem = (GRI_CR.DEF.indexOf(def) + 1) * 17.3 + pose.length * 3.1, H = new Uint8Array(w0 * h0);
  const op = (x, y) => x >= 0 && y >= 0 && x < w0 && y < h0 && A[y][x] !== '.';
  /* 1 · el agujero: lo que es de la paleta del éter, menos la raja de la máscara (una 'E' que toca la máscara y ningún otro color de éter).
     Comprobado contra la diferencia con el mismo cuadro sin parches en reposo, mira atrás, sentado, la pata coja y empujado: igual, píxel a píxel */
  const at = (x, y) => (A[y] && A[y][x]) || '.';
  for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) { const a = A[y][x]; if (!GRI_CR.ETER.includes(a)) continue;
    if (a === 'E') { const nb = [at(x + 1, y), at(x - 1, y), at(x, y + 1), at(x, y - 1)]; if (nb.some(q => 'Mmn'.includes(q)) && !nb.some(q => 'equ'.includes(q))) continue; }
    H[y * w0 + x] = 1; }
  /* 2 · el contorno que solo bordeaba éter (el pie, la mano): fuera también */
  const enH = (x, y) => x >= 0 && y >= 0 && x < w0 && y < h0 && H[y * w0 + x] === 1;
  for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) { if (A[y][x] !== 'K' || H[y * w0 + x]) continue; let toca = 0, otro = 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { if (enH(x + dx, y + dy)) toca++; else if (op(x + dx, y + dy) && A[y + dy][x + dx] !== 'K') otro++; }
    if (toca && !otro) H[y * w0 + x] = 2; }
  /* 3 · el canto del recorte: lo que toca el agujero es papel blanco, mordido aquí y allá (algunos se van con el agujero) */
  const C = new Uint8Array(w0 * h0);
  for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) { if (H[y * w0 + x] || !op(x, y)) continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => enH(x + dx, y + dy))) C[y * w0 + x] = hsh(x * 3.7 + y * 1.3, sem) < .22 ? 2 : 1; }
  /* y detrás del canto, una raya de tóner (el borde del recorte se lee sobre fondo claro y sobre oscuro) */
  for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) { const i = y * w0 + x; if (H[i] || C[i] || !op(x, y)) continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const j = (y + dy) * w0 + x + dx; return x + dx >= 0 && x + dx < w0 && y + dy >= 0 && y + dy < h0 && (C[j] === 1 || C[j] === 2); })) C[i] = 3; }
  /* el centro del agujero del pecho (el más grande por debajo de los hombros: su caja en las filas del torso) */
  let hx = 0, hy = 0, hn = 0; for (let y = 34 + 26; y < 34 + 33; y++) for (let x = 50 + 18; x < 50 + 30; x++) if (H[y * w0 + x] === 1) { hx += x; hy += y; hn++; }
  /* 4 · la corbata del becario: por delante del agujero (le tapa la mitad) */
  const T = new Map(); if (corbata) { const f = pose[0] === '@' ? {} : GRI_POSES_CR[pose], X = f.dx || 0, Y = f.dy || 0, cx = 50 + 23 + X, cy = 34 + 26 + Y;
    const forma = ['KWWKWWK', 'KWKXKWK', '.KKXKK.', '..KxK..', '..KXK..', '.KxXxK.', '.KXxXK.', '.KxXxK.', '.KXxXK.', '.KxXxK.', '.KXxXK.', '..KxK..', '...K...'];
    forma.forEach((r, j) => { for (let i = 0; i < 7; i++) if (r[i] !== '.') T.set((cy - 2 + j) * w0 + cx - 3 + i, r[i]); }); }
  /* 5 · a fotocopia */
  c = mk(w, h); const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data, raya = 50 + 16 + Math.floor(hsh(sem, 2.2) * 14);
  const lleno = (x, y) => op(x, y) && (H[y * w0 + x] === 0 || T.has(y * w0 + x)) && C[y * w0 + x] !== 2;
  for (let y = 0; y < h0; y++) { const sh = def === 'corrido' && hsh(Math.floor(y / 3), sem) < .18 ? 1 : 0;
    for (let x0 = 0; x0 < w0; x0++) { const x = x0 - sh; if (x < 0 || x >= w0) continue; const i = y * w0 + x, q = ((y + M) * w + x0 + M) * 4, tc = T.get(i);
      if (!tc && (!op(x, y) || H[i] || C[i] === 2)) continue;
      let l;
      if (tc) l = tc === 'K' ? 18 : tc === 'W' ? 240 : tc === 'X' ? 44 : 210;
      else if (C[i] === 1) { const v = GRI_CR.CANTO; d[q] = v[0]; d[q + 1] = v[1]; d[q + 2] = v[2]; d[q + 3] = 255; continue; }
      else if (C[i] === 3) l = 26;
      else { const col = pal[A[y][x]] || [128, 128, 128]; l = col[0] * .3 + col[1] * .59 + col[2] * .11; }
      if (C[i] !== 3) l = 128 + (52 + l * .8 - 128) * 1.45 + (hsh(x * 31 + y * 17, 3.7 + sem) - .5) * 13;
      if (def === 'claro') l = l * .62 + 92; else if (def === 'oscuro') l = l * .74; l = clamp(l, 8, 244);
      if (y % 4 === 2) l *= .72; if ((x * 7 + y * 3) % 13 === 0) l = Math.min(250, l + 34);
      if (def === 'raya' && (x === raya || x === raya + 1)) l *= x === raya ? .3 : .6;
      /* el borde de fuera: comido (el canto se lleva un píxel) o con tóner de más */
      const borde = !lleno(x - 1, y) || !lleno(x + 1, y) || !lleno(x, y - 1), hh = hsh(x * 13.1 + y * 7.3 + sem, 9.1);
      if (borde && hh < .12 && y < 34 + 58) continue; if (borde && hh > .72) l = Math.min(l, 30);
      d[q] = l; d[q + 1] = l; d[q + 2] = Math.min(255, l * 1.02 + 2); d[q + 3] = 255; } }
  /* 6 · fuera de la figura: el canto blanco del folio (un píxel, a trozos) y motas de tóner que se salen */
  const pinta = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) pinta[i] = d[i * 4 + 3] > 0 ? 1 : 0;
  const pn = (x, y) => x >= 0 && y >= 0 && x < w && y < h && pinta[y * w + x] === 1;
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w; x++) { if (pinta[y * w + x]) continue; const yy = y - M, xx = x - M;
    if (yy >= 0 && xx >= 0 && xx < w0 && H[yy * w0 + xx]) continue;   /* por los agujeros no: ahí el canto ya está */
    const n1 = pn(x - 1, y) || pn(x + 1, y) || pn(x, y - 1) || pn(x, y + 1), n2 = !n1 && (pn(x - 2, y) || pn(x + 2, y) || pn(x, y - 2) || pn(x - 1, y - 1) || pn(x + 1, y + 1)), hh = hsh(x * 5.1 + y * 9.7, sem + 4), q = (y * w + x) * 4;
    if (y >= 34 + 61 + M) continue;   /* por debajo del suelo, nada */
    if (n1 && hh < .86) { const v = GRI_CR.PAPEL, s = hh < .12 ? .9 : 1; d[q] = v[0] * s; d[q + 1] = v[1] * s; d[q + 2] = v[2] * s; d[q + 3] = 255; }
    else if ((n1 && hh > .9) || (n2 && hh < .05)) { d[q] = d[q + 1] = d[q + 2] = 40 + hh * 90; d[q + 3] = 220; } }
  g.putImageData(im, 0, 0);
  let top = h; for (let y = 0; y < h && top === h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3]) { top = y; break; }
  let x0 = w, x1 = 0; for (let y = top; y <= E.suelo + M; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3]) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
  c.foot = E.foot + M; c.base = E.suelo + M; c.top = top; c.x0 = x0; c.x1 = x1; c.hueco = hn ? [hx / hn + M, hy / hn + M] : [E.foot + M, 34 + 29 + M];
  c.manoI = A.manoI ? [A.manoI[0] + 50 + M, A.manoI[1] + 1 + 34 + M] : null; c.pose = pose;
  GRI_CR.lz.set(key, c); return c; }
/* mojándose (q = 1…8): cada columna se escurre lo suyo hacia abajo; lo que deja atrás es papel mojado, por algunas baja un reguero de tinta;
   todo se lava hacia el gris del papel mojado (como las copias de «Dr. No Consta») */
function griMojaCR(c, q) { let L = GRI_CR.moja.get(c); if (!L) GRI_CR.moja.set(c, L = []); if (L[q]) return L[q];
  const w = c.width, h = c.height, s = c.getContext('2d').getImageData(0, 0, w, h).data, o = mk(w, h), g = o.getContext('2d'), im = g.createImageData(w, h), d = im.data, u = q / 8;
  for (let x = 0; x < w; x++) { const sh = Math.round(u * u * (3 + 5 * (.5 + .5 * Math.sin(x * .37 + hsh(Math.floor(x / 3), 5.3) * 2))) + u * 2), reg = hsh(Math.floor(x / 2), 8.8) > .72; let tinta = -1;
    for (let y = 0; y < h; y++) { const p = (y * w + x) * 4, sy = y - sh, sp = (sy * w + x) * 4;
      if (sy >= 0 && s[sp + 3] > 10) { const v = lerp(s[sp], 205, u * .45); d[p] = v * .97; d[p + 1] = v; d[p + 2] = Math.min(255, v * 1.05); d[p + 3] = 255; if (tinta < 0 && s[sp] < 90) tinta = y; }
      else if (s[p + 3] > 10) { d[p] = 200; d[p + 1] = 206; d[p + 2] = 214; d[p + 3] = 255 * (.45 - u * .3); }
      else if (reg && tinta >= 0 && y > tinta && y <= c.base) { d[p] = d[p + 1] = 66; d[p + 2] = 78; d[p + 3] = 210 * (1 - (y - tinta) / (c.base - tinta + 1) * .5); } } }
  g.putImageData(im, 0, 0); o.foot = c.foot; o.base = c.base; o.top = c.top; L[q] = o; return o; }
/* quedándose en blanco (q = 0…8): el tóner se va de arriba abajo; por encima de la raya, papel (con las rayas de tóner, pálidas); en la raya,
   un filo de luz. q = 8: un recorte blanco */
function griBlancoCR(c, q) { let L = GRI_CR.blanco.get(c); if (!L) GRI_CR.blanco.set(c, L = []); if (L[q]) return L[q];
  const w = c.width, h = c.height, o = mk(w, h), g = o.getContext('2d'); g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, w, h), d = im.data;
  const yc = c.top + (c.base + 1 - c.top) * q / 8 * 1.08;
  for (let y = 0; y < h; y++) { const k = clamp((yc - y) / 5); if (k <= 0) continue;
    for (let x = 0; x < w; x++) { const p = (y * w + x) * 4; if (!d[p + 3]) continue; const fin = lerp(242, 250, hsh(x * 3 + y, 7)) - (y % 4 === 2 ? 9 : 0);
      const v = lerp(d[p], fin, k), filo = k < 1 && k > .4 && q < 8; d[p] = filo ? 255 : v; d[p + 1] = filo ? 255 : v; d[p + 2] = filo ? 255 : Math.min(255, v + 2); } }
  g.putImageData(im, 0, 0); o.foot = c.foot; o.base = c.base; o.top = c.top; L[q] = o; return o; }

/* ---------- PINTAR ---------- */
/* el lienzo con el pie en (fx, fy) de pantalla: rot (alrededor de los pies), sq (aplastado hacia el suelo), sx (estrechado: el despliegue),
   cola (0…1: solo las filas de abajo; la mitad de arriba se dobla aparte), flip */
function griBlitCR(c, fx, fy, cell, o = {}) { cell = Math.max(1, Math.round(cell)); const dir = o.flip ? -1 : 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1;
  ctx.translate(Math.round(fx), Math.round(fy)); if (o.rot) ctx.rotate(o.rot); ctx.scale(dir * (o.sx ?? 1), o.sq ?? 1);
  const r0 = o.desde ?? 0, r1 = o.hasta ?? c.height, fy0 = c.base + 1;
  ctx.drawImage(c, 0, r0, c.width, r1 - r0, -(c.foot + .5) * cell, (r0 - fy0) * cell, c.width * cell, (r1 - r0) * cell);
  if (o.luz > 0) { const yl = (lerp(c.top, fy0, o.luzY ?? 0) - fy0) * cell; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (o.a ?? 1) * o.luz;
    const bx = ((c.x0 ?? 0) - 2 - c.foot - .5) * cell, bw = ((c.x1 ?? c.width) - (c.x0 ?? 0) + 5) * cell;
    ctx.fillStyle = 'rgba(170,255,206,.35)'; ctx.fillRect(bx, yl - 2 * cell, bw, 4 * cell); ctx.fillStyle = 'rgba(236,255,244,.9)'; ctx.fillRect(bx, yl, bw, Math.max(2, cell)); }
  ctx.restore(); T0(); }
/* un folio en el mundo, con su centro en (x, y, z): cabeceo ph (0 plano en el suelo, PI/2 de pie y de cara), alabeo th y giro ps; o.moja, o.arruga, o.impreso (0…1: lo que trasluce) */
function griFolioCR(x, y, z, ph, th, ps, o = {}) { const [a0, b0] = GRI_CR.FOLIO, k = o.k ?? 1, a = a0 / 2 * k * (o.ancho ?? 1), b = b0 / 2 * k * (o.largo ?? 1), A = o.a ?? 1, ar = clamp(o.arruga ?? 0), mo = clamp(o.moja ?? 0); if (A <= .01) return;
  const cp = Math.cos(ph), sp = Math.sin(ph), ct = Math.cos(th), st = Math.sin(th), cs = Math.cos(ps), ss = Math.sin(ps);
  const pt = (sx, sz, e = 0) => { const X = sx * a, Z0 = sz * b, Y1 = e * cp + Z0 * sp, Z1 = -e * sp + Z0 * cp, X2 = X * ct - Y1 * st, Y2 = X * st + Y1 * ct; return [x + X2 * cs + Z1 * ss, -(y + Y2), z - X2 * ss + Z1 * cs]; };
  const E = i => ar * (hsh(i, 3.3) - .3) * 6 * k, P = poly3([pt(-1, -1, E(1)), pt(1, -1, E(3)), pt(1.03, 0, -E(4) * .4), pt(1, 1, E(5)), pt(-1, 1, E(7)), pt(-1.03, 0, -E(8) * .4)]); if (!P) return;
  const luz = .82 + .18 * Math.abs(cp * ct), base = o.col || GRI_CR.PAPEL, col = mo > 0 ? mixc(base, [196, 204, 216], mo * .8) : base;
  ctx.save(); ctx.globalAlpha = A; ctx.fillStyle = cssc(col.map(v => v * luz)); ctx.fill(P); ctx.strokeStyle = `rgba(80,86,100,${.4 + .25 * ar})`; ctx.lineWidth = Math.max(1, .5 * PS(z) * U); ctx.stroke(P);
  const im = clamp(o.impreso ?? 0); if (im > 0 || mo > 0 || ar > 0) { ctx.clip(P);
    if (im > 0) { ctx.strokeStyle = `rgba(70,72,82,${.45 * im})`; for (let i = 0; i < 6; i++) { const L = poly3([pt(-.5 + hsh(i, 1) * .2, -.8 + i * .3), pt(.4 + hsh(i, 2) * .3, -.8 + i * .3)]); if (L) ctx.stroke(L); } }
    if (ar > 0) { ctx.strokeStyle = `rgba(110,116,130,${.5 * ar})`; for (const L of [poly3([pt(-.8, -.4), pt(.2, .1), pt(.9, -.2)]), poly3([pt(-.3, .9), pt(.1, -.2), pt(-.6, -.9)])]) if (L) ctx.stroke(L); }
    if (mo > 0) { const cc = toPx(PJ(...pt(-.1, .1))), r = 11 * k * PS(z) * U; ctx.fillStyle = `rgba(66,70,84,${.5 * mo})`; ctx.beginPath(); ctx.ellipse(cc[0], cc[1], r, r * .5, .2, 0, TAU); ctx.fill(); } }
  ctx.restore(); T0(); }
/* la pasta de papel mojado en el suelo (centro x, z; s 0…1 lo que ha crecido) */
function griPastaCR(x, z, s, k = 1, sem = 0, a = 1) { if (s <= 0) return; const R = (22 + 12 * s) * k, ring = (rr, f, yy) => poly3(Array.from({ length: 16 }, (_, i) => { const an = i / 16 * TAU, w = 1 + .18 * Math.sin(an * 3 + sem) + .1 * Math.sin(an * 5 + sem * 2); return [x + Math.cos(an) * rr * w, -yy, z + Math.sin(an) * rr * w * f]; }));
  ctx.save(); ctx.globalAlpha = a; const P0 = ring(R * 1.3, .6, .3); if (P0) { ctx.fillStyle = `rgba(60,64,78,${.45 * s})`; ctx.fill(P0); }
  const P1 = ring(R * s, .55, 1.2); if (P1) { ctx.fillStyle = 'rgb(196,200,206)'; ctx.fill(P1); ctx.strokeStyle = 'rgba(120,124,136,.8)'; ctx.lineWidth = Math.max(1, .5 * PS(z) * U); ctx.stroke(P1); }
  for (let i = 0; i < 5; i++) { const an = hsh(i, sem + 1) * TAU, rr = R * s * hsh(i, sem + 2) * .6, L = poly3(Array.from({ length: 8 }, (_, j) => { const b = j / 8 * TAU; return [x + Math.cos(an) * rr + Math.cos(b) * 7 * k * s, -(1.5 + Math.max(0, Math.sin(b)) * 4 * s), z + Math.sin(an) * rr * .55 + Math.sin(b) * 3 * k]; }));
    if (L) { ctx.fillStyle = i % 2 ? 'rgb(214,216,220)' : 'rgb(150,154,164)'; ctx.fill(L); } }
  ctx.restore(); T0(); }

/* el defecto de una copia por su semilla */
function griDefCR(sem) { const h = hsh(sem * 1.7, 5.5); return h < .34 ? 'normal' : GRI_CR.DEF[1 + Math.floor((h - .34) / .66 * 5)]; }
/* la pata coja: la fase de saltito (0 aterriza … 1 aterriza otra vez), la pose y la altura */
function griCojeaCR(ph, alto) { const p = ((ph % 1) + 1) % 1, pose = p < .2 ? 'cojea0' : p < .35 ? 'cojea1' : p < .72 ? 'cojea2' : 'cojea3', y = p < .3 ? 0 : alto * Math.sin(PI * (p - .3) / .7); return { pose, y, p }; }

/* ---------- UNO ---------- */
function grisCR(put_, t, x, z, o = {}) {
  const k = o.k ?? SKI_K_CR, dir = o.dir === -1 ? -1 : 1, cm = 2.6 * k, sem = o.sem ?? Math.round(x * .37 + z * .11), def = o.def || griDefCR(sem), A = o.a ?? 1, anim = o.anim || 'quieto';
  const u = clamp(o.u ?? 1), D = GRI_CR.DUR; let pose = 'quieto0', X = x, Y = o.y ?? 0, rot = def === 'torcido' ? dir * .07 : 0, sq = 1, sx = 1, estado = 'de pie', lz = null, extra = null, luz = 0, luzY = 0, sombra = o.sombra !== false;
  const fase = (o.fase ?? hsh(sem, 3.3) * 3);
  if (anim === 'quieto') pose = Math.floor((t + fase) / .9) % 2 ? 'quieto1' : 'quieto0';
  else if (anim === 'cojea') { const P = GRI_CR.SALTO, s = (t - (o.t0 ?? 0)) / P + (o.t0 === undefined ? fase / P : 0), n = Math.floor(s), c = griCojeaCR(s, o.alto ?? 9); pose = c.pose; Y += c.y;
    if (o.v) { const av = o.v * P, fr = c.p < .3 ? 0 : sm((c.p - .3) / .7); X += dir * av * (Math.max(0, n) + (s >= 0 ? fr : 0)); } }
  else if (anim === 'gira') pose = '@miraAtras:' + Math.round(u * 4);
  else if (anim === 'cae') { if (u < .3) { const c = griCojeaCR(.3 + u / .3 * .7, 14); pose = c.pose; Y += c.y; }
    else if (u < .42) { const v = (u - .3) / .12; pose = 'tambalea'; rot += dir * (.08 * Math.sin(v * PI * 2)); }
    else if (u < .78) { const v = (u - .42) / .36; pose = 'tambalea'; rot += dir * (1.52 * v * v); estado = 'cae'; }
    else { const v = (u - .78) / .22; pose = 'tambalea'; rot += dir * (1.52 - .14 * Math.sin(PI * Math.min(1, v * 1.6)) * (1 - v)); estado = 'suelo'; sombra = false; } }
  else if (anim === 'agarra') { if (u < .35) pose = u < .17 ? 'quieto0' : 'alcanza'; else pose = Math.floor((u - .35) * D.agarra / .16) % 2 ? 'tira1' : 'tira0'; }
  else if (anim === 'empujado') { const e = 1 - (1 - u) ** 2.4; X -= dir * (o.dist ?? 60) * e; pose = u < .7 ? 'empuja' : 'quieto1'; rot -= dir * .22 * Math.sin(PI * Math.min(1, u * 1.3)); Y += 8 * Math.abs(Math.sin(u * PI * 3)) * (1 - u); }
  else if (anim === 'vuela') { const h = o.hacia ?? -dir, L = o.lejos ?? 300, al = o.alto ?? 110; X += h * L * u; Y += al * 4 * u * (1 - u); rot = h * u * TAU * 1.25; sq = 1 - .28 * Math.abs(Math.sin(u * 14)); pose = 'vuela0'; estado = 'vuela'; sombra = Y < 90;
    extra = { cae: [x + h * L, 0, z] }; }
  else if (anim === 'chof') { estado = u < .82 ? 'chof' : 'pasta'; pose = 'quieto0'; }
  else if (anim === 'blanco') { estado = 'blanco'; pose = o.pose || 'quieto0'; }
  else if (anim === 'dobla') { estado = u < .6 ? 'dobla' : 'folio'; pose = o.pose || 'quieto0'; }
  else if (anim === 'nace') { estado = u < .55 ? 'antes' : 'nace'; pose = 'quieto0'; }
  else if (GRI_POSES_CR[anim]) pose = anim;
  const c = griLienzoCR(pose, def, !!o.corbata), alto = (c.base + 1 - c.top) * cm;
  const pto = p => { const dx = (p[0] - c.foot - .5) * cm * dir, dy = (c.base + 1 - p[1]) * cm, cr = Math.cos(rot), sr = Math.sin(rot); return [X + dx * cr + dy * sr, Y - dx * sr + dy * cr, z]; };
  const R = { x: X, y: Y, z, pies: [X, Y, z], cabeza: [X, Y + alto, z], mano: c.manoI ? pto(c.manoI) : [X + dir * 30 * k, Y + 90 * k, z], pecho: pto(c.hueco), estado, ...(extra || {}) };
  if (z - CAM.z < 15) return R;
  put_(o.zs ?? z - .3, () => { const cell = pxCell('ski4', z, k), [fx, fy] = pxFoot(X, Y, z), flip = dir < 0;
    if (estado === 'antes' || estado === 'nace') { /* NACE: el folio sale de la bandeja, cae aquí, se levanta y se despliega */
      const ps = hsh(sem, 4) * .6 - .3;
      if (u < .3) { const v = u / .3, de = o.de; if (de) { const e = sm(v), px = lerp(de[0], x, e), py = lerp(de[1], .7, e) + 18 * Math.sin(PI * v) * (de[1] > 5 ? 1 : 0), pz = lerp(de[2], z, e); griFolioCR(px, py, pz, .25 * Math.sin(v * PI * 2) * (1 - v), .3 * Math.sin(v * 5) * (1 - v), ps + v, { a: A, k, impreso: .6 }); }
        else griFolioCR(x, .7, z, 0, 0, ps, { a: A * sm(v * 3), k, impreso: .6 }); }
      else if (u < .55) { const v = sm((u - .3) / .25); griFolioCR(x, .7 + v * GRI_CR.FOLIO[1] / 2 * k, z, v * PI / 2, 0, ps * (1 - v), { a: A, k, impreso: .6 }); }
      else { const v = (u - .55) / .45, ab = sm(clamp(v / .55)), fh = GRI_CR.FOLIO[1] * k / ((c.base + 1 - c.top) * cm), so = lerp(fh, 1, ab) * (1 + (v > .55 ? .06 * Math.sin((v - .55) / .45 * PI * 2) * (1 - v) : 0));
        griFolioCR(x, GRI_CR.FOLIO[1] / 2 * k + .7, z, PI / 2, 0, 0, { a: A * (1 - sm(clamp(v / .25))), k, impreso: .6 });
        if (sombra) { ctx.save(); ctx.globalAlpha = A * clamp(v * 2); pxShadow('ski4', X, z, Y, { w: 14 * k }); ctx.restore(); }
        /* el despliegue: de una tira estrecha (el folio doblado en acordeón) al ancho entero, con la barra de luz bajando */
        griBlitCR(c, fx, fy, cell, { flip, a: A * clamp(v * 4), sx: .12 + .88 * ab, sq: so, rot, luz: 1 - sm(clamp((v - .6) / .4)), luzY: clamp(v / .8) }); }
      return; }
    if (estado === 'chof' || estado === 'pasta') { /* CHOF: se ablanda y se encoge, la tinta corre y gotea, se dobla por la cintura hacia delante y es pasta */
      const q = Math.max(1, Math.min(8, Math.ceil(u / .55 * 8))), m = griMojaCR(c, q), cw = Math.max(1, Math.round(cell)), mid = Math.round((c.top + c.base) / 2) + 4;
      griPastaCR(X + dir * 10 * k * sm(clamp((u - .5) / .4)), z - .5, clamp((u - .3) / .55), k, sem, A);
      if (u < .93) { const bl = sm(clamp(u / .55)), fo = sm(clamp((u - .45) / .4)), fade = A * (1 - sm(clamp((u - .76) / .17))), sw = Math.sin(t * 7 + sem) * .035 * (1 - fo) * clamp(u * 4);
        const sqB = (1 - .22 * bl) * (1 - .6 * fo), sxB = 1 + .12 * bl + .25 * fo, yw = fy - (c.base + 1 - mid) * cw * sqB;
        griBlitCR(m, fx, fy, cell, { flip, a: fade, desde: mid, sq: sqB, sx: sxB, rot: rot + sw });
        /* la mitad de arriba, por la bisagra de la cintura: se vence hacia delante y cae */
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = fade; ctx.translate(Math.round(fx), Math.round(yw));
        ctx.rotate(rot + sw + dir * (.15 * bl + 1.45 * fo)); ctx.scale((flip ? -1 : 1) * sxB, (1 - .18 * bl) * (1 - .45 * fo));
        ctx.drawImage(m, 0, 0, m.width, mid, -(m.foot + .5) * cw, -mid * cw, m.width * cw, mid * cw); ctx.restore(); T0();
        /* las gotas de tinta que caen al charco */
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const hp = (c.base - c.top) * cw * sqB;
        for (let i = 0; i < 9; i++) { const ph = (u * (2.2 + hsh(i, 7)) + hsh(i, 9 + sem)) % 1, dx = (hsh(i, 41 + sem) - .5) * 22 * cw, yy = fy - hp * (.15 + hsh(i, 42) * .45) * (1 - ph);
          ctx.fillStyle = `rgba(58,60,72,${.85 * clamp(u * 5) * (1 - u) * A})`; ctx.fillRect(Math.round((fx + dx) / cw) * cw, Math.round(yy), cw, Math.round(cw * (1.5 + 2 * ph))); }
        ctx.restore(); T0(); }
      return; }
    if (estado === 'blanco') { const q = Math.min(8, Math.floor(u * 8.99)); if (sombra) pxShadow('ski4', X, z, Y, { w: 14 * k });
      griBlitCR(q > 0 ? griBlancoCR(c, q) : c, fx + (u > 0 && u < 1 ? Math.round(Math.sin(t * 61 + sem) * .6) * cell : 0), fy, cell, { flip, a: A, rot }); return; }
    if (estado === 'dobla' || estado === 'folio') { const cb = o.impreso ? c : griBlancoCR(c, 8), bk = griBlancoCR(c, 8), mid = Math.round((c.top + c.base) / 2) + 2, ps = hsh(sem, 4) * .8 - .4, cw = Math.max(1, Math.round(cell));
      if (u < .6 && sombra) { ctx.save(); ctx.globalAlpha = 1 - clamp((u - .3) / .3); pxShadow('ski4', X, z, Y, { w: 14 * k }); ctx.restore(); }
      if (u < .3) { /* 1 · la mitad de arriba baja sobre la de abajo, por la cintura (de canto, enseña el dorso blanco) */ const v = sm(u / .3), cs = Math.cos(v * PI), yw = fy - (c.base + 1 - mid) * cw;
        griBlitCR(cb, fx, fy, cell, { flip, a: A, desde: mid, rot });
        const src = cs >= 0 ? cb : bk; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = A; ctx.translate(Math.round(fx), Math.round(yw)); if (rot) ctx.rotate(rot);
        ctx.scale(flip ? -1 : 1, Math.max(.03, Math.abs(cs)) * (cs >= 0 ? 1 : -1)); ctx.drawImage(src, 0, 0, src.width, mid, -(src.foot + .5) * cw, -mid * cw, src.width * cw, mid * cw); ctx.restore(); T0(); return; }
      if (u < .6) { /* 2 · doblado por la mitad (arriba, el dorso) y otra vez, de lado */ const v = sm((u - .3) / .3);
        griBlitCR(bk, fx, fy, cell, { flip, a: A, desde: mid, sx: lerp(1, .5, v), rot }); return; }
      { /* 3 · un folio que cae de canto y se queda plano en el suelo */ const v = clamp((u - .6) / .4), e = sm(v), h0 = (c.base + 1 - mid) * cm * .5;
        griFolioCR(X + dir * 14 * e * k, lerp(h0, .7, e) + 10 * Math.sin(PI * v) * k, z, lerp(PI / 2, 0, e) + .3 * Math.sin(v * PI * 3) * (1 - v), .4 * Math.sin(v * PI * 2) * (1 - v), ps * e, { a: A, k, ancho: lerp(.55, 1, e), largo: lerp(.5, 1, e) });
        return; } }
    /* DE PIE (y quieto, cojea, gira, agarra, empujado, vuela, cae) */
    if (sombra) pxShadow('ski4', estado === 'suelo' ? X + dir * 40 * k : X, z, Y, { w: (estado === 'suelo' ? 50 : 14) * k, a: .3 });
    griBlitCR(c, fx, fy, cell, { flip, a: A, rot, sq, sx, luz, luzY }); });
  return R; }

/* ---------- LA TURBA ---------- */
function grisTurbaCR(put_, t, o = {}) {
  const n = Math.max(0, Math.min(40, Math.round(typeof o.n === 'function' ? o.n(t) : (o.n ?? 12)))), sm0 = o.semilla ?? 1, Z = o.zona || { x0: 40, x1: 260, z0: 760, z1: 900 }, T = o.hacia || [-200, 760];
  const v = o.v ?? 38, para = o.para ?? 70, t0 = o.t0 ?? -1e9, k = o.k ?? SKI_K_CR, out = [], P = GRI_CR.SALTO;
  const fuera = typeof o.fuera === 'function' ? o.fuera : (i => (o.fuera || []).includes(i));
  for (let i = 0; i < n; i++) { if (fuera(i, t)) continue; const s = sm0 * 101 + i * 7.31, h1 = hsh(s, 1), h2 = hsh(s, 2), h3 = hsh(s, 3);
    /* adónde va: un corro alrededor del objetivo, por filas de diez (la primera a o.para), repartidos en el arco o.arco (de serie, todo
       alrededor) empezando por el lado de donde vienen; cada uno con su sitio fijo (el índice manda) */
    const x0 = lerp(Z.x0, Z.x1, h1), z0 = lerp(Z.z0, Z.z1, h2), fila = Math.floor(i / 10), a0 = Math.atan2((Z.z0 + Z.z1) / 2 - T[1], (Z.x0 + Z.x1) / 2 - T[0]), arco = o.arco ?? TAU * .92;
    const an = a0 + ((((i % 10) * .618 + fila * .31) % 1) - .5) * arco + (h3 - .5) * .25, rr = para + fila * 44 + h3 * 16;
    /* el camino rodea al objetivo (en polares alrededor de él): no lo atraviesan */
    const as = Math.atan2((z0 - T[1]) / .75, x0 - T[0]), rs = Math.hypot(x0 - T[0], (z0 - T[1]) / .75), da = ((an - as + PI * 3) % TAU) - PI, dist = Math.abs(rs - rr) + Math.abs(da) * (rs + rr) / 2, fase = h3 * P;
    /* el avance va a saltos: cuántos saltitos lleva desde t0 (los de detrás salen un poco más tarde) */
    const tt = t - t0 - h2 * .6, saltos = tt > 0 ? (tt + fase) / P : 0, nS = dist / (v * P), hecho = Math.min(saltos, nS), nn = Math.floor(hecho), fr = hecho - nn, c = griCojeaCR(hecho >= nS ? (tt + fase) / P : saltos, 8);
    const pr = clamp((nn + (fr < .3 ? 0 : sm((fr - .3) / .7))) / Math.max(1e-6, nS)), ap = as + da * pr, rp = lerp(rs, rr, Math.min(1, pr * 1.6)), x = T[0] + Math.cos(ap) * rp, z = T[1] + Math.sin(ap) * rp * .75, dir = (T[0] - x) >= 0 ? 1 : -1;
    const m = { i, x, z, dir, def: griDefCR(s) };
    let q = tt > 0 ? { anim: 'cojea', t0: t0 + h2 * .6 - fase } : { anim: 'quieto' };
    if (o.gira !== undefined && t >= o.gira && t < o.gira + GRI_CR.DUR.gira + .1 && (tt <= 0)) q = { anim: 'gira', u: (t - o.gira) / GRI_CR.DUR.gira };
    const ex = o.cada ? o.cada(i, t, m) : null; if (ex) q = { ...q, ...ex };
    m.R = grisCR(put_, t, q.x ?? x, q.z ?? z, { k, dir, sem: s, def: m.def, a: o.a, fase: h3 * 2, ...q, ...(q.anim === 'cojea' ? { v: 0 } : {}) });
    out.push(m); }
  return { miembros: out }; }

/* ---------- EL BECARIO ---------- */
function grisBecarioCR(put_, t, x, z, o = {}) {
  const k = o.k ?? SKI_K_CR, dir = o.dir === -1 ? -1 : 1, anim = o.anim || 'quieto', u = clamp(o.u ?? 1), base = { k, dir, sem: 7, def: 'normal', corbata: true, a: o.a, zs: o.zs, y: o.y };
  let R, tarjeta = null, vaso = null, clac = null;
  if (anim === 'sentado') { const tec = Math.floor(t / .13) % 3 === 0 ? 'sentado1' : 'sentado0'; R = grisCR(put_, t, x, z, { ...base, anim: tec, y: o.y ?? 45, sombra: false }); }
  else if (anim === 'ficha') { clac = .5; const pose = u < .15 || u > .85 ? 'quieto0' : 'ficha'; R = grisCR(put_, t, x, z, { ...base, anim: pose });
    const ran = o.reloj || [x + dir * 40 * k, 110 * k, z - 4], m = R.mano, ent = sm(clamp((u - .35) / .15)), sal = sm(clamp((u - .62) / .15)), d = ent * (1 - sal);
    tarjeta = u < .15 ? null : [lerp(m[0], ran[0], d), lerp(m[1], ran[1], d), z - 4]; R.ranura = ran; }
  else if (anim === 'cafe') { const P = GRI_CR.SALTO, s = (t - (o.t0 ?? 0)) / P, c = griCojeaCR(s, 7), n = Math.floor(s), fr = c.p < .3 ? 0 : sm((c.p - .3) / .7), dx = o.v ? dir * o.v * P * (Math.max(0, n) + (s >= 0 ? fr : 0)) : 0;
    R = grisCR(put_, t, x + dx, z, { ...base, anim: c.p < .3 || c.p > .9 ? 'vaso0' : 'vaso1', y: (o.y ?? 0) + c.y }); vaso = [R.mano[0] + dir * 1.5 * k, R.mano[1] + 2 * k, z - 3]; }
  else if (anim === 'mira') R = grisCR(put_, t, x, z, { ...base, anim: u > .55 && u < .66 ? 'miraP' : u > .12 ? 'mira' : 'quieto0' });
  else R = grisCR(put_, t, x, z, { ...base, anim, u: o.u, t0: o.t0, v: o.v });
  /* la tarjeta de fichar (cartulina clara con su raya) y el vaso de café (de plástico, humeando) */
  if (tarjeta) { const [tx, ty, tz] = tarjeta; put_(tz, () => { const s = PS(tz) * U * k, p = toPx(PJ(tx, -ty, tz)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); ctx.rotate(dir * -.12);
    ctx.fillStyle = 'rgb(226,224,214)'; ctx.fillRect(-3 * s, -9 * s, 6 * s, 9 * s); ctx.fillStyle = 'rgb(90,92,100)'; ctx.fillRect(-2.4 * s, -7.6 * s, 4.8 * s, Math.max(1, .8 * s)); ctx.fillRect(-2.4 * s, -5.6 * s, 3.2 * s, Math.max(1, .6 * s));
    ctx.strokeStyle = 'rgba(60,60,70,.8)'; ctx.lineWidth = Math.max(1, .4 * s); ctx.strokeRect(-3 * s, -9 * s, 6 * s, 9 * s); ctx.restore(); T0(); }); }
  if (vaso) { const [vx, vy, vz] = vaso; put_(vz, () => { const s = PS(vz) * U * k, p = toPx(PJ(vx, -vy, vz)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(Math.round(p[0]), Math.round(p[1]));
    ctx.fillStyle = 'rgb(236,234,226)'; ctx.beginPath(); ctx.moveTo(-3 * s, -9 * s); ctx.lineTo(3 * s, -9 * s); ctx.lineTo(2.2 * s, 0); ctx.lineTo(-2.2 * s, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(70,70,80,.8)'; ctx.lineWidth = Math.max(1, .4 * s); ctx.stroke();
    ctx.fillStyle = 'rgb(84,60,44)'; ctx.fillRect(-2.7 * s, -9 * s, 5.4 * s, Math.max(1, .9 * s));
    ctx.strokeStyle = 'rgba(240,240,240,.5)'; for (let i = 0; i < 2; i++) { const ph = (t * .7 + i * .5) % 1; ctx.globalAlpha = .6 * (1 - ph); ctx.beginPath(); ctx.moveTo((i - .5) * 2 * s, -10 * s - ph * 8 * s); ctx.quadraticCurveTo((i - .5) * 2 * s + 2 * s * Math.sin(t * 3 + i), -13 * s - ph * 8 * s, (i - .5) * 2 * s, -16 * s - ph * 8 * s); ctx.stroke(); }
    ctx.restore(); T0(); }); }
  return { ...R, tarjeta, vaso, clac }; }

/* los instantes para el sonido (en segundos desde el t0 de cada animación de duración GRI_CR.DUR) */
function griTiemposCR() { const D = GRI_CR.DUR;
  return { salto: GRI_CR.SALTO, cae: { salto: 0, aterriza: .3 * D.cae, cae: .78 * D.cae }, gira: { fin: D.gira }, agarra: { agarra: .35 * D.agarra, tiron: .16 },
    empujado: { golpe: 0 }, vuela: { golpe: 0, cae: D.vuela }, chof: { blando: 0, dobla: .55 * D.chof, pasta: .82 * D.chof }, blanco: { fin: D.blanco },
    dobla: { pliegue1: .15 * D.dobla, pliegue2: .45 * D.dobla, suelo: D.dobla }, nace: { sale: 0, suelo: .3 * D.nace, levanta: .3 * D.nace, despliega: .55 * D.nace, listo: .9 * D.nace },
    ficha: { clac: .5 * D.ficha }, mira: { parpadeo: .55 * D.mira } }; }

/* HORNEAR AL CARGAR (solo en este especial): las poses de la turba con cada defecto, y las del becario */
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(['Fotocopiando a SKI (sin el éter)…', () => {
  for (const d of GRI_CR.DEF) for (const p of ['quieto0', 'quieto1', 'cojea0', 'cojea1', 'cojea2', 'cojea3']) griLienzoCR(p, d);
  for (let i = 0; i <= 4; i++) for (const d of GRI_CR.DEF) griLienzoCR('@miraAtras:' + i, d);
  for (const p of ['tambalea', 'alcanza', 'tira0', 'tira1', 'empuja', 'vuela0']) griLienzoCR(p, 'normal');
  for (const p of ['quieto0', 'quieto1', 'sentado0', 'sentado1', 'ficha', 'vaso0', 'vaso1', 'mira', 'miraP']) griLienzoCR(p, 'normal', true); }]);

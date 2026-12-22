/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · SKI, BRUSCA Y PLIEGO EN ALMAGRE (KC3) · prefijo skc
   No toca ../src: AMPLÍA desde aquí las tablas de la serie (este archivo se concatena después de ski/src y de la caja ALMAGRE):
   · SKI: SKI.ANIM.tres4[anim] = [cuadros] con el vocabulario de poses de SKI_ANIM_34 (+ SKI.ANIM_T, SKI.UNA, SKI.FASE, SKI.SENTADO,
     SKI.SITIO, SKI.DESPLAZA). Los cuadros se hornean solos la primera vez que se piden (elencoCanvas, en caché por cuadro).
   · Brusca y Pliego: REP_ANIM_SK[id][anim] (+ REP_ANIM_T_SK, REP_UNA_SK, REP_CAP5_SK para que monstruoSK devuelva R.boca / R.testa) y,
     para lo que su dibujo no trae (el clavel o el vale en la boca, el chorro de agua, las cuatro copias, el vale en la lengua, el
     contrato en la boca del cofre), se envuelve ELENCO[id].frame: llama al de siempre y pinta lo suyo encima en SUS píxeles y su paleta.
   · Lo que no es del dibujo (gotas, brillo de lo mojado, charco, nenúfar, torrija, vaso, la curva del tajo, el chorro de la fuente, los
     anillos en el agua) lo pinta skiCR por encima, en los anclajes de R.
   API (ver la cabecera de cada función):
     skiCR(put_, t, x, z, o)         SKI en Almagre. Mete solo skiEstadoSK(t) (o.estado: false para no), k: SKI_K_CR, grande: true.
     skcBruscaCR(put_, t, x, z, o)   Brusca (+ o.patitos: los tres patitos detrás, en el agua o en tierra).
     skcPliegoCR(put_, t, x, z, o)   Pliego (+ el chorro de escupeAgua; R.boca).
     cuacCR(D, t)                    el «...Cuac.» de Ramiro con la traducción de Grímr como subtítulo pegado debajo de su bocadillo.
     skcFlotaYCR(agua) · skcSaleYCR(u, hondo) · skcPlacajeYCR(u, alto) · skcParabolaCR(u, A, B, alto)   alturas y caminos de ayuda.
   ===================================================================== */
const SKC_R_CR = Math.round;
/* ---------- SKI: las animaciones nuevas (vista tres4; píxeles de SKI, 2,6 cm; el pie en [22, 60], y hacia abajo) ---------- */
{ const r = SKC_R_CR, sin = Math.sin, cos = Math.cos, PI2 = Math.PI * 2, ML = { manosLibres: true };
  const SQ = { ...ML, dy: 12, hx: 2, hy: 2, cerca: [[28, 51], [23, 57], 'plano'], lejos: [[33, 50], [29, 56], 'plano'], brazoDelante: true, bC: { el: [4, 5], ha: [10, 6] }, bL: { el: [2, 5], ha: [4, 10] } };
  const G = { cerca: [[18, 48], [15, 57], 'plano'], lejos: [[28, 47], [30, 56], 'plano'] }, LU = { dy: 2, cerca: [[15, 50], [9, 57], 'punta'], lejos: [[32, 49], [35, 56], 'plano'] };
  /* dos manos en el puño: la mano absoluta H → bC y bL relativos a cada hombro (16, 25) y (29, 24) */
  const dos = (H, esp, dx = 0, dy = 0) => ({ bC: { el: [r((H[0] - 16 - dx) * .55) - 1, r((H[1] - 25 - dy) * .5) + 2], ha: [H[0] - 16 - dx, H[1] - 25 - dy], esp }, bL: { el: [r((H[0] - 29 - dx) * .5), r((H[1] - 24 - dy) * .5) + 2], ha: [H[0] - 29 - dx, H[1] - 24 - dy] } });
  const T = SKI_ANIM_34, P4 = skiPunta4;
  const SENT = (f) => ({ dy: 21, bajoSuelo: true, ...f });
  Object.assign(SKI_ANIM_34, {
    /* FLOTA: sale a la superficie (el agua le llega al pecho: skcFlotaYCR); pedalea, la izquierda rema a ras de agua y Ganga, fuera, en alto */
    flota: Array.from({ length: 8 }, (_, i) => { const a = i / 8 * PI2, s = sin(a), c = cos(a); return P4({ capa: i / 8, dy: r(s), vuelo: -.1, hx: r(.6 * c), ojos: i === 5 ? 'parpadeo' : 'sarcasmo',
      cerca: [[19 - r(2 * s), 47 + r(s)], [16 - r(3 * s), 55 + r(s)], 'punta'], lejos: [[27 + r(2 * s), 46 + r(s)], [30 + r(3 * s), 54 + r(s)], 'aire'], brazoDelante: true,
      bC: { el: [2, -5], ha: [4, -11], esp: 78 + 5 * s }, bL: { el: [6, 3 + r(s)], ha: [11, 5 + r(2 * c)] } }); }),
    /* la cabeza vuelta (para girar sobre sí mismo: skiCR con o.gira) */
    flotaAtras: Array.from({ length: 8 }, (_, i) => { const s = sin(i / 8 * PI2); return P4({ capa: i / 8, dy: r(s), vuelo: -.1, hx: -1, cabezaAtras: true, ojos: 'sarcasmo', brazoDelante: true,
      bC: { el: [2, -5], ha: [3, -11], esp: 84 }, bL: { el: [6, 3], ha: [11, 4 + r(s)] } }); }),
    /* SALE DEL AGUA por su pie: vadea con Ganga en alto, sube un pie a la orilla, el otro, y se planta (la altura: skcSaleYCR) */
    saleAgua: Array.from({ length: 16 }, (_, i) => { const u = i / 15, A = T.andar[i % 8];
      if (u > .86) return P4({ capa: i / 16, dy: i === 14 ? 1 : 0, vuelo: -.05, ojos: i === 15 ? 'sarcasmo' : 'neutro', bC: { el: [1, 6], ha: [2, 11], esp: -110 } });
      return P4({ ...A, capa: i / 16, vuelo: -.05, ojos: 'sarcasmo', hx: 1, brazoDelante: true, bC: { el: [3, -3], ha: [6, -8], esp: 58 }, bL: { el: [6, 0], ha: [10, -2 + (i % 2)] } }); }),
    /* TORRIJA (fase): la mira (en la izquierda), mira alrededor, se la come (mofletes) y le gusta. skiCR pinta la torrija en R.manoI */
    torrija: skiInter4([[0, { ...ML, hx: 1, hy: 2, bL: { el: [5, 4], ha: [9, 3] }, ojos: 'neutro' }], [.18, { ...ML, hx: 1, hy: 2, bL: { el: [5, 4], ha: [9, 3] }, ojos: 'parpadeo' }],
      [.32, { ...ML, hx: -1, hy: 0, cabezaAtras: true, bL: { el: [5, 4], ha: [9, 3] }, ojos: 'neutro' }], [.46, { ...ML, hx: 2, hy: -1, bL: { el: [5, 4], ha: [9, 3] }, ojos: 'sarcasmo' }],
      [.6, { ...ML, hx: 1, hy: 1, bL: { el: [4, 3], ha: [6, -6] }, ojos: 'neutro' }], [.7, { ...ML, hx: 1, hy: 1, mofletes: true, bL: { el: [4, 3], ha: [6, -7] }, ojos: 'parpadeo' }],
      [.84, { ...ML, hy: 1, mofletes: true, bL: { el: [3, 5], ha: [5, 5] }, ojos: 'risa' }], [1, { ...ML, bL: { el: [3, 5], ha: [5, 4] }, ojos: 'risa' }]], 16),
    /* SALTO del susto (la cartulina): se encoge, salta con los brazos arriba y cae */
    salto: [{ dy: 4, hx: 1, hy: 2, cerca: [[23, 52], [20, 57], 'plano'], lejos: [[28, 51], [27, 56], 'plano'], bC: { el: [2, 6], ha: [5, 9], esp: -60 }, bL: { el: [3, 4], ha: [6, 7] }, ojos: 'alarma' },
      { dy: -6, hy: -1, cerca: [[21, 41], [20, 49], 'aire'], lejos: [[26, 40], [27, 48], 'aire'], bC: { el: [-3, -5], ha: [-6, -11], esp: 118 }, bL: { el: [5, -5], ha: [9, -10] }, vuelo: -.5, ojos: 'alarma', fx: ['sudor'] },
      { dy: -9, hy: -1, cerca: [[22, 38], [18, 44], 'aire'], lejos: [[27, 37], [30, 43], 'aire'], bC: { el: [-3, -6], ha: [-6, -12], esp: 112 }, bL: { el: [5, -6], ha: [9, -11] }, vuelo: -.6, ojos: 'alarma', fx: ['sudor'] },
      { dy: -4, cerca: [[21, 43], [21, 52], 'aire'], lejos: [[26, 42], [27, 51], 'aire'], bC: { el: [-4, -2], ha: [-8, -6], esp: 140 }, bL: { el: [5, -2], ha: [9, -6] }, vuelo: .3, ojos: 'alarma' },
      { dy: 3, hy: 1, cerca: [[23, 51], [19, 57], 'plano'], lejos: [[28, 50], [28, 56], 'plano'], bC: { el: [-3, 4], ha: [-6, 7], esp: -150 }, bL: { el: [4, 4], ha: [8, 6] }, vuelo: .2, ojos: 'alarma' },
      { hx: -1, bC: { el: [3, 4], ha: [7, 3], esp: 30 }, bL: { el: [3, 4], ha: [5, 2] }, brazoDelante: true, ojos: 'alarma' }].map((f, i) => P4({ capa: i / 6, ...f })),
    /* PATADA a la puerta: recoge la pierna cercana y la estira de un golpe a la altura de la cadera (SKI.SITIO.patadaPuerta.pie) */
    patadaPuerta: [{ hx: -1, cerca: [[22, 46], [20, 54], 'aire'], ojos: 'sarcasmo' }, { dx: -1, hx: -2, cerca: [[27, 40], [23, 47], 'aire'], vuelo: .1, ojos: 'sarcasmo' },
      { dx: -2, hx: -3, hy: 1, cerca: [[30, 38], [38, 38], 'aire'], vuelo: .35, ojos: 'alarma' }, { dx: -2, hx: -3, hy: 1, cerca: [[30, 38], [39, 38], 'aire'], vuelo: .3, ojos: 'alarma' },
      { dx: -2, hx: -2, cerca: [[30, 39], [38, 39], 'aire'], vuelo: .2, ojos: 'sarcasmo' }, { dx: -1, hx: -1, cerca: [[27, 41], [23, 48], 'aire'], vuelo: .1, ojos: 'sarcasmo' },
      { cerca: [[22, 47], [21, 56], 'punta'], ojos: 'sarcasmo' }, { ojos: 'sarcasmo' }].map((f, i) => P4({ capa: i / 8, lejos: [[25, 47], [25, 56], 'plano'], bC: { el: [-3, 5], ha: [-5, 9], esp: -140 }, bL: { el: [4, 3], ha: [7, 1] }, ...f })),
    /* COGE EL VASO al vuelo con la izquierda, por reflejo, a la altura de la barra; se lo lleva a la cara y se queda mirándolo (skiCR: el vaso en R.manoI) */
    cogeVaso: [{ hx: -1, bL: { el: [3, 5], ha: [5, 9] }, ojos: 'sarcasmo' }, { bL: { el: [6, 0], ha: [11, -3] }, ojos: 'alarma' }, { hx: 1, bL: { el: [6, -1], ha: [12, -4] }, ojos: 'alarma' },
      { hx: 1, bL: { el: [6, -1], ha: [12, -4] }, ojos: 'neutro' }, { hx: 2, hy: 1, bL: { el: [5, 1], ha: [8, -6] }, ojos: 'neutro' }, { hx: 2, hy: 1, bL: { el: [5, 1], ha: [8, -6] }, ojos: 'parpadeo' },
      { hx: 2, hy: 1, bL: { el: [5, 1], ha: [8, -6] }, ojos: 'neutro' }, { hx: 2, hy: 2, bL: { el: [5, 1], ha: [8, -6] }, ojos: 'sarcasmo' }].map((f, i) => P4({ capa: i / 8, bC: { el: [1, 6], ha: [3, 10], esp: -70 }, ...f })),
    miraVaso: [0, 0, 1, 0].map((s, i) => P4({ capa: i / 4, hx: 2, hy: 1 + s, bL: { el: [5, 1], ha: [8, -6] }, bC: { el: [1, 6], ha: [3, 10], esp: -70 }, ojos: i === 2 ? 'parpadeo' : 'neutro' })),
    /* EN EL SUELO con el vaso en alto, sin derramar una gota (sentado: o.y = el suelo) */
    sueloVaso: [0, 0, 1, 0].map((s, i) => P4(SENT({ capa: i / 4, hx: -1, hy: 1 + s, cerca: [[30, 58], [39, 59], 'punta'], lejos: [[33, 57], [42, 58], 'punta'], bL: { el: [3, -6], ha: [5, -13 + s] }, bC: { el: [-3, 5], ha: [-6, 9], esp: 190 },
      ojos: ['sarcasmo', 'sarcasmo', 'parpadeo', 'dolor'][i] }))),
    /* TAJO A DOS MANOS (fase): arriba, por encima de la cabeza, y abajo; la hoja, curva, pasa por encima del pato y la punta cae delante (R.curva) */
    tajoDos: skiInter4([[0, { ...G, dy: 1, brazoDelante: true, ...dos([28, 33], 45), ojos: 'sarcasmo' }],
      [.3, { ...G, dy: 1, dx: -1, hx: -1, brazoDelante: true, ...dos([20, 12], 128, -1, 1), vuelo: .1, ojos: 'sarcasmo', doblez0: .8 }],
      [.42, { ...G, dy: 1, dx: -1, hx: -1, hy: -1, brazoDelante: true, ...dos([19, 11], 140, -1, 1), vuelo: .15, ojos: 'alarma', doblez0: .8 }],
      [.62, { ...LU, dx: 2, hx: 1, brazoDelante: true, ...dos([31, 21], 25, 2, 2), vuelo: .35, ojos: 'alarma', doblez0: .8 }],
      [.8, { ...LU, dx: 3, hx: 2, hy: 1, brazoDelante: true, ...dos([33, 29], 2, 3, 2), vuelo: .3, ojos: 'alarma', doblez0: .8 }],
      [1, { ...LU, dx: 3, hx: 2, hy: 1, brazoDelante: true, ...dos([33, 29], 2, 3, 2), vuelo: .15, ojos: 'sarcasmo', doblez0: .8 }]], 16),
    /* VUELA: sale despedido (la escena lo lleva: skcParabolaCR) */
    vuela: [{ dx: -2, hx: -2, bC: { el: [-4, -3], ha: [-8, -7], esp: 150 }, bL: { el: [4, -4], ha: [8, -9] }, vuelo: -.4, ojos: 'alarma', fx: ['impactoL'] },
      { dx: -3, dy: -3, hx: -2, hy: -1, cerca: [[23, 43], [29, 47], 'aire'], lejos: [[27, 42], [33, 45], 'aire'], bC: { el: [-5, -3], ha: [-9, -8], esp: 160 }, bL: { el: [5, -5], ha: [9, -10] }, vuelo: -.6, ojos: 'dolor' },
      { dx: -3, dy: -3, hx: -2, cerca: [[23, 43], [30, 46], 'aire'], lejos: [[27, 42], [34, 44], 'aire'], bC: { el: [-6, -1], ha: [-10, -4], esp: 170 }, bL: { el: [6, -3], ha: [10, -7] }, vuelo: -.7, ojos: 'alarma' },
      { dx: -3, dy: -3, hx: -2, hy: -1, cerca: [[23, 43], [29, 47], 'aire'], lejos: [[27, 42], [33, 45], 'aire'], bC: { el: [-5, -4], ha: [-8, -9], esp: 150 }, bL: { el: [5, -2], ha: [10, -5] }, vuelo: -.6, ojos: 'dolor' },
      { dx: -3, dy: -2, hx: -2, cerca: [[23, 44], [30, 48], 'aire'], lejos: [[27, 43], [34, 46], 'aire'], bC: { el: [-6, -2], ha: [-10, -5], esp: 165 }, bL: { el: [6, -4], ha: [10, -8] }, vuelo: -.7, ojos: 'alarma' },
      { dx: -3, dy: -2, hx: -2, cerca: [[23, 44], [30, 48], 'aire'], lejos: [[27, 43], [34, 46], 'aire'], bC: { el: [-6, -2], ha: [-10, -5], esp: 165 }, bL: { el: [6, -4], ha: [10, -8] }, vuelo: -.7, ojos: 'dolor' }].map((f, i) => P4({ capa: i / 6, ...f })),
    /* SENTADO DENTRO DE LA FUENTE, chorreando (o.y = el fondo del pilón): las rodillas arriba, los brazos en ellas, Ganga floja */
    fuente: [0, 0, 1, 0].map((s, i) => P4(SENT({ capa: i / 4, hx: 1, hy: 2 + s, cerca: [[29, 50], [33, 60], 'plano'], lejos: [[33, 49], [37, 59], 'plano'], brazoDelante: true,
      bC: { el: [6, 3], ha: [10, 0], esp: 64 }, bL: { el: [3, 4], ha: [7, 1] }, ojos: ['sarcasmo', 'triste', 'parpadeo', 'sarcasmo'][i] }))),
    /* EN UN BANCO QUE LE QUEDA PEQUEÑO (o.y = el asiento; los pies, 34 cm más abajo): las rodillas arriba; habla con las manos (Ganga, en la vaina) */
    banco: [[9, -2, 8, 2, 1], [10, -5, 10, 0, 1], [8, 1, 7, 5, 0], [11, -3, 11, -2, 1], [9, 0, 8, 3, 0], [7, 4, 6, 6, 0]].map(([lx, ly, cx, cy, pa], i) => P4(SENT({ ...ML, capa: i / 6, hy: 1, hx: i === 3 ? 2 : 1,
      cerca: [[30, 54], [33, 73], 'plano'], lejos: [[34, 53], [37, 72], 'plano'], brazoDelante: true, bL: { el: [r(lx / 2) + 1, r(ly / 2) + 2], ha: [lx, ly] }, palma: !!pa,
      bC: { el: [r(cx / 2) + 1, r(cy / 2) + 2], ha: [cx, cy] }, ojos: i === 4 ? 'parpadeo' : i % 2 ? 'sarcasmo' : 'neutro' }))),
    /* en el banco, con el vale en alto en la izquierda (R.manoI) */
    bancoVale: [0, 1].map((s, i) => P4(SENT({ ...ML, capa: i / 2, hy: 1, hx: 2, cerca: [[30, 54], [33, 73], 'plano'], lejos: [[34, 53], [37, 72], 'plano'], brazoDelante: true,
      bL: { el: [5, 0], ha: [9, -6 + s] }, bC: { el: [3, 5], ha: [6, 6] }, ojos: s ? 'sarcasmo' : 'neutro' }))),
    /* ESCUDO (no lleva): empuja con el antebrazo de éter por delante, de pie firme (SKI.SITIO.escudo) */
    escudo: [{ ...G, bC: { el: [5, 2], ha: [6, -6], esp: -96 }, ojos: 'sarcasmo' },
      { cerca: [[17, 48], [13, 57], 'punta'], lejos: [[30, 47], [33, 56], 'plano'], dx: 3, hx: 2, bC: { el: [8, 1], ha: [10, -6], esp: -96 }, vuelo: .3, ojos: 'alarma' },
      { cerca: [[17, 48], [13, 57], 'punta'], lejos: [[30, 47], [33, 56], 'plano'], dx: 4, hx: 2, bC: { el: [8, 1], ha: [11, -6], esp: -96 }, vuelo: .35, ojos: 'alarma' },
      { cerca: [[17, 48], [13, 57], 'punta'], lejos: [[30, 47], [33, 56], 'plano'], dx: 4, hx: 2, bC: { el: [8, 1], ha: [11, -6], esp: -96 }, vuelo: .2, ojos: 'sarcasmo' },
      { ...G, dx: 2, hx: 1, bC: { el: [6, 2], ha: [8, -5], esp: -100 }, ojos: 'sarcasmo' }, { ...G, bC: { el: [3, 5], ha: [6, 4], esp: -40 }, ojos: 'sarcasmo' }].map((f, i) => P4({ capa: i / 6, brazoDelante: true, bL: { el: [1, 5], ha: [-1, 8] }, ...f })),
    /* TROPIEZA y se lleva a tres por delante: tropieza, se va de bruces y resbala tumbado (SKI.SITIO.tropieza.barre; DESPLAZA 18) */
    tropieza: [T.tropiezo[0], T.tropiezo[1], T.tropiezo[2],
      P4({ capa: .6, dx: 8, dy: 6, hx: 5, hy: 4, cerca: [[21, 52], [13, 57], 'punta'], lejos: [[30, 50], [34, 53], 'aire'], brazoDelante: true, bC: { el: [7, 2], ha: [12, 4], esp: 8 }, bL: { el: [6, 2], ha: [11, 4] }, vuelo: .6, ojos: 'alarma' }),
      ...[10, 13, 15, 17, 18, 18].map((dx, i) => ({ tumbado: true, herida: false, suelo: 'arena', dx, capa: (i % 4) / 4, alza: i < 2 ? 1 : 0, cab: [2, 1, 0, 0, 1, 0][i], rodilla: .2 * (i % 2),
        bC: { el: [33, 53], ha: [45, 55], tip: [67, 52 + (i % 2)] }, bL: { el: [31, 52], ha: [43, 55] }, ojos: i < 3 ? 'alarma' : i === 5 ? 'sarcasmo' : 'dolor', fx: i < 4 ? ['polvo'] : [], polvo: [[48, 57], [52, 56]] }))],
    /* LA MANO EN EL CRISTAL (fase): levanta la mano negra, se la mira y la planta entera sobre el cristal (R.mano, a 88 cm del suelo) */
    manoCristal: skiInter4([[0, { ...ML }], [.28, { ...ML, brazoDelante: true, hx: -1, hy: -1, bC: { el: [7, -1], ha: [14, -9] }, ojos: 'neutro' }],
      [.45, { ...ML, brazoDelante: true, hx: -1, hy: -1, bC: { el: [7, -1], ha: [14, -10] }, ojos: 'brillo' }], [.72, { ...ML, brazoDelante: true, dx: 2, hx: 3, hy: 1, bC: { el: [9, -1], ha: [18, -2] }, ojos: 'sarcasmo' }],
      [1, { ...ML, brazoDelante: true, dx: 2, hx: 3, hy: 1, bC: { el: [9, -1], ha: [18, -2] }, ojos: 'neutro' }]], 16),
    /* PLACAJE (fase): se agacha, se tira en plancha y cae de bruces con los brazos por delante (lleva al pato: SKI.SITIO.placaje.abrazo; alto: skcPlacajeYCR) */
    placaje: [P4({ ...SQ, manosLibres: true, brazoDelante: false, bC: { el: [-3, 4], ha: [-6, 6] }, bL: { el: [-2, 4], ha: [-5, 7] }, ojos: 'sarcasmo' }), P4({ ...SQ, manosLibres: true, dy: 14, hx: 3, hy: 3, brazoDelante: false, bC: { el: [-4, 3], ha: [-7, 4] }, bL: { el: [-3, 3], ha: [-6, 5] }, ojos: 'alarma' }),
      P4({ ...ML, dx: 3, dy: -2, hx: 5, hy: 3, cerca: [[17, 46], [9, 50], 'aire'], lejos: [[23, 45], [16, 48], 'aire'], brazoDelante: true, bC: { el: [7, 1], ha: [13, 2] }, bL: { el: [6, 1], ha: [12, 2] }, vuelo: .7, ojos: 'alarma' }),
      ...[0, 1, 2, 3, 5, 7, 8, 8, 8].map((dx, i) => ({ tumbado: true, herida: false, suelo: 'arena', dx, capa: (i % 4) / 4, alza: i < 4 ? 2 - (i >> 1) : 0, cab: i < 4 ? 2 : [1, 0, 0, 1, 0][i - 4], rodilla: 0,
        bC: { el: [33, 51 + (i < 4 ? 0 : 2)], ha: [45, 53 + (i < 4 ? 0 : 3)] }, bL: { el: [32, 50 + (i < 4 ? 0 : 2)], ha: [44, 52 + (i < 4 ? 0 : 3)] },
        ojos: i < 4 ? 'alarma' : i < 6 ? 'dolor' : i === 7 ? 'parpadeo' : 'sarcasmo', fx: i === 4 || i === 5 ? ['polvo'] : [], polvo: [[46, 57], [-10, 57]] }))],
    /* TUMBADO de bruces con los brazos por delante, resollando (bucle) */
    tumbado: [0, 1, 1, 0].map((s, i) => ({ tumbado: true, herida: false, suelo: 'arena', dx: 0, capa: i / 4, alza: 0, cab: s, rodilla: .1 * s, bC: { el: [33, 53], ha: [45, 56] }, bL: { el: [32, 52], ha: [44, 55] }, ojos: i === 2 ? 'parpadeo' : 'dolor' })),
  });
  Object.assign(SKI_ANIM_T_34, { flota: .2, flotaAtras: .2, saleAgua: .16, torrija: .2, salto: .07, patadaPuerta: .08, cogeVaso: .07, miraVaso: .5, sueloVaso: .5, tajoDos: .07, vuela: .1, fuente: .45, banco: .35, bancoVale: .6,
    escudo: .09, tropieza: .09, manoCristal: .14, placaje: .08, tumbado: .5 });
  SKI.UNA.push('saleAgua', 'torrija', 'salto', 'patadaPuerta', 'cogeVaso', 'tajoDos', 'vuela', 'escudo', 'tropieza', 'manoCristal', 'placaje');
  SKI.FASE.push('saleAgua', 'torrija', 'tajoDos', 'manoCristal', 'placaje');
  SKI.SENTADO.push('sueloVaso', 'fuente', 'banco', 'bancoVale');
  Object.assign(SKI.DESPLAZA.tres4, { tropieza: 18, placaje: 8 });
  Object.assign(SKI.SITIO, { patadaPuerta: { pie: [16, 22] }, escudo: { escudo: [15, 36] }, tropieza: { barre: [42, 5] }, placaje: { abrazo: [30, 5] }, manoCristal: { cristal: [16, 37] }, tajoDos: { pato: [24, 0] } });
}
/* lo que se ve por encima del agua (y = la altura de los pies para que el agua le llegue al pecho) y otros caminos */
function skcFlotaYCR(agua = -6) { return agua - 76; }
function skcSaleYCR(u, hondo = 80) { const k = Math.max(0, Math.min(1, u / .86)); return -hondo * (1 - k * k * (3 - 2 * k)); }
function skcPlacajeYCR(u, alto = 26) { const k = (u - .15) / .55; return k <= 0 || k >= 1 ? 0 : alto * Math.sin(k * Math.PI); }
function skcParabolaCR(u, A, B, alto = 120) { const k = Math.max(0, Math.min(1, u)); return [A[0] + (B[0] - A[0]) * k, (A[1] || 0) + ((B[1] || 0) - (A[1] || 0)) * k + 4 * alto * k * (1 - k), A[2] + (B[2] - A[2]) * k]; }

/* ---------- utilidades de pintura en el mundo (dentro de un put_) ---------- */
const SKC_HASH_CR = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
/* una figura de píxeles (filas + paleta) con su ancla [ax, ay] (en píxeles de la figura) en el punto del mundo (x, y, z), del tamaño de los píxeles de SKI */
function skcFiguraCR(rows, pal, x, y, z, o = {}) { if (z - CAM.z < 15) return; const cell = pxCell('ski4', z, o.k ?? SKI_K_CR) * (o.s ?? 1), P = pxFoot(x, y, z), ax = o.ax ?? rows[0].length / 2, ay = o.ay ?? rows.length;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(P[0]), Math.round(P[1])); if (o.rot) ctx.rotate(o.rot); if (o.flip) ctx.scale(-1, 1);
  const c = Math.max(1, Math.round(cell));
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const col = pal[row[i]]; if (!col) continue; ctx.fillStyle = col; ctx.fillRect(Math.round((i - ax) * c), Math.round((j - ay) * c), c, c); } });
  ctx.restore(); T0(); }
const SKC_NENUFAR_CR = { rows: ['...dddddd...', '.ddgGGGGgdd.', 'dgGGGG.GGGgd', 'dGGgGG..GGGd', '.dGGGGGGGGd.', '...dddddd...'], flor: ['.pP.', 'pPPp', '.ff.'],
  pal: { d: 'rgb(34,78,46)', g: 'rgb(124,184,96)', G: 'rgb(78,146,74)', p: 'rgb(255,226,236)', P: 'rgb(238,150,186)', f: 'rgb(250,214,90)' } };
function skcNenufarCR(x, y, z, o = {}) {   /* respaldo: skiCR usa el de KC2 (utiNenufarCR, src/24_utileria.js) si existe */
  const N = SKC_NENUFAR_CR; skcFiguraCR(N.rows, N.pal, x, y, z, { ...o, ay: 5 }); if (o.flor !== false) skcFiguraCR(N.flor, N.pal, x + (o.flip ? 3 : -3), y + 2.6, z, { ...o, ay: 3 }); }
/* el vale de comedor en una mano o en una lengua (el dibujo es de KC2: utiValeCR; respaldo: un cartoncito con su raya roja) */
function skcValeCR(x, y, z, o = {}) {   /* respaldo: skiCR usa el de KC2 (utiValeCR) si existe */
  skcFiguraCR(o.reverso ? ['wwwwwwww', 'wkkkkkww', 'wkkkwkkw', 'wwkkkkww', 'wwwwwwrw'] : ['wwwwwwww', 'wrrrrrrw', 'wkkwkkkw', 'wkkkkwkw', 'wwwwwwww'], { w: 'rgb(244,238,218)', k: 'rgb(90,84,80)', r: 'rgb(196,60,56)' }, x, y, z, { ay: 2.5, ...o }); }
/* gotas que caen de un punto (fase propia por semilla), charco y brillos de la tela mojada */
function skcGotasCR(t, P, n, m, seed, caida = 40, suelo = -1e9) { if (!P || P[2] - CAM.z < 15) return; const cell = Math.max(1, Math.round(pxCell('ski4', P[2], SKI_K_CR)));
  for (let i = 0; i < n; i++) { const v = (t * (.55 + .5 * m) * (.8 + .4 * SKC_HASH_CR(i, seed)) + SKC_HASH_CR(i, seed + 3)) % 1, d = Math.min(v * v * caida, P[1] - suelo), Q = pxFoot(P[0] + (SKC_HASH_CR(i, seed + 5) - .5) * 9, P[1] - d, P[2]);
    if (v * v * caida > P[1] - suelo + 3) continue; ctx.globalAlpha = (v < .1 ? v / .1 : 1 - v * .7) * Math.min(1, m * 1.3); ctx.fillStyle = 'rgb(190,226,244)'; ctx.fillRect(Math.round(Q[0]), Math.round(Q[1]), cell, cell * (v > .3 ? 2 : 1)); ctx.fillStyle = '#fff'; ctx.fillRect(Math.round(Q[0]), Math.round(Q[1]), Math.max(1, cell >> 1), Math.max(1, cell >> 1)); } }
function skcCharcoCR(t, x, z, rx, a = 1) { if (z - CAM.z < 15 || rx < 2) return; const c = pxFoot(x, .1, z), e = pxFoot(x + rx, .1, z), f = pxFoot(x, .1, z + rx * .55), RX = Math.abs(e[0] - c[0]), RY = Math.max(1.5, RX * .2, Math.abs(f[1] - c[1]));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .5 * a; ctx.fillStyle = 'rgb(60,86,104)'; ctx.beginPath(); ctx.ellipse(c[0], c[1], RX, RY, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = .35 * a; ctx.fillStyle = 'rgb(210,236,250)'; ctx.beginPath(); ctx.ellipse(c[0] - RX * .25, c[1] - RY * .2, RX * .45, RY * .32, 0, 0, Math.PI * 2); ctx.fill();
  /* los anillos de las gotas que caen en él */ ctx.strokeStyle = 'rgba(230,246,255,.7)'; ctx.lineWidth = Math.max(1, RY * .12);
  for (let i = 0; i < 2; i++) { const v = (t * .9 + i * .5) % 1, sx = c[0] + (SKC_HASH_CR(Math.floor(t * .9 + i * .5), i) - .5) * RX, rr = v * RX * .35; ctx.globalAlpha = (1 - v) * .8 * a; ctx.beginPath(); ctx.ellipse(sx, c[1], rr + 1, (rr + 1) * RY / RX, 0, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore(); T0(); }
/* anillos en la superficie del agua alrededor de quien flota (en y = superficie) */
function skcAnillosCR(t, x, y, z, R = 40, a = 1) { if (z - CAM.z < 15) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = 'rgba(236,248,255,1)';
  for (let i = 0; i < 3; i++) { const v = (t * .45 + i / 3) % 1, rr = R * (.5 + v), c = pxFoot(x, y, z), e = pxFoot(x + rr, y, z), f = pxFoot(x, y, z + rr * .5), RX = Math.abs(e[0] - c[0]), RY = Math.max(1, Math.abs(f[1] - c[1]));
    ctx.globalAlpha = (1 - v) * .55 * a; ctx.lineWidth = Math.max(1, RY * .08); ctx.beginPath(); ctx.ellipse(c[0], c[1], RX, RY, 0, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore(); T0(); }
/* la hoja de Ganga, punto a punto, como la dibuja skiGanga (px de dibujo de SKI): de la mano ha a la punta pedida tip, con su curva D */
function skcHojaCR(ha, tip, D, recta = 0) { const hx = ha[0] + .5, hy = ha[1] + 1, L = Math.max(4, Math.hypot(tip[0] - hx, tip[1] - hy)), ux = (tip[0] - hx) / L, uy = (tip[1] - hy) / L, px = -uy, py = ux, RC = 1 - recta, out = [];
  const bend = d => { const k = Math.max(0, d - 2) / Math.max(1, L - 2); return (L * (.03 * k + (.04 + .5 * D) * k * k) + (k > .5 ? .6 : 0)) * RC; };
  for (let d = 2; d <= L + .01; d += (L - 2) / 6) { const b = bend(d); out.push([hx + ux * d + px * b, hy + uy * d + py * b]); } return out; }

/* =====================================================================
   skiCR(put_, t, x, z, o) · SKI en Almagre. Llama a skiSK(put_, t, x, z, { ...skiEstadoSK(t), ...o, k: SKI_K_CR, grande: true }) y añade:
   · o.mojado (0…1; de serie el de skiEstadoSK): gotas de la capucha, de la punta de Ganga y del bajo de la capa; brillos en la tela; un charquito
     a los pies si está quieto (anim de reposo, sentado o tumbado) y en el suelo (o.charco: false para quitarlo; o.charco: n cm para forzarlo).
   · o.nenufar (de serie el de skiEstadoSK): el nenúfar en lo alto de la capucha (z − 1). Se le cae en SKEST.nenufar (o.nenufarCae: t0): cae a
     los pies (hacia delante, 0,55 s) y se queda allí hasta t0 + 4,8 s. Es el de KC2 (utiNenufarCR, firma oficial con put_) si existe; si no, uno propio.
   · manoCristal: un halo morado en R.mano desde u .4 (la mano de éter es negra sobre la capa negra; o.halo: false lo quita).
   · Animaciones que pintan utilería en las manos: torrija (la torrija en R.manoI; mordida desde u .62, comida desde u .8; o.torrija: false),
     cogeVaso, miraVaso y sueloVaso (el vaso de Ramiro en R.manoI: vasoCR; o.vaso: false), bancoVale (el vale en R.manoI, utiValeCR de KC2: o.vale: false, o.reverso).
   · tajoDos: R.curva (7 puntos del mundo por la hoja, del puño a la punta, como la dibuja el sprite): la escena pone al pato DEBAJO del arco.
   · flota / flotaAtras: o.superficie (la y del agua: anillos alrededor) · o.gira (vueltas por segundo: da vueltas sobre sí mismo cambiando de vista).
   · fuente: o.chorro (true: el caño de la fuente le cae en la cabeza).
   · cae: la caída entre mundos de la serie (anim 'caida' 0/1 girando, como en cap4/58_queda.js; o.rot manda; sin sombra).
   Devuelve R de skiSK (R.mano, R.manoI, R.cara, R.punta, R.sitio…) + R.curva (tajoDos), R.nenufar ([x, y, z] del nenúfar, si lo lleva).
   ===================================================================== */
const SKC_QUIETO_CR = ['reposo', 'miraVaso', 'escucha', 'piensa', 'fuente', 'banco', 'bancoVale', 'sueloVaso', 'tumbado', 'miraMano', 'cruz'];
function skiCR(put_, t, x, z, o = {}) {
  let q = { ...(o.estado === false ? {} : skiEstadoSK(t)), ...o, k: SKI_K_CR, grande: true };
  const dir0 = q.dir === -1 ? -1 : 1;
  /* la caída entre mundos (la de la serie) */
  if (q.anim === 'cae') q = { ...q, anim: 'caida', i: Math.floor(Math.max(0, t - (q.t0 || 0)) * 3) % 2, una: false, rot: q.rot ?? (t - (q.t0 || 0)) * 2.2, sombra: false, expr: q.expr || 'sarcasmo' };
  /* dar vueltas en el agua: tres cuartos → de frente → tres cuartos al otro lado → de espaldas */
  if (q.gira && (q.anim === 'flota' || q.anim === 'flotaAtras')) { const ph = ((t - (q.t0 || 0)) * q.gira % 1 + 1) % 1;
    if (ph < .36) q = { ...q, dir: dir0 }; else if (ph < .5) q = { ...q, vista: 'frente', anim: 'reposo' }; else if (ph < .86) q = { ...q, dir: -dir0 }; else q = { ...q, vista: 'espalda', anim: 'reposo' }; }
  if (q.anim === 'flota' || q.anim === 'flotaAtras') q.sombra = false;
  const R = skiSK(put_, t, x, z, q), dir = q.dir === -1 ? -1 : 1, y = q.y ?? 0, zs = q.zs ?? z - .3, cm = SKI.cell * SKI_K_CR, vista = q.vista || 'tres4';
  const L = (SKI.ANIM[vista] || {})[q.anim] ? q.anim : 'reposo', n = SKI.ANIM[vista][L].length, una = (SKI.UNA || []).includes(L) || REP_UNA_SKI_SK.includes(L);
  const Tq = SKI.ANIM_T[vista][L] * (q.lento || 1), fase = (SKI.FASE || []).includes(L);
  let i = q.i ?? (q.u !== undefined && fase ? SKC_R_CR(Math.max(0, Math.min(1, q.u)) * (n - 1)) : Math.floor(Math.max(0, t - (q.t0 || 0)) / Tq)); i = una ? Math.min(Math.max(0, i), n - 1) : ((i % n) + n) % n;
  const u = n > 1 ? i / (n - 1) : 0, fr = SKI.ANIM[vista][L][i] || {};
  /* la curva del tajo: la hoja en el mundo */
  if (L === 'tajoDos' && fr.bC && fr.bC.tip) { const X = fr.dx || 0, by = fr.dy || 0, sh = [16 + X, 25 + by + (fr.hombros || 0)], ha = [sh[0] + fr.bC.ha[0], sh[1] + fr.bC.ha[1]], D = Math.max(0, Math.min(1, (q.doblez ?? fr.doblez0 ?? 0)));
    R.curva = skcHojaCR(ha, [fr.bC.tip[0], fr.bC.tip[1]], D, q.recta || 0).map(p => [x + dir * (p[0] - 22) * cm, y + (60 - p[1]) * cm, z]); }
  const vivo = z - CAM.z > 15;
  /* la mano de éter contra el cristal: un halo morado (el brillo de las piezas de éter) donde se apoya, para que se lea sobre la capa negra */
  if (vivo && L === 'manoCristal' && u >= .4 && R.mano && q.halo !== false) { const M = R.mano, k = u >= .7 ? 1 : .55;
    put_(zs - .07, () => { const P = pxFoot(M[0], M[1], z), c = pxCell('ski4', z, SKI_K_CR), rr = c * 6; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const g = ctx.createRadialGradient(P[0], P[1], 0, P[0], P[1], rr); g.addColorStop(0, `rgba(196,150,255,${.55 * k})`); g.addColorStop(1, 'rgba(150,90,255,0)');
      ctx.fillStyle = g; ctx.fillRect(P[0] - rr, P[1] - rr, rr * 2, rr * 2); ctx.restore(); T0(); }); }
  /* la utilería en las manos (cosas de Almagre, a su escala) */
  if (vivo && R.manoI) { const M = R.manoI;
    if (L === 'torrija' && q.torrija !== false && u < .8) put_(zs - .05, () => torrijaCR(M[0] + dir * 2, M[1] - 3, z - 2, { k: q.torrijaK ?? 1.3, mordida: u >= .62 ? .55 : 0, t }));
    if ((L === 'cogeVaso' && i >= 2) || L === 'miraVaso' || L === 'sueloVaso') { if (q.vaso !== false) put_(zs - .05, () => vasoCR(M[0] + dir * 1.5, M[1] - 5, z - 2, { k: q.vasoK ?? 1, t })); }
    if (L === 'bancoVale' && q.vale !== false) { if (typeof utiValeCR === 'function') utiValeCR(put_, t, M[0] + dir * 3, M[1] + 2, z - 2, { cara: q.reverso ? 'reverso' : 'anverso', dir, zs: zs - .05 });
      else put_(zs - .05, () => skcValeCR(M[0] + dir * 3, M[1] + 2, z - 2, { reverso: q.reverso, flip: dir < 0 })); } }
  /* el nenúfar en la cabeza, y cómo se le cae */
  const UN = typeof utiNenufarCR === 'function', cabeza = () => { if (vista === 'tres4' && R.cara && !R.tumbado) return [R.cara[0] - dir * 3, y + (61 - (fr.dy || 0) - (fr.hy || 0)) * cm - (UN ? 9 : 7), z];   /* lo alto de la capucha de este cuadro */ return [x, y + (vista === 'tres4' ? (R.tumbado ? 22 : (SKI.SENTADO.includes(L) ? 100 : 148)) : 148), z]; };
  const tCae = q.nenufarCae ?? (typeof SKEST !== 'undefined' ? SKEST.nenufar : 1e9);
  if (vivo && (q.nenufar || (t >= tCae && t < tCae + 4.8 && o.nenufar !== false))) { const C = cabeza(); let P = C, rot = 0;
    if (!q.nenufar && t >= tCae) { const k = Math.min(1, (t - tCae) / .7); P = [C[0] - dir * 26 * k, C[1] * (1 - k * k) + y * k * k, z - 1]; rot = -dir * k * 1.2; if (k >= 1) rot = 0; }
    if (q.nenufar) R.nenufar = P;
    const a = q.nenufar ? 1 : Math.min(1, (tCae + 4.8 - t) / .6);
    if (UN) { if (q.nenufar) R.nenufar = [C[0], C[1], z - 1]; utiNenufarCR(put_, t, C[0], C[1], z - 1, { cabeza: true, dir, cae: q.nenufar ? undefined : tCae, suelo: y, a, zs: zs - .08 }); }   /* el de KC2: cae solo, hacia delante */
    else put_(zs - .08, () => skcNenufarCR(P[0], P[1], P[2], { rot: P === C ? 0 : rot, flip: dir < 0, a })); }
  /* lo mojado */
  const m = Math.max(0, Math.min(1, q.mojado || 0));
  if (vivo && m > 0) {
    const sent = SKI.SENTADO.includes(L), quieto = SKC_QUIETO_CR.includes(L) || sent, rx = q.charco === false ? 0 : typeof q.charco === 'number' ? q.charco : (quieto && y <= 1 && !q.vista) || (quieto && sent) ? 26 * m : 0;
    if (rx > 0 && L !== 'flota' && L !== 'flotaAtras' && L !== 'fuente') put_(zs + .2, () => skcCharcoCR(t, x + (sent ? dir * 18 : 0), z, rx, Math.min(1, m * 1.4)));
    const so = L === 'flota' || L === 'flotaAtras' ? (q.superficie ?? -1e9) : L === 'fuente' ? y : sent ? y - 34 : R.tumbado ? y - 1 : (L === 'vuela' || L === 'salto' || L === 'cae' ? -1e9 : y);
    put_(zs - .06, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const C = R.cara && vista === 'tres4' && !R.tumbado ? R.cara : [x, y + 118, z];
      skcGotasCR(t, [C[0] - dir * 16, C[1] + 6, z - .5], 1 + Math.round(m * 2), m, 11, 60, so);
      skcGotasCR(t, [C[0] + dir * 11, C[1] - 4, z - .5], 1 + Math.round(m), m, 23, 60, so);
      if (R.punta && !R.tumbado) skcGotasCR(t, R.punta, 1 + Math.round(m * 2), m, 37, 50, so);
      if (!R.tumbado && L !== 'flota' && L !== 'flotaAtras') skcGotasCR(t, [x - dir * 18, y + (sent ? 6 : 22), z - .5], Math.round(m * 3), m, 51, sent ? 10 : 22, so);
      if (R.manoI && m > .5) skcGotasCR(t, R.manoI, 1, m, 63, 40, so);
      /* los brillos de la tela mojada: motas claras que se encienden y apagan despacio en la capucha y los hombros */
      if (!R.tumbado) { const cell = Math.max(1, Math.round(pxCell('ski4', z, SKI_K_CR)));
        for (const [ox, oy, s] of [[-9, 14, 0], [6, 20, 1], [-19, -12, 2], [14, -14, 3], [-14, 4, 4]]) { const v = Math.sin(t * 1.7 + s * 2.3); if (v < .35) continue; const Q = pxFoot(C[0] + dir * ox, C[1] + oy, z);
          ctx.globalAlpha = (v - .35) * .9 * m; ctx.fillStyle = 'rgb(226,244,255)'; ctx.fillRect(Math.round(Q[0]), Math.round(Q[1]), cell * 2, cell); } }
      ctx.restore(); T0(); }); }
  /* en el agua: anillos en la superficie */
  if (vivo && q.superficie !== undefined && (L === 'flota' || L === 'flotaAtras' || q.anim === 'reposo')) put_(zs + .05, () => skcAnillosCR(t, x, q.superficie + .2, z, 38));
  /* el caño de la fuente sobre la cabeza */
  if (vivo && L === 'fuente' && q.chorro) { const C = cabeza(); put_(zs - .07, () => { const top = pxFoot(C[0], C[1] + 150, z), bot = pxFoot(C[0], C[1], z), cell = Math.max(1, Math.round(pxCell('ski4', z, SKI_K_CR)));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .55; ctx.fillStyle = 'rgb(200,232,248)'; ctx.fillRect(Math.round(top[0] - cell * 1.5), Math.round(top[1]), cell * 3, Math.round(bot[1] - top[1]));
    ctx.globalAlpha = .9; ctx.fillStyle = '#fff'; for (let k = 0; k < 6; k++) { const v = (t * 2.4 + k / 6) % 1; ctx.fillRect(Math.round(top[0] - cell * .5 + (k % 2) * cell), Math.round(top[1] + v * (bot[1] - top[1])), cell, cell * 2); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI + Math.PI, v = (t * 3 + k * .37) % 1; ctx.globalAlpha = 1 - v; ctx.fillRect(Math.round(bot[0] + Math.cos(a) * v * cell * 9), Math.round(bot[1] + Math.sin(a) * v * cell * 5 + v * v * cell * 6), cell, cell); }
    ctx.restore(); T0(); }); }
  return R; }

/* =====================================================================
   BRUSCA en Almagre: animaciones nuevas (cuadros c5, como las del capítulo 5) y lo que lleva en la boca
     nada (8, bucle)          nada con la cabeza fuera (y = superficie − 85: skcBruscaCR con o.superficie la pone sola), las orejas flotan
     comeClavel (10, una)     estira el cuello hacia el puesto (unos 73 cm), arranca el clavel (cuadro 3: R.boca) y se lo come
     comeVale (10, una)       lo mismo con el vale (de una mano o de la lengua de Pliego, a la misma altura)
     comeValeAlto (10, una)   el vale en alto (una mano levantada, 115 cm): como comeEtiqueta
   Opciones de cuadro nuevas (las pinta el envoltorio de ELENCO.brusca.frame en sus píxeles): clavel (0…1 comido), vale (0…1 comido).
   ===================================================================== */
{ const B5 = L => L.map(q => ({ pose4: 'c5', agua: 0, ...q })), come = k => [{ masca: 1, ...k(.25) }, { masca: 2, ...k(.5) }, { masca: 3, ...k(.75) }, { masca: 0, ...k(.95) }, { masca: 1 }];
  Object.assign(REP_ANIM_SK.brusca, {
    nada: B5(repN8(8, i => ({ agua: 1, ondea: i / 8, fase: i / 8, cab: [3, -4], giro: -.32, masca: i % 4, ...(i === 6 ? { expr: 'parpadeo' } : {}) }))),
    comeClavel: B5([{ cab: [2, 0] }, { cab: [5, -1], giro: -.1 }, { cab: [8, -2], giro: -.15, abre: 1 }, { cab: [9, -2], giro: -.15, aprieta: 1, clavel: 0 }, { cab: [6, -1], giro: -.1, aprieta: 1, clavel: 0, recula: .2 }, ...come(k => ({ clavel: k }))]),
    comeVale: B5([{ cab: [2, 0] }, { cab: [5, -1], giro: -.1 }, { cab: [8, -2], giro: -.15, abre: 1 }, { cab: [9, -2], giro: -.15, aprieta: 1, vale: 0 }, { cab: [6, -1], giro: -.1, aprieta: 1, vale: 0, recula: .2 }, ...come(k => ({ vale: k }))]),
    comeValeAlto: B5([{ cab: [1, -2], giro: -.4 }, { cab: [2, -5], giro: -.85, abre: 1 }, { cab: [3, -7], giro: -1.2, abre: 2 }, { cab: [3, -7], giro: -1.2, aprieta: 1, vale: 0 }, { cab: [2, -4], giro: -.8, aprieta: 1, vale: 0, recula: .3 }, ...come(k => ({ vale: k }))]) });
  Object.assign(REP_ANIM_T_SK.brusca, { nada: .2, comeClavel: .14, comeVale: .14, comeValeAlto: .14 });
  REP_UNA_SK.brusca = REP_UNA_SK.brusca.concat(['comeClavel', 'comeVale', 'comeValeAlto']);
  REP_CAP5_SK.brusca.push('nada', 'comeClavel', 'comeVale', 'comeValeAlto');
  /* el clavel y el vale en la boca: se pintan sobre el cuadro, en la boca (g.boca), y se acortan al comer */
  const orig = ELENCO.brusca.frame;
  ELENCO.brusca.frame = function (o = {}) { const g = orig.call(this, o), L = o.anim && REP_ANIM_SK.brusca[o.anim], f = L ? { ...L[((o.i || 0) % L.length + L.length) % L.length], ...o } : o;
    if ((f.clavel === undefined && f.vale === undefined) || !g.boca) return g;
    const h = repRejSK(g[0].length, g.length, g.ox, g.oy), bx = SKC_R_CR(g.boca[0]), by = SKC_R_CR(g.boca[1]), m = [0, 1, 0, -1][(f.masca || 0) % 4];
    if (f.clavel !== undefined && f.clavel < 1) { const k = f.clavel, tallo = Math.max(0, SKC_R_CR(6 * (1 - k * 1.3)));
      for (let j = 0; j < tallo; j++) repPonSK(h, bx + 1 + j + m, by + 1 + (j > 3 ? 1 : 0), j % 2 ? 'G' : 'g');
      if (k < .5) repFilasSK(h, bx + tallo + m, by - 2, ['.RE', 'RRR', 'ERR', '.R.']); else if (k < .8) repFilasSK(h, bx + tallo + m, by - 1, ['RE', 'RR']); }
    if (f.vale !== undefined && f.vale < 1) { const k = f.vale, w = Math.max(2, SKC_R_CR(10 * (1 - k))), V = ['LLLLLLLLLl', 'LRRRRRRRLl', 'LkkLkkkLLl', 'LLkkkLkLLl', 'Llllllllll'];
      V.forEach((row, j) => { for (let i = 0; i < w; i++) repPonSK(h, bx - 1 + i + m, by - 2 + j + (k > .3 && i === w - 1 ? 1 : 0), row[10 - w + i]); }); }
    repEstampaSK(g, repContornoSK(h, 'K')); return g; };
}
/* skcBruscaCR(put_, t, x, z, o) · Brusca en Almagre: monstruoSK con k: SKI_K_CR. o.superficie (y del agua): la mete en el agua a su altura (y = superficie − 85),
   pinta los anillos y, con o.patitos, los tres patitos nadando detrás. En tierra, o.patitos: true → los tres patitos detrás, en fila (andan si ella anda).
   o.patitosOp: opciones de patitosCR. Devuelve R (R.boca, R.testa en las nuevas; R.patitos: [x, z] del primero). */
function skcBruscaCR(put_, t, x, z, o = {}) { const dir = o.dir === -1 ? -1 : 1, agua = o.superficie !== undefined, q = { k: SKI_K_CR, ...o };
  if (agua) { q.y = o.y ?? o.superficie - 85; q.sombra = false; if (!o.anim) q.anim = 'nada'; }
  const R = monstruoSK(put_, t, 'brusca', x, z, q) || {};
  if (agua && z - CAM.z > 15) put_((q.zs ?? z - .3) + .05, () => skcAnillosCR(t, x + dir * 30, o.superficie + .2, z, 46, .8));
  if (o.patitos) { const px = x - dir * (agua ? 95 : 85), pz = z + 4, anda = !agua && (o.anim === 'andar' || o.patitosOp?.anda);
    patitosCR(put_, t, px, pz, { flip: dir < 0, anda, bob: agua, y: agua ? o.superficie - 2 : 0, ...(o.patitosOp || {}) }); R.patitos = [px, pz]; }
  return R; }

/* =====================================================================
   PLIEGO en Almagre: animaciones nuevas
     flota (6, bucle)          flota como una barca, la tapa abierta de vela (y = superficie − 9: skcPliegoCR con o.superficie)
     escupeAgua (8, una)       se aprieta, abre de golpe y escupe un chorro (cuadros 3 a 5; «Me ha entrado agua en el debe.»)
     derretido (4, bucle)      «Por triplicado...»: la tapa se le cae hacia atrás de gusto, la lengua colgando, se hunde un poco
     cuadruplicado (8, una)    la lengua larga con la hoja delante y tres copias más colgando de ella (salen una a una)
     leeVale (8, una)          el vale en la punta de la lengua, delante de los ojos; le da la vuelta en el cuadro 3 y lee el reverso
     leeTapa (4, bucle)        abre la tapa y lee el contrato que lleva dentro de la boca (los ojos, abajo)
   Opciones de cuadro nuevas (las pinta el envoltorio de ELENCO.pliego.frame en sus píxeles): chorro (1…3), copias (0…3), vale (1 anverso · 2 de canto · 3 reverso), hojaBoca (1).
   ===================================================================== */
{ Object.assign(REP_ANIM_SK.pliego, {
    flota: repN8(6, i => ({ tapa: 64 + [0, 4, 6, 4, 0, -2][i], dx: [0, 0, 1, 0, 0, -1][i], expr0: i === 4 ? 'parpadeo' : 'pedante' })),
    escupeAgua: [{ tapa: 0, dx: 1 }, { tapa: 0, dx: -1, dy: 1 }, { tapa: 0, dy: 1, sudor: 1 }, { tapa: 78, dy: -1, expr0: 'enfado', mov: 1, chorro: 1 }, { tapa: 70, expr0: 'enfado', chorro: 2 },
      { tapa: 60, expr0: 'enfado', chorro: 3 }, { tapa: 48, expr0: 'pedante' }, { tapa: 44, expr0: 'pedante' }],
    derretido: repN8(4, i => ({ tapa: 118, dy: 1 + (i % 2), dx: [0, 1, 0, -1][i], lengua: 1, lenguaModo: 'colgando', onda: i / 4, expr0: i === 2 ? 'parpadeo' : 'contento' })),
    cuadruplicado: [0, .3, .6, 1, 1, 1, 1, 1].map((k, i) => ({ tapa: 62 + (i % 2) * 2, lengua: k, lenguaModo: 'ofrece', escrito: 1, copias: Math.max(0, i - 4), expr0: i > 4 ? 'contento' : 'neutro', ...(i === 7 ? { dy: -1 } : {}) })),
    leeVale: [1, 1, 1, 2, 3, 3, 3, 3].map((v, i) => ({ tapa: 56, lengua: 1, lenguaModo: 'lee', onda: 0, vale: v, expr0: i === 6 ? 'parpadeo' : i > 3 ? 'abajo' : 'pedante' })),
    leeTapa: repN8(4, i => ({ tapa: 98 + (i % 2) * 2, hojaBoca: 1, expr0: i === 3 ? 'parpadeo' : 'abajo' })) });
  Object.assign(REP_ANIM_T_SK.pliego, { flota: .3, escupeAgua: .1, derretido: .4, cuadruplicado: .1, leeVale: .3, leeTapa: .4 });
  REP_UNA_SK.pliego.push('escupeAgua', 'cuadruplicado', 'leeVale');
  if (REP_CAP5_SK.pliego) REP_CAP5_SK.pliego.push('flota', 'escupeAgua', 'derretido', 'cuadruplicado', 'leeVale', 'leeTapa');
  const orig = ELENCO.pliego.frame;
  ELENCO.pliego.frame = function (o = {}) { const g = orig.call(this, o), L = o.anim && REP_ANIM_SK.pliego[o.anim], f = L ? { ...L[((o.i || 0) % L.length + L.length) % L.length], ...o } : o;
    if (!f.copias && !f.vale && !f.hojaBoca) return g;
    const dx = SKC_R_CR(f.dx || 0), yb = -3 + SKC_R_CR(f.dy || 0), yt = yb - 10, rim = SKC_R_CR(yt), b = [2 + dx, rim - 1];
    const Pz = (xx, zz, hh) => [xx + dx + REP2_PDX_SK * zz / REP2_PDZ_SK, yt + REP2_PDY_SK * zz / REP2_PDZ_SK - hh];
    /* el chorro de agua lo pinta skcPliegoCR en el mundo (se sale de la cuadrícula del cofre) */
    const h = repRejSK(g[0].length, g.length, g.ox, g.oy);
    /* las copias que cuelgan de la lengua (la lengua de 'ofrece' va de b a la punta) */
    if (f.copias && g.punta) { const tp = g.punta, base = [tp[0] - 14, tp[1] + 3.4];
      for (let c = 0; c < Math.min(3, f.copias); c++) { const u = [.3, .55, .8][c], px = base[0] + (tp[0] - base[0]) * u, py = base[1] + (tp[1] - base[1]) * u + 1;
        repPolSK(h, [[px - 2, py], [px + 3, py], [px + 3.5, py + 7], [px - 1.5, py + 7]], 'YYyXx', { cur: .2, l: .3 });
        for (let j = 0; j < 3; j++) repLineaSK(h, px - 1, py + 2 + j * 1.6, px + 2, py + 2 + j * 1.6, 'x', 'YyX'); repPonSK(h, px + .5, py, 'R'); } }
    /* el vale en la punta de la lengua: anverso (la raya roja), de canto y reverso (las letras) */
    if (f.vale && g.punta) { const tp = g.punta, x0 = SKC_R_CR(tp[0]) - 1, y0 = SKC_R_CR(tp[1]) - 6;
      if (f.vale === 2) for (let j = 0; j < 6; j++) repPonSK(h, x0 + 4, y0 + j, j % 2 ? 'X' : 'Y');
      else repFilasSK(h, x0, y0, f.vale === 1 ? ['YYYYYYYYX', 'YRRRRRRYX', 'YkkYkkkYX', 'YYkkYkYYX', 'YYYYYYYYX', 'XXXXXXXXX'] : ['YYYYYYYYX', 'YkkkkkYYX', 'YkkYkkkYX', 'YkkkkYkYX', 'YYYYYYRYX', 'XXXXXXXXX']); }
    /* el contrato dentro de la boca del cofre */
    if (f.hojaBoca) { const x0 = b[0] - 2, y0 = rim + 1; repPolSK(h, [[x0, y0], [x0 + 9, y0], [x0 + 8.5, y0 - 6], [x0 - .5, y0 - 6]], 'YYyXx', { cur: .1, l: .4 });
      for (let j = 0; j < 3; j++) repLineaSK(h, x0 + 1, y0 - 4.6 + j * 1.6, x0 + 7 - (j === 2 ? 2 : 0), y0 - 4.6 + j * 1.6, 'x', 'YyX'); repPonSK(h, x0 + 6, y0 - 1, 'R'); }
    repEstampaSK(g, repContornoSK(h, 'K')); return g; };
}
/* skcPliegoCR(put_, t, x, z, o) · Pliego en Almagre: seresSK con k: SKI_K_CR. o.superficie: en el agua (y = superficie − 9, anillos; anim de serie 'flota').
   Devuelve R de seresSK + R.boca ([x, y, z]: el borde de la boca, de donde sale el chorro de escupeAgua). */
function skcPliegoCR(put_, t, x, z, o = {}) { const dir = o.dir === -1 ? -1 : 1, agua = o.superficie !== undefined, q = { k: SKI_K_CR, ...o };
  if (agua) { q.y = o.y ?? o.superficie - 9; q.sombra = false; if (!o.anim) q.anim = 'flota'; }
  const R = seresSK(put_, t, 'pliego', x, z, q) || {}, cm = REP_CELL_SK * SKI_K_CR;
  R.boca = [x + dir * 3 * cm, (q.y ?? 0) + 15 * cm, z];
  /* el chorro de escupeAgua (cuadros 3 a 5): un arco de agua de la boca hacia delante, que salpica a unos 65 cm */
  const L = REP_ANIM_SK.pliego[q.anim], Tq = (REP_ANIM_T_SK.pliego[q.anim] || .1) * (q.lento || 1);
  const ii = L ? Math.min(L.length - 1, Math.max(0, q.i ?? Math.floor(Math.max(0, t - (q.t0 || 0)) / Tq))) : 0, k = q.anim === 'escupeAgua' ? (q.chorro ?? (L[ii] || {}).chorro ?? 0) : 0;
  if (k && z - CAM.z > 15) { const B = R.boca; put_((q.zs ?? z - .3) - .05, () => { const c = Math.max(1, Math.round(pxCell('ski4', z, SKI_K_CR))); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let s = 0; s <= 24; s++) { if (k === 2 && s < 7) continue; if (k === 3 && (s < 13 || s % 3)) continue; const P = pxFoot(B[0] + dir * (2 + s) * cm, Math.max(0, B[1] + (2 + s * .5 - s * s * .036) * cm), z);
        ctx.fillStyle = 'rgb(70,130,190)'; ctx.fillRect(Math.round(P[0]), Math.round(P[1]) - c, c, k === 1 && s < 18 ? c * 3 : c * 2);
        ctx.fillStyle = s % 4 === 1 ? 'rgb(150,200,240)' : 'rgb(236,246,255)'; ctx.fillRect(Math.round(P[0]), Math.round(P[1]) - c, c, c); }
      if (k > 1) for (let j = 0; j < 5; j++) { const P = pxFoot(B[0] + dir * (25 + j * 2 - k) * cm, (j % 2 + (k === 2 ? 1 : 0)) * cm, z); ctx.fillStyle = j % 2 ? 'rgb(232,244,255)' : 'rgb(150,200,235)'; ctx.fillRect(Math.round(P[0]), Math.round(P[1]), c, c); }
      ctx.restore(); T0(); }); }
  if (agua && z - CAM.z > 15) put_((q.zs ?? z - .3) + .05, () => skcAnillosCR(t, x, o.superficie + .2, z, 30, .7));
  return R; }

/* =====================================================================
   EL «CUAC» TRADUCIDO · cuacCR(D, t)
   Cuando Ramiro dice «...Cuac.» y la línea siguiente de D es de Grímr (y empieza menos de 1,2 s después), esa línea es la traducción: no sale
   como bocadillo, sino como un subtítulo pequeño, en piedra y ámbar (el estilo de Grímr), pegado debajo del bocadillo del pato, que se queda
   en pantalla mientras dura la traducción. La voz de Grímr suena igual (sus bleeps no se tocan). Si no cabe debajo (bocadillo abajo), se
   pega por dentro de su borde inferior, en las dos líneas que «...Cuac.» deja vacías.
   La preparación (cuacPrepCR) alarga el fin del cuac hasta el fin de la traducción; tiene que ir DESPUÉS del paso «Afinando los bocadillos…»
   (que recorta los fines): este archivo añade su propio paso al final de FILM.load, y cuacCR lo hace solo si aún no está hecho.
   Línea para 99_pelicula.js, en draw(t), justo después de bocDraw(DLG, …):   if (typeof cuacCR === 'function') cuacCR(DLG, t);
   o.pares: [[k del cuac, k de la traducción]…] para forzar parejas (las k de dialogos.py); o.anchor como en bocDraw (de serie POS[who]).
   ===================================================================== */
function skcCuacPrepCR(D, o = {}) { if (!D || D._cuacCR) return; D._cuacCR = true;
  const esCuac = d => d.who === 'ramiro' && /cuac/i.test(d.txt || '') && (d.txt || '').replace(/[^a-záéíóúñ]/gi, '').length <= 5;
  for (let i = 0; i < D.length - 1; i++) { const d = D[i], n = D[i + 1]; if (!esCuac(d) || n.who !== 'grimr' || n.t - d.t > (d.end - d.t) + 1.2) continue; d._trad = n; n._sub = d; d._endCR = d.end; d.end = n.end; }
  for (const [a, b] of o.pares || []) { const d = D.find(q => q.k === a), n = D.find(q => q.k === b); if (d && n) { d._trad = n; n._sub = d; d._endCR = d.end; d.end = Math.max(d.end, n.end); } } }
function cuacCR(D, t, o = {}) {
  if (!D) return; if (!D._cuacCR) skcCuacPrepCR(D, o);
  const d = D.find(q => q._trad && t >= q._trad.t - .05 && t < q._trad.end + .15); if (!d || !d._trad.rev) return;
  const tr = d._trad, K = BOCADILLO_KIT, { p } = bocMedida(), M = BOCADILLO_M, hu = 50, bw = bocMedida().wu * p, bh = hu * p;
  const anchor = o.anchor ? o.anchor(d) : (POS[d.who] ?? 0), low = anchor > H * .5, bx = Math.round((W - bw) / 2), by = low ? Math.round(H * .045) + 8 * p : Math.round(H - bh - H * .045);
  const q = Math.max(1, p - 1), adv = 6, n = Math.max(8, Math.floor((bw * .92 - 8 * q) / (adv * q))), lines = K.partir((tr.txt || '').toUpperCase(), n), lh = 13 * q;
  const shown = tr.rev.filter(r => t - tr.t >= r).length; let left = shown;
  const w = Math.min(bw * .96, Math.max(...lines.map(l => l.length)) * adv * q + 10 * q), h = lines.length * lh + 6 * q;
  let x = Math.round(bx + (bw - w) / 2), y = Math.round(by + bh + M.b * p - 3 * p); if (y + h > H - 4) y = Math.round(by + bh + M.b * p - h - 2 * p);
  const e = Math.min(1, Math.max(0, (t - tr.t + .05) / .2)), sal = Math.min(1, Math.max(0, (t - tr.end) / .15)), a = e * (1 - sal);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a;
  y += Math.round((1 - e) * -4 * q);
  ctx.fillStyle = 'rgb(40,40,48)'; ctx.fillRect(x - q, y - q, w + 2 * q, h + 2 * q); ctx.fillStyle = 'rgb(72,74,82)'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgb(112,114,124)'; ctx.fillRect(x, y, w, q); ctx.fillStyle = 'rgb(40,40,48)'; ctx.fillRect(x, y + h - q, w, q);
  /* el pulso ámbar de las runas por el borde */ const px = x + ((t * 60) % Math.max(1, w - 6 * q)); ctx.globalAlpha = a * (.5 + .3 * Math.sin(t * 2.1)); ctx.fillStyle = 'rgb(252,182,60)'; ctx.fillRect(Math.round(px), y, 3 * q, q); ctx.fillRect(Math.round(x + w - (px - x) - 3 * q), y + h - q, 3 * q, q);
  /* la pestaña que lo pega al bocadillo */ ctx.globalAlpha = a; ctx.fillStyle = 'rgb(72,74,82)'; ctx.fillRect(Math.round(x + w / 2 - 6 * q), y - 3 * q, 12 * q, 3 * q); ctx.fillStyle = 'rgb(252,182,60)'; ctx.fillRect(Math.round(x + w / 2 - 1 * q), y - 2 * q, 2 * q, q);
  lines.forEach((l, j) => { if (left <= 0) return; const s = l.slice(0, left); left -= l.length + 1; const lx = Math.round(x + (w - l.length * adv * q) / 2); K.texto(ctx, s, lx, Math.round(y + 3 * q + j * lh), q, [255, 222, 160], adv); });
  ctx.restore(); T0(); }
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(['Traduciendo los cuacs…', () => {
  /* el paso de preparar los cuacs va al final de la carga, después de «Afinando los bocadillos…» (el reproductor recorre FILM.load en vivo) */
  /* SOLO si la película ya llama a cuacCR al dibujar (la línea de 99_pelicula.js): si no, Grímr sigue con su bocadillo de siempre */
  if (typeof FILM !== 'undefined' && FILM.load && typeof DLG !== 'undefined' && String(FILM.draw || '').includes('cuacCR')) FILM.load.push(['Pegando las traducciones de Grímr…', () => skcCuacPrepCR(DLG)]);
  /* y los cuadros nuevos de Brusca y Pliego, para que su primera aparición no cueste */
  if (typeof elencoCanvas === 'function') for (const [id, L] of [['brusca', ['nada', 'comeClavel', 'comeVale', 'comeValeAlto']], ['pliego', ['flota', 'escupeAgua', 'derretido', 'cuadruplicado', 'leeVale', 'leeTapa']]])
    for (const anim of L) for (let i = 0; i < REP_ANIM_SK[id][anim].length; i++) elencoCanvas(id, { anim, i }); }]);

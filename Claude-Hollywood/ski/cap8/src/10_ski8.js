/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · LO NUEVO DE SKI, BRUSCA, PLIEGO, LA RECOLECTORA Y LAS PELUSAS · agente K9 · prefijo sk8 / SK8_ (rec8 / REC8_ para
   la Recolectora) · sufijo SK
   Nada de ../src se toca: las tablas (SKI.ANIM.tres4, REP_ANIM_SK.brusca / .pliego) se amplían desde aquí y lo demás va en envoltorios.
   Medidas: SKI.cell = REP_CELL_SK = 2,6 cm por píxel de dibujo. «px» = píxel de dibujo desde el punto entre los pies (x hacia donde mira, y hacia
   arriba); en cm, × 2,6 (× o.k). Las medidas del decorado son las de E7 (32_ventanilla.js): mostrador a 96 cm, x 930…1090, canto en z 1610.

   0 · LO QUE DA skiEstadoSK Y AHORA SÍ SE PINTA (con skiSK a secas, sin hacer nada más; envoltorios de repPintaSK y de ELENCO.ski4.frame)
     o.bolsas (0…2): las dos bolsas de dinero de Brann, colgadas del cinto (en 3/4). o.templada: Ganga con el filo azulado (en la mano; el destello
     que corre por la hoja lo pone ski8SK). Envainada hasta SKSAL.desenvaina: ski8SK cambia espada 'ganga' por 'envainada' (o.envainada: false lo evita).
   1 · ski8SK(put_, t, x, z, o) → R (el de skiSK, más R.pelusa en quitaPelusa y R.hilo en oreja). Igual que skiSK, y además:
       · la vaina automática (arriba); · 'oreja': el cuadro va solo (gira, se queda quieto; el respingo, 0,28 s en o.chasquido = SKVER.oreja) y el
         HILO NEGRO que sube por el cuello de SKVER.hilo a SKVER.oreja (o.hilo: 0…1 a mano, false sin hilo); · el destello de la templada.
     Animaciones nuevas en SKI.ANIM.tres4 (cuadros × s; U = de una vez, F = por fase o.u, S = sentado: (x, o.y, z) es el asiento):
       huelga 4×.7 S (en el suelo, la pierna negra cruzada encima, brazos cruzados; D.sitios.huelga.ski) · casiRie 4×.09 S (la mano en la máscara,
       los hombros que se le escapan) · levanta 10×.1 UF (de huelga a de pie) · sacude 8×.1 U (polvo de los muslos y del trasero) ·
       bocaAbierta 6×.14 U (ojos y hombros) · brazosMostrador 4×.6 (acodado; sitio.codo = [9, 38] px · 23, 99 cm) · timbre 16×.2 U (dos toques:
       el botón en los cuadros 2 y 13, a 2,2 s; t0 = SKMOS.timbre1 − .4; sitio.boton = [7, 41] px · 18, 107 cm: el timbre de E7 en D.timbre
       [1042, 96, 1630] con su botón a 106,5) · miraFrasco 6×.3 (sitio.frasco = [16, 42] px · 42, 109 cm: el pie del frasco en la balda de 110) ·
       tarda 8×.3 U («Por Brann»: mira la pierna negra) · pulgar 4×.4 · giraEtiqueta 6×.18 U (las dos con la mano lejana; sitio.etiqueta = [17, 48] px · 44, 125 cm) · dedoLetras 6×.16 (con la mano lejana; sitio.etiqueta = [18, 48] px · 47,
       125 cm: la etiqueta de un frasco de la balda; D.etiquetas[i] de E7) · vuelca 12×.1 UF (las dos bolsas del cinto a las manos, boca abajo
       sobre el mostrador, vacías; SKABO.saca → .vuelca) · leePapel 8×.2 U (lee y se queda blanco: ojos de punto, sudor; o.papel: false sin la hoja)
       · miraManos 12×.16 UF · tocaCara 10×.16 UF · oreja 6×.15 (ver arriba) · alarga 10×.12 UF (coge el frasco de la balda: R.mano y R.manoI
       a los lados) · deja 12×.2 UF (lo deja con muchísimo cuidado) · pasea 24×.14 (andando, dicta y cuenta 1, 2, 3 con los dedos; avanza 3,25 px
       por cuadro) · mudo 10×.14 UF (alarma; mira abajo a Pliego; arriba, a su propia máscara) · calla 8×.55 (7 s de silencio: la cabeza baja,
       solo respira; la capa quieta) · escribeLapiz 6×.12 (en el mostrador, con lápiz; sitio.papel) · rie 4×.12 · quitaPelusa 12×.12 UF
       (sitio.hombro = [7, 35] px · 18, 91 cm: el hombro del Hueco pequeño; R.pelusa entre u .28 y .95) · cuenta 6×.22 (se lo cuenta a los
       Huecos con las manos) · listo 4×.6 · desenvaina 10×.12 UF (de la vaina a la guardia; la vaina vacía se queda).
     Y los de siempre que sirven tal cual: descuelga, escribeDedo, cuelga, sentadoBalda (con 'piernaD' la pierna negra se ve), firma,
     leeEtiqueta, limpia, miraMano, palpa, piensa, rasca.
   2 · BRUSCA (monstruoSK, o sk8BruscaSK para la pelusa del lomo): tumbada 6×.5 (D.sitios.huelga.brusca) · lametones 6×.1 (R.boca: la
       etiqueta) · pelusaLomo 4×.4 (masca, sin enterarse). sk8BruscaSK(put_, t, x, z, o) → R + R.lomo; o.pelusa (true o { tam, sem }) le
       pone la pelusa en el lomo con cualquier animación (pelusaLomo la lleva de serie).
   3 · PLIEGO (seresSK / pliegoLenguaSK): tiembla 6×.06 · leeSuelo 8×.15 (avanza 1,2; D.pliego(i) de E7) · apunta 6×.14 (la punta de la lengua en
       el margen: o.lenguaA con pliegoLenguaSK) · cuentaColumna 8×.16 · salgoTres 4×.12 U («salgo tres veces») · tapa 14×.18 U (cierra la tapa un
       momento: cerrada del cuadro 2 al 11, se abre en el 12; t0 = SKCOT.tapa − .36) · lenguaCae 6×.1 U · acta 8×.14 U · guardaDos 12×.12 U.
   4 · LA RECOLECTORA: rec8SK(put_, t, x, z, o) → R (el de recolectoraSK, más R.moneda, R.sello, R.empuja, R.suelta, R.manga). Detrás del mostrador:
       putD = D.putDentro(put_), x ≈ 1060, dir −1, k .6, chistera false (E7). o.mesa (cm del mostrador; 96) · o.haciaM [x, alto, z] (adónde va el
       seudópodo) · o.manguitos (de serie, puestos desde SKMOS.manguitos + 1,6) · o.recorte (alto en cm: lo de debajo no se pinta; sin decorado).
       Gestos nuevos (o.anim, con o.u o con o.t0 y o.dur): manguitos (1,6 s) · rollo (2,4: lo saca de debajo y lo suelta; R.suelta) · muerde (2:
       la moneda a la boca; R.moneda) · abaco (bucle) · cuenta (6: tres montones) · sella (1,2; el golpe a los .45) · impreso (1,4) · hambre ·
       apoyada · seria (deja de sonreír, las antenas caen) · mira (un segundo de más, sin parpadear) · empuja (desliza empujando; R.empuja =
       D.espejo.empuje de E7).
   5 · LAS PELUSAS (huePelusaSK): sk8PelFilaSK (en fila detrás de Brusca, barriendo con escobitas) · sk8PelOfendidasSK (se esconden a la vez) ·
       sk8PelReconoceSK (una sale, reconoce a Brusca y avisa) · sk8PelNoRespiranSK (quietas, ojos como platos) · sk8PelProtestaSK (la del hombro
       del Hueco pequeño protesta).
   Hojas: cap8/pruebas/ski8.js → out/hoja_ski8.png y out/hoja_reparto8.png.
   ===================================================================== */
const SK8_SK = { lomo: new Map() };
const sk8ClSK = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sk8SmSK = u => { u = sk8ClSK(u); return u * u * (3 - 2 * u); };
/* añade animaciones a una tabla sin pisar las que ya hay (si una existe, avisa y no la cambia) */
function sk8PonSK(tabla, nuevas, quien) { for (const k of Object.keys(nuevas)) { if (tabla[k]) { console.warn('K9: ya existe ' + quien + '.' + k); continue; } tabla[k] = nuevas[k]; } }

/* ---------- 0 · los ojos nuevos: mirando abajo y de punto (pasmado) ---------- */
SKI_OJOS.abajo = ['MMMM', 'MRRM', 'RGOR', 'ROOR'];
SKI_OJOS.punto = ['MRRM', 'RMMR', 'RMOR', 'MRRM'];
SKI_OJOS_LADO.abajo = ['MMM', 'MRR', 'RGO', 'ROO'];
SKI_OJOS_LADO.punto = ['MRR', 'RMM', 'RMO', 'MRR'];

/* =====================================================================
   1 · SKI: LAS ANIMACIONES
   ===================================================================== */
{ const ML = { manosLibres: true }, AND = SKI_ANIM_34.andar, I4 = skiInter4;
  /* sentado en el suelo, las piernas hacia delante y la cercana (la negra) cruzada por encima; brazos cruzados */
  const HU = (o = {}) => ({ ...ML, dy: 21, capa: 0, brazoDelante: true, hx: -1, hy: -1, ojos: 'sarcasmo',
    cerca: [[29, 53], [39, 56], 'aire'], lejos: [[34, 57], [43, 58], 'punta'], bC: { el: [1, 6], ha: [10, 3] }, bL: { el: [-2, 6], ha: [-9, 3] }, ...o });
  const BAR = { ...ML, dx: 2, brazoDelante: true, hx: 2, hy: 1, hombros: -1, cerca: [[22, 48], [21, 57], 'plano'], lejos: [[27, 47], [27, 56], 'punta'] };
  const TIM = { ...ML, dx: 1, hx: 1, brazoDelante: true }, tR = { el: [6, -1], ha: [12, -7] }, tP = { el: [6, -1], ha: [12, -6] }, tL = { el: [6, -2], ha: [12, -8] };
  const ALT = { ...ML, dx: 3, hx: 2, hy: -1, ojos: 'neutro', brazoDelante: true, bC: { el: [6, -2], ha: [11, -9] }, bL: { el: [4, -3], ha: [6, -9] } };
  const PECHO = { ...ML, dx: 1, hx: 1, hy: 2, ojos: 'abajo', brazoDelante: true, bC: { el: [5, 3], ha: [9, 3] }, bL: { el: [2, 4], ha: [2, 4] } };
  const ETQ = { ...ML, dx: 1, hx: 2, hy: 1, brazoDelante: true, ojos: 'abajo' };
  const PAP = { ...ML, brazoDelante: true, papel: true, hx: 1, hy: 2, bC: { el: [4, 4], ha: [8, 5] }, bL: { el: [4, 3], ha: [8, 2] } };
  const L = {
    huelga: [{}, {}, { ojos: 'parpadeo' }, { hx: -2, hy: -2 }].map(q => HU(q)),
    casiRie: [{ hombros: -1, ojos: 'risa' }, { ojos: 'sarcasmo' }, { hombros: -1, ojos: 'risa' }, { ojos: 'sarcasmo', hy: 0 }].map(q => HU({ hx: -2, bC: { el: [5, 3], ha: [10, -5] }, ...q })),
    levanta: I4([[0, HU()],
      [.3, { ...ML, dy: 14, brazoDelante: true, hx: 1, hy: 1, ojos: 'sarcasmo', cerca: [[30, 50], [27, 59], 'plano'], lejos: [[32, 55], [36, 60], 'punta'], bC: { el: [6, 6], ha: [12, 10] }, bL: { el: [3, 7], ha: [6, 12] } }],
      [.65, { ...ML, dy: 6, hx: 1, hy: 1, ojos: 'sarcasmo', cerca: [[23, 46], [21, 57], 'plano'], lejos: [[28, 45], [27, 56], 'plano'], bC: { el: [3, 6], ha: [6, 10] }, bL: { el: [3, 6], ha: [5, 10] } }],
      [1, { ...ML, ojos: 'sarcasmo' }]], 10),
    sacude: Array.from({ length: 8 }, (_, i) => i === 7 ? { ...ML, capa: 7 / 8 } : { ...ML, capa: i / 8, hx: i % 2 ? -1 : 1, ojos: 'sarcasmo', brazoDelante: true, fx: ['polvo'],
      ...(i % 2 ? { bC: { el: [-2, 6], ha: [-5, 9] }, bL: { el: [2, 6], ha: [5, 11] }, polvo: [[12, 37], [34, 36]] } : { bC: { el: [2, 6], ha: [6, 9] }, bL: { el: [-2, 6], ha: [-6, 10] }, polvo: [[24, 36], [18, 39]] }) }),
    bocaAbierta: [{}, { a: 1 }, { a: 1 }, { a: 1 }, { ojos: 'parpadeo' }, { ojos: 'sarcasmo' }].map((q, i) => q.a ? { ...ML, capa: i / 6, hombros: -1, hy: -1, ojos: 'alarma', bC: { el: [-1, 6], ha: [2, 9] }, bL: { el: [2, 6], ha: [4, 9] } } : { ...ML, capa: i / 6, ...q }),
    brazosMostrador: ['sarcasmo', 'sarcasmo', 'parpadeo', 'neutro'].map((ojos, i) => ({ ...BAR, capa: i / 4, ojos, bC: { el: [6, 3], ha: [13, -2] }, bL: { el: [5, 2], ha: [10, -2] } })),
    timbre: [[{}, 'neutro'], [tR, 'neutro'], [tP, 'neutro'], [tL, 'neutro'], [tR, 'neutro'], [tR, 'neutro', { hx: 2 }], [tR, 'sarcasmo', { hx: 2, far: 1 }], [tR, 'sarcasmo', { far: 1 }],
      [tR, 'parpadeo', { far: 1 }], [tR, 'sarcasmo', { hx: 0, far: 1 }], [tR, 'sarcasmo', { far: 1 }], [{ el: [6, -3], ha: [11, -9] }, 'sarcasmo', { hombros: -1, far: 1 }],
      [{ el: [4, -6], ha: [9, -12] }, 'sarcasmo', { hombros: -1, far: 1 }], [tP, 'dolor', { hombros: 1, hy: 1, far: 1 }], [tP, 'dolor', { hombros: 1, hy: 1, far: 1 }], [tR, 'sarcasmo', { far: 1 }]]
      .map(([b, ojos, q = {}], i) => { const { far, ...r } = q; return { ...TIM, capa: (i % 8) / 8, ojos, ...(b.ha ? { bC: b } : {}), ...(far ? { bL: { el: [4, 4], ha: [2, 9] } } : {}), ...r }; }),
    miraFrasco: [[2, 1, 'neutro'], [3, 1, 'neutro'], [3, 2, 'neutro'], [2, 2, 'parpadeo'], [1, 1, 'neutro'], [2, 1, 'sarcasmo']].map(([hx, hy, ojos], i) => ({ ...ML, capa: i / 6, dx: 1, hx, hy, ojos, brazoDelante: true,
      bC: { el: [2, 6], ha: [3, 10] }, bL: { el: [5, -2], ha: [10, -6] }, indiceL: i === 2 || i === 3 })),
    tarda: (() => { const F = I4([[0, { ...ML }], [.3, { ...ML, hy: 3, hx: -1, ojos: 'abajo', bC: { el: [1, 6], ha: [3, 10] } }], [1, { ...ML, hy: 3, hx: -1, hombros: 1, ojos: 'abajo', bC: { el: [1, 6], ha: [3, 10] } }]], 8); F[6] = { ...F[6], ojos: 'parpadeo' }; return F; })(),
    pulgar: [0, 1, 0, 1].map((s, i) => ({ ...ETQ, capa: 0, ojos: i === 3 ? 'parpadeo' : 'abajo', bC: { el: [2, 6], ha: [3, 10] }, bL: { el: [5, -5], ha: [9, -12 + s] } })),
    giraEtiqueta: [[9, -12], [9, -13], [8, -13], [8, -12], [9, -11], [9, -12]].map((ha, i) => ({ ...ETQ, capa: 0, hx: 2 + (i > 2 ? 1 : 0), ojos: i === 5 ? 'neutro' : 'abajo', bC: { el: [2, 6], ha: [3, 10] }, bL: { el: [5, -5], ha } })),
    dedoLetras: [8, 9, 10, 11, 12, 11].map((x, i) => ({ ...ETQ, capa: 0, hx: 1 + (x > 10 ? 1 : 0), indiceL: true, bC: { el: [2, 6], ha: [3, 10] }, bL: { el: [x > 10 ? 6 : 5, -5], ha: [x, -12] }, ojos: i === 5 ? 'parpadeo' : 'abajo' })),
    vuelca: (() => { const F = I4([[0, { ...ML, dx: 1 }],
        [.25, { ...ML, dx: 1, hy: 2, hx: 1, ojos: 'abajo', brazoDelante: true, bC: { el: [3, 6], ha: [7, 11] }, bL: { el: [-1, 6], ha: [-3, 12] } }],
        [.5, { ...ML, dx: 2, hy: 1, hx: 1, hombros: -1, ojos: 'neutro', brazoDelante: true, bC: { el: [6, 2], ha: [12, -3] }, bL: { el: [5, 1], ha: [9, -3] } }],
        [.75, { ...ML, dx: 2, hy: 1, hx: 1, hombros: -1, ojos: 'sarcasmo', brazoDelante: true, bC: { el: [6, 2], ha: [12, -2] }, bL: { el: [5, 1], ha: [9, -2] } }],
        [1, { ...ML, dx: 2, hy: 1, hx: 1, hombros: -1, ojos: 'neutro', brazoDelante: true, bC: { el: [6, 3], ha: [12, 0] }, bL: { el: [5, 2], ha: [9, 0] } }]], 12);
      return F.map((f, i) => ({ ...f, sk8Cinto: i < 3 ? 2 : 0, sk8M: i < 3 ? 0 : i < 6 ? 1 : i < 10 ? 2 : 3 })); })(),
    leePapel: [{ ojos: 'abajo' }, { ojos: 'abajo', hx: 2 }, { ojos: 'abajo' }, { ojos: 'abajo', hx: 2 }, { ojos: 'alarma', hy: 0, hombros: -1 }, { ojos: 'punto', hy: -1, hombros: -1 },
      { ojos: 'punto', hy: -1, hombros: -1, fx: ['sudor'] }, { ojos: 'punto', hy: -1, hombros: -1, fx: ['sudor'] }].map((q, i) => ({ ...PAP, capa: i / 8, ...q })),
    miraManos: I4([[0, { ...ML }], [.3, { ...ML, brazoDelante: true, hy: 3, hx: 1, ojos: 'abajo', palma: true, bC: { el: [4, 5], ha: [8, 3] }, bL: { el: [3, 5], ha: [6, 4] } }],
      [.55, { ...ML, brazoDelante: true, hy: 3, hx: 2, ojos: 'abajo', palma: true, bC: { el: [4, 5], ha: [9, 4] }, bL: { el: [3, 5], ha: [7, 3] } }],
      [.75, { ...ML, hy: 4, hx: 0, ojos: 'abajo', bC: { el: [-1, 6], ha: [-2, 10] }, bL: { el: [2, 6], ha: [4, 10] } }], [1, { ...ML, hy: 4, hx: 0, ojos: 'abajo', bC: { el: [-1, 6], ha: [-2, 10] }, bL: { el: [2, 6], ha: [4, 10] } }]], 12),
    tocaCara: I4([[0, { ...ML }], [.35, { ...ML, brazoDelante: true, hx: 1, hy: 1, ojos: 'triste', bC: { el: [5, 2], ha: [9, -3] } }], [.6, { ...ML, brazoDelante: true, hx: 1, hy: 1, ojos: 'parpadeo', bC: { el: [5, 2], ha: [9, -4] } }],
      [.8, { ...ML, brazoDelante: true, hx: 1, hy: 2, ojos: 'triste', bC: { el: [3, 5], ha: [5, 8] } }], [1, { ...ML, hy: 2, ojos: 'triste' }]], 10),
    oreja: [{ ...ML }, { ...ML, hx: 1 }, { ...ML, hx: 2, hy: -1 }, { ...ML, hx: 2, hy: -1 }, { ...ML, hx: 2, hy: -1 }, { ...ML, hx: 2, hy: -2, hombros: -1, ojos: 'parpadeo' }].map(f => ({ ...f, capa: 0 })),
    alarga: I4([[0, { ...ML }], [.4, ALT], [.55, ALT], [1, PECHO]], 10),
    deja: I4([[0, PECHO], [.55, ALT], [.8, { ...ALT, palma: true, bC: { el: [6, -2], ha: [10, -8] }, bL: { el: [4, -3], ha: [5, -8] } }],
      [1, { ...ML, dx: 1, hx: 1, ojos: 'neutro', brazoDelante: true, bC: { el: [3, 4], ha: [6, 6] }, bL: { el: [2, 5], ha: [4, 7] } }]], 12),
    pasea: Array.from({ length: 24 }, (_, i) => ({ ...AND[i % AND.length], ...ML, brazoDelante: true, cuenta: 1 + Math.floor(i / 8), indiceC: true, bC: { el: [6, 2], ha: [11, -3] }, ojos: i === 13 ? 'parpadeo' : 'neutro' })),
    mudo: I4([[0, { ...ML }], [.25, { ...ML, hombros: -1, hy: -1, ojos: 'alarma', bC: { el: [-1, 6], ha: [2, 9] }, bL: { el: [2, 6], ha: [4, 9] } }],
      [.55, { ...ML, hombros: -1, hy: 2, hx: 1, ojos: 'abajo', bC: { el: [-1, 6], ha: [2, 9] }, bL: { el: [2, 6], ha: [4, 9] } }], [1, { ...ML, hy: -2, ojos: 'arriba' }]], 10),
    calla: [0, 0, 0, -1, -1, 0, 0, 0].map((h, i) => ({ ...ML, capa: 0, hy: 2, ojos: i === 6 ? 'parpadeo' : 'abajo', hombros: h })),
    escribeLapiz: [[0, 0], [2, -1], [1, 0], [3, -1], [1, -1], [2, 0]].map(([a, b], i) => ({ ...ML, capa: i / 6, dx: 2, hx: 2, hy: 2, hombros: -1, brazoDelante: true, sk8Lapiz: 1, ojos: i === 4 ? 'parpadeo' : 'abajo',
      bC: { el: [6, 2], ha: [12 + a, -2 + b] }, bL: { el: [5, 1], ha: [9, -2] } })),
    rie: [0, -1, 0, -1].map((h, i) => ({ ...ML, capa: i / 4, brazoDelante: true, ojos: 'risa', hombros: h, hy: h, hx: 1, bC: { el: [3, 5], ha: [7, 9] }, bL: { el: [2, 6], ha: [5, 9] } })),
    quitaPelusa: I4([[0, { ...ML }], [.3, { ...ML, brazoDelante: true, dx: 1, hx: 1, indiceC: true, bC: { el: [6, -1], ha: [12, 0] } }],
      [.55, { ...ML, brazoDelante: true, hx: 2, hy: 2, ojos: 'abajo', bC: { el: [5, 3], ha: [10, 2] } }], [.75, { ...ML, brazoDelante: true, hx: 2, hy: 1, ojos: 'sarcasmo', bC: { el: [5, 3], ha: [10, 2] } }],
      [1, { ...ML, brazoDelante: true, dx: 1, hx: 1, bC: { el: [6, -1], ha: [12, 0] } }]], 12),
    cuenta: [0, 1, 2, 3, 4, 5].map(i => ({ ...ML, capa: i / 6, brazoDelante: true, palma: true, hx: [1, 2, 1, 0, 1, 2][i], ojos: i === 3 ? 'parpadeo' : i % 2 ? 'sarcasmo' : 'neutro',
      ...(i % 2 ? { bC: { el: [3, 5], ha: [7, 6] }, bL: { el: [5, 3], ha: [10, 1] } } : { bC: { el: [4, 4], ha: [9, 2] }, bL: { el: [3, 5], ha: [7, 6] } }) })),
    listo: [0, 1, 2, 3].map(i => ({ ...ML, capa: 0, hy: i ? -1 : 0, ojos: i === 0 ? 'alarma' : i === 3 ? 'parpadeo' : 'neutro', cerca: [[20, 48], [20, 57], 'plano'], lejos: [[24, 47], [24, 56], 'plano'] })),
    desenvaina: [{ ...ML }, { ...ML, hy: 1, bC: { el: [-2, 5], ha: [1, 7] } }, { ...ML, hy: 1, hombros: 1, ojos: 'sarcasmo', bC: { el: [-2, 5], ha: [1, 7] } },
      { vaina: true, hy: 1, bC: { el: [1, 4], ha: [5, 4], esp: -141 } }, { vaina: true, bC: { el: [4, 2], ha: [9, 0], esp: -170 } }, { vaina: true, hy: -1, bC: { el: [5, -2], ha: [9, -5], esp: 120 } },
      { vaina: true, hy: -1, bC: { el: [6, 0], ha: [11, -3], esp: 70 } }, { vaina: true, ojos: 'brillo', bC: { el: [5, 4], ha: [10, 4], esp: 40 } }, { vaina: true, ojos: 'brillo', bC: { el: [5, 4], ha: [10, 4], esp: 40 } },
      { vaina: true, hx: 1, bC: { el: [5, 4], ha: [10, 4], esp: 40 } }].map((f, i) => skiPunta4({ capa: (i % 8) / 8, ...f })) };
  sk8PonSK(SKI_ANIM_34, L, 'SKI');
  Object.assign(SKI_ANIM_T_34, { huelga: .7, casiRie: .09, levanta: .1, sacude: .1, bocaAbierta: .14, brazosMostrador: .6, timbre: .2, miraFrasco: .3, tarda: .3, pulgar: .4, giraEtiqueta: .18,
    dedoLetras: .16, vuelca: .1, leePapel: .2, miraManos: .16, tocaCara: .16, oreja: .15, alarga: .12, deja: .2, pasea: .14, mudo: .14, calla: .55, escribeLapiz: .12, rie: .12, quitaPelusa: .12,
    cuenta: .22, listo: .6, desenvaina: .12 });
  SKI.UNA.push('levanta', 'sacude', 'bocaAbierta', 'timbre', 'tarda', 'giraEtiqueta', 'vuelca', 'leePapel', 'miraManos', 'tocaCara', 'oreja', 'alarga', 'deja', 'mudo', 'quitaPelusa', 'desenvaina');
  SKI.FASE.push('levanta', 'vuelca', 'miraManos', 'tocaCara', 'alarga', 'deja', 'mudo', 'quitaPelusa', 'desenvaina');
  SKI.SENTADO.push('huelga', 'casiRie');
  SKI.AVANCE.tres4.pasea = 3.25;
  const mid = (a, i) => { const p = ski6Mano(a, i), q = ski6Mano(a, i, true); return [Math.round((p[0] + q[0]) / 2), Math.round((p[1] + q[1]) / 2)]; };
  Object.assign(SKI.SITIO, { brazosMostrador: { codo: ski6Mano('brazosMostrador', 0) }, timbre: { boton: ski6Mano('timbre', 2) }, miraFrasco: { frasco: [16, 42] },
    pulgar: { etiqueta: ski6Mano('pulgar', 0, true) }, giraEtiqueta: { etiqueta: ski6Mano('giraEtiqueta', 0, true) }, dedoLetras: { etiqueta: ski6Mano('dedoLetras', 2, true) },
    vuelca: { mostrador: mid('vuelca', 9) }, alarga: { frasco: mid('alarga', 4) }, deja: { frasco: mid('deja', 6) }, quitaPelusa: { hombro: ski6Mano('quitaPelusa', 3) },
    escribeLapiz: { papel: ski6Mano('escribeLapiz', 0, true) } });
}

/* =====================================================================
   0 · LAS BOLSAS, LA TEMPLADA Y EL LÁPIZ (envoltorios: nada de ../src cambia)
   ===================================================================== */
/* skiSK → repPintaSK: lo que skiEstadoSK da y skiSK no copia (o.bolsas, o.templada) entra en el cuadro (el mismo objeto f que skiSK usa después) */
{ const p0 = repPintaSK;
  repPintaSK = function (put_, id, f, x, z, o, cabPx) {
    if ((id === 'ski4' || id === 'ski') && o && f) { const b = Math.round(sk8ClSK(o.bolsas || 0, 0, 2)); if (b > 0) f.sk8Bolsas = b; if (o.templada && f.espada === 'ganga') f.sk8Templada = 1; }
    return p0.call(this, put_, id, f, x, z, o, cabPx); }; }
/* la templada: el estilo la lleva y skiGanga cambia el filo (S, &) a azul claro y el óxido (%, C) a acero (como tizGangaSK) */
{ const e0 = skiEstiloDe; skiEstiloDe = function (op) { const r = e0(op); if (r && op && op.sk8Templada && r.espada === 'ganga') r.templada = 1; return r; }; }
{ const g0 = skiGanga;
  skiGanga = function (g, ha, tip, est = {}) { if (!est || !est.templada) return g0(g, ha, tip, est);
    const S = g.map(r => r.slice()), res = g0(g, ha, tip, est), hx = ha[0] + SKI_OX, hy = ha[1] + SKI_OY;
    for (let y = 0; y < g.length; y++) { const r = g[y], s = S[y]; for (let x = 0; x < r.length; x++) { const c = r[x]; if (c === s[x]) continue; const d = Math.hypot(x - hx, y - hy); if (d < 3) continue;
      if (c === 'S' || c === '&') r[x] = (x + y) % 4 ? 'c' : 'Z'; else if ((c === '%' || c === 'C') && d > 3.5) r[x] = (x * 3 + y) % 5 ? '#' : c; } }
    return res; }; }
/* una bolsa de cuero en la rejilla (ya compuesta): est 'cinto' | 'mano' (colgando de la mano) | 'vuelta' (boca abajo, cae alguna moneda) | 'vacia' */
const SK8_BOLSA_SK = { cinto: ['.l.', 'PpP', 'PYp', '.P.'], mano: ['.l.', 'PPp', 'PYp', 'PPp', '.P.'], vuelta: ['.P.', 'PPp', 'pYP', 'P.p', '...', '.Y.', '...', 'y..'], vacia: ['.l.', 'PpP', '.p.'] };
function sk8BolsaSK(g, cx, ty, est, esp, prot) {
  const pat = SK8_BOLSA_SK[est], w = pat[0].length, x0 = cx - (w >> 1), P = [];
  const at = (px, py) => { let gx = SKI_OX + px; const gy = SKI_OY + py; if (esp) gx = SKI_W - 1 - gx; return g[gy] && g[gy][gx] !== undefined ? [gy, gx] : null; };
  pat.forEach((row, j) => { for (let i = 0; i < w; i++) if (row[i] !== '.') P.push([x0 + i, ty + j, row[i]]); });
  const cuerpo = new Set(P.filter(p => p[2] !== 'Y' && p[2] !== 'y' || est !== 'vuelta' || p[1] - ty < 3).map(p => p[0] + ',' + p[1]));
  for (const [px, py, ch] of P) { if (!cuerpo.has(px + ',' + py)) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (px + a) + ',' + (py + b); if (cuerpo.has(k)) continue; const q = at(px + a, py + b); if (q && !(prot && prot.includes(g[q[0]][q[1]]))) g[q[0]][q[1]] = 'K'; } }
  for (const [px, py, ch] of P) { const q = at(px, py); if (q && !(prot && prot.includes(g[q[0]][q[1]]))) g[q[0]][q[1]] = ch; } }
function sk8EncimaSK(g, o) {
  if ((o.vista || 'tres4') !== 'tres4') return; const L = o.anim && SKI.ANIM.tres4[o.anim], F = L ? L[(((o.i || 0) % L.length) + L.length) % L.length] || {} : {};
  if (F.tumbado || F.croqueta || F.bola || o.deEspaldas) return;
  const X = o.dx ?? F.dx ?? 0, Y = o.dy ?? F.dy ?? 0, esp = o.dir === -1 || !!o.espejo, cinto = F.sk8Cinto ?? o.sk8Bolsas ?? 0, m = F.sk8M || 0, M = g.mano, MI = g.manoI;
  if (cinto > 0) { sk8BolsaSK(g, 26 + X, 36 + Y, 'cinto', esp, 'bBEequ'); if (cinto > 1) sk8BolsaSK(g, 30 + X, 35 + Y, 'cinto', esp, 'bBEequ'); }
  if (m && M && MI) { const est = m === 1 ? 'mano' : m === 2 ? 'vuelta' : 'vacia';
    for (const h of [MI, M]) sk8BolsaSK(g, Math.round(h[0]), Math.round(h[1]) + (m === 2 ? -4 : 0), est, esp, null); }
  if (F.sk8Lapiz && M) { const mx = Math.round(M[0]), my = Math.round(M[1]) - 1, pts = [[mx + 2, my + 1, 'K'], [mx + 1, my, 'W'], [mx, my - 1, 'Y'], [mx - 1, my - 2, 'Y'], [mx - 2, my - 3, 'p']];
    for (const [px, py, ch] of pts) { let gx = SKI_OX + px; const gy = SKI_OY + py; if (esp) gx = SKI_W - 1 - gx; if (g[gy] && g[gy][gx] !== undefined) g[gy][gx] = ch; } } }
{ const f0 = REP_SKI4_SK.frame;
  REP_SKI4_SK.frame = function (o = {}) { const g = f0.call(this, o); if (o.sk8Bolsas || (o.anim && SKI_ANIM_34[o.anim] && (o.anim === 'vuelca' || o.anim === 'escribeLapiz'))) skiGrande(() => sk8EncimaSK(g, o)); return g; }; }

/* =====================================================================
   1 · ski8SK: skiSK con la vaina automática, el hilo de la oreja y el destello de la templada
   ===================================================================== */
function ski8SK(put_, t, x, z, o = {}) {
  let q = o; const an = o.anim, SAL = typeof SKSAL !== 'undefined' ? SKSAL : null, V = typeof SKVER !== 'undefined' ? SKVER : null;
  if (o.espada === 'ganga' && an !== 'desenvaina' && o.envainada !== false && (o.envainada === true || (SAL && t < SAL.desenvaina))) q = { ...q, espada: 'envainada' };
  let iO = null;
  if (an === 'oreja' && o.i === undefined) { const T = SKI_ANIM_T_34.oreja * (o.lento || 1), e = t - (o.t0 ?? (V ? V.gira : 0)), ch = o.chasquido ?? (V ? V.oreja : null);
    iO = sk8ClSK(Math.floor(Math.max(0, e) / T), 0, 4); if (ch !== null && t >= ch && t < ch + .28) iO = 5; q = { ...q, i: iO }; }
  const R = skiSK(put_, t, x, z, q), k = o.k ?? 1, cm = SKI.cell * k, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0, zs = (o.zs ?? z - .3) - .02;
  if (an === 'quitaPelusa') { const u = o.u ?? sk8ClSK((t - (o.t0 || 0)) / (SKI_ANIM_T_34.quitaPelusa * 12)); if (u >= .28 && u <= .95) R.pelusa = R.mano; }
  /* el hilo negro que sube por el cuello hasta la oreja */
  if (an === 'oreja' || typeof o.hilo === 'number') { const h = typeof o.hilo === 'number' ? o.hilo : o.hilo === false || !V ? 0 : (t - V.hilo) / Math.max(.1, V.oreja - V.hilo);
    const F = SKI_ANIM_34.oreja[iO ?? o.i ?? 4] || {}, hx = F.hx || 0, hy = F.hy || 0, M = p => [x + dir * (p[0] - 22) * cm, y + (60 - p[1]) * cm];
    const A = M([27 + hx * .5, 24]), C = M([35 + hx, 19 + hy]), B = M([33 + hx, 12 + hy]); R.hilo = { de: A, a: B, u: sk8ClSK(h) };
    if (h > 0 && h < 1 && !(V && t >= V.oreja) && z - CAM.z > 15) put_(zs, () => { const cell = pxCell('ski4', z, k), n = 26, u = sk8ClSK(h); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const P = []; for (let s = 0; s <= n * u; s++) { const v = s / n, a = 1 - v, wx = a * a * A[0] + 2 * a * v * C[0] + v * v * B[0] + Math.sin(v * 17 + t * 9) * .5 * cm * (1 - v), wy = a * a * A[1] + 2 * a * v * C[1] + v * v * B[1], [px, py] = pxFoot(wx, wy, z);
        P.push([Math.round(px - cell / 2), Math.round(py - cell / 2), s > n * u - 1.5 ? '#b6a6ff' : s % 3 === 1 ? '#6a48b8' : '#140c20']); }
      /* un halo violeta tenue alrededor (para que el hilo negro se lea sobre la capucha) y encima el hilo */
      ctx.fillStyle = 'rgba(98,70,170,.28)'; for (const [X0, Y0] of P) ctx.fillRect(X0 - cell, Y0 - cell, cell * 3, cell * 3);
      for (const [X0, Y0, c] of P) { ctx.fillStyle = c; ctx.fillRect(X0, Y0, cell, cell); }
      ctx.restore(); T0(); }); }
  /* el destello que corre por la hoja templada (como tizGangaSK) */
  if (o.templada && q.espada === 'ganga' && R.mano && R.punta && z - CAM.z > 15) { const fuerte = an === 'desenvaina' && (R.i ?? 0) >= 0, qq = (t * .6) % 1.6;
    if (qq < 1) put_(zs, () => { const cell = pxCell('ski4', z, k), [mx, my] = pxFoot(R.mano[0], R.mano[1], z), [tx, ty] = pxFoot(R.punta[0], R.punta[1], z), px = mx + (tx - mx) * (.15 + qq * .8), py = my + (ty - my) * (.15 + qq * .8);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.sin(qq * Math.PI) * (o.a ?? 1) * (fuerte ? 1 : .85); ctx.fillStyle = '#e6f2ff';
      ctx.fillRect(Math.round(px - cell), Math.round(py), cell * 3, cell); ctx.fillRect(Math.round(px), Math.round(py - cell), cell, cell * 3); ctx.restore(); T0(); }); }
  return R; }

/* =====================================================================
   2 · BRUSCA
   ===================================================================== */
{ const B8 = L => L.map(q => ({ pose4: 'c5', agua: 0, ...q })), ECH = { echada: 1, dy: 11 };
  sk8PonSK(REP_ANIM_SK.brusca, {
    tumbada: B8([{ cab: [0, 8] }, { cab: [0, 8], masca: 1 }, { cab: [0, 9] }, { cab: [0, 9], expr: 'parpadeo' }, { cab: [0, 8] }, { cab: [0, 8], masca: 2 }].map(q => ({ ...ECH, ...q }))),
    lametones: B8([{ cab: [6, -1], giro: -.1, abre: 1, lengua: 1 }, { cab: [7, -2], giro: -.25, abre: 1, lengua: 2 }, { cab: [7, -5], giro: -.5, abre: 1, lengua: 2 }, { cab: [6, -3], giro: -.3, lengua: 1, masca: 1 },
      { cab: [6, -1], giro: -.1, abre: 1, lengua: 2 }, { cab: [7, -4], giro: -.45, abre: 1, lengua: 2 }]),
    pelusaLomo: B8([{ masca: 1 }, { masca: 2 }, { masca: 3 }, { masca: 0, expr: 'parpadeo' }].map(q => ({ cab: [1, 0], giro: .05, ...q }))) }, 'brusca');
  Object.assign(REP_ANIM_T_SK.brusca, { tumbada: .5, lametones: .1, pelusaLomo: .4 });
  REP_CAP5_SK.brusca.push('tumbada', 'lametones', 'pelusaLomo'); }
/* el lomo de Brusca en un cuadro: la primera fila con algo, cinco píxeles por detrás del centro (en caché por cuadro) */
function sk8LomoSK(f) { const key = JSON.stringify(f); let p = SK8_SK.lomo.get(key); if (p) return p;
  const c = elencoCanvas('brusca', f), G = c.grid, E = ELENCO.brusca, col = (c.foot ?? E.foot) - 5, suelo = E.suelo ?? c.height - 1; let row = suelo;
  if (G) for (let y = 0; y < G.length; y++) { const ch = G[y][col]; if (ch && ch !== '.' && ch !== ' ') { row = y; break; } }
  p = [-5, suelo - row + 1]; SK8_SK.lomo.set(key, p); return p; }
function sk8BruscaSK(put_, t, x, z, o = {}) {
  const R = monstruoSK(put_, t, 'brusca', x, z, o); if (!R) return R;
  const pel = o.pelusa ?? (o.anim === 'pelusaLomo'); if (!pel) return R;
  const A = REP_ANIM_SK.brusca, anim = A[o.anim] ? o.anim : 'reposo', L = A[anim], T = (REP_ANIM_T_SK.brusca[anim] || .3) * (o.lento || 1), una = o.loop === false || o.una === true || (o.loop !== true && o.una !== false && (REP_UNA_SK.brusca || []).includes(anim));
  let i = o.i ?? Math.floor(Math.max(0, t - (o.t0 || 0)) / T); i = una ? Math.min(Math.max(0, i), L.length - 1) : ((i % L.length) + L.length) % L.length;
  const f = { anim, i }; if (o.gorro !== undefined) f.gorro = o.gorro;
  const p = sk8LomoSK(f), k = o.k ?? 1, cm = REP_CELL_SK * k, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0, P = typeof pel === 'object' ? pel : {};
  R.lomo = [x + dir * p[0] * cm, y + p[1] * cm, z];
  huePelusaSK(put_, t, R.lomo[0], z - .05, { tam: P.tam ?? 1, sem: P.sem ?? 5, k, y: R.lomo[1] - .5 * cm, mira: -dir, sombra: false, zs: (o.zs ?? z - .3) - .05, osc: P.osc });
  return R; }

/* =====================================================================
   3 · PLIEGO
   ===================================================================== */
sk8PonSK(REP_ANIM_SK.pliego, {
  tiembla: repN8(6, i => ({ tapa: 58 + (i % 2) * 4, lengua: 1, lenguaModo: 'colgando', onda: i / 6, dx: [1, -1, 1, -1, 0, 1][i], expr0: 'triste', lagrima: i < 3 ? 1 : 2 })),
  leeSuelo: repN8(8, i => ({ fase: i / 8, tapa: 36 + (i % 2) * 2, dy: rep2OchoSK[i], expr0: i === 5 ? 'parpadeo' : 'abajo' })),
  apunta: repN8(6, i => ({ tapa: 50, lengua: [.8, .9, 1, .9, 1, .85][i], lenguaModo: 'punta', expr0: 'abajo', ...(i === 2 ? { toque: 1 } : i === 4 ? { toque: 2 } : {}) })),
  cuentaColumna: repN8(8, i => ({ tapa: 48 + (i % 2) * 2, lengua: 1, lenguaModo: 'dedos', dedos: [1, 2, 3, 4, 1, 2, 3, 4][i], expr0: i === 6 ? 'parpadeo' : 'abajo' })),
  salgoTres: [{ tapa: 50, expr0: 'abajo' }, { tapa: 84, dy: -2, mov: 1, expr0: 'sorpresa' }, { tapa: 96, dy: -1, expr0: 'sorpresa' }, { tapa: 90, expr0: 'sorpresa' }],
  tapa: [50, 18, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 30, 46].map((tp, i) => ({ tapa: tp, expr0: i === 13 ? 'neutro' : 'pedante', ...(i === 2 ? { polvo: 1 } : {}), ...(i === 12 ? { mov: 1 } : {}) })),
  lenguaCae: [{ tapa: 56, lengua: 1, lenguaModo: 'lee', expr0: 'neutro' }, { tapa: 58, lengua: 1, lenguaModo: 'lee', expr0: 'abajo' }, { tapa: 72, lengua: 1, lenguaModo: 'lee', expr0: 'sorpresa', mov: 1 },
    { tapa: 80, lengua: 1, lenguaModo: 'colgando', onda: .2, expr0: 'sorpresa' }, { tapa: 78, lengua: 1, lenguaModo: 'colgando', onda: .5, expr0: 'sorpresa' }, { tapa: 76, lengua: 1, lenguaModo: 'colgando', onda: .8, expr0: 'sorpresa' }],
  acta: [{ tapa: 64, lengua: 1, lenguaModo: 'ofrece', escrito: .3 }, { tapa: 64, lengua: 1, lenguaModo: 'ofrece', escrito: .6 }, { tapa: 64, lengua: 1, lenguaModo: 'ofrece', escrito: 1 }, { tapa: 50, acta: 1, expr0: 'abajo' },
    { tapa: 70, dy: -4, acta: 1, actaSello: .3, expr0: 'neutro' }, { tapa: 24, acta: 1, actaSello: .8, polvo: 1, expr0: 'parpadeo' }, { tapa: 44, acta: 1, actaSello: 1 }, { tapa: 46, acta: 1, actaSello: 1, expr0: 'pedante' }],
  guardaDos: [1, .7, .4, .1, 0, 0, .4, .8, .7, .4, .1, 0].map((l, i) => ({ tapa: i === 4 || i === 11 ? 36 : 60, lengua: l, lenguaModo: i < 5 || i > 7 ? 'contrato' : 'ofrece', expr0: i === 11 ? 'contento' : 'neutro', ...(i === 4 || i === 11 ? { mov: 1 } : {}) })) }, 'pliego');
Object.assign(REP_ANIM_T_SK.pliego, { tiembla: .06, leeSuelo: .15, apunta: .14, cuentaColumna: .16, salgoTres: .12, tapa: .18, lenguaCae: .1, acta: .14, guardaDos: .12 });
REP_UNA_SK.pliego.push('salgoTres', 'tapa', 'lenguaCae', 'acta', 'guardaDos'); REP_AVANCE_SK.pliego.leeSuelo = 1.2;

/* =====================================================================
   4 · LA RECOLECTORA: gestos nuevos con seudópodos de su propio gel (envoltorios de recParamSK y recPoseSK) y rec8SK
   ===================================================================== */
const REC8_ANIM_SK = ['manguitos', 'rollo', 'muerde', 'abaco', 'cuenta', 'sella', 'impreso', 'hambre', 'apoyada', 'seria', 'mira', 'empuja'];
const REC8_BASE_SK = { manguitos: ['reposo', 0], rollo: ['reposo', 0], muerde: ['reposo', 0], abaco: ['reposo', 0], cuenta: ['reposo', 0], sella: ['reposo', 0], impreso: ['reposo', 0],
  hambre: ['examina', 1], apoyada: ['inclina', .55], seria: ['inclina', .3], mira: ['reposo', 0], empuja: ['desliza', 0] };
const REC8_DUR_SK = { manguitos: 1.6, rollo: 2.4, muerde: 2, abaco: 1, cuenta: 6, sella: 1.2, impreso: 1.4, hambre: 1, apoyada: 1, seria: 1, mira: 1, empuja: 1 };
const REC8_SK = { ult: null };
{ const p0 = recParamSK;
  recParamSK = function (t, o = {}) { if (!REC8_ANIM_SK.includes(o.anim)) return p0(t, o); const an = o.anim, [base] = REC8_BASE_SK[an];
    const P = p0(t, { ...o, anim: base, u: 0 }), u = o.u ?? (o.t0 !== undefined ? (t - o.t0) / (o.dur || REC8_DUR_SK[an]) : 1);
    P.anim = an; P.u = Math.round(sk8ClSK(u) * 40) / 40; P.sk8M = Math.round((o.mesa ?? 96) / (REC_CM_SK * (o.k ?? 1))); return P; } }
{ const s0 = recPoseSK;
  recPoseSK = function (P) { if (!REC8_ANIM_SK.includes(P.anim)) { const S = s0(P); REC8_SK.ult = S; return S; }
    const an = P.anim, [base, bu] = REC8_BASE_SK[an], S = s0({ ...P, anim: base, u: bu }); rec8GestoSK(S, P, an); REC8_SK.ult = S; return S; } }
/* el seudópodo (como el de recPoseSK): cadena de gotas por una curva; guarda la curva para la manga */
function rec8PodSK(S, ox, oy, tx, ty, ex, r0 = 7.5, r1 = 3.6, sag = 0) { if (ex <= .01) return null;
  const L = Math.hypot(tx - ox, ty - oy), n = Math.max(2, Math.ceil(L / 3.2)), cx = (ox + tx) / 2, cy = (oy + ty) / 2 - sag; let px = ox, py = oy;
  for (let i = 0; i <= n; i++) { const s = i / n * ex, a = 1 - s; px = a * a * ox + 2 * a * s * cx + s * s * tx; py = a * a * oy + 2 * a * s * cy + s * s * ty; const r = r0 + (r1 - r0) * (i / n); S.blobs.push([px, py, r, r, 0]); }
  S.blobs.push([px, py, r1 + 1.4, r1 + 1.4, 0]); const pod = { o: [ox, oy], c: [cx, cy], ex, r0, r1, tip: [px, py] }; (S.anc.sk8Pods = S.anc.sk8Pods || []).push(pod); return pod; }
function rec8GestoSK(S, P, an) {
  const t = P.tk / 12, u = P.u, sm = sk8SmSK, br = Math.sin(t * 1.15), M = P.sk8M || 37, pe = [46 + (S.hx - 38) * .3, 52 + br], hac = P.hacia || [86, M + 2];
  const lerp2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], mano = (pod) => { if (pod) S.anc.mano = pod.tip; return pod; };
  if (an === 'manguitos') { const A = lerp2([pe[0] + 8, pe[1] + 4], hac, sm(u / .35)), A2 = lerp2(A, [58, M + 12], sm((u - .35) / .35)), a = mano(rec8PodSK(S, pe[0], pe[1] - 2, A2[0], A2[1], 1, 7.5, 3.8, -4));
    const bx = sm((u - .4) / .2) * (1 - sm((u - .82) / .18)); if (bx > 0 && a) { const s = 1 - .6 * sm((u - .55) / .3), q = [a.o[0] + (a.tip[0] - a.o[0]) * s, a.o[1] + (a.tip[1] - a.o[1]) * s + 3]; rec8PodSK(S, pe[0] - 10, pe[1] + 2, q[0], q[1], bx, 6, 3.2, -6); }
    S.anc.sk8Manga = sm((u - .45) / .4); }
  else if (an === 'rollo') { const bajo = [hac[0] - 20, M - 22], enc = [hac[0], M + 6], fue = [hac[0] + 8, M + 5];
    const T = u < .3 ? lerp2([pe[0] + 6, pe[1]], bajo, sm(u / .3)) : u < .65 ? lerp2(bajo, enc, sm((u - .3) / .35)) : lerp2(enc, fue, sm((u - .65) / .2)), ex = 1 - sm((u - .86) / .14);
    mano(rec8PodSK(S, pe[0], pe[1] - 4, T[0], T[1], ex, 7.5, 3.8, u < .3 ? 6 : -4)); S.anc.sk8Suelta = u > .85 ? 1 : 0; }
  else if (an === 'muerde') { const b = S.anc.boca || [S.hx + 17, S.hy - 6], boca = [b[0] + 3, b[1] - 2];
    const T = u < .25 ? lerp2([pe[0] + 8, pe[1]], hac, sm(u / .25)) : u < .5 ? lerp2(hac, boca, sm((u - .25) / .25)) : u < .75 ? [boca[0] + Math.sin(t * 20) * .6, boca[1]] : lerp2(boca, hac, sm((u - .75) / .25));
    mano(rec8PodSK(S, pe[0], pe[1] - 2, T[0], T[1], 1, 7, 3.6, -5)); S.anc.sk8Moneda = T; }
  else if (an === 'abaco') { const f = t * 3.2, k = f - Math.floor(f), s = Math.floor(f) % 5, T = [hac[0] - 8 + s * 4 + sm(k / .4) * 3, hac[1] + 3 + Math.sin(k * Math.PI) * 2.5];
    mano(rec8PodSK(S, pe[0], pe[1] - 2, T[0], T[1], 1, 7, 3.4, -5)); }
  else if (an === 'cuenta') { const f = u * 3, k = Math.min(2, Math.floor(f)), s = f - k, pila = [hac[0] - 12 - k * 9, M + 1], c = [hac[0], M + 1], v = s < .5 ? sm(s / .5) : 1 - sm((s - .5) / .5);
    const T = [c[0] + (pila[0] - c[0]) * v, c[1] + Math.sin(v * Math.PI) * 4]; mano(rec8PodSK(S, pe[0], pe[1] - 2, T[0], T[1], u >= 1 ? 0 : 1, 7, 3.6, -5)); S.anc.sk8Pila = k; }
  else if (an === 'sella') { const alto = [hac[0] - 2, hac[1] + 20], T = u < .4 ? lerp2([pe[0] + 10, pe[1] + 6], alto, sm(u / .4)) : u < .47 ? lerp2(alto, hac, (u - .4) / .07) : u < .56 ? [hac[0], hac[1] + Math.sin((u - .47) / .09 * Math.PI) * 2] : hac;
    mano(rec8PodSK(S, pe[0], pe[1] - 2, T[0], T[1], 1, 7.5, 3.8, -6)); S.anc.sk8Sello = T; }
  else if (an === 'impreso') { const T = lerp2([hac[0] - 34, M + 4], hac, sm((u - .2) / .6)), ex = u < .2 ? sm(u / .2) : 1; mano(rec8PodSK(S, pe[0], pe[1] - 2, T[0], T[1], ex, 7, 3.6, -5)); }
  else if (an === 'apoyada') { for (const dx of [2, 14]) { const T = [S.hx + dx, S.hy - 20]; const p = rec8PodSK(S, pe[0] - 4 + dx * .3, pe[1] - 4, T[0], T[1], 1, 7, 4.5, 10); if (dx > 2) mano(p); } }
  else if (an === 'seria') { S.frente = S.frente.filter(f => f.q !== 'boca'); S.frente.forEach(f => { if (f.q === 'ojo') { f.my = -.75; f.mx = 0; } }); S.anc.sk8Seria = 1; }
  else if (an === 'mira') { S.frente.forEach(f => { if (f.q === 'ojo') { f.cierra = 0; if (P.mira) { f.mx = P.mira[0]; f.my = P.mira[1]; } } }); }
  else if (an === 'hambre') { S.frente.forEach(f => { if (f.q === 'boca') f.abre = 1; if (f.q === 'ojo') f.cierra = 0; }); }
  else if (an === 'empuja') { const T = P.hacia ? hac : [112, 34]; mano(rec8PodSK(S, pe[0], pe[1] - 8, T[0], T[1], 1, 9, 6, 2)); S.anc.sk8Empuja = T; } }
/* la Recolectora con lo nuevo: los manguitos encima del seudópodo, la boca seria, el sello en la mano; o.recorte (cm): no pinta lo de debajo */
function rec8SK(put_, t, x, z, o = {}) {
  const MOS = typeof SKMOS !== 'undefined' ? SKMOS : null, k = o.k ?? 1, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0, cm = REC_CM_SK * k;
  const mang = o.manguitos ?? (MOS ? t >= MOS.manguitos + 1.6 : false);
  let put2 = put_;
  if (o.recorte !== undefined && put_) put2 = (zz, fn) => put_(zz, () => { const yc = Math.round(pxFoot(x, o.recorte, z)[1]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, yc); ctx.clip(); T0(); fn(); ctx.restore(); T0(); });
  let A8 = null; const prev = o.despues;
  const oo = { ...o, despues: (R_, q) => { rec8EncimaSK(A8 || (REC8_SK.ult && REC8_SK.ult.anc) || {}, q, dir, o, mang); if (prev) prev(R_, q); } };
  const R = recolectoraSK(put2, t, x, z, oo); A8 = REC8_SK.ult ? REC8_SK.ult.anc : {};
  const Mw = p => p ? [x + dir * p[0] * cm, y + p[1] * cm, z] : null;
  if (A8.sk8Moneda) R.moneda = Mw(A8.sk8Moneda); if (A8.sk8Sello) R.sello = Mw(A8.sk8Sello); if (A8.sk8Empuja) R.empuja = Mw(A8.sk8Empuja); if (A8.sk8Suelta !== undefined) R.suelta = !!A8.sk8Suelta;
  if (A8.sk8Pods && A8.sk8Pods.length) { const p = A8.sk8Pods[0]; R.manga = { base: Mw(p.o), punta: Mw(p.tip) }; }
  return R; }
function rec8EncimaSK(A, q, dir, o, mang) {
  const { fx, fy, cell } = q, P = p => [fx + dir * p[0] * cell, fy - (p[1] + .5) * cell], a = o.a ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  /* los manguitos: satén negro en el último tramo de cada seudópodo (al ponérselos, crece con sk8Manga) */
  const pods = A.sk8Pods || [], fr = A.sk8Manga !== undefined ? A.sk8Manga : mang ? 1 : 0;
  if (fr > 0) pods.forEach((p, j) => { if (A.sk8Manga !== undefined && j > 0) return; const s0 = 1 - .45 * fr, F = rec8FinSK(p);
    const pt = v => { const s = v * p.ex, b = 1 - s; return [b * b * p.o[0] + 2 * b * s * p.c[0] + s * s * F[0], b * b * p.o[1] + 2 * b * s * p.c[1] + s * s * F[1]]; };
    for (let v = s0; v <= .97; v += .03) { const c = pt(v), r = (p.r0 + (p.r1 - p.r0) * v) * 1.3 + .6, [X, Y] = P(c), w = Math.max(cell, Math.round(r * 2 * cell));
      ctx.fillStyle = v < s0 + .06 ? '#3a3646' : '#1c1a24'; ctx.fillRect(Math.round(X - w / 2), Math.round(Y - w / 2), w, w); }
    for (let v = s0; v <= .97; v += .03) { const c = pt(v), r = (p.r0 + (p.r1 - p.r0) * v) * 1.3 + .6, [X, Y] = P(c); ctx.fillStyle = '#5a5668'; ctx.fillRect(Math.round(X - cell / 2), Math.round(Y - r * cell + cell), cell, cell); } });
  /* la boca seria: una raya recta */
  if (A.sk8Seria && A.boca) { const [X, Y] = P(A.boca); ctx.fillStyle = 'rgb(28,46,50)'; ctx.fillRect(Math.round(X - 4 * cell), Math.round(Y), 8 * cell, cell); }
  /* el sello en la mano: mango de madera y la goma roja */
  if (A.sk8Sello) { const [X, Y] = P(A.sk8Sello); ctx.fillStyle = '#7a5236'; ctx.fillRect(Math.round(X - 2 * cell), Math.round(Y - 7 * cell), 4 * cell, 5 * cell); ctx.fillStyle = '#b8a070'; ctx.fillRect(Math.round(X - 3 * cell), Math.round(Y - 2 * cell), 6 * cell, cell); ctx.fillStyle = '#9a2e2a'; ctx.fillRect(Math.round(X - 3 * cell), Math.round(Y - cell), 6 * cell, cell); }
  ctx.restore(); T0(); }
/* la punta de la curva entera (ex = 1) a partir de la punta guardada (que es la de ex) */
function rec8FinSK(p) { if (p.ex >= .999) return p.tip; const s = p.ex, b = 1 - s; return [(p.tip[0] - b * b * p.o[0] - 2 * b * s * p.c[0]) / (s * s), (p.tip[1] - b * b * p.o[1] - 2 * b * s * p.c[1]) / (s * s)]; }

/* =====================================================================
   5 · LAS PELUSAS
   ===================================================================== */
const SK8_PEL_TAM_SK = [2, 1, 2, 1, 1, 2, 1];
/* una escobita en la mano de una pelusa (R de huePelusaSK): el palo y las cerdas, barriendo (fase) */
function sk8EscobaSK(put_, R, tam, dir, k, fase, zs) { if (!R || R.z - CAM.z < 15) return; const r = HUE_PEL_R_SK[tam], cm = REP_CELL_SK * k;
  put_(zs, () => { const cell = Math.max(1, Math.round(cm * PS(R.z) * U)), sw = Math.sin(fase) * r * .6, top = pxFoot(R.x + dir * r * .8 * cm, R.y + r * 1.5 * cm, R.z), bot = pxFoot(R.x + dir * (r * 2 + 1.5 + sw) * cm, (R.y > 2 ? R.y : 0) + .6 * cm, R.z);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const n = Math.max(2, Math.ceil(Math.hypot(bot[0] - top[0], bot[1] - top[1]) / cell)); ctx.fillStyle = '#7a5236';
    for (let i = 0; i <= n; i++) { const v = i / n; ctx.fillRect(Math.round(top[0] + (bot[0] - top[0]) * v), Math.round(top[1] + (bot[1] - top[1]) * v), cell, cell); }
    ctx.fillStyle = '#d8b860'; for (let j = -2; j <= 2; j++) ctx.fillRect(Math.round(bot[0] + j * cell + Math.sin(fase * 2 + j) * cell * .5), Math.round(bot[1]), cell, cell * (j === 0 ? 3 : 2));
    ctx.fillStyle = '#a8883a'; ctx.fillRect(Math.round(bot[0] - 2 * cell), Math.round(bot[1] - cell), cell * 5, cell); ctx.restore(); T0(); }); }
/* en fila detrás de Brusca, barriendo: o.lider [x, z] (por donde va Brusca: su cola), o.dir (hacia dónde va), o.n (5), o.sep (cm, 24), o.y, o.k, o.escobas (true) → [R…] */
function sk8PelFilaSK(put_, t, o = {}) { const n = o.n ?? 5, dir = o.dir === -1 ? -1 : 1, sep = o.sep ?? 24, k = o.k ?? 1, [lx, lz] = o.lider || [0, 0], out = [];
  for (let i = 0; i < n; i++) { const tam = o.tam ? o.tam[i % o.tam.length] : SK8_PEL_TAM_SK[i % SK8_PEL_TAM_SK.length], x = lx - dir * sep * (i + 1), z = lz + (i % 2 ? 3 : -2);
    const R = huePelusaSK(put_, t, x, z, { tam, sem: 11 + i, anim: 'anda', ritmo: 3.2, bote: 2.5, mira: dir, k, y: o.y, t0: i * .13 }); out.push(R);
    if (o.escobas !== false && R) sk8EscobaSK(put_, R, tam, dir, k, t * 7 + i * 1.3, z - .25); }
  return out; }
/* se esconden todas a la vez: lista [[x, z, tam?, sem?]…]; o.t0 (SKMOS.ofendidas); antes, quietas mirando a o.mira */
function sk8PelOfendidasSK(put_, t, lista, o = {}) { const t0 = o.t0 ?? (typeof SKMOS !== 'undefined' ? SKMOS.ofendidas : 0);
  return lista.map(([x, z, tam = 2, sem = 0], i) => { const ti = t0 + repHashSK(i, 3) * .06; return t < ti ? huePelusaSK(put_, t, x, z, { tam, sem, mira: o.mira ?? 0, k: o.k, y: o.y }) : huePelusaSK(put_, t, x, z, { tam, sem, anim: 'esconde', t0: ti, dur: .22, k: o.k, y: o.y }); }); }
/* una sale, reconoce a Brusca y avisa a las demás: o.una [x, z], o.resto [[x, z]…], o.brusca (x de Brusca), o.t0 (SKHUE.pelusa), o.aviso (SKHUE.avisa) */
function sk8PelReconoceSK(put_, t, o = {}) { const H = typeof SKHUE !== 'undefined' ? SKHUE : null, t0 = o.t0 ?? (H ? H.pelusa : 0), av = o.aviso ?? (H ? H.avisa : t0 + 1.8), [x, z] = o.una || [0, 0], e = t - t0;
  const haciaB = Math.sign((o.brusca ?? x + 100) - x) || 1, resto = o.resto || [], haciaR = resto.length ? Math.sign(resto[0][0] - x) || -haciaB : -haciaB, out = [];
  if (e < 0) return out; let q;
  if (e < .6) q = { anim: 'asoma', t0, dur: .6, mira: haciaB }; else if (t < t0 + 1.2) q = { mira: haciaB }; else if (t < av) q = { anim: 'susto', t0: t0 + 1.2, mira: haciaB }; else q = { anim: 'anda', t0: av, ritmo: 5, bote: 3, mira: haciaR };
  out.push(huePelusaSK(put_, t, x, z, { tam: 2, sem: 21, k: o.k, y: o.y, ...q }));
  resto.forEach(([rx, rz, tam = 1, sem = 30], i) => { const ti = av + .25 + i * .1; if (t >= ti) out.push(huePelusaSK(put_, t, rx, rz, { tam, sem: sem + i, anim: 'asoma', t0: ti, dur: .5, mira: Math.sign(x - rx) || 1, k: o.k, y: o.y })); });
  return out; }
/* quietas, sin respirar, con los ojos como platos: el tiempo se congela (o.congela) */
function sk8PelNoRespiranSK(put_, t, lista, o = {}) { const tf = o.congela ?? 0; return lista.map(([x, z, tam = 2, sem = 0]) => huePelusaSK(put_, tf, x, z, { tam, sem, ojos: 's', sq: 0, mira: o.mira ?? 0, k: o.k, y: o.y })); }
/* la del hombro del Hueco pequeño protesta (en (x, y, z): R.hombroC de huecoSK(…, 8, …)): botes cortos, ojos de susto y apretados; o.t0, o.dur (1,4) */
function sk8PelProtestaSK(put_, t, x, y, z, o = {}) { const t0 = o.t0 ?? 0, e = t - t0, d = o.dur ?? 1.4, k = o.k ?? 1;
  if (e < 0 || e > d) return huePelusaSK(put_, t, x, z, { tam: o.tam ?? 1, sem: o.sem ?? 8, y, k, mira: o.mira ?? 0, ojos: e > d ? 'c' : undefined, sombra: false, zs: o.zs });
  const b = Math.abs(Math.sin(e * 16)), ojos = Math.floor(e / .12) % 2 ? 's' : 'c';
  return huePelusaSK(put_, t, x + Math.sin(e * 23) * .6 * k, z, { tam: o.tam ?? 1, sem: o.sem ?? 8, y: y + b * 2.6 * k, k, sq: b < .3 ? 1 : -1, ojos, mira: Math.floor(e / .2) % 2 ? 1 : -1, sombra: false, zs: o.zs }); }

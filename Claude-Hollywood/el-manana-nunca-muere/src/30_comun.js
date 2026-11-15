/* =====================================================================
   EL MAÑANA NUNCA MUERE · LO QUE COMPARTEN LAS ESCENAS (integración)
   MNV: las posiciones acordadas (PRODUCCION.md). vestibuloMN(t, o): el vestíbulo de la Torre con el reloj de fichar y la cola.
   oficinaMN(t, o): la planta 30 con un becario en cada mesa, sellando (o escribiendo y plegando aviones). colaMN: una fila de becarios.
   Lo que escriben otros módulos (relojFicharMN, bocinaMN, tuboMN, avionMN, ELENCO.b48…) se llama con guarda.
   ===================================================================== */
/* provisional por si 10_alba.js todavía no existe (allí se definen los buenos) */
if (!MOODS.megafonia) MOODS.megafonia = { cps: 14, every: 2, pitch: .7, wave: 'square', vol: .03, dur: .05 };
if (!ALTO.b48) Object.assign(ALTO, { b48: 56 });
/* la megafonía no tiene cara: su caja de diálogo sale sin retrato */
for (const d of DLG) if (d.who === 'megafonia') d.face = false;
/* los decorados de Ciudad Rejilla que usa esta película se pintan aquí, una vez (las películas de las que vienen los pintaban en su montaje) */
LOAD_MO.push(['Cuadriculando Ciudad Rejilla…', () => { if (typeof RJX === 'undefined' || !RJX.fs) rejillaFSPaint(); if (!SSX.ofWall) oficinaPaint(); if (!DRX.veFloor) vestibuloPaintDR(); if (!DRX.tjFloor) tejadoPaint(); ssBusPaint(); }]);
const MNV = {
  /* el vestíbulo (VE de desde-rejilla: x ±700, z −200…900; el arco del escáner en (0, 520); el mostrador a la izquierda; los ascensores en la pared del fondo, x 260…440) */
  RELOJ: { x: -150, z: 860 },                                   // el reloj de fichar, contra la pared del fondo, a la izquierda de los ascensores
  BOCINA: { x: 170, y: 300, z: 898 },                              // la megafonía, alta en la pared del fondo (a la derecha del rótulo SINERGIA S.A.)
  COLA: [[-112, 868], [-150, 800], [-640, 800], [-640, 400], [264, 400], [264, -190]],   // la fila: del reloj a la izquierda por el fondo, hacia cámara y de vuelta a la puerta (la misma de «El reloj de fichar», REL_MN.COLA: no cruza el mostrador ni tapa el enchufe)
  BANCO: { x: 480, z: 620 },                                    // el banco al que se sube Lina
  ENCHUFE: { x: -60, z: 890 },                                  // el enchufe del reloj (la patada de Ramiro)
  /* la oficina (OF de sin-sustos: x ±900, z −200…1000; filas de mesas en z 400, 620 y 840; columnas en x −600, −300, 0, 300, 600) */
  FERMIN: { x: 0, z: 400 },                                     // la antigua mesa de Fermín (OF.FERMIN), en primera fila
  MESA48: { x: -300, z: 400 },                                  // la mesa de la 48, a su izquierda
  VECINO: { x: -600, z: 400 },                                  // el becario de la mesa de al lado («¿Qué has escrito?»)
  TUBO: { x: 150, z: 430 },                                     // la boca del tubo neumático, entre la mesa de Fermín y la siguiente
  CAFE: { x: -830, z: 900 },                                    // la máquina de café (OF.CAFE): Lina y la 48 en (−700, 830) y (−600, 850)
  VENTANA: { x: -560, y0: 110, y1: 250, z: 1000, w: 220 },      // la ventana que no se abre (pared del fondo, junto al café)
  SILLA: { x0: 980, x1: 110, z: 330 },                          // la silla de Dirección: entra rodando desde la derecha hasta Lina
};
/* una fila de becarios a lo largo de un camino (lista de [x, z]): n becarios separados `paso` cm, que avanzan `avance` cm (a saltitos);
   o.quietos (no se mueven nada), o.desde (se salta a los primeros k), o.f(i) opciones de cara extra, o.id(i) qué sprite */
function colaMN(put_, t, pts, n, o = {}) { const paso = o.paso ?? 78, L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = L[L.length - 1], av = (o.avance ?? 0) % paso;
  for (let i = o.desde ?? 0; i < n; i++) { let d = i * paso + paso - av; if (d > total) break; let k = 1; while (k < L.length - 1 && L[k] < d) k++; const u = (d - L[k - 1]) / (L[k] - L[k - 1] || 1), x = lerp(pts[k - 1][0], pts[k][0], u), z = lerp(pts[k - 1][1], pts[k][1], u);
    const dx = pts[k - 1][0] - pts[k][0], hop = o.quietos ? 0 : Math.max(0, Math.sin((av / paso) * PI)) * 5, id = o.id ? o.id(i) : (hsh(i, 7) < .16 ? 'becarioA' : 'becario');
    if (o.hueco && o.hueco(x, z)) continue;
    vecTP(put_, t + i * .37, id, { ...(o.quietos ? { blink: false } : {}), ...(o.f ? o.f(i) : {}) }, x, z, { y: hop, flip: Math.abs(dx) > 1 ? dx > 0 : (pts[k - 1][1] - pts[k][1]) < 0, noMark: true }); } }
/* el vestíbulo con el reloj y la cola. o.cola (n de becarios, 0 = sin cola), o.avance (cm), o.quietos, o.reloj (opciones para relojFicharMN:
   encendido 0…1, tarjeta 0…1…), o.bocina (0…1 suena), o.colaF(i), o.hueco(x, z) (no dibujar a quien caiga ahí), o.items(put_, t), o.fx(t) */
function vestibuloMN(t, o = {}) { const R = MNV.RELOJ;
  drawVestibuloDR(t, { ...(o.set || {}), fx: o.fx, items: (put_, tt) => {
    put_(R.z - 30, () => { if (typeof relojFicharMN === 'function') relojFicharMN(t, R.x, R.z, o.reloj || {}); else box3({ x0: R.x - 30, x1: R.x + 30, y0: -150, y1: 0, z0: R.z - 20, z1: R.z + 20 }, { front: [70, 74, 84], top: [110, 114, 124], left: [54, 58, 68], right: [54, 58, 68] }); });
    if (typeof bocinaMN === 'function') put_(MNV.BOCINA.z - 2, () => bocinaMN(t, MNV.BOCINA.x, MNV.BOCINA.y, MNV.BOCINA.z, { suena: o.bocina ?? 0, off: o.bocinaOff }));
    if (o.cola) colaMN(put_, t, MNV.COLA, o.cola, { avance: o.avance ?? 0, quietos: o.quietos, f: o.colaF, hueco: o.hueco, id: o.colaId });
    if (o.items) o.items(put_, tt); } }); }
/* la planta 30 con su gente: un becario sentado en cada mesa (menos las de o.libres: lista de [x, z]), sellando al compás
   (o.sellan 0…1) o, según avanza o.aviones (0…1: se extiende desde la esquina de la ventana), escribiendo y plegando;
   o.giran (0…1: todos miran hacia o.mira = [x, z]), o.hour, o.night, o.items(put_, t), o.fx(t), o.mesa(x, z, i) → cosas extra encima de una mesa */
function oficinaMN(t, o = {}) { const libres = o.libres || [], esLibre = (x, z) => libres.some(([a, b]) => a === x && b === z), sellan = o.sellan ?? 1, av = clamp(o.aviones ?? 0), mira = o.mira || [0, 300];
  drawOficina(t, { hour: o.hour ?? 9.5, night: o.night ?? 0, screens: o.screens ?? 1, emp: o.emp ?? 0, fx: o.fx, items: (put_, tt) => {
    let i = 0; for (const z of OF.ROWS) for (const x of OF.COLS) { i++; if (esLibre(x, z)) continue;
      const dist = Math.hypot(x - MNV.VENTANA.x, z - MNV.VENTANA.z) / 1500, plegando = av > 0 && av * 1.25 > dist, ph = (t * 1.6 + hsh(i, 3)) % 1, golpe = !plegando && sellan > .1 && ph < .16;
      const f = { blink: blinkAt(t, i), happy: plegando, ...(o.giran > .5 ? { wide: true } : {}) }, flip = o.giran > .5 ? mira[0] < x : false;
      actor(put_, 'becario', f, x, 32 - (golpe ? 3 : 0), z + 40, { flip, noMark: true });
      put_(z - 36, () => {   /* por delante del tablero (la mesa se registra en z − 35): con cámara alta, lo de encima se ve */ if (plegando && typeof avionMN === 'function') avionMN(x + 20, 62, z - 6, .8, { rot: Math.sin(t * 2 + i) * .2, col: i % 5 }); else if (typeof ssSello === 'function') { ssPapeles(x - 20, 56, z - 2, 4 + (i % 4)); ssSello(x + 30, 56, z - 2, golpe ? ph / .16 : 1); } if (o.mesa) o.mesa(x, z, i); }); }
    if (typeof tuboMN === 'function') put_(MNV.TUBO.z, () => tuboMN(t, MNV.TUBO.x, MNV.TUBO.z, o.tubo || {}));
    if (o.items) o.items(put_, tt); } }); }

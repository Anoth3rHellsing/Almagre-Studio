/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · LO QUE COMPARTEN LAS ESCENAS (integración)
   MTV: los sitios acordados (PRODUCCION.md). Lo que escriben otros módulos (blasMT, cienMT, treintaMT, vasoMT…) se llama con guarda.
   ===================================================================== */
/* la megafonía de Rejilla no tiene cara: su caja de diálogo sale sin retrato */
for (const d of DLG) if (d.who === 'megafonia') d.face = false;
const MTV = {
  /* LA PLANTA 100 (CLB: la sala x ±700, z 150…1400; LA MESA de Dirección en (380, 760), radio 110, tablero a 75: MÁS ALTA QUE BLAS (56) Y QUE
     LA COPIA (57); el ventanal en la pared derecha, x 699, z 608…1000). En el prólogo el vaso está en la mesa (como lo dejó el episodio anterior)
     y Blas, subido a una caja de archivo. Desde las dos de la mañana todo pasa EN LA MOQUETA, delante de la mesa: el vaso, la fuente y los dos */
  CIEN: { mesa: [380, 760], vasoMesa: [442, 708], orden: [360, 716],
    copia: [520, 640], blas: [300, 640], caja: [300, 650], altoCaja: 34,   // prólogo: la Copia junto al canto de la mesa; Blas, encima de su caja
    suelo: { vaso: [410, 560], fuente: [330, 548], copia: [520, 575], blas: [270, 575] },   // desde las dos: en la moqueta
    duerme: [300, 640] },                                 // epílogo: Blas, sentado contra la pata de la mesa
  /* LA PLANTA 30 (OF: x ±900, z −200…1000; la ventana plastificada en la pared del fondo, x −860…−660, y 110…250; el agujerito de boli en
     (−711, 128); la cafetera en (−830, 900)). Blas se sube a dos cajas de folios (62 cm) para llegar */
  TREINTA: { ventana: { x0: -860, x1: -660, y0: 110, y1: 250, z: 1000 }, agujero: [-711, 128], esquina: [-660, 110],   // la esquina que se levanta: abajo a la derecha
    cajas: [-700, 960], altoCajas: 62, cafetera: [-830, 900], cae: [-652, 966],   // donde cae el chorro (al suelo)
    copia: [-560, 930], copiaBajo: [-654, 968], vaso: [-601.5, 963], ascensor: [-200, 700] },   // (probado por A con copiaMT: debajo del chorro mira a la derecha (flip: false); el hilo le entra por la esquina alta, en (x + 2, 75), y sale por la otra, en (x + 51.5, 52), sobre el vaso)   // la Copia: mirando; y debajo del chorro, inclinada hacia el vaso
  /* LA PARADA DE REJILLA (drawRJ: la acera hasta z 760; la marquesina en (1400, 580), un dibujo plano en z 620; el siete para con el centro en
     (1216, 820) y la puerta en x 1680: REJ_MT.BUS; el escalón, a 44 de alto) */
  PARADA: { bus: [1216, 820], marquesina: [1400, 580], blas: [1470, 600], puerta: [1680, 744] },
  /* ALMAGRE, LA PLAZA (PZ: la fuente en (0, 1000); la gente, entre z 400 y 900). EL PUESTO DE FLORES de Carmen, en su esquina; la parada del
     siete y su banco, los de «Un pato nunca es suficiente» (CVV.PARADA) */
  PLAZA: { puesto: [-770, 716], carmen: [-600, 690], alba: [-470, 700], rosa: [-330, 690], ramiro: [-190, 700], banco: [1300, 566] },   // (probado por H: son los de PLAZA_MT, que trae además las cámaras: PLAZA_MT.cam)
};
const CP_MT = { spy: true, shades: true };
/* ALBA (con su lazo y sin corbata) */
function albaMT(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...(f || {}) }, x, z, o); }
/* el gris de Rejilla: se apaga el color de todo lo pintado hasta aquí (lo que deba quedar en color se repinta después) */
function grisMT(a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = clamp(a); ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

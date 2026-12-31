/* =====================================================================
   DR. NO CONSTA · LO QUE COMPARTEN LAS ESCENAS (integración)
   DNV: los sitios acordados (PRODUCCION.md). Lo que escriben otros módulos (reservaDN, grisDN, la plaza, el tejado…) se llama con guarda.
   ===================================================================== */
/* la megafonía de Rejilla y las copias grises no tienen cara: su caja de diálogo sale sin retrato */
for (const d of DLG) if (d.who === 'megafonia' || d.who === 'gris') d.face = false;
const DNV = {
  /* LA PLANTA 100 (cienMT, la de «Sin tiempo para marchitarse»: la mesa de Dirección en (380, 760), tablero a 75; el ventanal a la derecha).
     La Copia, junto al canto de la mesa; Blas, a su izquierda; el ascensor, al fondo a la izquierda (por donde sale la Reserva); el vaso del
     clavel y el agave, en la mesa (el agave lo trajo Alba en el episodio anterior) */
  CIEN: { mesa: [380, 760], vaso: [442, 708], agave: [470, 712], orden: [360, 716], copia: [520, 640], reserva: [200, 640], reserva0: [-200, 700],
    blas: [300, 640], ascensor: [-200, 700], bandeja: [320, 716] },
  /* ALMAGRE, LA PLAZA MAYOR (PZ: la fuente en (0, 1000), radio 230; el puesto de flores de Carmen en PLAZA_MT.puesto (−770, 716)). Las copias
     grises se levantan de folios que caen; la caja de ARCHIVO (cajaArchivo, de «Desde Rejilla con amor») se la llevan dos becarios grises */
  PLAZA: { puesto: [-770, 716], carmen: [-600, 690], carmenGris: [-480, 640], rosa: [-330, 690], ramiro: [-190, 700], caja: [-620, 700],
    fuente: [0, 1000], llave: [-360, 950], rueda: [-300, 74, 976], grises: [[-420, 820], [120, 700], [260, 860], [420, 690], [-1000, 780], [760, 940]] },   /* (corregidos por B desde cámara) */
  /* EL BAR TEQUILA por dentro (barMQ, de «Panorama para mordisquear»: la barra de x −260 a 260 en z 705, a 100; Tequila detrás, en la tarima;
     taburetes en (−170 | −20 | 130, 640), asiento a 62). Ramiro en el de en medio; el alcalde en el de la izquierda; la Copia entra por la
     puerta (a la derecha) y se queda de pie junto al de la derecha; Rosa y la Tetera, detrás de ella */
  BAR: { ramiro: [-20, 640], alcalde: [-170, 640], copia: [200, 600], puerta: [420, 560], rosa: [290, 530], tetera: [385, 520], juguete: [60, 100, 700], espejo: [110, 100, 700] },
  /* EL TEJADO DE LA TORRE DE REJILLA (drawTejado, de «Desde Rejilla con amor»: TJ.ESC, el Gran Escáner, en (200, 900); TJ.CON, la consola, en
     (−380, 640)). La Reserva en la consola; Ramiro y la Copia llegan por la puerta de la escalera (a la izquierda, delante) */
  TEJADO: { reserva: [-268, 628], copia: [-120, 600], ramiro: [-540, 590], puerta: [-910, 620] },   /* (corregidos por B: la caseta de la escalera está en x −1000…−820) */
};

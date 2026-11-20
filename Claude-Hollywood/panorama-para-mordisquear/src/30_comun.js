/* =====================================================================
   PANORAMA PARA MORDISQUEAR · LO QUE COMPARTEN LAS ESCENAS (integración)
   MQV: los sitios acordados (PRODUCCION.md). Lo que escriben otros módulos (tequilaMQ, plazaMQ, barMQ, maceta…) se llama con guarda.
   ===================================================================== */
/* la megafonía de Rejilla no tiene cara: su caja de diálogo sale sin retrato */
for (const d of DLG) if (d.who === 'megafonia') d.face = false;
const MQV = {
  /* ALMAGRE, LA PLAZA MAYOR (PZ: la fuente en (0, 1000); la gente, entre z 400 y 900). LA PARADA DEL SIETE: el poste en (1180, 520); su banco,
     el de la película anterior (MTV.PLAZA.banco: (1300, 566), asiento a 34). EL LOCAL VACÍO que será el BAR TEQUILA: un bajo de la plaza junto a la
     parada, con escaparate y puerta (lo dibuja B en la fachada de la derecha; probar desde cámara y corregir aquí) */
  PARADA: { poste: [1180, 520], banco: [1300, 566], ramiro: [1270, 566], tequila: [1340, 566], maceta: [1305, 566], bus: [1500, 700] },
  /* (corregido tras la primera tanda: la casa del bar está en (1590, 840), detrás de donde para el siete; ver BAR_MQ.casa) */
  BAR: { puerta: [1673, 826], fachada: { x0: 1420, x1: 1760, z: 840 }, escalera: [1550, 818] },
  /* EL BAR POR DENTRO (decorado nuevo de B): la barra a lo ancho, de x −300 a 300, en z 700, a 100 de alto; Tequila, detrás (z 760), subido a una
     tarima para asomar; Ramiro, en un taburete delante (z 640); la pared de los recortes, a la izquierda; la ventana con lamas, al fondo */
  /* (corregido tras la primera tanda: lo exacto, en BAR_MQ.dentro; los recortes, en la pared del fondo) */
  DENTRO: { barra: { x0: -260, x1: 260, z: 705, alto: 100 }, tequila: [40, 790], tarima: 72, ramiro: [-20, 640], asiento: 62, taburetes: [[-170, 640], [-20, 640], [130, 640]], recortes: { x0: -585, x1: -235, h0: 118, h1: 262, z: 959 } },
  /* REJILLA: la parada (paradaMT) y la planta 100 (cienMT) de la película anterior; sus sitios, en MTV */
};
/* ALBA (con su lazo y sin corbata), BLAS (con su nombre) y DON PRÓSPERO (con la banda de alcalde) */
function albaMQ(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...(f || {}) }, x, z, o); }
function alcaldeMQ(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'prospero', { sash: true, ...(f || {}) }, x, z, o); }

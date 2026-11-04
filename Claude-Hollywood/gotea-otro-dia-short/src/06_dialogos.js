/* =====================================================================
   SHORT DE MOLDE · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)
   Cada escena Q* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).
   ===================================================================== */
const SG1 = {"A": 0.0, "gancho": 0.2, "END": 4.0};
const SG2 = {"A": 4.0, "pipa": 4.3, "pipaE": 6.72, "letras": 7.12, "letrasE": 8.7, "huella": 9.1, "huellaE": 11.73, "END": 12.53};
const SG3 = {"A": 12.53, "lupa": 12.83, "rota": 15.43, "rotaE": 16.75, "aqui": 17.15, "aquiE": 18.37, "END": 19.37};
const SG4 = {"A": 19.37, "si": 19.67, "siE": 21.79, "no": 22.19, "noE": 24.15, "todas": 24.55, "todasE": 25.82, "END": 26.82};
const SG5 = {"A": 26.82, "cartel": 27.12, "END": 32.12};
const DLG = [{"t": 4.3, "who": "pipa", "mood": "prisa", "txt": "Señor Plomo, hay dos Ecos. ¿Cuál es el de verdad?", "face": {"wide": true}, "hold": 0.35},
  {"t": 7.12, "who": "cicero", "mood": "lento", "txt": "Mira las letras.", "face": {}, "hold": 0.35},
  {"t": 9.1, "who": "cicero", "mood": "lento", "txt": "Cada imprenta deja su huella.", "face": {"happy": true}, "hold": 0.4},
  {"t": 15.43, "who": "pipa", "mood": "prisa", "txt": "¡Esta g tiene el rabito roto!", "face": {"wide": true}, "hold": 0.35},
  {"t": 17.15, "who": "cicero", "mood": "normal", "txt": "Esa no es de aquí.", "face": {}, "hold": 0.4},
  {"t": 19.67, "who": "cicero", "mood": "lento", "txt": "Si la g está mellada...", "face": {}, "hold": 0.35},
  {"t": 22.19, "who": "cicero", "mood": "lento", "txt": "...no es nuestro Eco.", "face": {"happy": true}, "hold": 0.35},
  {"t": 24.55, "who": "pipa", "mood": "prisa", "txt": "¡Pues a mirar todas las g!", "face": {"happy": true}, "hold": 0.4}];
const LABELS = [];

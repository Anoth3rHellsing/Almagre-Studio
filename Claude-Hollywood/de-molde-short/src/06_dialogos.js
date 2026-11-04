/* =====================================================================
   SHORT DE MOLDE · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)
   Cada escena Q* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).
   ===================================================================== */
const SH1 = {"A": 0.0, "gancho": 0.2, "END": 3.8};
const SH2 = {"A": 3.8, "cuarenta": 4.1, "cuarentaE": 5.95, "quien": 6.35, "quienE": 7.75, "yo": 8.15, "yoE": 9.31, "END": 10.01};
const SH3 = {"A": 10.01, "hecho": 10.31, "hechoE": 12.5, "imprime": 12.9, "sale": 14.3, "nimref": 15.9, "nimrefE": 17.4, "END": 18.3};
const SH4 = {"A": 18.3, "reves": 18.6, "revesE": 21.03, "compone": 21.43, "imprime": 24.03, "derecho": 25.43, "derechoE": 28.01, "soyyo": 28.41, "soyyoE": 29.85, "END": 30.65};
const SH5 = {"A": 30.65, "pipa": 30.95, "pipaE": 32.8, "compone": 33.2, "imprime": 36.8, "cartel": 38.2, "END": 42.8};
const DLG = [{"t": 4.1, "who": "cicero", "mood": "normal", "txt": "Cuarenta años componiendo letras.", "face": {"happy": true}, "hold": 0.35},
  {"t": 6.35, "who": "cicero", "mood": "normal", "txt": "¿Quién quiere aprender?", "face": {"happy": true}, "hold": 0.35},
  {"t": 8.15, "who": "fermin", "mood": "prisa", "txt": "¡Yo! ¡Yo primero!", "face": {"happy": true}, "hold": 0.3},
  {"t": 10.31, "who": "fermin", "mood": "prisa", "txt": "F, E, R, M, I, N. ¡Hecho!", "face": {"happy": true}, "hold": 0.35},
  {"t": 15.9, "who": "fermin", "mood": "normal", "txt": "...¿Quién es Nimref?", "face": {"wide": true}, "hold": 0.6},
  {"t": 18.6, "who": "cicero", "mood": "lento", "txt": "Todo se compone al revés...", "face": {"happy": true}, "hold": 0.35},
  {"t": 25.43, "who": "cicero", "mood": "lento", "txt": "...para que salga al derecho.", "face": {"happy": true}, "hold": 0.35},
  {"t": 28.41, "who": "fermin", "mood": "prisa", "txt": "¡Soy yo! ¡Pone Fermín!", "face": {"happy": true}, "hold": 0.4},
  {"t": 30.95, "who": "pipa", "mood": "prisa", "txt": "¡Ahora yo! Una que no sea mi nombre.", "face": {"happy": true}, "hold": 0.35}];
const LABELS = [];

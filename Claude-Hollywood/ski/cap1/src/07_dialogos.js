/* =====================================================================
   SKI · CAPÍTULO 1 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)
   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo).
   ===================================================================== */
const SKTRI = {"A": 0.0, "negro": 1.0, "rotulo": 3.6, "trinchera": 3.6, "recap": 8.2, "recapE": 12.29, "correcto": 12.69, "correctoE": 13.39, "durar": 13.79, "durarE": 16.16, "bengala": 16.56, "silencio": 17.76, "discrecion": 19.36, "discrecionE": 21.66, "ogro": 22.06, "casco": 23.66, "cascoE": 27.54, "higiene": 27.94, "higieneE": 28.99, "tuya": 29.39, "tuyaE": 31.2, "si": 31.6, "siE": 32.53, "END": 34.33};
const SKPAG = {"A": 34.33, "brann": 34.73, "buenas": 36.33, "buenasE": 40.06, "hurra": 40.46, "hurraE": 41.16, "loma": 41.56, "lomaE": 46.71, "senala": 47.11, "ahi": 47.71, "ahiE": 48.42, "explota": 48.82, "malas": 51.02, "malasE": 53.33, "planb": 53.73, "planbE": 55.74, "corriendo": 56.14, "corriendoE": 59.18, "carga": 59.58, "END": 60.58};
const SKNAD = {"A": 60.58, "corre": 60.78, "clava": 64.18, "tecnica": 66.38, "tecnicaE": 67.39, "tropieza": 67.59, "caida": 69.59, "caidaE": 70.82, "duelo": 71.22, "pierde": 75.02, "cansando": 78.22, "cansandoE": 79.16, "casco": 79.56, "resbala": 82.16, "ja": 84.56, "jaE": 85.81, "artilleria": 86.21, "obus": 88.61, "blanco": 90.21, "suelo": 92.21, "END": 95.21};
const SKCON = {"A": 95.21, "carro": 95.51, "mira": 97.71, "cuaderno": 100.11, "presupuesto": 101.51, "presupuestoE": 107.14, "contabilidad": 107.54, "contabilidadE": 110.8, "conste": 111.2, "consteE": 118.98, "queconste": 119.38, "queconsteE": 120.43, "apunta": 120.83, "se_van": 123.23, "pim_mira": 125.63, "END": 128.43};
const SKARR = {"A": 128.43, "arrastra": 128.73, "contratiempo": 132.73, "contratiempoE": 145.03, "bengala2": 145.43, "piernas": 148.43, "piernasE": 160.78, "grieta": 161.18, "cae": 163.58, "oscuro": 165.78, "END": 168.18};
const SKRUI = {"A": 168.18, "cueva": 168.48, "huecos": 173.48, "pedestal": 177.48, "runas": 180.88, "skuggi": 183.28, "skuggiE": 184.88, "hola": 185.38, "holaE": 194.04, "muriendo": 194.44, "muriendoE": 196.84, "cita": 197.34, "citaE": 204.12, "arreglar": 204.52, "arreglarE": 206.82, "cobras": 207.32, "cobrasE": 210.24, "seanota1": 210.64, "seanota1E": 212.34, "precio": 212.84, "precioE": 216.05, "unico": 216.45, "unicoE": 219.35, "mira": 219.85, "total": 222.65, "totalE": 228.45, "quita": 228.85, "pone": 230.85, "END": 233.45};
const SKETE = {"A": 233.45, "eter": 233.65, "levanta": 240.05, "manos": 242.45, "ja2": 244.65, "ja2E": 245.62, "salto": 246.02, "lavando": 246.82, "lavandoE": 247.98, "no1": 248.38, "no1E": 249.38, "nombre": 249.88, "nombreE": 252.28, "grimr": 252.68, "grimrE": 253.88, "skuggi2": 254.38, "skuggi2E": 256.72, "sombra": 257.12, "sombraE": 260.32, "taberna": 260.82, "tabernaE": 263.54, "aleja": 263.94, "alquiler": 264.74, "alquilerE": 267.03, "inventario1": 267.43, "inventario1E": 274.07, "que": 274.57, "queE": 275.1, "nada": 275.5, "nadaE": 276.8, "END": 278.1};
const SKPIM = {"A": 278.1, "sale": 278.4, "ve": 282.0, "escarcheros": 284.6, "noproblema": 286.6, "noproblemaE": 290.6, "quieto": 291.0, "odio": 293.0, "odioE": 294.21, "respira": 294.61, "pelea": 295.61, "deuno": 298.01, "deunoE": 299.93, "brazo": 300.33, "dolido": 303.33, "dolidoE": 305.48, "gana": 305.88, "saca": 309.48, "porque": 311.48, "porqueE": 312.34, "alguien": 312.74, "alguienE": 314.74, "busca": 315.14, "corre": 315.94, "correE": 318.93, "pim_corre": 319.33, "inventario2": 320.73, "inventario2E": 324.63, "END": 325.73};
const SKENG = {"A": 325.73, "loma": 326.03, "anos": 331.03, "anosE": 333.74, "rotulo_falso": 334.14, "no2": 337.34, "no2E": 338.14, "runas": 338.64, "circulo": 339.24, "disco": 340.04, "comoqueno": 340.44, "comoquenoE": 341.31, "cae": 341.71, "END": 343.11};
const SKSAL = {"A": 343.11, "tunel": 343.11, "aterriza": 347.11, "almacen": 348.71, "brusca": 352.71, "hola2": 354.91, "hola2E": 355.88, "cabra": 356.28, "donde": 357.68, "dondeE": 359.17, "sala": 359.57, "salaE": 362.27, "frasco": 362.77, "brilla": 366.37, "setas": 367.97, "nonono": 369.57, "nononoE": 371.36, "cae2": 371.76, "END": 372.56};
const SKFIN = {"A": 372.56, "piedra": 372.96, "eter2": 373.56, "eter2E": 376.46, "seanota2": 376.96, "seanota2E": 379.06, "creditos": 379.56, "END": 388.56};
const DLG = [{"t": 8.2, "who": "ski", "mood": "normal", "txt": "Recapitulemos. Nos pagan por tiempo, no por resultados. ¿Correcto?", "face": {"casco": true}, "hold": 0.35},
  {"t": 12.69, "who": "pim", "mood": "pim", "txt": "Correcto.", "face": {}, "hold": 0.35},
  {"t": 13.79, "who": "ski", "mood": "normal", "txt": "Entonces la estrategia es clara: durar.", "face": {"casco": true}, "hold": 0.6},
  {"t": 19.36, "who": "ski", "mood": "bajito", "txt": "...Durar con discreción.", "face": {"casco": true}, "hold": 0.8},
  {"t": 23.66, "who": "ogro", "mood": "lento", "txt": "SKI. ¿Tú por qué nunca te quitas el casco?", "face": {}, "hold": 0.35},
  {"t": 27.94, "who": "ski", "mood": "normal", "txt": "Por higiene.", "face": {"casco": true}, "hold": 0.5},
  {"t": 29.39, "who": "ogro", "mood": "lento", "txt": "...¿Tuya o nuestra?", "face": {}, "hold": 0.35},
  {"t": 31.6, "who": "ski", "mood": "normal", "txt": "Sí.", "face": {"casco": true}, "hold": 0.8},
  {"t": 36.33, "who": "brann", "mood": "brann", "txt": "Buenas noticias, Compañía. Mañana es día de paga.", "face": {}, "hold": 0.4},
  {"t": 40.46, "who": "trasgos", "mood": "coro", "txt": "¡Hurra!", "face": {}, "hold": 0.35},
  {"t": 41.56, "who": "brann", "mood": "brann", "txt": "La paga está en el carro. El carro está detrás de la loma. La loma está...", "face": {}, "hold": 0.2},
  {"t": 47.71, "who": "brann", "mood": "brann", "txt": "...ahí.", "face": {}, "hold": 0.3},
  {"t": 51.02, "who": "brann", "mood": "brann", "txt": "Malas noticias, Compañía.", "face": {}, "hold": 0.7},
  {"t": 53.73, "who": "ski", "mood": "normal", "txt": "Pregunta técnica. ¿Hay plan B?", "face": {"casco": true}, "hold": 0.35},
  {"t": 56.14, "who": "brann", "mood": "brann", "txt": "El plan B es el plan A, pero corriendo.", "face": {}, "hold": 0.6},
  {"t": 66.38, "who": "ski", "mood": "grito", "txt": "¡Esto es una técnica!", "face": {"casco": true}, "hold": 0.2},
  {"t": 69.59, "who": "ski", "mood": "grito", "txt": "¡Se llama caída controlada!", "face": {"casco": true}, "hold": 0.2},
  {"t": 78.22, "who": "ski", "mood": "grito", "txt": "¡Le estoy cansando!", "face": {"casco": true}, "hold": 0.2},
  {"t": 84.56, "who": "ski", "mood": "grito", "txt": "...¡Ja! ¡Técnica!", "face": {"casco": true}, "hold": 0.3},
  {"t": 101.51, "who": "ski", "mood": "agotado", "txt": "...¿Me estás haciendo un presupuesto?", "face": {"casco": true}, "hold": 0.35},
  {"t": 107.54, "who": "brann", "mood": "brann", "txt": "Nada personal, SKI. Es contabilidad.", "face": {}, "hold": 0.7},
  {"t": 111.2, "who": "ski", "mood": "agotado", "txt": "Para que conste: me debes tres pagas y una disculpa.", "face": {"casco": true}, "hold": 0.35},
  {"t": 119.38, "who": "brann", "mood": "brann", "txt": "Que conste.", "face": {}, "hold": 0.4},
  {"t": 132.73, "who": "ski", "mood": "agotado", "txt": "Bien. Bien. Esto es un contratiempo. Los grandes héroes tienen contratiempos.", "face": {"casco": true}, "hold": 0.4},
  {"t": 148.43, "who": "ski", "mood": "agotado", "txt": "...Los grandes héroes también tienen piernas que funcionan, pero no generalicemos.", "face": {"casco": true}, "hold": 0.5},
  {"t": 183.28, "who": "grimr", "mood": "grimr", "txt": "Skuggi.", "face": {}, "hold": 0.9},
  {"t": 185.38, "who": "ski", "mood": "agotado", "txt": "...Sí, hola. Perdone, ¿con quién hablo? ¿Y de dónde?", "face": {"casco": true}, "hold": 0.35},
  {"t": 194.44, "who": "grimr", "mood": "grimr", "txt": "Te estás muriendo.", "face": {}, "hold": 0.6},
  {"t": 197.34, "who": "ski", "mood": "agotado", "txt": "Eso es un poco directo para una primera cita.", "face": {"casco": true}, "hold": 0.35},
  {"t": 204.52, "who": "grimr", "mood": "grimr", "txt": "Puedo arreglarlo.", "face": {}, "hold": 0.6},
  {"t": 207.32, "who": "ski", "mood": "agotado", "txt": "...¿Cuánto cobras?", "face": {"casco": true}, "hold": 0.35},
  {"t": 210.64, "who": "grimr", "mood": "grimr", "txt": "Se anota.", "face": {}, "hold": 0.8},
  {"t": 212.84, "who": "ski", "mood": "agotado", "txt": "Eso no es un precio.", "face": {"casco": true}, "hold": 0.35},
  {"t": 216.45, "who": "grimr", "mood": "grimr", "txt": "Es el único que hay.", "face": {}, "hold": 0.9},
  {"t": 222.65, "who": "ski", "mood": "agotado", "txt": "Bueno. Total, peor no voy a estar.", "face": {"casco": true}, "hold": 0.5},
  {"t": 244.65, "who": "ski", "mood": "bajito", "txt": "...Ja.", "face": {"expr": "risa"}, "hold": 0.6},
  {"t": 246.82, "who": "ski", "mood": "normal", "txt": "¿Esto sale lavando?", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 248.38, "who": "grimr", "mood": "grimr", "txt": "No.", "face": {}, "hold": 0.7},
  {"t": 249.88, "who": "ski", "mood": "normal", "txt": "¿Y tú tienes nombre, o te llamo «máscara»?", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 252.68, "who": "grimr", "mood": "grimr", "txt": "Grímr.", "face": {}, "hold": 0.6},
  {"t": 254.38, "who": "ski", "mood": "normal", "txt": "Encantado, Grímr. ¿Y lo de skuggi?", "face": {}, "hold": 0.35},
  {"t": 257.12, "who": "grimr", "mood": "grimr", "txt": "Sombra. Es lo que eres.", "face": {}, "hold": 0.6},
  {"t": 260.82, "who": "ski", "mood": "normal", "txt": "Mmm. SKI. Suena más a cartel de taberna.", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 264.74, "who": "ski", "mood": "normal", "txt": "SKI, espadachín de alquiler. Sí.", "face": {"expr": "risa"}, "hold": 0.4},
  {"t": 267.43, "who": "grimr", "mood": "grimr", "txt": "Costado derecho. Pierna izquierda, parcial. Se anota.", "face": {}, "hold": 0.6},
  {"t": 274.57, "who": "ski", "mood": "normal", "txt": "¿Qué?", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 275.5, "who": "grimr", "mood": "grimr", "txt": "Nada.", "face": {}, "hold": 0.8},
  {"t": 286.6, "who": "ski", "mood": "prisa", "txt": "No es mi problema. No me pagan. Me abandonaron. Tengo una cara nueva que estrenar...", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 293.0, "who": "ski", "mood": "bajito", "txt": "...Odio esto.", "face": {"expr": "triste"}, "hold": 0.4},
  {"t": 298.01, "who": "ski", "mood": "grito", "txt": "¡Vale! ¡Vale! ¡De uno en uno!", "face": {"expr": "alarma"}, "hold": 0.2},
  {"t": 303.33, "who": "ski", "mood": "bajito", "txt": "...Eso debería haber dolido.", "face": {"expr": "alarma"}, "hold": 0.4},
  {"t": 311.48, "who": "pim", "mood": "pim", "txt": "¿Por qué...?", "face": {}, "hold": 0.4},
  {"t": 312.74, "who": "ski", "mood": "pensar", "txt": "Porque alguien tiene que...", "face": {}, "hold": 0.2},
  {"t": 315.94, "who": "ski", "mood": "normal", "txt": "...no sé. Ya se me ocurrirá algo mejor. Corre.", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 320.73, "who": "grimr", "mood": "grimr", "txt": "Antebrazo izquierdo. Se anota.", "face": {}, "hold": 0.6},
  {"t": 331.03, "who": "ski", "mood": "normal", "txt": "Bueno. Parece que tengo trabajo para años.", "face": {}, "hold": 0.5},
  {"t": 337.34, "who": "grimr", "mood": "grimr", "txt": "No.", "face": {}, "hold": 0.5},
  {"t": 340.44, "who": "ski", "mood": "grito", "txt": "¡¿CÓMO QUE NO?!", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 354.91, "who": "ski", "mood": "normal", "txt": "...Hola.", "face": {}, "hold": 0.6},
  {"t": 357.68, "who": "ski", "mood": "normal", "txt": "¿Dónde estamos, Grímr?", "face": {"expr": "alarma"}, "hold": 0.35},
  {"t": 359.57, "who": "grimr", "mood": "grimr", "txt": "En la sala de espera.", "face": {}, "hold": 0.6},
  {"t": 369.57, "who": "ski", "mood": "prisa", "txt": "Oh, no. No, no, no, no...", "face": {"expr": "alarma"}, "hold": 0.1},
  {"t": 373.56, "who": "grimr", "mood": "grimr", "txt": "Éter: dos por ciento.", "face": {}, "hold": 0.8},
  {"t": 376.96, "who": "grimr", "mood": "grimr", "txt": "Se anota.", "face": {}, "hold": 1.2}];
const LABELS = [{"t0": 3.8, "t1": 8.0, "big": "HVÍTMARK", "small": "AÑO TRES DE LA GUERRA DE LAS CHIMENEAS", "col": "#e8eef8"}];

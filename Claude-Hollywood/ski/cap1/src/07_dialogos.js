/* =====================================================================
   SKI · CAPÍTULO 1 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)
   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo).
   ===================================================================== */
const SKTRI = {"A": 0.0, "negro": 1.0, "rotulo": 3.6, "trinchera": 3.6, "recap": 8.2, "recapE": 12.29, "correcto": 12.69, "correctoE": 13.39, "durar": 13.79, "durarE": 16.16, "bengala": 16.56, "silencio": 17.76, "discrecion": 19.36, "discrecionE": 21.66, "ogro": 22.06, "casco": 23.66, "cascoE": 27.54, "higiene": 27.94, "higieneE": 28.99, "tuya": 29.39, "tuyaE": 31.2, "si": 31.6, "siE": 32.53, "END": 34.33};
const SKPAG = {"A": 34.33, "brann": 34.73, "buenas": 36.33, "buenasE": 40.06, "hurra": 40.46, "hurraE": 41.16, "loma": 41.56, "lomaE": 46.71, "senala": 47.11, "ahi": 47.71, "ahiE": 48.42, "explota": 48.82, "malas": 51.02, "malasE": 53.33, "planb": 53.73, "planbE": 55.74, "corriendo": 56.14, "corriendoE": 59.18, "carga": 59.58, "END": 60.58};
const SKNAD = {"A": 60.58, "corre": 60.78, "clava": 64.18, "tecnica": 66.38, "tecnicaE": 67.39, "tropieza": 67.59, "caida": 69.59, "caidaE": 70.82, "duelo": 71.22, "pierde": 74.42, "cansando": 77.22, "cansandoE": 78.16, "casco": 78.56, "resbala": 81.16, "ja": 83.56, "jaE": 84.81, "artilleria": 85.21, "obus": 87.61, "blanco": 89.21, "suelo": 91.21, "END": 94.21};
const SKCON = {"A": 94.21, "carro": 94.51, "mira": 96.71, "cuaderno": 99.11, "presupuesto": 100.51, "presupuestoE": 106.14, "contabilidad": 106.54, "contabilidadE": 109.8, "conste": 110.2, "consteE": 117.98, "queconste": 118.38, "queconsteE": 119.43, "apunta": 119.83, "se_van": 121.23, "pim_mira": 123.63, "END": 126.43};
const SKARR = {"A": 126.43, "arrastra": 126.73, "contratiempo": 130.73, "contratiempoE": 143.03, "bengala2": 143.43, "piernas": 146.43, "piernasE": 158.78, "grieta": 159.18, "cae": 161.58, "oscuro": 163.78, "END": 166.18};
const SKRUI = {"A": 166.18, "cueva": 166.48, "huecos": 171.48, "pedestal": 175.48, "runas": 178.88, "skuggi": 181.28, "skuggiE": 182.88, "hola": 183.38, "holaE": 192.04, "muriendo": 192.44, "muriendoE": 194.84, "cita": 195.34, "citaE": 202.12, "arreglar": 202.52, "arreglarE": 204.82, "cobras": 205.32, "cobrasE": 208.24, "seanota1": 208.64, "seanota1E": 210.34, "precio": 210.84, "precioE": 214.05, "unico": 214.45, "unicoE": 217.35, "mira": 217.85, "total": 220.65, "totalE": 226.45, "quita": 226.85, "pone": 228.85, "END": 231.45};
const SKETE = {"A": 231.45, "eter": 231.65, "levanta": 238.05, "manos": 240.45, "ja2": 242.65, "ja2E": 243.62, "salto": 244.02, "lavando": 244.82, "lavandoE": 245.98, "no1": 246.38, "no1E": 247.38, "nombre": 247.88, "nombreE": 250.28, "grimr": 250.68, "grimrE": 251.88, "skuggi2": 252.38, "skuggi2E": 254.72, "sombra": 255.12, "sombraE": 258.32, "taberna": 258.82, "tabernaE": 261.54, "aleja": 261.94, "alquiler": 262.74, "alquilerE": 265.03, "inventario1": 265.43, "inventario1E": 272.07, "que": 272.57, "queE": 273.1, "nada": 273.5, "nadaE": 274.8, "END": 276.1};
const SKPIM = {"A": 276.1, "sale": 276.4, "ve": 280.0, "escarcheros": 282.6, "noproblema": 284.6, "noproblemaE": 288.6, "quieto": 289.0, "odio": 291.0, "odioE": 292.21, "pelea": 292.61, "deuno": 295.01, "deunoE": 296.93, "brazo": 297.33, "dolido": 300.33, "dolidoE": 302.48, "gana": 302.88, "saca": 306.48, "porque": 308.48, "porqueE": 309.34, "alguien": 309.74, "alguienE": 311.74, "busca": 312.14, "corre": 312.94, "correE": 315.93, "pim_corre": 316.33, "inventario2": 317.73, "inventario2E": 321.63, "END": 322.73};
const SKENG = {"A": 322.73, "loma": 323.03, "anos": 328.03, "anosE": 330.74, "rotulo_falso": 331.14, "no2": 334.34, "no2E": 335.14, "runas": 335.64, "circulo": 336.24, "disco": 337.04, "comoqueno": 337.44, "comoquenoE": 338.31, "cae": 338.71, "END": 340.11};
const SKSAL = {"A": 340.11, "tunel": 340.11, "aterriza": 344.11, "almacen": 345.71, "brusca": 349.71, "hola2": 351.91, "hola2E": 352.88, "cabra": 353.28, "donde": 354.68, "dondeE": 356.17, "sala": 356.57, "salaE": 359.27, "frasco": 359.77, "brilla": 363.37, "setas": 364.97, "nonono": 366.57, "nononoE": 368.36, "cae2": 368.76, "END": 369.56};
const SKFIN = {"A": 369.56, "piedra": 369.96, "eter2": 370.56, "eter2E": 373.46, "seanota2": 373.96, "seanota2E": 376.06, "creditos": 376.56, "END": 385.56};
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
  {"t": 77.22, "who": "ski", "mood": "grito", "txt": "¡Le estoy cansando!", "face": {"casco": true}, "hold": 0.2},
  {"t": 83.56, "who": "ski", "mood": "grito", "txt": "...¡Ja! ¡Técnica!", "face": {"casco": true}, "hold": 0.3},
  {"t": 100.51, "who": "ski", "mood": "agotado", "txt": "...¿Me estás haciendo un presupuesto?", "face": {"casco": true}, "hold": 0.35},
  {"t": 106.54, "who": "brann", "mood": "brann", "txt": "Nada personal, SKI. Es contabilidad.", "face": {}, "hold": 0.7},
  {"t": 110.2, "who": "ski", "mood": "agotado", "txt": "Para que conste: me debes tres pagas y una disculpa.", "face": {"casco": true}, "hold": 0.35},
  {"t": 118.38, "who": "brann", "mood": "brann", "txt": "Que conste.", "face": {}, "hold": 0.4},
  {"t": 130.73, "who": "ski", "mood": "agotado", "txt": "Bien. Bien. Esto es un contratiempo. Los grandes héroes tienen contratiempos.", "face": {"casco": true}, "hold": 0.4},
  {"t": 146.43, "who": "ski", "mood": "agotado", "txt": "...Los grandes héroes también tienen piernas que funcionan, pero no generalicemos.", "face": {"casco": true}, "hold": 0.5},
  {"t": 181.28, "who": "grimr", "mood": "grimr", "txt": "Skuggi.", "face": {}, "hold": 0.9},
  {"t": 183.38, "who": "ski", "mood": "agotado", "txt": "...Sí, hola. Perdone, ¿con quién hablo? ¿Y de dónde?", "face": {"casco": true}, "hold": 0.35},
  {"t": 192.44, "who": "grimr", "mood": "grimr", "txt": "Te estás muriendo.", "face": {}, "hold": 0.6},
  {"t": 195.34, "who": "ski", "mood": "agotado", "txt": "Eso es un poco directo para una primera cita.", "face": {"casco": true}, "hold": 0.35},
  {"t": 202.52, "who": "grimr", "mood": "grimr", "txt": "Puedo arreglarlo.", "face": {}, "hold": 0.6},
  {"t": 205.32, "who": "ski", "mood": "agotado", "txt": "...¿Cuánto cobras?", "face": {"casco": true}, "hold": 0.35},
  {"t": 208.64, "who": "grimr", "mood": "grimr", "txt": "Se anota.", "face": {}, "hold": 0.8},
  {"t": 210.84, "who": "ski", "mood": "agotado", "txt": "Eso no es un precio.", "face": {"casco": true}, "hold": 0.35},
  {"t": 214.45, "who": "grimr", "mood": "grimr", "txt": "Es el único que hay.", "face": {}, "hold": 0.9},
  {"t": 220.65, "who": "ski", "mood": "agotado", "txt": "Bueno. Total, peor no voy a estar.", "face": {"casco": true}, "hold": 0.5},
  {"t": 242.65, "who": "ski", "mood": "bajito", "txt": "...Ja.", "face": {"expr": "risa"}, "hold": 0.6},
  {"t": 244.82, "who": "ski", "mood": "normal", "txt": "¿Esto sale lavando?", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 246.38, "who": "grimr", "mood": "grimr", "txt": "No.", "face": {}, "hold": 0.7},
  {"t": 247.88, "who": "ski", "mood": "normal", "txt": "¿Y tú tienes nombre, o te llamo «máscara»?", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 250.68, "who": "grimr", "mood": "grimr", "txt": "Grímr.", "face": {}, "hold": 0.6},
  {"t": 252.38, "who": "ski", "mood": "normal", "txt": "Encantado, Grímr. ¿Y lo de skuggi?", "face": {}, "hold": 0.35},
  {"t": 255.12, "who": "grimr", "mood": "grimr", "txt": "Sombra. Es lo que eres.", "face": {}, "hold": 0.6},
  {"t": 258.82, "who": "ski", "mood": "normal", "txt": "Mmm. SKI. Suena más a cartel de taberna.", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 262.74, "who": "ski", "mood": "normal", "txt": "SKI, espadachín de alquiler. Sí.", "face": {"expr": "risa"}, "hold": 0.4},
  {"t": 265.43, "who": "grimr", "mood": "grimr", "txt": "Costado derecho. Pierna izquierda, parcial. Se anota.", "face": {}, "hold": 0.6},
  {"t": 272.57, "who": "ski", "mood": "normal", "txt": "¿Qué?", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 273.5, "who": "grimr", "mood": "grimr", "txt": "Nada.", "face": {}, "hold": 0.8},
  {"t": 284.6, "who": "ski", "mood": "prisa", "txt": "No es mi problema. No me pagan. Me abandonaron. Tengo una cara nueva que estrenar...", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 291.0, "who": "ski", "mood": "bajito", "txt": "...Odio esto.", "face": {"expr": "triste"}, "hold": 0.4},
  {"t": 295.01, "who": "ski", "mood": "grito", "txt": "¡Vale! ¡Vale! ¡De uno en uno!", "face": {"expr": "alarma"}, "hold": 0.2},
  {"t": 300.33, "who": "ski", "mood": "bajito", "txt": "...Eso debería haber dolido.", "face": {"expr": "alarma"}, "hold": 0.4},
  {"t": 308.48, "who": "pim", "mood": "pim", "txt": "¿Por qué...?", "face": {}, "hold": 0.4},
  {"t": 309.74, "who": "ski", "mood": "pensar", "txt": "Porque alguien tiene que...", "face": {}, "hold": 0.2},
  {"t": 312.94, "who": "ski", "mood": "normal", "txt": "...no sé. Ya se me ocurrirá algo mejor. Corre.", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 317.73, "who": "grimr", "mood": "grimr", "txt": "Antebrazo izquierdo. Se anota.", "face": {}, "hold": 0.6},
  {"t": 328.03, "who": "ski", "mood": "normal", "txt": "Bueno. Parece que tengo trabajo para años.", "face": {}, "hold": 0.5},
  {"t": 334.34, "who": "grimr", "mood": "grimr", "txt": "No.", "face": {}, "hold": 0.5},
  {"t": 337.44, "who": "ski", "mood": "grito", "txt": "¡¿CÓMO QUE NO?!", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 351.91, "who": "ski", "mood": "normal", "txt": "...Hola.", "face": {}, "hold": 0.6},
  {"t": 354.68, "who": "ski", "mood": "normal", "txt": "¿Dónde estamos, Grímr?", "face": {"expr": "alarma"}, "hold": 0.35},
  {"t": 356.57, "who": "grimr", "mood": "grimr", "txt": "En la sala de espera.", "face": {}, "hold": 0.6},
  {"t": 366.57, "who": "ski", "mood": "prisa", "txt": "Oh, no. No, no, no, no...", "face": {"expr": "alarma"}, "hold": 0.1},
  {"t": 370.56, "who": "grimr", "mood": "grimr", "txt": "Éter: dos por ciento.", "face": {}, "hold": 0.8},
  {"t": 373.96, "who": "grimr", "mood": "grimr", "txt": "Se anota.", "face": {}, "hold": 1.2}];
const LABELS = [{"t0": 3.8, "t1": 8.0, "big": "HVÍTMARK", "small": "AÑO TRES DE LA GUERRA DE LAS CHIMENEAS", "col": "#e8eef8"}];

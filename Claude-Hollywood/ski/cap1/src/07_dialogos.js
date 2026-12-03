/* =====================================================================
   SKI · CAPÍTULO 1 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)
   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo).
   ===================================================================== */
const SKTRI = {"A": 0.0, "negro": 1.0, "rotulo": 3.6, "trinchera": 3.6, "recap": 8.2, "recapE": 12.29, "correcto": 12.69, "correctoE": 13.39, "durar": 13.79, "durarE": 16.16, "bengala": 16.56, "silencio": 17.76, "discrecion": 19.36, "discrecionE": 21.66, "ogro": 22.06, "casco": 23.66, "cascoE": 27.54, "higiene": 27.94, "higieneE": 28.99, "tuya": 29.39, "tuyaE": 31.2, "si": 31.6, "siE": 32.53, "END": 34.33};
const SKPAG = {"A": 34.33, "brann": 34.73, "buenas": 36.33, "buenasE": 40.06, "hurra": 40.46, "hurraE": 41.16, "loma": 41.56, "lomaE": 46.71, "senala": 47.11, "ahi": 47.71, "ahiE": 48.42, "explota": 48.82, "malas": 51.02, "malasE": 53.33, "planb": 53.73, "planbE": 55.74, "corriendo": 56.14, "corriendoE": 59.18, "carga": 59.58, "END": 60.58};
const SKNAD = {"A": 60.58, "corre": 60.78, "clava": 64.18, "tecnica": 66.38, "tecnicaE": 67.39, "tropieza": 67.59, "caida": 69.59, "caidaE": 70.82, "duelo": 71.22, "pierde": 74.42, "cansando": 77.22, "cansandoE": 78.16, "casco": 78.56, "resbala": 81.16, "ja": 83.56, "jaE": 84.81, "artilleria": 85.21, "obus": 87.61, "blanco": 89.21, "suelo": 91.21, "END": 94.21};
const SKCON = {"A": 94.21, "carro": 94.51, "mira": 96.71, "cuaderno": 99.11, "presupuesto": 100.51, "presupuestoE": 106.14, "contabilidad": 106.54, "contabilidadE": 109.8, "conste": 110.2, "consteE": 117.98, "queconste": 118.38, "queconsteE": 119.43, "apunta": 119.83, "se_van": 122.23, "pim_mira": 124.63, "END": 127.43};
const SKARR = {"A": 127.43, "arrastra": 127.73, "contratiempo": 131.73, "contratiempoE": 144.03, "bengala2": 144.43, "piernas": 147.43, "piernasE": 159.78, "grieta": 160.18, "cae": 162.58, "oscuro": 164.78, "END": 167.18};
const SKRUI = {"A": 167.18, "cueva": 167.48, "huecos": 172.48, "pedestal": 176.48, "runas": 179.88, "skuggi": 182.28, "skuggiE": 183.88, "hola": 184.38, "holaE": 193.04, "muriendo": 193.44, "muriendoE": 195.84, "cita": 196.34, "citaE": 203.12, "arreglar": 203.52, "arreglarE": 205.82, "cobras": 206.32, "cobrasE": 209.24, "seanota1": 209.64, "seanota1E": 211.34, "precio": 211.84, "precioE": 215.05, "unico": 215.45, "unicoE": 218.35, "mira": 218.85, "total": 221.65, "totalE": 227.45, "quita": 227.85, "pone": 229.85, "END": 232.45};
const SKETE = {"A": 232.45, "eter": 232.65, "levanta": 239.05, "manos": 241.45, "ja2": 243.65, "ja2E": 244.62, "salto": 245.02, "lavando": 245.82, "lavandoE": 246.98, "no1": 247.38, "no1E": 248.38, "nombre": 248.88, "nombreE": 251.28, "grimr": 251.68, "grimrE": 252.88, "skuggi2": 253.38, "skuggi2E": 255.72, "sombra": 256.12, "sombraE": 259.32, "taberna": 259.82, "tabernaE": 262.54, "aleja": 262.94, "alquiler": 263.74, "alquilerE": 266.03, "inventario1": 266.43, "inventario1E": 273.07, "que": 273.57, "queE": 274.1, "nada": 274.5, "nadaE": 275.8, "END": 277.1};
const SKPIM = {"A": 277.1, "sale": 277.4, "ve": 281.0, "escarcheros": 283.6, "noproblema": 285.6, "noproblemaE": 289.6, "quieto": 290.0, "odio": 292.0, "odioE": 293.21, "respira": 293.61, "pelea": 294.61, "deuno": 297.01, "deunoE": 298.93, "brazo": 299.33, "dolido": 302.33, "dolidoE": 304.48, "gana": 304.88, "saca": 308.48, "porque": 310.48, "porqueE": 311.34, "alguien": 311.74, "alguienE": 313.74, "busca": 314.14, "corre": 314.94, "correE": 317.93, "pim_corre": 318.33, "inventario2": 319.73, "inventario2E": 323.63, "END": 324.73};
const SKENG = {"A": 324.73, "loma": 325.03, "anos": 330.03, "anosE": 332.74, "rotulo_falso": 333.14, "no2": 336.34, "no2E": 337.14, "runas": 337.64, "circulo": 338.24, "disco": 339.04, "comoqueno": 339.44, "comoquenoE": 340.31, "cae": 340.71, "END": 342.11};
const SKSAL = {"A": 342.11, "tunel": 342.11, "aterriza": 346.11, "almacen": 347.71, "brusca": 351.71, "hola2": 353.91, "hola2E": 354.88, "cabra": 355.28, "donde": 356.68, "dondeE": 358.17, "sala": 358.57, "salaE": 361.27, "frasco": 361.77, "brilla": 365.37, "setas": 366.97, "nonono": 368.57, "nononoE": 370.36, "cae2": 370.76, "END": 371.56};
const SKFIN = {"A": 371.56, "piedra": 371.96, "eter2": 372.56, "eter2E": 375.46, "seanota2": 375.96, "seanota2E": 378.06, "creditos": 378.56, "END": 387.56};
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
  {"t": 131.73, "who": "ski", "mood": "agotado", "txt": "Bien. Bien. Esto es un contratiempo. Los grandes héroes tienen contratiempos.", "face": {"casco": true}, "hold": 0.4},
  {"t": 147.43, "who": "ski", "mood": "agotado", "txt": "...Los grandes héroes también tienen piernas que funcionan, pero no generalicemos.", "face": {"casco": true}, "hold": 0.5},
  {"t": 182.28, "who": "grimr", "mood": "grimr", "txt": "Skuggi.", "face": {}, "hold": 0.9},
  {"t": 184.38, "who": "ski", "mood": "agotado", "txt": "...Sí, hola. Perdone, ¿con quién hablo? ¿Y de dónde?", "face": {"casco": true}, "hold": 0.35},
  {"t": 193.44, "who": "grimr", "mood": "grimr", "txt": "Te estás muriendo.", "face": {}, "hold": 0.6},
  {"t": 196.34, "who": "ski", "mood": "agotado", "txt": "Eso es un poco directo para una primera cita.", "face": {"casco": true}, "hold": 0.35},
  {"t": 203.52, "who": "grimr", "mood": "grimr", "txt": "Puedo arreglarlo.", "face": {}, "hold": 0.6},
  {"t": 206.32, "who": "ski", "mood": "agotado", "txt": "...¿Cuánto cobras?", "face": {"casco": true}, "hold": 0.35},
  {"t": 209.64, "who": "grimr", "mood": "grimr", "txt": "Se anota.", "face": {}, "hold": 0.8},
  {"t": 211.84, "who": "ski", "mood": "agotado", "txt": "Eso no es un precio.", "face": {"casco": true}, "hold": 0.35},
  {"t": 215.45, "who": "grimr", "mood": "grimr", "txt": "Es el único que hay.", "face": {}, "hold": 0.9},
  {"t": 221.65, "who": "ski", "mood": "agotado", "txt": "Bueno. Total, peor no voy a estar.", "face": {"casco": true}, "hold": 0.5},
  {"t": 243.65, "who": "ski", "mood": "bajito", "txt": "...Ja.", "face": {"expr": "risa"}, "hold": 0.6},
  {"t": 245.82, "who": "ski", "mood": "normal", "txt": "¿Esto sale lavando?", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 247.38, "who": "grimr", "mood": "grimr", "txt": "No.", "face": {}, "hold": 0.7},
  {"t": 248.88, "who": "ski", "mood": "normal", "txt": "¿Y tú tienes nombre, o te llamo «máscara»?", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 251.68, "who": "grimr", "mood": "grimr", "txt": "Grímr.", "face": {}, "hold": 0.6},
  {"t": 253.38, "who": "ski", "mood": "normal", "txt": "Encantado, Grímr. ¿Y lo de skuggi?", "face": {}, "hold": 0.35},
  {"t": 256.12, "who": "grimr", "mood": "grimr", "txt": "Sombra. Es lo que eres.", "face": {}, "hold": 0.6},
  {"t": 259.82, "who": "ski", "mood": "normal", "txt": "Mmm. SKI. Suena más a cartel de taberna.", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 263.74, "who": "ski", "mood": "normal", "txt": "SKI, espadachín de alquiler. Sí.", "face": {"expr": "risa"}, "hold": 0.4},
  {"t": 266.43, "who": "grimr", "mood": "grimr", "txt": "Costado derecho. Pierna izquierda, parcial. Se anota.", "face": {}, "hold": 0.6},
  {"t": 273.57, "who": "ski", "mood": "normal", "txt": "¿Qué?", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 274.5, "who": "grimr", "mood": "grimr", "txt": "Nada.", "face": {}, "hold": 0.8},
  {"t": 285.6, "who": "ski", "mood": "prisa", "txt": "No es mi problema. No me pagan. Me abandonaron. Tengo una cara nueva que estrenar...", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 292.0, "who": "ski", "mood": "bajito", "txt": "...Odio esto.", "face": {"expr": "triste"}, "hold": 0.4},
  {"t": 297.01, "who": "ski", "mood": "grito", "txt": "¡Vale! ¡Vale! ¡De uno en uno!", "face": {"expr": "alarma"}, "hold": 0.2},
  {"t": 302.33, "who": "ski", "mood": "bajito", "txt": "...Eso debería haber dolido.", "face": {"expr": "alarma"}, "hold": 0.4},
  {"t": 310.48, "who": "pim", "mood": "pim", "txt": "¿Por qué...?", "face": {}, "hold": 0.4},
  {"t": 311.74, "who": "ski", "mood": "pensar", "txt": "Porque alguien tiene que...", "face": {}, "hold": 0.2},
  {"t": 314.94, "who": "ski", "mood": "normal", "txt": "...no sé. Ya se me ocurrirá algo mejor. Corre.", "face": {"expr": "sarcasmo"}, "hold": 0.3},
  {"t": 319.73, "who": "grimr", "mood": "grimr", "txt": "Antebrazo izquierdo. Se anota.", "face": {}, "hold": 0.6},
  {"t": 330.03, "who": "ski", "mood": "normal", "txt": "Bueno. Parece que tengo trabajo para años.", "face": {}, "hold": 0.5},
  {"t": 336.34, "who": "grimr", "mood": "grimr", "txt": "No.", "face": {}, "hold": 0.5},
  {"t": 339.44, "who": "ski", "mood": "grito", "txt": "¡¿CÓMO QUE NO?!", "face": {"expr": "alarma"}, "hold": 0.3},
  {"t": 353.91, "who": "ski", "mood": "normal", "txt": "...Hola.", "face": {}, "hold": 0.6},
  {"t": 356.68, "who": "ski", "mood": "normal", "txt": "¿Dónde estamos, Grímr?", "face": {"expr": "alarma"}, "hold": 0.35},
  {"t": 358.57, "who": "grimr", "mood": "grimr", "txt": "En la sala de espera.", "face": {}, "hold": 0.6},
  {"t": 368.57, "who": "ski", "mood": "prisa", "txt": "Oh, no. No, no, no, no...", "face": {"expr": "alarma"}, "hold": 0.1},
  {"t": 372.56, "who": "grimr", "mood": "grimr", "txt": "Éter: dos por ciento.", "face": {}, "hold": 0.8},
  {"t": 375.96, "who": "grimr", "mood": "grimr", "txt": "Se anota.", "face": {}, "hold": 1.2}];
const LABELS = [{"t0": 3.8, "t1": 8.0, "big": "HVÍTMARK", "small": "AÑO TRES DE LA GUERRA DE LAS CHIMENEAS", "col": "#e8eef8"}];

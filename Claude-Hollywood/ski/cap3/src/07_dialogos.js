/* =====================================================================
   SKI · CAPÍTULO 3 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)
   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo).
   ===================================================================== */
const SKINT = {"A": 0.0, "golpe": 0.0, "mascara": 1.2, "frascos": 4.7, "logo": 8.2, "capitulo": 12.4, "funde": 16.0, "END": 16.8};
const SKDUN = {"A": 16.8, "tunel": 16.8, "cielo": 20.2, "cae": 24.4, "rueda": 25.8, "espada": 30.0, "clava": 30.6, "brusca": 32.6, "pliego": 33.8, "sacude": 35.8, "aleta": 37.4, "acerca": 39.8, "glup": 43.2, "aleja": 44.6, "vaina": 47.4, "cuenta": 49.4, "cuentaE": 52.86, "no": 53.26, "noE": 54.16, "noseanota": 54.66, "noseanotaE": 55.97, "lastima": 56.37, "lastimaE": 58.97, "arena": 59.47, "donde": 61.27, "dondeE": 62.42, "criterio": 62.82, "criterioE": 64.35, "peligro": 64.75, "peligroE": 66.25, "gracias": 66.75, "graciasE": 68.17, "levanta": 68.57, "horizonte": 70.97, "caminan": 74.97, "END": 78.57};
const SKVAR = {"A": 78.57, "costillas": 78.77, "cartel": 83.77, "mercado": 87.57, "lagartos": 91.97, "camaleon": 95.17, "gotas": 98.77, "puesto": 101.57, "pase": 104.57, "paseE": 107.64, "tanto": 108.04, "tantoE": 109.08, "torcido": 109.48, "torcidoE": 111.47, "muestra": 111.87, "saca1": 113.27, "partecielos": 114.87, "partecielosE": 116.59, "saca2": 116.99, "lamento": 118.59, "lamentoE": 120.74, "saca3": 121.14, "reyes": 122.74, "reyesE": 125.93, "barata": 126.33, "barataE": 127.5, "rebusca": 127.9, "saca": 130.9, "tres": 133.5, "tresE": 134.4, "porque": 134.8, "porqueE": 136.05, "esesta": 136.45, "esestaE": 137.89, "bolsillos": 138.29, "contrato": 140.89, "contratoE": 142.49, "siempre": 142.89, "siempreE": 144.69, "siempre2": 145.09, "siempre2E": 146.49, "END": 148.09};
const SKPAT = {"A": 148.09, "calavera": 148.29, "dentro": 152.89, "tablon": 155.89, "patrona": 159.69, "escolta": 162.09, "escoltaE": 166.53, "ballena": 166.93, "ballenaE": 167.92, "incluida": 168.32, "incluidaE": 169.89, "lengua": 170.29, "siete": 172.09, "sieteE": 175.94, "justo": 176.34, "justoE": 176.96, "nueve": 177.36, "nueveE": 182.2, "herederos": 182.6, "herederosE": 183.81, "ami": 184.21, "amiE": 185.71, "firmo": 187.11, "firmoE": 189.84, "firma": 190.24, "sello": 192.24, "consta": 193.24, "constaE": 194.27, "adelanto": 194.67, "END": 199.47};
const SKGAN = {"A": 199.47, "puesto": 199.67, "paga": 202.07, "coge": 204.67, "nombre": 206.87, "nombreE": 208.09, "pueblo": 208.49, "puebloE": 218.49, "piensa": 218.99, "ganga": 219.99, "gangaE": 221.16, "impropio": 221.56, "impropioE": 225.46, "pareja": 225.96, "parejaE": 229.4, "alza": 229.8, "dobla": 233.4, "garantia": 235.6, "garantiaE": 236.81, "papelito": 237.21, "papelitoE": 238.25, "recibo": 238.65, "come": 240.45, "tenia": 242.85, "teniaE": 243.97, "END": 245.57};
const SKENT = {"A": 245.57, "caravana": 245.77, "sale": 251.37, "camino": 255.37, "noche": 259.17, "leccion1": 263.37, "leccion1E": 267.37, "dos_q": 267.77, "dos_qE": 269.51, "leccion2": 269.91, "leccion2E": 272.16, "tres_q": 272.56, "tres_qE": 273.55, "rapido": 273.95, "rapidoE": 276.63, "montaje": 277.03, "cactus": 278.23, "indice": 282.23, "indiceE": 285.13, "quita1": 285.63, "uno": 289.03, "quita2": 290.83, "dos": 294.03, "pliego": 295.63, "brusca": 301.23, "arrastra": 303.83, "asiente": 308.23, "noche2": 310.43, "combo": 313.03, "mira": 318.23, "visto": 320.23, "vistoE": 322.59, "dobla": 322.99, "END": 325.79};
const SKVIE = {"A": 325.79, "amanecer": 325.99, "silencio": 331.39, "debajo": 333.79, "debajoE": 336.29, "vibra": 336.79, "aleta": 339.39, "desbandada": 343.79, "salta": 346.79, "tapa": 348.79, "cae": 352.19, "ola": 353.99, "planta": 356.79, "eh": 359.19, "ehE": 360.9, "ojo": 361.3, "hola": 363.7, "holaE": 365.1, "clonk": 365.5, "endereza": 367.7, "cola": 370.1, "rueda": 373.5, "clausula": 375.5, "clausulaE": 377.61, "boca": 378.01, "traga": 380.81, "nosueltes": 383.61, "nosueltesE": 384.79, "END": 386.59};
const SKDEN = {"A": 386.59, "oscuro": 386.79, "algas": 389.79, "cosas": 393.79, "empunadura": 397.99, "buena": 401.39, "buenaE": 403.24, "normal": 403.64, "normalE": 406.44, "mia": 406.94, "miaE": 408.69, "jugo": 409.09, "eter": 411.09, "mano": 413.49, "manoE": 416.99, "dedo": 417.49, "dedoE": 419.28, "entera": 419.68, "enteraE": 422.48, "traga": 422.98, "resbala": 424.98, "clava": 427.58, "nolasuelto": 428.78, "nolasueltoE": 430.5, "contrae": 430.9, "temblor": 433.1, "estornudo": 434.9, "END": 436.9};
const SKMED = {"A": 436.9, "geiser": 437.1, "bola1": 440.7, "bola2": 442.1, "carreta": 443.3, "cartel": 444.3, "ski": 445.3, "vieja_se_va": 447.5, "levanta": 452.1, "ganado": 454.1, "ganadoE": 454.92, "amedias": 455.32, "amediasE": 457.02, "amedias_q": 457.42, "amedias_qE": 458.27, "rota": 458.67, "abaco": 461.27, "siete": 463.27, "sieteE": 466.25, "cincuenta": 466.65, "cincuentaE": 468.36, "veinte": 468.76, "veinteE": 469.84, "diecisiete": 470.24, "diecisieteE": 473.85, "toque": 474.25, "asiente": 476.05, "leccion4": 477.65, "leccion4E": 480.01, "cual": 480.41, "cualE": 481.17, "yaesta": 481.57, "yaestaE": 483.66, "END": 485.26};
const SKQUE = {"A": 485.26, "oasis": 485.56, "endereza": 489.76, "cruz": 492.76, "vender": 495.96, "venderE": 499.81, "no": 500.21, "noE": 500.7, "peor": 501.1, "peorE": 503.0, "mia": 503.4, "miaE": 505.79, "dobla": 506.19, "suspira": 508.19, "END": 510.79};
const SKSAL = {"A": 510.79, "brilla": 510.99, "cierra": 512.19, "grimr": 512.99, "grimrE": 513.7, "peligro": 514.1, "peligroE": 515.4, "playa": 515.9, "playaE": 517.75, "cae": 518.15, "almacen": 519.55, "caja": 522.35, "cae2": 523.75, "ciudad": 525.15, "END": 530.15};
const SKFIN = {"A": 530.15, "piedra": 530.55, "eter7": 531.15, "eter7E": 534.25, "seanota": 534.75, "seanotaE": 536.85, "creditos": 537.35, "END": 546.35};
const DLG = [{"t": 49.4, "who": "ski", "mood": "bajito", "txt": "...Grímr. ¿La espada cuenta como parte de mí?", "face": {}, "hold": 0.35},
  {"t": 53.26, "who": "grimr", "mood": "grimr", "txt": "No.", "face": {}, "hold": 0.6},
  {"t": 54.66, "who": "ski", "mood": "normal", "txt": "Entonces no se anota.", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 56.37, "who": "grimr", "mood": "grimr", "txt": "No. Lástima.", "face": {}, "hold": 1.1},
  {"t": 61.27, "who": "pliego", "mood": "pedante", "txt": "¿Dónde estamos?", "face": {}, "hold": 0.4},
  {"t": 62.82, "who": "ski", "mood": "normal", "txt": "En el criterio de siempre.", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 64.75, "who": "grimr", "mood": "grimr", "txt": "Peligro.", "face": {}, "hold": 0.7},
  {"t": 66.75, "who": "ski", "mood": "normal", "txt": "Gracias, Grímr.", "face": {"expr": "sarcasmo"}, "hold": 0.6},
  {"t": 104.57, "who": "tenazas", "mood": "feriante", "txt": "¡Pase, pase, caballero sin espada! ¡Se le nota en la cadera!", "face": {}, "hold": 0.35},
  {"t": 108.04, "who": "ski", "mood": "normal", "txt": "¿Tanto se nota?", "face": {}, "hold": 0.35},
  {"t": 109.48, "who": "tenazas", "mood": "feriante", "txt": "Camina usted torcido de no llevar nada.", "face": {}, "hold": 0.6},
  {"t": 114.87, "who": "tenazas", "mood": "feriante", "txt": "Partecielos. Mil gotas.", "face": {}, "hold": 0.6},
  {"t": 118.59, "who": "tenazas", "mood": "feriante", "txt": "Lamento de las Viudas. Ochocientas.", "face": {}, "hold": 0.6},
  {"t": 122.74, "who": "tenazas", "mood": "feriante", "txt": "Esta no tiene nombre, pero ha matado a tres reyes. Seiscientas.", "face": {}, "hold": 0.5},
  {"t": 126.33, "who": "ski", "mood": "normal", "txt": "¿Y la más barata?", "face": {"expr": "sarcasmo"}, "hold": 0.4},
  {"t": 133.5, "who": "tenazas", "mood": "feriante", "txt": "Tres gotas.", "face": {}, "hold": 0.5},
  {"t": 134.8, "who": "ski", "mood": "normal", "txt": "¿Por qué tan barata?", "face": {"expr": "alarma"}, "hold": 0.35},
  {"t": 136.45, "who": "tenazas", "mood": "feriante", "txt": "Porque es esta.", "face": {}, "hold": 0.9},
  {"t": 140.89, "who": "pliego", "mood": "pedante", "txt": "Necesitamos un contrato.", "face": {}, "hold": 0.4},
  {"t": 142.89, "who": "ski", "mood": "normal", "txt": "Siempre necesitamos un contrato.", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 145.09, "who": "pliego", "mood": "bajito", "txt": "Siempre.", "face": {}, "hold": 0.9},
  {"t": 162.09, "who": "patrona", "mood": "seco", "txt": "Escolta hasta el Oasis de la Gota. Tres días. Cuarenta gotas.", "face": {}, "hold": 0.45},
  {"t": 166.93, "who": "ski", "mood": "normal", "txt": "¿Y la ballena?", "face": {"expr": "alarma"}, "hold": 0.35},
  {"t": 168.32, "who": "patrona", "mood": "seco", "txt": "Va incluida.", "face": {}, "hold": 0.9},
  {"t": 172.09, "who": "pliego", "mood": "pedante", "txt": "Cláusula siete. El pago será proporcional a la carga entregada.", "face": {}, "hold": 0.4},
  {"t": 176.34, "who": "ski", "mood": "normal", "txt": "Justo.", "face": {}, "hold": 0.35},
  {"t": 177.36, "who": "pliego", "mood": "pedante", "txt": "Cláusula nueve. Si el escolta es devorado, el pago se entregará a sus herederos.", "face": {}, "hold": 0.4},
  {"t": 182.6, "who": "ski", "mood": "normal", "txt": "No tengo herederos.", "face": {"expr": "alarma"}, "hold": 0.35},
  {"t": 184.21, "who": "pliego", "mood": "pedante", "txt": "Me tiene a mí.", "face": {}, "hold": 0.8},
  {"t": 187.11, "who": "ski", "mood": "normal", "txt": "...Firmo. Habiéndolo leído. Que conste.", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 193.24, "who": "pliego", "mood": "bajito", "txt": "Consta.", "face": {}, "hold": 0.6},
  {"t": 206.87, "who": "ski", "mood": "normal", "txt": "Necesita un nombre.", "face": {}, "hold": 0.35},
  {"t": 208.49, "who": "grimr", "mood": "grimr", "txt": "Las espadas de mi pueblo se llamaban Hjaltabrandr. Mordedora de Reyes. Sed de Cuervos.", "face": {}, "hold": 0.8},
  {"t": 219.99, "who": "ski", "mood": "normal", "txt": "Ganga.", "face": {"expr": "risa"}, "hold": 0.9},
  {"t": 221.56, "who": "grimr", "mood": "grimr", "txt": "Es un nombre impropio de un arma.", "face": {}, "hold": 0.6},
  {"t": 225.96, "who": "ski", "mood": "normal", "txt": "Y es un precio impropio de una espada. Hacen buena pareja.", "face": {"expr": "risa"}, "hold": 0.5},
  {"t": 235.6, "who": "ski", "mood": "normal", "txt": "...¿Tiene garantía?", "face": {"expr": "alarma"}, "hold": 0.35},
  {"t": 237.21, "who": "tenazas", "mood": "feriante", "txt": "Tiene un papelito.", "face": {}, "hold": 0.4},
  {"t": 242.85, "who": "tenazas", "mood": "feriante", "txt": "Tenía.", "face": {}, "hold": 0.9},
  {"t": 263.37, "who": "aguijon", "mood": "aguijon", "txt": "Lección uno. No la sueltes.", "face": {}, "hold": 0.7},
  {"t": 267.77, "who": "ski", "mood": "normal", "txt": "Entendido. ¿Lección dos?", "face": {}, "hold": 0.35},
  {"t": 269.91, "who": "aguijon", "mood": "aguijon", "txt": "No la sueltes.", "face": {}, "hold": 0.7},
  {"t": 272.56, "who": "ski", "mood": "normal", "txt": "...¿Y la tres?", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 273.95, "who": "aguijon", "mood": "aguijon", "txt": "Aprendes rápido.", "face": {}, "hold": 0.9},
  {"t": 282.23, "who": "grimr", "mood": "grimr", "txt": "Dedo índice. Se anota.", "face": {}, "hold": 0.4},
  {"t": 320.23, "who": "ski", "mood": "bajito", "txt": "...Ganga. ¿Has visto eso?", "face": {"expr": "risa"}, "hold": 0.5},
  {"t": 333.79, "who": "grimr", "mood": "grimr", "txt": "Peligro. Debajo.", "face": {}, "hold": 0.6},
  {"t": 359.19, "who": "ski", "mood": "grito", "txt": "¡Eh! ¡Tú! ¡La grande!", "face": {}, "hold": 0.3},
  {"t": 363.7, "who": "ski", "mood": "bajito", "txt": "...Hola.", "face": {"expr": "alarma"}, "hold": 0.9},
  {"t": 375.5, "who": "pliego", "mood": "grito", "txt": "¡Cláusula siete! ¡Proporcional a la carga!", "face": {}, "hold": 0.2},
  {"t": 383.61, "who": "aguijon", "mood": "grito", "txt": "¡NO LA SUELTES!", "face": {}, "hold": 0.6},
  {"t": 401.39, "who": "ski", "mood": "bajito", "txt": "...Era una buena espada.", "face": {"expr": "triste"}, "hold": 0.35},
  {"t": 403.64, "who": "grimr", "mood": "grimr", "txt": "Era una espada normal.", "face": {}, "hold": 0.6},
  {"t": 406.94, "who": "ski", "mood": "normal", "txt": "Era MI espada normal.", "face": {"expr": "triste"}, "hold": 0.8},
  {"t": 413.49, "who": "grimr", "mood": "grimr", "txt": "Mano derecha. Entera.", "face": {}, "hold": 1.1},
  {"t": 417.49, "who": "ski", "mood": "normal", "txt": "¿Entera? ¿No era un dedo?", "face": {"expr": "alarma"}, "hold": 0.35},
  {"t": 419.68, "who": "grimr", "mood": "grimr", "txt": "Entera. Se anota.", "face": {}, "hold": 0.8},
  {"t": 428.78, "who": "ski", "mood": "grito", "txt": "¡No la suelto! ¡NO LA SUELTO!", "face": {"expr": "dolor"}, "hold": 0.3},
  {"t": 454.1, "who": "ski", "mood": "grito", "txt": "¡He ganado!", "face": {"expr": "risa"}, "hold": 0.4},
  {"t": 455.32, "who": "aguijon", "mood": "aguijon", "txt": "A medias.", "face": {}, "hold": 0.7},
  {"t": 457.42, "who": "ski", "mood": "normal", "txt": "¿A medias?", "face": {"expr": "alarma"}, "hold": 0.4},
  {"t": 463.27, "who": "patrona", "mood": "seco", "txt": "Cláusula siete. Proporcional a la carga.", "face": {}, "hold": 0.45},
  {"t": 466.65, "who": "pliego", "mood": "bajito", "txt": "Cincuenta por ciento.", "face": {}, "hold": 0.4},
  {"t": 468.76, "who": "ski", "mood": "normal", "txt": "...Veinte gotas.", "face": {"expr": "sarcasmo"}, "hold": 0.35},
  {"t": 470.24, "who": "patrona", "mood": "seco", "txt": "Diecisiete. Le descuento las tres del adelanto.", "face": {}, "hold": 0.7},
  {"t": 477.65, "who": "aguijon", "mood": "aguijon", "txt": "Lección cuatro.", "face": {}, "hold": 0.7},
  {"t": 480.41, "who": "ski", "mood": "normal", "txt": "¿Cuál es?", "face": {}, "hold": 0.35},
  {"t": 481.57, "who": "aguijon", "mood": "aguijon", "txt": "Ya está.", "face": {}, "hold": 1.2},
  {"t": 495.96, "who": "pliego", "mood": "pedante", "txt": "Podríamos venderla y comprar una mejor. Con diecisiete gotas...", "face": {}, "hold": 0.4},
  {"t": 500.21, "who": "ski", "mood": "normal", "txt": "No.", "face": {}, "hold": 0.35},
  {"t": 501.1, "who": "pliego", "mood": "pedante", "txt": "Es la peor espada del mercado.", "face": {}, "hold": 0.4},
  {"t": 503.4, "who": "ski", "mood": "bajito", "txt": "Lo sé. Pero es mía.", "face": {}, "hold": 0.9},
  {"t": 512.99, "who": "ski", "mood": "normal", "txt": "Grímr...", "face": {}, "hold": 0.35},
  {"t": 514.1, "who": "grimr", "mood": "grimr", "txt": "Peligro.", "face": {}, "hold": 0.5},
  {"t": 515.9, "who": "ski", "mood": "normal", "txt": "Algún día me vas a decir: playa.", "face": {"expr": "sarcasmo"}, "hold": 0.4},
  {"t": 531.15, "who": "grimr", "mood": "grimr", "txt": "Éter: siete por ciento.", "face": {}, "hold": 0.8},
  {"t": 534.75, "who": "grimr", "mood": "grimr", "txt": "Se anota.", "face": {}, "hold": 1.2}];
const LABELS = [];

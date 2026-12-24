"""Las desventuras de SKI · Capítulo 12 «El anterior» (cuarto de la segunda temporada) · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción) y marcas. Las líneas se colocan una tras otra según lo que tarda
en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep), así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos.
Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz):
 · `ski` · `grimr`: la máscara · `pliego`: el cofre escribano · `calma`: Doña Calma, la posadera · `sosiego`: Don Sosiego, el huésped más viejo
 · `enseguida`: el camarero · `prisa`: la hija de Doña Calma · `huesped`: el huésped de la ventana · `caracola`: la de la rodilla · `nino`: el niño de la barba
 Brusca y la pelusa no hablan. Eyvind no habla nunca: lo que dijo lo cuenta Doña Calma.
EL TOC, TOC: toquesSK() (src/05_base.js) da los segundos exactos de los dos golpes, las cinco veces.
LOS PASOS del salar: pasosSK() (src/05_base.js): cada pisada con su número, el que cuenta Grímr. Quien anda y quien suena leen de ahí.
LA BLANCA (el viento de sal): blancaSK(t) · LA HORA: horaSK(t) · EL BRAZO: brazoSK(t) · LA PUERTA: puertaSK(t) · EL DIBUJO DE PLATA: plataSK(t).
J(...): una línea que suena A LA VEZ que la anterior; se pinta en el lado contrario.
MD('k', 'principio de la frase'), justo detrás de una línea, marca el instante en que ya se ha escrito ese principio.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'calma': 14, 'sosiego': 2, 'mozo': 17, 'nina': 18, 'huesped': 15, 'cuenta': 18, 'pedante': 20, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'seco': 18}
def tw(txt, mood):
    t, cps = 0.0, CPS.get(mood or 'normal', 22)
    for i, ch in enumerate(txt):
        t += 1 / cps
        if ch == ',': t += .14
        if ch in '.!?' and i + 1 < len(txt) and txt[i + 1] == ' ': t += .3
    return t
def L(who, txt, mood='normal', face=None, hold=.35, gap=.4, k=None, nombre=None): return ('L', who, txt, mood, face or {}, hold, gap, k, nombre)
def J(linea): return ('J',) + linea[1:]
def P(s, k=None): return ('P', s, k)
def M(k): return ('M', k)
def MD(k, principio): return ('MD', k, principio)
def R(big, small, col='#f3e3c0', dur=3.0): return ('R', big, small, col, dur)
def S(txt, mood='normal', face=None, k=None, hold=.35, gap=.4): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.6, gap=.5, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}
def PL(txt, mood='pedante', k=None, hold=.4, gap=.4): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
def CA(txt, k=None, hold=.55, gap=.45, mood='calma'): return L('calma', txt, mood, {}, hold=hold, gap=gap, k=k)
def SO(txt, k=None, hold=.8, gap=.2, mood='sosiego'): return L('sosiego', txt, mood, {}, hold=hold, gap=gap, k=k)
def EN(txt, k=None, hold=.45, gap=.4, mood='mozo'): return L('enseguida', txt, mood, {}, hold=hold, gap=gap, k=k)
def PR(txt, k=None, hold=.45, gap=.4, mood='nina'): return L('prisa', txt, mood, {}, hold=hold, gap=gap, k=k)
def HU(txt, k=None, hold=.5, gap=.4, mood='huesped'): return L('huesped', txt, mood, {}, hold=hold, gap=gap, k=k)
def CR(txt, k=None, hold=.45, gap=.4, mood='huesped'): return L('caracola', txt, mood, {}, hold=hold, gap=gap, k=k)
def NI(txt, k=None, hold=.45, gap=.4, mood='huesped'): return L('nino', txt, mood, {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · CABECERA ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · PRESTADA ==============================
 # sentado: el almacén, de paso; SKI cae sentado delante de la caja de madera con runas del capítulo 5 (sin etiqueta) · tripas: le suenan las tripas; Brusca y Pliego lo miran
 # abre: levanta la tapa: la bota (UNA: la izquierda), el papel doblado, la cuchara · coge: coge LA CUCHARA con la mano izquierda y le echa vaho; la frota
 # guarda: se la guarda en el cinto · suelo: se abre el suelo; caen; Brusca la última, mirando la caja
 ('SKPRE', 0.0, [P(3.4, 'sentado'), P(1.8, 'tripas'),
   S('Dos mundos comiendo con los dedos.', k='dedos', hold=.5), P(3.4, 'abre'), P(3.0, 'coge'),
   PL('Eso es de alguien.', k='dealguien'),
   S('No la va a echar de menos.', k='menos', hold=.5), P(1.8, 'guarda'), P(3.2, 'suelo'),
   G('Aviso.', k='aviso', hold=.4, gap=.3),
   S('¿Peligro?', k='peligro', hold=.2, gap=.3),
   G('No.', k='no', hold=1.1),
   S('...¿Cómo que no?', 'normal', ALR, k='comoqueno', hold=.5), P(.8)]),
 # ============================== 2 · OTRA VEZ ==============================
 # concha: tarde de oro: el camino que se acaba en una concha del tamaño de una iglesia, con ventanas y chimenea · depie: los tres y la pelusa de pie, sin que les haya pasado nada; se palpan, incómodos
 # letrero: en la puerta, un letrero de cartón: AQUÍ NO TENEMOS PRISA. · entra: dentro: zaguán; al lado de la puerta, Don Sosiego los mira y abre la boca muy despacio
 # espera: SKI espera a que termine; sigue esperando; da un paso · cae: y se cae por un escalón · delantal: desde el suelo: un delantal; más arriba, Doña Calma · reconoce: ella mira la máscara y la capucha: acaba de soltar un peso
 # huele: SKI abre la boca para decir que no; huele: hay una olla al fuego
 ('SKOTR', 0.2, [P(6.2, 'concha'), P(3.4, 'depie'), P(3.4, 'letrero'),
   S('Me gusta. Es relajado.', k='relajado', hold=.6), P(3.4, 'entra'),
   SO('Cui...', k='cui', hold=.6), P(4.0, 'espera'), P(1.8, 'cae'), P(3.4, 'delantal'), P(3.0, 'reconoce'),
   CA('Bienvenido otra vez.', k='otravez', hold=.8),
   S('¿Otra vez?', k='otraS'),
   CA('La última vez era usted más alto.', k='masalto', hold=.8), P(3.4, 'huele'),
   CA('Tiene la cena hecha.', k='cena', hold=.7),
   S('...Es la humedad. Encoge.', 'normal', SAR, k='humedad', hold=.6),
   PL('Yo de esto no doy fe.', k='nodoyfe'),
   S('No des fe. Da conversación.', 'bajito', {}, k='conversacion', hold=.6), P(1.0)]),
 # ============================== 3 · EL DE SIEMPRE ==============================
 # escalera: la escalera en espiral; Doña Calma sube delante, a su paso · puntillas: SKI sube el resto de puntillas · cuarto: la habitación: la cama hecha, la vela que alguien ha cambiado cada día, el abrigo largo en su gancho
 # abrigo: SKI se lo echa por encima; desaparece dentro: ni una mancha de éter a la vista (UN SEGUNDO largo; nadie lo señala) · cama: lo cuelga; se tumba: le sobran tres palmos de cama
 # busca: las runas se encienden, buscan y se apagan · registro: el mostrador: el libro; la página de antes es de hace doscientos años; Doña Calma tiene el codo encima del nombre · firma: SKI firma: El de siempre.
 # rie: ella lo lee y se ríe por la nariz · montaje: 1: la caracola de la rodilla; cojea · canta: 2: le piden la de siempre; canta fatal; se emocionan: era exactamente así · boton: 3: un niño caracol le devuelve un botón; el niño tiene barba
 # ventana: 4: Grímr, a lo suyo, pregunta; el huésped de la ventana le contesta: aquí le oyen todos · piensa: el huésped se lo piensa
 ('SKSIE', 0.2, [P(3.6, 'escalera'),
   CA('Es de caracol.', k='caracol'),
   S('Ya lo veo.', k='yaloveo'),
   CA('De mi abuelo.', k='abuelo', hold=.8), P(3.0, 'puntillas'), P(3.8, 'cuarto'), P(4.2, 'abrigo'),
   S('Este hombre se asaba.', k='asaba', hold=.5), P(3.2, 'cama'),
   S('¿Tú has estado aquí?', k='estado'),
   G('Sí.', k='si', hold=.6),
   S('¿Y no dices nada?', k='nodices'),
   G('No has preguntado.', k='preguntado'),
   S('¿Con quién?', k='conquien'),
   G('Con el cuarto.', k='elcuarto', hold=.9, gap=.8),
   S('¿Cómo era?', k='comoera'),
   G('Un metro noventa y uno. Ochenta y cuatro kilos. Once años.', k='medidas'),
   S('No. Que cómo era.', 'normal', {}, k='comoera2', hold=.6), P(2.8, 'busca'),
   G('No está anotado.', k='noanotado', hold=1.2), P(3.8, 'registro'), P(3.4, 'firma'), P(1.6, 'rie'),
   CA('Eso mismo puso la última vez.', k='mismo', hold=.7), P(2.0, 'montaje'),
   CR('¿Y la rodilla?', k='rodilla'),
   S('Ahí va.', k='ahiva', hold=.4, gap=.9),
   CR('Era la otra.', k='laotra', hold=.8), P(1.2, 'pide'),
   CR('Cántenos la de siempre.', k='cantenos', hold=.4), P(6.4, 'canta'),
   CR('Igual que entonces.', k='igual', hold=.8), P(2.2, 'boton'),
   NI('Su botón. Gracias por prestármelo.', k='prestado', hold=1.0), P(2.0, 'ventana'),
   G('¿Hay huerto?', k='huerto'),
   HU('Detrás.', k='detras'),
   G('¿Qué pasa aquí?', k='quepasa'),
   HU('Nada.', k='nada'),
   G('¿Nunca?', k='nunca'), P(2.6, 'piensa'),
   HU('Un martes.', k='martes', hold=.9),
   G('Aquí no pasa nada.', k='nopasa', hold=.7),
   S('Ya. Qué horror.', k='horror', hold=.7),
   G('...No.', k='nog', hold=1.2)]),
 # ============================== 4 · FALTA UNA ==============================
 # mesa: el comedor: la mesa larga puesta para todos: platos, copas, servilletas dobladas · polvo: SKI pasa un dedo por el mantel: deja un surco en el polvo · asienten: todos asienten; nadie se sienta; tripas
 # cucharero: la pared de las cucharas: un gancho y un nombre a fuego por cada uno; hay un gancho vacío, con una hoja de laurel tapando el nombre · tiene: SKI se lleva la mano al cinto: LA TIENE AHÍ: el mismo dibujo en el mango · tapa: la tapa con la capa
 # papel: debajo del registro asoma un papel viejo; Pliego le pasa la punta de la lengua; se queda muy quieto · sienta: Doña Calma se ha sentado frente a SKI; le brillan los ojos
 # mira: SKI mira el letrero de la puerta, por este lado · letrero: AQUÍ NO TENEMOS PRISA. otra vez, entero, en silencio
 ('SKFAL', 0.2, [P(5.0, 'mesa'), P(3.4, 'polvo'),
   S('¿Y a qué hora se cena?', k='quehora'),
   CA('Cuando esté.', k='cuando'),
   S('¿Qué le falta?', k='lefalta'),
   CA('El perejil.', k='perejil', hold=.7), P(3.6, 'asienten'), P(5.0, 'cucharero'),
   CA('Se la llevó usted. Para que no recogiéramos la mesa.', k='llevo', hold=.8), P(3.6, 'tiene'), P(1.8, 'tapa'), P(3.6, 'papel'),
   PL('Señor. Esta letra ya la he probado.', mood='bajito', k='letra'),
   PL('Es la otra copia. La primera está en la caja.', mood='bajito', k='copia'),
   S('¿Y qué pone?', 'bajito', {}, k='quepone'),
   PL('Que está cobrado. El triple. Por adelantado.', mood='bajito', k='cobrado', hold=.6),
   S('¿Cobrado el qué?', 'bajito', {}, k='elque', hold=.5), P(2.8, 'sienta'),
   CA('Bueno. ¿La trae?', k='latrae', hold=.7),
   S('¿A quién?', k='aquien', hold=.6, gap=.7),
   CA('A Prisa.', k='aprisa', hold=1.0), P(2.4, 'mira'), P(3.8, 'letrero'),
   S('...No es una costumbre.', 'bajito', {}, k='costumbre', hold=1.2), P(.6)]),
 # ============================== 5 · TOC, TOC ==============================
 # aire: SKI coge aire para decir algo gracioso · sube: LA MANO DERECHA, la negra, se levanta sola; cruza la mesa; SKI la mira ir
 # toc: los nudillos tocan DOS VECES la concha de Doña Calma, muy suave, y la mano se queda abierta: toc, toc (toquesSK) · para: se para la posada entera; ella no se ha movido
 # recoge: la mano sigue ahí; SKI la recoge con la izquierda, despacio · sabe: ella le mira la mano y la talla: lo sabe · cuchara: SKI saca la cuchara y la pone en la mesa, en el sitio que faltaba
 # nadie: nadie se enfada; es peor · tarda: SKI mira hacia arriba, a la máscara; tarda · endereza: ella endereza la cuchara
 # plata: Doña Calma pasa la mano por la pared: EL DIBUJO DE PLATA (plataSK): la niña con el cesto cruza un prado; el lago; se seca por detrás de ella y se vuelve blanco
 # orillas: la niña a un lado, la posada al otro; en medio, sal · alto: la línea dibuja a un hombre muy alto, de espaldas, con abrigo largo · mesaplata: él, de pie junto a una mesa puesta; nadie empieza
 # garganta: SKI se toca la garganta, la de éter; no se da cuenta · seva: el dibujo llama, dos toques (sin sonido), y se va por la sal · acaba: anda, pequeño, muy recto; la línea no llega al otro lado: se acaba
 ('SKTOC', 0.0, [P(2.2, 'aire'), P(4.4, 'sube'), P(3.4, 'toc'), P(3.6, 'para'),
   CA('Está abierto.', k='abierto', hold=1.3, gap=1.0), P(3.0, 'recoge'),
   S('Yo no sé hacer eso.', 'bajito', {}, k='nose', hold=.8), P(3.0, 'sabe'), P(3.8, 'cuchara'),
   S('No soy yo.', 'bajito', {}, k='nosoyyo', hold=.9, gap=.7),
   S('No sé ni cómo se llamaba. He dicho que sí por la sopa.', 'bajito', {}, k='porlasopa', hold=.8), P(3.0, 'nadie'),
   CA('¿De dónde la ha sacado?', k='dedonde'),
   S('De una caja.', 'bajito', {}, k='caja'),
   CA('¿Y él?', k='yel', hold=.7), P(2.4, 'tarda'),
   S('Está de pie. En un sitio seco.', 'bajito', {}, k='depie', hold=.7),
   CA('¿Solo?', k='solo'),
   S('Son nueve.', 'bajito', {}, k='nueve', hold=.6),
   CA('Bueno.', k='bueno', hold=.5, gap=.2), P(2.4, 'endereza'),
   CA('Le gustaba la gente.', k='lagente', hold=.9), P(5.6, 'plata'),
   CA('La mandé al otro lado a por perejil. Se secó el lago mientras volvía.', k='lamande', hold=.6),
   S('¿En cuánto tiempo?', 'bajito', {}, k='cuantotiempo'),
   CA('Una tarde. Las nuestras.', k='unatarde', hold=.8), P(3.4, 'orillas'), P(3.6, 'alto'),
   CA('Él estaba ya casi del todo negro. Vino a cenar y no quiso empezar sin ella.', k='noquiso', hold=.6), P(2.8, 'mesaplata'),
   S('¿Le dolía?', 'bajito', {}, k='ledolia', hold=.6),
   CA('Me dijo que no dolía. Que era como irse quedando sin ruido.', k='sinruido', hold=1.0), P(3.8, 'garganta'),
   CA('Dijo: vuelvo para la sopa. Y llamó, como llamaba siempre. Y se fue.', k='sefue', hold=.6), P(3.0, 'seva'), P(5.8, 'acaba')]),
 # ============================== 6 · LOS PASOS DE OTRO ==============================
 # salar: la puerta de atrás; el salar entero, blanco; en el horizonte, una franja gris: LA BLANCA · umbral: los caracoles se quedan en el umbral; ninguno pasa de la última tabla
 # bota: SKI se ata la bota; mira hacia dentro, a la mesa · gancho: SKI abre la boca; mira el gancho vacío; no lo dice
 # huellas: en la sal, HUELLAS NEGRAS: una fila recta, duras como losas · prueba: pisa fuera: la costra cruje; salmuera hirviendo · saltos: SKI cruza a saltos de huella en huella (pasosSK); Brusca detrás, sin esfuerzo; la pelusa va sentada en una huella y se queda atrás; Pliego, en la puerta
 # anda: LA PIERNA DERECHA deja de saltar y ANDA; la izquierda la sigue: cadencia de alguien más alto; SKI va encima, de pasajero · tardaG: Grímr no contesta enseguida
 # cuenta: Grímr va contando en voz baja; el blanco no se acaba · doce: no hay más huellas · botasola: UNA BOTA (la derecha), de pie en la sal, sola, mirando hacia delante · orillas: la otra orilla está igual de lejos que la de atrás: SKI y la bota, diminutos, en el centro exacto de un blanco enorme
 # viento: viento: la capa se mueve; la bota, no · limpia: SKI mira la sal limpia de delante; coge la bota
 # crac: da un paso donde no ha pisado nadie: CRAC; aguanta; la huella que deja es negra · otro: un paso; otro · trece: sigue andando hacia el blanco
 ('SKPAS', 0.2, [P(6.0, 'salar'), P(3.4, 'umbral'),
   PL('Señor. Esto lo firmó otro. Usted no está obligado.', k='obligado'),
   S('¿Cuánto hay que cobrar?', k='cobrar'),
   PL('Nada. Ya se cobró.', k='yacobro', hold=.6), P(4.2, 'bota'),
   S('Es que ya han puesto la mesa.', k='lamesa', hold=.9),
   CA('¿Va a volver?', k='volver', hold=.7), P(3.2, 'gancho'),
   S('Voy a ir.', k='voyair', hold=.9), P(4.2, 'huellas'), P(2.6, 'prueba'), P(4.0, 'saltos'),
   S('¡Qué! ¡Zancadas! ¡Tenía! ¡Este! ¡Hombre!', 'grito', {}, k='zancadas', hold=.4),
   G('Noventa y ocho centímetros.', k='noventayocho'),
   S('¡Eso sí! ¡Lo has! ¡Anotado!', 'grito', {}, k='anotado', hold=.6), P(5.2, 'anda'),
   S('¿Qué hace?', k='quehace'),
   G('Se acuerda.', k='seacuerda', hold=.7),
   S('¿De qué?', k='deque'),
   G('De todo. Yo lo anoto. El éter se acuerda.', k='detodo', hold=.7),
   S('¿No es lo mismo?', k='lomismo', hold=.6), P(2.8, 'tardaG'),
   G('Creía que sí.', k='creia', hold=1.0), P(4.0, 'cuenta'),
   G('Doscientos noventa.', k='n290', hold=.4, gap=1.6),
   G('Trescientos.', k='n300', hold=.4, gap=1.6),
   G('Trescientos diez. Once. Doce.', k='n310', hold=.4, gap=.6), P(2.2, 'doce'),
   G('Trescientos doce.', k='n312', hold=.8), P(4.6, 'botasola'), P(5.0, 'orillas'),
   G('Aquí se terminó.', k='termino', hold=.9),
   S('...¿Y tú qué hiciste?', 'bajito', {}, k='quehiciste', hold=.8),
   G('Lo anoté.', k='loanote', hold=1.0), P(4.2, 'viento'),
   G('Puedes parar. Él no llegó.', k='parar', hold=.7),
   S('Iba solo.', 'bajito', {}, k='ibasolo', hold=.7),
   G('Iba conmigo.', k='conmigo', hold=.8),
   S('Pues eso.', 'bajito', {}, k='pueseso', hold=1.2, gap=.6), P(3.8, 'limpia'), P(3.0, 'crac'), P(3.0, 'otro'),
   G('Trescientos trece.', k='n313', hold=1.2), P(4.4, 'trece')]),
 # ============================== 7 · EL PEREJIL ==============================
 # orilla: la otra orilla: una cuesta entera plantada de perejil: matas, setos, un arco; doscientos años · cesto: en medio, sentada en su cesto, PRISA; SKI llega sin aire, cubierto de sal, con la bota bajo el brazo; Brusca ya está comiendo
 # antenas: a Prisa se le encogen las antenas (entre caracoles: te quieren) · asi: Prisa hace el gesto: dos toques EN EL AIRE (sin sonido)
 # nosabe: SKI no sabe qué decir; mira la bota · runas: Grímr enciende las runas · horizonte: detrás, el horizonte ya no está: se lo ha comido LA BLANCA
 ('SKPER', 0.2, [P(5.0, 'orilla'), P(4.4, 'cesto'),
   PR('¿He tardado mucho?', k='mucho', hold=.7, gap=.8),
   S('...Un poco.', k='unpoco', hold=.6),
   PR('Es que estaba la sal.', k='lasal'),
   S('Ya.', k='ya', hold=.5),
   PR('¿Mi madre está enfadada?', k='enfadada', hold=.6),
   S('No ha recogido la mesa.', k='norecogido', hold=.8), P(3.0, 'antenas'),
   PR('¿Y el señor alto? Me saludó desde allí. Hizo así.', k='senoralto', hold=.4), P(2.6, 'asi'),
   PR('Y luego se quedó quieto.', k='quieto', hold=.9), P(3.6, 'nosabe'),
   S('¿Cómo se llamaba? ¿Lo sabes?', 'bajito', {}, k='sellamaba', hold=.6),
   PR('Claro. Eyvind.', k='eyvind', hold=.9), P(1.8, 'runas'),
   S('Eyvind.', 'bajito', {}, k='eyvindS', hold=1.4), P(5.0, 'horizonte')]),
 # ============================== 8 · LA BLANCA ==============================
 # carga: Brusca se queda en la otra orilla con la boca llena de perejil; SKI lleva a Prisa a la espalda, con el cesto; la mano izquierda se le ha quedado DENTRO de la concha
 # nota: está fría y lisa; la nota · llega: el viento llega de lado, por la izquierda: todo se vuelve blanco: el suelo, el cielo, los pies
 # gira: SKI se pone del lado del viento y tapa la concha con la capa · manga: la manga se deshace: tela en la sal, luego un brillo negro (brazoSK) · nove: ya no sabe hacia dónde anda
 # ojos: SKI afloja el cuerpo · piernas: LAS PIERNAS SIGUEN SOLAS: pasos largos, tranquilos, de alguien más alto; tuercen un poco a la derecha · sombra: durante un segundo, la sombra de SKI lleva un abrigo hasta los pies
 # mano: la mano negra se levanta en mitad de la nada; no hay nada delante · toc: TOC, TOC: suena a madera (toquesSK); todo lo demás se corta
 # dentro: la posada: la mesa, las velas, todos de pie, quietos; Doña Calma, de espaldas a la puerta, con la cuchara en la mano · nosevuelve: no se atreve a volverse; tarda
 # rendija: LA PUERTA SE ABRE, muy, muy despacio (puertaSK); fuera, SKI con la niña a la espalda y la tormenta encima · bandeja: Enseguida deja la bandeja y se pone en camino · abierta: la puerta, por fin, abierta: SKI a contraluz de la tormenta, con la niña
 ('SKBLA', 0.0, [P(5.0, 'carga'), P(3.0, 'nota'), P(5.0, 'llega'),
   PR('Pica.', k='pica', hold=.5), P(4.0, 'gira'),
   G('Brazo izquierdo. De hombro a codo.', k='brazo', hold=.5),
   S('Todavía no.', k='todavia', hold=.4),
   G('No. Te estoy avisando.', k='avisando', hold=.8),
   S('¿Qué le echa tu madre a la sopa?', 'grito', {}, k='quele', hold=.4),
   PR('Puerro. Zanahoria.', k='puerro'),
   S('¡Sigue!', 'grito', {}, k='sigue', hold=.3),
   PR('Laurel...', k='laurel', hold=.6), P(6.2, 'manga'), P(3.2, 'nove'),
   S('No veo nada. ¿Por dónde es?', k='pordonde', hold=.6),
   G('No lo sé.', k='nolose', hold=1.4, gap=.8), P(3.8, 'ojos'), P(5.6, 'piernas'), P(2.6, 'sombra'),
   S('...Eso. Tú sabes volver.', 'bajito', {}, k='sabesvolver', hold=.9), P(3.6, 'mano'), P(3.2, 'toc'), P(5.0, 'dentro'), P(3.4, 'nosevuelve'),
   CA('Está abierto.', k='abierto', hold=1.3), P(5.0, 'rendija'),
   S('¿No puede ir más rápido?', 'grito', {}, k='masrapido', hold=.4),
   CA('¡Enseguida!', k='enseguida', hold=.5),
   S('¡No! ¡Enseguida no!', 'grito', {}, k='enseguidano', hold=.4), P(3.4, 'bandeja'), P(4.6, 'abierta')]),
 # ============================== 9 · LA SOPA ==============================
 # felpudo: la puerta cerrada; SKI en el felpudo, lleno de sal; lo barren con una escobita muy larga, a dos metros y con cariño; Brusca ya está dentro, tumbada junto a la lumbre, seca · madre: Prisa, delante de su madre
 # pica: Doña Calma coge el perejil, lo huele, lo pica; nadie respira · echa: lo echa en la olla · tocnina: toca la concha de su hija dos veces: toc, toc (toquesSK); Prisa se mete dentro y se ríe
 # cenan: cenan, todos a la vez, por fin · prueba: SKI, con la cuchara de Eyvind, la prueba: se queda quieto; los mira: le falta sal
 # letrero: Brusca se come el letrero, solo una parte: queda AQUÍ TENEMOS PRISA. · sello: Pliego sella la copia vieja: CUMPLIDO · columna: la página: Brazo izquierdo. Motivo: por alguien que prometió volver.
 ('SKSOP', 0.2, [P(4.8, 'felpudo'), P(3.4, 'madre'),
   CA('Has crecido.', k='crecido', hold=1.0),
   PR('Traigo el perejil.', k='traigo', hold=.9), P(6.4, 'pica'), P(2.8, 'echa'), P(4.0, 'tocnina'),
   G('Brazo izquierdo. De hombro a codo. Se anota.', k='seanota', hold=.7),
   S('Vale.', 'bajito', {}, k='vale', hold=.9), P(5.6, 'cenan'), P(4.6, 'prueba'),
   S('Está perfecta.', k='perfecta', hold=.8),
   G('Una mentira.', k='mentira', hold=.6),
   S('Esa no la anotes.', 'bajito', {}, k='noanotes', hold=.6),
   G('...No.', k='nog', hold=1.2), P(4.6, 'letrero'), P(3.4, 'sello'), P(5.6, 'columna')]),
 # ============================== 10 · CÓMO ERA ==============================
 # escalon: el escalón de la entrada, de noche; la sal, azul; SKI y Doña Calma sentados · gancho: por la ventana, la cuchara en su gancho, debajo del nombre: EYVIND
 # mira: Doña Calma mira a la máscara: la otra vez no dijo ni buenas noches · cabeza: a SKI se le va la cabeza hacia un lado; no dice nada
 # sigue: ella sigue; ya no la oímos: el hilo de plata dibuja en el escalón a un hombre que se ríe, de espaldas · nueva: SKI se levanta; ella le pone en la mano IZQUIERDA una cuchara nueva, de madera clara; en el mango: SKI
 # aprieta: SKI la aprieta; la nota · toc: con la izquierda, la suya, da dos toques en la concha: toc, toc (toquesSK) · suelo: se abre el suelo; caen · (sosiego acaba la palabra)
 ('SKCOM', 0.3, [P(4.6, 'escalon'), P(3.4, 'gancho'),
   G('Señora.', k='senora', hold=.7), P(2.6, 'mira'),
   G('¿Cómo era?', k='comoera', hold=1.0), P(2.6, 'cabeza'),
   CA('Cantaba fatal. Era presumido. Le daban miedo las polillas.', k='cantaba', hold=.9),
   CA('Hablaba todo el rato. Luego, menos.', k='menos', hold=1.0),
   G('Siga. Por favor.', k='siga', hold=.9), P(8.0, 'sigue'), P(4.8, 'nueva'),
   CA('Se la lleva. Así no recogemos la mesa.', k='selalleva', hold=.8),
   S('No sé si voy a volver.', 'bajito', {}, k='nosesi', hold=.7),
   CA('Ya.', k='ya', hold=.7),
   S('No se lo prometo.', 'bajito', {}, k='noprometo', hold=.8),
   CA('Mejor.', k='mejor', hold=.9), P(2.8, 'aprieta'), P(3.2, 'toc'),
   CA('Está abierto.', k='abierto', hold=1.2), P(2.4, 'suelo'),
   SO('...dado con el escalón.', k='dado', hold=.9, mood='lento'), P(1.0)]),
 # ============================== 11 · EL CUARTO DE LA FILA y la tarjeta ==============================
 # balda: el almacén, de paso; la balda de los nueve; SKI anda por delante con la bota en la mano · cuarto: se para en el cuarto: el brazo estirado, el puño medio cerrado, la capa rota · nudillos: SKI le mira los nudillos
 # bota: le deja la bota al lado del pie · ramita: le pone en el puño una ramita de perejil · tiza: con una tiza escribe debajo de la etiqueta de runas; no se ve entero: una E, una Y
 # seva: SKI se va; el plano se queda: el perejil, verde, es lo único con color · espejo: al fondo, el espejo: un frasco se cierra solo: Brazo izquierdo. · toc: desde detrás del cristal, torpe: toc... toc (toquesSK) · nadie: no contesta nadie
 # piedra: piedra tallada con un gancho y una cuchara colgada: ÉTER: 49 % · Se anota. SKI abajo, muy pequeño, mirándola; no suena nada · queda: se queda mirándola un rato más; se va · negro: a negro; Grímr solo · creditos
 ('SKFIN', 0.2, [P(4.6, 'balda'), P(3.6, 'cuarto'), P(3.4, 'nudillos'),
   S('...No estabas pegando.', 'bajito', {}, k='pegando', hold=1.2), P(3.4, 'bota'), P(3.6, 'ramita'), P(3.8, 'tiza'),
   S('Ya han cenado.', 'bajito', {}, k='yahancenado', hold=1.1), P(4.6, 'seva'), P(3.6, 'espejo'), P(3.6, 'toc'), P(3.0, 'nadie'), P(1.0, 'piedra'),
   G('Éter: cuarenta y nueve por ciento.', k='eter49', hold=.7), G('Se anota.', k='seanota', hold=1.4),
   S('¿Eso es la mitad?', 'bajito', {}, k='lamitad', hold=.9),
   G('Casi.', k='casi', hold=1.2), P(3.8, 'queda'), P(2.0, 'negro'),
   G('Eyvind.', k='eyvind', hold=.7, gap=.5), G('Cantaba mal.', k='cantabamal', hold=.7, gap=.5), G('Se anota.', k='seanota2', hold=1.4), P(5.0, 'creditos')]),
]
PROHIBIDO = '«»"“”‘’…'
def main():
    t, out, dl, dl2, lab, rows = 0.0, [], [], [], [], []
    prev = None
    for name, lead, items in SCENES:
        S_ = {'A': round(t, 2)}; t += lead
        def marca(k, v):
            if k in S_: raise SystemExit(f'{name}: la marca «{k}» está repetida')
            S_[k] = round(v, 2)
        for it in items:
            if it[0] in 'LJ':
                _, who, txt, mood, face, hold, gap, k, nombre = it
                if any(c in PROHIBIDO for c in txt): raise SystemExit(f'{name}: «{txt}» lleva comillas o «…» (la fuente pixel no los tiene)')
                if mood not in CPS: raise SystemExit(f'{name}: el ánimo «{mood}» no está en CPS')
                w = tw(txt, mood); t0 = t if it[0] == 'L' else prev[0]
                d = {'t': round(t0, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
                if nombre: d['nombre'] = nombre
                if k: marca(k, t0); marca(k + 'E', t0 + w + hold)
                if it[0] == 'L':
                    dl.append(d); rows.append(f'{t:7.2f}  {name:5} {who:11} {txt}')
                    prev = (t, who, txt, mood); t += w + hold + gap
                else:
                    d['con'] = prev[1]
                    dl2.append(d); rows.append(f'{t0:7.2f}  {name:5} {who:11} {txt}   (a la vez que {prev[1]})')
                    t = max(t, t0 + w + hold + gap)
            elif it[0] == 'P':
                if it[2]: marca(it[2], t); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': marca(it[1], t)
            elif it[0] == 'MD':
                if not prev or not prev[2].startswith(it[2]): raise SystemExit(f'{name}: MD «{it[1]}»: la línea anterior no empieza por «{it[2]}»')
                v = prev[0] + tw(it[2], prev[3]); marca(it[1], v); rows.append(f'{v:7.2f}  {name:5} · {it[1]} (dentro de la línea anterior)')
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · CAPÍTULO 12 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
          '   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo).',
          '   DLG2: las líneas que suenan a la vez que otra de DLG (su `con` dice con quién); se pintan en el lado contrario.',
          '   ===================================================================== */']
    for name, S_ in out: js.append(f'const {name} = {json.dumps(S_, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const DLG2 = ' + json.dumps(dl2, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    os.makedirs(os.path.join(here, 'src'), exist_ok=True)
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl) + len(dl2)} líneas')
    for name, S_ in out: print(f'  {name:6} {S_["A"]:8.2f} → {S_["END"]:8.2f}  ({(S_["END"] - S_["A"]):6.1f} s)')
if __name__ == '__main__': main()

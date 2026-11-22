"""Dr. No Consta · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (DN*.A, DN*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
Quién es quién en `who`: `copia` (Ramiro Copia, plastificada y compulsada, jefa de Rejilla hasta hoy), `reserva` (NUEVA: Dirección de
Reserva, la copia de la Copia: más gris, más nítida, con el sello recién puesto; solo devuelve), `megafonia` (la cinta de Rejilla: sin
retrato), `gris` (las copias grises de los vecinos de Almagre: sin retrato), `blas`, `ramiro`, `rosa`, `carmen`, `tequila`, `prospero`
(el alcalde), `tetera`.
LO QUE DICE CADA UNO:
 · LA COPIA devuelve lo que oye, pero ya no siempre: ha aprendido a preguntar («¿Por qué?», «¿A qué?») y aquí decide por primera vez
   («Yo me atasco»). Al final, su primer «Cuac» (siempre ha dicho «Cuec»).
 · LA RESERVA solo devuelve: es la Copia de antes, la que no se mojó ni preguntó nunca.
 · BLAS sigue numerando: la 444 fue «¿Adónde va?»; aquí, 445, 446 y 447.
 · LAS COPIAS GRISES hablan como la megafonía: «No consta».
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'central': 19, 'conde': 15, 'rey': 15, 'megafonia': 14, 'copia': 12, 'fuego': 17}
def tw(txt, mood):
    t, cps = 0.0, CPS.get(mood or 'normal', 22)
    for i, ch in enumerate(txt):
        t += 1 / cps
        if ch == ',': t += .14
        if ch in '.!?' and i + 1 < len(txt) and txt[i + 1] == ' ': t += .3
        if ch == '…': t += .45
    return t
def L(who, txt, mood='normal', face=None, hold=.35, gap=.4, k=None): return ('L', who, txt, mood, face or {}, hold, gap, k)
def P(s, k=None): return ('P', s, k)
def M(k): return ('M', k)
def R(big, small, col='#ffe08a', dur=3.0): return ('R', big, small, col, dur)
H, S_, W_, T_, B_, A_ = {'happy': True}, {'sad': True}, {'wide': True}, {'tired': True}, {'blush': True}, {'angry': True}
AL = {'lazo': True, 'sinCorbata': True}; ALH = {**AL, 'happy': True}; ALW = {**AL, 'wide': True}; ALS = {**AL, 'sad': True}   # Alba
BK = {'back': True, 'angry': True}                      # la cara de atrás de Madame Dúplex (BANDEJA 2): lo que piensa de verdad
CP = {'spy': True, 'shades': True}                      # la Copia
NB = {'nombre': True}; NBH = {**NB, 'happy': True}; NBS = {**NB, 'sad': True}; NBW = {**NB, 'wide': True}   # Blas
AL_ = {'sash': True}; ALC = {'sash': True, 'happy': True}   # Don Próspero, de alcalde
TQ = {}; TQH = {'happy': True}; TQS = {'sad': True}; TQW = {'wide': True}; TQB = {'blush': True}   # Tequila
SCENES = [
 # PRÓLOGO · Ciudad Rejilla, jueves 18, las seis: la planta 100. La Copia en su mesa, con el clavel en su vaso y el agave al lado; encima de
 #   la mesa, la orden «Operación Tóner: copiar Almagre», sin firmar (como desde hace un mes). Blas, de pie, con su cuaderno.
 #   cien: el plano · entra: se abre el ascensor y sale DIRECCIÓN DE RESERVA: la Copia otra vez, más gris y más nítida, con el sello fresco
 #   (RESERVA · 9 FEB) · mesa: la Reserva va a la mesa y coge la orden (ya firmada: la firmó el 9, el día que Dirección estaba en Carnaval)
 #   · sello: la Reserva le pone a la Copia el sello DUPLICADO · EXPULSADA (lo mismo que le pasó a Ramiro) · llevar: la Copia coge el vaso
 #   del clavel · sale: se va por el ascensor; Blas, solo, mira el agave
 ('DNPRO', 1.0, [R('6:00', 'CIUDAD REJILLA · JUEVES', '#c8d0d8'), P(3.0, 'cien'),
   L('megafonia', 'Parte de incidencias: una.', 'megafonia', {}, k='parte'),
   L('megafonia', 'Dirección: dos.', 'megafonia', {}, k='dos', hold=.6), P(2.2, 'entra'),
   L('blas', 'Pregunta cuatrocientas cuarenta y cinco.', 'bajito', NB, k='p445'),
   L('blas', '¿Cuál es la de verdad?', 'bajito', NBW, k='cual', hold=.6),
   L('megafonia', 'Dirección de Reserva. Impresa el nueve de febrero, con Dirección de visita en Almagre.', 'megafonia', {}, k='reserva'),
   L('megafonia', 'Por si acaso.', 'megafonia', {}, k='porsiacaso'),
   L('reserva', 'Por si acaso.', 'copia', CP, k='eco1', hold=.6), P(1.6, 'mesa'),
   L('megafonia', 'Orden de servicio. Operación Tóner: copiar Almagre.', 'megafonia', {}, k='orden'),
   L('megafonia', 'Firmada el nueve de febrero. Por Dirección de Reserva.', 'megafonia', {}, k='firmada'),
   L('megafonia', 'Efecto: hoy. A las ocho.', 'megafonia', {}, k='efecto', hold=.6),
   L('copia', '...¿Por qué?', 'copia', CP, k='porque', hold=.5),
   L('reserva', '¿Por qué?', 'copia', CP, k='eco2', hold=.7),
   L('megafonia', 'No pueden constar dos Direcciones. Vale la compulsada más reciente.', 'megafonia', {}, k='regla'),
   L('megafonia', 'La otra, al archivo.', 'megafonia', {}, k='archivo', hold=.5), P(1.4, 'sello'),
   L('reserva', 'Duplicado. Expulsada.', 'copia', CP, k='expulsada', hold=.7), P(1.2),
   L('blas', 'Cuatrocientas cuarenta y seis. ¿Se puede llevar el clavel?', 'bajito', NB, k='p446'),
   L('megafonia', 'El clavel no consta.', 'megafonia', {}, k='noconsta', hold=.5), P(1.2, 'llevar'),
   L('blas', '...Entonces es suyo.', 'bajito', NBS, k='suyo', hold=.8), P(2.6, 'sale'), P(.8)]),
 # TÍTULOS · negro; la barra de luz de una fotocopiadora barre la pantalla y deja el título, como en «Desde Rejilla con amor»
 ('DNTTL', 0, [P(10.0)]),
 # ACTO I · EL ESTANQUE. Almagre, el parque, 7:55: niebla de primera hora. Ramiro flota dormido en el estanque, boca arriba, con el sombrero
 #   sobre la cara (como siempre). Por el sendero llega la Copia, del siete, chorreando (el agua le resbala) y con el vaso del clavel en las
 #   manos. estanque: el plano · llega: la Copia en la orilla · despierta: Ramiro se quita el sombrero · haz: por encima de los árboles, la
 #   banda de luz del Gran Escáner barre el cielo · plaza: a lo lejos, por el arco del parque, se ve la plaza: los vecinos se quedan quietos,
 #   en gris · sale: Ramiro sale del agua de un salto; los dos echan a correr
 ('DNEST', .8, [R('7:55', 'ALMAGRE · EL ESTANQUE', '#ffe08a'), P(2.8, 'estanque'), P(1.6, 'llega'),
   L('copia', 'Lagos.', 'copia', CP, k='lagos', hold=.5), P(.8, 'despierta'),
   L('ramiro', '...Lagos.', 'normal', {}, k='lagos2', hold=.6),
   L('copia', 'Me han copiado.', 'copia', CP, k='copiado', hold=.4),
   L('ramiro', 'Ya sabes lo que se siente.', 'normal', {}, k='sesiente', hold=.5),
   L('copia', '...¿Siempre duele?', 'copia', CP, k='duele', hold=.4),
   L('ramiro', 'La primera vez.', 'bajito', {}, k='primera', hold=.6), P(1.2, 'haz'),
   L('copia', 'Es la orden. Copiar Almagre. A las ocho.', 'copia', CP, k='orden', hold=.4), P(1.6, 'plaza'),
   L('ramiro', '...Son las ocho.', 'normal', W_, k='lasocho', hold=.4), P(2.2, 'sale')]),
 # ACTO II · LA PLAZA. Almagre, 8:00, sol. La plaza está llena de copias grises: un alcalde gris, un Teo gris, una Carmen gris… meten a los de
 #   verdad en cajas de ARCHIVO y las cargan en un camión gris de Sinergia («ARCHIVO GENERAL · REJILLA»), aparcado junto a la parada del siete.
 #   plaza: el plano general · gris1: una copia gris les corta el paso · patada: Ramiro le da una patada (cuac-fu) y la Copia, a su lado,
 #   DEVUELVE la misma patada a la copia de al lado: dos patadas a la vez · regadera: Ramiro coge la regadera de la parada y riega: ¡CHOF!; la
 #   Copia se mete bajo el chorro de la fuente (a ella el agua le resbala) y empuja copias grises al agua · avanzan: se abren paso hacia el
 #   camión, a patadas dobles y a agua · rosa: una Rosa gris («Este pan no consta.») y dos becarios grises suben una caja que tiembla al camión:
 #   ROSA MIJARES (ORIGINAL) · arranca: el camión arranca
 ('DNOCHO', .8, [R('8:00', 'ALMAGRE · PLAZA MAYOR', '#ffe08a'), P(2.4, 'plaza'),
   L('gris', 'Buenos días. Ustedes no constan.', 'megafonia', {}, k='gris1', hold=.3), P(2.4, 'patada'),
   L('copia', 'Lo que hace él.', 'copia', CP, k='hace', hold=.4), P(3.0, 'regadera'),
   L('gris', 'Una copia no se moja.', 'megafonia', {}, k='nosemoja'), P(.9, 'chof'),
   L('ramiro', '...Esta sí.', 'normal', {}, k='estasi', hold=.5),
   L('copia', 'Esta no.', 'copia', CP, k='estano', hold=.4), P(9.0, 'avanzan'),
   L('carmen', '¡Ramiro! ¡Se llevan a la gente en cajas!', 'grito', W_, k='cajas'), P(1.6, 'rosa'),
   L('gris', 'Este pan no consta.', 'megafonia', {}, k='pan', hold=.4), P(2.0, 'caja'),
   L('ramiro', '...Con Rosa, no.', 'bajito', A_, k='conrosa', hold=.6), P(2.4, 'arranca')]),
 # ACTO II (b) · EL CAMIÓN. El camión gris sale de la plaza por la calle Almagre; Ramiro corre y salta a la caja de carga; la Copia salta
 #   detrás. Encima de las cajas, dos becarios grises y un Ramiro gris (una copia de ataque). salta: Ramiro sube · pelea: cuac-fu en la caja
 #   del camión, en movimiento; la Copia devuelve cada golpe que recibe Ramiro, y el Ramiro gris devuelve los de Ramiro: un lío de golpes
 #   repetidos · charco: el camión pasa por un charco grande: Ramiro coge agua con el sombrero y se la echa al Ramiro gris: ¡CHOF! · freno: la
 #   Copia tira de la palanca del freno de mano; el camión derrapa y se para · abre: Ramiro abre la caja de Rosa · rosa: Rosa sale
 ('DNCAMION', .6, [P(3.0, 'salta'), P(9.0, 'pelea'),
   L('ramiro', '¡Deja de copiarme!', 'grito', A_, k='deja'),
   L('gris', '¡Deja de copiarme!', 'megafonia', {}, k='deja2', hold=.3), P(3.0, 'charco'), P(2.6, 'freno'),
   L('copia', 'Freno de mano. Lo he visto en un reglamento.', 'copia', CP, k='freno2', hold=.4), P(2.0, 'abre'), P(1.0, 'rosa'),
   L('rosa', 'Llegas tarde, Lagos.', 'normal', {}, k='tarde'),
   L('ramiro', 'Llego.', 'normal', H, k='llego', hold=.6),
   L('rosa', '...¿Y esta?', 'bajito', W_, k='yesta'),
   L('ramiro', 'Está con nosotros.', 'normal', {}, k='connosotros'),
   L('copia', 'Estoy con vosotros.', 'copia', CP, k='convosotros', hold=.7), P(1.2)]),
 # ACTO III · LA FUENTE Y EL TOQUE DE QUEDA. De vuelta en la plaza. Rosa abre la fuente nueva con la llave a tope: el agua moja la plaza
 #   entera y las copias grises se deshacen (¡CHOF!, ¡CHOF!); los de verdad salen de sus cajas. Pero la banda de luz pasa otra vez y se levantan
 #   más copias, más que antes. Los altavoces de la plaza: Don Próspero declara el toque de queda.
 ('DNFUENTE', .6, [P(1.6, 'grises'),
   L('rosa', 'La fuente nueva. Con la llave a tope moja la plaza entera.', 'bajito', {}, k='fuente'),
   L('ramiro', 'Ábrela.', 'normal', {}, k='abrela', hold=.4), P(1.2, 'abre'), P(3.4, 'chof'), P(1.6, 'aplauso'),
   L('carmen', '¡Se han ido!', 'grito', H, k='ido', hold=.4), P(1.4, 'haz'), P(2.2, 'otra'),
   L('ramiro', 'Imprime más deprisa que la fuente.', 'normal', T_, k='deprisa', hold=.4), P(1.0, 'altavoz'),
   L('prospero', 'Vecinos de Almagre. Toque de queda.', 'grito', AL_, k='toque'),
   L('prospero', 'Todo el mundo a la bóveda de A.L.M.A. Ya. Por favor. Gracias.', 'prisa', AL_, k='boveda', hold=.6), P(2.4, 'corren')]),
 # ACTO IV · LA BÓVEDA. El refugio de A.L.M.A., bajo tierra: los vecinos de Almagre apiñados, con mantas; Lina y Beige reparten agua; Botones
 #   cierra la compuerta. Tequila ha bajado una bandeja con vasos. bunker: el plano · compuerta: la compuerta se cierra · tetera: la Tetera pone
 #   la copiadora de juguete delante del espejo de bolsillo: ¡se atasca! · mira: todos miran a la Copia · decide: «Yo me atasco» · van: Ramiro
 #   y la Copia salen por la compuerta
 ('DNBOVEDA', .8, [R('8:30', 'BÓVEDA DE A.L.M.A.', '#9fd3ff', 2.0), P(2.4, 'bunker'),
   L('lina', 'Agua para todos. Del manantial. Nada de Rejilla.', 'normal', {}, k='agua'),
   L('beige', 'Compuerta cerrada. Aquí no entra ni una fotocopia.', 'normal', {}, k='compuerta', hold=.4), P(1.0, 'cierra'),
   L('tequila', 'Aquella mañana, Almagre entero bajó a la bóveda. Hasta mi bar.', 'lento', TQ, k='narra1', hold=.4),
   L('rosa', 'Las imprime el Gran Escáner. Y el escáner obedece a quien firmó.', 'normal', {}, k='obedece'),
   L('ramiro', 'A su copia.', 'normal', {}, k='sucopia', hold=.5), P(1.0, 'tetera'),
   L('tetera', 'Una fotocopiadora que se ve en un espejo, se atasca.', 'tecnico', {}, k='regla1'),
   L('tetera', 'Y cuando el original se atasca, sus copias se quedan en blanco.', 'tecnico', {}, k='regla2', hold=.6), P(1.4, 'mira'),
   L('copia', '...Yo soy su original.', 'copia', CP, k='original', hold=.8),
   L('ramiro', 'Tendrías que atascarte.', 'bajito', {}, k='atascarte'),
   L('copia', '¿Y luego?', 'copia', CP, k='luego', hold=.4),
   L('tetera', 'Luego... no lo sé.', 'tecnico', S_, k='nolose', hold=.8), P(1.2),
   L('copia', 'Yo me atasco.', 'copia', CP, k='yomeatasco', hold=1.0), P(1.0, 'van'),
   L('rosa', 'Volved los dos.', 'bajito', S_, k='volved', hold=.7), P(1.4)]),
 # ACTO V · REJILLA. El siete, a toda prisa, con Ramiro y la Copia sentados juntos (el clavel en sus rodillas); el arco del vestíbulo pita dos
 #   veces. Dentro, la copiadora del vestíbulo (el arco) imprime enemigos: Ramiros grises, copias de ataque, uno detrás de otro. siete: el
 #   autobús · arco: el arco pita (EXPULSADO · EXPULSADA) · imprime: del arco salen copias de ataque · pelea: Ramiro y la Copia, espalda con
 #   espalda, a patadas dobles en el vestíbulo; pero salen más · rodean: los tienen rodeados contra el mostrador
 ('DNREJ', .8, [P(2.6, 'siete'),
   L('ramiro', '¿Por qué me ayudas?', 'bajito', {}, k='porque'),
   L('copia', '...¿Por qué?', 'copia', CP, k='eco5', hold=.9),
   L('copia', 'Carmen me dio un clavel.', 'copia', CP, k='clavel', hold=.5),
   L('ramiro', 'A todos nos da uno.', 'bajito', H, k='atodos', hold=.6),
   L('copia', 'Se riega cuando llueve.', 'copia', CP, k='riega', hold=.4),
   L('ramiro', 'En Rejilla llueve siempre.', 'bajito', {}, k='siempre', hold=.8), P(2.4, 'arco'),
   L('megafonia', 'Visitas no autorizadas: dos. Imprimiendo seguridad.', 'megafonia', {}, k='seguridad', hold=.4), P(3.0, 'imprime'),
   L('ramiro', 'Espalda con espalda.', 'normal', A_, k='espalda'),
   L('copia', 'Espalda con espalda.', 'copia', CP, k='espalda2', hold=.4), P(10.0, 'pelea'), P(3.0, 'rodean'),
   L('ramiro', '...Son demasiados.', 'normal', T_, k='demasiados', hold=.6), P(1.0)]),
 # ACTO V (b) · LOS BECARIOS. En las escaleras y en las pasarelas del vestíbulo, tres mil becarios miran. La megafonía anuncia la fase dos: copiar
 #   también la plantilla, y los originales, al archivo. Es la última gota. Blas da un paso. Los becarios se acuerdan de los días sin Dirección
 #   y de los aviones de papel (inserto: un avión de papel con «Desde Rejilla, con amor»). fase: la megafonía · recuerdan: los aviones ·
 #   aviones: tres mil aviones de papel cruzan el vestíbulo y distraen a las copias · ventanas: los becarios despegan la esquina del plástico
 #   de todas las ventanas (todo lo plastificado tiene una esquina): entra la lluvia de Rejilla y las copias de papel se deshacen · camino: abren
 #   un pasillo hasta el ascensor del tejado
 ('DNBECAS', .6, [P(1.4, 'miran'),
   L('megafonia', 'Fase dos. Copiar plantilla. Los originales, al archivo.', 'megafonia', {}, k='fase', hold=.7), P(1.2, 'murmullo'),
   L('blas', 'Pregunta cuatrocientas cuarenta y siete.', 'bajito', NB, k='p447'),
   L('blas', '¿Por qué tenemos que copiar Almagre?', 'normal', NBW, k='porquecopiar', hold=.5),
   L('megafonia', 'Para que nada cambie.', 'megafonia', {}, k='nada', hold=.8), P(1.6, 'recuerdan'),
   L('becario', 'Cuando no había Dirección, fichábamos igual.', 'bajito', {}, k='fichabamos'),
   L('becario', 'Y nos llegaban aviones de papel.', 'bajito', H, k='aviones1', hold=.5),
   L('blas', '...A mí me ha cambiado una torrija.', 'normal', NBH, k='torrija', hold=.7), P(4.0, 'aviones'),
   L('blas', '¡Las esquinas!', 'grito', NBW, k='esquinas', hold=.3), P(3.6, 'ventanas'), P(4.0, 'llueve'), P(7.0, 'luchan'),
   L('ramiro', 'En Rejilla llueve siempre.', 'normal', H, k='llueve2', hold=.5),
   L('blas', 'Cuatrocientas cuarenta y ocho. ¿Suben al tejado?', 'bajito', NB, k='p448'),
   L('ramiro', 'A atascarnos.', 'normal', {}, k='atascarnos', hold=.6), P(3.0, 'camino')]),
 # ACTO VI · EL TEJADO. El Gran Escáner encendido: COPIANDO ALMAGRE 64 %, y en la consola, la Reserva. Detrás de Ramiro y la Copia suben los
 #   becarios por la escalera. tejado: el plano · patada: Ramiro le da una patada a la consola y la Reserva se la devuelve: Ramiro, al suelo ·
 #   frente: la Copia se pone delante de la Reserva: se copian la una a la otra y se quedan quietas · espejo: Ramiro saca el espejo de bolsillo
 #   · mira: la Copia se mira: ATASCO DE PAPEL · BANDEJA 2; la Reserva se queda en blanco; el escáner, en el 99 %: ¡PFFFT! · folios: en Almagre,
 #   las copias grises se quedan en blanco y caen como folios; en la bóveda, la compuerta se abre
 ('DNTEJ', .6, [P(2.0, 'tejado'),
   L('megafonia', 'Copiando Almagre: sesenta y cuatro por ciento.', 'megafonia', {}, k='pct64', hold=.4),
   L('ramiro', 'Apaga eso.', 'normal', A_, k='apaga'),
   L('reserva', 'Apaga eso.', 'copia', CP, k='eco3', hold=.4), P(3.4, 'patada'),
   L('ramiro', 'Hace todo lo que yo hago.', 'normal', T_, k='todo', hold=.5),
   L('copia', 'Lo que hacía yo.', 'copia', CP, k='hacia', hold=.6), P(3.2, 'frente'),
   L('megafonia', 'Ochenta y ocho por ciento.', 'megafonia', {}, k='pct88', hold=.4),
   L('ramiro', '¿Lista?', 'bajito', {}, k='lista'),
   L('copia', '...No.', 'copia', CP, k='no', hold=.5),
   L('ramiro', 'Yo tampoco.', 'bajito', {}, k='tampoco', hold=.7), P(1.4, 'espejo'), P(3.6, 'mira'),
   L('megafonia', 'Noventa y nueve... Atasco de papel. Bandeja dos.', 'megafonia', {}, k='pct99', hold=.6), P(1.6, 'folios'),
   L('tequila', 'Aquel jueves llovieron folios en Almagre.', 'lento', TQ, k='narra3'),
   L('tequila', 'En blanco. Todos.', 'lento', TQ, k='narra4', hold=.8), P(1.2)]),
 # ACTO VI (b) · YA ESTÁ. El tejado, después: la Copia, atascada, tartamudea; la Reserva es una cartulina en blanco; los becarios llenan el
 #   tejado. Ramiro tapa el espejo con su sombrero. tapa: el sombrero · vuelve: la Copia se queda quieta y vuelve en sí
 ('DNYA', .6, [P(3.0, 'atasco'), L('ramiro', 'Ya está.', 'bajito', {}, k='yaesta', hold=.6), P(1.0, 'tapa'),
   L('copia', '...Ya está.', 'copia', CP, k='eco4', hold=.9), P(1.6, 'vuelve'),
   L('copia', '...Cuac.', 'copia', CP, k='cuac', hold=.8),
   L('ramiro', 'Casi.', 'normal', H, k='casi', hold=.9), P(1.8)]),
 # ACTO VII · LA SALIDA. Rejilla, por la tarde, bajo la lluvia: los becarios salen de la Torre en fila, con sus cajas de cartón y sus paraguas
 #   (como salieron Lina y Fermín), hacia la parada del siete. La Copia, la última, con el clavel en su vaso y el agave. Blas lleva la bandeja
 #   con la Reserva en blanco («para apuntar preguntas»). salida: el plano · fila: la fila hasta la parada · siete: el siete, lleno ·
 #   vacia: la Torre vacía, con las luces apagándose planta a planta
 ('DNSALIDA', .8, [R('18:00', 'CIUDAD REJILLA', '#c8d0d8'), P(2.8, 'salida'),
   L('megafonia', 'Parte de cierre. Proyectos: ninguno.', 'megafonia', {}, k='proyectos'),
   L('megafonia', 'Plantilla: ninguna. Presupuesto: ninguno.', 'megafonia', {}, k='plantilla', hold=.5), P(1.6, 'fila'),
   L('blas', 'Cuatrocientas cuarenta y nueve. ¿Y usted, se queda?', 'bajito', NB, k='p449'),
   L('copia', '...Me han invitado.', 'copia', CP, k='invitado', hold=.7), P(1.8, 'siete'), P(2.4, 'vacia'),
   L('megafonia', '...Dirección: ninguna.', 'megafonia', {}, k='ninguna', hold=1.2), P(2.4)]),
 # EPÍLOGO · ALMAGRE, viernes por la mañana. La calle de la imprenta (la calle Almagre moderna, la de «De molde»): los becarios descargan sus
 #   cajas en los bajos vacíos; uno pinta un cartel. Después, el Bar Tequila: la Copia en un taburete, con su clavel en la barra; Ramiro a su
 #   lado. imprenta: el plano · bar: el bar · vaso: Tequila desliza dos vasos · orden: la Copia saca la orden y la reescribe (inserto: COPIAR
 #   ALMAGRE: LAS TORRIJAS) · firma: la firma · ultima: Rejilla, la planta 100, vacía, con la lluvia en el ventanal
 ('DNEPI', .8, [R('9:00', 'ALMAGRE · CALLE DE LA IMPRENTA', '#ffe08a'), P(2.8, 'imprenta'),
   L('prospero', 'Hay bajos libres en la calle de la imprenta. Para todos.', 'normal', ALC, k='bajos'),
   L('blas', 'Cuatrocientas cincuenta. ¿Qué construimos?', 'normal', NBH, k='p450'),
   L('rosa', 'Lo que queráis. Aquí se puede.', 'normal', H, k='queráis', hold=.6), P(1.6, 'bar'),
   L('tequila', '¿Qué va a ser?', 'lento', TQ, k='quesera'),
   L('ramiro', 'Un vaso. Con gas.', 'normal', {}, k='congas'),
   L('copia', '...Un vaso. Con gas.', 'copia', CP, k='congas2', hold=.4), P(1.4, 'vaso'), P(1.0, 'orden'),
   L('tequila', '¿Eso es una orden?', 'lento', TQW, k='esorden'),
   L('copia', 'Es una receta.', 'copia', CP, k='receta', hold=.6), P(1.2, 'firma'),
   L('ramiro', 'Bienvenida a Almagre.', 'bajito', H, k='bienvenida', hold=.8), P(2.0, 'ultima'),
   L('megafonia', 'Parte de incidencias: ninguna.', 'megafonia', {}, k='parte', hold=.6),
   L('megafonia', '...Nadie.', 'megafonia', {}, k='nadie', hold=1.2), P(2.6)]),
 # CARTEL · la fachada del Bar Tequila, de noche: el neón cambia a «RAMIRO LAGOS VOLVERÁ», y debajo, más pequeño, «(con copia)»; y abajo,
 #   «FIN DE LA SEGUNDA TEMPORADA»
 ('DNCAR', 0, [P(13.0)]),
]
def main():
    t, out, dl, lab, rows = 0.0, [], [], [], []
    for name, lead, items in SCENES:
        S = {'A': round(t, 2)}; t += lead
        for it in items:
            if it[0] == 'L':
                _, who, txt, mood, face, hold, gap, k = it
                if who == 'ramiro': face = {'spy': True, **face}   # su retrato, con la gabardina y la fedora (para que no se confunda con el de la Copia más que lo justo)
                d = {'t': round(t, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
                if k: S[k] = round(t, 2)
                w = tw(txt, mood); dl.append(d); rows.append(f'{t:7.2f}  {name:5} {who:10} {txt}')
                if k: S[k + 'E'] = round(t + w + hold, 2)
                t += w + hold + gap
            elif it[0] == 'P':
                if it[2]: S[it[2]] = round(t, 2); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': S[it[1]] = round(t, 2)
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S['END'] = round(t, 2); out.append((name, S)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   DR. NO CONSTA · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena DN* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

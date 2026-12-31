"""Las desventuras de SKI · Capítulo 10 «Hace frío» (segundo de la segunda temporada) · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción) y marcas. Las líneas se colocan una tras otra según lo que tarda
en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep), así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos.
Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz):
 · `ski` · `grimr`: la máscara · `pliego`: el cofre escribano · `amarra`: doña Amarra, la capataz · `boya`: la morsita · `candil`: el farero · `borrego`: el tendero
 · `morsa` y `morsa2`: dos morsas cualesquiera (una pregunta, la otra contesta). Brusca, la pelusa, la lumbre y la Señora no hablan.
LA LUMBRE vive de conversación: lumbreSK(t) (src/05_base.js) dice cómo está de grande. Sube un poco CADA vez que Grímr dice «Hace frío».
J(...): una línea que suena A LA VEZ que la anterior; se pinta en el lado contrario.
MD('k', 'principio de la frase'), justo detrás de una línea, marca el instante en que ya se ha escrito ese principio.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'capataz': 16, 'tirita': 19, 'farero': 13, 'cria': 26, 'cuenta': 18, 'abuela': 14, 'pedante': 20, 'viejo': 12, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'seco': 18}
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
def R(big, small, col='#e8eef8', dur=3.0): return ('R', big, small, col, dur)
def S(txt, mood='normal', face=None, k=None, hold=.35, gap=.4): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.6, gap=.5, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}
def PL(txt, mood='pedante', k=None, hold=.4, gap=.4): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
def AM(txt, k=None, hold=.45, gap=.4, mood='capataz'): return L('amarra', txt, mood, {}, hold=hold, gap=gap, k=k)
def BY(txt, k=None, hold=.4, gap=.35, mood='cria'): return L('boya', txt, mood, {}, hold=hold, gap=gap, k=k)
def CA(txt, k=None, hold=.4, gap=.4, mood='farero'): return L('candil', txt, mood, {}, hold=hold, gap=gap, k=k)
def BO(txt, k=None, hold=.45, gap=.4, mood='tirita'): return L('borrego', txt, mood, {}, hold=hold, gap=gap, k=k)
def M1(txt, k=None, hold=.4, gap=.3, mood='capataz'): return L('morsa', txt, mood, {}, hold=hold, gap=gap, k=k)
def M2(txt, k=None, hold=.5, gap=.4, mood='capataz'): return L('morsa2', txt, mood, {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · CABECERA ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · EN TRES ==============================
 # tunel: el túnel de colores; caen en fila, muy dignos: SKI (de brazos cruzados), Brusca con la pelusa en el lomo, Pliego
 # plof: ¡PLOF! nieve en toda la pantalla · agujeros: plano desde arriba: cuatro agujeros en fila, cada uno con la forma del que ha caído: SKI, cabra, cofre y uno diminuto
 #   (grimr «Metros.» sale de dentro del agujero de SKI) · sale: una mano, la otra: SKI trepa fuera; ventisca; muy lejos, una luz que da vueltas
 # mira: Grímr mira la nieve, el viento; Pliego con la lengua tiesa · para: EL VIENTO SE PARA: SKI deja de sacudirse; Pliego cierra la tapa despacio; Brusca deja de masticar
 ('SKNVE', 0.0, [P(2.8, 'tunel'),
   G('Aviso.', k='aviso', hold=.4, gap=.3),
   S('¿De qué?', 'normal', {}, k='deque', hold=.2, gap=.3),
   G('Suelo. En tres.', k='suelo', hold=.4),
   S('¿Ves? Así da gusto. ¿Tres qué?', 'normal', {}, k='tresque', hold=.25, gap=.1), P(1.5, 'plof'), P(2.4, 'agujeros'),
   G('Metros.', k='metros', hold=.8), P(3.4, 'sale'),
   S('A ver. ¿Qué hay?', 'normal', {}, k='quehay'),
   G('Peligro.', k='peligro'),
   S('¿Cuál?', 'normal', {}, k='cual'),
   G('Todavía no.', k='todavia', hold=.7),
   S('¿Cómo que todavía no?', 'normal', ALR, k='comoque'), P(1.8, 'mira'),
   G('...Hace frío.', k='frio1', hold=.6, gap=.2), P(2.6, 'para'),
   S('¿Qué has dicho?', 'bajito', ALR, k='quehas'),
   G('Hace frío.', k='frio2', hold=.8),
   S('La última vez que dijiste eso había nueve señores en una balda.', 'normal', {}, k='nueve'),
   G('Hoy es por el frío.', k='hoyes', hold=.7),
   S('Ya.', 'normal', SAR, k='ya', hold=.8), P(.8)]),
 # ============================== 2 · FRÍO HACE ==============================
 # muelle: el muelle entero: faroles, cajas, grúas con carámbanos, morsas descargando un barco que no se mueve · cruce1: dos morsas se cruzan con un fardo al hombro
 # cruce2: otras dos · mirag: la cámara se queda en la máscara: las runas se mueven: Grímr mira a las morsas · baja: doña Amarra baja de una caja; el suelo se queja
 # asienten: las morsas asienten a la vez, sin decir nada
 # ARRIBA: todo el muelle levanta la cabeza a la vez y mira ARRIBA, por detrás de SKI; un segundo; todas al suelo; a una se le cae la gorra al quitársela. SKI no lo ve: bizquea hacia la máscara
 # aleta: una aleta enorme le tapa la boca, el gorro y media cara a Boya · firma: la mano derecha, la de éter, tarda en cerrarse sobre la pluma: tink · tink: se la mira, la sacude
 ('SKMUL', 0.2, [P(4.4, 'muelle'), P(1.2, 'cruce1'),
   M1('Hace frío.', k='h1'), M2('Frío hace.', k='c1'), P(1.4, 'cruce2'),
   M1('Hace frío.', k='h2'), M2('Frío hace.', k='c2', hold=.7),
   S('Están todos metidos.', 'bajito', ALR, k='metidos'),
   PL('¿En qué?', 'bajito', k='enque'),
   S('Eso quiero saber.', 'bajito', {}, k='saber'), P(2.4, 'mirag'), P(2.6, 'baja'),
   AM('¿Sabe hablar?', k='hablar'),
   S('...¿Es una pregunta con trampa?', 'normal', {}, k='pregunta'),
   PL('Sabe. No sabe parar.', k='sabe'),
   AM('El Faro Nuevo se apagó. Sin él, los barcos no ven el puerto. Hay que llevar la lumbre del Viejo al Nuevo.', k='faro'),
   S('¿Y no puede llevarla uno de ustedes?', 'normal', {}, k='ustedes'),
   AM('No somos de hablar.', k='nosomos', hold=.6), P(2.0, 'asienten'),
   S('Coger una lumbre, andar y dejarla. ¿Dónde está la trampa?', 'normal', {}, k='trampa', gap=.2), P(3.6, 'arriba'),
   S('¿Lo ves? Gente clara. No como tú.', 'normal', SAR, k='clara', gap=.2),
   BY('¡Hay una tr...!', k='hayuna', hold=.1, gap=.1), P(1.8, 'aleta'),
   AM('No hay trampa.', k='notrampa', hold=.8),
   PL('Llevar la lumbre de un faro al otro. Encendida. Un arenque.', k='contrato'),
   S('¿Solo uno?', 'normal', {}, k='solouno'),
   AM('Es grande.', k='grande', hold=.7),
   S('Si cobro, cumplo.', 'normal', {}, k='cumplo'), P(2.4, 'firma'), P(2.2, 'tink')]),
 # ============================== 3 · CANDIL ==============================
 # faro: el Faro Viejo por dentro: cristales con hielo, escalera de caracol, la estufa, y en el centro la lumbre en su farol
 # duerme1: Candil se ha dormido de pie; la lumbre baja · mirada: SKI mira la lumbre, mira a Pliego · duerme2: dormido otra vez; la lumbre baja; SKI se agacha
 # sube: la lumbre sube de golpe y le chamusca la capucha · todos: todos miran a SKI
 # coge: SKI coge el farol con la derecha: tink: no nota nada · cambia: se lo pasa a la IZQUIERDA y se queda quieto: está caliente (no se comenta; ya no cambia de mano)
 # duerme3: dormido; un ronquido
 ('SKCAN', 0.2, [P(3.6, 'faro'),
   CA('Lo principal es que no se aba...', k='principal', hold=.1, gap=0), P(2.2, 'duerme1'),
   S('¿Oiga?', 'normal', {}, k='oiga'),
   CA('...burra. Que no se aburra.', k='aburra'),
   S('¿Y qué come?', 'normal', {}, k='quecome'),
   CA('Conversación.', k='conversacion', hold=.7), P(1.8, 'mirada'),
   S('A ver si lo entiendo. Me pagan por hablar.', 'normal', RIS, k='pagan'),
   PL('Tenía que pasar.', k='pasar'),
   CA('Diecinueve años llevo yo dándole charla. Ya no me queda nada que con...', k='diecinueve', hold=.1, gap=0), P(1.8, 'duerme2'),
   S('Hola. Un cofre entra en una taberna.', 'normal', {}, k='hola', hold=.2, gap=.1), P(2.0, 'sube'),
   S('¡Le gusta! ¡Por fin alguien!', 'normal', RIS, k='legusta'),
   CA('...tarle. ¿Es usted de conversación fácil?', k='facil'), P(1.6, 'todos'),
   G('Sí.', k='si', hold=.7),
   G('¿Cómo se empieza?', k='empieza', hold=.7),
   S('¿El qué?', 'normal', {}, k='elque', hold=.2),
   G('Una conversación.', k='una', hold=.7),
   S('Y yo qué sé. Yo no empiezo. Yo sigo. ¿Usted cómo empieza?', 'normal', {}, k='yosigo'),
   CA('Por el tiempo. Se dice qué tiempo hace. Y el otro contesta.', k='tiempo', hold=.7),
   G('Se anota.', k='seanota', hold=.9), P(2.4, 'coge'), P(3.4, 'cambia'),
   CA('Y otra cosa. Al encenderla allí, cuando la luz le dé a la Se...', k='otracosa', hold=.1, gap=0), P(1.6, 'duerme3'),
   S('¿A la qué?', 'normal', {}, k='alaque', hold=.6), P(1.6, 'ronca'),
   S('Será a la sirena.', 'normal', {}, k='sirena'), P(.8)]),
 # ============================== 4 · NO TE HABLO ==============================
 # hielo: general de la bahía: barcos enormes tumbados en el hielo, las velas tiesas; en medio, muy pequeño, un círculo ámbar que anda (SKI con el farol)
 # salta: la lumbre da un saltito con el «Hace frío» de Grímr; Brusca lo ve · ofendido: SKI anda muy ofendido y muy callado; viento
 # apaga: la lumbre baja y el COLOR SE VA del plano: la cabra, Pliego, la capa · calla: SKI aprieta los labios (los hombros) · bronca: la lumbre sube, feliz
 # vela: una vela helada se parte encima · carambano: un carámbano como un remo le da en el hombro derecho: CLINC: se rompe el carámbano · nudillos: SKI se da en el hombro: tink, tink
 # arrima: arrima el hombro a la lumbre: se ablanda; lo aparta: tink; otra vez, porque hace gracia
 ('SKHIE', 0.0, [P(5.0, 'hielo'),
   S('...y entonces la seta me dice que el alquiler no incluye el sombrero.', 'normal', RIS, k='seta', hold=.8),
   G('Hace frío.', k='frio3', hold=.5), P(1.8, 'salta'),
   S('Ya estamos. ¿Qué pasa?', 'normal', SAR, k='yaestamos'),
   G('Frío.', k='frio'),
   S('¿Dónde?', 'normal', {}, k='donde'),
   G('En general.', k='general', hold=.7),
   S('Muy bien. Pues no te hablo.', 'normal', SAR, k='nohablo'), P(4.0, 'ofendido'), P(4.4, 'apaga'),
   PL('La lumbre.', k='lalumbre'),
   S('No le hablo a nadie.', 'normal', {}, k='anadie'),
   PL('El contrato.', k='elcontrato'), P(2.4, 'calla'),
   S('¡Es que siempre hace lo mismo! ¡Le preguntas y te dice que hace frío! ¡Nueve señores en una balda, y hacía frío!', 'prisa', {}, k='bronca'), P(1.4, 'feliz'),
   S('¡Y un pasillo que no se acababa! ¡Y hacía frío!', 'prisa', {}, k='pasillo', hold=.2, gap=.1), P(1.4, 'vela'), P(2.2, 'carambano'), P(2.6, 'nudillos'),
   S('¿Por qué suena?', 'normal', {}, k='suena'),
   G('El éter se endurece. Con el frío.', k='endurece', hold=.7),
   S('¿¡Y no me lo podías haber dicho!?', 'grito', {}, k='podias'),
   G('Te lo he dicho tres veces.', k='tres'),
   S('¿Cuándo?', 'normal', {}, k='cuando'),
   G('Hace frío.', k='frio4', hold=.6),
   S('...Cuatro.', 'normal', {}, k='cuatro', hold=.7), P(5.0, 'arrima')]),
 # ============================== 5 · EL ABRIGO ==============================
 # tienda: por fuera: un barco volcado con una puerta en el casco y un cartel: ABRIGOS · dentro: cientos de abrigos blancos, un espejo de cuerpo entero y Borrego, esquilado, temblando entero
 # conocido: Borrego mira los abrigos y se le humedecen los ojos · espejo: SKI ve el espejo; en el espejo, la máscara; se le ocurre algo · monta: el farol en una silla, apuntando al cristal; otra silla; se sienta
 # niega: Borrego mira a SKI, a Pliego; Pliego niega con la tapa: no pregunte · cerca: SKI, muy cerca del cristal · golpe: un golpe en la mesita: se cae el farol y lo coge al vuelo CON LA IZQUIERDA
 # prueba: Borrego le sujeta el abrigo por delante: en el espejo, SKI tapado del cuello a los pies, sin una mancha negra: una persona cualquiera (un segundo entero; SKI no lo ve: mira la máscara)
 # manga: Pliego abre la tapa, la cierra; Brusca se come una manga · tablones: por la ventanilla, dos morsas pasan con tablones y clavos; miran arriba; aprietan el paso
 ('SKAGB', 0.2, [P(2.8, 'tienda'), P(2.4, 'dentro'),
   BO('Pa-pase, pase. Lana buena. La mejor.', k='pase'),
   S('¿De dónde la saca?', 'normal', {}, k='saca'), P(1.8, 'conocido'),
   BO('...De un conocido.', k='conocidoL', hold=.8), P(2.2, 'espejo'), P(3.2, 'monta'),
   S('Muy bien. Aquí nadie se va hasta que me lo cuentes.', 'normal', {}, k='nadie'), P(2.4, 'niega'),
   S('¿Qué me estás ocultando?', 'normal', {}, k='ocultando'),
   G('Nada.', k='nada'),
   S('¿Qué hay debajo del puerto?', 'normal', {}, k='debajo'),
   G('Nieve.', k='nieve', gap=.3),
   S('¿Y debajo?', 'normal', {}, k='debajo2', hold=.2, gap=.3),
   G('Hielo.', k='hielo', gap=.3),
   S('¿Y debajo?', 'normal', {}, k='debajo3', hold=.2, gap=.3),
   G('Agua.', k='agua', gap=.3), P(1.6, 'cerca'),
   S('¿Y... debajo?', 'bajito', {}, k='debajo4', hold=.5, gap=1.6),
   G('Peces.', k='peces', hold=.6, gap=.3),
   S('¡Peces! ¡Ahora sale lo de los peces!', 'grito', {}, k='pecesS', hold=.3, gap=.1), P(1.8, 'golpe'),
   BO('Le queda mu-muy bien.', k='lequeda'),
   S('¿El qué?', 'normal', {}, k='elque', hold=.2), P(1.0, 'prueba'),
   BO('Esto. Pru-pruébeselo.', k='esto', hold=1.0),
   S('No, gracias. No tengo frío.', 'normal', {}, k='nofrio', hold=.8), P(3.0, 'manga'), P(3.0, 'tablones'),
   S('...y le digo: señora, eso no es una maleta, es mi abogado.', 'normal', RIS, k='maleta', hold=.5),
   J(G('No has preguntado por encima.', k='encima', hold=.8)), P(.8)]),
 # ============================== 6 · LOS TEJADOS ==============================
 # tejados: el pueblo: casitas muy bajas; las chimeneas echan humo a la altura de la rodilla; SKI se sienta en una · claraboya: Boya sale por una claraboya
 # golpe: Boya mira hacia arriba; se le escapa; se tapa los ojos con el gorro · barco: en la bahía, muy lejos, un barco negro con el palo torcido y una lucecita; SKI lo mira
 # ventanas: una por una se cierran las contraventanas; martillazos · cortina: doña Amarra en una ventana abre la boca... y echa la cortina · ojos: SKI levanta despacio los ojos hacia la máscara
 ('SKTJD', 0.2, [P(4.0, 'tejados'),
   S('Qué casas más pequeñas.', 'normal', {}, k='casas'), P(1.2, 'claraboya'),
   BY('Es el tejado.', k='tejado'),
   S('¿Y el resto?', 'normal', {}, k='resto'),
   BY('Debajo. Del invierno pasado.', k='debajo'),
   S('Nieva mucho.', 'normal', {}, k='nieva'),
   BY('...Sí. Nieva de golpe.', k='degolpe'), P(2.2, 'golpe'), P(2.8, 'barco'),
   BY('Mi padre está en ese. El del palo torcido. Dice que en cuanto vea la luz, viene andando.', k='padre', hold=.6),
   S('¿Y cuánto lleva?', 'normal', {}, k='cuanto'),
   BY('Un invierno.', k='inv', hold=.9), P(4.0, 'ventanas'), P(3.0, 'cortina'),
   BY('Yo he prometido no decirle una cosa.', k='prometido'),
   S('¿Qué cosa?', 'normal', {}, k='quecosa'),
   BY('...Que hace frío.', k='quefrio', hold=.6), P(2.4, 'ojos'),
   S('Has metido hasta a la niña.', 'bajito', {}, k='nina'),
   G('No.', k='no', hold=.8), P(.6)]),
 # ============================== 7 · EL FARO NUEVO ==============================
 # linterna: lo alto del Faro Nuevo: la lente enorme, apagada, con telarañas de hielo; llegan sin aire; la lumbre es un punto · punto: silencio; la lumbre tiembla
 # salto: LA LUMBRE DA UN SALTO con el «Hace frío» de Grímr; SKI la mira; mira la máscara; casi lo entiende · vuelca: Boya: ¡Ahora!; SKI vuelca la brasa en la lente; una chispa · luz: LA LUZ
 # barre: el rayo barre la bahía: donde toca, hay color; barco a barco se enciende una lucecita que contesta; Boya no dice nada
 # sello: CUMPLIDO · rescoldo: en el farol queda un rescoldo; SKI se calienta la mano izquierda · pueblo: el rayo pasa por el pueblo, tejado por tejado, y sube
 # senora: LA SEÑORA, entera, de golpe: una ola de nieve parada en el aire · gota: una gota · gota2: otra vuelta, otra gota, crec
 # vuelve: SKI se calla (es la primera vez que le llama por su nombre) y se vuelve hacia la ventana · paso: abajo, el paso: dos portones de barco y las morsas empujando; no se cierran
 # viene: del barco del palo torcido sale una lucecita: viene andando · piensa: SKI mira el rescoldo; se da con los nudillos en la mano: blanda · da: le da el farol a Boya
 # abierta: la mano izquierda se queda abierta, sin el farol
 ('SKFAR', 0.2, [P(3.8, 'linterna'),
   S('No... me queda... nada que contar.', 'pensar', {}, k='nada', hold=.4), P(3.0, 'punto'),
   G('Hace frío.', k='frio5', hold=.3, gap=.1), P(2.6, 'salto'),
   BY('¡Ahora!', k='ahora', hold=.2, gap=.1), P(1.8, 'vuelca'), P(3.0, 'luz'), P(9.0, 'barre'),
   PL('Lumbre entregada. Encendida. Cumplido.', k='entregada'), P(1.2, 'sello'), P(2.6, 'rescoldo'), P(3.2, 'pueblo'), P(4.6, 'senora'), P(1.4, 'gota'),
   G('Peligro.', k='peligro'),
   S('Ya. Hace frío.', 'normal', SAR, k='yafrio'),
   G('No.', k='no'),
   S('¿No? Vaya. ¿Y qué es esta vez?', 'normal', SAR, k='estavez'),
   G('Avalancha.', k='avalancha'),
   S('Avalancha. Con el frío que hace.', 'normal', RIS, k='conelfrio', hold=.3, gap=.2), P(2.0, 'gota2'),
   G('SKI.', k='ski', hold=1.0), P(2.6, 'vuelve'),
   S('...¿Esa es la Señora?', 'bajito', ALR, k='esaes'),
   BY('Cuando se enciende la luz, se despierta. Por eso no quiere venir nadie.', k='despierta'),
   S('¿¡Y tú!? ¿¡Por qué no me lo has dicho tú!?', 'grito', {}, k='ytu'),
   G('Preguntaste por debajo.', k='pordebajo', hold=.8), P(3.0, 'paso'),
   PL('El contrato está cumplido. Podemos irnos.', k='irnos'),
   G('Puedo saltar ya.', k='saltar', hold=.7), P(3.0, 'viene'),
   BY('Si se apaga la luz, se pierde.', k='pierde', hold=.7), P(4.0, 'piensa'), P(1.6, 'da'),
   S('Háblale. De lo que sea. Que no se aburra.', 'normal', {}, k='hablale'),
   BY('¿Y usted? Se va a quedar frío.', k='quedar'),
   S('De eso se trata.', 'normal', {}, k='deeso', hold=.5), P(1.8, 'abierta')]),
 # ============================== 8 · NO SOY UN TRINEO ==============================
 # baja: SKI, Brusca y la pelusa (ya es una bola de un metro) encima de Pliego, ladera abajo, a toda velocidad · despierta: detrás, la Señora se despierta: la cornisa se parte
 # salto: una rampa, un tejado, por el aire · borrego: Borrego corre con un abrigo en alto · nieve: SKI se echa nieve encima: tink (brazo), tink (pierna), tink (pie) · llega: el paso, delante
 ('SKTIN', 0.0, [P(2.2, 'baja'),
   PL('¡NO SOY UN TRINEO!', 'grito', k='trineo', hold=.3),
   S('¡NO PONE LO CONTRARIO!', 'grito', {}, k='contrario', hold=.3),
   PL('¡PUES LO VOY A PONER!', 'grito', k='poner', hold=.3), P(3.6, 'despierta'), P(3.0, 'salto'), P(.8, 'borrego'),
   BO('¿¡SE-SEGURO QUE NO QUIERE UNO!?', k='seguro', mood='grito', hold=.3),
   S('¡NO ME ABRIGUE!', 'grito', {}, k='noabrigue', hold=.4), P(4.4, 'nieve'), P(3.0, 'llega')]),
 # ============================== 9 · LA ESPALDA ==============================
 # portones: el paso: dos portones de barco abiertos un palmo; una docena de morsas empujan; el viento los abre · clonc: SKI de espaldas contra el portón, clava los pies: se cierran
 # brazos: se mira las piernas, negras con escarcha: tink; los brazos: tink; los pone de poste a poste: ÉL es la tranca
 # agachan: las morsas se agachan; SKI, el único de pie; delante, el pueblo entero y el faro que gira · habla: en la linterna, muy lejos, una sombra pequeña mueve los brazos: Boya, hablando sin parar
 # nada: SE VA EL SONIDO · golpe: el portón se dobla; los brazos aguantan; las piernas; lo de en medio es de carne · crac: CRAC
 # abanico: a contraluz del faro: el éter sale de la espalda como un abanico, y según sale SE HIELA: una placa, otra, otra: un muro negro y brillante · ojos: SKI abre los ojos; sigue ahí; resbala un palmo
 # gorra: doña Amarra lo mira; se quita la gorra; se levanta y pone la espalda a su lado · uno, dos: otra morsa, y otra · todos: Borrego sin abrigo, Candil dormido de pie: el pueblo entero de espaldas contra la puerta
 # baja: el ruido de fuera baja, baja más · toc: una última piedra: toc · calma: nada; la luz pasa por encima · farolillos: por la bahía viene gente andando con farolillos
 ('SKLOM', 0.0, [P(3.0, 'portones'),
   AM('¿Todavía está aquí?', k='todavia', hold=.3, gap=.2),
   S('¿¡NO ME LO PODÍAN HABER DICHO!?', 'grito', {}, k='podian', hold=.3, gap=.2),
   AM('¡Al último se lo dijimos! ¡Se fue!', k='ultimo', hold=.3, gap=.2, mood='grito'),
   S('¡NORMAL! ¡YO TAMBIÉN ME VOY!', 'grito', {}, k='mevoy', hold=.3, gap=.1), P(1.6, 'clonc'),
   S('¿Y esto con qué se cierra?', 'normal', {}, k='conque'),
   AM('Con la tranca.', k='tranca', gap=.3),
   S('¿Y dónde está?', 'normal', {}, k='donde', gap=.3),
   AM('Se la llevó ella.', k='ella', hold=.6), P(4.6, 'brazos'),
   S('Grímr.', 'normal', {}, k='grimr', hold=.3),
   G('Qué.', k='que', hold=.4),
   S('¿Hace frío?', 'normal', {}, k='hacefrio', hold=.5),
   G('Mucho.', k='mucho', hold=.6),
   S('Menos mal.', 'normal', {}, k='menosmal', hold=.8), P(2.0, 'agachan'), P(3.4, 'habla'), P(2.4, 'nada'), P(1.4, 'golpe'), P(1.6, 'crac'), P(6.0, 'abanico'), P(4.0, 'ojos'), P(4.6, 'gorra'),
   AM('Hace frío.', k='h1', hold=1.0, gap=.8), P(1.8, 'uno'),
   M2('Frío hace.', k='c1', hold=.8), P(3.6, 'dos'),
   M1('Hace frío.', k='h2'), M2('Frío hace.', k='c2'), P(4.6, 'todos'),
   M1('Hace frío.', k='h3'), BO('Frí-frío hace.', k='c3', hold=.7), P(3.6, 'baja'), P(1.8, 'toc'), P(3.0, 'calma'), P(5.0, 'farolillos')]),
 # ============================== 10 · EL DESHIELO ==============================
 # tabla: el Faro Viejo; entran a SKI entre cuatro, tieso, con los brazos en cruz, como una tabla: no pasa por la puerta; lo giran · gotea: apoyado en la pared, goteando junto a la estufa
 # espalda: se le ve la espalda por el roto de la capa: negra y lisa, con dibujos de escarcha que se borran · entra: Boya entra de la mano de una morsa grande con los bigotes blancos; no dice nada; la lumbre está enorme
 # busca: SKI abre la boca; no le sale el chiste; mira a la niña · asiente: doña Amarra asiente despacio · arenque: le ponen el arenque en los brazos en cruz: es tan grande como él
 # columna: la página de Pliego: Espalda. Motivo: por un pueblo que no le avisó. · duerme: Candil se duerme a mitad de un ronquido; nadie lo despierta: Boya habla con la lumbre
 ('SKDSH', 0.2, [P(4.6, 'tabla'), P(2.6, 'gotea'),
   G('Espalda. Se anota.', k='espaldaL', hold=.8), P(3.4, 'espalda'), P(4.6, 'entra'),
   AM('El contrato estaba cumplido.', k='cumplido'),
   PL('Desde las nueve y cuarto.', k='nueve'),
   AM('¿Por qué no se fue?', k='porque', hold=.7), P(3.4, 'busca'),
   S('...Hacía frío.', 'bajito', {}, k='haciafrio', hold=.9), P(2.4, 'asiente'),
   G('Eso no es una respuesta.', k='respuesta'),
   S('No.', 'bajito', {}, k='no', hold=.8), P(3.0, 'arenque'), P(4.6, 'columna'), P(3.6, 'duerme')]),
 # ============================== 11 · ¿CÓMO ES? ==============================
 # rompeolas: la punta del rompeolas; ha parado de nevar; estrellas y una aurora floja; SKI sentado, Brusca, Pliego y la pelusa con un gorrito · pausa1 · pausa2: SKI mira el mar helado un buen rato
 # runas: las runas se encienden muy despacio, del color de la lumbre · silencio: silencio; bueno · mete: SKI se mira las manos; mete la IZQUIERDA en la nieve
 # derecha: se mira la derecha, negra, con nieve encima: no nota nada; no lo dice · tirita: SKI tirita, exagerando · tac1: tac. Mal · tac2: tac, tac; Brusca se aparta
 # tac3: tac tac tac tac tac: la máscara castañetea y se le mueve la capucha entera; le entra la risa · estrellas: general; una estrella; se quedan ahí
 ('SKFRI', 0.4, [P(5.0, 'rompeolas'),
   S('¿Y qué escondías?', 'normal', {}, k='escondias'),
   G('Nada.', k='nada'),
   S('¿Nada?', 'normal', {}, k='nadaS'),
   G('Hacía frío.', k='haciafrio', hold=.7),
   S('¿Y para qué lo dices tantas veces?', 'normal', {}, k='tantas'), P(1.8, 'pausa1'),
   G('Estaba conversando.', k='conversando', hold=1.0, gap=.9),
   G('Se empieza por el tiempo. Y el otro contesta.', k='tiempo', hold=.8, gap=.9),
   G('No contestabas.', k='nocontestabas', hold=1.0), P(4.0, 'pausa2'),
   S('Dilo otra vez.', 'normal', {}, k='dilo'),
   G('Hace frío.', k='frio6', hold=.8, gap=.6),
   S('Frío hace.', 'normal', {}, k='friohace', hold=.8), P(4.4, 'runas'),
   G('¿Y ahora qué se dice?', k='yahora'),
   S('Ahora nada. Ya está. Era eso.', 'normal', {}, k='eraeso'),
   G('Es corto.', k='corto'),
   S('Las hay más largas.', 'normal', {}, k='largas'), P(3.4, 'silencio'),
   G('¿Cómo es?', k='comoes', hold=.7),
   S('¿El qué?', 'normal', {}, k='elque'),
   G('El frío.', k='elfrio', hold=.7), P(3.8, 'mete'),
   S('Primero pica. Luego quema.', 'normal', {}, k='pica'),
   G('Quema.', k='quema'),
   S('Ya. Está mal pensado.', 'normal', {}, k='malpensado'),
   S('Luego dejas de notarlo. Y esa es la mala.', 'bajito', {}, k='lamala', hold=.7), P(3.4, 'derecha'),
   S('Y tiemblas.', 'normal', {}, k='tiemblas'),
   G('¿Para qué?', k='paraque'),
   S('Para entrar en calor.', 'normal', {}, k='calor'),
   G('¿Funciona?', k='funciona'),
   S('No mucho.', 'normal', {}, k='nomucho'),
   G('Enséñame.', k='ensename', hold=.7), P(2.6, 'tirita'), P(1.4, 'tac1'), P(2.0, 'tac2'),
   S('Más seguido.', 'normal', RIS, k='seguido'), P(4.6, 'tac3'),
   S('Así. Eso es tener frío.', 'normal', RIS, k='asi'),
   G('No me gusta.', k='nogusta'),
   S('A nadie.', 'normal', {}, k='anadie', hold=.7), P(3.6, 'estrellas')]),
 # ============================== 12 · LOS FRASCOS y la tarjeta ==============================
 # almacen: el almacén; el espejo, y en el espejo los frascos en su sitio · llena: en el hueco grande del medio, un frasco ancho que se llena · escribe: la etiqueta se escribe sola: Espalda.
 # sombra: en el cristal, la sombra del hombre está un poco más derecha · tiritan: LOS FRASCOS TIRITAN, todos, muy bajito · empana: el espejo se empaña a la altura de una boca
 # piedra: la losa, con escarcha: ÉTER: 33 % · Se anota. · negro: a negro; las dos voces solas · creditos
 ('SKFIN', 0.2, [P(2.6, 'almacen'), P(2.0, 'llena'), P(2.6, 'escribe'), P(2.6, 'sombra'), P(4.2, 'tiritan'), P(2.6, 'empana'), P(1.0, 'piedra'),
   G('Éter: treinta y tres por ciento.', k='eter33', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(1.6, 'negro'),
   G('Hace frío.', k='frio7', hold=.6, gap=1.2), S('...Frío hace.', 'agotado', {}, k='dormido', hold=1.2), P(5.0, 'creditos')]),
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
          '   SKI · CAPÍTULO 10 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

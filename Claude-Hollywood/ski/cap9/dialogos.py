"""Las desventuras de SKI · Capítulo 9 «El mundo callado» (primero de la segunda temporada) · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción) y marcas. Las líneas se colocan una tras otra según lo que tarda
en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep), así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos.
Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz):
 · `ski`: SKI · `grimr`: Grímr, la máscara · `pliego`: Pliego, el cofre escribano · `lirona`: doña Lirona
 · `grimrbajo`: Grímr cuando cuenta para sí. Solo lo oye SKI, por la oreja negra: bocadillo pequeño, sin marco, y bleep por la izquierda
 · Los topillos y la Jefa de Sala hablan con CARTELES dibujados en el decorado, y SKI, dentro de la ciudad, con una PIZARRITA: no son bocadillos, van con
   marcas (P) y su texto está en CARTELES_SK / PIZARRA_SK de src/05_base.js. Brusca, la pelusa, Fa y la Directora no hablan.
LA NORMA DE SONIDO: desde SKPTA.cierra hasta SKCRO.escapa no hay música. Desde SKNAN.clacE hasta SKMIN.hola SKI no tiene voz.
MD('k', 'principio de la frase'), justo detrás de una línea, marca el instante en que ya se ha escrito ese principio.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'cuenta': 18, 'abuela': 14, 'pedante': 20, 'viejo': 12, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'brann': 17, 'pim': 26, 'coro': 20, 'feriante': 28, 'seco': 18, 'aguijon': 9, 'viscoso': 14, 'impreso': 19, 'estoque': 24}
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
def LI(txt, k=None, hold=.5, gap=.45, mood='abuela'): return L('lirona', txt, mood, {}, hold=hold, gap=gap, k=k)
def GB(txt, k=None, hold=.8, gap=.4): return L('grimrbajo', txt, 'cuenta', {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · CABECERA ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · AVISO ==============================
 # tunel: el túnel de colores; caen en fila, tranquilos: SKI (de brazos cruzados), Brusca con la pelusa en el lomo, Pliego
 # plof1/2/3: SKI, la cabra y el cofre dan contra el suelo · posa: la pelusa aterriza despacio, la última
 # prado: el plano del sitio: un prado de noche con luciérnagas, un montículo con una puertecita redonda y al lado una casita con una chimenea del tamaño de una taza
 ('SKAVI', 0.0, [P(3.0, 'tunel'),
   S('¿Ves? Avisando se cae mucho mejor.', 'normal', {}, k='ves'),
   G('Aviso.', k='aviso', hold=.5),
   S('¿De qué?', 'normal', {}, k='deque', hold=.2, gap=.3),
   G('Suelo.', k='suelo', hold=.3, gap=.1), P(.9, 'plof1'), P(.7, 'plof2'), P(1.0, 'plof3'), P(2.4, 'posa'),
   S('El aviso se da antes.', 'normal', SAR, k='antes'),
   PL('No pone con cuánto.', k='cuanto'),
   S('...Hay que redactar mejor.', 'normal', {}, k='redactar'), P(4.0, 'prado'),
   S('A ver. ¿Qué hay?', 'normal', {}, k='quehay'),
   G('Peligro.', k='peligro'),
   S('¿Cuál?', 'normal', {}, k='cual'),
   G('Tú.', k='tu', hold=.9),
   S('¿Otra vez?', 'normal', ALR, k='otravez'),
   G('Hoy, más.', k='hoymas', hold=1.0), P(1.0)]),
 # ============================== 2 · CUARENTA AÑOS ==============================
 # casita: dentro; SKI doblado en cuatro, con las rodillas a la altura de las orejas; doña Lirona sirve un guiso · tose: tose con verdadero placer
 # paquete: pone en la mesa un paquete envuelto en tres trapos · pluma: a Pliego se le cae la pluma
 # recuerda: doña Lirona mira la ventana (de ahí se ve la puerta redonda) · toca: SKI toca el paquete con la mano IZQUIERDA (la que siente)
 # miran: los tres y la cabra lo miran · rebana: SKI rebaña los platos de todos, también el de la cabra
 ('SKLIR', 0.2, [P(3.2, 'casita'), P(2.2, 'tose'),
   LI('Usted perdone. Aquí fuera se puede.', k='sepuede'),
   S('¿Toser?', 'normal', {}, k='toser'),
   LI('Lo que sea.', k='loquesea', hold=.7), P(2.4, 'paquete'),
   LI('Hay que devolver esto a la biblioteca. Yo no puedo entrar. Tengo tos.', k='devolver'),
   PL('¿Con retraso?', k='retraso'),
   LI('...Cuarenta años.', k='cuarenta', hold=.7), P(2.0, 'pluma'),
   PL('¿Cuánto es la multa?', 'bajito', k='multa'),
   LI('No me he atrevido a mirarlo.', k='atrevido'),
   S('¿Y por qué no lo devolvió antes?', 'normal', {}, k='porque'), P(1.4, 'recuerda'),
   LI('Me lo llevé una tarde, para aprendérmelo. Cuando quise volver, ya no se podía hacer ruido. Y me dio vergüenza.', k='tarde', hold=.9), P(2.4, 'toca'),
   S('Entrar, dejar un libro y salir. ¿Dónde está la trampa?', 'normal', {}, k='trampa'),
   LI('No se puede hablar.', k='nohablar', hold=.7),
   S('¿Mucho rato?', 'normal', {}, k='rato'), P(2.2, 'miran'),
   S('¿Qué?', 'normal', ALR, k='que'),
   PL('Nada.', k='nada'),
   S('Puedo estar callado. Estoy callado muchísimas veces.', 'normal', {}, k='callado'),
   G('Una.', k='una'),
   S('¿Cuándo?', 'normal', {}, k='cuando'),
   G('Estabas inconsciente.', k='inconsciente', hold=.9), P(3.2, 'rebana'),
   PL('Devolver un libro en su sitio. Sin decir una palabra dentro de la ciudad. Tres avellanas.', k='contrato'),
   S('Si cobro, cumplo.', 'normal', {}, k='cumplo'),
   LI('¿Le pongo otro plato?', k='otroplato'),
   S('No hace falta. Yo siempre me quedo con las sobras.', 'normal', {}, k='sobras', hold=.6),
   G('Se anota.', k='seanota', hold=.9), P(.8)]),
 # ============================== 3 · LA PUERTA DE FIELTRO ==============================
 # perchero: la puerta redonda y el perchero de zapatillas de fieltro · calza: Brusca con cuatro, Pliego con trapos en las bisagras, SKI con una sola: la otra bota no cabe
 # suela: se mira la suela: DENEGADO · cierra: la puerta se cierra EN MITAD DE LA FRASE y no suena ni el golpe: desde aquí, silencio
 # sube: la cámara sube y se ve Sordina entera · techo: muy arriba, el techo respira · bienvenido: un topillo con un cartel: BIENVENIDO · shhh: lo gira: SHHH
 # boca: SKI abre la boca; la cierra · pizarra: le dan una pizarrita y una tiza · escribe: escribe encantado, muy deprisa · ensena: la enseña: no se entiende nada
 ('SKPTA', 0.2, [P(2.6, 'perchero'), P(3.6, 'calza'), P(1.8, 'suela'),
   S('Últimas palabras.', 'normal', {}, k='ultimas'),
   PL('Son esas.', k='sonesas'),
   S('No, no, que me quedan. Tengo aquí varias. Para empezar, ¿quién...', 'prisa', {}, k='mequedan', hold=0, gap=0), P(2.6, 'cierra'), P(8.0, 'sube'), P(4.0, 'techo'),
   P(2.2, 'bienvenido'), P(2.0, 'shhh'), P(2.2, 'boca'), P(1.8, 'pizarra'), P(3.0, 'escribe'), P(3.0, 'ensena')]),
 # ============================== 4 · HOY HABLO YO ==============================
 # anda: SKI delante, el libro bajo el brazo, de puntillas con una zapatilla y una bota · asiente: asiente muy serio · calle: andan una calle entera; nada
 # AVENIDA: sopa: un topillo con un plato de sopa en la cabeza que no lo sabe; SKI lo señala; le devuelve el saludo · ronca: en COCINA un topillo dormido con un cartel: RONC
 #   semaforo: un semáforo de tres carteles; los tres dicen SHHH · llena: SKI apunta en la pizarra, borra, apunta: se está llenando de cosas que no puede decir
 # para: SKI se para en seco y mira hacia arriba, a la máscara; Pliego también · senala: se señala la boca, desesperado
 # ESCALERA: ni: primer escalón: ñi; todos los topillos del patio levantan la cabeza a la vez · quieto: SKI con un pie en el aire (diez segundos) ·
 #   cabra: Brusca sube a su lado sin un ruido, masticando · pisa: SKI pisa donde pisa la cabra
 # OREJA: ladea: SKI ladea la cabeza; lo demás se apaga · tocaoreja: se toca la oreja negra · quecuentas: enseña la pizarra a la máscara: ¿QUÉ CUENTAS?
 #   calla: la cuenta se para · borra: borra la pizarra con la manga y sigue · vuelve: la cuenta vuelve, más floja
 # ESTORNUDO: polvo: la sección de los libros viejos; la pelusa saluda a cientos de primas botando en la nariz de Brusca · arruga: a Brusca se le arruga el hocico
 #   no: un topillo levanta un cartel que nadie había usado en cuarenta años: NO · tapan: la mano de SKI, la lengua de Pliego y el cartel, en el hocico
 #   aspira: Brusca aspira; los libros se inclinan hacia ella · aspira2: más · pasa: ...se le pasa · alivio: todos sueltan el aire; arriba, el techo sigue roncando
 ('SKTRA', 0.0, [P(3.4, 'anda'),
   G('No puedes contestar.', k='nopuedes', hold=.7), P(1.8, 'asiente'),
   G('...Interesante.', k='interesante', hold=.8),
   G('Entonces hoy hablo yo.', k='hablo', hold=.8), P(6.0, 'calle'),
   G('No sé de qué.', k='nose', hold=1.0), P(6.4, 'sopa'), P(5.0, 'ronca'), P(5.4, 'semaforo'), P(4.4, 'llena'),
   G('Un cofre entra en una taberna.', k='taberna', hold=.6), P(3.6, 'para'),
   G('No sé cómo sigue. Nunca lo has terminado.', k='sigue', hold=.7), P(2.6, 'senala'),
   G('Luego.', k='luego', hold=.8), P(1.0), P(2.6, 'ni'), P(6.0, 'quieto'), P(4.0, 'cabra'), P(4.4, 'pisa'), P(2.6, 'ladea'),
   GB('Cuatro mil doce. Cuatro mil trece. Cuatro mil catorce.', k='cuenta'), P(1.8, 'tocaoreja'), P(3.4, 'quecuentas'), P(1.6, 'calla'),
   G('...No quiero contestar.', k='noquiero', hold=1.1), P(3.0, 'borra'),
   GB('Cuatro mil treinta y dos. Cuatro mil treinta y tres.', k='cuenta2'), P(4.6, 'polvo'), P(2.4, 'arruga'), P(2.6, 'no'), P(2.4, 'tapan'), P(2.6, 'aspira'), P(2.8, 'aspira2'), P(3.4, 'pasa'), P(3.6, 'alivio')]),
 # ============================== 5 · EL CORO ==============================
 # anfiteatro: doce topillos de pie, una mano en el pecho; el director mueve la batuta · mudos: abren la boca a la vez, con toda el alma; no suena nada
 # sienta: SKI se sienta en la última fila y mira · cantan: la pizarra: CANTAN. · ya: añade debajo: YA.
 # tiende: la Jefa de Sala tiende la mano · trapos: SKI desenvuelve el libro: un trapo, otro, otro · nanas: la tapa: NANAS (inserto)
 # batuta: el director deja caer la batuta; la coge antes de que toque el suelo · encaja: el libro en el hueco del atril: encaja
 # gracias: cartel: GRACIAS · multa: lo gira: MULTA: 40 AÑOS. SE PAGA EN SILENCIO. · lengua: SKI coge aire para protestar y Pliego le tapa la boca con la lengua
 # pagina: el coro pasa la primera página: son notas · dedo: Fa sigue la línea con el dedo
 # escapa: se le escapa UNA nota, pequeña y perfecta · miran: todos la miran; ella se tapa la boca · parado: EL RONQUIDO SE HA PARADO
 ('SKCRO', 0.0, [P(4.2, 'anfiteatro'), P(5.4, 'mudos'), P(3.4, 'sienta'),
   G('¿Qué hacen?', k='quehacen'), P(3.0, 'cantan'),
   G('No se oye.', k='noseoye', hold=.8), P(4.0, 'ya'), P(2.2, 'tiende'), P(3.6, 'trapos'), P(3.0, 'nanas'), P(2.6, 'batuta'), P(3.0, 'encaja'), P(2.0, 'gracias'), P(3.6, 'multa'), P(2.4, 'lengua'),
   P(3.4, 'pagina'), P(3.0, 'dedo'), P(2.8, 'escapa'), P(3.4, 'miran'), P(3.6, 'parado')]),
 # ============================== 6 · DOS LUNAS ==============================
 # lunas: arriba, en lo oscuro, se abren dos lunas · gira: la cabeza de la Directora gira entera; no busca: escucha · traga: un topillo traga saliva a cien metros y la cabeza va hacia él
 # baja: baja sin hacer el menor ruido · pluma: una pluma del tamaño de una barca cae girando · fi: Fa, con las manos en la boca: fi... fi... fi... Las lunas se paran encima de ella
 # mira: SKI mira a Fa, la puerta, a Pliego · deja: deja la pizarrita en la butaca, con mucho cuidado · aire: coge aire: todo el aire
 # vuelven: las lunas se vuelven de golpe · farolas: SKI corre por la avenida dándole a las farolas con Ganga: CLANG CLANG CLANG; entra el tema
 # sopa2: el topillo se toca la cabeza · puente: salta el puente; la escalera entera: ñi ñi ñi ñi · roza: la Directora pasa rozando: solo se ve cómo se apagan las farolas
 # estante: SKI le tira una estantería · libros: caen los libros; cada golpe la desvía · sombra: una sombra encima de SKI; se vuelve con Ganga en alto y la boca abierta para la quinta
 # garras: dos garras, un pico · clac: CLAC. Silencio
 ('SKLUN', 0.0, [P(3.4, 'lunas'), P(3.6, 'gira'), P(3.2, 'traga'), P(4.2, 'baja'), P(3.2, 'pluma'), P(4.4, 'fi'), P(3.0, 'mira'),
   G('No.', k='no', hold=.7), P(2.2, 'deja'),
   G('Has firmado.', k='firmado', hold=.7), P(2.4, 'aire'),
   S('¡EH! ¡PLUMERO!', 'grito', {}, k='plumero', hold=.7), P(1.6, 'vuelven'), P(3.4, 'farolas'),
   S('¡SÍ, TÚ! ¡LLEVO CUATRO MINUTOS SIN HABLAR Y TENGO COSAS!', 'grito', {}, k='situ'),
   S('¡UNA! ¡ESE SEÑOR LLEVA LA SOPA EN LA CABEZA!', 'grito', {}, k='g1', hold=.5), P(1.4, 'sopa2'),
   S('¡DOS! ¿¡QUIÉN PONE UNA BIBLIOTECA DEBAJO DE UN BÚHO!?', 'grito', {}, k='g2'), P(2.0, 'roza'),
   S('¡TRES! ¡EL SEMÁFORO NO AYUDA!', 'grito', {}, k='g3'),
   G('Baja la voz.', k='bajavoz', hold=.4),
   S('¡CUATRO!', 'grito', {}, k='g4', hold=.2, gap=.2), P(3.6, 'puente'),
   S('¡SE ME HA OLVIDADO LA CUATRO!', 'grito', {}, k='olvidado'), P(3.0, 'estante'), P(3.4, 'libros'),
   G('He perdido la cuenta.', k='perdido', hold=.5),
   S('¿¡DE QUÉ!?', 'grito', {}, k='dequeg', hold=.4), P(2.0, 'sombra'), P(1.1, 'garras'), P(2.6, 'clac')]),
 # ============================== 7 · LA NANA ==============================
 # contraluz: sin gore: la silueta del pico cerrado a la altura del cuello y el éter que se derrama despacio y se cierra (garganta) · cuelga: SKI, boca abajo, de una garra, muy arriba; la ciudad pequeña debajo
 # muda1: mueve la boca: no sale nada · muda2: otra vez; se toca la garganta · ladea: la Directora ladea la cabeza: lo tiene agarrado y no lo oye; lo sacude; nada: para ella ya no está
 # fi2: vuelve a mirar abajo: Fa: fi... fi... · busca: SKI mira alrededor: nada que tirar · libro: ve el libro abierto en el atril y al coro con las manos en el pecho: lo entiende: es el que la dormía
 # compas: levanta a Ganga y marca el compás; la curva, por una vez, viene bien · director: el director lo ve, mira su batuta, mira arriba, levanta los brazos · aire: doce topillos cogen aire; el más viejo cierra los ojos
 # canta1: cantan, y desafinan · canta2: se van encontrando · canta3: Fa se quita las manos de la boca · calles: por la ciudad: sueltan los carteles, uno se quita la sopa, el que roncaba se despierta y llora
 # lirona: fuera, doña Lirona levanta la cabeza del plato: se la sabe; mueve los labios · sigue: SKI sigue marcando el compás, boca abajo, sin voz: no le pesa
 # luna1: se le cierra una luna · luna2: la otra · suelta: la garra se afloja · puf: SKI cae en un montón de almohadones · ronca: el ronquido vuelve, enorme y tranquilo, encima de la nana
 ('SKNAN', 0.0, [P(5.0, 'contraluz'), P(4.6, 'cuelga'), P(2.6, 'muda1'), P(3.4, 'muda2'), P(5.0, 'ladea'), P(4.0, 'fi2'), P(3.0, 'busca'), P(5.0, 'libro'), P(5.0, 'compas'), P(4.6, 'director'), P(3.0, 'aire'),
   P(8.0, 'canta1'), P(7.0, 'canta2'), P(6.6, 'canta3'), P(12.0, 'calles'), P(6.0, 'lirona'), P(6.4, 'sigue'), P(3.0, 'luna1'), P(3.4, 'luna2'), P(2.4, 'suelta'), P(1.8, 'puf'), P(4.6, 'ronca')]),
 # ============================== 8 · UN MINUTO ==============================
 # corro: todos alrededor de los almohadones; SKI se incorpora; la garganta, negra y brillante, todavía se alisa · boca: abre la boca; cuesta
 # shhhs: cuarenta carteles a la vez: SHHH · jefa: la Jefa de Sala se abre paso con la multa; Pliego se pone delante · reloj: mira el reloj de arena; mira a SKI
 # tacha: tacha 40 AÑOS y escribe: 1 MINUTO. DE ÉL. (inserto) · sello: PAGADO · columna: el público ve la página de Pliego: Garganta. Motivo: por un coro. Cierra la tapa
 # regalo: Fa le da la pizarrita: ha dibujado una nota · dedos: SKI la coge con la izquierda; la tiza le deja polvo en los dedos; se los mira
 ('SKMIN', 0.2, [P(3.2, 'corro'),
   G('Garganta. Se anota.', k='garganta', hold=.9), P(2.6, 'boca'),
   S('...¿Hola?', 'bajito', {}, k='hola', hold=.9),
   S('Hola, hola. Uno, dos. ¿Sueno raro?', 'normal', {}, k='raro', hold=.4), P(3.0, 'shhhs'), P(2.6, 'jefa'),
   PL('Ha hablado. El contrato decía ni una palabra.', 'bajito', k='hablado'),
   S('¿Tú de qué lado estás?', 'bajito', SAR, k='lado'),
   PL('Del papel.', 'bajito', k='papel', hold=.7), P(2.6, 'reloj'), P(5.4, 'tacha'), P(2.4, 'sello'),
   S('...No sé si es un cumplido.', 'bajito', {}, k='cumplido'),
   PL('El libro está en su sitio. La multa está pagada. Y lo de las palabras fue a voces. No es lo mismo.', 'bajito', k='voces'),
   S('¿Eso vale?', 'bajito', {}, k='vale'),
   PL('Hoy, sí.', 'bajito', k='hoysi', hold=.8), P(4.0, 'columna'), P(3.4, 'regalo'), P(4.0, 'dedos')]),
 # ============================== 9 · LO QUE CUENTA ==============================
 # puerta: fuera, de noche; doña Lirona con el chal en la puerta abierta de Sordina, escuchando · zapatillas: un topillo le tiende unas zapatillas · tose: tose; nadie le dice nada · entra: entra
 # avellana: SKI, sentado en el montículo, casca una avellana y le da la mitad a la cabra · tumba: SKI se tumba en la hierba; se le cierran los ojos; llega la nana de lejos
 # tararea: por la izquierda, bajísimo, Grímr la tararea, mal · ojo: SKI abre un ojo y no dice nada · acaba: el tarareo se acaba; silencio
 # pum1, pum2…: el latido, uno cada 1,32 s (latidosSK en 05_base.js) · mano: SKI se pone la mano IZQUIERDA en el pecho: es su corazón; la deja ahí
 #   Grímr ha vuelto a empezar («He perdido la cuenta.») y sigue contando aunque no se oiga: por eso después de «Dos.» viene «Siete.»
 ('SKPUM', 0.2, [P(4.0, 'puerta'), P(2.8, 'zapatillas'), P(2.2, 'tose'), P(3.4, 'entra'), P(4.0, 'avellana'),
   S('Y ya no hay taberna.', 'normal', {}, k='yano'),
   G('¿Qué?', k='que'),
   S('El cofre. Entra un cofre en una taberna. Y ya no hay taberna.', 'normal', {}, k='cofre', hold=.6), P(2.4, 'silencio'),
   G('¿Y los clientes?', k='clientes'),
   S('Dentro.', 'normal', {}, k='dentro'),
   G('Habría que anotarlos.', k='anotarlos'),
   S('Es un chiste, Grímr.', 'normal', {}, k='chiste'),
   PL('A mí no me hace gracia.', k='gracia', hold=.8), P(5.0, 'tumba'), P(7.0, 'tararea'), P(3.4, 'ojo'), P(3.0, 'acaba'), P(.1, 'pum1'),
   GB('Uno.', k='uno', hold=.5, gap=.5), P(.1, 'pum2'),
   GB('Dos.', k='dos', hold=.5, gap=.5), P(5.28, 'mano'), P(.1, 'pum7'),
   GB('Siete.', k='siete', hold=1.4), P(1.6)]),
 # ============================== TARJETA FINAL ==============================
 # piedra: la losa: ÉTER: 24 % · Se anota. Sin música: solo el latido
 ('SKFIN', 0.4, [P(.8, 'piedra'), G('Éter: veinticuatro por ciento.', k='eter24', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(3.0, 'latido'), P(5.0, 'creditos')]),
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
          '   SKI · CAPÍTULO 9 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

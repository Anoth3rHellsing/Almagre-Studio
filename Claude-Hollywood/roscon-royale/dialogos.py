"""Roscón Royale · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (RR*.A, RR*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: RRROY.hesalido es el segundo en que el Rey dice «Yo he salido en el roscón»; RRROY.hesalidoE, cuando se cierra su caja.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'central': 19, 'conde': 15, 'rey': 15}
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
C_ = {'card': True}
SCENES = [
 # PRÓLOGO · el Club de la planta 100, la noche después de «Limpien la cuarta silla». Un becario le saca brillo a la silla; en la mesa redonda
 #   de la Junta se abre solo un cajoncito (el cuarto) y algo muy pequeño pregunta qué día es. No se le ve: dos brillos y la punta de una corona.
 #   cajon: el cajoncito se abre · sube: la sombra trepa al asiento · cojines: el becario apila tres cojines · anda: la silla flexiona las patas y echa a andar
 ('RRCAJ', 1.2, [R('23:00', 'CLUB DE LA PLANTA 100 · SÁBADO 2 DE ENERO', '#d8d0b0'), P(3.6, 'sala'),
   L('becarioA', 'Sesenta años sacándole brillo a esta silla.', 'bajito', {}, k='brillo'), L('becarioA', 'Y nunca se ha sentado nadie.', 'bajito', {}, k='nadie', hold=.7), P(2.4, 'cajon'),
   L('rey', '¿Qué día es hoy?', 'rey', {}, k='dia', hold=.6),
   L('becarioA', '¡...! Sá... sábado. Dos de enero.', 'prisa', W_, k='dos'),
   L('rey', 'Dos.', 'rey', {}, k='dos2'), L('rey', 'Faltan cuatro para el mío.', 'rey', {}, k='mio', hold=.8), P(2.2, 'sube'),
   L('becarioA', '¿Ma... Majestad?', 'bajito', W_, k='majestad'),
   L('rey', 'La Junta, presa. El Octavo, apagado. El Conde, sirviendo copas.', 'rey', {}, k='presa'),
   L('rey', 'Siempre hay que hacerlo todo uno mismo.', 'rey', A_, k='unomismo', hold=.7),
   L('becarioA', '¿Le... le acerco un cojín?', 'bajito', {}, k='cojin'), L('rey', 'Tres.', 'rey', {}, k='tres', hold=.5), P(2.6, 'cojines'),
   L('rey', 'Becario. ¿Qué se come en Almagre el día seis?', 'rey', {}, k='come'),
   L('becarioA', 'Ro... roscón, Majestad. De Reyes.', 'bajito', {}, k='roscon'),
   L('rey', 'De Reyes.', 'rey', H, k='dereyes', hold=.8), L('rey', 'Pues que salga uno.', 'rey', H, k='salga', hold=1.0), P(2.4, 'anda'),
   L('becarioA', '¡La silla! ¡La silla anda!', 'grito', W_, k='anda2', hold=.6), P(1.6)]),
 ('RRTTL', 0, [P(12.0)]),
 # ACTO I · la víspera de Reyes en la cocina de Brasa y Bruma: tres metros de roscón, un solo horno (Piloto) y las dos reglas del roscón.
 #   llama: Piloto asiente con una llamarada · timbre: llaman a la puerta de servicio · caja: la caja de fruta escarchada se abre (dos brillos entre las guindas)
 #   horno: el roscón entra en el horno; por el cristal, una sombra diminuta se hunde en la masa
 ('RRVIS', .8, [R('18:00', 'BRASA Y BRUMA · MARTES 5 DE ENERO · VÍSPERA DE REYES', '#ffe08a'), P(3.2, 'cocina'),
   L('teo', 'Roscón para todo Almagre. Tres metros de masa.', 'normal', H, k='masa'),
   L('rosa', 'Y un solo horno. Piloto: a fuego lento.', 'normal', {}, k='piloto'), P(1.6, 'llama'),
   L('pipa', '¿Y dónde va la sorpresa?', 'prisa', H, k='sorpresa'),
   L('rosa', 'Dentro. Son dos, y nadie sabe dónde caen.', 'bajito', H, k='dos'),
   L('rosa', 'La figurita: a quien le sale, reina por un día.', 'normal', {}, k='figurita'),
   L('rosa', 'Y el haba: a quien le sale, paga el roscón del año que viene.', 'normal', {}, k='haba'),
   L('tito', '¿Y si te salen las dos?', 'prisa', W_, k='lasdos'), L('teo', 'Entonces reinas... y pagas.', 'normal', H, k='reinas', hold=.6),
   L('pipa', 'Yo quiero la figurita. ¡Pasado mañana es mi cumple!', 'prisa', H, k='cumple'),
   L('pipa', '¡Reina el seis y cumpleaños el siete!', 'grito', H, k='siete', hold=.6), P(1.8, 'timbre'),
   L('titular', 'Reparto. Fruta escarchada. De importación.', 'normal', {}, k='reparto'),
   L('portada', 'Para el roscón. Cortesía de... de un admirador.', 'normal', {}, k='admirador'),
   L('rosa', 'No hemos pedido fruta.', 'normal', {}, k='nopedido'), L('titular', 'Es gratis.', 'normal', {}, k='gratis', hold=.5),
   L('teo', '¡Gratis! Rosa, es gratis.', 'prisa', H, k='gratis2'), L('rosa', '...En Almagre casi todo lo es.', 'bajito', {}, k='casitodo', hold=.6), P(2.8, 'caja'),
   L('pipa', 'Esa guinda me ha mirado.', 'bajito', W_, k='guinda'), L('tito', 'Las guindas no miran.', 'bajito', {}, k='nomiran', hold=.7), P(3.2, 'horno'), P(1.2)]),
 # el Día de Reyes en la plaza: la Gala del Roscón. Los niños juegan a las sillas, Severino lee el bando de 1887 y enseña su corona.
 #   sillas: el juego de las sillas (Bruno se levanta, Tito se sienta) · ruedecita: Severino señala la ruedecita de darse cuerda · gala2: llega Ramiro de gala
 ('RRBAN', .8, [R('16:30', 'PLAZA MAYOR · MIÉRCOLES 6 DE ENERO · DÍA DE REYES', '#ffe08a'), P(3.4, 'plaza'), P(2.6, 'sillas'),
   L('tito', '¡Quien fue a Sevilla perdió su silla!', 'grito', H, k='sevilla'), L('bruno', '¡Solo me levanté un segundo!', 'prisa', S_, k='segundo'),
   L('clemencia', 'Es la regla, Bruno.', 'normal', H, k='regla', hold=.5),
   L('prospero', '¡Vecinos! ¡La Gala del Roscón!', 'grito', H, k='gala'), L('prospero', 'Don Severino: el bando.', 'normal', {}, k='elbando'),
   L('severino', 'Bando de mil ochocientos ochenta y siete.', 'lento', C_, k='bando'),
   L('severino', '«Quien salga en el roscón reinará en Almagre...', 'lento', {}, k='reinara'),
   L('severino', '...hasta que el reloj del Ayuntamiento dé las doce».', 'lento', {}, k='doce', hold=.7),
   L('severino', 'Doy fe.', 'lento', C_, k='fe'),
   L('prospero', '¡Y yo le presto el sombrero!', 'normal', H, k='sombrero', hold=.5),
   L('tito', 'Don Severino, ¿y a usted quién le da cuerda?', 'prisa', {}, k='cuerda'),
   L('severino', 'Me la doy yo. Por la corona.', 'lento', {}, k='corona'), P(1.8, 'ruedecita'),
   L('tito', '¿Corona? ¿Como los reyes?', 'prisa', W_, k='reyes'),
   L('severino', 'Como los reyes. Todos los relojes de bolsillo la llevamos.', 'lento', H, k='llevamos'), L('severino', 'Doy fe.', 'lento', C_, k='fe2', hold=.6), P(2.4, 'gala2'),
   L('conde', '¿Agitada o removida, Lagos?', 'conde', H, k='agitada'), L('ramiro', 'Del estanque.', 'tecnico', {}, k='estanque', hold=.6),
   L('rosa', 'Estás muy elegante.', 'bajito', B_, k='elegante'), L('ramiro', '...Cuac.', 'tecnico', B_, k='cuac', hold=.7), P(1.2)]),
 # ROSCÓN ROYALE · el corte, como una partida de casino: Don Tarifa de crupier, una porción por vecino, miradas de póquer.
 #   mesa: la mesa del roscón · reparte: las porciones resbalan por el mantel como cartas · miradas: caras de póquer · muerde: Ramiro muerde (¡CRAC!) · guarda: se guarda el haba
 #   corona: le ponen a Pipa la corona de papel · abre: la figurita abre los ojos · salta: salta al azúcar del roscón · silencio · galope: la silla entra al galope y salta la fuente
 #   monta: el Rey en sus tres cojines · paran: se para el reloj de la torre (17:05), se paran todos los tictacs y las agujas de Severino
 ('RRROY', .4, [P(2.6, 'mesa'),
   L('tarifa', 'Hagan juego, señores. Una porción por vecino.', 'normal', H, k='juego'), P(3.2, 'reparte'),
   L('tarifa', 'No va más.', 'normal', {}, k='novamas', hold=.7), P(3.6, 'miradas'),
   L('fermin', 'Yo... yo paso.', 'bajito', W_, k='paso'), L('lina', 'Fermín, es un bizcocho.', 'bajito', H, k='bizcocho', hold=.5), P(2.4, 'muerde'),
   L('ramiro', '...Haba.', 'tecnico', {}, k='haba', hold=.7),
   L('tarifa', 'El caballero paga el roscón del año que viene.', 'normal', H, k='paga'),
   L('tarifa', 'Cuarenta y dos almadólares. Por adelantado.', 'normal', {}, k='adelantado', hold=.6), P(2.0, 'guarda'),
   L('pipa', '¡¡La figurita!! ¡Me ha salido la figurita!', 'grito', H, k='figurita'),
   L('prospero', '¡Viva la reina Pipa!', 'grito', H, k='viva'), P(2.4, 'corona'),
   L('pipa', '¡Qué bonito! Lleva capa y todo.', 'prisa', H, k='capa'), P(1.8, 'abre'),
   L('rey', 'Suélteme, niña.', 'rey', A_, k='suelteme', hold=.7),
   L('pipa', '¡¡Habla!!', 'grito', W_, k='habla'), P(2.0, 'salta'),
   L('rey', 'Su Majestad Artabán. El Cuarto Rey.', 'rey', {}, k='artaban'),
   L('rey', 'Fundador de Sinergia. Mil novecientos sesenta y dos.', 'rey', {}, k='fundador', hold=.6),
   L('lina', 'Jefe... la cuarta silla.', 'bajito', W_, k='silla'),
   L('ramiro', 'Lagos. Ramiro Lagos. Queda detenido.', 'tecnico', {}, k='detenido'),
   L('rey', '¿Detenido? Lea el bando, agente.', 'rey', H, k='lea'),
   L('rey', '«Quien salga en el roscón reinará en Almagre».', 'rey', {}, k='quien'),
   L('rey', 'Yo he salido en el roscón.', 'rey', H, k='hesalido', hold=1.0), P(2.0, 'silencio'),
   L('prospero', '¡Pero el bando quiere decir...!', 'prisa', W_, k='quieredecir'),
   L('severino', 'El bando dice lo que dice.', 'lento', S_, k='dice'),
   L('severino', 'Ha salido en el roscón. Literalmente.', 'lento', S_, k='literal'),
   L('severino', '...Doy fe.', 'lento', {'card': True, 'sad': True}, k='fe', hold=1.0),
   L('pipa', 'Pero la reina era yo...', 'triste', S_, k='erayo', hold=.8),
   L('rey', '¡Mi silla!', 'grito', {}, k='misilla'), P(3.8, 'galope'), P(2.4, 'monta'),
   L('conde', 'La cuarta silla. Sesenta años vacía.', 'conde', W_, k='vacia'),
   L('rey', 'Conde. Con gas.', 'rey', {}, k='congas'), L('conde', '...Pídalo por favor.', 'conde', A_, k='porfavor'),
   L('rey', 'Un rey no pide por favor.', 'rey', A_, k='nopide', hold=.6), L('conde', 'Entonces un sifón no sirve.', 'conde', {}, k='nosirve', hold=.7),
   L('rey', 'Decreto primero.', 'rey', {}, k='decreto1'), L('rey', 'Párense los relojes de Almagre.', 'rey', {}, k='parense', hold=.8), P(3.0, 'paran'),
   L('severino', 'Me... paro. Doy fe.', 'lento', S_, k='meparo', hold=.9),
   L('lina', 'Si el reloj no da las doce...', 'bajito', W_, k='sino'), L('rosa', '...no deja de reinar nunca.', 'bajito', W_, k='nunca', hold=.9),
   L('rey', 'Decreto segundo. Hoy es seis de enero.', 'rey', {}, k='decreto2'), L('rey', 'Mañana también.', 'rey', H, k='tambien', hold=1.4), P(1.6)]),
 # ACTO II · el día que no se acaba: 6 de enero (bis) y (ter). Los decretos van convirtiendo Almagre en Rejilla.
 #   abre: Bruno abre el mismo regalo · toc: el roscón de ayer suena a madera · sorpresas: los becarios desenvuelven todos los regalos · ter: el rótulo (TER)
 #   cajones: las cajoneras llenan la plaza, cada vecino en su letra · rectas: los becarios pintan la cuadrícula en el adoquín · mira: Ramiro mira el reloj parado
 ('RRBIS', .8, [R('10:00', 'PLAZA MAYOR · 6 DE ENERO (BIS)', '#d8d0b0'), P(3.2, 'plaza'),
   L('bruno', '¡Otra vez Reyes! ¡Otra vez regalos!', 'grito', H, k='otravez'), P(2.0, 'abre'),
   L('bruno', '...Son los mismos calcetines.', 'triste', S_, k='calcetines', hold=.6),
   L('teo', 'Y el mismo roscón. Hoy está más duro.', 'normal', S_, k='duro'), P(1.4, 'toc'),
   L('rey', 'Decreto tercero. Quedan abolidas las sorpresas.', 'rey', {}, k='decreto3'), P(3.0, 'sorpresas'),
   L('becarioA', 'Aviso: voy a asustarle. Tres, dos, uno. Bu.', 'normal', {}, k='bu'), L('fermin', '...Gracias por avisar.', 'bajito', S_, k='avisar', hold=.7),
   P(1.4, 'ter'), R('10:00', 'PLAZA MAYOR · 6 DE ENERO (TER)', '#d8d0b0'), P(3.0, 'plaza2'),
   L('rey', 'Decreto cuarto. Cada cosa, a su cajón.', 'rey', {}, k='decreto4'), P(3.2, 'cajones'),
   L('beige', 'Por orden alfabético. Eso lo hacía yo.', 'tecnico', S_, k='alfabetico'), L('beige', 'Y lo hacía mal.', 'tecnico', S_, k='mal', hold=.6),
   L('rey', 'Decreto quinto. Las calles, rectas.', 'rey', {}, k='decreto5'), P(2.8, 'rectas'),
   L('prospero', 'Majestad, esto ya no parece Almagre.', 'normal', S_, k='parece'),
   L('rey', 'Parece Rejilla. Allí nunca se acaba nada.', 'rey', H, k='rejilla', hold=.7),
   L('pipa', 'Señor rey. Mañana es mi cumpleaños.', 'bajito', {}, k='cumple'),
   L('rey', 'Mañana no está previsto.', 'rey', {}, k='previsto', hold=.9),
   L('pipa', 'Ramiro... ¿cuándo es mañana?', 'triste', S_, k='cuando', hold=1.3), P(2.6, 'mira'), P(1.0)]),
 # A.L.M.A. de noche: es legal. Ramiro ya no puede arreglarlo de una patada: ahora es la ley. El expediente de Beige: la Gala del Roscón de 1962.
 #   expediente: Beige abre su propio cajón y saca una foto (una niña con corona de papel y una figurita)
 ('RRALM', .8, [R('21:00', 'A.L.M.A. · 6 DE ENERO (TER)', '#bfe8ff'), P(2.8, 'sala'),
   L('lina', 'Jefe, es una figurita de roscón. Una patada y a su caja.', 'prisa', A_, k='patada'),
   L('ramiro', 'No.', 'tecnico', {}, k='no', hold=.6),
   L('rosa', 'Antes lo arreglabas todo de una patada.', 'bajito', {}, k='antes'), L('ramiro', 'Antes no era la ley.', 'tecnico', {}, k='ley', hold=.8),
   L('tetera', 'Patada a un rey legal: golpe de Estado.', 'tecnico', {}, k='golpe'), L('tetera', 'Hasta que el reloj dé las doce, manda él.', 'tecnico', {}, k='manda'),
   L('secamanos', 'Pues que dé las doce.', 'normal', {}, k='quede'),
   L('clavija', 'La torre la guarda la silla. Y no duerme: es una silla.', 'central', {}, k='guarda', hold=.6),
   L('lina', '¿Y de dónde sale un rey de roscón?', 'normal', {}, k='dedonde'),
   L('beige', 'De mil novecientos sesenta y dos.', 'tecnico', {}, k='1962'), P(2.6, 'expediente'),
   L('beige', 'Gala del Roscón de aquel año. La figurita le salió a una niña.', 'tecnico', {}, k='nina'),
   L('beige', 'Detrás hay un nombre escrito. «Artabán».', 'tecnico', {}, k='artaban', hold=.7),
   L('rosa', 'Conozco esa letra.', 'bajito', W_, k='letra'), L('rosa', 'Es la del libro de registro del Hotel Medialuna.', 'bajito', {}, k='hotel', hold=.9), P(1.2)]),
 # el Hotel Medialuna: Doña Paz y el mejor día de su vida. Dos recuerdos en sepia.
 #   flash: 1962, una niña con corona de papel y la figurita en un trono de dedal · cajon: una mano pequeña lo guarda en un cajón; se cierra; oscuro
 ('RRPAZ', .8, [R('22:00', 'HOTEL MEDIALUNA', '#f0c8d8'), P(2.6, 'vestibulo'),
   L('paz', 'Artabán... Hace sesenta años que no oigo ese nombre.', 'lento', W_, k='nombre'),
   L('paz', 'Me salió en el roscón. Yo tenía siete años.', 'lento', H, k='siete'), P(2.4, 'flash'),
   L('paz', 'Le puse Artabán, como el cuarto rey del cuento.', 'lento', H, k='cuento'),
   L('paz', 'El que llegó tarde porque se paraba a ayudar a todo el mundo.', 'lento', {}, k='tarde'),
   L('paz', 'Fue rey todo el día. Mandó en mis muñecas, en el gato y en la sopa.', 'lento', H, k='sopa'),
   L('paz', 'Fue el mejor día de mi vida.', 'lento', H, k='mejor', hold=.9),
   L('lina', '¿Y después?', 'bajito', {}, k='despues'),
   L('paz', 'Después fue día siete. Y yo tenía colegio.', 'lento', S_, k='colegio'), P(3.0, 'cajon'),
   L('paz', 'Lo guardé en un cajón. Para el año siguiente.', 'lento', S_, k='guarde'),
   L('paz', 'Y el año siguiente... se me olvidó.', 'triste', S_, k='olvido', hold=1.1),
   L('ramiro', 'Sesenta años en un cajón.', 'tecnico', {}, k='sesenta', hold=.7),
   L('paz', 'No quiere mandar, agente. Quiere que no se le acabe el día.', 'lento', {}, k='quiere', hold=.9),
   L('rosa', 'Pues se le tiene que acabar. Como a todos.', 'bajito', {}, k='acabar'),
   L('paz', 'Llévenme a la plaza.', 'lento', {}, k='llevenme', hold=.8), P(1.2)]),
 # la torre: Ramiro sube a mover las agujas a mano. Lina se lleva a la silla. Las agujas llegan a las doce... y no suena nada.
 #   sube: Ramiro trepa por la fachada; la silla piafa en la puerta · persigue: la silla sale detrás de Lina · esfera: Ramiro en la cornisa de la esfera (17:05)
 #   empuja: se cuelga del minutero, que baja con su peso; las agujas giran hasta las 11:59 · ultimo: el último empujón: las doce · nada: silencio
 #   cae: la silla cocea la torre y Ramiro cae a la fuente · glup: se hunde (el agua de la fuente lleva gas desde Nochevieja)
 ('RRTOR', .8, [R('23:40', 'LA TORRE DEL AYUNTAMIENTO', '#bfe8ff'), P(3.4, 'sube'),
   L('lina', '¡Eh, silla! ¡Dice esta mesa que estás coja!', 'grito', {}, k='coja'), P(2.6, 'persigue'), P(3.0, 'esfera'),
   L('ramiro', '...Cuac.', 'tecnico', {}, k='cuac', hold=.5), P(4.0, 'empuja'), P(2.4, 'ultimo'), P(3.0, 'nada'),
   L('rey', '¿Buscaba esto, agente?', 'rey', H, k='esto'),
   L('rey', 'El badajo de la campana. Archivado. En la be.', 'rey', H, k='badajo', hold=.6),
   L('rey', 'Las agujas pueden decir misa. Sin badajo, no dan las doce.', 'rey', {}, k='misa', hold=.7),
   L('severino', 'No ha sonado. No... no puedo dar fe.', 'triste', S_, k='nofe', hold=.9),
   L('rey', '¡Silla! Baje a ese pato de mi torre.', 'grito', A_, k='baje'), P(3.2, 'cae'), P(2.0, 'glup'),
   L('conde', 'Con gas se hunde. Ya se lo dije.', 'conde', {}, k='hunde', hold=.6), P(1.4)]),
 # ACTO III · la corona. La plaza a las 23:59 de un día que dura tres. Pipa hace la pregunta y Severino encuentra la letra de la ley.
 #   plaza: Ramiro empapado en el pretil, el pueblo vencido, Pipa en pijama con su corona de papel · piensa · senala: Severino señala su corona (un destello)
 #   cuidado: las bandas rojas ¡CUIDADO! JEFE · LA CUARTA SILLA · c1…c12: las doce campanadas (cada marca es el ¡TING!)
 ('RRCOR', .8, [P(3.0, 'plaza'),
   L('pipa', '¿Ya es mañana?', 'bajito', {}, k='yaes'), L('prospero', 'Todavía no, hija.', 'triste', S_, k='todavia', hold=.7),
   L('pipa', 'Severino. Tú... ¿tú no eres un reloj?', 'bajito', W_, k='reloj', hold=.9), P(2.0, 'piensa'),
   L('severino', 'Soy un reloj.', 'lento', {}, k='soy'),
   L('severino', 'Y soy del Ayuntamiento. Funcionario desde mil ochocientos ochenta y siete.', 'lento', W_, k='funcionario'),
   L('severino', '«El reloj del Ayuntamiento». El bando no dice «el de la torre».', 'lento', H, k='torre', hold=.7),
   L('rey', '¡Los relojes están parados! ¡Decreto primero!', 'grito', A_, k='parados'),
   L('severino', '«Párense», Majestad. Y yo me paré.', 'lento', {}, k='parense'),
   L('severino', 'El decreto no dice que una niña no pueda darme cuerda.', 'lento', H, k='cuerda', hold=.7),
   L('rey', '¡Para dar la hora en mi reino hace falta corona!', 'grito', A_, k='faltacorona'),
   L('severino', 'Con la venia. La llevo puesta desde que nací.', 'lento', H, k='venia', hold=.8), P(2.0, 'senala'),
   L('pipa', '¿Le doy?', 'prisa', H, k='ledoy'), L('severino', 'Dele, señorita. Hasta las doce.', 'lento', H, k='dele', hold=.6),
   L('rey', '¡¡SILLA!! ¡Que no suene!', 'grito', A_, k='silla'), P(2.4, 'cuidado'),
   P(4.2, 'c1'), P(4.4, 'c2'),
   M('c3'), L('lola', '¡Radio Medialuna, en directo! ¡Las doce de Almagre!', 'grito', H, k='radio', hold=.4), P(2.4),
   P(4.6, 'c4'),
   M('c5'), L('conde', '¡Agente! ¡Con gas, sube usted mejor!', 'conde', H, k='sube', hold=.4), P(3.4),
   M('c6'), L('clavija', 'Conecto todas las líneas. Que lo oiga cada casa.', 'central', H, k='lineas', hold=.4), P(2.2),
   M('c7'), L('rey', '¡Son campanillas! ¡No valen!', 'grito', A_, k='novalen'), L('severino', 'Siete. Doy fe.', 'lento', C_, k='sietefe', hold=.4), P(1.6),
   P(4.4, 'c8'), P(4.2, 'c9'),
   M('c10'), L('rey', '¡Si quieres que algo se pare, páralo tú mismo!', 'grito', A_, k='paralo', hold=.4), P(3.0, 'salto'),
   M('c11'), L('rey', '¡No! ¡Es mi día!', 'grito', S_, k='midia', hold=.5), P(1.6, 'llega'),
   L('paz', 'Ay. Con permiso. Qué bien se está.', 'lento', H, k='sesienta', hold=.6), P(1.6, 'quieta'),
   L('tito', '¡Quien fue a Sevilla...', 'grito', H, k='sevilla', hold=.2, gap=.2), L('bruno', '...perdió su silla!', 'grito', H, k='perdio', hold=.6),
   L('rey', '¡Mi silla!', 'grito', W_, k='misilla', hold=.5), P(1.4, 'suelta'),
   L('paz', 'Artabán.', 'lento', {}, k='artaban', hold=1.0), L('rey', '...¿Paz?', 'bajito', W_, k='paz', hold=1.1),
   P(3.4, 'c12'),
   L('severino', 'Las doce. Ha dejado usted de reinar.', 'lento', {}, k='lasdoce'), L('severino', 'Doy fe.', 'lento', C_, k='fe', hold=1.1), P(3.4, 'relojes'), P(1.0)]),
 # Artabán: el Rey sin silla, en el pretil de la fuente; Paz sentada a su lado. El haba.
 #   quieto · haba: Ramiro saca el haba de la gabardina y se la pone delante · tic: el reloj de la torre, 0:01 · vela: una porción de roscón con una vela que enciende Piloto
 #   dedal: el Conde le sirve un dedal con gas
 ('RRART', .6, [P(3.0, 'quieto'),
   L('rey', 'Sesenta años, Paz.', 'rey', S_, k='sesenta', hold=.7), L('paz', 'Lo sé. Perdóname.', 'lento', S_, k='perdon', hold=.7),
   L('rey', 'Fui rey un día. Uno solo. Y fue...', 'rey', S_, k='undia', hold=.4), L('paz', 'El mejor de mi vida.', 'lento', H, k='mejor', hold=.9),
   L('rey', 'Por eso no quería que se acabara.', 'rey', S_, k='acabara', hold=.9),
   L('ramiro', 'Los días buenos se acaban.', 'tecnico', {}, k='acaban', hold=.6),
   L('paz', 'Por eso vuelven.', 'lento', H, k='vuelven', hold=1.2), P(2.4, 'haba'),
   L('rey', '¿Un haba?', 'rey', W_, k='unhaba'), L('ramiro', 'Le toca pagar.', 'tecnico', {}, k='pagar', hold=.6),
   L('severino', 'Quien tiene el haba paga el roscón del año que viene.', 'lento', H, k='anoque'), L('severino', 'Doy fe.', 'lento', C_, k='fe', hold=.5),
   L('rey', '¿El año... que viene?', 'rey', W_, k='elano'),
   L('teo', 'Reinas y pagas. Te han salido las dos.', 'normal', H, k='lasdos', hold=.6),
   L('pipa', 'Y sales en el roscón. Un día. ¡Todos los años!', 'prisa', H, k='todos', hold=.8),
   L('rey', '...Rey por un día.', 'rey', {}, k='porundia', hold=.5), L('paz', 'Todos los años.', 'lento', H, k='todos2', hold=1.2), P(2.6, 'tic'),
   L('prospero', '¡Siete de enero! ¡Feliz cumpleaños, Pipa!', 'grito', H, k='feliz'), P(3.6, 'vela'),
   L('rey', 'Conde.', 'rey', {}, k='conde'), L('rey', 'Con gas. ...Por favor.', 'rey', B_, k='porfavor', hold=.8),
   L('conde', 'Con mucho gusto, Majestad.', 'conde', H, k='gusto', hold=.7), P(2.6, 'dedal'), P(1.2)]),
 # EPÍLOGO · la plaza, por fin día siete. La silla junto a la fuente con su placa (SILLA LIBRE), Paz haciendo punto, el Rey en el reposabrazos con bufanda.
 #   sombrero: Rosa le endereza el sombrero
 ('RREPI', .8, [R('10:00', 'PLAZA MAYOR · JUEVES 7 DE ENERO · POR FIN', '#ffe08a'), P(3.6, 'plaza'),
   L('tito', '¿Y ahora la silla de quién es?', 'prisa', {}, k='dequien'), L('prospero', 'De quien esté cansado.', 'normal', H, k='cansado', hold=.7),
   L('lina', 'Jefe. Sin Junta, sin rey y sin silla... ¿quién manda en Rejilla?', 'normal', {}, k='quienmanda'),
   L('ramiro', 'Nadie.', 'tecnico', {}, k='nadie', hold=.6), L('rosa', 'Eso es lo que me preocupa.', 'bajito', {}, k='preocupa', hold=.9),
   L('rosa', '¿Y tú? ¿Vuelves mañana?', 'bajito', H, k='vuelves'), L('ramiro', 'Todos los días.', 'tecnico', B_, k='todoslos', hold=1.0), P(2.4, 'sombrero'), P(1.0)]),
 # LA JUNTA · la bóveda de Caudal: tres sombras sin rey, sin bar y sin silla. Y un cuarto para el mus.
 #   silencio · cartas: Caudal saca una baraja de su propia puerta y se sienta: son cuatro
 ('RRJUN', .6, [P(3.0, 'boveda'),
   L('junta', 'Su Majestad se queda en Almagre.', 'lento', {}, k='queda'), L('junta', 'Con la silla.', 'lento', {}, k='consilla'),
   L('junta', '...Nos hemos quedado solos.', 'lento', {}, k='solos', hold=1.1),
   L('junta', '¿Y ahora quién manda?', 'lento', {}, k='quien', hold=1.2), P(2.4, 'silencio'),
   L('junta', 'Podríamos jugar al mus.', 'lento', {}, k='mus'), L('junta', 'Somos tres. Hacen falta cuatro.', 'lento', {}, k='tres', hold=1.0),
   L('caudal', '...Yo sé jugar.', 'lento', {}, k='yose', hold=1.2), P(3.4, 'cartas'), P(1.0)]),
 ('RRCAR', 0, [P(15.0)]),
]
def main():
    t, out, dl, lab, rows = 0.0, [], [], [], []
    for name, lead, items in SCENES:
        S = {'A': round(t, 2)}; t += lead
        for it in items:
            if it[0] == 'L':
                _, who, txt, mood, face, hold, gap, k = it; d = {'t': round(t, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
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
          '   ROSCÓN ROYALE · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena RR* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

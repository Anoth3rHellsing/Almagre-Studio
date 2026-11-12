"""Solo para tus votos · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (SV*.A, SV*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: SVCAN.ramirolagos es el segundo en que la Copia dice «Ramiro Lagos.»; SVCAN.ramirolagosE, cuando se cierra su caja.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
Quién es quién en `who`: `copia` (Ramiro Copia: desde la copistería, plastificada, con gabardina, fedora y gafas), `blas` (el becario sin nombre,
candidato por error: al final se pone Blas), `b48` (Alba, con su lazo y sin corbata), `megafonia` (la cinta: sin retrato).
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'central': 19, 'conde': 15, 'rey': 15, 'megafonia': 14, 'copia': 12}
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
AL = {'lazo': True, 'sinCorbata': True}; ALH = {**AL, 'happy': True}; ALW = {**AL, 'wide': True}   # Alba
BK = {'back': True, 'angry': True}                      # la cara de atrás de Madame Dúplex (BANDEJA 2): lo que piensa de verdad
CP = {'spy': True, 'shades': True}                      # la Copia, vestida y plastificada
NB = {'nombre': True}; NBH = {'nombre': True, 'happy': True}   # Blas, con el nombre ya escrito en la pegatina
SCENES = [
 # PRÓLOGO · el tejado de la Torre Sinergia, la noche del lunes 11 de enero. El charco de tóner ya está seco y cuarteado. El Gran
 #   Escáner, oxidado y muerto desde «Desde Rejilla con amor», se enciende solo: un fogonazo. En el cráter, una figura gris, agachada,
 #   con una rodilla en el suelo: la «copia de ataque» que Ramiro venció con los charcos. Se levanta. Mira (visión de copia: una barra
 #   de escáner que barre la pantalla y rotula lo que ve).
 #   tejado: general de noche · charco: el charco seco · chispa: estática por el escáner · fogonazo: el destello · figura: el humo se va, la figura
 #   agachada · alza: se pone de pie · vision: la visión de copia barre las azoteas («ORIGINAL: NO ENCONTRADO») · puerta: echa a andar hacia la puerta del tejado
 ('SVPRO', 1.0, [R('23:59', 'TORRE SINERGIA · EL TEJADO · LUNES 11 DE ENERO', '#c8d0d8'), P(3.2, 'tejado'), P(2.6, 'charco'), P(2.4, 'chispa'), P(1.6, 'fogonazo'),
   P(3.2, 'figura'), P(2.6, 'alza'), P(3.6, 'vision'), L('copia', '...Cuec.', 'copia', {}, k='cuec', hold=.9), P(2.8, 'puerta'), P(1.0)]),
 ('SVTTL', 0, [P(11.0)]),
 # ACTO I · la copistería de la planta 50, turno de noche. Filas de copiadoras dormidas. Un becario con visera sella albaranes. Hay un perchero
 #   de OBJETOS PERDIDOS (una gabardina, una fedora, unas gafas de sol) y, al fondo, la plastificadora A3 (una máquina grande con dos rodillos).
 #   entra: la puerta; la figura gris · mira: visión de copia (el perchero: «GABARDINA · FEDORA»; la máquina: «PLASTIFICADORA A3») · viste: se pone
 #   la gabardina, la fedora y las gafas · enciende: la plastificadora se calienta (piloto rojo → verde: LISTA) · plastifica: se tumba en la bandeja y
 #   entra de cabeza entre los rodillos (¡BZZZZZ!) · sale: sale por el otro lado, brillante y rígida, con las esquinas redondeadas; vapor ·
 #   agua: pasa bajo el dispensador de agua, que gotea: las gotas le resbalan · tac: se va, balanceándose de esquina a esquina como una cartulina
 #   (tac, tac, tac) · cartel: en la pared, un folio escrito a mano: «EL VIERNES SE VOTA. (Falta saber qué es.)»; la visión de copia: «VOTAR: ?»
 ('SVCOP', .8, [R('00:20', 'PLANTA 50 · COPISTERÍA · TURNO DE NOCHE', '#c8d0d8'), P(2.8, 'copisteria'), P(2.4, 'entra'),
   L('becario', 'Está cerrado. Vuelva de ocho a seis.', 'bajito', {}, k='cerrado'), P(2.4, 'mira'),
   L('copia', 'Necesito tu gabardina.', 'copia', {}, k='gabardina', hold=.5), L('copia', 'Tu fedora.', 'copia', {}, k='fedora', hold=.5),
   L('copia', '...Y tu plastificadora.', 'copia', {}, k='plastificadora', hold=.8),
   L('becario', 'La gabardina es de objetos perdidos.', 'bajito', W_, k='perdidos'), L('becario', 'Y la plastificadora es de uso interno.', 'bajito', {}, k='interno', hold=.5),
   L('copia', '...Cuec.', 'copia', {}, k='cuec2', hold=.7), L('becario', 'Vale.', 'bajito', W_, k='vale', hold=.5),
   P(2.6, 'viste'), P(1.6, 'enciende'), P(4.8, 'plastifica'), P(2.8, 'sale'),
   L('becario', '¿Se encuentra bien?', 'bajito', W_, k='bien', hold=.4), P(2.6, 'agua'),
   L('copia', 'Una copia no se moja.', 'copia', CP, k='nomoja', hold=.9), P(2.8, 'tac'), P(2.6, 'cartel'), P(1.0)]),
 # ACTO II · el vestíbulo de la Torre, martes a las ocho. La cola del reloj, más corta que antes; una pancarta pintada a mano: «¿QUÉ ES VOTAR?».
 #   Llegan de Almagre Lina, Alba (con su lazo), Severino con su cartera y Ramiro: Lina y Ramiro llevan un brazalete de OBSERVADOR.
 #   Don Próspero se queda en la puerta: el arco del escáner pita en rojo («PRÓSPERO COPETE · EXPULSADO»: lo echaron por exceso de amabilidad).
 #   arco: el arco pita; Próspero en el umbral · reglas: Severino abre la cartera: un tablero REGLAMENTO; cada regla entra con su sello ·
 #   miranR: todos miran a Ramiro, que tenía una pata a medio levantar
 ('SVVOT', .8, [R('8:00', 'CIUDAD REJILLA · MARTES 12 DE ENERO', '#c8d0d8'), P(3.0, 'vestibulo'),
   L('becarioA', 'Hemos buscado «votar» en el archivo.', 'bajito', {}, k='archivo'), L('becarioA', 'No consta.', 'bajito', {}, k='noconsta', hold=.6),
   L('lina', 'Por eso hemos traído a un notario.', 'normal', H, k='notario'),
   L('severino', 'Severino Mansilla. Junta electoral. Desde hace diez minutos.', 'lento', {}, k='junta'), P(2.0, 'arco'),
   L('prospero', '¡Buenos días! Yo me quedo aquí. Estoy expulsado.', 'normal', H, k='expulsado'),
   L('becario', '¿Por qué?', 'bajito', W_, k='porque', hold=.4), L('prospero', 'Por exceso de amabilidad.', 'normal', H, k='amabilidad'),
   L('becario', '...¿Eso se puede?', 'bajito', W_, k='sepuede', hold=.7),
   L('becarioA', 'Usted ganó unas elecciones. Vuelva. Mande usted.', 'bajito', {}, k='vuelva'),
   L('prospero', 'Yo ya tengo pueblo, hijo.', 'normal', {}, k='pueblo'),
   L('prospero', 'Votar es decidir juntos. Uno por uno. Y luego se cuenta.', 'normal', H, k='votar'),
   L('becario', '¿Y quién lo sella?', 'bajito', {}, k='sella', hold=.5), L('severino', 'Yo. Doy fe.', 'lento', H, k='doyfe', hold=.6), P(1.8, 'reglas'),
   L('severino', 'Uno. Vale lo que pone el papel.', 'lento', {}, k='regla1'),
   L('severino', 'Dos. La urna es el reloj de fichar. Un becario, un clac.', 'lento', {}, k='regla2'),
   L('severino', 'Tres. Los observadores observan. No tocan.', 'lento', {}, k='regla3', hold=.6), P(1.6, 'miranR'),
   L('ramiro', '...Cuac.', 'bajito', {}, k='cuac', hold=.6),
   L('severino', 'Candidaturas, hasta las doce. Se vota el viernes.', 'lento', {}, k='viernes', hold=.6), P(1.0)]),
 # la mesa de la junta electoral (el mostrador del vestíbulo, con un rótulo: CANDIDATURAS · FORMULARIO E-1). Una cola de tres.
 #   gira: Dúplex se da la vuelta (la cara de atrás) · pam1/pam2/pam3: el sello ADMITIDA / ADMITIDO · nosale: el becario mira atrás: ya hay cola
 #   detrás de él, y en Rejilla nadie se sale de una cola · pam3: inserto del E-1 con la línea «Nombre» vacía · tac: tac, tac, tac: todos se vuelven;
 #   la figura plastificada cruza el vestíbulo · miran: todas las cabezas, a Ramiro · tiende: la Copia se tumba sobre la mesa como una cartulina (¡PLAF!) ·
 #   original: Severino mira por encima de las gafas… a Ramiro · coteja2: la Copia se desliza al lado de Ramiro; Severino los compara con lupa
 #   (inserto del cotejo: los dos, lado a lado, tres marcas) · pam4: ¡PAM! «COMPULSADA» sobre el plástico · patada: la pata de Ramiro sube · baja: y baja
 ('SVCAN', .8, [R('10:30', 'CANDIDATURAS · FORMULARIO E-1', '#ffe08a'), P(2.8, 'mesa'),
   L('duplex', 'Madame Dúplex. Vuelvo a casa, queridos.', 'normal', H, k='duplex'), L('severino', '¿Programa?', 'lento', {}, k='programa', hold=.4),
   L('duplex', 'Subiré los descansos.', 'normal', H, k='subire', hold=.3), P(.9, 'gira'), L('duplex', 'Bajaré los descansos.', 'bajito', BK, k='bajare', hold=.5),
   L('severino', '¿Cuál de las dos?', 'lento', W_, k='cual', hold=.4), L('duplex', 'Las dos. Por eso soy la mejor.', 'normal', H, k='lasdos', hold=.5), P(1.3, 'pam1'),
   L('tarifa', 'Don Tarifa. Su voto, a precio de mercado.', 'normal', {}, k='tarifa'),
   L('tarifa', 'Votarme cuesta dos almadólares. La papeleta, aparte.', 'normal', {}, k='cuesta'),
   L('severino', 'El voto es gratis.', 'lento', {}, k='gratis', hold=.4), L('tarifa', '¡Nada es gratis, notario!', 'grito', A_, k='nada', hold=.5), P(1.3, 'pam2'),
   L('blas', 'Perdone. ¿Esta es la cola de fichar?', 'bajito', {}, k='cola'), L('severino', 'Es la de candidatos.', 'lento', {}, k='candidatos', hold=.4),
   L('blas', 'Ah.', 'bajito', W_, k='ah', hold=.5), P(2.0, 'nosale'), L('blas', '...Pues ya que estoy.', 'bajito', {}, k='yaque', hold=.5),
   L('severino', 'Nombre.', 'lento', {}, k='nombre', hold=.4), L('blas', 'No tengo.', 'bajito', S_, k='notengo', hold=.5),
   L('severino', 'En blanco, entonces. Consta.', 'lento', {}, k='enblanco', hold=.6), P(1.8, 'pam3'), P(3.0, 'tac'),
   L('severino', 'Nombre.', 'lento', {}, k='nombre2', hold=.4), L('copia', 'Ramiro Lagos.', 'copia', CP, k='ramirolagos', hold=.9), P(2.2, 'miran'),
   L('lina', 'Jefe. ¿Usted se ha presentado?', 'prisa', W_, k='presentado'), L('ramiro', 'Yo no.', 'normal', A_, k='yono', hold=.5),
   L('severino', '¿Documento?', 'lento', {}, k='documento', hold=.4), P(1.8, 'tiende'),
   L('severino', 'Esto es una copia.', 'lento', W_, k='escopia'), L('severino', 'Una copia solo vale si se coteja con el original.', 'lento', {}, k='coteja', hold=.5), P(1.6, 'original'),
   L('severino', '¿Hay algún original en la sala?', 'lento', {}, k='algun', hold=.6), L('lina', 'Jefe. No se mueva.', 'bajito', W_, k='nosemueva', hold=.4), P(2.6, 'coteja2'),
   L('severino', 'Pico. Sombrero. Gabardina. Coincide.', 'lento', {}, k='coincide', hold=.5),
   L('ramiro', '¡Cuac!', 'grito', A_, k='cuacR', hold=.3), L('copia', 'Cuec.', 'copia', CP, k='cuecC', hold=.5), L('severino', '...Casi.', 'lento', {}, k='casi', hold=.5),
   L('severino', 'El reglamento dice lo que dice. Copia compulsada.', 'lento', S_, k='compulsada', hold=.5), P(1.8, 'pam4'),
   L('severino', 'Vale lo mismo que el original. ...Doy fe.', 'lento', S_, k='lomismo', hold=.7), P(1.6, 'patada'),
   L('lina', 'Jefe. Los observadores observan.', 'bajito', {}, k='observan', hold=.6), P(2.0, 'baja'),
   L('copia', '...Observan.', 'copia', CP, k='eco1', hold=.9), P(1.2)]),
 # ACTO III · LA CAMPAÑA, miércoles. La calle de Rejilla con los carteles: DÚPLEX «LAS DOS COSAS», TARIFA «SU VOTO, A PRECIO DE MERCADO», un folio en
 #   blanco con una flor pintada, y una fotocopia gris: «RAMIRO LAGOS · LO MISMO». Y dentro de la Torre, la planta 30.
 #   mitin: Dúplex en una tarima de cajas de folios · puesto: Tarifa con un puesto de folletos · eco: la Copia, quieta en un pasillo de la planta 30; los
 #   becarios pasan y le hablan: repite lo último que oye · duplexve: Dúplex la ve desde lejos · vaso: Ramiro, con un vaso de agua de observador,
 #   «tropieza»: el agua le cae encima a la Copia, hace gotas y resbala · alba: Alba y el becario sin nombre pegan su cartel (un folio en blanco)
 ('SVCAM', .8, [R('MIÉRCOLES 13', 'LA CAMPAÑA', '#ffe08a'), P(3.0, 'calle'), P(1.4, 'mitin'),
   L('duplex', '¡Más café!', 'normal', H, k='mascafe', hold=.3), L('duplex', 'Menos café.', 'bajito', BK, k='menoscafe', hold=.5),
   L('becario', 'Yo la voto. A una de las dos.', 'bajito', H, k='unadelas', hold=.5), P(1.4, 'puesto'),
   L('tarifa', 'Folletos. Un almadólar. El programa viene dentro.', 'normal', {}, k='folletos'),
   L('becarioA', '¿Y qué pone?', 'bajito', {}, k='quepone', hold=.3), L('tarifa', 'Eso es otro almadólar.', 'normal', H, k='otro', hold=.6), P(2.4, 'eco'),
   L('becario', 'A mí me gustaría ver el mar.', 'bajito', {}, k='elmar', hold=.4), L('copia', 'Ver el mar.', 'copia', CP, k='ecomar', hold=.6),
   L('becario', '¡Me ha entendido!', 'bajito', H, k='entendido', hold=.5),
   L('becarioA', 'Yo, dormir la siesta.', 'bajito', {}, k='siesta', hold=.3), L('copia', 'Dormir la siesta.', 'copia', CP, k='ecosiesta', hold=.6),
   L('becarioA', '¡Es lo que yo pienso!', 'bajito', H, k='pienso', hold=.6), P(1.8, 'duplexve'),
   L('duplex', 'Esa es mía, queridos. La imprimí yo.', 'normal', W_, k='esmia'), L('duplex', '...Y me salió demasiado bien.', 'bajito', BK, k='demasiado', hold=.7), P(2.2, 'vaso'),
   L('lina', 'Jefe. Eso es tocar.', 'bajito', {}, k='tocar', hold=.3), L('ramiro', 'Se me ha caído.', 'normal', {}, k='caido', hold=.5),
   L('copia', 'Una copia no se moja.', 'copia', CP, k='nomoja2', hold=.5), L('duplex', 'Eso lo decía yo. Y era mentira.', 'bajito', BK, k='mentira', hold=.7), P(2.0, 'alba'),
   L('b48', '¿Y tú qué prometes?', 'bajito', AL, k='prometes'), L('blas', 'No lo sé. Yo venía a fichar.', 'bajito', S_, k='fichar', hold=.5),
   L('b48', 'Pues pon eso.', 'bajito', ALH, k='poneso', hold=.4), L('blas', '¿«No lo sé»?', 'bajito', W_, k='nolose', hold=.4),
   L('b48', 'Es lo más verdadero que he oído aquí.', 'bajito', ALH, k='verdadero', hold=.8), P(1.2)]),
 # EL DEBATE, jueves, en la planta 30: cuatro atriles hechos con cajas de folios delante de las mesas; los becarios, cada uno en su mesa, como
 #   siempre. Lola Frecuencia lo retransmite subida a una mesa. Severino cronometra (es un reloj: se mira a sí mismo).
 #   turno: el becario sin nombre en su atril, que le viene grande (está subido a un paquete de folios) · murmullo · silencio: nadie les había
 #   preguntado nunca; los sellos se paran · tacdeb: el atril de la Copia; tac · aplauso: aplauden: han oído lo suyo con la voz del héroe ·
 #   levanta: Ramiro se pone de pie entre el público · duda: la sala mira de uno a otro
 ('SVDEB', .8, [R('JUEVES 14', 'EL DEBATE · PLANTA 30 · EN DIRECTO POR RADIO MEDIALUNA', '#f8a8c8'), P(3.0, 'debate'),
   L('lola', 'Radio Medialuna, en directo desde Rejilla. Primera pregunta.', 'prisa', H, k='directo'),
   L('lola', '¿Qué harán ustedes el lunes?', 'prisa', {}, k='lunes', hold=.4),
   L('duplex', 'Trabajar más.', 'normal', H, k='mas', hold=.25), L('duplex', 'Trabajar menos.', 'bajito', BK, k='menos', hold=.4), L('severino', 'Tiempo.', 'lento', {}, k='tiempo1', hold=.3),
   L('tarifa', 'Esa respuesta vale tres almadólares.', 'normal', {}, k='tres'), L('lola', 'No hay presupuesto.', 'prisa', {}, k='presupuesto', hold=.3),
   L('tarifa', 'Pues no hay respuesta.', 'normal', A_, k='nohay', hold=.5), P(1.6, 'turno'),
   L('blas', 'Yo... no lo sé.', 'bajito', S_, k='nose'), P(1.8, 'murmullo'), L('blas', '¿Qué queréis hacer vosotros?', 'bajito', {}, k='vosotros', hold=.9), P(2.8, 'silencio'),
   L('becario', '...Salir a las cinco.', 'bajito', {}, k='cinco', hold=.4), L('becarioA', 'Una planta. De las de verdad.', 'bajito', {}, k='planta', hold=.4),
   L('becario', 'Que alguien nos pregunte.', 'bajito', {}, k='pregunte', hold=.8), P(1.6, 'tacdeb'),
   L('copia', 'Salir a las cinco.', 'copia', CP, k='eco5', hold=.3), L('copia', 'Una planta.', 'copia', CP, k='ecoplanta', hold=.3),
   L('copia', 'Que alguien nos pregunte.', 'copia', CP, k='ecopregunte', hold=.7), P(2.6, 'aplauso'),
   L('becarioA', '¡Lo ha dicho todo!', 'bajito', H, k='todo', hold=.4), L('lina', '¡Solo lo ha repetido!', 'prisa', A_, k='repetido', hold=.3),
   L('becarioA', 'Pero a él se le entiende.', 'bajito', H, k='entiende', hold=.6), P(1.4, 'levanta'),
   L('ramiro', 'Ese no soy yo.', 'normal', A_, k='nosoyyo', hold=.6), L('copia', 'Ese no soy yo.', 'copia', CP, k='econosoy', hold=.9), P(2.2, 'duda'),
   L('severino', 'Consta que lo han dicho los dos.', 'lento', S_, k='losdos', hold=.8), P(1.2)]),
 # LA VÍSPERA, jueves por la noche. La máquina de café de la planta 30 y la ventana que Ramiro abrió de una patada: sigue abierta. Fuera, las
 #   luces de Rejilla; en el alféizar, un avión de papel. Alba y el becario sin nombre, con un vaso cada uno.
 #   ramiro: más allá, en el ventanal, Ramiro se mira en el cristal; Lina a su lado · reflejo: en el cristal oscuro, detrás del reflejo de Ramiro,
 #   una segunda fedora, brillante, al fondo de la planta. Tac. Cuando se vuelve, no hay nadie.
 ('SVNOC', .8, [R('22:10', 'PLANTA 30 · LA VENTANA QUE SE ABRE', '#f0c8d8'), P(3.2, 'ventana'),
   L('blas', '¿Y si gano?', 'bajito', S_, k='sigano'), L('b48', 'Pues preguntas. Como hoy.', 'bajito', ALH, k='preguntas'),
   L('blas', '¿Y si preguntan ellos? Yo no sé mandar.', 'bajito', S_, k='mandar', hold=.5),
   L('b48', 'Yo tardé un rato largo en saber qué quería desayunar.', 'bajito', AL, k='desayunar', hold=.5),
   L('blas', '¿Y qué querías?', 'bajito', {}, k='querias', hold=.3), L('b48', 'Despacio.', 'bajito', ALH, k='despacio', hold=.9), P(2.6, 'ramiro'),
   L('lina', 'Jefe. Usted abrió esta ventana. Se acuerdan de eso.', 'normal', {}, k='abrio'), L('ramiro', 'Yo no quiero mandar.', 'normal', S_, k='noquiero', hold=.5),
   L('lina', 'Ya. Por eso le votan.', 'normal', S_, k='poreso', hold=.5), L('lina', 'Y él no dice que no.', 'normal', {}, k='nodice', hold=.9), P(3.0, 'reflejo'), P(1.0)]),
 # ACTO IV · EL VIERNES, a las ocho. El vestíbulo: la cola; el reloj de fichar lleva un cartón encima: URNA. Cada becario coge una papeleta (una
 #   tarjeta con cuatro casillas: DÚPLEX · TARIFA · ________ · RAMIRO LAGOS), marca una y ¡CLAC!
 #   cola: la cola y el inserto de la papeleta · duplexvota: Dúplex vota, se da la vuelta y vuelve a votar · tarifavota: el peaje de Tarifa delante de
 #   la urna (PEAJE DE VOTO), sin clientes; él, delante de la ranura · copiavota: la Copia vota: tac, tac, ¡CLAC! · ultimo: el último de la cola: el
 #   becario sin nombre, con la papeleta en la mano. Mira la línea en blanco. Mira «RAMIRO LAGOS». Mucho rato. ¡CLAC! (no se ve qué ha marcado)
 ('SVDIA', .8, [R('8:00', 'VIERNES 15 DE ENERO · SE VOTA', '#c8d0d8'), P(3.2, 'cola'),
   L('becario', '¿A quién votas?', 'bajito', {}, k='aquien', hold=.3), L('becarioA', 'En blanco.', 'bajito', H, k='blanco', hold=.3),
   L('becario', '¿Eso vale?', 'bajito', W_, k='vale', hold=.3), L('severino', 'Es el candidato número tres. Vale.', 'lento', {}, k='numtres', hold=.5), P(2.0, 'duplexvota'),
   L('severino', 'Madame. Un voto.', 'lento', {}, k='unvoto', hold=.3), L('duplex', 'Somos dos, querido.', 'normal', H, k='somosdos', hold=.4),
   L('severino', 'Uno vale. El otro es copia.', 'lento', {}, k='otrocopia', hold=.6), P(1.6, 'tarifavota'),
   L('tarifa', 'Votarme a mí me cuesta dos almadólares.', 'normal', S_, k='mecuesta'), L('tarifa', '...No me lo puedo permitir.', 'normal', S_, k='permitir', hold=.7),
   P(2.6, 'copiavota'), P(4.2, 'ultimo'), P(1.2)]),
 # EL RECUENTO, a las seis. Severino, ante una pizarra con cuatro columnas; las papeletas salen del reloj de una en una.
 #   carrera: las dos columnas suben a la par (el marcador: 700–700… 1.400–1.400) · queda: queda una papeleta en la ranura · saca: la saca despacio,
 #   la lee; se le caen las manecillas · vitores: vítores; los becarios se vuelven hacia el Ramiro de verdad; confeti de formularios · tacrec: tac,
 #   tac, tac: los vítores se apagan; la plastificada se para debajo de la pizarra · blasmira: el becario sin nombre, pequeño, junto al reloj
 ('SVREC', .8, [R('18:00', 'EL RECUENTO', '#ffe08a'), P(2.8, 'pizarra'),
   L('severino', 'Madame Dúplex. Un voto. Y una copia.', 'lento', {}, k='rduplex'), L('duplex', 'Me he votado. Y me he votado en contra.', 'bajito', BK, k='encontra', hold=.5),
   L('severino', 'Don Tarifa. Cero.', 'lento', {}, k='rtarifa', hold=.3), L('tarifa', 'Me sale a devolver.', 'normal', S_, k='devolver', hold=.6), P(3.4, 'carrera'),
   L('severino', 'En blanco, mil cuatrocientos noventa y nueve.', 'lento', {}, k='rblanco', hold=.5),
   L('severino', 'Ramiro Lagos, mil cuatrocientos noventa y nueve.', 'lento', {}, k='rramiro', hold=.5), P(2.0, 'queda'),
   L('severino', 'Queda una.', 'lento', W_, k='quedauna', hold=.8), P(3.4, 'saca'), L('severino', '...Ramiro Lagos.', 'lento', S_, k='gana', hold=1.0), P(2.6, 'vitores'),
   L('becario', '¡Ha ganado el pato de la ventana!', 'bajito', H, k='elpato', hold=.4), L('ramiro', 'Yo no.', 'normal', S_, k='yono2', hold=.6), P(2.8, 'tacrec'),
   L('lina', '¡Protesto! ¡Es una copia!', 'grito', A_, k='protesto', hold=.4), L('severino', 'Compulsada. La compulsé yo.', 'lento', S_, k='compulse', hold=.5),
   L('severino', 'Lo que sale de la urna no se toca. Ni un observador.', 'lento', {}, k='nosetoca', hold=.5),
   L('severino', 'Es legal. Doy fe.', 'lento', S_, k='legal', hold=.4), L('severino', '...Y no me gusta.', 'lento', S_, k='nomegusta', hold=.9), P(1.8, 'blasmira'),
   L('blas', 'La última era la mía.', 'bajito', S_, k='lamia', hold=.6), L('b48', '¿Te has votado en contra?', 'bajito', ALW, k='tambien', hold=.4),
   L('blas', 'He votado al que abrió la ventana.', 'bajito', S_, k='alque', hold=.5), L('blas', 'Yo no sé mandar. Él sí.', 'bajito', S_, k='elsi', hold=.6),
   L('ramiro', 'Ese no soy yo.', 'normal', S_, k='nosoy2', hold=.5), L('blas', '...¿Y entonces quién es?', 'bajito', W_, k='quienes', hold=1.0), P(1.4)]),
 # QUIEN FIRMA, MANDA. La Copia cruza el vestíbulo hasta el ascensor; el contador de plantas sube hasta 100. La planta 100 (el Club, a oscuras):
 #   donde estuvo la cuarta silla queda un rectángulo limpio en la moqueta. Sobre la mesa, un formulario. Firma.
 #   ascensor · cien: la planta 100 · firma: la firma («Ramiro Lagos») y un sellito: (copia) · tubo: planta 30: ¡FLOP!, el primer formulario que baja
 #   FIRMADO en semanas · circular: inserto: «CIRCULAR N.º 1 · Mañana, a las ocho. · Fdo.: Ramiro Lagos (copia compulsada)» · megaf: la bocina,
 #   apagada desde el lunes: el piloto verde se enciende · sellan: los sellos vuelven, todos a la vez; Lina cierra los ojos ·
 #   piensa: el becario mira su pegatina («HOLA, ME LLAMO ______») y escribe
 ('SVFIR', .6, [P(3.0, 'ascensor'), P(2.8, 'cien'), P(3.4, 'firma'), P(2.6, 'tubo'),
   L('becarioA', '¡Ha vuelto firmado!', 'bajito', H, k='firmado', hold=.4), L('becario', '¿Qué pone?', 'bajito', {}, k='quepone2', hold=.4), P(1.8, 'circular'),
   L('becarioA', '«Circular número uno. Mañana, a las ocho».', 'bajito', {}, k='circ1', hold=.6), L('becario', '...Lo de ayer.', 'bajito', {}, k='deayer', hold=.6),
   L('becarioA', '¡Hay circular!', 'bajito', H, k='haycircular', hold=.6), P(2.2, 'megaf'),
   L('megafonia', 'Atención. Dirección les recuerda: mañana, a las ocho.', 'megafonia', {}, k='recuerda', hold=.6), P(2.6, 'sellan'),
   L('severino', 'Joven. Mil cuatrocientos noventa y nueve votos. Constan.', 'lento', {}, k='constan'),
   L('severino', 'Para el acta necesito un nombre.', 'lento', {}, k='acta', hold=.5), P(2.6, 'piensa'),
   L('blas', '...Blas.', 'bajito', NB, k='blas', hold=.5), L('b48', '¿Blas?', 'bajito', ALH, k='blasq', hold=.3),
   L('blas', 'De «en blanco». Es lo que me han votado.', 'bajito', NBH, k='deblanco', hold=.6),
   L('severino', 'Blas. Jefe de la oposición. Doy fe.', 'lento', H, k='oposicion', hold=.5),
   L('blas', '¿Y qué hace la oposición?', 'bajito', {**NB, 'wide': True}, k='quehace', hold=.3), L('lina', 'Preguntar.', 'normal', H, k='preguntar', hold=1.0), P(1.2)]),
 # EPÍLOGO · la calle de Rejilla, de noche. La Torre con la planta 100 encendida por primera vez desde Reyes. Ramiro, Lina y Madame Dúplex.
 #   mira: Ramiro levanta la vista hacia la planta 100 · pausa · cien2: la planta 100 por dentro: la Copia de pie ante el ventanal, con la
 #   cuadrícula de la ciudad reflejada en el plástico; detrás, la silla de Dirección · silla: mira la silla; se mira; se queda de pie
 ('SVFIN', .8, [R('20:30', 'CIUDAD REJILLA', '#c8d0d8'), P(3.2, 'calle'),
   L('duplex', 'La imprimí yo, querido. Sé de qué está hecha.', 'normal', {}, k='hecha'),
   L('duplex', '...Pero ahora lleva plástico. Y eso no lo puse yo.', 'bajito', BK, k='plastico', hold=.6),
   L('lina', 'Jefe. ¿Y ahora?', 'normal', S_, k='yahora', hold=.5), P(2.0, 'mira'), L('ramiro', 'Ahora es legal.', 'normal', S_, k='eslegal', hold=.6), P(1.6, 'pausa'),
   L('ramiro', '...De momento.', 'normal', {}, k='demomento', hold=1.0), P(3.0, 'cien2'),
   L('megafonia', 'Dirección, por favor. La esperan en su silla.', 'megafonia', {}, k='susilla', hold=.5), P(3.0, 'silla'),
   L('copia', '...Cuec.', 'copia', CP, k='cuecfin', hold=1.0), P(1.6)]),
 # CARTEL · la papeleta: «RAMIRO LAGOS VOLVERÁ». ¡PAM!: un sello morado, «COPIA COMPULSADA», le cae encima. Debajo, a boli: «(el original)».
 ('SVCAR', 0, [P(13.0)]),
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
          '   SOLO PARA TUS VOTOS · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena SV* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

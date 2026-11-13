"""Operación Tóner · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (TN*.A, TN*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: TNDUE.golpe1 es el segundo en que empieza el primer intercambio; TNDUE.dospatosE, cuando se cierra la caja de «Dos patos. Una copistería.».
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
Quién es quién en `who`: `copia` (Ramiro Copia, plastificada y compulsada), `blas` (jefe de la oposición, con su nombre en la pegatina),
`b48` (Alba, con su lazo y sin corbata), `megafonia` (la cinta: sin retrato), `becario` / `becarioA`.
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
AL = {'lazo': True, 'sinCorbata': True}; ALH = {**AL, 'happy': True}; ALW = {**AL, 'wide': True}; ALS = {**AL, 'sad': True}   # Alba
BK = {'back': True, 'angry': True}                      # la cara de atrás de Madame Dúplex (BANDEJA 2): lo que piensa de verdad
CP = {'spy': True, 'shades': True}                      # la Copia
NB = {'nombre': True}; NBH = {**NB, 'happy': True}; NBS = {**NB, 'sad': True}; NBW = {**NB, 'wide': True}   # Blas
SCENES = [
 # PRÓLOGO · el vestíbulo de la Torre, lunes 18 de enero, a las ocho. Hay jefe: la megafonía vuelve a sonar. Junto al reloj de fichar, una
 #   plastificadora pequeña: cada tarjeta sale sellada («MAÑANA · 8:00») y plastificada. La Copia cumple lo que se pidió en el debate… en copia.
 #   vestibulo: la cola · tarjeta: inserto: la tarjeta bajo plástico; un boli intenta tachar el «8:00» y resbala (ñiiic) · deseos: tres planos
 #   cortos: una mesa con la FOTO plastificada de una planta; el reloj de pared con un «17:00» plastificado pegado encima; un formulario
 #   plastificado: «¿ESTÁ USTED CONFORME? [X] SÍ» · blas: Blas levanta la mano en la cola · mira: todos miran a la plastificadora
 ('TNPRO', 1.0, [R('8:00', 'CIUDAD REJILLA · LUNES 18 DE ENERO', '#c8d0d8'), P(3.0, 'vestibulo'),
   L('megafonia', 'Buenos días. Dirección les desea una jornada idéntica.', 'megafonia', {}, k='buenos'), P(2.6, 'tarjeta'),
   L('becarioA', 'No se puede tachar.', 'bajito', {}, k='tachar', hold=.4), L('becario', 'No hace falta. Ya viene escrito.', 'bajito', {}, k='escrito', hold=.7), P(2.2, 'deseos'),
   L('becario', 'Pedí una planta. Me han dado la foto.', 'bajito', S_, k='foto'), L('becarioA', 'Plastificada. No hay que regarla.', 'bajito', {}, k='regarla', hold=.4),
   L('becario', '...Ni crece.', 'bajito', S_, k='nicrece', hold=.8), P(1.8, 'blas'),
   L('blas', 'Pregunta de la oposición. ¿Por qué se plastifica todo?', 'bajito', NB, k='pregunta'),
   L('megafonia', 'Circular número tres. Conservación de la oposición. Jueves, a las nueve.', 'megafonia', {}, k='circular3', hold=.6),
   L('blas', '...¿Conservación?', 'bajito', NBW, k='conservacion', hold=.6), P(2.4, 'mira'), P(1.0)]),
 ('TNTTL', 0, [P(11.0)]),
 # ACTO I · A.L.M.A., martes por la tarde; fuera llueve. Ramiro, delante del corcho: su foto y la de la Copia, unidas por un hilo rojo. Rosa
 #   ha venido de la cocina. La Tetera, en su cajón de inventos. Madame Dúplex, junto a la estufa.
 #   nave: general · llega: la puerta: entran Lina y Alba, mojadas; Alba trae un avión de papel plastificado, tieso · avion: inserto del avión
 #   plastificado; bajo el plástico, a mano: «El jueves me plastifican. ¿Por qué?» · goma: la Tetera saca la goma de borrar copias (rosa y azul,
 #   con el rótulo A.G.U.A.) · consola: Dúplex enseña una copia vieja de la pantalla del Gran Escáner: «TRABAJO EN COLA: 1 · OPERACIÓN TÓNER»
 ('TNALM', .8, [R('19:00', 'A.L.M.A. · MARTES 19 DE ENERO', '#ffe08a'), P(3.0, 'nave'),
   L('rosa', 'Lleva tres días mirando ese corcho, Lagos.', 'normal', {}, k='corcho'), L('ramiro', 'La votaron. Es legal.', 'normal', S_, k='eslegal', hold=.5),
   L('tetera', 'Patada a un jefe elegido: golpe de Estado, cielo.', 'normal', {}, k='golpe'), L('ramiro', 'Ya lo sé.', 'normal', S_, k='yalose', hold=.6), P(2.6, 'llega'),
   L('b48', 'Es de Blas. Lo ha mandado en el siete. Ya no vuelan.', 'bajito', ALS, k='novuelan'), P(2.4, 'avion'),
   L('lina', '«Conservación de la oposición». Lo van a meter en la máquina.', 'prisa', A_, k='maquina'),
   L('duplex', 'Lo plastificado no cambia, queridos. Ni se moja, ni se borra, ni crece.', 'normal', {}, k='nocambia'),
   L('duplex', 'Es el empleado perfecto.', 'bajito', BK, k='perfecto', hold=.6), P(1.6, 'consola'),
   L('duplex', 'Y hay algo peor. Dejé un trabajo en cola. «Copiar Almagre».', 'normal', S_, k='encola'),
   L('duplex', 'Lo llamé Operación Tóner. Tenía un mal día.', 'normal', {}, k='malDia', hold=.4),
   L('lina', '¿Y quién puede lanzarlo?', 'prisa', W_, k='lanzarlo', hold=.3), L('duplex', 'Quien firme por Dirección.', 'bajito', BK, k='firme', hold=.9), P(1.8, 'goma'),
   L('tetera', 'Para las copias tengo esto. Nunca la hemos estrenado.', 'normal', H, k='estrenado'),
   L('ramiro', '¿Cuac?', 'normal', {}, k='cuac', hold=.3), L('tetera', 'Solo copias, cielo.', 'normal', H, k='solocopias', hold=.5),
   L('lina', 'Jefe. Hay otra circular. «No puede haber dos Ramiro Lagos en plantilla».', 'normal', S_, k='circular2'),
   L('ramiro', '¿Y el que sobra?', 'normal', {}, k='sobra', hold=.4), L('duplex', 'El original... al archivo.', 'bajito', BK, k='alarchivo', hold=.9),
   L('rosa', 'Allí no eres la ley, Lagos.', 'normal', {}, k='laley'), L('ramiro', 'No voy a por ella. Voy a por Blas.', 'normal', {}, k='porblas', hold=.5),
   L('rosa', '¿Vuelves mañana?', 'normal', {}, k='vuelves', hold=.4), L('ramiro', 'Todos los días.', 'normal', {}, k='todos', hold=.9), P(1.2)]),
 # ACTO II · LA VENTANA. Jueves, 8:40, la planta 30. Lina, Alba y una caja de cartón con dos agujeros (Ramiro) cruzan la planta de camino al
 #   ascensor. La ventana que Ramiro abrió de una patada sigue abierta… y PLASTIFICADA: una lámina de plástico tensada con celo sobre el hueco;
 #   el viento la hincha como una vela; por fuera, pegado al plástico, un avión de papel que no pudo salir. En cada mesa, una foto de planta.
 #   planta30: general; los sellos · ventana: el plano de la ventana · caja: la caja se queda quieta delante de la ventana; por los agujeros, dos ojos
 ('TNVEN', .8, [R('8:40', 'PLANTA 30 · JUEVES 21 DE ENERO', '#c8d0d8'), P(3.0, 'planta30'), P(2.4, 'ventana'),
   L('b48', 'La ventana.', 'bajito', ALS, k='laventana', hold=.4), L('lina', 'La han plastificado.', 'normal', S_, k='plastificado', hold=.5),
   L('becario', 'Así no entra frío.', 'bajito', {}, k='frio', hold=.3), L('becarioA', 'Ni sale nada.', 'bajito', S_, k='nisale', hold=.8), P(2.8, 'caja'),
   L('ramiro', '...Cuac.', 'bajito', S_, k='cuac', hold=.7), P(1.0)]),
 # ACTO II · la copistería de la planta 50, jueves, 8:55. «Conservación de la oposición»: Blas, de pie junto a la bandeja de entrada de la
 #   plastificadora, con su flor en la mano. El encargado de la visera, de operario. En las estanterías, lo que ya se ha conservado.
 #   enciende: piloto rojo → verde; los rodillos giran; aire caliente · tumba: Blas se tumba en la bandeja, con la flor sobre el pecho ·
 #   caja: una caja de cartón con dos agujeros avanza pegada a la pared, hacia el enchufe; Lina y Alba, en la puerta · patada: ¡PAF! una pata sale
 #   de la caja y arranca el enchufe; la máquina se para con la flor ya entre los rodillos · flor: la flor sale por el otro lado, plastificada;
 #   Blas, entero · tac: tac, tac, tac, por el pasillo
 ('TNCOP', .8, [R('8:55', 'PLANTA 50 · JUEVES 21 DE ENERO', '#c8d0d8'), P(3.0, 'copisteria'),
   L('megafonia', 'Conservación de la oposición. Túmbese en la bandeja. Gracias.', 'megafonia', {}, k='tumbese'),
   L('blas', '¿Duele?', 'bajito', NBW, k='duele', hold=.3), L('becario', 'No lo sé. Usted es el primero.', 'bajito', {}, k='primero', hold=.4),
   L('blas', '¿Y después puedo preguntar?', 'bajito', NB, k='despues', hold=.3), L('becario', 'Después no hace falta.', 'bajito', S_, k='nohacefalta', hold=.7),
   P(2.2, 'enciende'), P(2.4, 'tumba'), P(2.8, 'caja'),
   L('megafonia', 'Plastificando en tres. Dos.', 'megafonia', {}, k='tresdos', hold=.2), P(1.6, 'patada'), P(2.4, 'flor'),
   L('blas', '...Sigo siendo de cartón.', 'bajito', NBW, k='decarton', hold=.5),
   L('lina', 'Jefe. Esta vez sí era el enchufe.', 'normal', H, k='enchufe'), L('ramiro', 'Para eso sí.', 'normal', {}, k='paraesosi', hold=.6),
   L('blas', 'Mi flor.', 'bajito', NBS, k='miflor', hold=.4), L('b48', 'Ya no se marchita.', 'bajito', AL, k='marchita', hold=.3), L('blas', 'Ni huele.', 'bajito', NBS, k='nihuele', hold=.8),
   L('megafonia', 'Incidencia en la plastificadora. Dirección baja.', 'megafonia', {}, k='baja', hold=.5), P(3.0, 'tac'), P(.6)]),
 # ACTO III · EL DUELO, en la misma copistería, entre las filas de copiadoras. La Copia no pega: DEVUELVE. Una barra de luz de escáner le recorre
 #   la cartulina, el pato impreso cambia a la postura que acaba de ver, y la cartulina entera, rígida, da ese mismo golpe.
 #   entra: la Copia en la puerta, con la luz detrás; Ramiro sale de la caja y se coloca el sombrero · guardia: a 220 cm; Ramiro en guardia;
 #   la barra de escáner: la Copia, impresa en guardia · golpe1: Ramiro: ¡PAF! (canto de ala): rebota en el plástico (¡BOING!); escáner; la
 #   cartulina pivota: ¡PAF!, el mismo golpe; Ramiro se tambalea · golpe2: patada voladora ¡ZAS!; la cartulina se va atrás y vuelve; escáner; la
 #   misma patada: Ramiro vuela contra un palé de folios · agua: Ramiro coge la garrafa del dispensador y se la echa entera: ¡CHOF!; las gotas
 #   resbalan; Ramiro salta de espaldas al charco, como en el tejado; la Copia entra en el charco: nada · lanza: Lina lanza la goma ·
 #   goma: Ramiro frota la goma contra el plástico: ¡ÑIIIC, ÑIIIC!; no borra nada; la goma se gasta hasta ser una miga · scan3: escáner: la Copia
 #   le frota el sombrero a Ramiro con una esquina: ñic; a Ramiro no le pasa nada · tercera: Ramiro, agotado, lo da todo: la patada de la grulla;
 #   vuelve; sale despedido contra la plastificadora (aún caliente); se le cae el sombrero; la Copia, al seguirlo, queda junto a los rodillos ·
 #   esquina: el aire caliente tiembla: a la Copia SE LE LEVANTA UNA ESQUINA de la funda (¡tic!); se queda quieta; retrocede y aprieta la esquina
 #   contra la pared: es lo primero que hace sin que nadie lo haya hecho antes · rodilla: Ramiro, con una rodilla en el suelo y sin sombrero; la
 #   Copia vuelve: tac, tac; se para encima de él
 ('TNDUE', .6, [P(3.2, 'entra'), L('ramiro', 'Dos patos. Una copistería.', 'normal', A_, k='dospatos', hold=.6), L('copia', 'Dos patos.', 'copia', CP, k='ecopatos', hold=.6), P(3.2, 'guardia'),
   L('lina', '¡Hace todo lo que usted hace!', 'prisa', W_, k='todo', hold=.3), L('duplex', 'No, querida. Hace todo lo que él ya ha hecho.', 'normal', {}, k='yahecho', hold=.6),
   P(4.8, 'golpe1'), P(5.4, 'golpe2'), L('ramiro', '¡Cuac!', 'grito', A_, k='cuacR', hold=.3), L('copia', 'Cuec.', 'copia', CP, k='cuecC', hold=.5), P(5.8, 'agua'),
   L('copia', 'Una copia no se moja.', 'copia', CP, k='nomoja', hold=.6), L('duplex', 'Eso lo dije yo. Y ahora es verdad.', 'bajito', BK, k='verdad', hold=.6), P(1.6, 'lanza'),
   L('lina', '¡Jefe! ¡La goma!', 'grito', {}, k='lagoma', hold=.3), P(4.8, 'goma'),
   L('ramiro', '...Solo copias.', 'normal', S_, k='solo', hold=.4), L('duplex', 'Copias de papel, querido. Esta lleva funda.', 'normal', S_, k='funda', hold=.5), P(3.0, 'scan3'),
   L('copia', '...Solo copias.', 'copia', CP, k='ecosolo', hold=.7), P(6.0, 'tercera'), P(4.6, 'esquina'),
   L('duplex', '¿Lo has visto, querida?', 'bajito', W_, k='visto', hold=.3), L('duplex', 'Todo lo plastificado tiene una esquina.', 'bajito', BK, k='esquinaL', hold=.9), P(3.8, 'rodilla'),
   L('copia', 'Ese no soy yo.', 'copia', CP, k='nosoyyo', hold=1.1), P(1.6)]),
 # AL ARCHIVO. Llegan dos becarios con una caja de cartón (ARCHIVO) y una lista. Son muy educados.
 #   llegan · duplex: Madame Dúplex da un paso al frente, con su cara más amable · buscan: los becarios repasan la lista, hoja a hoja
 ('TNARC', .6, [P(2.8, 'llegan'),
   L('megafonia', 'Circular número dos. No puede haber dos Ramiro Lagos en plantilla.', 'megafonia', {}, k='circular2'),
   L('megafonia', 'Vale el compulsado. El original, al archivo.', 'megafonia', {}, k='archivo', hold=.6),
   L('becario', 'Es lo que pone, señor. Lo sentimos mucho.', 'bajito', S_, k='lopone'), L('becarioA', 'La caja es de su talla.', 'bajito', {}, k='talla', hold=.5),
   L('lina', '¡No es un papel!', 'grito', A_, k='noespapel', hold=.3), L('becarioA', 'En Rejilla todo es un papel.', 'bajito', {}, k='todopapel', hold=.6), P(2.0, 'duplex'),
   L('duplex', 'Un momento, queridos. ¿El original consta en plantilla?', 'normal', H, k='consta'),
   L('becario', '...¿Cómo?', 'bajito', W_, k='como', hold=.3), L('duplex', 'Para archivar a alguien, tiene que constar.', 'normal', H, k='constar', hold=.4), P(3.0, 'buscan'),
   L('becarioA', 'No consta. Era observador.', 'bajito', {}, k='noconsta', hold=.4),
   L('duplex', 'Entonces no se archiva. Lo que no consta...', 'normal', H, k='loqueno', hold=.3), L('becario', '...se expulsa.', 'bajito', {}, k='seexpulsa', hold=.8),
   L('duplex', 'Es lo mejor que sé hacer con un reglamento, querido.', 'normal', S_, k='lomejor', hold=.5),
   L('ramiro', 'Expulsado.', 'normal', S_, k='expulsado', hold=.4), L('copia', 'Expulsado.', 'copia', CP, k='ecoexp', hold=.9), P(1.2)]),
 # EL UMBRAL. El vestíbulo. Ramiro, con el sombrero puesto otra vez, cruza el arco: rojo: «DUPLICADO · EXPULSADO». Al otro lado lo espera Don
 #   Próspero, que viene todas las mañanas a dar los buenos días desde la puerta.
 #   arco: Ramiro cruza; el arco pita · blas: dentro, Blas, con su flor plastificada, delante de la cola; la Copia pasa hacia el ascensor
 #   (tac, tac) · copiapara: la Copia se para; se vuelve (tac) · todos: la cola entera: bocadillos con «?» por todo el vestíbulo · atasco: la
 #   megafonía se atasca; la barra de escáner sube y baja por la cartulina de la Copia: no hay nada que copiar que sea una respuesta; se da la
 #   vuelta y se va: tac, tac, tac, el ascensor
 ('TNEXP', .8, [R('9:40', 'EL VESTÍBULO', '#c8d0d8'), P(3.4, 'arco'),
   L('prospero', '¡Agente! Bienvenido al umbral. Aquí se está muy bien.', 'normal', H, k='umbral'),
   L('prospero', '¿A usted por qué?', 'normal', {}, k='austed', hold=.3), L('ramiro', 'Por duplicado.', 'normal', S_, k='duplicado', hold=.4),
   L('prospero', 'A mí, por amable. Somos lo peor de esta ciudad.', 'normal', H, k='lopeor', hold=.7), P(2.4, 'blas'),
   L('blas', 'Pregunta de la oposición.', 'bajito', NB, k='preg'), L('megafonia', 'Las preguntas, por escrito. Por triplicado.', 'megafonia', {}, k='triplicado', hold=.3),
   L('blas', 'Esta es corta. ¿Por qué?', 'bajito', NB, k='porque', hold=.8), P(2.6, 'copiapara'),
   L('copia', '¿Por qué?', 'copia', CP, k='eco1', hold=.9),
   L('becario', '¿Por qué?', 'bajito', {}, k='pq1', hold=.2), L('becarioA', '¿Por qué?', 'bajito', {}, k='pq2', hold=.2), P(2.6, 'todos'),
   L('megafonia', 'Las preguntas, por... por... por...', 'megafonia', {}, k='porpor', hold=.4), P(3.6, 'atasco'),
   L('blas', 'No ha contestado.', 'bajito', NBW, k='nocontesta', hold=.4), L('b48', 'No puede. Solo copia.', 'bajito', AL, k='solocopia', hold=.5),
   L('lina', 'Pues seguid preguntando.', 'normal', H, k='seguid', hold=.4), L('blas', 'Tengo mil cuatrocientas noventa y nueve.', 'bajito', NBH, k='tengo', hold=.9), P(1.2)]),
 # YO ME MOJO. La calle de Rejilla, bajo la lluvia. Ramiro, sin paraguas, calado. Don Próspero le tiende el suyo. Lina, con su paraguas rosa.
 #   Madame Dúplex y Alba, en el portal.
 #   charco: Ramiro mira su reflejo en un charco… y se mete en él a propósito: ¡CHOF! · sale: se sacude; grazna · bus: llega el siete
 ('TNLLU', .8, [R('10:15', 'CIUDAD REJILLA · LLUEVE', '#c8d0d8'), P(3.2, 'calle'),
   L('prospero', 'Tenga, agente. Mi paraguas.', 'normal', H, k='paraguas'), L('ramiro', 'No hace falta.', 'normal', {}, k='nohace', hold=.4),
   L('lina', 'Jefe. Ha perdido.', 'normal', S_, k='perdido', hold=.4), L('ramiro', 'Sí.', 'normal', S_, k='si', hold=.8),
   L('duplex', '«Una copia no se moja. No grazna. No sonríe».', 'normal', S_, k='lema'), L('duplex', 'Lo escribí yo. Creía que eso era lo bueno.', 'bajito', BK, k='lobueno', hold=.7), P(3.2, 'charco'),
   L('ramiro', 'Yo me mojo.', 'normal', {}, k='memojo', hold=1.0), P(1.6, 'sale'), L('ramiro', '...Cuac.', 'normal', {}, k='cuac', hold=.6),
   L('lina', 'Ese sí es usted.', 'normal', H, k='esesi', hold=.5),
   L('b48', '¿Y ahora?', 'bajito', AL, k='yahora', hold=.3), L('ramiro', 'Ahora sé dónde tiene la esquina.', 'normal', {}, k='esquina', hold=.7),
   L('ramiro', 'Volveré.', 'normal', {}, k='volvere', hold=1.0), P(2.6, 'bus'), P(1.0)]),
 # EPÍLOGO · la planta 100. La Copia, de pie ante el ventanal; la lluvia corre por fuera del cristal. Detrás, la silla de Dirección. Sobre la
 #   mesa, plastificada, una orden sin firmar: «OPERACIÓN TÓNER · COPIAR ALMAGRE · Firma de Dirección: ________», y el boli pegado con celo.
 #   agujero: antes, la planta 30: un becario mira a los lados y, con la punta del boli, le hace un agujerito al plástico de la ventana: un hilo de aire;
 #   la foto plastificada de la planta tiembla · cien: el plano · orden: la orden sobre la mesa · esquina: junto al ventanal hay un radiador: se le levanta la esquina; la aprieta contra el
 #   cristal; vuelve a levantarse
 ('TNFIN', .8, [P(3.6, 'agujero'), P(3.2, 'cien'),
   L('megafonia', 'Parte de incidencias. Expulsados: uno. Última palabra registrada: «Volveré».', 'megafonia', {}, k='parte', hold=.6), P(3.0, 'orden'), P(3.2, 'esquina'),
   L('copia', 'Volveré.', 'copia', CP, k='volvere', hold=.8), L('copia', '...Cuec.', 'copia', CP, k='cuec', hold=1.0), P(1.6)]),
 # CARTEL · dos tarjetas de fichar, una al lado de la otra, iguales: «RAMIRO LAGOS VOLVERÁ». La de la derecha, gris de tóner y plastificada,
 #   con su sello COMPULSADA. La de la izquierda, mojada, con la tinta un poco corrida; debajo, a boli: «(este se moja)».
 ('TNCAR', 0, [P(13.0)]),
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
          '   OPERACIÓN TÓNER · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena TN* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

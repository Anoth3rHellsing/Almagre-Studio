"""Sin tiempo para marchitarse · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (MT*.A, MT*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: MTEPI.aque es el segundo en que empieza «...¿A qué?»; MTEPI.aqueE, cuando se cierra su caja.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
Quién es quién en `who`: `megafonia` (la cinta de Rejilla: sin retrato), `blas` (el becario, jefe de la oposición, con su nombre en la
pegatina y su flor plastificada), `copia` (Ramiro Copia, plastificada y compulsada: Dirección), `b48` (Alba, con su lazo y sin corbata),
`rosa`, `carmen` (la de las flores) y `ramiro`.
LO QUE DICE CADA UNO:
 · LA COPIA devuelve: todo lo que dice lo dijo Ramiro de verdad en un episodio anterior («Yo me mojo.», «Para eso sí.», «Todos los días.»),
   o es el eco de la pregunta que le acaban de hacer («¿Cuánto falta?»), o es suyo desde el Carnaval («Gracias, Rosa.», «Hacemos torrijas.»).
   SALVO UNA: «...¿A qué?», su primera pregunta propia.
 · BLAS numera sus preguntas (la última fue la 430, el domingo): aquí van de la 431 a la 442. No trata a la Copia ni de tú ni de usted: le
   pregunta. SALVO UNA VEZ: «No es una pregunta.»: su primera afirmación.
 · LA MEGAFONÍA no decide: da el parte, lee las circulares (va por la n.º 4) y dice «No consta». Se atasca cuando no tiene respuesta.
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
SCENES = [
 # PRÓLOGO · Ciudad Rejilla, la planta 100, lunes a las seis: todavía de noche. En la mesa, la orden sin firmar y el vaso con el clavel, que ayer
 #   quedó enderezado y hoy ha vuelto a caerse. Blas ha esperado despierto, con un vaso de café. La Copia, de pie junto a la mesa.
 #   cien: el plano · petalo: se le cae el segundo pétalo · endereza: la Copia lo endereza con la esquina (tac)… y se vuelve a vencer · flor: Blas
 #   se toca la flor plastificada de la diadema · tic: el vapor de su café le levanta la esquina a la funda de la flor (¡tic!); la aprieta con el
 #   dedo; la Copia da un tac atrás, lejos del café · letrero: lo que ve la Copia: CLAVEL: CAMBIA · PREVISIÓN: MARTES · QUERER: ¿CONSERVAR? ·
 #   avion: Blas escribe en un avión de papel y baja · bus: abajo, el siete de las seis y media, con el avión en la ventanilla
 ('MTPRO', 1.0, [R('6:00', 'CIUDAD REJILLA · LUNES 15 DE FEBRERO', '#c8d0d8'), P(3.0, 'cien'),
   L('megafonia', 'Buenos días. Dirección les desea una jornada idéntica.', 'megafonia', {}, k='buenos'),
   L('megafonia', 'Parte de incidencias: una.', 'megafonia', {}, k='una', hold=.5), P(2.6, 'petalo'),
   L('megafonia', 'Un pétalo.', 'megafonia', {}, k='unpetalo', hold=.5),
   L('megafonia', '...Dos. Ayer no se dio parte. Era domingo.', 'megafonia', {}, k='dos', hold=.5),
   L('blas', 'Ayer estaba derecho.', 'bajito', NB, k='derecho', hold=.4), P(3.4, 'endereza'),
   L('blas', '...Ya.', 'bajito', NBS, k='ya', hold=.4),
   L('megafonia', 'Circular número cuatro. Conservación del clavel.', 'megafonia', {}, k='circular'),
   L('megafonia', 'Pendiente de firma.', 'megafonia', {}, k='pendiente', hold=.5),
   L('blas', 'Pregunta cuatrocientas treinta y una. ¿Conservación es plastificarlo?', 'normal', NB, k='p431'),
   L('megafonia', 'Lo plastificado no cambia. Ni se moja, ni se borra, ni crece.', 'megafonia', {}, k='nocambia'),
   L('megafonia', 'Ni se marchita.', 'megafonia', {}, k='nimarchita', hold=.6), P(1.4, 'flor'),
   L('blas', 'Como la mía. Era la flor del lunes.', 'bajito', NB, k='lamia'),
   L('blas', 'Ahora es la de siempre.', 'bajito', NBS, k='siempre', hold=.5), P(2.6, 'tic'),
   L('megafonia', 'Aviso. El calor levanta las esquinas. Aleje el café de lo conservado.', 'megafonia', {}, k='aviso'),
   L('blas', 'Pregunta cuatrocientas treinta y dos. ¿Y si no se firma?', 'normal', NB, k='p432'),
   L('megafonia', 'Sin firma, espera.', 'megafonia', {}, k='espera', hold=.4),
   L('blas', 'Cuatrocientas treinta y tres. ¿Y el clavel? ¿Espera?', 'normal', NBW, k='p433'),
   L('megafonia', '...No consta.', 'megafonia', {}, k='noconsta', hold=.7), P(3.2, 'letrero'),
   L('blas', 'Pues lo pregunto fuera.', 'normal', NB, k='fuera'), P(2.2, 'avion'),
   L('megafonia', 'Las preguntas, por escrito. Por triplicado.', 'megafonia', {}, k='triplicado'),
   L('blas', 'Es un avión. Solo tengo uno.', 'bajito', NB, k='avionL', hold=.5), P(3.4, 'bus'), P(.8)]),
 ('MTTTL', 0, [P(10.0)]),
 # ACTO I · ALMAGRE, la Plaza Mayor, lunes a las diez: sol. En su esquina, el puesto de flores de Carmen (cubos de cinc con claveles). Del siete
 #   baja Alba, que hace de correo, con el avión plastificado de Blas. Rosa pasa con la cesta del pan de ayer; Ramiro, con ella.
 #   plaza: el plano · avion: Alba lo enseña · pan: Rosa saca una barra de ayer y da con ella en el borde del puesto: toc, toc · tallo: Carmen
 #   coge un clavel y le corta un dedo de tallo, en bies: ¡clic! · apunta: Alba lo apunta en el dorso del avión
 ('MTALM', .8, [R('10:00', 'ALMAGRE · PLAZA MAYOR', '#ffe08a'), P(2.6, 'plaza'), M('avion'),
   L('b48', 'Es de Blas. Viene con dos preguntas.', 'normal', AL, k='deblas'),
   L('b48', '«¿Qué es una torrija?»', 'normal', AL, k='quees', hold=.5),
   L('rosa', 'Eso no se contesta. Se fríe.', 'normal', H, k='sefrie', hold=.4), P(1.6, 'pan'),
   L('rosa', 'Pan de ayer. Duro como una piedra.', 'normal', {}, k='pandeayer'),
   L('rosa', 'No se tira. Ni se plastifica. Se moja.', 'normal', H, k='semoja', hold=.5),
   L('b48', 'Y la otra. «El clavel está mustio. ¿Se plastifica?»', 'normal', ALS, k='laotra'),
   L('carmen', '¡¿Plastificar un clavel?!', 'grito', W_, k='plastificar', hold=.4),
   L('carmen', '¿Le han cambiado el agua?', 'normal', {}, k='elagua'),
   L('b48', 'En Rejilla no se cambia nada.', 'bajito', ALS, k='nada', hold=.5),
   L('carmen', 'Pues eso es lo primero, hija.', 'normal', {}, k='loprimero'), P(1.8, 'tallo'),
   L('carmen', 'Un dedo de tallo. En bies. Y agua nueva.', 'normal', H, k='undedo'),
   L('ramiro', 'Todos los días.', 'normal', {}, k='todos', hold=.5),
   L('carmen', 'Todos los días. Apúntalo, hija.', 'normal', H, k='apuntalo'), P(1.4, 'apunta'),
   L('b48', '¿Y cuánto dura?', 'bajito', AL, k='cuanto'),
   L('carmen', 'Cortado, una semana. Dos, si lo quieren.', 'normal', {}, k='semana', hold=.5),
   L('b48', '...¿Y luego?', 'bajito', ALS, k='yluego', hold=.4),
   L('rosa', 'Luego hacemos torrijas.', 'normal', H, k='luego', hold=.6),
   L('ramiro', 'Yo lo llevo.', 'normal', {}, k='yolollevo'),
   L('rosa', 'El siete sale a las diez de la noche, Ramiro.', 'normal', H, k='alasdiez'),
   L('ramiro', '...Espero.', 'normal', {}, k='esperoR', hold=.7), P(1.4)]),
 # ACTO II · LA FUENTE. Ciudad Rejilla, martes, la una y media de la noche: llueve. La parada. Blas espera bajo la marquesina. Llega el siete, se
 #   abre la puerta: en el escalón, una fuente tapada con un paño de cuadros y dos papeles. No baja nadie.
 #   parada: el plano · llega: el siete frena · puerta: se abre · nota: inserto de la nota de Rosa («PARA BLAS · Pan de ayer, leche, huevo,
 #   azúcar y canela. No preguntes. Come.») · destapa: levanta el paño: seis torrijas, lo único en color · muerde: muerde una: los ojos como
 #   platos, luego colorado · sube: con la fuente, al ascensor
 ('MTFUE', .8, [R('1:30', 'CIUDAD REJILLA · MARTES', '#c8d0d8'), P(3.0, 'parada'), P(3.0, 'llega'), P(2.2, 'puerta'),
   L('blas', 'Pregunta cuatrocientas treinta y cuatro. ¿Es para mí?', 'bajito', NB, k='p434', hold=.5), P(3.6, 'nota'),
   L('blas', '«No preguntes. Come.»', 'bajito', NBW, k='come', hold=.5), P(2.4, 'destapa'), P(3.6, 'muerde'),
   L('blas', '...', 'bajito', {**NB, 'blush': True}, k='puntos', hold=.8),
   L('blas', 'Ayer era una piedra.', 'bajito', NBH, k='piedra', hold=.6), P(2.6, 'sube'), P(.6)]),
 # ACTO III · UN DEDO DE TALLO. La planta 100, las dos. Blas llega con la fuente (y la boca llena). El vaso: casi sin agua.
 #   cien: el plano · registra: la megafonía tarda · ofrece: Blas le pone una torrija delante a la Copia, en su plato; ella empieza a
 #   empujarla de vuelta (tac)… y se para · carmen: inserto de la nota de Carmen (un tallo cortado en diagonal, dibujado: «Un dedo de tallo. En
 #   bies. Agua nueva. Todos los días. —Carmen») · bies: lo que ve la Copia: EN BIES: 45° · corta: Blas sujeta el clavel y ella baja la
 #   esquina de canto: ¡tac!; cae un dedo de tallo · vaso: el vaso, de cerca: AGUA: 9 % · lluvia: el ventanal: llueve · idea: Blas mira hacia abajo
 ('MTTOR', .6, [R('2:00', 'PLANTA 100', '#c8d0d8'), P(2.4, 'cien'),
   L('megafonia', 'Incidencia. Alimento sin conservar en la planta cien.', 'megafonia', {}, k='alimento'),
   L('blas', 'Torrija.', 'normal', NBH, k='torrija', hold=.4),
   L('megafonia', 'Torrija: no consta.', 'megafonia', {}, k='tnoconsta', hold=.4),
   L('blas', 'Consta. Me he comido dos.', 'normal', NBH, k='doscomidas', hold=.4), P(1.8, 'registra'),
   L('megafonia', '...Torrija: consta. Dos.', 'megafonia', {}, k='tconsta', hold=.6),
   L('blas', 'Es pan de ayer.', 'normal', NB, k='esayer'),
   L('megafonia', 'Ayer: no consta. Hoy es idéntico.', 'megafonia', {}, k='ayernoconsta', hold=.6), P(3.0, 'ofrece'),
   L('copia', 'Gracias, Rosa.', 'copia', CP, k='gracias', hold=.7),
   L('megafonia', 'Rosa: no consta en plantilla.', 'megafonia', {}, k='rosanoconsta'),
   L('blas', 'Cuatrocientas treinta y cinco. ¿Quién es Rosa?', 'normal', NBW, k='p435'),
   L('copia', '¿Quién es Rosa?', 'copia', CP, k='eco1', hold=.6),
   L('blas', 'Ya. Las devuelve.', 'bajito', NB, k='devuelve', hold=.5), P(3.4, 'carmen'),
   L('blas', '«Un dedo de tallo. En bies. Agua nueva. Todos los días.»', 'normal', NB, k='leenota'),
   L('blas', 'Cuatrocientas treinta y seis. ¿Qué es «en bies»?', 'normal', NBW, k='p436'),
   L('megafonia', 'No consta.', 'megafonia', {}, k='biesnoconsta', hold=.5), P(2.4, 'bies'), P(2.8, 'corta'),
   L('megafonia', 'Incidencia. Un dedo de tallo.', 'megafonia', {}, k='incidedo', hold=.5), P(2.2, 'vaso'),
   L('blas', 'Agua nueva. Y no queda ni la vieja.', 'bajito', NBS, k='aguanueva'),
   L('megafonia', 'El dispensador abre de ocho a seis.', 'megafonia', {}, k='dispensador'),
   L('blas', 'Cuatrocientas treinta y siete. ¿Dónde hay agua a las dos de la mañana?', 'normal', NB, k='p437'), P(2.2, 'lluvia'),
   L('megafonia', '...Fuera. Llueve. Como siempre.', 'megafonia', {}, k='llueve', hold=.5),
   L('blas', 'Las ventanas no se abren.', 'bajito', NBS, k='noseabren'),
   L('megafonia', 'Están conservadas. Así no entra frío.', 'megafonia', {}, k='conservadas'),
   L('blas', 'Ni sale nada.', 'bajito', NB, k='nisale', hold=.5), P(1.8, 'idea'),
   L('blas', '...Menos una. La de la planta treinta. Tiene un agujero. De boli.', 'normal', NBW, k='menosuna', hold=.6), P(1.2)]),
 # ACTO IV · GOTA A GOTA. La planta 30, las dos y media: la oficina a oscuras, las mesas vacías, la cafetera encendida. Al fondo, la ventana
 #   plastificada, con la lluvia corriendo por fuera y, abajo, el agujerito. Blas, subido a dos cajas, sujeta el vaso (con el clavel) debajo.
 #   treinta: el plano · gota1, gota2, gota3: cae una gota (¡plic!), y otra, y otra: cada una tarda · ritmo: lo que ve la Copia: AGUA: 10 % ·
 #   A ESTE RITMO: JUEVES · gira: la Copia se vuelve hacia el ascensor (tac, tac) · para: Blas baja de las cajas; ella se para ·
 #   atasco: la megafonía se atasca · duda: su letrero: QUERER: ¿CONSERVAR? parpadea… y debajo se escribe ¿REGAR? · cafe: Blas mira la cafetera
 #   (el piloto rojo), su vaso de café, la ventana · sube: llena el vaso de café y se sube a las cajas con él en alto, bajo la esquina de la
 #   ventana · tic: ¡TIC!: la esquina del plástico de la ventana se levanta · chorro: entra la lluvia: un hilo de agua por el canto, que cae
 #   al suelo, lejos del vaso · tacs: la Copia, tac, tac, tac, se mete debajo del chorro y se inclina: el agua le resbala por el plástico y
 #   cae, de su esquina, dentro del vaso · llena: AGUA: 30… 60… 100 % · duerme: Blas se duerme de pie en las cajas; ella no se mueve
 ('MTGOT', .8, [R('2:30', 'PLANTA 30', '#c8d0d8'), P(3.0, 'treinta'), P(2.4, 'gota1'), P(2.8, 'gota2'),
   L('blas', 'Cuatrocientas treinta y ocho. ¿Cuánto falta?', 'bajito', NB, k='p438'),
   L('copia', '¿Cuánto falta?', 'copia', CP, k='eco2', hold=.5), P(3.0, 'ritmo'), M('gota3'),
   L('megafonia', 'Circular número cuatro. Sigue pendiente de firma.', 'megafonia', {}, k='sigue'),
   L('megafonia', 'La plastificadora está encendida. Planta baja.', 'megafonia', {}, k='encendida', hold=.5), P(2.8, 'gira'),
   L('blas', 'Pregunta cuatrocientas treinta y...', 'normal', NBW, k='p439', hold=.3), P(1.6, 'para'),
   L('blas', 'No. No es una pregunta.', 'normal', NB, k='noes', hold=.6),
   L('blas', 'Mi flor ya no se marchita. Ni huele.', 'bajito', NBS, k='nihuele', hold=.5),
   L('blas', 'Esta huele.', 'bajito', NB, k='estahuele', hold=.6),
   L('blas', 'Pedí una planta. De las de verdad. Me dieron la foto.', 'bajito', NBS, k='lafoto', hold=.5),
   L('blas', 'Esta no.', 'normal', NB, k='estano', hold=.9),
   L('megafonia', 'Afirmación de la oposición. ...Primera registrada.', 'megafonia', {}, k='afirmacion', hold=.5),
   L('megafonia', 'Las afirmaciones, por escrito. Por tri... por... por...', 'megafonia', {}, k='atasco', hold=.3), P(3.6, 'duda'), P(2.6, 'cafe'),
   L('blas', 'El calor levanta las esquinas.', 'bajito', NBW, k='elcalor', hold=.5),
   L('blas', 'Cuatrocientas treinta y nueve. ¿La ventana tiene esquina?', 'normal', NB, k='p439b'),
   L('megafonia', 'Todo lo plastificado tiene una esquina.', 'megafonia', {}, k='todotiene', hold=.5),
   L('megafonia', '...No debí decirlo.', 'megafonia', {}, k='nodebi', hold=.5), P(3.4, 'sube'), P(2.8, 'tic'), P(3.0, 'chorro'),
   L('blas', '¡El vaso! ¡No llego!', 'grito', NBW, k='elvaso', hold=.4),
   L('megafonia', 'Aviso a Dirección. Una copia no se moja.', 'megafonia', {}, k='nosemoja', hold=.5), P(3.4, 'tacs'),
   L('copia', 'Yo me mojo.', 'copia', CP, k='yomemojo', hold=.9),
   L('megafonia', '...Eso lo dijo el original.', 'megafonia', {}, k='original', hold=.4),
   L('copia', 'Para eso sí.', 'copia', CP, k='paraesosi', hold=.9), P(6.0, 'llena'), P(4.2, 'duerme'), P(1.0)]),
 # EPÍLOGO · La planta 100, martes a las seis. El vaso, lleno; el clavel, de pie y en color; al lado, la fuente con una torrija. Blas duerme
 #   sentado en el suelo, contra la pata de la mesa. La Copia, de pie, con gotas en el plástico.
 #   cien: el plano · parte: la megafonía cuenta · petalo: se le cae otro pétalo: Blas se despierta · huele: Blas acerca la nariz: snif ·
 #   cursor: su letrero: OLOR: NO CONSTA y un cursor que espera · lunes: Blas se toca su flor · firma: inserto de la circular n.º 4: el boli
 #   tacha CONSERVACIÓN, escribe encima RIEGO y firma: «Ramiro Lagos (copia)»; el sello · lee: la megafonía la lee · querer: su letrero:
 #   QUERER: … ¿CONSERVAR? tachado, y REGAR, sin interrogación · petalos: Blas mete los tres pétalos caídos en una funda de tarjeta («Para
 #   acordarse») · ultima: se come la última torrija
 ('MTEPI', .8, [R('6:00', 'CIUDAD REJILLA · MARTES 16 DE FEBRERO', '#c8d0d8'), P(3.0, 'cien'),
   L('megafonia', 'Buenos días. Dirección les desea una jornada idén...', 'megafonia', {}, k='buenos', hold=.3), P(1.6, 'parte'),
   L('megafonia', 'Parte de incidencias: cinco.', 'megafonia', {}, k='cinco'),
   L('megafonia', 'Torrijas. Un dedo de tallo. Una afirmación. Una ventana.', 'megafonia', {}, k='lista', hold=.5), P(2.8, 'petalo'),
   L('megafonia', '...Y un pétalo.', 'megafonia', {}, k='yunpetalo', hold=.6),
   L('blas', 'Se le ha caído otro.', 'bajito', NBS, k='otro'),
   L('blas', 'Pregunta cuatrocientas cuarenta. ¿No ha servido?', 'bajito', NBS, k='p440', hold=.5),
   L('copia', 'Todos los días.', 'copia', CP, k='todos', hold=.9), P(3.0, 'huele'),
   L('blas', '...Huele.', 'bajito', NBH, k='hueleL', hold=.8), P(3.4, 'cursor'),
   L('copia', '...¿A qué?', 'copia', CP, k='aque', hold=1.1),
   L('megafonia', 'Pregunta de Dirección. ...Primera registrada.', 'megafonia', {}, k='primera', hold=.6),
   L('blas', 'No lo sé.', 'bajito', NBW, k='nolose', hold=.5), P(1.8, 'lunes'),
   L('blas', '...A lunes.', 'bajito', NBH, k='alunes', hold=.8),
   L('megafonia', 'Hoy es martes.', 'megafonia', {}, k='martes', hold=.4),
   L('blas', 'Pues a ayer.', 'bajito', NBH, k='aayer', hold=.5),
   L('megafonia', '...Ayer: consta.', 'megafonia', {}, k='ayerconsta', hold=.7),
   L('megafonia', 'Circular número cuatro. Conservación del clavel. ¿Se firma?', 'megafonia', {}, k='sefirma', hold=.4), P(5.4, 'firma'), M('lee'),
   L('megafonia', 'Circular número cuatro. ...Riego del clavel. Todos los días. A las seis.', 'megafonia', {}, k='riego'),
   L('megafonia', 'Firmado: Dirección.', 'megafonia', {}, k='firmado', hold=.6), P(2.6, 'querer'),
   L('megafonia', 'Previsión: se acabará. Una semana. Dos, si se le quiere.', 'megafonia', {}, k='prevision', hold=.5),
   L('blas', 'Cuatrocientas cuarenta y una. ¿Y luego?', 'bajito', NB, k='p441', hold=.5),
   L('copia', 'Hacemos torrijas.', 'copia', CP, k='torrijas', hold=1.0), P(3.0, 'petalos'),
   L('blas', 'Los pétalos sí. Para acordarse.', 'bajito', NBH, k='acordarse', hold=.6), P(2.6, 'ultima'), P(1.0)]),
 # FINAL · ALMAGRE, la Plaza Mayor, martes a las diez. Alba baja del siete con la fuente vacía y otro avión. El puesto de Carmen.
 #   plaza: el plano · fuente: la fuente, vacía y fregada; dentro, una funda de tarjeta con tres pétalos: «PÉTALOS 1, 2 Y 3» · maceta: Carmen
 #   saca una maceta con un esqueje de clavel · banco: Ramiro se sienta en el banco de la parada con la maceta al lado y la regadera: son las
 #   diez de la mañana y el siete sale a las diez de la noche
 ('MTFIN', .8, [R('10:00', 'ALMAGRE · MARTES', '#ffe08a'), P(2.6, 'plaza'),
   L('b48', 'Vuelve vacía.', 'normal', ALH, k='vacia'),
   L('rosa', 'Eso es que estaban buenas.', 'normal', H, k='buenas'),
   L('b48', 'Y hay nota. «Gracias, Rosa.» Lo firma Dirección.', 'normal', ALW, k='nota'),
   L('rosa', '...Esta vez ha acertado.', 'normal', H, k='acertado', hold=.6), P(2.4, 'fuente'),
   L('carmen', 'Me los han plastificado.', 'normal', W_, k='plastificado'),
   L('rosa', 'Es su manera, Carmen.', 'normal', H, k='sumanera', hold=.5),
   L('b48', 'Y Blas pregunta. «Cuatrocientas cuarenta y dos. ¿Mañana hay ayer?»', 'normal', AL, k='p442'),
   L('rosa', 'Dile que sí. Todos los días.', 'normal', H, k='dilequesi', hold=.5), P(2.2, 'maceta'),
   L('carmen', 'Y esto. Con tierra. Que los cortados se acaban.', 'normal', H, k='contierra'),
   L('b48', '...Una planta. De las de verdad.', 'bajito', ALH, k='deverdad', hold=.6),
   L('ramiro', 'Yo la llevo.', 'normal', {}, k='yolallevo'),
   L('rosa', 'Sale a las diez de la noche, Ramiro.', 'normal', H, k='delanoche'), P(3.0, 'banco'),
   L('ramiro', '...Cuac.', 'normal', {}, k='cuac', hold=1.0), P(1.6)]),
 # CARTEL · una circular de Rejilla, plastificada: «RAMIRO LAGOS VOLVERÁ». El sello. Y debajo, a boli: «(a las diez de la noche)».
 ('MTCAR', 0, [P(12.0)]),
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
          '   SIN TIEMPO PARA MARCHITARSE · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena MT* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

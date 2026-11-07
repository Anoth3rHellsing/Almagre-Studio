"""Vive y deja arder · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (OC*.A, OC*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: OCDIE.vela es el segundo en que Teo dice «Una llama no se gasta por encender otra»; OCDIE.velaE, cuando se cierra su caja.
Las pausas con nombre son golpes de acción (OCFU1.paf, OCFU2.tsss…): el comentario de cada escena dice qué pasa en ellas.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'central': 19, 'miedo': 20, 'fuego': 17}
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
MI = {'miedo': True}
SCENES = [
 # PRÓLOGO · el cuartel de A.G.U.A. de guardia, la misma noche del final de «Las goteras son eternas»: el hielo se pone naranja.
 #   gota: otra gota negra en el cubo (tsss) · naranja: los ojos de buey del techo se ponen naranjas · pasos: algo camina por el hielo
 #   cara: dos ojos blancos de fuego en el hielo · grieta: el hielo cruje · cae: el agua cae de golpe sobre la llama (¡TSSSSS!) · oscuro
 #   sube: Ramiro sube por la escotilla · agujero: el agujero humeante con la gota quemada · rastro: las pisadas de fuego hacia el pueblo
 ('OCPRO', 1.0, [R('23:40', 'EL CUARTEL DE A.G.U.A. · VIERNES 11', '#b8f0e0'), P(2.6, 'gota'),
   L('tempano', 'Cuatro grados de más.', 'normal', {}, k='cuatro'), P(1.4, 'sube'), L('tempano', 'Cinco.', 'normal', W_, k='cinco', hold=.5), P(1.6, 'naranja'),
   L('lina', 'Jefe... el techo.', 'bajito', W_, k='techo'), P(2.4, 'pasos'), P(2.0, 'cara'),
   L('octavo', 'Hola, pato.', 'fuego', {}, k='hola', hold=.7), L('octavo', 'Me hicieron para ti.', 'fuego', {}, k='parati', hold=.8), P(1.8, 'grieta'),
   L('rosa', '¡Lagos, el agua!', 'grito', W_, k='agua'), P(1.6, 'cae'), P(2.4, 'oscuro'), P(2.2, 'subeR'), P(2.6, 'agujero'), P(2.4, 'rastro'),
   L('ramiro', '...Cuac.', 'tecnico', {}, k='cuac', hold=.9), P(1.2)]),
 # TÍTULOS · la cerilla raspa en la oscuridad y la llama escribe el título; se vuelve a mirar a cámara
 ('OCTTL', 0, [P(12.0)]),
 # ACTO I · el sobre N.º 8, por fin abierto
 #   abre: Rosa rasga el sobre · caja: dentro, la caja de cerillas de A.G.U.A. con un hueco (inserto) · orden: la orden (inserto)
 ('OCSOB', .8, [R('9:00', 'EL CUARTEL DE A.G.U.A. · SÁBADO 12', '#b8f0e0'), P(2.6, 'mesa'),
   L('rosa', 'Un año en un cajón. Ya está bien.', 'bajito', T_, k='anio'), P(2.0, 'abre'), P(2.6, 'caja'),
   L('lina', 'Una caja de cerillas. De A.G.U.A.', 'bajito', W_, k='cerillas'), L('beige', 'Le falta una.', 'normal', {}, k='falta', hold=.5), P(2.4, 'orden'),
   L('rosa', 'Villano número ocho. Para el día en que el pato no falle.', 'bajito', {}, k='villano'), L('rosa', 'Que arda el cuartel con el pato dentro.', 'bajito', S_, k='arda', hold=.8),
   L('rosa', 'Me lo mandaron a mí. Para que lo encendiera yo.', 'bajito', S_, k='ami', hold=.7), L('ramiro', 'No lo encendió.', 'tecnico', {}, k='no', hold=.5),
   L('rosa', 'No. Pero tampoco lo apagué.', 'bajito', T_, k='apague', hold=.9), P(1.8, 'ala'),
   L('lina', 'Una cerilla. ¿Y dónde se esconde una cerilla?', 'normal', {}, k='donde'), L('beige', 'En cualquier fuego.', 'normal', {}, k='cualquier', hold=.6),
   L('tempano', 'Y en diciembre, en Almagre, hay fuego en cada casa.', 'normal', S_, k='diciembre', hold=.6), P(1.4)]),
 # el bando en la plaza nevada; la tradición de la Noche de las Velas
 #   chimeneas: las chimeneas se apagan una a una
 ('OCBAN', .8, [R('12:00', 'PLAZA MAYOR · LA PRIMERA NIEVE', '#ffe08a'), P(3.0, 'plaza'),
   L('prospero', 'Vecinos de Almagre. Hasta que A.L.M.A. lo atrape...', 'normal', {}, k='vecinos'), L('prospero', '...se apagan todos los fuegos del pueblo.', 'normal', S_, k='apagan', hold=.6),
   P(2.8, 'chimeneas'), L('severino', 'Doy fe.', 'lento', {'card': True}, k='fe', hold=.5),
   L('pipa', '¿Y las velas de Nochebuena?', 'normal', W_, k='velas'), L('prospero', 'Este año no habrá velas, Pipa.', 'normal', S_, k='nohabra', hold=.6),
   L('pipa', '¿Y cómo nos las vamos a pasar?', 'bajito', S_, k='pasar'), P(1.4, 'cuenta'),
   L('prospero', 'En Nochebuena, en Almagre, se enciende una vela.', 'lento', {}, k='enciende'), L('prospero', 'Y con esa, la del vecino. Y la del vecino del vecino.', 'lento', H, k='vecino'),
   L('prospero', 'Una llama no se gasta por encender otra.', 'lento', H, k='llama'), L('prospero', 'Por eso se pasa.', 'lento', {}, k='pasa', hold=.8),
   L('pipa', '...El año que viene.', 'bajito', S_, k='viene', hold=.8), P(1.4)]),
 # la bóveda de Don Caudal: Ramiro interroga a la Junta, que duerme en catres desde «Las goteras son eternas»
 #   abre: la puerta de Caudal se abre (Caudal es la caja fuerte: la bóveda es él) · catres: las tres sombras en sus catres
 ('OCBOV', .8, [R('DOMINGO 13', 'LA BÓVEDA DE DON CAUDAL', '#d8d0b0'), P(2.4, 'abre'), P(1.8, 'catres'),
   L('ramiro', 'La cerilla. ¿Quién la encendió?', 'tecnico', {}, k='quien'), L('junta', 'Nosotros. Desde la planta sesenta.', 'lento', {}, k='nosotros'),
   L('junta', 'Una cerilla se enciende una vez, agente.', 'lento', {}, k='unavez'), L('junta', 'Lo que haga después ya no es cosa nuestra.', 'lento', {}, k='despues', hold=.6),
   L('lina', '¿Y qué va a hacer?', 'normal', {}, k='quehara'), L('junta', 'Lo que hace el fuego. Comer.', 'lento', {}, k='comer'),
   L('junta', 'Un pueblo quemado vuelve a comprar.', 'lento', {}, k='comprar', hold=.6), L('junta', 'Y sin nosotros, nadie sabe apagarlo.', 'lento', {}, k='nadie', hold=.8),
   L('ramiro', 'Ya veremos.', 'tecnico', {}, k='veremos', hold=.5), L('caudal', 'Custodia.', 'normal', {}, k='custodia', hold=.4), P(1.6, 'cierra'), P(1.0)]),
 # el frío: el montaje de la semana sin fuego
 #   cocina: Brasa y Bruma apagado · fermin: Fermín tiembla · tito: Tito teje bufandas · lina: la bufanda y el termo · radio · chimenea: la gota en una chimenea apagada
 ('OCFRI', .6, [R('14 · 21 DIC', 'ALMAGRE, SIN FUEGO', '#b8c8ff'), P(2.4, 'cocina'),
   L('teo', 'Una cocina sin fuego es un museo.', 'normal', S_, k='museo'), L('valeria', 'Un museo muy frío, Cazorla.', 'normal', {}, k='frio', hold=.5), P(1.6, 'fermin'),
   L('fermin', 'Por una vez, es de frío.', 'bajito', {'worry': True}, k='tiembla', hold=.5), P(1.8, 'tito'),
   L('tito', '¡Bufandas para todo el pueblo!', 'prisa', H, k='bufandas'), P(1.8, 'lina'),
   L('lina', 'Toma. La mía es más gorda.', 'bajito', B_, k='toma'), L('fermin', 'Tercer café.', 'bajito', B_, k='tercer', hold=.6), P(1.4, 'tarifa'),
   L('tarifa', 'Mantas, dos almadólares. Hoy, uno.', 'normal', H, k='mantas'), L('botones', 'Planta baja: frío. Planta uno: más frío.', 'normal', S_, k='plantas', hold=.4), P(1.8, 'patitos'),
   L('patitoKF', '¿Pío?', 'bajito', W_, k='pio'), L('ramiro', 'Dentro de la gabardina. Los tres.', 'tecnico', {}, k='gabardina', hold=.5), P(1.6, 'radio'),
   L('lola', 'Tres días para Nochebuena, Almagre. Abrigaos.', 'normal', S_, k='tres', hold=.5), P(2.4, 'chimenea'), P(1.2)]),
 # la cocina fría de Brasa y Bruma: el triángulo del fuego
 #   sarten: Teo saca la sartén del primer día · tapa: Rosa le pone la tapa (el recuerdo: la llamarada, en un inserto) · triangulo: el triángulo dibujado con harina
 ('OCTEO', .8, [R('LUNES 21', 'BRASA Y BRUMA · LA COCINA', '#ffd8a0'), P(2.6, 'entran'),
   L('lina', '¿Quién sabe de fuego en Almagre?', 'normal', {}, k='quien'), L('valeria', 'Un cocinero.', 'normal', H, k='cocinero', hold=.4), P(1.6, 'sarten'),
   L('teo', 'La sartén del primer día.', 'normal', {}, k='primer'), L('teo', 'Se me prendió delante de la Guía Brújula.', 'normal', S_, k='brujula'),
   L('teo', 'Y Rosa le puso una tapa.', 'normal', H, k='tapa'), P(2.6, 'recuerdo'),
   L('rosa', 'Sin aire, no hay fuego.', 'bajito', {}, k='aire', hold=.5), P(1.2, 'triangulo'),
   L('teo', 'El fuego necesita tres cosas.', 'tecnico', {}, k='tres'), L('teo', 'Calor. Algo que quemar. Y aire.', 'tecnico', {}, k='calor'),
   L('teo', 'Quítale una, y se apaga.', 'tecnico', {}, k='quita', hold=.7), L('ramiro', 'Cuac.', 'tecnico', {}, k='cuac', hold=.4),
   L('rosa', 'Y no le tenga miedo, Cazorla. Respételo.', 'bajito', {}, k='miedo'), L('teo', 'El fuego bueno es el que se deja cuidar.', 'normal', H, k='bueno', hold=.9), P(1.2)]),
 # la Ribera de noche: el horno de Tito; la cerilla habla; el hombre de leña; la cola chamuscada; el río helado
 #   mapa: el mapa de Lina con las gotas · horno: el horno de barro tibio · sale: la cerilla sale del horno · pisa: Ramiro lo pisa y salta a la leña
 #   lena: la leña se levanta como un hombre de fuego · patada: la patada seca · fuss: se le prende la cola · rio: al río (¡CHOF!) · moja: sale empapado
 #   patada2: la patada mojada no quema · deshace: sin leña, se deshace · huye: la cerilla se va por el puente · tito: Tito en pijama en su puerta
 ('OCRIB', .8, [R('23:00', 'LA RIBERA · MARTES 22', '#b8c8ff'), P(2.6, 'mapa'),
   L('lina', 'Todas las gotas quemadas están junto a algo que estuvo caliente.', 'bajito', {}, k='todas'), L('lina', 'La última, aquí. El horno de Tito.', 'bajito', W_, k='ultima', hold=.5), P(2.0, 'horno'),
   L('ramiro', 'Está tibio.', 'tecnico', {}, k='tibio', hold=.5), P(2.2, 'sale'), L('ramiro', 'Agente, atrás. Usted arde.', 'tecnico', {}, k='atras', hold=.5),
   L('octavo', '¿Sabes cuánto vive una cerilla, pato?', 'fuego', {}, k='sabes'), L('octavo', 'Diez segundos.', 'fuego', {}, k='diez', hold=.7),
   L('octavo', 'A mí me hicieron para una vez. Para ti.', 'fuego', {}, k='unavez'), L('octavo', 'Me guardaron un año en una celda. Sin encenderme.', 'fuego', S_, k='celda'),
   L('octavo', 'Si no paro de quemar, no me apago.', 'fuego', A_, k='noapago', hold=.6), P(1.4, 'pisa'), P(2.4, 'lena'), P(1.6, 'patada'), P(1.2, 'fuss'),
   L('ramiro', '¡CUAC!', 'grito', {}, k='cuacG', hold=.3), L('lina', '¡Jefe, mójese!', 'grito', W_, k='mojese', hold=.3), P(1.4, 'rio'), P(1.8, 'moja'), P(1.8, 'patada2'), P(1.6, 'deshace'), P(1.6, 'huye'),
   L('octavo', 'En Nochebuena, el pueblo. Todo lo que arde.', 'fuego', A_, k='nochebuena', hold=.6), P(2.0, 'tito'),
   L('tito', '¿...Mi horno?', 'bajito', W_, k='mihorno'), L('ramiro', 'Un pato mojado no se quema.', 'tecnico', {}, k='mojado', hold=.9), P(1.2)]),
 # el plan en el cuartel: el triángulo en el corcho
 ('OCPLA', .8, [R('MIÉRCOLES 23', 'EL CUARTEL DE A.G.U.A.', '#b8f0e0'), P(2.4, 'corcho'),
   L('lina', 'Calor. Lo que quema. Aire.', 'normal', {}, k='calor'), L('lina', 'Vendrá a la plaza. Al árbol. Y a la feria.', 'normal', {}, k='plaza'),
   L('beige', 'Lo que quema, me lo llevo yo. Por orden alfabético.', 'normal', {}, k='beige'), L('caudal', 'Custodia.', 'normal', {}, k='custodia', hold=.5),
   L('tempano', 'El estanque está helado.', 'normal', {}, k='helado'), L('tempano', 'Del lado del puente, fino como una galleta.', 'normal', H, k='galleta'),
   L('secamanos', '¿Y yo qué hago?', 'normal', W_, k='yo'), L('beige', 'Nada.', 'normal', {}, k='nada'), L('tempano', 'Nada.', 'normal', {}, k='nada2'), L('caudal', 'Nada.', 'normal', {}, k='nada3', hold=.4),
   L('secamanos', '...Vale.', 'normal', S_, k='vale', hold=.6),
   L('rosa', 'Y el pato, mojado. Eso es cosa mía.', 'bajito', H, k='cubo'), L('clavija', 'Le pongo con todo el pueblo.', 'central', {}, k='pongo', hold=.6), P(1.2)]),
 # la víspera: la orilla del estanque helado de noche; Ramiro y Rosa, solos
 #   orilla: los dos en el banco de la orilla, con el aliento blanco · ala: ella le mira la venda
 ('OCVIS', .8, [R('23:30', 'EL ESTANQUE · LA VÍSPERA', '#b8c8ff'), P(3.0, 'orilla'),
   L('rosa', 'Si no hubiera dejado pasar a siete, no habría un octavo.', 'bajito', S_, k='siete'), L('ramiro', 'Agua pasada no mueve molino.', 'tecnico', {}, k='agua', hold=.6),
   L('rosa', 'Ese lema se lo inventó Lina.', 'bajito', {}, k='lina'), L('ramiro', 'Es bueno.', 'tecnico', {}, k='bueno', hold=.6), P(1.8, 'ala'),
   L('rosa', 'Mañana, cuando se lo diga, se moja.', 'bajito', {}, k='manana'), L('rosa', 'Sin pensarlo. Como con la ventana.', 'bajito', H, k='ventana', hold=.5),
   L('ramiro', 'Eso sí lo sé hacer.', 'tecnico', {}, k='sehacer', hold=.6), L('rosa', 'Ya lo sé, Lagos.', 'bajito', H, k='yalose', hold=1.0), P(2.6, 'nieva')]),
 # ACTO II · Nochebuena en la plaza nevada, a oscuras; la cerilla raspa en lo alto del árbol; el Incendio
 #   plaza: el pueblo con mantas y velas apagadas · rosa: Rosa junto a la fuente helada con su cubo · rass: la cerilla raspa en la estrella
 #   prende: el árbol prende de arriba abajo · levanta: el Incendio se levanta · cuidado: ¡CUIDADO! JEFE
 ('OCNOC', .8, [R('23:50', 'PLAZA MAYOR · NOCHEBUENA', '#b8c8ff'), P(3.2, 'plaza'),
   L('lola', 'Diez minutos para Navidad, Almagre.', 'bajito', {}, k='diez'), L('lola', 'Sin velas. Pero juntos.', 'bajito', H, k='juntos', hold=.5), P(1.8, 'rosa'),
   L('tito', 'He traído bufandas de sobra.', 'bajito', H, k='bufandas'), L('pipa', 'Y yo, mi vela. Apagada.', 'bajito', S_, k='mivela', hold=.4), P(1.4, 'patitos'),
   L('fermin', 'Lina... si pasa algo...', 'bajito', {'worry': True}, k='sipasa'), L('lina', 'No va a pasar nada, Fermín.', 'bajito', H, k='nada', hold=.4),
   L('clavija', 'Cinco minutos. Oigo las líneas: nadie llama.', 'central', {}, k='cinco', hold=.4), P(2.2, 'silencio'), P(1.8, 'rass'),
   L('octavo', 'Feliz Nochebuena, Almagre.', 'fuego', {}, k='feliz', hold=.6), P(2.6, 'prende'), P(3.2, 'levanta'),
   L('severino', 'Doy fe de que... corran.', 'grito', W_, k='corran', hold=.3), P(2.4, 'cuidado')]),
 # FASE 1 · lo que quema: la feria, la cadena de regalos, el cubo, las patadas, el Barón
 #   agarra: el Incendio agarra un puesto y crece · cadena: la cadena de regalos hasta Caudal · derrite: la fuente se derrite
 #   chof1: el cubo · pretil: Ramiro sube por el pretil · paf: el golpe en la mano · pum: el codazo · rama: esquiva una rama encendida · rueda: rueda por la nieve
 #   chof2: el cubo otra vez · zas: patada voladora a la cara · barre: el brazo de ramas barre la plaza · salta: Ramiro salta el barrido · bola: le lanza una bola de fuego
 #   chof3: Rosa se pone delante con el cubo y apaga la bola · combo: tres golpes (¡PAF! ¡PAF! ¡PUM!) · encoge: sin nada que quemar, se encoge
 #   pfff: el Barón sopla · crece: el Incendio pasa la torre · mira: el gigante mira hacia el parque · anda: echa a andar
 ('OCFU1', .4, [P(1.6, 'agarra'),
   L('beige', '¡Todo lo que arde, a la bóveda! ¡Por orden alfabético!', 'grito', {}, k='boveda'), P(2.4, 'cadena'),
   L('beige', 'Abetos, bufandas, cajas, cartas...', 'prisa', {}, k='lista'), L('caudal', '¡Custodia!', 'grito', {}, k='custodia', hold=.3), P(1.8, 'derrite'),
   L('rosa', '¡Lagos!', 'grito', {}, k='lagos', hold=.2), P(1.0, 'chof1'), L('rosa', 'Mójese.', 'bajito', H, k='mojese', hold=.3), P(1.6, 'pretil'), P(1.2, 'paf'), P(1.0, 'pum'), P(1.6, 'rama'), P(1.2, 'rueda'),
   P(1.2, 'chof2'), L('tarifa', '¡Ese cubo es mío! ¡Cobro por cubo!', 'grito', {}, k='cobro', hold=.2), P(1.4, 'zas'), P(1.6, 'barre'), P(1.2, 'salta'), P(1.6, 'bola'), P(1.2, 'chof3'),
   L('rosa', 'Siga, Lagos.', 'grito', {}, k='siga', hold=.2), P(1.2, 'combo'), P(2.0, 'encoge'),
   L('lina', '¡Se encoge! ¡No tiene qué quemar!', 'grito', W_, k='seencoge', hold=.3), P(1.4, 'baron'),
   L('secamanos', '¡Yo ayudo!', 'grito', H, k='ayudo', hold=.2), P(1.6, 'pfff'), P(3.0, 'crece'),
   L('rosa', '¡Barón! ¡El aire no!', 'grito', W_, k='aireno'), L('secamanos', '...Ups.', 'bajito', S_, k='ups', hold=.8), P(2.0, 'mira'),
   L('octavo', 'El estanque. El cuartel.', 'fuego', A_, k='estanque'), L('octavo', 'El pato dentro.', 'fuego', A_, k='dentro', hold=.6), P(1.6, 'anda'),
   L('ramiro', 'Témpano. Al puente.', 'tecnico', {}, k='puente', hold=.4), P(1.0)]),
 # FASE 2 · el calor: el estanque helado; el gigante se hunde en su propio deshielo; la cerilla sale de la nube; el paraguas de Lina
 #   corre: Ramiro corre por el hielo · llega: el Incendio llega al estanque · pisa: el primer paso en el hielo (vapor) · golpe: le lanza un manotazo
 #   esquiva: Ramiro se desliza por el hielo · crac1..3: el hielo se derrite bajo cada paso · hunde: se abre y se hunde
 #   tsss: la columna de vapor · baja: el termómetro baja · silencio · gira: la cerilla sale girando de la nube · cae: cae en el hielo junto a Lina
 #   abre: Lina abre el paraguas · fuss: el paraguas prende · suelta: Lina lo suelta · salta: Ramiro salta entre los dos
 ('OCFU2', .6, [R('23:58', 'EL ESTANQUE HELADO', '#b8c8ff'), P(2.2, 'corre'),
   L('ramiro', '¡Octavo! ¡Aquí está el pato!', 'grito', {}, k='aqui', hold=.3), P(1.8, 'llega'), P(1.6, 'pisa'),
   L('tempano', 'Del lado del puente, Lagos. Más.', 'normal', {}, k='mas', hold=.2), P(1.4, 'golpe'), P(1.4, 'esquiva'), P(1.4, 'crac1'), P(1.2, 'crac2'),
   L('octavo', '¿Huyes, pato?', 'fuego', A_, k='huyes', hold=.2), L('ramiro', 'Le espero.', 'tecnico', {}, k='espero', hold=.2), P(1.2, 'crac3'),
   L('tempano', '¡Fino como una galleta!', 'grito', H, k='galleta', hold=.2), P(1.4, 'hunde'), P(3.6, 'tsss'), P(2.0, 'baja'), P(2.6, 'silencio'), P(1.8, 'gira'), P(1.4, 'cae'),
   L('octavo', 'Tú ardes bien.', 'fuego', A_, k='ardes', hold=.4), P(1.2, 'abre'), P(1.4, 'fuss'), L('lina', '¡Mi paraguas!', 'grito', W_, k='paraguas', hold=.2), P(1.2, 'suelta'), P(1.4, 'salta'),
   L('ramiro', 'Con la agente, no.', 'tecnico', A_, k='conla', hold=.6), P(1.0)]),
 # FASE 3 · el aire: el duelo en el hielo; la fedora ardiendo; Caudal
 #   salta1: la cerilla salta a la cara · bloquea: Ramiro la para con el ala mojada (tsss) · fedora: el bumerán · arde: vuelve ardiendo
 #   apaga: Ramiro lo apaga en el agua · venda: le chamusca la venda · juncos: la persecución entre los juncos helados · arriba: la cerilla salta a un junco alto
 #   patada: la patada que corta el junco · cae: la cerilla cae girando · caudal: Caudal abre la puerta · golpe: el golpe de ala (¡PAF!)
 #   entra: la cerilla entra girando · clonc: la puerta se cierra · nieve: silencio, solo la nieve
 ('OCFU3', .4, [P(1.4, 'salta1'), P(1.2, 'bloquea'),
   L('octavo', 'Mojado, ¿eh? Ya te secarás.', 'fuego', A_, k='secaras', hold=.2), P(1.4, 'fedora'), P(1.4, 'arde'), P(1.4, 'apaga'),
   L('octavo', 'Diez segundos, pato. ¡Me sobran nueve!', 'fuego', A_, k='nueve', hold=.3), P(1.4, 'venda'), P(2.6, 'juncos'), P(1.4, 'arriba'), P(1.2, 'patada'), P(1.2, 'cae'),
   L('ramiro', 'Caudal.', 'tecnico', {}, k='llama', hold=.4), P(1.6, 'caudal'), P(1.4, 'golpe'), P(1.2, 'entra'),
   L('caudal', 'Custodia.', 'normal', {}, k='custodia', hold=.2), P(1.4, 'clonc'), P(4.0, 'nieve'), P(1.0)]),
 # ACTO III · diez segundos: la cerilla casi apagada dentro de Caudal; Rosa; Teo y la vela
 #   rendija: Caudal abre una rendija · azul: la cerilla negra con la llamita azul · rodillas: Rosa se arrodilla · teo: Teo llega corriendo
 #   inclina: la cerilla inclina la cabeza hasta la mecha · prende: la vela prende · humo: la cerilla se apaga · ojos: en la llama se abren dos ojos
 ('OCDIE', .8, [P(2.6, 'rendija'), P(2.4, 'azul'),
   L('octavo', 'No... no me dejéis apagarme.', 'fuego', MI, k='nodejeis', hold=.8), P(1.8, 'rodillas'),
   L('rosa', 'Te mandaron a mí. Para que te encendiera yo.', 'bajito', S_, k='ami'), L('octavo', '¿Y por qué no lo hiciste?', 'fuego', S_, k='porque', hold=.6),
   L('rosa', 'Porque ya había dejado pasar a siete.', 'bajito', T_, k='siete', hold=.9),
   L('octavo', 'Diez segundos. Me han durado un año.', 'fuego', S_, k='anio', hold=.9), P(1.6, 'teo'),
   L('teo', '¡Esperad!', 'grito', W_, k='esperad', hold=.3), P(1.4, 'ofrece'), L('teo', 'Una llama no se gasta por encender otra.', 'lento', {}, k='vela', hold=1.0), P(2.6, 'inclina'), P(2.4, 'prende'), P(3.0, 'humo'), P(2.6, 'ojos'),
   L('pipa', '...Tiene ojos.', 'bajito', W_, k='tieneojos', hold=.8), P(1.0)]),
 # la Noche de las Velas: las doce; las velas de mano en mano; las chimeneas
 #   campanas: las doce campanadas · pasa1..: la vela de Rosa, la de Ramiro, la de Lina, la de Fermín · todos: el pueblo entero · chimeneas: vuelven a encenderse
 ('OCVEL', .4, [P(2.0, 'campanas'), P(2.4, 'pasa1'), P(2.0, 'pasa2'), P(2.0, 'pasa3'), P(2.0, 'pasa4'),
   L('fermin', 'Por una vez, no tiemblo.', 'bajito', H, k='notiemblo', hold=.5), P(1.8, 'patitos'), L('pipa', '¡Se pasa! ¡Se pasa de verdad!', 'prisa', H, k='sepasa', hold=.4),
   L('prospero', 'Una llama no se gasta por encender otra, Pipa.', 'lento', H, k='nosegasta', hold=.6), P(1.4, 'secamanos'), L('secamanos', '¿Puedo soplar?', 'bajito', W_, k='soplar'), L('rosa', 'No.', 'bajito', H, k='no', hold=.4), P(3.6, 'todos'), L('lola', 'Feliz Navidad, Almagre.', 'normal', H, k='feliz', hold=.6), P(3.2, 'chimeneas'), P(2.2)]),
 # EPÍLOGO · Navidad en Brasa y Bruma: la llama piloto; el nombre; la llamarada; la mesa larga; el paraguas nuevo; la venda
 #   horno: Teo acerca la vela al horno · pasa: la llama pasa a la ventanita · llamarada: ¡Fuego! · sala: la mesa larga · regalo: el paraguas
 ('OCNAV', .8, [R('VIERNES 25', 'BRASA Y BRUMA · NAVIDAD', '#ffd8a0'), P(2.6, 'horno'), P(2.2, 'pasa'),
   L('teo', 'Llama piloto. No se apaga nunca.', 'normal', H, k='piloto'), L('teo', 'Y no quema nada: enciende.', 'normal', H, k='enciende', hold=.6),
   L('rosa', '¿Tienes nombre?', 'bajito', {}, k='nombre'), L('octavo', 'Me llamaban Octavo.', 'fuego', S_, k='llamaban', hold=.5), L('rosa', 'Aquí te llamarás Piloto.', 'bajito', H, k='aqui', hold=.7),
   L('teo', '¡Fuego!', 'grito', H, k='fuego', hold=.3), P(2.2, 'llamarada'), L('octavo', '...¿Así?', 'fuego', H, k='asi'), L('teo', 'Así.', 'normal', H, k='asi2', hold=.5), P(2.0, 'sala'),
   L('prospero', '¡Feliz Navidad, Almagre!', 'grito', H, k='navidad', hold=.4), P(2.0, 'regalo'),
   L('fermin', 'Este no arde. Es de tela ignífuga.', 'bajito', B_, k='ignifuga'), L('lina', 'Fermín...', 'bajito', B_, k='fermin', hold=.6), P(1.8, 'venda'),
   L('rosa', 'La próxima vez que se tire a un río helado, me avisa.', 'bajito', {}, k='avisa'), L('ramiro', 'Cuac.', 'tecnico', {}, k='cuac'), L('rosa', 'Eso es un no.', 'bajito', H, k='esno', hold=.9), P(1.6)]),
 # LA BÓVEDA · la Junta en catres dentro de Caudal; el Club; el siseo
 ('OCJUN', .8, [P(2.2, 'catres'), L('junta', 'La cerilla se ha apagado.', 'lento', k='apagado'), L('junta', 'Era la última de la caja.', 'lento', k='ultima', hold=1.0), P(2.0, 'pausa'),
   L('junta', '...Nos queda el Club.', 'lento', k='club', hold=1.0), P(2.0, 'pssh'), P(1.4)]),
 ('OCCAR', 0, [P(16.0)]),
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
          '   VIVE Y DEJA ARDER · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena OC* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

"""Nunca digas cuac jamás · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (NC*.A, NC*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: NCRAD.tequiero es el segundo en que empieza «...Te quiero.»; NCRAD.tequieroE, cuando se cierra su caja.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
Quién es quién en `who`: `copia` (Ramiro Copia, plastificada y compulsada), `lola` (Lola Frecuencia, en su cabina de Radio Medialuna),
`prospero` (el alcalde, con su banda), `clemencia` (Doña Clemencia, su mujer), `b48` (Alba, con su lazo y sin corbata), `blas` (con su
nombre en la pegatina), `megafonia` (la cinta de Rejilla: sin retrato).
TODO LO QUE DICE LA COPIA ES ALGO QUE RAMIRO DIJO DE VERDAD en un episodio anterior (o lo que le acaban de decir), salvo dos palabras:
«...Quiero.» (conjuga «cuando quieras») y «Consta.». Ramiro trata a Rosa de usted hasta «...Te quiero.»; Rosa lo tutea desde Reyes.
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
 # PRÓLOGO · Ciudad Rejilla, la planta 100, domingo antes de amanecer. No hay nadie: es domingo. La Copia, sola ante el ventanal. En la mesa,
 #   la orden sin firmar y el vaso con el clavel, que empieza a ponerse mustio.
 #   cien: el plano · clavel: el vaso: se le cae un pétalo · letrero: lo que ve la Copia: INVITACIÓN: «VUELVE CUANDO QUIERAS» · CONDICIÓN: QUERER ·
 #   QUERER: NO CONSTA · tac: tac, tac, tac, al ascensor · bus: abajo, el siete de las seis y media: ALMAGRE
 ('NCPRO', 1.0, [R('6:00', 'CIUDAD REJILLA · DOMINGO 14 DE FEBRERO', '#c8d0d8'), P(3.0, 'cien'),
   L('megafonia', 'Domingo. Sin servicio. Parte de incidencias: ninguna.', 'megafonia', {}, k='domingo'), P(2.4, 'clavel'),
   L('megafonia', 'Invitaciones pendientes: una. «Vuelve cuando quieras».', 'megafonia', {}, k='invitacion', hold=.5), P(2.6, 'letrero'),
   L('megafonia', 'Condición: querer. Querer: no consta.', 'megafonia', {}, k='noconsta', hold=.6),
   L('copia', '...Cuando quieras.', 'copia', CP, k='cuando', hold=.8), P(2.8, 'tac'), P(3.2, 'bus'), P(.8)]),
 ('NCTTL', 0, [P(10.0)]),
 # ACTO I · LA PLAZA MAYOR, domingo a las once. San Valentín: junto a la fuente han puesto un buzón rojo con un corazón; Severino, de notario
 #   del buzón, con su sello. En las farolas, dos altavoces de bocina: Radio Medialuna. Lola, en su cabina de la plaza.
 #   plaza: general · lola: la cabina (AL AIRE) · buzon: los vecinos echan sus cartas: Teo, una taza con un corazón; Fermín, una tarjeta;
 #   el alcalde, un sobre enorme que no cabe por la ranura
 ('NCPLZ', .8, [R('11:00', 'ALMAGRE · SAN VALENTÍN', '#ffb3c7'), P(3.0, 'plaza'),
   L('lola', '¡Holiii! Radio Medialuna, ochenta y ocho punto ocho. ¡San Valentín!', 'prisa', H, k='holi'),
   L('lola', 'El buzón cierra a las ocho. A las nueve y media las leo todas. Literal.', 'prisa', H, k='cierra', hold=.4),
   L('severino', 'Una carta por vecino. Con palabras. Doy fe.', 'lento', {}, k='doyfe', hold=.5), P(2.6, 'buzon'),
   L('prospero', '¡No cabe! ¡Es que la quiero mucho!', 'grito', ALC, k='nocabe', hold=.3), L('clemencia', 'Dóblala, Próspero.', 'normal', H, k='doblala', hold=.5),
   L('fermin', 'La mía pone «Hola, Lina». ...Otra vez.', 'bajito', B_, k='holalina'), L('lina', 'Ya lo sé, Fermín. Guardo la primera.', 'normal', H, k='laprimera', hold=.6),
   L('b48', '¿Y el jefe? ¿No escribe?', 'bajito', AL, k='eljefe', hold=.3), L('lina', 'Lleva en la máquina desde las seis.', 'normal', S_, k='lamaquina', hold=.8), P(.8)]),
 # ACTO I · A.L.M.A., a mediodía. La mesa de Ramiro: una máquina de escribir, y alrededor, una montaña de bolas de papel. En todas las hojas
 #   pone lo mismo. La Tetera, en su cajón; Lina y Alba acaban de entrar.
 #   maquina: Ramiro teclea con el pico: clac, clac, clac, ¡ding! La hoja: «Rosa: Cuac.» · clac: otra hoja: «Rosa: Cuac.» · rosa: entra Rosa,
 #   con una caja de la cocina · sombrero: Rosa le endereza el sombrero y se va
 ('NCALM', .8, [R('12:00', 'A.L.M.A.', '#ffe08a'), P(3.4, 'maquina'),
   L('tetera', 'Lleva dos cintas, cielo. Y en todas pone lo mismo.', 'normal', {}, k='cintas'),
   L('lina', 'Jefe. El año pasado le salió.', 'normal', {}, k='lesalio', hold=.3), L('ramiro', 'Lo ensayé. Toda la tarde. En el estanque.', 'normal', {}, k='ensaye', hold=.4),
   L('lina', 'Pues dígale lo mismo.', 'prisa', H, k='lomismo', hold=.3), L('tetera', 'Eso ya se lo dijo, cielo. Ella se acuerda.', 'normal', {}, k='seacuerda', hold=.4),
   L('ramiro', '...Algo nuevo.', 'bajito', S_, k='algonuevo', hold=.5), P(2.6, 'clac'), P(2.0, 'rosa'),
   L('rosa', 'Hoy salgo a las nueve. Cenamos en la terraza. Mesa del fondo.', 'normal', H, k='alasnueve'),
   L('rosa', 'No hace falta que traigas nada.', 'normal', {}, k='nada', hold=.4), L('ramiro', '...Cuac.', 'bajito', {}, k='cuac', hold=.4),
   L('rosa', 'Y hoy no vale cuac, Lagos.', 'normal', H, k='novale', hold=.6), P(2.4, 'sombrero'),
   L('ramiro', 'Me voy al estanque.', 'normal', {}, k='alestanque', hold=.8), P(.8)]),
 # ACTO II · EL ESTANQUE del parque, a la una. Ramiro ensaya en la orilla, delante de tres patos del estanque, como el año pasado.
 #   ensayo: el plano · sevan: los tres patos se van nadando · tac: tac, tac, tac: la Copia; detrás llegan Madame Dúplex, Lina y Alba ·
 #   letrero: lo que ve la Copia: CONDICIÓN: QUERER · QUERER: NO CONSTA · registro: EL REGISTRO: la barra le recorre la cartulina y lo que dice va
 #   saliendo en su letrero, línea a línea, con su número de registro · cuenta: el letrero de la cuenta: A ROSA: 115 FRASES · DE USTED: 115 · DE TÚ: 0
 ('NCEST', .8, [R('13:00', 'EL ESTANQUE', '#ffe08a'), P(2.8, 'ensayo'),
   L('ramiro', 'Rosa.', 'normal', {}, k='rosa1', hold=.5), L('ramiro', 'Yo...', 'bajito', {}, k='yo', hold=.7), L('ramiro', '...Cuac.', 'bajito', S_, k='cuac', hold=.4), P(2.4, 'sevan'), P(2.6, 'tac'),
   L('ramiro', 'Has vuelto.', 'normal', {}, k='hasvuelto', hold=.4), L('copia', 'Vuelve cuando quieras.', 'copia', CP, k='vuelve', hold=.6), P(2.6, 'letrero'),
   L('duplex', 'Le dijo «cuando quieras», querido. Y no sabe qué es querer.', 'normal', {}, k='nosabe'),
   L('ramiro', 'Yo tampoco sé decirlo.', 'bajito', S_, k='tampoco', hold=.4), L('duplex', 'Pues ya son dos.', 'bajito', BK, k='yasondos', hold=.7),
   L('duplex', 'Pero ella tiene una cosa. Cuando lo escaneé, no copié solo el pato. Copié la cuenta.', 'normal', {}, k='lacuenta'),
   L('duplex', 'Todo lo que usted ha dicho, a ella le consta.', 'normal', {}, k='leconsta', hold=.4),
   L('lina', '¿Todo?', 'prisa', W_, k='todo', hold=.3), L('duplex', 'Pídaselo. Sin preguntar.', 'normal', H, k='pidaselo', hold=.4),
   L('ramiro', 'Lo que le he dicho a Rosa.', 'normal', {}, k='aRosa', hold=.5), P(2.0, 'registro'),
   L('copia', 'Lagos. Ramiro Lagos.', 'copia', CP, k='r1', hold=.3), L('copia', 'Un secamanos con rencor.', 'copia', CP, k='r2', hold=.3),
   L('copia', 'Cuatrocientos buñuelos.', 'copia', CP, k='r3', hold=.3), L('copia', 'Soy un pato.', 'copia', CP, k='r4', hold=.3), L('copia', 'Del estanque.', 'copia', CP, k='r5', hold=.4),
   L('lina', 'Jefe. Es usted un romántico.', 'normal', H, k='romantico', hold=.4),
   L('copia', 'La quiero mucho. Muchísimo.', 'copia', CP, k='r6', hold=.3), L('ramiro', '¡Eso no!', 'grito', W_, k='esono', hold=.2),
   L('copia', 'Más que al estanque. Y más que al sombrero.', 'copia', CP, k='r7', hold=.6),
   L('b48', '...¿Más que al sombrero?', 'bajito', ALW, k='sombrero', hold=.4), L('lina', 'Eso es muchísimo, Alba.', 'normal', H, k='muchisimo', hold=.6), P(3.2, 'cuenta'),
   L('b48', 'Jefe. Todas son de usted.', 'bajito', AL, k='deusted', hold=.4),
   L('duplex', 'Y ella lo tutea desde Reyes, querido.', 'normal', {}, k='desdeReyes', hold=.4), L('ramiro', '...¿Desde Reyes?', 'bajito', W_, k='reyes', hold=.5),
   L('copia', 'De tú: no consta.', 'copia', CP, k='detu', hold=1.0), P(1.0)]),
 # ACTO II · QUERER. La plaza, a las cinco. Ramiro no sabe decirlo: se lo enseña. Cada vez, el letrero de la Copia apunta una definición.
 #   cafe: Fermín le lleva un café a Lina (QUERER: ¿ACORDARSE?) · taza: en la terraza, Valeria le dibuja un corazón en la taza a Teo, que se pone
 #   colorado (QUERER: ¿DIBUJAR?) · puerta: Doña Clemencia le agacha la chistera al alcalde para que quepa por la puerta de la radio (QUERER:
 #   ¿AGACHAR?) · sombrero: Rosa cruza la plaza con una bandeja y, sin pararse, le endereza el sombrero a Ramiro (QUERER: ¿ENDEREZAR?) ·
 #   cuatro: el letrero: QUERER: 4 DEFINICIONES · NO COINCIDEN
 ('NCQUE', .8, [R('17:00', 'PLAZA MAYOR', '#ffb3c7'),
   L('ramiro', 'No sé decírtelo. Mira.', 'normal', {}, k='mira', hold=.5), P(2.0, 'cafe'),
   L('fermin', 'Sin azúcar. Como dijiste.', 'bajito', B_, k='sinazucar', hold=.4), L('ramiro', 'Eso.', 'normal', {}, k='eso', hold=.3), L('copia', 'Eso.', 'copia', CP, k='esoC', hold=.5), P(3.0, 'taza'),
   L('ramiro', 'Eso también.', 'normal', {}, k='tambien', hold=.3), L('copia', 'Eso también.', 'copia', CP, k='tambienC', hold=.5), P(2.4, 'puerta'),
   L('clemencia', 'Agáchate, cariño.', 'normal', H, k='agachate', hold=.3), L('prospero', '¡Gracias, cariño!', 'normal', ALC, k='gracias', hold=.5), P(2.6, 'sombrero'),
   L('rosa', 'Torcido, Lagos.', 'normal', H, k='torcido', hold=.6), P(3.0, 'cuatro'),
   L('ramiro', 'No coinciden. Nunca coinciden.', 'normal', {}, k='nunca', hold=.4), L('copia', '...Nunca coinciden.', 'copia', CP, k='nuncaC', hold=.7),
   L('lola', '¡Una hora para cerrar el buzón! Y falta la de cierto pato. Literal.', 'prisa', H, k='unahora', hold=.8), P(.8)]),
 # ACTO II · LA CARTA. A.L.M.A., a las ocho menos veinte. Lina, a la máquina. La Copia dicta: lo que Ramiro ha dicho. Primero salen las de agente.
 #   dicta: el plano: Lina teclea · barra: la barra del escáner le pasa despacio: busca · carta: inserto de la hoja en el carro: las cuatro líneas,
 #   una a una · corren: la plaza: corren al buzón; el reloj de la torre: las ocho menos uno · pam: Severino sella el sobre: CONSTA
 ('NCCAR', .8, [R('19:40', 'A.L.M.A. · LA CARTA', '#ffe08a'), P(2.4, 'dicta'),
   L('lina', 'Dicte, jefe.', 'prisa', {}, k='dicte', hold=.3), L('ramiro', 'Lo que he dicho. Lo bueno.', 'normal', {}, k='lobueno', hold=.5),
   L('copia', 'Esto huele a sinergia.', 'copia', CP, k='sinergia', hold=.3), L('lina', 'No.', 'prisa', {}, k='no1', hold=.3),
   L('copia', 'Su plan tiene un fallo. Es aburridísimo.', 'copia', CP, k='aburrido', hold=.3), L('tetera', 'Tampoco, cielo.', 'normal', {}, k='tampoco', hold=.3),
   L('copia', 'Con nata, Valeria.', 'copia', CP, k='connata', hold=.3), L('lina', '¡Esa es de otra!', 'grito', W_, k='deotra', hold=.4),
   L('ramiro', 'Las de verdad.', 'bajito', {}, k='deverdad', hold=.6), P(2.8, 'barra'),
   L('copia', 'Aquí no pasa nada. Es lo mejor que tiene.', 'copia', CP, k='c1', hold=.5), L('copia', 'Yo me mojo.', 'copia', CP, k='c2', hold=.5),
   L('copia', 'Para eso sí.', 'copia', CP, k='c3', hold=.5), L('copia', 'Todos los días.', 'copia', CP, k='c4', hold=.7),
   L('lina', '...Esas sí.', 'bajito', B_, k='esassi', hold=.5),
   L('duplex', '¿Y la firma, querido?', 'normal', {}, k='firma', hold=.3), L('copia', 'Lagos. Ramiro Lagos.', 'copia', CP, k='c5', hold=.6), P(2.6, 'carta'), P(3.0, 'corren'),
   L('severino', 'Las ocho menos uno. Tiene palabras. Consta.', 'lento', {}, k='consta', hold=.3), P(1.6, 'pam'),
   L('b48', 'Pero sigue siendo de usted.', 'bajito', ALS, k='sigue', hold=.3), L('ramiro', 'Es lo que hay.', 'bajito', S_, k='loquehay', hold=.5),
   L('lina', 'Jefe. ¿Y en la cena? Que no vale cuac.', 'normal', W_, k='lacena', hold=.5), P(2.2, 'mirala'),
   L('lina', 'Jefe. No.', 'prisa', W_, k='jefeno', hold=.8), P(.8)]),
 # ACTO III · LA CENA. La terraza de Brasa y Bruma, a las nueve: el mar, la luna, farolillos, velas. La mesa del fondo, junto a la barandilla,
 #   con un mantel que llega hasta el suelo. Por debajo del mantel asoma una esquina de plástico.
 #   terraza: general · mesa: Rosa llega y se sienta · apunta: por debajo del mantel, una luz verde: la barra · eco: Ramiro repite, medio segundo
 #   tarde · mantel: Rosa levanta el mantel: debajo, de pie, la Copia · plato: Rosa pone un tercer plato; la Copia, de pie junto a la mesa
 ('NCCEN', .8, [R('21:00', 'BRASA Y BRUMA · MESA DEL FONDO', '#c9b6ff'), P(3.2, 'terraza'), P(2.4, 'mesa'),
   L('rosa', 'Has venido sin el traje de pingüino.', 'normal', H, k='pinguino', hold=.3), P(1.4, 'apunta'),
   L('copia', 'No tenía traje.', 'copia', CP, k='a1', hold=.2), L('ramiro', 'No tenía traje.', 'normal', {}, k='e1', hold=.4),
   L('rosa', '...Eso me lo dijiste el año pasado.', 'bajito', {}, k='anopasado', hold=.5),
   L('rosa', '¿Con gas o sin gas?', 'normal', {}, k='congas', hold=.2), L('copia', 'Del estanque.', 'copia', CP, k='a2', hold=.2), L('ramiro', 'Del estanque.', 'normal', {}, k='e2', hold=.3),
   L('rosa', 'Qué pesado.', 'normal', H, k='pesado', hold=.5),
   L('rosa', '¿Y qué tal el día?', 'normal', {}, k='quetal', hold=.2), L('copia', 'Aquí no pasa nada.', 'copia', CP, k='a3', hold=.2), L('ramiro', 'Aquí no pasa nada.', 'normal', {}, k='e3', hold=.2),
   L('copia', 'Es lo mejor que tiene.', 'copia', CP, k='a4', hold=.2), L('ramiro', 'Es lo mejor que...', 'bajito', W_, k='e4', hold=.3),
   L('rosa', 'Lagos. ¿Por qué hablas con eco?', 'normal', {}, k='eco', hold=.6), P(3.0, 'mantel'),
   L('rosa', 'Buenas noches.', 'normal', {}, k='buenas', hold=.3), L('copia', 'Buenas noches.', 'copia', CP, k='buenasC', hold=.6),
   L('ramiro', 'Hoy no valía cuac.', 'bajito', S_, k='novalia', hold=.4), L('rosa', 'Y te has traído un apuntador.', 'normal', H, k='apuntador', hold=.5),
   L('rosa', 'Sal de ahí, hija. Que te vas a rayar.', 'normal', {}, k='sal', hold=.4), L('copia', 'Hoy cena aquí.', 'copia', CP, k='cena', hold=.5),
   L('rosa', 'Pues claro que cena aquí.', 'normal', H, k='claro', hold=.6), P(2.6, 'plato'), P(.6)]),
 # ACTO III · LA RADIO. Las nueve y media: Lola abre el buzón. En la terraza hay un altavoz; todo el mundo deja de cenar para oír.
 #   cabina: Lola, AL AIRE, con el saco de cartas · escuchan: la terraza escucha: Fermín y Lina; Teo y Valeria · silencio: «Y esta va para Rosa
 #   Mijares»: la terraza entera se vuelve hacia la mesa del fondo · ooh: la terraza: «¡Oooh!» · falta: Rosa mira a la Copia; el letrero: DE TÚ: 0 ·
 #   solo: la Copia apaga su barra y da un «tac» atrás; Ramiro se quita el sombrero · ola: nadie dice nada: una ola · registra: el letrero de la
 #   Copia: FRASE NUEVA · ¿REGISTRAR? · y el cursor, sin que nadie se lo diga, escribe: NO
 ('NCRAD', .6, [R('21:30', 'RADIO MEDIALUNA · 88.8', '#ffb3c7'), P(2.4, 'cabina'),
   L('lola', '¡Holiii! Las nueve y media. Abro el buzón. Literal.', 'prisa', H, k='abro'),
   L('lola', 'Esta va para Lina. «Hola, Lina. Otra vez».', 'prisa', H, k='paraLina', hold=.4),
   L('lola', 'Esta va para Teo. Es un dibujo. No sé leerlo, pero se entiende.', 'prisa', H, k='paraTeo', hold=.5), P(2.2, 'escuchan'),
   L('lola', 'Y esta va para Rosa Mijares.', 'normal', {}, k='paraRosa', hold=.6), P(2.4, 'silencio'),
   L('lola', '«Rosa: Aquí no pasa nada. Es lo mejor que tiene.»', 'lento', {}, k='l1', hold=.4), L('lola', '«Yo me mojo. Para eso sí. Todos los días.»', 'lento', {}, k='l2', hold=.4),
   L('lola', '«Lagos. Ramiro Lagos.» ...Literal.', 'lento', B_, k='l3', hold=.6), P(2.2, 'ooh'),
   L('rosa', 'El martes. La lluvia. La ventana. Y lo de cada noche.', 'bajito', {}, k='lasse', hold=.5),
   L('rosa', 'Me las sé todas, Lagos. Me las has dicho tú.', 'normal', H, k='todas', hold=.4), L('ramiro', 'Es lo que hay.', 'bajito', S_, k='loquehay', hold=.5),
   L('rosa', 'No. Falta una.', 'normal', {}, k='faltauna', hold=.5), P(2.0, 'falta'),
   L('copia', 'De tú: no consta.', 'copia', CP, k='detu', hold=.6),
   L('rosa', 'Llevo desde Reyes esperando a que te des cuenta.', 'bajito', {}, k='esperando', hold=.8), P(3.4, 'solo'),
   L('ramiro', 'Rosa.', 'normal', {}, k='rosa', hold=.8), L('ramiro', '...Te quiero.', 'bajito', {}, k='tequiero', hold=1.2), P(3.0, 'ola'),
   L('rosa', '...Has tardado, Ramiro.', 'bajito', B_, k='tardado', hold=.8),
   L('ramiro', '...Cuac.', 'bajito', {}, k='cuac', hold=.4), L('rosa', 'Ese sí vale.', 'normal', H, k='esesi', hold=.9), P(3.6, 'registra'),
   L('duplex', 'No lo ha repetido.', 'bajito', W_, k='norepetido', hold=.3), L('lina', 'Ni lo ha apuntado.', 'bajito', W_, k='niapuntado', hold=.4),
   L('duplex', 'Hay cosas que no se copian, querida.', 'bajito', BK, k='nosecopian', hold=.9),
   L('lola', '...Oyentes. Aquí acaba de pasar algo. Y no me lo han mandado por carta.', 'normal', {}, k='oyentes', hold=.9), P(1.0)]),
 # ACTO III · LA PARADA DEL SIETE, en la plaza, a las once. El último autobús.
 #   parada: el plano · conjuga: la barra le pasa una vez, despacio; en su letrero, QUIERAS se borra letra a letra y se escribe QUIERO ·
 #   sube: tac, tac: sube · sale: el siete se va · contigo: Rosa y Ramiro, solos en la plaza
 ('NCPAR', .8, [R('23:00', 'LA PARADA DEL SIETE', '#c9b6ff'), P(2.8, 'parada'),
   L('ramiro', 'Querer. Ya lo has visto.', 'normal', {}, k='visto', hold=.4), L('copia', 'Nunca coinciden.', 'copia', CP, k='nunca', hold=.6),
   L('ramiro', 'Vuelve cuando quieras.', 'normal', {}, k='vuelve', hold=.5), P(3.0, 'conjuga'),
   L('copia', '...Quiero.', 'copia', CP, k='quiero', hold=1.0),
   L('duplex', 'Lo ha conjugado.', 'bajito', W_, k='conjugado', hold=.8), P(2.6, 'sube'), P(3.0, 'sale'),
   L('rosa', '¿Vuelves mañana?', 'normal', {}, k='manana', hold=.4), L('ramiro', 'Todos los días.', 'normal', {}, k='todos', hold=.5),
   L('rosa', '¿De usted o de tú?', 'normal', H, k='ustedotu', hold=.5), P(1.6, 'contigo'),
   L('ramiro', '...Contigo.', 'bajito', {}, k='contigoL', hold=1.2), P(1.2)]),
 # EPÍLOGO · la planta 100, domingo, un minuto antes de medianoche. La megafonía hace el parte. Blas ha esperado despierto.
 #   cien: el plano · cursor: «Última palabra registrada:» y un cursor que parpadea · endereza: la Copia, con la esquina, endereza el clavel
 #   mustio en su vaso: tac. Su letrero: QUERER: CONSTA
 ('NCEPI', .8, [R('23:59', 'CIUDAD REJILLA', '#c8d0d8'), P(3.0, 'cien'),
   L('megafonia', 'Parte de incidencias. Dirección ha vuelto. Última palabra registrada:', 'megafonia', {}, k='parte', hold=.3), P(2.4, 'cursor'),
   L('copia', 'No consta.', 'copia', CP, k='noconsta', hold=.6), L('megafonia', '...No consta.', 'megafonia', {}, k='noconstaM', hold=.7),
   L('blas', 'Pregunta cuatrocientas treinta. ¿Qué ha pasado hoy?', 'bajito', NB, k='quepaso', hold=.4), L('copia', 'No consta.', 'copia', CP, k='noconsta2', hold=.7),
   L('blas', '...¿Ha sido bonito?', 'bajito', NBW, k='bonito', hold=.5), P(2.6, 'piensa'),
   L('copia', 'Consta.', 'copia', CP, k='consta', hold=1.0), P(3.4, 'endereza'), P(1.0)]),
 # CARTEL · la hoja en el carro de la máquina de escribir: clac, clac: «RAMIRO LAGOS VOLVERÁ». ¡Ding! Y debajo, a máquina: «(de tú)».
 ('NCFIN', 0, [P(12.0)]),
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
          '   NUNCA DIGAS CUAC JAMÁS · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena NC* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

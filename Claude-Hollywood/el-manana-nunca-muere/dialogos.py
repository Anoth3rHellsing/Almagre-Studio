"""El mañana nunca muere · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (MN*.A, MN*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: MNVEN.despacio es el segundo en que la 48 dice «...Desayunar despacio»; MNVEN.despacioE, cuando se cierra su caja.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'central': 19, 'conde': 15, 'rey': 15, 'megafonia': 14}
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
 # PRÓLOGO · Ciudad Rejilla, viernes 8 de enero, 7:55. La Torre Sinergia con la planta 100 a oscuras. Tres mil becarios hacen cola
 #   delante del reloj de fichar del vestíbulo, como todos los días. Nadie manda. La megafonía es una cinta.
 #   torre: la torre desde la calle, la última planta apagada · cola: la cola en el vestíbulo · clac: una tarjeta entra en el reloj (¡CLAC!)
 ('MNPRO', 1.0, [R('7:55', 'CIUDAD REJILLA · VIERNES 8 DE ENERO', '#c8d0d8'), P(3.4, 'torre'), P(2.6, 'cola'),
   L('megafonia', 'Buenos días. Sinergia les desea una jornada productiva.', 'megafonia', {}, k='buenos'), P(1.8, 'clac'),
   L('becario', '¿Quién manda hoy?', 'bajito', {}, k='quien'), L('becarioA', 'No pone.', 'bajito', {}, k='nopone', hold=.6),
   L('becario', '¿Y qué hacemos?', 'bajito', W_, k='hacemos'), L('becarioA', 'Lo de ayer.', 'bajito', {}, k='ayer', hold=.9), P(2.4, 'clac2'), P(1.2)]),
 ('MNTTL', 0, [P(11.0)]),
 # ACTO I · el Hotel Medialuna, esa misma mañana, antes de amanecer. La 48 baja de puntillas con la corbata puesta y la tarjeta en la mano.
 #   Doña Paz hace punto; en el timbre del mostrador, con su bufanda, está sentado Artabán (cameo: no habla).
 #   baja: la 48 baja la escalera · puerta: sale; la campanilla · telefono: Paz descuelga
 ('MNHOT', .8, [R('6:40', 'HOTEL MEDIALUNA · ALMAGRE', '#f0c8d8'), P(3.0, 'vestibulo'), P(2.6, 'baja'),
   L('paz', '¿Otra vez tan temprano, hija?', 'lento', {}, k='temprano'), L('b48', 'Entro a las ocho.', 'bajito', {}, k='ocho'),
   L('paz', '¿Dónde?', 'lento', {}, k='donde', hold=.5), L('b48', '...Donde siempre.', 'bajito', S_, k='siempre', hold=.8), P(2.6, 'puerta'),
   L('paz', 'Lleva tres semanas aquí. Y no ha faltado ni un día allí.', 'lento', S_, k='semanas', hold=.6), P(1.8, 'telefono'),
   L('paz', 'Clavija, guapa. Ponme con Lina.', 'lento', {}, k='clavija'),
   L('paz', 'La niña ha vuelto a coger el siete.', 'lento', {}, k='elsiete', hold=.9), P(1.2)]),
 # el autobús de la línea 7, de Almagre a Rejilla: por las ventanillas, las colinas se van volviendo cuadrícula. La 48 en su asiento,
 #   Lina (paraguas rosa) y Fermín (dos cafés) se sientan con ella. Detrás, una caja de cartón con dos agujeros: Ramiro.
 #   suben: Lina y Fermín suben en marcha · tarjeta: la 48 enseña la tarjeta (inserto: «MAÑANA · 8:00») · caja: la caja de atrás se mueve · gris: fuera, todo es ya gris
 ('MNBUS', .8, [R('7:10', 'LÍNEA 7 · ALMAGRE – REJILLA', '#ffe08a'), P(3.0, 'bus'), P(2.4, 'suben'),
   L('lina', '¿Está libre?', 'normal', H, k='libre'), L('b48', '...Tú eres la cuarenta y siete.', 'bajito', W_, k='47'),
   L('lina', 'Era. Ahora soy Lina.', 'normal', H, k='era'), L('fermin', 'Y yo Fermín. He traído café. Sin azúcar.', 'prisa', B_, k='cafe', hold=.5),
   L('lina', '¿Por qué vuelves? Ya no hay Junta. Ni rey. Allí no manda nadie.', 'normal', {}, k='porque'),
   L('b48', 'Ya lo sé.', 'bajito', {}, k='yalose', hold=.5), P(2.2, 'tarjeta'),
   L('b48', 'Pero al salir, el reloj te sella la tarjeta.', 'bajito', {}, k='sella'), L('b48', '«Mañana, a las ocho».', 'bajito', {}, k='manana', hold=.8),
   L('lina', '¿Y si no vas?', 'bajito', {}, k='sino'), L('b48', 'No lo sé. Nunca he no ido.', 'bajito', S_, k='noido', hold=.9),
   L('fermin', 'Yo trabajé allí. Tres semanas. De sellador.', 'normal', {}, k='sellador'),
   L('lina', '¿Y cómo saliste?', 'normal', {}, k='saliste'), L('fermin', 'Corriendo.', 'bajito', W_, k='corriendo', hold=.7), P(2.0, 'caja'),
   L('lina', 'Jefe. Se le ve el pico.', 'bajito', H, k='pico'), L('ramiro', '...Cuac.', 'tecnico', {}, k='cuac', hold=.8), P(2.6, 'gris'), P(1.0)]),
 # ACTO II · el vestíbulo de la Torre: el reloj de fichar. Dos maneras de arreglarlo que no funcionan.
 #   vestibulo: la cola, el reloj, la megafonía · sube: Lina se sube a un banco · siguen: los becarios siguen fichando (¡CLAC!, ¡CLAC!)
 #   patada: Ramiro salta de la caja y le da una patada al enchufe del reloj (¡PAF!) · apagado: el reloj a oscuras; silencio
 #   quietos: tres mil becarios quietos en la fila, esperando · enchufa: Lina vuelve a enchufarlo; ¡CLAC!
 ('MNREL', .8, [R('7:58', 'TORRE SINERGIA · VESTÍBULO', '#c8d0d8'), P(3.2, 'vestibulo'), P(2.0, 'sube'),
   L('lina', '¡Compañeros! ¡Arriba no hay nadie! ¡Os podéis ir a casa!', 'grito', H, k='companeros'), P(1.6, 'miran'),
   L('becario', '¿Es una orden?', 'normal', {}, k='orden'), L('lina', 'No. Es... una noticia.', 'normal', {}, k='noticia'),
   L('becario', 'Las noticias llegan por circular.', 'normal', {}, k='circular'), L('lina', '¿Y quién firma las circulares?', 'prisa', {}, k='firma'),
   L('becarioA', 'Dirección.', 'normal', {}, k='direccion'), L('lina', '¡En Dirección no hay nadie!', 'grito', W_, k='nohay'),
   L('becario', 'Entonces no hay circular.', 'normal', {}, k='nocircular', hold=.7), P(2.4, 'siguen'),
   L('ramiro', 'Cuac.', 'tecnico', A_, k='cuac', hold=.4), P(2.0, 'patada'), P(2.2, 'apagado'),
   L('megafonia', 'Incidencia en el reloj. Permanezcan en la fila.', 'megafonia', {}, k='incidencia'), P(3.4, 'quietos'),
   L('fermin', '¿Cuánto pueden estar así?', 'bajito', W_, k='cuanto'), L('b48', 'En dos mil diecinueve estuvimos once días.', 'bajito', {}, k='once', hold=.9), P(2.0, 'enchufa'),
   L('lina', 'Jefe. Así no.', 'bajito', {}, k='asino'), L('ramiro', '...Cuac.', 'tecnico', S_, k='cuac2', hold=.8), P(1.2)]),
 # la oficina de la planta 30: qué hacen todo el día. Los formularios suben por el tubo a la planta 100 y bajan sin firmar: son los mismos
 #   desde el día 2. Fermín encuentra su mesa y su sello. El formulario 7-B. «Quien firma, manda»: la silla.
 #   oficina: las filas de mesas, todos sellando · tubo: un formulario sube por el tubo neumático… y vuelve a bajar (¡FLOP!): «PENDIENTE DE FIRMA»
 #   mesa: Fermín ante su antigua mesa · sella: tres sellos perfectos, temblando (¡PAM! ¡PAM! ¡PAM!) · vuelve: el 7-B vuelve por el tubo: «FALTA FIRMA»
 #   giran: tres mil cabezas se giran hacia Lina · silla: una silla de despacho con ruedas llega rodando hasta ella · boli: Lina mira el bolígrafo · deja: lo deja en la mesa
 ('MNOFI', .8, [R('9:30', 'PLANTA 30 · SELLADO', '#c8d0d8'), P(3.2, 'oficina'), P(3.0, 'tubo'),
   L('lina', 'Es el mismo de antes.', 'bajito', W_, k='mismo'), L('b48', 'Son los mismos desde el día dos.', 'bajito', {}, k='diados'),
   L('b48', 'Suben a Dirección, nadie los firma y bajan.', 'bajito', {}, k='bajan', hold=.6),
   L('lina', '¿Y los volvéis a sellar?', 'normal', W_, k='volveis'), L('b48', 'Es lo que pone.', 'bajito', {}, k='pone', hold=.8), P(2.4, 'mesa'),
   L('fermin', 'Esta era mi mesa. Y este, mi sello.', 'bajito', W_, k='mimesa'),
   L('fermin', 'Formulario siete be. «Cese de actividad».', 'normal', {}, k='sietebe'), L('fermin', 'Tres sellos y una firma, y se van todos a casa.', 'prisa', H, k='tressellos'), P(3.0, 'sella'),
   L('lina', 'Fermín. Te han salido perfectos.', 'bajito', H, k='perfectos'), L('fermin', 'Es que aquí tiemblo al ritmo.', 'bajito', B_, k='ritmo', hold=.6), P(3.2, 'vuelve'),
   L('fermin', '«Falta firma».', 'bajito', S_, k='falta', hold=.6),
   L('lina', '¿Y si lo firmo yo?', 'normal', {}, k='firmoyo', hold=.5), P(2.6, 'giran'),
   L('becario', 'Quien firma, manda.', 'normal', {}, k='manda', hold=.8), P(3.0, 'silla'),
   L('megafonia', 'Dirección, por favor. La esperan en su silla.', 'megafonia', {}, k='suSilla', hold=.6), P(2.8, 'boli'),
   L('b48', 'Lina. Si firmas tú, mañana venimos por ti.', 'bajito', S_, k='porti', hold=1.0), P(2.4, 'deja'),
   L('lina', 'No.', 'normal', {}, k='no', hold=.9), P(1.4)]),
 # ACTO III · la ventana. Junto a la máquina de café del fondo de la planta, a media tarde: Lina y la 48. Por qué se fue Lina. Lo que les falta.
 #   cafe: las dos junto a la máquina, con un vaso · foto: Lina saca la foto de la fiesta de Fermín (la de «Desde Rejilla con amor»)
 #   piensa: la 48 piensa mucho rato · escribe: lo escribe en el dorso de un 7-B · pliega: Lina lo pliega: un avión de papel (inserto de los pliegues)
 #   noabre: la ventana no se abre · paf: Ramiro, por fin: ¡PAF!, la ventana abierta · vuela: el avión sale y planea sobre Rejilla
 ('MNVEN', .8, [R('17:20', 'PLANTA 30 · LA MÁQUINA DE CAFÉ', '#e8c8a0'), P(3.0, 'cafe'),
   L('b48', 'Y tú, ¿por qué te fuiste?', 'bajito', {}, k='fuiste'), P(2.2, 'foto'),
   L('lina', 'Porque vi una foto. De una fiesta.', 'bajito', H, k='vifoto'), L('b48', '¿Y antes de la foto?', 'bajito', {}, k='antes'),
   L('lina', 'Antes no se me ocurría nada.', 'bajito', S_, k='nada', hold=1.0),
   L('lina', 'No es que no tengan permiso.', 'pensar', {}, k='permiso'), L('lina', 'Es que no se les ocurre mañana.', 'pensar', W_, k='ocurre', hold=.8),
   L('b48', 'A mí tampoco. Por eso vengo.', 'bajito', S_, k='tampoco', hold=.9),
   L('lina', '¿Qué harías mañana, si pudieras?', 'bajito', {}, k='queharias'), L('b48', '...No sé.', 'bajito', {}, k='nose', hold=.6),
   L('lina', 'Una cosa. Pequeña.', 'bajito', H, k='pequena', hold=.5), P(3.4, 'piensa'),
   L('b48', '...Desayunar despacio.', 'bajito', {}, k='despacio', hold=1.0),
   L('lina', 'Escríbelo.', 'bajito', H, k='escribelo', hold=.4), P(2.6, 'escribe'), P(3.6, 'pliega'),
   L('b48', '¿Y ahora?', 'bajito', W_, k='yahora'), L('lina', 'Ahora se echa a volar. A ver quién contesta.', 'normal', H, k='volar', hold=.5), P(1.8, 'noabre'),
   L('b48', 'Las ventanas de Sinergia no se abren.', 'bajito', {}, k='noseabren', hold=.5), P(2.2, 'paf'),
   L('ramiro', 'Para eso sí.', 'tecnico', {}, k='esosi', hold=.7), P(4.0, 'vuela'), P(1.0)]),
 # los aviones: el de la mesa de al lado pregunta, y luego el siguiente. Tres mil aviones de papel salen de la Torre al atardecer.
 #   coge: el becario coge un formulario · cadena: de mesa en mesa, toda la planta escribe y pliega · megaf: la megafonía se atasca
 #   salen: los aviones salen por la ventana, luego por todas · torre: la Torre desde fuera, al atardecer, soltando aviones por todas las plantas · cielo: el cielo de Rejilla lleno
 ('MNAVI', .6, [P(2.4, 'mira'),
   L('becario', '¿Qué has escrito?', 'bajito', W_, k='queescrito'), L('b48', 'Desayunar despacio.', 'bajito', H, k='despacio'),
   L('becario', '¿Eso se puede?', 'bajito', W_, k='sepuede'), L('b48', 'No pone en ningún sitio que no.', 'bajito', H, k='nopone', hold=.7), P(2.4, 'coge'),
   L('becario', '...Ver el mar.', 'bajito', {}, k='mar', hold=.6),
   L('becarioA', 'Aprender a silbar.', 'bajito', {}, k='silbar'), L('becario', 'Dormir la siesta.', 'bajito', H, k='siesta'),
   L('becarioA', 'Tener nombre.', 'bajito', {}, k='nombre', hold=.9), P(4.2, 'cadena'),
   L('megafonia', 'Permanezcan en sus puestos. Permanezcan en sus... en sus...', 'megafonia', {}, k='megaf', hold=.4), P(3.0, 'salen'), P(5.0, 'torre'),
   L('fermin', 'Son tres mil.', 'bajito', W_, k='tresmil'), L('lina', 'Desde Rejilla. Con amor.', 'bajito', H, k='conamor', hold=1.2), P(4.0, 'cielo'), P(1.2)]),
 # Almagre, sábado por la mañana: la plaza amanece llena de aviones de papel. Cada vecino contesta uno. El Barón los devuelve.
 #   plaza: la plaza sembrada de aviones · lee: Teo lee uno · lola: Lola los lee por la radio · contestan: todo el pueblo escribe
 #   sopla: el Barón, de espaldas a todos, sopla: los aviones despegan de vuelta hacia Rejilla
 ('MNALM', .8, [R('9:00', 'PLAZA MAYOR · SÁBADO 9 DE ENERO', '#ffe08a'), P(3.4, 'plaza'), P(2.0, 'lee'),
   L('teo', '«Desayunar despacio».', 'normal', W_, k='desayunar'), L('valeria', 'Eso lo servimos nosotros.', 'normal', H, k='servimos'),
   L('hortensia', '«Ver crecer algo». Tengo semillas de sobra.', 'normal', H, k='semillas'),
   L('tito', '«Tener nombre». ¿Se puede no tener nombre?', 'prisa', W_, k='tenernombre', hold=.5), P(2.2, 'lola'),
   L('lola', 'Radio Medialuna: han llegado tres mil cartas. Y todas piden mañana.', 'prisa', H, k='cartas'),
   L('prospero', '¡Vecinos! ¡A contestar! ¡Una cada uno!', 'grito', H, k='contestar'), P(3.6, 'contestan'),
   L('tito', '¿Y cómo vuelven?', 'prisa', {}, k='vuelven'), L('secamanos', 'No me miren.', 'normal', {}, k='nomiren', hold=.5), P(4.4, 'sopla'), P(1.2)]),
 # el desayuno: la terraza de Molienda, el domingo. Los primeros becarios han venido en el siete. La 48 desayuna despacio. Su nombre.
 #   terraza: la terraza con becarios en las mesas · avion: la 48 abre su avión contestado (inserto) · piensa: piensa · sorbo: un sorbo, despacio
 ('MNDES', .8, [R('10:30', 'MOLIENDA · DOMINGO 10 DE ENERO', '#ffe08a'), P(3.4, 'terraza'), P(2.6, 'avion'),
   L('b48', '«Aquí se desayuna despacio los domingos. Pregunta por Valeria».', 'bajito', H, k='lee'),
   L('b48', '«Posdata: ¿cómo te llamas?».', 'bajito', W_, k='posdata', hold=.8),
   L('b48', 'No tengo.', 'bajito', S_, k='notengo'), L('lina', 'Yo tampoco tenía. Me lo puse sola.', 'bajito', H, k='sola'),
   L('lina', 'Lina. De la línea siete: el autobús que me sacó.', 'normal', H, k='linea', hold=.6), P(3.0, 'piensa'),
   L('b48', 'Alba.', 'bajito', {}, k='alba', hold=.5), L('b48', 'Es la hora a la que salía. Todos los días.', 'bajito', H, k='hora', hold=.8),
   L('lina', 'Encantada, Alba.', 'normal', H, k='encantada', hold=.6),
   L('fermin', 'He vuelto a Rejilla y no he salido corriendo.', 'normal', H, k='corriendo'), L('lina', 'Has salido andando. Conmigo.', 'bajito', B_, k='conmigo', hold=.9), P(2.6, 'sorbo'),
   L('rosa', '¿Y mañana? ¿Vuelven?', 'bajito', {}, k='vuelven'), L('ramiro', 'El que quiera.', 'tecnico', {}, k='quiera', hold=.9), P(1.2)]),
 # EPÍLOGO · Rejilla, lunes 11, 7:58. El reloj de fichar: hay cola, más corta. Ya nadie dice «lo de ayer».
 #   cola: la cola, más corta; algunos con una flor, una bufanda, un silbido · apaga: alguien apaga la megafonía (¡CLIC!)
 ('MNLUN', .8, [R('7:58', 'TORRE SINERGIA · LUNES 11 DE ENERO', '#c8d0d8'), P(3.2, 'cola'),
   L('megafonia', 'Buenos días. Sinergia les desea una jornada...', 'megafonia', {}, k='buenos', hold=.2), P(1.4, 'apaga'),
   L('becario', 'Hoy vengo porque quiero.', 'normal', H, k='quiero'), L('becarioA', '¿Y qué hacemos?', 'normal', {}, k='hacemos'),
   L('becario', 'No lo sé.', 'normal', H, k='nose', hold=.6), L('becarioA', '¿Y quién lo decide?', 'normal', W_, k='decide', hold=.8), P(2.0, 'piensan'),
   L('becario', '...Podríamos votarlo.', 'normal', {}, k='votarlo'), L('becarioA', '¿Qué es votar?', 'normal', W_, k='votar', hold=1.2), P(1.4)]),
 # el tejado de la Torre: el sol de enero seca un charco gris. Algo asoma.
 #   tejado: el tejado vacío, el Gran Escáner oxidado · charco: el charco de tóner, encogiendo · pico: un pico gris sale del charco
 ('MNTEJ', .4, [P(3.4, 'tejado'), P(3.6, 'charco'), P(2.6, 'pico'),
   L('copia', '...Cuec.', 'tecnico', {}, k='cuec', hold=1.4), P(.8)]),
 ('MNCAR', 0, [P(13.0)]),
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
          '   EL MAÑANA NUNCA MUERE · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena MN* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

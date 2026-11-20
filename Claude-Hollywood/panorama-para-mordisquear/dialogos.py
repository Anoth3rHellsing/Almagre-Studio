"""Panorama para mordisquear · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (MQ*.A, MQ*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
Quién es quién en `who`: `tequila` (EL NUEVO: un conejo cabeza de león, crema y canela, con las orejas y el hocico ahumados en gris y una
melena enorme; habla poco, bajo y despacio, como el narrador de una película de cine negro: frases cortas, secas, un poco solemnes, sobre cosas
pequeñas), `ramiro`, `rosa`, `b48` (Alba), `blas`, `prospero` (el alcalde), `carmen`, `megafonia` (la cinta de Rejilla: sin retrato), `copia`.
LO QUE DICE CADA UNO:
 · TEQUILA habla como un detective de novela negra, pero lo que cuenta es de conejo («Llegué a Almagre un martes. Con una maleta y demasiado
   pelo.»). Lleva toda la vida recortando del Eco de Almagre los casos de Ramiro Lagos: se los sabe todos. No miente: cuando le pillan, confiesa.
 · RAMIRO trata a Tequila de usted y le interroga como un espía: «Lagos. Ramiro Lagos.», «Un vaso. Con gas.», «Hay un topo.».
 · BLAS sigue numerando: la 442 fue «¿Mañana hay ayer?»; aquí, 443 y 444. LA COPIA devuelve; LA MEGAFONÍA da el parte y dice «No consta».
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
 # PRÓLOGO · Ciudad Rejilla, martes 16, las seis y media: llueve. La parada del siete. Blas le da a Alba la fuente vacía (con la funda de los
 #   pétalos dentro) y el avión de «Gracias, Rosa». En la marquesina, un conejo de melena con una maleta, empapado, el único con color.
 #   parada: el plano · conejo: Blas lo ve · funda: la megafonía cuenta la incidencia; inserto de la ficha: una funda de plastificar abierta,
 #   con pelo saliéndose por los cuatro lados: NO CIERRA · sube: el conejo sube al siete; Alba detrás · sale: el siete se va
 ('MQPRO', 1.0, [R('6:30', 'CIUDAD REJILLA · MARTES', '#c8d0d8'), P(3.0, 'parada'),
   L('b48', 'La fuente. Y el avión. ¿Algo más?', 'normal', {'lazo': True, 'sinCorbata': True}, k='algomas'),
   L('blas', 'Pregunta cuatrocientas cuarenta y tres.', 'bajito', {'nombre': True}, k='p443'), P(1.6, 'conejo'),
   L('blas', '¿Eso qué es?', 'bajito', {'nombre': True, 'wide': True}, k='eso', hold=.6),
   L('megafonia', 'Parte de incidencias. Expulsados: uno.', 'megafonia', {}, k='parte'),
   L('megafonia', 'Motivo: exceso de pelo. La funda no cierra.', 'megafonia', {}, k='motivo', hold=.6), P(2.8, 'funda'),
   L('tequila', 'Llovía. En Rejilla siempre llueve.', 'lento', TQ, k='llovia'),
   L('tequila', 'Y yo llevaba demasiado pelo para una ciudad de plástico.', 'lento', TQS, k='demasiado', hold=.6),
   L('blas', 'Cuatrocientas cuarenta y cuatro. ¿Adónde va?', 'bajito', {'nombre': True}, k='p444'),
   L('tequila', 'Adonde salen los casos.', 'lento', TQ, k='casos', hold=.5), P(2.2, 'sube'),
   L('b48', '...Almagre. Va a Almagre.', 'bajito', {'lazo': True, 'sinCorbata': True, 'wide': True}, k='almagre', hold=.6), P(3.4, 'sale'), P(.8)]),
 ('MQTTL', 0, [P(10.0)]),
 # ACTO I · LAS DIEZ. Almagre, la Plaza Mayor, martes: sol. Justo después del episodio anterior: Ramiro sentado en el banco de la parada, la
 #   maceta con el esqueje a su lado y la regadera en el suelo. Del siete (el mismo que trajo a Alba) baja el último: el conejo, con su maleta.
 #   Mira el local vacío de al lado de la parada («SE TRASPASA»). Se sienta en el otro extremo del banco. Mira el esqueje.
 #   banco: el plano · baja: el conejo baja del siete · local: el escaparate vacío · sienta: se sienta · mira: mira el esqueje · nibble1: Ramiro
 #   mira el reloj de la torre; detrás de él, el conejo da el primer mordisco (crunch): una hoja menos
 ('MQDIEZ', .8, [R('10:05', 'ALMAGRE · PARADA DEL SIETE', '#ffe08a'), P(3.0, 'banco'), P(2.6, 'baja'), P(2.4, 'local'),
   L('tequila', 'Llegué a Almagre un martes. Con una maleta y demasiado pelo.', 'lento', TQ, k='llegue', hold=.5), P(2.2, 'sienta'),
   L('tequila', 'En el banco había un pato. Esperando.', 'lento', TQ, k='unpato'),
   L('tequila', 'Lo reconocí enseguida.', 'lento', TQW, k='reconoci', hold=.6),
   L('ramiro', '...Buenos días.', 'normal', {}, k='buenos'),
   L('tequila', 'Buenos días.', 'lento', TQ, k='buenosT', hold=.4),
   L('ramiro', 'El siete sale a las diez de la noche.', 'normal', {}, k='sale'),
   L('tequila', 'Lo sé.', 'lento', TQ, k='lose', hold=.6), P(2.0, 'mira'),
   L('tequila', 'Y a su lado había una planta. Tierna.', 'lento', TQ, k='tierna', hold=.6), P(2.6, 'nibble1'),
   L('ramiro', '...', 'normal', {}, k='puntos', hold=.8), P(1.4)]),
 # ACTO II · LAS ONCE. Don Próspero, con la banda de alcalde, viene con una llave enorme: el local vacío es del Ayuntamiento. Se reconocen:
 #   los dos, expulsados de Rejilla. El conejo abre la persiana del local (polvo). Mientras, a Ramiro se le cierran los ojos al sol: otro
 #   mordisco. Ramiro lo nota al despertar: la planta tiene dos hojas menos. Mira al conejo: el conejo está pintando un letrero.
 #   llave: el alcalde le da la llave · persiana: sube la persiana · cabecea: Ramiro se duerme · nibble2 · despierta · letrero: pinta
 #   «BAR» en el cristal; falta el nombre
 ('MQONCE', .8, [R('11:00', 'ALMAGRE', '#ffe08a'), P(2.6, 'llave'),
   L('prospero', '¡Bienvenido a Almagre! ¡Un negocio nuevo!', 'normal', {'sash': True, 'happy': True}, k='bienvenido'),
   L('prospero', 'Usted viene de Rejilla. Se le nota en lo mojado.', 'normal', {'sash': True}, k='mojado'),
   L('tequila', 'Expulsado.', 'lento', TQ, k='expulsado'),
   L('prospero', '¡Yo también! Por exceso de amabilidad.', 'normal', {'sash': True, 'happy': True}, k='amabilidad'),
   L('tequila', 'Por exceso de pelo.', 'lento', TQ, k='pelo', hold=.5),
   L('prospero', 'Somos lo peor de esa ciudad.', 'normal', {'sash': True, 'happy': True}, k='lopeor', hold=.6), P(2.6, 'persiana'), P(2.4, 'cabecea'),
   L('tequila', 'El pato se durmió al sol. Los patos duermen mucho.', 'lento', TQ, k='durmio'), P(2.6, 'nibble2'),
   L('tequila', 'Los conejos comemos mucho.', 'lento', TQB, k='comemos', hold=.6), P(1.6, 'despierta'),
   L('ramiro', '...Faltan dos hojas.', 'normal', {'wide': True}, k='faltan', hold=.6), P(2.2, 'letrero'),
   L('ramiro', '¿Qué va a poner?', 'normal', {}, k='quepone'),
   L('tequila', 'Un bar.', 'lento', TQ, k='unbar'),
   L('ramiro', '¿De qué?', 'normal', {}, k='deque'),
   L('tequila', 'De los de noche.', 'lento', TQ, k='denoche', hold=.6), P(1.4)]),
 # ACTO III · LAS DOS. Rosa sale de la cocina con una tartera (el almuerzo de Ramiro: lo de siempre). Ramiro ya no se fía: hace guardia,
 #   con un ojo abierto y el sombrero bajado. El conejo, en la puerta del local, cuelga unas cortinas de lamas. Rosa se sienta un momento.
 #   tartera: Rosa le da el almuerzo · guardia: Ramiro se baja el ala y vigila · lamas: el conejo cuelga las lamas · nibble3: mientras Ramiro
 #   mira a Rosa, la planta pierde la última hoja grande (no se ve quién) · topo: Ramiro se vuelve: la planta es un palito
 ('MQDOS', .8, [R('14:00', 'ALMAGRE', '#ffe08a'), P(2.4, 'tartera'),
   L('rosa', '¿Sigues aquí?', 'normal', {'happy': True}, k='sigues'),
   L('ramiro', 'Espero.', 'normal', {}, k='espero'),
   L('rosa', 'Son las dos, Ramiro. Quedan ocho horas.', 'normal', {}, k='ocho'),
   L('ramiro', 'Alguien se está comiendo la planta.', 'normal', {}, k='alguien', hold=.5), P(2.0, 'guardia'),
   L('rosa', '¿Quién?', 'normal', {'wide': True}, k='quien'),
   L('ramiro', 'No lo sé. Por eso vigilo.', 'normal', {}, k='vigilo'),
   L('rosa', 'Con un ojo.', 'normal', {'happy': True}, k='unojo'),
   L('ramiro', 'Con el otro como.', 'normal', {}, k='como', hold=.6), P(2.4, 'lamas'),
   L('rosa', 'El del pelo está poniendo un bar.', 'normal', {}, k='delpelo'),
   L('ramiro', 'De los de noche.', 'normal', {}, k='denocheR', hold=.5),
   L('rosa', 'Me gusta. Hacía falta uno.', 'normal', {'happy': True}, k='megusta', hold=.4), P(2.8, 'nibble3'), P(1.6, 'topo'),
   L('ramiro', '...Hay un topo.', 'normal', {'wide': True}, k='hayuntopo', hold=.7),
   L('rosa', 'Ramiro. Es un palito.', 'normal', {}, k='palito', hold=.6), P(1.4)]),
 # ACTO III bis · LAS CUATRO. LA TRAMPA. Ramiro monta una trampa de espía: una hoja de lechuga de la tartera de Rosa, atada a un hilo; el hilo, al
 #   asa de la regadera, que cuelga sobre el respaldo del banco. Se esconde detrás de la papelera. Pasan cosas por la plaza: una paloma; Fermín;
 #   el alcalde, que ve la lechuga y se agacha a recogerla («¡Se le ha caído esto!»): la regadera se le vuelca encima. El conejo, en la puerta del
 #   bar, colgando el neón apagado, lo mira todo y no se mueve.
 #   trampa: Ramiro ata el hilo · esconde · paloma · cae: el alcalde, empapado · mira: el conejo, quieto, en su escalera
 ('MQCUATRO', .8, [R('16:00', 'ALMAGRE', '#ffe08a'), P(3.2, 'trampa'),
   L('ramiro', 'Lechuga. Hilo. Regadera.', 'normal', {}, k='lechuga'),
   L('ramiro', 'El topo viene a la lechuga. La regadera viene al topo.', 'normal', {}, k='viene', hold=.5), P(2.0, 'esconde'),
   L('tequila', 'El pato se escondió detrás de una papelera. Con el sombrero fuera.', 'lento', TQ, k='papelera', hold=.5), P(2.6, 'paloma'),
   L('ramiro', '...Paloma. No es.', 'normal', {}, k='nopaloma', hold=.4), P(2.4, 'alcalde'),
   L('prospero', '¡Lagos! ¡Se le ha caído la lechuga!', 'normal', {'sash': True, 'happy': True}, k='selehacaido', hold=.3), P(1.8, 'cae'),
   L('prospero', '...Se me ha caído la regadera.', 'normal', {'sash': True, 'wide': True}, k='regadera', hold=.5),
   L('ramiro', 'Tampoco es.', 'normal', {}, k='tampoco', hold=.5), P(2.0, 'mira'),
   L('tequila', 'Yo estaba en la escalera, colgando el neón. No me moví.', 'lento', TQ, k='nomemovi'),
   L('tequila', 'Un buen detective nunca mira a la escalera.', 'lento', TQH, k='escalera', hold=.7), P(1.4)]),
 # ACTO IV · BAR TEQUILA. Las seis de la tarde: se enciende el neón (rojo, de letras de mano: «TEQUILA»). Ramiro deja la maceta (un palito) en el
 #   banco y entra, como entra un espía en un bar. Dentro es de noche: lamas que cortan una luz de farola, un ventilador de techo, humo de
 #   café, un piano pequeño y una barra de madera oscura. Y en la pared, recortes del Eco de Almagre: todos sus casos. El conejo, detrás de la
 #   barra, seca un vaso.
 #   neon: el neón se enciende · entra: Ramiro empuja la puerta · dentro: el bar · recortes: la pared (una panorámica lenta) · vaso: el conejo le
 #   desliza el vaso por la barra · reloj: el reloj del bar, parado a las diez
 ('MQBAR', .8, [R('18:00', 'BAR TEQUILA', '#ff7a6a'), P(3.0, 'neon'), P(2.2, 'entra'), P(2.6, 'dentro'),
   L('tequila', 'Entró como entran los espías. Mirando las salidas.', 'lento', TQ, k='entro'),
   L('ramiro', 'Lagos. Ramiro Lagos.', 'normal', {}, k='lagos', hold=.6),
   L('tequila', 'Ya lo sé. Tequila.', 'lento', TQ, k='tequila', hold=.6), P(3.4, 'recortes'),
   L('ramiro', '...Son mis casos.', 'normal', {'wide': True}, k='miscasos'),
   L('tequila', 'Todos. Desde el primero. En Rejilla llegaban con el siete.', 'lento', TQ, k='todos'),
   L('tequila', 'Los recortaba de noche. Allí el periódico estaba prohibido.', 'lento', TQS, k='prohibido', hold=.5),
   L('ramiro', '¿Hasta el del roscón?', 'normal', {}, k='roscon'),
   L('tequila', 'Ese dos veces.', 'lento', TQH, k='dosveces', hold=.6),
   L('ramiro', '¿Por qué los míos?', 'normal', {}, k='porque'),
   L('tequila', 'En Rejilla no pasaba nada. Nunca.', 'lento', TQ, k='nopasaba'),
   L('tequila', 'Y en Almagre, cada semana, un pato se mojaba por alguien.', 'lento', TQH, k='semojaba', hold=.6),
   L('ramiro', '...Un vaso. Con gas.', 'normal', {}, k='congas', hold=.4), P(2.4, 'vaso'),
   L('tequila', 'Del estanque.', 'lento', TQ, k='estanque', hold=.5),
   L('ramiro', '...Se lo sabe todo.', 'normal', {}, k='sabetodo', hold=.5), P(1.8, 'reloj'),
   L('ramiro', 'Ese reloj está parado.', 'normal', {}, k='parado'),
   L('tequila', 'En mi bar siempre son las diez de la noche.', 'lento', TQ, k='siempre'),
   L('tequila', 'Para los que esperan el siete.', 'lento', TQH, k='esperan', hold=.7), P(1.4)]),
 # ACTO V · EL INTERROGATORIO. Las nueve de la noche. El bar está lleno: medio pueblo espera el siete aquí (Próspero, Carmen, Rosa, Alba con la
 #   fuente). Ramiro pone la maceta en la barra, debajo de la lámpara, como en un interrogatorio. El palito. El conejo baja las orejas.
 #   lampara: la maceta bajo la luz · orejas: las orejas del conejo, abajo · confiesa · agave: saca de detrás de la barra una maceta con un agave
 #   pequeño (la planta del tequila) · pincha: Ramiro la toca: pincha · bus: fuera, el siete enciende las luces
 ('MQNUEVE', .8, [R('21:00', 'BAR TEQUILA', '#ff7a6a'), P(2.6, 'lleno'),
   L('carmen', '¿Y mi esqueje?', 'normal', {}, k='miesqueje'),
   L('ramiro', 'Eso pregunto yo.', 'normal', {}, k='esopregunto', hold=.4), P(2.4, 'lampara'),
   L('ramiro', 'A las diez esto se iba a Rejilla. Era lo único vivo que tenían.', 'normal', {}, k='alasdiez', hold=.5), P(2.0, 'orejas'),
   L('tequila', 'Fui yo.', 'lento', TQS, k='fuiyo', hold=.6),
   L('tequila', 'Llevaba tres años comiendo de plástico.', 'lento', TQS, k='tresanos'),
   L('tequila', 'Lechuga de foto. Zanahoria compulsada.', 'lento', TQS, k='compulsada'),
   L('tequila', 'Y aquello estaba tierno.', 'lento', TQB, k='tierno', hold=.6),
   L('rosa', 'Eso no se devuelve. Se dice perdón.', 'normal', {}, k='perdon'),
   L('tequila', '...Perdón.', 'lento', TQS, k='perdonT', hold=.6), P(2.4, 'agave'),
   L('tequila', 'Agave. De aquí sale el tequila.', 'lento', TQ, k='agave'),
   L('tequila', 'Se riega cuando llueve. Y esta no me la como.', 'lento', TQ, k='nomelacomo', hold=.4), P(1.8, 'pincha'),
   L('ramiro', '...Pincha.', 'normal', {'wide': True}, k='pinchaR', hold=.6),
   L('tequila', 'Por eso.', 'lento', TQH, k='poreso', hold=.6),
   L('b48', 'Son las diez menos cinco. Me la llevo.', 'normal', {'lazo': True, 'sinCorbata': True}, k='mellevo', hold=.4), P(2.4, 'bus'),
   L('ramiro', 'Gracias, Tequila.', 'normal', {}, k='gracias'),
   L('tequila', 'Aquella noche el pato no cogió el siete. Se quedó en la barra.', 'lento', TQ, k='noche'),
   L('tequila', 'Como en los buenos casos.', 'lento', TQH, k='buenoscasos', hold=.5),
   L('tequila', 'Aquí siempre son las diez. Vuelva cuando quiera.', 'lento', TQH, k='vuelva', hold=.6), P(1.6)]),
 # EPÍLOGO · Ciudad Rejilla, miércoles a las seis. La planta 100. En la moqueta, el vaso con el clavel, ya un poco más mustio; al lado, la maceta
 #   nueva con el agave. Blas lo toca: pincha. La Copia pasa la barra: su letrero.
 #   cien: el plano · toca: Blas · letrero: PLANTA: DE VERDAD · PINCHA: CONSTA · RIEGO: CUANDO LLUEVA · lluvia: el ventanal
 ('MQEPI', .8, [R('6:00', 'CIUDAD REJILLA · MIÉRCOLES', '#c8d0d8', 2.4), P(3.0, 'cien'),
   L('megafonia', 'Parte de incidencias: una. Una planta. Viene con nota.', 'megafonia', {}, k='parte'),
   L('megafonia', '«Se riega cuando llueve. Firmado: Tequila.»', 'megafonia', {}, k='nota', hold=.5),
   L('blas', 'Tequila: no consta.', 'bajito', {'nombre': True}, k='noconsta'), P(2.0, 'toca'),
   L('blas', '...Pincha.', 'bajito', {'nombre': True, 'wide': True}, k='pincha', hold=.6), P(3.0, 'letrero'),
   L('megafonia', 'En Rejilla llueve siempre.', 'megafonia', {}, k='siempre'),
   L('blas', 'Pues se riega siempre.', 'bajito', {'nombre': True, 'happy': True}, k='seriega', hold=.6), P(3.0, 'lluvia'), P(1.0)]),
 # CARTEL · el neón del bar, en la noche de Almagre: «RAMIRO LAGOS VOLVERÁ» parpadea en rojo; debajo, más pequeño: «(a las diez)».
 ('MQCAR', 0, [P(12.0)]),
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
          '   PANORAMA PARA MORDISQUEAR · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena MQ* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

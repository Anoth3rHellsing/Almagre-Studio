"""Dr. No Consta · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (DN*.A, DN*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
Quién es quién en `who`: `copia` (Ramiro Copia, plastificada y compulsada, jefa de Rejilla hasta hoy), `reserva` (NUEVA: Dirección de
Reserva, la copia de la Copia: más gris, más nítida, con el sello recién puesto; solo devuelve), `megafonia` (la cinta de Rejilla: sin
retrato), `gris` (las copias grises de los vecinos de Almagre: sin retrato), `blas`, `ramiro`, `rosa`, `carmen`, `tequila`, `prospero`
(el alcalde), `tetera`.
LO QUE DICE CADA UNO:
 · LA COPIA devuelve lo que oye, pero ya no siempre: ha aprendido a preguntar («¿Por qué?», «¿A qué?») y aquí decide por primera vez
   («Yo me atasco»). Al final, su primer «Cuac» (siempre ha dicho «Cuec»).
 · LA RESERVA solo devuelve: es la Copia de antes, la que no se mojó ni preguntó nunca.
 · BLAS sigue numerando: la 444 fue «¿Adónde va?»; aquí, 445, 446 y 447.
 · LAS COPIAS GRISES hablan como la megafonía: «No consta».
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
 # PRÓLOGO · Ciudad Rejilla, jueves 18, las seis: la planta 100. La Copia en su mesa, con el clavel en su vaso y el agave al lado; encima de
 #   la mesa, la orden «Operación Tóner: copiar Almagre», sin firmar (como desde hace un mes). Blas, de pie, con su cuaderno.
 #   cien: el plano · entra: se abre el ascensor y sale DIRECCIÓN DE RESERVA: la Copia otra vez, más gris y más nítida, con el sello fresco
 #   (RESERVA · 9 FEB) · mesa: la Reserva va a la mesa y coge la orden (ya firmada: la firmó el 9, el día que Dirección estaba en Carnaval)
 #   · sello: la Reserva le pone a la Copia el sello DUPLICADO · EXPULSADA (lo mismo que le pasó a Ramiro) · llevar: la Copia coge el vaso
 #   del clavel · sale: se va por el ascensor; Blas, solo, mira el agave
 ('DNPRO', 1.0, [R('6:00', 'CIUDAD REJILLA · JUEVES', '#c8d0d8'), P(3.0, 'cien'),
   L('megafonia', 'Parte de incidencias: una.', 'megafonia', {}, k='parte'),
   L('megafonia', 'Dirección: dos.', 'megafonia', {}, k='dos', hold=.6), P(2.2, 'entra'),
   L('blas', 'Pregunta cuatrocientas cuarenta y cinco.', 'bajito', NB, k='p445'),
   L('blas', '¿Cuál es la de verdad?', 'bajito', NBW, k='cual', hold=.6),
   L('megafonia', 'Dirección de Reserva. Impresa el nueve de febrero, con Dirección de visita en Almagre.', 'megafonia', {}, k='reserva'),
   L('megafonia', 'Por si acaso.', 'megafonia', {}, k='porsiacaso'),
   L('reserva', 'Por si acaso.', 'copia', CP, k='eco1', hold=.6), P(1.6, 'mesa'),
   L('megafonia', 'Orden de servicio. Operación Tóner: copiar Almagre.', 'megafonia', {}, k='orden'),
   L('megafonia', 'Firmada el nueve de febrero. Por Dirección de Reserva.', 'megafonia', {}, k='firmada'),
   L('megafonia', 'Efecto: hoy. A las ocho.', 'megafonia', {}, k='efecto', hold=.6),
   L('copia', '...¿Por qué?', 'copia', CP, k='porque', hold=.5),
   L('reserva', '¿Por qué?', 'copia', CP, k='eco2', hold=.7),
   L('megafonia', 'No pueden constar dos Direcciones. Vale la compulsada más reciente.', 'megafonia', {}, k='regla'),
   L('megafonia', 'La otra, al archivo.', 'megafonia', {}, k='archivo', hold=.5), P(1.4, 'sello'),
   L('reserva', 'Duplicado. Expulsada.', 'copia', CP, k='expulsada', hold=.7), P(1.2),
   L('blas', 'Cuatrocientas cuarenta y seis. ¿Se puede llevar el clavel?', 'bajito', NB, k='p446'),
   L('megafonia', 'El clavel no consta.', 'megafonia', {}, k='noconsta', hold=.5), P(1.2, 'llevar'),
   L('blas', '...Entonces es suyo.', 'bajito', NBS, k='suyo', hold=.8), P(2.6, 'sale'), P(.8)]),
 # TÍTULOS · negro; la barra de luz de una fotocopiadora barre la pantalla y deja el título, como en «Desde Rejilla con amor»
 ('DNTTL', 0, [P(10.0)]),
 # ACTO I · VECINOS GRISES. Almagre, la Plaza Mayor, jueves, las ocho: sol. Carmen monta su puesto de flores; Rosa pasa con el pan.
 #   plaza: el plano · haz: por encima de los tejados, desde Rejilla, una banda de luz gris barre el cielo y la plaza (el chuc-chuc del Gran
 #   Escáner) · copia1: junto al puesto, de un folio que cae, se levanta una Carmen gris, con rayas de tóner · caja: la Carmen gris mete a la
 #   de verdad en una caja de ARCHIVO · plastifica: plastifica los claveles del puesto · llega: Ramiro, con la regadera (la de la parada) ·
 #   chof: el agua: la copia gris se moja, la tinta corre y se queda en un folio arrugado · abre: Carmen sale de la caja · mas: plano
 #   general: la banda de luz pasa otra vez, y por toda la plaza se levantan vecinos grises (un alcalde, un Teo, una Rosa…)
 ('DNOCHO', .8, [R('8:00', 'ALMAGRE · JUEVES', '#ffe08a'), P(2.6, 'plaza'), P(1.8, 'haz'),
   L('carmen', '¿Has visto eso, Rosa?', 'normal', W_, k='visto'),
   L('rosa', 'Una luz. Como la de las fotocopiadoras.', 'normal', {}, k='luz', hold=.5), P(1.8, 'copia1'),
   L('gris', 'Buenos días. Este puesto no consta.', 'megafonia', {}, k='gris1'),
   L('carmen', '¿Y tú quién eres?', 'normal', W_, k='quien'),
   L('gris', 'Carmen. La de verdad. La otra, al archivo.', 'megafonia', {}, k='gris2', hold=.4), P(1.4, 'caja'),
   L('carmen', '¡Oiga! ¡Que Carmen soy yo!', 'grito', A_, k='oiga'), P(1.4, 'plastifica'),
   L('rosa', '...Ramiro.', 'bajito', W_, k='ramiro', hold=.4), P(1.6, 'llega'),
   L('gris', 'Una copia no se moja.', 'megafonia', {}, k='nosemoja'), P(.9, 'chof'),
   L('ramiro', '...Esta sí.', 'normal', {}, k='estasi', hold=.7), P(1.2, 'abre'),
   L('carmen', 'Me ha plastificado los claveles.', 'normal', S_, k='claveles', hold=.5), P(2.0, 'mas'),
   L('rosa', 'Ramiro. Hay más.', 'normal', W_, k='haymas'),
   L('ramiro', 'Viene de Rejilla.', 'normal', {}, k='rejilla'),
   L('rosa', 'Alguien ha firmado la orden.', 'bajito', S_, k='firmado', hold=.7), P(1.4)]),
 # ACTO I (b) · LA FUENTE. La plaza llena de copias grises: un alcalde gris quita la banda al de verdad, un Teo gris apaga el farol, una Rosa
 #   gris… Rosa se acuerda de la fuente nueva (la de «Las burbujas son eternas»). fuente: la fuente · abre: Rosa gira la llave a tope: el
 #   agua moja la plaza entera, y las copias grises se empapan, chorrean tinta y se quedan en folios mojados (¡CHOF!, ¡CHOF!) · aplauso: los
 #   vecinos de verdad salen de sus cajas · haz: la banda de luz pasa otra vez; de los folios secos se levantan copias nuevas, más que antes
 ('DNFUENTE', .6, [P(2.0, 'grises'),
   L('rosa', 'La fuente nueva. Con la llave a tope moja la plaza entera.', 'bajito', {}, k='fuente'),
   L('ramiro', 'Ábrela.', 'normal', {}, k='abrela', hold=.4), P(1.2, 'abre'), P(3.4, 'chof'), P(1.6, 'aplauso'),
   L('carmen', '¡Se han ido!', 'grito', H, k='ido', hold=.4), P(1.4, 'haz'), P(2.2, 'otra'),
   L('ramiro', 'Imprime más deprisa que la fuente.', 'normal', T_, k='deprisa'),
   L('rosa', 'Hay que ir a por quien firmó.', 'normal', {}, k='quien'),
   L('ramiro', 'A Rejilla no puedo entrar. Estoy expulsado.', 'normal', S_, k='expulsado', hold=.5),
   L('rosa', 'Pues busca a otro expulsado.', 'bajito', {}, k='otro', hold=.7), P(1.6)]),
 # ACTO II · EL CLUB. El Bar Tequila, a la derecha del Teatro: fuera son las nueve de la mañana; dentro, como siempre, las diez de la noche.
 #   Tequila seca un vaso detrás de la barra; el alcalde en un taburete (sigue expulsado de Rejilla: «por exceso de amabilidad»); Ramiro en el
 #   suyo. bar: el plano · entra: se abre la puerta: la Copia, con el vaso del clavel en las manos, chorreando (el agua le resbala) · papel:
 #   inserto: su ficha, DUPLICADO · EXPULSADA · vaso: Tequila le desliza un vaso por la barra; ella lo para… · devuelve: y lo devuelve
 #   deslizándolo (una copia devuelve) · rosa: entran Rosa y la Tetera · juguete: la Tetera pone en la barra la copiadora de juguete delante
 #   del espejo de bolsillo: ¡se atasca! (como en «Desde Rejilla con amor») · mira: todos miran a la Copia
 ('DNBAR', .8, [R('9:00', 'BAR TEQUILA', '#ff7a6a'), P(2.4, 'bar'),
   L('tequila', 'Aquella mañana, en mi bar, eran las diez de la noche. Como siempre.', 'lento', TQ, k='narra1'),
   L('tequila', 'Y entró la última que yo esperaba.', 'lento', TQ, k='narra2', hold=.4), P(1.8, 'entra'),
   L('copia', 'Lagos.', 'copia', CP, k='lagos', hold=.5),
   L('ramiro', '...Lagos.', 'normal', {}, k='lagos2', hold=.8), P(1.4, 'papel'),
   L('prospero', '¡Bienvenida! Aquí estamos los que no constamos.', 'normal', ALC, k='bienvenida'),
   L('tequila', 'Somos lo peor de esa ciudad.', 'lento', TQH, k='peor', hold=.6),
   L('copia', 'Me han copiado.', 'copia', CP, k='copiado', hold=.5),
   L('ramiro', 'Ya sabes lo que se siente.', 'normal', {}, k='sesiente', hold=.6),
   L('copia', '...¿Siempre duele?', 'copia', CP, k='duele', hold=.5),
   L('ramiro', 'La primera vez.', 'bajito', {}, k='primera', hold=.8), P(1.0, 'vaso'),
   L('tequila', 'Invita la casa.', 'lento', TQ, k='invita', hold=.3), P(1.8, 'devuelve'),
   L('tequila', '...Ya.', 'lento', TQS, k='ya', hold=.6), P(1.0, 'rosa'),
   L('rosa', 'Hay copias grises por todo el pueblo. Y cada vez más.', 'normal', {}, k='pueblo'),
   L('tetera', 'Las imprime el Gran Escáner. Y el escáner obedece a quien firmó.', 'tecnico', {}, k='obedece'),
   L('ramiro', 'A su copia.', 'normal', {}, k='sucopia', hold=.5), P(1.2, 'juguete'),
   L('tetera', 'Una fotocopiadora que se ve en un espejo, se atasca.', 'tecnico', {}, k='regla1'),
   L('tetera', 'Y cuando el original se atasca, sus copias se quedan en blanco.', 'tecnico', {}, k='regla2', hold=.6), P(1.4, 'mira'),
   L('copia', '...Yo soy su original.', 'copia', CP, k='original', hold=.8),
   L('ramiro', 'Tienes que atascarte.', 'bajito', {}, k='atascarte'),
   L('copia', '¿Y luego?', 'copia', CP, k='luego', hold=.4),
   L('tetera', 'Luego... no lo sé.', 'tecnico', S_, k='nolose', hold=.8), P(1.4),
   L('copia', 'Yo me atasco.', 'copia', CP, k='yomeatasco', hold=1.0), P(1.8)]),
 # ACTO III · EL TEJADO. El siete, a toda prisa, con Ramiro y la Copia sentados juntos (ella con el clavel en las rodillas); el arco del
 #   vestíbulo pita dos veces; Blas les abre la puerta del tejado. Arriba, el Gran Escáner encendido: COPIANDO ALMAGRE 64 %, y en la consola,
 #   la Reserva. siete: el autobús · arco: el arco pita (EXPULSADO · EXPULSADA) · tejado: el plano · patada: Ramiro le da una patada a la
 #   consola y la Reserva se la devuelve: Ramiro, al suelo · frente: la Copia se pone delante de la Reserva: se copian la una a la otra y se
 #   quedan quietas (ninguna ataca la primera) · espejo: Ramiro saca el espejo de bolsillo · mira: la Copia se mira: ATASCO DE PAPEL ·
 #   BANDEJA 2; la Reserva se queda en blanco; el escáner, en el 99 %: ¡PFFFT! · folios: en Almagre, las copias grises se quedan en blanco
 #   y caen como folios; las cajas de ARCHIVO se abren
 ('DNREJ', .8, [P(2.6, 'siete'),
   L('ramiro', '¿Por qué me ayudas?', 'bajito', {}, k='porque'),
   L('copia', '...¿Por qué?', 'copia', CP, k='eco5', hold=.9),
   L('copia', 'Carmen me dio un clavel.', 'copia', CP, k='clavel', hold=.5),
   L('ramiro', 'A todos nos da uno.', 'bajito', H, k='atodos', hold=.6),
   L('copia', 'Se riega cuando llueve.', 'copia', CP, k='riega', hold=.4),
   L('ramiro', 'En Rejilla llueve siempre.', 'bajito', {}, k='siempre', hold=.8), P(2.4, 'arco'),
   L('blas', 'Cuatrocientas cuarenta y siete. ¿Vienen a quedarse?', 'bajito', NB, k='p447'),
   L('ramiro', 'A atascarnos.', 'normal', {}, k='atascarnos', hold=.6), P(2.0, 'tejado'),
   L('megafonia', 'Copiando Almagre: sesenta y cuatro por ciento.', 'megafonia', {}, k='pct64', hold=.4),
   L('ramiro', 'Apaga eso.', 'normal', A_, k='apaga'),
   L('reserva', 'Apaga eso.', 'copia', CP, k='eco3', hold=.4), P(3.4, 'patada'),
   L('ramiro', 'Hace todo lo que yo hago.', 'normal', T_, k='todo', hold=.5),
   L('copia', 'Lo que hacía yo.', 'copia', CP, k='hacia', hold=.6), P(3.2, 'frente'),
   L('megafonia', 'Ochenta y ocho por ciento.', 'megafonia', {}, k='pct88', hold=.4),
   L('ramiro', '¿Lista?', 'bajito', {}, k='lista'),
   L('copia', '...No.', 'copia', CP, k='no', hold=.5),
   L('ramiro', 'Yo tampoco.', 'bajito', {}, k='tampoco', hold=.7), P(1.4, 'espejo'), P(3.6, 'mira'),
   L('megafonia', 'Noventa y nueve... Atasco de papel. Bandeja dos.', 'megafonia', {}, k='pct99', hold=.6), P(1.6, 'folios'),
   L('tequila', 'Aquel jueves llovieron folios en Almagre.', 'lento', TQ, k='narra3'),
   L('tequila', 'En blanco. Todos.', 'lento', TQ, k='narra4', hold=.8), P(1.2)]),
 # ACTO IV · YA ESTÁ. El tejado, después: la Copia, atascada, tartamudea (una copia de la copia de la copia… «Cuec, cuec, cuec»); la Reserva
 #   es una cartulina en blanco. Ramiro tapa el espejo con su sombrero. tapa: el sombrero · vuelve: la Copia se queda quieta y vuelve en sí
 ('DNYA', .6, [P(3.0, 'atasco'), L('ramiro', 'Ya está.', 'bajito', {}, k='yaesta', hold=.6), P(1.0, 'tapa'),
   L('copia', '...Ya está.', 'copia', CP, k='eco4', hold=.9), P(1.6, 'vuelve'),
   L('copia', '...Cuac.', 'copia', CP, k='cuac', hold=.8),
   L('ramiro', 'Casi.', 'normal', H, k='casi', hold=.9), P(1.8)]),
 # EPÍLOGO · Ciudad Rejilla, viernes 19, las seis: la planta 100. La Copia otra vez en su mesa, con el clavel y el agave; en la bandeja, la
 #   Reserva, en blanco. La orden, otra vez sin firmar: la firma era de la Reserva y se ha quedado en blanco con ella. Blas, con su cuaderno.
 #   cien: el plano · tacha: la Copia coge el boli de su esquina, tacha «copiar Almagre» y escribe; inserto de la orden: «COPIAR ALMAGRE:
 #   LAS TORRIJAS» · firma: firma · ventanal: el ventanal, con la lluvia
 ('DNEPI', .8, [R('6:00', 'CIUDAD REJILLA · VIERNES', '#c8d0d8', 2.4), P(3.0, 'cien'),
   L('megafonia', 'Parte de incidencias: ninguna. Dirección: una.', 'megafonia', {}, k='parte'),
   L('blas', 'Cuatrocientas cuarenta y ocho. ¿Y la orden?', 'bajito', NB, k='p448', hold=.5), P(2.6, 'tacha'),
   L('megafonia', 'Orden de servicio. Operación Tóner: copiar Almagre.', 'megafonia', {}, k='orden'),
   L('megafonia', '...Las torrijas.', 'megafonia', {}, k='torrijas', hold=.6), P(1.0, 'firma'),
   L('megafonia', 'Firmado: Dirección.', 'megafonia', {}, k='firmado', hold=.5),
   L('blas', '...¿Eso es una orden?', 'bajito', NBW, k='esorden'),
   L('copia', 'Es una receta.', 'copia', CP, k='receta', hold=1.0), P(2.6, 'ventanal'), P(.8)]),
 # CARTEL · la fachada del Bar Tequila, de noche: el neón cambia a «RAMIRO LAGOS VOLVERÁ», y debajo, más pequeño, «(con copia)»
 ('DNCAR', 0, [P(12.0)]),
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
          '   DR. NO CONSTA · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena DN* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

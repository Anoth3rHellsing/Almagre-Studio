"""Un pato nunca es suficiente · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (CV*.A, CV*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: CVESP.espejo es el segundo en que empieza el número del espejo; CVHOR.amenazaE, cuando se cierra la caja de «Yo no soy una amenaza.».
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
Quién es quién en `who`: `copia` (Ramiro Copia, plastificada y compulsada), `prospero` (Don Próspero Copete, el alcalde: con su banda),
`octavo` (Piloto, la llama piloto del horno de Brasa y Bruma: habla crepitando), `b48` (Alba, con su lazo y sin corbata), `blas`
(con su nombre en la pegatina), `megafonia` (la cinta de Rejilla: sin retrato), y los vecinos (`anselmo`, `carmen`, `pipa`).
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
 # PRÓLOGO · Ciudad Rejilla, la planta 100, lunes por la noche. La Copia, de pie ante el ventanal. Sobre la mesa, la orden sin firmar
 #   («OPERACIÓN TÓNER · COPIAR ALMAGRE»). La megafonía repasa lo pendiente: solo queda una palabra. Blas, que ha subido a preguntar.
 #   cien: el plano · mira: la Copia mira la orden y luego, por el ventanal, unas luces muy lejos · tac: tac, tac, tac, al ascensor ·
 #   bus: abajo, en la calle, el siete: en el letrero, ALMAGRE. Se va
 ('CVPRO', 1.0, [R('23:00', 'CIUDAD REJILLA · LUNES 8 DE FEBRERO', '#c8d0d8'), P(3.2, 'cien'),
   L('megafonia', 'Parte de incidencias. Ninguna. Asuntos pendientes: uno.', 'megafonia', {}, k='parte'),
   L('megafonia', 'Asunto: «Volveré». Fecha: sin fecha.', 'megafonia', {}, k='asunto', hold=.6), P(2.4, 'mira'),
   L('blas', 'Pregunta cuatrocientas doce. ¿Adónde?', 'bajito', NB, k='adonde', hold=.4),
   L('copia', 'Volveré.', 'copia', CP, k='volvere', hold=.7), P(3.0, 'tac'), P(3.4, 'bus'),
   L('megafonia', 'Dirección ha salido. Volverá.', 'megafonia', {}, k='hasalido', hold=.8), P(1.0)]),
 ('CVTTL', 0, [P(10.0)]),
 # ACTO I · LA PLAZA MAYOR DE ALMAGRE, Martes de Carnaval, a las diez. Guirnaldas, confeti, farolillos. Todo el pueblo va disfrazado, y medio
 #   pueblo, de Ramiro: Madame Dúplex vende fedoras de cartón en su puesto («DISFRACES · COPIAS AL MOMENTO»). Don Próspero, el alcalde, da el
 #   bando desde el tablado. Ramiro, de Ramiro, no está contento.
 #   plaza: general · ramiros: barrido por los vecinos con fedora de cartón y pico de papel · bus: el siete para en la plaza; se abre la puerta:
 #   tac, tac, tac: la Copia · aplauso: los vecinos la aplauden: «el mejor disfraz» · quieta: la Copia, quieta en medio de la plaza; el confeti le resbala
 ('CVPLZ', .8, [R('10:00', 'ALMAGRE · MARTES DE CARNAVAL', '#ffe08a'), P(3.2, 'plaza'),
   L('prospero', '¡Vecinos! ¡Martes de Carnaval! Hoy nadie pregunta quién va debajo.', 'normal', ALC, k='bando'),
   L('prospero', 'A las seis, concurso de disfraces. Y después... ¡fuera caretas!', 'normal', ALC, k='alasseis', hold=.5), P(2.6, 'ramiros'),
   L('lina', 'Catorce, jefe.', 'normal', {}, k='catorce', hold=.3), L('ramiro', '¿Catorce qué?', 'normal', {}, k='que', hold=.3),
   L('lina', 'Catorce Ramiros. Quince con usted.', 'normal', H, k='quince', hold=.5),
   L('duplex', 'Fedoras de cartón, queridos. Copias al momento.', 'normal', H, k='fedoras'),
   L('fermin', '¡Cu-cuac!', 'normal', H, k='cucuac', hold=.3), L('ramiro', 'Yo no hago así.', 'normal', {}, k='noasi', hold=.3),
   L('rosa', 'Haces exactamente así, Lagos.', 'normal', H, k='exacto', hold=.6), P(3.0, 'bus'),
   L('lina', '...Dieciséis.', 'bajito', W_, k='dieciseis', hold=.6),
   L('anselmo', '¡Mira ese! ¡Si lleva hasta el plástico!', 'normal', H, k='plastico'), L('carmen', '¡Qué bien hecho!', 'normal', H, k='bienhecho', hold=.3), P(2.0, 'aplauso'),
   L('b48', 'Jefe. Eso no es un disfraz.', 'bajito', ALW, k='nodisfraz', hold=.5), L('ramiro', '...Cuac.', 'bajito', {}, k='cuac', hold=.6),
   L('lina', '¡Alcalde! ¡Es la de verdad! ¡Échela!', 'prisa', A_, k='echela'),
   L('prospero', '¿Por qué? Va de Ramiro. Como media plaza.', 'normal', AL_, k='mediaplaza'),
   L('prospero', 'Y hoy no se pregunta, señorita.', 'normal', ALC, k='nosepregunta', hold=.6), P(2.4, 'quieta'), P(.8)]),
 # ACTO I · LA TERRAZA de la plaza, a las once. La mesa de A.L.M.A.: Ramiro, Rosa, Lina, Alba, Madame Dúplex (ha dejado el puesto), la Tetera.
 #   Al fondo, en medio de la plaza, la Copia sigue donde estaba. Llega Teo, de la cocina, con un farol de latón: dentro, Piloto.
 #   terraza: el plano · farol: Teo y el farol; la llamita azul abre los ojos
 ('CVCON', .6, [P(2.6, 'terraza'),
   L('lina', 'Viene a copiar Almagre. Operación Tóner.', 'prisa', A_, k='viene'),
   L('duplex', 'No, querida. La orden sigue sin firmar.', 'normal', {}, k='sinfirmar'),
   L('lina', '¿Entonces a qué viene?', 'prisa', W_, k='aque', hold=.3),
   L('duplex', 'Hace todo lo que él ya ha hecho. Y él fue a su casa.', 'normal', {}, k='fue', hold=.5),
   L('rosa', '...Viene a devolver la visita.', 'bajito', W_, k='visita', hold=.9),
   L('tetera', 'Tengo la goma.', 'normal', H, k='goma', hold=.3), L('duplex', 'Lleva funda, querida.', 'normal', {}, k='funda', hold=.3),
   L('tetera', 'Ya. Ya lo sé.', 'bajito', S_, k='yalose', hold=.5), P(2.4, 'farol'),
   L('teo', 'Calor, Lagos. El plástico no lo aguanta.', 'normal', {}, k='calor'), L('octavo', '...¿Enciendo?', 'fuego', H, k='enciendo', hold=.5),
   L('ramiro', 'Por si acaso.', 'normal', {}, k='porsiacaso', hold=.5),
   L('rosa', '¿Por si acaso qué? Lleva una hora ahí. Le han tirado confeti.', 'normal', {}, k='unahora'),
   L('rosa', 'Y no ha hecho nada.', 'bajito', {}, k='nada', hold=.4), L('ramiro', 'Todavía.', 'normal', {}, k='todavia', hold=.9), P(1.2)]),
 # ACTO II · EL ESPEJO. En medio de la plaza, a las once y media. Ramiro llega con el farol en el ala y se planta a dos metros. Lo que ve la
 #   Copia (su visión: gris, con letreros): «ORIGINAL: LOCALIZADO». Los vecinos hacen corro: creen que es un número de Carnaval.
 #   frente: llega y se planta · guardia: Ramiro, en guardia de cuac-fu · scan1: la barra del escáner la recorre: en guardia ·
 #   amaga: Ramiro levanta el ala para pegar; la barra; ella la levanta igual. Él se queda quieto · espejo: EL NÚMERO DEL ESPEJO («Sopa de ganso»):
 #   baja el ala, la baja; un saltito, un saltito; una vuelta, una vuelta; se asoma por un lado, se asoma; el corro se ríe ·
 #   recuerdo: tres viñetas grises del duelo de la copistería (el canto de ala, la patada, la grulla) y en cada una: «PRIMERO: ORIGINAL» ·
 #   baja: Ramiro baja el ala del todo y deja el farol en el suelo; ella baja la suya
 ('CVESP', .8, [R('11:30', 'EN MEDIO DE LA PLAZA', '#ffe08a'), P(3.2, 'frente'), P(2.6, 'guardia'), P(2.4, 'scan1'),
   L('anselmo', '¡Los dos Ramiros! ¡Número de Carnaval!', 'normal', H, k='numero'), L('pipa', '¡Dale, Ramiro!', 'grito', H, k='dale', hold=.3), P(3.0, 'amaga'),
   P(7.2, 'espejo'), P(5.0, 'recuerdo'),
   L('ramiro', '...Pegué yo primero.', 'bajito', S_, k='primero', hold=.8),
   L('duplex', 'Las tres veces, querido.', 'normal', {}, k='tresveces', hold=.4),
   L('duplex', 'En el tejado atacó porque se lo mandé yo.', 'bajito', BK, k='tejado'),
   L('duplex', 'Desde entonces no ha pegado a nadie. Devuelve.', 'bajito', BK, k='devuelve', hold=.8),
   L('octavo', '...¿Ya?', 'fuego', H, k='ya', hold=.4), L('ramiro', 'No.', 'normal', {}, k='no', hold=.5), P(2.8, 'baja'),
   L('lina', 'Jefe. ¿Y ahora qué hace?', 'bajito', W_, k='yahora', hold=.3),
   L('rosa', 'Pues dale otra cosa que devolver.', 'normal', H, k='otracosa', hold=.8), P(.8)]),
 # ACTO II · DEVUELVE. La plaza, a las doce. Ramiro prueba.
 #   sombrero: se quita el sombrero para saludar; la barra; el pato impreso se queda sin sombrero («¡Oooh!») · bunuelo: Rosa trae una bandeja;
 #   Ramiro pone un buñuelo en un plato delante de la Copia; ella lo empuja de vuelta con la esquina (tac). Otra vez. De vuelta · mira: Ramiro
 #   mira a Rosa · acepta: el buñuelo se queda donde está
 ('CVDEV', .6, [P(3.0, 'sombrero'),
   L('ramiro', 'Buenos días.', 'normal', {}, k='buenos', hold=.4), L('copia', 'Buenos días.', 'copia', CP, k='buenosC', hold=.5),
   L('ramiro', '¿A qué has venido?', 'normal', {}, k='venido', hold=.4), L('copia', '¿A qué has venido?', 'copia', CP, k='venidoC', hold=.5),
   L('lina', 'Las preguntas las devuelve, jefe. Lo descubrió Blas.', 'normal', {}, k='blas', hold=.4), P(5.4, 'bunuelo'),
   L('fermin', 'Lo de-devuelve.', 'bajito', W_, k='lodevuelve', hold=.3), L('duplex', 'Es que devuelve, querido.', 'normal', {}, k='esque', hold=.4),
   L('rosa', 'Eso no se devuelve. Se dice gracias.', 'normal', {}, k='sedice', hold=.5), P(1.8, 'mira'),
   L('ramiro', '...Gracias, Rosa.', 'bajito', {}, k='gracias', hold=.6), L('rosa', '...Has tardado, Lagos.', 'bajito', B_, k='tardado', hold=.6),
   L('copia', 'Gracias, Rosa.', 'copia', CP, k='graciasC', hold=.6), P(2.4, 'acepta'),
   L('rosa', 'No le preguntes. Cuéntale.', 'normal', {}, k='cuentale', hold=.3), L('ramiro', '¿El qué?', 'normal', {}, k='elque', hold=.3),
   L('rosa', 'Lo que sea. Habla.', 'normal', H, k='habla', hold=.4),
   L('ramiro', '...Cuac.', 'bajito', {}, k='cuac', hold=.4), L('copia', 'Cuec.', 'copia', CP, k='cuec', hold=.4),
   L('rosa', 'Con palabras, Lagos.', 'normal', {}, k='palabras', hold=.8), P(.8)]),
 # ACTO II · EL PASEO. Por la tarde. Ramiro, que no habla, hace de guía. Ella, a su lado: tac, tac, tac. Lo que ve la Copia va saliendo en
 #   sus letreros: busca amenazas y no encuentra ninguna.
 #   calle: los dos, andando · reloj: la torre del reloj (su letrero: RELOJ: ATRASA 4 MIN) · estanque: la orilla · chof: Ramiro se tira ·
 #   entra: ella entra: tac, chof. No pasa nada: los patos del estanque nadan a su alrededor (AGUA: SIN EFECTO · AMENAZA: NO CONSTA) ·
 #   banco: un banco al sol: él se sienta; ella no se dobla: se apoya en el respaldo (tac) · nada: un plano largo y quieto: la charanga, lejos;
 #   una paloma; su letrero cuenta: INCIDENCIAS: 0 … 0 … 0
 ('CVPAS', .8, [R('15:00', 'ALMAGRE · POR LA TARDE', '#ffe08a'), P(3.0, 'calle'),
   L('ramiro', 'Esto es Almagre.', 'normal', {}, k='almagre', hold=.4), L('copia', 'Esto es Almagre.', 'copia', CP, k='almagreC', hold=.5), P(2.6, 'reloj'),
   L('ramiro', 'El reloj atrasa.', 'normal', {}, k='atrasa', hold=.3), L('copia', 'El reloj atrasa.', 'copia', CP, k='atrasaC', hold=.4),
   L('ramiro', 'Nadie lo arregla.', 'normal', {}, k='nadie', hold=.4), L('copia', '...Nadie lo arregla.', 'copia', CP, k='nadieC', hold=.7), P(2.8, 'estanque'),
   L('ramiro', 'El estanque. Aquí se moja uno.', 'normal', {}, k='semoja', hold=.3), P(2.2, 'chof'),
   L('copia', 'Una copia no se moja.', 'copia', CP, k='nosemoja', hold=.5), L('ramiro', 'Ya. Tú entra.', 'normal', {}, k='entra2', hold=.3), P(4.2, 'entra'),
   P(3.0, 'banco'),
   L('ramiro', 'Aquí no pasa nada.', 'normal', {}, k='nopasa', hold=.5), L('copia', 'Aquí no pasa nada.', 'copia', CP, k='nopasaC', hold=.6), P(5.6, 'nada'),
   L('ramiro', 'Es lo mejor que tiene.', 'bajito', {}, k='lomejor', hold=.5), L('copia', '...Es lo mejor que tiene.', 'copia', CP, k='lomejorC', hold=.8),
   L('lina', '¿Lo dice o lo copia?', 'bajito', {}, k='lodice', hold=.3), L('b48', 'Lo dice despacio.', 'bajito', ALH, k='despacio', hold=.9), P(1.0)]),
 # ACTO II · BRASA Y BRUMA, la cocina, a media tarde. Rosa hace torrijas con el pan de ayer. En el horno, detrás de su ventanita, Piloto.
 #   El calor del horno le levanta la esquina a la Copia: Ramiro lo sabía. Teo también.
 #   cocina: el plano · masa: Rosa enseña un tarro: su masa madre, que burbujea · calor: el horno: la esquina se le despega: ¡tic! ·
 #   aprieta: Ramiro mira la esquina; se acerca; levanta el ala… y se la aprieta contra la cartulina: plop · letrero: la visión de la Copia:
 #   ESQUINA: SELLADA · POR: ORIGINAL · MOTIVO: NO CONSTA
 ('CVHOR', .8, [R('16:30', 'BRASA Y BRUMA', '#ffe08a'), P(2.8, 'cocina'),
   L('rosa', 'Pan de ayer. Duro como una piedra.', 'normal', {}, k='pan'), L('rosa', 'En Rejilla lo plastificaríais.', 'normal', {}, k='plastificar', hold=.4),
   L('rosa', 'Aquí hacemos torrijas.', 'normal', H, k='torrijas', hold=.4), L('copia', 'Hacemos torrijas.', 'copia', CP, k='torrijasC', hold=.6), P(2.4, 'masa'),
   L('rosa', 'Y esta es mi masa madre. Tiene noventa años.', 'normal', H, k='masa1'),
   L('rosa', 'Nadie la ha guardado en plástico. Se le da de comer.', 'normal', {}, k='masa2', hold=.4),
   L('ramiro', 'Todos los días.', 'normal', {}, k='todos', hold=.4), L('copia', 'Todos los días.', 'copia', CP, k='todosC', hold=.7), P(3.2, 'calor'),
   L('octavo', '...La esquina.', 'fuego', W_, k='esquina', hold=.3), L('teo', 'Ahora, Lagos. Un tirón y se acabó.', 'bajito', {}, k='tiron', hold=.6), P(4.0, 'aprieta'),
   L('ramiro', 'Hoy no.', 'normal', {}, k='hoyno', hold=.7), P(3.0, 'letrero'),
   L('ramiro', 'Te pegué yo primero.', 'normal', {}, k='tepegue', hold=.4), L('copia', 'Te pegué yo primero.', 'copia', CP, k='tepegueC', hold=.5),
   L('ramiro', 'Lo siento.', 'bajito', S_, k='losiento', hold=.5), L('copia', '...Lo siento.', 'copia', CP, k='losientoC', hold=.8),
   L('ramiro', 'Yo no soy una amenaza.', 'normal', {}, k='amenaza', hold=.6), L('copia', 'Yo no soy una amenaza.', 'copia', CP, k='amenazaC', hold=1.0),
   L('teo', '¿Lo dice ella o lo repite?', 'bajito', {}, k='repite', hold=.3), L('duplex', 'Hoy, querido, es lo mismo.', 'normal', H, k='lomismo', hold=.9), P(1.0)]),
 # ACTO III · EL CONCURSO. La plaza, a las seis, con el sol bajo. En el tablado, en fila, dieciséis Ramiros. Severino, de jurado, con su lupa.
 #   Y después, lo que manda la tradición: fuera caretas.
 #   tablado: la fila · tercero: el tercer premio es para el de verdad · premio: el primero: aplauso · fuera: todos se quitan la fedora de
 #   cartón (Fermín, Tito, Anselmo…); a la Copia le pasa la barra: el pato impreso se queda sin sombrero, y sigue siendo un pato gris bajo un
 #   plástico. Silencio · silencio: la plaza da un paso atrás; lo que ve la Copia: en cada cara, MIEDO · paso: Ramiro se pone a su lado (a su
 #   lado, no delante) y se quita el sombrero · duda: nadie se mueve · clavel: Carmen sube con un clavel; se lo sujeta bajo el celo, junto al
 #   boli; el aplauso crece hasta ser toda la plaza (su letrero: APLAUSO · DESTINATARIO: COPIA · PRECEDENTE: NO CONSTA)
 ('CVCNC', .8, [R('18:00', 'PLAZA MAYOR · CONCURSO DE DISFRACES', '#ffe08a'), P(3.2, 'tablado'),
   L('severino', 'Pico. Sombrero. Gabardina. Doy fe: son dieciséis.', 'lento', {}, k='doyfe'),
   L('prospero', '¡Tercer premio! ¡Ramiro Lagos!', 'grito', ALC, k='tercer', hold=.3), P(1.8, 'tercero'),
   L('lina', '¡Jefe! ¡Es usted!', 'prisa', W_, k='esusted', hold=.3), L('rosa', 'Te sale regular, Lagos.', 'normal', H, k='regular', hold=.5),
   L('prospero', '¡Segundo premio! ¡Fermín!', 'grito', ALC, k='segundo', hold=.3), L('fermin', '¡Cu-cuac!', 'normal', H, k='cucuac', hold=.4),
   L('prospero', '¡Y el primero, al mejor disfraz... el de plástico!', 'grito', ALC, k='primero', hold=.3), P(2.8, 'premio'),
   L('prospero', '¡Y ahora, vecinos... fuera caretas!', 'grito', ALC, k='fuera2', hold=.3), P(4.0, 'fuera'),
   L('pipa', 'Papá. Ese no se lo quita.', 'bajito', W_, k='noselo', hold=.4), L('pipa', 'Es que no es un disfraz.', 'bajito', W_, k='noes', hold=.6), P(2.8, 'silencio'),
   L('anselmo', '¡Es la de Rejilla! ¡La que lo plastifica todo!', 'prisa', W_, k='ladeRejilla'),
   L('prospero', 'Señora. Ahora sí se pregunta. ¿Usted quién es?', 'normal', AL_, k='quienes', hold=.4),
   L('copia', '¿Usted quién es?', 'copia', CP, k='quienesC', hold=.7), P(2.6, 'paso'),
   L('ramiro', 'Es mi copia.', 'normal', {}, k='micopia', hold=.5), L('ramiro', 'Ha venido de visita.', 'normal', {}, k='devisita', hold=.5),
   L('ramiro', 'No ha pegado a nadie. Yo sí.', 'normal', S_, k='yosi', hold=.6), L('ramiro', 'Hoy cena aquí.', 'normal', {}, k='cena', hold=.9), P(2.0, 'duda'),
   L('prospero', 'A mí me echaron de su casa por amable, señora.', 'normal', AL_, k='amable'),
   L('prospero', 'En la mía no se echa a nadie.', 'normal', ALC, k='lamia', hold=.6),
   L('severino', 'El premio es al mejor Ramiro. No pone que haya de ser disfraz.', 'lento', {}, k='nopone'),
   L('severino', 'Doy fe. ...Y esta vez me gusta.', 'lento', H, k='megusta', hold=.6), P(3.4, 'clavel'),
   L('copia', 'Gracias, Rosa.', 'copia', CP, k='graciasRosa', hold=.4), L('carmen', 'Carmen, hija. Soy Carmen.', 'normal', H, k='carmen', hold=.4), P(1.6, 'piensa'),
   L('copia', '...Gracias, Carmen.', 'copia', CP, k='graciasCarmen', hold=.8),
   L('duplex', 'Eso no lo ha copiado.', 'bajito', BK, k='nocopiado', hold=1.0), P(1.0)]),
 # ACTO III · LA PARADA DEL SIETE, en la plaza, a las diez de la noche. Farolillos. El autobús espera con la puerta abierta.
 #   parada: el plano · elige: Ramiro la ha invitado; a la Copia le pasa la barra una vez, despacio, y no cambia nada · sube: tac, tac: sube;
 #   en la puerta se vuelve · sale: el siete se va
 ('CVPAR', .8, [R('22:00', 'LA PARADA DEL SIETE', '#c9b6ff'), P(3.0, 'parada'),
   L('rosa', 'Mañana es Miércoles de Ceniza. Se acaba el Carnaval.', 'normal', {}, k='ceniza'),
   L('rosa', 'No lo guardamos. Vuelve solo. Todos los años.', 'normal', H, k='vuelvesolo', hold=.6),
   L('ramiro', 'Vuelve cuando quieras.', 'normal', {}, k='cuandoquieras', hold=.5), P(2.8, 'elige'),
   L('copia', 'Volveré.', 'copia', CP, k='volvere', hold=.9),
   L('duplex', 'Eso no se lo ha dicho usted hoy.', 'normal', W_, k='hoy'), L('ramiro', 'Lo dije hace tres semanas.', 'normal', {}, k='semanas', hold=.4),
   L('duplex', 'Entonces lo ha elegido.', 'bajito', BK, k='elegido', hold=.9), P(2.6, 'sube'),
   L('copia', '...Cuec.', 'copia', CP, k='cuec', hold=.6), L('ramiro', 'Cuec.', 'normal', {}, k='cuecR', hold=.7),
   L('lina', 'Jefe. Lo ha dicho mal.', 'bajito', W_, k='mal', hold=.3), L('ramiro', 'Lo he dicho como ella.', 'normal', {}, k='comoella', hold=.7), P(3.4, 'sale'),
   L('lina', '¿Y la orden? ¿Copiar Almagre?', 'normal', {}, k='orden', hold=.3),
   L('ramiro', 'No ha venido a copiarnos. Ha venido a mirar.', 'normal', {}, k='mirar', hold=.6),
   L('rosa', 'Has hablado más hoy que en todo el invierno.', 'normal', H, k='invierno'), L('ramiro', '...Cuac.', 'bajito', {}, k='cuac', hold=.4),
   L('rosa', 'Ya está. Ya ha vuelto.', 'normal', H, k='havuelto', hold=1.0), P(1.2)]),
 # EPÍLOGO · la planta 100, pasada la medianoche. Sobre la mesa, la orden, sin firmar. Al lado, un vaso de agua con el clavel. Sin plástico.
 #   cien: el plano de la mesa · no: Blas señala la plastificadora de tarjetas; la Copia mira el clavel; la barra no pasa
 ('CVEPI', .8, [R('0:30', 'CIUDAD REJILLA · MIÉRCOLES DE CENIZA', '#c8d0d8'), P(3.4, 'cien'),
   L('megafonia', 'Parte de incidencias. Ninguna. Última palabra registrada: «Gracias».', 'megafonia', {}, k='parte', hold=.6),
   L('blas', '¿Lo plastifico?', 'bajito', NB, k='plastifico', hold=.4), P(3.0, 'no'),
   L('blas', 'Mañana estará mustio.', 'bajito', NBS, k='mustio', hold=.4), L('copia', 'Sí.', 'copia', CP, k='si', hold=.8),
   L('blas', '...¿Por qué?', 'bajito', NBW, k='porque', hold=.4), L('copia', 'Hacemos torrijas.', 'copia', CP, k='torrijas', hold=.9),
   L('blas', '¿Qué es una torrija?', 'bajito', NBW, k='quees', hold=.4), L('megafonia', 'No consta.', 'megafonia', {}, k='noconsta', hold=1.0), P(1.2)]),
 # CARTEL · sobre el confeti del suelo, dos fedoras: la de Ramiro y una de cartón; entre las dos, el clavel. «RAMIRO LAGOS VOLVERÁ». Y a boli: «(los dos)».
 ('CVCAR', 0, [P(12.0)]),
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
          '   UN PATO NUNCA ES SUFICIENTE · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena CV* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

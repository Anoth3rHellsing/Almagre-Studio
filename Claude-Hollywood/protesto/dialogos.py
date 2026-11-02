"""¡Protesto! · el guion hablado → src/06_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (Q*.A, Q*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/06_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: QPRT.protesto es el segundo en que Ramiro grita; QPRT.protestoE, cuando se acaba su caja.
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'miedo': 24, 'juez': 15, 'fiscal': 21, 'cosquillas': 28, 'susurro': 15}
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
def R(big, small, col='#ffe08a', dur=4.0): return ('R', big, small, col, dur)
RAM = {'spy': True}
SCENES = [
 ('QPRO', 1.6, [
   L('junta', 'Almagre va a juzgar a Mijares.', 'lento'), L('junta', 'No tienen juzgado.', 'lento'), L('junta', 'Lo están construyendo.', 'lento'),
   L('junta', 'Mijares sabe demasiado.', 'lento'), L('junta', 'Una condenada no es testigo de nada.', 'lento', k='condenada'), L('junta', '¿Y el juez?', 'lento'),
   L('junta', 'Lo piden de fuera. De Rejilla.', 'lento'), L('junta', '...Perfecto.', 'lento', hold=.6), L('junta', 'Envíen a Trizas.', 'lento', k='trizas', hold=.5),
   P(1.2, 'rrr'), P(3.0, 'cajon'), P(1.6)]),
 ('QTTL', 0, [P(12.0)]),
 ('QPZA', 1.2, [R('10:00', 'LUNES 2 · PLAZA MAYOR'),
   L('prospero', '¡Vecinos de Almagre!', 'prisa', {'happy': True}, k='pros'), L('prospero', 'El lunes que viene, Almagre celebra su primer juicio.', 'prisa', {'happy': True}),
   P(1.4, 'murmullo'), L('lola', '¿Su primer qué?', 'prisa', {'wide': True}), L('hortensia', '¿Y los otros villanos? ¿No hubo juicio?', 'normal'),
   L('severino', 'Los expedientes, señora.', 'normal', {'card': True}, k='expedientes'), P(12.6, 'montaje'),
   L('severino', 'Doy fe de que nunca hemos tenido un juicio.', 'lento', {'card': True}, k='doyfe'),
   L('beige', 'A mí me resolvieron de una patada.', 'normal', {'happy': True}, k='beige'),
   L('severino', 'La Carta de Almagre, de mil ochocientos ochenta y siete.', 'normal', {'card': True}, k='carta'),
   L('severino', 'Artículo primero: todo vecino es dueño de su conciencia.', 'normal', {'card': True}, k='art1'),
   L('severino', 'Ningún patrón, oficio ni compañía puede ordenarle lo que su conciencia rechaza.', 'normal', {'card': True}),
   L('severino', 'Artículo doce: a falta de letrados, cualquier vecino puede defender a otro.', 'normal', {'card': True}, k='art12'),
   L('tetera', '¿Y el juez, cielo?', 'normal', {}, k='juez'), L('severino', 'El reglamento pide un juez que no conozca a nadie del pueblo.', 'normal', {'card': True}),
   L('clemencia', 'En Almagre nos conocemos todos.', 'normal', {'happy': True}), L('severino', '...Pues de Rejilla.', 'lento', {}, k='rejilla', hold=.6), P(1.2, 'murmullo2'),
   L('prospero', 'Almagre siempre ha tenido juicio.', 'prisa', {'happy': True}, k='sala'), L('prospero', 'Lo que no tenía era sala.', 'prisa', {'happy': True}),
   L('prospero', '¡Tres días!', 'grito', {'happy': True}, k='tres', hold=.6), P(1.2)]),
 ('QOBR', .6, [R('MARTES', 'LA OBRA · DÍA 1', '#ffd8a0', 3.2),
   L('beige', 'Los bancos, por orden de llegada.', 'normal', {'happy': True}, k='beige'), L('duplex', 'Sillas. Por triplicado.', 'normal', {'happy': True}, k='duplex'),
   L('secamanos', 'Barniz seco. ¡Fuuu!', 'normal', {'happy': True}, k='baron'), M('dia2'), R('MIÉRCOLES', 'LA OBRA · DÍA 2', '#ffd8a0', 3.2),
   L('tempano', 'Veintiún grados. Para que nadie se acalore.', 'normal', {'happy': True}, k='tempano'),
   L('tarifa', 'Entrada del público: gratis.', 'normal', {}, k='tarifa'), L('tarifa', '...Por esta vez.', 'normal', {}, hold=.4),
   M('dia3'), R('JUEVES', 'LA OBRA · DÍA 3', '#ffd8a0', 3.2),
   L('botones', '¡El timbre del ujier! ¡Funciona!', 'prisa', {'happy': True}, k='timbre'), P(2.6, 'hilo'), L('botones', '...Casi.', 'normal', {}),
   L('caudal', 'Las pruebas, conmigo.', 'lento', {'happy': True}, k='caudal'), L('caudal', 'Nadie las toca.', 'lento', {}),
   L('prospero', '¡La sala de plenos de Almagre!', 'prisa', {'happy': True}, k='cartel'), L('severino', 'La ele está torcida.', 'normal', {}), L('prospero', 'Es de estilo.', 'normal', {'happy': True}, hold=.6), P(1.0)]),
 ('QBUS', 1.0, [R('18:00', 'PLAZA MAYOR · DOMINGO 8', '#ffc890'), P(3.6, 'bus'),
   L('lola', 'Es de Rejilla...', 'bajito', {}, k='baja'), L('hortensia', 'Viene a por la jefa.', 'bajito', {}),
   L('fiel', 'Su Señoría Fiel. Báscula de correos.', 'juez', {}, k='fiel'), L('fiel', 'Yo no soy de nadie.', 'juez', {}), L('fiel', 'Yo peso.', 'juez', {}, hold=.8),
   P(1.0, 'trizas'), L('fermin', '¡Bienvenido a Almagre, señor!', 'prisa', {'happy': True}, k='folleto'), P(1.6, 'tritura'),
   L('trizas', 'Lo que no conviene, se tritura.', 'fiscal', {}, k='frase'), L('fermin', '...Era un folleto.', 'normal', {'sad': True}),
   L('lina', 'Planta sesenta...', 'bajito', {'wide': True}, k='lina'), L('lina', 'El que tritura los despidos.', 'bajito', {}), L('ramiro', '...Cuac.', 'tecnico', RAM, hold=.6), P(1.2)]),
 ('QALM', 1.0, [R('21:00', 'A.L.M.A. · DOMINGO 8', '#b8c8ff'),
   L('teo', 'Rosa. Te defendemos nosotros.', 'normal', {}, k='teo'), L('rosa', 'No sois abogados.', 'normal', {'sad': True}), L('valeria', 'Somos cocineros.', 'normal', {'happy': True}),
   L('teo', 'Sabemos de tiempos, de proporciones...', 'normal', {'happy': True}), L('valeria', '...y de cuándo algo se quema.', 'normal', {'happy': True}),
   L('rosa', 'Una condición.', 'normal', {}, k='condicion'), L('rosa', 'Nada de mentiras.', 'normal', {}), L('teo', 'Nada de mentiras, chef.', 'normal', {'happy': True}),
   L('botones', '¡Y yo, investigador jefe de A.L.M.A.!', 'prisa', {'happy': True}, k='botones'), L('valeria', '¿Quién te ha nombrado?', 'normal', {}), L('botones', 'Yo.', 'normal', {'happy': True}, hold=.6),
   P(5.6, 'miradas'), P(.6)]),
 ('QSE1', .8, [R('10:00', 'LUNES 9 · SALA DE PLENOS', '#ffe08a'), P(2.4, 'timbre'),
   L('fiel', 'Se abre la sesión.', 'juez', {}, k='abre'), L('fiel', 'Es la primera.', 'juez', {}), L('fiel', 'Que conste.', 'juez', {}), L('severino', 'Consta.', 'normal', {'card': True}),
   L('trizas', 'Señoría.', 'fiscal', {}, k='acusa'), L('trizas', 'La acusación: encubrimiento de siete villanos.', 'fiscal', {}), L('trizas', 'Complicidad en la apertura de la Presa del Norte.', 'fiscal', {}),
   L('trizas', 'Y traición.', 'fiscal', {}, hold=.8, k='traicion'), P(.8), L('trizas', 'Por cierto...', 'fiscal', {}), L('trizas', '¿Quién juzgó a esos siete villanos?', 'fiscal', {}, k='quien'),
   P(1.6), L('hortensia', '...Un pato.', 'bajito', {}, k='pato'), L('fiel', '¿Un pato?', 'juez', {}), L('severino', 'Doy fe.', 'lento', {'card': True}, hold=.6), P(.6)]),
 ('QPT1', .3, [L('teo', '¡Protesto!', 'grito', {'wide': True}, k='protesto', hold=.5), L('fiel', '¿Motivo?', 'juez', {}), L('teo', '...Es que me ha dado mala espina.', 'normal', {'sad': True}, k='espina'),
   L('fiel', 'Denegada.', 'juez', {}, k='denegada', hold=.6), L('valeria', 'Siéntate, cazo.', 'bajito', {}, hold=.5), P(.6)]),
 ('QBOT', .4, [L('valeria', 'La defensa llama a Monsieur Botones.', 'normal', {}), L('botones', '¡Investigador jefe! Presente.', 'prisa', {'happy': True}, k='sube'),
   L('botones', 'Los hechos, planta por planta.', 'normal', {'happy': True}), L('botones', 'Planta uno: se inundó la presa.', 'normal', {}, k='p1'), L('botones', 'Planta dos: empezó a llover.', 'normal', {}, k='p2'),
   L('valeria', 'Al revés.', 'bajito', {}), L('botones', '...Planta menos uno.', 'normal', {'wide': True}, k='pm1'),
   L('botones', 'Planta tres: todos los casos llevaban una gota.', 'normal', {}, k='p3'), L('botones', 'Planta cuatro: el Gran Grifo, director secreto de A.G.U.A.', 'normal', {}, k='p4'),
   L('botones', 'Planta cinco: a medianoche abrió la presa.', 'normal', {}, k='p5'), L('botones', 'Planta seis: todos giramos la rueda. ¡Ding!', 'prisa', {'happy': True}, k='p6'),
   P(1.8, 'hilo'), L('fiel', 'Apague eso.', 'juez', {}), L('botones', 'No sé cómo.', 'normal', {'sad': True}, hold=.5),
   L('trizas', 'Mi turno.', 'fiscal', {}, k='turno'), P(.8, 'pulsa'), L('botones', '¡Ji, ji! ¡No me pulse!', 'cosquillas', {'laugh': True}, k='ji'),
   L('trizas', '¿La acusada sabía lo del Grifo?', 'fiscal', {}), L('botones', '¡Ji, ji, ji! ¡Rosa lo sabía todo!', 'cosquillas', {'laugh': True}, k='todo', hold=.6), P(1.6, 'silencio'),
   L('valeria', '...Botones.', 'bajito', {}), L('botones', '¿Qué? ¿No era eso?', 'normal', {'wide': True}), L('trizas', 'Sin más preguntas.', 'fiscal', {}, k='sinmas', hold=.5),
   P(1.0, 'baja'), L('botones', 'Esto no es importante. Guárdelo.', 'normal', {'happy': True}, k='caja'), L('caudal', 'Custodia.', 'lento', {}, hold=.6), P(1.6, 'etiqueta'), P(.4)]),
 ('QLIN', .4, [L('trizas', 'La acusación llama a la señorita Lina.', 'fiscal', {}), L('trizas', 'Becaria número cuarenta y siete.', 'fiscal', {}, k='becaria'), L('trizas', 'Firmó un contrato con Sinergia.', 'fiscal', {}),
   L('trizas', 'Y lo rompió.', 'fiscal', {}, hold=.6), L('lina', 'Vi una fiesta.', 'normal', {}, k='fiesta'), L('lina', 'Y quise otra.', 'normal', {'happy': True}, hold=.6),
   L('trizas', 'Usted también traicionó a su empresa.', 'fiscal', {}, k='traiciono', hold=.6), L('valeria', 'Protesto. Eso no es una pregunta.', 'bajito', {}, k='valeria'),
   L('fiel', '...Admitida.', 'juez', {}), L('fiel', 'A medias.', 'juez', {}), L('trizas', 'Retiro la pregunta.', 'fiscal', {}), L('trizas', 'Ya la ha oído todo el mundo.', 'fiscal', {}, k='oido', hold=.6),
   P(3.0, 'ramiro'), P(.4)]),
 ('QSUS', .3, [L('fiel', 'Se suspende la sesión hasta mañana.', 'juez', {}, k='suspende', hold=.5), P(1.0, 'mazo'), P(2.4)]),
 ('QNOC', 1.0, [R('23:00', 'A.L.M.A. · LUNES 9', '#b8c8ff'), P(3.0),
   L('rosa', '¿Por qué hace esto, Lagos?', 'bajito', {}, k='porque'), L('ramiro', 'Usted dijo que yo junto.', 'tecnico', RAM, k='junto'), L('rosa', '...Lo dije, sí.', 'bajito', {'happy': True}, hold=.6),
   P(2.6, 'risa'), P(4.4, 'lina'), L('caudal', 'Agente. La caja de Botones.', 'lento', {}, k='caudal'), L('caudal', 'Custodiar no es esconder.', 'lento', {}),
   P(1.2, 'abre'), P(2.6, 'nota'), L('ramiro', '...Es poco.', 'tecnico', RAM, k='poco'), L('caudal', 'Botones no hizo copias.', 'lento', {}), L('caudal', 'Nunca hace copias.', 'lento', {}, hold=.5),
   P(1.0), L('rosa', 'El resto está en mi cajón.', 'normal', {}, k='cajon'), L('rosa', 'En el cuartel de A.G.U.A.', 'normal', {}), L('ramiro', 'Bajo el agua.', 'tecnico', RAM, k='agua', hold=.6),
   L('rosa', 'Las cartas de Rejilla venían plastificadas.', 'normal', {}, k='plast'), L('rosa', 'A prueba de agua. Cajón central.', 'normal', {}), P(1.0, 'mira'),
   L('ramiro', '...Cuac.', 'tecnico', RAM, k='cuac', hold=.8), P(2.4, 'sale')]),
 ('QLAG', .8, [R('23:40', 'LA LAGUNA · LUNES 9', '#b8c8ff'), P(2.2),
   L('lina', 'Le he seguido, jefe.', 'bajito', {}, k='seguido'), L('lina', 'Hasta aquí llego yo.', 'bajito', {}), L('ramiro', 'Lo sé.', 'tecnico', RAM, hold=.5), P(1.0),
   L('lina', '¿Usted cree que es inocente?', 'bajito', {}, k='cree'), L('ramiro', 'Creo que tenía miedo.', 'tecnico', RAM), P(1.6),
   L('lina', 'Yo también tuve miedo, en Rejilla.', 'bajito', {}, k='miedo', hold=.8), P(3.0, 'mira'), L('ramiro', 'Cuac.', 'tecnico', RAM, k='cuac', hold=.4), P(2.2, 'salta'), P(.6)]),
 ('QBUC', 0, [P(1.2, 'entra'), P(5.6, 'nada'), P(2.6, 'cajon'), P(1.8, 'coge'), P(4.2, 'sube'), P(2.0, 'asoma'),
   L('lina', '¿Y bien?', 'bajito', {'wide': True}, k='ybien'), L('ramiro', 'A prueba de agua.', 'tecnico', RAM, k='prueba', hold=.6), L('lina', 'Vamos. Antes de que amanezca.', 'bajito', {'happy': True}, k='vamos'), P(1.4)]),
 ('QFIS', .8, [L('trizas', 'Buenas noches, señora Mijares.', 'fiscal', {}, k='entra'), L('rosa', 'Es tarde para visitas.', 'normal', {}), L('trizas', 'El fiscal tiene derecho de visita.', 'fiscal', {}),
   L('trizas', 'Mañana la condenan.', 'fiscal', {}, k='condenan'), L('trizas', 'Y una condenada no es testigo de nada.', 'fiscal', {}), L('rosa', '¿Testigo?', 'bajito', {'wide': True}),
   L('trizas', 'Un coche en el puente. A las seis.', 'fiscal', {}, k='coche'), L('trizas', 'Rejilla la necesita, señora Mijares.', 'fiscal', {}), L('trizas', 'Vuelve a ser necesaria.', 'fiscal', {}, k='necesaria', hold=.8),
   P(1.0, 'clic'), L('trizas', 'Vaya. Qué descuido.', 'fiscal', {}, k='descuido'), P(2.4, 'sale'), P(13.0, 'sola'), P(1.0)]),
 ('QAMA', .6, [R('7:00', 'A.L.M.A. · MARTES 10', '#ffd8a0', 3.4), P(4.4, 'manta'), L('rosa', 'No me he ido.', 'bajito', {}, k='noido'), L('ramiro', 'Ya lo veo.', 'tecnico', RAM), P(.6, 'ensena'), L('rosa', '...Lo encontró.', 'bajito', {'happy': True}, k='encontro'),
   L('rosa', 'El fiscal tiene prisa, Lagos.', 'normal', {}, k='prisa'), P(1.6, 'papel'), L('ramiro', '...Cuac.', 'tecnico', RAM, hold=.6), P(.8)]),
 ('QEST', .8, [R('10:00', 'MARTES 10 · SALA DE PLENOS', '#c8d4e8'), P(1.0),
   L('fiel', 'La acusada, al estrado.', 'juez', {}, k='estrado'), P(1.2, 'sube'), L('trizas', 'Bajo juramento, señora Mijares.', 'fiscal', {}, k='jura'),
   L('trizas', '¿Se arrepiente de haber dejado pasar a los villanos?', 'fiscal', {}, k='pregunta', hold=.4), P(3.2, 'pausa'),
   L('rosa', '...No.', 'bajito', {}, k='no', hold=.8), L('rosa', 'Almagre estaba a salvo.', 'normal', {}), L('rosa', 'Y A.G.U.A. seguía abierta.', 'normal', {}), L('rosa', 'Era mi trabajo.', 'normal', {}, k='trabajo', hold=.8),
   P(1.6, 'estalla'), L('fiel', '¡Orden!', 'juez', {}, k='orden', hold=.6), P(.6)]),
 ('QALF', .4, [L('trizas', 'Señoría.', 'fiscal', {}, k='senoria'), L('trizas', 'La acusada traicionó a Almagre por Sinergia.', 'fiscal', {}), L('trizas', 'Y luego traicionó a Sinergia por Almagre.', 'fiscal', {}),
   L('trizas', 'Quien traiciona a su empresa traiciona a cualquiera.', 'fiscal', {}, k='quien'), L('trizas', 'Que conste.', 'fiscal', {}, k='conste', hold=.4)]),
 ('QPRT', 1.4, [L('ramiro', '¡PROTESTO!', 'grito', RAM, k='protesto', hold=1.2), P(1.0, 'eco'),
   L('fiel', '¿Quién protesta?', 'juez', {}, k='quien'), L('ramiro', 'Un vecino.', 'tecnico', RAM), L('ramiro', 'Artículo doce.', 'tecnico', RAM), L('valeria', 'La defensa lo acepta.', 'normal', {'happy': True}, k='acepta'),
   P(.8, 'clin'), L('fiel', '...Admitido.', 'juez', {}, k='admitido', hold=.5), P(2.0, 'baja'),
   L('ramiro', 'Primero.', 'tecnico', RAM, k='uno'), L('ramiro', 'Una empresa no es una persona.', 'tecnico', RAM), L('ramiro', 'Tiene intereses.', 'tecnico', RAM),
   L('ramiro', 'Y ningún vecino está obligado a servir a unos intereses que van contra su conciencia.', 'tecnico', RAM), L('ramiro', 'Artículo primero de la Carta de Almagre.', 'tecnico', RAM, k='art1', hold=.5),
   P(.8, 'tritura'), L('trizas', '¡Su conciencia!', 'fiscal', {}, k='conciencia'), L('trizas', 'Ella misma lo ha dicho: no se arrepiente.', 'fiscal', {}), L('trizas', 'Si no se arrepiente, no fue contra su conciencia.', 'fiscal', {}, hold=.5),
   L('ramiro', 'Segundo.', 'tecnico', RAM, k='dos'), L('ramiro', 'Ha dicho otra cosa.', 'tecnico', RAM), L('ramiro', 'Ha dicho: era mi trabajo.', 'tecnico', RAM), L('ramiro', '¿Quién le dijo cuál era su trabajo?', 'tecnico', RAM, hold=.6), L('ramiro', 'Estaba en el cajón de su despacho. Bajo el agua.', 'tecnico', RAM, k='cajon'),
   L('ramiro', 'Prueba A, Señoría.', 'tecnico', RAM, k='pA'), L('ramiro', 'El primer año sin casos.', 'tecnico', RAM), L('ramiro', 'Una agencia sin casos es una agencia cerrada.', 'tecnico', RAM, hold=.5),
   L('ramiro', 'Prueba B.', 'tecnico', RAM, k='pB'), L('ramiro', 'Un villano por carta. Con la gota. Fechadas el día antes.', 'tecnico', RAM), L('ramiro', 'Ella no eligió a los villanos. Le llegaban por correo.', 'tecnico', RAM, hold=.5),
   L('ramiro', 'Prueba C.', 'tecnico', RAM, k='pC'), L('ramiro', 'Sin casos no hay agencia. Sin agencia no hay Rosa.', 'tecnico', RAM), L('ramiro', 'Lo firmaba su jefe. El Gran Grifo.', 'tecnico', RAM, hold=.5),
   L('ramiro', 'Prueba D.', 'tecnico', RAM, k='pD'), L('ramiro', 'El sello de la Junta de Sinergia.', 'tecnico', RAM), L('ramiro', 'El Grifo era un grifo.', 'tecnico', RAM), L('ramiro', 'Alguien lo abrió.', 'tecnico', RAM, k='abrio', hold=.8),
   L('ramiro', 'Tercero.', 'tecnico', RAM, k='tres'), L('ramiro', 'Rosa Mijares no se arrepiente porque la convencieron de que eso era su trabajo.', 'tecnico', RAM),
   L('ramiro', 'Eso tiene un nombre.', 'tecnico', RAM), L('ramiro', 'Manipulación.', 'tecnico', RAM, k='manip', hold=.6), L('ramiro', 'Y anoche, el fiscal le abrió la jaula.', 'tecnico', RAM, k='jaula', hold=.5),
   P(1.0, 'gasp'), L('trizas', '¡Protesto!', 'grito', {}, k='protT', hold=.4), L('fiel', 'Denegada.', 'juez', {}, k='denT'), L('fiel', 'Siéntese.', 'juez', {}, hold=.6),
   L('ramiro', 'Y cuarto.', 'tecnico', RAM, k='cuatro'), L('ramiro', 'Señoría.', 'tecnico', RAM), L('ramiro', 'La defensa no pide que Rosa Mijares sea buena.', 'tecnico', RAM),
   L('ramiro', 'Pide que se juzgue lo que hizo ella...', 'tecnico', RAM), L('ramiro', '...y no lo que hicieron con ella.', 'tecnico', RAM, k='final', hold=.6), P(1.6),
   L('ramiro', '...Cuac.', 'tecnico', RAM, k='cuac', hold=1.0), P(5.2, 'aguja'), P(.4)]),
 ('QVER', .4, [L('fiel', 'Rejilla me paga el billete.', 'juez', {}, k='billete'), L('fiel', 'No el veredicto.', 'juez', {}, hold=.6), P(.8, 'mazo'),
   L('fiel', 'No culpable.', 'juez', {}, k='noculpable', hold=1.0), P(2.6, 'estalla'),
   L('fiel', 'Y, mientras Sinergia tenga interés en su silencio...', 'juez', {}, k='proteccion'), L('fiel', '...la señora Mijares queda bajo protección de testigos de Almagre.', 'juez', {}),
   L('valeria', '¡Que se te sale la tapa, Cazorla!', 'prisa', {'happy': True}, k='tapa'),
   L('prospero', '¡Y Almagre declara a Sinergia...!', 'prisa', {'happy': True}, k='pros'), L('prospero', '¿Cómo se dice, Severino?', 'normal', {}), L('severino', 'Non grata.', 'normal', {'card': True}),
   L('prospero', '¡Eso! ¡Non grata!', 'grito', {'happy': True}, k='nongrata'), L('prospero', '¡Ni un archivador más en este pueblo!', 'prisa', {'happy': True}), P(1.4, 'miran'),
   L('ramiro', 'Los planes. No los archivadores.', 'tecnico', RAM, k='planes'), L('prospero', '...Eso también.', 'normal', {}), L('severino', 'Doy fe.', 'lento', {'card': True}, hold=.5),
   P(.6, 'carpeta'), L('trizas', 'Las empresas no tienen prisa.', 'fiscal', {}, k='prisa', hold=.8), P(1.2)]),
 ('QEPI', 1.0, [R('22:00', 'A.L.M.A. · MARTES 10', '#b8c8ff'), P(3.6, 'catre'),
   L('teo', '¿Vuelves a la cocina, chef?', 'normal', {}, k='cocina'), L('rosa', 'Cuando me lo gane, Cazorla.', 'normal', {'happy': True}, hold=.6), P(1.2),
   L('lina', 'Jefe. Por las goteras.', 'bajito', {'happy': True}, k='paraguas'), L('ramiro', '...Gracias.', 'tecnico', RAM, hold=.4), P(4.0, 'sale'),
   L('valeria', '¿Y tú? Defendiendo a tu chef con tanto fervor...', 'normal', {'happy': True}, k='fervor'), L('valeria', '¿Me pongo celosa?', 'normal', {'happy': True}, hold=.4),
   P(3.4, 'susurro'), L('valeria', '¿¡Qué!?', 'grito', {'wide': True}, k='que', hold=.3), L('teo', '¡Shhh!', 'bajito', {'wide': True}, hold=.3), P(4.0, 'mira'),
   L('valeria', '...Ohhh.', 'bajito', {'wide': True}, k='ohhh', hold=.4), P(1.2, 'asiente'), L('valeria', 'Esto va a ser mejor que el juicio.', 'normal', {'happy': True}, k='mejor', hold=.5), P(2.0, 'van'),
   L('rosa', 'Me preguntaron si me arrepiento.', 'bajito', {}, k='arrep'), L('ramiro', 'Dijo que no.', 'tecnico', RAM), P(1.8), L('rosa', '...Ahora sí.', 'bajito', {'happy': True}, k='ahora', hold=1.0),
   P(5.0, 'final'), P(1.0)]),
 ('QJUN', .8, [L('junta', 'No culpable.', 'lento'), L('junta', 'Testigo protegida.', 'lento'), L('junta', 'Y non grata.', 'lento'), P(.6), L('junta', 'Se ha quedado.', 'lento', k='quedado'),
   L('junta', 'Por él.', 'lento'), L('junta', '...Pues ya sabemos dónde gotea.', 'lento', k='gotea', hold=.6), P(1.4, 'gota'), P(1.6)]),
 ('QCAR', 0, [P(16.0)]),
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
          '   ¡PROTESTO! · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena Q* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '06_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

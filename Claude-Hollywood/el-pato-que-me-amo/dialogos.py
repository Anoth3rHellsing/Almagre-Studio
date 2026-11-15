"""El pato que me amó · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (Q*.A, Q*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: QCAB.yo es el segundo en que Lina dice «¿…Yo?»; QCAB.yoE, cuando se cierra su caja.
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'central': 19}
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
H, S_, W_, T_, B_ = {'happy': True}, {'sad': True}, {'wide': True}, {'tired': True}, {'blush': True}
CX = {'cruza': True}
SCENES = [
 # PRÓLOGO · la Junta de Sinergia, de madrugada: traen a la centralita jubilada
 ('QPRO', 1.2, [R('2:00', 'TORRE SINERGIA · PLANTA 60', '#b8c8ff'), P(3.4, 'entra'),
   L('junta', 'Centralita de la planta veinte.', 'lento', {}, k='veinte'), L('junta', 'Cuarenta años. Jubilada.', 'lento', {}, k='jubilada'), L('junta', 'Por la nube.', 'lento', {}, k='nube', hold=.6),
   L('clavija', '¿Con quién le pongo?', 'central', {}, k='pongo'), L('junta', 'Con nadie. Ya no.', 'lento', {}, k='nadie', hold=.9), P(1.6, 'pausa'),
   L('junta', 'Mijares se quedó en Almagre por un pato.', 'lento', {}, k='pato'), L('junta', 'Haga que se vaya por el pato.', 'lento', {}, k='vaya'),
   L('clavija', '¿Y después?', 'central', {}, k='despues'), L('junta', 'La volvemos a enchufar.', 'lento', {}, k='enchufar', hold=.9), P(1.8, 'luces'),
   L('clavija', '...Le paso.', 'central', H, k='paso', hold=.8), P(1.6, 'cajon'), P(1.0)]),
 ('QTTL', 0, [P(11.5)]),
 # ACTO I · Teléfonos de Almagre: la inauguración en la plaza
 ('QPLA', .8, [R('10:00', 'PLAZA MAYOR · SÁBADO 5 DE DICIEMBRE', '#ffe08a'), P(3.0, 'cabina'),
   L('prospero', 'Luz propia. Periódico propio.', 'normal', {}, k='luz'), L('prospero', '¡Y desde hoy, teléfono propio!', 'grito', H, k='telefono'), P(2.0, 'aplauso'),
   L('tarifa', 'La centralita, de segunda mano. Precio de amigo.', 'normal', H, k='tarifa'), L('prospero', '¿Y de quién era?', 'normal', {}, k='quien'),
   L('tarifa', 'Eso no venía en la factura.', 'normal', {}, k='factura', hold=.5), P(2.6, 'presenta'),
   L('clavija', 'Buenos días, Almagre. Centralita.', 'central', {}, k='buenos'), L('clavija', 'Yo no hablo por las líneas. Yo pongo.', 'central', {}, k='regla'),
   L('severino', 'Doy fe.', 'lento', {'card': True}, k='fe'), L('prospero', '¡La primera llamada! A mi casa.', 'normal', H, k='primera'), P(3.0, 'marca'),
   L('fermin', '¿Diga? ¡Yo no he sido!', 'prisa', {'worry': True}, k='fermin'), L('prospero', '¿...Fermín?', 'normal', W_, k='fermin2'),
   L('clavija', 'Perdón. Cuarenta años sin práctica.', 'central', {}, k='perdon', hold=.6), P(2.2, 'risas'),
   L('lina', 'Jefe, ¿y si alguien llama a A.L.M.A.?', 'normal', {}, k='lina'), L('ramiro', 'Cuac.', 'tecnico', {}, k='cuac'),
   L('lina', 'Eso por teléfono no se entiende.', 'normal', H, k='entiende', hold=.6), P(1.4)]),
 # Brasa y Bruma, la terraza: Teo y Valeria deciden intervenir
 ('QBRU', .8, [R('13:00', 'PASEO DE LA BRUMA · LA TERRAZA', '#ffe08a'), P(2.8, 'mesa'),
   L('valeria', 'Tres semanas desde el juicio. Y nada.', 'normal', {}, k='nada'), L('teo', 'Rosa lo mira. Él mira la puerta.', 'normal', S_, k='mira'),
   L('valeria', 'Y Lina mira la lluvia. Esto no avanza solo, Cazorla.', 'normal', {}, k='lluvia'),
   L('teo', 'Una cena. Aquí. Mesa para dos.', 'normal', H, k='cena'), L('valeria', 'Tú calladito. La última vez te oyó medio pueblo.', 'prisa', {'wink': True}, k='callado'),
   L('teo', 'Llamo yo. Por el teléfono nuevo.', 'normal', H, k='llamo'), L('valeria', 'Llamo yo a Rosa, que tú te pones nervioso.', 'normal', {}, k='yo'),
   L('valeria', 'Tú llama al pato. Y dile cualquier cosa.', 'normal', H, k='pato', hold=.5), P(2.6, 'descuelga')]),
 # la cabina de la plaza: la llamada cruzada
 ('QCAB', .6, [R('13:05', 'PLAZA MAYOR · LA CABINA', '#ffe08a'), P(2.8, 'pasa'), P(2.6, 'ring'),
   L('lina', '¿...Diga?', 'bajito', {}, k='diga'), L('valeria', '...no digas nada, que te oye.', 'prisa', {}, k='oye'),
   L('valeria', 'Esta noche, a las nueve. Mesa para dos en Brasa y Bruma.', 'prisa', {}, k='mesa'), L('valeria', 'Con él. Ponte guapa.', 'prisa', H, k='guapa'),
   L('lina', '¿Con... él?', 'bajito', W_, k='el'), L('valeria', '¡Con el pato, con quién va a ser! Ni una palabra.', 'prisa', {}, k='palabra', hold=.5), P(1.6, 'cuelga'),
   L('lina', '...¿Yo?', 'bajito', B_, k='yo', hold=1.0), P(2.0)]),
 # A.L.M.A.: un caso; la centralita en su rincón le cuenta a Rosa; la llamada que se corta
 ('QALM', .8, [R('13:20', 'A.L.M.A.', '#b8c8ff'), P(2.6, 'ring'),
   L('ramiro', '...Cuac.', 'tecnico', {}, k='cuac0'), L('teo', '¿Jefe? Esta noche a las nueve. Brasa y Bruma. Mesa para dos.', 'prisa', {}, k='teo'),
   L('ramiro', '¿Un caso?', 'tecnico', {}, k='caso'), L('teo', '...Sí. Un caso. No falte.', 'prisa', {'sweat': True}, k='falte'), L('ramiro', 'Cuac.', 'tecnico', {}, k='cuac', hold=.5), P(2.0, 'cuelga'),
   L('clavija', 'Señora Mijares. Le he puesto una llamada a la señorita Lina.', 'central', {}, k='clav'),
   L('clavija', 'Una cena. Mesa para dos. Con el señor Lagos.', 'central', {}, k='cena'), L('rosa', '...Me alegro por ella.', 'bajito', T_, k='alegro', hold=.9), P(2.0, 'entra'),
   P(1.6, 'ring2'), L('lina', 'A.L.M.A., dígame.', 'normal', {}, k='digame'), L('linea', '¿Lina? Soy... es que...', 'bajito', {}, k='soy'), L('clavija', 'Línea ocupada.', 'central', {}, k='ocupada'), P(.8, 'corta'),
   L('lina', 'Otra vez. Se cortan.', 'normal', {}, k='cortan'), L('ramiro', '¿Otra vez?', 'tecnico', {}, k='otra'), L('lina', 'Nada, jefe. Cosas del teléfono.', 'normal', B_, k='cosas', hold=.6), P(1.4)]),
 # la cabina otra vez: Lina quiere confirmar y sale en antena
 ('QRAD', .8, [R('16:00', 'PLAZA MAYOR · LA CABINA', '#ffe08a'), P(2.6, 'marca'),
   L('lina', '¿Valeria? Soy Lina. Lo de la cena...', 'bajito', B_, k='lina'), L('lina', '¿Seguro que es conmigo? ¿El jefe quiere cenar conmigo?', 'bajito', B_, k='conmigo'), P(1.4, 'antena'),
   L('lola', '¡Holiii! Una oyente anónima en el consultorio de Radio Medialuna.', 'prisa', H, k='lola'),
   L('lola', '¿Un jefe que quiere cenar con usted? ¡Qué romántico!', 'prisa', H, k='romantico'), L('lina', '¿...Estoy en la radio?', 'bajito', W_, k='radio'),
   L('lola', 'En directo. Para todo Almagre. ¿Y quién es el afortunado?', 'prisa', H, k='directo'), P(2.0, 'miran'), L('lina', '...Cuac.', 'bajito', B_, k='cuacL', hold=.6), P(1.2, 'plaza'),
   L('lola', '¡Oyentes! ¡El pato tiene cena!', 'grito', H, k='pato', hold=.6), P(2.6, 'jaula'), P(1.0)]),
 # A.L.M.A., al atardecer: la carta por línea interna; Rosa empuja a Lina
 ('QROS', .8, [R('18:00', 'A.L.M.A.', '#ffc8a0'), P(2.4, 'radio'),
   L('clavija', 'Ha llegado esto para usted. Por línea interna.', 'central', {}, k='carta'), P(3.2, 'lee'),
   L('rosa', 'Un coche en el puente. A las doce.', 'bajito', T_, k='coche'), L('rosa', 'Como la otra vez.', 'bajito', T_, k='otra', hold=.6), P(2.0, 'lina'),
   L('lina', 'Chef... no voy a ir.', 'bajito', S_, k='novoy'), L('rosa', '¿Por qué no?', 'bajito', {}, k='porque'),
   L('lina', 'Porque usted está aquí. Y porque él no me lo ha pedido a mí.', 'bajito', S_, k='aqui'),
   L('rosa', 'A las nueve hay una mesa y alguien que no sabe pedir nada.', 'bajito', {}, k='mesa'), L('rosa', 'Ve. Y ponte el lazo bueno.', 'bajito', H, k='ve', hold=.8), P(1.6, 'mira'),
   L('lina', '...¿Y usted, chef?', 'bajito', {}, k='usted'), L('rosa', 'Yo ya tengo plan.', 'bajito', T_, k='plan', hold=.9), P(2.4, 'sola')]),
 # ACTO II · la cena en Brasa y Bruma
 ('QCEN', .8, [R('21:00', 'BRASA Y BRUMA · LA SALA', '#ffd8a0'), P(3.0, 'mesa'),
   L('teo', '¡Esa no es la ella!', 'bajito', W_, k='ella'), L('valeria', '¡Yo llamé a Rosa! ¡Dije Rosa!', 'bajito', W_, k='rosa'), L('teo', 'Pues ha venido la caja.', 'bajito', {'sweat': True}, k='caja', hold=.5), P(2.0, 'sientan'),
   L('ramiro', '¿Y el caso?', 'tecnico', {}, k='caso'), L('lina', '...¿Qué caso?', 'bajito', B_, k='que'), L('ramiro', 'Teo dijo un caso.', 'tecnico', {}, k='teo'),
   L('lina', 'A mí Valeria me dijo una cena. Con usted.', 'bajito', B_, k='cena'), L('ramiro', 'Yo no he invitado a nadie.', 'tecnico', {}, k='nadie', hold=.8), P(1.8, 'pausa'),
   L('lina', '...Ya.', 'bajito', S_, k='ya', hold=.9), P(1.6, 'piensa'),
   L('lina', 'Espere. A usted le llamó Teo. A mí, Valeria.', 'normal', {}, k='espere'), L('lina', 'Y yo marqué el de Valeria y salí en la radio.', 'normal', {}, k='marque'),
   L('lina', 'Todas las llamadas llegan a otro sitio, jefe.', 'normal', W_, k='otro'), L('ramiro', 'Alguien cruza las líneas.', 'tecnico', {}, k='cruza'),
   L('lina', 'Y Rosa cree que... ¡La carta del coche!', 'prisa', W_, k='carta'), L('ramiro', 'Cuac.', 'grito', {}, k='cuac'), P(1.4, 'levanta'),
   L('lina', 'Jefe. Antes de que corra.', 'bajito', {}, k='antes'), L('lina', 'Yo lo sabía. Que era ella. Desde la lluvia del juicio.', 'bajito', S_, k='sabia'),
   L('lina', 'Corra.', 'bajito', H, k='corra', hold=.8), P(2.4, 'corren'), P(.6)]),
 # A.L.M.A. de noche: la jaula vacía, la centralita enchufada a Rejilla, la patada que no llega
 ('QNOC', .8, [R('21:40', 'A.L.M.A.', '#b8c8ff'), P(2.6, 'vacia'), L('lina', 'La jaula.', 'bajito', W_, k='jaula'), L('ramiro', '...', 'tecnico', {}, k='mira', hold=.6), P(2.0, 'luces'),
   L('lina', 'Jefe. Las luces de la centralita.', 'bajito', W_, k='luces2'), P(2.2, 'gancho'), L('clavija', '¡Mi clavija!', 'central', W_, k='clavija'),
   L('lina', 'REJILLA. ¿Con quién hablaba?', 'normal', {}, k='rejilla'), L('clavija', 'Con nadie. Yo no hablo. Yo pongo.', 'central', {}, k='pongo'), P(1.8, 'patada'),
   L('lina', '¡Jefe, espere!', 'grito', W_, k='espere'), P(1.2, 'etiqueta'), L('lina', 'Jubilada. Sustituida por la nube.', 'bajito', S_, k='nube'),
   L('lina', 'A mí también me dieron un número.', 'bajito', S_, k='numero'), L('clavija', 'Si Mijares vuelve, me enchufan.', 'central', S_, k='enchufan'),
   L('clavija', 'Cuarenta años poniendo a todo el mundo con todo el mundo.', 'central', S_, k='cuarenta'), L('clavija', 'Y a mí no me llamaba nadie.', 'central', S_, k='nadie', hold=.8),
   L('ramiro', '¿Dónde?', 'tecnico', {}, k='donde'), L('clavija', 'El puente. A las doce.', 'central', S_, k='puente'), L('lina', 'Pasará por la plaza. Y la cabina suena.', 'normal', {}, k='cabina'),
   L('lina', 'Póngame con la cabina. Y después, con la radio.', 'normal', {}, k='ponga'), L('clavija', '¿...Con quién le pongo?', 'central', W_, k='quien'), L('lina', 'Con quien toca. Por una vez.', 'normal', H, k='toca', hold=.6), P(2.4, 'llama'),
   L('ramiro', 'Cuac.', 'tecnico', {}, k='cuac'), L('rosa', 'Lagos. Por teléfono no le entiendo.', 'bajito', T_, k='entiendo', hold=.8), P(1.4, 'corre'), P(1.0)]),
 # en paralelo: Ramiro corre bajo la lluvia; Lina, en antena, corrige la noticia
 ('QPAR', .6, [R('23:48', 'CALLE ALMAGRE · RADIO MEDIALUNA', '#b8c8ff'), P(2.8, 'corre'),
   L('lola', 'Medialuna de madrugada. Tenemos una llamada.', 'bajito', H, k='lola'), L('lina', 'Soy la oyente anónima de esta tarde.', 'normal', {}, k='anonima'),
   L('lina', 'El pato no cena conmigo. Alguien cruzó las líneas.', 'normal', {}, k='nocena'), L('lina', 'Cena con quien tiene que cenar. Y yo estoy bien.', 'normal', H, k='bien'),
   L('lola', '¿Y... está bien de verdad, oyente?', 'bajito', {}, k='verdad'), L('lina', 'De verdad. Y no soy anónima.', 'normal', H, k='noanon'),
   L('lina', 'Soy Lina. Agente de A.L.M.A.', 'normal', H, k='agente', hold=.9), P(1.6, 'lola2'), L('lola', '...Agente. Oyentes: se corrige el titular.', 'bajito', H, k='corrige', hold=.6), P(1.6)]),
 # la cabina, a medianoche: el pato que me amó
 ('QPUE', .8, [R('23:55', 'PLAZA MAYOR · LA CABINA', '#b8c8ff'), P(3.4, 'rosa'), P(2.6, 'llega'),
   L('rosa', 'Se va a resfriar, Lagos.', 'bajito', {}, k='resfriar'), L('ramiro', 'Soy un pato.', 'tecnico', {}, k='pato'),
   L('rosa', 'La cena era con la de cartón.', 'bajito', T_, k='carton'), L('ramiro', 'La cena era de la centralita.', 'tecnico', {}, k='centralita'),
   L('rosa', 'Lo he oído en la radio. Lina es muy valiente.', 'bajito', {}, k='valiente'), L('rosa', '¿Y lo que me ha dicho usted por teléfono?', 'bajito', {}, k='dicho'),
   L('ramiro', 'Cuac.', 'tecnico', {}, k='cuac'), L('rosa', 'Eso.', 'bajito', {}, k='eso'), L('ramiro', 'Era: no se vaya.', 'tecnico', {}, k='novaya', hold=.8),
   L('rosa', 'Eso no cabe en un cuac, Lagos.', 'bajito', {}, k='cabe'), L('ramiro', 'Cabía.', 'tecnico', {}, k='cabia', hold=.8), P(1.8, 'sombrero'),
   L('ramiro', 'Rosa Mijares. Usted me mintió un año entero.', 'lento', {}, k='mintio'), L('ramiro', 'Y la eché de menos siete días.', 'lento', {}, k='menos'),
   L('ramiro', 'Quédese.', 'lento', {}, k='quedese', hold=.9), L('rosa', '¿Por el pueblo?', 'bajito', {}, k='pueblo'), L('ramiro', 'Por mí.', 'lento', {}, k='pormi', hold=1.2), P(2.2, 'campanas'),
   L('rosa', 'Yo le quiero desde la primera lluvia, Lagos.', 'bajito', H, k='quiero'), L('ramiro', '...Cuac.', 'tecnico', {}, k='cuac2', hold=.8),
   L('rosa', 'Eso también lo he entendido.', 'bajito', H, k='entendido'), L('rosa', 'Entre, que se moja.', 'bajito', H, k='entre'), L('ramiro', 'Soy un pato.', 'tecnico', {}, k='pato2'),
   L('rosa', 'Entre igual.', 'bajito', H, k='igual', hold=.9), P(3.0, 'paraguas'), P(2.0, 'ring'), L('teo', '¿¡Y bien!?', 'grito', W_, k='teo', hold=.5), P(2.6, 'coche'), P(1.0)]),
 # A.L.M.A., de madrugada: Rosa y la centralita; la llamada a la cocina
 ('QCLV', .8, [R('0:30', 'A.L.M.A.', '#b8c8ff'), P(2.6, 'apagada'),
   L('rosa', 'Yo dejé pasar a siete villanos para que me necesitaran.', 'bajito', {}, k='siete'), L('rosa', '¿Sabe qué hizo él? Me metió en una jaula.', 'bajito', {}, k='jaula'),
   L('rosa', 'Y luego me dejó la puerta abierta.', 'bajito', H, k='abierta', hold=.6), L('clavija', 'A mí me van a triturar.', 'central', S_, k='triturar'),
   L('rosa', 'En Almagre no. Aquí lo que no sirve, junta.', 'bajito', H, k='junta'), P(2.4, 'enchufa'), L('clavija', '¿...Con quién le pongo?', 'central', W_, k='quien'),
   L('rosa', 'Con la cocina de Brasa y Bruma.', 'bajito', H, k='cocina'), P(2.0, 'ring'), L('teo', '¿Chef?', 'bajito', W_, k='chef'),
   L('rosa', 'Cazorla. Mañana a las seis. Si sigue en pie.', 'bajito', H, k='seis'), L('teo', '¡Chef!', 'grito', H, k='chef2', hold=.8), P(1.6)]),
 # EPÍLOGO · la cocina, al día siguiente; la llamada para Lina
 ('QEPI', .8, [R('17:55', 'BRASA Y BRUMA · LA COCINA · DOMINGO', '#ffd8a0'), P(3.0, 'entra'),
   L('teo', '¿Vuelves a la cocina, chef?', 'normal', H, k='vuelves'), L('rosa', 'Me lo he ganado, Cazorla.', 'normal', H, k='ganado'), L('valeria', 'Y el pato, al pase. Que no toque nada.', 'prisa', H, k='pase'),
   L('ramiro', 'Cuac.', 'tecnico', {}, k='cuac', hold=.6), P(2.6, 'alma'),
   L('clavija', 'Señorita Lina. Una llamada. Esta vez, de verdad para usted.', 'central', H, k='llamada'), L('lina', '¿...Diga?', 'bajito', {}, k='diga'), P(2.6, 'fermin'),
   L('lina', 'Fermín... ¿tú no me tenías miedo?', 'bajito', W_, k='miedo'), P(2.2, 'mucho'), L('lina', '...Vale. Un café.', 'bajito', B_, k='cafe', hold=1.0), P(2.6, 'sonrie')]),
 # LA CITA · la sala de Brasa y Bruma, de noche: Ramiro llega con el traje del pingüino
 ('QCIT', .8, [R('21:30', 'BRASA Y BRUMA · LA SALA · LA CITA', '#ffd8a0'), P(3.0, 'mesa'), P(2.8, 'entra'),
   L('rosa', '¿...Lagos?', 'bajito', W_, k='lagos'), L('rosa', '¿Eso es el pingüino del balneario?', 'bajito', W_, k='pinguino'),
   L('ramiroGala', 'No tenía traje.', 'tecnico', {}, k='traje'), L('rosa', 'Treinta años de hielo y usted entró con pajarita.', 'bajito', H, k='pajarita'), P(1.8, 'rie'),
   L('ramiroGala', 'Es lo más parecido que tengo.', 'tecnico', {}, k='parecido'), L('rosa', 'Es lo más elegante que le he visto, Lagos.', 'bajito', H, k='elegante'),
   L('ramiroGala', 'Rosa.', 'lento', {}, k='rosa'), L('ramiroGala', 'Yo no sé decir cosas. Me salen cuacs.', 'lento', {}, k='cuacs'),
   L('ramiroGala', 'Pero esta la he ensayado toda la tarde en el estanque.', 'lento', {}, k='ensayado'), P(1.0, 'respira'),
   L('ramiroGala', 'La quiero mucho.', 'lento', {}, k='quiero', hold=.9), L('ramiroGala', 'Muchísimo.', 'lento', {}, k='muchisimo', hold=.9),
   L('ramiroGala', 'Más que al estanque. Y más que al sombrero.', 'lento', {}, k='sombrero'), L('rosa', '...Lagos.', 'bajito', {}, k='lagos2', hold=.8),
   L('ramiroGala', 'Y mis sobrinos también la quieren. Los patitos de mi hermana, la de la floristería.', 'lento', {}, k='patitos'),
   L('ramiroGala', 'Yo solo los cuido y les enseño cuac-fu. Pero me lo han dicho.', 'lento', {}, k='sobrinos'),
   L('rosa', 'Siéntese ya, Lagos. Que se enfría la cena y se me sale la lágrima.', 'bajito', H, k='sientese'), L('ramiroGala', 'Cuac.', 'tecnico', {}, k='cuac', hold=.6), P(2.6, 'copas'),
   L('valeria', 'Te lo dije. Mejor que el juicio.', 'bajito', H, k='mejor'), L('teo', 'Shhh.', 'bajito', {}, k='shh', hold=.5), P(3.0, 'fin')]),
 ('QJUN', .8, [L('junta', 'Mijares se queda.', 'lento', k='queda'), L('junta', 'Y la centralita también.', 'lento', k='tambien'), L('junta', 'Enchufada en Almagre.', 'lento', k='enchufada', hold=.6), P(2.4, 'ring'),
   L('junta', '...No contesten.', 'lento', k='nocontesten', hold=.6), P(2.0, 'ring2'), L('clavija', '¿Con quién le pongo?', 'central', H, k='pongo', hold=1.0), P(1.6, 'cajon'), P(1.0)]),
 ('QCAR', 0, [P(15.0)]),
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
          '   EL PATO QUE ME AMÓ · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena Q* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

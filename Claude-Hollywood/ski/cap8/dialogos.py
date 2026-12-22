"""Las desventuras de SKI · Capítulo 8 «La factura» (final de la primera temporada) · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz). No hay nadie nuevo:
 · `ski`: SKI, con la máscara · `grimr`: GRÍMR, la máscara (piedra tallada con runas ámbar; desde SKHUE.crac, con una grieta: grietaGrimrSK(t) de 05_base.js)
 · `pliego`: Pliego, el cofre escribano (pergamino con lacre) · `recolectora`: la Recolectora (etiqueta de frasco; voz `viscoso`)
 · Brusca no habla. Los Huecos tampoco. Las pelusas chillan (sonido, sin bocadillo).
EL NOMBRE DE ANTES DE SKI NO SE ESCRIBE EN NINGÚN SITIO: ni aquí ni en los datos. En pantalla siempre lo tapa un pulgar, el polvo o el borde del plano.
DOS A LA VEZ: J(...) es una línea que suena A LA VEZ que la anterior. Va a una segunda pista, DLG2, que 99_pelicula.js pinta en el lado contrario de la
pantalla que la de la pista principal. No adelanta el reloj. (En este capítulo no hay ninguna; el ayudante se queda por si la integración la necesita.)
MARCA DENTRO DE UNA LÍNEA: MD('k', 'principio de la frase') va justo detrás de una línea y marca el instante en que ya se ha escrito ese principio
(MD con la frase entera: el instante de su última letra). Sirve para lo que pasa A MITAD de un bocadillo: la segunda pieza de la primera línea de la
factura y la grieta del «Por favor».
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'abuela': 14, 'pedante': 20, 'viejo': 12, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'brann': 17, 'pim': 26, 'coro': 20, 'feriante': 28, 'seco': 18, 'aguijon': 9, 'viscoso': 14, 'impreso': 19, 'estoque': 24}
def tw(txt, mood):
    t, cps = 0.0, CPS.get(mood or 'normal', 22)
    for i, ch in enumerate(txt):
        t += 1 / cps
        if ch == ',': t += .14
        if ch in '.!?' and i + 1 < len(txt) and txt[i + 1] == ' ': t += .3
    return t
def L(who, txt, mood='normal', face=None, hold=.35, gap=.4, k=None, nombre=None): return ('L', who, txt, mood, face or {}, hold, gap, k, nombre)
def J(linea): return ('J',) + linea[1:]
def P(s, k=None): return ('P', s, k)
def M(k): return ('M', k)
def MD(k, principio): return ('MD', k, principio)
def R(big, small, col='#e8eef8', dur=3.0): return ('R', big, small, col, dur)
def S(txt, mood='normal', face=None, k=None, hold=.35, gap=.4): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.6, gap=.5, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}
def PL(txt, mood='pedante', k=None, hold=.4, gap=.4): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
def RE(txt, k=None, hold=.6, gap=.5, mood='viscoso'): return L('recolectora', txt, mood, {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · INTRO (la cabecera de la serie) ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · HUELGA ==============================
 # ventanilla: donde lo dejó el capítulo 7: el almacén; la ventanilla, con el cartel PEDIDOS · ABIERTO y un timbre en el mostrador
 # sienta: SKI se sienta en el suelo · cruza: cruza la pierna negra sobre la otra · tumba: Brusca se tumba a su lado
 # pelusa: una pelusa sale de debajo de una balda y la reconoce · avisa: avisa a las demás · gracia: silencio; a SKI casi le hace gracia; se aguanta
 # larga: pausa muy larga · asoma: una pelusa se asoma · esconde: se esconde
 # crac: CRAC: al bocadillo de piedra le sale una grieta (justo al acabar de escribirse «...Por favor.»; se queda hasta el final de la serie)
 # piensa: SKI se lo piensa · levanta: se levanta · sacude: se sacude el polvo · boca: abre la boca; la cierra; no lo había pensado nunca
 # otra: otra pausa · lengua: Pliego, con la lengua ya fuera, temblando · firma: SKI firma · runa: en el pergamino, sola, aparece una runa
 ('SKHUE', 0.0, [P(2.4, 'ventanilla'),
   G('Tengo una petición.', k='peticion', hold=.8), P(1.4, 'sienta'), P(1.2, 'cruza'),
   S('No.', 'normal', {}, k='no', hold=.6),
   G('No la he dicho.', k='nodicho'),
   S('No me muevo. No peleo, no salto y no me rompo nada. Estoy en huelga.', 'normal', {}, k='huelga'),
   PL('¿Has avisado con tiempo?', k='avisado'),
   S('Pliego.', 'normal', SAR, k='pliego'),
   PL('Es por si hay que redactarla.', k='redactarla', hold=.6), P(1.6, 'tumba'), P(1.8, 'pelusa'), P(1.4, 'avisa'),
   S('Tenía un pie en el tarro.', 'normal', {}, k='pie'),
   G('Sí.', k='si1'),
   S('Me iba a casa.', 'normal', {}, k='casa'),
   G('Sí.', k='si2'),
   S('Y me has tirado por un agujero.', 'normal', {}, k='agujero'),
   G('Sí.', k='si3', hold=.8),
   S('¿No vas a decir que hace frío?', 'normal', SAR, k='frio'),
   G('Has dicho que ya no vale.', k='novale', hold=.9), P(2.4, 'gracia'),
   G('Quiero dejar un pedido.', k='pedido'),
   S('Pues déjalo.', 'normal', {}, k='dejalo'),
   G('No tengo manos.', k='manos'),
   S('Qué pena.', 'normal', SAR, k='pena', hold=.7), P(3.0, 'larga'), P(1.2, 'asoma'), P(1.0, 'esconde'),
   G('...Por favor.', k='porfavor', hold=1.8), MD('crac', '...Por favor.'),
   PL('Ha dicho por favor. Eso es vinculante.', k='vinculante'),
   S('¿En siete mundos no me has pedido nada y ahora...?', 'normal', ALR, k='siete'),
   G('Nunca había hecho falta.', k='falta', hold=.9), P(1.8, 'piensa'), P(1.2, 'levanta'), P(1.2, 'sacude'),
   S('Muy bien. Entonces eres un cliente. Y a los clientes se les cobra.', 'normal', {}, k='cliente'),
   G('¿Qué quieres?', k='quequieres', hold=.7), P(2.4, 'boca'),
   PL('Por escrito, a ser posible.', k='porescrito'),
   S('Una respuesta. A lo que yo pregunte. Y sin frío.', 'normal', {}, k='respuesta', hold=.7), P(2.4, 'otra'),
   G('...Una.', k='una', hold=.9), P(1.0, 'lengua'),
   PL('El mercenario entregará un pedido en ventanilla. La máscara responderá a una pregunta. Sin frío.', k='contrato', hold=.5),
   PL('Es lo más bonito que he redactado.', 'bajito', k='bonito', hold=.7), P(1.6, 'firma'), P(2.0, 'runa'),
   S('Si cobro, cumplo.', 'normal', {}, k='cumplo'),
   G('Ya lo sé.', k='yalose', hold=1.0), P(.8)]),
 # ============================== 2 · LA VENTANILLA ==============================
 # timbre1: SKI toca el timbre: ding · nada1: nada · timbre2: otra vez · nada2: nada · cartel: en el cristal, un papel con el polvo de varios siglos:
 #   «Vuelvo en un momento.» · puerta: se abre la puerta sin pomo · blup: BLUP · mostrador: la Recolectora se coloca detrás del mostrador
 # manguitos: se pone unos manguitos · rollo: saca un rollo de papel de debajo del mostrador · suelta: suelta el rollo: rueda por el mostrador
 # cae: cae al suelo y sigue por el pasillo · sigue: y sigue · pierde: se pierde entre las estanterías · ofendidas: las pelusas, ofendidas, se esconden
 ('SKMOS', 0.2, [P(.8, 'timbre1'), P(1.4, 'nada1'), P(.8, 'timbre2'), P(1.4, 'nada2'), P(2.6, 'cartel'), P(1.4, 'puerta'), P(1.2, 'blup'),
   RE('Qué puntuales. Llevo la ventanilla los jueves.', k='jueves'),
   S('¿Es jueves?', 'normal', {}, k='esjueves'),
   RE('Aquí, siempre.', k='siempre', hold=.8), P(1.8, 'mostrador'), P(1.8, 'manguitos'),
   S('Vengo a dejar un pedido.', 'normal', {}, k='vengo'),
   RE('¿A nombre de quién?', k='nombre'),
   G('Mío.', k='mio'),
   RE('Naturalmente. ¿Y el titular?', k='titular'),
   S('¿Qué titular?', 'normal', {}, k='quetitular'),
   RE('El del depósito. Usted.', k='usted', hold=.8), P(1.6, 'rollo'),
   RE('No se admiten pedidos nuevos si el titular no está al corriente de pago.', k='corriente'),
   S('¿Al corriente de qué?', 'normal', ALR, k='deque'),
   RE('Del almacenaje.', k='almacenaje', hold=.7), P(1.2, 'suelta'), P(1.6, 'cae'), P(1.8, 'sigue'), P(1.6, 'pierde'),
   RE('La factura.', k='factura', hold=.9),
   S('¿Me estáis cobrando por guardar lo que me habéis quitado?', 'normal', ALR, k='cobrando'),
   RE('Guardar cuesta, querido. Hay que quitar el polvo.', k='polvo', hold=.7), P(1.8, 'ofendidas'),
   S('No pienso pagarla.', 'normal', {}, k='nopago'),
   PL('Una factura no se paga. Primero se coteja.', k='coteja'),
   S('¿Y eso qué es?', 'normal', {}, k='quees'),
   PL('Mirar si lo que pone es verdad. Línea por línea.', k='linea'),
   S('...Vamos.', 'normal', {}, k='vamos', hold=.8), P(.8)]),
 # ============================== 3 · COTEJAR ==============================
 # pasillo: el pasillo de los frascos, con la luz cálida y violeta del capítulo 5; la factura va por el suelo como una alfombra
 # fila: Pliego lee, SKI comprueba cada frasco; detrás van Brusca y una fila de pelusas, que barren
 # LAS DIEZ LÍNEAS (facturaSK() de 05_base.js las da en orden, con su pieza, su mundo, su motivo y sus instantes): cada una se ilumina cuando Pliego la lee
 #   (costado y piernaizq, que van en la misma frase; antebrazoizq, hombroizq, indice, mano, pie, hombrodcho, antebrazodcho y piernadcha) y su frasco
 #   se enciende cuando SKI la da por buena (presentes, porpim, porti, cactus, caravana, margenes, senores, otravez y porbrann). Entre la lectura y su
 #   respuesta hay 1,2 s (2,6 en la última: tarda) para que SKI mire el frasco, y es donde entran los cuatro compases de caja de música de ese mundo
 # tarda: en la última, SKI tarda · margen: Pliego ha ido apuntando al margen; se para · repasa: repasa la columna con la punta de la lengua; cuenta
 # tapa: Pliego cierra la tapa un momento · abre: cuando la abre, no dice nada de eso
 # diez: SKI mira el pasillo entero: diez frascos encendidos, en fila, hasta donde llega la luz; nunca los había visto todos juntos
 # lametones: Brusca le está dando lametones a una etiqueta · despega: se despega por una esquina · pulgar: SKI la sujeta con el pulgar para que no se la
 #   coma, y ve que por detrás hay algo escrito · vuelta: le da la vuelta · elnombre: es un nombre; el pulgar tapa la mitad; se queda mirándolo
 # siguiente: va al frasco siguiente y le da la vuelta a la etiqueta: el mismo nombre · otro: al siguiente: el mismo
 # dedo: SKI pasa el dedo por las letras · digno: Pliego cierra la tapa, muy digno · abre2: la vuelve a abrir
 ('SKCOT', 0.2, [P(3.0, 'pasillo'), P(2.4, 'fila'),
   PL('Costado derecho. Pierna izquierda, parcial. Hvítmark.', k='costado', gap=1.2), MD('piernaizq', 'Costado derecho. '),
   S('Presentes. Esas no las elegí. Fue un cañón.', 'normal', {}, k='presentes'),
   PL('Antebrazo izquierdo. Hvítmark.', k='antebrazoizq', gap=1.2),
   S('Por Pim.', 'normal', {}, k='porpim', hold=.5),
   PL('Hombro izquierdo. Las setas.', k='hombroizq', gap=1.2),
   S('Por ti. Te llevaba a cuestas.', 'normal', {}, k='porti'),
   PL('Me quejé de los baches.', k='baches'),
   S('Mucho.', 'normal', SAR, k='mucho', hold=.5),
   PL('Índice derecho. Las dunas.', k='indice', gap=1.2),
   S('Un cactus. Empezó él.', 'normal', {}, k='cactus', hold=.5),
   PL('Mano derecha, entera. Las dunas.', k='mano', gap=1.2),
   S('Por una caravana. Y por una espada normal.', 'normal', {}, k='caravana', hold=.5),
   PL('Pie izquierdo. Bajamar. Con sello.', k='pie', gap=1.2),
   S('Por tus márgenes.', 'normal', SAR, k='margenes'),
   PL('Sin márgenes no era válido.', k='valido', hold=.5),
   PL('Hombro derecho. Este almacén.', k='hombrodcho', gap=1.2),
   S('Por nueve señores que ya no estaban.', 'normal', {}, k='senores', hold=.6),
   PL('Antebrazo derecho. La Casa.', k='antebrazodcho', gap=1.2),
   S('Por ti. Otra vez.', 'normal', {}, k='otravez', hold=.5),
   PL('Pierna derecha, entera. La Fragua.', k='piernadcha', hold=.5), P(2.6, 'tarda'),
   S('Por Brann.', 'bajito', {}, k='porbrann', hold=.9), P(1.8, 'margen'),
   PL('He abierto una columna. Motivo.', k='columna'),
   S('¿Y?', 'normal', {}, k='y'),
   PL('Pone lo mismo en casi todas. Por otro.', k='porotro', hold=.7),
   S('¿Y en las que no?', 'normal', {}, k='enlasqueno'),
   PL('Un cañón y un cactus.', k='canon'),
   S('El cactus empezó él.', 'normal', {}, k='empezo'), P(2.4, 'repasa'),
   PL('...Salgo tres veces.', 'bajito', k='tresveces', hold=.8),
   S('Eres caro.', 'normal', {}, k='caro', hold=.7), P(1.8, 'tapa'), P(1.2, 'abre'), P(3.6, 'diez'),
   S('...Son muchos.', 'bajito', {}, k='muchos', hold=.8),
   G('Diecisiete por ciento.', k='diecisiete'),
   S('No te he preguntado. Esa no cuenta.', 'normal', {}, k='nocuenta'),
   G('No cuenta.', k='nocuenta2', hold=.8), P(1.8, 'lametones'), P(1.2, 'despega'), P(2.0, 'pulgar'), P(1.4, 'vuelta'), P(3.0, 'elnombre'),
   P(2.2, 'siguiente'), P(1.6, 'otro'),
   S('¿Quién te ha dicho cómo me llamo?', 'normal', {}, k='quien'),
   G('Nadie.', k='nadie'),
   S('No se lo he dicho a nadie. Ni a Brann.', 'normal', {}, k='niabrann'),
   G('Estaba dentro. Se anota todo.', k='dentro', hold=.9), P(2.4, 'dedo'),
   S('Hacía mucho que nadie me llamaba así.', 'bajito', {}, k='hacia', hold=.9),
   PL('¿Puedo leerlo?', 'bajito', k='leerlo'),
   S('No.', 'normal', {}, k='no', hold=.7), P(1.4, 'digno'), P(1.0, 'abre2'),
   PL('La factura es correcta.', k='correcta'),
   S('Ya.', 'bajito', {}, k='ya', hold=.9), P(.8)]),
 # ============================== 4 · PAGAR ==============================
 # abaco: la ventanilla; la Recolectora hace la suma con un ábaco de frascos pequeños · gira: gira el papel (el total no se lee) · lee: SKI lo lee
 # lenguacae: Pliego lo lee y se le cae la lengua · hambre: ella lo mira con mucha hambre y mucha educación
 # saca: SKI saca las dos bolsas de Brann · vuelca: las vuelca en el mostrador: monedas de Hvítmark (desde aquí, bolsas = 0)
 # muerde: la Recolectora coge una y la muerde · cuenta: cuenta: aparta una pila · pila2: y otra · pila3: y otra · tresmonedas: quedan tres monedas
 # selleva: se las lleva también · sello: sella la factura: PAGADO · impreso: pone un impreso en el mostrador · silencio: silencio
 # mira: SKI mira el impreso · mirapasillo: mira el pasillo de frascos · miracontrato: mira el contrato que ha firmado
 # manos: es la primera vez que elige: se mira las manos, los pies · cara: se toca la cara por debajo de la máscara · baja: baja la mano
 ('SKABO', 0.2, [P(2.6, 'abaco'),
   RE('Siete estancias, diez piezas, polvo aparte. Total...', k='total', hold=.3, gap=.2), P(1.2, 'gira'), P(1.2, 'lee'), P(1.4, 'lenguacae'),
   S('No tengo eso.', 'normal', {}, k='notengo'),
   RE('Se admite pago en especie.', k='especie', hold=.8), P(2.0, 'hambre'),
   S('Espera.', 'normal', {}, k='espera'), P(1.2, 'saca'), P(1.8, 'vuelca'), P(1.6, 'muerde'),
   RE('Hvítmark. De curso legal en este almacén.', k='legal'),
   S('¿En serio? Llevo siete mundos pagando con el dinero del anterior. ¿Y aquí vale el mío?', 'normal', ALR, k='enserio'),
   RE('El almacén es de allí, querido. ¿De dónde creía que era la piedra?', k='piedra', hold=.9), P(1.2, 'cuenta'), P(.9, 'pila2'), P(.9, 'pila3'),
   P(1.4, 'tresmonedas'), P(1.2, 'selleva'),
   RE('El polvo.', k='elpolvo', hold=.7),
   S('Las tres pagas. He tardado ocho capítulos en cobrarlas.', 'normal', {}, k='ocho'),
   PL('Siete.', k='sietecap'),
   S('Me han durado un salto.', 'normal', TRI, k='unsalto', hold=.7), P(1.6, 'sello'),
   RE('Al corriente. Ahora, el pedido.', k='alcorriente'), P(1.4, 'impreso'),
   RE('Los pedidos se pagan por adelantado. Dos por ciento.', k='dosporciento'),
   S('¿Dos por ciento de qué?', 'normal', {}, k='deque'),
   RE('De usted.', k='deusted', hold=.9), P(2.4, 'silencio'),
   S('El pedido es suyo. Que lo pague él.', 'normal', {}, k='quelopague'),
   G('No tengo con qué.', k='conque'),
   RE('El cliente es el señor de la piedra. El género lo pone usted. Viene siendo así desde el principio.', k='principio', hold=.9),
   P(1.2, 'mira'), P(1.4, 'mirapasillo'), P(1.4, 'miracontrato'),
   S('Si cobro, cumplo. ...Odio esa frase.', 'normal', {}, k='odio'),
   PL('Puedes elegir cuál. No lo prohíbe nada.', k='elegir'),
   S('¿Elegir?', 'normal', {}, k='elegir2', hold=.6), P(2.4, 'manos'), P(2.0, 'cara'), P(1.2, 'baja'),
   S('La oreja izquierda.', 'normal', {}, k='oreja', hold=.7),
   G('¿Por qué?', k='porque'),
   S('Total, por ese lado me hablas tú.', 'normal', {}, k='eselado', hold=.8), P(.8)]),
 # ============================== 5 · VERLO ==============================
 # gira: sin pelea, sin golpe: SKI gira la cabeza y se queda quieto · hilo: un hilo negro le sube por el cuello
 # oreja: suena un chasquido pequeño, casi educado: LA OREJA (desde aquí el parche orejaI, con orejaU 0…1 en 1,6 s, y sordoSK = 1)
 # frasco: en el mostrador hay un frasco vacío · rosa: dentro, despacio, aparece algo pequeño y rosa · tapa: la tapa se enrosca sola
 # etiqueta: una etiqueta en blanco se escribe: «Oreja izq.» · alarga: SKI alarga la mano y le da la vuelta · elnombre: por detrás, el nombre (tapado)
 # deja: lo deja en el mostrador con mucho cuidado · cerca: por el lado izquierdo, la voz de Grímr le suena ahora distinta: más cerca
 ('SKVER', 0.2, [P(2.4, 'gira'), P(2.4, 'hilo'), P(1.0, 'oreja'),
   G('Oreja izquierda. Se anota.', k='seanota', hold=.9), P(1.8, 'frasco'), P(3.0, 'rosa'), P(1.6, 'tapa'), P(2.6, 'etiqueta'),
   P(1.8, 'alarga'), P(2.4, 'elnombre'), P(2.0, 'deja'),
   S('O sea, que no se pierden.', 'bajito', {}, k='nosepierden'),
   G('No.', k='no', hold=.7),
   S('Están aquí. Todas.', 'bajito', {}, k='todas'),
   G('Todas.', k='todas2', hold=1.0), P(1.6, 'cerca')]),
 # ============================== 6 · LA PREGUNTA ==============================
 # Sin música. Tiene los silencios más largos de la serie: no se recortan.
 # pasea: SKI se pasea por delante de la ventanilla · apoya: la Recolectora se apoya en el mostrador, encantada · acta: Pliego prepara el acta
 # para: SKI se para delante del frasco de la oreja · silencio: silencio; las pelusas no respiran
 # pierdan: la respuesta (al abrirse su bocadillo, la grieta se hace un poco más larga: grietaGrimrSK pasa de 1 a 2) · espera: SKI espera; no hay más
 # bocaabierta: SKI se queda con la boca abierta; mira a Pliego · arriba: mira arriba, hacia la máscara que lleva puesta
 # calla: SKI se calla: el silencio que pesa; dura · seria: la Recolectora deja de sonreír · buena: cuando habla, no grita
 # dicta: dicta, andando · calla2: Grímr no contesta («...») · pausa: pausa · firma: firma · runa: la runa aparece sola, debajo, un poco más deprisa que antes
 ('SKPRE', 0.2, [
   S('Cobro.', 'normal', {}, k='cobro', hold=.6),
   G('Pregunta.', k='pregunta', hold=.8), P(2.2, 'pasea'), P(1.4, 'apoya'), P(1.2, 'acta'),
   S('Tengo tres. ¿Cuánto me queda? ¿Puedo volver a casa? Y la otra.', 'normal', {}, k='tres'),
   PL('Has pagado una.', k='pagadouna'),
   S('Ya.', 'normal', {}, k='ya', hold=.7), P(2.4, 'para'),
   S('¿Para qué las guardas?', 'normal', {}, k='paraque', hold=1.0), P(4.5, 'silencio'),
   G('Para que no se pierdan.', k='pierdan', hold=1.4), P(3.6, 'espera'),
   S('Eso no es una respuesta.', 'normal', {}, k='noes'),
   PL('...Es una respuesta.', 'bajito', k='sies', hold=.7),
   S('¡Pliego!', 'grito', ALR, k='pliego'),
   PL('Es verdad, contesta a lo que has preguntado y no ha dicho frío. Está mal preguntado.', k='malpreguntado', hold=.7), P(1.8, 'bocaabierta'), P(1.6, 'arriba'),
   S('Me ha hecho un SKI.', 'normal', ALR, k='unski', hold=.6),
   G('He aprendido.', k='aprendido', hold=1.0), P(4.0, 'calla'), P(3.0, 'seria'),
   S('Vale. Esa ha sido buena.', 'bajito', {}, k='buena', hold=1.0),
   S('Pliego. Contrato nuevo.', 'normal', {}, k='nuevo'),
   PL('¿Entre quiénes?', k='quienes'),
   S('Los mismos.', 'normal', {}, k='mismos', hold=.7), P(1.4, 'dicta'),
   S('Uno. Antes de saltar, se avisa.', 'normal', {}, k='uno'),
   S('Dos. Si pregunto y no quieres contestar, dices no quiero contestar. El tiempo que haga me da igual.', 'normal', {}, k='dos'),
   S('Tres. La plaza de Brann se queda apuntada. Algún día la uso.', 'normal', {}, k='plaza'),
   G('¿A cambio de qué?', k='acambio'),
   S('De que yo siga por ahí rompiéndome. Que es lo que quieres. ¿O no?', 'normal', {}, k='ono', hold=.8),
   G('...', k='calla2', hold=1.6),
   S('Eso no era una pregunta. Era un presupuesto.', 'normal', SAR, k='presupuesto', hold=.7), P(2.6, 'pausa'),
   G('No quiero contestar.', k='noquiero', hold=1.0),
   S('¿Ves? Ya funciona.', 'normal', RIS, k='funciona', hold=.7), P(1.6, 'firma'), P(1.4, 'runa'), P(.6)]),
 # ============================== 7 · EL PEDIDO ==============================
 # impreso: el impreso · lapiz: SKI coge el lápiz de la Recolectora · escribe: SKI escribe · cabeza: levanta la cabeza · rie: SKI se ríe
 # escribe2: lo escribe · sella: la Recolectora lo lee y lo sella · mira: y lo mira a él un segundo más de la cuenta; ella no se ríe
 ('SKPED', 0.2, [P(1.4, 'impreso'), P(1.4, 'lapiz'),
   S('Dicta.', 'normal', {}, k='dicta'),
   G('Un espejo.', k='espejo', hold=.8), P(1.8, 'escribe'), P(1.0, 'cabeza'),
   S('¿Un espejo? ¿Todo esto era por un espejo?', 'normal', ALR, k='todoesto'),
   G('De cuerpo entero.', k='cuerpoentero', hold=.8),
   S('Tú no tienes cuerpo.', 'normal', {}, k='nocuerpo'),
   G('No hay prisa.', k='prisa', hold=1.0), P(1.4, 'rie'), P(1.6, 'escribe2'), P(1.8, 'sella'), P(2.2, 'mira'),
   RE('¿Dónde se lo dejo?', k='donde'),
   G('Al fondo. Con los frascos.', k='alfondo', hold=.8),
   S('Presumida.', 'normal', SAR, k='presumida', hold=.8), P(.8)]),
 # ============================== 8 · EL DÉCIMO SITIO ==============================
 # nave: la nave de los Huecos, con su luz de hielo; los nueve, en sus nichos · decimo: el décimo, vacío, con la etiqueta que SKI colgó en el capítulo 5: SKI · NO HAY PRISA
 # para: SKI se para delante · descuelga: la descuelga · moja: moja el índice negro · escribe: añade debajo: NI GANAS · cuelga: la vuelve a colgar
 # nueve: mira a los nueve, uno por uno · pelusa: al pequeño le quita una pelusa del hombro · protesta: la pelusa protesta: vivía ahí · devuelve: se la devuelve
 # sienta: se sienta en la balda, delante de ellos, con las piernas colgando: una de cada color · vivo: la frase de la biblia
 # clac: lejos, en algún pasillo, un clac; solo uno · sonrie: SKI sonríe por debajo de la máscara
 ('SKSIT', 0.2, [P(3.0, 'nave'), P(2.4, 'decimo'), P(1.4, 'para'), P(1.4, 'descuelga'), P(1.0, 'moja'), P(2.6, 'escribe'), P(1.4, 'cuelga'),
   P(3.0, 'nueve'), P(1.6, 'pelusa'), P(1.2, 'protesta'), P(1.4, 'devuelve'),
   S('No os acordáis. Ya lo sé.', 'bajito', {}, k='acordais', hold=.8), P(2.6, 'sienta'),
   S('Alguien tiene que recordaros lo que era estar vivo.', 'normal', {}, k='vivo', hold=1.2),
   S('Empiezo yo. Una vez me pegó un pato.', 'normal', {}, k='pato'),
   G('Eso no consta.', k='noconsta'),
   S('A ellos les da igual.', 'normal', {}, k='igual', hold=.9), P(2.4, 'clac'), P(2.0, 'sonrie')]),
 # ============================== 9 · EL SIGUIENTE SALTO ==============================
 # depie: SKI se pone de pie · brusca: Brusca se despide de las pelusas: se lleva una, sin querer, pegada al lomo
 # contratos: Pliego guarda los dos contratos, uno encima del otro · quieto: SKI se queda quieto: es la primera vez que se lo preguntan
 # desenvaina: desenvaina a Ganga · nota: suena su nota · brilla: el suelo empieza a brillar · seanota: la primera vez que esa frase es a favor de SKI
 # abre: el suelo se abre alrededor de los tres · salta: SKI salta (por primera vez, porque quiere); Brusca y Pliego, detrás · cae: caen (el tema entero, con todo)
 ('SKSAL', 0.2, [P(1.4, 'depie'), P(2.4, 'brusca'), P(1.8, 'contratos'),
   G('¿Listo?', k='listo', hold=.9), P(2.2, 'quieto'),
   S('¿Qué hay?', 'normal', {}, k='quehay'),
   G('Peligro.', k='peligro'),
   S('¿Cuál?', 'normal', {}, k='cual'),
   G('Todos.', k='todos'),
   S('Como en casa.', 'normal', RIS, k='comoencasa', hold=.7), P(1.3, 'desenvaina'), P(2.6, 'nota'), P(2.2, 'brilla'),
   S('Y algún día, a casa de verdad. Que Brann me guarda el sitio.', 'normal', {}, k='deverdad'),
   G('Se anota.', k='seanota', hold=1.4), P(3.0, 'abre'), P(1.5, 'salta'), P(6.4, 'cae')]),
 # ============================== TARJETA FINAL ==============================
 # piedra: la losa: ÉTER: 19 % · temporada: debajo, más pequeño: FIN DE LA PRIMERA TEMPORADA · creditos
 ('SKFIN', 0.4, [P(.6, 'piedra'), G('Éter: diecinueve por ciento.', k='eter19', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(2.6, 'temporada'), P(3.0, 'creditos'), P(4.6)]),
 # ============================== DESPUÉS DE LA TARJETA · EL ESPEJO ==============================
 # Sin diálogo. pasillo: el pasillo de los frascos, vacío y en silencio · empuja: la Recolectora empuja hasta el fondo algo alto y estrecho, tapado con una sábana
 # deja: lo deja de cara a los frascos · seva: se va · sabana: la sábana resbala un poco por una esquina
 # reflejo: en el trozo de espejo que queda al aire se reflejan los once frascos, en fila; colocados por orden, de arriba abajo, casi tienen forma de alguien
 # acorde: el acorde grave de Grímr: por primera vez tiene dos notas · negro: corte a negro
 ('SKESP', 0.0, [P(2.4, 'pasillo'), P(4.0, 'empuja'), P(1.8, 'deja'), P(2.4, 'seva'), P(2.2, 'sabana'), P(2.0, 'reflejo'), P(5.6, 'acorde'), P(2.0, 'negro')]),
]
PROHIBIDO = '«»"“”‘’…'
def main():
    t, out, dl, dl2, lab, rows = 0.0, [], [], [], [], []
    prev = None
    for name, lead, items in SCENES:
        S_ = {'A': round(t, 2)}; t += lead
        def marca(k, v):
            if k in S_: raise SystemExit(f'{name}: la marca «{k}» está repetida')
            S_[k] = round(v, 2)
        for it in items:
            if it[0] in 'LJ':
                _, who, txt, mood, face, hold, gap, k, nombre = it
                if any(c in PROHIBIDO for c in txt): raise SystemExit(f'{name}: «{txt}» lleva comillas o «…» (la fuente pixel no los tiene)')
                if mood not in CPS: raise SystemExit(f'{name}: el ánimo «{mood}» no está en CPS')
                w = tw(txt, mood); t0 = t if it[0] == 'L' else prev[0]
                d = {'t': round(t0, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
                if nombre: d['nombre'] = nombre
                if k: marca(k, t0); marca(k + 'E', t0 + w + hold)
                if it[0] == 'L':
                    dl.append(d); rows.append(f'{t:7.2f}  {name:5} {who:11} {txt}')
                    prev = (t, who, txt, mood); t += w + hold + gap
                else:
                    d['con'] = prev[1]
                    dl2.append(d); rows.append(f'{t0:7.2f}  {name:5} {who:11} {txt}   (a la vez que {prev[1]})')
                    t = max(t, t0 + w + hold + gap)
            elif it[0] == 'P':
                if it[2]: marca(it[2], t); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': marca(it[1], t)
            elif it[0] == 'MD':
                if not prev or not prev[2].startswith(it[2]): raise SystemExit(f'{name}: MD «{it[1]}»: la línea anterior no empieza por «{it[2]}»')
                v = prev[0] + tw(it[2], prev[3]); marca(it[1], v); rows.append(f'{v:7.2f}  {name:5} · {it[1]} (dentro de la línea anterior)')
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · CAPÍTULO 8 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
          '   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo).',
          '   DLG2: las líneas que suenan a la vez que otra de DLG (su `con` dice con quién); se pintan en el lado contrario.',
          '   ===================================================================== */']
    for name, S_ in out: js.append(f'const {name} = {json.dumps(S_, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const DLG2 = ' + json.dumps(dl2, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    os.makedirs(os.path.join(here, 'src'), exist_ok=True)
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl) + len(dl2)} líneas')
    for name, S_ in out: print(f'  {name:6} {S_["A"]:8.2f} → {S_["END"]:8.2f}  ({(S_["END"] - S_["A"]):6.1f} s)')
if __name__ == '__main__': main()

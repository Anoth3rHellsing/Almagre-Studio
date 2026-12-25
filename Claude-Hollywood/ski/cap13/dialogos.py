"""Las desventuras de SKI · Capítulo 13 «El desagüe» (quinto de la segunda temporada) · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción) y marcas. Las líneas se colocan una tras otra según lo que tarda
en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep), así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos.
Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz):
 · `ski` · `grimr`: la máscara · `pliego`: el cofre escribano · `recolectora`: la Recolectora (ánimo `reco`: la voz `viscoso` de siempre, un pelo más suelta: está en su casa)
 · `bruto` (el mayor; taza), `neto` (corrige; dedal), `tara` (se ríe; chapa doblada), `merma` (la pequeña; la pelusa le hace de sombrero): una nota de celesta cada uno
 · `pequenos`: los cuatro a la vez (el acorde)
 Brusca y la pelusa no hablan. De Sixten y Eyvind solo se habla.
LOS CAÑOS no llevan bocadillo: C(...) los apunta en CANOS_SK (texto, placa, segundos) y los pinta la utilería como letra suelta que sale de la boca del caño, con eco.
LA RESPIRACIÓN de SKI: respiraSK(t) y respirosSK() (src/05_base.js): se oye desde el principio y es el compás de la música; desde SKCAD.burbuja no hay más.
EL NIVEL: nivelSK(t) · LAS GOTAS: gotasSK() · EL BRAZO QUE SE ALARGA y el cuerpo que encoge: estiraSK(t) · LAS COSAS: chisteraSK(t), capaSK(t), mermaSK(t).
J(...): una línea que suena A LA VEZ que la anterior; se pinta en el lado contrario.
MD('k', 'principio de la frase'), justo detrás de una línea, marca el instante en que ya se ha escrito ese principio.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'reco': 16, 'viscoso': 14, 'bruto': 16, 'neto': 18, 'tara': 19, 'merma': 12, 'pequenos': 16, 'pedante': 20, 'prisa': 34, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'seco': 18}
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
def R(big, small, col='#f3e3c0', dur=3.0): return ('R', big, small, col, dur)
def S(txt, mood='normal', face=None, k=None, hold=.35, gap=.4): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.6, gap=.5, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}
def PL(txt, mood='pedante', k=None, hold=.4, gap=.4): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
def RC(txt, k=None, hold=.5, gap=.35, mood='reco'): return L('recolectora', txt, mood, {}, hold=hold, gap=gap, k=k)
def BR(txt, k=None, hold=.5, gap=.4, mood='bruto'): return L('bruto', txt, mood, {}, hold=hold, gap=gap, k=k)
def NE(txt, k=None, hold=.45, gap=.4, mood='neto'): return L('neto', txt, mood, {}, hold=hold, gap=gap, k=k)
def TA(txt, k=None, hold=.45, gap=.4, mood='tara'): return L('tara', txt, mood, {}, hold=hold, gap=gap, k=k)
def ME(txt, k=None, hold=.7, gap=.5, mood='merma'): return L('merma', txt, mood, {}, hold=hold, gap=gap, k=k)
def PQ(txt, k=None, hold=.4, gap=.2, mood='pequenos'): return L('pequenos', txt, mood, {}, hold=hold, gap=gap, k=k)
def C(txt, placa, dur, k): return ('C', txt, placa, dur, k)
SCENES = [
 # ============================== 0 · CABECERA ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · DE CONFIANZA ==============================
 # puerta: el almacén, la puerta sin pomo; SKI sentado contra una estantería; se le oye respirar · entra: por debajo de la puerta entra una tarjeta, húmeda, empujada despacio
 # tarjeta: de cerca: LA RECOLECTORA · Compro éter · Todos los mundos. · vuelta: SKI le da la vuelta: a lápiz: Necesito a alguien de confianza. No se me ocurre nadie. Venga usted.
 # abre: la puerta se abre; ella no entra; llena el hueco; lleva LA CHISTERA EN LA MANO y las antenas despeinadas · pliego: Pliego se asoma a ver si ha oído bien
 # callado: SKI se queda sin contestación · contados: ella ya traía los cuarenta sellos contados (un montoncito en la palma) · sale: se van
 ('SKCNF', 0.0, [P(2.9, 'puerta'), P(2.1, 'entra'), P(2.4, 'tarjeta'), P(3.8, 'vuelta'),
   S('Qué bonito.', 'normal', SAR, k='bonito', hold=.6), P(2.6, 'abre'),
   RC('Caballero.', k='caballero', hold=.6),
   S('No estoy en venta.', k='enventa'),
   RC('Hoy no compro.', k='nocompro', hold=.6), P(1.8, 'pliego'),
   RC('Vengo a contratarle. Hay que cuidar de una cosa mía.', k='contratarle'),
   S('¿Y por qué yo?', k='porqueyo'),
   RC('Le encargué nueve bultos. No me los trajo.', k='bultos', hold=.8), P(2.1, 'callado'),
   S('Cuarenta sellos.', k='cuarenta', hold=.5), P(2.1, 'contados'),
   S('Grímr. ¿Peligro?', k='peligro'),
   G('No consta. No hay motivo para ir.', k='noconsta', hold=.7),
   S('Nos vamos.', k='nosvamos', hold=.5), P(1.4, 'sale')]),
 # ============================== 2 · SENTADO ==============================
 # tuberia: una caravana de TARROS CON RUEDAS baja por dentro de una tubería inmensa; en cada tarro, un viajero y una vela; ella delante, llenando el suyo; SKI; Pliego; Brusca, de pie; la pelusa en la grupa
 # rodillas: SKI con las rodillas a la altura de las orejas · las BOCAS DE CAÑO pasan a los lados, con su placa; de cada una sale letra suelta con eco (CANOS_SK): fragua, sordina, ultima, tempano
 # hvitmark: el siguiente está cegado con tablas: HVÍTMARK; se oye viento · depie: SKI se pone de pie en el tarro · mira: se sienta; lo mira hasta que deja de verse
 ('SKSEN', 0.0, [P(4.0, 'tuberia'),
   RC('Saltar es de mala educación, caballero. Se viaja sentado.', k='sentado'), P(2.4, 'rodillas'),
   C('CLONC. CLONC.', 'LA FRAGUA HONDA', 3.0, 'fragua'), C('Shhh.', 'SORDINA', 3.0, 'sordina'), C('Bue...', 'LA ÚLTIMA', 3.0, 'ultima'), C('Hace frío.', 'PUERTO TÉMPANO', 2.6, 'tempano'),
   S('Frío hace.', 'bajito', {}, k='friohace', hold=.6), P(3.4, 'hvitmark'), P(2.0, 'depie'),
   S('¿Por ese se sube?', k='sesube', hold=.5),
   RC('Por los caños solo se baja, caballero.', k='sebaja', hold=.8), P(4.1, 'mira')]),
 # ============================== 3 · EL POSO ==============================
 # cielo: la tubería se acaba y se ve TODO de golpe: un cielo de bocas de caño, como miles de lunas apagadas; abajo, muy abajo, el pantano · (EL PLANO del capítulo)
 # pantano: negro, liso, con luces que se encienden por dentro cuando algo lo roza; alrededor, un anillo de barro seco diez veces más ancho que el agua
 # gota: de un caño cae UNA gota (gotasSK): tin; cuatro puntitos de luz corren hacia ella con la boca abierta
 # bota: SKI se sienta en la orilla, se quita la bota y la sacude: un montoncito blanco (del salar) · tarro: han desaparecido los cuatro detrás de su madre; ella tapa el montoncito con un tarro, sin tocarlo, como quien caza una araña
 # asoman: por detrás de ella asoman cuatro pares de antenas
 ('SKPOS', 0.0, [P(7.4, 'cielo'), P(4.0, 'pantano'), P(5.0, 'gota'),
   S('Once mil sellos el kilo. ¿Y lo tira aquí?', k='oncemil'),
   RC('Lo devuelvo.', k='devuelvo', hold=.7),
   RC('Antes caía solo. Los mundos lo tiraban. Entonces empecé a comprarlo.', k='antes'),
   S('¿Y?', k='ye'),
   RC('Dejaron de tirarlo.', k='dejaron', hold=.7),
   S('¿Y por qué sigue comprando?', k='sigue'),
   RC('Porque ya no lo tiran.', k='yano', hold=.9), P(4.3, 'bota'),
   PQ('¡SAL! ¡SAL!', k='sal'),
   S('¡Pero si acabo de llegar!', 'grito', ALR, k='acabo', hold=.5), P(3.4, 'tarro'),
   RC('Ha estado usted con los primos. Los que heredaron la casa.', k='primos', hold=.8), P(2.1, 'asoman')]),
 # ============================== 4 · SE ENTIENDE ==============================
 # casa: un frasco tumbado, medio hundido en el barro: mesa plegable, tetera, baldas · chistera: SKI coge la chistera, que está en la silla, para sentarse · talla: de cerca, la etiqueta cosida: Talla 91. A mano. S. · quita: ella se la quita con mucha educación
 # contrato: Pliego lo pone a la luz, lo mira por detrás, le pasa la lengua · papel: de cerca: Cuidar de los pequeños. SKI firma
 # romana: ella saca la romana de bolsillo; los pesa uno por uno y apunta cada peso en su etiqueta · vuelve: SKI vuelve la cabeza: eso se lo ha dicho a él
 # merma: Merma en el platillo; la aguja baja; la Recolectora se queda mirándola · mira: ella mira a la máscara; no dice nada · pone: se pone la chistera, ya en la puerta
 # blup: se aleja por la orilla; no mira atrás
 ('SKENT', 0.0, [P(4.3, 'casa'), P(2.4, 'chistera'), P(3.0, 'talla'), P(2.0, 'quita'), P(3.1, 'contrato'),
   PL('¿Y la letra pequeña?', k='letra'),
   RC('No tiene.', k='notiene', hold=.6),
   PL('Señor. No me gusta. Se entiende.', mood='bajito', k='seentiende', hold=.6), P(3.8, 'papel'), P(2.4, 'romana'),
   RC('Bruto. Ha engordado usted. Enhorabuena.', k='bruto', gap=1.2),
   RC('Tara. Se revaloriza usted sola.', k='tara'), P(2.0, 'vuelve'), P(3.1, 'merma'),
   RC('...Igual.', k='igual', hold=.7),
   G('Ha perdido dos gramos.', k='gramos', hold=.6), P(2.2, 'mira'),
   G('...Igual.', k='igualG', hold=.8), P(2.2, 'pone'),
   RC('Nada de sal. Nada de asomarse. Y el tarro grande no se toca.', k='nada'),
   S('¿Adónde va?', k='adonde'),
   RC('A cerrar una cosa.', k='cerrar', hold=.7),
   RC('Cuídense mucho.', k='cuidense', hold=.8),
   S('A mí me dice poco.', k='poco'),
   RC('A usted le digo lo que me conviene.', k='conviene', hold=.7), P(4.3, 'blup')]),
 # ============================== 5 · LO DEL AIRE ==============================
 # fila: los cuatro en fila, mirando a SKI; SKI los mira; nadie sabe empezar; a SKI le sale vaho · piensa: SKI lo piensa de verdad · llora: Bruto se echa a llorar de pena
 # aro: SKI sopla UN ARO de vaho: sube, se ensancha, se deshace (aroSK); silencio absoluto: es lo más grande que han visto en su vida · pfff: los cuatro hinchan los carrillos; no sale nada · vuelven: los otros tres se vuelven a mirar a Merma: no habla casi nunca
 # charcos: cada uno tiene su charco de éter, que le sigue como un perro: el de Tara se hace escalera; el de Neto, un cubo; el de Bruto, una almohada; jugando, sin mirar
 # estira: SKI estira la mano negra, muy seguro · manotazo: la mano le da un manotazo en la máscara · cuenta: SKI cuenta con los dedos, serio, como en un examen · nunca: SKI abre la boca: no se lo ha preguntado nunca
 # prueba: SKI se deja llevar: la mano le rasca el lomo a Brusca (prueba) · saluda a un caño (saluda) · llama dos veces a un tarro (llama) · le roba una galleta y se la da a la cabra (galleta) · barro: SKI, a tirones detrás, acaba de cara en el barro
 # siesta: Grímr, a lo suyo · runas: las runas se quedan encendidas un buen rato
 ('SKAIR', 0.0, [P(4.1, 'fila'),
   NE('Le sale humo.', k='humo'),
   S('Es aire.', k='esaire'),
   TA('¿Y para qué lo echa?', k='paraque'),
   S('Para meter más.', k='metermas'),
   NE('¿Y por qué no se queda con el que tiene?', k='sequeda'), P(2.1, 'piensa'),
   S('...No lo sé.', k='nolose', hold=.6),
   BR('¿Y lo hace todo el rato? ¿También dormido?', k='dormido'), P(2.1, 'llora'),
   NE('¿Y la caja?', k='lacaja'),
   PL('Hace décadas que no.', k='decadas', hold=.6), P(7.2, 'aro'), P(3.3, 'pfff'),
   ME('Otra vez.', k='otravez', hold=.8), P(2.0, 'vuelven'), P(7.2, 'charcos'), P(1.8, 'estira'),
   S('Arriba. ...Arriba. ¡ARRIBA!', 'grito', {}, k='arriba', hold=.3, gap=.2), P(1.8, 'manotazo'),
   G('Peligro.', k='peligro', hold=.5),
   TA('¿Por qué le grita?', k='grita'),
   S('Para que me haga caso.', k='caso'),
   NE('¿Cuántos años tiene usted?', k='anos'), P(1.8, 'cuenta'),
   S('Oye. Se endurece con el frío. Se me nota. Y se acuerda.', k='oye', hold=.5),
   ME('¿Y qué tal está?', k='quetal'),
   S('¿Quién?', k='quien'),
   ME('La mano.', k='lamano', hold=.8), P(2.2, 'nunca'),
   ME('No se manda. Se acompaña.', k='acompana', hold=.9), P(2.8, 'prueba'), P(1.8, 'saluda'), P(2.0, 'llama'), P(2.9, 'galleta'), P(1.8, 'barro'),
   S('Ya la he acompañado.', k='acompanado'),
   NE('No. La ha seguido. Se va al lado.', k='seguido', hold=.7), P(1.6, 'siesta'),
   G('¿Cuántas horas duermen?', k='horas'),
   NE('Dieciséis. Y siesta.', k='dieciseis', hold=.6), P(2.9, 'runas')]),
 # ============================== 6 · APROXIMADAMENTE ==============================
 # alcoba: una balda larga; cada pequeño en su tarro, con un dedo de éter en el fondo · etiquetas: a lápiz: BRUTO (aprox.) · NETO (aprox.) · TARA (aprox.) · MERMA (aprox.), y debajo los pesos, tachados según van creciendo
 # taradu: Tara, dormida · dosdu: Neto y Bruto, a la vez · merma: Merma sigue despierta; su tarro está seco · palma: SKI se sienta en el suelo y pone la mano IZQUIERDA; ella se sube a la palma, da una vuelta y se queda quieta · nota: SKI LA NOTA: está fría y tiembla un poco; luego ya no tiembla
 # quieto: SKI ya no puede mover ese brazo, ni levantar la voz, ni levantarse · tarro: Tara se da la vuelta en sueños; su tarro se mueve: un dedo; otro; medio tarro fuera de la balda · mira: SKI, a cuatro metros: mira el tarro, a Merma, la mano negra
 # cae: el tarro cae · cruza: EL BRAZO NEGRO cruza la alcoba, largo y callado como una sombra, y lo recoge a un palmo del suelo (estiraSK) · coloca: lo sube; le coloca bien la taza a Bruto · apaga: apaga la vela; vuelve
 # piernas: quiere cruzar las piernas y no le llegan: le faltan dos palmos · vuelvenp: las piernas le vuelven poco a poco · grande: con los ojos ya hechos a lo oscuro, el final de la balda: EL TARRO GRANDE, limpio, con un cojín y dos dedos de éter
 # etiqueta: de cerca: SKI (aprox.) · 4,9 · 6,3 · 7,1 (tachados) · 9,4 kg · tarda: SKI tarda · nueve: en la balda de abajo, nueve más: vacíos, relucientes, con la etiqueta hacia la pared · cuentan: SKI los cuenta; sabe por qué no han venido
 # levanta: Bruto cae redondo; SKI levanta despacio la cabeza hacia la máscara que lleva puesta; no pregunta
 ('SKAPR', 0.0, [P(4.3, 'alcoba'), P(4.0, 'etiquetas'),
   PL('Cláusula primera. De las partes.', k='clausula', gap=.3), P(1.6, 'taradu'),
   PL('Considerando...', k='considerando', gap=.3), P(1.6, 'dosdu'),
   G('¿Y cómo acaba?', k='acaba', hold=.7), P(3.1, 'merma'), P(5.6, 'palma'), P(4.0, 'nota'),
   G('Treinta y un gramos. Dormida.', k='gramos', hold=.7), P(3.0, 'quieto'), P(4.8, 'tarro'), P(2.6, 'mira'),
   S('Oye. ¿Puedes?', 'bajito', {}, k='puedes', hold=.4, gap=.2), P(.9, 'cae'), P(2.6, 'cruza'), P(3.4, 'coloca'), P(2.6, 'apaga'),
   S('¿Has visto eso?', 'bajito', {}, k='visto'),
   G('No has mandado nada.', k='mandado', hold=.6),
   S('Se lo he pedido.', 'bajito', {}, k='pedido', hold=.7), P(2.2, 'piernas'),
   S('¿Por qué soy más bajo?', 'bajito', {}, k='masbajo'),
   NE('Lo que pone por un lado lo quita del otro.', k='quita', hold=.6), P(2.6, 'vuelvenp'), P(4.1, 'grande'), P(6.4, 'etiqueta'),
   BR('No se toca. Es de un señor.', k='senor'),
   S('¿De qué señor?', 'bajito', {}, k='quesenor'),
   BR('De uno que viene cuando acabe.', k='cuandoacabe', hold=.6),
   BR('¿Es usted?', k='esusted', hold=.5), P(2.6, 'tarda'),
   S('...Aproximadamente.', 'bajito', {}, k='aprox', hold=.9), P(3.6, 'nueve'),
   BR('Esos son de otros señores. No han venido. Mamá los lava los jueves.', k='jueves', hold=.7), P(3.3, 'cuentan'),
   BR('Dice que el señor de la piedra se queda lo bl...', k='piedra', hold=0, gap=0.1),
   G('HACE SUEÑO.', k='suenio', hold=.6), P(3.6, 'levanta')]),
 # ============================== 7 · HASTA CUÁNDO ==============================
 # fuera: SKI, con Merma en la mano izquierda; el agua está más lejos que antes; no cae ninguna gota · vara: la vara de la orilla: por un lado, las rayas del nivel, que bajan · rayas: por el otro, las de los pequeños, que suben: Bruto. Neto. Tara. Merma.
 # futuro: SKI pasa el dedo hacia arriba y hay muchas más: Merma, el año que viene. · Merma, el otro. · Bruto, cuando no quepa en la taza. · Aquí, sombrero nuevo.
 # gira: en medio del pantano el agua gira, muy despacio, alrededor de un punto; de un poste de la orilla sale una cadena gorda que se hunde justo allí · cartel: NO TIRAR DE LA CADENA.
 # nadie: nadie contesta: es del tamaño exacto · cuna: SKI saca rodando el tarro grande, lo pone en la orilla y acuesta a Merma en el cojín; ni se mueve · capa: se quita la capa y la echa por encima; le da a Ganga a Brusca, que la sujeta con los dientes
 # coge: COGE AIRE: se oye entero
 ('SKHAS', 0.0, [P(4.0, 'fuera'), P(2.9, 'vara'), P(2.9, 'rayas'), P(6.6, 'futuro'),
   S('Esto no ha pasado todavía.', 'bajito', {}, k='todavia', hold=.7),
   PL('Señor. Ya sé lo que le falta. No pone hasta cuándo.', k='hastacuando', hold=.7), P(3.6, 'gira'), P(2.6, 'cartel'),
   S('Ha ido a cerrar una cosa. ...¿Con qué?', k='conque', hold=.6), P(2.6, 'nadie'), P(4.6, 'cuna'),
   PL('Ese no se toca.', k='notoca'),
   S('Es mío.', k='mio', hold=.7), P(3.6, 'capa'),
   PL('Señor. El contrato dice que los cuide.', k='loscuide'),
   S('A eso voy.', k='aeso', hold=.7), P(3.2, 'coge')]),
 # ============================== 8 · LA CADENA ==============================
 # baja: dentro: silencio de agua y un corazón; SKI baja agarrado a la cadena, mano sobre mano, con los carrillos llenos; arriba, la superficie es una moneda · cosas: alrededor flotan luces y cosas que se le han caído a todo el mundo: una corona, un zapato, un piano
 # corriente: la corriente tira hacia abajo · aro: la cadena se termina en un aro; no hay tapón: se ha gastado · ella: cuatro metros más abajo, en el fondo de un embudo, ELLA, encajada en el agujero hasta los ojos, con la chistera puesta; los frascos de dentro se le van vaciando uno a uno
 # senala: SKI no puede hablar: la señala; señala arriba · muneca: se da golpecitos en la muñeca: ¿hasta cuándo? · estira: estira la izquierda: no llega; manda la negra: no le hace ni caso · nosube: SKI no sube
 # palo: mira la moneda de luz; mira abajo; se señala el pecho; se sujeta con las piernas, coge con las dos manos un palo que no existe (parte) y LO PARTE · entiende: las runas se quedan quietas: Grímr lo entiende antes que nosotros
 # corazon: el corazón, deprisa · suelta: de cerca: LA MANO QUE SUELTA LA CADENA · oscuro: cae hacia el embudo, hacia lo oscuro; no lo vemos
 # burbuja: UNA BURBUJA sale de allí, grande, entera, y sube; la seguimos: pasa el piano, pasa la corona; no suena nada, ni el corazón · quieta: llega al agua quieta; en la orilla, Merma asomada al borde del tarro · pop
 ('SKCAD', 0.0, [P(5.2, 'baja'), P(4.3, 'cosas'),
   G('Llevas veinte segundos callado. Es tu segunda mejor marca.', k='veinte', hold=.6), P(3.1, 'corriente'), P(3.4, 'aro'), P(4.3, 'ella'),
   RC('Caballero. Le he contratado para arriba.', k='paraarriba'), P(2.4, 'senala'),
   RC('No puedo. Quepo justo.', k='justo', hold=.7), P(2.2, 'muneca'),
   RC('Ya lo ha visto. No quise mentir por escrito. Es de mala educación.', k='mentir', hold=.6), P(3.6, 'estira'),
   G('Te queda aire para subir. Ahora.', k='ahora', hold=.5), P(2.0, 'nosube'),
   G('Ahogarse no es una herida. No puedo hacer nada. Sube.', k='herida', hold=.5), P(3.8, 'palo'), P(2.6, 'parte'), P(2.1, 'entiende'),
   G('...Eso sí. Más abajo.', k='masabajo', hold=.8), P(2.6, 'corazon'),
   G('No lo hagas por mí.', k='pormi', hold=1.1), P(3.2, 'suelta'), P(3.6, 'oscuro'), P(9.6, 'burbuja'), P(3.4, 'quieta'), P(1.6, 'pop'),
   ME('Ha hecho lo del aire.', k='lodelaire', hold=1.3), P(1.0)]),
 # ============================== 9 · TALLA NOVENTA Y UNO ==============================
 # fondo: SKI, de pie delante de ella, muy quieto; no se le mueven los hombros · antenas: a ella se le cierran un poco las antenas (se lo dijo ella, en Bajamar) · separa: SKI se para: ahí, antes, respiraba
 # silencio · mirasube: SKI levanta la cabeza: mira más arriba de los ojos de ella · pausa: larga · miraag: SKI no dice nada; mira el agujero; se toma todo el tiempo del mundo, porque ahora lo tiene
 # quita: se quita la chistera; la peina con un dedo que no tiene; la pone ella: copa abajo · clop: CLOP: el agua deja de girar; todo lo que iba hacia abajo se para · nieve: las luces del pantano, que caían, empiezan a subir como nieve al revés
 # otrolado: ella mira para otro lado · coge: SKI la agarra con la izquierda: está fría y es más blanda de lo que parecía; mira la derecha · brazo: el brazo sube; y sube; las piernas de SKI se acortan, y la espalda, y los hombros (estiraSK) · anilla: los dedos se cierran en el aro: clin, clin
 # cadena: en la orilla, la cadena se mueve sola; todos la miran; todos miran el cartel · come: Brusca se come el cartel · tiran: tiran todos: la cabra, la lengua de Pliego, tres babosas en fila y una pelusa · blup: BLUP
 ('SKTAL', 0.0, [P(4.0, 'fondo'),
   G('Pulmones. Los dos.', k='pulmones', hold=.7),
   RC('Caballero. ¿Qué ha hecho?', k='quehecho', hold=.6),
   S('Ahogarse no es una herida.', k='noherida', hold=.7), P(2.2, 'antenas'),
   S('Que no pone hasta cuándo y Pliego dice que así no vale y la pequeña no se duerme y el mayor llora', 'prisa', {}, k='tiron', hold=.42, gap=.05),
   S('y hay una raya para dentro de diez años y otra que pone sombrero nuevo y yo no sé hacer sombreros y...', 'prisa', {}, k='tiron2', hold=.4), P(2.2, 'separa'),
   S('...Y ya.', 'bajito', {}, k='yya', hold=.6), P(2.1, 'silencio'),
   RC('He probado con todo. Corcho. Cera. Un piano. Solo quepo yo.', k='probado'),
   G('Noventa y uno de ancho.', k='ancho', hold=.6), P(2.2, 'mirasube'),
   S('¿Qué talla tiene el sombrero?', k='talla'),
   RC('Es una chistera.', k='chistera'),
   S('Noventa y uno.', k='noventa', hold=.6), P(3.2, 'pausa'),
   RC('Eso no.', k='esono', hold=.7),
   S('¿Se queda usted antes que el sombrero?', k='antesque'),
   RC('Todo lo que tengo lo he comprado, caballero. Eso me lo dieron.', k='dieron', hold=.7),
   RC('Uno de antes que usted. Sixten. Era sombrerero.', k='sixten'),
   G('El sexto.', k='sexto', hold=.5),
   RC('Decía que para ir a pedir hay que ir bien vestida.', k='vestida', hold=.6),
   S('¿Y para quién los hacía?', k='paraquien'),
   RC('Para quien los necesitara.', k='necesitara', hold=.9), P(4.8, 'miraag'),
   RC('...Es usted insoportable.', k='insoportable', hold=.7), P(4.8, 'quita'), P(3.0, 'clop'), P(4.5, 'nieve'),
   S('El contrato. Póngale hasta hoy.', k='hastahoy', hold=.8),
   RC('Yo no nado, caballero. No tengo con qué.', k='nonado'),
   S('¿Y cómo pensaba subir?', k='comosubir'), P(2.0, 'otrolado'),
   S('Ya.', 'bajito', {}, k='ya', hold=.6), P(3.8, 'coge'),
   S('¿Puedes?', 'bajito', {}, k='puedes', hold=.5), P(4.0, 'brazo'),
   G('Te estás quedando sin ti.', k='sinti', hold=.5),
   S('Que lo use.', 'bajito', {}, k='quelouse', hold=.5), P(2.2, 'anilla'), P(2.8, 'cadena'),
   BR('¡Hay que tirar!', k='tirar', hold=.4, gap=.3),
   NE('¡Pone que no!', k='ponequeno', hold=.4, gap=.3), P(2.1, 'come'),
   NE('...Ya no lo pone.', k='yanopone', hold=.5), P(4.5, 'tiran'), P(3.0, 'blup')]),
 # ============================== 10 · UNA DE LAS CARAS ==============================
 # orilla: la Recolectora, sin sombrero: los pequeños no la habían visto nunca así · dedal: Neto se quita el dedal y se lo pone en lo alto de la cabeza: le queda ridículo · altura: SKI está al lado: mide lo mismo que Merma; se miran, por primera vez, a la misma altura
 # gota: tin: una gota; Neto comprueba la vara · calla: la Recolectora mira la raya; mira a SKI, que ha subido con más éter del que bajó; mira a la máscara, un segundo de más; se calla
 # te: el té: SKI ha recuperado su tamaño; las crías duermen amontonadas encima de Brusca, que no se atreve ni a masticar · sello: Pliego sella: CUMPLIDO; la página: Pulmones. Motivo: por alguien que no pensaba volver.
 # tiembla: la taza tiembla en el plato · remueve: SKI remueve el té, que no se va a beber, con su cuchara de madera · copia: ella se saca el frasco del papel enrollado; Pliego le pasa la lengua a su copia y se queda blanco
 # inclina: ella se inclina hacia SKI, no hacia la máscara: es la primera vez · manos: no se mueve nada; SKI se mira las manos, una de cada color · noserie: ella no se ríe; la taza a medio camino · tapa: mira a Pliego; Pliego, muy despacio, cierra la tapa · bebe: y bebe
 ('SKCAR', 0.0, [P(3.3, 'orilla'), P(4.1, 'dedal'),
   RC('Muy amable.', k='amable', hold=.8), P(3.4, 'altura'), P(2.4, 'gota'),
   NE('¡Ha subido! ¡Un dedo!', k='undedo'),
   S('Será el tapón.', k='tapon', hold=.5), P(4.5, 'calla'), P(4.3, 'te'), P(6.0, 'sello'),
   RC('Le debo la noche. Y no me gusta deber.', k='debo'),
   S('Pues dígame qué quiere este de mí.', k='este', hold=.5), P(2.0, 'tiembla'),
   RC('No puedo. Firmé.', k='firme', hold=.7), P(2.4, 'remueve'),
   S('¿Y preguntar? ¿Preguntar puede?', k='preguntar', hold=.6),
   RC('...En mil años no me lo había pedido nadie.', k='milanos', hold=.7), P(3.4, 'copia'),
   PL('Prohíbe decirlo, escribirlo y dibujarlo. De preguntar no pone nada.', k='prohibe'),
   S('¿Y qué más pone?', k='quemas'),
   PL('...Secreto profesional.', mood='bajito', k='secreto', hold=.7), P(2.8, 'inclina'),
   RC('Le voy a hacer una de las caras.', k='caras', hold=.7),
   RC('Si un día no queda nada suyo, caballero... ¿de quién será lo que quede?', k='pregunta', hold=1.1), P(4.0, 'manos'),
   S('¿Lo que quede? Mío. Yo siempre me quedo con las sobras.', k='sobras', hold=.6),
   G('Esa la conozco. Es una broma. Es la tercera vez.', k='conozco', hold=.5),
   G('Empieza a hacerme gracia.', k='gracia', hold=.8), P(2.2, 'noserie'),
   RC('¿Se lo ha dicho usted a él?', k='ael', hold=.6),
   S('Tres veces.', k='tres', hold=.5), P(3.1, 'tapa'),
   RC('Qué broma tan bien redactada.', k='redactada', hold=.9), P(2.6, 'bebe')]),
 # ============================== 11 · ME LOS APRENDO ==============================
 # capa: la alcoba; SKI recoge su capa; la máscara mira la balda de abajo · giran: SKI los gira uno a uno con la IZQUIERDA: EYVIND (aprox.); SIXTEN (aprox.) · nueve: los demás no los vemos: la cámara se queda en las runas, que se encienden nueve veces (nombresSK)
 # puerta: la Recolectora está en la puerta, con su dedal · callan: se callan los dos · duerme: en el tarro grande, encima del cojín, Merma; ya no está mate · tacha: ella saca el lápiz: tacha SKI; escribe MERMA; el aprox. lo deja
 # despedida: la orilla; todos despiertos; Merma tira de la capa de SKI · sopla: SKI se agacha, se coloca y sopla: no sale nada · nada: vuelve a soplar; se le hinchan los carrillos, por costumbre: ni vaho · piensa: Merma lo piensa
 # hilito: Merma se hincha todo lo que puede: pfff: UN HILITO DE VAHO de verdad; le da a SKI en la máscara · quieto: SKI no se mueve en un rato · suelo: se abre el suelo; la Recolectora se quita el dedal · espera: SKI espera el resto; no llega · caen
 ('SKMEL', 0.0, [P(3.6, 'capa'),
   G('¿Puedes darles la vuelta? A todos.', k='lavuelta', hold=.6), P(6.0, 'giran'), P(6.4, 'nueve'),
   S('¿Los anotas?', 'bajito', {}, k='anotas'),
   G('No. Me los aprendo.', k='aprendo', hold=1), P(2.1, 'puerta'),
   RC('Sigo esperando lo mío, señor.', k='lomio', hold=.6),
   G('No pone cuándo.', k='cuando', hold=.6), P(2.8, 'callan'),
   G('Siga lavándolos.', k='lavandolos', hold=.9), P(3.4, 'duerme'),
   RC('Se ha quedado usted sin sitio, caballero.', k='sinsitio', hold=.6),
   S('Me quedaba grande.', k='grande', hold=.7), P(6.4, 'tacha'),
   S('En Bajamar me llamó merma. Creía que era un insulto.', k='insulto'),
   RC('Es lo que se pierde por el camino. Lo único que no vendo.', k='camino', hold=1), P(3.6, 'despedida'),
   ME('Haga lo del aire.', k='haga', hold=.7), P(4.2, 'sopla'), P(4.0, 'nada'),
   ME('¿Se le ha acabado?', k='acabado', hold=.7),
   S('...Sí. Lo he gastado.', 'bajito', {}, k='gastado', hold=.9), P(2.2, 'piensa'), P(4.4, 'hilito'),
   ME('Tenga. Del mío.', k='tenga', hold=1), P(4.0, 'quieto'),
   S('Gracias.', 'bajito', {}, k='gracias', hold=1.1, gap=.9),
   G('Aviso.', k='aviso', hold=.4, gap=.3),
   S('¿Peligro?', k='peligro', hold=.3, gap=.3),
   G('Donde vamos, sí.', k='dondevamos', hold=.5),
   S('Menos mal.', k='menosmal', hold=.5), P(2.4, 'suelo'),
   RC('Cuídese.', k='cuidese', hold=.8), P(2.8, 'espera'),
   S('¿Poco?', k='poco', hold=.5),
   RC('No, caballero.', k='nocab', hold=1), P(1.8, 'caen')]),
 # ============================== 12 · UN ARO y la tarjeta ==============================
 # pasos: el almacén; pasos; se nota que falta un ruido, y se tarda en saber cuál es · runas · suspiro: SKI asiente; le suben los hombros y le bajan: un suspiro; no suena
 # sexto: pasan por delante de los nueve; el sexto, el de la capucha, tiene el antebrazo en alto; parecía que se tapaba · saludo: SKI se para; se lleva dos dedos al ala de un sombrero que no existe y le devuelve el saludo; sigue andando
 # espejo: al fondo, el espejo: un frasco se cierra solo: Pulmones. · empana: el cristal se empaña por dentro; se aclara; se empaña (respiraEspejoSK): es la respiración de SKI, la de todo el capítulo, y ahora está aquí
 # aro: coge aire; y sale UN ARO: sube por el otro lado del cristal, se ensancha y se deshace (aroSK)
 # piedra: piedra tallada: ÉTER: 60 % · Se anota. Sin música, sin respiración, sin chiste: no habla nadie · queda · negro · creditos
 ('SKARO', 0.0, [P(4.8, 'pasos'),
   S('Te he oído. Abajo.', k='teoido', hold=.6), P(2.1, 'runas'),
   S('No lo he hecho por ti.', k='porti', hold=.5),
   G('Ya.', k='yaG', hold=.5),
   S('Por si lo estabas anotando.', k='anotando', hold=.5),
   G('...No lo había anotado.', k='noanotado', hold=.9), P(3.2, 'suspiro'), P(3.3, 'sexto'), P(4.0, 'saludo'), P(3.3, 'espejo'), P(8.4, 'empana'), P(6.8, 'aro'), P(5.4, 'piedra'), P(2.8, 'queda'), P(2.2, 'negro'), P(5.0, 'creditos')]),
]
PROHIBIDO = '«»"“”‘’…'
def main():
    t, out, dl, dl2, lab, rows, canos = 0.0, [], [], [], [], [], []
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
            elif it[0] == 'C':
                _, txt, placa, dur, k = it; marca(k, t); marca(k + 'E', t + dur); canos.append({'t': round(t, 2), 'dur': dur, 'txt': txt, 'placa': placa, 'k': k}); rows.append(f'{t:7.2f}  {name:5} caño: {placa} · {txt} ({dur} s)'); t += dur
            elif it[0] == 'M': marca(it[1], t)
            elif it[0] == 'MD':
                if not prev or not prev[2].startswith(it[2]): raise SystemExit(f'{name}: MD «{it[1]}»: la línea anterior no empieza por «{it[2]}»')
                v = prev[0] + tw(it[2], prev[3]); marca(it[1], v); rows.append(f'{v:7.2f}  {name:5} · {it[1]} (dentro de la línea anterior)')
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · CAPÍTULO 13 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
          '   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo).',
          '   DLG2: las líneas que suenan a la vez que otra de DLG (su `con` dice con quién); se pintan en el lado contrario.',
          '   ===================================================================== */']
    for name, S_ in out: js.append(f'const {name} = {json.dumps(S_, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const DLG2 = ' + json.dumps(dl2, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('/* los caños: letra suelta con eco que sale de la boca de cada uno (los pinta la utilería y los toca la música) */')
    js.append('const CANOS_SK = ' + json.dumps(canos, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    os.makedirs(os.path.join(here, 'src'), exist_ok=True)
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl) + len(dl2)} líneas')
    for name, S_ in out: print(f'  {name:6} {S_["A"]:8.2f} → {S_["END"]:8.2f}  ({(S_["END"] - S_["A"]):6.1f} s)')
if __name__ == '__main__': main()

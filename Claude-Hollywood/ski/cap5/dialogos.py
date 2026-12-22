"""Las desventuras de SKI · Capítulo 5 «Los Huecos» · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who], que define ski/src/10_reparto.js):
 · `ski`: SKI, con la máscara · `grimr`: GRÍMR, la máscara (piedra tallada con runas ámbar) · `pliego`: Pliego, el cofre escribano (pergamino con lacre)
 · `recolectora`: la Recolectora (etiqueta de frasco; voz `viscoso`).
 · Brusca no habla. Los Huecos tampoco. Las pelusas chillan (sonido, sin bocadillo).
DOS A LA VEZ: J(...) es una línea que suena A LA VEZ que la anterior (los dos «Silencio.» y los dos «Hace frío.»). Va a una segunda pista, DLG2, que
99_pelicula.js pinta en el lado contrario de la pantalla que la de la pista principal. No adelanta el reloj.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase."""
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
def R(big, small, col='#e8eef8', dur=3.0): return ('R', big, small, col, dur)
def S(txt, mood='normal', face=None, k=None, hold=.35, gap=.33): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.55, gap=.4, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}
def PL(txt, mood='pedante', k=None, hold=.4, gap=.33): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
def RE(txt, k=None, hold=.6, gap=.4, mood='viscoso'): return L('recolectora', txt, mood, {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · INTRO (la cabecera de la serie) ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · CERRADO POR INVENTARIO ==============================
 # pasillo: donde lo dejó el capítulo 4: SKI de pie, la huella DENEGADO recién puesta, Brusca y Pliego detrás; nada brilla · tapa: Pliego abre la tapa, encantado
 # mira: SKI mira alrededor por primera vez · frascos: detrás de él, solo para el público, los cinco recipientes (Pierna izq. (parcial), Hombro izq., Mano dcha.,
 #   la caja de Índice dcho. y Pie izq.) · come: Brusca arranca una etiqueta en blanco de una balda vacía y se la come · apoya: SKI se apoya en una estantería vacía
 # clac: la estantería se vence · domino: caen en fila hacia la niebla, cada vez más lejos · miran: los cuatro las miran irse · lejos: clac... clac... clac...
 ('SKINV', 0.0, [P(2.8, 'pasillo'),
   S('Grímr. El siguiente. El suelo que brilla. Mi oh, no.', 'normal', {}, k='siguiente'),
   G('No hay siguiente.', k='nohay'),
   G('Cerrado por inventario.', k='cerrado', hold=.9),
   G('Alguien ha entrado. Hasta que cuadre, no sale nadie.', k='alguien'), P(.8, 'tapa'),
   PL('Es lo correcto.', k='correcto'),
   S('¡Tú no la animes!', 'grito', ALR, k='animes'), P(2.4, 'mira'),
   S('O sea, que esto es un sitio. Yo creía que era un rato.', 'normal', {}, k='sitio'),
   G('Es el almacén.', k='almacen'),
   S('Tú dijiste la sala de espera.', 'normal', {}, k='sala'),
   G('Tú esperabas.', k='esperabas', hold=.9), P(3.4, 'frascos'), P(1.6, 'come'),
   S('¿Y estas, vacías?', 'normal', {}, k='vacias'),
   G('Es sitio.', k='essitio'),
   S('¿Para qué?', 'normal', {}, k='paraque'),
   G('Para lo que falta.', k='falta', hold=1.0),
   P(1.4, 'apoya'),
   S('Peores salas de espera he visto. En Bajamar había que coger núm...', 'normal', SAR, k='peores', hold=.05, gap=.1),
   P(1.0, 'clac'), P(4.6, 'domino'), P(1.8, 'miran'),
   S('...Ya parará.', 'bajito', {}, k='parara'),
   G('No. El pasillo no se acaba.', k='noacaba'),
   G('Estanterías: varias. Se anota.', k='varias', hold=.9), P(2.0, 'lejos')]),
 # ============================== 2 · PARTIDA DOBLE ==============================
 # cruz: SKI de pie con los brazos en cruz, como en el sastre; Grímr canta las partidas y Pliego las toca con la punta de la lengua, como con una cinta métrica
 # silencio (dos a la vez) · suela: SKI levanta la bota y se mira la suela (DENEGADO); la baja: otra huella · nocontesta: Pliego espera con la pluma en alto;
 #   SKI lleva un rato agachado mirando algo en el suelo · baba: SKI señala el suelo · rastro: el rastro brillante, que se va en dirección contraria a las estanterías caídas
 # andar: SKI echa a andar; Brusca lo sigue; Pliego recoge la lengua y va detrás, a saltitos
 ('SKPAR', 0.2, [P(1.5, 'cruz'),
   G('Pierna izquierda, parcial.', k='pierna'),
   PL('Presente.', k='presente1'),
   G('Índice derecho. Mano derecha.', k='indice'),
   PL('Alto. El índice va dentro de la mano. Está anotado dos veces.', k='alto'),
   G('El dedo fue primero. La mano, después. Son dos asientos.', k='asientos'),
   PL('Es doble contabilidad.', k='doble'),
   G('Es orden.', k='orden', hold=.7),
   S('¿Me sobra un dedo o me falta una mano?', 'normal', ALR, k='sobra'),
   G('Silencio.', k='silencio', hold=.8), J(PL('Silencio.', k='silencio2', hold=.8)),
   PL('Lo negro cuadra. Ahora, la otra columna.', k='columna'),
   G('No hay otra columna.', k='nocolumna'),
   PL('Partida doble. Todo lo que entra sale de algún sitio. Aquí entra éter. ¿Qué sale?', k='partida', hold=.8), P(1.7, 'nocontesta'),
   G('Hace frío.', k='frio1', hold=.9),
   S('¿Frío? Tú no tienes ni cuello.', 'normal', SAR, k='cuello'),
   PL('No contesta. Consta.', 'bajito', k='consta'), P(.7, 'baba'),
   S('Eh, contables. Vuestro alguien ha dejado baba.', 'normal', {}, k='contables'), P(2.0, 'rastro'),
   G('Síguelo.', k='siguelo'),
   S('¿Pagas?', 'normal', {}, k='pagas'),
   G('No.', k='no', hold=.6),
   S('Entonces es un paseo.', 'normal', SAR, k='paseo'), P(2.3, 'andar')]),
 # ============================== 3 · EL PASEO ==============================
 # huellas: andando; el rastro a un lado y detrás DENEGADO, DENEGADO, DENEGADO · pelusas: ojos bajo las baldas; una sale, huele una huella, lee el sello y la rodea
 # cajas: cambia la sección: cajas de madera con etiquetas en runas · abre: SKI abre una: una bota, una cuchara y un papel doblado · prueba: Pliego lo prueba con la lengua
 # cuello: Brusca estira el cuello hacia el papel; SKI le pone la mano delante · sorpresa: se miran; él también se sorprende
 # guarda: guarda el contrato y cierra la caja; Brusca, digna, se come la etiqueta de la caja · estatua: siguen; al fondo, en una balda alta, la figura negra
 # escucha: SKI se para: el clac suena ahora por delante
 ('SKPAS', 0.2, [P(2.6, 'huellas'),
   P(3.4, 'pelusas'), P(2.1, 'cajas'), P(2.8, 'abre'), P(1.2, 'prueba'),
   PL('Contrato de mercenario. Antiguo.', k='contrato'),
   S('¿Otro mercenario? ¿Aquí?', 'normal', ALR, k='otro'),
   PL('Cobraba el triple que tú.', k='triple'),
   S('No lo digas.', 'normal', SAR, k='nolodigas'),
   PL('Y por adelantado.', k='adelantado', hold=.7), P(1.4, 'cuello'),
   S('Ese no.', 'normal', {}, k='eseno', hold=.5), P(1.6, 'sorpresa'),
   S('...No sé por qué. Ese no.', 'bajito', {}, k='nose', hold=.7), P(2.8, 'guarda'), P(1.8, 'estatua'),
   S('Mira. Una estatua. Por fin alguien con un poco de gusto.', 'normal', {}, k='gusto'),
   G('No es una estatua.', k='noestatua'),
   S('¿Y qué es?', 'normal', {}, k='quees'),
   G('Hace frío.', k='frio2', hold=.9),
   P(2.0, 'escucha'),
   S('¿Eso no se había ido por allí? ¿Por qué suena por delante?', 'normal', ALR, k='pordelante'),
   G('El pasillo es redondo.', k='redondo'),
   S('Has dicho que no se acababa.', 'normal', {}, k='acababa'),
   G('Los redondos no se acaban.', k='redondos', hold=.9),
   PL('Entonces lo que se cae... vuelve.', 'bajito', k='vuelve', hold=.7),
   S('¿Cuánto tarda?', 'normal', ALR, k='tarda'),
   G('Se está anotando.', k='anotando', hold=1.0), P(1.0)]),
 # ============================== 4 · LA VISITA ==============================
 # nave: el pasillo se abre en una nave; en medio, donde acaba el rastro, una mesa plegable con mantel, tetera humeante, dos tazas y una romana · chistera: se la quita
 # dentro: dentro de su cuerpo, entre los frascos, flota de pie una figura negra pequeña · inclina: hacia la máscara, muy cortés · FRIO: todas las runas, enorme
 # silencio: las pelusas se esconden; una taza tiembla en su plato · frio4 (dos a la vez, por encima de la cabeza de SKI) · sirve: una taza que nadie va a beber
 # costados: enseña los costados: no tiene con qué · lengua: Pliego desenrolla la lengua · firma: SKI firma sin leer; Pliego lo mira firmar
 ('SKVIS', 0.2, [P(3.1, 'nave'), P(1.4, 'chistera'),
   RE('Caballero. Qué puntualidad. Le esperaba dentro de dos mundos.', k='puntualidad'),
   S('¿Cómo ha entrado?', 'normal', ALR, k='entrado'),
   RE('Por debajo de la puerta.', k='puerta', hold=.8),
   S('¿Hay puerta? ¿Hay PUERTA?', 'grito', ALR, k='haypuerta'),
   G('Hace frío.', k='frio3', hold=.8), P(2.2, 'dentro'), P(1.4, 'inclina'),
   RE('He venido por las cáscaras. A usted no le hacen falta. Usted se queda con lo blan...', k='cascaras', hold=.05, gap=.05),
   G('HACE FRÍO.', k='FRIO', hold=1.0, mood='grito'), P(2.2, 'silencio'),
   RE('...Ah. No lo sabe.', k='nolosabe', hold=.9),
   S('¿Qué no sé?', 'normal', ALR, k='quenose'),
   RE('Qué torpeza la mía. Hace un frío espantoso.', k='torpeza'),
   G('Hace frío.', k='frio4', hold=.9), J(RE('Hace frío.', k='frio4b', hold=.9)),
   S('¡Dejad de hablar por encima de mi cabeza! ¡Es MI cabeza!', 'grito', ALR, k='cabeza'),
   G('Es compartida.', k='compartida', hold=1.0), P(1.9, 'sirve'),
   RE('A lo nuestro. Me debe usted cuarenta sellos.', k='cuarenta'),
   S('Dijo que era una inversión.', 'normal', {}, k='inversion'),
   RE('Y las inversiones rinden. Necesito un mozo: nueve bultos. Yo no tengo con qué.', k='mozo'), P(1.7, 'costados'),
   S('¿Bultos de qué?', 'normal', {}, k='bultos'),
   RE('Negros. Rígidos. No se quejan.', k='rigidos', hold=.8),
   S('Como los clientes que a mí me gustan.', 'normal', SAR, k='clientes'), P(1.0, 'lengua'),
   PL('Porte de nueve bultos. Cuarenta sellos, ya cobrados. Firme.', k='porte'), P(2.0, 'firma'),
   PL('...No lo ha leído.', 'bajito', k='noleido', hold=.7),
   S('Si cobro, cumplo. Y ya he cobrado.', 'normal', {}, k='cumplo', hold=.8), P(1.0)]),
 # ============================== 5 · LOS BULTOS ==============================
 # trepa: SKI trepa a la balda · balda: larga, de pino, con nichos: ocho figuras negras y la silueta limpia de la novena en el polvo; cada una con LOTE 1, LOTE 2… en la frente
 # carga: se carga la primera a la espalda · pecho: mira por el agujero del pecho: una familia de pelusas lo mira a él · mano: el brazo le cuelga junto al suyo: las dos manos negras
 # depie: la pone de pie delante: la misma altura, los mismos hombros · para: LA MÚSICA SE PARA; solo queda el clac, lejos
 # silencio: SKI se mira la mano de éter y la pone junto a la del Hueco; no dice nada (el silencio más largo de la serie) · etiqueta: ve la etiqueta de runas de la muñeca
 # skuggi: la gira hacia la luz: skuggi · todos: la del segundo, la del tercero… cada vez más deprisa, hasta el último · abajo: plano desde abajo, la mesa
 ('SKBUL', 0.2, [P(2.8, 'trepa'), P(2.6, 'balda'), P(2.2, 'carga'),
   S('No pesa nada.', 'normal', {}, k='nopesa'),
   G('Está vacío.', k='vacio'),
   S('¿De qué?', 'normal', {}, k='deque'),
   G('De todo lo demás.', k='lodemas', hold=1.0), P(2.6, 'pecho'),
   S('Al menos aquí vive alguien.', 'bajito', {}, k='vive', hold=.8), P(2.8, 'mano'), P(2.8, 'depie'),
   S('...Se parece a mí.', 'bajito', {}, k='parece', hold=.6),
   G('Te pareces tú. Él estaba antes.', k='estaba', hold=1.0),
   S('La cueva. Erais vosotros. ¿Qué sois?', 'normal', {}, k='conozco'),
   G('Hace fr...', k='frio5', hold=.05, gap=.05),
   S('No. Frío, no.', 'normal', {}, k='friono', hold=.8), P(2.3, 'para'),
   G('Portadores.', k='portadores', hold=1.0),
   S('¿Y qué les pasó?', 'bajito', {}, k='paso'),
   G('Se terminaron.', k='terminaron', hold=1.0),
   S('¿Se murieron?', 'bajito', {}, k='murieron'),
   G('No se anotó ninguna muerte. Se terminaron.', k='muerte', hold=1.2), P(6.0, 'silencio'), P(1.7, 'etiqueta'),
   S('Esto sí lo sé leer. Me lo dijiste en la cueva.', 'bajito', {}, k='leer'), P(2.2, 'skuggi'), P(3.2, 'todos'),
   S('...¿A todos nos llamas igual?', 'normal', {}, k='igual'),
   G('Es más fácil de anotar.', k='facil', hold=1.0),
   S('Yo creía que era mío. Por lo del misterio.', 'bajito', TRI, k='mio'),
   G('No.', k='nomio', hold=.9),
   S('Lo acorté y todo.', 'bajito', TRI, k='acorte', hold=1.0), P(1.4, 'abajo'),
   RE('¿Baja ya el primero, caballero? Se enfría el té.', k='te', hold=.9), P(1.2)]),
 # ============================== 6 · DOCUMENTACIÓN ==============================
 # baja: SKI baja con las manos vacías · lote1: arriba, Brusca se ha subido como se suben las cabras; arranca LOTE 1 de una frente y se la come
 # lote2: se come LOTE 2 mirando a la Recolectora a los ojos · lote3 · lameton: la Recolectora se señala un frasco de dentro con un papel enrollado; Brusca baja,
 #   se acerca, se lo piensa, le da un lametón de prueba: cara de asco · chillido: uno, dos · estampida: cientos de pelusas cruzan la nave entre las patas de la mesa;
 #   las tazas saltan; el clac ya no está lejos · tapa: la Recolectora le pone la tapa a la tetera
 ('SKDOC', 0.2, [P(2.4, 'baja'),
   S('No los llevo.', 'normal', {}, k='nollevo', hold=.6),
   RE('Ha firmado.', k='firmado'),
   PL('Ha firmado.', k='firmado2'),
   S('¿Tú de qué lado estás?', 'normal', ALR, k='lado'),
   PL('Del papel.', k='papel', hold=.7),
   S('Son gente.', 'normal', {}, k='gente', hold=.6),
   RE('Eran. Ahora son cuarenta y un kilos de género magnífico.', k='genero'),
   S('En Bajamar yo era el lote treinta y uno.', 'normal', {}, k='lote31'),
   RE('Y qué bien le sentaba el número.', k='sentaba', hold=.8), P(2.8, 'lote1'),
   RE('No me mire así. Yo no los vacié.', k='vacie', hold=.9),
   S('...¿Y quién los vac...?', 'bajito', ALR, k='quien', hold=.05, gap=.1), P(2.4, 'lote2'),
   RE('Señorita. Eso es documentación.', k='documentacion'), P(1.8, 'lote3'),
   RE('Tengo copia.', k='copia', hold=.8), P(4.4, 'lameton'),
   P(1.0, 'chillido'), P(3.9, 'estampida'),
   G('Peligro. Detrás.', k='peligro'),
   S('¿Para quién?', 'normal', ALR, k='paraquien'),
   G('Para el inventario.', k='inventario'),
   S('¿¡Y para mí!?', 'grito', ALR, k='parami'),
   G('También. Se anotaría.', k='anotaria', hold=.9), P(1.6, 'tapa'),
   RE('Yo no corro, caballero. No tengo con qué.', k='nocorro', hold=.9), P(.8)]),
 # ============================== 7 · LA VUELTA ==============================
 # llegan: por el otro lado de la nave, de la niebla, llegan las estanterías cayendo, cada una más grande en cuadro · planta: SKI se planta contra la última en pie
 # clac1: la de detrás le cae encima; aguanta con la espalda · ganga: clava a Ganga de puntal: se dobla hacia el otro lado y, un segundo, está recta · boing: vuelve a su curva; resbala un palmo
 # topetazo: Brusca toma carrerilla y embiste · calzo: Pliego se mete debajo de una pata · nobasta: otra estantería cae sobre el montón; SKI resbala; la balda de los Huecos tiembla
 # guardia: el de la postura de guardia se vuelca, cae rígido y queda encajado entre la estantería y el suelo: aguanta · lomira · entiende
 # caen: Brusca salta por la balda empujando con la cabeza; van cayendo uno a uno, cada postura un puntal: ocho · falta: falta un hueco en la fila, donde la madera cruje
 # blup: la figura pequeña le sale del cuerpo a la Recolectora, brillante de baba, y encaja · diez: plano general de frente: diez figuras en fila, nueve negras y una en color
 # clac2: la última ficha cae sobre el montón y la fila no se mueve · polvo: polvo; una pelusa le aterriza a SKI en la cabeza · crac: el hombro derecho · eter: sube por la tela y se cierra
 # mueve: sigue aguantando; mueve un hombro, mueve el otro · momento · viaje: la cámara se va sola por el pasillo hasta los frascos del principio
 # plop: un frasco vacío se llena · escribe: la etiqueta se escribe sola: Hombro dcho. · pareja: junto a Hombro izq. · eco: de vuelta en la nave, el plop llega con eco
 # calla: silencio en todo el almacén, por primera vez · uno: muy lejos, uno solo: clac
 ('SKVUE', 0.2, [P(4.4, 'llegan'), P(1.6, 'planta'), P(1.3, 'clac1'), P(1.9, 'ganga'),
   S('¡Mírala! ¡RECTA!', 'grito', RIS, k='recta', hold=.4), P(1.2, 'boing'), P(1.9, 'topetazo'), P(1.0, 'calzo'),
   PL('Soy mobiliario. Sé estar.', k='mobiliario', hold=.7), P(2.3, 'nobasta'), P(2.7, 'guardia'), P(1.5, 'lomira'),
   S('...Gracias.', 'bajito', {}, k='gracias', hold=.9), P(1.1, 'entiende'),
   S('¡Brusca! ¡Los demás! ¡Tíralos!', 'grito', ALR, k='tiralos'), P(5.4, 'caen'), P(1.5, 'falta'),
   RE('Permítame. El género no se golpea.', k='permitame', hold=.6), P(1.8, 'blup'), P(4.8, 'diez'), P(1.5, 'clac2'), P(1.7, 'polvo'),
   S('Diez. Somos diez. Y cobramos todos lo mismo.', 'bajito', {}, k='somos'),
   G('Nada.', k='nada', hold=.7),
   S('Eso.', 'bajito', {}, k='eso', hold=.7), P(1.0, 'crac'), P(2.2, 'eter'),
   G('Hombro derecho. Se anota.', k='hombro', hold=.9), P(2.0, 'mueve'),
   S('...Ya no me duele ninguno de los dos.', 'bajito', {}, k='duele', hold=.8), P(1.0, 'momento'),
   S('No sé si eso es bueno.', 'bajito', TRI, k='bueno', hold=.9),
   G('Es simétrico.', k='simetrico', hold=1.0), P(3.0, 'viaje'), P(1.3, 'plop'), P(2.6, 'escribe'), P(1.6, 'pareja'), P(.8, 'eco'),
   S('¿Qué ha sido eso?', 'normal', ALR, k='quehasido'),
   G('Hace frío.', k='frio6', hold=.8),
   S('Siempre que dices eso, pasa algo.', 'normal', {}, k='siempre'),
   G('Correcto.', k='correcto', hold=.7),
   S('¿Y qué pasa?', 'normal', {}, k='quepasa'),
   G('Frío.', k='frio7', hold=1.0), P(2.6, 'calla')]),
 # ============================== 8 · NUEVE BULTOS ==============================
 # montaje: SKI devuelve los Huecos a su balda, cada uno a su silueta de polvo, de dos en dos (uno en cada hombro); al fondo, las pelusas levantan las estanterías en cuadrilla
 # pequeno: coloca al último, el pequeño, todavía pegajoso; le quita el polvo con la manga; la familia de pelusas vuelve a su pecho · mesa: baja y se planta delante de la mesa
 # lee: Pliego lee la lengua · tarda: la Recolectora tarda en contestar · verguenza: se quita la chistera, avergonzada · tarro: saca el tarro de SKI (aprox.), tacha 6,3 kg y escribe 7,1 kg
 # pliega: pliega la mesa y se pone la chistera · seva: se desliza hasta una puerta de madera que nadie había visto, se aplana y pasa por debajo
 # pedidos: al lado de la puerta, una ventanilla con la persiana echada y un cartel con polvo: PEDIDOS · CERRADO; la cámara se queda un segundo de más · palpa: SKI palpa la puerta
 ('SKNUE', 0.2, [P(9.0, 'montaje'), P(3.4, 'pequeno'), P(1.8, 'mesa'),
   S('Nueve bultos. Llevados.', 'normal', {}, k='llevados', hold=.7), P(1.0, 'lee'),
   PL('Porte de nueve bultos. No dice adónde. Cumplido.', k='cumplido', hold=.9), P(2.4, 'tarda'),
   RE('...Lo redacté con prisa. Yo. Con prisa.', k='prisa', hold=.9), P(1.6, 'verguenza'),
   S('Estoy aprendiendo.', 'normal', SAR, k='aprendiendo'),
   G('Lo has hecho bien.', k='bien', hold=.9),
   S('Se anota.', 'normal', {}, k='seanota', hold=.9), P(3.8, 'tarro'),
   RE('El hombro. Enhorabuena otra vez. Se revaloriza usted solo.', k='revaloriza'),
   S('Usted está esperando al décimo.', 'normal', {}, k='decimo'),
   RE('Yo espero, caballero. A qué, lo decide usted.', k='espero', hold=1.1), P(2.6, 'pliega'),
   RE('Cuídese poco.', k='cuidese', hold=1.2), P(3.6, 'seva'), P(2.4, 'pedidos'), P(2.0, 'palpa'),
   S('No tiene pomo.', 'normal', {}, k='pomo'),
   G('Por dentro, no.', k='pordentro', hold=1.2), P(1.0)]),
 # ============================== 9 · EL DÉCIMO SITIO ==============================
 # balda: los nueve en su sitio y, a la derecha del último, un hueco más: limpio, con un clavo y una etiqueta de runas ya colgada (skuggi) · ve: SKI la ve · descuelga
 # escribe: le da la vuelta y escribe con el índice derecho, que es de éter y pinta negro: SKI · piensa · nohayprisa: añade debajo NO HAY PRISA · cuelga
 # sienta: se sienta en el borde de la balda, con los pies colgando, al lado de los nueve · hombro: Brusca se sube y le apoya la cabeza en el hombro derecho; él no lo nota
 # espera: ella espera un momento · pierna: se baja y se apoya en su pierna derecha; él le rasca la cabeza sin mirar, con la mano izquierda
 # anota: abajo, Pliego escribe · pagina: el público ve la página: ENTRA: éter, un hombro. / SALE: (en blanco) · cierra: cierra la tapa
 ('SKDEC', 0.2, [P(3.1, 'balda'), P(2.0, 've'), P(1.6, 'descuelga'), P(3.0, 'escribe'), P(1.4, 'piensa'), P(2.8, 'nohayprisa'), P(1.4, 'cuelga'),
   G('Eso no es un asiento válido.', k='valido'),
   S('Va en mayúsculas. Vale doble.', 'normal', SAR, k='doble', hold=.8), P(2.0, 'sienta'),
   S('¿Te sabes sus nombres? Los de antes.', 'bajito', {}, k='nombres'),
   G('Sí.', k='si1', hold=.7),
   S('¿Y el mío?', 'bajito', {}, k='elmio'),
   G('Sí.', k='si2', hold=1.0),
   S('Pues ese no lo apuntes en ningún sitio.', 'normal', {}, k='noapuntes'),
   G('Ya está apuntado.', k='apuntado', hold=1.0),
   S('Entonces táchalo. Pon SKI. Con mayúsculas.', 'normal', {}, k='tachalo'),
   G('...Se anota.', k='seanota', hold=1.2), P(3.0, 'hombro'), P(2.0, 'espera'), P(3.0, 'pierna'), P(1.2, 'anota'), P(3.3, 'pagina'), P(1.0, 'cierra'),
   S('¿Qué apuntas tú?', 'normal', {}, k='apuntas'),
   PL('Gastos.', k='gastos', hold=1.2), P(1.2)]),
 # ============================== 10 · EL SIGUIENTE SALTO ==============================
 # brilla: el suelo empieza a brillar; Pliego se cierra; Brusca traga · abre: el suelo se abre · atras: antes de caer, SKI mira atrás: la balda, los nueve y el décimo sitio
 # nocontesta · cae · porcelana: por un instante, una cara de porcelana del tamaño de una luna abre un ojo de cristal: clic
 ('SKSAL', 0.2, [P(0.8, 'quieto'),
   G('Nueve. Cuadra. Abierto.', k='cuadra', hold=.8), P(1.8, 'brilla'),
   S('Espera. Uno sin peligro. Me lo debes: te he salvado el inventario.', 'normal', {}, k='espera'),
   G('No es una deuda.', k='nodeuda'),
   PL('Es una deuda. Lo tengo apuntado.', k='deuda'),
   S('¿Y ahora de qué lado estás?', 'normal', {}, k='lado'),
   PL('Del papel.', k='papel', hold=.8),
   G('...Una casa de muñecas.', k='munecas', hold=1.0),
   S('¿Y dónde está la trampa?', 'normal', SAR, k='trampa'),
   G('Es grande.', k='grande', hold=.9),
   S('¿Cómo de gr...?', 'normal', ALR, k='comode', hold=.05, gap=.1), P(1.0, 'abre'), P(2.2, 'atras'),
   S('Grímr. ¿Cuánto llevo?', 'bajito', {}, k='cuanto', hold=1.0), P(2.4, 'nocontesta'), P(1.8, 'cae'), P(3.6, 'porcelana')]),
 # ============================== TARJETA FINAL ==============================
 # piedra · clac: debajo, muy lejos, un último clac · creditos
 ('SKFIN', 0.4, [P(.6, 'piedra'), G('Éter: once por ciento.', k='eter11', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(2.0, 'clac'), P(3.0, 'creditos'), P(6.0)]),
]
def main():
    t, out, dl, dl2, lab, rows = 0.0, [], [], [], [], []
    prev = None
    for name, lead, items in SCENES:
        S_ = {'A': round(t, 2)}; t += lead
        for it in items:
            if it[0] == 'L':
                _, who, txt, mood, face, hold, gap, k, nombre = it
                d = {'t': round(t, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
                if nombre: d['nombre'] = nombre
                if k: S_[k] = round(t, 2)
                w = tw(txt, mood); dl.append(d); rows.append(f'{t:7.2f}  {name:5} {who:8} {txt}')
                if k: S_[k + 'E'] = round(t + w + hold, 2)
                prev = (t, who); t += w + hold + gap
            elif it[0] == 'J':
                _, who, txt, mood, face, hold, gap, k, nombre = it
                t0, con = prev
                d = {'t': round(t0, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold, 'con': con}
                if k: S_[k] = round(t0, 2); S_[k + 'E'] = round(t0 + tw(txt, mood) + hold, 2)
                dl2.append(d); rows.append(f'{t0:7.2f}  {name:5} {who:8} {txt}   (a la vez que {con})')
                t = max(t, t0 + tw(txt, mood) + hold + gap)
            elif it[0] == 'P':
                if it[2]: S_[it[2]] = round(t, 2); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': S_[it[1]] = round(t, 2)
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · CAPÍTULO 5 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

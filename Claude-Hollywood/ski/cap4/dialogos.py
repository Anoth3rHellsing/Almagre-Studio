"""Las desventuras de SKI · Capítulo 4 «Precio por kilo» · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who], que define ski/src/10_reparto.js):
 · `ski`: SKI. Antes de la máscara habla desde la sombra del casco; después, con la máscara (la cara la pone la escena, no el bocadillo).
 · `grimr`: GRÍMR, la máscara. Voz de piedra, lenta. Su bocadillo es piedra tallada con runas ámbar.
 · `brann`: Brann Hollvard, minotauro, capitán de la Compañía Gris. `pim`: Pim, el trasgo más joven. `trasgos`: los de la Compañía, a coro.
 · `pliego`: Pliego, el cofre mímico escribano (pergamino con lacre), ya escribano de SKI.
 · `recolectora`: la Recolectora, limo babosa con chistera que compra éter al peso (etiqueta de frasco; voz `viscoso`).
 · `lenguado`: don Lenguado, el aduanero · `globo`: el Negociado 14, pez globo · `octavia`: doña Octavia, la pulpa de los ocho sellos
   · `funcionario`: un pez de ventanilla · `burbujero`: el caballito de mar del quiosco. Todos con el bocadillo de impreso y la voz `impreso`.
 · `estoque`: don Estoque, el Alguacil Mayor, pez espada (bando con orla; voz `estoque`).
 · Brusca no habla. Los peces de la cola tampoco: suspiran.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas angulares."""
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
def P(s, k=None): return ('P', s, k)
def M(k): return ('M', k)
def R(big, small, col='#e8eef8', dur=3.0): return ('R', big, small, col, dur)
def S(txt, mood='normal', face=None, k=None, hold=.35, gap=.4): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.6, gap=.5): return L('grimr', txt, 'grimr', {}, hold=hold, gap=gap, k=k)
def B(txt, k=None, hold=.4, mood='brann'): return L('brann', txt, mood, {}, hold=hold, k=k)
CASCO = {'casco': True}                          # SKI antes de la máscara: casco con la visera bajada, dos puntos en la sombra
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}

def PL(txt, k=None, hold=.4, mood='pedante'): return L('pliego', txt, mood, {}, hold=hold, k=k)
def RE(txt, k=None, hold=.6, mood='viscoso'): return L('recolectora', txt, mood, {}, hold=hold, gap=.5, k=k)
def LE(txt, k=None, hold=.45, mood='impreso'): return L('lenguado', txt, mood, {}, hold=hold, k=k)
def GL(txt, k=None, hold=.45, mood='impreso'): return L('globo', txt, mood, {}, hold=hold, k=k)
def OC(txt, k=None, hold=.45, mood='impreso'): return L('octavia', txt, mood, {}, hold=hold, k=k)
def FU(txt, k=None, hold=.45, mood='impreso', nombre=None): return L('funcionario', txt, mood, {}, hold=hold, k=k, nombre=nombre)
def BU(txt, k=None, hold=.45, mood='impreso'): return L('burbujero', txt, mood, {}, hold=hold, k=k)
def ES(txt, k=None, hold=.45, mood='estoque'): return L('estoque', txt, mood, {}, hold=hold, k=k)
SCENES = [
 # ============================== 0 · INTRO (la cabecera de la serie) ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · ATERRIZAJE EN EL MAR ==============================
 # tunel · chof: caen a mar abierto · hunde: azul cada vez más oscuro, rayos de sol · mofletes: SKI aguanta el aire · brusca: se hunde de pie, masticando
 # pliego: baja a plomo, dos peces lo miran pasar · fondo: tocan fondo junto al quiosco · pop: el burbujero le encaja la burbuja
 # respira · yellos, cabra, papel: por qué Brusca y Pliego no llevan burbuja · mira: el burbujero mira el frasco, el mar, a SKI · cangrejito: Pliego escupe uno · encoge: la burbuja ya es algo más pequeña
 ('SKMAR', 0.0, [P(3.4, 'tunel'), P(1.6, 'chof'), P(4.4, 'hunde'), P(2.6, 'mofletes'), P(2.4, 'brusca'), P(3.2, 'pliego'),
   S('¡Blub! ¡BLUB!', 'grito', ALR, k='blub', hold=.3),
   G('Ahogarse no es una herida. No se anota.', k='ahogarse'),
   S('¿¡Blub!?', 'grito', ALR, k='blub2', hold=.3),
   G('Es una observación.', k='observacion', hold=.8), P(2.8, 'fondo'), P(1.4, 'pop'),
   BU('Burbuja de cortesía. Quince minutos. Luego, tarifa.', k='cortesia'), P(1.6, 'respira'),
   S('¿Y ellos? ¿No respiran?', 'normal', {}, k='yellos'),
   BU('La cabra respira cuando quiere.', k='cabra', hold=.9),
   BU('Y el cofre tiene tanto papel que no ha respirado en décadas.', k='papel', hold=.7),
   S('Pago ahora. Tengo diecisiete gotas.', 'normal', {}, k='pago'), P(3.4, 'mira'),
   BU('Caballero. Me ofrece agua.', k='agua', hold=.9), P(1.6, 'cangrejito'),
   PL('Diecisiete gotas. Tres días de caravana.', k='tresdias', mood='bajito'),
   S('No lo digas.', 'normal', SAR, k='nolodigas', hold=.6), P(2.2, 'encoge')]),
 # ============================== 2 · BAJAMAR ==============================
 # ciudad: aparece entre las algas · colas: en todas las direcciones, hasta en vertical · cartel: BAJAMAR · CAPITAL ADMINISTRATIVA DEL FONDO · COJA NÚMERO
 # numero: SKI coge el 8.412 · marcador: dice 17 · suspiro: el pez con telarañas de alga y luego todos · lee: Pliego lee un cartel
 # aduana: caminan hacia la aduana (DECLARE SU EQUIPAJE)
 ('SKBAJ', 0.2, [P(5.2, 'ciudad'), P(3.8, 'colas'), P(3.6, 'cartel'), P(2.8, 'numero'), P(2.4, 'marcador'), P(3.4, 'suspiro'),
   S('Solo quiero aire.', 'normal', {}, k='aire'), P(1.6, 'lee'),
   PL('Permiso de Respiración de Forastero. Impreso B-12. Por triplicado.', k='b12'),
   S('Pliego. ¿Estás llorando?', 'normal', {}, k='llorando'),
   PL('Es agua de mar.', k='aguademar'),
   S('Estamos todos en agua de mar.', 'normal', SAR, k='todos'),
   PL('Triplicado, SKI. Hacía años.', k='triplicado', mood='bajito', hold=.9),
   G('Una ciudad que lo anota todo.', k='anota', hold=1.0),
   G('Me gusta.', k='megusta', hold=.7),
   S('Claro que te gusta.', 'normal', SAR, k='claro', hold=.5), P(3.8, 'aduana')]),
 # ============================== 3 · LA BÁSCULA ==============================
 # sala: la aduana, con la báscula de latón del tamaño de una plaza · brusca: en la báscula · malmira: Brusca mira muy mal a don Lenguado
 # pliego: en la báscula · sube: SKI sube · aguja: se mueve, tiembla y salta · campana: y luz roja · giran: todos los peces se giran a la vez
 # tasacion: don Lenguado escribe la tasación y gira el papel (muchos ceros) · etiqueta: le cuelga DECOMISADO · LOTE 31 · SUBASTA A LAS DOCE
 # fedevida: el impreso de la Fe de Vida · calla: SKI no contesta; la burbuja encoge
 ('SKBAS', 0.2, [P(4.6, 'sala'), P(2.2, 'brusca'),
   LE('Una cabra. Ganado menor. Dos sellos.', k='cabra'), P(1.8, 'malmira'), P(1.6, 'pliego'),
   LE('Un cofre. ¿Contenido?', k='cofre'),
   PL('Soy escribano colegiado.', k='colegiado'),
   LE('¿Colegiado dónde?', k='donde'),
   PL('...Autónomo.', k='autonomo', mood='bajito'),
   LE('Compañero.', k='companero', hold=.9), P(2.4, 'sube'), P(2.6, 'aguja'), P(1.6, 'campana'), P(2.4, 'giran'),
   LE('Éter. Cuatro kilos novecientos.', k='eter', hold=.7),
   G('Yo tenía anotado cuatro ochocientos.', k='ochocientos'),
   LE('La báscula está contrastada.', k='contrastada'),
   G('...Corrijo. Se anota.', k='corrijo'),
   S('¿Podéis dejar de llevaros bien?', 'normal', SAR, k='llevaros'), P(3.2, 'tasacion'),
   S('¿Eso es mucho?', 'normal', {}, k='mucho'),
   PL('Con eso se compra Varadero. Con la ballena.', k='varadero', mood='bajito'),
   S('...¿Y entonces por qué soy pobre?', 'normal', ALR, k='pobre', hold=.7),
   LE('¿Tiene licencia de importación de residuo de categoría especial?', k='licencia'),
   S('Soy una persona.', 'normal', {}, k='persona'),
   LE('Eso no lo decide usted.', k='decide', hold=.7), P(2.8, 'etiqueta'), P(2.0, 'fedevida'),
   LE('Nombre.', k='nombre'),
   S('SKI.', 'normal', {}, k='ski'),
   LE('Nombre anterior.', k='anterior', hold=.6), P(3.0, 'calla'),
   LE('Sin nombre anterior no hay Fe de Vida.', k='sinnombre'),
   G('Yo lo tengo anotado.', k='anotado'),
   S('Ni se te ocurra.', 'bajito', {}, k='niseteocurra', hold=.6),
   PL('SKI. Es una casilla. Solo una casilla.', k='casilla', mood='bajito'),
   S('Busca otra.', 'normal', {}, k='buscaotra', hold=.9), P(1.4)]),
 # ============================== 4 · LA RECOLECTORA ==============================
 # deposito: estanterías con cosas con etiqueta · balda: SKI sentado entre el lote 30 y el 32 · sombra: llena la puerta (entra su tema)
 # entra: deslizándose · chistera: se la quita · tarjeta: húmeda · examina: da la vuelta a la estantería · tarro: del tamaño de SKI, «SKI (aprox.)»
 # inclina: hacia la máscara · hombre: SKI cree que le hablan a él · nousted: no, a la máscara · silencio: Grímr no contesta · seva: a coger número; la cola se aparta sola
 ('SKREC', 0.2, [P(4.4, 'deposito'), P(2.6, 'balda'), P(3.4, 'sombra'), P(3.6, 'entra'), P(1.6, 'chistera'),
   RE('Buenos días. No se levante. Bueno: no puede.', k='buenosdias'),
   S('¿Y usted es...?', 'normal', ALR, k='usted'), P(2.8, 'tarjeta'),
   S('¿Todos los mundos? ¿Usted también salta?', 'normal', {}, k='salta'),
   RE('Yo viajo. Saltar es de mala educación.', k='viajo', hold=.8), P(3.4, 'examina'),
   RE('Mano derecha, entera. Precioso trabajo. A precio de hoy, once mil sellos el kilo.', k='oncemil'),
   S('¿El kilo de mí?', 'normal', ALR, k='demi'),
   RE('El kilo de éter. Lo demás es merma.', k='merma'),
   S('¿Lo demás?', 'normal', {}, k='lodemas'),
   RE('No se ofenda. La merma es usted.', k='ofenda', hold=1.0), P(3.2, 'tarro'),
   S('¿Por qué pone aprox.?', 'normal', ALR, k='aprox'),
   RE('Porque aún le queda merma. Pero no hay prisa. Yo soy muy de esperar.', k='esperar', hold=1.0), P(2.4, 'inclina'),
   RE('Y usted, tranquila. Yo solo quiero lo negro.', k='tranquila', hold=1.0),
   S('¿Tranquila? ¡Soy un hombre!', 'grito', ALR, k='hombre', hold=.5),
   RE('No hablaba con usted.', k='nousted', hold=.9), P(2.2, 'silencio'),
   S('¿Grímr? ¿Por qué ibas a estar intranquila?', 'normal', {}, k='intranquila'),
   G('Peligro.', k='peligro'),
   S('Eso no es una respuesta.', 'normal', SAR, k='respuesta'),
   G('Es un criterio.', k='criterio', hold=.9), P(4.0, 'seva')]),
 # ============================== 5 · VUELVA USTED MAÑANA ==============================
 # sale: Pliego y Brusca a las ventanillas; arranca el vals de máquinas de escribir · v3: ventanilla 3, sello · bien
 # vuelve3: la póliza se compra en la ventanilla 3 · marcador: 18, suspiro general · hincha1 · hincha2: ya no cabe en la ventanilla
 # octavia: ocho sellos a la vez, pam-pam-pam-pam · come: Brusca se come el número 8.412 · traga · otro: el 9.760
 # balda: SKI y la burbuja, cada vez más justa · letra: Pliego encuentra la salida; el vals se para · puerta: se abre; la espada entra antes que él
 ('SKVEN', 0.2, [P(2.6, 'sale'), P(3.2, 'v3'), P(1.2, 'bien'),
   FU('Le falta la póliza.', k='poliza', nombre='VENTANILLA 9'), P(2.4, 'vuelve3'), P(2.4, 'marcador'),
   GL('Vuelva usted mañana.', k='manana'),
   PL('Mañana lo subastan.', k='subastan'), P(1.6, 'hincha1'),
   GL('Vuelva. Usted. Mañana.', k='manana2', hold=.6), P(2.4, 'hincha2'), P(4.2, 'octavia'), P(2.6, 'come'), P(2.2, 'traga'), P(2.4, 'otro'), P(3.2, 'balda'), P(2.8, 'letra'),
   PL('Disposición transitoria cuarta. En defecto de nombre, la condición de persona podrá acreditarse en duelo ante el Alguacil Mayor.', k='disposicion'),
   S('¿Por qué?', 'normal', {}, k='porque'),
   PL('Las mercancías no se defienden.', k='mercancias'),
   S('Tiene sentido. ¿Y por qué nadie lo usa?', 'normal', {}, k='nadie'),
   PL('Lleva trescientos años en desuso.', k='desuso'),
   S('¿Por qué?', 'normal', ALR, k='porque2', hold=.3), P(3.4, 'puerta'),
   PL('Porque el Alguacil es un pez espada.', k='pezespada', mood='bajito', hold=1.0), P(1.2)]),
 # ============================== 6 · JUICIO POR ESGRIMA ==============================
 # sala: la sala de subastas, llena; la Recolectora en primera fila con el tarro en un asiento · saludo: don Estoque saluda con la cara
 # lento: todo a cámara lenta; el tema de SKI a mitad de tempo · estocada1: perfecta, lentísima; SKI la esquiva flotando hacia atrás
 # tajo: Ganga ondea como un alga; don Estoque lo para mirando el reloj · desarma: giro elegante... y la mano de éter no suelta; ceja
 # rampa: la segunda estocada resbala por la curva de Ganga · clava: en la columna de expedientes del árbitro, hasta los ojos
 # combo: tajo, parada, estocada · tic: la punta toca el fajín · silencio: el pez globo se deshincha · desclava
 # sirena: la hora del desayuno · sevan: todos se van; don Estoque vuelve un segundo · vacia: quedan SKI y la Recolectora
 ('SKDUE', 0.2, [P(4.8, 'sala'), P(2.4, 'saludo'),
   ES('A un toque. Con arreglo a reglamento. En guardia, lote treinta y uno.', k='enguardia'),
   S('Persona treinta y uno.', 'normal', {}, k='persona31'),
   ES('Eso es lo que vamos a ver.', k='vamosaver', hold=.6), P(1.6, 'lento'), P(4.8, 'estocada1'), P(5.0, 'tajo'),
   S('No la sueltes.', 'bajito', {}, k='nosueltes', hold=.5), P(3.8, 'desarma'), P(4.6, 'rampa'), P(2.2, 'clava'), P(4.4, 'combo'), P(1.6, 'tic'), P(2.6, 'silencio'),
   GL('Tocado. Consta en acta.', k='tocado', hold=.7),
   S('...¿He ganado?', 'bajito', ALR, k='ganado'),
   S('¿Entero? ¿Sin a medias?', 'normal', RIS, k='entero', hold=.6), P(2.0, 'desclava'),
   ES('Tocado en buena lid. Es usted una persona, caballero. Solo falta el Sello Mayor.', k='buenalid'), P(2.6, 'sirena'),
   S('¿Qué es eso?', 'normal', ALR, k='queeseso'),
   ES('La hora del desayuno.', k='desayuno'),
   S('¿Y cuánto dura?', 'normal', {}, k='cuanto'),
   ES('Hasta las doce y un minuto.', k='doceyuno'),
   S('¿Y la subasta?', 'normal', ALR, k='subasta'),
   ES('A las doce en punto.', k='enpunto', hold=.8), P(2.8, 'sevan'),
   ES('¿Le traigo un café?', k='cafe', hold=.8), P(3.0, 'vacia'),
   RE('Yo ya he comido.', k='comido', hold=1.1), P(1.2)]),
 # ============================== 7 · LA HORA DEL DESAYUNO ==============================
 # catedral: la Sala del Sello · octavia: duerme abrazada a la palanca · puntillas · acta: Pliego la cuadra con tres dedos de lengua
 # muerde: Brusca muerde la soga y tira · plom: el Sello Mayor cae, sobre el acta y sobre el pie izquierdo de SKI · polvo
 # levanta: DENEGADO, en azul, enorme · eter: le cubre el pie, con la palabra en relieve, del revés · alisa: el relieve se borra del pie; de la bota, no
 # pompa: la burbuja es una pompa pegada a la nariz · rueda: SKI gira la rueda a APROBADO · copia: Pliego pone un acta nueva · tira · plom2 · aprobado
 # ojo: doña Octavia abre un ojo; mira el acta, el sello, los márgenes · duerme
 ('SKSEL', 0.2, [P(5.0, 'catedral'), P(3.2, 'octavia'), P(3.6, 'puntillas'), P(2.6, 'acta'),
   PL('Los márgenes.', k='margenes', mood='bajito'),
   S('Pliego. Me quedo sin aire.', 'normal', ALR, k='sinaire'),
   PL('Sin márgenes no es válido.', k='valido', hold=.6), P(2.4, 'muerde'), P(1.2, 'plom'), P(2.2, 'polvo'), P(2.8, 'levanta'), P(2.6, 'eter'),
   G('Pie izquierdo. Se anota.', k='pie', hold=1.0),
   G('Lo aliso.', k='aliso', hold=.6), P(2.4, 'alisa'),
   S('¿Y la bota?', 'normal', {}, k='bota'),
   G('La bota no es parte de ti.', k='noesparte'),
   S('Lástima.', 'normal', SAR, k='lastima', hold=.9), P(1.8, 'pompa'), P(3.4, 'rueda'), P(1.8, 'copia'), P(1.6, 'tira'), P(1.4, 'plom2'), P(2.8, 'aprobado'), P(2.4, 'ojo'),
   OC('Los márgenes están bien.', k='estanbien', hold=.9), P(2.2, 'duerme')]),
 # ============================== 8 · PERSONA ==============================
 # doce: las doce en punto, la subasta, el martillo en alto · planta: Pliego planta el acta en el mostrador · sella: don Lenguado lee de reojo, sella y descuelga la etiqueta
 # desliza: una tarjeta húmeda con cuarenta sellos encima · burbuja: el burbujero le pone una nueva, grande y limpia · lapiz: tacha 4,9 kg y escribe 6,3 kg
 # chistera: se la pone · rastro: se va deslizándose y deja un rastro brillante
 ('SKPER', 0.2, [P(3.8, 'doce'),
   LE('Lote treinta y uno. Éter, cuatro kilos...', k='lote', hold=.2), P(1.2, 'planta'),
   PL('Persona. Consta.', k='consta', hold=.8), P(3.2, 'sella'),
   LE('Persona. Tasa de duelo, tasa de sello, tasa de acta y burbuja de larga duración. Cuarenta sellos.', k='tasas'),
   S('Tengo diecisiete gotas.', 'normal', {}, k='gotas'),
   LE('Agua.', k='agua', hold=.8), P(2.8, 'desliza'),
   RE('Permítanme. Es una inversión.', k='inversion', hold=.8), P(3.0, 'burbuja'),
   S('¿Por qué?', 'normal', {}, k='porque'),
   RE('Porque no me sirve ahogado. Ahogarse no es una herida.', k='ahogado'),
   G('Eso dije yo.', k='esodije', hold=.6), P(3.6, 'lapiz'),
   S('¿Qué hace?', 'normal', ALR, k='quehace'),
   RE('El pie. Enhorabuena. Se revaloriza usted solo.', k='revaloriza', hold=1.0), P(2.0, 'chistera'),
   RE('Hasta el próximo mundo, caballero. Cuídese poco.', k='cuidese', hold=1.2), P(4.6, 'rastro')]),
 # ============================== 9 · LO QUE QUEDA ==============================
 # borde: el borde de la ciudad; SKI en una farola-rape que ronca, con los pies sobre el abismo · etiqueta: la del lote 31, en la mano
 # consulta: Pliego consulta · ofendida: Brusca deja de masticar · silencio: mira la etiqueta un rato largo, la dobla y se la guarda · ondea: Ganga, sola
 ('SKQUE', 0.3, [P(4.8, 'borde'), P(3.0, 'etiqueta'),
   S('Pliego. ¿Cuánto vale un mercenario? Entero. Sin éter.', 'bajito', {}, k='cuanto'), P(1.6, 'consulta'),
   PL('En Bajamar... Ganado menor. Dos sellos.', k='dossellos'),
   S('Como Brusca.', 'normal', {}, k='brusca'), P(1.8, 'ofendida'),
   S('O sea, que lo único caro que tengo es lo que no es mío.', 'bajito', TRI, k='caro'),
   G('Correcto.', k='correcto'),
   S('No era una pregunta.', 'bajito', TRI, k='pregunta', hold=.8), P(4.8, 'silencio'),
   S('Que no se entere Tenazas. Me cobra la espada otra vez.', 'normal', SAR, k='tenazas', hold=.6), P(3.0, 'ondea')]),
 # ============================== 10 · EL SIGUIENTE SALTO ==============================
 # brilla: el fondo del mar · cierra: Pliego se cierra, Brusca traga · cae · almacen: el frasco nuevo «Pie izq.» · aterriza: de pie, en el pasillo
 # pasillo: estanterías que no se acaban, ninguna luz al fondo · nocontesta · paso: la bota izquierda deja la huella DENEGADO, del revés
 # rastro: un rastro brillante que se pierde entre las estanterías · hueco: al fondo, en una balda alta, una figura negra, quieta (la cámara no se para)
 ('SKSAL', 0.2, [P(1.4, 'brilla'), P(.8, 'cierra'),
   S('Grímr. Ni lo digas.', 'normal', SAR, k='nilodigas'),
   G('Playa.', k='playa', hold=.8),
   S('...¿En serio?', 'normal', ALR, k='enserio'),
   G('No. Peligro. Era una broma. Estoy aprendiendo.', k='broma'),
   S('No lo has hecho bien.', 'normal', SAR, k='nobien'),
   G('Se anota.', k='seanota', hold=.6), P(1.6, 'cae'), P(2.8, 'almacen'), P(2.2, 'aterriza'), P(3.6, 'pasillo'),
   S('...¿Y el siguiente?', 'bajito', {}, k='siguiente', hold=.6), P(3.0, 'nocontesta'), P(2.8, 'paso'), P(2.6, 'rastro'), P(3.8, 'hueco')]),
 # ============================== TARJETA FINAL ==============================
 ('SKFIN', 0.4, [P(.6, 'piedra'), G('Éter: nueve por ciento.', k='eter9', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(3.0, 'creditos'), P(6.0)]),
]
def main():
    t, out, dl, lab, rows = 0.0, [], [], [], []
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
                t += w + hold + gap
            elif it[0] == 'P':
                if it[2]: S_[it[2]] = round(t, 2); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': S_[it[1]] = round(t, 2)
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · CAPÍTULO 4 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
          '   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo).',
          '   ===================================================================== */']
    for name, S_ in out: js.append(f'const {name} = {json.dumps(S_, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    os.makedirs(os.path.join(here, 'src'), exist_ok=True)
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
    for name, S_ in out: print(f'  {name:6} {S_["A"]:8.2f} → {S_["END"]:8.2f}  ({(S_["END"] - S_["A"]):6.1f} s)')
if __name__ == '__main__': main()

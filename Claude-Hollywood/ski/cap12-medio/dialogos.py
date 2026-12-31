"""Las desventuras de SKI · Capítulo 12 ½ «Papel mojado» · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción) y marcas. Las líneas se colocan una tras otra según lo que tarda
en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep), así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos.
Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz):
 · `ski` · `grimr`: la careta · `pliego`: la caja de cartón · `doblez`: Doña Doblez, la grulla · `factura`: la tía Factura · `pergamino`: el abuelo Pergamino
 · `avion`: el primo Avión · `confeti`: un confeti · `vecina`: la vecina · `secante`: Don Secante · `dragon` · `caballero`
 Brusca y la pelusa no hablan. El Avión pasa hablando y no se le entiende el final.
LO QUE LLEVA LA CUENTA (src/05_base.js): eterSK(t) el número que diría Grímr · tintaSK(t) cuánta tinta queda en cada parte de SKI · gotasSK() cada gota de tinta que se le cae
LAS PÁGINAS: paginaSK(t) qué doble página está abierta · pasaSK(t) cuánto ha girado la hoja (0…1) · clacSK() los segundos exactos de cada clac
J(...): una línea que suena A LA VEZ que la anterior; se pinta en el lado contrario.
MD('k', 'principio de la frase'), justo detrás de una línea, marca el instante en que ya se ha escrito ese principio.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'seda': 19, 'caja': 27, 'rollo': 13, 'blandito': 14, 'troquel': 15, 'papelillo': 24, 'vecina': 20, 'pasa': 22, 'pedante': 20, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'seco': 18}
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
def S(txt, mood='normal', k=None, hold=.35, gap=.4): return L('ski', txt, mood, {}, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.6, gap=.45, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
def PL(txt, mood='pedante', k=None, hold=.4, gap=.4): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
def D(txt, k=None, hold=.45, gap=.4, mood='seda'): return L('doblez', txt, mood, {}, hold=hold, gap=gap, k=k)
def F(txt, k=None, hold=.4, gap=.35, mood='caja'): return L('factura', txt, mood, {}, hold=hold, gap=gap, k=k)
def A(txt, k=None, hold=.3, gap=.35, mood='rollo'): return L('pergamino', txt, mood, {}, hold=hold, gap=gap, k=k)
def V(txt, k=None, hold=.3, gap=.3, mood='pasa'): return L('avion', txt, mood, {}, hold=hold, gap=gap, k=k)
def C(txt, k=None, hold=.45, gap=.4, mood='papelillo'): return L('confeti', txt, mood, {}, hold=hold, gap=gap, k=k)
def VE(txt, k=None, hold=.45, gap=.4, mood='vecina'): return L('vecina', txt, mood, {}, hold=hold, gap=gap, k=k)
def SE(txt, k=None, hold=.55, gap=.45, mood='blandito'): return L('secante', txt, mood, {}, hold=hold, gap=gap, k=k)
def DR(txt, k=None, hold=.5, gap=.4, mood='troquel'): return L('dragon', txt, mood, {}, hold=hold, gap=gap, k=k)
def CB(txt, k=None, hold=.5, gap=.4, mood='troquel'): return L('caballero', txt, mood, {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · CABECERA (cartón) ==============================
 # tapa: un libro cerrado sobre una mesa; se abre · frascos: los frascos de la cabecera, recortados, se levantan · logo: LAS DESVENTURAS DE SKI, letra a letra, con bisagra · capitulo: 12 ½ · PAPEL MOJADO · nota: * Este lado arriba. (la nota sale del revés y alguien la gira) · cierra: el libro se cierra de golpe
 ('SKINT', 0.0, [P(1.0, 'golpe'), P(2.6, 'tapa'), P(3.0, 'frascos'), P(4.4, 'logo'), P(3.2, 'capitulo'), P(2.0, 'nota'), P(1.0, 'cierra')]),
 # ============================== 1 · LA MITAD (almacén, aspecto de siempre) ==============================
 # anda: SKI anda por el pasillo; Brusca le mira; Pliego le mira · pasos: unos pasos más · para: se para en seco · libro: en la balda, entre dos cajas, un libro gordo sin título; Brusca lo huele · muerde: le da un mordisco al canto · abre: el libro se abre: es más grande por dentro · caen: caen los cuatro
 ('SKMIT', 0.0, [P(4.4, 'anda'),
   G('Llevas cuatro minutos callado.', k='callado'),
   S('Estoy bien.', k='bien', gap=.6),
   G('¿Te has roto algo?', k='roto'),
   S('No.', 'seco', k='no', hold=.5), P(3.2, 'pasos'),
   S('¿Casi cuánto es?', k='casi', hold=.5),
   G('Uno.', k='uno', hold=.8), P(1.8, 'para'), P(3.0, 'libro'), P(1.6, 'muerde'), P(2.0, 'abre'),
   G('Aviso.', k='aviso', hold=.3, gap=.25),
   S('¿De qué?', k='deque', hold=.3, gap=.3),
   G('De la cabra.', k='cabra', hold=.7), P(2.4, 'caen')]),
 # ============================== 2 · RETIRO LO DICHO ==============================
 # hoja: SKI cae como cae una hoja, de lado a lado, y se queda plano · otros: caen los demás: Pliego (una caja), Brusca (de pie, como si nada), la pelusa (de pelusa) · alza: SKI se levanta de una pieza · mira: mira la página blanca hasta donde alcanza la vista
 # clac: ¡CLAC!: el pueblo entero se levanta · visita: llega Doña Doblez a saltitos · gira: se vuelve hacia ella: se queda de canto y desaparece · vuelve: vuelve a girarse
 # fuente: Grímr se ve en la fuente, que es un espejo de papel de plata · goma: un confeti tira de la goma por detrás · plas: y la suelta · miran: a SKI le están mirando lo negro; se tapa el brazo con la capa · destapa: destapa el brazo; nadie se aparta · nosabe: no sabe dónde ponerse
 ('SKRET', 0.0, [P(4.2, 'hoja'), P(3.4, 'otros'), P(1.8, 'alza'), P(2.4, 'mira'),
   S('Aquí no hay nada.', k='nada', hold=.7, gap=.5), P(4.6, 'clac'),
   S('Retiro lo dicho.', k='retiro', hold=.6), P(2.0, 'visita'),
   D('¡Visita! Pise flojito, que se marca.', k='flojito', hold=.6),
   S('¿Es todo de papel?', k='todo'),
   D('Todo. Usted también.', k='usted', hold=.6),
   S('¿Yo? Qué va.', k='queva', hold=.3, gap=.1), P(2.2, 'gira'),
   D('¿Decía?', k='decia', hold=.7), P(1.2, 'vuelve'), P(3.0, 'fuente'),
   G('Tengo una goma.', k='tengogoma', hold=.8),
   S('Te queda bien.', k='quedabien', hold=.5), P(2.6, 'goma'), P(1.2, 'plas'),
   G('Peligro.', k='peligro', hold=.8), P(3.4, 'miran'),
   S('Ya. Es una historia larga.', 'bajito', k='larga', hold=.6),
   D('Se nota. ¡Cuánta tinta!', k='cuantatinta', hold=.7),
   S('...¿Tinta?', k='tinta', hold=.5),
   D('Lo raro es llegar a su edad en blanco.', k='enblanco', hold=.9), P(2.4, 'destapa'),
   VE('Ese trazo es precioso.', k='trazo', hold=.8), P(3.0, 'nosabe')]),
 # ============================== 3 · LA FAMILIA ==============================
 # solo: Pliego solo en medio de la plaza · lee: gira sobre sí mismo y lee sus letreros · cae: se le echa encima una tira larguísima · abretapa: abre la tapa; la cierra · rodean: le rodean; traen al abuelo Pergamino y lo sujetan por las dos puntas · fsss: se cierra de golpe · silencio: silencio; alguien tose confeti · tiembla: le tiembla la tapa
 ('SKFAM', 0.0, [P(2.2, 'solo'), P(2.4, 'lee'),
   PL('¿Este lado arriba?', k='arriba', hold=.6), P(1.4, 'cae'),
   F('¡Es del papel! ¡Miradle el cartón! ¡Es de los nuestros!', k='delpapel', hold=.5),
   PL('Señora, yo soy de madera.', k='madera', hold=.5),
   F('¿Y la madera qué es?', k='quees', hold=.7), P(2.6, 'abretapa'), P(3.0, 'rodean'),
   A('Tú eres igualito que tu', k='igualito', hold=.05, gap=.1), P(1.2, 'fsss'),
   PL('¿Que mi qué? ¿Que mi QUÉ?', 'grito', k='mique', hold=.5),
   F('¿Y a qué te dedicas, hijo?', k='dedicas', hold=.6),
   PL('Contratos.', k='contratos', hold=.9), P(2.4, 'silencio'),
   F('...¿Por escrito?', k='porescrito', hold=.7),
   PL('Naturalmente.', k='naturalmente', hold=.5),
   F('Ay, hijo. Si el papel lo aguanta todo.', k='aguanta', hold=1.0), P(2.6, 'tiembla')]),
 # ============================== 4 · DE PALABRA ==============================
 # trueno: un trueno pequeño; todos miran arriba · nube: entra la nube: es lo único que tiene bulto · dia: cada día: se pliega, espera, se abre, un poco más blando (tres días muy deprisa) · mano: SKI estira la mano hacia Pliego, por costumbre · redacta: Pliego redacta un contrato igualmente: es muy corto · firma: SKI lo firma y se queda más tranquilo; los vecinos lo ven con mucha pena
 # gota: la primera gota, enorme; deja un cerco · doblan: el pueblo se pliega casa por casa · llano: queda un llano blanco y ella, de pie
 ('SKPAL', 0.0, [P(2.4, 'trueno'), P(3.2, 'nube'),
   S('¿Y esa nube de qué es?', k='dequees', hold=.5),
   D('...De agua.', k='deagua', hold=1.0), P(.4),
   D('Llueve todos los días, a la misma altura del cuento.', k='llueve', hold=.5), P(4.6, 'dia'),
   S('¿Y por qué no se van?', k='nosevan', hold=.4),
   D('Estamos pegados. La hoja la tiene que pasar alguien de fuera.', k='pegados', hold=.6),
   S('¿Solo eso? ¿Pasar la página?', k='soloeso', hold=.4),
   D('Es más difícil de lo que parece.', k='dificil', hold=.6), P(1.4, 'mano'),
   S('¿Y cuánto se paga?', k='sepaga', hold=.4),
   D('Nada.', k='nada1', hold=.5),
   S('No. Digo cuánto me cuesta a mí.', k='cuesta', hold=.4),
   D('Nada.', k='nada2', hold=.7),
   S('Siempre cuesta algo.', 'bajito', k='siempre', hold=.7),
   G('No consta ningún precio.', k='noconsta', hold=.6),
   S('Míralo otra vez.', k='otravez', hold=.6), P(2.6, 'redacta'), P(3.0, 'firma'), P(3.2, 'gota'),
   D('¡A doblarse!', k='doblarse', hold=.3, gap=.2, mood='grito'), P(4.2, 'doblan'), P(1.6, 'llano'),
   S('¿Y usted no se dobla?', k='nosedobla', hold=.4),
   D('Yo ya estoy doblada.', k='yadoblada', hold=.6),
   S('Pues ábrase y túmbese.', k='tumbese', hold=.5, gap=.7),
   D('Si me abro, no sé volver.', k='nosevolver', hold=1.2, mood='bajito'), P(.6)]),
 # ============================== 5 · DE TECHO, y pasar la página ==============================
 # llueve: la lluvia: cada gota, del tamaño de una cabeza · techo: SKI se apoya en Brusca y se inclina sobre la grulla · lado: visto de lado es un tejado: dos patas de cabra y una grulla debajo · andan: andan así, los tres a la vez, hacia la esquina · clausula: detrás, Pliego saca la lengua con el contrato: se le corre la letra
 # oye: SKI mira la esquina, mira a la grulla, que mira para otro lado, muy educada · guarda: Pliego dobla la hoja en blanco, se la guarda y sigue andando · hilo: por el brazo negro baja un hilo de tinta; plic · plic2: otra gota
 # esquina: SKI tira de la esquina y no sale · muerde: Brusca se come el borde · agarra: SKI agarra la hoja y tira · sube: el mundo entero se levanta (pasaSK 0 → 1) · resbalan: van resbalando por la otra cara, la grulla la primera · clac: ¡CLAC!
 ('SKTEC', 0.0, [P(3.4, 'llueve'), P(1.6, 'techo'),
   D('¿Qué hace?', k='quehace', hold=.3),
   S('De techo.', k='detecho', hold=.7), P(2.2, 'lado'), P(1.6, 'andan'),
   D('Nunca se había doblado nadie por mí.', k='nadiepormi', hold=.8),
   S('No me he doblado. Me he tumbado un poco.', k='unpoco', hold=.8), P(3.2, 'clausula'),
   PL('Señor. El contrato es papel mojado.', k='mojado', hold=.7),
   S('¿Y eso qué quiere decir?', k='quieredecir', hold=.4),
   PL('Que no vale. Ya no nos obliga nada.', k='novale', hold=.9), P(3.0, 'oye'),
   S('Bueno. Pues ya que estamos tumbados.', k='yaque', hold=.9), P(3.2, 'guarda'), P(3.4, 'hilo'),
   G('Cuarenta y ocho.', k='c48', hold=.5),
   S('¿Cuarenta y ocho qué?', k='c48que', hold=.3),
   G('Por ciento.', k='porciento', hold=.6, gap=.8),
   S('¿Está bajando?', k='bajando', hold=.6),
   G('No es posible.', k='noposible', hold=.4, gap=.3), P(1.3, 'plic2'),
   G('Cuarenta y siete.', k='c47', hold=.9), P(2.8, 'esquina'), P(1.8, 'muerde'), P(1.8, 'agarra'), P(4.6, 'sube'), P(4.4, 'resbalan'), P(1.2, 'clac')]),
 # ============================== 6a · EL MAR ==============================
 # olas: olas de cartón en fila que suben y bajan; un barco con una lengüeta: TIRE · tira: SKI tira de la lengüeta como un loco; el barco da botes; es lo más contento que se le ha visto · avion: el primo Avión les pasa por encima · cerco: en mitad del mar, un cerco marrón: es el agua de la otra página · pasa: agarra y pasa: ¡más deprisa! · clac
 ('SKMAR', 0.0, [P(4.0, 'olas'),
   G('Cuarenta y uno.', k='c41', hold=.4),
   S('¡Otra vez! ¡Dilo otra vez!', 'grito', k='dilo', hold=.3),
   G('Cuarenta y uno.', k='c41b', hold=.4), P(6.4, 'tira'), P(1.0, 'avion'),
   PL('¡Primo!', 'grito', k='primo', hold=.3, gap=.2),
   V('¡No sé cómo se paraaa...!', k='separa', hold=.2), P(3.0, 'cerco'), P(3.4, 'pasa'), P(1.0, 'clac')]),
 # ============================== 6b · EL CASTILLO ==============================
 # dragon: un dragón enorme con las fauces abiertas y un caballero con la espada en alto. Quietos · tira1: SKI tira de una lengüeta: el dragón cierra la boca por primera vez en cuarenta años; se la palpa · tira2: tira de la otra: el caballero baja el brazo · miran: se miran los dos · careta: todos miran a la careta
 # sacude: SKI se sacude el brazo derecho: la tinta sale sola; debajo, blanco · runas: las runas se le encienden y se le apagan · cerco: el cerco ya ocupa medio castillo · cuello: a Doña Doblez se le vence el cuello; se lo endereza con el ala, con disimulo · pasa · clac
 ('SKCAS', 0.0, [P(4.4, 'dragon'),
   DR('¿Eg uté e quien tiga?', k='uted', hold=.6),
   S('¿Qué?', k='que', hold=.4),
   CB('¡De ga gengüeta!', k='gengueta', hold=.6), P(4.0, 'tira1'),
   DR('...Ay. Gracias.', k='ay', hold=.7), P(2.4, 'tira2'), P(1.8, 'miran'),
   CB('¿Quién ganaba?', k='ganaba', hold=.6),
   DR('Según de dónde tirasen.', k='segun', hold=.7),
   CB('¿Y ahora qué hacemos?', k='yahora', hold=.7),
   G('Descansar.', k='descansar', hold=.7), P(1.8, 'careta'),
   DR('¿Y eso cómo se hace?', k='comosehace', hold=.6),
   G('No lo tengo claro. Lo estoy mirando.', k='mirando', hold=.9), P(3.0, 'sacude'),
   G('Treinta y tres.', k='c33', hold=.5),
   S('Oye. ¿Y si me quedo?', k='mequedo', hold=.4),
   G('¿Dónde?', k='donde', hold=.4),
   S('Debajo de la nube. Una tarde. Y me voy en blanco.', k='enblanco', hold=.9), P(2.4, 'runas'),
   G('No me gusta.', k='nomegusta', hold=.7),
   S('¿Es un aviso?', k='esunaviso', hold=.4),
   G('No. Es que no me gusta.', k='esquenome', hold=1.0), P(2.6, 'cerco'), P(2.4, 'cuello'),
   D('Es el tiempo. Que está blando.', k='blando', hold=.9), P(3.0, 'pasa'), P(1.0, 'clac')]),
 # ============================== 7 · EN BLANCO ==============================
 # nada: la última página: nada, ni dibujo ni bisagras ni sombra; está seca y le da el sol · corre: SKI entra corriendo, casi todo blanco, con los brazos abiertos · dobla: se le dobla una pierna, como un papel; luego la otra; se queda sentado · brazo: se mira el brazo derecho: limpio; lo toca con la izquierda, como quien saluda a alguien · musica: la música se para
 # levanta: se lo coge con la izquierda, lo levanta, lo suelta: cae sin ruido · silencio: el brazo blanco sobre la página blanca · plic: un ruidito, detrás · cucurucho: un confeti trae un cucurucho con una gota de tinta · cola: la cola entera, que da la vuelta a la página · echan: las van echando, una a una; la tinta sube por el papel y encuentra su sitio · secante: Don Secante, hinchado, negro de arriba abajo · aprieta: le pone la mano encima y aprieta, como se seca una firma · dedos: SKI mueve los dedos · callan: SKI es el único que lo oye
 ('SKBCO', 0.0, [P(3.4, 'nada'), P(2.6, 'corre'),
   G('Veintiséis.', k='c26', hold=.3, gap=.2),
   S('¡Veintiséis! ¡Eso es menos que en', 'grito', k='menosque', hold=.05, gap=.05), P(3.4, 'dobla'),
   S('...¿Qué pasa?', 'bajito', k='quepasa', hold=.6),
   G('No es una herida. No puedo hacer nada.', k='noherida', hold=.8), P(4.0, 'brazo'), P(1.4, 'musica'),
   S('No lo noto.', 'bajito', k='nolonoto', hold=1.4), P(3.8, 'levanta'),
   S('No es mi brazo. Es que ahí no hay nada escrito.', 'bajito', k='nadaescrito', hold=1.4), P(3.6, 'silencio'), P(1.6, 'plic'), P(2.4, 'cucurucho'),
   C('Se le ha caído esto.', k='caidoesto', hold=.9), P(6.4, 'cola'),
   S('¿Qué queréis por ella?', 'bajito', k='queporella', hold=.6),
   C('Nada. Es suya.', k='essuya', hold=.7),
   G('No es suya. Es éter.', k='eseter', hold=.7),
   C('Pues se le ha caído a él.', k='aEl', hold=1.2), P(1.6, 'grimrcalla'), P(8.6, 'echan'), P(3.2, 'secante'),
   SE('Yo me lo quedo todo. Es mi carácter.', k='caracter', hold=.7),
   SE('Pero esto no.', k='estono', hold=.8), P(3.2, 'aprieta'), P(2.4, 'dedos'),
   G('Treinta. Treinta y ocho. Cuarenta y nueve.', k='c49', hold=.8, gap=1.2),
   G('¿Por qué lo devuelven?', k='porque', hold=1.0, mood='grimr'), P(2.2, 'callan')]),
 # ============================== 8 · PASO UNO ==============================
 # golpe: un golpe blando: Doña Doblez se ha caído de lado, empapada por dentro · sienta: SKI se sienta a su lado · piensa: ella lo piensa; le tiende la punta de un ala · abre: SKI la abre con la mano izquierda, pliegue a pliegue: el ala, la otra, el cuello; los vecinos, todos de espaldas · hoja: en el suelo, una hoja cuadrada con todas sus marcas, bocabajo · vuelta: SKI le da la vuelta: está impreso: dibujitos numerados y flechas · lee: tarda en leerlo · calla: ella no dice nada
 ('SKPA1', 0.0, [P(2.8, 'golpe'),
   SE('Hay que abrirla. Si se seca así, ya no se abre nunca. Ni se mueve.', k='abrirla', hold=.8),
   D('No. Muchas gracias. No.', k='nogracias', hold=.7, mood='bajito'), P(2.6, 'sienta'),
   D('Que no sé volver.', k='novolver', hold=.6, mood='bajito'),
   S('Ya. Yo tampoco.', 'bajito', k='yotampoco', hold=1.3, gap=.7),
   D('¿Y usted sabe hacer grullas?', k='sabehacer', hold=.5),
   S('No.', k='nosabe', hold=.6),
   D('¿Me promete que saldrá bien?', k='promete', hold=.5),
   S('No. Pero no me voy hasta que salga.', k='nomevoy', hold=1.0), P(3.2, 'piensa'), P(10.5, 'abre'), P(2.6, 'hoja'),
   D('¿Qué hay por dentro? No lo he visto nunca.', k='pordentro', hold=.8), P(3.0, 'vuelta'), P(2.6, 'lee'),
   S('Pone: Cómo se hace una grulla.', k='pone', hold=1.0),
   S('Paso uno.', 'bajito', k='pasouno', hold=1.0), P(1.6, 'calla'),
   D('¿Lo llevaba puesto?', k='puesto', hold=.7, mood='bajito'),
   S('Todo el rato.', k='todoelrato', hold=1.2),
   D('...', k='puntos', hold=1.4, mood='lento'),
   S('No llore, que se moja.', k='nollore', hold=1.2), P(1.2)]),
 # ============================== 9 · AL SOL ==============================
 # cuerda: atardecer: una cuerda de tender cruza la página; uno de los palos es Ganga, doblada; colgados con pinzas, una hoja cuadrada y SKI; el libro entero abierto en abanico, secándose · rato: un rato; el vals, muy despacio · mira: se mira el brazo · muerde: Brusca le está mordiendo la capa · queda: el plano se queda
 ('SKSOL', 0.0, [P(5.4, 'cuerda'),
   S('¿Cuánto tarda esto?', k='cuantotarda', hold=.5),
   D('Dos días.', k='dosdias', hold=.7),
   S('¿Dos días sin hacer nada?', k='sinhacer', hold=.6),
   G('Es perfecto.', k='perfecto', hold=1.0), P(5.4, 'rato'),
   S('Voy por la mitad.', 'bajito', k='mitad', hold=.8),
   D('¿De qué?', k='deque', hold=.5), P(1.4, 'mira'),
   S('De esto. Cuarenta y nueve. Cuando llegue a cien...', 'bajito', k='acien', hold=1.4, gap=.8),
   D('Entonces va por la mitad del cuento.', k='delcuento', hold=1.4, gap=1.0),
   D('¿Qué creía? ¿Que la hoja se gasta?', k='segasta', hold=1.0, gap=.7),
   S('¿Y cuando ya no quede blanco?', 'bajito', k='noquede', hold=1.0),
   D('Pues no lo sé. Yo me acabo de enterar de que tenía otra cara.', k='otracara', hold=1.4), P(2.8, 'muerde'), P(5.0, 'queda')]),
 # ============================== 10 · PASO SIETE ==============================
 # seca: seca; SKI con la hoja delante; todo el pueblo mira por encima del hombro · pasos: paso uno, dos… van saliendo; paso seis · busca: busca el siete: donde iba el paso siete hay un mordisco · brusca: todos miran a Brusca; Brusca mastica · dobla: dobla, aprieta, la pone de pie · pato: es un PATO; silencio largo · gira: SKI gira la cabeza muy despacio, aunque lo lleva puesto
 # deshace: deshace el último pliegue; veinte marcas · yema: cierra los ojos y pasa la yema de la mano izquierda por el papel: una marca; otra; una más honda · vuela: dobla; se oye el aleteo antes de verla; Doña Doblez de pie, entera, con un mordisco pequeño en la cola · abreala: por primera vez, el ala la abre ELLA; la mira por dentro; la cierra
 # pueblo: el pueblo se levanta en la página en blanco, donde cada uno quiere; el dragón, en una hamaca · fsss · hojablanca: Pliego le deja la hoja blanca · aplauden: le sale fatal; le aplauden · espera: SKI espera junto a la grulla; mira alrededor, a ver por dónde le va a venir · abreboca: abre la boca: nunca lo ha tenido que decir así · crac: Brusca se ha comido un círculo perfecto de suelo alrededor de los cuatro · caen: caen · huella: queda una huella negra, un pulgar; un confeti va corriendo con un cucurucho; Doña Doblez le para con el ala · queda
 ('SKPA7', 0.0, [P(3.6, 'seca'), P(7.6, 'pasos'), P(2.6, 'busca'), P(3.4, 'brusca'),
   S('No pasa nada. Es el último. Me lo invento.', k='invento', hold=.6), P(3.4, 'dobla'), P(3.6, 'pato'),
   D('¿Qué tal he quedado?', k='quetal', hold=.9),
   S('No. Un pato no. Cualquier cosa menos un pato.', k='patono', hold=.7),
   G('Cuac.', k='cuac', hold=.9), P(2.6, 'gira'),
   S('¿Eso ha sido un chiste?', 'bajito', k='chiste', hold=.6),
   G('...No lo sé. ¿Lo ha sido?', k='losido', hold=1.0), P(3.6, 'deshace'), P(6.4, 'yema'),
   S('Aquí.', 'bajito', k='aqui', hold=.8), P(4.6, 'vuela'), P(5.0, 'abreala'),
   D('Ah. Pues no era para tanto.', k='paratanto', hold=1.2), P(4.6, 'pueblo'),
   F('Y escribe, hijo.', k='escribe', hold=.4),
   PL('¿Sobre qué?', k='sobreque', hold=.3),
   F('Sobre y sello.', k='sello', hold=.6),
   A('Que eres igualito que tu', k='igualito2', hold=.05, gap=.1), P(1.2, 'fsss'), P(2.6, 'hojablanca'),
   PL('Volveré a verles. Se lo digo de palabra.', k='palabra', hold=.6), P(2.8, 'aplauden'), P(3.4, 'espera'),
   S('Bueno. ¿Y el precio?', k='precio', hold=.4),
   D('No hay.', k='nohay', hold=.5),
   S('¿Grímr?', k='grimrQ', hold=.3),
   G('Ninguno.', k='ninguno', hold=.5),
   S('Míralo otra vez.', k='otravez', hold=.4),
   G('Ya lo he mirado dos.', k='miradodos', hold=.8),
   S('No sé qué hacer con eso.', 'bajito', k='nosequehacer', hold=.8),
   D('Dar las gracias.', k='darlas', hold=1.0), P(2.6, 'abreboca'),
   S('...Gracias.', 'bajito', k='gracias', hold=1.4), P(1.8, 'crac'),
   S('¿Has sido tú?', k='hassido', hold=.4),
   G('No.', k='noG', hold=.5), P(2.0, 'caen'), P(4.8, 'huella'),
   D('Esa déjala. Así ya no está en blanco.', k='dejala', hold=1.4), P(2.6, 'queda')]),
 # ============================== 11 · SI SE ME CAE (almacén, aspecto de siempre) ==============================
 # palpa: se palpa los costados: tiene bulto; Pliego lleva en un lado un trocito de adhesivo: FRÁGIL; no se lo quita · silba: SKI anda silbando; pasan por delante de una balda de frascos y él no la mira; Grímr sí · runas: las runas se quedan encendidas un rato; SKI sigue silbando · calla: SKI deja de silbar
 ('SKCAE', 0.0, [P(4.0, 'palpa'), P(5.0, 'silba'),
   G('SKI.', k='ski', hold=.5),
   S('¿Qué?', k='que', hold=.3),
   G('Si se te cae algo. ¿Lo querrías de vuelta?', k='devuelta', hold=.6),
   S('Pues claro. Es mío.', k='esmio', hold=.7), P(4.4, 'runas'),
   S('¿Por qué?', k='porque', hold=.4),
   G('No quiero contestar.', k='noquiero', hold=1.0), P(3.0, 'calla')]),
 # ============================== TARJETA ==============================
 # piedra: la piedra tallada, en desplegable: se levanta con un clac: ÉTER: 49 % · Igual. · Se anota. · pausa: pausa larguísima · negro: a negro · pasillo: el pasillo del espejo; delante de los frascos, en el suelo, un papel doblado: un pato · fin
 ('SKTAR', 0.0, [P(3.4, 'piedra'),
   G('Falta una gota.', k='faltagota', hold=.6),
   S('Grímr.', k='grimrT', hold=.4),
   G('No cuadra.', k='nocuadra', hold=.5),
   S('Redondea.', k='redondea', hold=.5), P(3.8, 'pausa'),
   G('...Igual.', k='igual', hold=1.2), P(1.6, 'negro'), P(6.0, 'pasillo'), P(4.4, 'creditos')]),
]
# EL CAPÍTULO 12 ½ DURA DOCE MINUTOS Y MEDIO. DURA_SK manda: las pausas y los huecos entre líneas se encogen todos a la vez (factor f) hasta que cuadra; lo que se lee en pantalla (hold) se encoge menos.
DURA = 750.0
FIJAS = {'sube', 'resbalan', 'clac', 'silencio', 'gira', 'plas'}   # estas pausas no se tocan
def aprieta(f):
    q = []
    for name, lead, items in SCENES:
        r = []
        for it in items:
            if it[0] in 'LJ': r.append(it[:5] + (it[5] * (1 - (1 - f) * .4), it[6] * f) + it[7:])
            elif it[0] == 'P' and it[2] not in FIJAS: r.append(('P', it[1] * f, it[2]))
            else: r.append(it)
        q.append((name, lead * f, r))
    return q
def largo(Q): return sum(lead + sum(it[1] if it[0] == 'P' else tw(it[2], it[3]) + it[5] + it[6] if it[0] == 'L' else 0 for it in items) for _, lead, items in Q)
def ajusta():
    a, b = .4, 1.4
    for _ in range(60):
        m = (a + b) / 2
        if largo(aprieta(m)) > DURA: b = m
        else: a = m
    return a
PROHIBIDO = '«»"“”‘’…'
def main():
    global SCENES
    f = ajusta(); print(f'las pausas van al {f * 100:.1f} %'); SCENES = aprieta(f)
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
                if it[2]: marca(it[2], t); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]:.1f} s)')
                t += it[1]
            elif it[0] == 'M': marca(it[1], t)
            elif it[0] == 'MD':
                if not prev or not prev[2].startswith(it[2]): raise SystemExit(f'{name}: MD «{it[1]}»: la línea anterior no empieza por «{it[2]}»')
                v = prev[0] + tw(it[2], prev[3]); marca(it[1], v); rows.append(f'{v:7.2f}  {name:5} · {it[1]} (dentro de la línea anterior)')
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · CAPÍTULO 12 ½ · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

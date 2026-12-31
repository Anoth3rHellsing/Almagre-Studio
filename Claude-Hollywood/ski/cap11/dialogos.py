"""Las desventuras de SKI · Capítulo 11 «Etiqueta» (tercero de la segunda temporada) · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción) y marcas. Las líneas se colocan una tras otra según lo que tarda
en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep), así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos.
Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz):
 · `ski` · `grimr`: la máscara · `pliego`: el cofre escribano · `condesa`: la Condesa viuda de Entretela · `gasa`: su nieta · `dobladillo`: el mayordomo
 · `baron`: el Barón de Pana · `popelin` y `popelin2`: las hermanas Popelín · `guarda`: la del guardarropa · `salon`: todos a la vez. Brusca, la pelusa y los grillos no hablan.
EL ÉTER GOTEA cuando SKI se pone nervioso: nervioSK(t) y plocsSK() (src/05_base.js). Se seca de golpe en SKQEM.seca y ya no vuelve a gotear.
EL VALS: SKVLS, SKRDJ y SKBRR llevan la música en su rejilla (valsSK(t), src/05_base.js): quien baila y quien toca leen de ahí.
J(...): una línea que suena A LA VEZ que la anterior; se pinta en el lado contrario.
MD('k', 'principio de la frase'), justo detrás de una línea, marca el instante en que ya se ha escrito ese principio.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'dama': 13, 'noble': 19, 'seda': 20, 'lacayo': 17, 'coro': 12, 'cuenta': 18, 'pedante': 20, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'seco': 18}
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
def CO(txt, k=None, hold=.55, gap=.45, mood='dama'): return L('condesa', txt, mood, {}, hold=hold, gap=gap, k=k)
def GA(txt, k=None, hold=.45, gap=.4, mood='seda'): return L('gasa', txt, mood, {}, hold=hold, gap=gap, k=k)
def DO(txt, k=None, hold=.45, gap=.4, mood='lacayo'): return L('dobladillo', txt, mood, {}, hold=hold, gap=gap, k=k)
def BA(txt, k=None, hold=.45, gap=.4, mood='noble'): return L('baron', txt, mood, {}, hold=hold, gap=gap, k=k)
def P1(txt, k=None, hold=.45, gap=.35, mood='noble'): return L('popelin', txt, mood, {}, hold=hold, gap=gap, k=k)
def P2(txt, k=None, hold=.45, gap=.4, mood='noble'): return L('popelin2', txt, mood, {}, hold=hold, gap=gap, k=k)
def GU(txt, k=None, hold=.45, gap=.4, mood='noble'): return L('guarda', txt, mood, {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · CABECERA ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · PERCHA ==============================
 # tunel: el túnel de colores; caen: SKI, Brusca con la pelusa, Pliego · clac1, clac2, clac3: a oscuras: CLAC, CLAC, CLAC (en cada golpe se enciende un poco la vela y se ve a uno colgado)
 # cuelgan: una vela; los tres en una barra, cada uno en su percha, entre dos hileras de abrigos que no se acaban: SKI por la capucha, Pliego por el asa, Brusca por el collar; la pelusa se posa en un hombro de visón
 # balancea: se balancean; Grímr hace una pausa: la de quien ha estado practicando · ojos: SKI levanta los ojos hacia la máscara · rompe: se rompe la percha
 ('SKPCH', 0.0, [P(2.8, 'tunel'),
   G('Aviso.', k='aviso', hold=.4, gap=.3),
   S('¿Suelo?', k='suelo', hold=.2, gap=.3),
   G('No.', k='no', hold=.4, gap=.3),
   S('¿Agua?', k='agua', hold=.2, gap=.3),
   G('Percha.', k='percha', hold=.5, gap=.1), P(.75, 'clac1'), P(.75, 'clac2'), P(1.1, 'clac3'), P(3.8, 'cuelgan'),
   PL('No soy una prenda.', k='prenda'),
   S('Estás planchadísimo.', 'normal', SAR, k='planchado'), P(3.0, 'balancea'),
   G('Hace bueno.', k='bueno', hold=.8),
   S('...Sí. Se está bien.', k='bien'),
   G('Gracias.', k='gracias', hold=.7),
   S('¿Peligro?', k='peligro'),
   G('Sí. Por favor.', k='porfavor', hold=.8), P(1.4, 'ojos'),
   S('Eso no se dice así.', k='asi', hold=.4, gap=.1), P(1.3, 'rompe')]),
 # ============================== 2 · ESTE ==============================
 # cola: la antesala: veintidós caballeros polilla en fila, con chaleco, bastón y flor, todos perfectos · cartel: el cartel cosido como una etiqueta de cuello: SE BUSCA ACOMPAÑANTE. Un baile. Etiqueta rigurosa.
 # cae: SKI cae encima del último de la cola; se levanta, le sacude, le pisa el bastón · llega: al fondo la Condesa, sentada, de negro; a su lado, Gasa; SKI llega andando muy tieso; ve el luto
 # monoculo: veintidós caballeros dejan de respirar; a uno se le cae el monóculo dentro de la copa: clin · desmayo1: uno se desmaya; los demás miran al techo · desmayo3: se desmayan tres más; Dobladillo los pone en fila contra la pared
 # mira: la Condesa mira a SKI de arriba abajo: la capa rota, las botas, el brazo negro · techo: todos miran a SKI; todos miran al techo · firma: firma; le miran veintidós pares de ojos
 # ploc: de la manga cae una gota negra: PLOC · vuelve: la gota se queda quieta, como si se hubiera dado cuenta, y vuelve corriendo a la bota
 ('SKANT', 0.2, [P(4.0, 'cola'), P(3.0, 'cartel'), P(3.4, 'cae'),
   DO('El número veintitrés.', k='veintitres'), P(3.4, 'llega'),
   S('¿Quién se ha muerto?', k='muerto', hold=.3, gap=.1), P(2.2, 'monoculo'),
   CO('Mi marido.', k='marido', hold=.8),
   S('Vaya. ¿De qué?', k='deque'),
   P1('De un disgusto.', k='disgusto'),
   S('¿Qué disgusto?', k='quedisgusto'),
   BA('...De bolitas.', k='bolitas', mood='bajito', hold=.5, gap=.1), P(2.0, 'desmayo1'),
   S('¿Bolitas de naft...?', k='naft', hold=.1, gap=.05), P(3.4, 'desmayo3'), P(4.2, 'mira'),
   CO('Este.', k='este', hold=.9),
   PL('¿Está segura?', k='segura'),
   CO('Ponga que no se note nada raro.', k='raro', hold=.6), P(2.4, 'techo'),
   PL('Un baile. Hasta que acabe. Que no se note nada raro. Un botón.', k='contrato'),
   S('¿De oro?', k='deoro'),
   CO('De nácar.', k='nacar'),
   S('Si cobro, cumplo.', k='cumplo'), P(2.6, 'firma'), P(1.8, 'ploc'), P(2.6, 'vuelve')]),
 # ============================== 3 · SE TE NOTA ==============================
 # guardarropa: el mostrador y, detrás, novecientos abrigos hasta donde alcanza la vista; la polilla del gorrito espera · abrigos: mira a SKI, mira el brazo, mira los novecientos abrigos que tiene detrás; abre la boca
 # perchero: SKI se aparta detrás de un perchero; el brazo gotea; el hombro le hace pompas · estira: la mano derecha se le estira medio metro y tira un paragüero
 # etiquetas: Brusca, de abrigo en abrigo: se come LAS ETIQUETAS, una detrás de otra (no los abrigos) · otra: lo mira; mastica; se come otra
 ('SKGRD', 0.2, [P(3.6, 'guardarropa'),
   GU('¿Me deja el abrigo?', k='abrigo'),
   S('No llevo.', k='nollevo', hold=.5), P(4.4, 'abrigos'),
   GU('...Que se divierta.', k='divierta', hold=.7), P(3.6, 'perchero'),
   S('¿Qué le pasa a esto?', 'bajito', ALR, k='quepasa'),
   G('Estás nervioso.', k='nervioso'),
   S('No estoy nervioso.', k='noestoy', hold=.2, gap=.1), P(2.2, 'estira'),
   S('¿Hace eso siempre?', k='siempre'),
   G('Hace lo que tú haces por dentro.', k='dentro', hold=.8),
   S('¿Y no puede hacerlo por dentro?', k='pordentro'),
   G('No. Lo siento mucho.', k='siento', hold=.7),
   S('...¿Qué te pasa a ti?', k='ati'),
   G('Es de buena educación.', k='educacion', hold=.7), P(3.4, 'etiquetas'),
   PL('¡Eso no! ¡Que luego no se sabe de quién es cada cosa!', k='esono'), P(2.4, 'otra')]),
 # ============================== 4 · NO HE VISTO NADA ==============================
 # salon: EL GRAN SALÓN, entero, por primera vez: columnas de abrigos, la araña de mil broches, espejos de mano como casas; al fondo, la puerta del armario, altísima, cerrada; los grillos afinan la cremallera
 # reverencia: reverencias; la pelusa entra flotando detrás · arrodillan: todo el salón de rodillas; a la pelusa la sientan en el trono, en un cojín · jarron: a Pliego lo arriman a la pared y le ponen un jarrón encima
 # polvos: 1: SKI mete el brazo en una polvera; sale blanco; cosquillas · estornudo: ¡ATCHÍS!: una silueta blanca de SKI en la pared y SKI, negro otra vez, delante
 # biombo: 2: anda detrás de un biombo con pies; el biombo hace una reverencia; otro biombo se la devuelve · cortina: detrás del otro hay alguien comiéndose una cortina; se miran; no se han visto
 # planta: 3: una maceta delante; el éter, encantado, le saca una flor · premio: le dan un premio (una escarapela)
 # escalera: 4: baja la escalera y se le escapa todo por detrás: tres metros de cola negra y brillante · quieto: SKI, helado en el último escalón; las Popelín bajan los abanicos · moda: a los diez segundos, tres señoras arrastran una cortina negra
 # llegabaron: el Barón se acerca sin mirar para nada lo que está mirando · palmada: le da una palmada en la espalda y se va: a la capa le falta un trozo con forma de bocado
 # calla: TODO el salón se vuelve; la orquesta se para; al Barón le cuelga un hilo de la boca: lo sorbe
 ('SKGRN', 0.2, [P(6.4, 'salon'),
   DO('¡La Condesa viuda de Entretela! ¡Y... este!', k='anuncia', hold=.5), P(2.4, 'reverencia'),
   DO('¡Su Alteza!', k='alteza', hold=.5), P(3.6, 'arrodillan'), P(2.0, 'jarron'),
   PL('Señora, soy fedatario.', k='fedatario'),
   P1('Roble. Qué bonito.', k='roble', hold=.6), P(4.4, 'polvos'), P(2.8, 'estornudo'), P(4.6, 'biombo'), P(3.6, 'cortina'), P(4.2, 'planta'), P(2.4, 'premio'), P(4.2, 'escalera'), P(2.4, 'quieto'),
   P1('No me había fijado en la cola.', k='lacola'),
   P2('Yo tampoco. Desde que ha entrado.', k='tampoco'),
   P1('Será lo que se lleva.', k='selleva', hold=.6), P(3.0, 'moda'), P(2.2, 'llegabaron'),
   BA('Y eso que no he visto... ¿qué sería?', k='nohevisto'),
   S('¿Esto? Las sobras.', 'normal', SAR, k='sobras', hold=.6),
   G('Eso es una broma.', k='broma'),
   S('Claro.', 'normal', {}, k='claro', hold=.5),
   G('Se anota.', k='seanota', hold=.7), P(2.4, 'palmada'),
   S('¿Se ha comido usted mi capa?', 'normal', ALR, k='capa', hold=.3, gap=.1), P(3.0, 'calla'),
   BA('...No sé de qué me habla.', k='nose', hold=.6),
   CO('Aquí no se come. Se charla.', k='charla', mood='bajito', hold=.6),
   G('¿A qué hora se cena?', k='cena', hold=.5),
   S('¿Y a qué hora se cena?', k='cenaS'),
   CO('A ninguna. Sería reconocerlo.', k='ninguna', hold=.6),
   G('Qué lástima.', k='lastima', hold=.8), P(.5)]),
 # ============================== 5 · UNO, DOS, TRES ==============================
 # mano: la Condesa le tiende la mano: es la hora de bailar · vals: EMPIEZA EL VALS (rejilla del vals: aquí el primer tiempo): cojo; pisa a la Condesa, a un duque y a sí mismo
 # perfecto: LA PIERNA DERECHA, la de éter, da un paso perfecto; y otro; un giro; la izquierda corre detrás · pie: SKI se mira el pie · parpadea: Grímr no contesta; las runas parpadean una vez
 # bailan: bailan, y por un momento, bien: el salón entero gira · retratos: la pared de retratos: muchachas polilla mirando hacia arriba; debajo, una fecha · aprieta: la mano de la Condesa, en el hombro de SKI, aprieta la tela
 # clavo: el último retrato, con las antenas demasiado grandes: ORGANZA DE ENTRETELA; al lado, un clavo y nada colgado
 ('SKVLS', 0.2, [P(3.0, 'mano'),
   S('No sé bailar.', 'bajito', {}, k='nose'),
   CO('Ya se ve.', k='yaseve', hold=.6), P(7.2, 'vals'), P(4.8, 'perfecto'),
   S('¿Le has enseñado tú?', k='ensenado'),
   G('No.', k='no', hold=.6),
   S('¿Y dónde ha aprendido?', k='aprendido', hold=.5), P(2.2, 'parpadea'),
   G('Uno, dos, tres. Por favor.', k='unodostres', hold=.6), P(7.2, 'bailan'), P(4.4, 'retratos'),
   S('¿Quiénes son?', k='quienes'),
   CO('Las que se han presentado.', k='presentado'),
   S('¿Y dónde están?', k='dondeestan'),
   CO('Llegaron muy alto.', k='alto', hold=.8), P(2.6, 'aprieta'), P(4.6, 'clavo')]),
 # ============================== 6 · ENTRETENIDAS ==============================
 # balcon: el cajón de los guantes, abierto: un balcón sobre el salón; SKI escurre la manga en una maceta; Gasa, sentada con los pies colgando, mira la puerta cerrada
 # nada: SKI no tiene nada que decir contra eso · entiende: abajo sigue la música; SKI mira los retratos, mira la puerta; lo entiende: deja de moverse · contrato: abajo, el contrato que asoma de la lengua de Pliego: QUE NO SE NOTE NADA RARO
 # chorro: PLOC, ploc, un chorro entero: el éter cae por el balcón como una cortina; se agarra el brazo; no para · charco: Gasa mira el charco; mira a SKI · seva: y se va
 ('SKBLC', 0.2, [P(4.2, 'balcon'),
   GA('¿Usted viene de fuera?', k='fuera'),
   S('De bastante fuera.', k='bastante'),
   GA('¿Y la ha visto? La luz. De cerca.', k='laluz'),
   S('Alguna.', k='alguna'),
   GA('¿Cómo es?', k='comoes'),
   S('Depende. ¿Para qué quieres verla?', k='depende'),
   GA('Para verla.', k='paraverla', hold=.7), P(2.4, 'nada'),
   GA('Esta noche subo yo. Mi madre subió hace tres años. Dicen que allí se está muy bien.', k='madre', hold=.8),
   GA('¿Por qué no vuelve ninguna?', k='ninguna', hold=.8), P(5.2, 'entiende'), P(3.0, 'contrato'),
   S('...Estarán entretenidas.', 'bajito', {}, k='entretenidas', hold=.7, gap=.2), P(5.0, 'chorro'), P(2.4, 'charco'),
   GA('Es usted muy educado.', k='educado', hold=1.0), P(3.4, 'seva'),
   G('Catorce.', k='catorce', hold=.6),
   S('¿Catorce qué?', 'bajito', {}, k='catorceque'),
   G('Mentiras. Esta noche. No las anota nadie.', k='mentiras', hold=.8),
   S('...Quince.', 'bajito', {}, k='quince', hold=1.0), P(1.2)]),
 # ============================== 7 · LA RENDIJA ==============================
 # crujido: UN CRUJIDO ENORME; se apagan las velas · abre: la puerta del armario se abre un dedo: LA LUZ entra como un cuchillo: una raya blanca de arriba abajo, y una alfombra de luz en el suelo; fuera, algo que zumba
 # paso: todas las polillas han dado un paso adelante; lo disimulan: el guante, la flor · suben: cinco muchachas de blanco suben por una escalera de cajones hasta la barra; Gasa es la tercera; al fondo de la barra, la Rendija
 # panuelos: la gente saca los pañuelos: los llevaban ya preparados · condesa: la Condesa mira al frente y aplaude despacio; no le tiembla nada, salvo una antena
 # primera: la primera muchacha llega al final de la barra y abre las alas; la orquesta coge aire
 ('SKRDJ', 0.0, [P(2.6, 'crujido'), P(6.4, 'abre'), P(3.4, 'paso'),
   DO('El Vals de la Luz.', k='elvals', hold=.8), P(6.6, 'suben'),
   P1('Qué bonitas.', k='bonitas'),
   P2('Qué alto van a llegar.', k='quealto', hold=.6), P(3.6, 'panuelos'),
   G('Peligro.', k='peligro'),
   S('Ya lo sé.', 'bajito', {}, k='yalose'),
   G('Lo sabe todo el mundo.', k='todoelmundo', hold=.8), P(3.6, 'condesa'),
   S('¿Por qué no se lo dice?', k='nolodice'),
   CO('No sería correcto.', k='correcto', hold=.9), P(4.4, 'primera')]),
 # ============================== 8 · SE QUEMAN ==============================
 # zi: la cremallera se queda a la mitad: Zi... · vuelto: todo el salón, vuelto; SKI solo en medio de la pista, con el brazo colgando · zumba: nadie se mueve; se oye zumbar lo de fuera
 # suelta: alguien suelta una cortina · domino: se desmaya medio salón, por orden, como un dominó · seca: SKI se mira la manga: ESTÁ SECA: la primera vez en toda la noche
 # sientan: arriba, cuatro muchachas se han sentado en la barra, muy pálidas; una llora; Gasa sigue de pie · alas: Gasa se vuelve hacia la luz y abre las alas
 ('SKQEM', 0.0, [
   S('Se queman.', 'normal', {}, k='sequeman', hold=.7, gap=.1), P(1.6, 'zi'), P(3.6, 'vuelto'),
   P1('¿Perdón?', k='perdon', hold=.6),
   S('Que se queman. Las que suben. No llegan alto. No se está bien allí. Se queman, y lo sabéis todos, y aplaudís.', 'normal', {}, k='discurso', hold=.8), P(3.4, 'zumba'),
   BA('Caballero. Eso... no se dice.', k='nosedice', hold=.6),
   S('Ya. Tampoco se dice que os estáis comiendo las cortinas.', 'normal', {}, k='cortinas', hold=.3, gap=.1), P(1.8, 'suelta'),
   S('Tampoco se dice naftalina.', 'normal', {}, k='naftalina', hold=.3, gap=.1), P(4.4, 'domino'),
   DO('El caballero queda retirado de la lista.', k='retirado'),
   PL('Se ha notado algo raro. El botón está perdido.', k='perdido'),
   S('Pues perdido.', 'normal', {}, k='pues', hold=.7), P(4.2, 'seca'), P(4.0, 'sientan'),
   GA('Pero yo la quiero ver.', k='quierover', hold=1.0), P(3.6, 'alas')]),
 # ============================== 9 · ¿ME CONCEDE ESTE BAILE? ==============================
 # corre: SKI corre y trepa por los abrigos: manga, cuello, solapa · abrigo: se le cae uno encima, enorme: durante un segundo, un señor con abrigo, sin una mancha · tira: lo tira; Brusca, abajo, cierra los ojos
 # barra: la barra, estrecha y brillante; Gasa con un pie en el aire; la luz le atraviesa las alas · tiende: SKI no la agarra: se para, se estira la capa llena de mordiscos y le tiende la mano, LA IZQUIERDA
 # pieaire: Gasa, con el pie en el aire · damano: le da la mano; los grillos no saben qué hacer; miran a la Condesa; la Condesa se levanta
 # vals: EL VALS DE LA LUZ (rejilla del vals: aquí el primer tiempo): los dos girando en la barra hacia la Rendija, pequeños, a contraluz; SKI, siempre del lado de fuera
 # vueltas: en cada vuelta la pierna izquierda pasa por la raya blanca: un destello, y el paso siguiente es un poco más corto; la bota humea · borde: llegan al borde: un dedo de ancho y todo el mundo al otro lado; Gasa cierra los ojos
 # velo: el éter SUBE SOLO desde la pierna y se abre delante de los dos como un cristal ahumado: la luz, morada, luego ámbar, se deja mirar · bombilla: fuera, una habitación inmensa a oscuras, y colgada de un cable, UNA BOMBILLA; dentro, una cosa finísima
 # antenas: se le mueven las antenas · mira: Gasa mira a SKI mucho rato: contenta y triste · tiraun: le tira un poco de la mano, hacia dentro · vuelven: de espaldas a la luz; la puerta empieza a cerrarse
 # ocho: OCHO COMPASES, enteros, sin un tropiezo · ultima: última nota · clonc: la puerta se cierra; oscuridad · reverencia: SKI de pie; hace la reverencia · cae: y se cae de la barra
 ('SKBRR', 0.0, [P(4.6, 'corre'), P(1.6, 'abrigo'),
   S('¡Quita, que no veo!', 'grito', {}, k='quita', hold=.3, gap=.1), P(1.8, 'tira'), P(4.0, 'barra'), P(3.2, 'tiende'),
   S('¿Me concede este baile?', 'normal', {}, k='concede', hold=.7), P(2.4, 'pieaire'),
   GA('...No se puede dejar a nadie a medio baile.', k='medio', hold=.6),
   S('Ya. Es de muy mala educación.', k='mala', hold=.5), P(4.0, 'damano'),
   CO('¿No han oído al caballero? Música.', k='musica', hold=.5, gap=.2), P(9.0, 'vals'),
   G('Quema.', k='quema', hold=.5, gap=.8),   # el «Ya.» va .3 s detrás del primer destello
   S('Ya.', 'bajito', {}, k='ya', gap=.1),
   G('Puedes parar. Por favor.', k='parar', hold=.6),
   S('Si paro, se va.', 'bajito', {}, k='siparo', hold=.7), P(6.0, 'vueltas'),
   S('¿Viene usted mucho por aquí?', k='mucho'),
   GA('Es mi primera vez.', k='primeravez'),
   S('Se le da muy bien.', k='sele'),
   GA('Usted me ha pisado cuatro veces.', k='pisado'),
   S('Son nervios.', k='nervios', hold=.7), P(3.6, 'borde'),
   GA('No la veo. Es demasiada.', k='demasiada', hold=.6), P(6.4, 'velo'), P(4.6, 'bombilla'),
   GA('Es un hilo.', k='hilo', hold=.7), P(1.8, 'antenas'),
   GA('Es solo un hilo.', k='solohilo', hold=.7),
   S('¿Te esperabas más?', 'bajito', {}, k='esperabas'), P(3.4, 'mira'),
   GA('No. Es precioso.', k='precioso', hold=1.0), P(1.8, 'tiraun'),
   GA('¿Volvemos?', k='volvemos', hold=.7), P(4.0, 'vuelven'), P(12.0, 'ocho'), P(1.8, 'ultima'), P(1.6, 'clonc'), P(4.2, 'reverencia'), P(1.6, 'cae')]),
 # ============================== 10 · LO QUE SE NOTABA ==============================
 # monton: un montón de abrigos donde ha caído; alguien enciende una vela; luego otra · unojo: SKI abre un ojo: no sabe si ha sido educación
 # escalon: las cinco muchachas sentadas en el escalón: están las cinco · guante: una señora se acerca a la suya; no sabe qué se hace en estos casos: le coloca un guante; luego la abraza
 # boton: el Barón se saca un botón de la boca · abanico: una Popelín baja el abanico · levanta: la Condesa le tiende la mano y lo levanta
 # todos: el salón entero: SÍ · trastos: SKI mira la polvera, el biombo y la maceta con su premio · suelo: nadie contesta: miran todos al suelo
 # nacar: la Condesa se quita del luto un botón de nácar y se lo pone en la mano IZQUIERDA · sello: CUMPLIDO, con el jarrón todavía puesto · columna: la página: Pierna izquierda. Motivo: por una polilla que quería ver la luz.
 # hilo: Gasa cuelga un hilo del clavo vacío, al lado de su madre
 ('SKNTB', 0.2, [P(4.4, 'monton'),
   G('Pierna izquierda. Lo que quedaba. Se anota.', k='pierna', hold=.8, gap=.9),
   G('...Lo siento mucho.', k='siento', hold=.9), P(2.0, 'unojo'), P(3.6, 'escalon'), P(5.4, 'guante'), P(1.8, 'boton'),
   BA('Yo... me como las cortinas.', k='comocortinas', hold=.7), P(2.2, 'abanico'),
   P1('Y yo.', k='yyo'),
   P2('Yo me comí tu vestido de novia.', k='novia', hold=.6),
   P1('Lo sabía.', k='losabia', hold=.7), P(3.4, 'levanta'),
   S('Se me ha notado un poco.', k='notado'),
   CO('Desde que cayó de la percha.', k='desde', hold=.6),
   S('¿Todo el rato?', k='todoelrato', hold=.4, gap=.2),
   L('salon', 'Sí.', 'coro', {}, hold=.9, gap=.4, k='todos'), P(3.8, 'trastos'),
   S('¿Y por qué no me han dicho nada?', k='pornada'), P(3.0, 'suelo'),
   CO('Se presentaron veintitrés. Veintidós, con unos modales exquisitos.', k='exquisitos'),
   S('¿Y me eligió a mí?', k='eligio'),
   CO('Yo no podía decirlo.', k='nopodia', hold=1.1), P(4.0, 'nacar'),
   PL('El contrato decía...', k='decia', hold=.2),
   CO('Yo no he notado nada raro.', k='nadararo', hold=.8), P(1.6, 'sello'), P(4.8, 'columna'), P(6.0, 'hilo')]),
 # ============================== 11 · SI LO SUPIERAN TODOS ==============================
 # sombrereras: la estantería de arriba, entre sombrereras; abajo están cenando y hacen un ruido espantoso; SKI con las dos piernas negras colgando; Brusca dormida, con un hilo y una etiqueta asomando de la boca
 # silencio: silencio · rie: alguien ríe abajo; SKI da vueltas al botón con la izquierda; polvo de ala en las yemas · calla: la máscara no dice nada; las runas apagadas; Brusca abre un ojo
 # asiente: SKI asiente muy despacio, muchas veces · abajo: no vuelve a preguntar; abajo, un vals
 ('SKSPR', 0.4, [P(5.6, 'sombrereras'),
   G('Un cofre entra en una taberna.', k='cofre', hold=.9),
   S('...¿Y?', k='y', hold=.6),
   G('Se sienta.', k='sesienta', hold=.8), P(2.4, 'silencio'),
   S('Te falta el final.', k='final'),
   G('¿Tienen final?', k='tienen', hold=.7),
   S('Los buenos, sí.', k='buenos', hold=.7), P(6.4, 'rie'),
   S('Oye.', 'bajito', {}, k='oye', hold=.6),
   G('Qué.', k='que', hold=.6),
   S('Si hubiera algo que lo supiera todo el mundo menos yo. ¿Tú me lo dirías?', 'bajito', {}, k='dirias', hold=.9), P(5.2, 'calla'),
   G('No quiero contestar.', k='noquiero', hold=1.2), P(3.8, 'asiente'),
   S('...Qué educado.', 'bajito', {}, k='queeducado', hold=1.0), P(4.6, 'abajo')]),
 # ============================== 12 · LA REVERENCIA y la tarjeta ==============================
 # almacen: el almacén; el espejo · llena: en el hueco de abajo del todo, un frasco alto que se cierra · escribe: la etiqueta se escribe sola: Pierna izquierda, resto.
 # sombra: en el cristal, la sombra del hombre está más alta: ya tiene las dos piernas · talon: contra la madera, un talón: tac, tac-tac; tac, tac-tac · inclina: la sombra se inclina: una reverencia, perfecta
 # piedra: una etiqueta de tela cosida a la piedra: ÉTER: 40 % · Se anota. y los símbolos de lavado · negro: a negro; Grímr solo · ronquido: un ronquido · creditos
 ('SKFIN', 0.2, [P(2.6, 'almacen'), P(2.0, 'llena'), P(3.0, 'escribe'), P(3.0, 'sombra'), P(3.4, 'talon'), P(3.4, 'inclina'), P(1.0, 'piedra'),
   G('Éter: cuarenta por ciento.', k='eter40', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(1.6, 'negro'),
   G('Buenas noches.', k='buenas', hold=.6, gap=.4), P(2.4, 'ronquido'), G('...Muy amable.', k='amable', hold=1.2), P(5.0, 'creditos')]),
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
          '   SKI · CAPÍTULO 11 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

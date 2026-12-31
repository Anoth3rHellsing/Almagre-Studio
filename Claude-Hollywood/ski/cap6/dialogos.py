"""Las desventuras de SKI · Capítulo 6 «Paga doble» · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz):
 · `ski`: SKI, con la máscara · `grimr`: GRÍMR, la máscara (piedra tallada con runas ámbar) · `pliego`: Pliego, el cofre escribano (pergamino con lacre)
 · NUEVOS (sin bocadillo ni voz todavía; mientras tanto salen con el papel y la voz de serie):
   `coronel`: el Coronel Hojalata (chapa litografiada con remaches; redoble de tambor de juguete) · `tropa`: los soldaditos, a coro (la misma chapa)
   `marquesa`: la Marquesa de Biscuit (tarjeta de visita con puntilla dorada; caja de música, una nota por sílaba)
   `serrin`: Serrín, el oso del montaplatos (etiqueta de tela cosida; grave y blando, de fieltro)
 · Brusca, el Tentetieso, el Ratón, la Durmiente y las muñecas de la corte no hablan.
ÁNIMOS NUEVOS (CPS aquí y MOODS en src/05_base.js, de momento): `hojalata` (el Coronel: marcial), `biscuit` (la Marquesa: medida, sin un gesto),
   `fieltro` (Serrín: lento y blando) y `cuerda` (cualquier juguete al que le queda poca cuerda: muy despacio; la tropa habla siempre así).
QUEDARSE SIN CUERDA, el recurso del capítulo. Dos campos de la línea (opcionales; pasan tal cual a DLG):
 · `frena: K` (K > 1): la frase se escribe cada vez más despacio. La letra i de n tarda f(i) / cps, con f(i) = 1 + (K − 1) · (i / (n − 1))²: la primera
   va a la velocidad del ánimo y la última, K veces más lenta (las pausas de comas y puntos se estiran igual). El bleep baja de tono con f, como un
   disco que se para. tw() de aquí y cuerdaAfinaSK() de 05_base.js hacen la misma cuenta.
 · `para: true`: se le acaba la cuerda A MEDIA PALABRA. `txt` es solo lo que llega a decir (termina en media palabra, sin puntos suspensivos); cuando
   se escribe la última letra, el bocadillo se queda CONGELADO (ni reposo, ni cierre de frase) lo que dure `hold`. Su marca tiene tres tiempos:
   `k` (empieza a hablar), `kP` (el instante en que se para: la última letra) y `kE` (se quita el bocadillo).
DOS A LA VEZ: J(...) es una línea que suena A LA VEZ que la anterior (el Coronel y la Marquesa: «Mercenario. Entréguela.» y «¿A quién?»). Va a una
segunda pista, DLG2, que 99_pelicula.js pinta en el lado contrario de la pantalla que la de la pista principal. No adelanta el reloj.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'abuela': 14, 'pedante': 20, 'viejo': 12, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'brann': 17, 'pim': 26, 'coro': 20, 'feriante': 28, 'seco': 18, 'aguijon': 9, 'viscoso': 14, 'impreso': 19, 'estoque': 24,
       'hojalata': 19, 'biscuit': 16, 'fieltro': 13, 'cuerda': 9}
PAUSA = {'agotado': 2.6, 'sueno': 2}   # MOODS[m].pause: lo que estira las pausas de comas y puntos
def freno(i, n, frena): return 1 + (frena - 1) * (i / (n - 1)) ** 2 if frena and n > 1 else 1
def tw(txt, mood, frena=None):
    t, cps, pa, n = 0.0, CPS.get(mood or 'normal', 22), PAUSA.get(mood, 1), len(txt)
    for i, ch in enumerate(txt):
        f = freno(i, n, frena)
        t += f / cps
        if ch == ',': t += .14 * f * pa
        if ch in '.!?' and i + 1 < n and txt[i + 1] == ' ': t += .3 * f * pa
    return t
def L(who, txt, mood='normal', face=None, hold=.35, gap=.4, k=None, nombre=None, frena=None, para=False): return ('L', who, txt, mood, face or {}, hold, gap, k, nombre, {'frena': frena, 'para': para})
def J(linea): return ('J',) + linea[1:]
def P(s, k=None): return ('P', s, k)
def M(k): return ('M', k)
def R(big, small, col='#e8eef8', dur=3.0): return ('R', big, small, col, dur)
def S(txt, mood='normal', face=None, k=None, hold=.35, gap=.4): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.6, gap=.5, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}
def PL(txt, mood='pedante', k=None, hold=.4, gap=.4): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
def CO(txt, k=None, hold=.45, gap=.4, mood='hojalata', frena=None, para=False): return L('coronel', txt, mood, {}, hold=hold, gap=gap, k=k, frena=frena, para=para)
def TR(txt, k=None, hold=.6, gap=.4, mood='cuerda', frena=None, para=False): return L('tropa', txt, mood, {}, hold=hold, gap=gap, k=k, frena=frena, para=para)
def MA(txt, k=None, hold=.55, gap=.45, mood='biscuit', frena=None, para=False): return L('marquesa', txt, mood, {}, hold=hold, gap=gap, k=k, frena=frena, para=para)
def SE(txt, k=None, hold=.5, gap=.4, mood='fieltro'): return L('serrin', txt, mood, {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · INTRO (la cabecera de la serie) ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · ES GRANDE ==============================
 # caen: caen sobre la alfombra: hierba de lana roja que les llega por la cintura · cielo: encima, un cielo de florecitas repetidas (papel pintado)
 # durmiente: muy arriba, por la claraboya, la cara de porcelana del tamaño de una luna, con un ojo abierto; los mira y no hace nada más
 # mira: SKI mira alrededor · silla: la pata de una silla, como una torre · dedal: un dedal, como un pozo · hilo: Pliego se mide con un hilo
 # rumor: un rumor; tiembla la lana · canica: una canica de cristal como una casa, con una espiral de colores dentro, cruza rodando y les pasa a un palmo
 # clic: la lámpara del techo se enciende sola · dia: es de día; Brusca pasta alfombra
 ('SKGRA', 0.0, [P(3.2, 'caen'), P(2.2, 'cielo'), P(3.2, 'durmiente'),
   S('Vale. ¿Dónde está el peligro?', 'normal', {}, k='peligro'),
   G('No hay.', k='nohay'),
   S('¿Y la trampa?', 'normal', SAR, k='trampa'),
   G('Es grande.', k='grande', hold=.9), P(1.6, 'mira'), P(1.6, 'silla'), P(1.6, 'dedal'), P(1.6, 'hilo'),
   PL('Somos del tamaño de un botón de camisa.', k='boton'),
   S('No lo digas.', 'normal', SAR, k='nolodigas'), P(1.4, 'rumor'), P(3.2, 'canica'),
   S('¡¿Y ESO?!', 'grito', ALR, k='yeso'),
   G('Una canica. Es un juguete.', k='juguete'),
   S('¡Casi me mata!', 'grito', ALR, k='mata'),
   G('Jugando.', k='jugando', hold=.9), P(1.0, 'clic'), P(2.2, 'dia')]),
 # ============================== 2 · EL REGIMIENTO ==============================
 # tambor: un tambor, fuera de cuadro · desfile: por la pradera de lana desfila la columna de soldaditos, todos iguales, a cámara lenta (no pueden ir más deprisa)
 # undos (para): la tropa cuenta el paso; en undosP el último se queda parado con el pie en el aire · nomiran: los demás no se dan la vuelta
 # ordenanzas: dos ordenanzas lo recogen, rígido como una tabla · carro: lo apilan en un carro con otros diez
 # coronel: llega el Coronel Hojalata · repasa: mira a SKI de arriba abajo · vuelta: le da la vuelta · busca: le busca algo en la espalda
 # oooh: sensación en la tropa, a cámara lenta: un «ooooh» que tarda cuatro segundos · tapa: Pliego se abre · aparte: el Coronel se lleva a SKI aparte
 # robaron (frena): el Coronel ya habla más despacio · sepa (frena y para): se queda sin cuerda en sepaP · sacude: un ordenanza lo sacude y sigue
 # lengua: Pliego, ya con la lengua fuera · firma: SKI firma · gorro: el Coronel le pone un gorro de papel de periódico · anticipo: veinte botones
 ('SKREG', 0.2, [P(1.6, 'tambor'), P(2.4, 'desfile'),
   TR('Un... dos... Un... dos... Un... d', k='undos', frena=2.0, para=True, hold=1.2), P(1.4, 'nomiran'), P(2.4, 'ordenanzas'), P(2.0, 'carro'),
   P(2.0, 'coronel'), P(1.4, 'repasa'), P(1.4, 'vuelta'), P(1.4, 'busca'),
   CO('¿Dónde lleva usted la llave?', k='llave'),
   S('No llevo.', 'normal', {}, k='nollevo'),
   CO('¿Y quién le da cuerda?', k='cuerda'),
   S('Nadie. Desayuno.', 'normal', {}, k='desayuno', hold=.5),
   TR('Oooooooooooooooh...', k='oooh', frena=3.0, hold=.5),
   CO('¡Un autónomo!', k='autonomo', hold=.6), P(.7, 'tapa'),
   PL('Como yo.', k='comoyo', hold=.6), P(1.8, 'aparte'),
   CO('Caballero. Esta casa tenía una Llave. Una.', k='casa'),
   CO('Nos la robaron las de arriba.', k='robaron', frena=2.0, gap=.3),
   CO('Sin ella, mis hombres se p... se pa', k='sepa', mood='cuerda', frena=2.0, para=True, hold=1.0, gap=.1), P(1.2, 'sacude'),
   CO('...se paran. Tráigamela. Pago el doble.', k='doble'),
   S('¿El doble de qué?', 'normal', {}, k='deque'),
   CO('De lo que paguen ellas.', k='ellas'),
   S('¿Y cuánto pagan ellas?', 'normal', {}, k='cuanto'),
   CO('No lo sabemos. Estamos en guerra.', k='guerra', hold=.8), P(.7, 'lengua'),
   PL('Recuperación de llave. Precio: el doble de una cantidad desconocida. Firme.', k='contrato'),
   S('Nunca me habían ofrecido tanto.', 'normal', RIS, k='tanto', hold=.6), P(1.6, 'firma'), P(1.8, 'gorro'), P(2.0, 'anticipo'),
   G('Arriba. Peligro.', k='arriba'),
   S('Has dicho que no había.', 'normal', {}, k='nohabia'),
   G('En la casa. De quien vive en ella no he dicho nada.', k='vive', hold=.9), P(.6)]),
 # ============================== 3 · LAS DE ARRIBA ==============================
 # escalera: la escalera es una pared · cesta: al pie, una cesta colgada de un cordel y, dentro, un oso de peluche viejo con la mano en la cuerda
 # paga: SKI paga un botón (le quedan 19) · tira: el oso tira · suben: suben despacio, pasando escalones como pisos (VIAJE 1 del montaplatos)
 # quita: SKI se quita el gorro de papel y se lo guarda (arriba no puede verse) · llegan: arriba: una puerta y, delante, el Tentetieso, con casco
 # empujon1: SKI lo aparta de un empujón · vuelve1: se inclina hasta el suelo, vuelve y le da un cabezazo · empujon2: más fuerte · vuelve2: vuelve más fuerte
 # brusca: Brusca pasa por debajo, tan tranquila · debajo: SKI la mira y pasa por debajo
 # salon: el Salón de Té: la mesa larga puesta con todo, doce muñecas sentadas, inmóviles; solo se les mueven los ojos; preside la Marquesa
 # sienta: SKI se sienta · sirven: le sirven un té que no existe · mirataza: lo mira · bebe: SKI bebe nada · servilleta: Brusca se come la servilleta
 # mano: la Marquesa alarga una mano muy despacio · toctoc: dos golpecitos en el pecho: suena a lleno · toc: le toca el hombro: suena a otra cosa
 # ojos: silencio en la mesa: doce pares de ojos · grieta: la Marquesa se toca la grieta de la mejilla
 # nudillos: SKI da con los nudillos en la muñeca de al lado: toc, suena hueca; se le va la mano de golpe · manonegra: SKI no contesta; se mira la mano negra
 # semiran: SKI y Pliego se miran · firma: firma · tapete: la Marquesa le pone al cuello un tapete de ganchillo, de capa · anticipo: veinte botones (39)
 # clic: fuera, se apaga la lámpara · noche: es de noche
 ('SKCOR', 0.2, [P(2.2, 'escalera'), P(1.6, 'cesta'),
   SE('¿Sube o baja?', k='subeobaja'),
   S('Sube.', 'normal', {}, k='sube'),
   SE('Un botón.', k='unboton'), P(1.0, 'paga'), P(.8, 'tira'), P(2.2, 'suben'),
   S('¿Usted de qué bando es?', 'normal', {}, k='bando'),
   SE('Del montaplatos.', k='montaplatos', hold=.9), P(1.4, 'quita'),
   P(1.6, 'llegan'), P(1.0, 'empujon1'), P(1.4, 'vuelve1'), P(.9, 'empujon2'), P(1.4, 'vuelve2'), P(1.6, 'brusca'), P(1.6, 'debajo'),
   P(3.0, 'salon'),
   MA('No se quede en la puerta, que hace corriente.', k='puerta'),
   MA('Y no gesticule. Aquí la cuerda es un bien escaso.', k='gesticule', hold=.8), P(1.4, 'sienta'), P(1.8, 'sirven'), P(1.0, 'mirataza'),
   S('Está vacía.', 'normal', {}, k='vacia'),
   MA('Es té de visita. Bébaselo.', k='visita', hold=.7), P(1.4, 'bebe'), P(1.2, 'servilleta'), P(1.8, 'mano'), P(1.2, 'toctoc'),
   MA('Relleno. Qué ordinario.', k='relleno'), P(1.0, 'toc'),
   MA('Y arreglado. Se le ven las juntas.', k='juntas'),
   S('A usted también.', 'normal', SAR, k='tambien', hold=.6), P(2.0, 'ojos'), P(1.4, 'grieta'),
   MA('A mí me arregló alguien que me quería. ¿Y a usted?', k='queria', hold=1.0),
   S('...Estamos en ello.', 'bajito', {}, k='enello', hold=.7),
   G('Se anota.', k='seanota', hold=.8), P(1.6, 'nudillos'),
   S('Están huecas.', 'normal', ALR, k='huecas'),
   MA('Somos de porcelana, caballero. Lo estamos todas. No es de buena educación señalarlo.', k='porcelana'),
   S('¿Y no le importa?', 'bajito', {}, k='importa'),
   MA('Me importaría estar llena de algo que no he elegido.', k='elegido', hold=1.1), P(2.6, 'manonegra'),
   MA('A lo que venía. Esta casa tenía una Llave. Nos la robaron los de abajo. Tráigamela. Pago el doble.', k='llave'),
   S('¿El doble de qué?', 'normal', {}, k='deque'),
   MA('De lo que paguen ellos.', k='ellos', hold=.8), P(1.4, 'semiran'),
   PL('El doble del doble del doble. Eso no acaba nunca.', 'bajito', k='nunca'),
   S('Eso es paga doble. Redacta.', 'bajito', {}, k='redacta'),
   G('Dos clientes. Enemigos. Doble peligro.', k='peligro'),
   S('¿Te alegra?', 'normal', {}, k='alegra'),
   G('Es una observación.', k='observacion', hold=.8), P(1.4, 'firma'), P(1.8, 'tapete'), P(1.8, 'anticipo'), P(1.0, 'clic'), P(1.8, 'noche')]),
 # ============================== 4 · EL ENREDO ==============================
 # Montaje, con el vals a doble velocidad. Los viajes del montaplatos (cada uno cuesta un botón; viajesSK() de 05_base.js los da todos, con su instante):
 # baja1: VIAJE 2, baja y se pone el gorro de papel · revista1: abajo, el Coronel pasa revista: SKI firme en la fila, el único que respira
 # sube1: VIAJE 3, sube y se pone el tapete · merienda1: arriba, levanta la taza vacía con el meñique estirado
 # baja2: VIAJE 4 (gorro) · revista2 · sube2: VIAJE 5 (tapete) · merienda2
 # rafaga: 17 viajes seguidos, cada uno más corto (gorro, tapete, gorro...); Serrín pierde un poco más de serrín en cada uno y la bolsa de SKI adelgaza.
 #   Acaba abajo, con el gorro: van 22 botones en transporte · cabra: SKI le pone el gorro a Brusca y la deja en la fila
 # sube3: VIAJE 23, SKI sube (tapete) mientras abajo... · revistacabra: el Coronel le pasa revista a la cabra · parte: Brusca se come el parte de guerra
 # cuadra: el Coronel se cuadra · silla: arriba, SKI deja a Pliego en su silla · terrones: las muñecas le echan dentro los terrones
 # baja3: VIAJE 24, baja (sin nada puesto) · recoge: le quita el gorro a Brusca y se lo pone · sube4: VIAJE 25, sube... y no se cambia
 # error1: entra en el Salón de Té con el gorro de papel; doce pares de ojos · desmayo: una muñeca se desmaya: se le acaba la cuerda del susto
 # baja4: VIAJE 26, baja corriendo y se cambia en la cesta: se pone el tapete · error2: entra en la revista con el tapete de ganchillo
 # clavo: el Coronel le enseña el sitio de la Llave: un clavo en la pared, vacío · sube5: VIAJE 27 (sigue con el tapete: esta vez acierta)
 # cojin: la Marquesa le enseña el suyo: un cojín de terciopelo, vacío · roido: el clavo está roído · roido2: el cojín, también: los mismos dientes
 # baja5: VIAJE 28, bajan SKI y Pliego (ya sin gorro ni tapete) a buscar a Brusca. Quedan 12 botones.
 ('SKENR', 0.2, [
   SE('¿Sube o baja?', k='subeobaja', hold=.3, gap=.2),
   S('Baja.', 'prisa', {}, k='baja', hold=.2, gap=.2),
   SE('Un botón.', k='unboton', hold=.3, gap=.2), P(1.4, 'baja1'), P(2.8, 'revista1'),
   SE('Un botón.', k='unboton2', hold=.3, gap=.2), P(1.2, 'sube1'), P(2.6, 'merienda1'),
   P(1.0, 'baja2'), P(1.6, 'revista2'), P(.9, 'sube2'), P(1.4, 'merienda2'), P(9.2, 'rafaga'),
   PL('Llevamos gastados veintidós botones en transporte.', k='gastados'),
   S('Es inversión.', 'normal', {}, k='inversion', hold=.6), P(1.6, 'cabra'), P(1.2, 'sube3'), P(1.4, 'revistacabra'),
   CO('Tiene usted mala cara, mercenario.', k='malacara'), P(1.6, 'parte'), P(.8, 'cuadra'),
   CO('Destruye los documentos. Un profesional.', k='profesional', hold=.7), P(1.8, 'silla'), P(2.0, 'terrones'),
   P(1.2, 'baja3'), P(1.4, 'recoge'), P(1.2, 'sube4'), P(1.6, 'error1'), P(1.6, 'desmayo'),
   MA('¿Qué lleva en la cabeza?', k='cabeza'),
   S('...Una servilleta. Es moda de fuera.', 'normal', {}, k='servilleta', hold=.7), P(1.4, 'baja4'), P(1.4, 'error2'),
   CO('¿Y eso?', k='yeso'),
   S('Camuflaje.', 'normal', {}, k='camuflaje'),
   CO('¿De qué?', k='deque'),
   S('De mesa.', 'normal', {}, k='demesa', hold=.6),
   CO('...Ingenioso.', k='ingenioso', hold=.8), P(2.0, 'clavo'),
   CO('Nos la robaron ellas.', k='ellas', hold=.6), P(1.2, 'sube5'), P(2.0, 'cojin'),
   MA('Nos la robaron ellos.', k='ellos', hold=.6), P(2.0, 'roido'), P(2.0, 'roido2'),
   S('Pliego. No la tiene ninguno.', 'normal', {}, k='ninguno'),
   PL('Entonces los dos contratos son imposibles.', k='imposibles'),
   S('O los dos se cumplen con la misma llave.', 'normal', {}, k='misma'),
   PL('...Eso es precioso.', 'bajito', k='precioso', hold=.8), P(1.4, 'baja5')]),
 # ============================== 5 · EL RODAPIÉ ==============================
 # rastro: Brusca olfatea un rastro de botones por el pasillo · pasillo: lo siguen · agujero: termina en el rodapié: un agujero en arco, roído, oscuro, con corriente
 # entran: entran
 ('SKROD', 0.2, [P(2.4, 'rastro'), P(2.4, 'pasillo'), P(2.4, 'agujero'),
   G('Peligro. Dentro.', k='dentro'),
   S('Dijiste sin peligro.', 'normal', ALR, k='dijiste'),
   G('Dije una casa. La casa, no. La pared, sí.', k='pared'),
   S('Eso es trampa.', 'normal', {}, k='trampa'),
   G('Estoy aprendiendo.', k='aprendiendo', hold=.9), P(2.4, 'entran')]),
 # ============================== 6 · EL TESORO ==============================
 # tabique: detrás de la pared: los montantes suben como columnas de catedral; cables, telarañas y polvo · montana: en medio, la montaña de cosas perdidas
 #   (botones de todos los colores, dedales, lápices mordidos, un dado, piezas de puzle, un zapato de muñeca, un brazo de porcelana); brilla como un tesoro
 # llave: encima de todo, la Llave: de latón, tan grande como SKI · raton: alrededor, enroscado, dormido, el Ratón; cada vez que respira se mueven los botones
 # brazo: Pliego mira a SKI; mira el brazo de porcelana · puntillas: suben de puntillas · sentado: Pliego se sienta en lo alto del montón, con la tapa entreabierta, lleno de botones
 # cepo: la Llave no está sobre el tesoro: está sobre la tabla de un cepo viejo y oxidado, con el muelle tenso; el Ratón duerme alrededor y no la toca
 # desenvaina: desenvaina a Ganga · engancha: desde lejos, con la curva, engancha la anilla de la Llave · tira: tira
 # clac: CLAC: el cepo se cierra en el aire; el eco sube por toda la pared · ojo: un ojo negro, del tamaño de SKI, se abre
 # persecucion: por dentro del tabique: SKI arrastrando la Llave, Brusca delante, Pliego detrás soltando botones por la tapa, y el Ratón llenando el hueco entero
 # atras: Pliego, que pesa el doble con tanto botón, se queda atrás · boca: el Ratón abre la boca encima de él · vuelve: SKI vuelve y mete el brazo derecho
 # crac: Crac · eter: el éter sube por la manga (antebrazoU 0…1 en 2,2 s) · mastica: el Ratón mastica una vez · quieto: se queda quieto; pone una cara
 #   que no se le había visto a un ratón · pfff: escupe · retrocede: retrocede frotándose el hocico con las dos patas · asiente: Brusca asiente
 # cuenta: el Ratón vuelve a su montón, cuenta los botones, ve que falta la Llave y los mira · bolsa: SKI saca la bolsa · echa: se los echa (12 → 0)
 # ordena: el Ratón los ordena por colores
 ('SKTES', 0.2, [P(2.8, 'tabique'), P(3.0, 'montana'), P(2.4, 'llave'), P(2.6, 'raton'),
   PL('Aquí acaba lo que se pierde.', 'bajito', k='acaba', hold=.6), P(1.8, 'brazo'),
   PL('¿Y lo tuyo? ¿Dónde acaba?', 'bajito', k='lotuyo', hold=.8),
   S('Ahora no, Pliego.', 'bajito', {}, k='ahorano'),
   G('Hace frío.', k='frio', hold=.8),
   S('Aquí no hace frío.', 'bajito', {}, k='nofrio'),
   G('...Hace polvo.', k='polvo', hold=.9), P(2.4, 'puntillas'), P(1.8, 'sentado'),
   S('¿Qué haces?', 'bajito', ALR, k='quehaces'),
   PL('Es vocacional.', 'bajito', k='vocacional', hold=.7), P(2.6, 'cepo'),
   S('Por eso no se la ha llevado nadie.', 'bajito', {}, k='poreso'), P(1.2, 'desenvaina'), P(2.2, 'engancha'), P(.8, 'tira'),
   P(1.6, 'clac'), P(2.0, 'ojo'), P(8.0, 'persecucion'), P(2.0, 'atras'), P(1.4, 'boca'), P(1.2, 'vuelve'), P(1.0, 'crac'), M('eter'),
   G('Antebrazo derecho. Se anota.', k='antebrazo', hold=.9), P(1.2, 'mastica'), P(1.6, 'quieto'), P(1.0, 'pfff'), P(1.8, 'retrocede'),
   S('...¿No le gusto?', 'normal', {}, k='gusto'),
   G('No estás pensado para comer.', k='comer', hold=.9), P(1.2, 'asiente'), P(2.6, 'cuenta'), P(1.0, 'bolsa'), P(1.2, 'echa'),
   S('Por las molestias. Es un coleccionista. Conozco a otra.', 'normal', {}, k='molestias', hold=.6), P(2.6, 'ordena')]),
 # ============================== 7 · EL RELLANO ==============================
 # salen: salen por el agujero al rellano de la escalera, a mitad de camino entre los dos pisos, con la Llave a rastras
 # ejercitos: los dos ejércitos, que por fin han salido a darse la batalla: los soldaditos subiendo y las muñecas bajando, a la carga, a un centímetro por minuto
 # ven: los dos jefes ven la Llave a la vez · entreguela (dos a la vez) · semiran: se miran entre ellos · lomiran: lo miran a él
 # giran: los dos ejércitos giran hacia SKI · cargan: cargan contra él, muy despacio; SKI ni se aparta
 # paran: SE PARAN. Todos. A media carga, con la boca abierta, el sable en alto, una taza volando parada en el aire; el Coronel y la Marquesa, nariz con nariz.
 #   Se acabó la cuerda (cuerdaSK = 0) · silencio: ni un ruido en toda la casa (la música también se ha parado)
 # mira: SKI mira la escena un rato · bolsa: se cuenta los botones que le quedan: ninguno
 # vuelta1: carga la Llave y le da una vuelta al Coronel · rindase (para): tres palabras y se para · vuelta2: una a la Marquesa · vuelta3: otra al Coronel
 # papel: Brusca, aburrida, arranca una tira larga del papel pintado · placa: debajo, una placa de latón con una cerradura del tamaño de una puerta
 # pausa: silencio · ariete: SKI mete la Llave en la pared, como un ariete · gira1, gira2, gira3: la gira con todo el cuerpo: una vuelta, dos, tres
 # musica: arranca una caja de música enorme por dentro de las paredes: el vals de la casa (cuerdaSK vuelve a 1) · clic: la lámpara se enciende
 # gira: el rellano empieza a girar y todos los juguetes con él, por parejas, soldado con muñeca, quieran o no (son las figuras de una caja de música)
 # bailan: el Coronel y la Marquesa bailan, furiosos, tiesos, insultándose a compás · vals: siguen bailando; cada vuelta, un poco menos tiesos
 ('SKREL', 0.2, [P(2.4, 'salen'), P(3.0, 'ejercitos'),
   TR('A... la... caaar...', k='carga', frena=2.2, hold=.6), P(1.2, 'ven'),
   CO('¡Mi Llave!', k='millave'),
   MA('¡MI Llave!', k='millave2'),
   CO('Mercenario. Entréguela.', k='entreguela', hold=.7), J(MA('Mercenario. Entréguela.', k='entreguela2', hold=.7)), P(1.2, 'semiran'), P(1.0, 'lomiran'),
   MA('¿Trabaja usted para ELLOS?', k='paraellos'),
   S('Trabajo para los dos. Es paga doble.', 'normal', {}, k='pagadoble'),
   PL('Entregar la Llave al cliente. Y: entregar la Llave a la clienta. Una llave.', k='clausulas'),
   CO('¡Traición!', k='traicion'),
   MA('Doble.', k='doble', hold=.8), P(1.8, 'giran'), P(3.6, 'cargan'), P(2.2, 'paran'), P(5.6, 'silencio'),
   S('...Podríamos irnos.', 'bajito', {}, k='irnos'),
   PL('Hemos cobrado. De los dos. Sin entregar.', k='cobrado'),
   S('Ya.', 'normal', {}, k='ya', hold=.6), P(4.2, 'mira'), P(2.2, 'bolsa'),
   S('Si cobro, cumplo. Qué asco de frase.', 'normal', SAR, k='cumplo', hold=.6), P(1.8, 'vuelta1'),
   CO('¡Ríndase, señora m', k='rindase', frena=3.0, para=True, hold=.7, gap=.2), P(1.2, 'vuelta2'),
   MA('¡Antes me romp', k='romp', frena=3.0, para=True, hold=.7, gap=.2), P(1.2, 'vuelta3'),
   CO('¡Pues rómpas', k='rompas', frena=3.0, para=True, hold=.7, gap=.2),
   S('Tres palabras por vuelta. Así no acabamos nunca.', 'normal', {}, k='tres'), P(2.0, 'papel'), P(2.0, 'placa'),
   PL('Cuerda general. Una llave para toda la casa.', k='general', hold=.6), P(1.4, 'pausa'),
   PL('Es comunitaria.', k='comunitaria', hold=.8), P(2.0, 'ariete'), P(1.5, 'gira1'), P(1.5, 'gira2'), P(2.2, 'gira3'),
   P(3.4, 'musica'), P(1.0, 'clic'), P(4.4, 'gira'), P(3.0, 'bailan'),
   CO('Señora. Esto no cambia nada.', k='nada'),
   MA('Naturalmente que no. Lleva usted mal el paso.', k='paso', hold=.9), P(7.0, 'vals')]),
 # ============================== 8 · LA PAGA ==============================
 # aquien (dos a la vez) · sena: los dos jefes, sin dejar de bailar, hacen una seña · saco1: un ordenanza trae un saco de botones · saco2: una muñeca, otro
 # semiran: se miran · sena2: hacen otra seña · saco3 · saco4 · montana: y otro, y otro: la montaña de botones crece a los pies de SKI y de Pliego, que lloran de alegría
 # brilla: el suelo empieza a brillar debajo de los botones · durmiente: arriba, en la claraboya, la Durmiente cierra el ojo: clic · caen: caen, entre una lluvia de botones
 ('SKCOB', 0.2, [
   S('Entregada.', 'normal', {}, k='entregada', hold=.5),
   CO('¿A quién?', k='aquien', hold=.6), J(MA('¿A quién?', k='aquien2', hold=.6)),
   S('A la casa. Vivís los dos en ella.', 'normal', {}, k='casa'),
   PL('Entrega a domicilio. Cumplido. Y cumplido.', k='cumplido', hold=.6), P(1.2, 'sena'), P(1.4, 'saco1'), P(1.2, 'saco2'),
   CO('El doble de lo que paguen ellas.', k='ellas'),
   MA('El doble de lo que paguen ellos.', k='ellos', hold=.6), P(1.2, 'semiran'), P(.7, 'sena2'), P(.8, 'saco3'), P(.7, 'saco4'), P(2.4, 'montana'),
   PL('No acaba nunca. Es lo más bonito que he visto.', k='bonito', hold=.6), P(1.4, 'brilla'),
   S('No. No, no, no. Ahora no. ¡Están pujando!', 'grito', ALR, k='pujando'),
   G('Deuda pagada. Sin peligro.', k='deuda'),
   S('¡Me han mordido un brazo!', 'grito', ALR, k='mordido'),
   G('La pared no era la casa.', k='pared', hold=.8), P(1.6, 'durmiente'), P(2.6, 'caen')]),
 # ============================== 9 · EL SIGUIENTE SALTO ==============================
 # almacen: el almacén, de pasada · frasco: un frasco nuevo: «Antebrazo dcho.» · pelusa: las estanterías del capítulo 5 vuelven a estar de pie; una pelusa los ve pasar
 # aterrizan: aterrizan en piedra negra; calor; luz roja que sube de abajo · martillos: golpes de martillo sobre yunque, muchos, a compás
 # silueta: recortada contra el fuego, de espaldas, una silueta enorme con cuernos · reconoce: SKI la reconoce por los cuernos
 ('SKSAL', 0.2, [P(2.4, 'almacen'), P(2.4, 'frasco'), P(1.8, 'pelusa'), P(1.8, 'aterrizan'), P(2.4, 'martillos'), P(2.8, 'silueta'), P(1.2, 'reconoce'),
   S('...Brann.', 'bajito', {}, k='brann', hold=1.2), P(1.2)]),
 # ============================== TARJETA FINAL ==============================
 # piedra: la losa: ÉTER: 13 % · martillo: debajo, muy lejos, un último martillazo sobre el yunque · creditos
 ('SKFIN', 0.4, [P(.6, 'piedra'), G('Éter: trece por ciento.', k='eter13', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(1.6, 'martillo'), P(3.0, 'creditos'), P(6.0)]),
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
                _, who, txt, mood, face, hold, gap, k, nombre, x = it
                if any(c in PROHIBIDO for c in txt): raise SystemExit(f'{name}: «{txt}» lleva comillas o «…» (la fuente pixel no los tiene)')
                if mood not in CPS: raise SystemExit(f'{name}: el ánimo «{mood}» no está en CPS')
                w = tw(txt, mood, x['frena']); t0 = t if it[0] == 'L' else prev[0]
                d = {'t': round(t0, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
                if nombre: d['nombre'] = nombre
                if x['frena']: d['frena'] = x['frena']
                if x['para']: d['para'] = True
                if k:
                    marca(k, t0)
                    if x['para']: marca(k + 'P', t0 + w)
                    marca(k + 'E', t0 + w + hold)
                extra = ('   (frena ×%g)' % x['frena'] if x['frena'] else '') + ('   (SE PARA)' if x['para'] else '')
                if it[0] == 'L':
                    dl.append(d); rows.append(f'{t:7.2f}  {name:5} {who:8} {txt}{extra}')
                    prev = (t, who); t += w + hold + gap
                else:
                    d['con'] = prev[1]
                    dl2.append(d); rows.append(f'{t0:7.2f}  {name:5} {who:8} {txt}{extra}   (a la vez que {prev[1]})')
                    t = max(t, t0 + w + hold + gap)
            elif it[0] == 'P':
                if it[2]: marca(it[2], t); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': marca(it[1], t)
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · CAPÍTULO 6 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
          '   Cada escena SK* = {A, END, marcas}: una marca es el segundo en que empieza una línea o una acción (y su E, cuando se cierra su bocadillo;',
          '   y su P, en las líneas que se quedan sin cuerda: el instante en que se paran).',
          '   Líneas con `frena: K`: se escriben cada vez más despacio (la última letra, K veces más lenta). Con `para: true`: se congelan a media palabra.',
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

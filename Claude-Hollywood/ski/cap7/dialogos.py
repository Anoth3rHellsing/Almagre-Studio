"""Las desventuras de SKI · Capítulo 7 «La Compañía Gris» · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who] y la voz de ELENCO[who].voz):
 · `ski`: SKI, con la máscara · `grimr`: GRÍMR, la máscara (piedra tallada con runas ámbar) · `pliego`: Pliego, el cofre escribano (pergamino con lacre)
 · `recolectora`: la Recolectora (etiqueta de frasco; voz `viscoso`)
 · DEL CAPÍTULO 1 (ya tienen bocadillo y voz en ../src/10_reparto.js y ../src/05_voces.js):
   `brann`: Brann Hollvard, el minotauro (cuero con remaches; ánimo `brann`) · `pim`: Pim, el trasgo que miró atrás (papel de estraza, que tiembla; ánimo `pim`)
   `trasgos`: los trasgos de la Compañía (papel de estraza): a coro, con el ánimo `coro` (los tres gritos de la llegada), o uno cualquiera, con el ánimo `pim`
   (los dos «Un trasgo:» de la pelea). El ogro de la olla (`ogro`) no dice nada en este capítulo.
 · NUEVOS (sin bocadillo ni voz todavía; mientras tanto salen con el papel y la voz de serie):
   `rescoldo`: Maese Rescoldo, el Tizne más viejo, ciego (chapa negra batida a martillo, con el borde al rojo; un golpe de martillo por sílaba, grave y con eco de fragua)
   `chispa`: Chispa, su aprendiz (la misma chapa; el martillo pequeño, agudo)
 · Brusca, el ogro y los demás Tiznes no hablan.
ÁNIMOS NUEVOS (CPS aquí y MOODS en src/05_base.js, de momento): `fragua` (Rescoldo: lento, grave, sin prisa ninguna) y `tizne` (Chispa: rápido y agudo).
DOS A LA VEZ: J(...) es una línea que suena A LA VEZ que la anterior. Va a una segunda pista, DLG2, que 99_pelicula.js pinta en el lado contrario de la
pantalla que la de la pista principal. No adelanta el reloj. (En este capítulo no hay ninguna; el ayudante se queda por si la integración la necesita.)
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase (main() lo comprueba)."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'abuela': 14, 'pedante': 20, 'viejo': 12, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'brann': 17, 'pim': 26, 'coro': 20, 'feriante': 28, 'seco': 18, 'aguijon': 9, 'viscoso': 14, 'impreso': 19, 'estoque': 24,
       'fragua': 13, 'tizne': 24}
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
def S(txt, mood='normal', face=None, k=None, hold=.35, gap=.4): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.6, gap=.5, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}
def PL(txt, mood='pedante', k=None, hold=.4, gap=.4): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
def RE(txt, k=None, hold=.6, gap=.5, mood='viscoso'): return L('recolectora', txt, mood, {}, hold=hold, gap=gap, k=k)
def BR(txt, k=None, hold=.4, gap=.4, mood='brann'): return L('brann', txt, mood, {}, hold=hold, gap=gap, k=k)
def PI(txt, k=None, hold=.4, gap=.4, mood='pim'): return L('pim', txt, mood, {}, hold=hold, gap=gap, k=k)
def TG(txt, k=None, hold=.3, gap=.3, mood='coro'): return L('trasgos', txt, mood, {}, hold=hold, gap=gap, k=k)
def RS(txt, k=None, hold=.5, gap=.45, mood='fragua'): return L('rescoldo', txt, mood, {}, hold=hold, gap=gap, k=k)
def CH(txt, k=None, hold=.4, gap=.4, mood='tizne'): return L('chispa', txt, mood, {}, hold=hold, gap=gap, k=k)
SCENES = [
 # ============================== 0 · INTRO (la cabecera de la serie) ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · TRES PAGAS Y UNA DISCULPA ==============================
 # silueta: donde lo dejó el capítulo 6: piedra negra, luz roja, martillos; la silueta con cuernos, de espaldas · desenvaina: SKI desenvaina a Ganga (seis mundos ensayándolo)
 # gira: la silueta se gira: es Brann; lo mira sin prisa · discurso: lo corta el cuaderno (la línea acaba en «cuando...»)
 # cuaderno: Brann abre el cuaderno · paginas: pasa páginas · linea: encuentra la línea («SKI · tres pagas y una disculpa»: inserto)
 # saca: saca una bolsa · bolsa: se la pone en la mano que no lleva espada (desde aquí, bolsas = 1) · pesa: SKI, con la espada en alto y la bolsa en la otra
 #   mano, la pesa: suena a moneda de verdad, de la de su mundo · ojos: detrás de Brann, unos ojos · muchos: luego muchos
 # esski, vivo, ronda: tres trasgos distintos, uno detrás de otro · encima: se le echan encima · ogro: el ogro de la olla lo levanta del suelo
 # abrazo: Pim se le abraza a una pierna y no dice nada · huelen: Pliego ha visto el cuaderno; se acerca a Brann; los dos contables se huelen
 # tarros: al fondo, una fila de tarros enormes, vacíos, con tapa de rosca y agujeros para respirar · etiqueta: «Compañía Gris · 40 uds. · Agítese antes de usar»
 #   (inserto: SKI conoce esa letra) · callado: SKI se queda callado: es la primera vez en toda la serie que alguien dice que se puede volver
 ('SKTPD', 0.0, [P(2.4, 'silueta'), P(1.8, 'desenvaina'),
   S('Brann Hollvard.', 'normal', {}, k='hollvard', hold=.6), P(2.4, 'gira'),
   S('Me dejaste en la nieve. Con una pierna rota y media compañía de Escarcheros encima. Llevo seis mundos pensando lo que te iba a decir cuando...', 'normal', {}, k='discurso', hold=.05, gap=.1),
   P(.9, 'cuaderno'), P(1.4, 'paginas'), P(.8, 'linea'),
   BR('SKI. Tres pagas y una disculpa. Consta.', k='consta', hold=.6), P(.9, 'saca'), P(1.0, 'bolsa'),
   BR('Tres pagas. Con intereses.', k='intereses', hold=.6), P(2.0, 'pesa'),
   S('...Me has estropeado el discurso.', 'normal', {}, k='estropeado'),
   BR('¿Era largo?', k='largo'),
   S('Tenía tres partes.', 'normal', {}, k='partes', hold=.6),
   S('¿Y la disculpa?', 'normal', {}, k='disculpa'),
   BR('Este trimestre no hay partida para disculpas.', k='partida', hold=.8), P(1.0, 'ojos'), P(1.0, 'muchos'),
   TG('¡Es SKI!', k='esski', hold=.2, gap=.15),
   TG('¡Está vivo!', k='vivo', hold=.2, gap=.15),
   TG('¡Me debes una ronda!', k='ronda', hold=.4), P(1.4, 'encima'), P(1.6, 'ogro'), P(1.8, 'abrazo'),
   S('Pim.', 'bajito', {}, k='pim', hold=.5),
   PI('Volví a buscarte. No estabas.', k='volvi', hold=.5),
   S('Estaba en un bosque de setas.', 'normal', {}, k='setas'),
   PI('...¿Has bebido?', k='bebido', hold=.8), P(2.2, 'huelen'),
   PL('¿Partida doble?', k='doble'),
   BR('Triple. Llevo una para los impuestos.', k='triple'),
   PL('...Maestro.', 'bajito', k='maestro', hold=.8),
   G('Peligro.', k='peligro'),
   S('¿Cuál?', 'normal', {}, k='cual'),
   G('Todos.', k='todos'),
   S('Son mi gente.', 'normal', {}, k='migente'),
   G('Por eso.', k='poreso', hold=.9), P(2.4, 'tarros'), P(2.4, 'etiqueta'),
   S('¿Trabajáis para la babosa?', 'normal', ALR, k='babosa'),
   BR('Paga por adelantado. Y pone el transporte. Ida y vuelta.', k='transporte'),
   S('...¿Vuelta?', 'bajito', {}, k='vuelta', hold=.6),
   BR('A Hvítmark. Al alba, cuando acabemos.', k='hvitmark', hold=.9), P(3.0, 'callado')]),
 # ============================== 2 · EL ENCARGO ==============================
 # cornisa: el borde de una cornisa · fragua: abajo, la Fragua Honda: cientos de yunques pequeños, cientos de ascuas, martillos a compás
 # compuerta: arriba, la compuerta de bronce, que suda · rueda: junto a ella, en una pasarela, una rueda como un timón
 # esouna: a SKI lo corta Brann («Eso es una...») · cierra: Brann cierra el cuaderno · lengua: Pliego ya tiene la lengua fuera
 # mira: Pliego mira a SKI; SKI mira los tarros · pim: mira a Pim, que le sonríe con todos los dientes · martillos: abajo suenan los martillos
 # cumplo: lo dice más bajo que nunca · firma: SKI firma · copias: Brann firma en sus tres copias
 ('SKENC', 0.2, [P(2.0, 'cornisa'), P(3.0, 'fragua'), P(2.4, 'compuerta'), P(2.0, 'rueda'),
   BR('Buenas noticias, Compañía. El encargo es sencillo: desalojar la fragua.', k='buenas'),
   BR('Método: abrir la compuerta al alba. Aviso previo: entregado, por escrito, hace tres días.', k='metodo'),
   S('¿Y si no se van?', 'normal', {}, k='nosevan'),
   BR('Malas noticias, Compañía.', k='malas', hold=.8),
   S('Eso es una...', 'normal', ALR, k='esouna', hold=.05, gap=.1),
   BR('Contabilidad.', k='contabilidad', hold=.8), P(1.4, 'cierra'),
   BR('Me falta un hombre en la rueda. El último que tuve se me quedó en una loma.', k='loma'),
   S('...Era yo.', 'normal', {}, k='erayo'),
   BR('Por eso sé que el puesto está libre.', k='libre', hold=.8),
   BR('Custodiar la rueda hasta el alba. Que nadie la toque. Paga de Hvítmark, y plaza en el tarro de vuelta.', k='custodiar', hold=.6),
   P(1.0, 'lengua'), P(1.6, 'mira'), P(1.6, 'pim'),
   PL('Custodiar la rueda de la compuerta hasta el alba. Que nadie la toque. ¿Firmas?', k='contrato', hold=.6), P(2.0, 'martillos'),
   S('Si cobro, cumplo.', 'bajito', {}, k='cumplo', hold=.9), P(1.6, 'firma'), P(2.6, 'copias')]),
 # ============================== 3 · LA GUARDIA ==============================
 # noche: de noche; la boca del cráter, negra, con dos estrellas (albaSK = 0) · sentados: SKI y Pim, sentados al pie de la rueda
 # tubo: en el tubo de vidrio, la lava va por la primera marca (lavaSK = 1) · brazo: Pim le mira el brazo derecho, negro del hombro a los dedos
 # toca: Pim le toca la mano con un dedo · pimcalla: Pim no dice nada («...») · rien: se ríen los dos (es el chiste de la primera escena de la serie)
 # falta: falta alguien · mandil: abajo, en la fragua, Brusca se está comiendo un mandil de cuero · baja: SKI baja a buscarla, entre yunques que le llegan
 #   por la rodilla; los Tiznes no paran de trabajar; ninguno levanta el ojo · detiene: un martillo se detiene
 # alarga: el viejo alarga la mano · da: SKI, sin saber por qué, le da a Ganga · clonc: Rescoldo le da un golpecito con la uña: clonc (suena a lata; desde aquí la
 #   tiene él) · tres: lo corta («Tres...») · fuego: la mete en el fuego · trabaja: trabaja; Chispa le da al fuelle · sienta: SKI se sienta en un yunque
 # martillito: Chispa enseña el martillo: es del tamaño de una cuchara · pozo: junto a la fragua, un pozo: los Tiznes echan en él, a paladas, una pasta negra
 # tiembla: la mano derecha de SKI tiembla al pasar cerca · hombro: Rescoldo se guía tocando: le pone la mano en el hombro a SKI para pasar, y la deja ahí
 # lee: le recorre el brazo con los dedos, como si leyera · fuelle: silencio; solo el fuelle
 # agua: Rescoldo saca a Ganga del agua (tsss): sigue siendo curva (desde aquí, templada) · nota: le da con la uña: suena una nota, limpia y larga
 # devuelve: se la devuelve · sube: SKI sube a la rueda, con la cabra y con la espada; no dice nada en toda la subida
 # tercera: en el tubo, la lava va por la tercera marca (lavaSK = 3) · azul: la boca del cráter ya no es negra: es azul
 ('SKGUA', 0.2, [P(2.4, 'noche'), P(1.8, 'sentados'), P(1.8, 'tubo'), P(1.4, 'brazo'),
   PI('¿Duele?', k='duele', mood='bajito'),
   S('No. Ese es el problema.', 'normal', {}, k='problema'), P(1.2, 'toca'),
   PI('Está fría.', k='fria', mood='bajito'),
   S('Es un brazo de temporada.', 'normal', SAR, k='temporada', hold=.6),
   PI('¿Dónde has estado?', k='donde'),
   S('Setas que se comen a los forasteros. Ballenas de arena. Un pez con un sello. Una babosa con chistera. Una estantería. Y me ha mordido un ratón del tamaño de esta compuerta.', 'normal', {}, k='estado'),
   PI('...', k='pimcalla', hold=.9),
   S('El orden es ese. Me dejo cosas.', 'normal', {}, k='orden'),
   PI('Yo he estado en la trinchera.', k='trinchera'),
   S('¿Y qué tal?', 'normal', {}, k='quetal'),
   PI('Nos pagan por tiempo.', k='tiempo'),
   S('Pues a durar.', 'normal', RIS, k='durar', hold=.5), P(2.0, 'rien'), P(1.2, 'falta'),
   S('¿Dónde está la cabra?', 'normal', ALR, k='cabra'), P(2.2, 'mandil'), P(2.8, 'baja'), P(1.0, 'detiene'),
   RS('Para.', k='para', hold=.6),
   S('¿Yo?', 'normal', {}, k='yo'),
   RS('Eso que llevas colgado. Suena a mentira.', k='mentira', hold=.6), P(1.0, 'alarga'), P(1.2, 'da'), P(1.2, 'clonc'),
   RS('¿Cuánto pagaste?', k='pagaste'),
   S('Tres...', 'normal', {}, k='tres', hold=.05, gap=.1),
   RS('Te deben dinero.', k='deben', hold=.7), P(1.2, 'fuego'),
   S('¡Eh!', 'grito', ALR, k='eh'),
   RS('De esta fragua no sale una hoja así. No es por ti. Es por nosotros.', k='hoja', hold=.7), P(2.4, 'trabaja'), P(1.4, 'sienta'),
   S('Van a abrir la compuerta. Al alba.', 'normal', {}, k='abrir'),
   RS('Ya nos avisaron. Con un papel muy bien escrito.', k='papel'),
   S('¿Y no os vais?', 'normal', {}, k='noosvais'),
   RS('Este fuego lleva encendido trescientos años. Si nos vamos, se apaga.', k='trescientos'),
   S('Y si os quedáis, también.', 'normal', {}, k='tambien'),
   RS('Sí. Pero con nosotros delante.', k='delante', hold=.9),
   CH('¡Yo voy a pelear!', k='pelear'), P(1.2, 'martillito'),
   S('Muy bien. Tú por la izquierda.', 'normal', {}, k='izquierda', hold=.6), P(2.4, 'pozo'), P(1.4, 'tiembla'),
   S('¿Qué es eso?', 'normal', {}, k='queeseso'),
   RS('Escoria. Sale de todo lo que se forja bien. No sirve para nada: pesa, y está fría.', k='escoria', hold=.6),
   S('...Gracias.', 'normal', SAR, k='gracias', hold=.6), P(2.2, 'hombro'),
   RS('Tú llevas mucha.', k='mucha'),
   S('Un poco. Bastante.', 'normal', {}, k='bastante'), P(2.4, 'lee'),
   RS('Quien te hace esto sabe lo que hace. No remienda. Sustituye.', k='sustituye', hold=.7),
   RS('Esto no es arreglar una pieza. Es hacer otra con la forma de la vieja.', k='forma', hold=.6),
   S('¿Y la vieja?', 'bajito', {}, k='lavieja'),
   RS('La vieja se guarda. Un buen forjador no tira un molde.', k='molde', hold=1.1), P(2.6, 'fuelle'),
   G('Hace frío.', k='frio', hold=.9),
   S('Estamos dentro de un volcán.', 'normal', {}, k='volcan', hold=.7), P(1.8, 'agua'), P(2.4, 'nota'),
   RS('No la he enderezado. La curva es lo único honrado que tiene. Ahora, por lo menos, no se dobla más.', k='curva', hold=.6), P(1.2, 'devuelve'),
   S('¿Cuánto es?', 'normal', {}, k='cuantoes'),
   RS('Nada. Mañana no vamos a estar para cobrarlo.', k='nada', hold=1.0), P(3.6, 'sube'), P(1.8, 'tercera'), P(2.4, 'azul')]),
 # ============================== 4 · QUE NADIE LA TOQUE ==============================
 # cuerno: un cuerno · fila: la Compañía sube a la pasarela en fila, con Brann delante · depie: SKI está de pie delante de la rueda
 # copia1: Brann abre el cuaderno y mira la primera copia · copia2: la segunda · copia3: la de los impuestos · cierra: lo redactó él; cierra el cuaderno despacio
 # risas: risas; los trasgos se remangan · pimquieto: Pim no se mueve de donde está · pelea: se le echan encima (arranca el tema de SKI, entero, sobre los martillos)
 # LOS TRUCOS, uno de cada mundo:
 #   setas: sale corriendo; lo persiguen alrededor de la rueda · frena: frena en seco y se amontonan
 #   olla (el desierto): con la curva de Ganga le cala la olla al ogro hasta la barbilla
 #   orden (Bajamar): «¿Traéis la orden por escrito?» · numeros: tres trasgos se ponen en fila delante de Pliego; Pliego les da número
 #   empuja (el almacén): empuja al primero de la fila · domino: caen los seis, uno detrás de otro: clac, clac, clac (clacsSK() da los seis instantes)
 #   mazazo (la Casa): le dan un mazazo · suelo: se va al suelo · vuelve: y vuelve, como el Tentetieso; y al del mazo que viene a la carga le para el golpe con Ganga y le corta el mango
 # agarra: el ogro, a ciegas, lo agarra y aprieta; Ganga queda cruzada entre los dos · nodobla: no se dobla; suena la nota · zumban: el ogro la suelta: le zumban las manos
 # cuentas: Brann no ha entrado: hace cuentas · dedo: levanta un dedo · canon: los trasgos destapan un cañón pequeño, de campaña · blanco: SKI se queda blanco
 # disparo: fuego · parte: la pasarela se parte por el lado de Brann, que no había hecho esa cuenta: pesa demasiado · cede: el tramo cede; Brann cae
 # cuelga: se agarra al borde con una mano y se queda colgando sobre el lago de lava, con el cuaderno en la otra
 # silencio: silencio (la música se corta: solo la lava); la Compañía no llega: el hueco está en medio; SKI sí · acerca: se acerca al borde; lo mira desde arriba
 #   (es la nieve del capítulo 1, del revés) · levanta: SKI levanta a Ganga; la mira · mirabrann: mira a Brann · pausa: pausa larga
 # suelta: suelta la espada (Ganga se queda en la pasarela) · manos: lo agarra con las dos manos · resbala: Brann pesa como una casa; SKI resbala hacia el borde
 # apoya: para hacer fuerza apoya la pierna en el marco de la compuerta, que está al rojo: tssss · crac: CRAC · eter: el éter sube desde el pie hasta la
 #   cadera (piernaU 0…1 en 2,6 s) · planta: la pierna nueva no siente el bronce: la planta entera contra el marco · palanca: hace palanca y tira
 # sube: Brann sube · caen: caen los dos de espaldas en la pasarela · alba: por la boca del cráter entra un rayo rosa (albaSK = 1, lavaSK = 5)
 # campana: abajo suena la campana de la fragua · albavoz: Rescoldo, lejos (abajo, fuera de cuadro)
 ('SKRUE', 0.2, [P(1.8, 'cuerno'), P(2.8, 'fila'),
   BR('Hora.', k='hora', hold=.7), P(1.2, 'depie'),
   S('No.', 'normal', {}, k='no', hold=.7),
   BR('SKI. Has firmado.', k='firmado'),
   S('He firmado custodiar la rueda hasta el alba. Que nadie la toque.', 'normal', {}, k='nadie'),
   BR('Nadie de fuera.', k='defuera'),
   PL('No lo pone.', k='nolopone', hold=.7), P(1.2, 'copia1'), P(.9, 'copia2'), P(1.1, 'copia3'),
   BR('...No lo pone.', k='nolopone2', hold=.8), P(1.8, 'cierra'),
   BR('Malas noticias, Compañía. Hay que apartar al centinela.', k='malas'),
   BR('Buenas noticias: es SKI.', k='buenas', hold=.6), P(1.8, 'risas'), P(1.2, 'pimquieto'), P(1.4, 'pelea'),
   S('¡Caída controlada!', 'grito', {}, k='caida', hold=.3, gap=.3),
   TG('¡Esa ya nos la sabemos!', k='sabemos', hold=.4, mood='pim'), P(2.8, 'setas'), P(1.6, 'frena'), P(2.4, 'olla'),
   S('¿Traéis la orden por escrito?', 'normal', SAR, k='orden', hold=.4), P(2.8, 'numeros'), P(.9, 'empuja'), P(2.4, 'domino'),
   P(.9, 'mazazo'), P(.9, 'suelo'), P(3.2, 'vuelve'),
   TG('¿Desde cuándo sabe pelear?', k='desdecuando', hold=.4, mood='pim'),
   PI('Ha estado fuera.', k='fuera', hold=.8), P(2.2, 'agarra'), P(1.8, 'nodobla'), P(1.6, 'zumban'), P(1.6, 'cuentas'), P(.9, 'dedo'),
   BR('Artillería.', k='artilleria', hold=.8), P(2.0, 'canon'), P(1.0, 'blanco'),
   S('¿Me vas a disparar? ¿Otra vez con cañones?', 'normal', ALR, k='disparar'),
   BR('A ti, no. A la pasarela. Sale más barato.', k='barato', hold=.7), P(1.0, 'disparo'), P(1.4, 'parte'), P(1.0, 'cede'), P(2.2, 'cuelga'),
   P(2.8, 'silencio'), P(2.8, 'acerca'),
   BR('SKI.', k='ski', hold=.8),
   S('¿Qué haces?', 'normal', {}, k='quehaces'),
   BR('...Un presupuesto.', k='presupuesto', hold=.8),
   S('¿Y cómo sale?', 'normal', {}, k='comosale'),
   BR('Mal.', k='mal', hold=1.0), P(1.8, 'levanta'), P(1.4, 'mirabrann'),
   S('Nada personal, Brann.', 'normal', {}, k='personal', hold=.9), P(3.0, 'pausa'),
   S('Es que yo no sé hacer cuentas.', 'bajito', {}, k='nose', hold=.8), P(.8, 'suelta'), P(1.2, 'manos'), P(2.0, 'resbala'), P(1.4, 'apoya'),
   P(1.0, 'crac'), M('eter'),
   G('Pierna derecha. Entera. Se anota.', k='pierna', hold=.8), P(1.4, 'planta'), P(1.6, 'palanca'), P(1.4, 'sube'), P(1.8, 'caen'),
   P(2.2, 'alba'), P(1.4, 'campana'),
   RS('Alba.', k='albavoz', hold=.9),
   PL('Rueda: intacta. Cumplido.', k='cumplido', hold=.9), P(.6)]),
 # ============================== 5 · CONTABILIDAD ==============================
 # resopla: Brann, sentado, resoplando · mirapierna: mira la pierna negra de SKI, que todavía humea · lasuya: mira la suya, entera · abre: abre el cuaderno
 # paga: le pone la paga en la mano (desde aquí, bolsas = 2) · pagina: busca otra página, más atrás · miralarga: la mira mucho rato
 # levanta: se levanta · casco: se quita el casco, que con los cuernos es difícil · nadie: nadie dice nada; Pim tiene los ojos como platos
 # rie: SKI se ríe · firma: firma el recibo de la disculpa (inserto) · blup: BLUP: por la cornisa llega una caravana de tarros con ruedas
 # chistera: y delante, la chistera · asoma: la Recolectora mira abajo: los martillos siguen · rescoldo: Rescoldo, que ha subido del brazo de Chispa, ladea la cabeza
 # gira: la Recolectora se gira muy despacio hacia Brann · desmayo: Pliego se ha desmayado de felicidad
 # pasa: ella pasa junto a SKI; le mira la pierna · tarro: saca el tarro y el lápiz (tacha y escribe 9,4 kg)
 ('SKCUE', 0.2, [P(1.8, 'resopla'), P(1.6, 'mirapierna'), P(1.2, 'lasuya'), P(1.0, 'abre'),
   BR('Malas noticias, Compañía. La compuerta no se ha abierto. Hay penalización.', k='malas'),
   BR('Buenas noticias: el contrato del centinela se ha cumplido. Hay que pagarle.', k='buenas', hold=.6), P(1.4, 'paga'), P(1.4, 'pagina'), P(2.2, 'miralarga'),
   BR('Una disculpa. Pendiente desde Hvítmark.', k='pendiente', hold=.6),
   S('No había partida.', 'normal', {}, k='partida'),
   BR('Se abre una.', k='seabre', hold=.9), P(1.4, 'levanta'), P(2.6, 'casco'),
   BR('Lo siento, SKI.', k='losiento', hold=1.2), P(2.4, 'nadie'),
   BR('...¿Me firmas el recibo?', k='recibo', hold=.8), P(1.2, 'rie'), P(1.4, 'firma'),
   S('Que conste.', 'normal', RIS, k='queconste'),
   BR('Consta.', k='consta', hold=.9), P(1.4, 'blup'), P(1.8, 'chistera'),
   RE('Qué calor tan poco práctico.', k='calor'), P(1.8, 'asoma'),
   RE('No veo lava. Yo había encargado lava.', k='lava'),
   BR('Ha habido una incidencia.', k='incidencia'),
   PL('Perdone. ¿Qué quería usted de aquí, exactamente?', k='queria'),
   RE('La escoria, pequeño. Trescientos años de escoria.', k='escoria', hold=.8), P(1.6, 'rescoldo'),
   RS('¿La basura?', k='basura'),
   RE('El género.', k='genero'),
   RS('Llévesela. Lleva trescientos años estorbando.', k='llevesela'),
   RE('...¿Gratis?', k='gratis', hold=.8),
   RS('Si hace falta, le pagamos el porte.', k='porte', hold=.8), P(2.2, 'gira'),
   RE('¿Y usted no preguntó?', k='pregunto'),
   BR('No estaba en el encargo.', k='encargo', hold=.9), P(1.6, 'desmayo'), P(1.8, 'pasa'), P(1.4, 'tarro'),
   RE('Ha engordado usted. Nueve con cuatro.', k='nueve'),
   S('No estoy en venta.', 'normal', {}, k='venta'),
   RE('No hay prisa.', k='prisa', hold=1.1), P(.8)]),
 # ============================== 6 · EL TARRO DE VUELTA ==============================
 # tarros: la Compañía se mete en los tarros, de cuatro en cuatro · ogro: el ogro no cabe: va en dos · cargan: los Tiznes cargan escoria en la caravana, encantados
 # chispa: Chispa le enseña el martillo a un trasgo, y el trasgo se aparta · tapa: Pim sujeta una tapa abierta; la etiqueta del tarro dice Hvítmark
 # bolsas: SKI se echa al hombro las dos bolsas · brusca: Brusca ya está dentro, comiéndose la etiqueta
 # mira: SKI mira la fragua por última vez · mano: Rescoldo levanta una mano hacia donde cree que está · ganga: Ganga suena sola, bajito
 # pie: mete un pie en el tarro: el bueno · negro: el otro, el negro, sigue en la piedra · brilla: y la piedra, debajo, empieza a brillar
 # agarra: Pim le agarra la mano: la derecha · escurre: la mano negra se le escurre (no la nota) · cae: SKI cae
 # salta: Brusca salta del tarro detrás de él, con media etiqueta en la boca · autonomo: Pliego salta también, gritando
 # agujero: Pim se queda con la tapa en la mano, mirando el agujero · apunta: Brann, a su lado, apunta
 ('SKTAR', 0.2, [P(2.4, 'tarros'), P(1.6, 'ogro'), P(1.8, 'cargan'), P(1.8, 'chispa'), P(2.0, 'tapa'),
   PI('Hay sitio. Brann lo ha apuntado: plaza de vuelta. Vente a casa.', k='vente', hold=.8), P(1.4, 'bolsas'), P(1.4, 'brusca'),
   PL('¿En tu mundo hay notarías?', k='notarias'),
   S('Hay tabernas.', 'normal', {}, k='tabernas'),
   PL('Me adaptaré.', k='adaptare', hold=.7), P(2.2, 'mira'), P(1.8, 'mano'), P(1.8, 'ganga'), P(1.4, 'pie'), P(1.2, 'negro'), P(1.6, 'brilla'),
   S('No.', 'bajito', ALR, k='no', hold=.6),
   S('Grímr. No. Ahora no.', 'normal', ALR, k='ahorano'),
   G('Deuda pagada.', k='deuda', hold=.8),
   S('¡Me voy a casa!', 'grito', ALR, k='casa', gap=.2), P(.8, 'agarra'),
   PI('¡Te tengo!', k='tetengo', mood='grito'),
   S('...No te noto.', 'bajito', TRI, k='nonoto', hold=.9), P(1.2, 'escurre'), P(1.0, 'cae'), P(1.2, 'salta'),
   PL('¡Mi autónomo!', 'grito', k='autonomo', hold=.5), P(2.4, 'agujero'), P(1.2, 'apunta'),
   BR('SKI. Plaza de vuelta: sin usar. Se le guarda.', k='guarda', hold=1.2), P(1.0)]),
 # ============================== 7 · LA CAÍDA ==============================
 # Sin música y sin chiste: es el único salto de la serie que no la lleva. Las pausas son largas a propósito.
 # cae: cae en silencio · calla: Grímr no contesta («...») · rato: mucho rato · aterrizan: aterrizan; polvo · almacen: estanterías: el almacén
 # ventanilla: delante de ellos, la ventanilla, con la persiana subida y el cartel limpio: PEDIDOS · ABIERTO · timbre: en el mostrador hay un timbre
 # negro: corte a negro
 ('SKCAI', 0.2, [P(3.0, 'cae'),
   S('Has sido tú.', 'bajito', {}, k='tu', hold=.9, gap=.7),
   G('Deuda pagada.', k='deuda', hold=.9, gap=.8),
   S('Siempre saltamos cuando cobro. Eso creía yo.', 'bajito', {}, k='creia', hold=.8, gap=.6),
   G('...', k='calla', hold=1.6, gap=.6),
   S('Saltamos cuando tú quieres.', 'bajito', {}, k='quieres', hold=1.0, gap=.8),
   G('Hace frío.', k='frio', hold=.9, gap=.6),
   S('No. Esa ya no vale.', 'bajito', {}, k='novale', hold=1.0), P(5.0, 'rato'),
   G('...No era el siguiente.', k='siguiente', hold=1.2, gap=.8),
   S('¿El siguiente qué?', 'bajito', {}, k='que', hold=.7), P(1.8, 'aterrizan'), P(2.2, 'almacen'), P(2.6, 'ventanilla'), P(1.6, 'timbre'),
   G('Tengo una petición.', k='peticion', hold=1.2), P(1.4, 'negro')]),
 # ============================== TARJETA FINAL ==============================
 # piedra: la losa: ÉTER: 17 % · silencio: nada debajo (ni un martillo): esta tarjeta va en seco · creditos
 ('SKFIN', 0.4, [P(.6, 'piedra'), G('Éter: diecisiete por ciento.', k='eter17', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(1.6, 'silencio'), P(3.0, 'creditos'), P(6.0)]),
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
                    prev = (t, who); t += w + hold + gap
                else:
                    d['con'] = prev[1]
                    dl2.append(d); rows.append(f'{t0:7.2f}  {name:5} {who:11} {txt}   (a la vez que {prev[1]})')
                    t = max(t, t0 + w + hold + gap)
            elif it[0] == 'P':
                if it[2]: marca(it[2], t); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': marca(it[1], t)
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · CAPÍTULO 7 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

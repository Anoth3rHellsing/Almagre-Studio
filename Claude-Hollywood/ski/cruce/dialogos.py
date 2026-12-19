"""Las desventuras de SKI · Especial «El hombre de la espada barata» (el cruce con Ramiro Lagos) · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who]: los de SKI los define ski/src/10_reparto.js y 11_reparto2.js; los de Almagre ya
están en el estándar, escenarios/src/17_bocadillos.js, tal cual los estrenó «Alta voz»):
 · DE SKI: `ski` (contrato rasgado) · `grimr` (piedra con runas ámbar) · `pliego` (pergamino con lacre). Brusca no habla.
 · DE ALMAGRE: `ramiro` (ficha de A.G.U.A.; su retrato sale de ELENCO.ramiro) · `copia` (cartulina plastificada con el sello COMPULSADA; cara
   CPF: gabardina y gafas; ánimo `copia`: plano, un pitido por letra) · `megafonia` (pantalla LED fría, sin retrato; ánimo `megafonia`) ·
   `tequila` (neón del bar; ánimo `lento`: bajo y despacio, su voz la ajusta panorama-para-mordisquear/src/10_tequila.js) ·
   `paz` (placa de latón del Hotel Medialuna) · `patitoKF` (ficha amarilla con el sello PÍO).
DOS A LA VEZ: J(...) es una línea que suena A LA VEZ que la anterior. Va a una segunda pista, DLG2, que 99_pelicula.js pinta en el lado
contrario de la pantalla. No adelanta el reloj. (Aquí no hay ninguna todavía; se deja el mecanismo del capítulo 5.)
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas de ninguna clase: lo que Pliego lee va sin ellas.
LAS FRASES RECORTADAS respecto a GUION.md (para caber entre 8:30 y 9:20) están apuntadas al final de este archivo, en RECORTES."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
# letras por segundo de cada ánimo: tiene que coincidir con MOODS (escenarios/src/16_dialogo.js, ski/src/05_voces.js; `megafonia` lo pone
# src/20_prestamos.js con los valores de «El mañana nunca muere»; `copia`, solo-para-tus-votos/src/10_personajes.js)
CPS = {'abuela': 14, 'pedante': 20, 'viejo': 12, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'brann': 17, 'pim': 26, 'coro': 20, 'feriante': 28, 'seco': 18, 'aguijon': 9, 'viscoso': 14, 'impreso': 19, 'estoque': 24,
       'megafonia': 14, 'copia': 12, 'tecnico': 17}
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
# ---- los de SKI
def S(txt, mood='normal', face=None, k=None, hold=.3, gap=.35): return L('ski', txt, mood, face, hold=hold, gap=gap, k=k)
def G(txt, k=None, hold=.5, gap=.4, mood='grimr'): return L('grimr', txt, mood, {}, hold=hold, gap=gap, k=k)
SAR, ALR, RIS, TRI, DOL = {'expr': 'sarcasmo'}, {'expr': 'alarma'}, {'expr': 'risa'}, {'expr': 'triste'}, {'expr': 'dolor'}
def PL(txt, mood='pedante', k=None, hold=.35, gap=.35): return L('pliego', txt, mood, {}, hold=hold, gap=gap, k=k)
# ---- los de Almagre
CPF = {'spy': True, 'shades': True}                     # la cara de la Copia en su retrato (gabardina y gafas: como en «Alta voz»)
def RA(txt, k=None, mood='normal', face=None, hold=.45, gap=.4): return L('ramiro', txt, mood, face, hold=hold, gap=gap, k=k)        # Ramiro: habla lo justo
def CP(txt, k=None, hold=.45, gap=.4, mood='copia'): return L('copia', txt, mood, CPF, hold=hold, gap=gap, k=k)                     # la Copia: devuelve
def MG(txt, k=None, hold=.4, gap=.35, mood='megafonia'): return L('megafonia', txt, mood, {}, hold=hold, gap=gap, k=k)              # la megafonía de Sinergia
def TQ(txt, k=None, hold=.5, gap=.4, mood='lento'): return L('tequila', txt, mood, {}, hold=hold, gap=gap, k=k)                     # Tequila narra: bajo y despacio
def PZ(txt, k=None, mood='normal', face=None, hold=.35, gap=.35): return L('paz', txt, mood, face, hold=hold, gap=gap, k=k)            # Doña Paz
def PT(txt, k=None, hold=.3, gap=.3, mood='prisa'): return L('patitoKF', txt, mood, {'chick': True}, hold=hold, gap=gap, k=k)       # los patitos
SCENES = [
 # ============================== 0 · CABECERA (la de la serie, con ESPECIAL en lugar del número) ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · PELIGRO MÁXIMO (el estanque y la plaza) ==============================
 # estanque: Almagre, el estanque del parque, al amanecer; un pato con sombrero flota dormido; tres patitos en fila
 # chof1, chof2, chof3: caen al agua SKI, la cabra y el cofre, por ese orden (cada marca es EL CHOF) · flota: Pliego flota como una barca
 # sale: SKI sale a la superficie con un nenúfar en la cabeza · gira: desenvaina a Ganga y gira sobre sí mismo (árboles, un banco)
 # pato: delante está el pato, despierto, mirándolo por debajo del ala del sombrero
 # orilla: SKI sale por su pie (la manera número catorce); los patitos siguen a Brusca · nenufar: se le cae el nenúfar (desde aquí, sin él)
 # plaza: la Plaza Mayor: un cazo de cobre barre su puerta, una tetera pasa con prisa, el puesto de flores · saludan: todos saludan
 # torrija: Doña Paz le pone una torrija en la mano · mira: SKI mira la torrija, a Paz y alrededor
 # come: se la come (le gusta) · clavel: Brusca se come un clavel del puesto
 ('SKEST', 0.0, [P(3.0, 'estanque'), P(.7, 'chof1'), P(.7, 'chof2'), P(1.0, 'chof3'), P(1.4, 'flota'), P(1.4, 'sale'),
   S('¿Peligro?', k='peligro'),
   G('Máximo.', k='maximo'), P(2.0, 'gira'),
   PT('¿Pío?', k='pio'),
   S('¿Dónde?', k='donde'),
   G('Delante.', k='delante'), P(1.6, 'pato'),
   S('Es un pato.', k='esunpato'),
   G('Peligro. Máximo.', k='maximo2'),
   S('Lleva sombrero.', k='sombrero'),
   G('Por eso.', k='poreso', hold=.8),
   RA('Lagos.', k='lagos'),
   S('¿Qué lagos? Esto es un estanque.', 'normal', SAR, k='quelagos'),
   RA('Ramiro Lagos.', k='ramiro'),
   S('Ah. SKI.', k='ski'),
   RA('...Cuac.', k='cuac', mood='lento', hold=.7),
   G('Dice que estás en su estanque. Y que conoce catorce maneras de sacarte. Trece duelen.', k='catorce'),
   S('¿Todo eso con un cuac?', 'normal', ALR, k='todoeso'),
   G('Es un idioma eficiente.', k='eficiente', hold=.8), P(1.5, 'orilla'), P(1.0, 'nenufar'),
   PL('Me ha entrado agua en el debe.', k='debe'), P(2.2, 'plaza'), P(1.4, 'saludan'),
   S('¿Son monstruos?', k='monstruos'),
   G('Son vecinos.', k='vecinos'),
   S('¿Y la gente?', k='gente'),
   G('Eres tú. Aquí el raro eres tú.', k='raro', hold=.9), P(1.4, 'torrija'),
   PZ('Estás en los huesos, mijo.', k='huesos'),
   S('¿Cuánto es?', k='cuanto'),
   PZ('Nada.', k='nada', hold=.7), P(2.0, 'mira'),
   S('¿Dónde está la trampa?', 'bajito', {}, k='trampa'),
   G('No hay.', k='nohay'),
   S('No me gusta este sitio.', 'normal', {}, k='nomegusta'), P(1.6, 'come'), P(1.5, 'clavel')]),
 # ============================== 2 · A NOVENTA DÍAS (el anuncio, el siete, la planta cien) ==============================
 # tele: en el escaparate de una tienda, una tele · dingdong: el ding-dong de Sinergia y empieza el anuncio
 # siete: el siete por dentro, con la lluvia en el cristal · rejilla: la calle de Rejilla: gris, recta, con lluvia · cien: la planta cien
 # cartulina: detrás de la mesa de Dirección, una cartulina gris plastificada con un pato impreso · salto: SKI da un salto
 # (cada línea de la Copia: la barra del escáner la recorre de buenasC a buenasCE, etc.)
 # lengua: Pliego saca la lengua, larga, y carraspea · ding1, ding2, ding3: la megafonía se atasca (cada marca, un ding) · vuelve: vuelve
 # vale: sale el vale de comedor · firma: SKI firma · firmacopia: la Copia firma con el boli que lleva pegado con celo a una esquina
 ('SKNOV', 0.3, [P(2.0, 'tele'), P(1.2, 'dingdong'),
   MG('¿Tiene usted espada? ¿Carece de nómina?', k='anuncio'),
   MG('Sinergia busca autónomo. Tarea: retirar un ánade.', k='tarea'),
   MG('Interesados: planta cien. Llueve.', k='llueve', hold=.7),
   S('Retirar un pato. Por fin un contrato fácil.', 'normal', RIS, k='facil'),
   G('Peligro. Máximo.', k='maximo3'),
   S('Tú lo que tienes es miedo a los patos.', 'normal', SAR, k='miedo'),
   G('...Respeto.', k='respeto', hold=.8), P(2.6, 'siete'), P(2.4, 'rejilla'), P(2.0, 'cien'),
   MG('Visita: una. Especie: no consta.', k='visita'),
   S('Humano.', k='humano'),
   MG('Humano: no consta. Cabra: consta. Baúl: consta.', k='baul'),
   PL('Notario.', k='notario'),
   MG('...Notario. Consta. Por triplicado.', k='triplicado'),
   PL('Por triplicado...', 'lento', k='derretido', hold=.7), P(1.4, 'cartulina'), P(.5, 'salto'),
   S('¡El pato!', 'grito', ALR, k='elpato'),
   G('Sin peligro.', k='sinpeligro'),
   S('¡Es el mismo!', 'grito', ALR, k='elmismo'),
   G('Es una copia.', k='esunacopia', hold=.8),
   S('Buenas.', k='buenas'),
   CP('...Buenas.', k='buenasC'),
   S('Vengo por el anuncio.', k='vengo'),
   CP('...Vengo por el anuncio.', k='vengoC'),
   S('¿Se está riendo de mí?', 'normal', SAR, k='riendo'),
   CP('...¿Se está riendo de mí?', k='riendoC'),
   PL('No le digas el precio, que te lo devuelve.', k='precio'),
   MG('Plazo: hoy. Honorarios: a noventa días.', k='noventa'),
   S('¿Noventa días? Yo me voy de un mundo cuando cobro.', 'normal', ALR, k='cobro'),
   MG('Entonces se irá dentro de noventa días.', k='seira'),
   PL('...Qué bien redactado está.', k='redactado'),
   S('¿Tú de parte de quién estás?', 'normal', SAR, k='departe'),
   PL('Del contrato. Siempre.', k='siempre'), P(1.4, 'lengua'),
   PL('Pago al contado o no hay firma. Lo traigo por cuadruplicado.', k='cuadruplicado'),
   MG('Cuadruplicado... Cuadrup...', k='cuadrup', hold=.1, gap=.1), P(.7, 'ding1'), P(.7, 'ding2'), P(1.1, 'ding3'), P(.8, 'vuelve'),
   MG('...Al contado. Un vale de comedor.', k='alcontado'), P(1.2, 'vale'),
   S('Hecho.', k='hecho'), P(1.3, 'firma'), P(2.0, 'firmacopia')]),
 # ============================== 3 · TRES MANERAS (el bar, la plaza, el banco) ==============================
 # musica: la música de espías, con el tema de SKI por debajo, tropezando
 # UNA · bar: el Bar Tequila; el reloj marca las diez; Ramiro en la barra, de espaldas · puerta: SKI abre la puerta de una patada
 #   nogira: Ramiro no se gira · carga: SKI carga · vaso: Ramiro desliza su vaso por la barra · coge: SKI lo coge al vuelo, por reflejo, y se queda
 #   mirándolo · toc: un ala: toc (EL GOLPE) · suelo: SKI en el suelo, con el vaso en alto y sin derramar una gota · platillo1: el golpe de platillo
 # DOS · acecha: la plaza; SKI sale de detrás de la fuente · tajo: descarga a Ganga con las dos manos · rodea: la hoja, que es curva, rodea a
 #   Ramiro sin tocarlo; Ramiro mira la espada · patada: la patada voladora (EL IMPACTO) · vuela: SKI por el aire · chof: cae dentro de la fuente
 #   (desde aquí, mojado otra vez) · platillo2
 # TRES · banco: SKI, chorreando, se sienta en el banco al lado de Ramiro · senala: Ramiro señala el vale con el pico
 #   vuelta: Pliego le da la vuelta al vale (el reverso, en inserto) · cae: SKI cae en la cuenta · levanta: SKI se levanta
 #   cala: Ramiro se cala el sombrero y va detrás · platillo3
 ('SKTRE', 0.2, [P(1.6, 'musica'), P(2.2, 'bar'), P(.8, 'puerta'),
   S('Ramiro Lagos. Vengo a retirarte.', k='retirarte'), P(1.2, 'nogira'),
   TQ('Entró a las diez. En mi bar siempre son las diez.', k='lasdiez'),
   TQ('Traía una espada torcida y una cabra. He visto cosas peores. Pocas.', k='pocas', hold=.8), P(1.0, 'carga'), P(.9, 'vaso'), P(1.2, 'coge'), P(.5, 'toc'), P(1.8, 'suelo'),
   TQ('Un vaso. Con gas. Invita la casa.', k='invita'),
   G('Una. Se anota.', k='una', hold=.8), P(1.0, 'platillo1'), P(1.8, 'acecha'), P(.9, 'tajo'), P(1.6, 'rodea'),
   RA('Está torcida.', k='torcida'),
   S('Es curva.', k='curva'),
   RA('...Cuac.', k='cuac2', mood='lento', hold=.7),
   G('Dice que lo siente.', k='losiente'),
   S('¿Por lo que me va a hacer?', 'normal', ALR, k='hacer'),
   G('Por la espada.', k='porlaespada', hold=.7), P(.6, 'patada'), P(1.0, 'vuela'), P(1.6, 'chof'),
   G('Dos.', k='dos', hold=.8), P(1.0, 'platillo2'), P(2.0, 'banco'),
   S('Mira. A mí me pagan por retirarte. ¿Y si te retiras tú?', k='retiras'),
   S('Una pensión. Un estanque. Patitos.', k='pension'),
   RA('Tengo estanque. Y patitos.', k='tengo'),
   S('Pues ya está. Retirado.', 'normal', RIS, k='yaesta'),
   RA('Y un caso.', k='caso'),
   S('¿Cuál?', k='cual'),
   RA('Tú.', k='tu', hold=.8), P(1.2, 'senala'),
   RA('Sinergia no paga al contado. Nunca.', k='nunca'),
   S('Pues a mí me han dado un vale.', k='unvale'),
   RA('Léelo.', k='leelo'), P(1.4, 'vuelta'),
   PL('Vale por un menú. Canjeable en la planta cien. Presentar original.', k='original', hold=.7),
   S('¿Qué original?', k='queoriginal'),
   RA('Tú.', k='tu2', hold=.8), P(1.2, 'cae'),
   S('...Es una trampa.', 'bajito', {}, k='trampa'),
   G('Sí.', k='si'),
   S('¿Y por qué no has dicho peligro?', 'normal', ALR, k='porque'),
   G('Lo he dicho tres veces. Era el pato.', k='tresveces', hold=.8), P(1.2, 'levanta'),
   S('Si no lo canjeo, no cobro. Y si no cobro, no salto.', k='nosalto'),
   RA('Llueve.', k='llueve'),
   S('Ya.', k='ya'), P(1.6, 'cala'),
   G('Tres.', k='tres'),
   S('¡En esta no me ha pegado!', 'grito', ALR, k='nopegado'),
   G('Te ha convencido. Cuenta.', k='cuenta', hold=.8), P(1.0, 'platillo3')]),
 # ============================== 4 · PRESENTAR ORIGINAL (el tejado) ==============================
 # tejado: el tejado de la torre, bajo la marquesina del Gran Escáner; llueve fuera · pone: SKI pone el vale en el cristal
 # barra: la barra de luz no pasa por el vale: pasa por SKI · chuc: chuc-chuc: de la bandeja sale un folio · copia1: del folio se levanta un SKI gris
 #   (le falta un hombro, y el otro, y una mano, y un pie, y tiene un agujero en el pecho) · coja: da un salto a la pata coja y se cae
 # copia2, copia3: sale otro, y otro (cada marca: su folio sale de la bandeja)
 # silencio: la lluvia; SKI se mira la mano negra · nocontesta: Grímr no contesta
 # giran: doce SKI grises giran la cabeza a la vez · vienen: vienen a la pata coja, con las manos por delante · agarra: uno le agarra el brazo bueno
 # ascensor: se abre el ascensor · espaldas: espalda con espalda · ala: Ramiro, un ala (EL GOLPE) · patadaR: una patada (EL GOLPE) · chof1: esa copia
 #   sale de la marquesina a la lluvia y se deshace · escudo: SKI empuja a una con el escudo · tropieza: tropieza con otra y se lleva a tres por
 #   delante · chof2, chof3, chof4: las tres, a la lluvia
 # bandeja: la bandeja saca folios cada vez más deprisa · mano: SKI levanta la mano negra y pone la planta entera sobre el cristal del escáner
 # barra2: la barra de luz pasa: la máquina intenta copiar el éter · negro1, negro2, negro3: sale un folio negro, y otro, y otro (cada marca, uno)
 # escupe: la bandeja escupe negro sin parar; en la consola parpadea una luz roja · para: se para
 # blanco: los SKI grises que quedaban se quedan en blanco · doblan: se doblan, folio a folio · hojas: vuelan hojas negras por todo el tejado
 ('SKORI', 0.2, [P(2.6, 'tejado'), P(1.4, 'pone'),
   MG('Original: presentado. Copiando.', k='copiando'), P(1.5, 'barra'), P(1.0, 'chuc'), P(2.2, 'copia1'), P(1.5, 'coja'), P(.9, 'copia2'), P(.9, 'copia3'),
   MG('Copia: defectuosa. Faltan: pecho. Un brazo. Dos hombros. Una mano. Un pie.', k='faltan'),
   MG('El original no está completo.', k='completo'),
   S('¡El original está perfectamente!', 'grito', ALR, k='perfectamente'),
   MG('El once por ciento del original: no consta.', k='once', hold=.9), P(2.8, 'silencio'),
   G('El éter no se copia.', k='nosecopia'),
   S('...Menos mal. Algo tenía que ser solo mío.', 'bajito', {}, k='solomio', hold=.8), P(1.8, 'nocontesta'),
   MG('Solución: completar las copias. Con el original.', k='solucion'), P(1.6, 'giran'), P(2.2, 'vienen'), P(.8, 'agarra'),
   S('¡Eh! ¡Que ese es de los míos!', 'grito', ALR, k='delosmios'), P(1.2, 'ascensor'),
   RA('Lagos.', k='lagos2'), P(1.0, 'espaldas'), P(.7, 'ala'), P(.7, 'patadaR'), P(.9, 'chof1'), P(.9, 'escudo'), P(.8, 'tropieza'), P(.5, 'chof2'), P(.4, 'chof3'), P(.9, 'chof4'),
   RA('¿Sabes pelear?', k='pelear'),
   S('Cobro por ello.', k='cobroporello'),
   RA('No he preguntado eso.', k='eso', hold=.7), P(1.4, 'bandeja'),
   MG('Copias: treinta. Copias: cuarenta.', k='cuarenta'),
   RA('Hay que pararla.', k='pararla'),
   S('¿Cómo?', k='como'),
   RA('Con un espejo.', k='espejo'),
   S('No tengo espejo. Tengo esto.', k='esto'), P(1.4, 'mano'), P(1.6, 'barra2'), P(.8, 'negro1'), P(.7, 'negro2'), P(.6, 'negro3'), P(2.0, 'escupe'),
   MG('Tóner: bajo. Tóner: muy bajo.', k='tonerbajo'), P(1.2, 'para'),
   MG('Tóner: ninguno.', k='ninguno', hold=.8), P(1.4, 'blanco'), P(2.2, 'doblan'), P(2.0, 'hojas')]),
 # ============================== 5 · RETIRAR UN ÁNADE ==============================
 # cruje: el Gran Escáner, vacío, cruje · suelta: la tapa, del tamaño de una puerta, se suelta de la bisagra (Ramiro remata debajo a la última copia)
 # tira: SKI se tira · placaje: se lo lleva por delante (EL CHOQUE; desde aquí los dos están bajo la lluvia) · tapa: la tapa cae donde estaba el
 #   pato (EL GOLPE) · lluvia: los dos, en el suelo, bajo la lluvia · mira: Ramiro lo mira · lee: Pliego se acerca, abre la tapa y lee
 # ding1, ding2, ding3: la megafonía se atasca otra vez · copia: la Copia, que ha subido detrás, mira a Pliego · escanea: le pasa la barra del
 #   escáner por la cartulina · sello: sella el vale (EL GOLPE DEL SELLO) · brillo: el suelo del tejado empieza a brillar debajo de SKI
 # come: Brusca se come el vale · sacude: Ramiro se pone de pie y se sacude la gabardina · caen: caen · tunel: ya en el túnel entre mundos
 ('SKRET', 0.2, [P(1.6, 'cruje'), P(1.2, 'suelta'), P(.6, 'tira'), P(.5, 'placaje'), P(1.6, 'tapa'), P(1.6, 'lluvia'),
   S('Retirado.', k='retirado', hold=.8), P(1.4, 'mira'), P(1.4, 'lee'),
   PL('Retirar un ánade. Retirar: apartar a alguien de un sitio.', k='retirar'),
   PL('Un metro y veinte. Cumplido.', k='cumplido', hold=.6),
   MG('El contrato decía: definitivamente.', k='definitivamente'),
   PL('No lo decía. Lo he leído por cuadruplicado.', k='leido'),
   MG('Cuadrup...', k='cuadrup', hold=.1, gap=.1), P(.7, 'ding1'), P(.7, 'ding2'), P(1.1, 'ding3'), P(1.6, 'copia'), P(1.5, 'escanea'),
   CP('...Cumplido.', k='cumplidoC', hold=.7), P(1.2, 'sello'),
   MG('...Abonar. Un menú.', k='abonar'), P(1.2, 'brillo'),
   S('¡¿Por un menú?! ¡Si no me lo he comido!', 'grito', ALR, k='menu'), P(1.5, 'come'),
   G('Deuda pagada.', k='pagada', hold=.8), P(1.6, 'sacude'),
   RA('Mercenario.', k='mercenario'),
   S('Pato.', k='pato'),
   RA('La espada. No la enderece.', k='enderece'),
   S('...¿Por?', k='por'),
   RA('...Cuac.', k='cuac3', mood='lento', hold=.7), P(1.0, 'caen'),
   S('¿Qué ha dicho?', 'grito', ALR, k='quehadicho'),
   G('Que vuelvas cuando sepas pelear.', k='vuelvas'),
   S('¿Ha dicho eso?', k='hadichoeso'),
   G('No. Ha dicho cuac.', k='hadichocuac', hold=.9), P(1.4, 'tunel')]),
 # ============================== 6 · LAS DIEZ (el bar, la planta cien, la caída) ==============================
 # bar: el Bar Tequila, las diez; Ramiro en la barra; en el taburete de al lado, vacío, queda un charco
 # desliza: Tequila desliza el vaso · para: Ramiro lo para · mira: lo mira un momento · sonrie: y casi sonríe
 # cien: Rejilla, la planta cien: en una mesa de becario, con corbata, un SKI gris, el único que no salió de la marquesina
 # ficha: ficha (el reloj de fichar) · cafe: va a la máquina de café a la pata coja
 # caida: la caída, entre dos mundos · funde: funde a la tarjeta
 ('SKDIE', 0.3, [P(2.4, 'bar'),
   TQ('Se fue como vino. Cayéndose.', k='sefue'),
   TQ('Dejó un charco, un clavel mordido y una torrija sin pagar, que nadie le iba a cobrar.', k='charco'),
   TQ('El pato no dijo nada. Pidió lo de siempre.', k='losiempre', hold=.8),
   RA('Un vaso. Con gas.', k='congas'), P(1.2, 'desliza'), P(.8, 'para'), P(1.8, 'mira'),
   RA('...Curva.', k='curva', mood='lento', hold=.9), P(2.2, 'sonrie'), P(2.4, 'cien'), P(1.0, 'ficha'), P(2.2, 'cafe'),
   MG('Plantilla: uno. Rendimiento: bajo. Quejas: ninguna.', k='plantilla'),
   MG('...Empleado del mes.', k='empleado', hold=.9), P(1.6, 'caida'),
   S('Tres palizas. Apúntalas.', 'normal', {}, k='palizas'),
   G('El orgullo no es una pieza.', k='orgullo', hold=1.0), P(1.6, 'funde')]),
 # ============================== TARJETA FINAL ==============================
 # piedra: la piedra tallada · sello: cae encima, torcido, el sello de tinta COMPULSADO (EL GOLPE) · creditos
 ('SKFIN', 0.4, [P(.8, 'piedra'), P(.9, 'sello'), G('Éter: no consta.', k='noconsta', hold=.8), G('No se anota.', k='noseanota', hold=1.2), P(3.0, 'creditos'), P(5.0)]),
]
# Lo que se ha quitado o cambiado respecto a GUION.md (borrador 1) al pasarlo a tiempos. Se imprime al final.
RECORTES = [
 'SKNOV: «Tarea: retirar un ánade. Plazo: hoy. Honorarios: a noventa días.» se queda en «Plazo: hoy. Honorarios: a noventa días.» (la tarea ya la ha dicho el anuncio; ahorra 2,4 s). Es la única frase recortada: lo demás se ha ganado en pausas y en esperas entre líneas (más cortas que en el capítulo 5: S .3/.35, G .5/.4, PL .35/.35).',
 'Las comillas de lo que Pliego lee en voz alta (el reverso del vale; «Retirar un ánade») se han quitado: la fuente pixel no las tiene.',
 'SKEST: «(bajito)» de «¿Dónde está la trampa?» va como ánimo `bajito`. SKNOV: «(derretido)» de «Por triplicado...» va como ánimo `lento`.',
 'SKTRE: «Mira. A mí me pagan por retirarte. ¿Y si te retiras tú? Una pensión. Un estanque. Patitos.» va en dos bocadillos (cabe mejor).',
 'SKRET: lo que lee Pliego va en dos bocadillos («...de un sitio.» / «Un metro y veinte. Cumplido.»).',
 'SKDIE: la narración de Tequila «Se fue como vino. Cayéndose. Dejó un charco...» va en dos bocadillos.',
 'SKRET: «(cayendo)» de «¿Qué ha dicho?» va como ánimo `grito`.',
]
def main():
    t, out, dl, dl2, lab, rows = 0.0, [], [], [], [], []
    prev = None
    for name, lead, items in SCENES:
        S_ = {'A': round(t, 2)}; t += lead
        def marca(k, v):
            if k in S_: raise SystemExit(f'marca repetida en {name}: {k}')
            S_[k] = v
        for it in items:
            if it[0] == 'L':
                _, who, txt, mood, face, hold, gap, k, nombre = it
                if mood not in CPS: raise SystemExit(f'ánimo sin velocidad en CPS: {mood}')
                if any(c in txt for c in '"«»…“”\''): raise SystemExit(f'la fuente pixel no tiene ese signo: {txt}')
                d = {'t': round(t, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
                if nombre: d['nombre'] = nombre
                if k: marca(k, round(t, 2))
                w = tw(txt, mood); dl.append(d); rows.append(f'{t:7.2f}  {name:5} {who:9} {txt}')
                if k: marca(k + 'E', round(t + w + hold, 2))
                prev = (t, who); t += w + hold + gap
            elif it[0] == 'J':
                _, who, txt, mood, face, hold, gap, k, nombre = it
                t0, con = prev
                d = {'t': round(t0, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold, 'con': con}
                if k: marca(k, round(t0, 2)); marca(k + 'E', round(t0 + tw(txt, mood) + hold, 2))
                dl2.append(d); rows.append(f'{t0:7.2f}  {name:5} {who:9} {txt}   (a la vez que {con})')
                t = max(t, t0 + tw(txt, mood) + hold + gap)
            elif it[0] == 'P':
                if it[2]: marca(it[2], round(t, 2)); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': marca(it[1], round(t, 2))
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S_['END'] = round(t, 2); out.append((name, S_)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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
    for name, S_ in out: print(f'  {name:6} {S_["A"]:8.2f} → {S_["END"]:8.2f}  ({(S_["END"] - S_["A"]):6.1f} s)  {int(S_["A"] // 60)}:{S_["A"] % 60:04.1f}')
    if '-q' not in os.sys.argv: print('recortes y cambios:\n  · ' + '\n  · '.join(RECORTES))
if __name__ == '__main__': main()

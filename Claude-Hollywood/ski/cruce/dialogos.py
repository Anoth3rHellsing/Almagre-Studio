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
"""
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
 # ============================== 0 · CABECERA ==============================
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · NO HAY NADIE (las ruinas de la torre) ==============================
 # avion: un avión de papel cruza el vestíbulo sin techo y se posa · plof1/2/3: caen SKI (de espaldas), la cabra y el cofre · gotas: unas gotas negras en el papel
 # sale: sale del montón · torno: el torno no le deja pasar · empuja: empuja más · rodea: Brusca lo rodea (no hay pared) · cajon: el archivador, las margaritas y el papel
 # contrato: inserto del contrato con la foto · desenvaina: gira sobre sí mismo · mariposa · foto: inserto, la foto · cartel: se van por la carretera, ALMAGRE
 # vacio: el vestíbulo solo · junta: las gotas se juntan · mano: se levanta una mano de papel · entero: un SKI entero, con agujeros · paso: da un paso y cojea
 ('SKRUI', 0.0, [P(4.0, 'avion'), P(.8, 'plof1'), P(.6, 'plof2'), P(1.3, 'plof3'), P(2.0, 'gotas'), P(1.3, 'sale'),
   S('¿Hola?', k='hola'), P(1.5, 'eco'),
   S('¿A quién le cobro?', k='cobro'),
   G('No hay nadie.', k='nadie'),
   S('Siempre hay alguien.', 'normal', SAR, k='alguien'), P(1.3, 'torno'), P(1.5, 'empuja'), P(1.8, 'rodea'), P(1.3, 'archivo'),
   PL('Por triplicado...', 'lento', k='derretido', hold=.7), P(1.5, 'cajon'), P(3.2, 'contrato'),
   PL('Un contrato. Firmado. Sellado. Sin cancelar.', k='firmado'),
   S('¿Qué es un ánade?', k='anade'),
   PL('Un pato.', k='unpato'),
   S('Por fin uno fácil.', 'normal', RIS, k='facil'),
   G('Peligro.', k='peligro'), P(1.7, 'desenvaina'), P(1.3, 'mariposa'),
   S('¿Dónde?', 'normal', ALR, k='donde'),
   G('En la foto.', k='enlafoto'), P(1.4, 'foto'),
   S('...Es un pato.', 'normal', SAR, k='esunpato'),
   G('Máximo.', k='maximo', hold=.8),
   S('Tú lo que tienes es miedo a los patos.', 'normal', SAR, k='miedo'),
   G('...Respeto.', k='respeto', hold=.8), P(2.6, 'cartel'), P(2.0, 'vacio'), P(2.2, 'junta'), P(2.2, 'mano'), P(2.4, 'entero'), P(2.4, 'paso')]),
 # ============================== 2 · PELIGRO MÁXIMO (el estanque y la plaza) ==============================
 # pato1, pato2, pato3: compara la foto con cada pato · atras: da un paso atrás y no hay suelo · chof1/2/3 · sale: con el nenúfar · pato: a un palmo, el del sombrero
 ('SKEST', 0.0, [P(3.0, 'estanque'), P(.8, 'pato1'),
   S('¿Este?', k='este1'),
   G('Nulo.', k='nulo1', hold=.35, gap=.2), P(.6, 'pato2'),
   S('¿Este?', k='este2'),
   G('Nulo.', k='nulo2', hold=.35, gap=.2), P(.7, 'pato3'),
   S('¿Y este?', k='este3'),
   G('...Bajo.', k='bajo', hold=.6), P(1.3, 'atras'), P(.8, 'chof1'), P(.7, 'chof2'), P(1.2, 'chof3'), P(1.7, 'flota'), P(1.5, 'sale'), P(1.9, 'pato'),
   G('Máximo.', k='maximo', hold=.8),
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
   PL('Me ha entrado agua en el debe.', k='debe'), P(2.4, 'plaza'), P(1.8, 'saludan'),
   S('¿Son monstruos?', k='monstruos'),
   G('Son vecinos.', k='vecinos'),
   S('¿Y la gente?', k='gente'),
   G('Eres tú. Aquí el raro eres tú.', k='raro', hold=.9), P(1.4, 'torrija'),
   PZ('Estás en los huesos, mijo.', k='huesos'),
   S('¿Cuánto es?', k='cuanto'),
   PZ('Nada.', k='nada', hold=.7), P(2.0, 'mira'),
   S('¿Dónde está la trampa?', 'bajito', {}, k='trampa'),
   G('No hay.', k='nohay'),
   S('No me gusta este sitio.', 'normal', {}, k='nomegusta'), P(1.6, 'come'), P(1.8, 'clavel')]),
 # ============================== 3 · TRES MANERAS ==============================
 # UNA (el bar): U1 carga · U2 coge · U3 tajo · U4 sube, ojo · U5 toc · U6 cae, taburete, resbala · U7 vuelve
 # DOS (la fuente): D1 tajo/rodea · D2 estocada · D3 barre · D4 alto · D5 pisa · D6 suelta/equilibrio · D7 logra · D8 patada/vuela/chof
 # TRES (el banco): baja, anda, espera, detras
 ('SKTRE', 0.2, [P(1.4, 'musica'), P(2.0, 'bar'), P(.9, 'puerta'),
   S('Ramiro Lagos. Vengo a retirarte.', k='retirarte'), P(1.2, 'nogira'),
   TQ('En mi bar siempre eran las diez. Ahora el tiempo pasa. Y pasan cosas.', k='lasdiez'),
   TQ('Traía una espada torcida y una cabra. He visto cosas peores. Pocas.', k='pocas', hold=.8),
   P(1.1, 'carga'), P(.7, 'vaso'), P(1.1, 'coge'), P(.45, 'tajoU'), P(1.3, 'clava'), P(1.5, 'sube'), P(1.7, 'ojo'), P(.8, 'toc'), P(.7, 'caeU'), P(.6, 'taburete'), P(1.3, 'resbala'), P(1.8, 'vuelveU'),
   TQ('Un vaso. Con gas. Invita la casa.', k='invita'),
   G('Una. Se anota.', k='una', hold=.8), P(1.0, 'platillo1'), P(1.8, 'acecha'), P(.9, 'tajo'), P(1.6, 'rodea'),
   RA('Está torcida.', k='torcida'),
   S('Es curva.', k='curva'),
   RA('...Cuac.', k='cuac2', mood='lento', hold=.7),
   G('Dice que lo siente.', k='losiente'),
   S('¿Por lo que me va a hacer?', 'normal', ALR, k='hacer'),
   G('Por la espada.', k='porlaespada', hold=.7), P(1.0, 'estocada'), P(1.1, 'barre'), P(1.5, 'alto'), P(.9, 'pisa'), P(2.2, 'tira'), P(.6, 'sueltaD'), P(2.2, 'equilibrio'), P(1.9, 'logra'), P(.6, 'patada'), P(1.0, 'vuela'), P(1.8, 'chof'),
   G('Dos.', k='dos', hold=.8), P(1.0, 'platillo2'), P(2.0, 'banco'),
   S('Mira. A mí me pagan por retirarte. ¿Y si te retiras tú?', k='retiras'),
   S('Una pensión. Un estanque. Patitos.', k='pension'),
   RA('Tengo estanque. Y patitos.', k='tengo'),
   S('Pues ya está. Retirado.', 'normal', RIS, k='yaesta'),
   RA('Y un caso.', k='caso'),
   S('¿Cuál?', k='cual'),
   RA('Tú.', k='tu', hold=.9), P(1.0, 'calla1'),
   RA('¿Quién te paga?', k='quien'), P(1.2, 'ensena'),
   S('El del papel.', k='delpapel'),
   RA('Ya no está.', k='yano'),
   S('¿Quién?', k='quien2'),
   RA('Nadie.', k='nadie', hold=.9), P(2.0, 'mirapapel'),
   S('Si no hay cliente, no cobro. Y si no cobro, no salto.', k='nosalto'),
   RA('Te quedas.', k='tequedas', hold=.8), P(.7, 'calla2'),
   S('...¿Dónde?', 'bajito', {}, k='dondeB', hold=.7), P(1.2, 'baja'), P(1.9, 'anda'), P(1.8, 'espera'), P(1.8, 'detras'),
   G('Tres.', k='tres'),
   S('¡En esta no me ha pegado!', 'grito', ALR, k='nopegado'),
   G('Te ha convencido. Cuenta.', k='cuenta', hold=.8), P(1.2, 'platillo3')]),
 # ============================== 4 · LA SILLA LIBRE ==============================
 ('SKSIL', 0.3, [P(3.4, 'tarde'), P(1.4, 'placa'),
   PZ('Siéntate, mijo.', k='sientate'),
   S('¿Cuánto es?', k='cuanto'),
   PZ('Nada.', k='nada', hold=.6), P(1.6, 'prueba'), P(2.0, 'sienta'), P(3.0, 'patitos'), P(2.4, 'farolas'),
   L('rosa', '¿Le has pegado?', 'normal', None, k='pegado', hold=.4),
   RA('Dos veces.', k='dosveces'),
   L('rosa', 'Y lo traes a cenar.', 'normal', None, k='cenar', hold=.4),
   RA('...Cuac.', k='cuac', mood='lento', hold=.7), P(2.6, 'calla'),
   S('Sigo sin ver la trampa.', 'bajito', {}, k='trampa', hold=.7),
   G('No me gusta este sitio.', k='nomegusta', hold=.7),
   S('¿Por?', 'bajito', {}, k='por'),
   G('Aquí no te rompes.', k='norompes', hold=1.0), P(3.0, 'silencio'), P(1.6, 'servilleta'), P(2.0, 'carteles'),
   S('¿Peligro?', 'bajito', {}, k='peligro'),
   G('Máximo.', k='maximo'),
   S('¿El pato?', 'bajito', {}, k='elpato'),
   G('...No.', k='no', hold=.8), P(3.8, 'silueta')]),
 # ============================== 5 · LA PELEA ============================== (cada marca es el instante de un golpe o de un cambio de plano: ver src/57_pelea.js)
 ('SKPEL', 0.0, [P(1.8, 'frente'),
   S('Oye. Ese soy yo.', 'normal', SAR, k='soyyo'),
   G('Sin ti.', k='sinti', hold=.8), P(1.5, 'p1'), P(.8, 'corre'), P(1.3, 'p2'), P(.9, 'canto'), P(1.4, 'p3'), P(1.9, 'p3b'), P(2.0, 'p4'), P(.8, 'resbala'), P(.7, 'p5'), P(1.8, 'suelo'),
   S('Pelea como yo.', 'normal', DOL, k='comoyo'),
   G('Mejor.', k='mejor', hold=.7), P(2.6, 'p6'), P(.5, 'arma'), P(.8, 'cabezazo'), P(1.7, 'poncho'), P(1.0, 'giraP'), P(.7, 'vuelaP'), P(1.5, 'rasga'), P(1.7, 'tresP'),
   # B · Ramiro (entra con un plano para él; luego habla)
   P(1.5, 'entraR'),
   RA('Lagos.', k='lagos'),
   S('Ya sé cómo te llamas.', 'normal', SAR, k='yase'), P(.8, 'p8'), P(1.6, 'agujero'), P(.5, 'p9'), P(1.3, 'doblez'), P(.7, 'p10'), P(1.5, 'vuelve'), P(1.2, 'p11'), P(1.1, 'barco'), P(2.7, 'deshace'), P(1.6, 'p12'),
   # C · los vecinos
   P(1.3, 'p13'), P(1.3, 'p14'), P(1.6, 'p15'), P(.8, 'p16'), P(1.6, 'bolos'), P(1.0, 'calma'),
   # D · casi pierden
   P(2.0, 'papeles'), P(3.1, 'gigante'), P(.9, 'p17'), P(1.8, 'claveles'), P(2.2, 'ramtres'), P(1.2, 'sombra'), P(.6, 'tiraS'), P(1.2, 'empujon'),
   S('Retirado.', 'bajito', DOL, k='retirado', hold=.7), P(.7, 'coge'), P(1.8, 'alza'), P(1.5, 'p18'), P(.7, 'manotazo'), P(1.8, 'entierra'), P(2.4, 'mano'), P(1.0, 'sombrero'),
   S('¡Lagos!', 'grito', ALR, k='lagosS', hold=.3, gap=.1), P(.8, 'lanza'), P(.9, 'cogeS'), P(.9, 'estalla'), P(1.6, 'p21'), P(1.0, 'corta'), P(2.0, 'toldo'),
   # E · a dúo
   P(1.8, 'rodean'),
   RA('¿Sabes pelear?', k='pelear'),
   S('Cobro por ello.', k='cobroporello'),
   RA('No he preguntado eso.', k='eso', hold=.7), P(.8, 'molinoA'), P(2.8, 'molino'), P(1.6, 'mareo'), P(1.6, 'clava'), P(1.0, 'carrera'), P(.8, 'dispara'), P(1.1, 'cabeza'), P(1.6, 'tambalea'),
   P(1.5, 'patitos'), P(2.0, 'canos'), P(1.2, 'mirapie'),
   S('Cojea del mío.', 'bajito', {}, k='delmio', hold=.7), P(1.0, 'lanzaG'), P(.8, 'falla'), P(.8, 'patadaG'), P(1.7, 'vueltaG'), P(.8, 'siega'), P(1.3, 'atrapa'), P(1.8, 'mirada'), P(1.4, 'cae'), P(3.0, 'chooof')]),
 # ============================== 6 · LO QUE FALTA (sin música; planos cortos; silencios) ==============================
 ('SKFAL', 0.0, [P(4.0, 'llueve'), P(3.0, 'mano'), P(3.4, 'sale'), P(2.6, 'viene'), P(2.4, 'levanta'), P(2.4, 'suelta'), P(2.4, 'cara'), P(2.6, 'brazo'), P(2.8, 'pone'), P(3.2, 'encaja'), P(3.0, 'ramiro'), P(2.0, 'baja'),
   S('¿Qué quiere?', 'bajito', {}, k='quequiere', hold=.6),
   G('Lo que le falta.', k='lefalta', hold=1.0), P(1.4, 'calla'),
   S('...Ya.', 'bajito', TRI, k='ya', hold=1.0), P(1.4, 'retira'),
   S('Se puede andar así. Mira. Yo ando.', 'bajito', {}, k='andar', hold=.7), P(2.4, 'pasos'), P(2.8, 'detras'), P(1.4, 'para'),
   S('Grímr. ¿A mí cuánto me falta?', 'bajito', {}, k='cuanto', hold=.9), P(4.2, 'nocontesta'), P(1.2, 'paz'),
   PZ('Está en los huesos, mijo.', k='huesos', hold=.6), P(1.6, 'torrija'), P(1.4, 'come'), P(1.4, 'cae'), P(2.0, 'brusca')]),
 # ============================== 7 · VALE POR UNA SILLA ==============================
 ('SKVAL', 0.0, [P(1.6, 'corro'),
   PL('Retirar: apartar a alguien de un sitio. Con el puño encima. Un metro y veinte. Cumplido.', k='retirar', hold=.6),
   S('¿Y quién me paga?', k='quien'),
   PL('...Nadie.', k='nadie', hold=.8), P(2.6, 'cara'),
   S('Pues me quedo.', 'normal', {}, k='mequedo', hold=.9), P(2.4, 'silla'), P(2.2, 'va'), P(2.0, 've1'), P(1.8, 've2'), P(2.0, 've3'), P(2.4, 'respaldo'),
   S('¿Peligro?', 'bajito', {}, k='peligro', hold=.6),
   G('Máximo.', k='maximo', hold=.8),
   S('¿El pato?', 'bajito', {}, k='elpato', hold=.6), P(2.0, 'antes'),
   G('Tú.', k='tu', hold=1.6), P(5.0, 'despues'), P(2.4, 'suelta'), P(1.6, 'ramiro'),
   PL('Facturas. Nóminas. Actas. Es todo el papel de la empresa. En pie.', k='facturas', hold=.5),
   S('¿Y?', k='y'),
   PL('Que es el cliente.', k='cliente', hold=.9), P(2.0, 'semira'), P(1.4, 'ras'), P(2.0, 'da'), P(2.0, 'boli'), P(3.6, 'vale'),
   S('¿Dónde está la trampa?', 'bajito', {}, k='trampa'), P(1.6, 'vuelta1'), P(1.4, 'vuelta2'),
   PL('...No hay.', 'bajito', k='nohay', hold=1.0), P(3.4, 'deja'), P(1.4, 'brillo'),
   G('Deuda pagada.', k='pagada', hold=.8),
   S('...¿Ya?', 'bajito', {}, k='yaS', hold=.8), P(1.6, 'despide'),
   RA('Mercenario.', k='mercenario', hold=.6),
   S('Pato.', k='pato', hold=.6), P(1.0, 'pausa'),
   RA('La espada. No la enderece.', k='enderece', hold=.6),
   S('¿Por?', k='por'),
   RA('...Cuac.', k='cuac', mood='lento', hold=.9), P(1.8, 'caen')]),
 # ============================== 8 · LAS DIEZ Y PICO ==============================
 ('SKDIE', 0.0, [P(1.2, 'tunel1'),
   S('¿Qué ha dicho?', 'grito', ALR, k='quehadicho'),
   G('Que vuelvas cuando sepas pelear.', k='vuelvas'),
   S('¿Ha dicho eso?', k='hadichoeso'),
   G('No. Ha dicho cuac.', k='hadichocuac', hold=.9), P(2.4, 'bar'),
   TQ('Se fue como vino. Cayéndose.', k='sefue'),
   TQ('Dejó un charco, un clavel mordido y una silla ocupada.', k='charco', hold=.8),
   RA('Un vaso. Con gas.', k='congas'), P(1.4, 'desliza'), P(.8, 'para'), P(1.8, 'mira'),
   RA('...Curva.', k='curva', mood='lento', hold=.9), P(2.2, 'sonrie'), P(1.8, 'aguja'), P(2.7, 'noche'), P(2.0, 'vaasentarse'),
   PZ('Esa no, mijo. Esa está cogida.', k='cogida', hold=.7), P(2.4, 'otra'), P(3.9, 'lado'), P(1.6, 'tunel2'),
   S('Tres palizas. Apúntalas.', 'normal', {}, k='palizas'),
   G('El orgullo no es una pieza.', k='orgullo', hold=.9), P(.8, 'pausaF'),
   S('¿Y la silla?', 'bajito', {}, k='ylasilla', hold=.7), P(1.4, 'pausaG'),
   G('...Tampoco.', k='tampoco', hold=1.2), P(2.2, 'funde')]),
 # ============================== TARJETA FINAL ==============================
 ('SKFIN', 0.4, [P(.6, 'piedra'), P(.9, 'sello'), G('Éter: no consta.', k='noconsta', hold=.8), G('No se anota.', k='noseanota', hold=1.2), P(3.0, 'creditos'), P(5.0)]),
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
if __name__ == '__main__': main()

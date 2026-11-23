"""Alta voz · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en escribirse cada
una (el mismo cálculo que dlgPrep, que bocPrep llama línea a línea: letras por segundo del ánimo y pausas en comas y puntos), así que los
tiempos de cada escena (AV*.A, AV*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas angulares.
Quién es quién en `who` (el bocadillo sale de BOCADILLOS[who], escenarios/src/17_bocadillos.js):
 · `megafonia`: LA VOZ. En el prólogo su pestaña dice MEGAFONÍA, como siempre; desde que habla en Almagre, LA VOZ (`nombre`).
 · `octavo`: PILOTO (`nombre`), la llama piloto del horno de Brasa y Bruma.
 · `copia`: la Copia (plastificada). Devuelve lo que oye, y en esta película dice sus primeras frases propias: «Yo voy», «Por aquí»,
   «Contigo», «...Cuac».
 · LA COPIA 3 no tiene bocadillo: su «Cuec» va en letra de tóner sobre el plano (marcas `cuec3*`).
 · `gris`: las copias grises de los vecinos (sin retrato, hablan como la voz). `junta`: los tres archivadores.
 · `rey`: Artabán (mudo hasta la última escena). `secamanos`: el Barón. `capitan`: el Capitán Niebla. `b48`: Alba.
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11,
       'agotado': 7, 'central': 19, 'conde': 15, 'rey': 15, 'megafonia': 14, 'copia': 12, 'fuego': 17}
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
def R(big, small, col='#ffe08a', dur=3.0): return ('R', big, small, col, dur)
H, S_, W_, A_ = {'happy': True}, {'sad': True}, {'wide': True}, {'angry': True}
CP = {'spy': True, 'shades': True}                      # la Copia
BK = {'back': True}                                     # la cara de atrás de Madame Dúplex (BANDEJA 2): la que dice la verdad
NB = {'nombre': True}; NBW = {**NB, 'wide': True}       # Blas
AL = {'lazo': True, 'sinCorbata': True}                 # Alba
PR = {'sash': True}                                     # Don Próspero, de alcalde
PIL = {'azul': True}                                    # Piloto
VOZ = {'es': 'LA VOZ', 'en': 'THE VOICE'}
PILOTO = {'es': 'Piloto', 'en': 'Pilot'}
def V(txt, k=None, hold=.35, mood='megafonia'): return L('megafonia', txt, mood, {}, hold=hold, k=k, nombre=VOZ)
def F(txt, mood='fuego', face=None, k=None, hold=.4): return L('octavo', txt, mood, face or PIL, hold=hold, k=k, nombre=PILOTO)
REJ, ALM, NOC = '#c8d0d8', '#ffe08a', '#9fd3ff'
SCENES = [
 # ============================== PRÓLOGO ==============================
 # AVPRO · Rejilla, 5:59. negro: siseo y ding-dong · torre: travelling de abajo arriba (reloj de fichar ¡CLAC!; planta 60, el teléfono de
 #   la Junta suena y nadie lo coge; búnker, ARCHIVO GENERAL: cajones que se cierran solos y uno que se abre: la figura arrugada) · recorte:
 #   el recorte del Eco con Ramiro · cien: la planta 100, la Copia en su mesa · ascensor: sale la Copia 3 · cuec3: su «Cuec» · firma: arranca
 #   el boli de la Copia y firma · clavel: la Copia coge el clavel · sale · calle: 6:05, lluvia, el camión ARCHIVO GENERAL · arranca ·
 #   cajas: la esquina plastificada se mete entre las cajas vacías; las etiquetas ROSA MIJARES (ORIGINAL)...
 ('AVPRO', 1.0, [P(2.4, 'negro'), M('ding0'),
   L('megafonia', 'Buenos días.', 'megafonia', {}, k='buenos', hold=.6),
   L('megafonia', 'Dirección les desea una jornada idéntica.', 'megafonia', {}, k='identica', hold=.6), P(.6, 'torre'),
   R('5:59', 'CIUDAD REJILLA · TORRE SINERGIA', REJ, 3.2), P(12.0, 'reloj'), P(0, 'telefono'), P(8.0, 'cajones'),
   L('megafonia', 'Parte de incidencias. Acumulado.', 'megafonia', {}, k='acumulado'),
   L('megafonia', 'Treinta y siete.', 'megafonia', {}, k='treinta', hold=.6), P(1.2, 'figura'),
   L('megafonia', 'Causa: una.', 'megafonia', {}, k='causa', hold=.8), P(1.6, 'recorte'), P(4.0, 'cien'),
   L('megafonia', 'Parte de incidencias: una.', 'megafonia', {}, k='parte'),
   L('megafonia', 'Dirección: dos.', 'megafonia', {}, k='dos', hold=.6), P(2.6, 'ascensor'),
   L('copia', '...Cuec.', 'copia', CP, k='cuec', hold=.5), P(.4, 'cuec3'), P(1.8, 'anda'),
   L('megafonia', 'Expediente trece. Copia de ataque número tres. Archivada desde el tejado.', 'megafonia', {}, k='exp13'),
   L('megafonia', 'Sin mojar.', 'megafonia', {}, k='sinmojar', hold=.6),
   L('megafonia', 'No pueden constar dos Direcciones. Vale la que no cambia.', 'megafonia', {}, k='regla', hold=.5), P(3.2, 'firma'),
   L('megafonia', 'Orden de servicio. Operación Tóner: copiar Almagre.', 'megafonia', {}, k='orden'),
   L('megafonia', 'Fase uno, copiar. Fase dos, archivar originales. Fase tres...', 'megafonia', {}, k='fases', hold=.2), P(.8),
   L('megafonia', '...destrucción certificada.', 'megafonia', {}, k='destruccion', hold=.9),
   L('copia', '...¿Por qué?', 'copia', CP, k='porque', hold=.5),
   L('megafonia', 'Las preguntas, por escrito. Por triplicado.', 'megafonia', {}, k='triplicado'),
   L('megafonia', 'Dirección anterior: riega. Pregunta. Se moja.', 'megafonia', {}, k='anterior'),
   L('megafonia', 'Lo que cambia no consta. Duplicado. Expulsada.', 'megafonia', {}, k='expulsada', hold=.8), P(5.0, 'clavel'), P(3.0, 'sale'),
   R('6:05', 'CIUDAD REJILLA', REJ, 2.6), P(2.4, 'calle'),
   L('portada', '¿Almagre? ¿Otra vez?', 'movil', {}, k='otravez'),
   L('titular', 'Nosotros nos encargamos.', 'movil', {}, k='encargamos', hold=.5), P(2.6, 'arranca'), P(6.0, 'cajas'), P(1.6)]),
 # AVTTL · la onda de una bocina se ordena en letras: ALTA VOZ; la gota
 ('AVTTL', 0, [P(10.5, 'onda')]),
 # ============================== I · LAS OCHO ==============================
 # AVMAN · la mañana de Almagre, montaje de viñetas: persiana (Tequila sube la del bar) · cocina · molienda · plaza (Severino en el pretil) ·
 #   baron (un patito mojado delante: nada) · conde · beige · hortensia (con el arbolito, mira el hueco del árbol quemado) · pipa · lola ·
 #   hotel (Paz teje; Artabán en el timbre, mira) · muelle (Niebla, quieta) · cierre
 ('AVMAN', .6, [R('7:30', 'ALMAGRE · JUEVES', ALM, 3.0), P(4.0, 'persiana'),
   L('tequila', 'Almagre, a las siete y media. Nadie se parece a nadie.', 'lento', {}, k='nadie', hold=.6), P(2.5, 'cocina'),
   L('rosa', 'Buenos días, Piloto.', 'normal', H, k='buenosPil'),
   F('...Buenos días.', k='buenosRosa'),
   L('teo', '¡Llego! ¡Llego!', 'prisa', W_, k='llego'),
   L('rosa', 'Llegas tarde, Cazorla.', 'normal', {}, k='tarde', hold=.5), P(3.0, 'molienda'),
   L('valeria', '¿Desayuno despacio o para llevar?', 'normal', H, k='despacio'),
   L('fermin', 'P-para tomar aquí.', 'normal', {}, k='tomar'),
   L('fermin', 'Cuarto café.', 'normal', H, k='cuarto'),
   L('linaI', '...Sin azúcar.', 'normal', H, k='azucar', hold=.5), P(3.0, 'plaza'),
   L('severino', 'Doy fe de que ha salido el sol.', 'normal', {}, k='sol'),
   L('severino', 'Doy fe de que el pan está caliente.', 'normal', {}, k='pan'),
   L('severino', '...Doy fe de que estoy cansado.', 'lento', {}, k='cansado', hold=.6), P(4.0, 'baron'),
   L('secamanos', '...Ni hoy.', 'normal', S_, k='nihoy', hold=.5), P(2.5, 'conde'),
   L('conde', 'Con gas, por supuesto.', 'conde', {}, k='congas'), P(2.5, 'beige'),
   L('beige', 'Avellana. Chocolate. Fresa.', 'tecnico', {}, k='sabores'), P(2.4, 'hortensia'),
   L('hortensia', '...En marzo.', 'bajito', {}, k='marzo', hold=.4), P(1.2), P(2.5, 'pipa'),
   L('pipa', '¡Mamá! ¡Mañana es viernes!', 'prisa', H, k='viernes'),
   L('clemencia', 'Y hoy jueves, cariño.', 'normal', H, k='jueves'), P(1.6, 'ribera'),
   L('tito', '¡Buenos días, río!', 'prisa', H, k='rio'), P(2.0, 'lola'),
   L('lola', '¡Holiii, Almagre! Las ocho menos cuarto. Literal.', 'prisa', H, k='holi'), P(2.4, 'hotel'),
   L('paz', 'Buenos días, Majestad.', 'normal', H, k='majestad', hold=.4), P(2.6, 'calla'), P(4.5, 'muelle'),
   L('tequila', 'Cada uno con su voz.', 'lento', {}, k='suvoz'),
   L('tequila', 'Algunos, con dos.', 'lento', {}, k='dos'),
   L('tequila', 'Algunos, con ninguna.', 'lento', {}, k='ninguna', hold=.8), P(2.0)]),
 # AVEST · el estanque, 7:55: flota · camion (pasa por la carretera del parque) · plof (algo cae) · rema (la Copia, como una tabla) ·
 #   vaso (levanta el vaso del clavel, intacto) · mira (hacia Rejilla) · raya (la raya de luz se enciende en el horizonte y se mueve)
 ('AVEST', .6, [R('7:55', 'ESTANQUE DEL INVERNADERO', ALM, 3.0), P(6.0, 'flota'), P(4.0, 'camion'), P(1.6, 'plof'), P(4.0, 'rema'),
   L('ramiro', '...Lagos.', 'normal', {}, k='lagos'),
   L('copia', 'Lagos.', 'copia', CP, k='lagos2'),
   L('ramiro', 'Te mojas.', 'normal', {}, k='mojas'),
   L('copia', 'Me mojo.', 'copia', CP, k='mojo', hold=.3), P(1.4, 'vaso'),
   L('ramiro', '¿Qué haces aquí?', 'normal', {}, k='aqui'),
   L('copia', 'Operación Tóner. Firmada.', 'megafonia', CP, k='firmada'),
   L('copia', 'Fase uno, copiar. A las ocho.', 'megafonia', CP, k='fase1'),
   L('copia', 'Fase tres: ...destrucción certificada.', 'megafonia', CP, k='fase3', hold=.7),
   L('ramiro', '¿Quién firmó?', 'normal', {}, k='quien'),
   L('copia', '...Yo.', 'copia', CP, k='yo'),
   L('ramiro', '¿Tú?', 'normal', W_, k='tu'),
   L('copia', '...La otra yo.', 'copia', CP, k='otrayo', hold=.6), P(3.0, 'mira'), P(5.0, 'raya'),
   L('ramiro', '...Son las ocho.', 'lento', {}, k='ocho', hold=.8), P(1.6)]),
 # AVPLZ · la plaza, 8:00: barrido (la luz barre la plaza) · nacen (de los folios, vecinos grises) · empujan (a los originales hacia las
 #   cajas) · camion (llega; suben Rosa, Teo, Lina, Pipa y Próspero) · alarma (Niebla se ilumina en el muelle) · suena (todo a la vez) ·
 #   caudal (abre su puerta) · pelea (Ramiro y la Copia llegan: golpe doble) · pelea2 · carmen (una Carmen gris a por Pipa) · chof ·
 #   cano (la Copia bajo el caño) · cajaRosa · arranca · corre · baron (Ramiro se para delante: nada) · vuelta (se da la vuelta) · fush ·
 #   vuela · mas (el arco vuelve a pasar: más grises) · recuerdo (píxel antiguo: el León del Caño, un Ramiro novato y Severino) ·
 #   llave (la Copia gira la llave de latón delante del pilón) · revienta (la fuente a tope barre la plaza: ¡CHOF! en cadena)
 ('AVPLZ', .6, [R('8:00', 'PLAZA MAYOR', ALM, 2.6), P(7.0, 'barrido'), P(6.0, 'nacen'),
   L('gris', 'Buenos días. Ustedes no constan.', 'megafonia', {}, k='noconstan', hold=.5), P(6.0, 'empujan'), P(4.0, 'camion'),
   L('prospero', '¡Que no cabe!', 'grito', {**PR, 'wide': True}, k='nocabe'), P(1.6, 'alarma'),
   L('capitan', '¡Almagre! ¡Esta vez suena todo!', 'grito', H, k='suenatodo'), P(7.0, 'suena'),
   L('beige', '¡Evacuación! ¡Por orden alfabético!', 'grito', {}, k='evacuacion'),
   L('beige', '¡Aes, a la bóveda! ¡Bes, detrás!', 'grito', {}, k='aes'), P(3.0, 'caudal'),
   L('caudal', 'Custodia.', 'lento', {}, k='custodia', hold=.5), P(3.0, 'pelea'), P(8.0, 'paf'),
   L('ramiro', '¿Me copias?', 'normal', {}, k='copias'),
   L('copia', 'Lo que hace él.', 'copia', CP, k='hace', hold=.3), P(14.0, 'pelea2'), P(3.0, 'carmen'), P(1.6, 'chof'),
   L('ramiro', '...Esta sí.', 'normal', {}, k='estasi'), P(1.2, 'cano'),
   L('copia', 'Esta no.', 'copia', CP, k='estano', hold=.4), P(4.0, 'cajaRosa'),
   L('rosa', '¡Ramiro!', 'grito', W_, k='ramiro', hold=.3), P(3.5, 'arranca'), P(4.0, 'corre'),
   L('ramiro', '...Con Rosa, no.', 'lento', A_, k='conrosa', hold=.8), P(4.0, 'baron'), P(2.4, 'vuelta'), P(1.0, 'fush'),
   L('secamanos', '¡Funciono! ¡FUNCIONO CUANDO HACE FALTA!', 'grito', H, k='funciono'),
   L('beige', '...Por primera vez.', 'normal', {}, k='primera'),
   L('ramiro', '¡No vuelo!', 'grito', W_, k='novuelo'),
   L('secamanos', '¡Hoy sí!', 'grito', H, k='hoysi', hold=.3), P(5.0, 'vuela'), P(6.0, 'mas'), P(2.0, 'recuerdo'),
   L('severino', 'La llave de paso está delante del pilón. Doy fe.', 'normal', {'lantern': True}, k='llavepaso', hold=.6), P(1.0),
   L('copia', '...No lo viví.', 'copia', CP, k='novivi'),
   L('copia', '...Me acuerdo.', 'copia', CP, k='acuerdo', hold=.5), P(4.0, 'llave'), P(9.0, 'revienta'),
   L('severino', 'Delante del pilón. Doy fe. ...¿Cómo lo sabía?', 'normal', W_, k='comolosabia'),
   L('copia', '...Lo sabía él.', 'copia', CP, k='sabiael', hold=.8), P(1.6)]),
 # AVCAM · el camión, 8:12: cae (Ramiro sobre la caja del camión en marcha) · gris (le espera un Ramiro gris de ataque) · pelea · cuecGris ·
 #   pelea2 · charco (lo tira a un charco) · cajas (abre) · fermin · salen (Teo, Lina, Pipa, Próspero con la chistera aplastada) · ultima
 #   (Rosa) · puerta (la puerta de atrás) · letra (DESTRUCCIÓN CERTIFICADA · PLANTA 60 · TRIZAS) · cabina · derrape · silencio · tarjetas
 #   (Titular y Portada dejan su tarjeta de Sinergia) · ala (Ramiro le tiende el ala)
 ('AVCAM', .6, [R('8:12', 'CARRETERA DE REJILLA', ALM, 2.6), P(4.0, 'cae'), P(2.6, 'gris'), P(12.0, 'pelea'),
   L('ramiro', '¡Deja de copiarme!', 'grito', A_, k='dejadecopiarme', hold=.3), P(1.0, 'cuecGris'), P(12.0, 'pelea2'), P(3.0, 'charco'), P(2.6, 'cajas'),
   L('fermin', '¡Yo no he sido! ...Ah. Abro.', 'prisa', W_, k='abro'), P(3.0, 'salen'),
   L('prospero', 'Mi chistera...', 'triste', {**PR, 'sad': True}, k='chistera'), P(1.6, 'ultima'),
   L('rosa', 'Llegas tarde.', 'normal', {}, k='llegastarde'),
   L('ramiro', 'Llego.', 'normal', {}, k='llego', hold=.6), P(2.4, 'puerta'), P(4.0, 'letra'),
   L('rosa', '...No íbamos al archivo.', 'bajito', S_, k='archivo'),
   L('pipa', '¿Qué es destrucción?', 'normal', W_, k='queesdes'),
   L('teo', '...Nada, Pipa. Nada.', 'bajito', S_, k='nada', hold=.6), P(1.0),
   L('rosa', 'Esto no es copiar, Ramiro. Es matar.', 'bajito', S_, k='matar', hold=1.0), P(1.6, 'cabina'),
   L('titular', '¡Nos dijeron archivo!', 'prisa', W_, k='dijeron'),
   L('portada', '¡Nosotros solo conducimos!', 'prisa', W_, k='conducimos'),
   L('ramiro', 'Freno de mano.', 'normal', A_, k='freno', hold=.3), P(6.0, 'derrape'), P(2.0, 'silencio'),
   L('titular', '...¿Triturar? ¿A gente?', 'bajito', S_, k='triturar'),
   L('portada', 'Papá vive en Almagre.', 'bajito', S_, k='papa', hold=.6), P(3.0, 'tarjetas'), P(2.0, 'ala'),
   L('ramiro', '¿Estás bien?', 'bajito', {}, k='bien'),
   L('rosa', 'No. ...Pero estoy.', 'bajito', {}, k='estoy', hold=1.2), P(2.4)]),
 # ============================== II · LA VOZ ==============================
 # AVBOV · dentro de Don Caudal, 9:30: dentro (Almagre entero) · junta (en sus catres, el mus) · paz (Artabán en su regazo) · patitos (la
 #   hermana de Ramiro, la de la floristería, con los tres patitos) · fermin · pipa (se acerca a Ramiro, que chorrea)
 ('AVBOV', .8, [R('9:30', 'DENTRO DE DON CAUDAL', ALM, 3.0), P(7.0, 'dentro'),
   L('beige', 'Ochocientos doce. Ochocientos trece.', 'tecnico', {}, k='cuenta'), P(4.0, 'junta'), P(3.5, 'paz'), P(3.0, 'patitos'),
   L('patitoKF', '¿Pío?', 'normal', {}, k='pio'), P(1.0, 'fermin'),
   L('fermin', 'Por una vez... no. Es miedo.', 'triste', S_, k='miedo', hold=.6), P(3.0, 'pipa'),
   L('pipa', 'Ramiro... ¿va a haber mañana?', 'bajito', S_, k='manana', hold=.6), P(1.4),
   L('ramiro', '...Todos los días.', 'bajito', {}, k='todos', hold=1.2), P(2.6)]),
 # AVVOZ · la voz en Almagre, 10:00: chisporrotea (la radio de Lola) · clavijas (las de Clavija, en rojo) · ding (los altavoces de feria de
 #   la plaza: la primera vez en Almagre) · quietos · junta (se ponen de pie) · miran (los antiguos villanos) · lola (arranca el micro) ·
 #   musica (su canción a tope ahoga la voz) · aplausos
 ('AVVOZ', .6, [R('10:00', 'LA BÓVEDA', ALM, 2.6),
   L('lola', 'Oyentes, desde la bóveda...', 'normal', H, k='oyentes', hold=.2), P(1.8, 'chisporrotea'), P(1.6, 'clavijas'), P(1.6, 'ding'),
   V('Buenos días, Almagre.', k='buenosAlm', hold=.8), P(2.0, 'quietos'),
   V('Incidencia en el traslado. Originales: sueltos.', k='sueltos'),
   V('Rosa Mijares: no consta.', k='rosa'), V('Teo Cazorla: no consta.', k='teo'), V('Pipa Copete: no consta.', k='pipa', hold=.6), P(1.0),
   V('Previsión: a medianoche, el Gran Escáner copiará Almagre entero. Potencia máxima.', k='prevision'),
   V('Lo que no conste... no existirá.', k='noexistira', hold=1.0), P(2.0, 'junta'),
   L('junta', '...Es ella.', 'lento', {}, k='esella'),
   L('junta', 'La del teléfono.', 'lento', {}, k='telefono'),
   L('ramiro', '¿Qué teléfono?', 'normal', {}, k='quetel'),
   L('junta', 'El de la planta sesenta. Sonaba a las seis.', 'lento', {}, k='sesenta'),
   L('junta', 'Nunca supimos quién era.', 'lento', {}, k='nunca'),
   L('junta', 'Decía lo que había que hacer.', 'lento', {}, k='decia'),
   L('junta', '...Y lo hacíamos.', 'lento', {}, k='haciamos', hold=.8), P(1.8, 'miran'),
   L('beige', '...El sobre de la isla.', 'normal', {}, k='sobre'),
   L('secamanos', '¿Quién regala cohetes?', 'normal', {}, k='cohetes'),
   L('duplex', 'Un sobre. Y una copia del sobre.', 'normal', {}, k='copiasobre'),
   L('ramiro', 'El Grifo era un grifo. ...Alguien lo abrió.', 'lento', {}, k='grifo', hold=.8), P(1.6, 'lola'),
   L('lola', '¡Eh! ¡Esta es MI frecuencia!', 'grito', A_, k='frecuencia', hold=.3), P(7.0, 'musica'), P(2.4, 'aplausos')]),
 # AVEXP · el corcho de A.L.M.A., bajado a la bóveda, 11:00: corcho · tarjeta (Rosa clava LA VOZ en el centro; todos los hilos acaban ahí)
 ('AVEXP', .6, [R('11:00', 'EL CORCHO', ALM, 2.4), P(6.0, 'corcho'), P(4.0, 'tarjeta'),
   L('lina', 'Secar el pueblo. Congelarlo. Inundarlo.', 'normal', {}, k='secar'),
   L('lina', 'Ahogar a un agente en un ascensor.', 'normal', {}, k='ahogar'),
   L('lina', 'Quemar el cuartel con el agente dentro. Quemar el pueblo.', 'normal', {}, k='quemar'),
   L('lina', 'Llevarse a todos en burbujas. Parar el tiempo.', 'normal', {}, k='burbujas'),
   L('lina', '...Y triturar.', 'bajito', S_, k='triturar', hold=.8), P(1.2),
   L('rosa', 'No querían copiarnos, Ramiro. Querían que no estuviéramos.', 'bajito', S_, k='noestuvieramos', hold=.8), P(1.0),
   L('ramiro', '...Esto no es un caso.', 'lento', {}, k='nocaso', hold=.6),
   L('severino', 'Doy fe.', 'lento', {}, k='doyfe', hold=1.2), P(2.4)]),
 # AVESP · la plaza, 12:00: salen (todo Almagre con un espejo) · espejos (el del bar, la barbería, la polvera de Paz, las cucharas de
 #   Valeria, el retrovisor del camión) · apuntan (al barrido y a la fila de Ramiros grises; sube la marcha de A.L.M.A.) · atasco (la Copia
 #   ante el espejo del bar: cuec, cuec, cuec) · siguen (los grises siguen andando: la música se corta) · vuelta (Dúplex da la vuelta: su
 #   cara de atrás) · vuelve (la Copia vuelve en sí) · miran (Teo y Rosa miran hacia el horno)
 ('AVESP', .6, [R('12:00', 'PLAZA MAYOR', ALM, 2.4),
   L('tetera', 'Todas se atascan si se ven en un espejo, cielo.', 'normal', {}, k='todas', hold=.5), P(5.0, 'salen'), P(8.0, 'espejos'), P(5.0, 'apuntan'),
   L('copia', 'Yo me atasco.', 'copia', CP, k='meatasco', hold=.3), P(4.0, 'atasco'), P(6.0, 'siguen'),
   L('pipa', '...¿Por qué no funciona?', 'bajito', S_, k='porque'), P(2.0, 'vuelta'),
   L('duplex', 'No son suyos, querido.', 'lento', BK, k='nosuyos'),
   L('duplex', 'En el tejado imprimí tres. Dos las mojó el depósito.', 'lento', BK, k='tres'),
   L('duplex', 'La tercera... la arrugó usted. A aletazos.', 'lento', BK, k='tercera'),
   L('duplex', 'Una copia arrugada no se moja. Se archiva.', 'lento', BK, k='arrugada'),
   L('ramiro', '...La tercera.', 'lento', {}, k='latercera'),
   L('duplex', 'La hice yo. Para pegarle a usted.', 'lento', BK, k='lahice'),
   L('duplex', 'Esa no se mira en espejos. No tiene a quién parecerse.', 'lento', BK, k='parecerse'),
   L('duplex', '...Lo siento.', 'triste', BK, k='losiento', hold=.8), P(3.5, 'vuelve'),
   L('duplex', 'Y el Escáner no ve, querida. Obedece.', 'lento', BK, k='obedece'),
   L('ramiro', 'Entonces se rompe.', 'normal', A_, k='serompe'),
   L('tetera', 'La tinta del Escáner arde, cielo. Es de imprenta: lleva aceite.', 'normal', {}, k='tinta'),
   L('teo', 'Calor. Algo que quemar. Y aire.', 'normal', {}, k='triangulo'),
   L('rosa', 'En Rejilla llueve siempre.', 'bajito', {}, k='llueve', hold=.8), P(3.0, 'miran'), P(1.6)]),
 # AVPIL · la cocina de Brasa y Bruma a oscuras, 18:00: cocina (solo la ventanita del horno) · mira (Piloto mira a Ramiro) · farol (Teo abre
 #   la ventanita; Piloto salta al farol de latón) · tapa (la Tetera le pone la tapa de cristal de horno) · copia (Teo mira a la Copia, en la
 #   puerta)
 ('AVPIL', .8, [R('18:00', 'BRASA Y BRUMA', ALM, 2.6), P(6.0, 'cocina'),
   L('teo', 'Piloto. Te necesitamos para quemar algo.', 'bajito', {}, k='necesitamos', hold=.6),
   F('...Yo no quemo.', k='noquemo'),
   F('Yo enciendo.', k='enciendo', hold=.6),
   L('rosa', 'Ya lo sé.', 'bajito', {}, k='yalose'),
   F('Me hicieron para quemar una vez.', k='unavez'), P(1.0, 'mira'),
   F('Para él.', k='paral', hold=.6),
   L('ramiro', 'Hoy no es para mí. Es conmigo.', 'bajito', {}, k='conmigo', hold=.6),
   F('...¿Y si no paro?', k='sinoparo'),
   F('Si no paro de quemar... no me apago.', k='noapago', hold=.8), P(1.0),
   L('teo', 'Una llama no se gasta por encender otra.', 'bajito', {}, k='otra', hold=.6),
   F('...¿Me traéis de vuelta?', k='vuelta', hold=.6),
   L('rosa', 'Te traigo yo. Tu horno es este.', 'bajito', H, k='traigo', hold=.8), P(5.0, 'farol'), P(3.0, 'tapa'),
   L('tetera', 'Ni la lluvia de Rejilla, cielo.', 'normal', {}, k='ni'), P(1.6, 'copia'),
   L('teo', 'Calor, Lagos. El plástico no lo aguanta.', 'normal', {}, k='plastico'),
   L('ramiro', 'Ella no sube.', 'normal', {}, k='nosube', hold=.6), P(1.0),
   L('copia', '...Yo voy.', 'copia', CP, k='yovoy', hold=1.4), P(3.4)]),
 # ============================== III · REJILLA ==============================
 # AVDIE · el Bar Tequila, 21:50: reloj (parado a las diez) · sifones (el Conde los reparte sobre la barra; ventanita LLENO · ½ · VACÍO) ·
 #   agita (Ramiro agita el suyo: chss-chss) · reparte (Beige reparte por orden alfabético a los que se quedan) · equipo · despedida ·
 #   vaso (Fermín le da a Lina un vaso de papel: HOLA, LINA · OTRA VEZ) · siete (se oye el siete) · mira (Tequila mira el reloj)
 ('AVDIE', .8, [R('21:50', 'BAR TEQUILA', NOC, 2.6), P(4.0, 'reloj'),
   L('tequila', 'En mi bar siempre son las diez de la noche. Para los que esperan el siete.', 'lento', {}, k='diez', hold=.6), P(4.0, 'sifones'),
   L('conde', 'Sesenta bares. Sesenta años guardados. Con gas, por supuesto.', 'conde', {}, k='bares', hold=.4), P(4.0, 'agita'), P(5.0, 'reparte'), P(4.0, 'equipo'),
   L('duplex', 'Conozco esa torre. Planta por planta.', 'normal', {}, k='torre'),
   L('botones', '¿A qué planta, agente?', 'normal', H, k='planta'),
   L('conde', 'Yo iré luego, agente. En lo mío.', 'conde', {}, k='luego'),
   L('tarifa', 'Esta la pago yo.', 'normal', H, k='pago', hold=.5), P(3.0, 'despedida'),
   L('rosa', 'Si sube ahí arriba, baja.', 'bajito', {}, k='baja'),
   L('ramiro', 'Bajo.', 'bajito', {}, k='bajo', hold=.6),
   L('rosa', 'Ramiro. ...Vuelve.', 'bajito', S_, k='vuelve', hold=.4),
   L('ramiro', 'Vuelvo.', 'bajito', {}, k='vuelvo', hold=.8), P(2.0, 'vaso'),
   L('linaI', 'Guardo la primera.', 'bajito', H, k='guardo', hold=.6), P(3.0, 'siete'), P(3.5, 'mira')]),
 # AVSIE · el siete, 22:00: lluvia (lluvia en los cristales; el farol de Piloto ilumina las caras) · luces (Lina mira las luces de Rejilla)
 ('AVSIE', .6, [R('22:00', 'LÍNEA 7 · ALMAGRE – REJILLA', NOC, 2.6), P(10.0, 'lluvia'),
   L('ramiro', '¿Tienes miedo?', 'bajito', {}, k='miedo'),
   L('copia', '...¿Tienes miedo?', 'copia', CP, k='miedo2'),
   L('ramiro', 'Sí.', 'bajito', {}, k='si', hold=.6), P(1.0),
   L('copia', '...Sí.', 'copia', CP, k='si2', hold=1.0), P(8.0, 'luces'), P(2.0)]),
 # AVSIN · Sinergia, 23:20: calle (la calle de la torre; llueve) · cupula (en lo alto, el Gran Escáner bajo su cúpula: COPIANDO ALMAGRE
 #   41 %) · vestibulo (el arco pita: EXPULSADO, EXPULSADA) · arco (del arco salen Ramiros grises de ataque) · sifon (LA SECUENCIA DEL SIFÓN:
 #   espalda con espalda, chorro, ¡CHOF!, recargar, patada) · sifon2 · atrio (llegan al atrio de los tres pisos) · vacio (pfff: VACÍO) ·
 #   rodean (doce, veinte, más)
 ('AVSIN', .6, [R('23:20', 'TORRE SINERGIA', REJ, 2.6), P(6.0, 'calle'), P(4.0, 'cupula'), P(5.0, 'vestibulo'),
   V('Visitas no autorizadas: seis. Imprimiendo seguridad.', k='visitas', hold=.5), P(3.0, 'arco'), P(35.0, 'sifon'),
   L('duplex', 'Por triplicado, querido.', 'normal', H, k='triplicado', hold=.3), P(22.0, 'sifon2'), P(3.0, 'atrio'),
   L('ramiro', '¿Cuánto te queda?', 'normal', {}, k='cuanto'),
   L('copia', '...¿Cuánto te queda?', 'copia', CP, k='cuanto2'),
   L('ramiro', 'Poco.', 'normal', {}, k='poco', hold=.3), P(4.0, 'vacio'), P(5.0, 'rodean'),
   L('ramiro', '...Son demasiados.', 'lento', {}, k='demasiados', hold=.8), P(1.4)]),
 # AVPLA · plantilla, 23:31: silencio (en los pisos) · aviones (se levanta uno, luego cien) · tresmil · recuerdo (en la viñeta, el avión rosa
 #   de Lina sobre Almagre) · ventana (Blas tira de la esquina levantada de la ventana plastificada) · crec (las esquinas saltan una a una) ·
 #   lluvia (entra la lluvia: los grises se deshacen) · bajan (los becarios bajan la escalera con cajas, paraguas y carpetas) · pelea (codo
 #   con codo)
 ('AVPLA', .4, [R('23:31', 'EL ATRIO', REJ, 2.2),
   V('Fase dos. Sustituir plantilla.', k='fase2'),
   V('Los originales, a destrucción.', k='originales', hold=.8), P(2.6, 'silencio'),
   L('blas', 'Pregunta cuatrocientas cuarenta y cinco.', 'bajito', NB, k='p445'),
   L('blas', '¿Plantilla... somos nosotros?', 'bajito', NBW, k='somos', hold=.5),
   V('Consta.', k='consta', hold=.6),
   L('blas', '...¿Y a nosotros también nos destruyen?', 'bajito', NBW, k='tambien', hold=.5),
   V('Las preguntas, por escrito. Por triplicado.', k='triplicado', hold=.6), P(1.4),
   L('b48', 'Cuando no había Dirección... veníamos igual.', 'bajito', AL, k='igual'),
   L('becario', 'Y nos llegaban aviones.', 'bajito', {}, k='aviones'),
   L('becario', 'Desayunar despacio.', 'bajito', {}, k='despacio'),
   L('becarioA', 'Ver el mar.', 'bajito', {}, k='mar'),
   L('blas', '...A mí me ha cambiado una torrija.', 'bajito', {**NB, 'happy': True}, k='torrija', hold=.6), P(5.0, 'avioneS'), P(8.0, 'tresmil'), P(5.0, 'recuerdo'), P(2.0, 'ventana'),
   L('blas', 'No. No es una pregunta.', 'normal', NB, k='afirma', hold=.4), P(4.0, 'crec'), P(6.0, 'lluvia'), P(5.0, 'bajan'),
   L('lina', '¡Becarios! ¡Así sí!', 'grito', H, k='asisi', hold=.3), P(22.0, 'pelea'), P(1.6)]),
 # AVPR7 · protocolo 7, 23:40: persianas (sirena roja, persianas de acero) · abren (salen en fila a la calle) · esquina (a la Copia se le
 #   levanta un poco la esquina solo de acercarse al farol) · ascensor (Ramiro entra solo con Piloto)
 ('AVPR7', .4, [
   V('Protocolo siete. Nadie entra. Nadie sale.', k='protocolo', hold=.6), P(5.0, 'persianas'),
   L('botones', '¿Nadie sale? En mi torre se sale.', 'normal', A_, k='sesale'),
   L('botones', '¡Todas las plantas! ¡Bajando! ¡Planta treinta, cuarenta, cincuenta!', 'prisa', H, k='bajando'),
   L('botones', '¡Planta baja, todo el mundo fuera! ¡Ding!', 'prisa', H, k='fuera', hold=.3), P(6.0, 'abren'),
   L('copia', 'Por aquí.', 'copia', CP, k='poraqui', hold=.5), P(1.4),
   L('ramiro', 'Tú, con ellos.', 'normal', {}, k='conellos'),
   L('copia', '...Contigo.', 'copia', CP, k='contigo'),
   L('ramiro', 'Con ellos. Por favor.', 'bajito', {}, k='porfavor', hold=.6), P(4.0, 'esquina'), P(2.0, 'ascensor'),
   L('botones', '¿A qué planta, agente?', 'normal', {}, k='aquep'),
   L('ramiro', 'A la última.', 'normal', {}, k='ultima', hold=.8), P(2.4)]),
 # AVCIE · la planta 100, 23:47: club (a oscuras; el agave en la moqueta) · empuja (el espejo de botellas se abre) · maquina (el armario de
 #   cinta de 1962, la placa QUE NADA CAMBIE) · copia3 (en la mesa de Dirección, la Copia 3 levanta la vista) · cuec3
 ('AVCIE', .6, [R('23:47', 'PLANTA 100', REJ, 2.4), P(5.0, 'club'),
   L('clavija', 'Le pongo, agente. El cable de la voz entra por detrás del espejo.', 'central', {}, k='lepongo', hold=.5), P(2.0, 'empuja'), P(7.0, 'maquina'),
   V('Agente Lagos.', k='agente', hold=.6),
   V('Treinta y siete procedimientos. Treinta y siete incidencias.', k='procedimientos'),
   V('Causa: una.', k='causa', hold=.8),
   L('ramiro', 'Lagos. Ramiro Lagos.', 'normal', {}, k='lagos'),
   V('Consta.', k='consta'),
   L('ramiro', '¿Por qué?', 'normal', {}, k='porque'),
   V('Para que nada cambie.', k='nadacambie', hold=.6),
   L('ramiro', 'Todo cambia.', 'normal', A_, k='todocambia'),
   V('No consta.', k='noconsta', hold=.8), P(2.0, 'copia3'), P(1.4, 'cuec3'), P(1.4)]),
 # AVCUP · la cúpula, 23:52: lluvia (fuera, a mares) · dentro (seco y caliente: el Gran Escáner sobre sus barriles de tinta, 88 %) ·
 #   pelea (LA PELEA FINAL: la Copia 3 copia cada golpe antes de que acabe) · pisa (94 %) · farol (rueda por el suelo) · abre · llama (Piloto
 #   a la línea de tinta: azul, amarilla, blanca) · moja (Ramiro sale a la lluvia y vuelve empapado) · salta (se mete en el fuego; la
 #   Copia 3 lo copia en seco) · arde · cuec3 · puerta (la Copia ha vuelto; se le levantan las esquinas) · tira (al depósito) · consola (99 %)
 #   · cierra (Piloto vuelve al farol) · silencio (un segundo) · explosion · bobinas (en la planta 100 arden las bobinas) · nadie · deposito
 #   (se rompe: la ola los saca del tejado) · caen (por la fachada, surfeando sobre la Copia) · sifon (el Gran Sifón los recoge)
 ('AVCUP', .6, [R('23:52', 'EL TEJADO', REJ, 2.4), P(4.0, 'lluvia'), P(5.0, 'dentro'), P(38.0, 'pelea'), P(6.0, 'pisa'), P(2.0, 'farol'),
   F('...¿Enciendo?', k='enciendo', hold=.6), P(1.4),
   L('ramiro', '...Hoy sí.', 'lento', A_, k='hoysi', hold=.6), P(3.0, 'abre'), P(6.0, 'llama'), P(3.0, 'moja'),
   L('ramiro', 'Un pato mojado no se quema.', 'normal', A_, k='mojado', hold=.3), P(5.0, 'salta'), P(6.0, 'arde'), P(1.4, 'cuec3'), P(2.5, 'puerta'),
   L('copia', '...Contigo.', 'copia', CP, k='contigo'),
   L('ramiro', '¡Al agua!', 'grito', W_, k='alagua', hold=.2), P(5.0, 'tira'),
   L('copia', '...Esta sí.', 'copia', CP, k='estasi', hold=.6), P(3.0, 'consola'), P(1.0),
   F('...¿Ya?', k='ya'),
   L('ramiro', 'Ya.', 'bajito', {}, k='ya2', hold=.4), P(2.0, 'cierra'), P(1.2, 'silencio'), P(8.0, 'explosion'), P(2.0, 'bobinas'),
   V('Parte de incidencias...', k='muere1', mood='lento', hold=.4),
   V('...una...', k='muere2', mood='sueno', hold=.4),
   V('...¿por... qué...?', k='muere3', mood='agotado', hold=1.2), P(3.0, 'nadie'), P(6.0, 'deposito'), P(6.0, 'caen'), P(2.0, 'sifon'),
   L('conde', '¿Con gas o sin gas, agente?', 'conde', H, k='congas'),
   L('ramiro', '...Del estanque.', 'normal', {}, k='estanque', hold=.8), P(2.4)]),
 # AVSOL · Rejilla, sola, 0:00: torre (se apaga planta a planta y se derrumba hacia dentro; en la calle, tres mil becarios) · apaga (Rejilla
 #   entera, manzana a manzana) · gente (la gente gris sale a la calle a mirar arriba) · sietes (llegan los sietes y se llenan) · cielo (deja
 #   de llover: estrellas) · marquesina (la última bocina, con la batería) · vacia
 ('AVSOL', .6, [R('0:00', 'CIUDAD REJILLA', REJ, 2.4), P(12.0, 'torre'),
   L('botones', '¡Tres mil! ¡Ding!', 'grito', H, k='tresmil', hold=.4), P(12.0, 'apaga'), P(8.0, 'gente'), P(5.0, 'sietes'), P(8.0, 'cielo'), P(3.0, 'marquesina'),
   L('megafonia', 'Parte de cierre. Proyectos: ninguno. Plantilla: ninguna.', 'lento', {}, k='cierre', nombre=VOZ),
   L('megafonia', 'Ciudad: ...no consta.', 'agotado', {}, k='ciudad', hold=1.2, nombre=VOZ), P(5.0, 'vacia')]),
 # ============================== EPÍLOGO ==============================
 # AVPOR · por la mañana, 7:00: llegan (los sietes) · bajan (el equipo y los becarios, a cientos) · ramiro (baja el último, con el farol) ·
 #   abrazo (suelta el farol en el banco y va directo a Rosa) · horno (Teo devuelve a Piloto a su ventanita) · paz · puertas (se abren todas)
 #   · alma (Lina recorta de su caja una placa para la Copia) · sello (Beige la sella)
 ('AVPOR', .8, [R('7:00', 'ALMAGRE · VIERNES', ALM, 2.8), P(4.0, 'llegan'), P(4.0, 'bajan'), P(3.0, 'ramiro'), P(9.0, 'abrazo'),
   L('rosa', '...Has bajado.', 'bajito', H, k='hasbajado'),
   L('ramiro', 'Todos los días.', 'bajito', {}, k='todos', hold=1.0), P(3.0, 'horno'),
   F('...Encendí.', k='encendi'),
   L('teo', 'Ya lo sé.', 'bajito', H, k='yalose', hold=.6), P(2.0, 'paz'),
   L('paz', 'En Almagre nadie se queda en la calle, mijos.', 'normal', H, k='calle', hold=.6), P(6.0, 'puertas'), P(2.0, 'alma'),
   L('lina', 'Agente de A.L.M.A.', 'normal', H, k='agente'), P(1.0, 'sello'),
   L('beige', 'Copia. Con ce.', 'tecnico', H, k='conce'),
   L('copia', '...Cuac.', 'copia', CP, k='cuac', hold=.6),
   L('ramiro', 'Casi.', 'normal', {}, k='casi', hold=.6),
   L('severino', 'Doy fe. ...Y me gusta.', 'normal', H, k='megusta', hold=.8), P(2.4)]),
 # AVIMP · los bajos de la imprenta, un mes después: persianas (INVERSIONES, PINTURAS, NOTARÍA · POR TRIPLICADO) · pintura · notaria ·
 #   arbol (Hortensia planta el árbol nuevo; Pipa lo riega) · severino (sale con maleta y sombrero hacia Molienda) · silla (se sienta en la
 #   cuarta silla con su taza) · eco (la imprenta: Titular y Portada con Cícero, REJILLA, VACÍA)
 ('AVIMP', .8, [R('UN MES DESPUÉS', 'CALLE DE LA IMPRENTA', ALM, 3.0), P(6.0, 'persianas'),
   L('becario', 'Los becarios sabemos contar.', 'normal', H, k='contar'), P(2.0, 'pintura'), P(2.0, 'notaria'),
   L('blas', 'Pregunta cuatrocientas cincuenta. ¿Qué construimos?', 'normal', {**NB, 'happy': True}, k='p450'),
   L('rosa', 'Lo que queráis. Aquí se puede.', 'normal', H, k='aquisepuede', hold=.6), P(6.0, 'arbol'), P(4.0, 'severino'),
   L('severino', 'Un café.', 'normal', {}, k='cafe'),
   L('valeria', '¿Para llevar?', 'normal', H, k='llevar'),
   L('severino', 'Para tomar aquí.', 'normal', H, k='tomar', hold=.6), P(4.0, 'silla'),
   L('severino', '...Doy fe de que estoy de vacaciones.', 'lento', H, k='vacaciones', hold=.8), P(4.0, 'eco'),
   L('titular', 'Papá, ¿la ge va así?', 'normal', {}, k='lage', hold=.6), P(2.4)]),
 # AVBAR · las diez y uno, el Bar Tequila, 22:00: barra (Ramiro con su vaso; Paz deja a Artabán sobre un posavasos) · vasos (Tequila desliza
 #   un vaso grande y un dedal) · sonrie (Ramiro casi sonríe) · reloj (la aguja grande del reloj del bar se mueve: las diez y uno)
 ('AVBAR', .8, [R('22:00', 'BAR TEQUILA', NOC, 2.6), P(6.0, 'barra'),
   L('rey', 'Sinergia fue mi mayor error, agente.', 'rey', {}, k='error', hold=.6), P(1.4),
   L('rey', 'La construí desde un cajón. Con rabia. Y con acero.', 'rey', {}, k='cajon'),
   L('rey', 'Para que nada se olvidara. Para que todo constara.', 'rey', {}, k='constara'),
   L('rey', 'A aquella máquina le dejé una sola orden: que nada cambie.', 'rey', {}, k='orden'),
   L('rey', '...Y me obedeció sesenta años.', 'rey', {}, k='sesenta', hold=.6),
   L('rey', 'No pensé en la gente. Pensé en los cajones.', 'rey', {}, k='gente', hold=.8), P(1.0),
   L('rey', 'Almagre tiene alma, agente. Tiene gente. Tiene amor.', 'rey', {}, k='alma'),
   L('rey', 'Todo lo que Rejilla quería controlar.', 'rey', {}, k='controlar', hold=.6),
   L('rey', 'Pero... ¿cómo se controla lo que uno siente?', 'rey', {}, k='siente'),
   L('rey', '¿Cómo se controla a gente que quiere desayunar temprano?', 'rey', {}, k='temprano'),
   L('rey', '¿Cómo se controla lo que cada uno hace en su casa?', 'rey', {}, k='casa', hold=.8), P(1.4),
   L('ramiro', 'No se controla.', 'bajito', {}, k='nosecontrola'),
   L('rey', '...No.', 'rey', {}, k='no', hold=.6),
   L('ramiro', 'Se cuida.', 'bajito', {}, k='secuida', hold=1.0), P(2.0, 'vasos'),
   L('tequila', 'Un vaso. Con gas.', 'lento', {}, k='vaso'),
   L('rey', 'Del estanque.', 'rey', {}, k='estanque', hold=.6), P(2.0, 'sonrie'), P(4.0, 'reloj'),
   L('tequila', 'Aquella noche, en mi bar, fueron las diez...', 'lento', {}, k='fueron'),
   L('tequila', '...y luego, por primera vez, las once.', 'lento', {}, k='once', hold=1.4), P(3.0)]),
 # AVFIN · la canción final, «Lo que no se apaga» (≈ 4:45), y el cartel. Montaje por capas: montaje1 (becarios con su primera nómina; la Copia
 #   de ronda con Lina; el Barón seca a un patito que no lo miraba; Niebla suena con niebla de verdad) · terraza (Fermín y Lina) · subida
 #   (Rejilla vacía, al sol, con un avión de papel en un charco; Piloto enciende la primera farola de la calle de la imprenta; la plaza de
 #   noche con todos) · apaga (las capas se van) · cartel (RAMIRO LAGOS VOLVERÁ (con alma) · FIN DE LA SEGUNDA TEMPORADA)
 ('AVFIN', .4, [P(4.0, 'cancion'), P(88.0, 'montaje1'),
   L('fermin', 'Hola, Lina.', 'bajito', H, k='hola'),
   L('linaI', '...Hola, Fermín.', 'bajito', {'blush': True}, k='hola2', hold=1.2), P(4.0, 'manos'), P(150.0, 'subida'), P(32.0, 'apaga'), P(16.0, 'cartel')]),
]
def main():
    t, out, dl, lab, rows = 0.0, [], [], [], []
    for name, lead, items in SCENES:
        S = {'A': round(t, 2)}; t += lead
        for it in items:
            if it[0] == 'L':
                _, who, txt, mood, face, hold, gap, k, nombre = it
                if who == 'ramiro': face = {'spy': True, **face}   # su retrato, con la gabardina y la fedora
                d = {'t': round(t, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
                if nombre: d['nombre'] = nombre
                if k: S[k] = round(t, 2)
                w = tw(txt, mood); dl.append(d); rows.append(f'{t:7.2f}  {name:5} {who:10} {txt}')
                if k: S[k + 'E'] = round(t + w + hold, 2)
                t += w + hold + gap
            elif it[0] == 'P':
                if it[2]: S[it[2]] = round(t, 2); rows.append(f'{t:7.2f}  {name:5} · {it[2]} ({it[1]} s)')
                t += it[1]
            elif it[0] == 'M': S[it[1]] = round(t, 2)
            elif it[0] == 'R': lab.append({'t0': round(t + .2, 2), 't1': round(t + .2 + it[4], 2), 'big': it[1], 'small': it[2], 'col': it[3]})
        S['END'] = round(t, 2); out.append((name, S)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   ALTA VOZ · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena AV* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su bocadillo).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    os.makedirs(os.path.join(here, 'src'), exist_ok=True)
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
    for name, S in out: print(f'  {name:6} {S["A"]:8.2f} → {S["END"]:8.2f}  ({(S["END"] - S["A"]):6.1f} s)')
if __name__ == '__main__': main()

"""Las burbujas son eternas · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (CB*.A, CB*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: CBVAS.sirvame es el segundo en que Ramiro dice «Sírvame»; CBVAS.sirvameE, cuando se cierra su caja.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»).
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'central': 19, 'conde': 15}
def tw(txt, mood):
    t, cps = 0.0, CPS.get(mood or 'normal', 22)
    for i, ch in enumerate(txt):
        t += 1 / cps
        if ch == ',': t += .14
        if ch in '.!?' and i + 1 < len(txt) and txt[i + 1] == ' ': t += .3
        if ch == '…': t += .45
    return t
def L(who, txt, mood='normal', face=None, hold=.35, gap=.4, k=None): return ('L', who, txt, mood, face or {}, hold, gap, k)
def P(s, k=None): return ('P', s, k)
def M(k): return ('M', k)
def R(big, small, col='#ffe08a', dur=3.0): return ('R', big, small, col, dur)
H, S_, W_, T_, B_, A_ = {'happy': True}, {'sad': True}, {'wide': True}, {'tired': True}, {'blush': True}, {'angry': True}
F3 = {'fizz': 3}
SCENES = [
 # PRÓLOGO · la bóveda de Don Caudal, donde la Junta duerme presa desde «Las goteras son eternas». En un rincón, bajo un paño,
 #   lo que Caudal custodia del Club de la planta 100: el sifón que lleva sesenta años lleno (el siseo del final de «Vive y deja arder»).
 #   barra: una sombra se levanta del catre y va al rincón · pano: levanta el paño · palanca: el guante en la palanca (PSSHH) · cajon: se va en una burbuja por la rejilla
 ('CBCLB', 1.2, [R('23:00', 'LA BÓVEDA DE DON CAUDAL · MIÉRCOLES 30', '#d8d0b0'), P(3.6, 'sala'),
   L('junta', 'Aguas de Almagre. Mañana, en Nochevieja.', 'lento', {}, k='aguas'), L('junta', 'Ya no les queda nada nuestro.', 'lento', {}, k='nada'),
   L('junta', 'Ni la luz, ni el periódico, ni el teléfono.', 'lento', {}, k='luz'), L('junta', 'Y ahora el agua.', 'lento', {}, k='agua', hold=.8),
   L('junta', 'Nos queda el Club.', 'lento', {}, k='club', hold=.6), P(3.4, 'barra'), P(2.2, 'pano'),
   L('junta', 'Conde. ¿Sigue usted lleno?', 'lento', {}, k='lleno'),
   L('conde', 'Sesenta años, señores.', 'conde', {}, k='sesenta'), L('conde', 'Nadie me ha servido una copa.', 'conde', S_, k='copa', hold=.6),
   L('junta', 'La Junta no bebe.', 'lento', {}, k='nobebe'), L('conde', 'Lo sé.', 'conde', {}, k='lose', hold=.7),
   L('junta', 'Almagre bebe. Agua sin gas.', 'lento', {}, k='singas'), L('conde', '...Qué vulgaridad.', 'conde', A_, k='vulgar', hold=.8),
   L('junta', 'Tráiganoslo. Entero.', 'lento', {}, k='entero'), L('junta', 'Cada uno en su burbuja.', 'lento', {}, k='burbuja', hold=.6),
   L('conde', '¿Y después?', 'conde', {}, k='despues'), L('junta', 'Después le serviremos.', 'lento', {}, k='serviremos', hold=1.0), P(2.2, 'palanca'),
   L('conde', 'Con mucho gusto.', 'conde', H, k='gusto', hold=.9), P(1.8, 'cajon'), P(1.0)]),
 ('CBTTL', 0, [P(12.0)]),
 # ACTO I · Aguas de Almagre: la fiesta del agua propia
 ('CBFIE', .8, [R('12:00', 'PLAZA MAYOR · JUEVES 31 DE DICIEMBRE', '#ffe08a'), P(3.4, 'plaza'),
   L('prospero', 'Luz propia. Periódico propio. Teléfono propio.', 'normal', {}, k='luz'), L('prospero', '¡Y desde hoy, agua propia! Para brindar esta noche.', 'grito', H, k='propia'), P(2.2, 'aplauso'),
   L('tetera', 'Del manantial de la Reserva, por tubería de cobre.', 'tecnico', {}, k='manantial'), L('tetera', 'Ni una gota de Rejilla.', 'tecnico', H, k='gota'),
   L('hortensia', 'El manantial lo cuidan las carpas. Y sale templado: no se hiela.', 'normal', H, k='carpas'), L('severino', 'Doy fe.', 'lento', {'card': True}, k='fe'),
   L('tarifa', 'Vasos, un almadólar. El agua es gratis.', 'normal', H, k='vasos'), P(2.6, 'vaso'),
   L('rosa', '¿Con gas o sin gas, Lagos?', 'bajito', H, k='congas'), L('ramiro', 'Del estanque.', 'tecnico', {}, k='estanque', hold=.5), P(1.2, 'sombrero'),
   L('fermin', 'Sin azúcar. Como dijiste.', 'bajito', B_, k='azucar'), L('lina', '...Gracias, Fermín.', 'bajito', B_, k='gracias', hold=.6), P(2.2, 'barquito'),
   L('pipa', '¡Mi barco va a ser el primero en navegar el agua nueva!', 'prisa', H, k='barco'), L('prospero', '¡Abro la llave!', 'grito', H, k='llave'), P(3.2, 'chorro'), P(2.4, 'vitores')]),
 # el agua con gas: el barquito se hunde, Ramiro se hunde, y llega el Conde
 ('CBGAS', .4, [P(2.6, 'sisea'), L('pipa', '¡Mi barco!', 'grito', W_, k='mibarco'), L('lina', 'Jefe, el agua... ¡tiene gas!', 'prisa', W_, k='gas'), P(1.6, 'salta'), P(2.4, 'glup'),
   L('rosa', '¡Lagos!', 'grito', W_, k='lagos'), P(2.6, 'sacan'),
   L('tetera', 'En agua con gas un pato se hunde.', 'tecnico', {}, k='regla'), L('tetera', 'Las burbujas no sostienen.', 'tecnico', {}, k='sostienen'), L('ramiro', '...Cuac.', 'tecnico', {}, k='cuac', hold=.7), P(2.8, 'conde'),
   L('conde', 'Agua sin gas.', 'conde', {}, k='singas'), L('conde', 'En mi época, eso se les daba a las plantas.', 'conde', {}, k='plantas', hold=.5),
   L('prospero', '¿Y usted quién es?', 'normal', W_, k='quien'),
   L('conde', 'Conde Burbuja. Sifón del Club de Sinergia.', 'conde', {}, k='conde2'), L('conde', 'Desde mil novecientos sesenta y dos.', 'conde', {}, k='1962'),
   L('conde', 'Vengo a animar el agua.', 'conde', H, k='animar', hold=.6), P(2.0, 'palanca'), P(3.0, 'enjambre'), P(1.6, 'plop'),
   L('fermin', '¡Yo no he sido!', 'grito', W_, k='nohesido'), L('pipa', '¡Qué bonita!', 'prisa', H, k='bonita'),
   L('lina', '¡Las burbujas no se pegan a lo mojado!', 'prisa', W_, k='mojado'),
   L('conde', 'Las burbujas de Sinergia no revientan nunca, señorita.', 'conde', {}, k='nunca'), L('conde', 'Son eternas.', 'conde', H, k='eternas', hold=.8),
   L('ramiro', 'A.L.M.A. Queda detenido.', 'tecnico', {}, k='detenido'), P(1.6, 'salta2'), P(2.2, 'splash'), P(1.6, 'glup2'),
   L('conde', 'Esta noche, Almagre. Vengo a por todos.', 'conde', {}, k='noche', hold=.8), P(3.2, 'seva'), P(1.6, 'plof'),
   L('fermin', '...Me gustaba.', 'bajito', S_, k='gustaba', hold=.8), P(1.4)]),
 # la tarde con gas: el río, el estanque y los patitos que ya no flotan
 ('CBTAR', .8, [R('13:30', 'LA RIBERA · EL ESTANQUE', '#ffe08a'), P(2.8, 'rio'),
   L('lola', 'Atención, Almagre: el río, el estanque y hasta el mar tienen gas.', 'prisa', W_, k='atencion'), L('lola', 'No se metan en el agua. Repito: no se metan.', 'prisa', {}, k='nosemetan', hold=.5),
   L('tito', '¡Mis barquitas se hunden!', 'grito', W_, k='barquitas'), P(2.6, 'estanque'), P(2.4, 'patitos'),
   L('patitoKF', '¿Pío?', 'bajito', W_, k='pio'), L('ramiro', 'Hoy, fuera del agua.', 'tecnico', {}, k='fuera', hold=.6), P(2.0, 'saca'),
   L('patitoKF', '...Pío.', 'bajito', S_, k='pio2', hold=.8), P(1.6, 'mira'), L('ramiro', 'Cuac.', 'tecnico', A_, k='cuac', hold=.8),
   L('rosa', 'Ahora sí se ha enfadado.', 'bajito', {}, k='enfadado'), L('lina', '¿Cómo lo sabe?', 'bajito', W_, k='comolosabe'), L('rosa', 'Lo conozco.', 'bajito', H, k='conozco', hold=.9), P(1.6)]),
 # ACTO II · A.L.M.A.: el expediente del Conde y el plan
 ('CBEXP', .8, [R('15:00', 'A.L.M.A. · CON TEJADO NUEVO', '#b8c8ff'), P(3.0, 'gotea'),
   L('clavija', 'He oído las líneas de la Torre.', 'central', {}, k='lineas'), L('clavija', 'Esta noche, con las campanadas, el Gran Sifón sobre la plaza.', 'central', {}, k='nueve'),
   L('clavija', 'Y una palabra: entero.', 'central', W_, k='entero', hold=.6),
   L('beige', 'Expediente de mil novecientos sesenta y dos.', 'normal', {}, k='expediente'), L('beige', 'El sifón del Club de la Junta.', 'normal', {}, k='sifon'),
   L('beige', 'Nadie le ha visto servir una copa.', 'normal', {}, k='copa', hold=.5),
   L('secamanos', 'La Junta no bebe. Es lo único que sé de la Junta.', 'normal', {}, k='nobebe'),
   L('rosa', '¿Para qué nos quiere en burbujas?', 'bajito', {}, k='paraque'), L('clavija', 'Tres mil nuevos empleados, decían.', 'central', S_, k='empleados', hold=.6),
   L('lina', 'Cada uno en su burbuja.', 'normal', {}, k='cadauno'), L('lina', 'Y la burbuja no se pega a lo mojado.', 'normal', {}, k='nosepega'),
   L('ramiro', 'Que se moje el pueblo.', 'tecnico', {}, k='moje', hold=.5),
   L('rosa', 'La fuente nueva. Con la llave a tope moja la plaza entera.', 'bajito', {}, k='fuente'), L('tetera', 'La presión del manantial da para eso y para más.', 'tecnico', H, k='presion', hold=.5), P(1.6, 'lina'),
   L('lina', 'Yo no puedo mojarme, jefe.', 'bajito', S_, k='nopuedo'), L('ramiro', 'Lo sé.', 'tecnico', {}, k='lose', hold=.7),
   L('lina', 'Entonces, si me lleva, alguien tendrá que subir.', 'bajito', {}, k='subir'), L('ramiro', 'Subo yo.', 'tecnico', {}, k='suboyo'),
   L('lina', 'A usted no le coge ninguna burbuja. Está mojado siempre.', 'normal', {}, k='siempre'),
   L('secamanos', 'Para eso estoy yo.', 'normal', H, k='paraeso'), L('secamanos', 'Nunca pensé que me lo pediría, Lagos.', 'normal', {}, k='pediria'), L('ramiro', 'Yo tampoco.', 'tecnico', {}, k='tampoco', hold=.6),
   L('secamanos', 'Ya sabe: solo arranco cuando se dan la vuelta.', 'normal', H, k='vuelta', hold=.5), P(1.4, 'beige'),
   L('beige', 'Sesenta bares. Un sifón se vacía sirviendo.', 'normal', {}, k='bares'), L('beige', 'Y nadie le ha servido nunca.', 'normal', S_, k='nuncaservido', hold=.5),
   L('rosa', '¿Y las burbujas que ya se haya llevado?', 'bajito', {}, k='llevado'), L('beige', 'Sin gas, no sopla. Y lo que no se sopla, baja.', 'normal', {}, k='baja'),
   L('rosa', '¿Y cómo se le quita el gas a un sifón?', 'bajito', {}, k='quita'), P(2.0, 'vaso'), L('ramiro', 'Sirviendo.', 'tecnico', {}, k='sirviendo', hold=1.0), P(2.6, 'aparte'),
   L('rosa', 'Lagos. Si sube ahí arriba, baja.', 'bajito', {}, k='baje'), L('ramiro', 'Soy un pato.', 'tecnico', {}, k='pato'), L('rosa', 'Que no vuela.', 'bajito', {}, k='novuela', hold=.6),
   L('ramiro', '...Bajo.', 'tecnico', {}, k='bajo', hold=1.0), P(1.8)]),
 # los preparativos: la plaza al anochecer, como si nada
 ('CBPRE', .8, [R('23:15', 'PLAZA MAYOR · NOCHEVIEJA', '#ffc8a0'), P(3.0, 'llave'),
   L('prospero', 'Que no se note. Fiesta normal.', 'normal', {}, k='nosenote'), L('severino', 'Doy fe de que estoy nervioso.', 'lento', {'card': True}, k='nervioso'),
   L('beige', 'Toallas. Por orden alfabético: Anselmo, Bruno, Clemencia...', 'normal', {}, k='toallas'), P(2.2, 'punta'),
   L('fermin', 'Te he traído las uvas. Y un chubasquero. Por si acaso.', 'bajito', B_, k='chubasquero'), L('lina', 'No puedo mojarme ni con chubasquero, Fermín.', 'bajito', {}, k='nipuedo'),
   L('fermin', 'Ya... pero es rosa.', 'bajito', B_, k='rosa'), L('lina', '...Dámelo.', 'bajito', B_, k='damelo', hold=.8), P(2.0, 'tetera'),
   L('tetera', 'Llave a tope: cuarenta metros de chorro. Con la mano en la rueda, chef.', 'tecnico', {}, k='cuarenta'), L('rosa', 'Con la mano en la rueda.', 'bajito', {}, k='rueda', hold=.6), P(2.6, 'anochece')]),
 # ACTO III · la noche de las burbujas
 ('CBNOC', .8, [R('23:59', 'PLAZA MAYOR · NOCHEVIEJA', '#b8c8ff'), P(3.2, 'plaza'),
   L('lola', 'Almagre... mirad arriba.', 'bajito', W_, k='arriba'), P(3.6, 'sifon'), P(3.0, 'baja'),
   L('conde', 'Feliz Año Nuevo, Almagre.', 'conde', {}, k='buenas'), L('conde', 'Cada uno a su burbuja, por favor. Es gratis.', 'conde', H, k='gratis', hold=.6), P(1.8, 'palanca'), P(2.6, 'enjambre'),
   L('pipa', '¡Jajaja! ¡Me ha cogido!', 'prisa', H, k='cogido'), L('severino', 'Doy fe de que floto.', 'lento', {'card': True}, k='floto'), L('botones', '¡Planta... burbuja!', 'prisa', W_, k='planta'), P(1.4, 'suben'),
   L('ramiro', '¡Ahora, Rosa!', 'grito', {}, k='ahora'), P(1.2, 'llave'), P(3.0, 'geiser'), P(2.4, 'plops'),
   L('tarifa', '¡Cobro por ducha!', 'grito', H, k='ducha'), L('valeria', '¡Cazorla, tu gorro!', 'prisa', W_, k='gorro'), P(1.6, 'altas'),
   L('conde', '¡Vulgares!', 'conde', A_, k='vulgares', hold=.5), P(2.0, 'sube'),
   L('lina', '¡Jefe! ¡Estoy seca!', 'grito', W_, k='seca'), L('ramiro', 'Barón.', 'tecnico', {}, k='baron'), L('secamanos', '¡Todos de espaldas!', 'grito', {}, k='espaldas'), P(2.4, 'vuelta'), P(3.0, 'sopla'),
   L('rosa', 'Está usted... esponjoso.', 'bajito', H, k='esponjoso'), L('ramiroSeco', 'Cuac.', 'tecnico', {}, k='cuac', hold=.6), P(2.4, 'burbuja'),
   L('rosa', '¡Baje, Lagos!', 'grito', W_, k='baje'), L('ramiroSeco', '¡Bajo!', 'tecnico', {}, k='bajo', hold=.8), P(2.4, 'arriba2'), P(1.0)]),
 # la subida: Almagre desde arriba, casi sin palabras
 ('CBSUB', .6, [P(7.5, 'cielo'), L('pipa', '¡Es como volar!', 'prisa', H, k='volar'), P(2.0, 'ovillo'), L('botones', 'Planta... nube.', 'bajito', W_, k='nube'), P(2.4, 'lina'),
   L('lina', 'Arriba pincho la mía con el paraguas y planeo.', 'normal', {}, k='pincho'), L('lina', 'Usted ocúpese del Conde.', 'normal', {}, k='ocupese'),
   L('ramiroSeco', 'No. Espere abajo del todo.', 'tecnico', {}, k='espere'), L('ramiroSeco', 'Las burbujas van a bajar.', 'tecnico', {}, k='vanabajar'),
   L('lina', '¿Cómo lo sabe?', 'bajito', W_, k='comolosabe'), L('ramiroSeco', 'Porque le voy a pedir una copa.', 'tecnico', {}, k='copa', hold=.9), P(2.0, 'fermin'),
   L('fermin', 'Lina... no mires abajo.', 'bajito', W_, k='nomires'), L('lina', 'Mírame a mí, Fermín.', 'bajito', H, k='mirame', hold=.8), P(4.5, 'red'), P(3.5, 'racimo'), P(1.0)]),
 # LA BANDEJA · la pelea de jefe en la cubierta del Gran Sifón (tres asaltos, manómetro de 60 bares)
 ('CBBAN', .6, [R('ARRIBA', 'EL GRAN SIFÓN · LA BANDEJA', '#b8c8ff'), P(3.0, 'cubierta'),
   L('conde', 'Bienvenido a bordo, Lagos.', 'conde', H, k='bienvenido'), L('conde', 'Primera clase.', 'conde', {}, k='primera', hold=.6),
   L('ramiroSeco', 'A.L.M.A.', 'tecnico', {}, k='alma'), P(2.2, 'cuidado'),
   # asalto 1 · 60 → 45: los chorros lo mojan, rebota en la red, el combo y el monóculo
   P(1.6, 'chorro1'), P(1.0, 'mojado'), P(1.4, 'boing1'), P(1.0, 'boing2'), P(1.2, 'paf'), P(.9, 'zas'), P(.9, 'pum'), P(1.6, 'sombrero'), P(1.2, 'monoculo'),
   L('conde', '¡Mi monóculo!', 'conde', A_, k='mimonoculo', hold=.4), P(1.6, 'chorro2'), P(1.2, 'rueda'), P(1.4, 'siseo1'),
   L('conde', 'Sesenta años sin que nadie me tocara la palanca.', 'conde', F3, k='nadie'), L('conde', 'Y viene un pato.', 'conde', A_, k='pato', hold=.5),
   # asalto 2 · 45 → 30: la burbuja escudo, la lluvia de burbujas, la nave que se escora, la patada voladora
   P(1.6, 'escudo'), P(1.2, 'rebote1'), P(1.0, 'rebote2'), L('lina', '¡Jefe! ¡Está mojado! ¡Sacúdase!', 'grito', W_, k='sacudase'), P(2.0, 'sacude'), P(1.2, 'ploc'),
   P(2.4, 'lluvia'), P(1.6, 'ciego'), P(1.4, 'chof'), P(1.8, 'abanico'),
   P(1.6, 'furia'), P(1.6, 'barrido1'), P(1.4, 'barrido2'), P(1.8, 'escora'), L('fermin', '¡Yo no he sidoooo!', 'grito', W_, k='fermin'), P(1.8, 'resbala'),
   P(1.6, 'levanta'), P(1.4, 'pincha'), P(1.6, 'cae'), P(1.2, 'boing3'), P(1.4, 'kapow'), P(1.2, 'siseo2'),
   # asalto 3 · 30 → 20: los caños de la nave, el giro de gabardina, la burbuja devuelta, el segundo combo
   L('conde', 'Treinta bares, Lagos. Suficientes para un pato.', 'conde', F3, k='treinta', hold=.4), P(1.8, 'doble'), P(1.6, 'giro'), P(1.6, 'bola'), P(1.2, 'malla'),
   L('conde', '¡Mi malla!', 'conde', W_, k='mimalla', hold=.4), P(2.4, 'combo2'), P(1.2, 'siseo3'),
   # el momento más bajo: la palanca de toda la nave
   L('conde', 'Sesenta años.', 'conde', A_, k='sesenta'), L('conde', '¡SESENTA!', 'grito', A_, k='grito', hold=.4), P(2.0, 'palanca'), P(2.6, 'granchorro'), P(2.0, 'colgado'), P(5.0, 'continue'), P(1.0)]),
 # UN VASO · el Conde sirve por primera vez
 ('CBVAS', .4, [P(3.0, 'trepa'), P(2.6, 'saca'), P(2.6, 'camina'),
   L('conde', '¿Qué hace?', 'conde', W_, k='quehace'), L('ramiro', 'Un vaso. Con gas.', 'tecnico', {}, k='unvaso', hold=.9),
   L('conde', '...¿Cómo dice?', 'conde', W_, k='comodice'), L('ramiro', 'Sírvame.', 'tecnico', {}, k='sirvame', hold=1.4), P(2.6, 'tiemblan'), P(2.0, 'sirve'), P(3.6, 'rebosa'), P(2.4, 'singas'), P(2.0, 'bebe'),
   L('ramiro', '...Cuac.', 'tecnico', {}, k='cuac', hold=.8), L('lina', 'Dice que está buena.', 'normal', H, k='buena'),
   L('conde', 'Sesenta años esperando a que alguien dijera eso.', 'conde', S_, k='esperando', hold=1.0), P(3.0, 'bajan'),
   L('titular', '¡Nos quedamos sin gas!', 'movil', W_, k='singas2'), L('portada', 'Otra vez el coche vacío.', 'movil', S_, k='vacio', hold=.6), P(2.4, 'desciende'), P(1.0)]),
 # LA BAJADA · la playa al amanecer
 ('CBBAJ', .8, [R('7:40', 'LA PLAYA · 1 DE ENERO', '#ffd8a0'), P(3.4, 'playa'), P(2.6, 'planea'), P(2.0, 'pincha1'),
   L('fermin', '¡Yo no he sido!', 'grito', W_, k='nohesido'), L('lina', 'Ya lo sé.', 'bajito', H, k='yalose'), P(1.4, 'pincha2'), P(1.2, 'pincha3'),
   L('severino', 'Doy fe de que he bajado.', 'lento', {'card': True}, k='bajado'), P(1.6, 'pincha4'),
   L('lina', 'Escudo, gancho, bote, paracaídas...', 'normal', {}, k='escudo'), L('lina', 'Y aguja.', 'normal', H, k='aguja', hold=.6), P(2.6, 'resbala'), P(2.0, 'flota'),
   L('conde', '...Floto.', 'conde', W_, k='floto', hold=.8), L('ramiro', 'Sin gas se flota mejor.', 'tecnico', {}, k='mejor', hold=.6),
   L('conde', 'Sesenta años creyendo que el gas me sostenía.', 'conde', S_, k='sostenia', hold=.8), P(2.2, 'rosa'),
   L('rosa', '¿Ha bajado, Lagos?', 'bajito', {}, k='habajado'), L('ramiro', 'He bajado.', 'tecnico', {}, k='hebajado', hold=.6),
   L('ramiro', '¿Nunca vio reventar una burbuja, Conde?', 'tecnico', {}, k='nuncavio'), L('conde', 'Nunca había servido ninguna.', 'conde', S_, k='ninguna'),
   L('conde', '...Son preciosas cuando revientan.', 'conde', H, k='preciosas', hold=.9),
   L('ramiro', 'En Almagre, al que nadie sirve, se le sirve.', 'tecnico', {}, k='sesirve', hold=1.0), P(2.0)]),
 # LA CUARTA SILLA
 ('CBSIL', .6, [P(2.6, 'sentados'), L('ramiro', 'Sesenta años en su bar.', 'tecnico', {}, k='subar'), L('ramiro', '¿Quién es la Junta, Conde?', 'tecnico', {}, k='quienes', hold=.8),
   L('conde', 'Tres sombras. No beben, no comen, no duermen.', 'conde', {}, k='tres'), L('ramiro', '¿Y?', 'tecnico', {}, k='y'),
   L('conde', 'Y una cuarta silla. Vacía.', 'conde', {}, k='silla'), L('conde', 'La limpian cada mañana.', 'conde', {}, k='limpian', hold=.8),
   L('ramiro', '¿Para quién?', 'tecnico', {}, k='paraquien'), L('conde', 'Eso, Lagos, nunca lo dijeron delante del sifón.', 'conde', {}, k='delante'),
   L('conde', 'Pero el día que se siente alguien, pedirá con gas.', 'conde', {}, k='pedira', hold=1.2), P(2.4, 'mar')]),
 # EPÍLOGO · la fuente con dos caños
 ('CBEPI', .8, [R('12:00', 'PLAZA MAYOR · DOMINGO 10 DE ENERO', '#ffe08a'), P(3.4, 'cola'), L('pipa', '¡Otro!', 'prisa', H, k='otro'), L('conde', 'Con mucho gusto.', 'conde', H, k='gusto'), P(1.8, 'sirve'),
   L('conde', 'Doce bares. Un sifón que sirve nunca se llena del todo.', 'conde', H, k='doce', hold=.6), P(2.0, 'barquito'),
   L('fermin', '¿Y si pruebo... con gas?', 'bajito', W_, k='pruebo'), P(2.0, 'burbuja'), L('fermin', 'Perdón.', 'bajito', B_, k='perdon'), L('severino', 'Doy fe.', 'lento', {'card': True}, k='fe', hold=.5),
   L('rosa', '¿Con gas o sin gas, Lagos?', 'bajito', H, k='congas'), L('ramiro', 'Del estanque.', 'tecnico', {}, k='estanque'), L('rosa', 'Qué pesado.', 'bajito', H, k='pesado', hold=.6), P(2.6, 'sube'),
   L('pipa', '¡Ooooh!', 'prisa', H, k='ooh'), P(2.6, 'revienta'), P(2.0, 'sonrie')]),
 # LA JUNTA · la bóveda (las tres sombras, presas) y el Club, donde alguien limpia la cuarta silla:
 #   pausa: el corte al Club, vacío, el rincón de la barra sin sifón · limpien: un foco sobre la cuarta silla · cajon: un cajón se cierra
 ('CBJUN', .8, [L('junta', 'El Conde se queda en Almagre.', 'lento', k='queda'), L('junta', 'Sin gas.', 'lento', k='singas', hold=.6), L('junta', '...Nos hemos quedado sin bar.', 'lento', k='sinbar', hold=1.0), P(2.2, 'pausa'),
   L('junta', 'Limpien la cuarta silla.', 'lento', k='limpien', hold=.8), L('junta', '¿Viene?', 'lento', k='viene'), L('junta', 'Viene.', 'lento', k='viene2', hold=1.2), P(1.8, 'cajon'), P(1.0)]),
 ('CBCAR', 0, [P(16.0)]),
]
def main():
    t, out, dl, lab, rows = 0.0, [], [], [], []
    for name, lead, items in SCENES:
        S = {'A': round(t, 2)}; t += lead
        for it in items:
            if it[0] == 'L':
                _, who, txt, mood, face, hold, gap, k = it; d = {'t': round(t, 2), 'who': who, 'mood': mood, 'txt': txt, 'face': face, 'hold': hold}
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
          '   LAS BURBUJAS SON ETERNAS · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena CB* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

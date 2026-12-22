"""Fuera de cámara · EL GUION HABLADO Y SUS TIEMPOS → src/07_dialogos.js (todo cuelga de estas marcas).
uso: python dialogos.py [--calla]
L(quién, texto, ánimo, cara, hold, gap, k): una línea; k la nombra (marca k al empezar y kE al cerrarse).
P(segundos, 'marca'): pausa · M('marca') · R(grande, pequeño, color, dura): rótulo de hora.
Quien habla fuera de plano se nota solo: su bocadillo apunta al borde (POS, en las escenas)."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 28, 'normal': 21, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 24, 'triste': 13, 'pensar': 15, 'sueno': 11, 'agotado': 7, 'megafonia': 14, 'copia': 12, 'fuego': 17, 'movil': 26, 'central': 19}
def tw(txt, mood):
    t, cps = 0.0, CPS.get(mood or 'normal', 21)
    for i, ch in enumerate(txt):
        t += 1 / cps
        if ch == ',': t += .14
        if ch in '.!?' and i + 1 < len(txt) and txt[i + 1] == ' ': t += .3
    return t
def L(who, txt, mood='normal', face=None, hold=.55, gap=.35, k=None, nombre=None): return ('L', who, txt, mood, face or {}, hold, gap, k, nombre)
def P(s, k=None): return ('P', s, k)
def M(k): return ('M', k)
def R(big, small, col='#ffe08a', dur=3.0): return ('R', big, small, col, dur)
H, S_, W_, A_ = {'happy': True}, {'sad': True}, {'wide': True}, {'angry': True}
CP, PR, PIL = {'spy': True, 'shades': True}, {'sash': True}, {'azul': True}
PILOTO, PELI, TODOS = {'es': 'Piloto', 'en': 'Pilot'}, {'es': 'LA PELÍCULA', 'en': 'THE MOVIE'}, {'es': 'Todo Almagre', 'en': 'All of Almagre'}
def pi(t, m='normal', f=None, k=None, **o): return L('pipa', t, m, f, k=k, **o)
def ti(t, m='bajito', f=None, k=None, **o): return L('tito', t, m, f, k=k, **o)
def ra(t, m='bajito', f=None, k=None, **o): return L('ramiro', t, m, f, k=k, **o)
def ro(t, m='normal', f=None, k=None, **o): return L('rosa', t, m, f, k=k, **o)
def se(t, m='tecnico', f=None, k=None, **o): return L('severino', t, m, f, k=k, **o)
def be(t, m='normal', f=None, k=None, **o): return L('beige', t, m, f, k=k, **o)
def fe(t, m='bajito', f=None, k=None, **o): return L('fermin', t, m, f, k=k, **o)
def li(t, m='normal', f=None, k=None, **o): return L('lina', t, m, f, k=k, **o)
def pa(t, m='normal', f=None, k=None, **o): return L('paz', t, m, f, k=k, **o)
def te(t, m='normal', f=None, k=None, **o): return L('teo', t, m, f, k=k, **o)
def va(t, m='normal', f=None, k=None, **o): return L('valeria', t, m, f, k=k, **o)
def pr(t, m='normal', f=None, k=None, **o): return L('prospero', t, m, {**PR, **(f or {})}, k=k, **o)
def bru(t, m='normal', f=None, k=None, **o): return L('bruno', t, m, f, k=k, **o)
def co(t, m='copia', f=None, k=None, **o): return L('copia', t, m, f or CP, k=k, **o)
def fu(t, m='fuego', f=None, k=None, **o): return L('octavo', t, m, f or {}, k=k, nombre=PILOTO, **o)
def sk(t, m='normal', f=None, k=None, **o): return L('ski', t, m, f, k=k, **o)
def gr(t, m='tecnico', f=None, k=None, **o): return L('grimr', t, m, f, k=k, **o)
def pl(t, m='tecnico', f=None, k=None, **o): return L('pliego', t, m, f, k=k, **o)
def mo(t, m='grito', k=None, **o): return L('peliFC', t, m, {}, k=k, nombre=PELI, **o)
def to(t, m='grito', k=None, **o): return L('todosFC', t, m, {}, k=k, nombre=TODOS, **o)
DIA, NOC, TAR = '#ffe08a', '#9fd3ff', '#ffb48a'
SCENES = [
 # ---------- 0 · EL CINE. negro: dos BUM · caras: el público · pantalla: los cuatro héroes miran fuera del cuadro · izq / arriba: cambian de lado ·
 #   cartel: PARTE 1 DE 6 · luz: se encienden · sube: Pipa a la butaca · cae
 ('FCCIN', .6, [P(1.6, 'bum1'), P(1.9, 'bum2'), P(2.6, 'caras'),
   mo('¡Ha destruido... el MUNDO!', k='mundo'), P(.5, 'bum3'), mo('¿¡Habéis VISTO eso!?', k='visto'), P(.5),
   pi('...No.', 'bajito', k='no', hold=.9), P(1.1, 'pantalla'),
   mo('¡Es lo más increíble que ha pasado NUNCA!', k='nunca'), pi('¿El qué?', k='elque'), P(.5, 'izq'),
   mo('¡Y ahora hay OTRO!', k='otro'), pi('¿Otro qué?', k='otroque'), P(.6, 'vuelve'),
   pr('No lo sé, hija. Ha sido fuera de cámara.', 'bajito', k='fuera'), P(.3, 'arriba'),
   mo('¡CUIDADO! ¡Ahí arriba!', k='cuidado'), P(1.7, 'todos'), P(1.0, 'bum4'),
   se('Cuatro horas y doce minutos. No ha pasado nada.', k='horas'), se('...Doy fe.', k='fe', hold=.7), P(2.6, 'cartel'), P(1.5, 'luz'),
   ro('¿Le ha gustado, Lagos?', k='gustado'), ra('...No he visto nada.', k='nadavisto'), ro('Lleva puestas las gafas de sol.', k='gafas'), ra('...Ah.', k='ah', hold=.8), P(.5, 'sube'),
   pi('¡Esto es una ESTAFA!', 'grito', A_, k='estafa'), pi('¡Todo lo bueno pasa donde no se ve!', 'prisa', A_, k='bueno'), ti('La música, bien.', k='musica'), P(.2),
   pi('¡Pues se acabó! ¡El especial de Navidad de Almagre lo hago YO!', 'prisa', A_, k='especial'),
   pi('¡Y en MI película no va a haber NADA...!', 'grito', W_, k='nada', gap=.6), pi('¡...FUERA DE CÁMARA!', 'grito', W_, k='decamara', hold=.25, gap=.1), P(2.7, 'cae'),
   pi('Estoy bien.', 'bajito', k='bien', hold=1.0), P(.7)]),
 # ---------- 1 · TÍTULO
 ('FCTIT', 0, [P(11.5, 'titulo')]),
 # ---------- 2 · TOMA 1. rueda: general del rodaje · bola: Tito cuelga la bola · claqueta · accion: la lata · va: Ramiro sale · cruje · cae ·
 #   rodando: una bola cruza · torre · luz: se enciende el árbol · vuelve
 ('FCT1', .6, [R('10:00', 'VIERNES, 24 DE DICIEMBRE · PLAZA MAYOR', DIA, 3.4), P(4.2, 'rueda'),
   pi('Hoy se rueda. Esta noche, en la cena, se ve.', k='hoy'), pi('Y solo hay una regla: ¡NADA fuera de cámara!', 'grito', A_, k='regla'), se('Consta.', k='consta'),
   pi('Yo miro por aquí. Una directora solo mira el encuadre.', k='canuto'), bru('¿Y si pasa algo al lado?', k='lado'), pi('Al lado no hay película.', k='nohay', hold=.8), P(1.6, 'bola'),
   pi('Tito, ¿qué es eso?', k='eso'), ti('Una bola.', k='unabola'), pi('¿Para qué?', k='paraque'), ti('...Queda bonito.', f=H, k='bonito', hold=.8),
   pi('Vale. Lagos: usted mira a cámara y dice «Feliz Navidad».', k='mira'), pi('Solo eso.', k='solo'), ra('...Solo eso.', k='soloeso', hold=.7),
   P(1.4, 'claqueta'), pi('¡Acción!', 'grito', k='accion', gap=.1), P(2.6, 'lata'),
   ra('...Cuac.', k='cuac', hold=.7), pi('Con palabras.', k='palabras'), ra('...Lagos. Ramiro Lagos.', k='lagos'), pi('¡Eso ya lo sabemos! «Feliz...»', 'prisa', k='feliz'), P(.8),
   ra('Fe...', k='fe1', hold=.8), P(1.3, 'cruje'), ra('Fe...', k='fe2', hold=.4), P(.5, 'cruje2'), ra('...Un momento.', k='momento'), P(2.3, 'va'),
   fe('¡Aaah! ¡Agente! ¡Se MUEVE!', 'prisa', k='mueve'), P(1.2, 'cae'), P(3.4, 'silencio'),
   pi('¿Esto se está grabando?', 'bajito', k='grabando'), ti('El árbol, sí.', k='arbol'), P(1.2, 'torre'),
   li('Un poco más arriba. ...Más. ...¡Ahí!', k='masarriba'), P(3.4, 'luz'), pi('¡Hala! ¿Eso quién lo ha encendido?', 'normal', W_, k='quien'), bru('Nadie.', k='nadie'), P(2.2, 'vuelve'),
   ra('...Sigo.', k='sigo', hold=.7), pi('¿¡Qué ha PASADO!?', 'grito', W_, k='pasado'), P(.7), ra('Nada.', k='nada', hold=1.0), P(.7),
   se('Han pasado cosas. No constan.', k='noconstan', hold=.7), pi('¡CORTEN!', 'grito', A_, k='corten', gap=.1), P(1.1, 'corte')]),
 # ---------- 3 · TOMA 2. persigue: cruzan y salen · golpe1..3 · ventisca · a, b, c: el naranja vuelve a saltos · fuum · vuelven
 ('FCT2', .4, [R('12:30', 'BRASA Y BRUMA · LA COCINA', DIA, 3.0), P(3.6, 'rueda'),
   pi('Toma dos: la persecución. Doctor Beige, usted hace de malo.', k='malo'), be('¿Por méritos?', k='meritos'), pi('Por orden alfabético.', k='orden'), be('...Es justo.', k='justo', hold=.7),
   te('¿Y nosotros?', k='nosotros'), pi('Miráis. Con cara de que pasa algo.', k='mirais'), ro('¿Y pasa algo?', k='pasaalgo'), pi('¡Claro que pasa! ¡Para eso se GRABA!', 'prisa', A_, k='claro'), P(.9, 'bola'),
   pi('Otra bola.', k='otrabola'), ti('Queda bonito.', f=H, k='bonito', hold=.7), P(1.2, 'claqueta'), pi('¡Acción!', 'grito', k='accion', gap=.1), P(1.4, 'lata'),
   be('¡Nunca me cogerá, Lagos! ¡Tengo... tengo un FORMULARIO!', 'prisa', k='nunca', hold=.3), P(1.8, 'persigue'), P(1.3, 'golpe1'), te('Uf.', k='uf'), P(1.0, 'golpe2'), ro('Ay.', k='ay'), P(1.5, 'golpe3'), te('¡Por los pelos!', 'prisa', k='pelos'),
   pi('¿Qué? ¿¡QUÉ ha sido!?', 'prisa', W_, k='quehasido'), te('¡Que ha saltado por encima, y el otro le ha tirado el...!', 'prisa', k='saltado', hold=.1, gap=.05), pi('¡NO ME LO CONTÉIS! ¡Que se VEA!', 'grito', A_, k='nocontar'), P(2.6, 'ventisca'),
   te('...La trampilla.', 'bajito', k='trampilla'), ro('El horno.', 'bajito', k='horno'), te('...Piloto.', 'bajito', k='piloto', hold=.8), P(1.8, 'frio'),
   be('¡No! ¡Eso NO! ¡Eso está ORDENADO!', 'grito', k='ordenado'), P(4.2, 'callan'), P(1.5, 'a'), P(1.4, 'b'), P(1.4, 'c'), P(2.6, 'fuum'), ro('Ya está.', 'bajito', H, k='yaesta', hold=.7), P(2.6, 'vuelven'),
   pi('¿¡Qué ha PASADO!?', 'grito', W_, k='pasado'), P(.5), ra('Nada.', k='nada', hold=.8), be('...Nada.', 'bajito', k='nada2', hold=.8), pi('¿¡Y quién ha GANADO!?', 'grito', A_, k='ganado'), P(.6), be('...La calefacción.', 'bajito', k='calef', hold=.8), pi('¡CORTEN!', 'grito', A_, k='corten', gap=.1), P(1.0, 'corte')]),
 # ---------- 4 · TOMA 3. telefono · salen · vacia: dos tazas · vuelven
 ('FCT3', .4, [R('17:00', 'BRASA Y BRUMA · EL COMEDOR', TAR, 3.0), P(3.6, 'rueda'),
   pi('Toma tres: la escena de amor.', k='amor'), ro('¿La qué?', k='laque'), ra('...¿La qué?', k='laque2'), pi('Os sentáis y decís cosas bonitas.', k='cosas'), bru('Puaj.', k='puaj'), se('Consta el «puaj».', k='consta', hold=.7), P(.9, 'claqueta'), pi('¡Acción!', 'grito', k='accion', gap=.1), P(3.2, 'lata'),
   ro('Diga algo, Lagos. Que está grabando.', 'bajito', k='diga'), P(1.0), ra('...Algo.', k='algo', hold=.8), ro('Muy bonito.', 'bajito', H, k='muybonito', hold=.8), P(1.0),
   ra('El café. ...Está.', k='cafe'), ro('Está, sí.', 'bajito', H, k='estasi', hold=.7), pi('¡Más BONITO!', 'bajito', A_, k='masbonito'), P(.8),
   ra('Rosa.', k='rosa'), ro('Dígame.', 'bajito', k='digame'), P(.5), ra('Esta noche...', k='noche1', hold=.2, gap=.05), ro('Esta noche...', 'bajito', k='noche2', hold=.5), P(.7), ro('Usted primero.', 'bajito', k='primero'), ra('...Usted.', k='usted', hold=.5), P(.7), P(2.3, 'telefono'),
   ro('Voy yo.', k='voy'), ra('...Un momento.', k='momento'), P(2.0, 'salen'), P(4.6, 'vacia'),
   ro('Mjm... mjm...', 'bajito', k='mjm'), ra('... ...', k='puntos'), pi('¿Qué dicen?', 'bajito', k='dicen'), ti('No se oye.', k='nooye'), bru('Seguro que algo bonito.', 'bajito', k='seguro'), pi('¿¡EL QUÉ!?', 'grito', W_, k='elque'), P(2.4, 'humo'), P(2.4, 'vuelven'),
   ra('¿Quién era?', k='quienera'), ro('Nadie. ¿Y usted?', k='nadie'), ra('...Nada.', k='nada', hold=.9), P(.7), pi('¿¡Y lo BONITO!?', 'grito', A_, k='ylobonito'), ro('Ya está dicho.', 'normal', H, k='dicho'), pi('¿¡CUÁNDO!?', 'grito', W_, k='cuando', hold=.7), pi('¡CORTEN!', 'grito', A_, k='corten', gap=.1), P(1.0, 'corte')]),
 # ---------- 5 · TOMA 4. plof ×3 · va · cabra · vuelve
 ('FCT4', .4, [R('19:00', 'EL ESTANQUE', TAR, 3.0), P(4.4, 'rueda'),
   pi('Toma cuatro: el héroe piensa. ¡Que se le NOTE!', k='piensa'), P(2.6, 'nota'), se('¿Se le nota?', k='selenota'), pi('...No.', 'bajito', k='no', hold=.7), P(.6), pi('¿En qué piensa, Lagos?', k='enque'), ra('En el caso.', k='caso'), pi('¿Qué caso?', k='quecaso'), P(1.4),
   ra('...Que no falte nadie.', k='falte', hold=1.6), P(2.0, 'calla'), P(.9, 'plof1'), P(.9, 'plof2'), P(1.7, 'plof3'), ra('...Un momento.', k='momento'), P(2.4, 'va'),
   sk('¡FRÍO! ¡Frío, frío, frío!', 'prisa', W_, k='frio'), gr('Hielo. Cero grados.', k='hielo'), gr('Se anota.', k='anota', hold=.6), P(1.6, 'cabra'), pi('¿Esa cabra estaba en el guion?', 'normal', W_, k='guion'), ti('No.', k='no2'), se('No consta.', k='noconsta'), bru('¡Mi MICRÓFONO!', 'grito', W_, k='micro'), P(2.2, 'vuelve'),
   pi('¿Quién era?', k='quien'), ra('Nadie.', k='nadie', hold=.8), sk('¡TE HE OÍDO!', 'grito', A_, k='oido', hold=.8), P(.7), pi('Corten. ...Corten, corten, corten.', 'triste', S_, k='corten', gap=.1), P(1.0, 'corte')]),
 # ---------- 6 · TOMA 5. accion → la plaza vacía · suelta el megáfono · se va
 ('FCT5', .4, [R('20:30', 'PLAZA MAYOR', NOC, 3.0), P(4.0, 'rueda'), pi('Toma cinco. El gran final.', k='cinco'), pi('¡Todos contra el malo! ¡TODOS! ¡Acción!', 'grito', k='accion', gap=.1), P(4.6, 'lata'),
   pi('...¿Y los demás?', k='demas'), P(1.6), pi('¿Dónde está todo el mundo?', k='mundo'), P(.8), ra('...Fuera.', k='fuera', hold=.7), pi('¿Fuera de dónde?', k='donde'), P(1.0), ra('...De cámara.', k='decamara', hold=1.2), P(2.4, 'corte'),
   pi('Un árbol. Una mesa sin nadie. Una cabra.', 'triste', S_, k='lista'), P(.6), pi('Todo un día... y no tengo NADA.', 'triste', S_, k='notengo', hold=.9), P(1.2),
   ra('...Nada no es poco.', k='poco', hold=1.3), P(1.6, 'suelta'), P(4.6, 'sevan'), pa('¿Se ha ido ya la niña?', 'bajito', k='ida'), ra('...Sí.', k='si'), pa('¡Pues venga, mijos! ¡Esas SILLAS!', 'prisa', H, k='sillas', hold=.7), P(1.8, 'todos')]),
 # ---------- 7 · LA CASITA. p1..p4: lo que se proyecta · lupa · zoom
 ('FCCAS', .5, [R('21:00', 'CASA DE TITO', NOC, 3.0), P(3.8, 'entra'), pi('Un árbol.', 'triste', S_, k='p1'), P(1.4), pi('Dos que miran a un lado.', 'triste', S_, k='p2'), P(1.0), pi('Una mesa.', 'triste', S_, k='p3'), P(1.0), pi('Una cabra.', 'triste', S_, k='p4'), ti('La cabra está bien.', k='cabra', hold=.8), P(.8),
   pi('Los del cine, por lo menos, llevaban capa.', 'triste', S_, k='capa'), P(1.2), ti('¿Qué querías que saliera?', k='querias'), pi('¡Todo! ¡Lo que pasa! ¡Lo BUENO!', 'prisa', k='todo'), P(.5), pi('Y cada vez que pasaba algo... pasaba al lado.', 'triste', S_, k='allado', hold=1.0), P(2.2, 'silencio'),
   ti('Al lado hay una bola.', k='bola', hold=.8), pi('¿Qué?', k='que'), ti('Dijiste que nada fuera de cámara.', k='dijiste'), ti('...Así que puse una bola.', k='puse', hold=1.0), P(1.0),
   pi('Tito. Las bolas son para que quede bonito.', k='quede'), ti('Es que queda bonito porque sale todo.', k='saletodo', f=H, hold=1.0), P(2.8, 'lupa'), pi('¿Qué hay... dentro?', 'bajito', W_, k='dentro'), ti('Lo de fuera.', f=H, k='fuera', hold=1.2), P(4.6, 'zoom')]),
 # ---------- 8 · EL OTRO LADO
 #   O1: arriba: Fermín en la escalera · resbala · cae · nieve: salen de la nieve · suben · pone · brilla
 ('FCO1', .2, [P(2.4, 'arriba'), fe('No... no llego.', k='nollego'), li('¡Yo sujeto! ...Pero peso poco.', k='sujeto'), P(1.2, 'cruje'), fe('¡Aaah! ¡Agente! ¡Se MUEVE!', 'prisa', k='mueve'), P(1.5, 'cae'), P(2.6, 'nieve'),
   fe('Perdone, agente. ...No puedo.', 'triste', k='perdone'), fe('Tiemblo.', 'triste', k='tiemblo', hold=1.0), P(1.2), ra('...Las estrellas también.', k='estrellas', hold=1.4), P(1.4), fe('...¿Sí?', k='desi', hold=.7), P(3.4, 'suben'), li('Un poco más arriba. ...Más. ...¡Ahí!', k='masarriba'), P(3.6, 'brilla'),
   li('¡Mirad cómo titila!', f=H, k='titila'), fe('Es... es porque tiemblo.', k='porque', hold=1.0), ra('...Pues no pare.', k='nopare', hold=1.2), P(2.4, 'mira'), fe('¿Y si preguntan?', k='preguntan'), ra('Nada.', k='nada', hold=1.0), P(2.2, 'sale')]),
 #   O2: abre: la ventisca · tapa: Ramiro contra la trampilla · a…z: el archivo
 ('FCO2', .2, [P(2.2, 'abre'), fu('Hace... hace mucho frío.', k='friofuego'), P(1.8, 'tapa'), ra('...Papel.', k='papel'), be('¿Papel? No tengo pa...', k='tengo', hold=.2), P(1.0, 'mira'), be('¡No! ¡Eso NO! ¡Eso está ORDENADO!', 'grito', k='ordenado'), P(1.0),
   fu('No pasa nada, doctor.', 'triste', PIL, k='nopasa'), fu('...Ya encenderán otro.', 'triste', PIL, k='otro', hold=1.2), P(2.4, 'duda'), be('...La A.', 'bajito', k='la', hold=.6), P(1.5, 'a'), be('La B. La C.', 'bajito', k='lb', hold=.5), P(1.4, 'b'), be('¡La F! ¡La G! ¡La JOTA!', 'prisa', k='lj', hold=.3), P(1.3, 'c'),
   P(.6), be('...La M.', 'bajito', k='lm', hold=.8), P(1.8, 'eme'), be('Esta no. ...Es de «mamá».', 'triste', S_, k='mama', hold=1.0), P(.7), be('¡Y la ZETA!', 'grito', k='lz', hold=.2), P(3.0, 'fuum'), fu('¡HALA! ¡Estoy ENORME!', 'grito', {}, k='enorme'), P(.8),
   be('Estaba ordenado.', 'bajito', k='estaba', hold=.7), ra('Ahora está caliente.', k='caliente', hold=1.0), P(.9), be('...Que no conste.', 'bajito', k='conste'), ra('¿El qué?', k='elque', hold=.7), be('...Nada.', 'bajito', H, k='nada', hold=1.2), P(1.6, 'sale')]),
 #   O4: cae1..3 · anuncio · silla
 ('FCO4', .2, [P(1.0, 'cae1'), P(1.0, 'cae2'), P(1.8, 'cae3'), sk('¡FRÍO! ¡Frío, frío, frío!', 'prisa', W_, k='frio'), gr('Hielo. Cero grados.', k='hielo'), P(1.6, 'llega'), sk('...Pato.', k='pato'), ra('Mercenario.', k='merc', hold=.7), gr('Peligro. Máximo.', k='peligro'), ra('Buenas noches.', k='buenas', hold=.7), P(1.5, 'anuncio'),
   sk('He visto tu anuncio. «Se busca autónomo. Nochebuena. Sentarse.»', k='leo'), sk('¿A quién hay que retirar?', k='retirar'), ra('A nadie.', k='anadie'), sk('¿Y qué hay que hacer?', k='hacer'), ra('...Sentarse.', k='sentarse', hold=.9), P(1.0), sk('¿Dónde está la trampa?', 'bajito', k='trampa'), ra('En la silla.', k='enlasilla'), sk('¿Qué silla?', k='quesilla'), ra('La tuya. Lleva un año guardada.', k='tuya', hold=1.2), P(1.4, 'silla'),
   sk('¿Un año? Para mí fue el martes.', k='martes'), P(1.0), sk('¿Y no se ha sentado... nadie?', 'bajito', k='nadie'), ra('Doña Paz no deja.', k='nodeja', hold=1.2), P(1.9, 'calla'), gr('Te tiembla la mandíbula.', k='mandibula'), sk('Es el FRÍO.', 'prisa', A_, k='esfrio', hold=.7), P(.8), sk('¿Llevo algo?', 'bajito', k='llevo'), ra('Nada.', k='nada', hold=1.0), P(1.0), ra('...¿Y la cabra?', k='ylacabra', hold=.8), P(2.2, 'sale')]),
 #   O5: la quinta bola: dos
 ('FCO5', .2, [P(3.2, 'bola'), pi('En esta solo hay dos.', 'bajito', k='dos'), P(.5), pi('¿Quiénes son?', 'bajito', k='quienes'), P(1.0), ti('Nosotros.', k='nosotros', hold=1.3), P(1.8, 'calla'), pi('No salimos en ninguna toma.', 'bajito', k='ninguna'), ti('Tú estabas mirando.', k='mirando'), ti('Y yo nunca salgo. Soy la cámara.', k='camara', hold=1.3), P(2.2, 'mira'),
   pi('...¿Y la tres? Falta la tres.', k='tres'), ti('La tres hay que verla con gente.', k='gente'), pi('¿Por qué?', k='porque'), ti('...Porque lloré.', f=S_, k='llore', hold=1.2), P(1.6, 'campanas'), P(1.4), pi('¡La CENA! ¡Tito, coge el proyector!', 'prisa', W_, k='cena'), P(1.8, 'corren')]),
 # ---------- 9 · LA MESA. recorre: la mesa entera a oscuras · silla: SKI · pipa: llega · cine: la sábana · r1, r2, r4: las bolas · tres: las dos mitades · quieto
 ('FCMES', .5, [R('22:00', 'LA NOCHE DE LAS VELAS', NOC, 3.6), P(8.0, 'recorre'), pa('Nadie enciende nada hasta que estemos todos.', k='enciende'), P(2.4, 'ski'), sk('...Es la misma.', 'bajito', k='misma', hold=.8), pa('Siéntese, mijo, que se enfría.', k='sientese'), sk('¿Cuánto cuesta?', 'bajito', k='cuesta'), to('¡NADA!', k='nadatodos', hold=.8), P(1.0),
   se('Faltan dos. Rosa Mijares y Ramiro Lagos.', k='faltan'), pr('Pues son los que más hacen falta.', k='hacen', hold=.7), P(.8, 'llega'), pi('¡ESPERAD! ¡Ya tengo película!', 'grito', W_, k='esperad'), va('¿Y qué pasa en ella?', k='quepasa'), pi('Nada. ...Pero mirad la BOLA.', k='labola', hold=.7), P(3.4, 'cine'),
   P(3.4, 'r1'), li('¡Esa soy yo!', 'prisa', H, k='esa'), fe('...No se lo digáis a nadie.', k='nodigais'), va('Fermín. Lo está viendo todo el pueblo.', k='pueblo', hold=.7), P(3.2, 'r2'), te('¿Tu archivo, Beige? ¿ENTERO?', 'normal', k='archivo'), be('Era... papel.', 'bajito', k='erapapel', hold=.6), P(1.4, 'aplauden'), be('...Me he quedado la eme.', 'bajito', H, k='laeme', hold=.8), P(2.6, 'r4'), sk('Yo no salgo tiritando.', k='tiritando'), gr('Sales.', k='sales', hold=.7), P(1.0),
   pi('Y ahora, la tres.', 'bajito', k='latres', hold=.8), P(2.0, 'tres'), ro('¿Copia? Esta noche la ronda la hago yo.', 'bajito', k='ronda'), co('La ronda la hace Ramiro.', k='lahace'), ro('Por eso. ...Que se siente él. Nunca se sienta.', 'bajito', k='sesiente', hold=1.0), P(1.0, 'otra'),
   ra('Doña Paz. Esta noche cocino yo.', k='cocino'), pa('¿Usted sabe cocinar, mijo?', 'bajito', k='sabe'), ra('...No.', k='nosabe', hold=.8), P(.6), ra('Que se siente Rosa. ...Nunca se sienta.', k='serosa', hold=1.4), P(3.6, 'quieto'),
   te('Entonces... él está en la cocina, para que se siente ella.', 'bajito', k='entonces'), va('Y ella está haciendo la ronda, para que se siente él.', 'bajito', k='yella', hold=.9), P(2.4, 'sillas'), se('...Se han dado la silla el uno al otro.', 'bajito', k='sehandado', hold=1.4), P(1.4),
   co('Me lo pidieron los dos.', k='losdos'), pa('Y a mí. ...Y no dije nada.', 'bajito', k='yami', hold=1.0), P(1.4), fe('¿Y si los llamamos?', k='llamamos'), pa('No van a venir. Son así.', 'bajito', k='sonasi', hold=.9), P(2.2, 'piensa'),
   pr('Pues si ellos no vienen a la mesa...', 'lento', k='pues', hold=.7), P(1.0, 'levanta'), pr('¡Que vaya la MESA!', 'grito', W_, k='quevaya', hold=.9), P(.6), se('Mide treinta metros.', k='treinta'), pr('¡Pues que vaya DESPACIO!', 'grito', H, k='despacio', hold=.8), P(3.0, 'arriba')]),
 # ---------- 10 · SOLOS. cocina · estanque · ventana
 ('FCSOL', .5, [R('22:20', 'BRASA Y BRUMA · LA COCINA', NOC, 3.0), P(4.6, 'cocina'), fu('¿Qué es?', k='quees'), ra('Caldo.', k='caldo'), fu('Es agua.', k='agua', hold=.7), ra('...Caliente.', k='caliente', hold=.9), P(1.6), fu('¿No vas a la mesa?', k='novas'), ra('Rosa está sentada.', k='sentada', hold=1.0), P(1.0), fu('¿Y tú?', 'bajito', k='ytu'), P(1.6), ra('...Se oye desde aquí.', k='seoye', hold=1.4), P(2.2, 'escucha'), P(5.0, 'estanque'),
   ro('Las diez y veinte. Todo en orden.', 'bajito', k='enorden', hold=.8), P(1.6), ro('Qué frío hace aquí, Lagos. ...¿Todas las noches?', 'bajito', k='quefrio', hold=1.2), P(2.4, 'banco'), ro('...Feliz Navidad, Lagos.', 'lento', H, k='feliz', hold=1.6), P(2.4, 'ventana'), P(3.0, 'vaho'), ra('Feliz...', 'lento', k='feliz2', hold=1.5), P(1.6), ra('...Cuac.', 'lento', k='cuac', hold=1.6), P(2.2, 'fin')]),
 # ---------- 11 · LA MESA ANDA. pasa · ski · para: Rosa con el farol · sienta
 ('FCAND', .4, [P(6.5, 'pasa'), pa('Chist. De puntillas.', 'bajito', k='chist'), P(2.6, 'puntillas'), be('Izquierda. Derecha. Izquierda. Por orden.', 'bajito', k='izq'), P(1.0, 'ski'), sk('Esto no estaba en el contrato.', 'bajito', k='contrato'), pl('«Sentarse.» No pone dónde.', 'bajito', k='donde'), sk('¡Pero esto es ANDAR!', 'bajito', A_, k='andar'), pl('No pone cuándo.', 'bajito', k='cuando', hold=.8), P(2.0, 'larga'),
   se('Treinta metros. Cuarenta y un vecinos. Una sopera.', 'bajito', k='treinta'), se('...Doy fe.', 'bajito', k='doyfe', hold=.8), P(2.8, 'para'), ro('...¿Adónde va la mesa?', k='adonde', hold=.9), P(.8), pa('A cenar, mija. Siéntese.', 'bajito', H, k='acenar', hold=.9), P(2.4, 'sienta'), ro('¿Y Lagos?', 'bajito', k='ylagos', hold=.6), P(.9), to('...Nada.', 'bajito', k='nada', hold=1.2), P(1.8, 'mira'), ro('...Ay, Lagos.', 'bajito', H, k='ay', hold=1.4), P(1.6, 'fin')]),
 # ---------- 12 · LA PUERTA. toc · abre · primera: la primera vela · corre: la llama, de mano en mano · todas
 ('FCPUE', .4, [P(3.4, 'llega'), P(2.2, 'toc'), P(4.2, 'abre'), ra('...Rosa.', k='rosa', hold=1.0), ro('Lleva harina en el pico, Lagos.', 'bajito', H, k='harina', hold=.8), P(.8), ra('¿No estaba en la mesa?', k='noestaba'), P(.8), ro('Estoy en la mesa.', 'bajito', H, k='estoy', hold=.9), P(3.4, 've'), ra('...', 'lento', k='puntos', hold=1.4), P(.8),
   ro('Yo estaba haciendo su ronda.', 'bajito', k='ronda', hold=.8), ra('...Yo, su cena.', k='sucena', hold=1.2), P(1.4), ra('Nunca se sienta.', k='nunca'), ro('Ni usted.', 'bajito', k='niusted', hold=1.2), P(1.6), pi('Esto está en cámara, ¿no?', 'bajito', W_, k='encamara'), ti('Sí.', k='si', hold=.9), P(1.6),
   ra('Rosa. ...Fe... Feliz...', 'lento', k='fe', hold=1.0), P(1.2), ro('Eso no cabe en un cuac, Lagos.', 'bajito', k='nocabe', hold=.8), P(.8), ra('...Cuac.', k='cuac', hold=1.2), P(.8), ro('...Pues ha cabido.', 'bajito', H, k='hacabido', hold=1.6), P(1.8, 'saca'),
   fu('¿La primera? ¿YO?', 'fuego', {}, k='primerayo'), pa('Una llama no se gasta por encender otra.', 'lento', k='llama', hold=1.0), P(3.4, 'primera'), P(16.0, 'corre'), P(5.0, 'todas'), sk('...Bien.', 'bajito', k='bien', hold=1.2), P(1.0), te('¡El caldo!', k='elcaldo'), P(1.0, 'prueba'), va('...Es agua.', 'bajito', k='esagua', hold=.8), ro('Está BUENÍSIMO.', f=H, k='buenisimo', hold=1.2), P(2.0, 'fin')]),
 # ---------- 13 · LA FOTO. coloca · levanta · viene: hacia la lata · trae · cuenta · flash
 ('FCFOT', .3, [P(3.0, 'coloca'), pi('¡La última toma! ¡Todos quietos!', k='ultima'), se('Cuarenta y uno. Estamos todos.', k='todos'), se('Doy fe.', k='fe', hold=.8), P(1.4), ra('No.', k='no', hold=1.0), P(1.0), ra('...Falta uno.', k='falta', hold=1.2), P(3.6, 'viene'), ti('¿Yo?', k='yo', hold=.7), ti('Yo no salgo. Soy la cámara.', k='soy', hold=.8), P(.8), ra('...Hoy no.', k='hoyno', hold=1.3), P(5.4, 'trae'),
   pi('¿Y quién graba?', 'bajito', k='graba'), ti('Nadie.', f=H, k='nadie', hold=1.0), P(1.6, 'canuto'), pi('...Con dos ojos se ve más.', 'bajito', H, k='ojos', hold=1.0), P(1.0), sk('Yo no salgo en las fotos.', 'bajito', k='nosalgo'), pa('Siéntese, mijo, y calle.', k='calle', hold=.7), P(.6), se('Diez. Nueve. Ocho...', k='diez'), pi('¡Decid algo BONITO!', 'grito', k='decid'), P(1.0), ro('Llega tarde.', 'bajito', H, k='tarde', hold=.9), ra('...Llego.', k='llego', hold=1.1), P(.8), se('Tres. Dos. Uno.', k='tresdos', hold=.2), to('¡NADAAAA!', k='nada', hold=.4, gap=.1), P(7.0, 'flash')]),
 # ---------- 14 · EL PAGO. dorso · trampa · cae
 ('FCPAG', .5, [P(3.4, 'farol'), sk('He salido movido.', k='movido', hold=.7), gr('Has salido.', k='salido', hold=1.3), P(2.2, 'mira'), ra('Detrás.', k='detras', hold=.6), P(1.4, 'dorso'), sk('«Vale por otra.»', 'bajito', k='vale', hold=1.2), P(1.4), sk('...¿Dónde está la trampa?', 'bajito', k='trampa', hold=.7), P(.8), ra('Hay que volver.', k='volver', hold=1.5), P(2.0, 'calla'), sk('Pato.', 'bajito', k='pato', hold=.7), ra('Mercenario.', k='merc', hold=.8), P(1.6, 'brilla'), gr('¿Se anota?', k='anota', hold=.6), P(1.0), sk('No. ...Esta me la quedo yo.', 'bajito', k='quedo', hold=1.0), P(3.0, 'cae'), P(2.4, 'solo'), ro('¡Lagos! ¡Que se enfría!', 'normal', H, k='enfria', hold=.6), ra('...Voy.', k='voy', hold=1.2), P(3.0, 'fin')]),
 # ---------- CRÉDITOS (el álbum) y LA ÚLTIMA TOMA. anda: recoge · ve la lata · mira · dice · tapa
 ('FCCRE', 0, [P(82.0, 'album')]),
 ('FCULT', .6, [P(7.0, 'vacia'), P(4.2, 'recoge'), ra('...¿Sigue grabando?', k='sigue', hold=1.0), P(3.6, 'mira'), P(3.0, 'acerca'), ra('...', 'lento', k='puntos', hold=1.2), ra('...Feliz Navidad.', 'lento', k='feliz', hold=2.4), P(2.0, 'tapa'), P(1.4, 'negro'), ro('¿Con quién habla, Lagos?', k='conquien', hold=.7), P(.6), ra('Con los de fuera.', k='losdefuera', hold=1.8), P(5.0, 'fin')]),
]
def main():
    t, out, dl, lab, rows = 0.0, [], [], [], []
    for name, lead, items in SCENES:
        S = {'A': round(t, 2)}; t += lead
        for it in items:
            if it[0] == 'L':
                _, who, txt, mood, face, hold, gap, k, nombre = it
                if who == 'ramiro': face = {'spy': True, **face}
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
    js = ['/* FUERA DE CÁMARA · los tiempos y lo que se dice (generado por dialogos.py: se edita allí). Una marca es el segundo en que empieza una línea (y su E, cuando se cierra). */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '--calla' not in sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
    if '--escenas' in sys.argv:
        for name, S in out: print(f'  {name:6} {S["A"]:8.2f} → {S["END"]:8.2f}  ({(S["END"] - S["A"]):6.1f} s)')
if __name__ == '__main__': main()

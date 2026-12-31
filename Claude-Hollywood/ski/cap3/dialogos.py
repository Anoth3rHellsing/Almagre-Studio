"""Las desventuras de SKI · Capítulo 3 «La espada barata» · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who], que define ski/src/10_reparto.js):
 · `ski`: SKI. Antes de la máscara habla desde la sombra del casco; después, con la máscara (la cara la pone la escena, no el bocadillo).
 · `grimr`: GRÍMR, la máscara. Voz de piedra, lenta. Su bocadillo es piedra tallada con runas ámbar.
 · `brann`: Brann Hollvard, minotauro, capitán de la Compañía Gris. `pim`: Pim, el trasgo más joven. `trasgos`: los de la Compañía, a coro.
 · `pliego`: Pliego, el cofre mímico escribano (pergamino con lacre), ya escribano de SKI.
 · `tenazas`: Tenazas, el cangrejo ermitaño chatarrero (etiqueta de precio con cordel; voz `feriante`).
 · `patrona`: la Patrona, escarabaja pelotera, jefa de caravana (albarán con sello; voz `seco`).
 · `aguijon`: Aguijón, el escorpión viejo, maestro de esgrima (piel curtida y cosida; voz `aguijon`: dos o tres bleeps por frase).
 · La Vieja (la ballena de arena) no habla: canta. Brusca tampoco habla.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas angulares."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'abuela': 14, 'pedante': 20, 'viejo': 12, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'brann': 17, 'pim': 26, 'coro': 20, 'feriante': 28, 'seco': 18, 'aguijon': 9}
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
def TZ(txt, k=None, hold=.35, mood='feriante'): return L('tenazas', txt, mood, {}, hold=hold, k=k)
def PT(txt, k=None, hold=.45, mood='seco'): return L('patrona', txt, mood, {}, hold=hold, k=k)
def AG(txt, k=None, hold=.7, mood='aguijon'): return L('aguijon', txt, mood, {}, hold=hold, k=k)
SCENES = [
 # ============================== 0 · INTRO (la cabecera de la serie) ==============================
 # golpe: arranca el tema en negro · mascara: las runas de Grímr se encienden · frascos: el almacén pasa · logo · capitulo: 3 · LA ESPADA BARATA
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.5, 'mascara'), P(3.5, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · ATERRIZAJE EN LAS DUNAS ==============================
 # tunel · cielo: blanco de calor, dunas hasta el horizonte · cae: de cabeza en la cresta · rueda: ladera abajo como una croqueta
 # espada: sale volando (tres vueltas) · clava: en la arena · brusca: aterriza de pie · pliego: cae de canto, rebota y se abre
 # aleta: asoma en la arena · acerca: va hacia la espada · glup: la arena se la traga · aleja · vaina: SKI mira la vaina vacía
 # arena: Pliego escupe arena de la lengua · horizonte: a lo lejos, unas costillas gigantes
 ('SKDUN', 0.0, [P(3.4, 'tunel'), P(4.2, 'cielo'), P(1.4, 'cae'), P(4.2, 'rueda'), P(.6, 'espada'), P(2.0, 'clava'), P(1.2, 'brusca'), P(2.0, 'pliego'), P(1.6, 'sacude'),
   P(2.4, 'aleta'), P(3.4, 'acerca'), P(1.4, 'glup'), P(2.8, 'aleja'), P(2.0, 'vaina'),
   S('...Grímr. ¿La espada cuenta como parte de mí?', 'bajito', {}, k='cuenta'),
   G('No.', k='no'),
   S('Entonces no se anota.', 'normal', SAR, k='noseanota'),
   G('No. Lástima.', k='lastima', hold=1.1), P(1.8, 'arena'),
   PL('¿Dónde estamos?', k='donde'),
   S('En el criterio de siempre.', 'normal', SAR, k='criterio'),
   G('Peligro.', k='peligro', hold=.7),
   S('Gracias, Grímr.', 'normal', SAR, k='gracias', hold=.6), P(2.4, 'levanta'), P(4.0, 'horizonte'), P(3.6, 'caminan')]),
 # ============================== 2 · VARADERO ==============================
 # costillas: el esqueleto de ballena con el pueblo dentro, desde la duna · cartel: VARADERO · SE ACEPTAN GOTAS · NO SE FÍA
 # mercado: lagartos con turbante, escarabajos con la compra, el camaleón que cambia de color · gotas: se paga con frascos de agua
 # puesto: la concha-olla de Tenazas, erizada de espadas · muestra · rebusca: en el fondo de la concha · saca: Ganga (oxidada, torcida, mella, lazo rosa)
 # bolsillos: SKI se los vacía (nada)
 ('SKVAR', 0.2, [P(5.0, 'costillas'), P(3.8, 'cartel'), P(4.4, 'mercado'), P(3.2, 'lagartos'), P(3.6, 'camaleon'), P(2.8, 'gotas'), P(3.0, 'puesto'),
   TZ('¡Pase, pase, caballero sin espada! ¡Se le nota en la cadera!', k='pase'),
   S('¿Tanto se nota?', 'normal', {}, k='tanto'),
   TZ('Camina usted torcido de no llevar nada.', k='torcido', hold=.6), P(1.4, 'muestra'), P(1.6, 'saca1'),
   TZ('Partecielos. Mil gotas.', k='partecielos', hold=.6), P(1.6, 'saca2'),
   TZ('Lamento de las Viudas. Ochocientas.', k='lamento', hold=.6), P(1.6, 'saca3'),
   TZ('Esta no tiene nombre, pero ha matado a tres reyes. Seiscientas.', k='reyes', hold=.5),
   S('¿Y la más barata?', 'normal', SAR, k='barata', hold=.4), P(3.0, 'rebusca'), P(2.6, 'saca'),
   TZ('Tres gotas.', k='tres', hold=.5),
   S('¿Por qué tan barata?', 'normal', ALR, k='porque'),
   TZ('Porque es esta.', k='esesta', hold=.9), P(2.6, 'bolsillos'),
   PL('Necesitamos un contrato.', k='contrato'),
   S('Siempre necesitamos un contrato.', 'normal', SAR, k='siempre'),
   PL('Siempre.', k='siempre2', hold=.9, mood='bajito'), P(1.2)]),
 # ============================== 3 · LA PATRONA ==============================
 # calavera: la oficina de caravanas dentro del cráneo · tablon: carteles de escoltas DESAPARECIDOS · patrona: con gafas de arena y su ábaco
 # lengua: Pliego despliega la lengua hasta el suelo · firma · adelanto: la Patrona cuenta tres gotas, ni una más
 ('SKPAT', 0.2, [P(4.6, 'calavera'), P(3.0, 'dentro'), P(3.8, 'tablon'), P(2.4, 'patrona'),
   PT('Escolta hasta el Oasis de la Gota. Tres días. Cuarenta gotas.', k='escolta'),
   S('¿Y la ballena?', 'normal', ALR, k='ballena'),
   PT('Va incluida.', k='incluida', hold=.9), P(1.8, 'lengua'),
   PL('Cláusula siete. El pago será proporcional a la carga entregada.', k='siete'),
   S('Justo.', 'normal', {}, k='justo'),
   PL('Cláusula nueve. Si el escolta es devorado, el pago se entregará a sus herederos.', k='nueve'),
   S('No tengo herederos.', 'normal', ALR, k='herederos'),
   PL('Me tiene a mí.', k='ami', hold=.8), P(1.0),
   S('...Firmo. Habiéndolo leído. Que conste.', 'normal', SAR, k='firmo'), P(2.0, 'firma'), P(1.0, 'sello'),
   PL('Consta.', k='consta', hold=.6, mood='bajito'), P(3.4, 'adelanto'), P(1.4)]),
 # ============================== 4 · LA ESPADA BARATA ==============================
 # paga: las tres gotas a Tenazas · coge: SKI se queda con la espada · piensa · alza: al sol, con el lazo al viento · dobla: la hoja se dobla sola
 # recibo: Tenazas le da el papelito · come: Brusca se lo come
 ('SKGAN', 0.2, [P(2.4, 'puesto'), P(2.6, 'paga'), P(2.2, 'coge'),
   S('Necesita un nombre.', 'normal', {}, k='nombre'),
   G('Las espadas de mi pueblo se llamaban Hjaltabrandr. Mordedora de Reyes. Sed de Cuervos.', k='pueblo', hold=.8), P(1.0, 'piensa'),
   S('Ganga.', 'normal', RIS, k='ganga', hold=.9),
   G('Es un nombre impropio de un arma.', k='impropio'),
   S('Y es un precio impropio de una espada. Hacen buena pareja.', 'normal', RIS, k='pareja', hold=.5), P(3.6, 'alza'), P(2.2, 'dobla'),
   S('...¿Tiene garantía?', 'normal', ALR, k='garantia'),
   TZ('Tiene un papelito.', k='papelito', hold=.4), P(1.8, 'recibo'), P(2.4, 'come'),
   TZ('Tenía.', k='tenia', hold=.9), P(1.2)]),
 # ============================== 5 · ENTRENAR A GOLPES ==============================
 # caravana: escarabajos rodando bolas por la cresta, en fila, sol bajo · camino: SKI con Ganga al hombro y Aguijón al lado
 # noche: campamento, estrellas, cactus · montaje: arranca el tema barato
 # cactus: SKI ataca un cactus y le devuelve las púas · quita1: Aguijón le quita la espada de un toque · uno: levanta una pinza
 # quita2 · dos · pliego: rival con la tapa, SKI aprende a parar · brusca: mastica mirando · arrastra: no la suelta, le arrastra un metro
 # asiente: Aguijón asiente (tambor) · combo: tajo, parada, estocada, la rama cae limpia · mira: SKI mira la espada · dobla
 ('SKENT', 0.2, [P(5.6, 'caravana'), P(4.0, 'sale'), P(3.8, 'camino'), P(4.2, 'noche'),
   AG('Lección uno. No la sueltes.', k='leccion1'),
   S('Entendido. ¿Lección dos?', 'normal', {}, k='dos_q'),
   AG('No la sueltes.', k='leccion2'),
   S('...¿Y la tres?', 'normal', SAR, k='tres_q'),
   AG('Aprendes rápido.', k='rapido', hold=.9), P(1.2, 'montaje'), P(4.0, 'cactus'),
   G('Dedo índice. Se anota.', k='indice', hold=.4), P(3.4, 'quita1'), P(1.8, 'uno'), P(3.2, 'quita2'), P(1.6, 'dos'),
   P(5.6, 'pliego'), P(2.6, 'brusca'), P(4.4, 'arrastra'), P(2.2, 'asiente'), P(2.6, 'noche2'), P(5.2, 'combo'), P(2.0, 'mira'),
   S('...Ganga. ¿Has visto eso?', 'bajito', RIS, k='visto', hold=.5), P(1.8, 'dobla'), P(1.0)]),
 # ============================== 6 · LA VIEJA ==============================
 # amanecer: la caravana cruza una llanura lisa, silencio · vibra: la arena tiembla · aleta: corta la duna en línea recta, canto grave
 # desbandada: los escarabajos ruedan cada uno por su lado · salta: la Vieja sale de la arena · tapa: el sol · cae · ola: de arena, revuelca a todos
 # planta: SKI delante de las bolas con Ganga · ojo: se abre uno del tamaño de una casa · clonk: tajo contra la aleta, Ganga rebota y se dobla
 # endereza: contra la rodilla · cola: barre, SKI salta y rueda · boca: túnel de barbas · traga: dos bolas y SKI
 ('SKVIE', 0.2, [P(5.4, 'amanecer'), P(2.4, 'silencio'),
   G('Peligro. Debajo.', k='debajo', hold=.6), P(2.6, 'vibra'), P(4.4, 'aleta'), P(3.0, 'desbandada'), P(2.0, 'salta'), P(3.4, 'tapa'), P(1.8, 'cae'), P(2.8, 'ola'), P(2.4, 'planta'),
   S('¡Eh! ¡Tú! ¡La grande!', 'grito', {}, k='eh', hold=.3), P(2.4, 'ojo'),
   S('...Hola.', 'bajito', ALR, k='hola', hold=.9), P(2.2, 'clonk'), P(2.4, 'endereza'), P(3.4, 'cola'), P(2.0, 'rueda'),
   PL('¡Cláusula siete! ¡Proporcional a la carga!', k='clausula', mood='grito', hold=.2), P(2.8, 'boca'), P(2.8, 'traga'),
   AG('¡NO LA SUELTES!', k='nosueltes', mood='grito', hold=.6), P(1.4)]),
 # ============================== 7 · DENTRO DE LA BALLENA ==============================
 # oscuro · algas: el brillo verde descubre la barriga · cosas: cántaros, una carreta, un cartel de caravana · empunadura: la espada vieja, sin hoja
 # jugo: le salpica la mano · eter: la cubre, frío y negro · traga: el suelo se mueve · resbala · clava: Ganga en la campanilla
 # contrae · temblor · estornudo
 ('SKDEN', 0.2, [P(3.0, 'oscuro'), P(4.0, 'algas'), P(4.2, 'cosas'), P(3.4, 'empunadura'),
   S('...Era una buena espada.', 'bajito', TRI, k='buena'),
   G('Era una espada normal.', k='normal'),
   S('Era MI espada normal.', 'normal', TRI, k='mia', hold=.8), P(2.0, 'jugo'), P(2.4, 'eter'),
   G('Mano derecha. Entera.', k='mano', hold=1.1),
   S('¿Entera? ¿No era un dedo?', 'normal', ALR, k='dedo'),
   G('Entera. Se anota.', k='entera', hold=.8), P(2.0, 'traga'), P(2.6, 'resbala'), P(1.2, 'clava'),
   S('¡No la suelto! ¡NO LA SUELTO!', 'grito', DOL, k='nolasuelto', hold=.3), P(2.2, 'contrae'), P(1.8, 'temblor'), P(1.4, 'estornudo'), P(.6)]),
 # ============================== 8 · A MEDIAS ==============================
 # geiser: de arena, muy alto · bola1 (entera) · bola2 (rota) · carreta · cartel · ski: cae en mitad de la caravana, agarrado a Ganga
 # vieja_se_va: ofendidísima, se hunde resoplando · levanta · rota: media carga en la arena · abaco · toque: Aguijón le toca la mano · asiente
 ('SKMED', 0.2, [P(3.6, 'geiser'), P(1.4, 'bola1'), P(1.2, 'bola2'), P(1.0, 'carreta'), P(1.0, 'cartel'), P(2.2, 'ski'), P(4.6, 'vieja_se_va'), P(2.0, 'levanta'),
   S('¡He ganado!', 'grito', RIS, k='ganado', hold=.4),
   AG('A medias.', k='amedias'),
   S('¿A medias?', 'normal', ALR, k='amedias_q', hold=.4), P(2.6, 'rota'), P(2.0, 'abaco'),
   PT('Cláusula siete. Proporcional a la carga.', k='siete'),
   PL('Cincuenta por ciento.', k='cincuenta', mood='bajito'),
   S('...Veinte gotas.', 'normal', SAR, k='veinte'),
   PT('Diecisiete. Le descuento las tres del adelanto.', k='diecisiete', hold=.7), P(1.8, 'toque'), P(1.6, 'asiente'),
   AG('Lección cuatro.', k='leccion4'),
   S('¿Cuál es?', 'normal', {}, k='cual'),
   AG('Ya está.', k='yaesta', hold=1.2), P(1.2)]),
 # ============================== 9 · LO QUE QUEDA ==============================
 # oasis: al atardecer · endereza: Ganga sobre una piedra, a golpes · cruz: clava la empuñadura vieja en la arena · dobla · suspira: y la vuelve a enderezar
 ('SKQUE', 0.3, [P(4.2, 'oasis'), P(3.0, 'endereza'), P(3.2, 'cruz'),
   PL('Podríamos venderla y comprar una mejor. Con diecisiete gotas...', k='vender'),
   S('No.', 'normal', {}, k='no'),
   PL('Es la peor espada del mercado.', k='peor'),
   S('Lo sé. Pero es mía.', 'bajito', {}, k='mia', hold=.9), P(2.0, 'dobla'), P(2.6, 'suspira')]),
 # ============================== 10 · EL SIGUIENTE SALTO ==============================
 # brilla: la arena del oasis · cierra: Pliego se cierra de golpe, Brusca deja de masticar · cae · almacen: el frasco nuevo «Mano dcha.»
 # caja: la cajita «Índice dcho.» (la cámara no se para) · cae2 · ciudad: la ciudad hundida, farolas y peces con corbata en cola
 ('SKSAL', 0.2, [P(1.2, 'brilla'), P(.8, 'cierra'),
   S('Grímr...', 'normal', {}, k='grimr'),
   G('Peligro.', k='peligro', hold=.5),
   S('Algún día me vas a decir: playa.', 'normal', SAR, k='playa', hold=.4), P(1.4, 'cae'), P(2.8, 'almacen'), P(1.4, 'caja'), P(1.4, 'cae2'), P(5.0, 'ciudad')]),
 # ============================== TARJETA FINAL ==============================
 ('SKFIN', 0.4, [P(.6, 'piedra'), G('Éter: siete por ciento.', k='eter7', hold=.8), G('Se anota.', k='seanota', hold=1.2), P(3.0, 'creditos'), P(6.0)]),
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
          '   SKI · CAPÍTULO 3 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

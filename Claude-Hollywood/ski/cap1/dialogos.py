"""Las desventuras de SKI · Capítulo 1 «Fuego de cobertura» · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who], que define ski/src/10_reparto.js):
 · `ski`: SKI. Antes de la máscara habla desde la sombra del casco; después, con la máscara (la cara la pone la escena, no el bocadillo).
 · `grimr`: GRÍMR, la máscara. Voz de piedra, lenta. Su bocadillo es piedra tallada con runas ámbar.
 · `brann`: Brann Hollvard, minotauro, capitán de la Compañía Gris. `pim`: Pim, el trasgo más joven. `trasgos`: los de la Compañía, a coro.
 · `ogro`: el ogro de la olla por casco (Compañía Gris).
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas angulares."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'brann': 17, 'pim': 26, 'coro': 20}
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
SCENES = [
 # ============================== 1 · FRÍO DE ABRIR (trinchera de noche) ==============================
 # negro: retumbos · rotulo: HVÍTMARK · trinchera: se abre, bengalas, la refinería al fondo · bengala: lo ilumina todo, silencio
 ('SKTRI', 1.0, [P(2.6, 'negro'), M('rotulo'), R('HVÍTMARK', 'AÑO TRES DE LA GUERRA DE LAS CHIMENEAS', '#e8eef8', 4.2), P(4.6, 'trinchera'),
   S('Recapitulemos. Nos pagan por tiempo, no por resultados. ¿Correcto?', face=CASCO, k='recap'),
   L('pim', 'Correcto.', 'pim', {}, k='correcto'),
   S('Entonces la estrategia es clara: durar.', face=CASCO, k='durar', hold=.6), P(1.2, 'bengala'), P(1.6, 'silencio'),
   S('...Durar con discreción.', 'bajito', CASCO, k='discrecion', hold=.8), P(1.6, 'ogro'),
   L('ogro', 'SKI. ¿Tú por qué nunca te quitas el casco?', 'lento', {}, k='casco'),
   S('Por higiene.', face=CASCO, k='higiene', hold=.5),
   L('ogro', '...¿Tuya o nuestra?', 'lento', {}, k='tuya'),
   S('Sí.', face=CASCO, k='si', hold=.8), P(1.4)]),
 # ============================== 2 · LA PAGA ==============================
 ('SKPAG', 0.4, [P(1.6, 'brann'),
   B('Buenas noticias, Compañía. Mañana es día de paga.', k='buenas'),
   L('trasgos', '¡Hurra!', 'coro', {}, k='hurra'),
   B('La paga está en el carro. El carro está detrás de la loma. La loma está...', k='loma', hold=.2), P(.6, 'senala'),
   B('...ahí.', k='ahi', hold=.3), P(1.0, 'explota'), P(1.2),
   B('Malas noticias, Compañía.', k='malas', hold=.7),
   L('ski', 'Pregunta técnica. ¿Hay plan B?', 'normal', CASCO, k='planb'),
   B('El plan B es el plan A, pero corriendo.', k='corriendo', hold=.6), P(1.0, 'carga')]),
 # ============================== 3 · TIERRA DE NADIE (la carga, torpe) ==============================
 # clava: la espada se queda clavada en la nieve · tropieza · duelo: el Escarchero · pierde: la espada · casco: pierde el casco y lo caza al vuelo
 # resbala: el Escarchero resbala y SKI gana · artilleria: se acerca · obus: cae junto a SKI · blanco: fundido a blanco con zumbido · suelo
 ('SKNAD', 0.2, [P(3.4, 'corre'), P(2.2, 'clava'),
   S('¡Esto es una técnica!', 'grito', CASCO, k='tecnica', hold=.2, gap=.2), P(2.0, 'tropieza'),
   S('¡Se llama caída controlada!', 'grito', CASCO, k='caida', hold=.2), P(3.8, 'duelo'), P(3.2, 'pierde'),
   S('¡Le estoy cansando!', 'grito', CASCO, k='cansando', hold=.2), P(2.6, 'casco'), P(2.4, 'resbala'),
   S('...¡Ja! ¡Técnica!', 'grito', CASCO, k='ja', hold=.3), P(2.4, 'artilleria'), P(1.6, 'obus'), P(2.0, 'blanco'), P(3.0, 'suelo')]),
 # ============================== 4 · CONTABILIDAD ==============================
 # carro: llega Brann con el carro y los trasgos · mira: mira a SKI, mira el carro · cuaderno: saca el cuaderno y apunta · se_van · pim_mira
 ('SKCON', 0.3, [P(2.2, 'carro'), P(2.4, 'mira'), P(1.4, 'cuaderno'),
   S('...¿Me estás haciendo un presupuesto?', 'agotado', CASCO, k='presupuesto'),
   B('Nada personal, SKI. Es contabilidad.', k='contabilidad', hold=.7),
   S('Para que conste: me debes tres pagas y una disculpa.', 'agotado', CASCO, k='conste'),
   B('Que conste.', k='queconste', hold=.4), P(2.4, 'apunta'), P(2.4, 'se_van'), P(1.8, 'pim_mira'), P(1.0)]),
 # ============================== 5 · ARRASTRARSE ==============================
 # arrastra: solo, por la nieve, bajo la artillería · grieta: la nieve cede · cae · oscuro
 ('SKARR', 0.3, [P(4.0, 'arrastra'),
   S('Bien. Bien. Esto es un contratiempo. Los grandes héroes tienen contratiempos.', 'agotado', CASCO, k='contratiempo', hold=.4),
   P(3.0, 'bengala2'),
   S('...Los grandes héroes también tienen piernas que funcionan, pero no generalicemos.', 'agotado', CASCO, k='piernas', hold=.5),
   P(2.4, 'grieta'), P(2.2, 'cae'), P(2.4, 'oscuro')]),
 # ============================== 6 · LAS RUINAS ==============================
 # cueva: luz azul de hielo, columnas, las estatuas negras (los Huecos) · pedestal: la máscara · runas: se encienden una a una
 ('SKRUI', 0.3, [P(5.0, 'cueva'), P(4.0, 'huecos'), P(3.4, 'pedestal'), P(2.4, 'runas'),
   G('Skuggi.', k='skuggi', hold=.9),
   S('...Sí, hola. Perdone, ¿con quién hablo? ¿Y de dónde?', 'agotado', CASCO, k='hola'),
   G('Te estás muriendo.', k='muriendo'),
   S('Eso es un poco directo para una primera cita.', 'agotado', CASCO, k='cita'),
   G('Puedo arreglarlo.', k='arreglar'),
   S('...¿Cuánto cobras?', 'agotado', CASCO, k='cobras'),
   G('Se anota.', k='seanota1', hold=.8),
   S('Eso no es un precio.', 'agotado', CASCO, k='precio'),
   G('Es el único que hay.', k='unico', hold=.9), P(2.8, 'mira'),
   S('Bueno. Total, peor no voy a estar.', 'agotado', CASCO, k='total', hold=.5), P(2.0, 'quita'), P(2.6, 'pone')]),
 # ============================== 7 · EL ÉTER (el plano de la serie) ==============================
 # eter: las heridas se cubren de negro brillante y la máscara lo alisa · levanta · salto
 ('SKETE', 0.2, [P(6.4, 'eter'), P(2.4, 'levanta'), P(2.2, 'manos'),
   S('...Ja.', 'bajito', RIS, k='ja2', hold=.6), P(.8, 'salto'),
   S('¿Esto sale lavando?', 'normal', ALR, k='lavando', hold=.3),
   G('No.', k='no1', hold=.7),
   S('¿Y tú tienes nombre, o te llamo «máscara»?', 'normal', SAR, k='nombre'),
   G('Grímr.', k='grimr'),
   S('Encantado, Grímr. ¿Y lo de skuggi?', 'normal', {}, k='skuggi2'),
   G('Sombra. Es lo que eres.', k='sombra'),
   S('Mmm. SKI. Suena más a cartel de taberna.', 'normal', SAR, k='taberna', hold=.3), P(.8, 'aleja'),
   S('SKI, espadachín de alquiler. Sí.', 'normal', RIS, k='alquiler', hold=.4),
   G('Costado derecho. Pierna izquierda, parcial. Se anota.', k='inventario1', hold=.6),
   S('¿Qué?', 'normal', ALR, k='que', hold=.3),
   G('Nada.', k='nada', hold=.8), P(.8)]),
 # ============================== 8 · EL TRASGO ==============================
 # sale: de la cueva, al amanecer · ve: a Pim bajo un cañón volcado · escarcheros: dos que se acercan · quieto: dos segundos
 # pelea · brazo: le alcanzan el brazo y el éter lo cubre · saca: saca a Pim · corre
 ('SKPIM', 0.3, [P(3.6, 'sale'), P(2.6, 've'), P(2.0, 'escarcheros'),
   S('No es mi problema. No me pagan. Me abandonaron. Tengo una cara nueva que estrenar...', 'prisa', SAR, k='noproblema', hold=.3),
   P(2.0, 'quieto'),
   S('...Odio esto.', 'bajito', TRI, k='odio', hold=.4), P(1.0, 'respira'), P(2.4, 'pelea'),
   S('¡Vale! ¡Vale! ¡De uno en uno!', 'grito', ALR, k='deuno', hold=.2), P(3.0, 'brazo'),
   S('...Eso debería haber dolido.', 'bajito', ALR, k='dolido', hold=.4), P(3.6, 'gana'), P(2.0, 'saca'),
   L('pim', '¿Por qué...?', 'pim', {}, k='porque', hold=.4),
   S('Porque alguien tiene que...', 'pensar', {}, k='alguien', hold=.2), P(.8, 'busca'),
   S('...no sé. Ya se me ocurrirá algo mejor. Corre.', 'normal', SAR, k='corre', hold=.3), P(1.4, 'pim_corre'),
   G('Antebrazo izquierdo. Se anota.', k='inventario2', hold=.6), P(.6)]),
 # ============================== 9 · EL ENGAÑO ==============================
 # loma: sube, el sol detrás, la guerra entera abajo; arranca la música épica · rotulo_falso: SKI · CRÓNICAS DE HVÍTMARK (2 s)
 # runas: se encienden · circulo: la nieve se abre en un círculo ámbar · disco: la música se corta con un disco rayado · cae
 ('SKENG', 0.3, [P(5.0, 'loma'),
   S('Bueno. Parece que tengo trabajo para años.', 'normal', {}, k='anos', hold=.5), P(.6, 'rotulo_falso'), P(2.6),
   G('No.', k='no2', hold=.5), P(.6, 'runas'), P(.8, 'circulo'), P(.4, 'disco'),
   S('¡¿CÓMO QUE NO?!', 'grito', ALR, k='comoqueno', hold=.3), P(1.4, 'cae')]),
 # ============================== 10 · LA SALA DE ESPERA ==============================
 # tunel: caída entre colores · aterriza: de espaldas en el suelo de madera · almacen: el pasillo infinito de estanterías · brusca: la cabra
 # frasco: el frasco «Pierna izq. (parcial)» detrás de SKI, solo para el público · brilla: el suelo otra vez · setas: se asoma el capítulo 2
 ('SKSAL', 0.0, [P(4.0, 'tunel'), P(1.6, 'aterriza'), P(4.0, 'almacen'), P(2.2, 'brusca'),
   S('...Hola.', 'normal', {}, k='hola2', hold=.6), P(1.4, 'cabra'),
   S('¿Dónde estamos, Grímr?', 'normal', ALR, k='donde'),
   G('En la sala de espera.', k='sala', hold=.6), P(3.6, 'frasco'), P(1.6, 'brilla'), P(1.6, 'setas'),
   S('Oh, no. No, no, no, no...', 'prisa', ALR, k='nonono', hold=.1), P(.8, 'cae2')]),
 # ============================== TARJETA FINAL ==============================
 ('SKFIN', 0.4, [P(.6, 'piedra'), G('Éter: dos por ciento.', k='eter2', hold=.8), G('Se anota.', k='seanota2', hold=1.2), P(3.0, 'creditos'), P(6.0)]),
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
          '   SKI · CAPÍTULO 1 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

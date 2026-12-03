"""Las desventuras de SKI · Capítulo 2 «Primer contrato» · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas con nombre (marcas donde empieza una acción), marcas y rótulos. Las líneas se colocan una tras otra
según lo que tarda en escribirse cada una (el mismo cálculo que dlgPrep/bocPrep: letras por segundo del ánimo y pausas en comas y puntos),
así que los tiempos de cada escena (SK*.A, SK*.END y sus marcas) salen solos. Una marca de línea `k` da su comienzo y `kE` su cierre.
uso:  python dialogos.py   (escribe src/07_dialogos.js y enseña la línea de tiempo) · -q: solo el resumen
Quién es quién (`who`; el bocadillo sale de BOCADILLOS[who], que define ski/src/10_reparto.js):
 · `ski`: SKI. Antes de la máscara habla desde la sombra del casco; después, con la máscara (la cara la pone la escena, no el bocadillo).
 · `grimr`: GRÍMR, la máscara. Voz de piedra, lenta. Su bocadillo es piedra tallada con runas ámbar.
 · `brann`: Brann Hollvard, minotauro, capitán de la Compañía Gris. `pim`: Pim, el trasgo más joven. `trasgos`: los de la Compañía, a coro.
 · `pliego`: Pliego, el cofre mímico escribano (pergamino con lacre). `mayor`: la Seta Mayor (colmenilla, abuela). `hongo`: el Hongo (yesquero viejo).
 · `niscalo`: un níscalo aldeano. `aldea`: los aldeanos a coro. `amanita`: la guardia. `cocinero`: el rebozuelo.
Los puntos suspensivos van como «...» (la fuente pixel no tiene «…»), y sin comillas angulares."""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'abuela': 14, 'pedante': 20, 'viejo': 12, 'prisa': 30, 'normal': 22, 'grito': 26, 'bajito': 16, 'lento': 13, 'pensar': 15, 'agotado': 7, 'grimr': 10, 'brann': 17, 'pim': 26, 'coro': 20}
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
def MY(txt, k=None, hold=.45): return L('mayor', txt, 'abuela', {}, hold=hold, k=k)
def HG(txt, k=None, hold=.5): return L('hongo', txt, 'viejo', {}, hold=hold, k=k)
SCENES = [
 # ============================== 0 · INTRO (la cabecera de la serie) ==============================
 # golpe: arranca el tema en negro · mascara: las runas de Grímr se encienden · frascos: el almacén pasa · logo: LAS DESVENTURAS DE SKI · capitulo: 2 · PRIMER CONTRATO
 ('SKINT', 0.0, [P(1.2, 'golpe'), P(3.6, 'mascara'), P(3.4, 'frascos'), P(4.2, 'logo'), P(3.6, 'capitulo'), P(.8, 'funde')]),
 # ============================== 1 · ATERRIZAJE ==============================
 # tunel · esporas: lluvia dorada sobre el bosque · cae: sobre el sombrero de una seta · bote1/2/3 · musgo: aterriza · brusca: le cae encima
 ('SKATE', 0.0, [P(3.4, 'tunel'), P(3.0, 'esporas'), P(1.4, 'cae'), P(1.0, 'bote1'), P(.8, 'bote2'), P(.7, 'bote3'), P(1.4, 'musgo'), P(1.4, 'brusca'), P(1.0),
   S('...Grímr. ¿Esto lo eliges tú?', 'agotado', {}, k='eliges'),
   G('Sí.', k='si'),
   S('¿Con qué criterio?', 'normal', SAR, k='criterio'),
   G('Peligro.', k='peligro', hold=.8),
   S('Ah, bien. Por un momento pensé que era al azar.', 'normal', SAR, k='azar', hold=.6), P(2.0, 'levanta'), P(4.0, 'mira_bosque'),
   S('...Vale. Es bonito. Lo admito.', 'bajito', {}, k='bonito', hold=.5), P(1.4, 'seta_chica'),
   S('Hola. ¿Hablas?', 'normal', {}, k='hablas', hold=.8), P(2.0, 'silencio_seta'),
   S('Bien. Una seta normal. Me alegro por ti.', 'normal', SAR, k='normal', hold=.5), P(1.4)]),
 # ============================== 2 · LA ALDEA ==============================
 # sendero: setas iluminadas · cartel: BIENBENIDOS (corregido) · salen: los aldeanos · guirnalda · mide: le miden el brazo
 ('SKALD', 0.2, [P(3.6, 'sendero'), P(3.0, 'cartel'), P(1.8, 'salen'),
   L('niscalo', '¡Un forastero! ¡Hace tanto que no teníamos uno!', 'prisa', {}, k='forastero'),
   S('¿Tanto?', 'normal', {}, k='tanto'),
   L('niscalo', 'Desde el último.', 'normal', {}, k='ultimo', hold=.6), P(1.6, 'guirnalda'), P(2.2, 'mide'),
   L('aldea', '¡Para la ropa!', 'coro', {}, k='ropa'),
   S('¿Ves? Gente encantadora. Esto es lo que yo llamo un mundo bien elegido.', 'normal', RIS, k='encantadora'),
   G('Se anota.', k='seanota1'),
   S('...No me ha pasado nada.', 'normal', ALR, k='nada'),
   G('Todavía.', k='todavia', hold=.9), P(1.6, 'visita'),
   L('niscalo', 'Venga, venga. Le enseño el pueblo.', 'prisa', {}, k='pueblo', hold=.3), P(2.6, 'olla'),
   L('niscalo', 'La cocina comunal. Cabe un buey.', 'normal', {}, k='buey'),
   S('¿Tenéis bueyes?', 'normal', {}, k='bueyes'),
   L('niscalo', 'No.', 'normal', {}, k='no_bueyes', hold=.8), P(2.2, 'libro'),
   L('niscalo', 'Y el libro de visitas. Firme, firme.', 'normal', {}, k='firme'),
   S('Hay muchos nombres tachados.', 'normal', SAR, k='tachados'),
   L('niscalo', 'Se fueron.', 'normal', {}, k='sefueron', hold=.6),
   S('¿Adónde?', 'normal', {}, k='adonde'),
   L('aldea', '...A cenar.', 'coro', {}, k='acenar', hold=.9), P(1.4, 'risitas'),
   S('Ja. Humor de pueblo. Me encanta.', 'normal', RIS, k='humor', hold=.6), P(1.4)]),
 # ============================== 3 · LA SETA MAYOR ==============================
 # casa: té y galletas · trampilla: sube el cofre · lengua: la lengua de pergamino · firma1..4 · cierra: la trampilla
 ('SKMAY', 0.3, [P(3.2, 'casa'),
   MY('Coma, coma, querido. Está usted en los huesos.', k='coma'),
   S('Gracias. ¿Por qué todo el mundo me dice que estoy en los huesos?', 'normal', SAR, k='huesos'),
   MY('Porque se nota, querido. Se nota mucho.', k='senota', hold=.6), P(1.2),
   MY('Querido, querido. Tenemos un problema, ¿sabe? Un monstruo.', k='problema'),
   S('¿Qué clase de monstruo?', 'normal', {}, k='clase'),
   MY('Uno viejo. Gruñón. Vive en el tronco hueco. Asusta a los visitantes.', k='gruñon'),
   S('Y quieren que lo eche.', 'normal', {}, k='eche'),
   MY('Queremos que lo eche. Pagamos bien.', k='pagamos', hold=.6), P(.8, 'palmada'), P(2.0, 'trampilla'), P(1.2, 'lengua'),
   PL('Contrato de servicios, modalidad hospitalidad completa. Firme aquí, aquí, y aquí. Y aquí, abajo, en la letra pequeña.', k='contrato'),
   P(.7, 'firma1'), P(.6, 'firma2'), P(.6, 'firma3'), P(.9, 'firma4'),
   PL('...No lo ha leído.', k='noleido', mood='bajito'),
   S('¿Hace falta?', 'normal', SAR, k='falta'),
   PL('Nunca hace falta. Hasta que hace falta.', k='nunca', hold=.7), P(1.8, 'cierra')]),
 # ============================== 4 · EL CONTRATO (el tronco hueco) ==============================
 # camino · aviso: Grímr avisa · entra: gritando · dentro: el Hongo haciendo punto · miran · combate · culo
 ('SKTRO', 0.3, [P(3.0, 'camino'), G('Peligro, delante.', k='delante'), P(1.0, 'desenvaina'), P(1.4, 'entra'), P(2.4, 'dentro'), P(1.6, 'miran'),
   HG('...Otro.', k='otro'),
   S('¡En guardia, monstruo!', 'grito', {}, k='guardia'),
   HG('Siéntate, chaval.', k='sientate', hold=.4), P(9.0, 'combate'), P(1.6, 'culo'),
   HG('¿Has firmado algo?', k='firmado'),
   S('...Un contrato. Cuatro veces.', 'agotado', DOL, k='cuatro'),
   HG('¿Lo leíste?', k='leiste'),
   S('...¿Por qué todo el mundo me pregunta eso?', 'normal', SAR, k='todos'),
   HG('Llevo cuarenta años en este tronco avisando a los forasteros. Me llaman monstruo porque les estropeo la cena.', k='cuarenta'),
   S('¿Y qué tejes?', 'normal', {}, k='tejes'),
   HG('Bufandas. Para los que se escapan. Los que se van, siempre tienen frío.', k='bufandas', hold=.6),
   S('...¿Cuántas has hecho?', 'bajito', {}, k='cuantas'),
   HG('Tres.', k='tres', hold=1.0), P(1.6, 'mira_ovillos'),
   HG('Ve al sótano de la Mayor. Pregúntale al cofre por la cláusula catorce.', k='catorce', hold=.8), P(1.4)]),
 # ============================== 4b · EL ANOCHECER (SKI y Grímr, tranquilos) ==============================
 # sombrero: SKI sentado en el sombrero de una seta, al anochecer, Brusca al lado · encienden: las setas se encienden una a una · parches: se mira el éter
 ('SKNOC', 0.3, [P(4.0, 'sombrero'), P(2.6, 'encienden'),
   S('Grímr.', 'bajito', {}, k='grimr'),
   G('...', k='puntos', hold=.6),
   S('Cuando me hago daño... ¿a ti te duele?', 'bajito', {}, k='duele'),
   G('No.', k='no1'),
   S('¿Y a mí?', 'bajito', {}, k='ami'),
   G('Tampoco.', k='tampoco', hold=.9), P(1.8, 'parches'),
   S('Eso es lo que me preocupa.', 'bajito', TRI, k='preocupa', hold=.8), P(2.4, 'silencio'),
   S('...¿Y lo que se queda negro? ¿Sigue siendo mío?', 'bajito', {}, k='mio'),
   G('Está anotado.', k='anotado', hold=.9), P(1.4),
   S('Eso no es una respuesta.', 'normal', SAR, k='respuesta'),
   G('Es la única que hay.', k='unica', hold=1.0), P(2.0, 'brusca'),
   S('...Vamos a por ese cofre.', 'normal', {}, k='vamos', hold=.5), P(2.0, 'bajan')]),
 # ============================== 5 · EL SÓTANO ==============================
 # noche: la aldea brilla en azul · cuela · sotano: estanterías de contratos · pliego: encadenado
 ('SKSOT', 0.3, [P(3.6, 'noche'), P(2.6, 'cuela'), P(3.0, 'sotano'), P(1.8, 'pliego'),
   S('Cláusula catorce.', 'bajito', {}, k='clausula'),
   PL('El forastero, en agradecimiento por la hospitalidad recibida, se compromete a ser la cena.', k='cena', mood='normal'),
   S('...¿La cena de quién?', 'normal', ALR, k='dequien'),
   PL('De todos. Hay salsa.', k='salsa', hold=.7),
   S('Eso no lo ponía.', 'normal', ALR, k='noponia'),
   PL('Lo ponía. En la letra pequeña. Yo hago una letra pequeña preciosa.', k='preciosa', hold=.6), P(1.6, 'come'),
   PL('¡Eso es un archivo!', k='archivo', mood='grito'),
   S('¿Por qué escribes esto?', 'normal', {}, k='porque'),
   PL('Porque me tienen aquí. Yo solo quiero redactar en paz. Contratos honrados. Con márgenes.', k='margenes', mood='bajito', hold=.6),
   S('...¿Quieres salir de aquí?', 'normal', {}, k='salir'),
   PL('¿Adónde? Soy un cofre. No tengo piernas. Tengo bisagras.', k='bisagras'),
   S('Yo te llevo.', 'normal', {}, k='llevo'),
   PL('¿Con contrato?', k='concontrato'),
   S('Con lo que quieras.', 'normal', RIS, k='loquequieras', hold=.4), P(2.6, 'cadena'), P(1.0)]),
 # ============================== 6 · LA CENA ==============================
 # trampilla: se abre · antorchas: aldeanos, amanitas, el rebozuelo con cucharón
 ('SKCEN', 0.2, [P(1.6, 'trampilla'), P(2.4, 'antorchas'),
   MY('Querido. La mesa está puesta.', k='mesa'),
   S('He leído la cláusula catorce.', 'normal', {}, k='leido'),
   MY('Oh. Eso es un poco incómodo.', k='incomodo'),
   S('Bastante.', 'normal', SAR, k='bastante'),
   MY('Pero firmaste.', k='firmaste'),
   PL('Firmaste. Cuatro veces.', k='cuatroveces', mood='bajito'),
   S('Pliego, ¿hay alguna forma legal de salir de esto?', 'prisa', ALR, k='legal'),
   PL('Una. Huir.', k='huir'),
   S('¿Eso es legal?', 'normal', ALR, k='eslegal'),
   PL('No. Pero es rápido.', k='rapido', hold=.4), P(1.0, 'arranca')]),
 # ============================== 7 · HUIR ES UNA TÉCNICA (persecución) ==============================
 # corre · amanitas: le cortan (esquiva, rueda) · redes: de micelio · cucharon: el bumerán · hombro: el éter · puente: llegan
 ('SKHUI', 0.0, [P(4.6, 'corre'), S('¡Esto es una técnica!', 'grito', ALR, k='tecnica', hold=.2), P(4.6, 'amanitas'),
   PL('¡Los baches! ¡Cuidado con los baches!', k='baches', mood='grito'),
   S('¡Huir es una técnica!', 'grito', {}, k='huirtec', hold=.2), P(4.6, 'redes'), P(3.6, 'cucharon'),
   S('¡Ay!', 'grito', DOL, k='ay', hold=.2), P(3.0, 'tejados'),
   PL('¡Izquierda! ¡No, mi izquierda!', k='izquierda', mood='grito', hold=.2), P(3.0, 'callejon'),
   S('¡Tu izquierda es mi derecha!', 'grito', ALR, k='derecha', hold=.2), P(2.6, 'hombro'),
   G('Hombro izquierdo. Se anota.', k='hombroG'),
   S('¡Huir bien es un arte!', 'grito', RIS, k='arte', hold=.2), P(4.6, 'puente')]),
 # ============================== 8 · EL PUENTE DE RAÍCES ==============================
 # combate · parada: su primer golpe bueno (contra) · mira: mira la espada sorprendido · corta: las raíces · caen: las amanitas al barranco
 # otro_lado: la Seta Mayor con el contrato · come: Brusca se lo come
 ('SKPUE', 0.2, [P(3.0, 'llegan'), L('amanita', '¡Alto en nombre de la cena!', 'grito', {}, k='alto', hold=.3), P(13.5, 'combate'), P(1.6, 'parada'), P(2.0, 'mira'),
   S('...Oh.', 'bajito', ALR, k='oh', hold=.6), P(2.4, 'corta'), P(3.6, 'caen'), P(2.6, 'otro_lado'),
   MY('Un contrato es un contrato, querido.', k='uncontrato'),
   PL('Cláusula catorce, párrafo dos. Este contrato pierde su validez si el documento original resulta...', k='parrafo', hold=.2), P(1.6, 'come'),
   PL('...ingerido.', k='ingerido', hold=.6),
   MY('...Eso no lo ponía.', k='noloponia'),
   PL('Lo ponía. En la letra pequeña. Yo hago una letra pequeña preciosa.', k='preciosa2', hold=.8), P(1.2)]),
 # ============================== 9 · LO QUE QUEDA ==============================
 ('SKQUE', 0.3, [P(2.0, 'hongo'),
   HG('Ya era hora.', k='hora', hold=.6), P(1.6, 'bufanda'),
   HG('Toma. La cuarta.', k='cuarta', hold=.6),
   S('...Gracias.', 'bajito', TRI, k='gracias', hold=.8), P(1.6, 'aldeanos'),
   L('niscalo', '...¿Entonces no hay cena?', 'bajito', {}, k='nocena'),
   HG('Hay sopa. De verduras.', k='sopa', hold=.6),
   L('aldea', '...Sopa.', 'coro', {}, k='sopa2', hold=.8), P(2.0, 'sienta'),
   PL('He redactado un contrato nuevo. Escribano personal de SKI. Sueldo: a convenir. Márgenes: generosos.', k='nuevo'),
   S('¿Hay letra pequeña?', 'normal', SAR, k='pequena'),
   PL('Siempre hay letra pequeña.', k='siempre'),
   S('...Firmo.', 'normal', {}, k='firmo'),
   PL('¿Sin leer?', k='sinleer'),
   S('Contigo, sí.', 'normal', RIS, k='contigo', hold=.6), P(1.8, 'brusca'), P(1.0)]),
 # ============================== 10 · EL SIGUIENTE SALTO ==============================
 # brilla · cierra: Pliego se cierra de golpe · cae · almacen: un segundo, el frasco «Hombro izq.» · desierto: lo que nada bajo la arena
 ('SKSAL2', 0.2, [P(1.2, 'brilla'),
   PL('¡¿Qué es eso?!', k='quees', mood='grito'),
   S('Nada. Grímr, que elige.', 'normal', SAR, k='elige'),
   G('Peligro.', k='peligro2', hold=.5), P(1.2, 'cae'), P(2.4, 'almacen'),
   PL('...¿Quién lleva el inventario aquí?', k='inventario'),
   G('Yo.', k='yo', hold=.5),
   PL('Pésima caligrafía.', k='caligrafia', hold=.6), P(1.6, 'frasco'), P(1.4, 'cae2'), P(3.4, 'desierto')]),
 # ============================== TARJETA FINAL ==============================
 ('SKFIN', 0.4, [P(.6, 'piedra'), G('Éter: cinco por ciento.', k='eter5', hold=.8), G('Se anota.', k='seanota2', hold=1.2), P(3.0, 'creditos'), P(6.0)]),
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
          '   SKI · CAPÍTULO 2 · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano)',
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

"""Gotea otro día · el guion hablado → src/06_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (Q*.A, Q*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/06_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: QPRE.yo es el segundo en que Cícero levanta la mano; QPRE.yoE, cuando se cierra su caja.
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'fiscal': 21}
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
RAM = {'spy': True}
H, S_, W_ = {'happy': True}, {'sad': True}, {'wide': True}
RT = {'tired': True}
SCENES = [
 # PRÓLOGO · la copistería de la Torre Sinergia, de madrugada
 ('QPRO', 1.2, [R('3:00', 'TORRE SINERGIA · PLANTA 50 · COPISTERÍA', '#b8c8ff'), P(2.8), P(3.0, 'lona'),
   L('trizas', 'La prensa de Villapliego. Lote cuarenta y siete.', 'fiscal', {}, k='lote'),
   L('becario', 'Titular uno: La presa no aguanta.', 'bajito', {}, k='t1'), L('becario', 'Titular dos: Rosa Mijares se fuga.', 'bajito', {}, k='t2'),
   L('trizas', 'Con su cabecera. Con su letra.', 'fiscal', {'smug': True}, k='cabecera'),
   L('trizas', 'Lo que no conviene, se tritura.', 'fiscal', {}, k='frase', hold=.4), L('trizas', 'Y lo que conviene...', 'fiscal', {'smug': True}, k='conviene'), P(1.4, 'golpe'),
   L('trizas', '...se imprime.', 'fiscal', {'smug': True}, k='imprime', hold=.6), P(3.0, 'pliego'),
   L('becario', '¿Y si se nota?', 'bajito', {}, k='nota'), L('trizas', 'Nadie mira las letras.', 'fiscal', {'smug': True}, k='letras', hold=.6), P(1.6)]),
 ('QTTL', 0, [P(11.0)]),
 # ACTO I · una mañana normal: el Eco de verdad, y la g
 ('QMAN', .8, [R('6:30', 'CALLE DE MOLDE, 1 · LUNES 30 DE NOVIEMBRE', '#ffd8a0'), P(3.0, 'prensa'),
   L('pipa', '¡Buenos días, señor Plomo! ¿Ya está el de hoy?', 'prisa', H, k='pipa'), L('cicero', 'Recién salido. Con letras nuevas, de las tuberías.', 'normal', H, k='g'),
   L('pipa', '¿Y las viejas?', 'normal', {}, k='que'), P(1.4, 'muestra'),
   L('cicero', 'En Villapliego. Con una g que se me cayó en el ochenta y seis.', 'lento', H, k='mellado'), L('cicero', 'Se le melló el rabito. Cada imprenta deja su huella, Pipa.', 'lento', H, k='huella'),
   L('pipa', '¡Como un dedo!', 'prisa', H, k='dedo', hold=.4), P(2.6, 'reparte'), P(.6)]),
 # dos Ecos en el quiosco
 ('QKIO', .8, [R('8:00', 'CALLE ALMAGRE · EL QUIOSCO DE ANSELMO', '#ffe08a'), P(2.8, 'pilas'),
   L('anselmo', 'Dos pilas. Y yo solo encargué una.', 'normal', W_, k='dos'),
   L('carmen', '¡La presa no aguanta!', 'grito', W_, k='titular'), L('mateo', '¿Y Rosa Mijares se ha fugado?', 'prisa', W_, k='rosa'), P(2.4, 'corren'),
   L('cicero', 'Yo no he escrito esto.', 'normal', W_, k='noyo'), L('anselmo', 'Es su cabecera, señor Plomo. Y su letra.', 'normal', S_, k='letra'),
   L('cicero', '...Es mi letra.', 'triste', S_, k='mia', hold=.8), P(1.4)]),
 # el pánico: Almagre se cree el falso
 ('QPAN', .6, [P(1.0, 'presa'), L('fermin', '¡A la presa! ¡Sacos! ¡Sacos!', 'prisa', W_, k='fermin'), P(1.6, 'radio'),
   L('lola', 'Eh... aquí Radio Medialuna. No sé qué leeros hoy.', 'bajito', S_, k='lola'), L('lola', 'Hay dos Ecos y dicen cosas distintas. Literal.', 'bajito', S_),
   P(1.4, 'cocina'), L('valeria', '¿Y si Cícero trabaja para Sinergia?', 'normal', {}, k='valeria'), L('teo', 'No digas eso.', 'normal', S_, k='teo'),
   L('valeria', 'Lo dice el periódico.', 'normal', {}, k='dice', hold=.6), P(1.6)]),
 # A.L.M.A.: alguien de dentro
 ('QALM', .8, [R('9:30', 'A.L.M.A.', '#b8c8ff'), P(3.0, 'gotas'),
   L('lina', 'Jefe, el falso dice lo de la presa.', 'normal', {}, k='lina'), L('lina', 'Y lo del cajón de Rosa. Eso solo lo dijimos aquí.', 'normal', W_, k='aqui'),
   L('ramiro', 'Alguien de dentro.', 'tecnico', RT, k='dentro'), L('botones', 'Planta uno: yo no he sido.', 'normal', {}, k='botones'), L('botones', 'Planta dos: tampoco.', 'normal', {}),
   L('rosa', 'Yo no salgo de esta jaula, Lagos.', 'normal', {}, k='rosa'), L('beige', 'Por orden: ¿quién trabajó para Sinergia?', 'normal', {}, k='beige'), P(2.2, 'miradas'),
   L('lina', '...¿Yo? ¿Porque fui becaria?', 'triste', S_, k='yo'), L('lina', 'La cuarenta y siete. Como el lote.', 'triste', S_, k='lote'), L('ramiro', 'Lina...', 'tecnico', RT, k='ramlina'), P(.8),
   L('lina', 'Me voy a casa.', 'bajito', S_, k='va', hold=.6), P(4.0, 'sale'), P(.6)]),
 # la imprenta: la g mellada
 ('QIMP', .8, [R('11:00', 'CALLE DE MOLDE, 1', '#ffe08a'), P(2.8, 'desmonta'),
   L('cicero', 'Si no me creen, que lo vean.', 'normal', S_, k='vean'), L('fermin', '¿Y si es verdad lo de la presa?', 'normal', W_, k='fermin'),
   L('pipa', 'Señor Plomo... ¿y la huella?', 'normal', {}, k='pipa'), L('cicero', 'Mis g de aquí son nuevas. Todas perfectas.', 'lento', {}, k='g'), P(2.4, 'lupa'),
   L('pipa', '¡Aquí! ¡En el falso! ¡Otra g con el rabito roto!', 'prisa', W_, k='aqui'),
   L('cicero', 'Mi g de Villapliego. La del ochenta y seis.', 'normal', W_, k='otra'), L('cicero', 'Lo imprimen con mi prensa.', 'lento', S_, k='prensa', hold=.6),
   L('pipa', '¡Pues es una huella! ¡Como un dedo!', 'prisa', H, k='dedo', hold=.5), P(1.2)]),
 # la plaza: llegan los hijos
 ('QHIJ', .8, [R('13:00', 'PLAZA MAYOR', '#ffe08a'), P(3.0, 'coche'),
   L('titular', '¡Hola, Almagre! Headline y Cover.', 'movil', H, k='hola'), L('portada', 'Noticias rápidas. Sin papel. Sin esperar.', 'movil', H, k='rapidas'),
   L('titular', 'Y las que no os gustan... también.', 'movil', {}, k='tambien'), L('prospero', '¿Y quién les paga a ustedes?', 'normal', {}, k='pros'),
   L('portada', 'Eso no sale en titulares.', 'movil', H, k='paga', hold=.4), P(3.0, 'mira'),
   L('portada', '...Hola, papá.', 'movil', {}, k='papa', hold=.6), L('cicero', '...', 'triste', S_, k='cic', hold=1.0), P(2.2)]),
 # A.L.M.A. de noche: la gotera
 ('QGOT', .8, [R('23:00', 'A.L.M.A.', '#b8c8ff'), P(3.6, 'corcho'),
   L('rosa', 'Lagos. ¿Qué frases han salido?', 'bajito', {}, k='rosa'), L('ramiro', 'Las que dijimos junto a los cubos.', 'tecnico', RT, k='cubos'),
   L('rosa', 'Una gota golpeada se parte en dos.', 'bajito', {}, k='regla'), L('rosa', 'Y una gota en un cubo... oye todo lo que cae.', 'bajito', {}, k='oye'),
   L('rosa', '...¿Dónde gotea, Lagos?', 'bajito', {}, k='gotea', hold=.6), P(3.4, 'escucha'), P(2.2, 'cubo'),
   L('gota', '¡Glup!', 'grito', W_, k='glup', hold=.4), L('ramiro', '...Cuac.', 'tecnico', RT, k='cuac', hold=.6), P(1.0)]),
 # la trampa
 ('QTRA', .4, [L('ramiro', 'Mañana a las ocho, el alcalde vende la presa.', 'tecnico', {}, k='mentira'), L('rosa', 'Muy alto, Lagos.', 'bajito', H, k='alto', hold=.6), P(1.8, 'manana'),
   R('5:00', 'CALLE ALMAGRE · MARTES 1 DE DICIEMBRE', '#b8c8ff'), P(3.0, 'vigila'),
   L('anselmo', 'Jefe... ¿está dormido?', 'bajito', {}, k='dormido'), L('ramiro', 'Zzz...', 'sueno', {'sleep': True}, k='zzz'), P(3.4, 'furgon'),
   L('anselmo', '¡Jefe! ¡Una furgoneta!', 'prisa', W_, k='furgon2'), L('anselmo', 'Pone Headline y Cover.', 'normal', W_, k='pone'), L('ramiro', '...Cuac.', 'tecnico', RT, k='cuacv', hold=.6), P(1.4, 'amanece'),
   R('8:00', 'CALLE ALMAGRE', '#ffe08a'), P(2.8, 'falso'),
   L('anselmo', '¡El alcalde vende la presa a las ocho!', 'grito', W_, k='anselmo'), L('prospero', '¿¡Que yo qué!?', 'grito', W_, k='pros'), P(1.4, 'lina0'),
   L('lina', 'Yo no puedo mojarme, jefe.', 'bajito', {}, k='lina'), L('lina', 'Por eso no podía ser yo.', 'bajito', {}, k='lina2'),
   L('ramiro', '...Lo sé. Perdón.', 'tecnico', {}, k='perdon', hold=.6), P(1.6)]),
 # la edición especial
 ('QESP', .8, [R('10:00', 'CALLE DE MOLDE, 1', '#ffe08a'), P(2.8, 'componen'),
   L('cicero', 'Edición especial. Que se vea la g.', 'normal', H, k='g'), L('beige', 'Las letras, por orden de aparición.', 'normal', H, k='beige'), P(4.0, 'tirada'),
   L('lola', '¡Holiii! Edición especial de El Eco. El de verdad.', 'prisa', H, k='lola'),
   L('lola', 'Mirad la g. Si tiene el rabito roto, es de Sinergia.', 'normal', H, k='mirad', hold=.5), P(4.0, 'lupas'), P(.6)]),
 # las patadas
 ('QPAT', .8, [R('12:00', 'PLAZA MAYOR', '#ffe08a'), P(2.6, 'llega'),
   L('trizas', 'Esta edición queda requisada.', 'fiscal', {}, k='requisa'), L('trizas', 'Lo que no conviene, se tritura.', 'fiscal', {'smug': True}, k='tritura'), P(1.6, 'ramiro'),
   L('ramiro', 'Cuac.', 'grito', {}, k='cuac', hold=.4), P(5.4, 'pelea'), L('tarifa', 'Salida de Almagre: tarifa doble.', 'normal', {}, k='tarifa'), P(3.8, 'vuelan'),
   L('severino', 'Doy fe.', 'lento', {'card': True}, k='doyfe', hold=.6), P(1.2)]),
 # el padre y los hijos
 ('QPAD', .8, [L('cicero', 'Titular. Portada.', 'lento', {}, k='nombres'), L('titular', 'Headline, papá.', 'movil', {}, k='head'),
   L('cicero', 'Para mí sois Titular y Portada.', 'normal', {}, k='sois'), L('cicero', 'Las letras no se venden al peso.', 'lento', S_, k='peso'),
   L('cicero', 'Tomad. Vuestra parte.', 'normal', {}, k='parte'), P(2.0, 'monedas'), L('portada', '...Papá.', 'movil', {}, k='papa', hold=.8), P(4.0, 'coche'), P(.6)]),
 # epílogo: la gotera tapada
 ('QEPI', .8, [R('22:00', 'A.L.M.A.', '#b8c8ff'), P(2.6, 'tetera'),
   L('tetera', 'Gotera tapada, cielo.', 'normal', H, k='tapada'), L('rosa', 'Ahora sí puede dormir, Lagos.', 'bajito', H, k='dormir', hold=.6), P(4.0, 'silencio'), P(4.0, 'manta'), P(2.0)]),
 ('QJUN', .8, [L('junta', 'Nos han tapado la gotera.', 'lento', k='tapado'), L('junta', 'Y han echado a Trizas.', 'lento'), L('junta', '...A patadas.', 'lento', k='patadas', hold=.6),
   P(.8), L('junta', 'Busquen otra.', 'lento', k='otra', hold=.6), P(1.4, 'cajon'), P(1.2)]),
 ('QCAR', 0, [P(15.0)]),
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
          '   GOTEA OTRO DÍA · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena Q* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

"""De molde · el guion hablado → src/06_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (Q*.A, Q*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/06_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: QPRE.yo es el segundo en que Cícero levanta la mano; QPRE.yoE, cuando se cierra su caja.
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11}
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
SCENES = [
 # PRÓLOGO · Villapliego: el regalo, el autobús y el camión gris
 ('QPRO', 1.4, [R('8:00', 'VILLAPLIEGO · LUNES 16 DE NOVIEMBRE', '#f0d8a8'), P(3.2, 'abre'),
   L('cicero', 'Buenos días, letras.', 'lento', H, k='buenos', hold=.6), P(1.4, 'suena'),
   L('portada', '¡Papá! ¡Sorpresa!', 'movil', H, k='llamada'), L('titular', 'Un viaje a Almagre. Sol y playa.', 'movil', H),
   L('portada', 'Treinta años sin vacaciones. Te lo mereces.', 'movil', H), L('cicero', '¿Y la imprenta?', 'normal', W_, k='imprenta'),
   L('titular', 'Nosotros nos encargamos.', 'movil', H), L('cicero', '...¿Vosotros?', 'lento', {}, hold=.5),
   L('titular', 'Y no me llames Titular. Ahora soy Headline.', 'movil', {}, k='headline'), L('portada', 'Y yo, Cover. ¡Besitos!', 'movil', H, hold=.4),
   P(1.0, 'cuelgan'), P(5.0, 'bus'), L('cicero', 'Hasta el lunes, letras.', 'lento', H, k='hasta', hold=.5), P(4.4, 'arranca'),
   P(3.6, 'camion'), L('becario', '¿Esto a la nube?', 'normal', {}, k='nube'), L('becario', 'A la chatarra.', 'normal', {}, hold=.6), P(2.6, 'vendido'), P(1.0)]),
 ('QTTL', 0, [P(12.0)]),
 # ACTO I · el quiosco sin periódico
 ('QKIO', 1.0, [R('10:00', 'CALLE ALMAGRE · EL QUIOSCO DE ANSELMO', '#ffe08a'), P(2.8),
   L('carmen', '¿Ha llegado El Eco, Anselmo?', 'normal', {}, k='carmen'), L('anselmo', 'Tampoco hoy.', 'lento', S_),
   L('anselmo', 'Lo imprimían en Rejilla. En la copistería de Sinergia.', 'normal', {}),
   L('carmen', 'Y Sinergia, non grata.', 'normal', {}), L('anselmo', 'Este es el último.', 'lento', {}, k='ultimo'),
   L('anselmo', 'La becaria se lo llevó de paraguas.', 'normal', {}, k='paraguas'), P(1.0, 'gota'), L('carmen', '...Se lee la mitad.', 'normal', {}), P(1.0)]),
 # la plaza: la libreta del alcalde
 ('QPZA', 1.0, [R('11:00', 'PLAZA MAYOR', '#ffe08a'), P(2.6),
   L('prospero', '¡Vecinos de Almagre!', 'prisa', H, k='pros'), L('prospero', 'Sinergia ya no manda aquí. Ahora toca valernos solos.', 'prisa', H),
   L('prospero', 'Uno: la luz.', 'normal', H, k='uno'), L('prospero', 'La presa es nuestra. El cable a Rejilla, se corta.', 'normal', {}),
   L('prospero', 'Dos: la playa. ¡Turistas!', 'prisa', H, k='dos'),
   L('prospero', 'Tres: calles. Almagre es más grande que su calle.', 'normal', H, k='tres'),
   L('severino', 'Doy fe: hay sitio para cuatro calles más.', 'normal', {'card': True}),
   L('prospero', '¡Hacen falta manos!', 'grito', H, k='manos', hold=.5), P(2.0, 'alzan'), P(.6)]),
 # el autobús de la línea 12: los primeros turistas
 ('QBUS', .8, [P(3.6, 'bus'), L('fermin', '¡Los primeros turistas!', 'prisa', H, k='turistas'), P(1.2, 'baja'),
   L('fermin', '¡Bienvenido a Almagre, señor!', 'prisa', H, k='folleto'), P(1.6, 'lee'),
   L('cicero', 'Mala tinta...', 'normal', {}, k='tinta'), L('cicero', '...pero buena intención.', 'normal', H, hold=.4),
   L('fermin', '¿Lo va a triturar?', 'normal', S_, k='triturar'), L('cicero', '¿Triturar? Lo voy a guardar.', 'normal', H, k='guardar', hold=.5), P(1.6, 'guarda'), P(.6)]),
 # la playa y la llamada
 ('QPLY', 1.0, [R('12:30', 'LA PLAYA', '#ffe08a'), P(6.0, 'gorro'),
   L('cicero', 'Treinta años sin ver el mar.', 'lento', H, k='mar', hold=.8), P(2.4, 'suena'),
   L('portada', 'Papá. Tenemos que hablar.', 'movil', {}, k='hablar'), L('titular', 'No vuelvas.', 'movil', {}, k='novuelvas', hold=.5),
   L('cicero', '...¿Cómo?', 'lento', W_), L('portada', 'Hemos vendido la imprenta. Y la casa.', 'movil', {}, k='vendido'),
   L('titular', 'Y las letras. Al peso.', 'movil', {}), L('cicero', 'Las letras eran de vuestro abuelo.', 'triste', S_, k='abuelo'),
   L('portada', 'Papá, ya nadie lee papel.', 'movil', {}, k='papel'), L('titular', 'Te mandamos tu parte.', 'movil', {}, k='parte'), P(1.6, 'clin'),
   L('cicero', '...Cinco.', 'triste', S_, k='cinco', hold=.6), L('portada', 'Besitos. Cover.', 'movil', H), L('titular', 'Headline. Fuera.', 'movil', {}, k='fuera'),
   P(1.0, 'cuelgan'), P(6.4, 'silencio'), P(.6)]),
 # el paseo: todo el mundo tiene trabajo
 ('QPAS', .8, [R('16:00', 'CALLE ALMAGRE', '#ffd8a0'), P(4.0, 'anda'),
   L('fermin', '¡Me han dado trabajo! ¡Peón de la calle nueva!', 'prisa', H, k='fermin'), P(2.4),
   L('ines', 'Y a mí, de socorrista.', 'normal', H, k='ines'), L('mateo', 'Yo pinto las farolas.', 'normal', H, k='mateo'), P(2.0, 'villanos'),
   L('beige', 'A la presa, por orden de altura.', 'normal', H, k='beige'), L('tempano', 'Yo, el último. Soy el más fresco.', 'normal', H), P(3.6, 'cartel'),
   P(5.0, 'fuente'), L('cicero', '...', 'triste', S_, k='llora', hold=1.6), P(4.4)]),
 # la pregunta
 ('QPRE', .6, [L('prospero', '¡Peones, asignados! ¡Socorristas, asignados!', 'prisa', H, k='pros'), L('prospero', 'La presa, para A.L.M.A.', 'normal', H),
   L('prospero', 'Y queda lo último.', 'normal', {}, k='ultimo'), L('prospero', 'El periódico. Sin Eco, no nos enteramos de nada.', 'normal', S_, k='eco'),
   P(.8, 'levanta'), L('cicero', 'Lo harán con Sinergia. Es lo obvio.', 'pensar', S_, k='piensa', hold=.5), P(1.0, 'sienta'),
   L('severino', '¿Lo pedimos a Rejilla, como siempre?', 'normal', {'card': True}, k='rejilla'),
   L('prospero', '¡Ni hablar! Sinergia es non grata.', 'grito', {}, k='nongrata'), L('cicero', '...¿Non grata?', 'bajito', W_, k='oye', hold=.5),
   L('prospero', 'Sin Sinergia. Sin máquinas de Rejilla.', 'normal', {}),
   L('prospero', '¿Alguien sabe hacer un periódico desde cero?', 'normal', {}, k='pregunta'), L('prospero', 'A mano. Letra a letra.', 'lento', {}, k='amano', hold=.6),
   P(2.6, 'silencio'), L('cicero', '...Yo.', 'bajito', W_, k='yo', hold=.8), P(1.6, 'giran'),
   L('cicero', 'Cícero Plomo. Cajista. Cuarenta años componiendo.', 'normal', {}, k='presenta'),
   L('prospero', '¿Y su imprenta, señor Plomo?', 'normal', {}), L('cicero', '...La han vendido.', 'triste', S_, k='vendida', hold=.6), P(1.4),
   L('prospero', 'Pues hacemos otra.', 'normal', H, k='otra', hold=.8), L('clemencia', 'Tome, señor. Para los ojos.', 'normal', H, k='panuelo'), P(1.6)]),
 # desde cero: la imprenta en la calle nueva
 ('QOBR', .6, [R('MARTES', 'CALLE NUEVA · DÍA 1', '#ffd8a0', 3.2), P(3.4, 'obra'),
   L('tetera', 'Una prensa de uvas, cielo. Del abuelo de Hortensia.', 'normal', H, k='prensa'), L('cicero', 'Así empezó todo. Con una prensa de vino.', 'normal', H),
   L('secamanos', 'Las tuberías viejas de A.G.U.A. Plomo del bueno.', 'normal', H, k='plomo'), L('secamanos', '¡Fuuu!', 'grito', H, k='fuu'), P(1.4, 'cuela'),
   M('dia2'), R('MIÉRCOLES', 'CALLE NUEVA · DÍA 2', '#ffd8a0', 3.2), P(2.6),
   L('beige', 'Mayúsculas, arriba. Minúsculas, abajo. Por orden.', 'normal', H, k='beige'),
   L('cicero', 'Por eso se llaman caja alta y caja baja.', 'normal', H, k='caja'),
   L('pipa', '¿Me enseña a escribir con plomo?', 'prisa', H, k='pipa'), P(2.4, 'compone'),
   L('pipa', '¡Está al revés!', 'prisa', W_, k='reves'), L('cicero', 'Todo se compone al revés...', 'lento', H, k='regla'), P(1.4, 'sello'),
   L('cicero', '...para que salga al derecho.', 'lento', H, k='derecho', hold=.6), L('pipa', '¡Pipa! ¡Pone Pipa!', 'prisa', H, hold=.4),
   M('dia3'), R('JUEVES', 'CALLE NUEVA · DÍA 3', '#ffd8a0', 3.2), P(2.6),
   L('prospero', '¿Y cómo llamamos a la calle?', 'normal', H, k='nombre'), L('pipa', '¡Calle de Molde!', 'grito', H, k='molde'), L('severino', 'Doy fe.', 'lento', {'card': True}, hold=.5),
   P(2.6, 'placa'), P(.6)]),
 # la presa al atardecer: el corte
 ('QPRS', .8, [R('19:00', 'LA PRESA DEL NORTE · VIERNES 20', '#ffc890'), P(2.6, 'posiciones'),
   L('ramiro', 'Posiciones.', 'tecnico', RAM, k='posic', hold=.5), P(2.6, 'toman'),
   L('tarifa', 'Sinergia nos vendía nuestra propia agua.', 'normal', {}, k='factura'), L('tarifa', 'En vatios.', 'normal', {}, hold=.5),
   L('ramiro', 'Si Sinergia viene, viene por el cañón.', 'tecnico', RAM, k='canon'), P(2.4, 'tension'),
   L('botones', '¿Corto?', 'normal', {}, k='corto'), L('ramiro', 'Corta.', 'tecnico', RAM, k='corta', hold=.4), P(2.0, 'clonc'),
   P(5.4, 'nada'), L('beige', '¿Ya?', 'normal', {}, k='ya'), L('ramiro', 'Ya.', 'tecnico', RAM, hold=.6), P(1.4),
   L('botones', 'La turbina tarda una noche en arrancar.', 'normal', {}, k='turbina'), L('tarifa', 'Una noche sin luz. Gratis.', 'normal', H),
   L('ramiro', '...Me voy a dormir.', 'sueno', RAM, k='dormir', hold=.6), P(3.0, 'se_va'), P(.6)]),
 # el apagón: la plaza a oscuras
 ('QAPA', .8, [R('21:00', 'ALMAGRE · SIN LUZ', '#b8c8ff'), P(2.4, 'oscuro'),
   L('lola', 'Aquí Radio Almagre... ¿Hola?', 'normal', {}, k='radio'), P(1.6, 'muerta'),
   L('fermin', '¿Nos ha atacado Sinergia?', 'prisa', W_, k='ataque'), L('carmen', '¡Dicen que se ha roto la presa!', 'prisa', W_), L('mateo', '¡Que se va a inundar todo!', 'prisa', W_),
   L('prospero', '¡Calma! ¡Es la turbina!', 'grito', {}, k='calma'), L('prospero', '...Pero no me oyen ni los de la fuente.', 'normal', S_),
   L('cicero', 'La prensa no se enchufa.', 'normal', {}, k='enchufa', hold=.6), P(1.4)]),
 # la imprenta a la luz de las velas
 ('QIMP', .8, [P(2.6, 'velas'), L('cicero', 'Cuatro líneas. Que lo entienda un niño.', 'normal', {}, k='lineas'),
   L('cicero', 'Una letra cada uno. De la caja al componedor.', 'normal', {}, k='cadena'), P(3.4, 'pasan'),
   L('fermin', '¡A! ¡L! ¡M!...', 'prisa', H, k='fermin'), L('pipa', '¡Fermín! ¡Al revés, que sale al derecho!', 'prisa', W_, k='pipa'), L('fermin', '...Ya sé hacerlo.', 'normal', {}, hold=.4),
   P(3.0, 'tinta'), L('tetera', 'La palanca, cielo. Todos a una.', 'normal', {}, k='palanca'), P(2.6, 'tiran'), P(1.6, 'pliego'),
   L('cicero', 'Se lee.', 'lento', H, k='seleee', hold=.8), P(4.0, 'tendido'), P(.6)]),
 # el reparto por las calles a oscuras
 ('QREP', .6, [P(3.4, 'corren'), L('anselmo', 'No es Sinergia. Es la turbina.', 'normal', {}, k='lee'), L('anselmo', 'La luz vuelve al amanecer.', 'normal', H),
   L('carmen', 'Pues habrá que esperar juntos.', 'normal', H, k='juntos'), P(5.0, 'velas'), P(.6)]),
 # el amanecer: la luz de Almagre
 ('QAMA', .6, [R('7:00', 'SÁBADO 21', '#ffd8a0'), P(4.0, 'turbina'), P(4.0, 'luces'),
   L('prospero', 'La luz de Almagre.', 'lento', H, k='luz', hold=.6), L('severino', 'Doy fe.', 'lento', {'card': True}, hold=.5), P(4.6, 'portada'), P(.6)]),
 # el cierre: el primer ejemplar
 ('QCIE', .6, [R('8:00', 'CALLE DE MOLDE, 1', '#ffe08a'), P(2.8, 'abre'),
   L('anselmo', 'El primero, para el quiosco.', 'normal', H, k='primero'), L('cicero', 'Una moneda.', 'normal', H, k='moneda'), P(1.2, 'paga'),
   P(3.2, 'lee'), L('anselmo', 'Ya lo he leído entero. Por si acaso.', 'normal', H, k='leido'), P(1.0, 'junta'),
   L('cicero', 'Seis.', 'normal', {}, k='seis'), L('cicero', 'Vamos subiendo.', 'normal', H, hold=.6),
   L('prospero', 'Bienvenido a Almagre, señor Plomo.', 'normal', H, k='bienvenido', hold=.6), P(2.0)]),
 # la radio: Lola lee El Eco al aire desde el estudio nuevo de Radio Medialuna, en la plaza
 ('QRAD', .8, [R('10:00', 'RADIO MEDIALUNA 88.8 · PLAZA MAYOR', '#ffb0d8'), P(2.8),
   L('lola', '¡Holiii, Almagre! Radio Medialuna, desde la plaza.', 'prisa', H, k='holi'),
   L('lola', 'Hoy, por primera vez en mi vida, os leo el periódico.', 'normal', H, k='leo'),
   L('lola', 'El Eco de Almagre. Compuesto a mano. Literal.', 'normal', H, k='literal'), P(1.0, 'hoja'),
   L('lola', '¡Almagre se enciende sola! ¡Qué titular, por favor!', 'prisa', H, k='titular'), P(2.4, 'oyentes'),
   L('lola', 'Lo hace un señor de Villapliego. En la Calle de Molde, uno.', 'normal', H, k='senor'),
   L('lola', 'Corred, que vuelan.', 'prisa', H, k='corred', hold=.6), P(2.8, 'escuchan'), P(.6)]),
 # la cola: todo Almagre compra el periódico
 ('QCOL', .6, [R('13:00', 'CALLE DE MOLDE, 1', '#ffe08a'), P(2.8, 'cola'),
   L('teo', '¡Dos, por favor! Uno es para la cocina.', 'prisa', H, k='teo'),
   L('tetera', 'Uno para mí, cielo. Y otro para Beige, que lo ordena.', 'normal', H, k='tetera'),
   L('fermin', '¿Sale mi foto?', 'normal', W_, k='fermin'), L('cicero', 'Sale su pala.', 'normal', H), L('fermin', '...Me vale.', 'normal', H, hold=.4),
   L('pipa', '¡La A de ALMAGRE la puse yo!', 'prisa', H, k='pipa'), P(2.6, 'pila'),
   L('cicero', 'Se acabaron.', 'normal', W_, k='acabaron'), L('prospero', 'Pues mañana, el doble.', 'normal', H, k='doble', hold=.6), P(1.6)]),
 # lo agridulce: de noche, solo; y alguien llama a la puerta
 ('QAGR', .8, [R('23:00', 'LA IMPRENTA', '#b8c8ff'), P(4.0, 'compone'), P(4.4, 'mira'), P(9.0, 'distribuye'), P(4.0, 'movil'), P(2.6, 'toc'), P(1.2)]),
 # la puerta: los vecinos, con Doña Paz
 ('QPUE', .6, [P(1.6, 'abre'),
   L('paz', 'Buenas noches, mijo. ¿Dónde va a dormir usted?', 'normal', {}, k='paz'),
   L('cicero', '...Aquí. Entre las letras.', 'bajito', S_, k='aqui'), L('anselmo', 'Eso nos parecía.', 'normal', {}, k='anselmo'),
   L('paz', 'En Almagre nadie se queda en la calle.', 'lento', H, k='nadie', hold=.6),
   L('carmen', 'Lo hemos pagado entre todos.', 'normal', H, k='pagado'), L('teo', 'Una moneda cada uno, de lo del periódico.', 'normal', H),
   L('cicero', '...¿Con mi periódico?', 'bajito', W_, k='mi'), L('anselmo', 'Con el nuestro.', 'normal', H, k='nuestro', hold=.6), P(1.4)]),
 # el Hotel Medialuna
 ('QHOT', .8, [R('23:40', 'HOTEL MEDIALUNA', '#ffc890'), P(2.8, 'entra'),
   L('paz', 'Habitación cinco. La de la ventana al mar.', 'normal', H, k='llave'),
   L('cicero', 'Yo... no sé cómo...', 'bajito', S_, k='nose'), L('paz', 'Pues no lo sepa. Duerma.', 'lento', H, k='duerma', hold=.6), P(3.4, 'bordado'),
   L('cicero', 'Gracias, Almagre.', 'lento', H, k='gracias', hold=.8), P(6.4, 'ventana'), P(1.0)]),
 ('QJUN', .8, [L('junta', 'Compramos la imprenta de Villapliego.', 'lento', k='compra'), L('junta', '¿Y el impresor?', 'lento'), L('junta', '...En Almagre.', 'lento', k='almagre'),
   L('junta', 'Imprimiendo.', 'lento', k='impr', hold=.6), P(1.4, 'cajon'), P(1.4)]),
 ('QCAR', 0, [P(16.0)]),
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
          '   DE MOLDE · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena Q* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '06_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

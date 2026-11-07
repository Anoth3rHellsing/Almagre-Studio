"""Las goteras son eternas · el guion hablado → src/07_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js: letras por segundo del ánimo y pausas en
comas, puntos y puntos suspensivos), así que los tiempos de cada escena (Q*.A, Q*.END y sus marcas) salen solos.
uso:  python dialogos.py            (escribe src/07_dialogos.js y enseña la línea de tiempo)
Las escenas leen sus marcas: QCAL.bum es el segundo del golpe; QCAL.bumE no existe (las pausas no tienen E).
"""
import os, json
here = os.path.dirname(os.path.abspath(__file__))
CPS = {'prisa': 30, 'normal': 22, 'tecnico': 17, 'bajito': 16, 'lento': 13, 'grito': 26, 'triste': 13, 'movil': 26, 'pensar': 15, 'sueno': 11, 'central': 19}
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
H, S_, W_, T_, B_ = {'happy': True}, {'sad': True}, {'wide': True}, {'tired': True}, {'blush': True}
SCENES = [
 # PRÓLOGO · la Junta de Sinergia, de noche: el mapa de Almagre y una cerilla que alguien deja encima
 ('QPRO', 1.2, [R('23:50', 'PLANTA 60 DE SINERGIA', '#b8c8ff'), P(3.2, 'mapa'),
   L('junta', 'La centralita nos oye. Desde la esquina.', 'lento', k='oye'), L('junta', 'Hay que cerrar esa gotera.', 'lento', k='gotera', hold=.8), P(2.6, 'cerilla'),
   L('junta', 'Primero, la esquina.', 'lento', k='esquina'), L('junta', 'El viernes, el pueblo.', 'lento', k='viernes', hold=1.0), P(1.8, 'humo'), P(.8)]),
 ('QTTL', 0, [P(11.5)]),
 # ACTO I · A.L.M.A. de madrugada: la calma, el golpe, la gotera y el salto
 ('QCAL', .8, [R('0:40', 'A.L.M.A. · MIÉRCOLES 9', '#b8c8ff'), P(3.2, 'calma'),
   L('rosa', 'No hace falta que se quede, Lagos.', 'bajito', k='quede'), L('ramiro', 'Cuac.', 'tecnico', k='cuac'),
   L('rosa', 'Ya. Que sí hace falta.', 'bajito', H, k='falta', hold=.9), P(2.4, 'taza'), P(1.2, 'ring'),
   L('clavija', 'Señorita Rosa. Oigo la Torre.', 'central', W_, k='oigo'), L('clavija', 'Dicen: la esquina. Y...', 'central', W_, k='dicen', hold=.1, gap=.1), P(.4, 'bum'), P(3.0, 'fuego'),
   L('rosa', '¡Lagos! ¡La salida!', 'grito', W_, k='salida'), P(1.8, 'mira'), L('rosa', 'Lagos, ¿qué mira?', 'prisa', W_, k='que', hold=.3), P(1.2, 'fedora'), P(2.6, 'agua'), P(1.6, 'salta'), P(.6)]),
 # la esquina por fuera: la ventana revienta, el toldo, el regaño y la marca
 ('QSAL', .2, [P(1.4, 'cristal'), P(3.8, 'cae'), P(1.2, 'impacto'), P(1.6, 'arriba'),
   L('rosa', '¿Usted es tonto? ¡Se ha tirado por una ventana!', 'grito', W_, k='tonto'), L('ramiro', 'Cuac.', 'tecnico', k='cuac'),
   L('rosa', '¡No me diga cuac! ¿Y si se rompe algo? ¿Y si...?', 'grito', {}, k='nodiga'), L('rosa', '...Ni lo ha pensado.', 'triste', S_, k='pensado', hold=.7),
   L('ramiro', 'No.', 'tecnico', k='no', hold=1.2), P(2.8, 'cuello'), P(2.4, 'marca'), P(1.8, 'sirena')]),
 # Lo normal: la cadena de cubos, la centralita ahumada, el amanecer y el reloj
 ('QCAD', .8, [R('1:15', 'LA ESQUINA DE A.L.M.A.', '#ffc8a0'), P(2.8, 'cadena'),
   L('beige', '¡Por orden alfabético!', 'grito', k='orden'), L('secamanos', 'Yo seco, no mojo.', 'normal', k='seco'), P(1.2, 'hielo'), L('tempano', 'Uy.', 'normal', W_, k='uy', hold=.5), P(1.6, 'caudal'),
   L('clavija', 'Cuarenta años sin práctica... y ahora, ahumada.', 'central', S_, k='ahumada'),
   L('clavija', 'Lo último que oí: primero, la esquina. El viernes, el pueblo.', 'central', W_, k='oi', hold=.8), P(2.6, 'amanecer'),
   L('prospero', 'Tres semanas. Cuatro si llueve.', 'normal', S_, k='semanas'), L('tarifa', 'Y gratis. Esto no lo cobro.', 'normal', {}, k='gratis', hold=.6), P(1.6, 'lina'),
   L('lina', '¡Jefe! ¡Chef! ¿Están bien?', 'prisa', W_, k='bien'), P(1.8, 'placa'), L('lina', 'Luego le hago otra, jefe.', 'bajito', H, k='otra', hold=.6), P(1.4, 'reloj'),
   L('lina', 'Sin cuartel, sin teléfono, sin archivo...', 'normal', S_, k='sin'), L('rosa', 'Y con dos días. No hay tiempo de reconstruir.', 'normal', {}, k='dias'),
   L('rosa', 'Hay que darles primero.', 'normal', {}, k='primero', hold=.9), P(1.2)]),
 # Ups: el estanque, el plan lento, el plan rápido y el río
 ('QEST', .8, [R('9:00', 'EL ESTANQUE DEL PARQUE', '#ffe08a'), P(2.8, 'orilla'),
   L('lina', '¿Y dónde nos escondemos? Sinergia conoce cada casa.', 'normal', {}, k='donde'), L('rosa', 'Todas no. Hay una que dieron por perdida.', 'normal', {}, k='perdida'),
   L('beige', 'El cuartel de A.G.U.A. Inundado.', 'normal', {}, k='agua'), L('beige', 'Archivado como irrecuperable.', 'normal', {}, k='archivado'), L('rosa', 'Por eso.', 'normal', {}, k='poreso', hold=.8),
   P(1.4, 'bucea'), P(3.2, 'cubo'), L('beige', 'A este ritmo... en marzo.', 'normal', {}, k='marzo'), L('ramiro', 'Cuac.', 'tecnico', k='cuac', hold=.4), P(1.4, 'carraspea'),
   L('secamanos', 'Permítanme. Denme la espalda.', 'normal', {}, k='espalda'), P(1.8, 'pfff'), P(2.8, 'seco'), L('secamanos', '...Ups.', 'bajito', {}, k='ups', hold=.9), P(1.6, 'pi'),
   L('lina', '¡El río! ¡Ya baja agua!', 'prisa', W_, k='rio'), L('beige', 'Dos minutos. ¡Todos abajo!', 'grito', {}, k='abajo'), P(8.4, 'bajan'), P(4.2, 'llena')]),
 # el cuartel: calientito, el cajón y el sobre número ocho
 ('QCUA', .8, [R('9:06', 'EL CUARTEL DE A.G.U.A.', '#b8f0e0'), P(2.8, 'entra'),
   L('lina', 'Qué calientito.', 'bajito', H, k='calientito'), L('lina', 'Es la primera vez que bajo, jefe.', 'bajito', H, k='primera'),
   L('tempano', 'Dos grados de más. Esto no me gusta.', 'normal', {}, k='grados', hold=.6), P(1.4, 'nadie'), P(2.0, 'cajon'),
   L('rosa', 'Hubo siete. Esta llegó la noche de la presa.', 'bajito', {}, k='siete'), L('rosa', 'Nunca la abrí.', 'bajito', {}, k='nunca', hold=.6), P(2.8, 'abre'),
   L('rosa', 'Este lo hicimos nosotros.', 'bajito', T_, k='hicimos'), L('rosa', 'Y lo dejamos en un cajón.', 'bajito', S_, k='cajon2', hold=.9), P(2.2, 'ala'),
   L('lina', 'Jefe... Esta tarde yo tenía... un café.', 'bajito', B_, k='cafe'), L('rosa', 'Vaya. Almagre no se acaba por un café.', 'normal', H, k='vaya', hold=.8), P(1.0)]),
 # el montaje técnico: Rosa, Beige, Clavija y Botones; el número que no existe
 ('QMON', .6, [R('10:00 · 17:00', 'EL CUARTEL DE A.G.U.A.', '#b8f0e0'), P(2.4, 'pantalla'), P(2.2, 'planos'), P(2.2, 'clavija'), P(2.0, 'botones'), P(1.4, 'ring'),
   L('clavija', 'El número que ha marcado no existe.', 'central', {}, k='noexiste', hold=.4), P(1.0, 'clic'), L('junta', 'Inundado. Como decía el archivo.', 'lento', k='inundado', hold=.7), P(.6, 'vuelve'),
   L('rosa', 'Ahora los oímos nosotros. Y ellos no nos oyen.', 'normal', H, k='oimos'), L('clavija', 'Yo no hablo por las líneas. Yo pongo... o no pongo.', 'central', H, k='pongo', hold=.6), P(3.0, 'logo')]),
 # Sin civiles: el corcho, el simulacro de los jueves, el plan en tres flechas y Fermín
 ('QPLN', .8, [R('19:00', 'EL CUARTEL DE A.G.U.A.', '#b8f0e0'), P(2.6, 'corcho'),
   L('beige', 'La Torre nunca se vacía. Becarios de día y de noche.', 'normal', {}, k='vacia'), P(2.0, 'chinchetas'), L('rosa', 'No quiere entrar si hay alguien dentro.', 'bajito', {}, k='dentro'), L('ramiro', 'Cuac.', 'tecnico', k='cuac', hold=.4), P(1.4, 'escotilla'),
   L('lina', 'Jefe, el café fue en Rejilla. Y de paso, pregunté.', 'normal', H, k='rejilla'), L('fermin', '¡Yo no he sido!', 'prisa', {'worry': True}, k='nohesido'), L('fermin', '...Perdón. Es la costumbre.', 'normal', {'worry': True}, k='costumbre'),
   L('lina', 'Cada jueves, a las siete en punto, simulacro de incendio.', 'normal', {}, k='jueves'), L('lina', 'En cuatro minutos no queda nadie en la Torre.', 'normal', H, k='cuatro'),
   L('ramiro', 'Bien visto, agente.', 'tecnico', k='bien', hold=.6), P(2.0, 'escribe'),
   L('lina', 'Nos atacan con fuego... y entramos con su simulacro de fuego.', 'normal', W_, k='fuego'), L('rosa', 'Que prueben lo que es salir corriendo.', 'normal', {}, k='prueben'), P(1.2, 'flechas'),
   L('rosa', 'Uno: vaciar. Lola en la radio y café gratis en la puerta.', 'normal', {}, k='uno'), L('rosa', 'Dos: entrar. Con las tarjetas viejas.', 'normal', {}, k='dos'),
   L('rosa', 'Tres: la Junta. Planta sesenta.', 'normal', {}, k='tres'), L('beige', '¿Y si alguien se queda dentro?', 'normal', {}, k='alguien'), P(2.2, 'senala'), P(1.4, 'sinciviles'),
   L('rosa', 'Fermín, mañana usted se queda en el autobús.', 'normal', {}, k='autobus'), L('fermin', 'Temblando. Pero en el autobús.', 'normal', {'worry': True}, k='temblando', hold=.7), P(1.6, 'noche'),
   L('rosa', 'Usted no los conoce.', 'bajito', {}, k='conoce'), L('ramiro', 'No.', 'tecnico', k='no', hold=.8), P(2.8, 'mueve')]),
 # ACTO II · Protocolo 7: el simulacro en Rejilla y el vestíbulo
 ('QSIM', .8, [R('6:55', 'REJILLA · JUEVES 10', '#c8d0e0'), P(2.8, 'bus'), P(1.8, 'alarma'), P(2.6, 'fila'),
   L('valeria', '¡Café gratis! ¡Gratis!', 'grito', H, k='gratis'), L('teo', 'No saben qué hacer con algo gratis.', 'bajito', {}, k='saben'), P(.8),
   L('lola', 'Buenos días, Rejilla. Hoy el simulacro dura un poquito más.', 'normal', H, k='lola', hold=.5), P(1.4, 'contra'), P(1.4, 'arco'), P(2.4, 'escanea'),
   L('duplex', 'A mí no me copia nadie.', 'normal', {}, k='copia'), P(2.4, 'atasco'), P(2.6, 'pasan')]),
 # la planta 60, vacía; Clavija oye debajo; el montacargas
 ('QP60', .6, [R('7:02', 'PLANTA 60 DE SINERGIA', '#c8d0e0'), P(2.6, 'vacia'),
   L('beige', 'No puede ser. Por encima no hay nada más.', 'normal', W_, k='nopuede'), L('clavija', 'Los oigo. No están arriba. Están debajo.', 'central', {}, k='oigo'),
   L('clavija', 'Muy debajo.', 'central', {}, k='muy', hold=.7), P(1.2, 'sotano'), L('caudal', 'Por aquí me bajaron a mí.', 'normal', S_, k='bajaron'), P(3.0, 'baja'), P(.6)]),
 # la puerta del búnker: las tarjetas, el Protocolo 7 y Fermín
 ('QPUE', .6, [R('7:05', 'SIN NÚMERO', '#ff9a8a'), P(2.8, 'pasillo'),
   L('beige', 'Lo que no está archivado no existe.', 'normal', {}, k='noexiste'), L('lina', 'Pues existe.', 'normal', {}, k='existe', hold=.6), P(1.0, 'tarjetas'),
   P(2.0, 'rosa'), P(2.0, 'baron'), L('caudal', 'Cero, cero, cero.', 'normal', {}, k='cero'), P(1.4, 'caudal'),
   L('beige', 'Protocolo 7. Durante el simulacro, el búnker se sella.', 'normal', {}, k='protocolo'), L('beige', 'Nadie entra, nadie sale.', 'normal', S_, k='nadie'),
   L('lola', '...Y ahora, el tiempo. Sigue haciendo tiempo.', 'normal', {}, k='tiempo', hold=.6), P(2.4, 'duda'), P(1.8, 'montacargas'),
   L('fermin', 'Ya sé que no me toca.', 'bajito', {'worry': True}, k='toca'), L('fermin', 'Usted saltó por una ventana y no lo pensó.', 'bajito', {'worry': True}, k='salto'),
   L('fermin', 'Yo llevo toda la noche pensándolo. Y he venido igual.', 'bajito', {'worry': True}, k='igual', hold=.7), P(1.8, 'aparta'), P(2.8, 'tiembla'),
   L('fermin', '¡Yo no he sido!', 'grito', W_, k='nohesido'), L('lina', 'Sí. Has sido tú.', 'normal', H, k='sido'), L('ramiro', 'Cuac.', 'tecnico', k='cuac'),
   L('fermin', '¿Eso es un gracias?', 'normal', H, k='gracias'), L('lina', 'Es un gracias.', 'normal', H, k='esgracias', hold=.7), P(1.0)]),
 # habitación por habitación: cada villano, su cosa; la becaria 48; la patada
 ('QBUN', .6, [P(1.6, 'pasillo'), L('junta', 'Protocolo 7. Intrusos en el nivel.', 'lento', k='intrusos'), L('junta', 'Personal de guardia, a sus puestos.', 'lento', k='puestos'), P(.6, 'cadauno'),
   P(1.0, 'vigilancia'), P(2.6, 'carga'), P(2.6, 'patadaA'), L('botones', '¡Planta uno: yo no he sido!', 'grito', H, k='bot'), P(2.2, 'apagon'),
   P(1.2, 'guardia'), P(2.0, 'cargan'), P(5.6, 'pelea'), P(1.0, 'para'), L('beige', '¡Alto! ¡En fila! ¡Por orden alfabético!', 'grito', {}, k='fila'), P(2.8, 'armario'), L('beige', 'Archivados.', 'normal', H, k='archivados'),
   P(1.2, 'rociadores'), P(3.4, 'hielo'), L('secamanos', 'No me miren.', 'normal', {}, k='nomiren'), P(1.8, 'pfff'),
   P(1.2, 'puertas'), L('tarifa', 'Esta la pago yo.', 'normal', H, k='pago'), P(2.6, 'cruzan'),
   P(2.0, 'archivo'), P(1.8, 'estanteria'), L('caudal', 'Custodia.', 'normal', {}, k='custodia'),
   L('lina', '¿Estás bien?', 'bajito', {}, k='bien'), L('becario', '¿Tú eres la cuarenta y siete?', 'bajito', W_, k='47'), L('lina', 'Era.', 'normal', H, k='era', hold=.7), P(1.6, 'lleva'),
   L('rosa', 'Ninguna chincheta dentro.', 'bajito', H, k='ninguna', hold=.6), P(2.0, 'puerta'), P(1.6, 'patada'), P(1.0)]),
 # la Junta, con luz; «él»; la celda vacía
 ('QJUN', .4, [P(2.8, 'luz'), L('ramiro', 'A.L.M.A. Quedan detenidos.', 'tecnico', k='detenidos'), P(1.6, 'cajon'),
   L('junta', 'Nos detuvieron esta vez.', 'lento', k='vez'), P(1.4, 'mapa'), L('junta', 'Pero él continuará con nuestra tarea.', 'lento', k='tarea', hold=1.0),
   L('rosa', '¿Quién es él?', 'bajito', W_, k='quien', hold=.9), P(1.8, 'calla'), L('caudal', 'Custodia.', 'normal', {}, k='custodia'), P(2.4, 'celda'),
   L('tempano', 'Todavía está caliente.', 'bajito', W_, k='caliente', hold=.7), P(2.8, 'carta'), P(2.6, 'chincheta'), P(1.6)]),
 # ACTO III · Mejor: el viernes en la plaza; el alcalde, la duda de Rosa y la cláusula
 ('QVIE', .8, [R('11:00', 'PLAZA MAYOR · VIERNES 11', '#ffe08a'), P(2.8, 'nada'),
   L('lola', 'La Junta de Sinergia pasa la noche en la bóveda de Don Caudal.', 'normal', H, k='lola'), L('lola', 'Dice que está cómoda. Don Caudal dice que no pregunten.', 'normal', H, k='comoda'), P(1.6, 'escalinata'),
   L('prospero', 'Desde hoy, A.L.M.A. es la policía de Almagre.', 'normal', H, k='policia'), L('prospero', 'Con sueldo. Con presupuesto. Y con un tejado que no gotee.', 'normal', H, k='tejado'), P(1.6, 'aplauso'),
   L('severino', 'Doy fe.', 'lento', {'card': True}, k='fe'), P(1.6, 'pluma'), P(2.0, 'duda'),
   L('rosa', 'La última agencia que cobraba por protegernos...', 'bajito', {}, k='ultima'), L('rosa', '...necesitaba villanos para seguir cobrando.', 'bajito', T_, k='villanos'),
   L('prospero', 'Esta la paga el pueblo, no Rejilla.', 'normal', {}, k='pueblo'), L('rosa', '¿Y si un año no pasa nada? ¿Y si ya no hacemos falta?', 'bajito', S_, k='falta', hold=.6),
   L('ramiro', 'Mejor.', 'lento', k='mejor', hold=1.3), P(2.2, 'mira'), L('prospero', 'Entonces, una línea más.', 'normal', H, k='linea'),
   L('prospero', 'Si un año no hay casos, lo que sobre va a la Feria del Regalo.', 'normal', H, k='feria', hold=.6), P(2.4, 'firma'), P(1.6, 'placa'),
   L('lina', 'Se la prometí, jefe.', 'normal', H, k='prometi'), L('prospero', '¿No la quiere de metal?', 'normal', {}, k='metal'), L('ramiro', 'Cuac.', 'tecnico', k='cuac', hold=.7), P(1.6)]),
 # la vigilancia y los dos; el remate: la gota negra en el cubo
 ('QVIG', .8, [R('22:00', 'EL CUARTEL DE A.G.U.A.', '#b8f0e0'), P(2.6, 'mapa'),
   L('clavija', 'Si alguien llama a la Torre desde Almagre, lo oigo.', 'central', {}, k='oigo'), L('secamanos', 'Yo seco, él congela.', 'normal', {}, k='seco'), L('tempano', 'Entre los dos, todo sigue igual.', 'normal', H, k='igual'),
   L('fermin', '¿Y yo?', 'normal', {'worry': True}, k='yo'), P(1.8, 'chincheta'), L('fermin', 'Temblando. Pero de guardia.', 'normal', H, k='guardia'), P(1.2, 'cafe'),
   L('lina', 'El segundo café. Por fin.', 'bajito', B_, k='segundo', hold=.7), P(2.2, 'venda'),
   L('rosa', 'La próxima vez que se tire por una ventana, me avisa.', 'bajito', {}, k='avisa'), L('ramiro', 'Cuac.', 'tecnico', k='cuac1'), L('rosa', 'Eso es un no.', 'bajito', {}, k='esno'),
   L('ramiro', 'Cuac.', 'tecnico', k='cuac2'), L('rosa', 'Ya.', 'bajito', H, k='ya', hold=1.1), P(2.6, 'oscuro'), P(2.8, 'gota'), P(2.8, 'tsss'), P(1.4)]),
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
          '   LAS GOTERAS SON ETERNAS · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena Q* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '07_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

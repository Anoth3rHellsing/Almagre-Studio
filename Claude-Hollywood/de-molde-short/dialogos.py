"""¿Sabías que…? (short de De molde) · el guion hablado → src/06_dialogos.js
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
H, S_, W_ = {'happy': True}, {'sad': True}, {'wide': True}
SCENES = [
 ('SH1', .2, [P(3.6, 'gancho')]),
 ('SH2', .3, [L('cicero', 'Cuarenta años componiendo letras.', 'normal', H, k='cuarenta'), L('cicero', '¿Quién quiere aprender?', 'normal', H, k='quien'),
   L('fermin', '¡Yo! ¡Yo primero!', 'prisa', H, k='yo', hold=.3), P(.3)]),
 ('SH3', .3, [L('fermin', 'F, E, R, M, I, N. ¡Hecho!', 'prisa', H, k='hecho'), P(1.4, 'imprime'), P(1.6, 'sale'), L('fermin', '...¿Quién es Nimref?', 'normal', W_, k='nimref', hold=.6), P(.5)]),
 ('SH4', .3, [L('cicero', 'Todo se compone al revés...', 'lento', H, k='reves'), P(2.6, 'compone'), P(1.4, 'imprime'), L('cicero', '...para que salga al derecho.', 'lento', H, k='derecho'),
   L('fermin', '¡Soy yo! ¡Pone Fermín!', 'prisa', H, k='soyyo', hold=.4), P(.4)]),
 ('SH5', .3, [L('pipa', '¡Ahora yo! Una que no sea mi nombre.', 'prisa', H, k='pipa'), P(3.6, 'compone'), P(1.4, 'imprime'), P(4.6, 'cartel')]),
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
          '   SHORT DE MOLDE · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   Cada escena Q* = {A, END, marcas}: una marca es el segundo en que empieza una línea (y su E, cuando se cierra su caja).',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = ' + json.dumps(lab, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    open(os.path.join(here, 'src', '06_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

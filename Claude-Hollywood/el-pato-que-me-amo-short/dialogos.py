"""¿Con quién le pongo? (el short de El pato que me amó) · el guion hablado → src/06_dialogos.js
Cada escena es una lista de líneas, pausas, marcas y rótulos. Las líneas se colocan una tras otra según lo que tarda en
escribirse cada una (el mismo cálculo que dlgPrep en escenarios/src/16_dialogo.js), así que los tiempos salen solos.
uso:  python dialogos.py            (escribe src/06_dialogos.js y enseña la línea de tiempo)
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
H, W_, B_ = {'happy': True}, {'wide': True}, {'blush': True}
SCENES = [
 ('SG1', .2, [P(3.6, 'gancho')]),
 ('SG2', .3, [P(2.2, 'ring'), L('lina', '¿...Diga?', 'bajito', {}, k='diga'), L('valeria', 'Esta noche, a las nueve. Mesa para dos.', 'prisa', {}, k='mesa'),
   L('valeria', 'Con él. Ponte guapa.', 'prisa', H, k='guapa'), L('lina', '¿Con... él?', 'bajito', W_, k='el'), L('valeria', '¡Con el pato, con quién va a ser!', 'prisa', {}, k='pato', hold=.4), P(1.2, 'cuelga'),
   L('lina', '...¿Yo?', 'bajito', B_, k='yo', hold=.9), P(1.0)]),
 ('SG3', .3, [L('clavija', 'Yo no hablo por las líneas.', 'central', {}, k='hablo'), L('clavija', 'Yo pongo.', 'central', H, k='pongo', hold=.6), P(.8, 'cruza'),
   L('clavija', '...Le paso.', 'central', H, k='paso', hold=.6), P(.6)]),
 ('SG4', .3, [P(5.2, 'cartel')]),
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
        S['END'] = round(t, 2); out.append((name, S)); rows.append(f'{t:7.2f}  {name:5} FIN')
    js = ['/* =====================================================================',
          '   ¿CON QUIÉN LE PONGO? · LOS TIEMPOS Y LO QUE SE DICE (generado por dialogos.py: no editar a mano, edita el guion hablado allí)',
          '   ===================================================================== */']
    for name, S in out: js.append(f'const {name} = {json.dumps(S, ensure_ascii=False)};')
    js.append('const DLG = ' + json.dumps(dl, ensure_ascii=False).replace('}, {', '},\n  {') + ';')
    js.append('const LABELS = [];')
    open(os.path.join(here, 'src', '06_dialogos.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
    if '-q' not in os.sys.argv: print('\n'.join(rows))
    m, s = divmod(t, 60); print(f'duración: {int(m)}:{s:05.2f} · {len(dl)} líneas')
if __name__ == '__main__': main()

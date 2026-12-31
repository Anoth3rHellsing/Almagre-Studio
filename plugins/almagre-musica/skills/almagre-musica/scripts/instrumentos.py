"""Escribe references/INSTRUMENTOS.md a partir de motor/02_instrumentos.js (necesita Node).   python scripts/instrumentos.py [--md]   (--md: solo lo imprime)"""
import json, os, subprocess, sys
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); MOT = os.path.join(K, 'assets', 'plantilla', 'motor')
PARA = {'pizz': 'comedia, sigilo, pasos de puntillas', 'arpa': 'arpegios, magia, transiciones', 'kantele': 'frío, cuento, nórdico', 'laud': 'melodía de desierto o taberna; `o: { trem: 9 }`', 'guitarra': 'acordes de camino y taberna', 'clave': 'nobleza, burocracia, intriga', 'celesta': 'brillo, sueño, hallazgo', 'cajita': 'infancia, recuerdo; `o: { roto: 1 }` la desafina', 'vibrafono': 'noche de ciudad, misterio amable', 'marimba': 'selva, cueva, curiosidad', 'campana': 'distancia, iglesia, aviso; pocas notas', 'cuerdas': 'colchón de acordes; `o: { trem: 11 }` tensión, `sordina`', 'spiccato': 'motor de pelea o de viaje', 'violin': 'melodía cantada, viaje', 'violonchelo': 'melodía triste o bajo cantado', 'coro': 'lo sagrado, segunda fase; `o: { voc: "aa" }`', 'organo': 'jefe, templo', 'acordeon': 'taberna, puerto, vals', 'zanfona': 'folclore, bordón con melodía', 'silbido': 'camino, soledad con humor', 'flauta': 'campo, segunda voz aguda', 'ocarina': 'bosque, inocencia', 'fagot': 'bajo cómico, torpeza', 'clarinete': 'melodía cálida, misterio en grave', 'metales': 'acordes con golpe; `o: { sfz: 1 }`', 'trompeta': 'pelea, victoria', 'trompa': 'heroico, amplio, pelea', 'tuba': 'bajo de marcha, cosa enorme', 'cuerno': 'llamada lejana, nieve, vikingo', 'contrabajo': 'bajo de casi todo lo acústico', 'bajo': 'bajo eléctrico: pelea, ciudad', 'colchon': 'fondo que no se nota', 'cristal': 'hielo, magia, vacío', 'pulso12': '8 bits, fino', 'pulso25': '8 bits, melodía', 'pulso50': '8 bits, hueco', 'triangulo': '8 bits, bajo o flauta', 'bombo': 'batería', 'caja': 'batería', 'charles': 'batería', 'plato': 'solo al empezar una parte', 'toms': 'redobles, tribal', 'tambor': 'combate, marcha, guerra', 'marco': 'pandero grande: folclore, paseo', 'darbuka': 'desierto', 'pandereta': 'baile, estribillo', 'palmas': 'taberna, fiesta', 'madera': 'reloj, gotas, comedia', 'castanuelas': 'adorno', 'maraca': 'pulso suave', 'triangulo_metal': 'brillo suelto', 'yunque': 'fragua, máquina', 'redoble': 'puente que lleva a otra parte', 'impacto': 'golpe de cine; uno por canción', 'timbal': 'solemne, jefe; se afina con el acorde'}
GOLPE = {('caja', 'r'): 'roce suave', ('charles', 'a'): 'abierto', ('plato', 's'): 'crece hasta el golpe siguiente', ('toms', 'g'): 'grave', ('toms', 'm'): 'medio', ('toms', 'a'): 'agudo', ('marco', 'b'): 'grave, al centro', ('marco', 'a'): 'agudo, al borde', ('marco', 'r'): 'roce', ('darbuka', 'D'): 'dum (grave)', ('darbuka', 't'): 'tak (agudo)', ('darbuka', 'k'): 'tak flojo', ('darbuka', 's'): 'palmada', ('madera', 'a'): 'agudo', ('madera', 'g'): 'grave', ('castanuelas', 'r'): 'repique', ('triangulo_metal', 'm'): 'apagado'}
def letras(i):
    out = []
    for l, n, v in i['golpes']:
        base = 'normal' if l == 'x' else 'flojo' if l == 'o' else 'fuerte' if l == 'X' else GOLPE.get((i['id'], l)) or (GOLPE.get((i['id'], l.lower()), '?') + ', fuerte')
        out.append(f'`{l}` {base}')
    return ' · '.join(out)
JS = "const M=require(process.argv[1]+'/01_musica.js');global.Musica=M;require(process.argv[1]+'/02_instrumentos.js');console.log(JSON.stringify(Object.entries(M.INST).map(([id,I])=>({id,fam:I.fam,reg:I.reg,rango:I.rango&&I.rango.map(M.nombre),golpes:I.golpes&&Object.entries(I.golpes).map(([l,g])=>[l,g[0],g[1]])}))))"
def main():
    r = subprocess.run(['node', '-e', JS, os.path.abspath(MOT)], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: sys.exit(r.stderr)
    L = json.loads(r.stdout); falta = [i['id'] for i in L if i['id'] not in PARA]
    if falta: print('sin descripción en PARA (scripts/instrumentos.py): ' + ', '.join(falta), file=sys.stderr)
    out = ['# Instrumentos', '', '*Generado por `scripts/instrumentos.py`: no se edita a mano.* Todos están igualados: con `v: 1` suenan igual de fuerte. El rango es donde suenan bien; `verifica.py` avisa si te sales.', '']
    for fam, t in (('pulsada', 'Se apagan solos: cuerda pulsada, arcos cortos, bajos y timbal'), ('lamina', 'Láminas y campanas'), ('sostenida', 'Aguantan la nota: cuerda, voz, viento, fuelles, fondos y 8 bits'), ('viento', 'Viento'), ('bajo', 'Graves'), ('retro', 'Fondos y 8 bits')):
        G = [i for i in L if not i.get('golpes') and i['fam'] == fam]
        if G: out += [f'## {t}', '| `inst` | Rango | Para |', '|---|---|---|'] + [f"| `{i['id']}` | {i['rango'][0]}–{i['rango'][1]} | {PARA.get(i['id'], '')} |" for i in G] + ['']
    R = [i for i in L if not i.get('golpes') and i['fam'] not in ('pulsada', 'lamina', 'sostenida', 'viento', 'bajo', 'retro')]
    if R: out += ['## Otros', '| `inst` | Rango | Para |', '|---|---|---|'] + [f"| `{i['id']}` | {i['rango'][0]}–{i['rango'][1]} | {PARA.get(i['id'], '')} |" for i in R] + ['']
    out += ['## Percusión', 'Cada letra del `ritmo` es un golpe.', '', '| `inst` | Letras | Para |', '|---|---|---|'] + [f"| `{i['id']}` | " + letras(i) + f" | {PARA.get(i['id'], '')} |" for i in L if i.get('golpes')] + ['']
    s = '\n'.join(out)
    if '--md' in sys.argv: sys.stdout.reconfigure(encoding='utf-8'); sys.stdout.write(s)
    else: open(os.path.join(K, 'references', 'INSTRUMENTOS.md'), 'w', encoding='utf-8').write(s); print('references/INSTRUMENTOS.md ·', len(L), 'instrumentos')
main()

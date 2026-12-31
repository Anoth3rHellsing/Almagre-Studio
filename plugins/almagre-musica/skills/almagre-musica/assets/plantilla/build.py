"""Construye la música.   uso:  python build.py [--nombre musica]
  dist/<nombre>.html            el reproductor completo, en un solo archivo y sin conexión (para escuchar y probar)
  dist/<nombre>-artifact.html   lo mismo sin <html>/<head>, para publicarlo como artifact
  dist/<nombre>-juego.js        lo que va en el juego: motor, instrumentos y canciones, sin taller ni reproductor. Un solo nombre global: Musica
Comprueba la sintaxis, los nombres repetidos entre archivos de src/ y, con Node, la partitura de cada canción (Taller.revisa)."""
import json, os, re, shutil, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); DECL = re.compile(r'^(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)', re.M)
def lee(p):
    with open(os.path.join(AQUI, p), encoding='utf-8') as f: return f.read().rstrip('\n') + '\n'
def lista(d): return [f'{d}/{f}' for f in sorted(os.listdir(os.path.join(AQUI, d))) if f.endswith('.js')]
def main():
    nombre = sys.argv[sys.argv.index('--nombre') + 1] if '--nombre' in sys.argv else 'musica'; mot, src = lista('motor'), lista('src'); vistos, rep = {}, []
    if not src: sys.exit('src/ está vacía: pon al menos una canción')
    for m in mot + src:
        for q in DECL.finditer(lee(m)):
            if q[1] in vistos: rep.append(f'  {q[1]}: {vistos[q[1]]} y {m}')
            vistos[q[1]] = m
    if rep: sys.exit('NOMBRES REPETIDOS (cámbialos en src/):\n' + '\n'.join(rep))
    dist = os.path.join(AQUI, 'dist'); os.makedirs(dist, exist_ok=True); js = ''.join(lee(m) for m in mot + src)
    # todo dentro de una función y con sangría: en el juego solo aparece un nombre, Musica, también para quien busque nombres repetidos por líneas
    dentro = ''.join(lee(m) for m in mot[:2]) + 'Musica.DIRECTOR = (() => {\n' + ''.join(lee(m) for m in src) + "return typeof DIRECTOR === 'undefined' ? null : DIRECTOR; })();\nreturn Musica;\n"
    juego = '/* Almagre Música: motor, instrumentos y canciones. Lo genera build.py; no se edita */\nconst Musica = (() => {\n' + ''.join('  ' + l + '\n' if l else '\n' for l in dentro.rstrip('\n').split('\n')) + '})();\n'
    if shutil.which('node'):
        for m in mot + src:
            r = subprocess.run(['node', '--check', os.path.join(AQUI, m)], capture_output=True, text=True)
            if r.returncode: sys.exit(f'SINTAXIS en {m}\n' + '\n'.join(r.stderr.split('\n')[:5]))
        prueba = 'const module = undefined;\n' + ''.join(lee(m) for m in mot[:3] + src) + ';process.stdout.write(Object.keys(Musica.CANC).join(" "))'
        r = subprocess.run(['node', '-'], input=prueba, capture_output=True, text=True, encoding='utf-8')
        if r.returncode: sys.exit('\n'.join(l for l in r.stderr.split('\n') if l.strip() and not l.lstrip().startswith('at '))[-3000:])
        print('canciones:', r.stdout); r = subprocess.run(['node', '-'], input=juego + ';if (!Object.keys(Musica.CANC).length) throw new Error("vacío")', capture_output=True, text=True, encoding='utf-8')
        if r.returncode: sys.exit('el archivo para el juego no carga:\n' + r.stderr[-1500:])
    pl = os.path.basename(AQUI); titulo = 'Música de Almagre' if pl == 'plantilla' else 'Música · ' + pl.replace('-', ' ').replace('_', ' ')
    cuerpo = lee('shell.html').replace('<title>Música de Almagre</title>', f'<title>{titulo}</title>').replace('/*__JS__*/', js.replace('</script', '<\\/script'))
    for suf, t in (('', '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + cuerpo.replace('<!--BODY-->', '</head><body>') + '</body></html>'), ('-artifact', cuerpo.replace('<!--BODY-->', ''))):
        with open(os.path.join(dist, nombre + suf + '.html'), 'w', encoding='utf-8') as f: f.write(t)
    with open(os.path.join(dist, nombre + '-juego.js'), 'w', encoding='utf-8') as f: f.write(juego)
    print(f'ok dist/{nombre}.html · {len(js) / 1e3:.0f} KB · dist/{nombre}-juego.js · {len(juego) / 1e3:.0f} KB')
main()

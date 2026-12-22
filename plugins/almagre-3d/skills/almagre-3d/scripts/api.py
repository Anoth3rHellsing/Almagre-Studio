"""La API del motor, sacada de los comentarios del código (así nunca se queda vieja).

  python api.py muro            # comentario y código de lo que se llame así (función, método de Pieza, receta)
  python api.py --busca sombra  # líneas del motor que lo nombran, con archivo:línea
  python api.py --elenco        # personajes: id, nombre y papel
  python api.py --md            # la referencia entera (references/API.md; la genera sync.py)"""
import os, re, sys
PL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'plantilla', 'motor')
if not os.path.isdir(PL) and os.path.isdir('motor'): PL = 'motor'
_A = r'\((?:[^{}=]|=(?!>)|\{\}|\{(?=[^()]*\}))*?\)'   # parámetros, con valores por defecto
DEF = re.compile(r'^(?:(?:async )?function\*? (\w+)(' + _A + r') ?\{|const (\w+) = (?:async )?(' + _A + r'|\w+) =>|  (?:  )?(\w+)(' + _A + r') ?\{|window\.(__\w+) = (?:async )?(' + _A + r'|\w+) =>)')
INTERNO = set('subeGeo atribs subeInst orejas rangos distBorde pinta sube relDe uLuz dibuja sombras pintaPart preparaRT montaEscena recoge camMat pinta3D programa uni texDe tex1 texRT fbo fboFuera pasada luzNorm horneaGI subeVol mezclaGI visibles seVe pintaCielo caja3 frame vigila hsh constructor for if while'.split())
def leer(sub): return [(f'{sub}/{f}', open(os.path.join(PL, sub, f), encoding='utf-8').read().split('\n')) for f in sorted(os.listdir(os.path.join(PL, sub))) if f.endswith('.js')]
def limpia(s): return re.sub(r'\s+', ' ', re.sub(r'/\*+|\*+/|={5,}', ' ', s)).strip()
def entradas(L):
    """(nombre, firma, comentario, línea, clase) de cada definición con comentario encima"""
    clase = ''
    for i, l in enumerate(L):
        c = re.match(r'class (\w+)', l)
        if c: clase = c.group(1)
        elif re.match(r'function recoge', l): clase = 'D'
        elif l.startswith('}'): clase = ''
        m = DEF.match(l)
        if not m: continue
        n = m.group(1) or m.group(3) or m.group(5) or m.group(7); a = m.group(2) or m.group(4) or m.group(6) or m.group(8)
        if m.group(5) and not clase: continue
        k = i - 1; com = ''
        if k >= 0 and L[k].rstrip().endswith('*/') and '=====' not in L[k]:
            j = k
            while '/*' not in L[j]: j -= 1
            if L[j].strip().startswith('/*'): com = limpia(' '.join(L[j:k + 1]))
        yield n, a if a.startswith('(') else f'({a})', com, i, clase
def cabecera(L):
    """los bloques /* ==== … ==== */ del módulo"""
    B = re.findall(r'^/\*\s*=+\n(.*?)\n\s*=+ \*/', '\n'.join(L), re.S | re.M); return [re.sub(r'^ {3}', '', x) for q in B for x in q.split('\n')]
def md():
    o = ['# API del motor Almagre 3D', '', 'La genera `sync.py` a partir de los comentarios del código: no se edita. Para ver el código de una función: `python scripts/api.py NOMBRE`.', '']
    for f, L in leer('3d'):
        h = cabecera(L); E = [(n, a, c, k) for n, a, c, _, k in entradas(L) if c and n not in INTERNO]
        if not h and not E: continue
        o.append(f'## {f}')
        if h: o += ['```', *h, '```']
        o += [f'- `{(k.lower() + "." if k and k != "Pieza" else "p." if k else "") + n}{a}` {c}' for n, a, c, k in E] + ['']
    o += ['## Recetas de material: `M3.nombre({c, w, h, relieve, rug, brillo…})`', '', ', '.join(f'`{n}`' for n in recetas()), '', '## De la casa 2D (motor/base): se usan igual', '']
    for f, q in (('02_acuarela.js', r'^wc\w+$'), ('21_audio.js', r'^(NT|auBed|bedSet|env|tone|noiseHit|bleep|[a-z]+[A-Z]?\w*)$')):
        L = dict(leer('base'))['base/' + f]; N = [f'`{n}{a}`' for n, a, _, _, k in entradas(L) if re.match(q, n) and n not in ('auInit', 'newBuses', 'auSeek', 'auUpdate', 'oscW')]
        o += [f'- **{f}**: ' + ' · '.join(N)]
    return '\n'.join(o) + '\n'
def recetas():
    s = '\n'.join(dict(leer('3d'))['3d/21_materiales3d.js']); s = s[s.index('const M3 ='):]; return re.findall(r"(\w+): (?:mk3\(|o =>|\(o)", s[:s.index('})();')])
def main():
    A = sys.argv[1:]
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')
    if not A: return print(__doc__)
    if A[0] == '--md': return sys.stdout.write(md())
    if A[0] == '--elenco':
        L = dict(leer('base'))['base/30_elenco.js']
        for i, l in enumerate(L):
            m = re.match(r'ELENCO\.(\w+) =', l); q = m and re.search(r"nombre: '([^']+)'(?:, rol: '([^']+)')?", ' '.join(L[i:i + 3]))
            if m: print(f'{m.group(1):12} {q.group(1) if q else ""}' + (f' · {q.group(2)[:90]}' if q and q.group(2) else ''))
        return
    if A[0] == '--busca':
        n = 0
        for d in ('3d', 'base'):
            for f, L in leer(d):
                for i, l in enumerate(L):
                    if A[1].lower() in l.lower() and n < 25: p = l.lower().index(A[1].lower()); print(f'{f}:{i + 1}: …{l[max(0, p - 60):p + 120].strip()}…'); n += 1
        return
    ok = False
    for d in ('3d', 'base'):
        for f, L in leer(d):
            for n, a, c, i, k in entradas(L):
                if n != A[0]: continue
                j = i; ind = '  ' if k else ''
                if L[i].count('{') != L[i].count('}'):
                    while j < len(L) - 1 and not (j > i and L[j].startswith(ind + '}')): j += 1
                ok = True; print(f'// motor/{f}:{i + 1}' + (f' · {c}' if c else '')); print('\n'.join(L[i:j + 1]))
    for d in ('3d', 'base'):
        for f, L in leer(d):
            for i, l in enumerate(L):
                if ok or not (re.match(r'(?:const|let) ' + re.escape(A[0]) + r'\b', l) or (A[0] in recetas() and re.search(r'\b' + A[0] + r': mk3\(', l))): continue
                j = i
                while l.rstrip().endswith('{') and not L[j].startswith('}'): j += 1
                q = re.search(r'\b' + re.escape(A[0]) + r': mk3\([^\n]*?\}\)', l); ok = True; print(f'// motor/{f}:{i + 1}\n' + (f'M3.{q.group(0)}' if q else '\n'.join(L[i:j + 1])))
    if not ok: print(f'No hay «{A[0]}». Materiales: {", ".join(recetas())}. Prueba --busca {A[0]}')
main()

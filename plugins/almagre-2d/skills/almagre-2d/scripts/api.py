"""La API del motor, sacada de los comentarios del código (así nunca se queda vieja).

  python api.py arbol           # comentario y código de lo que se llame así (función, método de Pieza, receta)
  python api.py --busca sombra  # líneas del motor que lo nombran, con archivo:línea
  python api.py --elenco        # personajes: id, nombre y papel
  python api.py --md            # la referencia entera (references/API.md; la genera sync.py)
Vale con prefijo o sin él (p.cielo, D.pieza, M.ladrillo). Sirve para todos los motores de la casa: usa los que tenga el skill."""
import os, re, signal, sys
if hasattr(signal, 'SIGPIPE'): signal.signal(signal.SIGPIPE, signal.SIG_DFL)   # «| head» no es un error
_AS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
_CAPAS = ('lienzo', 'mundo', '2d', '25d', '3d')
PL = next((p for p in (os.path.join(_AS, 'plantilla-2d', 'motor'), os.path.join(_AS, 'plantilla', 'motor'), 'motor') if any(os.path.isdir(os.path.join(p, d)) for d in _CAPAS)), 'motor')
MODS = [d for d in _CAPAS if os.path.isdir(os.path.join(PL, d))]; MOD = 'lienzo' if 'lienzo' in MODS else '2d' if '2d' in MODS else '25d' if '25d' in MODS else '3d'
NOM = {'lienzo': 'Lienzo (2D pintado)', '2d': 'Almagre 2D', '25d': 'Almagre 2.5D', '3d': 'Almagre 3D'}[MOD]
_A = r'\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*?\)'   # parámetros con paréntesis equilibrados (también {x, y = 0})
DEF = re.compile(r'^(?:(?:async )?function\*? (\w+)(' + _A + r') ?\{|const (\w+) = (?:async )?(' + _A + r'|\w+) =>|  (?:  )?(\w+)(' + _A + r') ?\{|window\.(__\w+) = (?:async )?(' + _A + r'|\w+) =>)')
INTERNO = set('subeGeo atribs subeInst orejas rangos distBorde pinta sube relDe uLuz dibuja sombras pintaPart preparaRT montaEscena recoge camMat pinta3D programa uni texDe tex1 texRT fbo fboFuera pasada luzNorm horneaGI subeVol mezclaGI visibles seVe pintaCielo caja3 frame vigila hsh constructor for if while'.split())
if MOD == 'lienzo': INTERNO |= set('mini una parte linea cam_ ve wb gl_ fun grano vista alcance colorDe acaba brilloDe pintaSuelta movil boca repite esqueleto tira hablaEn preparaPisos bootFilm pintaEscena jirones tenir hsh'.split())
def leer(sub): return [] if not os.path.isdir(os.path.join(PL, sub)) else [(f'{sub}/{f}', open(os.path.join(PL, sub, f), encoding='utf-8').read().split('\n')) for f in sorted(os.listdir(os.path.join(PL, sub))) if f.endswith('.js')]
def limpia(s): return re.sub(r'\s+', ' ', re.sub(r'/\*+|\*+/|={5,}', ' ', s)).strip()
def entradas(L):
    """(nombre, firma, comentario, línea, clase) de cada definición con comentario encima"""
    clase = ''
    for i, l in enumerate(L):
        c = re.match(r'class (\w+)', l)
        if c: clase = c.group(1)
        elif re.match(r'function recoge', l): clase = 'D'
        elif re.match(r'const Pieza2 =|Object\.assign\(Pieza\.prototype', l): clase = 'Pieza'
        elif l.startswith('EXTRA_D.push('): clase = 'D'
        elif 'COSAS = {' in l and l.rstrip().endswith('{'): clase = 'cosa'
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
    o = ['# API del motor ' + NOM, '', 'La genera `sync.py` a partir de los comentarios del código: no se edita. Para ver el código de una función: `python scripts/api.py NOMBRE`.', '']
    for f, L in [q for d in MODS for q in leer(d) if 'bocadillos' not in q[0]]:
        h = cabecera(L); E = [(n, a, c, k) for n, a, c, _, k in entradas(L) if c and n not in INTERNO]
        if not h and not E: continue
        o.append(f'## {f}')
        if h: o += ['```', *h, '```']
        o += [f'- `{(("D" if k == "D" else k.lower()) + "." if k and k not in ("Pieza", "Pincel") else "p." if k else "") + n}{a}` {c}' for n, a, c, k in E] + ['']
    if '3d' in MODS and 'mundo' not in MODS: o += ['## Recetas de material: `M3.nombre({c, w, h, relieve, rug, brillo…})`', '', ', '.join(f'`{n}`' for n in recetas()), '']
    o += ['## De la casa 2D (motor/base): se usan igual', '']
    for f, q in (('02_acuarela.js', r'^wc\w+$'), ('21_audio.js', r'^(NT|auBed|bedSet|env|tone|noiseHit|bleep|[a-z]+[A-Z]?\w*)$')):
        L = dict(leer('base'))['base/' + f]; N = [f'`{n}{a}`' for n, a, _, _, k in entradas(L) if re.match(q, n) and n not in ('auInit', 'newBuses', 'auSeek', 'auUpdate', 'oscW')]
        o += [f'- **{f}**: ' + ' · '.join(N)]
    return '\n'.join(o) + '\n'
def recetas():
    if '3d' not in MODS: return []
    s = '\n'.join(dict(leer('3d'))['3d/21_materiales3d.js']); s = s[s.index('const M3 ='):]; return re.findall(r"(\w+): (?:mk3\(|o =>|\(o)", s[:s.index('})();')])
def main():
    A = sys.argv[1:]
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')
    if not A: return print(__doc__)
    if A[0] == '--md': return sys.stdout.write(md())
    if A[0] == '--elenco':
        L = dict(leer('base'))['base/30_elenco.js']
        r = os.path.join(_AS, '..', 'references', 'PERSONAJES.md')
        if os.path.isfile(r): print(open(r, encoding='utf-8').read().split('<!-- elenco -->')[0])
        for i, l in enumerate(L):
            m = re.match(r'ELENCO\.(\w+) =', l); q = m and re.search(r"nombre: '([^']+)'(?:, rol: '([^']+)')?", ' '.join(L[i:i + 3]))
            if m: print(f'{m.group(1):12} {q.group(1) if q else ""}' + (f' · {q.group(2)[:90]}' if q and q.group(2) else ''))
        return
    if A[0] == '--busca':
        n = 0
        for d in (*MODS, 'base'):
            for f, L in leer(d):
                for i, l in enumerate(L):
                    if A[1].lower() in l.lower() and n < 25: p = l.lower().index(A[1].lower()); print(f'{f}:{i + 1}: …{l[max(0, p - 60):p + 120].strip()}…'); n += 1
        return
    if '25d' in MODS: MODS.sort(key=lambda d: d != '25d')   # lo propio de la 2.5D manda sobre lo que copia de la 3D
    ok = False; A[0] = re.sub(r'^(?:p|D|M3?|COSAS|plano|Px)\.', '', A[0]).split('(')[0]
    for d in (*MODS, 'base'):
        for f, L in leer(d):
            for n, a, c, i, k in entradas(L):
                if n != A[0]: continue
                j = i; ind = '  ' if k else ''
                if L[i].count('{') != L[i].count('}'):
                    while j < len(L) - 1 and not (j > i and L[j].startswith(ind + '}')): j += 1
                ok = True; print(f'// motor/{f}:{i + 1}' + (f' · {c}' if c else '')); print('\n'.join(L[i:j + 1]))
    for d in (*MODS, 'base'):
        for f, L in leer(d):
            for i, l in enumerate(L):
                if ok or not (re.match(r'(?:const|let) ' + re.escape(A[0]) + r'\b', l) or (A[0] in recetas() and re.search(r'\b' + A[0] + r': mk3\(', l))): continue
                j = i
                while l.rstrip().endswith('{') and not L[j].startswith('}'): j += 1
                q = re.search(r'\b' + re.escape(A[0]) + r': mk3\([^\n]*?\}\)', l); ok = True; print(f'// motor/{f}:{i + 1}\n' + (f'M3.{q.group(0)}' if q else '\n'.join(L[i:j + 1])))
    if not ok: print(f'No hay «{A[0]}». ' + (f'Materiales: {", ".join(recetas())}. ' if recetas() else '') + f'Prueba --busca {A[0]}')
main()

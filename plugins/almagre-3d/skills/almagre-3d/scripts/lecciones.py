"""Busca por síntoma en las lecciones de la casa (100 000 tokens de producción) sin leerlas enteras.

  python lecciones.py parpadea sombra      # los párrafos que mejor encajan (acentos y plurales dan igual)
  python lecciones.py --n 3 volumen lufs   # solo tres
  python lecciones.py --indice             # los apartados"""
import os, re, sys, unicodedata
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'references')
if not os.path.isdir(F): F = os.path.normpath(os.path.join(F, '..'))   # en el repositorio, las lecciones están junto a herramientas/
plano = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
raiz = lambda w: w[:max(4, len(w) - 2)] if len(w) > 4 else w
def main():
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')
    A = sys.argv[1:]; n = 5
    if '--n' in A: i = A.index('--n'); n = int(A[i + 1]); del A[i:i + 2]
    P = []; sec = ''
    for f in (x for x in ('LECCIONES.md', 'LECCIONES-2D.md') if os.path.isfile(os.path.join(F, x))):
        for l in open(os.path.join(F, f), encoding='utf-8').read().split('\n'):
            if l.startswith('#'): sec = l.strip('# ').strip(); P.append((f, sec, None)); continue
            if len(l.strip()) > 30: P.append((f, sec, l.strip()))
    if '--indice' in A: return print('\n'.join(f'{f}: {s}' for f, s, l in P if l is None))
    if not A: return print(__doc__)
    W = [raiz(plano(w)) for a in A for w in re.findall(r'\w+', a)]; R = []
    N = {w: sum(w in plano(l) for _, _, l in P if l) + 1 for w in W}
    for f, s, l in P:
        if not l: continue
        q = plano(l); h = [w for w in set(W) if w in q]
        if h: R.append((sum(1 / N[w] ** .5 for w in h) * (1.5 if f == 'LECCIONES.md' else 1) * (1 if len(l) < 900 else .8), f, s, l))
    R.sort(key=lambda r: -r[0])
    if not R: return print('Nada con esas palabras. Prueba el síntoma con otras o --indice.')
    for _, f, s, l in R[:n]: print(f'[{f} · {s[:60]}]\n{l[:700]}{"…" if len(l) > 700 else ""}\n')
main()

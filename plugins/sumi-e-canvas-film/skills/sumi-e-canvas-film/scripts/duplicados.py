"""Nombres declarados dos veces en el nivel superior de una película ya construida (o de cualquier .js).
uso:  python herramientas/duplicados.py ruta/pelicula.html [otra.html …]     (también admite .js)
Los módulos se concatenan y una función repetida pisa a la anterior sin aviso (ya pasó con paintShelf): aquí se busca en el JS final de cada
HTML (lo que va entre <script> y </script>) cada function, class, const, let o var del nivel superior y se avisa de los que aparecen más de
una vez, con la línea de cada declaración. Sale con error si hay alguno."""
import re, sys, os
DECL = re.compile(r'^(?:async\s+)?(?:function\s*\*?\s*([A-Za-z_$][\w$]*)|class\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+(?=[A-Za-z_$]))', re.M)
def nombres(src):
    out = []
    for m in DECL.finditer(src):
        linea = src.count('\n', 0, m.start()) + 1
        if m.group(1) or m.group(2): out.append((m.group(1) or m.group(2), linea)); continue
        i, d, q, espera, n = m.end(), 0, None, True, len(src)
        while i < n:
            c = src[i]
            if q: i += 2 if c == '\\' else 1; q = None if c == q else q; continue
            if c in '\'"`': q = c
            elif c in '([{': d += 1
            elif c in ')]}': d -= 1
            elif d == 0 and c == ';': break
            elif d == 0 and c == '\n' and not espera: break
            elif d == 0 and c == ',': espera = True
            elif d == 0 and espera and (c.isalpha() or c in '_$'):
                j = i
                while j < n and (src[j].isalnum() or src[j] in '_$'): j += 1
                out.append((src[i:j], linea)); espera = False; i = j; continue
            i += 1
    return out
def js_de(ruta):
    txt = open(ruta, encoding='utf-8').read()
    if ruta.endswith('.js'): return txt
    bloques = re.findall(r'<script[^>]*>(.*?)</script>', txt, re.S)
    return '\n'.join(bloques)
def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    mal = 0
    for ruta in sys.argv[1:]:
        if not os.path.isfile(ruta): print(ruta, ': no existe'); mal += 1; continue
        vistos, rep = {}, {}
        for n, l in nombres(js_de(ruta)):
            if n in vistos: rep.setdefault(n, [vistos[n]]).append(l)
            else: vistos[n] = l
        # los ámbitos encapsulados (const X = (() => { … })()) declaran dentro: lo que se repite entre ámbitos distintos no choca. Se avisa igual,
        # marcado, para que quien mira decida; lo que se repite en el mismo nivel es lo grave
        if rep: print(f'{ruta}: {len(rep)} nombres repetidos'); mal += 1
        else: print(f'{ruta}: ok, {len(vistos)} nombres')
        for n, ls in sorted(rep.items()): print(f'  {n}: líneas {", ".join(map(str, ls))}')
    sys.exit(1 if mal else 0)
if __name__ == '__main__': main()

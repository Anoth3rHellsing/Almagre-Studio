"""Fuera de cámara (especial de Navidad de Ramiro Lagos) · construye la película en un solo HTML.
uso:  python build.py [--tag X] [--keep]  → dist/fuera-de-camara[-X].html (+ -artifact.html)

Cadena:
  1. el motor (laboratorio/01_base.js + escenarios/src + elenco + marcas);
  2. la caja REPARTO: solo las FICHAS de personajes que nacieron en otras películas (la Copia, Alba, Piloto, Tequila, el Conde…), en su propio
     ámbito. Al cargarse se apuntan solas en ELENCO; fuera de la caja no se ve ningún nombre suyo. No se trae ningún decorado;
  3. SKI: su rig y su reparto (ski/src/ski.js + los módulos de reparto), en otra caja;
  4. src/ de esta película. Los decorados son todos nuevos (src/2x y 3x).
Falla si un nombre se declara dos veces en el nivel superior."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.dirname(here); J = os.path.join
sys.path.insert(0, here)
def rd(p): return open(p if os.path.isabs(p) else J(HW, p), encoding='utf-8').read() + '\n'
def mods(d): return [J(d, x) for x in sorted(os.listdir(d)) if x.endswith('.js') and x[:2].isdigit()]
REPARTO = ['graznar/src/10_util.js', 'cuac-fu/src/10_ramiro.js', 'desde-rejilla/src/10_cosas.js', 'servicio-secreto/src/10_cosas.js', 'el-pato-que-me-amo/src/10_clavija.js',
           'las-burbujas-son-eternas/src/10_conde.js', 'capitan-niebla/src/05_reparto.js', 'de-molde/src/10_reparto.js', 'pato-de-oro/src/05_reparto.js', 'roscon-royale/src/10_rey.js',
           'el-manana-nunca-muere/src/10_alba.js', 'vive-y-deja-arder/src/10_octavo.js', 'solo-para-tus-votos/src/10_personajes.js', 'panorama-para-mordisquear/src/10_tequila.js']
SERIE_SKI = ['ski/src/ski.js', 'ski/src/05_voces.js', 'ski/src/10_reparto.js', 'ski/src/11_reparto2.js', 'ski/src/12_reparto3.js', 'ski/src/14_reparto4.js', 'ski/cruce/src/21_ski_cruce.js', 'ski/cruce/src/23_pelea.js']
PARCHES = {}
DECL = re.compile(r'^(?:async\s+)?(?:function\s*\*?\s*([A-Za-z_$][\w$]*)|class\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+(?=[A-Za-z_$]))', re.M)
def nombres(src):
    out = []
    for m in DECL.finditer(src):
        if m.group(1) or m.group(2): out.append(m.group(1) or m.group(2)); continue
        i, d, q, espera, n = m.end(), 0, None, True, len(src)
        while i < n:
            c = src[i]
            if q: i += 2 if c == '\\' else 1; q = None if c == q else q; continue
            if c in '\'"`': q = c
            elif c in '([{': d += 1
            elif c in ')]}': d -= 1
            elif d == 0 and c == ';': break
            elif d == 0 and c == ',': espera = True
            elif d == 0 and espera and (c.isalpha() or c in '_$'):
                j = i
                while j < n and (src[j].isalnum() or src[j] in '_$'): j += 1
                out.append(src[i:j]); espera = False; i = j; continue
            i += 1
    return out
def main():
    tag = ('-' + sys.argv[sys.argv.index('--tag') + 1]) if '--tag' in sys.argv else ''
    if os.path.exists(J(here, 'dialogos.py')): subprocess.run([sys.executable, J(here, 'dialogos.py'), '--calla'], check=True)
    motor = [J(HW, 'laboratorio/src/01_base.js')] + mods(J(HW, 'escenarios/src')) + [J(HW, 'personajes/src/elenco.js'), J(HW, 'marcas/src/marcas.js')]
    peli = mods(J(here, 'src'))
    seen, dup = {}, []
    for p in motor + peli:
        for n in nombres(rd(p)):
            if n in seen and seen[n] != p: dup.append(f'{n}: {os.path.relpath(seen[n], HW)} y {os.path.relpath(p, HW)}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    def caja(nombre, L, antes='', despues=''):
        return f'/* ===== la caja {nombre} (build.py) ===== */\nconst {nombre} = (() => {{\n' + antes + ''.join(rd(p) for p in L) + despues + '\n})();\n'
    js = ''.join(rd(p) for p in motor)
    js += caja('REPARTO_FC', REPARTO, rd(J(here, 'reparto', 'antes.js')), "\n" + rd(J(here, 'reparto', 'hermana.js')) + "return { load: LOAD_MO, KFPOSE: typeof KFPOSE !== 'undefined' ? KFPOSE : null };")
    js += caja('SKI_FC', SERIE_SKI, "let POS = {};\n" + rd('ski/src/06_util.js'), "\nreturn { SKI, load: LOAD_SERIE_SK };")
    js += ''.join(rd(p) for p in peli)
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', f'_all{tag}.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    out = rd(J(here, 'src', 'shell.html')).replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(J(here, 'dist', f'fuera-de-camara{tag}.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', f'fuera-de-camara{tag}-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', len(motor) + len(peli), 'módulos +', len(REPARTO), 'fichas +', len(SERIE_SKI), 'de SKI')
if __name__ == '__main__': main()

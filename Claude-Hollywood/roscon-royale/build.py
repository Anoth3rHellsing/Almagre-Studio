"""Roscón Royale (Ramiro 13, episodio 30) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/roscon-royale.html (+ -artifact.html)
Lo mismo que «Las burbujas son eternas» (motor, elenco, decorados de toda la temporada, de-molde/src sin su guion ni su montaje, el A.L.M.A. de
«¡Protesto!», las cosas de «Gotea otro día», Doña Clavija y las cosas de «El pato que me amó», las ayudas de la pelea de «Agua pasada»)
+ «Las burbujas son eternas» entera menos su montaje (el Conde, la fuente con gas, el Club de la planta 100, los catres de la bóveda, su música;
su guion hablado entra con DLG y LABELS renombrados: DLG_CB, LABELS_CB) + el Octavo y sus cosas de «Vive y deja arder» (Piloto, las velas)
+ el reparto de «Capitán Niebla» (la sirena del puerto) + src/*.js (el Cuarto Rey, la cuarta silla, el roscón, la esfera de la torre, las escenas, la música)."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def rd(*p): return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'
def mods(*p, sin=()): d = os.path.join(HW, *p); return [os.path.join(*p, f) for f in sorted(os.listdir(d)) if f.endswith('.js') and f[:2].isdigit() and f not in sin]
J = os.path.join
PRESTADOS = [J('vapor-y-bit', 'src', f) for f in ('40_calle.js', '43_parque.js', '44_escena3.js', '30_estudio.js', '31_utileria.js', '45_cocina.js', '46_recetas.js')] + \
    [J('graznar', 'src', f) for f in ('10_util.js', '20_cuartel.js', '22_guarida.js', '24_isla.js', '26_utileria.js', '30_insertos.js', '55_partitura.js')] + \
    [J('para-llevar', 'src', f) for f in ('10_molienda.js', '12_estudio.js')] + [J('alcalde', 'src', '10_extra.js'), J('nada-dos-veces', 'src', '10_extra.js'), J('nada-dos-veces', 'src', '20_crater.js'), J('algo-que-traer', 'src', '10_cosas.js')] + \
    [J('juramento-almagre', 'comun', f) for f in ('30_cine.js', '35_insertos.js', '40_musica.js')] + [J('corten', 'src', f) for f in ('10_cosas.js', '59_musica.js')] + \
    [J('medialuna', 'src', f) for f in ('20_rejilla.js', '22_cabina.js', '24_bus_hotel.js', '26_ciudad.js')] + \
    [J('sin-sustos', 'src', f) for f in ('10_cosas.js', '20_sets.js', '65_musica.js')] + [J('desde-rejilla', 'src', f) for f in ('10_cosas.js', '65_musica.js', '20_sets.js')] + [J('tiembla-fermin', 'src', '12_salas.js')] + \
    [J('pato-de-oro', 'src', f) for f in ('05_reparto.js', '10_cosas.js', '20_boveda.js', '65_musica.js')] + \
    [J('servicio-secreto', 'src', f) for f in ('10_cosas.js', '20_estanque.js', '21_cumbres.js', '22_montana.js', '23_hielo.js', '24_ladera.js')] + \
    [J('planta-99', 'src', f) for f in ('20_hueco.js', '22_torre.js', '24_vestibulo.js', '26_maquinas.js', '28_cabina.js', '30_reparto.js')] + \
    [J('a-la-playa', 'src', f) for f in ('10_cosas.js', '20_castillos.js')] + \
    [J('agua-pasada', 'src', f) for f in ('05_reparto.js', '10_cosas.js', '21_direccion.js', '22_archivo.js', '23_alma.js', '24_presa.js', '25_dique.js', '26_calabozo.js', '27_inunda.js', '28_cuartel.js', '65_musica.js', '61_lucha.js')] + \
    [J('cuac-fu', 'src', '10_ramiro.js')] + [J('truco-o-pato', 'src', f) for f in ('10_cosas.js', '65_musica.js')]
ENCAPSULADOS = [('VESTMO', [J('medialuna', 'src', '25_vestibulo.js')], ['vestibuloPaint', 'lobbyDecor'])]   # el vestíbulo del Medialuna: vestibuloPaint choca con el de «Planta 99»
# retoques de esta película sobre decorados prestados (sin tocar el original): cada uno debe encontrar su texto exactamente una vez
PARCHES = {J('las-burbujas-son-eternas', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_CB = '), ('const LABELS = ', 'const LABELS_CB = ')],
    J('las-burbujas-son-eternas', 'src', '22_club.js'): [('CLB.SILLAS.forEach(([x, z, lado], i) => put(z - 24,', 'CLB.SILLAS.forEach(([x, z, lado], i) => (i === 3 && o.sinCuarta) || put(z - 24,')],
    J('capitan-niebla', 'src', '05_reparto.js'): [('const DLG = [], LABELS = [];', 'const DLG_CN = [], LABELS_CN = [];')]}
def parche(p, txt):
    for a, b in PARCHES.get(p, []):
        if txt.count(a) != 1: print(f'parche sin encontrar en {p}: {a}'); sys.exit(1)
        txt = txt.replace(a, b)
    return txt
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
def main():
    tag = ('-' + sys.argv[sys.argv.index('--tag') + 1]) if '--tag' in sys.argv else ''
    parts = [J('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [J('personajes', 'src', 'elenco.js'), J('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src')
    film = mods('de-molde', 'src', sin=('06_dialogos.js', '70_pelicula.js')) + [J('protesto', 'src', '32_alma.js')] + [J('gotea-otro-dia', 'src', '20_cosas.js')] + \
        [J('el-pato-que-me-amo', 'src', '10_clavija.js'), J('el-pato-que-me-amo', 'src', '20_cosas.js')] + mods('las-burbujas-son-eternas', 'src', sin=('70_pelicula.js',)) + [J('vive-y-deja-arder', 'src', '10_octavo.js'), J('vive-y-deja-arder', 'src', '20_cosas.js'), J('capitan-niebla', 'src', '05_reparto.js')] + mods('roscon-royale', 'src')
    seen, dup = {}, []
    for p in parts + film:
        for m in DECL.finditer(parche(p, rd(p))):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p: dup.append(f'{n}: {seen[n]} y {p}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    caja = ''.join(f'const {ns} = (() => {{\n' + ''.join(parche(p, rd(p)) for p in L) + '\nreturn { ' + ', '.join(ex) + ' };\n})();\n' for ns, L, ex in ENCAPSULADOS)
    js = ''.join(parche(p, rd(p)) for p in parts) + caja + ''.join(parche(p, rd(p)) for p in film)
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', f'_all{tag}.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(J(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(J(here, 'dist', f'roscon-royale{tag}.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', f'roscon-royale{tag}-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts) + len(film) + sum(len(L) for _, L, _ in ENCAPSULADOS), 'módulos')
if __name__ == '__main__': main()

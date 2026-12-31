"""Alta voz · las promos verticales (9:16) del estreno, SIN DESTRIPES, compuestas con las escenas de la película.
uso:  python build.py [--promo N] [--tag X]  → dist/alta-voz-promo-N[-X].html (+ -artifact.html); sin --promo, todas las que existan (1…5)
La cadena es la del short (alta-voz-short/build.py): la película entera menos su montaje, con su guion renombrado (DLG_PELI, LABELS_PELI).
Encima, src/50_base.js (lo común: reencuadre vertical, rótulos, LED, sonido movido, bocadillos, cartel), src/6N_promoN.js (cada promo, sufijo PN)
y src/99_film.js (el FILM, que despacha a la promo elegida). El build inyecta const PROMO = N delante de la película. Ver COMO.md."""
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
EXTRA = []
ENCAPSULADOS = [('VESTMO', [J('medialuna', 'src', '25_vestibulo.js')], ['vestibuloPaint', 'lobbyDecor'])]   # el vestíbulo del Medialuna: vestibuloPaint choca con el de «Planta 99»
# retoques de la película sobre decorados prestados (sin tocar el original): cada uno debe encontrar su texto exactamente una vez
PARCHES = {J('solo-para-tus-votos', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_SV = '), ('const LABELS = ', 'const LABELS_SV = ')],
    # el módulo común de «Solo para tus votos» miraba el guion de su película (la megafonía sin retrato, las caras de Dúplex)
    J('solo-para-tus-votos', 'src', '30_comun.js'): [("for (const d of DLG) if (d.who === 'megafonia')", "for (const d of DLG_SV) if (d.who === 'megafonia')"), ("const L = DLG.filter(d => d.who === 'duplex')", "const L = DLG_SV.filter(d => d.who === 'duplex')"), ("const d = DLG.filter(q => q.who === 'duplex'", "const d = DLG_SV.filter(q => q.who === 'duplex'")],
    J('operacion-toner', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_TN = '), ('const LABELS = ', 'const LABELS_TN = ')],
    J('un-pato-nunca-es-suficiente', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_CV = '), ('const LABELS = ', 'const LABELS_CV = ')],
    J('nunca-digas-cuac-jamas', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_NC = '), ('const LABELS = ', 'const LABELS_NC = ')],
    J('sin-tiempo-para-marchitarse', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_MT = '), ('const LABELS = ', 'const LABELS_MT = ')],
    J('el-manana-nunca-muere', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_MN = '), ('const LABELS = ', 'const LABELS_MN = ')],
    J('el-manana-nunca-muere', 'src', '30_comun.js'): [("for (const d of DLG) if (d.who === 'megafonia')", "for (const d of DLG_MN) if (d.who === 'megafonia')")],   # miraba el guion de su película al cargar
    J('roscon-royale', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_RR = '), ('const LABELS = ', 'const LABELS_RR = ')],
    J('roscon-royale', 'src', '50_inicio.js'): [("for (const d of DLG) if (d.who === 'rey'", "for (const d of DLG_RR) if (d.who === 'rey'")],   # miraba el guion de su película al cargar
    J('las-burbujas-son-eternas', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_CB = '), ('const LABELS = ', 'const LABELS_CB = ')],
    J('las-burbujas-son-eternas', 'src', '22_club.js'): [('CLB.SILLAS.forEach(([x, z, lado], i) => put(z - 24,', 'CLB.SILLAS.forEach(([x, z, lado], i) => (i === 3 && o.sinCuarta) || put(z - 24,')],
    J('capitan-niebla', 'src', '05_reparto.js'): [('const DLG = [], LABELS = [];', 'const DLG_CN = [], LABELS_CN = [];')],
    J('panorama-para-mordisquear', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_MQ = '), ('const LABELS = ', 'const LABELS_MQ = ')],
    J('dr-no-consta', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_DN = '), ('const LABELS = ', 'const LABELS_DN = ')],
    J('alta-voz', 'src', '07_dialogos.js'): [('const DLG = ', 'const DLG_PELI = '), ('const LABELS = ', 'let DLG = [];   /* el de la promo: lo rellena alta-voz-promos/src/50_base.js */\nconst LABELS_PELI = ')]}
MIRAN_TN = [J('operacion-toner', 'src', f) for f in ('30_comun.js', '54_duelo.js', '56_final.js')]   # estos miraban el guion de su película (DLG): aquí, DLG_TN
MIRAN_CV = [J('un-pato-nunca-es-suficiente', 'src', '30_comun.js')]   # miraba el guion de su película (DLG): aquí, DLG_CV
MIRAN_NC = [J('nunca-digas-cuac-jamas', 'src', f) for f in ('30_comun.js', '52_registro.js', '65_musica.js')]   # miraban el guion de su película (DLG): aquí, DLG_NC
MIRAN_MT = [J('sin-tiempo-para-marchitarse', 'src', f) for f in ('30_comun.js', '56_final.js', '65_musica.js')]   # miraban el guion de su película (DLG): aquí, DLG_MT
MIRAN_MQ = [J('panorama-para-mordisquear', 'src', f) for f in ('30_comun.js', '56_final.js', '65_musica.js')]   # miraban el guion de su película (DLG): aquí, DLG_MQ
MIRAN_DN = [J('dr-no-consta', 'src', f) for f in ('30_comun.js', '65_musica.js')]   # miraban el guion de su película (DLG): aquí, DLG_DN
PELI = [J('alta-voz', 'src', f) for f in ('10_kit.js', '11_kit3.js', '50_prologo.js', '56_boveda.js', '60_piloto.js', '62_diez.js', '65_musica.js', '66_plantilla.js', '67_musica3.js', '72_manana.js', '74_bar.js', '80_musica4.js')]   # miraban el guion de la película (DLG): aquí, DLG_PELI
def parche(p, txt):
    for a, b in PARCHES.get(p, []):
        if txt.count(a) != 1: print(f'parche sin encontrar en {p}: {a}'); sys.exit(1)
        txt = txt.replace(a, b)
    if p in MIRAN_TN: txt = re.sub(r'\bDLG\b', 'DLG_TN', txt)
    if p in MIRAN_CV: txt = re.sub(r'\bDLG\b', 'DLG_CV', txt)
    if p in MIRAN_NC: txt = re.sub(r'\bDLG\b', 'DLG_NC', txt)
    if p in MIRAN_MT: txt = re.sub(r'\bDLG\b', 'DLG_MT', txt)
    if p in MIRAN_MQ: txt = re.sub(r'\bDLG\b', 'DLG_MQ', txt)
    if p in MIRAN_DN: txt = re.sub(r'\bDLG\b', 'DLG_DN', txt)
    if p in PELI: txt = re.sub(r'\bDLG\b', 'DLG_PELI', txt)
    return txt
# los módulos de la película y, al final, los de las promos (src/: 50_base, 6N_promoN y 99_film, en orden)
def FILM_MODS():
    return mods('de-molde', 'src', sin=('06_dialogos.js', '70_pelicula.js')) + [J('protesto', 'src', '32_alma.js')] + [J('gotea-otro-dia', 'src', '20_cosas.js')] + [J('el-pato-que-me-amo', 'src', '10_clavija.js'), J('el-pato-que-me-amo', 'src', '20_cosas.js')] + mods('las-burbujas-son-eternas', 'src', sin=('70_pelicula.js',)) + [J('vive-y-deja-arder', 'src', '10_octavo.js'), J('vive-y-deja-arder', 'src', '20_cosas.js'), J('capitan-niebla', 'src', '05_reparto.js')] + mods('roscon-royale', 'src', sin=('70_pelicula.js',)) + mods('el-manana-nunca-muere', 'src', sin=('70_pelicula.js',)) + mods('solo-para-tus-votos', 'src', sin=('70_pelicula.js',)) + mods('operacion-toner', 'src', sin=('70_pelicula.js',)) + mods('un-pato-nunca-es-suficiente', 'src', sin=('70_pelicula.js',)) + mods('nunca-digas-cuac-jamas', 'src', sin=('70_pelicula.js',)) + mods('sin-tiempo-para-marchitarse', 'src', sin=('70_pelicula.js',)) + mods('panorama-para-mordisquear', 'src', sin=('70_pelicula.js',)) + mods('dr-no-consta', 'src', sin=('70_pelicula.js',)) + EXTRA + mods('alta-voz', 'src', sin=('99_pelicula.js',)) + mods('alta-voz-promos', 'src')
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
def construye(n, tag):
    parts = [J('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src') + [J('personajes', 'src', 'elenco.js'), J('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src')
    film = FILM_MODS()
    seen, dup = {}, []
    for p in parts + film:
        for m in DECL.finditer(parche(p, rd(p))):
            nm = m.group(1) or m.group(2)
            if nm in seen and seen[nm] != p: dup.append(f'{nm}: {seen[nm]} y {p}')
            seen.setdefault(nm, p)
    if 'PROMO' in seen: dup.append('PROMO: lo declara el build')
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    caja = ''.join(f'const {ns} = (() => {{\n' + ''.join(parche(p, rd(p)) for p in L) + '\nreturn { ' + ', '.join(ex) + ' };\n})();\n' for ns, L, ex in ENCAPSULADOS)
    js = ''.join(parche(p, rd(p)) for p in parts) + caja + f'const PROMO = {n};\n' + ''.join(parche(p, rd(p)) for p in film)
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', f'_all-{n}{tag}.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(J(here, 'src', 'shell.html'), encoding='utf-8').read().replace('__PROMO__', str(n)); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(J(here, 'dist', f'alta-voz-promo-{n}{tag}.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', f'alta-voz-promo-{n}{tag}-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    print(f'promo {n}: ok', round(len(full) / 1e6, 2), 'MB ·', len(parts) + len(film) + sum(len(L) for _, L, _ in ENCAPSULADOS), 'módulos')
def main():
    tag = ('-' + sys.argv[sys.argv.index('--tag') + 1]) if '--tag' in sys.argv else ''
    hay = sorted(int(f[1]) for f in os.listdir(J(here, 'src')) if re.match(r'^6\d_promo\d\.js$', f))
    if '--promo' in sys.argv:
        n = int(sys.argv[sys.argv.index('--promo') + 1])
        if n not in hay: print(f'no existe src/6{n}_promo{n}.js'); sys.exit(1)
        L = [n]
    else: L = hay
    if not L: print('no hay promos en src/ (6N_promoN.js)'); sys.exit(1)
    for n in L: construye(n, tag)
if __name__ == '__main__': main()

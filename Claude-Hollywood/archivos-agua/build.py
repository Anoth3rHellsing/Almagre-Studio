"""Archivos de A.G.U.A. · el primer año de Ramiro Lagos · construye el juego en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/archivos-agua.html (+ -artifact.html para publicar)
Concatena, sin tocarlos: el núcleo (laboratorio/src/01_base.js), el motor de escenarios (escenarios/src, sin el reproductor
de películas), el elenco y las marcas, las zonas de Almagre (la calle y el parque de «Entre el Vapor y el Bit», Molienda de
«¿Para llevar?», el cuartel de A.G.U.A. de «Licencia para graznar» y las zonas compartidas de mapas/src), las Gotas de
«Agua pasada» y las poses de «Cuac-fu». Encima, src/*.js (el juego).
Comprueba que ningún nombre se declare dos veces (los módulos se concatenan) y la sintaxis con node --check."""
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
    [J('agua-pasada', 'src', f) for f in ('05_reparto.js', '10_cosas.js', '21_direccion.js', '22_archivo.js', '23_alma.js', '24_presa.js', '25_dique.js', '26_calabozo.js', '27_inunda.js', '28_cuartel.js')] + \
    [J('cuac-fu', 'src', '10_ramiro.js')]
# los decorados que chocan con otros nombres van en su propio ámbito: solo salen las funciones de la lista
ENCAPSULADOS = [('ULLOA', [J('tiembla-fermin', 'src', f) for f in ('10_noche.js', '11_casona.js', '20_vestibulo.js', '21_biblioteca.js', '22_comedor.js', '23_musica.js', '24_galeria.js', '25_alcoba.js', '26_sotano.js', '30_casa.js', '40_fachada.js', '41_piano.js', '45_reparto.js', '50_escena1.js')] + [J('archivos-agua', 'adaptadores', 'ulloa.js')],
    ['vestPaint', 'drawVestibulo', 'bibPaint', 'drawBiblioteca', 'comPaint', 'drawComedor', 'musPaint', 'drawMusica', 'galPaint', 'drawGaleria', 'alcPaint', 'drawAlcoba', 'drawPituca', 'sotPaint', 'drawSotano',
     'casaPaint', 'drawCasa', 'fachadaPaint', 'drawFachada', 'drawJardin', 'drawMansionExt', 'pianoPaint', 'salaJuego', 'mansionJuego', 'fantasmaJuego', 'VES', 'BIB', 'COM', 'MUS', 'GAL', 'ALC', 'SOT', 'MAN']),
    ('MEDIALUNA', [J('medialuna', 'src', '25_vestibulo.js')], ['vestibuloPaint', 'lobbyDecor'])]
DECL = re.compile(r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))', re.M)
def main():
    parts = [os.path.join('laboratorio', 'src', '01_base.js')] + mods('escenarios', 'src', sin=('19_reproductor.js', '25_vertical.js')) + \
        [os.path.join('personajes', 'src', 'elenco.js'), os.path.join('marcas', 'src', 'marcas.js')] + PRESTADOS + mods('mapas', 'src')
    juego = mods('archivos-agua', 'src')
    seen, dup = {}, []
    for p in parts:
        for m in DECL.finditer(rd(p)):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p: dup.append(f'{n}: {seen[n]} y {p}')
            seen.setdefault(n, p)
    for p in juego:
        for m in DECL.finditer(rd(p)):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p: dup.append(f'{n}: {seen[n]} y {p}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    caja = ''.join(f'const {ns} = (() => {{\n' + ''.join(rd(p) for p in L) + '\nreturn { ' + ', '.join(ex) + ' };\n})();\n' for ns, L, ex in ENCAPSULADOS)
    js = ''.join(rd(p) for p in parts) + caja + ''.join(rd(p) for p in juego)
    os.makedirs(os.path.join(here, 'dist'), exist_ok=True)
    jp = os.path.join(here, 'dist', '_all.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    shell = open(os.path.join(here, 'src', 'shell.html'), encoding='utf-8').read(); out = shell.replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    open(os.path.join(here, 'dist', 'archivos-agua.html'), 'w', encoding='utf-8').write(full)
    open(os.path.join(here, 'dist', 'archivos-agua-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    os.remove(jp); print('ok', round(len(full) / 1e6, 2), 'MB ·', len(parts) + len(juego) + sum(len(L) for _, L, _ in ENCAPSULADOS), 'módulos')
main()

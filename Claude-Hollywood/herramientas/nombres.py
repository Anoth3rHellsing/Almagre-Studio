"""Nombres repetidos en lo que el juego concatena, leyendo directamente de este árbol (sin pasar por traer.py ni por vendor/).
uso:  python herramientas/nombres.py [RUTA/AlmagreStudios-ArchivosdeAgua]      (por defecto, ../../AlmagreStudios-ArchivosdeAgua)
Carga el build.py de Archivos de A.G.U.A., apunta su vendor/ a este Claude-Hollywood y repite su comprobación: cada nombre que se declara
en el nivel superior (function, class, const/let/var) solo puede aparecer una vez entre el motor, el elenco, las marcas, las zonas de
mapas/src, los decorados prestados (PRESTADOS) y el propio juego; los ámbitos encapsulados (ENCAPSULADOS) solo chocan por su nombre
(lo que declaran dentro no se mira aquí: lo cazan los build.py de cada película y herramientas/duplicados.py).
Después concatena todo y pasa node --check. Sale con error si algo se repite o no compila: es lo que fallaría al hacer traer.py."""
import os, sys, importlib.util, subprocess, tempfile
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..'))
def main():
    juego = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HW, '..', '..', 'AlmagreStudios-ArchivosdeAgua'))
    bp = os.path.join(juego, 'archivos-agua', 'build.py')
    if not os.path.isfile(bp): sys.exit(f'No encuentro el build.py del juego en {bp}')
    spec = importlib.util.spec_from_file_location('build_archivos_agua', bp); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    m.VENDOR = HW   # lo que el juego toma de las películas se lee de aquí
    parts = m.partes(HW); propios = m.mods('archivos-agua', 'src')
    seen, dup = {ns: 'ENCAPSULADOS' for ns, _, _ in m.ENCAPSULADOS}, []
    for p in parts + propios:
        for n in m.nombres(m.rd(p)):
            if n in seen: dup.append(f'{n}: {seen[n]} y {p}' if seen[n] != p else f'{n}: dos veces en {p}')
            seen.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    caja = ''.join(f'const {ns} = (() => {{\n' + ''.join(m.rd(p) for p in L) + '\nreturn { ' + ', '.join(ex) + ' };\n})();\n' for ns, L, ex in m.ENCAPSULADOS)
    js = ''.join(m.rd(p) for p in parts) + caja + ''.join(m.rd(p) for p in propios)
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f: f.write(js); jp = f.name
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True); os.remove(jp)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    print(f'ok: {len(parts) + len(propios) + sum(len(L) for _, L, _ in m.ENCAPSULADOS)} módulos, {len(seen)} nombres, sin repetidos')
if __name__ == '__main__': main()

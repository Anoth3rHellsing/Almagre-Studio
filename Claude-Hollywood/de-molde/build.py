"""De molde · la imprenta de Almagre · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/de-molde.html (+ -artifact.html para publicar)
Concatena, sin tocarlos: el núcleo (laboratorio/src/01_base.js), el motor Escenarios entero, el elenco y las marcas y los decorados
y utilerías de toda la temporada (la misma lista que «¡Protesto!», que ya sabe que no chocan): la calle Almagre, la cocina, el cuartel,
A.L.M.A., la presa y la Junta de «Agua pasada», las zonas compartidas (mapas/src: la plaza y la playa), las ayudas de «¿Truco o pato?»…
+ src/*.js (la película: Cícero y sus hijos, la imprenta por dentro, la Calle de Molde y Villapliego, los insertos y el vals de los tipos).
Comprueba que ningún nombre se declare dos veces (los módulos se concatenan) y la sintaxis con node --check."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='de-molde',
        prestados=prestados_t1(sin=(J('agua-pasada', 'src', '61_lucha.js'),)),
        film=mods('de-molde', 'src'),
    )

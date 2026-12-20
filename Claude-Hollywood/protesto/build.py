"""¡Protesto! · el primer juicio de Almagre · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/protesto.html (+ -artifact.html para publicar)
Concatena, sin tocarlos: el núcleo (laboratorio/src/01_base.js), el motor Escenarios entero, el elenco y las marcas y los decorados
y utilerías de toda la temporada (la misma lista que el juego Archivos de A.G.U.A., que ya sabe que no chocan): la calle, el parque y la
cocina Brasa y Bruma de «Entre el Vapor y el Bit», el cuartel de «Licencia para graznar», A.L.M.A. y su jaula de «Agua pasada», Don Caudal…
+ la música de «Agua pasada» (temas de cada villano, la marcha de A.L.M.A.) + las zonas compartidas (mapas/src)
+ las ayudas, disfraces y la música de «¿Truco o pato?» (truco-o-pato/src/10_cosas.js y 65_musica.js: hablaTP, cuTP, lagrimaTP, el tema de Rosa…)
+ src/*.js (la película: la sala de plenos, Su Señoría Fiel, el Fiscal Trizas, los bocadillos y el alegato).
Comprueba que ningún nombre se declare dos veces (los módulos se concatenan) y la sintaxis con node --check."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='protesto',
        prestados=prestados_t1(sin=(J('agua-pasada', 'src', '61_lucha.js'),)),
        encapsulados=[],
        film=mods('protesto', 'src'),
    )

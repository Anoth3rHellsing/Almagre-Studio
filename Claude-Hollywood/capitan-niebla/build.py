"""Capitán Niebla · octava aventura de Ramiro Lagos (la primera de A.L.M.A.) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/capitan-niebla.html (+ -artifact.html para publicar)
Concatena, sin tocarlos: el núcleo (laboratorio/src/01_base.js), el motor Escenarios entero, el elenco y las marcas y los decorados
y utilerías de toda la temporada (la misma lista que el juego Archivos de A.G.U.A., que ya sabe que no chocan): la calle, el parque y la
cocina Brasa y Bruma de «Entre el Vapor y el Bit», el cuartel de «Licencia para graznar», A.L.M.A. y su jaula de «Agua pasada», Don Caudal…
+ la música de «Agua pasada» (temas de cada villano, la marcha de A.L.M.A.) + las zonas compartidas (mapas/src)
+ las ayudas y la música de «¿Truco o pato?» + la pelea de «Agua pasada» + src/*.js (la película).
Comprueba que ningún nombre se declare dos veces (los módulos se concatenan) y la sintaxis con node --check."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='capitan-niebla',
        prestados=prestados_t1(
            sin=(J('agua-pasada', 'src', '61_lucha.js'),),
            extra_despues={
                J('cuac-fu', 'src', '10_ramiro.js'): [
                    J('agua-pasada', 'src', '60_presa.js'),
                    J('agua-pasada', 'src', '61_lucha.js'),
                ],
            },
        ),
        encapsulados=[],
        parches={
            J('mapas', 'src', '20_playa.js'): [
                ('put(PY.PIER.z0, () => pyPier(t, ren));', 'if (!PYX.sinMuelle) put(PY.PIER.z0, () => pyPier(t, ren));'),
            ],
        },
        film=mods('capitan-niebla', 'src'),
    )

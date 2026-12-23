"""¿Con quién le pongo? · el short de «El pato que me amó», hecho para 9:16 (no recortado de la película).
uso:  python build.py  → dist/el-pato-que-me-amo-short.html (+ -artifact.html)
Lo mismo que «El pato que me amó» sin su guion ni su montaje + src/*.js (el sketch: la cabina suena, Lina contesta y la llamada no era para ella)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='el-pato-que-me-amo-short',
        prestados=prestados_t1(sin=(J('agua-pasada', 'src', '61_lucha.js'),)),
        film=(
            [J('de-molde', 'src', f) for f in (
                '10_reparto.js', '15_cosas.js', '16_insertos.js', '20_imprenta.js',
                '22_calles.js', '52_actoI.js', '65_musica.js', '66_radio.js',
            )]
            + [J('protesto', 'src', '32_alma.js'), J('gotea-otro-dia', 'src', '20_cosas.js')]
            + [J('el-pato-que-me-amo', 'src', f) for f in ('10_clavija.js', '20_cosas.js')]
            + mods('el-pato-que-me-amo-short', 'src')
        ),
    )

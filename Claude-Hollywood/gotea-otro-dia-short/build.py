"""¿Cómo saber si un periódico es falso? · el short de «Gotea otro día», hecho para 9:16 (no recortado de la película).
uso:  python build.py  → dist/gotea-otro-dia-short.html (+ -artifact.html)
Lo mismo que «Gotea otro día» sin su guion ni su montaje + src/*.js (el sketch: Pipa busca con la lupa la g del rabito roto)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='gotea-otro-dia-short',
        prestados=prestados_t1(sin=(J('agua-pasada', 'src', '61_lucha.js'),)),
        film=(
            [J('de-molde', 'src', f) for f in (
                '10_reparto.js', '15_cosas.js', '16_insertos.js', '20_imprenta.js', '22_calles.js', '65_musica.js',
            )]
            + [J('gotea-otro-dia', 'src', f) for f in ('11_trizas.js', '20_cosas.js', '22_insertos.js')]
            + mods('gotea-otro-dia-short', 'src')
        ),
    )

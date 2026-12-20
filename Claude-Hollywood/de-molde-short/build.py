"""¿Sabías que los periódicos se escribían al revés? · el short promocional de «De molde», hecho para 9:16 (no recortado de la película).
uso:  python build.py  → dist/de-molde-short.html (+ -artifact.html)
Lo mismo que «De molde» (motor, elenco, decorados prestados) + de-molde/src: el reparto, las cosas, los insertos, la imprenta y las calles
y la música (temaCiceroMO y el foley) + src/*.js (el sketch: Fermín compone su nombre al derecho y sale NÍMREF)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='de-molde-short',
        prestados=prestados_t1(sin=(J('agua-pasada', 'src', '61_lucha.js'),)),
        film=(
            [J('de-molde', 'src', f) for f in (
                '10_reparto.js', '15_cosas.js', '16_insertos.js', '20_imprenta.js', '22_calles.js', '65_musica.js',
            )]
            + mods('de-molde-short', 'src')
        ),
    )

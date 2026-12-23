"""Nunca digas cuac jamás (Ramiro 18, episodio 35: San Valentín; un Cyrano con una fotocopia) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py [--tag X]  → dist/nunca-digas-cuac-jamas[-X].html (+ -artifact.html)
Lo mismo que «Un pato nunca es suficiente» (motor, elenco, decorados de toda la temporada, Rejilla, «Operación Tóner») + «Un pato nunca es
suficiente» entera menos su montaje (los dos patos, los disfraces, la visión de la Copia, la plaza, el parque y la cocina envueltos, su
música: lo que acaba en CV; su guion hablado entra con DLG y LABELS renombrados: DLG_CV, LABELS_CV, y su módulo común pasa a mirar DLG_CV)
+ src/*.js (lo nuevo, con el sufijo NC)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='nunca-digas-cuac-jamas',
        desde='un-pato-nunca-es-suficiente',
        film=mods('nunca-digas-cuac-jamas', 'src'),
    )

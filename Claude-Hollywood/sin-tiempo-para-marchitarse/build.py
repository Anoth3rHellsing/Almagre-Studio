"""Sin tiempo para marchitarse (Ramiro 19, episodio 36: el clavel se marchita en Rejilla; Blas) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py [--tag X]  → dist/sin-tiempo-para-marchitarse[-X].html (+ -artifact.html)
Lo mismo que «Nunca digas cuac jamás» (motor, elenco, decorados de toda la temporada, Rejilla, «Operación Tóner», «Un pato nunca es
suficiente») + «Nunca digas cuac jamás» entera menos su montaje (el registro y los letreros de la Copia, la plaza, A.L.M.A. y la planta 100
envueltas, la hoja en pantalla, su música: lo que acaba en NC; su guion hablado entra con DLG y LABELS renombrados: DLG_NC, LABELS_NC, y sus
módulos que miraban DLG pasan a mirar DLG_NC) + src/*.js (lo nuevo, con el sufijo MT)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='sin-tiempo-para-marchitarse',
        desde='nunca-digas-cuac-jamas',
        film=mods('sin-tiempo-para-marchitarse', 'src'),
    )

"""Un pato nunca es suficiente (Ramiro 17, episodio 34: Martes de Carnaval, la Copia devuelve la visita) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py [--tag X]  → dist/un-pato-nunca-es-suficiente[-X].html (+ -artifact.html)
Lo mismo que «Operación Tóner» (motor, elenco, decorados de toda la temporada, Rejilla entera, «Solo para tus votos») + «Operación Tóner»
entera menos su montaje (la Copia del duelo, Ramiro en pelea, todo lo plastificado, su música: lo que acaba en TN; su guion hablado entra
con DLG y LABELS renombrados: DLG_TN, LABELS_TN, y sus módulos que miraban DLG pasan a mirar DLG_TN) + src/*.js (lo nuevo, con el sufijo CV)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='un-pato-nunca-es-suficiente',
        desde='operacion-toner',
        film=mods('un-pato-nunca-es-suficiente', 'src'),
    )

"""Operación Tóner (Ramiro 16, episodio 33: Ramiro contra Ramiro plastificado) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py [--tag X]  → dist/operacion-toner[-X].html (+ -artifact.html)
Lo mismo que «Solo para tus votos» (motor, elenco, decorados de toda la temporada, Ciudad Rejilla entera, «El mañana nunca muere») +
«Solo para tus votos» entera menos su montaje (la Copia plastificada, Blas, la plastificadora, la utilería electoral, su música: todo lo que
acaba en SV; su guion hablado entra con DLG y LABELS renombrados: DLG_SV, LABELS_SV) + src/*.js (lo nuevo de este episodio, con el sufijo TN)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='operacion-toner',
        desde='solo-para-tus-votos',
        film=mods('operacion-toner', 'src'),
    )

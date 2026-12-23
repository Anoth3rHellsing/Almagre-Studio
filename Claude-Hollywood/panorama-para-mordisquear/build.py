"""Panorama para mordisquear (Ramiro 20, episodio 37: llega Tequila, el conejo, y abre un bar de cine negro) · construye la película en un solo HTML.
uso:  python build.py [--tag X]  → dist/panorama-para-mordisquear[-X].html (+ -artifact.html)
Lo mismo que «Sin tiempo para marchitarse» + «Sin tiempo para marchitarse» entera menos su montaje (Blas y la Copia de esa película, Rejilla en
gris, la utilería del clavel, la plaza con el puesto de Carmen, la circular, su música: lo que acaba en MT; su guion hablado entra con DLG y
LABELS renombrados: DLG_MT, LABELS_MT, y sus módulos que miraban DLG pasan a mirar DLG_MT) + src/*.js (lo nuevo, con el sufijo MQ)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='panorama-para-mordisquear',
        desde='sin-tiempo-para-marchitarse',
        film=mods('panorama-para-mordisquear', 'src'),
    )

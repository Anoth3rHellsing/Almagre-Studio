"""Roscón Royale (Ramiro 13, episodio 30) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/roscon-royale.html (+ -artifact.html)
Lo mismo que «Las burbujas son eternas» (motor, elenco, decorados de toda la temporada, de-molde/src sin su guion ni su montaje, el A.L.M.A. de
«¡Protesto!», las cosas de «Gotea otro día», Doña Clavija y las cosas de «El pato que me amó», las ayudas de la pelea de «Agua pasada»)
+ «Las burbujas son eternas» entera menos su montaje (el Conde, la fuente con gas, el Club de la planta 100, los catres de la bóveda, su música;
su guion hablado entra con DLG y LABELS renombrados: DLG_CB, LABELS_CB) + el Octavo y sus cosas de «Vive y deja arder» (Piloto, las velas)
+ el reparto de «Capitán Niebla» (la sirena del puerto) + src/*.js (el Cuarto Rey, la cuarta silla, el roscón, la esfera de la torre, las escenas, la música)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='roscon-royale',
        desde='las-burbujas-son-eternas',
        film=mods('roscon-royale', 'src'),
    )

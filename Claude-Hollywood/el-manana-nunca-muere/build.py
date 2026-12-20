"""El mañana nunca muere (Ramiro 14, episodio 31: la de Lina) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py [--tag X]  → dist/el-manana-nunca-muere[-X].html (+ -artifact.html)
Lo mismo que «Roscón Royale» (motor, elenco, decorados de toda la temporada, entre ellos los de Ciudad Rejilla: la calle y la oficina de
«Fermín, sin sustos», el vestíbulo, la copistería y el tejado de «Desde Rejilla con amor», el autobús y el hotel de «Frecuencia Medialuna»)
+ «Roscón Royale» entera menos su montaje (el Rey, la cuarta silla con su placa, la plaza vestida; su guion hablado entra con DLG y LABELS
renombrados: DLG_RR, LABELS_RR) + src/*.js (la 48, el reloj de fichar, los aviones de papel, las escenas, la música)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='el-manana-nunca-muere',
        desde='roscon-royale',
        film=mods('el-manana-nunca-muere', 'src'),
    )

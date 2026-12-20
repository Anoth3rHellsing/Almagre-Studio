"""Solo para tus votos (Ramiro 15, episodio 32: las primeras elecciones de Rejilla y el regreso de la Copia) · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py [--tag X]  → dist/solo-para-tus-votos[-X].html (+ -artifact.html)
Lo mismo que «El mañana nunca muere» (motor, elenco, decorados de toda la temporada, Ciudad Rejilla entera) + «El mañana nunca muere»
entera menos su montaje (la 48/Alba, el reloj de fichar, la Torre por fuera, el vestíbulo y la oficina con su gente; su guion hablado entra
con DLG y LABELS renombrados: DLG_MN, LABELS_MN) + src/*.js (lo nuevo de este episodio, con el sufijo SV)."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import construir, mods


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='solo-para-tus-votos',
        desde='el-manana-nunca-muere',
        film=mods('solo-para-tus-votos', 'src'),
    )

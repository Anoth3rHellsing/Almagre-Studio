"""¿Truco o pato? · especial de la Noche de Ánimas · construye la película en un solo HTML (todo es código: dibujo y sonido).
uso:  python build.py  → dist/truco-o-pato.html (+ -artifact.html para publicar)
Concatena, sin tocarlos: el núcleo (laboratorio/src/01_base.js), el motor Escenarios entero, el elenco y las marcas y los decorados
y utilerías de toda la temporada (la misma lista que el juego Archivos de A.G.U.A., que ya sabe que no chocan): la calle, el parque y la
cocina Brasa y Bruma de «Entre el Vapor y el Bit», el cuartel de «Licencia para graznar», A.L.M.A. y su jaula de «Agua pasada», Don Caudal…
+ la música de «Agua pasada» (temas de cada villano, la marcha de A.L.M.A.) + las zonas compartidas (mapas/src)
+ la Mansión Ulloa de «¡Tiembla, Fermín!» en su propio ámbito (ULLOA, con ulloa/adaptador.js) + src/*.js (la película).
Comprueba que ningún nombre se declare dos veces (los módulos se concatenan) y la sintaxis con node --check."""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
from construir import J, construir, mods, prestados_t1


if __name__ == '__main__':
    construir(
        os.path.dirname(os.path.abspath(__file__)),
        salida='truco-o-pato',
        prestados=prestados_t1(sin=(
            J('agua-pasada', 'src', '61_lucha.js'),
            J('truco-o-pato', 'src', '10_cosas.js'),
            J('truco-o-pato', 'src', '65_musica.js'),
        )),
        encapsulados=[(
            'ULLOA',
            [J('tiembla-fermin', 'src', f) for f in (
                '10_noche.js', '11_casona.js', '20_vestibulo.js', '21_biblioteca.js',
                '22_comedor.js', '23_musica.js', '24_galeria.js', '25_alcoba.js',
                '26_sotano.js', '30_casa.js', '40_fachada.js', '41_piano.js',
                '45_reparto.js', '50_escena1.js', '55_partitura.js',
            )] + [J('truco-o-pato', 'ulloa', 'adaptador.js')],
            [
                'vestPaint', 'bibPaint', 'comPaint', 'musPaint', 'galPaint', 'alcPaint',
                'sotPaint', 'casaPaint', 'fachadaPaint', 'pianoPaint', 'drawMansionExt',
                'drawJardin', 'salaFilm', 'mansionFilm', 'fantasmaFilm', 'valsUlloa',
                'VES', 'BIB', 'COM', 'MUS', 'GAL', 'ALC', 'SOT', 'MAN',
            ],
        )],
        parches={
            J('tiembla-fermin', 'src', '40_fachada.js'): [
                ('for (const x of [-230, -90, 90, 230])', 'for (const x of [-230, 230])'),
            ],
        },
        film=mods('truco-o-pato', 'src'),
    )

"""Prepara el skill almagre-2d.   python plugins/almagre-2d/sync.py [--check]
motor/base es COPIA de Claude-Hollywood (no se edita aquí). Lo propio: motor/2d, motor/mundo y motor/reparto; estos dos los copia almagre-2-5d: pasa después su sync.py.
motor/reparto (SKI y su reparto) y mundo/05_bocadillos.js vienen de Claude-Hollywood/ski y escenarios/17_bocadillos.js, sin comentarios de guion."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import sincroniza_pixel as S
TROZOS = {**S.TROZOS, '06_perspectiva.js': [('escenarios/src/26_estructuras.js', r'^(PXBUF|SWC|texPx|vplaneSW)$'), ('escenarios/src/12_sol.js', r'^hull2$'), ('escenarios/src/01_luces.js', r'^tint$')]}
S.main(HERE, 'almagre-2d', lambda pl: S.base(pl, {**S.BASE, '05_mundo.js': 'escenarios/src/10_mundo.js'}, TROZOS), ['base'])

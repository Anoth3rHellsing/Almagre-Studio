"""Prepara el skill almagre-2-5d.   python plugins/almagre-2-5d/sync.py [--check]
Lo propio es motor/25d. Todo lo demás es COPIA: motor/base de Claude-Hollywood, motor/3d de almagre-3d y motor/mundo + motor/reparto de almagre-2d y también references/ESCENA.md, PERSONAJES.md y src/10_escenas.js (se editan allí)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); PL_ = os.path.dirname(HERE); sys.path.insert(0, PL_)
import sincroniza_pixel as S
def copias(pl):
    m = lambda n, c: S.J(PL_, n, 'skills', n, 'assets', 'plantilla', 'motor', c); d = lambda c: S.J(pl, 'motor', c)
    refs = {S.J(PL_, 'almagre-2-5d', 'skills', 'almagre-2-5d', 'references', f): S.rb(S.J(PL_, 'almagre-2d', 'skills', 'almagre-2d', 'references', f)) for f in ('ESCENA.md', 'PERSONAJES.md')}
    refs[S.J(pl, 'src', '10_escenas.js')] = S.rb(S.J(PL_, 'almagre-2d', 'skills', 'almagre-2d', 'assets', 'plantilla', 'src', '10_escenas.js'))
    return {**refs, **S.base(pl), **S.carpeta(m('almagre-3d', '3d'), d('3d'), ('22_voxel.js',)), **S.carpeta(m('almagre-2d', 'mundo'), d('mundo')), **S.carpeta(m('almagre-2d', 'reparto'), d('reparto'))}
S.main(HERE, 'almagre-2-5d', copias, ['base', '3d', 'mundo', 'reparto'])

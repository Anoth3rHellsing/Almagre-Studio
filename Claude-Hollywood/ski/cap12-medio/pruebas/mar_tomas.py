"""SKI · 12 ½ · el mar y los primeros planos en su sitio de la película, con tomas de mentira, mientras no estén las de verdad.
uso: python3 pruebas/mar_tomas.py   (después de build.py --tag mar) → dist/ski-cap12-medio-mart.html; luego SK_TAG=mart node pruebas/hoja.js …"""
import pathlib
D = pathlib.Path(__file__).resolve().parent.parent / 'dist'
s = (D / 'ski-cap12-medio-mar.html').read_text(encoding='utf8')
T = """
FILM.tomas.splice(0, FILM.tomas.length, ...FILM.tomas.filter(q => q.t0 < SKTEC.muerde || q.t0 >= SKPA7.END));
toma(SKTEC.muerde, 'libro', t => marCam('general')); toma(SKMAR.tira, 'libro', t => marCam('barco', lin01(t, SKMAR.tira, SKMAR.avion))); toma(SKMAR.cerco, 'libro', t => marCam('general'));
insToma(gotasSK()[0].t - 2, 'gota', { hasta: gotasSK()[0].t + 1 }); toma(SKTEC.hilo + 6, 'libro', t => marCam('general')); FILM.tomas.push(FILM.tomas.splice(FILM.tomas.findIndex(q => q.t0 === SKTEC.muerde), 1)[0]);
insToma(SKBCO.aprieta - .1, 'secar'); toma(SKBCO.c49, 'libro', t => marCam('general')); insToma(SKPA1.pone, 'pulgar', { hasta: SKPA1.pone + 3, confeti: t => (t - SKPA1.pone - 1) * 1.2, ala: t => (t - SKPA1.pone - 2) * 1.5 }); insToma(SKPA7.yema, 'yema'); [['cucurucho', {}], ['instrucciones', {}], ['instrucciones', { mordida: true }], ['mordisco', {}]].forEach(([n, o], i) => insToma(SKBCO.A + 1 + i * 2, n, { hasta: SKBCO.A + 3 + i * 2, ...o })); toma(SKBCO.A + 9, 'libro', t => marCam('general'));
actua(SKMAR.A, SKMAR.avion, (t, D) => { const R = marBarco(D); D.ski({ en: [R.lengua[0] - 40, R.lengua[2] - 6] }); });
FILM.tomas.sort((a, b) => a.t0 - b.t0);
"""
i = s.index('return CARTON_FUERA; })();')
(D / 'ski-cap12-medio-mart.html').write_text(s[:i] + T + s[i:], encoding='utf8'); print('ok')

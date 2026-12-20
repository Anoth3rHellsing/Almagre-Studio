"""Constructor compartido para las películas, shorts y miniaturas de Claude Hollywood.

Centraliza la base del motor Escenarios, los módulos prestados de la temporada 1,
las capas acumulativas de la temporada 2+ (con sus parches de aislamiento de DLG/LABELS),
el chequeo de nombres duplicados, la validación con `node --check` y el empaquetado en
un solo HTML (+ versión `-artifact.html`).

Uso típico desde `<pelicula>/build.py`:

    import os, sys
    sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'herramientas')))
    from construir import construir, mods

    if __name__ == '__main__':
        construir(
            os.path.dirname(os.path.abspath(__file__)),
            salida='mi-pelicula',
            desde='panorama-para-mordisquear',
            film=mods('mi-pelicula', 'src'),
        )
"""
import os
import re
import subprocess
import sys

J = os.path.join
HW = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

DECL = re.compile(
    r'^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))',
    re.M,
)


def rd(*p):
    """Lee un archivo relativo a Claude-Hollywood/ y asegura salto de línea final."""
    return open(os.path.join(HW, *p), encoding='utf-8').read() + '\n'


def mods(*p, sin=()):
    """Lista ordenada de módulos JS numerados (NN_*.js) dentro de una carpeta."""
    d = os.path.join(HW, *p)
    return [
        os.path.join(*p, f)
        for f in sorted(os.listdir(d))
        if f.endswith('.js') and f[:2].isdigit() and f not in sin
    ]


# Módulos prestados de la temporada 1 (orden exacto de concatenación)
PRESTADOS_T1 = (
    [J('vapor-y-bit', 'src', f) for f in (
        '40_calle.js', '43_parque.js', '44_escena3.js',
        '30_estudio.js', '31_utileria.js', '45_cocina.js', '46_recetas.js',
    )]
    + [J('graznar', 'src', f) for f in (
        '10_util.js', '20_cuartel.js', '22_guarida.js', '24_isla.js',
        '26_utileria.js', '30_insertos.js', '55_partitura.js',
    )]
    + [J('para-llevar', 'src', f) for f in ('10_molienda.js', '12_estudio.js')]
    + [
        J('alcalde', 'src', '10_extra.js'),
        J('nada-dos-veces', 'src', '10_extra.js'),
        J('nada-dos-veces', 'src', '20_crater.js'),
        J('algo-que-traer', 'src', '10_cosas.js'),
    ]
    + [J('juramento-almagre', 'comun', f) for f in ('30_cine.js', '35_insertos.js', '40_musica.js')]
    + [J('corten', 'src', f) for f in ('10_cosas.js', '59_musica.js')]
    + [J('medialuna', 'src', f) for f in ('20_rejilla.js', '22_cabina.js', '24_bus_hotel.js', '26_ciudad.js')]
    + [J('sin-sustos', 'src', f) for f in ('10_cosas.js', '20_sets.js', '65_musica.js')]
    + [J('desde-rejilla', 'src', f) for f in ('10_cosas.js', '65_musica.js', '20_sets.js')]
    + [J('tiembla-fermin', 'src', '12_salas.js')]
    + [J('pato-de-oro', 'src', f) for f in ('05_reparto.js', '10_cosas.js', '20_boveda.js', '65_musica.js')]
    + [J('servicio-secreto', 'src', f) for f in (
        '10_cosas.js', '20_estanque.js', '21_cumbres.js', '22_montana.js', '23_hielo.js', '24_ladera.js',
    )]
    + [J('planta-99', 'src', f) for f in (
        '20_hueco.js', '22_torre.js', '24_vestibulo.js', '26_maquinas.js', '28_cabina.js', '30_reparto.js',
    )]
    + [J('a-la-playa', 'src', f) for f in ('10_cosas.js', '20_castillos.js')]
    + [J('agua-pasada', 'src', f) for f in (
        '05_reparto.js', '10_cosas.js', '21_direccion.js', '22_archivo.js', '23_alma.js',
        '24_presa.js', '25_dique.js', '26_calabozo.js', '27_inunda.js', '28_cuartel.js',
        '65_musica.js', '61_lucha.js',
    )]
    + [J('cuac-fu', 'src', '10_ramiro.js')]
    + [J('truco-o-pato', 'src', f) for f in ('10_cosas.js', '65_musica.js')]
)

# El vestíbulo del Medialuna choca en nombre (`vestibuloPaint`) con el de Planta 99
ENCAP_VESTMO = [
    ('VESTMO', [J('medialuna', 'src', '25_vestibulo.js')], ['vestibuloPaint', 'lobbyDecor']),
]


def prestados_t1(sin=(), extra_despues=None):
    """Devuelve PRESTADOS_T1 filtrando `sin` e insertando `extra_despues` ({ruta: [rutas]})."""
    excluir = set(sin)
    out = []
    for p in PRESTADOS_T1:
        if p in excluir:
            continue
        out.append(p)
        if extra_despues and p in extra_despues:
            out.extend(extra_despues[p])
    return out


def base_t2():
    """Preámbulo común de los episodios de la temporada 2 (desde «Las burbujas son eternas»)."""
    return (
        mods('de-molde', 'src', sin=('06_dialogos.js', '70_pelicula.js'))
        + [J('protesto', 'src', '32_alma.js')]
        + [J('gotea-otro-dia', 'src', '20_cosas.js')]
        + [J('el-pato-que-me-amo', 'src', '10_clavija.js'), J('el-pato-que-me-amo', 'src', '20_cosas.js')]
    )


def _parche_dlg(ep, sufijo):
    return {
        J(ep, 'src', '07_dialogos.js'): [
            ('const DLG = ', f'const DLG_{sufijo} = '),
            ('const LABELS = ', f'const LABELS_{sufijo} = '),
        ]
    }


def parche_peli_base(ep, comentario):
    """Renombra DLG/LABELS del episodio base para un short o proyecto de miniaturas."""
    return {
        J(ep, 'src', '07_dialogos.js'): [
            ('const DLG = ', 'const DLG_PELI = '),
            ('const LABELS = ', f'let DLG = [];   /* {comentario} */\nconst LABELS_PELI = '),
        ]
    }


# Registro ordenado de capas reutilizables de la temporada 2+.
# Cada entrada describe cómo incluir un episodio como biblioteca sin colisiones de DLG/LABELS.
CAPAS = [
    {
        'nombre': 'las-burbujas-son-eternas',
        'sufijo': 'CB',
        'extra': [
            J('vive-y-deja-arder', 'src', '10_octavo.js'),
            J('vive-y-deja-arder', 'src', '20_cosas.js'),
            J('capitan-niebla', 'src', '05_reparto.js'),
        ],
        'parches': {
            J('las-burbujas-son-eternas', 'src', '22_club.js'): [
                (
                    'CLB.SILLAS.forEach(([x, z, lado], i) => put(z - 24,',
                    'CLB.SILLAS.forEach(([x, z, lado], i) => (i === 3 && o.sinCuarta) || put(z - 24,',
                ),
            ],
            J('capitan-niebla', 'src', '05_reparto.js'): [
                ('const DLG = [], LABELS = [];', 'const DLG_CN = [], LABELS_CN = [];'),
            ],
        },
        'miran': (),
    },
    {
        'nombre': 'roscon-royale',
        'sufijo': 'RR',
        'extra': [],
        'parches': {
            J('roscon-royale', 'src', '50_inicio.js'): [
                ("for (const d of DLG) if (d.who === 'rey'", "for (const d of DLG_RR) if (d.who === 'rey'"),
            ],
        },
        'miran': (),
    },
    {
        'nombre': 'el-manana-nunca-muere',
        'sufijo': 'MN',
        'extra': [],
        'parches': {
            J('el-manana-nunca-muere', 'src', '30_comun.js'): [
                ("for (const d of DLG) if (d.who === 'megafonia')", "for (const d of DLG_MN) if (d.who === 'megafonia')"),
            ],
        },
        'miran': (),
    },
    {
        'nombre': 'solo-para-tus-votos',
        'sufijo': 'SV',
        'extra': [],
        'parches': {
            J('solo-para-tus-votos', 'src', '30_comun.js'): [
                ("for (const d of DLG) if (d.who === 'megafonia')", "for (const d of DLG_SV) if (d.who === 'megafonia')"),
                ("const L = DLG.filter(d => d.who === 'duplex')", "const L = DLG_SV.filter(d => d.who === 'duplex')"),
                ("const d = DLG.filter(q => q.who === 'duplex'", "const d = DLG_SV.filter(q => q.who === 'duplex'"),
            ],
        },
        'miran': (),
    },
    {
        'nombre': 'operacion-toner',
        'sufijo': 'TN',
        'extra': [],
        'parches': {},
        'miran': ('30_comun.js', '54_duelo.js', '56_final.js'),
    },
    {
        'nombre': 'un-pato-nunca-es-suficiente',
        'sufijo': 'CV',
        'extra': [],
        'parches': {},
        'miran': ('30_comun.js',),
    },
    {
        'nombre': 'nunca-digas-cuac-jamas',
        'sufijo': 'NC',
        'extra': [],
        'parches': {},
        'miran': ('30_comun.js', '52_registro.js', '65_musica.js'),
    },
    {
        'nombre': 'sin-tiempo-para-marchitarse',
        'sufijo': 'MT',
        'extra': [],
        'parches': {},
        'miran': ('30_comun.js', '56_final.js', '65_musica.js'),
    },
    {
        'nombre': 'panorama-para-mordisquear',
        'sufijo': 'MQ',
        'extra': [],
        'parches': {},
        'miran': ('30_comun.js', '56_final.js', '65_musica.js'),
    },
]


def cadena(hasta):
    """Construye (modulos, parches, dlg_regex) acumulando CAPAS desde T2 hasta `hasta` (incluido)."""
    modulos = base_t2()
    parches = {}
    dlg_regex = {}
    encontrado = False
    for capa in CAPAS:
        ep = capa['nombre']
        suf = capa['sufijo']
        modulos.extend(mods(ep, 'src', sin=('70_pelicula.js',)))
        modulos.extend(capa['extra'])
        for ruta, reglas in _parche_dlg(ep, suf).items():
            parches.setdefault(ruta, []).extend(reglas)
        for ruta, reglas in capa['parches'].items():
            parches.setdefault(ruta, []).extend(reglas)
        for f in capa['miran']:
            dlg_regex[J(ep, 'src', f)] = f'DLG_{suf}'
        if ep == hasta:
            encontrado = True
            break
    if not encontrado:
        raise ValueError(f'Capa desconocida en CAPAS: {hasta}')
    return modulos, parches, dlg_regex


def _combinar_parches(*diccionarios):
    out = {}
    for d in diccionarios:
        if not d:
            continue
        for ruta, reglas in d.items():
            out.setdefault(ruta, []).extend(reglas)
    return out


def construir(
    here,
    salida,
    film=(),
    desde=None,
    prestados=None,
    encapsulados=None,
    parches=None,
    dlg_regex=None,
    insk=(),
    artifact=True,
    permitir_tag=True,
):
    """Construye el HTML autocontenido (y opcionalmente `-artifact.html`) en `<here>/dist/`."""
    tag = ''
    if permitir_tag and '--tag' in sys.argv:
        tag = '-' + sys.argv[sys.argv.index('--tag') + 1]

    prest = PRESTADOS_T1 if prestados is None else prestados
    encap = ENCAP_VESTMO if encapsulados is None else encapsulados

    mod_cadena, parches_cadena, regex_cadena = ([], {}, {})
    if desde is not None:
        mod_cadena, parches_cadena, regex_cadena = cadena(desde)

    parches_tot = _combinar_parches(parches_cadena, parches)
    regex_tot = dict(regex_cadena)
    if dlg_regex:
        regex_tot.update(dlg_regex)
    insk_set = set(insk)

    def aplicar_parche(p, txt):
        for a, b in parches_tot.get(p, []):
            if txt.count(a) != 1:
                print(f'parche sin encontrar en {p}: {a}')
                sys.exit(1)
            txt = txt.replace(a, b)
        if p in insk_set:
            txt = txt.replace('insK()', 'insKSS()')
        if p in regex_tot:
            txt = re.sub(r'\bDLG\b', regex_tot[p], txt)
        return txt

    parts = (
        [J('laboratorio', 'src', '01_base.js')]
        + mods('escenarios', 'src')
        + [J('personajes', 'src', 'elenco.js'), J('marcas', 'src', 'marcas.js')]
        + list(prest)
        + mods('mapas', 'src')
    )
    film_tot = mod_cadena + list(film)

    seen, dup = {}, []
    for p in parts + film_tot:
        for m in DECL.finditer(aplicar_parche(p, rd(p))):
            n = m.group(1) or m.group(2)
            if n in seen and seen[n] != p:
                dup.append(f'{n}: {seen[n]} y {p}')
            seen.setdefault(n, p)
    if dup:
        print('nombres repetidos:\n  ' + '\n  '.join(dup))
        sys.exit(1)

    caja = ''.join(
        f'const {ns} = (() => {{\n'
        + ''.join(aplicar_parche(p, rd(p)) for p in rutas)
        + '\nreturn { ' + ', '.join(ex) + ' };\n})();\n'
        for ns, rutas, ex in encap
    )
    js = ''.join(aplicar_parche(p, rd(p)) for p in parts) + caja + ''.join(aplicar_parche(p, rd(p)) for p in film_tot)

    dist = J(here, 'dist')
    os.makedirs(dist, exist_ok=True)
    jp = J(dist, f'_all{tag}.js')
    open(jp, 'w', encoding='utf-8').write(js)

    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode:
        print(r.stderr[:3000])
        sys.exit(1)

    shell = open(J(here, 'src', 'shell.html'), encoding='utf-8').read()
    out = shell.replace('/*__JS__*/', js)
    full = (
        '<!doctype html><html lang="es"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        + out.replace('<!--BODY-->', '</head><body>')
        + '</body></html>'
    )
    open(J(dist, f'{salida}{tag}.html'), 'w', encoding='utf-8').write(full)
    if artifact:
        open(J(dist, f'{salida}{tag}-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))

    if '--keep' not in sys.argv:
        os.remove(jp)

    n_mod = len(parts) + len(film_tot) + sum(len(rutas) for _, rutas, _ in encap)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', n_mod, 'módulos')

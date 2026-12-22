"""Las desventuras de SKI · especial de cruce «El hombre de la espada barata» · construye la película en un solo HTML.
uso:  python build.py [--tag X] [--keep] [--tapados]  → dist/ski-cruce[-X].html (+ -artifact.html)

Cadena (en este orden):
  1. el motor (laboratorio/01_base.js + escenarios/src + elenco + marcas);
  2. lo común de la serie (ski/src: SKI y los módulos numerados);
  3. src/ con número menor de 20 (05_base.js, 07_dialogos.js): POS, T_TP, LOAD_SK y el guion, que lo prestado mira al cargar;
  4. la caja ALMAGRE: los decorados y personajes prestados de las películas de Ramiro Lagos, EN SU PROPIO ÁMBITO (ENCAPSULADOS, como en
     AlmagreStudios-ArchivosdeAgua/archivos-agua/build.py). Dentro, sus nombres no chocan con los de SKI (fill, seg, cEnc…: cada mundo usa
     los suyos); fuera solo se ve ALMAGRE.x, y solo lo que esté en EXPORTA;
  5. el resto de src/ (20_prestamos.js, la fachada con nombres …CR, y las escenas).

Se trae lo mínimo: el cierre de dependencias de los decorados que pide el guion (53 archivos de los 248 de «Alta voz»), en el orden en que
los monta «Alta voz» (que es el orden en que se sabe que funcionan juntos). No se trae ningún guion ni ninguna película entera.
PARCHES (sin tocar el original; cada uno debe encontrar su texto exactamente una vez): lo prestado apunta POS[quien] y lee T_TP; aquí
esas dos variables son las del especial (src/05_base.js), así que se quita su declaración de dentro de la caja.

Falla si: un nombre se declara dos veces en el nivel superior; dos veces dentro de la caja; la caja declara un nombre del motor (lo
taparía); o EXPORTA pide algo que la caja no declara. --tapados lista los nombres de ski/src que la caja tapa dentro de sí (no es un error)."""
import os, re, sys, subprocess
here = os.path.dirname(os.path.abspath(__file__)); HW = os.path.abspath(os.path.join(here, '..', '..')); SERIE = os.path.join(HW, 'ski', 'src')
CAP = os.path.basename(here)
J = os.path.join
def rd(p): return open(p if os.path.isabs(p) else J(HW, p), encoding='utf-8').read() + '\n'
def mods(d, f=lambda n: True): return [J(d, x) for x in sorted(os.listdir(d)) if x.endswith('.js') and x[:2].isdigit() and f(int(x[:2]))]

# ---- lo prestado de Almagre, en orden (película, [archivos de su src/]) ----
PRESTADOS = [
    ('vapor-y-bit', ['40_calle.js', '43_parque.js', '44_escena3.js']),            # la calle, el parque del estanque y la plaza (pinturas base)
    ('graznar', ['10_util.js']),                                                    # utilidades de toda la saga (posMark, seg, win…)
    ('nada-dos-veces', ['10_extra.js']), ('algo-que-traer', ['10_cosas.js']),
    ('medialuna', ['20_rejilla.js', '24_bus_hotel.js', '26_ciudad.js']),            # Rejilla: la oficina, el tejado, la ciudad
    ('sin-sustos', ['10_cosas.js', '20_sets.js']),                                  # la tele (ssTele) y el bus
    ('desde-rejilla', ['10_cosas.js', '20_sets.js']), ('a-la-playa', ['20_castillos.js']),
    ('agua-pasada', ['23_alma.js', '26_calabozo.js', '61_lucha.js']),
    ('cuac-fu', ['10_ramiro.js']),                                                  # Ramiro de artes marciales (KFPOSE) y los patitos
    ('truco-o-pato', ['10_cosas.js']),                                              # los vecinos (vecTP), hablar y andar
    ('mapas', ['10_plaza.js']),                                                     # la Plaza Mayor en 3D
    ('las-burbujas-son-eternas', ['20_cosas.js', '22_club.js']),                    # la planta cien
    ('roscon-royale', ['20_cosas.js', '22_silla.js', '30_plaza.js']),
    ('el-manana-nunca-muere', ['20_cosas.js', '22_bus.js', '24_torre.js']),         # el siete, la torre de Rejilla, la bocina
    ('solo-para-tus-votos', ['10_personajes.js', '22_urnas.js', '30_comun.js', '58_final.js']),   # la Copia (y su voz plana)
    ('operacion-toner', ['10_duelo.js', '20_plastico.js', '30_comun.js', '56_final.js']),         # Ramiro de duelo, impactos, lluvia
    ('un-pato-nunca-es-suficiente', ['10_patos.js', '20_carnaval.js', '30_comun.js', '50_inicio.js']),   # Ramiro y la Copia de cuerpo entero, el parque
    ('nunca-digas-cuac-jamas', ['20_valentin.js', '30_comun.js']),                  # la plaza con puestos
    ('sin-tiempo-para-marchitarse', ['10_becario.js', '20_rejilla.js', '25_cosas.js', '30_comun.js']),   # planta cien, planta treinta, la parada, la torrija, el puesto de flores
    ('panorama-para-mordisquear', ['10_tequila.js', '20_bar.js', '25_cosas.js', '30_comun.js']),         # el Bar Tequila y la plaza de noche
    ('dr-no-consta', ['10_copias.js', '20_sitios.js', '22_sitios2.js']),            # el tejado del Gran Escáner, el siete, el estanque al amanecer, los grises
]
ADAPTADORES = [J(here, 'adaptadores', '00_apertura.js'), J(here, 'adaptadores', '90_cierre.js')]   # el primero abre la caja y el segundo la cierra
CAJA = ADAPTADORES[:1] + [J(HW, peli, 'src', f) for peli, L in PRESTADOS for f in L] + ADAPTADORES[1:]
PARCHES = {J(HW, 'graznar', 'src', '10_util.js'): [('let POS = {};', '/* POS: el del especial (ski/cruce/src/05_base.js) */')],
           J(HW, 'truco-o-pato', 'src', '10_cosas.js'): [('let T_TP = 0;', '/* T_TP: el del especial (ski/cruce/src/05_base.js) */')]}
# lo único que se ve desde fuera de la caja (ALMAGRE.x). Lo usa src/20_prestamos.js; si hace falta algo más, se añade aquí.
EXPORTA = '''LOAD_MO
  estanqueDN SITIOS2_DN tejadoDN sieteDN SITIOS_DN TONO_DN grisDN foliosDN
  plazaMQ tonoPlazaMQ barMQ BAR_MQ MQV tequilaMQ ramiroMQ vasoBarMQ
  cienMT treintaMT paradaMT torreMT TONO_MT MTV copiaMT torrijaMT
  ramDueloTN sombreroTN impactoTN estelaTN boingTN lluviaTN
  sillaRR placaSillaRR
  ramiroCV vecTP andarTP KFPOSE bocinaMN posMark PZ CLB BUS_MN busBoteMN relojFicharMN
  hotelFachadaCR plazaPaint parquePaint ciudadPaint callePaint rejillaFSPaint oficinaPaint tejadoPaint ssBusPaint'''.split()

def parche(p, txt):
    for a, b in PARCHES.get(p, []):
        if txt.count(a) != 1: print(f'parche sin encontrar en {os.path.relpath(p, HW)}: {a}'); sys.exit(1)
        txt = txt.replace(a, b)
    return txt
DECL = re.compile(r'^(?:async\s+)?(?:function\s*\*?\s*([A-Za-z_$][\w$]*)|class\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+(?=[A-Za-z_$]))', re.M)
def nombres(src):
    """Los nombres que un módulo declara en el nivel superior: function, class y const/let/var, también los que van separados por comas."""
    out = []
    for m in DECL.finditer(src):
        if m.group(1) or m.group(2): out.append(m.group(1) or m.group(2)); continue
        i, d, q, espera, n = m.end(), 0, None, True, len(src)
        while i < n:
            c = src[i]
            if q: i += 2 if c == '\\' else 1; q = None if c == q else q; continue
            if c in '\'"`': q = c
            elif c in '([{': d += 1
            elif c in ')]}': d -= 1
            elif d == 0 and c == ';': break
            elif d == 0 and c == ',': espera = True
            elif d == 0 and espera and (c.isalpha() or c in '_$'):
                j = i
                while j < n and (src[j].isalnum() or src[j] in '_$'): j += 1
                out.append(src[i:j]); espera = False; i = j; continue
            i += 1
    return out
def rel(p): return os.path.relpath(p, HW)
def main():
    tag = ('-' + sys.argv[sys.argv.index('--tag') + 1]) if '--tag' in sys.argv else ''
    motor = [J(HW, 'laboratorio', 'src', '01_base.js')] + mods(J(HW, 'escenarios', 'src')) + [J(HW, 'personajes', 'src', 'elenco.js'), J(HW, 'marcas', 'src', 'marcas.js')]
    serie = [J(SERIE, 'ski.js')] + mods(SERIE)
    antes, despues = mods(J(here, 'src'), lambda n: n < 20), mods(J(here, 'src'), lambda n: n >= 20)
    # --- nombres del nivel superior: ninguno dos veces ---
    seen, dup = {'ALMAGRE': 'la caja de build.py'}, []
    for p in motor + serie + antes + despues:
        for n in nombres(rd(p)):
            if n in seen and seen[n] != p: dup.append(f'{n}: {seen[n] if seen[n][0] != "/" else rel(seen[n])} y {rel(p)}')
            seen.setdefault(n, p)
    # --- nombres de la caja: ninguno dos veces, ninguno del motor ---
    dentro, tapados = {}, []
    for p in CAJA:
        for n in nombres(parche(p, rd(p))):
            if n in dentro and dentro[n] != p: dup.append(f'{n} (dentro de ALMAGRE): {rel(dentro[n])} y {rel(p)}')
            elif n in seen and seen[n] in motor: dup.append(f'{n}: la caja ALMAGRE taparía el del motor ({rel(seen[n])}) con el de {rel(p)}')
            elif n in seen and n not in dentro: tapados.append(f'{n}: {rel(seen[n])} / dentro, {rel(p)}')
            dentro.setdefault(n, p)
    if dup: print('nombres repetidos:\n  ' + '\n  '.join(dup)); sys.exit(1)
    falta = [n for n in EXPORTA if n not in dentro]
    if falta: print('EXPORTA pide nombres que la caja no declara: ' + ', '.join(falta)); sys.exit(1)
    if '--tapados' in sys.argv: print(f'nombres de fuera que la caja tapa dentro de sí ({len(tapados)}):\n  ' + '\n  '.join(tapados))
    caja = '/* ===== la caja ALMAGRE: lo prestado de las películas de Ramiro Lagos, en su propio ámbito (build.py) ===== */\nconst ALMAGRE = (() => {\n' + \
        ''.join(parche(p, rd(p)) for p in CAJA) + '\nreturn { ' + ', '.join(EXPORTA) + ' };\n})();\n'
    js = ''.join(rd(p) for p in motor + serie + antes) + caja + ''.join(rd(p) for p in despues)
    os.makedirs(J(here, 'dist'), exist_ok=True)
    jp = J(here, 'dist', f'_all{tag}.js'); open(jp, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '--check', jp], capture_output=True, text=True)
    if r.returncode: print(r.stderr[:3000]); sys.exit(1)
    out = rd(J(here, 'src', 'shell.html')).replace('/*__JS__*/', js)
    full = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out.replace('<!--BODY-->', '</head><body>') + '</body></html>'
    nombre = f'ski-{CAP}{tag}'
    open(J(here, 'dist', nombre + '.html'), 'w', encoding='utf-8').write(full)
    open(J(here, 'dist', nombre + '-artifact.html'), 'w', encoding='utf-8').write(out.replace('<!--BODY-->', ''))
    if '--keep' not in sys.argv: os.remove(jp)
    n = len(motor) + len(serie) + len(antes) + len(despues)
    print('ok', round(len(full) / 1e6, 2), 'MB ·', n, 'módulos +', len(CAJA) - len(ADAPTADORES), 'prestados en la caja ALMAGRE (' + str(round(len(caja) / 1e6, 2)) + ' MB) ·', len(tapados), 'nombres de SKI tapados dentro de la caja')
if __name__ == '__main__': main()

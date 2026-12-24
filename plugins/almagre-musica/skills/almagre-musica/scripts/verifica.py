"""Revisa la música entera con una orden: construye, repasa la partitura, graba cada canción, la mide y la dibuja.
  python scripts/verifica.py CARPETA [--solo valle,jefe] [--iguala] [--rapido] [--vivo]
    CARPETA     la que tiene build.py (la copia de la plantilla)
    --solo      solo esas canciones        --iguala   lleva a su nivel las canciones que estén fuera, escribe su «vol» en src/ y mide ya con él
    --rapido    solo la partitura, sin grabar (dos segundos); con --notas, además, la nota más grave y más aguda de cada pista
    --vivo      además, medio minuto en tiempo real pasando por los estados del director y encendiendo las capas propias de cada canción
Deja dist/ver/<canción>.png y, si tiene capas, <canción>-todo.png con todas encendidas (MÍRALAS: es la única forma de «oír» que tienes) y dist/ver/medidas.json. Sale con error si hay fallos."""
import base64, concurrent.futures, json, os, re, subprocess, sys, time
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import navegador
NIVEL = {'calma': (-19.5, -16.5), 'normal': (-17.5, -15), 'pelea': (-15.5, -13), 'remate': (-17, -12)}   # LUFS de lo que suena de entrada
VIVO = """async () => { const E = [], ve = [], D = Musica.director(DIRECTOR), L = Object.keys(DIRECTOR.lugares), s = { lugar: L[0] }; window.onerror = m => { E.push(String(m)); }; Musica.arranca(); const pasa = async seg => { const t0 = performance.now(); while (performance.now() - t0 < seg * 1000) { try { D(s); } catch (e) { E.push(String(e)); } await new Promise(r => setTimeout(r, 33)); } ve.push([JSON.stringify(s), Musica.suena, Object.values(Musica.puesta ? Musica.puesta.capas : {}).map(c => c.q).join('')]); };
              await pasa(3); s.peligro = 1; await pasa(2.5); s.combate = true; await pasa(3); s.jefe = 'x'; await pasa(3); s.jefe = null; s.combate = false; s.peligro = 0; await pasa(3); const c = Object.values(Musica.CANC).find(c => !c.bucle); if (c) Musica.remate(c.id); s.lugar = L[1 % L.length]; await pasa(8); s.menu = true; await pasa(2); s.menu = false;
              /* las capas propias de cada canción (fase2, apuro…), desde el estado que lleva a ella */
              const sin = []; for (const C of Object.values(Musica.CANC)) { const K = Object.values(C.capas).filter(c => !c.v0 && !['peligro', 'combate'].includes(c.nm)).map(c => c.nm); if (!C.bucle || !K.length) continue; const l = L.find(l => DIRECTOR.lugares[l] === C.id), j = Object.entries(DIRECTOR.jefes || {}).find(x => x[1] === C.id), q = l ? { lugar: l } : j ? { lugar: L[0], jefe: j[0] } : DIRECTOR.jefe === C.id ? { lugar: L[0], jefe: 'x' } : DIRECTOR.combate === C.id ? { lugar: L.find(l => !Musica.CANC[DIRECTOR.lugares[l]].capas.combate) || L[0], combate: true } : null; if (!q) { sin.push(C.id); continue; } for (const k in s) delete s[k]; Object.assign(s, q, { capas: Object.fromEntries(K.map(k => [k, 1])) }); await pasa(4); if (Musica.suena !== C.id) sin.push(C.id); else if (K.some(k => Musica.puesta.capas[k].q !== 1)) E.push(`${C.id}: no se encienden ${K}`); }
              return { E, ve, sin, fallos: Musica.vivo.fallos || [], tocas: Musica.vivo.tocas.length, estado: Musica.vivo.ac.state }; }"""
def juzga(M, nm, R):
    C = M['c']; corta = C['nivel'] == 'remate'; lo, hi = NIVEL.get(C['nivel'], NIVEL['normal']); F, A = [], []; base = M['base']['lufs']
    if nm == 'base' and not lo <= R['lufs'] <= hi: A.append(f"{R['lufs']} LUFS y para «{C['nivel']}» toca entre {lo} y {hi}: --iguala lo ajusta, o vol: {C['vol'] * 10 ** (((lo + hi) / 2 - R['lufs']) * 1.15 / 20):.2f}")
    if nm != 'base' and R['lufs'] < base + .4: A.append('encender esta capa no se nota: casi el mismo volumen que la base. Sube sus «v», quítale pistas a la base o baja «vol» (dentro del nivel): con la base muy alta, el compresor se come la capa')
    elif nm != 'base':
        flojas = [t for t, v in R['partes'].items() if v < M['base']['partes'].get(t, v) + .3]
        if flojas: A.append('esta capa no se nota en ' + ', '.join(flojas) + ': dale algo que tocar ahí')
    if nm != 'base' and R['lufs'] > base + 5: A.append(f"esta capa sube {R['lufs'] - base:.1f} LU de golpe: baja sus «v»")
    if R['pico'] > .9: F.append(f"pico {R['pico']}: baja «vol»")
    if R['nan']: F.append('hay muestras que no son números')
    if R['chico'] > 4: A.append(f"en un altavoz pequeño pierde {R['chico']} LU: vive de los graves; dobla el bajo una octava arriba o baja los tambores")
    if R['medios'] < -9: A.append('faltan medios (160–2000 Hz): ahí están la melodía y el acorde')
    if R['presencia'] > -5: A.append('mucha energía entre 2 y 5 kHz: cansa; baja platos, violines agudos o ruido')
    if R['presencia'] < -30 and R['brillo'] < -36 and not corta: A.append('apagada: casi nada por encima de 2 kHz')
    if nm == 'base' and not corta and R['dinamica'] < 2: A.append(f"plana: el volumen solo cambia {R['dinamica']} LU en toda la canción; quita pistas en alguna sección")
    if R['hueco'] > 2.5 and not corta: A.append(f"{R['hueco']} s de silencio en {R['huecoEn']} s")
    if R.get('melodia') is not None and R['melodia'] < 85: (F if R['melodia'] < 65 else A).append(f"la melodía solo asoma en el {R['melodia']} % de sus notas (tapadas por sección: {R['perdidas']}): súbela, cámbiala de octava o baja lo que comparte su registro")
    elif R.get('melMediana', 99) < 15: A.append(f"la melodía asoma poco ({R['melMediana']} dB de mediana; lo normal es 20 o más): dale más «v» o quítale compañía en su registro")
    if R['voces'] > 220: A.append(f"{R['voces']} fuentes a la vez: pesada para un móvil")
    return F + ['al sonar: ' + x for x in R['fallos'][:5]], A
def escribe_vol(src, i, vol):
    """Pone «vol» en Musica.cancion('i', {...}), esté en la línea que esté; si no lo tenía, lo añade."""
    for f in sorted(os.listdir(src)):
        q = os.path.join(src, f); s = open(q, encoding='utf-8').read(); m = re.search(r"""cancion\(\s*['"]""" + re.escape(i) + r"""['"]\s*,\s*\{""", s)
        if not m: continue
        z = s.find('Musica.cancion(', m.end()); z = len(s) if z < 0 else z; cab = re.search(r'(?<![\w$])(?:partes|capas)\s*:', s[m.end():z]); v = re.compile(r'(?<![\w$])vol\s*:\s*([\d.]+)').search(s, m.end(), m.end() + cab.start() if cab else z) or re.compile(r'(?<![\w$])vol\s*:\s*([\d.]+)').search(s, m.end(), z)
        s = s[:v.start(1)] + f'{vol:.3g}' + s[v.end(1):] if v else s[:m.end()] + f' vol: {vol:.3g},' + s[m.end():]
        open(q, 'w', encoding='utf-8').write(s); return True
    return False
def main():
    a = sys.argv[1:]
    if '-h' in a or '--help' in a: sys.exit(__doc__)
    carp = os.path.abspath(next((x for i, x in enumerate(a) if not x.startswith('--') and (i == 0 or a[i - 1] != '--solo')), '.')); solo = a[a.index('--solo') + 1].split(',') if '--solo' in a else None
    r = subprocess.run([sys.executable, os.path.join(carp, 'build.py')], capture_output=True, text=True, encoding='utf-8'); print((r.stdout + r.stderr).strip())
    if r.returncode: sys.exit(1)
    ver = os.path.join(carp, 'dist', 'ver'); os.makedirs(ver, exist_ok=True); mal, med = 0, {}
    html = navegador.url_de(os.path.join(carp, 'dist', 'musica.html'))
    def abre():
        p = navegador.Pagina(1280, 900, args=['--autoplay-policy=no-user-gesture-required']); p.goto(html); p.esperar(ms=60000); return p
    def consola(p): return ['consola: ' + l for l in p.registros() if 'favicon' not in l]
    with abre() as p:
        ids = [i for i in p.evaluar('Object.keys(Musica.CANC)') if not solo or i in solo]
        if solo and len(ids) < len(solo): sys.exit('no hay: ' + ', '.join(set(solo) - set(ids)))
        for i in ids:
            R = p.evaluar('id => Taller.revisa(id)', i); mal += len(R['fallos']); med[i] = {'partitura': R}
            med[i]['c'] = p.evaluar("id => { const C = Musica.CANC[id]; return { apagadas: Object.values(C.capas).filter(c => !c.v0).map(c => c.nm), nivel: C.d.nivel || 'normal', vol: C.vol }; }", i)
            print(f"\n{i} · «{R['titulo']}» · {R['compases']} compases · {R['seg']} s · {R['pistas']} pistas" + ('' if R['fallos'] or R['avisos'] else ' · partitura ok'))
            for x in R['fallos']: print('  FALLO  ' + x['q'] + '\n         → ' + x['a'])
            for x in R['avisos']: print('  aviso  ' + x['q'] + '\n         → ' + x['a'])
        log = consola(p)
    iguala = {}
    def mide(lote):   # un navegador por lote: cada uno en su proceso
        out = {}
        with abre() as p:
            for i in lote:
                C = med[i]['c']; lo, hi = NIVEL.get(C['nivel'], NIVEL['normal'])
                if '--iguala' in a:   # solo toca lo que está fuera de su nivel: lo ajustado a mano dentro del nivel se respeta
                    x = p.evaluar('([id, m]) => Taller.nivela(id, m)', [i, (lo + hi) / 2])
                    if not lo <= x['hay'] <= hi: p.evaluar('([id, k]) => { Taller.ajusta(id, k); }', [i, x['k']]); C['vol'] = x['vol']; iguala[i] = x
                pend = [('base', None)] + [(k, {k: 1}) for k in C['apagadas']] + ([('todo', 'todas')] if len(C['apagadas']) > 1 else [])
                for nm, capas in pend:
                    R = p.evaluar("""async ([id, nm, capas, pinta]) => { const R = await Taller.mide(id, { capas, guarda: nm === 'base' || nm === pinta }); if (R.buf) { const cv = document.createElement('canvas'); cv.width = 1500; cv.height = 940; Taller.hoja(id, cv, R, { todas: nm !== 'base' }); R.png = cv.toDataURL('image/png').slice(22); delete R.buf; } return R; }""", [i, nm, capas, pend[-1][0]])
                    if 'png' in R:
                        with open(os.path.join(ver, i + ('' if nm == 'base' else '-todo') + '.png'), 'wb') as f: f.write(base64.b64decode(R.pop('png')))
                    out.setdefault(i, []).append((nm, R))
            return out, consola(p)
    def reparte(peso):
        n = max(1, min(3, (os.cpu_count() or 2) - 1, len(ids))); lotes, carga = [[] for _ in range(n)], [0] * n
        for i in sorted(ids, key=lambda i: -peso(i)): k = carga.index(min(carga)); lotes[k].append(i); carga[k] += peso(i)
        return lotes
    if '--rapido' in a and '--notas' in a:
        for i in ids: print(f'\n{i}:\n  ' + '\n  '.join(med[i]['partitura']['tesitura']))
    if '--rapido' not in a:
        t0 = time.time(); lotes = reparte(lambda i: med[i]['partitura']['seg'] * (2 + len(med[i]['c']['apagadas'])))
        res = {}
        with concurrent.futures.ThreadPoolExecutor(3) as ex:
            for out, l in ex.map(mide, lotes): res.update(out); log += l
        print(f"\n{'canción · capas':28s} LUFS  pico  dinám. <160   160–2k  2–5k   >5k  pequeño  melodía (dB)  voces")
        for i in ids:
            for nm, R in res[i]:
                med[i][nm] = R; F, A = juzga(med[i], nm, R); mal += len(F)
                print(f"{i + ' · ' + nm:28s} {R['lufs']:5.1f}  {R['pico']:.2f}  {R['dinamica']:5.1f} {R['graves']:6.1f} {R['medios']:7.1f} {R['presencia']:6.1f} {R['brillo']:6.1f} {R['chico']:6.1f}   {str(R.get('melodia', '–')) + ' %':>6s} {R.get('melMediana', 0):5.0f}  {R['voces']:4d}")
                for x in F: print('  FALLO  ' + x)
                for x in A: print('  aviso  ' + x)
        for i, x in iguala.items(): print(f"igualada {i}: {x['hay']} → {x['queda']} LUFS (vol {x['vol']:.3g})" if escribe_vol(os.path.join(carp, 'src'), i, x['vol']) else f"no encuentro cancion('{i}', …) en src/: pon a mano vol: {x['vol']:.3g}")
        if '--iguala' in a and not iguala: print('igualar: ya estaban todas en su nivel')
        if iguala:
            r = subprocess.run([sys.executable, os.path.join(carp, 'build.py')], capture_output=True, text=True, encoding='utf-8')
            if r.returncode: sys.exit(r.stdout + r.stderr)
        print(f'({time.time() - t0:.0f} s) · dibujos en {os.path.relpath(ver)}/')
    if '--vivo' in a:
        with abre() as p:
            R = p.evaluar(VIVO); print('\nen vivo:', R['estado'], '· canciones a la vez al final:', R['tocas']); [print('  ', *x) for x in R['ve']]; mal += len(R['E']) + len(R['fallos']); [print(f'   aviso  el director no lleva nunca a «{x}»: no se han probado sus capas') for x in R['sin']]; [print('  FALLO ', x) for x in R['E'][:5] + R['fallos'][:5]]; log += consola(p)
    mal += len(log); [print('  ' + l) for l in log[:8]]
    json.dump(med, open(os.path.join(ver, 'medidas.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('\n' + (f'{mal} FALLOS: arréglalos antes de seguir' if mal else 'SIN FALLOS') + ' · nadie la ha oído todavía: dilo al entregarla'); sys.exit(1 if mal else 0)
main()

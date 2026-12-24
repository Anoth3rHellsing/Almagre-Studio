"""Saca las canciones a WAV para un motor de juego que no sea web (Godot, Unity, Unreal…). En un juego web NO hace falta: usa dist/<nombre>-juego.js, que son las capas de verdad.
  python scripts/exporta.py CARPETA [--solo valle,jefe] [--godot] [--capas] [--ogg]
--godot deja dist/godot/ lista para copiar a res://musica/: un OGG por capa con la intro y el bucle dentro, y musica.gd (cambios al compás, capas y remates).
Sin --godot, por cada canción, en dist/audio/:
  <id>-intro.wav y <id>-bucle.wav   la intro, una vez; el bucle, sin costura (la cola del final va plegada sobre el principio y sus puntos de bucle, bloque smpl)
  <id>-intro-<capa> y <id>-bucle-<capa>   con --capas: cada capa por separado, todas del mismo largo exacto; se ponen a la vez y se sube y baja su volumen. Van sin máster: pon un limitador en el bus
  canciones.json                    compás, pulsaciones, segundos de cada archivo y en qué segundo del bucle empieza cada parte (para cambiar al compás)
--ogg los deja en OGG en vez de WAV (diez veces menos; necesita ffmpeg). MP3, no: añade silencio al principio y rompe el bucle."""
import array, base64, concurrent.futures, json, os, re, shutil, struct, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import navegador
SR = 44100
JS = r"""async ([id, porCapas, godot]) => { const C = Musica.CANC[id], sr = 44100, S = s => Math.round(s * sr), t0 = .02, ini = C.vuelve * C.dCompas, V = C.segVuelta, out = {};
  const pasa = (b, a, n) => { const q = new Int16Array(n * 2), x = b.getChannelData(0), y = b.getChannelData(1); let pico = 0; for (let i = 0; i < n; i++) { const u = x[a + i] || 0, w = y[a + i] || 0; pico = Math.max(pico, Math.abs(u), Math.abs(w)); q[2 * i] = Math.max(-1, Math.min(1, u)) * 32767; q[2 * i + 1] = Math.max(-1, Math.min(1, w)) * 32767; } let s = ''; const u8 = new Uint8Array(q.buffer); for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return { d: btoa(s), n, pico }; };
  if (!C.bucle) { const m = await Musica.render(id, { sr, seg: C.seg + 3 }); out[id] = pasa(m, 0, m.length); if (godot) return { out, info: { bucle: false, vuelve: 0, seg: C.seg, seg_compas: C.dCompas, db: 0, capas: { base: { archivo: id + '.ogg', suena: true } } } }; return { out, info: { bpm: C.bpm, compas: C.d.compas, seg: C.seg, bucle: false } }; }
  /* cada capa se graba una vez, hasta que muere su última cola; esa cola se pliega sobre el principio del bucle: así la costura no existe */
  const nm = Object.keys(C.capas), COLA = 7, R = await Promise.all(nm.map(k => Musica.render(id, { sr, lineal: true, capas: 'todas', solo: p => p.capa === k, seg: C.seg + COLA, finNotas: C.seg }))), a = S(t0 + ini), n = S(V), nI = S(ini);
  const L = R.map(b => { const o = new AudioBuffer({ numberOfChannels: 2, length: n, sampleRate: sr }); for (let c = 0; c < 2; c++) { const x = b.getChannelData(c), y = o.getChannelData(c); y.set(x.subarray(a, a + n)); const cola = x.subarray(a + n); for (let i = 0; i < cola.length; i++) y[i % n] += cola[i]; } return o; });
  /* Godot: intro + una vuelta con la cola de la intro + el arranque de la siguiente. El bucle salta de «seg» a «vuelve», cuando esa cola ya ha muerto: los dos lados son iguales */
  if (godot) { const X = Math.min(n, S(COLA)), N = nI + n + X, linea = j => { const b = new AudioBuffer({ numberOfChannels: 2, length: N, sampleRate: sr }); for (let c = 0; c < 2; c++) { const y = b.getChannelData(c), x = R[j].getChannelData(c), l = L[j].getChannelData(c), d = S(t0); for (let i = 0; i < nI + n; i++) y[i] = x[d + i]; for (let i = 0; i < X; i++) y[nI + n + i] = l[i]; } return b; }, P = nm.map((k, j) => ({ b: linea(j) })), on = P.filter((_, j) => C.capas[nm[j]].v0), m = await Taller.masteriza(Taller.suma(on, N, sr)), pot = b => { const x = b.getChannelData(0), y = b.getChannelData(1); let s = 0; for (let i = nI; i < N; i++) s += x[i] * x[i] + y[i] * y[i]; return s; };
    const una = nm.length === 1, db = una ? 0 : 10 * Math.log10(pot(m) / pot(Taller.suma(on, N, sr))); if (una) out[id] = pasa(m, 0, N); else nm.forEach((k, j) => { out[`${id}-${k}`] = pasa(P[j].b, 0, N); });
    return { out, info: { bucle: true, vuelve: (nI + X) / sr, seg: N / sr, seg_compas: C.dCompas, db: +db.toFixed(1), capas: Object.fromEntries(nm.map(k => [k, { archivo: (una ? id : `${id}-${k}`) + '.ogg', suena: !!C.capas[k].v0 }])) } }; }
  if (porCapas) L.forEach((b, i) => { if (nI) out[`${id}-intro-${nm[i]}`] = pasa(R[i], S(t0), nI); out[`${id}-bucle-${nm[i]}`] = { ...pasa(b, 0, n), bucle: true }; });
  /* la mezcla pasa por el máster con la intro y dos vueltas; se guarda la segunda, con el compresor ya en marcha */
  const mz = new AudioBuffer({ numberOfChannels: 2, length: nI + 2 * n + S(.3), sampleRate: sr }); for (let c = 0; c < 2; c++) { const y = mz.getChannelData(c); nm.forEach((k, j) => { if (!C.capas[k].v0) return; const x = R[j].getChannelData(c), l = L[j].getChannelData(c); for (let i = 0; i < nI + n; i++) y[i] += x[S(t0) + i]; for (let i = nI + n; i < y.length; i++) y[i] += l[(i - nI) % n]; }); }
  const m = await Taller.masteriza(mz), i0 = nI + n; if (nI) out[id + '-intro'] = pasa(m, 0, nI); out[id + '-bucle'] = { ...pasa(m, i0, n), bucle: true };
  /* la costura: lo que viene tras el bucle tiene que ser igual que su principio, y el paso de la última muestra a la primera, uno normal */
  const x = m.getChannelData(0); let dif = 0, tot = 0, paso = 0; for (let i = 0; i < S(.25); i++) { const p = x[i0 + i], q = x[i0 + n + i]; dif += (p - q) ** 2; tot += p * p; } for (let i = 1; i < 4000; i++) paso = Math.max(paso, Math.abs(x[i0 + n - i] - x[i0 + n - i - 1]), Math.abs(x[i0 + i] - x[i0 + i - 1])); const salto = Math.abs(x[i0 + n - 1] - x[i0]);
  return { out, info: { bpm: C.bpm, compas: C.d.compas, segCompas: C.dCompas, intro: ini, bucle: V, capas: nm.map(k => ({ nombre: k, deEntrada: !!C.capas[k].v0 })), partes: C.secciones.map(s => ({ parte: s.tok, enBucle: s.b0 < C.vuelve ? null : +((s.b0 - C.vuelve) * C.dCompas).toFixed(4) })), costura: { difiere_dB: +(10 * Math.log10(dif / Math.max(tot, 1e-9) + 1e-9)).toFixed(1), salto: +salto.toFixed(4), saltoNormal: +paso.toFixed(4) } } }; }"""
def wav(ruta, pcm, n, bucle):
    smpl = struct.pack('<4sI9I6I', b'smpl', 60, 0, 0, round(1e9 / SR), 60, 0, 0, 0, 1, 0, 0, 0, 0, n - 1, 0, 0) if bucle else b''
    with open(ruta, 'wb') as f: f.write(struct.pack('<4sI4s4sIHHIIHH', b'RIFF', 36 + len(pcm) + len(smpl), b'WAVE', b'fmt ', 16, 1, 2, SR, SR * 4, 4, 16) + smpl + struct.pack('<4sI', b'data', len(pcm)) + pcm)
def ogg(q, borra=False):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', q, '-c:a', 'libvorbis', '-q:a', '6', q[:-4] + '.ogg'], check=True)
    if borra: os.remove(q)
def comprueba_ogg(q, vuelve):
    """Descomprime el OGG y mira el salto del final a «vuelve»: tiene que ser un paso como los de alrededor."""
    x = array.array('h', subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', q, '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout); n = len(x) // 2; k = round(vuelve * SR); d = lambda i, j: max(abs(x[2 * i + c] - x[2 * j + c]) for c in (0, 1)) / 32768
    return n, d(n - 1, k), max(max(d(i, i - 1) for i in range(n - 3000, n)), max(d(i, i - 1) for i in range(k, k + 3000)))
def gd(v): return 'true' if v is True else 'false' if v is False else json.dumps(v, ensure_ascii=False) if isinstance(v, (str, int, float)) else '{' + ', '.join(f'{json.dumps(k, ensure_ascii=False)}: {gd(w)}' for k, w in v.items()) + '}'
def main():
    a = sys.argv[1:]
    if '-h' in a or '--help' in a: sys.exit(__doc__)
    carp = os.path.abspath(next((x for i, x in enumerate(a) if not x.startswith('--') and (i == 0 or a[i - 1] != '--solo')), '.')); solo = a[a.index('--solo') + 1].split(',') if '--solo' in a else None; godot = '--godot' in a
    if not os.path.isfile(os.path.join(carp, 'build.py')): sys.exit(f'{carp} no es un proyecto de música (falta build.py)')
    if (godot or '--ogg' in a) and not shutil.which('ffmpeg'): sys.exit('hace falta ffmpeg para sacar OGG')
    r = subprocess.run([sys.executable, os.path.join(carp, 'build.py')], capture_output=True, text=True, encoding='utf-8')
    if r.returncode: sys.exit(r.stdout + r.stderr)
    dest = os.path.join(carp, 'dist', 'godot' if godot else 'audio'); os.makedirs(dest, exist_ok=True); html = navegador.url_de(os.path.join(carp, 'dist', 'musica.html'))
    def abre(): p = navegador.Pagina(600, 400, args=[]); p.goto(html); p.esperar(ms=60000); return p
    with abre() as p: ids = [i for i in p.evaluar('Object.keys(Musica.CANC)') if not solo or i in solo]; dura = p.evaluar('Object.fromEntries(Object.values(Musica.CANC).map(C => [C.id, C.seg * Object.keys(C.capas).length]))')
    def saca(lote):   # un navegador por lote
        res = {}
        with abre() as p:
            for i in lote:
                R = p.evaluar(JS, [i, '--capas' in a, godot]); T, mal = [], 0; I = R['info']
                for nm, x in R['out'].items():
                    q = os.path.join(dest, nm + '.wav'); wav(q, base64.b64decode(x['d']), x['n'], x.get('bucle')); av = ' · ¡SATURA!: baja «vol»' if x['pico'] >= 1 else ''; mal += bool(av)
                    if godot or '--ogg' in a: ogg(q, True)
                    T.append(f"{nm}.{'ogg' if godot or '--ogg' in a else 'wav'} · {x['n'] / SR:.2f} s · pico {x['pico']:.2f}{av}")
                    if godot and I['bucle']: n, s, z = comprueba_ogg(q[:-4] + '.ogg', I['vuelve']); ok = n == x['n'] and s <= max(z * 1.2, .01); mal += not ok; T.append(f"  bucle {'ok' if ok else 'MAL'}: vuelve al segundo {I['vuelve']:.3f} · salto {s:.4f}, normal {z:.4f}" + ('' if n == x['n'] else f' · dura {n} muestras y eran {x["n"]}'))
                if not godot: I['archivos'] = [nm + e for nm in R['out'] for e in (['.ogg'] if '--ogg' in a else ['.wav'])]
                c = I.get('costura')
                if c: ok = c['difiere_dB'] < -20 and c['salto'] <= c['saltoNormal'] * 1.2; mal += not ok; T.append(f"  costura {'ok' if ok else 'MAL'}: {c}")
                res[i] = (I, T, mal)
        return res
    n = max(1, min(3, (os.cpu_count() or 2) - 1, len(ids))); lotes, carga, res = [[] for _ in range(n)], [0] * n, {}
    for i in sorted(ids, key=lambda i: -dura[i]): k = carga.index(min(carga)); lotes[k].append(i); carga[k] += dura[i]
    with concurrent.futures.ThreadPoolExecutor(n) as ex:
        for r in ex.map(saca, lotes): res.update(r)
    for i in ids: print('\n'.join(res[i][1]))
    info = {i: res[i][0] for i in ids}; mal = sum(res[i][2] for i in ids)
    if godot:
        with open(os.path.join(AQUI, '..', 'assets', 'godot', 'musica.gd'), encoding='utf-8') as f: s = f.read()
        with open(os.path.join(dest, 'musica.gd'), 'w', encoding='utf-8') as f: f.write(s.replace('const CANCIONES := {}', 'const CANCIONES := {\n' + ''.join(f'\t{json.dumps(i)}: {gd(info[i])},\n' for i in ids) + '}'))
    else:
        with open(os.path.join(dest, 'canciones.json'), 'w', encoding='utf-8') as f: json.dump(info, f, ensure_ascii=False, indent=1)
    print('→', os.path.relpath(dest)); sys.exit(1 if mal else 0)
main()

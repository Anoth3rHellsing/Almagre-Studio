"""Iguala el volumen de los instrumentos: toca cada uno solo, con v = 1, lo mide en LUFS y escribe su «cal» en motor/02_instrumentos.js.
Así v: .5 significa lo mismo en un arpa que en una trompeta. Solo hace falta al añadir o cambiar un instrumento.
  python scripts/calibra.py [carpeta de la plantilla] [--mira]        --mira: solo enseña la tabla"""
import os, re, sys, tempfile
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import navegador
if '-h' in sys.argv or '--help' in sys.argv: sys.exit(__doc__)
args = [a for a in sys.argv[1:] if not a.startswith('--')]; PL = os.path.abspath(args[0]) if args else os.path.join(AQUI, '..', 'assets', 'plantilla')
RUTA = os.path.join(PL, 'motor', '02_instrumentos.js')
JS = r"""async () => { const R = {}, FLOJOS = { charles: -29, maraca: -30, triangulo_metal: -30, pandereta: -28, madera: -27, castanuelas: -28, yunque: -27, redoble: -25, palmas: -26, marco: -25 };
  await Promise.all(Object.entries(Musica.INST).map(async ([id, I]) => { const sr = 32000, oc = new OfflineAudioContext(2, sr * 6.5, sr), M = new Musica.Motor(oc, oc.destination, { lineal: true }), perc = I.golpes; const [a, b] = I.rango || [60, 60], r = Math.max(a, Math.min(b - 12, I.reg || 60)), med = Math.round((a + b) / 2) - 5, N = id === 'timbal' ? [38, 45, 40, 43] : r < 48 ? [r, r + 7, r + 3, r + 5] : [med, med + 7, med + 4, med + 9];
    if (id === 'redoble') I.toca(M, 0, .1, 5, 1, { ...(I.o || {}), g: 'x', k: 1 }, M.entra); else for (let k = 0; k < 12; k++) I.toca(M, perc ? 0 : N[k % 4], .1 + k * .5, perc ? .1 : .46, 1, { ...(I.o || {}), g: perc ? Object.values(I.golpes)[k % 2 && I.golpes.t ? 1 : 0][0] : undefined, k }, M.entra);
    const buf = await oc.startRendering(); let p = 0; for (const x of buf.getChannelData(0)) p = Math.max(p, Math.abs(x)); const l = Taller.lufs([buf.getChannelData(0), buf.getChannelData(1)], sr).i, meta = perc || id === 'timbal' ? (FLOJOS[id] ?? -24) : I.fam === 'pulsada' || I.fam === 'lamina' ? -23.5 : -23; R[id] = { l, p, meta, cal: Math.pow(10, (meta - l) / 20), pico: p * Math.pow(10, (meta - l) / 20) }; })); return R; }"""
def main():
    js = ''.join(open(os.path.join(PL, 'motor', f), encoding='utf-8').read() for f in ('01_musica.js', '02_instrumentos.js', '03_taller.js'))
    with tempfile.TemporaryDirectory() as d:
        h = os.path.join(d, 'c.html'); open(h, 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><script>' + js + ';window.Musica = Musica; window.Taller = Taller; window.__ready = true</script>')
        with navegador.Pagina(400, 300) as p:
            p.goto(navegador.url_de(h)); p.esperar(ms=60000); R = p.evaluar(JS); log = p.registros()
    for l in log: print(l)
    s = open(RUTA, encoding='utf-8').read()
    for k, r in sorted(R.items()):
        print(f"{k:16s} {r['l']:6.1f} LUFS → meta {r['meta']:5.1f} · cal {r['cal']:.3g} · pico ya igualado {r['pico']:.2f}")
        if '--mira' not in sys.argv: s, n = re.subn(r"(I|P|chip)\('" + k + r"',(.*?)cal: [\d.]+", lambda m: f"{m.group(1)}('{k}',{m.group(2)}cal: {r['cal']:.3g}", s, count=1); 
    if '--mira' not in sys.argv: open(RUTA, 'w', encoding='utf-8').write(s)
if __name__ == '__main__': main()

"""Navegador común de las herramientas de prueba (capturas.py, audio.py, rendimiento.py).
Usa Playwright de Python si está instalado (pip install playwright  y  playwright install chromium);
si no, Playwright de Node (npm i -g playwright, o el que ya trae el contenedor) a través de un puente JSON por stdin/stdout.
Si el de Python está pero no encuentra su Chromium, se pasa al de Node. Forzar uno:  NAVEGADOR=python  o  NAVEGADOR=node;
CHROMIUM=ruta usa ese ejecutable con el de Python.
LISTO es la señal de «película cargada»: window.__ready (reproductor de Escenarios y motores nuevos);
el título y la clase 'ready' del <body> quedan para los motores antiguos (motor/juramento-*, kurenai)."""
import json, os, pathlib, shutil, subprocess
LISTO = "window.__ready === true || document.title === 'ready' || !!(document.body && document.body.classList.contains('ready'))"
# coste por fotograma en el instante t → {med, max} en ms. Escenarios: __perf(t, n = 30) (primer parámetro sin valor por defecto: length 1);
# motores antiguos: __perf(n) tras __seek, devuelve un número
MEDIR = "t => { const p = window.__perf; if (typeof p !== 'function') return null; const r = p.length >= 1 ? p(t) : p(30); return typeof r === 'number' ? { med: r, max: r } : r; }"
GL = ['--use-gl=swiftshader', '--enable-gpu-rasterization', '--ignore-gpu-blocklist']

def url_de(ruta, consulta=''): return pathlib.Path(ruta).resolve().as_uri() + consulta

PUENTE = r"""
const { chromium } = require('playwright');
const rl = require('readline').createInterface({ input: process.stdin });
const out = o => process.stdout.write(JSON.stringify(o) + '\n');
let b, pg; const logs = [], FUNC = /^\s*(async\s+)?(function\b|\([^)]*\)\s*=>|[\w$]+\s*=>)/;
const ops = {
  async abrir(a) { b = await chromium.launch({ args: a.args }); pg = await b.newPage({ viewport: { width: a.w, height: a.h } });
    pg.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') logs.push(m.type() + ': ' + m.text()); });
    pg.on('pageerror', e => logs.push('ERR ' + e)); },
  goto: a => pg.goto(a.url).then(() => null),
  esperar: a => pg.waitForFunction(a.expr, null, { timeout: a.ms }).then(() => null),
  evaluar: a => FUNC.test(a.expr) ? pg.evaluate(eval('(' + a.expr + ')'), a.arg) : pg.evaluate(a.expr),   // como en Python: si es función, se llama
  captura: a => pg.screenshot({ path: a.path }).then(() => null),
  clic: a => pg.click(a.sel).then(() => null),
  pausa: a => pg.waitForTimeout(a.ms).then(() => null),
  registros: () => logs.splice(0),
  cerrar: () => b ? b.close().then(() => null) : null,
};
(async () => { for await (const l of rl) { const a = JSON.parse(l);
  try { const v = await ops[a.op](a); out({ ok: true, v: v === undefined ? null : v }); } catch (e) { out({ ok: false, e: String(e && e.message || e) }); }
  if (a.op === 'cerrar') process.exit(0); } })();
"""

class Pagina:
    """Una página de Chromium con lo justo para las pruebas: goto, esperar, evaluar, captura, clic, pausa, registros, cerrar.
    evaluar(expr) evalúa una expresión; evaluar('x => …', arg) llama a la función con arg."""
    def __init__(self, w=1600, h=900, args=GL):
        modo = os.environ.get('NAVEGADOR', '')
        self._py = None
        if modo != 'node':
            try:
                from playwright.sync_api import sync_playwright
            except ImportError:
                if modo == 'python': raise
            else:
                self._p = sync_playwright().start()
                try:
                    exe = os.environ.get('CHROMIUM')   # un Chromium concreto (p. ej. el de otra versión de Playwright)
                    self._b = self._p.chromium.launch(args=list(args), **({'executable_path': exe} if exe else {}))
                except Exception as e:   # Playwright de Python sin su Chromium: se prueba el de Node
                    self._p.stop()
                    if modo == 'python' or not shutil.which('node'): raise
                    print('(Playwright de Python no arranca Chromium: %s · uso el de Node)' % str(e).strip().splitlines()[0])
                else:
                    self._py = self._b.new_page(viewport={'width': w, 'height': h}); self._logs = []
                    self._py.on('console', lambda m: self._logs.append(m.type + ': ' + m.text) if m.type in ('error', 'warning') else None)
                    self._py.on('pageerror', lambda e: self._logs.append('ERR ' + str(e)))
                    return
        node = shutil.which('node')
        if not node: raise RuntimeError('Falta Playwright: pip install playwright && playwright install chromium (o Node con playwright)')
        self._n = subprocess.Popen([node, '-e', PUENTE], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True, encoding='utf-8')
        self._pide('abrir', w=w, h=h, args=list(args))

    def _pide(self, op, **a):
        a['op'] = op; self._n.stdin.write(json.dumps(a) + '\n'); self._n.stdin.flush()
        l = self._n.stdout.readline()
        if not l: raise RuntimeError('el puente de Node se cerró: falta Playwright (pip install playwright && playwright install chromium, o npm i -g playwright)')
        r = json.loads(l)
        if not r['ok']: raise RuntimeError(r['e'])
        return r['v']

    def goto(self, url):
        if self._py: self._py.goto(url)
        else: self._pide('goto', url=url)
    def esperar(self, expr=LISTO, ms=180000):
        if self._py: self._py.wait_for_function(expr, timeout=ms)
        else: self._pide('esperar', expr=expr, ms=ms)
    def evaluar(self, expr, *arg):
        if self._py: return self._py.evaluate(expr, *arg)
        return self._pide('evaluar', expr=expr, arg=arg[0]) if arg else self._pide('evaluar', expr=expr)
    def captura(self, path):
        if self._py: self._py.screenshot(path=path)
        else: self._pide('captura', path=str(pathlib.Path(path).resolve()))
    def clic(self, sel):
        if self._py: self._py.click(sel)
        else: self._pide('clic', sel=sel)
    def pausa(self, ms):
        if self._py: self._py.wait_for_timeout(ms)
        else: self._pide('pausa', ms=ms)
    def registros(self):
        if self._py: l, self._logs = self._logs, []; return l
        return self._pide('registros')
    def cerrar(self):
        if self._py: self._b.close(); self._p.stop()
        else: self._pide('cerrar'); self._n.wait()
    def __enter__(self): return self
    def __exit__(self, *e):
        try: self.cerrar()
        except Exception: pass

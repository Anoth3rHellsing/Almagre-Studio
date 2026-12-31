/* SKI · capítulo · TIRONES: pasa la película seguida, rasterizando cada cuadro una sola vez (como quien la ve por primera vez), y anota los que pasan de TOPE ms.
   uso: SK_TAG=x FPS=12 TOPE=45 node pruebas/tirones.js [t0 t1] · Con la máquina libre. El primer cuadro tras un salto (t0) no cuenta. */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const cap = process.env.CAP || path.basename(path.resolve(__dirname, '..')), tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', fps = +(process.env.FPS || 12), tope = +(process.env.TOPE || 45);
  const b = await chromium.launch(); try { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.resolve(__dirname, `../../${cap}/dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    const dur = await p.evaluate(() => FILM.DUR), t0 = +(process.argv[2] || 0), t1 = Math.min(+(process.argv[3] || dur), dur), R = [];
    for (let a = t0; a < t1; a += 10) R.push(...await p.evaluate(([a, z, f]) => { const cx = document.getElementById('cv').getContext('2d'), v = []; for (let i = Math.ceil(a * f); i / f < z; i++) { const q = performance.now(); window.__seek(i / f, 0); cx.getImageData(0, 0, 1, 1); v.push([i / f, performance.now() - q]); } return v; }, [a, Math.min(a + 10, t1), fps]));
    R.shift(); const s = R.map(x => x[1]).sort((x, y) => x - y), q = k => s[Math.min(s.length - 1, Math.floor(s.length * k))].toFixed(1); console.log(R.length, 'cuadros · mediana', q(.5), '· p95', q(.95), '· p99', q(.99), '· peor', q(1), '· >' + tope + ':', R.filter(x => x[1] > tope).length, '· errores', errs.length, errs[0] || '');
    console.log(R.filter(x => x[1] > tope).map(x => x[0].toFixed(2) + '=' + x[1].toFixed(0)).join(' ')); } finally { await b.close(); } })();

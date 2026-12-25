/* SKI · capítulo · qué tarda cada paso de la carga (segundos), de mayor a menor.
   uso: SK_TAG=x node pruebas/carga.js [N pasos que enseñar] · CAP=cap9 mide otro capítulo. Con la máquina libre. */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const cap = process.env.CAP || path.basename(path.resolve(__dirname, '..')), tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  const f = path.resolve(__dirname, `../../${cap}/dist/ski-${cap}${tag}.html`), b = await chromium.launch(); try { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    await p.route('**/ski-*.html*', async r => { let h = require('fs').readFileSync(f, 'utf8'); const i = h.lastIndexOf('bootFilm();'); if (i < 0) throw new Error('no encuentro bootFilm();');
      h = h.slice(0, i) + 'window.__carga=[];FILM.load=FILM.load.map(([s,g])=>[s,async()=>{const a=performance.now();await g();ctx.getImageData(0,0,1,1);window.__carga.push([s,(performance.now()-a)/1000]);}]);' + h.slice(i); r.fulfill({ body: h, contentType: 'text/html; charset=utf-8' }); });
    const t0 = Date.now(); await p.goto('file://' + f + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); const c = await p.evaluate(() => window.__carga);
    console.log(cap + tag, '· total', ((Date.now() - t0) / 1000).toFixed(1), 's ·', c.length, 'pasos · montón de JS', await p.evaluate(() => Math.round((performance.memory || {}).usedJSHeapSize / 1e6)), 'MB'); c.sort((x, y) => y[1] - x[1]); for (const [s, v] of c.slice(0, +(process.argv[2] || 14))) console.log(v.toFixed(2).padStart(7), s);
  } finally { await b.close(); } })();

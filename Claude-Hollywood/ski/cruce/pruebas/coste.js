/* SKI · especial de cruce · coste por segundo de película: mediana de JS (ms) de 6 cuadros seguidos en cada instante.
   uso: SK_TAG=x PASO=1 node pruebas/coste.js [t0 t1]   → lista de los instantes por encima de TOPE (16 ms) y la mediana por escena.
   PINTA=1 obliga a rasterizar cada cuadro (lee un píxel): es la medida estricta, la que usaron los directores.
   Con la máquina libre (uptime < 1,5): con otros navegadores abiertos la medida baila ±4 ms. */
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', paso = +(process.env.PASO || 1), tope = +(process.env.TOPE || 16);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const cap = process.env.CAP || path.basename(path.resolve(__dirname, '..'));
    await p.goto('file://' + path.resolve(__dirname, `../../${cap}/dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    const dur = await p.evaluate(() => FILM.DUR), t0 = +(process.argv[2] || 0), t1 = +(process.argv[3] || dur), todo = [];
    for (let t = t0; t <= t1; t += paso) { const ms = await p.evaluate(([t, pinta]) => { const cx = document.getElementById('cv').getContext('2d'); window.__seek(t, 2); const v = [];
        for (let k = 0; k < 6; k++) { const a = performance.now(); window.__seek(t + k / 60, 0); if (pinta) cx.getImageData(0, 0, 1, 1); v.push(performance.now() - a); } v.sort((x, y) => x - y); return (v[2] + v[3]) / 2; }, [t, !!process.env.PINTA]); todo.push([t, ms]); }
    const med = v => { const s = v.map(x => x[1]).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
    const esc = await p.evaluate(() => FILM.CHAPTERS.map((c, i, a) => [c[1], c[0], i + 1 < a.length ? a[i + 1][0] : FILM.DUR])).catch(() => []);
    console.log('instantes', todo.length, '· mediana', med(todo).toFixed(1), 'ms · peor', Math.max(...todo.map(x => x[1])).toFixed(1));
    for (const [n, a, z] of esc) { const v = todo.filter(x => x[0] >= a && x[0] < z); if (v.length) console.log(' ', String(n).padEnd(14), a.toFixed(1).padStart(6), '–', z.toFixed(1).padStart(6), ' mediana', med(v).toFixed(1), ' peor', Math.max(...v.map(x => x[1])).toFixed(1), ' >' + tope + ':', v.filter(x => x[1] > tope).length); }
    console.log('por encima de', tope, 'ms:', todo.filter(x => x[1] > tope).map(x => x[0].toFixed(0) + '=' + x[1].toFixed(0)).join(' '));
  } finally { await b.close(); }
})();

/* SKI · capítulo · tiempo por cuadro (__perf) en unos instantes: SK_TAG=x node pruebas/perf-d1.js t1 t2 … (1280×720) */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const cap = path.basename(path.resolve(__dirname, '..'));
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  for (const a of process.argv.slice(2)) { const r = await p.evaluate(t => { const f = n => { const a = []; for (let i = 0; i < n; i++) { const t0 = performance.now(); drawFrame(t + i / 60, 1); ctx.getImageData(0, 0, 1, 1); a.push(performance.now() - t0); } a.sort((x, y) => x - y); return { med: a[n >> 1], max: a[n - 1] }; }; f(8); return f(30); }, +a); console.log(a.padStart(7), 'med', r.med.toFixed(1), 'max', r.max.toFixed(1)); }
  await b.close(); })();

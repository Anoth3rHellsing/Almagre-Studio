/* Coste de CPU por fotograma en varios instantes (sin GPU: sirve para comparar y encontrar picos). uso: node pruebas/rendimiento.js 30 90 175 */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-gpu-rasterization', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto('file://' + path.resolve(__dirname, '../dist/las-goteras-son-eternas.html') + '?t=30'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  for (const t of process.argv.slice(2).map(Number)) { await p.evaluate(t => window.__seek(t), t); const r = await p.evaluate(t => { window.__perf(t, 5); return window.__perf(t, 30); }, t); console.log(t, 'med', r.med.toFixed(1), 'max', r.max.toFixed(1), 'ms'); }
  await b.close(); })();

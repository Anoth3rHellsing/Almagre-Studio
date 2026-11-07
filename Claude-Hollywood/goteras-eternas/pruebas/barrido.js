/* Barrido de errores por toda la línea de tiempo: abre la película en modo prueba, salta segundo a segundo (o con el paso dado) y
   recoge los errores de página y de consola. uso: node pruebas/barrido.js [paso=1] [desde] [hasta] */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const paso = +(process.argv[2] || 1), desde = +(process.argv[3] || 0), hasta = process.argv[4] ? +process.argv[4] : null;
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-gpu-rasterization', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = [];
  p.on('pageerror', e => errs.push('ERR ' + e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/las-goteras-son-eternas.html') + '?t=' + (desde + 1)); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  const dur = await p.evaluate(() => FILM.DUR); const fin = hasta ?? dur; let n = 0; const porT = [];
  for (let t = desde; t < fin; t += paso) { const antes = errs.length; await p.evaluate(t => window.__seek(t, 3), t); n++; if (errs.length > antes) porT.push([t, errs.slice(antes, antes + 2)]); if (porT.length > 12) break; }
  console.log('fotogramas', n, 'de', Math.round(dur), 's · errores', errs.length); for (const [t, e] of porT) console.log(' ', t.toFixed(1), e.join(' | ').slice(0, 300));
  await b.close(); })();

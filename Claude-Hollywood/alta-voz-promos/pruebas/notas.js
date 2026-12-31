/* Quién anota dónde está en cada instante (para decidir el encuadre de cada tramo): node pruebas/notas.js t0 t1 paso */
const { chromium } = require('playwright'), guardia = require('./guardia'); const path = require('path');
(async () => { const [a, b, p] = process.argv.slice(2).map(Number); guardia.antes(); const br = await chromium.launch(), G = guardia(br), pg = await br.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('file://' + path.resolve(__dirname, '../dist/alta-voz-promo-' + (process.env.PROMO || 1) + '.html') + '?t=1'); await pg.waitForFunction(() => window.__ready, null, { timeout: 240000 });
  await pg.evaluate(() => { window.DXP = { s: '__' }; });
  for (let t = a; t <= b + 1e-6; t += p) { const n = await pg.evaluate(t => { window.__notas = []; window.__seek(t, 0); const r = window.__notas.pop(); window.__notas = null; return r; }, t);
    if (n) console.log(n.t.toFixed(2), n.ft.toFixed(2), 'cam', n.cam.map(v => Math.round(v * 100) / 100).join(','), '|', n.pos.map(q => q.join(':')).join(' ')); }
  console.log('pico de memoria del navegador', G.parar(), 'MB'); await br.close(); })();

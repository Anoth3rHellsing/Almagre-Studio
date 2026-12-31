/* pulido 1: ms por cuadro CON el rasterizado (se fuerza leyendo un píxel). uso: SK_TAG=x node pruebas/_pul1_raster.js t1 t2 … */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  const r = await p.evaluate(({ Ts, pre }) => { if (pre) (0, eval)(pre); const out = {}; for (const T of Ts) { __seek(T); const a = [], c = []; for (let i = 0; i < 40; i++) { const t0 = performance.now(); drawFrame(T + i / 60, 1); const t1 = performance.now(); ctx.getImageData(0, 0, 1, 1); a.push(performance.now() - t0); c.push(t1 - t0); } a.sort((x, y) => x - y); c.sort((x, y) => x - y); out[T] = c[20].toFixed(1) + '/' + a[20].toFixed(1); } return out; }, { Ts: process.argv.slice(2).map(Number), pre: process.env.PRE || '' });
  console.log(tag, 'js/js+raster', JSON.stringify(r)); await b.close(); })();

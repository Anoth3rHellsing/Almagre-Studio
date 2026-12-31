/* pulido 1: barrido de errores solo por las escenas con dunas. uso: SK_TAG=pul1 node pruebas/_pul1_barrido.js */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +(process.env.W || 1280), height: +(process.env.H || 720) }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  let n = 0; const malos = [];
  for (const [a, z] of [[16.8, 78.6], [245.6, 386.6], [436.9, 560]]) for (let t = a; t <= z; t += +(process.env.PASO || .7)) { const e0 = errs.length; await p.evaluate(t => window.__seek(t), t); n++; if (errs.length > e0) malos.push(t.toFixed(1)); }
  console.log('barrido:', n, 'instantes · con errores:', malos.length, malos.slice(0, 20).join(' ')); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  if (process.argv[2]) { await p.evaluate(t => window.__seek(t), +process.argv[2]); await p.screenshot({ path: path.resolve(__dirname, 'out', `_pul1_hd_${process.argv[2]}.png`) }); }
  await b.close(); })();

const { chromium } = require('playwright'); const path = require('path');
(async () => { let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
 const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', e => console.log('ERR', e.message));
 await p.goto('file:///home/user/Claude-Hollywood/Claude-Hollywood/ski/cap3/dist/ski-cap3-e1.html?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
 const casos = JSON.parse(process.argv[2]);
 for (const [rot, sitio, o] of casos) { const r = await p.evaluate(({ sitio, o }) => { window.__prueba = tt => dunPruebaSK(sitio, tt, o); window.__seek(20, 2); window.__perf(20, 4); return window.__perf(20, 16).med; }, { sitio, o }); console.log(r.toFixed(1), rot); }
 await b.close(); })();

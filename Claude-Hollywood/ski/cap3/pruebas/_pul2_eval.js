/* evalúa expresiones en la página (SK_TAG) y, con FOTOS="t:x0,y0,w,h t2 …", saca recortes ampliados a pruebas/out/_pul2_c_<t>.png */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : ''; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  for (const e of process.argv.slice(2)) { try { console.log(JSON.stringify(await p.evaluate(e))); } catch (x) { console.log('ERR', String(x).slice(0, 300)); } }
  for (const f of (process.env.FOTOS || '').split(' ').filter(Boolean)) { const [t, r] = f.split(':'); await p.evaluate(t => window.__seek(t), +t); const o = { path: path.resolve(__dirname, `out/_pul2_c_${t}.png`) };
    if (r) { const [x, y, w, h] = r.split(',').map(Number); o.clip = { x, y, width: w, height: h }; } await p.screenshot(o); }
  if (errs.length) console.log('errores', errs.slice(0, 5)); await b.close(); })();

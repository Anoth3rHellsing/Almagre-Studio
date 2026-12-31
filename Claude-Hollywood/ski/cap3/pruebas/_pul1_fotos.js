/* pulido 1 (dunas): fotos + ms por cuadro + tiempo de carga. uso: SK_TAG=pul1 PRE=a node pruebas/_pul1_fotos.js t1 t2 … → pruebas/out/_pul1_<PRE>_<t>.png */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', pre = process.env.PRE || 'x', w = +(process.env.W || 1280), h = +(process.env.H || 720);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  const t0 = Date.now();
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  console.log('carga', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true }); const ms = [];
  for (const a of process.argv.slice(2)) { const t = +a; await p.evaluate(t => window.__seek(t), t);
    if (process.env.PERF !== '0') { const pf = await p.evaluate(t => { window.__perf(t, 5); return window.__perf(t, 20); }, t); ms.push(`${t}: ${pf.med.toFixed(1)}/${pf.max.toFixed(1)}`); await p.evaluate(t => window.__seek(t), t); }
    await p.screenshot({ path: path.join(out, `_pul1_${pre}_${t.toFixed(1).padStart(5, '0')}.png`) }); }
  if (process.env.EVAL) console.log(JSON.stringify(await p.evaluate(process.env.EVAL)));
  console.log('ms med/máx ·', ms.join(' · ')); console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  await b.close();
})();

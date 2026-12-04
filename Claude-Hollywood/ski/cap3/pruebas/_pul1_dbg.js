/* pulido 1: depuración. uso: SK_TAG=pul1 T=46 CLIP=x,y,w,h node pruebas/_pul1_dbg.js 'código a evaluar antes' nombre … (pares) → out/_pul1_dbg_<nombre>.png */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', t = +(process.env.T || 30);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +(process.env.W || 1280), height: +(process.env.H || 720) }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); else if (m.type() === 'log') console.log('  log:', m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const a = process.argv.slice(2), clip = process.env.CLIP ? process.env.CLIP.split(',').map(Number) : null;
  for (let i = 0; i < a.length; i += 2) { const r = await p.evaluate(({ c, t }) => { const r = (0, eval)(c); window.__seek(t); return typeof r === 'function' ? r() : r; }, { c: a[i], t });
    if (r !== undefined && r !== null) console.log(a[i + 1], JSON.stringify(r));
    await p.screenshot({ path: path.resolve(__dirname, 'out', `_pul1_dbg_${a[i + 1]}.png`), ...(clip ? { clip: { x: clip[0], y: clip[1], width: clip[2], height: clip[3] } } : {}) }); }
  console.log('errores:', errs.length, [...new Set(errs)].slice(0, 5).join(' | ')); await b.close(); })();

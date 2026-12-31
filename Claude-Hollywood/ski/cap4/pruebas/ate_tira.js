/* SKI · capítulo 4 · D1 · una tira de fotos grandes de instantes sueltos: SK_TAG=d1 node pruebas/ate_tira.js nombre t1 t2 … (TW=640 COLS=3) → pruebas/out/hoja_<nombre>.png */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cols = +(process.env.COLS || 3), tw = +(process.env.TW || 640), th = Math.round(tw * 9 / 16);
  const nombre = process.argv[2], ts = process.argv.slice(3).map(Number);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const url = await p.evaluate(({ ts, cols, tw, th }) => { const rows = Math.ceil(ts.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 16);
      const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
      ts.forEach((t, i) => { window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText(t.toFixed(2), x + 4, y + 12); });
      return S.toDataURL('image/png'); }, { ts, cols, tw, th });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, `hoja_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64'));
    console.log('tira', nombre, ts.length, 'fotos · errores:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

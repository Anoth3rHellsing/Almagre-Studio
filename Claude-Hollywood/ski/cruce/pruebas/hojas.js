/* SKI · especial de cruce · hojas de contacto: un cuadro cada PASO segundos en una sola imagen (rejilla con el instante en cada viñeta).
   uso: SK_TAG=x node pruebas/hojas.js nombre t0 t1 [paso=0.5] [cols=6]   → pruebas/out/hoja_<nombre>.png
        varias de una vez: node pruebas/hojas.js tri 0 34.3 pag 34.3 60.6 …  (grupos de tres: nombre t0 t1; el paso con PASO=…)
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', paso = +(process.env.PASO || .5), cols = +(process.env.COLS || 6), tw = +(process.env.TW || 320), th = Math.round(tw * 9 / 16);
  const a = process.argv.slice(2), grupos = []; for (let i = 0; i + 2 < a.length; i += 3) grupos.push([a[i], a[i + 1], a[i + 2]]);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  const cap = path.basename(path.resolve(__dirname, '..'));
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForTimeout(800); if (errs.length) { console.log(errs); await b.close(); process.exit(1); } await p.waitForFunction(() => window.__ready, null, { timeout: 300000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  for (const [nombre, x0, x1] of grupos) { const [t0, t1] = await p.evaluate(([a, b]) => [eval(a), eval(b)], [x0, x1]);   /* t0 y t1 pueden ser marcas: SKPEL.p2-.1 */
    const ts = []; for (let t = t0; t <= t1 + 1e-6; t += paso) ts.push(+t.toFixed(2));
    const url = await p.evaluate(({ ts, cols, tw, th }) => { const rows = Math.ceil(ts.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 16);
      const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
      ts.forEach((t, i) => { window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText(t.toFixed(2), x + 4, y + 12); });
      return S.toDataURL('image/png'); }, { ts, cols, tw, th });
    fs.writeFileSync(path.join(out, `hoja_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log('hoja', nombre, ts.length, 'cuadros');
  }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  await b.close();
})();

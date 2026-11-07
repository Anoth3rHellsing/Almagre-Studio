/* Capturas en tiempos dados y hoja de contactos. uso: node pruebas/capturas.js nombre t1 t2 t3 …  → pruebas/out/nombre_*.png y pruebas/out/nombre.png (la hoja) */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [nombre, ...ts] = process.argv.slice(2); const T = ts.map(Number); const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-gpu-rasterization', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = [];
  p.on('pageerror', e => errs.push('ERR ' + e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/las-goteras-son-eternas.html') + '?t=' + T[0]); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 }); await p.addStyleTag({ content: '#play,.hint,.prog{display:none!important}' });
  const files = []; for (const t of T) { await p.evaluate(t => window.__seek(t), t); const f = path.join(out, `${nombre}_${t.toFixed(1).padStart(6, '0')}.png`); await p.screenshot({ path: f }); files.push(f); }
  /* la hoja de contactos: 3 columnas, con el segundo escrito en cada captura */
  const cols = T.length > 4 ? 3 : 2, w = 640, h = 360, rows = Math.ceil(T.length / cols);
  const hp = await b.newPage({ viewport: { width: cols * w, height: rows * h } });
  await hp.setContent('<body style="margin:0;background:#fff">' + files.map((f, i) => `<div style="position:absolute;left:${(i % cols) * w}px;top:${Math.floor(i / cols) * h}px;width:${w}px;height:${h}px"><img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}" style="width:${w}px;height:${h}px;display:block"><span style="position:absolute;left:6px;top:4px;font:bold 16px monospace;color:#fff;background:#000a;padding:2px 6px">${T[i].toFixed(1)}</span></div>`).join('') + '</body>');
  await hp.screenshot({ path: path.join(out, nombre + '.png') }); console.log('hoja', path.join(out, nombre + '.png'), errs.slice(0, 5).join(' | ')); await b.close(); })();

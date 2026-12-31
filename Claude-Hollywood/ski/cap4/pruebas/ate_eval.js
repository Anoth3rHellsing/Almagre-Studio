/* SKI · capítulo 4 · D1 · utilidad de rodaje: carga dist/ski-cap4-<SK_TAG>.html y evalúa en la página el JS de un archivo (su último valor se imprime como JSON).
   uso: SK_TAG=d1 node pruebas/ate_eval.js archivo.js   · dentro del archivo se puede usar `await __foto(nombre)` (guarda pruebas/out/<nombre>.png) */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: +(process.env.W || 1280), height: +(process.env.H || 720) }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    await p.exposeFunction('__guarda', (nombre, url) => { fs.writeFileSync(path.join(out, nombre + '.png'), Buffer.from(url.split(',')[1], 'base64')); return true; });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    await p.evaluate(() => { window.__foto = (nombre) => window.__guarda(nombre, document.getElementById('cv').toDataURL('image/png')); });
    const src = fs.readFileSync(process.argv[2], 'utf8');
    const r = await p.evaluate('(async () => {' + src + '})()');
    console.log(typeof r === 'string' ? r : JSON.stringify(r, null, 1));
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

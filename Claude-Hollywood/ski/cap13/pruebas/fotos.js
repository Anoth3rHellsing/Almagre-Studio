/* SKI · capítulo · fotos y barrido de errores.
   uso: node pruebas/fotos.js [t1 t2 …]          → pruebas/out/f_<t>.png (1280×720) y los errores de la página
        BARRIDO=0.5 node pruebas/fotos.js        → recorre toda la película cada 0,5 s y cuenta los errores (sin fotos); T0=… T1=… para hacerlo por tramos
        SK_TAG=x (dist/ski-cap13-x.html) · W=… H=… (tamaño) · Antes de abrir el navegador, mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', w = +(process.env.W || 1280), h = +(process.env.H || 720);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  const cap = path.basename(path.resolve(__dirname, '..'));
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const dur = await p.evaluate(() => FILM.DUR);
  if (process.env.BARRIDO) { const paso = +process.env.BARRIDO; let n = 0, malos = new Set();
    for (let t = +(process.env.T0 || 0); t <= Math.min(dur, +(process.env.T1 || dur)); t += paso) { const e0 = errs.length; await p.evaluate(t => window.__seek(t), t); n++; if (errs.length > e0) malos.add(t.toFixed(2)); }
    console.log(`barrido: ${n} instantes de ${process.env.T0 || 0} a ${process.env.T1 || dur.toFixed(1)} s · con errores: ${malos.size}`, [...malos].slice(0, 12).join(' '));
  }
  for (const a of process.argv.slice(2)) { const t = +a; await p.evaluate(t => window.__seek(t), t); await p.screenshot({ path: path.join(out, `f_${t.toFixed(2).padStart(7, '0')}.png`) }); }
  console.log('duración', dur.toFixed(2), '· errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  await b.close();
})();

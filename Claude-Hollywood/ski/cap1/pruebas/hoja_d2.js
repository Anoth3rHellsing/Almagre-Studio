/* SKI · capítulo · hojas de contacto (D2): una imagen con una rejilla de cuadros cada PASO segundos, con su tiempo y sus ms.
   uso: SK_TAG=d2 node pruebas/hoja_d2.js t0 t1 [paso=0.5] [nombre]  → pruebas/out/hoja_<nombre>.png
        PERF=1 añade la mediana de __perf (ms por cuadro a 1280×720) a cada casilla. Mira free -m (más de 3000 libres) antes. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const [t0, t1, paso = 0.5, nombre] = process.argv.slice(2); const a = +t0, b = +t1, dp = +paso;
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let br; try { br = await chromium.launch(); } catch (e) { br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await br.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  const cap = path.basename(path.resolve(__dirname, '..'));
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  const url = await p.evaluate(async ({ a, b, dp, perf }) => {
    const ts = []; for (let t = a; t <= b + 1e-6; t += dp) ts.push(+t.toFixed(2));
    const cols = 6, tw = 320, th = 180, rows = Math.ceil(ts.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 16); const g = S.getContext('2d');
    g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); const cv = document.getElementById('cv');
    ts.forEach((t, i) => { window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(cv, x, y, tw, th);
      let ms = ''; if (perf) { const r = window.__perf(t, 8); ms = ' · ' + r.med.toFixed(1) + ' ms'; }
      g.fillStyle = '#ddd'; g.font = '12px monospace'; g.fillText(t.toFixed(2) + ms, x + 4, y + th + 12); });
    return S.toDataURL('image/png'); }, { a, b, dp, perf: !!process.env.PERF });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const f = path.join(out, `hoja_${nombre || a + '-' + b}.png`); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64'));
  console.log(f, '· errores:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  await br.close();
})();

/* E5 · lo que cuesta cada decorado SOLO (sin personajes): el mínimo de 40 cuadros con el rasterizado forzado, y el cuadro vacío de referencia
   (fill + postFx). uso: SK_TAG=e5 timeout 900 node pruebas/fragua_coste.js */
const { chromium } = require('playwright'); const path = require('path');
const ESC = [['vacío', null, {}, 20], ['cornisa', 'cornisa', { plano: 'general' }, 20], ['cornisa', 'cornisa', { plano: 'silueta' }, 20], ['cornisa', 'cornisa', { plano: 'borde' }, 20], ['cornisaB', 'cornisaB', { plano: 'general' }, 25], ['cornisaB', 'cornisaB', { plano: 'ojos', ojos: 1 }, 25],
  ['honda', 'honda', { plano: 'general' }, 30], ['honda', 'honda', { plano: 'general', alba: 1 }, 30], ['honda', 'honda', { plano: 'ciudad' }, 30], ['honda', 'honda', { plano: 'picado' }, 30],
  ['suelo', 'suelo', { plano: 'general' }, 40], ['suelo', 'suelo', { plano: 'general', coro: false }, 40], ['suelo', 'suelo', { plano: 'puesto' }, 40], ['suelo', 'suelo', { plano: 'puesto', coro: false }, 40], ['suelo', 'suelo', { plano: 'bajaA' }, 40], ['suelo', 'suelo', { plano: 'picado' }, 40]];
(async () => {
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap7-${process.env.SK_TAG || 'e5'}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    for (const [rot, sitio, o, t] of ESC) { const r = await p.evaluate(({ sitio, o, t }) => { window.__prueba = sitio ? tt => fraPruebaSK(sitio, tt, o) : tt => { lightsBegin(); T0(); fill('rgb(4,2,3)'); postFx(tt, { tone: [255, 206, 176], vig: .82, paper: .03 }); };
        window.__seek(t, 2); const a = []; for (let k = 0; k < 40; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); a.push(performance.now() - t0); } a.sort((x, y) => x - y); return [a[0], a[10], a[20]]; }, { sitio, o, t });
      console.log(r.map(v => v.toFixed(1).padStart(6)).join(' '), ' ', rot, JSON.stringify(o)); }
    console.log('(mín · p25 · mediana, ms) errores', errs.length, errs.slice(0, 3));
  } finally { await b.close(); }
})();

/* SKI · capítulo 12 ½ · exporta las miniaturas (los píxeles del lienzo, sin capturar la página).
   uso: node pruebas/miniaturas.js [papel dragon techo short]   → dist/miniaturas/miniatura-<nombre>.png (W×H; por defecto 1280×720)
   W=… H=… para otro tamaño. Mira free -m antes (más de 3000 libres): abre un solo navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const w = +(process.env.W || 1280), h = +(process.env.H || 720), L = process.argv.slice(2).length ? process.argv.slice(2) : ["papel", "dragon", "techo", "short"];
  const out = path.resolve(__dirname, '../dist/miniaturas'); fs.mkdirSync(out, { recursive: true });
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/ski-cap12-medio-short.html') + '?mini=' + L[0]); await Promise.race([p.waitForFunction(() => window.__ready === true, null, { timeout: 90000 }), p.waitForEvent('pageerror', { timeout: 90000 }).then(e => { throw new Error('al cargar: ' + e.message); })]);
  await p.evaluate(([w, h]) => { cv.getBoundingClientRect = () => ({ width: w, height: h }); window.devicePixelRatio = 1;
    resize = function () { if (W === w && H === h) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U;
      PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); if (typeof POSTPAT2 !== 'undefined') POSTPAT2 = null; if (typeof VIG2 !== 'undefined') VIG2 = null; if (typeof onResize === 'function') onResize(); return true; };
    resize(); READY = false; }, [w, h]);
  for (const n of L) { const d = await p.evaluate(n => { window.__mini = n; drawFrame(0, 1); return cv.toDataURL('image/png').slice(22); }, n);
    const f = path.join(out, `miniatura-${n}${w !== 1280 ? '-' + w + 'x' + h : ''}.png`); fs.writeFileSync(f, Buffer.from(d, 'base64')); console.log(f, (fs.statSync(f).size / 1e6).toFixed(2), 'MB'); }
  console.log('errores:', errs.length, [...new Set(errs)].slice(0, 5).join(' | ')); await b.close();
})();

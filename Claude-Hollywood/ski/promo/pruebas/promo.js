/* SKI · la imagen promocional · exporta los carteles (los píxeles del lienzo, sin capturar la página).
   uso: node pruebas/promo.js [16x9 4x5 9x16 banner]   → ../../peliculas/ski/ski-promo-<formato>.png (OUT=… para otra carpeta)
        node pruebas/promo.js mundo:nadie sprites …     → pruebas del banco (90_lab.js), con W=… H=… (de serie 1920×1080)
   Mira free -m antes (más de 3000 libres): abre un solo navegador y lo cierra siempre. La carga tarda (decorados): espera hasta 600 s. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const TAM = { '16x9': [1920, 1080], '4x5': [1080, 1350], '9x16': [1080, 1920], banner: [2560, 1440] };
(async () => {
  const L = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(TAM);
  const out = path.resolve(process.env.OUT || path.join(__dirname, '../../../peliculas/ski')); fs.mkdirSync(out, { recursive: true });
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 640, height: 360 }, deviceScaleFactor: 1 }); const errs = [];
    await p.addInitScript(() => { window.__manual = true; });   /* que la página no pinte el cartel a su tamaño antes de tiempo */
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('file://' + path.resolve(__dirname, '../dist/ski-promo.html')); await p.waitForFunction(() => window.__ready === true, null, { timeout: 600000 });
    for (const n of L) { const [w, h] = TAM[n.split('~')[0]] || [+(process.env.W || 1920), +(process.env.H || 1080)];
      const t0 = Date.now();
      const d = await p.evaluate(([n, w, h]) => { cv.getBoundingClientRect = () => ({ width: w, height: h }); window.devicePixelRatio = 1;
        if (W !== w || H !== h) { W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U; PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d');
          if (typeof POSTPAT2 !== 'undefined') POSTPAT2 = null; if (typeof VIG2 !== 'undefined') VIG2 = null; if (typeof onResize === 'function') onResize(); }
        resize = () => false; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none'; SHX = SHY = 0;
        window.__dibujaPRS(n); return cv.toDataURL('image/png').slice(22); }, [n, w, h]);
      const f = path.join(out, TAM[n] ? `ski-promo-${n}.png` : `prueba-${n.replace(/[^\w-]/g, '_')}.png`); fs.writeFileSync(f, Buffer.from(d, 'base64'));
      console.log(f, (fs.statSync(f).size / 1e6).toFixed(2), 'MB', ((Date.now() - t0) / 1000).toFixed(1), 's'); }
    console.log('errores:', errs.length, [...new Set(errs)].slice(0, 6).join(' | '));
  } finally { await b.close(); }
})();

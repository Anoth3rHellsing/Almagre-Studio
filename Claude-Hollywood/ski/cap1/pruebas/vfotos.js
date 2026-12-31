/* SKI · capítulo 1 · fotos del lienzo a cualquier tamaño (también vertical: el motor reencuadra solo) para elegir los planos del short y las miniaturas.
   uso: W=1080 H=1920 SRC=dist/ski-cap1-pub.html OUT=carpeta [SINBOC=1: sin bocadillos ni rótulos] node pruebas/vfotos.js t1 t2 …   → OUT/v_<t>.png (los píxeles del lienzo)
   Mira free -m antes (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const w = +(process.env.W || 1080), h = +(process.env.H || 1920), src = path.resolve(__dirname, '..', process.env.SRC || 'dist/ski-cap1.html'), out = process.env.OUT || path.resolve(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + src + '?t=0'); await p.waitForFunction(() => window.__ready === true, null, { timeout: 600000 });
  await p.evaluate(([w, h, sinBoc]) => { cv.getBoundingClientRect = () => ({ width: w, height: h }); window.devicePixelRatio = 1;
    resize = function () { if (W === w && H === h) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U;
      PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); if (typeof POSTPAT2 !== 'undefined') POSTPAT2 = null; if (typeof VIG2 !== 'undefined') VIG2 = null; if (typeof onResize === 'function') onResize(); return true; };
    resize(); READY = false; if (sinBoc) { bocDraw = () => {}; labelDraw = () => {}; } }, [w, h, !!process.env.SINBOC]);
  for (const a of process.argv.slice(2)) { const t = +a;
    const d = await p.evaluate(t => { for (let i = 30; i > 0; i--) drawFrame(t - i / 60, 1); drawFrame(t, 1); return cv.toDataURL('image/png').slice(22); }, t);
    fs.writeFileSync(path.join(out, `v_${t.toFixed(2).padStart(7, '0')}.png`), Buffer.from(d, 'base64')); }
  console.log('errores:', errs.length, [...new Set(errs)].slice(0, 5).join(' | ')); await b.close();
})();

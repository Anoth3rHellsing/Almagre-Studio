/* SKI · especial de cruce · short · hoja de contacto en vertical (540×960, con el reencuadre del motor), montada en la propia página.
   uso: node pruebas/hoja.js SALIDA.png 0:58.9:1            → de 0 a 58,9 cada segundo
        node pruebas/hoja.js SALIDA.png 3.5 12 21.6 …       → a esas horas del short.   COLS=10 ANCHO=192. Mira free -m antes (más de 4000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [sal, ...R] = process.argv.slice(2), cols = +(process.env.COLS || 10), aw = +(process.env.ANCHO || 192), w = 540, h = 960; const T = [];
  for (const s of R) { const q = s.split(':').map(Number); if (q.length === 1) T.push(q[0]); else for (let t = q[0]; t <= q[1] + 1e-6; t += q[2]) T.push(+t.toFixed(3)); }
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/ski-cruce-short.html') + '?t=0'); await p.waitForFunction(() => window.__ready === true, null, { timeout: 900000 });
  const d = await p.evaluate(([T, w, h, cols, aw]) => { cv.getBoundingClientRect = () => ({ width: w, height: h }); window.devicePixelRatio = 1;
    resize = function () { if (W === w && H === h) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U; PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); if (typeof POSTPAT2 !== 'undefined') POSTPAT2 = null; if (typeof VIG2 !== 'undefined') VIG2 = null; if (typeof onResize === 'function') onResize(); return true; }; resize(); READY = false;
    const ah = Math.round(aw * h / w), S = document.createElement('canvas'), g = S.getContext('2d'); S.width = cols * (aw + 4); S.height = Math.ceil(T.length / cols) * (ah + 18); g.fillStyle = '#101014'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace'; g.imageSmoothingQuality = 'high';
    T.forEach((t, i) => { for (let x = Math.max(0, t - .4); x < t; x += .1) drawFrame(x, 1); drawFrame(t, 1); const X = (i % cols) * (aw + 4), Y = Math.floor(i / cols) * (ah + 18); g.drawImage(cv, X, Y + 16, aw, ah); g.fillStyle = '#fff'; g.fillText(t.toFixed(2), X + 3, Y + 12); });
    return S.toDataURL('image/png').slice(22); }, [T, w, h, cols, aw]);
  fs.mkdirSync(path.dirname(path.resolve(sal)), { recursive: true }); fs.writeFileSync(sal, Buffer.from(d, 'base64')); console.log(sal, T.length, 'cuadros · errores:', errs.length, [...new Set(errs)].slice(0, 4).join(' | ')); await b.close(); })();

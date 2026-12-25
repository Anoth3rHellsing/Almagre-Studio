/* SKI · capítulo 12 ½ · short · capturas de trabajo (los píxeles del lienzo).
   uso: node pruebas/fotos.js v 0 3.5 12 …            → el short en vertical (540×960) a esas horas del short → dist/capturas/short-<t>.png
        node pruebas/fotos.js h 317.2 …                → la película a esa hora en 16:9 (1280×720), sin bocadillos → dist/capturas/foto-<t>[-n].png
        (desde otra cámara: 317.2:ox,oy,oz:mx,my,mz:fov). W=… H=… para otro tamaño. Mira free -m antes (más de 3000 libres): abre un solo navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const modo = process.argv[2], L = process.argv.slice(3), v = modo === 'v', w = +(process.env.W || (v ? 540 : 1280)), h = +(process.env.H || (v ? 960 : 720));
  const out = path.resolve(__dirname, '../dist/capturas'); fs.mkdirSync(out, { recursive: true });
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/ski-cap12-medio-short.html') + (v ? '?t=0' : '?mini=foto')); await Promise.race([p.waitForFunction(() => window.__ready === true, null, { timeout: 90000 }), p.waitForEvent('pageerror', { timeout: 90000 }).then(e => { throw new Error('al cargar: ' + e.message); })]);
  await p.evaluate(([w, h]) => { cv.getBoundingClientRect = () => ({ width: w, height: h }); window.devicePixelRatio = 1;
    resize = function () { if (W === w && H === h) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U;
      PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); if (typeof POSTPAT2 !== 'undefined') POSTPAT2 = null; if (typeof VIG2 !== 'undefined') VIG2 = null; if (typeof onResize === 'function') onResize(); return true; };
    resize(); READY = false; }, [w, h]);
  for (const s of L) { let f, d;
    if (v) { const t = +s; d = await p.evaluate(t => { for (const x of [t - .4, t - .2]) if (x > 0) drawFrame(x, 1); drawFrame(t, 1); return cv.toDataURL('image/png').slice(22); }, t); f = path.join(out, `short-${t.toFixed(2).padStart(5, '0')}.png`); }
    else { const [ft, o, m, fov] = s.split(':'), n = x => x.split(',').map(Number); d = await p.evaluate(F => { window.__mini = 'foto'; window.__foto = F; drawFrame(0, 1); return cv.toDataURL('image/png').slice(22); }, [+ft, o ? { ojo: n(o), mira: n(m), ...(fov ? { fov: +fov } : {}) } : null]); f = path.join(out, `foto-${ft}${o ? '-' + (L.indexOf(s) + 1) : ''}.png`); }
    fs.writeFileSync(f, Buffer.from(d, 'base64')); console.log(f); }
  console.log('errores:', errs.length, [...new Set(errs)].slice(0, 5).join(' | ')); await b.close();
})();

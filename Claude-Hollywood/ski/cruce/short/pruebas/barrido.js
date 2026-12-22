/* SKI · short del especial de cruce · barrido de errores: dibuja el short en vertical (540×960, con el reencuadre del motor) cada PASO s
   y luego 10 s seguidos a 60 fps por cada corte entre tramos. uso: PASO=.25 node pruebas/barrido.js. Mira free -m antes. */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const paso = +(process.env.PASO || .25), w = 540, h = 960;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/ski-cruce-short.html') + '?t=0'); await p.waitForFunction(() => window.__ready === true, null, { timeout: 900000 });
  await p.evaluate(([w, h]) => { cv.getBoundingClientRect = () => ({ width: w, height: h }); window.devicePixelRatio = 1;
    resize = function () { if (W === w && H === h) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U; PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); if (typeof onResize === 'function') onResize(); return true; }; resize(); READY = false; }, [w, h]);
  const dur = await p.evaluate(() => FILM.DUR); let n = 0; const malos = new Set();
  for (let t = 0; t <= dur; t += paso) { const e0 = errs.length; await p.evaluate(t => drawFrame(t, 0), t); n++; if (errs.length > e0) malos.add(t.toFixed(2)); }
  const cortes = await p.evaluate(() => FILM.CHAPTERS.map(c => c[0]).concat([FILM.DUR - .05]));
  let seguidos = 0; for (const c of cortes) { const e0 = errs.length; await p.evaluate(([a, b]) => { for (let t = a; t < b; t += 1 / 60) drawFrame(t, 1); }, [Math.max(0, c - 5), Math.min(dur, c + 5)]); seguidos += 600; if (errs.length > e0) malos.add('seguido@' + c.toFixed(2)); }
  console.log(`barrido: ${n} instantes de 0 a ${dur.toFixed(2)} s y ~${seguidos} cuadros seguidos en los cortes · con errores: ${malos.size}`, [...malos].slice(0, 10).join(' '), [...new Set(errs)].slice(0, 4).join(' | '));
  await b.close(); })();

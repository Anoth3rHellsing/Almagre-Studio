/* Barrido de errores de una promo (PROMO=N): salta a cada instante (paso en s; .25 por defecto) con __seek(t) y recoge las excepciones de la página y los
   avisos de la consola; después lo reproduce de verdad entero (drawFrame seguido a 60 Hz, a través de todos los cortes) y mide el coste por cuadro.
   uso: node pruebas/barrido.js [paso] */
const { chromium } = require('playwright'), guardia = require('./guardia'); const path = require('path');
(async () => { const paso = +(process.argv[2] || .25); guardia.antes(); const b = await chromium.launch(), G = guardia(b), p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push(['page', String(e.message).slice(0, 200)])); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push([m.type(), m.text().slice(0, 200)]); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/alta-voz-promo-' + (process.env.PROMO || 1) + '.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 });
  const dur = await p.evaluate(() => FILM.DUR); let n = 0; const malos = [], t0 = Date.now();
  for (let t = 0; t < dur; t += paso) { const antes = errs.length; try { await p.evaluate(t => { window.__seek(t); }, t); } catch (e) { errs.push(['eval', String(e).slice(0, 200)]); } if (errs.length > antes) malos.push([t, errs.slice(antes).map(e => e[0] + ': ' + e[1]).join(' | ')]); n++; }
  console.log(`barrido: ${n} instantes de 0 a ${dur.toFixed(2)} s (paso ${paso}) en ${((Date.now() - t0) / 1000).toFixed(0)} s · instantes con errores o avisos: ${malos.length}`);
  for (const [t, m] of malos.slice(0, 20)) console.log('  ', t.toFixed(2), m);
  const antes = errs.length;
  const r = await p.evaluate(async dur => { const t0 = performance.now(); let frames = 0, max = 0, tmax = 0; const L = []; for (let t = 0; t < dur; t += 1 / 60) { const f0 = performance.now(); drawFrame(t, 1); const d = performance.now() - f0; L.push(d); if (d > max) { max = d; tmax = t; } frames++; if (frames % 30 === 0) await new Promise(r => setTimeout(r, 0)); }
    L.sort((a, b) => a - b); return { frames, med: L[L.length >> 1], p95: L[Math.floor(L.length * .95)], max, tmax }; }, dur);
  console.log(`reproducción seguida: ${r.frames} cuadros · mediana ${r.med.toFixed(1)} ms · p95 ${r.p95.toFixed(1)} ms · máx ${r.max.toFixed(0)} ms (en ${r.tmax.toFixed(2)} s) · errores nuevos ${errs.length - antes}`);
  for (const e of errs.slice(antes, antes + 8)) console.log('   ', e.join(': '));
  console.log('pico de memoria del navegador', G.parar(), 'MB'); await b.close(); })();

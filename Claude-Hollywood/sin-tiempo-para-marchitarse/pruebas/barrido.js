/* Barrido de errores por toda la línea de tiempo: salta a cada instante (paso en segundos, 1 por defecto) con __seek(t) y recoge las
   excepciones de la página; después reproduce de verdad unos tramos (drawFrame seguido a 60 Hz) para ver fallos de tiempo.
   uso: node pruebas/barrido.js [paso] [t0 t1 ...tramos de reproducción real, en pares]
        MT_TAG=d MT_DESDE=35 MT_HASTA=120 node pruebas/barrido.js 1      (solo ese tramo, sobre la construcción con etiqueta d)
        node pruebas/barrido.js 1
        node pruebas/barrido.js .5 490 520 590 610 */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const paso = +(process.argv[2] || 1), tramos = process.argv.slice(3).map(Number); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push(['page', String(e.message).slice(0, 200)])); p.on('console', m => { if (m.type() === 'error') errs.push(['console', m.text().slice(0, 200)]); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/sin-tiempo-para-marchitarse' + (process.env.MT_TAG ? '-' + process.env.MT_TAG : '') + '.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  const dur = await p.evaluate(() => FILM.DUR); let n = 0, malos = []; const t0 = Date.now();
  const D0 = +(process.env.MT_DESDE || 0), D1 = Math.min(dur, +(process.env.MT_HASTA || 1e9));   // MT_DESDE / MT_HASTA: barrer solo un tramo
  for (let t = D0; t < D1; t += paso) { const antes = errs.length; try { await p.evaluate(t => { window.__seek(t); }, t); } catch (e) { errs.push(['eval', String(e).slice(0, 200)]); }
    if (errs.length > antes) malos.push([t, errs.slice(antes).map(e => e[1]).join(' | ')]); n++; }
  console.log(`barrido: ${n} instantes de 0 a ${dur.toFixed(1)} s (paso ${paso}) en ${((Date.now() - t0) / 1000).toFixed(0)} s · errores: ${malos.length}`);
  const vistos = new Set(); for (const [t, m] of malos) { const k = m.slice(0, 80); if (vistos.has(k)) continue; vistos.add(k); console.log('  ', t.toFixed(1), m); if (vistos.size > 25) break; }
  /* reproducción real por tramos: drawFrame(t) seguido */
  for (let i = 0; i + 1 < tramos.length; i += 2) { const a = tramos[i], bb = tramos[i + 1], antes = errs.length;
    const r = await p.evaluate(async ([a, bb]) => { const t0 = performance.now(); let frames = 0, max = 0; for (let t = a; t < bb; t += 1 / 60) { const f0 = performance.now(); drawFrame(t, 1); const d = performance.now() - f0; if (d > max) max = d; frames++; if (frames % 30 === 0) await new Promise(r => setTimeout(r, 0)); } return { frames, ms: (performance.now() - t0) / frames, max }; }, [a, bb]);
    console.log(`tramo ${a}–${bb}: ${r.frames} cuadros, ${r.ms.toFixed(1)} ms/cuadro de media, máx ${r.max.toFixed(1)} ms, errores nuevos ${errs.length - antes}`); for (const e of errs.slice(antes, antes + 5)) console.log('   ', e[1]); }
  await b.close(); })();

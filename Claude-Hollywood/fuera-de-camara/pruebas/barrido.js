/* Barrido de errores por la línea de tiempo, con todos los decorados cargados: salta a cada instante con __seek(t) y recoge las excepciones.
   Al final mide el coste de dibujar un cuadro (__perf) en los instantes que se le pidan.
   uso: node pruebas/barrido.js [paso=1] [desde=0] [hasta=fin] [t de rendimiento…]      FC_TAG=v para una construcción de prueba
   (un solo cuadro por salto: __seek(t) a secas dibuja 31)
   en paralelo: for r in "0 342" "342 684" "684 1026" "1026 1400"; do node pruebas/barrido.js 1 $r & done; wait */
const { chromium } = require('playwright'), path = require('path');
(async () => { const [paso = 1, A = 0, Z = 1e9, ...perf] = process.argv.slice(2).map(Number), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } }), errs = [];
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 200))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
  const c0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, '../dist/fuera-de-camara' + (process.env.FC_TAG ? '-' + process.env.FC_TAG : '') + '.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 }); const carga = (Date.now() - c0) / 1000;
  const dur = await p.evaluate(() => FILM.DUR), malos = []; let n = 0; const t0 = Date.now();
  for (let t = A; t < Math.min(Z, dur); t += paso) { const antes = errs.length; try { await p.evaluate(t => { window.__seek(t, 0); }, t); } catch (e) { errs.push(String(e).slice(0, 200)); } if (errs.length > antes) malos.push([t, errs.slice(antes).join(' | ')]); n++; }
  console.log(`${A}–${Math.min(Z, dur).toFixed(0)}: ${n} instantes, errores ${malos.length} · carga ${carga.toFixed(1)} s, barrido ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  const vistos = new Set(); for (const [t, m] of malos) { const k = m.slice(0, 80); if (vistos.has(k)) continue; vistos.add(k); console.log('  ', t.toFixed(1), m); }
  for (const t of perf) { const r = await p.evaluate(t => window.__perf(t), t); console.log(`   t=${t}: ${r.med.toFixed(1)} ms de mediana, ${r.max.toFixed(1)} máx`); }
  await b.close(); process.exitCode = malos.length ? 1 : 0; })();

/* PA1 · coste por toma: node pruebas/pa1_coste.js → montar (ms de JS), llamadas y triángulos en un instante de cada toma de SKPA1 y SKSOL */
const lanza = require('./_lanza.js');
(async () => { const { b, p, errs } = await lanza({ w: 640, h: 360 }); await p.evaluate(() => CARTON.calidad('baja'));
  const L = await p.evaluate(() => CARTON.tomas.filter(q => q.t0 >= SKPA1.A - .1 && q.t0 < SKSOL.END - .2).map(q => [q.t0 + 1.2, q.nombre, q.escena || q.esc || '']));
  for (const [t, n] of L) { const r = await p.evaluate(t => { window.__seek(t, 0); let f = ''; try { f = CARTON.perf(t, 5); } catch (e) { f = 'perf: ' + e.message; } return f; }, t); console.log(t.toFixed(1), String(n).padEnd(30), JSON.stringify(r)); }
  console.log('errores', errs.length, errs.slice(0, 3)); await b.close(); })();

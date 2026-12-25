/* PUE · en qué se va el JS de montar un cuadro: BANCO t → las funciones que más pesan */
const lanza = require('./_lanza.js');
(async () => { const { b, p } = await lanza({ w: 320, h: 180 }), [n, t] = [process.argv[2], +process.argv[3]], c = await p.context().newCDPSession(p);
  await p.evaluate(([n, t]) => { CARTON.calidad('baja'); window.__a = CARTON.banco(n) + t; CARTON.pinta(t); }, [n, t]); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 200 }); await c.send('Profiler.start');
  const ms = await p.evaluate(() => { const A = CARTON.api(), a = performance.now(); for (let i = 0; i < 60; i++) A.recoge(A.ESCENAS.libro, window.__a + i / 60); return (performance.now() - a) / 60; });
  const { profile: P } = await c.send('Profiler.stop'), S = {}; for (let i = 0; i < P.samples.length; i++) { const q = P.nodes.find(x => x.id === P.samples[i]).callFrame, k = q.functionName + ':' + q.lineNumber; S[k] = (S[k] || 0) + P.timeDeltas[i] / 1000 / 60; }
  console.log(n, t, ms.toFixed(2), 'ms', Object.entries(S).sort((a, b) => b[1] - a[1]).slice(0, 9).map(([k, v]) => k + ' ' + v.toFixed(2)).join(' · ')); await b.close(); })();

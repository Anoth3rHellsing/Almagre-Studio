/* FAM: ¿el bocadillo de cada frase se queda en su sitio (arriba o abajo) mientras dura? Escribe las que cambian. uso: SK_TAG=fam node pruebas/fam_bocas.js */
const lanza = require('./_lanza.js');
(async () => { const { b, p, errs } = await lanza({ w: 320, h: 180 }); await p.evaluate(() => CARTON.calidad('baja'));
  const T = await p.evaluate(() => DLG.filter(d => d.t > SKFAM.A && d.t < SKPAL.END).map(d => [d.who, d.txt.slice(0, 28), d.t, d.end]));
  for (const [who, txt, a, z] of T) { let m = ''; for (let t = a - .1; t < z + .1; t += .2) m += await p.evaluate(([t, w]) => { window.__seek(t, 0); return (POS[w] ?? 0) > H * .5 ? 'a' : '_'; }, [t, who]); console.log(/a_|_a/.test(m) ? 'CAMBIA' : '      ', who.padEnd(10), txt.padEnd(30), m); }
  console.log('errores', errs.length, [...new Set(errs)].slice(0, 5)); await b.close(); })();

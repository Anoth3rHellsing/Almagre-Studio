/* prueba de encuadres de SKRET: el mismo instante con varias cámaras. uso: node pruebas/ret_cam.js nombre t '[{"ojo":[…],"mira":[…],"fov":34}, …]' */
const lanza = require('./_lanza.js'), path = require('path'), fs = require('fs');
(async () => {
  const w = +(process.env.W || 640), h = +(process.env.H || 360), cols = +(process.env.COLS || 3), [nombre, ts, cs] = process.argv.slice(2), C = eval(cs), { b, p, errs } = await lanza({ w, h });
  await p.evaluate(c => CARTON.calidad(c), process.env.CAL || 'baja');
  const url = await p.evaluate(([ts, C, w, h, cols]) => { const T = ts.split(',').map(s => eval(s)), n = T.length * C.length, c = document.createElement('canvas'); c.width = w * cols; c.height = h * Math.ceil(n / cols); const g = c.getContext('2d'); let i = 0; for (const t of T) { let k = 0; CARTON.tomas.forEach((q, j) => { if (q.t0 <= t) k = j; }); const old = CARTON.tomas[k].camara; for (const cam of C) { CARTON.tomas[k].camara = cam; window.__seek(t, 0); g.drawImage(cv, i % cols * w, (i / cols | 0) * h, w, h); i++; } CARTON.tomas[k].camara = old; } return c.toDataURL('image/png'); }, [ts, C, w, h, cols]);
  fs.writeFileSync(path.join(__dirname, 'out', `hoja_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log(nombre, 'errores:', errs.length, errs.slice(0, 3)); await b.close();
})();

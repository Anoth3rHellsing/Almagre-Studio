/* SKI · 12 ½ · hoja de contacto de los instantes que se pidan (y los errores).
   uso: node pruebas/hoja.js nombre t1 t2 …   |   node pruebas/hoja.js nombre T5.esquina:T5.clac:0.5   (de…a…cada; valen las marcas: SKTEC.sube+1)
        BANCO=factura node pruebas/hoja.js nombre 0:6:0.5   → el banco de pruebas de un módulo (segundos desde su t0)
        MUESTRA=grulla W=1600 H=1000 K=4 node pruebas/hoja.js nombre   → sus recortes planos, ampliados K veces
        → pruebas/out/hoja_<nombre>.png · CAL=media (alta, media, baja: la calidad del cartón; aquí todo se dibuja por software y va lento) · COLS=4 · W=640 H=360 (tamaño de cada cuadro) · SK_TAG=x (dist/ski-cap12-medio-x.html)  */
const lanza = require('./_lanza.js'), path = require('path'), fs = require('fs');
(async () => {
  const w = +(process.env.W || 640), h = +(process.env.H || 360), cols = process.env.MUESTRA ? 1 : +(process.env.COLS || 4), [nombre, ...L0] = process.argv.slice(2), L = process.env.MUESTRA ? ['0'] : L0, t0 = Date.now(), { b, p, errs } = await lanza({ w, h }), t1 = Date.now();
  const T = await p.evaluate(L => L.flatMap(s => { const [a, z, d] = s.split(':').map(q => eval(q)); if (z === undefined) return [a]; const r = []; for (let t = a; t <= z + 1e-6; t += d) r.push(t); return r; }), L);
  await p.evaluate(c => CARTON.calidad(c), process.env.CAL || 'baja');
  if (process.env.BANCO) await p.evaluate(n => { CARTON.banco(n); window.__prueba = t => CARTON.pinta(t); }, process.env.BANCO);
  if (process.env.MUESTRA) await p.evaluate(([n, k]) => { window.__prueba = () => CARTON.muestra(n, k); }, [process.env.MUESTRA, +(process.env.K || 4)]);
  await p.evaluate(([w, h, cols, n]) => { const c = document.createElement('canvas'); c.width = w * cols; c.height = (h + 14) * Math.ceil(n / cols); window.__hoja = c; const g = c.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, c.width, c.height); }, [w, h, cols, T.length]);
  for (let i = 0; i < T.length; i++) await p.evaluate(([t, i, w, h, cols, warm]) => { window.__seek(t, warm); const g = window.__hoja.getContext('2d'), x = i % cols * w, y = (i / cols | 0) * (h + 14); g.drawImage(cv, x, y, w, h); g.fillStyle = '#ddd'; g.font = '11px monospace'; g.fillText(t.toFixed(2), x + 4, y + h + 11); }, [T[i], i, w, h, cols, +(process.env.WARM || 0)]);
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true }); const url = await p.evaluate(() => window.__hoja.toDataURL('image/png')); fs.writeFileSync(path.join(out, `hoja_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64'));
  console.log(`${nombre}: ${T.length} cuadros · carga ${((t1 - t0) / 1000).toFixed(1)} s · ${((Date.now() - t1) / T.length).toFixed(0)} ms por cuadro · errores: ${errs.length}`); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e)); await b.close();
})();

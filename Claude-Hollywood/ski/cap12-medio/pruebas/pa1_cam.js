/* prueba de encuadres (agente PA1): node pruebas/pa1_cam.js nombre '[["t (admite marcas)", {ojo, mira, fov, apertura}], …]' → out/hoja_<nombre>.png. Sin cámara, usa la de la toma */
const lanza = require('./_lanza.js'), path = require('path'), fs = require('fs');
(async () => {
  const w = +(process.env.W || 640), h = +(process.env.H || 360), cols = +(process.env.COLS || 3), nombre = process.argv[2], L = eval(process.argv[3]), { b, p, errs } = await lanza({ w, h });
  await p.evaluate(c => CARTON.calidad(c), process.env.CAL || 'baja');
  const url = await p.evaluate(([L, w, h, cols]) => { const c = document.createElement('canvas'); c.width = w * cols; c.height = (h + 14) * Math.ceil(L.length / cols); const g = c.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, c.width, c.height);
    L.forEach(([m, cam], i) => { const t = typeof m === 'number' ? m : (0, eval)(m); let q = null; for (const x of CARTON.tomas) if (x.t0 <= t) q = x; const v = q.camara; if (cam) q.camara = cam; window.__seek(t, 0); q.camara = v; const x = i % cols * w, y = (i / cols | 0) * (h + 14); g.drawImage(cv, x, y, w, h); g.fillStyle = '#ddd'; g.font = '11px monospace'; g.fillText(i + ' · ' + t.toFixed(2), x + 4, y + h + 11); }); return c.toDataURL('image/png'); }, [L, w, h, cols]);
  fs.writeFileSync(path.join(__dirname, 'out', `hoja_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log('errores:', errs.length, [...new Set(errs)].slice(0, 5)); await b.close();
})();

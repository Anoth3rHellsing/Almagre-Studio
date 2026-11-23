/* Compara el short con la carga recortada (OMITE_SAV) contra capturas hechas con la carga entera: dibuja la escena a la misma hora de la
   película, sin reencuadre, y mide la diferencia por debajo de los bocadillos (el 28 % de arriba no cuenta).
   La referencia es dist/capturas/v0_*.png: la primera versión del short (sin reencuadre y con la carga entera), cada 0,5 s; la tabla V0 de abajo
   da sus tramos (inicio en la película, inicio y fin en el short, escena). Resultado (nov. 2026): 93 cuadros, idénticos salvo dos (la luz roja
   que late y la lluvia; 0 % y 0,7 % de píxeles muy distintos).  uso: node pruebas/compara.js v0 */
const { chromium } = require('playwright'), guardia = require('./guardia'); const path = require('path'), fs = require('fs');
(async () => { const ref = process.argv[2] || 'v0', L = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../dist/capturas', ref + '.json')));
  /* los tramos de v0 (a, s0, s1) y sus escenas */
  const V0 = [[586.18, 4.2, 9.04, 'sceneVozAV'], [1227.71, 9.04, 19.32, 'sceneCienAV'], [1297.99, 19.32, 30.75, 'sceneCupulaAV'], [1345.38, 30.75, 40.95, 'sceneCupulaAV'], [1476.26, 40.95, 49.22, 'scenePorLaMananaAV'], [1621.47, 49.22, 55.07, 'sceneBarAV']];
  guardia.antes(); const b = await chromium.launch(), G = guardia(b), p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 }), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/alta-voz-short.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 });
  await p.evaluate(V0 => { window.__V0 = V0; window.__prueba = t => { const T = V0.find(v => t >= v[1] && t < v[2]); if (!T) { fill('#000'); return; } const ft = t - T[1] + T[0]; T_TP = ft; globalThis[T[3]](ft); }; }, V0);
  const res = [];
  for (const [t, f] of L) { const T = V0.find(v => t >= v[1] + .35 && t < v[2] - .3); if (!T) continue;
    await p.evaluate(t => window.__seek(t), t); const d = await p.evaluate(async src => { const im = new Image(); im.src = src; await im.decode(); const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
      const A = g.getImageData(0, 0, c.width, c.height).data, B = document.getElementById('cv').getContext('2d').getImageData(0, 0, c.width, c.height).data, y0 = Math.round(c.height * .28) * c.width * 4; let s = 0, n = 0, big = 0;
      for (let i = y0; i < A.length; i += 4) { const e = (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2])) / 3; s += e; n++; if (e > 40) big++; } return [s / n, big / n]; }, 'data:image/png;base64,' + fs.readFileSync(f).toString('base64'));
    res.push([t, d[0], d[1]]); }
  res.sort((a, b) => b[1] - a[1]); console.log('comparados', res.length, '· los 12 que más difieren (media, fracción de píxeles muy distintos):'); res.slice(0, 12).forEach(r => console.log('  ', r[0].toFixed(2), r[1].toFixed(2), (r[2] * 100).toFixed(2) + '%'));
  console.log('errores', errs.length, errs.slice(0, 5)); console.log('pico de memoria del navegador', G.parar(), 'MB'); await b.close(); })();

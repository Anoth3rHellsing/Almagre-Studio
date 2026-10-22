/* Fondo de la pantalla de carga y de diplomacia: la calle Almagre de noche, la misma del banner del canal
   (canal/dist/canal.html), sin la marquesina ni el reparto, para que el líder quede delante.
   Uso: node fondos.js SALIDA.png [ancho alto]   (antes: python ../../canal/build.py)
   Mismo método que herramientas/video.py: el lienzo a la medida exacta y un fotograma dibujado con drawFrame(t). */
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const [out, w = 1920, h = 1080] = [process.argv[2], +(process.argv[3] || 1920), +(process.argv[4] || 1080)];
const html = path.resolve(__dirname, '..', '..', 'canal', 'dist', 'canal.html');

(async () => {
  if (!fs.existsSync(html)) throw new Error('falta ' + html + ': ejecuta antes python canal/build.py');
  const b = await chromium.launch({ args: ['--disable-renderer-backgrounding', '--disable-background-timer-throttling'] });
  const pg = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + html + '?t=0&modo=banner');
  await pg.waitForFunction('window.__ready === true', null, { timeout: 600000 });
  const png = await pg.evaluate(([w, h]) => {
    cv.getBoundingClientRect = () => ({ width: w, height: h }); window.devicePixelRatio = 1;
    resize = function () { if (W === w && H === h) return false; W = cv.width = w; H = cv.height = h; U = H / 1000; SW = W / U;
      PAPER = makePaper(W, H); FX = mk(W, H); fx = FX.getContext('2d'); if (typeof POSTPAT2 !== 'undefined') POSTPAT2 = null; if (typeof VIG2 !== 'undefined') VIG2 = null; if (typeof onResize === 'function') onResize(); return true; };
    resize(); READY = false;
    marquesina = () => {}; reparto = () => {}; lucesReparto = () => {};   // la calle sola
    for (let i = 30; i > 0; i--) drawFrame(2 - i / 60, 1); drawFrame(2, 1);
    return cv.toDataURL('image/png').slice(22);
  }, [w, h]);
  fs.writeFileSync(out, Buffer.from(png, 'base64'));
  console.log(path.basename(out), w + '×' + h, errs.length ? 'errores: ' + errs.slice(0, 3).join(' | ') : 'sin errores');
  await b.close();
})();

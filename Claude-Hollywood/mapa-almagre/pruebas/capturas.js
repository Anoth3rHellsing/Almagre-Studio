// node pruebas/capturas.js [carpeta] → capturas del datapad en escritorio y móvil, y errores de consola
const { chromium } = require('playwright'); const path = require('path');
const out = process.argv[2] || path.join(__dirname, 'capturas'); require('fs').mkdirSync(out, { recursive: true });
const url = 'file://' + path.join(__dirname, '..', 'dist', 'mapa-almagre.html');
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [nom, vp] of [['escritorio', { width: 1366, height: 900 }], ['movil', { width: 400, height: 860, deviceScaleFactor: 2 }]]) {
    const p = await b.newPage({ viewport: vp }); p.on('console', m => { if (m.type() === 'error') errs.push(nom + ': ' + m.text()); }); p.on('pageerror', e => errs.push(nom + ' pageerror: ' + e.message));
    await p.goto(url); await p.waitForTimeout(1500);
    const shot = async n => { await p.waitForTimeout(1300); await p.screenshot({ path: path.join(out, `${nom}-${n}.png`), fullPage: true }); };
    await p.evaluate(() => __abre.capa('noche', false)); await shot('1-vista');
    await p.evaluate(() => __abre.zona('calle')); await shot('2-calle');
    await p.evaluate(() => __abre.lugar(0)); await shot('3-molienda');
    await p.evaluate(() => __abre.zona('brasa')); await shot('4-brasa');
    await p.evaluate(() => { __abre.vista(); __abre.capa('gua', true); __abre.capa('tub', true); }); await shot('5-capas');
    await p.evaluate(() => { __abre.capa('noche', true); __abre.zona('parque'); }); await shot('6-noche-parque');
    if (nom === 'escritorio') {
      await p.evaluate(() => { __abre.capa('noche', false); __abre.capa('tub', false); __abre.guarida('pico'); }); await shot('7-guarida');
      // todas las fotos en una hoja
      await p.evaluate(() => { const ids = Object.keys(FOTOS); const [c, g] = lienzo(FW * 6 + 70, Math.ceil(ids.length / 6) * (FH + 10) + 10); g.fillStyle = '#222'; g.fillRect(0, 0, c.width, c.height);
        ids.forEach((id, i) => g.drawImage(fotoLienzo(id), 10 + (i % 6) * (FW + 10), 10 + Math.floor(i / 6) * (FH + 10))); c.id = 'hoja'; c.style.cssText = 'position:fixed;left:0;top:0;z-index:99;width:' + c.width * 2 + 'px;image-rendering:pixelated'; document.body.append(c); });
      await p.waitForTimeout(300); await p.locator('#hoja').screenshot({ path: path.join(out, 'hoja-fotos.png') });
      await p.evaluate(() => { document.getElementById('hoja').remove(); const c = MUNDO.dia; c.id = 'mundo'; c.style.cssText = 'position:fixed;left:0;top:0;z-index:99;width:1920px;image-rendering:pixelated'; document.body.append(c); });
      await p.waitForTimeout(300); await p.locator('#mundo').screenshot({ path: path.join(out, 'mundo-x3.png') });
    }
    await p.close();
  }
  console.log(errs.length ? errs.join('\n') : 'sin errores'); await b.close();
})();

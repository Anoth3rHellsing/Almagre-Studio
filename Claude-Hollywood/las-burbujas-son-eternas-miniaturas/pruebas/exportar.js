/* Exporta las dos miniaturas: abre dist/miniaturas.html a pantalla completa (1920×1080 y 1080×1920), dibuja el cuadro y guarda el lienzo
   tal cual en PNG (los píxeles del lienzo, sin capturar la página). Después, en JPG para YouTube: el episodio a 1280×720 (≤ 2 MB).
   uso: node pruebas/exportar.js   → dist/miniatura-episodio.png/.jpg, dist/miniatura-short.png/.jpg */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
(async () => { const b = await chromium.launch(), dist = path.resolve(__dirname, '../dist'), errores = [];
  for (const [mini, w, h, nombre] of [['ep', 1920, 1080, 'miniatura-episodio'], ['short', 1080, 1920, 'miniatura-short']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); p.on('pageerror', e => errores.push(`${mini}: ${e.message}`));
    await p.goto('file://' + path.join(dist, 'miniaturas.html') + `?t=0&mini=${mini}`); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
    await p.evaluate(() => document.fonts.ready); await p.evaluate(() => window.__seek(0)); await p.waitForTimeout(300);
    const url = await p.evaluate(() => document.getElementById('cv').toDataURL('image/png')), png = path.join(dist, nombre + '.png');
    fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64')); await p.close();
    const esc = mini === 'ep' ? '-vf scale=1280:720:flags=lanczos ' : '';
    execSync(`ffmpeg -v error -y -i "${png}" ${esc}-q:v 2 "${path.join(dist, nombre + '.jpg')}"`);
    console.log(nombre, `${w}×${h}`, Math.round(fs.statSync(path.join(dist, nombre + '.jpg')).size / 1024), 'KB (jpg)'); }
  console.log('errores', errores.length, errores.slice(0, 5)); await b.close(); })();

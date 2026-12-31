/* Exporta las dos miniaturas: abre dist/miniaturas.html a pantalla completa (1920×1080 y 1080×1920), dibuja el cuadro y guarda el lienzo tal
   cual en PNG (los píxeles del lienzo, sin capturar la página). Después, en JPG: la de la película a 1280×720 (YouTube, ≤ 2 MB) y la del short a
   1080×1920. Y una vista reducida de cada una a 320 px de ancho (dist/reducida-*.png), para ver si se lee en el móvil.
   uso: node pruebas/exportar.js [peli|short]            → dist/miniatura-pelicula.png/.jpg, dist/miniatura-short.png/.jpg
        MAV_CFG='{"ps":5}' MAV_SUF=-b node pruebas/exportar.js peli   (pruebas: cambia la hora, la cámara o las posiciones; sale con sufijo) */
const { chromium } = require('playwright'), guardia = require('./guardia'); const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
(async () => { const solo = process.argv[2], dist = path.resolve(__dirname, '../dist'), errores = [], suf = process.env.MAV_SUF || '', cfg = process.env.MAV_CFG ? JSON.parse(process.env.MAV_CFG) : null;
  guardia.antes(); const b = await chromium.launch(), G = guardia(b);
  for (const [mini, w, h, nombre, jw] of [['peli', 1920, 1080, 'miniatura-pelicula', 1280], ['short', 1080, 1920, 'miniatura-short', 1080]]) { if (solo && solo !== mini) continue;
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); p.on('pageerror', e => errores.push(`${mini}: ${e.message}`));
    await p.goto('file://' + path.join(dist, 'miniaturas.html') + `?t=0&mini=${mini}`); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 });
    await p.evaluate(() => document.fonts.ready); if (cfg) await p.evaluate(c => { window.CFG_MAV = c; }, cfg);
    await p.evaluate(() => window.__seek(0)); await p.waitForTimeout(300);
    const url = await p.evaluate(() => document.getElementById('cv').toDataURL('image/png')), png = path.join(dist, nombre + suf + '.png');
    fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64')); await p.close();
    execSync(`ffmpeg -v error -y -i "${png}" -vf scale=${jw}:-2:flags=lanczos -q:v 2 "${path.join(dist, nombre + suf + '.jpg')}"`);
    execSync(`ffmpeg -v error -y -i "${png}" -vf scale=320:-2:flags=lanczos "${path.join(dist, 'reducida-' + nombre + suf + '.png')}"`);
    const dim = execSync(`ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "${path.join(dist, nombre + suf + '.jpg')}"`).toString().trim();
    console.log(nombre + suf, dim, Math.round(fs.statSync(path.join(dist, nombre + suf + '.jpg')).size / 1024), 'KB (jpg)'); }
  console.log('errores', errores.length, errores.slice(0, 5)); console.log('pico de memoria del navegador', G.parar(), 'MB'); await b.close(); })();

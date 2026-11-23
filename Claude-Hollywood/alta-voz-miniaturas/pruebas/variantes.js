/* (pruebas) varias configuraciones de una miniatura en una sola carga, pequeñas: node pruebas/variantes.js peli|short '[{…},{…}]' prefijo
   → dist/var/prefijo_N.png y dist/var/prefijo.png (todas juntas) */
const { chromium } = require('playwright'), guardia = require('./guardia'); const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
(async () => { const [mini, json, pre] = process.argv.slice(2), L = JSON.parse(json), [w, h] = mini === 'short' ? [540, 960] : [960, 540], dir = path.resolve(__dirname, '../dist/var'); fs.mkdirSync(dir, { recursive: true });
  guardia.antes(); const b = await chromium.launch(), G = guardia(b), p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/miniaturas.html') + `?t=0&mini=${mini}`); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 }); await p.evaluate(() => document.fonts.ready);
  const fsz = []; for (let i = 0; i < L.length; i++) { await p.evaluate(c => { window.CFG_MAV = c; window.__seek(0, 0); }, L[i]); const url = await p.evaluate(() => document.getElementById('cv').toDataURL('image/png')); const f = path.join(dir, `${pre}_${i}.png`); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); fsz.push(f); }
  execSync(`python3 -c "
import sys
from PIL import Image
fs=sys.argv[1:]; ims=[Image.open(f) for f in fs]; w,h=ims[0].size; c=min(4,len(ims)); r=(len(ims)+c-1)//c
S=Image.new('RGB',(c*w,r*h)); [S.paste(im,((i%c)*w,(i//c)*h)) for i,im in enumerate(ims)]; S.save('${path.join(dir, pre + '.png')}')" ${fsz.join(' ')}`);
  console.log('variantes', L.length, 'errores', errs.length, errs.slice(0, 3)); G.parar(); await b.close(); })();

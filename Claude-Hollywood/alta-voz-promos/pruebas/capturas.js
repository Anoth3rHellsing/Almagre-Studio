/* Capturas de una promo (PROMO=N; los píxeles del lienzo). La hoja de contacto, con pruebas/hoja.py.
   uso: PROMO=1 node pruebas/capturas.js prefijo t0 t1 paso        → dist/capturas/prefijo_0012.50.png …  (de t0 a t1, cada paso)
        node pruebas/capturas.js prefijo 3 7.5 12.2 --lista  (instantes sueltos)
        PRM_W=540 PRM_H=960 (tamaño; por defecto 540×960) · PRM_TAG=x (dist/alta-voz-promo-N-x.html) · PRM_JS=archivo.js (se inyecta antes) · PRM_ANCHO=1 (el lienzo en 16:9, para ver el plano de la película)
   Escribe también dist/capturas/prefijo.json con la lista de archivos y sus instantes, para pruebas/hoja.py. */
const { chromium } = require('playwright'), guardia = require('./guardia'); const path = require('path'), fs = require('fs');
(async () => { const args = process.argv.slice(2), lista = args.includes('--lista'), A = args.filter(a => !a.startsWith('--')), pre = A[0], nums = A.slice(1).map(Number);
  const ts = lista ? nums : (() => { const [a, b, p] = nums, L = []; for (let t = a; t <= b + 1e-6; t += p) L.push(Math.round(t * 100) / 100); return L; })();
  const w = +(process.env.PRM_W || 540), h = +(process.env.PRM_H || 960), tag = process.env.PRM_TAG ? '-' + process.env.PRM_TAG : '';
  guardia.antes(); const b = await chromium.launch(), G = guardia(b), p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  if (process.env.PRM_ANCHO) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '.stage{aspect-ratio:16/9!important;height:auto!important;width:100vw!important}body{padding:0!important}'; document.head.appendChild(s); }); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/alta-voz-promo-' + (process.env.PROMO || 1) + tag + '.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  if (process.env.PRM_JS) await p.addScriptTag({ content: fs.readFileSync(process.env.PRM_JS, 'utf8') });
  const dir = path.resolve(__dirname, '../dist/capturas'); fs.mkdirSync(dir, { recursive: true }); const out = [];
  for (const t of ts) { await p.evaluate(t => window.__seek(t), t); const url = await p.evaluate(() => document.getElementById('cv').toDataURL('image/png'));
    const f = path.join(dir, `${pre}_${t.toFixed(2).padStart(7, '0')}.png`); fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); out.push([t, f]); }
  fs.writeFileSync(path.join(dir, pre + '.json'), JSON.stringify(out));
  console.log('capturas', out.length, 'errores', errs.length); errs.slice(0, 8).forEach(e => console.log('  ', e)); console.log('pico de memoria del navegador', G.parar(), 'MB'); await b.close(); })();

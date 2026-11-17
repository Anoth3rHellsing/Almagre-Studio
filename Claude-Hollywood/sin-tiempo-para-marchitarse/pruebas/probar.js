/* Prueba un dibujo sin necesitar una escena: carga la película, inyecta un archivo que define window.__prueba = function (t) { … }
   (dentro se puede llamar a todo: camSet, fill, PJ, put_ a través de un decorado, relojFicharMN, sillaRR…) y saca una captura por cada t.
   uso: MT_TAG=a node pruebas/probar.js /ruta/mi_prueba.js prefijo 0 1.5 3      → dist/capturas/prefijo_0.png …   (W y H: tamaño, 960×540)
   Ejemplo de mi_prueba.js (guárdalo FUERA de src/, p. ej. en dist/):
     window.__prueba = function (t) { camSet(cEnc(0, 800, 1.6, -60, 60, 300, -90)); fill('#2a3140');
       plazaRR(t, { dia: 'gala', mesa: false, items: put_ => { put_(800, () => avionMN(0, 40, 800, 2, { plato: true })); } }); postFx(t, {}); };
   Para un dibujo de pantalla (HUD, insertos): fill('#223'); tarjetaPantMN(t, { a: 1 }); */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [file, pre, ...ts] = process.argv.slice(2), tag = process.env.MT_TAG ? '-' + process.env.MT_TAG : '';
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.env.W || 960), height: +(process.env.H || 540) } }), errs = [];
  p.on('pageerror', e => errs.push(e.message + '\n' + (e.stack || '').split('\n').slice(0, 4).join('\n')));
  await p.goto('file://' + path.resolve(__dirname, '../dist/sin-tiempo-para-marchitarse' + tag + '.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); await p.addScriptTag({ content: fs.readFileSync(file, 'utf8') });
  fs.mkdirSync(path.resolve(__dirname, '../dist/capturas'), { recursive: true });
  for (const t of ts.length ? ts : ['0']) { await p.evaluate(t => window.__seek(+t, 0), t); await p.waitForTimeout(120); await p.locator('#cv').screenshot({ path: path.resolve(__dirname, '../dist/capturas', `${pre}_${t}.png`) }); }
  console.log('errores', errs.length); errs.slice(0, 5).forEach(e => console.log(e)); await b.close(); })();

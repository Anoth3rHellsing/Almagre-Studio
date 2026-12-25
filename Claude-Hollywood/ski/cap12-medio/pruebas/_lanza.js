/* abre el capítulo en Chromium con WebGL por software y espera a que cargue. const { b, p, errs } = await lanza({ w, h, t, dsf }) */
const { chromium } = require('playwright'), path = require('path');
module.exports = async (o = {}) => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cap = path.basename(path.resolve(__dirname, '..')), args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-gpu-rasterization', '--ignore-gpu-blocklist'];
  let b; try { b = await chromium.launch({ args }); } catch (e) { b = await chromium.launch({ args, executablePath: '/opt/pw-browsers/chromium' }); }
  const p = await b.newPage({ viewport: { width: o.w || 1280, height: o.h || 720 }, deviceScaleFactor: o.dsf || 1 }), errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 4).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + (o.t === null ? '' : '?t=' + (o.t ?? 1)));
  try { const fin = Date.now() + (o.espera || 300000); while (!await p.evaluate(() => window.__ready)) { if (errs.length || Date.now() > fin) throw 0; await p.waitForTimeout(150); } } catch (e) { console.log('NO CARGA. Errores:\n' + errs.join('\n')); await b.close(); process.exit(1); }
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); return { b, p, errs };
};

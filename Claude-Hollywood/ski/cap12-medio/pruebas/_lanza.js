/* abre el capítulo en Chromium con WebGL por software y espera a que cargue. const { b, p, errs } = await lanza({ w, h, t, dsf }) */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), os = require('os');
/* turno: como mucho TURNOS navegadores a la vez entre todos los que prueban (4 núcleos y todo por software). Espera a que haya sitio y suelta el suyo al salir */
const TURNOS = 4, DIR = path.join(os.tmpdir(), 'ski-turnos');
async function turno() {
  fs.mkdirSync(DIR, { recursive: true }); const a = Date.now();
  for (;;) {
    for (let i = 0; i < TURNOS; i++) {
      const f = path.join(DIR, String(i));
      try { fs.writeFileSync(f, String(process.pid), { flag: 'wx' }); const suelta = () => { try { if (fs.readFileSync(f, 'utf8') === String(process.pid)) fs.unlinkSync(f); } catch (e) {} }; process.on('exit', suelta); for (const q of ['SIGINT', 'SIGTERM']) process.on(q, () => { suelta(); process.exit(1); }); if (Date.now() - a > 2000) console.log(`(he esperado turno ${((Date.now() - a) / 1000).toFixed(0)} s)`); return; }
      catch (e) { try { const pid = +fs.readFileSync(f, 'utf8'); if (pid) process.kill(pid, 0); } catch (q) { if (q.code === 'ESRCH') try { fs.unlinkSync(f); } catch (r) {} } }
    }
    await new Promise(r => setTimeout(r, 400 + Math.random() * 300));
  }
}
module.exports = async (o = {}) => {
  await turno();
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cap = path.basename(path.resolve(__dirname, '..')), args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-gpu-rasterization', '--ignore-gpu-blocklist'];
  let b; try { b = await chromium.launch({ args }); } catch (e) { b = await chromium.launch({ args, executablePath: '/opt/pw-browsers/chromium' }); }
  const p = await b.newPage({ viewport: { width: o.w || 1280, height: o.h || 720 }, deviceScaleFactor: o.dsf || 1 }), errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 4).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + (o.t === null ? '' : '?t=' + (o.t ?? 1)));
  try { const fin = Date.now() + (o.espera || 300000); while (!await p.evaluate(() => window.__ready)) { if (errs.length || Date.now() > fin) throw 0; await p.waitForTimeout(150); } } catch (e) { console.log('NO CARGA. Errores:\n' + errs.join('\n')); await b.close(); process.exit(1); }
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); return { b, p, errs };
};
module.exports.turno = turno;

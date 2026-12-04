/* pul3 · fotos (t sueltos → out/_pul3_f_T.jpg) y hojas (h:nombre:t0:t1:paso → out/_pul3_h_nombre.jpg, 4 columnas de 400 px) en un solo navegador.
   BARRIDO=a:b:paso cuenta errores en ese tramo. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = '-' + (process.env.SK_TAG || 'pul3');
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out');
  if (process.env.BARRIDO) { const [a, bb, paso] = process.env.BARRIDO.split(':').map(Number); let n = 0; const malos = new Set();
    for (let t = a; t <= bb; t += paso) { const e0 = errs.length; await p.evaluate(t => window.__seek(t), t); n++; if (errs.length > e0) malos.add(t.toFixed(2)); } console.log('barrido', n, 'malos', malos.size, [...malos].slice(0, 20).join(' ')); }
  if (process.env.SALTO) { const url = await p.evaluate(() => { window.__seek(340); camSet(cEnc(0, 6000, .11, -1400, 120, 0, -60)); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#9ab'; ctx.fillRect(0, 0, W, H); T0();
      [.8, 1.6, 2.7, 3.8, 4.6].forEach((tt, i) => { saltoSK(put, tt, -3000 + (i - 2) * 300, 6000 + i, { t0: 0, dir: 1, sil: false, ola: false }); saltoSK(put, tt, 3000 - (i - 2) * 300, 6000 + i, { t0: 0, dir: -1, sil: false, ola: false }); }); flush(); return document.getElementById('cv').toDataURL('image/jpeg', .85); });
    fs.writeFileSync(path.join(out, '_pul3_salto.jpg'), Buffer.from(url.split(',')[1], 'base64')); }
  for (const a of process.argv.slice(2)) {
    if (a.startsWith('h:') || a.startsWith('l:')) { let [, nombre, t0, t1, paso] = a.split(':'), ts = []; if (a[0] === 'l') ts = t0.split(',').map(Number); else for (let t = +t0; t <= +t1 + 1e-6; t += +paso) ts.push(+t.toFixed(2)); const cols = +(process.env.COLS || (a[0] === 'l' ? 3 : 4)), tw = +(process.env.TW || (a[0] === 'l' ? 533 : 400)), th = Math.round(tw * 9 / 16);
      const url = await p.evaluate(({ ts, cols, tw, th }) => { const rows = Math.ceil(ts.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 16);
        const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
        ts.forEach((t, i) => { window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText(t.toFixed(2), x + 4, y + 12); });
        return S.toDataURL('image/jpeg', .85); }, { ts, cols, tw, th });
      fs.writeFileSync(path.join(out, `_pul3_h_${nombre}.jpg`), Buffer.from(url.split(',')[1], 'base64')); }
    else { const t = +a; await p.evaluate(t => window.__seek(t), t); await p.screenshot({ path: path.join(out, `_pul3_f_${t.toFixed(2)}.jpg`), type: 'jpeg', quality: 85 }); } }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

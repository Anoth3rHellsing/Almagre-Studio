/* compara cuadros de dos builds (base y e1) en los mismos t: diferencia media por píxel */
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const [A, B, ts, out] = [process.argv[2], process.argv[3], process.argv[4].split(',').map(Number), process.argv[5]];
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const shots = {}; for (const f of [A, B]) { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + f + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 600000 }); shots[f] = [];
    for (const t of ts) shots[f].push(await p.evaluate(t => { window.__seek(t, 2); const c = document.getElementById('cv'), g = c.getContext('2d'); return { url: c.toDataURL('image/png'), d: Array.from(g.getImageData(0, 0, c.width, c.height).data.filter((_, i) => i % 16 === 0)) }; }, t));
    console.log(f.split('/').pop(), 'errores', errs.length, errs.slice(0, 2).join(' | ')); await p.close(); }
  ts.forEach((t, i) => { const a = shots[A][i].d, c = shots[B][i].d; let s = 0, n = 0, big = 0; for (let k = 0; k < a.length; k++) { const d = Math.abs(a[k] - c[k]); s += d; n++; if (d > 40) big++; } console.log('t', t, 'dif media', (s / n).toFixed(2), 'px muy distintos', (100 * big / n).toFixed(2) + '%');
    fs.writeFileSync(out + `_${t}_a.png`, Buffer.from(shots[A][i].url.split(',')[1], 'base64')); fs.writeFileSync(out + `_${t}_b.png`, Buffer.from(shots[B][i].url.split(',')[1], 'base64')); });
  await b.close(); })();

/* SKI · short del especial de cruce · prueba de audio: dispara todos los eventos (__audioTest), renderiza el short entero sin conexión
   (__renderSong) y mide con ffmpeg (ebur128, pico verdadero) el total y cada tramo. Objetivo: −14 LUFS y pico verdadero < −1 dBTP.
   uso: node pruebas/audio.js   → dist/short.wav. Mira free -m antes (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
function wav(chans, sr) { const n = chans[0].length, buf = Buffer.alloc(44 + n * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { buf.writeInt16LE(chans[0][i], 44 + i * 4); buf.writeInt16LE(chans[1][i], 46 + i * 4); } return buf; }
const mide = (f, a, d) => { const r = execSync(`ffmpeg -nostdin -hide_banner ${a != null ? `-ss ${a} -t ${d}` : ''} -i "${f}" -af ebur128=peak=true -f null - 2>&1`).toString(), s = r.slice(r.lastIndexOf('Summary:'));
  return { lufs: +(/I:\s+(-?[\d.]+) LUFS/.exec(s) || [])[1], pico: +(/Peak:\s+(-?[\d.inf]+) dBFS/.exec(s) || [])[1] }; };
(async () => { let b; try { b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--autoplay-policy=no-user-gesture-required'] }); }
  const p = await b.newPage({ viewport: { width: 540, height: 960 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/ski-cruce-short.html') + '?t=0'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  const test = await p.evaluate(() => window.__audioTest()); console.log('eventos', test.n, '· errores', test.errs.length, JSON.stringify(test.errs.slice(0, 4)));
  const sr = 48000, dur = await p.evaluate(() => FILM.DUR), n = await p.evaluate(([d, sr]) => window.__renderSong(0, d, sr), [dur, sr]), se = await p.evaluate(() => window.__songErr);
  const chans = []; for (let c = 0; c < 2; c++) { const parts = []; for (let i = 0; i < n; i += 400000) parts.push(Buffer.from(await p.evaluate(([c, i, k]) => window.__songChunk(c, i, k), [c, i, Math.min(400000, n - i)]), 'base64'));
    const all = Buffer.concat(parts); chans.push(new Int16Array(all.buffer, all.byteOffset, all.length / 2)); }
  const f = path.resolve(__dirname, '../dist/short.wav'); fs.writeFileSync(f, wav(chans, sr));
  const T = await p.evaluate(() => FILM.CHAPTERS.map((c, i, A) => [c[0], (A[i + 1] ? A[i + 1][0] : FILM.DUR) - c[0], c[1]]));
  const tot = mide(f); console.log(`short entero (${dur.toFixed(2)} s): ${tot.lufs} LUFS · pico verdadero ${tot.pico} dBTP · errores al renderizar: ${se.length}`);
  for (const [a, d, nom] of T) { const m = mide(f, a, d); console.log(`  ${nom.padEnd(16)} ${a.toFixed(2).padStart(6)} s +${d.toFixed(2)} s: ${m.lufs} LUFS · pico ${m.pico}`); }
  console.log('errores de página:', errs.length, errs.slice(0, 3).join(' | ')); await b.close();
})();

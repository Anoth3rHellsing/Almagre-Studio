/* SKI · short del capítulo 12 ½ · prueba de audio: dispara todos los eventos (__audioTest), renderiza el short entero sin conexión
   (__renderSong), por tramos y en paralelo (cada uno con 1 s de antes, que se tira, para que el compresor llegue templado), los pega y mide con ffmpeg (ebur128, pico verdadero) el total y cada tramo. Objetivo: −14 LUFS y pico verdadero < −1 dBTP.
   uso: node pruebas/audio.js   → dist/short.wav. Mira free -m antes (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
function wav(chans, sr) { const n = chans[0].length, buf = Buffer.alloc(44 + n * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { buf.writeInt16LE(chans[0][i], 44 + i * 4); buf.writeInt16LE(chans[1][i], 46 + i * 4); } return buf; }
const mide = (f, a, d) => { const r = execSync(`ffmpeg -nostdin -hide_banner ${a != null ? `-ss ${a} -t ${d}` : ''} -i "${f}" -af ebur128=peak=true -f null - 2>&1`).toString(), s = r.slice(r.lastIndexOf('Summary:'));
  return { lufs: +(/I:\s+(-?[\d.]+) LUFS/.exec(s) || [])[1], pico: +(/Peak:\s+(-?[\d.inf]+) dBFS/.exec(s) || [])[1] }; };
const PRE = 1, SR = 48000, HILOS = +(process.env.HILOS || 3);
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), errs = [], c0 = Date.now();
  const abre = async () => { const p = await b.newPage({ viewport: { width: 180, height: 320 } }); p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + path.resolve(__dirname, '../dist/ski-cap12-medio-short.html') + '?t=0');
    await Promise.race([p.waitForFunction(() => window.__ready === true, null, { timeout: 90000 }), p.waitForEvent('pageerror', { timeout: 90000 }).then(e => { throw new Error('al cargar: ' + e.message); })]); await p.evaluate(() => { READY = false; }); return p; };
  const P = await Promise.all(Array.from({ length: HILOS }, abre)), p0 = P[0];
  const test = await p0.evaluate(() => window.__audioTest()); console.log('eventos', test.n, '· errores', test.errs.length, JSON.stringify(test.errs.slice(0, 4)));
  const [dur, T] = await p0.evaluate(() => [FILM.DUR, FILM.CHAPTERS.map((c, i, A) => [c[0], (A[i + 1] ? A[i + 1][0] : FILM.DUR) - c[0], c[1]])]);
  /* trozos de 8 s como mucho, dentro de cada tramo */ const Q = []; for (const [a, d] of T) { const k = Math.ceil(d / 8); for (let i = 0; i < k; i++) Q.push([a + d / k * i, a + d / k * (i + 1)]); }
  const N = Math.round(dur * SR), ch = [new Int16Array(N), new Int16Array(N)], se = []; let q = 0;
  await Promise.all(P.map(async p => { while (q < Q.length) { const [a, z] = Q[q++], t0 = Math.max(0, a - PRE), n = await p.evaluate(([t0, d, sr]) => window.__renderSong(t0, d, sr), [t0, z - t0, SR]); se.push(...await p.evaluate(() => window.__songErr)); const s0 = Math.round((a - t0) * SR), i0 = Math.round(a * SR);
    for (let c = 0; c < 2; c++) for (let i = s0; i < n; i += 400000) { const u = Buffer.from(await p.evaluate(([c, i, k]) => window.__songChunk(c, i, k), [c, i, Math.min(400000, n - i)]), 'base64'), v = new Int16Array(u.buffer.slice(u.byteOffset, u.byteOffset + u.length)); ch[c].set(v.subarray(0, Math.max(0, N - (i0 + i - s0))), i0 + i - s0); } } }));
  const f = path.resolve(__dirname, '../dist/short.wav'); fs.writeFileSync(f, wav(ch, SR)); const tot = mide(f); console.log(`short entero (${dur.toFixed(2)} s): ${tot.lufs} LUFS · pico verdadero ${tot.pico} dBTP · errores al renderizar: ${se.length} ${se.slice(0, 3)}`);
  for (const [a, d, nom] of T) { const m = mide(f, a, d); console.log(`  ${nom.padEnd(16)} ${a.toFixed(2).padStart(6)} s +${d.toFixed(2)} s: ${m.lufs} LUFS · pico ${m.pico}`); }
  console.log('errores de página:', errs.length, errs.slice(0, 3).join(' | '), `· ${((Date.now() - c0) / 1000).toFixed(0)} s`); await b.close();
})();

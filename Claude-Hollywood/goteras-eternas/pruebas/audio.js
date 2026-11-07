/* Prueba de audio: (1) dispara todos los eventos de la partitura (__audioTest) y recoge excepciones; (2) renderiza cada sección sin conexión
   (__renderSong), la guarda en WAV y mide su volumen con ffmpeg (ebur128: LUFS integrados) y su pico.
   uso: node pruebas/audio.js            (secciones = capítulos de la película)
        node pruebas/audio.js 100 160    (una sola sección) */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
function wav(chans, sr) { const n = chans[0].length, buf = Buffer.alloc(44 + n * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { buf.writeInt16LE(chans[0][i], 44 + i * 4); buf.writeInt16LE(chans[1][i], 46 + i * 4); } return buf; }
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = [];
  p.on('pageerror', e => errs.push('ERR ' + e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/las-goteras-son-eternas.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  /* por tandas, cada una en su contexto sin conexión: disparar miles de eventos a la vez en el contexto real tumba al navegador sin pantalla */
  const test = await p.evaluate(() => { const errs = [], nuevo = () => auInit(new OfflineAudioContext(2, 22050 * 2, 22050)); nuevo(); const L = AU.EV; for (let i = 0; i < L.length; i += 300) { nuevo(); for (const [te, fn] of L.slice(i, i + 300)) { try { fn(1); } catch (e) { errs.push([te, String(e)]); } } }
    for (let t = 0; t < FILM.DUR; t += 3) { if (t % 60 === 0) nuevo(); try { AU.sched = t - .1; auUpdate(t, true); } catch (e) { errs.push(['upd' + t, String(e)]); } } AU.ac = null; return { n: L.length, errs }; }); console.log('eventos', test.n, 'errores', test.errs.length, JSON.stringify(test.errs.slice(0, 6)));
  let secs; if (process.argv[2]) secs = [[+process.argv[2], +process.argv[3], 'tramo']]; else { const C = await p.evaluate(() => [FILM.CHAPTERS.map(c => c), FILM.DUR]); secs = C[0].map((c, i) => [c[0], (C[0][i + 1] || [C[1]])[0], c[1]]); }
  for (const [a, bb, nombre] of secs) { const dur = Math.min(bb - a, 120); if (dur < 3) continue; const sr = 22050;
    const n = await p.evaluate(([a, d, sr]) => window.__renderSong(a, d, sr), [a, dur, sr]); const peak = await p.evaluate(() => window.__songPeak), se = await p.evaluate(() => window.__songErr);
    const chans = []; for (let c = 0; c < 2; c++) { const parts = []; for (let i = 0; i < n; i += 400000) { const b64 = await p.evaluate(([c, i, k]) => window.__songChunk(c, i, k), [c, i, Math.min(400000, n - i)]); parts.push(Buffer.from(b64, 'base64')); } const all = Buffer.concat(parts); chans.push(new Int16Array(all.buffer, all.byteOffset, all.length / 2)); }
    const f = path.join(out, 'sec.wav'); fs.writeFileSync(f, wav(chans, sr));
    let lufs = '?'; try { const r = execSync(`ffmpeg -nostats -i "${f}" -af ebur128 -f null - 2>&1`).toString(); const m = r.match(/I:\s+(-?[\d.]+) LUFS/g); if (m) lufs = m[m.length - 1].replace(/I:\s+/, ''); } catch (e) { lufs = 'ffmpeg?'; }
    console.log(`${nombre.padEnd(24)} ${a.toFixed(1).padStart(6)}–${bb.toFixed(1).padEnd(6)} ${lufs.padStart(12)}  pico ${peak.toFixed(2)}${se.length ? '  ERR ' + se.join(' | ') : ''}`); }
  if (errs.length) console.log('errores de página', errs.slice(0, 5)); await b.close(); })();

/* Prueba de audio de una promo (PROMO=N, 1 por defecto): (1) dispara todos sus eventos (__audioTest) y recoge excepciones; (2) renderiza la promo entera sin conexión
   (__renderSong), lo guarda en WAV y mide con ffmpeg (ebur128) el volumen integrado y el pico real; y lo mismo por secciones (capítulos).
   uso: PROMO=1 node pruebas/audio.js   → dist/audio/promo-N.wav y una línea por sección */
const { chromium } = require('playwright'), guardia = require('./guardia'); const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
const out = path.resolve(__dirname, '../dist/audio'); fs.mkdirSync(out, { recursive: true });
function wav(chans, sr) { const n = chans[0].length, buf = Buffer.alloc(44 + n * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { buf.writeInt16LE(chans[0][i], 44 + i * 4); buf.writeInt16LE(chans[1][i], 46 + i * 4); } return buf; }
const mide = f => { const r = execSync(`ffmpeg -nostats -i "${f}" -af ebur128=peak=true -f null - 2>&1`).toString(); const I = (r.match(/I:\s+(-?[\d.]+) LUFS/g) || []).pop(), P = (r.match(/Peak:\s+(-?[\d.]+) dBFS/g) || []).pop(), L = (r.match(/LRA:\s+(-?[\d.]+) LU/g) || []).pop();
  return { lufs: I ? +I.replace(/I:\s+/, '').replace(' LUFS', '') : NaN, tp: P ? +P.replace(/Peak:\s+/, '').replace(' dBFS', '') : NaN, lra: L ? +L.replace(/LRA:\s+/, '').replace(' LU', '') : NaN }; };
(async () => { guardia.antes(); const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), G = guardia(b), p = await b.newPage({ viewport: { width: 540, height: 960 } }), errs = [];
  p.on('pageerror', e => errs.push('ERR ' + e.message));
  await p.goto('file://' + path.resolve(__dirname, '../dist/alta-voz-promo-' + (process.env.PROMO || 1) + '.html') + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 });
  const test = await p.evaluate(() => window.__audioTest()); console.log('__audioTest: eventos', test.n, '· errores', test.errs.length, JSON.stringify(test.errs.slice(0, 6)));
  const [C, DUR] = await p.evaluate(() => [FILM.CHAPTERS.map(c => c), FILM.DUR]), sr = 44100;
  const render = async (a, dur) => { const n = await p.evaluate(([a, d, sr]) => window.__renderSong(a, d, sr), [a, dur, sr]); const peak = await p.evaluate(() => window.__songPeak), se = await p.evaluate(() => window.__songErr);
    const chans = []; for (let c = 0; c < 2; c++) { const parts = []; for (let i = 0; i < n; i += 400000) { const b64 = await p.evaluate(([c, i, k]) => window.__songChunk(c, i, k), [c, i, Math.min(400000, n - i)]); parts.push(Buffer.from(b64, 'base64')); } const all = Buffer.concat(parts); chans.push(new Int16Array(all.buffer, all.byteOffset, all.length / 2)); }
    return { chans, peak, se }; };
  const T = await render(0, DUR), f = path.join(out, 'promo-' + (process.env.PROMO || 1) + '.wav'); fs.writeFileSync(f, wav(T.chans, sr)); const M = mide(f);
  console.log(`LA PROMO ENTERA (${DUR.toFixed(2)} s): ${M.lufs} LUFS · pico de muestra ${T.peak.toFixed(3)} · pico real ${M.tp} dBFS · LRA ${M.lra} LU${T.se.length ? ' · ERR ' + T.se.join(' | ') : ''}`);
  /* por secciones: se cortan del render entero (así cada una suena con lo que viene de antes) */
  for (let i = 0; i < C.length; i++) { const a = C[i][0], bb = (C[i + 1] || [DUR])[0], n0 = Math.round(a * sr), n1 = Math.round(bb * sr), fs2 = path.join(out, `sec${i}.wav`);
    fs.writeFileSync(fs2, wav(T.chans.map(c => c.subarray(n0, n1)), sr)); let pk = 0; for (const c of T.chans) for (let j = n0; j < n1; j++) pk = Math.max(pk, Math.abs(c[j]) / 32767); const m = mide(fs2);
    console.log(`  ${C[i][1].padEnd(24)} ${a.toFixed(2).padStart(6)}–${bb.toFixed(2).padEnd(6)} ${String(m.lufs).padStart(6)} LUFS · pico ${pk.toFixed(3)}`); }
  if (errs.length) console.log('errores de página', errs.slice(0, 5)); console.log('pico de memoria del navegador', G.parar(), 'MB'); await b.close(); })();

/* SKI · capítulo · ¿qué tapa esta línea? Para cada instante t (el de una línea de DLG), renderiza [t − PRE, t + POST] tres veces por bus: solo voz, todo
   menos la voz y todo menos la voz y menos ese bus (música, efectos, ambiente, piedra de Grímr, directo). Imprime la voz sobre el resto (dB, como
   pruebas/audio.js) y cuánto baja el resto al quitar cada bus: el que más lo baja es el que tapa. Con PERFIL=1, además, el resto en tramos de 0,1 s.
   uso: SK_TAG=x node pruebas/tapa.js 170.87 560.61 …   · Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path');
function energia(ch, i0, i1, sr) { const k = Math.exp(-2 * Math.PI * 200 / sr); let y = 0, x0 = 0, s = 0, n = 0; for (let i = Math.max(0, i0 - 2000); i < Math.min(ch[0].length, i1); i++) { const x = (ch[0][i] + ch[1][i]) / 65536; y = k * (y + x - x0); x0 = x; if (i >= i0) { s += y * y; n++; } } return n ? s / n : 0; }
(async () => { let b; try { b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome', args: ['--autoplay-policy=no-user-gesture-required'] }); }
  try { const p = await b.newPage({ viewport: { width: 640, height: 360 } }); const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cap = path.basename(path.resolve(__dirname, '..'));
    await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    await p.evaluate(() => { const f = window.filmAudioInitSK; window.filmAudioInitSK = function () { f(); const M = MUS_SK, m = window.__muteSK; if (!m) return;
      const g = { mus: M.M && M.M.so, sfx: M.S && M.S.so, amb: M.A && M.A.so, piedra: M.piedra, directo: M.directo }[m]; if (g) g.disconnect(); }; });
    const sr = 22050, PRE = +(process.env.PRE || 6), POST = +(process.env.POST || 4);
    for (const a of process.argv.slice(2)) { const t = +a, t0 = Math.max(0, t - PRE);
      const d = await p.evaluate(t => { const L = DLG.filter(x => Math.abs(x.t - t) < .3)[0]; return L ? [L.t, L.tw ?? L.txt.length / 15, L.who, L.txt] : null; }, t); if (!d) { console.log(t, 'sin línea'); continue; }
      const i0 = Math.round((d[0] - t0) * sr), i1 = Math.round((d[0] - t0 + Math.max(.3, d[1])) * sr);
      const ren = async (solo, mute) => { await p.evaluate(([s, m]) => { window.__soloSK = s; window.__muteSK = m; }, [solo, mute]); await p.evaluate(([a, du, sr]) => window.__renderSong(a, du, sr), [t0, PRE + POST, sr]);
        const ch = []; for (let c = 0; c < 2; c++) { const n = await p.evaluate(c => window.__song[c].length, c); const b64 = await p.evaluate(([c, n]) => window.__songChunk(c, 0, n), [c, n]); const buf = Buffer.from(b64, 'base64'); ch.push(new Int16Array(buf.buffer, buf.byteOffset, buf.length / 2)); } return ch; };
      const V = await ren('voz', null), Z = await ren('resto', null), ev = energia(V, i0, i1, sr), ez = energia(Z, i0, i1, sr), db = x => 10 * Math.log10((x + 1e-12));
      console.log(`${d[2]} ${d[0].toFixed(2)} «${d[3].slice(0, 50)}» (${d[1].toFixed(2)} s): voz ${db(ev).toFixed(1)} dB · resto ${db(ez).toFixed(1)} dB · voz/resto ${(db(ev) - db(ez)).toFixed(1)} dB`);
      for (const m of ['mus', 'sfx', 'amb', 'piedra', 'directo']) { const Zm = await ren('resto', m), e = energia(Zm, i0, i1, sr); console.log(`   sin ${m.padEnd(8)} resto ${db(e).toFixed(1)} dB  (quitarlo baja ${(db(ez) - db(e)).toFixed(1)} dB)`); }
      if (process.env.PERFIL) { const s = []; for (let k = i0; k < i1; k += sr / 10) s.push(`${((k / sr) + t0).toFixed(1)}:${db(energia(Z, k, k + sr / 10, sr)).toFixed(0)}/${db(energia(V, k, k + sr / 10, sr)).toFixed(0)}`); console.log('   resto/voz cada 0,1 s:', s.join(' ')); } }
    await p.evaluate(() => { window.__soloSK = null; window.__muteSK = null; });
  } finally { await b.close(); } })();

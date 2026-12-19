/* SKI · capítulo 6 · LAS CLAVES: lo que publica cada <prefijo>TiemposSK() (las escenas) y no lee m6TiemposSK (la música). Un Proxy apunta cada clave que se
   lee; sale con error si alguna se queda sin leer. Una clave de corte que no suena también se lee (SON_SK.cortes).
   uso: SK_TAG=x node pruebas/claves.js */
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  let malas = []; try { const p = await b.newPage(); const cap = process.env.CAP || path.basename(path.resolve(__dirname, '..'));
    await p.goto('file://' + path.resolve(__dirname, `../../${cap}/dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    malas = await p.evaluate(() => { const usadas = new Set(), pub = new Set(), orig = {};
      const envuelve = (o, ruta) => new Proxy(o, { get(t, k) { if (typeof k === 'string') usadas.add(ruta + '.' + k); const v = t[k]; return v && typeof v === 'object' && !Array.isArray(v) ? envuelve(v, ruta + '.' + k) : v; } });
      for (const k of Object.keys(globalThis)) { if (!/^[a-z][a-z0-9]*TiemposSK$/.test(k) || /^(m6|m5|cab|son)TiemposSK$/.test(k) || typeof globalThis[k] !== 'function') continue;
        const f = globalThis[k]; orig[k] = f; const r0 = f();
        for (const q in r0) for (const kk in r0[q]) { pub.add(q + '.' + kk); const v = r0[q][kk]; if (v && typeof v === 'object' && !Array.isArray(v)) for (const k3 in v) pub.add(q + '.' + kk + '.' + k3); }
        globalThis[k] = () => { const r = f(), o = {}; for (const q in r) o[q] = envuelve(r[q], q); return o; }; }
      try { m6TiemposSK(); } finally { for (const k in orig) globalThis[k] = orig[k]; }
      return [...pub].filter(x => !usadas.has(x)); });
  } finally { await b.close(); }
  if (malas.length) { console.log('claves sin leer:', malas.join(' · ')); process.exit(1); } console.log('claves: todas leídas');
})();

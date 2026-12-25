/* SKI · capítulo 13 · LAS CLAVES: lo que publica cada <prefijo>TiemposSK() (las escenas) contra lo que hace la música con ello (m13TiemposSK, en 65_musica.js). Tres cosas:
     sin leer      una clave que nadie mira (un Proxy apunta cada una que se lee): sale con error
     descartada    se lee, pero la música se queda con otro instante (cae fuera de su escena o no tiene una forma que valga): sale con error
     sin sonido    un instante sin ningún evento de la partitura cerca (0,6 s antes a 0,2 s después): si es el final de un trazo que ya sonaba, se dice; si no, tiene que estar explicado en MOTIVO o sale con error
   uso: SK_TAG=x node pruebas/claves.js      (o AUDIO_HTML=ruta de otra página; ESCENA=SKENT: lista esa escena clave a clave) */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
/* instantes que no llevan un golpe propio porque no les toca: se explican aquí, y el que no esté en la lista da error */
const MOTIVO = {};
/* tramos que la música cambia a propósito */
const AJUSTE = {};
/* claves que publican las escenas y que la música no lee a propósito */
const SIN = {};
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  let R; try { const p = await b.newPage(); const html = process.env.AUDIO_HTML || path.resolve(__dirname, `../dist/ski-cap13${tag}.html`), lig = path.join(__dirname, 'out', `claves${tag}.html`), H = fs.readFileSync(html, 'utf8'), i = H.lastIndexOf('\nbootFilm();'); if (i < 0) throw new Error('no encuentro bootFilm()'); fs.mkdirSync(path.dirname(lig), { recursive: true });
    fs.writeFileSync(lig, H.slice(0, i) + '\nFILM.load.slice(-1).forEach(x => x[1]()); window.__ready = true;' + H.slice(i + 12));   /* sin cargar los decorados: los tiempos no los usan */
    await p.goto('file://' + lig + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    R = await p.evaluate(() => { const usadas = new Set(), pub = {}, orig = {}, fns = [], num = v => [].concat(v).flat(3).map(x => x && typeof x === 'object' ? x.t : x).filter(x => typeof x === 'number');
      for (const k of Object.keys(globalThis)) { if (!/^[a-z][a-z0-9]*TiemposSK$/.test(k) || /^(m\d+|cab|son)TiemposSK$/.test(k) || typeof globalThis[k] !== 'function') continue; const f = globalThis[k]; orig[k] = f; fns.push(k); const r0 = f(), suelto = Object.keys(r0).some(q => !/^SK[A-Z]{3}$/.test(q)), pre = k.replace('TiemposSK', '') + '.';   /* las claves sueltas, sin escena, no se traducen: salen como «sin leer» */
        if (suelto) { for (const kk in r0) pub[pre + kk] = r0[kk]; globalThis[k] = () => new Proxy(f(), { get(t, kk) { if (typeof kk === 'string') usadas.add(pre + kk); return t[kk]; } }); continue; } for (const q in r0) for (const kk in r0[q]) pub[q + '.' + kk] = r0[q][kk];
        globalThis[k] = () => { const r = f(), o = {}; for (const q in r) o[q] = new Proxy(r[q], { get(t, kk) { if (typeof kk === 'string') usadas.add(q + '.' + kk); return t[kk]; } }); return o; }; }
      const mTiemposTxt = m13TiemposSK.toString(); let T; try { T = m13TiemposSK(); } finally { for (const k in orig) globalThis[k] = orig[k]; }
      const PAR = new Set([...mTiemposTxt.matchAll(/(\w+): \w+\.(?:par|prs)\('/g)].map(m => m[1])), EV = filmEventsSK().map(([t]) => t), cerca = x => EV.filter(t => t > x - .6 && t < x + .2).length, sinLeer = [], fuera = [], mudas = [], finales = [], lista = [];
      for (const c in pub) { const [q, k] = c.split('.'), n = num(pub[c]), m = /^SK/.test(q) ? num((T[q] && T[q][k]) ?? T[k]) : []; if (!usadas.has(c)) { sinLeer.push(c); continue; } const f = n.length && n.some(x => !m.some(y => Math.abs(x - y) < .001)); if (f) fuera.push(`${c} (${n.map(x => x.toFixed(2))} → ${m.map(x => x.toFixed(2))})`); const s = n.filter(x => !cerca(x)), v = pub[c], tramos = !PAR.has(k) ? [] : Array.isArray(v[0]) ? v : [v], fin = x => tramos.some(([a, b]) => b === x && cerca(a)), f2 = s.filter(fin), s2 = s.filter(x => !fin(x)); if (f2.length) finales.push(`${c} ${f2.map(x => x.toFixed(2))}`); if (s2.length) mudas.push([c, s2.map(x => x.toFixed(2)).join()]); lista.push([c, n.map(x => +x.toFixed(2)), n.map(cerca)]); }
      return { fns, n: Object.keys(pub).length, sinLeer, fuera, mudas, finales, lista }; });
  } finally { await b.close(); fs.rmSync(path.join(__dirname, 'out', `claves${tag}.html`), { force: true }); }
  if (!R.fns.length) { console.log('todavía no hay ninguna escena que publique sus tiempos: la música va con las marcas de 07_dialogos.js'); return; } console.log(`${R.fns.join(', ')}: ${R.n} claves`); if (process.env.ESCENA) for (const [c, n, e] of R.lista) if (c.startsWith(process.env.ESCENA + '.')) console.log(' ', c.padEnd(18), n.map((x, i) => `${x} [${e[i]}]`).join('  '));
  const sinMotivo = R.mudas.filter(([c]) => !MOTIVO[c]); if (R.finales.length) console.log('acaba un sonido que ya venía sonando:', R.finales.join(' · ')); for (const [c, x] of R.mudas) if (MOTIVO[c]) console.log(`callado a propósito: ${c} ${x}, ${MOTIVO[c]}`); if (sinMotivo.length) console.log('SIN SONIDO CERCA Y SIN MOTIVO:', sinMotivo.map(x => x.join(' ')).join(' · ')); if (R.sinLeer.some(c => SIN[c])) console.log('sin leer a propósito:', R.sinLeer.filter(c => SIN[c]).join(' · ')); R.sinLeer = R.sinLeer.filter(c => !SIN[c]); if (R.sinLeer.length) console.log('SIN LEER:', R.sinLeer.join(' · ')); for (const x of R.fuera) if (AJUSTE[x.split(' ')[0]]) console.log(`ajustada a propósito: ${x}, ${AJUSTE[x.split(' ')[0]]}`); R.fuera = R.fuera.filter(x => !AJUSTE[x.split(' ')[0]]); if (R.fuera.length) console.log('DESCARTADAS:', R.fuera.join(' · '));
  if (R.sinLeer.length || R.fuera.length || sinMotivo.length) process.exit(1); console.log('claves: todas leídas y usadas'); })();

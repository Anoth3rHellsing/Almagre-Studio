/* SKI · capítulo 11 · «La Rendija» (SKRDJ) y «Se queman» (SKQEM), de D34 (src/58_queman.js). La herramienta es la de D30 (pruebas/per.js).
   uso: SK_TAG=d34 timeout 115 node pruebas/que.js orden [orden …]   (varias órdenes en una sola carga)
     hoja:nombre:t0:t1[:paso[:cols[:ancho]]]   → pruebas/out/hoja_<nombre>.png, un cuadro cada `paso` s (1,2), 5 columnas de 380
     tira:nombre:t0[:dur[:n]]                  → n cuadros (6) en dur s (1): los momentos clave
     mira:nombre:t[:t…]                        → esos instantes, a 640 px, de tres en tres
     foto:t[:t…]                               → pruebas/out/que_<t>.png a 1280 × 720
     coste[:t0:t1[:paso]]                      → ms por cuadro, rasterizado (mediana, peor), y la primera pasada tras la carga (los tirones) si va la primera
     celdas[:t0:t1]                            → planos en los que un sprite cambia de tamaño a mitad (../pruebas/celdas.js)
     barrido[:t0:t1[:paso]]                    → errores · igual:t[:t…] → el mismo segundo da el mismo cuadro después de saltar
     poses:nombre:quién:anim,anim…:t           → esas posturas de ski | brusca | pliego | número de noble (varios cuadros de cada una), sobre fondo liso
     js:expresión                              → la evalúa en la página
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', out = path.resolve(__dirname, 'out'), [VW, VH] = (process.env.TAM || '1280x720').split('x').map(Number); fs.mkdirSync(out, { recursive: true });
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1 }), errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') { if (!/willReadFrequently/.test(m.text())) errs.push('console: ' + m.text().slice(0, 300)); else if (process.env.LEE) console.log('  lee', JSON.stringify(m.location())); } });
    const c0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap11${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: +(process.env.ESPERA || 110000) }); console.log('carga', ((Date.now() - c0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); const [A, Z] = await p.evaluate(() => [SKRDJ.A, SKQEM.END]);
    const hoja = async (nombre, ts, cols, tw) => { const th = Math.round(tw * VH / VW), url = await p.evaluate(({ ts, cols, tw, th }) => { const S = document.createElement('canvas'); S.width = cols * tw; S.height = Math.ceil(ts.length / cols) * (th + 16); const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '12px monospace';
        ts.forEach((t, i) => { window.__seek(t, 0); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 16); g.imageSmoothingQuality = 'high'; g.drawImage(document.getElementById('cv'), x, y + 16, tw, th); g.fillStyle = '#ddd'; g.fillText(t.toFixed(2) + (typeof queNombrePlanoSK === 'function' ? '  ' + queNombrePlanoSK(t) : ''), x + 4, y + 12); }); return S.toDataURL('image/png'); }, { ts, cols, tw, th });
      fs.writeFileSync(path.join(out, `hoja_${nombre}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log('hoja', nombre, ts.length, 'cuadros'); };
    for (const o of process.argv.slice(2)) { const [q, ...r] = q0(o), n = r.map(Number), c1 = Date.now();
      if (q === 'hoja') { const ts = [], paso = n[3] || 1.2; for (let t = n[1]; t < n[2] - 1e-6; t += paso) ts.push(+t.toFixed(2)); await hoja(r[0], ts, n[4] || 5, n[5] || 380); }
      else if (q === 'tira') { const d = n[2] || 1, k = n[3] || 6; await hoja(r[0], Array.from({ length: k }, (_, i) => +(n[1] + d * i / (k - 1)).toFixed(3)), Math.min(k, 6), 320); }
      else if (q === 'mira') await hoja(r[0], n.slice(1), 3, 640);
      else if (q === 'foto') for (const t of n) { const url = await p.evaluate(t => { window.__seek(t, 0); return document.getElementById('cv').toDataURL('image/png'); }, t); fs.writeFileSync(path.join(out, `que_${t.toFixed(2)}.png`), Buffer.from(url.split(',')[1], 'base64')); }
      else if (q === 'coste') { const res = await p.evaluate(([a, z, d]) => { const v = [], m = t => { const c = performance.now(); window.__seek(t, 0); ctx.getImageData(0, 0, 1, 1); return performance.now() - c; }; for (let t = a; t < z; t += d) { const f = m(t); v.push([t, f, Math.min(...[1, 2, 3, 4].map(k => m(t + k / 30)))]); } return v; }, [n[0] || A, n[1] || Z, n[2] || 1.5]); for (const [k, txt] of [[2, 'el mejor de 4 cuadros seguidos'], [1, 'el primer cuadro tras un salto']]) { const s = res.map(x => x[k]).sort((x, y) => x - y); console.log('coste,', txt + ': mediana', s[s.length >> 1].toFixed(1), '· p95', s[Math.floor(s.length * .95)].toFixed(1), '· peor', s[s.length - 1].toFixed(1), '· más de 35:', res.filter(x => x[k] > 35).map(x => x[0].toFixed(1) + '=' + x[k].toFixed(0)).join(' ')); } }
      else if (q === 'celdas') { const F = require('./celdas.js'); await p.evaluate(() => { READY = false; }); const res = await p.evaluate(`(${F})(${JSON.stringify([n[0] || A, n[1] || Z, .1, ''])})`); await p.evaluate(() => { READY = true; }); console.log('saltos de tamaño:', res.quedan.length); res.quedan.forEach(x => console.log('  ', x)); }
      else if (q === 'barrido') { const e0 = errs.length, d = n[2] || .1; let k = 0; for (let t = n[0] || A; t < (n[1] || Z); t += 5) k += await p.evaluate(([a, z, d]) => { let k = 0; for (let t = a; t < z; t += d) { window.__seek(t, 0); k++; } return k; }, [t, Math.min(t + 5, n[1] || Z), d]); console.log('barrido:', k, 'cuadros · errores', errs.length - e0); }
      else if (q === 'igual') { const v = await p.evaluate(ts => { const h = t => { window.__seek(t, 0); const d = ctx.getImageData(0, 0, W, H).data; let a = 7; for (let i = 0; i < d.length; i += 5) a = (a * 31 + d[i]) | 0; return a; }; const x = ts.map(h); window.__seek(400, 0); window.__seek(5, 0); return ts.slice().reverse().map(h).reverse().map((v, i) => [ts[i], v === x[i]]); }, n); console.log('el mismo cuadro:', JSON.stringify(v)); }
      else if (q === 'poses') { const [nom, quien, lista, t] = r, url = await p.evaluate(({ quien, lista, t }) => { const L = lista.split(','), S = document.createElement('canvas'); S.width = 1440; S.height = 405 * Math.ceil(L.length / 2); const g = S.getContext('2d');
          L.forEach((a, k) => { window.__prueba = () => { fill('rgb(196,150,100)'); camSet(cEnc(0, 640, 5, -80, 0, -300, -80)); T0(); for (let i = 0; i < 4; i++) { const x = -120 + i * 80, o = { anim: a, i, dir: 1 }; quien === 'ski' ? ski11SK(put, t, x, 640, { ...skiEstadoSK(t), anim: a, i: i * 2 }) : quien === 'brusca' ? brusca11SK(put, t, x * 1.1, 640, { ...o, i: i * 2 }) : quien === 'pliego' ? pliego11SK(put, t, x, 640, { ...o, i: i * 2 }) : nobPoneSK(put, t, +quien, x, 640, { ...o, i: i * 2, hacia: [2000, 640] }); } flush(); }; window.__seek(t, 0); const x = (k % 2) * 720, y = 405 * (k >> 1); g.drawImage(document.getElementById('cv'), x, y, 720, 403); g.fillStyle = '#000'; g.font = '16px monospace'; g.fillText(a, x + 6, y + 18); }); window.__prueba = null; return S.toDataURL('image/png'); }, { quien, lista, t: +(t || 60) }); fs.writeFileSync(path.join(out, `hoja_${nom}.png`), Buffer.from(url.split(',')[1], 'base64')); }
      else if (q === 'js') console.log(await p.evaluate(r.join(':')));
      if (Date.now() - c1 > 4000) console.log('  ', q, ((Date.now() - c1) / 1000).toFixed(1), 's'); }
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();
function q0(o) { return o.startsWith('js:') ? ['js', o.slice(3)] : o.split(':'); }

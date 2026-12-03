/* SKI · capítulo 3 · los decorados del Mar de Dunas (agente E1) en una hoja de contacto, y lo que cuesta cada uno.
   uso: SK_TAG=e1 node pruebas/dunas.js [filtro]    → pruebas/out/hoja_dunas[-filtro].png (1280×720 reducidas) y la tabla de ms por cuadro
        FULL=1 también guarda cada cuadro a tamaño real (pruebas/out/dun_<n>.png) · PERF=0 no mide · COLS=4
   Cada prueba: [rótulo, sitio, opciones (plano, hora, ski…), t]. Usa dunPruebaSK (ski/src/22_dunas.js) como window.__prueba.
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const SKI = (x, z, o = {}) => [x, z, o];
const LP = () => DUN_LADERA_SK;
const PRUEBAS = [
  ['dunas · cielo (día)', 'dunas', { plano: 'cielo' }, 20],
  ['dunas · general (día)', 'dunas', { plano: 'general', skiL: [0], bruscaL: 1 }, 20],
  ['dunas · la ladera (rueda)', 'dunas', { plano: 'rueda', skiL: [0, .45, 1] }, 20],
  ['dunas · el pie y la aleta', 'dunas', { plano: 'aleta', aleta: 15, skiL: [1] }, 20],
  ['dunas · GLUP (hundimiento chico)', 'dunas', { plano: 'espada', aleta: 14.2, hundeEsp: 19.9 }, 20],
  ['dunas · Varadero en el horizonte', 'dunas', { plano: 'horizonte' }, 20],
  ['dunas · amanecer (ladera)', 'dunas', { plano: 'general', hora: 'amanecer', skiL: [1] }, 20],
  ['dunas · tarde (ladera)', 'dunas', { plano: 'general', hora: 'tarde', skiL: [1] }, 20],
  ['cresta · la caravana a contraluz (tarde)', 'cresta', { plano: 'silueta', skiC: [-1500, -1100, -700] }, 20],
  ['cresta · larga (tarde)', 'cresta', { plano: 'larga' }, 20],
  ['llanura · amanecer', 'llanura', { plano: 'general', ski: [SKI(0, 1900)] }, 20],
  ['llanura · la aleta viene', 'llanura', { plano: 'caravana', aleta: 15, ski: [SKI(-100, 1900)] }, 20],
  ['llanura · el hundimiento y la ola', 'llanura', { plano: 'hunde', hundimiento: { t: 18, x: 500, z: 3300, r: 900, dur: 1.5 }, ola: { t: 19.2, x: 500, z: 3300 } }, 20],
  ['campamento · noche', 'campamento', { plano: 'general' }, 20],
  ['campamento · el cielo', 'campamento', { plano: 'cielo' }, 20],
  ['campamento · el cactus (rama cae)', 'campamento', { plano: 'cactus', rama: 19.3 }, 20],
  ['oasis · atardecer', 'oasis', { plano: 'general' }, 20],
  ['oasis · la piedra', 'oasis', { plano: 'piedra' }, 20],
  ['oasis · la arena brilla', 'oasis', { plano: 'general', brilla: 19 }, 20],
  ['ciudad hundida', 'ciudad', { plano: 'general' }, 20],
  ['ciudad hundida · la ventanilla', 'ciudad', { plano: 'ventanilla' }, 20],
  ['almacén · «Mano dcha.» e «Índice dcho.»', 'almacen', { plano: 'mano', frascos: ['Pierna izq. (parcial)', { txt: 'Hombro izq.' }, { txt: 'Mano dcha.', brilla: true }], cajas: [{ txt: 'Índice dcho.' }] }, 20],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = 480, th = 270;
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const rows = Math.ceil(lista.length / cols), ms = [];
  await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
  for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
    let r; try { r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf }) => {
      const prep = () => { const q = { ...o }, L = DUN_LADERA_SK;
        if (q.skiL) q.ski = q.skiL.map(u => { const [x, z] = dunLaderaSK(u); return [x, z, u > 0 && u < 1 ? { anim: 'caida', i: 3 } : {}]; });
        if (q.bruscaL) q.brusca = [[L.BRUSCA[0], L.BRUSCA[1]]];
        if (q.skiC) q.ski = q.skiC.map(x => { const [X, Z] = dunCrestaSK(x); return [X, Z, { anim: 'andar' }]; });
        if (q.hundeEsp != null) q.hundimiento = { t: q.hundeEsp, x: L.ESPADA[0], z: L.ESPADA[1], r: 80, dur: .5 };
        return q; };
      const q = prep();
      window.__prueba = sitio === 'almacen' ? tt => { const E = DEC_ENC_SK.almacen; camSet(cEnc(...(E[q.plano] || E.frasco))); fill('#000'); almacenSK(put, tt, { ...q, items: () => {} }); } : tt => dunPruebaSK(sitio, tt, q);
      window.__seek(t, 2); let pf = null; if (perf) { window.__perf(t, 6); pf = window.__perf(t, 24); }
      const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
      g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(1)} ms` : ''), x + 5, y + 15);
      return { pf, full: document.getElementById('cv').toDataURL('image/png') };
    }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' }); } catch (e) { errs.push(rot + ': ' + e.message.split('\n').slice(0, 3).join(' ')); ms.push([rot, null]); continue; }
    if (process.env.FULL) fs.writeFileSync(path.join(out, `dun_${String(i).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
    ms.push([rot, r.pf]); }
  const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 3 · el Mar de Dunas (agente E1) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
  const nom = path.join(out, `hoja_dunas${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
  console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (máx ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  await b.close();
})();

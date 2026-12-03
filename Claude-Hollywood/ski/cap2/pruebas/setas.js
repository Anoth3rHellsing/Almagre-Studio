/* SKI · capítulo 2 · los decorados de las setas (agente E) en una hoja de contacto, de día y de noche, y lo que cuesta cada uno.
   uso: SK_TAG=e node pruebas/setas.js [filtro]    → pruebas/out/hoja_setas[-filtro].png (1280×720 reducidas) y la tabla de ms por cuadro
        FULL=1 también guarda cada cuadro a tamaño real (pruebas/out/set_<n>.png) · PERF=0 no mide · COLS=4
   Cada prueba: [rótulo, sitio, opciones (plano, noche, ski…), t]. Usa setPruebaSK (ski/src/21_setas.js) como window.__prueba.
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const SKI = (x, z, o = {}) => [x, z, o];
const PRUEBAS = [
  ['bosque · general (día)', 'bosque', { plano: 'general', ski: [SKI(300, 1400)] }, 20],
  ['bosque · general (noche)', 'bosque', { plano: 'general', noche: 1, ski: [SKI(300, 1400)] }, 20],
  ['bosque · el sombrero (SKI encima)', 'bosque', { plano: 'sombrero', skiTope: 0 }, 20],
  ['bosque · los botes', 'bosque', { plano: 'botes', skiTope: 0, esporas: 3, cae: 45 }, 20],
  ['bosque · el musgo', 'bosque', { plano: 'musgo', ski: [SKI(300, 1400, { anim: 'caida', i: 3 })], brusca: [[340, 1420]] }, 20],
  ['bosque · la seta chica', 'bosque', { plano: 'chica', ski: [SKI(330, 1380, { dir: 1 })] }, 20],
  ['bosque · contrapicado', 'bosque', { plano: 'contrapicado', ski: [SKI(100, 1500)] }, 20],
  ['bosque · sendero (anochecer, se encienden)', 'bosque', { plano: 'sendero', noche: .8, encienden: 18.6, ski: [SKI(120, 1800)] }, 20],
  ['bosque · el tronco del Hongo (noche)', 'bosque', { plano: 'tronco', noche: 1, ski: [SKI(-950, 2560)] }, 20],
  ['aldea · general (día)', 'aldea', { plano: 'general', ski: [SKI(0, 1300)] }, 20],
  ['aldea · el cartel', 'aldea', { plano: 'cartel', ski: [SKI(-160, 680)] }, 20],
  ['aldea · el libro de visitas', 'aldea', { plano: 'libro', firma: 18 }, 20],
  ['aldea · la cocina comunal', 'aldea', { plano: 'cocina', ski: [SKI(760, 1700)] }, 20],
  ['aldea · general (noche)', 'aldea', { plano: 'general', noche: 1, ski: [SKI(0, 1300)] }, 20],
  ['aldea · tejados (noche)', 'aldea', { plano: 'tejados', noche: 1 }, 20],
  ['aldea · la calle (huida, noche)', 'aldea', { plano: 'calle', noche: 1, ski: [SKI(300, 700)] }, 20],
  ['aldea · los taburetes (noche)', 'aldea', { plano: 'botes', noche: 1, botes: [[4800, 130, 0], [5150, 190, .8], [5500, 150, 0]] }, 20],
  ['aldea · el callejón (noche)', 'aldea', { plano: 'callejon', noche: 1, ski: [SKI(6000, 1500)] }, 20],
  ['aldea · el mirador (anochecer)', 'aldea', { plano: 'mirador', noche: .7, encienden: 18.5, skiMirador: 1 }, 20],
  ['casa de la Mayor', 'casa', { plano: 'general', ski: [SKI(170, 500)] }, 20],
  ['casa · la trampilla abierta', 'casa', { plano: 'trampilla', trampilla: 18 }, 20],
  ['tronco hueco · dentro', 'tronco', { plano: 'general', ski: [SKI(-120, 420)] }, 20],
  ['tronco hueco · la mecedora', 'tronco', { plano: 'mecedora' }, 20],
  ['tronco hueco · las perchas', 'tronco', { plano: 'perchas' }, 20],
  ['sótano de los contratos', 'sotano', { plano: 'general', ski: [SKI(-180, 700)] }, 20],
  ['sótano · el escritorio y la cadena', 'sotano', { plano: 'escritorio' }, 20],
  ['sótano · la trampilla se abre', 'sotano', { plano: 'escalera', trampilla: 18 }, 20],
  ['puente de raíces (noche)', 'puente', { plano: 'general', noche: 1, ski: [SKI(-100, 800, { y: -32 })] }, 20],
  ['puente · el barranco de esporas', 'puente', { plano: 'barranco', noche: 1 }, 20],
  ['puente · se descuelga', 'puente', { plano: 'general', noche: 1, corte: 19.1, caidas: [[19.6, -200, 1200]] }, 20],
  ['puente (día)', 'puente', { plano: 'tablero', ski: [SKI(0, 800, { y: -40 })] }, 20],
  ['puente · la orilla de allá (anochecer)', 'puente', { plano: 'orilla', noche: .7, ski: [SKI(1320, 716, { y: 30 })] }, 20],
  ['desierto · lo que nada bajo la arena', 'desierto', { plano: 'general', asoma: 18.5 }, 20],
  ['almacén · «Hombro izq.» (nuevo)', 'almacen', { plano: 'hombro', frascos: ['Pierna izq. (parcial)', { txt: 'Hombro izq.', brilla: true }] }, 20],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = 480, th = 270;
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap2${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const rows = Math.ceil(lista.length / cols), ms = [];
  await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
  for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
    const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf }) => {
      const prep = () => { const q = { ...o };
        if (q.skiTope != null && typeof BOSQUE_SK !== 'undefined' && BOSQUE_SK.SOMBREROS.length) { const s = BOSQUE_SK.SOMBREROS[q.skiTope]; q.ski = [[s.x, s.z - 2, { y: -s.y }]]; }
        if (q.skiMirador && typeof ALDEA_SK !== 'undefined') { const m = ALDEA_SK.MIRADOR; q.ski = [[m.x - 30, m.z - 2, { y: -m.y }]]; q.brusca = [[m.x + 60, m.z - 4, { y: -m.y }]]; }
        return q; };
      const q = prep();
      window.__prueba = sitio === 'almacen' ? tt => { const E = SET_ENC_SK.almacen || DEC_ENC_SK.almacen; camSet(cEnc(...(E[q.plano] || E.frasco))); fill('#000'); almacenSK(put, tt, { ...q, items: () => {} }); } : tt => setPruebaSK(sitio, tt, q);
      window.__seek(t, 2); let pf = null; if (perf) { window.__perf(t, 6); pf = window.__perf(t, 24); }
      const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
      g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(1)} ms` : ''), x + 5, y + 15);
      return { pf, full: document.getElementById('cv').toDataURL('image/png') };
    }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
    if (process.env.FULL) fs.writeFileSync(path.join(out, `set_${String(i).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
    ms.push([rot, r.pf]); }
  const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 2 · el mundo de las setas (agente E) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
  const nom = path.join(out, `hoja_setas${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
  console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (máx ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  await b.close();
})();

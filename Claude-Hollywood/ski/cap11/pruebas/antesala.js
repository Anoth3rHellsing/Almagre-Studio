/* SKI · capítulo 11 · la percha, la antesala, el guardarropa y las sombrereras (agente E13) en una hoja de contacto, con los personajes en su sitio, y los ms por cuadro.
   uso: SK_TAG=e13 node pruebas/antesala.js [filtro]   → pruebas/out/hoja_antesala[-filtro].png
        FULL=<carpeta> guarda además cada cuadro a 1280×720 · PERF=0 no mide · RAPIDO=1 solo la carga de este módulo (para iterar) · CARGA=1 cuánto tarda cada paso · COLS=4 · TW=480
        BARRIDO=1 recorre encuadres, mezclas y opciones buscando errores (sin hoja)
   Cada prueba: [rótulo, sitio, opciones, t]; las dibuja farPruebaSK (src/20_antesala.js) como window.__prueba. t puede ser una marca: 'SKANT.cola+1'.
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILA = { fila: true, gente: [['condesa', 1360, 1008, { y: 14 }], ['gasa', 1472, 1000, { y: 14, dir: -1 }]] }, FF = { fila: true, gente: [['condesa', 120, 3058, { y: 14 }], ['gasa', 232, 3060, { y: 14 }]] };
const GU = { gente: [['guarda', 0, 906, { y: 40 }]], ski: [-70, 780, { dir: 1 }], pliego: [-150, 740, { dir: 1 }] }, SO = { ski: [0, 614, { dir: 1, anim: 'sentado' }], brusca: [230, 730, { y: 43, dir: -1 }] }, SE = { ski: [0, 684, { vista: 'espaldas' }], brusca: [300, 620, { y: 43, dir: -1 }] };
const PC = { ski: [0, 700, { y: 96, dir: 1 }], pliego: [-150, 700, { y: 150, dir: 1 }], brusca: [152, 700, { y: 130, dir: -1 }] };
const PRUEBAS = [
  ['percha · a oscuras', 'percha', { plano: 'general', ...PC }, 'SKPCH.clac2+.5'],
  ['percha · general', 'percha', { plano: 'general', ...PC }, 'SKPCH.cuelgan+2'],
  ['percha · trio', 'percha', { plano: 'trio', ...PC }, 'SKPCH.balancea+.4'],
  ['percha · barra', 'percha', { plano: 'barra' }, 'SKPCH.ojos'],
  ['percha · bajo', 'percha', { plano: 'bajo', ...PC }, 'SKPCH.ojos+.5'],
  ['percha · el vison', 'percha', { plano: 'vison' }, 'SKPCH.ojos'],
  ['percha · rompe', 'percha', { plano: 'trio', rota: [.3, null, null] }, 'SKPCH.rompe+.3'],
  ['antesala · general', 'antesala', { plano: 'general', ...FILA }, 'SKANT.cola+1'],
  ['antesala · cola', 'antesala', { plano: 'cola', ...FILA, ski: [-1360, 790, {}] }, 'SKANT.cola+2'],
  ['antesala · cartel', 'antesala', { plano: 'cartel' }, 'SKANT.cartel+1'],
  ['antesala · cartel y cola', 'antesala', { plano: 'cartelCola', ...FILA }, 'SKANT.cartel+2'],
  ['antesala · ultimo', 'antesala', { plano: 'ultimo', ...FILA, ski: [-1330, 790, {}] }, 'SKANT.cae'],
  ['antesala · condesa', 'antesala', { plano: 'condesa', ...FILA, ski: [1130, 760, { dir: 1 }] }, 'SKANT.monoculo'],
  ['antesala · dama', 'antesala', { plano: 'dama', ...FILA }, 'SKANT.mira'],
  ['antesala · desmayo', 'antesala', { plano: 'desmayo', ...FILA }, 'SKANT.desmayo1'],
  ['antesala · charla', 'antesala', { plano: 'charla', ...FILA, ski: [1130, 760, { dir: 1 }] }, 'SKANT.firma'],
  ['antesala · fondo general', 'antesalaFondo', { plano: 'general', ...FF }, 'SKANT.cola+1'],
  ['antesala · fondo cola', 'antesalaFondo', { plano: 'cola', ...FF }, 'SKANT.cola+2'],
  ['antesala · fondo alto', 'antesalaFondo', { plano: 'alto', ...FF }, 'SKANT.cola+2'],
  ['antesala · fondo dosel', 'antesalaFondo', { plano: 'dosel', ...FF }, 'SKANT.llega'],
  ['guardarropa · general', 'guardarropa', { plano: 'general', ...GU }, 'SKGRD.guardarropa+1'],
  ['guardarropa · enorme', 'guardarropa', { plano: 'enorme', ...GU }, 'SKGRD.abrigos+1'],
  ['guardarropa · mostrador', 'guardarropa', { plano: 'mostrador', ...GU }, 'SKGRD.guardarropa+3'],
  ['guardarropa · guarda', 'guardarropa', { plano: 'guarda', ...GU }, 'SKGRD.abrigos'],
  ['guardarropa · abrigos', 'guardarropa', { plano: 'abrigos', ...GU }, 'SKGRD.abrigos+2'],
  ['guardarropa · nave', 'guardarropa', { plano: 'nave' }, 'SKGRD.abrigos+3'],
  ['guardarropa · perchero', 'guardarropa', { plano: 'perchero', ski: [742, 740, { vista: 'frente' }] }, 'SKGRD.perchero+1'],
  ['guardarropa · paraguero', 'guardarropa', { plano: 'paraguero', cae: 1, ski: [640, 716, { dir: -1 }] }, 'SKGRD.estira+1'],
  ['guardarropa · etiquetas', 'guardarropa', { plano: 'etiquetas', comidas: 3, brusca: [-760, 672, { dir: 1 }] }, 'SKGRD.etiquetas'],
  ['guardarropa · etiqueta', 'guardarropa', { plano: 'etiqueta', comidas: 0 }, 'SKGRD.etiquetas'],
  ['sombrereras · general', 'sombrereras', { plano: 'general', ...SO }, 'SKSPR.sombrereras+1'],
  ['sombrereras · medio', 'sombrereras', { plano: 'medio', ...SO }, 'SKSPR.silencio'],
  ['sombrereras · ski', 'sombrereras', { plano: 'ski', ...SO }, 'SKSPR.rie'],
  ['sombrereras · brusca', 'sombrereras', { plano: 'brusca', ...SO }, 'SKSPR.calla'],
  ['sombrereras · piernas', 'sombrereras', { plano: 'piernas', ...SO }, 'SKSPR.asiente'],
  ['sombrereras · bajo', 'sombrereras', { plano: 'bajo', ...SO }, 'SKSPR.silencio+1'],
  ['sombrereras · sombras', 'sombrereras', { plano: 'sombras' }, 'SKSPR.silencio+2'],
  ['espaldas · de espaldas', 'sombrererasEspaldas', { plano: 'espaldas', ...SE }, 'SKSPR.abajo'],
  ['espaldas · lejos', 'sombrererasEspaldas', { plano: 'lejos', ...SE }, 'SKSPR.abajo+1'],
  ['espaldas · salon', 'sombrererasEspaldas', { plano: 'salon' }, 'SKSPR.abajo+2'],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = +(process.env.TW || 480), th = Math.round(tw * 9 / 16), lista = PRUEBAS.filter(p => !filtro || filtro.split(',').some(f => p[0].includes(f) || p[1] === f));
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }), errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); else if (m.text().startsWith('carga ')) console.log('  ' + m.text()); });
    if (process.env.RAPIDO) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.filter(([txt]) => /abrigos|antesala|mostrador|sombrereras|bocadillos/i.test(txt)); } catch (e) { } }); });
    if (process.env.CARGA) await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.map(([txt, fn]) => [txt, () => { const q = performance.now(), r = fn(), d = performance.now() - q; if (d > 60) console.log('carga ' + (d / 1000).toFixed(2) + ' s · ' + txt); return r; }]); } catch (e) { } }); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap11${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 100000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    if (process.env.BARRIDO) { const r = await p.evaluate(sit => { let n = 0; const malos = [], T = { percha: [SKPCH.A + .1, SKPCH.clac2 + .1, SKPCH.cuelgan + 1, SKPCH.rompe + .5], antesala: [SKANT.A + .1, SKANT.llega, SKANT.vuelve], antesalaFondo: [SKANT.cola, SKANT.llega], guardarropa: [SKGRD.A + .1, SKGRD.estira, SKGRD.otra], sombrereras: [SKSPR.A + .1, SKSPR.rie, SKSPR.abajo], sombrererasEspaldas: [SKSPR.A + .1, SKSPR.abajo] };
      for (const s in ANT_ENC_SK) { if (sit && s !== sit) continue; const K = Object.keys(ANT_ENC_SK[s]); K.forEach((k, i) => T[s].forEach((t, j) => { for (const o of [{ plano: k }, { plano: k, plano2: K[(i + 1) % K.length], u: .4, cerca: 1, cae: .5, comidas: j * 4, rota: [.2, null, 1], amb: false }]) { try { window.__prueba = tt => { if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(tt); antPruebaSK(s, tt, o); if (typeof luzCierraSK === 'function') luzCierraSK(tt); }; window.__seek(t, 0); window.__seek(t + .02, 0); } catch (e) { malos.push(s + '.' + k + ' ' + e.message); } n++; } })); } return { n, malos }; }, filtro || null); console.log('barrido:', r.n, 'cuadros · fallos:', r.malos.length, r.malos.slice(0, 6), '· errores de página:', errs.length, errs.slice(0, 4)); return; }
    const rows = Math.ceil(lista.length / cols);
    await p.evaluate(({ W, H }) => { const S = window.__hoja = document.createElement('canvas'); S.width = W; S.height = H; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 11 · la percha, la antesala, el guardarropa y las sombrereras (E13) · ms por cuadro a 1280×720 (CPU)', 10, 24); }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf, full }) => { if (typeof t === 'string') t = (0, eval)(t); window.__prueba = tt => { if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(tt); antPruebaSK(sitio, tt, o); if (typeof luzCierraSK === 'function') luzCierraSK(tt); }; window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 22; k++) { const q = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - q); } a.sort((x, y) => x - y); pf = [a[0], a[a.length >> 1]]; window.__seek(t, 0); }
        const g = window.__hoja.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf[0].toFixed(1)} ms` : ''), x + 5, y + 15); return { pf, full: full ? document.getElementById('cv').toDataURL('image/png') : '' };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0', full: !!process.env.FULL });
      if (process.env.FULL) { fs.mkdirSync(process.env.FULL, { recursive: true }); fs.writeFileSync(path.join(process.env.FULL, `ant_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64')); }
      if (r.pf) console.log(`${r.pf[0].toFixed(1).padStart(6)} ms (mediana ${r.pf[1].toFixed(1)})  ${rot}`); }
    const url = await p.evaluate(() => window.__hoja.toDataURL('image/png')), nom = path.join(out, `hoja_antesala${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom, '· errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

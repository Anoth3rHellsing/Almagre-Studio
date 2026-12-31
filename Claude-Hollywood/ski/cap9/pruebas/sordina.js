/* SKI · capítulo 9 · Sordina, de E8 (../src/20_sordina.js): la vista, la avenida, el puente, los libros viejos y el coro, con SKI puesto en cada encuadre, y lo que cuesta cada uno.
   uso: SK_TAG=e8 timeout 900 node pruebas/sordina.js [filtro]   → pruebas/out/hoja_sordina[-filtro].png y la tabla de ms por cuadro
        FULL=1 guarda además cada cuadro a tamaño real (pruebas/out/sor_<n>.png) · PERF=0 no mide · COLS=4
   Cada prueba: [rótulo, sitio, opciones de sorPruebaSK, t]. Los ms: el mínimo de 20 cuadros con el rasterizado forzado (getImageData), tal como salen: sin GPU y con la carga que haya (se imprime al final).
   Con o.anda la cámara se mueve (cm/s) y nada se guarda. Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const S = (x, z, o = {}) => [x, z, o];
const PRUEBAS = [
  ['vista · calle (u 0 de la subida)', 'vista', { sube: 0, ski: [S(0, 60)] }, 157],
  ['vista · la subida, u .62 (se mueve)', 'vista', { sube: .62, anda: 20, t0: 159 }, 159],
  ['vista · media (la miniatura)', 'vista', { plano: 'media' }, 160],
  ['vista · alta (u 1), con marco', 'vista', { sube: 1, marco: 1 }, 165],
  ['vista · techo', 'vista', { plano: 'techo' }, 167],
  ['vista · garra (noche)', 'vista', { plano: 'garra', noche: 1 }, 500],
  ['vista · garra (vuelve el ámbar, noche .5)', 'vista', { plano: 'garra', noche: .5 }, 520],
  ['vista · media (noche, medias farolas)', 'vista', { plano: 'media', noche: 1, apagadas: [0, 1, 2, 3, 4, 5, 6, 7] }, 440],
  ['avenida · paseo · marcas', 'avenida', { plano: 'paseo', s: 420, ski: [S(420, 450)], marcas: 1 }, 190],
  ['avenida · medio', 'avenida', { plano: 'medio', s: 700, ski: [S(700, 450)] }, 191],
  ['avenida · bajo', 'avenida', { plano: 'bajo', s: 3000, ski: [S(3000, 450)] }, 191.4],
  ['avenida · COCINA', 'avenida', { plano: 'cocina', ski: [S(1590, 450, { dir: -1 })] }, 214],
  ['avenida · semáforo', 'avenida', { plano: 'semaforo', ski: [S(2360, 450, { dir: -1 })] }, 219],
  ['avenida · carrera (noche, se mueve)', 'avenida', { plano: 'carrera', s: 900, cerca: 1, noche: 1, anda: -300, t0: 440, apagadas: [6, 7, 8, 9, 10], ski: [S(900, 450, { dir: -1 })] }, 440],
  ['avenida · cae .35', 'avenida', { plano: 'cae', cae: .35, ski: [S(2560, 450, { dir: -1 })] }, 450],
  ['avenida · cae .75 (noche)', 'avenida', { plano: 'cae', cae: .75, noche: 1, ski: [S(2560, 450, { dir: -1 })] }, 451],
  ['fondo · paseo', 'fondo', { plano: 'paseo', s: 200, ski: [S(0, 700)] }, 192],
  ['fondo · huida (noche)', 'fondo', { plano: 'huida', noche: .8, ski: [S(0, 1900)] }, 446],
  ['fondo · techo', 'fondo', { plano: 'techo' }, 193],
  ['puente · general · marcas', 'puente', { plano: 'general', ski: [S(-60, 450)], marcas: 1 }, 250],
  ['puente · sube (cede el primero)', 'puente', { plano: 'sube', cede: { 0: 1 }, ski: [S(-874, 450)] }, 250.4],
  ['puente · medio', 'puente', { plano: 'medio', ski: [S(0, 450)] }, 262],
  ['puente · abajo', 'puente', { plano: 'abajo', ski: [S(-60, 450)] }, 263],
  ['puente · patio (todos miran)', 'puente', { plano: 'patio', mira: 1 }, 251],
  ['puente · salta (noche)', 'puente', { plano: 'salta', noche: 1, ski: [S(300, 450)] }, 448],
  ['viejos · general · marcas', 'viejos', { plano: 'general', ski: [S(-130, 470)], marcas: 1 }, 290],
  ['viejos · ski', 'viejos', { plano: 'ski', saluda: 290, ski: [S(-130, 470)] }, 290.5],
  ['viejos · grupo, aspira .5', 'viejos', { plano: 'grupo', aspira: .5, ski: [S(-100, 470)] }, 303],
  ['viejos · hocico, aspira 1', 'viejos', { plano: 'hocico', aspira: 1, ski: [S(-90, 470)] }, 305],
  ['coro · general · marcas', 'coro', { plano: 'general', ski: ['ski'], marcas: 1 }, 320],
  ['coro · ultima (por encima de SKI)', 'coro', { plano: 'ultima', ski: ['ski'] }, 322],
  ['coro · atril', 'coro', { plano: 'atril', ski: [S(-70, 800)] }, 340],
  ['coro · coristas', 'coro', { plano: 'coristas' }, 341],
  ['coro · cupula', 'coro', { plano: 'cupula' }, 390],
  ['coro · almohadones', 'coro', { plano: 'almohadones', ski: ['encima'] }, 560],
  ['coro · general (noche)', 'coro', { plano: 'general', noche: 1, ski: ['ski'] }, 420],
  ['coroB · general', 'coroB', { plano: 'general', ski: ['ski'] }, 323],
  ['coroB · ski', 'coroB', { plano: 'ski', ski: ['ski'] }, 324],
  ['coroB · grupo (noche)', 'coroB', { plano: 'grupo', noche: 1, ski: ['ski'] }, 425],
  ['coroB · almohadones', 'coroB', { plano: 'almohadones', ski: [S(560, 380)] }, 561],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = +(process.env.TW || 480), th = Math.round(tw * 9 / 16);
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap9${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf }) => {
        window.__prueba = tt => sorPruebaSK(sitio, tt, o);
        window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 24; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - t0); } a.sort((x, y) => x - y); pf = { med: a[0], max: a[a.length >> 1] }; window.__seek(t, 0); }
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(0)} ms` : ''), x + 5, y + 15);
        return { pf, full: document.getElementById('cv').toDataURL('image/png') };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `sor_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 9 · Sordina (agente E8) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_sordina${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (mediana ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

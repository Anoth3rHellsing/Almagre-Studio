/* SKI · capítulo 10 · La Señora, de E12 (../src/24_senora.js): la ola, la gota, el paso, la ladera, los tejados y la avalancha, con la luz de 18_luz.js puesta, y lo que cuesta cada uno.
   uso: SK_TAG=e12 timeout 110 node pruebas/senora.js [filtro]   → pruebas/out/hoja_senora[-filtro].png y la tabla de ms por cuadro
        DESDE=0 HASTA=9: por trozos · FULL=1 guarda además cada cuadro a tamaño real (pruebas/out/sen_<n>.png) · PERF=0 no mide · COLS=4 · ERR=1: barrido de errores por las escenas, sin hoja
   Cada prueba: [rótulo, sitio, opciones de senPruebaSK, t]. Los ms: la mediana con el rasterizado forzado (getImageData), sin GPU y con la carga que haya. Mira free -m (más de 3000 libres) antes. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const PRUEBAS = [
  ['paso · general · abiertos un palmo', 'paso', { plano: 'general', ski: ['ski'] }, 538.6],
  ['paso · medio · antes del golpe', 'paso', { plano: 'medio', ski: [['ski', { anim: 'tranca' }]], marcas: 1 }, 566],
  ['paso · cara · hace frío', 'paso', { plano: 'cara', ski: [['ski', { anim: 'tranca' }]] }, 563],
  ['paso · cara · rendija', 'paso', { plano: 'cara', ski: ['ski'] }, 545],
  ['paso · medio · EL GOLPE', 'paso', { plano: 'medio', ski: [['ski', { anim: 'trancaGolpe', u: .5 }]] }, 575.5],
  ['paso · general · golpe', 'paso', { plano: 'general', ski: [['ski', { anim: 'trancaAguanta' }]] }, 576.2],
  ['paso · bajo · viene', 'paso', { plano: 'bajo', ski: [['ski', { anim: 'tranca' }]] }, 574],
  ['paso · general · calma', 'paso', { plano: 'general', ski: [['ski', { anim: 'tranca' }]] }, 620],
  ['señora · aparece', 'senora', {}, 447.2],
  ['señora · sin rayo', 'senora', { rayo: 0 }, 448],
  ['señora · grieta', 'senora', {}, 519.8],
  ['señora · se parte (1,2 s)', 'senora', {}, 521.2],
  ['señora · se parte (2,6 s)', 'senora', {}, 522.6],
  ['gota · la primera', 'gota', {}, 452.7],
  ['gota · la segunda, cae', 'gota', {}, 466.7],
  ['ladera · lado', 'ladera', { plano: 'lado', ski: [['trineo', { anim: 'trineo' }]] }, 514],
  ['ladera · frente, sin avalancha', 'ladera', { plano: 'frente', ski: [['trineo', { anim: 'trineo' }]] }, 517],
  ['ladera · detrás', 'ladera', { plano: 'detras', ski: [['trineo', { anim: 'trineo' }]] }, 516.3],
  ['ladera · salto', 'ladera', { plano: 'salto', ski: [['trineo', { anim: 'trineo' }]] }, 523.1],
  ['ladera · frente, la avalancha', 'ladera', { plano: 'frente', ski: [['trineo', { anim: 'trineo' }]] }, 524.6],
  ['ladera · Borrego', 'ladera', { plano: 'lado', ski: [['trineo', { anim: 'trineo' }]], marcas: 1 }, 526.4],
  ['ladera · frente, encima', 'ladera', { plano: 'frente2', ski: [['trineo', { anim: 'trineo' }]] }, 531],
  ['ladera · cerca, la nieve', 'ladera', { plano: 'cerca', ski: [['trineo', { anim: 'trineo' }]] }, 531.5],
  ['ladera · llega al paso', 'ladera', { plano: 'llega', ski: [['trineo', { anim: 'trineo' }]] }, 534.6],
  ['tejados · general', 'tejados', { plano: 'general', ski: [['chimenea', { anim: 'sientaChimenea' }]] }, 362],
  ['tejados · banco', 'tejados', { plano: 'banco', ski: [['chimenea', { anim: 'sientaChimenea' }]] }, 364.8],
  ['tejados · dos, la claraboya', 'tejados', { plano: 'dos', ski: [['chimenea', { anim: 'sientaChimenea' }]], marcas: 1 }, 368],
  ['tejados · la bahía, el barco', 'tejados', { plano: 'bahia' }, 378],
  ['tejados · ventanas', 'tejados', { plano: 'ventanas' }, 391.5],
  ['tejados · Amarra', 'tejados', { plano: 'amarra' }, 394.8],
  ['pueblo · lo que SKI ve', 'pueblo', { plano: 'pueblo' }, 569.8],
  ['pueblo · el faro y Boya', 'pueblo', { plano: 'faro' }, 571],
  ['pueblo · los farolillos', 'pueblo', { plano: 'bahia' }, 626],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = +(process.env.TW || 480), th = Math.round(tw * 9 / 16);
  const lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro) || p[1] === filtro).slice(+(process.env.DESDE || 0), +(process.env.HASTA || 999));
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap10${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    { const mios = await p.evaluate(() => { const a = {}, m = (n, f) => { const t = performance.now(); f(); a[n] = Math.round(performance.now() - t); }; SEN_SK.ola = {}; SEN_SK.tex = {}; SEN_SK.sitio = {}; SEN_SK.det = null; SEN_LAD_SK.campo = null; m('grano', senDetSK); m('texturas', () => { senTexturasSK(); senTexHojaSK(); }); m('perfil', () => senOlaHaceSK('perfil')); m('rota', () => senOlaHaceSK('rota')); m('frente', () => senOlaHaceSK('frente')); m('paso', () => { for (let i = 0; i <= 6; i++) senCampoPasoSK(i / 6); }); m('tejados', senCampoTejSK); m('ladera', senCampoLadSK); return a; }); console.log('lo mío en la carga (ms):', JSON.stringify(mios)); }
    if (process.env.ERR) { /* barrido: cada decorado, por toda su escena, con todos sus planos */
      const r = await p.evaluate(() => { const E = {}, dec = [['tejados', SKTJD, Object.keys(SEN_ENC_TEJ_SK)], ['senora', SKFAR, ['']], ['gota', SKFAR, ['']], ['senora', SKTIN, ['']], ['ladera', SKTIN, Object.keys(SEN_PLANO_VI_SK)], ['paso', SKLOM, Object.keys(SEN_ENC_PASO_SK)], ['pueblo', SKLOM, ['pueblo', 'faro', 'bahia']]]; let n = 0, mx = 0, quien = ''; const huella = () => { const c = document.createElement('canvas'); c.width = 64; c.height = 36; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(document.getElementById('cv'), 0, 0, 64, 36); return g.getImageData(0, 0, 64, 36).data.join(); }, dist = [];
        for (const [s, M, P] of dec) { let i = 0; for (let t = M.A + .01; t < M.END; t += s === 'ladera' ? .37 : 1.13) { const plano = P[i++ % P.length]; window.__prueba = tt => senPruebaSK(s, tt, { plano }); const a = performance.now(); try { window.__seek(t, 0); } catch (e) { E[s + ' ' + plano + ': ' + e.message] = t; } const d = performance.now() - a; if (d > mx) { mx = d; quien = s + ' ' + plano + ' ' + t.toFixed(2); } n++; if (n % 23 === 0) { const h1 = huella(); window.__seek(t + 3.3, 0); window.__seek(t, 0); if (huella() !== h1) dist.push(s + ' ' + plano + ' ' + t.toFixed(2)); } } } return { n, E, mx, quien, dist }; });
      console.log('barrido:', r.n, 'instantes; el más lento', r.mx.toFixed(0), 'ms (' + r.quien + ')'); console.log('errores:', JSON.stringify(r.E), errs.length); console.log('mismo t, otro cuadro:', JSON.stringify(r.dist)); return; }
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, t] = lista[i];
      const r = await p.evaluate(({ sitio, o, t, i, cols, tw, th, rot, perf }) => {
        window.__prueba = tt => senPruebaSK(sitio, tt, o);
        window.__seek(t, 2); let pf = null;
        if (perf) { const a = []; for (let k = 0; k < 12; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 1) a.push(performance.now() - t0); } a.sort((x, y) => x - y); pf = { med: a[0], max: a[a.length >> 1] }; window.__seek(t, 0); }
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (pf ? `  · ${pf.med.toFixed(0)} ms` : ''), x + 5, y + 15);
        return { pf, full: document.getElementById('cv').toDataURL('image/png') };
      }, { sitio, o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0' });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `sen_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      ms.push([rot, r.pf]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 10 · La Señora (agente E12) · 1280×720 reducidas · ms por cuadro (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_senora${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (mediana ' + pf.max.toFixed(1) + ')' : ''}  ${rot}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

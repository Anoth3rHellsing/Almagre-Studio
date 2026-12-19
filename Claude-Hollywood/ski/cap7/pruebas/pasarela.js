/* SKI · capítulo 7 · la pasarela de E6 (la compuerta, la rueda y el tubo, el tramo que se rompe, el borde, el marco al rojo, el lago de lava,
   el alba, la caída callada y la ventanilla abierta) en una hoja de contacto, y lo que cuesta cada plano.
   uso: SK_TAG=e6 node pruebas/pasarela.js [filtro]   → pruebas/out/hoja_pasarela[-filtro].png (1280×720 reducidas) y la tabla de ms por cuadro
        FULL=1 también guarda cada cuadro a tamaño real (pruebas/out/psr_<n>.png) · PERF=0 no mide · COLS=4
   Cada prueba: [rótulo, sitio, opciones, t]; t puede ser un número o una expresión con las marcas ('SKRUE.parte+.5'). Usa psrPruebaSK.
   Los ms son del DECORADO SOLO (sin personajes): mediana y mínimo de 14 cuadros con el rasterizado forzado (getImageData); con la máquina
   compartida la mediana baila mucho: el mínimo es lo que cuesta sin estorbos (compáralo con las dos filas «ref»). La viñeta lleva los personajes.
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const C = (a, r = 190) => [Math.sin(a) * r, 720 - Math.cos(a) * r];
const PRUEBAS = [
  ['ref · cuadro vacío (cierre y postFx)', 'vacio', {}, 400],
  ['ref · la nave del almacén (E1, cap. 5)', 'llegada', { plano: 'aterrizan', propia: true }, 'SKCAI.ventanilla'],
  ['guardia · noche (alba 0)', 'pasarela', { plano: 'guardia', alba: 0, lava: 1.2, rota: 0, ski: [[-50, 664, { anim: 'reposo', dir: 1 }]], pim: [[52, 662, { anim: 'sentado', dir: -1 }]] }, 'SKRUE.A-40'],
  ['guardia ancho · azul (alba .5)', 'pasarela', { plano: 'guardiaAncho', alba: .5, lava: 3, rota: 0, ski: [[-50, 664, { anim: 'reposo' }]], pim: [[52, 662, { anim: 'sentado', dir: -1 }]] }, 'SKRUE.A-20'],
  ['SKI de pie ante la rueda', 'pasarela', { plano: 'depie', ski: [[0, 590, { anim: 'guardia', dir: -1 }]] }, 'SKRUE.depie+1'],
  ['contrapicado de la rueda', 'pasarela', { plano: 'contraRueda', giro: .6, ski: [[-120, 560, { anim: 'guardia', dir: 1 }]] }, 'SKRUE.pelea+1'],
  ['el tubo · lava 3', 'pasarela', { plano: 'tubo', lava: 3 }, 'SKRUE.pelea+3'],
  ['la rueda y el tubo', 'pasarela', { plano: 'tuboRueda', ski: [[60, 640, { anim: 'reposo', dir: -1 }]] }, 'SKRUE.pelea+4'],
  ['general · la pelea', 'pasarela', { plano: 'general', ski: [[...C(-1.2), { anim: 'correr', dir: -1 }]], trasgos: [[...C(-2), { anim: 'persigue', dir: -1 }], [...C(-2.5), { anim: 'persigue', dir: -1, sem: 1 }], [-900, 860, { sem: 2 }], [-700, 900, { sem: 3 }]], brann: [[610, 900, { anim: 'cuentas', dir: -1 }]] }, 'SKRUE.pelea+2'],
  ['vértigo', 'pasarela', { plano: 'vertigo', ski: [[0, 600, { anim: 'guardia' }]] }, 'SKRUE.pelea+5'],
  ['la escalera · suben en fila', 'pasarela', { plano: 'escalera', trasgos: [0, .2, .4, .6, .8].map((u, i) => { const x = -1300 - (1 - u) * 30 * 35, y = (1 - u) * 640; return [x, 930, { anim: 'andar', dir: 1, y: -y, sem: i }]; }) }, 'SKRUE.fila+2'],
  ['la fila ante Pliego', 'pasarela', { plano: 'fila', ski: [[-330, 566, { anim: 'reposo', dir: -1 }]], trasgos: [0, 1, 2, 3, 4, 5].map(i => [-430 - 72 * i, 566, { anim: 'fila', dir: 1, sem: i }]) }, 'SKRUE.numeros+1'],
  ['el corro de la rueda', 'pasarela', { plano: 'corro', giro: 1.2, ski: [[...C(.9), { anim: 'correr', dir: 1 }]], trasgos: [[...C(.2), { anim: 'persigue', dir: 1 }], [...C(-.4), { anim: 'persigue', dir: 1, sem: 1 }]] }, 'SKRUE.setas+1'],
  ['el cañón', 'pasarela', { plano: 'canon', trasgos: [[-700, 880, { anim: 'mecha', dir: 1 }]], brann: [[610, 900, { anim: 'cuentas', dir: -1 }]] }, 'SKRUE.blanco+1'],
  ['Brann al fondo, cuentas', 'pasarela', { plano: 'cuentas', brann: [[610, 900, { anim: 'cuentas', dir: -1 }]], ski: [[860, 860, { anim: 'guardia', dir: -1 }]] }, 'SKRUE.cuentas+1'],
  ['el disparo (+.25)', 'pasarela', { plano: 'hueco', brann: [[610, 900, { anim: 'cuentas', dir: -1 }]], ski: [[880, 850, { anim: 'guardia', dir: -1 }]] }, 'SKRUE.disparo+.25'],
  ['cede (+.6)', 'pasarela', { plano: 'hueco', ski: [[880, 850, { anim: 'guardia', dir: -1 }]] }, 'SKRUE.cede+.6'],
  ['cae el tramo (+1.2)', 'pasarela', { plano: 'hueco', cuelga: true, ski: [[880, 850, { anim: 'guardia', dir: -1 }]] }, 'SKRUE.cuelga+1.2'],
  ['el hueco, después', 'pasarela', { plano: 'hueco', cuelga: true, ski: [[838, 880, { anim: 'arrastrarse', dir: -1 }]] }, 'SKRUE.acerca+1'],
  ['el borde · Brann cuelga', 'pasarela', { plano: 'borde', cuelga: true, ski: [[838, 880, { anim: 'arrastrarse', dir: -1 }]] }, 'SKRUE.levanta+1'],
  ['EL MARCO · tsss', 'pasarela', { plano: 'marco', cuelga: true, ski: [[838, 880, { anim: 'arrastrarse', dir: -1 }]] }, 'SKRUE.apoya+.6'],
  ['el marco ancho · la palanca', 'pasarela', { plano: 'marcoAncho', cuelga: { anim: 'sube' }, ski: [[838, 880, { anim: 'arrastrarse', dir: -1 }]] }, 'SKRUE.crac+.3'],
  ['EL PICADO', 'lago', { plano: 'picado', cuelga: true, ski: [[800, 884, { anim: 'arrastrarse', dir: -1 }]] }, 'SKRUE.silencio+1'],
  ['picado alto', 'lago', { plano: 'picadoAlto', cuelga: true, ski: [[800, 884, { anim: 'arrastrarse', dir: -1 }]] }, 'SKRUE.acerca+3'],
  ['EL CONTRAPICADO desde la lava', 'lago', { plano: 'contra', cuelga: true, ski: [[800, 884, { anim: 'arrastrarse', dir: -1 }]] }, 'SKRUE.silencio+2'],
  ['desde la lava, lejos', 'lago', { plano: 'contraLejos', cuelga: true }, 'SKRUE.silencio+3'],
  ['a ras de lava · plof', 'lago', { plano: 'raso' }, 'SKRUE.cuelga+2.6'],
  ['caen de espaldas', 'pasarela', { plano: 'caen', ski: [[880, 850, { anim: 'caida', dir: -1 }]], brann: [[1090, 880, { anim: 'cae', dir: -1 }]] }, 'SKRUE.caen+.3'],
  ['el alba · el rayo', 'pasarela', { plano: 'alba', ski: [[880, 850, { anim: 'reposo', dir: -1 }]], brann: [[1090, 880, { anim: 'reposo', dir: -1 }]] }, 'SKRUE.alba+1.2'],
  ['general · rota, con marcas', 'pasarela', { plano: 'general', marcas: true }, 'SKRUE.alba+3'],
  ['la caída', 'caida', {}, 'SKCAI.cae+6'],
  ['la caída · mucho rato', 'caida', {}, 'SKCAI.rato+4'],
  ['aterrizan', 'llegada', { plano: 'aterrizan', propia: true, ski: [[960, 1420, { anim: 'levantarse', dir: 1 }]], marcas: false }, 'SKCAI.aterrizan+.4'],
  ['la ventanilla ABIERTA', 'llegada', { plano: 'ventanilla', propia: true }, 'SKCAI.ventanilla+1'],
  ['la ventanilla de E7 (sin propia) · marcas', 'llegada', { plano: 'aterrizan', marcas: true }, 'SKCAI.aterrizan+.4'],
  ['respaldo · marcas', 'llegada', { plano: 'aterrizan', propia: true, marcas: true }, 'SKCAI.aterrizan+.4'],
];
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 4), tw = +(process.env.TW || 480), th = Math.round(tw * 9 / 16);
  const lista = PRUEBAS.filter(p => !filtro || filtro.split('|').some(f => p[0].includes(f) || p[1] === f));
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap7${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    if (process.env.PROBE) console.log('probe:', JSON.stringify(await p.evaluate(process.env.PROBE)));
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const rows = Math.ceil(lista.length / cols), ms = [];
    await p.evaluate(({ W, H }) => { const S = document.createElement('canvas'); S.width = W; S.height = H; S.id = 'hojaSK'; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); document.body.appendChild(S); S.style.display = 'none'; }, { W: cols * tw, H: rows * (th + 20) + 34 });
    for (let i = 0; i < lista.length; i++) { const [rot, sitio, o, tt] = lista[i];
      const r = await p.evaluate(({ sitio, o, tt, i, cols, tw, th, rot, perf, perfil }) => {
        const t = typeof tt === 'string' ? eval(tt) : tt, solo = { ...o, ski: [], brann: [], pim: [], trasgos: [], cuelga: false, marcas: false, ...(sitio === 'caida' ? { ski: false } : {}) };
        let pf = null;
        const PF = {}, orig = {}; if (perfil) for (const k of Object.keys(window)) if (/^(psr(Cielo|Fondo|Ciudad|Compuerta|LagoPlano|LagoCab|Luces|Rayo|Ascuas|PasarelaPiezas|Rueda|Marcos)SK|lightsComp|postFx|flush|tunelMundosSK|almNaveSK)$/.test(k) && typeof window[k] === 'function') { const f = orig[k] = window[k]; window[k] = function () { ctx.getImageData(0, 0, 1, 1); const t0 = performance.now(); try { return f.apply(this, arguments); } finally { ctx.getImageData(0, 0, 1, 1); PF[k] = (PF[k] || 0) + performance.now() - t0; } }; }
        if (perf) { window.__prueba = x => psrPruebaSK(sitio, x, solo); window.__seek(t, 2); const a = []; for (let k = 0; k < 18; k++) { const t0 = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 3) a.push(performance.now() - t0); } a.sort((x, y) => x - y); pf = { med: a[a.length >> 1], max: a[a.length - 1], min: a[0] }; if (perfil) { for (const k in orig) window[k] = orig[k]; pf.perfil = Object.entries(PF).map(([k, v]) => [k, v / 18]).filter(e => e[1] > .4).sort((x, y) => y[1] - x[1]).map(([k, v]) => k.replace(/^psr|SK$/g, '') + ' ' + v.toFixed(1)).join(' · '); } }
        window.__prueba = x => psrPruebaSK(sitio, x, o); window.__seek(t, 2);
        const S = document.getElementById('hojaSK'), g = S.getContext('2d'), x = (i % cols) * tw, y = 34 + Math.floor(i / cols) * (th + 20);
        g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + `  · t ${t.toFixed(2)}` + (pf ? `  · ${pf.med.toFixed(1)} ms (mín ${pf.min.toFixed(1)})` : ''), x + 5, y + 15);
        return { pf, t, full: document.getElementById('cv').toDataURL('image/png') };
      }, { sitio, o, tt, i, cols, tw, th, rot, perf: process.env.PERF !== '0', perfil: !!process.env.PERFIL });
      if (process.env.FULL) fs.writeFileSync(path.join(out, `psr_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      ms.push([rot, r.pf, r.t]); }
    const url = await p.evaluate(() => { const S = document.getElementById('hojaSK'), g = S.getContext('2d'); g.fillStyle = '#eee'; g.font = 'bold 18px sans-serif'; g.fillText('Las desventuras de SKI · cap. 7 · la pasarela, el lago, la caída y la ventanilla (agente E6) · 1280×720 reducidas · ms del decorado solo (CPU)', 10, 24); return S.toDataURL('image/png'); });
    const nom = path.join(out, `hoja_pasarela${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom); for (const [rot, pf, t] of ms) console.log(`  ${pf ? pf.med.toFixed(1).padStart(5) + ' ms (mín ' + pf.min.toFixed(1).padStart(5) + ', máx ' + pf.max.toFixed(1).padStart(5) + ')' : ''}  t ${t.toFixed(2)}  ${rot}${pf && pf.perfil ? '\n        ' + pf.perfil : ''}`);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

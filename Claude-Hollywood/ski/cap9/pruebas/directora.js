/* SKI · capítulo 9 · hoja de la Directora (agente K12, ../src/14_directora.js).
   uso: SK_TAG=k12 node pruebas/directora.js [filtro]     → pruebas/out/hoja_directora.png (3 columnas, cada plano con su rótulo y sus ms: en frío y ya horneado)
        filtro: parte del rótulo («pico», «techo»…): solo esos planos, a 1280 de ancho, en pruebas/out/directora_<filtro>.png
   Mira free -m antes (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap9${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 420000 }); console.log('carga', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    const R = await p.evaluate(filtro => {
      const L = SKLUN, N = SKNAN, P0 = [0, 3000, 5000], FR = { x: 0, y: -2300, z: 0, zoom: .17 * 9000 / FOC, tx: 0, ty: 0 }, VU = { x: 0, y: -600, z: 0, zoom: .14 * 9000 / FOC, tx: 0, ty: 0 };
      const noche = (cam, f, a = '#0e1430', z = '#33457e') => t => { camSet(cam); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, z); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); f(t); flush(); T0(); };
      const ski = (G, t, o = {}) => skiSK(put, t, G.pie[0], G.pie[2], { ...skiEstadoSK(t), anim: 'reposo', y: G.pie[1] - 146, rot: PI + G.ang, sombra: false, grande: true, ...o });
      const calle = (f) => noche({ x: 0, y: -900, z: 0, zoom: .55, tx: 0, ty: -120 }, t => { hplane({ c: (() => { const c = mk(8, 8), g = c.getContext('2d'); for (let i = 0; i < 64; i++) { g.fillStyle = (i + (i >> 3)) % 2 ? '#8d92ac' : '#7b819e'; g.fillRect(i % 8, i >> 3, 1, 1); } return c; })() }, -6000, 6000, 700, 14000, 0, { a: 1 }); f(t); });
      const T = [
        ['techo: la cúpula, dormida (cenital, revela 0)', SKPTA.techo + 1, t => dirTechoSK(null, t)],
        ['techo: el aire entra (resp 1)', SKPTA.techo + 1, t => dirTechoSK(null, t, { resp: 1 })],
        ['techo: ¿eso es una cara? (revela .35)', 370, t => dirTechoSK(null, t, { revela: .35, resp: 0 })],
        ['techo: va saliendo (revela .6)', 370, t => dirTechoSK(null, t, { revela: .6, resp: 0 })],
        ['techo: siempre estuvo ahí (revela 1)', 370, t => dirTechoSK(null, t, { revela: 1, resp: 0 })],
        ['techo: la bóveda, telón de la ciudad (revela 0)', SKPTA.techo + 1, t => dirTechoSK(null, t, { vista: 'boveda' })],
        ['techo: la bóveda, ¿eso es una cara? (revela .35)', 370, t => dirTechoSK(null, t, { vista: 'boveda', revela: .35, resp: 0 })],
        ['techo: la bóveda, despierta (luna, abre 1)', 380, t => dirTechoSK(null, t, { vista: 'boveda', luz: 'luna', revela: 1, abre: 1 })],
        ['techo: la bóveda sin ella (vacia)', 390, t => dirTechoSK(null, t, { vista: 'boveda', luz: 'luna', vacia: true })],
        ['lunas: negro', L.lunas + .5, t => dirLunasSK(t, { ...dirEstadoSK(t), penumbra: 0 })],
        ['lunas: una rendija', L.lunas + .9, t => dirLunasSK(t, { ...dirEstadoSK(t), penumbra: .03 })],
        ['lunas: la otra', L.lunas + 1.5, t => dirLunasSK(t, { ...dirEstadoSK(t), penumbra: .05 })],
        ['lunas: abiertas', L.lunas + 3.1, t => dirLunasSK(t, dirEstadoSK(t))],
        ['lunas: mira abajo a la derecha, pup 0, ceño', L.lunas + 3.1, t => dirLunasSK(t, { abre: .8, mira: [.9, .9], pup: 0, cenyo: .7 })],
        ['posada: de frente y vuelta (giro π: solo la cabeza)', 382, noche(FR, t => { dirPosadaSK(put, t, -2000, 0, 9000, { abre: 1 }); dirPosadaSK(put, t, 2000, 0, 9000, { abre: 1, giro: PI }); })],
        ['posada: 3/4, y ladeando la cabeza', 382, noche(FR, t => { dirPosadaSK(put, t, -2000, 0, 9000, { abre: 1, vista: .75 }); dirPosadaSK(put, t, 2000, 0, 9000, { abre: 1, ladea: .5 }); })],
        ['posada: se duerme (hunde .5 → 1)', N.luna2, noche(FR, t => { dirPosadaSK(put, t, -2000, 0, 9000, { abre: [0, .5], hunde: .5, pen: .5 }); dirPosadaSK(put, t, 2000, 0, 9000, { luz: 'ambar', abre: 0, hunde: 1, pen: 0 }); }, '#1a1016', '#4a2c22')],
        ['vuela: de frente, alas arriba', 388, noche(VU, t => { dirVuelaSK(put, t, 0, 0, 9000, { fase: 0 }); })],
        ['vuela: de frente, alas abajo', 388, noche(VU, t => { dirVuelaSK(put, t, 0, 600, 9000, { fase: .45 }); })],
        ['vuela: tres cuartos', 388, noche(VU, t => { dirVuelaSK(put, t, 0, 0, 9000, { vista: 'tresc', fase: .3, dir: -1 }); })],
        ['vuela: de perfil', 388, noche(VU, t => { dirVuelaSK(put, t, 1400, -200, 9000, { vista: 'perfil', fase: .1 }); })],
        ['vuela: por encima (planea)', 388, noche(VU, t => { dirVuelaSK(put, t, 0, -400, 9000, { vista: 'arriba', planea: true }); })],
        ['vuela: desde abajo (planea)', 388, noche(VU, t => { dirVuelaSK(put, t, 0, 600, 9000, { vista: 'abajo', planea: true }); })],
        ['sombra: pasa por la calle', L.sombra + .8, calle(t => { dirSombraSK(put, t, -300, 5200, { rumbo: .4 }); skiSK(put, t, 260, 1700, { ...skiEstadoSK(t), anim: 'reposo', luz: { col: [120, 150, 230], a: .3, modo: 'screen' } }); })],
        ['pluma: cae girando (cinco momentos) junto a SKI', L.pluma + 1, noche({ x: 0, y: -330, z: 0, zoom: 1.5, tx: 0, ty: 0 }, t => { for (const u of [0, .2, .42, .66]) dirPlumaCaeSK(put, 3 * u, -620 + 700 * u, 0, 1900, { t0: 0, dur: 3, desde: 760, deriva: 0, sombra: false }); dirPlumaCaeSK(put, 9, 480, 0, 1800, { t0: 0 }); skiSK(put, t, 60, 1700, { ...skiEstadoSK(t), anim: 'reposo' }); })],
        ['garras: vienen (+.35)', L.garras + .35, t => dirGarrasSK(t)], ['garras: vienen (+.7)', L.garras + .7, t => dirGarrasSK(t)], ['garras: vienen (+.95)', L.garras + .98, t => dirGarrasSK(t)],
        ['pico: clac (0 s)', N.contraluz + .05, t => dirPicoSK(t)], ['pico: el éter se derrama (1,5 s)', N.contraluz + 1.5, t => dirPicoSK(t)], ['pico: (2,9 s)', N.contraluz + 2.9, t => dirPicoSK(t)], ['pico: vuelve (3,9 s)', N.contraluz + 3.9, t => dirPicoSK(t)], ['pico: se cierra (4,55 s)', N.contraluz + 4.55, t => dirPicoSK(t)],
        ['dos: ella ladea la cabeza porque no lo oye', N.ladea + 1, noche(dirEncSK('dos', P0), t => { ski(dirTieneSK(put, t, ...P0, { ...dirEstadoSK(t), abre: 1, mira: [.35, 0] }), t); })],
        ['dos: cerca', N.ladea + 1, noche(dirEncSK('cerca', P0), t => { ski(dirTieneSK(put, t, ...P0, { abre: 1 }), t); })],
        ['garra: cuelga (ancla = el tobillo)', N.muda1, noche(dirEncSK('cuelga', P0), t => { const G = dirGarraSK(put, t, ...P0); ski(G, t); put(G.pie[2] - 9, () => { const [x, y] = toPx(PJ(G.pie[0], -G.pie[1], G.pie[2])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#ff3b6b'; ctx.fillRect(x - 9, y - 1, 18, 2); ctx.fillRect(x - 1, y - 9, 2, 18); ctx.restore(); }); })],
        ['garra: afloja (1)', N.suelta + .5, noche(dirEncSK('garra', P0), t => { dirGarraSK(put, t, ...P0, { afloja: 1 }); })],
        ['duerme: una luna', N.luna1 + 1.6, t => dirDuermeSK(t)], ['duerme: vuelve a ser techo', N.luna2 + 3.4, t => dirDuermeSK(t)],
      ].filter(q => !filtro || q[0].includes(filtro));
      const cols = filtro ? 1 : 3, tw = filtro ? 1280 : 640, th = tw * 9 / 16, S = mk(cols * tw, Math.ceil(T.length / cols) * (th + 18)), g = S.getContext('2d'), ms = []; g.fillStyle = '#0b0b10'; g.fillRect(0, 0, S.width, S.height); g.font = '12px sans-serif';
      T.forEach(([r, t, f], i) => { window.__prueba = f; const m = () => { const a = performance.now(); try { window.__seek(t, 0); } catch (e) { ms.push('FALLA ' + r + ': ' + e.message); } ctx.getImageData(0, 0, 1, 1); return performance.now() - a; }; const a = m(); m(); const c = m(), x = i % cols * tw, y = Math.floor(i / cols) * (th + 18); g.drawImage(cv, x, y + 18, tw, th); g.fillStyle = '#cfd6ea'; g.fillText(`${r} · ${a.toFixed(0)} → ${c.toFixed(1)} ms`, x + 6, y + 13); ms.push(`${a.toFixed(0).padStart(5)} → ${c.toFixed(1).padStart(5)} ms  ${r}`); });
      window.__prueba = null; return { url: S.toDataURL('image/png'), ms };
    }, filtro);
    const f = path.join(out, filtro ? `directora_${filtro}.png` : 'hoja_directora.png'); fs.writeFileSync(f, Buffer.from(R.url.split(',')[1], 'base64')); console.log(R.ms.join('\n')); console.log(f, '· errores:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

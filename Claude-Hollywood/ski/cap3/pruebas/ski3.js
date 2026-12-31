/* SKI · capítulo 3 · hoja de SKI (agente K2, ../src/ski.js): la Ganga, las manos y las animaciones nuevas.
   uso: SK_TAG=k2 node pruebas/ski3.js   → pruebas/out/hoja_ski3.png
   Arriba, cuadro a cuadro (×4, sobre gris): cada fila una animación u opción, con su rótulo. Abajo, planos en el desierto con skiSK. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 420000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const url = await p.evaluate(() => {
    const G = 'ganga', F = (vista, anim, n, o = {}) => Array.from({ length: n }, (_, i) => ({ vista, anim, i, ...o }));
    const filas = [
      ['tres4 reposo: normal · ganga doblez 0 / .5 / 1 · lazo 0, 1/3, 2/3 · ninguna (con vaina) · manoD · indiceD · hombro', [
        { vista: 'tres4', anim: 'reposo', i: 0 }, { vista: 'tres4', anim: 'reposo', i: 0, espada: G }, { vista: 'tres4', anim: 'reposo', i: 0, espada: G, doblez: .5 }, { vista: 'tres4', anim: 'reposo', i: 0, espada: G, doblez: 1 },
        { vista: 'tres4', anim: 'reposo', i: 0, espada: G, lazo: 1 / 3 }, { vista: 'tres4', anim: 'reposo', i: 0, espada: G, lazo: 2 / 3 }, { vista: 'tres4', anim: 'reposo', i: 0, espada: 'ninguna' },
        { vista: 'tres4', anim: 'reposo', i: 0, espada: G, manoD: 1 }, { vista: 'tres4', anim: 'reposo', i: 0, espada: G, indiceD: 1 }, { vista: 'tres4', anim: 'reposo', i: 0, espada: G, hombro: 1 }]],
      ['rodarDuna (8, croqueta: frente → lado → espalda → lado)', F('tres4', 'rodarDuna', 8, { espada: G })],
      ['enderezar (6: doblez .8 → 0) · alzar (5)', [...F('tres4', 'enderezar', 6, { espada: G, doblez0: .8 }), ...F('tres4', 'alzar', 5, { espada: G })]],
      ['colgar (6; SKI.ANCLA.colgar) · arrastrado (4; boca abajo por la arena)', [...F('tres4', 'colgar', 6, { espada: G }), ...F('tres4', 'arrastrado', 4, { espada: G })]],
      ['alHombro tres4 (la Ganga al hombro, andando) · alHombro lado', [...F('tres4', 'alHombro', 6, { espada: G }), ...F('lado', 'alHombro', 4, { espada: G })]],
      ['combate con la Ganga: tajo, estocada, golpe, guardia, esquiva (tres4) · frente reposo · espalda', [...['tajo', 'estocada', 'golpe', 'guardia', 'esquiva'].map(a => ({ vista: 'tres4', anim: a, i: 1, espada: G })),
        { vista: 'frente', anim: 'reposo', i: 0, espada: G }, { vista: 'frente', anim: 'reposo', i: 0, espada: G, manoD: 1 }, { vista: 'espalda', anim: 'reposo', i: 0, espada: G }, { vista: 'lado', anim: 'andar', i: 1, espada: G }]],
    ];
    const z = 4, cw = 84 * z, ch = 80 * z + 4, S = document.createElement('canvas'), cols = 11;
    S.width = cols * cw; S.height = filas.length * (ch + 22) + 2 * 380 + 10; const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
    g.fillStyle = '#16151b'; g.fillRect(0, 0, S.width, S.height); g.font = '15px monospace';
    filas.forEach(([rot, L], r) => { const y = r * (ch + 22); g.fillStyle = '#ddd'; g.fillText(rot, 6, y + 16);
      L.forEach((f, i) => { const x = i * cw; g.fillStyle = (i % 2) ? '#5a5862' : '#625f6b'; g.fillRect(x, y + 22, cw, ch); let c;
        try { c = elencoCanvas('ski', f); } catch (e) { g.fillStyle = '#f44'; g.fillText('ERROR ' + e.message, x + 4, y + 60); console.error(JSON.stringify(f) + ' ' + e.message); return; }
        g.drawImage(c, x + (cw - c.width * z) / 2, y + 22 + ch - c.height * z, c.width * z, c.height * z); g.fillStyle = '#bbb'; g.font = '11px monospace'; g.fillText(`${f.vista[0]} ${f.anim} ${f.i}`, x + 4, y + 36); g.font = '15px monospace'; }); });
    /* planos en el desierto: skiSK con opciones, la utilería */
    const des = (enc, f) => t => { camSet(cEnc(...enc)); desiertoAsomaSK(put, t, { post: false, items: (put_, tt) => f(put_, tt) }); };
    const luz = { col: [255, 226, 170], a: .3, modo: 'screen' };
    const P = [
      ['skiSK: anda con la Ganga al hombro; la vaina vacía', 1.0, des([0, 600, 1.6, -60, 160], (put_, t) => { skiSK(put_, t, -40 + t * 60, 600, { anim: 'alHombro', espada: G, luz, parches: ['pecho', 'brazo'] }); skiSK(put_, t, 170, 640, { anim: 'reposo', espada: 'ninguna', expr: 'sarcasmo', luz }); })],
      ['rodarDuna por la ladera (rot) + espadaViejaSK volando', .5, des([0, 700, 1.3, -100, 200], (put_, t) => { skiSK(put_, t, -120, 700, { anim: 'rodarDuna', espada: 'ninguna', rot: -.25, luz }); espadaViejaSK(put_, t, 0, 0, 700, { desde: [-180, 60, 700], hasta: [200, 700], t0: 0, dur: 1.4, estela: true }); })],
      ['colgar: R.mano y R.punta marcados (rojo)', .5, des([0, 600, 1.6, -120, 120], (put_, t) => { const R = skiSK(put_, t, 0, 600, { anim: 'colgar', espada: G, y: 120, luz }); put_(500, () => { for (const [q, c] of [[R.mano, '#f22'], [R.punta, '#2f2']]) { if (!q) continue; const [px, py] = toPx(PJ(q[0], -q[1], q[2])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = c; ctx.fillRect(px - 4, py - 4, 8, 8); ctx.restore(); T0(); } }); })],
      ['enderezar (una vez) y empuñaduraSK', 1.0, des([0, 600, 1.6, -60, 160], (put_, t) => { skiSK(put_, t, -60, 600, { anim: 'enderezar', espada: G, doblez0: .8, luz }); empunaduraSK(put_, t, 120, 620, {}); })],
      ['arrastrado por la arena', .6, des([0, 600, 1.6, -40, 200], (put_, t) => { skiSK(put_, t, 0, 600, { anim: 'arrastrado', espada: G, luz }); })],
      ['esquiva con la Ganga doblada (doblez .6) y el lazo al viento', .4, des([0, 600, 1.6, -60, 160], (put_, t) => { skiSK(put_, t, 0, 600, { anim: 'esquiva', espada: G, doblez: .6, luz }); })],
    ];
    const y0 = filas.length * (ch + 22) + 10;
    P.forEach(([rot, t, f], i) => { window.__prueba = f; window.__seek(t, 2); const x = (i % 3) * 640, y = y0 + Math.floor(i / 3) * 380; g.drawImage(document.getElementById('cv'), x, y + 20, 640, 360); g.fillStyle = '#ddd'; g.font = '13px monospace'; g.fillText(rot, x + 4, y + 14); });
    window.__prueba = null; return S.toDataURL('image/png'); });
  fs.writeFileSync(path.join(__dirname, 'out', 'hoja_ski3.png'), Buffer.from(url.split(',')[1], 'base64')); console.log('→ hoja_ski3.png');
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  await b.close();
})();

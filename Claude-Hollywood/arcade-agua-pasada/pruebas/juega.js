/* Juega solo N minutos (node pruebas/juega.js 4): persigue a la gota más cercana, pega, salta si avisan y pide ayuda.
   Cada 10 s imprime oleada, puntos, monedas, golpes recibidos y lo que cuesta dibujar un cuadro. Sirve para la dificultad. */
const { chromium } = require('playwright');
const MIN = +process.argv[2] || 4;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message + ' ' + (e.stack||'').split('\n').slice(0,4).join(' | ')));
  await p.goto('file://' + require('path').resolve(__dirname, '../dist/agua-pasada-arcade.html'));
  await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
  await p.evaluate(() => window.__step(1, '', 'start'));
  const res = [];
  for (let blk = 0; blk < MIN * 6; blk++) {   // bloques de 10 s
    const r = await p.evaluate(() => {
      const st = { recibe: 0, ticks: 0, draw: [] };
      for (let i = 0; i < 600; i++) {
        const R = G.R, gs = gotaVivas().filter(g => gotaPeleable(g) || g.st === 'frozen');
        let held = [], press = [];
        if (G.phase === 'continue' || G.phase === 'over' || G.phase === 'title') { if (i % 20 === 0) press.push('atk'); }
        else if (G.phase === 'play' && gs.length) {
          let g = gs[0], best = 1e9; for (const o of gs) { const d = Math.abs(o.x - R.x) + 2 * Math.abs(o.z - R.z); if (d < best) { best = d; g = o; } }
          const dx = g.x - R.x, dz = g.z - R.z, peligro = gs.some(o => (o.st === 'warn' || o.st === 'slam') && Math.abs(o.x - R.x) < 170);
          const cerca = gs.filter(o => Math.abs(o.x - R.x) < 90 && Math.abs(o.z - R.z) < 30).length;
          if (peligro && G.rng() < .08) press.push('jump');
          else if (cerca >= 3 && G.rng() < .05) press.push('spc');
          else if (G.meter >= 100 && G.rng() < .01) press.push('ayuB');
          else if (G.meter >= 50 && G.meter < 100 && G.rng() < .005) press.push('ayuT');
          if (Math.abs(dz) > 10) held.push(dz > 0 ? 'U' : 'D');
          if (Math.abs(dx) > 55) held.push(dx > 0 ? 'R' : 'L'); else if (i % 7 === 0) { if (Math.sign(dx) !== R.face) held.push(dx > 0 ? 'R' : 'L'); press.push('atk'); }
        }
        const hp0 = G.R.hp; window.__stepRaw(held, press); if (G.R.hp < hp0) st.recibe++;
        if (i % 60 === 0) { const t0 = performance.now(); drawFrame(); ctx.getImageData(0, 0, 1, 1); st.draw.push(performance.now() - t0); }
      }
      return { ...st, wave: G.wave, score: G.score, creditos: G.creditos, phase: G.phase, gotas: gotaVivas().length, comboMax: G.combo.max, hp: G.R.hp };
    });
    res.push(r);
    if (blk % 6 === 5) require('fs').mkdirSync('capturas', { recursive: true }); await p.screenshot({ path: `capturas/juego_${String(blk).padStart(2, '0')}.png` });
  }
  for (const r of res) console.log(`ola ${r.wave + 1} pts ${r.score} cred ${r.creditos} fase ${r.phase} gotas ${r.gotas} recibe ${r.recibe} hp ${r.hp} comboMax ${r.comboMax} dibujo ms ${(r.draw.reduce((a, b) => a + b, 0) / r.draw.length).toFixed(1)}`);
  console.log('ERRORES:', errs.length ? errs.join('\n') : 'ninguno'); await b.close();
})();

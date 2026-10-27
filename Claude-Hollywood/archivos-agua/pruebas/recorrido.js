/* El bot juega la partida entera desde la portada, como un jugador: anda de zona en zona por los bordes y las puertas
   (sin teletransportarse), habla, pelea, recoge los patitos y los recortes y cierra los cinco expedientes.
   node pruebas/recorrido.js [carpeta de capturas]  → imprime cada paso, los errores y el tiempo de juego. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const OUT = process.argv[2] || 'capturas'; fs.mkdirSync(OUT, { recursive: true });
/* el piloto vive dentro de la página: un paso de simulación por llamada a __stepRaw */
const PILOTO = `
window.P = {
  n: 0,
  paso(held = [], press = []) { __stepRaw(held, press); this.n++; if (this.n % 30 === 0) drawFrame(); },
  dialogos(max = 4000) { let i = 0; while ((enDialogo() || G.fade) && i++ < max) this.paso([], i % 5 === 0 && enDialogo() ? ['act'] : []); },
  irA(x, z, max = 6000) { for (let i = 0; i < max; i++) { this.dialogos(); if (G.enc || gotaVivas().length) this.pelear(); const R = G.R, dx = x - R.x, dz = (z ?? R.z) - R.z;
      if (Math.abs(dx) < 18 && Math.abs(dz) < 12) return true; const h = []; if (Math.abs(dx) >= 18) h.push(dx > 0 ? 'R' : 'L'); if (Math.abs(dz) >= 12) h.push(dz > 0 ? 'U' : 'D'); this.paso(h); } return false; },
  usar(txt, max = 600) { const ok = l => txt.split('|').some(t => l.includes(t)), o = cosasZona().find(c => ok(c.label)); if (o) this.irA(o.x, o.z); for (let i = 0; i < max; i++) { this.dialogos(); const c = G.cerca; if (c && ok(c.label)) { this.paso([], ['act']); this.paso(); return true; } this.paso(); } throw new Error('no encuentro: ' + txt + ' en ' + G.zona + ' (cerca: ' + (G.cerca && G.cerca.label) + ')'); },
  hablarEn(x, z, txt) { this.irA(x, z); return this.usar(txt); },
  caidas: 0,
  pelear(max = 8000) { let i = 0; while ((G.enc || gotaVivas().length || G.spawnQ.length) && i++ < max) { if (enDialogo() || G.fade) { this.dialogos(); continue; }
      /* a por la más cercana; si solo quedan charcos que miran, se acerca a ellos para que salten */
      const R = G.R, vivas = gotaVivas(), pel = vivas.filter(g => gotaPeleable(g)), gs = pel.length ? pel : vivas.filter(g => g.st === 'puddle'); const h = [], p = [];
      if (gs.length) { let g = gs[0], b = 1e9; for (const o of gs) { const d = Math.abs(o.x - R.x) + 2 * Math.abs(o.z - R.z); if (d < b) { b = d; g = o; } }
        const dx = g.x - R.x, dz = g.z - R.z, alto = g.y > 60, peligro = pel.some(o => (o.st === 'warn' || o.st === 'slam') && Math.abs(o.x - R.x) < 170);
        if (peligro && !alto && i % 3 === 0) p.push('jump'); if (Math.abs(dz) > 10) h.push(dz > 0 ? 'U' : 'D');
        /* el nubarrón, en lo alto: debajo, mirando hacia él, salto y patada */
        if (Math.abs(dx) > (alto ? 40 : 55)) h.push(dx > 0 ? 'R' : 'L');
        else if (alto) { if (R.st === 'idle' || R.st === 'walk') { if (Math.sign(dx) !== R.face && Math.abs(dx) > 4) h.push(dx > 0 ? 'R' : 'L'); else p.push('jump'); } else if (R.st === 'jump' && R.y > 40) p.push('atk'); }
        else if (i % 7 === 0 && g.st !== 'puddle') { if (Math.sign(dx) !== R.face) h.push(dx > 0 ? 'R' : 'L'); p.push('atk'); } }
      this.paso(h, p); } this.dialogos(); },
  /* las rutas entre zonas: por los bordes (de lado) y por las puertas */
  mapa: { ribera: { plaza: 'der' }, plaza: { ribera: 'izq', calle: 'der' }, calle: { plaza: 'izq', parque: 'der', molienda: ['puerta', CA.END - 230, 600, 'MOLIENDA'] },
    parque: { calle: 'izq', playa: 'der', cuartel: ['puerta', 3420, 640, 'ESTANQUE|CUARTEL'], reserva: ['puerta', 6600, 470, 'INVERNADERO'] }, playa: { parque: 'izq' },
    molienda: { calle: 'izq' }, cuartel: { parque: ['puerta', -440, 600, 'SUBIR'] }, reserva: { parque: 'abajo' } },
  ruta(a, b) { const prev = { [a]: null }, q = [a]; while (q.length) { const z = q.shift(); if (z === b) break; for (const n in this.mapa[z]) if (!(n in prev)) { prev[n] = z; q.push(n); } }
    const r = []; for (let z = b; z !== a; z = prev[z]) r.unshift(z); return r; },
  irZona(dest, n = 0) { for (const z of this.ruta(G.zona, dest)) { const how = this.mapa[G.zona][z], Z = ZN(); if (!how) return n < 3 ? this.irZona(dest, n + 1) : null;
      if (how === 'izq') { this.irA(Z.x0, null); for (let i = 0; i < 90 && G.zona !== z; i++) this.paso(['L']); }
      else if (how === 'der') { this.irA(Z.x1, null); for (let i = 0; i < 90 && G.zona !== z; i++) this.paso(['R']); }
      else if (how === 'abajo') { this.irA(G.R.x, Z.z0); for (let i = 0; i < 90 && G.zona !== z; i++) this.paso(['D']); }
      else { this.irA(how[1], how[2]); this.usar(how[3]); for (let i = 0; i < 60 && G.zona !== z; i++) this.paso(); }
      this.dialogos(); if (G.zona !== z) { if (n < 3) return this.irZona(dest, n + 1); throw new Error('no llego a ' + z + ' desde ' + G.zona); } } },
};`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/archivos-agua.html')); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 });
  await p.evaluate(() => { try { localStorage.clear(); } catch (e) { } });
  await p.addScriptTag({ content: PILOTO });
  const ev = async (tag, f) => { const t0 = Date.now(); try { await p.evaluate(f); } catch (e) { errs.push(tag + ': ' + e.message.split('\n')[0]); }
    await p.evaluate(() => drawFrame()); await p.screenshot({ path: `${OUT}/${tag}.png` }); const g = await p.evaluate(() => __game());
    console.log(`${tag.padEnd(22)} ${g.zona.padEnd(9)} ${Object.values(g.casos).map(c => c[0]).join('')} hp ${g.R.hp} caídas ${g.caidas} · ${g.obj[1]} (${((Date.now() - t0) / 1000).toFixed(0)} s)`); };
  await ev('00_portada', () => { P.paso(); });
  await ev('01_intro', () => { P.paso([], ['act']); P.dialogos(); });
  await ev('02_botella', () => { P.hablarEn(3300, 640, 'BOTELLA'); P.dialogos(); });
  await ev('03_cuartel_rosa', () => { P.usar('BUCEAR'); P.dialogos(); });
  await ev('04_tetera_gabardina', () => { P.hablarEn(420, 600, 'TETERA'); P.dialogos(); });
  await ev('05_entreno', () => { P.pelear(); P.dialogos(); });
  await ev('06_a_la_plaza', () => { P.irZona('plaza'); });
  await ev('07_severino', () => { P.hablarEn(200, 700, 'SEVERINO'); P.dialogos(); });
  await ev('08_fuente_pelea', () => { P.pelear(); });
  await ev('09_llave', () => { P.hablarEn(-40, 640, 'LLAVE'); P.dialogos(); });
  await ev('10_ribera_patito', () => { P.irZona('ribera'); P.hablarEn(-1950, 900, 'PATITO'); P.dialogos(); });
  await ev('11_molienda', () => { P.irZona('molienda'); P.dialogos(); });
  await ev('12_patito_molienda', () => { P.hablarEn(-150, 600, 'PATITO'); P.dialogos(); });
  await ev('13_valeria_goteras', () => { P.hablarEn(340, 600, 'VALERIA'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('14_valeria_cafe', () => { P.hablarEn(340, 600, 'VALERIA'); P.dialogos(); });
  await ev('15_playa_patito', () => { P.irZona('playa'); P.hablarEn(1750, 980, 'PATITO'); P.dialogos(); });
  await ev('16_estanque_patitos', () => { P.irZona('parque'); P.hablarEn(3000, 640, 'PATITOS'); P.dialogos(); });
  await ev('17_tetera_migas', () => { P.irZona('cuartel'); P.hablarEn(420, 600, 'TETERA'); P.dialogos(); });
  await ev('18_rosa_crecida', () => { P.hablarEn(-150, 740, 'ROSA'); P.dialogos(); });
  await ev('19_crecida', () => { P.irZona('ribera'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('20_final', () => { P.irZona('cuartel'); P.hablarEn(-150, 740, 'ROSA'); P.dialogos(); for (let i = 0; i < 120; i++) P.paso(); });
  await ev('21_creditos', () => { for (let i = 0; i < 240; i++) P.paso(); });
  console.log('pasos de juego:', await p.evaluate(() => P.n), '≈', Math.round(await p.evaluate(() => P.n) / 60), 's');
  console.log('ERRORES:', errs.length ? errs.join('\n') : 'ninguno'); await b.close();
})();

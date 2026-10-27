/* El bot juega la partida entera desde la portada, como un jugador: anda de zona en zona por los bordes y las puertas
   (y, cuando ya las conoce, por las alcantarillas del mapa), habla, ve las cinemáticas, pelea con los cinco jefes
   (si cae, vuelve y lo intenta otra vez), recoge los patitos y cierra los seis expedientes.
   node pruebas/recorrido.js [carpeta de capturas]  → imprime cada paso, los errores y el tiempo de juego. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const OUT = process.argv[2] || 'capturas'; fs.mkdirSync(OUT, { recursive: true });
const PILOTO = require('./piloto.js');

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/archivos-agua.html')); await p.waitForFunction(() => window.__ready, null, { timeout: 240000 });
  await p.evaluate(() => { try { localStorage.clear(); } catch (e) { } });
  await p.addScriptTag({ content: PILOTO });
  const ev = async (tag, f) => { const t0 = Date.now(); try { await p.evaluate(f); } catch (e) { errs.push(tag + ': ' + e.message.split('\n')[0]); }
    await p.evaluate(() => drawFrame()); await p.screenshot({ path: `${OUT}/${tag}.png` }); const g = await p.evaluate(() => __game());
    console.log(`${tag.padEnd(22)} ${g.zona.padEnd(9)} ${Object.values(g.casos).map(c => c[0]).join('')} hp ${g.R.hp} caídas ${g.caidas} · ${g.obj[1]} (${((Date.now() - t0) / 1000).toFixed(0)} s)`); };
  /* un jefe (o una pelea con reintento): si Ramiro cae, despierta en el cuartel; se vuelve por las alcantarillas y se repite */
  await p.evaluate(() => { P.hasta = (ok, intento, max = 5) => { for (let k = 0; k < max && !ok(); k++) { if (!G.enc && !gotaVivas().length) intento(k); P.pelear(); P.dialogos(); } if (!ok()) throw new Error('no lo consigo tras ' + max + ' intentos'); }; });
  await ev('00_portada', () => { P.paso(); });
  await ev('01_intro', () => { P.paso([], ['act']); P.dialogos(); });
  await ev('02_botella', () => { P.hablarEn(3300, 640, 'BOTELLA'); P.dialogos(); });
  await ev('03_cuartel_rosa', () => { P.usar('ESTANQUE|BUCEAR'); P.dialogos(); });
  await ev('04_tetera_equipo', () => { P.hablarEn(420, 600, 'TETERA'); P.dialogos(); });
  await ev('05_entreno_mapa', () => { P.pelear(); P.dialogos(); });
  await ev('06_a_la_plaza', () => { P.irZona('plaza'); });
  await ev('07_severino_fuente', () => { P.hablarEn(200, 700, 'SEVERINO'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('08_leon', () => { P.pelear(); P.dialogos(); P.hasta(() => PRG.f.leon, () => { P.viajar('plaza'); P.usar('FUENTE'); P.dialogos(); }); });
  await ev('09_llave', () => { P.hablarEn(-40, 640, 'LLAVE'); P.dialogos(); });
  await ev('10_ribera_patito', () => { P.irZona('ribera'); P.hablarEn(-1950, 900, 'PATITO'); P.dialogos(); });
  await ev('11_molienda', () => { P.irZona('molienda'); P.dialogos(); P.hablarEn(-150, 600, 'PATITO'); P.dialogos(); });
  await ev('12_goteras', () => { P.hablarEn(340, 600, 'VALERIA'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('13_vaporetta', () => { P.pelear(); P.dialogos(); P.hasta(() => PRG.f.vapor, () => { P.viajar('molienda'); P.hablarEn(340, 600, 'VALERIA'); P.dialogos(); }); });
  await ev('14_valeria_cafe', () => { P.hablarEn(340, 600, 'VALERIA'); P.dialogos(); });
  await ev('15_playa_olga', () => { P.irZona('playa'); P.hablarEn(1750, 900, 'PATITO'); P.dialogos(); P.pelear(); P.dialogos(); P.hasta(() => PRG.f.olga, () => { P.viajar('playa'); P.hablarEn(1750, 900, 'PATITO'); P.dialogos(); }); });
  await ev('16_playa_patito', () => { P.hablarEn(1750, 900, 'PATITO'); P.dialogos(); });
  await ev('17_estanque_patitos', () => { P.viajar('parque'); P.hablarEn(3000, 640, 'PATITOS'); P.dialogos(); });
  await ev('18_tetera_migas', () => { P.viajar('cuartel'); P.hablarEn(420, 600, 'TETERA'); P.dialogos(); });
  await ev('19_rosa_hidrante', () => { P.hablarEn(-150, 740, 'ROSA'); P.dialogos(); });
  await ev('20_hidrante', () => { P.viajar('calle'); P.hasta(() => PRG.f.hidrante, () => { P.viajar('calle'); P.hablarEn(7300, 600, 'IVÁN'); P.dialogos(); }); });
  await ev('21_rosa_crecida', () => { P.viajar('cuartel'); P.hablarEn(-150, 740, 'ROSA'); P.dialogos(); });
  await ev('22_crecida_rey', () => { P.viajar('ribera'); P.dialogos(); P.pelear(); P.dialogos(); P.hasta(() => PRG.f.crecida, () => { if (G.zona === 'ribera') P.viajar('plaza'); P.viajar('ribera'); P.dialogos(); }); });
  await ev('23_final', () => { P.viajar('cuartel'); P.hablarEn(-150, 740, 'ROSA'); P.dialogos(); for (let i = 0; i < 120; i++) P.paso(); });
  await ev('24_creditos', () => { for (let i = 0; i < 240; i++) P.paso(); });
  console.log('pasos de juego:', await p.evaluate(() => P.n), '≈', Math.round(await p.evaluate(() => P.n) / 60), 's');
  console.log('ERRORES:', errs.length ? errs.join('\n') : 'ninguno'); await b.close();
})();

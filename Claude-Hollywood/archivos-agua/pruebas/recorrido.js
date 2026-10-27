/* El bot juega la partida entera desde la portada, como un jugador: anda de zona en zona por los bordes y las puertas
   (y, cuando ya las conoce, por las alcantarillas del mapa), habla, ve las cinemáticas, duerme en el estanque para pasar
   de un expediente al siguiente (con su mañana), pelea con los siete jefes de la historia (si cae, vuelve y lo intenta
   otra vez), cierra los ocho expedientes y, en el modo libre, busca y vence a los tres jefes secretos.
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
  const dia = id => `P.viajar('parque'); P.usar('DORMIR'); P.dialogos(); if (casoHoy() !== '${id}') throw new Error('no ha empezado el ${id}');`;
  await ev('06_dia_002', new Function(dia('002')));
  await ev('07_severino_fuente', () => { P.viajar('plaza'); P.hablarEn(200, 700, 'SEVERINO'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('08_leon', () => { P.pelear(); P.dialogos(); P.hasta(() => PRG.f.leon, () => { P.viajar('plaza'); P.usar('FUENTE'); P.dialogos(); }); });
  await ev('09_llave', () => { P.hablarEn(-40, 640, 'LLAVE'); P.dialogos(); });
  await ev('10_dia_003', new Function(dia('003')));
  await ev('11_ribera_patito', () => { P.viajar('ribera'); P.hablarEn(-1950, 900, 'PATITO'); P.dialogos(); });
  await ev('12_molienda_patito', () => { P.viajar('molienda'); P.dialogos(); P.hablarEn(-150, 600, 'PATITO'); P.dialogos(); });
  await ev('13_playa_olga', () => { P.viajar('playa'); P.hablarEn(1750, 900, 'PATITO'); P.dialogos(); P.pelear(); P.dialogos(); P.hasta(() => PRG.f.olga, () => { P.viajar('playa'); P.hablarEn(1750, 900, 'PATITO'); P.dialogos(); }); });
  await ev('14_playa_patito', () => { P.hablarEn(1750, 900, 'PATITO'); P.dialogos(); });
  await ev('15_estanque_patitos', () => { P.viajar('parque'); P.hablarEn(3000, 640, 'PATITOS'); P.dialogos(); });
  await ev('16_dia_004', new Function(dia('004')));
  await ev('17_goteras', () => { P.viajar('molienda'); P.hablarEn(340, 600, 'VALERIA'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('18_vaporetta', () => { P.pelear(); P.dialogos(); P.hasta(() => PRG.f.vapor, () => { P.viajar('molienda'); P.hablarEn(340, 600, 'VALERIA'); P.dialogos(); }); });
  await ev('19_valeria_cafe', () => { P.hablarEn(340, 600, 'VALERIA'); P.dialogos(); });
  await ev('20_dia_005', new Function(dia('005')));
  await ev('21_riego', () => { P.viajar('parque'); P.irZona('reserva'); P.hablarEn(160, 560, 'HORTENSIA'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('22_regadera', () => { P.pelear(); P.dialogos(); P.hasta(() => PRG.f.regadera, () => { P.viajar('reserva'); P.hablarEn(160, 560, 'HORTENSIA'); P.dialogos(); }); });
  await ev('23_hortensia', () => { P.hablarEn(160, 560, 'HORTENSIA'); P.dialogos(); });
  await ev('24_dia_006', new Function(dia('006')));
  await ev('25_hidrante', () => { P.viajar('calle'); P.hasta(() => PRG.f.hidrante, () => { P.viajar('calle'); P.hablarEn(7300, 600, 'IVÁN'); P.dialogos(); }); });
  await ev('26_dia_007', new Function(dia('007')));
  await ev('27_telon', () => { P.viajar('plaza'); P.irZona('teatro'); P.hablarEn(-300, 1950, 'FERMÍN'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('28_tragedia', () => { P.pelear(); P.dialogos(); P.hasta(() => PRG.f.tragedia, () => { P.viajar('teatro'); P.hablarEn(-300, 1950, 'FERMÍN'); P.dialogos(); }); });
  await ev('29_fermin', () => { P.hablarEn(-300, 1950, 'FERMÍN'); P.dialogos(); });
  await ev('30_dia_008', new Function(dia('008')));
  await ev('31_crecida_rey', () => { P.viajar('ribera'); P.dialogos(); P.pelear(); P.dialogos(); P.hasta(() => PRG.f.crecida, () => { if (G.zona === 'ribera') P.viajar('plaza'); P.viajar('ribera'); P.dialogos(); }); });
  await ev('32_final', () => { P.viajar('cuartel'); P.hablarEn(-150, 740, 'ROSA'); P.dialogos(); for (let i = 0; i < 120; i++) P.paso(); });
  await ev('33_creditos', () => { for (let i = 0; i < 600; i++) P.paso(); });
  /* el modo libre: los tres jefes secretos */
  const secreto = (z, label, id) => `P.irZona('${z}'); P.dialogos(); P.usar('${label}'); P.dialogos(); P.pelear(); P.dialogos(); P.hasta(() => PRG.f.secretos['${id}'], () => { P.irZona('${z}'); P.usar('${label}'); P.dialogos(); });`;
  await ev('34_banyera', new Function(`P.viajar('ribera'); ${secreto('sotano', 'BAÑERA', 'banyera')}`));
  await ev('35_olla', new Function(`P.viajar('plaza'); ${secreto('cocina', 'OLLA', 'olla')}`));
  /* el episodio 1: Licencia para graznar */
  await ev('36_e1_prologo', () => { P.viajar('parque'); P.usar('DORMIR'); P.dialogos(); if (casoHoy() !== 'E1') throw new Error('no ha empezado el episodio'); });
  await ev('37_e1_calle', () => { P.viajar('calle'); P.usar('PERIÓDICO|BECARIOS'); P.dialogos(); P.pelear(); P.dialogos(); P.hasta(() => PRG.f.gFurgo, () => { P.viajar('calle'); P.usar('PERIÓDICO|BECARIOS'); P.dialogos(); }); });
  await ev('38_e1_muelle', () => { P.pelear(); P.dialogos(); P.hasta(() => PRG.f.gMuelle, () => { P.dialogos(); }); });
  await ev('39_e1_caja', () => { P.usar('CAJA'); P.dialogos(); for (let i = 0; i < 3000 && !G.cine && !G.qte; i++) { P.dialogos(); P.paso(['R']); } P.dialogos(); });
  await ev('40_e1_gelatina', () => { for (let i = 0; i < 400 && G.qte; i++) P.paso([], i % 4 === 0 ? ['atk'] : []); P.dialogos(); });
  await ev('41_e1_beige', () => { P.pelear(); P.dialogos(); P.pelear(); P.dialogos(); P.hasta(() => PRG.f.drbeige, () => { P.dialogos(); }); });
  await ev('42_e1_consola', () => { P.usar('PALANCA'); P.dialogos(); P.usar('BOTÓN'); P.dialogos(); for (let i = 0; i < 120; i++) P.paso(); if (!EPIS_HECHO('graznar')) throw new Error('el episodio no se cierra'); });
  /* el episodio 2: Frecuencia Medialuna (las tres piezas, el tejado, Doña Borrasca) y, después, la lavadora de la azotea */
  await ev('44_e2_prologo', () => { P.viajar('parque'); P.usar('DORMIR'); P.dialogos(); if (casoHoy() !== 'E2') throw new Error('no ha empezado el episodio 2'); });
  await ev('45_e2_lola', () => { P.viajar('hotel'); P.hablarEn(-170, 470, 'HABLAR CON LOLA'); P.dialogos(); });
  await ev('46_e2_cobre', () => { P.viajar('estudio'); P.hablarEn(200, 480, 'HABLAR CON TEO'); P.dialogos(); });
  await ev('47_e2_valvula', () => { P.viajar('molienda'); P.dialogos(); P.usar('VALERIA'); P.dialogos(); P.pelear(); P.dialogos(); P.hasta(() => piezasML().includes('valvula'), () => { P.viajar('molienda'); P.usar('VALERIA'); P.dialogos(); }); });
  await ev('48_e2_calle', () => { P.viajar('calle'); P.dialogos(); P.pelear(); P.dialogos(); });
  await ev('49_e2_varilla', () => { P.viajar('piso'); P.usar('FERMÍN'); P.dialogos(); });
  await ev('50_e2_tejado', () => { P.viajar('hotel'); P.hablarEn(-170, 470, 'HABLAR CON LOLA'); P.dialogos(); P.irZona('azotea'); P.dialogos(); P.pelear(); P.dialogos();
    P.hasta(() => EPIS_HECHO('medialuna'), () => { P.irZona('azotea'); P.dialogos(); }); P.dialogos(); });
  await ev('51_lavadora', new Function(`P.viajar('hotel'); ${secreto('azotea', 'LAVADORA', 'lavadora')}`));
  console.log('pasos de juego:', await p.evaluate(() => P.n), '≈', Math.round(await p.evaluate(() => P.n) / 60), 's');
  console.log('ERRORES:', errs.length ? errs.join('\n') : 'ninguno'); await b.close();
})();

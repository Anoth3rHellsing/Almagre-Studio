/* Bot de los verbos: coloca gotas a mano, ejecuta cada golpe y saca una captura de cada uno (node pruebas/verbos.js [carpeta]). */
const { chromium } = require('playwright');
const OUT = process.argv[2] || 'capturas'; require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message + ' ' + (e.stack||'').split('\n').slice(0,4).join(' | '))); p.on('console', m => { if (m.type() === 'error') errs.push(m.type()+' '+m.text()); });
  await p.goto('file://' + require('path').resolve(__dirname, '../dist/agua-pasada-arcade.html'));
  await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
  const S = (n, held = '', press = '') => p.evaluate(([n, h, pr]) => window.__step(n, h, pr), [n, held, press]);
  const snap = async (name) => { await p.screenshot({ path: `${OUT}/${name}.png` }); };
  const log = []; const L = async (tag) => { const g = await p.evaluate(() => window.__game()); log.push(tag + ' ' + JSON.stringify({ R: g.R, gotas: g.gotas, score: g.score, combo: g.combo.n, fx: g.fx })); return g; };
  const clear = () => p.evaluate(() => { for (const g of gotaVivas()) gotaSet(g, 'dead'); G.ents = G.ents.filter(e => e.st !== 'dead'); G.spawnQ = []; G.fx = []; G.R.x = -150; G.R.z = 575; G.R.face = 1; G.R.hp = 100; G.R.alive = true; ramSet(G.R, 'idle'); G.R.inv = 0; G.camX = -110; G.ayudas = []; G.hs = 0; G.R.atk = null; });
  await S(1, '', 'start'); await p.evaluate(() => { DEBUG.auto = false; DEBUG.calma = true; }); await S(10); await clear(); await S(2);
  // 1 combo de tres
  await p.evaluate(() => __spawn(GK.n, 55, 0)); await S(2);
  await S(1, '', 'atk'); await S(5); await snap('01_jab1'); await S(9, '', ''); await S(1, '', 'atk'); await S(5); await snap('02_jab2'); await S(9); await S(1, '', 'atk'); await S(8); await snap('03_upper'); await L('combo'); await S(20); await snap('04_upper_burst'); await L('combo-after');
  // 2 golpe flojo que parte en dos
  await clear(); await p.evaluate(() => { const id = __spawn(GK.n, 55, 0); const g = G.ents.find(e => e.id === id); g.hp = 4; }); await S(2); await S(1, '', 'atk'); await S(6); await snap('05_split'); await S(20); await snap('06_split_after'); await L('split');
  // 3 carrerilla
  await clear(); await p.evaluate(() => __spawn(GK.n, 260, 0)); await S(1, '', 'R'); await S(3); await S(1, 'R', 'R'); await S(10, 'R'); await S(1, 'R', 'atk'); await S(6, 'R'); await snap('07_dash'); await S(20); await snap('08_dash_after'); await L('dash');
  // 4 patada voladora
  await clear(); await p.evaluate(() => __spawn(GK.n, 120, 0)); await S(1, 'R', 'jump'); await S(6, 'R'); await S(1, 'R', 'atk'); await S(8, 'R'); await snap('09_airkick'); await S(25); await L('air');
  // 5 coz
  await clear(); await p.evaluate(() => __spawn(GK.n, -50, 0)); await S(1, 'L', 'atk'); await S(9); await snap('10_coz'); await S(20); await L('coz');
  // 6 giro contra un corro
  await clear(); await p.evaluate(() => { for (const [dx, dz] of [[70, 0], [-70, 0], [50, 30], [-50, -30], [60, -25]]) __spawn(GK.n, dx, dz); }); await S(1, '', 'spc'); await S(12); await snap('11_giro'); await S(30); await snap('12_giro_after'); await L('giro');
  // 7 agarre y bolera
  await clear(); await p.evaluate(() => { __spawn(GK.n, 40, 0); for (const dx of [200, 280, 360]) __spawn(GK.n, dx, 0); }); await S(10, 'R'); await snap('13_agarre'); await L('agarre'); await S(1, '', 'atk'); await S(14); await snap('14_bolera'); await S(30); await snap('15_strike'); await L('strike');
  // 8 la gota avisa y embiste
  await clear(); await p.evaluate(() => { DEBUG.calma = false; const id = __spawn(GK.n, 120, 0); const g = G.ents.find(e => e.id === id); g.cool = 0; }); await S(8); await snap('16_aviso'); await S(22); await snap('17_embiste'); await S(6); await snap('18_recibe'); await L('embiste');
  // 9 dos que embisten a la vez: salta y se funden
  await clear(); await p.evaluate(() => { for (const s of [-1, 1]) { const g = gotaNew(G.R.x + s * 120, G.R.z, GK.n); g.side = s; g.face = -s; gotaSet(g, 'warn', { face: -s }); } }); await S(18); await S(1, '', 'jump'); await S(10); await snap('19_funde'); await S(20); await snap('20_goton'); await L('funde');
  // 10 Gotón: pisotón y onda
  await clear(); await p.evaluate(() => { const id = __spawn(GK.g, 200, 0); const g = G.ents.find(e => e.id === id); g.cool = 0; }); await S(40); await snap('21_goton_salta'); await S(20); await snap('22_onda'); await S(10); await snap('23_onda2'); await L('onda');
  // 11 Témpano y cubito pateado
  await clear(); await p.evaluate(() => { DEBUG.calma = true; for (const dx of [80, 160, 240]) __spawn(GK.n, dx, (dx % 3) * 10); G.meter = 100; }); await S(1, '', 'ayuT'); await S(50); await snap('24_tempano'); await S(40); await snap('25_congeladas'); await S(10, 'R'); await S(1, '', 'atk'); await S(10); await snap('26_gool'); await L('tempano');
  // 12 Barón
  await clear(); await p.evaluate(() => { for (const dx of [-120, 60, 140, 220]) __spawn(GK.n, dx, 0); G.meter = 100; }); await S(1, '', 'ayuB'); await S(70); await snap('27_baron'); await S(50); await L('baron');
  // 13 continue y moneda
  await clear(); await p.evaluate(() => { DEBUG.calma = false; G.R.hp = 1; const id = __spawn(GK.n, 90, 0); G.ents.find(e => e.id === id).cool = 0; }); await S(200); await snap('28_continue'); await L('continue');
  await S(1, '', 'atk'); await S(70); await snap('29_moneda'); await S(130); await snap('30_vuelve'); await L('vuelve');
  // 14 oleada normal con HUD
  await clear(); await p.evaluate(() => { DEBUG.auto = true; DEBUG.calma = false; G.waveFin = 0; oleadaEmpieza(2); G.meter = 60; }); await S(220); await snap('31_oleada'); await L('oleada');
  // ayuda
  await p.keyboard.press('Tab'); await S(0); await snap('32_ayuda');
  console.log(log.join('\n')); console.log('ERRORES:', errs.length ? errs.join('\n') : 'ninguno');
  await b.close();
})();

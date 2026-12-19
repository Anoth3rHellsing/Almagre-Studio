/* SKI · especial de cruce · LOS SKI GRISES (KC1): la hoja de contacto de src/22_grises.js → pruebas/out/hoja_grises.png
   Uno al lado de SKI (los agujeros en su sitio), de cerca, todas las animaciones en tiras (cada copia con su u), la turba de 12 y de 40 en el
   tejado (con lo que cuesta: compara con «tejado vacío») y el becario en la oficina. Es pruebas/prestamos.js con otras viñetas.
   uso: SK_TAG=kc1 node pruebas/grises.js [nombres de viñetas para sacarlas enteras → pruebas/out/gris_<nombre>.png]
   Antes de abrir el navegador, mira free -m (más de 3000 libres). Un solo navegador a la vez. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');

/* LAS VIÑETAS (se evalúa dentro de la página). Cada una: [nombre, t, dibujo(t)] */
function vinetas() {
  const K = SKI_K_CR, E = (t, x) => ({ ...skiEstadoSK(t), k: K, grande: true, ...x });
  const ski = (put_, t, x, z, o = {}) => skiSK(put_, t, x, z, E(t, o));
  const rotulo = (put_, x, y, z, txt) => put_(z - 40, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${Math.round(H / 40)}px monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const p = toPx(PJ(x, -y, z));
    ctx.fillStyle = 'rgba(0,0,0,.7)'; const w = ctx.measureText(txt).width + 10; ctx.fillRect(p[0] - w / 2, p[1] - H / 64, w, H / 32); ctx.fillStyle = '#ffe14a'; ctx.fillText(txt, p[0], p[1] + 1); ctx.restore(); T0(); });
  const Z = 640, X0 = -260;
  /* una tira de copias en el tejado: cada una con su opción */
  const tira = (lista, cam = 'tejadoMedio', paso = 95, extra) => t => { camCR(cam); fill('#99a'); const R = tejadoCR((put_, t, A) => {
      lista.forEach(([txt, o], i) => { const x = X0 + (i - (lista.length - 1) / 2) * paso, R = grisCR(put_, t, x, Z, { sem: 3 + i * 5, def: 'normal', ...o }); rotulo(put_, x, 178, Z, txt); });
      if (extra) extra(put_, t, A); }, t, { pct: 11 }); postFx(t, R.tono); };
  const turba = n => t => { camCR('tejado'); fill('#99a'); const R = tejadoCR((put_, t, A) => {
      ski(put_, t, -120, 800, { anim: 'guardia' }); ramiroCR(put_, t, 'guardia', -200, 820, { flip: true });
      grisTurbaCR(put_, t, { n, hacia: [-150, 800], zona: { x0: 60, x1: 420, z0: 600, z1: 1040 }, t0: 28, para: 75 }); }, t, { pct: 11, color: (put_, t) => ski(put_, t, -120, 800, { anim: 'guardia' }) }); postFx(t, R.tono); };
  return [
    ['al lado de SKI', 30, t => { camSet(cEnc(-260, 640, 3.4, -82, 60, -40, -95)); fill('#99a'); const R = tejadoCR((put_, t, A) => {
        ski(put_, t, X0 - 45, Z, { anim: 'reposo' }); grisCR(put_, t, X0 + 45, Z, { def: 'normal', anim: 'quieto' }); rotulo(put_, X0 - 45, 178, Z, 'SKI'); rotulo(put_, X0 + 45, 178, Z, 'copia'); }, t, { pct: 11, color: (put_, t) => ski(put_, t, X0 - 45, Z, { anim: 'reposo' }) }); postFx(t, R.tono); }],
    ['de cerca: los agujeros', 30, t => { camSet(cEnc(-260, 640, 7.5, -110, 0, 300, -110)); fill('#99a'); const R = tejadoCR((put_, t, A) => {
        ski(put_, t, X0 - 40, Z, { anim: 'reposo' }); grisCR(put_, t, X0 + 40, Z, { def: 'normal', anim: 'quieto0' }); }, t, { pct: 11, color: (put_, t) => ski(put_, t, X0 - 40, Z, { anim: 'reposo' }) }); postFx(t, R.tono); }],
    ['defectos de copia', 30, tira(GRI_CR.DEF.map(d => [d, { def: d, anim: 'quieto0' }]), 'tejadoMedio', 85)],
    ['nace', 30, tira([.1, .25, .4, .5, .62, .75, .95].map(u => ['nace ' + u, { anim: 'nace', u, de: [X0 - 340, 70, Z - 30] }]), 'tejadoMedio', 80)],
    ['cojea', 30, tira([0, .1, .2, .3].map(f => ['fase ' + f, { anim: 'cojea', t0: 30 - f * GRI_CR.SALTO / .3 - .01 }]), 'tejadoMedio', 100)],
    ['cae', 30, tira([.15, .38, .55, .7, .85, 1].map(u => ['cae ' + u, { anim: 'cae', u }]), 'tejadoMedio', 95)],
    ['gira y agarra', 30, tira([['gira 0', { anim: 'gira', u: 0 }], ['gira .5', { anim: 'gira', u: .5 }], ['gira 1', { anim: 'gira', u: 1 }]], 'tejadoMedio', 85, (put_, t, A) => {
        const xs = X0 + 250; ski(put_, t, xs, Z, { anim: 'reposo', dir: -1 }); const xg = xs - 70;
        const Rg = grisCR(put_, t, xg, Z - 4, { anim: 'agarra', u: .6, def: 'normal' }); rotulo(put_, xg, 178, Z, 'agarra'); window.__griMano = [Rg.mano[0] - xg, Rg.mano[1]]; })],
    ['empujado y vuela', 30, tira([['empujado .3', { anim: 'empujado', u: .3 }], ['empujado .9', { anim: 'empujado', u: .9 }], ['vuela .2', { anim: 'vuela', u: .2, lejos: 120, alto: 60 }], ['vuela .5', { anim: 'vuela', u: .5, lejos: 120, alto: 60 }], ['vuela .8', { anim: 'vuela', u: .8, lejos: 120, alto: 60 }]], 'tejadoMedio', 110)],
    ['chof', 30, tira([.1, .35, .55, .7, .85, 1].map(u => ['chof ' + u, { anim: 'chof', u }]), 'tejadoMedio', 105)],
    ['blanco', 30, tira([0, .25, .5, .75, 1].map(u => ['blanco ' + u, { anim: 'blanco', u }]), 'tejadoMedio', 100)],
    ['dobla', 30, tira([.12, .25, .4, .55, .7, .85, 1].map(u => ['dobla ' + u, { anim: 'dobla', u }]), 'tejadoMedio', 82)],
    ['tejado vacío', 30, t => { camCR('tejado'); fill('#99a'); const R = tejadoCR((put_, t, A) => { ski(put_, t, -330, 700, { anim: 'guardia' }); ramiroCR(put_, t, 'guardia', -420, 720); }, t, { pct: 11 }); postFx(t, R.tono); }],
    ['turba de 12', 31, turba(12)],
    ['turba de 40', 31, turba(40)], ['turba de 40 en corro', 46, turba(40)],
    ['turba de 40 quieta (antes de t0)', 27, turba(40)],
    ['becario: oficina', 30, t => { camCR('oficina'); fill('#000'); const R = oficinaCR((put_, t, A) => {
        grisBecarioCR(put_, t, A.mesa[0] + 20, A.mesa[1] - 30, { anim: 'sentado' }); grisBecarioCR(put_, t, A.mesa[0] + 200, A.mesa[1] - 60, { anim: 'ficha', u: .5, dir: -1 }); }, t, {}); postFx(t, R.tono); }],
    ['becario: café y mira', 30.2, t => { camCR('cafetera'); fill('#000'); const R = oficinaCR((put_, t, A) => {
        grisBecarioCR(put_, t, -760, 880, { anim: 'cafe', t0: 30, dir: 1 }); grisBecarioCR(put_, t, -870, 900, { anim: 'mira', u: .4 }); }, t, {}); postFx(t, R.tono); }],
    ['becario: ficha de cerca', 30, t => { camSet(cEnc(-560, 900, 4.2, -90, 40, 300, -100)); fill('#000'); const R = oficinaCR((put_, t, A) => {
        [.2, .5, .8].forEach((u, i) => { const x = -660 + i * 100; grisBecarioCR(put_, t, x, 900, { anim: 'ficha', u }); rotulo(put_, x, 175, 900, 'ficha ' + u); }); }, t, {}); postFx(t, R.tono); }],
  ];
}

(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cols = +(process.env.COLS || 3), tw = +(process.env.TW || 640), th = Math.round(tw * 9 / 16);
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  const cap = path.basename(path.resolve(__dirname, '..')), t0 = Date.now();
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const extra = process.env.VINETAS ? fs.readFileSync(process.env.VINETAS, 'utf8') : '', nombreHoja = process.env.OUT || 'hoja_grises';
  const R = await p.evaluate(({ src, extra, cols, tw, th, enteras }) => { const V = (0, eval)('(' + src + ')')(), rows = Math.ceil(V.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20);
    const g = S.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, S.width, S.height); g.font = '14px monospace'; const info = [], sueltas = {};
    V.forEach(([nombre, t, f], i) => { let err = ''; window.__prueba = tt => { try { f(tt); } catch (e) { err = e.message + ' @ ' + (e.stack || '').split('\n')[1]; ctx.setTransform(1, 0, 0, 1, 0, 0); } };
      window.__seek(t, 2); const a = performance.now(); for (let k = 0; k < 4; k++) window.__seek(t + k / 30, 2); const ms = (performance.now() - a) / 4; window.__seek(t, 2);
      const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = err ? '#f66' : '#ddd'; g.fillText(`${nombre} · ${ms.toFixed(0)} ms${err ? ' · ERROR' : ''}`, x + 6, y + 15);
      const png = document.getElementById('cv').toDataURL('image/png'); let hu = 0; for (let k = 0; k < png.length; k += 7) hu = (hu * 31 + png.charCodeAt(k)) >>> 0;   /* la huella del cuadro: si cambia, el dibujo ha cambiado */
      if (enteras.some(n => nombre.includes(n))) sueltas[nombre] = png;
      info.push([nombre, ms, err, hu.toString(16)]); });
    window.__prueba = null;
    /* las medidas: el alto de lo pintado de cada sprite (de la fila más alta con tinta al suelo), en cm de mundo */
    const alto = (id, f, k = 1) => { try { const c = elencoCanvas(id, f), E = ELENCO[id], d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let y0 = -1, y1 = -1;
      for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 40) { if (y0 < 0) y0 = y; y1 = y; }
      const filas = c.grid ? c.grid.length : c.height, esc = c.height / filas, suelo = E.suelo ?? filas - 1, px = suelo - y0 / esc + 1; return `${id}: ${(px * E.cell * k).toFixed(0)} cm de alto (${px.toFixed(0)} px de ${(+E.cell.toFixed(2))} cm${k !== 1 ? ' × ' + k : ''})`; } catch (e) { return id + ': ' + e.message; } };
    const med = [alto('ski4', { vista: 'tres4', anim: 'reposo', i: 0 }), alto('ski4', { vista: 'tres4', anim: 'reposo', i: 0 }, 1.15), alto('ski4', { vista: 'tres4', anim: 'reposo', i: 0 }, 1.3), alto('ramiro', { spy: true, feet: true }), alto('ramiroKF', { p: 'stand', coat: 1, hat: 1 }), alto('patitoKF', { chick: true }), alto('tequila', {}), alto('paz', {}), alto('carmen', {}), alto('becario', {}), alto('brusca', {}, SKI_K_CR), alto('pliego', {}, SKI_K_CR)];
    return { url: S.toDataURL('image/png'), info, med, sueltas }; }, { src: vinetas.toString(), extra, cols, tw, th, enteras: process.argv.slice(2) });
  /* LO QUE CUESTA, aislado: la turba pintada sin decorado (el put_ pinta en el acto), 60 cuadros seguidos, en ms de JS por cuadro */
  const C = await p.evaluate(() => { window.__prueba = null; camCR('tejado'); const put_ = (z, f) => f(), r = {};
    for (const n of [0, 1, 12, 40]) { for (let k = 0; k < 5; k++) grisTurbaCR(put_, 30 + k / 30, { n, hacia: [-150, 800], zona: { x0: 60, x1: 420, z0: 600, z1: 1040 }, t0: 28 });
      const a = performance.now(); for (let k = 0; k < 60; k++) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#99a'; ctx.fillRect(0, 0, W, H); T0(); grisTurbaCR(put_, 30 + k / 30, { n, hacia: [-150, 800], zona: { x0: 60, x1: 420, z0: 600, z1: 1040 }, t0: 28 }); }
      r[n] = ((performance.now() - a) / 60).toFixed(2); }
    GRI_CR.lz.clear(); GRI_CR.grid.clear(); GRI_CR.moja.clear?.(); const L = LOAD_SK.find(([n]) => /Fotocopiando a SKI/.test(n)); const a = performance.now(); L[1](); r.horno = (performance.now() - a).toFixed(0); r.lienzos = GRI_CR.lz.size; r.cuadros = GRI_CR.grid.size;
    const b = performance.now(); GRI_CR.lz.delete('empuja|claro|0'); griLienzoCR('empuja', 'claro'); r.uno = (performance.now() - b).toFixed(1); return r; });
  console.log('COSTE (ms por cuadro, solo la turba): 0 →', C[0], '· 1 →', C[1], '· 12 →', C[12], '· 40 →', C[40], '· la carga (hornearlo todo):', C.horno, 'ms,', C.lienzos, 'lienzos de', C.cuadros, 'cuadros del rig · un defecto más de una pose ya hecha:', C.uno, 'ms');
  fs.writeFileSync(path.join(out, nombreHoja + '.png'), Buffer.from(R.url.split(',')[1], 'base64'));
  for (const n in R.sueltas) fs.writeFileSync(path.join(out, `gris_${n.replace(/[^a-z0-9áéíóúñ]+/gi, '_')}.png`), Buffer.from(R.sueltas[n].split(',')[1], 'base64'));
  for (const [n, ms, e, hu] of R.info) console.log(String(ms.toFixed(0)).padStart(5), 'ms ·', hu.padStart(8), '·', n, e ? ' !! ' + e : '');
  console.log('mano de agarra (dx, alto) en cm:', await p.evaluate(() => JSON.stringify(window.__griMano)));
  console.log(`hoja: pruebas/out/${nombreHoja}.png ·`, R.info.length, 'viñetas · errores de dibujo:', R.info.filter(x => x[2]).length, '· errores de página:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  await b.close();
})();

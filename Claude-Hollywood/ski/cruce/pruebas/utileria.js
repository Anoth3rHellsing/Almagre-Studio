/* SKI · especial de cruce · LA UTILERÍA (KC2): una hoja de contacto con cada pieza de src/24_utileria.js —el anuncio de Sinergia, el vale,
   el Gran Escáner (platina, tapa, bandeja, consola, barrido, el inserto de la mano), los folios negros, la oficina, el nenúfar, el clavel, el
   charco, la torrija y la tarjeta final— dibujada con window.__prueba (el gancho de src/99_pelicula.js), sin depender de las escenas.
   uso: SK_TAG=kc2 node pruebas/utileria.js   → pruebas/out/hoja_utileria.png, con los ms de JS por cuadro de cada viñeta y los errores
        node pruebas/utileria.js "tarjeta: el sello puesto" → además, esa viñeta a tamaño completo · COLS=3 · TW=640
   Antes de abrir el navegador, mira free -m (más de 3000 libres). Un solo navegador a la vez. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');

function vinetas() {
  const K = SKI_K_CR, E = (t, x) => ({ ...skiEstadoSK(t), k: K, grande: true, nenufar: false, ...x });
  const ski = (put_, t, x, z, o = {}) => skiSK(put_, t, x, z, E(t, o));
  const cabra = (put_, t, x, z, o = {}) => monstruoSK(put_, t, 'brusca', x, z, { k: K, ...o });
  const cofre = (put_, t, x, z, o = {}) => monstruoSK(put_, t, 'pliego', x, z, { k: K, ...o });
  const N = SKNOV, O = SKORI, R_ = SKRET, D = SKDIE, F = SKFIN;
  /* el escáner con SKI delante (en tejadoCR): o = opciones de utiEscanerCR; c = lo que va en color; cam */
  const esc = (o, extra = {}) => t => { camCR(extra.cam || 'escaner'); fill('#99a'); const oo = typeof o === 'function' ? o(t) : o;
    const R = tejadoCR((put_, t, A) => { utiEscanerCR(put_, t, oo); if (extra.ski) { const S = ski(put_, t, ...extra.ski, { anim: extra.anim || 'reposo', dir: extra.dir ?? 1 }); } if (extra.pon) extra.pon(put_, t, A); },
      t, { color: (put_, t) => { utiEscanerColorCR(put_, t, oo); if (oo.vale) { const [x, y, z] = UTI_ESC_CR.cristal(...oo.vale); utiValeCR(put_, t, x, y + .5, z, { plano: true, ...(oo.valeO || {}) }); } if (extra.color) extra.color(put_, t); } }); postFx(t, R.tono); };
  return [
    /* EL ANUNCIO */
    ['anuncio: ding-dong (marca)', N.dingdong + .7, t => utiAnuncioInsertoCR(t, {})],
    ['anuncio: espada', N.anuncio + .6, t => utiAnuncioInsertoCR(t, {})],
    ['anuncio: tarea, retirar ánade', N.tarea + 2.6, t => utiAnuncioInsertoCR(t, { empuja: .5 })],
    ['anuncio: planta cien (sin marco)', N.llueve + .8, t => utiAnuncioInsertoCR(t, { marco: false })],
    ['anuncio: llueve', N.llueve + 2.6, t => utiAnuncioInsertoCR(t, {})],
    ['tele en el escaparate', N.anuncio + .6, t => { camCR('tele'); fill('#bcd'); const R = plazaCR((put_, t, A) => { utiTeleCR(put_, t, {}); ski(put_, t, A.tele.acera[0], A.tele.acera[1], { anim: 'reposo', dir: -1 }); cabra(put_, t, A.tele.acera[0] + 150, A.tele.acera[1] + 20, { dir: -1 }); }, t, { gente: 0 }); postFx(t, R.tono); }],
    ['tele, teleCerca (x 1420)', N.tarea + 2.6, t => { camCR('teleCerca'); fill('#bcd'); const R = plazaCR((put_, t, A) => { utiTeleCR(put_, t, { x: 1420 }); ski(put_, t, A.tele.acera[0], A.tele.acera[1], { anim: 'reposo' }); }, t, { gente: 0 }); postFx(t, R.tono); }],
    /* EL VALE */
    ['vale: anverso', 30, t => { fill('#3a3c46'); utiValeInsertoCR(t, {}); }],
    ['vale: reverso', 30, t => { fill('#3a3c46'); utiValeInsertoCR(t, { cara: 'reverso' }); }],
    ['vale: sello y firma', 30, t => { fill('#3a3c46'); utiValeInsertoCR(t, { sello: 1, firma: 1 }); }],
    ['vale: mordido 2, en la lengua', 30, t => { fill('#3a3c46'); utiValeInsertoCR(t, { mordido: 2, lengua: true, cara: 'reverso', sello: 1 }); }],
    ['vale: gira .3 y sello entrando', 30, t => { fill('#3a3c46'); utiValeInsertoCR(t, { gira: .3, sello: .4, x: .35 }); utiValeInsertoCR(t, { gira: .8, w: 420, x: .78, y: .7 }); }],
    ['vale en el mundo (planta cien)', 30, t => { camCR('cien'); fill('#000'); const vs = (put_, t, A) => { const S = ski(put_, t, A.visita[0], A.visita[1], { anim: 'reposo' }); if (S && S.mano) utiValeCR(put_, t, S.mano[0], S.mano[1] + 4, S.mano[2] - 2, { sello: true });
        utiValeCR(put_, t, A.visita[0] + 100, 40, A.visita[1] - 40, { cara: 'reverso', mordido: 2 }); utiValeCR(put_, t, A.visita[0] + 180, 40, A.visita[1] - 40, { gira: .3 }); };
      const R = cienCR((put_, t, A) => { vs(put_, t, A); cofre(put_, t, A.visita[0] + 110, A.visita[1] - 30); copiaCR(put_, t, A.copia[0], A.copia[1], {}); }, t, { color: (put_, t) => vs(put_, t, { visita: [300, 640] }) }); postFx(t, R.tono); }],
    ['vale: modo KC1 (x, y, z, o)', 30, t => { camSet(cEnc(300, 600, 6, -100, 40, 300, -110)); fill('#000'); const R = cienCR((put_, t, A) => { put_(600, () => { utiValeCR(260, 100, 600, { reverso: true, flip: true }); utiNenufarCR(340, 100, 600, { rot: .2, a: .8 }); }); }, t, {}); postFx(t, R.tono); }],
    /* EL GRAN ESCÁNER */
    ['escáner: vale en el cristal, barra', 30, esc({ barra: .45, vale: [.5, .5], valeO: { sello: true }, tapa: { u: 0 } }, { ski: [40, 730] })],
    ['escáner: la mano, la barra pasa', 30, esc({ barra: .5, mano: [.5, .45], tapa: { u: 0 } }, { ski: [200, 730] })],
    ['escáner: tapa cruje', 30, esc({ tapa: { cruje: 29.2, suelta: 30.8, golpe: 33 } }, { ski: [40, 700] })],
    ['escáner: tapa se suelta', 30, esc({ tapa: { cruje: 27.5, suelta: 29.2, golpe: 31.5 } }, { cam: UTI_CAM_CR.platina })],
    ['escáner: tapa cae (tejado)', 30, esc({ tapa: { u: .86 } }, { cam: 'tejado' })],
    ['escáner: tapa en el suelo, salpica (tejado)', 30, esc({ tapa: { cruje: 26, suelta: 27.6, golpe: 29.85 } }, { cam: 'tejado' })],
    ['platina (UTI_CAM_CR.platina): vale y mano', 30, esc({ barra: .66, vale: [.28, .5], valeO: { sello: true }, mano: [.7, .5], tapa: { u: 0 } }, { cam: UTI_CAM_CR.platina })],
    ['bandeja (UTI_CAM_CR.bandeja): folios y negros', 30, esc({ tapa: { u: 0 }, ritmo: [[22, 1.5], [28, 6]], desde: 22, negro: 28.6 }, { cam: UTI_CAM_CR.bandeja, pon: (put_, t) => { const b = UTI_ANCLAS_CR.boca; put_(b[2] - 80, () => { const p = PJ(b[0], -b[1], b[2]); ctx.fillStyle = '#f0f'; ctx.fillRect(p[0] - 2, p[1] - 2, 4, 4); }); } })],
    ['escáner: bandeja, folios (y negros)', 30, esc({ tapa: { u: 0 }, ritmo: [[22, 1.5], [28, 6]], desde: 22, negro: 28.6, quedan: 24 }, { cam: 'tejado' })],
    ['escáner: barrido por SKI', 30, esc({ tapa: { u: 0 } }, { ski: [200, 760], color: (put_, t) => utiBarridoCR(put_, t, { u: .5 }) })],
    ['consola: tóner bajo (luz roja)', 30.2, t => { camCR('consola'); fill('#99a'); const R = tejadoCR(() => {}, t, { color: (put_, t) => utiConsolaCR(put_, t, { estado: 'bajo' }) }); postFx(t, R.tono); }],
    ['consola: tóner ninguno', 30, t => { camCR('consola'); fill('#99a'); const R = tejadoCR(() => {}, t, { color: (put_, t) => utiConsolaCR(put_, t, { estado: 'ninguno' }) }); postFx(t, R.tono); }],
    ['consola: copias 40', 30, t => { camCR('consola'); fill('#99a'); const R = tejadoCR(() => {}, t, { color: (put_, t) => utiConsolaCR(put_, t, { estado: 'copias', n: 40 }) }); postFx(t, R.tono); }],
    ['inserto: la mano, la barra la cruza', 30, t => utiManoInsertoCR(t, { barra: .52 })],
    ['inserto: la mano, tóner bajo', 30.1, t => utiManoInsertoCR(t, { barra: .3, toner: .2 })],
    ['inserto: el vale boca abajo', 30, t => utiManoInsertoCR(t, { que: 'vale', barra: .4 })],
    ['folios negros volando (tejado)', 30, t => { camCR('tejado'); fill('#99a'); const R = tejadoCR((put_, t, A) => { utiFoliosNegrosCR(put_, t, 27, {}); ski(put_, t, A.copia[0] - 160, A.copia[1], { anim: 'reposo' }); }, t, {}); postFx(t, R.tono); }],
    ['la firma (u .6) en la planta cien', 30, t => { camSet(cEnc(360, 600, 7, -72, 40, 350, -110)); fill('#000'); const f = (put_, t, A) => { utiValeCR(put_, t, 360, 72, 600, { plano: true, k: 1.6 }); const Fm = utiFirmaCR(put_, t, 360, 72.6, 598, { u: .6, ancho: 20 }); }; const R = cienCR((put_, t, A) => { f(put_, t, A); copiaCR(put_, t, A.copia[0], A.copia[1], {}); }, t, { color: f }); postFx(t, R.tono); }],
    /* LA OFICINA */
    ['oficina: reloj, mesa, cartel, café', 30, t => { camCR('oficinaAncha'); fill('#000'); const R = oficinaCR((put_, t, A) => { utiRelojFicharCR(put_, t, -700, 985, { ficha: 29.5 }); utiMesaBecarioCR(put_, t, {}); if (typeof grisCR === 'function') try { grisCR(put_, t, UTI_ANCLAS_CR.asiento[0], UTI_ANCLAS_CR.asiento[2], { anim: 'sentado', y: UTI_ANCLAS_CR.asiento[1] }); } catch (e) {} utiEmpleadoMesCR(put_, t, {});
        vecinoCR(put_, t, 'becario', A.mesa[0] + 170, A.mesa[1] - 20, { flip: true }); utiVasoCafeCR(put_, t, A.mesa[0] + 150, 70, A.mesa[1] - 30, { k: 1.4 }); }, t, {}); postFx(t, R.tono); }],
    ['oficina: el cartel de cerca', 30, t => { camSet(cEnc(-520, 999, 5, -180, 0, 700, -170)); fill('#000'); const R = oficinaCR((put_, t, A) => { utiEmpleadoMesCR(put_, t, { k: 1 }); utiRelojFicharCR(put_, t, -700, 985, {}); }, t, {}); postFx(t, R.tono); }],
    ['inserto: empleado del mes', 30, t => { fill('#2a2c34'); utiEmpleadoInsertoCR(t, { k: 1 }); }],
    /* COSAS SUELTAS */
    ['nenúfar: cabeza, agua, cae', 30.3, t => { camCR('estanqueOrilla'); fill('#a8b4bc'); const R = estanqueCR((put_, t, A) => { const S = ski(put_, t, A.orilla[0], A.orilla[1], { anim: 'reposo' });
        if (S && S.cara) utiNenufarCR(put_, t, S.cara[0], S.cara[1] + 22, S.cara[2] - 1, { cabeza: true }); utiNenufarCR(put_, t, A.orilla[0] + 140, 0, A.orilla[1] + 60, { agua: true }); utiNenufarCR(put_, t, A.orilla[0] - 110, 120, A.orilla[1], { cae: 30.05, suelo: 0 }); }, t, { hora: 'dia' }); postFx(t, R.tono); }],
    ['clavel: entero, mordido, tumbado', 30.3, t => { camCR('puesto'); fill('#bcd'); const R = plazaCR((put_, t, A) => { const [x, z] = A.carmen; cabra(put_, t, x + 140, z - 10, { dir: -1 });
        utiClavelCR(put_, t, x + 60, 80, z - 30, { k: 2 }); utiClavelCR(put_, t, x + 100, 80, z - 30, { k: 2, mordido: 1, muerde: 30 }); utiClavelCR(put_, t, x + 30, 2, z - 40, { k: 2, tumbado: true }); }, t, { gente: 0 }); postFx(t, R.tono); }],
    ['charco en el taburete', 30, t => { camCR('barBarra'); fill('#000'); const R = barCR((put_, t, A) => { const [x, y, z] = A.taburetes[2]; utiCharcoCR(put_, t, x, y, z, {}); ramiroCR(put_, t, 'vaso', A.ramiro[0], A.ramiro[2]); }, t, {}); postFx(t, R.tono); }],
    ['torrija en la mano (mordida 1)', 30, t => { camCR('puesto'); fill('#bcd'); const R = plazaCR((put_, t, A) => { const S = ski(put_, t, A.carmen[0] + 130, A.carmen[1] - 10, { anim: 'reposo', dir: -1 }); if (S && S.mano) utiTorrijaCR(put_, t, S.mano[0], S.mano[1], S.mano[2] - 2, { mordida: 1 }); }, t, { gente: 0 }); postFx(t, R.tono); }],
    /* LA TARJETA */
    ['tarjeta: la piedra (antes del sello)', F.piedra + .6, t => utiTarjetaCR(t, {})],
    ['tarjeta: el sello cae', F.sello - .04, t => utiTarjetaCR(t, {})],
    ['tarjeta: el sello puesto', F.sello + 1.5, t => utiTarjetaCR(t, {})],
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
  const extra = process.env.VINETAS ? fs.readFileSync(process.env.VINETAS, 'utf8') : '', nombreHoja = process.env.OUT || 'hoja_utileria';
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
  fs.writeFileSync(path.join(out, nombreHoja + '.png'), Buffer.from(R.url.split(',')[1], 'base64'));
  for (const n in R.sueltas) fs.writeFileSync(path.join(out, `utileria_${n.replace(/[^a-z0-9áéíóúñ]+/gi, '_')}.png`), Buffer.from(R.sueltas[n].split(',')[1], 'base64'));
  for (const [n, ms, e, hu] of R.info) console.log(String(ms.toFixed(0)).padStart(5), 'ms ·', hu.padStart(8), '·', n, e ? ' !! ' + e : '');
  console.log('MEDIDAS'); R.med.forEach(m => console.log('  ', m));
  console.log(`hoja: pruebas/out/${nombreHoja}.png ·`, R.info.length, 'viñetas · errores de dibujo:', R.info.filter(x => x[2]).length, '· errores de página:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  await b.close();
})();

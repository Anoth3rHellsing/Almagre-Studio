/* SKI · especial de cruce · LOS PRÉSTAMOS DE ALMAGRE: una hoja de contacto con un cuadro de cada decorado prestado (src/20_prestamos.js),
   con Ramiro y SKI juntos, para comprobar la escala relativa, la luz y la cámara. Cada viñeta se dibuja con window.__prueba (el gancho de
   src/99_pelicula.js: un dibujo de prueba en lugar de la película), así que no depende de que las escenas existan.
   uso: node pruebas/prestamos.js            → pruebas/out/prestamos.png (la hoja) y las medidas (tamaños en el mundo, ms de JS por cuadro, la huella de cada cuadro
                                                    —si cambia de una vez a otra, el dibujo ha cambiado— y los errores)
        node pruebas/prestamos.js bar tejado → además, esas viñetas a tamaño completo: pruebas/out/prestamo_<nombre>.png
        SK_TAG=x (dist/ski-cruce-x.html) · COLS=4 · TW=480
        VINETAS=/ruta/mis.js OUT=nombre node pruebas/prestamos.js   → otra lista de viñetas (el archivo es el CUERPO de una función que devuelve
          [[nombre, t, dibujo(t)]…]; tiene a mano ski, cabra, cofre y regla) → pruebas/out/<nombre>.png: para probar un decorado o una cámara
   Antes de abrir el navegador, mira free -m (más de 3000 libres). Un solo navegador a la vez. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');

/* LAS VIÑETAS (se evalúa dentro de la página: usa lo de la película). Cada una: [nombre, t, dibujo(t)] */
function vinetas() {
  const K = SKI_K_CR, E = (t, x) => ({ ...skiEstadoSK(t), k: K, grande: true, ...x });
  const ski = (put_, t, x, z, o = {}) => skiSK(put_, t, x, z, E(t, o));
  const cabra = (put_, t, x, z, o = {}) => monstruoSK(put_, t, 'brusca', x, z, { k: K, ...o });
  const cofre = (put_, t, x, z, o = {}) => monstruoSK(put_, t, 'pliego', x, z, { k: K, ...o });
  /* una regla en el mundo: rayas cada 50 cm en (x, z) */
  const regla = (put_, x, z, hasta = 200) => put_(z + 1, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `${Math.round(H / 60)}px monospace`; ctx.textBaseline = 'middle';
    const a = toPx(PJ(x, 0, z)), b = toPx(PJ(x, -hasta, z)); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    for (let h = 0; h <= hasta; h += 50) { const p = toPx(PJ(x, -h, z)); ctx.fillStyle = '#fff'; ctx.fillRect(p[0] - 8, p[1] - 1, 16, 2); ctx.fillStyle = '#000'; ctx.fillText(String(h), p[0] + 11, p[1] + 1); ctx.fillStyle = '#ffe14a'; ctx.fillText(String(h), p[0] + 10, p[1]); }
    ctx.restore(); T0(); });
  if (typeof EXTRA_CR === 'function') return EXTRA_CR({ ski, cabra, cofre, regla, K, E });
  /* un rótulo en el mundo, centrado en (x, altura y, z) */
  const rotulo = (put_, x, y, z, txt) => put_(z - 2, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${Math.round(H / 48)}px monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const p = toPx(PJ(x, -y, z));
    ctx.fillStyle = 'rgba(0,0,0,.7)'; const w = ctx.measureText(txt).width + 10; ctx.fillRect(p[0] - w / 2, p[1] - H / 80, w, H / 40); ctx.fillStyle = '#ffe14a'; ctx.fillText(txt, p[0], p[1] + 1); ctx.restore(); T0(); });
  const POSES = ['pie', 'anda', 'sombrero', 'guardia', 'patada', 'voladora', 'giro', 'ala', 'alaArriba', 'bloqueo', 'grulla', 'salto', 'reverencia', 'saludo', 'tumbado', 'duerme', 'banco'];
  const tira = (n0, n1) => t => { camSet(cEnc(0, 700, 3.3, -50, 60, -100, -105)); fill('#bcd'); const R = plazaCR((put_, t, A) => { const z = 700;
      POSES.slice(n0, n1).forEach((p, i, L) => { const x = (i - (L.length - 1) / 2) * 58, o = p === 'voladora' ? { y: 30 } : p === 'sombrero' ? { u: .5 + .5 * Math.sin(t * 2) } : p === 'banco' ? { y: 0 } : {}; ramiroCR(put_, t, p, x, z, o); rotulo(put_, x, 82 + (i % 2) * 12, z, p); });
    }, t, { gente: 0, puesto: false }); postFx(t, R.tono); };
  return [
    ['estanque', 30, t => { camCR('estanque'); fill('#a8b4bc'); const R = estanqueCR((put_, t, A) => {
        ramiroCR(A.enAgua(put_, A.ramiro[2]), t, 'flota', A.ramiro[0], A.ramiro[2]);
        ski(put_, t, A.orilla[0], A.orilla[1], { anim: 'reposo' }); cabra(put_, t, A.orilla[0] - 130, A.orilla[1] - 20); cofre(put_, t, A.orilla[0] + 150, A.orilla[1] + 10);
      }, t, { ondas: [{ x: 3200, z: 900, t0: Math.floor(t), k: .6 }] }); postFx(t, R.tono); }],
    ['estanque de día', 30, t => { camCR('estanqueOrilla'); fill('#a8b4bc'); const R = estanqueCR((put_, t, A) => {
        ramiroCR(put_, t, 'pie', A.orilla[0] + 150, A.orilla[1], { flip: true }); ski(put_, t, A.orilla[0], A.orilla[1], { anim: 'reposo' }); patitosCR(put_, t, A.orilla[0] + 230, A.orilla[1] - 30, { pio: true });
      }, t, { hora: 'dia' }); postFx(t, R.tono); }],
    ['plaza', 30, t => { camCR('plaza'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        ramiroCR(put_, t, 'pie', A.fuente.x - 330, A.fuente.z - 300); ski(put_, t, A.fuente.x - 200, A.fuente.z - 300, { anim: 'reposo', dir: -1 });
        vecinoCR(put_, t, 'carmen', ...A.carmen); vecinoCR(put_, t, 'paz', 300, 760, { flip: true });
      }, t, {}); postFx(t, R.tono); }],
    ['fuente', 30, t => { camCR('fuenteCerca'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        ramiroCR(put_, t, 'guardia', -190, 700); ski(put_, t, -40, 700, { anim: 'guardia', dir: -1 }); cabra(put_, t, 110, 720, { dir: -1 });
      }, t, {}); postFx(t, R.tono); }],
    ['puesto de flores', 30, t => { camCR('puesto'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        vecinoCR(put_, t, 'carmen', ...A.carmen, { flip: true }); ski(put_, t, A.carmen[0] + 130, A.carmen[1] - 10, { anim: 'reposo', dir: -1 }); ramiroCR(put_, t, 'pie', A.carmen[0] + 230, A.carmen[1] + 10, { flip: true });
        put_(A.carmen[1] - 30, () => torrijaCR(A.carmen[0] + 60, 0, A.carmen[1] - 30, { plato: true, k: 2 }));
      }, t, {}); postFx(t, R.tono); }],
    ['banco de la parada', 30, t => { camCR('banco'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        ramiroCR(put_, t, 'banco', A.banco[0] - 30, A.banco[1]); ski(put_, t, A.banco[0] + 30, A.banco[1], { anim: 'sentadoBorde', y: 34, papel: false, dir: -1 });
      }, t, {}); postFx(t, R.tono); }],
    ['bar', 30, t => { camCR('barGeneral'); fill('#000'); const R = barCR((put_, t, A) => {
        tequilaCR(put_, t, A.tequila[0], A.tequila[2], { y: A.tequila[1] }); ramiroCR(put_, t, 'taburete', A.ramiro[0], A.ramiro[2]);
        ski(put_, t, A.taburetes[2][0] + 60, A.taburetes[2][2] - 20, { anim: 'reposo', dir: -1 }); cabra(put_, t, 350, 560, { dir: -1 });
      }, t, { color: put_ => vasoCR(-60, 100, 705, {}) }); postFx(t, R.tono); }],
    ['barra', 30, t => { camCR('barBarra'); fill('#000'); const R = barCR((put_, t, A) => {
        tequilaCR(put_, t, A.tequila[0], A.tequila[2], { y: A.tequila[1], erguido: true }); ramiroCR(put_, t, 'vaso', A.ramiro[0], A.ramiro[2]);
        ski(put_, t, A.taburetes[2][0], A.taburetes[2][2] - 10, { anim: 'reposo', dir: -1 });
      }, t, {}); postFx(t, R.tono); }],
    ['puerta del bar', 30, t => { camCR('barPuerta'); fill('#000'); const R = barCR((put_, t, A) => {
        tequilaCR(put_, t, A.tequila[0], A.tequila[2], { y: A.tequila[1] }); ramiroCR(put_, t, 'taburete', A.ramiro[0], A.ramiro[2]);
        ski(put_, t, A.puerta[0], A.puerta[2], { anim: 'reposo', dir: -1 }); regla(put_, A.puerta[0] - 40, A.puerta[2]);
      }, t, {}); postFx(t, R.tono); }],
    ['bar en color', 30, t => { camCR('barGeneral'); fill('#000'); const R = barCR((put_, t, A) => {
        tequilaCR(put_, t, A.tequila[0], A.tequila[2], { y: A.tequila[1] }); ramiroCR(put_, t, 'taburete', A.ramiro[0], A.ramiro[2]);
        ski(put_, t, A.taburetes[2][0] + 60, A.taburetes[2][2] - 20, { anim: 'reposo', dir: -1 });
      }, t, { gris: 0 }); postFx(t, R.tono); }],
    ['planta cien', 30, t => { camCR('cien'); fill('#000'); const R = cienCR((put_, t, A) => {
        ski(put_, t, A.visita[0], A.visita[1], { anim: 'reposo' }); cofre(put_, t, A.visita[0] + 110, A.visita[1] - 30); copiaCR(put_, t, A.copia[0], A.copia[1], {}); megafoniaCR(...A.megafonia);
      }, t, {}); postFx(t, R.tono); }],
    ['tejado', 30, t => { camCR('tejado'); fill('#99a'); const R = tejadoCR((put_, t, A) => {
        ramiroCR(put_, t, 'guardia', A.ramiro[0], A.ramiro[1]); ski(put_, t, A.copia[0] - 160, A.copia[1], { anim: 'guardia', dir: -1 }); copiaCR(put_, t, A.copia[0] + 120, A.copia[1], {});
      }, t, { pct: 11 }); postFx(t, R.tono); }],
    ['escáner', 30, t => { camCR('escaner'); fill('#99a'); const R = tejadoCR((put_, t, A) => {
        ski(put_, t, 60, 800, { anim: 'reposo' }); ramiroCR(put_, t, 'pie', -80, 800);
      }, t, {}); postFx(t, R.tono); }],
    ['el siete', 30, t => { camCR('siete'); fill('#99a'); const R = sieteCR((put_, t, A) => {
        ski(put_, t, A.ventanilla[0], A.ventanilla[2], { anim: 'sentadoBorde', y: A.ventanilla[1] + A.bote, papel: false, dir: -1 }); cabra(put_, t, A.pasillo[0], A.pasillo[2], { y: A.pasillo[1] + A.bote, dir: -1 });
        ramiroCR(put_, t, 'banco', ...(([x, y, z]) => [x, z, { y: y + A.bote }])(A.asiento(1, 'v')));
      }, t, {}); postFx(t, R.tono); }],
    ['tele (Kronotek)', 30, t => { camCR('tele'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        ski(put_, t, A.tele.acera[0], A.tele.acera[1], { anim: 'reposo' }); cabra(put_, t, A.tele.acera[0] + 150, A.tele.acera[1] + 20, { dir: -1 }); cofre(put_, t, A.tele.acera[0] - 140, A.tele.acera[1] + 10);
      }, t, { gente: 0 }); postFx(t, R.tono); }],
    ['oficina', 30, t => { camCR('oficina'); fill('#000'); const R = oficinaCR((put_, t, A) => {
        ski(put_, t, A.mesa[0], A.mesa[1], { anim: 'reposo' }); vecinoCR(put_, t, 'becario', A.mesa[0] + 170, A.mesa[1] - 20, { flip: true });
      }, t, {}); postFx(t, R.tono); }],
    ['calle de Rejilla', 30, t => { camCR('rejilla'); fill('#556'); const R = rejillaCR((put_, t, A) => {
        ski(put_, t, A.espera[0], A.espera[1], { anim: 'reposo' }); cabra(put_, t, A.espera[0] - 120, A.espera[1]); cofre(put_, t, A.espera[0] + 130, A.espera[1]);
      }, t, { bus: { puerta: 1 } }); postFx(t, R.tono); }],
    ['la Torre', 30, t => { fill('#223'); const R = torreCR(t, {}); postFx(t, R.tono); }],
    ['escala', 30, t => { camSet(cEnc(40, 700, 1.75, -110, 40, -100, -125)); fill('#bcd'); const R = plazaCR((put_, t, A) => { const z = 700;
        vecinoCR(put_, t, 'becario', -300, z, {}); vecinoCR(put_, t, 'paz', -235, z, {}); vecinoCR(put_, t, 'carmen', -165, z, {}); copiaCR(put_, t, -100, z, { flip: false });
        regla(put_, -55, z, 200); patitosCR(put_, t, -25, z, { n: 2, flip: true, paso: 24 }); ramiroCR(put_, t, 'pie', 40, z); tequilaCR(put_, t, 95, z, { delantal: false, flip: true });
        ski(put_, t, 170, z, { anim: 'reposo' }); cabra(put_, t, 262, z); cofre(put_, t, 345, z); regla(put_, 395, z, 200);
      }, t, { gente: 0, puesto: false }); postFx(t, R.tono); }],
    ['poses de Ramiro 1', 30, tira(0, 6)], ['poses de Ramiro 2', 30, tira(6, 12)], ['poses de Ramiro 3', 30, tira(12, 17)],
    ['la Copia y el escáner', 30.4, t => { camCR('tejadoMedio'); fill('#99a'); const R = tejadoCR((put_, t, A) => {
        ski(put_, t, A.copia[0] - 150, A.copia[1], { anim: 'guardia' }); copiaCR(put_, t, A.copia[0], A.copia[1], { pose: 'guard', poseDe: 'stand', scan: (t % 1.6) / 1.6 }); ramiroCR(put_, t, 'guardia', A.copia[0] + 110, A.copia[1], { flip: true, mojado: 1 });
      }, t, { pct: 11 }); postFx(t, R.tono); }],
    ['SKI gris (provisional)', 31.2, t => { camCR('tejadoMedio'); fill('#99a'); const R = tejadoCR((put_, t, A) => { const [x, z] = [A.copia[0], A.copia[1]];
        ski(put_, t, x - 200, z, { anim: 'reposo' }); skiGrisCR(put_, t, x - 90, z, {}); skiGrisCR(put_, t, x + 10, z + 20, { nace: 30.3 }); skiGrisCR(put_, t, x + 110, z, { moja: 30.7 }); skiGrisCR(put_, t, x + 210, z + 20, { blanco: 30.6 });
      }, t, { pct: 11 }); postFx(t, R.tono); }],
    ['pelea en la plaza', 30.12, t => { camCR('fuenteCerca'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        ramiroCR(put_, t, 'voladora', -150, 700, { y: 70, flip: false }); ski(put_, t, -30, 700, { anim: 'recibe', dir: -1, i: 1 }); put_(690, () => sombreroCR(-230, 120, 690, -.5));
      }, t, { gente: 0 }); impactoCR(t, 30, -75, 110, 700, 1.2, { txt: '¡PAF!' }); estelaCR(t, 29.8, [-330, 40, 700], [-150, 70, 700]); postFx(t, R.tono); }],
    ['tejado, SKI en color', 30, t => { camCR('tejadoMedio'); fill('#99a'); const pinta = (put_, t, A) => ski(put_, t, A.copia[0] - 150, A.copia[1], { anim: 'guardia' });
      const R = tejadoCR((put_, t, A) => { pinta(put_, t, A); ramiroCR(put_, t, 'guardia', A.copia[0], A.copia[1], { flip: true }); }, t, { color: (put_, t) => pinta(put_, t, ALMAGRE.SITIOS_DN.sitios.TEJADO) }); postFx(t, R.tono); }],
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
  const extra = process.env.VINETAS ? fs.readFileSync(process.env.VINETAS, 'utf8') : '', nombreHoja = process.env.OUT || 'prestamos';
  const R = await p.evaluate(({ src, extra, cols, tw, th, enteras }) => { window.EXTRA_CR = extra ? (0, eval)('(function ({ ski, cabra, cofre, regla, K, E }) {' + extra + '})') : null; const V = (0, eval)('(' + src + ')')(), rows = Math.ceil(V.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20);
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
  for (const n in R.sueltas) fs.writeFileSync(path.join(out, `prestamo_${n.replace(/[^a-z0-9áéíóúñ]+/gi, '_')}.png`), Buffer.from(R.sueltas[n].split(',')[1], 'base64'));
  for (const [n, ms, e, hu] of R.info) console.log(String(ms.toFixed(0)).padStart(5), 'ms ·', hu.padStart(8), '·', n, e ? ' !! ' + e : '');
  console.log('MEDIDAS'); R.med.forEach(m => console.log('  ', m));
  console.log(`hoja: pruebas/out/${nombreHoja}.png ·`, R.info.length, 'viñetas · errores de dibujo:', R.info.filter(x => x[2]).length, '· errores de página:', errs.length); [...new Set(errs)].slice(0, 8).forEach(e => console.log('  ', e));
  await b.close();
})();

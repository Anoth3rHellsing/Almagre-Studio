/* SKI · capítulo 4 · hoja de la Recolectora (agente K2, ../src/15_recolectora.js) y de su utilería.
   uso: SK_TAG=k2 node pruebas/recolectora.js [filtro]   → pruebas/out/hoja_recolectora.png (3 columnas, cada plano con su rótulo)
        filtro: parte del rótulo (p. ej. «tarro») para sacar solo esos planos en pruebas/out/rec_<filtro>.png · GRANDE=1: cada plano a 1280×720
   Sobre un almacén de prueba pintado aquí (rayas, para ver la transparencia). Mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', grande = !!process.env.GRANDE;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); else if (m.text().startsWith('ms')) console.log(m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap4${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const url = await p.evaluate(({ filtro, grande }) => {
    const ya = (z, f) => f();
    /* el almacén de prueba: pared con baldas y cajas de colores, suelo con tablas en perspectiva */
    const sala = (enc, f, o = {}) => t => { camSet(cEnc(...enc)); const osc = o.osc ? .45 : 1, hz = toPx(PJ(0, 0, 2600))[1], C = (r, g, b_) => `rgb(${r * osc | 0},${g * osc | 0},${b_ * osc | 0})`;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = C(58, 84, 96); ctx.fillRect(0, 0, W, hz);
      for (let i = -12; i <= 12; i++) { const [x] = toPx(PJ(i * 260, 0, 2600)); ctx.fillStyle = C(40, 60, 72); ctx.fillRect(x, 0, 14, hz); for (let j = 1; j < 5; j++) { const [, y] = toPx(PJ(0, -j * 150, 2600)); ctx.fillStyle = C(92, 76, 60); ctx.fillRect(x - 90, y, 200, 8);
        ctx.fillStyle = [C(170, 90, 70), C(210, 180, 90), C(90, 130, 170), C(200, 200, 190)][(i * 7 + j * 3 + 40) % 4]; ctx.fillRect(x - 60 + ((i * 13 + j * 29 + 100) % 70), y - 34, 46, 34); } }
      ctx.fillStyle = C(96, 110, 108); ctx.fillRect(0, hz, W, H - hz); for (let k = 0; k < 14; k++) { const [, y] = toPx(PJ(0, 0, 2600 - k * 170)); ctx.fillStyle = C(80, 94, 94); ctx.fillRect(0, y, W, 2); }
      for (let i = -10; i <= 10; i++) { const a = toPx(PJ(i * 300, 0, 2600)), b_ = toPx(PJ(i * 300, 0, 300)); ctx.strokeStyle = C(80, 94, 94); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b_[0], b_[1]); ctx.stroke(); }
      ctx.restore(); T0(); f(t); };
    const negro = f => t => { fill('#101820'); f(t); };
    const ski = (t, x, z, o = {}) => skiSK(ya, t, x, z, { espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD'], dir: -1, ...o });
    const E = [0, 1000, 1.5, -170, 40, -400, -150], EC = [60, 1000, 3.2, -230, 0, -200, -200];
    const rec = (t, o = {}, x = -80, z = 1000) => recolectoraSK(ya, t, x, z, o);
    const P = [
      ['reposo · con SKI al lado (el doble de alta, mucho más ancha)', 1.0, sala(E, t => { rec(t); ski(t, 330, 1000, { expr: 'alarma' }); })],
      ['reposo · almacén a oscuras, luz .6', 2.3, sala(E, t => { rec(t, { luz: .6 }); ski(t, 330, 1000, { luz: .6 }); }, { osc: 1 })],
      ['de cerca: la cabeza, las antenas, la chistera, el lazo, los frascos', 3.1, sala(EC, t => { rec(t); })],
      ['desliza (+ su rastro detrás)', 4.2, sala(E, t => { recRastroSK(ya, t, [[-900, 1500], [-600, 1250], [-380, 1040], [-200, 1000]], { ancho: 190 }); rec(t, { anim: 'desliza' }, -80 + 20); })],
      ['desliza, medio segundo después', 4.7, sala(E, t => { recRastroSK(ya, t, [[-900, 1500], [-600, 1250], [-380, 1040], [-180, 1000]], { ancho: 190 }); rec(t, { anim: 'desliza' }, -80 + 45); })],
      ['hablar (boca abierta) · dir −1', 5.0, sala(E, t => { rec(t, { anim: 'hablar', habla: true, dir: -1 }, 120); ski(t, -330, 1000, { dir: 1 }); })],
      ['chistera u=.3 (la coge y la levanta)', 1.0, sala(E, t => { rec(t, { anim: 'chistera', u: .3 }); ski(t, 330, 1000); })],
      ['chistera u=.5 (en alto, saludando)', 1.0, sala(E, t => { rec(t, { anim: 'chistera', u: .5 }); ski(t, 330, 1000); })],
      ['tarjeta u=1 → hacia SKI', 1.0, sala(E, t => { const R = rec(t, { anim: 'tarjeta', u: 1, hacia: [330, 95] }); ski(t, 330, 1000, { expr: 'sarcasmo' }); })],
      ['examina u=1: se inclina y lo rodea', 2.0, sala(E, t => { rec(t, { anim: 'examina', u: 1, hacia: [360, 90] }); ski(t, 290, 1000, { expr: 'alarma' }); })],
      ['tarro u=.0 (dentro, deformado)', 1.0, sala(E, t => { rec(t, { anim: 'tarro', u: 0 }); ski(t, 480, 1000); })],
      ['tarro u=.55 (saliendo)', 1.0, sala(E, t => { rec(t, { anim: 'tarro', u: .55 }); ski(t, 480, 1000); })],
      ['tarro u=1 (fuera, del tamaño de SKI)', 1.0, sala(E, t => { rec(t, { anim: 'tarro', u: 1 }); ski(t, 480, 1000, { expr: 'alarma' }); })],
      ['inclina u=1 (hacia la máscara, muy cortés)', 1.0, sala(E, t => { rec(t, { anim: 'inclina', u: 1, tarro: 1 }, -160); ski(t, 330, 1000); })],
      ['lapiz u=1, tarro fuera: tacha y escribe', 1.3, sala(E, t => { rec(t, { anim: 'lapiz', u: 1, tarro: 1, tacha: 1, escribe: .6 }); ski(t, 480, 1000); })],
      ['sentada (la butaca la pone la escena) + recTarroSK al lado', 1.0, sala(E, t => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); for (const x of [-120, 150]) { const a = toPx(PJ(x - 95, -190, 1010)), b_ = toPx(PJ(x + 95, 0, 1010)), s = toPx(PJ(x - 105, -75, 990)), s2 = toPx(PJ(x + 105, -60, 990)); ctx.fillStyle = '#6a2430'; ctx.fillRect(a[0], a[1], b_[0] - a[0], b_[1] - a[1]); ctx.fillStyle = '#8a3040'; ctx.fillRect(s[0], s[1], s2[0] - s[0], s2[1] - s[1]); } ctx.restore(); T0();
        rec(t, { anim: 'sentada', y: 75 }, -120, 990); recTarroSK(ya, t, 150, 985, { y: 75 }); })],
      ['paga u=1: desliza la tarjeta con los sellos por el mostrador', 1.0, sala(E, t => { rec(t, { anim: 'paga', u: 1, sellos: 40, hacia: [300, 112] }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const a = toPx(PJ(60, -105, 990)), b_ = toPx(PJ(520, 0, 990)); ctx.fillStyle = '#5a4634'; ctx.fillRect(a[0], a[1], b_[0] - a[0], b_[1] - a[1]); ctx.fillStyle = '#7a6248'; ctx.fillRect(a[0] - 6, a[1] - 6, b_[0] - a[0] + 12, 8); ctx.restore(); T0(); })],
      ['recSombraSK en el cristal de la puerta', 2.0, t => { fill('#0c1620'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#9ab8a8'; ctx.fillRect(W * .25, H * .08, W * .5, H * .84); ctx.fillStyle = '#0c1620'; ctx.fillRect(W * .495, H * .08, W * .01, H * .84); ctx.beginPath(); ctx.rect(W * .25, H * .08, W * .5, H * .84); ctx.clip(); recSombraSK(null, t, 0, 0, { pantalla: [W * .47, H * .92, H / 150], a: .62, dir: 1, anim: 'desliza' }); ctx.restore(); T0(); }],
      ['recRastroSK: en curva, hasta .8', 2.5, sala([0, 1000, 1.2, -170, 40, -500, -330], t => { recRastroSK(ya, t, [[-700, 2200], [-200, 1900], [300, 1500], [100, 1000], [-400, 700], [-900, 500]], { hasta: .8 }); ski(t, 300, 900, { dir: 1 }); })],
      ['recTarjetaSK: inserto (pantalla), legible, húmeda', 1.0, negro(t => recTarjetaSK(null, t, 0, 0, 0, { pantalla: [W / 2, H / 2, W * .62], rot: -.04 }))],
      ['recTarjetaSK: con cuarenta sellos (inserto)', 1.0, negro(t => recTarjetaSK(null, t, 0, 0, 0, { pantalla: [W / 2, H / 2, W * .62], rot: .03, sellos: 40 }))],
      ['recTarroSK: inserto ×6 · etiqueta SKI (aprox.) 4,9 kg', 1.0, negro(t => { recTarroSK(null, t, 0, 0, { pantalla: [W * .3, H * .95, 12] }); recTarroSK(null, t, 0, 0, { pantalla: [W * .72, H * .95, 12], tacha: 1, escribe: 1 }); })],
      ['tarro en el mundo, de cerca (cell ≥ 3: se lee) + SKI', 1.0, sala([0, 1000, 3.4, -80, 60, -200, -150], t => { recTarroSK(ya, t, -70, 1000, { tacha: .5 }); ski(t, 70, 1000); })],
      ['el bocadillo (la película en 253,6)', 253.6, null],
    ].filter(([rot]) => !filtro || rot.includes(filtro));
    const cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360, rows = Math.ceil(P.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d');
    g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
    const ms = [];
    P.forEach(([rot, t, f], i) => { window.__prueba = f; const t1 = performance.now(); window.__seek(t, 2); ms.push(((performance.now() - t1) / 3).toFixed(1)); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
      g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
    window.__prueba = null; console.log('ms por cuadro (con caché fría en el primero): ' + ms.join(' '));
    return S.toDataURL('image/png'); }, { filtro, grande });
  const nombre = filtro ? `rec_${filtro.replace(/[^a-z0-9]+/gi, '_')}.png` : 'hoja_recolectora.png';
  fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64'));
  console.log(nombre, '· errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  await b.close();
})();

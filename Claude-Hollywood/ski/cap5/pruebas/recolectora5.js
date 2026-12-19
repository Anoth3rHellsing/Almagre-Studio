/* SKI · capítulo 5 · hoja de la Recolectora en «Los Huecos» (agente K2, ../src/15_recolectora.js): la figura dentro, los ocho gestos nuevos y el tarro.
   uso: SK_TAG=k2 node pruebas/recolectora5.js [filtro]   → pruebas/out/hoja_recolectora5.png (3 columnas, cada plano con su rótulo)
        filtro: parte del rótulo (p. ej. «blup») para sacar solo esos planos en pruebas/out/rec5_<filtro>.png · GRANDE=1: cada plano a 1280×720
        SK_HTML=ruta.html: otro HTML que no sea ../dist/ski-cap5<tag>.html
   Sobre un almacén de prueba pintado aquí (rayas, para ver la transparencia). Mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', grande = !!process.env.GRANDE;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); else if (m.text().startsWith('ms')) console.log(m.text()); });
  await p.goto('file://' + (process.env.SK_HTML ? path.resolve(process.env.SK_HTML) : path.resolve(__dirname, `../dist/ski-cap5${tag}.html`)) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const url = await p.evaluate(({ filtro, grande }) => {
    const ya = (z, f) => f();
    /* varios a la vez: se pintan de atrás adelante, como en una escena */
    const capas = f => t => { const L = []; f(t, (z, fn) => L.push([z, fn])); L.sort((a, b) => b[0] - a[0]); for (const q of L) q[1](); };
    const sala = (enc, f, o = {}) => t => { camSet(cEnc(...enc)); const osc = o.osc ? .45 : 1, hz = toPx(PJ(0, 0, 2600))[1], C = (r, g, b_) => `rgb(${r * osc | 0},${g * osc | 0},${b_ * osc | 0})`;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = C(58, 84, 96); ctx.fillRect(0, 0, W, hz);
      for (let i = -12; i <= 12; i++) { const [x] = toPx(PJ(i * 260, 0, 2600)); ctx.fillStyle = C(40, 60, 72); ctx.fillRect(x, 0, 14, hz); for (let j = 1; j < 5; j++) { const [, y] = toPx(PJ(0, -j * 150, 2600)); ctx.fillStyle = C(92, 76, 60); ctx.fillRect(x - 90, y, 200, 8);
        ctx.fillStyle = [C(170, 90, 70), C(210, 180, 90), C(90, 130, 170), C(200, 200, 190)][(i * 7 + j * 3 + 40) % 4]; ctx.fillRect(x - 60 + ((i * 13 + j * 29 + 100) % 70), y - 34, 46, 34); } }
      ctx.fillStyle = C(96, 110, 108); ctx.fillRect(0, hz, W, H - hz); for (let k = 0; k < 14; k++) { const [, y] = toPx(PJ(0, 0, 2600 - k * 170)); ctx.fillStyle = C(80, 94, 94); ctx.fillRect(0, y, W, 2); }
      ctx.restore(); T0(); capas(f)(t); };
    /* una pared con su puerta sin pomo justo detrás (z = 1030) y la rendija */
    const puerta = (enc, f) => t => { camSet(cEnc(...enc)); const a = toPx(PJ(-900, -420, 1030)), b_ = toPx(PJ(900, 0, 1030)), d0 = toPx(PJ(-52, -214, 1030)), d1 = toPx(PJ(52, 0, 1030)), r0 = toPx(PJ(-50, -3, 1030));
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#3c4e5c'; ctx.fillRect(0, 0, W, b_[1]); ctx.fillStyle = '#5c6a6c'; ctx.fillRect(0, b_[1], W, H - b_[1]);
      ctx.fillStyle = '#2c2420'; ctx.fillRect(d0[0] - 6, d0[1] - 6, d1[0] - d0[0] + 12, d1[1] - d0[1] + 6); ctx.fillStyle = '#6a4c34'; ctx.fillRect(d0[0], d0[1], d1[0] - d0[0], d1[1] - d0[1]);
      for (let i = 1; i < 4; i++) { ctx.fillStyle = '#54392a'; ctx.fillRect(d0[0] + (d1[0] - d0[0]) * i / 4, d0[1], 2, d1[1] - d0[1]); } ctx.fillStyle = '#e2ecff'; ctx.fillRect(r0[0], r0[1], d1[0] - d0[0] - 8, d1[1] - r0[1]);
      ctx.restore(); T0(); capas(f)(t); };
    const negro = f => t => { fill('#101820'); f(t); };
    const ski = (put, t, x, z, o = {}) => skiSK(put, t, x, z, { espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI'], dir: -1, ...o });
    const E = [0, 1000, 1.5, -170, 40, -400, -150], EC = [60, 1000, 3.2, -230, 0, -200, -200], EM = [150, 1000, 2.3, -150, 20, -300, -150];
    const rec = (put, t, o = {}, x = -80, z = 1000) => recolectoraSK(put, t, x, z, o);
    const mesa = (put, t, o = {}) => (typeof hueMesaSK === 'function' ? hueMesaSK(put, t, 260, 985, { tapa: false, ...o }) : { tetera: [226, 73, 985], taza1: [296, 73, 985], tapa: [225, 133, 985], tablero: [260, 73, 985] });
    const sirve = u => sala(EM, (t, put) => { const M = mesa(put, t, { tetera: !(u > .2 && u < .9), servida: u > .7 }); rec(put, t, { anim: 'sirve', u, haciaM: M.tetera, hacia2M: M.taza1, dentro: true }); });
    const tapa = u => sala(EM, (t, put) => { const M = mesa(put, t, { tapa: u >= .7 ? undefined : false, servida: true }); rec(put, t, { anim: 'tapa', u, haciaM: M.tapa, dentro: true }); });
    const pliega = u => sala(EM, (t, put) => { const M = mesa(put, t, { plegada: u >= .45, tapa: undefined }); if (u < .6) { /* la mesa, puesta o plegada */ } rec(put, t, { anim: 'pliega', u, haciaM: [260, 73, 985] }); });
    const blup = u => sala(E, (t, put) => { const R = rec(put, t, { anim: 'blup', u, hacia: [330, 60] }, -160); ski(put, t, 420, 1000, { expr: 'alarma' }); if (R.figura) { const q = toPx(PJ(R.figura[0], -R.figura[1], 1000)); put(0, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#ff3060'; ctx.fillRect(q[0] - 6, q[1], 12, 2); ctx.restore(); T0(); }); } });
    const aplana = u => puerta([0, 1000, 1.5, -150, 30, -300, -150], (t, put) => { rec(put, t, { anim: 'aplana', u, hacia: [52, 10] }, 0, 1000); });
    const P = [
      ['con la figura dentro (o.dentro) y SKI al lado', 1.0, sala(E, (t, put) => { rec(put, t, { dentro: true }); ski(put, t, 330, 1000, { expr: 'alarma' }); })],
      ['sin la figura (como en el capítulo 4)', 1.0, sala(E, (t, put) => { rec(put, t); ski(put, t, 330, 1000); })],
      ['de cerca: la figura de pie entre los frascos, como en gelatina', 3.1, sala(EC, (t, put) => { rec(put, t, { dentro: true }); })],
      ['a oscuras (luz .6) · desliza con la figura dentro + su rastro', 4.2, sala(E, (t, put) => { recRastroSK(put, t, [[-900, 1500], [-600, 1250], [-380, 1040], [-200, 1000]], { ancho: 190 }); rec(put, t, { anim: 'desliza', dentro: true, luz: .6 }, -60); }, { osc: 1 })],
      ['sirve u=.2 (coge la tetera)', 1.0, sirve(.2)], ['sirve u=.4 (la lleva a la taza)', 1.0, sirve(.4)], ['sirve u=.56 (sirve: el chorro)', 1.0, sirve(.56)], ['sirve u=.85 (la devuelve)', 1.0, sirve(.85)],
      ['tapa u=.3 (se saca la tapa de dentro)', 1.0, tapa(.3)], ['tapa u=.55 (va hacia la tetera)', 1.0, tapa(.55)], ['tapa u=.78 (puesta)', 1.0, tapa(.78)],
      ['costados u=.5', 1.0, sala(E, (t, put) => { rec(put, t, { anim: 'costados', u: .5, dentro: true }); ski(put, t, 330, 1000); })],
      ['costados u=1 («No tengo con qué.»)', 1.3, sala(E, (t, put) => { rec(put, t, { anim: 'costados', u: 1, dentro: true, habla: true }); ski(put, t, 330, 1000); })],
      ['senalaFrasco u=.6 (la copia, en un frasco)', 1.0, sala(EC, (t, put) => { rec(put, t, { anim: 'senalaFrasco', u: .6, dentro: true }); })],
      ['senalaFrasco u=1 + Brusca: el lametón en R.costado', 1.0, sala([150, 1000, 2.4, -140, 20, -300, -150], (t, put) => { const R = rec(put, t, { anim: 'senalaFrasco', u: 1, dentro: true }); monstruoSK(put, t, 'brusca', R.costado[0] + 62, 995, { anim: 'lameton', i: 3, dir: -1 }); })],
      ['… y la cara de asco', 1.0, sala([150, 1000, 2.4, -140, 20, -300, -150], (t, put) => { const R = rec(put, t, { copia: true, dentro: true }); monstruoSK(put, t, 'brusca', R.costado[0] + 66, 995, { anim: 'asco', i: 1, dir: -1 }); })],
      ['blup u=.2 (toma aire)', 1.0, blup(.2)], ['blup u=.45 (la figura abulta el costado)', 1.0, blup(.45)], ['blup u=.58 (¡blup!)', 1.0, blup(.58)], ['blup u=.75 (vuela, con baba)', 1.0, blup(.75)], ['blup u=1 (en o.hacia: suéltala tú; la raya roja es R.figura)', 1.0, blup(1)],
      ['verguenza u=.4', 1.0, sala(E, (t, put) => { rec(put, t, { anim: 'verguenza', u: .4 }); ski(put, t, 330, 1000); })],
      ['verguenza u=1 («Yo. Con prisa.»)', 1.0, sala(E, (t, put) => { rec(put, t, { anim: 'verguenza', u: 1 }); ski(put, t, 330, 1000); })],
      ['pliega u=.28 (alarga el seudópodo)', 1.0, pliega(.28)], ['pliega u=.5 (aplastada: la mesa plegada)', 1.0, pliega(.5)], ['pliega u=.75 (se la lleva)', 1.0, pliega(.75)], ['pliega u=1 → o.mesa: la lleva dentro', 1.0, sala(EM, (t, put) => { rec(put, t, { mesa: true }); })],
      ['aplana u=.12', 1.0, aplana(.12)], ['aplana u=.3 (plana)', 1.0, aplana(.3)], ['aplana u=.55 (se escurre por la rendija)', 1.0, aplana(.55)], ['aplana u=.8 (queda la chistera)', 1.0, aplana(.8)], ['aplana u=.9 (vuelve por ella)', 1.0, aplana(.9)], ['aplana u=.95', 1.0, aplana(.95)],
      ['el tarro: 6,3 kg tachado y 7,1 kg (inserto ×12)', 1.0, negro(t => { recTarroSK(null, t, 0, 0, { pantalla: [W * .3, H * .95, 12], kg: '6,3 kg', kg2: '7,1 kg' }); recTarroSK(null, t, 0, 0, { pantalla: [W * .72, H * .95, 12], kg: '6,3 kg', kg2: '7,1 kg', tacha: 1, escribe: 1 }); })],
      ['lapiz u=1, tarro fuera (6,3 → 7,1)', 1.3, sala(E, (t, put) => { rec(put, t, { anim: 'lapiz', u: 1, tarro: 1, kg: '6,3 kg', kg2: '7,1 kg', tacha: 1, escribe: .7 }); ski(put, t, 480, 1000); })],
    ].filter(([rot]) => !filtro || rot.includes(filtro));
    const cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360, rows = Math.ceil(P.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d');
    g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
    const ms = [];
    P.forEach(([rot, t, f], i) => { window.__prueba = f; const t1 = performance.now(); window.__seek(t, 2); ms.push(((performance.now() - t1) / 3).toFixed(1)); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
      g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
    window.__prueba = null; console.log('ms por cuadro (con caché fría en el primero): ' + ms.join(' '));
    return S.toDataURL('image/png'); }, { filtro, grande });
  const nombre = filtro ? `rec5_${filtro.replace(/[^a-z0-9]+/gi, '_')}.png` : 'hoja_recolectora5.png';
  fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64'));
  console.log(nombre, '· errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

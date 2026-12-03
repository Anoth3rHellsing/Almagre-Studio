/* SKI · capítulo 3 · hoja de la Vieja (agente K2, ../src/13_vieja.js) y de la utilería de SKI.
   uso: SK_TAG=k2 node pruebas/vieja.js [filtro]      → pruebas/out/hoja_vieja.png (3 columnas, cada plano con su rótulo)
        filtro: parte del rótulo (p. ej. «ojo») para sacar solo esos planos en pruebas/out/vieja_<filtro>.png
   Sobre el desierto de 21_setas.js (desiertoAsomaSK) mientras no estén las dunas de E1. Mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap3${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 420000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const url = await p.evaluate(filtro => {
    /* cada plano: [rótulo, t, (put, t) => {…}]; el desierto de fondo y la cámara los pone desierto(enc) */
    const des = (enc, f, o = {}) => t => { camSet(cEnc(...enc)); desiertoAsomaSK(put, t, { post: false, ...o, items: (put_, tt, D) => f(put_, tt, D) }); };
    const negro = f => t => { fill('#0b0a10'); f(t); };
    const ski = (put_, t, x, z, o = {}) => skiSK(put_, t, x, z, { espada: 'ganga', parches: ['pecho', 'brazo', 'hombro'], luz: { col: [255, 226, 170], a: .3, modo: 'screen' }, ...o });
    const P = [
      ['aleta: cruza la arena (estela, surco, ola de proa) · SKI delante', 2.0, des([0, 2200, .5, -200, 60, 0, -60], (put_, t) => { aletaSK(put_, t, -300 + t * 300, 2200, {}); ski(put_, t, -620, 1250, { anim: 'reposo', expr: 'alarma' }); })],
      ['aleta: viene de frente (rumbo −π/2)', 2.0, des([0, 1500, .7, -150, 60, 0, -50], (put_, t) => { aletaSK(put_, t, 120, 1500, { rumbo: -PI / 2 }); })],
      ['aleta: asoma 0.5, a la izquierda, al amanecer', 2.0, des([0, 1400, .7, -100, 80, 0, -50], (put_, t) => { aletaSK(put_, t, 0, 1400, { dir: -1, asoma: .5, luz: 'amanecer' }); })],
      ['lomo: sale de la arena (t0, chorros de arena) + SKI', 1.0, des([0, 3000, .5, -300, 40, 0, -60], (put_, t) => { lomoSK(put_, t, 0, 3000, { t0: 0 }); ski(put_, t, -700, 1700, { anim: 'reposo', expr: 'alarma' }); })],
      ['lomo: asoma 0.5, resopla, dir −1', .6, des([0, 3000, .5, -200, 80, 0, -60], (put_, t) => { lomoSK(put_, t, 0, 3000, { asoma: .5, resopla: [0], dir: -1 }); })],
      ['ojo cerrado (abre 0), SKI delante: «…Hola.»', 1, des([0, 1400, .8, -420, -20, 0, -60], (put_, t) => { ojoSK(put_, t, 250, 500, 1400, { abre: 0 }); ski(put_, t, -330, 800, { anim: 'reposo', expr: 'sarcasmo' }); })],
      ['ojo abriéndose (abre .45, t0: cae arena)', .7, des([0, 1400, .8, -420, -20, 0, -60], (put_, t) => { ojoSK(put_, t, 250, 500, 1400, { abre: .45, t0: 0 }); ski(put_, t, -330, 800, { anim: 'reposo', expr: 'alarma' }); })],
      ['ojo abierto, enfado 1, mira a SKI ([−.6, .5])', .3, des([0, 1400, .8, -420, -20, 0, -60], (put_, t) => { ojoSK(put_, t, 250, 500, 1400, { abre: 1, mira: [-.6, .5] }); ski(put_, t, -330, 800, { anim: 'reposo', expr: 'alarma' }); })],
      ['ojo: capa de pantalla (o.pantalla), enfado 0, mira al frente', .3, negro(t => ojoSK(null, t, 0, 0, 0, { abre: .9, enfado: 0, mira: [.6, 0], pantalla: [W * .4, H / 2, H / 600] }))],
      ['boca abre .35 · SKI delante', .5, des([0, 1800, .75, -500, 30, 0, -60], (put_, t) => { bocaSK(put_, t, 0, 0, 1800, { abre: .35 }); ski(put_, t, 150, 1100, { anim: 'reposo', expr: 'alarma' }); })],
      ['boca abierta (1): el túnel de barbas', .5, des([0, 1800, .75, -500, 30, 0, -60], (put_, t) => { bocaSK(put_, t, 0, 0, 1800, { abre: 1 }); ski(put_, t, -250, 1100, { anim: 'reposo', expr: 'alarma' }); })],
      ['boca traga a SKI (vieTragaSK)', 1.0, des([0, 1800, .75, -500, 30, 0, -60], (put_, t) => { const R = bocaSK(put_, t, 0, 0, 1800, { abre: 1, traga: 0 }); const q = vieTragaSK(t, .4, [-200, 0, 1300], R); if (q) ski(put_, t, q.x, q.z, { y: q.y, k: q.k, anim: 'arrastrado', i: 1, rot: q.giro }); })],
      ['cola: sale', .35, des([0, 2200, .55, -350, 40, 0, -50], (put_, t) => { colaSK(put_, t, 0, 2200, { t0: 0 }); })],
      ['cola: barre (SKI salta)', 1.2, des([0, 2200, .55, -350, 40, 0, -50], (put_, t) => { colaSK(put_, t, 0, 2200, { t0: 0 }); ski(put_, t, 250, 1500, { anim: 'esquiva', i: 2 }); })],
      ['cola: ladeada, barriendo a la izquierda', 1.0, des([0, 2200, .55, -350, 40, 0, -50], (put_, t) => { colaSK(put_, t, 0, 2200, { t0: 0, dir: -1 }); })],
      ['salto: revienta la arena (t0 + 0.4)', .4, des([0, 6000, .2, -900, 120, 0, -60], (put_, t) => { saltoSK(put_, t, 0, 6000, { t0: 0 }); ski(put_, t, -900, 2200, { anim: 'reposo', expr: 'alarma' }); })],
      ['salto: en la cima, tapa el sol (silueta)', 2.7, t => { camSet(cEnc(0, 7000, .22, -1300, 120, 0, -30)); desiertoAsomaSK(put, t, { post: false, items: (put_, tt) => { saltoSK(put_, tt, 1780, 7000, { t0: 0, alto: 2600 }); ski(put_, tt, -500, 1300, { anim: 'alzar', i: 4, k: 1 }); } }); }],
      ['salto: bajando, con luz (sil: false)', 4.2, des([0, 6000, .2, -900, 120, 0, -60], (put_, t) => { saltoSK(put_, t, 0, 6000, { t0: 0, sil: false }); })],
      ['salto: la ola al caer (+1 s)', 6.4, des([0, 6000, .2, -600, 160, 0, -60], (put_, t) => { saltoSK(put_, t, 0, 6000, { t0: 0 }); ski(put_, t, -900, 3000, { anim: 'golpe', i: 1, k: 1 }); })],
      ['hunde: resopla, ofendida', .5, des([0, 2600, .5, -250, 80, 0, -60], (put_, t) => { hundeSK(put_, t, 0, 2600, { t0: 0 }); })],
      ['hunde: se va; la aleta, muy digna, la última', 3.7, des([0, 2600, .5, -250, 80, 0, -60], (put_, t) => { hundeSK(put_, t, -1000, 2600, { t0: 0 }); })],
      ['estornudo: abomba', .25, des([0, 5000, .17, -1100, 120, 0, -60], (put_, t) => { estornudoSK(put_, t, 0, 5000, { t0: 0 }); })],
      ['estornudo: géiser y lo que escupe (vieTiroSK)', 1.4, des([0, 5000, .17, -1500, 60, 0, -60], (put_, t) => { estornudoSK(put_, t, 0, 5000, { t0: 0 });
        [[.5, [-900, 4400], 'ski'], [.65, [1200, 4600], 'bola'], [.8, [-1800, 5200], 'bola']].forEach(([t0, hasta, q]) => { const T = vieTiroSK(t, { t0, base: [0, 5000], alto: 3200, hasta });
          if (!T) return; if (q === 'ski') ski(put_, t, T.x, T.z, { y: T.y, k: 2, anim: 'colgar', i: 0, rot: T.giro, sombra: false });
          else put_(T.z, () => { const [px, py] = toPx(PJ(T.x, -T.y - 90, T.z)), r = 90 * PS(T.z) * U; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(150,90,50)'; ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill(); ctx.restore(); T0(); }); }); })],
      ['estornudo: se desploma', 4.6, des([0, 5000, .17, -1100, 120, 0, -60], (put_, t) => { estornudoSK(put_, t, 0, 5000, { t0: 0 }); })],
      ['espadaViejaSK: vuelo hecho (5 instantes) y clavada', 1.6, des([0, 700, 1.3, -100, 200], (put_, t) => { for (const tt of [0, .3, .6, .9, 1.2]) espadaViejaSK(put_, tt, 0, 0, 700, { desde: [-260, 40, 700], hasta: [230, 700], t0: 0, dur: 1.4, estela: true });
        espadaViejaSK(put_, t, 0, 0, 700, { desde: [-260, 40, 700], hasta: [230, 700], t0: 0, dur: 1.4 }); ski(put_, t, -300, 720, { anim: 'rodarDuna', i: 3, espada: 'ninguna' }); })],
      ['empuñaduraSK clavada y tumbada · Ganga y la vieja clavadas', .5, des([0, 500, 1.9, -40, 200], (put_, t) => { empunaduraSK(put_, t, -120, 500, {}); empunaduraSK(put_, t, -40, 500, { ang: PI / 2 });
        espadaViejaSK(put_, t, 60, 0, 500, { clavada: true, ang: .2 }); espadaViejaSK(put_, t, 140, 0, 500, { clavada: true, ang: -.2, tipo: 'ganga', doblez: .4 }); espadaViejaSK(put_, t, 0, 90, 480, { tipo: 'ganga', vel: 1, t0: 0 }); })],
    ].filter(([rot]) => !filtro || rot.includes(filtro));
    const cols = 3, tw = 640, th = 360, rows = Math.ceil(P.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d');
    g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
    const ms = [];
    P.forEach(([rot, t, f], i) => { window.__prueba = f; const t1 = performance.now(); window.__seek(t, 2); ms.push(((performance.now() - t1) / 3).toFixed(1)); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
      g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
    window.__prueba = null; console.log('ms por cuadro (con caché fría en el primero):', ms.join(' '));
    return S.toDataURL('image/png'); }, filtro);
  const nombre = filtro ? `vieja_${filtro.replace(/[^a-z0-9]+/gi, '_')}.png` : 'hoja_vieja.png';
  fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre);
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  await b.close();
})();

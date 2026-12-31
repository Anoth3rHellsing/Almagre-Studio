/* SKI · capítulo 6 · hojas de diseño de los juguetes de la Casa (agente K3, ../src/17_juguetes.js).
   uso: SK_TAG=k3 node pruebas/juguetes.js [partes]      partes: juguetes, raton, util, boca (por defecto, las cuatro)
        SOLO=coronel,tropa …  solo esas escenas (→ hoja_<parte>_<escenas>.png) · GRANDE=1  cada escena a 1280 × 720 (para mirarla de cerca)
        COSTE=1  mide el coste por cuadro de lo caro (ms) · INFO=1  imprime las medidas y los anclajes
   Salida en pruebas/out/:
     hoja_juguetes.png     todos, con SKI al lado para la escala; sus animaciones; la cuerda a 1, a .5 y a 0
     hoja_raton.png        el Ratón: dormido, el ojo, la persecución, la boca, el mordisco y lo de después
     hoja_utileria6.png    la utilería suelta y los insertos
     hoja_bocadillos6.png  los cuatro bocadillos nuevos, normales, frenándose y parados
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'juguetes,munecas,raton,util,boca').split(','), solo = (process.env.SOLO || '').split(',').filter(Boolean), grande = !!process.env.GRANDE;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently/.test(m.text())) errs.push('console: ' + m.text()); });
  const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap6${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const guarda = (nombre, url) => { fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log('→', nombre); };
  const HOJAS = {
    juguetes: [['el reparto, con SKI (escala)', 'reparto', {}, 30],
      ['el Coronel de cerca: reposo · habla · frente · sin casco', 'coronel', {}, 30.2], ['anda (8 cuadros)', 'anda', {}, 30], ['repasa · daVuelta (u = 0 .25 .5 .75 1)', 'vuelta', {}, 30],
      ['busca · sinCuerda · sacudido · cuadra · senala', 'coronel2', {}, 30.3], ['firma · poneGorro · daBotones (u = .3 .6 .9)', 'coronel3', {}, 30], ['pasaRevista · carga · baila (suelto 0 / .5 / 1)', 'coronel4', {}, 30.4],
      ['la tropa desfila (24) · el último, pieEnAire', 'tropa', {}, 31], ['firme en fila · el «ooooh» (gira)', 'firme', {}, 30], ['a la carga · bailan', 'carga', {}, 30.6],
      ['ordenanzas: recogen (u = .2 .5 .8 1)', 'camilla', {}, 30.2], ['el carro con diez · sacude al Coronel · traeSaco', 'carro', {}, 30.5],
      ['la cuerda a 1 · .5 · .2 · 0 (misma fase)', 'cuerda', {}, 30.7], ['de noche (o.noche 0 / .5 / 1)', 'noche', {}, 30], ['los anclajes (cruces)', 'anclas', {}, 30],
      ['Serrín: espera · tira · cobra · cansado (con serrín 1)', 'serrin', {}, 30], ['tira (i = 0 2 4 6) · cobra (u .25 .55 .9)', 'serrin2', {}, 30.2], ['el serrín: 0 · .4 · 1 (el hilillo y el montón)', 'serrin3', {}, 30.37],
      ['el Tentetieso: quieto (con SKI) · empujado u .3 .7 1', 'tente', {}, 30], ['vuelve: +0,1 · +0,3 · +0,45 (cabezazo) · +0,8 · +2 s', 'tente2', {}, 30], ['de noche · cuerda 0 · anclajes', 'tente3', {}, 30]],
    munecas: [['la Marquesa: sentada · mira -1 / 1 · de frente · parpadea', 'marquesa', {}, 30], ['alarga (u .3 .7 1) · toca · tocaGrieta (.5, 1)', 'marquesa2', {}, 30], ['poneTapete · daBotones · senala · sinCuerda · baja · baila 0 / 1', 'marquesa3', {}, 30.3],
      ['las doce, de frente, detrás de la mesa (mira -1)', 'corte', { mira: -1 }, 30], ['las doce de perfil · en pie', 'corte1', {}, 30], ['desmayo (u .2 .6 1), de frente y de perfil · echaTerron', 'corte2', {}, 30], ['anda · traeSaco · carga · baila', 'corte3', {}, 30.4]],
    raton: [['el Ratón quieto, con SKI (escala)', 'r_escala', {}, 30], ['duerme (respira 0 / 1)', 'r_duerme', {}, 30], ['abreOjo (u .5 · 1)', 'r_abreojo', {}, 30],
      ['persigue (galope: i 0 / 4)', 'r_persigue', {}, 30], ['persigue de frente: llena el hueco, bigotes de pared a pared', 'r_frente', {}, 30.3], ['abreBoca (u 1) encima de SKI', 'r_abreboca', {}, 30],
      ['muerde (u 1): el antebrazo de SKI (cruz: R.boca)', 'r_muerde', {}, 30], ['mastica (u .3 · .55)', 'r_mastica', {}, 30], ['caraRara (u .5)', 'r_cararara', {}, 30.2],
      ['escupe (u .3 · .7)', 'r_escupe', {}, 30], ['retrocede (frotándose el hocico)', 'r_retrocede', {}, 30.1], ['cuenta · ordena', 'r_cuenta', {}, 30.2],
      ['mira (ve que falta la Llave)', 'r_mira', {}, 30], ['de noche', 'r_noche', {}, 30], ['los anclajes', 'r_anclas', {}, 30]],
    util: [['a mano: gorro · tapete 0/1 · bolsa 40/20/5/0 · botones · terrón (con SKI)', 'u_mano', {}, 30], ['la Llave: suelo · ariete · pared (giro 0 · .8 · 1.4 · 2.4)', 'u_llave', {}, 30],
      ['el cepo armado (u 0, dir −1, la Llave en la paleta) con SKI', 'u_cepo', {}, 30], ['el cepo cerrándose: u .35 · .7 · 1 (sin Llave)', 'u_cepo2', {}, 30], ['el tesoro de E4: cepo [0,560,1200], anilla (cruz roja: la de E4), Ratón z 1290', 'u_tesoro', {}, 30],
      ['la montaña n 0·8·20·40 · los sacos (6) · un saco', 'u_montana', {}, 30], ['la mesa del té · el parte · el cojín · el clavo · el dedal', 'u_mesa', {}, 30],
      ['la canica rodando (giro) · de noche · el hilo', 'u_canica', {}, 30], ['la placa (400×530) con SKI y la Llave en la cerradura · papel .5 · noche', 'u_placa', {}, 30],
      ['insertos: clavo · cojín', 'u_ins1', {}, 30], ['insertos: contrato del regimiento (u .6) · de la Marquesa (firmado)', 'u_ins2', {}, 30], ['insertos: parte (mordido .3) · placa (papel .7) · taza', 'u_ins3', {}, 30]],
    boca: [['el Coronel (hojalata, a media frase)', 'b_l', { who: 'coronel', txt: 'Esta casa tenía una Llave. Nos la robaron los de abajo.', mood: 'hojalata', dt: 1.4 }, 30],
      ['el Coronel frenando (frena 2, al final)', 'b_l', { who: 'coronel', txt: 'Nos la robaron las de arriba.', mood: 'hojalata', frena: 2, u: .85 }, 30],
      ['el Coronel CONGELADO (para)', 'b_l', { who: 'coronel', txt: 'Sin ella, mis hombres se p... se pa', mood: 'cuerda', frena: 2, para: true, dt: 'fin' }, 30],
      ['la tropa (cuerda, frena 3)', 'b_l', { who: 'tropa', txt: 'Oooooooooooooooh...', mood: 'cuerda', frena: 3, u: .7 }, 30],
      ['la tropa CONGELADA (para)', 'b_l', { who: 'tropa', txt: 'Un... dos... Un... dos... Un... d', mood: 'cuerda', frena: 2, para: true, dt: 'fin' }, 30],
      ['la Marquesa (biscuit)', 'b_l', { who: 'marquesa', txt: 'Tráigamela. Pago el doble. De lo que paguen ellos.', mood: 'biscuit', dt: 2.2 }, 30],
      ['la Marquesa CONGELADA (para)', 'b_l', { who: 'marquesa', txt: '¡Antes me romp', mood: 'biscuit', frena: 3, para: true, dt: 'fin' }, 30],
      ['Serrín (fieltro)', 'b_l', { who: 'serrin', txt: '¿Sube o baja?', mood: 'fieltro', dt: .7 }, 30],
      ['Serrín, terminado (sin cuerda: la llave gira igual)', 'b_l', { who: 'serrin', txt: 'Un botón.', mood: 'fieltro', dt: 1.6 }, 30]],
  };
  for (const parte of (process.env.COSTE && !process.argv[2] ? [] : partes)) { if (!HOJAS[parte]) continue;
    const ESC = HOJAS[parte].filter(e => !solo.length || solo.includes(e[1])); if (!ESC.length) continue; const cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360;
    const url = await p.evaluate(({ ESC, cols, tw, th }) => {
      const rows = Math.ceil(ESC.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      const suelo = (noche, z0 = 300, z1 = 4000) => { fill(noche ? '#141c30' : '#6d6258'); put(z1 + 1, () => { const a = toPx(PJ(-4000, 0, z1)), b = toPx(PJ(4000, 0, z1)), c = toPx(PJ(4000, 0, z0)), d = toPx(PJ(-4000, 0, z0));
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = noche ? '#232c42' : '#a08a6c'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...c); ctx.lineTo(...d); ctx.fill(); ctx.restore(); }); };
      const caja = (x0, y0, x1, y1, z, col, zs) => put(zs ?? z, () => { const a = toPx(PJ(x0, -y1, z)), b = toPx(PJ(x1, -y0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(Math.round(a[0]), Math.round(a[1]), Math.round(b[0] - a[0]), Math.round(b[1] - a[1])); ctx.restore(); });
      const marca = (P, col = '#0f0') => { if (!P) return; put(P[2] - 5, () => { const [fx, fy] = pxFoot(P[0], P[1], P[2]); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(fx - 6, fy, 13, 1); ctx.fillRect(fx, fy - 6, 1, 13); ctx.restore(); }); };
      const SKI0 = { casco: false, espada: 'ganga', parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI'] };
      const cam = (x, z, ps, yc = -80) => camSet(cEnc(x, z, ps, yc, 40));
      const scene = (tipo, o) => t => {
        POS = {};
        if (tipo === 'reparto') { cam(0, 1000, 1.25, -90); suelo(0); skiSK(put, t, -560, 1000, { ...SKI0 }); jugCoronelSK(put, t, -400, 1000, {}); jugSoldadoSK(put, t, -270, 1000, {}); jugOrdenanzaSK(put, t, -160, 1000, {}); }
        else if (tipo === 'coronel') { cam(0, 420, 2.7, -84); suelo(0); skiSK(put, t, -260, 420, { ...SKI0 }); jugCoronelSK(put, t, -120, 420, { cuerda: 1 }); jugCoronelSK(put, t, 10, 420, { habla: true, cuerda: 1 }); jugCoronelSK(put, t, 140, 420, { vista: 'frente' }); jugCoronelSK(put, t, 260, 420, { anim: 'sinCasco', dir: -1 }); }
        else if (tipo === 'anda') { cam(0, 520, 2.1, -84); suelo(0); for (let i = 0; i < 8; i++) jugCoronelSK(put, t, -420 + i * 120, 520, { anim: 'anda', i }); }
        else if (tipo === 'vuelta') { cam(0, 620, 1.75, -84); suelo(0); [.3, .6, 1].forEach((u, j) => jugCoronelSK(put, t, -640 + j * 110, 620, { anim: 'repasa', u })); [0, .25, .5, .75, 1].forEach((u, j) => { const R = jugCoronelSK(put, t, -200 + j * 150, 620, { anim: 'daVuelta', u }); marca(R.llave, '#ff0'); }); }
        else if (tipo === 'coronel2') { cam(0, 620, 1.75, -84); suelo(0); jugCoronelSK(put, t, -600, 620, { anim: 'busca', cuerda: 1 }); jugCoronelSK(put, t, -470, 620, { anim: 'busca', cuerda: 1, fase: .5 }); [.4, 1].forEach((u, j) => jugCoronelSK(put, t, -330 + j * 120, 620, { anim: 'sinCuerda', u }));
          jugCoronelSK(put, t, -60, 620, { anim: 'sacudido', cuerda: 1 }); jugCoronelSK(put, t, 70, 620, { anim: 'sacudido', cuerda: 1, lev: 1 }); [.5, 1].forEach((u, j) => jugCoronelSK(put, t, 210 + j * 120, 620, { anim: 'cuadra', u })); [.5, 1].forEach((u, j) => jugCoronelSK(put, t, 470 + j * 130, 620, { anim: 'senala', u })); }
        else if (tipo === 'coronel3') { cam(0, 620, 1.75, -84); suelo(0); [.3, .6, .9].forEach((u, j) => { jugCoronelSK(put, t, -640 + j * 130, 620, { anim: 'firma', u }); jugCoronelSK(put, t, -210 + j * 130, 620, { anim: 'poneGorro', u }); jugCoronelSK(put, t, 220 + j * 150, 620, { anim: 'daBotones', u }); }); }
        else if (tipo === 'coronel4') { cam(0, 620, 1.75, -84); suelo(0); jugCoronelSK(put, t, -620, 620, { anim: 'pasaRevista', cuerda: 1 }); jugCoronelSK(put, t, -490, 620, { anim: 'pasaRevista', cuerda: 1, ins: 1 }); jugCoronelSK(put, t, -330, 620, { anim: 'carga', cuerda: 1 }); jugCoronelSK(put, t, -170, 620, { anim: 'carga', cuerda: 1, fase: .3 });
          [0, .5, 1].forEach((s, j) => { jugCoronelSK(put, t, 20 + j * 240, 620, { anim: 'baila', cuerda: 1, suelto: s }); jugCoronelSK(put, t, 130 + j * 240, 620, { anim: 'baila', cuerda: 1, suelto: s, fase: .25 }); }); }
        else if (tipo === 'tropa') { cam(0, 1100, 1.05, -120); suelo(0); for (let f = 0; f < 3; f++) jugTropaSK(put, t, 620 - f * 20, 900 + f * 130, 8, { anim: 'desfila', dx: -150, cuerda: 1, cada: i => (f === 2 && i === 7 ? { anim: 'pieEnAire' } : {}) }); }
        else if (tipo === 'firme') { cam(0, 760, 1.5, -84); suelo(0); jugTropaSK(put, t, -640, 760, 6, { anim: 'firme', dx: 80 }); jugTropaSK(put, t, 0, 760, 7, { anim: 'oooh', dx: 95, cada: i => ({ gira: (i - 3) / 3 }) }); }
        else if (tipo === 'carga') { cam(0, 760, 1.5, -84); suelo(0); jugTropaSK(put, t, -180, 760, 5, { anim: 'carga', dx: -105, cuerda: 1, cada: i => ({ fase: i * .13 }) }); jugTropaSK(put, t, 60, 760, 5, { anim: 'baila', dx: 130, cuerda: 1, cada: i => ({ fase: i * .2, dir: i % 2 ? -1 : 1 }) }); }
        else if (tipo === 'camilla') { cam(0, 760, 1.45, -84); suelo(0); [.2, .5, .8, 1].forEach((u, j) => jugCamillaSK(put, t, -620 + j * 400, 760, { u, cuerda: 1 })); }
        else if (tipo === 'carro') { cam(0, 760, 1.5, -84); suelo(0); const C = jugCarroSK(put, t, -430, 760, { n: 10 }); marca(C.lanza, '#ff0'); marca(C.tope, '#0ff'); jugCarroSK(put, t, -130, 760, { n: 3, dist: 40 });
          jugCoronelSK(put, t, 120, 760, { anim: 'sacudido', cuerda: 1 }); jugOrdenanzaSK(put, t, 60, 760.5, { anim: 'sacude', cuerda: 1 }); jugOrdenanzaSK(put, t, 330, 760, { anim: 'traeSaco', cuerda: 1 }); jugOrdenanzaSK(put, t, 500, 760, { anim: 'traeSaco', cuerda: 1, fase: .4 }); }
        else if (tipo === 'cuerda') { cam(0, 620, 1.75, -84); suelo(0); [1, .5, .2, 0].forEach((c, j) => { jugCoronelSK(put, t, -620 + j * 330, 620, { anim: 'anda', cuerda: c, t0c: 28 }); jugSoldadoSK(put, t, -500 + j * 330, 620, { anim: 'baila', cuerda: c, t0c: 28 }); }); }
        else if (tipo === 'noche') { cam(0, 620, 1.75, -84); suelo(1); [0, .5, 1].forEach((n, j) => { jugCoronelSK(put, t, -520 + j * 400, 620, { noche: n }); jugSoldadoSK(put, t, -400 + j * 400, 620, { noche: n, anim: 'firme' }); jugOrdenanzaSK(put, t, -290 + j * 400, 620, { noche: n }); }); }
        else if (tipo === 'anclas') { cam(0, 420, 2.7, -84); suelo(0); [['reposo', {}], ['senala', { u: 1 }], ['carga', { i: 2 }], ['traeSaco', { i: 0 }]].forEach(([anim, oo], j) => { const R = (j === 3 ? jugOrdenanzaSK : jugCoronelSK)(put, t, -300 + j * 200, 420, { anim, ...oo });
          for (const k of ['mano', 'manoL', 'hombro', 'espalda']) marca(R[k], '#0f0'); marca(R.cabeza, '#0ff'); marca(R.frente, '#f0f'); marca(R.pecho, '#ff0'); marca(R.cintura, '#f80'); marca(R.boca, '#fff'); marca(R.llave, '#f00'); marca(R.punta, '#08f'); marca(R.gorro, '#f08'); marca(R.saco, '#8f0'); }); }
        else if (tipo === 'marquesa') { cam(0, 420, 2.7, -70); suelo(0); skiSK(put, t, -270, 420, { ...SKI0 }); const X = [-150, -40, 70, 180, 280], O = [{}, { mira: -1 }, { mira: 1 }, { vista: 'frente', mira: 1 }, { parp: 1, dir: -1 }];
          X.forEach((x, j) => { caja(x - 22, 0, x + 22, 40, 425, '#5a4030'); const R = jugMarquesaSK(put, t, x, 420, O[j]); if (j === 0) { marca(R.mejilla, '#0f0'); marca(R.llave, '#f00'); } }); }
        else if (tipo === 'marquesa2') { cam(0, 520, 2.2, -70); suelo(0); const L = [['alarga', .3], ['alarga', .7], ['alarga', 1], ['toca', .1], ['toca', .3], ['tocaGrieta', .5], ['tocaGrieta', 1]];
          L.forEach(([anim, u], j) => { const x = -480 + j * 160; caja(x - 22, 0, x + 22, 40, 525, '#5a4030'); const R = jugMarquesaSK(put, t, x, 520, { anim, u }); marca(R.mano, '#0f0'); }); }
        else if (tipo === 'marquesa3') { cam(0, 520, 2.2, -70); suelo(0); const L = [['poneTapete', { u: .5 }], ['daBotones', { u: .5 }], ['senala', { u: 1 }], ['sinCuerda', { u: 1, cuerda: 0 }], ['baja', { cuerda: 1 }], ['baila', { cuerda: 1 }], ['baila', { cuerda: 1, suelta: 1 }]];
          L.forEach(([anim, oo], j) => { const x = -480 + j * 160; if (j < 4) caja(x - 22, 0, x + 22, 40, 525, '#5a4030'); jugMarquesaSK(put, t, x, 520, { anim, ...oo }); }); }
        else if (tipo === 'corte') { cam(0, 760, 1.5, -70); suelo(0); const S = []; for (let i = 0; i < 12; i++) S.push([-605 + i * 110, 760]); S.forEach(s => caja(s[0] - 22, 0, s[0] + 22, 40, 765, '#5a4030')); caja(-680, 0, 680, 62, 720, '#e8e0d0');
          jugCorteSK(put, t, S, { vista: 'frente', mira: o.mira, cada: i => (i === 5 ? { mira: 0 } : i === 8 ? { parp: 1 } : {}) }); }
        else if (tipo === 'corte1') { cam(0, 760, 1.5, -70); suelo(0); const S = []; for (let i = 0; i < 12; i++) S.push([-605 + i * 110, 760]); S.forEach((s, i) => i < 6 && caja(s[0] - 22, 0, s[0] + 22, 40, 765, '#5a4030'));
          jugCorteSK(put, t, S, { cada: i => (i < 6 ? { mira: i % 3 - 1 } : { anim: 'enPie', dir: i % 2 ? -1 : 1 }) }); }
        else if (tipo === 'corte2') { cam(0, 620, 1.8, -70); suelo(0); [.2, .6, 1].forEach((u, j) => { const x = -560 + j * 130; caja(x - 22, 0, x + 22, 40, 625, '#5a4030'); jugMunecaSK(put, t, x, 620, { sem: 3, anim: 'desmayo', u, vista: 'frente' }); const x2 = -130 + j * 150; caja(x2 - 22, 0, x2 + 22, 40, 625, '#5a4030'); const R = jugMunecaSK(put, t, x2, 620, { sem: 7, anim: 'desmayo', u }); marca(R.plato, '#ff0'); });
          [.4, .7].forEach((u, j) => { const x = 380 + j * 150; caja(x - 22, 0, x + 22, 40, 625, '#5a4030'); jugMunecaSK(put, t, x, 620, { sem: 9, anim: 'echaTerron', u }); }); }
        else if (tipo === 'corte3') { cam(0, 620, 1.8, -70); suelo(0); jugMunecaSK(put, t, -560, 620, { sem: 0, anim: 'anda', cuerda: 1 }); jugMunecaSK(put, t, -430, 620, { sem: 4, anim: 'traeSaco', cuerda: 1 }); jugMunecaSK(put, t, -290, 620, { sem: 2, anim: 'carga', cuerda: 1 }); jugMunecaSK(put, t, -160, 620, { sem: 8, anim: 'carga', cuerda: 1, fase: .4 });
          [1, 5, 10].forEach((sem, j) => { jugMunecaSK(put, t, 60 + j * 200, 620, { sem, anim: 'baila', cuerda: 1, suelta: j / 2, dir: -1, fase: j * .2 }); jugSoldadoSK(put, t, 10 + j * 200, 620.5, { anim: 'baila', cuerda: 1, suelto: j / 2, fase: j * .2 }); }); }
        else if (tipo === 'serrin') { cam(0, 420, 2.7, -90); suelo(0); skiSK(put, t, -300, 420, { ...SKI0 }); jugSerrinSK(put, t, -170, 420, {}); jugSerrinSK(put, t, -30, 420, { anim: 'tira' }); jugSerrinSK(put, t, 110, 420, { anim: 'cobra', u: .55 }); jugSerrinSK(put, t, 250, 420, { anim: 'cansado', serrin: 1 }); }
        else if (tipo === 'serrin2') { cam(0, 560, 2.0, -90); suelo(0); [0, 2, 4, 6].forEach((i, j) => jugSerrinSK(put, t, -560 + j * 130, 560, { anim: 'tira', i })); [.25, .55, .9].forEach((u, j) => { const R = jugSerrinSK(put, t, 0 + j * 150, 560, { anim: 'cobra', u }); marca(R.boton, '#ff0'); marca(R.manoL, '#0f0'); }); }
        else if (tipo === 'serrin3') { cam(0, 420, 2.7, -90); suelo(0); [0, .4, 1].forEach((s, j) => { const R = jugSerrinSK(put, t, -200 + j * 170, 420, { anim: j === 2 ? 'cansado' : 'espera', serrin: s }); marca(R.costura, '#f0f'); marca(R.mano, '#0f0'); marca(R.cabeza, '#0ff'); }); }
        else if (tipo === 'tente') { cam(0, 520, 2.2, -84); suelo(0); skiSK(put, t, -420, 520, { ...SKI0 }); jugTentetiesoSK(put, t, -300, 520, {}); [.3, .7, 1].forEach((u, j) => jugTentetiesoSK(put, t, -100 + j * 190, 520, { anim: 'empujado', u })); }
        else if (tipo === 'tente2') { cam(0, 620, 1.8, -84); suelo(0); [.1, .3, .45, .8, 2].forEach((d, j) => { const R = jugTentetiesoSK(put, t, -420 + j * 200, 620, { anim: 'vuelve', t0: t - d }); marca(R.cabeza, R.golpe ? '#f00' : '#0ff'); }); }
        else if (tipo === 'tente3') { cam(0, 520, 2.2, -84); suelo(1); jugTentetiesoSK(put, t, -300, 520, { noche: 1 }); jugTentetiesoSK(put, t, -60, 520, { anim: 'vuelve', t0: 29.7, cuerda: 0, t0c: 29.8 }); const R = jugTentetiesoSK(put, t, 200, 520, { anim: 'empujado', u: .5, lado: -1, dir: -1 }); marca(R.cabeza, '#0ff'); marca(R.frente, '#f0f'); marca(R.pies, '#ff0'); }
        else if (tipo === 'u_mano') { cam(-40, 300, 3.4, -50); suelo(0); skiSK(put, t, -200, 300, { ...SKI0 }); jugUtilSK(put, 'gorro', -120, 300); jugUtilSK(put, 'tapete', -70, 300, { modo: 0 }); jugUtilSK(put, 'tapete', -20, 300, { modo: 1 });
          [40, 20, 5, 0].forEach((n, j) => jugUtilSK(put, 'bolsa', 40 + j * 40, 300, { n })); for (let c = 0; c < 7; c++) jugUtilSK(put, 'boton', -120 + c * 22, 280, { c }); jugUtilSK(put, 'boton', 50, 280, { canto: 1 }); jugUtilSK(put, 'terron', 80, 280); jugUtilSK(put, 'terron', 92, 282); }
        else if (tipo === 'u_llave') { cam(0, 560, 2.0, -84); suelo(0); skiSK(put, t, -560, 560, { ...SKI0 }); const A = jugLlaveGrandeSK(put, t, -380, 560, { modo: 'suelo' }); marca(A.anilla, '#f00'); marca(A.punta, '#0f0');
          const B = jugLlaveGrandeSK(put, t, -130, 560, { modo: 'ariete', y: 70, rot: .15 }); marca(B.anilla, '#f00'); [0, .8, 1.4, 2.4].forEach((g, j) => { const C = jugLlaveGrandeSK(put, t, 80 + j * 150, 560, { modo: 'pared', giro: g, y: 80 }); marca(C.anilla, '#f00'); marca(C.punta, '#0f0'); }); }
        else if (tipo === 'u_cepo') { cam(60, 900, 1.25, -70); suelo(0); [[0, 0, 900]].forEach(([u, x, z]) => { const R = jugCepoSK(put, t, x, z, { u, dir: -1, llave: u < 1 }); marca(R.arco, '#0ff'); marca(R.llave && R.llave.anilla, '#f00'); marca(R.paleta, '#ff0'); }); skiSK(put, t, -330, 800, { ...SKI0 }); }
        else if (tipo === 'u_cepo2') { cam(0, 1700, .72, -80); suelo(0); [[.35, -640, 1700], [.7, 0, 1700], [1, 640, 1700]].forEach(([u, x, z]) => { const R = jugCepoSK(put, t, x, z, { u, dir: -1, llave: u < 1 }); marca(R.arco, '#0ff'); }); }
        else if (tipo === 'u_tesoro') { cam(0, 2400, .5, -500); suelo(0); caja(-520, 0, 520, 560, 1020, '#8a7058', 1490); const R = jugCepoSK(put, t, 0, 1200, { y: 560, dir: -1 }); marca(R.llave.anilla, '#0f0'); marca([-170, 596, 1200], '#f00');
          jugRatonSK(put, t, 0, 1290 + 200, { anim: 'duerme', y: 560 }); skiSK(put, t, -700, 600, { ...SKI0 }); }
        else if (tipo === 'u_montana') { cam(0, 1500, .75, -200); suelo(0); [0, 8, 20, 40].forEach((n, j) => jugMontanaSK(put, t, -900 + j * 420 + (j === 3 ? 140 : 0), 1500, { n })); jugSacosSK(put, t, 900, 1300, 6); jugUtilSK(put, 'saco', 600, 1200); skiSK(put, t, 500, 1200, { ...SKI0 }); }
        else if (tipo === 'u_mesa') { cam(0, 420, 2.7, -70); suelo(0); skiSK(put, t, -320, 420, { ...SKI0 }); jugUtilSK(put, 'taza', -210, 400); jugUtilSK(put, 'tetera', -160, 420); jugUtilSK(put, 'pastas', -100, 400); jugUtilSK(put, 'servilleta', -60, 400); jugUtilSK(put, 'servilleta', -30, 400, { mordida: 1 });
          jugUtilSK(put, 'terron', -10, 395); jugUtilSK(put, 'parte', 20, 400); jugUtilSK(put, 'parte', 60, 400, { mordido: .5 }); jugUtilSK(put, 'cojin', 120, 420); jugUtilSK(put, 'clavo', 170, 420, { y: 60 }); jugUtilSK(put, 'dedal', 260, 440); }
        else if (tipo === 'u_canica') { cam(0, 1100, 1.0, -150); suelo(0); [-600, -440, -280].forEach((x, j) => jugCanicaSK(put, t, x, 1100 + j * 2)); jugCanicaSK(put, t, 150, 1100, { noche: 1 }); skiSK(put, t, -60, 1000, { ...SKI0 }); jugHiloSK(put, [300, 20, 1000], [600, 140, 1000], { comba: 30 }); jugUtilSK(put, 'dedal', 480, 1150); }
        else if (tipo === 'u_placa') { cam(-300, 1500, .8, -250); suelo(0); caja(-1400, 0, 900, 900, 1750, '#c8d0e0', 1760); const P = jugPlacaSK(put, t, -700, 1750, { y: 110 }); jugPlacaSK(put, t, 200, 1750, { y: 110, papel: .5 }); jugPlacaSK(put, t, -1200, 1750, { y: 110, noche: 1, k: .5 });
          marca(P.cerradura, '#f00'); skiSK(put, t, -880, 1640, { ...SKI0 }); const F = jugLlaveGrandeSK(put, t, -700, 1745, { modo: 'frente', giro: .6, y: 300 }); marca(F.izq, '#0f0'); jugLlaveGrandeSK(put, t, 200, 1745, { modo: 'frente', giro: 1.57, y: 300 }); }
        else if (tipo === 'u_ins1') { cam(0, 1000, 1, -80); suelo(0); put(-1e6, () => { jugInsertoPintaSK('clavo', { x: .27, y: .5, esc: 2.6 }); jugInsertoPintaSK('cojin', { x: .73, y: .5, esc: 2.6 }); }); }
        else if (tipo === 'u_ins2') { cam(0, 1000, 1, -80); suelo(0); put(-1e6, () => { jugInsertoPintaSK('contrato', { x: .5, y: .27, esc: 2, que: { cual: 'regimiento', u: .6 } }); jugInsertoPintaSK('contrato', { x: .5, y: .74, esc: 2, que: { cual: 'marquesa', u: 1, firma: 1, copias: 3 } }); }); }
        else if (tipo === 'u_ins3') { cam(0, 1000, 1, -80); suelo(0); put(-1e6, () => { jugInsertoPintaSK('parte', { x: .18, y: .5, esc: 1.8 }); jugInsertoPintaSK('parte', { x: .18, y: .5, esc: 1.8, a: 0 }); jugInsertoPintaSK('placa', { x: .5, y: .5, esc: 1.8, que: { papel: .7 } }); jugInsertoPintaSK('taza', { x: .82, y: .5, esc: 1.8 }); jugInsertoPintaSK('parte', { x: .18, y: .5, esc: 1.8, que: { mordido: .3 } }); }); }
        else if (tipo === 'b_l') { cam(0, 520, 2.2, -84); suelo(0); const d = { who: o.who, txt: o.txt, mood: o.mood, t: 0, hold: 1.2, frena: o.frena, para: o.para }, D = [d], BL = bocPrep(D); if (typeof cuerdaAfinaSK === 'function') cuerdaAfinaSK(D, BL);
          const dt = o.dt === 'fin' ? d.tw + .5 : o.u !== undefined ? d.tw * o.u : o.dt; d.t = t - dt; d.end = d.t + d.tw + 1.2; D._bocN = 0;
          const quien = { coronel: () => jugCoronelSK(put, t, 0, 520, { cuerda: o.para ? 0 : 1 }), tropa: () => jugSoldadoSK(put, t, 0, 520, {}), marquesa: () => jugMarquesaSK(put, t, 0, 520, {}), serrin: () => jugSerrinSK(put, t, 0, 520, {}) }[o.who]; if (quien) quien();
          put(-1e7, () => bocDraw(D, t, { anchor: () => 0 })); }
        else if (tipo.startsWith('r_')) { const RZ = 1400; cam(o.cx ?? 120, RZ, o.ps ?? .52, -170); suelo(tipo === 'r_noche'); const X = 0, q = (oo) => jugRatonSK(put, t, X, RZ, oo);
          if (tipo === 'r_escala') { q({ anim: 'quieto' }); skiSK(put, t, 640, RZ - 40, { ...SKI0, dir: -1 }); jugCoronelSK(put, t, 700, RZ - 40, { dir: -1 }); }
          else if (tipo === 'r_duerme') { q({ anim: 'duerme', respira: 0 }); jugRatonSK(put, t, 0, RZ + 600, { anim: 'duerme', respira: 1, a: .0 }); }
          else if (tipo === 'r_abreojo') { q({ anim: 'abreOjo', u: 1 }); }
          else if (tipo === 'r_persigue') { q({ anim: 'persigue', i: 0, fase: 0 }); }
          else if (tipo === 'r_frente') { cam(0, RZ, .52, -170); caja(-420, 0, -380, 900, RZ - 60, '#5a4636'); caja(380, 0, 420, 900, RZ - 60, '#5a4636'); q({ anim: 'persigue', vista: 'frente', bigotes: 300 }); skiSK(put, t, 180, RZ - 700, { ...SKI0, dir: 1 }); }
          else if (tipo === 'r_abreboca') { q({ anim: 'abreBoca', u: 1 }); skiSK(put, t, 560, RZ - 30, { ...SKI0, dir: -1 }); }
          else if (tipo === 'r_muerde') { const R = q({ anim: 'muerde', u: 1, zDientes: RZ - 41 }); skiSK(put, t, R.boca[0] + 60, RZ - 40, { ...SKI0, dir: -1 }); marca(R.boca, '#f00'); }
          else if (tipo === 'r_mastica') { q({ anim: 'mastica', u: o.u ?? .3 }); }
          else if (tipo === 'r_cararara') { q({ anim: 'caraRara', u: .5 }); }
          else if (tipo === 'r_escupe') { q({ anim: 'escupe', u: .7 }); }
          else if (tipo === 'r_retrocede') { q({ anim: 'retrocede' }); }
          else if (tipo === 'r_cuenta') { q({ anim: 'cuenta' }); jugRatonSK(put, t, 520, RZ + 1, { anim: 'ordena', a: 0 }); }
          else if (tipo === 'r_mira') { q({ anim: 'mira', ang: -.1 }); }
          else if (tipo === 'r_noche') { q({ anim: 'duerme', noche: 1 }); }
          else if (tipo === 'r_anclas') { const R = q({ anim: 'quieto' }); for (const kk of ['hocico', 'boca', 'nariz', 'ojo', 'cab', 'lomo', 'cuello', 'cola', 'mano', 'manoL', 'bigote']) marca(R[kk], kk === 'boca' ? '#f00' : kk === 'lomo' ? '#ff0' : '#0f0'); } }
        flush(); };
      ESC.forEach(([rot, tipo, o, t], i) => { window.__prueba = scene(tipo, o); window.__seek(t, 2); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20);
        g.imageSmoothingEnabled = tw !== 1280; g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); }, { ESC, cols, tw, th });
    guarda(solo.length ? `hoja_${parte}_${solo.join('_')}.png` : parte === 'util' ? 'hoja_utileria6.png' : parte === 'boca' ? 'hoja_bocadillos6.png' : `hoja_${parte}.png`, url);
  }
  if (process.env.COSTE) { /* ms por cuadro de cada cosa (lo que cuesta de más sobre el suelo solo), con las cachés ya calientes; la mediana de 5 tandas de 12 cuadros */
    const R = await p.evaluate(() => { const cam = (x, z, ps, yc = -80) => camSet(cEnc(x, z, ps, yc, 40)), suelo = () => { fill('#6d6258'); };
      const D = [{ who: 'coronel', txt: 'Esta casa tenía una Llave. Nos la robaron los de abajo.', mood: 'hojalata', t: 0, hold: 1.2 }]; bocPrep(D);
      const CASOS = { suelo: t => { cam(0, 900, 1.2); suelo(); },
        tropa24: t => { cam(0, 1100, 1.05, -120); suelo(); for (let f = 0; f < 3; f++) jugTropaSK(put, t, 620 - f * 20, 900 + f * 130, 8, { anim: 'desfila', dx: -150, cuerda: 1 }); },
        corte12: t => { cam(0, 760, 1.5, -70); suelo(); const S = []; for (let i = 0; i < 12; i++) S.push([-605 + i * 110, 760]); jugCorteSK(put, t, S, { anim: 'baila' }); },
        raton: t => { cam(120, 1400, .52, -170); suelo(); jugRatonSK(put, t, 0, 1400, { anim: 'persigue' }); },
        ratonFrente: t => { cam(0, 1400, .52, -170); suelo(); jugRatonSK(put, t, 0, 1400, { anim: 'persigue', vista: 'frente' }); },
        ratonDuerme: t => { cam(120, 1400, .52, -170); suelo(); jugRatonSK(put, t, 0, 1400, { anim: 'duerme' }); },
        canica: t => { cam(0, 1100, 1.0, -150); suelo(); jugCanicaSK(put, t, -400 + (t % 3) * 300, 1100); },
        serrin: t => { cam(0, 420, 2.7, -90); suelo(); jugSerrinSK(put, t, 0, 420, { anim: 'tira', serrin: 1 }); },
        cepo: t => { cam(60, 900, 1.25, -70); suelo(); jugCepoSK(put, t, 0, 900, { u: (t % 1), dir: -1 }); },
        montana40: t => { cam(0, 1500, .75, -200); suelo(); jugMontanaSK(put, t, 0, 1500, { n: 40 }); },
        bocadillo: t => { cam(0, 900, 1.2); suelo(); D[0].t = t - 1.2; D[0].end = t + 3; put(-1e7, () => bocDraw(D, t, { anchor: () => 0 })); } };
      const out = {}; for (const [k, f] of Object.entries(CASOS)) { window.__prueba = t => { POS = {}; f(t); flush(); }; const a0 = performance.now(); for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) window.__seek(31 + r + i / 30, 2); out[k + ' (en frío)'] = (performance.now() - a0) / 60;
        const tandas = []; for (let r = 0; r < 5; r++) { const a = performance.now(); for (let i = 0; i < 12; i++) window.__seek(31 + r + i / 30, 2); tandas.push((performance.now() - a) / 12); } tandas.sort((x, y) => x - y); out[k] = tandas[2]; }
      window.__prueba = null; return out; });
    console.log('COSTE (ms por cuadro, 1280×720; entre paréntesis, menos el suelo solo):'); for (const [k, v] of Object.entries(R)) if (!k.includes('frío')) console.log('  ' + k.padEnd(12), v.toFixed(2), k === 'suelo' ? '' : '(' + (v - R.suelo).toFixed(2) + ')', ' · la primera vez (horneando):', R[k + ' (en frío)'].toFixed(1));
  }
  if (errs.length) { console.log('ERRORES:'); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e)); } else console.log('sin errores');
  } finally { await b.close(); }
})();

/* SKI · capítulo 10 · hojas de la lumbre, el farol, la utilería, los insertos y el almacén (agente K17, ../src/16_utileria10.js).
   uso: SK_TAG=k17 node pruebas/utileria10.js [hojas]    hojas: utileria, papeles, insertos, abanico, almacen, noche (por defecto, todas)
        SOLO=a,b  solo esas viñetas · GRANDE=1  a 1280 × 720 · MINI=1  a 320 × 180 · COSTE=1  mide los ms por cuadro · FIJO=1  comprueba que el mismo segundo da el mismo cuadro
   Salida en pruebas/out/: hoja_utileria10.png · hoja_insertos10.png · hoja_abanico10.png · hoja_almacen10.png · hoja_papeles10.png · hoja_noche10.png
   Mira free -m (más de 3000 libres) antes de abrir el navegador. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
/* las viñetas: window.__ESC10[hoja] = [[rótulo, clave, t => { pinta }, t | () => t]…] (se ejecuta dentro de la página) */
function viñetas() {
  const fondo = (c1, c2) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); };
  const NOCHE = ['#1c2c50', '#40588c'], quad = (P, col, zs) => put(zs, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.beginPath(); P.forEach((q, i) => { const s = toPx(PJ(q[0], -q[1], q[2])); i ? ctx.lineTo(...s) : ctx.moveTo(...s); }); ctx.fill(); ctx.restore(); T0(); });
  const suelo = (y, x0, x1, z0, z1, col) => quad([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], col, z1 + 5);
  const luces = fn => { lightsBegin(); fn(); lightsComp(0); flush(); lightsComp(1); };
  const ski = (x, z, o) => skiSK(put, T_TP, x, z, { ...skiEstadoSK(T_TP), anim: 'reposo', dir: 1, ...o });
  const mundo = (fn, ps = 3.2, yc = -50) => t => luces(() => { fondo(...NOCHE); camSet(cEnc(0, 400, ps, yc, 60)); suelo(0, -900, 900, 330, 1400, '#7088b4'); fn(t); });
  const E = window.__ESC10 = {};
  E.lumbre = [
    ['lumbre 0 · .1 · .25 · .5 · .75 · 1', 'niveles', mundo(t => [0, .1, .25, .5, .75, 1].forEach((L, i) => utdLumbreSK(put, t, -190 + i * 76, 0, 400, { L, sem: i, humor: L < .2 ? 'aburrida' : 'nada' })), 4, -30)],
    ['aburrida · curiosa (izda, dcha) · encantada (dos cuadros)', 'humores', mundo(t => { utdLumbreSK(put, t, -190, 0, 400, { L: .3, humor: 'aburrida' }); utdLumbreSK(put, t, -100, 0, 400, { L: .5, humor: 'curiosa', inclina: -.9 }); utdLumbreSK(put, t, -10, 0, 400, { L: .5, humor: 'curiosa', inclina: .9 }); utdLumbreSK(put, t, 90, 0, 400, { L: .7, humor: 'encantada' }); utdLumbreSK(put, t + .5, 185, 0, 400, { L: .7, humor: 'encantada' }); }, 4, -30)],
    ['el saltito (hace frío) 0 · .1 · .3 · .6 · 1 s', 'saltito', mundo(t => { [-.1, .1, .3, .6, 1].forEach((d, i) => utdLumbreSK(put, frioSK()[0] + d, -180 + i * 90, 0, 400, {})); }, 4, -30)],
    ['el farol: 0 · .1 · .3 · .6 · 1', 'farol', mundo(t => [0, .1, .3, .6, 1].forEach((L, i) => utdFarolSK(put, t, -170 + i * 85, 0, 400, { L, ancla: 'pie' })), 4.4, -28)],
    ['con SKI (el farol en la mano)', 'ski', mundo(t => { ski(-40, 400); utdFarolSK(put, t, 10, 52, 396, { anda: true }); utdPieLumbreSK(put, t, 110, 410, { farol: true, L: .8 }); }, 3.4, -66), () => SKHIE.setaE - 1],
    ['lumbreSK de verdad: salto del faro (−.2 · .1 · .5 · 1.4)', 'salto', mundo(t => [-.2, .1, .5, 1.4].forEach((d, i) => utdFarolSK(put, SKFAR.salto + d, -135 + i * 90, 0, 400, { ancla: 'pie' })), 4.4, -28)]
  ];
  E.utileria = E.lumbre.slice(0, 5).concat([
    ['carámbanos y el grande', 'caram', mundo(t => { utdCarambanosSK(put, t, -200, 60, 90, 400, { gotea: true }); utdCarambanosSK(put, t, 70, 130, 90, 400, { largo: 44, sem: 2 }); utdCarambanoSK(put, 170, 140, 400); }, 3.4, -66)],
    ['el carámbano: cae, rompe (.08), (.35), quieto', 'cae', mundo(t => { const C = SKHIE.carambano; [.4, .63, .9, 2.4].forEach((d, i) => { ski(-180 + i * 115, 402, { anim: 'reposo' }); utdCarambanoCaeSK(put, C + d, -188 + i * 115, 330, 88, 398); }); }, 2.8, -80)],
    ['fardos, cajas, ganchos', 'carga', mundo(t => { [0, 1, 2].forEach(i => utdFardoSK(put, -200 + i * 84, 0, 420, { tipo: i })); [0, 1, 2, 3].forEach(i => utdCajaSK(put, 40 + i * 66, i === 3 ? 0 : 0, 420, { tipo: i })); utdGanchoSK(put, -190, 90, 400); utdGanchoGruaSK(put, t, -110, 210, 400, { cable: 80 }); }, 3, -66)],
    ['tablones y bufandas mordidas', 'tablones', mundo(t => { utdTablonesSK(put, -60, 90, 400); [0, 1, 2, 3].forEach(i => utdBufandaSK(put, t, -180 + i * 70, 76, 390, { color: i, mordida: i, viento: i * .25 })); utdTablonSK(put, 180, 70, 410, { rot: 1.4, cm: 130 }); }, 3.2, -60)],
    ['abrigos: uno con etiqueta, cuatro tipos', 'abrigo', mundo(t => { [0, 1, 2, 3].forEach(i => utdAbrigoSK(put, t, -150 + i * 80, 130, 400, { tipo: i, etiqueta: i === 1 })); ski(180, 400); }, 3.2, -66)],
    ['cientos de abrigos', 'abrigos', mundo(t => { const F = []; for (let k = 0; k < 9; k++) F.push([-520, 520, 150 + (k % 2) * 6, 380 + k * 90, 24]); utdAbrigosSK(put, t, F); }, 1.9, -90)],
    ['el cartel', 'cartel', mundo(t => { utdCartelAbrigosSK(put, t, -20, 130, 400); }, 4, -100)],
    ['el arenque, con SKI', 'arenque', mundo(t => { ski(-150, 400); utdArenqueSK(put, 40, 60, 400); utdArenqueSK(put, 170, 70, 400, { rot: -1.4 }); }, 3.2, -62)],
    ['farolillos de cerca y de lejos; vaho', 'farolillos', mundo(t => { utdFarolilloSK(put, t, -150, 70, 400); utdFarolilloSK(put, t, -110, 60, 400); utdVahoSK(put, .5, -60, 70, 400, { t0: 0 }); utdVahoSK(put, .9, 0, 70, 400, { t0: 0 }); utdFarolillosSK(put, t, Array.from({ length: 16 }, (_, i) => [-300 + i * 130 + hsh(i, 3) * 80, 60, 2600 + hsh(i, 4) * 900])); }, 3.2, -62)],
  ]);
  const ins = f => t => { utdFondoSK({ lumbre: .3 }); f(t); };
  E.papeles = [
    ['el contrato, a medias', 'contrato', ins(t => utdContratoPintaSK({ t })), () => SKMUL.contrato + 2.6], ['firmado', 'firma', ins(t => utdContratoPintaSK({ t })), () => SKMUL.firma + 3.6],
    ['el sello baja', 'sello1', ins(t => utdSelloPintaSK({ t })), () => SKFAR.sello + .12], ['CUMPLIDO', 'sello2', ins(t => utdSelloPintaSK({ t })), () => SKFAR.sello + 1.1],
    ['la página, a medias', 'pagina1', ins(t => utdEspaldaPaginaPintaSK({ t })), () => SKDSH.columna + 1.5], ['la página', 'pagina2', ins(t => utdEspaldaPaginaPintaSK({ t })), () => SKDSH.columna + 3.4],
    ['ABRIGOS', 'abrigos', ins(t => utdCartelAbrigosPintaSK()), 1], ['el arenque', 'arenque', ins(t => utdArenquePintaSK()), 1]
  ];
  E.insertos = [
    ['la pluma: tarda en cerrarse', 'pluma1', t => utdPlumaPintaSK(t), () => SKMUL.firma + 1.2], ['tink', 'pluma2', t => utdPlumaPintaSK(t), () => SKMUL.firma + 1.98], ['firma', 'pluma3', t => utdPlumaPintaSK(t), () => SKMUL.firma + 3],
    ['la izquierda llega al farol', 'mano1', t => utdManoFarolPintaSK(t), () => SKCAN.cambia + .3], ['...y se queda', 'mano2', t => utdManoFarolPintaSK(t), () => SKCAN.cambia + 2.6], ['a punto de apagarse', 'apaga', t => utdApagaPintaSK(t), () => SKFAR.punto + 2],
    ['el salto', 'salto', t => utdApagaPintaSK(t), () => SKFAR.salto + .16], ['encendida', 'salto2', t => utdApagaPintaSK(t), () => SKFAR.salto + 1.6], ['el carámbano llega', 'hombro1', t => utdHombroPintaSK(t), () => SKHIE.carambano + .5],
    ['CLINC', 'hombro2', t => utdHombroPintaSK(t), () => SKHIE.carambano + .68], ['el trocito', 'hombro3', t => utdHombroPintaSK(t), () => SKHIE.carambano + 1.7], ['nudillos: tink', 'nud1', t => utdNudillosPintaSK(t), () => SKHIE.nudillos + .72],
    ['nudillos: blanda', 'nud2', t => utdNudillosPintaSK(t, { blanda: true }), () => SKFAR.piensa + .82], ['el espejo', 'esp1', t => utdInterrogaPintaSK(t), () => SKAGB.ocultando + .5], ['más cerca', 'esp2', t => utdInterrogaPintaSK(t), () => SKAGB.cerca + 1],
    ['con el abrigo', 'esp3', t => utdAbrigoEspejoPintaSK(t), () => SKAGB.esto + 1], ['abierta, aún caliente', 'abierta1', t => utdManoAbiertaPintaSK(t), () => SKFAR.abierta + .2], ['abierta, ya no', 'abierta2', t => utdManoAbiertaPintaSK(t), () => SKFAR.abierta + 1.7],
    ['mete la izquierda', 'nieve1', t => utdManoNievePintaSK(t), () => SKFRI.mete + .8], ['en la nieve', 'nieve2', t => utdManoNievePintaSK(t), () => SKFRI.pica - .2], ['la derecha', 'derecha', t => utdDerechaPintaSK(t), () => SKFRI.derecha + 2],
    ['runas, empieza', 'runas1', t => utdMascaraPintaSK(t), () => SKFRI.runas + 1.6], ['runas', 'runas2', t => utdMascaraPintaSK(t), () => SKFRI.runas + 4.2], ['tac', 'tac', t => utdMascaraPintaSK(t), () => tacsSK()[0] + .05]
  ];
  E.abanico = [['crac', 'a0', t => utdAbanicoSK(t), () => SKLOM.crac + .5]].concat([.2, .45, .9, 1.2, 1.7, 2.3, 2.9, 3.6, 4.3, 5, 5.8].map((d, i) => ['abanico + ' + d, 'a' + (i + 1), t => utdAbanicoSK(t), () => SKLOM.abanico + d]));
  E.almacen = [['entero (el hueco del medio)', 'entero', 1.6], ['llena', 'llena1', SKFIN.llena - SKFIN.almacen + 1], ['lleno', 'llena2', SKFIN.llena - SKFIN.almacen + 1.9], ['escribe', 'escribe1', SKFIN.escribe - SKFIN.almacen + 1], ['«Espalda.»', 'escribe2', SKFIN.escribe - SKFIN.almacen + 2.2], ['la sombra, antes', 'sombra1', SKFIN.sombra - SKFIN.almacen + .1], ['...más derecha', 'sombra2', SKFIN.sombra - SKFIN.almacen + 2.4], ['tiritan', 'tirita', SKFIN.tiritan - SKFIN.almacen + 1.23], ['empaña', 'empana', SKFIN.empana - SKFIN.almacen + 1.2]].map(([r, k, d]) => [r, k, t => utdEspejoFrascosSK(t), () => SKFIN.almacen + d]).concat([
    ['escarcha .3', 'esc1', t => { fondo('#5a5a68', '#34343e'); utdEscarchaPantSK(.3); }], ['escarcha .7', 'esc2', t => { fondo('#5a5a68', '#34343e'); utdEscarchaPantSK(.7); }], ['escarcha 1', 'esc3', t => { fondo('#5a5a68', '#34343e'); utdEscarchaPantSK(1); }]]);
  /* con la noche de L1: la lumbre pone su propio foco */
  const noche = (fn, ps = 3.2, yc = -60, st) => t => { luzEmpiezaSK(t); camSet(cEnc(0, 400, ps, yc, 60)); lightsBegin(); luzNocheSK('noche'); fondo('#aebbd4', '#dfe6f2'); suelo(0, -900, 900, 330, 1400, '#dbe3ee'); fn(t); flush(); lightsComp(1); luzCierraSK(t); };
  E.noche = [
    ['de noche, con foco: true: farol en el suelo', 'n1', noche(t => { utdFarolSK(put, t, 30, 0, 396, { ancla: 'pie', foco: true }); ski(-40, 400); utdFardoSK(put, 130, 0, 430); utdCarambanosSK(put, t, -200, 200, 130, 420); }), () => SKHIE.setaE - 1],
    ['farol en el pie del Faro Viejo', 'n2', noche(t => { utdPieLumbreSK(put, t, 40, 400, { farol: true, foco: true }); ski(-60, 400); }), () => SKCAN.empieza + 1],
    ['la lumbre baja', 'n3', noche(t => { utdFarolSK(put, t, 20, 0, 396, { ancla: 'pie', foco: true }); ski(-50, 400); }), () => SKFAR.punto + 1],
    ['volcada en la lente', 'n4', noche(t => { utdFarolSK(put, t, -40, 60, 396, { foco: true }); utdChispaLenteSK(put, t, [-40, 74, 395], [60, 110, 395]); }), () => SKFAR.vuelca + .5],
    ['la chispa', 'n5', noche(t => { utdChispaLenteSK(put, t, [-40, 74, 395], [60, 110, 395]); }), () => SKFAR.luz - .4],
    ['el farol al vuelo (.35 s)', 'n6', noche(t => { const q = utdFarolVueloSK(t, [-60, 45, 396], [20, 40, 396]); utdFarolSK(put, t, q.x, q.y, q.z, { ...q, foco: true }); ski(40, 402); }), () => SKAGB.golpe + .45],
  ];
  if (window.__masESC10) window.__masESC10(E, { luces, fondo, NOCHE, mundo, suelo, quad, ski });
}
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', partes = (process.argv[2] || 'utileria,papeles,insertos,abanico,almacen,noche').split(','), solo = (process.env.SOLO || '').split(',').filter(Boolean), grande = !!process.env.GRANDE, mini = !!process.env.MINI;
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
    p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/willReadFrequently|ERR_/.test(m.text())) errs.push('console: ' + m.text()); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap10${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 110000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); await p.evaluate(viñetas);
    const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
    for (const parte of partes) { const r = await p.evaluate(({ parte, solo, grande, mini }) => { const ESC = (window.__ESC10[parte] || []).filter(e => !solo.length || solo.includes(e[1])); if (!ESC.length) return null; const fallos = [];
        const cols = mini ? 6 : grande ? 1 : ESC.length > 4 ? 3 : 2, tw = mini ? 320 : grande ? 1280 : 640, th = tw * 9 / 16, rows = Math.ceil(ESC.length / cols), S = document.createElement('canvas'); S.width = cols * tw; S.height = rows * (th + 20); const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
        ESC.forEach(([rot, , fn, t], i) => { const T = typeof t === 'function' ? t() : t ?? 1; window.__prueba = q => { try { fn(q); } catch (e) { fallos.push(rot + ': ' + e.message + ' ' + (e.stack || '').split('\n')[1]); } }; window.__seek(T, 1); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20); g.imageSmoothingEnabled = !grande; g.drawImage(document.getElementById('cv'), x, y + 20, tw, th); g.fillStyle = '#ddd'; g.fillText(rot + '  t=' + T.toFixed(2), x + 4, y + 14); });
        window.__prueba = null; return { u: S.toDataURL('image/png'), fallos }; }, { parte, solo, grande, mini });
      if (!r) continue; errs.push(...r.fallos); const n = `hoja_${parte}10${solo.length ? '_' + solo.slice(0, 2).join('_') : ''}${grande ? '_g' : mini ? '_m' : ''}.png`; fs.writeFileSync(path.join(out, n), Buffer.from(r.u.split(',')[1], 'base64')); console.log('→', n); }
    if (process.env.COSTE) { const r = await p.evaluate(() => { const R = {}, mide = (fn, T) => { fn(T); fn(T + .01); const v = []; for (let i = 0; i < 15; i++) { const t0 = performance.now(); fn(T + i * .02); ctx.getImageData(0, 0, 1, 1); v.push(performance.now() - t0); } v.sort((a, b) => a - b); return +v[7].toFixed(1); };
        for (const parte in window.__ESC10) for (const [, k, fn, t] of window.__ESC10[parte]) try { R[parte + '.' + k] = mide(fn, typeof t === 'function' ? t() : t ?? 1); } catch (e) { R[parte + '.' + k] = e.message; } let b = 0; for (const c of UTD_SK.fijo.values()) if (c && c.width) b += c.width * c.height * 4; R['carga.MB'] = +(b / 1e6).toFixed(1); R['carga.fijos'] = UTD_SK.fijo.size; R['carga.ms'] = Math.round(UTD_SK.ms); return R; }); console.log('COSTE (mediana de 15, ms por cuadro con su fondo y su lectura):', JSON.stringify(r)); }
    if (process.env.FIJO) { const r = await p.evaluate(() => { const cv = document.getElementById('cv'), mal = []; for (const parte in window.__ESC10) for (const [, k, fn, t] of window.__ESC10[parte]) { const T = typeof t === 'function' ? t() : t ?? 1, foto = () => { window.__prueba = fn; window.__seek(T, 1); return cv.toDataURL(); }; const a = foto(); window.__prueba = fn; window.__seek(T + .37, 1); if (foto() !== a) mal.push(parte + '.' + k); } window.__prueba = null; return mal; }); console.log('el mismo segundo no da el mismo cuadro en:', JSON.stringify(r)); }
    if (process.env.FIJO) { const r = await p.evaluate(() => { const cv = document.getElementById('cv'), mal = [], E = window.__ESC10, foto = (fn, T) => { window.__prueba = fn; window.__seek(T, 1); return cv.toDataURL(); }; for (const parte of ['insertos', 'abanico', 'papeles']) for (const [, k, fn, t] of E[parte] || []) { const T = typeof t === 'function' ? t() : t ?? 1, a = foto(fn, T), b = foto(q => { luzEmpiezaSK(q); luzNocheSK('noche'); luzLumbreSK(0, 40, 400, q, { nivel: .6 }); fn(q); luzCierraSK(q); }, T); if (a !== b) mal.push(parte + '.' + k); } window.__prueba = null; return mal; }); console.log('con la noche puesta debajo cambian:', JSON.stringify(r)); }
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

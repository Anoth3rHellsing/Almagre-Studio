/* SKI · capítulo 10 · la luz (agente L1) en una hoja de contacto: la misma escena de prueba con la lumbre a 0, .1, .3, .6 y 1, con el rayo, la ventisca…, y los ms de la luz.
   uso: SK_TAG=l1 node pruebas/luz.js [filtro]   → pruebas/out/hoja_luz[-filtro].png
        FULL=<carpeta> guarda además cada cuadro · PERF=0 no mide · COLS=3 · TW=480 · W=1280 H=720
   Los ms son con el rasterizado forzado (getImageData): lo que añade la luz es (con luz) − (la misma escena sin ella). Mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const HI = 240.6;   // en SKHIE, con ventisca
const PRUEBAS = [
  ['sin módulo de luz (así se pinta el decorado)', { luz: false, nivel: .6 }, HI],
  ['lumbre 0', { nivel: 0 }, HI], ['lumbre .1', { nivel: .1 }, HI], ['lumbre .3', { nivel: .3 }, HI], ['lumbre .6', { nivel: .6 }, HI], ['lumbre 1', { nivel: 1 }, HI],
  ['lumbre .6 · de cerca', { nivel: .6, cerca: 1 }, HI], ['lumbre .1 · de cerca', { nivel: .1, cerca: 1 }, HI], ['el viento se para (SKNVE.para)', { nivel: .3, amb: 'noche' }, 49.6],
  ['el rayo barre la bahía (1)', { nivel: .2, rayo: 1, amb: 'bahia' }, 425.6], ['el rayo barre la bahía (2)', { nivel: .2, rayo: 1, amb: 'bahia' }, 430], ['el rayo barre la bahía (3)', { nivel: .2, rayo: 1, amb: 'bahia' }, 439],
  ['el rayo viene de lado', { nivel: 0, rayo: 2, amb: 'noche' }, 620.6], ['el rayo da en la cámara', { nivel: 0, rayo: 2, amb: 'noche' }, 620.29], ['el rompeolas, sin nieve', { nivel: 0, amb: 'estrellas' }, 690], ['interior horneado, lumbre .1', { nivel: .1, amb: 'horneado', nieve: 0 }, HI],
].concat(process.env.TIRA ? [243, 246, 248, 250, 254, 256, 258.5, 262, 227.9].map(t => [`tira · t ${t}`, { real: 1, }, t]).concat([47.9, 48.6, 48.8, 49.5, 51, 51.6].map(t => [`tira · se para, t ${t}`, { nivel: 0, amb: 'noche', color: 1 }, t])) : [], process.env.PIEZAS ? [['p sin nieve', { nivel: .3, nieve: 0 }, HI], ['p sin nieve ni actores', { nivel: .3, nieve: 0, act: 0 }, HI], ['p sin polvo', { nivel: .3, nv: { polvo: 0 } }, HI], ['p sin suelo', { nivel: .3, nv: { suelo: false } }, HI], ['p sin polvo ni suelo', { nivel: .3, nv: { suelo: false, polvo: 0 } }, HI], ['p de cerca sin nieve', { nivel: .6, cerca: 1, nieve: 0 }, HI], ['p de cerca sin nieve ni actores', { nivel: .6, cerca: 1, nieve: 0, act: 0 }, HI]] : []);
/* la escena: pintada clara, como pide el módulo */
function escena(t, o) { if (o.real) o = { ...o, nivel: lumbreSK(t) };
  camSet(o.cerca ? { x: -60, y: -95, z: 330, zoom: 1.35, ty: 10 } : { x: 0, y: -150, z: 0, zoom: 1, ty: -60 }); lightsBegin(); T0(); const L = o.luz !== false;
  if (L) luzNocheSK({ amb: o.amb || 'ventisca', nivel: o.rayo ? undefined : o.nivel });
  const far = [-96, 62, 640]; if (o.nivel > 0 && L) luzLumbreSK(...far, t, { nivel: o.nivel });
  const R = [[0, 0]]; fill('rgb(196,210,232)'); ctx.save(); const hz = PJ(0, 0, 60000)[1];
  /* nieve y montes */
  ctx.fillStyle = 'rgb(222,230,244)'; ctx.beginPath(); ctx.moveTo(-1200, hz); for (let i = 0; i <= 40; i++) ctx.lineTo(-1200 + i * 60, hz - 60 - 50 * Math.sin(i * .5) - 24 * Math.sin(i * 1.7)); ctx.lineTo(1200, hz); ctx.fill();
  const g = ctx.createLinearGradient(0, hz, 0, 500); g.addColorStop(0, 'rgb(212,222,240)'); g.addColorStop(1, 'rgb(244,248,255)'); ctx.fillStyle = g; ctx.fillRect(-1200, hz, 2400, 1200); ctx.restore();
  for (let i = 0; i < 46; i++) { const z = 420 + 2600 * hsh(i, 1), x = (hsh(i, 2) - .5) * z * 2, p = PJ(x, 0, z), s = PS(z); put(z + 900, () => { ctx.fillStyle = 'rgba(150,170,206,.5)'; ctx.fillRect(p[0], p[1], 60 * s, 3 * s); }); }
  const caja = (x, y0, w, h, z, c) => put(z, () => { const p = PJ(x, -y0, z), s = PS(z); ctx.fillStyle = c; ctx.fillRect(p[0] - w / 2 * s, p[1] - h * s, w * s, h * s); });
  const barco = (x, z, c, f) => { caja(x, 0, 900, 210, z, c); caja(x, 205, 940, 22, z - 1, 'rgb(246,250,255)'); caja(x, 220, 18, 620, z, 'rgb(120,86,60)'); caja(x + 130, 560, 250, 170, z, f); caja(x - 220, 110, 60, 60, z - 1, 'rgb(255,232,160)'); };
  barco(-1500, 3000, 'rgb(196,54,48)', 'rgb(240,190,60)'); barco(300, 3600, 'rgb(48,140,96)', 'rgb(214,60,60)'); barco(2000, 3200, 'rgb(52,92,176)', 'rgb(240,236,226)');
  caja(250, 0, 110, 90, 900, 'rgb(188,120,64)'); caja(250, 90, 120, 14, 899, 'rgb(250,252,255)'); caja(330, 0, 70, 60, 860, 'rgb(206,62,52)'); caja(-420, 0, 80, 150, 1000, 'rgb(62,140,84)'); caja(-420, 150, 92, 16, 999, 'rgb(250,252,255)');
  /* el farol: aquí basta un cristal y una llama */
  put(638, () => { const p = PJ(far[0], -far[1], 638), s = PS(638), l = o.nivel; ctx.fillStyle = 'rgb(66,60,66)'; ctx.fillRect(p[0] - 11 * s, p[1] - 20 * s, 22 * s, 5 * s); ctx.fillRect(p[0] - 11 * s, p[1] + 14 * s, 22 * s, 5 * s); ctx.fillStyle = 'rgba(255,220,150,.35)'; ctx.fillRect(p[0] - 9 * s, p[1] - 15 * s, 18 * s, 29 * s);
    if (l > 0) { const q = 5 + 9 * l; ctx.fillStyle = 'rgb(255,150,50)'; ctx.fillRect(p[0] - q * .6 * s, p[1] + (13 - q * 1.7) * s, q * 1.2 * s, q * 1.7 * s); ctx.fillStyle = 'rgb(255,240,190)'; ctx.fillRect(p[0] - q * .3 * s, p[1] + (13 - q) * s, q * .6 * s, q * s); } });
  const A = (x, z) => L && o.act !== 0 ? luzActorSK(x, z, t) : {}, sk = typeof ski10SK === 'function' ? ski10SK : ski9SK, br = typeof brusca10SK === 'function' ? brusca10SK : brusca9SK, pl = typeof pliego10SK === 'function' ? pliego10SK : pliego9SK;
  if (o.rayo === 1 && L) { const u = luzClSK((t - SKFAR.luz) / 16), x = -1700 + 4200 * u; luzRayoSK(put, t, [-1400, 1500, 6000], [x, 160, 3100], { mancha: 900, r1: 500, zs: 2900 }); }
  if (o.rayo === 2 && L) { const gi = (t - 620) * .9; luzRayoSK(put, t, [500, 1300, 5000], null, { base: Math.PI - faroSK(t).ang - .16 + gi, zs: 4000 }); }
  if (L && o.nieve !== 0) luzVentiscaSK(put, t, { dir: 1, ...(o.nv || {}) });
  const R0 = sk(put, t, -60, 640, { ...skiEstadoSK(t), ...A(-60, 640), dir: -1 }); if (L) luzCaraSK(R0, t); br(put, t, 70, 660, { dir: -1, ...A(70, 660) }); pl(put, t, 170, 650, { dir: -1, ...A(170, 650) });
  flush(); lightsComp(1); T0();
}
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', filtro = process.argv[2] || '', cols = +(process.env.COLS || 3), tw = +(process.env.TW || 480), w = +(process.env.W || 1280), h = +(process.env.H || 720), th = Math.round(tw * h / w), lista = PRUEBAS.filter(p => !filtro || p[0].includes(filtro));
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), errs = [];
    p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { try { FILM.load = FILM.load.filter(([txt]) => !/Compañía Gris|Hvítmark|loma/.test(txt)); } catch (e) { } }); });
    const t0 = Date.now(); await p.goto('file://' + path.resolve(__dirname, `../dist/ski-cap10${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 100000 }); console.log('carga:', ((Date.now() - t0) / 1000).toFixed(1), 's');
    await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' }); await p.addScriptTag({ content: 'window.escenaLuz = ' + escena.toString() });
    const out = path.resolve(__dirname, 'out'), rows = Math.ceil(lista.length / cols); fs.mkdirSync(out, { recursive: true }); if (process.env.FULL) fs.mkdirSync(process.env.FULL, { recursive: true });
    await p.evaluate(({ W, H }) => { const S = window.__hoja = document.createElement('canvas'); S.width = W; S.height = H; const g = S.getContext('2d'); g.fillStyle = '#111'; g.fillRect(0, 0, W, H); }, { W: cols * tw, H: rows * (th + 20) });
    for (let i = 0; i < lista.length; i++) { const [rot, o, t] = lista[i];
      const r = await p.evaluate(({ o, t, i, cols, tw, th, rot, perf, full }) => { const pon = o => { window.__prueba = tt => { luzEmpiezaSK(tt); escenaLuz(tt, o); luzCierraSK(tt); }; }, mide = () => { const a = []; for (let k = 0; k < 14; k++) { const q = performance.now(); window.__seek(t + k / 60, 0); ctx.getImageData(0, 0, 1, 1); if (k > 2) a.push(performance.now() - q); } a.sort((x, y) => x - y); return a[a.length >> 1]; };
        pon(o); window.__seek(t, 2); let ms = null; if (perf) { const con = mide(); pon({ ...o, luz: false }); window.__seek(t, 1); const sin = mide(); ms = [con, sin]; pon(o); } window.__seek(t, 0);
        const g = window.__hoja.getContext('2d'), x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 20), cv = document.getElementById('cv'); g.drawImage(cv, x, y + 20, tw, th); g.fillStyle = '#ddd'; g.font = '13px sans-serif'; g.fillText(rot + (ms ? ` · luz ${(ms[0] - ms[1]).toFixed(1)} ms` : ''), x + 5, y + 15); return { ms, full: full ? cv.toDataURL('image/png') : '' };
      }, { o, t, i, cols, tw, th, rot, perf: process.env.PERF !== '0', full: !!process.env.FULL });
      if (process.env.FULL) fs.writeFileSync(path.join(process.env.FULL, `luz_${String(PRUEBAS.indexOf(lista[i])).padStart(2, '0')}.png`), Buffer.from(r.full.split(',')[1], 'base64'));
      console.log(r.ms ? `${(r.ms[0] - r.ms[1]).toFixed(1).padStart(6)} ms de luz (${r.ms[0].toFixed(1)} con, ${r.ms[1].toFixed(1)} sin)` : '', rot); }
    /* repetible y sin sobresaltos: el mismo segundo da el mismo cuadro se venga de donde se venga; toda la película a pasos, en apaisado y en vertical; ni un copo salta */
    if (!filtro) { const r = await p.evaluate(() => { const suma = () => { const D = ctx.getImageData(0, 0, W, H).data; let h = 7; for (let i = 0; i < D.length; i += 37) h = (h * 31 + D[i]) | 0; return h; }; window.__prueba = tt => { luzEmpiezaSK(tt); escenaLuz(tt, { nivel: tt > SKCAN.coge ? lumbreSK(tt) : 0, rayo: tt > SKFAR.luz ? 1 : 0 }); luzCierraSK(tt); };
        const ts = [49, 246, 430, 575], A = ts.map(t => (window.__seek(t, 0), suma())), B = [...ts].reverse().map(t => (window.__seek(t, 9), suma())).reverse(); let n = 0; for (let t = 17; t < FILM.DUR; t += 1.7) { window.__seek(t, 0); n++; }
        let salto = 0, malo = 0; for (let t = 17; t < 780; t += 1 / 60) { const a = luzAireSK(t), b = luzAireSK(t + 1 / 60), v = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!(v >= 0)) malo++; salto = Math.max(salto, v); } const vacio = (() => { ctx.fillStyle = '#456'; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillRect(0, 0, W, H); const a = suma(); luzEmpiezaSK(5); luzCierraSK(5); return a === suma(); })();
        return { iguales: A.map((v, i) => v === B[i]), n, salto: +salto.toFixed(1), malo, vacio }; }); console.log('mismo cuadro:', r.iguales.join(' '), '· barrido', r.n, 'instantes · lo más que anda el aire en 1/60 s:', r.salto, 'cm · NaN:', r.malo, '· sin luces no toca nada:', r.vacio); }
    const url = await p.evaluate(() => window.__hoja.toDataURL('image/png')), nom = path.join(out, `hoja_luz${filtro ? '-' + filtro.replace(/[^\w]+/g, '_') : ''}.png`); fs.writeFileSync(nom, Buffer.from(url.split(',')[1], 'base64'));
    console.log('hoja:', nom, '· errores:', errs.length); [...new Set(errs)].slice(0, 10).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

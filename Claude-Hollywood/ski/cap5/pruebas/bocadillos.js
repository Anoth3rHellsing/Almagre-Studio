/* SKI · capítulo · bocadillos que saltan de lado: para cada línea de DLG (y DLG2) mira, mientras se ve (de t − 0,12 a end + 0,15),
   si su caja va arriba o abajo (POS[who] > H/2 → arriba). Si cambia mientras se ve, sale en la lista: casi siempre es un corte de plano
   que cae en la entrada o en la salida del bocadillo (la caja entra tenue en un lado y salta al otro), o un plano con otro POS a media frase.
   uso: SK_TAG=x node pruebas/bocadillos.js [t0 t1]   (mira free -m antes: más de 3000 libres) */
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', cap = path.basename(path.resolve(__dirname, '..'));
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try { const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.resolve(__dirname, `../dist/ski-${cap}${tag}.html`) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
    const t0 = +(process.argv[2] || 0), t1 = +(process.argv[3] || 1e9);
    const malos = await p.evaluate(([t0, t1]) => { const out = [];
      const lado = (d, dos) => { if (dos) { if (typeof DOBLE_SK !== 'undefined' && d === DOBLE_SK.b) return 'arriba'; return (POS[d.con] ?? 0) > H * .5 ? 'abajo' : 'arriba'; }
        if (typeof DOBLE_SK !== 'undefined' && d === DOBLE_SK.a) return 'arriba'; return (POS[d.who] ?? 0) > H * .5 ? 'arriba' : 'abajo'; };
      for (const [L, dos] of [[DLG, false], [DLG2, true]]) for (let i = 0; i < L.length; i++) { const d = L[i]; if (d.t < t0 || d.t > t1) continue;
        const a = d.t - .1, z = (d._bn ? L[i + 1].t - .12 : d.end + .14), vistos = [];
        for (let t = a; t <= z + 1e-6; t += .12) { window.__seek(t, 0); const l = lado(d, dos); if (!vistos.length || vistos[vistos.length - 1][1] !== l) vistos.push([+t.toFixed(2), l]); }
        if (vistos.length > 1) out.push({ t: d.t, who: d.who, txt: d.txt.slice(0, 40), lados: vistos.map(v => v[0] + ':' + v[1]).join(' → ') }); }
      return out; }, [t0, t1]);
    console.log('bocadillos que cambian de lado mientras se ven:', malos.length); for (const m of malos) console.log(' ', m.t.toFixed(2), m.who.padEnd(11), m.lados, '·', m.txt);
    console.log('errores:', errs.length); [...new Set(errs)].slice(0, 6).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

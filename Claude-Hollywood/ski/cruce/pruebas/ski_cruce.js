/* SKI · especial de cruce · KC3: SKI, BRUSCA Y PLIEGO EN ALMAGRE (src/21_ski_cruce.js). Una hoja de contacto con las animaciones nuevas, en tiras
   (cada figura es un cuadro de la animación, con su rótulo) y en planos con Ramiro al lado y en sus decorados. Usa el banco de pruebas
   pruebas/prestamos.js (VINETAS + OUT), así que se dibuja con window.__prueba y no depende de las escenas.
   uso: SK_TAG=kc3 node pruebas/ski_cruce.js        → pruebas/out/hoja_ski_cruce.png (y las medidas, el coste por viñeta y los errores)
        SK_TAG=kc3 node pruebas/ski_cruce.js banco tajo   → además, esas viñetas a tamaño completo (pruebas/out/prestamo_<nombre>.png)
   Antes, construye con tu etiqueta (python3 build.py --tag kc3) y mira free -m (más de 3000 libres). Un solo navegador a la vez. */
const path = require('path'), fs = require('fs'), { spawnSync } = require('child_process');

/* EL CUERPO de la función de viñetas (prestamos.js lo evalúa dentro de la página con { ski, cabra, cofre, regla, K, E }) */
function cuerpo() {
  const rot = (put_, x, y, z, txt) => put_(z - 3, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${Math.round(H / 44)}px monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const p = toPx(PJ(x, -y, z));
    const w = ctx.measureText(txt).width + 10; ctx.fillStyle = 'rgba(0,0,0,.72)'; ctx.fillRect(p[0] - w / 2, p[1] - H / 70, w, H / 35); ctx.fillStyle = '#ffe14a'; ctx.fillText(txt, p[0], p[1] + 1); ctx.restore(); T0(); });
  const marca = (put_, P, col = '#f0f') => put_(P[2] - 4, () => { const p = toPx(PJ(P[0], -P[1], P[2])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(p[0] - 3, p[1] - 3, 6, 6); ctx.restore(); T0(); });
  const sk = (put_, t, x, z, o) => skiCR(put_, t, x, z, { mojado: 0, nenufar: false, ...o });
  /* una tira: n figuras en fila sobre la plaza vacía; cada una con sus opciones y su rótulo */
  const tira = (L, o = {}) => t => { camSet(cEnc(0, 760, o.ps || 3, o.yc ?? -80, 60, -100, -105)); fill('#bcd'); const R = plazaCR((put_, t, A) => { const z = 760, sp = o.sp || 88;
      L.forEach(([txt, f], i) => { const x = (i - (L.length - 1) / 2) * sp, q = typeof f === 'function' ? f(t, x, z, put_) : f; if (q) { const who = q.quien || 'ski', { quien, ...qq } = q;
        if (who === 'ski') sk(put_, t, x, z, qq); else if (who === 'brusca') skcBruscaCR(put_, t, x, z, qq); else if (who === 'pliego') skcPliegoCR(put_, t, x, z, qq); }
        rot(put_, x, o.rotY ?? -14, z, txt); }); }, t, { gente: 0, puesto: false }); postFx(t, R.tono); };
  const U = (anim, us, extra = {}) => us.map(u => [anim + ' ' + u, { anim, u, ...extra }]);
  const I = (anim, is, extra = {}) => is.map(i => [anim + ' ' + i, { anim, i, ...extra }]);
  const tAhora = 30;
  return [
    /* ===== EN EL AGUA: el estanque, con Ramiro flotando ===== */
    ['estanque: flota, Brusca nada, Pliego flota', 30, t => { camCR('estanqueDos'); fill('#a8b4bc'); const R = estanqueCR((put_, t, A) => { const ag = A.agua, [x0, z0] = A.chof[0];
        ramiroCR(A.enAgua(put_, A.ramiro[2]), t, 'flota', A.ramiro[0], A.ramiro[2]);
        skiCR(A.enAgua(put_, z0), t, x0, z0, { anim: 'flota', y: skcFlotaYCR(ag), superficie: ag, nenufar: true, mojado: 1, dir: -1 });
        skcBruscaCR(A.enAgua(put_, z0 + 60), t, x0 + 150, z0 + 60, { superficie: ag, dir: -1, patitos: true });
        skcPliegoCR(A.enAgua(put_, z0 - 40), t, x0 - 120, z0 - 40, { superficie: ag });
      }, t, {}); postFx(t, R.tono); }],
    ['flota de cerca (con Ramiro)', 30, t => { camCR('estanqueRamiro'); fill('#a8b4bc'); const R = estanqueCR((put_, t, A) => { const ag = A.agua, [x, , z] = A.ramiro;
        ramiroCR(A.enAgua(put_, z), t, 'flota', x, z); skiCR(A.enAgua(put_, z - 30), t, x + 70, z - 30, { anim: 'flota', y: skcFlotaYCR(ag), superficie: ag, nenufar: true, mojado: 1, dir: -1 });
      }, t, {}); postFx(t, R.tono); }],
    ['flota y gira (4 instantes)', 30, t => { camCR('estanqueDos'); fill('#a8b4bc'); const R = estanqueCR((put_, t, A) => { const ag = A.agua, [x0, z0] = A.chof[0];
        [0, .42, .62, .92].forEach((ph, k) => skiCR(A.enAgua(put_, z0), t, x0 - 180 + k * 120, z0, { anim: 'flota', y: skcFlotaYCR(ag), superficie: ag, nenufar: true, mojado: 1, gira: .5, t0: t - ph / .5 }));
      }, t, {}); postFx(t, R.tono); }],
    ['saleAgua (u, con skcSaleYCR)', 30, tira(U('saleAgua', [0, .3, .6, .86, 1]).map(([n, q]) => [n, { ...q, y: skcSaleYCR(q.u, 60), mojado: 1, nenufar: true }]))],
    ['mojado 1 (charco), .3 y el nenúfar que cae', 30, tira([['mojado 1', { anim: 'reposo', mojado: 1 }], ['mojado .3', { anim: 'reposo', mojado: .3 }], ['nenufar', { anim: 'reposo', mojado: 1, nenufar: true }],
      ['cae +.3 s', (t) => ({ anim: 'reposo', mojado: 1, nenufar: undefined, nenufarCae: t - .3 })], ['cae +1 s', (t) => ({ anim: 'reposo', mojado: 1, nenufar: undefined, nenufarCae: t - 1 })]])],
    /* ===== LA PLAZA ===== */
    ['torrija (u)', 30, tira(U('torrija', [0, .3, .46, .6, .7, .9]))],
    ['torrija en el puesto, con Paz y Carmen', 30, t => { camCR('puesto'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        vecinoCR(put_, t, 'carmen', ...A.carmen, { flip: true }); sk(put_, t, A.carmen[0] + 130, A.carmen[1] - 10, { anim: 'torrija', u: .3, dir: -1, mojado: .4 }); vecinoCR(put_, t, 'paz', A.carmen[0] + 210, A.carmen[1] - 6, { flip: true });
        ramiroCR(put_, t, 'pie', A.carmen[0] + 260, A.carmen[1] + 10, { flip: true }); skcBruscaCR(put_, t, A.carmen[0] + 30, A.carmen[1] - 20, { anim: 'comeClavel', i: 3, patitos: true });
      }, t, {}); postFx(t, R.tono); }],
    ['tajoDos (u)', 30, tira(U('tajoDos', [0, .3, .42, .62, .8, 1]), { sp: 100, ps: 2.3 })],
    ['el tajo que rodea (R.curva) a Ramiro', 30, t => { camCR('fuenteCerca'); fill('#bcd'); const R = plazaCR((put_, t, A) => { const x = -160, z = 700;
        const S = sk(put_, t, x, z, { anim: 'tajoDos', u: 1 }); const P = S.sitio && S.sitio.pato; ramiroCR(put_, t, 'pie', P ? P[0] : x + 62, z - 6, { flip: true, eye: 'w' });
        if (S.curva) S.curva.forEach(p => marca(put_, p)); }, t, { gente: 0 }); postFx(t, R.tono); }],
    ['vuela · fuente (chorro) · Ramiro voladora', 30, t => { camCR('fuente'); fill('#bcd'); const R = plazaCR((put_, t, A) => { const F = A.fuente;
        sk(put_, t, F.x - 40, F.z - 30, { anim: 'fuente', y: 12, chorro: true, mojado: 1, dir: 1 }); sk(put_, t, F.x - 420, F.z - 280, { anim: 'vuela', i: 2, y: 80, dir: -1 });
        ramiroCR(put_, t, 'voladora', F.x - 520, F.z - 290, { y: 40 }); }, t, { gente: 0 }); postFx(t, R.tono); }],
    ['vuela (i) · fuente', 30, tira([...I('vuela', [0, 2, 4]), ['fuente', { anim: 'fuente', mojado: 1, chorro: true }], ['fuente 2', { anim: 'fuente', i: 2, mojado: 1 }]])],
    ['banco con Ramiro (chorreando)', 30, t => { camCR('banco'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        ramiroCR(put_, t, 'banco', A.banco[0] - 40, A.banco[1]); sk(put_, t, A.banco[0] + 40, A.banco[1], { anim: 'banco', y: 34, dir: -1, mojado: .8 });
      }, t, {}); postFx(t, R.tono); }],
    ['banco (i) · bancoVale', 30, tira([...I('banco', [0, 1, 3, 5], { y: 34 }), ['bancoVale', { anim: 'bancoVale', y: 34 }]], { yc: -95 })],
    ['bancoVale con Ramiro', 30, t => { camCR('banco'); fill('#bcd'); const R = plazaCR((put_, t, A) => {
        ramiroCR(put_, t, 'banco', A.banco[0] - 40, A.banco[1]); sk(put_, t, A.banco[0] + 40, A.banco[1], { anim: 'bancoVale', y: 34, dir: -1, mojado: .8 });
      }, t, {}); postFx(t, R.tono); }],
    /* ===== NOVENTA: la planta cien ===== */
    ['salto (i) junto a la Copia', 30, t => { camCR('cienAncho'); fill('#000'); const R = cienCR((put_, t, A) => { copiaCR(put_, t, A.copia[0], A.copia[1], {});
        [0, 2, 4].forEach((i, k) => sk(put_, t, A.visita[0] - 120 + k * 110, A.visita[1], { anim: 'salto', i })); }, t, {}); postFx(t, R.tono); }],
    ['salto (i)', 30, tira(I('salto', [0, 1, 2, 3, 4, 5]))],
    /* ===== EL BAR ===== */
    ['patadaPuerta (i)', 30, tira(I('patadaPuerta', [0, 1, 2, 4, 6]))],
    ['patadaPuerta en la puerta del bar (SKI en color)', 30, t => { camCR('barPuerta'); fill('#000'); const D = ALMAGRE.BAR_MQ.dentro, P = [D.X1 - 30, 0, 360];
      const R = barCR((put_, t, A) => { tequilaCR(put_, t, A.tequila[0], A.tequila[2], { y: A.tequila[1] }); ramiroCR(put_, t, 'taburete', A.ramiro[0], A.ramiro[2]); },
        t, { color: (put_, t) => { const S = sk(put_, t, P[0], P[2], { anim: 'patadaPuerta', i: 3, dir: -1 }); if (S.sitio && S.sitio.pie) marca(put_, S.sitio.pie); } }); postFx(t, R.tono); }],
    ['cogeVaso (i) · miraVaso', 30, tira([...I('cogeVaso', [0, 1, 2, 4, 6]), ['miraVaso', { anim: 'miraVaso' }]])],
    ['el bar: cogeVaso y sueloVaso, Ramiro en la barra (gris + color)', 30, t => { camCR('barBarra'); fill('#000'); const D = ALMAGRE.BAR_MQ.dentro, TB = D.taburetes[2]; const R = barCR((put_, t, A) => {
        tequilaCR(put_, t, A.tequila[0], A.tequila[2], { y: A.tequila[1], erguido: true }); ramiroCR(put_, t, 'taburete', A.ramiro[0], A.ramiro[2]); },
        t, { color: (put_, t) => { sk(put_, t, TB[0] + 20, TB[1] - 30, { anim: 'cogeVaso', i: 5, dir: -1 }); sk(put_, t, TB[0] + 150, TB[1] - 60, { anim: 'sueloVaso', dir: -1 }); } }); postFx(t, R.tono); }],
    ['sueloVaso (i)', 30, tira(I('sueloVaso', [0, 1, 2, 3]), { yc: -60 })],
    /* ===== EL TEJADO ===== */
    ['escudo (i) · tropieza (i)', 30, tira([...I('escudo', [0, 2, 5]), ...I('tropieza', [1, 3, 6, 9])], { sp: 100, ps: 1.9 })],
    ['tejado: escudo contra un gris, Ramiro detrás', 30, t => { camCR('tejadoMedio'); fill('#99a'); const R = tejadoCR((put_, t, A) => { const [x, z] = A.copia;
        ramiroCR(put_, t, 'guardia', x + 90, z + 6, { flip: true }); const S = sk(put_, t, x, z, { anim: 'escudo', i: 2, mojado: .3, dir: -1 }); if (S.sitio && S.sitio.escudo) marca(put_, S.sitio.escudo);
        skiGrisCR(put_, t, x - 120, z - 4, { f: { vista: 'tres4', anim: 'guardia', i: 0 } });
      }, t, { pct: 11 }); postFx(t, R.tono); }],
    ['manoCristal (u)', 30, tira(U('manoCristal', [0, .3, .5, .75, 1]))],
    ['la mano en el escáner (R.mano)', 30, t => { camCR('escaner'); fill('#99a'); const R = tejadoCR((put_, t, A) => {
        const S = sk(put_, t, 60, 800, { anim: 'manoCristal', u: 1, mojado: .3 }); if (S.mano) marca(put_, S.mano, '#0ff'); ramiroCR(put_, t, 'pie', -80, 800); }, t, {}); postFx(t, R.tono); }],
    ['placaje (i) · tumbado', 30, tira([...I('placaje', [0, 2, 4, 7, 11]), ['tumbado', { anim: 'tumbado' }]], { sp: 100 })],
    ['placaje sobre Ramiro, bajo la lluvia', 30, t => { camCR('tejadoMedio'); fill('#99a'); const R = tejadoCR((put_, t, A) => { const x = A.copia[0] - 60, z = A.copia[1];
        const S = sk(put_, t, x, z, { anim: 'placaje', i: 11, mojado: 1 }); const P = S.sitio && S.sitio.abrazo; ramiroCR(put_, t, 'tumbado', P ? P[0] : x + 80, z - 3, { flip: true }); if (P) marca(put_, P);
      }, t, {}); postFx(t, R.tono); lluviaCR(t, 1); }],
    ['cae (la caída de la serie)', 30, t => { fill('#000'); if (typeof tunelMundosSK === 'function') tunelMundosSK(t, t - 1); camSet(cEnc(0, 1002, 1.2, -60, 60, -100, -105)); const L = []; const put_ = (zz, f) => L.push([zz, f]);
      skiCR(put_, t, 0, 1002, { anim: 'cae', y: -40, mojado: 1 }); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); }],
    /* ===== BRUSCA ===== */
    ['Brusca: comeClavel (i)', 30, tira(I('comeClavel', [0, 3, 5, 7, 9]).map(([n, q]) => [n, { ...q, quien: 'brusca' }]), { sp: 165, ps: 2.1, yc: -60 })],
    ['Brusca: comeVale (i) · comeValeAlto', 30, tira([...I('comeVale', [3, 6, 8]).map(([n, q]) => [n, { ...q, quien: 'brusca' }]), ...I('comeValeAlto', [3, 6]).map(([n, q]) => [n, { ...q, quien: 'brusca' }])], { sp: 165, ps: 2.1, yc: -60 })],
    ['Brusca anda con los patitos detrás', 30, tira([['anda + patitos', (t, x, z, put_) => { skcBruscaCR(put_, t, x + 100, z, { anim: 'andar', patitos: true }); return null; }], ['', null], ['', null]], { ps: 2.4, yc: -60 })],
    /* ===== PLIEGO ===== */
    ['Pliego: escupeAgua (i) · derretido', 30, tira([...I('escupeAgua', [2, 3, 4, 5]).map(([n, q]) => [n, { ...q, quien: 'pliego' }]), ['derretido', { anim: 'derretido', quien: 'pliego' }]], { ps: 2.9, yc: -45, sp: 102, rotY: -8 })],
    ['Pliego: cuadruplicado · leeVale · leeTapa', 30, tira([['cuadrup 3', { anim: 'cuadruplicado', i: 3, quien: 'pliego' }], ['cuadrup 7', { anim: 'cuadruplicado', i: 7, quien: 'pliego' }], ['leeVale 1', { anim: 'leeVale', i: 1, quien: 'pliego' }],
      ['leeVale 3', { anim: 'leeVale', i: 3, quien: 'pliego' }], ['leeVale 5', { anim: 'leeVale', i: 5, quien: 'pliego' }], ['leeTapa', { anim: 'leeTapa', quien: 'pliego' }]], { ps: 2.9, yc: -45, sp: 102, rotY: -8 })],
    ['Pliego derretido en la planta cien (color)', 30, t => { camCR('cien'); fill('#000'); const V = [300, 640]; const R = cienCR((put_, t, A) => { copiaCR(put_, t, A.copia[0], A.copia[1], {}); },
        t, { color: (put_, t) => { sk(put_, t, V[0], V[1], { anim: 'reposo' }); skcPliegoCR(put_, t, V[0] + 100, V[1] - 30, { anim: 'derretido' }); } }); postFx(t, R.tono); }],
    /* ===== EL COSTE (sin decorado: el ms de la viñeta es casi todo del personaje) ===== */
    ['coste: skiCR solo (flota, mojado, nenúfar, anillos)', 30, t => { fill('#789'); camSet(cEnc(0, 760, 3, -60, 60, -100, -105)); const L = [], put_ = (zz, f) => L.push([zz, f]);
      skiCR(put_, t, 0, 760, { anim: 'flota', y: skcFlotaYCR(-6), superficie: -6, nenufar: true, mojado: 1 }); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); }],
    ['coste: skiCR solo (de pie, mojado 1, charco)', 30, t => { fill('#789'); camSet(cEnc(0, 760, 3, -80, 60, -100, -105)); const L = [], put_ = (zz, f) => L.push([zz, f]);
      skiCR(put_, t, 0, 760, { anim: 'reposo', mojado: 1, nenufar: true }); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); }],
    ['coste: Brusca nada + patitos y Pliego escupe', 30, t => { fill('#789'); camSet(cEnc(0, 760, 2.4, -50, 60, -100, -105)); const L = [], put_ = (zz, f) => L.push([zz, f]);
      skcBruscaCR(put_, t, -120, 760, { superficie: -6, patitos: true }); skcPliegoCR(put_, t, 140, 760, { anim: 'escupeAgua', i: 4 }); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); }],
    /* ===== EL CUAC TRADUCIDO (bocDraw + cuacCR, como lo haría 99_pelicula.js) ===== */
    ['cuac traducido (SKEST.catorce + 3 s)', SKEST.catorce + 3, t => { camCR('estanqueRamiro'); fill('#a8b4bc'); const R = estanqueCR((put_, t, A) => { const ag = A.agua, [x, , z] = A.ramiro;
        ramiroCR(A.enAgua(put_, z), t, 'flota', x, z); skiCR(A.enAgua(put_, z - 30), t, x + 70, z - 30, { anim: 'flota', y: skcFlotaYCR(ag), superficie: ag, nenufar: true, mojado: 1, dir: -1 }); }, t, {}); postFx(t, R.tono);
      bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); cuacCR(DLG, t); }],
    ['cuac traducido (SKTRE.losiente + 1 s)', SKTRE.losiente + 1, t => { camCR('fuenteCerca'); fill('#bcd'); const R = plazaCR((put_, t, A) => { ramiroCR(put_, t, 'pie', -100, 700, { flip: true }); sk(put_, t, -250, 700, { anim: 'tajoDos', u: 1 }); }, t, { gente: 0 }); postFx(t, R.tono);
      bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); cuacCR(DLG, t); }],
  ];
}

const src = cuerpo.toString(), body = src.slice(src.indexOf('{') + 1, src.lastIndexOf('}'));
const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
const tmp = path.join(out, '.ski_cruce_vinetas.js'); fs.writeFileSync(tmp, body);
const r = spawnSync('node', [path.join(__dirname, 'prestamos.js'), ...process.argv.slice(2)], { stdio: 'inherit', env: { COLS: '4', TW: '480', ...process.env, VINETAS: tmp, OUT: 'hoja_ski_cruce' } });
fs.unlinkSync(tmp); process.exit(r.status || 0);

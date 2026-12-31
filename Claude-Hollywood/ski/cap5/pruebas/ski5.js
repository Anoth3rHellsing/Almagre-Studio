/* SKI · capítulo 5 · hojas de lo nuevo de SKI, Brusca y Pliego (agente K2: ../src/ski.js, 10_reparto.js, 11_reparto2.js).
   uso: SK_TAG=k2 node pruebas/ski5.js [parte]   → pruebas/out/hoja_ski5.png (SKI: tiras ×2 y planos en un almacén de prueba)
                                                  y pruebas/out/hoja_brusca_pliego5.png (Brusca y Pliego: tiras ×3 y planos)
        parte: 'ski' | 'reparto' (solo esa hoja) · 'cuadros' | 'mundo' | 'tiras' | 'planos' (solo esa mitad, en pruebas/out/ski5_<parte>.png)
        SK_HTML=ruta.html: otro HTML que no sea ../dist/ski-cap5<tag>.html · GRANDE=1: los planos a 1280×720, en una columna · PLANO=3,4: solo esos planos (desde 0)
   En los planos, las cruces son los anclajes que devuelve cada uno (amarillo: mano · rojo: punta / boca · verde: sitio · cian: hombroD / testa).
   Mira free -m (más de 3000 libres). */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const tag = process.env.SK_TAG ? '-' + process.env.SK_TAG : '', parte = process.argv[2] || '';
  let b; try { b = await chromium.launch(); } catch (e) { b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' }); }
  try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }); const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' | ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + (process.env.SK_HTML ? path.resolve(process.env.SK_HTML) : path.resolve(__dirname, `../dist/ski-cap5${tag}.html`)) + '?t=1'); await p.waitForFunction(() => window.__ready, null, { timeout: 900000 });
  await p.addStyleTag({ content: '#play,.prog,.hint{display:none!important}' });
  const out = path.resolve(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const hojas = await p.evaluate(({ parte, grande, cuales }) => {
    const S5 = { espada: 'ganga', manoD: 1, hombro: 1, indiceD: 1, pieI: 1, parches: 'pecho,brazo' };
    /* ---- las tiras: cada fila, [rótulo, id, lista de opciones de cuadro] ---- */
    const tira = (anim, o = {}, paso = 1, vista = 'tres4') => { const L = SKI.ANIM[vista][anim].map((_, i) => ({ vista, anim, i, ...S5, ...o })); return paso > 1 ? L.filter((_, i) => i % paso === 0 || i === L.length - 1) : L; };
    const uno = (anim, i, o = {}, vista = 'tres4') => ({ vista, anim, i, ...S5, ...o });
    const F = [
      ['cruz (8: se toca los cinco parches) · con cuenta 1 … 5 (los dedos)', 'ski4', [...tira('cruz'), ...[1, 2, 3, 4, 5].map(n => uno('cruz', 0, { cuenta: n }))]],
      ['apoyado (4) · apoyadoSusto (6: el codo se le va)', 'ski4', [...tira('apoyado'), ...tira('apoyadoSusto')]],
      ['agachado (4) · agachadoSenala (2) · mano (4) · senala (3)', 'ski4', [...tira('agachado'), ...tira('agachadoSenala'), ...tira('mano'), ...tira('senala')]],
      ['senalaAtras (3) · escucha (4) · firma (4) · piensa (2)', 'ski4', [...tira('senalaAtras'), ...tira('escucha'), ...tira('firma'), ...tira('piensa')]],
      ['abreCaja (u: 0 → 1, uno de cada dos) · miraPecho (4)', 'ski4', [...tira('abreCaja', {}, 2), ...tira('miraPecho', {}, 2)]],
      ['guardaPapel (u) · limpia (6)', 'ski4', [...tira('guardaPapel', {}, 2), ...tira('limpia', {}, 2)]],
      ['trepa (u: los pies los sube la escena con skiTrepaYSK)', 'ski4', tira('trepa', {}, 2)],
      ['bajaBalda (u; skiBajaYSK)', 'ski4', tira('bajaBalda', {}, 2)],
      ['carga (u: se echa la figura a la espalda; la figura va aparte, ver los planos)', 'ski4', tira('carga', {}, 2)],
      ['cargaAnda (8) · carga2 (4: una en cada hombro)', 'ski4', [...tira('cargaAnda'), ...tira('carga2')]],
      ['carga2Anda (8)', 'ski4', tira('carga2Anda')],
      ['ponePie (u: la descarga y la planta de pie)', 'ski4', tira('ponePie', {}, 2)],
      ['miraMano (u: su mano de éter junto a la de la figura)', 'ski4', tira('miraMano', {}, 2)],
      ['leeEtiqueta (u: le gira la muñeca y lee) · leeRapido (4)', 'ski4', [...tira('leeEtiqueta', {}, 2), ...tira('leeRapido', {}, 2)]],
      ['aguanta (4) · aguantaClava (u: clava a Ganga de puntal)', 'ski4', [...tira('aguanta'), ...tira('aguantaClava', {}, 2)]],
      ['aguantaPuntal (4) · con recta .5 · 1 (Ganga RECTA) · aguantaCrac (6: el hombro)', 'ski4', [...tira('aguantaPuntal'), uno('aguantaPuntal', 0, { recta: .5 }), uno('aguantaPuntal', 0, { recta: 1 }), ...tira('aguantaCrac', { hombroD: 1, hombroU: 0 })]],
      ['aguantaHombros (u: se cuadra; con hombroD) · aguantaRespira (4) · aguanta con resbala', 'ski4', [...tira('aguantaHombros', { hombroD: 1 }, 2), ...tira('aguantaRespira', { hombroD: 1 }), uno('aguanta', 0, { resbala: 1 }), uno('aguantaPuntal', 1, { resbala: 1 })]],
      ['palpa (6: la puerta sin pomo) · de espaldas (4) · miraAtras (5)', 'ski4', [...tira('palpa', {}, 2), ...tira('palpa', {}, 1, 'espalda'), ...tira('miraAtras')]],
      ['descuelga (u: el albarán del clavo) · cuelga (u)', 'ski4', [...tira('descuelga', {}, 2), ...tira('cuelga', {}, 3)]],
      ['escribeDedo (6) · con tinta 1 · 2 · rasca (4, sentado: la mano izquierda, sin mirar)', 'ski4', [...tira('escribeDedo'), uno('escribeDedo', 1, { tinta: 1 }), uno('escribeDedo', 3, { tinta: 2 }), ...tira('rasca')]],
      ['hombroD: hombroU 0 · .25 · .5 · .75 · 1 (el éter sube y se cierra) · runas 1 · 2 · 3 · de frente: aguanta (4)', 'ski4', [...[0, .25, .5, .75, 1].map(u => uno('reposo', 0, { hombroD: 1, hombroU: u })), ...[1, 2, 3].map(n => uno('reposo', 0, { hombroD: 1, runas: n })), ...tira('aguanta', {}, 1, 'frente')]],
    ];
    const rep = (id, lista) => lista.filter(g => g.every(a => REP_ANIM_SK[id] && REP_ANIM_SK[id][a])).map(g => [(id === 'brusca' ? 'Brusca · ' : 'Pliego · ') + g.map(a => `${a} (${REP_ANIM_SK[id][a].length})`).join(' · '), id, g.flatMap(a => REP_ANIM_SK[id][a].map((_, i) => ({ anim: a, i })))]);
    const B = [
      ...rep('brusca', [['comeEtiqueta'], ['comeEtiquetaBaja'], ['estira', 'digna'], ['subida'], ['masticaMira'], ['lameton'], ['asco', 'carrerilla'], ['embiste'], ['topetazo', 'echa'], ['empuja'], ['levanta', 'gusto'], ['apoyaHombro', 'duermeHombro'], ['apoyaPierna', 'duermePierna']]),
      ...rep('pliego', [['encantado'], ['mide', 'pluma'], ['escribe'], ['saltitos'], ['prueba'], ['contrato'], ['calzo', 'leeLengua'], ['cierra']]),
    ];
    /* ---- los planos en el mundo ---- */
    const capas = f => t => { const L = []; f(t, (z, fn) => L.push([z, fn])); L.sort((a, b_) => b_[0] - a[0]); for (const q of L) q[1](); };
    const rect = (x0, y0, x1, y1, z, col) => { const a = toPx(PJ(x0, -y1, z)), b_ = toPx(PJ(x1, -y0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(a[0], a[1], b_[0] - a[0], b_[1] - a[1]); ctx.restore(); T0(); };
    const sala = (enc, f, o = {}) => t => { camSet(cEnc(...enc)); const osc = o.osc ? .4 : 1, hz = toPx(PJ(0, 0, 2600))[1], C = (r, g, b_) => `rgb(${r * osc | 0},${g * osc | 0},${b_ * osc | 0})`;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = C(58, 84, 96); ctx.fillRect(0, 0, W, hz); ctx.fillStyle = C(96, 110, 108); ctx.fillRect(0, hz, W, H - hz);
      for (let k = 0; k < 14; k++) { const [, y] = toPx(PJ(0, 0, 2600 - k * 170)); ctx.fillStyle = C(80, 94, 94); ctx.fillRect(0, y, W, 2); } ctx.restore(); T0();
      if (o.pared) { rect(-2000, 0, 2000, 600, o.pared, C(64, 78, 90)); rect(-52, 0, 52, 214, o.pared, C(106, 76, 52)); rect(-50, 0, 50, 3, o.pared, '#e2ecff'); }
      capas(f)(t); };
    const cruz = (put, p, col = '#ff3') => { if (!p) return; put(-9999, () => { const [x, y] = toPx(PJ(p[0], -p[1], p[2])); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.fillRect(x - 5, y, 11, 1); ctx.fillRect(x, y - 5, 1, 11); ctx.restore(); T0(); }); };
    const balda = (put, x0, x1, alto, z, col = '#6a5038') => put(z + 6, () => rect(x0, alto - 7, x1, alto, z + 6, col));
    const PAR = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI'];
    const sk = (put, t, x, o = {}, z = 1000) => skiSK(put, t, x, z, { espada: 'ganga', parches: PAR, ...o });
    const hueco = (put, t, i, x, z, o = {}) => (typeof huecoSK === 'function' ? huecoSK(put, t, i, x, z, o) : skiBultoSK(put, t, x, o.y || 0, z, o.rot || 0, o));
    const E = [0, 1000, 2.6, -85, 30, -160, -110], E2 = [0, 1000, 2.3, -95, 30, -200, -120], EC = [0, 1000, 4.4, -150, 0, -40, -150];
    const PS5 = [
      ['hombroD en el mundo (parches + hombroD): hombroU 0 · .5 · 1; la cruz cian es R.hombroD', 1.0, sala(EC, (t, put) => { [0, .5, 1].forEach((u, n) => { const R = sk(put, t, -110 + n * 110, { parches: [...PAR, 'hombroD'], hombroU: u }); cruz(put, R.hombroD, '#3ff'); }); })],
      ['runas .5 · 1 · 2 (a oscuras: el resplandor)', 1.0, sala(E, (t, put) => { [.5, 1, 2].forEach((r, n) => sk(put, t, -190 + n * 190, { parches: [...PAR, 'hombroD'], runas: r })); }, { osc: 1 })],
      ['cruz + cuenta 3 · apoyado (R.sitio.codo, en verde: ahí va el canto de la balda) · agachadoSenala', 1.0, sala(E, (t, put) => { sk(put, t, -210, { anim: 'cruz', i: 0, cuenta: 3 }); const R = sk(put, t, -20, { anim: 'apoyado' }); balda(put, R.sitio.codo[0] - 4, R.sitio.codo[0] + 200, R.sitio.codo[1], 1000); cruz(put, R.sitio.codo, '#3f3'); const R2 = sk(put, t, 190, { anim: 'agachadoSenala', dir: -1 }); cruz(put, R2.mano); })],
      ['carga u = 0 · .35 · .7 · 1 (o.carga: 0 → huecoSK en R.carga)', 1.0, sala(E2, (t, put) => { [0, .35, .7, 1].forEach((u, n) => sk(put, t, -290 + n * 195, { anim: 'carga', u, carga: 0 })); })],
      ['cargaAnda · carga2 (o.carga: [1, 4]) · carga2Anda', 1.0, sala(E2, (t, put) => { sk(put, t, -300, { anim: 'cargaAnda', i: 2, carga: 0 }); sk(put, t, -30, { anim: 'carga2', carga: [1, 4] }); sk(put, t, 270, { anim: 'carga2Anda', i: 3, carga: [1, 4] }); })],
      ['ponePie u = 0 · .3 · .55 · .8 · 1 (queda de pie en R.sitio.figura, en verde)', 1.0, sala(E2, (t, put) => { [0, .3, .55, .8, 1].forEach((u, n) => { const R = sk(put, t, -320 + n * 160, { anim: 'ponePie', u, carga: 0 }); cruz(put, R.sitio.figura, '#3f3'); }); })],
      ['trepa u = .15 · .45 · .7 · 1 (balda a 150 cm; y = skiTrepaYSK(u, 150); el canto en R.sitio.canto)', 1.0, sala([0, 1000, 1.7, -150, 30, -260, -150], (t, put) => { balda(put, -500, 520, 150, 1000); [.15, .45, .7, 1].forEach((u, n) => { sk(put, t, -380 + n * 240, { anim: 'trepa', u, y: skiTrepaYSK(u, 150), sombra: u < .4 }); }); })],
      ['sentadoBalda · bajaBalda u = .3 · .6 · .8 · 1 (y = skiBajaYSK(u, 150))', 1.0, sala([0, 1000, 1.7, -150, 30, -260, -150], (t, put) => { balda(put, -500, 520, 150, 1000); sk(put, t, -400, { anim: 'sentadoBalda', y: 150, sombra: false }); [.3, .6, .8, 1].forEach((u, n) => sk(put, t, -200 + n * 200, { anim: 'bajaBalda', u, y: skiBajaYSK(u, 150), sombra: u > .9 })); })],
      ['la vuelta: aguanta contra la estantería (el tablón marrón, en R.sitio.espalda) · aguantaClava u=.6 · aguantaPuntal recta 0 → 1 (verde: R.sitio espalda / puntal / pomo de Ganga; rojo: R.punta)', 1.0, sala(E2, (t, put) => { [['aguanta', {}], ['aguantaClava', { u: .6 }], ['aguantaPuntal', {}], ['aguantaPuntal', { recta: 1 }]].forEach(([anim, o], n) => { const x = -280 + n * 195, R = sk(put, t, x, { anim, ...o });
        if (R.sitio) { put(1004, () => rect(R.sitio.espalda[0] - 30, 0, R.sitio.espalda[0], 214, 1004, '#6a4c34')); cruz(put, R.sitio.espalda, '#3f3'); cruz(put, R.sitio.puntal, '#3f3'); cruz(put, R.sitio.pomo, '#3f3'); } cruz(put, R.punta, '#f33'); }); })],
      ['aguantaPuntal con resbala 0 · .5 · 1 · 2 (cada unidad, un palmo hacia delante; la cruz amarilla es donde estaba) · aguantaCrac i=3 con hombroD · aguantaRespira', 1.0, sala(E2, (t, put) => { [0, .5, 1, 2].forEach((r, n) => { const x = -330 + n * 125; cruz(put, [x, 0, 1000]); sk(put, t, x, { anim: 'aguantaPuntal', resbala: r }); });
        sk(put, t, 190, { anim: 'aguantaCrac', i: 3, parches: [...PAR, 'hombroD'], hombroU: .3 }); sk(put, t, 340, { anim: 'aguantaRespira', parches: [...PAR, 'hombroD'] }); })],
      ['miraMano u=.6 · leeEtiqueta u=.7 · limpia (la figura, en R.sitio.figura mirándole)', 1.0, sala(E2, (t, put) => { [['miraMano', { u: .6 }], ['leeEtiqueta', { u: .7 }], ['limpia', { i: 2 }]].forEach(([anim, o], n) => { const x = -300 + n * 250, R = sk(put, t, x, { anim, ...o }); hueco(put, t, 0, R.sitio.figura[0], 1001, { dir: -1 }); cruz(put, R.mano); if (R.sitio.muneca) cruz(put, R.sitio.muneca, '#3f3'); }); })],
      ['abreCaja u=.3 · .8 (la caja de K1 en R.sitio.caja) · escribeDedo tinta 2 · piensa', 1.0, sala(E, (t, put) => { [.3, .8].forEach((u, n) => { const R = sk(put, t, -250 + n * 150, { anim: 'abreCaja', u }); if (typeof hueUtilSK === 'function') hueUtilSK(put, t, 'caja', R.sitio.caja[0], 0, 999, { abre: u > .5 ? 1 : u > .2 ? .5 : 0 }); cruz(put, R.sitio.tapa, '#3f3'); }); sk(put, t, 80, { anim: 'escribeDedo', tinta: 2 }); sk(put, t, 220, { anim: 'piensa' }); })],
      ['palpa (3/4) · de espaldas (vista: \'espalda\') · descuelga u=.5 (R.sitio.clavo) · miraAtras', 1.0, sala(E, (t, put) => { sk(put, t, -240, { anim: 'palpa' }); sk(put, t, -90, { anim: 'palpa', vista: 'espalda' }); const R = sk(put, t, 60, { anim: 'descuelga', u: .5 }); cruz(put, R.sitio.clavo, '#3f3'); sk(put, t, 220, { anim: 'miraAtras', i: 3 }); })],
      ['senala · senalaAtras · escucha · mano · firma (cruz: R.mano / R.manoI en cian)', 1.0, sala(E, (t, put) => { ['senala', 'senalaAtras', 'escucha', 'mano', 'firma'].forEach((anim, n) => { const R = sk(put, t, -260 + n * 130, { anim, i: 2 }); cruz(put, R.mano); cruz(put, R.manoI, '#3ff'); }); })],
    ];
    const pl = (put, t, x, o = {}, z = 1000) => seresSK(put, t, 'pliego', x, z, o), br = (put, t, x, o = {}, z = 1000) => monstruoSK(put, t, 'brusca', x, z, o);
    const PR5 = [
      ['Brusca comeEtiqueta i=3 de la frente de un Hueco (R.boca, rojo) · comeEtiquetaBaja (de una caja) · estira', 1.0, sala(E, (t, put) => { hueco(put, t, 6, -150, 1001, { dir: -1, lote: true }); const R = br(put, t, -235, { anim: 'comeEtiqueta', i: 3 }); cruz(put, R.boca, '#f33');
        if (typeof hueUtilSK === 'function') hueUtilSK(put, t, 'caja', 60, 0, 1001, {}); const R2 = br(put, t, -20, { anim: 'comeEtiquetaBaja', i: 3 }); cruz(put, R2.boca, '#f33'); const R3 = br(put, t, 200, { anim: 'estira', i: 3 }); cruz(put, R3.boca, '#f33'); })],
      ['Brusca digna · subida (en una balda a 90: o.y) · masticaMira (mira a SKI)', 1.0, sala(E, (t, put) => { br(put, t, -230, { anim: 'digna' }); balda(put, -150, 60, 90, 1000); br(put, t, -50, { anim: 'subida', i: 6, y: 90, sombra: false }); br(put, t, 120, { anim: 'masticaMira', i: 3 }); sk(put, t, 250, { dir: -1 }); })],
      ['Brusca carrerilla · embiste · topetazo i=2 contra la puerta (R.testa, cian) · echa', 1.0, sala(E2, (t, put) => { br(put, t, -330, { anim: 'carrerilla', i: 3 }); br(put, t, -160, { anim: 'embiste', i: 2 }); const R = br(put, t, 30, { anim: 'topetazo', i: 2 }); if (R.testa) { put(1004, () => rect(R.testa[0], 0, R.testa[0] + 30, 214, 1004, '#6a4c34')); cruz(put, R.testa, '#3ff'); } br(put, t, 250, { anim: 'echa', i: 3 }); })],
      ['Brusca empuja por la balda: las figuras caen delante (R.testa)', 1.0, sala(E2, (t, put) => { balda(put, -500, 520, 120, 1000); const R = br(put, t, -160, { anim: 'empuja', i: 3, y: 120, sombra: false }); cruz(put, R.testa, '#3ff'); const xT = R.testa ? R.testa[0] : -100; hueco(put, t, 4, xT + 14, 1000, { y: 120, rot: .35, sombra: false }); hueco(put, t, 2, xT + 120, 1000, { y: 120, rot: .9, sombra: false }); })],
      ['SKI sentadoBalda + rasca; Brusca a su izquierda en la balda, duermeHombro (dir −1, detrás: z + 2): R.boca (rojo) en su hombro, R.manoI (amarillo) la rasca', 1.0, sala([0, 1000, 3.0, -190, 20, -100, -190], (t, put) => { balda(put, -400, 400, 120, 1000); const R = sk(put, t, -60, { anim: 'rasca', y: 120, sombra: false, parches: [...PAR, 'hombroD'] });
        const nada = () => {}, d = br(nada, t, 0, { anim: 'duermeHombro', i: 0, dir: -1, y: 120 }, 1002).boca[0], Rb = br(put, t, -60 + 20 - d, { anim: 'duermeHombro', dir: -1, y: 120, sombra: false }, 1002); cruz(put, Rb.boca, '#f33'); cruz(put, R.manoI); })],
      ['… y apoyaPierna: SKI sentado en la balda (a 78), Brusca de pie en el suelo (dir −1, delante: z − 2) con la testa (cian) bajo su mano (R.manoI)', 1.0, sala([0, 1000, 3.0, -150, 20, -100, -150], (t, put) => { balda(put, -400, 400, 78, 1000); const R = sk(put, t, -60, { anim: 'rasca', y: 78, sombra: false, parches: [...PAR, 'hombroD'] });
        const nada = () => {}, d = br(nada, t, 0, { anim: 'duermePierna', i: 0, dir: -1 }, 998).testa[0], Rb = br(put, t, R.manoI[0] + 3 - d, { anim: 'duermePierna', dir: -1 }, 998); cruz(put, Rb.testa, '#3ff'); cruz(put, R.manoI); })],
      ['Pliego mide: pliegoLenguaSK hasta R.cara de SKI · prueba hasta su mano izquierda (R.manoI) · saltitos', 1.0, sala(E, (t, put) => { const R = sk(put, t, -120, { dir: -1 }); if (typeof pliegoLenguaSK === 'function') pliegoLenguaSK(put, t, -270, 1000, R.cara, { anim: 'mide' }); const R2 = sk(put, t, 190, { anim: 'mano', i: 3, dir: -1 }); cruz(put, R2.manoI, '#3ff'); if (typeof pliegoLenguaSK === 'function') pliegoLenguaSK(put, t, 20, 1000, R2.manoI, { anim: 'prueba', i: 2 }); pl(put, t, 300, { anim: 'saltitos', i: 2 }); })],
      ['Pliego contrato bajo la mano de SKI (firma) · con firma: 1 y sello', 1.0, sala(E, (t, put) => { const R = sk(put, t, -80, { anim: 'firma', i: 1, dir: -1 }); cruz(put, R.mano); if (typeof pliegoLenguaSK === 'function') pliegoLenguaSK(put, t, -230, 1000, R.mano, { anim: 'contrato', i: 5 }); pl(put, t, 110, { anim: 'contrato', i: 5, firma: 1, sello: 1 }); })],
      ['Pliego encantado i=2 · pluma · escribe i=3 · leeLengua · cierra i=4 · calzo', 1.0, sala(E2, (t, put) => { pl(put, t, -330, { anim: 'encantado', i: 2 }); pl(put, t, -220, { anim: 'pluma' }); pl(put, t, -80, { anim: 'escribe', i: 3 }); pl(put, t, 70, { anim: 'leeLengua', i: 1 }); pl(put, t, 210, { anim: 'cierra', i: 4 }); pl(put, t, 340, { anim: 'calzo' }); })],
    ];
    /* ---- componer ---- */
    const hoja = (filas, planos, medio) => { const hacerF = medio !== 'planos', hacerP = medio !== 'tiras', ff = hacerF ? filas : [], pp = hacerP ? planos.filter((_, i) => !cuales || cuales.includes(i)) : [];
      const alto = id => (id === 'ski4' ? 216 : 190), cols = grande ? 1 : 3, tw = grande ? 1280 : 640, th = grande ? 720 : 360; let y = 0; const Y = ff.map(([, id]) => { const y0 = y; y += alto(id) + 18; return y0; }), yP = y, rowsP = Math.ceil(pp.length / cols);
      const S = document.createElement('canvas'); S.width = grande && !ff.length ? 1280 : 1920; S.height = yP + rowsP * (th + 20) + 4; const g = S.getContext('2d'); g.imageSmoothingEnabled = false;
      g.fillStyle = '#39414a'; g.fillRect(0, 0, S.width, S.height); g.font = '13px monospace';
      ff.forEach(([rot, id, L], j) => { const y0 = Y[j]; g.fillStyle = '#20262c'; g.fillRect(0, y0, S.width, 18); g.fillStyle = '#ddd'; g.fillText(rot, 4, y0 + 13);
        const esS = id === 'ski4', k = esS ? 2 : 3, paso = Math.min(esS ? 150 : id === 'brusca' ? 190 : 235, Math.floor(1900 / L.length)), yb = y0 + 18 + (esS ? 176 : 172);
        L.forEach((f, i) => { const c = elencoCanvas(id, f), E_ = ELENCO[id], x = 10 + i * paso + (esS ? 66 : id === 'brusca' ? 92 : 96);
          g.fillStyle = '#566270'; g.fillRect(x - 50, yb, 110, 1); g.drawImage(c, Math.round(x - (c.foot + .5) * k), Math.round(yb - (E_.suelo + 1) * k), c.width * k, c.height * k); }); });
      pp.forEach(([rot, t, f], i) => { window.__prueba = f; window.__seek(t, 2); const x = (i % cols) * tw, y1 = yP + Math.floor(i / cols) * (th + 20); g.drawImage(document.getElementById('cv'), x, y1 + 20, tw, th); g.fillStyle = '#20262c'; g.fillRect(x, y1, tw, 20); g.fillStyle = '#ddd'; g.fillText(rot, x + 4, y1 + 14); });
      window.__prueba = null; return S.toDataURL('image/png'); };
    const medio = parte === 'cuadros' || parte === 'tiras' ? 'tiras' : parte === 'mundo' || parte === 'planos' ? 'planos' : '';
    const res = {};
    if (parte !== 'reparto') res.ski = hoja(F, PS5, medio);
    if (parte !== 'ski') res.reparto = hoja(B, PR5, medio);
    return res; }, { parte, grande: !!process.env.GRANDE, cuales: process.env.PLANO ? process.env.PLANO.split(',').map(Number) : null });
  const suf = ['cuadros', 'tiras', 'mundo', 'planos'].includes(parte) ? '_' + parte : process.env.GRANDE || process.env.PLANO ? '_prueba' : '';
  for (const [q, url] of Object.entries(hojas)) { const nombre = suf ? `ski5_${q}${suf}.png` : q === 'ski' ? 'hoja_ski5.png' : 'hoja_brusca_pliego5.png'; fs.writeFileSync(path.join(out, nombre), Buffer.from(url.split(',')[1], 'base64')); console.log(nombre); }
  console.log('errores:', errs.length); [...new Set(errs)].slice(0, 12).forEach(e => console.log('  ', e));
  } finally { await b.close(); }
})();

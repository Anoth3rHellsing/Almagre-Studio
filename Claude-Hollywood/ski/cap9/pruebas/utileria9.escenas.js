/* las viñetas de utileria9.js: window.__ESC9[hoja] = [[rótulo, clave, t => { pinta }, t | () => t]…] (se carga dentro de la página) */
(() => {
  const fondo = (c1, c2) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); };
  const DIA = ['#8a6238', '#3c2616'], NOCHE = ['#1c2a58', '#0a1024'], PAPEL = ['#d8c090', '#a07c4c'], OSC = ['#2a2030', '#120e18'];
  const quad = (P, col, zs) => put(zs, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = col; ctx.beginPath(); P.forEach((q, i) => { const s = toPx(PJ(q[0], -q[1], q[2])); i ? ctx.lineTo(...s) : ctx.moveTo(...s); }); ctx.fill(); ctx.restore(); T0(); });
  const suelo = (y, x0, x1, z0, z1, col) => quad([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], col, z1 + 5);
  const luces = fn => { lightsBegin(); fn(); lightsComp(0); flush(); lightsComp(1); };
  const ski = (x, z, o) => skiSK(put, T_TP, x, z, { ...skiEstadoSK(SKTRA.anda), anim: 'reposo', dir: 1, ...o });
  const E = window.__ESC9 = {};
  E.ondas = [
    ['ñi (20 cm) · traga · fi · paso · escalón', 'chicas', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 400, 2.6, -70, 60)); suelo(0, -400, 400, 330, 700, '#5a3c22'); let i = 0; for (const f of ['ni', 'traga', 'fi', 'paso', 'escalon']) ondaSK(put, t, t - .28, -190 + i++ * 95, 60, 400, { fuerza: f }); })],
    ['ñi en el puente, a los 0,1 · 0,3 · 0,6 · 0,9 s', 'ni', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 400, 4, -40, 60)); suelo(0, -400, 400, 330, 700, '#5a3c22'); [.1, .3, .6, .9].forEach((e, i) => ondaSK(put, t, t - e, -120 + i * 80, 40, 400, { fuerza: 'ni' })); })],
    ['voz · libro (cada uno por su sitio)', 'medias', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 700, 1, -150, 60)); suelo(0, -900, 900, 400, 1600, '#5a3c22'); ondaSK(put, t, t - .4, -320, 120, 700, { fuerza: 'voz' }); ondaSK(put, t, t - .5, 320, 60, 700, { fuerza: 'libro' }); })],
    ['farola de noche (12 m), de cara y por el suelo', 'farola', t => luces(() => { fondo(...NOCHE); camSet(cEnc(0, 900, .62, -200, 60)); suelo(0, -1500, 1500, 400, 2600, '#141c3a'); ondaSK(put, t, t - .35, 0, 165, 900, { fuerza: 'farola', color: 'plata', modo: 'los2' }); })],
    ['farolas CLANG CLANG CLANG', 'farolas', t => luces(() => { fondo(...NOCHE); camSet(cEnc(0, 900, .5, -200, 60)); suelo(0, -1500, 1500, 400, 2600, '#141c3a'); ondasSK(put, t, [.1, .5, .95].map((e, i) => [t - e, 500 - i * 450, 165, 900, { fuerza: 'farola', color: 'plata' }])); })],
    ['la nota de Fa, subiendo (1,2 s)', 'nota', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 700, .55, -520, 60)); suelo(0, -900, 900, 400, 1600, '#5a3c22'); ondaNotaSK(put, t, t - 1.2, 0, 30, 700, { alto: 1200 }); })],
    ['nana rota (junta 0)', 'nana0', t => luces(() => { fondo(...NOCHE); camSet(cEnc(0, 700, .9, -120, 60)); suelo(0, -900, 900, 400, 1600, '#141c3a'); ondasNanaSK(put, t, Array.from({ length: 12 }, (_, i) => [-220 + i * 40, 36, 700 + (i % 2) * 30]), { junta: 0, t0: 0 }); }), 8.3],
    ['nana .55', 'nana1', t => luces(() => { fondo(...NOCHE); camSet(cEnc(0, 700, .9, -120, 60)); suelo(0, -900, 900, 400, 1600, '#141c3a'); ondasNanaSK(put, t, Array.from({ length: 12 }, (_, i) => [-220 + i * 40, 36, 700 + (i % 2) * 30]), { junta: .55, t0: 0 }); }), 8.3],
    ['nana serena (junta 1)', 'nana2', t => luces(() => { fondo('#4a3a50', '#2c2030'); camSet(cEnc(0, 700, .9, -120, 60)); suelo(0, -900, 900, 400, 1600, '#40302c'); ondasNanaSK(put, t, Array.from({ length: 12 }, (_, i) => [-220 + i * 40, 36, 700 + (i % 2) * 30]), { junta: 1, t0: 0 }); }), 8.3],
    ['polvo suspendido con una onda de voz', 'polvo', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 500, 1.4, -110, 60)); suelo(0, -900, 900, 400, 1600, '#5a3c22'); const L = [[t - .45, 0, 100, 500, { fuerza: 'voz' }]]; polvoOndasSK(put, t, L, { caja: [-420, 420, 4, 300, 380, 900], n: 260 }); ondasSK(put, t, L); })],
    ['picado: tumbada', 'picado', t => luces(() => { fondo(...PAPEL); camSet({ x: 0, y: -900, z: 0, zoom: .5, ty: -330 }); suelo(0, -900, 900, 300, 2600, '#b89460'); ondaSK(put, t, t - .4, 0, 0, 900, { fuerza: 'golpe', modo: 'suelo' }); })],
    ['sobre papel claro', 'claro', t => luces(() => { fondo(...PAPEL); camSet(cEnc(0, 400, 2, -90, 60)); ondaSK(put, t, t - .3, -100, 90, 400, { fuerza: 'escalon' }); ondaSK(put, t, t - .3, 120, 90, 400, { fuerza: 'paso' }); })]
  ];
  const linea = (who, k) => () => { const d = DLG.find(q => q.who === who && Math.abs(q.t - k()) < .05); return d.end - .05; };
  const boc = (c, f) => t => luces(() => { fondo(...c); POS = {}; camSet(cEnc(0, 400, 3.4, -70, 60)); suelo(0, -400, 400, 330, 700, '#40302c'); if (f) f(t); flush(); bocDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); });
  const oreja = (x, l) => t => { ski(x, 400, { dir: 1 }); utiOrejaPosSK(x, 400, 1, l ? { lado: l } : {}); };
  E.bocadillos = [
    ['la cuenta, pegada a la oreja', 'cuenta', boc(DIA, oreja(30)), linea('grimrbajo', () => SKTRA.cuenta)],
    ['la cuenta 2, forzada a la izquierda', 'cuenta2', boc(DIA, oreja(60, -1)), linea('grimrbajo', () => SKTRA.cuenta2)],
    ['«Uno.» en el prado', 'uno', boc(NOCHE, oreja(20)), linea('grimrbajo', () => SKPUM.uno)],
    ['sin POS.oreja', 'suelta', boc(NOCHE), linea('grimrbajo', () => SKTRA.cuenta)],
    ['Grímr de siempre (comparar)', 'grimr', boc(DIA), linea('grimr', () => SKTRA.noquiero)],
    ['SKI antes de la garganta', 'ski0', boc(DIA), linea('ski', () => SKLIR.callado)],
    ['SKI después: «...¿Hola?»', 'ski1', boc(DIA), linea('ski', () => SKMIN.hola)],
    ['SKI después, larga', 'ski2', boc(NOCHE), linea('ski', () => SKPUM.cofre)]
  ];
  const ins = (n, f) => t => luces(() => { fondo(...OSC); utiFondoSK({ noche: n }); f(t); });
  E.insertos = [
    ['BIENVENIDO', 'bien', ins(0, () => utiCartelPintaSK('bienvenido')), 1],
    ['SHHH', 'shhh', ins(0, () => utiCartelPintaSK('shhh')), 1],
    ['girando (giro .36)', 'giro1', ins(0, () => utiCartelPintaSK('bienvenido', { otra: 'shhh', giro: .36 })), 1],
    ['girando (giro .56)', 'giro2', ins(0, () => utiCartelPintaSK('bienvenido', { otra: 'shhh', giro: .56 })), 1],
    ['RONC', 'ronc', ins(0, () => utiCartelPintaSK('ronc')), 1],
    ['NO (cuarenta años sin usarse)', 'no', ins(0, () => utiCartelPintaSK('no')), 1],
    ['GRACIAS', 'gracias', ins(0, () => utiCartelPintaSK('gracias', { esc: 4 })), 1],
    ['MULTA', 'multa', ins(0, () => utiCartelPintaSK('multa', { esc: 4 })), 1],
    ['tacha y escribe', 'multa2', ins(0, () => utiCartelPintaSK('multa', { esc: 4, tacha: 1, escribe: .6 })), 1],
    ['PAGADO', 'pagado', ins(0, () => utiCartelPintaSK('multa', { esc: 4, tacha: 1, escribe: 1, sello: 1 })), 1],
    ['el SHHH de la Jefa', 'shhhj', ins(0, () => utiCartelPintaSK('shhhj')), 1],
    ['semáforo', 'semaforo', ins(0, t => utiSemaforoPintaSK(t, { luz: 1 })), 1],
    ['pizarra: escribiendo el garabato', 'piz1', ins(0, t => utiPizarraPintaSK(t)), () => SKPTA.escribe + 1.8],
    ['pizarra: garabatos', 'piz2', ins(0, t => utiPizarraPintaSK(t)), () => SKTRA.taberna - .1],
    ['¿QUÉ CUENTAS? a medias', 'piz3', ins(0, t => utiPizarraPintaSK(t)), () => SKTRA.quecuentas + 1.2],
    ['¿QUÉ CUENTAS?', 'piz4', ins(0, t => utiPizarraPintaSK(t)), () => SKTRA.quecuentas + 2],
    ['la manga (a medias)', 'piz5', ins(0, t => utiPizarraPintaSK(t)), () => SKTRA.borra + .75],
    ['borrada', 'piz6', ins(0, t => utiPizarraPintaSK(t)), () => SKTRA.borra + 2],
    ['CANTAN.', 'piz7', ins(0, t => utiPizarraPintaSK(t)), () => SKCRO.cantan + 2],
    ['CANTAN. YA.', 'piz8', ins(0, t => utiPizarraPintaSK(t)), () => SKCRO.ya + 2],
    ['la nota de Fa', 'piz9', ins(.4, t => utiPizarraPintaSK(t)), () => SKMIN.regalo + 1],
    ...[0, .35, .8, 1.4, 2.35, 2.6, 3].map(q => ['trapos quitados: ' + q, 'tr' + q, ins(0, t => utiPaquetePintaSK(t, { quita: q })), 1]),
    ['la tapa', 'tapa', ins(0, () => utiLibroPintaSK()), 1],
    ['el atril: el hueco', 'at0', ins(0, t => utiAtrilPintaSK(t, { encaja: 0 })), 1],
    ['el atril: baja', 'at1', ins(0, t => utiAtrilPintaSK(t, { encaja: .5 })), 1],
    ['el atril: encaja', 'at2', ins(0, t => utiAtrilPintaSK(t, { encaja: .92 })), 1],
    ['abierto', 'ab0', ins(0, t => utiAbiertoPintaSK(t, { pagina: 0 })), 1],
    ['la página, .3', 'ab1', ins(0, t => utiAbiertoPintaSK(t, { pagina: .3 })), 1],
    ['la página, .7', 'ab2', ins(0, t => utiAbiertoPintaSK(t, { pagina: .7 })), 1],
    ['el dedo de Fa', 'ab3', ins(0, t => utiAbiertoPintaSK(t, { pagina: 1, dedo: .7 })), 1],
    ['cantan: brillo', 'ab4', ins(1, t => utiAbiertoPintaSK(t, { pagina: 1, brillo: 1 })), 1],
    ['el contrato, a medias', 'co1', ins(0, () => utiContratoPintaSK({ n: .62 })), 1],
    ['el contrato, firmado', 'co2', ins(0, () => utiContratoPintaSK({ firma: 1 })), 1],
    ['la página: Garganta', 'ga1', ins(.4, () => utiGargantaPintaSK()), 1],
    ['la tapa cae', 'ga2', ins(.4, () => utiGargantaPintaSK({ tapa: .75 })), 1],
    ['avellanas', 'av1', ins(1, t => utiAvellanaPintaSK(t, { tres: 1 })), 1],
    ['avellana: crac', 'av2', ins(1, t => utiAvellanaPintaSK(t, { casca: .4 })), 1],
    ['avellana: dos mitades', 'av3', ins(1, t => utiAvellanaPintaSK(t, { casca: .9 })), 1],
    ['el reloj de arena', 're1', ins(.3, t => utiRelojPintaSK(t, { u: .7 })), 1],
    ['la batuta cae', 'ba1', ins(0, t => utiBatutaPintaSK(t, { cae: .5 })), 1]
  ];
  E.utileria = [
    ['carteles en la mano, con SKI', 'carteles', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 500, 2.6, -70, 60)); suelo(0, -900, 900, 400, 1600, '#5a3c22'); ski(-130, 560); ['bienvenido', 'shhh', 'ronc', 'no', 'gracias'].forEach((c, i) => utiCartelSK(put, t, c, -70 + i * 48, 26, 500, { rot: (i - 2) * .05 })); utiFajoSK(put, t, 170, 26, 500); })],
    ['de lejos: cuarenta SHHH', 'corro', t => luces(() => { fondo(...NOCHE); camSet(cEnc(0, 700, 1, -90, 60)); suelo(0, -900, 900, 400, 1600, '#1c2448'); for (let i = 0; i < 40; i++) utiCartelSK(put, t, 'shhh', -330 + (i % 14) * 50 + (i > 13 ? 20 : 0), 24, 700 + Math.floor(i / 14) * 70, { rot: (hsh(i, 1) - .5) * .2 }); })],
    ['el semáforo y SKI', 'semaf', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 500, 2, -85, 60)); suelo(0, -900, 900, 400, 1600, '#5a3c22'); ski(-60, 500); [0, 1, 2].forEach(i => utiSemaforoSK(put, t, 20 + i * 60, 520, { luz: i })); })],
    ['la pizarrita en el mundo', 'pizm', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 400, 4, -70, 60)); suelo(0, -900, 900, 330, 1600, '#5a3c22'); ski(-20, 410); utiPizarraSK(put, t, 24, 70, 400, { que: '¿QUÉ CUENTAS?', rot: -.06 }); utiPizarraSK(put, t, 70, 70, 400, { que: '(una nota)' }); })],
    ['paquete (3, 2, 1 trapos), libro, abierto', 'libros', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 400, 4, -40, 60)); suelo(0, -900, 900, 330, 1600, '#5a3c22'); [3, 2, 1].forEach((k, i) => utiPaqueteSK(put, t, -120 + i * 40, 0, 400, { trapos: k })); utiLibroSK(put, t, 5, 14, 400); utiAbiertoSK(put, t, 52, 0, 400); utiLibroSK(put, t, 100, 0, 400, { modo: 'plano', rot: .3 }); })],
    ['el atril: hueco, baja, dentro, abierto', 'atril', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 400, 4, -40, 60)); suelo(0, -900, 900, 330, 1600, '#5a3c22'); [{}, { encaja: .6 }, { libro: 'dentro' }, { libro: 'abierto' }].forEach((q, i) => utiAtrilSK(put, t, -90 + i * 60, 400, q)); })],
    ['olla, cuenco (lleno, vacío), platos, cuchara, sopa', 'mesa', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 400, 7, -16, 60)); suelo(0, -900, 900, 330, 1600, '#7a5232'); utiOllaSK(put, t, -68, 0, 410); utiCuencoSK(put, t, -42, 0, 400); utiCuencoSK(put, t, -24, 0, 400, { nivel: 0 }); utiPlatoSK(put, t, -4, 0, 400); utiPlatoSK(put, t, 15, 0, 400, { rebanado: 1 }); utiPlatoSK(put, t, 34, 0, 400, { n: 6 }); utiCucharaSK(put, t, 48, 0, 400, { rot: .3 }); utiSopaSK(put, t, 66, 0, 400, { humo: 1 }); utiSopaSK(put, t, 66, 24, 400, { boca: 'abajo' }); }), 1.7],
    ['avellanas, zapatilla, batuta, reloj, almohadón', 'cosas', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 400, 7, -16, 60)); suelo(0, -900, 900, 330, 1600, '#7a5232'); utiAvellanasSK(put, t, -72, 0, 400); ['entera', 'rota', 'mitad', 'cascara'].forEach((q, i) => utiAvellanaSK(put, t, -60 + i * 6, 0, 400, { estado: q })); utiZapatillaSK(put, t, -20, 0, 400); utiZapatillaSK(put, t, 4, 0, 400, { largo: 10, color: 3 }); utiBatutaSK(put, t, 16, 14, 400, { ang: .7, estela: 1 }); utiRelojSK(put, t, 34, 0, 400, { u: .35 }); utiAlmohadonSK(put, t, 60, 0, 400, { color: 1 }); utiAlmohadonSK(put, t, 60, 16, 400, { color: 3, aplasta: 1 }); }), 1.7],
    ['el perchero, con SKI', 'percha', t => luces(() => { fondo(...DIA); camSet(cEnc(0, 420, 2.6, -62, 60)); suelo(0, -900, 900, 330, 1600, '#5a3c22'); ski(-122, 420, { zapatilla: false }); utiPercheroSK(put, t, 10, 430); }), 1.7],
    ['el perchero, sin la suya', 'percha2', t => luces(() => { fondo(...NOCHE); camSet(cEnc(0, 420, 3.4, -62, 60)); suelo(0, -900, 900, 330, 1600, '#1c2448'); utiPercheroSK(put, t, 0, 430, { falta: true }); }), 1.7],
    ['el montón de almohadones', 'monton', t => luces(() => { fondo(...NOCHE); camSet(cEnc(0, 500, 2.4, -50, 60)); suelo(0, -900, 900, 330, 1600, '#2a3058'); utiAlmohadonesSK(put, t, -90, 0, 500); utiAlmohadonesSK(put, t, 110, 0, 500, { puf: .35, sem: 4 }); }), 1.7]
  ];
  const pl = f => t => { fondo('#000', '#000'); f(t); };
  E.planos = [
    ['la mano llega al paquete', 'paq1', pl(t => utiManoPaquetePintaSK(t, { toca: .5 })), () => SKLIR.toca + .5],
    ['la mano sobre el paquete', 'paq2', pl(t => utiManoPaquetePintaSK(t)), () => SKLIR.toca + 1.7],
    ['los dedos con tiza', 'tiza1', pl(t => utiDedosTizaPintaSK(t, { frota: 0 })), () => SKMIN.dedos + .5],
    ['se frota la yema', 'tiza2', pl(t => utiDedosTizaPintaSK(t, { frota: 1 })), () => SKMIN.dedos + 1.6],
    ['el pecho: la mano llega', 'pecho1', pl(t => utiPechoPintaSK(t, { mano: .55 })), () => SKPUM.mano + .6],
    ['el pecho: entre latidos', 'pecho2', pl(t => utiPechoPintaSK(t, { latido: 0 })), () => SKPUM.pum7 - .2],
    ['el pecho: PUM', 'pecho3', pl(t => utiPechoPintaSK(t, { latido: 1 })), () => SKPUM.pum7],
    ['los ojos leen (1)', 'ojos1', pl(t => utiOjosPintaSK(t)), () => SKTRA.quecuentas + 2.1],
    ['los ojos leen (2)', 'ojos2', pl(t => utiOjosPintaSK(t)), () => SKTRA.quecuentas + 4],
    ['aparta la mirada', 'ojos3', pl(t => utiOjosPintaSK(t, { aparta: 1 })), () => SKTRA.noquiero],
    ['la oreja: la cuenta entra', 'oreja1', pl(t => utiOrejaPintaSK(t)), () => SKTRA.cuenta + 2.7],
    ['la oreja: se la toca', 'oreja2', pl(t => utiOrejaPintaSK(t, { toca: 1, noche: 1 })), () => SKTRA.tocaoreja + .5]
  ];
})();

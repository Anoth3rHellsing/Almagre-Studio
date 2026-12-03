/* =====================================================================
   LAS DESVENTURAS DE SKI · LA MÚSICA DE LA CABECERA (lo común de la serie) · agente INTRO
   sonCabeceraSK(E, t0, o): mete en E (la lista [[t, fn(at)]…] de filmEventsSK) la música y los golpes de la cabecera (40_cabecera.js,
   cabeceraSK) que empieza en t0. o = las mismas opciones que cabeceraSK (o.marcas…): los tiempos salen de cabTiemposSK, así que la imagen
   y la música no se pueden despegar. Solo usa los instrumentos y EL TEMA DE SKI de 30_musica.js. Devuelve T (los tiempos relativos).
   LA PARTITURA (re mayor / re menor; compás B = 1,4 s en 6/8, el del logo; el golpe va a su aire)
     0,0  EL GOLPE · tutti en re (tambor grande, timbal, plato, metales y cuerdas) y la cabeza del tema en trompas: «re… la-si», con un
          tajo de aire en cada nota y un redoble que pide el «do»… que no llega:
     1,2  GRÍMR corta: la piedra (sonGrimrSK). Debajo, cuerdas graves en trémolo y voces con la boca cerrada; el tambor de marco late a
          media parte; cada runa que se enciende es una campana de hielo, y juntas tocan la cabeza del tema EN MENOR (re la si♭ do si♭ la fa).
          4,0 los ojos: el brillo del éter, el lur (sonCuernoSK), redoble y platillo al revés que suben hasta el corte.
     4,7  LOS CORTES, a corchea: pizzicato en arpegio, tuba en 1 y 4, metales con sordina en 3 y 6 y el reloj del almacén en cada corchea
          (re m · si♭ · do · re m · la); en cada corte, un tambor alto y un soplo; el túnel con su caída; Brusca con tres masticadas y un
          «meeeh»; EL SECRETO sin ritmo: cuerdas en racimo, la piedra de Grímr, flojita, y un crujido; y el redoble hasta el logo.
     8,2  EL LOGO · ¡BUM! (plato y golpe sordo) y el tema A (tres compases) en la versión épica. 9,6 el tajo: acero, soplo y brillo de éter.
     11,7 EL MORDISCO · la música se para en seco (el parón de MUS_SK) 0,7 s: ¡ÑAC! con un «tin» de acero, tres masticadas y un trombón
          con sordina que se cae (por los efectos, que el parón no calla).
     12,4 EL CAPÍTULO · vuelve el tutti con la losa (golpe y timbal) y el final del tema A («re do la fa# | sol mi re»); unas campanas
          suben mientras se ilumina el título y la pluma rasca la letra pequeña. 15,2 el acorde final en re.
     16,0 EL ENLACE CON LO QUE VIENE · redoble de timbal en la (la dominante) que crece, un aire que sube y un acorde de cuerdas en la que
          sigue sonando dentro del túnel (hasta 18,0), para que el salto entre mundos no empiece en silencio.
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS, pico) con pruebas/audio.js, no oído.
   ===================================================================== */
function sonCabeceraSK(E, t0, o = {}) { const T = cabTiemposSK(o), at = (t, f) => E.push([t0 + t, f]), B = T.B, e8 = T.e8, b0 = T.b0;
  const en = (bus, f) => a => sonConBusSK(bus, () => f(a)), sfx = () => sonBusSK('sfx');
  /* ---------- 1 · EL GOLPE: «re… la-si…» ---------- */
  const [h0, h1, h2] = T.tajos;
  at(h0, en('epica', a => { sonTamborSK(a, 1.4); sonTimbalSK(50, a, 1.2); sonPlatoSK(a, 1.1, T.mascara - .15); sonMetalesSK([50, 57, 62, 66], a, .55, 1.3, { sfz: true });
    sonCuerdasSK([38, 50], a, .9, 1.3, { atk: .02, rel: .3, f: 1800 }); sonCoroSK([50, 57, 62], a, .8, .8, { voc: 'aa', atk: .04, rel: .3 }); sonMetalesSK([62, 74], a, h1 - h0 - .06, 1.1, { brillo: 3000 }); }));
  at(h1, en('epica', a => { sonTamborSK(a, .8); sonMarcoSK(a, .8); sonMetalesSK([69, 57], a, h2 - h1 - .05, 1.05, { brillo: 3000 }); sonCuerdasSK([81], a, h2 - h1, .7, { atk: .03, rel: .2, f: 3000 }); }));
  at(h2, en('epica', a => { sonTamborSK(a, .9); sonMarcoSK(a, .8, 'alto'); sonMetalesSK([71, 59], a, b0 * .9, 1.1, { brillo: 3000 }); sonRedobleSK(a + b0 * .2, T.mascara - h2 - b0 * .25, .3, 1); }));
  for (const h of T.tajos) at(Math.max(0, h - .05), a => { whoosh(a, .12, .9, 1400, 7000); noiseHit(a + .05, .05, { type: 'highpass', f: 5000, vol: .05, dest: sfx() }); });
  /* ---------- 2 · GRÍMR: la piedra, el latido y las campanas de las runas ---------- */
  const dM = T.frascos - T.mascara;
  at(T.mascara, a => { sonGrimrSK(a, 1.3, 4); thump(a, .5, 50); });
  at(T.mascara + .05, en('sala', a => { sonCuerdasSK([38, 45], a, dM - .3, 1, { atk: 1.2, rel: .4, f: 700, trem: 5.5 }); sonCoroSK([38, 45, 50], a, dM - .4, .6, { voc: 'mm', atk: 1, rel: .3 }); }));
  for (let k = 0; k * B / 2 < dM - .05; k++) at(T.mascara + k * B / 2, a => sonConBusSK('sala', () => { sonMarcoSK(a, k % 2 ? .55 : .8); if (k % 2) sonMarcoSK(a + e8 * .5, .3, 'aro'); }));
  [74, 81, 82, 84, 82, 81, 77].forEach((n, i) => at(T.runas[i], a => { sonCampanaSK(n, a, 1.4); sonCampanaSK(n - 12, a, .6); }));
  const dE = T.frascos - T.enciende;
  at(T.enciende, a => { sonBrilloEterSK(a, .9); sonCuernoSK(38, a, dE, 1.2); sonRedobleSK(a, dE - .02, .1, 1.1, sonBusSK('epica'));
    sonRuidoSK(a, dE, { type: 'highpass', f: 2500, f2: 7000, vol: .002, vol2: .06, atk: dE * .9, rel: .03, dest: sonBusSK('mus') }); });
  /* ---------- 3 · LOS CORTES: la huida en re menor, a corchea ---------- */
  const C = Object.fromEntries(T.cortes.map(([n, t], i) => [n, [t, i + 1 < T.cortes.length ? T.cortes[i + 1][1] : T.logo]])), k8 = T.k, acorde = { almA: 'Dm', tunel: 'Bb', almB: 'C', brusca: 'Dm', ojos: 'A' };
  at(T.frascos, en('epica', a => { sonTamborSK(a, 1); sonTimbalSK(50, a, .8); sonPlatoSK(a, .6, 1.4); }));
  for (let s = 0; s < 15; s++) { const t = T.frascos + s * k8, corte = T.cortes.filter(c => c[1] <= t + 1e-4).pop()[0]; if (corte === 'silueta') continue;
    const A = sonAcordeSK(acorde[corte]), p = s % 3, alm = corte === 'almA' || corte === 'almB';
    if (corte === 'ojos') continue;
    at(t, en('mus', a => { sonPizzSK(A.r + 24 + [0, 7, 12, 7, 12, 7][s % 6], a, 1, .25); sonPizzSK(A.r + 12 + [0, 7, 12, 7, 12, 7][s % 6], a, .45, .2);
      if (p === 0) { sonTubaSK(A.r, a, k8 * 1.4, 1); sonMarcoSK(a, .8); } else if (p === 1) sonMarcoSK(a, .35, 'aro'); else { sonMarcoSK(a, .55, 'alto'); sonMetalesSK(A.n, a, k8 * .55, .7, { mute: true, sfz: true }); } }));
    if (alm) at(t, a => sonRelojSK(a, s, .9)); }
  for (const [n, [a0, a1]] of Object.entries(C)) { if (n !== 'almA') at(a0 - .07, a => { whoosh(a, .16, .7, 600, 4200); sonConBusSK('mus', () => sonMarcoSK(a + .07, .7, 'alto')); });
    if (n === 'tunel') at(a0, a => { sonCaeVacioSK(a, a1 - a0 + .2, 1); sonConBusSK('sala', () => sonCuernoSK(50, a + .05, a1 - a0 - .1, .5)); });
    if (n === 'brusca') { [.04, .22, .42].forEach((d, i) => at(a0 + d, a => sonMasticaSK(a, 1.2, i))); at(a0 + .3, a => sonBalidoSK(a, .55, .4)); }
    if (n === 'silueta') at(a0, a => { sonConBusSK('sala', () => sonCuerdasSK([37, 38, 44, 49], a, a1 - a0 + .1, .9, { atk: .08, rel: .3, f: 900, trem: 9 })); sonGrimrSK(a, .55, 2); creak(a + .12, .8); creak(a + .45, .5); });
    if (n === 'ojos') at(a0 - .12, a => { sonRedobleSK(a, a1 - a0 + .1, .4, 1.3, sonBusSK('epica')); sonRuidoSK(a, a1 - a0 + .12, { type: 'bandpass', f: 600, f2: 5000, q: .8, vol: .01, vol2: .12, atk: .2, rel: .02, dest: sfx() }); }); }
  /* ---------- 4 · EL LOGO: ¡BUM! y el tema A en épica (hasta el mordisco) ---------- */
  at(T.logo, a => { sonConBusSK('epica', () => { sonPlatoSK(a, 1.3, 3); sonTimbalSK(38, a, 1.2); }); thump(a, 1.3, 52); noiseHit(a, .25, { type: 'lowpass', f: 400, vol: .3, brown: true, dest: sonBusSK('sfxSala') }); });
  sonTocaSK(E, { ver: 'epica', t0: t0 + T.logo, compas: B, forma: [['A', 0, 3]], hasta: t0 + T.muerde - .03, v: 1.05 });
  at(T.tajo, a => { sonEspadaSK(a, 1.3, 9); whoosh(a - .1, .14, 1, 900, 7000); sonBrilloEterSK(a + .06, .7); });
  /* ---------- EL MORDISCO: parón de la música, ¡ÑAC!, masticar y el trombón que se cae ---------- */
  const gap = T.capitulo - T.muerde;
  at(T.muerde - .03, a => { const P = MUS_SK.paron; if (!P) return; P.gain.cancelScheduledValues(a); P.gain.setTargetAtTime(0, a, .006); P.gain.setTargetAtTime(1, a + gap - .015, .004); });
  at(T.muerde, a => { const d = sfx(); noiseHit(a, .06, { type: 'bandpass', f: 2300, q: 1.2, vol: .3, dest: d }); noiseHit(a + .01, .09, { type: 'highpass', f: 4200, vol: .14, dest: d }); tone(320, a, .09, .14, 'triangle', 130, d, .002);
    thump(a, .5, 120); sonEspadaSK(a + .01, .45, 3); });
  [.2, .36, .52].forEach((d, i) => at(T.muerde + d, a => sonMasticaSK(a, 1.4, 5 + i)));
  at(T.muerde + .26, a => sonMetalesSK([45], a, Math.min(.36, gap - .3), .9, { mute: true, smear: -5, dest: sfx() }));
  /* ---------- 5 · EL CAPÍTULO: la losa, el final del tema y el acorde ---------- */
  at(T.capitulo, a => { sonConBusSK('epica', () => { sonTamborSK(a, 1.3); sonTimbalSK(45, a, 1.1); sonPlatoSK(a, .8, 2.2); }); thump(a + .16, 1.1, 48); noiseHit(a + .16, .35, { type: 'bandpass', f: 260, q: 1.4, brown: true, vol: .3, dest: sonBusSK('sfxSala') }); });
  sonTocaSK(E, { ver: 'epica', t0: t0 + T.capitulo, compas: B, forma: [['A', 6, 2]], v: 1 });
  [74, 78, 81, 86].forEach((n, i) => at(T.capitulo + .3 + i * e8 * 1.5, a => sonCampanaSK(n, a, .9)));
  if (o.nota) for (let i = 0; i < 5; i++) at(T.capitulo + 1.65 + i * .12, a => noiseHit(a, .07, { type: 'highpass', f: 3800 + 600 * hsh(i, 9), vol: .05, atk: .01, dest: sfx() }));
  at(T.final, en('epica', a => { sonTamborSK(a, 1.4); sonTimbalSK(50, a, 1.2); sonPlatoSK(a, 1.2, 3.2); sonMetalesSK([50, 57, 62, 66], a, 1, 1.2); sonMetalesSK([74, 62], a, 1, 1.1, { brillo: 3000 });
    sonCuerdasSK([38, 50, 62, 66], a, T.funde - T.final, 1.2, { atk: .03, rel: .8, f: 2000 }); sonCoroSK([50, 57, 62], a, T.funde - T.final + .2, .9, { voc: 'aa', atk: .05, rel: .6 }); }));
  /* ---------- 6 · EL ENLACE: timbal en la que crece, el aire que sube y un acorde que entra en el túnel ---------- */
  const dF = T.fin - T.funde;
  for (let i = 0; i < 12; i++) { const u = i / 12; at(T.funde - .2 + (dF + .2) * u, en('epica', a => sonTimbalSK(45, a, .35 + .65 * u * u))); }
  at(T.funde - .2, a => { sonRuidoSK(a, dF + 1.2, { type: 'bandpass', f: 380, f2: 3200, q: .7, vol: .006, vol2: .1, atk: dF + .2, rel: .9, dest: sfx() }); sonPlatoSK(a + dF + .2 - .05, .7, 2.4, sfx()); });
  at(T.funde, en('sala', a => { sonCuerdasSK([45, 57, 61, 64], a, dF + 1.2, 1.1, { atk: .5, rel: 1.2, f: 1600 }); sonCoroSK([45, 52, 57], a, dF + 1.1, .7, { voc: 'oo', atk: .4, rel: .9 }); }));
  at(T.fin - .02, en('epica', a => { sonTamborSK(a, .9); sonMetalesSK([45, 57, 64], a, .6, .8, { sfz: true }); }));
  return T; }

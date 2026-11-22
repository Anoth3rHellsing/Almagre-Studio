/* =====================================================================
   UN PATO NUNCA ES SUFICIENTE · LA VISITA, EL ESPEJO y DEVUELVE (agente E)
   Tres escenas seguidas en la Plaza Mayor, la misma mañana (de las once a las doce): el tramo donde el episodio gira. Empieza como una revancha
   (el farol, la guardia) y se convierte en otra cosa cuando Ramiro entiende que ELLA SOLO DEVUELVE, y que el que pegó primero fue él.
   sceneVisitaCV (CVCON): la terraza. Ramiro, sentado de cara a la plaza, no le quita ojo a la Copia, que sigue donde estaba, al fondo a la
     derecha. Lina, Madame Dúplex, Rosa («...Viene a devolver la visita.»), la goma de la Tetera («Lleva funda»). Teo llega con un farol de
     latón: dentro, Piloto abre los ojos («...¿Enciendo?»). Ramiro lo coge sin mirar: «Por si acaso.» «Y no ha hecho nada.» «Todavía.»
   sceneEspejoCV (CVESP): Ramiro se planta delante con el farol (lo que ve ella: ORIGINAL: LOCALIZADO · AMENAZA: ...). En guardia: la barra, y
     ella en guardia. El corro. Levanta el ala para pegar: la barra, y ella la levanta. Nadie pega. EL NÚMERO DEL ESPEJO (plano fijo, de teatro):
     baja el ala / la baja · un saltito / un saltito · una vuelta / una vuelta · se asoma / se asoma · y, para pillarla, levanta el ala de
     golpe / la levanta: chin-pún, el corro aplaude. Se queda con el ala en alto, mirándose en ella… y entonces el mundo se apaga y caen las tres
     viñetas grises: PRIMERO: ORIGINAL. «...Pegué yo primero.» Madame Dúplex confiesa de espaldas. Piloto: «...¿Ya?» «No.» Baja el ala del
     todo, le da la espalda para dejar el farol en el suelo, y la barra le baja a ella la suya. «Pues dale otra cosa que devolver.»
   sceneDevuelveCV (CVDEV): se quita el sombrero y saluda: la barra, y el pato impreso se queda sin sombrero («¡Oooh!»). Los buenos días. La
     pregunta, devuelta. El buñuelo: él lo empuja, ella lo devuelve con la esquina (tac), tres veces, y el corro lo sigue como un partido de
     tenis. «Eso no se devuelve. Se dice gracias.» Ramiro mira a Rosa: «...Gracias, Rosa.» Rosa se pone colorada. «Gracias, Rosa.» El buñuelo
     se queda. «No le preguntes. Cuéntale.» «...Cuac.» «Cuec.» «Con palabras, Lagos.» Y Ramiro se pone el sombrero: la barra, y ella el suyo.
   EL «SALUDO» NO VA EN EL NÚMERO DEL ESPEJO (adelantaría el gag de CVDEV): el quinto gesto, en el instante que da la música, es ESP_CV.ULTIMO
   ('arriba': vuelve a levantar el ala; así se queda con ella en alto durante el recuerdo, y «baja el ala del todo» tiene qué bajar).
   Todo es función de t. Los instantes son los de la música (SON_CV, leída al dibujar y con guarda); si falta, espTiemposCV hace las mismas
   cuentas desde las marcas. Lo de otros módulos (10_patos.js, 20_carnaval.js, 50_inicio.js, 65_musica.js) se llama con guarda.
   ===================================================================== */
/* ---------- ayudas de las tres escenas ---------- */
const espSonCV = (esc, k, def) => { const Z = typeof SON_CV !== 'undefined' && SON_CV ? SON_CV : null, E = Z ? (esc ? Z[esc] : Z) : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const espR2CV = v => Math.round(v * 100) / 100;
/* un vecino del elenco mira a la derecha con flip (Ramiro y la Copia, al revés) */
const espMiraCV = (x, hacia) => hacia > x;
function espCopiaCV(put_, t, x, z, o = {}) { if (typeof copiaCV === 'function') return copiaCV(put_, t, x, z, o); const { confeti, clavel, apoyada, empuja, ...r } = o; return typeof copiaDueloTN === 'function' ? copiaDueloTN(put_, t, x, z, r) : null; }
function espRamiroCV(put_, t, x, z, o = {}) { if (typeof ramiroCV === 'function') return ramiroCV(put_, t, x, z, o);
  vecTP(put_, t, 'ramiro', ramTP(t, { ...(o.f || {}), ...((o.sombrero ?? 'puesto') !== 'puesto' && (o.quita ?? 1) > .5 ? { nohat: true } : {}) }), x + (o.dx ?? 0), z + (o.dz ?? 0), { flip: o.flip, y: o.y }); return { p: null, farol: null }; }
function espDisfrazCV(put_, t, id, f, x, z, o = {}) { if (typeof disfrazCV === 'function') return disfrazCV(put_, t, id, f, x, z, o); vecTP(put_, t, id, f, x, z, o); }
function espLinaCV(put_, t, f, x, z, o = {}) { if (typeof iniLinaCV === 'function') return iniLinaCV(put_, t, f, x, z, o); vecTP(put_, t, 'lina', f, x, z, o); }
function espAlbaCV(put_, t, f, x, z, o = {}) { vecTP(put_, t, 'b48', { lazo: true, sinCorbata: true, ...(f || {}) }, x, z, o); }
/* el farol de Piloto (el de 10_patos.js; si no está, una caja de latón con su llamita) */
function espFarolCV(x, y, z, o = {}) { if (typeof farolCV === 'function') return farolCV(x, y, z, o); if (z - CAM.z < 15) return null; const yb = o.cuelga ? y - 29 : y, a = PJ(x - 7, -(yb + 20), z), b = PJ(x + 7, -yb, z), c = PJ(x, -(yb + 9), z), s = PS(z);
  ctx.fillStyle = 'rgb(198,152,66)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.fillStyle = 'rgb(24,22,34)'; ctx.beginPath(); ctx.arc(c[0], c[1], 4.7 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(140,190,255)'; ctx.beginPath(); ctx.arc(c[0], c[1] + s, 2.4 * s, 0, TAU); ctx.fill();
  posMark('octavo', x, yb + 3, z, 12); return { x, y: yb + 9 }; }
/* la plaza de Carnaval (la de 20_carnaval.js; si no está, la de «Roscón Royale») y su tono: u = 0 (las once) … 1 (las doce) */
function espPlazaCV(t, o) { if (typeof plazaCV === 'function') return plazaCV(t, o); plazaRR(t, { dia: 'siete', mesa: false, atril: false, sillitas: false, decretos: 0, cajones: 0, rejilla: 0, silla: null, hour: o.hour ?? 11, fx: o.fx, items: o.items }); }
function espTonoCV(u) { const f = typeof tonoPlazaCV === 'function', a = f ? tonoPlazaCV('manana') : { tone: [255, 250, 238], vig: .4 }, b = f ? tonoPlazaCV('mediodia') : { tone: [255, 254, 246], vig: .38 }; return { tone: a.tone.map((v, i) => lerp(v, b.tone[i], u)), vig: lerp(a.vig, b.vig, u) }; }
/* la banda: si toca en este instante y el golpe del compás (1 en cada tiempo, y cae) */
const espBandaCV = t => typeof faseCharangaCV === 'function' ? faseCharangaCV(t) : { toca: 1, fase: t, golpe: Math.max(0, 1 - ((t * 2) % 1) * 2.2) };
/* un velo de pantalla (el mundo se apaga) */
function espVeloCV(a, col = '14,16,26') { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* cEnc con la cámara desplazada a cx (un objetivo descentrado): lo que está a la profundidad z queda donde lo dejaría cEnc; lo de detrás se corre hacia cx.
   Sirve para separar en pantalla a dos que están uno detrás de otro */
const espOblCV = (x, z, ps, yc, sy, cz, cy, cx) => ({ ...cEnc(x, z, ps, yc, sy, cz, cy), x: cx, tx: (cx - x) * ps });
/* un empujón de cámara lento, de a a b */
const espLentoCV = (c, a, b, k) => t2 => { const q = lerp(1, k, seg(t2, a, b)); return { ...c, zoom: c.zoom * q, ty: (c.ty ?? 0) * q, tx: (c.tx ?? 0) * q }; };

/* QUIÉN ESTÁ DÓNDE. ULTIMO: el quinto gesto del número del espejo (en lugar del «saludo» de la música).
   T: la terraza (CVV.TERRAZA): Ramiro en la silla de la izquierda, de cara a la plaza; Rosa y Alba detrás del velador; Lina en la de la derecha;
      Madame Dúplex y la Tetera, de pie a la derecha; TEO: de dónde viene y dónde se para; ASIENTO: la altura de las sillas.
   El corro (alrededor de CVV.ESPEJO y CVV.CENTRO): ROSA, DUP, LINA, ALBA, TEO y TET, a la izquierda, detrás de Ramiro (DE: de dónde llegan);
      RAM0: desde dónde entra Ramiro; R2: adonde se adelanta con el buñuelo; PA y PB: los dos extremos del viaje del plato; FAROL: dónde lo deja.
   V: los once Ramiros del corro: [id, dónde los dejó scenePlazaCV (x, z), su sitio en el corro (x, z), cuándo se mueve (s desde CVESP.guardia), cuánto tarda].
      Severino se ha ido a mirar la parada (no sale); Carmen se aparta hacia la farola.
      Fermín (que estaba justo donde se va a plantar Ramiro) ve venir al de verdad con un farol y cruza la plaza entera por detrás.
      Entre Rosa y Ramiro, por detrás, no se pone nadie (ahí se dicen las gracias); el banco de (560, 760) no tapa a ninguno. */
const ESP_CV = { ULTIMO: 'arriba', FONDO: ['tito', 'lucia', 'mateo'],
  T: { RAM: CVV.TERRAZA.sillas[0], ROSA: CVV.TERRAZA.sillas[1], ALBA: CVV.TERRAZA.sillas[2], LINA: CVV.TERRAZA.sillas[3], DUP: [-285, 560], TET: [-150, 600], TEO: [[-1090, 520], [-850, 520]], ASIENTO: 18, NORA: [-1300, 850] },
  ROSA: [60, 668], DUP: [-100, 690], LINA: [-245, 650], ALBA: [-355, 660], TEO: [-25, 775], TET: [-520, 690],
  DE: { rosa: [-420, 668], duplex: [-580, 690], lina: [-660, 650], alba: [-790, 660], teo: [-480, 775], tetera: [-930, 690] },
  RAM0: -175, R2: 250, PA: 286, PB: 375, FAROL: 172,
  V: [['severino', 1180, 760, 1180, 760, 1.5], ['fermin', 190, 720, 895, 700, 0], ['tito', 340, 752, 350, 786, .7], ['pipa', 505, 678, 530, 668, -.7], ['bruno', 615, 690, 675, 676, .8], ['carmen', 722, 690, 1105, 712, .2, 3.4],
    ['anselmo', 830, 715, 785, 690, 1.4], ['lucia', 300, 842, 268, 858, .5], ['mateo', 447, 852, 428, 866, .9], ['ines', 690, 842, 728, 850, 1.5], ['ivan', 785, 842, 838, 852, 1.5]] };

/* ---------- los instantes ---------- */
let ESP_T_CV = null;
function espTiemposCV() { if (ESP_T_CV) return ESP_T_CV; const C = CVCON, M = CVESP, D = CVDEV, r2 = espR2CV, s = espSonCV, q = s(null, 'tac', typeof TEMACOP_SV !== 'undefined' ? TEMACOP_SV.q : .6), g0 = r2(M.espejo + .24);
  const son = s('CVESP', 'espejo', ['baja', 'salto', 'vuelta', 'asoma', 'saludo'].map((g, k) => [r2(g0 + k * 2 * q), g])), gestos = son.map(([ti, g]) => [ti, g === 'saludo' ? ESP_CV.ULTIMO : g]), eco = s('CVESP', 'eco', q), fin = s('CVESP', 'espejoFin', r2(gestos[gestos.length - 1][0] + 2 * q));
  const g1 = s('CVESP', 'guardia', r2(M.guardia + .2)), am = s('CVESP', 'amaga', r2(M.amaga + .35)), plato = s('CVDEV', 'plato', r2(D.bunuelo + 1)), ac = s('CVDEV', 'acepta', r2(D.acepta + .3)), so = s('CVDEV', 'sombrero', r2(D.sombrero + .3));
  return ESP_T_CV = { q, eco, ecoScan: s('CVESP', 'ecoScan', [r2(eco * .5), r2(eco * .97)]), gestos, espejoFin: fin,
    /* la visita */
    goma: s('CVCON', 'goma', r2(C.goma + .1)), farol: s('CVCON', 'farol', r2(C.farol + 1.1)), coge: s('CVCON', 'coge', r2(C.porsiacaso + .2)), confeti: r2(C.unahora + 2.1),
    /* el espejo */
    planta: s('CVESP', 'planta', r2(M.frente + 1.9)), vision: s('CVESP', 'vision', r2(M.frente + 2.2)), guardia: g1, scan1: s('CVESP', 'scan1', [r2(g1 + 4 * q), r2(g1 + 6 * q)]), amaga: am, scan2: s('CVESP', 'scan2', [r2(am + .6), r2(am + 1.6)]),
    risas: s('CVESP', 'risas', gestos.slice(0, 4).map(([ti]) => r2(ti + eco + .35)).concat([fin])), recuerdo: s('CVESP', 'recuerdo', [r2(M.recuerdo + .2), r2(M.recuerdo + 1.6), r2(M.recuerdo + 3)]),
    baja: s('CVESP', 'baja', r2(M.baja + .7)), farolSuelo: s('CVESP', 'farolSuelo', r2(M.baja + 1.5)), bajaC: s('CVESP', 'bajaC', [r2(M.baja + 1.8), r2(M.baja + 2.5)]),
    /* devuelve */
    sombrero: so, scan: s('CVDEV', 'scan', [r2(so + .7), r2(so + 1.6)]), oh: s('CVDEV', 'oh', r2(so + 1.85)), bandeja: s('CVDEV', 'bandeja', r2(D.bunuelo + .3)), plato,
    idas: s('CVDEV', 'idas', [r2(plato + q), r2(plato + 3 * q), r2(plato + 5 * q)]), empujes: s('CVDEV', 'empujes', [r2(plato + 2 * q), r2(plato + 4 * q), r2(plato + 6 * q)]), mira: s('CVDEV', 'mira', r2(D.mira + .3)),
    acepta: ac, queda: s('CVDEV', 'queda', r2(ac + q)), palmas: s('CVDEV', 'palmas', r2(ac + 1)), pun: s('CVDEV', 'fin', Math.ceil(D.palabrasE - 1e-6)) }; }

/* ---------- el corro ---------- */
/* ADÓNDE MIRA TODO EL MUNDO en cada instante (una x de la plaza): a quien habla, a quien se mueve, al plato */
function espFocoCV(t, T) { const M = CVESP, D = CVDEV, [RX] = CVV.ESPEJO, [CX] = CVV.CENTRO, Q = ESP_CV;
  if (t < M.A) return CX; if (t < T.scan1[0] - .2) return lerp(Q.RAM0, RX, seg(t, M.A - .3, T.planta - .15)); if (t < T.amaga - .4) return CX; if (t < T.scan2[0]) return RX; if (t < T.gestos[0][0]) return CX;
  if (t < T.espejoFin + .9) { let x = RX; for (const [ti] of T.gestos) { if (t >= ti) x = RX; if (t >= ti + T.eco - .12) x = CX; } return x; }
  if (t < M.tresveces - .2) return RX; if (t < M.ya - .2) return Q.DUP[0]; if (t < T.bajaC[0]) return RX; if (t < M.yahora - .1) return CX; if (t < M.otracosa - .1) return Q.LINA[0]; if (t < T.sombrero - .3) return Q.ROSA[0];
  if (t < T.scan[0]) return RX; if (t < D.buenos - .1) return CX; if (t < D.buenosC - .1) return RX; if (t < D.venido - .1) return CX; if (t < D.venidoC - .1) return RX; if (t < D.blas - .1) return CX; if (t < D.bunuelo) return Q.LINA[0];
  if (t < D.lodevuelve - .15) return devPlatoCV(t, T).x; if (t < D.esque - .1) return ESP_CV.V[1][3]; if (t < D.sedice - .1) return Q.DUP[0]; if (t < T.mira - .2) return Q.ROSA[0]; if (t < D.tardado - .1) return Q.R2; if (t < D.graciasC - .1) return Q.ROSA[0];
  if (t < T.acepta - .3) return CX; if (t < D.cuentale - .1) return devPlatoCV(t, T).x; if (t < D.elque - .1) return Q.ROSA[0]; if (t < D.habla - .1) return Q.R2; if (t < D.cuac - .1) return Q.ROSA[0]; if (t < D.cuec - .1) return Q.R2; if (t < D.palabras - .1) return CX; return Q.ROSA[0]; }
/* LA RISA del corro tras cada eco (y el aplauso del final): { a (0…1), k (cuál), e (segundos desde que empieza) } */
function espRisaCV(t, T) { let a = 0, k = -1, e = 0; T.risas.forEach((r, j) => { const d = t - r, dur = j < 4 ? .8 : .72; if (d >= 0 && d < dur) { a = (.45 + .14 * j) * clamp((dur - d) / .35) * clamp(d / .06); k = j; e = d; } }); return { a, k, e }; }
/* UN VECINO DEL CORRO en el instante t: dónde está, hacia dónde mira, cuánto bota y qué cara lleva */
function espVecinoCV(t, T, i, foco, risa) { const [id, x0, z0, x1, z1, dt, dur = 1.3] = ESP_CV.V[i], M = CVESP, D = CVDEV, g = M.guardia, en = (a, b) => t >= a && t < b;
  const K = id === 'fermin' ? [[M.frente - .3, x0, z0], [M.frente + .2, 260, 800], [M.frente + 1.3, 460, 890], [M.frente + 2.9, 760, 890], [M.frente + 4.7, x1, z1]] : [[g + dt, x0, z0], [g + dt + dur, x1, z1]], R = rutaCB(t, K), B = espBandaCV(t);
  const enNumero = en(T.gestos[0][0], T.espejoFin + 1.5), quieto = en(M.recuerdo - .25, T.bajaC[1]), oh = en(T.oh, T.oh + 1.1), palmas = en(T.palmas, T.palmas + 1.1) && id !== 'mateo', tenis = en(T.idas[0], D.lodevuelve) || en(T.acepta, T.palmas);
  let y = 0; if (risa.a > 0) y = Math.abs(Math.sin(risa.e * 13 + i * 1.7)) * 7 * risa.a; else if (oh) y = Math.sin(seg(t, T.oh + i * .03, T.oh + .5 + i * .03) * PI) * 5; else if (palmas) y = Math.abs(Math.sin((t - T.palmas) * 11 + i * 1.3)) * 4 * clamp((T.palmas + 1.1 - t) / .3);
  else if (id === 'pipa' && en(M.dale, M.dale + .5)) y = Math.sin(seg(t, M.dale, M.dale + .5) * PI) * 11; else if (id === 'pipa' && en(T.confeti - .1, T.confeti + .3)) y = Math.sin(seg(t, T.confeti - .1, T.confeti + .3) * PI) * 7;
  else if (B.toca && !quieto && !R.mueve) y = B.golpe * (i % 2 ? 1.6 : .9);
  /* de charla con el de al lado hasta que llega Ramiro; luego, todos a lo mismo (cada uno tarda lo suyo en volver la cabeza) */
  const charla = t < M.A && i % 3 === 1, hacia = charla ? R.x + (i % 2 ? 90 : -90) : espFocoCV(t - .08 - hsh(i, 7.7) * .22, T), flip = R.mueve ? R.dir > 0 : espMiraCV(R.x, hacia);
  const f = { happy: t < M.A || en(M.numero - .4, T.amaga - .4) || enNumero || palmas || t >= D.cuentale, wide: en(T.guardia, M.numero - .4) || en(T.amaga - .4, T.gestos[0][0]) || oh || tenis || (id === 'fermin' && (R.mueve || en(D.lodevuelve - .3, D.esque))),
    ...(risa.a > .2 ? { talk: Math.floor(t * 9 + i) % 2 === 0 } : {}), ...(R.mueve ? andarTP(t, id === 'fermin' ? .16 : .28) : {}) };
  return { id, x: R.x, z: R.z, y, flip, f }; }
function espCorroCV(put_, t, T, o = {}) { const foco = espFocoCV(t, T), risa = espRisaCV(t, T);
  for (let i = 0; i < ESP_CV.V.length; i++) { const v = espVecinoCV(t, T, i, foco, risa); if (o.sin && o.sin.includes(v.id)) continue; espDisfrazCV(put_, t, v.id, v.f, v.x, v.z, { y: v.y, flip: v.flip, ...(v.id === 'fermin' ? { gabardina: true } : {}) }); }
  /* las risas y las palmas, escritas */
  put_(-300, () => { if (typeof ono !== 'function') return; const V = ESP_CV.V;
    if (!o.sin) T.risas.forEach((r, j) => { const quien = [[2, 7], [8, 2], [7, 2, 8], [2, 8, 7], [2, 7, 8, 2]][j] || [2]; quien.forEach((i, n) => { const c = r + n * .11; if (t >= c && t < c + .55) ono(j < 4 ? '¡ja!' : n % 2 ? '¡plas!' : '¡ja, ja!', t, c, V[i][3] + (n % 2 ? 16 : -14), 96 + (n % 3) * 9, V[i][4] - 6, '#fff3c4', .55); }); });
    if (t >= T.oh && t < T.oh + 1.1) ono('¡Oooh!', t, T.oh, 470, 100, 780, '#ffe08a', 1.1);
    if (t >= T.palmas && t < T.palmas + 1.1) [2, 7, 8, 2].forEach((i, n) => { const c = T.palmas + .08 + n * .22; if (t >= c && t < c + .36) ono('¡plas!', t, c, V[i][3] + 14, 98 + (n % 2) * 8, V[i][4] - 6, '#fff3c4', .36); }); }); }
/* A.L.M.A. alrededor del corro, a la izquierda, detrás de Ramiro: Rosa, Madame Dúplex, Lina, Alba, Teo y la Tetera.
   o.rosa / o.teo: dónde están esos dos cuando la escena los mueve ({ x, z, f, mueve, bandeja }) · o.dxRosa: un paso atrás en los planos cortos */
function espAlmaCV(put_, t, T, o = {}) { const M = CVESP, D = CVDEV, Q = ESP_CV, en = (a, b) => t >= a && t < b, foco = espFocoCV(t - .12, T), risa = espRisaCV(t, T), enNumero = en(T.gestos[0][0], T.espejoFin + 1.3), serio = en(M.recuerdo - .2, T.bajaC[1]);
  const va = (id, a, P, z0) => { const [x0, z] = Q.DE[id]; return rutaCB(t, [[M.A + a, x0, z0 ?? z], [M.A + a + 7.9, P[0], P[1]]]); }, anda = R => R.mueve ? andarTP(t, .3) : {}, bota = k => risa.a > 0 ? Math.abs(Math.sin(risa.e * 12 + k)) * 5 * risa.a : 0;
  /* Rosa: se ríe con el número; es la primera que deja de reírse */
  { const R = o.rosa || va('rosa', .1, Q.ROSA), x = R.x + (o.dxRosa ?? 0), f = { happy: (enNumero && t < T.espejoFin + .6) || en(M.otracosa - .1, M.otracosaE + .4) || en(D.habla - .1, D.cuac), wide: en(T.amaga - .2, T.gestos[0][0]) || en(T.recuerdo[0] + .4, M.primero) || en(T.empujes[0], D.sedice - .3), sad: en(M.primero, M.tejado), ...anda(R), ...(R.f || {}) };
    if (!R.fuera) vecTP(put_, t, 'rosa', f, x, R.z, { y: bota(1), flip: R.mueve ? R.dir > 0 : espMiraCV(x, R.mira ?? foco), after: () => { if (R.rubor > 0) devRuborCV(x, bota(1), R.z, R.rubor); } });
    if (!R.fuera && R.bandeja != null && typeof bandejaCV === 'function') put_(R.z - 8.4, () => bandejaCV(x + 30, 37 + (R.mueve ? Math.abs(Math.sin(t * 11)) * 1.5 : 0), R.z - 8, { n: R.bandeja })); }
  { const R = va('duplex', .5, Q.DUP); duplexCV(put_, t, R.x, R.z, { flip: espMiraCV(R.x, R.mueve ? 1e4 : foco), y: bota(2) * .5, f: { ...(en(T.amaga - .2, T.gestos[0][0]) ? { wide: true } : {}) } }); }
  { const R = va('lina', .3, Q.LINA), f = { angry: t < T.gestos[1][0], worry: enNumero && t >= T.gestos[1][0], wide: en(M.yahora - .2, M.otracosa) || en(T.scan[1], D.buenos), happy: en(T.palmas, D.cuentale), ...anda(R) }; espLinaCV(put_, t, f, R.x, R.z, { flip: R.mueve ? true : espMiraCV(R.x, foco) }); }
  { const R = va('alba', .7, Q.ALBA), f = { happy: enNumero || en(T.palmas, D.cuac), wide: en(T.guardia, T.gestos[0][0]) || serio || en(T.oh, D.buenos), ...anda(R) }; espAlbaCV(put_, t, f, R.x, R.z, { y: bota(4), flip: R.mueve ? true : espMiraCV(R.x, foco) }); }
  { const R = va('tetera', 1, Q.TET), f = { happy: enNumero || t >= T.palmas, wide: en(T.guardia, T.gestos[0][0]), sad: serio, ...anda(R) }; espDisfrazCV(put_, t, 'tetera', f, R.x, R.z, { y: bota(5), flip: R.mueve ? true : espMiraCV(R.x, foco) }); }
  { const R = o.teo || va('teo', .5, Q.TEO); if (!R.fuera) vecTP(put_, t, 'teo', { happy: enNumero, wide: en(T.guardia, T.gestos[0][0]), ...anda(R), ...(R.f || {}) }, R.x, R.z, { y: bota(6), flip: R.mueve ? R.dir > 0 : espMiraCV(R.x, foco) }); } }

/* =====================================================================
   LA VISITA · la terraza de la plaza, a las once
   Planos: la plaza, con la terraza a la izquierda y la Copia, sola, al fondo a la derecha · la mesa: Lina · la derecha de la mesa: Madame Dúplex
   y Lina · Ramiro y Rosa («...Viene a devolver la visita.») · la Tetera y su goma · Teo llega con el farol · el farol: Piloto abre los ojos ·
   Teo, el farol y Ramiro, que lo coge sin mirar · Rosa · otra vez la plaza: le tiran confeti y no hace nada · Rosa y Ramiro · «Todavía.» · la Copia.
   ===================================================================== */
function sceneVisitaCV(t) { T_TP = t; SOL.on = 0; const S = CVCON, Q = ESP_CV.T, T = espTiemposCV(), A = S.A, en = (a, b) => t >= a && t < b, [CX, CZ] = CVV.CENTRO, AS = Q.ASIENTO;
  const [rx, rz] = Q.RAM, [ox, oz] = Q.ROSA, [ax, az] = Q.ALBA, [lx, lz] = Q.LINA, [dx, dz] = Q.DUP, [tx, tz] = Q.TET, B = espBandaCV(t);
  /* Teo llega de la cocina con el farol; Ramiro lo coge por el asa, sin mirar, y se lo cuelga del ala de detrás */
  const teo = rutaCB(t, [[S.farol - .2, ...Q.TEO[0]], [T.farol, ...Q.TEO[1]], [T.coge + .7, ...Q.TEO[1]], [T.coge + 1.5, Q.TEO[1][0] - 120, Q.TEO[1][1] + 20]]), hayTeo = t >= S.farol - .2, cog = sm(seg(t, T.coge, T.coge + .38)), despierto = t >= T.farol;
  const mano = [teo.x + 54, 60 + (teo.mueve ? Math.abs(Math.sin(t * 10.5)) * 2.5 : 0)], F = [lerp(mano[0], rx - 22, cog), lerp(mano[1], AS + 31, cog) + Math.sin(cog * PI) * 7];
  const pil = { ojos: despierto, llama: despierto ? 1 : .55, happy: en(S.enciendo - .15, S.enciendoE + .35), ...(en(T.farol, T.farol + .16) ? { blink: true } : {}) };
  /* la goma de la Tetera: la saca, la enseña… y la guarda */
  const saca = sm(seg(t, T.goma - .1, T.goma + .22)) - sm(seg(t, S.yalose + .5, S.yalose + 1.1));
  /* ----- las cámaras ----- */
  const gen = { ...cEnc(-250, 520, 1.5, -60, 200, 60, -140), tx: -134 }, mesa = cEnc(-440, 545, 2.45, -45, 120, 60, -112), der = cEnc(-300, 560, 3.7, -46, 110, 110, -88), izq = espOblCV(-682, 550, 5.2, -44, 130, 190, -74, -500), der2 = cEnc(-200, 580, 5, -48, 100, 210, -78),
    teoL = cEnc(-760, 520, 3.6, -48, 105, 100, -88), teoC = espOblCV(-742, 520, 5.2, -48, 65, 200, -76, -590), farC = cEnc(-804, 519, 9.5, -44, 150, 290, -52), ramC = espOblCV(rx + 6, rz, 7.4, -(AS + 24), 110, rz - 320, -(AS + 30), rx + 150), copC = cEnc(CX - 6, CZ, 5.6, -30, 95, 300, -52);
  const tLleva = S.unahora + 1.25, cams = [[A, gen], [S.viene - .14, espLentoCV(mesa, S.viene, S.vieneE, 1.05)], [S.sinfirmar - .14, espLentoCV(der, S.sinfirmar, S.fueE, 1.07)], [S.visita - .16, espLentoCV(izq, S.visita, S.visitaE, 1.07)],
    [S.goma - .14, espLentoCV(der2, S.goma, S.yaloseE, 1.05)], [S.farol - .08, teoL], [T.farol - .12, espLentoCV(farC, T.farol - .12, S.calor, 1.05)], [S.calor - .12, espLentoCV(teoC, S.calor, S.calorE, 1.04)], [S.enciendo - .14, espLentoCV(farC, S.enciendo, S.enciendoE, 1.06)],
    [S.porsiacaso - .14, teoC], [S.unahora - .12, izq], [tLleva, gen], [S.nada - .14, espLentoCV(izq, S.nada, S.nadaE, 1.06)], [S.todavia - .14, espLentoCV(ramC, S.todavia, S.todaviaE, 1.07)], [S.todaviaE + .12, espLentoCV(copC, S.todaviaE, S.END, 1.08)]];
  camSet(planoTP(t, cams)); fill('#000');
  espPlazaCV(t, { hora: 'manana', hour: 10.93, suelo: .3, confeti: .5, charanga: B.toca ? 1 : .1, gente: .5, terraza: { tazas: 3, encima: (x, y, z) => { if (typeof bandejaCV === 'function') bandejaCV(x + 3, y, z - 7, { n: 12 }); } }, items: put_ => {
    /* el corro, donde lo dejó la escena anterior; Nora, en el puesto (Madame Dúplex lo ha dejado solo); la Copia, quieta: lleva una hora ahí */
    espCorroCV(put_, t, T);
    espDisfrazCV(put_, t, 'nora', { happy: true }, ...(typeof CAR_PLAZA_CV !== 'undefined' && CAR_PLAZA_CV.puesto && CAR_PLAZA_CV.puesto.cliente ? CAR_PLAZA_CV.puesto.cliente : Q.NORA), { flip: true });
    espCopiaCV(put_, t, CX, CZ, { confeti: 1 });
    put_(-300, () => { const v = ESP_CV.V[3]; if (typeof confetiCV === 'function') confetiCV(t, v[1] - 10, 66, v[2] - 2, { t0: T.confeti, n: 34, dir: -.8, seed: 4 }); });
    /* la mesa de A.L.M.A. */
    espRamiroCV(put_, t, rx, rz, { sentado: 1, y: AS, f: { angry: en(S.viene, S.aque) || en(S.porsiacaso - .2, S.unahora) || t >= S.todavia - .3 }, farol: cog >= 1, piloto: pil });
    vecTP(put_, t, 'rosa', { wide: en(S.visita - .5, S.visitaE + .3), sad: en(S.nada - .1, S.END) }, ox, oz, { y: AS, flip: t >= S.visita - .6 || en(S.sinfirmar, S.fueE) ? true : false });
    espAlbaCV(put_, t, { wide: en(S.viene, S.sinfirmar) || en(T.farol, S.calor), happy: en(S.goma, S.funda) }, ax, az, { y: AS, flip: en(S.sinfirmar - .2, S.farol) || t >= tLleva });
    espLinaCV(put_, t, { angry: en(S.viene - .3, S.aque - .2), wide: en(S.aque - .2, S.visitaE) || en(T.farol, S.calorE) }, lx, lz, { y: AS, flip: en(S.sinfirmar - .1, S.visita - .3) || en(S.goma - .2, S.farol) || t >= tLleva });
    duplexCV(put_, t, dx, dz, { flip: en(S.goma + .3, S.farol) || t >= tLleva });
    espDisfrazCV(put_, t, 'tetera', { happy: en(T.goma - .2, S.funda + .5), sad: en(S.funda + .5, S.farol + .6) }, tx, tz, { flip: t >= tLleva, after: () => { if (saca > .02 && typeof goma === 'function') goma(tx - 50, 30 + 40 * saca, tz - 3, 2.1); } });
    if (hayTeo) vecTP(put_, t, 'teo', { happy: en(S.enciendo, S.porsiacaso), ...(teo.mueve ? andarTP(t, .3) : {}) }, teo.x, teo.z, { flip: t < T.coge + .7 || !teo.mueve });
    if (hayTeo && cog < 1) put_(rz + 19.2, () => espFarolCV(F[0], F[1], rz + 19, { cuelga: true, rot: teo.mueve ? .1 * Math.sin(t * 10.5) : .04 * Math.sin(t * 2.6), ...pil }));
  } });
  postFx(t, espTonoCV(0));
  fadeTo('#000', 1 - seg(t, A, A + .8)); }

/* =====================================================================
   EL ESPEJO · en medio de la plaza, a las once y media
   Planos: Ramiro llega con el farol y se planta (Fermín, que estaba ahí mismo, cruza la plaza por detrás) · LO QUE VE ELLA: ORIGINAL: LOCALIZADO ·
   AMENAZA: ... · los dos: él, en guardia · ella: la barra le imprime la guardia · el corro: Anselmo y Pipa · los dos, ya hasta el final del número
   (plano fijo, de teatro): el ala arriba, la barra, el ala arriba; nadie pega; el número · Ramiro, corto y abajo, con el ala en alto: el mundo se
   apaga y caen las tres viñetas · «...Pegué yo primero.» · Madame Dúplex, Rosa y Ramiro: la cara amable y la de atrás · todos en fila, con la
   Copia al fondo: «Devuelve.» · el farol: «...¿Ya?» «No.» · los dos: baja el ala, deja el farol, la barra · Lina y Alba · Rosa y Ramiro, que la
   mira (por detrás, Teo se lleva el farol; Rosa se va a por la bandeja).
   En los planos cortos de la izquierda no se pinta a los tres vecinos del fondo (ESP_CV.FONDO): quedarían pegados a la cabeza de Ramiro.
   ===================================================================== */
/* RAMIRO en el espejo: dónde está y las opciones de ramiroCV. E = espejoCV(t) (o null) */
function espRamCV(t, T, E) { const M = CVESP, Q = ESP_CV, [RX, RZ] = CVV.ESPEJO, en = (a, b) => t >= a && t < b, t0 = M.A - .3, t1 = T.planta - .15;
  if (t < t1) return { x: lerp(Q.RAM0, RX, seg(t, t0, t1)), z: RZ, o: { farol: true, anda: true, fase: (t - t0) / .19, f: { angry: true } } };
  if (t < T.guardia) return { x: RX, z: RZ, o: { farol: true, f: { angry: true } } };
  if (t < T.amaga - .3) return { x: RX, z: RZ, o: { farol: true, pose: 'guard', eye: 'f' } };
  if (t < T.amaga) return { x: RX, z: RZ, o: { farol: true, pose: 'block', eye: 'f', sy: .93, sx: 1.04 } };
  if (t < T.gestos[0][0]) { const e = t - T.amaga, duda = t >= T.scan2[1] + .15; return { x: RX, z: RZ, duda, o: { farol: true, pose: 'alaArriba', eye: duda ? (en(T.scan2[1] + .55, T.scan2[1] + .7) ? 's' : 'w') : 'f', sy: 1 + .07 * Math.exp(-e * 9) * Math.cos(e * 22) } }; }
  if (t < T.baja) { const r = E ? { ...E.r } : { pose: 'alaArriba' }, fin = t >= T.espejoFin + .25; if (fin) r.pose = 'alaArriba';
    /* mira lo que ha hecho ella (los ojos, de sorpresa) justo después de cada eco; tras el número, se le va el ceño: lo entiende */
    let eye = 'f'; for (const [ti] of T.gestos) if (en(ti + T.eco + .05, ti + T.eco + .55)) eye = 'w'; if (fin) eye = t < T.recuerdo[0] + .25 ? 'f' : t < M.primero - .9 ? 'w' : t < M.primero - .25 ? 's' : en(M.primeroE + .5, M.primeroE + .7) || en(M.tejado + 1.3, M.tejado + 1.46) || en(M.devuelve + 3.2, M.devuelve + 3.36) ? 's' : 'o';
    return { x: RX, z: RZ, o: { ...r, farol: true, farolLado: 'detras', eye, cansado: fin ? .13 : 0 } }; }
  /* baja el ala del todo · le da la espalda y lleva el farol al otro lado · se inclina y lo deja · se vuelve hacia ella, sin nada */
  const a = T.baja, b = T.farolSuelo;
  if (t < a + .14) return { x: RX, z: RZ, o: { farol: true, farolLado: 'detras', pose: 'block', eye: 'o' } };
  if (t < a + .36) return { x: RX, z: RZ, o: { farol: true, farolLado: 'detras', eye: 's' } };
  if (t < b - .24) return { x: RX, z: RZ, o: { farol: true, farolLado: 'delante', flip: true, eye: 'o' } };
  if (t < b + .14) return { x: RX, z: RZ, deja: seg(t, b - .24, b), o: { pose: 'reverencia', flip: true, eye: 's' } };
  if (t < b + .32) return { x: RX, z: RZ, deja: 1, o: { pose: 'stand', flip: true, eye: 'o' } };
  /* ya sin farol: a Lina, a Rosa, y otra vez a ella */
  return { x: RX, z: RZ, deja: 1, o: { pose: 'stand', flip: en(M.yahora + .5, M.otracosaE + .25), eye: en(M.otracosaE - .2, M.otracosaE - .04) ? 's' : 'o' } }; }
/* LA COPIA en el espejo: las opciones de copiaCV */
function espCopCV(t, T, E) { const cf = 1 - seg(t, CVESP.A + 2, T.scan1[1]) * .7 - seg(t, T.scan1[1], T.gestos[0][0]) * .3;
  if (t < T.scan1[0]) return { confeti: cf }; if (t < T.scan1[1] + .05) return { confeti: cf, poseDe: null, pose: 'guard', scan: seg(t, T.scan1[0], T.scan1[1]) };
  if (t < T.scan2[0]) return { confeti: cf, pose: 'guard' }; if (t < T.scan2[1] + .05) return { confeti: cf, poseDe: 'guard', pose: 'alaArriba', scan: seg(t, T.scan2[0], T.scan2[1]) };
  if (t < T.gestos[0][0]) return { pose: 'alaArriba' }; if (t < T.bajaC[0]) return E ? { ...E.c } : { pose: 'alaArriba' };
  if (t < T.bajaC[1] + .05) return { poseDe: E ? E.c.pose : 'alaArriba', pose: null, scan: seg(t, T.bajaC[0], T.bajaC[1]) }; return {}; }
function sceneEspejoCV(t) { T_TP = t; SOL.on = 0; const S = CVESP, Q = ESP_CV, T = espTiemposCV(), A = S.A, en = (a, b) => t >= a && t < b, [RX, RZ] = CVV.ESPEJO, [CX, CZ] = CVV.CENTRO, B = espBandaCV(t), dia = seg(t, A, CVDEV.sombrero);
  const E = typeof espejoCV === 'function' && t >= T.gestos[0][0] - .5 ? espejoCV(t, S.espejo, 7.2, { gestos: T.gestos, eco: T.eco, ecoScan: T.ecoScan }) : null, ram = espRamCV(t, T, E), cop = espCopCV(t, T, E);
  /* Piloto, en su farol: despierto y con ganas; cuando Ramiro dice que no, se le pasa */
  const pil = { ojos: true, happy: en(S.ya - .2, S.no + .1) || t < T.guardia };
  /* el recuerdo: el mundo se apaga alrededor de Ramiro */
  const tRec = S.recuerdo - .3, velo = .5 * seg(t, S.recuerdo - .1, S.recuerdo + .3) - .22 * seg(t, S.primero - .6, S.primero) - .28 * seg(t, S.tresveces - .5, S.tresveces - .12), enRec = en(tRec, S.tresveces - .12);
  /* Teo se lleva el farol a la cocina (y Rosa se va a por lo suyo): salen por la izquierda */
  const tTeo = S.otracosaE - 1.5, teo = t >= tTeo ? devTeoCV(t) : null, rosa = t >= S.otracosaE + .3 ? devRosaCV(t, T) : null;
  /* ----- las cámaras ----- */
  const ancho = cEnc(231, 640, 2.3, -40, 125, 120, -112), vis = cEnc(160, 640, 5.4, -27, 70, 300, -50), dos = cEnc(308, 640, 5, -26, 150, 260, -70), copM = cEnc(420, 640, 6.6, -30, 95, 300, -54), corroD = cEnc(700, 702, 3.6, -40, 110, 300, -80),
    recu = cEnc(206, 640, 6.5, -24, 225, 330, -40), tres = cEnc(52, 668, 4.1, -45, 105, 290, -72), fila = cEnc(145, 650, 2.75, -40, 185, 250, -78), pilC = cEnc(196, 640, 8.6, -22, 150, 400, -34), linaC = cEnc(-300, 655, 6.4, -30, 100, 330, -54), rosaR = cEnc(122, 652, 5.6, -30, 170, 320, -52);
  const tVis = T.planta + .1, tDos = T.guardia + .7, tCop = T.scan1[0] - .25, cams = [[A, ancho], [tVis, vis], [tDos, dos], [tCop, espLentoCV(copM, tCop, S.numero, 1.05)], [S.numero - .12, espLentoCV(corroD, S.numero, S.daleE, 1.04)],
    [S.daleE + .2, dos], [tRec, espLentoCV(recu, tRec, S.primeroE, 1.07)], [S.tresveces - .12, espLentoCV(tres, S.tresveces, S.tejadoE, 1.05)], [S.devuelve - .14, espLentoCV(fila, S.devuelve, S.devuelveE, 1.03)], [S.ya - .14, espLentoCV(pilC, S.ya, S.noE, 1.04)],
    [S.noE + .22, dos], [S.yahora - .1, espLentoCV(linaC, S.yahora, S.yahoraE, 1.04)], [S.otracosa - .14, rosaR]];
  const enVis = en(tVis, tDos), enPil = en(S.ya - .14, S.noE + .22), enRosa = t >= S.otracosa - .14 || en(S.tresveces - .12, S.devuelve - .14);
  camSet(planoTP(t, cams)); fill('#000');
  const pinta = put_ => { const R = espRamiroCV(put_, t, ram.x, ram.z, { ...ram.o, piloto: pil }), xf = Q.FAROL;
    /* el farol, que se queda en el suelo, a su espalda… hasta que Teo se lo lleva */
    if (ram.deja != null) { const u = teo ? teo.coge : 0, hx = teo ? teo.x + 54 : 0, hy = 60, y = (1 - ram.deja) * 3; if (u <= 0) put_(RZ - .5, () => espFarolCV(xf, y, RZ, { ...pil, happy: false, asa: seg(t, T.farolSuelo, T.farolSuelo + .3) }));
      else if (!teo.fuera) put_(teo.z - .6, () => espFarolCV(lerp(xf, hx, sm(u)), lerp(29, hy, sm(u)) + (teo.mueve ? Math.abs(Math.sin(t * 10.5)) * 2.5 : 0), lerp(RZ, teo.z - 1, sm(u)), { cuelga: true, rot: teo.mueve ? .1 * Math.sin(t * 10.5) : 0, ...pil, happy: false, marca: false })); }
    return R; };
  espPlazaCV(t, { hora: 'manana', hour: 11.43, suelo: lerp(.3, .5, dia), confeti: lerp(.5, .35, dia), charanga: B.toca ? 1 : .1, gente: .2, terraza: { tazas: 3, encima: (x, y, z) => { if (typeof bandejaCV === 'function') bandejaCV(x + 3, y, z - 7, { n: 12 }); } }, items: put_ => {
    espCorroCV(put_, t, T, { sin: enPil || enRec || enRosa ? ESP_CV.FONDO : null });
    espAlmaCV(put_, t, T, { dxRosa: enRec ? -80 : enPil ? -34 : 0, teo, rosa });
    espCopiaCV(put_, t, CX, CZ, cop);
    pinta(put_);
    /* «¿?»: nadie pega */
    if (ram.duda && typeof signoTP === 'function') put_(-300, () => signoTP('ramiro', { spy: true, feet: true }, RX - 4, 4, RZ, '?', pulsoTP(t, T.scan2[1] + .2, T.gestos[0][0] - .15, .12, .15)));
    /* el confeti del aplauso */
    put_(-300, () => { if (typeof confetiCV !== 'function') return; const V = Q.V; confetiCV(t, V[3][3] - 10, 66, V[3][4] - 2, { t0: T.espejoFin + .05, n: 34, dir: -.7, seed: 5 }); confetiCV(t, V[2][3], 74, V[2][4] - 2, { t0: T.espejoFin + .2, n: 30, dir: .3, seed: 6 }); });
  }, fx: () => { if (velo > .01) { espVeloCV(velo); pinta((z, f) => f()); } } });
  postFx(t, { ...espTonoCV(dia * .6), ...(velo > .01 ? { vig: lerp(espTonoCV(0).vig, .62, velo * 2) } : {}) });
  /* lo que ve la Copia */
  if (enVis && typeof visionCV === 'function') visionCV(t, { a: clamp((t - tVis) / .12), gris: .9, pie: .87, lineas: [[T.vision, 'ORIGINAL: LOCALIZADO'], [T.vision + .78, 'AMENAZA: ...']], cajas: typeof cajaVisionCV === 'function' ? [cajaVisionCV('ramiro', RX, RZ, { t0: T.vision - .1, m: 7 })] : [] });
  /* las tres viñetas grises: quién pegó primero */
  if (enRec && typeof recuerdoCV === 'function') recuerdoCV(t, T.recuerdo[0], { ts: T.recuerdo, y: .245, fuera: seg(t, S.primero - .75, S.primero - .2) });
 }

/* =====================================================================
   DEVUELVE · la plaza, a las doce
   Planos: los dos: se quita el sombrero y saluda · ella: la barra; el pato impreso, sin sombrero: «¡Oooh!» · los dos: los buenos días · él · ella
   (la pregunta, devuelta) · Lina y Alba (detrás pasa Rosa con la bandeja) · Rosa, Ramiro y la Copia: coge un plato con el pico y lo deja en el
   suelo · los dos: el plato va y viene tres veces · Fermín · Madame Dúplex y Rosa · Rosa y Ramiro: «Se dice gracias.» Él la mira. «...Gracias,
   Rosa.» · Rosa, colorada · los dos: «Gracias, Rosa.»; lo empuja otra vez y el plato se queda; unas palmas · Rosa y Ramiro · los dos: «...Cuac.»
   «Cuec.» · Rosa y Ramiro: «Con palabras, Lagos.»: se pone el sombrero · los dos: la barra le devuelve a ella el suyo, con el ¡pún! de la charanga.
   ===================================================================== */
/* Teo, que se lleva el farol: { x, z, mueve, dir, coge (0…1: lo levanta), fuera } */
function devTeoCV(t) { const M = CVESP, Q = ESP_CV, a = M.otracosaE - 1.5, R = rutaCB(t, [[a, ...Q.TEO], [a + .8, 132, 702], [a + 1.25, 132, 702], [a + 4.6, -420, 720]]); return { ...R, coge: seg(t, a + .8, a + 1.2), fuera: t >= a + 4.6, f: { happy: t >= a + 1 } }; }
/* Rosa: se va a por la bandeja (la dejó en el velador) y vuelve con ella mientras Lina habla; desde «mira», colorada */
function devRosaCV(t, T) { const M = CVESP, D = CVDEV, Q = ESP_CV, a = M.otracosaE + .3, b = D.blas + .35, c = D.bunuelo + .1;
  if (t < b) { const R = rutaCB(t, [[a, ...Q.ROSA], [a + 3.2, -430, 700]]); return { ...R, fuera: t >= a + 3.2 }; }
  const R = rutaCB(t, [[b, -540, 716], [b + 1.9, -190, 716], [c, ...Q.ROSA]]), rubor = sm(seg(t, D.gracias + .7, D.graciasE)) - sm(seg(t, D.acepta + .6, D.cuentale));
  return { ...R, bandeja: t < c - .1 ? 12 : 11, rubor, f: rubor > .5 ? { happy: true } : {}, mira: t >= T.mira + .9 && t < D.graciasC - .15 ? Q.R2 : undefined }; }
/* ROSA SE PONE COLORADA: el rubor le crece en las mejillas (los dos píxeles rosas de su cuadro) y se le sube a toda la cara */
function devRuborCV(x, y, z, k) { if (k <= .01 || z - CAM.z < 15 || !ELENCO.rosa) return; const c = elencoCanvas('rosa', {}), cell = pxCell('rosa', z), [fx, fy] = pxFoot(x, y, z), X0 = Math.round(fx - ((c.foot ?? c.width / 2) + .5) * cell), Y0 = Math.round(fy - c.height * cell), fila = c.height - 5;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const R = (col, row, w, h, a) => { ctx.fillStyle = `rgba(236,84,96,${a * k})`; ctx.fillRect(X0 + col * cell, Y0 + row * cell, w * cell, h * cell); };
  for (const c0 of [3, 15]) { R(c0, fila - 1, 4, 3, .5); R(c0 + 1, fila, 2, 1, .9); R(c0 - 1, fila, 6, 1, .28); } R(2, fila - 3, 18, 6, .1); ctx.restore(); T0(); }
/* EL PLATO DEL BUÑUELO: dónde está en cada instante: en la bandeja → en el pico de Ramiro → en el suelo → de un lado a otro → y se queda */
function devPlatoCV(t, T) { const D = CVDEV, Q = ESP_CV, [RX] = CVV.ESPEJO, pas = seg(t, T.bandeja, T.bandeja + .62), rx = lerp(RX, Q.R2, pas), ida = u => 1 - (1 - u) * (1 - u);
  if (t < D.bunuelo + .08) return { x: Q.ROSA[0] + 30, y: 40, fuera: true, rx: RX };
  if (t < T.bandeja) { const u = sm(seg(t, D.bunuelo + .08, T.bandeja - .02)); return { x: lerp(Q.ROSA[0] + 44, RX + 27, u), y: lerp(44, 27, u) + Math.sin(u * PI) * 6, rx, pico: u }; }
  if (t < T.plato) { const u = seg(t, T.plato - .13, T.plato); return { x: lerp(rx + 27, Q.PA, u), y: 27 * (1 - u * u), rx, pico: 1, deja: u }; }
  let x = Q.PA, va = 0; T.idas.forEach(ti => { if (t >= ti) { x = lerp(Q.PA, Q.PB, ida(seg(t, ti, ti + .28))); va = 1; } }); T.empujes.forEach((te, k) => { if (t >= te) { x = lerp(Q.PB, Q.PA, ida(seg(t, te, te + .34))); va = -1; } });
  if (t >= T.acepta) { x = lerp(Q.PA, Q.PB, ida(seg(t, T.acepta, T.acepta + .3))); va = 1; }
  return { x, y: 0, rx, va }; }
function sceneDevuelveCV(t) { T_TP = t; SOL.on = 0; const S = CVDEV, Q = ESP_CV, T = espTiemposCV(), A = S.A, en = (a, b) => t >= a && t < b, [RX, RZ] = CVV.ESPEJO, [CX, CZ] = CVV.CENTRO, B = espBandaCV(t), dia = seg(t, CVESP.A, S.sombrero);
  const P = devPlatoCV(t, T), rx = P.rx, teo = devTeoCV(t), rosa = devRosaCV(t, T);
  /* ----- Ramiro: se quita el sombrero (y ya no se lo pone hasta el final); el plato, en el pico; lo empuja con la pata; mira a Rosa ----- */
  const tPone = S.palabrasE - .62, quita = t < tPone ? seg(t, T.sombrero, T.sombrero + .5) : 1 - seg(t, tPone, tPone + .45), saluda = t - (T.sombrero + .55);
  let toque = 0; for (const ti of T.idas.concat([T.acepta])) if (en(ti - .07, ti + .17)) toque = 1;
  const aRosa = en(T.mira, S.graciasC - .25) || en(S.cuentale + .2, S.hablaE + .2) || en(S.palabras + .5, tPone + .1), andando = en(T.bandeja, T.bandeja + .62);
  const eye = en(T.empujes[0] + .1, T.empujes[0] + .55) || en(S.graciasC + .1, S.graciasC + .7) || en(T.queda, T.queda + .5) ? 'w' : en(T.empujes[2] + .3, T.empujes[2] + .5) || en(T.mira - .35, T.mira - .1) || en(S.gracias - .5, S.gracias - .2) || en(S.palabrasE - 1.1, tPone + .2) ? 's' : en(T.empujes[1] + .1, T.empujes[1] + .5) ? 'f' : undefined;
  const ramO = { sombrero: 'ala', quita, flip: aRosa, eye, rot: (saluda > 0 && saluda < .7 ? .1 * Math.sin(saluda / .7 * PI) : 0) + (P.deja ? .16 * Math.sin(P.deja * PI) : 0) + (toque ? .09 : 0), ...(andando ? { anda: true, fase: (t - T.bandeja) / .155 } : toque ? { anda: true, fase: 1, dx: 5 } : {}) };
  /* ----- la Copia: la barra la deja sin sombrero; devuelve el plato con la esquina; al final, la barra le devuelve el sombrero ----- */
  const tBar = [T.pun - .72, T.pun]; let emp = null; T.empujes.forEach(te => { const u = (t - (te - .28)) / .56; if (u > 0 && u < 1) emp = u; });
  const eS = t - T.scan[1], cop = t < T.scan[0] ? {} : t < T.scan[1] + .05 ? { poseDe: null, pose: 'saludo', scan: seg(t, T.scan[0], T.scan[1]) } : t < tBar[0] ? { pose: 'saludo', ...(eS < .6 ? { rot: -.11 * Math.sin(eS / .6 * PI) } : {}), ...(emp != null ? { empuja: emp, alcance: 12 } : {}) }
    : t < tBar[1] + .04 ? { poseDe: 'saludo', pose: null, scan: seg(t, tBar[0], tBar[1]) } : {};
  /* ----- las cámaras ----- */
  const dosC = cEnc(308, 640, 5, -26, 150, 260, -70), copS = cEnc(414, 640, 6.6, -30, 95, 300, -54), ramM = cEnc(214, 640, 6.4, -25, 130, 330, -44), copMd = cEnc(364, 640, 7, -28, 130, 330, -46), linaC = cEnc(-300, 655, 6.4, -30, 100, 330, -54),
    tresB = cEnc(232, 645, 3.8, -32, 175, 270, -70), ferC = cEnc(872, 702, 5.6, -36, 110, 330, -66), dupC = cEnc(-24, 668, 5.6, -45, 110, 290, -74), rosaR = cEnc(148, 652, 5.5, -30, 170, 320, -52), rosaC = cEnc(74, 668, 8, -36, 150, 368, -46),
    dosB = cEnc(316, 640, 5.2, -26, 150, 270, -66);
  const cams = [[A, dosC], [T.scan[0] - .16, espLentoCV(copS, T.scan[0], S.buenos, 1.05)], [S.buenos - .12, espLentoCV(dosC, S.buenos, S.buenosCE, 1.03)], [S.venido - .12, espLentoCV(ramM, S.venido, S.venidoE, 1.05)], [S.venidoC - .14, espLentoCV(copMd, S.venidoC, S.venidoCE, 1.07)],
    [S.blas - .14, espLentoCV(linaC, S.blas, S.blasE, 1.04)], [S.bunuelo - .08, tresB], [T.plato - .05, dosB], [S.lodevuelve - .14, espLentoCV(ferC, S.lodevuelve, S.lodevuelveE, 1.05)], [S.esque - .12, espLentoCV(dupC, S.esque, S.esqueE, 1.04)], [S.sedice - .12, espLentoCV(rosaR, S.sedice, S.graciasE, 1.04)],
    [S.tardado - .14, espLentoCV(rosaC, S.tardado, S.tardadoE, 1.07)], [S.graciasC - .16, dosB], [S.cuentale - .12, espLentoCV(rosaR, S.cuentale, S.hablaE, 1.03)],
    [S.cuac - .16, dosB], [S.palabras - .14, rosaR], [S.palabrasE - .05, dosB]];
  const intimo = en(S.sedice - .12, S.graciasC - .16) || en(S.cuentale - .12, S.cuac - .16) || en(S.palabras - .14, S.palabrasE - .05) || en(S.venido - .12, S.venidoC - .14);
  camSet(planoTP(t, cams)); fill('#000');
  espPlazaCV(t, { hora: 'mediodia', hour: 11.93, suelo: lerp(.3, .5, dia), confeti: lerp(.5, .35, dia), charanga: B.toca ? 1 : .1, gente: .2, terraza: { tazas: 3, encima: (x, y, z) => { if (t < S.blas && typeof bandejaCV === 'function') bandejaCV(x + 3, y, z - 7, { n: 12 }); } }, items: put_ => {
    espCorroCV(put_, t, T, { sin: intimo ? ESP_CV.FONDO : null });
    espAlmaCV(put_, t, T, { teo, rosa });
    espCopiaCV(put_, t, CX, CZ, cop);
    espRamiroCV(put_, t, rx, RZ, ramO);
    /* el farol, camino de la cocina */
    if (!teo.fuera) put_(teo.z - .6, () => espFarolCV(teo.x + 54, 60 + (teo.mueve ? Math.abs(Math.sin(t * 10.5)) * 2.5 : 0), teo.z - 1, { cuelga: true, rot: teo.mueve ? .1 * Math.sin(t * 10.5) : 0, ojos: true, marca: false }));
    /* el buñuelo en su plato, y los «tac» con que vuelve */
    if (!P.fuera && typeof bunueloCV === 'function') put_(RZ - (P.y > 0 ? 1.2 : -3), () => bunueloCV(P.x, P.y, RZ + (P.y > 0 ? 0 : 3), {}));
    put_(-300, () => { if (typeof ono !== 'function') return; T.empujes.forEach(te => { if (t >= te && t < te + .4) ono('tac', t, te, Q.PB - 4, 22, RZ - 4, '#5a6072', .4); }); });
  } });
  postFx(t, espTonoCV(.6 + .4 * seg(t, A, S.buenos)));
  fadeTo('#000', seg(t, S.END - .4, S.END - .04)); }

/* =====================================================================
   CARTÓN · SKPA7 · PASO SIETE (agente PA7): el pato, la yema, la despedida y las gracias
   SITIOS. Hasta el pueblo: la hoja en (0, 84…118), SKI de rodillas detrás a la izquierda, el corro detrás. Después: ella a la derecha (PA7_DOB), los demás a la izquierda (el círculo que se come Brusca los pilla a ellos y a ella no).
   El salto del papel (cabeza a la izquierda) a la grulla (mira a la derecha) no se ve: pasa mientras la cámara está en las caras de los que la oyen aletear. Papel y pato también cambian en un corte.
   ===================================================================== */
const PA7 = SKPA7, PA7_SKI = [-66, 146], PA7_DOB = [150, 120], PA7_CIR = [-62, 168, 142], PA7_HUE = [108, 88], PA7_CONF = [44, 60], PA7_PIE0 = [-158, 12];
/* cuándo pasa cada cosa (lo leen las tomas, los actos y la música) */
const PA7_T = { yema: [PA7.yema + 2.75, PA7.yema + 3.6, PA7.aqui - 1.05, PA7.aqui], ins: PA7.yema + 2.0, aletea: PA7.vuela + 1.02, dePie: PA7.vuela + 2.2, corte: PA7.crac + .62, cae: PA7.caen + .22, hundido: PA7.caen + 1.5 };
const pa7Vuelta = 3.0, pa7U = t => lin01(t, PA7.pueblo + .15, PA7.pueblo + .15 + pa7Vuelta);
Object.assign(TMK, { pa7: {
  pasos: dobGolpes(PA7.pasos, PA7.busca - PA7.pasos).slice(-6), masca: [.45, 1.0, 1.85, 2.3].map(s => PA7.brusca + s), dobla: [.4, 1.2, 1.9].map(s => PA7.dobla + s), pato: PA7.pato + .02, gira: [PA7.gira + .45, PA7.gira + 2.2], deshace: [.4, 1, 1.7].map(s => PA7.deshace + s),
  yema: PA7_T.yema, vuela: PA7_T.dePie - .3, ala: PA7.abreala + .55, casas: Array.from({ length: 29 }, (_, i) => PA7.pueblo + .15 + hsh(i, 401) * 1.9 + .12).sort((a, b) => a - b).filter((_, i) => i % 29 * 12 / 29 % 1 < 12 / 29).slice(0, 12), fsss: PA7.fsss, hoja: PA7.hojablanca + 1.15, aplauso: [PA7.aplauden + .1, PA7.espera - .1], crac: PA7_T.corte, caen: PA7_T.cae, queda: PA7.queda } });

/* mirar a un lado u otro: K = [[t, x a la que mira]…] → { giro, vuelta }, con el giro de cartón; d: lo que tarda este en enterarse */
function pa7Mira(t, x, K, d = 0) { let a = null, de = null, s = -1e9; for (const [q0, tx] of K) { const q = q0 + d; if (a !== null && t < q) break; const g = tx < x ? 90 : -90; if (a !== null && g !== a) { de = a; s = q; } a = g; } return de !== null && t < s + .24 ? { giro: a, vuelta: { de, a, u: clamp((t - s) / .24) } } : { giro: a }; }
/* la postura en cada momento: K = [[t, 'postura']…] */
const pa7Post = (t, K, d = 0) => { let p = K[0][1]; for (const [q, v] of K) if (t >= q + d) p = v; return p; };

/* ---------- 1 · EL PAPEL, EL PATO Y ELLA ---------- */
const pa7PapelZ = t => claves(t, [[PA7.pasos + .6, 86], [PA7.pasos + 2.6, 112]]);
function pa7Papel(t, D) {
  const M_ = PA7, en = [0, 0, pa7PapelZ(t)];
  if (t >= M_.pato - .12 && t < M_.deshace) { /* el pato: se queda de pie de golpe, tiembla, y luego nada. Mueve los ojos antes que el pico */
    const g = t - (M_.pato - .12), q = Math.exp(-g * 6.5) * Math.cos(g * 25), e = .74;
    return D.dobPatoQ({ en: [26, 0, 108], cell: 1.3, esc: [e * (1 + .13 * q), e * (1 - .18 * q), e], mordida: true,
      alza: claves(t, [[M_.pato + .5, 0], [M_.pato + 1.0, 6], [M_.quetal, 6], [M_.quetal + .5, 1], [M_.patono + .7, 2], [M_.patono + 1.1, -5], [M_.cuac + .4, -5], [M_.cuac + .75, 5], [M_.gira + .2, 5], [M_.gira + 1.4, 0], [M_.losido, 0], [M_.losido + .8, 4]]),
      mira: t < M_.pato + 1.95 ? .5 : t < M_.cuac + .5 ? -1 : t < M_.gira + 1.9 ? -1 : t < M_.losido + 1.6 ? -1 : .5,
      ladea: claves(t, [[M_.pato + 2.0, 0], [M_.pato + 2.4, 5], [M_.quetal + 1.9, 5], [M_.patono + .6, 0], [M_.patono + 1.0, -6], [M_.cuac, -6], [M_.cuac + .5, 3]]),
      cola: (g > .1 && g < .6) || entre(t, M_.quetal + 1.95, M_.quetal + 2.4) ? Math.sin(t * 30) * .5 + .5 : 0 });
  }
  if (entre(t, PA7_T.aletea, PA7_T.dePie)) return null;   // se oye, no se ve
  if (t < PA7_T.dePie) return D.dobPapel({ ...dobPapelPA7(t), en });
  return D.doblez({ en: [4, 112], giro: -90, cell: t > M_.vuela + 1.8 ? 1.3 : undefined, mordida: true, guion: [[M_.vuela, 'aletea'], [PA7_T.dePie - .1, 'alza', .15], [PA7_T.dePie + .1, 'aletea', .16], [PA7_T.dePie + .28, 'alza', .16], [PA7_T.dePie + .46, 'aletea', .16], [PA7_T.dePie + .64, 'alza', .2], [PA7_T.dePie + .95, 'reposo', .45],
    [M_.abreala - .35, 'lado', .4], [M_.abreala + .55, 'miraAla', 1.25]] });
}
/* SKI, de rodillas: manos a la hoja cuando toca */
function pa7Rodillas(t, D) {
  /* en los planos cercanos de ella, él se aparta: que no haya otra cara al lado */ const M_ = PA7, o = { en: t > M_.paratanto - .95 ? [-158, 150] : t > M_.abreala + .3 ? [-136, 150] : PA7_SKI, giro: -90 }; let p = 'rodillas';
  if (t < M_.pasos + .1) p = 'rodillasMira'; else if (t < M_.busca) p = 'dobla'; else if (t < M_.brusca + .35) p = 'rodillas';
  else if (t < M_.dobla) { p = 'rodillasMira'; Object.assign(o, pa7Mira(t, o.en[0], [[M_.brusca, 100], [M_.brusca + .55, -300], [M_.invento - .3, 100]])); }
  else if (t < M_.pato - .12) p = 'dobla'; else if (t < M_.patono - .1) p = 'rodillas'; else if (t < M_.gira) p = 'rodillasMira';
  /* gira la cabeza muy despacio, aunque lo lleva puesto: es de papel, así que por el camino se queda en una raya */
  else if (t < M_.deshace - .05) { p = 'rodillasMira'; const u = sm(lin01(t, M_.gira + .45, M_.gira + 2.2)); o.giro = 90; o.vuelta = { de: -90, a: 90, u }; if (t > M_.deshace - .4) { o.giro = -90; o.vuelta = { de: 90, a: -90, u: lin01(t, M_.deshace - .4, M_.deshace - .1) }; } o.runas = viaRunas(t, M_.losido - .15, M_.losido + 3.2) || viaRunas(t, M_.cuac, M_.cuac + .6); }
  else if (t < M_.yema + .35) p = t < M_.deshace + 2 ? 'dobla' : 'rodillas'; else if (t < M_.vuela) { p = 'yema'; o.t0 = M_.yema + .35; if (t > M_.aqui) o.t0 = 0; } else if (t < PA7_T.aletea - .1) p = 'dobla'; else p = 'rodillasMira';
  if (entre(t, M_.cuac - .1, M_.gira)) o.runas = viaRunas(t, M_.cuac - .05, M_.cuac + 1.1);
  /* el primer plano del pato es del pato: SKI, fuera de cuadro */ if (entre(t, M_.pato + 1.62, M_.patono - .12)) return;
  return viaSki(t, D, p, o);
}
/* ---------- 2 · EL CORRO: todos miran por encima del hombro ---------- */
/* [quién, x, z, tono] */
const PA7_CORRO = [['vecina', -186, 236], ['panadero', -112, 262], ['alcalde', 34, 282], ['sombrilla', -322, 330], ['nina', 96, 206], ['vieja', 150, 236], ['florista', 214, 268], ['musico', -254, 280], ['nino', -148, 196], ['sastre', 296, 300]];
const PA7_CONFS = [[-120, 62], [-156, 84], [-196, 66], [146, 62], [176, 88], [212, 74], [-262, 74], [-232, 118]];
function pa7Corro(t, D) {
  const M_ = PA7, G = TMK.pa7.pasos, quieto = entre(t, M_.pato, M_.quetal + 2) || entre(t, M_.cuac - .4, M_.cuac + .55), alien = entre(t, M_.yema + .3, PA7_T.aletea);
  PA7_CORRO.forEach(([id, x, z], i) => {
    const d = .05 + hsh(i, 21) * .45, K = [[M_.A, 0], [M_.brusca + .1, -215], [M_.invento + .5, i % 2 ? 300 : -300], [M_.invento + 1.6, 0], [M_.cuac + .55, PA7_SKI[0]], [M_.chiste + .3, i % 2 ? 300 : -300], [M_.losido + .2, PA7_SKI[0]], [M_.deshace, 0], [PA7.paratanto + .4, i % 2 ? 300 : -300], [PA7.paratanto + 1.4, 0]];
    /* se asoman: adelante cada vez que cruje un pliegue */
    let aso = 0; for (const g of G) aso = Math.max(aso, Math.exp(-Math.pow((t - g - .12 - d * .3) * 5, 2))); const incl = -7 - 6 * aso - (alien ? 5 : 0) + (quieto ? 0 : Math.sin(t * 1.7 + i) * 1.6) + (entre(t, PA7_T.dePie - .3, M_.abreala) ? 9 : 0);
    let p = pa7Post(t, [[M_.A, 'mira'], [M_.busca + .8, 'susto'], [M_.brusca + .1, 'reposo'], [M_.invento + .5, 'mira'], [M_.dobla, 'mira'], [M_.pato + .1, 'reposo'], [M_.deshace, 'mira'], [M_.yema + .3, 'reposo'], [PA7_T.aletea + .15, 'susto'], [PA7_T.dePie + .5, i % 3 ? 'aplaude' : 'reposo'], [M_.abreala + .2, 'mira'], [M_.paratanto + 1.3, i % 2 ? 'asiente' : 'mira']], d);
    if (id === 'nina') { if (entre(t, M_.brusca + .3, M_.invento + .3)) p = 'senala'; if (entre(t, M_.losido + 1.75, M_.losido + 2.15)) p = 'aplaude'; if (t > M_.losido + 2.15 && t < M_.deshace) p = 'mira'; }
    if (id === 'vieja' && entre(t, M_.losido + 2.3, M_.deshace)) K.splice(7, 0, [M_.losido + 2.2, 90]);
    if (id === 'alcalde' && entre(t, M_.invento + .5, M_.dobla)) p = 'pena';
    const al = quieto ? 0 : Math.sin(t * 1.3 + i * 2) * .7; D.vecino(id, { en: [x, z], ...pa7Mira(t, x, K, d), postura: p, inclina: incl, alabeo: al, quieto });
  });
  PA7_CONFS.forEach(([x, z], k) => { const d = hsh(k, 5) * .4, K = [[M_.A, 0], [M_.brusca + .2, -215], [M_.invento, 0], [M_.cuac + .6, PA7_SKI[0]], [M_.deshace, 0]]; let p = pa7Post(t, [[M_.A, 'mira'], [M_.pasos, 'reposo'], [M_.brusca + .3, 'senala'], [M_.invento, 'reposo'], [M_.pato, 'mira'], [M_.cuac + .6, 'reposo'], [M_.deshace, 'mira'], [PA7_T.dePie + .2, 'salta'], [M_.abreala, 'mira'], [M_.paratanto + 1.2, 'aplaude']], d);
    /* en el silencio del pato, uno ladea la cabeza. Uno solo */
    const la = k === 3 ? claves(t, [[M_.pato + .9, 0], [M_.pato + 1.35, 24], [M_.patono, 24], [M_.patono + .4, 0]]) : 0;
    D.vecConfeti({ fase: k, col: k % 6, en: [x, z], ...pa7Mira(t, x, K, d), postura: p, ...(p === 'salta' ? { i: Math.floor(t * 5 + k) % 2 } : {}), alabeo: la, y: p === 'salta' ? Math.abs(Math.sin(t * 7 + k)) * 16 : 0, quieto }); });
  const tia = pa7Mira(t, 236, [[M_.A, 0], [M_.invento + .8, 400], [M_.invento + 1.7, 0]]); D.vecTia({ en: [244, 182], ...tia, postura: t > M_.brusca && t < M_.invento ? 'senala' : entre(t, PA7_T.dePie + .2, M_.abreala) ? 'aplaude' : t > M_.paratanto ? 'emociona' : 'mira' });
  D.vecPergamino({ en: [-500, 330], abre: 1 });
  casDragon(D, t, { en: [440, 560], pose: 'mira', mira: -1, quieto }); casCaballero(D, t, { en: [-392, 470], mira: 1, pose: 'mira', quieto });
}
/* Brusca, Pliego y la pelusa, en primera fila */
function pa7Tropa(t, D) {
  const M_ = PA7, tr = [M_.brusca + 1.35, M_.brusca + 1.85], mas = entre(t, M_.busca, tr[0]) || entre(t, tr[1], M_.invento + 1.6), B = D.viaBrusca({ pos: mas ? 'mastica' : t > M_.invento + 1.6 && t < M_.pato ? 'digna' : t < M_.pasos + 3 ? 'mira' : entre(t, M_.deshace, M_.yema) ? 'huele' : 'quieta', en: [-222, 132], t0: M_.busca });
  const oj = t < M_.busca ? 'abajo' : t < M_.brusca + .3 ? 'susto' : t < M_.invento ? 'izq' : t < M_.invento + 1.7 ? 'neutro' : t < M_.dobla ? 'susto' : t < M_.pato ? 'izq' : t < M_.cuac + .5 ? 'susto' : t < M_.losido ? 'izq' : t < M_.yema + .4 ? 'abajo' : t < M_.aqui ? 'cierra' : t < PA7_T.dePie ? 'susto' : t < M_.abreala + .8 ? 'feliz' : 'izq';
  D.viaPliego({ en: [168, 142], giro: 44, ojos: oj, tapa: entre(t, M_.pato, M_.quetal) ? .34 : .05 });
  D.viaPelusa({ en: [104, 84], mira: t > M_.brusca && t < M_.invento ? -1 : -1, pos: t > M_.pato - .1 && t < M_.pato + 1.5 ? 'susto' : t > PA7_T.aletea ? 'susto' : 'quieta', t0: t < M_.quetal ? M_.pato - .1 : PA7_T.dePie - .2 });
}
/* el viento de las alas, antes de verla: pasan papelillos y se les echa el pelo atrás */
const pa7Papelillo = unaVez(() => [[226, 96, 84], [250, 236, 206], [240, 150, 110]].map(c => { const g = new Px(5, 4); g.rect(0, 1, 5, 2, c); g.rect(1, 0, 3, 4, c); g.contorno([150, 70, 66]); return g.acaba(2.6, [2.5, 4]); }));
function pa7Aire(t, D) { const s = t - PA7_T.aletea; if (s < 0 || s > 2.4) return; for (let i = 0; i < 18; i++) { const a = hsh(i, 61) * PI * 1.1 - .1, v = 90 + hsh(i, 62) * 130, d = hsh(i, 63) * .5, q = s - d; if (q < 0 || q > 1.7) continue; const r = v * (1 - Math.exp(-q * 2.2)); D.matriz(lamina(pa7Papelillo()[i % 3], { grosor: .3 }), m4.pon({ en: [Math.cos(a) * r, Math.max(.6, 26 + Math.sin(a) * r * .9 - q * q * 34 + hsh(i, 64) * 20), 130 + hsh(i, 65) * 70], alabeo: q * 260 + i * 40, giro: q * 200 + i * 60 }), 'aire' + i); } }

actua(PA7.A, PA7.pueblo, (t, D) => { if (!pa7Cara(t)) pa7Papel(t, D); pa7Rodillas(t, D); pa7Corro(t, D); pa7Tropa(t, D); pa7Aire(t, D); });

/* ---------- 3 · SU CARA, de frente: dos planos y nada más ---------- */
const pa7Cara = t => entre(t, PA7.paratanto - .95, PA7.pueblo) ? 1 : entre(t, PA7.darlas - .3, PA7.crac) ? 2 : 0;
function pa7Gesto(t) { const M_ = PA7; if (t < M_.pueblo) return t < M_.paratanto + 1.1 ? dobGesto('miraAla', 'alivio', en01(t, M_.paratanto - .6, M_.paratanto + .05)) : dobGesto('alivio', 'sonrisa', en01(t, M_.paratanto + 2.1, M_.paratanto + 2.7));
  const g = M_.gracias; if (t < M_.abreboca) return dobGesto('lado', 'dulce', en01(t, M_.darlas - .1, M_.darlas + .35)); if (t < g + .4) return dobGesto('dulce', 'neutra', en01(t, M_.abreboca + .35, M_.abreboca + .9)); /* lo oye */ if (t < g + .95) return dobGesto('neutra', 'sorpresa', .75 * en01(t, g + .4, g + .62)); if (t < g + 1.4) return dobGesto(dobGesto('neutra', 'sorpresa', .75), 'dulce', en01(t, g + .95, g + 1.32)); return dobGesto('dulce', 'sonrisa', en01(t, g + 1.42, g + 1.78)); }
actua(PA7.paratanto - .95, PA7.pueblo, (t, D) => { D.dobCara({ en: [4, 112], gesto: pa7Gesto(t) }); });
actua(PA7.darlas - .3, PA7.crac, (t, D) => { D.dobCara({ en: PA7_DOB, gesto: pa7Gesto(t) }); });

/* ---------- 4 · LA FIESTA ---------- */
const PA7_FIESTA = [['panadero', -104, 440], ['vecina', -196, 372], ['alcalde', 60, 372], ['sombrilla', -268, 470], ['nina', 214, 330], ['florista', -414, 172], ['vieja', 500, 330], ['nino', 436, 372]], PA7_CONF2 = [[-318, 96], [-352, 58], [-286, 30], [262, 60], [300, 96], [-392, 84], [44, 34]];
function pa7Pueblo(t, D) {
  const M_ = PA7, ap = entre(t, M_.aplauden + .05, M_.espera + .2), s = t - M_.pueblo; blaFiesta(t, D, pa7U(t), { hamacaEn: [352, 480], fuente: false, barcoEn: [-75, 236, 684] }); { const e = muelle((s - 1.3) / .8); if (e > .02) pueFuente(t, D, { en: [-20, 548], u: e }); }
  PA7_FIESTA.forEach(([id, x, z], i) => { const d = hsh(i, 33) * .5, a = s < 2.6; const K = [[M_.pueblo, i % 2 ? 300 : -300], [M_.pueblo + 1.5, i % 2 ? -300 : 300], [M_.escribe, 40], [M_.crac + .2, -60]]; let p = a ? 'aplaude' : pa7Post(t, [[M_.pueblo, 'mira'], [M_.aplauden + .1, 'aplaude'], [M_.espera + .3, 'reposo'], [M_.crac + .3, 'susto'], [PA7_T.hundido, 'mira']], d); D.vecino(id, { en: [x, z], ...pa7Mira(t, x, K, d), postura: p, y: a ? Math.abs(Math.sin((t + d) * 6)) * 7 : 0, alabeo: Math.sin(t * 1.3 + i * 2) * .8 }); });
  PA7_CONF2.forEach(([x, z], k) => { if (k === 6 && t < PA7.huella || pa7Cara(t) === 2 && (k === 3 || k === 4)) return; const f = k === 6, d = hsh(k, 5) * .4, sa = s < 3.4 || ap; if (f) return pa7Corre(t, D); D.vecConfeti({ fase: k, col: [0, 1, 3, 4, 5, 0][k], en: [x, z], ...pa7Mira(t, x, [[M_.pueblo, 0], [M_.crac + .2, -60]], d), postura: sa ? (k % 2 ? 'salta' : 'aplaude') : t > M_.crac ? 'senala' : 'reposo', ...(sa && k % 2 ? { i: Math.floor(t * 5 + k) % 2 } : {}), y: sa && k % 2 ? Math.abs(Math.sin(t * 7 + k)) * 18 : 0 }); });
  if (t < M_.nosequehacer - .1) D.vecPergamino({ en: [-306, 224], abre: t < M_.espera ? 1 : .18, fsss: t < M_.espera ? M_.fsss : undefined, con: ['viejo', 'cartero'] }); casCaballero(D, t, { en: [-330, 520], mira: 1, pose: 'mira', ...(ap ? { aplaude: true, parp: 'contento' } : {}) });
}
/* la tía Factura: aconseja, pone el sello y luego pasa por detrás de SKI (que se cree que trae la cuenta) */
function pa7Tia(t, D) { const M_ = PA7, r = ruta(t, [[M_.hojablanca - .11, -44, 196], [M_.hojablanca - .1, -52, 256], [M_.aplauden + .84, -52, 256], [M_.aplauden + .85, 74, 232], [M_.espera + .35, 74, 232], [M_.espera + 2.9, -214, 248]]); D.vecTia({ ...r, ...(r.anda ? {} : { giro: t < M_.igualito2 + 1 ? -90 : 90 }), postura: r.anda ? undefined : t < M_.escribe - .1 ? 'emociona' : t < M_.sobreque ? 'habla' : t < M_.sello ? 'inclina' : entre(t, M_.sello + .35, M_.sello + .8) ? 'coge' : t < M_.fsss ? 'emociona' : t < M_.aplauden ? 'mira' : t < M_.espera + .4 ? 'aplaude' : 'mira' }); }
/* Pliego */
const pa7PliegoEn = t => t > PA7.nosequehacer - .1 ? [32, 146] : [claves(t, [[PA7.igualito2, 26], [PA7.hojablanca - .1, 40]]), 152];
function pa7Pliego(t, D) {
  const M_ = PA7, h = M_.hojablanca, le = claves(t, [[h - .05, 0], [h + .8, 1], [h + 1.12, 1], [h + 1.2, 0]]), pal = entre(t, M_.palabra - .25, M_.aplauden + .1);
  const oj = t < M_.escribe ? 'feliz' : t < M_.sobreque ? 'izq' : t < M_.sello + .4 ? 'neutro' : t < M_.sello + .75 ? 'cierra' : t < M_.igualito2 ? 'neutro' : t < h ? 'izq' : t < h + 1.3 ? 'der' : t < M_.palabra + 1.55 ? 'pedante' : t < M_.aplauden + .1 ? 'susto' : t < M_.aplauden + .5 ? 'cierra' : t < M_.aplauden + .95 ? 'arriba' : t < M_.espera + 1 ? 'feliz' : t < M_.crac ? (t > M_.miradodos && t < M_.miradodos + 2 ? 'arriba' : 'der') : t < M_.caen ? 'abajo' : 'susto';
  const bote = q => t > q && t < q + .8 ? 1.5 * Math.exp(-(t - q) * 6) * Math.cos((t - q) * 22) : undefined, apl = bote(M_.sello + .4) ?? bote(M_.aplauden + .06);
  const r = D.viaPliego({ en: pa7PliegoEn(t), giro: t < M_.igualito2 ? 30 : t < h - .2 ? 34 : t < M_.aplauden ? lerp(34, -36, en01(t, h - .2, h + .1)) * (t > M_.palabra - .2 ? 1 - en01(t, M_.palabra - .3, M_.palabra) * .8 : 1) : -12, ojos: oj, lengua: le, escrito: false, hacia: [PA7_DOB[0] - 34, 54, PA7_DOB[1] - 16], tiembla: pal ? .35 + .65 * en01(t, M_.palabra + .8, M_.aplauden) : 0, aplasta: apl, tapa: entre(t, M_.aplauden - .1, M_.aplauden + .06) ? .5 * (1 - lin01(t, M_.aplauden - .1, M_.aplauden + .06)) : entre(t, M_.aplauden + .5, M_.aplauden + 1.6) ? .12 * en01(t, M_.aplauden + .5, M_.aplauden + .7) : undefined, cierra: entre(t, M_.aplauden + .06, M_.aplauden + .5) });
  const c = r.punto('tapa'); D.viaPelusa({ en: [c[0] - 12, c[1] - 1, c[2]], tam: .8, mira: 1 }); return r;
}
/* la hoja en blanco: de la boca de él, por el aire, a quedarse apoyada detrás de ella */
function pa7Hoja(t, D) { const h = PA7.hojablanca, s = t - h - 1.14; if (s < 0) return; const u = clamp(s / .75), a = [PA7_DOB[0] - 34, 10, PA7_DOB[1] - 16], b = [PA7_DOB[0] + 74, 0, PA7_DOB[1] + 26], y = Math.sin(PI * u) * 58, k = sm(u); D.matriz(lamina(viaContrato(0, false), { grosor: .6 }), m4.pon({ en: [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + y, lerp(a[2], b[2], k)], giro: 12 + 360 * k, alabeo: 7 + Math.sin(PI * u) * -30 + (u >= 1 ? Math.sin(t * 1.6) * .8 : 0), inclina: 6 * k }), 'hojaBlanca'); }
/* ella, en la fiesta */
function pa7Doblez(t, D) {
  const M_ = PA7, h = M_.hojablanca; if (pa7Cara(t) === 2) return; if (t < M_.huella) return D.doblez({ en: PA7_DOB, cell: 1.3, ...pa7Mira(t, PA7_DOB[0], [[M_.pueblo, 400], [M_.pueblo + 1.9, -100]]), guion: [[M_.pueblo, 'asombro', .1], [M_.pueblo + 1.7, 'alza', .4], [M_.pueblo + 2.8, 'reposo', .4], [h + .5, 'tiende', .4], [h + 1.5, 'reposo', .5], [M_.palabra + 1.2, 'mira', .4], [M_.aplauden + .2, 'alza', .3], [M_.aplauden + .7, 'aletea', .25], [M_.aplauden + 1.0, 'alza', .25], [M_.espera, 'reposo', .5], [M_.nohay + 1.2, 'reposo'], [M_.miradodos + .3, 'mira', .4], [M_.nosequehacer - .3, 'reposo', .4], [M_.crac + .3, 'asombro', .15], [M_.hassido, 'mira', .4], [M_.caen + .3, 'saluda', .4]] });
  /* le para con el ala */
  return D.doblez({ en: PA7_DOB, cell: 1.3, giro: 90, guion: [[M_.huella, 'reposo'], [M_.huella + 1.2, 'tiende', .28], [M_.dejala + .1, 'ala', .35], [M_.queda - .5, 'reposo', .7]] });
}
/* SKI, de pie, sin saber qué hacer con las manos */
const PA7_PIE = [-54, 172];
function pa7Pie(t, D) {
  const M_ = PA7, o = { en: PA7_PIE, giro: -90 }; let p = 'quieto';
  if (pa7Cara(t) === 2) { /* de espaldas, en la esquina: se sabe que está, y la cara que se ve es la de ella */ return viaSki(t, D, 'quieto', { en: [PA7_DOB[0] - 56, -26, 6], /* un poco hundido: así el rabo de la capa no asoma suelto por abajo */ vista: 'espalda', giro: 180, alabeo: claves(t, [[M_.abreboca, 0], [M_.abreboca + .5, -1.6], [M_.gracias, -1.6], [M_.gracias + .5, 1.4]]) }); }
  if (t < M_.espera) { const q = ruta(t, [[M_.aplauden + .5, ...PA7_PIE0], [M_.aplauden + 2.15, ...PA7_PIE]]); if (q.anda) return viaSki(t, D, 'anda', q); o.en = t < M_.aplauden + 1 ? PA7_PIE0 : PA7_PIE; /* en la despedida de Pliego, fuera de cuadro del todo: ni una tira en el borde */ if (entre(t, M_.escribe - .2, M_.igualito2 - .12)) o.en = [-250, -20]; else if (entre(t, M_.igualito2 - .12, M_.hojablanca - .1)) o.en = [-70, 12]; }
  if (t < M_.pueblo + 1.2 || entre(t, M_.escribe - .2, M_.aplauden + .6)) o.vista = 'espalda', o.giro = 180; else if (t < M_.escribe) { p = 'senala'; o.t0 = M_.pueblo + 1.2; } else if (t < M_.aplauden) p = 'quieto'; else if (t < M_.espera) { p = 'quieto'; }
  else if (t < M_.precio - .2) { p = 'espera'; Object.assign(o, pa7Mira(t, o.en[0], [[M_.espera, 400], [M_.espera + .5, -400], [M_.espera + 1.0, 400], [M_.espera + 1.75, -400], [M_.espera + 2.55, 400]])); } else if (t < M_.grimrQ - .1) p = 'quieto';
  else if (t < M_.miradodos + 2.6) { p = t < M_.otravez ? 'mira' : 'quieto'; if (t < M_.ninguno) p = 'miraArriba'; o.runas = viaRunas(t, M_.ninguno - .1, M_.ninguno + 1.1) || viaRunas(t, M_.miradodos - .1, M_.miradodos + 2.3); } else if (t < M_.darlas) { p = 'nosabe'; if (t > M_.nosequehacer - .1) o.en = [-72, 172]; }
  return viaSki(t, D, p, o);
}
/* ---------- 5 · EL CÍRCULO. Brusca acaba de darle la vuelta: llega con el último bocado ---------- */
/* con el hocico en la raya, comiendo suelo a la carrera */
function pa7Come(t, D, u) { const [x, z, r] = PA7_CIR, a = -PI / 2 + u * TAU, fin = t >= PA7_T.corte; if (t < PA7.crac) { /* despacio: hocico a la raya, bocado, hocico a la raya */ const c = (t - PA7.nosequehacer + .1) / .8 % 1; D.viaBrusca({ en: [x + Math.cos(a) * r - 62, z + Math.sin(a) * r + 4], giro: -90, pos: c < .62 ? 'huele' : 'come', i: c < .62 ? undefined : 1 }); return; } D.viaBrusca({ en: [x + Math.cos(a) * r - 62, z + Math.sin(a) * r + 4], giro: -90, pos: fin ? 'mastica' : 'come', i: fin ? undefined : Math.floor(t * 12) % 3, y: fin ? 0 : Math.abs(Math.sin(t * 15)) * 3 }); }
/* la raya, con cuerpo: un surco oscuro a mordiscos y su labio de papel, para que se lea desde arriba */
const PA7_RAYA_N = 96, pa7RayaMalla = unaVez(() => pueMalla(liso([255, 255, 255], { rug: 1, doble: true, sombra: false }), PA7_RAYA_N * 2));
function pa7Raya(D, u) {
  const [x, z, r] = PA7_CIR, N = PA7_RAYA_N, n = Math.round(N * clamp(u)), L = [], q = (a, d, y) => [x + Math.cos(a) * d, y, z + Math.sin(a) * d], uv = [[0, 0], [1, 0], [1, 1], [0, 1]], di = i => r - 3.4 - Math.abs(Math.sin(i * 1.9)) * 2.4;
  for (let i = 0; i < n; i++) { const a = -PI / 2 + i / N * TAU, b = -PI / 2 + (i + 1) / N * TAU; L.push([[q(a, di(i), 1.9), q(b, di(i + 1), 1.9), q(b, r + 2.4, 1.9), q(a, r + 2.4, 1.9)], [0, 1, 0], uv, [92, 58, 62]], [[q(a, r + 2.4, 1.8), q(b, r + 2.4, 1.8), q(b, r + 5, 1.8), q(a, r + 5, 1.8)], [0, 1, 0], uv, [214, 192, 164]]); }
  if (n) D.pon(pa7RayaMalla().pon(L), {});
}
function pa7Circulo(t, D) {
  const M_ = PA7, [x, z, r] = PA7_CIR, u = t < PA7_T.corte ? lerp(.77, 1, lin01(t, M_.crac, PA7_T.corte)) : t < PA7_T.cae ? 1 : 1 + lin01(t, PA7_T.cae, PA7_T.hundido), C = blaCirculo(D, x, z, r, u);
  if (u <= 1.001) pa7Raya(D, u); if (u >= 2) return; const hunde = u > 1.001, BR = [-120, 188], PL = [16, 140];
  /* Brusca corre por la raya hasta el final; luego se mete dentro, tan digna */
  const bx = en01(t, PA7_T.corte + .25, PA7_T.corte + 1.1);
  if (t < PA7_T.corte + .12) pa7Come(t, D, u);
  else if (!hunde) { const p0 = [x - 62, z - r + 4]; D.viaBrusca({ en: [lerp(p0[0], BR[0], bx), lerp(p0[1], BR[1], bx)], giro: bx < 1 && bx > 0 ? 90 : -90, anda: bx > 0 && bx < 1, rec: bx * 190, pos: 'mastica' }); } else C.hunde('brusca', viaBruscaQ(t, 'mastica'), { x: BR[0], z: BR[1] });
  const v = t - PA7_T.cae; if (!hunde) { viaSki(t, D, 'quieto', { en: PA7_PIE, ...pa7Mira(t, PA7_PIE[0], [[M_.crac, 400], [M_.crac + .75, -400], [M_.noG + .5, 400]]), runas: viaRunas(t, M_.noG - .1, M_.noG + .8) }); } else C.hunde('ski', viaPieza(t, v < .55 ? 'quieto' : 'alarma', v < .55 ? { vista: 'tres4' } : {}), { x: PA7_PIE[0], z: PA7_PIE[1] });
  if (!hunde || C.d < 78) { const q = D.viaPliego(hunde ? { base: C.base(PL[0], PL[1]), en: [0, 0, 0], ojos: 'susto', giro: 0 } : { en: PL, giro: 26, ojos: t < M_.hassido ? 'abajo' : 'izq' }), c = q.punto('tapa'); if (!hunde) D.viaPelusa({ en: [c[0] - 12, c[1] - 1, c[2]], tam: .8, mira: -1 }); } else C.hunde('pliego', cuadro('pliego', {}), { x: PL[0], z: PL[1] });
  if (hunde && C.d < 78) { const k = (CAMU.ojo[1] - 3) / (CAMU.ojo[1] + Math.max(.01, C.d)), c = m4.pto(C.base(PL[0], PL[1]), [-12, 78, 0]); D.viaPelusa({ en: c, tam: .8 * (C.d > .3 ? k : 1), ojos: 's' }); }
}
/* ---------- 6 · LA HUELLA ---------- */
function pa7Corre(t, D) { const M_ = PA7, r = ruta(t, [[M_.huella + .2, -250, 6], [M_.huella + 1.5, PA7_CONF[0], PA7_CONF[1]]], { corre: true }); if (t < M_.huella + 1.5) return D.vecConfeti({ id: 'cucu', fase: 2, col: 2, ...r, postura: 'vacio' }); const s = t - M_.huella - 1.5; D.vecConfeti({ id: 'cucu', fase: 2, col: 2, en: PA7_CONF, giro: -90, postura: t < M_.dejala + 3.0 ? 'vacio' : 'sentado', alabeo: t < M_.dejala ? 14 * Math.exp(-s * 4) * Math.cos(s * 16) : claves(t, [[M_.dejala + .3, 0], [M_.dejala + .8, -10], [M_.dejala + 2, -10], [M_.dejala + 2.6, 4], [M_.queda, 0]]) }); }

actua(PA7.pueblo, PA7.crac, (t, D) => { pa7Pueblo(t, D); pa7Doblez(t, D); pa7Pie(t, D); if (pa7Cara(t) === 2) { return; } if (t < PA7.nosequehacer - .1) pa7Tia(t, D); pa7Pliego(t, D); pa7Hoja(t, D); 
  /* mientras SKI no sabe qué hacer, Brusca ya lleva comidas tres cuartas partes de la raya, por la izquierda y sin cruzarse con nadie: el crac se está viendo venir */
  if (t < PA7.nosequehacer - .2) D.viaBrusca({ en: [318, 116], giro: 90, pos: t < PA7.escribe ? 'mira' : t < PA7.aplauden ? 'huele' : 'mastica' }); else { const u = lerp(.70, .765, lin01(t, PA7.nosequehacer - .1, PA7.darlas - .3)); pa7Raya(D, u); pa7Come(t, D, u); } });
actua(PA7.crac, PA7.END + .1, (t, D) => { pa7Pueblo(t, D); pa7Doblez(t, D); pa7Hoja(t, D); pa7Circulo(t, D); if (t > PA7.caen + .9) blaHuella(D, { en: PA7_HUE, giro: 14, esc: 1.6 }); });

/* ---------- 7 · LAS TOMAS ---------- */
const pa7Va = (a, b, f = u => u) => (t, u) => { const k = f(clamp(u)); return { ojo: a.ojo.map((v, i) => lerp(v, b.ojo[i], k)), mira: a.mira.map((v, i) => lerp(v, b.mira[i], k)), fov: lerp(a.fov, b.fov, k), apertura: a.apertura, foco: a.foco, cerca: a.cerca }; };
const pa7C = (ojo, mira, fov, apertura) => ({ ojo, mira, fov, ...(apertura ? { apertura } : {}) });
/* desde lejos y con el suelo comido: sin lo cercano, para que las capas del agujero no se peleen */
const pa7L = (...a) => ({ ...pa7C(...a), cerca: 170 });
const PA7_PATO = pa7C([8, 106, -262], [8, 105, 170], 36, .35), PA7_DOS = pa7C([46, 152, -200], [46, 144, 172], 36, .25);
PA7_PATO.foco = PA7_DOS.foco = 370;
const pa7Toma = (t0, cam, nombre, o = {}) => toma(t0, 'libro', cam, { nombre: 'pa7 · ' + nombre, ...o });

pa7Toma(PA7.A, pa7Va(pa7C([6, 232, -500], [0, 78, 180], 36), pa7C([2, 205, -400], [-4, 70, 170], 36)), 'la mañana: todos por encima del hombro');
pa7Toma(PA7.pasos, pa7Va(pa7C([14, 232, -170], [-8, 26, 112], 34), pa7C([10, 214, -140], [-6, 26, 114], 33)), 'uno, dos, tres');
pa7Toma(PA7.pasos + 3.05, pa7Va(pa7C([110, 122, -70], [112, 112, 240], 29), pa7C([116, 120, -50], [118, 112, 240], 29)), 'los que miran');
pa7Toma(PA7.pasos + 4.75, pa7Va(pa7C([4, 196, -120], [-6, 28, 116], 31), pa7C([4, 186, -100], [-6, 28, 116], 30)), 'cinco, seis');
insToma(PA7.busca, 'mordisco', { hasta: PA7.brusca });
pa7Toma(PA7.brusca, pa7Va(pa7C([-176, 104, -196], [-172, 76, 170], 34), pa7C([-186, 100, -160], [-182, 74, 170], 33)), 'todos miran a Brusca');
pa7Toma(PA7.invento - .1, pa7Va(pa7C([-24, 114, -222], [-26, 111, 150], 34), pa7C([-24, 114, -204], [-26, 111, 150], 34)), 'me lo invento');
pa7Toma(PA7.dobla, pa7Va(pa7C([8, 188, -120], [-4, 34, 114], 32), pa7C([8, 172, -96], [-2, 38, 114], 31)), 'dobla y aprieta');
pa7Toma(PA7.pato - .12, PA7_PATO, 'es un pato');
/* a ras de suelo, como una estatua: él en la mitad de arriba (el bocadillo cae en el suelo) y la careta de SKI, por encima del cuadro */
pa7Toma(PA7.pato + 1.62, pa7Va(pa7C([34, 24, -150], [30, 13, 108], 30, .5), pa7C([32, 23, -132], [29, 13, 108], 30, .5)), 'el pato, con toda su dignidad');
pa7Toma(PA7.patono - .12, pa7C([-14, 114, -206], [-14, 112, 140], 34), 'cualquier cosa menos un pato');
pa7Toma(PA7.cuac - .42, PA7_PATO, 'cuac');
pa7Toma(PA7.gira, pa7Va(pa7C([-34, 114, -186], [-30, 111, 150], 35), pa7C([-40, 114, -164], [-36, 111, 150], 35)), 'gira la cabeza, muy despacio');
pa7Toma(PA7.losido - .1, pa7C([36, 120, -196], [34, 113, 180], 35), '¿lo ha sido?');
pa7Toma(PA7.deshace, pa7Va(pa7C([10, 206, -120], [-2, 24, 114], 32), pa7C([8, 190, -92], [-2, 22, 114], 30)), 'veinte marcas');
pa7Toma(PA7.yema, pa7Va(pa7C([-34, 104, -190], [-34, 78, 160], 34), pa7C([-34, 92, -140], [-36, 68, 160], 33)), 'cierra los ojos');
insToma(PA7_T.ins, 'yema', { hasta: PA7.vuela, caja: 'abajo', u: t => claves(t, [[PA7_T.ins, 0], [PA7_T.yema[0], .17], [PA7_T.yema[0] + .25, .17], [PA7_T.yema[1], .38], [PA7_T.yema[1] + .2, .38], [PA7_T.yema[2], .66], [PA7_T.yema[2] + .35, .66], [PA7.aqui, .88], [PA7.aqui + 1.2, 1]]) });
pa7Toma(PA7.vuela, pa7C([8, 176, -100], [-2, 36, 114], 31), 'el siete');
pa7Toma(PA7_T.aletea, pa7C([10, 128, -170], [6, 138, 200], 33), 'se oye antes de verla');
pa7Toma(PA7_T.dePie, pa7Va(pa7C([6, 104, -210], [4, 60, 112], 33, .5), pa7C([6, 100, -176], [6, 60, 112], 32, .5)), 'de pie, entera');
pa7Toma(PA7.abreala + .3, pa7Va(pa7C([26, 92, -104], [18, 60, 112], 32, .4), pa7C([26, 86, -80], [20, 58, 112], 31, .4)), 'la abre ella');
/* su cara va en el tercio izquierdo y arriba: en 320 px el bocadillo empieza al 40 % del alto y su pestaña, al 32 % y del 37 % del ancho en adelante. Ojos y pico, siempre fuera */
pa7Toma(PA7.paratanto - .95, pa7Va(pa7C([58, 66, -148], [58, 45, 112], 33, .6), pa7C([56, 66, -134], [56, 47, 112], 33, .6)), 'no era para tanto');
pa7Toma(PA7.pueblo, pa7Va(pa7C([20, 300, -780], [10, 190, 420], 40), pa7C([10, 330, -900], [6, 205, 420], 40), u => en01(u, 0, .9)), 'el pueblo, donde cada uno quiere');
pa7Toma(PA7.pueblo + 2.55, pa7Va(pa7C([256, 236, 92], [350, 210, 480], 49), pa7C([264, 236, 114], [354, 214, 480], 49)), 'el dragón ha puesto una hamaca');
pa7Toma(PA7.escribe - .1, pa7C([-6, 146, -206], [-6, 138, 180], 34), 'sobre y sello');
pa7Toma(PA7.igualito2 - .12, pa7C([-296, 112, -170], [-290, 88, 224], 35), 'igualito que tu…');
pa7Toma(PA7.hojablanca - .1, pa7C([98, 104, -170], [98, 62, 140], 34), 'la hoja blanca');
/* como el pato: cámara baja, él entero en la mitad de arriba y el bocadillo en el suelo; así no tapa ni su tapa ni la frente de la tía Factura. Con el portazo, se acerca */
pa7Toma(PA7.palabra - .15, pa7Va(pa7C([42, 32, -150], [42, 19.5, 152], 37), pa7C([42, 44, -118], [42, 41, 152], 36), u => en01(u, .79, .95)), 'de palabra');
pa7Toma(PA7.aplauden + .85, pa7C([-30, 190, -520], [0, 110, 240], 38), 'le aplauden');
pa7Toma(PA7.espera, pa7Va(pa7C([20, 124, -360], [14, 88, 180], 34), pa7C([20, 118, -320], [14, 86, 180], 34)), 'espera el precio');
pa7Toma(PA7.precio - .1, PA7_DOS, '¿y el precio?');
pa7Toma(PA7.grimrQ - .1, pa7Va(pa7C([-62, 154, -160], [-58, 150, 172], 35), pa7C([-60, 154, -142], [-57, 151, 172], 35)), 'míralo otra vez');
pa7Toma(PA7.miradodos - .05, PA7_DOS, 'ya lo he mirado dos');
pa7Toma(PA7.nosequehacer - .1, pa7L([-44, 430, -400], [-44, 0, 114], 35.6), 'no sé qué hacer con eso');
pa7Toma(PA7.darlas - .3, pa7Va(pa7C([190, 66, -144], [190, 45, 120], 33, .85), pa7C([188, 66, -126], [188, 47, 120], 33, .85)), 'gracias');
pa7Toma(PA7.crac, pa7L([-50, 420, -270], [-46, 14, 150], 39), 'crac');
pa7Toma(PA7.hassido - .3, pa7L([16, 310, -400], [16, 0, 112], 40), '¿has sido tú? · caen');
insToma(PA7.huella, 'pulgar', { hasta: PA7.huella + 1.45, confeti: t => lin01(t, PA7.huella + .35, PA7.huella + 1.3), ala: t => lin01(t, PA7.huella + 1.0, PA7.huella + 1.45) });
pa7Toma(PA7.huella + 1.45, pa7Va(pa7L([98, 214, -196], [98, 84, 104], 37), pa7L([98, 206, -178], [98, 80, 104], 36), u => en01(u, 0, .6)), 'ya no está en blanco', { encima: t => { const a = en01(t, PA7.END - .42, PA7.END - .04); if (a <= .003) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(240,232,212)'; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
const PA7_ESTRENO = [PA7.A, PA7.pato - .12, PA7_T.dePie, PA7.paratanto - .95, PA7.pueblo + 2, PA7.fsss + .1, PA7.darlas, PA7.gracias + 2.2, PA7.crac + .3, PA7_T.cae + .5, PA7.huella + .8, PA7.dejala];

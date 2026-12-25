/* =====================================================================
   CARTÓN · SKPA1 y SKSOL · PASO UNO y AL SOL (agente PA1 · prefijo pa1)
   Dos que no saben volver, sentados juntos; ella se deja abrir. Después, tendidos al sol: el plano del capítulo.
   PASO UNO: ella cae en (−150, 150) mirando a la derecha; SKI da la vuelta por detrás y se le sienta a la izquierda, mirando a la derecha: así su guante es de verdad la mano izquierda.
             Ella le contesta de espaldas hasta «¿Y usted sabe hacer grullas?»: ahí se vuelve hacia él. Para abrirla, SKI se pone detrás del papel, de frente: D.viaMuneco con la mano izquierda siguiendo el pliegue.
             Al principio están donde los deja «En blanco» (55_blanco.js): SKI sentado en (0, 170) y los demás lejos; con el golpe, acuden.
             Los vecinos hacen corro; cuando ella le tiende el ala, se vuelven todos de espaldas, uno detrás de otro.
   AL SOL:   cuatro encuadres: el general (al que siempre vuelve), Ganga haciendo de palo, los dos colgados y ella de cerca. La página en blanco hace de cielo (pa1Cielo) y lleva pintado el sol (pa1Disco), que es de donde sale la luz.
   ===================================================================== */
const PA1_P = [-150, 128], PA1_ELLA = [-150, 150], PA1_SKI = [-292, 170];
/* ---------- quién está y dónde. [id, x, z, cuándo se vuelve (s desde pa1Vuelven)] ---------- */
const PA1_CORRO = [['alcalde', -475, 250, .5], ['vieja', -425, 335, .3], ['cartero', -330, 400, .12], ['vecina', -232, 428, 0], ['viejo', -128, 436, .22], ['panadero', -30, 418, .36], ['florista', 62, 372, .55], ['nina', 10, 352, 1.5]];
const PA1_DELANTE = [['sastre', -438, -14, .62], ['nino', -372, -34, .95], ['sombrilla', 112, -22, .8], ['musico', 200, -40, 1.05]];
const PA1_CONF = [[-292, 366, 3, .3], [-244, 380, 1, .1], [-78, 372, 4, .4], [95, 322, 0, .7], [-395, 268, 2, .5], [48, -44, 5, .7], [-330, -44, 1, 1.05]];
/* de dónde vienen: el sitio (y si llevan el cucurucho vacío) en el que los deja BCO_LEJOS, de 55_blanco.js */
const PA1_LEJOS = { panadero: [452, 540], nina: [382, 500, 1], viejo: [316, 590, 1], sombrilla: [206, 630, 1], cartero: [-196, 632, 1], nino: [-262, 556, 1], vieja: [-330, 632, 1], alcalde: [-402, 600], florista: [520, 440, 1], vecina: [122, 650, 1], conf: [[-312, 500, 1], [72, 630], [-136, 600], [262, 556], [-474, 520], [330, 470, 1]] };
/* acuden corriendo al oír el golpe. q: su sitio de antes · [x, z]: el del corro */
const pa1Acude = (t, q, x, z, k, giro) => { const s0 = SKPA1.golpe + .78 + k * .37 % .3, P = [[s0, q[0], q[1]], [s0 + Math.hypot(x - q[0], z - q[1]) / 310, x, z]]; return t < s0 ? { ...ruta(t, P, { mira: [0, 170] }), postura: q[2] ? 'vacio' : 'reposo' } : ruta(t, P, { giro, corre: true }); };
const pa1Vuelven = () => SKPA1.abre + .15;
/* en «dos en medio de nada» el corro se ha apartado: queda la página en blanco alrededor de los dos */
const pa1Aparta = (t, x, z) => entre(t, SKPA1.sabehacer - .75, SKPA1.promete - .1) ? [clamp(-150 + (x + 150) * 1.62, -610, 600), z < 60 ? z - 26 : z + (z - 150) * .95 + 40] : [x, z];
/* darse la vuelta en papel: gira hasta quedarse en una línea y sale por el otro lado. s: segundos desde que empieza → [grados de más, ¿ya está vuelto?] */
const pa1Gira = (s, d = .5) => s <= 0 ? [0, false] : s >= d ? [0, true] : s < d / 2 ? [90 * sm(s / d * 2), false] : [-90 * (1 - sm(s / d * 2 - 1)), true];
function pa1Vecinos(t, D) {
  const v0 = pa1Vuelven(), M_ = SKPA1, pe = t > M_.golpe + .5 && t < M_.sienta, antes = t < M_.abrirla;
  PA1_CORRO.forEach(([id, x, z, d], k) => { const lado = x > -150 ? 90 : -90, r = t < M_.sienta ? pa1Acude(t, PA1_LEJOS[id], x, z, k, lado) : null; if (r && (r.anda || r.postura)) return D.vecino(id, { ...r, fase: k * 4 });
    const [g, ya] = pa1Gira(t - v0 - d), as = (t * .5 + k * .37) % 3 < .35 ? 1 : 0, post = ya ? 'espalda' : pe ? 'pena' : k % 4 === 1 ? 'mejilla' : 'reposo';
    D.vecino(id, { en: pa1Aparta(t, x, z), giro: lado, gira: g, postura: post, i: ya ? as : 0 }); });
  if (antes) { for (const [id, k] of [['nino', 2], ['sombrilla', 5]]) D.vecino(id, { ...pa1Acude(t, PA1_LEJOS[id], id === 'nino' ? -620 : 420, 260, k, 90), fase: k }); casDragon(D, t, { en: [470, 0, 694], mira: -1, pose: 'aliviado', esc: .6 }); }
  else PA1_DELANTE.forEach(([id, x, z, d], k) => { const [g, ya] = pa1Gira(t - v0 - d), as = (t * .6 + k * .41) % 2.4 < .5 ? 1 : 0; D.vecino(id, { en: pa1Aparta(t, x, z), giro: x > -150 ? -90 : 90, gira: g, postura: ya ? 'asiente' : 'espalda', i: ya ? 1 - (as && k === 1 ? 1 : 0) : as }); });
  D.vecConfetis(PA1_CONF.filter((_, k) => !antes || k < 6).map(([x, z, col, d], k) => { if (t < M_.sienta && k < 5 || antes) { const r = pa1Acude(t, PA1_LEJOS.conf[k], k === 5 ? 420 : x, k === 5 ? 300 : z, k + 1, x > -150 ? 90 : -90); if (r.anda || r.postura) return { ...r, col }; }
    let [g, ya] = pa1Gira(t - v0 - d, .36); const del = z < 60; if (k === 5 && t > v0 + 6.4 && t < v0 + 7.9) { const [g2, y2] = pa1Gira(t - v0 - 6.5, .36), [g3, y3] = pa1Gira(t - v0 - 7.5, .22); g = g2 + g3; ya = !y2 || y3; }   // el rosa no puede evitarlo: mira… y se arrepiente
    return { en: pa1Aparta(t, x, z), col, giro: x > -150 ? 90 : -90, gira: g, postura: ya !== del ? 'espalda' : pe ? 'mira' : 'reposo', i: Math.floor(t * 1.3 + k * .6) & 1 }; }));
}
/* ---------- Don Secante: es médico de papeles. Señala, insiste con los ojos, y es el primero que se vuelve ---------- */
function pa1Secante(t, D) {
  const M_ = SKPA1, r = ruta(t, [[M_.golpe + .72, 222, 352], [M_.golpe + 2.2, 24, 186], [M_.sienta + .3, 24, 186], [M_.sienta + 1.5, 92, 214]]), [g, ya] = pa1Gira(t - pa1Vuelven() + .3); if (t < M_.golpe + .72) return D.vecSecante({ ...ruta(t, [[M_.golpe + .72, 222, 352], [M_.golpe + 2.2, 24, 186]], { mira: [0, 170] }), tinta: 0, postura: 'mira' });
  const post = r.anda ? undefined : ya ? 'espalda' : entre(t, M_.abrirla - .1, M_.abrirla + 2.9) ? 'senala' : entre(t, M_.abrirla, M_.abrirlaE + .2) ? 'habla' : entre(t, M_.nosabe, M_.nosabe + 1) ? 'mira' : entre(t, M_.piensa, M_.abre) ? 'asiente' : 'reposo';
  D.vecSecante({ ...r, en: pa1Aparta(t, ...r.en), ...(r.anda ? {} : { giro: 90, postura: post, i: Math.floor(t * 1.8) & 1 }), gira: g, tinta: 0 });
}
/* ---------- ella: se cae, se niega de espaldas, se vuelve, lo piensa, tiende el ala ---------- */
function pa1Ella(t, D) {
  const M_ = SKPA1, y0 = M_.golpe + .1, en = PA1_ELLA, cell = entre(t, M_.abrirla + 4.1, M_.sienta) || entre(t, M_.promete - .1, M_.nomevoy - .15) || t >= M_.piensa ? 1.3 : 2.6;   // de cerca, el dibujo fino
  if (t < M_.sabehacer - .75) return D.doblez({ en, cell, giro: -90, guion: [[M_.golpe - 1, 'cuello'], [y0, 'caida', .32], [M_.nogracias - .5, 'gacha', .5], [M_.nograciasE + .1, 'gacha'], [M_.sienta + 1.1, 'plegada', .5], [M_.novolver - .2, 'gacha', .5], [M_.yotampoco + .5, 'plegada', .6]], alabeo: t > y0 ? 5 * Math.exp(-5 * (t - y0)) * Math.sin(17 * (t - y0)) : 0 });
  /* se ha vuelto hacia él: en el corte, sin pasar por el canto */
  const P1 = M_.piensa;
  return D.doblez({ en, cell, giro: 90, guion: [[M_.sabehacer - 1, 'plegada'], [M_.sabehacer - .2, 'reposo', .4], [M_.sabehacerE, 'plegada', .5], [M_.nosabe + .5, 'gacha', .6], [M_.promete - .1, 'mira', .5], [M_.prometeE + .2, 'plegada', .5], [M_.nomevoy + .9, 'mira', .7], [P1 + .25, 'gacha', .5], [P1 + 1.05, 'tiende', .75]] });
}
/* ---------- LOS PLIEGUES: el papel lo va girando él, para que cada solapa le quede a mano; y la izquierda no la suelta ----------
   [cuándo empieza y cuándo acaba (s desde abre), por dónde la coge (un punto de DOB_RED)]. Hasta dónde llega k, lo dice DOB_ABRE. Los cinco primeros, en «todos se vuelven»; cuatro, de cerca; el último, mientras nadie mira */
const PA1_PLI = [[.06, .42, 'r323'], [.48, .8, 'r121'], [.86, 1.08, 'r030'], [1.14, 1.7, 'r020'], [2.12, 2.6, 'r224'], [2.95, 3.65, 'm3'], [3.85, 4.35, 'm3'], [4.55, 5.3, 'm3'], [5.5, 6.2, 'm3'], [6.85, 8.25, 'r122']];
const PA1_CERCA = 2.7, PA1_NADIE = 6.3;   // los cortes: de cerca, y nadie mira
const pa1K = t => dobTramos(t - SKPA1.abre, 0, 1, 7, PA1_PLI.map((q, i) => [q[0], q[1], DOB_ABRE[i][2]]));
/* cuánto lo tiene girado (grados) */
const pa1Giro = t => { const s = t - SKPA1.abre; return s < PA1_CERCA ? -claves(s, [[.8, 60], [1.14, 120], [1.7, 180], [2.1, 270]]) : -claves(s, [[3.85, 60], [4.35, 120], [4.55, 120], [5.3, 180], [5.5, 180], [6.2, 225], [6.5, 225], [7.6, 180]]); };
/* darle la vuelta: la levanta por la esquina que tiene a mano; en el corte ha dado la vuelta, y la posa sin haberla soltado */
const PA1_VUELTA = [.3, 1.08, 1.8], pa1Papel = t => { const M_ = SKPA1, s = t - M_.vuelta, [a, c, z] = PA1_VUELTA, ya = s >= c; return { ...dobPapelPA1(t), k: pa1K(t), giro: ya ? 0 : pa1Giro(t), voltea: ya ? 1 - .125 * Math.pow(1 - clamp((s - c) / (z - c)), 1.7) : .125 * Math.pow(clamp((s - a) / (c - a)), 1.5) }; };
/* el brazo izquierdo de D.viaMuneco: se inclina lo justo para llegar con los dedos a q (cm del mundo) · la: cuánto se ladea · cu 0…1: la mano cuelga y coge desde arriba · pi 1 sentado … 0 de pie → { inclina, ladea, pD, pI, mI, dI } */
function pa1Brazo(en, q, l0 = 14, la = 0, cu = 0, pi = 1) {
  const p = [q[0] - en[0], q[1], q[2] - en[1]], ladea = la - 10 * clamp((p[0] - 21.5) / 25, -1, 1), hI = lerp(VIA_FALDA, 1.2, pi), hD = lerp(VIA_FALDA, hI - 10 * (1 - pi), pi), al = ladea + Math.atan2(hI - hD, 22) / RAD;
  const S = l => m4.pto(m4.mul(m4.pon({ en: [0, (hI + hD) / 2, 0], alabeo: al }), m4.pon({ inclina: -l })), [21.5, 53, -3.2]), dir = l => v3.uni(v3.mez(v3.uni(v3.mas(v3.uni(v3.menos(p, S(l))), [0, -.22, 0])), [.34, -.76, -.55], cu)), W = l => v3.mas(p, dir(l), -11), lejos = l => v3.largo(v3.menos(W(l), S(l))) - 39.3; let a = l0, b = l0;
  if (lejos(a) > 0) { while (b < 46 && lejos(b) > 0 && lejos(b + 2) < lejos(b)) b += 2; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (lejos(m) > 0) a = m; else b = m; } a = b; } return { inclina: -a, ladea, pD: pi, pI: pi, mI: W(a), dI: dir(a) };
}
/* dónde tiene los dedos de la izquierda en cada momento, y con qué gesto */
function pa1Mano(t, papel, en) {
  const M_ = SKPA1, s = t - M_.abre, u = t - M_.vuelta, enc = n => { const p = papel.punto(n); return [p[0], p[1] + 2, p[2]]; }, esq = () => { const c = enc('c1'), e = enc('r121'), ad = v3.uni(v3.menos(e, c)), f = clamp((c[1] - 8) / 20), n = v3.uni(v3.cruz(ad, v3.menos(enc('r120'), enc('r122')))), s = n[2] > 0 ? -1 : 1; return v3.mas(v3.mas(c, ad, 7), n, 4 * f * s); }, reposo = [en[0] + 27, 7, en[1] - 27], go = pa1Gotas()[1], gota = [PA1_P[0] + go[1] + 2, 5 + 1.6 * Math.sin(t * 5), PA1_P[1] + go[2] + 3];
  if (t < M_.hoja) { let i = 0; while (i < PA1_PLI.length - 1 && s >= PA1_PLI[i + 1][0]) i++; const [, z, n] = PA1_PLI[i], sig = PA1_PLI[i + 1], a = enc(n), b = sig ? enc(sig[2]) : esq(), k = sm(clamp((s - z) / ((sig ? sig[0] : z + .5) - z))), q = v3.mez(a, b, k); q[1] += Math.min(9, v3.largo(v3.menos(a, b)) * .25) * Math.sin(PI * k); return [q, k > 0 && n !== (sig || [])[2] ? 'toca' : 'coge']; }
  const kR = en01(u, PA1_VUELTA[2] + .15, PA1_VUELTA[2] + .75), kG = en01(t, M_.nollore - .1, M_.nollore + .6) * (1 - en01(t, M_.nollore + 1.3, M_.nollore + 1.68)); return [v3.mez(v3.mez(esq(), reposo, kR), gota, kG), kG > .3 ? 'toca' : kR > .3 ? 'suelta' : u > .1 ? 'coge' : 'toca'];
}
/* ---------- SKI ---------- */
const PA1_VUELVE = .52, PA1_ALZA = 1.55;   // s desde el golpe: se vuelve hacia ella · se pone de pie
function pa1Ski(t, D, papel) {
  const M_ = SKPA1, g = M_.golpe, s = t - g;
  /* sentado donde lo deja «En blanco»; oye el golpe, se vuelve, y se levanta */
  if (s < PA1_VUELVE) return D.viaBlanco({ en: [0, 170] });
  if (s < 2.1) { const P = viaPoseBco(t), v = en01(s, PA1_VUELVE, PA1_VUELVE + .36), a = en01(s, PA1_ALZA, 2.08), p = 1 - a; return D.viaMuneco({ ...P, en: [0, 170], giro: 42 * v, pD: p, pI: p, inclina: lerp(P.inclina, -19, v) * (1 - .75 * a), ladea: P.ladea + 5 * v * p, mI: v3.mez(v3.mez(P.mI, [13, 27, -33], v), [27, 49, -8], a), dI: v3.uni(v3.mez(P.dI, [-.1, -.45, -.9], v)), gI: v > .4 && a < .5 ? 'abierta' : 'suelta', mD: v3.mez(P.mD, [-27, 48, -7], a), cara: { anim: 'viaSinBrazos', i: v < .15 ? 5 : s < 1.05 ? 0 : 1 } }); }
  if (t < M_.sienta) { const r = ruta(t, [[g + 2.1, 0, 170], [g + 3.2, -70, 232], [g + 5.4, -238, 232], [g + 6.5, ...PA1_SKI]]); return t < g + 6.5 ? viaSki(t, D, 'anda', r) : viaSki(t, D, 'quieto', { en: PA1_SKI, giro: -90, vista: 'tres4' }); }
  if (t < M_.abre) { const E = PA1_SKI; if (t < M_.sienta + 1) return viaSki(t, D, 'sienta', { en: E, giro: -90, t0: M_.sienta + .1 }); if (entre(t, M_.nomevoyE - .1, M_.piensa + 2)) return viaSki(t, D, 'sentado', { en: E, giro: -90 }); if (t >= M_.piensa + 1.75) return viaSki(t, D, 'abre', { en: [E[0] + 6, E[1] - 6], giro: -90, u: (t - M_.piensa - 1.75) * 1.6 }); return viaSki(t, D, entre(t, M_.yotampoco - .2, M_.sabehacer) ? 'sentadoAbajo' : entre(t, M_.nosabe, M_.promete) ? 'pensativo' : 'sentado', { en: E, giro: -90 }); }
  /* detrás del papel, de frente: la izquierda sigue el pliegue, le da la vuelta y seca las gotas. La derecha no hace nada. Con la hoja abierta se echa atrás: no la pisa */
  const [X, Z] = PA1_P, q = t - M_.abre, k = en01(q, 7.1, 8.1), en = q < PA1_CERCA ? [X - 40, Z + 56] : [lerp(X - 20, X, k), lerp(Z + 74, Z + 101, k)], [dedos, gI] = pa1Mano(t, papel, en);
  /* está del revés para él: tuerce el cuerpo entero para leerlo */
  const lee = en01(t, M_.lee - .1, M_.lee + .8) * (1 - en01(t, M_.calla, M_.calla + .1)), ha = bocaC('ski', t), mira = t > M_.puesto && t < M_.puntos ? 5 : 2;
  const alza = t > M_.vuelta && t < M_.lee ? clamp((dedos[1] - 12) / 38) : 0;   // al levantar la hoja, se levanta él también un poco
  return D.viaMuneco({ en, fijo: true, ...pa1Brazo(en, dedos, 14, 17 * lee * (1 - .25 * en01(t, M_.lee + 1.5, M_.lee + 1.9)), alza, 1 - .34 * sm(alza)), gI, mD: [-25, 15, -20], gD: 'suelta', cara: { anim: 'viaSinBrazos', i: (t * .31) % 1 < .05 ? 3 : ha ? 1 : mira } });
}
/* ---------- las dos gotas de «...»: cada una deja su cerco en la hoja ---------- */
const pa1GotaM = unaVez(() => { const c = mk(26, 26), g = c.getContext('2d'); for (let y = 0; y < 26; y++) for (let x = 0; x < 26; x++) { const r = Math.hypot(x - 12.5, y - 12.5) / 12 + (hsh(x >> 2, y >> 2) - .5) * .1; if (r > 1) continue; g.fillStyle = r > .84 ? 'rgba(92,82,138,.75)' : 'rgba(126,116,168,.5)'; g.fillRect(x, y, 1, 1); } return pieza(p => p.pinta({ mat: material({ c, w: 20, h: 20 }, { alfa: 'mezcla', op: .95, rug: .5, brillo: 0, sombra: false, repite: false, doble: true, pixel: true }) }, g => g.quad([[-10, 0, 10], [10, 0, 10], [10, 0, -10], [-10, 0, -10]], [0, 1, 0], [[0, 0], [20, 0], [20, 20], [0, 20]]))); });
const pa1Gotas = () => [[SKPA1.puntos + .5, 18, 2, 1], [SKPA1.puntos + 1.25, 31, 23, .72]];
const pa1Escena = (t, D) => {
  const M_ = SKPA1; pa1Vecinos(t, D); pa1Secante(t, D); let papel = null;
  if (t >= M_.abre) papel = D.dobPapel({ en: PA1_P, ...pa1Papel(t) }); else pa1Ella(t, D);
  pa1Ski(t, D, papel);
  for (const [t0, x, z, e] of pa1Gotas()) if (t > t0) { const u = clamp((t - t0) / .9), s = 1.35 * e * (.2 + .8 * Math.sqrt(u)); D.pon(pa1GotaM(), { en: [PA1_P[0] + x, 2.6, PA1_P[1] + z], esc: [s, 1, s], giro: x * 9 }); }
  /* los de siempre: Pliego se tapa los ojos con la tapa; Brusca se hace la que no; la pelusa no puede evitarlo */
  const [gp, yp] = pa1Gira(t - pa1Vuelven() - .7, .7), rp = ruta(t, [[M_.golpe + .9, -334, 232], [M_.golpe + 1.7, -250, 310], [M_.golpe + 3.7, 120, 290], [M_.golpe + 4.6, 168, 128]], { giro: 44 }), lp = ruta(t, [[M_.golpe + .7, -250, 190], [M_.golpe + 1.6, -388, 84]], { giro: -90 }); D.viaPliego({ en: pa1Aparta(t, ...rp.en), anda: rp.anda, rec: rp.rec, giro: rp.anda ? -30 : t < M_.golpe + 1 ? -36 : yp ? -150 : 44, real: true, gira: 0, tapa: t > M_.golpe + .4 && t < M_.golpe + 1.2 ? .5 : entre(t, M_.piensa, M_.abre) ? .14 : .04, ojos: entre(t, M_.golpe + .4, M_.nogracias) ? 'susto' : entre(t, M_.sienta, M_.abre) ? 'triste' : 'izq' });
  D.viaBrusca({ pos: t < M_.golpe + 2.2 ? 'mira' : t < M_.abre + 1 ? 'tumbada' : t < M_.hoja + 1 ? 'digna' : 'tumbada', en: pa1Aparta(t, -452, 104), giro: t > M_.abre + 1 && t < M_.hoja + 1 ? 90 : -90 }); D.viaPelusa({ en: lp.en, pos: lp.anda ? 'anda' : 'quieta', rec: lp.rec, tam: t < M_.abrirla ? .85 : 1, mira: t > M_.abre + 1 && t < M_.hoja ? (Math.floor(t * .7) & 1 ? 1 : -1) : 1 });
};
actua(SKPA1.A, SKPA1.END, pa1Escena);

/* ---------- LAS TOMAS DE PASO UNO ---------- */
{ const M_ = SKPA1, X = PA1_P[0], Z = PA1_P[1], fija = (ojo, mira, fov, o) => ({ ojo, mira, fov, apertura: .35, ...o }), A8 = { apertura: .8 }, lento = (a, b) => (t, u) => { const s = sm(u); return { ojo: v3.mez(a.ojo, b.ojo, s), mira: v3.mez(a.mira, b.mira, s), fov: lerp(a.fov, b.fov, s), apertura: a.apertura ?? .35 }; };
  toma(M_.golpe, 'libro', (t, u) => { const k = t - M_.golpe - .42, s = k > 0 ? Math.exp(-7 * k) * Math.sin(k * 40) * 1.6 : 0; const a = en01(t, M_.golpe + 1.3, M_.golpe + 2.3); return fija([X - 26, lerp(46, 56, a) + s, lerp(-96, -122, a)], [X + 34, lerp(44, 56, a) + s, 170], lerp(38, 40, a)); }, { nombre: 'el golpe blando' });
  toma(M_.abrirla, 'libro', lento(fija([-96, 124, -224], [-72, 21, 176], 41), fija([-104, 124, -214], [-78, 22, 176], 40)), { nombre: 'hay que abrirla' });
  toma(M_.abrirla + 4.1, 'libro', lento(fija([-122, 58, -66], [-126, 12, 150], 34, A8), fija([-118, 58, -52], [-124, 13, 150], 33, A8)), { nombre: 'muchas gracias, no' });
  toma(M_.sienta, 'libro', lento(fija([-214, 92, -236], [-212, 24, 170], 35, A8), fija([-214, 86, -212], [-212, 24, 170], 34, A8)), { nombre: 'se le sienta al lado' });
  toma(M_.yotampoco - .1, 'libro', lento(fija([-22, 104, -116], [-196, 18, 166], 33, A8), fija([-30, 100, -104], [-198, 18, 166], 33, A8)), { nombre: 'yo tampoco' });
  toma(M_.sabehacer - .75, 'libro', lento(fija([-206, 800, -520], [-194, 0, 84], 33, { apertura: 0 }), fija([-206, 830, -526], [-194, 0, 84], 33, { apertura: 0 })), { nombre: 'dos en medio de nada' });
  toma(M_.promete - .1, 'libro', lento(fija([-218, 78, -62], [-128, 42, 150], 40, A8), fija([-214, 78, -48], [-128, 43, 150], 39.5, A8)), { nombre: '¿me lo promete?' });
  toma(M_.nomevoy - .15, 'libro', lento(fija([-150, 84, -190], [-246, 26, 180], 36, A8), fija([-154, 82, -172], [-246, 28, 180], 35, A8)), { nombre: 'no me voy hasta que salga' });
  toma(M_.piensa, 'libro', lento(fija([-176, 46, -30], [-176, 45, 160], 25, A8), fija([-178, 44, -26], [-174, 40, 160], 24, A8)), { nombre: 'la punta de un ala' });
  toma(M_.abre, 'libro', lento(fija([-160, 236, -520], [-150, 50, 210], 38, { apertura: .12 }), fija([-160, 226, -480], [-150, 48, 210], 37, { apertura: .12 })), { nombre: 'todos se vuelven' });
  toma(M_.abre + PA1_CERCA, 'libro', lento(fija([X + 4, 196, -196], [X + 1, 28, Z + 30], 28, { apertura: .2 }), fija([X + 6, 202, -184], [X + 1, 28, Z + 30], 27.4, { apertura: .2 })), { nombre: 'pliegue a pliegue' });
  toma(M_.abre + PA1_NADIE, 'libro', lento(fija([146, 88, -286], [22, 62, 120], 36, { foco: 290, apertura: .55 }), fija([136, 88, -286], [16, 62, 120], 36, { foco: 290, apertura: .55 })), { nombre: 'nadie mira' });
  toma(M_.hoja - .35, 'libro', lento(fija([X, 250, -112], [X, 4, Z - 12], 29, { apertura: 0 }), fija([X, 262, -108], [X, 4, Z - 14], 29, { apertura: 0 })), { nombre: 'una hoja cuadrada' });
  toma(M_.pordentro - .1, 'libro', lento(fija([-150, 92, -262], [-150, 100, 180], 36, A8), fija([-150, 92, -240], [-150, 98, 180], 36, A8)), { nombre: 'qué hay por dentro' });
  toma(M_.vuelta - .05, 'libro', t => { const u = en01(t, M_.vuelta + .3, M_.vuelta + PA1_VUELTA[1]); return fija([X + 104, 90, lerp(-62, -78, u)], [X + 34, lerp(34, 48, u), Z + 62], 38, { apertura: .3 }); }, { nombre: 'la coge por una esquina' });
  toma(M_.vuelta + PA1_VUELTA[1], 'libro', t => { const u = en01(t, M_.vuelta + PA1_VUELTA[1], M_.lee); return fija([X + 6, lerp(210, 224, u), lerp(-196, -186, u)], [X, 26, Z + 44], 37, { apertura: .1 }); }, { nombre: 'le da la vuelta' });
  toma(M_.lee, 'libro', lento(fija([-144, 96, -196], [-150, 50, 180], 36, A8), fija([-146, 94, -180], [-150, 50, 180], 36, A8)), { nombre: 'tarda en leerlo' });
  insToma(M_.pone, 'instrucciones', { hasta: M_.calla, u: t => claves(t, [[M_.pone, 0], [M_.pasouno - .5, .35], [M_.pasouno + .5, .8], [M_.calla, 1]]) });
  toma(M_.calla, 'libro', lento(fija([-112, 72, -62], [-150, -7, 120], 34, A8), fija([-116, 70, -48], [-150, -9, 120], 33, A8)), { nombre: '¿lo llevaba puesto?' });
  toma(M_.todoelrato - .1, 'libro', lento(fija([-172, 84, -186], [-152, 28, 180], 36, A8), fija([-170, 84, -174], [-152, 28, 180], 36, A8)), { nombre: 'todo el rato' });
  toma(M_.puntos - .1, 'libro', t => { const u = en01(t, M_.nollore - .5, M_.nollore + .4); return fija([X + 6, lerp(150, 176, u), lerp(-30, -58, u)], [X + 4, 4, lerp(Z - 15, Z - 26, u)], 32, { apertura: .1 }); }, { nombre: 'dos gotas' });
  toma(M_.nollore + 1.7, 'pa1hoja', t => { const u = en01(t, M_.nollore + 1.7, M_.END - .5); return fija([X, lerp(262, 306, u), lerp(Z - 90, Z - 4.5, u)], [X, 4, lerp(Z - 22, Z, u)], 34, { apertura: 0 }); }, { nombre: 'no llore, que se moja' });
}
/* el último plano de cada escena va en un escenario aparte, el mismo libro parado en su último instante: así, si lo siguiente entra disolviendo, lo que se deshace sigue siendo lo de antes */
const pa1Fin = (id, nombre, fin, f) => { const T_ = t => Math.min(t, fin - .02); return escena(id, { nombre, monta: p => ESCENAS.libro.monta(p), luz: t => LUCES[4](T_(t)), vivo(t, D) { D.pon(tapaFondo(), {}); D.pon(hojaQuieta(), {}); D.pon(sueloDe(4), {}); D.pon(fondoDe(4), {}); f(T_(t), D); } }); };
pa1Fin('pa1hoja', 'el libro (la hoja)', SKPA1.END, pa1Escena);

/* =====================================================================
   AL SOL
   ===================================================================== */
const PA1_C = { z: 190, hoja: -118, ski: 62 };
/* el sol está PINTADO en la página, detrás de los dos, y es de donde sale la luz: un foco delante del papel, con sus sombras hacia la cámara. El sol de la escena se queda en un relleno suave y sin sombra. Mientras hablan, baja */
const pa1Sol = t => { const u = lin01(t, SKSOL.A, SKSOL.END); return { u, x: -40, y: lerp(352, 296, u) }; };
const pa1Luz0 = LUCES[4];
LUCES[4] = t => { if (t < SKSOL.A || t >= SKSOL.END) return pa1Luz0(t); const { u } = pa1Sol(t); return { sol: { az: 222, el: 34, col: mixc([255, 206, 176], [240, 176, 176], u), k: lerp(.62, .5, u), sombra: false }, cielo: { arriba: mixc([176, 160, 206], [146, 134, 194], u), horizonte: mixc([246, 194, 176], [232, 166, 164], u), suelo: mixc([206, 156, 150], [178, 132, 150], u), k: 1, nubes: 0, estrellas: 0 }, ambiente: lerp(.6, .54, u), haz: 0, niebla: { k: .04, col: mixc([240, 178, 158], [196, 138, 166], u) } }; };
/* el cielo, en la página: acuarela del atardecer sobre el blanco. Se transparenta y brilla un poco */
const pa1Acuarela = (w, h, f) => { const c = mk(w, h), g = c.getContext('2d'), I = g.createImageData(w, h), d = I.data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = f(x / w, y / h, x, y), i = (y * w + x) * 4; d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255 * clamp(q[3]); } g.putImageData(I, 0, 0); return c; };
const pa1Rampa = (K, v) => { let i = 0; while (i < K.length - 2 && v > K[i + 1][0]) i++; return mixc(K[i][1], K[i + 1][1], clamp((v - K[i][0]) / (K[i + 1][0] - K[i][0]))); };
const pa1Cielo = unaVez(() => { const K = [[0, [134, 122, 184]], [.24, [178, 140, 190]], [.46, [232, 158, 168]], [.66, [250, 184, 144]], [.84, [255, 214, 150]], [1, [255, 232, 184]]]; const c = pa1Acuarela(264, 166, (u, v, x, y) => { const o = N2(x * .03 + 4, y * .06) * .5 + N2(x * .09, y * .16 + 9) * .22, w = clamp(v + o * .16 - .04 + (u - .5) * -.05), sol = Math.exp(-(((u - .47) / .3) ** 2 + ((v - .62) / .3) ** 2)); let q = pa1Rampa(K, Math.floor(w * 26) / 26); const nb = clamp((N2(x * .022 + 40, y * .11 + 3) - .18) * 3.2) * clamp(1 - Math.abs(v - .42) * 2.4); q = mixc(q, v < .42 ? [214, 160, 190] : [255, 206, 176], nb * .7); q = mixc(q, [255, 240, 200], sol * .85); const bo = Math.min(u, 1 - u) * 1.6, ar = Math.min(v, 1) * 1.1; return [...q, clamp(Math.min(bo, ar, .2) / .2 + (hsh(x >> 1, y >> 1) - .5) * .12) * .86]; });
  return pieza(p => p.pinta({ mat: material({ c, w: 1320, h: 830 }, { alfa: 'mezcla', op: .8, rug: 1, brillo: 0, sombra: false, repite: false, emite: [255, 255, 255], emiteK: .2 }) }, g => g.quad([[-660, 830, 758.6], [660, 830, 758.6], [660, 0, 758.6], [-660, 0, 758.6]], [0, 0, -1], [[0, 0], [1320, 0], [1320, 830], [0, 830]]))); });
/* el sol: un disco de papel con tres cercos de acuarela */
const pa1Disco = unaVez(() => { const n = 132, c = pa1Acuarela(n, n, (u, v, x, y) => { const r = Math.hypot(u - .5, v - .5) * 2 + (hsh(x >> 1, y >> 1) - .5) * .02 + N2(x * .06, y * .06) * .02, k = r < .38 ? 0 : r < .56 ? 1 : r < .77 ? 2 : 3; return [...[[255, 250, 226], [255, 226, 160], [255, 206, 146], [255, 196, 150]][k], r > 1 ? 0 : [1, .5, .3, .16][k]]; }); return pieza(p => p.pinta({ mat: material({ c, w: 460, h: 460 }, { alfa: 'mezcla', op: 1, rug: 1, brillo: 0, sombra: false, repite: false, color: [90, 80, 70], emite: [255, 240, 214], emiteK: 1.15 }) }, g => g.quad([[-230, 230, 0], [230, 230, 0], [230, -230, 0], [-230, -230, 0]], [0, 0, -1], [[0, 0], [460, 0], [460, 460], [0, 460]]))); });
const pa1Charco = unaVez(() => { const c = pa1Acuarela(264, 166, (u, v, x, y) => { const o = N2(x * .05, y * .05) * .3, k = clamp(1.05 - u * 1.1 + o * .5); return [...mixc([176, 138, 190], [255, 202, 128], k), clamp(.2 + .42 * Math.abs(k - .35) + o * .2) * clamp(Math.min(u, 1 - u, v, 1 - v) * 14)]; }); return pieza(p => p.pinta({ mat: material({ c, w: 1320, h: 830 }, { alfa: 'mezcla', op: .62, rug: 1, brillo: 0, sombra: false, repite: false }) }, g => g.quad([[-660, .35, 760], [660, .35, 760], [660, .35, -70], [-660, .35, -70]], [0, 1, 0], [[0, 0], [1320, 0], [1320, 830], [0, 830]]))); });
/* en el plano medio, SKI es el muñeco articulado, colgado de las mismas pinzas: así puede levantar el brazo derecho y mirárselo. Se balancea igual que D.viaTendido (sopla 3,6, fase 2,1) */
function pa1Colgado(t, D, [x, y, z]) {
  const S = SKSOL, f = t * 1.45 + 2.1, u = viaMordida.L().filter(a => a <= t).pop() ?? -9, al = 3.6 * (Math.sin(f) * .8 + Math.sin(f * 1.7 + 1) * .3) + Math.sin((t - u) * 11) * 5 * Math.exp(-2.2 * (t - u)), A = 156, s = Math.sin(al * RAD), c = Math.cos(al * RAD);
  const k = en01(t, S.mira, S.mira + .9) * (1 - en01(t, S.acienE - .9, S.acienE + .5)), R0 = [-30, 52, -7], R1 = [-55, 104, -15], v = t - S.acien - 1.1, n = Math.floor(v / .24), mD = v3.mez(R0, R1, k), gira = p => { const X = p[0], Y = p[1] - A; return [X * c - Y * s, A + X * s + Y * c, p[2]]; };
  D.viaMuneco({ en: [x + s * A, y - A * c, z], fijo: true, pD: 0, pI: 0, ladea: al, mD: v3.mas(gira(mD), [-s * A, (c - 1) * A, 0]), dD: v3.uni(v3.mez([-.12, -.98, -.1], [.16, 1, -.2], k)), gD: k < .5 ? 'suelta' : v > 0 && n < 8 ? ['dedo3', 'abierta', 'dedo2', 'abierta', 'dedo1', 'abierta', 'dedo0', 'abierta'][n] : 'abierta', poloD: [-.9, -.5, -.2], mI: v3.mas(gira([29, 52, -7]), [-s * A, (c - 1) * A, 0]), dI: [.1, -.98, -.1], gI: 'suelta', cara: { anim: 'viaSinBrazos', i: (t * .31) % 1 < .05 ? 3 : bocaC('ski', t) ? 1 : k > .3 ? 2 : 5 } });
  for (const q of [-1, 1]) D.pon(lamina(viaPinza(), { grosor: 2.4 }), { en: [x + q * 15 * c, y - 3 + q * 15 * s, z - 3.4], alabeo: al - q * 9 });
}
function pa1AlSol(t, D) {
  const S = SKSOL, so = pa1Sol(t); blaAbanico(D, 1); D.pon(pa1Cielo(), {}); D.pon(pa1Disco(), { en: [so.x, so.y, 757.4] }); D.pon(pa1Charco(), {});
  D.luz({ en: [so.x, so.y + 230, 712], col: [255, 186, 112], k: lerp(58, 50, so.u), radio: 2600, dir: [0, -.8, -1], cono: 70, sombra: true });
  const C = blaCuerda(t, D, { z: PA1_C.z, carga: [PA1_C.hoja - 31, PA1_C.hoja + 31, PA1_C.ski], pinzas: false, viento: 1.25 });
  /* cada uno a su ritmo */
  const raf = Math.exp(-(((t - S.otracara - 2.4) / 1.1) ** 2)); D.dobColgada({ en: C.punto(PA1_C.hoja), esquina: 'der', brisa: .75, fase: .4, vuelo: -16 * raf });
  if (entre(t, S.mitad - .1, S.delcuento - .2)) pa1Colgado(t, D, C.punto(PA1_C.ski)); else D.viaTendido({ en: C.punto(PA1_C.ski), sopla: 3.6, fase: 2.1 });
  D.viaBrusca({ pos: t > S.rato ? 'muerdeCapa' : t > S.dosdias ? 'mira' : 'tumbada', en: [PA1_C.ski + viaPieza(t, 'quieto', { vista: 'frente' }).caja[0] - 61, C.z + 8] });
  D.particulas({ tipo: 'polvo', x: [-560, 460], y: [6, 420], z: [-60, 640], n: 260, tam: [.9, 2.6], a: .85, col: [255, 214, 140], luz: false, brillo: 1.5, viento: .35, cae: 3 });
  /* los que esperan */
  D.viaPliego({ en: [262, 128], giro: 38, tapa: .1 + .04 * Math.sin(t * .8), ojos: 'cierra' }); D.viaPelusa({ en: [214, 84], tam: 1, mira: -1, sopla: Math.sin(t * 1.3) * .7 });
}
actua(SKSOL.A, SKSOL.END, pa1AlSol);
pa1Fin('pa1cuerda', 'el libro (la cuerda)', SKSOL.END, pa1AlSol);
const PA1_GEN = { ojo: [-22, 104, -344], mira: [-6, 242, 500], fov: 58, apertura: 0 };
{ const S = SKSOL, P = { flor: .55, umbral: .8, vin: .42, sat: 1.14, cont: .12 };
  toma(S.A, 'libro', t => { const u = en01(t, S.A + 1, S.A + 6.2), H_ = { ojo: [-118, 132, -88], mira: [-118, 128, 190], fov: 34 }; return { ojo: v3.mez(H_.ojo, PA1_GEN.ojo, u), mira: v3.mez(H_.mira, PA1_GEN.mira, u), fov: lerp(H_.fov, PA1_GEN.fov, u), apertura: 0 }; }, { nombre: 'la cuerda de tender', entra: 'disolver', dur: 1.3, post: P });
  toma(S.rato, 'libro', t => { const u = lin01(t, S.rato, S.mitad); return { ojo: [lerp(-604, -572, u), lerp(78, 86, u), lerp(-116, -122, u)], mira: [-250, lerp(148, 144, u), 250], fov: 46, apertura: .12, foco: 420 }; }, { nombre: 'un rato (Ganga hace de palo)', post: P });
  toma(S.mitad - .1, 'libro', t => { const u = lin01(t, S.mitad, S.delcuento); return { ojo: [lerp(-64, -54, u), 116, lerp(-234, -218, u)], mira: [-24, 96, 190], fov: 32, apertura: .25 }; }, { nombre: 'los dos colgados', post: P });
  toma(S.delcuento - .2, 'libro', { ...PA1_GEN }, { nombre: 'la mitad del cuento', post: P });
  toma(S.segasta - .15, 'libro', t => { const u = lin01(t, S.segasta, S.otracara); return { ojo: [lerp(-186, -178, u), 118, lerp(-56, -44, u)], mira: [-124, 113, 190], fov: 34, apertura: .5 }; }, { nombre: '¿que la hoja se gasta?', post: P });
  toma(S.otracara - .15, 'pa1cuerda', t => { const u = en01(t, S.muerde, S.END); return { ojo: [lerp(-18, -24, u), lerp(100, 106, u), lerp(-352, -384, u)], mira: PA1_GEN.mira, fov: 58, apertura: 0 }; }, { nombre: 'el plano se queda', post: P });
}
/* ---------- lo que se oye y lo que se estrena ---------- */
{ const M_ = SKPA1, S = SKSOL, B_ = viaMordida.L();
  Object.assign(TMK, { pa1: { golpe: M_.golpe + .42, sienta: M_.sienta + .9, ala: M_.piensa + 1.35, pliegues: PA1_PLI.map(q => M_.abre + q[1] - .04), hoja: M_.hoja + .1, vuelta: [M_.vuelta + PA1_VUELTA[0], M_.vuelta + PA1_VUELTA[2]] }, sol: { cruje: [.6, 4.4, 8.1, 12.4, 14.9, 22, 27.6, 33.4, 38.2, 43.4, 47].map(a => S.A + a), muerde: S.muerde + .5, masca: B_.flatMap(a => [a + .9, a + 1.5]).filter(a => a < S.END - .3).sort((a, b) => a - b) } }); }
const PA1_ESTRENO = [SKPA1.golpe + .5, SKPA1.abrirla + 1, SKPA1.abre + .8, SKPA1.abre + 4, SKPA1.vuelta + 1.2, SKPA1.pone + .1, SKPA1.nollore + 1.2, SKSOL.A + .4, SKSOL.A + 6, SKSOL.muerde + .5];

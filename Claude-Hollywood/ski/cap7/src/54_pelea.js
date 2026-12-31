/* =====================================================================
   SKI · capítulo 7 «La Compañía Gris» · 54_pelea.js (prefijo pl7 / PL7_, sufijo SK) · segunda vuelta
   LOS GOLPES DE LA PELEA DE LA PASARELA: las animaciones propias de cada golpe, el parón del impacto y la estrella.
   · animaciones nuevas de los trasgos (en las tablas del elenco): salta (los cuatro a la vez, por encima de la voltereta), mazoCorre (a la carga con
     el mazo en alto), mazoTope (el mazo parado contra Ganga: tiembla), palo (mira el mango cortado), vuela (por el aire, dando vueltas),
     mazoSuelta (ve que SKI vuelve)
   · del ogro: carga (los brazos arriba, a punto de caer), atonta (la olla hasta los hombros: se tambalea)
   · pl7TiempoSK(t, golpes)  el parón: en cada impacto el tiempo de las figuras se para .09 s y lo recupera en .22 s (función de t)
   · pl7EstrellaSK(t, t0, x, h, z, k)  la estrella del impacto, en píxeles, encima de todo
   · pl7CabezaMazoSK(put_, t, t0, x, h, z)  la cabeza del mazo, que sale volando
   ===================================================================== */
const PL7_TRASGO_SK = {
  salta: [{ dy: 4, patas: [[-5, -3], [5, -3]], bn: [-9, -17, -12, -13], bf: [10, -17, 13, -13], expr0: 'esfuerzo' }, { patas: [[-6, -9], [6, -10]], bn: [-10, -24, -13, -31], bf: [11, -24, 14, -31], expr0: 'alegre', boca: 1 },
    { patas: [[-7, -10], [6, -8]], bn: [-10, -25, -14, -30], bf: [11, -25, 15, -30], expr0: 'alegre', boca: 1, oreja: 1 }, { dy: 3, patas: [[-5, -3], [5, -3]], bn: [-9, -18, -12, -15], bf: [10, -18, 13, -15], expr0: 'alegre', boca: 1 }],
  mazoCorre: [0, 1, 2, 3, 4, 5].map(i => ({ fase: i / 6, lean: 2, dy: [0, -2, -1, 0, -2, -1][i], item: 'mazo', bn: [-6, -25, -6, -33], bf: [-1, -26, -2, -33], expr0: 'enfado', boca: 1 })),
  mazoTope: [0, 1].map(i => ({ item: 'mazo', bn: [3, -22, 9, -23 + i], bf: [6, -22, 11, -22 + i], lean: 2, dx: i, expr0: 'esfuerzo', boca: i, patas: [[-7, -3], [3, -3]] })),
  palo: [{ item: 'palo', bn: [2, -18, 7, -17], bf: [6, -17, 9, -15], expr0: 'miedo' }, { item: 'palo', bn: [2, -18, 7, -18], bf: [6, -17, 9, -16], expr0: 'miedo', oreja: 1 }, { item: 'palo', bn: [2, -18, 7, -17], bf: [6, -17, 9, -15], expr0: 'parpadeo' }],
  vuela: [0, 1, 2, 3].map(i => ({ gira: i, expr0: 'miedo', boca: 1, arma: false })),
  mazoSuelta: [{ item: 'mazo', bn: [2, -16, 7, -11], bf: [5, -16, 9, -10], expr0: 'miedo', lean: -1 }, { item: 'mazo', bn: [2, -16, 7, -11], bf: [5, -16, 9, -10], expr0: 'miedo', lean: -2, oreja: 1, dx: -1 }] };
const PL7_T_SK = { salta: .11, mazoCorre: .07, mazoTope: .05, palo: .45, vuela: .07, mazoSuelta: .12 };
const PL7_OGRO_SK = {
  carga: [0, 1].map(i => ({ bn: [-22, -60, -10, -82 - i * 2], bf: [32, -62, 24, -84 - i * 2], expr0: 'enfado', boca: 1, dy: -1 - i })),
  atonta: [0, 1, 2, 3].map(i => ({ olla: 1, dy: [3, 2, 1, 2][i], dx: [2, 0, -2, 0][i], bn: [-24, -36, -32, -30 - (i % 2) * 4], bf: [32, -36, 42, -30 - (i % 2) * 4], boca: 1 })) };
for (const id in REP_ANIM_SK) if (/^cia(T|R)\d$/.test(id)) { Object.assign(REP_ANIM_SK[id], PL7_TRASGO_SK); Object.assign(REP_ANIM_T_SK[id], PL7_T_SK); REP_UNA_SK[id] = [...(REP_UNA_SK[id] || []), 'salta']; }
Object.assign(REP_ANIM_SK.ciaOgro, PL7_OGRO_SK); Object.assign(REP_ANIM_T_SK.ciaOgro, { carga: .12, atonta: .1 });
/* el parón */
function pl7TiempoSK(t, golpes) { for (const a of golpes) { if (t >= a && t < a + .09) return a + .012; if (t >= a + .09 && t < a + .31) return lerp(a + .012, a + .31, (t - a - .09) / .22); } return t; }
/* la estrella: ocho puntas de bloques que se abren y se apagan */
function pl7EstrellaSK(t, t0, x, h, z, k = 1, col = '#fff2b8') { const a = t - t0; if (a < 0 || a > .32 || z - CAM.z < 15) return; const p = toPx(PJ(x, -h, z)), c = Math.max(2, Math.round(PS(z) * U * 3.4 * k)), n = a < .07 ? 1 : a < .15 ? 2 : 3;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const B = (i, j, w = 1, q = 1) => ctx.fillRect(Math.round(p[0] / c + i - w / 2) * c, Math.round(p[1] / c + j - q / 2) * c, w * c, q * c);
  ctx.globalAlpha = a > .22 ? clamp((.32 - a) / .1) : 1;
  const pinta = () => { if (n === 1) { B(0, 0, 7, 7); B(0, 0, 13, 3); B(0, 0, 3, 13); for (const s of [-1, 1]) for (const q of [-1, 1]) B(s * 4, q * 4, 3, 3); }
    else { const r = n === 2 ? 7 : 10; for (let i = 0; i < 8; i++) { const g = i * Math.PI / 4 + .2, R = i % 2 ? r * .8 : r, w = n === 2 ? 3 : 2; B(Math.cos(g) * R, Math.sin(g) * R, w, w); if (n === 2) B(Math.cos(g) * R * .6, Math.sin(g) * R * .6, 2, 2); } } };
  ctx.fillStyle = 'rgba(40,14,8,.8)'; ctx.translate(c, c); pinta(); ctx.translate(-c, -c); ctx.fillStyle = n === 1 ? '#ffffff' : col; pinta(); ctx.restore(); T0(); }
/* la cabeza del mazo cortado: una parábola, cuartos de vuelta */
function pl7CabezaMazoSK(put_, t, t0, x, h, z) { const a = t - t0; if (a < 0 || a > 1.3) return; const X = x + 150 * a, Y = h + 330 * a - 420 * a * a; if (Y < -60) return;
  put_(z, () => { if (z - CAM.z < 15) return; const p = toPx(PJ(X, -Y, z)), c = Math.max(1, Math.round(CIA_CM_SK * PS(z) * U)), v = Math.floor(a / .06) % 2; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const R = (i, j, w, q, s) => { ctx.fillStyle = s; const [ii, jj, ww, qq] = v ? [j, i, q, w] : [i, j, w, q]; ctx.fillRect(Math.round(p[0] / c + ii) * c, Math.round(p[1] / c + jj) * c, ww * c, qq * c); };
    R(-8, -5, 16, 10, '#160c0a'); R(-7, -4, 14, 8, '#8a5a34'); R(-7, -4, 14, 2, '#c08a56'); R(-7, 2, 14, 2, '#5c3a22'); R(-4, -4, 1, 8, '#3a3a44'); R(3, -4, 1, 8, '#3a3a44'); ctx.restore(); T0(); }); }

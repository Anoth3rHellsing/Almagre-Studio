/* =====================================================================
   ¡A LA PLAYA! · LA LLEGADA (10:00, el paseo y las toallas) Y LOS GAGS DE LA MAÑANA
   ===================================================================== */
/* dónde se queda cada uno (después de que caigan las toallas) */
const SITIO = { prospero: [260, 1060], clemencia: [380, 1090], pipa: [520, 1010], bruno: [660, 1100], teoHot: [-540, 1200], teo: [-540, 1200], valeria: [-420, 1215], tito: [120, 960], lina: [-260, 1340],
  ferminCrema: [1080, 960], evaristoSol: [-1240, 1240], rosauraSol: [-1120, 1270], pitucaSol: [-1010, 1230], severino: [700, 1250] };
/* las toallas que caen donde caen: [x, z, color 1, color 2, giro] */
const TOALLAS = [[300, 1110, [240, 120, 150], [255, 240, 230], .3], [560, 1050, [90, 170, 230], [255, 255, 255], -.5], [-720, 1150, [250, 200, 70], [240, 120, 60], .9], [-1150, 1270, [160, 120, 220], [250, 246, 240], -.2],
  [130, 990, [110, 200, 140], [255, 250, 220], 1.3], [-260, 1380, [236, 92, 124], [252, 214, 80], .1], [660, 1140, [250, 160, 90], [255, 255, 255], -1.1], [1060, 1000, [120, 190, 230], [255, 236, 200], .6]];
const toallaCae = (i, t) => clamp((t - (LLE.TOALLAS[0] + i * .6)) / .9);
/* una toalla que vuela por el aire (aleteo) antes de caer */
function toallaVuela(t, x, y, z, c1, c2, r) { const s = PS(z), p = PJ(x, -y, z), f = Math.sin(t * 9 + x) * .4; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(r + f * .3); for (let k = 0; k < 5; k++) { ctx.fillStyle = cssc(k % 2 ? c2 : c1); ctx.fillRect(-45 * s + k * 18 * s, -10 * s * (1 + f * (k - 2) * .2), 18 * s, 20 * s * Math.abs(.4 + f)); } ctx.restore(); }
function toallas(put_, t, u = 1) { TOALLAS.forEach(([x, z, c1, c2, r], i) => { const k = u === true ? 1 : toallaCae(i, t); if (k <= 0) return; if (k < 1) put_(z, () => toallaVuela(t, x + (1 - k) * 200, (1 - k) * 260, z, c1, c2, r)); else put_(z + 60, () => toalla(x, z, c1, c2, { rot: r })); }); }
/* el montón de bultos de los Copete (encima de Próspero) */
function bultos(x, y, z) { const s = PS(z), p = PJ(x, -y, z); for (const [dx, dy, w, h, c] of [[-26, 0, 52, 22, 'rgb(240,120,150)'], [-20, 22, 40, 18, 'rgb(90,170,230)'], [-30, 40, 30, 24, 'rgb(250,200,70)'], [2, 40, 26, 30, 'rgb(110,200,140)'], [-12, 70, 30, 14, 'rgb(250,246,236)']]) { ctx.fillStyle = c; ctx.fillRect(p[0] + dx * s, p[1] - (dy + h) * s, w * s, h * s); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = Math.max(.6, s * .6); ctx.strokeRect(p[0] + dx * s, p[1] - (dy + h) * s, w * s, h * s); } pelota(0, x + 14, y + 84, z, .9); }
/* ---------- LA LLEGADA ---------- */
const DESF = [['prospero', 0, { sash: false }], ['clemencia', 1, {}], ['pipa', 2, { happy: true }], ['bruno', 3, { happy: true }], ['teo', 4.4, {}], ['valeria', 5.2, { happy: true }], ['ferminCrema', 6.8, { worry: true }], ['evaristoSol', 8.4, {}], ['rosauraSol', 9.2, {}], ['pitucaSol', 10, {}], ['tito', 11.4, { fill: 'todo', happy: true }]];
function desfX(i, t) { return lerp(-1500, 1700, seg(t, LLE.DESF[0], LLE.DESF[1] + 2)) - i * 175; }
function sceneLlegada(t) {
  const deck = cEnc(lerp(-900, 420, seg(t, ...LLE.DESF)), 290, 2.3, -95, 120, 40, -150), num = cEnc(-120, 700, 2.2, -70, 60, 440, -140), towels = cEnc(0, 1100, .8, -40, 130, 440, -260), mega = cEnc(300, 1010, 1.9, -110, 70, 440, -150), crowd = cEnc(220, 1080, 1.0, -70, 100, 440, -170), beige = cEnc(-120, 700, 3.0, -80, 40, 440, -130);
  SOL.on = 0; const T = t;
  camSet(T < LLE.DESF[1] ? deck : T < 60.0 ? num : T < 67.0 ? towels : T < 71.6 ? beige : T < 74.6 ? num : T < LLE.MEGA[0] ? push(beige, 1.06) : T < 85.0 ? mega : T < 88.0 ? crowd : T < 91.4 ? cEnc(SITIO.severino[0], SITIO.severino[1], 2.4, -50, 50, 440, -140) : T < 94.4 ? mega : T < 97.4 ? push(beige, 1.04) : T < 100.0 ? cEnc(SITIO.pipa[0], SITIO.pipa[1], 2.6, -40, 40, 440, -130) : crowd);
  fill('#bfe0f0');
  drawPlaya(t, { ren: 1, sunset: 0, umbrellas: true,
    items: put_ => {
      put_(CARRO.z, () => cartDraw(t, CARRO.x, CARRO.z, {}));
      if (t < LLE.DESF[1] + 2) {
        for (const [id, i, f] of DESF) { const x = desfX(i, t), z = 290 + (i % 2) * 34; vecino(put_, t, id, { ...f, ...andar(t + i * .13) }, x, z, { y: 40,
            after: () => { if (id === 'prospero') bultos(x - 4, 40 + ALTO.prospero * .82, z - 2); if (id === 'ferminCrema') sombrilla(t, x + 10, z + 2, { k: 1.25, col: ['rgb(120,190,230)', 'rgb(250,248,240)'] }); if (id === 'valeria') nevera(x - 70, z + 1); } }); }
      } else {
        /* Beige y sus números; luego la gente en sus toallas */
        toallas(put_, t);
        const at = (id, f = {}, o = {}) => { const [x, z] = SITIO[id]; vecino(put_, t, id, f, x, z, o); };
        if (t > 60) { at('teo', { happy: true }); at('valeria', { happy: !win(t, 62.4, 64.6), wide: win(t, 62.4, 64.6) }, { flip: true }); at('clemencia', { happy: true }); at('pipa', { happy: true }); at('bruno', { happy: true }); at('tito', { fill: 'todo', happy: true }); at('evaristoSol', {}); at('rosauraSol', {}, { flip: true }); at('pitucaSol', { laugh: true }); at('ferminCrema', { worry: true }, { after: () => sombrilla(t, SITIO.ferminCrema[0] + 10, SITIO.ferminCrema[1] + 2, { k: 1.25, col: ['rgb(120,190,230)', 'rgb(250,248,240)'] }) }); at('severino', { happy: true });
          const onCooler = t > LLE.MEGA[0]; at('prospero', { happy: true, wide: win(t, 85, 86) }, { y: onCooler ? 52 : 0, after: () => { if (onCooler) megafono(SITIO.prospero[0] + 34, 52 + 54, SITIO.prospero[1] - 4); } });
          if (onCooler) put_(SITIO.prospero[1] + 4, () => nevera(SITIO.prospero[0], SITIO.prospero[1] + 4)); }
        const bz = 700, passer = t < 60 ? [['clemencia', lerp(-700, 300, seg(t, 56, 58.6))], ['teo', lerp(-900, 200, seg(t, 58, 61))]] : [];
        for (const [id, x] of passer) vecino(put_, t, id, { ...andar(t), happy: true }, x, bz + 40, {});
        vecino(put_, t, 'beige', { party: true, happy: win(t, 56, 60) || win(t, 74, 78), wide: win(t, 94.8, 97), point: win(t, 57, 58.4) || win(t, 59.6, 61) }, -130, bz, { after: () => { /* el rollo de números */ const p = PJ(-90, -60, bz - 4), s = PS(bz); ctx.fillStyle = 'rgb(250,90,90)'; ctx.beginPath(); ctx.arc(p[0], p[1], 7 * s, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgb(250,246,236)'; ctx.fillRect(p[0], p[1] - 4 * s, 14 * s, 8 * s); } });
      }
      /* el Barón, secador público del paseo, de fondo */
      if (CAM.z < 240) put_(300, () => baronDraw(t, 1500, 60, 300, { happy: true, blink: blinkAt(t, 31) }, {}));
    } });
  postFx(t, { tone: [255, 250, 236], vig: .4 });
  fadeTo('#fff', (1 - seg(t, LLE.A, LLE.A + .6)) * .9); if (t > LLE.END - .5) fadeTo('#000', seg(t, LLE.END - .5, LLE.END));
}
/* ---------- LOS GAGS DE LA MAÑANA ---------- */
/* la gaviota: baja en picado sobre Bruno, coge el bocadillo y se va */
function gaviotaPos(t) { const [bx, bz] = SITIO.bruno, a = GAG.GAV[0], m = 117.7, b = GAG.GAV[1];
  if (t < m) { const u = seg(t, a, m); return { x: lerp(bx + 700, bx + 26, u), y: lerp(700, 44, u * u), z: bz - 4, fly: 2, bread: false, flip: true }; }
  const u = seg(t, m, b + 3); return { x: lerp(bx + 26, bx - 1500, u), y: lerp(44, 900, Math.sqrt(u)), z: bz - 4 + u * 400, fly: Math.floor(t * 8) % 2 ? 1 : 2, bread: true, flip: true }; }
function sceneGags(t) {
  const teo = cEnc(SITIO.teo[0] + 60, SITIO.teo[1], 2.5, -60, 50, 440, -140), bruno = cEnc(SITIO.bruno[0] + 80, SITIO.bruno[1], 1.6, -120, 90, 440, -170), fer = cEnc(SITIO.ferminCrema[0], SITIO.ferminCrema[1], 2.3, -120, 30, 440, -150),
    beige = cEnc(-60, 900, 2.0, -40, 60, 440, -160), umbs = cEnc(150, 1100, .85, -60, 120, 440, -230), pipa = cEnc(SITIO.pipa[0] - 260, 960, 2.0, -60, 50, 440, -140), run = cEnc(lerp(SITIO.ferminCrema[0], -200, seg(t, 151, 157)), 960, 1.4, -60, 70, 440, -150);
  SOL.on = 0;
  camSet(t < 114.0 ? (t < 107.4 ? teo : push(teo, 1.1)) : t < 126.0 ? bruno : t < 136.0 ? push(fer, 1 + seg(t, 126, 136) * .1) : t < GAG.FILA[0] ? beige : t < 144.0 ? umbs : t < 150.4 ? (t < 146.8 ? pipa : beige) : t < 158.0 ? run : cEnc(CARRO.x, CARRO.z, 2.2, -100, 50, 440, -140));
  fill('#bfe0f0');
  const hot = seg(t, 102, 107), egg = seg(t, GAG.HUEVO, GAG.HUEVO + .6), fila = sm(seg(t, ...GAG.FILA)), raf = seg(t, ...GAG.RAFAGA);
  const UMBF = [[-700, 1000, 0], [400, 1220, 1], [1500, 900, 2], [-1300, 1300, 3], [2300, 1200, 0], [-2400, 1000, 1]];
  drawPlaya(t, { ren: 1, sunset: .05, umbrellas: false,
    items: put_ => {
      put_(CARRO.z, () => cartDraw(t, CARRO.x, CARRO.z, { melt: seg(t, 120, 160) * .4 }));
      toallas(put_, t, true);
      /* las sombrillas de la playa: Beige las pone en fila recta */
      UMBF.forEach(([x, z, c], i) => { const zz = lerp(z, 1150, fila), xx = lerp(x, -2600 + i * 900, fila); put_(zz, () => bill(PYX.umb[c], xx, 0, zz)); });
      const at = (id, f = {}, o = {}) => { const [x, z] = SITIO[id]; vecino(put_, t, id, f, x, z, o); };
      /* Teo se calienta y Valeria le fríe un huevo */
      at(t < 103 ? 'teo' : 'teoHot', { happy: t < 104, sweat: hot > .5, wide: win(t, GAG.HUEVO, GAG.HUEVO + 2.6) }, { after: () => { huevo(SITIO.teo[0] + 6, ALTO.teo * .78, SITIO.teo[1] - 2, egg); } });
      at('valeria', { happy: true, wink: win(t, 109, 111) }, { flip: true });
      put_(SITIO.teo[1] + 30, () => nevera(SITIO.teo[0] - 110, SITIO.teo[1] + 30));
      /* Bruno y su bocadillo; Pipa y Tito; Lina juega a las palas con su paraguas */
      const G = gaviotaPos(t), robado = t > 117.7;
      at('bruno', { happy: t < 117.6, wide: win(t, 117.6, 122), sad: t > 122 }, { flip: true, after: () => { if (!robado) bocadilloW(SITIO.bruno[0] - 12, 40, SITIO.bruno[1] - 6); } });
      if (win(t, GAG.GAV[0], GAG.GAV[1] + 3)) put_(G.z, () => { pxDraw('gaviota', { fly: G.fly, bread: G.bread }, G.x, G.y, G.z, { flip: G.flip }); });
      at('pipa', { happy: !win(t, 117.6, 121), wide: win(t, 117.6, 121) }); at('prospero', { happy: true }); at('clemencia', { happy: true, wide: win(t, 117.6, 119.6) }, { flip: true });
      const ball = (t * .9) % 2, bu = ball < 1 ? ball : 2 - ball; at('lina', { happy: true }, { after: () => { paraguas(SITIO.lina[0] + 26, 0, SITIO.lina[1] - 4); pelota(t, lerp(SITIO.lina[0] + 50, SITIO.lina[0] + 420, bu), 40 + Math.sin(bu * PI) * 120, SITIO.lina[1], .8); } });
      vecino(put_, t, 'tito', { happy: true }, SITIO.lina[0] + 460, SITIO.lina[1], { flip: true });
      at('evaristoSol', {}); at('rosauraSol', {}, { flip: true }); at('pitucaSol', { laugh: true }); at('severino', { happy: true });
      /* Fermín: se ablanda bajo la sombrilla; la ráfaga se la lleva y él corre detrás hasta el carrito */
      const [fx, fz] = SITIO.ferminCrema, fu = seg(t, 151.4, 156.8), runX = t < 151.4 ? fx : lerp(fx, CARRO.x + 140, fu), runZ = t < 151.4 ? fz : lerp(fz, CARRO.z + 20, fu);
      put_(fz + 3, () => sombrilla(t, fx + 10, fz + 2, { k: 1.25, col: ['rgb(120,190,230)', 'rgb(250,248,240)'], fly: raf > 0 ? { u: raf, dx: -1600, dy: 420 } : null }));
      put_(runZ, () => { const soft = seg(t, 120, 136), w = .08 * soft * Math.sin(t * 22), f = { worry: true, melt: soft > .5, wide: t > 150.6 && t < 157, mouthO: win(t, 151.6, 154), happy: t > 157.6, blink: blinkAt(t, 41), ...(win(t, 151.4, 156.8) ? andar(t, .14) : {}) };
        pxShadow('ferminCrema', runX, runZ, 0); flanSquish('ferminCrema', f, runX, 0, runZ, 1 + w + soft * .06, 1 - w - soft * .05, { flip: t > 151.4 }); posMark('ferminCrema', runX, 0, runZ, 60); });
      /* Beige: se tumba dos segundos, se levanta y ordena las sombrillas */
      const tumb = win(t, ...GAG.TUMBA);
      put_(900, () => toalla(-60, 900, [250, 246, 236], [214, 200, 170], { rot: 0 }));
      vecino(put_, t, 'beige', { party: true, wide: win(t, 147.2, 150.6), point: win(t, ...GAG.FILA), happy: win(t, 143.6, 146.6), ...(win(t, 139, 139.6) ? andar(t) : {}) }, -60, 900, { rot: tumb ? -PI / 2 : 0, flip: true });
    },
    fx: () => { if (hot > .3 && t < 116) { const p = toPx(PJ(SITIO.teo[0] + 6, -ALTO.teo * .9, SITIO.teo[1])); steamPuffs(t, p[0], p[1], 30 * U * PS(SITIO.teo[1]), clamp((hot - .3) * 1.5), { n: 14, rise: 2 }); } } });
  postFx(t, { tone: [255, 248, 230], vig: .4 });
  bigWord('¡CHSSS!', t, GAG.HUEVO + .1, GAG.HUEVO + 1.6, '#ffd24a', { y: .2, size: 64 });
  bigWord('¡FIUUU!', t, GAG.RAFAGA[0] + .2, GAG.RAFAGA[0] + 1.6, '#bfe8ff', { y: .2, size: 58 });
  fadeTo('#000', 1 - seg(t, GAG.A, GAG.A + .5)); if (t > GAG.END - .6) fadeTo('#fff', seg(t, GAG.END - .6, GAG.END) * .8);
}

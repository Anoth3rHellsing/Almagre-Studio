/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · ESCENA 1 «PELIGRO MÁXIMO» (director DC1) · prefijo est, sufijo SK
   sceneEstanqueSK (SKEST, 16,8–98,9 s)
   EL ESTANQUE DEL PARQUE DE ALMAGRE AL AMANECER (estanqueCR, el de «Dr. No Consta»): la bruma, el arco del fondo, Ramiro flotando dormido
     y recostado, con la fedora calada sobre la cara (como lo encontró la Copia en su película), y los tres patitos en fila detrás de él.
     Chof, chof, chof: SKI, la cabra y el cofre caen del cielo. Pliego sale a flote como una barca; Brusca nada; SKI sale con un nenúfar en la
     cabeza. «¿Peligro?» «Máximo.» Desenvaina y gira; lo que ve (los sauces, un banco, los patitos: «¿Pío?»). «Delante.» Y delante está el
     pato: un ojo por debajo del ala del sombrero. Plano y contraplano (a la altura del pato, SKI enorme; a la altura de SKI, el pato abajo).
     En «Lagos.» Ramiro se incorpora en el agua. El cuac, la traducción de Grímr pegada debajo (cuacCR) en un plano ancho con las cabezas
     bajas, para que el subtítulo no tape a nadie; mientras Grímr traduce, los patitos se cambian de madre y se van detrás de Brusca. SKI sale
     por su pie (la número catorce); el nenúfar se le cae; Ramiro se cala el sombrero y vuelve a dormirse (no se ha movido en toda la escena);
     Pliego escupe agua en la orilla.
   LA PLAZA MAYOR (plazaCR, la de «Panorama para mordisquear»), a las diez: Teo Cazorla (el cazo de cobre) barre su puerta, una tetera
     cruza con prisa, Carmen en su puesto de flores; todos saludan. Por la plaza van entrando vecinos que se arriman a mirar al raro, y en «Aquí
     el raro eres tú» el plano es a su altura: un corro de vecinos pequeños y redondos, y en medio SKI, negro, largo y chorreando. Doña Paz le
     pone una torrija en la mano (a la altura de Paz, SKI cortado por la cintura; a la altura de SKI, Paz abajo del todo). Mira la torrija,
     mira a Paz, mira alrededor; «¿Dónde está la trampa?»; se la come y le gusta. Brusca se come un clavel del puesto; Carmen, los ojos como
     platos; los patitos, detrás de la cabra.
   EL PRIMER CUADRO casa con el iris de la cabecera (45_intro.js dibuja esta escena por debajo con t < SKEST.A): con t < SKEST.A todo se pinta
     como en SKEST.A (el plano general), pero el agua, la bruma y la respiración de Ramiro siguen vivas.
   Lo de otros: 20_prestamos.js (estanqueCR, plazaCR, ramiroCR, vecinoCR, patitosCR, torrijaCR, camCR) · 21_ski_cruce.js (skiCR, skcBruscaCR,
     skcPliegoCR, skcFlotaYCR, skcSaleYCR; cuacCR lo llama 99_pelicula.js) · 05_base.js (skiEstadoSK: mojado y nenúfar). Con guarda donde
     la pieza es de otro. Los instantes para la música: estTiemposSK() (al final).
   ===================================================================== */
const estTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function estPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = argumentos de cEnc ([x, z, ps, yc, sy, cz, cy]), o una función (t, P) que los da; con un empuje lento hasta el corte */
function estCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? cEnc(...c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* la línea de DLG de `who` que se está diciendo (con su cola) · si se está escribiendo · cuánto brilla Grímr (0…1) */
function estLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function estHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function estGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, estTSK(t, d.t - .1, d.t + .1) * (1 - estTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
/* un parpadeo de .12 s cada 3–5 s (s: la semilla) */
function estParpadeoSK(t, s = 0) { const per = 3.4 + hsh(s, 1) * 1.8, f = ((t + hsh(s, 2) * per) % per + per) % per; return f < .12; }
/* lo que anda cada uno en un segundo (cm), al paso de su animación */
function estVelSK(id, anim, def) { const d = typeof pasoSK === 'function' ? pasoSK(id, anim, 1) : 0; return d > 1 ? d : def; }

/* SKI con la continuidad del especial (skiCR mete skiEstadoSK: mojado y nenúfar), la cara de su línea y los ojos de Grímr encendidos mientras
   habla la máscara. Anota POS.ski y POS.grimr. */
function estSkiSK(put_, t, x, z, o = {}) { if (typeof skiCR !== 'function') return null; const q = { ...o };
  if (q.expr === undefined) { const d = estLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = skiCR(put_, t, x, z, q), g = o.sinGrimr ? 0 : estGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15 && (q.vista || 'tres4') !== 'espalda') { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z);
    put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, 36 * s), '255,170,70', .45 * pul); LGF(p[0], p[1], Math.max(6, 12 * s), '255,236,170', .45 * pul); }); }
  if (POS.ski !== undefined) POS.grimr = POS.ski; return R; }
/* una onomatopeya en letra pixel en un punto del mundo (x, alto, z), que sube un poco y se va */
function estOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 22)), z)), u = PS(z) * U;
  const px = Math.max(Math.max(2, Math.round(H / 180 * (o.k ?? 1))), Math.min(Math.round(H / 46 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(Math.max(p[1], 9 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const xx = -w / 2 + i * 6 * px, yy = -7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#1a1a22'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#f4efe2'); }
  ctx.restore(); T0(); }

/* =====================================================================
   1 · EL ESTANQUE
   Sitios (cm): Ramiro flota en (3200, 900) mirando a la izquierda (el de «Dr. No Consta»); el agua está a −6 y la orilla de acá en z ≈ 780.
   SKI cae en (3040, 880), a 1,6 m del pato, y sale mirando a la izquierda (de espaldas al pato); Brusca en (3125, 965), detrás, entre los
   dos; Pliego en (2955, 935). La orilla: SKI sale a (3000, 742), Brusca a (2870, 722), Pliego salta a (2925, 706). El banco del parque más
   cercano, en (2500, 700). Los patitos: en fila detrás de Ramiro (3330 + 44·i, 930); se van detrás de Brusca mientras Grímr traduce.
   ===================================================================== */
const EST_SK = { RAM: [3200, 900], SKI: [3118, 884], BRU: [2955, 1005], PLI: [2870, 925], SKI_O: [3060, 748], BRU_O: [2900, 735], PLI_O: [2800, 712], BANCO: [2500, 700],
  Y_DUERME: -24, Y_FLOTA: -16, ROT: .72, HONDO: 80,
  /* los instantes que no son marcas (todas las cuentas desde SKEST; los lee estTiemposSK) */
  get T() { if (this._T) return this._T; const S = SKEST; return this._T = { caida: .42, surgeB: S.chof2 + .75, surgeP: S.flota + .05, surgeS: S.sale, vuelve: S.pato + .75, cae: S.chof1 - .5,
    peek: S.pato - .25, incorpora: S.lagos - .45, duerme: S.orilla + 1.6, patitosVan: [S.catorce + 2.2, S.catorce + 8.2],
    sale: [S.orilla, S.nenufar - .15], bruSale: [S.orilla + .3, S.orilla + 2.6], pliSalta: [S.orilla + .55, S.orilla + 1.3], escupe: S.debe - .08 }; } };
/* Ramiro en el estanque: dormido recostado (la fedora sobre la cara) → asoma un ojo por debajo del ala (desde T.peek) → se incorpora (T.incorpora)
   y flota de pie, despierto → vuelve a recostarse y a calarse la fedora cuando SKI sale del agua (T.duerme). Devuelve la cabeza [x, y, z]. */
function estRamiroSK(put_, t, A) { const [rx, rz] = EST_SK.RAM, Q = EST_SK, T = Q.T, S = SKEST, W_ = A.enAgua(put_, rz), bob = Math.sin(t * 1.3) * 1.6;
  const tumba = t < T.incorpora ? 1 : t < T.duerme ? 1 - sm(estTSK(t, T.incorpora, T.incorpora + .5)) : sm(estTSK(t, T.duerme, T.duerme + .7));
  if (tumba > .02) { const peek = t >= T.peek && t < T.duerme + .35, y = lerp(Q.Y_FLOTA, Q.Y_DUERME, tumba) + bob, rot = Q.ROT * tumba * (peek ? lerp(1, .45, sm(estTSK(t, T.peek, T.peek + .4))) : 1);
    /* la fedora: calada hasta el pico (dormido); al asomarse, una celda arriba y el ojo de reojo; al volver a dormirse, se la vuelve a calar */
    const f = peek ? { p: 'float', coat: 1, hat: 1, eye: estParpadeoSK(t, 3) ? 's' : 'o', baja: 1, inclina: 1, reojo: 1 } : { p: 'float', coat: 1, hat: 1, eye: 's', baja: 2, inclina: 1 };
    W_(rz - .3, () => { if (rz - CAM.z < 15 || !ELENCO.ramiroMQ) return; const c = elencoCanvas('ramiroMQ', f), cell = pxCell('ramiroMQ', rz), [fx, fy] = pxFoot(rx, y, rz); pxBlit(c, fx, fy, cell, { rot, flip: true }); });
    POS.ramiro = pxFoot(rx, y + 22, rz)[1];
    /* las zetas, mientras duerme */
    if (!peek) put_(rz - 1, () => estZetasSK(t, rx + 4, y + 40, rz - 1));
    return [rx, y + 30, rz]; }
  const R = typeof ramiroCR === 'function' ? ramiroCR(W_, t, 'flota', rx, rz, { flip: true, eye: estParpadeoSK(t, 3) ? 's' : (estHablaSK('ramiro', t) ? 'f' : 'o'), f: { quack: estHablaSK('ramiro', t) && Math.floor(t * 9) % 2 === 0 } }) : null;
  POS.ramiro = pxFoot(rx, Q.Y_FLOTA + 26, rz)[1]; return R ? R.cabeza : [rx, 30, rz]; }
/* las zetas de quien duerme: tres «z» que suben y se borran (letra pixel, en el mundo) */
function estZetasSK(t, x, y, z) { if (z - CAM.z < 15 || typeof pxText !== 'function') return; const s = PS(z) * U, px = Math.max(1, Math.round(s * 1.6));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let k = 0; k < 3; k++) { const f = ((t * .55 + k / 3) % 1 + 1) % 1, p = toPx(PJ(x + f * 14 + Math.sin(f * 6 + k) * 3, -(y + f * 34), z)), q = Math.max(1, Math.round(px * (.7 + f * .6)));
    ctx.globalAlpha = .85 * Math.sin(f * Math.PI); pxText(ctx, 'z', Math.round(p[0]) + q, Math.round(p[1]) + q, q, 'rgba(40,44,60,.6)'); pxText(ctx, 'z', Math.round(p[0]), Math.round(p[1]), q, '#f6f2ea'); }
  ctx.restore(); T0(); }
/* EL CHOF: la columna de agua, la corona y las gotas de quien cae (k: el tamaño; SKI 1, la cabra .85, el cofre 1.15). En el mundo, en (x, z) */
function estChofSK(t, t0, x, z, k = 1, sem = 1) { const a = t - t0; if (a < 0 || a > 1.6 || z - CAM.z < 15) return; const s = PS(z) * U, c = Math.max(1, Math.round(s * 2.2));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* la columna: sube y se deshace */
  const hc = k * 150 * Math.sin(Math.PI * clamp(a / .55)) * (a < .55 ? 1 : 0), wc = k * 22 * (1 + a);
  if (hc > 2) { const b = toPx(PJ(x, 6, z)), top = toPx(PJ(x, -hc, z)), w = wc * s; const g = ctx.createLinearGradient(0, top[1], 0, b[1]); g.addColorStop(0, 'rgba(236,246,255,.15)'); g.addColorStop(.3, 'rgba(236,246,255,.8)'); g.addColorStop(1, 'rgba(190,220,240,.85)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(b[0] - w, b[1]); ctx.quadraticCurveTo(b[0] - w * .35, (b[1] + top[1]) / 2, b[0] - w * .15, top[1]); ctx.lineTo(b[0] + w * .15, top[1]); ctx.quadraticCurveTo(b[0] + w * .35, (b[1] + top[1]) / 2, b[0] + w, b[1]); ctx.closePath(); ctx.fill(); }
  /* la corona: un anillo blanco que se abre en la superficie */
  if (a < 1.1) { const r = k * (30 + a * 120), p = toPx(PJ(x, 6, z)), rx = r * s, ry = Math.max(2, rx * .22); ctx.globalAlpha = .8 * (1 - a / 1.1); ctx.strokeStyle = '#f2f8ff'; ctx.lineWidth = Math.max(1, c * (1.4 - a)); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1; }
  /* las gotas: en parábola, píxeles cuadrados */
  for (let i = 0; i < 34; i++) { const h = j => hsh(i + sem * 37, j), te = a - h(1) * .12; if (te < 0) continue; const vx = (h(2) - .5) * 260 * k, vy = (220 + h(3) * 300) * k, vz = (h(4) - .5) * 160, yy = vy * te - 490 * te * te; if (yy < -4) continue;
    const p = toPx(PJ(x + vx * te, -yy, z + vz * te)); ctx.fillStyle = h(5) < .5 ? '#f4faff' : 'rgb(170,210,236)'; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), c, c * (h(6) < .3 ? 2 : 1)); }
  ctx.restore(); T0(); }
/* lo que cae del cielo: una sombra que se agranda en el agua y una raya que baja (el cuerpo lo pinta quien cae) */
function estSombraCaeSK(t, t0, x, z, k = 1) { const a = t0 - t; if (a < 0 || a > .45 || z - CAM.z < 15) return; const p = toPx(PJ(x, 6, z)), s = PS(z) * U, r = k * (14 + (1 - a / .45) * 26) * s;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .35 * (1 - a / .45); ctx.fillStyle = 'rgb(30,40,56)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .24, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); T0(); }
/* burbujas que suben y revientan en la superficie (alguien debajo del agua) */
function estBurbujasSK(t, t0, t1, x, z) { if (t < t0 || t > t1 || z - CAM.z < 15) return; const s = PS(z) * U, c = Math.max(1, Math.round(s * 1.6));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 7; i++) { const per = .5 + hsh(i, 3) * .5, f = ((t - t0) / per + hsh(i, 4)) % 1, p = toPx(PJ(x + (hsh(i, 5) - .5) * 40, 6, z + (hsh(i, 6) - .5) * 20)), r = (2 + f * 4) * s;
    ctx.globalAlpha = .8 * (1 - f); ctx.strokeStyle = '#eef6ff'; ctx.lineWidth = c; ctx.beginPath(); ctx.ellipse(p[0], p[1], r, r * .45, 0, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore(); T0(); }
/* el destello de la hoja al desenvainar (una estrella de cuatro puntas en la punta de Ganga) */
function estDestelloSK(t, t0, P, z) { const a = t - t0; if (!P || a < 0 || a > .45 || z - CAM.z < 15) return; const p = toPx(PJ(P[0], -P[1], z)), s = PS(z) * U, r = (10 + 22 * Math.sin(Math.PI * a / .45)) * s;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.sin(Math.PI * a / .45); ctx.fillStyle = '#fffbe8';
  ctx.beginPath(); ctx.moveTo(p[0], p[1] - r); ctx.lineTo(p[0] + r * .16, p[1] - r * .16); ctx.lineTo(p[0] + r, p[1]); ctx.lineTo(p[0] + r * .16, p[1] + r * .16); ctx.lineTo(p[0], p[1] + r); ctx.lineTo(p[0] - r * .16, p[1] + r * .16); ctx.lineTo(p[0] - r, p[1]); ctx.lineTo(p[0] - r * .16, p[1] - r * .16); ctx.closePath(); ctx.fill();
  ctx.restore(); T0(); }
/* BRUSCA en el estanque: cae (chof2), sale nadando, mira; en la orilla sale andando y los patitos detrás. → { x, z, y, agua, anim, dir, t0 } */
function estBruscaSK(t) { const Q = EST_SK, T = Q.T, S = SKEST, [b0, b1] = T.bruSale;
  if (t < b0) return { x: Q.BRU[0], z: Q.BRU[1], agua: true, dir: -1, anim: 'nada' };
  const u = estTSK(t, b0, b1), x = lerp(Q.BRU[0], Q.BRU_O[0], sm(u)), z = lerp(Q.BRU[1], Q.BRU_O[1], u), sube = estTSK(z, 860, 785);
  if (u >= 1) return { x, z, y: 0, agua: false, dir: -1, anim: t < S.debe - .5 ? 'masticar' : 'mirar' };
  return { x, z, y: lerp(-91, 0, sm(sube)), agua: sube < 1, dir: -1, anim: 'andar', t0: b0 }; }
/* los patitos (i = 0, 1, 2): detrás de Ramiro → detrás de Brusca (en el agua) → en tierra, detrás de ella. → { x, z, agua, dir } */
function estPatitoSK(t, i) { const Q = EST_SK, T = Q.T; if (i === 2 && t < T.cae) return { x: 2926, z: 748, agua: false, dir: 1 }; const [v0, v1] = T.patitosVan, d = .45 + i * .35;
  const P0 = [3330 + i * 44 + Math.sin(t * .5 + i * .7) * 5, 930 + i * 6], P1 = [Q.BRU[0] + 96 + i * 30 + Math.sin(t * .6 + i) * 3, Q.BRU[1] + 4 + i * 2];
  if (t < T.bruSale[0] + d) { const u = sm(estTSK(t, v0 + i * .6, v1 + i * .6)); return { x: lerp(P0[0], P1[0], u), z: lerp(P0[1], P1[1], u), agua: true, dir: -1 }; }
  /* siguen a Brusca por donde ha ido, con retraso */
  const B = estBruscaSK(t - d), off = 70 + i * 28; return { x: B.x + off, z: B.z + 4 + i * 2, agua: B.z > 785, dir: -1, anda: !B.agua && t - d < T.bruSale[1] + .1 }; }
/* PLIEGO: cae (chof3), sale a flote de golpe como una barca, flota; salta a la orilla y escupe agua. */
function estPliegoSK(put_, t, A) { const Q = EST_SK, T = Q.T, S = SKEST, ag = A.agua, [p0, p1] = T.pliSalta;
  if (t < S.chof3) { const u = estTSK(t, S.chof3 - .4, S.chof3), v = estTSK(t, S.A - .4, S.pato1 - .1); if (u > 0) skcPliegoCR(put_, t, lerp(2790, Q.PLI[0], u), lerp(748, Q.PLI[1], u), { y: 4 * 70 * u * (1 - u) - 30 * u, anim: 'reposo', sombra: false, dir: 1 }); else skcPliegoCR(put_, t, lerp(2430, 2790, v), 748, { anim: v < 1 ? 'saltitos' : 'reposo', t0: S.A, dir: 1 }); return; }
  if (t < T.surgeP) return;
  if (t < p0) { const e = t - T.surgeP, y = ag - 9 - 26 * Math.exp(-e * 5) * Math.cos(e * 14);   /* sale de golpe y cabecea */
    skcPliegoCR(A.enAgua(put_, Q.PLI[1]), t, Q.PLI[0], Q.PLI[1], { superficie: ag, y, dir: 1, anim: estHablaSK('pliego', t) ? 'hablar' : 'flota' }); return; }
  if (t < p1) { const u = estTSK(t, p0, p1), x = lerp(Q.PLI[0], Q.PLI_O[0], u), z = lerp(Q.PLI[1], Q.PLI_O[1], u), y = lerp(ag - 9, 0, u) + 4 * u * (1 - u) * 70;
    skcPliegoCR(u < .3 ? A.enAgua(put_, z) : put_, t, x, z, { y, dir: -1, anim: 'saltitos', t0: p0, sombra: u > .6 }); return; }
  const esc = t >= T.escupe && t < T.escupe + .85;
  skcPliegoCR(put_, t, Q.PLI_O[0], Q.PLI_O[1], { dir: -1, anim: esc ? 'escupeAgua' : estHablaSK('pliego', t) ? 'hablar' : 'reposo', t0: esc ? T.escupe : 0 }); }
/* SKI en el estanque: cae, bucea (burbujas), sale con el nenúfar, desenvaina, gira, mira al pato; sale por su pie a la orilla */
function estSkiEstSK(put_, t, A, n) { const Q = EST_SK, T = Q.T, S = SKEST, ag = A.agua, [x0, z0] = Q.SKI, W_ = A.enAgua(put_, z0), yF = typeof skcFlotaYCR === 'function' ? skcFlotaYCR(ag) : ag - 76;
  const sinG = n === 'gen' || n === 'chofs' || n === 'dosAncho' || n === 'tres';
  if (t < S.chof1) { let q;
    if (t < S.pato1) { const u = estTSK(t, S.A - .2, S.pato1 - .1); q = { x: lerp(2700, 2960, u), z: 752, dir: 1, anim: u < 1 ? 'andar' : 'compara', t0: S.A }; }
    else if (t < S.atras) q = { x: t < S.pato3 ? 2960 : 3010, z: 752, dir: t < S.pato3 ? 1 : -1, anim: t > S.bajo + .5 ? 'miraAbajo' : 'compara', expr: t > S.bajo + .5 ? 'neutro' : undefined };
    else if (t < T.cae) { const u = estTSK(t, S.atras + .1, T.cae); q = { x: lerp(3010, 3062, u), z: lerp(752, 776, u), dir: -1, anim: u > 0 ? 'retrocede' : 'compara', espada: 'envainada', t0: S.atras, expr: u > .7 ? 'alarma' : 'sarcasmo' }; }
    else { const u = estTSK(t, T.cae, S.chof1); return estSkiSK(put_, t, lerp(3062, x0, u), lerp(776, z0, u), { anim: 'caeEspaldas', u: .1 + .45 * u, dir: -1, y: 60 * u * (1 - u) * 2 - 46 * u * u, sombra: false, expr: 'alarma', sinGrimr: true }); }
    const R = estSkiSK(put_, t, q.x, q.z, { ...q, sinGrimr: true }); if (R && q.anim === 'compara' && R.manoI) put_(q.z - 3, () => ruiFotoMundoCR(R.manoI[0] + q.dir * 4, R.manoI[1] + 7, q.z - 3, 1, .08 * q.dir)); return R; }
  if (t < T.surgeS) return null;
  const sale = t >= T.sale[0];
  if (!sale) { const e = t - T.surgeS, y = yF - Q.HONDO * (1 - sm(clamp(e / .7))) + (e < 1.2 ? 6 * Math.exp(-e * 4) * Math.sin(e * 12) : 0), esp = 'envainada';
    /* sale de espaldas al pato (mirando a la izquierda) y se da la vuelta despacio: lo tiene a un palmo */
    const R = estSkiSK(W_, t, x0, z0, { anim: 'flota', y, superficie: ag, dir: t < T.vuelve ? -1 : 1, espada: esp, expr: t >= T.vuelve && t < S.sombrero ? 'alarma' : undefined, sinGrimr: sinG });
    return R; }
  const [s0, s1] = T.sale, u = estTSK(t, s0, s1);
  if (u < 1) { const x = lerp(x0, Q.SKI_O[0], u), z = lerp(z0, Q.SKI_O[1], u), y = typeof skcSaleYCR === 'function' ? skcSaleYCR(u, Q.HONDO + 2) : lerp(yF, 0, u);
    return estSkiSK(A.enAgua(put_, z), t, x, z, { anim: 'saleAgua', u, y, dir: -1, sinGrimr: sinG }); }
  return estSkiSK(put_, t, Q.SKI_O[0], Q.SKI_O[1], { anim: 'reposo', dir: -1, sinGrimr: sinG, expr: t < S.nenufar + 1.2 && t > S.nenufar + .2 ? 'sarcasmo' : undefined }); }
function estEstanqueSK(t) { const S = SKEST, Q = EST_SK, T = Q.T, tc = Math.max(t, S.A);
  const [X, Z] = Q.SKI, C = {
    llega: tt => [lerp(2800, 2990, estTSK(tt, S.A, S.pato1)), 860, 1.9, -90, 60, 240, -120],
    pat1: [2700, 1020, 7, -14, -30, 700, -26], pat2: [2560, 1060, 7, -14, -30, 740, -26], pat3: [2926, 748, 9, -8, 40, 480, -22],
    alto: [3012, 752, 6.6, -112, 60, 380, -40], atras: [3020, 780, 3.0, -78, 70, 380, -70],
    chofs: tt => { const k = estTSK(tt, S.chof1 + .35, S.chof2 - .1), q = estTSK(tt, S.chof2 + .3, S.chof3 - .05), x = lerp(lerp(3096, 2965, sm(k)), 2880, sm(q)); return [x, 860, 3.3, -58, 80, 330, -84]; },
    agua: tt => [lerp(2905, 3075, sm(estTSK(tt, S.flota + .5, S.sale - .2))), 890, 3.9, -34, 110, 400, -70],
    ski: [X, Z, 6.4, -58, 80, 480, -70],
    mask: [X + 10, Z, 9.0, -70, 40, 620, -82],
    palmo: tt => [lerp(X - 10, X + 46, sm(estTSK(tt, S.pato, S.pato + .8))), 890, 5.6, -46, 60, 560, -40],
    skiL: [X + 14, Z, 7.0, -46, 185, 540, -52], ram2: [3192, 900, 13.5, -8, 190, 730, -20],
    pato: [3200, 900, 13, -8, 60, 700, -20],
    ram: [3200, 900, 11, -10, 118, 660, -24],
    dos: [3162, 890, 5.0, -44, 70, 480, -60],
    dosAncho: [3150, 900, 3.6, -36, 110, 440, -60],
    tres: tt => [lerp(3130, 3170, estTSK(tt, S.catorce + 2.4, S.todoeso)), 910, 2.9, -36, 130, 420, -60],
    orilla: [2980, 800, 2.3, -60, 90, 300, -100],
    pliego: [2820, 720, 4.6, -44, 80, 380, -70],
  };
  const P = estPlanoSK(tc, [[S.A, 'llega', 1.03], [S.pato1, 'pat1', 1.03], [S.pato2 - .05, 'pat2', 1.03], [S.pato3 - .05, 'pat3', 1.05], [S.bajo + .55, 'alto', 1.03], [S.atras + .05, 'atras', 1.02], [S.chof1 - .05, 'chofs', 1.04], [S.flota - .1, 'agua', 1.03], [S.sale - .05, 'ski', 1.04],
    [S.pato - .05, 'palmo', 1.03], [S.maximo - .1, 'mask', 1.05], [S.sombrero - .1, 'dos', 1.03], [S.poreso - .1, 'pato', 1.04], [S.lagos - .55, 'ram', 1.03],
    [S.quelagos - .1, 'ski', 1.03], [S.ramiro - .1, 'ram', 1.04], [S.ski - .1, 'dos', 1.02], [S.cuac - .15, 'ram', 1.05], [S.catorce + 1.5, 'skiL', 1.03], [S.catorce + 3.3, 'tres', 1.03], [S.catorce + 6.3, 'ram2', 1.04], [S.catorce + 8.1, 'skiL', 1.05],
    [S.todoeso - .1, 'ski', 1.03], [S.eficiente - .1, 'dos', 1.02], [S.orilla - .2, 'orilla', 1.02], [S.debe - .25, 'pliego', 1.04]]), n = P.n;
  camSet(estCamSK(tc, P, C)); fill('#a8b4bc');
  /* el amanecer avanza: la bruma se levanta y el sol sube un poco */
  const dia = estTSK(t, S.A, S.orilla + 4), ondas = [], [rx, rz] = Q.RAM;
  if (t < Q.T.incorpora + 2 || t > Q.T.duerme) { const k0 = Math.floor(t / 1.6) * 1.6; ondas.push({ x: rx, z: rz, t0: k0, k: .5 }); }
  ondas.push({ x: rx, z: rz, t0: Q.T.incorpora, k: 1.2 }, { x: rx, z: rz, t0: Q.T.duerme, k: .9 });
  S.chof1 && [[S.chof1, ...Q.SKI, 2.2], [S.chof2, ...Q.BRU, 1.9], [S.chof3, ...Q.PLI, 2.4]].forEach(([t0, x, z, k]) => { if (t >= t0) ondas.push({ x, z, t0, k }, { x, z, t0: t0 + .45, k: k * .7 }); });
  ondas.push({ x: Q.PLI[0], z: Q.PLI[1], t0: Q.T.surgeP, k: 1.3 }, { x: Q.SKI[0], z: Q.SKI[1], t0: Q.T.surgeS, k: 1.4 }, { x: Q.SKI[0], z: Q.SKI[1], t0: Q.T.vuelve, k: 1 });
  /* los patitos: mientras están en el agua, los nada el parque (con su recorte); «¿Pío?» abre el pico */
  const patos = [{ x: 2700, z: 1020, dir: 1, cuac: t > S.nulo1 + .1 && t < S.nulo1 + .5 }, { x: 2560, z: 1060, dir: 1, cuac: t > S.nulo2 + .1 && t < S.nulo2 + .5 }], tierra = [], pio = t > S.este3 + .3 && t < S.bajo;
  for (let i = 0; i < 3; i++) { const p = estPatitoSK(t, i); if (p.agua) patos.push({ x: p.x, z: p.z, dir: p.dir, cria: true, cuac: pio && Math.floor(t * 8 + i) % 2 === 0 }); else tierra.push([i, p]); }
  let A0 = null, RS = null, cab = null;
  const R = estanqueCR((put_, tt, A) => { A0 = A;
    cab = estRamiroSK(put_, t, A);
    RS = estSkiEstSK(put_, t, A, n);
    /* Brusca: cae, sale nadando, sale a la orilla */
    if (typeof skcBruscaCR === 'function') { if (t < S.chof2) { const u = estTSK(t, S.chof2 - .4, S.chof2), v = estTSK(t, S.A - .4, S.pato1 - .25); if (u > 0) skcBruscaCR(put_, t, lerp(2870, Q.BRU[0], u), lerp(756, Q.BRU[1], u), { y: 4 * 90 * u * (1 - u) - 60 * u, anim: 'andar', dir: 1, sombra: false }); else skcBruscaCR(put_, t, lerp(2540, 2870, v), 756, { anim: v < 1 ? 'andar' : 'mirar', dir: 1, t0: S.A }); }
      else if (t >= T.surgeB) { const b = estBruscaSK(t), e = t - T.surgeB;
        if (b.agua && b.anim === 'nada') skcBruscaCR(A.enAgua(put_, b.z), t, b.x, b.z, { superficie: A.agua, y: A.agua - 85 - 30 * Math.exp(-e * 6), dir: b.dir });
        else skcBruscaCR(b.agua ? A.enAgua(put_, b.z) : put_, t, b.x, b.z, { y: b.y, anim: b.anim, t0: b.t0 || 0, dir: b.dir, sombra: !b.agua }); } }
    estPliegoSK(put_, t, A);
    /* los patitos en tierra */
    for (const [i, p] of tierra) if (typeof patitosCR === 'function') patitosCR(put_, t, p.x, p.z, { n: 1, flip: p.dir < 0, anda: p.anda, noMark: i > 0, pio: (i === 2 && pio) || (t >= S.orilla + 1.2 && t < S.orilla + 1.6) });
    /* lo que cae: la sombra en el agua, el chof */
    [[S.chof1, Q.SKI, 90], [S.chof2, Q.BRU, 60], [S.chof3, Q.PLI, 110]].forEach(([t0, p, m]) => pelAguaCR(put_, t, t0, p[0], 0, p[1], { n: m, v: 540, dur: 1.5, alto: 1.15 }));
    put_(800, () => { [[S.chof1, ...Q.SKI, 1.9, 1], [S.chof2, ...Q.BRU, 1.5, 2], [S.chof3, ...Q.PLI, 2.1, 3]].forEach(([t0, x, z, k, s]) => { estSombraCaeSK(t, t0, x, z, k * .6); estChofSK(t, t0, x, z - 2, k, s); });
      estBurbujasSK(t, S.chof1 + .6, Q.T.surgeS + .1, ...Q.SKI); estBurbujasSK(t, S.chof2 + .3, Q.T.surgeB, Q.BRU[0], Q.BRU[1]); });
  }, t, { niebla: lerp(.26, .12, dia), amanece: lerp(1, .65, dia), patos, ondas });
  /* onomatopeyas: los tres chofs */
  [['¡CHOF!', S.chof1, Q.SKI, 1.2], ['¡CHOF!', S.chof2, Q.BRU, 1], ['¡CHOF!', S.chof3, Q.PLI, 1.3]].forEach(([s, t0, p, k]) => { if (n === 'chofs') estOnoSK(s, t, t0, p[0], 150 * k, p[1], { k, max: 1.4, dur: .7, rot: -.06 + hsh(t0, 1) * .12 }); });
  postFx(t, R.tono);
  /* los bocadillos: en los planos donde SKI va metido en el agua su cabeza queda alta; en el ancho, las cabezas bajas (el subtítulo del cuac va arriba) */
  if (n === 'dosAncho' || n === 'tres') { POS.ramiro = H * .72; POS.ski = POS.grimr = H * .72; }
  if (n === 'pato' || n === 'ram') POS.ski = POS.grimr = H * .8;
  /* la foto, delante de la cara, para comparar: el pato de verdad detrás */
  if (n === 'pat1' || n === 'pat2' || n === 'pat3') { const e = t - (n === 'pat1' ? S.pato1 : n === 'pat2' ? S.pato2 : S.pato3), v = sm(clamp(e / .35)); ruiFotoPantallaCR(t, W * (.27 + .008 * Math.sin(t * 1.7)), H * lerp(1.35, .68, v), H * .6, -.05 + .02 * Math.sin(t * 2.1)); POS.ski = POS.grimr = H * .8; }
}

/* =====================================================================
   2 · LA PLAZA MAYOR, a las diez
   Sitios (cm): la fuente en (0, 1000), el puesto de Carmen en (−770, 716) con Carmen en (−600, 690). SKI entra por la izquierda (z 650) y se
   para en (−430, 650) en SKPLAZA.para (su «¿Y la gente?»), mirando a la izquierda; Brusca anda detrás (−590, 612) con los patitos; Pliego a
   saltitos (−520, 600). Teo barre en (−150, 1150), delante de su puerta; la tetera cruza de izquierda a derecha por z 900; los vecinos
   curiosos (EST_PZ_SK.vecis) se van arrimando a SKI y en «raro» hacen corro. Doña Paz llega por la derecha hasta (−335, 640) y le da la
   torrija. Brusca se arrima al puesto (−690, 650) y se come un clavel.
   ===================================================================== */
const EST_PZ_SK = { para: [-430, 650], bru: [-600, 705], bruP: [-690, 642], pli: [-525, 690], teo: [-330, 1340], paz0: [-40, 628], paz: [-338, 640],
  /* los vecinos curiosos: [id, de [x, z], a [x, z] (el corro), cuándo llegan, mira (flip)] */
  vecis: [['rosa', [-1120, 900], [-560, 560], .0, false, [-900, 760]], ['ines', [260, 820], [-300, 560], .6, true, [-80, 760]], ['anselmo', [-900, 1180], [-470, 545], 1.2, false, [-1000, 900]], ['lucia', [520, 1100], [-360, 735], .3, true, [-160, 840]], ['nora', [-60, 1300], [-520, 740], .9, false, [-560, 860]]],
  get T() { if (this._T) return this._T; const S = SKEST, v = estVelSK('ski', 'andar', 95); return this._T = { v, ski0: S.plaza + .1, para: S.gente + .05, x0: EST_PZ_SK.para[0] - v * (S.gente + .05 - S.plaza - .1),
    tetera: [S.saludan - 1.6, S.saludan + 4.2], aparta: [S.torrija - 2.6, S.torrija - .6], corro: [S.monstruos, S.raro - .2], paz: [S.torrija - 2.0, S.torrija + .15], da: [S.torrija + .15, S.torrija + .75], mira: [S.mira, S.mira + 1.9],
    come: [S.come, S.come + 1.6], bruVa: [S.clavel - .9, S.clavel - .1], clavel: S.clavel - .05 }; } };
/* SKI en la plaza: anda hasta su sitio y se para; la torrija (la recibe, la mira, mira alrededor, se la come) */
function estPzSkiSK(t) { const Q = EST_PZ_SK, T = Q.T, S = SKEST, x = Math.min(Q.para[0], T.x0 + Math.max(0, t - T.ski0) * T.v);
  if (t < T.para) return { x, z: Q.para[1], dir: 1, anim: 'andar', t0: T.ski0 };
  const tor = t >= T.da[1], [m0, m1] = T.mira, [c0, c1] = T.come;
  let u = null; if (tor) u = t < m0 ? 0 : t < m1 ? .46 * estTSK(t, m0, m1) : t < c0 ? .46 : lerp(.46, 1, estTSK(t, c0, c1));
  const dir = t < S.torrija - .6 ? -1 : 1;   /* mira al corro (a la izquierda) hasta que llega Paz por la derecha */
  return { x: Q.para[0], z: Q.para[1], dir, anim: tor ? 'torrija' : 'reposo', u, expr: !tor && t > S.gente - .2 && t < S.raroE ? 'alarma' : u !== null && u >= .84 ? 'risa' : undefined }; }
/* la escoba de Teo: el palo desde la mano y el cepillo en el suelo, barriendo (ang: inclinación) */
function estEscobaSK(t, x, z, dir, barre = 1) { if (z - CAM.z < 15) return; const s = PS(z) * U, ang = (.42 + Math.sin(t * 7.5) * .22 * barre) * -dir, hx = x + dir * 20, hy = 44, L = 118;
  const top = toPx(PJ(hx, -hy, z - 1)), bx = hx + Math.sin(ang) * L * .62, b = toPx(PJ(bx, -2, z - 1)), tp = toPx(PJ(hx - Math.sin(ang) * L * .38, -(hy + Math.cos(ang) * L * .38), z - 1));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'butt'; ctx.strokeStyle = 'rgb(120,84,52)'; ctx.lineWidth = Math.max(1.5, 2.6 * s); ctx.beginPath(); ctx.moveTo(tp[0], tp[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  const w = 26 * s, h = 14 * s; ctx.fillStyle = 'rgb(206,168,96)'; ctx.beginPath(); ctx.moveTo(b[0] - w * .4, b[1] - h); ctx.lineTo(b[0] + w * .4, b[1] - h); ctx.lineTo(b[0] + w * .6, b[1] + 1); ctx.lineTo(b[0] - w * .6, b[1] + 1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgb(150,112,60)'; ctx.fillRect(Math.round(b[0] - w * .45), Math.round(b[1] - h), Math.round(w * .9), Math.max(1, Math.round(3 * s)));
  /* el polvo que levanta */ for (let k = 0; k < 5; k++) { const f = ((t * 1.7 + k / 5) % 1), p = toPx(PJ(bx + dir * (10 + f * 40) + (hsh(k, 2) - .5) * 20, -(f * 18), z - 1)); ctx.globalAlpha = .4 * (1 - f) * barre; ctx.fillStyle = 'rgb(210,196,170)'; ctx.fillRect(Math.round(p[0]), Math.round(p[1]), Math.max(1, Math.round(3 * s)), Math.max(1, Math.round(3 * s))); }
  ctx.restore(); T0(); }
/* un vecino que saluda: un saltito con la cara contenta (t0: cuándo saluda) */
function estSaludoSK(t, t0, s = 0) { const a = t - t0 - hsh(s, 1) * .35; if (a < 0 || a > 1.1) return { y: 0, f: {} }; return { y: 10 * Math.abs(Math.sin(a * Math.PI * 2.4)) * (1 - a / 1.1), f: { happy: true, legL: Math.floor(a * 8) % 2 } }; }
function estPlazaSK(t) { const S = SKEST, Q = EST_PZ_SK, T = Q.T, s = estPzSkiSK(t);
  const C = {
    pgen: [-260, 1000, .7, -300, 60, -700, -230],
    saludo: [-380, 900, 1.25, -110, 40, -150, -120],
    pski: tt => { const q = estPzSkiSK(tt); return [q.x + 60, 650, 3.0, -90, 50, 650 - 460, -110]; },
    pski2: [-440, 650, 4.6, -100, 30, 650 - 460, -112],
    raro: tt => [-430, 640, lerp(3.0, 3.25, estTSK(tt, S.raro, S.raroE)), -70, 235, 640 - 520, -18],
    puesto: [-470, 660, 2.6, -70, 70, 660 - 560, -100],
    pazBaja: [-380, 640, 5.2, -36, 60, 640 - 340, -38],
    skiAlto: [-420, 645, 5.4, -112, 110, 645 - 420, -125],
    mira: [-420, 650, 3.8, -100, 30, 650 - 470, -115],
    pmask: [-428, 650, 7.4, -128, 20, 650 - 330, -128],
    come: [-416, 650, 8.6, -116, 50, 650 - 330, -118],
    clavel: [Q.bruP[0] - 62, 670, 4.0, -66, 90, 670 - 420, -70],
  };
  const P = estPlanoSK(t, [[S.plaza, 'pgen', 1.04], [S.saludan, 'saludo', 1.03], [S.monstruos - .1, 'pski', 1.0], [S.gente - .1, 'pski2', 1.03], [S.raro - .1, 'raro', 1.0],
    [S.torrija - .25, 'puesto', 1.02], [S.huesos - .1, 'pazBaja', 1.03], [S.cuanto - .1, 'skiAlto', 1.03], [S.nada - .1, 'pazBaja', 1.03], [S.mira - .1, 'mira', 1.02],
    [S.trampa - .1, 'pmask', 1.05], [S.nomegusta - .1, 'mira', 1.03], [S.come - .1, 'come', 1.03], [S.clavel - .5, 'clavel', 1.03]]), n = P.n;
  camSet(estCamSK(t, P, C)); fill('#bcd');
  const sal = S.saludan, R = plazaCR((put_, tt, A) => {
    /* SKI */
    const RS = estSkiSK(put_, t, s.x, s.z, { anim: s.anim, t0: s.t0, u: s.u ?? undefined, dir: s.dir, expr: s.expr, torrija: true, sinGrimr: n === 'pgen' || n === 'saludo' || n === 'raro' || n === 'puesto' || n === 'clavel' });
    /* Brusca, con los patitos detrás; se arrima al puesto y se come un clavel */
    { const bx0 = s.x - 170, bAnda = t < T.para, [v0, v1] = T.bruVa, u = estTSK(t, v0, v1), cl = t >= T.clavel;
      const bx = bAnda ? bx0 : u > 0 ? lerp(Q.bru[0], Q.bruP[0], u) : Q.bru[0], bz = bAnda ? Q.bru[1] : lerp(Q.bru[1], Q.bruP[1], u);
      if (typeof skcBruscaCR === 'function') skcBruscaCR(put_, t, Math.min(bx, Q.bru[0]), bz, { anim: cl && t < T.clavel + 1.5 ? 'comeClavel' : bAnda || (u > 0 && u < 1) ? 'andar' : cl ? 'masticar' : 'mirar', t0: cl ? T.clavel : T.ski0, dir: bAnda || u > 0 ? (u > 0 && u < 1 ? -1 : bAnda ? 1 : -1) : 1, patitos: true, patitosOp: { anda: bAnda || (u > 0 && u < 1), flip: !bAnda && u > 0 } }); }
    /* Pliego, a saltitos detrás */
    { const px = t < T.para ? s.x - 95 : Q.pli[0], anda = t < T.para; if (typeof skcPliegoCR === 'function') skcPliegoCR(put_, t, Math.min(px, Q.pli[0]), Q.pli[1], { anim: anda ? 'saltitos' : estHablaSK('pliego', t) ? 'hablar' : 'reposo', t0: T.ski0, dir: anda ? 1 : -1 }); }
    if (typeof vecinoCR !== 'function') return;
    /* Carmen en su puesto (mira a la derecha, a SKI); con el clavel, los ojos como platos */
    { const g = estSaludoSK(t, sal, 1), f = t >= T.clavel + .3 ? { wide: true } : g.f; if (t >= T.clavel + .3 && t < T.clavel + .7) g.y = 10 * Math.sin((t - T.clavel - .3) / .4 * PI); const cv = t > T.clavel - .9; vecinoCR(put_, t, 'carmen', cv ? Q.bruP[0] - 176 : A.carmen[0], cv ? 648 : A.carmen[1], { flip: false, y: g.y, f }); }
    /* Teo Cazorla barre su puerta; para para saludar */
    { const g = estSaludoSK(t, sal, 2), barre = t > sal - .1 && t < sal + 1.3 ? 0 : 1, [tx, tz] = Q.teo; vecinoCR(put_, t, 'teo', tx, tz, { flip: true, y: g.y, f: g.f }); put_(tz - 1, () => estEscobaSK(t, tx, tz, -1, barre)); }
    /* la tetera, con prisa (anda deprisa de izquierda a derecha y saluda al pasar sin pararse) */
    { const [a0, a1] = T.tetera; if (t > a0 && t < a1) { const u = estTSK(t, a0, a1), g = estSaludoSK(t, sal, 3); vecinoCR(put_, t, 'tetera', lerp(-1000, 300, u), 800, { anda: true, y: g.y + Math.abs(Math.sin(t * 14)) * 3, f: g.f }); } }
    /* los vecinos curiosos: se arriman a SKI y hacen corro */
    const [c0, c1] = T.corro;
    Q.vecis.forEach(([id, de, a, dt, fl, fu], i) => { const u = sm(estTSK(t, c0 + dt, c1 + dt * .4)), w = sm(estTSK(t, T.aparta[0] + dt * .3, T.aparta[1] + dt * .3)), x = lerp(lerp(de[0], a[0], u), fu[0], w), z = lerp(lerp(de[1], a[1], u), fu[1], w), anda = (u > 0 && u < 1) || (w > 0 && w < 1), g = estSaludoSK(t, sal, 10 + i);
      const mira = t > S.gente && t < S.torrija + 6 ? { wide: t < S.raroE + .5 } : {};
      vecinoCR(put_, t, id, x, z, { anda, flip: w > 0 && w < 1 ? fu[0] < a[0] : anda ? a[0] < de[0] : (x > Q.para[0]), y: g.y, f: { ...g.f, ...mira } }); });
    /* Doña Paz: llega por la derecha con la torrija en la mano y se la pone a SKI en la suya */
    { const [p0, p1] = T.paz, u = estTSK(t, p0, p1); if (t > p0) { const x = lerp(Q.paz0[0], Q.paz[0], u), z = lerp(Q.paz0[1], Q.paz[1], u), anda = u < 1;
        vecinoCR(put_, t, 'paz', x, z, { anda, flip: true, f: t > S.nada && t < S.nadaE + 2 ? { happy: true } : t > S.come + .6 ? { happy: true } : {} });
        /* la torrija: en su mano hasta T.da[0]; de su mano a la de SKI; luego la pinta skiCR */
        const [d0, d1] = T.da; if (t < d1 && RS) { const v = estTSK(t, d0, d1), M = RS.manoI || [s.x + 20, 96, s.z], hx = x - 24, hy = 42 + (anda ? Math.abs(Math.sin(t * 9)) * 2 : 0);
          const tx = lerp(hx, M[0] + 2, sm(v)), ty = lerp(hy, M[1] - 3, sm(v)) + Math.sin(v * Math.PI) * 16, tz = lerp(z - 2, s.z - 2, v);
          put_(Math.min(tz, s.z - 2.2), () => torrijaCR(tx, ty, tz, { k: 1.3, t })); } } }
  }, t, { gente: .35 });
  /* el ¡ÑAM! del clavel */
  if (n === 'clavel') estOnoSK('ÑAM', t, T.clavel + .45, Q.bruP[0] - 70, 120, Q.bruP[1], { k: .8, max: 1, dur: .7 });
  postFx(t, R.tono);
  if (n === 'pazBaja') { POS.paz = H * .2; /* abajo: arriba le taparía la cara a SKI */ POS.ski = POS.grimr = H * .2; }
  if (n === 'skiAlto') { POS.ski = POS.grimr = H * .8; POS.paz = H * .9; }
  if (n === 'raro') POS.ski = POS.grimr = H * .78;
}
function sceneEstanqueSK(t) { T_TP = t; SHX = 0; SHY = 0;
  if (t < SKEST.plaza) estEstanqueSK(t); else estPlazaSK(t);
  POS.grimr = POS.grimr ?? POS.ski; }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA (CC, 65_musica.js: mcTiemposCR los lee con guarda; claves y formas de su informe)
   ===================================================================== */
function estTiemposSK() { const S = SKEST, T = EST_SK.T, P = EST_PZ_SK.T, r2 = x => Math.round(x * 100) / 100;
  return { SKEST: {
    chofs: [S.chof1, S.chof2, S.chof3], flota: r2(T.surgeP), sale: r2(T.surgeS), pato: r2(S.pato),
    cuac: r2(S.cuac + .05), orilla: [r2(T.sale[0] + .55), r2(T.sale[0] + 1.0), r2(T.sale[1] - .05), r2(T.bruSale[1] - .6), r2(T.bruSale[1] - .2)], nenufar: r2(S.nenufar + .55),
    pios: [r2(S.este3 + .3), r2(S.orilla + 1.2), r2(S.saludan + .5)], plaza: S.plaza, saludan: S.saludan, tetera: r2((P.tetera[0] + P.tetera[1]) / 2),
    torrija: r2(P.da[1]), come: [r2(P.come[0] + .29 * 1.6), r2(P.come[0] + .55 * 1.6)], clavel: r2(P.clavel + 3 * .14),
    /* los escobazos de Teo (integración): cada paso de la escoba por el centro (sin(t·7,5) = 0, como estEscobaSK) mientras barre: en el general y el
       saludo (plaza … saludan − 0,1) y otra vez desde saludan + 1,3, ya fuera de cuadro, unos segundos */
    barre: (() => { const o = [], w = Math.PI / 7.5; for (let k = Math.ceil((S.plaza + .3) / w); k * w < S.monstruos + 2.6; k++) { const t = k * w; if (t < S.saludan - .1 || t > S.saludan + 1.3) o.push(r2(t)); } return o; })() } }; }

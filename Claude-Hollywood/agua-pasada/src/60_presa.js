/* =====================================================================
   AGUA PASADA v2 · ACTO VI · LA PRESA (00:00) · el beat 'em up
   840  el Grifo gira la llave hacia ABRIR; los desagües echan agua al valle.
   FASE 1 · LAS GOTAS (846–902): saltan por el pretil; cada golpe parte una en dos (¡PLOC!). Dúplex fotocopia a Ramiro y las
        Copias entran a pelear; el Barón barre con aire caliente y evapora (¡PFFF!); Témpano congela las últimas (¡CRIC!) y Ramiro
        patea un cubito al vacío; las Copias se ablandan con la lluvia.
   FASE 2 · EL GRAN GRIFO (902–950): la barra del jefe; el chorro a presión que hay que saltar; tres golpes bajo el caño; la
        persecución hasta la llave; el chorro tira a Ramiro y queda colgado del pretil; Rosa tira de la palanca de emergencia y la
        regla del río sube; «CONTINUE? 9… 8…».
   FASE 3 · TODOS (950–975): la moneda de Tarifa (INSERT COIN · 8 JOIN!); el Barón sube a Ramiro; Caudal hace de escudo; Témpano
        congela el caño; Tarifa atasca la válvula con monedas; Botones mantiene PARAR; Lina le quita la palanca a Rosa.
   LA RUEDA (975–995): Ramiro empuja hacia CERRAR, solo; se suman los diez; «Medio cerrado, gotea» «Una vuelta más».
   995–1010: la barra se vacía, la última gota, el Grifo se oxida, para de llover; en el dique, Fermín tapa el último hueco.
   Escenario: drawCorona (24_presa.js). El paseo va de x −2450 a 2450, los luchadores en z 420…620.
   ===================================================================== */
const PZ2 = { Z: 520 };
/* ---------- las Gotas: un árbol de golpes ---------- */
const GOTAS0 = [[-1440, 520, 846.5, 854.0, 'ram'], [-1250, 460, 847.0, 856.0, 'ram'], [-1050, 560, 847.6, 858.2, 'ram'], [-900, 480, 848.2, 861.0, 'ram'],
  [-760, 540, 849.0, 874.0, 'c0'], [-620, 470, 849.6, 876.0, 'c1'], [-480, 560, 850.2, 878.0, 'ram'], [-300, 500, 851.0, 880.0, 'c2']];
const GOTA_CH = { 0: 868.0, 1: 869.5, 2: 871.0, 3: 872.5 };
const GOTA_FRZ = [[6, 0, 893.4, 896.2], [6, 1, 893.9, 0], [7, 0, 894.4, 0], [7, 1, 894.9, 0]];
function gotaArbol() { const out = []; GOTAS0.forEach(([x, z, t0, hit, by], i) => { const n = { x, z, t0, hit, by, k: 1, kids: [] }; out.push(n);
    for (const s of [0, 1]) { const c = { x: x + (s ? 70 : -70), z: z + (s ? 24 : -24), t0: hit, hit: s === 0 && GOTA_CH[i] ? GOTA_CH[i] : 0, by: 'c' + (i % 4), k: .78, kids: [], par: n, side: s ? 1 : -1 }; n.kids.push(c);
      const fz = GOTA_FRZ.find(([pi, si]) => pi === i && si === s); if (fz) { c.freeze = fz[2]; c.kick = fz[3]; }
      if (c.hit) for (const s2 of [0, 1]) c.kids.push({ x: c.x + (s2 ? 50 : -50), z: c.z + (s2 ? 16 : -16), t0: c.hit, hit: 0, k: .6, kids: [], par: c, side: s2 ? 1 : -1 }); } }); return out; }
const GOTAS = gotaArbol();
/* el Barón barre el paseo de izquierda a derecha entre 886 y 892: evapora lo que toca */
const BARON_X = t => lerp(-2400, 1200, seg(t, 886, 892));
const gotaEvap = n => n.freeze ? 0 : 886 + clamp((n.x + 2400) / 3600) * 6 + .05;
function gotaDraw(put_, t, n) { if (t < n.t0) return; if (n.hit && t >= n.hit + .12) { for (const c of n.kids) gotaDraw(put_, t, c); return; }
  const te = gotaEvap(n); if (te && t >= te) { put_(n.z, () => salpica(t, te, n.x, 30, n.z, n.k, true)); return; }
  /* posición: al nacer salta desde el pretil (o desde el padre que se partió) */ let x = n.x, y = 0, z = n.z, a = t - n.t0;
  if (!n.par) { const u = clamp(a / .6); x = n.x; z = lerp(PR.CZ + 20, n.z, u); y = Math.sin(u * PI) * 150 + (1 - u) * 110; }
  else { const u = clamp(a / .5); x = lerp(n.par.x, n.x, sm(u)); z = lerp(n.par.z, n.z, u); y = Math.sin(u * PI) * 70; }
  y += Math.abs(Math.sin(t * 5 + n.x)) * 6;
  /* congelada: cubito; pateada: vuela por encima del pretil */
  if (n.freeze && t >= n.freeze) { let cx = x, cy = 0, cz = z, rot = 0; if (n.kick && t >= n.kick) { const u = clamp((t - n.kick) / 1.2); cx = x + u * 300; cz = lerp(z, PR.CZ + 300, u); cy = Math.sin(u * PI) * 260 - u * u * 600; rot = u * 8; if (u >= 1) return; }
    luchador(put_, 'gotaHielo', {}, cx, cy, cz, { k: n.k, rot, noMark: true }); return; }
  const hitNow = n.hit && t >= n.hit - .15; luchador(put_, 'gota', { hit: hitNow, ph: Math.floor(t * 6 + n.x) % 2, angry: true }, x, y, z, { k: n.k * 1.05, sx: hitNow ? 1.3 : 1, sy: hitNow ? .7 : 1, flip: x > RAM_X(t), noMark: true });
  if (n.hit) put_(z - 1, () => { salpica(t, n.hit, x, 30, z, n.k); }); }
function gotaFx(t) { const walk = n => { if (n.hit && t >= n.hit && t < n.hit + .8) { ono('¡PLOC!', t, n.hit, n.x, 90, n.z, '#9fe4ff'); chispaGolpe(t, n.hit, n.x, 40, n.z); } const te = gotaEvap(n); if (te && n.k >= .7 && t >= te && t < te + .7 && !(n.hit && t >= n.hit)) ono('¡PFFF!', t, te, n.x, 80, n.z, '#ffd2a0', .6); if (n.freeze && t >= n.freeze && t < n.freeze + .7) ono('¡CRIC!', t, n.freeze, n.x, 90, n.z, '#d8f4ff'); n.kids.forEach(walk); }; GOTAS.forEach(walk); }
/* ---------- Ramiro: dónde está y qué hace ---------- */
const RAM_K = [[846, -2300], [852, -1900], [853.65, -1520], [855.65, -1330], [857.85, -1130], [860.65, -980], [866, -900], [872, -760], [877.65, -560], [884, -400], [892, -300], [895.9, -380], [902, -300]];
const RAM_X = t => { if (t < RAM_K[0][0]) return RAM_K[0][1]; for (let i = 0; i < RAM_K.length - 1; i++) { const [a, xa] = RAM_K[i], [b, xb] = RAM_K[i + 1]; if (t < b) return lerp(xa, xb, sm((t - a) / (b - a))); } return RAM_K[RAM_K.length - 1][1]; };
const RAM_HITS = [854.0, 856.0, 858.2, 861.0, 878.0];
/* ---------- las Copias de Dúplex ---------- */
const COPIAS = [[[866.6, -2100], [867.6, -1580], [873.6, -840], [876, -800]], [[867.0, -2100], [869.1, -1400], [875.6, -700], [878, -700]], [[867.4, -2100], [870.6, -1200], [879.6, -380], [882, -400]], [[867.8, -2100], [872.1, -1040], [880, -950]], [[868.2, -2100], [870, -1700], [880, -1600]]];
const COPIA_HITS = [[868.0, 874.0], [869.5, 876.0], [871.0, 880.0], [872.5], []];
function copiaX(L, t) { if (t < L[0][0]) return null; for (let i = 0; i < L.length - 1; i++) if (t < L[i + 1][0]) return lerp(L[i][1], L[i + 1][1], sm((t - L[i][0]) / (L[i + 1][0] - L[i][0]))); return L[L.length - 1][1]; }
/* ---------- el chorro del Grifo: un haz grueso que tiembla, de (x, y) hacia dir, largo len, ángulo ang ---------- */
function chorroGrifo(t, x, y, z, dir, len, ang, k = 1) { if (k < .02) return; const n = 14, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([x + dir * len * u * Math.cos(ang), -y + len * u * Math.sin(ang) + u * u * 60, z]); }
  ctx.save(); ctx.lineCap = 'round'; for (const [w, col] of [[70, `rgba(150,200,236,${.45 * k})`], [38, `rgba(220,240,252,${.8 * k})`], [12, `rgba(255,255,255,${.9 * k})`]]) { ctx.strokeStyle = col; ctx.beginPath(); pts.forEach((q, i) => { const p = PJ(q[0], q[1] + Math.sin(t * 30 + i) * 6, q[2]); ctx.lineWidth = Math.max(1, w * (1 + i / n * .8) * PS(z)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
  const e = PJ(...pts[n]); for (let j = 0; j < 14; j++) { const ph = (t * 3 + j / 14) % 1, r = (20 + ph * 80) * PS(z); ctx.fillStyle = `rgba(230,244,252,${.5 * (1 - ph) * k})`; ctx.beginPath(); ctx.arc(e[0] + (hsh(j, 2) - .5) * 120 * PS(z) * ph, e[1] - ph * 60 * PS(z), r, 0, TAU); ctx.fill(); } ctx.restore(); }
/* ---------- la barra del jefe: cuánta vida le queda al Grifo ---------- */
const JEFE_HITS = [[920.0, .08], [920.6, .08], [921.2, .09], [956.0, .07], [959.0, .1], [962.0, .07], [965.0, .07], [968.0, .06]];
function jefeVida(t) { let v = 1; for (const [tt, d] of JEFE_HITS) if (t >= tt) v -= d; if (t >= 988) v *= 1 - seg(t, 988, 995.6); return Math.max(0, v); }
function ramVida(t) { return t < 932.6 ? 1 - (t > 912.6 ? .15 : 0) - (t > 925 ? .2 : 0) : t < 953 ? Math.max(0, .65 - seg(t, 932.6, 934) * .65) : seg(t, 953, 955) * .8; }
/* el Grifo: dónde está, hacia dónde mira, qué hace */
const GRIFO_K = [[840, 200], [902, 260], [916, 260], [918.6, 160], [924, 160], [930, -40], [970.6, -40], [972.4, 620], [1010, 620]];
const GRIFO_X = t => { for (let i = 0; i < GRIFO_K.length - 1; i++) { const [a, xa] = GRIFO_K[i], [b, xb] = GRIFO_K[i + 1]; if (t < b) return lerp(xa, xb, sm((t - a) / (b - a))); } return GRIFO_K[GRIFO_K.length - 1][1]; };
/* la gente del equipo en la rueda (orden de llegada) */
const RUEDA2 = [['beige', -250, 640, 979.6], ['secamanos', 260, 650, 981.0], ['tempano', -330, 600, 982.4], ['tarifa', 330, 600, 983.8], ['duplex', -420, 660, 985.2], ['botones', 420, 660, 986.6], ['caudal', -170, 560, 988.0], ['lina', 180, 560, 989.4]];
function scenePresa(t) { T_ = t; SOL.on = 0; const fl = relampago(t, [842.0, 870.4, 906.2, 936.6, 960.4]), gx = GRIFO_X(t), rx = RAM_X(t), op = t < 990 ? seg(t, 841, 845) : 1 - seg(t, 990, 995), lvl = .55 + seg(t, 936, 940) * .25 - seg(t, 988, 996) * .5;
  /* el plano general desde el valle (840–846) */
  if (t < 846) { camSet(camKeys(t, [[840, cEnc(0, 2600, .34, -900, 120, -1300, -1200)], [846, cEnc(0, 2600, .5, -1100, 100, -200, -1400)]])); fill('#000'); drawPresaFuera(t, { gates: seg(t, 841.4, 845), flash: fl, wheel: -seg(t, 840.6, 843) * 3 }); lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 196, 236], vig: .6 }); fadeTo('#000', 1 - seg(t, 840, 841)); return; }
  /* la regla del río sube (937–940) y el dique al final (1001–1010) */
  if (win(t, 937, 940.4)) { camSet(cEnc(DQ.GAUGE.x, DQ.GAUGE.z, 3.0, -120, 30, 60, -140)); fill('#000'); drawDique(t, { dique: .9, high: lerp(60, 128, sm(seg(t, 937, 939.6))), flash: fl, items: () => {} }); postFx(t, { tone: [190, 200, 236], vig: .62 }); tint('255,40,30', .08 * (1 + Math.sin(t * 8)), 'screen'); return; }
  if (t > 1000.6) { camSet(plano(t, [[1000.6, cEnc(-1400, 480, 2.4, -150, 50, 120, -200)], [1004.6, cEnc(-1700, 440, 1.3, -140, 70, -300, -260)]])); fill('#000');
    drawDique(t, { dique: 1, high: 128 - seg(t, 1004, 1009) * 30, items: put_ => { dqGente(put_, t, 'fin'); vecino(put_, t, 'fermin', { happy: t > 1003.6, wet: true }, -1400, DQ.Z - 30, { y: 6 * DQ.K * 13 }); vecino(put_, t, 'prospero', { happy: true, wet: true }, -1100, 300, {}); } });
    if (t > 1006) bigWord('¡BIEN!', t, 1006, 1008.6, '#ffd84a', { y: .3, size: 60 }); postFx(t, { tone: [200, 206, 236], vig: .6 }); fadeTo('#000', 1 - seg(t, 1000.6, 1001.2)); if (t > PR2.END - 1.2) fadeTo('#000', seg(t, PR2.END - 1.2, PR2.END)); return; }
  /* la cámara: lateral siguiendo la pelea, con insertos */
  const lat = x => cEnc(x, PZ2.Z, 2.0, -90, 60, 140, -150), wide = cEnc(-400, 520, .6, -200, 80, -900, -300), hang = cEnc(600, PR.CZ, 4.6, -120, 30, 540, -126), rueda = cEnc(0, 600, 1.8, -170, 50, 160, -190), ruedaC = cEnc(0, 600, 4.2, -190, 30, 420, -190), caseta = cEnc(1950, 450, 2.2, -120, 50, 120, -160);
  const camFase1 = t2 => lat(clamp(RAM_X(t2) + 260, -1900, 600)), camFase2 = t2 => lat(clamp((RAM_X(t2) + gx) / 2, -1200, 400));
  let cam = plano(t, [[846, wide], [851, camFase1], [866, cEnc(-1900, 520, 2.2, -90, 50, 180, -140)], [868.6, camFase1], [886, t2 => lat(clamp(BARON_X(t2), -1900, 600))], [892, cEnc(-700, 540, 1.5, -100, 60, 40, -150)], [898, camFase1],
    [902, cEnc(gx, 560, 1.6, -260, 40, 0, -240)], [908, camFase2], [932, t2 => shake(camFase2(t2), t2, .4)], [934, hang], [940.4, hang], [950, cEnc(1900, 480, 2.8, -90, 40, 220, -140)], [952.6, hang], [955, camFase2],
    [956, cEnc(gx, 560, 1.4, -200, 50, 60, -200)], [962, caseta], [965, camFase2], [968, caseta], [971, rueda], [975, rueda], [990, ruedaC], [992.6, rueda], [995.4, wide]]);
  if (t >= 902 && t < 934) cam = shake(cam, t, .08 + seg(t, 924, 932) * .3);
  camSet(cam); fill('#000');
  const ramPos = () => { if (t < 902) return { x: rx, y: 0, z: PZ2.Z };
    if (t < 932.6) { const ram2 = t < 916 ? lerp(-500, -560, seg(t, 902, 916)) : t < 919.6 ? lerp(-560, gx - 200, sm(seg(t, 916, 919.6))) : t < 924 ? gx - 200 : lerp(gx - 200, gx - 420, sm(seg(t, 924, 930))), jump = [910.5, 912.5, 914.5].reduce((m, j) => Math.max(m, t > j - .1 && t < j + .7 ? Math.sin((t - j + .1) / .8 * PI) * 160 : 0), 0); return { x: ram2, y: jump, z: PZ2.Z }; }
    if (t < 934) { const u = seg(t, 932.6, 934); return { x: lerp(gx - 420, 600, u), y: Math.sin(u * PI) * 220, z: lerp(PZ2.Z, PR.CZ + 30, u), fly: u }; }
    if (t < 953) return { x: 600, y: 94 + Math.sin(t * 3) * 3, z: PR.CZ + 30, hang: true };
    if (t < 955) { const u = seg(t, 953, 955); return { x: lerp(600, 300, u), y: lerp(94, 0, u) + Math.sin(u * PI) * 200, z: lerp(PR.CZ + 30, PZ2.Z, u) }; }
    if (t < 975) return { x: 300 - seg(t, 970, 975) * 380, y: 0, z: PZ2.Z + seg(t, 970, 975) * 60 };
    return { x: -80, y: 0, z: 600 }; };
  const R = ramPos(), ramHit = RAM_HITS.find(h => t > h - .35 && t < h + .15), ram3 = [919.6, 920.2, 920.8].find(h => t > h - .2 && t < h + .3);
  drawCorona(t, { open: op, level: lvl, ice: t > 959 ? 1 : 0, wheel: t < 975 ? -op * 3 : seg(t, 988, 995.4) * TAU * 1.5 + (win(t, 976, 988) ? Math.sin(t * 40) * .02 : 0), wheelGlow: win(t, 975, 996) ? 1 : 0, flash: fl, rain: lluviaK(t), alarm: win(t, 936, 976), leds: t > 962 ? .3 + .7 * (Math.floor(t * 5) % 2) : 1,
    items: put_ => {
      /* las Gotas */ if (t < 902) GOTAS.forEach(n => gotaDraw(put_, t, n)); else if (t < 950) for (const n of GOTAS) for (const c of n.kids) if (c.freeze && !c.kick) luchador(put_, 'gotaHielo', {}, c.x, 0, c.z, { k: c.k, noMark: true });
      /* Ramiro */ if (R.hang) put_(PR.CZ + 6, () => { const s = PS(PR.CZ); pxDraw('ramiro', ramF(t, { wide: true }), R.x, R.y, R.z, {}); const u0 = (R.x - 160 + PR.WX) / (2 * PR.WX), u1 = (R.x + 160 + PR.WX) / (2 * PR.WX); vplane(PRX.wall, [R.x - 160, PR.CZ], [R.x + 160, PR.CZ], -110, 0, { u0, u1, n: 1 });
          for (const d of [-1, 1]) { const w = PJ(R.x + d * 26, -114, PR.CZ - 2); ctx.fillStyle = 'rgb(44,118,76)'; ctx.fillRect(w[0] - 7 * s, w[1] - 4 * s, 14 * s, 9 * s); } posMark('ramiro', R.x, R.y, R.z, 50); });
      else luchador(put_, 'ramiro', ramF(t, { angry: t > 851, kick: !!ramHit && RAM_HITS.indexOf(ramHit) % 2 === 1, chop: (!!ramHit && RAM_HITS.indexOf(ramHit) % 2 === 0) || !!ram3, wide: R.fly > 0, ...(t < 851 || (Math.abs(RAM_X(t + .05) - RAM_X(t)) > 1 && t < 902) ? waddle(t) : {}) }), R.x, R.y, R.z, { rot: R.fly ? R.fly * 6 : 0, flip: (t < 902 ? false : R.x > gx) });
      /* las Copias */ if (t > 866.6 && t < 902) COPIAS.forEach((L, i) => { const x = copiaX(L, t); if (x === null) return; const h = COPIA_HITS[i].find(hh => t > hh - .35 && t < hh + .15), soft = seg(t, 898 + i * .3, 901 + i * .3), born = seg(t, L[0][0], L[0][0] + .3); if (soft >= 1) return;
        luchador(put_, 'copia', { spy: true, feet: true, chop: !!h, quack: !!h, ...(h ? {} : waddle(t + i * .1)) }, x, 0, PZ2.Z + 60 - i * 26, { sy: (1 - soft * .7) * (.3 + .7 * born), sx: 1 + soft * .3, noMark: true }); });
      if (t > 862 && t < 872) vecino(put_, t, 'duplex', { print: win(t, 866, 869) && Math.floor(t * 4) % 2 === 0 }, -2200, 600, {});
      /* el Barón */ if (win(t, 885, 893)) baronV(put_, t, BARON_X(t), 110, 460, { happy: true, blow: true }, {}); else if (win(t, 953, 976)) baronV(put_, t, t < 955 ? lerp(700, 360, seg(t, 953, 955)) : 360, t < 955 ? lerp(-200, 90, seg(t, 953, 955)) : 90, 470, { happy: true, blow: t < 955 }, { flip: true });
      /* Témpano */ if (t > 889 && t < 899) vecino(put_, t, 'tempano', { angry: true, blow: win(t, 893, 895.4) }, lerp(-2000, -900, seg(t, 889, 892)), 600, {}); else if (win(t, 955, 976)) vecino(put_, t, 'tempano', { blow: win(t, 958.6, 960) }, gx - 330, 620, {});
      /* el Grifo */ if (t < 997) { const hitG = JEFE_HITS.find(([h]) => t > h - .05 && t < h + .35), id = t > 959 ? 'grifoHelado' : 'grifo', rot = win(t, 916, 919) ? Math.sin((t - 916) * 6) * .25 : 0;
          luchador(put_, id, { angry: true, hit: !!hitG, talk: epHabla('grifo', t), turn: win(t, 924, 932) ? Math.floor(t * 8) % 4 : 0, drip: Math.floor(t * 3) % 4, look: -1 }, gx, 0, 560, { flip: true, sx: hitG ? 1.12 : 1, sy: hitG ? .88 : 1, rot, k: 1 }); }
      else put_(560, () => { const u = seg(t, 996, 999); ctx.globalAlpha = 1; flanAplasta('grifo', { drip: 0, look: -1 }, gx, 0, 560, 1, 1, { flip: true }); ctx.globalAlpha = u; flanAplasta('grifoOxido', { blink: true, look: -1 }, gx, 0, 560, 1, 1, { flip: true }); ctx.globalAlpha = 1; posMark('grifo', gx, 0, 560, 300); });
      /* el chorro del Grifo */ const jk = t < 902 ? 0 : t < 909 ? 0 : t < 916 ? 1 : win(t, 924, 934) ? .6 + seg(t, 924, 932) * .6 : win(t, 955.4, 958.6) ? 1 : 0;
      if (jk > 0) put_(559, () => chorroGrifo(t, gx - 160, 48, 560, -1, t < 916 ? 900 : t < 934 ? 700 + seg(t, 924, 932) * 500 : 400, t < 916 ? Math.sin(t * 2.6) * .22 : -.05, jk));
      /* Caudal de escudo, Tarifa, Botones (en la caseta), Lina y Rosa */
      if (win(t, 955, 976)) vecino(put_, t, 'caudal', { open: win(t, 955.6, 958.6) ? 1 : 0, happy: t > 958.6 }, gx - 520, 540, {});
      if (win(t, 950, 976)) vecino(put_, t, 'tarifa', { smirk: true, talk: epHabla('tarifa', t) }, t < 959 ? 1700 : lerp(1700, 1500, seg(t, 959, 960)), 470, { flip: true, after: () => { if (win(t, 959.4, 961.4)) for (let k = 0; k < 8; k++) { const u = clamp((t - 959.4 - k * .12) / .6); if (u <= 0 || u >= 1) continue; const p = PJ(lerp(1500, 1900, u), -120 - Math.sin(u * PI) * 120, 450), s = PS(450); ctx.fillStyle = 'rgb(236,200,80)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * s, 7 * s * Math.abs(Math.cos(t * 12 + k)), 0, 0, TAU); ctx.fill(); } } });
      if (win(t, 961, 976)) vecino(put_, t, 'botones', { disp: Math.floor(t * 2) % 2 ? 'PA' : 'RA', wide: true }, 2000, 420, { y: 0 });
      if (t < 976) { const lev = win(t, 936, 968.6) ? 1 : 0; vecino(put_, t, 'rosa', { angry: win(t, 965, 968.6), wide: win(t, 968.6, 971) }, 1880, 380, { flip: true, after: () => { const p = PJ(1830, -100, 378), s = PS(378), a = lev ? -.6 : .5; ctx.strokeStyle = 'rgb(60,60,64)'; ctx.lineWidth = Math.max(1, 6 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1] + 60 * s); ctx.lineTo(p[0] + Math.sin(a) * 70 * s, p[1] + 60 * s - Math.cos(a) * 70 * s); ctx.stroke(); ctx.fillStyle = 'rgb(200,40,40)'; ctx.beginPath(); ctx.arc(p[0] + Math.sin(a) * 70 * s, p[1] + 60 * s - Math.cos(a) * 70 * s, 8 * s, 0, TAU); ctx.fill(); } }); }
      if (win(t, 964, 976)) vecino(put_, t, 'lina', { angry: win(t, 966, 970) }, lerp(1500, 1760, seg(t, 964, 967)), 400, { flip: true, after: () => paraguas(lerp(1500, 1760, seg(t, 964, 967)) - 30, 0, 398) });
      /* la rueda: los diez empujan hacia CERRAR */
      if (t > 975) for (const [id, x, z, t0] of RUEDA2) { if (t < t0 - 1) continue; const u = seg(t, t0 - 1, t0), push_ = t > 988 ? Math.sin(t * 9 + x) * 4 : 0; if (id === 'secamanos') baronV(put_, t, lerp(x + 600, x, u), 60, z, { happy: t > 995 }, { flip: true }); else vecino(put_, t, id, { ...(u < 1 ? andar(t) : {}), happy: t > 995.4, ...(id === 'beige' ? { party: true } : {}) }, lerp(x + (x < 0 ? -600 : 600), x, u) + push_, z, { flip: x > 0, after: id === 'lina' ? () => paraguas(lerp(x + 600, x, u) - 26, 0, z - 2) : undefined }); }
      /* la última gota del caño */ if (win(t, 996.6, 998.6)) put_(559, () => { const u = clamp((t - 996.8) / .9), p = PJ(gx - 160, -48 + u * 48, 558), s = PS(558); ctx.fillStyle = 'rgba(190,230,250,.95)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 6 * s, 9 * s, 0, 0, TAU); ctx.fill(); if (u >= 1) salpica(t, 997.7, gx - 160, 0, 558, .4); });
    },
    fx: () => { if (t < 902) gotaFx(t); for (const h of [919.6, 920.2, 920.8]) { ono('¡POW!', t, h + .2, gx - 60, 200, 560, '#ffd84a'); chispaGolpe(t, h + .2, gx - 60, 160, 560); }
      if (win(t, 955.4, 958.6)) ono('¡CLANG!', t, 956.0, gx - 520, 160, 540, '#e0e0e0'); if (win(t, 959, 960.4)) ono('¡CRIC!', t, 959.0, gx - 160, 120, 560, '#d8f4ff'); if (win(t, 994.6, 996)) ono('¡CLAC!', t, 995.2, 0, 300, 600, '#ff8070');
      if (win(t, 866, 869)) ono('¡COPIA!', t, 866.6, -2100, 160, 600, '#ffffff', 1.2); if (win(t, 868, 873)) for (let i = 0; i < 5; i++) ono('¡CUEC!', t, 868 + i * .4, copiaX(COPIAS[i], 868 + i * .4 + .3) ?? -2000, 110, PZ2.Z + 60 - i * 26, '#d0d0d0', .6);
      if (win(t, 898, 902)) ono('CUEC...', t, 898.6, -900, 80, PZ2.Z + 40, '#a0a0a0', 1.4);
      /* HUD */ if (win(t, 902, 997)) { const hv = jefeVida(t), ga = clamp((t - 902) / .4) * (1 - seg(t, 996, 997)); hudBarra(t, 'GRAN GRIFO', hv, { a: ga, ghost: jefeVida(t - .6) }); hudBarra(t, 'LAGOS', ramVida(t), { a: ga, x: W * .05, y: H * .9, w: W * .22, h: 16, c1: 'rgb(150,240,170)', c2: 'rgb(40,160,80)', col: '#ff8cc0' }); }
      if (win(t, 946, 950)) hudContinue(t, 946); hudMoneda(t, 950.0);
      if (t > 932.6 && t < 934) tint('255,255,255', .5 * (1 - seg(t, 932.6, 933.2)), 'screen'); if (win(t, 995.2, 996)) tint('255,250,230', .35 * (1 - seg(t, 995.2, 996)), 'screen'); } });
  lluvia3D(t, lluviaK(t)); postFx(t, { tone: [180, 196, 236], vig: .6 }); }

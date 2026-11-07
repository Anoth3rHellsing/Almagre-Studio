/* =====================================================================
   ¿CUÁNTO VIVE UNA CERILLA? · el short de «Vive y deja arder», compuesto en vertical (9:16)
   El gancho (una cerilla raspa en la oscuridad: ¿cuánto vive una cerilla?) y, con las escenas de la película redibujadas en vertical
   (sus cámaras van centradas en quien actúa), su sonido y sus diálogos exactos: la Ribera («Diez segundos»), Nochebuena (el árbol prende
   y se levanta el Incendio), el aire del Barón, la vela de Teo y la Noche de las Velas. Al final, el cartel.
   Cada tramo es [inicio en la película, fin en la película, escena]; el short los pone uno detrás de otro.
   ===================================================================== */
const kVS = () => W / 562;
const GANCHO_VS = 3.6, CARTEL_VS = 6.5;
const TRAMOS_VS = (() => { const R = OCRIB, N = OCNOC, F = OCFU1, D = OCDIE, V = OCVEL;
  const L = [[R.sabes - .4, R.diezE + .3, sceneRiberaOC], [N.rass - .6, N.cuidado + .8, sceneNochebuenaOC], [F.pfff - .3, F.crece + 1.8, sceneFase1OC],
    [D.vela - .4, D.prende + 1.5, sceneDiezOC], [V.todos - .3, V.todos + 3.6, sceneVelasOC]];
  let s = GANCHO_VS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_VS = TRAMOS_VS[TRAMOS_VS.length - 1].s1 + CARTEL_VS;
const tramoVS = t => TRAMOS_VS.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo, movidas a la hora del short */
DLG.push(...[].concat(...TRAMOS_VS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* el gancho: una cerilla raspa en la oscuridad y se enciende con sus ojos */
function ganchoVS(t) { const k = kVS(), cx = W / 2, cy = H * .62, rass = .7, on = clamp((t - rass) / .25); fill('#080606');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (on > 0) { const g = ctx.createRadialGradient(cx, cy - 80 * k, 0, cx, cy - 80 * k, 330 * k); g.addColorStop(0, `rgba(255,150,60,${.32 * on})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  /* la cerilla, en píxeles enteros */ const f = { ph: Math.floor(t * 10) % 4, llama: on > .05 ? 1 : 0, wide: t > rass && t < rass + .6, angry: t > 2.4, blink: t > 1.6 && t < 1.75 }, c = elencoCanvas('octavo', f), px = Math.max(2, Math.round(9 * k));
  ctx.imageSmoothingEnabled = false; const w = c.width * px, h = c.height * px, sh = t > rass && t < rass + .3 ? Math.sin(t * 90) * 4 * k : 0; ctx.drawImage(c, Math.round(cx - w / 2 + sh), Math.round(cy - h * .62), w, h);
  /* el raspado: chispas en abanico */ const a = t - rass; if (a > 0 && a < .45) { const e = 1 - a / .45; ctx.strokeStyle = `rgba(255,214,140,${e})`; ctx.lineWidth = 3 * k; for (let i = 0; i < 14; i++) { const an = -PI / 2 + (hsh(i, 3) - .5) * 2.6, r0 = 30 * k, r1 = (70 + hsh(i, 4) * 140) * k * (.4 + a * 2); ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r0, cy - h * .5 + Math.sin(an) * r0); ctx.lineTo(cx + Math.cos(an) * r1, cy - h * .5 + Math.sin(an) * r1); ctx.stroke(); } ctx.fillStyle = `rgba(255,248,220,${.5 * e})`; ctx.fillRect(0, 0, W, H); }
  /* la pregunta */ const u = clamp((t - .15) / .35), sc = 1 + (1 - u) * .25; ctx.globalAlpha = u; ctx.translate(W / 2, H * .2); ctx.scale(sc, sc); ctx.font = `${78 * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 12 * k; ctx.strokeStyle = 'rgb(10,6,6)';
  for (const [s, y] of [['¿CUÁNTO VIVE', -44 * k], ['UNA CERILLA?', 44 * k]]) { ctx.strokeText(s, 0, y); ctx.fillStyle = 'rgb(255,190,90)'; ctx.fillText(s, 0, y); }
  ctx.restore(); T0(); if (t > rass && t < rass + 1.2) onomaGO(t, rass, '¡RASS!', .5, .84, '255,200,110'); fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_VS - .2) fadeTo('#000', seg(t, GANCHO_VS - .2, GANCHO_VS)); }
/* el cartel: el título, la vela con sus ojos y la llamada */
function cartelVS(t) { const a = t - (DUR_VS - CARTEL_VS), k = kVS(), cx = W / 2; fill('#0c0908');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  /* brasas que suben */ for (let i = 0; i < 40; i++) { const P = 2.4 + hsh(i, 1) * 2, ph = ((t / P + hsh(i, 2)) % 1), x = hsh(i, 3) * W + Math.sin(t * 2 + i) * 10 * k, y = H * (1.02 - ph * 1.1), r = (1.4 + hsh(i, 4) * 2.2) * k; ctx.fillStyle = `rgba(255,${150 + hsh(i, 5) * 80 | 0},70,${.75 * Math.sin(ph * PI)})`; ctx.fillRect(x, y, r, r); }
  const u = clamp(a / .6); ctx.globalAlpha = u; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgb(255,200,120)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .1);
  ctx.font = `${112 * k}px "Bebas Neue", sans-serif`; ctx.shadowColor = 'rgba(255,120,40,.8)'; ctx.shadowBlur = 24 * k; ctx.fillStyle = 'rgb(255,214,150)'; for (const [s, y] of [['VIVE', .2], ['Y DEJA', .3], ['ARDER', .4]]) ctx.fillText(s, cx, H * y); ctx.shadowBlur = 0;
  ctx.globalAlpha = clamp((a - .8) / .6); ctx.font = `600 ${34 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(240,170,190)'; ctx.fillText('una de Ramiro Lagos', cx, H * .475);
  ctx.globalAlpha = clamp((a - 2.6) / .6); ctx.font = `700 ${30 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(214,220,240)'; ctx.fillText('Desde noviembre ya se siente diciembre.', cx, H * .78);
  ctx.globalAlpha = clamp((a - 1.6) / .5); ctx.font = `${40 * k}px "Bebas Neue", sans-serif`; ctx.fillStyle = 'rgb(255,226,170)'; ctx.fillText('EPISODIO COMPLETO EN EL CANAL', cx, H * .86);
  ctx.restore(); T0();
  /* la vela con los ojos de Piloto */ velaPxOC(t, cx, H * .68, 7 * k, { lit: clamp((a - .4) / .5), ojos: a > 1.2, happy: a > 3.5, seed: 4 });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* en vertical, algún plano de la película queda descentrado (el primer plano de Teo apuntaba entre Teo y la vela): la cámara se corre CAMDX_VS */
let CAMDX_VS = 0;
{ const camSet0 = camSet; camSet = function (o) { camSet0(CAMDX_VS ? { ...o, x: (o.x ?? 0) + CAMDX_VS } : o); }; }
/* el termómetro del jefe mide su letra por el alto de la pantalla: en 9:16 se salía por la derecha. Se dibuja con un alto equivalente al ancho */
function hudVS(ft) { const H0 = H; H = Math.round(W * 1.15); try { hudOC(ft); } finally { H = H0; } T0(); }
function drawVS(t) { if (t < GANCHO_VS) return ganchoVS(t); const T = tramoVS(t); if (!T) return cartelVS(t);
  const ft = t - T.s0 + T.a; CAMDX_VS = T.fn === sceneDiezOC && ft > OCDIE.vela - .6 && ft < OCDIE.prende + 1.3 ? -34 : 0; T.fn(ft); CAMDX_VS = 0; if (T.fn === sceneNochebuenaOC || T.fn === sceneFase1OC) hudVS(ft);
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y el gancho y el cartel */
function eventsVS() { const E = [], P = filmEventsOC(); for (const T of TRAMOS_VS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  E.push([.7, a => rasSndOC(a, 1.2)]); temaOctavoOC(E, .2, GANCHO_VS - .1, { box: true, v: .5 });
  const c0 = DUR_VS - CARTEL_VS; E.push([c0 + .3, a => velaSndOC(a, 1)]); villancicoOC(E, c0 + .4, DUR_VS - .4, { box: true, v: .6 }); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_VS, vertical: true,
  CHAPTERS: [[0, '¿Cuánto vive una cerilla?'], ...TRAMOS_VS.map((T, i) => [T.s0, ['La Ribera', 'Nochebuena', 'El aire', 'Diez segundos', 'Las velas'][i]]), [DUR_VS - CARTEL_VS, 'Vive y deja arder']],
  fonts: ['20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = eventsVS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitOC(), beds: (t, n) => { const T = tramoVS(t); filmBedsOC(T ? t - T.s0 + T.a : 0, n); },
  fade: t => 1 - sm((t - (DUR_VS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawVS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

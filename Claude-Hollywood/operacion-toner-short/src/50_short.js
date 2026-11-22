/* =====================================================================
   RAMIRO CONTRA SU FOTOCOPIA · el short de «Operación Tóner», compuesto en vertical (9:16)
   El gancho (Ramiro le da un canto de ala a su copia plastificada: ¡BOING!; la barra del escáner le imprime ese golpe, y ella se lo devuelve
   igual) y, con el duelo de la película redibujado en vertical, su sonido y sus diálogos exactos: «Dos patos. Una copistería.» «Dos patos.»;
   «Hace todo lo que él ya ha hecho» y el primer intercambio; la garrafa entera («Una copia no se moja»); la goma de borrar copias (¡ÑIIIC!:
   «Copias de papel, querido. Esta lleva funda»); y la esquina que se despega (¡tic!: «Todo lo plastificado tiene una esquina»).
   Al final, el cartel. Cada tramo es [inicio en la película, fin en la película, escena]; van uno detrás de otro.
   ===================================================================== */
const kSS = () => W / 562;
/* los insertos de pantalla de la película miden por el alto (insK = H/1000): en 9:16 se salían por los lados. Aquí miden por el ancho (ver build.py) */
function insKSS() { return W / 1320; }
const GANCHO_SS = 4.3, CARTEL_SS = 6.2;
const GAN_SS = { chop: 1.0, boing: 1.12, scan: [1.62, 2.52], vuelta: 2.85, cae: 3.1 };   // el gancho, en pequeño: el mismo intercambio de la película
const TRAMOS_SS = (() => { const D = TNDUE, Z = SON_TN;
  const L = [[D.dospatos - .2, D.ecopatosE + .2, sceneDueloTN], [D.yahecho - .15, Z.golpe1.cae + .75, sceneDueloTN], [Z.agua.coge - .15, D.nomojaE + .3, sceneDueloTN],
    [D.lagoma - .15, D.fundaE + .3, sceneDueloTN], [Z.esquina.calor - .1, Z.esquina.pared + .25, sceneDueloTN], [D.esquinaL - .15, D.esquinaLE + .3, sceneDueloTN]];
  let s = GANCHO_SS; return L.map(([a, b, fn]) => { const T = { a, b, fn, s0: s, s1: s + (b - a) }; s = T.s1; return T; }); })();
const DUR_SS = TRAMOS_SS[TRAMOS_SS.length - 1].s1 + CARTEL_SS;
const tramoSS = t => TRAMOS_SS.find(T => t >= T.s0 && t < T.s1) || null;
/* los diálogos (DLG se declara vacío junto al guion de la película, ver build.py): las líneas de la película que empiezan dentro de cada tramo */
DLG.push(...[].concat(...TRAMOS_SS.map(T => DLG_PELI.filter(d => d.t >= T.a && d.t < T.b - .5).map(d => ({ ...d, face: d.face === false ? false : { ...d.face }, t: Math.round((d.t - T.a + T.s0) * 100) / 100 })))));
const LABELS = [];
/* las bocas: las escenas de la película ponen T_TP a su hora; se habla según el guion de la película */
hablaTP = function (who) { const t = T_TP; for (const d of DLG_PELI) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return Math.floor(t * 8) % 2 === 0; return false; };
/* en vertical el encuadre es estrecho: la cámara se corre CAMDX_SS (en cm) y pierde descentrado (CAMTXK_SS) en los planos que lo necesiten */
let CAMDX_SS = 0, CAMTXK_SS = 1;
/* para seguir a Ramiro cuando corre (ver drawSS): dónde está él (RAMX_SS, cm de mundo) y dónde miraba la cámara de la película (CAMX_SS) */
let RAMX_SS = null, CAMX_SS = 0;
{ const ram0 = ramDueloTN; ramDueloTN = function (put_, t, x, ...r) { RAMX_SS = x; return ram0(put_, t, x, ...r); }; }
{ const camSet0 = camSet; camSet = function (o) { CAMX_SS = o.x ?? 0; camSet0(CAMDX_SS || CAMTXK_SS !== 1 ? { ...o, x: (o.x ?? 0) + CAMDX_SS, tx: (o.tx ?? 0) * CAMTXK_SS } : o); }; }
const haloSS = (x, y, r, col, a) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); T0(); };
/* un rótulo de Bebas con borde oscuro, que entra de golpe (un poco grande y se asienta) */
function rotuloSS(txt, y, px, col, u, o = {}) { if (u <= 0) return; const k = kSS(), sc = 1 + (1 - u) * .25; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = u; ctx.translate(o.x ?? W / 2, y); ctx.scale(sc, sc); if (o.rot) ctx.rotate(o.rot);
  ctx.font = `${px * k}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = (o.borde ?? 12) * k; ctx.strokeStyle = 'rgb(8,9,18)'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = `rgb(${col})`; ctx.fillText(txt, 0, 0); ctx.restore(); T0(); }
/* un escenario mínimo para dibujar personajes del mundo sobre un fondo liso: una lista de profundidad propia */
function tablaSS(fn) { const L = [], put_ = (z, f) => L.push([z, f]); fn(put_); L.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); T0(); }
/* el gancho: el intercambio entero, en pequeño. Canto de ala (¡BOING!), la barra le imprime el golpe, y la Copia lo devuelve: Ramiro, al suelo */
function ganchoSS(t) { const k = kSS(), cx = W / 2, G = GAN_SS; fill('#090a14'); haloSS(cx, H * .6, W * 1.1, '60,56,120', .6);
  const ent = sm(clamp(t / .45)), uc = clamp((t - G.chop) / .12) * (1 - clamp((t - G.boing - .25) / .3)), vib = t >= G.boing ? Math.exp(-(t - G.boing) * 4) : 0,
    sc = clamp((t - G.scan[0]) / (G.scan[1] - G.scan[0])), ug = clamp((t - G.vuelta + .25) / .5), dado = t >= G.vuelta, uv = clamp((t - G.vuelta) / (G.cae - G.vuelta)), tum = clamp((t - G.cae) / .12);
  const tiemblaCam = dado ? Math.exp(-(t - G.vuelta) * 8) * 5 * Math.cos((t - G.vuelta) * 50) : t >= G.boing ? Math.exp(-(t - G.boing) * 9) * 3 * Math.cos((t - G.boing) * 46) : 0;
  camSet({ ...cEnc(dado ? -16 * sm(uv) : 0, 500, 4.0, -24, 62 + tiemblaCam, 120, -40) });
  /* el suelo: una sombra larga bajo los dos */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(cx, H * .61, W * .48, H * .02, 0, 0, TAU); ctx.fill(); ctx.restore(); T0();
  const xr = -31 - (1 - ent) * 40 + uc * 15 - (dado ? sm(uv) * 6 : 0), yr = dado && !tum ? Math.sin(uv * Math.PI) * 22 : 0, xc = 28 + (1 - ent) * 40;
  tablaSS(put_ => {
    ramDueloTN(put_, t, xr, yr, 500, { p: uc > .3 ? 'chop' : 'guard', eye: dado ? 's' : t > G.boing + .2 ? 'w' : 'f', tiembla: t > G.boing && !dado ? vib : 0, rot: dado && !tum ? -uv * 1.1 : 0, tumbado: tum, hat: 1, shadow: false });
    const c = copiaDueloTN(put_, t, xc, 500, { pose: t >= G.scan[0] ? 'chop' : null, poseDe: null, scan: t >= G.scan[0] && t < G.scan[1] + .05 ? sc : undefined, vibra: vib, golpe: t >= G.vuelta - .25 && ug < 1 ? ug : undefined, alcance: 34, shadow: false });
    put_(300, () => { if (t >= G.boing) boingTN(t, G.boing, xc - 30, 30, 500, 1); if (dado) impactoTN(t, G.vuelta, xr + 16, 30, 500, 1.1, { txt: '¡PAF!' }); }); });
  rotuloSS('PELEA CONTRA', H * .115, 84, '236,236,244', clamp((t - .12) / .3));
  rotuloSS('SU FOTOCOPIA', H * .195, 84, '200,170,255', clamp((t - .5) / .3));
  rotuloSS('…Y ELLA SE LO DEVUELVE', H * .72, 58, '255,214,120', clamp((t - G.scan[0] - .2) / .3), { borde: 10 });
  if (dado && t < G.vuelta + .1) fadeTo('#fff', .2 * (1 - (t - G.vuelta) / .1));
  fadeTo('#000', 1 - seg(t, 0, .15)); if (t > GANCHO_SS - .2) fadeTo('#000', seg(t, GANCHO_SS - .2, GANCHO_SS)); }
/* el cartel: el título, la Copia balanceándose y la llamada */
function cartelSS(t) { const a = t - (DUR_SS - CARTEL_SS), k = kSS(), cx = W / 2, q = SON_TN.tac ?? .6;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(6,14,12)'); g.addColorStop(.6, 'rgb(14,40,30)'); g.addColorStop(1, 'rgb(30,62,48)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.restore(); T0();
  haloSS(cx, H * .62, W * .9, '110,240,170', .2);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = clamp(a / .5); ctx.fillStyle = 'rgb(190,224,206)'; ctx.font = `${30 * k}px "Bebas Neue", sans-serif`; ctx.fillText('ALMAGRE STUDIOS', cx, H * .08);
  ctx.shadowColor = 'rgba(60,255,160,.55)'; ctx.shadowBlur = 22 * k;
  { const u1 = clamp((a - .2) / .5), u2 = clamp((a - .6) / .5); ctx.font = `${124 * k}px "Bebas Neue", sans-serif`; ctx.globalAlpha = u1; ctx.fillStyle = 'rgb(126,240,170)'; ctx.fillText('OPERACIÓN', cx, H * .175 + (1 - sm(u1)) * 12 * k);
    ctx.globalAlpha = u2; ctx.fillText('TÓNER', cx, H * .27 + (1 - sm(u2)) * 12 * k); }
  ctx.shadowColor = 'rgba(8,6,30,.8)'; ctx.shadowBlur = 8 * k; ctx.globalAlpha = clamp((a - 1.2) / .6); ctx.font = `600 ${36 * k}px "Caveat", cursive`; ctx.fillStyle = 'rgb(255,240,170)'; ctx.fillText('una de Ramiro Lagos', cx, H * .34);
  ctx.restore(); T0();
  /* la Copia, con su sello, balanceándose a compás (un «tac» por negra) */
  camSet(cEnc(0, 500, 6.2, -24, 150, 120, -40)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(cx, H * .745, W * .26, H * .016, 0, 0, TAU); ctx.fill(); ctx.restore(); T0();
  if (a > .3) tablaSS(put_ => copiaTN(put_, t, 0, 500, { shadow: false, anda: a > 1.2 && a < 4.6 ? .8 : 0, fase: Math.max(0, (a - 1.2) / q), esquina: clamp((a - 2.6) / .25) * .55 }));
  rotuloSS('EPISODIO COMPLETO EN EL CANAL', H * .835, 41, '255,250,236', clamp((a - 2.0) / .4), { borde: 9 });
  fadeTo('#000', 1 - seg(a, 0, .4)); }
/* el encuadre vertical: cuánto se corre la cámara (cm) en cada tramo, según la hora de la película */
function dxSS(T, ft) { const S = TNDUE, Z = SON_TN, g1 = Z.golpe1, A = Z.agua, M = Z.goma, E = Z.esquina, i = TRAMOS_SS.indexOf(T), va = (a, b, t0, t1) => lerp(a, b, sm(seg(ft, t0, t1)));
  if (i === 0) return ft < S.ecopatos - .2 ? -30 : 30;                                          // «Dos patos. Una copistería.»: Ramiro · «Dos patos.»: la Copia
  if (i === 1) return ft < S.yahechoE + .22 ? -118                                               // Madame Dúplex, que lo explica
    : ft < g1.ida + .87 ? 'sigue'                                 // el canto de ala: la cámara va con Ramiro hasta la Copia (¡BOING!)
    : ft < g1.scan[1] + .05 ? 28 : va(38, -15, g1.vuelta + .05, g1.cae + .25);                   // la barra le imprime el golpe · y lo devuelve: con Ramiro, que sale despedido
  if (i === 2) return ft < A.lanza - .28 ? 0                                                     // Ramiro arranca la garrafa del dispensador
    : ft < A.salta - .13 ? va(10, -38, A.lanza, A.chof + .25)                                    // con el agua, de Ramiro a la Copia (¡CHOF!)
    : ft < A.entra - .23 ? -20 : ft < S.nomoja - .13 ? -8       // el salto al charco · la Copia entra en el agua: tac, tac
    : -32;                                                                                       // «Una copia no se moja.»
  if (i === 3) return ft < S.lagomaE - .29 ? -90 : ft < M.frota[0] - .05 ? 52                    // Lina: «¡La goma!» · Ramiro la caza al vuelo
    : ft < M.frotes[1][0] - .15 ? -12 : ft < M.frota[1] + .1 ? -4                                // frota (¡ÑIIIC!) · más cerca
    : ft < S.funda - .2 ? -38 : 0;                                                               // la miga: «...Solo copias.» · Dúplex: «Esta lleva funda»
  if (i === 4) return ft < E.tic - .35 ? 45 : ft < E.quieta - .02 ? 4.8 : ft < E.pared - .2 ? 45 : 2;   // junto a los rodillos · la esquina (¡tic!) · retrocede · la aprieta
  return 0; }
function txkSS(T, ft) { return 1; }
function drawSS(t) { if (t < GANCHO_SS) return ganchoSS(t); const T = tramoSS(t); if (!T) return cartelSS(t);
  const ft = t - T.s0 + T.a; let dx = window.DXP ?? dxSS(T, ft); CAMTXK_SS = window.TXP ?? txkSS(T, ft);
  /* 'sigue': la cámara va con Ramiro. Se dibuja una vez para saber dónde está (todo es función del tiempo: no deja rastro) y otra, ya centrada en él con aire por delante */
  if (dx === 'sigue') { CAMDX_SS = 0; RAMX_SS = null; T.fn(ft); dx = RAMX_SS == null ? 0 : clamp(RAMX_SS + 20 - CAMX_SS, -125, 50); }
  CAMDX_SS = dx; T.fn(ft); CAMDX_SS = 0; CAMTXK_SS = 1;
  /* corte limpio entre tramos: un pestañeo a negro */ fadeTo('#000', Math.max(1 - seg(t, T.s0, T.s0 + .25), seg(t, T.s1 - .2, T.s1))); }
/* el sonido: los eventos de la película que caen dentro de cada tramo, movidos a la hora del short; y el gancho y el cartel */
function eventsSS() { const E = [], P = filmEventsTN(), G = GAN_SS; for (const T of TRAMOS_SS) for (const [ft, fn] of P) if (ft >= T.a - .05 && ft < T.b) E.push([ft - T.a + T.s0, fn]);
  E.push([G.chop + .08, a => golpeDueloTN(a, 1, 0)], [G.boing, a => boingSndTN(a, 1, 1)], [G.scan[0], a => escanerTN(a, 1, G.scan[1] - G.scan[0])], [G.vuelta, a => golpeDueloTN(a, 1.1, 0, true)]);
  temaCopiaSV(E, .15, G.chop - .05, { sinTema: true, v: .8 });
  const c0 = DUR_SS - CARTEL_SS, q = SON_TN.tac ?? .6; dueloTN(E, c0 + .25, DUR_SS - .5, { juntos: true, nivel: 2, v: .4, vR: 1.3 }); for (let i = 1; c0 + 1.2 + i * q < c0 + 4.6; i++) E.push([c0 + 1.2 + i * q, a => tacSV(a, .9, i)]);
  E.push([c0 + 2.6, a => ticEsquinaTN(a, 1.2)]); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: DUR_SS, vertical: true,
  CHAPTERS: [[0, 'Ramiro contra su fotocopia'], ...TRAMOS_SS.map((T, i) => [T.s0, ['Dos patos', 'Ya lo ha hecho', 'No se moja', 'Lleva funda', '¡Tic!', 'Una esquina'][i]]), [DUR_SS - CARTEL_SS, 'Operación Tóner']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); dlgPrep(DLG_PELI); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = eventsSS(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitTN(), beds: (t, n) => { const T = tramoSS(t); filmBedsTN(T ? t - T.s0 + T.a : TNTTL.A + 2, n); },
  fade: t => 1 - sm((t - (DUR_SS - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; drawSS(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();

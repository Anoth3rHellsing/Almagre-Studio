/* =====================================================================
   EL MAÑANA NUNCA MUERE · LA VENTANA Y LOS TRES MIL AVIONES (agente F)
   sceneVentanaMN (MNVEN): la esquina de la máquina de café de la planta 30, a media tarde. La 48 (junto a la máquina) y Lina (junto a la mesa
     de al lado), cada una con su vaso; Ramiro (dormido de pie) y Fermín, subidos al radiador de debajo de las ventanas, a la derecha, sin
     estorbar. La foto de la fiesta (el único color de la planta), «no se les ocurre mañana» (Lina mirando a la sala, con un becario sellando
     detrás), la pregunta, el plano largo de la 48 pensando (mira el vaso, se vuelve hacia la ventana, cierra los ojos), «...Desayunar despacio»,
     el dorso del 7-B, los pliegues, la ventana que no se abre (Lina, subida al radiador: dos tirones), la patada de Ramiro (¡PAF!), el viento,
     y el avión que sale y planea sobre Rejilla (la Torre por fuera, abriéndose el plano).
   sceneAvionesMN (MNAVI): el becario de la mesa de al lado pregunta; «No pone en ningún sitio que no»; coge un formulario; cada uno dice lo suyo
     en su plano corto; de mesa en mesa la planta deja los sellos, escribe y pliega; la megafonía se atasca (un avión se le mete en la bocina);
     los aviones salen por la ventana; la Torre desde fuera soltando aviones por todas las plantas; «Son tres mil» (los cuatro asomados, cada
     uno a su ventana); el cielo lleno.
   DÓNDE ESTÁ CADA COSA (VEN_MN). La ventana es el paño de la izquierda del ventanal (x −860…−660), junto a la máquina: el de MNV.VENTANA cae
   detrás de una mesa y lleva colgado el cuadro del empleado del mes. «El de la mesa de al lado» es el de la mesa (−600, 840), la más cercana a
   la ventana (MNV.VECINO queda a ocho metros). Los personajes miden medio metro y el alféizar está a 110: a la ventana se llega subiéndose
   al radiador (54 cm). La megafonía de la planta es una bocina en un montante del ventanal (BOC).
   OJO CON LAS CÁMARAS: nada por detrás de z 840 cerca de la máquina (su caja se dibuja mal si la cámara la deja atrás), y nada entre z 585 y
   665 con x > −700 (la mesa y el becario de la fila de delante). Lo de encima de las mesas no comprueba la cámara: aviMesaMN lo hace.
   Todo es función de t. Los instantes de cada golpe son los de la música (SON_MN: se lee al dibujar, porque ese módulo va después) y, si no
   existe, las mismas cuentas. Lo de otros módulos se llama con guarda y tiene aquí un sustituto sencillo.
   ===================================================================== */
const VEN_MN = { B0: [-858, 838], L0: [-708, 790], RAM: [-500, 989], FER: [-320, 989], CY: 54, SY: 112, PX0: -860, PX1: -660, PY0: 110, PY1: 250, PZ: 1000,
  LW: [-722, 989], LW2: [-635, 989], LAV: [-520, 989], LAF: [-540, 950], FAV: [-405, 989], BW: [-745, 989], RS: [-700, 993], KICK: [-690, 182, 996], BOC: [-60, 214, 997], N: [[-600, 840], [-300, 840], [-600, 620], [-300, 620]] };
let VEN_T_MN = null;
function venTiemposMN() { if (VEN_T_MN) return VEN_T_MN; const V = MNVEN, A = MNAVI, Z = typeof SON_MN !== 'undefined' ? SON_MN : {}, paso = Z.paso ?? .625, g0 = Z.aviG0 ?? A.A, at = Z.atasca ?? A.megaf + 2.2;
  return VEN_T_MN = { paso, g0, nota: Z.nota ?? V.despacio + .35, escribe: Z.escribe ?? V.escribe + .3, pl: Z.pliegues ?? [0, 1, 2, 3, 4].map(k => V.pliega + .35 + k * .65), tir: [V.noabre + .4, V.noabre + 1.0],
    paf: Z.paf ?? V.paf + .7, avion: Z.avion ?? V.vuela + .4, tema: Z.temaVuela ?? V.vuela + .9, atasca: g0 + Math.max(1, Math.round((at - g0) / (paso * 2))) * paso * 2, salen: Z.salen ?? A.salen + .2,
    lleno: Z.lleno ?? A.torre, cumbre: Z.cumbre ?? A.cielo, acorde: Z.acorde ?? A.cielo + 2.9 }; }
/* ---------- ayudas ---------- */
const venEnMN = (t, a, b) => t >= a && t < b;
const venPushMN = (c, k) => ({ ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k });
const venLentoMN = (c, a, b, k) => t2 => venPushMN(c, lerp(1, k, seg(t2, a, b)));
function venCamKMN(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, A] = K[i], [b, B] = K[i + 1]; if (t < b) { const u = sm((t - a) / (b - a)), o = {}; for (const k of ['x', 'y', 'z', 'zoom', 'ty', 'tx']) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; } } return K[K.length - 1][1]; }
function venVeloMN(a, col = '16,16,26') { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* la mesa de los insertos (la misma del inserto de los pliegues) */
function venFondoMN(a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgb(74,80,92)'; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(W * .42, H * .4, H * .1, W / 2, H / 2, H * .95); g.addColorStop(0, 'rgba(160,170,186,.5)'); g.addColorStop(.6, 'rgba(90,96,110,.15)'); g.addColorStop(1, 'rgba(20,22,34,.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }
/* un avión de papel en el mundo (el de 20_cosas.js si está; si no, un dardo blanco); se desvanece al pasar junto a la cámara */
function venAvionMN(x, y, z, rot = 0, cab = 0, col = 0, k = 1, o = {}) { const d = z - CAM.z; if (d < 24) return; const a = clamp((d - 24) / 50) * (o.a ?? 1); if (a <= .02) return;
  if (typeof avionMN === 'function') { avionMN(x, y, z, k, { rot, cabeceo: cab, alabeo: o.alabeo, col, posado: o.posado, a }); return; }
  const p = PJ(x, -y, z), s = PS(z) * k * 12, c = Math.cos(rot) >= 0 ? 1 : -1; ctx.globalAlpha = a; ctx.fillStyle = 'rgb(249,247,240)'; ctx.beginPath(); ctx.moveTo(p[0] + c * s, p[1]); ctx.lineTo(p[0] - c * s, p[1] - s * .5); ctx.lineTo(p[0] - c * s * .6, p[1]); ctx.lineTo(p[0] - c * s, p[1] + s * .3); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; }
/* una hoja suelta, de canto o de cara (px: pantalla del mundo) */
function venHojaMN(x, y, z, rot, cara, k = 1, col = 'rgb(248,246,238)') { if (z - CAM.z < 24) return; const p = PJ(x, -y, z), s = PS(z) * k; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = 'rgba(30,26,40,.18)'; ctx.fillRect(-10.5 * s + s, -14.8 * s * cara + s, 21 * s, 29.6 * s * cara); ctx.fillStyle = col; ctx.fillRect(-10.5 * s, -14.8 * s * cara, 21 * s, 29.6 * s * cara);
  if (Math.abs(cara) > .3) { ctx.fillStyle = 'rgba(150,152,164,.8)'; for (let i = 0; i < 4; i++) ctx.fillRect(-7.5 * s, (-9 + i * 5) * s * cara, 15 * s, .9 * s); } ctx.restore(); }
/* la sombra de quien está subido al radiador o al alféizar */
function venSombraMN(x, y, z) { if (z - CAM.z < 30) return; const p = PJ(x, -y - .3, z), s = PS(z); ctx.fillStyle = 'rgba(24,24,40,.3)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 15 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); }
/* Lina, con su paraguas rosa cerrado y, si o.vaso, su café */
function venLinaMN(put_, t, f, x, z, o = {}) { const y = o.y ?? 0; if (o.sy) { luchador(put_, 'lina', { blink: blinkAt(t, 3), talk: hablaTP('lina', t), ...f }, x, y, z, { sy: o.sy, flip: o.flip, h: ALTO.lina ?? 56, shadow: y < 1 }); return; }
  vecTP(put_, t, 'lina', f, x, z, { ...o, shadow: y < 1, after: () => { if (z - CAM.z > 30) { if (y > 30) venSombraMN(x, VEN_MN.CY, z); if (typeof nocParaguasRR === 'function') nocParaguasRR(x + (o.flip ? 10 : -10), y, z, !o.flip, o.flip ? .12 : -.12);
    if (o.vaso && typeof ssCafe === 'function') ssCafe(x + (o.flip ? -19 : 19), y + 17, z - 2, 1, t); } if (o.after) o.after(); } }); }
/* Ramiro con gabardina y placa */
function venRamMN(put_, t, f, x, z, o = {}) { const y = o.y ?? 0; vecTP(put_, t, 'ramiro', ramTP(t, f), x, z, { ...o, shadow: y < 1, after: () => { if (z - CAM.z > 30) { if (y > 30) venSombraMN(x, y, z); placaTP(x + (o.flip ? 4 : -4), y + 20, z - 1, 1); } if (o.after) o.after(); } }); }
/* ---------- la ventana ---------- */
/* el calor de la tarde en todo el ventanal (k 0…1: de las 17:20 a la puesta de sol) */
function venTinteMN(k) { const z = OF.ZB - .4; if (z - CAM.z < 30) return; const a = PJ(-OF.X + 40, OF.WIN.y0, z), b = PJ(OF.X - 40, OF.WIN.y1, z), g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([255, 214, 150], [226, 120, 130], k), .16 + .2 * k)); g.addColorStop(1, cssc(mixc([255, 226, 170], [255, 180, 110], k), .3 + .25 * k)); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
/* el paño que se abre. ab: 0 cerrado · > 0 la hoja abatida hacia fuera (bisagra a la izquierda), el cielo sin cristal y lo que vuela ya fuera
   (o.fuera: lista de aviones [x, y, z, rot, cab, col]); o.tiembla (cm: el bastidor con los tirones); o.tarde (0…1: el color del cielo) */
function venVentanaMN(t, ab, o = {}) { const V = VEN_MN, z = V.PZ; if (z - CAM.z < 30) return; const s = PS(z), a = PJ(V.PX0 + 4, -V.PY1, z), b = PJ(V.PX1 - 4, -V.PY0, z), w = b[0] - a[0], h = b[1] - a[1], tm = (o.tiembla ?? 0) * s, k = clamp(o.tarde ?? .3), mar = 'rgb(128,132,142)';
  if (ab <= 0) { ctx.strokeStyle = mar; ctx.lineWidth = Math.max(1 / U, 3.2 * s); ctx.strokeRect(a[0] + 4 * s + tm, a[1] + 4 * s, w - 8 * s, h - 8 * s);
    const m = PJ(V.PX1 - 20, -(V.PY0 + 15), z - 1); ctx.fillStyle = 'rgb(60,62,72)'; ctx.fillRect(m[0] - 2 * s + tm, m[1] - 7 * s, 4 * s, 12 * s); ctx.fillRect(m[0] - 9 * s + tm, m[1] - 8.5 * s, 11 * s, 3.4 * s); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(m[0] - 8 * s + tm, m[1] - 8 * s, 8 * s, 1 * s); return; }
  ctx.save(); ctx.beginPath(); ctx.rect(a[0], a[1], w, h); ctx.clip();
  /* el cielo de verdad (sin el gris del cristal) y las torres de enfrente, a contraluz */
  { const g = ctx.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, cssc(mixc([186, 204, 226], [158, 96, 146], k))); g.addColorStop(.55, cssc(mixc([255, 232, 196], [250, 150, 116], k))); g.addColorStop(1, cssc(mixc([255, 240, 206], [255, 204, 136], k))); ctx.fillStyle = g; ctx.fillRect(a[0], a[1], w, h);
    for (let i = 0; i < 6; i++) { const x0 = -1900 + i * 560 + hsh(i, 71) * 160, top = 300 + hsh(i, 72) * 900, zf = 5200 + (i % 2) * 1800, p = PJ(x0, -top, zf), q = PJ(x0 + 330, 600, zf); ctx.fillStyle = cssc(mixc(mixc([176, 178, 190], [150, 100, 136], k), [255, 226, 190], (i % 2) * .35)); ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]); ctx.fillStyle = 'rgba(40,30,60,.14)'; ctx.fillRect(p[0] + (q[0] - p[0]) * .72, p[1], (q[0] - p[0]) * .28, q[1] - p[1]); }
    const sol = PJ(V.PX0 - 60, -150, z), rg = ctx.createRadialGradient(sol[0], sol[1], 0, sol[0], sol[1], 260 * s); rg.addColorStop(0, 'rgba(255,246,214,.8)'); rg.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = rg; ctx.fillRect(a[0], a[1], w, h); }
  if (o.fuera) for (const A of o.fuera) venAvionMN(A[0], A[1], A[2], A[3], A[4], A[5], A[6] ?? 1);
  /* la hoja, con su cristal */
  { const th = Math.min(1.45, ab * 1.2), L = V.PX1 - V.PX0 - 12, hx = V.PX0 + 6, x1 = hx + L * Math.cos(th), z1 = z + L * Math.sin(th), P = [PJ(hx, -V.PY1 + 3, z), PJ(x1, -V.PY1 + 3, z1), PJ(x1, -V.PY0 - 3, z1), PJ(hx, -V.PY0 - 3, z)];
    ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = 'rgba(206,222,238,.34)'; ctx.fill(); ctx.strokeStyle = mar; ctx.lineWidth = Math.max(1 / U, 3 * s); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(lerp(P[0][0], P[1][0], .3), lerp(P[0][1], P[1][1], .3)); ctx.lineTo(lerp(P[0][0], P[1][0], .52), lerp(P[0][1], P[1][1], .52)); ctx.lineTo(lerp(P[3][0], P[2][0], .34), lerp(P[3][1], P[2][1], .34)); ctx.lineTo(lerp(P[3][0], P[2][0], .12), lerp(P[3][1], P[2][1], .12)); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = 'rgb(214,206,196)'; ctx.lineWidth = Math.max(1 / U, 2.4 * s); ctx.strokeRect(a[0], a[1], w, h); }
/* la luz que entra por la ventana abierta */
function venLuzMN(t, ab) { if (ab <= .02) return; const V = VEN_MN, z = V.PZ - 2; if (typeof luzVentana === 'function') luzVentana(t, { pts: [[V.PX0, -V.PY1, z], [V.PX1, -V.PY1, z], [V.PX1, -V.PY0, z], [V.PX0, -V.PY0, z]], dir: [.16, .5, -1], a: .09 * ab, dust: 36, col: [255, 224, 164] });
  if (z - CAM.z > 40) { const p = PJ(-760, -180, z); LGT(p[0], p[1], 300 * PS(z), '255,226,170', .3 * ab); } }
/* los papeles que se lleva el viento de la mesa de al lado (y se quedan en la moqueta) */
function venPapelesMN(put_, t, t0) { const a = t - t0; if (a < 0) return; for (let i = 0; i < 9; i++) { const u = a - i * .06; if (u < 0) continue; const dur = 1.5 + hsh(i, 61) * 1.3, k = clamp(u / dur), e = 1 - (1 - k) * (1 - k),
    x = -700 + hsh(i, 62) * 60 + (40 + hsh(i, 64) * 230) * e, z = 974 - hsh(i, 63) * 10 - (8 + hsh(i, 65) * 52) * e, y = lerp(70, .6, k * k) + Math.sin(k * PI) * (36 + hsh(i, 66) * 70);
    put_(z, () => { if (k >= 1) { if (typeof formularioMN === 'function') formularioMN(x, .6, z, 1, { rot: hsh(i, 67) * 6, dorso: i % 3 === 0 }); else venHojaMN(x, 1, z, 0, .3); } else venHojaMN(x, y, z, u * (3 + hsh(i, 68) * 4) * (i % 2 ? 1 : -1), Math.cos(u * (5 + hsh(i, 69) * 5) + i)); }); } }
/* la foto y el 7-B, pequeños, en la mano (0: la foto · 1: el formulario) */
function venEnManoMN(x, y, z, que, rot = 0) { if (z - CAM.z < 30) return; const p = PJ(x, -y, z), s = PS(z); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  if (que) { ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-5.5 * s, -8 * s, 11 * s, 16 * s); ctx.fillStyle = 'rgba(120,122,134,.9)'; for (let i = 0; i < 4; i++) ctx.fillRect(-4 * s, (-6 + i * 2.6) * s, 8 * s, .7 * s); ctx.fillStyle = 'rgba(196,44,50,.85)'; ctx.fillRect(-3.4 * s, 4.2 * s, 7 * s, 1.6 * s); }
  else { ctx.fillStyle = 'rgb(250,248,242)'; ctx.fillRect(-7 * s, -5.4 * s, 14 * s, 10.8 * s); ctx.fillStyle = 'rgb(56,40,96)'; ctx.fillRect(-6 * s, -4.4 * s, 12 * s, 8 * s); const C = ['255,96,110', '255,190,70', '110,220,150', '96,180,255', '250,130,220']; for (let i = 0; i < 9; i++) { ctx.fillStyle = `rgb(${C[i % 5]})`; ctx.fillRect((-5.4 + hsh(i, 91) * 10) * s, (-4 + hsh(i, 92) * 6.6) * s, 1.4 * s, 1.4 * s); } ctx.fillStyle = 'rgb(255,214,120)'; ctx.fillRect(-1.6 * s, -.4 * s, 3.2 * s, 3.6 * s); }
  ctx.restore(); }
/* ---------- la sala ---------- */
/* el plan de cada mesa (r: su turno; las cuatro primeras son las que hablan): hasta `mira` sella al compás; se queda mirando; en t0 coge un
   formulario y escribe; en tf lo pliega; en tr tiene su avión; desde tl los va echando a volar (uno cada `per` segundos) */
let AVI_S_MN = null;
function aviPlanMN() { if (AVI_S_MN) return AVI_S_MN; const A = MNAVI, T = venTiemposMN(), N = VEN_MN.N, D = [0, .75, 1.25, 1.6, 1.88, 2.1, 2.3, 2.47, 2.62], M = new Map(), resto = [];
  for (const z of OF.ROWS) for (const x of OF.COLS) if (!N.some(n => n[0] === x && n[1] === z)) resto.push([x, z]); resto.sort((a, b) => Math.hypot(a[0] + 760, a[1] - 1000) - Math.hypot(b[0] + 760, b[1] - 1000));
  const fijo = [[T.paf, A.coge + .45, A.marE + .1], [A.despacio, A.mar - .3, A.silbarE + .1], [A.nopone, A.silbar - .6, A.siestaE + .1], [A.coge, A.siesta - .6, A.nombreE + .1]];
  N.concat(resto).forEach(([x, z], r) => { const f = fijo[r], t0 = f ? f[1] : A.cadena + .15 + (r - 4) * .27, tf = f ? f[2] : t0 + 1.5;
    M.set(x + '|' + z, { r, x, z, mira: f ? f[0] : t0 - .5, t0, tf, tr: tf + .9, tl: T.salen + (r < 9 ? D[r] : 2.62 + (r - 8) * .13), per: 1 + hsh(r, 9) * .5, id: r === 1 || r === 3 || r === 9 ? 'becarioA' : 'becario' }); });
  return AVI_S_MN = M; }
/* lo de encima de una mesa según lo que hace su becario (fase 0 sella · 1 mira · 2 escribe · 3 pliega · 4 con su avión) */
function aviMesaMN(x, z, i, t, M, fase, g) { if (typeof ssPapeles !== 'function' || z - 34 - CAM.z < 26) return; ssPapeles(x - 8, 59, z - 2, fase > 1 ? 3 + (i % 3) : 4 + (i % 4));
  ssSello(fase > 1 ? x + 52 : x + 16, 52, fase > 1 ? z - 10 : z - 4, fase > 1 ? .5 : g >= 0 ? g : 1);
  if (fase === 2) { const e = t - M.t0, k = sm(seg(e, .1, .5)), hx = lerp(x - 8, x - 44, k), hz = lerp(z - 2, z - 16, k); if (typeof formularioMN === 'function') formularioMN(hx, 59.4 + Math.sin(k * PI) * 8, hz, 1.1, { rot: .12 + (1 - k) * 2, dorso: e > .35 }); else venHojaMN(hx, 60, hz, 0, .3);
    if (e > .6 && hz - CAM.z > 30) { const p = PJ(hx - 4 + ((e * 2.2) % 1) * 9, -62, hz), s = PS(hz); ctx.strokeStyle = 'rgb(38,52,120)'; ctx.lineWidth = Math.max(1 / U, 1.3 * s); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 4 * s, p[1] - (9 + Math.sin(t * 30) * 1.2) * s); ctx.stroke(); } }
  else if (fase === 3) { const u = seg(t, M.tf, M.tr); if (u < .35) venHojaMN(x - 44, 60 + u * 6, z - 16, .12, .3 * (1 - u / .35) + .08); venAvionMN(x - 44, 62 + Math.abs(Math.sin(u * PI * 3)) * 3, z - 16, -.4, 0, i % 5, lerp(.5, .95, u), { posado: u > .8, a: clamp(u / .3) }); } }
/* un becario en cada mesa, como en «Quien firma, manda» (sentado en (x − 26, 32, z + 40), todos sellando al compás de la música).
   o.habla: el turno del que habla (su boca y la caja de diálogo); o.cara(r, fase) → opciones de cara extra */
function aviSalaMN(put_, t, T, o = {}) { const P = aviPlanMN(), pulso = (((t - T.g0 + .08) / T.paso) % 1 + 1) % 1 * T.paso / .16; let i = 0;
  for (const z of OF.ROWS) for (const x of OF.COLS) { i++; const M = P.get(x + '|' + z), bx = x - 26, bz = z + 40, fase = t < M.mira ? 0 : t < M.t0 ? 1 : t < M.tf ? 2 : t < M.tr ? 3 : 4, habla = o.habla === M.r, g = fase === 0 && pulso < 1 ? pulso : -1, ii = i;
    const f = { blink: blinkAt(t, i), talk: habla ? hablaTP(M.id, t) : false }; let y = 32, flip = false, mano = 0;
    if (fase === 0) y -= g >= 0 ? 3 : 0;
    else if (fase === 1) { f.wide = true; f.blink = false; flip = true; y += 5 * sm(seg(t, M.mira, M.mira + .2)); }
    else if (fase === 2) { const e = t - M.t0; f.blink = !habla && e > .5 && Math.floor(t * 2.4 + i) % 4 > 0; y += e < .5 ? Math.sin(e / .5 * PI) * 5 : habla ? 3 : -1.5 + Math.sin(t * 22 + i) * .4; flip = habla; }
    else if (fase === 3) { f.happy = true; y += Math.abs(Math.sin((t - M.tf) * 9)) * 1.6; }
    else { f.happy = true; flip = true; const c = (t - M.tl) / M.per, fr = c - Math.floor(c); y += t < M.tl ? 7 + Math.sin(t * 5 + i) * 1.5 : fr < .22 ? 5 + Math.sin(fr / .22 * PI) * 10 : 5; mano = t < M.tl || fr > .5 ? 1 : 0; }
    if (o.cara) Object.assign(f, o.cara(M.r, fase) || {});
    const yy = y; if (bz - CAM.z > 26) actor(put_, M.id, f, bx, yy, bz, { flip, noMark: !habla, h: ALTO.becario ?? 56, after: mano ? () => venAvionMN(bx - 12, yy + 64, bz - 2, 2.5, .3, ii % 5, .9) : null });
    put_(z - 36 - i * .01, () => aviMesaMN(x, z, ii, t, M, fase, g)); } }
/* los aviones en el aire: de cada mesa a la ventana abierta y afuera. Devuelve los que ya han salido (los pinta la ventana, recortados a su hueco).
   o.extra: n aviones más que llegan del resto de la planta (de detrás de la cámara) */
function aviVuelosMN(put_, t, T, o = {}) { const P = aviPlanMN(), fuera = [];
  const uno = (sx, sy, sz, tl, per, seed) => { if (t < tl) return; const dist = Math.hypot(sx + 765, sz - 1000), D = .45 + dist / 520, k1 = Math.floor((t - tl) / per);
    for (let k = k1; k >= 0 && k > k1 - 5; k--) { const u = (t - tl - k * per) / D; if (u > 1.5) break; if (u <= 0) continue; const h1 = hsh(seed, k * 3.1 + 1), h2 = hsh(seed, k * 3.1 + 2), wx = -765 + (h1 - .5) * 120, wy = 176 + (h2 - .5) * 66, e = u < 1 ? u : 1 + (u - 1) * 1.8,
        x = lerp(sx, wx, e) + Math.sin(u * 7 + h1 * 9) * 12 * (1 - Math.min(1, u)), z = lerp(sz, 1000, e), y = lerp(sy, wy, Math.min(1, e)) + Math.sin(Math.min(1, u) * PI) * (22 + 44 * h2) * Math.min(1, dist / 420) + (u > 1 ? (u - 1) * 70 : 0),
        A = [x, y, z, Math.atan2(1000 - sz, wx - sx), .3 * Math.cos(u * PI), (seed + k) % 5]; if (z > 998) fuera.push([...A, 1.25]); else put_(z, () => venAvionMN(A[0], A[1], A[2], A[3], A[4], A[5], 1.25)); } };
  for (const M of P.values()) uno(M.x - 38, 98, M.z + 36, M.tl, M.per, M.r * 7 + 3);
  for (let j = 0; j < (o.extra ?? 0); j++) uno(-880 + hsh(j, 81) * 1780, 60 + hsh(j, 82) * 80, 560 + hsh(j, 85) * 260, T.salen + .2 + hsh(j, 83) * 1.7, .7 + hsh(j, 84) * .6, 200 + j);
  return fuera; }
/* la megafonía de la planta: la bocina, sujeta a un montante del ventanal */
function aviBocinaMN(t, suena) { const [x, y, z] = VEN_MN.BOC; if (z - CAM.z < 30) return; if (typeof bocinaMN === 'function') { bocinaMN(t, x, y, z, { suena }); return; }
  const p = PJ(x, -y, z), s = PS(z), v = suena > .02 ? Math.sin(t * 60) * .6 * s : 0; ctx.fillStyle = 'rgb(88,92,102)'; ctx.fillRect(p[0] - 7 * s, p[1] - 7 * s, 14 * s, 14 * s); ctx.fillStyle = 'rgb(142,146,156)'; ctx.beginPath(); ctx.moveTo(p[0] - 8 * s, p[1] - 6 * s); ctx.lineTo(p[0] + 8 * s, p[1] - 6 * s); ctx.lineTo(p[0] + 20 * s, p[1] + 16 * s + v); ctx.lineTo(p[0] - 20 * s, p[1] + 16 * s + v); ctx.closePath(); ctx.fill(); }
/* la planta, con la luz de la tarde: la sala, la bocina, el tinte del ventanal y la ventana. o: tarde, ab, tiembla, fuera, habla, cara, bocina, items, fx */
function aviOficinaMN(t, T, o = {}) { const todas = OF.ROWS.flatMap(z => OF.COLS.map(x => [x, z]));
  oficinaMN(t, { hour: o.hour ?? 17.33, libres: todas, sellan: 0, fx: tt => { venLuzMN(t, o.ab ?? 0); if (o.fx) o.fx(tt); }, items: put_ => {
    put_(999.8, () => { venTinteMN(o.tarde ?? .3); aviBocinaMN(t, o.bocina ?? 0); }); put_(999.6, () => venVentanaMN(t, o.ab ?? 0, { tiembla: o.tiembla, tarde: o.tarde, fuera: o.fuera }));
    if (typeof tuboMN !== 'function' && typeof ofiTuboMN === 'function') put_(MNV.TUBO.z, () => ofiTuboMN(t, MNV.TUBO.x, MNV.TUBO.z, {}));
    aviSalaMN(put_, t, T, o); if (o.items) o.items(put_); } }); }

/* =========================== LA VENTANA =========================== */
function sceneVentanaMN(t) { T_TP = t; SOL.on = 0; const S = MNVEN, V = VEN_MN, T = venTiemposMN(), paf = T.paf, ap = t - paf, ab = ap >= 0 ? 1 - Math.exp(-ap * 8) * Math.cos(ap * 15) : 0, [bx0, bz0] = V.B0, [lx0, lz0] = V.L0;
  /* ----- el avión ya está fuera: la Torre, y él planeando sobre Rejilla ----- */
  if (t >= T.tema) { venFueraMN(t, T.tema - .3, S.END); return; }
  /* ----- los insertos a pantalla completa (no hace falta la oficina debajo) ----- */
  const tIns = S.escribe - .3;
  if (t >= tIns + .14 && t < S.yahora - .14) { fill('#000'); venFondoMN(1);
    if (t < S.pliega) { const e = seg(t, T.escribe, S.pliega - .35), v = seg(t, T.escribe - .2, T.escribe - .03), o = { w: 520, y: .5, rot: lerp(-.05, .025, sm(v)) };
      if (typeof formularioPantMN === 'function') { if (v < .5) formularioPantMN(t, { ...o, sellos: 3, falta: 1, a: 1 - v * 2 }); else formularioPantMN(t, { ...o, dorso: 'Desayunar despacio.', escribe: e, a: v * 2 - 1 }); }
      else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const w = H * .5, h = w * 1.415; ctx.translate(W / 2, H / 2); ctx.fillStyle = 'rgb(248,246,238)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgb(38,52,120)'; ctx.font = `700 ${w * .13}px "Caveat", cursive`; ctx.textAlign = 'center'; const s = 'Desayunar despacio.'; ctx.fillText(s.slice(0, Math.round(e * s.length)), 0, -h * .1); ctx.restore(); T0(); } }
    else { /* los seis pasos del pliegue en los cinco golpes de la música (el cuarto golpe lleva los dos bordes) */
      const P = typeof PLIEGUES_MN !== 'undefined' ? PLIEGUES_MN : [.07, .285, .445, .58, .71, .83], q = T.pl, K = [[S.pliega, 0]];
      [[q[0], 0, .14, P[0]], [q[1], .16, .3, P[1]], [q[2], .32, .46, P[2]], [q[3] - .04, .48, .59, P[3]], [q[3] + .22, .61, .72, P[4]], [q[4], .74, .84, P[5]]].forEach(([c, a0, a1, am]) => { K.push([c - .16, a0], [c, am], [c + .08, a1]); }); K.push([S.yahora - .3, 1]);
      let a = 0; for (let i = 0; i < K.length - 1; i++) if (t >= K[i][0]) a = lerp(K[i][1], K[i + 1][1], seg(t, K[i][0], K[i + 1][0]));
      if (typeof plieguesPantMN === 'function') plieguesPantMN(t, a, {}); else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(248,246,238)'; const w = H * .5 * (1 - a * .5); ctx.fillRect(W / 2 - w / 2, H / 2 - w * .7 * (1 - a * .6), w, w * 1.4 * (1 - a * .6)); ctx.restore(); T0(); } }
    postFx(t, { tone: [252, 240, 222], vig: .45 }); fadeTo('#000', Math.max(1 - seg(t, tIns + .14, tIns + .3), seg(t, S.yahora - .3, S.yahora - .14)) * .9); return; }
  /* ----- quién está dónde ----- */
  /* Lina: en su sitio; saca la foto y luego el 7-B; va a la ventana, se sube al radiador, dos tirones, y se baja */
  const tW = S.volarE, tD = S.noseabren - .34, LI = rutaCB(t, [[tW, lx0, lz0], [tW + .26, -735, 890], [tW + .42, V.LW[0], 962]]), lSube = seg(t, tW + .42, tW + .7), lBaja = seg(t, tD, tD + .32);
  let lx = LI.x, lz = LI.z, ly = 0, lTir = 0; if (lSube > 0) { lz = lerp(962, V.LW[1], lSube); ly = V.CY * lSube + Math.sin(lSube * PI) * 16; }
  for (const c of T.tir) { const u = (t - c + .16) / .5; if (u > 0 && u < 1) { ly += Math.sin(Math.min(1, u / .5) * PI / 2) * 13 * (u < .7 ? 1 : (1 - u) / .3); lx += Math.min(1, u / .3) * 14 * (u < .7 ? 1 : (1 - u) / .3); lTir = u; } }
  if (lBaja > 0) { lx = lerp(V.LW[0], V.LW2[0], lBaja); ly = V.CY + Math.sin(lBaja * PI) * 7; }
  const lAnda = LI.mueve, lAgacha = Math.sin(seg(t, paf - .1, paf + .5) * PI), tiembla = T.tir.reduce((m, c) => { const u = t - c; return u > 0 && u < .4 ? Math.sin(u * 70) * 2.2 * (1 - u / .4) : m; }, 0);
  /* la 48: junto a la máquina; al final va a la ventana, se sube al radiador y lo echa a volar */
  const tB = S.esosiE - 1.15, BA = rutaCB(t, [[tB, bx0, bz0], [tB + .4, -748, 866], [tB + .8, -748, 940], [tB + 1.05, V.BW[0], 962]]), bSube = seg(t, S.vuela - .24, S.vuela + .1), tiro = seg(t, T.avion - .22, T.avion + .25);
  const bx = BA.x, bz = bSube > 0 ? lerp(962, V.BW[1], bSube) : BA.z, by = (bSube > 0 ? V.CY * bSube + Math.sin(bSube * PI) * 16 : 0) + (tiro > 0 && tiro < 1 ? (tiro < .45 ? -3 * Math.sin(tiro / .45 * PI) : 9 * Math.sin((tiro - .45) / .55 * PI)) : 0);
  const conAvion = t >= S.yahora - .2 && t < T.avion, pi0 = S.piensa, pensando = venEnMN(t, pi0, S.despacio);
  /* Ramiro: dormido de pie en el radiador; abre un ojo; corre por el radiador, salta, ¡PAF!, y se queda en el alféizar */
  const tR = paf - .58, [rx0, rz0] = V.RAM, rCorre = seg(t, tR, tR + .18), rSalto = seg(t, tR + .18, paf), rCae = seg(t, paf, paf + .36), despierto = t > S.noseabrenE + .08;
  /* Fermín, a su lado, con su café */
  const [fx0, fz0] = V.FER;
  /* ----- las cámaras ----- */
  const tab = cEncXCB(-690, 1000, 2.05, -180, -240, -640, 560, -180), dos = cEncXCB(-778, 815, 5.0, -32, 115, -770, 600, -60), dosT = cEncXCB(-792, 812, 5.6, -32, 110, -770, 600, -56),
    b48C = cuTP('b48', bx0, bz0, 1.3, { d: 180, dx: 26 }), b48P = cuTP('b48', bx0, bz0, 1.42, { d: 180, dx: 22 }), linC = cuTP('lina', lx0, lz0, 1.35, { d: 125, dx: 30, sy: 125 }), linM = cuTP('lina', lx0, lz0, 1.15, { d: 125, dx: 60 }),
    ventW = cEncXCB(-700, 995, 2.7, -140, 60, -700, 838, -140), b48N = cuTP('b48', bx0, bz0, 1.2, { d: 180, dx: 60 }), ventM = cEncXCB(-735, 995, 4.1, -125, 72, -720, 838, -125), ramC = cuTP('ramiro', rx0, rz0, 1.25, { y: V.CY, d: 100 }), ramV = cuTP('ramiro', V.RS[0], V.RS[1], 1.35, { y: V.SY, d: 110, sy: 262 }),
    tiemblaCam = ap >= 0 && ap < .5 ? Math.sin(ap * 80) * 9 * (1 - ap / .5) : 0;
  const cam = planoTP(t, [[S.A, venLentoMN(tab, S.A, S.fuiste, 1.02)], [S.fuiste - .14, dos], [S.foto - .15, linC], [S.antes - .15, b48C], [S.nada - .15, dosT], [S.permiso - .17, venLentoMN(linM, S.permiso, S.ocurreE, 1.09)], [S.tampoco - .15, b48C],
    [S.queharias - .15, venLentoMN(dos, S.queharias, S.noseE, 1.05)], [S.pequena - .15, linC], [pi0 - .2, venLentoMN(b48P, pi0, S.despacioE, 1.1)], [S.escribelo - .15, dosT], [S.yahora - .14, b48C], [S.volar - .14, linC],
    [tW + .3, ventM], [S.noseabren - .12, b48N], [S.noseabrenE - .04, ramC], [tR - .1, ventW], [S.esosi - .16, venLentoMN(ramV, S.esosi, S.esosiE, 1.05)], [S.vuela - .14, ventM]]);
  camSet({ ...cam, tx: (cam.tx ?? 0) + tiemblaCam, ty: (cam.ty ?? 0) + tiemblaCam * .4 });
  fill('#000');
  /* el avión de la 48, de su mano al cielo */
  const vuelo = t >= T.avion ? (() => { const u = (t - T.avion) / .5, e = Math.min(1.6, u), x = lerp(bx - 10, -792, Math.min(1, e)) - Math.max(0, e - 1) * 40, y = lerp(V.CY + 44, 196, Math.min(1, e * e * .4 + e * .6)) + Math.max(0, e - 1) * 46, z = lerp(V.BW[1] - 3, 1002, Math.min(1, e)) + Math.max(0, e - 1) * 260; return [x, y, z, 2.3, .5 - e * .3, 0]; })() : null;
  const foto = pulsoTP(t, S.foto + .95, S.vifotoE + .22, .28, .22), saca = seg(t, S.foto + .15, S.foto + .75), saca7 = seg(t, S.escribelo + .25, S.escribelo + .7), da7 = seg(t, S.escribelo + .75, S.escribe - .28);
  aviOficinaMN(t, T, { hour: 17.33 + (t - S.A) / 3600, tarde: .3, ab, tiembla, fuera: vuelo && vuelo[2] > 998 ? [[...vuelo, 1.5]] : null,
    cara: (r, fase) => r === 0 && fase === 1 ? { wide: ap < 2.5 } : null, items: put_ => {
    /* el chorro del café y su vapor */
    { const [cx, cz] = [OF.CAFE.x, OF.CAFE.z], e = t - S.cafe - .3; if (e > 0 && e < 1.7) put_(cz - 33, () => { const p = PJ(cx, -84, cz - 32), q = PJ(cx, -59, cz - 32), s = PS(cz - 32); ctx.fillStyle = 'rgba(120,92,72,.9)'; ctx.fillRect(p[0] - 1.2 * s, p[1], 2.4 * s, (q[1] - p[1]) * Math.min(1, e / .15)); });
      if (e > 1 && e < 6) put_(cz - 33.5, () => { for (let i = 0; i < 3; i++) { const w = ((e * .5 + i / 3) % 1), p = PJ(cx + Math.sin(w * 5 + i * 2) * 3, -(62 + w * 20), cz - 32), s = PS(cz - 32); ctx.fillStyle = `rgba(240,236,230,${.3 * Math.sin(w * PI) * clamp((6 - e) / 2)})`; ctx.beginPath(); ctx.arc(p[0], p[1], (2 + w * 3) * s, 0, TAU); ctx.fill(); } }); }
    venPapelesMN(put_, t, paf + .05);
    /* la 48 */
    { const coge = Math.sin(seg(t, S.cafe + 2.1, S.cafe + 2.5) * PI) * 6, f = { vaso: t >= S.cafe + 2.3 && t < S.escribelo + .8, sad: venEnMN(t, S.tampoco - .3, S.queharias + .3) || venEnMN(t, S.nose - .1, S.pequena) || venEnMN(t, pi0 + .35, pi0 + 1.2) || venEnMN(t, S.noseabren - .2, paf - .3),
        wide: venEnMN(t, S.foto + 1, S.vifoto) || venEnMN(t, S.yahora - .2, S.yahoraE + .2) || venEnMN(t, paf - .05, paf + 1.4), blush: venEnMN(t, T.nota - .05, S.escribe), happy: venEnMN(t, S.despacioE - .9, S.escribe) || t > S.esosi + .4,
        ...(pensando ? { blink: venEnMN(t, pi0 + 2.25, pi0 + 2.85) || venEnMN(t, pi0 + .32, pi0 + .42) } : {}), ...(BA.mueve ? andarTP(t, .16) : {}) }, flip = pensando ? venEnMN(t, pi0 + 1.3, pi0 + 2.15) : BA.mueve ? BA.dir < 0 : t > tB,
        yy = by + coge - (pensando ? Math.sin(seg(t, pi0 + 2.2, pi0 + 2.9) * PI) * 1.6 : 0);
      vecTP(put_, t, 'b48', f, bx, bz, { y: yy, flip, shadow: yy < 30, after: () => { if (yy > 30) venSombraMN(bx, V.CY, bz); if (conAvion) { const lev = tiro > 0 ? 14 * sm(seg(tiro, 0, .45)) : 0; venAvionMN(bx + (flip ? -17 : 17), yy + 26 + lev + Math.sin(t * 2.2) * .6, bz - 3, flip ? 2.3 : .5, .25, 0, .85); } } }); }
    if (vuelo && vuelo[2] <= 998) put_(vuelo[2], () => venAvionMN(vuelo[0], vuelo[1], vuelo[2], vuelo[3], vuelo[4], 0, 1.5));
    /* Lina (en el plano de Ramiro en el alféizar no asoma) */
    if (!venEnMN(t, S.esosi - .16, S.vuela - .14)) { const mira = venEnMN(t, S.permiso - .3, S.tampoco - .2), f = { happy: venEnMN(t, S.vifoto - .2, S.antes) || venEnMN(t, S.pequena - .2, pi0 + .5) || venEnMN(t, S.despacioE - .4, tW + .3), sad: venEnMN(t, S.nada - .3, S.permiso - .2) || venEnMN(t, T.tir[1] + .5, paf - .1),
        wide: venEnMN(t, S.ocurre - .15, S.ocurreE + .3) || lTir > 0 || venEnMN(t, paf - .1, paf + 1.6), ...(lAnda ? andarTP(t, .1) : {}) }, flip = lAnda ? LI.dir < 0 : lSube > 0 && lBaja <= 0 ? false : !mira;
      venLinaMN(put_, t, f, lx, lz, { y: ly, flip, vaso: t < S.foto - .1, sy: lAgacha > .05 && lBaja >= 1 ? 1 - lAgacha * .16 : 0, after: () => {
        if (saca > 0 && t < S.antes - .15) venEnManoMN(lx - 19, 8 + 20 * sm(saca) + Math.sin(saca * PI) * 8, lz - 3, 0, -.12);
        if (saca7 > 0 && da7 < 1) { const p = arcoCB([lx - 19, 8 + 20 * sm(saca7), lz - 3], [bx + 20, 26, bz - 3], sm(da7), 16); venEnManoMN(p[0], p[1], p[2], 1, -.1 + da7 * .5); } } }); }
    /* Ramiro */
    if (t < tR) venRamMN(put_, t, { blink: !despierto, angry: despierto }, rx0, rz0, { y: V.CY, flip: true });
    else if (t < paf + .36 && ELENCO.ramiroKF) { const p = t < tR + .18 ? [lerp(rx0, -556, rCorre), V.CY + Math.abs(Math.sin(rCorre * PI * 2)) * 4, rz0] : t < paf ? arcoCB([-556, V.CY, rz0], V.KICK, rSalto, 44) : arcoCB(V.KICK, [V.RS[0], V.SY, V.RS[1]], rCae, 22), pose = t < tR + .18 ? 'guard' : t < tR + .32 ? 'tuck' : t < paf + .12 ? 'kick' : 'guard';
      luchador(put_, 'ramiroKF', { p: pose, spy: true, angry: true, ...(t < tR + .18 ? waddle(t, .07) : {}) }, p[0], p[1], p[2], { flip: true, rot: pose === 'kick' ? -.18 : pose === 'tuck' ? -rSalto * 9 : 0, noMark: true, shadow: false, after: () => posMark('ramiro', p[0], p[1], p[2], 46) }); }
    else venRamMN(put_, t, { angry: t < S.esosi - .5 }, V.RS[0], V.RS[1], { y: V.SY, flip: t > S.esosi - .6 });
    /* Fermín (en el plano de Lina mirando a la sala quedaría medio tapado por la mampara: no sale) */
    if (!venEnMN(t, S.permiso - .17, S.tampoco - .15)) vecTP(put_, t, 'fermin', { worry: t < paf, wide: venEnMN(t, paf - .1, paf + 1.5), happy: t > paf + 1.5 }, fx0 + trem(t, .25), fz0, { y: V.CY, flip: true, shadow: false, after: () => { venSombraMN(fx0, V.CY, fz0); if (typeof ssCafe === 'function' && fz0 - CAM.z > 30) ssCafe(fx0 - 20, V.CY + 20, fz0 - 2, 1, t); } });
    /* los tirones y la patada */
    put_(960, () => { T.tir.forEach((c, i) => ono(i ? '¡ÑEEC!' : '¡ÑEC!', t, c, -690, 150 + i * 14, 990, '#e8ecf4', .5)); if (ap >= 0 && ap < .3) chispaGolpe(t, paf, V.KICK[0], V.KICK[1], V.KICK[2] - 4, '255,244,190'); });
  } });
  postFx(t, { tone: [252, 240, 222], vig: .45 });
  if (ap >= 0 && ap < .9) { onomaGO(t, paf, '¡PAF!', .66, .3, '255,236,150'); if (ap < .12) venVeloMN(.5 * (1 - ap / .12), '255,244,214'); }
  /* la foto de la fiesta: lo único de color en toda la planta */
  if (foto > 0) { venVeloMN(foto * .72); const w = Math.min(W * .5, H * .8), cx = W / 2, cy = H * (.385 + (1 - foto) * .05), rot = -.03 + Math.sin(t * .7) * .008;
    if (typeof fotoFiestaPantMN === 'function') fotoFiestaPantMN(cx, cy, w, { rot, a: foto }); else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = foto; ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = 'rgb(250,248,242)'; ctx.fillRect(-w / 2, -w * .375, w, w * .75); ctx.fillStyle = 'rgb(255,150,90)'; ctx.fillRect(-w * .46, -w * .33, w * .92, w * .6); ctx.restore(); T0(); }
    if (foto > .3) POS.lina = 0; }
  fadeTo('#000', 1 - seg(t, S.A, S.A + .5)); if (t >= tIns - .02 && t < tIns + .14) fadeTo('#000', seg(t, tIns - .02, tIns + .14) * .9); if (t < S.yahora + .02 && t > S.pliega) fadeTo('#000', (1 - seg(t, S.yahora - .14, S.yahora + .02)) * .9); }
/* el avión, ya fuera: la ventana de la planta 30 de la Torre y él planeando sobre Rejilla; la cámara lo sigue y se abre.
   t0: el segundo en que asoma; t1: fin del plano. En la ventana, la 48 */
function venFueraMN(t, t0, t1) { const u = seg(t, t0, t1), a = t - t0; fill('#000');
  if (typeof drawTorreMN !== 'function' || typeof TORRE_MN === 'undefined') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(122,74,134)'); g.addColorStop(.7, 'rgb(252,166,102)'); g.addColorStop(1, 'rgb(255,212,150)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0();
    if (typeof avionPantMN === 'function') avionPantMN(W * (.62 - u * .3), H * (.5 + Math.sin(a * 1.6) * .05), H * .16, 0, { dir: -1 }); postFx(t, { tone: [255, 236, 214], vig: .5 }); return; }
  /* la cámara sale de la ventana y se abre hasta dejar la Torre a la derecha y el cielo de Rejilla delante; el avión viene hacia nosotros y hacia la izquierda */
  const T = TORRE_MN, v = T.ventana(T.V30[0], T.V30[1]), e = u * u * (3 - 2 * u) * .55 + (1 - Math.pow(1 - u, 2)) * .45 * u, ps = Math.exp(lerp(Math.log(3.2), Math.log(.2), e));
  camSet(T.enc(lerp(v[0] - 20, v[0] - 2300, e), lerp(v[1] - 4, v[1] - 1500, e), ps, 0, 0));
  let vp = null;
  drawTorreMN(t, { hora: 'tarde', planta100: 0, luces: .1, abiertas: .0004, aviones: 0, fx: () => { aviAsomaMN(t, T.V30[1], 'b48', { happy: true, blink: blinkAt(t, 2) }, { bob: Math.max(0, Math.sin(t * 3)) * .05 }); vp = toPx(PJ(v[0] - 30, v[1] - 6, T.Z)); } });
  if (vp && typeof avionPantMN === 'function') { const k = sm(seg(a, 0, 2.2)), x = lerp(vp[0], W * (.5 - .16 * seg(a, 1, t1 - t0)), k) + Math.sin(a * 1.1) * W * .012 * k, y = lerp(vp[1], H * (.47 + Math.sin(a * 1.7 + .6) * .035), k) - Math.sin(Math.min(1, a / 1.2) * PI) * H * .05, L = H * lerp(.035, .2, sm(seg(a, .15, 3.4)));
    avionPantMN(x, y, L, -.1 + Math.cos(a * 1.7 + .6) * .1, { dir: -1, rumbo: lerp(.9, .25, k), elev: lerp(.2, .5, k), alabeo: Math.sin(a * 1.3) * .25, col: 0, a: clamp(a / .15) }); }
  postFx(t, { tone: [255, 236, 214], vig: .5 }); fadeTo('#fff', (1 - seg(t, t0 + .3, t0 + .5)) * .25); }
/* en la Torre por fuera: quien se asoma a una ventana de la planta 30 (col: su columna). Tapa al becario que pinta drawTorreMN y pone el suyo
   (la parte de arriba del sprite: o.frac). Devuelve la y de pantalla (px) para la caja de diálogo */
function aviAsomaMN(t, col, id, f, o = {}) { if (typeof TORREX_MN === 'undefined' || !TORREX_MN.G || !TORREX_MN.G.vent) return null; const T = TORRE_MN, v = TORREX_MN.G.vent[(T.V30[0] - 1 - T.P0 + (o.piso ?? 0)) * T.COLS + col]; if (!v) return null;
  const s = PS(T.Z), p0 = PJ(T.X, 0, T.Z), P = (x, y) => toPx([p0[0] + x * s, p0[1] + y * s]), pal = TORRE_PAL_MN.tarde, px = s * U, xl = v.p[6], xr = v.p[4], a = P(xl, v.yt + v.h * .29), b = P(xr, v.yb - 3); if (b[0] < 0 || a[0] > W || b[1] < 0 || a[1] > H) return null;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = cssc(pal.hueco); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const c = elencoCanvas(ELENCO[id] ? id : 'becario', f), frac = o.frac ?? .56, filas = Math.round(c.height * frac), alto = v.h * (.7 + (o.bob ?? 0)) * px, cell = alto / filas, q = P(v.cx + (o.dx ?? 0) * (xr - xl), v.yb - 2), wS = c.width * cell;
  ctx.beginPath(); ctx.rect(a[0], P(0, v.yt)[1], b[0] - a[0], b[1] - P(0, v.yt)[1]); ctx.clip(); ctx.imageSmoothingEnabled = false; if (o.flip) { ctx.translate(q[0], 0); ctx.scale(-1, 1); ctx.translate(-q[0], 0); }
  ctx.drawImage(c, 0, 0, c.width, filas, Math.round(q[0] - ((c.foot ?? c.width / 2) + .5) * cell), Math.round(q[1] - alto), wS, alto); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const m = P(xl - 2, v.yb - 3), n = P(xr + 2, v.yb + 3); ctx.fillStyle = cssc(pal.mont); ctx.fillRect(m[0], m[1], n[0] - m[0], n[1] - m[1]); ctx.restore(); T0(); return q[1] - alto * .5; }

/* =========================== TRES MIL =========================== */
function sceneAvionesMN(t) { T_TP = t; SOL.on = 0; const S = MNAVI, V = VEN_MN, T = venTiemposMN(), N = V.N;
  /* ----- el cielo lleno ----- */
  if (t >= S.cielo) { fill('#000'); const k = lerp(.5, 1.15, sm(seg(t, S.cielo, T.acorde)));
    if (typeof cieloAvionesMN === 'function') cieloAvionesMN(t, k, { t0: S.cielo - 9 });
    else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(50,46,108)'); g.addColorStop(.6, 'rgb(226,114,116)'); g.addColorStop(1, 'rgb(255,212,150)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); if (typeof bandadaPantMN === 'function') bandadaPantMN(t, S.cielo - 6, { n: 2400, de: [1, .1, 1.2, .9], hacia: [-1, .05], dur: 8, prof: .5 }); }
    postFx(t, { tone: [255, 236, 214], vig: .5 }); fadeTo('#fff', (1 - seg(t, S.cielo, S.cielo + .5)) * .3); fadeTo('#000', seg(t, S.END - 1.0, S.END - .06)); return; }
  /* ----- la Torre por fuera ----- */
  if (t >= T.lleno - .02) { fill('#000'); const cerca = t >= S.tresmil - .25;
    if (typeof drawTorreMN !== 'function' || typeof TORRE_MN === 'undefined') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(122,74,134)'); g.addColorStop(.7, 'rgb(252,166,102)'); g.addColorStop(1, 'rgb(255,212,150)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgb(204,126,112)'; ctx.fillRect(W * .4, H * .08, W * .2, H); ctx.restore(); T0();
      if (typeof bandadaPantMN === 'function') bandadaPantMN(t, T.lleno, { n: 2000, de: [.4, .1, .6, .9], hacia: [-1, -.15], dur: 5, prof: .5 }); }
    else if (!cerca) { const u = seg(t, T.lleno, S.tresmil - .25); camSet(torreCamMN('tarde', lerp(.1, 1, 1 - Math.pow(1 - u, 1.7))));
      drawTorreMN(t, { hora: 'tarde', planta100: 0, luces: .12, abiertas: lerp(.004, 1, Math.pow(u, 1.5)), aviones: lerp(.42, 1, Math.pow(u, .8)), fx: () => aviAsomaMN(t, TORRE_MN.V30[1], 'b48', { happy: true }) }); }
    else { const TM = TORRE_MN, v = TM.ventana(TM.V30[0], TM.V30[1]), u = seg(t, S.tresmil - .25, S.cielo); camSet(TM.enc(v[0] + 50, v[1] - 20, lerp(4.5, 4.0, u), 0, 0));
      drawTorreMN(t, { hora: 'tarde', planta100: 0, luces: .12, abiertas: 1, aviones: 1, fx: () => { const c = TM.V30[1], bob = i => Math.max(0, Math.sin(t * 2.6 + i * 1.7)) * .05;
        const yf = aviAsomaMN(t, c - 1, 'fermin', { wide: t < S.tresmilE + .4, happy: t >= S.tresmilE + .4, talk: hablaTP('fermin', t), blink: blinkAt(t, 5) }, { frac: .5, bob: bob(0) }), yb = aviAsomaMN(t, c, 'b48', { happy: true, blink: blinkAt(t, 2) }, { bob: bob(1) }),
          yl = aviAsomaMN(t, c + 1, 'lina', { happy: true, talk: hablaTP('lina', t), blink: blinkAt(t, 3) }, { bob: bob(2) }), yr = aviAsomaMN(t, c + 2, 'ramiro', ramTP(t, {}), { frac: .6 });
        if (yf !== null) POS.fermin = yf; if (yl !== null) POS.lina = yl; } }); }
    postFx(t, { tone: [255, 236, 214], vig: .5 }); fadeTo('#fff', (1 - seg(t, T.lleno, T.lleno + .45)) * .35); return; }
  /* ----- la planta ----- */
  const P = aviPlanMN(), fin = seg(t, S.cadena, S.salen), tarde = lerp(.45, .85, sm(seg(t, S.A, S.salen))), habla = venEnMN(t, S.mira, S.marE + .3) ? 0 : venEnMN(t, S.silbar - .2, S.silbarE + .2) ? 1 : venEnMN(t, S.siesta - .2, S.siestaE + .2) ? 2 : venEnMN(t, S.nombre - .2, S.nombreE + .4) ? 3 : -1;
  /* la megafonía: habla, se le mete un avión en la bocina y se atasca */
  const dA = t - T.atasca, mega = pulsoTP(t, S.megaf - .05, S.megafE + .2, .15, .5) * (dA < 0 ? 1 : dA < 1.25 ? (Math.floor(dA * 12.8) % 4 < 2 ? 1 : .15) : Math.max(0, 1 - (dA - 1.25) / 2.6) * (Math.floor(dA * (9 - dA * 2)) % 2 ? 1 : .2));
  /* Fermín se acerca por el radiador; Lina, abajo; la 48, en el radiador, junto a la ventana; Ramiro, en el alféizar */
  const FE = { x: t < S.silbar - .16 ? V.FER[0] : V.FAV[0], z: V.FER[1], mueve: false };   /* cambia de sitio en un corte, cuando no está en cuadro */
  /* ----- las cámaras: los dos (el de la mesa y la 48), cada uno, la mesa, los que hablan, la planta entera, la bocina y la ventana ----- */
  const mesaC = (n, k = 1, dx = 0) => cuTP('becario', N[n][0] - 26, N[n][1] + 40, k, { y: 32, d: 185, dx }), [n1x, n1z] = [N[0][0] - 26, N[0][1] + 40];
  const dosN = cEncXCB(-705, 940, 3.9, -80, 30, -600, 690, -84), n1C = mesaC(0, .95, 8), n1P = mesaC(0, 1.15, 6), b48V = cEncXCB(-728, 989, 5.4, -100, 70, -730, 850, -95),
    n1Mesa = cEnc(N[0][0] - 20, N[0][1], 6.2, -66, 40, 690, -118), salaW = cEnc(-100, 620, 1.23, -40, 70, -170, -232), salaW2 = cEnc(-250, 620, 1.63, -45, 80, -110, -232), bocC = cEnc(V.BOC[0] + 8, V.BOC[2], 7.6, -(V.BOC[1] - 14), 0, 760, -196),
    ventW = cEncXCB(-680, 995, 2.5, -150, 126, -690, 838, -150);
  camSet(planoTP(t, [[S.A, venLentoMN(dosN, S.A, S.queescrito, 1.07)], [S.queescrito - .14, n1C], [S.despacio - .14, b48V], [S.sepuede - .14, n1P], [S.nopone - .14, venLentoMN(venPushMN(b48V, 1.06), S.nopone, S.noponeE, 1.06)], [S.coge - .1, venLentoMN(n1Mesa, S.coge, S.mar, 1.08)], [S.mar - .14, n1P],
    [S.silbar - .16, mesaC(1, 1.05, -6)], [S.siesta - .16, mesaC(2, 1.25, 8)], [S.nombre - .16, venLentoMN(mesaC(3, 1.25, 8), S.nombre, S.cadena, 1.06)], [S.cadena - .05, venLentoMN(salaW2, S.cadena, S.megaf, 1.04)], [S.megaf - .1, bocC],
    [T.atasca + 1.5, venLentoMN(salaW, T.atasca + 1.5, S.salen, 1.03)], [S.salen - .12, venLentoMN(ventW, S.salen, S.torre, 1.04)]]));
  fill('#000');
  /* un avión se cuela en la bocina justo cuando el hilo musical se atasca */
  const boc = dA > -.7 ? (() => { const u = clamp((dA + .7) / .7), [x, y, z] = V.BOC, p = arcoCB([x + 170, y - 110, z - 60], [x + 10, y - 9, z - 16], u * u * .4 + u * .6, 40); return [p[0], p[1] + (u >= 1 ? Math.sin(t * 50) * .5 * mega : 0), p[2], 2.6, u < 1 ? .5 : .75, 2]; })() : null;
  let fuera = null;
  aviOficinaMN(t, T, { hour: 17.42 + (t - S.A) / 3600, tarde, ab: 1, bocina: mega, habla, cara: (r, fase) => r === 0 && t < S.coge ? { wide: venEnMN(t, S.queescrito - .2, S.queescritoE + .2) || venEnMN(t, S.sepuede - .2, S.sepuedeE + .5), happy: false } : r === habla ? { blink: false } : null,
    get fuera() { return fuera; }, items: put_ => { fuera = aviVuelosMN(put_, t, T, { extra: t >= S.salen ? 100 : 0 });
    venPapelesMN(put_, t, T.paf + .05);
    if (typeof signoTP === 'function' && n1z - CAM.z > 40) put_(n1z - 1, () => signoTP('becario', {}, n1x, 37, n1z, '?', pulsoTP(t, S.mira, S.queescrito - .25, .12, .2), '255,240,150', { flip: true }));
    if (boc) put_(V.BOC[2] - 17, () => venAvionMN(boc[0], boc[1], boc[2], boc[3], boc[4], boc[5], .9));
    /* la 48, Lina, Ramiro y Fermín */
    { const [x, z] = V.BW, sale = t >= S.salen, yy = V.CY + (sale ? Math.abs(Math.sin(t * 5)) * 4 : 0); vecTP(put_, t, 'b48', { happy: t < S.mira + .4 || t >= S.despacio - .2, wide: venEnMN(t, S.queescrito, S.despacio - .2) }, x, z, { y: yy, flip: t < S.mira + .5 || sale, shadow: false, after: () => venSombraMN(x, V.CY, z) }); }
    { const arriba = t >= S.megaf - .1, L = arriba ? V.LAV : V.LAF;   /* Lina: abajo, detrás de la mesa de al lado, hasta que la megafonía habla; luego, en el radiador con los demás */
      if (!venEnMN(t, S.siesta - .16, S.cadena - .05)) venLinaMN(put_, t, { happy: true }, L[0], L[1], { y: arriba ? V.CY : 0, flip: true }); }   /* en los planos cortos de la fila de delante asomaría la coronilla por encima de una mesa */
    venRamMN(put_, t, { blink: venEnMN(t, S.nopone, S.coge) }, V.RS[0], V.RS[1], { y: V.SY, flip: t < S.cadena });
    vecTP(put_, t, 'fermin', { wide: venEnMN(t, S.cadena, S.megaf), happy: t < S.cadena || t >= S.megaf, ...(FE.mueve ? andarTP(t, .16) : {}) }, FE.x, FE.z, { y: V.CY, flip: true, shadow: false, after: () => venSombraMN(FE.x, V.CY, FE.z) });
  } });
  postFx(t, { tone: t < S.cadena ? [254, 238, 216] : [255, 230, 204], vig: .45 });
  if (venEnMN(t, S.megaf - .3, S.megaf - .1) || venEnMN(t, T.atasca + 1.5, S.salen)) POS.megafonia = H;   /* en los planos generales, la caja de la megafonía va arriba */
  fadeTo('#fff', (1 - seg(t, S.A, S.A + .3)) * .2); }

/* =====================================================================
   DR. NO CONSTA · DIRECCIÓN: DOS, LOS TÍTULOS y VECINOS GRISES (agente D)
   scenePrologoDN (DNPRO): Ciudad Rejilla, jueves 18, las seis: de noche. La Torre y, dentro, la planta 100 (cienMT, en gris): la Copia junto a
     la mesa de Dirección, con el clavel en su vaso y el agave encima de la mesa (en color); Blas, con su cuaderno. «Dirección: dos.»: se abre el
     ascensor (el núcleo de ascensores, a la izquierda de la sala, con su puerta hacia la cámara) y sale DIRECCIÓN DE RESERVA, la Copia otra vez,
     más gris y más nítida. Va hasta la mesa, frente a la Copia. «Por si acaso.» La orden: salta y la coge (inserto ordenPantDN, firmada).
     «...¿Por qué?» «¿Por qué?»: plano y contraplano casi idénticos. «Duplicado. Expulsada.»: el sello (inserto fichaPantDN). «¿Se puede llevar
     el clavel?» «El clavel no consta.» La Copia salta, coge el vaso y se va hacia el ascensor, tac, tac; Blas se queda mirando el agave.
   sceneTitulosDN (DNTTL, 10 s): negro; la barra de luz de una fotocopiadora (blanca verdosa) baja por la pantalla y deja detrás una fotocopia:
     «Ramiro Lagos en» y DR. NO CONSTA, con rayas de tóner, borde granulado y un poco torcido; en el golpe llega abajo, destella y se apaga.
   sceneOchoDN (DNOCHO): Almagre, la Plaza Mayor, jueves a las ocho, con sol (plazaMQ a las 10: no admite menos), el puesto de Carmen. La luz
     del Gran Escáner cruza el cielo (hazCieloDN). Junto al puesto cae un folio y se levanta una Carmen gris (grisDN nace); habla como la
     megafonía (sin retrato, arriba); le planta a Carmen una caja de ARCHIVO encima; plastifica los claveles. Ramiro llega con la regadera de la
     parada: «Una copia no se moja.» ¡CHOF! «...Esta sí.» La copia se queda en un folio arrugado y mojado. Carmen sale de la caja. Plano general:
     la luz pasa otra vez y de los folios se levantan copias grises por toda la plaza.
   Todo es función de t. Los instantes de lo que suena son los de SON_DN (65_musica.js, leídos al dibujar) y, si no está, las mismas cuentas
   desde las marcas. Lo de otros módulos (reservaDN, grisDN, hazCieloDN, ordenPantDN, fichaPantDN, folioDN, cajaArchivoDN, clavelesPlastDN) se
   llama con guarda y tiene aquí una reserva sencilla. Ayudas: las comunes empiezan por «pro»; las de los títulos, por «tit»; las de las ocho,
   por «ocho».
   ===================================================================== */
/* ---------- ayudas comunes ---------- */
/* un instante (o una lista) de la tabla de la música, SON_DN[escena][clave], o el de reserva */
const proSonDN = (esc, k, def) => { const Z = typeof SON_DN !== 'undefined' && SON_DN ? SON_DN : null, E = Z ? Z[esc] : null, v = E && E[k] != null ? E[k] : null; return v != null && (!Array.isArray(v) || v.length) ? v : def; };
const proR2DN = v => Math.round(v * 100) / 100;
const proListaDN = v => Array.isArray(v) ? v : [v];
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, i }; y su cámara, con un empuje lento hasta el corte siguiente */
function proCorteDN(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; return { n: K[i][1], a: K[i][0], b: i < K.length - 1 ? K[i + 1][0] : K[i][0] + 6, k: K[i][2] ?? 1.03, i }; }
function proCamDN(t, P, C) { const c = C[P.n], k = lerp(1, P.k, sm(seg(t, P.a, P.b))); return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* algo en el mundo dibujado en centímetros (g ya escalado; +y hacia abajo): el origen en (x, altura y, z) */
function proEnDN(x, y, z, o, f) { if (z - CAM.z < 15) return; const a = o.a ?? 1; if (a <= .01) return; const p = toPx(PJ(x, -(y || 0), z)), u = PS(z) * U * (o.k ?? 1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(p[0], p[1]); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -u : u, u); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; f(ctx, u); ctx.restore(); T0(); }
/* LA COPIA ANDANDO A TACS (copiaFaseSV): de A a B ([x, z]) desde t0, con pasos de `paso` cm, uno cada `tac` s → { x, z, anda, fase, dir, llega } */
function proTacsDN(t, t0, A, B, paso = 55, tac) { const q = tac ?? (typeof COPIA_SV !== 'undefined' ? COPIA_SV.TAC : .55), d = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round(d / paso)), fase = clamp((t - t0) / q, 0, n);
  const u = (typeof copiaAvanceSV === 'function' ? copiaAvanceSV(fase) : fase) / n;
  return { x: lerp(A[0], B[0], u), z: lerp(A[1], B[1], u), anda: fase > 0 && fase < n ? 1 : 0, fase, dir: Math.sign(B[0] - A[0]) || 1, llega: t0 + n * q }; }
/* un papel en pantalla (la reserva de los insertos): o.x, o.y (0…1: el centro), o.w, o.h (milésimas del alto), o.rot, o.a, o.color; f(g, w, h, k) pinta
   en px con el origen en la esquina de arriba a la izquierda */
function proPapelDN(o, f) { const a = clamp(o.a ?? 1); if (a <= .01) return; const k = insK(), w = (o.w ?? 700) * k, h = (o.h ?? 900) * k;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.translate((o.x ?? .5) * W, (o.y ?? .5) * H + (1 - a) * 26 * k); ctx.rotate(o.rot ?? 0); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(10 * k, 12 * k, w, h); ctx.fillStyle = o.color ?? 'rgb(226,227,230)'; ctx.fillRect(0, 0, w, h); f(ctx, w, h, k);
  if (o.plastico) { ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3 * k; ctx.strokeRect(-4 * k, -4 * k, w + 8 * k, h + 8 * k); }
  ctx.restore(); T0(); }
/* un sello de goma en un lienzo ya colocado: texto en un marco, girado; cae desde arriba si t0 */
function proSelloDN(g, x, y, k, txt, o = {}) { const u = o.t0 == null ? 1 : clamp((T_TP - o.t0) / .14); if (u <= 0) return; const s = lerp(1.7, 1, sm(u)), a = (o.a ?? 1) * u;
  g.save(); g.translate(x, y); g.rotate(o.rot ?? -.12); g.scale(s, s); g.globalAlpha *= a; g.strokeStyle = g.fillStyle = o.col ?? 'rgb(176,40,48)'; g.lineWidth = 5 * k; g.font = `700 ${(o.px ?? 30) * k}px "Space Mono", monospace`;
  const tw = g.measureText(txt).width; g.strokeRect(-tw / 2 - 16 * k, -(o.px ?? 30) * .9 * k, tw + 32 * k, (o.px ?? 30) * 1.8 * k); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 2 * k);
  if (o.sub) { g.font = `700 ${(o.px ?? 30) * .5 * k}px "Space Mono", monospace`; g.fillText(o.sub, 0, (o.px ?? 30) * 1.25 * k); } g.restore(); }

/* =====================================================================
   LA RESERVA, LA COPIA, LAS COPIAS GRISES (lo suyo, de A, o la reserva)
   ===================================================================== */
/* DIRECCIÓN DE RESERVA: reservaDN (10_copias.js) o, de reserva, copiaMT sin boli y con el sello RESERVA · 9 FEB encima; `sello: t0` = un
   empujón corto con la esquina (el golpe en t0); `blanco`, `devuelve`, `firma` se ignoran. Marca POS.reserva a mano (copiaCV marca 'copia') */
function proReservaDN(put_, t, x, z, o = {}) { if (typeof reservaDN === 'function') return reservaDN(put_, t, x, z, o);
  const { sello, blanco, devuelve, firma, ...r } = o, e = sello != null ? clamp((t - (sello - .3)) / .6) : 0;
  const enc = (g, w, h, ce) => { g.save(); g.translate(0, -h * .2); g.rotate(-.1); g.strokeStyle = g.fillStyle = 'rgba(40,42,48,.85)'; g.lineWidth = Math.max(1, .5 * ce); g.strokeRect(-w * .36, -2.2 * ce, w * .72, 4.4 * ce);
    g.font = `700 ${Math.max(4, 2.2 * ce)}px "Space Mono", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RESERVA · 9 FEB', 0, .2 * ce); g.restore(); if (r.encima) r.encima(g, w, h, ce); };
  return copiaMT(put_, t, x, z, { ...r, boli: false, encima: enc, ...(e > 0 && e < 1 ? { empuja: e, alcance: 30 } : {}) }); }
/* LA COPIA (copiaMT); `duplicado: t0` le pone encima el sello DUPLICADO · EXPULSADA desde t0 */
function proCopiaDN(put_, t, x, z, o = {}) { const { duplicado, ...r } = o;
  if (duplicado != null && t >= duplicado) { const u = clamp((t - duplicado) / .12), prev = r.encima;
    r.encima = (g, w, h, ce) => { if (prev) prev(g, w, h, ce); g.save(); g.globalAlpha *= u; g.translate(0, -h * .62); g.rotate(.16); g.scale(lerp(1.5, 1, u), lerp(1.5, 1, u)); g.strokeStyle = g.fillStyle = 'rgba(28,28,34,.92)'; g.lineWidth = Math.max(1, .6 * ce);
      g.strokeRect(-w * .42, -3.2 * ce, w * .84, 6.4 * ce); g.font = `700 ${Math.max(4, 2.4 * ce)}px "Space Mono", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DUPLICADO', 0, -1.1 * ce); g.fillText('EXPULSADA', 0, 1.5 * ce); g.restore(); }; }
  return copiaMT(put_, t, x, z, r); }
/* UNA COPIA GRIS de un vecino: grisDN (10_copias.js) o, de reserva, el vecino con un velo gris en su caja y rayas de tóner; `nace: t0` (se
   levanta de un folio en .8 s), `moja: t0` (se arruga hacia el suelo en 1 s y queda un folio mojado), `lleva: 'caja'`, `plastifica` 0…1 */
function proGrisDN(put_, t, id, f, x, z, o = {}) { if (typeof grisDN === 'function') return grisDN(put_, t, id, f, x, z, o);
  const alto = { carmen: 70, rosa: 96, teo: 96, prospero: 120, anselmo: 80, mateo: 74, lucia: 74, ramiro: 46 }[id] ?? 80, R = { x, y: 0, cabeza: [x, alto, z], mano: [x + (o.flip ? 16 : -16), alto * .45, z] };
  const n = o.nace == null ? 1 : clamp((t - o.nace) / .8), m = o.moja == null ? 0 : clamp((t - o.moja) / 1.0);
  if (o.nace != null && t < o.nace - .9) return R;
  if (n < 1 || m > 0) put_(z + 1, () => proFolioDN(t, x, 0, z + 1, { cae: o.nace, moja: m > .6 ? o.moja + .6 : null }));
  if (n <= .05 || m >= 1) return R;
  const sy = n < 1 ? sm(n) : 1 - sm(m), al = n < 1 ? clamp(n * 1.6) : 1 - sm(clamp((m - .3) / .7));
  vecTP(put_, t, id, { ...(f || {}), talk: false }, x, z, { flip: o.flip, a: al, noMark: true, shadow: n >= 1 && m <= 0, after: () => {
    /* el velo gris (saturación) y las rayas de tóner, dentro de su caja */
    const a = toPx(PJ(x - alto * .42, -alto * 1.02 * sy, z)), b = toPx(PJ(x + alto * .42, 0, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.clip();
    ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(20,20,24,.16)'; const pr = Math.max(2, (b[1] - a[1]) / 26); for (let yy = a[1] + (t * 30 % pr); yy < b[1]; yy += pr) ctx.fillRect(a[0], yy, b[0] - a[0], Math.max(1, pr * .25));
    if (n < 1) { const by = lerp(b[1], a[1], sm(n)); ctx.fillStyle = 'rgba(220,255,236,.8)'; ctx.fillRect(a[0] - 6, by - 2, b[0] - a[0] + 12, 4); }
    if (m > 0) { ctx.fillStyle = `rgba(30,32,40,${.5 * m})`; for (let i = 0; i < 7; i++) { const xx = lerp(a[0], b[0], hsh(i, 4.2)), ll = (b[1] - a[1]) * m * (.4 + .6 * hsh(i, 5.1)); ctx.fillRect(xx, a[1] + (b[1] - a[1]) * .2, Math.max(1, (b[0] - a[0]) * .03), ll); } }
    ctx.restore(); T0(); } });
  if (o.lleva === 'caja') put_(z - 3, () => proCajaDN(t, x + (o.flip ? 22 : -22), 18, z - 3, { k: .8 }));
  return R; }
/* UN FOLIO en el suelo (o cayendo): folioDN (25_cosas.js) o uno sencillo; `cae: t0` (baja meciéndose .9 s), `moja: t0` (se arruga y oscurece) */
function proFolioDN(t, x, y, z, o = {}) { if (typeof folioDN === 'function') return folioDN(t, x, y, z, o);
  const c = o.cae == null ? 1 : clamp((t - (o.cae - .9)) / .9), m = o.moja == null ? 0 : clamp((t - o.moja) / .5), h = (1 - sm(c)) * 120;
  if (c <= 0) return; proEnDN(x + Math.sin(c * 9) * 14 * (1 - c), y + h, z, { rot: c < 1 ? Math.sin(c * 7) * .5 : 0 }, g => { g.scale(1, c < 1 ? .5 + .5 * Math.abs(Math.cos(c * 6)) : .32);
    g.fillStyle = m > 0 ? `rgb(${lerp(236, 170, m) | 0},${lerp(236, 176, m) | 0},${lerp(232, 188, m) | 0})` : 'rgb(236,236,232)'; g.beginPath();
    if (m > 0) { for (let i = 0; i < 12; i++) { const an = i / 12 * TAU, r = 12 * (1 - .3 * m) * (1 + (hsh(i, 3) - .5) * .5 * m); i ? g.lineTo(Math.cos(an) * r * 1.4, Math.sin(an) * r - 2) : g.moveTo(Math.cos(an) * r * 1.4, Math.sin(an) * r - 2); } g.closePath(); }
    else g.rect(-10.5, -14.8 - 2, 21, 29.7); g.fill(); g.strokeStyle = 'rgba(80,80,90,.4)'; g.lineWidth = .4; g.stroke();
    if (m > 0) { g.fillStyle = `rgba(40,44,60,${.4 * m})`; for (let i = 0; i < 4; i++) g.fillRect(-8 + i * 5, -6, 1.4, 6 + 8 * m * hsh(i, 9)); } }); }
/* LA CAJA DE ARCHIVO: cajaArchivoDN (25_cosas.js) o cajaArchivo de «Desde Rejilla» escalada; y es la base; o.dentro (tiembla), o.abre: t0 */
function proCajaDN(t, x, y, z, o = {}) { if (typeof cajaArchivoDN === 'function') return cajaArchivoDN(t, x, y, z, o);
  const ab = o.abre == null ? 0 : clamp((t - o.abre) / .35), sh = o.dentro && !ab ? (Math.sin(t * 31) > .55 ? 1 : 0) * .6 : 0;
  if (typeof cajaArchivo === 'function') cajaArchivo(t, x, y, z, { shake: sh });
  if (ab > 0) { const q = PJ(x, -y - 52, z - 26), s = PS(z); ctx.save(); ctx.fillStyle = 'rgb(170,128,80)'; ctx.translate(q[0], q[1]); ctx.rotate(-1.2 * sm(ab)); ctx.fillRect(-32 * s, -4 * s, 64 * s, 5 * s); ctx.restore(); } }
/* LOS CLAVELES PLASTIFICADOS: clavelesPlastDN (25_cosas.js) o una funda con brillo sobre la mesa del puesto; o.u 0…1 (se cierra la funda) */
function proClavelesPlastDN(t, x, y, z, o = {}) { if (typeof clavelesPlastDN === 'function') return clavelesPlastDN(x, y, z, o); const u = clamp(o.u ?? 1); if (u <= 0) return;
  proEnDN(x, y, z - 30, {}, g => { g.fillStyle = `rgba(226,238,248,${.28 * u})`; g.strokeStyle = `rgba(255,255,255,${.85 * u})`; g.lineWidth = .8; g.beginPath(); g.roundRect(-82, -40 * u, 164, 40 * u, 3); g.fill(); g.stroke();
    const s = ((t * .35) % 1) * 220 - 110; g.save(); g.beginPath(); g.rect(-82, -40 * u, 164, 40 * u); g.clip(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(s - 8, 0); g.lineTo(s + 6, 0); g.lineTo(s + 26, -40); g.lineTo(s + 12, -40); g.closePath(); g.fill(); g.restore(); }); }

/* =====================================================================
   DIRECCIÓN: DOS · la planta 100 de la Torre, jueves 18, a las seis
   Planos: la Torre, de noche · la sala: la Copia junto a la mesa, Blas · «Dirección: dos.»: la Copia · EL ASCENSOR: ding, se abre, sale la Reserva
   · Blas, la 445 (la Reserva pasa por detrás) · las dos frente a frente · la Reserva («Por si acaso.») · la mesa: salta y coge la orden (inserto)
   · la Copia («...¿Por qué?») · la Reserva («¿Por qué?») · las dos (la regla) · el sello (inserto: la ficha) · Blas, la 446 · el vaso («El
   clavel no consta.») · la Copia salta y coge el vaso · Blas («...Entonces es suyo.») · la sala: la Copia se va hacia el ascensor, tac, tac ·
   Blas y el agave.
   ===================================================================== */
/* Los sitios (respecto de DNV.CIEN, movidos para la cámara): COPIA, junto al canto de la mesa, del lado del vaso; RES, donde se para la Reserva
   (delante de la mesa, frente a la Copia: 135 cm); BLAS, a la izquierda (su sitio de DNV quedaba entre las dos); ASC: el núcleo de ascensores
   (una caja hasta el techo, con la puerta mirando a la cámara: x0, x1, z delante, z detrás, la puerta: centro y medio ancho, alto); RES0: la
   Reserva dentro de la cabina; SALE: hasta dónde llega la Copia al irse; CLAVEL: el de las películas anteriores, dos días después */
const PRO_DN = { COPIA: [520, 640], RES: [385, 632], BLAS: [652, 606], ASC: { x0: -290, x1: -40, z0: 800, z1: 930, puerta: -165, ancho: 46, alto: 196 }, RES0: [-165, 850], ESPERA: [118, 716],
  SALE: [262, 664], CABINA: [-165, 842], CLAVEL: { nivel: .8, mustio: .36, lado: 1, petalos: 3, tallo: .8 }, AGAVE: [474, 712], SALTO: 46 };
let PRO_T_DN = null;
/* los instantes: los de SON_DN.DNPRO (la Reserva sale con 5 tacs, espera, va a la mesa con 4, coge la orden; el sello; el vaso; la Copia se va con
   4 tacs y se cierran las puertas) o las mismas cuentas */
function proTiemposDN() { if (PRO_T_DN) return PRO_T_DN; const S = DNPRO, r2 = proR2DN, G = (k, d) => proSonDN('DNPRO', k, d), q = .6, p0 = r2(S.entra + 1.2), cada = (a, n) => Array.from({ length: n }, (_, i) => r2(a + i * q));
  const tacs = proListaDN(G('tacs', cada(p0, 5))), km = Math.ceil((S.mesa + .2 - p0) / q - 1e-6), mesa = proListaDN(G('tacsMesa', cada(r2(p0 + km * q), 4))), sale = proListaDN(G('tacsSale', cada(r2(S.sale + .2), 4))), pu = proListaDN(G('puertas', [r2(S.entra + .25), r2(S.entra + 1.0)]));
  return PRO_T_DN = { ding: G('ding', r2(S.parte - 1.42)), asc: G('ascensor', r2(S.entra + .15)), puertas: [pu[0], pu[1] ?? r2(pu[0] + .75)], tacs, mesa, sale, coge: G('coge', r2(S.mesa + 2.6)),
    sello: G('sello', r2(S.sello + .5)), vaso: G('vaso', r2(S.llevar + .4)), cierra: G('cierra', r2(S.sale + 2.6)) }; }
/* a tacs por una lista de instantes (cada tac acaba en su instante): de A a B → { x, z, anda, fase, llega } */
function proPorTacsDN(t, L, A, B) { const q = .6, n = L.length; let f = 0; for (let i = 0; i < n; i++) { if (t >= L[i]) f = i + 1; else { f = i + clamp(1 - (L[i] - t) / q); break; } }
  const u = (typeof copiaAvanceSV === 'function' ? copiaAvanceSV(f) : f) / n; return { x: lerp(A[0], B[0], u), z: lerp(A[1], B[1], u), anda: f > 0 && f < n ? 1 : 0, fase: f, llega: L[n - 1] }; }
/* EL NÚCLEO DE ASCENSORES: una caja de piedra oscura hasta el techo con la puerta de acero hacia la cámara; ab 0…1 (las hojas se abren); la
   cabina encendida dentro. Se pinta en tres put_: la cabina (detrás), la fachada con sus hojas (en z0) */
function proAscensorDN(put_, t, ab) { const A = PRO_DN.ASC, x0 = A.x0, x1 = A.x1, z0 = A.z0, z1 = A.z1, px = A.puerta, pw = A.ancho, ph = A.alto, Y0 = CLB.Y0;
  /* la cabina: suelo y fondo claros */
  put_(z1 - 1, () => { if (ab <= .01) return; const P = poly3([[px - pw, -.2, z0], [px + pw, -.2, z0], [px + pw, -.2, z1 - 10], [px - pw, -.2, z1 - 10]]); if (P) { ctx.fillStyle = 'rgb(170,170,162)'; ctx.fill(P); }
    const B = poly3([[px - pw, -ph, z1 - 10], [px + pw, -ph, z1 - 10], [px + pw, 0, z1 - 10], [px - pw, 0, z1 - 10]]); if (B) { ctx.fillStyle = 'rgb(214,214,204)'; ctx.fill(B); }
    for (const s of [-1, 1]) { const L = poly3([[px + s * pw, -ph, z0], [px + s * pw, -ph, z1 - 10], [px + s * pw, 0, z1 - 10], [px + s * pw, 0, z0]]); if (L) { ctx.fillStyle = 'rgb(190,190,182)'; ctx.fill(L); } }
    const te = poly3([[px - pw, -ph, z0], [px + pw, -ph, z0], [px + pw, -ph, z1 - 10], [px - pw, -ph, z1 - 10]]); if (te) { ctx.fillStyle = 'rgb(232,232,222)'; ctx.fill(te); }
    const bar = poly3([[px - pw, -ph + 70, z1 - 10.5], [px + pw, -ph + 70, z1 - 10.5], [px + pw, -ph + 66, z1 - 10.5], [px - pw, -ph + 66, z1 - 10.5]]); if (bar) { ctx.fillStyle = 'rgb(150,150,140)'; ctx.fill(bar); } });
  /* la luz de la cabina en la moqueta, delante de la puerta */
  put_(z0 + .5, () => { if (ab <= .01) return; const P = poly3([[px - pw * ab, -.3, z0], [px + pw * ab, -.3, z0], [px + pw * ab + 60, -.3, z0 - 230], [px - pw * ab - 60, -.3, z0 - 230]]); if (!P) return;
    const a = PJ(px, 0, z0), b = PJ(px, 0, z0 - 230), g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, `rgba(236,236,222,${.42 * ab})`); g.addColorStop(1, 'rgba(236,236,222,0)'); ctx.fillStyle = g; ctx.fill(P); });
  /* la fachada del núcleo (los dos lados de la puerta y el dintel), su canto y sus hojas */
  put_(z0, () => { const col = 'rgb(58,52,56)', quad = (a, b, c, d, f) => { const P = poly3([a, b, c, d]); if (P) { ctx.fillStyle = f; ctx.fill(P); } };
    if (CAM.x < x0) quad([x0, Y0, z1], [x0, Y0, z0], [x0, 0, z0], [x0, 0, z1], 'rgb(44,40,44)'); if (CAM.x > x1) quad([x1, Y0, z0], [x1, Y0, z1], [x1, 0, z1], [x1, 0, z0], 'rgb(44,40,44)');
    quad([x0, Y0, z0], [px - pw - 14, Y0, z0], [px - pw - 14, 0, z0], [x0, 0, z0], col); quad([px + pw + 14, Y0, z0], [x1, Y0, z0], [x1, 0, z0], [px + pw + 14, 0, z0], col);
    quad([px - pw - 14, Y0, z0], [px + pw + 14, Y0, z0], [px + pw + 14, -ph - 14, z0], [px - pw - 14, -ph - 14, z0], col);
    /* el marco de acero */ { const M_ = 'rgb(118,118,122)', z_ = z0 - .3; quad([px - pw - 14, -ph - 14, z_], [px - pw, -ph - 14, z_], [px - pw, 0, z_], [px - pw - 14, 0, z_], M_); quad([px + pw, -ph - 14, z_], [px + pw + 14, -ph - 14, z_], [px + pw + 14, 0, z_], [px + pw, 0, z_], M_); quad([px - pw, -ph - 14, z_], [px + pw, -ph - 14, z_], [px + pw, -ph, z_], [px - pw, -ph, z_], M_); }
    /* las hojas */ const o = sm(clamp(ab)) * pw; for (const s of [-1, 1]) { const xa = px + s * o, xb = px + s * (o + pw) * 1; const xl = Math.min(px + s * o, px + s * (pw * 2 + o) * .5), lo = s < 0 ? [px - pw - o * 0, px - o] : [px + o, px + pw];
      const xs = s < 0 ? [px - pw, px - o] : [px + o, px + pw]; if (xs[1] - xs[0] < .5) continue; quad([xs[0], -ph, z0 - .6], [xs[1], -ph, z0 - .6], [xs[1], 0, z0 - .6], [xs[0], 0, z0 - .6], 'rgb(150,152,158)');
      quad([xs[0] + 3, -ph + 6, z0 - .7], [xs[0] + 5, -ph + 6, z0 - .7], [xs[0] + 5, -6, z0 - .7], [xs[0] + 3, -6, z0 - .7], 'rgba(230,232,240,.35)'); }
    if (ab < .02) quad([px - pw, -ph, z0 - .4], [px + pw, -ph, z0 - .4], [px + pw, 0, z0 - .4], [px - pw, 0, z0 - .4], 'rgb(18,18,20)');
    if (ab < .05) quad([px - .6, -ph, z0 - .8], [px + .6, -ph, z0 - .8], [px + .6, 0, z0 - .8], [px - .6, 0, z0 - .8], 'rgb(60,60,66)');
    /* el indicador de planta, encima: 100 */ const p = PJ(px, -ph - 34, z0 - 1), s = PS(z0); quad([px - 22, -ph - 44, z0 - .9], [px + 22, -ph - 44, z0 - .9], [px + 22, -ph - 24, z0 - .9], [px - 22, -ph - 24, z0 - .9], 'rgb(20,18,18)');
    ctx.save(); ctx.fillStyle = `rgba(255,${ab > 0 ? 236 : 170},${ab > 0 ? 200 : 120},.95)`; ctx.font = `700 ${Math.max(3, 15 * s)}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('100', p[0], p[1] + 1 * s); ctx.restore();
    /* el botón */ quad([px + pw + 22, -98, z0 - .9], [px + pw + 30, -98, z0 - .9], [px + pw + 30, -86, z0 - .9], [px + pw + 22, -86, z0 - .9], 'rgb(130,130,134)'); }); }
/* el vaso del clavel (vasoMT, en color si se repinta) donde se le diga; la Copia lo lleva contra su cartulina */
function proVasoDN(x, y, z, o = {}) { if (typeof vasoMT === 'function') return vasoMT(x, y, z, { ...PRO_DN.CLAVEL, t: T_TP, ...o }); }
function proCienDN(t, S, T) { const Q = PRO_DN, V = DNV.CIEN, M = CLB.MESA, top = -M.top, [cx, cz] = Q.COPIA, [rx, rz] = Q.RES, [bx, bz] = Q.BLAS, [vx, vz] = V.vaso, [ax, az] = Q.AGAVE, [ox, oz] = V.orden;
  /* ----- la Reserva: en la cabina hasta que se abre; 5 tacs hasta ESPERA; 4 tacs hasta la mesa (RES) ----- */
  const ab = t < T.puertas[0] ? 0 : sm(seg(t, T.puertas[0], T.puertas[1])) * (1 - sm(seg(t, S.p445 + 2.2, S.p445 + 3.0)));
  const R1 = proPorTacsDN(t, T.tacs, Q.RES0, Q.ESPERA), R2 = proPorTacsDN(t, T.mesa, Q.ESPERA, Q.RES), RP = t < T.mesa[0] - .6 ? R1 : R2, haySale = t >= T.puertas[0];
  /* coge la orden: un salto hasta el canto de la mesa (endereza de copiaMT con `hasta`), y la baja pegada a la cartulina */
  const uO = seg(t, T.coge - .5, T.coge + .5), conOrden = t >= T.coge;
  /* ----- la Copia: quieta junto al canto; coge el vaso (otro salto); se va con 4 tacs; en el último plano, ya en la cabina, se cierran las puertas ----- */
  const uV = seg(t, T.vaso - .5, T.vaso + .5), conVaso = t >= T.vaso, CS = proPorTacsDN(t, T.sale, Q.COPIA, Q.SALE), seVa = t >= T.sale[0] - .6, tCab = T.sale[3] - .1, enCabina = t >= tCab;
  const cxx = enCabina ? Q.CABINA[0] : seVa ? CS.x : cx, czz = enCabina ? Q.CABINA[1] : seVa ? CS.z : cz, cFlip = !enCabina, vasoY = uV < 1 ? lerp(-M.top + 2, 14, sm(seg(uV, .5, 1))) : 14;
  const abT = enCabina ? 1 - sm(seg(t, T.cierra, T.cierra + .7)) : ab;
  /* ----- las cámaras (cEncXCB: sujeto x, z, escala, altura, desplazamiento; cámara x, z, altura) ----- */
  const C = { sala: cEncXCB(250, 700, 1.32, -80, 70, 150, -120, -140), copia: cEncXCB(cx - 45, cz, 6.4, -30, 150, cx - 60, 220, -52),
    asc: cEncXCB(Q.ASC.puerta + 40, Q.ASC.z0, 2.3, -100, 50, Q.ASC.puerta + 120, 260, -110), blas: cEncXCB(bx - 40, bz, 5.2, -30, 150, bx - 70, 200, -55),
    dos: cEncXCB((rx + cx) / 2, (rz + cz) / 2, 4.6, -30, 150, (rx + cx) / 2, 200, -60), resC: cEncXCB(rx - 10, rz, 9.6, -28, 190, rx + 30, 340, -42), copC: cEncXCB(cx + 10, cz, 9.6, -28, 190, cx - 30, 348, -42),
    mesa: cEncXCB(410, 636, 4.2, -50, 150, 410, 230, -85), vaso: cEncXCB(vx, vz, 12, -84, 120, vx - 10, 420, -92), tres: cEncXCB((rx + bx) / 2, 640, 3.3, -40, 140, (rx + bx) / 2, 180, -70), lejos: cEncXCB(390, 660, 2.6, -40, 130, 390, 120, -80),
    resE: cEncXCB(Q.ESPERA[0] - 10, Q.ESPERA[1], 8.4, -28, 190, Q.ESPERA[0] + 30, 380, -42), ascF: cEncXCB(Q.ASC.puerta, Q.ASC.z0, 4.2, -70, 110, Q.ASC.puerta + 30, 360, -80) };
  const P = proCorteDN(t, [[S.A, 'sala', 1.04], [S.dos - .2, 'copia', 1.03], [S.entra - .1, 'asc', 1.03], [S.p445 - .14, 'blas', 1.02], [S.reserva - .1, 'lejos', 1.04],
    [S.eco1 - .14, 'resE', 1.03], [S.mesa - .1, 'mesa', 1.03], [S.efecto - .12, 'dos', 1.02], [S.porque - .14, 'copC', 1.03], [S.eco2 - .14, 'resC', 1.03], [S.regla - .14, 'dos', 1.03],
    [S.p446 - .14, 'blas', 1.02], [S.noconsta - .12, 'vaso', 1.04], [S.llevar - .1, 'lejos', 1.03], [tCab, 'ascF', 1.05]]);
  camSet(proCamDN(t, P, C)); fill('#000');
  const fB = { wide: win(t, T.asc, S.p445E) || win(t, S.cual, S.cualE + .3), sad: win(t, S.suyo - .1, S.END) };
  const items = put_ => {
    proAscensorDN(put_, t, abT);
    blasMT(put_, t, fB, bx, bz, { flip: false });
    if (haySale) proReservaDN(put_, t, RP.x, RP.z, { flip: false, anda: RP.anda, fase: RP.fase, ...(uO > 0 && uO < 1 ? { endereza: uO, hasta: [ox + 10, -M.top + 4, rz] } : {}), sello: T.sello - .45,
      ...(t >= T.sello - .6 && t < T.sello + .6 ? { zs: rz - 1 } : {}) });
    /* la orden, pegada a la Reserva desde que la coge */
    if (conOrden && haySale) put_(RP.z - 1.2, () => proEnDN(RP.x + 4, uO < 1 ? lerp(-M.top + 6, 20, sm(seg(uO, .5, 1))) : 20, RP.z - 1.2, { rot: -.08 }, g => { g.fillStyle = 'rgb(236,236,232)'; g.fillRect(-10.5, -15, 21, 29.7); g.fillStyle = 'rgba(60,60,70,.7)';
      for (let i = 0; i < 6; i++) g.fillRect(-7.5, -11 + i * 3.6, i === 1 ? 15 : 12 - (i % 3) * 2, .9); g.strokeStyle = 'rgba(40,40,60,.9)'; g.lineWidth = .5; g.beginPath(); g.moveTo(-2, 10); g.quadraticCurveTo(1, 6, 3, 10); g.quadraticCurveTo(5, 13, 7.5, 8); g.stroke(); }));
    proCopiaDN(put_, t, cxx, czz, { flip: cFlip, anda: seVa ? CS.anda : 0, fase: CS.fase, duplicado: T.sello, ...(uV > 0 && uV < 1 ? { endereza: uV, hasta: [vx + 6, -M.top + 14, cz] } : {}) });
    /* el vaso: en la mesa lo pinta cienMT; desde que lo coge, contra la cartulina (en gris aquí; en color en `color`) */
    if (conVaso) put_(czz - 3, () => proVasoDN(cxx - (cFlip ? 18 : -18), vasoY, czz - 3, {}));
    /* el agave, en la mesa (en gris por si algo pasa delante; en color en `color`) */
    put_(az, () => { if (typeof agaveMQ === 'function') agaveMQ(ax, -M.top, az, { t }); });
    /* ¡ding! del ascensor; tac del salto */
    put_(-300, () => { if (t >= T.asc && t < T.asc + .5 && P.n !== 'asc') ono('¡ding!', t, T.asc, Q.ASC.puerta, Q.ASC.alto + 10, Q.ASC.z0, '#e8e8f0', .5); });
  };
  const color = put_ => { put_(0, () => { if (typeof agaveMQ === 'function') agaveMQ(ax, -M.top, az, { t, fino: P.n === 'vaso' || P.n === 'agave' ? true : undefined });
    if (conVaso) proVasoDN(cxx - (cFlip ? 18 : -18), vasoY, czz - 3, {}); }); };
  const fx = () => { if (abT > .02) { const c = PJ(Q.ASC.puerta, -110, Q.ASC.z0), s = PS(Q.ASC.z0); LGT(c[0], c[1], Math.min(420, 170 * s), '236,238,226', .55 * abT * Math.min(1, 2.4 / s)); } };
  if (typeof cienMT === 'function') cienMT(t, { vaso: conVaso ? false : 'mesa', clavel: { ...Q.CLAVEL, t, fino: P.n === 'vaso' ? true : undefined }, caja: false, orden: !conOrden, lluvia: .8, items, color, fx });
  else { fill('#3a3c44'); }
  postFx(t, typeof TONO_MT !== 'undefined' && TONO_MT.cien ? TONO_MT.cien : { tone: [222, 222, 232], vig: .66 });
  /* ----- los insertos ----- */
  /* la orden: firmada (el 9 de febrero, por la Reserva) */
  { const a = pulsoTP(t, T.coge + .45, S.efecto - .2, .3, .3); if (a > 0) proOrdenDN(t, { a, t0: T.coge + .45 }); }
  /* la ficha de la Copia: DUPLICADO · EXPULSADA (el sello cae en el golpe) */
  { const a = pulsoTP(t, S.expulsada - .05, S.p446 - .3, .25, .3); if (a > 0) proFichaDN(t, { a, t0: S.expulsada - .05, sello: T.sello }); }
  POS.megafonia = H; POS.blas = H; POS.copia = H; POS.reserva = H; }
/* la orden en pantalla: ordenPantDN (25_cosas.js) o una de reserva */
function proOrdenDN(t, o) { if (typeof ordenPantDN === 'function') return ordenPantDN(t, { a: o.a, t0: o.t0, velo: .5, k: .78, y: .6 });
  proPapelDN({ a: o.a, x: .5, y: .6, w: 760, h: 640, rot: -.02 }, (g, w, h, k) => { g.fillStyle = 'rgb(52,54,62)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${21 * k}px "Space Mono", monospace`; g.fillText('SINERGIA S.A. · TORRE CENTRAL · CIUDAD REJILLA', w / 2, 44 * k); g.fillRect(40 * k, 68 * k, w - 80 * k, 2 * k);
    g.font = `700 ${36 * k}px "Space Mono", monospace`; g.fillText('ORDEN DE SERVICIO', w / 2, 128 * k); g.font = `700 ${46 * k}px "Space Mono", monospace`; g.fillText('OPERACIÓN TÓNER:', w / 2, 228 * k); g.fillText('COPIAR ALMAGRE', w / 2, 292 * k);
    g.font = `700 ${26 * k}px "Space Mono", monospace`; g.fillText('EFECTO: JUEVES 18 · 8:00', w / 2, 372 * k); g.fillRect(w * .5, 540 * k, w * .38, 2 * k); g.font = `${17 * k}px "Space Mono", monospace`; g.fillText('DIRECCIÓN', w * .69, 562 * k);
    /* la firma: un garabato de boli */ g.strokeStyle = 'rgb(30,40,110)'; g.lineWidth = 3 * k; g.beginPath(); g.moveTo(w * .54, 528 * k); for (let i = 0; i <= 14; i++) g.lineTo(w * (.54 + i * .022), (528 - Math.sin(i * 1.7) * 18 - (i % 3) * 4) * k); g.stroke();
    proSelloDN(g, w * .3, 500 * k, k, 'DIRECCIÓN DE RESERVA', { sub: '9 FEB', col: 'rgb(110,112,122)', px: 22, rot: -.1 }); }); }
/* la ficha de expulsión de la Copia: fichaPantDN (25_cosas.js) o una de reserva */
function proFichaDN(t, o) { if (typeof fichaPantDN === 'function') return fichaPantDN(t, { a: o.a, t0: o.t0, sello: o.sello, velo: .5, y: .6 });
  proPapelDN({ a: o.a, x: .5, y: .6, w: 820, h: 520, rot: .02, plastico: true }, (g, w, h, k) => { g.fillStyle = 'rgb(52,54,62)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `700 ${22 * k}px "Space Mono", monospace`; g.fillText('SINERGIA S.A. · FICHA DE EXPULSIÓN', 40 * k, 46 * k);
    g.fillStyle = 'rgb(150,152,158)'; g.fillRect(40 * k, 90 * k, 230 * k, 260 * k); if (typeof copiaCanvas === 'function') { const c = copiaCanvas({}, 0); g.imageSmoothingEnabled = false; const s = Math.min(210 * k / c.width, 240 * k / c.height); g.drawImage(c, 155 * k - c.width * s / 2, 220 * k - c.height * s / 2, c.width * s, c.height * s); }
    g.fillStyle = 'rgb(52,54,62)'; g.font = `700 ${26 * k}px "Space Mono", monospace`; g.fillText('NOMBRE: DIRECCIÓN', 300 * k, 120 * k); g.font = `${21 * k}px "Space Mono", monospace`; g.fillText('MOTIVO: DUPLICADO', 300 * k, 176 * k); g.fillText('VALE: LA MÁS RECIENTE', 300 * k, 214 * k); g.fillText('DESTINO: EL ARCHIVO', 300 * k, 252 * k);
    proSelloDN(g, w * .62, 400 * k, k, 'DUPLICADO · EXPULSADA', { t0: o.sello, px: 30 }); }); }
function scenePrologoDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNPRO, T = proTiemposDN(), tInt = S.parte - .45;
  if (t < tInt) { if (typeof proTorreMT === 'function') proTorreMT(t, S.A, tInt); else { camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#0a0c14'); }
    POS.megafonia = H; fadeTo('#000', 1 - seg(t, S.A + .1, S.A + 1.1)); fadeTo('#000', seg(t, tInt - .22, tInt - .02)); return; }
  proCienDN(t, S, T);
  fadeTo('#000', 1 - seg(t, tInt, tInt + .5)); fadeTo('#000', seg(t, S.END - .55, S.END - .02)); }

/* =====================================================================
   LOS TÍTULOS · una fotocopia: «Ramiro Lagos en» · DR. NO CONSTA
   Negro. La barra de luz de una fotocopiadora (blanca verdosa, con su halo) baja de arriba abajo; detrás deja la página fotocopiada: el papel
   gris claro con los bordes negros de la tapa abierta, motas de tóner, rayas verticales y el título en negro, granulado y un poco torcido. En
   el golpe, la barra llega abajo, destella y se apaga; la página queda y se funde.
   ===================================================================== */
const TIT_DN = { CAB: 'Ramiro Lagos en', TIT: 'DR. NO CONSTA', W: 1800, H: 1000, PX: 250, PXC: 64, Y: 560, YC: 340, ROT: -.022 };
const TIT_C_DN = {};
/* la página, una vez: papel, bordes de tapa, tóner y el título granulado (getImageData una sola vez, en la carga) */
function titPintaDN() { if (TIT_C_DN.p) return TIT_C_DN.p; const Q = TIT_DN, w = Q.W, h = Q.H, c = mk(w, h), g = c.getContext('2d'), r = typeof mulberry32 === 'function' ? mulberry32(3805) : Math.random;
  /* el papel, un gris claro y frío, con los bordes negros de la tapa abierta y una sombra que entra */
  g.fillStyle = 'rgb(214,216,212)'; g.fillRect(0, 0, w, h);
  { const gr = g.createRadialGradient(w / 2, h / 2, h * .2, w / 2, h / 2, w * .62); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.75, 'rgba(20,20,24,.18)'); gr.addColorStop(1, 'rgba(10,10,14,.75)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  g.fillStyle = 'rgb(16,16,18)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, 34); for (let x = w; x >= 0; x -= 24) g.lineTo(x, 34 + r() * 16); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, h); g.lineTo(w, h); g.lineTo(w, h - 40); for (let x = w; x >= 0; x -= 24) g.lineTo(x, h - 40 - r() * 18); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, 0); g.lineTo(60, 0); for (let y = 0; y <= h; y += 24) g.lineTo(60 + r() * 22, y); g.lineTo(0, h); g.closePath(); g.fill();
  /* el texto, en su lienzo, torcido */
  const T = mk(w, h), gt = T.getContext('2d'); gt.save(); gt.translate(w / 2, h / 2); gt.rotate(Q.ROT); gt.translate(-w / 2, -h / 2); gt.fillStyle = '#000'; gt.textAlign = 'center'; gt.textBaseline = 'alphabetic';
  gt.font = `700 ${Q.PXC}px "Caveat", cursive`; gt.fillText(Q.CAB, w / 2 - 330, Q.YC);
  gt.font = `${Q.PX}px "Bebas Neue", sans-serif`; { let x = w / 2 - gt.measureText(Q.TIT).width / 2; gt.textAlign = 'left'; for (const ch of Q.TIT) { const dy = (r() - .5) * 10, dr = (r() - .5) * .03; gt.save(); gt.translate(x, Q.Y + dy); gt.rotate(dr); gt.fillText(ch, 0, 0); gt.restore(); x += gt.measureText(ch).width + 6; } }
  gt.font = `700 34px "Space Mono", monospace`; gt.textAlign = 'center'; gt.fillText('COPIA · NO VÁLIDA SIN SELLO', w / 2 + 360, Q.Y + 120); gt.restore();
  /* granulado: cada píxel del texto se queda o no según su tinta y el ruido; rayas verticales claras (el tambor rayado) */
  const D = gt.getImageData(0, 0, w, h), d = D.data, raya = new Float32Array(w); for (let x = 0; x < w; x++) raya[x] = 0; for (let i = 0; i < 9; i++) { const x0 = Math.floor(r() * w), ww = 1 + Math.floor(r() * 4), v = .35 + r() * .5; for (let x = x0; x < Math.min(w, x0 + ww); x++) raya[x] = v; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, a = d[i + 3] / 255; if (a <= 0) continue; const n = r(); let k = a + (n - .5) * .9 - raya[x] * .8; if (n > .985) k -= .8; d[i] = d[i + 1] = d[i + 2] = 10 + (n * 30) | 0; d[i + 3] = k > .45 ? 235 : 0; }
  gt.putImageData(D, 0, 0); g.drawImage(T, 0, 0);
  /* las motas de tóner y las rayas de toda la página */
  for (let i = 0; i < 2600; i++) { const x = r() * w, y = r() * h, s = r() < .97 ? .8 + r() * 1.6 : 2 + r() * 4; g.fillStyle = `rgba(20,20,24,${.25 + r() * .55})`; g.fillRect(x, y, s, s * (.6 + r() * .8)); }
  for (let i = 0; i < 5; i++) { const x = 80 + r() * (w - 160); g.fillStyle = `rgba(30,30,34,${.05 + r() * .08})`; g.fillRect(x, 0, 1 + r() * 3, h); }
  return TIT_C_DN.p = c; }
LOAD_MO.push(['Calentando la fotocopiadora…', () => { titPintaDN(); }]);
let TIT_T_DN = null;
function titTiemposDN() { if (TIT_T_DN) return TIT_T_DN; const S = DNTTL, r2 = proR2DN, G = (k, d) => proSonDN('DNTTL', k, d), barra = G('barra', r2(S.A + 2.6)), golpe = G('barraFin', G('golpe', r2(barra + 2.4)));
  return TIT_T_DN = { barra, baja: Math.max(.5, golpe - barra), golpe }; }
/* la barra de luz (y en px), con su halo; a 0…1 */
function titBarraDN(y, a, k) { if (a <= .01) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a;
  let g = ctx.createLinearGradient(0, y - 160 * k, 0, y + 160 * k); g.addColorStop(0, 'rgba(120,255,190,0)'); g.addColorStop(.45, 'rgba(120,255,190,.16)'); g.addColorStop(.5, 'rgba(190,255,220,.42)'); g.addColorStop(.55, 'rgba(120,255,190,.16)'); g.addColorStop(1, 'rgba(120,255,190,0)');
  ctx.fillStyle = g; ctx.fillRect(0, y - 160 * k, W, 320 * k);
  g = ctx.createLinearGradient(0, y - 10 * k, 0, y + 10 * k); g.addColorStop(0, 'rgba(220,255,236,0)'); g.addColorStop(.5, 'rgba(250,255,250,1)'); g.addColorStop(1, 'rgba(220,255,236,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - 10 * k, W, 20 * k);
  ctx.restore(); }
function sceneTitulosDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNTTL, T = titTiemposDN(), P = titPintaDN(), k = H / 1000;
  camSet({ x: 0, y: -150, z: 0, zoom: 1, tx: 0, ty: 0 }); fill('#000');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(4,5,5)'; ctx.fillRect(0, 0, W, H);
  const s = Math.max(W / TIT_DN.W, H / TIT_DN.H), pw = TIT_DN.W * s, ph = TIT_DN.H * s, px = (W - pw) / 2, py = (H - ph) / 2;
  /* la barra: aparcada arriba, latiendo; en `barra` baja de arriba abajo y en el golpe llega al final, destella y se apaga */
  const ub = seg(t, T.barra, T.golpe), bajando = t >= T.barra && ub < 1, by = lerp(-.015, 1.02, ub * .25 + sm(ub) * .75) * H;
  const enc = t < T.barra ? .22 + .1 * Math.sin(t * 9) : t < T.golpe ? 1 : 1 - seg(t, T.golpe, T.golpe + .3), hecho = t >= T.golpe;
  /* la página, revelada por encima de la barra (y entera desde que ha bajado) */
  const rev = hecho ? H : bajando ? by : 0;
  if (rev > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, rev); ctx.clip();
    const fl = t >= T.golpe ? 1 + .25 * Math.exp(-(t - T.golpe) * 5) : 1, luz = hecho ? .86 + .1 * enc : .92; ctx.globalAlpha = clamp(luz * fl);
    ctx.drawImage(P, px + (hsh(Math.floor(t * 12), 3) - .5) * 1.4 * k, py, pw, ph); ctx.restore();
    /* el reflejo de la barra en el papel recién impreso */
    if (bajando) { ctx.save(); const g = ctx.createLinearGradient(0, by - 200 * k, 0, by); g.addColorStop(0, 'rgba(170,255,210,0)'); g.addColorStop(1, 'rgba(170,255,210,.22)'); ctx.fillStyle = g; ctx.fillRect(0, by - 200 * k, W, 200 * k); ctx.restore(); } }
  /* el cristal de la fotocopiadora, apenas: una línea de polvo que brilla con la barra */
  titBarraDN(by, enc * (.85 + .15 * Math.sin(t * 60) * Math.sin(t * 7.1)), k);
  ctx.restore(); T0();
  postFx(t, { tone: [246, 252, 248], vig: .6 });
  POS.megafonia = H; fadeTo('#000', 1 - seg(t, S.A, S.A + .3)); fadeTo('#000', seg(t, S.END - .9, S.END - .05)); }

/* =====================================================================
   VECINOS GRISES · la Plaza Mayor de Almagre, jueves 18, las ocho: sol
   Planos: la plaza, general, con el cielo · LA LUZ cruza el cielo y la plaza (el chuc-chuc) · Carmen en su puesto y Rosa («¿Has visto eso?»)
   · junto al puesto cae un folio y se levanta la Carmen gris · las dos Cármenes («Buenos días. Este puesto no consta.» / «¿Y tú quién eres?»
   / «Carmen. La de verdad.») · LA CAJA: le cae encima a Carmen · la caja tiembla («¡Oiga!») · el puesto: plastifica los claveles · Rosa
   («...Ramiro.») · RAMIRO LLEGA con la regadera · la copia («Una copia no se moja.») · ¡CHOF! · Ramiro, la regadera goteando y el folio
   («...Esta sí.») · Carmen sale de la caja · los claveles plastificados («Me ha plastificado los claveles.») · GENERAL: la luz otra vez; de
   los folios se levantan copias grises por toda la plaza · los tres, con las copias detrás.
   ===================================================================== */
/* Los sitios (de DNV.PLAZA, movidos para la cámara): CARMEN, a la derecha del puesto; GRIS, delante del puesto (en DNV, a 80 de Carmen: aquí,
   a 120); GRIS2, adonde va para encasquetarle la caja; GRISP, delante del puesto plastificando; GRISM, donde la moja Ramiro; CAJA, la caja sobre
   Carmen; ROSA, con su cesta de pan; RAM0 → RAM1: Ramiro entra por la derecha y se para a regar (delante de la caja); RAM2: adonde se aparta
   después; CARMEN2: Carmen fuera de la caja. GRISES: [id, x, z, retraso] los que se levantan en el plano general (DNV.PLAZA.grises) */
const OCHO_DN = { CARMEN: [-560, 690], GRIS: [-670, 640], GRIS2: [-640, 640], GRISP: [-736, 646], GRISM: [-706, 648], CAJA: [-560, 702], ROSA: [-330, 690], RAM0: [-470, 642], RAM1: [-596, 640],
  RAM2: [-596, 640], CARMEN2: [-482, 682], HORA: 10, REG: { x: 24, y: 22 },
  GRISES: [['teo', 0, 0], ['rosa', 1, .35], ['prospero', 2, .7], ['anselmo', 3, .2], ['mateo', 4, .55], ['lucia', 5, .9]] };
let OCHO_T_DN = null;
/* los instantes: los de SON_DN.DNOCHO (haz/hazFin; nace = cuando empieza a caer el folio; mete/caja; plastifica/plastificaFin; llega y sus 4
   pasos; riega (se inclina la regadera), agua, chof (= moja); abre; mas/masFin y nacen, en el orden de DNV.PLAZA.grises) o las mismas cuentas */
function ochoTiemposDN() { if (OCHO_T_DN) return OCHO_T_DN; const S = DNOCHO, r2 = proR2DN, G = (k, d) => proSonDN('DNOCHO', k, d), HZ = typeof HAZ_DN !== 'undefined' ? HAZ_DN : 3.2;
  const haz = G('haz', r2(S.haz + .1)), mas = G('mas', r2(S.mas + .2)), nacen = proListaDN(G('nacen', Array.from({ length: 6 }, (_, i) => r2(mas + .6 + i * .35)))), pasos = proListaDN(G('pasos', [0, 1, 2, 3].map(i => r2(S.llega + i * .32))));
  return OCHO_T_DN = { haz, hazFin: G('hazFin', r2(haz + HZ)), haz2: mas, haz2Fin: G('masFin', r2(mas + HZ)), nace: G('nace', r2(S.copia1 + .3)), nacen, mete: G('mete', r2(S.caja + .1)), caja: G('caja', r2(S.caja + .7)),
    plastifica: G('plastifica', r2(S.plastifica + .2)), plastificaFin: G('plastificaFin', r2(S.plastifica + 1.3)), pasos, regadera: G('regadera', r2(S.llega + 1.35)), riega: G('riega', S.chof),
    agua: proListaDN(G('agua', [r2(S.chof + .1), r2(S.chof + 1.15)])), chof: G('chof', r2(S.chof + .3)), abre: G('abre', r2(S.abre + .3)), mas }; }
/* la regadera en la mano de Ramiro: el dibujo de regaderaMQ (cosRegaderaMQ: el origen en el gancho del asa), girada `rot`; vierte 0…1: el
   chorro sale por la alcachofa hacia `a` ([x, y, z]) */
function ochoRegaderaDN(t, x, y, z, rot, vierte, a) { if (typeof cosRegaderaMQ !== 'function') { if (typeof regadera === 'function') regadera(x, y, z, .7, true); return; }
  proEnDN(x, y, z, { rot, flip: true }, (g, u) => cosRegaderaMQ(g, u, Math.max(.12, .9 / u), vierte <= 0));
  if (!(vierte > 0 && a)) return;
  /* la alcachofa: (25,5, 2) en el dibujo (cm, +y abajo), volteada y girada */
  const c = Math.cos(rot), s = Math.sin(rot), B = [x - 25.5 * c - 2 * s, y + 25.5 * s - 2 * c];
  for (let i = 0; i < 30 * vierte; i++) { const ph = ((t * 2.6 + hsh(i, 51)) % 1), sp = (hsh(i, 52) - .5) * 12, px = lerp(B[0], a[0] + sp, ph), py = lerp(B[1], a[1] + (hsh(i, 53) - .5) * 14, ph) + Math.sin(ph * PI) * 8, q = toPx(PJ(px, -py, z - 1)), r = PS(z) * U;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(190,224,250,${.85 * (1 - ph * .4)})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], Math.max(.8, .55 * r), Math.max(1.2, 1.1 * r), 0, 0, TAU); ctx.fill(); ctx.restore(); } T0(); }
function sceneOchoDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNOCHO, T = ochoTiemposDN(), Q = OCHO_DN, V = DNV.PLAZA;
  const [kx, kz] = Q.CARMEN, [cbx, cbz] = Q.CAJA, [rsx, rsz] = Q.ROSA, pu = V.puesto, PS_ = typeof cosPuestoSitiosMT === 'function' ? cosPuestoSitiosMT(pu[0], pu[1]) : { mesa: [pu[0] + 62, 42, pu[1] - 10] };
  /* ----- la Carmen gris: nace en T.nace junto al puesto; va hasta Carmen con la caja; la caja cae; vuelve al puesto y plastifica; se vuelve
     hacia Ramiro y da un paso; ¡CHOF! ----- */
  const g1 = proTacsDN(t, S.gris2E - .2, Q.GRIS, Q.GRIS2, 42, .5), g2 = proTacsDN(t, T.caja + .5, Q.GRIS2, Q.GRISP, 40, .5), g3 = proTacsDN(t, S.nosemoja - .3, Q.GRISP, Q.GRISM, 40, .5);
  const GG = t < T.caja + .5 ? g1 : t < S.nosemoja - .3 ? g2 : g3, gFlip = t < T.caja + .5 ? true : t < S.nosemoja - .3 ? false : true;
  const llevaCaja = t >= S.gris2E - .4 && t < T.mete, plast = t >= T.plastifica - .3 && t < T.plastificaFin + .3 ? seg(t, T.plastifica - .3, T.plastificaFin + .3) : 0;
  /* ----- la caja: en `mete` sale de las manos de la copia, sube por encima de Carmen y baja sobre ella; en `caja` se cierra; tiembla; se abre ----- */
  const cajaU = seg(t, T.mete, T.caja), hayCaja = t >= T.mete, dentro = t >= T.caja && t < T.abre, carmenVisible = t < T.caja - .12 || t >= T.abre + .05;
  const cajaX = lerp(Q.GRIS2[0], cbx, sm(clamp(cajaU * 1.6))), cajaY = cajaU < 1 ? (cajaU < .55 ? lerp(66, 100, sm(cajaU / .55)) : lerp(96, 0, sm((cajaU - .55) / .45))) : 0;
  /* ----- Ramiro: entra a pasos por la derecha con la regadera; vierte; se aparta ----- */
  const ramAnda1 = seg(t, T.pasos[0] - .32, T.pasos[T.pasos.length - 1]), ramAnda2 = seg(t, S.estasiE + .1, S.estasiE + 1.3), hayRam = t >= T.pasos[0] - .6;
  const rmx = ramAnda2 > 0 ? lerp(Q.RAM1[0], Q.RAM2[0], sm(ramAnda2)) : lerp(Q.RAM0[0], Q.RAM1[0], sm(ramAnda1)), rmz = ramAnda2 > 0 ? lerp(Q.RAM1[1], Q.RAM2[1], sm(ramAnda2)) : lerp(Q.RAM0[1], Q.RAM1[1], sm(ramAnda1));
  const ramAnda = (ramAnda1 > 0 && ramAnda1 < 1) || (ramAnda2 > 0 && ramAnda2 < 1), alza = sm(seg(t, T.regadera - .1, T.regadera + .3)) * .35 + sm(seg(t, T.riega - .35, T.riega + .1)) * .65 - sm(seg(t, T.agua[1], T.agua[1] + .45)) * .65, vierte = t >= T.agua[0] && t < T.agua[1] ? 1 : 0;
  /* ----- las cámaras ----- */
  const PZ = typeof PLAZA_MT !== 'undefined' ? PLAZA_MT.cam : null, ce = (n, d) => PZ && PZ[n] ? cEnc(...PZ[n]) : d;
  const C = { cielo: cEnc(-300, 1000, .62, -380, 120, -1000, -120), grupo: ce('grupo', cEnc(-470, 700, 1.75, -62, 70, 80, -130)), puesto: cEncXCB(-680, 670, 3.6, -45, 110, -650, 250, -70),
    dos: cEncXCB(-622, 670, 5.0, -40, 140, -622, 290, -60), caja: cEncXCB(-600, 680, 4.4, -45, 130, -590, 290, -65), plast: cEncXCB(-740, 670, 4.6, -45, 130, -715, 290, -70),
    rosa: cEncXCB(rsx - 20, rsz, 4.6, -55, 130, rsx - 60, 280, -80), llega: cEncXCB(-600, 660, 2.9, -45, 100, -560, 220, -90), moja: cEncXCB(-650, 645, 5.4, -38, 150, -650, 320, -55),
    ram: cEncXCB(-610, 640, 7.2, -28, 160, -590, 370, -45), sale: cEncXCB(-600, 670, 4.2, -40, 140, -595, 280, -70), general: cEncXCB(-50, 860, 1.2, -60, 150, -50, -250, -140),
    tres: cEncXCB(-470, 670, 2.6, -45, 150, -450, 170, -190) };
  const tGen = T.mas - .3;
  const P = proCorteDN(t, [[S.A, 'cielo', 1.03], [S.visto - .1, 'grupo', 1.02], [S.copia1 - .1, 'puesto', 1.03], [S.gris1 - .12, 'dos', 1.02], [S.caja - .1, 'caja', 1.02], [S.plastifica - .1, 'plast', 1.03],
    [S.ramiro - .12, 'rosa', 1.02], [S.llega - .1, 'llega', 1.02], [S.nosemoja - .12, 'moja', 1.03], [S.estasi - .12, 'ram', 1.02], [S.abre - .1, 'sale', 1.02], [tGen, 'general', 1.04], [S.haymas - .12, 'tres', 1.03]]);
  camSet(proCamDN(t, P, C)); fill('#000');
  const fC = { wide: win(t, S.visto, S.vistoE) || win(t, S.quien, S.quienE + .2) || win(t, T.abre, T.abre + 1.2), angry: win(t, S.oiga - .2, S.oigaE), sad: win(t, S.claveles, S.clavelesE + .3) };
  const items = put_ => {
    /* Carmen (a la derecha de su puesto, mirando a la izquierda) hasta que la caja la tapa; luego sale de ella */
    if (carmenVisible) { const sal = t >= T.abre ? sm(seg(t, T.abre + .1, T.abre + .7)) : 0, x = t >= T.abre ? lerp(cbx, Q.CARMEN2[0], sal) : kx, z = t >= T.abre ? lerp(cbz + 1, Q.CARMEN2[1], sal) : kz;
      vecTP(put_, t, 'carmen', fC, x, z, { flip: false, ...(t >= T.abre ? { y: 20 * (1 - sal) } : {}) }); }
    /* la caja vacía (abierta), que la copia sostiene encima de la cabeza; en `mete` vuela por encima de Carmen y le cae encima */
    if (llevaCaja) put_(GG.z - 1, () => proCajaDN(t, GG.x, 66 + 4 * Math.sin(t * 5), GG.z - 1, { abierta: 1, k: 1.35, y: 66, a: seg(t, S.gris2E - .4, S.gris2E - .1) }));
    if (hayCaja) put_(cajaU < 1 ? cbz - 6 : cbz, () => proCajaDN(t, cajaX, cajaY, cbz, { dentro, cierra: T.caja - .35, abre: T.abre, quien: 'carmen', k: 1.35 }));
    /* Rosa, con la cesta del pan */
    vecTP(put_, t, 'rosa', { wide: win(t, S.ramiro - .3, S.llega + 1) || win(t, S.haymas, S.haymasE) }, rsx, rsz, { flip: true });
    put_(rsz - 8, () => { if (typeof cestaPanMT === 'function') cestaPanMT(rsx - 30, 0, rsz - 8, { n: 2 }); });
    /* la Carmen gris */
    if (t >= T.nace - 1.0) proGrisDN(put_, t, 'carmen', {}, GG.x, GG.z, { flip: gFlip, nace: T.nace, moja: T.chof, who: 'gris', ...(plast > 0 ? { plastifica: plast } : {}) });
    /* los claveles del puesto, plastificados */
    if (t >= T.plastifica - .05) put_(pu[1] - 63, () => proClavelesPlastDN(t, PS_.mesa[0] - 62, PS_.mesa[1], PS_.mesa[2] + 10, { plastifica: T.plastifica, u: seg(t, T.plastifica, T.plastifica + .6), k: .8 }));
    /* Ramiro con la regadera */
    if (hayRam) { proRamiroDN(put_, t, rmx, rmz, { flip: ramAnda2 <= 0 || ramAnda2 >= 1, anda: ramAnda ? 1 : 0, mojado: 0 });
      const RG = Q.REG, hx = rmx - RG.x * (ramAnda2 > 0 && ramAnda2 < 1 ? -1 : 1), hy = RG.y + 30 * alza, rot = -1.0 * clamp((alza - .35) / .65);
      put_(rmz - 2, () => ochoRegaderaDN(t, hx, hy, rmz - 2, rot, vierte, [Q.GRISM[0] + 6, 62, Q.GRISM[1]]));
      if (t >= T.agua[1] && t < T.agua[1] + 3) put_(rmz - 2.5, () => { for (let i = 0; i < 2; i++) { const ph = ((t * 1.4 + i * .5) % 1); proEnDN(hx - 25, hy - 4 - ph * (hy - 4), rmz - 2.5, {}, g => { g.fillStyle = `rgba(190,224,250,${.9 * (1 - ph)})`; g.beginPath(); g.ellipse(0, 0, .7, 1.2, 0, 0, TAU); g.fill(); }); } }); }
    /* EL PLANO GENERAL: las copias grises que se levantan por toda la plaza */
    if (t >= T.mas) Q.GRISES.forEach(([id, i], j) => { const p = V.grises[i]; if (p) proGrisDN(put_, t, id, {}, p[0], p[1], { flip: p[0] > 0, nace: T.nacen[i] ?? T.nacen[T.nacen.length - 1] }); });
    /* ¡CHOF! */
    put_(-300, () => { if (t >= T.chof && t < T.chof + .6) ono('¡CHOF!', t, T.chof, Q.GRISM[0], 80, Q.GRISM[1] - 4, '#cfe8ff', .6); });
  };
  /* LA LUZ DEL ESCÁNER: una pasada en `haz` y otra en `mas` */
  const uH = seg(t, T.haz, T.hazFin), uM = seg(t, T.haz2, T.haz2Fin), uHaz = t < T.haz2 ? uH : uM, hayHaz = (t >= T.haz && uH < 1) || (t >= T.haz2 && uM < 1);
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora: Q.HORA, local: { estado: 'vacio' }, puesto: true, items });
  else if (typeof plazaMT === 'function') plazaMT(t, { dia: 'martes', items });
  if (hayHaz) proHazDN(t, uHaz);
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(Q.HORA) : { tone: [255, 251, 240], vig: .4 });
  POS.gris = H; POS.carmen = H; POS.rosa = H; POS.ramiro = H; POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .8)); fadeTo('#000', seg(t, S.END - .9, S.END - .06)); }
/* RAMIRO: ramiroMQ (de «Panorama») o ramiroCV */
function proRamiroDN(put_, t, x, z, o = {}) { if (typeof ramiroMQ === 'function') return ramiroMQ(put_, t, x, z, o); if (typeof ramiroCV === 'function') return ramiroCV(put_, t, x, z, o); }
/* LA LUZ DEL GRAN ESCÁNER sobre la plaza: hazCieloDN (20_sitios.js) o una banda vertical blanca verdosa que cruza la pantalla de izquierda a
   derecha y, a su paso, deja el mundo en gris un momento */
function proHazDN(t, u) { if (typeof hazCieloDN === 'function') return hazCieloDN(t, u, {}); const x = lerp(-.15, 1.15, u) * W, w = W * .07;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.globalAlpha = .9; ctx.fillRect(x - w * 1.4, 0, w * 1.6, H);
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; const g = ctx.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, 'rgba(120,255,190,0)'); g.addColorStop(.5, 'rgba(200,255,224,.5)'); g.addColorStop(1, 'rgba(120,255,190,0)'); ctx.fillStyle = g; ctx.fillRect(x - w, 0, 2 * w, H); ctx.restore(); T0(); }

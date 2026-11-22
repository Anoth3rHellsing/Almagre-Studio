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
   EL ESTANQUE · Almagre, el parque, jueves 18, 7:55: niebla (agente D2)
   Planos: el estanque, general (la Copia viene por el sendero, chorreando, con el vaso del clavel) · la orilla · la Copia («Lagos.») · Ramiro
   flota dormido, recostado, con la fedora sobre la cara: SE LA QUITA y se incorpora en el agua («...Lagos.») · plano y contraplano (lo de
   «¿Siempre duele?», en los dos) · EL CIELO: la banda de luz del escáner pasa por encima de los árboles · los dos («Es la orden...») · EL ARCO:
   por él, a lo lejos, los vecinos de la plaza se quedan quietos y en gris · Ramiro («...Son las ocho.») · SALE DEL AGUA de un salto, chorreando;
   la Copia se pega el clavel con el celo y echan a correr por el sendero, hacia la izquierda.
   El decorado es estanqueDN (B2: 22_sitios2.js) y sus sitios (SITIOS2_DN.sitios.ESTANQUE); los instantes, los de SON_DN.DNEST (C2) o las
   mismas cuentas desde las marcas. Ayudas: empiezan por «est».
   ===================================================================== */
/* RAM, ORILLA, SALTO: los de B2 (si no están); DESDE: de dónde viene la Copia (6 tacs hasta la orilla); Y_*: la altura de Ramiro en el agua (lo de
   debajo lo recorta la superficie); ROT: lo recostado que flota dormido; CAM: las cámaras (argumentos de cEnc), probadas a 1280 × 720 */
const EST_DN = { RAM: [3200, 900], ORILLA: [2860, 700], SALTO: [3060, 760], DESDE: [2150, 572], PASO: 122, TAC: .6, Y_FLOTA: -16, Y_DUERME: -24, ROT: .72, CORRE: 430,
  CLAVEL: { nivel: .8, mustio: .3, lado: 1, petalos: 3, tallo: .8 },
  CAM: { gen: [3000, 1100, 1.0, -150, 30, 300, -150], orilla: [3030, 800, 2.0, -40, 85, 300, -100], copia: [2905, 700, 4.2, -30, 115, 250, -80], ram: [3195, 900, 5.2, 4, 120, 480, -55],
    dos: [3030, 790, 3.1, -25, 110, 300, -90], arco: [3000, 2380, 2.2, -100, 70, 900, -130] } };
let EST_T_DN = null;
/* los instantes: llega (el último tac de la Copia), despierta (el chapoteo: se incorpora), haz/hazFin, grises (la plaza se queda quieta, con las
   campanadas), sale (el chapuzón: sale del agua), pasos (echan a correr) */
function estTiemposDN() { if (EST_T_DN) return EST_T_DN; const S = DNEST, r2 = proR2DN, G = (k, d) => proSonDN('DNEST', k, d), HZ = typeof HAZ_DN !== 'undefined' ? HAZ_DN : 3.2;
  const tacs = proListaDN(G('tacs', [0, 1, 2, 3].map(i => r2(S.llega - 1.8 + i * .6)))), haz = G('haz', r2(S.haz + .1)), sale = G('sale', r2(S.sale + .3)), camp = proListaDN(G('campanas', [r2(S.plaza + .2)]));
  return EST_T_DN = { llega: tacs[tacs.length - 1], despierta: G('despierta', r2(S.despierta + .2)), haz, hazFin: G('hazFin', r2(haz + HZ)), grises: r2(camp[0] + .05), sale,
    pasos: proListaDN(G('pasos', Array.from({ length: 6 }, (_, i) => r2(sale + .7 + i * .19)))) }; }
/* RAMIRO EN EL ESTANQUE: dormido (recostado, la fedora calada hasta el pico, zetas) · se quita la fedora y se incorpora · flota despierto (habla)
   · sale de un salto (en t0 = T.sale), cae en la orilla y corre hacia la izquierda. Devuelve [x, z] (dónde está) */
function estRamiroDN(put_, t, T, S, sit) { const [rx, rz] = sit.ram, W_ = sit.enAgua(put_, rz), bob = Math.sin(t * 1.3) * 1.6, d0 = T.despierta - .2, Q = EST_DN;
  const fWide = win(t, S.lasocho - .2, S.lasochoE + .3) || win(t, S.plaza, S.lasocho), eye = fWide ? 'w' : blinkAt(t, 1) ? 's' : 'o';
  if (t < d0 + .7) { const u = seg(t, d0, d0 + .5), rot = Q.ROT * (1 - sm(u)), y = lerp(Q.Y_DUERME, Q.Y_FLOTA, sm(u)) + bob, quita = t >= d0;
    const f = quita ? { p: 'reach', coat: 1, hat: 0, eye: 'w' } : { p: 'float', coat: 1, hat: 1, eye: 's', baja: 2, inclina: 1 };
    W_(rz - .3, () => { const id = ELENCO.ramiroMQ ? 'ramiroMQ' : 'ramiroKF', c = elencoCanvas(id, f), cell = pxCell(id, rz);
      if (typeof pelBlitDN === 'function') pelBlitDN(c, rx, y, rz, cell, { rot, flip: true }); else { const [fx, fy] = pxFoot(rx, y, rz); pxBlit(c, fx, fy, cell, { flip: true }); }
      posMark('ramiro', rx, y, rz, 40); });
    /* las zetas (dormido) y la fedora en el ala, levantada, que vuelve a la cabeza */
    if (!quita && typeof becZzzMT === 'function') put_(rz - 1, () => becZzzMT(t, [rx + 6, y + 44, rz - 1], 1, 1));
    if (quita && typeof sombreroTN === 'function') { const v = seg(t, d0, d0 + .7), hy = y + 44 + 22 * Math.sin(PI * v) - 4 * v; put_(rz - 1, () => sombreroTN(rx + 3 - 2 * v, hy, rz - 1, .5 * Math.sin(PI * v))); }
    return [rx, rz]; }
  if (t < T.sale) { ramDueloTN(W_, t, rx, Q.Y_FLOTA + bob, rz, { p: 'float', eye, flip: true, shadow: false }); return [rx, rz]; }
  /* EL SALTO: del agua a la orilla (.55 s), agachado (.15 s) y a correr */
  const [sx, sz] = sit.salto, u = seg(t, T.sale, T.sale + .55);
  if (u < 1) { const x = lerp(rx, sx, u), z = lerp(rz, sz, u), y = lerp(Q.Y_FLOTA, 0, u) + 4 * u * (1 - u) * 80, P = u < .12 ? W_ : put_;
    ramDueloTN(P, t, x, y, z, { p: 'tuck', eye: 'w', flip: true, wet: 1, rot: .5 * Math.sin(u * PI), shadow: u > .5 }); return [x, z]; }
  const e = t - (T.sale + .55); if (e < .18) { ramDueloTN(put_, t, sx, 0, sz, { p: 'crouch', eye: 'f', flip: true, wet: 1 }); return [sx, sz]; }
  const k = e - .18, x = sx - k * Q.CORRE, z = lerp(sz, 700, clamp(k / .8));
  ramDueloTN(put_, t, x, 0, z, { p: Math.floor(t * 12) % 2 ? 'walk1' : 'walk0', eye: 'f', flip: true, wet: 1 }); return [x, z]; }
/* LA COPIA: viene a tacs por el sendero (chorreando, con el vaso del clavel contra la cartulina); en la orilla, quieta; al salir Ramiro se pega el
   clavel con el celo, deja el vaso en la hierba y corre detrás de él */
function estCopiaDN(put_, t, T, S, sit) { const Q = EST_DN, A = Q.DESDE, B = sit.orilla, n = Math.max(1, Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / Q.PASO)), t0 = T.llega - n * Q.TAC;
  const W = proTacsDN(t, t0, A, B, Q.PASO, Q.TAC), va = T.sale + .35, cl = sm(seg(t, T.sale - .1, T.sale + .3)), corre = Math.max(0, t - va);
  const x = corre > 0 ? B[0] - corre * Q.CORRE * .95 : W.x, z = corre > 0 ? lerp(B[1], 700, clamp(corre / .8)) : W.z, flip = corre > 0;
  const R = copiaMT(put_, t, x, z, { flip, anda: corre > 0 ? 1 : W.anda, fase: corre > 0 ? t / .16 : W.fase, gotas: 1, mojada: .8, clavel: cl });
  /* el vaso: en la mano hasta que se pega el clavel; luego, en la hierba de la orilla */
  if (t < T.sale + .1) put_(z - 3, () => proVasoDN(x + (flip ? -18 : 18), 14 + (W.anda ? 2 * Math.abs(Math.sin(W.fase * PI)) : 0), z - 3, { ...Q.CLAVEL }));
  else put_(B[1] - 6, () => proVasoDN(B[0] + 22, 0, B[1] - 6, { ...Q.CLAVEL, clavel: false }));
  return R; }
function sceneEstanqueDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNEST, T = estTiemposDN(), Q = EST_DN;
  const S2 = typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.sitios ? SITIOS2_DN.sitios.ESTANQUE : null;
  const sit = { ram: S2 ? [S2.ramiro[0], S2.ramiro[2]] : Q.RAM, orilla: S2 ? S2.orilla : Q.ORILLA, salto: S2 ? S2.salto : Q.SALTO, enAgua: S2 && S2.enAgua ? S2.enAgua : (p => p) };
  /* ----- las cámaras ----- */
  const C = {}; for (const k in Q.CAM) C[k] = cEnc(...Q.CAM[k]); C.cielo = C.gen; C.sale = C.orilla;
  const P = proCorteDN(t, [[S.A, 'gen', 1.05], [S.estanque + 1.9, 'orilla', 1.03], [S.lagos - .12, 'copia', 1.02], [S.despierta - .15, 'ram', 1.03], [S.copiado - .12, 'copia', 1.02],
    [S.sesiente - .12, 'ram', 1.02], [S.duele - .12, 'dos', 1.03], [S.primera - .12, 'ram', 1.04], [S.haz - .1, 'cielo', 1.03], [S.orden + 1.3, 'dos', 1.02], [S.plaza - .1, 'arco', 1.05],
    [S.lasocho - .12, 'ram', 1.02], [S.sale - .25, 'sale', 1.0]]);
  camSet(proCamDN(t, P, C)); fill('#a8b4bc');
  /* ----- las ondas: una cada 1,3 s alrededor de Ramiro mientras flota; una grande al incorporarse y otra al saltar ----- */
  const [rx, rz] = sit.ram, ondas = [];
  if (t < T.sale + 2) { const k0 = Math.floor(t / 1.3) * 1.3; ondas.push({ x: rx, z: rz, t0: k0, k: .6 }, { x: rx, z: rz, t0: k0 - .65, k: .5 }); }
  ondas.push({ x: rx, z: rz, t0: T.despierta, k: 1.4 }, { x: rx, z: rz, t0: T.sale, k: 2 }, { x: rx, z: rz, t0: T.sale + .5, k: 1.4 });
  const items = put_ => { estRamiroDN(put_, t, T, S, sit); estCopiaDN(put_, t, T, S, sit); };
  if (typeof estanqueDN === 'function') estanqueDN(t, { grises: T.grises, ondas, items });
  else { items(put); flush(); }
  /* LA LUZ DEL ESCÁNER, por encima de los árboles */
  if (t >= T.haz && t < T.hazFin && (P.n === 'cielo' || P.n === 'dos')) { const u = seg(t, T.haz, T.hazFin);
    /* solo en el cielo y lo lejano: recortada por encima de la orilla de allá */
    const yh = toPx(PJ(CAM.x, 0, 1850))[1]; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, W, Math.max(0, yh)); ctx.clip();
    if (typeof hazCieloDN === 'function') hazCieloDN(t, u, { zRef: 2400, ancho: P.n === 'cielo' ? 260 : 150 }); else proHazDN(t, u); ctx.restore(); T0(); }
  postFx(t, typeof SITIOS2_DN !== 'undefined' && SITIOS2_DN.tono ? SITIOS2_DN.tono.estanque : { tone: [250, 242, 240], vig: .42 });
  POS.ramiro = H; POS.copia = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .7)); fadeTo('#000', seg(t, S.END - .45, S.END - .03)); }

/* =====================================================================
   LA PLAZA · Almagre, la Plaza Mayor, jueves 18, a las ocho: sol (agente D2) · LA PELEA
   La plaza está llena de copias grises; becarios grises cargan cajas de ARCHIVO (los de verdad, dentro) en el camión gris de Sinergia, aparcado
   junto a la parada del siete. Planos: GENERAL (Ramiro y la Copia entran corriendo por la izquierda) · un Teo gris les corta el paso («Buenos
   días. Ustedes no constan.») · LA PATADA DOBLE: Ramiro, patada voladora a la derecha; la Copia, espalda con espalda, la misma a la izquierda, a
   la vez; y otra pareja: dos y dos copias por el aire · la Copia («Lo que hace él.») · EL BANCO de la fuente: Ramiro coge la regadera que cuelga
   del respaldo; un alcalde gris («Una copia no se moja.»); ¡CHOF!; «...Esta sí.» · LA FUENTE: la Copia se mete bajo un chorro y le resbala
   («Esta no.») · SE ABREN PASO hacia el camión (9 s): Ramiro pega y la Copia, desde la fuente, devuelve el golpe a la vez a la que le toca a
   ella; empuja una copia al pilón (¡CHOF!), corre a juntarse con él y siguen espalda con espalda; un chorro de regadera (¡CHOF!); el plano
   general a mitad (la escala: copias por el aire, el camión al fondo) · LA CAJA DE CARMEN en el camión («¡Ramiro! ¡Se llevan a la gente en
   cajas!») · una Rosa gris y dos becarios grises traen una caja que tiembla («Este pan no consta.») y la suben al camión: ROSA MIJARES
   (ORIGINAL) · Ramiro («...Con Rosa, no.») · EL CAMIÓN ARRANCA hacia la derecha y los dos echan a correr detrás.
   La coreografía va con el kit de P (12_pelea.js: peleaDN con una lista de golpes; cada golpe de Ramiro lleva `copia:` → la Copia devuelve el
   mismo a la vez, 0,07 s después, como suena) en los instantes de SON_DN.DNOCHO.golpes (C2). Ayudas: empiezan por «ocho».
   AL ACABAR (para DNCAMION): el camión va hacia la derecha (la cabina a la derecha), con el centro de la caja de carga en x ≈ 2330, z 820, a
   ≈ 550 cm/s; Ramiro corre detrás en x ≈ 2000, z 700; la Copia, 85 cm detrás de él.
   ===================================================================== */
/* Los sitios: CAMION (el centro de la caja de carga, en la parada del siete); GANCHO: el canto del respaldo del banco de la derecha de la fuente
   (PZ.BENCHES[1], girado hacia ella) del que cuelga la regadera; CHORRO: de dónde sale el chorro de la fuente que cae sobre la Copia; R0, R1, REG, C0, C1, CF: por
   dónde van Ramiro y la Copia; PR*: el alcalde gris; EXTRAS: las copias grises que llenan la plaza ([id, x, z, flip]); BECAS: los becarios grises
   que cargan cajas al empezar; ROSA: la Rosa gris y los dos becarios (de ROSA0 a sus sitios, junto al costado del camión) */
const OCHO_DN = { HORA: 10, CAMION: [1650, 900], GANCHO: [512, 86, 790], CHORRO: [40, 150, 930], R0: [-900, 700], R1: [360, 700], REG: [440, 680], C0: [-990, 700], C1: [280, 700],
  CF: [212, 748], PR0: [860, 660], PR1: [575, 655], ACEL: 240, PASO: 110, RROSA: 1400, RCORRE: 470, CARRIL: 560,
  EXTRAS: [['carmen', -700, 905, false], ['teo', -400, 1160, false], ['nora', -160, 1360, false], ['ivan', 260, 1380, true], ['mateo', 720, 1010, true], ['lucia', 890, 1160, true],
    ['ines', 1080, 975, true], ['anselmo', 1230, 1110, true], ['tito', -960, 790, false], ['lucia', -1180, 1010, false], ['teo', 2280, 930, true], ['carmen', 2460, 760, true],
    ['nora', -560, 1300, false], ['mateo', 120, 1600, true], ['anselmo', -1350, 880, false], ['ines', 1500, 1280, true]],
  BECAS: [[700, 1000], [880, 1035], [1060, 985]], ROSA0: 2500, ROSA: { a: [1664, 752], b: [1748, 752], r: [1540, 690], r2: [1590, 610] }, SUBEN: [[-150, -40], [-40, 30]],
  VR: ['teo', 'lucia', 'nora', 'ines', 'anselmo', 'mateo', 'lucia', 'ivan', 'tito', 'carmen', 'teo', 'nora'], VC: ['anselmo', 'mateo', 'ivan', 'tito', 'carmen', 'nora', 'ines', 'teo', 'lucia', 'mateo', 'ivan', 'carmen'] };
/* una trayectoria por claves [t, x, z] (suave entre una y otra) → [x, z] */
function ochoClavesDN(K, t) { if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const a = K[i - 1], b = K[i], u = sm(seg(t, a[0], b[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
  const L = K[K.length - 1]; return [L[1], L[2]]; }
let OCHO_P_DN = null;
/* EL PLAN (una vez): los instantes (SON_DN.DNOCHO o las mismas cuentas), por dónde van Ramiro y la Copia, las víctimas y la lista de golpes */
function ochoPlanDN() { if (OCHO_P_DN) return OCHO_P_DN; const S = DNOCHO, r2 = proR2DN, G = (k, d) => proSonDN('DNOCHO', k, d), Q = OCHO_DN;
  const a0 = r2(S.patada + .15), qA = typeof ACCION_DN !== 'undefined' && ACCION_DN.q ? ACCION_DN.q : .375, golDef = [2, 5, 37, 40, 42, 45, 48, 50, 53, 56].map(k => r2(a0 + k * qA));
  let gol = proListaDN(G('golpes', golDef)); if (gol.length < 10) gol = golDef;
  let K = proListaDN(G('golpesK', [1, 0, 0, 1, 0, 2, 0, 1, 0, 2])); if (K.length < gol.length) K = [1, 0, 0, 1, 0, 2, 0, 1, 0, 2];
  const chofs = proListaDN(G('chofs', [r2(S.avanzan + 3.0), r2(S.avanzan + 6.1)])), agua = proListaDN(G('agua', [r2(S.chof + .1), r2(S.chof + 1.15)]));
  const T = { gol, K, chofs, regadera: G('regadera', r2(S.regadera + .45)), riega: G('riega', S.chof), agua, chof: G('chof', r2(S.chof + .3)), caja: G('caja', r2(S.caja + .2)),
    arranca: G('arranca', r2(S.arranca + .1)), dtC: .07 };
  T.coge = T.regadera; T.corre = r2(S.arranca + .75); T.tira = r2(chofs[1] + .45);
  /* ----- RAMIRO: entra corriendo; en la patada, quieto; va al banco; vuelve; avanza entre golpe y golpe (95 cm si le da tiempo) ----- */
  const KR = [[r2(S.plaza + .3), Q.R0[0], Q.R0[1]], [r2(S.gris1 - .25), Q.R1[0], Q.R1[1]], [S.regadera, Q.R1[0], Q.R1[1]], [r2(S.regadera + .35), Q.REG[0], Q.REG[1]], [r2(S.estano + .9), Q.REG[0], Q.REG[1]], [r2(S.avanzan + .1), 555, Q.CARRIL]];
  const acc = gol.slice(2).map((t, i) => ({ t, k: K[i + 2] ?? 0, i: i + 2 })).concat([{ t: chofs[1], agua: true }]).sort((a, b) => a.t - b.t);
  let x = 555, prev = S.avanzan + .1; const XR = {};
  for (const A of acc) { const w0 = prev + .3, w1 = A.t - .42; if (w1 - w0 >= .2 && A !== acc[0]) { KR.push([r2(w0), x, Q.CARRIL]); x += Q.PASO; KR.push([r2(w1), x, Q.CARRIL]); } XR[A.t] = x; prev = A.t; }
  KR.push([r2(prev + .35), x, Q.CARRIL], [r2(prev + 1.2), x + 90, Q.CARRIL]); x += 90; T.xFin = x;
  KR.push([r2(S.rosa - .3), x, Q.CARRIL], [r2(S.rosa + .9), Q.RROSA, 700], [r2(S.conrosa - .2), Q.RROSA, 700], [r2(S.conrosa + .3), Q.RROSA + 30, 700]); T.xRosa = Q.RROSA + 30;
  const R = t => { if (t > T.corre) { const [x0, z0] = ochoClavesDN(KR, T.corre), e = t - T.corre; return [x0 + Q.RCORRE * e * sm(clamp(e / .4)), lerp(z0, Q.CARRIL, sm(clamp(e / .7)))]; } return ochoClavesDN(KR, t); };
  /* ----- LA COPIA: entra a tacs; en la patada, espalda con espalda; se va a la fuente; corre a juntarse con Ramiro; le sigue a 85 cm ----- */
  const tJ0 = r2(chofs[0] + .2), tJ1 = r2(tJ0 + 1.2);
  const KC = [[r2(S.plaza + .3), Q.C0[0], Q.C0[1]], [r2(S.gris1 - .15), Q.C1[0], Q.C1[1]], [S.regadera, Q.C1[0], Q.C1[1]], [r2(S.regadera + 1.3), Q.CF[0], Q.CF[1]], [tJ0, Q.CF[0], Q.CF[1]]];
  const C = t => { if (t < tJ0) return ochoClavesDN(KC, t); const [rx, rz] = R(t), u = sm(seg(t, tJ0, tJ1)); return [lerp(Q.CF[0], rx - 85, u), lerp(Q.CF[1], rz, u)]; };
  const dirC = t => (t > S.plaza && t < S.gris1 - .15) || (t >= tJ0 && t < tJ1 + .05) || t > S.cajas - .2 ? 1 : -1;
  /* ----- LAS VÍCTIMAS y LOS GOLPES ----- */
  const V = {}, golpes = [], tipoDe = (k, i) => k === 1 ? ['voladora', '¡ZAS!'] : k === 2 ? ['giro', '¡¡ZAS!!'] : [i % 2 ? 'patada' : 'puno', '¡PAF!'];
  const off = { voladora: 108, giro: 84, patada: 80, puno: 72, agua: 66, empujon: 70 };
  /* una víctima: llega a saltitos desde `de` (cm a su lado) entre t − 1,45 y t − .38, o nace de un folio en su sitio (nace) */
  const victima = (id, vec, t, sp, de, o = {}) => { V[id] = { vec, t, sp, de, ap: o.ap ?? [r2(t - 1.45), r2(t - .38)], nace: o.nace ? r2(t - 1.55) : null, who: o.who, aparece: o.aparece ?? r2(t - (o.nace ? 1.6 : 1.5)) }; };
  /* LA PATADA DOBLE (dos golpes) */
  const [rx1] = Q.R1, [cx1] = Q.C1;
  victima('a0', 'teo', gol[0], [rx1 + off.voladora, 705], 360, { ap: [r2(S.gris1 - 1.0), r2(S.gris1 - .1)], who: [S.gris1 - .2, S.gris1E + .3], aparece: r2(S.gris1 - 1.1) });
  victima('b0', 'anselmo', gol[0], [cx1 - 112, 708], -240, { ap: [r2(S.gris1E - .6), r2(gol[0] - .5)] });
  golpes.push({ t: gol[0], quien: 'ramiro', a: 'a0', tipo: 'voladora', ono: '¡ZAS!', copia: 'b0', dtCopia: T.dtC });
  victima('a1', 'lucia', gol[1], [rx1 + off.patada, 696], 260); victima('b1', 'mateo', gol[1], [cx1 - 104, 694], -260);
  golpes.push({ t: gol[1], quien: 'ramiro', a: 'a1', tipo: 'patada', ono: '¡PAF!', copia: 'b1', dtCopia: T.dtC, final: 'blanco' });
  /* SE ABREN PASO */
  let n = 2; for (const A of acc) { const [rxx] = [XR[A.t]], dc = dirC(A.t + T.dtC), [cxx, czz] = C(A.t + T.dtC);
    if (A.agua) { victima('aw', 'ivan', A.t, [rxx + off.agua, Q.CARRIL], 220); victima('bw', OCHO_DN.VC[n % 12], A.t, [cxx + dc * 100, czz + 4], dc * 230);
      golpes.push({ t: A.t, quien: 'ramiro', a: 'aw', tipo: 'agua', copia: 'bw', tipoCopia: 'empujon', dtCopia: T.dtC }); continue; }
    const [tipo, ono] = tipoDe(A.k, A.i), id = 'a' + n, ic = 'b' + n, z = Q.CARRIL + (n % 2 ? -8 : 6), nace = n % 3 === 1;
    victima(id, Q.VR[n % 12], A.t, [rxx + off[tipo], z], 230, { nace }); victima(ic, Q.VC[n % 12], A.t, [cxx + dc * (tipo === 'voladora' ? 118 : 100), czz + (n % 2 ? 6 : -4)], dc * 240, { nace: !nace && n % 3 === 2 });
    golpes.push({ t: A.t, quien: 'ramiro', a: id, tipo, ono, copia: ic, dtCopia: T.dtC, ...(n % 4 === 3 ? { final: 'blanco' } : {}) }); n++; }
  /* la que la Copia empuja al pilón de la fuente (¡CHOF!): sale despedida hacia atrás y cae dentro (se queda en un folio) */
  victima('bc', 'teo', chofs[0], [Q.CF[0] - 88, 786], -200);
  golpes.push({ t: chofs[0], quien: 'copia', a: 'bc', tipo: 'empujon', lejos: 46, alto: 36, dz: 80, final: 'blanco', ono: '¡CHOF!', onoCol: '#bfe6ff', k: 1.1 });
  T.pilon = r2(chofs[0] + .05 + .32);
  return OCHO_P_DN = { T, KR, KC, R, C, dirC, V, golpes, tJ0, tJ1 }; }
/* la posición de una víctima en t ([x, y, z]: y = los saltitos al llegar) y lo que se ve (a) */
function ochoVictimaDN(Vv, t) { const [x1, z1] = Vv.sp; if (Vv.nace != null) return { p: [x1, 0, z1], a: 1 };
  const u = seg(t, Vv.ap[0], Vv.ap[1]), x = x1 + Vv.de * (1 - sm(u)), y = u > 0 && u < 1 ? 7 * Math.abs(Math.sin(u * PI * 4)) : 0;
  return { p: [x, y, z1], a: clamp((t - Vv.ap[0] + .05) / .25) }; }
/* la mano de delante de Ramiro (la punta del ala) en la postura p: [x, altura] (patJuntasCV de «Un pato…»; si no, a ojo) */
function ochoManoDN(S) { const dir = (S.dir ?? 1) < 0 ? -1 : 1;
  if (typeof patJuntasCV === 'function' && typeof KFS !== 'undefined') { try { const J = patJuntasCV({ p: S.p || 'guard', coat: 1, hat: 1 }).tipN; if (J) return [S.x + dir * ((J[0] - KFS.FOOT) * J[3] + 1.5), (S.y || 0) + (J[2] - J[1] - .5) * J[3]]; } catch (e) { } }
  return [S.x + dir * 16, (S.y || 0) + 22]; }
/* la regadera verde (cosRegaderaMQ: el origen en el asa), con el pitorro hacia dir y girada rot (dir · 1 = vierte); vierte 0…1: el chorro de la
   alcachofa hasta `a` ([x, y, z]) */
function ochoRegaderaDN(t, x, y, z, rot, vierte, a, dir = 1) { if (typeof cosRegaderaMQ !== 'function') { if (typeof regadera === 'function') regadera(x, y, z, .7, true); return; }
  proEnDN(x, y, z, { rot, flip: dir < 0 }, (g, u) => cosRegaderaMQ(g, u, Math.max(.12, .9 / u), vierte <= 0));
  if (!(vierte > 0 && a)) return;
  const c = Math.cos(rot), s = Math.sin(rot), B = [x + dir * 25.5 * c - 2 * s, y - (dir * 25.5 * s + 2 * c)];
  for (let i = 0; i < 30 * vierte; i++) { const ph = ((t * 2.6 + hsh(i, 51)) % 1), sp = (hsh(i, 52) - .5) * 12, px = lerp(B[0], a[0] + sp, ph), py = lerp(B[1], a[1] + (hsh(i, 53) - .5) * 14, ph) + Math.sin(ph * PI) * 8, q = toPx(PJ(px, -py, z - 1)), r = PS(z) * U;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(190,224,250,${.85 * (1 - ph * .4)})`; ctx.beginPath(); ctx.ellipse(q[0], q[1], Math.max(.8, .55 * r), Math.max(1.2, 1.1 * r), 0, 0, TAU); ctx.fill(); ctx.restore(); } T0(); }
/* la regadera en t: colgada del banco · la coge (vuela del gancho a la mano) · en la mano (cuelga del ala; se inclina al regar) · la tira al suelo */
function ochoRegEnDN(put_, t, P, SR, S, T) { const Q = OCHO_DN, G = Q.GANCHO, dir = (SR.dir ?? 1) < 0 ? -1 : 1, M = ochoManoDN(SR), sw = Math.sin(t * 6) * .06;
  if (t < T.coge - .3) { put_(G[2] - .5, () => ochoRegaderaDN(t, G[0], G[1], G[2] - .5, Math.sin(t * 1.7) * .03, 0, null, -1)); return; }
  if (t < T.coge) { const u = sm(seg(t, T.coge - .3, T.coge)), z = lerp(G[2], SR.z - .6, u); put_(z, () => ochoRegaderaDN(t, lerp(G[0], M[0], u), lerp(G[1], M[1], u) + 10 * Math.sin(u * PI), z, 0, 0, null, dir)); return; }
  if (t < T.tira) { /* regar: al alcalde gris (chof) y a la víctima del chorro (chofs[1]) */
    const w1 = [T.agua[0] - .45, T.agua[0], T.agua[1], T.agua[1] + .4], w2 = [T.chofs[1] - .32, T.chofs[1] - .08, T.chofs[1] + .42, T.tira];
    const alza = w => sm(seg(t, w[0], w[1])) * (1 - sm(seg(t, w[2], w[3]))), a1 = alza(w1), a2 = alza(w2), al = Math.max(a1, a2), rot = dir * 1.0 * al + sw * (1 - al);
    const vi = (t >= w1[1] && t < w1[2]) || (t >= w2[1] && t < w2[2]) ? 1 : 0, Vv = a2 > a1 ? P.V.aw : null, A = Vv ? [Vv.sp[0], 40, Vv.sp[1]] : [Q.PR1[0] + 4, 58, Q.PR1[1]];
    put_(SR.z - .6, () => ochoRegaderaDN(t, M[0], M[1], SR.z - .6, rot, vi, A, dir)); return; }
  /* la tira hacia atrás: vuela .5 s y se queda tumbada */
  const [x0] = P.R(T.tira), u = seg(t, T.tira, T.tira + .5), x = lerp(x0 - 8, x0 - 70, u), y = u < 1 ? 26 + Math.sin(u * PI) * 40 - 26 * u : 4;
  put_(OCHO_DN.CARRIL - 14, () => ochoRegaderaDN(t, x, y, OCHO_DN.CARRIL - 14, u < 1 ? -u * 5 : -1.45, 0, null, 1)); }
/* las cámaras (argumentos de cEnc; las de seguir, funciones de t). Planos medios de 4 a 6 m de ancho para los golpes; generales para la escala */
function ochoCamarasDN(P) { const R = P.R, C = P.C, T = P.T, ce = a => cEnc(...a);
  return { gen: ce([620, 900, .7, -110, 120, -600, -200]), paso: ce([370, 700, 3.4, -40, 130, 150, -100]), patada: ce([330, 700, 2.2, -40, 125, 50, -110]),
    hace: ce([310, 700, 3.8, -40, 130, 200, -95]), banco: ce([500, 700, 3.2, -45, 130, 150, -110]), chof: ce([505, 690, 4.0, -40, 130, 250, -100]), fuente: ce([205, 760, 3.2, -60, 135, 150, -130]),
    avanza1: ce([450, 650, 1.8, -50, 125, -150, -130]), corre: t => { const x = (R(t)[0] + C(t)[0]) / 2; return cEnc(x + 50, 600, 2.0, -40, 125, -150, -120); },
    gen2: ce([900, 860, 1.05, -100, 120, -400, -180]), avanza2: t => cEnc(R(t)[0] - 40, 565, 2.6, -40, 125, -100, -110), cajas: ce([1330, 860, 3.2, -175, 130, 250, -200]),
    rosa: ce([1560, 740, 2.0, -70, 125, 0, -140]), cajaRosa: ce([1706, 864, 6.0, -196, 40, 450, -190]), ramiro: ce([T.xRosa - 20, 700, 4.6, -35, 130, 300, -90]),
    arranca: t => cEnc(lerp(1750, 2250, sm(seg(t, T.arranca, T.arranca + 2.4))), 760, 1.4, -100, 125, -250, -160) }; }
function sceneOchoDN(t) { T_TP = t; if (typeof SOL !== 'undefined') SOL.on = 0; const S = DNOCHO, P = ochoPlanDN(), T = P.T, Q = OCHO_DN;
  /* ----- los planos ----- */
  const CC = ochoCamarasDN(P), g = T.gol;
  const K = proCorteDN(t, [[S.A, 'gen', 1.03], [S.gris1 - .15, 'paso', 1.02], [S.patada - .15, 'patada', 1.0], [S.hace - .1, 'hace', 1.02], [S.regadera - .05, 'banco', 1.02],
    [S.nosemoja + 1.95, 'chof', 1.02], [S.estano - .15, 'fuente', 1.03], [S.avanzan - .05, 'avanza1', 1.0], [T.chofs[0] + .3, 'corre', 1.0], [g[6] - .2, 'gen2', 1.03],
    [T.chofs[1] - .5, 'avanza2', 1.0], [S.cajas - .1, 'cajas', 1.02], [S.rosa - .1, 'rosa', 1.02], [S.caja - .1, 'cajaRosa', 1.03], [S.conrosa - .5, 'ramiro', 1.03], [S.arranca - .1, 'arranca', 1.0]]);
  const cam = CC[K.n], c0 = typeof cam === 'function' ? cam(t) : cam, kz = lerp(1, K.k, sm(seg(t, K.a, K.b)));
  camSet({ ...c0, zoom: c0.zoom * kz, ty: (c0.ty ?? 0) * kz, tx: (c0.tx ?? 0) * kz }); fill('#000');
  /* ----- quién está en la pelea: Ramiro, la Copia y las víctimas desde que aparecen (cada una, quieta desde que llega) ----- */
  const [rX, rZ] = P.R(t), [cX, cZ] = P.C(t), dR = P.R(t + .03)[0] - P.R(t - .03)[0], dC = Math.hypot(P.C(t + .03)[0] - P.C(t - .03)[0], P.C(t + .03)[1] - P.C(t - .03)[1]);
  const canal = t < S.estanoE + .25 ? sm(seg(t, S.estano - .55, S.estano + .4)) : 1 - sm(seg(t, S.estanoE + .25, S.estanoE + .6)), caudal = sm(seg(t, S.estano - .2, S.estano + .3)) * (1 - sm(seg(t, S.estanoE + .2, S.estanoE + .5)));
  const QQ = { ramiro: { tipo: 'ramiro', x: rX, z: rZ, dir: 1 }, copia: { tipo: 'copia', x: cX, z: cZ, dir: P.dirC(t), o: { clavel: 1, gotas: .35 } } };
  for (const id in P.V) { const Vv = P.V[id]; if (t < Vv.aparece) continue; const L = ochoVictimaDN(Vv, t), who = Vv.who && t >= Vv.who[0] && t < Vv.who[1] ? 'gris' : undefined;
    QQ[id] = { tipo: 'gris', vec: Vv.vec, pos: () => L.p, f: {}, o: { a: L.a, ...(Vv.nace != null ? { nace: Vv.nace } : {}), ...(who ? { who } : {}) } }; }
  let PE = null; const kit = typeof peleaDN === 'function', opcR = {};
  /* ----- la Carmen gris del banco (no pelea: se moja) ----- */
  const prU = seg(t, S.regadera + 1.25, S.regadera + 2.65), prX = lerp(Q.PR0[0], Q.PR1[0], sm(prU)), prZ = lerp(Q.PR0[1], Q.PR1[1], sm(prU)), prY = prU > 0 && prU < 1 ? 6 * Math.abs(Math.sin(prU * PI * 4)) : 0;
  /* ----- el camión: aparcado; en `arranca`, sale hacia la derecha ----- */
  const eA = Math.max(0, t - T.arranca), dA = .5 * Q.ACEL * eA * eA, vA = Q.ACEL * eA, [kx, kz2] = Q.CAMION;
  const CJ = typeof PEL_CAM_DN !== 'undefined' ? PEL_CAM_DN.CAJAS.filter(c => !/CARMEN|MATEO/.test(c[3])) : null, rosaEn = t >= T.caja;
  /* ----- la Rosa gris (le corta el paso a Ramiro y se aparta) y los dos becarios grises con la caja de Rosa (la suben y se suben detrás) ----- */
  const RQ = Q.ROSA, uR = seg(t, S.rosa - .4, S.rosa + 1.5), hopR = uR > 0 && uR < 1 ? 6 * Math.abs(Math.sin(uR * PI * 5)) : 0, dxR = (Q.ROSA0 - RQ.b[0]) * (1 - sm(uR)), alzaR = seg(t, T.caja - .65, T.caja);
  const apR = sm(seg(t, T.caja + .4, T.caja + 1.2)), rsX = lerp(RQ.r[0], RQ.r2[0], apR) + (1 - sm(seg(t, S.rosa - .6, S.rosa + .9))) * 700, rsZ = lerp(RQ.r[1], RQ.r2[1], apR);
  const salta = i => T.caja + .45 + i * .3;
  const items = put_ => {
    /* LAS COPIAS GRISES que llenan la plaza (quietas; algunas nacen de un folio al empezar) */
    Q.EXTRAS.forEach(([id, x, z, fl], i) => proGrisDN(put_, t, id, {}, x, z, { flip: fl, nace: i % 4 === 1 ? S.A + .4 + i * .3 : undefined }));
    /* los becarios grises que cargan cajas al camión (al empezar): andan hacia la caja de carga y se pierden detrás */
    if (t < S.patada) Q.BECAS.forEach(([x0, z], i) => { const x = x0 + (t - S.A) * 95; if (x > kx - 280) return; const fr = typeof andarTP === 'function' ? andarTP(t + i * .3, .26) : {};
      proGrisDN(put_, t, 'becario', fr, x, z, { flip: false, lleva: 'caja', cajaO: { tiembla: 1 } }); });
    /* EL CAMIÓN, con la caja de Carmen (asoma la cabeza mientras grita) y, desde que la suben, la de Rosa; los dos becarios, encima, al arrancar */
    if (typeof camionDN === 'function') camionDN(t, kx + dA, kz2, { put_, anda: vA, recorrido: dA, ...(CJ ? { cajas: rosaEn ? CJ : CJ.concat([[56, -36, 0, 'ANSELMO (ORIGINAL)']]) } : {}),
      rosa: rosaEn ? { dentro: true } : false, items: (p2, t2, R) => { const p = R.en(-300 + R.desliza, -44);
        p2(p[2] - 26, () => { if (typeof cajaArchivoDN === 'function') cajaArchivoDN(t, p[0], p[1], p[2], { dentro: true, quien: 'carmen', asoma: win(t, S.cajas - .4, S.cajasE + .5) ? 'cabeza' : 'mano', etiqueta: 'CARMEN (ORIGINAL)', sombra: false }); });
        Q.SUBEN.forEach(([u, w], i) => { if (t < salta(i) + .5) return; const q = R.en(u, w); proGrisDN(p2, t, 'becario', {}, q[0], q[2], { flip: false, y: q[1], shadow: false }); }); } });
    /* LA ROSA GRIS («Este pan no consta.», con la cesta de pan de la de verdad): llega, le corta el paso a Ramiro y se aparta */
    if (t >= S.rosa - .6) { const wR = win(t, S.pan - .2, S.panE + .3) ? 'gris' : undefined;
      proGrisDN(put_, t, 'rosa', {}, rsX, rsZ, { flip: true, y: hopR, ...(wR ? { who: wR } : {}) });
      put_(rsZ - 8, () => { if (typeof cestaPanMT === 'function') cestaPanMT(rsX - 26, 0, rsZ - 8, { n: 2 }); }); }
    /* LOS DOS BECARIOS GRISES: traen la caja que tiembla, la suben al camión y se suben detrás (de un salto, cada uno a su sitio de la caja de carga) */
    if (t >= S.rosa - .6) { const lev = sm(alzaR), Rp = typeof camionPisoDN === 'function' ? camionPisoDN(t, kx + dA, kz2, {}) : null;
      [RQ.a, RQ.b].forEach((b, i) => { const ts = salta(i); if (t >= ts + .5) return; const x0 = b[0] + dxR, z0 = b[1];
        if (t < ts) { proGrisDN(put_, t, 'becario', {}, x0, z0, { flip: true, y: hopR }); return; }
        const u = (t - ts) / .5, tg = Rp ? Rp.en(...Q.SUBEN[i]) : [kx + Q.SUBEN[i][0], 118, kz2 + Q.SUBEN[i][1]], x = lerp(x0, tg[0], u), z = lerp(z0, tg[2], u), y = lerp(0, tg[1], u) + Math.sin(u * PI) * 60;
        proGrisDN(put_, t, 'becario', {}, x, z, { flip: false, y, shadow: false }); });
      if (!rosaEn) { const tgt = Rp ? (() => { const p = Rp.en(56, -36); return [p[0], p[1] + 52, p[2]]; })() : [kx + 56, 170, kz2 - 36];
        const bx = (RQ.a[0] + RQ.b[0]) / 2 + dxR, x = lerp(bx, tgt[0], lev), y = lerp(34 + hopR, tgt[1], lev) + Math.sin(lev * PI) * 46, z = lerp(RQ.a[1] - 2, tgt[2], lev);
        put_(z - 26, () => proCajaDN(t, x, y, z, { dentro: true, quien: 'rosa', etiqueta: 'ROSA MIJARES (ORIGINAL)', sombra: lev <= 0 })); } }
    /* LA CARMEN GRIS del banco: llega a saltitos, habla y ¡CHOF! */
    if (t >= S.regadera + 1.1 && t < S.avanzan + 8) proGrisDN(put_, t, 'carmen', {}, prX, prZ, { flip: true, y: prY, moja: T.chof, ...(win(t, S.nosemoja - .2, S.nosemojaE + .3) ? { who: 'gris' } : {}) });
    /* EL CHORRO DE LA FUENTE sobre la Copia («Esta no.») */
    if (caudal > .01 && typeof chorroMT === 'function') { const top = [cX + 6, 58, cZ]; put_(cZ - 1, () => chorroMT(t, Q.CHORRO, top, { caudal, salpica: .8, arco: .6, anillo: false, desde: S.estano - .25 })); }
    /* LA PELEA */
    if (kit) { PE = peleaDN(t, P.golpes, QQ);
      const SR = PE.de.ramiro; if (SR && SR.fase === 'quieto') { if (Math.abs(dR) > .6) opcR.p = Math.floor(t * 12) % 2 ? 'walk1' : 'walk0'; else if (t >= T.agua[0] - .45 && t < T.agua[1] + .4) opcR.p = 'reach'; }
      const opcC = { canal, caudal, ...(dC > .6 && PE.de.copia && PE.de.copia.fase === 'quieto' ? { anda: 1, fase: t / .14 } : {}) };
      peleaDibujaDN(put_, t, PE, { opc: { ramiro: opcR, copia: opcC } });
      if (SR) ochoRegEnDN(put_, t, P, { ...SR, ...(opcR.p ? { p: opcR.p } : {}) }, S, T); }
    else { proRamiroDN(put_, t, rX, rZ, {}); copiaMT(put_, t, cX, cZ, { flip: P.dirC(t) < 0, clavel: 1 }); }
  };
  if (typeof plazaMQ === 'function') plazaMQ(t, { hora: Q.HORA, local: { estado: 'vacio' }, puesto: true, gente: 0, banco: false, items });
  else if (typeof plazaMT === 'function') plazaMT(t, { dia: 'martes', items });
  /* los golpes: destellos, ¡PAF!, estelas, polvo; el ¡CHOF! de la Carmen gris y la salpicadura del pilón */
  if (PE && typeof peleaFxDN === 'function') peleaFxDN(t, PE);
  if (t >= T.chof && t < T.chof + .9) { if (typeof pelSalpicaDN === 'function') pelSalpicaDN(t, T.chof, Q.PR1[0], 50, Q.PR1[1] - 4, 1); onoDN('¡CHOF!', t, T.chof + .03, Q.PR1[0], 90, Q.PR1[1] - 4, { col: '#cfe8ff', k: 1.3, dur: .8, bote: true, sube: 10 }); }
  if (t >= T.pilon && t < T.pilon + .9 && typeof pelSalpicaDN === 'function') pelSalpicaDN(t, T.pilon, Q.CF[0] - 134, 30, 866, 1.1);
  postFx(t, typeof tonoPlazaMQ === 'function' ? tonoPlazaMQ(Q.HORA) : { tone: [255, 251, 240], vig: .4 });
  POS.gris = H; POS.carmen = H; POS.rosa = H; POS.ramiro = H; POS.copia = H; POS.megafonia = H;
  fadeTo('#000', 1 - seg(t, S.A, S.A + .6)); }
/* RAMIRO: ramiroMQ (de «Panorama») o ramiroCV */
function proRamiroDN(put_, t, x, z, o = {}) { if (typeof ramiroMQ === 'function') return ramiroMQ(put_, t, x, z, o); if (typeof ramiroCV === 'function') return ramiroCV(put_, t, x, z, o); }
/* LA LUZ DEL GRAN ESCÁNER sobre la plaza: hazCieloDN (20_sitios.js) o una banda vertical blanca verdosa que cruza la pantalla de izquierda a
   derecha y, a su paso, deja el mundo en gris un momento */
function proHazDN(t, u) { if (typeof hazCieloDN === 'function') return hazCieloDN(t, u, {}); const x = lerp(-.15, 1.15, u) * W, w = W * .07;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgb(128,128,128)'; ctx.globalAlpha = .9; ctx.fillRect(x - w * 1.4, 0, w * 1.6, H);
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; const g = ctx.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, 'rgba(120,255,190,0)'); g.addColorStop(.5, 'rgba(200,255,224,.5)'); g.addColorStop(1, 'rgba(120,255,190,0)'); ctx.fillStyle = g; ctx.fillRect(x - w, 0, 2 * w, H); ctx.restore(); T0(); }
